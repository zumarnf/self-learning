import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { chapter as chapter1 } from './01-javascript-dari-nol';
import { lessons as lessonsAjax } from './ajax/lessons';
import { lessons as lessonsAsync } from './async/lessons';
import { lessons as lessonsDom } from './dom/lessons';
import { lessons as lessonsJsxTsx } from './jsx-tsx/lessons';
import { lessons as lessonsOop } from './oop/lessons';
import { lessons as lessonsTsData } from './ts-data/lessons';
import { lessons as lessonsTsFondasi } from './ts-fondasi/lessons';
import { lessons as lessonsTsProject } from './ts-project/lessons';

/**
 * Frontend Basic — 9 chapters, 100 lessons.
 *
 * Ordering note: the learner's brief listed "JSX vs TSX" first. It is chapter 9 here instead,
 * because JSX only makes sense after JavaScript and TSX only after basic TypeScript. Nothing was
 * dropped — the sequence was rebuilt around what has to be understood before what
 * (see plans/website-belajar-fullstack/06-kurikulum.md).
 */

const chapter2 = defineChapter({
  slug: 'oop-javascript',
  number: 2,
  title: 'Konsep OOP pada JavaScript',
  summary:
    'Objek, prototype, dan class, termasuk kenapa `class` di JavaScript bukan class seperti di Java.',
  objectives: [
    'Menjelaskan rantai prototype dan bedanya dengan inheritance klasik',
    'Menentukan nilai `this` untuk empat cara pemanggilan fungsi',
    'Memilih antara inheritance dan composition dengan alasan yang bisa dipertahankan',
  ],
  prerequisites: [{ category: 'frontend-basic', chapter: 'javascript-dari-nol' }],
  stackVersions: ['ECMAScript 2024'],
  // 2026-08-03: revisi ADR-0006 — setiap sub-bab kini menjelaskan istilahnya sendiri dan
  // menunjuk halaman dokumentasi resminya.
  // 2026-08-05: revisi kedalaman narasi (plans/revisi-kedalaman-narasi/) — sub-bab
  // `polymorphism` mendapat paragraf penghubung di transisi kode yang sebelumnya kosong.
  // 2026-09-05: revisi studi kasus, error, dan kesalahan umum
  // (plans/revisi-studi-kasus-error-kesalahan/) — ketiga bagian berjudul tetap ditambahkan di
  // seluruh 12 sub-bab, dan tiap pesan error di dalamnya dijalankan lebih dulu di Node.js.
  reviewedAt: '2026-09-05',
  lessons: lessonsOop,
  quiz: [
    q(
      'fb2-q1',
      'Apa yang menentukan nilai `this` di dalam sebuah fungsi biasa?',
      [
        'Tempat fungsi itu ditulis',
        'Cara fungsi itu dipanggil',
        'Nama fungsinya',
        'Urutan deklarasinya',
      ],
      1,
      'Untuk fungsi biasa, `this` ditentukan saat pemanggilan (call-site). Arrow function adalah pengecualian: ia tidak punya `this` sendiri dan mengambilnya dari scope tempat ia ditulis.',
    ),
    q(
      'fb2-q2',
      'Apa hubungan `class` dengan prototype di JavaScript?',
      [
        '`class` menggantikan prototype sepenuhnya',
        '`class` adalah gula sintaks di atas mekanisme prototype',
        'Keduanya tidak berhubungan',
        '`class` hanya bekerja di TypeScript',
      ],
      1,
      'Di balik layar, `class` tetap membuat function constructor dan mengisi `prototype`-nya. `Object.getPrototypeOf(instance) === Kelas.prototype` membuktikannya.',
    ),
    q(
      'fb2-q3',
      'Kenapa composition sering lebih disukai daripada inheritance yang dalam?',
      [
        'Karena lebih cepat dieksekusi',
        'Karena perubahan di class induk tidak merembet tak terduga ke banyak turunan',
        'Karena inheritance tidak didukung JavaScript',
        'Karena composition selalu butuh kode lebih sedikit',
      ],
      1,
      'Hierarki yang dalam membuat setiap perubahan di induk berpotensi memengaruhi seluruh turunan. Masalah ini disebut "base class yang rapuh". Composition menyusun perilaku dari bagian kecil yang bisa diganti sendiri-sendiri.',
    ),
  ],
  practice: {
    id: 'frontend-basic/oop-javascript',
    title: 'Praktik bab ini',
    items: [
      'Buat satu objek dengan tiga cara, yaitu literal, factory, dan class, lalu bandingkan',
      'Buktikan di console bahwa method yang dilepas dari objeknya kehilangan `this`',
      'Refactor To-Do List menjadi class dengan private field',
      'Tambah satu perilaku baru lewat composition, bukan lewat `extends`',
    ],
  },
});

