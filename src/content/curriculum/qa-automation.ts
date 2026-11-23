import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsAndalDanCi } from './qa-automation/andal-dan-ci/lessons';
import { lessons as lessonsBekalKode } from './qa-automation/bekal-kode/lessons';
import { lessons as lessonsCypress } from './qa-automation/cypress/lessons';
import { lessons as lessonsPlaywrightPertama } from './qa-automation/playwright-pertama/lessons';
import { lessons as lessonsUjiApi } from './qa-automation/uji-api/lessons';
import { lessons as lessonsUjiUiKedaiBuku } from './qa-automation/uji-ui-kedai-buku/lessons';

/**
 * QA Automation — the second category of the QA Engineer track.
 *
 * The reader who finished QA Basic learns to turn the bugs found by hand into tests that run again
 * on every change, against the same app, Kedai Buku. Playwright 1.64.0 is the main tool, with one
 * chapter of Cypress 16.1.1 for comparison, and every test is written in TypeScript 6.0.3. The
 * approved outline and the spike that proved both tools against Kedai Buku 1.4.2 and 1.5.1 are in
 * plans/kategori-qa-automation/.
 *
 * Kedai Buku itself is never modified: QA Basic 3.1 and 4.7 depend on its exact behaviour, so tests
 * use role and label locators instead of adding test ids.
 */

const bekalKode = defineChapter({
  slug: 'bekal-kode',
  number: 1,
  title: 'Bekal Kode untuk Test',
  summary:
    'Kode secukupnya untuk menulis test otomatis, dari npm dan JavaScript sampai async, TypeScript, dan membaca stack trace, diakhiri suite test API pertama yang menangkap bug umur 17.',
  objectives: [
    'Menyiapkan folder test dengan npm, memasang versi yang tepat, dan membaca exit code npm script',
    'Membaca dan mengubah data test dalam bentuk object dan array, serta mengenali perbandingan yang diam-diam salah',
    'Menunggu setiap Promise dengan await supaya test tidak lulus sebelum pemeriksaannya berjalan',
    'Memakai TypeScript sebagai pemeriksa lewat npm script dan memahami bahwa tipe tidak memeriksa jawaban server',
    'Membaca stack trace dan diff assertion dari atas sampai menemukan baris milik sendiri',
    'Menulis suite test API yang gagal di Kedai Buku 1.4.2 dan lulus di 1.5.1 tanpa diubah',
  ],
  prerequisites: [{ category: 'qa-basic', chapter: 'bug-dan-proses-qa' }],
  stackVersions: ['Node.js 24', 'npm 11', 'TypeScript 6.0', '@types/node 26.6'],
  // 2026-10-14: bab baru, bab pertama QA Automation (plans/kategori-qa-automation/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (container node:24-alpine, Node 24.21.0,
  // npm 11.19.0, TypeScript 6.0.3, @types/node 26.6.5):
  //   - semua contoh dijalankan di SATU folder uji-kedai dalam keadaan kumulatif, seperti folder
  //     pembaca, karena file dari sub-bab awal mengubah hasil sub-bab akhir. Dua temuan karenanya:
  //     data-buku.js dari 1.2 membuat impor ./data-buku.js di 1.4 tidak gagal, sehingga contohnya
  //     diganti rupiah.ts, dan npm run cek di 1.6 ikut melaporkan file latihan 1.4 dan 1.5
  //   - Kedai Buku 1.4.2 dan 1.5.1 dijalankan di port 3000. 1.5.1 dibangun dari diff QA Basic dan
  //     dicetak utuh di 1.6, salinannya di plans/kategori-qa-automation/aplikasi-uji/1.5.1/
  //   - 25 contoh kode dicocokkan byte demi byte dengan file yang dijalankan, 45 blok keluaran
  //     dicocokkan dengan transkrip, 29 URL rujukan dan anchor-nya diverifikasi
  //
  // HASIL YANG SENGAJA DILAPORKAN KARENA MELAWAN DUGAAN AWAL:
  //   - node --test tanpa pola memberi kegagalan berbeda antar putaran, karena dua file latihan
  //     1.3 mendaftarkan email yang sama secara bersamaan. Empat putaran dijalankan, dua hasil
  //     yang berbeda ditampilkan di 1.6.
  //   - node --test tests/ di Node 24 gagal dengan Cannot find module, bukan menjalankan isi
  //     folder. Polanya harus ditulis sebagai glob.
  reviewedAt: '2026-10-14',
  lessons: lessonsBekalKode,
  quiz: [
    q(
      'qaa1-q1',
      'Rekan setim menjalankan `npx tsc --version` di folder project yang belum menjalankan `npm ci`, dan npx memasang paket bernama `tsc` versi 2.0.4. Apa langkah yang benar?',
      [
        'Memakai versi itu saja, karena perintahnya berhasil',
        'Menjalankan `npm ci` lebih dulu supaya npx memakai TypeScript yang tercatat di `package-lock.json`',
        'Memasang TypeScript secara global dengan versi terbaru',
        'Menghapus `package-lock.json` lalu menjalankan `npm install`',
      ],
      1,
      'npx mencari perintah di `node_modules` folder itu lebih dulu. Kalau tidak ada, ia mengunduh paket yang namanya sama dengan perintahnya, dan paket bernama `tsc` bukan TypeScript. `npm ci` memasang versi persis yang tercatat sehingga semua orang di tim dan server CI memakai alat yang sama.',
    ),
    q(
      'qaa1-q2',
      'Sebuah test memanggil `fetch` tanpa `await`, lalu memeriksa status jawabannya di dalam `.then`. Laporan menunjukkan test itu bertanda ✔ terhadap Kedai Buku 1.4.2 yang masih punya bug umur 17. Apa yang terjadi?',
      [
        'Bug umur 17 sudah diperbaiki di 1.4.2',
        'Test selesai sebelum jawaban server datang, sehingga pemeriksaannya berjalan sesudah test dinyatakan lulus',
        'node:test tidak bisa menguji API',
        'Status 422 dianggap lulus oleh `assert.equal`',
      ],
      1,
      'Tanpa `await`, function test selesai seketika dan node:test mencatatnya lulus. Pemeriksaan di dalam `.then` baru berjalan sesudahnya, saat hasilnya sudah tercetak. Test yang tidak menunggu tidak memeriksa apa pun, jadi setiap Promise di test harus ditunggu.',
    ),
    q(
      'qaa1-q3',
      '`npm run cek` bersih tanpa kesalahan, tetapi test yang membaca `GET /api/buku` gagal karena `harga` dikirim server sebagai teks. Kenapa `tsc` tidak menangkapnya?',
      [
        'Karena `tsc` hanya memeriksa file JavaScript',
        'Karena tipe adalah janji yang ditulis sendiri, dan jawaban server baru ada saat program berjalan, ketika tipe sudah dibuang',
        'Karena `"types": ["node"]` belum ditambahkan',
        'Karena `tsc` versi 6 tidak memeriksa angka',
      ],
      1,
      '`tsc` memeriksa kode sebelum dijalankan dan percaya pada tipe yang kamu tulis untuk hasil `res.json()`. Isi jawaban server baru diketahui saat berjalan, jadi memeriksanya adalah tugas assertion di dalam test, bukan tugas `tsc`.',
    ),
    q(
      'qaa1-q4',
      'Suite yang mendaftarkan `rina@contoh.id` lulus di putaran pertama dan gagal dengan `409 !== 201` di putaran kedua, tanpa perubahan apa pun pada aplikasi maupun test. Apa perbaikan yang paling tepat?',
      [
        'Mengubah expected status menjadi 409',
        'Melaporkannya sebagai bug di Kedai Buku',
        'Membuat email unik di setiap putaran, misalnya dengan memuat `Date.now()`',
        'Menjalankan test hanya sekali sehari',
      ],
      2,
      'Server menolak email ganda sesuai requirement, jadi tidak ada bug di aplikasi. Test-nya yang bergantung pada data sisa putaran sebelumnya. Data yang unik di setiap putaran membuat hasil test tidak bergantung pada apa yang sudah ada di database.',
    ),
  ],
  practice: {
    id: 'qa-automation/bekal-kode',
    title: 'Praktik bab ini',
    items: [
      'Buat folder test baru dari nol dengan `npm init -y`, pasang TypeScript dengan `--save-exact`, dan pastikan `npm test` keluar dengan exit code 0',
      'Ubah satu test di suite-mu supaya gagal dengan sengaja, lalu baca stack trace-nya sampai menemukan baris milikmu',
      'Hapus satu `await` dari suite-mu, jalankan terhadap Kedai Buku 1.4.2, lalu catat apa yang berubah di laporan',
      'Tambahkan satu test API untuk bug lain dari QA Basic, dan buktikan ia merah di 1.4.2 dan hijau di 1.5.1',
      'Jalankan `npm run cek` dan `npm test` berurutan, dan pastikan keduanya hijau sebelum menganggap pekerjaanmu selesai',
    ],
  },
});

