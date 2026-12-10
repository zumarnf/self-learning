import type { Curriculum, Track } from '@/lib/curriculum/types';
import { architectureDesign } from './architecture-design';
import { backendBasic } from './backend-basic';
import { backendIntermediate } from './backend-intermediate';
import { analisisData } from './analisis-data';
import { dataScienceDasar } from './data-science-dasar';
import { deployment } from './deployment';
import { frontendBasic } from './frontend-basic';
import { frontendIntermediate } from './frontend-intermediate';
import { keamananFullstack } from './keamanan-fullstack';
import { machineLearning } from './machine-learning';
import { mikroekonomi } from './mikroekonomi';
import { makroekonomi } from './makroekonomi';
import { pengantarEkonomi } from './pengantar-ekonomi';
import { promptEngineering } from './prompt-engineering';
import { pythonDasar } from './python-dasar';
import { pythonMahir } from './python-mahir';
import { pythonMenengah } from './python-menengah';
import { qaAutomation } from './qa-automation';
import { qaBasic } from './qa-basic';
import { rustDasar } from './rust-dasar';
import { rustMahir } from './rust-mahir';
import { rustMenengah } from './rust-menengah';
import { spreadsheetDasar } from './spreadsheet-dasar';
import { spreadsheetMahir } from './spreadsheet-mahir';
import { systemDesign } from './system-design';
import { teoriEkonomi } from './teori-ekonomi';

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
  {
    slug: 'data-science',
    title: 'Data Science',
    tagline: 'Dari data mentah sampai model machine learning',
    description:
      'Mengubah data menjadi jawaban dengan Python, dari memasang alat kerja dan menulis baris kode pertama, mengolah tabel dengan pandas, membersihkan dan menggambarkan data dengan jujur, sampai membangun dan menguji model machine learning dengan scikit-learn. Semua contoh dijalankan sungguhan pada data Kopi Pagi. Kamu tidak perlu bisa memprogram untuk memulainya.',
  },
  {
    slug: 'python',
    title: 'Python',
    tagline: 'Dari baris kode pertama sampai program yang teruji',
    description:
      'Belajar bahasa Python dari nol sampai mahir, mengikuti dokumentasi resminya. Dimulai dari memasang Python dan menulis script pertama, lalu nilai, alur program, struktur data, dan fungsi, berlanjut ke modul, file, exception, dan class, sampai generator, decorator, type hints, testing dengan pytest, membuat package, dan concurrency. Semua contoh dijalankan sungguhan dengan Python 3.14. Kamu tidak perlu bisa memprogram untuk memulainya.',
  },
  {
    slug: 'ekonomi',
    title: 'Ekonomi',
    tagline: 'Dari kelangkaan sampai teori-teori besar ekonomi',
    description:
      'Memahami cara kerja ekonomi di Indonesia dan di dunia. Dimulai dari cara orang memilih saat sumber daya terbatas, lalu permintaan dan penawaran, struktur pasar, pertumbuhan, inflasi, kebijakan Bank Indonesia dan APBN, sampai aliran pemikiran ekonomi dari Adam Smith hingga behavioral economics. Materinya mengikuti buku teks terbuka OpenStax, data resmi BPS dan Bank Indonesia, serta peraturan yang berlaku. Kamu tidak perlu latar belakang ekonomi, dan hitungannya cukup dengan aljabar sederhana.',
  },
  {
    slug: 'rust',
    title: 'Rust',
    tagline: 'Dari program pertama sampai kode yang aman dan cepat',
    description:
      'Belajar bahasa Rust dari nol, mengikuti Rust Book dan dokumentasi resminya. Dimulai dari memasang Rust, menulis program pertama, memakai Cargo, dan membaca pesan error compiler yang terkenal teliti, lalu tipe data, fungsi, ownership dan borrowing yang menjadi ciri khas Rust, sampai struct dan enum. Semua contoh dijalankan sungguhan dengan Rust 1.100.1 pada kasir Kopi Pagi. Kamu tidak perlu pernah memakai Rust sebelumnya.',
  },
];

/**
 * The curriculum: 24 categories in 7 tracks, 133 chapters, 922 lessons (922 written).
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
  dataScienceDasar,
  analisisData,
  machineLearning,
  pythonDasar,
  pythonMenengah,
  pythonMahir,
  pengantarEkonomi,
  mikroekonomi,
  makroekonomi,
  teoriEkonomi,
  rustDasar,
  rustMenengah,
  rustMahir,
];