const chapter3 = defineChapter({
  slug: 'asynchronous-javascript',
  number: 3,
  title: 'Asynchronous JavaScript',
  summary:
    'Event loop, Promise, `async`, dan `await`, yaitu cara JavaScript menangani pekerjaan yang butuh waktu.',
  objectives: [
    'Menjelaskan urutan eksekusi antara kode sinkron, microtask, dan macrotask',
    'Menulis operasi paralel dengan `Promise.all` alih-alih `await` berantai',
    'Membatalkan permintaan yang tidak lagi dibutuhkan dengan `AbortController`',
  ],
  prerequisites: [{ category: 'frontend-basic', chapter: 'javascript-dari-nol' }],
  stackVersions: ['ECMAScript 2024'],
  // 2026-08-03: revisi ADR-0006 — setiap sub-bab kini menjelaskan istilahnya sendiri dan
  // menunjuk halaman dokumentasi resminya.
  // 2026-08-05: revisi kedalaman narasi (plans/revisi-kedalaman-narasi/) — paragraf penghubung
  // ditambahkan di titik transisi kode yang sebelumnya kosong.
  // 2026-09-05: revisi studi kasus, error, dan kesalahan umum
  // (plans/revisi-studi-kasus-error-kesalahan/) — ketiga bagian berjudul tetap ditambahkan di
  // seluruh 12 sub-bab. Angka 562 ms melawan 200 ms pada sub-bab paralel diukur sungguhan,
  // bukan diperkirakan.
  reviewedAt: '2026-09-05',
  lessons: lessonsAsync,
  quiz: [
    q(
      'fb3-q1',
      'Manakah yang dicetak lebih dulu?\n\nsetTimeout(() => console.log("A"), 0);\nPromise.resolve().then(() => console.log("B"));',
      ['A lalu B', 'B lalu A', 'Tergantung browser', 'Keduanya bersamaan'],
      1,
      'Callback Promise masuk antrean microtask, yang dikuras sampai habis sebelum event loop mengambil macrotask berikutnya seperti `setTimeout`. Jadi B selalu lebih dulu, di runtime mana pun.',
    ),
    q(
      'fb3-q2',
      'Kenapa `await` di dalam loop sering menjadi masalah performa?',
      [
        'Karena `await` lambat',
        'Karena setiap iterasi menunggu iterasi sebelumnya selesai, padahal permintaannya independen',
        'Karena loop tidak mendukung Promise',
        'Karena `await` membuat memori bocor',
      ],
      1,
      'Kalau operasinya tidak saling bergantung, jalankan bersamaan: kumpulkan promise-nya lalu `await Promise.all(...)`. Sepuluh permintaan @200ms menjadi ±200ms, bukan ±2 detik.',
    ),
    q(
      'fb3-q3',
      'Apa beda `Promise.all` dan `Promise.allSettled`?',
      [
        'Tidak ada bedanya',
        '`all` gagal begitu satu promise ditolak; `allSettled` selalu menunggu semuanya dan melaporkan hasil masing-masing',
        '`allSettled` lebih cepat',
        '`all` hanya untuk dua promise',
      ],
      1,
      'Pakai `all` kalau semua hasil dibutuhkan dan satu kegagalan membuat sisanya tidak berguna. Pakai `allSettled` kalau sebagian boleh gagal, misalnya memuat beberapa widget dashboard yang berdiri sendiri.',
    ),
  ],
  practice: {
    id: 'frontend-basic/asynchronous-javascript',
    title: 'Praktik bab ini',
    items: [
      'Prediksi urutan output sebuah kode campuran sinkron/microtask/macrotask, lalu buktikan',
      'Ubah tiga `await` berurutan menjadi satu `Promise.all` dan ukur selisihnya',
      'Tambahkan timeout 5 detik ke sebuah `fetch` dengan `AbortController`',
      'Tulis fungsi retry dengan backoff eksponensial dan batas 3 percobaan',
    ],
  },
});

const chapter4 = defineChapter({
  slug: 'manipulasi-dom',
  number: 4,
  title: 'Manipulasi DOM',
  summary:
    'Membaca dan mengubah halaman dari JavaScript, fondasi yang menjelaskan apa yang React otomatiskan.',
  objectives: [
    'Menyeleksi, membuat, dan menghapus elemen dengan aman',
    'Menjelaskan event delegation dan kapan ia menghemat banyak listener',
    'Menghindari `innerHTML` pada data yang berasal dari pengguna',
  ],
  prerequisites: [{ category: 'frontend-basic', chapter: 'javascript-dari-nol' }],
  stackVersions: ['DOM Living Standard'],
  // 2026-08-03: revisi ADR-0006 — setiap sub-bab kini menjelaskan istilahnya sendiri dan
  // menunjuk halaman dokumentasi resminya.
  // 2026-08-05: revisi kedalaman narasi (plans/revisi-kedalaman-narasi/) — paragraf penghubung
  // ditambahkan di titik transisi kode yang sebelumnya kosong.
  // 2026-09-06: revisi studi kasus, error, dan kesalahan umum
  // (plans/revisi-studi-kasus-error-kesalahan/) — ketiga bagian berjudul tetap ditambahkan
  // di seluruh 13 sub-bab. Seluruh pesan error DOM dan angka performa di dalamnya
  // dijalankan lebih dulu di Chromium sungguhan, termasuk 2147 ms melawan 4 ms pada
  // layout thrashing di sub-bab performa.
  reviewedAt: '2026-09-06',
  lessons: lessonsDom,
  quiz: [
    q(
      'fb4-q1',
      'Kenapa `element.innerHTML = dataPengguna` berbahaya?',
      [
        'Karena lambat',
        'Karena string HTML dari pengguna bisa berisi skrip atau atribut event yang ikut dieksekusi, dan itu celah XSS',
        'Karena `innerHTML` sudah usang',
        'Karena tidak berfungsi di semua browser',
      ],
      1,
      'Konten yang berasal dari pengguna harus diperlakukan sebagai teks, bukan markup. Pakai `textContent`; kalau HTML memang wajib, sanitasi dulu dengan library yang teruji.',
    ),
    q(
      'fb4-q2',
      'Apa keuntungan utama event delegation?',
      [
        'Membuat animasi lebih halus',
        'Satu listener di elemen induk menangani seluruh anak, termasuk anak yang ditambahkan kemudian',
        'Menghapus kebutuhan `preventDefault`',
        'Mempercepat CSS',
      ],
      1,
      'Alih-alih memasang listener ke setiap baris daftar, satu listener di container-nya sudah cukup. Elemen yang dibuat setelahnya otomatis ikut tertangani, dan jumlah listener tidak tumbuh seiring data.',
    ),
    q(
      'fb4-q3',
      'Apa yang menyebabkan "layout thrashing"?',
      [
        'Terlalu banyak file CSS',
        'Membaca properti layout dan menulis style secara bergantian di dalam loop, sehingga browser dipaksa menghitung ulang berkali-kali',
        'Memakai `classList` daripada `style`',
        'Memakai `DocumentFragment`',
      ],
      1,
      'Membaca `offsetHeight` memaksa browser menyelesaikan layout tertunda. Kalau itu dilakukan setelah setiap penulisan, layout dihitung ulang tiap iterasi. Kumpulkan semua pembacaan dulu, baru lakukan penulisannya.',
    ),
  ],
  practice: {
    id: 'frontend-basic/manipulasi-dom',
    title: 'Praktik bab ini',
    items: [
      'Render daftar dari array tanpa memakai `innerHTML` sama sekali',
      'Ganti sepuluh listener menjadi satu dengan event delegation',
      'Tangkap submit form dan ubah isinya menjadi objek dengan `FormData`',
      'Pakai `IntersectionObserver` untuk memuat gambar hanya saat terlihat',
    ],
  },
});

