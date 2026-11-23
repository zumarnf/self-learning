import {
  callout,
  checklist,
  code,
  h2,
  p,
  references,
  table,
  terms,
  ul,
} from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * QA Automation — Chapter 2, eight lessons.
 *
 * The reader's first Playwright suite, added to the same uji-kedai folder as chapter 1: when to
 * automate, installing Playwright and its browser, a first test, role and label locators,
 * web-first assertions and auto-wait, running and the HTML report, the trace viewer, and a practice
 * that catches bug B1 through the browser on Kedai Buku 1.4.2 and sees it green on 1.5.1.
 *
 * Playwright 1.64.0 with Chrome for Testing 156 (revision 1248), Node 24.21.0, npm 11.19.0, run as
 * an unprivileged user in node:24-bookworm with the system libraries `install-deps` adds, so the
 * reader's commands and paths are reproduced exactly. Every output was captured in the cumulative
 * folder state the reader has at that lesson (the config of lesson 2.2 for 2.3 to 2.5, and so on).
 * Transcripts are in plans/kategori-qa-automation/keluaran/bab2-*.txt. Report and trace viewer
 * contents described in 2.6 to 2.8 were read from the served pages with a browser, not assumed.
 */
export const lessons: LessonDraft[] = [
  written(
    'kapan-otomatisasi-layak',
    'Kapan Test Otomatis Layak Ditulis',
    15,
    'Memilih test mana yang pantas diotomasi, di lapisan mana ia ditulis, dan kenapa test otomatis harus berpegang pada requirement, bukan pada perilaku aplikasi hari ini.',
    [
      p(
        'Di QA Basic sub-bab 4.4, Rina memperkirakan satu putaran regression testing fitur pesanan Kedai Buku memakan 4,3 sampai 6,7 jam kerja. Setiap rilis butuh putaran baru, dan setiap putaran mengulang langkah yang hampir sama. Di bab 1 kategori ini, dua test API memeriksa katalog dan bug umur 17 dalam sekitar seperempat detik, dan bisa diulang kapan saja tanpa ada yang lelah atau lupa satu langkah.',
      ),
      p(
        'Perbandingan itu menggoda untuk disimpulkan begini, otomasi semuanya. Kesimpulan itu keliru. Test otomatis harus ditulis, dirawat setiap kali aplikasi berubah, dan diselidiki setiap kali ia merah. Test yang salah pilih menghabiskan waktu lebih banyak daripada yang ia hemat. Sub-bab ini membahas tiga keputusan yang diambil sebelum baris pertama Playwright ditulis, yaitu test mana yang layak diotomasi, di lapisan mana ia ditulis, dan apa yang ia periksa.',
      ),
      p(
        'Bayangkan mesin cuci. Untuk cucian yang sama setiap minggu, mesin jauh lebih cepat dan lebih rapi daripada tangan. Untuk noda aneh di kemeja baru, kamu tetap memeriksanya sendiri dan memutuskan cara membersihkannya. Batas analoginya, mesin cuci setidaknya mencuci semua yang dimasukkan. Test otomatis hanya memeriksa persis hal yang kamu tulis di dalamnya. Bagian yang tidak kamu tulis tidak tersentuh sama sekali, sebersih apa pun hasilnya terlihat.',
      ),

      terms(
        {
          term: 'test automation',
          meaning:
            'Menjalankan test dengan program, bukan dengan tangan, dibaca "tes otomeisyen". Program menjalankan langkahnya, membandingkan hasil dengan yang diharapkan, dan melaporkan lulus atau gagal. Yang diotomasi adalah pelaksanaan dan pemeriksaannya. Memilih apa yang diuji tetap pekerjaan tester.',
        },
        {
          term: 'end-to-end test',
          meaning:
            'Test yang menjalankan aplikasi utuh seperti pengguna, dari halaman di browser sampai server dan database, dibaca "en tu en tes", sering disingkat E2E. Test Playwright di bab ini termasuk jenis ini. Paling mirip pengalaman pengguna, tetapi paling lambat dan paling banyak bagian yang bisa bermasalah.',
        },
        {
          term: 'test pyramid',
          meaning:
            'Gambaran pembagian test berbentuk piramida, dibaca "tes piramid". Lapisan bawah berisi banyak test kecil yang cepat, misalnya unit test milik developer. Lapisan tengah berisi test API. Puncaknya berisi sedikit test end-to-end. Makin ke atas, test makin lambat dan makin mahal dirawat, sehingga jumlahnya dibuat makin sedikit.',
        },
        {
          term: 'biaya perawatan',
          meaning:
            'Waktu yang dihabiskan untuk menjaga test tetap benar setelah aplikasi berubah, misalnya karena teks tombol diganti atau data contoh bertambah. Biaya ini dibayar berulang selama test itu ada, berbeda dengan biaya menulisnya yang dibayar sekali.',
        },
        {
          term: 'oracle',
          meaning:
            'Sumber yang menentukan hasil yang benar untuk sebuah test, dibaca "orakel". Di QA Basic, oracle-nya adalah requirement Kedai Buku versi 1.3. Aplikasi yang sedang diuji tidak boleh menjadi oracle bagi dirinya sendiri.',
        },
      ),

      h2('Yang layak dan tidak layak diotomasi'),
      p(
        'Pertanyaan pertama bukan "bisakah ini diotomasi", karena hampir semua bisa. Pertanyaannya, apakah hasil otomasi ini sepadan dengan biaya menulis dan merawatnya. Tabel berikut memakai pekerjaan yang sudah kamu lakukan di QA Basic sebagai contoh.',
      ),
      table(
        ['Pekerjaan di QA Basic', 'Layak diotomasi?', 'Alasannya'],
        [
          [
            'Regression suite 20 test di sub-bab 4.5',
            'Ya, kandidat terkuat',
            'Dijalankan ulang setiap rilis, langkahnya tetap, hasilnya angka dan status yang bisa dibandingkan',
          ],
          [
            'Batas umur dan jumlah barang dari BVA bab 2',
            'Ya',
            'Requirement-nya stabil dan setiap perbaikan di sekitarnya perlu dicek ulang',
          ],
          [
            'Smoke test tiga alamat di sub-bab 1.6',
            'Ya',
            'Dijalankan paling sering, sebelum test lain, dan sudah berbentuk skrip',
          ],
          [
            'Sesi exploratory testing di bab 2 dan 3',
            'Tidak',
            'Nilainya datang dari penilaian manusia yang berubah arah saat menemukan hal aneh',
          ],
          [
            'Menilai apakah halaman nyaman dipakai',
            'Tidak',
            'Tidak ada hasil benar atau salah yang bisa dibandingkan mesin',
          ],
          [
            'Fitur yang requirement-nya masih berubah setiap hari',
            'Belum',
            'Test akan ditulis ulang sebelum sempat menghemat apa pun',
          ],
        ],
      ),
      p(
        'Polanya terlihat dari kolom alasan. Yang layak diotomasi adalah pemeriksaan yang diulang, punya hasil yang jelas benar atau salah, dan menyentuh bagian yang requirement-nya sudah tetap. Silabus ISTQB menyebut regression testing sebagai kandidat kuat otomasi karena alasan yang sama, seperti dikutip di QA Basic sub-bab 4.5. Yang tidak layak justru pekerjaan yang paling membutuhkan seorang tester, yaitu menilai, menebak, dan bertanya.',
      ),

      h2('Di lapisan mana test ditulis'),
      p(
        'Bug umur 17 bisa ditangkap dari dua tempat. Test API di bab 1 mengirim permintaan langsung ke `POST /api/daftar`, dan di Kedai Buku 1.5.1 test itu selesai dalam sekitar 50 milidetik. Test UI di sub-bab 2.8 nanti membuka browser, mengisi empat kolom, mengklik tombol, lalu membaca pesan, dan di versi yang sama ia selesai dalam sekitar 360 milidetik. Kedua angka berasal dari mesin penulis dan akan berbeda di komputermu, tetapi perbandingannya hampir selalu sama arahnya.',
      ),
      p(
        'Selisih itu kecil untuk satu test, dan menjadi besar untuk ratusan test. Test UI juga punya lebih banyak bagian yang bisa gagal tanpa ada bug, misalnya browser yang lambat atau tombol yang belum muncul. Karena itu test pyramid menyarankan sebagian besar pemeriksaan ditulis di lapisan yang lebih rendah, dan test UI disimpan untuk hal yang memang hanya bisa dilihat lewat UI.',
      ),
      table(
        ['Lapisan', 'Siapa yang biasanya menulis', 'Contoh di Kedai Buku', 'Yang bisa ditangkap'],
        [
          [
            'Unit test',
            'Developer',
            'Tidak tersedia untukmu, karena tester tidak memegang kode fungsi di dalam server',
            'Kesalahan hitung di satu fungsi, sebelum aplikasi dijalankan',
          ],
          [
            'Test API',
            'Tester dan developer',
            'Suite `tests/api.test.ts` dari bab 1, bab 4 kategori ini',
            'Aturan bisnis di server, misalnya batas umur, potongan, ongkir, otorisasi',
          ],
          [
            'Test end-to-end',
            'Tester',
            'Test Playwright di bab 2 dan 3',
            'Formulir, pesan, tombol yang bisa dijangkau, alur yang menyambungkan beberapa langkah',
          ],
        ],
      ),
      p(
        'Untuk bug umur 17, test API sudah cukup membuktikan bahwa server menolak. Test UI tetap berguna karena ia memeriksa hal yang tidak dilihat test API, yaitu bahwa formulir mengirim umur dengan benar dan pesan penolakannya sampai ke layar pengguna. Kategori ini menulis keduanya, dan setiap kali memilih, ia menyebut alasan pilihannya.',
      ),

      h2('Test memeriksa requirement, bukan perilaku hari ini'),
      p(
        'Keputusan ketiga paling sering dilanggar tester yang baru mulai menulis kode. Cara tercepat menulis expected result adalah menjalankan aplikasinya, melihat apa yang terjadi, lalu menyalinnya ke assertion. Hasilnya test yang selalu lulus di versi hari ini, termasuk untuk semua bug yang ada di versi itu. Oracle sebuah test harus berasal dari luar aplikasi, yaitu requirement, persis seperti expected result di test case QA Basic bab 2.',
      ),
      callout(
        'info',
        'Sumber expected result tidak berubah',
        'Semua yang kamu pelajari tentang expected result di QA Basic sub-bab 2.1 tetap berlaku. Yang berubah hanya siapa yang membandingkan, kamu atau program. Kalau requirement kabur, test otomatis tidak bisa memperbaikinya. Tanyakan dulu, seperti di QA Basic sub-bab 1.7.',
      ),

      h2('Rangkuman'),
      ul(
        'Otomasi pemeriksaan yang diulang, punya hasil jelas, dan menyentuh requirement yang sudah tetap. Regression suite adalah kandidat terkuat.',
        'Exploratory testing, penilaian kenyamanan, dan fitur yang masih berubah setiap hari tetap dikerjakan dengan tangan.',
        'Test API lebih cepat dan lebih jarang gagal tanpa bug. Test UI disimpan untuk hal yang hanya terlihat lewat UI.',
        'Expected result diambil dari requirement, tidak pernah disalin dari perilaku aplikasi.',
        'Setiap test punya biaya perawatan yang dibayar berulang, jadi jumlah test bukan ukuran keberhasilan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang tester baru diminta mengotomasi pemeriksaan pendaftaran. Ia mengirim pendaftaran umur 17 ke Kedai Buku 1.4.2, melihat jawabannya 422, lalu menulis test yang memastikan jawaban itu tetap 422.',
      ),
      code(
        'ts',
        `
        import { test } from 'node:test';
        import assert from 'node:assert/strict';

        test('umur 17 ditolak', async () => {
          const res = await fetch('http://localhost:3000/api/daftar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              nama: 'Rina',
              email: \`rina\${Date.now()}@contoh.id\`,
              umur: 17,
              password: 'rahasia123',
            }),
          });
          assert.equal(res.status, 422);
        });
        `,
        { filename: 'latihan/umur-rekam.test.ts' },
      ),
      code(
        'bash',
        `
        $ node --test latihan/umur-rekam.test.ts
        ✔ umur 17 ditolak (51.194822ms)
        ℹ tests 1
        ℹ suites 0
        ℹ pass 1
        ℹ fail 0
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 134.818849
        `,
        { caption: 'Kedai Buku 1.4.2, Node 24.21.0.' },
      ),
      p(
        'Test-nya hijau. Laporan hari itu berbunyi semua pemeriksaan pendaftaran lulus, padahal bug umur 17 masih ada. Seminggu kemudian developer mengirim 1.5.1 yang memperbaiki bug itu.',
      ),
      code(
        'bash',
        `
        $ node --test latihan/umur-rekam.test.ts
        ✖ umur 17 ditolak (85.005022ms)
        ℹ tests 1
        ℹ suites 0
        ℹ pass 0
        ℹ fail 1
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 160.550605

        ✖ failing tests:

        test at latihan/umur-rekam.test.ts:4:1
        ✖ umur 17 ditolak (85.005022ms)
          AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
          
          201 !== 422
          
              at TestContext.<anonymous> (file:///home/kamu/uji-kedai/latihan/umur-rekam.test.ts:15:10)
              at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
              at async Test.run (node:internal/test_runner/test:1409:7)
              at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {
            generatedMessage: true,
            code: 'ERR_ASSERTION',
            actual: 201,
            expected: 422,
            operator: 'strictEqual',
            diff: 'simple'
          }
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.5.1. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Test itu menjadi merah tepat ketika aplikasinya menjadi benar. Pesan `201 !== 422` terbaca seperti regression, sehingga seseorang harus menyelidikinya, dan dalam skenario terburuk perbaikan yang benar ditarik kembali karena "test-nya gagal". Test ini membalik peran pengujian. Ia melindungi bug dari perbaikan.',
      ),
      p(
        'Akar masalahnya ada di cara expected result ditentukan. Requirement R1.3 berbunyi umur minimal 17, jadi test yang benar mengharapkan 201, merah di 1.4.2, dan hijau di 1.5.1, persis seperti suite di bab 1. Kebiasaan yang mencegahnya, tulis expected result dari requirement sebelum menjalankan aplikasinya. Kalau hasil pertama sebuah test baru hijau di versi yang diketahui punya bug, curigai test-nya lebih dulu.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kegagalan juga bisa datang dari data yang berubah dengan sah. Misalkan pemilik toko menambah buku keenam. Perintah berikut menirukannya dengan menambah satu baris langsung ke database Kedai Buku 1.5.1 yang sedang berjalan, dijalankan dari folder `kedai-buku-1.5.1`, lalu suite dari bab 1 dijalankan dari folder `uji-kedai`.',
      ),
      code(
        'text',
        `
        $ node -e "new (require('node:sqlite').DatabaseSync)('kedai.db').prepare('INSERT INTO buku (judul, harga, stok) VALUES (?, ?, ?)').run('Panduan Membaca Peta', 70000, 4)"
        $ npm test

        > uji-kedai@1.0.0 test
        > node --test 'tests/**/*.test.ts'

        ✖ katalog berisi lima buku dengan harga positif (38.024807ms)
        ✔ umur 17 boleh mendaftar (52.982957ms)
        ℹ tests 2
        ℹ suites 0
        ℹ pass 1
        ℹ fail 1
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 201.603406

        ✖ failing tests:

        test at tests/api.test.ts:8:1
        ✖ katalog berisi lima buku dengan harga positif (38.024807ms)
          AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
          
          6 !== 5
          
              at TestContext.<anonymous> (file:///home/kamu/uji-kedai/tests/api.test.ts:13:10)
              at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
              at async Test.run (node:internal/test_runner/test:1409:7)
              at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {
            generatedMessage: true,
            code: 'ERR_ASSERTION',
            actual: 6,
            expected: 5,
            operator: 'strictEqual',
            diff: 'simple'
          }
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.5.1. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        '`6 !== 5` bukan bug. Tidak ada requirement yang menyebut toko harus punya tepat lima buku. Test di sub-bab 1.6 memeriksa jumlah buku karena jumlahnya kebetulan lima di data contoh, sehingga ia ikut gagal setiap kali katalog bertambah. Pemeriksaan yang memang dijanjikan requirement, yaitu setiap harga lebih dari nol, tetap benar dengan enam buku. Jalankan ulang Kedai Buku dengan `--ulang` untuk mengembalikan datanya.',
      ),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Yang dilakukan'],
        [
          [
            'Test merah setelah perbaikan yang benar',
            'Expected result disalin dari perilaku versi lama',
            'Ganti expected result dengan bunyi requirement',
          ],
          [
            '`6 !== 5` setelah data bertambah',
            'Test memeriksa jumlah yang tidak dijanjikan requirement',
            'Periksa sifat yang dijanjikan, atau kendalikan datanya sendiri, dibahas di bab 3',
          ],
          [
            'Test yang sama merah dan hijau bergantian tanpa perubahan',
            'Test bergantung pada data sisa atau waktu',
            'Buat datanya unik seperti di sub-bab 1.6, dibahas tuntas di bab 5',
          ],
          [
            'Test hijau di versi yang diketahui punya bug',
            'Test tidak memeriksa bagian yang rusak, atau memeriksa ke arah yang salah',
            'Baca ulang assertion-nya terhadap requirement',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengotomasi semua test case',
            'Makin banyak test, makin aman',
            'Waktu habis untuk merawat test yang jarang dijalankan',
          ],
          [
            'Menyalin hasil aplikasi menjadi expected result',
            'Cepat dan pasti cocok',
            'Bug ikut dibakukan dan dilindungi dari perbaikan',
          ],
          [
            'Menulis semua pemeriksaan lewat UI',
            'Paling mirip pengguna',
            'Suite lambat dan sering merah karena hal di luar bug',
          ],
          [
            'Memeriksa angka yang kebetulan benar di data contoh',
            'Angkanya terlihat di layar',
            'Test gagal setiap kali data berubah dengan sah',
          ],
          [
            'Menghapus test yang merah supaya laporan hijau',
            'Test itu dianggap rusak',
            'Bisa jadi test itu satu-satunya yang menangkap bug',
          ],
        ],
      ),
      p(
        'Kesalahan kedua paling mahal karena tidak terasa sebagai kesalahan. Test yang hijau jarang dibaca ulang, dan test yang membakukan bug hijau terus sampai bug-nya diperbaiki. Saat itulah ia merah, dan pada saat itu yang dicurigai justru perbaikannya.',
      ),
      callout(
        'tip',
        'Satu pertanyaan sebelum menulis test',
        'Sebelum menulis test otomatis, jawab dalam satu kalimat, requirement mana yang ia lindungi. Kalau jawabannya "perilaku aplikasi sekarang", test itu belum siap ditulis.',
      ),
      references(
        {
          label: 'Best Practices',
          href: 'https://playwright.dev/docs/best-practices',
          source: 'Playwright',
          note: 'Menguji perilaku yang dilihat pengguna, dan bagian mana yang tidak perlu diuji.',
        },
        {
          label: 'Pyramid or Crab? Find a testing strategy that fits',
          href: 'https://web.dev/articles/ta-strategies',
          source: 'web.dev',
          note: 'Test pyramid dan bentuk pembagian lain, beserta alasan memilihnya.',
        },
        {
          label: 'Test runner',
          href: 'https://nodejs.org/api/test.html',
          source: 'Node.js',
          note: 'node --test yang dipakai suite API di bab 1 dan studi kasus sub-bab ini.',
        },
      ),
    ],
  ),
  written(
    'memasang-playwright',
    'Memasang Playwright di Folder Test',
    18,
    'Memasang Playwright 1.64.0 dan browser-nya ke folder uji-kedai dari bab 1, lalu menulis konfigurasi yang memisahkan test Playwright dari test node:test.',
    [
      p(
        'Folder `uji-kedai` dari bab 1 sudah punya npm, TypeScript, dan suite test API. Sub-bab ini menambahkan Playwright ke folder yang sama, sehingga test API dan test browser hidup berdampingan dan diperiksa oleh `npm run cek` yang sama. Pemasangannya dua langkah, karena Playwright terdiri dari dua bagian yang ukurannya jauh berbeda.',
      ),
      p(
        'Bagian pertama adalah paket npm berisi kode Playwright dan test runner-nya, kecil dan dicatat di `package.json` seperti TypeScript. Bagian kedua adalah browser yang akan dikendalikannya, ratusan megabyte, dan tidak masuk ke `node_modules`. Bayangkan membeli remote televisi. Remote-nya kecil dan kamu bawa pulang hari itu, sedangkan televisinya dikirim terpisah ke rumah. Batas analoginya, remote Playwright hanya cocok dengan televisi versi tertentu. Paket 1.64.0 membutuhkan browser revisi 1248, dan browser revisi lain tidak bisa dipakainya.',
      ),

      terms(
        {
          term: 'Playwright',
          meaning:
            'Library dan test runner buatan Microsoft untuk mengendalikan browser dari kode, dibaca "pleirait". Ia bisa membuka halaman, mengisi formulir, mengklik tombol, dan memeriksa hasilnya di Chromium, Firefox, dan WebKit. Kategori ini memakai versi 1.64.0.',
        },
        {
          term: '@playwright/test',
          meaning:
            'Nama paket npm yang berisi Playwright beserta test runner-nya, dibaca "et pleirait slash tes". Paket inilah yang dipasang di folder test. Ada juga paket `playwright` tanpa awalan, berisi library-nya saja tanpa test runner.',
        },
        {
          term: 'Chrome for Testing',
          meaning:
            'Versi Chrome yang dibuat khusus untuk pengujian otomatis, dibaca "krom for testing". Ia tidak memperbarui diri sendiri, sehingga versinya tetap sama selama Playwright-nya sama. Playwright 1.64.0 memakai Chrome for Testing 156.',
        },
        {
          term: 'headless',
          meaning:
            'Browser yang berjalan tanpa jendela yang terlihat, dibaca "hed-les". Halaman tetap dimuat dan di-render seperti biasa, hanya tidak ditampilkan ke layar. Ini cara bawaan Playwright menjalankan test, dan cara satu-satunya di server tanpa layar.',
        },
        {
          term: 'playwright.config.ts',
          meaning:
            'File konfigurasi Playwright di folder test, dibaca "pleirait konfig". Di sinilah ditulis folder test, alamat aplikasi, browser yang dipakai, dan reporter. Perintah `npx playwright test` membacanya setiap kali dijalankan.',
        },
        {
          term: 'baseURL',
          meaning:
            'Alamat dasar aplikasi yang diuji, dibaca "beis yu-ar-el". Dengan `baseURL` berisi `http://localhost:3000`, test cukup menulis `page.goto(\'/\')`. Kalau Kedai Buku pindah ke port lain, hanya satu baris di konfigurasi yang diubah.',
        },
      ),

      h2('1. Pasang paketnya'),
      p(
        'Masuk ke folder `uji-kedai`, lalu pasang `@playwright/test` dengan versi persis, seperti TypeScript di sub-bab 1.1.',
      ),
      code(
        'bash',
        `
        $ npm install --save-dev --save-exact @playwright/test@1.64.0

        added 3 packages, and audited 7 packages in 7s

        found 0 vulnerabilities
        $ npx playwright --version
        Version 1.64.0
        `,
        { caption: 'Node 24.21.0, npm 11.19.0.' },
      ),
      p(
        'Tiga paket bertambah, yaitu `@playwright/test`, `playwright`, dan `playwright-core` yang dipakai keduanya. `npx playwright --version` menjalankan Playwright dari `node_modules` folder ini, sehingga versi yang tercetak adalah versi yang tercatat di `package-lock.json`, bukan versi yang kebetulan ada di internet.',
      ),

      h2('2. Unduh browser-nya'),
      code(
        'bash',
        `
        $ npx playwright install chromium
        Downloading Chrome for Testing 156.0.8078.4 (playwright chromium v1248) from https://cdn.playwright.dev/builds/cft/156.0.8078.4/linux64/chrome-linux64.zip
        |                                                                                |   0% of 191.1 MiB
        |■■■■■■■■                                                                        |  10% of 191.1 MiB
        |■■■■■■■■■■■■■■■■                                                                |  20% of 191.1 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 191.1 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 191.1 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 191.1 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 191.1 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 191.1 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 191.1 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 191.1 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 191.1 MiB
        Chrome for Testing 156.0.8078.4 (playwright chromium v1248) downloaded to /home/kamu/.cache/ms-playwright/chromium-1248
        Downloading FFmpeg (playwright ffmpeg v1013) from https://cdn.playwright.dev/dbazure/download/playwright/builds/ffmpeg/1013/ffmpeg-linux.zip
        |                                                                                |   0% of 2.2 MiB
        |■■■■■■■■                                                                        |  10% of 2.2 MiB
        |■■■■■■■■■■■■■■■■                                                                |  20% of 2.2 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 2.2 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 2.2 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 2.2 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 2.2 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 2.2 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 2.2 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 2.2 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 2.2 MiB
        FFmpeg (playwright ffmpeg v1013) downloaded to /home/kamu/.cache/ms-playwright/ffmpeg-1013
        Downloading Chrome Headless Shell 156.0.8078.4 (playwright chromium-headless-shell v1248) from https://cdn.playwright.dev/builds/cft/156.0.8078.4/linux64/chrome-headless-shell-linux64.zip
        |                                                                                |   0% of 120 MiB
        |■■■■■■■■                                                                        |  10% of 120 MiB
        |■■■■■■■■■■■■■■■■                                                                |  20% of 120 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■                                                        |  30% of 120 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                                |  40% of 120 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                        |  50% of 120 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                                |  60% of 120 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                        |  70% of 120 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 120 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 120 MiB
        |■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 120 MiB
        Chrome Headless Shell 156.0.8078.4 (playwright chromium-headless-shell v1248) downloaded to /home/kamu/.cache/ms-playwright/chromium_headless_shell-1248
        $ ls ~/.cache/ms-playwright
        chromium-1248
        chromium_headless_shell-1248
        ffmpeg-1013
        `,
        { caption: 'Linux. Unduhan sekitar 313 MiB, waktunya bergantung pada koneksimu.' },
      ),
      p(
        'Tiga hal diunduh. Chrome for Testing adalah browser lengkap, dipakai saat test dijalankan dengan jendela terlihat. Chrome Headless Shell adalah versi ringan khusus headless, dan inilah yang dipakai Playwright secara bawaan. FFmpeg dipakai untuk merekam video test, yang belum dipakai di bab ini. Ketiganya disimpan di luar folder project, di `~/.cache/ms-playwright` pada Linux, `~/Library/Caches/ms-playwright` pada macOS, dan `%USERPROFILE%\\AppData\\Local\\ms-playwright` pada Windows. Project lain di komputer yang sama dengan versi Playwright yang sama memakai browser yang sama tanpa mengunduh ulang.',
      ),
      callout(
        'info',
        'Linux butuh library sistem',
        'Browser di Linux bergantung pada library sistem yang belum tentu terpasang, terutama di server dan container yang bersih. `npx playwright install --with-deps chromium` memasang browser sekaligus library-nya, dan akan meminta password sudo. Di Windows dan macOS langkah ini tidak diperlukan. Sub-bab 2.3 memperlihatkan pesan yang muncul kalau library-nya kurang.',
      ),

      h2('3. Tulis konfigurasinya'),
      p('Simpan file berikut di folder `uji-kedai`, sejajar dengan `package.json`.'),
      code(
        'ts',
        `
        import { defineConfig, devices } from '@playwright/test';

        export default defineConfig({
          testDir: './tests',
          testMatch: '**/*.spec.ts',
          use: {
            baseURL: 'http://localhost:3000',
          },
          projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
        });
        `,
        { filename: 'playwright.config.ts' },
      ),
      p(
        '`defineConfig` membungkus isi konfigurasi supaya `tsc` bisa memeriksa setiap nama opsi, jadi salah ketik seperti `testdir` langsung ditangkap `npm run cek`. `testDir` menunjuk folder `tests`, folder yang sama dengan suite API dari bab 1. `testMatch` membatasi Playwright hanya pada file berakhiran `.spec.ts`. Mulai sekarang folder `tests` punya dua jenis file. `.test.ts` dijalankan `node --test` lewat `npm test`, dan `.spec.ts` dijalankan Playwright. Studi kasus sub-bab ini memperlihatkan apa yang terjadi kalau batas itu tidak ditulis.',
      ),
      p(
        '`use` berisi pengaturan yang berlaku untuk semua test, di sini baru `baseURL`. `projects` menyebut browser apa saja yang dipakai. Satu project bernama `chromium` dengan profil `Desktop Chrome`, yaitu ukuran layar, user agent, dan pengaturan lain yang meniru Chrome di komputer desktop. Menambah Firefox nanti cukup dengan menambah satu project.',
      ),
      callout(
        'tip',
        'Kenapa tidak memakai npm init playwright',
        'Dokumentasi Playwright menyarankan `npm init playwright@latest` untuk project baru. Perintah itu bertanya beberapa hal, lalu membuat konfigurasi panjang dan contoh test yang sebagian besar akan dihapus. Kategori ini menulis konfigurasinya sendiri baris demi baris, supaya setiap opsi yang ada di file kamu pahami alasannya.',
      ),

      h2('4. Periksa pemasangannya'),
      code(
        'bash',
        `
        $ npx playwright test
        Error: No tests found

        [exit 1]
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc

        $ ls
        latihan
        node_modules
        package-lock.json
        package.json
        playwright.config.ts
        test-results
        tests
        tsconfig.json
        `,
        {
          caption:
            'Kedai Buku 1.4.2 berjalan di port 3000. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        '`Error: No tests found` adalah hasil yang benar saat ini, karena belum ada satu pun file `.spec.ts`. Playwright menganggapnya gagal dan keluar dengan exit code 1, supaya pipeline CI tidak melaporkan lulus untuk suite yang kosong. `npm run cek` diam, artinya `playwright.config.ts` lolos pemeriksaan tipe. Folder `test-results` dibuat Playwright untuk menyimpan hasil setiap putaran, dan isinya dibahas di sub-bab 2.6 dan 2.7.',
      ),

      h2('Rangkuman'),
      ul(
        'Playwright dipasang dalam dua langkah, paket `@playwright/test` lewat npm dan browser lewat `npx playwright install chromium`.',
        'Browser disimpan di cache sistem operasi, terpisah dari folder project, dan revisinya harus cocok dengan versi paketnya.',
        'Di Linux, `--with-deps` memasang library sistem yang dibutuhkan browser.',
        '`testMatch` memisahkan test Playwright berakhiran `.spec.ts` dari test `node:test` berakhiran `.test.ts`.',
        '`baseURL` membuat alamat aplikasi cukup ditulis sekali di konfigurasi.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Tim yang sudah punya test `node:test` menambahkan Playwright dan menyalin konfigurasi dari contoh di internet tanpa baris `testMatch`. Pola file bawaan Playwright mencakup `.test.ts`, sehingga `tests/api.test.ts` ikut dimuat. Konfigurasinya dijalankan tiga kali berturut-turut terhadap Kedai Buku 1.4.2.',
      ),
      code(
        'text',
        `
        $ npx playwright test
        Error: No tests found

        [exit 1]
        $ npx playwright test
        Error: No tests found

        [exit 1]
        $ npx playwright test
        Error: No tests found

        ✔ katalog berisi lima buku dengan harga positif (20.523094ms)
        [exit 1]
        `,
        {
          caption:
            'Konfigurasi yang sama dengan langkah 3, tanpa baris `testMatch`. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        'Hasilnya berbeda di setiap putaran. Playwright memuat `api.test.ts` untuk mencari test miliknya, dan tidak menemukan satu pun, karena isinya memakai `test` dari `node:test`. Tetapi saat file itu dimuat, `node:test` ikut menjalankan test di dalamnya. Proses Playwright berhenti sebelum test itu selesai, sehingga kadang tidak ada baris yang tercetak, kadang satu baris ✔ yang bukan milik Playwright. Seorang tester yang membaca keluaran itu bisa mengira suite-nya punya satu test yang lulus.',
      ),
      p(
        'Keluaran yang berubah tanpa ada yang diubah adalah tanda bahwa ada yang berjalan di luar kendali. Perbaikannya satu baris `testMatch`, dan kebiasaan yang mencegahnya adalah membaca setiap opsi konfigurasi yang disalin dari tempat lain, bukan hanya menyalinnya sampai tidak ada error.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kesalahan yang paling sering terjadi saat memasang adalah menjalankan `npx playwright` di folder yang salah. Perintah berikut dijalankan dari folder home, bukan dari `uji-kedai`.',
      ),
      code(
        'text',
        `
        $ npx playwright --version
        npm warn exec The following package was not found and will be installed: playwright@1.64.0
        `,
        { caption: 'Dijalankan di folder home.' },
      ),
      p(
        'Tidak ada error, dan justru itu masalahnya. Folder home tidak punya `node_modules/.bin/playwright`, jadi npx mengunduh paket `playwright` versi terbaru ke cache-nya sendiri, persis seperti `npx tsc` di sub-bab 1.1. Hari ini versinya kebetulan sama, 1.64.0. Begitu versi baru terbit, perintah yang sama mengunduh versi lain yang membutuhkan browser revisi lain. Pastikan kamu berada di folder `uji-kedai` sebelum menjalankan perintah Playwright apa pun.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Error: No tests found`',
            'Belum ada file `.spec.ts`, atau `testDir` dan `testMatch` tidak cocok dengan lokasi file',
            'Wajar sebelum test pertama ditulis. Kalau file-nya sudah ada, periksa nama folder dan akhiran file',
          ],
          [
            '`npm warn exec The following package was not found and will be installed: playwright`',
            'Perintah dijalankan di luar folder project',
            'Pindah ke folder `uji-kedai`',
          ],
          [
            "`Executable doesn't exist at ...`",
            'Browser belum diunduh, atau revisinya tidak cocok dengan versi paket',
            'Jalankan `npx playwright install chromium`, dibahas di sub-bab 2.3',
          ],
          [
            "`TS2769 ... 'testdir' does not exist in type ... Did you mean to write 'testDir'?`",
            'Nama opsi di konfigurasi salah ketik',
            'Ikuti saran di akhir pesan. Tanpa `npm run cek`, opsi yang salah ketik diabaikan diam-diam',
          ],
          [
            'Baris ✔ atau ✖ milik `node:test` muncul saat menjalankan Playwright',
            '`testMatch` tidak ditulis, sehingga file `.test.ts` ikut dimuat',
            "Tambahkan `testMatch: '**/*.spec.ts'`",
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memasang Playwright tanpa versi persis',
            'Selalu mendapat versi terbaru',
            'Rekan setim memasang versi lain yang butuh browser revisi lain',
          ],
          [
            'Lupa langkah `npx playwright install`',
            'Paketnya sudah terpasang',
            'Browser tidak ikut terpasang lewat npm, dan test pertama gagal',
          ],
          [
            'Memasang Playwright secara global',
            'Bisa dipakai di semua folder',
            'Versinya tidak tercatat di project, dan server CI tidak tahu versi mana yang dipakai',
          ],
          [
            'Menaruh test Playwright dan `node:test` dengan akhiran yang sama',
            'Semuanya test, jadi namanya sama',
            'Kedua runner saling memuat file milik yang lain',
          ],
          [
            'Menyalin konfigurasi lengkap dari internet',
            'Lebih banyak opsi terlihat lebih siap',
            'Ada opsi yang tidak dipahami dan perilaku yang sulit dijelaskan',
          ],
        ],
      ),
      p(
        'Tiga kesalahan pertama punya akar yang sama dengan sub-bab 1.1. Alat yang dipakai harus tercatat di project, dengan versi yang persis, supaya semua orang dan server CI menjalankan hal yang sama. Playwright hanya menambah satu hal yang tidak tercatat di `package.json`, yaitu browser-nya, dan karena itu langkah `npx playwright install` harus ditulis di catatan pemasangan tim.',
      ),
      callout(
        'warning',
        'Jangan commit folder hasil',
        'Folder `node_modules`, `test-results`, dan `playwright-report` yang muncul nanti berisi hasil yang bisa dibuat ulang. Bab 5 memasukkan ketiganya ke `.gitignore` saat folder ini mulai disimpan di git.',
      ),
      references(
        {
          label: 'Installation',
          href: 'https://playwright.dev/docs/intro',
          source: 'Playwright',
          note: 'Cara memasang Playwright, termasuk npm init playwright.',
        },
        {
          label: 'Browsers',
          href: 'https://playwright.dev/docs/browsers',
          source: 'Playwright',
          note: 'Lokasi cache browser, headless shell, --with-deps, dan install-deps.',
        },
        {
          label: 'Test configuration',
          href: 'https://playwright.dev/docs/test-configuration',
          source: 'Playwright',
          note: 'testDir, testMatch, use, dan projects.',
        },
      ),
    ],
  ),
  written(
    'test-pertama',
    'Test Pertama: Membuka Beranda Kedai Buku',
    17,
    'Menulis dan menjalankan test Playwright pertama, membaca keluarannya saat lulus dan saat gagal, lalu mengenali tiga error yang paling sering menghentikan test pertama.',
    [
      p(
        'Test pertama sengaja dibuat kecil. Ia membuka beranda Kedai Buku lalu memeriksa tiga hal yang dilihat pengunjung, yaitu judul tab browser, judul besar di halaman, dan baris versi di bagian bawah. Tidak ada formulir yang diisi dan tidak ada data yang berubah. Tujuannya membuktikan bahwa seluruh rantainya bekerja, dari Playwright, browser, sampai Kedai Buku, sebelum test yang lebih berarti ditulis.',
      ),
      p(
        'Smoke test di QA Basic sub-bab 1.6 punya peran yang sama. Kalau smoke test gagal, test lain tidak ada gunanya dijalankan. Bedanya, smoke test QA Basic memeriksa kode status HTTP dengan curl, sedangkan test ini membuka halaman di browser sungguhan dan membaca apa yang tampil.',
      ),

      terms(
        {
          term: 'test()',
          meaning:
            'Function dari `@playwright/test` untuk mendaftarkan satu test, dibaca "tes". Argumen pertama adalah nama test yang muncul di laporan, argumen kedua adalah async function berisi langkah-langkahnya. Bentuknya sama dengan `test` dari `node:test` di bab 1.',
        },
        {
          term: 'page',
          meaning:
            'Objek yang mewakili satu tab browser, dibaca "peij". Ditulis di dalam kurung kurawal `async ({ page }) =>`, artinya test meminta Playwright menyiapkan tab baru. Setiap test mendapat tab sendiri yang bersih, lalu ditutup otomatis setelah test selesai.',
        },
        {
          term: 'page.goto',
          meaning:
            'Membuka sebuah alamat di tab itu, dibaca "peij go-tu". `page.goto(\'/\')` digabung dengan `baseURL` di konfigurasi menjadi `http://localhost:3000/`. Ia menunggu sampai halaman selesai dimuat sebelum baris berikutnya dijalankan.',
        },
        {
          term: 'expect',
          meaning:
            'Function untuk menulis assertion di Playwright, dibaca "ekspek". `expect(sesuatu).toHaveText(...)` berarti "aku berharap sesuatu ini berisi teks itu". Untuk elemen halaman, Playwright mencoba ulang pemeriksaannya sampai benar atau waktunya habis, dibahas di sub-bab 2.5.',
        },
        {
          term: 'regular expression',
          meaning:
            'Pola untuk mencocokkan teks, ditulis di antara dua garis miring, dibaca "regyuler ekspresyen" dan sering disingkat regex. `/^Kedai Buku versi \\d+\\.\\d+\\.\\d+$/` cocok dengan "Kedai Buku versi 1.4.2" maupun "Kedai Buku versi 1.5.1". Dipakai saat teks persisnya boleh berubah tetapi bentuknya tidak.',
        },
      ),

      h2('Menulis test-nya'),
      p(
        'Jalankan Kedai Buku 1.4.2 di terminal lain. Simpan file berikut di folder `tests`. Akhiran `.spec.ts` membuatnya dikenali Playwright sesuai `testMatch` di sub-bab 2.2.',
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('beranda menampilkan judul dan versi', async ({ page }) => {
          await page.goto('/');

          await expect(page).toHaveTitle('Kedai Buku');
          await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kedai Buku');
          await expect(page.locator('footer')).toHaveText(/^Kedai Buku versi \\d+\\.\\d+\\.\\d+$/);
        });
        `,
        { filename: 'tests/beranda.spec.ts' },
      ),
      p(
        "Baris pertama mengambil `test` dan `expect` dari Playwright. Baris `await page.goto('/')` membuka beranda. Tiga baris `await expect` sesudahnya adalah assertion. `toHaveTitle` memeriksa judul di tab browser, yang di HTML ditulis di dalam tag `title`. `page.getByRole('heading', { level: 1 })` menunjuk judul utama halaman, dan cara menunjuk seperti ini dibahas di sub-bab 2.4. `page.locator('footer')` menunjuk bagian bawah halaman.",
      ),
      p(
        'Baris terakhir memakai regular expression, bukan teks biasa, karena nomor versi berubah di setiap rilis. `^` berarti awal teks, `\\d+` berarti satu angka atau lebih, `\\.` berarti tanda titik, dan `$` berarti akhir teks. Jadi pola itu menerima "Kedai Buku versi" diikuti tiga kelompok angka yang dipisah titik, dan menolak footer yang versinya kosong atau berisi teks lain. Garis miring terbalik di depan titik diperlukan karena titik tanpa garis miring di regex berarti "huruf apa saja".',
      ),

      h2('Menjalankannya'),
      code(
        'bash',
        `
        $ npx playwright test

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (112ms)

          1 passed (567ms)
        `,
        { caption: 'Kedai Buku 1.4.2. Waktu di komputermu akan berbeda.' },
      ),
      p(
        'Satu baris mewakili satu test. `✓` berarti lulus, `1` adalah nomor urut, `[chromium]` adalah nama project dari konfigurasi, lalu nama file dengan nomor baris dan kolom tempat `test(` ditulis, dan terakhir nama test-nya. Angka dalam kurung adalah lama test itu sendiri, sedangkan `1 passed (567ms)` mencakup juga waktu menyalakan browser. `1 worker` berarti test dijalankan satu proses. Sub-bab 2.6 memperlihatkan beberapa worker bekerja bersamaan.',
      ),

      h2('Melihatnya gagal'),
      p(
        "Test yang belum pernah terlihat gagal belum terbukti memeriksa apa pun, seperti pelajaran di sub-bab 1.2. Ubah sementara baris terakhir menjadi `toHaveText('Kedai Buku versi 1.5.1')`, lalu jalankan lagi terhadap Kedai Buku 1.4.2.",
      ),
      code(
        'text',
        `
        $ npx playwright test

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (5.1s)


          1) [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ──────────────────

            Error: expect(locator).toHaveText(expected) failed

            Locator:  locator('footer')
            Expected: "Kedai Buku versi 1.5.1"
            Received: "Kedai Buku versi 1.4.2"
            Timeout:  5000ms

            Call log:
              - Expect "toHaveText" locator('footer') with timeout 5000ms
              - waiting for locator('footer')
                14 × locator resolved to <footer>…</footer>
                   - unexpected value "Kedai Buku versi 1.4.2"


               6 |   await expect(page).toHaveTitle('Kedai Buku');
               7 |   await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kedai Buku');
            >  8 |   await expect(page.locator('footer')).toHaveText('Kedai Buku versi 1.5.1');
                 |                                        ^
               9 | });
              10 |
                at /home/kamu/uji-kedai/tests/beranda.spec.ts:8:40

            Error Context: test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium/error-context.md

          1 failed
            [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ───────────────────
        [exit 1]
        $ ls test-results
        beranda-beranda-menampilkan-judul-dan-versi-chromium
        `,
        { caption: 'Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Baca dari atas. Baris `Error` menyebut jenis pemeriksaan yang gagal. `Expected` dan `Received` adalah harapan dan kenyataan, berbeda di dua angka terakhir. `Timeout: 5000ms` dan `Call log` menunjukkan sesuatu yang tidak dilakukan `node:test`. Playwright tidak memeriksa sekali lalu menyerah. Ia menemukan footer, membaca isinya, mendapati teksnya belum cocok, lalu mencoba lagi. Baris `14 × locator resolved to` berarti ia mencoba 14 kali selama lima detik sebelum menyatakan gagal. Itu sebabnya test yang gagal berlangsung `5.1s`, sedangkan yang lulus hanya 112 milidetik.',
      ),
      p(
        'Di bawahnya ada potongan kode dengan tanda `>` di baris 8 dan tanda `^` di bawah assertion yang gagal, persis seperti stack trace di sub-bab 1.5 tetapi sudah dirapikan. Baris `Error Context` menunjuk file Markdown di folder `test-results` yang berisi ringkasan kegagalan beserta isi halaman saat gagal. Kembalikan baris terakhir ke regular expression sebelum melanjutkan.',
      ),

      h2('Rangkuman'),
      ul(
        'Satu test Playwright adalah `test(nama, async ({ page }) => { ... })` di file `.spec.ts`.',
        "`page.goto('/')` membuka beranda dengan bantuan `baseURL`, dan setiap test mendapat tab sendiri.",
        '`await expect(...).toHaveTitle` dan `toHaveText` memeriksa apa yang tampil, dan mencoba ulang sampai lima detik.',
        'Regular expression dipakai saat teks persisnya boleh berubah, seperti nomor versi.',
        'Buat setiap test baru gagal sekali dengan sengaja untuk membuktikan ia benar-benar memeriksa sesuatu.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        "Versi pertama test beranda di sebuah tim menulis versi persis, `toHaveText('Kedai Buku versi 1.4.2')`, karena itulah yang terlihat di layar hari itu. Test-nya hijau selama berminggu-minggu. Lalu developer merilis 1.5.1.",
      ),
      code(
        'text',
        `
        $ npx playwright test tests/beranda.spec.ts

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (5.1s)


          1) [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ──────────────────

            Error: expect(locator).toHaveText(expected) failed

            Locator:  locator('footer')
            Expected: "Kedai Buku versi 1.4.2"
            Received: "Kedai Buku versi 1.5.1"
            Timeout:  5000ms

            Call log:
              - Expect "toHaveText" locator('footer') with timeout 5000ms
              - waiting for locator('footer')
                14 × locator resolved to <footer>…</footer>
                   - unexpected value "Kedai Buku versi 1.5.1"


               6 |   await expect(page).toHaveTitle('Kedai Buku');
               7 |   await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kedai Buku');
            >  8 |   await expect(page.locator('footer')).toHaveText('Kedai Buku versi 1.4.2');
                 |                                        ^
               9 | });
              10 |
                at /home/kamu/uji-kedai/tests/beranda.spec.ts:8:40

            Error Context: test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium/error-context.md

          1 failed
            [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ───────────────────
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.5.1. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Rilis yang benar membuat test merah, dan pola ini akan terulang di setiap rilis berikutnya. Setelah dua atau tiga kali, tim terbiasa mengabaikan test beranda yang merah, dan pada hari beranda benar-benar rusak, tidak ada yang memperhatikan. Ini sejenis dengan studi kasus sub-bab 2.1, test yang mengunci keadaan hari ini alih-alih requirement.',
      ),
      p(
        'Yang perlu dijamin test beranda adalah footer menampilkan sebuah versi, bukan versi tertentu. Memastikan versi yang sedang diuji adalah urusan entry criteria, seperti `curl /api/versi` di QA Basic bab 4, yang dijalankan sebelum suite dan memang diharapkan berubah setiap rilis. Regular expression memisahkan dua kebutuhan itu.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kalau langkah `npx playwright install chromium` di sub-bab 2.2 terlewat, test pertama berhenti sebelum halaman dibuka.',
      ),
      code(
        'text',
        `
        $ npx playwright test

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (1ms)


          1) [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ──────────────────

            Error: browserType.launch: Executable doesn't exist at /home/kamu/.cache/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell
            ╔════════════════════════════════════════════════════════════╗
            ║ Looks like Playwright was just installed or updated.       ║
            ║ Please run the following command to download new browsers: ║
            ║                                                            ║
            ║     npx playwright install                                 ║
            ║                                                            ║
            ║ <3 Playwright Team                                         ║
            ╚════════════════════════════════════════════════════════════╝

            Error Context: test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium/error-context.md

          1 failed
            [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ───────────────────
        [exit 1]
        `,
      ),
      p(
        'Pesannya menunjuk lokasi yang dicari, `chromium_headless_shell-1248`, dan sudah menulis perintah perbaikannya. Pesan yang sama muncul setelah memperbarui Playwright ke versi lain tanpa mengunduh browser revisi barunya.',
      ),
      p(
        'Di Linux yang bersih, misalnya server CI atau container, browser-nya bisa ada tetapi tidak bisa berjalan. Keluarannya panjang karena memuat seluruh perintah peluncuran browser, jadi baris pentingnya dicari dengan `grep`.',
      ),
      code(
        'text',
        `
        $ npx playwright test 2>&1 | grep -m1 'error while loading'
            [pid=47][err] /home/kamu/.cache/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell: error while loading shared libraries: libnspr4.so: cannot open shared object file: No such file or directory
        `,
        {
          caption:
            'Container Debian bookworm dengan Node 24, browser sudah diunduh tanpa `--with-deps`.',
        },
      ),
      p(
        '`libnspr4.so` adalah salah satu library sistem yang dibutuhkan Chrome. Perbaikannya `sudo npx playwright install-deps chromium`, atau ulangi pemasangan dengan `--with-deps`. Error ketiga paling sering terjadi sehari-hari, yaitu lupa menjalankan Kedai Buku.',
      ),
      code(
        'text',
        `
        $ npx playwright test

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (1.1s)


          1) [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ──────────────────

            Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/
            Call log:
              - navigating to "http://localhost:3000/", waiting until "load"


              2 |
              3 | test('beranda menampilkan judul dan versi', async ({ page }) => {
            > 4 |   await page.goto('/');
                |              ^
              5 |
              6 |   await expect(page).toHaveTitle('Kedai Buku');
              7 |   await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kedai Buku');
                at /home/kamu/uji-kedai/tests/beranda.spec.ts:4:14

            Error Context: test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium/error-context.md

          1 failed
            [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ───────────────────
        [exit 1]
        `,
        { caption: 'Kedai Buku tidak berjalan. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`browserType.launch: Executable doesn't exist`",
            'Browser revisi yang dibutuhkan belum diunduh',
            'Jalankan `npx playwright install chromium` dari folder `uji-kedai`',
          ],
          [
            '`error while loading shared libraries: libnspr4.so`',
            'Library sistem untuk browser belum terpasang di Linux',
            'Jalankan `sudo npx playwright install-deps chromium`',
          ],
          [
            '`page.goto: net::ERR_CONNECTION_REFUSED`',
            'Kedai Buku belum dijalankan atau sudah dihentikan',
            'Jalankan Kedai Buku di terminal lain',
          ],
          [
            '`expect(locator).toHaveText(expected) failed` dengan `Timeout: 5000ms`',
            'Teks di halaman tidak pernah cocok selama lima detik',
            'Bandingkan `Expected` dan `Received`, lalu putuskan mana yang salah, test atau aplikasinya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyalin teks persis dari layar ke assertion',
            'Pasti lulus hari ini',
            'Test merah di setiap perubahan wajar, seperti nomor versi',
          ],
          [
            'Tidak pernah membuat test baru gagal',
            'Hasilnya sudah hijau',
            'Tidak ada bukti test itu memeriksa sesuatu',
          ],
          [
            'Hanya memeriksa `toHaveTitle`',
            'Halaman terbuka berarti aplikasinya jalan',
            'Judul tab tetap benar walau isi halaman gagal dimuat',
          ],
          [
            'Menaikkan timeout saat test gagal',
            'Mungkin aplikasinya lambat',
            'Kalau `Received` berbeda dari `Expected`, menunggu lebih lama tidak mengubah apa pun',
          ],
          [
            'Menjalankan test di komputer yang Kedai Buku-nya mati',
            'Test terasa berdiri sendiri',
            'Test Playwright selalu membutuhkan aplikasinya berjalan',
          ],
        ],
      ),
      p(
        'Kesalahan keempat terlihat masuk akal karena ada kata `Timeout` di pesannya. Baca `Received` lebih dulu. Kalau isinya teks lain yang sudah tampil, aplikasinya tidak lambat, melainkan menampilkan hal yang berbeda dari harapan. Timeout hanya relevan kalau `Received` kosong atau elemennya tidak pernah ditemukan.',
      ),
      callout(
        'tip',
        'Error Context untuk dibaca dan dibagikan',
        'File `error-context.md` yang disebut di setiap kegagalan berisi pesan error, struktur halaman saat gagal, dan potongan kode test. Isinya teks biasa, sehingga mudah ditempel ke laporan bug atau dikirim ke rekan setim.',
      ),
      references(
        {
          label: 'Writing tests',
          href: 'https://playwright.dev/docs/writing-tests',
          source: 'Playwright',
          note: 'Bentuk test pertama, page.goto, dan expect.',
        },
        {
          label: 'Assertions',
          href: 'https://playwright.dev/docs/test-assertions',
          source: 'Playwright',
          note: 'Daftar assertion seperti toHaveTitle dan toHaveText.',
        },
        {
          label: 'Regular expressions',
          href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions',
          source: 'MDN',
          note: 'Arti tanda awal, akhir, angka, dan pengulangan pada pola teks.',
        },
      ),
    ],
  ),
  written(
    'locator-berbasis-peran',
    'Locator Berbasis Peran dan Label',
    20,
    'Menunjuk elemen halaman dengan cara pengguna dan pembaca layar melihatnya, mempersempit pencarian saat nama yang sama muncul dua kali, dan membaca locator yang gagal sebagai petunjuk bug.',
    [
      p(
        'Setiap langkah test butuh jawaban atas satu pertanyaan, elemen mana yang dimaksud. Kolom Email yang mana, tombol Tambah yang mana. Di QA Basic kamu menjawabnya dengan mata. Di Playwright jawabannya ditulis sebagai locator, dan cara menulisnya menentukan seberapa sering test patah saat halaman berubah sedikit.',
      ),
      p(
        'Playwright menyarankan menunjuk elemen seperti pengguna menunjuknya. Pengguna tidak berkata "klik elemen ketiga di dalam div kedua". Ia berkata "klik tombol Daftar". Pembaca layar yang kamu uji di QA Basic sub-bab 3.7 juga mengenal halaman dengan cara itu, lewat peran dan nama setiap elemen. Bayangkan memberi arah ke tamu. "Rumah bercat hijau di sebelah masjid" tetap benar walau rumah di sekitarnya direnovasi, sedangkan "rumah ketujuh dari ujung gang" salah begitu satu rumah baru dibangun. Batas analoginya, locator berbasis peran bisa patah juga, yaitu kalau teks tombolnya sendiri diganti. Itu memang perubahan yang dilihat pengguna, dan test yang ikut merah di situ sedang bekerja dengan benar.',
      ),

      terms(
        {
          term: 'locator',
          meaning:
            'Cara menunjuk satu atau beberapa elemen di halaman, dibaca "lo-keitor". Locator tidak langsung mencari elemen saat ditulis. Ia baru mencari saat dipakai, misalnya saat `.click()` atau `expect`, sehingga selalu membaca halaman dalam keadaan terbaru.',
        },
        {
          term: 'role',
          meaning:
            'Peran sebuah elemen bagi teknologi bantu, dibaca "rol". Tag `button` berperan `button`, `h1` sampai `h6` berperan `heading`, `input` biasa berperan `textbox`, `input type="number"` berperan `spinbutton`, dan `li` berperan `listitem`. Daftar perannya ditetapkan standar ARIA.',
        },
        {
          term: 'accessible name',
          meaning:
            'Nama yang dibacakan pembaca layar untuk sebuah elemen, dibaca "akses-ibel neim". Untuk tombol, namanya teks di dalamnya. Untuk kolom isian, namanya teks `label` yang terhubung dengannya. Kolom tanpa label dan tanpa placeholder tidak punya nama.',
        },
        {
          term: 'getByRole',
          meaning:
            "Locator yang mencari berdasarkan peran dan nama, dibaca \"get bai rol\". `page.getByRole('button', { name: 'Daftar' })` mencari tombol bernama Daftar. Ini locator pertama yang disarankan dokumentasi Playwright.",
        },
        {
          term: 'getByLabel dan getByPlaceholder',
          meaning:
            'Locator untuk kolom isian, dibaca "get bai leibel" dan "get bai pleis-holder". `getByLabel(\'Umur\')` mencari kolom yang label-nya bertuliskan Umur. `getByPlaceholder(\'Cari judul buku\')` mencari kolom dengan teks samar itu, dipakai saat kolomnya tidak punya label.',
        },
        {
          term: 'strict mode',
          meaning:
            'Aturan Playwright bahwa locator yang dipakai untuk aksi harus menunjuk tepat satu elemen, dibaca "strik mod". Kalau ada dua kolom Email, Playwright menolak menebak dan berhenti dengan `strict mode violation`.',
        },
        {
          term: 'ARIA snapshot',
          meaning:
            'Ringkasan halaman dalam bentuk daftar peran dan nama, dibaca "aria snep-syot". Isinya sama dengan accessibility tree di QA Basic sub-bab 3.7, ditulis sebagai teks. Dipakai untuk melihat nama apa yang bisa dipakai di `getByRole`.',
        },
      ),

      h2('Melihat halaman seperti Playwright'),
      p(
        'Sebelum menulis locator, lihat dulu peran dan nama yang benar-benar ada di halaman. Simpan test sementara berikut, jalankan, lalu hapus.',
      ),
      code(
        'ts',
        `
        import { test } from '@playwright/test';

        test('peta peran halaman', async ({ page }) => {
          await page.goto('/');
          console.log(await page.locator('body').ariaSnapshot());
        });
        `,
        { filename: 'tests/peta.spec.ts' },
      ),
      code(
        'text',
        `
        $ npx playwright test tests/peta.spec.ts

        Running 1 test using 1 worker

        - heading "Kedai Buku" [level=1]
        - heading "Daftar akun" [level=2]
        - text: Nama
        - textbox "Nama"
        - text: Email
        - textbox "Email"
        - text: Umur
        - spinbutton "Umur"
        - text: Password
        - textbox "Password"
        - button "Daftar"
        - paragraph
        - heading "Masuk" [level=2]
        - text: Email
        - textbox "Email"
        - text: Password
        - textbox "Password"
        - button "Masuk"
        - paragraph
        - heading "Katalog" [level=2]
        - textbox "Cari judul buku"
        - list:
          - listitem:
            - text: Belajar SQL dari Nol, Rp85.000
            - button "Tambah"
          - listitem:
            - text: Dasar Pengujian Perangkat Lunak, Rp120.000
            - button "Tambah"
          - listitem:
            - text: Kumpulan Cerpen Senja, Rp45.000
            - button "Tambah"
          - listitem:
            - text: Atlas Nusantara, Rp150.000
            - button "Tambah"
          - listitem: Resep Masakan Rumahan, Rp60.000 Stok habis
        - heading "Keranjang" [level=2]
        - table:
          - rowgroup
        - text: Kode diskon
        - textbox "Kode diskon"
        - text: Pesan sekarang
        - paragraph
        - contentinfo: Kedai Buku versi 1.4.2
          ✓  1 [chromium] › tests/peta.spec.ts:3:1 › peta peran halaman (119ms)

          1 passed (585ms)
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),
      p(
        'Setiap baris adalah satu elemen dengan perannya, lalu namanya dalam tanda kutip. Ada beberapa hal yang langsung berguna. `textbox "Email"` muncul dua kali, sekali di bawah Daftar akun dan sekali di bawah Masuk. Kolom Umur berperan `spinbutton`, bukan `textbox`, karena tipenya number. Ada empat `button "Tambah"`, satu untuk setiap buku yang stoknya ada, dan buku kelima hanya berisi teks "Stok habis". Lalu ada baris yang aneh, `text: Pesan sekarang`. Di layar ia terlihat seperti tombol biru, tetapi bagi Playwright dan pembaca layar ia hanya teks. Studi kasus sub-bab ini kembali ke baris itu.',
      ),

      h2('Urutan pilihan locator'),
      p(
        'Dokumentasi Playwright menyusun locator bawaan dari yang paling disarankan. Tabel berikut mengikutinya dengan contoh dari Kedai Buku.',
      ),
      table(
        ['Locator', 'Kapan dipakai', 'Contoh di Kedai Buku'],
        [
          [
            '`getByRole`',
            'Pilihan pertama untuk tombol, judul, link, daftar, dan kolom yang punya nama',
            "`getByRole('button', { name: 'Daftar' })`",
          ],
          ['`getByLabel`', 'Kolom isian yang punya label', "`getByLabel('Umur')`"],
          [
            '`getByPlaceholder`',
            'Kolom isian tanpa label',
            "`getByPlaceholder('Cari judul buku')`",
          ],
          [
            '`getByText`',
            'Elemen yang dikenali dari teksnya dan tidak punya peran yang cocok',
            "`getByText('Stok habis')`",
          ],
          [
            '`getByTestId`',
            'Atribut `data-testid` yang sengaja ditambahkan developer untuk test',
            'Tidak ada, karena Kedai Buku tidak diubah',
          ],
          [
            '`locator` dengan CSS',
            'Pilihan terakhir, saat tidak ada cara di atas yang cocok',
            "`locator('#pesan-daftar')` di sub-bab 2.5",
          ],
        ],
      ),
      p(
        'Urutan ini bukan soal selera. Locator di atas tabel bergantung pada hal yang dilihat pengguna, sehingga ia tetap benar saat developer mengganti susunan HTML tanpa mengubah tampilannya. Locator CSS bergantung pada susunan itu sendiri, dan ikut patah setiap kali susunannya berubah.',
      ),

      h2('Menulis test katalog'),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('buku yang stoknya habis tidak bisa ditambah', async ({ page }) => {
          await page.goto('/');
          const resep = page.getByRole('listitem').filter({ hasText: 'Resep Masakan Rumahan' });

          await expect(resep).toContainText('Stok habis');
          await expect(resep.getByRole('button', { name: 'Tambah' })).toHaveCount(0);
        });

        test('pencarian menyaring katalog', async ({ page }) => {
          await page.goto('/');
          await page.getByPlaceholder('Cari judul buku').fill('atlas');

          await expect(page.getByRole('listitem')).toHaveCount(1);
          await expect(page.getByRole('listitem')).toContainText('Atlas Nusantara');
        });
        `,
        { filename: 'tests/katalog.spec.ts' },
      ),
      p(
        "Test pertama memakai dua locator yang disambung. `getByRole('listitem')` menunjuk kelima buku sekaligus, lalu `.filter({ hasText: 'Resep Masakan Rumahan' })` menyaringnya menjadi satu baris yang memuat judul itu. Hasilnya disimpan di `resep`, dan locator berikutnya dicari di dalam baris itu saja. `toHaveCount(0)` memastikan baris itu tidak punya tombol Tambah sama sekali. Locator yang tidak menemukan apa pun bukan error, ia hanya menunjuk nol elemen, dan itulah yang diperiksa.",
      ),
      p(
        'Test kedua mengetik di kolom pencarian, yang ditunjuk lewat placeholder karena kolom itu tidak punya label. Setelah mengetik `atlas`, daftar harus menyusut menjadi satu buku. Assertion `toHaveCount(1)` menunggu sampai jumlahnya benar, sehingga test tidak perlu tahu kapan tepatnya daftar selesai disaring.',
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/katalog.spec.ts

        Running 2 tests using 1 worker

          ✓  1 [chromium] › tests/katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah (100ms)
          ✓  2 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (98ms)

          2 passed (723ms)
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),

      h2('Mempersempit saat nama yang sama muncul dua kali'),
      p(
        'Formulir Daftar akun dan Masuk sama-sama punya kolom Email dan Password. Cara mempersempitnya sama dengan test katalog, cari dulu container-nya, lalu cari kolom di dalamnya. Container yang dilihat pengguna adalah kotak yang berjudul Daftar akun.',
      ),
      code(
        'ts',
        `
        const daftar = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Daftar akun' }) });
        await daftar.getByLabel('Email').fill('ayu@contoh.id');
        `,
        { caption: 'Potongan. Pola ini dipakai utuh dan dijalankan di sub-bab 2.5.' },
      ),
      p(
        '`filter({ has: ... })` menyaring berdasarkan elemen di dalamnya, bukan berdasarkan teks. Dari semua `section` di halaman, hanya yang memuat judul Daftar akun yang dipilih. Locator `section` di sini memang CSS, karena kotak itu tidak punya peran yang bisa dipakai. Pengetahuan ini dipakai di sub-bab 2.5 saat mengisi formulir pendaftaran.',
      ),

      h2('Rangkuman'),
      ul(
        'Pilih locator yang bergantung pada apa yang dilihat pengguna, dengan `getByRole` sebagai pilihan pertama.',
        'Lihat peran dan nama yang tersedia lewat ARIA snapshot sebelum menebak-nebak.',
        'Locator yang dipakai untuk aksi harus menunjuk tepat satu elemen. Kalau tidak, Playwright berhenti dengan `strict mode violation`.',
        'Persempit dengan `filter`, berdasarkan teks dengan `hasText` atau berdasarkan isi dengan `has`.',
        'Locator yang tidak menemukan elemen yang seharusnya ada adalah petunjuk, bisa jadi bug di halaman.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Test pemesanan butuh mengklik "Pesan sekarang". Tester menulis locator yang paling disarankan, sesuai yang terlihat di layar, yaitu tombol bernama Pesan sekarang. Hasilnya bagian ketiga dari keluaran berikut.',
      ),
      code(
        'ts',
        `
        import { test } from '@playwright/test';

        test('mengisi email', async ({ page }) => {
          await page.goto('/');
          await page.getByLabel('Email').fill('ayu@contoh.id');
        });

        test('menambah buku', async ({ page }) => {
          await page.goto('/');
          await page.getByRole('button', { name: 'Tambah' }).click();
        });

        test('memesan', async ({ page }) => {
          await page.goto('/');
          await page.getByRole('button', { name: 'Pesan sekarang' }).click();
        });
        `,
        { filename: 'tests/locator-salah.spec.ts' },
      ),
      code(
        'text',
        `
          3) [chromium] › tests/locator-salah.spec.ts:13:1 › memesan ───────────────────────────────────────

            Test timeout of 30000ms exceeded.

            Error: locator.click: Test timeout of 30000ms exceeded.
            Call log:
              - waiting for getByRole('button', { name: 'Pesan sekarang' })


              13 | test('memesan', async ({ page }) => {
              14 |   await page.goto('/');
            > 15 |   await page.getByRole('button', { name: 'Pesan sekarang' }).click();
                 |                                                              ^
              16 | });
              17 |
                at /home/kamu/uji-kedai/tests/locator-salah.spec.ts:15:62

            Error Context: test-results/locator-salah-memesan-chromium/error-context.md
        `,
        {
          caption:
            'Potongan keluaran `npx playwright test tests/locator-salah.spec.ts`, kegagalan ketiga. Kedai Buku 1.4.2.',
        },
      ),
      p(
        'Tidak ada pesan "tidak ditemukan". Playwright menunggu tombol itu muncul sampai batas waktu seluruh test, 30 detik, karena di halaman memang tidak ada `button` bernama Pesan sekarang. ARIA snapshot di atas sudah menunjukkannya, elemen itu hanya `text`. Di HTML-nya, ia ditulis sebagai `div` yang diberi warna dan `onclick`. Ini bug B12 dari QA Basic sub-bab 3.7, yang dulu ditemukan karena elemen itu dilewati tombol Tab.',
      ),
      p(
        "Ada dua jalan pintas yang menggoda, yaitu mengganti locator menjadi `getByText('Pesan sekarang')` atau memakai CSS `.tombol`. Keduanya membuat test lulus dan membuat bug-nya tidak terlihat lagi di suite. Langkah yang benar ada dua. Laporkan bug-nya seperti di QA Basic bab 4, lalu kalau test pemesanan tetap dibutuhkan sebelum bug diperbaiki, pakai `getByText` dengan komentar yang menyebut nomor laporannya, supaya locator itu dikembalikan ke `getByRole` begitu tombolnya diperbaiki. Bab 3 memakai cara itu.",
      ),

      h2('Saat error-nya muncul'),
      p('Dua kegagalan pertama dari file yang sama memperlihatkan strict mode.'),
      code(
        'text',
        `
          1) [chromium] › tests/locator-salah.spec.ts:3:1 › mengisi email ──────────────────────────────────

            Error: locator.fill: Error: strict mode violation: getByLabel('Email') resolved to 2 elements:
                1) <input required="" name="email" type="email"/> aka locator('#form-daftar').getByRole('textbox', { name: 'Email' })
                2) <input required="" name="email" type="email"/> aka locator('#form-masuk').getByRole('textbox', { name: 'Email' })

            Call log:
              - waiting for getByLabel('Email')


              3 | test('mengisi email', async ({ page }) => {
              4 |   await page.goto('/');
            > 5 |   await page.getByLabel('Email').fill('ayu@contoh.id');
                |                                  ^
              6 | });
              7 |
              8 | test('menambah buku', async ({ page }) => {
                at /home/kamu/uji-kedai/tests/locator-salah.spec.ts:5:34

            Error Context: test-results/locator-salah-mengisi-email-chromium/error-context.md

          2) [chromium] › tests/locator-salah.spec.ts:8:1 › menambah buku ──────────────────────────────────

            Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Tambah' }) resolved to 4 elements:
                1) <button>Tambah</button> aka getByRole('listitem').filter({ hasText: 'Belajar SQL dari Nol, Rp85.' }).getByRole('button')
                2) <button>Tambah</button> aka getByRole('listitem').filter({ hasText: 'Dasar Pengujian Perangkat' }).getByRole('button')
                3) <button>Tambah</button> aka getByRole('listitem').filter({ hasText: 'Kumpulan Cerpen Senja, Rp45.' }).getByRole('button')
                4) <button>Tambah</button> aka getByRole('listitem').filter({ hasText: 'Atlas Nusantara, Rp150.000' }).getByRole('button')

            Call log:
              - waiting for getByRole('button', { name: 'Tambah' })


               8 | test('menambah buku', async ({ page }) => {
               9 |   await page.goto('/');
            > 10 |   await page.getByRole('button', { name: 'Tambah' }).click();
                 |                                                      ^
              11 | });
              12 |
              13 | test('memesan', async ({ page }) => {
                at /home/kamu/uji-kedai/tests/locator-salah.spec.ts:10:54

            Error Context: test-results/locator-salah-menambah-buku-chromium/error-context.md
        `,
        { caption: 'Potongan keluaran yang sama, kegagalan pertama dan kedua.' },
      ),
      p(
        "Pesan strict mode adalah pesan error paling membantu di Playwright. Ia menyebut berapa elemen yang cocok, lalu untuk setiap elemen menulis locator yang menunjuknya tepat satu, setelah kata `aka`. Untuk kolom Email, Playwright menyarankan `locator('#form-daftar')`, memakai id formulir. Saran itu benar dan bisa dipakai, tetapi kotak berjudul Daftar akun lebih dekat dengan apa yang dilihat pengguna. Untuk tombol Tambah, sarannya sama dengan pola test katalog, yaitu `listitem` yang disaring dengan judul buku.",
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`strict mode violation: getByLabel('Email') resolved to 2 elements`",
            'Label yang sama dipakai di dua formulir',
            'Persempit dengan container-nya, misalnya `section` berjudul Daftar akun',
          ],
          [
            "`strict mode violation: getByRole('button', { name: 'Tambah' }) resolved to 4 elements`",
            'Tombol bernama sama di setiap baris daftar',
            'Saring `listitem` dengan `hasText` judul bukunya',
          ],
          [
            '`Test timeout of 30000ms exceeded` dengan `waiting for getByRole(...)`',
            'Tidak ada elemen dengan peran dan nama itu',
            'Periksa ARIA snapshot. Kalau elemennya tampil tetapi perannya salah, itu bug aksesibilitas',
          ],
          [
            'Locator lulus hari ini, gagal setelah halaman ditata ulang',
            'Locator bergantung pada susunan HTML, misalnya urutan atau kelas CSS',
            'Ganti dengan locator berbasis peran, label, atau teks',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menambahkan `.first()` untuk membungkam strict mode',
            'Error-nya hilang',
            'Test mengklik elemen pertama yang cocok, yang belum tentu elemen yang dimaksud',
          ],
          [
            'Menyalin selector panjang dari DevTools',
            'Pasti menunjuk elemen yang tepat hari ini',
            'Selector itu bergantung pada susunan HTML dan patah saat halaman ditata ulang',
          ],
          [
            'Mengganti `getByRole` dengan `getByText` saat peran tidak ditemukan',
            'Test jadi lulus',
            'Bug aksesibilitas tertutup oleh test yang seharusnya menemukannya',
          ],
          [
            'Meminta developer menambah `data-testid` di semua elemen',
            'Locator jadi paling stabil',
            'Test tidak lagi memeriksa apa yang dilihat pengguna, dan halaman yang tak bisa dipakai pembaca layar tetap lulus',
          ],
          [
            'Menebak peran dan nama dari tampilan',
            'Tampilannya jelas sebuah tombol',
            'Tampilan bisa menipu, seperti "Pesan sekarang". Periksa ARIA snapshot',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling sering terjadi karena sangat mudah. `.first()` dan `.nth()` punya tempatnya, misalnya saat memang ingin memeriksa urutan, tetapi kalau dipakai hanya untuk membungkam error, test menjadi bergantung pada urutan elemen tanpa ada yang tahu. Gunakan saran `aka` di pesan error lebih dulu.',
      ),
      callout(
        'tip',
        'Mencari locator dengan codegen',
        'Di komputer dengan layar, `npx playwright codegen http://localhost:3000` membuka browser dan jendela perekam. Setiap kali kamu mengklik sesuatu, ia menuliskan locator yang disarankannya. Pakai hasilnya sebagai titik awal, lalu baca ulang setiap locator dengan urutan di sub-bab ini.',
      ),
      references(
        {
          label: 'Locators',
          href: 'https://playwright.dev/docs/locators',
          source: 'Playwright',
          note: 'Urutan locator yang disarankan, filter, dan strict mode.',
        },
        {
          label: 'Aria snapshots',
          href: 'https://playwright.dev/docs/aria-snapshots',
          source: 'Playwright',
          note: 'Format daftar peran dan nama yang dicetak ariaSnapshot.',
        },
        {
          label: 'WAI-ARIA Roles',
          href: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles',
          source: 'MDN',
          note: 'Daftar peran seperti button, heading, listitem, dan spinbutton.',
        },
      ),
    ],
  ),
  written(
    'assertion-dan-auto-wait',
    'Assertion dan Auto-wait',
    20,
    'Cara Playwright menunggu elemen siap sebelum bertindak dan mengulang assertion sampai cocok, kenapa membaca teks lalu membandingkannya sendiri selalu gagal di Kedai Buku, dan apa yang terjadi saat await hilang.',
    [
      p(
        'Saat tombol Daftar diklik, pesan di bawah formulir tidak langsung berubah. Halaman mengirim permintaan ke `/api/daftar`, menunggu jawaban server, lalu baru menulis pesan "Akun ... berhasil dibuat". Selisihnya hanya puluhan milidetik, terlalu cepat untuk disadari mata, tetapi cukup lama bagi program test yang membaca halaman tepat setelah klik.',
      ),
      p(
        'Di sub-bab 1.3 kamu belajar bahwa test harus menunggu Promise. Playwright menambah satu lapis lagi. Ia tidak hanya menunggu perintah selesai dikirim ke browser, tetapi juga menunggu halaman mencapai keadaan yang diharapkan. Bayangkan menunggu kopi di kedai. `await` memastikan kamu tidak pergi sebelum kasir menerima pesanan. Assertion Playwright memastikan kamu terus melihat ke meja saji sampai gelas bertuliskan namamu muncul, atau sampai batas waktu habis. Batas analoginya, Playwright melihat ke meja saji berulang kali dalam jeda pendek, bukan terus-menerus, dan ia berhenti setelah lima detik secara bawaan.',
      ),

      terms(
        {
          term: 'auto-wait',
          meaning:
            'Kebiasaan Playwright menunggu elemen siap sebelum melakukan aksi, dibaca "oto-weit". Sebelum `click`, ia memastikan elemen ada, terlihat, diam, menerima klik, dan aktif. Sebelum `fill`, ia memastikan kolomnya bisa diisi. Pemeriksaan ini disebut actionability check.',
        },
        {
          term: 'web-first assertion',
          meaning:
            'Assertion yang menerima locator dan mengulang pemeriksaannya sampai cocok atau waktunya habis, dibaca "web ferst asersyen". Contohnya `await expect(locator).toHaveText(...)`. Namanya memakai bentuk `toHave` atau `toBe` dan selalu diawali `await`.',
        },
        {
          term: 'assertion biasa',
          meaning:
            'Assertion yang menerima nilai yang sudah jadi, misalnya teks atau angka, dan memeriksanya sekali saja. Contohnya `expect(teks).toBe(...)`. Tidak ada yang diulang, karena nilainya tidak akan berubah lagi setelah dibaca.',
        },
        {
          term: 'timeout',
          meaning:
            'Batas waktu menunggu, dibaca "taim-aut". Secara bawaan web-first assertion menunggu 5 detik, dan seluruh test dibatasi 30 detik. Aksi seperti `click` tidak punya batas sendiri, sehingga ia menunggu sampai batas test habis.',
        },
        {
          term: 'Test ended',
          meaning:
            'Pesan Playwright untuk aksi atau assertion yang masih berjalan saat function test sudah selesai. Penyebab hampir satu-satunya adalah `await` yang hilang di depan baris itu.',
        },
      ),

      h2('Test pendaftaran pertama'),
      p(
        'Test ini mendaftarkan akun dengan umur 20, nilai yang aman di semua versi Kedai Buku, lalu memeriksa pesan suksesnya. Simpan di folder `tests`.',
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('umur 20 berhasil mendaftar', async ({ page }) => {
          const email = \`rina\${Date.now()}@contoh.id\`;
          await page.goto('/');
          const daftar = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Daftar akun' }) });

          await daftar.getByLabel('Nama').fill('Rina');
          await daftar.getByLabel('Email').fill(email);
          await daftar.getByLabel('Umur').fill('20');
          await daftar.getByLabel('Password').fill('rahasia123');
          await daftar.getByRole('button', { name: 'Daftar' }).click();

          await expect(page.locator('#pesan-daftar')).toHaveText(\`Akun \${email} berhasil dibuat\`);
        });
        `,
        { filename: 'tests/daftar.spec.ts' },
      ),
      p(
        "Email dibuat unik dengan `Date.now()`, seperti di sub-bab 1.6, dan disimpan di variabel `email` karena dipakai dua kali, saat mengisi formulir dan saat memeriksa pesan. Container `daftar` mempersempit pencarian ke kotak Daftar akun, sesuai sub-bab 2.4. Kolom Umur diisi dengan teks `'20'` karena `fill` selalu mengetik teks, sama seperti pengguna yang mengetik di keyboard.",
      ),
      p(
        'Pesan dibaca dengan `page.locator(\'#pesan-daftar\')`, locator CSS berdasarkan id. Ini pengecualian yang disengaja dari urutan di sub-bab 2.4. Paragraf pesan itu tidak punya peran dan namanya berubah-ubah, sehingga `getByRole` tidak bisa menunjuknya. Alternatifnya `getByText` dengan teks yang diharapkan, tetapi kalau pesannya ternyata berbeda, locator itu hanya bisa berkata "tidak ditemukan". Dengan menunjuk paragrafnya, kegagalan menyebut teks yang sebenarnya tampil, dan sub-bab 2.8 memanfaatkannya.',
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/daftar.spec.ts

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/daftar.spec.ts:3:1 › umur 20 berhasil mendaftar (273ms)

          1 passed (753ms)
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),

      h2('Dua jenis assertion'),
      p(
        '`expect` di Playwright bisa menerima dua jenis isi, dan perilakunya berbeda jauh. Kalau isinya locator, Playwright membaca halaman, membandingkan, dan mengulangnya sampai cocok. Kalau isinya nilai yang sudah jadi, ia membandingkan sekali.',
      ),
      table(
        ['Ditulis seperti', 'Jenisnya', 'Perilakunya'],
        [
          [
            "`await expect(locator).toHaveText('...')`",
            'Web-first',
            'Membaca teks elemen berulang kali sampai cocok, paling lama 5 detik',
          ],
          [
            "`await expect(locator).toContainText('...')`",
            'Web-first',
            'Sama, tetapi cukup memuat potongan teks itu',
          ],
          [
            '`await expect(locator).toBeVisible()`',
            'Web-first',
            'Menunggu elemen terlihat di layar',
          ],
          [
            '`await expect(locator).toHaveCount(1)`',
            'Web-first',
            'Menunggu jumlah elemen yang cocok menjadi 1',
          ],
          [
            "`await expect(locator).toHaveValue('20')`",
            'Web-first',
            'Menunggu isi kolom isian menjadi 20',
          ],
          ["`expect(teks).toBe('...')`", 'Biasa', 'Membandingkan sekali, tanpa menunggu apa pun'],
          ['`expect(angka).toBeGreaterThan(0)`', 'Biasa', 'Membandingkan sekali'],
        ],
      ),
      p(
        'Aturannya sederhana. Kalau yang diperiksa ada di halaman, berikan locator-nya ke `expect`, jangan teksnya. Assertion biasa tetap berguna untuk nilai yang memang sudah selesai, misalnya isi jawaban API di bab 4, atau hasil hitungan di dalam test itu sendiri.',
      ),

      h2('Empat cara keliru menunggu'),
      p(
        'File berikut berisi empat test yang masing-masing melanggar satu aturan. Simpan sementara, jalankan, baca hasilnya, lalu hapus.',
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('membaca pesan tanpa menunggu', async ({ page }) => {
          const email = \`rina\${Date.now()}@contoh.id\`;
          await page.goto('/');
          const daftar = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Daftar akun' }) });

          await daftar.getByLabel('Nama').fill('Rina');
          await daftar.getByLabel('Email').fill(email);
          await daftar.getByLabel('Umur').fill('20');
          await daftar.getByLabel('Password').fill('rahasia123');
          await daftar.getByRole('button', { name: 'Daftar' }).click();

          const pesan = await page.locator('#pesan-daftar').textContent();
          expect(pesan).toBe(\`Akun \${email} berhasil dibuat\`);
        });

        test('expect tanpa await', async ({ page }) => {
          await page.goto('/');
          expect(page.locator('footer')).toHaveText('Kedai Buku versi 1.5.1');
        });

        test('mengisi tanpa await di akhir', async ({ page }) => {
          await page.goto('/');
          page.getByPlaceholder('Cari judul buku').fill('atlas');
        });

        test('klik tanpa await di tengah', async ({ page }) => {
          const email = \`rina\${Date.now()}@contoh.id\`;
          await page.goto('/');
          const daftar = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Daftar akun' }) });

          await daftar.getByLabel('Nama').fill('Rina');
          await daftar.getByLabel('Email').fill(email);
          await daftar.getByLabel('Umur').fill('20');
          await daftar.getByLabel('Password').fill('rahasia123');
          daftar.getByRole('button', { name: 'Daftar' }).click();

          await expect(page.locator('#pesan-daftar')).toHaveText(\`Akun \${email} berhasil dibuat\`);
        });
        `,
        { filename: 'tests/tunggu.spec.ts' },
      ),
      code(
        'text',
        `
        $ npx playwright test tests/tunggu.spec.ts

        Running 4 tests using 1 worker

          ✘  1 [chromium] › tests/tunggu.spec.ts:3:1 › membaca pesan tanpa menunggu (209ms)
          ✘  2 [chromium] › tests/tunggu.spec.ts:18:1 › expect tanpa await (90ms)
          ✘  3 [chromium] › tests/tunggu.spec.ts:23:1 › mengisi tanpa await di akhir (72ms)
          ✓  4 [chromium] › tests/tunggu.spec.ts:28:1 › klik tanpa await di tengah (342ms)


          1) [chromium] › tests/tunggu.spec.ts:3:1 › membaca pesan tanpa menunggu ──────────────────────────

            Error: expect(received).toBe(expected) // Object.is equality

            Expected: "Akun rina1791949317368@contoh.id berhasil dibuat"
            Received: ""

              13 |
              14 |   const pesan = await page.locator('#pesan-daftar').textContent();
            > 15 |   expect(pesan).toBe(\`Akun \${email} berhasil dibuat\`);
                 |                 ^
              16 | });
              17 |
              18 | test('expect tanpa await', async ({ page }) => {
                at /home/kamu/uji-kedai/tests/tunggu.spec.ts:15:17

            Error Context: test-results/tunggu-membaca-pesan-tanpa-menunggu-chromium/error-context.md

          2) [chromium] › tests/tunggu.spec.ts:18:1 › expect tanpa await ───────────────────────────────────

            Error: expect(locator).toHaveText(expected) failed

            Locator: locator('footer')
            Expected: "Kedai Buku versi 1.5.1"
            Error: Test ended.

            Call log:
              - Expect "toHaveText" locator('footer') with timeout 5000ms
              - waiting for locator('footer')
              - Test ended.


              18 | test('expect tanpa await', async ({ page }) => {
              19 |   await page.goto('/');
            > 20 |   expect(page.locator('footer')).toHaveText('Kedai Buku versi 1.5.1');
                 |                                  ^
              21 | });
              22 |
              23 | test('mengisi tanpa await di akhir', async ({ page }) => {
                at /home/kamu/uji-kedai/tests/tunggu.spec.ts:20:34

            Error Context: test-results/tunggu-expect-tanpa-await-chromium/error-context.md

          3) [chromium] › tests/tunggu.spec.ts:23:1 › mengisi tanpa await di akhir ─────────────────────────

            Error: locator.fill: Test ended.
            Call log:
              - waiting for getByPlaceholder('Cari judul buku')


              23 | test('mengisi tanpa await di akhir', async ({ page }) => {
              24 |   await page.goto('/');
            > 25 |   page.getByPlaceholder('Cari judul buku').fill('atlas');
                 |                                            ^
              26 | });
              27 |
              28 | test('klik tanpa await di tengah', async ({ page }) => {
                at /home/kamu/uji-kedai/tests/tunggu.spec.ts:25:44

            Error Context: test-results/tunggu-mengisi-tanpa-await-di-akhir-chromium/error-context.md

          3 failed
            [chromium] › tests/tunggu.spec.ts:3:1 › membaca pesan tanpa menunggu ───────────────────────────
            [chromium] › tests/tunggu.spec.ts:18:1 › expect tanpa await ────────────────────────────────────
            [chromium] › tests/tunggu.spec.ts:23:1 › mengisi tanpa await di akhir ──────────────────────────
          1 passed (2.5s)
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Test pertama mengklik Daftar, lalu langsung membaca teks paragraf pesan dengan `textContent()`. Teks itu dibaca sekali, saat jawaban server belum datang, sehingga hasilnya kosong, `Received: ""`. Assertion biasa sesudahnya tidak bisa menunggu apa pun, karena ia hanya menerima teks kosong itu. Kegagalan ini bukan kebetulan. Dijalankan sepuluh kali, ia gagal sepuluh kali.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/tunggu.spec.ts -g "tanpa menunggu" --repeat-each=10 --reporter=dot

        Running 10 tests using 2 workers
        FFFFFFFFFF
        `,
        {
          caption:
            'Potongan awal. Reporter `dot` mencetak satu huruf per test, F untuk gagal. Rincian kesepuluh kegagalan sama dengan di atas.',
        },
      ),
      p(
        'Test kedua dan ketiga kehilangan `await`, di depan `expect` dan di depan `fill`. Function test selesai sebelum keduanya sempat berjalan, dan Playwright melaporkannya dengan `Test ended`. Ini janji yang diberikan di sub-bab 1.3. Di `node:test`, test tanpa `await` bisa bertanda ✔ walau pemeriksaannya gagal. Di Playwright, aksi atau assertion yang tertinggal saat test berakhir dihitung sebagai kegagalan.',
      ),
      p(
        'Test keempat adalah peringatan bahwa perlindungan itu tidak lengkap. `click` di tengah test kehilangan `await`, tetapi test-nya lulus. Klik tetap terjadi, dan assertion sesudahnya yang ditunggu dengan benar memberi waktu cukup bagi pesan untuk muncul. Test itu lulus karena kebetulan urutan, bukan karena ditulis benar. Di halaman lain, langkah sesudah klik bisa berjalan sebelum kliknya selesai. `tsc` tidak menangkap `await` yang hilang, jadi kebiasaan yang aman tetap sama dengan bab 1, setiap baris yang memanggil `page`, locator, atau `expect` web-first diawali `await`.',
      ),
      p('Hapus `tests/tunggu.spec.ts`, lalu jalankan seluruh suite dan pemeriksaan tipe.'),
      code(
        'bash',
        `
        $ npx playwright test

        Running 4 tests using 2 workers

          ✓  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (168ms)
          ✓  3 [chromium] › tests/katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah (99ms)
          ✓  2 [chromium] › tests/daftar.spec.ts:3:1 › umur 20 berhasil mendaftar (351ms)
          ✓  4 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (108ms)

          4 passed (1.1s)
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),

      h2('Rangkuman'),
      ul(
        'Aksi seperti `click` dan `fill` menunggu elemennya siap sebelum dijalankan.',
        'Web-first assertion menerima locator dan mengulang pemeriksaan sampai cocok, paling lama 5 detik secara bawaan.',
        'Membaca teks dengan `textContent()` lalu membandingkannya sendiri hanya memeriksa satu saat, dan di Kedai Buku saat itu pesannya masih kosong.',
        '`await` yang hilang di akhir test dilaporkan sebagai `Test ended`, tetapi `await` yang hilang di tengah bisa lolos tanpa tanda.',
        'Locator CSS boleh dipakai kalau elemennya tidak punya peran, asalkan alasannya ditulis.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang tester menemui kegagalan `Received: ""` seperti test pertama di atas, lalu memperbaikinya dengan cara yang banyak ditemukan di internet, yaitu menunggu satu detik sebelum membaca.',
      ),
      code(
        'ts',
        `
        import { test, expect } from '@playwright/test';

        test('membaca pesan setelah jeda satu detik', async ({ page }) => {
          const email = \`rina\${Date.now()}@contoh.id\`;
          await page.goto('/');
          const daftar = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Daftar akun' }) });

          await daftar.getByLabel('Nama').fill('Rina');
          await daftar.getByLabel('Email').fill(email);
          await daftar.getByLabel('Umur').fill('20');
          await daftar.getByLabel('Password').fill('rahasia123');
          await daftar.getByRole('button', { name: 'Daftar' }).click();

          await page.waitForTimeout(1000);
          const pesan = await page.locator('#pesan-daftar').textContent();
          expect(pesan).toBe(\`Akun \${email} berhasil dibuat\`);
        });
        `,
        { filename: 'tests/jeda.spec.ts' },
      ),
      code(
        'bash',
        `
        $ npx playwright test tests/jeda.spec.ts tests/daftar.spec.ts

        Running 2 tests using 2 workers

          ✓  1 [chromium] › tests/daftar.spec.ts:3:1 › umur 20 berhasil mendaftar (391ms)
          ✓  2 [chromium] › tests/jeda.spec.ts:3:1 › membaca pesan setelah jeda satu detik (1.3s)

          2 passed (1.9s)
        `,
        {
          caption:
            'Kedai Buku 1.4.2, dijalankan bersama test pendaftaran yang memakai web-first assertion.',
        },
      ),
      p(
        'Keduanya lulus. Yang memakai jeda butuh 1,3 detik, yang memakai web-first assertion 391 milidetik. Dalam suite berisi seratus test seperti ini yang dijalankan berurutan, selisihnya sekitar satu setengah menit di setiap putaran, dan itu belum bagian terburuknya.',
      ),
      p(
        'Satu detik dipilih karena cukup di laptop tester hari itu. Di server CI yang lebih lambat, atau saat database sedang sibuk, jawaban server bisa datang setelah 1,2 detik, dan test itu gagal tanpa ada yang berubah. Itulah flaky test, yang dibahas di bab 5. Jeda tetap tidak pernah tahu kapan halaman siap. Ia hanya menebak, dan tebakan itu selalu terlalu lama atau terlalu singkat. Web-first assertion berhenti menunggu tepat saat pesannya muncul. Dokumentasi Playwright untuk `waitForTimeout` sendiri menulis, jangan pernah menunggu dengan timeout di production, karena test yang menunggu waktu pada dasarnya flaky.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Received: ""` atau teks lama, tanpa `Timeout` di pesannya',
            'Teks dibaca sekali dengan `textContent()` sebelum halaman berubah',
            'Ganti dengan `await expect(locator).toHaveText(...)`',
          ],
          [
            '`expect(locator).toHaveText(expected) failed` lalu `Error: Test ended.`',
            '`await` hilang di depan `expect`',
            'Tambahkan `await`',
          ],
          [
            '`locator.fill: Test ended.` atau `locator.click: Test ended.`',
            '`await` hilang di depan aksi terakhir test',
            'Tambahkan `await`',
          ],
          [
            '`Timeout: 5000ms` dengan `Received` berisi teks lain',
            'Halaman menampilkan hal yang berbeda dari harapan',
            'Bukan soal menunggu. Bandingkan dengan requirement, mungkin itu bug',
          ],
          [
            '`Test timeout of 30000ms exceeded` di sebuah aksi',
            'Elemen untuk aksi itu tidak pernah ditemukan atau tidak pernah siap',
            'Periksa locator-nya dengan ARIA snapshot, seperti di sub-bab 2.4',
          ],
        ],
      ),
      p(
        'Perhatikan perbedaan dua baris pertama. Kegagalan assertion biasa tidak menyebut `Timeout` sama sekali, karena tidak ada yang ditunggu. Kalau pesan kegagalanmu tidak memuat kata `Timeout` padahal yang diperiksa adalah sesuatu di halaman, kemungkinan besar assertion yang dipakai adalah assertion biasa.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membaca teks dengan `textContent()` lalu `expect(teks).toBe(...)`',
            'Mirip cara membandingkan di bab 1',
            'Teks dibaca sekali, sebelum halaman selesai berubah',
          ],
          [
            'Menambah `waitForTimeout` saat test gagal',
            'Test langsung lulus',
            'Suite melambat, dan test kembali gagal di mesin yang lebih lambat',
          ],
          [
            'Menaikkan timeout assertion menjadi 30 detik',
            'Lebih sabar berarti lebih aman',
            'Kegagalan yang sebenarnya, misalnya teks yang salah, baru dilaporkan setelah 30 detik',
          ],
          [
            'Lupa `await` di depan aksi di tengah test',
            'Test tetap lulus',
            'Urutan langkah bergantung pada kebetulan, dan suatu hari test gagal tanpa sebab yang jelas',
          ],
          [
            'Memeriksa sukses hanya dengan `toBeVisible()` pada pesan',
            'Pesannya muncul',
            'Paragraf pesan selalu terlihat, bahkan sebelum ada pesan, jadi isi teksnya yang harus diperiksa',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir khas Kedai Buku. Paragraf `#pesan-daftar` dipakai untuk pesan sukses maupun pesan gagal, dan diberi tinggi minimum supaya tata letak tidak bergeser. Akibatnya `toBeVisible()` pada paragraf itu lulus bahkan sesaat setelah halaman dibuka, sebelum ada pesan apa pun. Test pendaftaran umur 17 yang hanya memeriksa terlihatnya pesan lulus di Kedai Buku 1.4.2, walaupun bug-nya ada. Periksa isinya, persis seperti expected result di QA Basic yang selalu menyebut apa yang harus tertulis.',
      ),
      callout(
        'tip',
        'await yang hilang bisa ditangkap alat lain',
        '`tsc` tidak menganggap Promise yang tidak ditunggu sebagai kesalahan. Linter seperti ESLint dengan aturan `@typescript-eslint/no-floating-promises` menangkapnya sebelum test dijalankan. Untuk sekarang, cara termurah tetap membaca ulang setiap baris yang memakai `page`, locator, atau `expect`.',
      ),
      references(
        {
          label: 'Auto-waiting',
          href: 'https://playwright.dev/docs/actionability',
          source: 'Playwright',
          note: 'Pemeriksaan yang dijalankan sebelum setiap aksi.',
        },
        {
          label: 'Assertions',
          href: 'https://playwright.dev/docs/test-assertions',
          source: 'Playwright',
          note: 'Daftar web-first assertion dan assertion biasa.',
        },
        {
          label: 'Timeouts',
          href: 'https://playwright.dev/docs/test-timeouts',
          source: 'Playwright',
          note: 'Batas waktu assertion 5 detik dan test 30 detik.',
        },
        {
          label: 'no-floating-promises',
          href: 'https://typescript-eslint.io/rules/no-floating-promises/',
          source: 'typescript-eslint',
          note: 'Aturan linter yang menangkap Promise tanpa await.',
        },
      ),
    ],
  ),
  written(
    'menjalankan-dan-laporan',
    'Menjalankan Test dan Membaca Laporan HTML',
    16,
    'Menjalankan seluruh suite atau sebagiannya, mengulang hanya test yang gagal, dan menyimpan laporan HTML yang bisa dibuka dan dibagikan, termasuk jebakan reporter HTML di terminal.',
    [
      p(
        'Suite Kedai Buku sekarang berisi empat test di tiga file. Saat menulis test baru kamu ingin menjalankan satu test saja, berulang kali. Sebelum menyerahkan pekerjaan kamu ingin menjalankan semuanya. Setelah suite gagal kamu ingin mengulang hanya yang gagal, lalu menunjukkan hasilnya ke developer dalam bentuk yang bisa ia buka sendiri. Sub-bab ini membahas keempat kebutuhan itu.',
      ),
      p(
        'Keluaran terminal yang kamu baca sejak sub-bab 2.3 dibuat oleh reporter bernama `list`. Playwright punya beberapa reporter, dan bisa memakai lebih dari satu sekaligus. Bayangkan hasil pemeriksaan laboratorium. Dokter membaca ringkasan singkat di layar saat itu juga, sedangkan pasien membawa pulang laporan cetak yang lengkap dengan angka dan grafiknya. Batas analoginya, laporan HTML Playwright tidak dicetak sekali lalu selesai. Ia ditulis ulang setiap kali suite dijalankan, sehingga laporan yang ingin disimpan harus disalin sebelum putaran berikutnya.',
      ),

      terms(
        {
          term: 'reporter',
          meaning:
            'Bagian Playwright yang menuliskan hasil test, dibaca "ri-porter". `list` mencetak satu baris per test di terminal dan menjadi bawaan di komputer sendiri. `dot` mencetak satu karakter per test dan menjadi bawaan di server CI. `html` menulis laporan yang dibuka di browser.',
        },
        {
          term: 'HTML report',
          meaning:
            'Laporan hasil test berbentuk halaman web, dibaca "eich-ti-em-el ri-port". Disimpan di folder `playwright-report` dan dibuka dengan `npx playwright show-report`. Isinya daftar test, pesan kegagalan, langkah-langkah test beserta lamanya, dan lampiran.',
        },
        {
          term: 'worker',
          meaning:
            'Proses terpisah yang menjalankan test, dibaca "werker". Playwright menjalankan beberapa worker bersamaan supaya suite lebih cepat. File yang berbeda bisa berjalan di worker yang berbeda, sedangkan test di dalam satu file berjalan berurutan di worker yang sama.',
        },
        {
          term: 'grep',
          meaning:
            'Pilihan `-g` atau `--grep` untuk menjalankan hanya test yang namanya cocok dengan pola tertentu, dibaca "grep". `-g "pencarian"` menjalankan test yang namanya memuat kata pencarian.',
        },
        {
          term: 'headed',
          meaning:
            'Kebalikan headless, browser dijalankan dengan jendela yang terlihat, dibaca "heded". Diaktifkan dengan `--headed` untuk melihat langsung apa yang dikerjakan test. Butuh layar, sehingga tidak bisa dipakai di server tanpa tampilan.',
        },
      ),

      h2('Menyimpan laporan HTML'),
      p('Tambahkan satu baris `reporter` ke `playwright.config.ts`.'),
      code(
        'ts',
        `
        import { defineConfig, devices } from '@playwright/test';

        export default defineConfig({
          testDir: './tests',
          testMatch: '**/*.spec.ts',
          reporter: [['list'], ['html', { open: 'never' }]],
          use: {
            baseURL: 'http://localhost:3000',
          },
          projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
        });
        `,
        { filename: 'playwright.config.ts' },
      ),
      p(
        "Isinya daftar reporter, masing-masing ditulis sebagai array kecil. `['list']` mempertahankan keluaran terminal yang sudah kamu kenal. `['html', { open: 'never' }]` menambah laporan HTML, dengan satu pengaturan yang penting. Secara bawaan, reporter HTML membuka laporannya sendiri setiap kali ada test yang gagal, lalu menahan terminal sampai kamu menekan tombol Ctrl dan C. Di keluaran terminal, keadaan itu terlihat seperti test yang macet. `open: 'never'` mematikan perilaku itu, dan laporannya dibuka saat kamu memintanya.",
      ),

      h2('Satu nama perintah untuk seluruh suite'),
      p(
        'Seperti `cek` di sub-bab 1.4, beri nama untuk perintah menjalankan suite Playwright, supaya semua orang di tim dan server CI di bab 5 mengetik hal yang sama.',
      ),
      code(
        'bash',
        `
        $ npm pkg set scripts.e2e="playwright test"
        $ npm run e2e

        > uji-kedai@1.0.0 e2e
        > playwright test


        Running 4 tests using 2 workers

          ✓  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (193ms)
          ✓  2 [chromium] › tests/daftar.spec.ts:3:1 › umur 20 berhasil mendaftar (366ms)
          ✓  3 [chromium] › tests/katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah (144ms)
          ✓  4 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (100ms)

          4 passed (1.1s)
        $ ls playwright-report
        index.html
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),
      p(
        'Nama `e2e` dipilih karena `test` sudah dipakai suite API dari bab 1. Perhatikan urutan baris hasilnya. Ada `2 workers`, sehingga dua file berjalan bersamaan, dan nomor di depan setiap baris adalah urutan mulai, bukan urutan selesai. Kalau di komputermu urutannya berbeda, itu wajar. Setelah suite selesai, folder `playwright-report` berisi `index.html`.',
      ),

      h2('Menjalankan sebagian'),
      code(
        'bash',
        `
        $ npx playwright test tests/katalog.spec.ts

        Running 2 tests using 1 worker

          ✓  1 [chromium] › tests/katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah (111ms)
          ✓  2 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (85ms)

          2 passed (668ms)
        $ npx playwright test -g "pencarian"

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (114ms)

          1 passed (573ms)
        $ npx playwright test --list
        Listing tests:
          [chromium] › beranda.spec.ts:3:1 › beranda menampilkan judul dan versi
          [chromium] › daftar.spec.ts:3:1 › umur 20 berhasil mendaftar
          [chromium] › katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah
          [chromium] › katalog.spec.ts:11:1 › pencarian menyaring katalog
        Total: 4 tests in 3 files
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),
      p(
        'Menyebut nama file menjalankan test di file itu saja. `-g` menyaring berdasarkan nama test, dan polanya diperlakukan sebagai regular expression, jadi cukup potongan nama. `--list` tidak menjalankan apa pun, hanya mencetak test mana saja yang akan dijalankan dengan pilihan yang sama. Gabungkan `--list` dengan `-g` sebelum menjalankan suite besar, untuk memastikan polanya memilih test yang kamu maksud.',
      ),

      h2('Mengulang hanya yang gagal'),
      p(
        "Ubah lagi baris terakhir `tests/beranda.spec.ts` menjadi `toHaveText('Kedai Buku versi 1.5.1')` seperti di sub-bab 2.3, lalu jalankan seluruh suite.",
      ),
      code(
        'text',
        `
        $ npm run e2e

        > uji-kedai@1.0.0 e2e
        > playwright test


        Running 4 tests using 2 workers

          ✓  1 [chromium] › tests/daftar.spec.ts:3:1 › umur 20 berhasil mendaftar (405ms)
          ✓  3 [chromium] › tests/katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah (87ms)
          ✓  4 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (92ms)
          ✘  2 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (5.2s)


          1) [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ──────────────────

            Error: expect(locator).toHaveText(expected) failed

            Locator:  locator('footer')
            Expected: "Kedai Buku versi 1.5.1"
            Received: "Kedai Buku versi 1.4.2"
            Timeout:  5000ms

            Call log:
              - Expect "toHaveText" locator('footer') with timeout 5000ms
              - waiting for locator('footer')
                14 × locator resolved to <footer>…</footer>
                   - unexpected value "Kedai Buku versi 1.4.2"


               6 |   await expect(page).toHaveTitle('Kedai Buku');
               7 |   await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kedai Buku');
            >  8 |   await expect(page.locator('footer')).toHaveText('Kedai Buku versi 1.5.1');
                 |                                        ^
               9 | });
              10 |
                at /home/kamu/uji-kedai/tests/beranda.spec.ts:8:40

            Error Context: test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium/error-context.md

          1 failed
            [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ───────────────────
          3 passed (5.8s)
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Ringkasan di akhir memisahkan yang gagal dari yang lulus, `1 failed` lalu `3 passed`. Kembalikan baris itu ke regular expression, lalu ulangi hanya test yang tadi gagal.',
      ),
      code(
        'bash',
        `
        $ npx playwright test --last-failed

        Running 1 test using 1 worker

          ✓  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (109ms)

          1 passed (623ms)
        `,
      ),
      p(
        '`--last-failed` membaca catatan putaran sebelumnya di folder `test-results` dan menjalankan hanya test yang gagal di sana. Ini cara cepat membuktikan perbaikan, seperti confirmation testing di QA Basic sub-bab 4.3. Setelah itu tetap jalankan seluruh suite sekali lagi, karena perbaikan di satu tempat bisa merusak tempat lain, persis alasan regression testing ada.',
      ),

      h2('Membuka laporan HTML'),
      code(
        'bash',
        `
        $ npx playwright show-report

          Serving HTML report at http://localhost:9323. Press Ctrl+C to quit.
        `,
      ),
      p(
        'Playwright menyalakan server kecil dan membuka laporannya di browser. Bagian atas berisi kotak pencarian dan penyaring All, Passed, Failed, Flaky, dan Skipped beserta jumlahnya. Di bawahnya, test dikelompokkan per file, masing-masing dengan nama project dan lamanya. Mengklik satu test membuka rinciannya. Bagian Errors berisi pesan kegagalan yang sama dengan di terminal, dengan teks harapan dan kenyataan diberi warna. Bagian Test Steps berisi setiap langkah, seperti `Navigate` dan `Expect "toHaveText"`, masing-masing dengan lama dan nomor barisnya. Bagian Attachments berisi `error-context` dari sub-bab 2.3. Tombol View Trace muncul setelah trace diaktifkan di sub-bab 2.7.',
      ),
      p(
        'Laporan ini satu folder yang berdiri sendiri. Folder `playwright-report` bisa dikompres dan dikirim ke developer, lalu dibuka dengan `npx playwright show-report` di komputernya, tanpa perlu menjalankan test-nya. Server CI di bab 5 menyimpan folder ini setelah setiap putaran. Tekan tombol Ctrl dan C di terminal setelah selesai membaca untuk mematikan server laporannya.',
      ),

      h2('Rangkuman'),
      ul(
        '`list` untuk dibaca di terminal, `html` untuk dibuka di browser dan dibagikan. Keduanya bisa dipakai bersamaan.',
        "`open: 'never'` mencegah reporter HTML menahan terminal setiap kali ada test yang gagal.",
        'npm script `e2e` memberi satu nama untuk seluruh suite Playwright, terpisah dari `test` milik suite API.',
        'Nama file, `-g`, dan `--list` memilih sebagian test. `--last-failed` mengulang yang gagal saja.',
        'Beberapa worker menjalankan file berbeda bersamaan, jadi urutan baris hasil bisa berubah antar putaran.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang tester ingin melihat apa yang sebenarnya dikerjakan test di browser, lalu menambahkan `--headed`. Ia bekerja lewat SSH di sebuah server Linux, atau di WSL tanpa tampilan grafis, dua keadaan yang sangat umum di tim. Keluarannya sangat panjang karena memuat perintah peluncuran browser, jadi bagian yang menjelaskan masalahnya disaring dengan `grep`.',
      ),
      code(
        'text',
        `
        $ npx playwright test tests/beranda.spec.ts --headed | grep '║'
            ║ Looks like you launched a headed browser without having a XServer running.                     ║
            ║ Set either 'headless: true' or use 'xvfb-run <your-playwright-app>' before running Playwright. ║
            ║                                                                                                ║
            ║ <3 Playwright Team                                                                             ║
        `,
        {
          caption:
            'Server Linux tanpa layar. `grep` keluar dengan 0 karena menemukan baris yang dicari, sehingga exit code Playwright yang 1 tidak terlihat di sini.',
        },
      ),
      p(
        'Kotak pesan itu menyebut dua jalan keluar. Jalankan tanpa `--headed`, atau pakai `xvfb-run`, program yang menyediakan layar palsu di memori. Dengan `xvfb-run`, browser memang punya jendela, tetapi tidak ada yang bisa melihatnya, jadi untuk tujuan melihat langsung, jalan itu tidak membantu. Yang dibutuhkan tester ini sebenarnya rekaman apa yang terjadi, dan itulah trace di sub-bab 2.7. Trace bisa direkam di mesin mana pun, termasuk server tanpa layar, lalu dibuka di komputer yang punya layar.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ npx playwright test -g "keranjang"
        Error: No tests found

        [exit 1]
        $ npx playwright show-report
        No report found at "/home/kamu/uji-kedai/playwright-report"
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Pesan pertama sama dengan sub-bab 2.2, tetapi sebabnya lain. Pola `-g` tidak cocok dengan nama test mana pun, karena belum ada test keranjang. Pesan kedua muncul kalau laporan belum pernah dibuat di folder ini, misalnya karena suite belum dijalankan setelah reporter HTML ditambahkan, atau folder `playwright-report` terhapus.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Error: No tests found` saat memakai `-g`',
            'Pola tidak cocok dengan nama test mana pun',
            'Periksa dengan `--list -g "pola"` lebih dulu',
          ],
          [
            '`No report found at ".../playwright-report"`',
            'Laporan belum dibuat atau sudah terhapus',
            'Jalankan suite sekali dengan reporter HTML aktif',
          ],
          [
            '`Looks like you launched a headed browser without having a XServer running`',
            '`--headed` di mesin tanpa layar',
            'Jalankan tanpa `--headed`, lalu pakai trace untuk melihat apa yang terjadi',
          ],
          [
            'Terminal diam setelah test gagal, tanpa ringkasan',
            'Reporter HTML bawaan sedang menyajikan laporan',
            "Tekan tombol Ctrl dan C, lalu tambahkan `open: 'never'`",
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menjalankan `--last-failed` setelah memperbaiki',
            'Test yang tadi gagal sekarang lulus',
            'Perbaikan bisa merusak test lain yang tidak ikut dijalankan',
          ],
          [
            'Mengandalkan urutan baris hasil',
            'Urutannya sama di putaran sebelumnya',
            'Beberapa worker membuat urutan selesai berubah-ubah',
          ],
          [
            'Mengirim tangkapan layar terminal ke developer',
            'Pesan error-nya sudah terlihat',
            'Developer kehilangan langkah, lama, dan lampiran yang ada di laporan HTML',
          ],
          [
            'Membiarkan laporan lama dikira laporan terbaru',
            'Foldernya masih ada',
            'Setiap putaran menimpa laporan sebelumnya, termasuk putaran yang hanya menjalankan satu file',
          ],
          [
            'Memakai `-g` dengan nama yang terlalu umum',
            'Lebih cepat diketik',
            'Pola "umur" bisa ikut memilih test lain yang namanya memuat kata itu',
          ],
        ],
      ),
      p(
        'Kesalahan pertama mengulang pelajaran regression testing dari QA Basic bab 4. `--last-failed` adalah confirmation testing, bukan pengganti seluruh suite. Kebiasaan yang aman, pakai `--last-failed` selama memperbaiki, lalu `npm run e2e` sekali sebelum menyatakan selesai.',
      ),
      callout(
        'tip',
        'Mode UI untuk menulis test',
        'Di komputer dengan layar, `npx playwright test --ui` membuka jendela berisi daftar test, tombol untuk menjalankan satu per satu, dan tampilan langkah demi langkah. Mode ini nyaman saat menulis test baru, sedangkan `npm run e2e` tetap menjadi cara menjalankan suite sebelum menyerahkan pekerjaan.',
      ),
      references(
        {
          label: 'Running and debugging tests',
          href: 'https://playwright.dev/docs/running-tests',
          source: 'Playwright',
          note: 'Menjalankan satu file, satu test, mode headed, dan mode UI.',
        },
        {
          label: 'Reporters',
          href: 'https://playwright.dev/docs/test-reporters',
          source: 'Playwright',
          note: 'Reporter list, dot, dan html, termasuk pengaturan open.',
        },
        {
          label: 'Command line',
          href: 'https://playwright.dev/docs/test-cli',
          source: 'Playwright',
          note: 'Pilihan -g, --list, --last-failed, dan --workers.',
        },
      ),
    ],
  ),
  written(
    'trace-viewer',
    'Trace Viewer, Rekaman Test yang Gagal',
    14,
    'Merekam trace hanya untuk test yang gagal, membukanya di Trace Viewer, dan memakai snapshot halaman serta tab Network untuk menemukan sebab kegagalan, termasuk dari server tanpa layar.',
    [
      p(
        'Pesan kegagalan menjawab apa yang salah. "Expected versi 1.5.1, Received versi 1.4.2." Ia jarang menjawab kenapa. Apakah server memang mengirim 1.4.2, atau halaman salah menampilkan jawaban yang benar? Di QA Basic kamu menjawab pertanyaan seperti itu dengan DevTools, membuka tab Network dan Console sambil mengulang langkahnya. Di test otomatis, langkahnya sudah selesai saat kamu membaca hasilnya, dan sering terjadi di server CI yang tidak bisa kamu tonton.',
      ),
      p(
        'Trace adalah rekaman satu test dari awal sampai akhir. Bayangkan kotak hitam pesawat. Ia merekam setiap tombol yang ditekan pilot dan setiap pesan radio, sehingga penyelidik bisa memutar ulang kejadiannya setelah pesawat mendarat. Batas analoginya, trace hanya merekam apa yang terjadi di browser dan permintaan yang dikirim browser. Apa yang terjadi di dalam server Kedai Buku, misalnya query ke database, tidak ikut terekam.',
      ),

      terms(
        {
          term: 'trace',
          meaning:
            'Rekaman lengkap satu test, dibaca "treis". Isinya setiap aksi dan assertion, snapshot halaman sebelum dan sesudah setiap langkah, permintaan jaringan beserta isinya, pesan console, dan kode test-nya. Disimpan sebagai file `trace.zip`.',
        },
        {
          term: 'Trace Viewer',
          meaning:
            'Aplikasi untuk membuka trace, dibaca "treis vyuer". Bisa dibuka dengan `npx playwright show-trace`, lewat tombol View Trace di laporan HTML, atau di situs trace.playwright.dev yang memproses file-nya di browser tanpa mengirimnya ke mana pun.',
        },
        {
          term: 'snapshot DOM',
          meaning:
            'Salinan isi halaman pada satu saat, dibaca "snep-syot dom". Bukan gambar, melainkan HTML-nya, sehingga di Trace Viewer kamu bisa menggulir dan memeriksa elemennya. Setiap langkah punya snapshot Before dan After.',
        },
        {
          term: 'retain-on-failure',
          meaning:
            'Pengaturan trace yang merekam setiap test, lalu menyimpan rekamannya hanya kalau test itu gagal, dibaca "ri-tein on feilyer". Test yang lulus tidak meninggalkan file apa pun.',
        },
        {
          term: 'on-first-retry',
          meaning:
            'Pengaturan trace yang merekam hanya saat sebuah test diulang untuk pertama kali setelah gagal, dibaca "on ferst ri-trai". Berguna di server CI yang mengulang test gagal, dan tidak merekam apa pun kalau test tidak pernah diulang.',
        },
      ),

      h2('Mengaktifkan trace'),
      p('Tambahkan satu baris `trace` di bagian `use` pada `playwright.config.ts`.'),
      code(
        'ts',
        `
        import { defineConfig, devices } from '@playwright/test';

        export default defineConfig({
          testDir: './tests',
          testMatch: '**/*.spec.ts',
          reporter: [['list'], ['html', { open: 'never' }]],
          use: {
            baseURL: 'http://localhost:3000',
            trace: 'retain-on-failure',
          },
          projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
        });
        `,
        { filename: 'playwright.config.ts' },
      ),
      p(
        'Pilihan nilainya beberapa. `off` tidak merekam. `on` merekam dan menyimpan setiap test, termasuk yang lulus, sehingga folder hasil cepat membesar. `retain-on-failure` merekam semua tetapi hanya menyimpan yang gagal, pilihan yang cocok saat menjalankan suite di komputer sendiri. `on-first-retry` dan `on-all-retries` hanya merekam saat test diulang, dan baru berguna setelah retry diaktifkan di bab 5.',
      ),
      code(
        'bash',
        `
        $ npm run e2e

        > uji-kedai@1.0.0 e2e
        > playwright test


        Running 4 tests using 2 workers

          ✓  2 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (299ms)
          ✓  3 [chromium] › tests/katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah (164ms)
          ✓  1 [chromium] › tests/daftar.spec.ts:3:1 › umur 20 berhasil mendaftar (520ms)
          ✓  4 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (135ms)

          4 passed (1.2s)
        $ ls test-results
        `,
        { caption: 'Kedai Buku 1.4.2.' },
      ),
      p(
        'Semua lulus, dan folder `test-results` kosong. Rekaman keempat test dibuat lalu dibuang karena tidak ada yang gagal. Ini perilaku yang diharapkan, bukan tanda trace tidak bekerja.',
      ),

      h2('Merekam kegagalan'),
      p(
        "Ubah lagi baris terakhir `tests/beranda.spec.ts` menjadi `toHaveText('Kedai Buku versi 1.5.1')`, lalu jalankan file itu.",
      ),
      code(
        'text',
        `
        $ npx playwright test tests/beranda.spec.ts

        Running 1 test using 1 worker

          ✘  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (5.2s)


          1) [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ──────────────────

            Error: expect(locator).toHaveText(expected) failed

            Locator:  locator('footer')
            Expected: "Kedai Buku versi 1.5.1"
            Received: "Kedai Buku versi 1.4.2"
            Timeout:  5000ms

            Call log:
              - Expect "toHaveText" locator('footer') with timeout 5000ms
              - waiting for locator('footer')
                14 × locator resolved to <footer>…</footer>
                   - unexpected value "Kedai Buku versi 1.4.2"


               6 |   await expect(page).toHaveTitle('Kedai Buku');
               7 |   await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kedai Buku');
            >  8 |   await expect(page.locator('footer')).toHaveText('Kedai Buku versi 1.5.1');
                 |                                        ^
               9 | });
              10 |
                at /home/kamu/uji-kedai/tests/beranda.spec.ts:8:40

            Error Context: test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ───────────────────
        [exit 1]
        $ ls test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium
        error-context.md
        trace.zip
        `,
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Di bawah pesan kegagalan kini ada lampiran kedua, `trace`, beserta perintah untuk membukanya. Lampiran pertama adalah `error-context` yang sudah kamu kenal. File `trace.zip` disimpan di folder hasil test itu.',
      ),

      h2('Membuka Trace Viewer'),
      p(
        'Di komputer dengan layar, jalankan perintah yang dicetak di keluaran tadi, `npx playwright show-trace` diikuti path file-nya. Trace Viewer terbuka sebagai jendela. Cara kedua, jalankan `npx playwright show-report`, klik test yang gagal, lalu klik View Trace. Keduanya membuka tampilan yang sama.',
      ),
      p(
        'Tampilannya terbagi empat. Bagian atas adalah garis waktu dengan gambar kecil halaman di sepanjang test. Kolom kiri berisi daftar langkah, yaitu `Before Hooks`, `Navigate`, tiga `Expect`, dan `After Hooks`, masing-masing dengan lamanya. Langkah yang gagal berwarna merah, dan di sini lamanya `5.0s`, sesuai batas waktu assertion. Bagian tengah menampilkan snapshot halaman untuk langkah yang dipilih, dengan tab Action, Before, dan After. Bagian bawah berisi tab Locator, Call, Log, Errors, Console, Network, Source, Attachments, dan Annotations.',
      ),
      p(
        'Untuk kegagalan ini, buka tab Network. Isinya tiga permintaan, yaitu halaman `localhost:3000`, lalu `buku` dan `versi`, keduanya `GET` dengan status 200. Klik `versi`, lalu pilih Response. Isinya `{"versi": "1.4.2"}`. Pertanyaan di awal sub-bab terjawab. Server memang mengirim 1.4.2, halaman menampilkannya dengan benar, jadi yang tidak cocok adalah harapan test-nya. Tanpa trace, jawaban itu harus dicari dengan mengulang test sambil membuka DevTools.',
      ),
      callout(
        'info',
        'Yang terlihat di Headers',
        'Di tab Headers permintaan yang sama, User-Agent berbunyi `Windows NT 10.0` walaupun test berjalan di Linux. Profil `Desktop Chrome` di konfigurasi meniru Chrome di Windows, termasuk user agent-nya. Hal kecil seperti ini menjelaskan kenapa server yang membedakan perilaku per sistem operasi bisa memberi hasil berbeda saat diuji Playwright.',
      ),

      h2('Rangkuman'),
      ul(
        "`trace: 'retain-on-failure'` merekam setiap test dan hanya menyimpan rekaman test yang gagal.",
        'Trace berisi langkah, snapshot halaman sebelum dan sesudah, jaringan, console, dan kode test.',
        'Buka dengan `npx playwright show-trace`, tombol View Trace di laporan HTML, atau trace.playwright.dev.',
        'Tab Network menjawab apakah kesalahan datang dari server atau dari halaman.',
        'Folder `test-results` yang kosong setelah semua lulus adalah perilaku yang benar.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        "Konfigurasi contoh yang dibuat `npm init playwright` memakai `trace: 'on-first-retry'`, dan banyak tim menyalinnya apa adanya. Ganti baris `trace` di konfigurasimu menjadi nilai itu, lalu jalankan lagi test beranda yang sengaja gagal tadi.",
      ),
      code(
        'text',
        `
        $ npx playwright test tests/beranda.spec.ts | tail -3

          1 failed
            [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi ───────────────────
        $ ls test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium
        error-context.md
        `,
        { caption: '`tail -3` hanya menampilkan tiga baris terakhir keluaran.' },
      ),
      p(
        'Test-nya gagal, tetapi folder hasilnya hanya berisi `error-context.md`. Tidak ada `trace.zip`. Trace dengan `on-first-retry` direkam saat test diulang, dan di komputer sendiri test tidak pernah diulang karena jumlah retry bawaannya nol. Seseorang yang membutuhkan trace untuk menyelidiki kegagalan mendapati tidak ada yang terekam, dan harus mengulang test sambil berharap kegagalannya muncul lagi.',
      ),
      p(
        'Kembalikan nilainya ke `retain-on-failure`. Bab 5 menyalakan retry di server CI, dan di sana `on-first-retry` menjadi pilihan yang masuk akal. Pelajarannya sama dengan studi kasus sub-bab 2.2, setiap opsi yang disalin harus dipahami untuk keadaan di mana ia dijalankan.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kalau test berjalan di server tanpa layar, seperti studi kasus sub-bab 2.6, `show-trace` biasa gagal dengan pesan yang tidak menyebut layar sama sekali.',
      ),
      code(
        'text',
        `
        $ npx playwright show-trace test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium/trace.zip
        Error: Protocol error (Browser.getVersion): Internal server error, session closed.
        [exit 1]
        `,
        { caption: 'Server Linux tanpa layar. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Trace Viewer adalah aplikasi yang berjalan di dalam jendela Chromium. Tanpa layar, jendela itu tidak bisa dibuat, dan yang tersisa hanya pesan teknis dari protokol browser. Jalan keluarnya, sajikan Trace Viewer lewat alamat web.',
      ),
      code(
        'text',
        `
        $ npx playwright show-trace --host 0.0.0.0 --port 9322 test-results/beranda-beranda-menampilkan-judul-dan-versi-chromium/trace.zip

        Listening on http://0.0.0.0:9322
        `,
        { caption: 'Dijalankan di server. Tekan tombol Ctrl dan C untuk menghentikannya.' },
      ),
      p(
        'Buka `http://alamat-server:9322` dari browser di komputermu. Host `0.0.0.0` berarti server menerima sambungan dari luar dirinya sendiri, jadi pakai ini hanya di jaringan yang kamu percaya, karena siapa pun yang bisa menjangkau port itu bisa membuka trace-nya. Cara lain yang lebih sederhana, salin `trace.zip` ke komputermu dan buka di sana.',
      ),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Folder `test-results` kosong setelah suite dijalankan',
            'Semua test lulus, dan `retain-on-failure` membuang rekamannya',
            'Tidak perlu diperbaiki. Trace hanya ada untuk test yang gagal',
          ],
          [
            'Test gagal tetapi tidak ada `trace.zip`',
            'Nilai `trace` adalah `on-first-retry` dan tidak ada retry',
            "Pakai `'retain-on-failure'` di komputer sendiri",
          ],
          [
            '`Error: Protocol error (Browser.getVersion): Internal server error, session closed.` saat `show-trace`',
            'Trace Viewer mencoba membuka jendela di mesin tanpa layar',
            'Tambahkan `--host` dan `--port`, atau salin file-nya ke komputer lain',
          ],
          [
            'Tombol View Trace tidak ada di laporan HTML',
            'Laporan dibuat dari putaran yang tidak menyimpan trace',
            'Jalankan ulang setelah `trace` diaktifkan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            "Memakai `trace: 'on'` untuk semua test",
            'Semua terekam, tidak ada yang terlewat',
            'Folder hasil membesar dan suite melambat, padahal rekaman test yang lulus jarang dibuka',
          ],
          [
            'Hanya membaca pesan error, tidak membuka trace',
            'Pesannya sudah jelas',
            'Pesan menyebut apa yang tidak cocok, trace menunjukkan kenapa',
          ],
          [
            'Membagikan trace dari environment yang memakai data asli',
            'Trace adalah file teknis',
            'Trace memuat semua yang diketik dan semua isi permintaan, termasuk password',
          ],
          [
            'Melihat snapshot After saja',
            'Itu keadaan terakhir',
            'Snapshot Before sering menjelaskan kenapa sebuah aksi tidak berpengaruh',
          ],
          [
            'Mengira trace merekam isi server',
            'Semua permintaan terlihat',
            'Yang terekam hanya yang dilihat browser. Isi database dan log server tetap harus dibaca terpisah',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga adalah urusan keamanan, bukan kerapian. Test pendaftaran di sub-bab 2.5 mengetik password `rahasia123`, dan trace-nya menyimpan nilai itu di parameter langkah `fill` serta di isi permintaan `POST /api/daftar`. Untuk Kedai Buku di komputermu tidak masalah. Untuk aplikasi kantor dengan akun sungguhan, perlakukan trace seperti log yang memuat data rahasia, dan jangan unggah trace semacam itu ke tempat umum.',
      ),
      callout(
        'tip',
        'Kembalikan test beranda',
        'Kembalikan baris terakhir `tests/beranda.spec.ts` ke regular expression, dan pastikan konfigurasi memakai `retain-on-failure`, sebelum lanjut ke praktik.',
      ),
      references(
        {
          label: 'Trace viewer',
          href: 'https://playwright.dev/docs/trace-viewer',
          source: 'Playwright',
          note: 'Bagian-bagian Trace Viewer, cara membukanya, dan trace.playwright.dev.',
        },
        {
          label: 'Trace viewer intro',
          href: 'https://playwright.dev/docs/trace-viewer-intro',
          source: 'Playwright',
          note: 'Merekam trace dari konfigurasi dan dari baris perintah.',
        },
        {
          label: 'TestOptions trace',
          href: 'https://playwright.dev/docs/api/class-testoptions#test-options-trace',
          source: 'Playwright',
          note: 'Daftar nilai trace, dari off sampai retain-on-first-failure.',
        },
      ),
    ],
  ),
  written(
    'praktik-playwright-pertama',
    'Praktik: Bug Umur 17 Lewat Browser',
    17,
    'Menulis test pendaftaran Playwright yang merah di Kedai Buku 1.4.2 karena bug umur 17, membaca sebabnya di trace, lalu melihatnya hijau di 1.5.1 tanpa diubah.',
    [
      p(
        'Di sub-bab 1.6 suite API menangkap bug umur 17 dengan mengirim permintaan langsung ke server. Praktik ini menangkap bug yang sama dari sisi pengguna. Browser membuka beranda, mengisi formulir Daftar akun dengan umur 17, mengklik Daftar, lalu membaca pesan yang tampil. Kalau test API dan test UI sama-sama merah di 1.4.2 dan sama-sama hijau di 1.5.1, kamu punya dua bukti dari dua lapisan, persis pembagian di sub-bab 2.1.',
      ),
      p(
        "Kerjakan di folder `uji-kedai` dengan konfigurasi dari sub-bab 2.7, yaitu reporter `list` dan `html` serta `trace: 'retain-on-failure'`. Pastikan `tests/beranda.spec.ts` sudah kembali memakai regular expression.",
      ),

      terms(
        {
          term: 'fungsi bantu',
          meaning:
            'Function biasa di file test yang mengumpulkan langkah yang dipakai berulang, sering disebut helper dan dibaca "hel-per". Di sini `daftarkan` mengisi dan mengirim formulir pendaftaran, sehingga setiap test cukup menyebut email dan umur yang berbeda.',
        },
        {
          term: 'type Page',
          meaning:
            'Tipe TypeScript untuk objek `page`, dibaca "teip peij". Dipakai supaya parameter `page` di fungsi bantu dikenali `tsc`. Kata `type` di dalam kurung kurawal impor memberi tahu Node agar membuang nama itu saat berjalan, sesuai pelajaran TS1484 di sub-bab 1.4.',
        },
        {
          term: 'confirmation test',
          meaning:
            'Test yang membuktikan sebuah bug sudah diperbaiki, istilah dari QA Basic sub-bab 4.3, dibaca "konfermeisyen tes". Test umur 17 di sub-bab ini adalah confirmation test untuk bug B1, dan setelah bug-nya diperbaiki ia menjadi bagian regression suite.',
        },
      ),

      h2('1. Tulis test-nya'),
      p(
        'Ganti seluruh isi `tests/daftar.spec.ts` dari sub-bab 2.5 dengan versi berikut. Test umur 20 tetap ada, dan langkah pengisian formulirnya dipindah ke fungsi bantu supaya bisa dipakai test umur 17.',
      ),
      code(
        'ts',
        `
        import { test, expect, type Page } from '@playwright/test';

        async function daftarkan(page: Page, email: string, umur: string) {
          await page.goto('/');
          const daftar = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Daftar akun' }) });

          await daftar.getByLabel('Nama').fill('Rina');
          await daftar.getByLabel('Email').fill(email);
          await daftar.getByLabel('Umur').fill(umur);
          await daftar.getByLabel('Password').fill('rahasia123');
          await daftar.getByRole('button', { name: 'Daftar' }).click();
        }

        test('umur 20 berhasil mendaftar', async ({ page }) => {
          const email = \`rina\${Date.now()}@contoh.id\`;
          await daftarkan(page, email, '20');

          await expect(page.locator('#pesan-daftar')).toHaveText(\`Akun \${email} berhasil dibuat\`);
        });

        test('umur 17 boleh mendaftar', async ({ page }) => {
          const email = \`rina\${Date.now()}@contoh.id\`;
          await daftarkan(page, email, '17');

          await expect(page.locator('#pesan-daftar')).toHaveText(\`Akun \${email} berhasil dibuat\`);
        });
        `,
        { filename: 'tests/daftar.spec.ts' },
      ),
      p(
        '`daftarkan` menerima tiga hal, tab browser, email, dan umur, lalu mengerjakan semua langkah dari sub-bab 2.5 sampai klik Daftar. Setiap langkah di dalamnya tetap diawali `await`, dan pemanggilnya juga menulis `await daftarkan(...)`, karena fungsi bantu yang memakai `await` di dalamnya adalah async function yang mengembalikan Promise, sesuai sub-bab 1.3. Umur diterima sebagai teks karena `fill` selalu mengetik teks.',
      ),
      p(
        'Kedua test memeriksa hal yang sama, yaitu pesan sukses dengan email yang baru didaftarkan. Expected result-nya diambil dari requirement R1.3, umur 17 sampai 100 boleh mendaftar, bukan dari perilaku 1.4.2, sesuai pelajaran sub-bab 2.1. Nama test umur 17 sengaja sama dengan nama test API di sub-bab 1.6, supaya keduanya mudah dikenali sebagai pemeriksaan untuk requirement yang sama.',
      ),

      h2('2. Jalankan terhadap 1.4.2'),
      p(
        'Jalankan Kedai Buku 1.4.2 dari folder `kedai-buku`, lalu periksa tipe dan jalankan suite.',
      ),
      code(
        'text',
        `
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc

        $ npm run e2e

        > uji-kedai@1.0.0 e2e
        > playwright test


        Running 5 tests using 2 workers

          ✓  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (227ms)
          ✓  3 [chromium] › tests/katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah (148ms)
          ✓  2 [chromium] › tests/daftar.spec.ts:14:1 › umur 20 berhasil mendaftar (464ms)
          ✓  4 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (182ms)
          ✘  5 [chromium] › tests/daftar.spec.ts:21:1 › umur 17 boleh mendaftar (5.3s)


          1) [chromium] › tests/daftar.spec.ts:21:1 › umur 17 boleh mendaftar ──────────────────────────────

            Error: expect(locator).toHaveText(expected) failed

            Locator:  locator('#pesan-daftar')
            Expected: "Akun rina1791949197048@contoh.id berhasil dibuat"
            Received: "Data tidak valid. umur harus 17 sampai 100 tahun"
            Timeout:  5000ms

            Call log:
              - Expect "toHaveText" locator('#pesan-daftar') with timeout 5000ms
              - waiting for locator('#pesan-daftar')
                14 × locator resolved to <p class="pesan" id="pesan-daftar">Data tidak valid. umur harus 17 sampai 100 tahun</p>
                   - unexpected value "Data tidak valid. umur harus 17 sampai 100 tahun"


              23 |   await daftarkan(page, email, '17');
              24 |
            > 25 |   await expect(page.locator('#pesan-daftar')).toHaveText(\`Akun \${email} berhasil dibuat\`);
                 |                                               ^
              26 | });
              27 |
                at /home/kamu/uji-kedai/tests/daftar.spec.ts:25:47

            Error Context: test-results/daftar-umur-17-boleh-mendaftar-chromium/error-context.md

            attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
            test-results/daftar-umur-17-boleh-mendaftar-chromium/trace.zip
            Usage:

                npx playwright show-trace test-results/daftar-umur-17-boleh-mendaftar-chromium/trace.zip

            ────────────────────────────────────────────────────────────────────────────────────────────────

          1 failed
            [chromium] › tests/daftar.spec.ts:21:1 › umur 17 boleh mendaftar ───────────────────────────────
          4 passed (6.4s)
        [exit 1]
        `,
        { caption: 'Kedai Buku 1.4.2. Baris `[exit 1]` ditambahkan skrip penangkap.' },
      ),
      p(
        'Empat test lulus dan satu gagal. Baca kegagalannya dengan urutan dari sub-bab 2.3. `Expected` adalah pesan sukses dengan email unik, `Received` adalah "Data tidak valid. umur harus 17 sampai 100 tahun", gabungan pesan error dan isi `masalah` dari jawaban server, persis seperti yang ditampilkan halaman ke pengguna. Pesan itu sendiri mengandung bukti bug-nya, karena ia menolak 17 sambil menyebut 17 sebagai batas yang boleh.',
      ),

      h2('3. Baca sebabnya di trace'),
      p(
        'Buka trace dengan perintah yang tercetak di keluaran, atau lewat `npx playwright show-report` lalu View Trace. Di daftar langkah, kamu akan melihat empat langkah `Fill`, masing-masing dengan nilai yang diketik, lalu `Click`, lalu `Expect "toHaveText"` berwarna merah. Buka tab Network dan klik permintaan `daftar`. Di Payload terlihat isi yang dikirim formulir, dengan `"umur": 17` sebagai angka. Di Response terlihat jawaban server.',
      ),
      code(
        'json',
        `
        {
          "error": "Data tidak valid",
          "masalah": [
            "umur harus 17 sampai 100 tahun"
          ]
        }
        `,
        { caption: 'Isi tab Response untuk permintaan daftar di Trace Viewer, Kedai Buku 1.4.2.' },
      ),
      p(
        'Formulir mengirim umur 17 dengan benar, dan servernya yang menolak. Jadi bug ini ada di server, bukan di halaman, dan laporannya ditujukan ke bagian server. Kesimpulan ini sama dengan suite API di bab 1, tetapi kali ini didapat dari test UI tanpa membuka DevTools sekali pun.',
      ),

      h2('4. Jalankan terhadap 1.5.1'),
      p(
        'Hentikan Kedai Buku 1.4.2 dengan menekan tombol Ctrl dan C. Jalankan Kedai Buku 1.5.1 dari folder `kedai-buku-1.5.1` yang kamu buat di sub-bab 1.6, lalu jalankan suite yang sama tanpa mengubah satu baris pun.',
      ),
      code(
        'bash',
        `
        $ npm run cek

        > uji-kedai@1.0.0 cek
        > tsc

        $ npm run e2e

        > uji-kedai@1.0.0 e2e
        > playwright test


        Running 5 tests using 2 workers

          ✓  1 [chromium] › tests/beranda.spec.ts:3:1 › beranda menampilkan judul dan versi (253ms)
          ✓  3 [chromium] › tests/katalog.spec.ts:3:1 › buku yang stoknya habis tidak bisa ditambah (146ms)
          ✓  2 [chromium] › tests/daftar.spec.ts:14:1 › umur 20 berhasil mendaftar (476ms)
          ✓  4 [chromium] › tests/katalog.spec.ts:11:1 › pencarian menyaring katalog (190ms)
          ✓  5 [chromium] › tests/daftar.spec.ts:21:1 › umur 17 boleh mendaftar (362ms)

          5 passed (1.5s)
        `,
        { caption: 'Kedai Buku 1.5.1.' },
      ),
      p(
        'Kelima test lulus. Test beranda ikut lulus di versi baru karena memakai regular expression, sedangkan test umur 17 berubah dari merah menjadi hijau karena bug-nya diperbaiki. Pola merah lalu hijau dari bab 1 kini terjadi lewat browser.',
      ),

      h2('Apa yang baru saja kamu pakai'),
      table(
        ['Sub-bab', 'Dipakai di praktik ini'],
        [
          [
            '2.1 Kapan otomatisasi layak',
            'Expected result dari requirement R1.3, bukan dari perilaku 1.4.2',
          ],
          [
            '2.2 Memasang Playwright',
            'Konfigurasi dengan `testMatch`, `baseURL`, dan project chromium',
          ],
          ['2.3 Test pertama', '`test`, `page.goto`, membaca `Expected` dan `Received`'],
          [
            '2.4 Locator',
            '`section` yang disaring dengan judul Daftar akun, `getByLabel`, `getByRole`',
          ],
          [
            '2.5 Assertion dan auto-wait',
            '`await expect(...).toHaveText` yang menunggu pesan muncul',
          ],
          ['2.6 Menjalankan dan laporan', '`npm run e2e` dan laporan HTML'],
          ['2.7 Trace Viewer', 'Tab Network untuk membuktikan bug-nya ada di server'],
        ],
      ),
      checklist(
        'qa-automation/playwright-pertama/praktik',
        'Checklist praktik 2.8',
        '`npm run cek` diam, tanpa satu pun kesalahan tipe',
        'Test umur 17 gagal di Kedai Buku 1.4.2 dengan `Received` berisi "umur harus 17 sampai 100 tahun"',
        'Trace kegagalan itu memperlihatkan `"umur": 17` di Payload dan jawaban 422 di Response',
        'Kelima test lulus di Kedai Buku 1.5.1 tanpa mengubah file test',
        'Setiap baris yang memanggil `page`, locator, `expect`, dan `daftarkan` diawali `await`',
        'Latihan tambahan, tulis test umur 100 yang harus lulus di kedua versi, lalu buat ia gagal sekali dengan sengaja untuk membuktikan ia memeriksa sesuatu',
      ),

      h2('Rangkuman'),
      ul(
        'Fungsi bantu mengumpulkan langkah yang berulang, dan tetap dipanggil dengan `await`.',
        'Test UI umur 17 merah di 1.4.2 dan hijau di 1.5.1, sejalan dengan test API di bab 1.',
        'Pesan `Received` menunjukkan apa yang dilihat pengguna, trace menunjukkan dari mana asalnya.',
        'Tab Network membedakan bug di halaman dari bug di server.',
        'Expected result diambil dari requirement, sehingga test yang sama berlaku untuk semua versi.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bandingkan dua kegagalan untuk bug yang sama. Di sub-bab 1.6, test API umur 17 gagal dalam sekitar 9 milidetik. Di praktik ini, test UI umur 17 gagal dalam 5,3 detik. Selisih itu hampir seluruhnya waktu tunggu assertion. Pesan salah sudah tampil dalam hitungan milidetik, tetapi web-first assertion terus mencoba sampai lima detik, karena ia tidak bisa tahu bahwa pesan itu tidak akan berubah lagi.',
      ),
      p(
        'Dalam suite besar, setiap test UI yang gagal karena teks yang salah menambah sekitar lima detik. Itu harga yang wajar untuk ketahanan terhadap halaman yang lambat, dan alasan lain untuk menaruh sebagian besar pemeriksaan aturan bisnis di lapisan API. Test UI umur 17 tetap layak ada, karena ia membuktikan sesuatu yang tidak dibuktikan test API, yaitu formulir mengirim umur sebagai angka dan pesan penolakan sampai ke layar pengguna. Kalau suatu hari halaman mengirim umur sebagai teks `"17"`, test API tetap hijau sedangkan test UI yang menangkapnya.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kesalahan paling umum di praktik ini terjadi saat berganti versi. Kalau Kedai Buku 1.4.2 belum dihentikan, menjalankan 1.5.1 gagal karena port 3000 masih dipakai.',
      ),
      code(
        'text',
        `
        $ node kedai.mjs --ulang
        node:events:505
            throw er; // Unhandled 'error' event
            ^

        Error: listen EADDRINUSE: address already in use :::3000
            at Server.setupListenHandle [as _listen2] (node:net:2328:16)
            at listenInCluster (node:net:2437:12)
            at Server.listen (node:net:2562:7)
            at file:///home/kamu/kedai-buku-1.5.1/kedai.mjs:233:8
            at ModuleJob.run (node:internal/modules/esm/module_job:561:25)
            at async node:internal/modules/esm/loader:647:26
            at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)
        Emitted 'error' event on Server instance at:
            at emitErrorNT (node:net:2416:8)
            at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
          code: 'EADDRINUSE',
          errno: -98,
          syscall: 'listen',
          address: '::',
          port: 3000
        }

        Node.js v24.21.0
        [exit 1]
        `,
        {
          caption:
            'Dijalankan dari folder `kedai-buku-1.5.1` saat 1.4.2 masih berjalan. Baris `[exit 1]` ditambahkan skrip penangkap.',
        },
      ),
      p(
        '`EADDRINUSE` berarti alamat sudah dipakai proses lain. Yang lebih berbahaya adalah kalau pesan ini terlewat. Server 1.5.1 tidak pernah berjalan, server 1.4.2 tetap menjawab di port 3000, dan suite yang dijalankan sesudahnya menguji versi yang salah. Tip di sub-bab 1.6 berlaku di sini, periksa versi dengan `curl -s http://localhost:3000/api/versi` sebelum menjalankan suite.',
      ),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Error: listen EADDRINUSE: address already in use :::3000`',
            'Versi sebelumnya masih berjalan',
            'Hentikan dulu dengan menekan tombol Ctrl dan C di terminalnya',
          ],
          [
            'Test umur 17 masih merah setelah mengganti ke 1.5.1',
            'Server yang menjawab masih 1.4.2',
            'Periksa `/api/versi` dan pastikan 1.5.1 benar-benar berjalan',
          ],
          [
            'Test beranda merah di 1.5.1',
            'Baris terakhirnya masih berisi versi persis dari percobaan sub-bab 2.7',
            'Kembalikan ke regular expression',
          ],
          [
            "`TS1484: 'Page' is a type and must be imported using a type-only import`",
            '`Page` diimpor tanpa kata `type`',
            'Tulis `type Page` di dalam kurung kurawal impor',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Lupa `await` di depan `daftarkan(...)`',
            'Langkah-langkahnya sudah memakai `await` di dalam fungsi',
            'Test lanjut ke assertion sebelum formulir selesai diisi',
          ],
          [
            'Menaruh assertion di dalam fungsi bantu',
            'Fungsinya jadi lebih lengkap',
            'Fungsi tidak bisa dipakai untuk test yang mengharapkan hasil lain, seperti umur 16 yang harus ditolak',
          ],
          [
            'Mengganti expected umur 17 menjadi pesan penolakan supaya hijau',
            'Suite jadi hijau di 1.4.2',
            'Bug dibakukan, seperti studi kasus sub-bab 2.1',
          ],
          [
            'Hanya menjalankan test umur 17',
            'Itu test yang menarik',
            'Tanpa test umur 20, tidak terbukti bahwa formulirnya bekerja untuk umur biasa',
          ],
          [
            'Menyimpulkan bug di halaman karena test UI yang gagal',
            'Test-nya lewat browser',
            'Trace menunjukkan servernya yang menolak, dan laporan bug harus menyebut itu',
          ],
        ],
      ),
      p(
        'Kesalahan kedua adalah soal pembagian tugas. Fungsi bantu mengerjakan langkah, test memeriksa hasil. Dengan pembagian itu, `daftarkan` bisa dipakai untuk umur berapa pun, termasuk umur yang seharusnya ditolak, dan test yang memakainya tetap terbaca seperti test case QA Basic, yaitu langkah lalu expected result. Bab 3 mengembangkan pembagian ini menjadi fixture dan Page Object.',
      ),
      callout(
        'tip',
        'Dua bukti untuk satu bug',
        'Untuk laporan bug B1, lampirkan keluaran test API dari sub-bab 1.6 dan file `trace.zip` dari praktik ini. Developer server bisa mereproduksi dengan test API dalam hitungan milidetik, dan siapa pun bisa melihat apa yang dialami pengguna di trace.',
      ),
      references(
        {
          label: 'Writing tests',
          href: 'https://playwright.dev/docs/writing-tests',
          source: 'Playwright',
          note: 'Aksi fill dan click, serta struktur test.',
        },
        {
          label: 'Trace viewer',
          href: 'https://playwright.dev/docs/trace-viewer',
          source: 'Playwright',
          note: 'Tab Network beserta Payload dan Response.',
        },
        {
          label: 'Page',
          href: 'https://playwright.dev/docs/api/class-page',
          source: 'Playwright',
          note: 'Tipe Page yang dipakai parameter fungsi bantu.',
        },
      ),
    ],
  ),
];
