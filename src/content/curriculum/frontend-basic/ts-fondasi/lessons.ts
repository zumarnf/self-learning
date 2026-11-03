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
 * Frontend Basic — Chapter 6, TypeScript foundations.
 *
 * Every command output and error message below was produced by running the example with
 * TypeScript 6.0.3 and Node 26.5.0 (plans/typescript-frontend-basic/keluaran/). The examples
 * continue the To-Do List from chapters 1 to 5 so the reader types code they already know.
 */
export const lessons: LessonDraft[] = [
  written(
    'kenapa-typescript',
    'Kenapa TypeScript',
    21,
    'Bug yang diam di JavaScript, cara TypeScript menangkapnya sebelum kode dijalankan, dan hal yang tetap tidak bisa ia tangkap.',
    [
      p(
        'Bayangkan To-Do List buatanmu dari bab 1 sampai 5 sudah dipakai setiap hari. Kamu mencentang satu tugas, tetapi ringkasan di bawah daftar tetap menulis nol tugas selesai. Tidak ada pesan merah di Console, tidak ada yang berhenti, dan semua tombol masih bekerja. Satu jam kemudian penyebabnya ketemu, yaitu satu salah ketik kecil. Di dalam fungsi ringkasan tertulis `t.selesia`, padahal nama field-nya `selesai`.',
      ),
      p(
        'JavaScript tidak salah di sini. Membaca property yang tidak ada memang menghasilkan `undefined`, dan `filter` menganggap `undefined` sebagai salah. Masalahnya, tidak ada yang memberitahumu bahwa property bernama `selesia` tidak pernah ada. Bab ini memperkenalkan TypeScript, bahasa yang memberitahumu hal seperti itu sebelum programnya dijalankan.',
      ),
      p(
        'Cara kerjanya mirip pemeriksa ejaan di aplikasi pengolah kata. Garis merah muncul di bawah kata yang salah eja saat kamu masih mengetik, jauh sebelum suratnya dicetak dan dikirim. Batas analoginya perlu diingat sejak awal. Pemeriksa ejaan tidak tahu apakah isi suratmu benar, ia hanya tahu ejaannya. TypeScript juga begitu. Ia memeriksa apakah bentuk data dan cara memakainya cocok, bukan apakah logika programmu sesuai dengan yang kamu inginkan.',
      ),

      terms(
        {
          term: 'TypeScript',
          meaning:
            'Bahasa pemrograman buatan Microsoft yang berisi seluruh JavaScript ditambah cara menuliskan tipe, dibaca "taip skrip". File-nya berakhiran `.ts`. Sebelum dijalankan, semua tulisan tipe dibuang sehingga yang tersisa adalah JavaScript biasa. Contohnya `const judul: string = "Belajar"`, yang bagian `: string`-nya tidak ada lagi saat program berjalan.',
        },
        {
          term: 'type (tipe)',
          meaning:
            'Keterangan tentang bentuk sebuah nilai, misalnya teks, angka, true atau false, atau object yang punya field tertentu. Di TypeScript, tipe ditulis setelah titik dua, seperti `selesai: boolean`. Kamu sudah bertemu kata ini di bab 1 lewat `typeof`, yang menjawab tipe sebuah nilai saat program berjalan. Bedanya, TypeScript memakai tipe untuk memeriksa kode sebelum program berjalan.',
        },
        {
          term: 'static type checking',
          meaning:
            'Pemeriksaan tipe dengan cara membaca kode tanpa menjalankannya, dibaca "stetik taip ceking". Kata static berarti diam, yaitu programnya tidak dijalankan sama sekali. Di sub-bab ini pemeriksaan itu dilakukan perintah `npx tsc`, yang menemukan salah ketik `selesia` tanpa satu baris pun dieksekusi.',
        },
        {
          term: 'runtime',
          meaning:
            'Saat program benar-benar berjalan, dibaca "ran taim". Pesan seperti `TypeError: judul.trim is not a function` adalah error runtime, karena baru muncul ketika baris itu dieksekusi. Kalau baris itu kebetulan tidak dijalankan saat kamu mencoba, error-nya juga tidak pernah terlihat, dan pengguna yang pertama kali menemukannya.',
        },
        {
          term: 'type error',
          meaning:
            'Laporan dari TypeScript bahwa sebuah nilai dipakai dengan cara yang tidak cocok dengan tipenya, dibaca "taip error". Bentuknya selalu dimulai nama file dan posisi, misalnya `ringkasan.ts(10,42): error TS2551`. Type error berbeda dari error runtime. Program yang masih punya type error tetap bisa dijalankan, dan sub-bab 6.2 membuktikannya.',
        },
        {
          term: 'superset',
          meaning:
            'Himpunan yang berisi seluruh anggota himpunan lain dan masih punya tambahan, dibaca "supersèt". TypeScript disebut superset JavaScript karena kode JavaScript yang benar hampir selalu juga kode TypeScript yang sah. Karena itu semua yang kamu pelajari di bab 1 sampai 5, dari `map` sampai `fetch`, tetap berlaku tanpa diubah.',
        },
        {
          term: 'tsc',
          meaning:
            'Singkatan dari TypeScript compiler, dibaca "ti es si". Program yang membaca file `.ts`, memeriksa tipenya, lalu melaporkan setiap type error yang ia temukan. Di bab ini ia dijalankan lewat `npx tsc`. Cara memasangnya dibahas di sub-bab 6.2, jadi untuk sekarang cukup perhatikan keluarannya.',
        },
      ),

      h2('Bug yang diam'),
      p(
        'Mulai dari kode JavaScript yang menyimpan salah ketik dari pembuka tadi. Datanya tiga tugas, dan satu di antaranya sudah selesai.',
      ),
      code(
        'js',
        `
        const daftar = [
          { judul: 'Belajar closure', selesai: true },
          { judul: 'Latihan reduce', selesai: false },
          { judul: 'Baca bab 2', selesai: false },
        ];

        function ringkasan(daftar) {
          const selesai = daftar.filter((t) => t.selesia).length;
          return { total: daftar.length, selesai, aktif: daftar.length - selesai };
        }

        console.log(ringkasan(daftar));
        `,
        { filename: 'ringkasan.js' },
      ),
      code(
        'bash',
        `
        $ node ringkasan.js
        { total: 3, selesai: 0, aktif: 3 }
        `,
      ),
      p(
        'Programnya selesai dengan normal dan mencetak hasil yang salah. Satu tugas jelas sudah selesai, tetapi ringkasan menulis nol. Yang terjadi di dalam `filter` adalah ini. Untuk setiap tugas, `t.selesia` dibaca, dan karena property itu tidak ada, hasilnya `undefined`. Nilai `undefined` dianggap salah, sehingga tidak ada satu tugas pun yang lolos. Tidak ada aturan JavaScript yang dilanggar, jadi tidak ada yang mengeluh.',
      ),
      p(
        'Bug seperti ini yang paling mahal. Bug yang membuat program berhenti setidaknya terlihat. Bug yang diam menghasilkan angka salah yang tampak masuk akal, dan bisa bertahan berminggu-minggu sebelum ada yang curiga.',
      ),

      h2('Bug yang meledak terlambat'),
      p(
        'Jenis kedua adalah bug yang memang menghasilkan error, tetapi baru saat baris yang salah benar-benar dijalankan.',
      ),
      code(
        'js',
        `
        function buatTugas(judul) {
          return { judul: judul.trim(), selesai: false };
        }

        console.log(buatTugas('  Belajar closure  '));
        console.log(buatTugas(42));
        `,
        { filename: 'buat.js' },
      ),
      code(
        'bash',
        `
        $ node buat.js
        { judul: 'Belajar closure', selesai: false }
        file:///home/kamu/belajar-ts/buat.js:2
          return { judul: judul.trim(), selesai: false };
                                ^

        TypeError: judul.trim is not a function
            at buatTugas (file:///home/kamu/belajar-ts/buat.js:2:25)
            at file:///home/kamu/belajar-ts/buat.js:6:13
        `,
        {
          caption:
            'Baris-baris stack berikutnya milik Node sendiri dan dipotong di sini. Folder kerjamu tentu tampil dengan nama yang berbeda.',
        },
      ),
      p(
        'Pemanggilan pertama berjalan baik. Pemanggilan kedua mengirim angka `42`, dan angka tidak punya method `trim`, sehingga program berhenti dengan `TypeError`. Perhatikan urutannya. Baris pertama sudah tercetak sebelum error muncul. Kalau pemanggilan dengan angka itu ada di bagian aplikasi yang jarang dibuka, misalnya form impor data yang dipakai sebulan sekali, kamu bisa mencoba aplikasinya seharian tanpa pernah melihat error ini.',
      ),

      h2('Yang dilakukan TypeScript'),
      p(
        'Sekarang dua kode yang sama ditulis sebagai TypeScript. Perubahannya kecil. Ada satu baris yang menyebut bentuk sebuah tugas, dan parameter `judul` diberi keterangan bahwa isinya teks.',
      ),
      code(
        'ts',
        `
        type Tugas = { judul: string; selesai: boolean };

        const daftar: Tugas[] = [
          { judul: 'Belajar closure', selesai: true },
          { judul: 'Latihan reduce', selesai: false },
          { judul: 'Baca bab 2', selesai: false },
        ];

        function ringkasan(daftar: Tugas[]) {
          const selesai = daftar.filter((t) => t.selesia).length;
          return { total: daftar.length, selesai, aktif: daftar.length - selesai };
        }

        console.log(ringkasan(daftar));
        `,
        { filename: 'ringkasan.ts' },
      ),
      code(
        'ts',
        `
        function buatTugas(judul: string) {
          return { judul: judul.trim(), selesai: false };
        }

        console.log(buatTugas('  Belajar closure  '));
        console.log(buatTugas(42));
        `,
        { filename: 'buat.ts' },
      ),
      p(
        'Baris `type Tugas = { judul: string; selesai: boolean }` berarti "sebuah tugas punya field judul berisi teks dan field selesai berisi true atau false". `Tugas[]` berarti array yang isinya tugas. Bagian `judul: string` di parameter berarti fungsi ini hanya menerima teks. Semua tulisan ini akan dibahas satu per satu di sub-bab berikutnya. Untuk sekarang, lihat apa yang terjadi saat kode diperiksa tanpa dijalankan.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        buat.ts(6,23): error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
        ringkasan.ts(10,42): error TS2551: Property 'selesia' does not exist on type 'Tugas'. Did you mean 'selesai'?
        `,
      ),
      p(
        'Kedua bug tertangkap, dan tidak ada satu baris pun yang dijalankan. Baca baris kedua pelan-pelan. `ringkasan.ts(10,42)` berarti file `ringkasan.ts`, baris 10, kolom 42, tepat di huruf pertama `selesia`. Kalimatnya berkata property `selesia` tidak ada pada tipe `Tugas`, lalu menebak maksudmu, yaitu `selesai`. Baris pertama berkata argumen bertipe `number` tidak boleh diberikan ke parameter bertipe `string`, dan menunjuk baris 6, tempat `buatTugas(42)` ditulis.',
      ),
      p(
        'Bandingkan dengan versi JavaScript. Salah ketik yang tadinya diam sekarang punya nama dan alamat. Pemanggilan dengan angka yang tadinya baru meledak saat dijalankan sekarang ditolak di tempat, walaupun baris itu belum pernah dijalankan siapa pun.',
      ),

      h2('Yang tidak bisa dilakukan TypeScript'),
      p(
        'TypeScript memeriksa kode yang kamu tulis. Ia tidak bisa memeriksa data yang baru datang saat program berjalan, misalnya data dari server atau dari file. Contoh berikut membuktikannya.',
      ),
      code(
        'ts',
        `
        type Tugas = { judul: string; selesai: boolean };

        const teks = '[{"judul":"Belajar closure","selesai":"ya"}]';
        const daftar: Tugas[] = JSON.parse(teks);

        console.log(daftar[0].selesai, typeof daftar[0].selesai);
        `,
        { filename: 'dari-luar.ts' },
      ),
      code(
        'bash',
        `
        $ node dari-luar.ts
        ya string
        `,
      ),
      p(
        'File ini lolos pemeriksaan `tsc` tanpa satu error pun. Kodenya berjanji bahwa `daftar` berisi tugas dengan field `selesai` bertipe boolean. Saat dijalankan, isinya ternyata teks `"ya"`. TypeScript tidak bisa melihat isi teks JSON itu, dan `JSON.parse` sendiri tidak tahu bentuk apa yang akan ia hasilkan, jadi janji itu diterima tanpa diperiksa. Begitu program berjalan, semua tipe sudah dibuang, dan yang tersisa hanyalah data apa adanya.',
      ),
      p(
        'Ini bukan cacat yang bisa diperbaiki dengan menulis tipe lebih rajin. Untuk data dari luar, tetap dibutuhkan pemeriksaan saat program berjalan. Caranya dibahas di bab 8.',
      ),

      h2('Untung dan harganya'),
      table(
        ['Situasi', 'JavaScript saja', 'Dengan TypeScript'],
        [
          [
            'Salah ketik nama field',
            'Diam dan menghasilkan `undefined`',
            'Ditolak sebelum dijalankan',
          ],
          [
            'Argumen bertipe salah',
            'Error runtime, itu pun kalau barisnya pernah dijalankan',
            'Ditolak di setiap tempat pemanggilannya',
          ],
          [
            'Mengganti nama field',
            'Dicari sendiri di semua file',
            '`tsc` menunjuk setiap tempat yang masih membaca nama lama',
          ],
          [
            'Data dari server atau file',
            'Tidak diperiksa',
            'Tetap tidak diperiksa, butuh validasi runtime',
          ],
          [
            'Pekerjaan tambahan',
            'Tidak ada',
            'Menulis tipe, menjalankan pemeriksaan, dan belajar membaca pesan error',
          ],
        ],
      ),
      p(
        'Baris terakhir adalah harga yang nyata, dan bab ini tidak berpura-pura harganya nol. Kamu akan menulis sedikit lebih banyak, dan di minggu pertama pesan error TypeScript akan terasa banyak. Imbalannya adalah seluruh kelas bug di baris pertama sampai ketiga, yang di JavaScript hanya bisa ditemukan dengan mencoba, membaca ulang, atau menunggu laporan pengguna.',
      ),
      callout(
        'info',
        'TypeScript tidak membuat programmu lebih lambat',
        'Semua tulisan tipe dibuang sebelum program dijalankan, sehingga yang dieksekusi adalah JavaScript biasa. Pemeriksaan tipe hanya terjadi saat kamu menjalankan `tsc`, bukan saat pengguna membuka aplikasimu.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Tim backend mengganti nama field `selesai` menjadi `sudahSelesai` supaya lebih jelas, dan mengumumkannya di grup chat. Frontend To-Do List punya tiga fungsi yang membaca field itu. Versi JavaScript-nya tetap berjalan seperti biasa setelah perubahan.',
      ),
      code(
        'bash',
        `
        $ node todo.js
        2
        { total: 2, selesai: 0 }
        {
          id: 'b2',
          judul: 'Latihan reduce',
          sudahSelesai: false,
          selesai: true
        }
        `,
        {
          caption:
            'Datanya dua tugas, satu sudah selesai. Tiga baris keluaran adalah hasil saringAktif, ringkasan, dan toggleSelesai.',
        },
      ),
      p(
        'Ketiga hasilnya salah dan tidak ada yang berteriak. `saringAktif` menghitung dua tugas aktif, padahal satu sudah selesai. `ringkasan` menulis nol tugas selesai. `toggleSelesai` yang seharusnya mencentang tugas justru menambah field baru bernama `selesai`, sementara `sudahSelesai` tetap `false`. Di layar, tombol centang seolah tidak berfungsi.',
      ),
      p(
        'Versi TypeScript-nya memakai data dan fungsi yang sama persis. Satu-satunya tambahan adalah tulisan tipe, dan baris tipe di paling atas sudah disesuaikan dengan nama baru dari backend.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; sudahSelesai: boolean };

        const daftar: Tugas[] = [
          { id: 'a1', judul: 'Belajar closure', sudahSelesai: true },
          { id: 'b2', judul: 'Latihan reduce', sudahSelesai: false },
        ];

        function saringAktif(daftar: Tugas[]) {
          return daftar.filter((t) => !t.selesai);
        }

        function toggleSelesai(daftar: Tugas[], id: string) {
          return daftar.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t));
        }

        function ringkasan(daftar: Tugas[]) {
          const selesai = daftar.filter((t) => t.selesai).length;
          return { total: daftar.length, selesai };
        }

        console.log(saringAktif(daftar).length);
        console.log(ringkasan(daftar));
        console.log(toggleSelesai(daftar, 'b2')[1]);
        `,
        { filename: 'todo.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        todo.ts(9,34): error TS2339: Property 'selesai' does not exist on type 'Tugas'.
        todo.ts(13,63): error TS2339: Property 'selesai' does not exist on type 'Tugas'.
        todo.ts(17,42): error TS2339: Property 'selesai' does not exist on type 'Tugas'.
        `,
      ),
      p(
        'Begitu baris tipe diubah, `tsc` menunjuk ketiga tempat yang masih membaca nama lama, lengkap dengan baris dan kolomnya. Mengganti nama field berubah dari pekerjaan menebak menjadi daftar periksa. Kali ini tidak ada saran "Did you mean", karena `selesai` dan `sudahSelesai` terlalu berbeda untuk dianggap salah ketik.',
      ),
      p(
        'Ada satu hal yang perlu dicatat dengan jujur. Di baris 13, `tsc` hanya menandai bagian yang membaca `t.selesai`. Bagian yang menulis `selesai:` di dalam object baru tidak ditandai. Setelah bagian membacanya kamu perbaiki menjadi `t.sudahSelesai`, baris itu tetap menulis field bernama `selesai` yang tidak dibaca siapa pun, dan `tsc` tetap diam. Kapan TypeScript menolak field yang berlebih dan kapan tidak, dibahas di sub-bab 6.5. Pelajarannya untuk sekarang, TypeScript menangkap banyak hal, tetapi tidak semuanya.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Tiga pesan dari `tsc` di sub-bab ini akan sering kamu temui lagi. Ketiganya punya pola yang sama, yaitu nama file, posisi, kode error, lalu kalimat penjelasan.',
      ),
      code(
        'text',
        `
        ringkasan.ts(10,42): error TS2551: Property 'selesia' does not exist on type 'Tugas'. Did you mean 'selesai'?
        `,
      ),
      p(
        'Kode `TS2551` adalah property yang tidak ada, tetapi ada property lain yang namanya mirip. Saran di ujung kalimat hampir selalu benar untuk salah ketik. Perbaikannya mengetik ulang nama field-nya, bukan menambah field `selesia` ke tipe supaya error-nya hilang.',
      ),
      code(
        'text',
        `
        todo.ts(9,34): error TS2339: Property 'selesai' does not exist on type 'Tugas'.
        `,
      ),
      p(
        'Kode `TS2339` adalah property yang tidak ada dan tidak ada nama yang mirip. Penyebabnya biasanya salah satu dari dua hal. Nama field-nya memang sudah berubah, seperti di studi kasus, atau kamu mengira sebuah object punya field yang sebenarnya tidak pernah ada. Periksa tipe yang disebut di ujung kalimat, lalu sesuaikan kodenya dengan tipe itu.',
      ),
      code(
        'text',
        `
        buat.ts(6,23): error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
        `,
      ),
      p(
        'Kode `TS2345` berarti nilai yang dikirim ke sebuah fungsi tidak cocok dengan tipe parameternya. Kalimat "is not assignable to" bisa dibaca "tidak boleh dimasukkan ke". Perbaikannya tergantung maksudmu. Kalau angka memang tidak seharusnya dikirim, perbaiki pemanggilnya. Kalau fungsi itu memang perlu menerima angka, ubah tipe parameternya, dan itu dibahas di sub-bab 6.6.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Property 'x' does not exist on type 'T'. Did you mean 'y'?`",
            'Salah ketik nama field atau method',
            'Ketik ulang sesuai saran, jangan menambah field baru ke tipe',
          ],
          [
            "`Property 'x' does not exist on type 'T'`",
            'Nama field berubah, atau field itu memang tidak pernah ada',
            'Sesuaikan kode dengan tipe yang disebut di pesan',
          ],
          [
            "`Argument of type 'A' is not assignable to parameter of type 'B'`",
            'Nilai yang dikirim ke fungsi tidak cocok dengan tipe parameternya',
            'Perbaiki pemanggilnya, atau ubah tipe parameter kalau fungsinya memang perlu menerima A',
          ],
          [
            '`TypeError: x is not a function` saat `node` dijalankan',
            'Bug yang sama dengan TS2345, tetapi baru terlihat saat barisnya dieksekusi',
            'Jalankan `npx tsc` sebelum menjalankan program, supaya bug ini tertangkap lebih awal',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira TypeScript memeriksa data saat program berjalan',
            'Tipenya kan sudah ditulis',
            'Semua tipe dibuang sebelum program berjalan. Data dari server tidak diperiksa sama sekali, seperti `"ya"` di contoh JSON tadi',
          ],
          [
            'Mengira program tidak bisa dijalankan kalau masih ada type error',
            'Bahasa lain yang dikompilasi biasanya begitu',
            '`node` tetap menjalankan file `.ts` walau `tsc` melaporkan error. Pemeriksaan dan menjalankan adalah dua langkah terpisah',
          ],
          [
            'Menganggap TypeScript bahasa baru yang harus dipelajari dari nol',
            'Namanya berbeda dan file-nya berakhiran lain',
            'Isinya JavaScript yang sama ditambah tulisan tipe. Semua yang kamu pelajari di bab 1 sampai 5 tetap berlaku',
          ],
          [
            'Menambah field ke tipe supaya error salah ketik hilang',
            'Error-nya langsung lenyap',
            'Salah ketiknya kini resmi menjadi bagian dari tipe, dan bug-nya kembali diam',
          ],
          [
            'Menyerah karena pesan error terasa terlalu banyak',
            'Kode JavaScript yang sama tidak pernah mengeluh',
            'Setiap pesan adalah bug yang tadinya diam. Jumlahnya hanya terasa banyak di awal',
          ],
        ],
      ),
      p(
        'Baris pertama paling berbahaya karena ia memberi rasa aman palsu. Kode yang penuh tipe terasa terlindungi, padahal perlindungannya berhenti di batas program. Data yang masuk dari luar, misalnya dari `fetch` di bab 5, tetap bisa berbentuk apa saja. Ingat contoh `"ya"` tadi setiap kali kamu menulis tipe untuk data yang tidak kamu buat sendiri.',
      ),
      callout(
        'tip',
        'Biasakan menjalankan dua perintah',
        'Mulai sekarang, setiap selesai menulis, jalankan `npx tsc` dulu untuk memeriksa, baru `node` untuk menjalankan. Urutan ini membuat bug tipe tertangkap sebelum kamu sibuk menebak kenapa hasilnya aneh.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'JavaScript membiarkan salah ketik nama field lewat diam-diam, karena property yang tidak ada hanya menghasilkan `undefined`.',
        'Error runtime baru muncul saat barisnya dijalankan, sehingga bagian aplikasi yang jarang dibuka bisa menyembunyikan bug lama.',
        'TypeScript adalah JavaScript ditambah tulisan tipe. `tsc` memeriksa tipe dengan membaca kode tanpa menjalankannya.',
        'Pesan `tsc` selalu menyebut file, baris, kolom, kode error, dan penjelasannya.',
        'Semua tipe dibuang sebelum program berjalan. Data dari luar tetap butuh pemeriksaan saat runtime.',
        'TypeScript menangkap banyak bug, tetapi tidak semuanya. Field berlebih di dalam `map`, misalnya, bisa lolos.',
      ),
      references(
        {
          label: 'TypeScript for the New Programmer',
          href: 'https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html',
          source: 'TypeScript',
          note: 'Hubungan JavaScript dan TypeScript, ditulis untuk orang yang baru belajar memprogram.',
        },
        {
          label: 'The Basics',
          href: 'https://www.typescriptlang.org/docs/handbook/2/basic-types.html',
          source: 'TypeScript',
          note: 'Static type checking dan kegagalan yang tidak melempar error, termasuk contoh salah ketik.',
        },
        {
          label: 'TypeScript for JavaScript Programmers',
          href: 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html',
          source: 'TypeScript',
          note: 'Ringkasan cepat untuk yang sudah menulis JavaScript, seperti kamu setelah bab 1 sampai 5.',
        },
      ),
    ],
  ),
  written(
    'memasang-dan-menjalankan',
    'Memasang dan Menjalankan TypeScript',
    26,
    'Menyiapkan folder kerja untuk seluruh contoh TypeScript, lalu memahami kenapa menjalankan dan memeriksa adalah dua perintah yang berbeda.',
    [
      p(
        'Di sub-bab 6.1 kamu melihat dua perintah, `node` untuk menjalankan dan `npx tsc` untuk memeriksa. Sekarang giliranmu menyiapkan folder kerja tempat seluruh contoh bab 6 sampai 8 dijalankan. Bagian ini terlihat seperti urusan administrasi, tetapi justru di sinilah kebanyakan pemula tersandung di minggu pertama. Masalahnya jarang soal tipe. Yang sering terjadi adalah versi Node yang terlalu lama, satu baris di `package.json` yang terlewat, atau dua perintah yang tertukar.',
      ),
      p(
        'Supaya dua perintah itu tidak tertukar, bayangkan sebuah naskah drama yang penuh catatan sutradara di pinggir halaman. Pemain membuang semua catatan itu dan langsung memainkan dialognya. Penyunting naskah membaca seluruh halaman termasuk catatannya, mencari bagian yang tidak cocok, tetapi tidak pernah memainkannya. Di TypeScript, `node` adalah pemainnya dan `tsc` adalah penyuntingnya. Batas analoginya ada di sini. Catatan sutradara memengaruhi cara pemain berakting, sedangkan tulisan tipe sama sekali tidak memengaruhi cara program berjalan, walaupun tulisannya salah.',
      ),

      terms(
        {
          term: 'type stripping',
          meaning:
            'Cara Node menjalankan file `.ts`, yaitu membuang semua tulisan tipe lalu menjalankan sisanya sebagai JavaScript, dibaca "taip striping". Strip berarti melucuti. Node tidak memeriksa apakah tipenya benar. Baris `let selesai: boolean = false` dijalankan sebagai `let selesai = false`, dan tulisan `: boolean` dilucuti tanpa dibaca isinya.',
        },
        {
          term: 'npx',
          meaning:
            'Perintah bawaan npm untuk menjalankan program dari sebuah paket, dibaca "en pi eks". Kalau paketnya sudah terpasang di folder `node_modules` project, `npx` memakai yang itu. Kalau belum, `npx` mencari paket bernama sama di internet, dan studi kasus sub-bab ini memperlihatkan kenapa perilaku itu bisa menjebak.',
        },
        {
          term: 'devDependency',
          meaning:
            'Paket yang hanya dibutuhkan saat mengembangkan program, bukan saat program dipakai, dibaca "dev dipendensi". TypeScript termasuk golongan ini karena ia hanya memeriksa kode. Paket seperti ini dicatat di bagian `devDependencies` di `package.json`, dan dipasang dengan pilihan `--save-dev`.',
        },
        {
          term: '"type": "module"',
          meaning:
            'Baris di `package.json` yang memberi tahu Node dan TypeScript bahwa file di folder ini memakai `import` dan `export`, cara modul modern yang kamu pakai di bab 1. Tanpa baris ini, npm versi 11 ke atas menulis `"type": "commonjs"`, yaitu cara modul lama Node, dan `import` akan ditolak.',
        },
        {
          term: 'tsconfig.json',
          meaning:
            'File pengaturan TypeScript untuk satu project, dibaca "ti es konfig". Isinya menentukan bagaimana `tsc` memeriksa kode, misalnya seberapa ketat pemeriksaannya. Begitu file ini ada, perintah `npx tsc` tanpa nama file akan memeriksa seluruh file `.ts` di folder itu sekaligus. Node sendiri tidak membaca file ini.',
        },
        {
          term: 'exit code',
          meaning:
            'Angka yang dilaporkan sebuah program saat selesai, dibaca "eksit kod". Angka `0` berarti berhasil, angka lain berarti ada masalah. `tsc` keluar dengan `2` kalau menemukan type error. Terminal biasanya tidak menampilkan angka ini, tetapi tool lain seperti CI memakainya untuk memutuskan lulus atau gagal.',
        },
        {
          term: 'watch mode',
          meaning:
            'Cara menjalankan `tsc` supaya ia terus berjaga dan memeriksa ulang setiap kali file disimpan, dibaca "woc mod". Diaktifkan dengan `npx tsc --watch` dan dihentikan dengan Ctrl+C. Berguna saat kamu sedang memperbaiki banyak error satu per satu.',
        },
      ),

      h2('Langkah 1, periksa versi Node'),
      code(
        'bash',
        `
        $ node --version
        v26.5.0
        `,
      ),
      p(
        'Node bisa menjalankan file `.ts` secara langsung mulai versi 22.18.0 di seri 22, dan di semua versi 24 ke atas. Kalau angka yang muncul di komputermu lebih kecil, pasang versi yang lebih baru lebih dulu, dengan cara yang sama seperti saat kamu pertama memasang Node. Tabel berikut adalah hasil mencoba file yang sama di beberapa versi.',
      ),
      table(
        ['Versi Node', 'Hasil `node halo.ts`'],
        [
          ['20.20.2', 'Ditolak dengan `ERR_UNKNOWN_FILE_EXTENSION`'],
          ['22.23.2', 'Jalan'],
          ['24.21.0', 'Jalan'],
          ['26.5.0', 'Jalan, versi yang dipakai di seluruh bab ini'],
        ],
      ),

      h2('Langkah 2, buat folder dan package.json'),
      code(
        'bash',
        `
        $ mkdir belajar-ts
        $ cd belajar-ts
        $ npm init -y
        Wrote to /home/kamu/belajar-ts/package.json:

        {
          "name": "belajar-ts",
          "version": "1.0.0",
          "description": "",
          "main": "index.js",
          "scripts": {
            "test": "echo \\"Error: no test specified\\" && exit 1"
          },
          "keywords": [],
          "type": "commonjs"
        }
        `,
      ),
      p(
        '`npm init -y` membuat `package.json` dengan isi bawaan tanpa bertanya. Perhatikan baris terakhir, `"type": "commonjs"`. npm versi 11 dan 12 menulis baris ini, sedangkan npm versi 10 yang ikut terpasang bersama Node 22 tidak menulisnya. Apa pun versimu, jalankan perintah berikut supaya hasilnya sama.',
      ),
      code(
        'bash',
        `
        $ npm pkg set type=module
        `,
      ),
      p(
        'Perintah ini mengubah baris tadi menjadi `"type": "module"` tanpa perlu membuka file-nya. Tidak ada keluaran yang tercetak, dan itu artinya berhasil. Kalau langkah ini terlewat, semuanya tetap terlihat baik sampai sub-bab 6.8, saat kamu mulai memecah kode ke beberapa file dengan `import`. Pesan error yang muncul saat itu dibahas di bagian Saat error-nya muncul.',
      ),

      h2('Langkah 3, pasang TypeScript'),
      code(
        'bash',
        `
        $ npm install --save-dev --save-exact typescript@6.0.3

        added 1 package, and audited 2 packages in 1s

        found 0 vulnerabilities
        $ npx tsc --version
        Version 6.0.3
        `,
      ),
      p(
        'Ada tiga bagian di perintah pemasangan. `typescript@6.0.3` berarti paket typescript tepat versi 6.0.3, versi yang dipakai di seluruh bab ini. `--save-dev` mencatatnya sebagai devDependency. `--save-exact` mencatat angka versinya persis, tanpa tanda yang mengizinkan npm memasang versi lain di kemudian hari. Dengan begitu, siapa pun yang memakai folder ini mendapat TypeScript yang sama denganmu.',
      ),
      p(
        'Kalau kamu memakai Node 26, `npx` akan mencetak dua baris tambahan yang diawali `npm notice run` sebelum `Version 6.0.3`. Itu kebiasaan npm versi 12 untuk memberi tahu perintah apa yang sedang dijalankan, bukan error. Keluaran di bab ini menghilangkan dua baris itu supaya lebih mudah dibaca.',
      ),
      callout(
        'warning',
        'Jangan memasang TypeScript secara global',
        'Kamu mungkin menemukan saran `npm install -g typescript` di internet. Hindari cara itu. Versi global dipakai oleh semua folder di komputermu, sehingga dua project yang butuh versi berbeda akan saling mengganggu. Versi yang dicatat di `package.json` selalu ikut ke mana pun folder itu dibawa.',
      ),

      h2('Langkah 4, tulis tsconfig.json'),
      p(
        'Buat file bernama `tsconfig.json` di folder `belajar-ts`, lalu isi dengan pengaturan berikut. Isinya diambil dari pengaturan yang dianjurkan dokumentasi resmi Node untuk menjalankan TypeScript secara langsung.',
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
            "verbatimModuleSyntax": true
          }
        }
        `,
        { filename: 'tsconfig.json' },
      ),
      p(
        'Kamu belum perlu memahami setiap barisnya. Bab 8 membahasnya satu per satu. Untuk sekarang cukup tiga hal. `noEmit` berarti `tsc` hanya memeriksa dan tidak membuat file `.js` baru, karena Node sudah bisa menjalankan file `.ts` sendiri. `erasableSyntaxOnly` membuat `tsc` menolak tulisan TypeScript yang tidak bisa dibuang Node, dan contohnya muncul sebentar lagi. Lalu, mode ketat yang disebut `strict` sudah menyala tanpa perlu ditulis, karena TypeScript 6 menyalakannya sebagai bawaan.',
      ),
      p('Coba jalankan pemeriksaan sekarang, sebelum ada satu file `.ts` pun.'),
      code(
        'bash',
        `
        $ npx tsc
        error TS18003: No inputs were found in config file '/home/kamu/belajar-ts/tsconfig.json'. Specified 'include' paths were '["**/*"]' and 'exclude' paths were '[]'.
        `,
      ),
      p(
        'Pesan ini wajar. `tsc` mencari file `.ts` di seluruh folder, ditandai `**/*`, dan tidak menemukan apa pun. Begitu file pertama dibuat, pesan ini hilang. Satu catatan tentang tampilan. Di terminalmu, pesan dari `tsc` tampil berwarna dan susunannya sedikit berbeda, misalnya posisi ditulis `halo.ts:3:1` dan baris kodenya ikut dikutip. Materi ini menampilkan bentuk ringkas satu baris, dan sub-bab 6.7 menjelaskan kedua bentuk itu.',
      ),

      h2('Langkah 5, file pertama'),
      code(
        'ts',
        `
        const judul: string = 'Belajar TypeScript';
        let selesai: boolean = false;

        console.log(judul, selesai);
        `,
        { filename: 'halo.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node halo.ts
        Belajar TypeScript false
        `,
      ),
      p(
        '`npx tsc` tidak mencetak apa pun, dan itu kabar baik. Diam berarti tidak ada type error. `node halo.ts` lalu menjalankan file-nya. Folder kerjamu sudah siap.',
      ),

      h2('Dua perintah, dua tugas'),
      p(
        'Sekarang buktikan bahwa kedua perintah itu memang terpisah. Tambahkan satu baris yang salah ke `halo.ts`, yaitu mengisi `selesai` dengan teks.',
      ),
      code(
        'ts',
        `
        const judul: string = 'Belajar TypeScript';
        let selesai: boolean = false;
        selesai = 'sudah';

        console.log(judul, selesai);
        `,
        { filename: 'halo.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        halo.ts(3,1): error TS2322: Type 'string' is not assignable to type 'boolean'.
        $ node halo.ts
        Belajar TypeScript sudah
        `,
      ),
      p(
        '`tsc` menolak baris 3 karena `selesai` dinyatakan boolean tetapi diisi teks, dan ia keluar dengan exit code 2. `node` tidak peduli. Ia membuang tulisan `: boolean`, menjalankan sisanya, dan mencetak `sudah`. Inilah pemain dan penyunting dari analogi di awal. Pemain tidak pernah membaca catatan sutradara, jadi kesalahan di catatan itu tidak menghentikan pertunjukan.',
      ),
      table(
        ['', '`node file.ts`', '`npx tsc`'],
        [
          ['Membaca tulisan tipe', 'Tidak, hanya membuangnya', 'Ya'],
          ['Menemukan type error', 'Tidak', 'Ya'],
          ['Menjalankan program', 'Ya', 'Tidak'],
          ['Membaca `tsconfig.json`', 'Tidak', 'Ya'],
          [
            'File yang diproses',
            'Satu file yang disebut, beserta yang ia impor',
            'Seluruh file `.ts` di folder',
          ],
        ],
      ),
      p(
        "Karena itu urutan kerjanya selalu sama. Periksa dulu dengan `npx tsc`, dan jalankan dengan `node` setelah pemeriksaannya diam. Perbaiki `halo.ts` dengan mengganti `'sudah'` menjadi `true` sebelum lanjut.",
      ),

      h2('Yang tidak bisa dibuang Node'),
      p(
        'Type stripping hanya bisa melucuti tulisan yang memang tinggal dibuang. Sebagian kecil fitur TypeScript tidak bisa diperlakukan begitu, karena fitur itu menghasilkan kode JavaScript baru. Contoh yang paling sering ditemui adalah `enum`.',
      ),
      code(
        'ts',
        `
        enum Prioritas {
          Rendah,
          Tinggi,
        }

        console.log(Prioritas.Tinggi);
        `,
        { filename: 'prioritas.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        prioritas.ts(1,6): error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
        $ node prioritas.ts
        file:///home/kamu/belajar-ts/prioritas.ts:1
          > enum Prioritas {
              Rendah,
              Tinggi,
          > }

        SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript enum is not supported in strip-only mode
        `,
        {
          caption:
            'Keluaran node dipotong. Baris pertamanya yang menyebut run_main dan puluhan baris stack di bawahnya milik Node sendiri.',
        },
      ),
      p(
        '`enum` berbeda dari tulisan tipe biasa. Ia tidak cukup dibuang, karena `Prioritas.Tinggi` harus menjadi sebuah nilai saat program berjalan, dan nilai itu harus dibuat oleh kode baru. Node menolak membuat kode baru, jadi ia berhenti dengan `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`. Kabar baiknya, `tsc` sudah memperingatkan hal yang sama lebih dulu lewat `TS1294`, berkat pengaturan `erasableSyntaxOnly` di `tsconfig.json`. Pengganti `enum` yang bisa dijalankan Node dibahas di sub-bab 7.2. Hapus `prioritas.ts` sebelum lanjut.',
      ),

      h2('Memeriksa terus-menerus'),
      p(
        'Menjalankan `npx tsc` setiap kali selesai menyimpan file lama-lama melelahkan. Watch mode menjalankannya untukmu.',
      ),
      code(
        'bash',
        `
        $ npx tsc --watch
        5:12:07 AM - Starting compilation in watch mode...

        halo.ts(3,1): error TS2322: Type 'string' is not assignable to type 'boolean'.

        5:12:08 AM - Found 1 error. Watching for file changes.
        5:12:13 AM - File change detected. Starting incremental compilation...


        5:12:13 AM - Found 0 errors. Watching for file changes.
        `,
        {
          caption:
            'Jam di setiap baris tentu berbeda di komputermu. Di terminal sungguhan, layar dibersihkan setiap kali pemeriksaan dimulai ulang.',
        },
      ),
      p(
        'Begitu dijalankan, `tsc` memeriksa sekali lalu menunggu. Setiap kali kamu menyimpan file, ia memeriksa ulang dan melaporkan jumlah error yang tersisa. Biarkan perintah ini berjalan di satu terminal, dan pakai terminal kedua untuk `node`. Tekan Ctrl+C untuk menghentikannya.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Temanmu mengirim folder `belajar-ts` lewat file zip. Folder `node_modules` sengaja tidak ikut, karena ukurannya besar dan isinya bisa dipasang ulang dari `package.json`. Ia berpesan, "langsung jalankan npx tsc ya". Kamu membuka foldernya di komputer yang belum pernah dipakai untuk TypeScript, lalu menjalankannya.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        npm warn exec The following package was not found and will be installed: tsc@2.0.4
        npm warn deprecated tsc@2.0.4: Package no longer supported. Contact Support at https://www.npmjs.com/support for more info.

                        This is not the tsc command you are looking for

        To get access to the TypeScript compiler, tsc, from the command line either:

        - Use npm install typescript to first add TypeScript to your project before using npx
        - Use yarn to avoid accidentally running code from un-installed packages
        `,
        {
          caption:
            'Dijalankan dengan npm 11.19.0 di Node 24. Di terminal, kalimat tengahnya tampil dengan latar merah.',
        },
      ),
      p(
        'Yang terjadi di sini bukan error TypeScript. `npx` mencari program `tsc` di `node_modules`, tidak menemukannya, lalu mencari paket bernama `tsc` di registry npm. Paket bernama `tsc` ternyata bukan TypeScript. Ia paket lama yang sudah tidak didukung, dan satu-satunya tugasnya sekarang adalah mencetak peringatan bahwa kamu salah alamat. Nama program dan nama paket memang berbeda di sini. Program `tsc` ada di dalam paket `typescript`.',
      ),
      p(
        'Kejadian ini juga menunjukkan risiko yang lebih serius. `npx` mengunduh dan menjalankan kode dari internet tanpa kamu minta secara eksplisit. Kali ini isinya hanya peringatan yang ramah, tetapi kebiasaan memasang dependency lebih dulu sebelum memakai `npx` melindungimu dari paket yang isinya tidak seramah itu. Perbaikannya satu perintah.',
      ),
      code(
        'bash',
        `
        $ npm install

        added 1 package, and audited 2 packages in 5s

        found 0 vulnerabilities
        $ npx tsc
        $ npx tsc --version
        Version 6.0.3
        `,
      ),
      p(
        '`npm install` tanpa nama paket membaca `package.json` dan memasang semua yang tercatat di sana. Karena temanmu memasang TypeScript dengan `--save-exact`, yang terpasang di komputermu tepat 6.0.3, sama dengan miliknya. Seandainya ia memasangnya secara global, `package.json` tidak mencatat apa pun, dan kalian berdua bisa saja memeriksa kode yang sama dengan versi TypeScript yang berbeda tanpa menyadarinya.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Selain pesan-pesan di atas, ada tiga pesan lain yang hampir pasti kamu temui di minggu pertama. Ketiganya soal folder dan pengaturan, bukan soal tipe.',
      ),
      code(
        'text',
        `
        $ npx tsc halo.ts
        error TS5112: tsconfig.json is present but will not be loaded if files are specified on commandline. Use '--ignoreConfig' to skip this error.
        `,
      ),
      p(
        'Banyak tutorial lama menyuruh menjalankan `tsc` dengan nama file, seperti `tsc halo.ts`. Di TypeScript 6, cara itu ditolak kalau folder sudah punya `tsconfig.json`, karena memeriksa satu file sambil mengabaikan pengaturan project hampir selalu menghasilkan pemeriksaan yang berbeda dari yang kamu kira. Jalankan `npx tsc` tanpa nama file. Pesan ini keluar dengan exit code 1, bukan 2, karena yang salah adalah perintahnya, bukan kodenya.',
      ),
      code(
        'text',
        `
        main.ts(1,10): error TS1295: ECMAScript imports and exports cannot be written in a CommonJS file under 'verbatimModuleSyntax'. Adjust the 'type' field in the nearest 'package.json' to make this file an ECMAScript module, or adjust your 'verbatimModuleSyntax', 'module', and 'moduleResolution' settings in TypeScript.

        SyntaxError: Cannot use import statement outside a module
        `,
        {
          caption:
            'Baris pertama dari npx tsc, baris kedua dari node main.ts, keduanya di folder yang masih bertipe commonjs.',
        },
      ),
      p(
        'Ini akibat langkah 2 yang terlewat. Folder yang `package.json`-nya bertipe `commonjs` tidak menerima `import` dan `export`. `tsc` menjelaskannya panjang lebar dan bahkan menyebut perbaikannya, yaitu mengubah field `type` di `package.json`. `node` hanya berkata `import` tidak boleh dipakai di luar modul. Jalankan `npm pkg set type=module`.',
      ),
      code(
        'text',
        `
        TypeError [ERR_UNKNOWN_FILE_EXTENSION]: Unknown file extension ".ts" for /kerja/halo.ts
        `,
        { caption: 'Dari node halo.ts di Node 20.20.2.' },
      ),
      p(
        'Node versi lama tidak mengenal file `.ts` sama sekali, jadi ia bahkan tidak mencoba membacanya. Pesan ini tidak ada hubungannya dengan isi file-mu. Pasang Node 22.18.0 atau yang lebih baru.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`TS18003: No inputs were found`',
            'Belum ada satu file `.ts` pun di folder',
            'Buat file `.ts` pertama, atau jalankan `tsc` di folder yang benar',
          ],
          [
            '`TS5112: tsconfig.json is present but will not be loaded`',
            '`tsc` dijalankan dengan nama file padahal folder punya `tsconfig.json`',
            'Jalankan `npx tsc` tanpa nama file',
          ],
          [
            '`TS1295` atau `Cannot use import statement outside a module`',
            '`package.json` masih bertipe `commonjs`',
            '`npm pkg set type=module`',
          ],
          [
            '`ERR_UNKNOWN_FILE_EXTENSION` untuk `.ts`',
            'Node lebih lama dari 22.18.0',
            'Pasang Node 22.18.0 atau 24 ke atas',
          ],
          [
            '`TS1294` dan `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`',
            'Memakai `enum` atau fitur lain yang butuh kode baru',
            'Pakai pengganti yang bisa dibuang, dibahas di sub-bab 7.2',
          ],
          [
            '`This is not the tsc command you are looking for`',
            '`npx tsc` dijalankan sebelum `npm install`',
            'Jalankan `npm install` lebih dulu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira `node file.ts` sudah memeriksa tipe',
            'File-nya berakhiran `.ts` dan programnya jalan',
            'Node hanya membuang tipe. Program yang penuh type error tetap jalan dan hasilnya bisa salah',
          ],
          [
            'Memasang TypeScript secara global',
            'Tutorial lama menyarankannya dan perintahnya jadi lebih pendek',
            'Versinya tidak tercatat di `package.json`, dan project yang berbeda saling memakai versi yang sama tanpa disadari',
          ],
          [
            'Menjalankan `tsc halo.ts`',
            'Ingin memeriksa satu file saja',
            'Ditolak dengan TS5112 karena folder punya `tsconfig.json`',
          ],
          [
            'Melewatkan `npm pkg set type=module`',
            'Contoh satu file di awal bab tetap jalan',
            'Begitu `import` dipakai di sub-bab 6.8, `tsc` dan `node` sama-sama menolak',
          ],
          [
            'Membiarkan file contoh yang sengaja salah tetap ada',
            'Toh sudah dibaca pesannya',
            '`npx tsc` memeriksa seluruh folder, jadi error lama ikut tercetak dan menutupi error baru',
          ],
        ],
      ),
      p(
        'Baris terakhir khas cara belajar di bab ini. Banyak contoh sengaja dibuat salah supaya kamu bisa membaca pesannya. Setelah membacanya, perbaiki atau hapus file itu. Kalau tidak, keluaran `npx tsc` berikutnya akan berisi campuran error lama dan baru, dan kamu akan kesulitan menemukan mana yang berasal dari kode yang sedang kamu tulis.',
      ),
      callout(
        'tip',
        'Urutan kerja yang dipakai sampai bab 8',
        'Simpan file, jalankan `npx tsc`, baca semua pesannya dari atas, perbaiki, ulangi sampai diam, baru jalankan `node`. Kalau sedang memperbaiki banyak error, biarkan `npx tsc --watch` berjalan di terminal lain.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Node 22.18.0 dan semua versi 24 ke atas bisa menjalankan file `.ts` secara langsung dengan membuang tulisan tipenya.',
        'Siapkan folder dengan `npm init -y`, `npm pkg set type=module`, dan `npm install --save-dev --save-exact typescript@6.0.3`.',
        '`tsconfig.json` mengatur pemeriksaan. Begitu ada, jalankan `npx tsc` tanpa nama file.',
        '`node` menjalankan tanpa memeriksa, `npx tsc` memeriksa tanpa menjalankan. Periksa dulu, baru jalankan.',
        '`enum` tidak bisa dibuang, sehingga ditolak `tsc` lewat `erasableSyntaxOnly` dan ditolak Node saat dijalankan.',
        'Jalankan `npm install` sebelum `npx tsc`, supaya `npx` tidak mengunduh paket lain bernama `tsc`.',
      ),
      references(
        {
          label: 'Modules: TypeScript',
          href: 'https://nodejs.org/api/typescript.html',
          source: 'Node.js',
          note: 'Type stripping, versi yang mendukungnya, pengaturan tsconfig yang dianjurkan, dan fitur yang tidak didukung seperti enum.',
        },
        {
          label: 'Download TypeScript',
          href: 'https://www.typescriptlang.org/download/',
          source: 'TypeScript',
          note: 'Cara resmi memasang TypeScript per project lewat npm.',
        },
        {
          label: 'erasableSyntaxOnly',
          href: 'https://www.typescriptlang.org/tsconfig/#erasableSyntaxOnly',
          source: 'TypeScript',
          note: 'Pengaturan yang membuat tsc menolak fitur yang tidak bisa dibuang, seperti enum.',
        },
        {
          label: 'npx',
          href: 'https://docs.npmjs.com/cli/v11/commands/npx/',
          source: 'npm Docs',
          note: 'Cara npx mencari program di node_modules dan kapan ia mengunduh paket dari registry.',
        },
        {
          label: 'npm pkg',
          href: 'https://docs.npmjs.com/cli/v11/commands/npm-pkg/',
          source: 'npm Docs',
          note: 'Mengubah isi package.json lewat perintah, seperti npm pkg set type=module.',
        },
      ),
    ],
  ),
  written(
    'tipe-dasar-dan-inference',
    'Tipe Dasar dan Type Inference',
    23,
    'Lima tipe dasar, cara menuliskannya, dan cara TypeScript menebak tipe sendiri sehingga kebanyakan tipe tidak perlu ditulis.',
    [
      p(
        'Kamu membuat form kecil untuk mencatat jam belajar selama tiga hari. Pengguna mengetik 2, 3, dan 1. Program menjumlahkannya lalu menampilkan rata-rata. Hasil yang muncul di layar adalah "Rata-rata 77 jam per hari". Tidak ada error, dan angka 77 itu terlihat seperti hasil hitungan sungguhan.',
      ),
      p(
        'Penyebabnya adalah sifat form yang sudah kamu temui di bab 4. Nilai dari elemen input selalu berupa teks, walaupun yang diketik angka. Teks yang dijumlahkan dengan tanda tambah tidak dihitung, melainkan disambung. Sub-bab ini membahas tipe-tipe dasar di TypeScript, lalu memperlihatkan bahwa TypeScript bisa menangkap bug seperti ini tanpa kamu menulis satu tipe pun.',
      ),
      p(
        'Kemampuan menebak itu mirip toples di dapur. Saat pertama kali kamu mengisi toples kosong dengan gula, kamu menempelkan label "Gula" di depannya. Sejak itu, kalau ada yang mencoba memasukkan garam ke toples yang sama, labelnya langsung terlihat tidak cocok. Batas analoginya ada dua. Label toples bisa dicabut dan diganti, sedangkan tipe sebuah variabel di TypeScript tetap selamanya. Selain itu, label dari TypeScript ditempel saat kode ditulis, bukan saat program berjalan.',
      ),

      terms(
        {
          term: 'primitive type',
          meaning:
            'Tipe untuk nilai paling sederhana yang tidak tersusun dari nilai lain, dibaca "primitif taip". Lima yang paling sering dipakai adalah `string` untuk teks, `number` untuk angka, `boolean` untuk true atau false, `null`, dan `undefined`. Contohnya `judul` di To-Do List bertipe `string` dan `selesai` bertipe `boolean`.',
        },
        {
          term: 'type annotation',
          meaning:
            'Tulisan tipe yang kamu tambahkan sendiri ke kode, dibaca "taip anoteisyen". Annotation berarti catatan tambahan. Bentuknya titik dua lalu nama tipe, seperti `let jumlah: number = 3`. Saat program dijalankan, bagian `: number` dibuang Node, persis seperti yang kamu lihat di sub-bab 6.2.',
        },
        {
          term: 'type inference',
          meaning:
            'Kemampuan TypeScript menebak tipe dari nilai yang diberikan, dibaca "taip inferens". Inference berarti kesimpulan. Kalau kamu menulis `let jumlah = 3`, TypeScript menyimpulkan `jumlah` bertipe `number` tanpa kamu menuliskannya. Karena kemampuan inilah kebanyakan kode TypeScript hampir sama dengan JavaScript biasa.',
        },
        {
          term: 'literal type',
          meaning:
            'Tipe yang isinya tepat satu nilai tertentu, dibaca "literal taip". Contohnya tipe `"aktif"`, yang hanya boleh berisi teks aktif dan tidak boleh teks lain. TypeScript memberi tipe seperti ini pada `const status = "aktif"`, karena nilai sebuah `const` memang tidak pernah berubah.',
        },
        {
          term: 'null dan undefined',
          meaning:
            'Dua nilai yang sama-sama berarti tidak ada isinya. `undefined` biasanya muncul sendiri, misalnya variabel yang belum diisi atau field yang tidak ada. `null` biasanya ditulis dengan sengaja untuk menyatakan "kosong". Di mode ketat, keduanya tidak boleh masuk ke variabel bertipe lain, misalnya `string`, kecuali kamu mengizinkannya.',
        },
        {
          term: 'strictNullChecks',
          meaning:
            'Bagian dari mode ketat yang melarang `null` dan `undefined` masuk diam-diam ke variabel bertipe lain, dibaca "strik nal ceks". Pengaturan ini sudah menyala di folder kerjamu karena TypeScript 6 menyalakan mode ketat sebagai bawaan. Akibatnya terlihat di bagian Saat error-nya muncul, yaitu `null` yang ditolak masuk ke variabel bertipe `string`.',
        },
        {
          term: 'declaration file (.d.ts)',
          meaning:
            'File yang hanya berisi tipe tanpa kode yang dijalankan, dibaca "deklareisyen fail". Nama file-nya berakhiran `.d.ts`. Di sub-bab ini file seperti itu dipakai sebagai alat untuk melihat tebakan TypeScript. Kegunaan utamanya dibahas di bab 8.',
        },
      ),

      h2('Lima tipe dasar'),
      code(
        'ts',
        `
        const judul: string = 'Belajar TypeScript';
        const jumlahBab: number = 8;
        const selesai: boolean = false;
        const catatan: null = null;
        const tenggat: undefined = undefined;

        console.log(typeof judul, typeof jumlahBab, typeof selesai, typeof catatan, typeof tenggat);
        `,
        { filename: 'dasar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node dasar.ts
        string number boolean object undefined
        `,
      ),
      p(
        'Setiap baris memakai pola yang sama, yaitu nama variabel, titik dua, nama tipe, lalu nilainya. Nama tipenya ditulis dengan huruf kecil semua. TypeScript juga punya `String` dengan huruf S besar, tetapi itu tipe lain yang hampir tidak pernah kamu butuhkan, dan dokumentasi resmi menyarankan untuk selalu memakai versi huruf kecil.',
      ),
      table(
        ['Tipe', 'Contoh nilai', 'Hasil `typeof` saat berjalan'],
        [
          ['`string`', "`'Belajar TypeScript'`", '`string`'],
          ['`number`', '`8`, `33.5`, `-2`', '`number`'],
          ['`boolean`', '`true`, `false`', '`boolean`'],
          ['`null`', '`null`', '`object`'],
          ['`undefined`', '`undefined`', '`undefined`'],
        ],
      ),
      p(
        'Perhatikan baris `null`. Saat program berjalan, `typeof null` menghasilkan `object`, bukan `null`. Ini kekeliruan lama JavaScript yang dipertahankan supaya program lama tidak rusak. Di TypeScript, tipe `null` tetap bernama `null`. Pelajarannya, tipe di TypeScript dan hasil `typeof` adalah dua hal yang berbeda, walaupun namanya sering sama. Ada juga dua tipe dasar lain, `bigint` untuk angka yang sangat besar dan `symbol`, yang jarang dipakai di aplikasi frontend dan tidak dibahas di bab ini.',
      ),

      h2('TypeScript menebak sendiri'),
      p(
        'Di contoh tadi semua tipe ditulis. Dalam praktik, sebagian besar tidak perlu ditulis. Lihat file berikut, yang tidak punya satu pun tulisan tipe.',
      ),
      code(
        'ts',
        `
        let judul = 'Belajar TypeScript';
        const status = 'aktif';
        let jumlah = 3;
        const persen = 33.5;
        let semuaSelesai = false;

        export { judul, status, jumlah, persen, semuaSelesai };
        `,
        { filename: 'tebak.ts' },
      ),
      p(
        'Di editor seperti VS Code, kamu bisa mengarahkan kursor ke nama variabel untuk melihat tipe hasil tebakan TypeScript. Ada juga cara yang bisa diulang di terminal, yaitu meminta `tsc` menuliskan tebakannya ke file `.d.ts`. Perintahnya panjang karena ia sementara membatalkan pengaturan `noEmit` di `tsconfig.json`.',
      ),
      code(
        'bash',
        `
        $ npx tsc --noEmit false --declaration --emitDeclarationOnly --outDir lihat-tipe
        $ cat lihat-tipe/tebak.d.ts
        declare let judul: string;
        declare const status = "aktif";
        declare let jumlah: number;
        declare const persen = 33.5;
        declare let semuaSelesai: boolean;
        export { judul, status, jumlah, persen, semuaSelesai };
        `,
        {
          caption:
            'Pilihan --noEmit false, --declaration, dan --emitDeclarationOnly berarti tulis file tipe saja, dan --outDir menentukan foldernya. Hapus folder lihat-tipe setelah selesai melihat.',
        },
      ),
      p(
        'Setiap variabel `let` mendapat tipe umum, yaitu `string`, `number`, atau `boolean`. Setiap `const` mendapat tipe yang jauh lebih sempit. Baris `declare const status = "aktif"` berarti tipe `status` adalah tepat teks `"aktif"`, bukan sembarang teks. Begitu juga `persen`, yang tipenya tepat angka `33.5`.',
      ),

      h2('let lebih longgar, const lebih tepat'),
      p(
        'Alasannya sederhana. Variabel `let` boleh diisi ulang nanti, jadi TypeScript memberi tipe yang cukup longgar untuk menampung nilai lain dari jenis yang sama. Variabel `const` tidak pernah diisi ulang, jadi TypeScript tahu nilainya pasti tetap dan bisa memberi tipe yang tepat sama dengan nilainya. Tipe yang isinya tepat satu nilai seperti ini disebut literal type.',
      ),
      p(
        'Literal type terdengar tidak berguna sekarang, tetapi ia menjadi dasar salah satu fitur paling berguna di TypeScript. Di sub-bab 6.6, beberapa literal type digabung untuk menyatakan bahwa filter To-Do List hanya boleh `"semua"`, `"aktif"`, atau `"selesai"`, tidak boleh teks lain.',
      ),

      h2('Kapan tipe perlu ditulis'),
      p(
        'Kalau TypeScript bisa menebak, kenapa masih ada yang menulis tipe? Ada beberapa keadaan ketika tebakan itu tidak cukup. Yang pertama adalah variabel yang dibuat tanpa nilai awal, misalnya `let total: number`. Tanpa nilai, tidak ada yang bisa ditebak. Yang kedua adalah parameter fungsi, yang dibahas di sub-bab 6.4. Yang ketiga perlu perhatian khusus, yaitu variabel yang dimulai dari nilai kosong seperti `null` atau array kosong.',
      ),
      code(
        'ts',
        `
        let catatan = null;
        catatan = 'Bawa buku catatan';

        let daftar = [];
        daftar.push('Belajar closure');
        daftar.push(42);
        console.log(daftar[1].toUpperCase());
        `,
        { filename: 'jebak.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        jebak.ts(7,23): error TS2339: Property 'toUpperCase' does not exist on type 'string | number'.
          Property 'toUpperCase' does not exist on type 'number'.
        `,
      ),
      p(
        'Ada yang mengejutkan di sini. Baris 2 mengisi teks ke variabel yang dimulai dari `null`, dan baris 6 memasukkan angka ke daftar yang baru saja diisi teks. Keduanya diterima tanpa protes. Saat sebuah variabel dimulai dari nilai kosong, TypeScript menunda tebakannya dan menerima apa pun yang kamu masukkan sesudahnya. Tipe `daftar` akhirnya menjadi gabungan teks dan angka, ditulis `string | number`. Kesalahannya baru ketahuan di baris 7, jauh dari tempat angka itu masuk.',
      ),
      p('Kalau tipenya ditulis sejak awal, kesalahan yang sama tertangkap tepat di tempatnya.'),
      code(
        'ts',
        `
        let catatan: string | null = null;
        catatan = 'Bawa buku catatan';

        const daftar: string[] = [];
        daftar.push('Belajar closure');
        daftar.push(42);

        console.log(catatan, daftar);
        `,
        { filename: 'benar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        benar.ts(6,13): error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
        `,
      ),
      p(
        'Kini `daftar` dinyatakan sebagai array teks, ditulis `string[]`, sehingga `push(42)` langsung ditolak di baris 6. `catatan` dinyatakan boleh berisi teks atau `null`, ditulis `string | null`. Tanda garis tegak di situ berarti "atau", dan bentuk ini dibahas tuntas di sub-bab 6.6. Aturan praktisnya, kalau sebuah variabel dimulai dari kosong, tulis tipenya.',
      ),
      callout(
        'tip',
        'Jangan menulis tipe yang sudah jelas',
        'Menulis `const judul: string = "Belajar"` tidak salah, tetapi tidak menambah apa pun karena TypeScript sudah tahu. Tulis tipe di tempat yang memang butuh, yaitu variabel tanpa nilai awal, variabel yang dimulai dari kosong, dan parameter fungsi. Biarkan sisanya ditebak.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p('Ini kode form jam belajar dari pembuka sub-bab, ditulis sebagai JavaScript.'),
      code(
        'js',
        `
        // Nilai dari elemen <input> selalu berupa teks, walaupun yang diketik angka.
        const dariForm = ['2', '3', '1'];

        let totalJam = 0;
        for (const jam of dariForm) {
          totalJam = totalJam + jam;
        }

        console.log(totalJam);
        console.log(\`Rata-rata \${totalJam / dariForm.length} jam per hari\`);
        `,
        { filename: 'jam.js' },
      ),
      code(
        'bash',
        `
        $ node jam.js
        0231
        Rata-rata 77 jam per hari
        `,
      ),
      p(
        'Telusuri pelan-pelan. `totalJam` dimulai dari angka `0`. Di putaran pertama, `0 + \'2\'` menghasilkan teks `"02"`, karena angka yang dijumlahkan dengan teks ikut berubah menjadi teks. Putaran berikutnya menyambung lagi menjadi `"023"`, lalu `"0231"`. Di baris terakhir, teks `"0231"` dibagi 3. Pembagian memaksa teks berubah kembali menjadi angka 231, dan hasilnya 77. Setiap langkah mengikuti aturan JavaScript, jadi tidak ada yang mengeluh.',
      ),
      p('Sekarang file yang sama disimpan sebagai `jam.ts`, tanpa menambah satu tulisan tipe pun.'),
      code(
        'ts',
        `
        const dariForm = ['2', '3', '1'];

        let totalJam = 0;
        for (const jam of dariForm) {
          totalJam = totalJam + jam;
        }

        console.log(totalJam);
        `,
        { filename: 'jam.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        jam.ts(5,3): error TS2322: Type 'string' is not assignable to type 'number'.
        `,
      ),
      p(
        'TypeScript menebak `totalJam` bertipe `number` dari nilai awalnya, dan menebak `dariForm` adalah array teks dari isinya. Di baris 5, ia tahu `totalJam + jam` menghasilkan teks, lalu menolak teks itu dimasukkan kembali ke `totalJam` yang bertipe angka. Bug yang di JavaScript menghasilkan angka 77 yang masuk akal kini tertangkap di baris yang tepat, dan kamu tidak menulis tipe apa pun. Inilah kekuatan type inference. Perbaikannya mengubah teks menjadi angka dengan `Number`.',
      ),
      code(
        'ts',
        `
        const dariForm = ['2', '3', '1'];

        let totalJam = 0;
        for (const jam of dariForm) {
          totalJam = totalJam + Number(jam);
        }

        console.log(totalJam);
        console.log(\`Rata-rata \${totalJam / dariForm.length} jam per hari\`);
        `,
        { filename: 'jam-benar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node jam-benar.ts
        6
        Rata-rata 2 jam per hari
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Empat pesan berikut muncul dari file kecil yang sengaja dibuat salah. Masing-masing mewakili satu aturan di sub-bab ini.',
      ),
      code(
        'ts',
        `
        let judul = 'Belajar TypeScript';
        judul = 42;

        const status = 'aktif';
        status = 'selesai';

        let catatan: string = null;

        let total: number;
        console.log(total);
        `,
        { filename: 'salah.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        salah.ts(2,1): error TS2322: Type 'number' is not assignable to type 'string'.
        salah.ts(5,1): error TS2588: Cannot assign to 'status' because it is a constant.
        salah.ts(7,5): error TS2322: Type 'null' is not assignable to type 'string'.
        salah.ts(10,13): error TS2454: Variable 'total' is used before being assigned.
        `,
      ),
      p(
        'Baris 2 mengisi angka ke `judul` yang ditebak bertipe `string`. Pesan `TS2322` adalah pesan yang paling sering kamu lihat di TypeScript, dan selalu berbunyi "tipe A tidak boleh dimasukkan ke tipe B". Baris 5 mengisi ulang sebuah `const`. Pesan `TS2588` sebenarnya bukan soal tipe, karena JavaScript sendiri akan menolaknya saat berjalan dengan `TypeError`. TypeScript hanya menangkapnya lebih awal.',
      ),
      p(
        'Baris 7 memasukkan `null` ke variabel bertipe `string`. Ditolak karena strictNullChecks menyala. Kalau variabel itu memang boleh kosong, tulis `string | null` seperti di contoh sebelumnya. Baris 10 membaca `total` padahal belum pernah diisi. Pesan `TS2454` menyelamatkanmu dari `undefined` yang ikut dihitung, misalnya `undefined + 5` yang menghasilkan `NaN`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Type 'number' is not assignable to type 'string'`",
            'Nilai berbeda jenis dimasukkan ke variabel yang tipenya sudah ditebak atau ditulis',
            'Masukkan nilai yang sesuai, atau ubah nilainya dulu, misalnya dengan `Number` atau `String`',
          ],
          [
            "`Cannot assign to 'x' because it is a constant`",
            '`const` diisi ulang',
            'Pakai `let` kalau nilainya memang berubah',
          ],
          [
            "`Type 'null' is not assignable to type 'string'`",
            '`null` masuk ke variabel yang tidak mengizinkan kosong',
            'Tulis `string | null` kalau kosong memang wajar',
          ],
          [
            "`Variable 'x' is used before being assigned`",
            'Variabel tanpa nilai awal dibaca sebelum diisi',
            'Beri nilai awal, atau pastikan semua jalur mengisinya lebih dulu',
          ],
          [
            "`Property 'x' does not exist on type 'string | number'`",
            'Array atau variabel dimulai dari kosong sehingga tebakannya menampung semua jenis',
            'Tulis tipenya sejak awal, misalnya `const daftar: string[] = []`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis tipe untuk setiap variabel',
            'Semakin banyak tipe ditulis, semakin aman',
            'TypeScript sudah menebaknya dengan tepat. Tipe yang ditulis ulang hanya menambah bacaan',
          ],
          [
            'Memulai daftar dengan `let daftar = []` tanpa tipe',
            'Di JavaScript memang begitu caranya',
            'Apa pun yang di-push diterima, dan kesalahannya baru ketahuan jauh di bawah',
          ],
          [
            'Menulis `String` atau `Number` dengan huruf besar',
            'Namanya sama dengan fungsi `String()` dan `Number()`',
            'Itu tipe yang berbeda dan jarang dibutuhkan. Pakai `string` dan `number`',
          ],
          [
            'Mengira hasil `typeof` sama dengan tipe TypeScript',
            'Namanya sering sama',
            '`typeof null` menghasilkan `object`. Tipe hanya ada saat memeriksa, `typeof` hanya ada saat berjalan',
          ],
          [
            'Mengira nilai dari form sudah berupa angka',
            'Yang diketik pengguna memang angka',
            'Nilai input selalu teks. Ubah dengan `Number` sebelum dihitung',
          ],
        ],
      ),
      p(
        'Baris kedua layak diingat paling lama, karena ia satu-satunya tempat di sub-bab ini di mana TypeScript diam padahal ada bug. Kebiasaan dari JavaScript untuk memulai array dengan `[]` begitu saja terasa wajar. Di TypeScript, kebiasaan itu mematikan pemeriksaan di tempat yang paling kamu butuhkan, yaitu saat data dimasukkan.',
      ),
      callout(
        'tip',
        'Uji tebakanmu sendiri',
        'Saat ragu tipe apa yang ditebak TypeScript, coba isi variabel itu dengan nilai yang jelas salah, misalnya angka ke variabel teks. Pesan `TS2322` yang muncul akan menyebut tipe hasil tebakannya. Hapus baris percobaan itu setelah selesai.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Lima tipe dasar adalah `string`, `number`, `boolean`, `null`, dan `undefined`, selalu ditulis dengan huruf kecil.',
        'Type annotation ditulis dengan titik dua, seperti `let jumlah: number = 3`.',
        'Type inference membuat sebagian besar tipe tidak perlu ditulis. `let` mendapat tipe umum, `const` mendapat literal type.',
        'Tulis tipe untuk variabel tanpa nilai awal dan variabel yang dimulai dari `null` atau `[]`.',
        'Di mode ketat, `null` dan `undefined` tidak boleh masuk ke tipe lain kecuali diizinkan, misalnya `string | null`.',
        'Hasil `typeof` saat berjalan dan tipe TypeScript adalah dua hal berbeda.',
      ),
      references(
        {
          label: 'Everyday Types',
          href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html',
          source: 'TypeScript',
          note: 'Tipe dasar, type annotation pada variabel, dan anjuran memakai huruf kecil untuk string, number, dan boolean.',
        },
        {
          label: 'Type Inference',
          href: 'https://www.typescriptlang.org/docs/handbook/type-inference.html',
          source: 'TypeScript',
          note: 'Cara TypeScript menebak tipe dari nilai awal.',
        },
        {
          label: 'Literal Types',
          href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types',
          source: 'TypeScript',
          note: 'Kenapa const mendapat tipe yang tepat sama dengan nilainya, sedangkan let tidak.',
        },
        {
          label: 'strictNullChecks',
          href: 'https://www.typescriptlang.org/tsconfig/#strictNullChecks',
          source: 'TypeScript',
          note: 'Aturan yang melarang null dan undefined masuk diam-diam ke tipe lain.',
        },
      ),
    ],
  ),
  written(
    'tipe-pada-function',
    'Tipe pada Function',
    21,
    'Memberi tipe pada parameter, nilai kembalian, parameter opsional, dan callback, supaya setiap pemanggilan function diperiksa sebelum dijalankan.',
    [
      p(
        'To-Do List-mu punya tombol "Tambah cepat" yang memanggil `buatTugas()` tanpa argumen, karena kamu lupa mengoper isi kolom judul. Di tempat lain, `buatTugas` dipanggil dengan dua argumen, padahal ia hanya menerima satu. JavaScript tidak mengeluh soal keduanya. Argumen yang berlebih dibuang diam-diam, dan argumen yang kurang diisi `undefined`. Masalahnya baru terlihat ketika `undefined.trim()` membuat programmu berhenti di depan pengguna.',
      ),
      p(
        'Function adalah tempat paling berharga untuk menulis tipe, karena satu function biasanya dipanggil dari banyak tempat. Tipe pada parameter dan nilai kembaliannya menjadi perjanjian. Pemanggil tahu apa yang harus dikirim dan apa yang akan diterima, dan `tsc` memeriksa perjanjian itu di setiap tempat pemanggilan.',
      ),
      p(
        'Bayangkan mesin minuman otomatis. Lubang koinnya hanya muat untuk koin tertentu, dan laci di bawahnya hanya mengeluarkan minuman kaleng. Kamu tidak perlu membuka mesinnya untuk tahu cara memakainya. Tipe parameter adalah ukuran lubang koin, dan tipe kembalian adalah janji isi lacinya. Batasnya ada dua. Mesin sungguhan menolak koin yang salah saat koin itu dimasukkan, sedangkan TypeScript menolaknya sebelum ada siapa pun yang memasukkan apa pun. Lalu, kalau dua tombol menerima koin yang sama, mesin tidak tahu kamu salah menekan tombol. Studi kasus sub-bab ini memperlihatkan keadaan seperti itu.',
      ),

      terms(
        {
          term: 'parameter dan argumen',
          meaning:
            "Parameter adalah nama yang ditulis di dalam kurung saat function dibuat, misalnya `judul` di `function buatTugas(judul)`. Argumen adalah nilai yang dikirim saat function dipanggil, misalnya `'Belajar closure'`. Di TypeScript, tipe ditulis pada parameter, lalu setiap argumen diperiksa terhadap tipe itu.",
        },
        {
          term: 'return type',
          meaning:
            'Tipe nilai yang dikembalikan sebuah function, dibaca "ritern taip". Ditulis setelah kurung tutup parameter, seperti `function persenSelesai(daftar: Tugas[]): number`. Kalau tidak ditulis, TypeScript menebaknya dari semua `return` di dalam function.',
        },
        {
          term: 'optional parameter',
          meaning:
            'Parameter yang boleh tidak diisi saat function dipanggil, ditandai tanda tanya setelah namanya, seperti `catatan?: string`. Di dalam function, tipenya otomatis menjadi `string | undefined`, karena bisa saja pemanggil tidak mengirim apa pun. Parameter seperti ini harus ditulis setelah parameter yang wajib.',
        },
        {
          term: 'default parameter',
          meaning:
            "Parameter yang punya nilai bawaan kalau tidak diisi, seperti `prioritas = 'normal'`. Kamu sudah mengenalnya di bab 1. Di TypeScript, tipenya ditebak dari nilai bawaan itu, jadi `prioritas` otomatis bertipe `string` tanpa ditulis.",
        },
        {
          term: 'void',
          meaning:
            'Tipe kembalian untuk function yang tidak mengembalikan nilai yang berguna, dibaca "void". Artinya hampa. Contohnya function `cetak` yang hanya menulis ke layar. Kalau hasilnya tetap disimpan ke variabel, isinya `undefined`, dan tipe `void` memberi tahu pembaca kode bahwa hasil itu memang tidak untuk dipakai.',
        },
        {
          term: 'function type',
          meaning:
            'Tipe yang menggambarkan bentuk sebuah function, ditulis seperti `(t: Tugas) => boolean`. Artinya function yang menerima satu tugas dan mengembalikan true atau false. Dipakai untuk parameter yang isinya function lain, yaitu callback seperti yang kamu kirim ke `filter` di bab 1.',
        },
        {
          term: 'implicit any',
          meaning:
            'Keadaan ketika TypeScript tidak bisa menebak tipe sebuah parameter lalu terpaksa menganggapnya boleh berisi apa saja, dibaca "implisit eni". Di mode ketat, keadaan ini dilarang lewat pengaturan `noImplicitAny`, sehingga parameter tanpa tipe langsung dilaporkan sebagai error `TS7006`.',
        },
      ),

      h2('Tipe pada parameter'),
      p('Mulai dari versi JavaScript dari pembuka tadi.'),
      code(
        'js',
        `
        function buatTugas(judul) {
          return { judul: judul.trim(), selesai: false };
        }

        console.log(buatTugas('Belajar closure', true));
        console.log(buatTugas());
        `,
        { filename: 'parameter.js' },
      ),
      code(
        'bash',
        `
        $ node parameter.js
        { judul: 'Belajar closure', selesai: false }
        file:///home/kamu/belajar-ts/parameter.js:2
          return { judul: judul.trim(), selesai: false };
                                ^

        TypeError: Cannot read properties of undefined (reading 'trim')
        `,
        { caption: 'Baris stack di bawah TypeError dipotong.' },
      ),
      p(
        'Pemanggilan pertama mengirim dua argumen, dan argumen kedua, `true`, dibuang tanpa jejak. Pemanggilan kedua tidak mengirim apa pun, sehingga `judul` berisi `undefined` dan program berhenti. Sekarang simpan kode yang sama sebagai TypeScript, tanpa menambah tipe apa pun.',
      ),
      code(
        'ts',
        `
        function buatTugas(judul) {
          return { judul: judul.trim(), selesai: false };
        }

        console.log(buatTugas());
        console.log(buatTugas('Belajar closure', true));
        `,
        { filename: 'parameter.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        parameter.ts(1,20): error TS7006: Parameter 'judul' implicitly has an 'any' type.
        parameter.ts(5,13): error TS2554: Expected 1 arguments, but got 0.
        parameter.ts(6,42): error TS2554: Expected 1 arguments, but got 2.
        `,
      ),
      p(
        'Ada tiga laporan. Yang pertama berkata parameter `judul` tidak punya tipe. Di sub-bab 6.3, tebakan TypeScript bekerja karena ada nilai awal yang bisa dilihat. Parameter tidak punya nilai awal, karena isinya baru datang saat function dipanggil, jadi tidak ada yang bisa ditebak. Tanpa tipe, parameter itu dianggap boleh berisi apa saja, dan mode ketat menolak keadaan itu. Perbaikannya menulis `judul: string`.',
      ),
      p(
        'Dua laporan berikutnya muncul bahkan sebelum tipe parameter ditulis. TypeScript menghitung jumlah argumen di setiap pemanggilan dan membandingkannya dengan jumlah parameter. Kurang satu ditolak, lebih satu juga ditolak. Inilah dua bug dari pembuka sub-bab, tertangkap tanpa satu baris pun dijalankan.',
      ),

      h2('Tipe kembalian'),
      p(
        'Function berikut menghitung persentase tugas yang selesai. Kalau daftar masih kosong, ia mengembalikan pesan teks supaya tidak terjadi pembagian dengan nol.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function persenSelesai(daftar: Tugas[]) {
          if (daftar.length === 0) return 'belum ada tugas';
          const selesai = daftar.filter((t) => t.selesai).length;
          return Math.round((selesai / daftar.length) * 100);
        }

        const persen = persenSelesai([]);
        console.log(persen.toFixed(1));
        `,
        { filename: 'kembalian.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        kembalian.ts(10,20): error TS2339: Property 'toFixed' does not exist on type 'number | "belum ada tugas"'.
          Property 'toFixed' does not exist on type '"belum ada tugas"'.
        `,
      ),
      p(
        'TypeScript menebak tipe kembaliannya dari dua `return`. Hasilnya `number | "belum ada tugas"`, yang berarti angka atau tepat teks itu. Kamu melihat literal type dari sub-bab 6.3 muncul lagi di sini. Error-nya muncul di baris 10, tempat hasilnya dipakai, karena `toFixed` hanya ada pada angka. Lokasi ini menyesatkan. Masalah sebenarnya ada di dalam function, yang mengembalikan dua jenis nilai berbeda, padahal pemakainya mengira selalu mendapat angka.',
      ),
      p('Sekarang tulis tipe kembaliannya sebagai janji, yaitu `: number`.'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function persenSelesai(daftar: Tugas[]): number {
          if (daftar.length === 0) return 'belum ada tugas';
          const selesai = daftar.filter((t) => t.selesai).length;
          return Math.round((selesai / daftar.length) * 100);
        }

        const persen = persenSelesai([]);
        console.log(persen.toFixed(1));
        `,
        { filename: 'kembalian-tipe.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        kembalian-tipe.ts(4,28): error TS2322: Type 'string' is not assignable to type 'number'.
        `,
      ),
      p(
        'Error-nya pindah ke baris 4, tepat di `return` yang melanggar janji. Pemakai function di baris 10 tidak lagi dipersalahkan. Inilah alasan utama menulis tipe kembalian walaupun TypeScript bisa menebaknya. Janji yang ditulis membuat kesalahan dilaporkan di tempat ia dibuat, bukan di tempat lain yang kebetulan memakai hasilnya. Untuk memperbaikinya, putuskan apa yang seharusnya dikembalikan untuk daftar kosong, misalnya angka `0`.',
      ),
      callout(
        'tip',
        'Di mana tipe kembalian layak ditulis',
        'Tulis untuk function yang dipakai di banyak tempat atau di file lain. Untuk function kecil yang hanya dipakai di dekatnya, misalnya callback `filter`, biarkan TypeScript menebak.',
      ),

      h2('Parameter opsional dan nilai bawaan'),
      code(
        'ts',
        `
        function buatTugas(judul: string, catatan?: string, prioritas: string = 'normal') {
          return { judul: judul.trim(), catatan: catatan.trim(), prioritas, selesai: false };
        }

        console.log(buatTugas('Belajar closure'));
        `,
        { filename: 'opsional.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        opsional.ts(2,42): error TS18048: 'catatan' is possibly 'undefined'.
        `,
      ),
      p(
        "`catatan?: string` berarti catatan boleh tidak dikirim. Konsekuensinya, di dalam function TypeScript menganggap `catatan` bisa saja `undefined`, dan memanggil `trim` pada `undefined` akan membuat program berhenti. Pesan `TS18048` memperingatkan persis hal itu. `prioritas` tidak bermasalah, karena kalau tidak dikirim ia diisi `'normal'`, sehingga isinya selalu teks. Perbaikannya memakai `?.` dan `??` yang kamu pelajari di bab 1.",
      ),
      code(
        'ts',
        `
        function buatTugas(judul: string, catatan?: string, prioritas: string = 'normal') {
          return { judul: judul.trim(), catatan: catatan?.trim() ?? '', prioritas, selesai: false };
        }

        console.log(buatTugas('Belajar closure'));
        console.log(buatTugas('Latihan reduce', '  bab 2  ', 'tinggi'));
        `,
        { filename: 'opsional-benar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node opsional-benar.ts
        {
          judul: 'Belajar closure',
          catatan: '',
          prioritas: 'normal',
          selesai: false
        }
        {
          judul: 'Latihan reduce',
          catatan: 'bab 2',
          prioritas: 'tinggi',
          selesai: false
        }
        `,
      ),
      p(
        "`catatan?.trim()` berarti panggil `trim` hanya kalau `catatan` ada, dan hasilnya `undefined` kalau tidak ada. `?? ''` lalu mengganti `undefined` itu dengan teks kosong. Satu aturan lagi tentang urutan. Parameter opsional dan parameter bernilai bawaan ditulis setelah semua parameter wajib, karena argumen dicocokkan menurut urutannya.",
      ),

      h2('Function yang tidak mengembalikan apa pun'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function cetak(daftar: Tugas[]): void {
          for (const t of daftar) {
            console.log(\`\${t.selesai ? '[x]' : '[ ]'} \${t.judul}\`);
          }
        }

        const hasil = cetak([{ id: 'a1', judul: 'Belajar closure', selesai: true }]);
        console.log(hasil);
        `,
        { filename: 'cetak.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node cetak.ts
        [x] Belajar closure
        undefined
        `,
      ),
      p(
        '`: void` menyatakan bahwa function ini dipanggil untuk akibatnya, yaitu tulisan di layar, bukan untuk hasilnya. Perhatikan bahwa TypeScript tidak melarang hasilnya disimpan ke `hasil`, dan isinya `undefined` saat dicetak. Yang dilarang adalah memperlakukan hasil itu seolah berguna, misalnya membaca `hasil.length`, karena tipe `void` tidak punya apa pun untuk dibaca.',
      ),

      h2('Callback dan function type'),
      p(
        'Di bab 1 kamu sering mengirim function ke function lain, seperti `daftar.filter((t) => t.selesai)`. Function yang dikirim seperti itu disebut callback. Contoh berikut membuat function yang menerima callback, lalu memeriksa bentuknya.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        const daftar: Tugas[] = [
          { id: 'a1', judul: 'Belajar closure', selesai: true },
          { id: 'b2', judul: 'Latihan reduce', selesai: false },
        ];

        function hitung(daftar: Tugas[], syarat: (t: Tugas) => boolean): number {
          return daftar.filter(syarat).length;
        }

        console.log(hitung(daftar, (t) => t.selesai));
        console.log(hitung(daftar, (t) => t.judul));
        `,
        { filename: 'callback.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        callback.ts(13,35): error TS2322: Type 'string' is not assignable to type 'boolean'.
        `,
      ),
      p(
        'Tipe parameter `syarat` adalah `(t: Tugas) => boolean`, yaitu function yang menerima satu tugas dan mengembalikan true atau false. Ada dua hal yang terjadi berkat tipe ini. Pertama, callback `(t) => t.selesai` di baris 12 tidak perlu menulis tipe `t`, karena TypeScript sudah tahu dari tipe `syarat` bahwa `t` adalah tugas. Kedua, callback di baris 13 mengembalikan judul, yaitu teks, padahal yang dijanjikan adalah true atau false. JavaScript akan menerima callback itu, dan karena semua judul tidak kosong, hasilnya diam-diam menghitung semua tugas. TypeScript menolaknya.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Ini kasus ketika tipe tidak bisa menolong. Function `ubahJudul` menerima daftar, id tugas, dan judul baru. Seorang teman memanggilnya dengan urutan argumen yang tertukar.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function ubahJudul(daftar: Tugas[], id: string, judulBaru: string): Tugas[] {
          return daftar.map((t) => (t.id === id ? { ...t, judul: judulBaru } : t));
        }

        const daftar: Tugas[] = [{ id: 'a1', judul: 'Belajar closure', selesai: false }];

        console.log(ubahJudul(daftar, 'Belajar closure lagi', 'a1'));
        `,
        { filename: 'ubah.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node ubah.ts
        [ { id: 'a1', judul: 'Belajar closure', selesai: false } ]
        `,
      ),
      p(
        '`tsc` diam, dan judulnya tidak berubah. Function mencari tugas dengan id `"Belajar closure lagi"`, tidak menemukannya, lalu mengembalikan daftar apa adanya. TypeScript tidak bisa menolong karena id dan judul baru sama-sama bertipe `string`. Bagi pemeriksa tipe, kedua urutan itu sama sahnya. Ini tombol mesin minuman yang menerima koin yang sama dari analogi di awal.',
      ),
      p(
        'Jalan keluarnya adalah mengubah bentuk function supaya urutan tidak lagi penting. Argumen yang jenisnya sama dikumpulkan ke satu object yang setiap field-nya punya nama.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function ubahJudul(daftar: Tugas[], ubah: { id: string; judulBaru: string }): Tugas[] {
          return daftar.map((t) => (t.id === ubah.id ? { ...t, judul: ubah.judulBaru } : t));
        }

        const daftar: Tugas[] = [{ id: 'a1', judul: 'Belajar closure', selesai: false }];

        console.log(ubahJudul(daftar, { id: 'a1', judulBaru: 'Belajar closure lagi' }));
        console.log(ubahJudul(daftar, { id: 'a1', judul: 'Belajar closure lagi' }));
        `,
        { filename: 'ubah-objek.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        ubah-objek.ts(10,43): error TS2353: Object literal may only specify known properties, and 'judul' does not exist in type '{ id: string; judulBaru: string; }'.
        `,
      ),
      p(
        'Sekarang pemanggil menulis `id:` dan `judulBaru:` dengan nama, jadi tidak ada urutan yang bisa tertukar. Kesalahan yang masih mungkin terjadi adalah salah menulis nama field, seperti `judul` alih-alih `judulBaru` di baris 10, dan itu ditolak `TS2353`. Setelah baris 10 dihapus, pemanggilan pertama berjalan dan judulnya berubah.',
      ),
      code(
        'bash',
        `
        $ node ubah-objek-benar.ts
        [ { id: 'a1', judul: 'Belajar closure lagi', selesai: false } ]
        `,
        { caption: 'ubah-objek-benar.ts adalah ubah-objek.ts tanpa baris 10.' },
      ),
      p(
        'Pelajarannya lebih luas dari function ini. Tipe hanya bisa membedakan nilai yang jenisnya berbeda. Kalau dua parameter berjenis sama dan mudah tertukar, bantu TypeScript dengan memberi mereka nama.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Semua pesan di sub-bab ini sudah dibedah di tempatnya. Tabel berikut merangkumnya untuk dicari kembali saat kamu macet.',
      ),
      code(
        'text',
        `
        parameter.ts(1,20): error TS7006: Parameter 'judul' implicitly has an 'any' type.
        parameter.ts(5,13): error TS2554: Expected 1 arguments, but got 0.
        opsional.ts(2,42): error TS18048: 'catatan' is possibly 'undefined'.
        kembalian-tipe.ts(4,28): error TS2322: Type 'string' is not assignable to type 'number'.
        `,
      ),
      p(
        'Satu hal tentang bahasa pesannya. "Expected 1 arguments, but got 0" berarti "diharapkan 1 argumen, tetapi yang dikirim 0". Bentuk jamak "arguments" untuk angka satu memang begitu tertulis di pesannya, bukan salah ketik di materi ini.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Parameter 'x' implicitly has an 'any' type`",
            'Parameter tanpa tipe, dan tidak ada yang bisa ditebak',
            'Tulis tipenya, misalnya `judul: string`',
          ],
          [
            '`Expected 1 arguments, but got 0`',
            'Jumlah argumen tidak sama dengan jumlah parameter',
            'Kirim argumen yang kurang, buang yang lebih, atau jadikan parameternya opsional kalau memang boleh kosong',
          ],
          [
            "`'x' is possibly 'undefined'`",
            'Parameter opsional dipakai seolah selalu ada',
            'Pakai `?.` dan `??`, atau periksa dengan `if` lebih dulu',
          ],
          [
            "`Type 'string' is not assignable to type 'number'` di baris `return`",
            'Ada `return` yang melanggar tipe kembalian yang ditulis',
            'Kembalikan nilai yang sesuai janji, atau ubah janjinya kalau memang keliru',
          ],
          [
            "`Property 'x' does not exist on type 'number | \"teks\"'`",
            'Tipe kembalian tidak ditulis, dan function mengembalikan dua jenis nilai',
            'Tulis tipe kembalian supaya error-nya pindah ke `return` yang salah',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membiarkan parameter tanpa tipe',
            'Di JavaScript tidak perlu',
            'Mode ketat menolaknya dengan TS7006, karena isi parameter tidak bisa ditebak',
          ],
          [
            'Menulis tipe pada parameter callback `filter` atau `map`',
            'Semua parameter perlu tipe',
            'TypeScript sudah tahu dari array-nya. Tulis tipe hanya pada parameter function yang kamu buat sendiri',
          ],
          [
            'Tidak menulis tipe kembalian pada function yang dipakai di banyak tempat',
            'TypeScript bisa menebaknya',
            'Error muncul di tempat pemakai, jauh dari `return` yang sebenarnya salah',
          ],
          [
            'Mengira tipe menangkap argumen yang tertukar',
            'TypeScript menangkap begitu banyak hal lain',
            'Dua argumen bertipe sama bisa tertukar tanpa error. Kumpulkan ke object bernama',
          ],
          [
            'Menaruh parameter opsional sebelum parameter wajib',
            'Urutannya terasa lebih alami',
            'Argumen dicocokkan menurut urutan, jadi parameter opsional harus di belakang',
          ],
        ],
      ),
      p(
        'Baris keempat paling mudah terlupakan, karena tidak ada pesan yang mengingatkannya. Setiap kali kamu menulis function dengan dua parameter atau lebih yang tipenya sama, misalnya dua `string` atau dua `number`, tanyakan apakah pemanggilnya bisa tertukar. Kalau bisa, pakai object.',
      ),
      callout(
        'tip',
        'Baca tanda tangan function-nya',
        'Baris pertama sebuah function, yaitu nama, parameter beserta tipenya, dan tipe kembaliannya, disebut tanda tangan atau signature. Biasakan membacanya lebih dulu sebelum isi function. Signature yang lengkap sering sudah cukup untuk tahu cara memakainya tanpa membaca isinya sama sekali.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Tipe parameter wajib ditulis di mode ketat, karena isinya tidak bisa ditebak dari nilai awal.',
        'TypeScript memeriksa jumlah dan tipe argumen di setiap pemanggilan function.',
        'Tipe kembalian yang ditulis membuat error dilaporkan di `return` yang salah, bukan di tempat pemakai.',
        'Parameter opsional ditandai `?` dan bertipe gabungan dengan `undefined`. Pakai `?.` dan `??` saat memakainya.',
        '`void` untuk function yang dipanggil karena akibatnya, bukan karena hasilnya.',
        'Function type seperti `(t: Tugas) => boolean` membuat callback tidak perlu menulis tipe parameternya.',
        'Argumen bertipe sama bisa tertukar tanpa error. Kumpulkan ke object bernama.',
      ),
      references(
        {
          label: 'More on Functions',
          href: 'https://www.typescriptlang.org/docs/handbook/2/functions.html',
          source: 'TypeScript',
          note: 'Function type expression, parameter opsional, void, dan cara TypeScript memeriksa callback.',
        },
        {
          label: 'Everyday Types, bagian Functions',
          href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#functions',
          source: 'TypeScript',
          note: 'Tipe pada parameter, tipe kembalian, dan tebakan tipe untuk function tanpa nama seperti callback.',
        },
        {
          label: 'noImplicitAny',
          href: 'https://www.typescriptlang.org/tsconfig/#noImplicitAny',
          source: 'TypeScript',
          note: 'Pengaturan di balik error TS7006 untuk parameter tanpa tipe.',
        },
      ),
    ],
  ),
  written(
    'object-array-tuple',
    'Object, Array, dan Tuple',
    21,
    'Menuliskan bentuk object, daftar, dan pasangan nilai, lalu memahami kapan TypeScript menolak field yang hilang, field yang berlebih, dan hasil pencarian yang kosong.',
    [
      p(
        'Di To-Do List, sebuah tugas dibuat di tiga tempat, yaitu form tambah, tombol "duplikat", dan data contoh untuk pengguna baru. Suatu hari salah satu tempat lupa mengisi `id`. Tugas itu tetap tampil di layar, tetapi tombol hapusnya tidak pernah berhasil, karena penghapusan mencari tugas berdasarkan `id`. Di tempat lain ada yang menulis `selesia` alih-alih `selesai`, dan tugas dari tempat itu selalu dianggap belum selesai.',
      ),
      p(
        'Masalahnya sama dengan sub-bab 6.1, hanya kali ini terjadi saat object dibuat, bukan saat dibaca. Sub-bab ini membahas cara menuliskan bentuk object sekali saja, lalu memakainya di semua tempat yang membuat atau menerima tugas. Setelah itu dibahas array, dan bentuk khusus array yang disebut tuple.',
      ),
      p(
        'Tipe object mirip formulir pendaftaran yang kolomnya sudah dicetak. Kolom bertanda wajib harus diisi, dan setiap kolom punya jenis isian, misalnya tanggal atau angka. Petugas yang menerima formulir bisa langsung melihat kolom yang kosong. Batas analoginya, formulir kertas tidak bisa mencegah orang menulis catatan tambahan di pinggir halaman. TypeScript kadang bisa mencegahnya dan kadang tidak, dan aturannya dibahas di bagian field berlebih.',
      ),

      terms(
        {
          term: 'object type',
          meaning:
            'Tipe yang menyebut field apa saja yang dimiliki sebuah object beserta tipe masing-masing, dibaca "objek taip". Ditulis di antara kurung kurawal, seperti `{ id: string; judul: string; selesai: boolean }`. Di dalam tipe, field biasanya dipisah titik koma, walaupun koma juga diterima. Materi ini memakai titik koma, mengikuti hasil formatter Prettier.',
        },
        {
          term: 'type alias',
          meaning:
            'Nama yang diberikan untuk sebuah tipe supaya bisa dipakai berulang, dibaca "taip eilias". Alias berarti nama lain. Ditulis dengan kata `type`, seperti `type Tugas = { ... }`. Setelah itu, `Tugas` bisa dipakai di mana saja tipe object tadi dibutuhkan. Sub-bab 7.1 membandingkannya dengan `interface`.',
        },
        {
          term: 'required property',
          meaning:
            'Field yang wajib ada pada object, dibaca "rikwaird properti". Semua field yang ditulis tanpa tanda tanya termasuk golongan ini. Object yang tidak punya salah satunya ditolak dengan pesan `Property \'id\' is missing`.',
        },
        {
          term: 'excess property check',
          meaning:
            'Pemeriksaan yang menolak field yang tidak dikenal oleh tipe, dibaca "ekses properti cek". Excess berarti berlebih. Pemeriksaan ini hanya berlaku untuk object yang ditulis langsung di tempat yang tipenya sudah ditentukan, misalnya `const c: Tugas = { ... }`. Object yang lewat variabel lain terlebih dulu tidak diperiksa dengan cara ini.',
        },
        {
          term: 'array type',
          meaning:
            'Tipe untuk daftar yang semua isinya bertipe sama, dibaca "arei taip". Ditulis dengan kurung siku setelah nama tipe, seperti `Tugas[]`, atau dengan bentuk `Array<Tugas>`. Keduanya sama persis artinya. Kebanyakan kode memakai bentuk pertama karena lebih pendek.',
        },
        {
          term: 'tuple',
          meaning:
            'Array yang panjangnya pasti dan tipe setiap posisinya ditentukan, dibaca "tapel". Contohnya `[string, number]`, yaitu tepat dua isi, posisi pertama teks dan posisi kedua angka. Berguna untuk function yang mengembalikan dua nilai sekaligus, yang lalu dipecah dengan destructuring dari bab 1.',
        },
      ),

      h2('Bentuk sebuah object'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        const a: Tugas = { id: 'a1', judul: 'Belajar closure', selesai: false };
        const b: Tugas = { judul: 'Latihan reduce', selesai: false };
        const c: Tugas = { id: 'c3', judul: 'Baca bab 2', selesai: false, selesia: true };

        const lewatVariabel = { id: 'd4', judul: 'Ulang bab 3', selesai: false, selesia: true };
        const d: Tugas = lewatVariabel;

        console.log(a, b, c, d);
        `,
        { filename: 'objek.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        objek.ts(4,7): error TS2741: Property 'id' is missing in type '{ judul: string; selesai: false; }' but required in type 'Tugas'.
        objek.ts(5,67): error TS2561: Object literal may only specify known properties, but 'selesia' does not exist in type 'Tugas'. Did you mean to write 'selesai'?
        `,
      ),
      p(
        'Baris pertama setelah tipe, `a`, lengkap dan lolos. `b` tidak punya `id`, dan pesan `TS2741` menyebut persis field yang hilang beserta tipe yang mewajibkannya. `c` punya field tambahan `selesia`, dan pesan `TS2561` menolaknya sekaligus menebak bahwa yang kamu maksud adalah `selesai`. Dua bug dari pembuka sub-bab tertangkap di tempat object itu dibuat.',
      ),

      h2('Kapan field berlebih ditolak'),
      p(
        'Perhatikan `d` di baris 8. Object yang dimasukkan ke `d` juga punya `selesia`, tetapi tidak ada error. Bedanya, object itu tidak ditulis langsung di tempat yang bertipe `Tugas`. Ia ditulis lebih dulu ke variabel `lewatVariabel`, baru kemudian dimasukkan ke `d`.',
      ),
      p(
        'Aturannya begini. TypeScript menilai sebuah object terutama dari field yang wajib. Selama semua field wajib ada dengan tipe yang benar, object itu dianggap cocok, walaupun ia membawa field tambahan. Pemeriksaan field berlebih adalah aturan tambahan yang hanya berlaku saat object ditulis langsung di tempat yang tipenya sudah ditentukan, misalnya `const c: Tugas = {...}`, argumen function, atau `return` dari function yang tipe kembaliannya ditulis. Pada saat itulah salah ketik nama field paling mungkin terjadi, jadi di situlah TypeScript berjaga.',
      ),
      p(
        'Aturan ini menjelaskan temuan di studi kasus sub-bab 6.1. Object `{ ...t, selesai: ... }` di dalam callback `map` tidak ditulis di tempat bertipe `Tugas`, karena tipe hasil `map` ditebak dari callback itu sendiri. Karena itu field `selesai` yang berlebih lolos.',
      ),

      h2('Object di dalam object'),
      code(
        'ts',
        `
        type Tugas = {
          id: string;
          judul: string;
          selesai: boolean;
          tenggat: { tanggal: string; jam: number };
        };

        const t: Tugas = {
          id: 'a1',
          judul: 'Belajar closure',
          selesai: false,
          tenggat: { tanggal: '2026-10-12', jam: '09' },
        };

        console.log(t.tenggat.tanggal);
        `,
        { filename: 'bersarang.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        bersarang.ts(12,37): error TS2322: Type 'string' is not assignable to type 'number'.
        `,
      ),
      p(
        "Tipe boleh bersarang sedalam apa pun, dan pemeriksaannya ikut masuk ke setiap lapisan. Di sini `jam` diisi teks `'09'`, padahal tipenya angka. Pesan itu menunjuk kolom 37, tepat di nilai yang salah, bukan di awal object. Kalau tipe sebuah tugas mulai panjang, tipe bagian dalamnya bisa diberi nama sendiri, misalnya `type Tenggat = { tanggal: string; jam: number }`, lalu dipakai sebagai `tenggat: Tenggat`.",
      ),

      h2('Array'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        const daftar: Tugas[] = [
          { id: 'a1', judul: 'Belajar closure', selesai: true },
          { id: 'b2', judul: 'Latihan reduce', selesai: false },
        ];
        const daftarLain: Array<Tugas> = daftar;

        const semuaJudul = daftar.map((t) => t.judul);
        const ketemu = daftar.find((t) => t.id === 'b2');

        console.log(semuaJudul.join(', '));
        console.log(ketemu.judul);
        console.log(daftarLain[5].judul);
        `,
        { filename: 'array.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        array.ts(13,13): error TS18048: 'ketemu' is possibly 'undefined'.
        `,
      ),
      p(
        '`Tugas[]` dan `Array<Tugas>` adalah dua cara menulis hal yang sama. Method array dari bab 1 tetap bekerja, dan tipenya ikut mengalir. `map` yang mengambil judul menghasilkan `string[]` tanpa perlu ditulis. `find` lebih menarik. Ia mengembalikan tugas pertama yang cocok, atau `undefined` kalau tidak ada yang cocok. TypeScript tahu kemungkinan kedua itu, sehingga tipe `ketemu` adalah `Tugas | undefined`, dan membaca `ketemu.judul` tanpa memeriksanya dulu ditolak.',
      ),
      p(
        'Sekarang lihat baris terakhir. `daftarLain[5]` meminta isi keenam dari daftar yang hanya berisi dua. `tsc` tidak mengeluh soal baris itu. Jalankan file-nya apa adanya. Node tetap menjalankannya walau `tsc` melaporkan error di baris 13, dan karena tugas `b2` memang ada, baris `ketemu` kebetulan berhasil.',
      ),
      code(
        'bash',
        `
        $ node array.ts
        Belajar closure, Latihan reduce
        Latihan reduce
        file:///home/kamu/belajar-ts/array.ts:14
        console.log(daftarLain[5].judul);
                                  ^

        TypeError: Cannot read properties of undefined (reading 'judul')
        `,
        {
          caption: 'Baris stack di bawah TypeError dipotong.',
        },
      ),
      p(
        'Ini salah satu celah yang perlu kamu ketahui. Dengan pengaturan di folder kerjamu, TypeScript menganggap mengambil isi array dengan nomor indeks selalu berhasil, berbeda dengan `find` yang ia tahu bisa gagal. Ada pengaturan bernama `noUncheckedIndexedAccess` yang menutup celah ini, dan bab 8 membahasnya. Sampai saat itu, perlakukan `daftar[i]` dengan hati-hati, terutama kalau `i` datang dari luar.',
      ),

      h2('Tuple'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function bagiDua(daftar: Tugas[]): [Tugas[], Tugas[]] {
          return [daftar.filter((t) => !t.selesai), daftar.filter((t) => t.selesai)];
        }

        const daftar: Tugas[] = [
          { id: 'a1', judul: 'Belajar closure', selesai: true },
          { id: 'b2', judul: 'Latihan reduce', selesai: false },
          { id: 'c3', judul: 'Baca bab 2', selesai: false },
        ];

        const [aktif, selesai] = bagiDua(daftar);
        console.log(aktif.length, selesai.length);

        const statistik: [string, number] = ['selesai', 1, true];
        const terbalik: [string, number] = [1, 'selesai'];
        console.log(statistik, terbalik);
        `,
        { filename: 'tuple.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        tuple.ts(16,7): error TS2322: Type '[string, number, boolean]' is not assignable to type '[string, number]'.
          Source has 3 element(s) but target allows only 2.
        tuple.ts(17,37): error TS2322: Type 'number' is not assignable to type 'string'.
        tuple.ts(17,40): error TS2322: Type 'string' is not assignable to type 'number'.
        `,
      ),
      p(
        '`bagiDua` mengembalikan dua daftar sekaligus, yaitu tugas aktif dan tugas selesai. Tipe kembaliannya `[Tugas[], Tugas[]]` berarti tepat dua isi, dan keduanya array tugas. Destructuring `const [aktif, selesai]` lalu memberi nama pada masing-masing, dan TypeScript tahu tipe keduanya. Baris 16 dan 17 memperlihatkan dua hal yang diperiksa pada tuple, yaitu jumlah isinya dan urutan tipenya. Isi ketiga ditolak, dan angka yang ditaruh di posisi teks juga ditolak.',
      ),
      p(
        'Gunakan tuple hanya untuk dua atau tiga nilai yang artinya jelas dari posisinya. Kalau kamu mulai lupa posisi kedua itu apa, pakai object dengan nama field, sama seperti pelajaran argumen tertukar di sub-bab 6.4.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Fitur tambah dan cari tugas di To-Do List ditulis dalam JavaScript seperti ini. Tugas baru dibuat di form, dimasukkan ke daftar, lalu dicari kembali berdasarkan `id`.',
      ),
      code(
        'js',
        `
        function tambah(daftar, tugas) {
          return [...daftar, tugas];
        }

        function cari(daftar, id) {
          return daftar.find((t) => t.id === id);
        }

        let daftar = [];
        const baru = { judul: 'Belajar closure', selesai: false };
        daftar = tambah(daftar, baru);

        console.log(daftar);
        console.log(cari(daftar, 'a1').judul);
        `,
        { filename: 'cari.js' },
      ),
      code(
        'bash',
        `
        $ node cari.js
        [ { judul: 'Belajar closure', selesai: false } ]
        file:///home/kamu/belajar-ts/cari.js:14
        console.log(cari(daftar, 'a1').judul);
                                      ^

        TypeError: Cannot read properties of undefined (reading 'judul')
        `,
        { caption: 'Baris stack di bawah TypeError dipotong.' },
      ),
      p(
        'Dua bug bertumpuk di sini. Tugas baru tidak punya `id`, sehingga tidak akan pernah bisa ditemukan. Lalu hasil `cari` dipakai tanpa diperiksa, sehingga pencarian yang gagal membuat program berhenti. Bug pertama diam, dan bug kedua yang membuatnya terlihat. Versi TypeScript-nya hanya menambah tipe `Tugas` pada dua function dan pada variabel `daftar`.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function tambah(daftar: Tugas[], tugas: Tugas): Tugas[] {
          return [...daftar, tugas];
        }

        function cari(daftar: Tugas[], id: string) {
          return daftar.find((t) => t.id === id);
        }

        let daftar: Tugas[] = [];
        const baru = { judul: 'Belajar closure', selesai: false };
        daftar = tambah(daftar, baru);

        console.log(daftar);
        console.log(cari(daftar, 'a1').judul);
        `,
        { filename: 'cari.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        cari.ts(13,25): error TS2345: Argument of type '{ judul: string; selesai: boolean; }' is not assignable to parameter of type 'Tugas'.
          Property 'id' is missing in type '{ judul: string; selesai: boolean; }' but required in type 'Tugas'.
        cari.ts(16,13): error TS2532: Object is possibly 'undefined'.
        `,
      ),
      p(
        'Keduanya tertangkap. Pesan pertama punya dua baris. Baris atas menyebut masalah umumnya, yaitu argumen tidak cocok dengan parameter. Baris kedua yang menjorok ke dalam menyebut alasan spesifiknya, yaitu `id` hilang. Biasakan membaca baris yang menjorok, karena di sanalah jawabannya. Pesan kedua mirip `TS18048` di bagian array, hanya tidak menyebut nama variabel, karena yang mungkin `undefined` di sini adalah hasil pemanggilan `cari(...)` yang tidak punya nama.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function tambah(daftar: Tugas[], tugas: Tugas): Tugas[] {
          return [...daftar, tugas];
        }

        function cari(daftar: Tugas[], id: string) {
          return daftar.find((t) => t.id === id);
        }

        let daftar: Tugas[] = [];
        const baru: Tugas = { id: crypto.randomUUID(), judul: 'Belajar closure', selesai: false };
        daftar = tambah(daftar, baru);

        const ketemu = cari(daftar, 'a1');
        console.log(ketemu ? ketemu.judul : 'Tugas a1 tidak ditemukan');
        console.log(cari(daftar, baru.id)?.judul);
        `,
        { filename: 'cari-benar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node cari-benar.ts
        Tugas a1 tidak ditemukan
        Belajar closure
        `,
      ),
      p(
        'Perbaikannya ada di dua tempat. `baru` kini diberi tipe `Tugas` dan `id` dari `crypto.randomUUID()`, sama seperti To-Do List di bab 1. Dengan tipe ditulis di variabel itu sendiri, field yang hilang atau berlebih tertangkap langsung di baris 12, bukan baru saat object itu dikirim ke `tambah`. Hasil pencarian juga diperiksa dulu, dengan ternary di baris 16 atau dengan `?.` di baris 17. Pencarian yang gagal kini menjadi pesan yang wajar, bukan program yang berhenti.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Property 'id' is missing in type '...' but required in type 'Tugas'`",
            'Object tidak punya field wajib',
            'Tambahkan field-nya. Kalau field itu memang boleh tidak ada, jadikan opsional di tipe, dibahas di sub-bab 7.2',
          ],
          [
            "`Object literal may only specify known properties, but 'x' does not exist in type 'T'. Did you mean to write 'y'?`",
            'Salah ketik nama field saat object ditulis langsung',
            'Ketik ulang sesuai saran',
          ],
          [
            "`Object literal may only specify known properties, and 'x' does not exist in type 'T'`",
            'Field yang memang tidak dikenal tipenya, tanpa nama yang mirip',
            'Hapus field-nya, atau tambahkan ke tipe kalau memang dibutuhkan',
          ],
          [
            "`'ketemu' is possibly 'undefined'` atau `Object is possibly 'undefined'`",
            'Hasil `find` atau nilai lain yang bisa kosong dipakai tanpa diperiksa',
            'Periksa dengan `if` atau ternary, atau pakai `?.`',
          ],
          [
            '`Source has 3 element(s) but target allows only 2`',
            'Tuple diisi lebih banyak dari panjangnya',
            'Sesuaikan isinya, atau pakai object kalau jumlah isinya memang berubah-ubah',
          ],
          [
            '`TypeError: Cannot read properties of undefined` dari `daftar[i]`',
            'Indeks di luar batas, dan `tsc` tidak memeriksanya dengan pengaturan saat ini',
            'Periksa panjang daftar lebih dulu. Pengaturan yang menutup celah ini dibahas di bab 8',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis tipe object yang sama berulang di setiap function',
            'Tiap function jadi terbaca lengkap',
            'Saat satu field berubah, salah satu salinannya pasti terlupa. Beri nama dengan `type` sekali saja',
          ],
          [
            'Membuat object di variabel tanpa tipe, lalu mengirimnya ke function',
            'Function-nya sudah punya tipe parameter',
            'Field berlebih lolos karena object tidak ditulis langsung di tempat bertipe. Tulis tipenya di variabel',
          ],
          [
            'Memakai hasil `find` langsung',
            'Datanya pasti ada',
            '`find` mengembalikan `undefined` kalau tidak ada yang cocok, dan TypeScript benar menolaknya',
          ],
          [
            'Mengira `daftar[5]` diperiksa TypeScript',
            '`find` saja diperiksa',
            'Dengan pengaturan saat ini, indeks dianggap selalu berhasil. Error-nya muncul saat berjalan',
          ],
          [
            'Memakai tuple untuk data yang punya banyak bagian',
            'Lebih ringkas daripada object',
            'Tidak ada yang ingat arti posisi keempat. Pakai object dengan nama field',
          ],
        ],
      ),
      p(
        'Baris kedua yang paling sering menjebak, karena ia terasa aman. Function `tambah` sudah bertipe, jadi seolah semua yang masuk pasti diperiksa. Field yang hilang memang tertangkap, seperti di studi kasus. Field berlebih yang salah ketik tidak tertangkap, karena object-nya dibuat di variabel lain lebih dulu. Menulis `const baru: Tugas = ...` menutup celah itu dengan biaya satu kata.',
      ),
      callout(
        'tip',
        'Baca baris yang menjorok',
        'Pesan TypeScript yang panjang sering terdiri dari beberapa baris. Baris pertama menyebut masalah umumnya, baris yang menjorok di bawahnya menyebut alasan spesifiknya. Kalau baris pertama terasa membingungkan, langsung baca baris paling bawah.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Object type menyebut field beserta tipenya. Beri nama dengan `type` supaya bisa dipakai di banyak tempat.',
        'Field wajib yang hilang selalu ditolak. Field berlebih hanya ditolak saat object ditulis langsung di tempat bertipe.',
        'Tipe bisa bersarang, dan pemeriksaannya masuk ke setiap lapisan.',
        '`Tugas[]` dan `Array<Tugas>` sama artinya. `find` menghasilkan `Tugas | undefined` yang wajib diperiksa.',
        'Indeks seperti `daftar[5]` tidak diperiksa dengan pengaturan saat ini.',
        'Tuple seperti `[string, number]` punya panjang dan urutan tipe yang pasti. Cocok untuk dua atau tiga nilai.',
      ),
      references(
        {
          label: 'Object Types',
          href: 'https://www.typescriptlang.org/docs/handbook/2/objects.html',
          source: 'TypeScript',
          note: 'Tipe object, tipe bersarang, dan tuple, termasuk pemeriksaan panjangnya.',
        },
        {
          label: 'Everyday Types, bagian Arrays',
          href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#arrays',
          source: 'TypeScript',
          note: 'Dua cara menulis tipe array, `number[]` dan `Array<number>`.',
        },
        {
          label: 'Array.prototype.find()',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find',
          source: 'MDN',
          note: 'Kenapa find mengembalikan undefined saat tidak ada isi yang cocok.',
        },
        {
          label: 'noUncheckedIndexedAccess',
          href: 'https://www.typescriptlang.org/tsconfig/#noUncheckedIndexedAccess',
          source: 'TypeScript',
          note: 'Pengaturan yang membuat akses lewat indeks ikut dianggap bisa undefined.',
        },
      ),
    ],
  ),
  written(
    'union-dan-narrowing',
    'Union Type dan Narrowing',
    26,
    'Menyatakan bahwa sebuah nilai bisa salah satu dari beberapa tipe, lalu mempersempitnya dengan pemeriksaan yang sudah kamu kenal dari JavaScript.',
    [
      p(
        "Fungsi `saring` di To-Do List menerima nama filter, yaitu `'semua'`, `'aktif'`, atau `'selesai'`. Di bab 1, fungsi itu sengaja melempar error untuk nama yang tidak dikenal. Suatu hari seseorang menulis `'aktf'` di tombol filter. Error-nya baru muncul ketika tombol itu diklik, dan kalau tombol itu jarang diklik saat mencoba aplikasi, pengguna yang pertama kali menemukannya.",
      ),
      p(
        'Masalahnya, tipe `string` terlalu longgar untuk nama filter. Ada jutaan teks yang sah sebagai `string`, padahal yang benar hanya tiga. Sub-bab ini membahas union type, cara menyatakan bahwa sebuah nilai hanya boleh salah satu dari beberapa pilihan. Setelah itu dibahas narrowing, cara TypeScript mengikuti pemeriksaan `if` yang kamu tulis untuk mengetahui pilihan mana yang sedang dipegang.',
      ),
      p(
        'Bayangkan pintu masuk sebuah gedung kantor yang menerima dua jenis kartu, kartu karyawan dan kartu tamu. Di depan pintu, petugas belum tahu kamu memegang yang mana, jadi ia hanya mengizinkan hal yang boleh untuk keduanya, yaitu masuk ke lobi. Setelah ia memeriksa kartumu, ia tahu kamu karyawan, dan kamu boleh naik ke lantai kantor. Union type adalah pintu itu, dan narrowing adalah pemeriksaan kartunya. Batasnya, petugas memeriksa saat kamu datang, sedangkan TypeScript tidak memeriksa apa pun saat program berjalan. Ia hanya membaca pemeriksaan `if` yang kamu tulis, dan pemeriksaan itu sendiri tetap dijalankan oleh JavaScript.',
      ),

      terms(
        {
          term: 'union type',
          meaning:
            'Tipe yang berarti "salah satu dari beberapa tipe", ditulis dengan garis tegak di antaranya, dibaca "yunion taip". Contohnya `string | number`, yaitu teks atau angka. Union berarti gabungan. Kamu sudah bertemu bentuk ini di sub-bab 6.3 sebagai `string | null`.',
        },
        {
          term: 'literal union',
          meaning:
            "Union yang anggotanya literal type dari sub-bab 6.3, misalnya `'semua' | 'aktif' | 'selesai'`. Artinya hanya tiga teks itu yang sah. Ini cara paling umum di TypeScript untuk menyatakan pilihan yang jumlahnya tetap, dan biasanya diberi nama, seperti `type Filter = ...`.",
        },
        {
          term: 'narrowing',
          meaning:
            'Proses TypeScript mempersempit tipe sebuah nilai berdasarkan pemeriksaan di kode, dibaca "neroing". Narrow berarti sempit. Di dalam `if (typeof id === \'number\')`, TypeScript tahu `id` pasti angka, walaupun di luar `if` itu tipenya `string | number`.',
        },
        {
          term: 'type guard',
          meaning:
            'Pemeriksaan di kode yang membuat narrowing terjadi, dibaca "taip gard". Guard berarti penjaga. Contohnya `typeof x === \'string\'`, `Array.isArray(x)`, atau `x !== null`. Semuanya pemeriksaan JavaScript biasa yang sudah kamu kenal, dan TypeScript memanfaatkannya untuk mengetahui tipe di dalam blok `if`.',
        },
        {
          term: 'truthiness',
          meaning:
            'Sifat sebuah nilai yang dianggap benar atau salah saat dipakai di `if`, dibaca "truthines". Dari bab 1 kamu tahu nilai seperti `0`, teks kosong, `null`, dan `undefined` dianggap salah. TypeScript memakai pemeriksaan `if (x)` untuk membuang `null` dan `undefined`, tetapi pemeriksaan itu juga membuang `0` dan teks kosong, dan bagian jebakan sub-bab ini membahas akibatnya.',
        },
        {
          term: 'type assertion',
          meaning:
            'Tulisan `as Tipe` yang memaksa TypeScript menganggap sebuah nilai bertipe tertentu tanpa memeriksanya, dibaca "taip asersyen". Assertion berarti pernyataan. Tulisan ini dibuang saat program berjalan seperti tipe lainnya, jadi nilainya tidak berubah sedikit pun. Kesalahan umum sub-bab ini memperlihatkan bahayanya.',
        },
      ),

      h2('Satu nilai, beberapa kemungkinan'),
      code(
        'ts',
        `
        function tampilkanId(id: string | number): string {
          return id.toUpperCase();
        }

        function tampilkanIdBenar(id: string | number): string {
          if (typeof id === 'number') {
            return \`#\${id.toString().padStart(4, '0')}\`;
          }
          return id.toUpperCase();
        }

        console.log(tampilkanIdBenar(7), tampilkanIdBenar('a1'));
        `,
        { filename: 'union.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        union.ts(2,13): error TS2339: Property 'toUpperCase' does not exist on type 'string | number'.
          Property 'toUpperCase' does not exist on type 'number'.
        `,
      ),
      p(
        'Bayangkan data tugas lama menyimpan `id` sebagai angka, sedangkan data baru menyimpannya sebagai teks. Parameter `id: string | number` menerima keduanya. Function pertama ditolak, karena `toUpperCase` hanya dimiliki teks. Selama TypeScript belum tahu `id` sedang memegang yang mana, ia hanya mengizinkan hal yang berlaku untuk semua anggota union. Baris kedua pesan itu menyebut anggota yang bermasalah, yaitu `number`.',
      ),

      h2('Narrowing dengan typeof'),
      p(
        "Function kedua memeriksa dulu dengan `typeof id === 'number'`. Di dalam blok `if`, TypeScript tahu `id` pasti angka, jadi `toString` dan `padStart` boleh dipakai. Blok itu diakhiri `return`. Karena itu, di baris sesudah blok `if`, TypeScript tahu `id` pasti bukan angka, sehingga hanya tersisa `string`, dan `toUpperCase` diizinkan.",
      ),
      code(
        'bash',
        `
        $ node union.ts
        #0007 A1
        `,
      ),
      p(
        'Kemampuan mengikuti alur `if`, `return`, dan `else` seperti ini disebut control flow analysis. Kamu tidak perlu menulis tipe baru di dalam setiap cabang. Pemeriksaan yang memang perlu ada di JavaScript sudah cukup untuk TypeScript.',
      ),

      h2('Cara lain mempersempit'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function jumlahJudul(isi: string | string[]): number {
          if (Array.isArray(isi)) {
            return isi.length;
          }
          return 1;
        }

        function judulAtauKosong(catatan: string | null): string {
          if (catatan) {
            return catatan.trim();
          }
          return '(tanpa catatan)';
        }

        function namaTampilan(x: Tugas | { nama: string }): string {
          if ('judul' in x) {
            return x.judul;
          }
          return x.nama;
        }

        console.log(jumlahJudul(['a', 'b']), jumlahJudul('a'));
        console.log(judulAtauKosong('  bab 2  '), judulAtauKosong(null));
        console.log(namaTampilan({ nama: 'Rina' }));
        `,
        { filename: 'cara.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node cara.ts
        2 1
        bab 2 (tanpa catatan)
        Rina
        `,
      ),
      table(
        ['Pemeriksaan', 'Cocok untuk', 'Contoh di atas'],
        [
          ["`typeof x === 'string'`", 'Membedakan tipe dasar', '`tampilkanIdBenar`'],
          ['`Array.isArray(x)`', 'Membedakan array dari yang bukan array', '`jumlahJudul`'],
          ['`if (x)`', 'Membuang `null` dan `undefined`', '`judulAtauKosong`'],
          ["`'judul' in x`", 'Membedakan object berdasarkan field yang dimiliki', '`namaTampilan`'],
          ["`x === 'aktif'`", 'Membedakan anggota literal union', 'Studi kasus di bawah'],
        ],
      ),
      p(
        "Untuk object, `typeof` tidak membantu karena semua object menghasilkan `'object'`. Di situlah `in` berguna. `'judul' in x` bertanya apakah object itu punya field bernama judul. Hanya `Tugas` yang punya, jadi di dalam blok itu `x` dianggap `Tugas`. Cara yang lebih rapi untuk union object, yaitu discriminated union, dibahas di sub-bab 7.3.",
      ),

      h2('Dua jebakan'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function judulDari(x: Tugas | string | null): string {
          if (typeof x === 'object') {
            return x.judul;
          }
          return x ?? '';
        }

        function tampilkanJam(jam?: number): string {
          if (jam) {
            return \`\${jam} jam\`;
          }
          return 'belum diisi';
        }

        console.log(judulDari('Belajar closure'));
        console.log(tampilkanJam(2), tampilkanJam(0), tampilkanJam());
        `,
        { filename: 'jebakan.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        jebakan.ts(5,12): error TS18047: 'x' is possibly 'null'.
        $ node jebakan.ts
        Belajar closure
        2 jam belum diisi belum diisi
        `,
      ),
      p(
        "Jebakan pertama berasal dari sub-bab 6.3. `typeof null` menghasilkan `'object'`, jadi `typeof x === 'object'` tidak membuang `null`. TypeScript tahu kekeliruan lama JavaScript ini, dan menolak `x.judul` karena `x` masih mungkin `null`. Perbaikannya memeriksa `null` lebih dulu, misalnya `if (x !== null && typeof x === 'object')`.",
      ),
      p(
        'Jebakan kedua lebih berbahaya karena `tsc` diam. `tampilkanJam(0)` menghasilkan "belum diisi", padahal pengguna jelas mengisi nol jam. `if (jam)` membuang `undefined` seperti yang diinginkan, tetapi juga membuang angka `0`, karena `0` dianggap salah. TypeScript menganggap kode ini sah, karena memang sah. Perbaikannya menyebut dengan tepat apa yang ingin dibuang.',
      ),
      code(
        'ts',
        `
        function tampilkanJam(jam?: number): string {
          if (jam !== undefined) {
            return \`\${jam} jam\`;
          }
          return 'belum diisi';
        }

        console.log(tampilkanJam(2), tampilkanJam(0), tampilkanJam());
        `,
        { filename: 'jam.ts' },
      ),
      code(
        'bash',
        `
        $ node jam.ts
        2 jam 0 jam belum diisi
        `,
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p('Ini `saring` versi JavaScript, dipanggil dengan nama filter yang salah ketik.'),
      code(
        'js',
        `
        function saring(daftar, filter) {
          switch (filter) {
            case 'aktif':
              return daftar.filter((t) => !t.selesai);
            case 'selesai':
              return daftar.filter((t) => t.selesai);
            case 'semua':
              return daftar;
            default:
              throw new Error(\`Filter tidak dikenal: \${filter}\`);
          }
        }

        const daftar = [
          { id: 'a1', judul: 'Belajar closure', selesai: true },
          { id: 'b2', judul: 'Latihan reduce', selesai: false },
        ];

        console.log(saring(daftar, 'aktif').length);
        console.log(saring(daftar, 'aktf').length);
        `,
        { filename: 'saring.js' },
      ),
      code(
        'bash',
        `
        $ node saring.js
        1
        file:///home/kamu/belajar-ts/saring.js:10
              throw new Error(\`Filter tidak dikenal: \${filter}\`);
                    ^

        Error: Filter tidak dikenal: aktf
        `,
        { caption: 'Baris stack di bawah Error dipotong.' },
      ),
      p(
        '`throw` di cabang `default` sudah membantu, karena kesalahannya berteriak alih-alih diam. Tetapi teriakan itu baru terdengar saat program berjalan. Versi TypeScript-nya mengganti `string` dengan literal union, dan menambah satu situasi yang sangat umum, yaitu nama filter yang datang dari elemen `<select>` di halaman.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };
        type Filter = 'semua' | 'aktif' | 'selesai';

        function saring(daftar: Tugas[], filter: Filter): Tugas[] {
          switch (filter) {
            case 'aktif':
              return daftar.filter((t) => !t.selesai);
            case 'selesai':
              return daftar.filter((t) => t.selesai);
            case 'semua':
              return daftar;
          }
        }

        const daftar: Tugas[] = [
          { id: 'a1', judul: 'Belajar closure', selesai: true },
          { id: 'b2', judul: 'Latihan reduce', selesai: false },
        ];

        console.log(saring(daftar, 'aktif').length);
        console.log(saring(daftar, 'aktf').length);

        // Nilai dari <select id="filter"> di halaman, selalu berupa teks biasa.
        const dariSelect: string = 'selesai';
        console.log(saring(daftar, dariSelect).length);
        `,
        { filename: 'saring.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        saring.ts(21,28): error TS2345: Argument of type '"aktf"' is not assignable to parameter of type 'Filter'.
        saring.ts(25,28): error TS2345: Argument of type 'string' is not assignable to parameter of type 'Filter'.
        `,
      ),
      p(
        "Error pertama adalah salah ketik yang sama, kini tertangkap sebelum dijalankan. Error kedua lebih menarik. `dariSelect` berisi `'selesai'`, yang jelas salah satu filter yang sah, tetapi tipenya `string`. TypeScript tidak mau menerima sembarang teks di tempat yang hanya menerima tiga teks tertentu. Ia benar, karena isi elemen `<select>` bisa diubah siapa saja lewat DevTools browser.",
      ),
      p(
        'Perhatikan juga bahwa `switch` di versi TypeScript tidak punya cabang `default`, padahal tipe kembaliannya `Tugas[]` dan setiap jalur wajib mengembalikan sesuatu. TypeScript tahu ketiga anggota `Filter` sudah ditangani, jadi tidak ada jalur yang tersisa. Sub-bab 6.7 memakai fakta ini untuk sesuatu yang lebih kuat. Perbaikan untuk nilai dari `<select>` adalah narrowing dengan perbandingan.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };
        type Filter = 'semua' | 'aktif' | 'selesai';

        function saring(daftar: Tugas[], filter: Filter): Tugas[] {
          switch (filter) {
            case 'aktif':
              return daftar.filter((t) => !t.selesai);
            case 'selesai':
              return daftar.filter((t) => t.selesai);
            case 'semua':
              return daftar;
          }
        }

        const daftar: Tugas[] = [
          { id: 'a1', judul: 'Belajar closure', selesai: true },
          { id: 'b2', judul: 'Latihan reduce', selesai: false },
        ];

        const dariSelect: string = 'selesai';
        if (dariSelect === 'semua' || dariSelect === 'aktif' || dariSelect === 'selesai') {
          console.log(saring(daftar, dariSelect).length);
        } else {
          console.log(\`Filter tidak dikenal: \${dariSelect}\`);
        }
        `,
        { filename: 'saring-benar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node saring-benar.ts
        1
        `,
      ),
      p(
        'Di dalam `if`, ketiga perbandingan itu membuat TypeScript tahu `dariSelect` pasti salah satu dari tiga teks yang sah, jadi tipenya menyempit dari `string` menjadi `Filter`. Di cabang `else`, nilai yang tidak dikenal ditangani dengan pesan yang wajar. Pemeriksaan ini bukan beban tambahan demi TypeScript. Ia pemeriksaan yang memang seharusnya ada untuk data dari halaman, dan TypeScript sekadar memastikan kamu tidak melupakannya. Bab 8 menunjukkan cara membungkus pemeriksaan seperti ini ke dalam satu function yang bisa dipakai ulang.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Selain pesan di atas, ada satu kegagalan yang tidak menghasilkan pesan TypeScript sama sekali, karena penyebabnya justru tulisan yang membungkam TypeScript. File berikut memaksa teks dari halaman menjadi `Filter` dengan `as`.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };
        type Filter = 'semua' | 'aktif' | 'selesai';

        function saring(daftar: Tugas[], filter: Filter): Tugas[] {
          switch (filter) {
            case 'aktif':
              return daftar.filter((t) => !t.selesai);
            case 'selesai':
              return daftar.filter((t) => t.selesai);
            case 'semua':
              return daftar;
          }
        }

        const daftar: Tugas[] = [{ id: 'a1', judul: 'Belajar closure', selesai: true }];

        const dariSelect: string = 'aktf';
        console.log(saring(daftar, dariSelect as Filter).length);
        `,
        { filename: 'paksa.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node paksa.ts
        file:///home/kamu/belajar-ts/paksa.ts:18
        console.log(saring(daftar, dariSelect          ).length);
                                                        ^

        TypeError: Cannot read properties of undefined (reading 'length')
        `,
        { caption: 'Baris stack di bawah TypeError dipotong.' },
      ),
      p(
        "`tsc` diam, karena `as Filter` menyuruhnya percaya. Saat berjalan, `'aktf'` tidak cocok dengan satu pun `case`, jadi `saring` selesai tanpa `return` dan menghasilkan `undefined`. Program berhenti di `.length`, satu langkah setelah kesalahan yang sebenarnya.",
      ),
      p(
        'Perhatikan baris kode yang dikutip Node. Ada deretan spasi di antara `dariSelect` dan kurung tutup. Di file aslinya, tempat itu berisi `as Filter`. Node mengganti setiap tulisan tipe dengan spasi sepanjang tulisan aslinya, sehingga posisi kolom di pesan error tetap cocok dengan file-mu. Ini type stripping dari sub-bab 6.2, terlihat dengan mata.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Property 'x' does not exist on type 'A | B'`",
            'Union dipakai sebelum dipersempit',
            'Periksa dulu dengan `typeof`, `in`, `Array.isArray`, atau perbandingan',
          ],
          [
            "`'x' is possibly 'null'` setelah `typeof x === 'object'`",
            '`typeof null` juga menghasilkan object',
            'Periksa `x !== null` lebih dulu',
          ],
          [
            "`Argument of type '\"aktf\"' is not assignable to parameter of type 'Filter'`",
            'Teks yang bukan anggota literal union',
            'Perbaiki teksnya',
          ],
          [
            "`Argument of type 'string' is not assignable to parameter of type 'Filter'`",
            'Teks umum, misalnya dari halaman, dikirim ke tempat yang hanya menerima pilihan tertentu',
            'Persempit dengan perbandingan, dan tangani nilai yang tidak dikenal',
          ],
          [
            '`Cannot read properties of undefined` padahal `tsc` diam',
            'Ada `as` yang memaksa nilai tak sah masuk',
            'Ganti `as` dengan narrowing yang sungguh memeriksa',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `as Filter` supaya error teks dari halaman hilang',
            'Error-nya langsung lenyap',
            '`as` tidak memeriksa apa pun. Teks `aktf` tetap masuk, `saring` mengembalikan `undefined`, dan program berhenti di tempat lain',
          ],
          [
            'Memakai `if (jumlah)` untuk memeriksa angka yang opsional',
            'Di JavaScript sering ditulis begitu',
            'Angka `0` ikut dianggap kosong, dan `tsc` tidak memperingatkannya',
          ],
          [
            "Memakai `typeof x === 'object'` untuk mengenali object",
            'Namanya memang object',
            '`null` juga lolos pemeriksaan itu',
          ],
          [
            'Menulis tipe `string` untuk nilai yang pilihannya tetap',
            'Lebih fleksibel',
            'Salah ketik ikut diterima. Literal union menolaknya sebelum dijalankan',
          ],
          [
            'Menulis ulang tipe di dalam setiap cabang `if`',
            'Supaya TypeScript yakin',
            'Tidak perlu. Narrowing mengikuti pemeriksaan yang sudah kamu tulis',
          ],
        ],
      ),
      p(
        'Baris pertama paling berbahaya karena ia terasa seperti perbaikan. `as` adalah janji yang kamu berikan kepada TypeScript tanpa bukti, dan TypeScript mempercayainya begitu saja. Kalau janjinya salah, bug-nya lolos dan muncul jauh dari tempat janji itu dibuat. Setiap kali tergoda menulis `as`, tanyakan pemeriksaan apa yang sedang kamu lewatkan, lalu tulis pemeriksaan itu.',
      ),
      callout(
        'warning',
        'as bukan alat untuk menghilangkan error',
        'Ada keadaan langka ketika kamu memang tahu lebih banyak daripada TypeScript, dan bab 8 menyebut beberapa di antaranya. Di luar keadaan itu, `as` hanya memindahkan error dari saat memeriksa ke saat program berjalan.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Union type seperti `string | number` berarti salah satu dari beberapa tipe. Sebelum dipersempit, hanya hal yang berlaku untuk semua anggota yang diizinkan.',
        'Narrowing terjadi lewat pemeriksaan JavaScript biasa, yaitu `typeof`, `Array.isArray`, `in`, perbandingan, dan `if (x)`.',
        "Literal union seperti `'semua' | 'aktif' | 'selesai'` menolak teks yang bukan pilihan sah sebelum program berjalan.",
        'Teks dari halaman bertipe `string`. Persempit dengan perbandingan sebelum dikirim ke tempat yang menerima literal union.',
        '`typeof null` adalah object, dan `if (x)` ikut membuang `0` serta teks kosong.',
        '`as` memaksa tanpa memeriksa. Nilai yang salah tetap lolos dan gagal saat berjalan.',
      ),
      references(
        {
          label: 'Narrowing',
          href: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
          source: 'TypeScript',
          note: 'typeof, truthiness, perbandingan, in, dan control flow analysis, termasuk jebakan typeof null.',
        },
        {
          label: 'Everyday Types, bagian Union Types',
          href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types',
          source: 'TypeScript',
          note: 'Cara menulis union dan kenapa hanya hal yang berlaku untuk semua anggota yang diizinkan.',
        },
        {
          label: 'Everyday Types, bagian Type Assertions',
          href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions',
          source: 'TypeScript',
          note: 'Apa yang dilakukan as, dan bahwa ia tidak diperiksa saat program berjalan.',
        },
      ),
    ],
  ),
  written(
    'any-unknown-never-dan-membaca-error',
    'any, unknown, never, dan Membaca Pesan Error',
    27,
    'Tiga tipe khusus untuk nilai yang tidak diketahui, nilai yang wajib diperiksa, dan keadaan yang mustahil, ditutup dengan cara membaca pesan error TypeScript yang panjang.',
    [
      p(
        'To-Do List-mu menyimpan daftar tugas di `localStorage`, persis seperti di bab 5. Setelah sebuah pembaruan, nama field `done` diganti menjadi `selesai`. Pengguna lama membuka aplikasi, data lamanya dimuat dengan `JSON.parse`, dan ringkasan menulis nol tugas selesai, padahal kemarin ada beberapa yang dicentang. Tidak ada error di Console. Kode TypeScript-nya bahkan lolos `npx tsc` tanpa satu pesan pun.',
      ),
      p(
        'Penyebabnya satu kata, yaitu `any`. Hasil `JSON.parse` bertipe `any`, dan tipe itu mematikan semua pemeriksaan yang kamu pelajari sejak sub-bab 6.1. Sub-bab ini membahas `any`, lalu penggantinya yang aman, yaitu `unknown`, lalu `never` yang menjaga `switch` tetap lengkap. Bagian terakhir membahas cara membaca pesan error TypeScript yang panjang, karena pesan seperti itu akan muncul justru saat kamu memakai `unknown` dengan benar.',
      ),
      p(
        'Bayangkan sebuah paket tanpa label tiba di meja resepsionis. Ada dua cara memperlakukannya. Cara pertama, langsung membawanya ke dapur karena kamu yakin isinya bahan makanan. Itulah `any`. Cara kedua, membuka dan memeriksa isinya dulu sebelum memutuskan ke mana paket itu dibawa. Itulah `unknown`. Batas analoginya, TypeScript tidak membuka paket apa pun saat program berjalan. Ia hanya memastikan kamu sudah menulis pemeriksaannya sebelum memakai isinya.',
      ),

      terms(
        {
          term: 'any',
          meaning:
            'Tipe yang berarti "boleh apa saja, jangan periksa", dibaca "eni". Nilai bertipe `any` boleh dipakai dengan cara apa pun tanpa satu pun error, dan sifat itu menular ke setiap nilai yang diambil darinya. Contoh paling umum adalah hasil `JSON.parse`. Pakai `any` hanya kalau kamu memang sengaja mematikan pemeriksaan, dan itu hampir tidak pernah perlu.',
        },
        {
          term: 'unknown',
          meaning:
            'Tipe untuk nilai yang belum diketahui bentuknya, dibaca "an-noun". Sama seperti `any`, ia boleh berisi apa saja. Bedanya, ia tidak boleh dipakai sebelum dipersempit dengan narrowing dari sub-bab 6.6. Cocok untuk data dari luar, seperti hasil `JSON.parse` dan variabel `catch`.',
        },
        {
          term: 'never',
          meaning:
            'Tipe yang tidak punya nilai sama sekali, dibaca "never". Artinya tidak pernah. Ia muncul di tempat yang mustahil dicapai, misalnya cabang `default` dari `switch` yang sudah menangani semua anggota union. Kalau suatu hari tempat itu ternyata bisa dicapai, TypeScript melaporkannya.',
        },
        {
          term: 'exhaustiveness check',
          meaning:
            'Pemeriksaan bahwa semua kemungkinan sudah ditangani, dibaca "egsostifnes cek". Exhaustive berarti tuntas. Dibuat dengan memasukkan nilai ke variabel bertipe `never` di cabang `default`. Begitu ada anggota baru di union yang lupa ditangani, `tsc` menunjuk cabang itu.',
        },
        {
          term: 'error code',
          meaning:
            'Nomor yang diawali `TS` di setiap pesan, seperti `TS2322` atau `TS18046`. Nomornya selalu sama untuk jenis kesalahan yang sama, walaupun kalimatnya berubah mengikuti nama variabel dan tipe di kodemu. Karena itu nomor ini kata kunci terbaik saat mencari penjelasan di internet.',
        },
        {
          term: 'pretty output',
          meaning:
            'Tampilan pesan `tsc` yang berwarna, lengkap dengan kutipan baris kode dan garis bergelombang di bawah bagian yang salah. Menurut dokumentasi resmi, tampilan ini menyala sebagai bawaan. Saat keluaran `tsc` dialihkan ke file, seperti cara keluaran di materi ini ditangkap, yang muncul adalah bentuk ringkas satu baris.',
        },
      ),

      h2('any mematikan pemeriksaan'),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        // Isi localStorage.getItem('todo') yang tersimpan kemarin.
        const tersimpan = '{"daftar":[{"id":"a1","judul":"Belajar closure","selesai":true}]}';

        const data: any = JSON.parse(tersimpan);
        const daftar: Tugas[] = data.dafter;
        const judulPertama = data.daftar[0].judull;

        console.log(judulPertama.toUpperCase());
        console.log(daftar.length);
        `,
        { filename: 'any.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node any.ts
        file:///home/kamu/belajar-ts/any.ts:10
        console.log(judulPertama.toUpperCase());
                                 ^

        TypeError: Cannot read properties of undefined (reading 'toUpperCase')
        `,
        { caption: 'Baris stack di bawah TypeError dipotong.' },
      ),
      p(
        '`tsc` diam, padahal file ini punya dua salah ketik, yaitu `dafter` dan `judull`. Karena `data` bertipe `any`, apa pun yang diambil darinya juga `any`. `data.dafter` adalah `any`, dan `any` boleh masuk ke variabel bertipe `Tugas[]`, sehingga variabel yang tampak aman itu sebenarnya berisi `undefined`. `judulPertama` juga `any`, sehingga memanggil `toUpperCase` padanya tidak diperiksa. Satu `any` di baris 6 mematikan pemeriksaan di tiga baris berikutnya.',
      ),
      p(
        'Tulisan `: any` di baris 6 sebenarnya tidak perlu. Tanpanya, `data` tetap bertipe `any`, karena itulah tipe kembalian `JSON.parse`. Bedanya hanya satu. Kalau `any` ditulis sendiri, setidaknya kamu melihatnya. Kalau datang dari `JSON.parse`, ia masuk tanpa terlihat.',
      ),

      h2('unknown, versi aman dari tidak tahu'),
      code(
        'ts',
        `
        const tersimpan = '{"daftar":[{"id":"a1","judul":"Belajar closure","selesai":true}]}';

        const data: unknown = JSON.parse(tersimpan);
        console.log(data.daftar);
        `,
        { filename: 'unknown.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        unknown.ts(4,13): error TS18046: 'data' is of type 'unknown'.
        `,
      ),
      p(
        'Dengan menulis `: unknown`, kamu menyatakan "aku belum tahu bentuknya". TypeScript lalu menolak setiap pemakaian sebelum kamu membuktikan bentuknya. Pembuktiannya memakai narrowing dari sub-bab 6.6.',
      ),
      code(
        'ts',
        `
        const tersimpan = '{"daftar":[{"id":"a1","judul":"Belajar closure","selesai":true}]}';

        function ambilDaftar(data: unknown): unknown[] {
          if (typeof data === 'object' && data !== null && 'daftar' in data && Array.isArray(data.daftar)) {
            return data.daftar;
          }
          return [];
        }

        console.log(ambilDaftar(JSON.parse(tersimpan)).length);
        console.log(ambilDaftar(JSON.parse('{"dafter":[]}')).length);
        console.log(ambilDaftar(JSON.parse('null')).length);
        `,
        { filename: 'unknown-benar.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node unknown-benar.ts
        1
        0
        0
        `,
      ),
      p(
        "Kondisi di baris 4 dibaca dari kiri ke kanan, dan setiap bagiannya mempersempit langkah berikutnya. `typeof data === 'object'` memastikan `data` adalah object. `data !== null` membuang `null`, jebakan dari sub-bab 6.6. `'daftar' in data` memastikan field itu ada. `Array.isArray(data.daftar)` memastikan isinya array. Baru setelah keempatnya lolos, `data.daftar` boleh dikembalikan. Data yang salah ketik dan data `null` menghasilkan daftar kosong, bukan program yang berhenti.",
      ),
      p(
        'Menulis pemeriksaan sepanjang ini untuk setiap data memang melelahkan. Bab 8 membahas cara membungkusnya menjadi satu function yang bisa dipakai ulang, dan menunjukkan kenapa banyak project memakai library validasi seperti Zod, yang akan kamu temui lagi di Frontend Intermediate.',
      ),

      h2('Variabel catch bertipe unknown'),
      code(
        'ts',
        `
        try {
          JSON.parse('{rusak');
        } catch (e) {
          console.log(e.message);
        }
        `,
        { filename: 'tangkap.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        tangkap.ts(4,15): error TS18046: 'e' is of type 'unknown'.
        `,
      ),
      p(
        "Di mode ketat, variabel yang ditangkap `catch` bertipe `unknown`. Alasannya, JavaScript mengizinkan `throw` apa saja, termasuk teks biasa seperti `throw 'gagal'`, dan teks tidak punya `message`. Perbaikannya memeriksa dulu dengan `instanceof`, yang kamu kenal dari bab OOP.",
      ),
      code(
        'ts',
        `
        try {
          JSON.parse('{rusak');
        } catch (e) {
          console.log(e instanceof Error ? e.message : String(e));
        }
        `,
        { filename: 'tangkap-benar.ts' },
      ),
      code(
        'bash',
        `
        $ node tangkap-benar.ts
        Expected property name or '}' in JSON at position 1 (line 1 column 2)
        `,
      ),

      h2('never dan switch yang lengkap'),
      p(
        "Di sub-bab 6.6, `switch` untuk `Filter` tidak butuh cabang `default`, karena TypeScript tahu ketiga anggotanya sudah ditangani. Sekarang bayangkan tim menambah filter keempat, `'terhapus'`, dan lupa menangani tempat yang menampilkan label filter.",
      ),
      code(
        'ts',
        `
        type Filter = 'semua' | 'aktif' | 'selesai' | 'terhapus';

        function labelFilter(filter: Filter): string {
          switch (filter) {
            case 'semua':
              return 'Semua tugas';
            case 'aktif':
              return 'Belum selesai';
            case 'selesai':
              return 'Sudah selesai';
            default: {
              const belumDitangani: never = filter;
              throw new Error(\`Filter belum ditangani: \${belumDitangani}\`);
            }
          }
        }

        console.log(labelFilter('aktif'));
        `,
        { filename: 'never.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        never.ts(12,13): error TS2322: Type '"terhapus"' is not assignable to type 'never'.
        `,
      ),
      p(
        "Cara kerjanya mengikuti narrowing. Setiap `case` membuang satu anggota dari tipe `filter`. Kalau semua anggota sudah ditangani, di cabang `default` tidak ada yang tersisa, sehingga tipe `filter` adalah `never`, dan memasukkannya ke variabel bertipe `never` sah. Begitu `'terhapus'` ditambahkan tanpa `case`, anggota itu tersisa di `default`, dan `tsc` menolaknya sambil menyebut namanya. Pesan ini adalah daftar periksa yang ditulis TypeScript untukmu. Setiap kali union bertambah, ia menunjuk semua `switch` yang belum diperbarui.",
      ),
      p(
        '`throw` di baris berikutnya tetap berguna saat program berjalan. Kalau nilai yang tidak sah masuk lewat `as` seperti di sub-bab 6.6, program berhenti dengan pesan yang jelas alih-alih diam-diam mengembalikan `undefined`.',
      ),

      h2('Membaca pesan error'),
      p(
        'Semua pesan di materi ini ditampilkan dalam bentuk ringkas satu baris. Di terminalmu, pesan yang sama tampil dalam bentuk pretty, seperti berikut.',
      ),
      code(
        'bash',
        `
        $ npx tsc --pretty
        never.ts:12:13 - error TS2322: Type '"terhapus"' is not assignable to type 'never'.

        12       const belumDitangani: never = filter;
                       ~~~~~~~~~~~~~~

        tangkap.ts:4:15 - error TS18046: 'e' is of type 'unknown'.

        4   console.log(e.message);
                        ~


        Found 2 errors in 2 files.

        Errors  Files
             1  never.ts:12
             1  tangkap.ts:4
        `,
        {
          caption:
            'Pilihan --pretty memaksa tampilan ini walaupun keluarannya ditangkap ke file. Warnanya hilang di sini.',
        },
      ),
      p(
        'Isinya sama, hanya susunannya berbeda. Posisi ditulis `never.ts:12:13` alih-alih `never.ts(12,13)`, dan baris kodenya dikutip dengan garis `~` di bawah bagian yang salah. Di bagian akhir ada ringkasan jumlah error per file. Kedua bentuk dibaca dengan urutan yang sama.',
      ),
      table(
        ['Bagian', 'Contoh', 'Yang perlu kamu lakukan'],
        [
          [
            'Posisi',
            '`never.ts(12,13)` atau `never.ts:12:13`',
            'Buka file itu, pergi ke baris 12, kolom 13',
          ],
          [
            'Kode error',
            '`TS2322`',
            'Pakai sebagai kata kunci pencarian kalau kalimatnya membingungkan',
          ],
          [
            'Kalimat utama',
            "`Type '\"terhapus\"' is not assignable to type 'never'`",
            'Cari dua tipe yang disebut, lalu tanyakan kenapa yang pertama tidak boleh masuk ke yang kedua',
          ],
          [
            'Baris menjorok',
            '`Property ... does not exist on type ...`',
            'Baca selalu, karena biasanya berisi alasan yang paling spesifik',
          ],
          ['Saran di ujung', "`Did you mean 'selesai'?`", 'Hampir selalu benar untuk salah ketik'],
        ],
      ),
      p(
        'Satu kebiasaan lagi. Kalau ada banyak error, perbaiki yang paling atas dulu, lalu jalankan `npx tsc` lagi. Satu kesalahan sering menyebabkan beberapa error lanjutan di bawahnya, dan semuanya hilang begitu kesalahan pertama diperbaiki. Studi kasus berikut punya contoh nyatanya.',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Ini function `muat` yang memuat To-Do dari `localStorage`, versi pertama. Ia mengembalikan hasil `JSON.parse` begitu saja.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function muat(teks: string): Tugas[] {
          return JSON.parse(teks);
        }

        // Tersimpan oleh versi lama aplikasi, yang menamai field-nya done.
        const lama = '[{"id":"a1","judul":"Belajar closure","done":true},{"id":"b2","judul":"Latihan reduce","done":false}]';

        const daftar = muat(lama);
        console.log(daftar.filter((t) => t.selesai).length, 'tugas selesai');
        `,
        { filename: 'muat-any.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node muat-any.ts
        0 tugas selesai
        `,
      ),
      p(
        'Inilah bug dari pembuka sub-bab. Tipe kembalian `Tugas[]` terlihat seperti jaminan, tetapi `JSON.parse` menghasilkan `any`, dan `any` boleh masuk ke tipe apa pun. Function ini berjanji mengembalikan tugas, padahal yang dikembalikan adalah apa pun yang tersimpan. Versi kedua mencoba memperbaikinya dengan `unknown`.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function muat(teks: string): Tugas[] {
          const data: unknown = JSON.parse(teks);
          if (!Array.isArray(data)) return [];

          const hasil: Tugas[] = [];
          for (const item of data) {
            if (typeof item.id === 'string' && typeof item.judul === 'string' && typeof item.selesia === 'boolean') {
              hasil.push(item);
            }
          }
          return hasil;
        }

        const baru = '[{"id":"c3","judul":"Baca bab 2","selesai":true}]';
        console.log(muat(baru).length, 'dari 1 tugas bisa dibaca');
        `,
        { filename: 'muat-jebak.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node muat-jebak.ts
        0 dari 1 tugas bisa dibaca
        `,
      ),
      p(
        'Versi ini terlihat hati-hati, tetapi `tsc` tetap diam, padahal di baris 9 ada salah ketik `selesia`. Akibatnya, data yang benar pun ditolak. Penyebabnya jebakan yang tidak terduga. `Array.isArray` pada nilai `unknown` mempersempitnya menjadi `any[]`, bukan `unknown[]`. Jadi setiap `item` di dalam `for` kembali bertipe `any`, dan semua pemeriksaannya kembali mati. Bahkan `hasil.push(item)` diterima tanpa pemeriksaan bentuk apa pun.',
      ),
      code(
        'ts',
        `
        type Tugas = { id: string; judul: string; selesai: boolean };

        function muat(teks: string): Tugas[] {
          const data: unknown = JSON.parse(teks);
          if (!Array.isArray(data)) return [];
          const isi: unknown[] = data;

          const hasil: Tugas[] = [];
          for (const item of isi) {
            if (
              typeof item === 'object' &&
              item !== null &&
              'id' in item &&
              typeof item.id === 'string' &&
              'judul' in item &&
              typeof item.judul === 'string' &&
              'selesai' in item &&
              typeof item.selesai === 'boolean'
            ) {
              hasil.push({ id: item.id, judul: item.judul, selesai: item.selesai });
            }
          }
          return hasil;
        }

        const lama = '[{"id":"a1","judul":"Belajar closure","done":true},{"id":"b2","judul":"Latihan reduce","done":false}]';
        const baru = '[{"id":"c3","judul":"Baca bab 2","selesai":true}]';

        console.log(muat(lama).length, 'dari 2 tugas lama bisa dibaca');
        console.log(muat(baru).length, 'dari 1 tugas baru bisa dibaca');
        `,
        { filename: 'muat-unknown.ts' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node muat-unknown.ts
        0 dari 2 tugas lama bisa dibaca
        1 dari 1 tugas baru bisa dibaca
        `,
      ),
      p(
        'Satu baris membuat perbedaannya, yaitu `const isi: unknown[] = data` di baris 6. Isi array kini kembali `unknown`, sehingga setiap `item` wajib dibuktikan bentuknya field demi field. Object baru untuk `hasil` juga dibuat dari field yang sudah dibuktikan, bukan `item` mentah. Hasilnya jujur. Data lama ditolak, dan aplikasi bisa memberi tahu pengguna bahwa data lamanya perlu dipindahkan, alih-alih diam-diam menampilkan nol.',
      ),
      p(
        'Untuk membuktikan bahwa pemeriksaannya kini hidup, salah ketik `selesia` dimasukkan ke baris 18 versi terakhir ini.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        muat-typo.ts(18,19): error TS2551: Property 'selesia' does not exist on type 'object & Record<"id", unknown> & Record<"judul", unknown> & Record<"selesai", unknown>'. Did you mean 'selesai'?
        muat-typo.ts(20,52): error TS2322: Type 'unknown' is not assignable to type 'boolean'.
        `,
        {
          caption:
            'muat-typo.ts adalah muat-unknown.ts dengan selesai di baris 18 diganti selesia.',
        },
      ),
      p(
        'Pesan pertama terlihat menakutkan karena tipenya panjang. Gunakan cara membaca dari bagian sebelumnya. Kode `TS2551` berarti property yang tidak ada tetapi mirip dengan yang ada. Tipe panjang itu adalah hasil narrowing, yang kira-kira berbunyi "object yang sudah terbukti punya id, judul, dan selesai". Ujungnya menyebut perbaikannya. Pesan kedua di baris 20 hanyalah akibat dari yang pertama. Karena `selesai` tidak pernah dibuktikan boolean, ia masih `unknown` saat dipakai. Perbaiki baris 18, dan kedua pesan hilang bersamaan.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`'data' is of type 'unknown'`",
            'Nilai `unknown` dipakai sebelum dibuktikan bentuknya',
            'Persempit dengan `typeof`, `!== null`, `in`, dan `Array.isArray`',
          ],
          [
            "`'e' is of type 'unknown'`",
            'Variabel `catch` dipakai seolah selalu `Error`',
            'Periksa dengan `e instanceof Error`',
          ],
          [
            "`Type '\"x\"' is not assignable to type 'never'`",
            'Anggota union baru belum ditangani di sebuah `switch`',
            'Tambahkan `case` untuk anggota yang disebut di pesan',
          ],
          [
            "`Property 'x' does not exist on type 'object & Record<...>'`",
            'Salah ketik setelah narrowing dengan `in`',
            'Baca saran di ujung pesan, dan perbaiki nama field-nya',
          ],
          [
            'Tidak ada pesan, tetapi hasilnya salah atau `TypeError` saat berjalan',
            'Ada `any`, dari tulisanmu sendiri, dari `JSON.parse`, atau dari `Array.isArray` pada `unknown`',
            'Ganti dengan `unknown` atau `unknown[]`, lalu buktikan bentuknya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `any` saat tipe terasa terlalu rumit',
            'Error-nya langsung hilang',
            'Pemeriksaan mati di tempat itu dan di semua nilai yang diambil darinya',
          ],
          [
            'Mengembalikan `JSON.parse(teks)` dari function bertipe kembalian tertentu',
            'Tipe kembaliannya sudah ditulis',
            '`any` dari `JSON.parse` lolos ke tipe apa pun. Tipe kembalian itu menjadi janji palsu',
          ],
          [
            'Mengira `Array.isArray` pada `unknown` menghasilkan array yang aman',
            'Ia sudah memeriksa bahwa nilainya array',
            'Hasilnya `any[]`. Simpan ke variabel `unknown[]` supaya isinya tetap diperiksa',
          ],
          [
            'Menulis `e.message` langsung di `catch`',
            'Biasanya yang dilempar memang Error',
            'Apa saja bisa dilempar, dan mode ketat menolak tebakan itu',
          ],
          [
            'Membaca pesan error dari bawah dan memperbaiki semuanya sekaligus',
            'Supaya cepat selesai',
            'Banyak error di bawah hanyalah akibat error di atas. Perbaiki yang pertama, lalu periksa ulang',
          ],
        ],
      ),
      p(
        'Baris ketiga adalah jebakan yang bahkan sering terlewat oleh orang yang sudah lama memakai TypeScript. Polanya mudah diingat. Setiap kali `Array.isArray` dipakai pada data dari luar, langsung simpan hasilnya ke variabel bertipe `unknown[]`. Satu baris itu memastikan pemeriksaan di bawahnya benar-benar bekerja.',
      ),
      callout(
        'tip',
        'Cari any yang tidak terlihat',
        'Sumber `any` yang tidak kamu tulis sendiri antara lain `JSON.parse`, `Array.isArray` pada `unknown`, dan array yang dimulai dari `[]` tanpa tipe seperti di sub-bab 6.3. Setiap kali `tsc` diam padahal kamu yakin ada yang salah, curigai salah satunya.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        '`any` mematikan pemeriksaan, dan sifatnya menular ke setiap nilai yang diambil darinya.',
        '`JSON.parse` menghasilkan `any`. Simpan hasilnya ke variabel `unknown`.',
        '`unknown` wajib dipersempit sebelum dipakai. Variabel `catch` di mode ketat juga `unknown`.',
        '`Array.isArray` pada `unknown` menghasilkan `any[]`. Simpan ke `unknown[]`.',
        '`never` di cabang `default` membuat `tsc` menunjuk `switch` yang lupa menangani anggota union baru.',
        'Baca pesan error dari posisi, kode, kalimat utama, baris menjorok, lalu saran. Perbaiki error paling atas dulu.',
      ),
      references(
        {
          label: 'Everyday Types, bagian any',
          href: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#any',
          source: 'TypeScript',
          note: 'Apa yang terjadi saat sebuah nilai bertipe any, dan hubungannya dengan noImplicitAny.',
        },
        {
          label: 'More on Functions, bagian unknown dan never',
          href: 'https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown',
          source: 'TypeScript',
          note: 'Kenapa unknown lebih aman daripada any, dan kapan never muncul.',
        },
        {
          label: 'Narrowing, bagian Exhaustiveness checking',
          href: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking',
          source: 'TypeScript',
          note: 'Pola never di cabang default yang dipakai di sub-bab ini.',
        },
        {
          label: 'useUnknownInCatchVariables',
          href: 'https://www.typescriptlang.org/tsconfig/#useUnknownInCatchVariables',
          source: 'TypeScript',
          note: 'Pengaturan bagian dari mode ketat yang membuat variabel catch bertipe unknown.',
        },
        {
          label: 'pretty',
          href: 'https://www.typescriptlang.org/tsconfig/#pretty',
          source: 'TypeScript',
          note: 'Tampilan pesan berwarna dengan kutipan kode, yang menyala sebagai bawaan.',
        },
      ),
    ],
  ),
  written(
    'praktik-tipe-todo',
    'Praktik: Memberi Tipe pada Logika To-Do List',
    28,
    'Memindahkan modul To-Do List dari bab 1 ke TypeScript langkah demi langkah, lalu melihat bug apa saja yang ikut tertangkap.',
    [
      p(
        'Di bab 1 kamu menulis `todo.js`, modul logika To-Do List yang tidak menyentuh DOM sama sekali, beserta `main.js` untuk mencobanya. Praktik ini memindahkan kedua file itu ke TypeScript. Kamu tidak menulis logika baru. Setiap baris kode yang kamu ubah hanya menambah tipe, sehingga setiap error yang muncul adalah sesuatu yang selama ini tersembunyi di kodemu sendiri.',
      ),
      p(
        'Kerjakan di folder `belajar-ts` dari sub-bab 6.2. Buat folder `src` di dalamnya, lalu salin `todo.js` dan `main.js` dari bab 1 ke sana. Kalau file bab 1-mu sudah hilang, salin dari materi sub-bab praktik bab 1. Hasilmu seharusnya sama dengan yang tertulis di sini, kecuali id dan waktu yang memang acak.',
      ),

      terms(
        {
          term: 'migrasi',
          meaning:
            'Memindahkan kode yang sudah berjalan ke bahasa, versi, atau tool lain tanpa mengubah perilakunya. Di praktik ini, migrasi berarti mengganti `.js` menjadi `.ts` lalu menambah tipe sampai `npx tsc` diam, sementara keluaran `node` tetap sama seperti di bab 1.',
        },
        {
          term: 'import type',
          meaning:
            "Bentuk `import` khusus untuk mengambil tipe dari file lain, ditulis `import type { Tugas } from './todo.ts'`. Tipe tidak ada saat program berjalan, jadi `import` biasa untuk tipe akan gagal di Node. Kata `type` memberi tahu Node agar membuang baris itu bersama tipe lainnya. Pengaturan `verbatimModuleSyntax` di `tsconfig.json` mewajibkannya.",
        },
        {
          term: 'akhiran .ts di import',
          meaning:
            "Saat file TypeScript mengimpor file TypeScript lain, nama file ditulis lengkap dengan akhiran `.ts`, seperti `'./todo.ts'`. Node membutuhkannya karena ia menjalankan file `.ts` apa adanya, tanpa mengubahnya menjadi `.js` lebih dulu. Pengaturan `rewriteRelativeImportExtensions` membuat `tsc` menerima bentuk ini. Bab 8 membahas alasannya lebih lengkap.",
        },
      ),

      h2('1. Ganti nama, lalu biarkan tsc bicara'),
      p(
        "Ganti nama `src/todo.js` menjadi `src/todo.ts` dan `src/main.js` menjadi `src/main.ts`. Di baris pertama `main.ts`, ganti `'./todo.js'` menjadi `'./todo.ts'`. Jangan menambah tipe apa pun dulu. Jalankan pemeriksaan.",
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/main.ts(3,5): error TS7034: Variable 'daftar' implicitly has type 'any[]' in some locations where its type cannot be determined.
        src/main.ts(5,17): error TS7005: Variable 'daftar' implicitly has an 'any[]' type.
        src/todo.ts(9,27): error TS7006: Parameter 'judul' implicitly has an 'any' type.
        src/todo.ts(25,24): error TS7006: Parameter 'daftar' implicitly has an 'any' type.
        src/todo.ts(25,32): error TS7006: Parameter 'tugas' implicitly has an 'any' type.
        src/todo.ts(29,23): error TS7006: Parameter 'daftar' implicitly has an 'any' type.
        src/todo.ts(29,31): error TS7006: Parameter 'id' implicitly has an 'any' type.
        src/todo.ts(30,25): error TS7006: Parameter 't' implicitly has an 'any' type.
        `,
        {
          caption:
            'Delapan baris pertama dari 26. Delapan belas baris sisanya juga TS7006 untuk parameter lain di todo.ts.',
        },
      ),
      p(
        'Dua puluh enam error terlihat banyak, tetapi polanya hanya dua. Hampir semuanya `TS7006` dari sub-bab 6.4, yaitu parameter tanpa tipe. Perhatikan yang menunjuk parameter `t`, misalnya di baris 30. Itu parameter callback di dalam `filter` dan `map`. Mereka tidak perlu diperbaiki satu per satu. Callback hanya bisa menebak tipe `t` kalau `daftar` sudah bertipe, jadi begitu parameter `daftar` diberi tipe, error untuk `t` hilang sendiri. Ini contoh aturan dari sub-bab 6.7, banyak error di bawah hanyalah akibat error di atas.',
      ),

      h2('2. Ganti JSDoc dengan type'),
      p(
        'Di bab 1, bentuk sebuah tugas ditulis sebagai komentar JSDoc. Di TypeScript, komentar itu diganti dengan tipe sungguhan, dan keterangan di setiap field dipertahankan sebagai komentar biasa.',
      ),
      code(
        'ts',
        `
        export type Tugas = {
          id: string; // Identitas unik dan stabil
          judul: string; // Selalu sudah di-trim, tidak pernah kosong
          selesai: boolean;
          dibuatPada: string; // ISO 8601
        };
        `,
      ),
      p(
        'Kata `export` di depan `type` membuat tipe ini bisa dipakai file lain, persis seperti `export` pada function. Bedanya dengan JSDoc, tipe ini benar-benar diperiksa. Setiap object yang mengaku sebuah `Tugas` wajib punya keempat field ini, dan studi kasus praktik ini memperlihatkan bahwa janji itu ternyata pernah dilanggar di bab 1.',
      ),

      h2('3. Tipe pada setiap function'),
      p(
        'Beri tipe pada setiap parameter, dan tulis tipe kembalian untuk setiap function yang di-`export`, sesuai saran sub-bab 6.4. Function yang dipakai file lain adalah tempat janji paling berharga.',
      ),
      code(
        'ts',
        `
        export function tambah(daftar: Tugas[], tugas: Tugas): Tugas[] {
          return [...daftar, tugas];
        }

        export function hapus(daftar: Tugas[], id: string): Tugas[] {
          return daftar.filter((t) => t.id !== id);
        }
        `,
      ),
      p(
        'Isi function tidak berubah sedikit pun. Hanya tanda tangannya yang bertambah. Lakukan hal yang sama untuk `buatTugas`, `toggleSelesai`, `ubahJudul`, dan `cari`. Setelah itu, jalankan `npx tsc` lagi, dan semua error untuk parameter `t` sudah lenyap tanpa kamu menyentuhnya.',
      ),

      h2('4. FILTER tidak lagi dibutuhkan'),
      p(
        'Di bab 1, object `FILTER` dibuat supaya nama filter tidak salah ketik. Coba pertahankan object itu, lalu beri tipe `Filter` dari sub-bab 6.6 pada parameter `saring`.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/main.ts(7,28): error TS2345: Argument of type 'string' is not assignable to parameter of type 'Filter'.
        `,
        {
          caption:
            'Dari versi antara, ketika FILTER masih dipertahankan dan main.ts memanggil saring(daftar, FILTER.AKTIF).',
        },
      ),
      p(
        "`FILTER.AKTIF` bertipe `string`, bukan `'aktif'`. Field sebuah object bisa diubah nanti, jadi TypeScript memberinya tipe longgar seperti variabel `let` di sub-bab 6.3. Ada cara membuat field seperti ini bertipe literal, dan sub-bab 7.2 membahasnya. Tetapi pertanyaan yang lebih penting adalah apakah object `FILTER` masih dibutuhkan. Jawabannya tidak. Ia dibuat untuk mencegah salah ketik, dan literal union sudah melakukannya dengan lebih baik, termasuk menawarkan ketiga pilihan saat kamu mengetik di editor. Hapus `FILTER`, lalu tulis `saring` dengan pengaman `never` dari sub-bab 6.7.",
      ),
      p('Inilah `todo.ts` setelah keempat langkah.'),
      code(
        'ts',
        `
        export type Tugas = {
          id: string; // Identitas unik dan stabil
          judul: string; // Selalu sudah di-trim, tidak pernah kosong
          selesai: boolean;
          dibuatPada: string; // ISO 8601
        };

        export type Filter = 'semua' | 'aktif' | 'selesai';

        export function buatTugas(judul: string): Tugas {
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
        export function tambah(daftar: Tugas[], tugas: Tugas): Tugas[] {
          return [...daftar, tugas];
        }

        export function hapus(daftar: Tugas[], id: string): Tugas[] {
          return daftar.filter((t) => t.id !== id);
        }

        export function toggleSelesai(daftar: Tugas[], id: string): Tugas[] {
          return daftar.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t));
        }

        export function ubahJudul(daftar: Tugas[], id: string, judulBaru: string): Tugas[] {
          const bersih = judulBaru.trim();
          if (bersih.length === 0) throw new Error('Judul tugas tidak boleh kosong');

          return daftar.map((t) => (t.id === id ? { ...t, judul: bersih } : t));
        }

        export function saring(daftar: Tugas[], filter: Filter): Tugas[] {
          switch (filter) {
            case 'aktif':
              return daftar.filter((t) => !t.selesai);
            case 'selesai':
              return daftar.filter((t) => t.selesai);
            case 'semua':
              return daftar;
            default: {
              const tidakDikenal: never = filter;
              throw new Error(\`Filter tidak dikenal: \${tidakDikenal}\`);
            }
          }
        }

        export function cari(daftar: Tugas[], kata: string): Tugas[] {
          const q = kata.trim().toLowerCase();
          if (q.length === 0) return daftar;
          return daftar.filter((t) => t.judul.toLowerCase().includes(q));
        }

        export type Ringkasan = { total: number; selesai: number; aktif: number; persen: number };

        export function ringkasan(daftar: Tugas[]): Ringkasan {
          const selesai = daftar.filter((t) => t.selesai).length;
          return {
            total: daftar.length,
            selesai,
            aktif: daftar.length - selesai,
            // Perhatikan penjaga pembagian nol — daftar kosong itu kasus yang sah
            persen: daftar.length === 0 ? 0 : Math.round((selesai / daftar.length) * 100),
          };
        }
        `,
        { filename: 'src/todo.ts' },
      ),
      p(
        'Ada satu tipe baru, `Ringkasan`, untuk nilai kembalian `ringkasan`. Dengan tipe bernama, pemakai function ini bisa melihat bentuk hasilnya tanpa membaca isinya. Perhatikan juga `ubahJudul`. Ia punya dua parameter `string` berturut-turut, persis keadaan argumen tertukar di sub-bab 6.4. Praktik ini sengaja tidak mengubah bentuknya supaya tetap setia pada bab 1, dan mengubahnya menjadi parameter object menjadi salah satu latihan di checklist.',
      ),

      h2('5. Perbarui main.ts'),
      code(
        'ts',
        `
        import { buatTugas, tambah, toggleSelesai, saring, ringkasan } from './todo.ts';
        import type { Tugas } from './todo.ts';

        let daftar: Tugas[] = [];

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
        { filename: 'src/main.ts' },
      ),
      p(
        "Dibanding `main.js` di bab 1, hanya tiga hal yang berubah. Baris `import` menunjuk `./todo.ts` dan tidak lagi mengambil `FILTER`. Ada baris kedua, `import type`, untuk mengambil tipe `Tugas`. `let daftar = []` menjadi `let daftar: Tugas[] = []`, pelajaran array kosong dari sub-bab 6.3. Pemanggilan `saring` memakai `'aktif'` langsung.",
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
        │ 0       │ '7a5d24dd-d517-4bf1-a200-4b23f4272a74' │ 'Belajar closure' │ true    │ '2026-10-09T22:39:11.816Z' │
        │ 1       │ '6b87db1d-aaa9-4692-8146-6482e779f090' │ 'Latihan reduce'  │ false   │ '2026-10-09T22:39:11.817Z' │
        │ 2       │ 'adb90604-2d64-48c5-ab59-dea3e33f51aa' │ 'Baca bab 2'      │ false   │ '2026-10-09T22:39:11.817Z' │
        └─────────┴────────────────────────────────────────┴───────────────────┴─────────┴────────────────────────────┘
        2
        { total: 3, selesai: 1, aktif: 2, persen: 33 }
        `,
        { caption: 'Isi kolom id dan dibuatPada selalu berbeda setiap kali dijalankan.' },
      ),
      p(
        '`npx tsc` diam, dan keluaran `node` sama dengan bab 1. Migrasinya berhasil, karena perilaku program tidak berubah sedikit pun, sementara setiap pemanggilannya kini diperiksa.',
      ),

      h2('6. Uji jalur yang gagal'),
      p(
        'Bab 1 menutup praktiknya dengan menguji keadaan yang tidak nyaman. Ulangi pengujian itu dalam file baru.',
      ),
      code(
        'ts',
        `
        import { buatTugas, hapus, saring, ringkasan } from './todo.ts';

        // Judul kosong harus ditolak, bukan diam-diam masuk
        try {
          buatTugas('   ');
        } catch (e) {
          console.log('OK, ditolak:', e instanceof Error ? e.message : String(e));
        }

        // Daftar kosong tidak boleh membuat apa pun jatuh
        console.log(ringkasan([]));
        console.log(saring([], 'aktif'));

        // Id yang tidak ada tidak boleh mengubah apa pun dan tidak boleh error
        const daftar = [buatTugas('Belajar closure')];
        console.log(hapus(daftar, 'id-yang-tidak-ada').length === daftar.length);
        `,
        { filename: 'src/uji.ts' },
      ),
      code(
        'bash',
        `
        $ node src/uji.ts
        OK, ditolak: Judul tugas tidak boleh kosong
        { total: 0, selesai: 0, aktif: 0, persen: 0 }
        []
        true
        `,
      ),
      p(
        "Ada satu pengujian dari bab 1 yang tidak ikut ditulis, yaitu memanggil `saring` dengan filter `'entah'`. Di TypeScript, pemanggilan itu bahkan tidak bisa ditulis.",
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/uji-filter.ts(3,40): error TS2345: Argument of type '"entah"' is not assignable to parameter of type 'Filter'.
        `,
        {
          caption:
            "uji-filter.ts berisi satu pemanggilan, saring([buatTugas('Belajar closure')], 'entah').",
        },
      ),
      p(
        'Pengujian yang dulu harus dijalankan untuk membuktikan bahwa filter salah ditolak kini digantikan pemeriksaan yang terjadi sebelum apa pun dijalankan. `throw` di cabang `default` tetap dipertahankan untuk nilai yang datang dari luar, misalnya dari elemen `<select>`, karena nilai seperti itu tidak bisa diperiksa `tsc`. Hapus `uji-filter.ts` sebelum lanjut.',
      ),

      h2('Apa yang baru saja kamu pakai'),
      table(
        ['Sub-bab', 'Dipakai di praktik ini'],
        [
          ['6.2 Folder kerja', '`node` untuk menjalankan, `npx tsc` untuk memeriksa'],
          ['6.3 Inference', '`let daftar: Tugas[] = []`, karena array kosong tidak bisa ditebak'],
          ['6.4 Function', 'Tipe parameter dan tipe kembalian pada setiap function yang di-export'],
          ['6.5 Object', '`type Tugas` menggantikan JSDoc, `Ringkasan` untuk nilai kembalian'],
          ['6.6 Union', '`type Filter` menggantikan object `FILTER`'],
          ['6.7 never', 'Pengaman `never` di cabang `default` milik `saring`'],
        ],
      ),
      checklist(
        'frontend-basic/fondasi-typescript/praktik',
        'Checklist praktik 6.8',
        '`todo.ts` dan `main.ts` lolos `npx tsc` tanpa satu error pun',
        'Keluaran `node src/main.ts` sama dengan keluaran `main.js` di bab 1, kecuali id dan waktu',
        'Tidak ada satu pun `any`, baik ditulis sendiri maupun yang datang dari array kosong',
        'Setiap function yang di-export punya tipe kembalian',
        'Object `FILTER` sudah dihapus dan `saring` memakai `Filter` dengan pengaman `never`',
        'Latihan tambahan, ubah `ubahJudul` supaya menerima object `{ id, judulBaru }` seperti di sub-bab 6.4',
      ),

      divider,
      h2('Studi kasus di project nyata'),
      p(
        'Studi kasus bab 1 menambahkan `buatToko`, wadah daftar tugas yang bisa diurungkan. Kodenya ditulis di file terpisah. Ini hasil memberi tipe pada file itu, tanpa mengubah logikanya, hanya dengan empat tambahan, yaitu `import type`, tipe untuk `awal`, tipe untuk `riwayat`, dan tipe untuk parameter `judul` serta `selesai`.',
      ),
      code(
        'bash',
        `
        $ npx tsc
        src/toko.ts(19,17): error TS2322: Type 'Tugas | { id: \`\${string}-\${string}-\${string}-\${string}-\${string}\`; judul: string; selesai: false; }' is not assignable to type 'Tugas'.
          Property 'dibuatPada' is missing in type '{ id: \`\${string}-\${string}-\${string}-\${string}-\${string}\`; judul: string; selesai: false; }' but required in type 'Tugas'.
        src/toko.ts(19,28): error TS2741: Property 'dibuatPada' is missing in type '{ id: \`\${string}-\${string}-\${string}-\${string}-\${string}\`; judul: string; selesai: false; }' but required in type 'Tugas'.
        src/toko.ts(33,31): error TS2322: Type 'Tugas[] | undefined' is not assignable to type 'Tugas[]'.
          Type 'undefined' is not assignable to type 'Tugas[]'.
        `,
      ),
      p(
        'Tiga pesan, tetapi masalahnya dua. Dua pesan pertama menunjuk baris 19, yaitu method `tambah` di `buatToko`. Di bab 1, method itu membuat tugas sebagai `{ id: crypto.randomUUID(), judul, selesai: false }`, tanpa `dibuatPada`. Padahal kontrak data di bab yang sama menulis bahwa setiap tugas punya `dibuatPada`. Bug ini sudah ada sejak bab 1, dan tidak pernah terlihat karena tidak ada kode yang membaca `dibuatPada` dari tugas buatan `buatToko`. Inilah bug yang ditandai callout di praktik bab 1. TypeScript menemukannya di menit pertama.',
      ),
      p(
        'Bagian yang berbentuk `${string}-${string}-${string}-${string}-${string}` di dalam pesan itu adalah tipe hasil `crypto.randomUUID()`. Artinya teks yang tersusun dari lima bagian yang dipisah tanda minus, persis bentuk UUID. Kamu tidak perlu menulis tipe seperti itu sendiri. Cukup kenali bahwa itu masih sejenis `string`.',
      ),
      p(
        'Pesan ketiga menunjuk method `urungkan`, yang menulis `if (riwayat.length > 0) daftar = riwayat.pop();`. Bagi manusia, kodenya jelas aman, karena `pop` hanya dipanggil saat riwayat tidak kosong. Bagi TypeScript, `pop` selalu bisa menghasilkan `undefined`, dan pemeriksaan `length` tidak terhubung dengan hasil `pop`. Perbaikannya menyimpan hasil `pop` lalu memeriksanya, sehingga pemeriksaan dan pemakaiannya menyatu.',
      ),
      code(
        'ts',
        `
        // Di method tambah, pakai buatTugas supaya judul divalidasi dan dibuatPada terisi.
        daftar = [...daftar, buatTugas(judul)];

        // Di method urungkan, periksa hasil pop itu sendiri.
        const sebelumnya = riwayat.pop();
        if (sebelumnya !== undefined) daftar = sebelumnya;
        `,
        { caption: 'Dua perubahan di toko.ts. Selebihnya sama dengan bab 1.' },
      ),
      code(
        'bash',
        `
        $ npx tsc
        $ node src/coba-toko.ts
        [ 24, 24 ]
        [ true, true ]
        [ false, false ]
        0 tugas setelah urungkan berkali-kali
        `,
        {
          caption:
            'coba-toko.ts menambah dua tugas, mencetak panjang dibuatPada, menandai semua, lalu mengurungkan beberapa kali.',
        },
      ),
      p(
        'Panjang `dibuatPada` kini 24 karakter, panjang waktu ISO seperti `2026-10-09T22:39:11.816Z`. Perbaikan pertama bahkan memberi bonus. Karena `tambah` kini memakai `buatTugas`, judul kosong ikut ditolak di sini, sesuatu yang di bab 1 hanya berlaku untuk satu jalur pembuatan tugas. Pelajarannya bukan bahwa kode bab 1 buruk. Kode JavaScript yang ditulis dengan hati-hati pun menyimpan janji yang tidak ditepati, dan tidak ada yang tahu sampai sebuah pemeriksa membaca semuanya sekaligus.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        src/main.ts(1,63): error TS1484: 'Tugas' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.

        SyntaxError: The requested module './todo.ts' does not provide an export named 'Tugas'
        `,
        {
          caption:
            'Baris pertama dari `npx tsc`, baris kedua dari `node src/main.ts`, ketika Tugas diimpor lewat import biasa bersama function.',
        },
      ),
      p(
        'Ini error paling khas saat memecah TypeScript ke beberapa file. Kalau `Tugas` diimpor bersama function di satu `import` biasa, `tsc` menolaknya, dan Node juga gagal saat berjalan. Alasan Node masuk akal. Tipe dibuang dari `todo.ts`, jadi saat program berjalan memang tidak ada apa pun bernama `Tugas` untuk diimpor. Kata `type` di `import type` membuat Node membuang baris itu juga.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`'Tugas' is a type and must be imported using a type-only import`",
            'Tipe diimpor lewat `import` biasa',
            'Pindahkan ke `import type { Tugas }`',
          ],
          [
            "`does not provide an export named 'Tugas'`",
            'Kesalahan yang sama, terlihat saat program dijalankan',
            'Sama, pakai `import type`',
          ],
          [
            "`Variable 'daftar' implicitly has type 'any[]' in some locations`",
            'Array dimulai dari `[]` tanpa tipe',
            'Tulis `let daftar: Tugas[] = []`',
          ],
          [
            "`Argument of type 'string' is not assignable to parameter of type 'Filter'`",
            'Field object seperti `FILTER.AKTIF` bertipe `string`, bukan literal',
            'Pakai literal langsung, atau lihat sub-bab 7.2',
          ],
          [
            "`Property 'dibuatPada' is missing`",
            'Object dibuat sendiri tanpa field wajib',
            'Buat lewat function yang memang bertugas membuatnya, seperti `buatTugas`',
          ],
          [
            "`Type 'Tugas[] | undefined' is not assignable to type 'Tugas[]'`",
            'Hasil `pop`, `find`, atau `shift` dipakai tanpa diperiksa',
            'Simpan hasilnya ke variabel, lalu periksa variabel itu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memperbaiki 26 error satu per satu dari atas ke bawah',
            'Semua pesan harus dibereskan',
            'Separuhnya akibat parameter `daftar` tanpa tipe. Perbaiki tanda tangan function dulu, lalu periksa ulang',
          ],
          [
            'Menambah tipe sekaligus mengubah logika',
            'Mumpung sedang menyunting',
            'Kalau keluarannya berubah, kamu tidak tahu apakah karena tipe atau karena logika. Migrasi dulu, ubah logika belakangan',
          ],
          [
            'Menulis `: any` supaya 26 error langsung hilang',
            'Programnya toh sudah jalan di bab 1',
            'Semua pemeriksaan mati, dan bug `dibuatPada` di studi kasus tidak akan pernah ditemukan',
          ],
          [
            'Mempertahankan `FILTER` dan memaksanya dengan `as`',
            'Supaya `main.ts` tidak perlu diubah',
            '`as` tidak memeriksa apa pun, seperti di sub-bab 6.6. Literal union sudah melakukan tugas `FILTER` dengan lebih baik',
          ],
          [
            'Mengimpor tipe lewat `import` biasa',
            'Di JavaScript semua impor ditulis sama',
            'Ditolak `tsc` dengan TS1484 dan gagal di Node saat berjalan',
          ],
        ],
      ),
      p(
        'Baris kedua adalah kebiasaan yang paling menyelamatkan dalam migrasi apa pun. Selama migrasi, keluaran program adalah alat ukurmu. Kalau keluarannya tetap sama, migrasinya benar. Begitu logika ikut diubah di waktu yang sama, alat ukur itu tidak berlaku lagi.',
      ),
      callout(
        'tip',
        'Bandingkan keluaran sebelum dan sesudah',
        'Sebelum migrasi, simpan keluaran `node src/main.js` ke file teks. Setelah migrasi, bandingkan dengan keluaran `node src/main.ts`. Selain id dan waktu yang acak, keduanya harus sama persis.',
      ),

      divider,
      h2('Rangkuman'),
      ul(
        'Migrasi dimulai dengan mengganti nama file, lalu membiarkan `npx tsc` menunjukkan apa yang perlu diberi tipe.',
        'Beri tipe pada tanda tangan function lebih dulu. Error di parameter callback biasanya hilang sendiri.',
        'JSDoc diganti `type` yang benar-benar diperiksa, dan object konstanta seperti `FILTER` bisa diganti literal union.',
        'Tipe diimpor dengan `import type`, dan file `.ts` diimpor lengkap dengan akhirannya.',
        'Keluaran program sebelum dan sesudah migrasi harus sama. Itu tanda migrasinya benar.',
        'Memberi tipe pada kode lama sering menemukan bug lama, seperti tugas tanpa `dibuatPada` di `buatToko`.',
      ),
      references(
        {
          label: 'Migrating from JavaScript',
          href: 'https://www.typescriptlang.org/docs/handbook/migrating-from-javascript.html',
          source: 'TypeScript',
          note: 'Panduan resmi memindahkan project JavaScript ke TypeScript secara bertahap.',
        },
        {
          label: 'Modules, bagian import type',
          href: 'https://www.typescriptlang.org/docs/handbook/2/modules.html#import-type',
          source: 'TypeScript',
          note: 'Bentuk import khusus untuk tipe.',
        },
        {
          label: 'verbatimModuleSyntax',
          href: 'https://www.typescriptlang.org/tsconfig/#verbatimModuleSyntax',
          source: 'TypeScript',
          note: 'Pengaturan yang mewajibkan import type, supaya impor tipe tidak tersisa saat program berjalan.',
        },
        {
          label: 'Modules: TypeScript',
          href: 'https://nodejs.org/api/typescript.html',
          source: 'Node.js',
          note: 'Kenapa Node gagal saat tipe diimpor tanpa kata type, dan kenapa akhiran .ts wajib ditulis.',
        },
      ),
    ],
  ),
];
