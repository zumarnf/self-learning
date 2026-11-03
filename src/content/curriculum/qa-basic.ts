import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsBugDanProses } from './qa-basic/bug-dan-proses/lessons';
import { lessons as lessonsDesainTestCase } from './qa-basic/desain-test-case/lessons';
import { lessons as lessonsFondasi } from './qa-basic/fondasi/lessons';
import { lessons as lessonsManualTesting } from './qa-basic/manual-testing/lessons';

/**
 * QA Basic — the first category of the QA Engineer track.
 *
 * Written for a reader who may never have programmed. Every chapter tests the same small app,
 * Kedai Buku, whose source and planted defects live in plans/jalur-qa-engineer/. Terminology
 * follows the ISTQB Foundation Level syllabus v4.0.1 and the ISTQB glossary, read from the
 * documents themselves rather than recalled.
 *
 * Automation is deliberately left to the next category in the track. Here the reader learns to
 * think, design, observe, and report, so that automating later means automating good tests.
 */

const fondasi = defineChapter({
  slug: 'fondasi-qa',
  number: 1,
  title: 'Fondasi Quality Assurance',
  summary:
    'Cara berpikir seorang tester sebelum teknik apa pun diajarkan, dari membedakan error, defect, dan failure sampai membedah requirement sebelum kodenya ditulis.',
  objectives: [
    'Menjelaskan apa yang dikerjakan QA Engineer dan membedakan testing dari debugging serta QA dari QC',
    'Membedakan error, defect, failure, dan root cause, lalu menulis laporan dalam bahasa failure',
    'Memakai tujuh prinsip testing untuk menahan kesimpulan yang terlalu cepat',
    'Menempatkan kegiatan testing di dalam SDLC dan memulainya lebih awal lewat static testing',
    'Memilih test level dan jenis testing yang sesuai dengan bug yang paling ditakutkan',
    'Menemukan kekaburan dan bagian yang terlewat di requirement, lalu menuliskan acceptance criteria yang bisa diuji',
  ],
  prerequisites: [],
  stackVersions: ['ISTQB CTFL v4.0.1', 'ISTQB Glossary 4.8.1', 'Node.js 26', 'curl 8.5'],
  // 2026-10-09: bab baru, bab pertama jalur QA Engineer (plans/jalur-qa-engineer/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (Node 26.5.0, curl 8.5.0, Chromium 153 lewat
  // Playwright 1.64.0 di folder scratchpad, BUKAN dependency project):
  //   - Kedai Buku 1.4.2 dijalankan di port 3000, seluruh balasan curl di materi adalah
  //     keluaran aslinya, termasuk 422 untuk umur 17 dan 500 beserta stack trace untuk JSON rusak
  //   - bug stok dua baris dibuktikan dua sisi: lewat API stok menjadi -2, lewat browser dua
  //     klik Tambah hanya menghasilkan satu baris berjumlah 2
  //   - versi 1.4.3 dengan perbaikan umur dijalankan terpisah di port 3002 untuk confirmation
  //     dan regression testing
  //   - node --test lulus dan gagal, node --check pada file rusak, grep, dan exit code-nya
  //     ditangkap dengan menyimpan $? tepat sesudah perintahnya
  //   - 30 URL rujukan diverifikasi dengan verifikasi-rujukan.mjs; glosarium ISTQB adalah SPA
  //     sehingga diperiksa lewat API-nya, bukan status HTTP
  //
  // DUA HASIL YANG SENGAJA DILAPORKAN KARENA MELAWAN DUGAAN AWAL:
  //   - smoke.sh keluar dengan exit code 0 walau ketiga alamat membalas 000 saat server mati.
  //     Materinya memakai itu untuk mengajarkan bahwa skrip pemeriksaan harus diuji gagal juga.
  //   - Tangkapan pertama exit code node --check dan grep keliru, karena $? terbaca dari echo
  //     sebelumnya. Diulang dengan benar sebelum ditulis ke materi.
  reviewedAt: '2026-10-09',
  lessons: lessonsFondasi,
  quiz: [
    q(
      'qa1-q1',
      'Seorang developer menguji pendaftaran dengan umur 18, 30, dan 60, ketiganya berhasil, lalu menyimpulkan fitur itu aman. Prinsip mana yang paling jelas dilanggar?',
      [
        'Testing bergantung pada konteks',
        'Testing menunjukkan adanya defect, bukan ketiadaannya',
        'Defect cenderung berkumpul',
        'Software tanpa defect belum tentu berhasil',
      ],
      1,
      'Tiga test yang lulus hanya membuktikan tiga keadaan itu bekerja. Mereka tidak membuktikan apa pun tentang umur 17, dan di Kedai Buku umur 17 justru ditolak. Kalimat yang jujur adalah "tiga umur yang saya coba diterima", bukan "fitur ini aman".',
    ),
    q(
      'qa1-q2',
      'Tester melihat pendaftaran dengan umur 17 ditolak. Developer menemukan baris `umur <= 17` di kode. Developer itu menulis baris tersebut karena membaca draf requirement lama. Mana yang merupakan defect?',
      [
        'Pendaftaran umur 17 yang ditolak',
        'Baris `umur <= 17` di dalam kode',
        'Developer yang membaca draf lama',
        'Draf requirement lama yang masih beredar',
      ],
      1,
      'Defect adalah cacat yang tertinggal di produk kerja, yaitu baris kodenya. Penolakan umur 17 adalah failure, kejadian yang dialami pengguna. Developer yang membaca draf lama adalah error, tindakan manusia yang keliru. Draf lama yang masih beredar adalah root cause.',
    ),
    q(
      'qa1-q3',
      'Skrip smoke test mencetak kode 000 untuk ketiga alamat karena server mati, tetapi exit code skripnya 0. Apa akibat paling berbahaya kalau skrip ini dipakai di pipeline CI?',
      [
        'Pipeline berjalan lebih lambat',
        'Pipeline menganggap smoke test lulus dan melanjutkan rilis ke server yang mati',
        'Pipeline menghentikan rilis tanpa alasan yang jelas',
        'Tidak ada akibat, karena kode 000 sudah menunjukkan masalahnya',
      ],
      1,
      'Pipeline tidak membaca tulisan di layar, melainkan exit code. Skrip yang hanya mencetak hasil tanpa pernah keluar dengan kode 1 tidak bisa gagal, sehingga ia defect di dalam testware itu sendiri. Perbaikannya membandingkan setiap hasil dengan yang diharapkan lalu keluar dengan kode 1 bila ada yang berbeda.',
    ),
    q(
      'qa1-q4',
      'Requirement berbunyi "ongkos kirim gratis untuk belanja minimal Rp150.000" tanpa menyebut sebelum atau sesudah diskon. Apa tindakan tester yang paling tepat?',
      [
        'Menguji dengan tafsiran yang paling masuk akal menurut tester',
        'Menunggu aplikasinya jadi lalu melihat tafsiran mana yang dipakai developer',
        'Mengajukan pertanyaan ke product owner dengan contoh angka, lalu menuliskan jawabannya ke requirement',
        'Melaporkan requirement itu sebagai bug yang ditulis salah',
      ],
      2,
      'Kekaburan di requirement adalah defect di dokumen, dan cara termurah menutupnya adalah bertanya sebelum kodenya ditulis. Contoh angka, misalnya belanja Rp165.000 dengan potongan Rp16.500, memaksa jawaban yang tidak bisa diartikan dua cara. Perilaku aplikasi bukan jawaban, karena itu hanya tebakan developer.',
    ),
  ],
  practice: {
    id: 'qa-basic/fondasi-qa',
    title: 'Praktik bab ini',
    items: [
      'Tulis satu laporan temuan untuk bug umur 17 dalam bahasa failure, lengkap dengan expected result dan sumbernya',
      'Petakan error, defect, failure, dan root cause untuk satu bug yang pernah kamu temui sendiri di aplikasi apa pun',
      'Ambil satu aturan berangka dari aplikasi yang sering kamu pakai, lalu tulis nilai di batas dan di luar batasnya',
      'Baca satu halaman syarat dan ketentuan sebuah toko online, lalu tulis tiga pertanyaan tentang bagian yang kabur',
      'Tulis acceptance criteria dalam bentuk Given, When, Then untuk satu fitur sederhana, misalnya lupa password',
      'Uji skrip pemeriksaan buatanmu dalam keadaan gagal, dan pastikan exit code-nya bukan 0',
    ],
  },
});