const playwrightPertama = defineChapter({
  slug: 'playwright-pertama',
  number: 2,
  title: 'Test Otomatis Pertama dengan Playwright',
  summary:
    'Memilih apa yang layak diotomasi, memasang Playwright, lalu menulis test browser pertama dengan locator berbasis peran, assertion yang menunggu, laporan HTML, dan trace, sampai bug umur 17 tertangkap lewat browser.',
  objectives: [
    'Memilih test yang layak diotomasi dan lapisan tempat menulisnya, dengan expected result dari requirement',
    'Memasang Playwright dan browser-nya, lalu menulis konfigurasi yang memisahkan test Playwright dari test node:test',
    'Menulis dan menjalankan test Playwright, lalu membaca keluarannya saat lulus dan saat gagal',
    'Menunjuk elemen dengan locator berbasis peran dan label, serta mempersempitnya saat nama yang sama muncul dua kali',
    'Memakai web-first assertion yang menunggu, dan mengenali akibat await yang hilang',
    'Menjalankan sebagian suite, mengulang yang gagal, dan membuka laporan HTML',
    'Membaca trace kegagalan untuk membedakan bug di halaman dari bug di server',
  ],
  prerequisites: [{ category: 'qa-automation', chapter: 'bekal-kode' }],
  stackVersions: ['Playwright 1.64', 'Chrome for Testing 156', 'Node.js 24', 'TypeScript 6.0'],
  // 2026-10-14: bab baru (plans/kategori-qa-automation/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (container node:24-bookworm sebagai pengguna biasa
  // dengan library dari install-deps, Node 24.21.0, npm 11.19.0, Playwright 1.64.0, Chrome for
  // Testing 156.0.8078.4):
  //   - semua test dijalankan di folder uji-kedai yang sama dengan bab 1, dalam keadaan folder dan
  //     konfigurasi milik pembaca di sub-bab itu, terhadap Kedai Buku 1.4.2 dan 1.5.1
  //   - isi laporan HTML dan Trace Viewer di 2.6 sampai 2.8 dibaca dari halaman yang disajikan,
  //     termasuk Payload dan Response permintaan daftar, bukan dari ingatan
  //   - 12 contoh kode identik dengan file yang dijalankan, 38 blok keluaran cocok dengan
  //     transkrip, 22 URL rujukan hidup
  //
  // HASIL YANG SENGAJA DILAPORKAN KARENA MELAWAN DUGAAN AWAL:
  //   - tanpa testMatch, Playwright memuat tests/api.test.ts dan node:test ikut berjalan setengah
  //     jalan, sehingga keluarannya berubah antar putaran
  //   - footer versi ternyata sudah terisi saat goto selesai di lima putaran, jadi materi tidak
  //     mengklaim footer kosong saat dimuat. Contoh auto-wait memakai pesan pendaftaran, yang
  //     terbukti kosong sepuluh dari sepuluh kali bila dibaca tanpa menunggu
  //   - toBeVisible pada paragraf pesan lulus sebelum ada pesan, karena paragrafnya punya tinggi
  //     minimum
  //   - expect dan aksi terakhir tanpa await gagal dengan "Test ended", tetapi click tanpa await
  //     di tengah test lulus. Materi menyebut keduanya
  //   - show-trace tanpa layar gagal dengan "Protocol error (Browser.getVersion)", bukan pesan
  //     XServer seperti --headed
  reviewedAt: '2026-10-14',
  lessons: lessonsPlaywrightPertama,
  quiz: [
    q(
      'qaa2-q1',
      "Test berhenti dengan `strict mode violation: getByLabel('Email') resolved to 2 elements`. Perbaikan mana yang paling tepat?",
      [
        'Menambahkan `.first()` supaya Playwright memilih kolom pertama',
        'Mencari kolom Email di dalam kotak yang berjudul formulir yang dimaksud',
        'Menaikkan timeout test',
        'Meminta developer menghapus salah satu formulir',
      ],
      1,
      'Kedua kolom sah, hanya ada di dua formulir. Mempersempit ke container yang dilihat pengguna, misalnya `section` berjudul Daftar akun, membuat locator menunjuk tepat satu kolom karena alasan yang jelas. `.first()` hanya membungkam error dan membuat test bergantung pada urutan formulir.',
    ),
    q(
      'qaa2-q2',
      'Sebuah test mengklik Daftar, lalu menulis `const teks = await pesan.textContent()` dan `expect(teks).toBe(...)`. Test itu selalu gagal dengan `Received: ""`. Kenapa?',
      [
        'Server Kedai Buku tidak mengirim pesan',
        'Teks dibaca sekali sebelum jawaban server datang, dan assertion biasa tidak mengulang pemeriksaan',
        'Locator-nya menunjuk elemen yang salah',
        'textContent tidak bisa membaca paragraf',
      ],
      1,
      'Pesan baru ditulis halaman setelah jawaban `/api/daftar` datang. `textContent()` membaca saat itu juga, dan `toBe` membandingkan nilai yang sudah jadi tanpa menunggu. `await expect(pesan).toHaveText(...)` mengulang pembacaan sampai pesannya muncul.',
    ),
    q(
      'qaa2-q3',
      "Konfigurasi memakai `trace: 'on-first-retry'`. Sebuah test gagal di komputer sendiri, tetapi tidak ada `trace.zip`. Apa sebabnya?",
      [
        'Trace hanya bisa direkam di server CI',
        'Browser yang dipakai tidak mendukung trace',
        'Trace hanya direkam saat test diulang, dan jumlah retry bawaannya nol',
        'Test yang gagal tidak pernah direkam',
      ],
      2,
      '`on-first-retry` merekam saat sebuah test diulang setelah gagal. Tanpa retry, test tidak pernah diulang, sehingga tidak ada yang terekam. `retain-on-failure` merekam setiap test dan menyimpan rekaman yang gagal, cocok untuk komputer sendiri.',
    ),
    q(
      'qaa2-q4',
      'Test UI umur 17 gagal di Kedai Buku 1.4.2. Di trace, tab Network menunjukkan Payload berisi `"umur": 17` dan Response berisi status 422 dengan pesan "umur harus 17 sampai 100 tahun". Kesimpulan mana yang tepat?',
      [
        'Formulir mengirim umur yang salah, jadi bug-nya ada di halaman',
        'Test-nya keliru karena seharusnya mengharapkan penolakan',
        'Formulir mengirim umur dengan benar dan server yang menolaknya, jadi bug-nya ada di server',
        'Browser mengubah angka sebelum dikirim',
      ],
      2,
      'Payload membuktikan halaman mengirim 17 sebagai angka, sesuai input pengguna. Response membuktikan penolakan datang dari server, padahal requirement R1.3 mengizinkan umur 17. Laporan bug ditujukan ke bagian server, dengan trace sebagai bukti.',
    ),
  ],
  practice: {
    id: 'qa-automation/playwright-pertama',
    title: 'Praktik bab ini',
    items: [
      'Tulis test untuk satu requirement Kedai Buku lain yang bisa diperiksa dari beranda, dengan expected result dari requirement',
      'Cetak ARIA snapshot beranda, lalu tulis locator berbasis peran untuk tiga elemen yang belum dipakai test mana pun',
      'Buat satu test gagal dengan sengaja, lalu temukan sebabnya hanya dari laporan HTML dan trace',
      'Hapus satu await dari test yang lulus, jalankan, lalu catat apakah Playwright menangkapnya',
      'Jalankan seluruh suite terhadap Kedai Buku 1.4.2 dan 1.5.1, lalu tuliskan test mana yang berubah hasilnya dan kenapa',
    ],
  },
});

