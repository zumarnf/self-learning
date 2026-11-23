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
 * Frontend Basic — Chapter 7, modelling data with TypeScript.
 *
 * Every command output and error message below was produced by running the example with
 * TypeScript 6.0.3 and Node 26.5.0 (plans/typescript-frontend-basic/keluaran/). The running example
 * moves from the To-Do List to the REST API client with four UI states from chapter 5.
 */
export const lessons: LessonDraft[] = [
  written(
    'type-dan-interface',
    'type dan interface',
    20,
    'Dua cara memberi nama pada bentuk object, apa yang membedakan keduanya, dan cara memilih salah satunya tanpa berdebat.',
    [
      p(
        'Di bab 6 kamu selalu menulis `type Tugas = { ... }`. Lalu kamu membuka contoh di dokumentasi resmi, dan di sana bentuk yang sama ditulis `interface Tugas { ... }`. Di project temanmu, keduanya dipakai bergantian di file yang berbeda. Wajar kalau kamu bertanya, mana yang benar, dan apakah memakai yang satu berarti melakukan kesalahan.',
      ),
      p(
        'Jawaban singkatnya, untuk bentuk object keduanya hampir sama, dan TypeScript tidak peduli mana yang kamu pakai. Jawaban panjangnya ada di beberapa perbedaan kecil yang justru menimbulkan bug yang membingungkan kalau tidak dikenali. Sub-bab ini membahas perbedaan itu, lalu memberi aturan memilih yang bisa kamu pakai tanpa harus mengingat semuanya.',
      ),
      p(
        'Bayangkan dua cara menulis resep, di kartu resep atau di buku catatan. Isi resepnya sama, dan masakannya pun sama. Bedanya ada di cara menambah sesuatu. Buku catatan bisa diselipi halaman tambahan kapan saja, sedangkan kartu resep sudah selesai begitu dicetak. `interface` adalah buku catatan, dan `type` adalah kartu. Batas analoginya, selipan di buku catatan dilakukan dengan sadar, sedangkan `interface` bisa bertambah tanpa kamu sadari, dan bagian deklarasi ganda di bawah memperlihatkan caranya.',
      ),

      terms(
        {
          term: 'interface',
          meaning:
            "Cara memberi nama pada bentuk sebuah object, dibaca \"interfeis\". Ditulis `interface Tugas { id: string; judul: string }`, tanpa tanda sama dengan. Selain object, `interface` tidak bisa menamai hal lain, misalnya union seperti `'semua' | 'aktif'`. Kata ini juga dipakai untuk hal lain di dunia pemrograman, misalnya antarmuka pengguna, tetapi di TypeScript artinya hanya ini.",
        },
        {
          term: 'type alias',
          meaning:
            'Cara memberi nama pada tipe apa pun, ditulis `type Nama = ...`, yang sudah kamu pakai sejak sub-bab 6.5. Ia bisa menamai object, union, tuple, bahkan tipe dasar. Karena lebih luas, `type` adalah satu-satunya pilihan untuk union seperti `Filter` di sub-bab 6.6.',
        },
        {
          term: 'structural typing',
          meaning:
            'Cara TypeScript menilai kecocokan tipe dari bentuknya, bukan dari namanya, dibaca "strakcural taiping". Object bertipe `TugasType` boleh dimasukkan ke variabel bertipe `TugasInterface` selama field-nya sama. Inilah alasan `type` dan `interface` bisa dipakai bergantian.',
        },
        {
          term: 'extends',
          meaning:
            'Kata kunci untuk membuat `interface` baru dari `interface` lain dengan menambah field, dibaca "eksten". Contohnya `interface TugasBerTenggat extends Tugas { tenggat: string }`. Kata yang sama kamu temui di bab OOP untuk class, dan artinya mirip, yaitu "semua yang dimiliki induknya, ditambah ini".',
        },
        {
          term: 'intersection type',
          meaning:
            'Tipe yang menggabungkan beberapa tipe sekaligus, ditulis dengan tanda `&`, dibaca "intersekshen taip". `Tugas & { label: string }` berarti object yang punya semua field `Tugas` dan juga `label`. Ini cara `type` melakukan hal yang dilakukan `extends` pada `interface`.',
        },
        {
          term: 'declaration merging',
          meaning:
            'Sifat `interface` yang otomatis bergabung kalau dideklarasikan dua kali dengan nama yang sama, dibaca "deklareisyen merjing". Hasilnya satu `interface` dengan field dari keduanya. `type` tidak punya sifat ini, dan nama yang sama dua kali langsung ditolak.',
        },
      ),

      h2('Dua cara menulis bentuk yang sama'),
      code(
        'ts',
        `
        type TugasType = { id: string; judul: string; selesai: boolean };

        interface TugasInterface {
          id: string;
          judul: string;
          selesai: boolean;
        }

        const a: TugasType = { id: 'a1', judul: 'Belajar closure', selesai: false };
        const b: TugasInterface = a;
        const c: TugasType = b;

        console.log(b === a, c === a);
        `,
        { filename: 'dua-cara.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node dua-cara.ts
        true true
        `,
      ),
      p(
        'Perhatikan bentuk penulisannya. `type` memakai tanda sama dengan dan diakhiri titik koma, karena ia memberi nama pada sesuatu. `interface` langsung diikuti kurung kurawal tanpa tanda sama dengan, mirip deklarasi class. Lalu perhatikan baris 10 dan 11. Object bertipe `TugasType` dimasukkan ke `TugasInterface`, lalu sebaliknya, dan `tsc` diam. TypeScript menilai bentuk, bukan nama. Selama field dan tipenya sama, kedua nama itu menunjuk bentuk yang sama.',
      ),

      h2('Memperluas bentuk'),
      code(
        'ts',
        `
        interface Tugas {
          id: string;
          judul: string;
          selesai: boolean;
        }

        interface TugasBerTenggat extends Tugas {
          tenggat: string;
        }

        type TugasBerLabel = Tugas & { label: string };

        const t: TugasBerTenggat = { id: 'a1', judul: 'Belajar closure', selesai: false, tenggat: '2026-10-12' };
        const l: TugasBerLabel = { id: 'b2', judul: 'Latihan reduce', selesai: true, label: 'penting' };

        console.log(t.tenggat, l.label);
        `,
        { filename: 'perluas.ts' },
      ),
      code(
        'bash',
        `
        $ node perluas.ts
        2026-10-12 penting
        `,
      ),
      p(
        'Dua cara, hasil yang mirip. `extends` membuat `TugasBerTenggat` punya semua field `Tugas` ditambah `tenggat`. Tanda `&` membuat `TugasBerLabel` punya semua field `Tugas` ditambah `label`. Untuk kasus sehari-hari seperti ini, pilih yang sesuai dengan cara kamu menulis tipe induknya. Perbedaannya baru terasa ketika ada field yang bentrok, dan studi kasus di bawah membahasnya.',
      ),

      h2('Deklarasi ganda'),
      code(
        'ts',
        `
        interface Tugas {
          id: string;
          judul: string;
        }

        interface Tugas {
          selesai: boolean;
        }

        const t: Tugas = { id: 'a1', judul: 'Belajar closure' };
        console.log(t);
        `,
        { filename: 'gabung.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        gabung.ts(10,7): error TS2741: Property 'selesai' is missing in type '{ id: string; judul: string; }' but required in type 'Tugas'.
        `,
      ),
      p(
        'Dua `interface` bernama `Tugas` tidak ditolak. Keduanya bergabung menjadi satu yang punya tiga field. Error-nya baru muncul di baris 10, tempat object dibuat, karena object itu tidak punya `selesai`. Kalau kedua deklarasi ini berada di file yang berbeda dan berjauhan, kamu bisa kebingungan mencari dari mana field `selesai` itu datang.',
      ),
      code(
        'ts',
        `
        type Tugas = {
          id: string;
          judul: string;
        };

        type Tugas = {
          selesai: boolean;
        };

        export {};
        `,
        { filename: 'ganda.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        ganda.ts(1,6): error TS2300: Duplicate identifier 'Tugas'.
        ganda.ts(6,6): error TS2300: Duplicate identifier 'Tugas'.
        `,
      ),
      p(
        'Dengan `type`, nama yang sama dua kali langsung ditolak di kedua tempatnya. Sifat bergabung milik `interface` ada gunanya. Library memakainya supaya tipe bawaan, misalnya tipe `Window` di browser, bisa ditambahi field oleh kode lain. Dalam kode aplikasi sehari-hari, sifat itu lebih sering menjadi kejutan daripada fitur.',
      ),

      h2('Memilih tanpa berdebat'),
      p(
        'Dokumentasi resmi TypeScript menyebut bahwa sebagian besar waktu kamu bebas memilih sesuai selera, dan TypeScript akan memberi tahu kalau sesuatu harus ditulis dengan bentuk yang lain. Kalau ingin aturan praktis, dokumentasi itu menyarankan memakai `interface` sampai kamu butuh fitur yang hanya dimiliki `type`. Ia juga menyebut bahwa `extends` sering lebih ringan diproses compiler dibanding `&`.',
      ),
      p(
        'Materi ini memilih kebiasaan sebaliknya, yaitu `type` untuk hampir semua hal, karena satu bentuk saja yang perlu dikenal sejak bab 6, dan bab JSX dan TSX nanti juga memakainya. Kedua kebiasaan sama sahnya. Yang tidak sah adalah mencampurnya tanpa aturan dalam satu project, karena pembaca kode harus terus menebak kenapa satu tempat memakai yang satu dan tempat lain memakai yang lain.',
      ),
      table(
        ['Kebutuhan', 'type', 'interface'],
        [
          ['Bentuk object', 'Bisa', 'Bisa'],
          ["Union seperti `'semua' | 'aktif'`", 'Bisa', 'Tidak bisa'],
          ['Tuple seperti `[string, number]`', 'Bisa', 'Tidak bisa'],
          ['Memperluas bentuk lain', 'Dengan `&`', 'Dengan `extends`'],
          ['Field bentrok saat memperluas', 'Diam-diam menjadi `never`', 'Ditolak di deklarasinya'],
          ['Dideklarasikan dua kali', 'Ditolak, Duplicate identifier', 'Bergabung diam-diam'],
        ],
      ),
      callout(
        'tip',
        'Satu aturan untuk satu project',
        'Pilih satu kebiasaan, tulis di README project, dan ikuti. Kalau kamu bergabung dengan project yang sudah berjalan, ikuti kebiasaan yang sudah ada di sana, walaupun berbeda dari materi ini.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'To-Do List-mu mulai mengambil data dari server lama milik kantor. Server itu mengirim `id` sebagai angka dan menambah field `dibuatPada`. Kamu ingin membuat tipe untuk bentuk dari server dengan memakai ulang `Tugas`, lalu menulis function yang mengubahnya ke bentuk yang dipakai aplikasi.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        // Bentuk dari server lama, yang mengirim id sebagai angka.
        type TugasServer = Tugas & { id: number; dibuatPada: string };

        function dariServer(data: TugasServer): Tugas {
          return { id: String(data.id), judul: data.judul, selesai: data.selesai };
        }

        console.log(dariServer({ id: 7, judul: 'Belajar closure', selesai: false, dibuatPada: '2026-10-10' }));
        `,
        { filename: 'model-gabung.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        model-gabung.ts(10,26): error TS2322: Type 'number' is not assignable to type 'never'.
        `,
      ),
      p(
        'Pesannya membingungkan. Angka 7 tidak boleh dimasukkan ke `never`? Penjelasannya ada di baris 4. `Tugas & { id: number }` berarti object yang `id`-nya sekaligus teks dan angka. Tidak ada nilai yang bisa memenuhi keduanya, jadi TypeScript menyimpulkan tipe `id` adalah `never`, tipe tanpa nilai dari sub-bab 6.7. Baris 4 sendiri tidak dilaporkan salah. Error baru muncul di baris 10, saat ada yang mencoba membuat object dengan tipe itu, jauh dari sumber masalahnya.',
      ),
      code(
        'ts',
        `
        interface Tugas {
          id: string;
          judul: string;
          selesai: boolean;
        }

        // Bentuk dari server lama, yang mengirim id sebagai angka.
        interface TugasServer extends Tugas {
          id: number;
          dibuatPada: string;
        }

        export {};
        `,
        { filename: 'model-extends.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        model-extends.ts(8,11): error TS2430: Interface 'TugasServer' incorrectly extends interface 'Tugas'.
          Types of property 'id' are incompatible.
            Type 'number' is not assignable to type 'string'.
        `,
      ),
      p(
        'Dengan `extends`, masalah yang sama dilaporkan di baris 8, tepat di deklarasinya. Pesannya bertingkat tiga dan setiap tingkat makin spesifik. `TugasServer` salah memperluas `Tugas`, karena tipe field `id` tidak cocok, karena angka tidak boleh masuk ke teks. Inilah alasan praktis untuk memilih `extends` saat memperluas bentuk object.',
      ),
      p(
        'Tetapi pesan itu juga memberi tahu sesuatu yang lebih penting. Bentuk dari server memang bukan perluasan dari `Tugas`. Ia bentuk lain yang kebetulan mirip. Jadi perbaikan yang benar adalah menulisnya sebagai bentuk tersendiri, lalu membiarkan function `dariServer` menjadi satu-satunya tempat yang mengubah bentuk yang satu menjadi yang lain.',
      ),
      code(
        'ts',
        `
        interface Tugas {
          id: string;
          judul: string;
          selesai: boolean;
        }

        // Bentuk dari server lama ditulis apa adanya, bukan diturunkan dari Tugas.
        interface TugasServer {
          id: number;
          judul: string;
          selesai: boolean;
          dibuatPada: string;
        }

        function dariServer(data: TugasServer): Tugas {
          return { id: String(data.id), judul: data.judul, selesai: data.selesai };
        }

        console.log(dariServer({ id: 7, judul: 'Belajar closure', selesai: false, dibuatPada: '2026-10-10' }));
        `,
        { filename: 'model-benar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node model-benar.ts
        { id: '7', judul: 'Belajar closure', selesai: false }
        `,
      ),
      p(
        'Dua bentuk, satu function pengubah. Kalau server suatu hari mengubah bentuknya lagi, hanya `TugasServer` dan `dariServer` yang perlu disentuh, dan `tsc` akan menunjuk keduanya. Seluruh sisa aplikasi tetap bekerja dengan `Tugas` yang tidak berubah. Pola memisahkan bentuk dari luar dan bentuk di dalam aplikasi ini akan kamu temui lagi di bab 8.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Interface 'B' incorrectly extends interface 'A'`",
            'Field di `B` bertipe berbeda dari field bernama sama di `A`',
            'Samakan tipenya, atau tulis `B` sebagai bentuk tersendiri kalau memang bukan perluasan',
          ],
          [
            "`Type 'number' is not assignable to type 'never'` saat membuat object",
            'Dua tipe digabung dengan `&` padahal ada field yang bentrok',
            'Cari tanda `&` di tipe object itu, lalu periksa field yang tipenya berbeda',
          ],
          [
            "`Duplicate identifier 'Tugas'`",
            'Dua `type` dengan nama sama',
            'Ganti salah satu namanya, atau gabungkan isinya',
          ],
          [
            "`Property 'x' is missing` padahal x tidak pernah kamu tulis",
            'Ada `interface` lain bernama sama yang ikut bergabung',
            'Cari semua deklarasi dengan nama itu di project',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mencampur `type` dan `interface` tanpa aturan dalam satu project',
            'Keduanya sama-sama diterima',
            'Pembaca kode terus menebak kenapa bentuknya berbeda. Pilih satu kebiasaan dan tulis aturannya',
          ],
          [
            'Memakai `&` untuk mengubah tipe sebuah field',
            'Terlihat seperti menimpa field lama',
            '`&` tidak menimpa, ia menggabungkan. Field yang bentrok diam-diam menjadi `never`',
          ],
          [
            'Menulis dua `interface` bernama sama di file berbeda',
            'Tidak ada yang menolak',
            'Keduanya bergabung, dan object di tempat lain tiba-tiba dianggap kurang field',
          ],
          [
            'Mencoba menulis union dengan `interface`',
            'Semua tipe object ditulis dengan `interface`',
            '`interface` hanya untuk bentuk object. Union selalu ditulis dengan `type`',
          ],
          [
            'Menurunkan bentuk dari server dari tipe milik aplikasi',
            'Field-nya hampir sama, jadi terasa hemat',
            'Begitu ada satu field yang berbeda, keduanya saling mengunci. Tulis terpisah dan sediakan function pengubah',
          ],
        ],
      ),
      p(
        'Baris kedua yang paling membingungkan saat terjadi, karena pesan error-nya menyebut `never` di tempat yang tidak ada hubungannya dengan `never`. Begitu kamu melihat kata `never` dalam pesan tentang object biasa, curigai tanda `&` di tipe object itu.',
      ),
      callout(
        'tip',
        'Bentuk dari luar adalah bentuk tersendiri',
        'Setiap data yang datang dari server, file, atau `localStorage` layak punya tipe sendiri yang ditulis persis seperti bentuk aslinya. Ubah ke bentuk milik aplikasi di satu function saja. Kebiasaan ini membuat perubahan di luar hanya menyentuh satu tempat di dalam.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        '`type` dan `interface` sama-sama bisa menamai bentuk object, dan TypeScript menilai kecocokannya dari bentuk, bukan nama.',
        'Union dan tuple hanya bisa ditulis dengan `type`.',
        '`interface` diperluas dengan `extends`, `type` dengan `&`. Field yang bentrok dilaporkan di deklarasi kalau memakai `extends`, tetapi menjadi `never` diam-diam kalau memakai `&`.',
        'Dua `interface` bernama sama bergabung. Dua `type` bernama sama ditolak.',
        'Dokumentasi resmi menyarankan `interface` sampai fitur `type` dibutuhkan. Materi ini memakai `type`. Yang penting konsisten dalam satu project.',
      ),
      references(
        {
          label: 'Differences Between Type Aliases and Interfaces',
          href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces',
          source: 'TypeScript',
          note: 'Perbandingan resmi, termasuk anjuran memakai interface sampai fitur type dibutuhkan.',
        },
        {
          label: 'Object Types, bagian Extending Types',
          href: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#extending-types',
          source: 'TypeScript',
          note: 'Cara extends bekerja pada interface.',
        },
        {
          label: 'Object Types, bagian Intersection Types',
          href: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types',
          source: 'TypeScript',
          note: 'Cara tanda & menggabungkan tipe.',
        },
        {
          label: 'Declaration Merging',
          href: 'https://www.typescriptlang.org/docs/handbook/declaration-merging.html',
          source: 'TypeScript',
          note: 'Kenapa dua interface bernama sama bergabung.',
        },
      ),
    ],
  ),
  written(
    'opsional-readonly-dan-as-const',
    'Field Opsional, readonly, dan as const',
    20,
    'Menyatakan field yang boleh tidak ada, field yang tidak boleh diubah, dan konstanta yang tipenya tepat sama dengan nilainya.',
    [
      p(
        'To-Do List-mu punya object `PENGATURAN` yang dipakai banyak bagian, misalnya batas panjang judul. Suatu hari bagian form mengecilkan batas itu menjadi 5 untuk mencoba pesan error, lalu lupa mengembalikannya. Sejak itu, setiap judul yang lebih dari lima huruf ditolak di seluruh aplikasi, dan tidak ada satu pun error yang menunjuk ke baris yang mengubahnya.',
      ),
      p(
        "Sub-bab ini membahas tiga cara menulis aturan tentang field ke dalam tipe. Field opsional menyatakan sesuatu boleh tidak ada. `readonly` menyatakan sesuatu tidak boleh diubah. `as const` menyatakan sebuah object atau array adalah konstanta yang isinya tetap, sehingga tipenya juga tepat sama dengan isinya. Yang terakhir sekaligus menjawab dua janji dari bab 6, yaitu pengganti `enum` dan cara membuat `FILTER.AKTIF` bertipe `'aktif'`.",
      ),
      p(
        'Bayangkan papan pengumuman di kantor. Sebagian lembar ditempel di balik kaca berkunci, sehingga orang bisa membacanya tetapi tidak bisa mencoretnya. `readonly` dan `as const` adalah kaca itu. Batas analoginya penting. Kaca di TypeScript hanya ada saat kode diperiksa, dan hilang begitu program berjalan, sama seperti semua tipe lain. Untuk kaca yang tetap ada saat berjalan, JavaScript menyediakan `Object.freeze`, dan studi kasus membandingkan keduanya.',
      ),

      terms(
        {
          term: 'optional property',
          meaning:
            'Field yang boleh tidak ada pada object, ditandai tanda tanya setelah namanya, dibaca "opsyenal properti". Contohnya `catatan?: string`. Tipenya otomatis menjadi `string | undefined`, sehingga setiap pemakaian wajib menangani kemungkinan kosong, sama seperti parameter opsional di sub-bab 6.4.',
        },
        {
          term: 'readonly',
          meaning:
            'Penanda bahwa sebuah field tidak boleh diubah setelah object dibuat, dibaca "rid onli". Ditulis di depan nama field, seperti `readonly id: string`. Pada array, `readonly Tugas[]` berarti daftar yang tidak boleh ditambah, dihapus, atau diurutkan di tempat. Penanda ini hanya ada saat memeriksa.',
        },
        {
          term: 'as const',
          meaning:
            'Tulisan di belakang sebuah object atau array yang berarti "ini konstanta", dibaca "es kons". Hasilnya, setiap field menjadi `readonly`, dan setiap nilai mendapat literal type seperti `const` di sub-bab 6.3. Array menjadi tuple yang `readonly`. Berbeda dari `as Filter` di sub-bab 6.6, `as const` tidak memaksa apa pun, ia hanya membuat tebakan TypeScript lebih tepat.',
        },
        {
          term: 'widening',
          meaning:
            "Kebiasaan TypeScript melebarkan tipe sebuah nilai menjadi tipe yang lebih umum, dibaca \"waidening\". Teks `'aktif'` di dalam object biasa ditebak sebagai `string`, bukan `'aktif'`, karena field object bisa diubah nanti. Inilah penyebab error `FILTER.AKTIF` di praktik 6.8, dan `as const` mencegahnya.",
        },
        {
          term: 'Object.freeze',
          meaning:
            'Function bawaan JavaScript yang membekukan sebuah object saat program berjalan, dibaca "objek fris". Setelah dibekukan, mengubah field-nya ditolak dengan `TypeError` di dalam modul. TypeScript juga memahaminya, sehingga hasil `Object.freeze` diberi tipe `readonly`. Bekunya hanya satu lapis. Object di dalam object tidak ikut beku.',
        },
      ),

      h2('Field yang boleh tidak ada'),
      code(
        'ts',
        `
        type Tugas = {
          id: string;
          judul: string;
          selesai: boolean;
          catatan?: string;
        };

        const a: Tugas = { id: 'a1', judul: 'Belajar closure', selesai: false };
        const b: Tugas = { id: 'b2', judul: 'Latihan reduce', selesai: false, catatan: '  bab 2  ' };

        console.log(a.catatan.trim());
        console.log(b.catatan?.trim() ?? '(tanpa catatan)');
        `,
        { filename: 'opsional.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        opsional.ts(11,13): error TS18048: 'a.catatan' is possibly 'undefined'.
        `,
      ),
      p(
        'Object `a` tidak punya `catatan`, dan tetap diterima karena field itu opsional. Ini jawaban untuk sub-bab 6.5, yang menunda pertanyaan tentang field yang memang boleh tidak ada. Konsekuensinya sama dengan parameter opsional di sub-bab 6.4. Setiap kali `catatan` dibaca, TypeScript mengingatkan bahwa isinya bisa `undefined`, dan baris 11 ditolak. Baris 12 memakai `?.` dan `??` sehingga diterima.',
      ),
      p(
        'Gunakan field opsional hanya kalau ketiadaannya memang wajar. Kalau sebuah field selalu ada tetapi kamu malas mengisinya di contoh, menjadikannya opsional hanya memindahkan pekerjaan ke setiap tempat yang membacanya.',
      ),

      h2('Field yang tidak boleh diubah'),
      code(
        'ts',
        `
        type Tugas = {
          readonly id: string;
          judul: string;
          selesai: boolean;
        };

        const t: Tugas = { id: 'a1', judul: 'Belajar closure', selesai: false };
        t.judul = 'Belajar closure lagi';
        t.id = 'z9';

        const daftar: readonly Tugas[] = [t];
        daftar.push({ id: 'b2', judul: 'Latihan reduce', selesai: false });

        console.log(t, daftar.length);
        `,
        { filename: 'baca-saja.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        baca-saja.ts(9,3): error TS2540: Cannot assign to 'id' because it is a read-only property.
        baca-saja.ts(12,8): error TS2339: Property 'push' does not exist on type 'readonly Tugas[]'.
        `,
      ),
      p(
        '`id` sebuah tugas tidak seharusnya berubah, karena ia identitas, seperti pelajaran di bab 1. Menandainya `readonly` membuat baris 9 ditolak, sementara `judul` di baris 8 tetap boleh diubah. Array bertanda `readonly` bahkan tidak punya `push` sama sekali. Ini cocok dengan cara To-Do List bab 1 bekerja, yang tidak pernah mengubah daftar di tempat dan selalu membuat array baru.',
      ),
      p('Sekarang jalankan file yang sama dengan `node`.'),
      code(
        'bash',
        `
        $ node baca-saja.ts
        { id: 'z9', judul: 'Belajar closure lagi', selesai: false } 2
        `,
      ),
      p(
        '`id` berubah menjadi `z9`, dan daftarnya kini berisi dua. `readonly` adalah tulisan tipe, dan semua tulisan tipe dibuang saat program berjalan. Ia melindungimu dari kesalahan di kode yang diperiksa `tsc`, bukan dari kode yang dijalankan tanpa pemeriksaan.',
      ),

      h2('Konstanta yang tipenya tepat'),
      code(
        'ts',
        `
        const FILTER_BIASA = {
          SEMUA: 'semua',
          AKTIF: 'aktif',
          SELESAI: 'selesai',
        };

        const FILTER = {
          SEMUA: 'semua',
          AKTIF: 'aktif',
          SELESAI: 'selesai',
        } as const;

        const DAFTAR_FILTER = ['semua', 'aktif', 'selesai'] as const;

        FILTER.AKTIF = 'aktf';

        export { FILTER_BIASA, FILTER, DAFTAR_FILTER };
        `,
        { filename: 'konstanta.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc --noEmit false --declaration --emitDeclarationOnly --outDir lihat-tipe
        konstanta.ts(15,8): error TS2540: Cannot assign to 'AKTIF' because it is a read-only property.
        $ cat lihat-tipe/konstanta.d.ts
        declare const FILTER_BIASA: {
            SEMUA: string;
            AKTIF: string;
            SELESAI: string;
        };
        declare const FILTER: {
            readonly SEMUA: "semua";
            readonly AKTIF: "aktif";
            readonly SELESAI: "selesai";
        };
        declare const DAFTAR_FILTER: readonly ["semua", "aktif", "selesai"];
        export { FILTER_BIASA, FILTER, DAFTAR_FILTER };
        `,
        {
          caption:
            'Trik melihat tebakan tipe dari sub-bab 6.3. File .d.ts tetap ditulis walaupun ada error, karena tsc menulis keluaran kecuali dilarang.',
        },
      ),
      p(
        'Bandingkan dua object di file `.d.ts`. `FILTER_BIASA` mendapat tipe `string` untuk setiap field. Itulah widening yang membuat `saring(daftar, FILTER.AKTIF)` ditolak di praktik 6.8. `FILTER` dengan `as const` mendapat tipe `"aktif"` dan seterusnya, ditambah `readonly` di setiap field, sehingga baris 15 yang mencoba mengubahnya ditolak. `DAFTAR_FILTER` menjadi tuple `readonly` berisi tepat tiga teks itu. Di sub-bab 7.6 kamu akan melihat cara menurunkan tipe `Filter` langsung dari array ini, sehingga daftar nilai dan tipenya tidak perlu ditulis dua kali.',
      ),

      h2('Pengganti enum'),
      p(
        'Di sub-bab 6.2, `enum` ditolak Node karena ia membutuhkan kode baru saat berjalan. Object `as const` melakukan pekerjaan yang sama dengan JavaScript biasa, sehingga tidak ada yang perlu diubah oleh Node.',
      ),
      code(
        'ts',
        `
        const PRIORITAS = { RENDAH: 'rendah', TINGGI: 'tinggi' } as const;
        type Prioritas = 'rendah' | 'tinggi';

        function label(p: Prioritas): string {
          return p === 'tinggi' ? 'Kerjakan dulu' : 'Bisa nanti';
        }

        console.log(label(PRIORITAS.TINGGI), label('rendah'));
        `,
        { filename: 'prioritas.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node prioritas.ts
        Kerjakan dulu Bisa nanti
        `,
      ),
      p(
        "Kode bisa memakai nama yang mudah dibaca, `PRIORITAS.TINGGI`, atau teks langsungnya, `'rendah'`, dan keduanya diperiksa terhadap tipe `Prioritas`. Saat ini tipe `Prioritas` masih ditulis terpisah dari object-nya, sehingga isinya harus dijaga tetap sama dengan tangan. Sub-bab 7.6 menghapus pengulangan itu.",
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p('Ini kejadian dari pembuka sub-bab, ditulis sebagai JavaScript.'),
      code(
        'js',
        `
        const PENGATURAN = { batasJudul: 80, filterAwal: 'semua' };

        function judulSah(judul) {
          return judul.length <= PENGATURAN.batasJudul;
        }

        // Modul form mengecilkan batas untuk mencoba pesan error, lalu lupa mengembalikannya.
        PENGATURAN.batasJudul = 5;

        console.log(judulSah('Belajar closure'));
        `,
        { filename: 'pengaturan.js' },
      ),
      code(
        'bash',
        `
        $ node pengaturan.js
        false
        `,
      ),
      p(
        'Judul yang sangat wajar ditolak, dan tidak ada error yang menunjuk baris 8. Dengan TypeScript, satu tambahan di baris 1 cukup.',
      ),
      code(
        'ts',
        `
        const PENGATURAN = { batasJudul: 80, filterAwal: 'semua' } as const;

        function judulSah(judul: string): boolean {
          return judul.length <= PENGATURAN.batasJudul;
        }

        PENGATURAN.batasJudul = 5;

        console.log(judulSah('Belajar closure'));
        `,
        { filename: 'pengaturan.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        pengaturan.ts(7,12): error TS2540: Cannot assign to 'batasJudul' because it is a read-only property.
        `,
      ),
      p(
        'Baris yang mengubah pengaturan kini ditolak di tempatnya. Tetapi ingat hasil `node baca-saja.ts` tadi. Kalau ada kode yang tidak diperiksa `tsc` ikut menyentuh object ini, misalnya library JavaScript lama atau kode yang memakai `any`, `as const` tidak bisa mencegahnya. Untuk object yang benar-benar penting, tambahkan perlindungan saat berjalan dengan `Object.freeze`.',
      ),
      code(
        'ts',
        `
        const PENGATURAN = Object.freeze({ batasJudul: 80, filterAwal: 'semua' });

        function judulSah(judul: string): boolean {
          return judul.length <= PENGATURAN.batasJudul;
        }

        // Kode lama yang belum bertipe, misalnya dari library JavaScript.
        const kodeLama: any = PENGATURAN;
        kodeLama.batasJudul = 5;

        console.log(judulSah('Belajar closure'));
        `,
        { filename: 'beku.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node beku.ts
        file:///home/kamu/belajar-ts/beku.ts:9
        kodeLama.batasJudul = 5;
                            ^

        TypeError: Cannot assign to read only property 'batasJudul' of object '#<Object>'
        `,
        { caption: 'Baris stack di bawah TypeError dipotong.' },
      ),
      p(
        '`tsc` diam karena `kodeLama` bertipe `any`, sama persis dengan keadaan kode yang tidak diperiksa. Saat berjalan, object yang dibekukan menolak perubahan dengan `TypeError` yang menunjuk baris yang bersalah. Ini kebalikan yang menyenangkan dari kejadian di JavaScript tadi, dari kesalahan yang diam menjadi kesalahan yang berteriak di tempat yang tepat.',
      ),
      table(
        ['', '`as const`', '`Object.freeze`'],
        [
          ['Kapan bekerja', 'Saat `tsc` memeriksa', 'Saat program berjalan'],
          ['Melindungi dari kode bertipe `any`', 'Tidak', 'Ya'],
          ['Memberi literal type', 'Ya, sampai lapisan terdalam', 'Hanya di lapisan paling luar'],
          [
            'Object di dalam object',
            'Ikut `readonly`',
            'Tidak ikut beku, dan tipenya pun tidak `readonly`',
          ],
        ],
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`'a.catatan' is possibly 'undefined'`",
            'Field opsional dibaca seolah selalu ada',
            'Pakai `?.` dan `??`, atau periksa dengan `if`',
          ],
          [
            "`Cannot assign to 'id' because it is a read-only property`",
            'Field `readonly` atau field dari object `as const` diubah',
            'Buat object baru dengan spread, atau cabut `readonly` kalau field itu memang boleh berubah',
          ],
          [
            "`Property 'push' does not exist on type 'readonly Tugas[]'`",
            'Array `readonly` diubah di tempat',
            'Buat array baru, misalnya `[...daftar, tugasBaru]`',
          ],
          [
            "`Argument of type 'string' is not assignable to parameter of type 'Filter'` dari field object",
            'Object konstanta tanpa `as const`, sehingga field-nya melebar menjadi `string`',
            'Tambahkan `as const` di belakang object itu',
          ],
          [
            '`TypeError: Cannot assign to read only property` saat berjalan',
            'Object yang dibekukan `Object.freeze` diubah oleh kode yang tidak diperiksa',
            'Cari kode itu lewat baris yang ditunjuk. Pembekuan bekerja sesuai tujuannya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjadikan banyak field opsional supaya contoh data mudah ditulis',
            'Error field hilang langsung lenyap',
            'Setiap tempat yang membaca field itu kini wajib menangani `undefined`',
          ],
          [
            'Mengira `readonly` melindungi data saat program berjalan',
            '`tsc` menolak perubahannya',
            'Node tetap mengubahnya, karena `readonly` dibuang bersama tipe lain',
          ],
          [
            'Menyamakan `as const` dengan `as Filter`',
            'Bentuk tulisannya mirip',
            '`as const` hanya membuat tebakan lebih tepat. `as Filter` memaksa tanpa memeriksa',
          ],
          [
            'Memakai `enum` karena terbiasa dari bahasa lain',
            'Banyak contoh lama di internet memakainya',
            'Node menolaknya, dan `erasableSyntaxOnly` sudah memperingatkan. Pakai object `as const`',
          ],
          [
            'Mengira `Object.freeze` membekukan semua lapisan',
            'Namanya membekukan object',
            'Hanya lapisan paling luar. Object di dalamnya tetap bisa diubah',
          ],
        ],
      ),
      p(
        'Baris kedua dan kelima adalah pasangan yang perlu diingat bersama. `readonly` dan `as const` menjaga kode yang kamu tulis, dan biayanya nol saat berjalan. `Object.freeze` menjaga data dari kode mana pun, tetapi hanya satu lapis. Untuk konstanta yang dipakai di seluruh aplikasi, memakai keduanya sekaligus adalah kebiasaan yang murah.',
      ),
      callout(
        'tip',
        'Tandai identitas sebagai readonly',
        'Field seperti `id`, `dibuatPada`, atau nomor pesanan tidak seharusnya berubah setelah dibuat. Menandainya `readonly` sejak awal membuat setiap kode yang mencoba mengubahnya terlihat dalam satu kali `npx tsc`.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Field opsional ditulis `nama?: tipe` dan bertipe gabungan dengan `undefined`.',
        '`readonly` melarang field diubah, dan `readonly Tugas[]` melarang array diubah di tempat.',
        '`readonly` dan `as const` hanya ada saat memeriksa. Node tetap bisa mengubah datanya.',
        "`as const` membuat field `readonly` dan nilainya bertipe literal, sehingga `FILTER.AKTIF` bertipe `'aktif'`.",
        'Object `as const` adalah pengganti `enum` yang bisa dijalankan Node.',
        '`Object.freeze` melindungi saat berjalan, tetapi hanya satu lapis.',
      ),
      references(
        {
          label: 'Object Types, bagian Optional Properties dan readonly Properties',
          href: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#optional-properties',
          source: 'TypeScript',
          note: 'Field opsional dan readonly, termasuk catatan bahwa readonly tidak berlaku saat berjalan.',
        },
        {
          label: 'Object Types, bagian The ReadonlyArray Type',
          href: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#the-readonlyarray-type',
          source: 'TypeScript',
          note: 'Array yang tidak bisa diubah di tempat.',
        },
        {
          label: 'Everyday Types, bagian Literal Inference',
          href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-inference',
          source: 'TypeScript',
          note: 'Kenapa field object melebar menjadi string, dan bagaimana as const mencegahnya.',
        },
        {
          label: 'Object.freeze()',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze',
          source: 'MDN',
          note: 'Membekukan object saat program berjalan, dan batasnya yang hanya satu lapis.',
        },
      ),
    ],
  ),
  written(
    'discriminated-union',
    'Discriminated Union untuk Empat Keadaan UI',
    18,
    'Memodelkan keadaan memuat, gagal, kosong, dan berhasil sehingga kombinasi yang mustahil tidak bisa ditulis sama sekali.',
    [
      p(
        "Di praktik bab 5, daftar pengguna punya empat keadaan, yaitu memuat, gagal, kosong, dan berhasil. Bayangkan keadaan itu disimpan dalam satu object dengan tiga field, yaitu `status`, `data`, dan `pesan`. Suatu sore pencarian gagal. Kodenya mengganti `status` menjadi `'gagal'`, tetapi lupa mengisi `pesan` dan lupa mengosongkan `data`. Layar lalu menampilkan `Gagal: null` di atas daftar pengguna dari pencarian sebelumnya. Pengguna tidak tahu mana yang benar.",
      ),
      p(
        'Masalahnya bukan pada satu baris yang lupa. Masalahnya ada pada bentuk datanya, yang mengizinkan kombinasi yang mustahil terjadi. Status gagal seharusnya selalu punya pesan dan tidak pernah punya data, tetapi bentuk tiga field tadi tidak bisa menyatakan aturan itu. Sub-bab ini membahas discriminated union, cara menulis setiap keadaan sebagai bentuk tersendiri, sehingga aturan seperti itu menjadi bagian dari tipe.',
      ),
      p(
        'Bayangkan formulir di kantor pos. Ada formulir kiriman barang, formulir kiriman uang, dan formulir klaim, masing-masing dengan kotak isian yang berbeda. Di pojok kanan atas setiap formulir tercetak jenisnya, dan petugas membaca pojok itu lebih dulu untuk tahu kotak mana yang harus diperiksa. `status` adalah pojok kanan atas itu. Batas analoginya, formulir kertas masih bisa diisi sembarangan, misalnya formulir uang yang kotak barangnya ikut ditulisi. Discriminated union justru menolak isian seperti itu sebelum formulirnya sampai ke petugas.',
      ),

      terms(
        {
          term: 'discriminated union',
          meaning:
            "Union dari beberapa bentuk object yang semuanya punya satu field bersama dengan nilai literal yang berbeda-beda, dibaca \"diskriminated yunion\". Contohnya `{ status: 'memuat' } | { status: 'gagal'; pesan: string }`. Field bersama itu membuat TypeScript tahu bentuk mana yang sedang dipegang begitu nilainya diperiksa.",
        },
        {
          term: 'discriminant',
          meaning:
            'Field bersama yang membedakan setiap bentuk di discriminated union, dibaca "diskriminan". Artinya pembeda. Di sub-bab ini field-nya `status`. Nilainya harus literal type, misalnya `\'gagal\'`, bukan sekadar `string`, supaya setiap bentuk punya nilai yang unik.',
        },
        {
          term: 'variant',
          meaning:
            'Satu bentuk di dalam union, dibaca "varian". `Keadaan` di sub-bab ini punya tiga varian. Pesan error TypeScript sering menyebut varian yang ia maksud secara lengkap, misalnya `\'{ status: "gagal"; pesan: string; }\'`, sehingga kamu tahu bentuk mana yang belum terpenuhi.',
        },
        {
          term: 'impossible state',
          meaning:
            'Kombinasi data yang tidak pernah boleh terjadi, tetapi masih bisa ditulis karena bentuk datanya terlalu longgar, dibaca "imposibel steit". Contohnya status gagal yang membawa data dan pesan kosong. Prinsip yang sering dikutip berbunyi "make impossible states impossible", artinya buat keadaan mustahil benar-benar tidak bisa ditulis.',
        },
      ),

      h2('Bentuk datar yang terlalu longgar'),
      code(
        'ts',
        `
        type Pengguna = { id: number; name: string; email: string };

        type KeadaanDatar = {
          status: 'memuat' | 'gagal' | 'berhasil';
          data: Pengguna[];
          pesan: string | null;
        };

        const aneh: KeadaanDatar = {
          status: 'gagal',
          data: [{ id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz' }],
          pesan: null,
        };

        console.log(aneh.status, aneh.data.length, aneh.pesan);
        `,
        { filename: 'datar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node datar.ts
        gagal 1 null
        `,
      ),
      p(
        '`tsc` diam. Tipe ini sudah memakai literal union untuk `status`, sehingga salah ketik nama status tertangkap. Tetapi ia tidak bisa menyatakan hubungan antar field. Setiap field berdiri sendiri, jadi status gagal dengan satu pengguna dan pesan `null` adalah object yang sah. Bentuk `Pengguna` di sini mengikuti data dari jsonplaceholder yang kamu pakai di bab 5.',
      ),

      h2('Setiap keadaan punya bentuknya sendiri'),
      code(
        'ts',
        `
        type Pengguna = { id: number; name: string; email: string };

        type Keadaan =
          | { status: 'memuat' }
          | { status: 'gagal'; pesan: string }
          | { status: 'berhasil'; data: Pengguna[] };

        const a: Keadaan = { status: 'memuat' };
        const b: Keadaan = { status: 'gagal' };
        const c: Keadaan = { status: 'memuat', data: [] };
        const d: Keadaan = { status: 'gagal', pesan: 'Server tidak menjawab.' };

        function teks(k: Keadaan): string {
          console.log(k.pesan);
          switch (k.status) {
            case 'memuat':
              return 'Memuat...';
            case 'gagal':
              return k.pesan;
            case 'berhasil':
              return k.data.length === 0 ? 'Tidak ada hasil.' : \`\${k.data.length} pengguna\`;
          }
        }

        console.log(a, b, c, teks(d));
        `,
        { filename: 'keadaan.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        keadaan.ts(9,7): error TS2322: Type '{ status: "gagal"; }' is not assignable to type 'Keadaan'.
          Property 'pesan' is missing in type '{ status: "gagal"; }' but required in type '{ status: "gagal"; pesan: string; }'.
        keadaan.ts(10,40): error TS2353: Object literal may only specify known properties, and 'data' does not exist in type '{ status: "memuat"; }'.
        keadaan.ts(14,17): error TS2339: Property 'pesan' does not exist on type 'Keadaan'.
          Property 'pesan' does not exist on type '{ status: "memuat"; }'.
        `,
      ),
      p(
        'Tanda garis tegak di awal setiap baris `Keadaan` hanyalah gaya penulisan supaya ketiga varian sejajar. Artinya sama dengan union di sub-bab 6.6. Lihat ketiga error-nya satu per satu.',
      ),
      p(
        "Baris 9 menulis status gagal tanpa pesan. TypeScript membaca `status: 'gagal'`, tahu varian mana yang dimaksud, lalu menyebut field yang kurang beserta varian yang mewajibkannya. Baris 10 menulis status memuat dengan data. Varian memuat tidak punya `data`, jadi field itu ditolak sebagai field berlebih dari sub-bab 6.5. Kedua kombinasi mustahil dari pembuka sub-bab kini tidak bisa ditulis.",
      ),
      p(
        "Baris 14 membaca `k.pesan` sebelum memeriksa `status`. Saat itu `k` bisa varian mana saja, dan varian memuat tidak punya `pesan`. Di dalam `switch`, setelah `case 'gagal'`, TypeScript tahu `k` pasti varian gagal, jadi `k.pesan` boleh dibaca. Ini narrowing dengan perbandingan dari sub-bab 6.6, dipakai pada field object. Berikut versi yang sudah dibersihkan dari ketiga kesalahan itu.",
      ),
      code(
        'ts',
        `
        type Pengguna = { id: number; name: string; email: string };

        type Keadaan =
          | { status: 'memuat' }
          | { status: 'gagal'; pesan: string }
          | { status: 'berhasil'; data: Pengguna[] };

        function teks(k: Keadaan): string {
          switch (k.status) {
            case 'memuat':
              return 'Memuat...';
            case 'gagal':
              return k.pesan;
            case 'berhasil':
              return k.data.length === 0 ? 'Tidak ada hasil.' : \`\${k.data.length} pengguna\`;
          }
        }

        const daftarKeadaan: Keadaan[] = [
          { status: 'memuat' },
          { status: 'gagal', pesan: 'Server tidak menjawab. Periksa koneksimu lalu coba lagi.' },
          { status: 'berhasil', data: [] },
          { status: 'berhasil', data: [{ id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz' }] },
        ];

        for (const k of daftarKeadaan) console.log(teks(k));
        `,
        { filename: 'keadaan-benar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node keadaan-benar.ts
        Memuat...
        Server tidak menjawab. Periksa koneksimu lalu coba lagi.
        Tidak ada hasil.
        1 pengguna
        `,
      ),
      p(
        'Keempat keadaan UI dari bab 5 tertangani. Keadaan kosong diperlakukan sama seperti di bab 5, yaitu varian berhasil dengan data kosong. Kalau suatu hari keadaan kosong butuh field sendiri, misalnya kata kunci pencarian untuk ditampilkan, ia bisa dijadikan varian keempat, dan pengaman `never` dari sub-bab 6.7 akan menunjuk setiap `switch` yang belum menanganinya.',
      ),

      h2('Kenapa field bersama itu penting'),
      p(
        'Discriminated union hanya bekerja kalau field pembedanya bernilai literal. Kalau `status` di salah satu varian ditulis `string`, TypeScript tidak bisa lagi membedakan varian itu dari yang lain lewat perbandingan, karena `string` mencakup semua teks. Aturan praktisnya sederhana. Satu field bersama, nama yang sama di semua varian, nilai literal yang berbeda di setiap varian. Nama field-nya bebas. `status`, `jenis`, dan `kind` sama-sama umum dipakai.',
      ),
      callout(
        'info',
        'Pola yang sama di banyak tempat',
        'Discriminated union tidak hanya untuk keadaan UI. Hasil sebuah operasi yang bisa berhasil atau gagal, jenis notifikasi, dan jenis pesan dari server adalah tempat lain yang sering memakainya. Bab JSX dan TSX nanti memakai pola yang sama untuk props komponen.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Studi kasus bab 5 menyimpan keadaan dalam satu object yang diubah field demi field. Ini kejadian dari pembuka sub-bab, ditulis dengan bentuk datar.',
      ),
      code(
        'ts',
        `
        type Pengguna = { id: number; name: string; email: string };

        type KeadaanDatar = {
          status: 'memuat' | 'gagal' | 'berhasil';
          data: Pengguna[];
          pesan: string | null;
        };

        let keadaan: KeadaanDatar = {
          status: 'berhasil',
          data: [{ id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz' }],
          pesan: null,
        };

        function teks(k: KeadaanDatar): string {
          if (k.status === 'gagal') return \`Gagal: \${k.pesan}. Masih tampil \${k.data.length} pengguna.\`;
          if (k.status === 'memuat') return 'Memuat...';
          return \`\${k.data.length} pengguna\`;
        }

        // Pencarian berikutnya gagal. Kodenya hanya mengganti status.
        keadaan.status = 'gagal';
        console.log(teks(keadaan));
        `,
        { filename: 'pindah-datar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node pindah-datar.ts
        Gagal: null. Masih tampil 1 pengguna.
        `,
      ),
      p(
        'Tidak ada error, dan layar menampilkan kebingungan yang persis sama dengan pembuka sub-bab. Sekarang coba hal yang sama dengan `Keadaan` versi discriminated union.',
      ),
      code(
        'ts',
        `
        type Pengguna = { id: number; name: string; email: string };

        type Keadaan =
          | { status: 'memuat' }
          | { status: 'gagal'; pesan: string }
          | { status: 'berhasil'; data: Pengguna[] };

        let keadaan: Keadaan = {
          status: 'berhasil',
          data: [{ id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz' }],
        };

        keadaan.status = 'gagal';
        keadaan = { status: 'gagal' };

        export {};
        `,
        { filename: 'pindah-union.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        pindah-union.ts(13,1): error TS2322: Type '"gagal"' is not assignable to type '"berhasil"'.
        pindah-union.ts(14,1): error TS2322: Type '{ status: "gagal"; }' is not assignable to type 'Keadaan'.
          Property 'pesan' is missing in type '{ status: "gagal"; }' but required in type '{ status: "gagal"; pesan: string; }'.
        `,
      ),
      p(
        "Pesan pertama menarik. Setelah baris 8 sampai 11, TypeScript tahu `keadaan` sedang berada di varian berhasil, jadi `status`-nya hanya boleh `'berhasil'`. Mengganti status sepotong demi sepotong tidak mungkin dilakukan. Pesan kedua menolak object keadaan baru yang tidak lengkap. Satu-satunya cara berpindah keadaan adalah membuat object baru yang lengkap untuk keadaan tujuan.",
      ),
      code(
        'ts',
        `
        type Pengguna = { id: number; name: string; email: string };

        type Keadaan =
          | { status: 'memuat' }
          | { status: 'gagal'; pesan: string }
          | { status: 'berhasil'; data: Pengguna[] };

        function teks(k: Keadaan): string {
          switch (k.status) {
            case 'memuat':
              return 'Memuat...';
            case 'gagal':
              return \`Gagal: \${k.pesan}\`;
            case 'berhasil':
              return \`\${k.data.length} pengguna\`;
          }
        }

        let keadaan: Keadaan = {
          status: 'berhasil',
          data: [{ id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz' }],
        };
        console.log(teks(keadaan));

        keadaan = { status: 'gagal', pesan: 'Server tidak menjawab' };
        console.log(teks(keadaan));
        `,
        { filename: 'pindah-benar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node pindah-benar.ts
        1 pengguna
        Gagal: Server tidak menjawab
        `,
      ),
      p(
        'Begitu keadaan berpindah ke gagal, data lama ikut hilang dengan sendirinya, karena varian gagal memang tidak punya tempat untuk data. Kamu tidak perlu ingat untuk mengosongkannya. Ini cara kerja yang sama dengan To-Do List di bab 1, yang tidak pernah mengubah daftar di tempat dan selalu membuat yang baru. Keadaan UI diperlakukan dengan cara yang sama.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Property 'pesan' is missing in type ... but required in type '{ status: \"gagal\"; pesan: string; }'`",
            'Varian ditulis tanpa field wajibnya',
            'Lengkapi field yang disebut, sesuai varian di ujung pesan',
          ],
          [
            "`Object literal may only specify known properties, and 'data' does not exist in type '{ status: \"memuat\"; }'`",
            'Field milik varian lain ditulis di varian ini',
            'Hapus field itu. Kalau keadaan ini memang butuh data, buat varian baru',
          ],
          [
            "`Property 'pesan' does not exist on type 'Keadaan'`",
            'Field varian dibaca sebelum `status` diperiksa',
            'Periksa `status` dulu dengan `switch` atau `if`',
          ],
          [
            '`Type \'"gagal"\' is not assignable to type \'"berhasil"\'`',
            'Field pembeda diubah sepotong pada object yang sudah ada',
            'Buat object baru yang lengkap untuk keadaan tujuan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan semua keadaan dalam satu object dengan field yang boleh kosong',
            'Lebih sedikit tipe yang perlu ditulis',
            'Kombinasi mustahil tetap bisa ditulis, dan bug-nya muncul sebagai layar yang membingungkan',
          ],
          [
            'Memberi field pembeda tipe `string`',
            'Lebih fleksibel',
            'TypeScript tidak bisa membedakan varian, dan narrowing berhenti bekerja',
          ],
          [
            'Mengubah keadaan field demi field',
            'Begitulah cara mengubah object di JavaScript',
            'Di discriminated union, keadaan berpindah dengan object baru yang lengkap',
          ],
          [
            'Membaca field varian sebelum memeriksa pembedanya',
            'Field itu pasti ada pada keadaan yang sedang dipikirkan',
            'TypeScript tidak tahu apa yang kamu pikirkan, ia hanya tahu yang sudah diperiksa',
          ],
          [
            'Menambah varian baru tanpa pengaman `never`',
            'Semua `switch` toh dekat',
            'Begitu ada yang terlewat, keadaan baru jatuh ke jalur yang salah tanpa peringatan',
          ],
        ],
      ),
      p(
        'Baris pertama adalah titik awal semua masalah di sub-bab ini. Bentuk datar terasa lebih ringkas karena hanya satu tipe, tetapi ringkas di tipe berarti panjang di setiap tempat yang memakainya, karena setiap tempat itu harus ingat aturan yang tidak tertulis. Discriminated union memindahkan aturan itu ke satu tempat, yaitu tipenya.',
      ),
      callout(
        'tip',
        'Mulai dari pertanyaan apa saja yang mungkin',
        'Sebelum menulis tipe untuk keadaan apa pun, daftarkan dulu keadaan yang mungkin terjadi dan data apa yang dimiliki masing-masing. Setiap baris di daftar itu menjadi satu varian. Kalau sebuah field hanya masuk akal di satu keadaan, field itu hanya milik varian tersebut.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Bentuk datar dengan field yang boleh kosong mengizinkan kombinasi keadaan yang mustahil.',
        'Discriminated union menulis setiap keadaan sebagai varian tersendiri dengan satu field pembeda bernilai literal.',
        'TypeScript membaca field pembeda untuk tahu varian mana, lalu menolak field yang kurang atau berlebih.',
        'Field varian hanya boleh dibaca setelah field pembeda diperiksa.',
        'Keadaan berpindah dengan membuat object baru yang lengkap, sehingga data lama tidak bisa tertinggal.',
        'Pengaman `never` membuat varian baru yang lupa ditangani langsung terlihat.',
      ),
      references(
        {
          label: 'Narrowing, bagian Discriminated unions',
          href: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions',
          source: 'TypeScript',
          note: 'Penjelasan resmi pola ini, termasuk kenapa field pembeda harus bernilai literal.',
        },
        {
          label: 'Narrowing, bagian Exhaustiveness checking',
          href: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking',
          source: 'TypeScript',
          note: 'Pengaman never untuk varian yang belum ditangani.',
        },
      ),
    ],
  ),
  written(
    'generic',
    'Generic',
    20,
    'Menulis satu function atau tipe yang bekerja untuk banyak tipe sekaligus tanpa kehilangan pemeriksaan, termasuk Promise yang kamu pakai bersama fetch.',
    [
      p(
        'To-Do List dan daftar pengguna dari bab 5 sama-sama butuh function kecil yang mengambil isi pertama sebuah daftar. Kalau ditulis untuk tugas, function itu tidak bisa dipakai untuk pengguna. Kalau ditulis dua kali, isinya kembar. Kalau parameternya ditulis `any[]`, function itu bisa dipakai untuk keduanya, tetapi salah ketik seperti `.judull` lolos tanpa peringatan, seperti yang kamu lihat di sub-bab 6.7.',
      ),
      p(
        'Generic adalah jalan keluar dari pilihan yang sama-sama buruk itu. Satu function ditulis sekali, dipakai untuk banyak tipe, dan TypeScript tetap tahu tipe mana yang sedang dipakai di setiap pemanggilan. Kamu sebenarnya sudah memakai generic sejak sub-bab 6.5, karena `Array<Tugas>` adalah tipe generic. Sub-bab ini memperlihatkan cara menulisnya sendiri, lalu satu jebakan yang sangat sering disalin dari internet.',
      ),
      p(
        'Bayangkan cetakan kue. Satu cetakan bisa diisi adonan cokelat, pandan, atau keju, dan kue yang keluar selalu berbentuk sama dengan rasa sesuai adonan yang dimasukkan. Generic adalah cetakan itu, dan tipe yang dimasukkan adalah adonannya. Batas analoginya, cetakan tidak peduli apa yang dimasukkan, sedangkan generic bisa diberi syarat, misalnya hanya menerima tipe yang punya field `id`.',
      ),

      terms(
        {
          term: 'generic',
          meaning:
            'Function atau tipe yang punya parameter berupa tipe, dibaca "jenerik". Kata ini berarti umum. Contohnya `function pertama<T>(daftar: T[]): T | undefined`, yang bekerja untuk daftar apa pun dan mengembalikan isi bertipe sama dengan isi daftarnya.',
        },
        {
          term: 'type parameter',
          meaning:
            'Nama sementara untuk tipe yang baru diketahui saat function dipakai, ditulis di antara kurung sudut, dibaca "taip parameter". Biasanya dinamai `T`, singkatan dari type, tetapi namanya bebas. Ia bekerja seperti parameter function biasa, hanya isinya tipe, bukan nilai.',
        },
        {
          term: 'type argument',
          meaning:
            'Tipe yang mengisi type parameter saat function dipakai, dibaca "taip argumen". Biasanya TypeScript menebaknya sendiri dari argumen, misalnya dari daftar tugas ia menebak `T` adalah `Tugas`. Kamu juga bisa menuliskannya sendiri, seperti `ambil<Pengguna[]>(url)`, dan studi kasus memperlihatkan kenapa itu perlu diwaspadai.',
        },
        {
          term: 'constraint',
          meaning:
            'Syarat yang harus dipenuhi sebuah type parameter, ditulis dengan `extends`, dibaca "konstrein". Contohnya `<T extends { id: string }>`, yang berarti T boleh tipe apa saja asalkan punya field `id` bertipe teks. Kata `extends` di sini dibaca "harus memenuhi", bukan "memperluas" seperti di sub-bab 7.1.',
        },
        {
          term: 'Promise<T>',
          meaning:
            'Tipe generic bawaan untuk janji yang nanti menghasilkan nilai bertipe T, dibaca "promis". Setiap function `async` mengembalikan `Promise`, dan `fetch` yang kamu pakai di bab 5 mengembalikan `Promise<Response>`. Nilai di dalamnya baru bisa dipakai setelah `await`.',
        },
      ),

      h2('Tiga cara menulis pertama'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };
        type Pengguna = { id: number; name: string; email: string };

        const tugas: Tugas[] = [{ id: 'a1', judul: 'Belajar closure', selesai: false }];
        const pengguna: Pengguna[] = [{ id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz' }];

        function pertamaAny(daftar: any[]): any {
          return daftar[0];
        }

        function pertamaUnknown(daftar: unknown[]): unknown {
          return daftar[0];
        }

        function pertama<T>(daftar: T[]): T | undefined {
          return daftar[0];
        }

        console.log(pertamaAny(tugas).judull);
        console.log(pertamaUnknown(tugas).judul);
        console.log(pertama(tugas)?.judul, pertama(pengguna)?.name);
        console.log(pertama(pengguna)?.judul);
        `,
        { filename: 'pertama.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        pertama.ts(20,13): error TS2571: Object is of type 'unknown'.
        pertama.ts(22,32): error TS2339: Property 'judul' does not exist on type 'Pengguna'.
        `,
      ),
      p(
        'Ketiga function berisi kode yang sama persis. Yang berbeda hanya tipenya, dan akibatnya sangat berbeda. `pertamaAny` mengembalikan `any`, sehingga salah ketik `judull` di baris 19 lolos. `pertamaUnknown` mengembalikan `unknown`, sehingga bahkan `judul` yang benar di baris 20 ditolak, karena TypeScript sudah lupa bahwa isinya tugas.',
      ),
      p(
        '`pertama<T>` mengingatnya. Saat dipanggil dengan `tugas`, TypeScript melihat argumennya bertipe `Tugas[]`, menyimpulkan `T` adalah `Tugas`, dan tipe kembaliannya menjadi `Tugas | undefined`. Saat dipanggil dengan `pengguna`, `T` menjadi `Pengguna`. Karena itu baris 21 lolos, sedangkan baris 22 ditolak dengan pesan yang tepat, yaitu `Pengguna` tidak punya `judul`. Satu function, dua tipe, pemeriksaan tetap utuh.',
      ),

      h2('Memberi syarat dengan extends'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };
        type Pengguna = { id: number; name: string; email: string };

        function cariId<T extends { id: string }>(daftar: T[], id: string): T | undefined {
          return daftar.find((item) => item.id === id);
        }

        const tugas: Tugas[] = [{ id: 'a1', judul: 'Belajar closure', selesai: false }];
        const pengguna: Pengguna[] = [{ id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz' }];

        console.log(cariId(tugas, 'a1')?.judul);
        console.log(cariId(pengguna, '1'));
        `,
        { filename: 'batasan.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        batasan.ts(12,20): error TS2345: Argument of type 'Pengguna[]' is not assignable to parameter of type '{ id: string; }[]'.
          Type 'Pengguna' is not assignable to type '{ id: string; }'.
            Types of property 'id' are incompatible.
              Type 'number' is not assignable to type 'string'.
        `,
      ),
      p(
        'Di dalam `cariId`, kode membaca `item.id`. Tanpa syarat, `T` bisa tipe apa saja, termasuk yang tidak punya `id`, sehingga TypeScript akan menolak `item.id`. Syarat `T extends { id: string }` menjamin setiap `T` punya `id` bertipe teks. Pengguna dari jsonplaceholder punya `id` bertipe angka, jadi ditolak, dan pesannya turun empat tingkat sampai ke alasan paling spesifik. Biasakan membaca baris paling dalam lebih dulu, seperti kebiasaan dari sub-bab 6.7.',
      ),

      h2('Tipe yang generic'),
      p(
        'Selain function, tipe juga bisa generic. Contoh berikut menulis hasil sebuah operasi yang bisa berhasil atau gagal, memakai discriminated union dari sub-bab 7.3.',
      ),
      code(
        'ts',
        `
        type Hasil<T> = { ok: true; nilai: T } | { ok: false; pesan: string };

        function bagi(a: number, b: number): Hasil<number> {
          if (b === 0) return { ok: false, pesan: 'Tidak bisa membagi dengan nol' };
          return { ok: true, nilai: a / b };
        }

        function judulPertama(daftar: string[]): Hasil<string> {
          const judul = daftar[0];
          if (judul === undefined) return { ok: false, pesan: 'Daftar masih kosong' };
          return { ok: true, nilai: judul };
        }

        for (const h of [bagi(6, 3), bagi(1, 0)]) {
          console.log(h.ok ? \`Hasil \${h.nilai.toFixed(1)}\` : \`Gagal: \${h.pesan}\`);
        }
        const j = judulPertama([]);
        console.log(j.ok ? j.nilai.toUpperCase() : j.pesan);
        `,
        { filename: 'hasil.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node hasil.ts
        Hasil 2.0
        Gagal: Tidak bisa membagi dengan nol
        Daftar masih kosong
        `,
      ),
      p(
        '`Hasil<number>` dan `Hasil<string>` adalah dua tipe dari satu cetakan. Field `ok` bernilai literal `true` atau `false`, sehingga ia menjadi pembeda seperti `status` di sub-bab 7.3. Setelah `h.ok` diperiksa, TypeScript tahu `h.nilai` ada dan bertipe angka, sehingga `toFixed` boleh dipanggil. Pola ini banyak dipakai sebagai pengganti `throw` untuk kegagalan yang memang wajar terjadi, karena pemanggil dipaksa memeriksa `ok` sebelum memakai nilainya.',
      ),

      h2('Promise adalah generic'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        async function muatTugas(): Promise<Tugas[]> {
          return [{ id: 'a1', judul: 'Belajar closure', selesai: false }];
        }

        const janji = muatTugas();
        console.log(janji.length);

        const daftar = await muatTugas();
        console.log(daftar.length, daftar[0]?.judul);
        `,
        { filename: 'janji.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        janji.ts(8,19): error TS2339: Property 'length' does not exist on type 'Promise<Tugas[]>'.
        $ node janji.ts
        undefined
        1 Belajar closure
        `,
      ),
      p(
        'Function `async` selalu mengembalikan `Promise`, dan tipe kembaliannya ditulis `Promise<Tugas[]>`, yaitu Promise yang nanti berisi daftar tugas. Baris 7 lupa `await`, sehingga `janji` adalah Promise-nya, bukan daftarnya. TypeScript menolak `janji.length`. JavaScript mencetak `undefined` tanpa error, kesalahan klasik yang sudah dibahas di bab 3. Baris 10 memakai `await` di luar function, yang diizinkan di modul, dan hasilnya daftar sungguhan.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Banyak tutorial menyarankan function `ambil` generic seperti di bawah ini, supaya setiap pemanggilan `fetch` langsung menghasilkan data bertipe. Kode ini lolos `tsc` tanpa satu error pun. Untuk menirukan server tanpa internet, contoh ini memakai URL `data:`, yaitu alamat yang isinya langsung ditulis di dalam alamat itu sendiri, dan `fetch` di Node bisa membacanya.',
      ),
      code(
        'ts',
        `
        type Pengguna = { id: number; name: string; email: string };

        async function ambil<T>(url: string): Promise<T> {
          const res = await fetch(url);
          return res.json();
        }

        // Server versi baru mengganti field name menjadi fullName.
        const url = 'data:application/json,[{"id":1,"fullName":"Leanne Graham","email":"Sincere@april.biz"}]';

        const daftar = await ambil<Pengguna[]>(url);
        console.log(daftar[0]?.name.toUpperCase());
        `,
        { filename: 'ambil-bohong.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node ambil-bohong.ts
        file:///home/kamu/belajar-ts/ambil-bohong.ts:12
        console.log(daftar[0]?.name.toUpperCase());
                                   ^

        TypeError: Cannot read properties of undefined (reading 'toUpperCase')
        `,
        { caption: 'Baris stack di bawah TypeError dipotong.' },
      ),
      p(
        'Masalahnya ada di baris 5. `res.json()` mengembalikan `Promise<any>`, dan `any` boleh masuk ke `T` apa pun. Jadi `ambil<Pengguna[]>` sebenarnya berarti "percayalah bahwa ini daftar pengguna", persis seperti `as` di sub-bab 6.6, hanya disamarkan sebagai generic. Pemanggil memilih tipenya sendiri, dan tidak ada yang pernah memeriksanya. Ketika server mengubah `name` menjadi `fullName`, `tsc` tetap yakin semuanya baik.',
      ),
      p(
        'Versi jujurnya mengakui bahwa data dari server belum diketahui bentuknya, lalu memeriksanya.',
      ),
      code(
        'ts',
        `
        type Pengguna = { id: number; name: string; email: string };

        async function ambil(url: string): Promise<unknown> {
          const res = await fetch(url);
          return res.json();
        }

        function sahPengguna(x: unknown): x is Pengguna {
          return (
            typeof x === 'object' &&
            x !== null &&
            'id' in x &&
            typeof x.id === 'number' &&
            'name' in x &&
            typeof x.name === 'string' &&
            'email' in x &&
            typeof x.email === 'string'
          );
        }

        const url = 'data:application/json,[{"id":1,"fullName":"Leanne Graham","email":"Sincere@april.biz"}]';

        const data = await ambil(url);
        const isi: unknown[] = Array.isArray(data) ? data : [];
        const daftar = isi.filter(sahPengguna);

        console.log(\`\${daftar.length} dari \${isi.length} data berbentuk Pengguna\`);
        console.log(daftar[0]?.name.toUpperCase() ?? 'Tidak ada pengguna yang bisa ditampilkan');
        `,
        { filename: 'ambil-jujur.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node ambil-jujur.ts
        0 dari 1 data berbentuk Pengguna
        Tidak ada pengguna yang bisa ditampilkan
        `,
      ),
      p(
        '`ambil` kini mengembalikan `Promise<unknown>`, jujur tentang apa yang ia ketahui. Pemeriksaan bentuknya ditulis sekali di `sahPengguna`, dengan teknik dari sub-bab 6.7. Tipe kembaliannya ditulis `x is Pengguna`, yang memberi tahu TypeScript bahwa function ini sebuah pemeriksaan. Kalau ia mengembalikan `true`, nilai itu boleh dianggap `Pengguna`. Berkat itu, `isi.filter(sahPengguna)` menghasilkan daftar bertipe `Pengguna[]`. Bab 8 membahas bentuk `x is Tipe` ini secara tuntas.',
      ),
      p(
        'Hasilnya jujur. Data dengan `fullName` tidak lolos, dan aplikasi menampilkan pesan yang wajar alih-alih berhenti. Aturan praktisnya, generic boleh dipakai untuk meneruskan tipe yang sudah diketahui, seperti `pertama<T>`. Generic tidak boleh dipakai untuk menciptakan tipe dari data yang belum pernah diperiksa.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Object is of type 'unknown'`",
            'Function mengembalikan `unknown`, sehingga tipe asli isinya hilang',
            'Pakai generic supaya tipe isi ikut mengalir, atau periksa bentuknya dulu',
          ],
          [
            "`Argument of type 'Pengguna[]' is not assignable to parameter of type '{ id: string; }[]'`",
            'Tipe yang dikirim tidak memenuhi syarat `extends` milik generic',
            'Baca baris paling dalam untuk tahu field mana yang tidak cocok',
          ],
          [
            "`Property 'length' does not exist on type 'Promise<Tugas[]>'`",
            'Hasil function `async` dipakai tanpa `await`',
            'Tambahkan `await`',
          ],
          [
            '`TypeError` saat berjalan padahal `tsc` diam, pada data hasil `fetch`',
            'Generic dipakai untuk menamai data yang belum diperiksa',
            'Kembalikan `unknown`, lalu periksa bentuknya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `any` untuk function yang dipakai banyak tipe',
            'Paling cepat, langsung bisa dipakai di mana saja',
            'Pemeriksaan mati untuk semua pemakainya. Generic memberi fleksibilitas yang sama tanpa mematikan pemeriksaan',
          ],
          [
            'Menulis function `ambil<T>` yang mengembalikan `res.json()`',
            'Banyak tutorial melakukannya',
            'Itu `as` yang menyamar. Data dari server tidak pernah diperiksa',
          ],
          [
            'Lupa `await` pada function `async`',
            'Di kode sinkron tidak ada bedanya',
            'Kamu memegang Promise, bukan isinya. TypeScript menolaknya, JavaScript mencetak `undefined`',
          ],
          [
            'Menambah type parameter yang tidak dipakai di mana pun',
            'Terlihat lebih fleksibel',
            'Generic hanya berguna kalau menghubungkan tipe masukan dengan tipe keluaran',
          ],
          [
            'Selalu menulis type argument, seperti `pertama<Tugas>(tugas)`',
            'Lebih jelas',
            'TypeScript sudah menebaknya dari argumen. Tulis sendiri hanya kalau tebakannya salah',
          ],
        ],
      ),
      p(
        'Baris kedua layak diingat setiap kali kamu menyalin kode dari internet. Tanda bahayanya mudah dikenali, yaitu sebuah type parameter yang hanya muncul di tipe kembalian dan tidak pernah di parameter. Generic seperti itu tidak meneruskan tipe dari mana pun. Ia hanya mempersilakan pemanggil menulis tipe apa saja yang diinginkannya.',
      ),
      callout(
        'tip',
        'Uji sebuah generic dengan satu pertanyaan',
        'Dari mana TypeScript tahu isi T? Kalau jawabannya dari argumen yang dikirim, generic itu jujur. Kalau jawabannya dari tulisan pemanggil di antara kurung sudut, generic itu adalah janji yang tidak diperiksa siapa pun.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Generic menulis satu function atau tipe untuk banyak tipe, dengan type parameter seperti `T`.',
        'TypeScript biasanya menebak isi `T` dari argumen, sehingga tipe masukan ikut mengalir ke keluaran.',
        '`extends` memberi syarat pada `T`, misalnya harus punya field `id`.',
        'Tipe juga bisa generic, seperti `Hasil<T>` dan `Promise<T>`.',
        'Hasil function `async` adalah `Promise`, dan isinya baru bisa dipakai setelah `await`.',
        'Generic yang hanya muncul di tipe kembalian, seperti `ambil<T>` yang mengembalikan `res.json()`, adalah `as` yang menyamar.',
      ),
      references(
        {
          label: 'Generics',
          href: 'https://www.typescriptlang.org/docs/handbook/2/generics.html',
          source: 'TypeScript',
          note: 'Type parameter, tebakan type argument, dan constraint dengan extends.',
        },
        {
          label: 'More on Functions, bagian Generic Functions',
          href: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#generic-functions',
          source: 'TypeScript',
          note: 'Termasuk anjuran resmi bahwa type parameter sebaiknya muncul lebih dari sekali.',
        },
        {
          label: 'Response: json() method',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/Response/json',
          source: 'MDN',
          note: 'Apa yang dihasilkan res.json(), yang di TypeScript bertipe Promise<any>.',
        },
      ),
    ],
  ),
  written(
    'utility-types',
    'Utility Types',
    16,
    'Membuat tipe baru dari tipe yang sudah ada dengan Partial, Pick, Omit, Record, dan Readonly, beserta batas yang tidak bisa mereka jaga saat program berjalan.',
    [
      p(
        'To-Do List-mu kini punya form untuk mengubah tugas. Form itu hanya mengirim field yang berubah, misalnya judul saja. Function `ubahTugas` menerima perubahan itu lalu menggabungkannya ke tugas lama. Tipe untuk "perubahan" jelas bukan `Tugas`, karena tidak semua field dikirim. Menulis tipe baru dengan semua field opsional terasa merepotkan, dan tipe itu harus diperbarui setiap kali `Tugas` berubah.',
      ),
      p(
        'TypeScript menyediakan beberapa tipe bawaan yang membuat tipe baru dari tipe yang sudah ada. Namanya utility types. `Partial<Tugas>` berarti `Tugas` dengan semua field opsional, dan setiap kali `Tugas` bertambah field, `Partial<Tugas>` ikut bertambah. Sub-bab ini membahas lima utility type yang paling sering dipakai, lalu memperlihatkan bug yang tetap lolos walaupun tipenya sudah ketat, karena tipe tidak pernah ikut berjalan.',
      ),
      p(
        'Bayangkan fotokopi dengan stempel. Dari satu formulir asli, kamu bisa membuat salinan yang semua kolomnya bertanda boleh kosong, salinan yang hanya berisi dua kolom, atau salinan bercap "hanya untuk dibaca". Formulir aslinya tidak berubah, dan setiap salinan selalu mengikuti versi asli yang terbaru. Batas analoginya, stempel "jangan isi kolom id" pada salinan tidak mencegah orang menuliskan sesuatu di sana. Ia hanya peringatan bagi yang membaca, dan studi kasus memperlihatkan akibatnya.',
      ),

      terms(
        {
          term: 'utility type',
          meaning:
            'Tipe generic bawaan TypeScript yang menghasilkan tipe baru dari tipe lain, dibaca "yutiliti taip". Utility berarti alat bantu. Semuanya generic seperti di sub-bab 7.4, misalnya `Partial<Tugas>`, dan tidak perlu dipasang atau diimpor.',
        },
        {
          term: 'Partial<T>',
          meaning:
            'Tipe yang sama dengan T, tetapi semua field-nya opsional, dibaca "parsyal". Cocok untuk perubahan sebagian, seperti isi form edit. Konsekuensinya, setiap field yang dibaca bisa `undefined`.',
        },
        {
          term: 'Pick<T, K> dan Omit<T, K>',
          meaning:
            "`Pick` mengambil hanya field yang disebut, misalnya `Pick<Tugas, 'id' | 'judul'>`. `Omit` mengambil semua field kecuali yang disebut, misalnya `Omit<Tugas, 'id'>`. Dibaca \"pik\" dan \"omit\". Nama field ditulis sebagai literal union dari sub-bab 6.6.",
        },
        {
          term: 'Record<K, V>',
          meaning:
            'Tipe object yang kuncinya diambil dari K dan setiap nilainya bertipe V, dibaca "rekord". `Record<Filter, string>` berarti object yang wajib punya kunci `semua`, `aktif`, dan `selesai`, masing-masing berisi teks. Cocok untuk tabel pemetaan, seperti label setiap filter.',
        },
        {
          term: 'Readonly<T>',
          meaning:
            'Tipe yang sama dengan T, tetapi semua field-nya `readonly` dari sub-bab 7.2, dibaca "rid onli". Hanya satu lapis, sama seperti `Object.freeze`. Field di dalam field tetap bisa diubah.',
        },
        {
          term: 'mass assignment',
          meaning:
            'Kerentanan ketika semua field dari data kiriman pengguna disalin begitu saja ke data yang disimpan, sehingga pengguna bisa mengubah field yang seharusnya tidak boleh ia sentuh, dibaca "mes asainmen". Contohnya menyalin seluruh isi form termasuk `id` atau `peran`. Kategori Keamanan Fullstack membahasnya dari sisi server. Studi kasus sub-bab ini memperlihatkan versi kecilnya di sisi frontend.',
        },
      ),

      h2('Lima utility type'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean; dibuatPada: string };
        type Filter = 'semua' | 'aktif' | 'selesai';

        type PerubahanTugas = Partial<Omit<Tugas, 'id' | 'dibuatPada'>>;
        type ButirMenu = Pick<Tugas, 'id' | 'judul'>;
        type TugasBeku = Readonly<Tugas>;

        const perubahan: PerubahanTugas = { selesai: true };
        const butir: ButirMenu = { id: 'a1', judul: 'Belajar closure' };
        const beku: TugasBeku = { id: 'a1', judul: 'Belajar closure', selesai: false, dibuatPada: '2026-10-10' };

        const LABEL: Record<Filter, string> = {
          semua: 'Semua tugas',
          aktif: 'Belum selesai',
        };

        beku.judul = 'Ganti';
        console.log(perubahan.judul.trim(), butir, LABEL);
        `,
        { filename: 'utilitas.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        utilitas.ts(12,7): error TS2741: Property 'selesai' is missing in type '{ semua: string; aktif: string; }' but required in type 'Record<Filter, string>'.
        utilitas.ts(17,6): error TS2540: Cannot assign to 'judul' because it is a read-only property.
        utilitas.ts(18,13): error TS18048: 'perubahan.judul' is possibly 'undefined'.
        `,
      ),
      p(
        "Baca baris 4 dari dalam ke luar. `Omit<Tugas, 'id' | 'dibuatPada'>` membuang dua field yang tidak boleh diubah lewat form. `Partial<...>` lalu membuat sisanya, yaitu `judul` dan `selesai`, menjadi opsional. Hasilnya tipe yang tepat untuk isi form edit, dan tipe itu ikut berubah setiap kali `Tugas` berubah. Baris 5 membuat bentuk kecil untuk menu, yang hanya butuh id dan judul.",
      ),
      p(
        'Tiga error-nya memperlihatkan apa yang dijaga. `Record<Filter, string>` mewajibkan ketiga kunci, sehingga label untuk `selesai` yang terlupa ditolak. Ini cara lain mendapat pemeriksaan kelengkapan, mirip pengaman `never` di sub-bab 6.7, tetapi untuk object. `Readonly<Tugas>` menolak perubahan di baris 17. `Partial` membuat `perubahan.judul` bisa `undefined`, dan baris 18 ditolak karena memanggil `trim` tanpa pemeriksaan.',
      ),

      h2('Omit tidak memeriksa nama field'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean; dibuatPada: string };

        type TanpaId = Omit<Tugas, 'idd'>;
        type HanyaId = Pick<Tugas, 'idd'>;

        const t: TanpaId = { id: 'a1', judul: 'Belajar closure', selesai: false, dibuatPada: '2026-10-10' };
        console.log(t);
        `,
        { filename: 'kunci-salah.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        kunci-salah.ts(4,28): error TS2344: Type '"idd"' does not satisfy the constraint 'keyof Tugas'.
        `,
      ),
      p(
        'Dua salah ketik yang sama, `idd`, tetapi hanya satu yang ditolak. `Pick` mensyaratkan nama field benar-benar ada di `Tugas`, sehingga baris 4 ditolak. `Omit` menerima nama apa saja, karena membuang sesuatu yang tidak ada dianggap tidak berbahaya. Akibatnya `TanpaId` diam-diam masih punya `id`, dan baris 6 yang mengisi `id` diterima. Setelah menulis `Omit`, pastikan nama field-nya benar dengan mencoba membuat object yang masih berisi field itu. Kalau tidak ditolak, ada salah ketik.',
      ),
      p(
        'Kata `keyof Tugas` di pesan `Pick` berarti "nama-nama field milik Tugas". Kamu akan menuliskannya sendiri di sub-bab 7.6.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Function `ubahTugas` versi pertama memakai tipe yang paling mudah, yaitu `Partial<Tugas>`. Form edit punya kolom `id` tersembunyi yang kebetulan kosong, dan isi form dikirim apa adanya.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean; dibuatPada: string };

        function ubahTugas(daftar: Tugas[], id: string, perubahan: Partial<Tugas>): Tugas[] {
          return daftar.map((t) => (t.id === id ? { ...t, ...perubahan } : t));
        }

        let daftar: Tugas[] = [{ id: 'a1', judul: 'Belajar closure', selesai: false, dibuatPada: '2026-10-10' }];

        // Form edit mengirim isi form apa adanya, termasuk kolom id tersembunyi yang kosong.
        const dariForm = { id: '', judul: 'Belajar closure lagi' };
        daftar = ubahTugas(daftar, 'a1', dariForm);

        console.log(daftar);
        console.log(daftar.find((t) => t.id === 'a1') ?? 'Tugas a1 hilang');
        `,
        { filename: 'ubah-longgar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node ubah-longgar.ts
        [
          {
            id: '',
            judul: 'Belajar closure lagi',
            selesai: false,
            dibuatPada: '2026-10-10'
          }
        ]
        Tugas a1 hilang
        `,
      ),
      p(
        "`tsc` diam, karena `Partial<Tugas>` memang mengizinkan `id`. Spread `...perubahan` menimpa `id` lama dengan teks kosong, dan sejak itu tugas tersebut tidak bisa ditemukan, tidak bisa dihapus, dan tidak bisa dicentang. Versi kedua memakai tipe dari awal sub-bab, `Partial<Omit<Tugas, 'id' | 'dibuatPada'>>`.",
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean; dibuatPada: string };
        type PerubahanTugas = Partial<Omit<Tugas, 'id' | 'dibuatPada'>>;

        function ubahTugas(daftar: Tugas[], id: string, perubahan: PerubahanTugas): Tugas[] {
          return daftar.map((t) => (t.id === id ? { ...t, ...perubahan } : t));
        }

        let daftar: Tugas[] = [{ id: 'a1', judul: 'Belajar closure', selesai: false, dibuatPada: '2026-10-10' }];

        daftar = ubahTugas(daftar, 'a1', { id: '', judul: 'Belajar closure lagi' });
        daftar = ubahTugas(daftar, 'a1', { judul: 'Belajar closure lagi' });

        console.log(daftar);
        `,
        { filename: 'ubah-ketat.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        ubah-ketat.ts(10,36): error TS2353: Object literal may only specify known properties, and 'id' does not exist in type 'Partial<Omit<Tugas, "id" | "dibuatPada">>'.
        `,
      ),
      p(
        'Kalau `id` ditulis langsung di pemanggilan, ia ditolak. Terlihat aman. Tetapi ingat aturan field berlebih dari sub-bab 6.5. Pemeriksaan itu hanya berlaku untuk object yang ditulis langsung. Isi form yang sungguhan hampir selalu lewat variabel lebih dulu.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean; dibuatPada: string };
        type PerubahanTugas = Partial<Omit<Tugas, 'id' | 'dibuatPada'>>;

        function ubahTugas(daftar: Tugas[], id: string, perubahan: PerubahanTugas): Tugas[] {
          return daftar.map((t) => (t.id === id ? { ...t, ...perubahan } : t));
        }

        let daftar: Tugas[] = [{ id: 'a1', judul: 'Belajar closure', selesai: false, dibuatPada: '2026-10-10' }];

        const dariForm = { id: '', judul: 'Belajar closure lagi' };
        daftar = ubahTugas(daftar, 'a1', dariForm);

        console.log(daftar.find((t) => t.id === 'a1') ?? 'Tugas a1 hilang');
        `,
        { filename: 'ubah-tembus.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node ubah-tembus.ts
        Tugas a1 hilang
        `,
      ),
      p(
        'Tipe yang ketat pun tembus. `dariForm` punya `judul` yang cocok, dan field berlebih `id` tidak diperiksa karena object-nya lewat variabel. Saat berjalan, tipe sudah dibuang, dan spread menyalin semua field yang ada, termasuk `id`. Masalahnya bukan di tipe, melainkan di spread. Spread menyalin apa pun yang dibawa object, tidak peduli tipe apa yang ditulis untuknya.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean; dibuatPada: string };
        type PerubahanTugas = Partial<Omit<Tugas, 'id' | 'dibuatPada'>>;

        function ubahTugas(daftar: Tugas[], id: string, perubahan: PerubahanTugas): Tugas[] {
          return daftar.map((t) =>
            t.id === id
              ? {
                  ...t,
                  judul: perubahan.judul ?? t.judul,
                  selesai: perubahan.selesai ?? t.selesai,
                }
              : t,
          );
        }

        let daftar: Tugas[] = [{ id: 'a1', judul: 'Belajar closure', selesai: false, dibuatPada: '2026-10-10' }];

        const dariForm = { id: '', judul: 'Belajar closure lagi' };
        daftar = ubahTugas(daftar, 'a1', dariForm);

        console.log(daftar.find((t) => t.id === 'a1') ?? 'Tugas a1 hilang');
        `,
        { filename: 'ubah-aman.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node ubah-aman.ts
        {
          id: 'a1',
          judul: 'Belajar closure lagi',
          selesai: false,
          dibuatPada: '2026-10-10'
        }
        `,
      ),
      p(
        'Versi aman menyalin field yang diizinkan satu per satu, dan mengabaikan semua field lain, termasuk `id` yang ikut terbawa. Tipe `PerubahanTugas` tetap berguna sebagai dokumentasi dan untuk menolak kesalahan yang ditulis langsung. Tetapi yang benar-benar menjaga data adalah kode yang hanya mengambil field yang diizinkan. Prinsip yang sama berlaku di server, dan di sana kesalahan ini disebut mass assignment, salah satu celah keamanan yang paling sering ditemukan.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Property 'selesai' is missing in type ... but required in type 'Record<Filter, string>'`",
            'Object pemetaan belum punya semua kunci',
            'Tambahkan kunci yang disebut',
          ],
          [
            "`Type '\"idd\"' does not satisfy the constraint 'keyof Tugas'`",
            'Nama field di `Pick` salah ketik',
            'Perbaiki namanya. Ingat `Omit` tidak memberi pesan ini',
          ],
          [
            "`'perubahan.judul' is possibly 'undefined'`",
            'Field dari `Partial` dibaca seolah selalu ada',
            'Pakai `??` dengan nilai lama, atau periksa dulu',
          ],
          [
            "`Object literal may only specify known properties, and 'id' does not exist in type 'Partial<Omit<...>>'`",
            'Field yang sengaja dibuang ditulis langsung di pemanggilan',
            'Hapus field itu dari pemanggilan',
          ],
          [
            'Tidak ada pesan, tetapi data berubah di field yang dilarang',
            'Object lewat variabel lalu disalin dengan spread',
            'Salin field yang diizinkan satu per satu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `Partial<Tugas>` untuk isi form edit',
            'Semua field memang opsional di form',
            'Field yang tidak boleh diubah, seperti `id`, ikut diizinkan',
          ],
          [
            'Mengandalkan tipe untuk menyaring field berlebih',
            'Tipenya sudah membuang field itu',
            'Tipe dibuang saat berjalan. Spread tetap menyalin semua field yang ada',
          ],
          [
            'Salah ketik nama field di `Omit`',
            'Tidak ada error',
            'Tidak ada yang dibuang, dan field yang ingin disembunyikan tetap ada',
          ],
          [
            'Menulis ulang tipe baru dengan field opsional dengan tangan',
            'Lebih jelas terbaca',
            'Saat `Tugas` berubah, tipe tulisan tangan itu tertinggal. Utility type selalu mengikuti',
          ],
          [
            'Memakai object biasa untuk tabel label alih-alih `Record`',
            'Hasilnya sama saja',
            'Kunci yang terlupa tidak ketahuan sampai labelnya tampil sebagai `undefined`',
          ],
        ],
      ),
      p(
        'Baris kedua adalah inti sub-bab ini. Utility type mengubah tipe, bukan data. Setiap kali data dari luar disalin dengan spread, tanyakan apakah ada field yang tidak boleh ikut. Kalau ada, salin field yang diizinkan satu per satu.',
      ),
      callout(
        'warning',
        'Spread menyalin semuanya',
        '`{ ...t, ...perubahan }` menyalin setiap field yang dibawa `perubahan`, termasuk field yang tidak tercantum di tipenya. Untuk data dari form atau server, pilih field secara eksplisit.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Utility type membuat tipe baru dari tipe yang sudah ada, dan tipe baru itu ikut berubah saat tipe aslinya berubah.',
        '`Partial` membuat semua field opsional, `Readonly` membuat semuanya tidak bisa diubah.',
        '`Pick` mengambil field tertentu dan memeriksa namanya. `Omit` membuang field tertentu tanpa memeriksa namanya.',
        '`Record<K, V>` mewajibkan semua kunci K ada, cocok untuk tabel pemetaan.',
        'Tipe tidak menyaring data saat berjalan. Spread menyalin semua field, jadi salin field yang diizinkan satu per satu.',
      ),
      references(
        {
          label: 'Utility Types',
          href: 'https://www.typescriptlang.org/docs/handbook/utility-types.html',
          source: 'TypeScript',
          note: 'Daftar resmi semua utility type, termasuk Partial, Pick, Omit, Record, dan Readonly.',
        },
        {
          label: 'Mass Assignment Cheat Sheet',
          href: 'https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html',
          source: 'OWASP',
          note: 'Kenapa menyalin semua field dari data kiriman pengguna berbahaya, dan cara memilih field yang diizinkan.',
        },
      ),
    ],
  ),
  written(
    'keyof-typeof-indexed-access',
    'keyof, typeof, dan Indexed Access',
    17,
    'Menurunkan tipe dari nilai dan dari tipe lain, sehingga daftar filter, label, dan tipenya cukup ditulis sekali.',
    [
      p(
        'Di To-Do List, nama-nama filter kini muncul di empat tempat. Ada array untuk membuat pilihan di elemen `<select>`, ada tipe `Filter`, ada tabel label, dan ada `switch` untuk judul halaman. Saat tim menambah filter `terhapus`, seseorang memperbarui array dan lupa memperbarui tipe. Di sub-bab 7.2, tipe `Prioritas` juga masih ditulis terpisah dari object `PRIORITAS`, dan menjaga keduanya tetap sama adalah pekerjaan tangan.',
      ),
      p(
        'Sub-bab ini membahas tiga alat untuk menurunkan tipe dari sesuatu yang sudah ada. `typeof` mengambil tipe dari sebuah nilai. `keyof` mengambil nama-nama field dari sebuah tipe. Indexed access mengambil tipe sebuah field. Dengan ketiganya, daftar filter cukup ditulis sekali sebagai array, dan semua yang lain diturunkan darinya.',
      ),
      p(
        'Bayangkan daftar menu restoran yang dicetak dari satu file. Papan menu di dinding, buku menu di meja, dan struk kasir semuanya dicetak dari file yang sama. Begitu menu baru ditambah ke file itu, ketiganya ikut berubah. Batas analoginya, di restoran struk lama yang sudah dicetak tidak ikut berubah, sedangkan di TypeScript setiap tempat yang belum siap menangani menu baru langsung ditunjuk oleh `tsc`.',
      ),

      terms(
        {
          term: 'typeof di posisi tipe',
          meaning:
            'Kata `typeof` yang ditulis di tempat tipe, seperti `type Pengaturan = typeof PENGATURAN`, dibaca "taip of". Artinya ambil tipe dari nilai ini. Berbeda dari `typeof` di bab 1 yang berjalan saat program berjalan dan menghasilkan teks seperti `\'string\'`. Yang ini hanya ada saat memeriksa.',
        },
        {
          term: 'keyof',
          meaning:
            "Operator tipe yang menghasilkan union dari nama-nama field sebuah tipe, dibaca \"kii of\". `keyof Tugas` sama dengan `'id' | 'judul' | 'selesai' | 'dibuatPada'`. Kamu sudah melihatnya di pesan error `Pick` di sub-bab 7.5.",
        },
        {
          term: 'indexed access type',
          meaning:
            'Cara mengambil tipe sebuah field dengan kurung siku, seperti `Tugas[\'judul\']` yang menghasilkan `string`, dibaca "indeksd akses taip". Bentuknya mirip mengambil nilai field di JavaScript, tetapi yang diambil adalah tipenya.',
        },
        {
          term: '[number]',
          meaning:
            "Indexed access dengan `number`, yang berarti tipe isi array pada posisi mana pun. Pada array `as const` berisi teks, `(typeof DAFTAR_FILTER)[number]` menghasilkan union semua isinya, yaitu `'semua' | 'aktif' | 'selesai'`. Inilah cara menurunkan tipe `Filter` dari array.",
        },
        {
          term: 'single source of truth',
          meaning:
            'Prinsip bahwa setiap informasi hanya ditulis di satu tempat, dan tempat lain mengambil darinya, dibaca "singgel sors of truth". Di sub-bab ini, satu-satunya tempat yang menulis nama filter adalah array `DAFTAR_FILTER`.',
        },
      ),

      h2('keyof dan indexed access'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean; dibuatPada: string };

        type NamaField = keyof Tugas;
        type TipeJudul = Tugas['judul'];

        function urutkan<T, K extends keyof T>(daftar: T[], kunci: K): T[] {
          return [...daftar].sort((a, b) => String(a[kunci]).localeCompare(String(b[kunci])));
        }

        const daftar: Tugas[] = [
          { id: 'b2', judul: 'Latihan reduce', selesai: false, dibuatPada: '2026-10-09' },
          { id: 'a1', judul: 'Belajar closure', selesai: true, dibuatPada: '2026-10-10' },
        ];

        const kolom: NamaField = 'judul';
        const contohJudul: TipeJudul = 'Baca bab 2';

        console.log(urutkan(daftar, kolom).map((t) => t.judul), contohJudul);
        console.log(urutkan(daftar, 'judull'));
        `,
        { filename: 'kunci.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        kunci.ts(19,29): error TS2345: Argument of type '"judull"' is not assignable to parameter of type 'keyof Tugas'.
        `,
      ),
      p(
        "`NamaField` adalah union dari keempat nama field `Tugas`, dan `TipeJudul` adalah `string`. Yang paling berguna adalah function `urutkan`. Ia generic dengan dua type parameter. `T` adalah tipe isi daftar, dan `K extends keyof T` berarti `K` harus salah satu nama field milik `T`. Karena itu `urutkan(daftar, 'judull')` ditolak, sedangkan `'judul'` diterima. Di dalam function, `a[kunci]` adalah indexed access pada nilai, dan TypeScript tahu tipenya `T[K]`. Function `sort` yang dipakai di sini menerima function pembanding seperti yang kamu pelajari di bab 1, dan spread `[...daftar]` mencegah daftar aslinya ikut terurut.",
      ),

      h2('Menurunkan tipe dari nilai'),
      code(
        'ts',
        `
        const DAFTAR_FILTER = ['semua', 'aktif', 'selesai'] as const;
        type Filter = (typeof DAFTAR_FILTER)[number];

        const PRIORITAS = { RENDAH: 'rendah', TINGGI: 'tinggi' } as const;
        type Prioritas = (typeof PRIORITAS)[keyof typeof PRIORITAS];

        const PENGATURAN = { batasJudul: 80, filterAwal: 'semua' } as const;
        type Pengaturan = typeof PENGATURAN;

        const f: Filter = 'aktif';
        const p: Prioritas = 'tinggi';
        const salah: Prioritas = 'sedang';

        export { f, p, salah };
        export type { Pengaturan };
        `,
        { filename: 'turunan.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        turunan.ts(12,7): error TS2322: Type '"sedang"' is not assignable to type 'Prioritas'.
        `,
      ),
      p(
        'Baca baris 2 dari dalam ke luar. `typeof DAFTAR_FILTER` adalah tipe array itu, yaitu tuple `readonly ["semua", "aktif", "selesai"]` dari sub-bab 7.2. Lalu `[number]` mengambil tipe isinya di posisi mana pun, sehingga hasilnya union ketiga teks itu. Tanda kurung di sekitar `typeof DAFTAR_FILTER` tidak wajib, tetapi membuat urutan bacanya jelas, dan Prettier menambahkannya sendiri.',
      ),
      p(
        "Baris 5 menepati janji di sub-bab 7.2 tentang pengganti `enum`. `keyof typeof PRIORITAS` adalah nama-nama field object itu, yaitu `'RENDAH' | 'TINGGI'`. Indexed access dengan union itu menghasilkan tipe semua nilainya, yaitu `'rendah' | 'tinggi'`. Kalau `PRIORITAS` diberi field `SEDANG` suatu hari, tipe `Prioritas` ikut bertambah tanpa disentuh. Baris 8 memperlihatkan pemakaian paling sederhana, yaitu mengambil seluruh bentuk sebuah object konstanta sebagai tipe.",
      ),

      h2('Saat includes ditolak'),
      code(
        'ts',
        `
        const DAFTAR_FILTER = ['semua', 'aktif', 'selesai'] as const;
        type Filter = (typeof DAFTAR_FILTER)[number];

        const dariSelect: string = 'selesai';
        console.log(DAFTAR_FILTER.includes(dariSelect));

        function filterSah(x: string): x is Filter {
          return (DAFTAR_FILTER as readonly string[]).includes(x);
        }

        if (filterSah(dariSelect)) {
          const f: Filter = dariSelect;
          console.log('sah:', f);
        }
        `,
        { filename: 'sertakan.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        sertakan.ts(5,36): error TS2345: Argument of type 'string' is not assignable to parameter of type '"selesai" | "semua" | "aktif"'.
        $ node sertakan.ts
        true
        sah: selesai
        `,
      ),
      p(
        'Ini salah satu kejutan yang paling sering ditemui. Memeriksa apakah teks dari `<select>` termasuk daftar filter terasa wajar dilakukan dengan `includes`, dan JavaScript menjalankannya dengan benar. Tetapi `tsc` menolak baris 5. Array `as const` hanya mau menerima anggotanya sendiri sebagai argumen `includes`, sedangkan `dariSelect` bertipe `string` umum. Perhatikan juga urutan anggota union di pesan itu berbeda dari urutan tulisannya. TypeScript bebas menyusun ulang anggota union saat menampilkannya, dan artinya tetap sama.',
      ),
      p(
        'Function `filterSah` adalah jalan keluarnya. Ia memakai bentuk `x is Filter` yang kamu temui di studi kasus sub-bab 7.4, sehingga di dalam `if`, `dariSelect` menyempit menjadi `Filter`. Di dalamnya, `DAFTAR_FILTER as readonly string[]` melebarkan tipe array itu menjadi daftar teks biasa supaya `includes` mau menerima `string`. Ini salah satu keadaan langka ketika `as` aman, karena arahnya melebarkan, bukan menyempitkan. Daftar teks tertentu memang selalu juga daftar teks. Bab 8 membahas function pemeriksa seperti ini lebih lengkap.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Semua yang berhubungan dengan filter dikumpulkan di satu file. Nama filter hanya ditulis di baris 1, dan semua yang lain diturunkan darinya.',
      ),
      code(
        'ts',
        `
        export const DAFTAR_FILTER = ['semua', 'aktif', 'selesai'] as const;
        export type Filter = (typeof DAFTAR_FILTER)[number];

        export const LABEL: Record<Filter, string> = {
          semua: 'Semua tugas',
          aktif: 'Belum selesai',
          selesai: 'Sudah selesai',
        };

        export function judulHalaman(filter: Filter): string {
          switch (filter) {
            case 'semua':
              return 'Daftar tugas';
            case 'aktif':
              return 'Yang perlu dikerjakan';
            case 'selesai':
              return 'Arsip';
            default: {
              const belumDitangani: never = filter;
              throw new Error(\`Filter belum ditangani: \${belumDitangani}\`);
            }
          }
        }
        `,
        { filename: 'filter.ts' },
      ),
      code(
        'ts',
        `
        import { DAFTAR_FILTER, LABEL, judulHalaman } from './filter.ts';

        for (const f of DAFTAR_FILTER) {
          console.log(\`<option value="\${f}">\${LABEL[f]}</option>\`, '|', judulHalaman(f));
        }
        `,
        { filename: 'menu.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node menu.ts
        <option value="semua">Semua tugas</option> | Daftar tugas
        <option value="aktif">Belum selesai</option> | Yang perlu dikerjakan
        <option value="selesai">Sudah selesai</option> | Arsip
        `,
      ),
      p(
        'Array dipakai saat program berjalan untuk membuat pilihan menu. Tipe `Filter` diturunkan darinya untuk pemeriksaan. `Record<Filter, string>` dari sub-bab 7.5 memastikan setiap filter punya label, dan pengaman `never` dari sub-bab 6.7 memastikan `switch` lengkap. Sekarang tambahkan filter `terhapus` hanya di baris 1, lalu periksa.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        filter.ts(4,14): error TS2741: Property 'terhapus' is missing in type '{ semua: string; aktif: string; selesai: string; }' but required in type 'Record<"semua" | "aktif" | "selesai" | "terhapus", string>'.
        filter.ts(19,13): error TS2322: Type '"terhapus"' is not assignable to type 'never'.
        `,
        {
          caption:
            "Setelah baris 1 diganti menjadi ['semua', 'aktif', 'selesai', 'terhapus'] as const.",
        },
      ),
      p(
        'Satu perubahan, dua tempat yang ditunjuk. Tabel label kekurangan `terhapus`, dan `switch` belum menanganinya. Pesan pertama bahkan menampilkan isi tipe `Filter` yang baru, lengkap dengan empat anggota, padahal tidak ada yang mengubah tipe itu dengan tangan. Setelah kedua tempat diperbaiki, menu otomatis punya pilihan keempat, karena menu dibuat dari array yang sama. Tidak ada lagi daftar yang bisa tertinggal.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Argument of type '\"judull\"' is not assignable to parameter of type 'keyof Tugas'`",
            'Nama field salah ketik di function yang memakai `keyof`',
            'Perbaiki nama field-nya',
          ],
          [
            '`Argument of type \'string\' is not assignable to parameter of type \'"selesai" | "semua" | "aktif"\'` di `includes`',
            'Array `as const` hanya menerima anggotanya sendiri',
            'Tulis function pemeriksa berbentuk `x is Filter`',
          ],
          [
            "`Property 'terhapus' is missing ... Record<...>`",
            'Daftar bertambah, tetapi tabel pemetaannya belum',
            'Tambahkan kunci yang disebut',
          ],
          [
            "`Type '\"terhapus\"' is not assignable to type 'never'`",
            'Daftar bertambah, tetapi sebuah `switch` belum menanganinya',
            'Tambahkan `case` untuk anggota baru',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis daftar nilai dan tipenya terpisah',
            'Keduanya terbaca jelas',
            'Begitu salah satunya berubah, yang lain tertinggal tanpa peringatan',
          ],
          [
            'Lupa `as const` sebelum menurunkan tipe dari array',
            'Array-nya sudah berisi teks tertentu',
            'Tanpa `as const`, `[number]` menghasilkan `string`, bukan union teks-teks itu',
          ],
          [
            'Menyamakan `typeof` di tipe dengan `typeof` di JavaScript',
            'Namanya sama',
            'Yang satu menghasilkan tipe saat memeriksa, yang lain menghasilkan teks saat berjalan',
          ],
          [
            'Memaksa `includes` dengan `dariSelect as Filter`',
            'Error-nya hilang',
            'Itu menyempitkan tanpa memeriksa. Melebarkan array menjadi `readonly string[]` aman, menyempitkan nilai tidak',
          ],
          [
            'Memakai `string` untuk parameter nama field',
            'Lebih fleksibel',
            'Salah ketik nama field lolos. `keyof` menolaknya',
          ],
        ],
      ),
      p(
        'Baris kedua sering membuat bingung karena kodenya terlihat hampir benar. Coba sendiri dengan menghapus `as const` dari `DAFTAR_FILTER`, lalu jalankan trik `.d.ts` dari sub-bab 6.3. File hasilnya menulis `declare const DAFTAR_FILTER: string[]`, artinya `Filter` kini hanyalah `string`, dan semua pemeriksaan di studi kasus ikut lenyap.',
      ),
      callout(
        'tip',
        'Tulis daftarnya, turunkan tipenya',
        'Untuk pilihan yang juga dibutuhkan saat program berjalan, seperti isi menu atau validasi, tulis daftarnya sebagai array `as const`, lalu turunkan tipenya dengan `[number]`. Untuk pilihan yang hanya dibutuhkan sebagai tipe, cukup tulis literal union biasa.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        '`typeof` di posisi tipe mengambil tipe dari sebuah nilai.',
        '`keyof T` menghasilkan union nama-nama field T, dan `K extends keyof T` membatasi parameter ke nama field yang sah.',
        "`T['judul']` mengambil tipe sebuah field, dan `[number]` mengambil tipe isi array.",
        '`(typeof DAFTAR)[number]` pada array `as const` menghasilkan union semua isinya.',
        '`includes` pada array `as const` hanya menerima anggotanya. Pakai function pemeriksa `x is Tipe`.',
        'Tulis daftar sekali, lalu turunkan tipe, label, dan pemeriksaan darinya.',
      ),
      references(
        {
          label: 'Keyof Type Operator',
          href: 'https://www.typescriptlang.org/docs/handbook/2/keyof-types.html',
          source: 'TypeScript',
          note: 'Cara keyof menghasilkan union nama field.',
        },
        {
          label: 'Typeof Type Operator',
          href: 'https://www.typescriptlang.org/docs/handbook/2/typeof-types.html',
          source: 'TypeScript',
          note: 'Bedanya typeof di posisi tipe dengan typeof JavaScript.',
        },
        {
          label: 'Indexed Access Types',
          href: 'https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html',
          source: 'TypeScript',
          note: 'Mengambil tipe field dengan kurung siku, termasuk bentuk [number] untuk isi array.',
        },
      ),
    ],
  ),
  written(
    'class-dengan-typescript',
    'Class dengan TypeScript',
    21,
    'Apa yang ditambahkan TypeScript pada class dari bab 2, kenapa private milik TypeScript berbeda dari # milik JavaScript, dan fitur class mana yang ditolak Node.',
    [
      p(
        'Di bab 2 kamu merombak To-Do List menjadi class `Tugas` dengan field privat `#id`, `#judul`, dan `#selesai`, lalu getter untuk membacanya. Di internet kamu menemukan contoh TypeScript yang menulis hal serupa dengan kata `private`, dan contoh lain yang lebih pendek lagi, yaitu `constructor(private judul: string) {}`. Mana yang sebaiknya dipakai, dan apakah kode bab 2 perlu ditulis ulang?',
      ),
      p(
        'Kabar baiknya, class bab 2 hampir siap menjadi TypeScript. Sub-bab ini membahas apa saja yang ditambahkan TypeScript pada class, yaitu tipe untuk field, `readonly`, `private`, dan `implements`. Lalu dibahas perbedaan penting antara `private` dan `#`, serta satu bentuk singkat yang populer di internet tetapi ditolak Node.',
      ),
      p(
        'Bayangkan dua cara mengunci laci meja. Cara pertama menempel kertas bertuliskan "pribadi, jangan dibuka". Orang yang sopan tidak akan membukanya, tetapi lacinya sendiri tidak terkunci. Cara kedua memasang kunci sungguhan. `private` adalah kertas itu, dan `#` adalah kuncinya. Batas analoginya, kertas `private` dibaca dan dihormati oleh `tsc`, jadi ia tetap berguna selama semua kode diperiksa. Masalahnya baru muncul pada kode yang tidak diperiksa, atau saat object dicetak dan dikirim keluar.',
      ),

      terms(
        {
          term: 'class field',
          meaning:
            'Variabel milik setiap object yang dibuat dari sebuah class, dibaca "klas fild". Di TypeScript, setiap field harus dideklarasikan di badan class, misalnya `judul: string;`, sebelum boleh diisi lewat `this.judul`. Mengisi field yang tidak pernah dideklarasikan ditolak dengan `Property \'id\' does not exist`.',
        },
        {
          term: 'access modifier',
          meaning:
            'Kata di depan field atau method yang mengatur siapa yang boleh memakainya, dibaca "akses modifaier". TypeScript punya `public` untuk semua orang, `private` untuk class itu sendiri, dan `protected` untuk class itu beserta turunannya. Ketiganya hanya diperiksa `tsc` dan dibuang saat program berjalan.',
        },
        {
          term: '# private field',
          meaning:
            'Field privat milik JavaScript sendiri, ditulis dengan tanda pagar di depan nama, seperti `#judul`, yang sudah kamu pakai di bab 2. Berbeda dari `private` milik TypeScript, field ini benar-benar tidak bisa dibaca dari luar class saat program berjalan, tidak ikut tercetak oleh `JSON.stringify`, dan tidak muncul di `Object.keys`.',
        },
        {
          term: 'strictPropertyInitialization',
          meaning:
            'Bagian dari mode ketat yang mewajibkan setiap field diisi, baik di deklarasinya maupun di constructor, dibaca "strik properti inisyalaiseisyen". Field yang dideklarasikan tetapi tidak pernah diisi ditolak, karena saat dibaca isinya `undefined` padahal tipenya mengaku teks.',
        },
        {
          term: 'implements',
          meaning:
            'Kata kunci untuk menyatakan bahwa sebuah class memenuhi bentuk sebuah `interface` atau `type`, dibaca "implemen". Contohnya `class DaftarTugas implements BisaDiringkas`. `tsc` lalu memeriksa bahwa class itu benar-benar punya semua yang dijanjikan. Ini pemeriksaan saja, tidak menambah apa pun ke class.',
        },
        {
          term: 'parameter property',
          meaning:
            'Bentuk singkat yang membuat field langsung dari parameter constructor, seperti `constructor(readonly id: string) {}`, dibaca "parameter properti". Bentuk ini populer di contoh lama, tetapi ia menghasilkan kode baru saat program berjalan, sehingga ditolak Node dan ditolak `tsc` lewat `erasableSyntaxOnly`, sama seperti `enum` di sub-bab 6.2.',
        },
      ),

      h2('Field wajib dideklarasikan dan diisi'),
      code(
        'ts',
        `
        class Tugas {
          judul: string;
          selesai: boolean;
          catatan: string;

          constructor(judul: string) {
            this.id = crypto.randomUUID();
            this.judul = judul.trim();
            this.selesai = false;
          }
        }

        console.log(new Tugas('Belajar closure'));
        `,
        { filename: 'deklarasi.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        deklarasi.ts(4,3): error TS2564: Property 'catatan' has no initializer and is not definitely assigned in the constructor.
        deklarasi.ts(7,10): error TS2339: Property 'id' does not exist on type 'Tugas'.
        `,
      ),
      p(
        "Di JavaScript, menulis `this.id = ...` di constructor langsung membuat field baru. Di TypeScript, field harus dideklarasikan lebih dulu di badan class, sehingga baris 7 ditolak. Kebalikannya juga diperiksa. `catatan` dideklarasikan bertipe `string`, tetapi tidak pernah diisi, sehingga setiap object `Tugas` akan punya `catatan` berisi `undefined`. Mode ketat menolaknya lewat `TS2564`. Perbaikannya salah satu dari tiga, yaitu isi di constructor, beri nilai awal seperti `catatan = ''`, atau jadikan opsional dengan `catatan?: string`.",
      ),

      h2('private atau #'),
      code(
        'ts',
        `
        class TugasA {
          private judul: string;
          constructor(judul: string) {
            this.judul = judul;
          }
        }

        class TugasB {
          #judul: string;
          constructor(judul: string) {
            this.#judul = judul;
          }
        }

        const a = new TugasA('Belajar closure');
        const b = new TugasB('Latihan reduce');

        console.log(a.judul);
        console.log(a['judul']);
        console.log(a, b, JSON.stringify(a), JSON.stringify(b));
        `,
        { filename: 'privat.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        privat.ts(18,15): error TS2341: Property 'judul' is private and only accessible within class 'TugasA'.
        $ node privat.ts
        Belajar closure
        Belajar closure
        TugasA { judul: 'Belajar closure' } TugasB {} {"judul":"Belajar closure"} {}
        `,
      ),
      p(
        "Keduanya terlihat sama saat ditulis, tetapi perilakunya berbeda. `tsc` menolak `a.judul` di baris 18 karena field itu `private`. Tetapi baris 19, `a['judul']` dengan kurung siku, lolos. Itu pintu darurat yang sengaja disediakan TypeScript. Lalu lihat keluaran Node. Kedua baris mencetak judulnya, karena `private` dibuang saat berjalan. Baris terakhir lebih penting lagi. `console.log` dan `JSON.stringify` menampilkan isi field `private`, sedangkan `TugasB` dengan `#judul` tampil kosong di keduanya.",
      ),
      p(
        'Untuk class milik aplikasi sendiri, pakai `#`, seperti di bab 2. Ia benar-benar privat saat berjalan, dan TypeScript memeriksanya juga. `private` masih sering kamu temui di kode orang lain dan di contoh lama, jadi kenali artinya, tetapi jangan mengandalkannya untuk menyembunyikan data yang akan dicetak atau dikirim ke server.',
      ),

      h2('Bentuk singkat yang ditolak Node'),
      code(
        'ts',
        `
        class Tugas {
          constructor(
            readonly id: string,
            public judul: string,
          ) {}
        }

        console.log(new Tugas('a1', 'Belajar closure'));
        `,
        { filename: 'parameter-properti.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        parameter-properti.ts(3,5): error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
        parameter-properti.ts(4,5): error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
        $ node parameter-properti.ts
        file:///home/kamu/belajar-ts/parameter-properti.ts:3
          constructor(
            readonly id: string,
                     ^^^^^^^^^^
            public judul: string,

        SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript parameter property is not supported in strip-only mode
        `,
        {
          caption:
            'Keluaran node dipotong. Baris run_main di atas dan baris stack di bawah milik Node sendiri.',
        },
      ),
      p(
        'Kata `readonly` dan `public` di depan parameter constructor membuat TypeScript menambahkan baris `this.id = id` dan `this.judul = judul` secara diam-diam. Itu kode baru yang tidak ada di file aslinya, dan Node tidak mau membuatnya, persis seperti `enum`. Kalau kamu menemukan bentuk ini di contoh internet, tulis ulang dengan deklarasi field biasa dan pengisian di constructor.',
      ),

      h2('implements'),
      code(
        'ts',
        `
        interface BisaDiringkas {
          ringkasan(): { total: number; selesai: number };
        }

        class DaftarTugas implements BisaDiringkas {
          #item: { judul: string; selesai: boolean }[] = [];

          tambah(judul: string): void {
            this.#item.push({ judul, selesai: false });
          }
        }

        export {};
        `,
        { filename: 'implementasi.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        implementasi.ts(5,7): error TS2420: Class 'DaftarTugas' incorrectly implements interface 'BisaDiringkas'.
          Property 'ringkasan' is missing in type 'DaftarTugas' but required in type 'BisaDiringkas'.
        `,
      ),
      p(
        '`implements BisaDiringkas` adalah janji bahwa class ini punya method `ringkasan` dengan bentuk tertentu. Janji itu belum ditepati, dan `tsc` menyebut method yang kurang. Berbeda dari `extends` di bab 2, `implements` tidak mewarisi apa pun. Ia hanya meminta `tsc` memeriksa bentuk class terhadap bentuk yang dijanjikan.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Class `Tugas` dari praktik bab 2 disalin apa adanya ke file `.ts`. Satu-satunya perubahan adalah kata `export` di depan `class`, supaya bisa dipakai file lain.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        tugas-awal.ts(4,15): error TS7006: Parameter 'judul' implicitly has an 'any' type.
        tugas-awal.ts(18,13): error TS7006: Parameter 'baru' implicitly has an 'any' type.
        `,
      ),
      p(
        'Hanya dua error, keduanya parameter tanpa tipe. Field `#id`, `#judul`, dan `#selesai` yang ditulis tanpa tipe di bab 2 tidak dipersoalkan, karena TypeScript menebak tipe field dari nilai yang diisikan di constructor. `#judul` diisi teks, jadi ia bertipe `string`, dan mengisinya dengan angka di method lain akan ditolak. Kode bab 2 yang memakai `#` sejak awal ternyata sudah sangat dekat dengan TypeScript. Ini versi lengkapnya, dengan tipe yang ditulis supaya kontraknya terbaca.',
      ),
      code(
        'ts',
        `
        export type TugasJson = { id: string; judul: string; selesai: boolean };

        export class Tugas {
          readonly #id: string;
          #judul: string;
          #selesai = false;

          constructor(judul: string) {
            const bersih = judul.trim();
            if (bersih.length === 0) throw new Error('Judul tugas tidak boleh kosong');

            this.#id = crypto.randomUUID();
            this.#judul = bersih;
          }

          get id(): string { return this.#id; }
          get judul(): string { return this.#judul; }
          get selesai(): boolean { return this.#selesai; }

          toggle(): this { this.#selesai = !this.#selesai; return this; }

          ubahJudul(baru: string): this {
            const bersih = baru.trim();
            if (bersih.length === 0) throw new Error('Judul tugas tidak boleh kosong');
            this.#judul = bersih;
            return this;
          }

          toJSON(): TugasJson {
            return { id: this.#id, judul: this.#judul, selesai: this.#selesai };
          }
        }
        `,
        { filename: 'tugas.ts' },
      ),
      p(
        'Ada tiga tambahan yang layak diperhatikan. `readonly #id` membuat `tsc` menolak setiap upaya mengubah id, bahkan dari dalam class. Tipe kembalian `this` pada `toggle` dan `ubahJudul` berarti method itu mengembalikan object yang sama, sehingga pemanggilan berantai seperti `t.toggle().ubahJudul(...)` tetap diperiksa. `toJSON` mengembalikan `TugasJson`, bentuk data polos yang aman dikirim keluar, karena field `#` tidak akan pernah ikut tercetak.',
      ),
      code(
        'ts',
        `
        import { Tugas } from './tugas.ts';

        const t = new Tugas('  Belajar closure  ');
        t.toggle().ubahJudul('Belajar closure lagi');

        console.log(t.judul, t.selesai);
        console.log(JSON.stringify(t).length > 0, Object.keys(t));
        t.judul = 'Coba ganti';
        `,
        { filename: 'pakai.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        pakai.ts(8,3): error TS2540: Cannot assign to 'judul' because it is a read-only property.
        $ node pakai.ts
        Belajar closure lagi true
        true []
        file:///home/kamu/belajar-ts/pakai.ts:8
        t.judul = 'Coba ganti';
                ^

        TypeError: Cannot set property judul of #<Tugas> which has only a getter
        `,
        { caption: 'Baris stack di bawah TypeError dipotong.' },
      ),
      p(
        'Getter tanpa setter dianggap `readonly` oleh TypeScript, sehingga baris 8 ditolak `tsc`. Kali ini perlindungannya juga ada saat berjalan. Node menolak mengisi properti yang hanya punya getter dengan `TypeError`. `Object.keys(t)` menghasilkan array kosong, bukti bahwa field `#` benar-benar tersembunyi. Dua lapis perlindungan, satu dari TypeScript dan satu dari JavaScript, tanpa satu baris kode tambahan.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Property 'id' does not exist on type 'Tugas'` di dalam constructor",
            'Field diisi tanpa dideklarasikan di badan class',
            'Tambahkan deklarasi, misalnya `id: string;` atau `#id: string;`',
          ],
          [
            "`Property 'catatan' has no initializer and is not definitely assigned in the constructor`",
            'Field dideklarasikan tetapi tidak pernah diisi',
            'Isi di constructor, beri nilai awal, atau jadikan opsional',
          ],
          [
            "`Property 'judul' is private and only accessible within class 'TugasA'`",
            'Field `private` dibaca dari luar class',
            'Sediakan getter, atau pertimbangkan apakah field itu memang harus privat',
          ],
          [
            '`TS1294` dan `parameter property is not supported in strip-only mode`',
            'Bentuk singkat `constructor(readonly id: string)`',
            'Tulis deklarasi field biasa dan isi di constructor',
          ],
          [
            "`Class 'X' incorrectly implements interface 'Y'`",
            'Class belum punya semua yang dijanjikan lewat `implements`',
            'Tambahkan method atau field yang disebut di baris menjorok',
          ],
          [
            '`Cannot set property judul of #<Tugas> which has only a getter`',
            'Mengisi properti yang hanya punya getter, saat berjalan',
            'Pakai method pengubah seperti `ubahJudul`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `private` untuk menyembunyikan data',
            'Namanya privat dan `tsc` menolak akses dari luar',
            'Saat berjalan field itu terbuka, ikut tercetak `console.log`, dan ikut terkirim lewat `JSON.stringify`',
          ],
          [
            'Menyalin bentuk `constructor(private x: string) {}` dari internet',
            'Lebih pendek',
            'Ditolak `tsc` dengan TS1294 dan ditolak Node saat berjalan',
          ],
          [
            'Mengisi field di constructor tanpa mendeklarasikannya',
            'Di JavaScript bab 2 itu sah',
            'TypeScript mewajibkan deklarasi di badan class',
          ],
          [
            'Menandai field dengan `!` supaya TS2564 hilang',
            'Error-nya langsung lenyap',
            'Itu janji tanpa pemeriksaan bahwa field pasti diisi. Kalau janjinya salah, isinya `undefined`',
          ],
          [
            'Mengira `implements` mewarisi isi dari interface',
            'Mirip `extends`',
            '`implements` hanya memeriksa bentuk. Semua isi tetap harus ditulis sendiri',
          ],
        ],
      ),
      p(
        'Baris pertama paling berbahaya ketika data itu sensitif. Bayangkan class `Pengguna` dengan field `private kataSandi`. `tsc` menolak setiap akses dari luar, dan semuanya terasa aman, sampai seseorang mengirim object itu ke server log dengan `JSON.stringify` dan password ikut tercatat. Dengan `#kataSandi`, field itu tidak akan pernah ikut tercetak.',
      ),
      callout(
        'tip',
        'Pakai # untuk privat, pakai readonly untuk identitas',
        'Untuk class milikmu sendiri, gabungkan dua kebiasaan. Field privat ditulis dengan `#` supaya tersembunyi saat berjalan. Field yang tidak boleh berubah, seperti id, ditandai `readonly` supaya `tsc` menolak setiap upaya mengubahnya.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Field class harus dideklarasikan di badan class, dan mode ketat mewajibkan setiap field diisi.',
        'TypeScript menebak tipe field `#` dari nilai yang diisikan di constructor.',
        '`private`, `protected`, dan `public` hanya diperiksa `tsc`. `#` milik JavaScript benar-benar privat saat berjalan.',
        '`console.log` dan `JSON.stringify` menampilkan field `private`, tetapi tidak menampilkan field `#`.',
        'Parameter property seperti `constructor(readonly id: string)` ditolak Node dan `erasableSyntaxOnly`.',
        '`implements` memeriksa bahwa class memenuhi sebuah bentuk tanpa mewarisi apa pun.',
      ),
      references(
        {
          label: 'Classes',
          href: 'https://www.typescriptlang.org/docs/handbook/2/classes.html',
          source: 'TypeScript',
          note: 'Field, strictPropertyInitialization, readonly, implements, access modifier, dan parameter property.',
        },
        {
          label: 'Classes, bagian Caveats tentang private',
          href: 'https://www.typescriptlang.org/docs/handbook/2/classes.html#caveats',
          source: 'TypeScript',
          note: 'Penjelasan resmi bahwa private hanya berlaku saat memeriksa, beda dengan # milik JavaScript.',
        },
        {
          label: 'Private elements',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements',
          source: 'MDN',
          note: 'Field # yang benar-benar privat saat program berjalan.',
        },
      ),
    ],
  ),
  written(
    'praktik-model-klien-api',
    'Praktik: Memodelkan Data Klien API',
    22,
    'Membangun lapisan data bertipe untuk klien REST API dari bab 5, dari bentuk data server sampai keadaan UI, lalu menjalankannya terhadap API sungguhan.',
    [
      p(
        'Di praktik bab 5, kamu membangun daftar pengguna yang mengambil data dari jsonplaceholder dan menangani empat keadaan UI. Praktik ini menulis ulang bagian datanya dalam TypeScript, memakai semua alat dari bab 7. Bagian yang menggambar ke halaman belum disentuh, karena TypeScript dan DOM baru dibahas di bab 8. Sebagai gantinya, keadaan ditampilkan sebagai teks di terminal, sehingga semuanya bisa dijalankan dengan `node`.',
      ),
      p(
        'Hasil akhirnya lima file kecil di folder `src`, masing-masing dengan satu tugas. Kerjakan di folder `belajar-ts`. Praktik ini mengambil data dari internet, jadi pastikan komputermu tersambung. Data jsonplaceholder tidak pernah berubah, sehingga keluaranmu seharusnya sama persis dengan yang tertulis di sini.',
      ),

      terms(
        {
          term: 'lapisan data',
          meaning:
            'Bagian program yang bertugas mengambil, memeriksa, dan mengubah data, terpisah dari bagian yang menampilkannya. Di praktik ini lapisan data terdiri dari `model.ts`, `validasi.ts`, dan `klien.ts`. Bagian tampilan cukup memanggil `muat` dan menerima keadaan yang sudah rapi.',
        },
        {
          term: 'jsonplaceholder',
          meaning:
            'Layanan API palsu yang gratis untuk latihan, dibaca "jeisen plesholder". Alamat `https://jsonplaceholder.typicode.com/users` mengembalikan sepuluh pengguna contoh dengan isi yang tidak pernah berubah. Kamu sudah memakainya di praktik bab 5.',
        },
        {
          term: 'AbortSignal.timeout',
          meaning:
            'Sinyal pembatal yang otomatis aktif setelah waktu tertentu, dibaca "abort signal taim aut". Dikirim ke `fetch` supaya permintaan yang terlalu lama dibatalkan dengan error bernama `TimeoutError`. Kamu memakainya di bab 5 dengan batas sepuluh detik, ditulis `10_000`.',
        },
      ),

      h2('1. Model, yaitu bentuk dari server dan bentuk milik aplikasi'),
      p(
        'Ambil satu pengguna dari API dan lihat bentuknya. Datanya punya `id`, `name`, `username`, `email`, `address`, `phone`, `website`, dan `company`. Aplikasi hanya butuh empat di antaranya. Ikuti pelajaran sub-bab 7.1, yaitu tulis bentuk dari server dan bentuk milik aplikasi secara terpisah, lalu sediakan satu function pengubah.',
      ),
      code(
        'ts',
        `
        // Bentuk data dari jsonplaceholder, hanya field yang dipakai aplikasi.
        export type PenggunaServer = {
          id: number;
          name: string;
          email: string;
          company: { name: string };
        };

        // Bentuk yang dipakai seluruh aplikasi.
        export type Pengguna = {
          readonly id: number;
          nama: string;
          email: string;
          perusahaan: string;
        };

        export type Keadaan<T> =
          | { status: 'memuat' }
          | { status: 'gagal'; pesan: string }
          | { status: 'berhasil'; data: T[] };

        export function dariServer(p: PenggunaServer): Pengguna {
          return { id: p.id, nama: p.name, email: p.email, perusahaan: p.company.name };
        }
        `,
        { filename: 'src/model.ts' },
      ),
      p(
        '`PenggunaServer` sengaja tidak memuat semua field dari server. Tipe hanya perlu menyebut yang dipakai, dan field lain yang ikut terkirim tidak mengganggu, sesuai aturan sub-bab 6.5. `Pengguna` memakai nama field berbahasa Indonesia dan `readonly id` dari sub-bab 7.2. `Keadaan<T>` adalah discriminated union dari sub-bab 7.3, dibuat generic seperti sub-bab 7.4 supaya bisa dipakai untuk data apa pun, bukan hanya pengguna.',
      ),

      h2('2. Validasi, yaitu memeriksa bentuk sebelum percaya'),
      code(
        'ts',
        `
        import type { PenggunaServer } from './model.ts';

        export function sahPenggunaServer(x: unknown): x is PenggunaServer {
          return (
            typeof x === 'object' &&
            x !== null &&
            'id' in x &&
            typeof x.id === 'number' &&
            'name' in x &&
            typeof x.name === 'string' &&
            'email' in x &&
            typeof x.email === 'string' &&
            'company' in x &&
            typeof x.company === 'object' &&
            x.company !== null &&
            'name' in x.company &&
            typeof x.company.name === 'string'
          );
        }
        `,
        { filename: 'src/validasi.ts' },
      ),
      p(
        "Ini pemeriksa dengan bentuk `x is PenggunaServer` dari studi kasus sub-bab 7.4, diperluas untuk object di dalam object. Setelah `'company' in x` dan pemeriksaan `typeof x.company === 'object'`, TypeScript tahu `x.company` adalah object, sehingga field `name` di dalamnya bisa diperiksa dengan cara yang sama. Panjang memang, tetapi setiap barisnya menjaga satu janji yang ditulis di `PenggunaServer`.",
      ),

      h2('3. Klien, yaitu mengambil data dan menghasilkan keadaan'),
      code(
        'ts',
        `
        import { dariServer } from './model.ts';
        import type { Keadaan, Pengguna } from './model.ts';
        import { sahPenggunaServer } from './validasi.ts';

        export const URL_PENGGUNA = 'https://jsonplaceholder.typicode.com/users';

        async function ambil(alamat: string): Promise<unknown> {
          const res = await fetch(alamat, { signal: AbortSignal.timeout(10_000) });
          if (!res.ok) throw new Error(\`Server balas \${res.status}\`);
          return res.json();
        }

        export async function muat(kata: string, alamat: string = URL_PENGGUNA): Promise<Keadaan<Pengguna>> {
          try {
            const data = await ambil(alamat);
            const isi: unknown[] = Array.isArray(data) ? data : [];
            const semua = isi.filter(sahPenggunaServer).map(dariServer);

            const q = kata.trim().toLowerCase();
            const cocok = q ? semua.filter((p) => p.nama.toLowerCase().includes(q)) : semua;
            return { status: 'berhasil', data: cocok };
          } catch (e) {
            const pesan =
              e instanceof Error && e.name === 'TimeoutError'
                ? 'Server tidak menjawab. Periksa koneksimu lalu coba lagi.'
                : 'Gagal memuat data. Coba lagi sebentar.';
            return { status: 'gagal', pesan };
          }
        }
        `,
        { filename: 'src/klien.ts' },
      ),
      p(
        'Telusuri baris 15 sampai 17, karena di situlah semua pelajaran bertemu. `ambil` mengembalikan `Promise<unknown>`, jujur seperti versi kedua di sub-bab 7.4. Hasilnya langsung disimpan sebagai `unknown[]`, menghindari jebakan `Array.isArray` dari sub-bab 6.7. `filter(sahPenggunaServer)` membuang semua isi yang bentuknya tidak cocok, lalu `map(dariServer)` mengubah sisanya ke bentuk milik aplikasi. Setelah baris 17, sisa function hanya bekerja dengan `Pengguna` yang terbukti sah.',
      ),
      p(
        'Function ini tidak pernah melempar error ke pemanggilnya. Setiap kegagalan diubah menjadi keadaan gagal dengan pesan yang ramah, seperti di bab 5. Variabel `e` di `catch` bertipe `unknown`, jadi diperiksa dengan `instanceof` lebih dulu, pelajaran sub-bab 6.7. Tipe kembalian `Promise<Keadaan<Pengguna>>` menjanjikan bahwa pemanggil selalu menerima salah satu dari tiga keadaan, tidak pernah lebih, tidak pernah kurang.',
      ),

      h2('4. Tampilan, yaitu keadaan menjadi teks'),
      code(
        'ts',
        `
        import type { Keadaan, Pengguna } from './model.ts';

        export function teks(k: Keadaan<Pengguna>): string {
          switch (k.status) {
            case 'memuat':
              return 'Memuat...';
            case 'gagal':
              return \`[gagal] \${k.pesan}\`;
            case 'berhasil':
              if (k.data.length === 0) return 'Tidak ada pengguna yang cocok.';
              return k.data.map((p) => \`\${p.id}. \${p.nama} (\${p.perusahaan})\`).join('\\n');
            default: {
              const belumDitangani: never = k;
              throw new Error(\`Keadaan belum ditangani: \${JSON.stringify(belumDitangani)}\`);
            }
          }
        }
        `,
        { filename: 'src/tampil.ts' },
      ),
      p(
        'Struktur ini sama dengan function `render` di bab 5, hanya hasilnya teks, bukan elemen halaman. Keempat keadaan UI tertangani, dan keadaan kosong tetap varian berhasil dengan data kosong. Pengaman `never` memakai seluruh `k`, bukan hanya `k.status`, karena yang ingin dipastikan habis adalah variannya. Di bab 8, function ini akan diganti dengan versi yang membuat elemen DOM.',
      ),

      h2('5. Jalankan terhadap API sungguhan'),
      code(
        'ts',
        `
        import { muat } from './klien.ts';
        import { teks } from './tampil.ts';

        console.log(teks({ status: 'memuat' }));
        console.log(teks(await muat('lean')));
        console.log(teks(await muat('tidak ada nama ini')));
        console.log(teks(await muat('', 'https://jsonplaceholder.typicode.com/userz')));
        `,
        { filename: 'src/main.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node src/main.ts
        Memuat...
        1. Leanne Graham (Romaguera-Crona)
        Tidak ada pengguna yang cocok.
        [gagal] Gagal memuat data. Coba lagi sebentar.
        `,
      ),
      p(
        'Keempat keadaan muncul berurutan. Baris kedua mencari `lean` dan menemukan Leanne Graham. Baris ketiga mencari nama yang tidak ada dan mendapat keadaan berhasil dengan data kosong. Baris keempat sengaja memakai alamat yang salah ketik, `userz`, sehingga server membalas 404, `ambil` melempar error, dan `muat` mengubahnya menjadi keadaan gagal. Tidak ada satu pun `any` di kelima file ini.',
      ),

      h2('Apa yang baru saja kamu pakai'),
      table(
        ['Sub-bab', 'Dipakai di praktik ini'],
        [
          [
            '7.1 type dan interface',
            'Bentuk dari server dan bentuk milik aplikasi ditulis terpisah, dengan `dariServer` sebagai pengubah',
          ],
          ['7.2 readonly', '`readonly id` pada `Pengguna`'],
          ['7.3 Discriminated union', '`Keadaan` dengan tiga varian dan `switch` di `teks`'],
          [
            '7.4 Generic',
            '`Keadaan<T>`, `Promise<Keadaan<Pengguna>>`, dan `ambil` yang jujur mengembalikan `unknown`',
          ],
          [
            '6.7 unknown dan never',
            '`unknown[]` setelah `Array.isArray`, `instanceof` di `catch`, pengaman `never`',
          ],
        ],
      ),
      checklist(
        'frontend-basic/memodelkan-data-typescript/praktik',
        'Checklist praktik 7.8',
        'Kelima file lolos `npx tsc` tanpa satu error pun',
        'Keluaran `node src/main.ts` menampilkan keempat keadaan seperti di materi',
        'Tidak ada `any` maupun `as` di seluruh lapisan data',
        'Data dari server baru dipakai setelah lolos `sahPenggunaServer`',
        '`muat` tidak pernah melempar error ke pemanggilnya',
        'Latihan tambahan, tambahkan field `username` ke `Pengguna` dan biarkan `tsc` menunjuk setiap tempat yang perlu diubah',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Suatu hari server mulai mengirim pengguna yang baru mendaftar dan belum mengisi perusahaan. Field `company` tidak ada pada pengguna itu. Untuk membandingkan, tim menulis klien kedua yang lebih pendek, yang memaksa tipe dengan `as` alih-alih memvalidasi.',
      ),
      code(
        'ts',
        `
        import { dariServer } from './model.ts';
        import type { Keadaan, Pengguna, PenggunaServer } from './model.ts';

        export async function muatPaksa(alamat: string): Promise<Keadaan<Pengguna>> {
          try {
            const res = await fetch(alamat);
            const data = (await res.json()) as PenggunaServer[];
            return { status: 'berhasil', data: data.map(dariServer) };
          } catch (e) {
            console.log('  log pengembang:', e instanceof Error ? e.message : String(e));
            return { status: 'gagal', pesan: 'Gagal memuat data. Coba lagi sebentar.' };
          }
        }
        `,
        { filename: 'src/klien-paksa.ts' },
      ),
      code(
        'ts',
        `
        import { muat } from './klien.ts';
        import { muatPaksa } from './klien-paksa.ts';
        import { teks } from './tampil.ts';

        // Server mengirim dua pengguna. Pengguna kedua baru mendaftar dan belum mengisi perusahaan.
        const alamat =
          'data:application/json,' +
          JSON.stringify([
            { id: 1, name: 'Leanne Graham', email: 'Sincere@april.biz', company: { name: 'Romaguera-Crona' } },
            { id: 11, name: 'Rina Wulandari', email: 'rina@contoh.id' },
          ]);

        console.log('Dengan as:');
        console.log(teks(await muatPaksa(alamat)));
        console.log('Dengan validasi:');
        console.log(teks(await muat('', alamat)));
        `,
        { filename: 'src/studi.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node src/studi.ts
        Dengan as:
          log pengembang: Cannot read properties of undefined (reading 'name')
        [gagal] Gagal memuat data. Coba lagi sebentar.
        Dengan validasi:
        1. Leanne Graham (Romaguera-Crona)
        `,
      ),
      p(
        'Kedua klien lolos `tsc`. Data server ditirukan dengan URL `data:` dari studi kasus sub-bab 7.4. Dengan `as`, `dariServer` membaca `p.company.name` pada pengguna kedua, menemukan `company` yang tidak ada, dan melempar `TypeError`. Error itu tertangkap `catch`, sehingga seluruh daftar berubah menjadi keadaan gagal. Bayangkan hal yang sama terjadi pada API sungguhan yang berisi sepuluh pengguna. Satu pengguna yang tidak lengkap membuat sembilan pengguna lain yang sah ikut tidak tampil.',
      ),
      p(
        'Dengan validasi, pengguna kedua dibuang oleh `sahPenggunaServer`, dan pengguna pertama tetap tampil. Keputusan ini perlu dipikirkan dengan sadar. Membuang data yang tidak sah memang lebih baik daripada menggagalkan semuanya, tetapi di aplikasi sungguhan biasanya jumlah data yang dibuang juga dicatat, supaya tim tahu server mulai mengirim bentuk yang berbeda. Bab 8 membahas pilihan ini lebih jauh, termasuk kapan memakai library validasi.',
      ),

      h2('Saat error-nya muncul'),
      p('Dua kesalahan ini paling mungkin terjadi saat mengerjakan praktik di atas.'),
      code(
        'text',
        `
        src/klien.ts(20,45): error TS2339: Property 'nama' does not exist on type 'PenggunaServer'.
        src/klien.ts(21,34): error TS2322: Type 'PenggunaServer[]' is not assignable to type 'Pengguna[]'.
          Type 'PenggunaServer' is missing the following properties from type 'Pengguna': nama, perusahaan
        `,
        { caption: 'Baris 17 klien.ts ditulis tanpa .map(dariServer).' },
      ),
      p(
        'Lupa memanggil `dariServer`. Daftar yang dihasilkan masih berbentuk dari server, sehingga `p.nama` di baris 20 tidak ada, karena namanya masih `name`. Baris 21 menyebut field yang hilang satu per satu. Keduanya muncul jauh dari baris 17 yang sebenarnya lupa, jadi ingat kebiasaan dari sub-bab 6.7, cari sumbernya ke atas.',
      ),
      code(
        'text',
        `
        src/klien.ts(17,53): error TS2345: Argument of type '(p: PenggunaServer) => Pengguna' is not assignable to parameter of type '(value: unknown, index: number, array: unknown[]) => Pengguna'.
          Types of parameters 'p' and 'value' are incompatible.
            Type 'unknown' is not assignable to type 'PenggunaServer'.
        `,
        { caption: 'Tipe kembalian sahPenggunaServer ditulis boolean, bukan x is PenggunaServer.' },
      ),
      p(
        'Pesan ini panjang, tetapi baris paling dalam menjelaskannya. Kalau pemeriksa hanya mengembalikan `boolean`, `filter` tidak tahu bahwa isi yang lolos berbentuk `PenggunaServer`, sehingga hasilnya tetap `unknown[]`. `dariServer` lalu menolak menerima `unknown`. Tulisan `x is PenggunaServer` itulah yang menyampaikan hasil pemeriksaan kepada TypeScript.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Type 'PenggunaServer' is missing the following properties from type 'Pengguna'`",
            'Data server dipakai tanpa diubah dengan `dariServer`',
            'Tambahkan `.map(dariServer)` setelah validasi',
          ],
          [
            "`Type 'unknown' is not assignable to type 'PenggunaServer'` di `map`",
            'Pemeriksa mengembalikan `boolean`, bukan `x is PenggunaServer`',
            'Ubah tipe kembalian pemeriksa menjadi `x is PenggunaServer`',
          ],
          [
            '`[gagal]` padahal sebagian besar data sah',
            'Klien memakai `as` sehingga satu data rusak menggagalkan semuanya',
            'Validasi setiap isi dan buang yang tidak sah',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai bentuk dari server di seluruh aplikasi',
            'Tidak perlu menulis function pengubah',
            'Setiap perubahan nama field di server menjalar ke seluruh aplikasi',
          ],
          [
            'Menulis tipe untuk semua field dari server',
            'Supaya lengkap',
            'Hanya field yang dipakai yang perlu ditulis dan divalidasi. Sisanya hanya menambah pemeriksaan tanpa guna',
          ],
          [
            'Memaksa hasil `res.json()` dengan `as`',
            'Lebih pendek, dan datanya biasanya benar',
            'Satu data rusak membuat seluruh daftar gagal, seperti di studi kasus',
          ],
          [
            'Membiarkan `muat` melempar error ke tampilan',
            'Tampilan bisa menangkapnya sendiri',
            'Setiap pemanggil harus ingat `try`. Mengembalikan keadaan gagal membuatnya mustahil terlupa',
          ],
          [
            'Menulis pemeriksa dengan tipe kembalian `boolean`',
            'Function itu memang mengembalikan true atau false',
            'TypeScript tidak tahu apa yang diperiksa. Tulis `x is Tipe`',
          ],
        ],
      ),
      p(
        'Baris pertama adalah keputusan yang paling menentukan bentuk aplikasimu dalam jangka panjang. Dengan bentuk dari server dan bentuk milik aplikasi yang terpisah, perubahan di server hanya menyentuh `model.ts` dan `validasi.ts`. Seluruh sisa aplikasi tidak tahu dan tidak perlu tahu.',
      ),
      callout(
        'tip',
        'Satu pintu masuk untuk data dari luar',
        'Pastikan hanya ada satu tempat yang memanggil `fetch` dan `res.json()` untuk setiap jenis data, yaitu klien seperti `muat`. Dengan begitu validasi cukup ditulis sekali, dan tidak ada jalan lain bagi data yang belum diperiksa untuk masuk ke aplikasi.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Tulis bentuk dari server dan bentuk milik aplikasi secara terpisah, dan sediakan satu function pengubah.',
        'Data dari server dianggap `unknown`, divalidasi dengan pemeriksa berbentuk `x is Tipe`, lalu diubah ke bentuk aplikasi.',
        '`Keadaan<T>` generic membuat satu discriminated union bisa dipakai untuk data apa pun.',
        'Klien yang baik tidak melempar error ke pemanggilnya, melainkan mengembalikan keadaan gagal.',
        'Memaksa data dengan `as` membuat satu data rusak menggagalkan seluruh daftar.',
      ),
      references(
        {
          label: 'Narrowing, bagian Using type predicates',
          href: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates',
          source: 'TypeScript',
          note: 'Bentuk x is Tipe yang membuat filter menghasilkan daftar bertipe.',
        },
        {
          label: 'Using the Fetch API',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
          source: 'MDN',
          note: 'Memeriksa res.ok dan membaca JSON, seperti di function ambil.',
        },
        {
          label: 'AbortSignal: timeout() static method',
          href: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static',
          source: 'MDN',
          note: 'Batas waktu permintaan dan error TimeoutError yang ditangani di muat.',
        },
      ),
    ],
  ),
];
