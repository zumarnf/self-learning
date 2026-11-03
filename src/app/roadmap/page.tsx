import type { Metadata } from 'next';
import { RoadmapClient } from './roadmap-client';
import { stripInline } from '@/lib/content/parse-inline';
import {
  categoryLessonCount,
  categoryMinutes,
  getCurriculum,
  getTracks,
  type NavChapter,
} from '@/lib/curriculum/queries';
import type { Track, TrackSlug } from '@/lib/curriculum/types';

export const metadata: Metadata = {
  title: 'Roadmap',
  description:
    'Urutan tahap tiap jalur belajar, Fullstack Developer dan QA Engineer, beserta posisimu di dalamnya.',
};

export type RoadmapTrack = Pick<Track, 'slug' | 'title' | 'tagline'>;

/** Everything the roadmap displays — deliberately without any lesson content. */
export type RoadmapCategory = {
  slug: string;
  track: TrackSlug;
  order: number;
  title: string;
  lessonCount: number;
  minutes: number;
  chapterTitles: string[];
  chapters: Pick<NavChapter, 'slug' | 'lessons'>[];
};

/** Server wrapper — keeps the curriculum out of the client bundle (audit 2026-08-02). */
export default function RoadmapPage() {
  const categories: RoadmapCategory[] = getCurriculum().map((category) => ({
    slug: category.slug,
    track: category.track,
    order: category.order,
    title: category.title,
    lessonCount: categoryLessonCount(category),
    minutes: categoryMinutes(category),
    chapterTitles: category.chapters.map((chapter) => chapter.title),
    chapters: category.chapters.map((chapter) => ({
      slug: chapter.slug,
      lessons: chapter.lessons.map((lesson) => ({
        slug: lesson.slug,
        index: lesson.index,
        title: stripInline(lesson.title),
      })),
    })),
  }));

  const tracks: RoadmapTrack[] = getTracks().map((track) => ({
    slug: track.slug,
    title: track.title,
    tagline: track.tagline,
  }));

  return <RoadmapClient tracks={tracks} categories={categories} />;
}
