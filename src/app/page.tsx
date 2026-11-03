import { DashboardClient } from './dashboard-client';
import { stripInline } from '@/lib/content/parse-inline';
import {
  buildLessonIndex,
  categoryLessonCount,
  getCurriculum,
  getTracks,
  totalChapterCount,
  totalLessonCount,
  type NavChapter,
  type NavLessonRef,
} from '@/lib/curriculum/queries';
import type { Track, TrackSlug } from '@/lib/curriculum/types';

/** Category summary for the dashboard — slugs and counts only, never lesson content. */
export type DashboardCategory = {
  slug: string;
  track: TrackSlug;
  order: number;
  title: string;
  lessonCount: number;
  chapters: Pick<NavChapter, 'slug' | 'lessons'>[];
};

export type DashboardTrack = Pick<Track, 'slug' | 'title' | 'tagline'>;

export type DashboardData = {
  tracks: DashboardTrack[];
  curriculum: DashboardCategory[];
  lessons: NavLessonRef[];
  totals: { tracks: number; categories: number; chapters: number; lessons: number };
  /** The first lesson of each track, in track order — one suggested entry point per path. */
  starts: NavLessonRef[];
};

/**
 * Server wrapper for the dashboard.
 *
 * Builds every projection the client needs here, so the curriculum module — and with it every
 * lesson's prose and code — never reaches the browser. This split was the fix for the bundle
 * leak found in the 2026-08-02 audit; see `buildNavigationTree` in queries.ts for the full note.
 */
export default function DashboardPage() {
  const curriculum: DashboardCategory[] = getCurriculum().map((category) => ({
    slug: category.slug,
    track: category.track,
    order: category.order,
    title: category.title,
    lessonCount: categoryLessonCount(category),
    chapters: category.chapters.map((chapter) => ({
      slug: chapter.slug,
      lessons: chapter.lessons.map((lesson) => ({
        slug: lesson.slug,
        index: lesson.index,
        title: stripInline(lesson.title),
      })),
    })),
  }));

  const lessons = buildLessonIndex();
  const tracks: DashboardTrack[] = getTracks().map((track) => ({
    slug: track.slug,
    title: track.title,
    tagline: track.tagline,
  }));
  const starts = tracks.flatMap((track) => {
    const first = lessons.find((lesson) => lesson.track === track.slug);
    return first ? [first] : [];
  });

  return (
    <DashboardClient
      tracks={tracks}
      curriculum={curriculum}
      lessons={lessons}
      totals={{
        tracks: tracks.length,
        categories: curriculum.length,
        chapters: totalChapterCount(),
        lessons: totalLessonCount(),
      }}
      starts={starts}
    />
  );
}