const desainTestCase = defineChapter({
  slug: 'desain-test-case',
  number: 2,
  title: 'Merancang Test Case',
  summary:
    'Teknik memilih sedikit test yang paling mungkin menemukan bug, masing-masing dipakai pada bagian Kedai Buku yang paling cocok untuknya.',
  objectives: [
    'Menulis test case dengan prasyarat, test data, dan expected result yang bisa diperiksa siapa saja',
    'Membagi masukan menjadi partisi valid dan invalid, lalu mengukur coverage-nya',
    'Menguji tepi partisi dengan BVA dua nilai dan tiga nilai, termasuk batas yang tidak bisa dicapai',
    'Menyusun decision table untuk aturan bergabung dan memilih data uji yang membedakan tafsiran',
    'Menguji perpindahan keadaan lewat state table, termasuk perpindahan yang seharusnya mustahil',
    'Menjalankan error guessing dan exploratory testing yang terarah dengan charter dan catatan sesi',
    'Membuat traceability matrix, menemukan requirement yang belum diuji, dan mengurutkan test berdasarkan risiko',
  ],
  prerequisites: [{ category: 'qa-basic', chapter: 'fondasi-qa' }],
  stackVersions: ['ISTQB CTFL v4.0.1', 'ISTQB Glossary 4.8.1', 'Node.js 26', 'curl 8.5'],
  // 2026-10-09: bab baru (plans/jalur-qa-engineer/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (Node 26.5.0, curl 8.5.0, Kedai Buku 1.4.2 dengan
  // database segar sebelum setiap kelompok tangkapan). Seluruh keluaran tersimpan di
  // plans/jalur-qa-engineer/keluaran/bab2-*.txt:
  //   - 7 pesanan decision table: 4 lulus, 3 gagal (potongan nol tanpa penolakan, ongkir dari
  //     subtotal sebelum potongan, batas potongan Rp25.000 tidak diterapkan)
  //   - 10 urutan state transition beserta stok di setiap langkah TC-ST-07
  //   - EP umur, email, dan kode diskon, BVA umur, panjang password, dan panjang nama
  //   - 10 serangan error guessing, satu menemukan stok minus
  //   - seluruh kombinasi katalog dihitung untuk membuktikan subtotal Rp100.000 mustahil dibentuk
  //   - traceability 66 test case dihitung dengan lacak.mjs, dan suite pendaftaran 21 test case
  //     dijalankan dua kali
  //
  // DUA HASIL YANG SENGAJA DILAPORKAN KARENA MELAWAN DUGAAN AWAL:
  //   - EP umur mencapai coverage seratus persen dan TIDAK menemukan bug umur 17. Materinya
  //     memakai itu sebagai jembatan ke BVA, bukan menyembunyikannya.
  //   - Suite pendaftaran yang dijalankan kedua kali tanpa reset data membuat TC-D-09 LULUS
  //     dengan alasan yang salah. Ditemukan saat mengukur exit code, lalu dijadikan studi kasus.
  reviewedAt: '2026-10-09',
  lessons: lessonsDesainTestCase,
  quiz: [
    q(
      'qa2-q1',
      'Partisi umur untuk aturan "minimal 17, maksimal 100" sudah diuji semua dengan wakil 10, 30, 150, 17,5, teks, dan kosong. Semuanya lulus dan coverage-nya seratus persen. Kenapa bug umur 17 tetap lolos?',
      [
        'Karena partisinya kurang banyak',
        'Karena equivalence partitioning memilih wakil dari mana saja di dalam partisi, sedangkan bug-nya ada tepat di tepi partisi',
        'Karena coverage seratus persen tidak mungkin tercapai dengan EP',
        'Karena umur 17 termasuk partisi invalid',
      ],
      1,
      'Wakil 30 berada di partisi yang benar dan memang diterima aplikasi. Bug-nya ada pada tanda pembanding yang menggeser batas satu angka, dan itu hanya terlihat kalau nilai tepat di batas dan tetangganya ikut diuji. Itulah pekerjaan boundary value analysis.',
    ),
    q(
      'qa2-q2',
      'Aturan "kode dipakai dan belanja sesudah potongan di bawah Rp150.000" bisa diuji dengan pesanan Rp120.000 atau Rp165.000. Mana yang lebih tajam dan kenapa?',
      [
        'Rp120.000, karena lebih sederhana',
        'Keduanya sama, karena sama-sama memenuhi aturan',
        'Rp165.000, karena di atas Rp150.000 sebelum potongan dan di bawahnya sesudah potongan, sehingga bisa membedakan dua tafsiran aturan ongkir',
        'Rp165.000, karena angkanya lebih besar',
      ],
      2,
      'Decision table hanya memastikan setiap gabungan syarat diuji. Ketajaman data di dalam gabungan itu tanggung jawab tester. Pesanan Rp120.000 lulus di kedua tafsiran, sehingga coverage tercatat seratus persen sementara bug ongkir lolos.',
    ),
    q(
      'qa2-q3',
      'Kenapa satu test case state transition sebaiknya hanya mencoba satu perpindahan yang tidak sah?',
      [
        'Supaya jumlah test case lebih banyak',
        'Karena aplikasi tidak bisa menerima dua permintaan berturut-turut',
        'Supaya tidak terjadi defect masking, yaitu penolakan pertama menghentikan test sebelum perpindahan kedua benar-benar dicoba',
        'Karena silabus ISTQB melarang test case yang panjang',
      ],
      2,
      'Kalau perpindahan tidak sah pertama ditolak dengan benar, test berhenti di situ dan perpindahan kedua tidak pernah dicoba. Kalau perpindahan kedua sebenarnya diterima dengan keliru, bug itu tertutup. Satu perpindahan tidak sah per test case membuat setiap penolakan terbukti sendiri.',
    ),
    q(
      'qa2-q4',
      'Test suite pendaftaran dijalankan kedua kali tanpa mereset database, dan TC-D-09 yang kemarin gagal hari ini lulus. Tidak ada versi baru yang dirilis. Apa kesimpulan yang tepat?',
      [
        'Bug email ganda sudah diperbaiki',
        'Hasil putaran itu tidak bisa dipercaya, karena data sisa putaran pertama membuat test lulus dengan alasan yang salah',
        'TC-D-09 memang test yang tidak stabil dan sebaiknya dihapus',
        'Pass rate naik, jadi rilis bisa dilanjutkan',
      ],
      1,
      'Email AYU@contoh.id sudah terdaftar persis dari putaran pertama, sehingga ditolak karena sama persis, bukan karena perbandingan huruf besar dan kecil sudah benar. Test yang tiba-tiba lulus tanpa perbaikan adalah tanda untuk memeriksa data, environment, dan versinya lebih dulu.',
    ),
  ],
  practice: {
    id: 'qa-basic/desain-test-case',
    title: 'Praktik bab ini',
    items: [
      'Tulis ulang satu test case lama yang expected result-nya kabur menjadi pernyataan yang bisa diperiksa',
      'Buat partisi untuk satu form di aplikasi yang sering kamu pakai, termasuk partisi yang tidak disebut di mana pun',
      'Tulis data uji BVA tiga nilai untuk setiap angka batas di form itu',
      'Susun decision table untuk satu aturan promo atau ongkir dari toko online mana pun, lalu cari kolom yang tidak bisa diisi',
      'Gambar state table untuk status pesanan atau status tiket di aplikasi yang kamu kenal, lalu tandai sel kosong yang paling mahal',
      'Jalankan satu sesi exploratory testing 30 menit dengan charter tertulis dan catat hasilnya',
    ],
  },
});

