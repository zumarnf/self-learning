import {
  callout,
  checklist,
  code,
  divider,
  h2,
  p,
  references,
  table,
  terms,
  ul,
} from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Frontend Basic — Chapter 8, TypeScript inside a real project.
 *
 * Every command output and error message below was produced with TypeScript 6.0.3 on Node 26.5.0.
 * From 8.6 onwards, transcripts that show npm's own lines were captured on Node 24.21.0 with
 * npm 11.19.0 (node:24-alpine), because npm 12 prints extra `npm notice run` lines. TypeScript 7.0.2
 * output in 8.7 came from `npx -p typescript@7.0.2` and never touched this site's dependencies.
 * Transcripts live in plans/typescript-frontend-basic/keluaran/. Browser behaviour was checked in
 * Chromium 153; the 8.8 app was served with `npx serve` 14.2.6.
 * Sample outputs spell the source map comment as `//${'#'} sourceMappingURL=`. Vite reads the
 * last line of that shape anywhere in a source file as the file's own source map, and would go
 * looking for sapa.js.map next to this file. The rendered text is unchanged.
 * This chapter keeps the promises chapters 6 and 7 made: the tsconfig options they postponed,
 * type guards, the DOM, and the browser build.
 */
export const lessons: LessonDraft[] = [
  written(
    'tsconfig-dan-strict',
    'tsconfig dan strict',
    21,
    'Membaca tsconfig.json yang dipakai sejak bab 6 baris demi baris, memahami apa saja yang dinyalakan strict, dan menambah pemeriksaan yang belum termasuk di dalamnya.',
    [
      p(
        'Sejak sub-bab 6.2 kamu menyalin enam baris ke `tsconfig.json` dengan janji bahwa isinya dijelaskan di bab 8. Sekarang seorang teman memperlihatkan `tsconfig.json` miliknya, hasil `npx tsc --init`, yang panjangnya puluhan baris dan berisi banyak opsi yang belum pernah kamu lihat. Ia juga bilang pernah mematikan `strict` karena "errornya kebanyakan". Kamu ingin tahu apa yang sebenarnya diatur file itu, dan apa yang hilang kalau `strict` dimatikan.',
      ),
      p(
        'Sub-bab ini membaca `tsconfig.json` milikmu satu per satu, memperlihatkan opsi tersembunyi yang ikut menyala, lalu membongkar `strict` menjadi pemeriksaan-pemeriksaan yang sudah kamu temui di bab 6 dan 7. Bagian terakhir menepati janji sub-bab 6.5, yaitu pengaturan yang membuat `daftar[5]` ikut diperiksa.',
      ),
      p(
        'Bayangkan pengaturan pemeriksa ejaan di aplikasi pengolah kata. Ada pilihan untuk memeriksa tata bahasa, mengabaikan kata berhuruf kapital semua, atau menandai kalimat yang terlalu panjang. Dokumen yang sama bisa penuh garis merah atau bersih, tergantung pengaturannya. `tsconfig.json` adalah halaman pengaturan itu. Batas analoginya, pemeriksa ejaan yang dimatikan tetap meninggalkan dokumen yang sama, sedangkan mematikan `strict` di TypeScript membuat kode yang sama terlihat benar padahal tidak, karena bug-nya tidak hilang, hanya tidak dilaporkan.',
      ),

      terms(
        {
          term: 'compilerOptions',
          meaning:
            'Bagian di dalam `tsconfig.json` yang berisi semua pengaturan pemeriksaan, dibaca "kompailer opsyens". Setiap baris di dalamnya adalah satu opsi dan nilainya, misalnya `"noEmit": true`. Nama opsi peka huruf besar dan kecil, dan salah ketik dilaporkan dengan saran nama yang benar.',
        },
        {
          term: 'strict',
          meaning:
            'Satu opsi yang menyalakan sekumpulan pemeriksaan ketat sekaligus, dibaca "strik". Di TypeScript 6, opsi ini menyala sebagai bawaan walaupun tidak ditulis. Isinya antara lain `noImplicitAny`, `strictNullChecks`, `strictPropertyInitialization`, dan `useUnknownInCatchVariables`, yang semuanya sudah kamu temui sebagai pesan error di bab 6 dan 7.',
        },
        {
          term: 'noUncheckedIndexedAccess',
          meaning:
            'Opsi tambahan di luar `strict` yang membuat setiap akses lewat indeks, seperti `daftar[5]`, dianggap bisa `undefined`, dibaca "no ancekt indeksd akses". Inilah pengaturan yang dijanjikan sub-bab 6.5. Ia menangkap bug indeks di luar batas, dengan harga lebih banyak pemeriksaan yang harus ditulis.',
        },
        {
          term: '--showConfig',
          meaning:
            'Pilihan perintah yang mencetak pengaturan yang benar-benar berlaku, tanpa memeriksa kode, dibaca "show konfig". Hasilnya sering lebih panjang dari `tsconfig.json` yang kamu tulis, karena beberapa opsi menyalakan opsi lain sebagai turunan.',
        },
        {
          term: 'include dan exclude',
          meaning:
            'Dua bagian opsional di luar `compilerOptions` yang menentukan file mana yang diperiksa. Kalau tidak ditulis, `tsc` memeriksa semua file `.ts` di folder dan subfolder, seperti yang disebut pesan `TS18003` di sub-bab 6.2, yaitu `**/*`. `exclude` dipakai untuk mengecualikan folder, misalnya folder hasil build.',
        },
        {
          term: 'JSONC',
          meaning:
            'Singkatan dari JSON with Comments, dibaca "jeison si". Bentuk JSON yang mengizinkan komentar dan koma di akhir daftar. `tsconfig.json` ditulis dalam bentuk ini, sehingga templat hasil `tsc --init` boleh berisi baris komentar yang diawali `//`. File JSON biasa, seperti `package.json`, tidak mengizinkannya.',
        },
      ),

      h2('Enam baris yang kamu salin'),
      code(
        'json',
        `
        {
          "compilerOptions": {
            "noEmit": true,
            "target": "esnext",
            "module": "nodenext",
            "rewriteRelativeImportExtensions": true,
            "erasableSyntaxOnly": true,
            "verbatimModuleSyntax": true
          }
        }
        `,
        { filename: 'tsconfig.json' },
      ),
      table(
        ['Opsi', 'Artinya', 'Pernah kamu lihat di'],
        [
          [
            '`noEmit`',
            '`tsc` hanya memeriksa, tidak membuat file `.js`',
            'Sub-bab 6.2, karena Node menjalankan `.ts` sendiri',
          ],
          [
            '`target`',
            'Versi JavaScript yang dianggap tersedia. `esnext` berarti versi terbaru',
            'Belum. Penting saat membuat file untuk browser di sub-bab 8.6',
          ],
          [
            '`module`',
            'Aturan modul yang dipakai. `nodenext` mengikuti aturan Node, termasuk field `type` di `package.json`',
            'Sub-bab 6.2, error TS1295 saat `type` masih `commonjs`',
          ],
          [
            '`rewriteRelativeImportExtensions`',
            'Mengizinkan `import` dengan akhiran `.ts`, dan mengubahnya menjadi `.js` kalau suatu saat `tsc` membuat file',
            'Praktik 6.8. Dibahas di sub-bab 8.2',
          ],
          [
            '`erasableSyntaxOnly`',
            'Menolak tulisan TypeScript yang tidak bisa dibuang, seperti `enum`',
            'Sub-bab 6.2 dan 7.7, error TS1294',
          ],
          [
            '`verbatimModuleSyntax`',
            'Mewajibkan `import type` untuk tipe',
            'Praktik 6.8, error TS1484',
          ],
        ],
      ),
      p(
        'Keenam opsi ini dianjurkan dokumentasi resmi Node untuk menjalankan TypeScript secara langsung. Perhatikan apa yang tidak ada di daftar ini, yaitu `strict`. Ia tidak perlu ditulis, karena TypeScript 6 menyalakannya sebagai bawaan.',
      ),

      h2('Pengaturan yang benar-benar berlaku'),
      code(
        'bash',
        `
        $ npx tsc --showConfig
        {
            "compilerOptions": {
                "noEmit": true,
                "target": "esnext",
                "module": "nodenext",
                "rewriteRelativeImportExtensions": true,
                "erasableSyntaxOnly": true,
                "verbatimModuleSyntax": true,
                "allowImportingTsExtensions": true,
                "moduleResolution": "nodenext",
                "moduleDetection": "force",
                "isolatedModules": true,
                "preserveConstEnums": true
            },
            "files": [
                "./contoh.ts"
            ]
        }
        `,
      ),
      p(
        'Lima opsi terakhir di `compilerOptions` tidak pernah kamu tulis. Mereka menyala sebagai akibat dari opsi lain. `moduleDetection: force` menarik untuk diperhatikan, karena itulah alasan setiap file di folder kerjamu diperlakukan sebagai modul tersendiri, sehingga dua file boleh sama-sama punya `type Tugas` tanpa saling bentrok sejak bab 6. `allowImportingTsExtensions` adalah opsi yang mengizinkan `import` berakhiran `.ts`, dan ia ikut menyala berkat `rewriteRelativeImportExtensions`. Kalau opsi itu dicabut dari `tsconfig.json`, `allowImportingTsExtensions` ikut hilang dari daftar ini. Bagian `files` mendaftar file yang akan diperiksa.',
      ),

      h2('strict adalah kumpulan'),
      p(
        'Untuk melihat apa yang dikerjakan `strict`, matikan sebentar dengan menambah `"strict": false`, lalu periksa file berikut.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        const daftar: Tugas[] = [{ id: 'a1', judul: 'Belajar closure', selesai: false }];

        function cetak(t) {
          console.log(t.judul);
        }

        let catatan: string = null;
        console.log(daftar[5].judul, catatan);
        cetak(daftar[0]);
        `,
        { filename: 'contoh.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        contoh.ts(5,16): error TS7006: Parameter 't' implicitly has an 'any' type.
        contoh.ts(9,5): error TS2322: Type 'null' is not assignable to type 'string'.
        `,
        { caption: 'Dengan strict yang menyala sebagai bawaan.' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        `,
        { caption: 'Dengan `"strict": false`. Tidak ada satu pesan pun.' },
      ),
      p(
        'Kedua error lenyap, tetapi kodenya tidak menjadi lebih benar. Parameter `t` tetap tanpa tipe, dan `catatan` tetap berisi `null` padahal dinyatakan teks. Bedanya, kini tidak ada yang memberitahumu. Tabel berikut mendaftar pemeriksaan di dalam `strict` yang sudah kamu temui.',
      ),
      table(
        ['Pemeriksaan di dalam strict', 'Pesan yang kamu temui', 'Sub-bab'],
        [
          ['`noImplicitAny`', 'TS7006, parameter tanpa tipe', '6.4'],
          [
            '`strictNullChecks`',
            'TS2322 untuk `null`, TS18048 untuk kemungkinan `undefined`',
            '6.3, 6.4',
          ],
          ['`strictPropertyInitialization`', 'TS2564, field class tidak diisi', '7.7'],
          ['`useUnknownInCatchVariables`', 'TS18046, variabel `catch` bertipe `unknown`', '6.7'],
        ],
      ),
      p(
        'Masih ada beberapa pemeriksaan lain di dalam `strict`, dan daftarnya tercatat di dokumentasi `tsconfig`. Yang penting dipahami, mematikan `strict` berarti mematikan semuanya sekaligus. Kalau ada satu pemeriksaan yang memang ingin dimatikan, matikan pemeriksaan itu saja dengan namanya sendiri, dan tulis alasannya.',
      ),

      h2('Pemeriksaan tambahan di luar strict'),
      p(
        'Sebaliknya, ada pemeriksaan yang tidak termasuk `strict` dan boleh dinyalakan sendiri. Yang paling berguna adalah `noUncheckedIndexedAccess`. Tambahkan ke `tsconfig.json`, kembalikan `strict` ke bawaan, lalu periksa `contoh.ts` lagi.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        contoh.ts(5,16): error TS7006: Parameter 't' implicitly has an 'any' type.
        contoh.ts(9,5): error TS2322: Type 'null' is not assignable to type 'string'.
        contoh.ts(10,13): error TS2532: Object is possibly 'undefined'.
        `,
      ),
      p(
        'Error ketiga adalah janji sub-bab 6.5. `daftar[5]` kini dianggap bisa `undefined`, sama seperti hasil `find`. Templat `tsc --init` di TypeScript 6 menyalakan opsi ini, beserta `exactOptionalPropertyTypes` yang membuat field opsional dari sub-bab 7.2 tidak boleh diisi `undefined` secara langsung. Keduanya tidak termasuk `strict` karena menambah banyak pekerjaan pada kode lama, sehingga TypeScript menyerahkan keputusannya kepadamu.',
      ),
      code(
        'json',
        `
        {
          "compilerOptions": {
            "module": "nodenext",
            "target": "esnext",
            "types": [],
            "sourceMap": true,
            "declaration": true,
            "declarationMap": true,
            "noUncheckedIndexedAccess": true,
            "exactOptionalPropertyTypes": true,
            "strict": true,
            "jsx": "react-jsx",
            "verbatimModuleSyntax": true,
            "isolatedModules": true,
            "noUncheckedSideEffectImports": true,
            "moduleDetection": "force",
            "skipLibCheck": true,
          }
        }
        `,
        {
          caption:
            'Hasil npx tsc --init di TypeScript 6.0.3, dengan semua baris komentar dibuang supaya opsi aktifnya terlihat. File aslinya berisi komentar yang menjelaskan setiap kelompok.',
        },
      ),
      p(
        'Templat ini dibuat untuk project yang menerbitkan library, sehingga ia menyalakan `declaration` dan `sourceMap`, dan menyertakan `jsx` untuk React. Untuk folder belajar yang menjalankan `.ts` langsung dengan Node, keenam baris anjuran Node lebih tepat. Mengenali isi templat ini tetap berguna, karena kamu akan sering menemukannya di project orang lain. Perhatikan juga koma setelah `"skipLibCheck": true`, yang sah karena `tsconfig.json` ditulis dalam JSONC.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Tim memutuskan menyalakan `noUncheckedIndexedAccess` di project yang sudah berjalan. Kode yang dipakai adalah hasil praktik 6.8, yang lolos `npx tsc` tanpa satu error pun. Setelah satu baris ditambahkan ke `tsconfig.json`, hasilnya begini.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/main.ts(10,13): error TS2532: Object is possibly 'undefined'.
        src/main.ts(12,32): error TS2532: Object is possibly 'undefined'.
        `,
      ),
      p(
        'Kedua baris itu berasal dari kode bab 1 yang dipertahankan apa adanya di praktik 6.8, yaitu `daftar[2].judul` dan `toggleSelesai(daftar, daftar[0].id)`. Di contoh itu daftarnya memang berisi tiga tugas, sehingga tidak ada yang salah saat dijalankan. Tetapi pola yang sama di kode sungguhan, misalnya mengambil tugas pertama dari daftar yang ternyata kosong, adalah bug yang menunggu waktu. Perbaikannya membuat pemeriksaannya tertulis.',
      ),
      code(
        'ts',
        `
        console.log(daftar[2]?.judul);   // 'Baca bab 2'

        const pertama = daftar[0];
        if (pertama) daftar = toggleSelesai(daftar, pertama.id);
        `,
        { caption: 'Dua perubahan di main.ts. Sisanya sama dengan praktik 6.8.' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node src/main.ts
        Baca bab 2
        ┌─────────┬────────────────────────────────────────┬───────────────────┬─────────┬────────────────────────────┐
        │ (index) │ id                                     │ judul             │ selesai │ dibuatPada                 │
        ├─────────┼────────────────────────────────────────┼───────────────────┼─────────┼────────────────────────────┤
        │ 0       │ 'c70c9ab4-855f-4848-bff3-8b70474b3ac8' │ 'Belajar closure' │ true    │ '2026-10-09T23:07:09.595Z' │
        │ 1       │ '20f77ef4-a943-4743-a886-28c21e854be3' │ 'Latihan reduce'  │ false   │ '2026-10-09T23:07:09.595Z' │
        │ 2       │ '7c989529-02b7-499a-bd22-912e7cd0f1e0' │ 'Baca bab 2'      │ false   │ '2026-10-09T23:07:09.595Z' │
        └─────────┴────────────────────────────────────────┴───────────────────┴─────────┴────────────────────────────┘
        2
        { total: 3, selesai: 1, aktif: 2, persen: 33 }
        `,
        { caption: 'Isi kolom id dan dibuatPada selalu berbeda setiap kali dijalankan.' },
      ),
      p(
        'Keluarannya sama, dan kini setiap akses indeks punya rencana untuk keadaan kosong. Menyalakan opsi ketat di project yang sudah berjalan selalu terasa seperti tiba-tiba punya banyak pekerjaan. Kenyataannya, pekerjaan itu sudah ada sejak awal, dan opsi baru hanya membuatnya terlihat. Untuk project baru, menyalakannya sejak hari pertama jauh lebih murah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        tsconfig.json(9,5): error TS5025: Unknown compiler option 'noUncheckedIndexAccess'. Did you mean 'noUncheckedIndexedAccess'?
        `,
      ),
      p(
        'Nama opsi salah ketik, kurang `ed` setelah `Index`. TypeScript menolak nama yang tidak dikenal dan menebak nama yang dimaksud, persis seperti saran salah ketik untuk field di sub-bab 6.1. Pesan ini penting karena tanpa pesan itu, opsi yang salah ketik akan diabaikan diam-diam dan kamu mengira pemeriksaannya menyala.',
      ),
      code(
        'text',
        `
        tsconfig.json(5,5): error TS1005: ',' expected.
        `,
      ),
      p(
        'Koma hilang setelah `"target": "esnext"` di baris 4. Pesannya menunjuk baris 5, tempat `tsc` pertama kali bingung, bukan baris 4 tempat koma itu seharusnya ada. Untuk error tanda baca di file JSON, selalu periksa juga baris tepat sebelum yang ditunjuk.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Unknown compiler option 'x'. Did you mean 'y'?`",
            'Nama opsi salah ketik',
            'Ketik ulang sesuai saran',
          ],
          [
            "`',' expected` di tsconfig.json",
            'Koma hilang di baris sebelum yang ditunjuk',
            'Tambahkan koma di akhir baris sebelumnya',
          ],
          [
            "`Object is possibly 'undefined'` pada `daftar[i]` setelah opsi baru dinyalakan",
            '`noUncheckedIndexedAccess` menyala',
            'Simpan hasil indeks ke variabel lalu periksa, atau pakai `?.`',
          ],
          [
            'Semua error hilang setelah satu perubahan di tsconfig',
            '`strict` dimatikan',
            'Nyalakan kembali, lalu perbaiki error-nya satu per satu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mematikan `strict` supaya error berkurang',
            'Program bisa jalan dulu',
            'Bug-nya tetap ada, hanya tidak dilaporkan. Sebagian besar manfaat TypeScript ikut hilang',
          ],
          [
            'Menyalin `tsconfig.json` dari project lain tanpa membacanya',
            'Project itu berjalan baik',
            'Opsinya dibuat untuk kebutuhan lain, misalnya menerbitkan library atau React',
          ],
          [
            'Mengira opsi yang tidak ditulis berarti mati',
            'Hanya yang tertulis yang terlihat',
            'Beberapa opsi menyala sebagai bawaan atau turunan. `--showConfig` menunjukkan semuanya',
          ],
          [
            'Menyalakan banyak opsi ketat sekaligus di project lama',
            'Supaya langsung aman',
            'Ratusan error muncul bersamaan dan sulit ditangani. Nyalakan satu per satu',
          ],
          [
            'Menulis komentar di `package.json` karena `tsconfig.json` boleh',
            'Keduanya file JSON',
            'Hanya `tsconfig.json` yang JSONC. `package.json` dengan komentar ditolak npm',
          ],
        ],
      ),
      p(
        'Baris pertama adalah keputusan yang paling sering disesali. Project yang mematikan `strict` di awal biasanya tidak pernah menyalakannya kembali, karena setiap minggu kode yang tidak ketat bertambah. Kalau error terasa terlalu banyak, baca ulang sub-bab 6.7 dan perbaiki dari yang paling atas. Jumlahnya hampir selalu turun jauh lebih cepat dari yang dikira.',
      ),
      callout(
        'tip',
        'Tulis alasan untuk setiap opsi yang dimatikan',
        'Kalau ada pemeriksaan yang memang harus dimatikan, matikan pemeriksaan itu saja dengan namanya, lalu tulis alasannya di README project. Karena `tsconfig.json` ditulis dalam JSONC, alasan itu juga boleh ditulis sebagai komentar tepat di atas opsinya.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        '`tsconfig.json` mengatur pemeriksaan `tsc`. Node tidak membacanya.',
        'Enam opsi anjuran Node cocok untuk menjalankan `.ts` langsung. `strict` menyala sebagai bawaan di TypeScript 6.',
        '`npx tsc --showConfig` menampilkan pengaturan yang benar-benar berlaku, termasuk opsi turunan.',
        '`strict` adalah kumpulan pemeriksaan yang sudah kamu temui. Mematikannya mematikan semuanya.',
        '`noUncheckedIndexedAccess` di luar `strict` membuat akses indeks ikut diperiksa.',
        'Nama opsi yang salah ketik dilaporkan dengan saran, dan `tsconfig.json` boleh berisi komentar karena JSONC.',
      ),
      references(
        {
          label: 'TSConfig Reference',
          href: 'https://www.typescriptlang.org/tsconfig/',
          source: 'TypeScript',
          note: 'Penjelasan resmi setiap opsi, termasuk nilai bawaannya.',
        },
        {
          label: 'strict',
          href: 'https://www.typescriptlang.org/tsconfig/#strict',
          source: 'TypeScript',
          note: 'Daftar pemeriksaan yang dinyalakan strict.',
        },
        {
          label: 'noUncheckedIndexedAccess',
          href: 'https://www.typescriptlang.org/tsconfig/#noUncheckedIndexedAccess',
          source: 'TypeScript',
          note: 'Pemeriksaan akses indeks yang tidak termasuk strict.',
        },
        {
          label: 'Modules: TypeScript, bagian Type stripping',
          href: 'https://nodejs.org/api/typescript.html#type-stripping',
          source: 'Node.js',
          note: 'Enam opsi tsconfig yang dianjurkan untuk menjalankan TypeScript langsung dengan Node.',
        },
      ),
    ],
  ),
  written(
    'modul-dan-import-type',
    'Modul, import type, dan Akhiran File',
    19,
    'Aturan import antar file TypeScript yang dijalankan langsung dengan Node, kenapa akhiran .ts wajib ditulis, dan kenapa saran tsc sendiri bisa menjebak.',
    [
      p(
        "Di praktik 6.8 kamu menulis `import { buatTugas } from './todo.ts'` dengan akhiran `.ts`, dan `import type` untuk tipe. Kedua aturan itu diikuti tanpa penjelasan lengkap. Lalu kamu membuka tutorial TypeScript lain, dan di sana semua `import` ditulis tanpa akhiran, atau malah dengan akhiran `.js` padahal file-nya `.ts`. Ketika kamu mencoba cara itu di folder kerjamu, Node gagal dengan `Cannot find module`.",
      ),
      p(
        'Sub-bab ini menjelaskan aturan `import` untuk cara kerja yang kamu pakai sejak bab 6, yaitu Node menjalankan file `.ts` secara langsung. Penjelasannya menepati janji praktik 6.8 tentang akhiran `.ts`. Lalu dibahas bentuk-bentuk `import type`, apa yang dilakukan `tsc` terhadap `import` saat membuat file `.js`, dan satu pola yang sangat umum di project sungguhan, yaitu file yang mengumpulkan ekspor dari banyak file.',
      ),
      p(
        'Bayangkan alamat surat. Kurir di kotamu selalu meminta alamat lengkap sampai nomor rumah, karena ia tidak menebak. Kurir di kota lain biasa melengkapi alamat sendiri, misalnya menambahkan nomor rumah yang paling mungkin. Node yang menjalankan `.ts` langsung adalah kurir pertama, ia mencari file persis seperti yang ditulis. Batas analoginya, kurir yang menebak di kota lain itu adalah tool build, dan tutorial yang ditulis untuk tool itu memberi alamat yang tidak bisa dipakai kurir pertama.',
      ),

      terms(
        {
          term: 'ES module',
          meaning:
            'Sistem modul standar JavaScript yang memakai `import` dan `export`, dibaca "i es modyul", sering disingkat ESM. Kamu memakainya sejak bab 1. Di folder kerjamu, semua file `.ts` adalah ES module karena `package.json` berisi `"type": "module"`.',
        },
        {
          term: 'relative import path',
          meaning:
            'Alamat `import` yang diawali `./` atau `../`, dibaca "reletif import path". Artinya file di folder yang sama atau folder di atasnya, misalnya `\'./todo.ts\'`. Untuk alamat seperti ini, Node meminta nama file lengkap dengan akhirannya.',
        },
        {
          term: 'export type',
          meaning:
            "Bentuk `export` khusus untuk tipe, pasangan dari `import type`, ditulis `export type { Tugas } from './model.ts'`. Dibutuhkan saat mengekspor ulang tipe dari file lain, karena tipe tidak ada saat program berjalan dan Node harus tahu bahwa baris itu boleh dibuang.",
        },
        {
          term: 'barrel file',
          meaning:
            'File yang tugasnya hanya mengumpulkan ekspor dari beberapa file lain, biasanya bernama `index.ts`, dibaca "berel fail". Barrel berarti tong. Dengan file ini, pemakai cukup mengimpor dari satu alamat, misalnya `\'./todo/index.ts\'`, tanpa perlu tahu isi folder `todo`.',
        },
        {
          term: 'rootDir dan outDir',
          meaning:
            'Dua opsi yang dipakai saat `tsc` membuat file `.js`. `rootDir` adalah folder akar sumber, misalnya `src`. `outDir` adalah folder tujuan, misalnya `dist`. Struktur folder di dalam `rootDir` disalin ke `outDir`. TypeScript 6 mewajibkan `rootDir` ditulis jelas kalau sumbernya berada di subfolder.',
        },
      ),

      h2('Akhiran wajib ditulis'),
      code(
        'ts',
        `
        export type Tugas = { id: string; judul: string; selesai: boolean };

        export function buatTugas(judul: string): Tugas {
          return { id: crypto.randomUUID(), judul: judul.trim(), selesai: false };
        }
        `,
        { filename: 'src/todo.ts' },
      ),
      code(
        'ts',
        `
        import { buatTugas } from './todo';

        console.log(buatTugas('Belajar closure').judul);
        `,
        { filename: 'src/tanpa-akhiran.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/tanpa-akhiran.ts(1,27): error TS2835: Relative import paths need explicit file extensions in ECMAScript imports when '--moduleResolution' is 'node16' or 'nodenext'. Did you mean './todo.js'?
        $ node src/tanpa-akhiran.ts
        Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/home/kamu/belajar-ts/src/todo' imported from /home/kamu/belajar-ts/src/tanpa-akhiran.ts
        `,
        {
          caption:
            'Keluaran node dipotong ke baris pesannya. Baris stack di atas dan di bawahnya milik Node.',
        },
      ),
      p(
        'Keduanya menolak, dan alasannya sama. Node mencari file persis bernama `todo` tanpa akhiran, dan file itu tidak ada. Node tidak mencoba menambahkan `.ts` atau `.js` sendiri. Ini aturan ES module yang sama dengan modul di browser, dan itulah sebabnya semua contoh modul di bab 1 menulis akhiran `.js` lengkap. Pengaturan `module` dan `moduleResolution` bernilai `nodenext` membuat `tsc` menerapkan aturan yang sama dengan Node.',
      ),

      h2('Saran tsc yang menjebak'),
      p("Perhatikan ujung pesan `TS2835`. `tsc` menyarankan `'./todo.js'`. Coba ikuti sarannya."),
      code(
        'ts',
        `
        import { buatTugas } from './todo.js';

        console.log(buatTugas('Belajar closure').judul);
        `,
        { filename: 'src/akhiran-js.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node src/akhiran-js.ts
        Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/home/kamu/belajar-ts/src/todo.js' imported from /home/kamu/belajar-ts/src/akhiran-js.ts
        `,
        { caption: 'tsc diam untuk file ini. Keluaran node dipotong ke baris pesannya.' },
      ),
      p(
        "`tsc` puas, tetapi Node gagal. Saran `.js` ditulis untuk cara kerja yang lebih tua dan masih sangat umum, yaitu `tsc` membuat file `.js` lebih dulu, lalu yang dijalankan adalah file `.js` itu. Dalam cara kerja tersebut, `todo.js` memang ada saat program berjalan, dan `tsc` cukup cerdas untuk tahu bahwa `'./todo.js'` merujuk ke sumber `todo.ts`. Di cara kerjamu, Node menjalankan `.ts` langsung, sehingga `todo.js` tidak pernah ada.",
      ),
      p(
        'Jadi untuk folder kerja yang menjalankan `.ts` langsung, tulis akhiran `.ts`. Inilah alasan `rewriteRelativeImportExtensions` ada di `tsconfig.json`. Opsi itu membuat `tsc` menerima `.ts` di `import`, dan mengubahnya menjadi `.js` kalau suatu saat `tsc` diminta membuat file. Bagian berikutnya membuktikannya.',
      ),

      h2('Dua bentuk import type'),
      code(
        'ts',
        `
        import { buatTugas, type Tugas } from './todo.ts';

        const t: Tugas = buatTugas('Belajar closure');
        console.log(t.judul);
        `,
        { filename: 'src/benar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node src/benar.ts
        Belajar closure
        `,
      ),
      p(
        "Selain `import type { Tugas } from './todo.ts'` di baris tersendiri seperti praktik 6.8, kata `type` juga boleh ditulis di depan satu nama di dalam kurung kurawal, bercampur dengan nama lain yang berupa nilai. Kedua bentuk sama sahnya. Bentuk kedua lebih ringkas saat function dan tipe datang dari file yang sama. Node membuang `type Tugas` beserta kata `type`-nya dan menjalankan `import { buatTugas }` saja.",
      ),

      h2('Apa yang terjadi saat dibuild'),
      p(
        'Untuk melihat pekerjaan `rewriteRelativeImportExtensions`, minta `tsc` membuat file `.js` sekali saja, dengan membatalkan `noEmit` lewat perintah dan menentukan folder sumber serta tujuannya.',
      ),
      code(
        'bash',
        `
        $ npx tsc --noEmit false --rootDir src --outDir dist
        $ ls dist
        benar.js
        todo.js
        $ cat dist/benar.js
        import { buatTugas } from "./todo.js";
        const t = buatTugas('Belajar closure');
        console.log(t.judul);
        $ node dist/benar.js
        Belajar closure
        `,
        { caption: 'Dijalankan setelah tanpa-akhiran.ts dan akhiran-js.ts dihapus.' },
      ),
      p(
        'Tiga hal terjadi di `dist/benar.js`. Alamat `\'./todo.ts\'` berubah menjadi `"./todo.js"`, karena di folder `dist` yang ada memang `todo.js`. Nama `Tugas` hilang dari `import`, karena tipe tidak ada saat berjalan. Tulisan `: Tugas` pada variabel juga hilang. File hasilnya JavaScript biasa yang bisa dijalankan siapa saja, termasuk Node versi lama dan browser. Sub-bab 8.6 memakai cara ini untuk membawa TypeScript ke browser.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Kode To-Do mulai bertambah, jadi tim memisahkannya ke folder `src/todo`. Tipe di `model.ts`, logika di `logika.ts`, dan satu barrel file `index.ts` supaya bagian lain aplikasi cukup mengimpor dari satu alamat.',
      ),
      code(
        'ts',
        `
        export type Tugas = { id: string; judul: string; selesai: boolean };
        export type Filter = 'semua' | 'aktif' | 'selesai';
        `,
        { filename: 'src/todo/model.ts' },
      ),
      code(
        'ts',
        `
        import type { Tugas } from './model.ts';

        export function buatTugas(judul: string): Tugas {
          return { id: crypto.randomUUID(), judul: judul.trim(), selesai: false };
        }
        `,
        { filename: 'src/todo/logika.ts' },
      ),
      code(
        'ts',
        `
        export { buatTugas } from './logika.ts';
        export { Tugas, Filter } from './model.ts';
        `,
        { filename: 'src/todo/index.ts' },
      ),
      code(
        'ts',
        `
        import { buatTugas } from './todo/index.ts';
        import type { Tugas } from './todo/index.ts';

        const t: Tugas = buatTugas('Belajar closure');
        console.log(t.judul);
        `,
        { filename: 'src/main.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/todo/index.ts(2,10): error TS1205: Re-exporting a type when 'verbatimModuleSyntax' is enabled requires using 'export type'.
        src/todo/index.ts(2,17): error TS1205: Re-exporting a type when 'verbatimModuleSyntax' is enabled requires using 'export type'.
        $ node src/main.ts
        file:///home/kamu/belajar-ts/src/todo/index.ts:2
        export { Tugas, Filter } from './model.ts';
                 ^^^^^
        SyntaxError: The requested module './model.ts' does not provide an export named 'Tugas'
        `,
        { caption: 'Baris stack di bawah SyntaxError dipotong.' },
      ),
      p(
        'Masalahnya di baris 2 `index.ts`. Baris itu mengekspor ulang `Tugas` dan `Filter` seolah keduanya nilai. Saat berjalan, `model.ts` sudah kehilangan seluruh isinya karena isinya hanya tipe, sehingga Node tidak menemukan ekspor bernama `Tugas`. Ini kesalahan yang sama dengan `import` tanpa `type` di praktik 6.8, hanya kali ini terjadi pada `export`. Perbaikannya satu kata.',
      ),
      code(
        'ts',
        `
        export { buatTugas } from './logika.ts';
        export type { Tugas, Filter } from './model.ts';
        `,
        { filename: 'src/todo/index.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node src/main.ts
        Belajar closure
        `,
      ),
      p(
        'Barrel file berguna, tetapi tanggung jawabnya bertambah. Setiap tipe yang dikumpulkan di sana wajib diekspor dengan `export type`. Kebiasaan yang membantu adalah memisahkan file berisi tipe saja, seperti `model.ts`, sehingga semua ekspor ulang darinya jelas memakai `export type`.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        tsconfig.json(2,3): error TS5011: The common source directory of 'tsconfig.json' is './src'. The 'rootDir' setting must be explicitly set to this or another path to adjust your output's file layout.
          Visit https://aka.ms/ts6 for migration information.
        `,
        { caption: 'Dari npx tsc --noEmit false --outDir dist tanpa --rootDir.' },
      ),
      p(
        'Pesan ini baru ada di TypeScript 6. Saat diminta membuat file ke `dist`, `tsc` melihat semua sumber berada di dalam `src`, lalu meminta kamu menyebutkan `rootDir` dengan jelas, supaya struktur folder `dist` tidak ditebak. Baris kedua menunjuk catatan perpindahan ke versi 6 dari tim TypeScript. Perbaikannya menambah `--rootDir src` di perintah, atau `"rootDir": "src"` di `tsconfig.json`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`TS2835: Relative import paths need explicit file extensions`',
            '`import` relatif ditulis tanpa akhiran',
            'Tulis akhiran `.ts`',
          ],
          [
            '`ERR_MODULE_NOT_FOUND ... src/todo.js` padahal `tsc` diam',
            'Akhiran `.js` dipakai untuk file yang aslinya `.ts`, sedangkan Node menjalankan `.ts` langsung',
            'Ganti akhirannya menjadi `.ts`',
          ],
          [
            "`TS1205: Re-exporting a type ... requires using 'export type'`",
            'Tipe diekspor ulang lewat `export` biasa',
            'Pakai `export type { ... } from`',
          ],
          [
            "`does not provide an export named 'Tugas'`",
            'Kesalahan yang sama, terlihat saat berjalan',
            'Sama, pakai `import type` atau `export type`',
          ],
          [
            "`TS5011: ... The 'rootDir' setting must be explicitly set`",
            'Membuat file ke `outDir` tanpa `rootDir`, aturan baru di TypeScript 6',
            'Tambahkan `rootDir`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengikuti saran `./todo.js` dari pesan `tsc`',
            'Sarannya datang dari TypeScript sendiri',
            'Saran itu untuk cara kerja yang membuat `.js` lebih dulu. Node yang menjalankan `.ts` langsung tidak menemukan `todo.js`',
          ],
          [
            'Menyalin `import` tanpa akhiran dari tutorial',
            'Tutorialnya berjalan',
            'Tutorial itu memakai tool build yang menambahkan akhiran sendiri. Node tidak',
          ],
          [
            'Mengekspor ulang tipe dengan `export` biasa di barrel file',
            'Fungsi dan tipe tampak sama saja',
            'Tipe hilang saat berjalan, dan Node gagal mencari ekspornya',
          ],
          [
            'Menulis `import type` untuk sesuatu yang dipakai sebagai nilai',
            'Supaya aman',
            'Ditolak `tsc` dengan TS1361, karena `import type` dibuang seluruhnya dan function itu tidak akan ada saat berjalan',
          ],
          [
            'Mencampur akhiran `.ts` dan `.js` dalam satu project',
            'Keduanya pernah berhasil',
            'Satu cara kerja, satu aturan. Pilih sesuai cara program dijalankan',
          ],
        ],
      ),
      p(
        'Baris pertama dan kedua adalah sumber kebingungan terbesar saat belajar TypeScript dari banyak sumber. Aturan `import` tidak ditentukan TypeScript saja, melainkan oleh siapa yang menjalankan file pada akhirnya. Untuk folder kerja di bab ini, yang menjalankan adalah Node secara langsung, sehingga akhiran `.ts` selalu benar. Di bab-bab React nanti, yang menjalankan adalah tool build seperti Next.js, dan aturannya ikut tool itu.',
      ),
      callout(
        'tip',
        'Tanyakan siapa yang menjalankan file-nya',
        'Sebelum menyalin cara `import` dari contoh mana pun, cari tahu apa yang menjalankan kode di contoh itu, Node langsung, `tsc` yang membuat `.js`, atau tool build. Aturan akhiran file mengikuti jawaban itu.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Node yang menjalankan `.ts` langsung mencari file persis seperti yang ditulis, jadi `import` relatif wajib berakhiran `.ts`.',
        'Saran `.js` dari pesan `tsc` ditujukan untuk cara kerja yang membuat file `.js` lebih dulu.',
        '`rewriteRelativeImportExtensions` mengubah `.ts` menjadi `.js` saat `tsc` membuat file.',
        'Tipe diimpor dengan `import type` atau `type` di dalam kurung, dan diekspor ulang dengan `export type`.',
        'Saat membuat file ke `outDir`, TypeScript 6 mewajibkan `rootDir` ditulis jelas.',
      ),
      references(
        {
          label: 'Modules: TypeScript, bagian Importing types without type keyword',
          href: 'https://nodejs.org/api/typescript.html#importing-types-without-type-keyword',
          source: 'Node.js',
          note: 'Kenapa Node gagal saat tipe diimpor tanpa kata type, dan kewajiban akhiran file.',
        },
        {
          label: 'rewriteRelativeImportExtensions',
          href: 'https://www.typescriptlang.org/tsconfig/#rewriteRelativeImportExtensions',
          source: 'TypeScript',
          note: 'Opsi yang mengubah akhiran .ts menjadi .js saat membuat file.',
        },
        {
          label: 'verbatimModuleSyntax',
          href: 'https://www.typescriptlang.org/tsconfig/#verbatimModuleSyntax',
          source: 'TypeScript',
          note: 'Aturan yang mewajibkan import type dan export type untuk tipe.',
        },
        {
          label: 'Modules - Reference',
          href: 'https://www.typescriptlang.org/docs/handbook/modules/reference.html',
          source: 'TypeScript',
          note: 'Rujukan lengkap pengaturan module dan moduleResolution, termasuk nodenext.',
        },
      ),
    ],
  ),
  written(
    'types-dan-declaration-file',
    '@types dan Declaration File',
    16,
    'Dari mana TypeScript tahu tipe fitur Node dan library JavaScript, cara memasang @types/node, dan cara menulis declaration file sendiri untuk kode JavaScript.',
    [
      p(
        'Kamu ingin membuat skrip kecil yang membaca file `todo.json` lalu mencetak ringkasannya, dijalankan dengan `node ringkas.ts todo.json`. Kodenya memakai dua hal dari Node, yaitu `process.argv` untuk membaca nama file dari perintah, dan `readFileSync` dari `node:fs` untuk membaca isinya. Begitu diperiksa, `npx tsc` berkata ia tidak mengenal `process` sama sekali, padahal `node` menjalankannya tanpa masalah.',
      ),
      p(
        'TypeScript hanya tahu tipe dari dua sumber, yaitu kode yang kamu tulis dan file khusus yang berisi tipe. Fitur bawaan JavaScript dan browser, seperti `Array` dan `fetch`, sudah dibawa TypeScript sendiri. Fitur Node dan library pihak ketiga tidak. Sub-bab ini membahas dari mana tipe untuk keduanya datang, perubahan perilaku di TypeScript 6 yang membuat pemula sering tersandung, dan cara menulis tipe sendiri untuk kode JavaScript yang tidak punya tipe.',
      ),
      p(
        'Bayangkan buku petunjuk untuk alat elektronik. Alatnya bekerja dengan atau tanpa buku itu, tetapi tanpa buku kamu harus menebak fungsi setiap tombol. Declaration file adalah buku petunjuk untuk sebuah kode, dan `@types/node` adalah buku petunjuk untuk Node. Batas analoginya, buku petunjuk yang salah cetak bisa menyesatkan, dan TypeScript percaya sepenuhnya pada isi declaration file tanpa memeriksa kode aslinya. Kalau keduanya tidak cocok, yang menang adalah buku petunjuknya.',
      ),

      terms(
        {
          term: 'declaration file',
          meaning:
            'File berakhiran `.d.ts` yang hanya berisi tipe, tanpa kode yang dijalankan, dibaca "deklareisyen fail". Kamu sudah melihatnya di sub-bab 6.3 sebagai alat untuk melihat tebakan tipe. Kegunaan utamanya adalah memberi tahu TypeScript bentuk sebuah kode JavaScript, misalnya `export declare function formatRupiah(angka: number): string;`.',
        },
        {
          term: '@types',
          meaning:
            'Kumpulan paket npm berisi declaration file untuk kode yang tidak ditulis dengan TypeScript, dibaca "et taips". Namanya selalu diawali `@types/`, misalnya `@types/node` untuk Node. Paket ini dikelola komunitas di proyek bernama DefinitelyTyped, terpisah dari pembuat kode aslinya.',
        },
        {
          term: 'types di tsconfig',
          meaning:
            'Opsi yang menentukan paket `@types` mana yang dipakai untuk seluruh project. Di TypeScript 6 nilai bawaannya daftar kosong, sehingga paket `@types` yang sudah terpasang pun tidak dipakai sampai namanya ditulis, misalnya `"types": ["node"]`. Versi sebelumnya memakai semua paket `@types` yang terpasang secara otomatis.',
        },
        {
          term: 'declare',
          meaning:
            'Kata kunci di declaration file yang berarti "ini ada, tetapi isinya ditulis di tempat lain", dibaca "diklea". `declare function formatRupiah(angka: number): string` memberi tahu TypeScript bahwa function itu ada beserta tipenya, tanpa menulis isinya.',
        },
        {
          term: 'node:fs',
          meaning:
            'Modul bawaan Node untuk membaca dan menulis file, dibaca "nod ef es". Awalan `node:` menandai bahwa ini modul bawaan Node, bukan paket dari npm. `readFileSync` dari modul ini membaca isi file sebagai teks, dan tipenya datang dari `@types/node`.',
        },
      ),

      h2('process yang tidak dikenal'),
      code(
        'ts',
        `
        const nama = process.argv[2] ?? 'teman';
        console.log(\`Halo \${nama}\`);
        `,
        { filename: 'argumen.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        argumen.ts(1,14): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try \`npm i --save-dev @types/node\` and then add 'node' to the types field in your tsconfig.
        `,
      ),
      p(
        'Pesannya sudah berisi langkah perbaikannya, dan kedua langkah itu sama pentingnya. Pasang paketnya lebih dulu. Paket ini dependency baru, jadi versinya dicatat persis seperti TypeScript di sub-bab 6.2. Versi yang dipakai di materi ini mengikuti Node 26.',
      ),
      code(
        'bash',
        `
        $ npm install --save-dev --save-exact @types/node@26.6.5

        added 2 packages, and audited 4 packages in 2s

        found 0 vulnerabilities
        $ npx tsc
        argumen.ts(1,14): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try \`npm i --save-dev @types/node\` and then add 'node' to the types field in your tsconfig.
        `,
      ),
      p(
        'Paketnya terpasang, tetapi error-nya tetap sama persis. Inilah perubahan TypeScript 6 yang sering membingungkan. Opsi `types` kini kosong sebagai bawaan, sehingga paket `@types` yang terpasang tidak dipakai sampai namanya ditulis di `tsconfig.json`. Banyak tutorial yang ditulis sebelum versi 6 hanya menyebut langkah memasang, karena dulu langkah itu sudah cukup. Tambahkan satu baris ini.',
      ),
      code(
        'json',
        `
        {
          "compilerOptions": {
            "noEmit": true,
            "target": "esnext",
            "module": "nodenext",
            "rewriteRelativeImportExtensions": true,
            "erasableSyntaxOnly": true,
            "verbatimModuleSyntax": true,
            "types": ["node"]
          }
        }
        `,
        { filename: 'tsconfig.json' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node argumen.ts Rina
        Halo Rina
        `,
      ),
      p(
        'Sekarang `process` dikenali. Satu catatan penting. Menambahkan `"node"` berarti semua file di folder ini dianggap boleh memakai fitur Node. Untuk kode yang akan berjalan di browser, seperti di sub-bab 8.5, hal itu bisa menyesatkan, karena `process` tidak ada di browser. Itulah salah satu alasan TypeScript 6 mengubah bawaannya menjadi kosong, yaitu supaya setiap project memilih dengan sadar lingkungan mana yang dipakai.',
      ),

      h2('Library JavaScript tanpa tipe'),
      p(
        'Kadang kamu memakai kode JavaScript yang tidak punya tipe, misalnya library kecil dari tim lain. Contoh berikut menirukan keadaan itu.',
      ),
      code(
        'js',
        `
        // Library kecil dari tim lain, ditulis dalam JavaScript.
        export function formatRupiah(angka) {
          return 'Rp' + angka.toLocaleString('id-ID');
        }
        `,
        { filename: 'src/format-rupiah.js' },
      ),
      code(
        'ts',
        `
        import { formatRupiah } from './format-rupiah.js';

        console.log(formatRupiah(150000));
        console.log(formatRupiah('150000'));
        `,
        { filename: 'src/main.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/main.ts(1,30): error TS7016: Could not find a declaration file for module './format-rupiah.js'. '/home/kamu/belajar-ts/src/format-rupiah.js' implicitly has an 'any' type.
        $ node src/main.ts
        Rp150.000
        Rp150000
        `,
      ),
      p(
        "Perhatikan akhiran di `import`. Kali ini `.js` benar, karena file-nya memang `format-rupiah.js`, berbeda dari jebakan di sub-bab 8.2. `tsc` menolak karena tidak ada declaration file, sehingga semua yang diimpor dari sana dianggap `any`. Saat dijalankan, baris kedua memperlihatkan bug yang akan lolos kalau `any` dibiarkan. Teks `'150000'` juga punya method `toLocaleString`, tetapi method itu tidak menambahkan titik pemisah ribuan, sehingga hasilnya `Rp150000` tanpa error apa pun.",
      ),
      p(
        'Tulis declaration file di sebelah file JavaScript-nya, dengan nama yang sama dan akhiran `.d.ts`.',
      ),
      code(
        'ts',
        `
        export declare function formatRupiah(angka: number): string;
        `,
        { filename: 'src/format-rupiah.d.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/main.ts(4,26): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
        `,
      ),
      p(
        'TypeScript menemukan `format-rupiah.d.ts` karena namanya sama dengan file JavaScript-nya, lalu memakai tipe di dalamnya. Pemanggilan dengan teks kini ditolak. Ingat batas dari analogi di awal. TypeScript tidak membaca isi `format-rupiah.js` untuk memeriksa apakah declaration file itu jujur. Kalau suatu hari function itu diubah supaya menerima teks, declaration file-nya juga harus diubah dengan tangan.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p('Ini skrip ringkasan dari pembuka sub-bab, lengkap dengan pemeriksaan argumennya.'),
      code(
        'ts',
        `
        import { readFileSync } from 'node:fs';

        const alamat = process.argv[2];
        if (alamat === undefined) {
          console.error('Pakai: node ringkas.ts <file.json>');
          process.exit(1);
        }

        const data: unknown = JSON.parse(readFileSync(alamat, 'utf8'));
        const isi: unknown[] = Array.isArray(data) ? data : [];
        const selesai = isi.filter(
          (t) => typeof t === 'object' && t !== null && 'selesai' in t && t.selesai === true,
        ).length;

        console.log(\`\${isi.length} tugas, \${selesai} selesai\`);
        `,
        { filename: 'ringkas.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        ringkas.ts(1,30): error TS2591: Cannot find name 'node:fs'. Do you need to install type definitions for node? Try \`npm i --save-dev @types/node\` and then add 'node' to the types field in your tsconfig.
        ringkas.ts(3,16): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try \`npm i --save-dev @types/node\` and then add 'node' to the types field in your tsconfig.
        ringkas.ts(6,3): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try \`npm i --save-dev @types/node\` and then add 'node' to the types field in your tsconfig.
        `,
        { caption: 'Di folder yang `tsconfig.json`-nya belum berisi `"types": ["node"]`.' },
      ),
      p(
        'Tiga error dengan saran yang sama, dan semuanya hilang setelah `"types": ["node"]` ditambahkan. Lalu jalankan skripnya dengan tiga cara.',
      ),
      code(
        'json',
        `
        [
          { "id": "a1", "judul": "Belajar closure", "selesai": true },
          { "id": "b2", "judul": "Latihan reduce", "selesai": false },
          { "id": "c3", "judul": "Baca bab 2", "selesai": true }
        ]
        `,
        { filename: 'todo.json' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node ringkas.ts todo.json
        3 tugas, 2 selesai
        $ node ringkas.ts
        Pakai: node ringkas.ts <file.json>
        $ node ringkas.ts tidak-ada.json
        node:fs:539
            return binding.readFileUtf8(path, stringToFlags(options.flag));
                           ^

        Error: ENOENT: no such file or directory, open 'tidak-ada.json'
        `,
        { caption: 'Baris stack dan rincian error di bawah ENOENT dipotong.' },
      ),
      p(
        'Ada dua pelajaran di sini. Yang pertama terlihat di baris 9. `alamat` bertipe `string | undefined` dari `process.argv[2]`, tetapi `readFileSync(alamat, ...)` diterima. Alasannya, `@types/node` menulis tipe kembalian `process.exit` sebagai `never` dari sub-bab 6.7, sehingga TypeScript tahu kode sesudah `if` hanya tercapai kalau `alamat` bukan `undefined`. Declaration file tidak hanya memberi nama function, ia juga mengajari TypeScript cara kerja function itu.',
      ),
      p(
        'Pelajaran kedua ada di percobaan terakhir. `tsc` tidak bisa tahu apakah `tidak-ada.json` ada di disk, karena itu baru diketahui saat program berjalan, sama seperti data dari server di sub-bab 6.1. Kalau skrip ini akan dipakai orang lain, bungkus pembacaan file dengan `try` dan `catch`, lalu periksa `e instanceof Error` seperti di sub-bab 6.7, supaya pengguna mendapat pesan yang jelas alih-alih stack trace.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Cannot find name 'process'` atau `'node:fs'` dengan saran memasang `@types/node`",
            'Tipe Node belum dipasang, atau sudah dipasang tetapi belum ditulis di `types`',
            'Pasang `@types/node`, lalu tambahkan `"types": ["node"]` di tsconfig.json',
          ],
          [
            "`Could not find a declaration file for module './x.js'`",
            'Modul JavaScript tanpa declaration file',
            'Tulis `x.d.ts` di sebelahnya, atau pasang paket `@types` kalau tersedia',
          ],
          [
            '`ENOENT: no such file or directory` saat berjalan',
            'File yang dibaca tidak ada',
            'Periksa alamatnya, dan tangani dengan `try` serta `catch`',
          ],
          [
            'Kode browser memakai `process` tanpa error dari `tsc`',
            '`"types": ["node"]` berlaku untuk semua file di project',
            'Pisahkan kode browser dan kode Node ke project dengan tsconfig berbeda',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya memasang `@types/node` mengikuti tutorial lama',
            'Dulu langkah itu cukup',
            'Di TypeScript 6 paketnya tidak dipakai sampai ditulis di `types`',
          ],
          [
            'Menulis `declare const process: any` supaya error hilang',
            'Error-nya langsung lenyap',
            'Semua pemeriksaan untuk `process` mati, termasuk pelajaran `never` dari `process.exit`',
          ],
          [
            'Menulis declaration file yang tidak sesuai kode aslinya',
            'Tipenya terlihat masuk akal',
            'TypeScript mempercayainya tanpa memeriksa, dan bug-nya lolos dengan restu tipe',
          ],
          [
            'Memasang versi `@types/node` yang jauh berbeda dari Node yang dipakai',
            'Paketnya toh hanya berisi tipe',
            'Tipe bisa menjanjikan fitur yang belum ada di Node-mu, atau tidak mengenal fitur barunya',
          ],
          [
            'Mengira `tsc` memeriksa keberadaan file yang dibaca',
            'Tipe `readFileSync` sudah benar',
            'Keberadaan file hanya diketahui saat berjalan',
          ],
        ],
      ),
      p(
        'Baris ketiga adalah sisi lain dari kekuatan declaration file. Karena TypeScript percaya sepenuhnya pada isinya, declaration file yang salah lebih berbahaya daripada tidak punya declaration file sama sekali. Tanpa declaration file, setidaknya `tsc` memperingatkan dengan TS7016. Dengan declaration file yang salah, `tsc` diam dan yakin.',
      ),
      callout(
        'tip',
        'Cari @types sebelum menulis sendiri',
        'Banyak library JavaScript populer sudah punya paket `@types` di npm, atau sudah membawa declaration file sendiri. Sebelum menulis `.d.ts` untuk library orang lain, coba cari paket `@types/nama-library` dulu. Tulis sendiri hanya untuk kode internal yang memang tidak punya tipe.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'TypeScript membawa tipe untuk JavaScript dan browser, tetapi tidak untuk Node dan library pihak ketiga.',
        'Tipe Node datang dari paket `@types/node`. Di TypeScript 6, paket itu baru dipakai setelah ditulis di `"types": ["node"]`.',
        'Declaration file `.d.ts` berisi tipe tanpa kode, dan diletakkan di sebelah file JavaScript dengan nama yang sama.',
        'TypeScript mempercayai declaration file tanpa memeriksa kode aslinya.',
        'Tipe yang baik juga mengajari cara kerja, seperti `process.exit` yang bertipe `never`.',
      ),
      references(
        {
          label: 'types',
          href: 'https://www.typescriptlang.org/tsconfig/#types',
          source: 'TypeScript',
          note: 'Opsi yang menentukan paket @types mana yang dipakai.',
        },
        {
          label: 'TypeScript 6.0, bagian perubahan bawaan types',
          href: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html',
          source: 'TypeScript',
          note: 'Catatan rilis resmi yang menyebut types kini kosong sebagai bawaan.',
        },
        {
          label: 'Introduction to Declaration Files',
          href: 'https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html',
          source: 'TypeScript',
          note: 'Cara menulis declaration file untuk kode JavaScript.',
        },
        {
          label: 'File system: fs.readFileSync()',
          href: 'https://nodejs.org/api/fs.html#fsreadfilesyncpath-options',
          source: 'Node.js',
          note: 'Function yang dipakai skrip ringkasan, termasuk error saat file tidak ada.',
        },
      ),
    ],
  ),
  written(
    'data-dari-luar-dan-type-guard',
    'Data dari Luar dan Type Guard',
    22,
    'Membungkus pemeriksaan data dari luar menjadi type guard yang bisa dipakai ulang, assertion function, dan validasi yang melaporkan alasannya.',
    [
      p(
        'Sejak sub-bab 6.7, setiap kali data datang dari `JSON.parse`, `localStorage`, atau `fetch`, kamu menulis rangkaian pemeriksaan yang panjang. Di sub-bab 7.4, 7.6, dan 7.8 rangkaian itu mulai dibungkus menjadi function berbentuk `x is Tipe`, dengan janji bahwa bentuk itu dibahas tuntas di bab 8. Sekarang To-Do List-mu memuat data dari `localStorage` yang tersimpan oleh dua versi aplikasi yang berbeda, dan memeriksa dengan menyalin pemeriksaan yang sama di tiga tempat mulai terasa tidak masuk akal.',
      ),
      p(
        'Sub-bab ini membahas tiga cara membungkus pemeriksaan. Type guard menjawab ya atau tidak sambil memberi tahu TypeScript tipe yang terbukti. Assertion function menghentikan program kalau data tidak sah. Validasi yang melaporkan alasan memberi tahu apa yang salah, bukan hanya bahwa ada yang salah. Di antara ketiganya, ada satu kenyataan yang harus diingat terus, yaitu TypeScript mempercayai pembungkus itu sepenuhnya.',
      ),
      p(
        'Bayangkan petugas pemeriksa tiket di pintu bioskop. Setelah tiketmu diperiksa, petugas di dalam tidak memeriksanya lagi, karena mereka percaya pada pemeriksaan di pintu. Type guard adalah petugas pintu itu, dan TypeScript adalah petugas di dalam. Batas analoginya justru inti sub-bab ini. Kalau petugas pintu malas dan meloloskan semua orang, petugas di dalam tetap percaya. TypeScript tidak pernah memeriksa ulang apakah type guard-mu jujur.',
      ),

      terms(
        {
          term: 'type predicate',
          meaning:
            'Tipe kembalian khusus berbentuk `x is Tipe`, dibaca "taip predikeit". Predicate berarti pernyataan. Tulisan ini berarti "kalau function ini mengembalikan `true`, maka `x` adalah `Tipe`". Saat berjalan, function itu hanya mengembalikan `true` atau `false` seperti biasa. Tulisan `is` hanya untuk TypeScript dan dibuang Node.',
        },
        {
          term: 'type guard function',
          meaning:
            'Function yang tipe kembaliannya type predicate, dibaca "taip gard fangsyen". Contohnya `sahTugas(x: unknown): x is Tugas`. Di dalam `if (sahTugas(x))`, nilai `x` dianggap `Tugas`. Sub-bab 6.6 menyebut `typeof` dan `Array.isArray` sebagai type guard bawaan. Ini cara menulis type guard sendiri.',
        },
        {
          term: 'assertion function',
          meaning:
            'Function yang tipe kembaliannya `asserts x is Tipe`, dibaca "asersyen fangsyen". Ia tidak mengembalikan apa pun, tetapi melempar error kalau `x` bukan `Tipe`. Setelah pemanggilannya, TypeScript menganggap `x` sudah terbukti, tanpa perlu `if`. Cocok untuk data yang memang wajib benar, sehingga lebih baik program berhenti daripada berjalan dengan data yang salah.',
        },
        {
          term: 'runtime validation',
          meaning:
            'Pemeriksaan bentuk data saat program berjalan, dibaca "ran taim validasi". Ini satu-satunya cara memeriksa data dari luar, karena tipe TypeScript sudah dibuang saat program berjalan. Semua type guard di sub-bab ini adalah runtime validation yang ditulis sendiri.',
        },
        {
          term: 'schema validation library',
          meaning:
            'Library yang menulis bentuk data sekali sebagai skema, lalu menyediakan pemeriksaan saat berjalan sekaligus tipe TypeScript-nya, dibaca "skima validasi laibreri". Zod adalah contoh yang populer, dan kamu akan memakainya di Frontend Intermediate. Library seperti ini menghilangkan risiko terbesar di sub-bab ini, yaitu tipe dan pemeriksaan yang tidak cocok.',
        },
        {
          term: 'data migration',
          meaning:
            'Mengubah data yang tersimpan dalam bentuk lama menjadi bentuk baru, dibaca "deita maigreisyen". Contohnya tugas yang tersimpan dengan field `done` oleh aplikasi versi lama diubah menjadi field `selesai`. Studi kasus sub-bab ini melakukan migrasi saat data dimuat.',
        },
      ),

      h2('Type guard yang dipakai ulang'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function sahTugas(x: unknown): x is Tugas {
          return (
            typeof x === 'object' &&
            x !== null &&
            'id' in x &&
            typeof x.id === 'string' &&
            'judul' in x &&
            typeof x.judul === 'string' &&
            'selesai' in x &&
            typeof x.selesai === 'boolean'
          );
        }

        const dariLuar: unknown = JSON.parse('{"id":"a1","judul":"Belajar closure","selesai":false}');

        console.log(dariLuar.judul);
        if (sahTugas(dariLuar)) {
          console.log(dariLuar.judul.toUpperCase());
        }
        `,
        { filename: 'penjaga.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        penjaga.ts(18,13): error TS18046: 'dariLuar' is of type 'unknown'.
        `,
      ),
      p(
        'Baris 18 ditolak, karena `dariLuar` masih `unknown`. Baris 20 diterima, karena berada di dalam `if (sahTugas(dariLuar))`. Isi `sahTugas` adalah rangkaian pemeriksaan dari sub-bab 6.7, hanya kini ditulis sekali dan diberi nama. Tipe kembalian `x is Tugas` yang menyampaikan hasil pemeriksaan itu kepada TypeScript. Tanpa tulisan itu, function-nya tetap mengembalikan `true` atau `false`, tetapi TypeScript tidak tahu apa artinya, seperti yang kamu lihat di bagian error praktik 7.8.',
      ),

      h2('Type guard yang berbohong'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function sahTugas(x: unknown): x is Tugas {
          return typeof x === 'object' && x !== null;
        }

        const dariLuar: unknown = JSON.parse('{"id":"a1","title":"Belajar closure"}');

        if (sahTugas(dariLuar)) {
          console.log(dariLuar.judul.toUpperCase());
        }
        `,
        { filename: 'bohong.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node bohong.ts
        file:///home/kamu/belajar-ts/bohong.ts:10
          console.log(dariLuar.judul.toUpperCase());
                                     ^

        TypeError: Cannot read properties of undefined (reading 'toUpperCase')
        `,
        { caption: 'Baris stack di bawah TypeError dipotong.' },
      ),
      p(
        '`tsc` diam. Type guard ini hanya memeriksa bahwa `x` adalah object, lalu berjanji bahwa `x` adalah `Tugas`. TypeScript tidak membandingkan isi function dengan janjinya. Ia hanya membaca janjinya. Inilah petugas pintu yang malas dari analogi di awal. Type guard sama berbahayanya dengan `as` kalau isinya tidak lengkap, bahkan lebih berbahaya, karena ia terlihat seperti pemeriksaan sungguhan.',
      ),
      p(
        'Aturan praktisnya, setiap field yang disebut di tipe harus diperiksa di type guard-nya, beserta tipenya. Saat tipe bertambah field, type guard-nya wajib ikut diperbarui, dan tidak ada pesan yang mengingatkan kalau kamu lupa. Itulah alasan banyak project memakai schema validation library, yang membuat tipe dan pemeriksaannya berasal dari satu sumber.',
      ),

      h2('Assertion function'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function sahTugas(x: unknown): x is Tugas {
          return (
            typeof x === 'object' &&
            x !== null &&
            'id' in x &&
            typeof x.id === 'string' &&
            'judul' in x &&
            typeof x.judul === 'string' &&
            'selesai' in x &&
            typeof x.selesai === 'boolean'
          );
        }

        function pastikanTugas(x: unknown): asserts x is Tugas {
          if (!sahTugas(x)) throw new Error('Data bukan tugas yang sah');
        }

        const baik: unknown = JSON.parse('{"id":"a1","judul":"Belajar closure","selesai":false}');
        pastikanTugas(baik);
        console.log(baik.judul);

        const rusak: unknown = JSON.parse('{"id":"b2","title":"Latihan reduce"}');
        pastikanTugas(rusak);
        console.log(rusak.judul);
        `,
        { filename: 'pastikan.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node pastikan.ts
        Belajar closure
        file:///home/kamu/belajar-ts/pastikan.ts:17
          if (!sahTugas(x)) throw new Error('Data bukan tugas yang sah');
                                  ^

        Error: Data bukan tugas yang sah
        `,
        { caption: 'Baris stack di bawah Error dipotong.' },
      ),
      p(
        'Tidak ada `if` di sekitar `baik.judul` dan `rusak.judul`, tetapi `tsc` menerima keduanya. Setelah `pastikanTugas(baik)`, TypeScript tahu satu dari dua hal terjadi. Entah function itu melempar error sehingga baris berikutnya tidak pernah tercapai, entah `baik` memang `Tugas`. Saat berjalan, data pertama lolos dan judulnya tercetak. Data kedua membuat program berhenti dengan pesan yang jelas, tepat di tempat data rusak itu masuk, bukan jauh di bawah saat sebuah field ternyata kosong.',
      ),
      p(
        'Pilih assertion function untuk data yang wajib benar, misalnya file pengaturan saat aplikasi mulai. Pilih type guard untuk data yang boleh gagal dengan wajar, misalnya satu isi daftar dari server, seperti praktik 7.8.',
      ),

      h2('Validasi yang menyebut alasannya'),
      p(
        'Type guard hanya menjawab ya atau tidak. Saat sebuah data ditolak, kamu ingin tahu field mana yang salah. Cara yang terlihat paling alami ternyata ditolak `tsc`.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };
        type Hasil<T> = { ok: true; nilai: T } | { ok: false; masalah: string[] };

        function periksaTugas(x: unknown): Hasil<Tugas> {
          if (typeof x !== 'object' || x === null) return { ok: false, masalah: ['bukan object'] };

          const masalah: string[] = [];
          if (!('id' in x) || typeof x.id !== 'string') masalah.push('id harus teks');
          if (!('judul' in x) || typeof x.judul !== 'string') masalah.push('judul harus teks');
          if (!('selesai' in x) || typeof x.selesai !== 'boolean') masalah.push('selesai harus true atau false');

          if (masalah.length > 0) return { ok: false, masalah };
          return { ok: true, nilai: { id: x.id, judul: x.judul, selesai: x.selesai } };
        }

        console.log(periksaTugas({ id: 'a1', judul: 'Belajar closure', selesai: false }));
        `,
        { filename: 'alasan-naif.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        alasan-naif.ts(13,37): error TS2339: Property 'id' does not exist on type 'object'.
        alasan-naif.ts(13,50): error TS2339: Property 'judul' does not exist on type 'object'.
        alasan-naif.ts(13,68): error TS2339: Property 'selesai' does not exist on type 'object'.
        `,
      ),
      p(
        'Narrowing hanya bertahan di jalur yang memang terpisah. Pemeriksaan di baris 8 sampai 10 tidak diakhiri `return`, jadi baik lolos maupun tidak, kode berlanjut ke baris yang sama. Di baris 13, TypeScript tidak tahu apa-apa lagi selain bahwa `x` adalah object. Ia juga tidak menghubungkan `masalah.length > 0` dengan hasil pemeriksaan field. Solusinya menyimpan setiap hasil pemeriksaan ke variabel sendiri.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };
        type Hasil<T> = { ok: true; nilai: T } | { ok: false; masalah: string[] };

        function periksaTugas(x: unknown): Hasil<Tugas> {
          if (typeof x !== 'object' || x === null) return { ok: false, masalah: ['bukan object'] };

          const id = 'id' in x && typeof x.id === 'string' ? x.id : undefined;
          const judul = 'judul' in x && typeof x.judul === 'string' ? x.judul : undefined;
          const selesai = 'selesai' in x && typeof x.selesai === 'boolean' ? x.selesai : undefined;

          const masalah: string[] = [];
          if (id === undefined) masalah.push('id harus teks');
          if (judul === undefined) masalah.push('judul harus teks');
          if (selesai === undefined) masalah.push('selesai harus true atau false');

          if (id === undefined || judul === undefined || selesai === undefined) return { ok: false, masalah };
          return { ok: true, nilai: { id, judul, selesai } };
        }

        console.log(periksaTugas({ id: 'a1', judul: 'Belajar closure', selesai: false }));
        console.log(periksaTugas({ id: 7, title: 'Latihan reduce', done: true }));
        console.log(periksaTugas('teks biasa'));
        `,
        { filename: 'alasan.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node alasan.ts
        {
          ok: true,
          nilai: { id: 'a1', judul: 'Belajar closure', selesai: false }
        }
        {
          ok: false,
          masalah: [
            'id harus teks',
            'judul harus teks',
            'selesai harus true atau false'
          ]
        }
        { ok: false, masalah: [ 'bukan object' ] }
        `,
      ),
      p(
        '`id`, `judul`, dan `selesai` kini variabel biasa bertipe `string | undefined` atau `boolean | undefined`. Narrowing pada variabel seperti itu bertahan sepanjang function. Pemeriksaan di baris 16 membuang `undefined` dari ketiganya sekaligus, sehingga baris 17 diterima. Hasilnya memakai `Hasil<T>` dari sub-bab 7.4, dan data yang ditolak membawa daftar alasan yang bisa dicatat atau ditampilkan kepada pengembang.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Di sub-bab 6.7, data tugas lama yang memakai field `done` ditolak, dan aplikasi hanya bisa melaporkan bahwa data lama tidak terbaca. Pengguna yang kemarin mencentang tugas tentu tidak ingin semuanya hilang. Versi berikut memigrasikan bentuk lama ke bentuk baru saat memuat, memakai dua type guard dan satu function bantu.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };
        // Bentuk yang disimpan aplikasi versi lama.
        type TugasLama = { id: string; judul: string; done: boolean };

        function objekDengan(x: unknown): x is Record<string, unknown> {
          return typeof x === 'object' && x !== null;
        }

        function sahTugas(x: unknown): x is Tugas {
          return (
            objekDengan(x) &&
            typeof x.id === 'string' &&
            typeof x.judul === 'string' &&
            typeof x.selesai === 'boolean'
          );
        }

        function sahTugasLama(x: unknown): x is TugasLama {
          return (
            objekDengan(x) && typeof x.id === 'string' && typeof x.judul === 'string' && typeof x.done === 'boolean'
          );
        }

        function muat(teks: string): { daftar: Tugas[]; dibuang: number } {
          const data: unknown = JSON.parse(teks);
          const isi: unknown[] = Array.isArray(data) ? data : [];

          const daftar: Tugas[] = [];
          let dibuang = 0;
          for (const item of isi) {
            if (sahTugas(item)) daftar.push({ id: item.id, judul: item.judul, selesai: item.selesai });
            else if (sahTugasLama(item)) daftar.push({ id: item.id, judul: item.judul, selesai: item.done });
            else dibuang += 1;
          }
          return { daftar, dibuang };
        }

        const tersimpan =
          '[{"id":"a1","judul":"Belajar closure","done":true},' +
          '{"id":"b2","judul":"Latihan reduce","selesai":false},' +
          '{"id":3,"judul":"Data rusak"}]';

        const { daftar, dibuang } = muat(tersimpan);
        console.log(daftar);
        console.log(\`\${dibuang} data tidak dikenali dan dilewati\`);
        `,
        { filename: 'migrasi.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node migrasi.ts
        [
          { id: 'a1', judul: 'Belajar closure', selesai: true },
          { id: 'b2', judul: 'Latihan reduce', selesai: false }
        ]
        1 data tidak dikenali dan dilewati
        `,
      ),
      p(
        "Function bantu `objekDengan` memendekkan pemeriksaan. Ia membuktikan bahwa `x` adalah object biasa dan menyatakannya sebagai `Record<string, unknown>` dari sub-bab 7.5, yaitu object dengan field apa saja yang isinya belum diketahui. Setelah itu, `x.id` boleh dibaca tanpa `'id' in x`, dan isinya tetap `unknown` sampai diperiksa dengan `typeof`. Kedua type guard memakainya, sehingga masing-masing hanya berisi pemeriksaan field-nya sendiri.",
      ),
      p(
        'Di dalam `for`, setiap isi dicoba dengan bentuk baru lebih dulu, lalu bentuk lama, dan yang tidak cocok dengan keduanya dihitung lalu dilewati. Perhatikan bahwa tugas baru dibuat dengan menyalin field satu per satu, bukan memasukkan `item` begitu saja. Ini pelajaran mass assignment dari sub-bab 7.5. Field tambahan yang mungkin ikut tersimpan tidak terbawa ke daftar. Data lama yang dicentang kemarin kini tetap tercentang, dan hanya data yang benar-benar rusak yang dilewati.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`'x' is of type 'unknown'` di luar `if (sahTugas(x))`",
            'Nilai dipakai sebelum lolos type guard',
            'Pindahkan pemakaiannya ke dalam `if`, atau panggil assertion function lebih dulu',
          ],
          [
            "`Property 'id' does not exist on type 'object'` setelah beberapa `if`",
            'Pemeriksaan tanpa `return` tidak meninggalkan narrowing',
            'Simpan hasil setiap pemeriksaan ke variabel sendiri',
          ],
          [
            '`TypeError` saat berjalan di dalam `if (sahTugas(x))`',
            'Type guard tidak memeriksa semua field yang dijanjikan tipenya',
            'Lengkapi pemeriksaannya, satu field satu baris',
          ],
          [
            '`Error: Data bukan tugas yang sah` saat berjalan',
            'Assertion function menolak data, sesuai tujuannya',
            'Perbaiki sumber datanya, atau pakai type guard kalau data boleh gagal dengan wajar',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis type guard yang hanya memeriksa sebagian field',
            'Field lain toh biasanya benar',
            'TypeScript mempercayai janjinya sepenuhnya, dan field yang tidak diperiksa lolos ke seluruh aplikasi',
          ],
          [
            'Lupa memperbarui type guard setelah tipe bertambah field',
            'Tidak ada error',
            'Memang tidak ada yang mengingatkan. Type guard dan tipe bisa diam-diam tidak cocok',
          ],
          [
            'Memasukkan nilai yang lolos type guard langsung ke data aplikasi',
            'Bentuknya sudah terbukti',
            'Field tambahan yang tidak diperiksa ikut terbawa. Salin field yang diizinkan',
          ],
          [
            'Memakai assertion function untuk data yang boleh gagal',
            'Lebih ringkas daripada `if`',
            'Satu data rusak menghentikan seluruh program',
          ],
          [
            'Membuang semua data bentuk lama',
            'Lebih mudah daripada migrasi',
            'Pengguna kehilangan datanya. Kenali bentuk lama dan ubah ke bentuk baru',
          ],
        ],
      ),
      p(
        'Baris kedua adalah alasan schema validation library ada. Dengan type guard tulisan tangan, tipe `Tugas` dan function `sahTugas` adalah dua hal yang harus dijaga tetap cocok. Library seperti Zod membalik urutannya. Kamu menulis skemanya sekali, dan tipe TypeScript diturunkan dari skema itu, seperti tipe `Filter` diturunkan dari array di sub-bab 7.6. Untuk project kecil, type guard tulisan tangan sudah cukup. Begitu bentuk data bertambah banyak, pertimbangkan library.',
      ),
      callout(
        'tip',
        'Satu field, satu baris pemeriksaan',
        'Tulis isi type guard dengan satu baris untuk setiap field, dalam urutan yang sama dengan tipenya. Dengan begitu, saat tipe bertambah field, baris yang hilang di type guard mudah terlihat hanya dengan membandingkan keduanya berdampingan.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Type guard berbentuk `x is Tipe` membungkus pemeriksaan supaya bisa dipakai ulang, dan TypeScript mempercayai janjinya tanpa memeriksa isinya.',
        'Assertion function berbentuk `asserts x is Tipe` melempar error untuk data yang salah, sehingga tidak perlu `if` sesudahnya.',
        'Narrowing tidak bertahan melewati pemeriksaan yang tidak diakhiri `return`. Simpan hasilnya ke variabel.',
        'Validasi yang melaporkan alasan memakai `Hasil<T>` dengan daftar masalah.',
        'Data bentuk lama sebaiknya dimigrasikan, bukan dibuang.',
        'Schema validation library seperti Zod menjaga tipe dan pemeriksaan tetap cocok karena keduanya berasal dari satu sumber.',
      ),
      references(
        {
          label: 'Narrowing, bagian Using type predicates',
          href: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates',
          source: 'TypeScript',
          note: 'Type predicate dan type guard buatan sendiri.',
        },
        {
          label: 'TypeScript 3.7, bagian Assertion Functions',
          href: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html#assertion-functions',
          source: 'TypeScript',
          note: 'Penjelasan resmi asserts x is Tipe sejak fitur ini diperkenalkan.',
        },
        {
          label: 'Zod',
          href: 'https://zod.dev/',
          source: 'Zod',
          note: 'Schema validation library yang dipakai di Frontend Intermediate.',
        },
      ),
    ],
  ),
  written(
    'typescript-dan-dom',
    'TypeScript dan DOM',
    20,
    'Apa yang diketahui TypeScript tentang elemen halaman, kenapa querySelector bisa mengembalikan null, dan cara membuktikan jenis elemen dengan instanceof alih-alih memaksanya dengan as.',
    [
      p(
        'Form tambah tugas di To-Do List sudah berjalan sejak bab 4. Suatu hari desainer merapikan HTML dan mengganti `id` kolom judul dari `judul` menjadi `judul-tugas`. Halaman terbuka normal, kolomnya bisa diketik, dan tidak ada pesan apa pun. Masalahnya baru muncul ketika pengguna mengetik judul lalu mengklik Tambah. Tidak terjadi apa-apa, dan satu baris merah muncul di Console yang tidak pernah dibuka pengguna.',
      ),
      p(
        'Di bab 4, kesalahan seperti ini hanya bisa ditemukan dengan mencoba. Sub-bab ini memperlihatkan apa yang diketahui TypeScript tentang DOM, dan apa yang tidak. TypeScript tahu bahwa `querySelector` bisa tidak menemukan apa pun, dan ia tahu jenis elemen dari nama tag. Ia tidak tahu isi HTML-mu. Karena itu, untuk elemen yang dicari lewat `id`, pembuktiannya tetap harus ditulis sendiri.',
      ),
      p(
        'Bayangkan lemari arsip dengan laci bernomor. Kalau kamu meminta "laci berlabel formulir", petugas tahu yang ia bawakan pasti formulir, walaupun bisa saja lacinya kosong. Kalau kamu meminta "laci nomor 12", petugas hanya tahu ia membawakan sebuah laci, tanpa tahu isinya. Mencari dengan nama tag adalah meminta laci berlabel, dan mencari dengan `id` adalah meminta laci bernomor. Batas analoginya, petugas sungguhan bisa membuka laci dan memeriksanya. TypeScript tidak bisa membuka halaman, karena halamannya baru ada saat program berjalan di browser.',
      ),

      terms(
        {
          term: 'Element dan HTMLElement',
          meaning:
            'Tipe untuk elemen halaman yang tersusun bertingkat, dibaca "elemen" dan "eitch ti em el elemen". `Element` adalah elemen apa saja, termasuk elemen SVG. `HTMLElement` adalah elemen HTML. Di bawahnya ada tipe yang lebih khusus seperti `HTMLInputElement` dan `HTMLFormElement`. Field seperti `value` hanya ada di tipe yang khusus.',
        },
        {
          term: 'HTMLInputElement',
          meaning:
            'Tipe untuk elemen `<input>`, yang punya field `value`, `checked`, dan lainnya, dibaca "eitch ti em el input elemen". Isi `value` selalu teks, sama seperti yang kamu pelajari di bab 4, sehingga di TypeScript tipenya `string`.',
        },
        {
          term: 'lib DOM',
          meaning:
            'Kumpulan tipe untuk browser yang dibawa TypeScript sendiri, termasuk `document`, `HTMLInputElement`, dan `fetch`. Karena `tsconfig.json`-mu tidak menulis opsi `lib`, TypeScript memakai kumpulan bawaan yang sudah memuat DOM. Ini berbeda dari tipe Node di sub-bab 8.3, yang harus dipasang sendiri.',
        },
        {
          term: 'EventTarget',
          meaning:
            'Tipe paling umum untuk sesuatu yang bisa menerima event, dibaca "ivent target". `e.target` di dalam handler bertipe `EventTarget | null`, karena event bisa berasal dari elemen apa pun di dalam form, bahkan dari yang bukan elemen. Tipe ini tidak punya `value`, sehingga perlu dibuktikan dulu dengan `instanceof`.',
        },
        {
          term: 'instanceof untuk elemen',
          meaning:
            'Pemeriksaan `x instanceof HTMLInputElement` yang sudah kamu kenal dari bab OOP, kali ini untuk elemen halaman. Ia diperiksa saat berjalan oleh browser, dan sekaligus menjadi type guard bagi TypeScript. Inilah cara yang dianjurkan untuk membuktikan jenis elemen yang dicari lewat `id`.',
        },
      ),

      h2('Apa yang diketahui querySelector'),
      code(
        'ts',
        `
        const form = document.querySelector('form');
        const kolom = document.querySelector('input');
        const judul = document.querySelector('#judul');

        console.log(form.action);
        console.log(kolom?.value);
        console.log(judul?.value);
        `,
        { filename: 'pilih.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        pilih.ts(5,13): error TS18047: 'form' is possibly 'null'.
        pilih.ts(7,20): error TS2339: Property 'value' does not exist on type 'Element'.
        `,
      ),
      p(
        "Ketiga baris pertama terlihat mirip, tetapi TypeScript tahu hal yang berbeda tentang masing-masing. Dengan nama tag `'form'`, ia tahu hasilnya `HTMLFormElement | null`. Dengan `'input'`, hasilnya `HTMLInputElement | null`, sehingga `kolom?.value` di baris 6 diterima. Dengan `'#judul'`, TypeScript hanya tahu hasilnya `Element | null`, karena teks di dalam `querySelector` bisa berisi selector apa pun, dan elemen bernomor `judul` bisa saja `<div>`. `Element` tidak punya `value`, sehingga baris 7 ditolak.",
      ),
      p(
        'Kemungkinan `null` ada di ketiganya, karena `querySelector` mengembalikan `null` kalau tidak ada elemen yang cocok. Baris 5 ditolak karena memakai `form` tanpa memeriksanya. Ini pemeriksaan yang di bab 4 harus kamu ingat sendiri, dan kini diingatkan TypeScript.',
      ),

      h2('Tiga cara memberi tahu jenis elemen'),
      code(
        'ts',
        `
        const a = document.querySelector<HTMLInputElement>('#judul');
        const b = document.querySelector('#judul') as HTMLInputElement;
        const c = document.querySelector('#judul');

        console.log(a?.value, b.value);
        if (c instanceof HTMLInputElement) {
          console.log(c.value.trim());
        }
        `,
        { filename: 'cara-pilih.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        `,
      ),
      p(
        'Ketiganya diterima `tsc`, tetapi hanya satu yang benar-benar memeriksa. `querySelector<HTMLInputElement>` memakai generic dari sub-bab 7.4 untuk menyatakan jenis elemennya. Ini sama dengan `ambil<T>` di studi kasus sub-bab itu, yaitu tipe yang ditulis pemanggil tanpa pemeriksaan apa pun. `as HTMLInputElement` di baris 2 bahkan lebih jauh, karena ia juga membuang kemungkinan `null`, sehingga `b.value` diterima tanpa `?.`.',
      ),
      p(
        'Hanya `instanceof` di baris 6 yang diperiksa saat berjalan. Kalau elemennya tidak ada, atau ternyata bukan `<input>`, blok `if` dilewati. Kalau ada dan memang `<input>`, TypeScript tahu `c` adalah `HTMLInputElement` di dalam blok itu. Di sub-bab 6.6 disebutkan bahwa bab 8 akan membahas keadaan langka ketika `as` sah. Untuk elemen yang diambil dari halaman, jawabannya hampir tidak pernah, karena HTML bisa berubah tanpa kodemu tahu. Satu-satunya pemakaian `as` yang aman di materi ini tetap yang di sub-bab 7.6, yaitu melebarkan tipe, bukan menyempitkannya.',
      ),
      table(
        ['Cara', 'Diperiksa saat berjalan', 'Kalau elemennya tidak ada atau bukan input'],
        [
          [
            '`querySelector<HTMLInputElement>(...)`',
            'Tidak',
            '`null` masih ditangani, tetapi elemen yang salah jenis lolos',
          ],
          [
            '`querySelector(...) as HTMLInputElement`',
            'Tidak',
            'Keduanya lolos, dan program gagal saat field dibaca',
          ],
          ['`if (x instanceof HTMLInputElement)`', 'Ya', 'Blok dilewati dengan aman'],
        ],
      ),

      h2('Event dan target'),
      code(
        'ts',
        `
        const form = document.querySelector('form');

        form?.addEventListener('submit', (e) => {
          e.preventDefault();
          console.log(e.submitter);
          console.log(e.target.value);
        });

        form?.addEventListener('input', (e) => {
          if (e.target instanceof HTMLInputElement) {
            console.log(e.target.value.length);
          }
        });
        `,
        { filename: 'peristiwa.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        peristiwa.ts(6,15): error TS18047: 'e.target' is possibly 'null'.
        peristiwa.ts(6,24): error TS2339: Property 'value' does not exist on type 'EventTarget'.
        `,
      ),
      p(
        "Parameter `e` tidak diberi tipe, tetapi TypeScript tahu jenisnya dari nama event-nya, seperti callback di sub-bab 6.4. Untuk `'submit'`, `e` adalah `SubmitEvent`, sehingga `e.submitter`, yaitu tombol yang menekan submit, diterima di baris 5. Yang ditolak adalah `e.target.value` di baris 6. `e.target` hanya bertipe `EventTarget | null`, tipe paling umum yang tidak punya `value`. Handler kedua memperlihatkan perbaikannya, yaitu membuktikan `e.target` dengan `instanceof` lebih dulu.",
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Ini halaman dari pembuka sub-bab, setelah desainer mengganti `id` kolom judul. Halaman memuat file JavaScript hasil build dari folder `dist`. Cara membuat file itu dan membukanya di browser dibahas di sub-bab 8.6. Hasil di bawah adalah perilaku halaman ini di Chromium 153.',
      ),
      code(
        'html',
        `
        <!doctype html>
        <html lang="id">
          <head>
            <meta charset="utf-8" />
            <title>To-Do</title>
          </head>
          <body>
            <form id="form-tambah">
              <!-- Desainer mengganti id kolom ini dari judul menjadi judul-tugas. -->
              <input id="judul-tugas" name="judul" />
              <button type="submit">Tambah</button>
            </form>
            <ul id="daftar"></ul>
            <script type="module" src="dist/paksa.js"></script>
          </body>
        </html>
        `,
        { filename: 'halaman-paksa.html' },
      ),
      code(
        'ts',
        `
        const form = document.querySelector('#form-tambah') as HTMLFormElement;
        const judul = document.querySelector('#judul') as HTMLInputElement;
        const daftar = document.querySelector('#daftar') as HTMLUListElement;

        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const li = document.createElement('li');
          li.textContent = judul.value.trim();
          daftar.append(li);
        });
        `,
        { filename: 'src/paksa.ts' },
      ),
      code(
        'text',
        `
        -- halaman selesai dimuat
        Uncaught TypeError: Cannot read properties of null (reading 'value')  (paksa.js:7)
        -- setelah klik Tambah
        `,
        {
          caption:
            'Isi Console Chromium, ditangkap lewat protokol DevTools. Baris bertanda dua minus adalah penanda waktu dari skrip penguji.',
        },
      ),
      p(
        '`npx tsc` diam untuk file ini, karena setiap `as` menyuruhnya percaya. Halaman terbuka tanpa error. Error baru muncul setelah pengguna mengetik dan mengklik Tambah, karena `judul` berisi `null` dan baru dibaca di dalam handler. Perhatikan juga lokasinya, `paksa.js:7`, yaitu file hasil build, bukan `src/paksa.ts`. Sub-bab 8.6 membahas cara membuat lokasi itu menunjuk file TypeScript.',
      ),
      code(
        'ts',
        `
        const form = document.querySelector('#form-tambah');
        const judul = document.querySelector('#judul');
        const daftar = document.querySelector('#daftar');

        if (
          !(form instanceof HTMLFormElement) ||
          !(judul instanceof HTMLInputElement) ||
          !(daftar instanceof HTMLUListElement)
        ) {
          throw new Error('Halaman tidak berisi form tambah, kolom #judul, dan daftar yang diharapkan');
        }

        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const li = document.createElement('li');
          li.textContent = judul.value.trim();
          daftar.append(li);
        });
        `,
        { filename: 'src/aman.ts' },
      ),
      code(
        'text',
        `
        Uncaught Error: Halaman tidak berisi form tambah, kolom #judul, dan daftar yang diharapkan  (aman.js:7)
        -- halaman selesai dimuat
        Uncaught Error: Halaman tidak berisi form tambah, kolom #judul, dan daftar yang diharapkan  (aman.js:7)
        -- setelah klik Tambah
        `,
        { caption: 'Isi Console Chromium untuk halaman yang sama, dengan versi aman.ts.' },
      ),
      p(
        'Versi ini membuktikan ketiga elemen sekaligus saat halaman dimuat. Pesannya muncul sebelum pengguna menyentuh apa pun dan menyebut persis apa yang hilang, sehingga pengembang yang membuka halaman langsung tahu masalahnya. Di dalam handler, TypeScript tahu `judul` pasti `HTMLInputElement`, karena kode itu hanya tercapai kalau `throw` tidak terjadi.',
      ),
      p(
        'Ada satu akibat yang perlu dicatat dengan jujur. Pesan yang sama muncul sekali lagi setelah klik Tambah. Karena handler tidak pernah terpasang, browser menjalankan submit bawaan, memuat ulang halaman dengan alamat `?judul=Belajar+closure`, dan pemeriksaannya berjalan lagi. Kegagalan yang cepat dan jelas tetap lebih baik bagi pengembang daripada kegagalan yang tertunda sampai pengguna bertindak. Untuk aplikasi sungguhan, pertimbangkan juga menampilkan pesan di halaman dan menonaktifkan tombolnya saat pemeriksaan gagal. Perbaikan akhirnya mengganti selector menjadi `#judul-tugas`.',
      ),
      code(
        'text',
        `
        -- saat halaman dimuat selesai
        -- setelah klik Tambah: 1 tugas di daftar, alamat /halaman-aman-benar.html
        `,
        {
          caption:
            'Setelah aman.ts memakai #judul-tugas. Pesan 404 di Console tidak dicantumkan, karena itu permintaan favicon.ico ke server latihan, bukan masalah kode.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`'form' is possibly 'null'`",
            '`querySelector` bisa tidak menemukan elemen',
            'Periksa dengan `if`, atau pakai `instanceof` yang sekaligus membuang `null`',
          ],
          [
            "`Property 'value' does not exist on type 'Element'`",
            'Elemen dicari lewat `id`, sehingga TypeScript hanya tahu ia `Element`',
            'Buktikan dengan `instanceof HTMLInputElement`',
          ],
          [
            "`Property 'value' does not exist on type 'EventTarget'`",
            '`e.target` dipakai seolah selalu elemen input',
            'Buktikan `e.target` dengan `instanceof` lebih dulu',
          ],
          [
            "`Uncaught TypeError: Cannot read properties of null (reading 'value')` saat klik",
            'Elemen tidak ada, dan `as` sudah membungkam peringatannya',
            'Ganti `as` dengan pemeriksaan `instanceof` saat halaman dimuat',
          ],
          [
            '`Uncaught Error: Halaman tidak berisi ...` saat halaman dibuka',
            'Pemeriksaan elemen bekerja sesuai tujuannya',
            'Samakan selector di kode dengan `id` di HTML',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menambahkan `as HTMLInputElement` di setiap `querySelector`',
            'Error-nya hilang dan kode terlihat rapi',
            'Elemen yang hilang atau salah jenis baru ketahuan saat pengguna bertindak',
          ],
          [
            "Memakai tanda seru, seperti `document.querySelector('form')!`",
            'Elemennya pasti ada di halaman',
            'Itu janji tanpa pemeriksaan yang sama dengan `as`. HTML bisa berubah tanpa kodemu tahu',
          ],
          [
            'Mengira generic `querySelector<HTMLInputElement>` memeriksa jenis elemen',
            'Terlihat seperti generic yang jujur di sub-bab 7.4',
            'Ia hanya tipe yang ditulis pemanggil, mirip `ambil<T>` yang menyamar',
          ],
          [
            'Membaca `e.target.value` langsung',
            'Event datang dari kolom yang sedang diketik',
            'TypeScript hanya tahu `e.target` sebagai `EventTarget | null`',
          ],
          [
            'Memeriksa elemen di dalam handler, bukan saat halaman dimuat',
            'Pemeriksaan dekat dengan pemakaian',
            'Kesalahan baru terlihat saat pengguna bertindak. Periksa sekali saat halaman dimuat',
          ],
        ],
      ),
      p(
        'Baris pertama dan kedua adalah kebiasaan yang paling sering terbawa dari contoh di internet, karena keduanya membuat kode TypeScript untuk DOM terlihat sependek JavaScript. Harganya adalah kembali ke keadaan bab 4, ketika kesalahan seperti `id` yang berganti hanya ketahuan dengan mencoba. Satu blok pemeriksaan `instanceof` di awal file adalah harga yang murah untuk pesan yang jelas.',
      ),
      callout(
        'tip',
        'Kumpulkan pemeriksaan elemen di awal',
        'Ambil dan periksa semua elemen yang dibutuhkan di bagian atas file, dalam satu blok `if` dengan `instanceof`, lalu `throw` dengan pesan yang menyebut apa saja yang dicari. Sisa file kemudian bisa memakai elemen-elemen itu tanpa `?.` dan tanpa `as`.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'TypeScript membawa tipe DOM sendiri, sehingga `document` dan elemen dikenali tanpa memasang apa pun.',
        '`querySelector` dengan nama tag tahu jenis elemennya. Dengan `id` atau selector lain, ia hanya tahu `Element`.',
        'Hasil `querySelector` selalu bisa `null`.',
        'Generic dan `as` pada `querySelector` tidak memeriksa apa pun. Buktikan jenis elemen dengan `instanceof`.',
        'Jenis event diketahui dari namanya, tetapi `e.target` tetap harus dibuktikan dengan `instanceof`.',
        'Periksa semua elemen sekali saat halaman dimuat, supaya kesalahan HTML terlihat seketika.',
      ),
      references(
        {
          label: 'DOM Manipulation',
          href: 'https://www.typescriptlang.org/docs/handbook/dom-manipulation.html',
          source: 'TypeScript',
          note: 'Tipe Element, HTMLElement, dan querySelector di TypeScript.',
        },
        {
          label: 'Document: querySelector() method',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector',
          source: 'MDN',
          note: 'Kenapa hasilnya null saat tidak ada elemen yang cocok.',
        },
        {
          label: 'SubmitEvent: submitter property',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/SubmitEvent/submitter',
          source: 'MDN',
          note: 'Field event submit yang dikenali TypeScript dari nama event-nya.',
        },
        {
          label: 'Event: target property',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/Event/target',
          source: 'MDN',
          note: 'Asal event, yang di TypeScript bertipe EventTarget atau null.',
        },
      ),
    ],
  ),
  written(
    'dari-typescript-ke-browser',
    'Dari TypeScript ke Browser',
    29,
    'Kenapa browser tidak bisa menjalankan file .ts, cara membuat file .js dengan konfigurasi build tersendiri, cara source map menunjuk baris aslimu, dan kenapa halaman bisa diam-diam memakai kode lama.',
    [
      p(
        'Sejak bab 6, Node menjalankan file `.ts` secara langsung. Wajar kalau kamu mencoba hal yang sama di halaman web, yaitu menulis `<script type="module" src="src/sapa.ts">`. Halamannya kosong. Kamu lalu mencoba menulis TypeScript langsung di dalam tag `<script>`, dan halamannya tetap kosong, kali ini dengan pesan error yang tidak menyebut TypeScript sama sekali.',
      ),
      p(
        'Browser tidak punya type stripping seperti Node. Ia hanya menjalankan JavaScript. Karena itu, untuk halaman web, TypeScript harus diubah menjadi file `.js` lebih dulu, dan langkah itu disebut build. Sub-bab ini memperlihatkan kegagalan saat langkah itu dilewati, cara membuat konfigurasi build tersendiri, cara membuat lokasi error kembali menunjuk file `.ts` seperti dijanjikan sub-bab 8.5, dan kesalahan yang membuat halaman diam-diam menjalankan kode yang bukan versi terbarumu.',
      ),
      p(
        'Ingat analogi naskah drama di sub-bab 6.2. Node adalah pemain yang membuang sendiri catatan sutradara di pinggir halaman, lalu memainkan dialognya. Browser adalah pemain yang menolak naskah selama masih ada catatannya. Jadi seseorang harus menyalin naskah itu tanpa catatan sebelum diserahkan, dan build adalah penyalinan itu. Batas analoginya, salinan naskah tidak ikut berubah saat naskah asli direvisi. Kalau lupa menyalin ulang, pemain memainkan versi lama, dan studi kasus sub-bab ini memperlihatkan persis kejadian itu.',
      ),

      terms(
        {
          term: 'build',
          meaning:
            'Langkah mengubah kode sumber menjadi file yang siap dijalankan, dibaca "bild". Untuk TypeScript di browser, build berarti `tsc` membuang semua tipe dan menulis hasilnya sebagai file `.js` di folder `dist`. Di Node yang menjalankan `.ts` langsung, langkah ini tidak diperlukan.',
        },
        {
          term: 'extends di tsconfig',
          meaning:
            'Bagian `tsconfig.json` yang mewarisi seluruh pengaturan dari file konfigurasi lain, dibaca "eksten". `tsconfig.build.json` di sub-bab ini memakai `"extends": "./tsconfig.json"`, lalu hanya menulis opsi yang berbeda. Dengan begitu, aturan pemeriksaan cukup ditulis di satu tempat.',
        },
        {
          term: 'source map',
          meaning:
            'File berakhiran `.map` yang mencatat baris dan kolom mana di file `.js` berasal dari baris dan kolom mana di file `.ts`, dibaca "sors mep". DevTools browser memakainya untuk menunjuk file TypeScript aslimu saat terjadi error, sehingga lokasi seperti `paksa.js:7` di sub-bab 8.5 bisa diterjemahkan ke file sumbernya.',
        },
        {
          term: 'target',
          meaning:
            'Opsi yang menentukan versi JavaScript yang boleh dipakai di file hasil build, dibaca "target". Dengan `esnext`, sintaks terbaru dibiarkan apa adanya. Dengan versi yang lebih tua, misalnya `es2017`, `tsc` menulis ulang sintaks yang belum dikenal browser lama, seperti `??`.',
        },
        {
          term: 'MIME type',
          meaning:
            'Label jenis isi yang dikirim server bersama sebuah file, dibaca "maim taip". Contohnya `text/javascript` untuk file JavaScript. Browser hanya mau menjalankan modul yang labelnya jenis JavaScript. Server memilih label dari akhiran file, dan akhiran `.ts` juga dipakai beberapa format lain di luar TypeScript.',
        },
        {
          term: 'npm script',
          meaning:
            'Perintah bernama yang ditulis di bagian `scripts` di `package.json`, lalu dijalankan dengan `npm run nama`, dibaca "en pi em skrip". Contohnya `"build": "tsc -p tsconfig.build.json"`, dijalankan dengan `npm run build`. Perintah panjang cukup ditulis sekali, dan semua orang di tim menjalankannya dengan cara yang sama.',
        },
      ),

      h2('Tiga cara yang gagal'),
      p('Ketiga halaman berikut mencoba menjalankan file kecil ini.'),
      code(
        'ts',
        `
        const nama: string = 'Rina';
        const catatan: string | null = null;

        document.body.append(\`Halo \${nama}, catatan: \${catatan ?? '(kosong)'}\`);
        `,
        { filename: 'src/sapa.ts' },
      ),
      code(
        'html',
        `
        <!doctype html>
        <html lang="id">
          <body>
            <script type="module" src="src/sapa.ts"></script>
          </body>
        </html>
        `,
        { filename: 'langsung.html' },
      ),
      code(
        'html',
        `
        <!doctype html>
        <html lang="id">
          <body>
            <script type="module">
              const nama: string = 'Rina';
              document.body.append(\`Halo \${nama}\`);
            </script>
          </body>
        </html>
        `,
        { filename: 'sebaris.html' },
      ),
      code(
        'html',
        `
        <!doctype html>
        <html lang="id">
          <body>
            <script src="dist/sapa.js"></script>
          </body>
        </html>
        `,
        { filename: 'bukan-modul.html' },
      ),
      code(
        'text',
        `
        === langsung.html
        [javascript] Failed to load module script: Expected a JavaScript-or-Wasm module script but the server responded with a MIME type of "text/vnd.trolltech.linguist". Strict MIME type checking is enforced for module scripts per HTML spec.
        isi halaman: ""
        === sebaris.html
        Uncaught SyntaxError: Missing initializer in const declaration
        isi halaman: ""
        === bukan-modul.html
        Uncaught SyntaxError: Unexpected token 'export'
        isi halaman: ""
        `,
        {
          caption:
            'Isi Console Chromium 153, dengan halaman disajikan server latihan `python3 -m http.server`. Baris `isi halaman` ditambahkan skrip penguji.',
        },
      ),
      p(
        'Halaman pertama bahkan tidak sempat menjalankan apa pun. Server latihan memberi file `.ts` label `text/vnd.trolltech.linguist`, yaitu jenis untuk file terjemahan aplikasi Qt yang kebetulan juga berakhiran `.ts`. Server lain bisa memberi label berbeda. nginx misalnya memberinya `video/mp2t`, jenis untuk potongan siaran video, karena format itu juga berakhiran `.ts`. Apa pun labelnya, bukan JavaScript, sehingga browser menolaknya.',
      ),
      p(
        'Halaman kedua dibaca browser sebagai JavaScript. Begitu sampai di `const nama: string`, browser bingung dengan titik dua, karena di JavaScript `const` harus langsung diikuti tanda sama dengan dan nilainya. Pesannya menyebut `const` tanpa nilai awal, bukan menyebut TypeScript, sehingga sulit dikenali kalau tidak tahu penyebabnya.',
      ),
      p(
        'Halaman ketiga memuat file hasil build, tetapi tanpa `type="module"`. File hasil build di folder kerjamu selalu diakhiri `export {};`, karena setiap file diperlakukan sebagai modul berkat `moduleDetection: force` yang terlihat di `--showConfig` sub-bab 8.1. Script biasa tidak boleh memakai `export`, sehingga browser berhenti di baris itu.',
      ),

      h2('Konfigurasi build tersendiri'),
      p(
        '`tsconfig.json` milikmu memakai `noEmit`, karena untuk Node tidak ada file yang perlu dibuat. Untuk browser, dibutuhkan konfigurasi yang membuat file. Daripada mengubah `tsconfig.json`, buat file kedua yang mewarisinya.',
      ),
      code(
        'json',
        `
        {
          "extends": "./tsconfig.json",
          "compilerOptions": {
            "noEmit": false,
            "noEmitOnError": true,
            "rootDir": "src",
            "outDir": "dist",
            "sourceMap": true
          },
          "include": ["src"]
        }
        `,
        { filename: 'tsconfig.build.json' },
      ),
      code(
        'bash',
        `
        $ npm pkg set scripts.build="tsc -p tsconfig.build.json"
        $ npm run build

        > belajar-ts@1.0.0 build
        > tsc -p tsconfig.build.json

        $ ls dist
        sapa.js
        sapa.js.map
        `,
        {
          caption:
            'Dijalankan dengan npm 11.19.0 di Node 24. npm 12 menulis dua baris yang diawali `>` itu dengan awalan `npm notice run`.',
        },
      ),
      p(
        'Setiap opsi di `tsconfig.build.json` punya alasan. `extends` mewarisi semua aturan pemeriksaan dari `tsconfig.json`, termasuk `strict`. `noEmit: false` membatalkan larangan membuat file. `rootDir` dan `outDir` memindahkan isi `src` ke `dist`, dan TypeScript 6 mewajibkan `rootDir` seperti yang kamu lihat di sub-bab 8.2. `sourceMap` membuat file `.map`. `include` membatasi build hanya ke folder `src`, sehingga file latihan di luar folder itu tidak ikut. `noEmitOnError` dibahas sebentar lagi.',
      ),
      p(
        '`npm pkg set` menulis npm script bernama `build` ke `package.json` tanpa perlu membuka file itu. `-p` di dalam perintahnya adalah singkatan `--project`, artinya pakai file konfigurasi ini alih-alih `tsconfig.json`. Sekarang lihat isi hasilnya.',
      ),
      code(
        'bash',
        `
        $ cat dist/sapa.js
        const nama = 'Rina';
        const catatan = null;
        document.body.append(\`Halo \${nama}, catatan: \${catatan ?? '(kosong)'}\`);
        export {};
        //${'#'} sourceMappingURL=sapa.js.map
        $ cat dist/sapa.js.map
        {"version":3,"file":"sapa.js","sourceRoot":"","sources":["../src/sapa.ts"],"names":[],"mappings":"AAAA,MAAM,IAAI,GAAW,MAAM,CAAC;AAC5B,MAAM,OAAO,GAAkB,IAAI,CAAC;AAEpC,QAAQ,CAAC,IAAI,CAAC,MAAM,CAAC,QAAQ,IAAI,cAAc,OAAO,IAAI,UAAU,EAAE,CAAC,CAAC"}
        `,
      ),
      p(
        'File `.js` hasilnya adalah kode yang sama tanpa tipe, ditambah `export {};` dan satu baris komentar khusus di paling bawah. Komentar itu memberi tahu browser di mana source map-nya. Di dalam source map, bagian `sources` menunjuk `../src/sapa.ts`. Bagian `mappings` berisi catatan baris dan kolom yang dipadatkan, yang dibaca tool, bukan manusia. Dengan halaman yang memakai `type="module"`, hasilnya tampil seperti yang diharapkan.',
      ),
      code(
        'html',
        `
        <!doctype html>
        <html lang="id">
          <body>
            <script type="module" src="dist/sapa.js"></script>
          </body>
        </html>
        `,
        { filename: 'benar.html' },
      ),
      code(
        'text',
        `
        === benar.html
        isi halaman: "Halo Rina, catatan: (kosong)"
        `,
      ),

      h2('Source map menunjuk baris aslimu'),
      p(
        'Sub-bab 8.5 berakhir dengan error di `paksa.js:7`, yaitu lokasi di file hasil build. Untuk file sekecil `sapa.ts`, bedanya tidak terasa karena isinya hampir sama. Bedanya terasa begitu file punya deklarasi tipe, karena semua baris tipe hilang dari hasil build dan nomor barisnya bergeser.',
      ),
      code(
        'ts',
        `
        type Tugas = {
          judul: string;
          selesai: boolean;
        };

        const data = JSON.parse('null') as Tugas;
        console.log(data.judul.toUpperCase());
        `,
        { filename: 'src/baca.ts' },
      ),
      code(
        'bash',
        `
        $ npm run build

        > belajar-ts@1.0.0 build
        > tsc -p tsconfig.build.json

        $ cat dist/baca.js
        const data = JSON.parse('null');
        console.log(data.judul.toUpperCase());
        export {};
        //${'#'} sourceMappingURL=baca.js.map
        `,
      ),
      p(
        'Tujuh baris menjadi dua. Baris yang bermasalah, `console.log`, ada di baris 7 file sumber tetapi di baris 2 file hasil build. `tsc` diam, karena `as Tugas` menyuruhnya percaya seperti di sub-bab 8.5, padahal `JSON.parse` menghasilkan `null`. Error-nya baru muncul saat dijalankan. Node bisa memakai source map juga, sehingga terjemahannya bisa kamu lihat langsung di terminal.',
      ),
      code(
        'bash',
        `
        $ node dist/baca.js
        file:///home/kamu/belajar-ts/dist/baca.js:2
        console.log(data.judul.toUpperCase());
                         ^

        TypeError: Cannot read properties of null (reading 'judul')
            at file:///home/kamu/belajar-ts/dist/baca.js:2:18
            at ModuleJob.run (node:internal/modules/esm/module_job:561:25)
            at async node:internal/modules/esm/loader:647:26
            at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

        Node.js v24.21.0
        $ node --enable-source-maps dist/baca.js
        /home/kamu/belajar-ts/src/baca.ts:7
        console.log(data.judul.toUpperCase());
                         ^

        TypeError: Cannot read properties of null (reading 'judul')
            at <anonymous> (/home/kamu/belajar-ts/src/baca.ts:7:18)
            at ModuleJob.run (node:internal/modules/esm/module_job:561:25)
            at async node:internal/modules/esm/loader:647:26
            at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

        Node.js v24.21.0
        `,
      ),
      p(
        'Tanpa pilihan tambahan, Node menunjuk `dist/baca.js:2`. Dengan `--enable-source-maps`, Node membaca `baca.js.map` dan menunjuk `src/baca.ts:7`, baris yang benar-benar kamu tulis. Kolomnya, 18, tetap sama karena isi baris itu tidak berubah.',
      ),
      p(
        'DevTools di browser melakukan terjemahan yang sama. Menurut dokumentasi Chrome, selama pilihan JavaScript source maps di Settings DevTools tercentang dan server ikut menyajikan file `.map` serta file `.ts`-nya, error, log, dan breakpoint otomatis menunjuk file aslimu, dan panel Sources menampilkan file `.ts` yang kamu tulis. Browser tetap menjalankan file `.js`. Source map hanya mengubah apa yang ditunjukkan kepadamu.',
      ),

      h2('target menentukan bentuk hasilnya'),
      code(
        'bash',
        `
        $ npx tsc -p tsconfig.build.json --target es2017 --outDir dist-lama
        $ cat dist-lama/sapa.js
        const nama = 'Rina';
        const catatan = null;
        document.body.append(\`Halo \${nama}, catatan: \${catatan !== null && catatan !== void 0 ? catatan : '(kosong)'}\`);
        export {};
        //${'#'} sourceMappingURL=sapa.js.map
        `,
      ),
      p(
        "`??` baru ada di JavaScript versi 2020. Dengan `target` `es2017`, `tsc` menulis ulang `catatan ?? '(kosong)'` menjadi pemeriksaan panjang yang dikenal browser lama. `void 0` di situ hanyalah cara pendek menulis `undefined`. Untuk browser modern, `esnext` sudah tepat dan hasilnya paling mirip dengan kode yang kamu tulis. Pilih versi yang lebih tua hanya kalau aplikasimu memang harus berjalan di browser lama.",
      ),

      h2('Build tetap jalan walau ada error'),
      p(
        'Ini perilaku yang paling mengejutkan. Tanpa `noEmitOnError`, `tsc` tetap menulis file `.js` walaupun menemukan type error. Percobaan berikut memakai `tsconfig.build.json` tanpa baris `noEmitOnError`, dengan baris pertama `src/sapa.ts` diganti menjadi `const nama: string = 42;`.',
      ),
      code(
        'bash',
        `
        $ npm run build

        > belajar-ts@1.0.0 build
        > tsc -p tsconfig.build.json

        src/sapa.ts(1,7): error TS2322: Type 'number' is not assignable to type 'string'.
        $ echo $?
        2
        $ ls dist
        sapa.js
        sapa.js.map
        `,
      ),
      p(
        'Error tercetak, tetapi `dist` tetap terisi, sehingga halaman menjalankan kode yang `tsc` sendiri tahu salah. Dokumentasi resmi menyebut alasannya. Perilaku ini memudahkan kerja dalam watch mode, ketika kamu ingin melihat hasil perubahan di browser sebelum semua error selesai diperbaiki. Untuk build yang akan dipakai sungguhan, nyalakan `noEmitOnError`. Percobaan berikut memakai `tsconfig.build.json` versi lengkap di atas, dan folder `dist` dihapus dulu supaya terlihat apakah ada file baru yang dibuat.',
      ),
      code(
        'bash',
        `
        $ rm -rf dist
        $ npm run build

        > belajar-ts@1.0.0 build
        > tsc -p tsconfig.build.json

        src/sapa.ts(1,7): error TS2322: Type 'number' is not assignable to type 'string'.
        $ echo $?
        1
        $ ls dist
        ls: dist: No such file or directory
        `,
        {
          caption:
            'Dijalankan di container Node 24 berbasis Alpine. Di Ubuntu dan turunannya, pesan `ls` berbunyi `cannot access` diikuti nama foldernya.',
        },
      ),
      p(
        'Dengan `noEmitOnError`, `tsc` tidak menulis apa pun selama masih ada error. Exit code-nya juga berbeda, 1 alih-alih 2. Di TypeScript 6, angka 1 berarti pembuatan file dibatalkan karena error, sedangkan angka 2 dipakai untuk error lainnya, termasuk `npx tsc` biasa yang memang tidak membuat file. Keduanya bukan nol, sehingga tool otomatis seperti CI tetap menganggapnya gagal.',
      ),
      p(
        'Ada satu hal yang tidak dilakukan `noEmitOnError`, yaitu membersihkan `dist` yang lama. Kalau sebelumnya build berhasil, lalu kamu membuat error dan build lagi, file lama tetap di tempatnya.',
      ),
      code(
        'bash',
        `
        $ npm run build

        > belajar-ts@1.0.0 build
        > tsc -p tsconfig.build.json

        src/sapa.ts(1,7): error TS2322: Type 'number' is not assignable to type 'string'.
        $ ls dist
        sapa.js
        sapa.js.map
        $ head -1 dist/sapa.js
        const nama = 'Rina';
        `,
        {
          caption:
            'Sesudah satu build yang berhasil, baris pertama `src/sapa.ts` diganti lagi menjadi `const nama: string = 42;`.',
        },
      ),
      p(
        "`dist/sapa.js` masih berisi `'Rina'` dari build yang berhasil. Halaman tetap tampil normal, hanya saja dengan kode lama. Itu jauh lebih aman daripada mengirim kode yang salah, tetapi artinya halaman yang tampil normal belum tentu memakai kode terbarumu. Pesan error di terminal adalah satu-satunya tanda.",
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Kamu mengubah sapaan di `src/sapa.ts` dari "Halo" menjadi "Selamat datang", menyimpan, lalu memuat ulang halaman. Sapaannya tidak berubah. Kamu memuat ulang lagi, membersihkan cache browser, dan menghabiskan sepuluh menit menebak.',
      ),
      code(
        'text',
        `
        # 1. Sesudah build pertama
        isi halaman: "Halo Rina, catatan: (kosong)"
        # 2. src/sapa.ts diubah menjadi Selamat datang, belum build
        4:document.body.append(\`Selamat datang \${nama}, catatan: \${catatan ?? '(kosong)'}\`);
        isi halaman: "Halo Rina, catatan: (kosong)"
        # 3. Sesudah npm run build
        isi halaman: "Selamat datang Rina, catatan: (kosong)"
        `,
        {
          caption:
            'Isi halaman di Chromium pada tiga waktu. Baris berawalan `4:` adalah hasil `grep` yang membuktikan file sumbernya sudah berubah.',
        },
      ),
      p(
        'Browser tidak pernah membaca `src/sapa.ts`. Ia membaca `dist/sapa.js`, dan file itu tidak berubah sejak build pertama. Inilah salinan naskah yang basi dari analogi di awal. Masalahnya tidak ada hubungannya dengan cache, dan tidak ada pesan error yang bisa membantu, karena dari sudut pandang browser semuanya berjalan sempurna. Hal yang sama terjadi kalau build terakhir gagal karena type error, seperti yang kamu lihat di bagian `noEmitOnError`.',
      ),
      p(
        'Ada dua kebiasaan yang mencegahnya. Pertama, selama bekerja, jalankan build dalam watch mode dari sub-bab 6.2, yaitu `npx tsc -p tsconfig.build.json --watch`, sehingga `dist` diperbarui setiap kali file disimpan dan error langsung terlihat di terminal itu. Kedua, jangan pernah menyunting isi `dist` dengan tangan, dan jangan memasukkannya ke git, karena isinya selalu bisa dibuat ulang dari `src`. Begitu `dist` dianggap hasil, bukan sumber, pertanyaan "kenapa perubahanku tidak muncul" selalu dimulai dengan "sudahkah build berhasil dijalankan".',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Failed to load module script ... MIME type of "text/vnd.trolltech.linguist"`',
            'Halaman memuat file `.ts` langsung, dan server memberinya label bukan JavaScript',
            'Build dulu, lalu muat file `.js` dari `dist`',
          ],
          [
            '`Uncaught SyntaxError: Missing initializer in const declaration`',
            'Tulisan tipe di dalam tag `<script>`, yang dibaca browser sebagai JavaScript',
            'Pindahkan kodenya ke file `.ts` dan build',
          ],
          [
            "`Uncaught SyntaxError: Unexpected token 'export'`",
            'File hasil build dimuat tanpa `type="module"`',
            'Tambahkan `type="module"` di tag `<script>`',
          ],
          [
            'Lokasi error menunjuk file `.js` dengan nomor baris yang tidak cocok',
            'Source map tidak dibuat, tidak ikut disajikan server, atau tidak diaktifkan',
            'Nyalakan `sourceMap`, sajikan file `.map` bersama file `.js`, dan cek pilihan JavaScript source maps di DevTools',
          ],
          [
            'Perubahan di file `.ts` tidak muncul di halaman',
            'Build belum dijalankan ulang, atau build terakhir gagal, sehingga `dist` basi',
            'Jalankan `npm run build` dan baca keluarannya, atau biarkan build berjalan dengan `--watch`',
          ],
          [
            'Type error tercetak, tetapi halaman memakai kode yang salah',
            '`noEmitOnError` tidak menyala',
            'Tambahkan `"noEmitOnError": true` di konfigurasi build',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memuat file `.ts` langsung di halaman',
            'Node bisa menjalankannya',
            'Browser tidak punya type stripping dan menolak file itu',
          ],
          [
            'Mengubah `tsconfig.json` utama untuk build browser',
            'Lebih sedikit file',
            'Pemeriksaan untuk Node ikut berubah. File build tersendiri dengan `extends` menjaga keduanya terpisah',
          ],
          [
            'Menyunting file di `dist` langsung',
            'Perubahannya langsung terlihat',
            'Build berikutnya menimpanya tanpa jejak',
          ],
          [
            'Memasukkan folder `dist` ke git',
            'Supaya orang lain tidak perlu build',
            'Isinya cepat basi dan bertabrakan saat dua orang build bersamaan. Simpan `src`, buat `dist` saat dibutuhkan',
          ],
          [
            'Membiarkan `noEmitOnError` mati',
            'Itu bawaannya',
            'Kode yang salah tetap terkirim ke browser walaupun error tercetak',
          ],
          [
            'Menganggap halaman yang tampil normal berarti build berhasil',
            'Tidak ada error di Console',
            'Dengan `noEmitOnError`, build yang gagal meninggalkan `dist` lama. Halaman normal, tetapi kodenya lama',
          ],
        ],
      ),
      p(
        'Baris ketiga dan keempat berasal dari satu kesalahpahaman, yaitu menganggap `dist` sebagai bagian dari kode. Begitu kamu menganggapnya hasil cetak yang bisa dibuang kapan saja, kedua kesalahan itu tidak akan terjadi. Baris terakhir mengingatkan bahwa keluaran build di terminal tetap harus dibaca. Di kategori Deployment nanti, langkah build seperti ini dijalankan otomatis di server, dan exit code yang bukan nol menghentikan penerbitan aplikasi.',
      ),
      callout(
        'tip',
        'Dua perintah, dua tugas, versi browser',
        'Untuk kode browser, `npx tsc` tetap dipakai untuk memeriksa, dan `npm run build` untuk membuat file. Selama bekerja, biarkan `npx tsc -p tsconfig.build.json --watch` berjalan di satu terminal, supaya pemeriksaan dan pembuatan file terjadi sekaligus setiap kali kamu menyimpan.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Browser hanya menjalankan JavaScript. File `.ts` harus di-build menjadi `.js` lebih dulu.',
        'Konfigurasi build tersendiri memakai `extends` supaya aturan pemeriksaan tetap satu sumber.',
        '`rootDir`, `outDir`, dan `include` menentukan apa yang di-build dan ke mana hasilnya.',
        'Hasil build selalu berupa modul, sehingga tag `<script>` wajib memakai `type="module"`.',
        'Source map membuat DevTools, dan Node dengan `--enable-source-maps`, menunjuk baris di file `.ts` aslimu.',
        '`noEmitOnError` mencegah kode yang salah ikut ter-build, tetapi tidak menghapus `dist` lama.',
        'Browser membaca `dist`, bukan `src`. Perubahan baru terlihat setelah build berhasil dijalankan ulang.',
      ),
      references(
        {
          label: 'extends',
          href: 'https://www.typescriptlang.org/tsconfig/#extends',
          source: 'TypeScript',
          note: 'Mewarisi pengaturan dari tsconfig lain.',
        },
        {
          label: 'noEmitOnError',
          href: 'https://www.typescriptlang.org/tsconfig/#noEmitOnError',
          source: 'TypeScript',
          note: 'Menahan pembuatan file selama masih ada error, dan alasan bawaannya mati.',
        },
        {
          label: 'sourceMap',
          href: 'https://www.typescriptlang.org/tsconfig/#sourceMap',
          source: 'TypeScript',
          note: 'Membuat file .js.map di samping setiap file .js.',
        },
        {
          label: 'target',
          href: 'https://www.typescriptlang.org/tsconfig/#target',
          source: 'TypeScript',
          note: 'Versi JavaScript hasil build, dan sintaks apa yang ditulis ulang.',
        },
        {
          label: 'Debug your original code instead of deployed with source maps',
          href: 'https://developer.chrome.com/docs/devtools/javascript/source-maps',
          source: 'Chrome DevTools',
          note: 'Cara DevTools memakai source map, termasuk pilihan JavaScript source maps di Settings.',
        },
        {
          label: '--enable-source-maps',
          href: 'https://nodejs.org/api/cli.html#--enable-source-maps',
          source: 'Node.js',
          note: 'Pilihan Node untuk menerjemahkan lokasi error lewat source map.',
        },
        {
          label: 'JavaScript modules',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules',
          source: 'MDN',
          note: 'Kenapa script dengan export harus dimuat sebagai type module.',
        },
        {
          label: 'scripts',
          href: 'https://docs.npmjs.com/cli/v11/using-npm/scripts/',
          source: 'npm Docs',
          note: 'Bagian scripts di package.json dan perintah npm run.',
        },
      ),
    ],
  ),
  written(
    'migrasi-bertahap-dan-typescript-7',
    'Migrasi Bertahap dan Sekilas TypeScript 7',
    37,
    'Cara memindahkan project JavaScript ke TypeScript satu file demi satu file dengan allowJs, @ts-check, dan JSDoc, kapan memakai @ts-expect-error, dan apa yang berubah di TypeScript 7.',
    [
      p(
        'Kamu kembali ke tiga file JavaScript dari bab 1, yaitu `main.js`, `todo.js`, dan `toko-todo.js`, yang totalnya 128 baris. Kamu ingin memakai TypeScript, jadi kamu mengganti nama ketiganya menjadi `.ts` sekaligus, membetulkan impor di `main.ts` supaya menunjuk `./todo.ts`, lalu menjalankan `npx tsc`.',
      ),
      code(
        'bash',
        `
        $ npx tsc | grep -c "error TS"
        34
        $ npx tsc | head -4
        src/main.ts(3,5): error TS7034: Variable 'daftar' implicitly has type 'any[]' in some locations where its type cannot be determined.
        src/main.ts(5,17): error TS7005: Variable 'daftar' implicitly has an 'any[]' type.
        src/todo.ts(9,27): error TS7006: Parameter 'judul' implicitly has an 'any' type.
        src/todo.ts(25,24): error TS7006: Parameter 'daftar' implicitly has an 'any' type.
        `,
        {
          caption:
            'Dijalankan dengan npm 11.19.0 di Node 24, di folder dengan `tsconfig.json` dari sub-bab 6.2. `grep -c` menghitung baris yang berisi teks itu.',
        },
      ),
      p(
        'Tiga puluh empat error untuk 128 baris, dan 24 di antaranya TS7006, parameter tanpa tipe. Sub-bab 6.8 memperbaikinya dalam satu kali duduk karena project-nya kecil. Di project kantor dengan ratusan file, angkanya bisa ribuan, sementara aplikasinya tidak boleh berhenti dikembangkan selama kamu memperbaikinya.',
      ),
      p(
        'Untungnya, TypeScript bisa membaca dan memeriksa file JavaScript. Itu berarti migrasi bisa dilakukan satu file demi satu file, dan di setiap langkah aplikasinya tetap berjalan. Sub-bab ini memperlihatkan langkah-langkah itu dengan tiga file yang sama, lalu menutupnya dengan sekilas TypeScript 7, versi berikutnya yang sudah terbit.',
      ),
      p(
        'Bayangkan merenovasi rumah yang sedang kamu tinggali. Kamu tidak membongkar semua ruangan sekaligus, karena kamu tetap butuh dapur dan kamar tidur. Kamu mengerjakan satu ruangan, memakainya lagi, lalu pindah ke ruangan berikutnya. Batas analoginya ada di sini. Di rumah, ruangan yang belum direnovasi tidak terganggu oleh ruangan yang sudah selesai. Di kode, file yang sudah dimigrasikan bisa merusak file lama yang memakainya, dan langkah 4 nanti memperlihatkan kejadian itu.',
      ),

      terms(
        {
          term: 'allowJs',
          meaning:
            'Opsi `tsconfig.json` yang mengizinkan `tsc` membaca file `.js` bersama file `.ts`, dibaca "elau jei es". Tanpa opsi ini, `tsc` mengabaikan semua file JavaScript. Dengan opsi ini saja, file `.js` ikut dibaca tetapi error di dalamnya belum dilaporkan.',
        },
        {
          term: '// @ts-check',
          meaning:
            'Komentar di baris paling atas sebuah file `.js` yang meminta `tsc` memeriksa file itu dengan aturan yang sama seperti file `.ts`, dibaca "ti es cek". Hanya file yang memuat komentar ini yang diperiksa, sehingga pemeriksaan bisa dinyalakan satu file demi satu file.',
        },
        {
          term: 'checkJs',
          meaning:
            'Opsi `tsconfig.json` yang memeriksa semua file `.js` sekaligus, dibaca "cek jei es". Sama dengan menulis `// @ts-check` di setiap file. File yang belum siap bisa dikecualikan dengan komentar `// @ts-nocheck` di baris paling atasnya.',
        },
        {
          term: 'JSDoc',
          meaning:
            'Cara menulis keterangan di dalam komentar khusus yang diawali `/**`, dibaca "jei es dok". Tag seperti `@param {string} judul` dan `@returns {Tugas}` menyebut tipe parameter dan nilai kembalian. Di file yang memakai `// @ts-check`, TypeScript membaca tag itu dan memeriksanya seperti type annotation, padahal file-nya tetap JavaScript biasa yang bisa dijalankan Node dan browser.',
        },
        {
          term: '@ts-expect-error dan @ts-ignore',
          meaning:
            'Dua komentar yang membungkam error di baris tepat di bawahnya, dibaca "ti es ekspek eror" dan "ti es ignor". Bedanya, `@ts-expect-error` melapor TS2578 kalau baris di bawahnya ternyata tidak punya error, sedangkan `@ts-ignore` diam selamanya. Contohnya, `// @ts-expect-error menunggu perbaikan modul pembayaran` di atas satu baris yang belum bisa diperbaiki hari ini.',
        },
        {
          term: 'deprecated',
          meaning:
            'Status sebuah opsi yang masih berfungsi tetapi dijadwalkan dihapus di versi berikutnya, dibaca "deprikeited". TypeScript 6 menandai beberapa opsi lama sebagai deprecated, misalnya `"target": "es5"` dan `baseUrl`, dan TypeScript 7 menghapusnya. Pesan error-nya menyebut kata ini secara langsung.',
        },
      ),

      h2('Langkah 1, biarkan tsc membaca file JavaScript'),
      p(
        'Kembalikan ketiga file ke versi `.js` aslinya, lalu tambahkan satu opsi di `tsconfig.json`.',
      ),
      code(
        'json',
        `
        {
          "compilerOptions": {
            "noEmit": true,
            "target": "esnext",
            "module": "nodenext",
            "rewriteRelativeImportExtensions": true,
            "erasableSyntaxOnly": true,
            "verbatimModuleSyntax": true,
            "allowJs": true
          }
        }
        `,
        { filename: 'tsconfig.json' },
      ),
      code(
        'bash',
        `
        $ npx tsc --listFilesOnly | grep src
        /home/kamu/belajar-ts/src/todo.js
        /home/kamu/belajar-ts/src/main.js
        /home/kamu/belajar-ts/src/toko-todo.js
        $ npx tsc
        $ echo $?
        0
        `,
      ),
      p(
        '`--listFilesOnly` mencetak daftar file yang dibaca `tsc` tanpa memeriksanya. Selain ketiga file milikmu, daftarnya juga memuat file deklarasi bawaan TypeScript, jadi hasilnya disaring dengan `grep src`. Ketiga file JavaScript sudah masuk, tetapi `npx tsc` tetap diam dan exit code-nya 0. Inilah titik awal yang aman. Tidak ada yang rusak, dan sejak saat ini setiap file `.ts` baru boleh mengimpor file `.js` lama.',
      ),

      h2('Langkah 2, periksa satu file dengan @ts-check'),
      p('Tulis `// @ts-check` di baris paling atas `todo.js` saja.'),
      code(
        'bash',
        `
        $ npx tsc | grep -c "error TS"
        22
        $ npx tsc | head -3
        src/todo.js(10,27): error TS7006: Parameter 'judul' implicitly has an 'any' type.
        src/todo.js(26,24): error TS7006: Parameter 'daftar' implicitly has an 'any' type.
        src/todo.js(26,32): error TS7006: Parameter 'tugas' implicitly has an 'any' type.
        `,
      ),
      p(
        'Hanya `todo.js` yang diperiksa, dan aturannya sama ketatnya dengan file `.ts`, termasuk `strict` yang menolak parameter tanpa tipe. Bedanya, file ini tetap JavaScript, jadi kamu tidak bisa menulis `judul: string`. Tipe ditulis di komentar JSDoc. Ingat bahwa `todo.js` di bab 1 sudah punya `@typedef` untuk `Tugas`. Sub-bab 6.8 menyebut komentar itu tidak diperiksa, dan itu benar selama file-nya tidak memakai `// @ts-check`. Sekarang TypeScript membacanya, dan kamu cukup menambahkan `@param` dan `@returns` di atas setiap function.',
      ),
      code(
        'js',
        `
        // @ts-check
        /**
         * @typedef {object} Tugas
         * @property {string}  id        Identitas unik dan stabil
         * @property {string}  judul     Selalu sudah di-trim, tidak pernah kosong
         * @property {boolean} selesai
         * @property {string}  dibuatPada  ISO 8601
         */

        /**
         * @param {string} judul
         * @returns {Tugas}
         */
        export function buatTugas(judul) {
          const bersih = judul.trim();

          if (bersih.length === 0) {
            throw new Error('Judul tugas tidak boleh kosong');
          }

          return {
            id: crypto.randomUUID(),
            judul: bersih,
            selesai: false,
            dibuatPada: new Date().toISOString(),
          };
        }

        // Setiap fungsi mengembalikan array BARU — aslinya tidak pernah disentuh
        /**
         * @param {Tugas[]} daftar
         * @param {Tugas} tugas
         */
        export function tambah(daftar, tugas) {
          return [...daftar, tugas];
        }
        `,
        {
          filename: 'src/todo.js',
          caption:
            'Potongan awal. Function lain mendapat `@param` dengan pola yang sama, tanpa satu pun baris logika yang berubah.',
        },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ echo $?
        0
        $ node src/main.js | tail -2
        2
        { total: 3, selesai: 1, aktif: 2, persen: 33 }
        `,
      ),
      p(
        '`tsc` diam, dan `node` menjalankan program persis seperti di bab 1. Komentar tidak pernah dijalankan, jadi menambah JSDoc tidak bisa mengubah perilaku program. Callback seperti `(t) => t.id !== id` tidak perlu diberi tipe, karena TypeScript sudah tahu `daftar` adalah `Tugas[]`.',
      ),

      h2('Langkah 3, file pemakai ikut diperiksa'),
      p('Tambahkan `// @ts-check` di `main.js`.'),
      code(
        'bash',
        `
        $ npx tsc
        src/main.js(4,5): error TS7034: Variable 'daftar' implicitly has type 'any[]' in some locations where its type cannot be determined.
        src/main.js(6,17): error TS7005: Variable 'daftar' implicitly has an 'any[]' type.
        `,
      ),
      p(
        'Ini array kosong dari sub-bab 6.3. `let daftar = []` tidak memberi petunjuk isinya. Di file `.ts`, kamu menulis `let daftar: Tugas[] = []`. Di file `.js`, tipe `Tugas` diambil dengan tag `@import`, lalu dipasang dengan `@type`.',
      ),
      code(
        'js',
        `
        // @ts-check
        import { buatTugas, tambah, toggleSelesai, saring, ringkasan, FILTER } from './todo.js';

        /** @import { Tugas } from './todo.js' */

        /** @type {Tugas[]} */
        let daftar = [];

        daftar = tambah(daftar, buatTugas('Belajar closure'));
        daftar = tambah(daftar, buatTugas('Latihan reduce'));
        daftar = tambah(daftar, buatTugas('  Baca bab 2  '));   // spasi ikut dibersihkan

        console.log(daftar[2].judul);   // 'Baca bab 2'

        daftar = toggleSelesai(daftar, daftar[0].id);

        console.table(daftar);
        console.log(saring(daftar, FILTER.AKTIF).length);   // 2
        console.log(ringkasan(daftar));
        // { total: 3, selesai: 1, aktif: 2, persen: 33 }
        `,
        { filename: 'src/main.js' },
      ),
      p(
        '`@import` bekerja seperti `import type`. Ia hanya ada untuk pemeriksaan, sehingga tidak ikut dijalankan Node. Dengan dua komentar itu, `npx tsc` kembali diam. Sekarang coba buat kesalahan yang mudah terjadi, yaitu mengirim seluruh tugas ke `toggleSelesai` alih-alih id-nya.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/main.js(15,32): error TS2345: Argument of type 'Tugas' is not assignable to parameter of type 'string'.
        $ node src/main.js | tail -2
        3
        { total: 3, selesai: 0, aktif: 3, persen: 0 }
        `,
        {
          caption: 'Baris 15 diubah menjadi `daftar = toggleSelesai(daftar, daftar[0]);`.',
        },
      ),
      p(
        'Node tidak mengeluh sama sekali. Program berjalan sampai selesai, tetapi tidak ada tugas yang tercentang, karena tidak ada id yang sama dengan sebuah object. Tanpa `// @ts-check`, kesalahan ini baru ketahuan saat seseorang bertanya kenapa tombol centangnya tidak bekerja. Dengan `// @ts-check`, `tsc` menunjuk baris dan kolomnya, padahal file-nya masih JavaScript.',
      ),

      h2('@ts-expect-error dan @ts-ignore'),
      p(
        'Selama migrasi, kadang ada baris yang belum bisa kamu perbaiki hari ini, misalnya karena pemiliknya tim lain. TypeScript menyediakan dua komentar untuk membungkam error di baris tepat di bawahnya. Perbedaannya terlihat dalam satu percobaan.',
      ),
      code(
        'ts',
        `
        let jumlah = 0;

        // @ts-expect-error baris ini memang salah
        jumlah = 'tiga';

        // @ts-ignore
        jumlah = 'empat';

        // @ts-expect-error baris ini sebenarnya benar
        jumlah = 5;

        // @ts-ignore
        jumlah = 6;

        console.log(jumlah);
        `,
        { filename: 'arahan.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        arahan.ts(9,1): error TS2578: Unused '@ts-expect-error' directive.
        $ node arahan.ts
        6
        `,
      ),
      p(
        'Kedua komentar sama-sama membungkam error di baris 4 dan 7, yaitu teks yang dimasukkan ke variabel angka. Bedanya terlihat di baris 9 dan 12. Di atas baris yang benar, `@ts-expect-error` melapor TS2578, artinya komentar ini sudah tidak dibutuhkan dan sebaiknya dihapus. `@ts-ignore` di baris 12 diam. Kalau suatu hari baris di bawahnya diubah dan error baru muncul, `@ts-ignore` akan membungkamnya juga tanpa ada yang tahu.',
      ),
      p(
        'Karena itu, pilihan bawaannya `@ts-expect-error`, ditulis bersama alasan seperti di contoh, supaya pembaca berikutnya tahu kenapa baris itu dibiarkan. Catatan rilis TypeScript 3.9 menyebut `@ts-ignore` masih masuk akal dalam beberapa keadaan. Contohnya saat project berpindah antara dua versi TypeScript, dan sebuah baris error di satu versi tetapi tidak di versi lainnya. Untuk membungkam satu file utuh yang belum siap, ada `// @ts-nocheck` di baris paling atasnya.',
      ),

      h2('Langkah 4, ganti nama satu file'),
      p(
        'Setelah `todo.js` bersih dengan JSDoc, langkah berikutnya mengganti namanya menjadi `todo.ts` dan menulis tipenya sebagai TypeScript. Isinya adalah `todo.ts` yang kamu tulis di sub-bab 6.8. Hapus `todo.js`, letakkan `todo.ts` di tempatnya, lalu periksa.',
      ),
      code(
        'bash',
        `
        $ rm src/todo.js
        $ npx tsc
        src/main.js(2,63): error TS2724: '"./todo.js"' has no exported member named 'FILTER'. Did you mean 'Filter'?
        $ node src/main.js 2>&1 | grep Error
        Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/home/kamu/belajar-ts/src/todo.js' imported from /home/kamu/belajar-ts/src/main.js
        `,
        {
          caption:
            '`2>&1` meneruskan pesan error ke `grep`, sehingga hanya baris berisi `Error` yang tercetak.',
        },
      ),
      p(
        'Ada dua masalah, dan masing-masing hanya terlihat oleh satu tool. `tsc` tidak keberatan dengan `./todo.js`, karena saat memeriksa ia mencari pasangan `.ts` dari nama itu dan menemukan `todo.ts`. Yang ia temukan adalah bagian analogi yang tadi disebut batasnya. Di sub-bab 6.8, object `FILTER` dihapus dan diganti literal union `Filter`, sehingga `main.js` yang masih memakai `FILTER` ikut rusak. Tanpa `// @ts-check` di `main.js`, kerusakan ini baru terlihat saat program dijalankan.',
      ),
      p(
        "Node tidak mencari pasangan apa pun. Ia mencari file `todo.js`, dan file itu sudah tidak ada. Jadi setelah mengganti nama, ubah impornya ke `./todo.ts`, termasuk di dalam tag `@import`, dan ganti `FILTER.AKTIF` dengan `'aktif'`.",
      ),
      code(
        'js',
        `
        // @ts-check
        import { buatTugas, tambah, toggleSelesai, saring, ringkasan } from './todo.ts';

        /** @import { Tugas } from './todo.ts' */

        /** @type {Tugas[]} */
        let daftar = [];

        daftar = tambah(daftar, buatTugas('Belajar closure'));
        daftar = tambah(daftar, buatTugas('Latihan reduce'));
        daftar = tambah(daftar, buatTugas('  Baca bab 2  '));   // spasi ikut dibersihkan

        console.log(daftar[2].judul);   // 'Baca bab 2'

        daftar = toggleSelesai(daftar, daftar[0].id);

        console.table(daftar);
        console.log(saring(daftar, 'aktif').length);   // 2
        console.log(ringkasan(daftar));
        // { total: 3, selesai: 1, aktif: 2, persen: 33 }
        `,
        { filename: 'src/main.js' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ echo $?
        0
        $ node src/main.js | tail -2
        2
        { total: 3, selesai: 1, aktif: 2, persen: 33 }
        `,
      ),
      p(
        "Sekarang project-nya campuran. `todo.ts` sudah TypeScript, `main.js` masih JavaScript tetapi diperiksa, dan `toko-todo.js` belum disentuh. File JavaScript boleh mengimpor file `.ts`, baik bagi `tsc` maupun bagi Node, dan `'aktif'` di `main.js` ikut diperiksa terhadap literal union `Filter`.",
      ),

      h2('checkJs untuk semua file sekaligus'),
      p(
        '`toko-todo.js` tidak diperiksa sama sekali, sehingga `npx tsc` diam walaupun file itu menyimpan bug lama dari bab 1 yang ditemukan di sub-bab 6.8. Kalau sebagian besar file sudah memakai `// @ts-check`, lebih mudah membalik caranya. Tambahkan `"checkJs": true` di bawah `"allowJs": true`, sehingga semua file JavaScript diperiksa.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/toko-todo.js(1,26): error TS7006: Parameter 'awal' implicitly has an 'any[]' type.
        src/toko-todo.js(3,9): error TS7034: Variable 'riwayat' implicitly has type 'any[]' in some locations where its type cannot be determined.
        src/toko-todo.js(9,30): error TS7005: Variable 'riwayat' implicitly has an 'any[]' type.
        src/toko-todo.js(15,12): error TS7006: Parameter 'judul' implicitly has an 'any' type.
        src/toko-todo.js(20,17): error TS7006: Parameter 'selesai' implicitly has an 'any' type.
        src/toko-todo.js(31,40): error TS7005: Variable 'riwayat' implicitly has an 'any[]' type.
        `,
      ),
      p(
        'File yang belum siap dikecualikan dengan `// @ts-nocheck` di baris paling atasnya, dan `npx tsc` kembali diam. Jadi ada dua arah yang sama sahnya. Mulai dari `allowJs` dan nyalakan `// @ts-check` per file, cocok untuk project yang sebagian besar belum siap. Atau nyalakan `checkJs` dan matikan per file dengan `// @ts-nocheck`, cocok kalau tinggal sedikit file yang tersisa. Migrasi selesai ketika tidak ada lagi file `.js` di `src`. Saat itu, hapus `allowJs` dan `checkJs`, supaya file JavaScript baru tidak diam-diam masuk lagi.',
      ),

      h2('Sekilas TypeScript 7'),
      code(
        'bash',
        `
        $ npm view typescript version
        7.0.2
        $ npx tsc -v
        Version 6.0.3
        `,
      ),
      p(
        '`npm view` membaca versi terbaru di npm registry, dan jawabannya 7.0.2. TypeScript 7 sudah terbit. Folder latihanmu tetap memakai 6.0.3 karena di sub-bab 6.2 kamu memasangnya dengan `--save-exact`. Seandainya kamu menulis `npm install --save-dev typescript` tanpa nomor versi hari ini, yang terpasang adalah versi 7.',
      ),
      p(
        'Catatan rilis TypeScript 6.0 menyebut versi 6 sebagai versi transisi yang menyiapkan pemakainya untuk TypeScript 7, yaitu native port dari compiler TypeScript. Native port berarti compiler-nya ditulis ulang sebagai program yang dijalankan langsung oleh sistem operasi, bukan sebagai kode JavaScript yang dijalankan Node. Paket `typescript` versi 7.0.2 memasang satu paket tambahan khusus untuk sistem operasimu, misalnya `@typescript/typescript-linux-x64`, yang berisi program `tsc` hasil build bahasa Go. Perintah `npx tsc` hanya meneruskan pekerjaannya ke program itu. Kamu bisa mencobanya tanpa mengubah `package.json`.',
      ),
      code(
        'bash',
        `
        $ npx -p typescript@7.0.2 tsc -v
        npm warn exec The following package was not found and will be installed: typescript@7.0.2
        Version 7.0.2
        $ npx -p typescript@7.0.2 tsc
        $ echo $?
        0
        `,
      ),
      p(
        '`-p` di sini adalah singkatan `--package`, yang menyuruh `npx` memakai paket versi itu dari cache-nya, bukan versi di `node_modules`. Baris `npm warn exec` hanya muncul saat paketnya pertama kali diunduh. Project migrasi tadi lolos tanpa perubahan, karena `tsconfig.json` rekomendasi Node yang kamu pakai sejak sub-bab 6.2 tidak memakai satu pun opsi yang dihapus. Kode TypeScript dan JavaScript-nya tidak perlu diubah sama sekali, dan kesalahan yang sama ditemukan dengan pesan yang sama.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/main.js(15,32): error TS2345: Argument of type 'Tugas' is not assignable to parameter of type 'string'.
        $ echo $?
        2
        $ npx -p typescript@7.0.2 tsc
        src/main.js(15,32): error TS2345: Argument of type 'Tugas' is not assignable to parameter of type 'string'.
        $ echo $?
        1
        `,
        { caption: 'Dengan kesalahan `toggleSelesai(daftar, daftar[0])` dari langkah 3.' },
      ),
      p(
        'Perhatikan exit code-nya. Untuk error yang sama, versi 6 mengembalikan 2 dan versi 7 mengembalikan 1. Keduanya bukan nol, jadi CI tetap menganggapnya gagal, tetapi skrip yang memeriksa angka persisnya perlu disesuaikan. Bedanya juga terasa di kecepatan. Di komputer yang dipakai menulis materi ini, pemeriksaan project kecil ini butuh sekitar 1 detik dengan versi 6 dan 0,3 detik dengan versi 7. Angka di komputermu akan berbeda, dan selisihnya biasanya makin terasa di project besar.',
      ),
      code(
        'bash',
        `
        $ npm view typescript-eslint peerDependencies
        {
          eslint: '^8.57.0 || ^9.0.0 || ^10.0.0',
          typescript: '>=4.8.4 <6.1.0'
        }
        `,
      ),
      p(
        'Lalu kenapa materi ini tetap memakai 6.0.3? Tidak semua tool sudah siap. typescript-eslint, tool yang membuat ESLint memahami tipe dan yang aturan `no-floating-promises`-nya sempat disebut di bab 3, mencatat bahwa ia mendukung TypeScript dari 4.8.4 sampai sebelum 6.1.0. Versi 7 berada di luar rentang itu. Sebelum memindahkan project ke versi 7, periksa dulu apakah semua tool yang memakai TypeScript di project-mu sudah mendukungnya.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Kamu menyalin `tsconfig.json` dari sebuah tutorial lama untuk project kecil yang menyapa pengguna. Begitu `npx tsc` dijalankan, ada empat error, padahal kodenya hanya dua baris.',
      ),
      code(
        'json',
        `
        {
          "compilerOptions": {
            "target": "es5",
            "module": "commonjs",
            "moduleResolution": "node",
            "baseUrl": ".",
            "strict": true,
            "outDir": "dist"
          },
          "include": ["src"]
        }
        `,
        { filename: 'tsconfig.json' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        tsconfig.json(3,15): error TS5107: Option 'target=ES5' is deprecated and will stop functioning in TypeScript 7.0. Specify compilerOption '"ignoreDeprecations": "6.0"' to silence this error.
        tsconfig.json(5,25): error TS5107: Option 'moduleResolution=node10' is deprecated and will stop functioning in TypeScript 7.0. Specify compilerOption '"ignoreDeprecations": "6.0"' to silence this error.
          Visit https://aka.ms/ts6 for migration information.
        tsconfig.json(6,5): error TS5101: Option 'baseUrl' is deprecated and will stop functioning in TypeScript 7.0. Specify compilerOption '"ignoreDeprecations": "6.0"' to silence this error.
          Visit https://aka.ms/ts6 for migration information.
        tsconfig.json(8,5): error TS5011: The common source directory of 'tsconfig.json' is './src'. The 'rootDir' setting must be explicitly set to this or another path to adjust your output's file layout.
          Visit https://aka.ms/ts6 for migration information.
        `,
      ),
      p(
        'Tiga pesan pertama menyebut opsi yang deprecated, dan semuanya menawarkan jalan pintas, yaitu `"ignoreDeprecations": "6.0"`. Pesan keempat adalah TS5011 dari sub-bab 8.2. Jalan pintas itu memang bekerja di versi 6.',
      ),
      code(
        'json',
        `
        {
          "compilerOptions": {
            "target": "es5",
            "module": "commonjs",
            "moduleResolution": "node",
            "baseUrl": ".",
            "strict": true,
            "rootDir": "src",
            "outDir": "dist",
            "ignoreDeprecations": "6.0"
          },
          "include": ["src"]
        }
        `,
        { filename: 'tsconfig.json' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ echo $?
        0
        $ npx -p typescript@7.0.2 tsc
        tsconfig.json(3,15): error TS5108: Option 'target=ES5' has been removed. Please remove it from your configuration.
        tsconfig.json(5,25): error TS5108: Option 'moduleResolution=node10' has been removed. Please remove it from your configuration.
        tsconfig.json(6,5): error TS5102: Option 'baseUrl' has been removed. Please remove it from your configuration.
          Use '"paths": {"*": ["./*"]}' instead.
        `,
      ),
      p(
        'Versi 6 diam, tetapi versi 7 menolak ketiga opsi itu, dan `ignoreDeprecations` tidak lagi menolong, karena opsinya sudah dihapus. Jalan pintas itu hanya menunda masalah sampai project-mu pindah versi. Perbaikan yang benar adalah mengganti opsinya sesuai catatan rilis TypeScript 6.0. `target` es5 dibuat untuk browser lama seperti Internet Explorer, dan versi terendah yang kini didukung adalah es2015. `moduleResolution` node meniru cara Node versi 10 mencari modul, dan catatan rilis menyarankan `nodenext` untuk kode yang dijalankan Node. `baseUrl` tidak dibutuhkan project ini, karena tidak ada impor yang bergantung padanya.',
      ),
      code(
        'json',
        `
        {
          "compilerOptions": {
            "target": "es2017",
            "module": "nodenext",
            "strict": true,
            "rootDir": "src",
            "outDir": "dist"
          },
          "include": ["src"]
        }
        `,
        { filename: 'tsconfig.json' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ echo $?
        0
        $ cat dist/sapa.js
        const nama = 'Rina';
        console.log(\`Halo \${nama}\`);
        export {};
        $ npx -p typescript@7.0.2 tsc
        $ echo $?
        0
        $ cat dist/sapa.js
        const nama = 'Rina';
        console.log(\`Halo \${nama}\`);
        export {};
        `,
        {
          caption:
            'Folder `dist` dihapus sebelum perintah versi 7, supaya isinya pasti hasil versi itu.',
        },
      ),
      p(
        'Dengan `module` `nodenext`, `moduleResolution` tidak perlu ditulis lagi, karena nilainya mengikuti `module`. Kedua versi diam dan menghasilkan file yang sama. `export {};` muncul karena `package.json` folder ini memakai `"type": "module"`, sehingga hasilnya modul ESM seperti di sub-bab 8.6. Pelajarannya, pesan deprecated bukan gangguan untuk dibungkam, melainkan daftar pekerjaan yang harus selesai sebelum versi berikutnya.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TS7006: Parameter ... implicitly has an 'any' type` di file `.js`",
            'File memakai `// @ts-check` atau `checkJs`, dan parameternya belum diberi tipe',
            'Tambahkan `@param` di JSDoc, atau `// @ts-nocheck` kalau file-nya belum siap',
          ],
          [
            "`TS7034: Variable 'daftar' implicitly has type 'any[]'` di file `.js`",
            'Array kosong tanpa petunjuk isi',
            'Tulis `/** @type {Tugas[]} */` di atasnya, dengan `Tugas` diambil lewat `@import`',
          ],
          [
            "`TS2724: ... has no exported member named 'FILTER'`",
            'File yang sudah dimigrasikan tidak lagi mengekspor sesuatu yang dipakai file lama',
            'Sesuaikan file pemakainya, atau pertahankan ekspor lama sampai semua pemakainya pindah',
          ],
          [
            '`ERR_MODULE_NOT_FOUND` setelah mengganti nama file',
            'Impor masih menunjuk `.js`. `tsc` mencari pasangan `.ts`-nya, Node tidak',
            'Ubah impor dan tag `@import` ke nama file yang baru',
          ],
          [
            "`TS2578: Unused '@ts-expect-error' directive`",
            'Baris di bawah komentar itu sudah tidak punya error',
            'Hapus komentarnya',
          ],
          [
            '`TS5107` atau `TS5101`, `... is deprecated and will stop functioning in TypeScript 7.0`',
            'Opsi lama yang dijadwalkan dihapus',
            'Ganti opsinya sesuai catatan rilis 6.0. `ignoreDeprecations` hanya menunda',
          ],
          [
            '`TS5108` atau `TS5102`, `... has been removed`',
            'TypeScript 7 bertemu opsi yang sudah dihapus',
            'Hapus atau ganti opsinya, sama seperti perbaikan untuk TS5107',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengganti nama semua file menjadi `.ts` sekaligus',
            'Sekali kerja, langsung selesai',
            'Puluhan sampai ribuan error muncul bersamaan, dan aplikasi tidak bisa dikembangkan sampai semuanya beres',
          ],
          [
            'Menulis `@ts-ignore` setiap kali error muncul',
            'Error-nya langsung hilang',
            'Komentar itu tetap diam saat error aslinya sudah hilang, dan membungkam error baru di baris yang sama',
          ],
          [
            'Menambah `ignoreDeprecations` karena pesannya menyarankan begitu',
            'Pesan error menyebutnya secara langsung',
            'Masalahnya kembali di TypeScript 7, dan kali itu tidak bisa dibungkam',
          ],
          [
            'Membiarkan impor `./todo.js` setelah file-nya menjadi `todo.ts`',
            '`npx tsc` tidak protes soal nama file',
            'Node gagal dengan `ERR_MODULE_NOT_FOUND` saat program dijalankan',
          ],
          [
            'Lupa menghapus `allowJs` setelah migrasi selesai',
            'Tidak ada error',
            'File `.js` baru bisa masuk lagi tanpa ada yang menyadarinya',
          ],
          [
            'Memasang `typescript` tanpa nomor versi',
            'Selalu dapat versi terbaru',
            'Hari ini terpasang versi 7, yang belum didukung sebagian tool seperti typescript-eslint',
          ],
        ],
      ),
      p(
        'Baris kedua dan ketiga berasal dari kebiasaan yang sama, yaitu menganggap pesan error sebagai gangguan. Padahal pesan itu memberi tahu sesuatu yang benar tentang kode atau konfigurasimu. Membungkamnya hanya memindahkan masalah ke waktu yang lebih buruk, misalnya saat upgrade, ketika kamu juga sedang menghadapi perubahan lain.',
      ),
      callout(
        'tip',
        'Satu file, satu langkah',
        'Untuk setiap file, urutannya selalu sama. Nyalakan `// @ts-check`, lengkapi JSDoc sampai `npx tsc` diam, jalankan programnya, lalu ganti nama menjadi `.ts` dan perbarui semua impor yang menunjuknya. Jangan memulai file berikutnya sebelum `npx tsc` diam dan program berjalan.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Migrasi bertahap membuat aplikasi tetap berjalan di setiap langkah, satu file demi satu file.',
        '`allowJs` membuat `tsc` membaca file `.js`, dan `// @ts-check` menyalakan pemeriksaan per file.',
        'Di file JavaScript, tipe ditulis dengan JSDoc seperti `@param`, `@returns`, `@type`, dan `@import`.',
        '`checkJs` memeriksa semua file JavaScript, dan `// @ts-nocheck` mengecualikan satu file.',
        '`@ts-expect-error` melapor saat tidak lagi dibutuhkan. `@ts-ignore` tidak pernah melapor.',
        'Setelah mengganti nama file, perbarui impornya. `tsc` bisa diam, sementara Node gagal.',
        'TypeScript 7 sudah terbit sebagai native port. Opsi yang deprecated di versi 6 dihapus di sana.',
        'Sebelum pindah versi, periksa apakah semua tool di project-mu sudah mendukungnya.',
      ),
      references(
        {
          label: 'Migrating from JavaScript',
          href: 'https://www.typescriptlang.org/docs/handbook/migrating-from-javascript.html',
          source: 'TypeScript',
          note: 'Langkah resmi memindahkan project JavaScript ke TypeScript.',
        },
        {
          label: 'JS Projects Utilizing TypeScript',
          href: 'https://www.typescriptlang.org/docs/handbook/intro-to-js-ts.html',
          source: 'TypeScript',
          note: 'Tingkat pemeriksaan untuk file JavaScript, termasuk @ts-check dan @ts-nocheck.',
        },
        {
          label: 'JSDoc Reference',
          href: 'https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html',
          source: 'TypeScript',
          note: 'Daftar tag JSDoc yang dibaca TypeScript, termasuk @param, @type, dan @import.',
        },
        {
          label: 'allowJs',
          href: 'https://www.typescriptlang.org/tsconfig/#allowJs',
          source: 'TypeScript',
          note: 'Mengizinkan file .js dibaca bersama file .ts.',
        },
        {
          label: 'checkJs',
          href: 'https://www.typescriptlang.org/tsconfig/#checkJs',
          source: 'TypeScript',
          note: 'Memeriksa semua file .js sekaligus.',
        },
        {
          label: 'ts-ignore or ts-expect-error?',
          href: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html#ts-ignore-or-ts-expect-error',
          source: 'TypeScript',
          note: 'Kapan memilih masing-masing komentar.',
        },
        {
          label: 'Breaking Changes and Deprecations in TypeScript 6.0',
          href: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html#breaking-changes-and-deprecations-in-typescript-60',
          source: 'TypeScript',
          note: 'Opsi yang deprecated dan penggantinya, termasuk target es5, moduleResolution node, dan baseUrl.',
        },
        {
          label: 'Preparing for TypeScript 7.0',
          href: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html#preparing-for-typescript-70',
          source: 'TypeScript',
          note: 'TypeScript 6.0 sebagai versi transisi menuju native port.',
        },
        {
          label: 'Dependency Versions',
          href: 'https://typescript-eslint.io/users/dependency-versions/',
          source: 'typescript-eslint',
          note: 'Rentang versi TypeScript yang didukung typescript-eslint.',
        },
      ),
    ],
  ),
  written(
    'praktik-migrasi-todo-dan-klien',
    'Praktik: Memindahkan To-Do List dan Klien API ke TypeScript',
    44,
    'Memindahkan kode DOM To-Do List dari bab 4 ke TypeScript, menggambar keadaan klien API dari bab 7 ke halaman, lalu mem-build dan menjalankan keduanya di browser.',
    [
      p(
        'Logika To-Do List sudah menjadi TypeScript di sub-bab 6.8, dan lapisan data klien API di sub-bab 7.8. Yang tersisa adalah bagian yang menyentuh halaman, yaitu `render.js` dan `peristiwa.js` dari praktik bab 4, serta tampilan daftar pengguna yang di sub-bab 7.8 masih berupa teks di terminal. Praktik ini memindahkan semuanya ke TypeScript, menggabungkannya menjadi satu halaman, lalu menjalankannya di browser dengan build dari sub-bab 8.6.',
      ),
      p(
        'Hasil akhirnya sepuluh file kecil di folder `src`, sebuah `index.html`, dan folder `dist` hasil build. Praktik ini mengambil data dari jsonplaceholder, jadi pastikan komputermu tersambung ke internet. Seperti di sub-bab 6.8, kamu tidak menulis ulang logika bab 4. Setiap perubahan hanya menambah tipe atau bukti jenis, kecuali satu perbaikan yang ditemukan di studi kasus.',
      ),

      terms(
        {
          term: 'new () => T',
          meaning:
            'Tipe untuk sesuatu yang bisa dipakai bersama `new` dan menghasilkan nilai bertipe `T`, dibaca "nyu". Kelas seperti `HTMLInputElement` atau `HTMLFormElement` memenuhinya. Di praktik ini tipe ini dipakai supaya sebuah function bisa menerima kelas elemen sebagai argumen, lalu memakainya di kanan `instanceof`. Handbook TypeScript menyebut pola ini class type di dalam generic.',
        },
        {
          term: 'import * as',
          meaning:
            'Bentuk `import` yang mengambil seluruh isi sebuah modul sebagai satu object, dibaca "impor semua sebagai". Contohnya `import * as todo from \'./todo.ts\'`, lalu `todo.tambah(...)`. Dipakai saat nama di modul itu bertabrakan dengan nama di file-mu sendiri. Kata `as` di sini bukan type assertion, hanya pemberian nama.',
        },
        {
          term: 'HTMLTemplateElement',
          meaning:
            'Jenis elemen untuk tag `<template>`, dibaca "eitch ti em el templeit elemen". Isinya tidak tampil di halaman dan baru dipakai saat disalin lewat `content`. TypeScript hanya mengenal `content` kalau ia tahu elemennya benar-benar `HTMLTemplateElement`, bukan sekadar `HTMLElement`.',
        },
        {
          term: 'aria-busy',
          meaning:
            'Atribut yang memberi tahu teknologi bantu seperti pembaca layar bahwa sebuah area sedang dimuat, dibaca "aria bisi". Nilainya `true` selama data belum datang dan `false` sesudahnya. Kamu memakainya di praktik bab 5, dan panel pengguna di praktik ini memakainya lagi.',
        },
      ),

      h2('1. Siapkan folder'),
      p(
        'Buat folder baru bernama `todo-web`, lalu siapkan seperti di sub-bab 6.2 dengan `npm init -y`, `npm pkg set type=module`, dan `npm install --save-dev --save-exact typescript@6.0.3`. Tambahkan npm script build dari sub-bab 8.6 dengan `npm pkg set scripts.build="tsc -p tsconfig.build.json"`. Salin `tsconfig.json` dari sub-bab 6.2 dan `tsconfig.build.json` dari sub-bab 8.6 tanpa perubahan. Lalu buat folder `src` dan salin empat file yang sudah jadi, yaitu `todo.ts` dari sub-bab 6.8, serta `model.ts`, `validasi.ts`, dan `klien.ts` dari sub-bab 7.8.',
      ),
      p(
        'Halamannya menggabungkan form dan template dari praktik bab 4 dengan bagian pencarian pengguna. Script dimuat dari `dist/main.js` dengan `type="module"`, pelajaran dari sub-bab 8.6.',
      ),
      code(
        'html',
        `
        <!doctype html>
        <html lang="id">
          <head>
            <meta charset="utf-8" />
            <title>To-Do List</title>
          </head>
          <body>
            <main>
              <h1>To-Do List</h1>
              <form id="form-tugas">
                <label for="judul-baru">Tugas baru</label>
                <input id="judul-baru" name="judul" required maxlength="200" autocomplete="off" />
                <button type="submit">Tambah</button>
              </form>

              <ul id="daftar" aria-live="polite"></ul>

              <template id="tpl-tugas">
                <li class="tugas" data-tugas-id>
                  <label>
                    <input type="checkbox" data-aksi="ubah-selesai" />
                    <span class="judul"></span>
                  </label>
                  <button type="button" data-aksi="hapus">Hapus</button>
                </li>
              </template>

              <h2>Pengguna</h2>
              <form id="form-cari">
                <label for="kata">Cari nama</label>
                <input id="kata" name="kata" autocomplete="off" />
                <button type="submit">Cari</button>
              </form>
              <div id="panel-pengguna" aria-live="polite"></div>
            </main>
            <script type="module" src="dist/main.js"></script>
          </body>
        </html>
        `,
        { filename: 'index.html' },
      ),

      h2('2. render.js menjadi render.ts'),
      p('Salin `render.js` dari praktik bab 4 ke `src/render.ts` apa adanya, lalu periksa.'),
      code(
        'bash',
        `
        $ npx tsc
        src/render.ts(7,20): error TS7006: Parameter 'tugas' implicitly has an 'any' type.
        src/render.ts(8,14): error TS18047: 'tpl' is possibly 'null'.
        src/render.ts(8,18): error TS2339: Property 'content' does not exist on type 'HTMLElement'.
        src/render.ts(17,21): error TS7006: Parameter 'daftarTugas' implicitly has an 'any' type.
        src/render.ts(18,47): error TS7006: Parameter 't' implicitly has an 'any' type.
        src/render.ts(43,35): error TS18047: 'daftarEl' is possibly 'null'.
        `,
        { caption: 'Dijalankan dengan npm 11.19.0 di Node 24, di folder `todo-web`.' },
      ),
      p(
        'Hanya enam error, padahal hasil keempat `querySelector` di file ini tidak pernah diperiksa. Penyebabnya baris `const elemenTugas = new Map();`. `Map` tanpa tipe berisi `any`, sehingga `ada` yang diambil darinya juga `any`, dan sub-bab 6.7 sudah memperlihatkan bahwa `any` mematikan pemeriksaan. Jadi sedikitnya error bukan tanda kode ini hampir benar. Beri tipe pada parameter `tugas` dan `daftarTugas`, tulis `new Map<string, HTMLLIElement>()`, tambahkan `import type { Tugas }`, dan beri `export` pada `sinkronkan`.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/render.ts(10,14): error TS18047: 'tpl' is possibly 'null'.
        src/render.ts(10,18): error TS2339: Property 'content' does not exist on type 'HTMLElement'.
        src/render.ts(41,9): error TS18047: 'judulEl' is possibly 'null'.
        src/render.ts(41,46): error TS18047: 'judulEl' is possibly 'null'.
        src/render.ts(42,5): error TS2531: Object is possibly 'null'.
        src/render.ts(42,53): error TS2339: Property 'checked' does not exist on type 'Element'.
        src/render.ts(45,35): error TS18047: 'daftarEl' is possibly 'null'.
        `,
      ),
      p(
        'Begitu `any` hilang, error yang tadi tersembunyi muncul. Semuanya pelajaran sub-bab 8.5. `getElementById` mengembalikan `HTMLElement | null`, yang tidak punya `content`. `querySelector` mengembalikan `Element | null`, yang tidak punya `checked`. Daripada memeriksa satu per satu, buat satu helper yang membuktikan jenis elemen dengan `instanceof`, seperti `aman.ts` di sub-bab 8.5, tetapi bisa dipakai untuk jenis apa pun.',
      ),
      code(
        'ts',
        `
        // Membuktikan elemen ada dan jenisnya benar, alih-alih memaksanya dengan as.
        export function elemen<T extends Element>(
          selektor: string,
          jenis: new () => T,
          akar: ParentNode = document,
        ): T {
          const el = akar.querySelector(selektor);
          if (!(el instanceof jenis)) {
            throw new Error(\`Elemen \${selektor} tidak ada atau bukan \${jenis.name}\`);
          }
          return el;
        }
        `,
        { filename: 'src/elemen.ts' },
      ),
      p(
        "Ini generic dari sub-bab 7.4. Saat dipanggil `elemen('#daftar', HTMLUListElement)`, TypeScript menyimpulkan `T` sebagai `HTMLUListElement`, sehingga hasilnya bertipe itu tanpa `as`. `instanceof jenis` membuktikannya saat program berjalan, dan pesan error-nya menyebut selektor serta nama jenisnya. `akar` bawaannya `document`, tetapi bisa diisi sebuah elemen untuk mencari di dalamnya saja. `ParentNode` adalah tipe untuk apa pun yang punya `querySelector`, baik `document` maupun elemen.",
      ),
      code(
        'ts',
        `
        import type { Tugas } from './todo.ts';
        import { elemen } from './elemen.ts';

        export const daftarEl = elemen('#daftar', HTMLUListElement);
        const tpl = elemen('#tpl-tugas', HTMLTemplateElement);

        // Peta id ke elemen, supaya perubahan bisa diarahkan ke barisnya saja.
        const elemenTugas = new Map<string, HTMLLIElement>();

        function buatBaris(tugas: Tugas): HTMLLIElement {
          const li = tpl.content.firstElementChild?.cloneNode(true);
          if (!(li instanceof HTMLLIElement)) throw new Error('#tpl-tugas harus berisi satu <li>');
          li.dataset.tugasId = tugas.id;
          elemen('.judul', HTMLElement, li).textContent = tugas.judul;      // dari pengguna
          elemen('[data-aksi="ubah-selesai"]', HTMLInputElement, li).checked = tugas.selesai;
          li.classList.toggle('selesai', tugas.selesai);
          return li;
        }

        // Gambar ulang HANYA yang berubah, bukan seluruh daftar.
        export function sinkronkan(daftarTugas: Tugas[]): void {
          const idSekarang = new Set(daftarTugas.map((t) => t.id));

          // 1. Hapus baris yang tugasnya sudah tidak ada.
          for (const [id, el] of elemenTugas) {
            if (!idSekarang.has(id)) {
              el.remove();
              elemenTugas.delete(id);
            }
          }

          // 2. Tambah yang baru, perbarui yang berubah.
          const frag = document.createDocumentFragment();
          for (const tugas of daftarTugas) {
            const ada = elemenTugas.get(tugas.id);
            if (!ada) {
              const li = buatBaris(tugas);
              elemenTugas.set(tugas.id, li);
              frag.append(li);
              continue;
            }
            const judulEl = elemen('.judul', HTMLElement, ada);
            if (judulEl.textContent !== tugas.judul) judulEl.textContent = tugas.judul;
            elemen('[data-aksi="ubah-selesai"]', HTMLInputElement, ada).checked = tugas.selesai;
            ada.classList.toggle('selesai', tugas.selesai);
          }
          if (frag.childElementCount > 0) daftarEl.append(frag);
        }
        `,
        { filename: 'src/render.ts' },
      ),
      p(
        'Bandingkan dengan versi bab 4. Logika `sinkronkan` tidak berubah sama sekali. Yang berubah hanya cara mengambil elemen. `cloneNode` mengembalikan `Node`, jenis paling umum di DOM, jadi hasilnya dibuktikan sebagai `HTMLLIElement` sebelum `dataset` dipakai. Perhatikan juga dua jenis yang diminta dari `elemen`. `.judul` cukup `HTMLElement`, karena kode hanya butuh `textContent`. Kotak centang harus `HTMLInputElement`, karena kode butuh `checked`. Mintalah jenis yang benar-benar kamu butuhkan, tidak lebih. `daftarEl` diberi `export` karena `peristiwa.ts` membutuhkannya.',
      ),

      h2('3. Toko kecil dari todo.ts'),
      p(
        'Potongan `peristiwa.js` di bab 4 memakai sebuah `toko` dengan empat method, yaitu `isi`, `tambah`, `hapus`, dan `ubahSelesai`, tanpa menuliskan isinya. Di praktik ini kamu menulisnya sendiri dari function di `todo.ts`.',
      ),
      code(
        'ts',
        `
        import * as todo from './todo.ts';
        import type { Tugas } from './todo.ts';

        export type Toko = {
          isi(): Tugas[];
          tambah(judul: string): void;
          hapus(id: string): void;
          ubahSelesai(id: string, selesai: boolean): void;
        };

        export function buatToko(awal: Tugas[] = []): Toko {
          let daftar = awal;
          return {
            isi: () => daftar,
            tambah(judul) {
              daftar = todo.tambah(daftar, todo.buatTugas(judul));
            },
            hapus(id) {
              daftar = todo.hapus(daftar, id);
            },
            ubahSelesai(id, selesai) {
              daftar = daftar.map((t) => (t.id === id ? { ...t, selesai } : t));
            },
          };
        }
        `,
        { filename: 'src/toko.ts' },
      ),
      p(
        'Method `tambah` dan `hapus` bernama sama dengan function di `todo.ts`. `import * as todo` membuat perbedaannya jelas, karena `todo.tambah` selalu berarti function dari file itu. Tipe `Toko` ditulis lebih dulu, sehingga parameter method seperti `judul` dan `id` tidak perlu diberi tipe lagi. TypeScript mengambilnya dari `Toko`, sama seperti callback yang tipenya diambil dari tempat ia dipakai.',
      ),

      h2('4. peristiwa.js menjadi peristiwa.ts'),
      p('Salin `peristiwa.js` dari bab 4 ke `src/peristiwa.ts`, lalu periksa.'),
      code(
        'bash',
        `
        $ npx tsc | grep -c "error TS"
        16
        $ npx tsc | head -5
        src/peristiwa.ts(2,1): error TS2304: Cannot find name 'daftarEl'.
        src/peristiwa.ts(2,37): error TS7006: Parameter 'peristiwa' implicitly has an 'any' type.
        src/peristiwa.ts(4,19): error TS2304: Cannot find name 'daftarEl'.
        src/peristiwa.ts(10,5): error TS2304: Cannot find name 'toko'.
        src/peristiwa.ts(11,5): error TS2304: Cannot find name 'sinkronkan'.
        `,
      ),
      p(
        'Sebagian besar dari enam belas error itu TS2304, nama yang tidak ditemukan. Potongan bab 4 memakai `daftarEl`, `toko`, dan `sinkronkan` dari file lain tanpa `import`. Di folder ini setiap file adalah modul, jadi semua yang dipakai harus diimpor, dan `toko` lebih baik diterima sebagai parameter. Bungkus seluruh isi file dengan `export function pasangPeristiwa(toko: Toko): void`, lalu tambahkan `import type { Toko }` dan `import { daftarEl, sinkronkan }`.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/peristiwa.ts(7,20): error TS18047: 'peristiwa.target' is possibly 'null'.
        src/peristiwa.ts(7,37): error TS2339: Property 'closest' does not exist on type 'EventTarget'.
        src/peristiwa.ts(21,19): error TS18047: 'peristiwa.target' is possibly 'null'.
        src/peristiwa.ts(21,36): error TS2339: Property 'closest' does not exist on type 'EventTarget'.
        src/peristiwa.ts(28,3): error TS2531: Object is possibly 'null'.
        src/peristiwa.ts(30,31): error TS2345: Argument of type 'EventTarget | null' is not assignable to parameter of type 'HTMLFormElement | undefined'.
          Type 'null' is not assignable to type 'HTMLFormElement | undefined'.
        src/peristiwa.ts(34,5): error TS18047: 'peristiwa.currentTarget' is possibly 'null'.
        src/peristiwa.ts(34,29): error TS2339: Property 'reset' does not exist on type 'EventTarget'.
        `,
      ),
      p(
        'Lapisan kedua sama seperti di render. Begitu `daftarEl` dikenal sebagai `HTMLUListElement`, TypeScript tahu `peristiwa` adalah `MouseEvent` atau `Event`. Sub-bab 8.5 sudah menjelaskan bahwa `target` bertipe `EventTarget | null`. `currentTarget` bertipe sama, dan keduanya tidak punya `closest` maupun `reset`.',
      ),
      code(
        'ts',
        `
        import type { Toko } from './toko.ts';
        import { daftarEl, sinkronkan } from './render.ts';
        import { elemen } from './elemen.ts';

        // Membaca id tugas dari baris tempat elemen ini berada.
        function idBaris(el: Element): string | undefined {
          const baris = el.closest('[data-tugas-id]');
          return baris instanceof HTMLElement ? baris.dataset.tugasId : undefined;
        }

        export function pasangPeristiwa(toko: Toko): void {
          // Satu penangan untuk seluruh baris, termasuk yang belum ada.
          daftarEl.addEventListener('click', (peristiwa) => {
            if (!(peristiwa.target instanceof Element)) return;
            const tombol = peristiwa.target.closest('[data-aksi]');
            if (!(tombol instanceof HTMLElement) || !daftarEl.contains(tombol)) return;

            const id = idBaris(tombol);
            if (!id) return;

            if (tombol.dataset.aksi === 'hapus') {
              toko.hapus(id);
              sinkronkan(toko.isi());
            }
          });

          // Centang memakai 'change', bukan 'click'.
          daftarEl.addEventListener('change', (peristiwa) => {
            if (!(peristiwa.target instanceof Element)) return;
            const kotak = peristiwa.target.closest('[data-aksi="ubah-selesai"]');
            if (!(kotak instanceof HTMLInputElement)) return;
            const id = idBaris(kotak);
            if (id) toko.ubahSelesai(id, kotak.checked);
          });

          // Formulir memakai 'submit', supaya Enter ikut bekerja.
          const form = elemen('#form-tugas', HTMLFormElement);
          form.addEventListener('submit', (peristiwa) => {
            peristiwa.preventDefault();
            const data = new FormData(form);
            const judul = String(data.get('judul') ?? '').trim();
            if (judul === '') return;
            toko.tambah(judul);
            form.reset();
            sinkronkan(toko.isi());
          });
        }
        `,
        { filename: 'src/peristiwa.ts' },
      ),
      p(
        'Tiga perubahan, semuanya bukti jenis. Setiap `target` dibuktikan sebagai `Element` sebelum `closest` dipanggil. Pola `closest(...)?.dataset` muncul dua kali di bab 4 dan tidak lolos pemeriksaan, karena `closest` mengembalikan `Element` yang tidak punya `dataset`. Keduanya diganti `idBaris`, yang membuktikan barisnya sebagai `HTMLElement` di satu tempat. Form diambil sekali dengan `elemen`, lalu variabel `form` itu dipakai alih-alih `peristiwa.currentTarget`. Isinya sama, tetapi tipenya sudah pasti `HTMLFormElement`.',
      ),

      h2('5. Panel pengguna dan main.ts'),
      p(
        'Di sub-bab 7.8, function `teks` mengubah setiap keadaan menjadi teks untuk terminal. Versi halamannya menggambar keadaan yang sama ke sebuah elemen, termasuk tombol coba lagi untuk keadaan gagal seperti di praktik bab 5.',
      ),
      code(
        'ts',
        `
        import type { Keadaan, Pengguna } from './model.ts';

        // Satu fungsi untuk semua keadaan, seperti gambar() di bab 5.
        export function gambarPengguna(wadah: HTMLElement, k: Keadaan<Pengguna>, cobaLagi: () => void): void {
          wadah.setAttribute('aria-busy', String(k.status === 'memuat'));

          switch (k.status) {
            case 'memuat':
              wadah.textContent = 'Memuat...';
              return;
            case 'gagal': {
              const pesan = document.createElement('p');
              pesan.setAttribute('role', 'alert');
              pesan.textContent = k.pesan;
              const tombol = document.createElement('button');
              tombol.type = 'button';
              tombol.textContent = 'Coba lagi';
              tombol.addEventListener('click', cobaLagi);
              wadah.replaceChildren(pesan, tombol);
              return;
            }
            case 'berhasil': {
              if (k.data.length === 0) {
                wadah.textContent = 'Tidak ada pengguna yang cocok.';
                return;
              }
              const ul = document.createElement('ul');
              for (const p of k.data) {
                const li = document.createElement('li');
                li.textContent = \`\${p.nama} (\${p.perusahaan})\`;      // dari server
                ul.append(li);
              }
              wadah.replaceChildren(ul);
              return;
            }
            default: {
              const belumDitangani: never = k;
              throw new Error(\`Keadaan belum ditangani: \${JSON.stringify(belumDitangani)}\`);
            }
          }
        }
        `,
        { filename: 'src/panel.ts' },
      ),
      p(
        'Bentuknya sama dengan `teks`, yaitu satu `switch` pada `status` dengan pengaman `never` dari sub-bab 6.7. Karena `Keadaan` adalah discriminated union dari sub-bab 7.3, `k.pesan` hanya bisa dibaca di cabang `gagal`, dan `k.data` hanya di cabang `berhasil`. Semua teks dari server masuk lewat `textContent`, tidak pernah lewat `innerHTML`, pelajaran yang sama dari bab 4. Terakhir, `main.ts` menyambungkan semuanya.',
      ),
      code(
        'ts',
        `
        import { buatToko } from './toko.ts';
        import { sinkronkan } from './render.ts';
        import { pasangPeristiwa } from './peristiwa.ts';
        import { muat } from './klien.ts';
        import { gambarPengguna } from './panel.ts';
        import { elemen } from './elemen.ts';

        const toko = buatToko();
        pasangPeristiwa(toko);
        sinkronkan(toko.isi());

        const formCari = elemen('#form-cari', HTMLFormElement);
        const kata = elemen('#kata', HTMLInputElement);
        const panel = elemen('#panel-pengguna', HTMLDivElement);

        async function cari(): Promise<void> {
          gambarPengguna(panel, { status: 'memuat' }, cari);
          gambarPengguna(panel, await muat(kata.value), cari);
        }

        formCari.addEventListener('submit', (peristiwa) => {
          peristiwa.preventDefault();
          void cari();
        });
        `,
        { filename: 'src/main.ts' },
      ),
      p(
        '`cari` menggambar keadaan memuat lebih dulu, lalu keadaan hasil `muat`. Ia juga dikirim sebagai `cobaLagi`, sehingga tombol coba lagi menjalankan pencarian yang sama. `void cari()` menandai bahwa Promise-nya sengaja tidak ditunggu, cara yang disebut bab 3 bersama aturan `no-floating-promises`. Bab 3 juga menyarankan `catch`. Di sini `catch` tidak dibutuhkan karena `muat` tidak pernah melempar error, salah satu janji di checklist praktik 7.8.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ echo $?
        0
        `,
      ),

      h2('6. Build dan jalankan di browser'),
      code(
        'bash',
        `
        $ npm run build

        > todo-web@1.0.0 build
        > tsc -p tsconfig.build.json

        $ ls dist | grep -v map
        elemen.js
        klien.js
        main.js
        model.js
        panel.js
        peristiwa.js
        render.js
        todo.js
        toko.js
        validasi.js
        $ head -6 dist/main.js
        import { buatToko } from "./toko.js";
        import { sinkronkan } from "./render.js";
        import { pasangPeristiwa } from "./peristiwa.js";
        import { muat } from "./klien.js";
        import { gambarPengguna } from "./panel.js";
        import { elemen } from "./elemen.js";
        `,
      ),
      p(
        'Sepuluh file `.ts` menjadi sepuluh file `.js`, masing-masing dengan source map yang disaring `grep -v map`. Perhatikan impor di `dist/main.js`. Di `src/main.ts` kamu menulis `./toko.ts`, tetapi hasilnya `./toko.js`. Itulah kerja `rewriteRelativeImportExtensions` yang kamu buktikan di sub-bab 8.2, yang membuat impor yang sama benar untuk Node saat memeriksa dan untuk browser setelah build. Tanda kutipnya berubah menjadi kutip ganda karena `tsc` menulis ulang baris itu dengan gayanya sendiri.',
      ),
      p(
        'Jalankan `npx serve` di folder `todo-web` seperti di bab 1, lalu buka alamat yang ia tampilkan, biasanya `http://localhost:3000`. Coba tambah tiga tugas, centang yang pertama, hapus yang kedua, lalu cari pengguna.',
      ),
      code(
        'text',
        `
        # Sesudah tiga tugas ditambahkan
        [ ] Belajar closure
        [ ] Latihan reduce
        [ ] Baca bab 2
        # Sesudah tugas pertama dicentang
        [x] Belajar closure
        [ ] Latihan reduce
        [ ] Baca bab 2
        # Sesudah tugas kedua dihapus
        [x] Belajar closure
        [ ] Baca bab 2
        isi kolom tugas baru: ""
        # Cari lean, selama menunggu
        Memuat... (aria-busy: true)
        # Cari lean, sesudah jawaban datang
        Leanne Graham (Romaguera-Crona) (aria-busy: false)
        # Cari nama yang tidak ada
        Tidak ada pengguna yang cocok. (aria-busy: false)
        # Server membalas 500
        Gagal memuat data. Coba lagi sebentar.

        Coba lagi (aria-busy: false)
        # Sesudah Coba lagi, server normal
        Leanne Graham (Romaguera-Crona) (aria-busy: false)
        console: [network] Failed to load resource: the server responded with a status of 500 (Internal Server Error)
        `,
        {
          caption:
            'Isi halaman di Chromium 153 yang disajikan `npx serve`, dibaca skrip penguji. Untuk keadaan memuat, skrip menahan jawaban server sebentar. Untuk keadaan gagal, skrip membuat server membalas 500.',
        },
      ),
      p(
        'Spasi di judul ketiga ikut dibersihkan, kolom tugas baru kosong lagi setelah menambah, dan keempat keadaan panel muncul, yaitu memuat, berhasil, kosong, dan gagal. Baris console terakhir bukan error dari kodemu. Itu laporan browser tentang balasan 500 yang memang disengaja, dan `muat` sudah mengubahnya menjadi keadaan gagal. Tidak ada satu pun type assertion `as` maupun `any` di sepuluh file ini.',
      ),

      h2('Apa yang baru saja kamu pakai'),
      table(
        ['Sub-bab', 'Dipakai di praktik ini'],
        [
          [
            '6.7 any dan never',
            '`new Map()` tanpa tipe yang menyembunyikan error, pengaman `never` di `gambarPengguna`',
          ],
          ['7.3 Discriminated union', '`Keadaan` yang digambar per `status`'],
          ['7.4 Generic', '`elemen<T>` dan `new Map<string, HTMLLIElement>()`'],
          ['8.2 Modul', '`import type`, `import * as todo`, dan setiap file sebagai modul'],
          ['8.5 TypeScript dan DOM', '`instanceof` untuk elemen, `target`, dan hasil `cloneNode`'],
          ['8.6 Build', '`tsconfig.build.json`, `npm run build`, dan `type="module"`'],
          ['8.7 Migrasi bertahap', 'Error yang muncul berlapis setiap kali satu `any` hilang'],
        ],
      ),
      checklist(
        'frontend-basic/typescript-dalam-project/praktik',
        'Checklist praktik 8.8',
        '`npx tsc` diam untuk kesepuluh file di `src`',
        '`npm run build` menghasilkan sepuluh file `.js` di `dist`, dan halaman memuat `dist/main.js` dengan `type="module"`',
        'Menambah, mencentang, dan menghapus tugas bekerja di browser, dan kolom tugas baru kosong lagi setelah menambah',
        'Panel pengguna menampilkan keempat keadaan, termasuk tombol Coba lagi saat gagal',
        'Tidak ada type assertion `as` maupun `any` di kode yang menyentuh halaman',
        'Latihan tambahan, simpan daftar tugas ke `localStorage` seperti langkah 7 praktik bab 4, lalu periksa isinya dengan type guard seperti di sub-bab 8.4 saat dibaca kembali',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Desainer timmu menambahkan CSS yang mencoret judul tugas yang sudah selesai, di dalam `<head>` halaman.',
      ),
      code(
        'html',
        `
        <style>
          .selesai .judul {
            text-decoration: line-through;
          }
        </style>
        `,
        { caption: 'Ditambahkan di dalam `<head>` pada `index.html`.' },
      ),
      p(
        'Lalu ada laporan aneh. Mencentang tugas tidak mencoret apa pun, tetapi coretannya tiba-tiba muncul saat tugas lain dihapus. `npx tsc` diam, dan Console bersih.',
      ),
      code(
        'text',
        `
        # Sesudah tugas pertama dicentang
        [x] Belajar closure, class: tugas, coret: none
        [ ] Latihan reduce, class: tugas, coret: none
        # Sesudah tugas kedua dihapus
        [x] Belajar closure, class: tugas selesai, coret: line-through
        `,
        {
          caption:
            'Dibaca dari Chromium. `coret` adalah nilai `text-decoration-line` hasil hitungan browser untuk `.judul`.',
        },
      ),
      p(
        'Kelas `selesai` hanya dipasang oleh `sinkronkan`. Penangan `change` memperbarui isi toko, tetapi tidak memanggil `sinkronkan`, sehingga kelasnya baru ikut berubah saat `sinkronkan` dipanggil oleh aksi lain, misalnya menghapus. Kotak centangnya sendiri tampak benar karena browser yang mencentangnya. Toko di praktik ini tidak memberi tahu siapa pun saat isinya berubah, jadi setiap penangan yang mengubah toko harus menggambar ulang sendiri. Perbaikannya tiga baris di penangan `change`.',
      ),
      code(
        'ts',
        `
        const id = idBaris(kotak);
        if (!id) return;
        toko.ubahSelesai(id, kotak.checked);
        sinkronkan(toko.isi());
        `,
        {
          caption:
            'Menggantikan dua baris terakhir di dalam penangan `change` di `src/peristiwa.ts`.',
        },
      ),
      code(
        'text',
        `
        # Sesudah tugas pertama dicentang
        [x] Belajar closure, class: tugas selesai, coret: line-through
        [ ] Latihan reduce, class: tugas, coret: none
        # Sesudah tugas kedua dihapus
        [x] Belajar closure, class: tugas selesai, coret: line-through
        `,
        { caption: 'Sesudah `npm run build` dan halaman dimuat ulang.' },
      ),
      p(
        'Bug ini tidak bisa ditemukan TypeScript, karena tidak ada tipe yang salah. Setiap nilai punya bentuk yang benar, hanya saja satu function tidak dipanggil pada waktunya. TypeScript membuktikan bentuk data, bukan perilaku program. Untuk perilaku, kamu tetap harus menjalankan aplikasinya dan mencoba setiap aksi, seperti yang dilakukan skrip penguji di praktik ini. Jalur QA Engineer di situs ini membahas cara menguji perilaku seperti ini dengan teratur.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TS2304: Cannot find name 'daftarEl'`",
            'Kode bab 4 memakai nama dari file lain tanpa `import`, sedangkan setiap file di sini adalah modul',
            'Impor nama itu, atau terima sebagai parameter seperti `toko`',
          ],
          [
            "`TS2339: Property 'content' does not exist on type 'HTMLElement'`",
            '`getElementById` tidak tahu elemennya sebuah `<template>`',
            "Ambil dengan `elemen('#tpl-tugas', HTMLTemplateElement)`",
          ],
          [
            "`TS2339: Property 'closest' does not exist on type 'EventTarget'`",
            '`target` bisa apa saja, bukan pasti sebuah elemen',
            'Periksa `peristiwa.target instanceof Element` lebih dulu',
          ],
          [
            "`TS2345: Argument of type 'EventTarget | null' is not assignable to parameter of type 'HTMLFormElement | undefined'`",
            '`currentTarget` dikirim ke `new FormData`',
            'Pakai variabel form yang sudah diambil dengan `elemen`',
          ],
          [
            'Sedikit error padahal kode belum diberi tipe',
            'Ada `any` yang mematikan pemeriksaan, misalnya dari `new Map()` tanpa tipe',
            'Beri tipe pada sumber `any`-nya, lalu periksa lagi',
          ],
          [
            '`Uncaught Error: Elemen [data-aksi="ubah-selesai"] tidak ada atau bukan HTMLInputElement`',
            'Template di HTML berubah, misalnya kotak centang diganti tombol. `tsc` tidak membaca HTML',
            'Sesuaikan template atau kodenya. Pesan dari `elemen` menyebut selektor dan jenis yang diharapkan',
          ],
        ],
      ),
      p(
        'Pesan terakhir di tabel itu benar-benar muncul di Console Chromium saat kotak centang di template diganti `<button>`, tepat ketika tugas pertama ditambahkan. Tanpa `elemen`, kode yang memakai `as HTMLInputElement` akan menulis `checked` ke sebuah tombol tanpa efek yang terlihat, dan kesalahannya baru disadari saat seseorang bertanya kenapa centangnya hilang.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `as HTMLInputElement` di setiap `querySelector`',
            'Error-nya hilang dan kodenya pendek',
            'Kalau HTML berubah, kode tetap berjalan dengan elemen yang salah tanpa pesan apa pun',
          ],
          [
            'Meminta jenis elemen yang terlalu spesifik, misalnya `HTMLSpanElement` untuk `.judul`',
            'Terasa lebih ketat',
            'Mengganti `<span>` menjadi `<strong>` membuat daftar tugas berhenti bekerja, padahal kode hanya butuh `textContent`',
          ],
          [
            'Menganggap sedikit error berarti hampir selesai',
            'Angkanya kecil',
            'Satu `any` bisa menyembunyikan puluhan error yang baru muncul setelah ia hilang',
          ],
          [
            'Menganggap `npx tsc` yang diam berarti aplikasi benar',
            'Tidak ada error',
            'TypeScript tidak memeriksa perilaku, seperti coretan yang terlambat di studi kasus',
          ],
          [
            'Membuka `index.html` dengan klik dua kali',
            'Cara paling cepat membuka halaman',
            'Module ditolak dari `file://`, seperti di bab 1. Sajikan dengan `npx serve`',
          ],
        ],
      ),
      p(
        'Baris pertama dan kedua adalah dua sisi dari satu pertanyaan, yaitu jenis apa yang sebenarnya dibutuhkan kode ini. Terlalu longgar lewat `as` membuat kesalahan tidak terlihat. Terlalu ketat membuat aplikasi berhenti bekerja karena perubahan yang tidak berbahaya. Kesalahan kedua itu benar-benar muncul saat praktik ini ditulis, karena versi pertama `render.ts` meminta `HTMLSpanElement`, dan Console menampilkan `Uncaught Error: Elemen .judul tidak ada atau bukan HTMLSpanElement` begitu `<span>` diganti `<strong>`.',
      ),
      callout(
        'tip',
        'Jalankan setiap aksi setelah tsc diam',
        'Setelah `npx tsc` diam dan `npm run build` berhasil, buka halamannya dan coba setiap aksi satu per satu, termasuk aksi yang jarang dipakai. TypeScript sudah menjaga bentuk datamu, jadi yang tersisa untuk dicoba adalah perilakunya.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Migrasi kode DOM dimulai dengan mengganti nama file dan membaca error-nya lapis demi lapis.',
        'Satu `any`, misalnya dari `new Map()` tanpa tipe, bisa menyembunyikan banyak error.',
        'Helper generic seperti `elemen<T>` membuktikan jenis elemen dengan `instanceof` tanpa `as`.',
        'Mintalah jenis elemen yang benar-benar dibutuhkan, tidak lebih longgar dan tidak lebih ketat.',
        'Setiap file adalah modul, jadi nama dari file lain harus diimpor atau diterima sebagai parameter.',
        '`rewriteRelativeImportExtensions` mengubah impor `.ts` menjadi `.js` saat build untuk browser.',
        'TypeScript membuktikan bentuk data, bukan perilaku. Aplikasinya tetap harus dijalankan dan dicoba.',
      ),
      references(
        {
          label: 'Using Class Types in Generics',
          href: 'https://www.typescriptlang.org/docs/handbook/2/generics.html#using-class-types-in-generics',
          source: 'TypeScript',
          note: 'Pola new () => T yang dipakai helper elemen.',
        },
        {
          label: 'DOM Manipulation',
          href: 'https://www.typescriptlang.org/docs/handbook/dom-manipulation.html',
          source: 'TypeScript',
          note: 'Tipe elemen DOM di TypeScript.',
        },
        {
          label: 'instanceof',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof',
          source: 'MDN',
          note: 'Cara instanceof memeriksa jenis sebuah object.',
        },
        {
          label: 'HTMLTemplateElement: content property',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLTemplateElement/content',
          source: 'MDN',
          note: 'Isi template yang disalin untuk setiap baris tugas.',
        },
        {
          label: 'Element: closest() method',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/Element/closest',
          source: 'MDN',
          note: 'Mencari elemen terdekat ke atas yang cocok dengan selektor.',
        },
        {
          label: 'Namespace import',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import#namespace_import',
          source: 'MDN',
          note: 'Bentuk import * as yang dipakai toko.ts.',
        },
        {
          label: 'aria-busy',
          href: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-busy',
          source: 'MDN',
          note: 'Menandai area yang sedang dimuat untuk teknologi bantu.',
        },
      ),
    ],
  ),
];