const ujiUiKedaiBuku = defineChapter({
  slug: 'uji-ui-kedai-buku',
  number: 3,
  title: 'Menguji UI Kedai Buku',
  summary:
    'Menguji seluruh halaman Kedai Buku lewat browser, dari masuk, validasi formulir, katalog, sampai pesanan, sambil merapikan suite dengan setup project, Page Object, fixture, dan pembersihan data.',
  objectives: [
    'Menyimpan test untuk bug yang ditunda dengan test.fail beserta nomor bug-nya',
    'Membedakan validasi bawaan browser dari validasi server dan menguji keduanya dengan assertion yang tepat',
    'Menguji perilaku halaman yang tidak diatur requirement tanpa mengarang harapannya',
    'Menguji alur pemesanan dan menyelidiki bug yang ditandai test.fail lewat trace',
    'Masuk sekali lewat setup project, termasuk untuk aplikasi yang menyimpan login di session storage',
    'Memindahkan langkah ke Page Object dan persiapan ke fixture buatan sendiri',
    'Membuat suite yang bisa diulang dengan membereskan data di teardown fixture',
    'Mengubah decision table menjadi test yang merah di 1.4.2 dan hijau di 1.5.1',
  ],
  prerequisites: [{ category: 'qa-automation', chapter: 'playwright-pertama' }],
  stackVersions: ['Playwright 1.64', 'Chrome for Testing 156', 'Node.js 24', 'TypeScript 6.0'],
  // 2026-10-14: bab baru (plans/kategori-qa-automation/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (lingkungan sama dengan bab 2, Kedai Buku 1.4.2 dan
  // 1.5.1 dijalankan ulang dengan --ulang sebelum setiap tangkapan yang memesan buku):
  //   - suite akhir bab ini, 23 test ditambah satu setup project: 1.4.2 tepat lima gagal (B1, B6,
  //     B14, B15, B16) dan lima kegagalan yang diharapkan (B2, B3, B4, B11, B13), 1.5.1 lulus
  //     semua, --repeat-each=2 lulus 47 dari 47 tanpa menjalankan ulang Kedai Buku
  //   - stok dibaca lewat /api/buku sebelum dan sesudah teardown, termasuk setelah empat test
  //     potongan gagal di 1.4.2, dan selalu kembali ke data awal
  //   - TypeError B11 di baris 144 dibaca dari tab Console Trace Viewer
  //   - 12 contoh kode identik dengan file yang dijalankan, 33 blok keluaran cocok dengan
  //     transkrip, 21 URL rujukan dan anchor-nya hidup
  //
  // HASIL YANG SENGAJA DILAPORKAN KARENA MELAWAN DUGAAN AWAL:
  //   - storageState Kedai Buku kosong, {"cookies":[],"origins":[]}, karena token disimpan di
  //     sessionStorage. Rancangan "login lewat storageState" diganti setup project yang menulis
  //     token ditambah addInitScript, sesuai dokumentasi Playwright
  //   - retain-on-failure tidak menyimpan trace untuk kegagalan yang diharapkan
  //   - test.fail tidak menyerap timeout, sehingga test B11 merah saat stok Atlas habis
  //   - B13 hanya muncul setelah keranjang berisi, lebar 375 menjadi 673
  //   - assertion negatif untuk B3 lulus dalam 225 milidetik di versi yang punya bug
  //   - impor ./kedai tanpa akhiran lulus di Playwright tetapi ditolak tsc, dan parameter property
  //     ditolak erasableSyntaxOnly. Keduanya kesalahan penulis saat menyiapkan bab ini
  reviewedAt: '2026-10-14',
  lessons: lessonsUjiUiKedaiBuku,
  quiz: [
    q(
      'qaa3-q1',
      'Setup project menyimpan `storageState` setelah masuk ke Kedai Buku, tetapi isinya `{"cookies":[],"origins":[]}` dan test berikutnya diminta masuk lagi. Apa sebabnya?',
      [
        'Setup project berjalan setelah test lain',
        'Kedai Buku menyimpan token di session storage, yang tidak ikut disimpan storageState',
        'storageState hanya bekerja di Firefox',
        'Token Kedai Buku kedaluwarsa dalam satu detik',
      ],
      1,
      'storageState menyimpan cookie, local storage, dan IndexedDB. Kedai Buku menulis token dengan `sessionStorage.setItem`, sehingga tidak ada yang tersimpan. Token disimpan sendiri ke file lalu dipasang dengan `addInitScript` sebelum halaman dibuka.',
    ),
    q(
      'qaa3-q2',
      "Test B4 ditandai `test.fail(true, 'B4, belum diperbaiki sampai 1.5.1')`. Di laporan ia bertanda ✘, tetapi ringkasannya menyebut semua test lulus. Apa artinya?",
      [
        'Reporter-nya rusak',
        'Test itu gagal seperti yang diharapkan, jadi bug B4 masih ada dan suite tetap hijau',
        'Bug B4 sudah diperbaiki',
        'Test itu tidak dijalankan',
      ],
      1,
      'Simbol menunjukkan hasil sebenarnya, ringkasan menghitung berdasarkan harapan. Kalau suatu hari test itu lulus, Playwright melaporkan "Expected to fail, but passed", tanda bug-nya perlu diperiksa dan anotasinya dicabut.',
    ),
    q(
      'qaa3-q3',
      'Test untuk password 80 karakter ditulis `await expect(pesan).not.toHaveText(/berhasil dibuat/)` dan lulus di Kedai Buku 1.4.2, yang menerima password itu. Kenapa?',
      [
        'Kedai Buku 1.4.2 menolak password panjang',
        'Assertion negatif lulus seketika saat paragraf pesan masih kosong, sebelum server menjawab',
        'Regular expression-nya salah',
        'Password 80 karakter tidak bisa diisi Playwright',
      ],
      1,
      'Teks kosong memang tidak memuat "berhasil dibuat", jadi assertion lulus sebelum pesan sukses sempat muncul. Tunggu jawaban server dengan assertion positif lebih dulu, misalnya `toContainText(\'Data tidak valid\')`.',
    ),
    q(
      'qaa3-q4',
      'Suite pesanan lulus di putaran pertama. Di putaran kedua, tanpa menjalankan ulang Kedai Buku, beberapa test habis waktu 30 detik menunggu tombol Tambah Atlas Nusantara. Apa perbaikan yang paling tepat?',
      [
        'Menaikkan timeout test menjadi 60 detik',
        'Mematikan worker paralel',
        'Membatalkan pesanan yang dibuat setiap test di teardown fixture, supaya stok kembali',
        'Menghapus test yang memesan Atlas',
      ],
      2,
      'Putaran pertama menghabiskan stok Atlas yang hanya dua, sehingga tombol Tambah-nya hilang. Teardown yang membatalkan pesanan mengembalikan stok setelah setiap test, termasuk test yang gagal, sehingga suite bisa diulang tanpa menjalankan ulang aplikasi.',
    ),
  ],
  practice: {
    id: 'qa-automation/uji-ui-kedai-buku',
    title: 'Praktik bab ini',
    items: [
      'Tulis test untuk satu bug yang ditunda di laporan penutup QA Basic, lalu tandai dengan test.fail beserta nomornya',
      'Tambahkan satu method ke Page Object KedaiBuku untuk aksi pengguna yang belum punya method, lalu pakai di test baru',
      'Jalankan seluruh suite dengan --repeat-each=3 dan periksa stok lewat /api/buku sesudahnya',
      'Tulis test untuk perilaku yang tidak diatur requirement, catat sumber harapannya, dan tulis pertanyaan untuk pemilik toko',
      'Susun matriks bug untuk suite-mu sendiri di Kedai Buku 1.4.2 dan 1.5.1',
    ],
  },
});