const manualTesting = defineChapter({
  slug: 'manual-testing-web-api',
  number: 3,
  title: 'Manual Testing Web dan API',
  summary:
    'Menjalankan Kedai Buku sendiri lalu mengujinya dari empat sisi, yaitu browser dengan DevTools, permintaan langsung ke API, isi database, dan pengguna yang tidak memakai mouse atau layar lebar.',
  objectives: [
    'Menyiapkan environment uji, mengenali data awalnya, dan mengembalikannya ke keadaan bersih',
    'Membaca Console, Network, Elements, dan Session storage untuk menemukan penyebab di balik tampilan',
    'Membuktikan setiap aturan form juga ditegakkan server dengan mengirim pelanggarannya langsung',
    'Membaca request, response, dan kode status HTTP, termasuk kode yang salah golongan',
    'Menguji hak akses dengan dua akun dan negative authorization test',
    'Memeriksa pascasyarat dan bekas bug di database dengan SQL baca saja',
    'Memeriksa tampilan responsive, perilaku lintas browser, keyboard, nama aksesibel, dan kontras',
  ],
  prerequisites: [
    { category: 'qa-basic', chapter: 'desain-test-case' },
    { category: 'backend-basic', chapter: 'lingkungan-kerja' },
  ],
  stackVersions: ['Node.js 24 LTS', 'curl 8.5', 'Chrome DevTools', 'SQLite', 'WCAG 2.2'],
  // 2026-10-09: bab baru (plans/jalur-qa-engineer/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (Node 26.5.0, juga Node 22.23.2 lewat container
  // node:22-alpine untuk syarat versi; curl 8.5.0; Chromium 153 dan Firefox 151 lewat Playwright
  // 1.64.0 di folder scratchpad). Keluaran tersimpan di plans/jalur-qa-engineer/keluaran/bab3-*.txt:
  //   - kode lengkap tiga file Kedai Buku disisipkan mesin dan dibuktikan identik dengan aslinya
  //   - Console, Network, Elements, dan Session storage dicatat lewat CDP saat login, Hapus, pesan
  //   - pesan constraint validation browser, lalu pelanggaran yang sama dikirim lewat curl
  //   - seluruh kode status lewat curl -i dan curl -v, dicocokkan dengan RFC 9110
  //   - dua akun untuk R3.5, lebar halaman di tiga ukuran dan dua browser, urutan Tab,
  //     accessibility tree, dan contrast ratio dihitung dengan rumus WCAG
  //
  // DUA HASIL YANG SENGAJA DILAPORKAN KARENA MELAWAN DUGAAN AWAL:
  //   - Server yang dijalankan dari folder induk mati total begitu halaman utama diminta
  //     (ERR_HTTP_HEADERS_SENT). Bug ini tidak direncanakan, ditemukan saat menangkap keluaran,
  //     dan dipertahankan sebagai studi kasus 3.1. Lihat bug-tertanam.md B17.
  //   - Kolom pencarian tanpa label TETAP punya nama aksesibel dari placeholder. Materi
  //     menyebutnya saran perbaikan, bukan kolom tanpa nama seperti rancangan awal.
  reviewedAt: '2026-10-09',
  lessons: lessonsManualTesting,
  quiz: [
    q(
      'qa3-q1',
      'Form keranjang menolak jumlah nol dengan pesan yang jelas, dan tab Network membuktikan tidak ada permintaan yang terkirim. Apa langkah berikutnya yang paling tepat?',
      [
        'Tidak ada, aturannya sudah terbukti ditegakkan',
        'Mengirim pesanan berjumlah nol langsung ke server dengan curl untuk membuktikan server juga menolaknya',
        'Mengulang percobaan di browser lain',
        'Melaporkan bahwa form terlalu ketat',
      ],
      1,
      'Pemeriksaan di browser hanya membantu pengguna dan bisa dilewati siapa saja yang memanggil API langsung. Di Kedai Buku, jumlah nol dan minus dua ditolak halaman tetapi diterima server, sehingga stok bertambah dan total pesanan menjadi minus.',
    ),
    q(
      'qa3-q2',
      'Data kiriman yang bukan JSON utuh dibalas Kedai Buku dengan kode 500 dan stack trace di kolom detail. Mana yang paling tepat?',
      [
        'Tidak ada masalah, karena data kirimannya memang rusak',
        'Satu temuan, kode statusnya seharusnya 200',
        'Dua temuan terpisah, kesalahan klien seharusnya dibalas 400, dan rincian error tidak boleh dikirim ke klien',
        'Satu temuan, servernya perlu dinyalakan ulang',
      ],
      2,
      'Golongan 5xx menyatakan kesalahan ada di server, padahal kesalahannya ada di data kiriman, sehingga RFC 9110 menetapkan 400. Terpisah dari itu, stack trace dan path file membocorkan bagian dalam server. Keduanya bisa diperbaiki terpisah dan tingkat keparahannya berbeda.',
    ),
    q(
      'qa3-q3',
      'Dengan token Ayu, mengubah status pesanan milik Budi ditolak. Apakah itu cukup untuk menyimpulkan R3.5 terpenuhi?',
      [
        'Ya, karena pemeriksaan kepemilikan terbukti ada',
        'Belum, setiap endpoint harus diuji sendiri. Di Kedai Buku, endpoint pembaca pesanan justru membiarkan Ayu membaca pesanan Budi',
        'Ya, karena membaca data tidak mengubah apa pun',
        'Belum, karena harus diuji dengan tiga akun',
      ],
      1,
      'Pemeriksaan hak akses yang ada di satu endpoint tidak menjamin ada di endpoint lain. Negative authorization test perlu dijalankan untuk setiap endpoint yang menyentuh data milik pengguna, dengan minimal dua akun.',
    ),
    q(
      'qa3-q4',
      'Halaman Kedai Buku di layar 375 piksel tampak pas saat dibuka. Kenapa pemeriksaan responsive belum selesai?',
      [
        'Karena harus diperiksa juga di layar 1280 piksel',
        'Karena masalah tata letak sering baru muncul setelah ada isi. Di Kedai Buku, halaman melebar menjadi 673 piksel setelah keranjang diisi',
        'Karena Device Mode tidak bisa dipercaya sama sekali',
        'Karena harus menunggu requirement responsive ditulis',
      ],
      1,
      'Tabel keranjang yang kosong tidak memakan lebar, sehingga masalahnya tersembunyi saat halaman baru dibuka. Di Chromium 153 dan Firefox 151, lebar halaman menjadi 673 piksel di layar 375 setelah satu buku ditambahkan.',
    ),
  ],
  practice: {
    id: 'qa-basic/manual-testing-web-api',
    title: 'Praktik bab ini',
    items: [
      'Jalankan Kedai Buku di komputermu, lalu cocokkan data awalnya dengan tabel di sub-bab 3.1',
      'Temukan sendiri error JavaScript tombol Hapus lewat Console, lalu buktikan akibatnya lewat tab Network',
      'Untuk setiap aturan di form pendaftaran, kirim pelanggarannya langsung ke server dan catat mana yang ikut ditolak',
      'Uji R3.5 dengan dua akun untuk setiap endpoint pesanan, termasuk yang tidak dibahas di sub-bab 3.5',
      'Tulis lima query pemeriksa kesehatan data dan jalankan setelah sesi ujimu',
      'Selesaikan satu pesanan hanya dengan keyboard di aplikasi lain yang sering kamu pakai, lalu catat di mana kamu tertahan',
    ],
  },
});

