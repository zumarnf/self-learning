import type { Curriculum, Track } from '@/lib/curriculum/types';
import { architectureDesign } from './architecture-design';
import { backendBasic } from './backend-basic';
import { backendIntermediate } from './backend-intermediate';
import { deployment } from './deployment';
import { frontendBasic } from './frontend-basic';
import { frontendIntermediate } from './frontend-intermediate';
import { keamananFullstack } from './keamanan-fullstack';
import { promptEngineering } from './prompt-engineering';
import { qaAutomation } from './qa-automation';
import { qaBasic } from './qa-basic';
import { spreadsheetDasar } from './spreadsheet-dasar';
import { spreadsheetMahir } from './spreadsheet-mahir';
import { systemDesign } from './system-design';

/**
 * The paths a reader can follow, in display order.
 *
 * A category belongs to exactly one path through `Category.track`. Lesson keys and URLs never
 * mention the path, so moving a category between paths would not orphan anyone's progress.
 */
export const tracks: Track[] = [
  {
    slug: 'fullstack',
    title: 'Fullstack Developer',
    tagline: 'Dari JavaScript nol sampai produksi',
    description:
      'Membangun aplikasi web utuh, dari halaman yang dilihat pengguna sampai server, database, keamanan, dan cara merilisnya. Kategorinya saling bersambung dan ditutup dengan cara merancang sistem serta bekerja bersama coding agent.',
  },
  {
    slug: 'qa-engineer',
    title: 'QA Engineer',
    tagline: 'Dari membaca requirement sampai laporan bug',
    description:
      'Memastikan software benar-benar bekerja sebelum sampai ke pengguna. Dimulai dari cara berpikir seorang tester, cara merancang test case, menguji aplikasi web dan API dengan tangan, sampai menulis laporan bug yang bisa langsung diperbaiki developer, lalu mengubahnya menjadi test otomatis. Kamu tidak perlu bisa memprogram untuk memulainya.',
  },
  {
    slug: 'spreadsheet',
    title: 'Spreadsheet',
    tagline: 'Dari sel kosong sampai laporan yang menghitung sendiri',
    description:
      'Mengolah data dengan Excel, Google Sheets, dan LibreOffice Calc sampai mahir, untuk siapa pun yang bekerja dengan angka, dari admin dan keuangan sampai tester dan developer. Dimulai dari apa yang tersimpan di sebuah sel dan cara menulis rumus, lalu rekap bersyarat, teks dan tanggal, lookup, menjaga data, dynamic array, sampai PivotTable dan laporan. Kamu tidak perlu bisa memprogram.',
  },
];

/**
 * The curriculum: 13 categories in 3 tracks, 68 chapters, 593 lessons.
 *
 * Within a track, the array order IS the learning order — "previous/next" and the roadmap both
 * read it directly, so reordering here reorders that path. Categories of one track stay
 * contiguous. Structural rules (unique slugs, gapless lesson numbering, gapless order per track,
 * prerequisites that point at real chapters, valid quiz answer indices) are enforced by the
 * integrity test rather than by discipline.
 */
export const curriculum: Curriculum = [
  frontendBasic,
  frontendIntermediate,
  backendBasic,
  backendIntermediate,
  keamananFullstack,
  deployment,
  systemDesign,
  architectureDesign,
  promptEngineering,
  qaBasic,
  qaAutomation,
  spreadsheetDasar,
  spreadsheetMahir,
];