const ujiApi = defineChapter({
  slug: 'uji-api',
  number: 4,
  title: 'Test API dan Gabungan',
  summary:
    'Menguji lapisan di bawah halaman, dari fixture request, otorisasi, dan bentuk respons, sampai data yang disiapkan lewat API, mock jaringan, dan regression suite yang dijalankan di tiga versi Kedai Buku.',
  objectives: [
    'Menulis test API dengan fixture request dan memeriksa isi jawaban, bukan hanya statusnya',
    'Menguji otorisasi dari tiga sisi, tanpa login, pemilik, dan orang lain',
    'Memeriksa bentuk respons saat test berjalan dengan toEqual, toMatchObject, dan expect.any',
    'Menyiapkan prasyarat test UI lewat API dan membereskannya di teardown',
    'Mencegat permintaan halaman dengan page.route untuk keadaan yang sulit dibuat di server',
    'Menulis regression suite berbasis data dengan tag dan membaca polanya di beberapa versi',
    'Menyusun matriks bug yang menggabungkan test UI dan API, termasuk bagian yang tidak diuji',
  ],
  prerequisites: [{ category: 'qa-automation', chapter: 'uji-ui-kedai-buku' }],
  stackVersions: ['Playwright 1.64', 'Node.js 24', 'TypeScript 6.0'],
  // 2026-10-14: bab baru (plans/kategori-qa-automation/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (lingkungan sama dengan bab 2 dan 3, Kedai Buku
  // dijalankan dari /home/kamu/<folder> supaya stack trace server memakai path pembaca):
  //   - suite penuh UI dan API: 1.4.2 tepat 13 gagal, semuanya bug yang diperbaiki di 1.5.0,
  //     1.5.1 lulus 51 dari 51 termasuk 8 kegagalan yang diharapkan
  //   - regression suite di 1.4.2, 1.5.0 buatan pembaca, dan 1.5.1 memberi pola yang sama dengan
  //     QA Basic sub-bab 4.5. 1.5.0 buatan pembaca identik dengan 1.5.0 dari diff QA Basic
  //   - isi trace test API dan Console trace mock dibaca dari Trace Viewer
  //   - 12 contoh kode identik dengan file yang dijalankan, 30 blok keluaran cocok dengan
  //     transkrip, 19 URL rujukan diverifikasi. gnu.org menjawab 403 untuk User-Agent pendek skrip
  //     verifikasi tetapi 200 untuk curl biasa, dan isi halamannya diperiksa
  //
  // HASIL YANG SENGAJA DILAPORKAN KARENA MELAWAN DUGAAN AWAL:
  //   - string yang bukan JSON sah dengan header application/json diubah Playwright menjadi
  //     string JSON, sehingga test B10 lulus palsu. Test akhirnya mengirim Buffer
  //   - mock 500 untuk /api/buku menemukan hal di luar daftar QA Basic, TypeError di baris 121
  //     dan footer versi tidak pernah terisi
  //   - dua salinan test Stok habis di dua worker saling bentrok dengan 409, ditirukan untuk
  //     environment bersama
  //   - test B8 di 1.5.1 meninggalkan satu pesanan dikirim per putaran, stok Cerpen turun satu
  //   - JSON.stringify di data tetap bekerja, berlawanan dengan dugaan awal penulis
  reviewedAt: '2026-10-14',
  lessons: lessonsUjiApi,
  quiz: [
    q(
      'qaa4-q1',
      'Test API memesan Dasar Pengujian dan Cerpen Senja dengan HEMAT10, lalu hanya memeriksa `expect(res.status()).toBe(201)`. Test itu lulus di Kedai Buku 1.4.2. Apa masalahnya?',
      [
        'Tidak ada masalah, pesanan memang dibuat',
        'Status 201 tidak membuktikan rincian uangnya benar, dan di 1.4.2 ongkirnya salah karena bug B14',
        'Seharusnya status 200',
        'Test API tidak bisa memakai kode diskon',
      ],
      1,
      'Status hanya membuktikan server membuat sesuatu. Ongkir pesanan itu di 1.4.2 Rp0, padahal R3.4 versi 1.3 meminta Rp15.000. Test yang berguna memeriksa isi jawaban dengan angka yang dihitung dari requirement.',
    ),
    q(
      'qaa4-q2',
      'Ayu meminta `GET /api/pesanan/1`, pesanan milik Budi. Di Kedai Buku 1.5.1 jawabannya 404 "Pesanan tidak ditemukan", bukan 403. Kenapa itu masuk akal?',
      [
        'Karena pesanan nomor 1 sudah dihapus',
        'Supaya penyerang tidak bisa membedakan pesanan yang ada dan yang tidak ada',
        'Karena Kedai Buku tidak mengenal status 403',
        'Karena token Ayu kedaluwarsa',
      ],
      1,
      'Dengan 404 untuk pesanan milik orang lain maupun pesanan yang memang tidak ada, nomor pesanan tidak bisa ditebak keberadaannya. Test otorisasi mengikuti keputusan desain itu, dan yang terpenting adalah penolakannya terjadi di server.',
    ),
    q(
      'qaa4-q3',
      "Test mock memasang `page.route('**/api/buku/', ...)` untuk menjawab katalog kosong, tetapi halaman tetap menampilkan lima buku. Apa sebabnya?",
      [
        'page.route hanya bekerja di Firefox',
        'Route dipasang setelah halaman selesai dimuat',
        'Pola dengan garis miring di akhir tidak cocok dengan alamat /api/buku yang diminta halaman',
        'Server mengabaikan mock',
      ],
      2,
      'Permintaan yang tidak cocok dengan pola diteruskan ke server sungguhan tanpa peringatan. Bandingkan pola dengan alamat di tab Network trace. Route juga harus dipasang sebelum page.goto.',
    ),
    q(
      'qaa4-q4',
      'Regression suite yang sama lulus di 1.4.2 untuk R-02, gagal di 1.5.0, dan lulus lagi di 1.5.1. Test K-04 gagal di 1.4.2 lalu lulus di 1.5.0 dan 1.5.1. Apa arti kedua pola itu?',
      [
        'Keduanya tanda suite-nya tidak stabil',
        'R-02 menunjukkan regression di 1.5.0 yang diperbaiki di 1.5.1, K-04 adalah confirmation test untuk bug yang diperbaiki di 1.5.0',
        'R-02 adalah test yang salah',
        'K-04 menunjukkan regression',
      ],
      1,
      'Regression berarti bagian yang tadinya bekerja menjadi rusak setelah perubahan. Confirmation test gagal selama bug-nya ada, lalu lulus setelah diperbaiki. Menjalankan suite yang sama di beberapa versi memperlihatkan keduanya sekaligus.',
    ),
  ],
  practice: {
    id: 'qa-automation/uji-api',
    title: 'Praktik bab ini',
    items: [
      'Tulis test API untuk satu requirement status pesanan yang belum diuji, misalnya perpindahan dari selesai ke dibatalkan',
      'Tambahkan satu kasus ke regression suite dari QA Basic dan jalankan di tiga versi',
      'Buat satu test mock untuk keadaan yang tidak bisa dibuat di server, catat sumber harapannya',
      'Ubah satu test UI yang menyiapkan data lewat halaman menjadi test gabungan yang menyiapkannya lewat API',
      'Perbarui matriks bug dengan test yang kamu tambahkan sendiri',
    ],
  },
});