const chapter5 = defineChapter({
  slug: 'ajax-web-api',
  number: 5,
  title: 'AJAX & Web API',
  summary:
    'Mengambil data dari server tanpa memuat ulang halaman, dan API browser yang sering dipakai bersamanya.',
  objectives: [
    'Memanggil REST API dengan `fetch` beserta penanganan errornya yang benar',
    'Menjelaskan apa yang sebenarnya terjadi saat browser memblokir permintaan karena CORS',
    'Menampilkan empat keadaan UI untuk setiap pengambilan data',
  ],
  prerequisites: [
    { category: 'frontend-basic', chapter: 'asynchronous-javascript' },
    { category: 'frontend-basic', chapter: 'manipulasi-dom' },
  ],
  stackVersions: ['Fetch Standard', 'HTTP/1.1 & HTTP/2'],
  // 2026-08-03: revisi ADR-0006 — setiap sub-bab kini menjelaskan istilahnya sendiri dan
  // menunjuk halaman dokumentasi resminya.
  // 2026-08-05: revisi kedalaman narasi (plans/revisi-kedalaman-narasi/) — paragraf penghubung
  // ditambahkan di titik transisi kode yang sebelumnya kosong.
  // 2026-09-06: revisi studi kasus, error, dan kesalahan umum
  // (plans/revisi-studi-kasus-error-kesalahan/) — ketiga bagian berjudul tetap ditambahkan
  // di seluruh 12 sub-bab. Pesan error diuji terhadap server HTTP sungguhan dan Chromium,
  // termasuk pesan CORS lengkap dan QuotaExceededError pada localStorage.
  reviewedAt: '2026-09-06',
  lessons: lessonsAjax,
  quiz: [
    q(
      'fb5-q1',
      'Apa yang terjadi saat `fetch` menerima respons dengan status 404?',
      [
        'Promise-nya ditolak dan masuk ke `catch`',
        'Promise-nya tetap terpenuhi; kamu harus memeriksa `response.ok` sendiri',
        '`fetch` otomatis mengulang permintaan',
        'Browser menampilkan halaman error',
      ],
      1,
      '`fetch` hanya menolak untuk kegagalan jaringan atau permintaan yang dibatalkan. Respons 404 dan 500 tetap dianggap "berhasil diterima". Selalu periksa `response.ok` sebelum membaca body.',
    ),
    q(
      'fb5-q2',
      'Apa yang benar tentang CORS?',
      [
        'CORS mengamankan API dari akses tidak sah',
        'CORS adalah aturan yang ditegakkan browser; server tetap harus melakukan otorisasi sendiri',
        'CORS diatur oleh klien',
        'CORS mencegah SQL injection',
      ],
      1,
      'CORS hanya mengatur apakah *browser* mengizinkan JavaScript membaca respons lintas origin. `curl`, Postman, atau skrip server tidak terpengaruh sama sekali. Otorisasi tetap tanggung jawab server.',
    ),
    q(
      'fb5-q3',
      'Kenapa menyimpan token autentikasi di `localStorage` berisiko?',
      [
        'Karena `localStorage` terlalu kecil',
        'Karena skrip apa pun yang berjalan di halaman itu bisa membacanya, sehingga satu celah XSS berarti token tercuri',
        'Karena `localStorage` dikirim otomatis ke server',
        'Karena datanya hilang saat tab ditutup',
      ],
      1,
      'Cookie `HttpOnly` tidak bisa dibaca JavaScript, sehingga XSS tidak langsung berarti pencurian token. Konsekuensinya, auth berbasis cookie membutuhkan perlindungan CSRF.',
    ),
  ],
  practice: {
    id: 'frontend-basic/ajax-web-api',
    title: 'Praktik bab ini',
    items: [
      'Panggil satu REST API publik dan tangani 404 secara eksplisit',
      'Tampilkan keempat keadaan UI untuk satu daftar data',
      'Tambahkan pembatalan permintaan saat kotak pencarian diketik cepat',
      'Buat satu fungsi wrapper `fetch` dengan timeout dan bentuk error yang seragam',
    ],
  },
});