const bugDanProses = defineChapter({
  slug: 'bug-dan-proses-qa',
  number: 4,
  title: 'Laporan Bug dan QA dalam Tim',
  summary:
    'Mengubah temuan menjadi keputusan tim, dari laporan bug yang bisa direproduksi, severity dan priority, siklus hidup bug, test plan berbasis risiko, regression suite, metrik yang jujur, sampai laporan penutup sebuah rilis.',
  objectives: [
    'Menulis laporan bug yang bisa direproduksi tanpa bertanya, lengkap dengan langkah, expected result, actual result, dan bukti',
    'Membedakan severity dari priority dan menuliskan alasan masing-masing dalam bahasa akibat',
    'Mengikuti siklus hidup laporan bug dan menjalankan confirmation testing sebelum menutupnya',
    'Menyusun test plan berbasis risiko lengkap dengan entry criteria, exit criteria, dan estimasi berupa rentang',
    'Menyusun regression suite dan smoke suite, lalu menjalankannya di versi lama dan versi baru',
    'Menghitung metrik dari data dan menyampaikannya beserta pembilang, penyebut, dan konteksnya',
    'Menulis test completion report yang menilai hasil pengujian terhadap exit criteria',
  ],
  prerequisites: [{ category: 'qa-basic', chapter: 'manual-testing-web-api' }],
  stackVersions: [
    'ISTQB CTFL v4.0.1',
    'ISTQB Glossary 4.8.1',
    'Node.js 26',
    'curl 8.5',
    'Chrome DevTools',
  ],
  // 2026-10-09: bab baru, bab penutup QA Basic (plans/jalur-qa-engineer/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini (Node 26.5.0, curl 8.5.0, Chromium 153 lewat
  // Playwright 1.64.0 di folder scratchpad). Keluaran tersimpan di
  // plans/jalur-qa-engineer/keluaran/bab4-*.txt:
  //   - Kedai Buku 1.4.4, 1.5.0, dan 1.5.1 dibuat dari 1.4.2, diff-nya tersimpan di
  //     keluaran/perbaikan-*.diff dan dibuktikan identik dengan yang tampil di materi
  //   - confirmation test 1.4.4 dengan jumlah -2, 0, dan 1 lewat curl
  //   - regression suite 20 test dijalankan di 1.4.2, 1.5.0, dan 1.5.1 dengan database segar
  //   - estimasi tiga titik, metrik (metrik.mjs dari temuan.csv), dan traceability 1.5
  //     (lacak.mjs) dihitung dengan Node, tidak ada angka yang ditaksir
  //   - dua belas bug yang ditunda dicek ulang di 1.5.1 lewat curl dan Chromium, semuanya
  //     masih terjadi, termasuk server mati dari folder salah di salinan port 3001
  //   - 22 URL rujukan diverifikasi dengan verifikasi-rujukan.mjs
  //
  // SATU HASIL YANG MELAWAN DUGAAN AWAL:
  //   - Suite regression buatan sendiri gagal dua kali karena R-08 belum punya clean-up.
  //     Kedua putaran gagal itu dipertahankan sebagai bahan sub-bab 4.5 dan 4.6.
  //
  // SATU HAL YANG SENGAJA DIRANCANG, BUKAN DITEMUKAN:
  //   - Regression ongkir di 1.5.0 (`>` menggantikan `>=`) dibuat sebagai perbaikan yang
  //     meleset untuk bahan sub-bab 4.5. Yang benar-benar dibuktikan adalah R-02 menangkapnya,
  //     berkat data batas Rp150.000 yang dipilih di sub-bab 2.4.
  reviewedAt: '2026-10-09',
  lessons: lessonsBugDanProses,
  quiz: [
    q(
      'qa4-q1',
      'Server Kedai Buku mati total kalau dijalankan dari folder yang salah, tetapi itu hanya terjadi saat salah setup dan mudah dihindari. Pemilik toko memberinya priority rendah. Mana yang paling tepat?',
      [
        'Keliru, severity kritis selalu berarti priority kritis',
        'Sah, severity tetap kritis karena akibatnya parah, sedangkan priority rendah karena kemungkinannya kecil',
        'Severity-nya juga harus diturunkan supaya sama dengan priority',
        'Bug seperti ini tidak perlu dilaporkan',
      ],
      1,
      'Severity mengukur parahnya akibat, priority mengukur seberapa cepat harus diperbaiki. Priority dipengaruhi kemungkinan terjadi, workaround, dan tenggat, sehingga bug yang parah tetapi jarang dan mudah dihindari boleh ditunda. Keduanya ditulis terpisah supaya keputusan itu bisa dijelaskan.',
    ),
    q(
      'qa4-q2',
      'Laporan bug jumlah minus ditandai sudah diperbaiki di 1.4.4. Jumlah minus dua kini ditolak, tetapi jumlah nol masih diterima. Apa yang sebaiknya dilakukan?',
      [
        'Menutup laporan, karena nilai yang dilaporkan sudah ditolak',
        'Membuat laporan baru khusus untuk jumlah nol',
        'Membuka kembali laporan yang sama dengan bukti jumlah nol dan rujukan R3.1',
        'Menunggu developer menyadarinya sendiri',
      ],
      2,
      'R3.1 menyebut jumlah 1 sampai 10, sehingga nol juga harus ditolak dan perbaikannya baru separuh. Membuka kembali laporan yang sama menjaga seluruh riwayat dan diskusinya di satu tempat. Nilai nol ditemukan karena confirmation test memakai nilai di sekitar batas, bukan hanya nilai di laporan.',
    ),
    q(
      'qa4-q3',
      'Test R-02 lulus di 1.4.2 dan gagal di 1.5.0. Test K-04 gagal di 1.4.2 dan lulus di 1.5.0. Apa arti keduanya?',
      [
        'Keduanya regression',
        'R-02 menandakan regression, sedangkan K-04 adalah confirmation test yang membuktikan perbaikannya bekerja',
        'R-02 adalah test yang keliru, sedangkan K-04 regression',
        'Keduanya menandakan suite-nya rusak',
      ],
      1,
      'Regression berarti bagian yang tadinya bekerja menjadi rusak setelah perubahan, sehingga cirinya lulus di versi lama dan gagal di versi baru. Confirmation test justru diharapkan gagal di versi lama karena bug-nya masih ada, lalu lulus setelah diperbaiki. Menjalankan suite yang sama di dua versi membuat kedua pola itu terlihat.',
    ),
    q(
      'qa4-q4',
      'Regression suite untuk Kedai Buku 1.5.1 lulus 20 dari 20, dan dua belas bug yang ditunda masih terbuka. Kalimat mana yang paling tepat untuk laporan penutup?',
      [
        'Kualitas aplikasi 100 persen dan siap dirilis',
        'Regression suite 20 dari 20 lulus. Suite hanya menguji bagian yang diubah, dan dua belas bug yang ditunda masih terbuka',
        'Semua bug sudah diperbaiki',
        'Pengujian selesai tanpa temuan',
      ],
      1,
      'Pass rate mengukur suite, bukan aplikasi. Bug yang tidak diuji suite tidak bisa mengurangi angkanya, sehingga angka 20 dari 20 harus ditemani kalimat tentang apa yang tidak diukurnya. Keputusan rilis tetap di tangan pemilik toko.',
    ),
  ],
  practice: {
    id: 'qa-basic/bug-dan-proses-qa',
    title: 'Praktik bab ini',
    items: [
      'Tulis ulang satu laporan bug dari Bab 3 mengikuti isi laporan di sub-bab 4.1, lalu minta orang lain mereproduksinya tanpa bertanya',
      'Beri severity dan priority untuk setiap temuanmu, beserta alasan priority dalam bahasa akibat',
      'Susun test plan satu halaman untuk sebuah rilis perbaikan, lengkap dengan daftar risiko, entry dan exit criteria, dan estimasi tiga titik',
      'Rancang regression suite untuk satu perbaikan, lalu jalankan di versi lama untuk membuktikan pola lulus dan gagalnya benar',
      'Hitung metrik dari temuanmu sendiri, dan tulis setiap angka dengan pembilang, penyebut, dan satu kalimat konteks',
      'Tulis laporan penutup untuk pengujianmu dengan mengikuti daftar periksa di sub-bab 4.7',
    ],
  },
});

export const qaBasic = defineCategory({
  slug: 'qa-basic',
  track: 'qa-engineer',
  order: 1,
  title: 'QA Basic',
  tagline: 'Dari "sepertinya jalan" ke "terbukti jalan"',
  description:
    'Cara berpikir dan bekerja seorang QA Engineer tanpa harus bisa memprogram. Dimulai dari membedakan error, defect, dan failure serta membedah requirement sebelum kodenya ada, dilanjutkan teknik merancang test case, menguji aplikasi web dan API dengan tangan, sampai menulis laporan bug dan rencana pengujian yang dipakai tim sungguhan. Seluruhnya dipraktikkan pada satu aplikasi toko buku kecil yang sengaja ditanami bug.',
  chapters: [fondasi, desainTestCase, manualTesting, bugDanProses],
});