const andalDanCi = defineChapter({
  slug: 'andal-dan-ci',
  number: 5,
  title: 'Test yang Andal dan CI',
  summary:
    'Membuat suite yang bisa dipercaya dan menjalankannya otomatis, dari flaky test, retry, dan isolasi data, sampai visual comparison, GitHub Actions, dan laporan yang terbaca tim.',
  objectives: [
    'Membuktikan flaky test dengan --repeat-each dan menelusuri penyebabnya ke data bersama',
    'Mengatur retry dan trace hanya di CI, lalu membaca status flaky tanpa menyembunyikannya',
    'Memakai satu worker dan webServer supaya setiap putaran CI mendapat aplikasi dan data yang baru',
    'Menulis test visual dan membuat baseline di lingkungan yang sama dengan CI',
    'Menulis workflow GitHub Actions di image resmi Playwright dan memeriksanya dengan actionlint',
    'Memilih reporter untuk CI, annotation, JUnit, dan laporan HTML dari artifact',
    'Membuktikan bahwa CI menahan regresi di cabang sebelum digabung',
  ],
  prerequisites: [{ category: 'qa-automation', chapter: 'uji-api' }],
  stackVersions: ['Playwright 1.64', 'Node.js 24', 'TypeScript 6.0', 'GitHub Actions'],
  // 2026-10-14: bab baru (plans/kategori-qa-automation/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (lingkungan sama dengan bab 2 sampai 4, ditambah
  // image resmi mcr.microsoft.com/playwright:v1.64.0-noble yang dipakai workflow sebagai container):
  //   - flaky test stok terhadap data-api.spec.ts, tiga putaran berturut-turut 4, 3, dan 4 gagal
  //   - isi trace.zip percobaan pertama yang gagal, stok Atlas 0 di jawaban /api/buku
  //   - suite dengan webServer dan satu worker, 66 dari 66 lulus dengan --repeat-each=5 di mode CI
  //   - baseline dari mesin pembaca dibandingkan di image Ubuntu 24.04, lalu dibuat ulang di image
  //   - actionlint 1.7.12 pada workflow benar, salah kunci, dan salah input di checkout v7 dan v4
  //   - job workflow diulang di image sebagai uid 1001 dari salinan bersih dengan CI=true, main
  //     52 lulus dan cabang Kedai Buku 1.5.0 gagal 2 di R-02. Workflow TIDAK dijalankan di server
  //     GitHub, dan materi menyebutnya terang-terangan
  //   - 12 contoh kode identik dengan file yang dijalankan, 46 blok keluaran cocok dengan
  //     transkrip, 27 URL rujukan diverifikasi
  //
  // HASIL YANG SENGAJA DILAPORKAN KARENA MELAWAN DUGAAN AWAL:
  //   - baseline dari mesin pembaca gagal di image CI, 188 lawan 194 piksel karena font
  //     system-ui berbeda. Rancangan awal memakai runner biasa, lalu diganti container job dan
  //     ignoreSnapshots di luar CI, sesuai anjuran dokumentasi Playwright
  //   - actionlint diam untuk salah ketik input di checkout v7 tetapi menangkapnya di v4
  //   - webServer tanpa cwd mereproduksi B17 dan meninggalkan kedai.db di akar folder, yang lolos
  //     dari pola .gitignore yang terlalu sempit
  //   - satu test.only menyusutkan suite menjadi satu test tanpa peringatan sampai forbidOnly aktif
  reviewedAt: '2026-10-14',
  lessons: lessonsAndalDanCi,
  quiz: [
    q(
      'qaa5-q1',
      'Test yang memeriksa stok awal Atlas Nusantara lulus lima kali saat dijalankan sendirian, tetapi gagal dengan `Received: 0` saat dijalankan bersama test lain. Apa langkah pertama yang paling tepat?',
      [
        'Menambah retry sampai test itu hijau',
        'Menandai test itu dengan test.skip',
        'Mengulangnya bersama test lain dengan --repeat-each, lalu mencari test yang mengubah stok yang sama',
        'Menaikkan timeout test',
      ],
      2,
      'Nilai 0 adalah nilai yang masuk akal milik keadaan lain, tanda ada test lain yang sedang memegang stok. --repeat-each mengubah kegagalan acak menjadi pola yang bisa diulang, dan dari situ penyebabnya ditelusuri. Retry dan skip hanya menyembunyikannya.',
    ),
    q(
      'qaa5-q2',
      'Dengan retries 2 di CI, putaran berakhir dengan "2 flaky, 29 passed" dan exit code 0. Apa artinya?',
      [
        'Semua test lulus, tidak ada yang perlu diperiksa',
        'Ada test yang gagal di percobaan pertama, dan penyebabnya belum diketahui',
        'Dua test dilewati',
        'Dua test lambat',
      ],
      1,
      'Flaky berarti ada percobaan yang gagal lalu lulus saat diulang. Secara bawaan itu tidak menggagalkan putaran, karena itu kategori ini mengaktifkan failOnFlakyTests di CI dan memperlakukan setiap flaky test seperti bug.',
    ),
    q(
      'qaa5-q3',
      'Test visual lulus di laptop seorang tester, tetapi gagal di CI dengan "Expected an image 760px by 188px, received 760px by 194px". Apa perbaikan yang tepat?',
      [
        'Menjalankan --update-snapshots di laptop lalu commit',
        'Menaikkan toleransi maxDiffPixels sampai lulus',
        'Membuat baseline di image yang sama dengan yang dipakai CI',
        'Menghapus test visual',
      ],
      2,
      'Baseline hanya berlaku di lingkungan tempat ia dibuat, dan perbedaan font menggeser seluruh tata letak. Membuat baseline di image resmi yang juga dipakai job CI membuat keduanya sama. Toleransi sebesar itu akan meloloskan perubahan tampilan yang sebenarnya.',
    ),
    q(
      'qaa5-q4',
      'Langkah upload laporan di workflow ditulis tanpa `if`. Apa akibatnya saat test gagal?',
      [
        'Laporan tetap diunggah seperti biasa',
        'Step upload dilewati, karena secara bawaan step hanya berjalan kalau step sebelumnya berhasil',
        'Workflow ditolak actionlint',
        'Laporan diunggah dua kali',
      ],
      1,
      'GitHub Actions menerapkan success() sebagai syarat bawaan setiap step. Tanpa if: ${{ !cancelled() }}, laporan hilang tepat saat paling dibutuhkan, yaitu saat test gagal.',
    ),
  ],
  practice: {
    id: 'qa-automation/andal-dan-ci',
    title: 'Praktik bab ini',
    items: [
      'Ulangi suite-mu dengan --repeat-each=5 dan --workers=4, lalu catat setiap test yang hasilnya berubah',
      'Tulis satu test visual untuk bagian halaman lain dengan data yang di-mock, dan buat baseline-nya di image resmi',
      'Periksa workflow-mu dengan actionlint, lalu cocokkan nama setiap input dengan README action-nya',
      'Buat cabang dengan regresi buatanmu sendiri dan pastikan job CI menolaknya',
      'Tulis laporan bug dari satu kegagalan CI, lengkap dengan pesan, trace, dan tautan putaran workflow',
    ],
  },
});