const chapterTsFondasi = defineChapter({
  slug: 'fondasi-typescript',
  number: 6,
  title: 'Fondasi TypeScript',
  summary:
    'Menangkap bug sebelum kode dijalankan. Dari memasang TypeScript dan membedakan tugas node dari tsc, sampai tipe dasar, function, object, union, narrowing, dan tipe khusus untuk data yang belum diketahui.',
  objectives: [
    'Menjelaskan bug apa yang ditangkap TypeScript dan apa yang tidak, termasuk data dari luar program',
    'Menyiapkan folder kerja dengan TypeScript 6.0.3 dan membedakan tugas `node` dari `npx tsc`',
    'Memanfaatkan type inference dan mengenali tempat yang tetap wajib diberi tipe',
    'Memberi tipe pada function, object, array, dan tuple',
    'Memakai union type dan narrowing, serta menghindari jebakan `typeof null`, truthiness, dan `as`',
    'Memakai `unknown` dan `never` dengan benar, lalu membaca pesan error `tsc` yang panjang',
    'Memigrasikan modul JavaScript ke TypeScript tanpa mengubah perilakunya',
  ],
  prerequisites: [
    { category: 'frontend-basic', chapter: 'javascript-dari-nol' },
    { category: 'frontend-basic', chapter: 'ajax-web-api' },
  ],
  stackVersions: ['TypeScript 6.0', 'Node.js 26'],
  // 2026-10-10: bab baru (plans/typescript-frontend-basic/). Bab JSX dan TSX bergeser ke belakang.
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (TypeScript 6.0.3 dan Node 26.5.0 di proyek latihan
  // scratchpad, bukan dependency situs). Keluaran tersimpan di plans/typescript-frontend-basic/keluaran/
  // dan contohnya diarsipkan di contoh/bab6-contoh.tar.gz:
  //   - setiap sampel kode dijalankan dengan `npx tsc` dan `node`, lalu dibuktikan identik dengan
  //     file yang dijalankan memakai cocokkan-kode.mjs
  //   - `node file.ts` dicoba di Node 20.20.2, 22.23.2, 24.21.0, dan 26.5.0 lewat container
  //   - `npm init -y` dicoba di npm 10, 11, dan 12 karena hanya dua yang terakhir menulis commonjs
  //   - kode todo.js, main.js, dan toko-todo.js di praktik 6.8 diambil dari materi bab 1 dengan skrip,
  //     bukan diketik ulang
  //
  // TIGA HASIL YANG MELAWAN DUGAAN AWAL, dan materinya ditulis mengikuti hasil:
  //   - `let catatan = null` lalu diisi teks TIDAK ditolak. Variabel yang dimulai dari null atau []
  //     menunda tebakannya dan menerima apa pun (sub-bab 6.3).
  //   - Menulis tipe kembalian `Tugas[]` TIDAK menangkap field berlebih di dalam callback map
  //     (sub-bab 6.1 dan 6.5).
  //   - `Array.isArray` pada nilai unknown menghasilkan any[], sehingga salah ketik lolos (sub-bab 6.7).
  //
  // Temuan di materi lama: `buatToko` di studi kasus bab 1 membuat tugas tanpa `dibuatPada`, padahal
  // kontrak data bab 1 mewajibkannya. Bab 1 tidak diubah. Praktik 6.8 memakainya sebagai studi kasus.
  reviewedAt: '2026-10-10',
  lessons: lessonsTsFondasi,
  quiz: [
    q(
      'fbts1-q1',
      "File `halo.ts` berisi `let selesai: boolean = false;` lalu `selesai = 'sudah';`. Apa yang terjadi saat `node halo.ts` dijalankan?",
      [
        'Node berhenti dengan type error',
        'Program berjalan dan mencetak `sudah`, karena Node hanya membuang tipe tanpa memeriksanya',
        'Node mengubah nilainya menjadi `false`',
        'Node meminta `npx tsc` dijalankan lebih dulu',
      ],
      1,
      'Node menjalankan file `.ts` dengan type stripping, yaitu membuang tulisan tipe lalu menjalankan sisanya. Pemeriksaan tipe hanya dilakukan `npx tsc`, yang untuk file ini melaporkan TS2322 dan keluar dengan exit code 2.',
    ),
    q(
      'fbts1-q2',
      'Teks dari elemen `<select>` bertipe `string` ingin dikirim ke `saring`, yang hanya menerima `Filter`. Cara mana yang paling aman?',
      [
        '`saring(daftar, dariSelect as Filter)`',
        'Membandingkan `dariSelect` dengan ketiga nilai yang sah, lalu memanggil `saring` di dalam `if`',
        'Mengubah tipe parameter `saring` menjadi `string`',
        'Menyimpan `dariSelect` ke variabel bertipe `any` lebih dulu',
      ],
      1,
      'Perbandingan itu adalah narrowing, sehingga di dalam `if` tipenya menyempit menjadi `Filter`, dan nilai yang tidak dikenal bisa ditangani di `else`. `as` dan `any` tidak memeriksa apa pun. Di sub-bab 6.6, `as Filter` membuat `saring` diam-diam mengembalikan `undefined`.',
    ),
    q(
      'fbts1-q3',
      'Data dari `JSON.parse` disimpan ke variabel `unknown`, lalu diperiksa dengan `Array.isArray(data)`. Kenapa salah ketik `item.judull` di dalam `for (const item of data)` tetap lolos `tsc`?',
      [
        'Karena `unknown` sama saja dengan `any`',
        'Karena `Array.isArray` mempersempit `unknown` menjadi `any[]`, sehingga setiap `item` bertipe `any`',
        'Karena `tsc` tidak memeriksa isi perulangan',
        'Karena `judull` dianggap field opsional',
      ],
      1,
      'Simpan hasilnya ke variabel bertipe `unknown[]`, misalnya `const isi: unknown[] = data`. Dengan begitu setiap isi tetap `unknown` dan wajib dibuktikan bentuknya sebelum dipakai.',
    ),
  ],
  practice: {
    id: 'frontend-basic/fondasi-typescript',
    title: 'Praktik bab ini',
    items: [
      'Siapkan folder `belajar-ts` sendiri, lalu buktikan bahwa `node` tetap menjalankan file yang masih punya type error',
      'Jalankan trik `--emitDeclarationOnly` pada file berisi `let` dan `const`, lalu jelaskan perbedaan tipe hasilnya',
      'Tulis satu function dengan parameter opsional dan tipe kembalian, lalu buat satu `return` yang sengaja melanggar janjinya',
      'Tambah anggota keempat ke sebuah literal union, dan biarkan pengaman `never` menunjuk `switch` yang tertinggal',
      'Selesaikan praktik 6.8, termasuk latihan mengubah `ubahJudul` agar menerima object',
    ],
  },
});

const chapterTsData = defineChapter({
  slug: 'memodelkan-data-typescript',
  number: 7,
  title: 'Memodelkan Data dengan TypeScript',
  summary:
    'Menulis bentuk data yang membuat kesalahan sulit terjadi. Dari type dan interface, readonly dan as const, discriminated union untuk keadaan UI, generic, utility types, sampai class, ditutup dengan lapisan data bertipe untuk klien API bab 5.',
  objectives: [
    'Memilih antara `type` dan `interface`, dan mengenali jebakan `&` serta deklarasi ganda',
    'Memakai field opsional, `readonly`, dan `as const`, termasuk pengganti `enum`',
    'Memodelkan keadaan UI dengan discriminated union sehingga kombinasi mustahil tidak bisa ditulis',
    'Menulis generic yang jujur dan mengenali generic yang menyamar sebagai `as`',
    'Memakai `Partial`, `Pick`, `Omit`, `Record`, `keyof`, dan `typeof` tanpa melupakan bahwa tipe tidak menyaring data',
    'Memakai class dengan TypeScript dan memilih `#` daripada `private` untuk data yang benar-benar privat',
    'Membangun lapisan data yang memvalidasi data server sebelum dipakai',
  ],
  prerequisites: [{ category: 'frontend-basic', chapter: 'fondasi-typescript' }],
  stackVersions: ['TypeScript 6.0', 'Node.js 26'],
  // 2026-10-10: bab baru (plans/typescript-frontend-basic/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (TypeScript 6.0.3 dan Node 26.5.0 di proyek latihan
  // scratchpad). Keluaran di plans/typescript-frontend-basic/keluaran/7-*.txt, contoh di
  // contoh/bab6-7-contoh.tar.gz:
  //   - setiap sampel kode dijalankan dan dibuktikan identik dengan file yang dijalankan
  //   - praktik 7.8 dijalankan terhadap jsonplaceholder sungguhan; data rusak ditirukan dengan URL data:
  //   - class Tugas di 7.7 diambil dari materi bab 2 dengan skrip, bukan diketik ulang
  //
  // HASIL YANG MELAWAN DUGAAN AWAL, dan materinya ditulis mengikuti hasil:
  //   - Omit menerima nama field yang salah ketik tanpa error, Pick menolaknya (7.5).
  //   - Tipe Partial<Omit<...>> yang ketat tetap tembus kalau object lewat variabel, karena spread
  //     menyalin semua field saat berjalan (7.5).
  //   - Field `#` tanpa tipe di class bab 2 tidak ditolak; TypeScript menebak tipenya dari constructor (7.7).
  //   - Object.freeze hanya memberi literal type dan readonly di lapisan luar (7.2).
  reviewedAt: '2026-10-10',
  lessons: lessonsTsData,
  quiz: [
    q(
      'fbts2-q1',
      "Dengan `type Keadaan = { status: 'memuat' } | { status: 'gagal'; pesan: string } | { status: 'berhasil'; data: Pengguna[] }`, kenapa `const k: Keadaan = { status: 'gagal' }` ditolak?",
      [
        'Karena `status` harus ditulis dengan `as const`',
        'Karena varian gagal mewajibkan field `pesan`, dan TypeScript tahu varian mana yang dimaksud dari nilai `status`',
        'Karena discriminated union tidak boleh punya lebih dari dua varian',
        'Karena `gagal` bukan teks yang sah',
      ],
      1,
      "Field `status` adalah pembeda. Begitu nilainya `'gagal'`, TypeScript memeriksa object itu terhadap varian gagal, yang mewajibkan `pesan`. Inilah yang membuat keadaan mustahil, seperti gagal tanpa pesan, tidak bisa ditulis.",
    ),
    q(
      'fbts2-q2',
      "Function `ubahTugas` menerima `Partial<Omit<Tugas, 'id'>>` dan menggabungkannya dengan spread. Isi form disimpan dulu ke variabel `dariForm`, yang ternyata membawa field `id`. Apa yang terjadi?",
      [
        '`tsc` menolak karena `id` sudah dibuang lewat `Omit`',
        '`tsc` diam, dan spread menimpa `id` tugas dengan isi dari form',
        'Node menolak field `id` saat program berjalan',
        'Field `id` otomatis dibuang oleh `Omit` saat program berjalan',
      ],
      1,
      'Pemeriksaan field berlebih hanya berlaku untuk object yang ditulis langsung, dan tipe dibuang saat berjalan. Spread menyalin semua field yang ada. Perbaikannya menyalin field yang diizinkan satu per satu.',
    ),
    q(
      'fbts2-q3',
      'Class `Pengguna` punya field `private kataSandi`. Object-nya dikirim ke log dengan `JSON.stringify`. Apa yang tercetak?',
      [
        'Tidak ada, karena `private` menyembunyikan field itu',
        'Isi `kataSandi` ikut tercetak, karena `private` hanya berlaku saat `tsc` memeriksa',
        'Program berhenti dengan error',
        'Field itu tercetak sebagai `[private]`',
      ],
      1,
      '`private` milik TypeScript dibuang saat berjalan. Field `#kataSandi` milik JavaScript tidak akan ikut tercetak oleh `JSON.stringify` maupun `console.log`.',
    ),
  ],
  practice: {
    id: 'frontend-basic/memodelkan-data-typescript',
    title: 'Praktik bab ini',
    items: [
      'Tulis dua `interface` bernama sama di dua file, lalu temukan dari mana field tambahan datang saat object ditolak',
      'Ganti satu `enum` dari contoh internet dengan object `as const` dan tipe turunannya',
      'Modelkan keadaan sebuah form kirim dengan discriminated union, termasuk keadaan mengirim dan terkirim',
      'Temukan satu function `ambil<T>` yang mengembalikan `res.json()` di kode contoh, lalu ubah menjadi versi yang mengembalikan `unknown`',
      'Selesaikan praktik 7.8, termasuk latihan menambah field `username`',
    ],
  },
});

const chapterTsProject = defineChapter({
  slug: 'typescript-dalam-project',
  number: 8,
  title: 'TypeScript dalam Project',
  summary:
    'Membawa TypeScript dari file latihan ke project sungguhan. Dari tsconfig dan strict, modul dan import type, declaration file, data dari luar dan type guard, DOM, build ke browser, sampai migrasi bertahap dan sekilas TypeScript 7, ditutup dengan memindahkan To-Do List dan klien API ke TypeScript dan menjalankannya di browser.',
  objectives: [
    'Membaca `tsconfig.json`, termasuk opsi turunan yang terlihat lewat `--showConfig`, dan alasan `strict` menyala',
    'Menulis modul ESM dengan `import type` dan akhiran `.ts` yang bekerja di Node maupun setelah build',
    'Memasang `@types/node` dan menulis declaration file untuk kode JavaScript yang tidak membawa tipe',
    'Memeriksa data dari luar dengan type guard sebelum memakainya, dan tahu kapan butuh library validasi',
    'Membuktikan jenis elemen DOM dengan `instanceof` alih-alih memaksanya dengan `as`',
    'Mem-build TypeScript untuk browser dengan konfigurasi tersendiri, source map, dan `noEmitOnError`',
    'Memindahkan project JavaScript satu file demi satu file dengan `allowJs`, `// @ts-check`, dan JSDoc',
  ],
  prerequisites: [
    { category: 'frontend-basic', chapter: 'memodelkan-data-typescript' },
    { category: 'frontend-basic', chapter: 'manipulasi-dom' },
  ],
  stackVersions: ['TypeScript 6.0', 'Node.js 26'],
  // 2026-10-10: bab baru (plans/typescript-frontend-basic/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (TypeScript 6.0.3 di proyek latihan scratchpad,
  // Node 26.5.0, dan Node 24.21.0 dengan npm 11.19.0 untuk keluaran yang memuat baris npm).
  // Keluaran di plans/typescript-frontend-basic/keluaran/8-*.txt, contoh di
  // contoh/bab6-8-contoh.tar.gz:
  //   - setiap sampel kode dan keluaran dibuktikan identik dengan file dan transkrip aslinya
  //   - 8.5, 8.6, dan 8.8 dijalankan di Chromium 153; praktik 8.8 disajikan dengan `npx serve`
  //     14.2.6 dan mengambil data dari jsonplaceholder sungguhan, keadaan gagal ditirukan dengan
  //     balasan 500 dari skrip penguji
  //   - TypeScript 7.0.2 di 8.7 dijalankan lewat `npx -p`, tidak pernah masuk dependency situs
  //
  // HASIL YANG MELAWAN DUGAAN AWAL, dan materinya ditulis mengikuti hasil:
  //   - `noEmitOnError` tidak menghapus `dist` lama, jadi build yang gagal meninggalkan kode lama
  //     yang tetap tampil normal (8.6).
  //   - TypeScript 6 mengembalikan 1 hanya saat `noEmitOnError` membatalkan pembuatan file, dan 2 untuk
  //     type error lain, termasuk `npx tsc` biasa dengan `noEmit`. TypeScript 7 mengembalikan 1 untuk
  //     error yang sama (8.6, 8.7).
  //   - Impor `./todo.js` setelah file menjadi `todo.ts` lolos `tsc` tetapi gagal di Node (8.7).
  //   - `ignoreDeprecations` hanya bekerja di TypeScript 6; versi 7 menolak opsinya dengan TS5108
  //     dan TS5102 (8.7).
  //   - `new Map()` tanpa tipe menyembunyikan sebagian besar error di `render.js` bab 4 (8.8).
  //   - Penangan `change` dari potongan bab 4 tidak menggambar ulang, sehingga kelas `selesai`
  //     terlambat satu aksi dengan toko praktik ini. Dijadikan studi kasus 8.8 (8.8).
  reviewedAt: '2026-10-10',
  lessons: lessonsTsProject,
  quiz: [
    q(
      'fbts3-q1',
      'Build terakhir gagal karena type error, padahal `noEmitOnError` menyala. Halaman tetap tampil normal. Kode mana yang sedang dijalankan browser?',
      [
        'Kode terbaru, karena browser membaca `src`',
        'Kode dari build terakhir yang berhasil, karena `noEmitOnError` tidak menghapus isi `dist` yang lama',
        'Tidak ada, karena `noEmitOnError` mengosongkan `dist`',
        'Kode terbaru tanpa bagian yang error',
      ],
      1,
      'Browser hanya membaca `dist`. `noEmitOnError` menahan pembuatan file baru selama ada error, tetapi file lama tetap di tempatnya. Halaman yang tampil normal belum tentu memakai kode terbarumu, jadi keluaran build di terminal harus dibaca.',
    ),
    q(
      'fbts3-q2',
      'Baris di bawah komentar `// @ts-expect-error` sudah diperbaiki sehingga tidak ada error lagi. Apa yang terjadi saat `npx tsc` dijalankan?',
      [
        'Tidak terjadi apa-apa, sama seperti `// @ts-ignore`',
        '`tsc` melapor TS2578, karena komentar itu sudah tidak dibutuhkan',
        'Baris itu dilewati saat program berjalan',
        '`tsc` menghapus komentarnya secara otomatis',
      ],
      1,
      'Inilah beda `@ts-expect-error` dengan `@ts-ignore`. Yang pertama melapor saat tidak ada error untuk dibungkam, sehingga komentar yang basi ketahuan. Yang kedua diam selamanya, dan bisa membungkam error baru di baris yang sama.',
    ),
    q(
      'fbts3-q3',
      "Kenapa `elemen('#kata', HTMLInputElement)` dari praktik 8.8 lebih aman daripada `document.querySelector('#kata') as HTMLInputElement`?",
      [
        'Karena lebih cepat dijalankan browser',
        'Karena `instanceof` membuktikan jenis elemen saat program berjalan, sedangkan `as` hanya membungkam `tsc`',
        'Karena `as` tidak bisa dipakai di file `.ts`',
        'Karena `querySelector` tidak bisa menemukan input',
      ],
      1,
      '`as` tidak memeriksa apa pun. Kalau HTML berubah, kode tetap berjalan dengan elemen yang salah tanpa pesan. `instanceof` memeriksa elemen yang sebenarnya dan melempar error yang menyebut selektor serta jenis yang diharapkan.',
    ),
  ],
  practice: {
    id: 'frontend-basic/typescript-dalam-project',
    title: 'Praktik bab ini',
    items: [
      'Jalankan `npx tsc --showConfig` di folder latihanmu, lalu jelaskan dari mana setiap opsi yang tidak kamu tulis berasal',
      'Tulis type guard untuk isi `localStorage`, lalu buktikan ia menolak data yang rusak',
      'Buat `tsconfig.build.json` dengan `extends`, lalu buktikan `noEmitOnError` menahan build yang salah',
      'Pindahkan satu file JavaScript lama dengan `// @ts-check` dan JSDoc sebelum mengganti namanya',
      'Selesaikan praktik 8.8, termasuk latihan menyimpan tugas ke `localStorage`',
    ],
  },
});

const chapterJsxTsx = defineChapter({
  slug: 'jsx-dan-tsx',
  number: 9,
  title: 'Perbedaan JSX dan TSX',
  summary:
    'Jembatan dari JavaScript murni ke React, dan apa yang ditambahkan TypeScript di atasnya.',
  objectives: [
    'Menjelaskan JSX sebagai gula sintaks untuk pemanggilan fungsi biasa',
    'Memberi tipe pada props, children, event, dan ref di file `.tsx`',
    'Memutuskan kapan sebuah project sebaiknya memakai TSX sejak awal',
  ],
  prerequisites: [
    { category: 'frontend-basic', chapter: 'manipulasi-dom' },
    { category: 'frontend-basic', chapter: 'oop-javascript' },
  ],
  stackVersions: ['React 19.2', 'TypeScript 6.0'],
  // 2026-08-03: revisi ADR-0006 — setiap sub-bab kini menjelaskan istilahnya sendiri dan
  // menunjuk halaman dokumentasi resminya. Dengan bab ini, seluruh Frontend Basic tuntas.
  // 2026-08-05: revisi kedalaman narasi (plans/revisi-kedalaman-narasi/) — paragraf penghubung
  // ditambahkan di titik transisi kode yang sebelumnya kosong. Dengan bab ini, seluruh
  // Frontend Basic tuntas untuk pass kedalaman narasi juga.
  // 2026-09-06: revisi studi kasus, error, dan kesalahan umum
  // (plans/revisi-studi-kasus-error-kesalahan/) — ketiga bagian berjudul tetap ditambahkan
  // di seluruh 11 sub-bab. Pesan error TypeScript diambil dari `tsc` 5.9.3 sungguhan
  // dengan tipe React asli, dan peringatan runtime React diuji lewat renderToStaticMarkup.
  // Frontend Basic TUNTAS, 76 sub-bab.
  // 2026-10-10: menjadi bab 9 setelah tiga bab TypeScript masuk sebagai bab 6 sampai 8
  // (plans/typescript-frontend-basic/). Hanya nomor rujukan yang berubah: 6.x menjadi 9.x di bab
  // ini dan di Frontend Intermediate, dan paragraf penutup kini menyebut sembilan bab. Id kuis
  // `fb6-*` dan id praktik tetap, karena tersimpan di progres pembaca.
  // 2026-10-11: diverifikasi ulang dengan TypeScript 6.0.3 berdampingan dengan 5.9.3, memakai
  // `react` 19.2.8 dan `@types/react` 19.2.18 seperti situs (plans/sisa-typescript/). Seluruh 28
  // blok error dan file komponen lengkap memberi keluaran yang sama di kedua versi, jadi labelnya
  // naik ke 6.0. Tiga contoh tsconfig minimal (9.6 dan 9.10) justru hanya sah di 6.0, karena 5.9.3
  // memakai target dan module bawaan lama. Keluaran yang keliru sejak 2026-09-06, di kedua versi,
  // dibetulkan:
  //   - `useRef<HTMLInputElement>()` di tipe React 19 adalah TS2554, bukan TS2322 MutableRefObject.
  //   - `respons.json()` bertipe any, jadi TS18046 hanya muncul bila hasilnya ditulis `unknown`.
  //   - "Unterminated JSX contents" bukan pesan tsc. tsc melaporkan TS17008 dan TS1005.
  //   - TS2307 untuk `./format` berarti file tidak ada. File `.js` tanpa allowJs memberi TS7016.
  //   - Pesan lengkap TS2322 `onclick`, TS2875 beserta TS7026, `IntrinsicAttributes & Props`,
  //     `EventTarget & HTMLElement`, dan TS2820 dengan saran ejaan.
  //   - Tabel.tsx 9.9 memakai ReactNode tanpa impor, dan `textAlign: 'kiri'` yang ditolak tipe CSS
  //     dan diabaikan Chromium 153. Kini diimpor dan dipetakan ke `left` dan `right`.
  // Sub-bab 9.5 kini berfungsi sebagai pengingat bab 6 sampai 8 dan menunjuk 7.1 untuk
  // `interface` lawan `type`.
  reviewedAt: '2026-10-11',
  lessons: lessonsJsxTsx,
  quiz: [
    q(
      'fb6-q1',
      'JSX sebenarnya berubah menjadi apa setelah dikompilasi?',
      [
        'String HTML',
        'Pemanggilan fungsi yang mengembalikan objek deskripsi elemen',
        'Perintah `document.createElement` langsung',
        'Template literal',
      ],
      1,
      '`<h1>Halo</h1>` menjadi kira-kira `jsx("h1", { children: "Halo" })`, yang mengembalikan objek biasa. React memakai objek itu untuk memutuskan apa yang perlu diubah di DOM sungguhan.',
    ),
    q(
      'fb6-q2',
      'Apa masalah kode `{items.length && <List />}` ketika `items` kosong?',
      [
        'Tidak ada masalah',
        'React menampilkan angka 0 di layar, karena `0` adalah nilai falsy yang tetap dirender',
        'React melempar error',
        'Komponen dirender dua kali',
      ],
      1,
      '`0 && x` menghasilkan `0`, dan React merender angka nol sebagai teks. Pakai `items.length > 0 && <List />` supaya sisi kirinya benar-benar boolean.',
    ),
    q(
      'fb6-q3',
      'Apa keuntungan utama `.tsx` dibanding `.jsx`?',
      [
        'File-nya lebih kecil',
        'Kesalahan props, event, dan bentuk data tertangkap saat menulis, bukan saat aplikasi dijalankan',
        'Rendering lebih cepat',
        'Tidak perlu `key` pada list',
      ],
      1,
      'TypeScript memindahkan sekelas bug dari runtime ke waktu tulis. Biayanya adalah waktu belajar dan sedikit tambahan sintaks; imbalannya terasa begitu jumlah komponen bertambah.',
    ),
  ],
  practice: {
    id: 'frontend-basic/jsx-dan-tsx',
    title: 'Praktik bab ini',
    items: [
      'Tulis satu komponen dalam JSX, lalu konversikan ke TSX',
      'Beri tipe pada props yang punya nilai opsional dan nilai default',
      'Ketik satu handler `onChange` dan satu `useRef` untuk elemen input',
      'Ubah komponen dengan tiga boolean prop menjadi satu discriminated union',
    ],
  },
});

export const frontendBasic = defineCategory({
  slug: 'frontend-basic',
  track: 'fullstack',
  order: 1,
  title: 'Frontend Basic',
  tagline: 'Fondasi yang menentukan segalanya',
  description:
    'Tanpa bab-bab ini, React akan terasa seperti sihir yang kadang bekerja. Mulai dari JavaScript nol, lalu objek, asinkron, DOM, pengambilan data, TypeScript, dan berakhir di JSX sebagai jembatan ke React.',
  chapters: [
    chapter1,
    chapter2,
    chapter3,
    chapter4,
    chapter5,
    chapterTsFondasi,
    chapterTsData,
    chapterTsProject,
    chapterJsxTsx,
  ],
});