const cypress = defineChapter({
  slug: 'cypress',
  number: 6,
  title: 'Cypress dalam Satu Bab',
  summary:
    'Memasang dan memakai Cypress dengan TypeScript untuk Kedai Buku yang sama, memahami kenapa kode test-nya berjalan di dalam browser, lalu membandingkannya dengan Playwright dari hasil yang dijalankan sendiri.',
  objectives: [
    'Memasang Cypress dengan versi persis, menyetujui install script-nya, dan memilih browser selain Electron',
    'Menjelaskan antrean command Cypress dan kenapa test-nya tidak memakai await',
    'Menulis test Cypress dengan cy.contains, within, alias, dan cy.session',
    'Membedakan should yang diulang dari then yang tidak, serta memakai cy.intercept dan cy.request',
    'Membandingkan Playwright dan Cypress dengan bukti dari rekaman dan dokumentasi resmi',
    'Memindahkan test dari Playwright ke Cypress tanpa mengubah harapannya',
  ],
  prerequisites: [{ category: 'qa-automation', chapter: 'andal-dan-ci' }],
  stackVersions: ['Cypress 16.1', 'Node.js 24', 'TypeScript 6.0', 'Chrome 155'],
  // 2026-10-14: bab baru (plans/kategori-qa-automation/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (lingkungan pembaca node:24-bookworm dengan Node
  // 24.21.0 dan npm 11.19.0, ditambah library Linux dari dokumentasi Cypress dan Google Chrome 155):
  //   - pemasangan bersih Cypress 16.1.1 dengan binary 251 MB, peringatan allowScripts npm 11, dan
  //     npm install-scripts approve
  //   - cypress verify gagal karena libgtk-3 sebelum library dipasang, lalu berhasil
  //   - suite di Kedai Buku 1.4.2 dan 1.5.1: B1, K-04, dan K-07 merah di 1.4.2, semua hijau di
  //     1.5.1, stok utuh setelah putaran yang gagal
  //   - antrean command dan console.log dibuktikan lewat cy.task, await dibuktikan gagal di tsc
  //     dan saat dijalankan
  //   - 20 contoh kode identik dengan file yang dijalankan, 35 blok keluaran cocok dengan
  //     transkrip, 21 URL rujukan diverifikasi
  //
  // HASIL YANG SENGAJA DILAPORKAN KARENA MELAWAN DUGAAN AWAL:
  //   - spike lama berjalan di Node 26 dan npm 12 milik mesin penulis, bukan lingkungan pembaca,
  //     jadi seluruh bab direkam ulang
  //   - Electron bawaan sudah deprecated, jadi bab ini memakai defaultBrowser chrome
  //   - tsconfig anjuran dokumentasi Cypress butuh @types/node
  //   - Cypress menjalankan spec dengan kesalahan tipe dan melaporkannya lulus
  //   - mock 500 menggagalkan test pada TypeError baris 121 yang sama dengan temuan 4.5
  //   - Mocha tidak punya it.fail (TS2339), jadi temuan 4.5 disimpan dengan it.skip
  //   - urutan "buka halaman, lalu pulihkan sesi" meninggalkan halaman kosong
  //   - urutan sub-bab rencana diubah, memasang menjadi 6.1 dan arsitektur 6.2, karena
  //     demonstrasi arsitektur butuh Cypress yang sudah terpasang
  reviewedAt: '2026-10-14',
  lessons: lessonsCypress,
  quiz: [
    q(
      'qaa6-q1',
      'Sebuah test Cypress menyimpan judul halaman ke variabel di dalam `.then`, lalu memakainya di `cy.task` pada baris berikutnya, di luar `.then`. Task mencetak nilai awal variabel, bukan judul halaman. Kenapa?',
      [
        'Judul halaman belum dimuat karena koneksi lambat',
        'Argumen cy.task dirangkai saat command dimasukkan ke antrean, sebelum .then berjalan',
        'cy.task tidak bisa menerima string',
        'Variabel di Cypress selalu dikosongkan oleh test isolation',
      ],
      1,
      'Semua command dimasukkan ke antrean saat fungsi test dibaca, dan argumennya dihitung saat itu juga. Isi .then baru berjalan kemudian. Nilai dari halaman harus dipakai di dalam .then yang sama.',
    ),
    q(
      'qaa6-q2',
      'Footer versi diisi setelah permintaan ke server selesai. Mana yang tetap lulus saat server lambat?',
      [
        "cy.get('#versi').then((versi) => expect(versi.text()).to.match(pola))",
        "cy.get('#versi').invoke('text').should('match', pola)",
        "cy.wait(500) lalu cy.get('#versi').then(...)",
        'Keduanya sama saja selama elemennya ada',
      ],
      1,
      'Query invoke dan assertion should diulang sampai lulus atau 4 detik habis. Callback then dijalankan sekali, tepat saat elemen ditemukan, dan elemen #versi sudah ada sebelum isinya datang. Jeda tetap hanya memindahkan masalahnya ke server yang lebih lambat.',
    ),
    q(
      'qaa6-q3',
      'Test Cypress `cy.request` ke endpoint pesanan tanpa token, lalu memeriksa statusnya 401. Server menjawab 401, tetapi test gagal. Apa perbaikannya?',
      [
        'Tambahkan failOnStatusCode: false',
        'Ubah harapan menjadi 200',
        'Ganti cy.request dengan cy.visit',
        'Tambahkan cy.wait sebelum cy.request',
      ],
      0,
      'Secara bawaan cy.request menggagalkan test untuk status selain 2xx dan 3xx. Kalau status 4xx memang yang diharapkan, matikan dengan failOnStatusCode: false lalu periksa statusnya sendiri.',
    ),
    q(
      'qaa6-q4',
      'Sebuah bug ditunda dan test-nya disimpan. Setelah bug diperbaiki, apa bedanya Playwright dan Cypress?',
      [
        'Keduanya diam saja',
        'Keduanya melaporkan test itu gagal',
        'test.fail di Playwright melaporkan "Expected to fail, but passed", sedangkan it.skip di Cypress tetap pending',
        'it.skip di Cypress otomatis berubah menjadi lulus',
      ],
      2,
      'Mocha di Cypress tidak punya it.fail, jadi bug yang ditunda biasanya ditandai it.skip dan tidak pernah dijalankan. Tim harus mencari test itu sendiri saat bug ditutup, sedangkan Playwright memberi tahu otomatis.',
    ),
  ],
  practice: {
    id: 'qa-automation/cypress',
    title: 'Praktik bab ini',
    items: [
      'Pindahkan test belanja tepat Rp150.000 ke Cypress dan jalankan di Kedai Buku 1.5.0 dan 1.5.1',
      'Pindahkan satu test API dari bab 4 ke cy.request, termasuk test yang mengharapkan status 4xx',
      'Tulis satu test dengan cy.intercept yang memalsukan katalog berisi harga besar, lalu periksa pemisah ribuannya',
      'Cari semua it.skip di suite-mu, pastikan masing-masing punya nomor bug, dan periksa status bug-nya',
      'Tulis satu paragraf rekomendasi tool untuk tim fiktif, dengan bukti dari bab ini',
    ],
  },
});

export const qaAutomation = defineCategory({
  slug: 'qa-automation',
  track: 'qa-engineer',
  order: 2,
  title: 'QA Automation',
  tagline: 'Bug yang ditemukan sekali, ditangkap selamanya',
  description:
    'Lanjutan QA Basic untuk tester yang ingin menulis test otomatis. Dimulai dari bekal kode secukupnya, yaitu npm, JavaScript, async, TypeScript, dan membaca stack trace, lalu suite Playwright dalam TypeScript yang menguji UI dan API Kedai Buku, test yang andal dan berjalan di CI, sampai satu bab Cypress sebagai pembanding. Setiap bug yang di QA Basic ditemukan dengan tangan menjadi test yang merah di versi lama dan hijau setelah diperbaiki.',
  chapters: [bekalKode, playwrightPertama, ujiUiKedaiBuku, ujiApi, andalDanCi, cypress],
});
