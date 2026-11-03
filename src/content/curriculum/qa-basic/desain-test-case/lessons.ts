import {
  callout,
  checklist,
  code,
  compare,
  h2,
  p,
  references,
  steps,
  table,
  terms,
  ul,
} from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * QA Basic — Chapter 2, eight lessons.
 *
 * One technique per lesson, each aimed at the Kedai Buku defect it is best at finding, so the
 * reader sees why the technique exists rather than only how it is drawn. Expected results come
 * from requirements version 1.3, which chapter 1 established with the shop owner.
 *
 * Every output is copied from plans/jalur-qa-engineer/keluaran/bab2-*.txt, produced by running
 * Kedai Buku 1.4.2 on Node 26.5.0 against a fresh database. Technique definitions and coverage
 * criteria follow ISTQB Foundation Level syllabus v4.0.1 chapter 4.
 */
export const lessons: LessonDraft[] = [
  written(
    'anatomi-test-case',
    'Anatomi Test Case yang Baik',
    12,
    'Isi minimum sebuah test case, kenapa setiap isinya ada, dan cara menulis expected result yang tidak bisa diperdebatkan.',
    [
      p(
        'Hari pertamamu di tim Kedai Buku, kamu menerima lembar test case peninggalan tester sebelumnya. Salah satu barisnya berbunyi `Cek login. Hasil: OK.` Kamu tidak tahu akun mana yang dipakai, password apa yang dicoba, apa yang dimaksud OK, dan kapan terakhir kali test ini dijalankan. Mengulangnya sama saja dengan menulis test baru dari nol.',
      ),
      p(
        'Masalahnya bukan tester sebelumnya malas. Saat menulisnya, semua informasi itu ada di kepalanya, sehingga satu baris terasa cukup. Test case tidak ditulis untuk penulisnya hari ini. Ia ditulis untuk orang lain, atau untuk penulisnya sendiri tiga bulan lagi, yang harus bisa menjalankannya dengan hasil yang sama tanpa bertanya apa pun.',
      ),
      p(
        'Sub-bab ini membahas isi minimum sebuah test case, kenapa setiap bagiannya ada, dan cara menulis expected result yang tidak bisa diperdebatkan. Di akhir sub-bab, tiga test case login yang ditulis dengan benar akan menemukan bug yang lolos dari `Cek login. Hasil: OK.`',
      ),

      terms(
        {
          term: 'test case',
          meaning:
            'Satu skenario uji lengkap. Glosarium ISTQB mendefinisikannya sebagai kumpulan prasyarat, masukan, tindakan, hasil yang diharapkan, dan pascasyarat yang dikembangkan dari test condition. Contohnya, "login dengan email yang tidak terdaftar menampilkan pesan yang sama dengan password yang salah". Satu test case punya satu tujuan yang jelas.',
        },
        {
          term: 'precondition (prasyarat)',
          meaning:
            'Keadaan yang harus sudah benar sebelum test case dijalankan, dibaca "prikondisyen". Contohnya "akun ayu@contoh.id sudah terdaftar dengan password rahasia123" atau "aplikasi Kedai Buku versi 1.4.2 berjalan di `localhost:3000`". Tanpa prasyarat yang tertulis, test yang sama bisa lulus di satu komputer dan gagal di komputer lain.',
        },
        {
          term: 'postcondition (pascasyarat)',
          meaning:
            'Keadaan yang diharapkan setelah test case selesai, selain hasil yang terlihat di layar, dibaca "poskondisyen". Contohnya "stok Kumpulan Cerpen Senja berkurang satu" setelah test pemesanan. Pascasyarat sering terlupa, padahal di situlah bug seperti stok yang tidak berkurang bersembunyi.',
        },
        {
          term: 'test data',
          meaning:
            'Data yang dibutuhkan untuk menjalankan test, dibaca "tes deita". Contohnya alamat email `tidakada@contoh.id` yang sengaja dipilih karena belum terdaftar. Test data yang tertulis jelas membuat test bisa diulang persis. Test data yang ditulis "email sembarang" membuat setiap orang mencoba hal yang berbeda.',
        },
        {
          term: 'test oracle',
          meaning:
            'Sumber yang dipakai untuk menentukan hasil yang diharapkan, dibaca "tes orakel". Glosarium ISTQB mendefinisikannya persis begitu. Untuk Kedai Buku, oracle utamanya dokumen requirement versi 1.3. Kalau tidak ada oracle, tester terpaksa menebak apa yang benar, dan tebakan bukan dasar yang baik untuk menyatakan sesuatu lulus atau gagal.',
        },
        {
          term: 'test procedure dan test suite',
          meaning:
            'Test procedure adalah urutan beberapa test case beserta langkah persiapannya, dibaca "tes prosijur". Test suite adalah kumpulan test procedure atau test script yang dijalankan dalam satu putaran, dibaca "tes suit". Contohnya, seluruh test case login dan pendaftaran Kedai Buku yang dijalankan setiap kali ada versi baru adalah satu test suite.',
        },
        {
          term: 'positive test dan negative test',
          meaning:
            'Positive test memeriksa bahwa sistem bekerja saat dipakai dengan benar, misalnya login dengan email dan password yang tepat. Negative test memeriksa bahwa sistem menolak dengan benar saat dipakai dengan salah, misalnya login dengan password yang keliru. Silabus ISTQB menyarankan positive test ditulis lebih dulu, lalu negative test, lalu karakteristik non-fungsional.',
        },
        {
          term: 'test case ID',
          meaning:
            'Kode unik untuk setiap test case, misalnya `TC-LOGIN-02`. Kodenya sendiri tidak punya aturan baku, tetapi harus tetap selama test case itu ada. Kode inilah yang dirujuk di laporan bug dan di tabel traceability, sehingga mengubahnya diam-diam memutus semua rujukan ke test itu.',
        },
      ),

      h2('Isi minimum sebuah test case'),
      p(
        'Setiap tim punya formatnya sendiri, dan alat seperti spreadsheet maupun aplikasi manajemen test memberi nama kolom yang berbeda-beda. Isi minimumnya hampir selalu sama. Tabel berikut memakai satu test case login Kedai Buku sebagai contoh.',
      ),
      table(
        ['Bagian', 'Isinya pada contoh', 'Kenapa bagian ini ada'],
        [
          ['ID', '`TC-LOGIN-02`', 'Supaya bisa dirujuk tanpa salah tunjuk'],
          [
            'Judul',
            'Login dengan email yang tidak terdaftar',
            'Supaya tujuan test terbaca tanpa membuka isinya',
          ],
          [
            'Requirement',
            'R2.2',
            'Supaya tahu dasar expected result-nya, dan supaya test ikut diperbarui saat requirement berubah',
          ],
          [
            'Prasyarat',
            'Kedai Buku 1.4.2 berjalan, email `tidakada@contoh.id` belum terdaftar',
            'Supaya hasilnya sama di komputer siapa pun',
          ],
          [
            'Test data',
            'Email `tidakada@contoh.id`, password `rahasia123`',
            'Supaya setiap orang mencoba data yang persis sama',
          ],
          [
            'Langkah',
            'Kirim form Masuk dengan data di atas',
            'Supaya orang yang belum pernah melihat aplikasinya tetap bisa menjalankan',
          ],
          [
            'Expected result',
            'Login ditolak dengan pesan yang sama persis dengan pesan untuk password salah',
            'Inilah inti test case, yaitu pernyataan yang bisa diperiksa benar atau salah',
          ],
          [
            'Actual result dan status',
            'Diisi saat dijalankan, beserta versi dan tanggal',
            'Supaya hasilnya bisa dibandingkan antar putaran',
          ],
        ],
      ),

      h2('Test case yang buruk dan yang baik'),
      p(
        'Perbedaannya paling jelas kalau dilihat berdampingan. Kedua test case di bawah ingin memeriksa hal yang sama.',
      ),
      compare(
        {
          title: 'Sulit diulang',
          lang: 'text',
          code: `
            Judul    : Cek login
            Langkah  : Login pakai akun salah
            Expected : Muncul error
            Hasil    : OK
          `,
          notes: [
            'Akun salah yang mana, email yang tidak ada atau password yang keliru?',
            'Error apa yang dimaksud, dan pesan mana yang benar?',
            'OK berarti lulus, atau berarti errornya muncul?',
          ],
        },
        {
          title: 'Bisa diulang siapa saja',
          lang: 'text',
          code: `
            ID          : TC-LOGIN-02
            Judul       : Login dengan email yang tidak terdaftar
            Requirement : R2.2
            Prasyarat   : Kedai Buku 1.4.2 di localhost:3000,
                          tidakada@contoh.id belum terdaftar
            Test data   : tidakada@contoh.id, rahasia123
            Langkah     : Kirim form Masuk dengan test data
            Expected    : Ditolak dengan pesan yang sama persis
                          seperti TC-LOGIN-03
          `,
          notes: [
            'Data dan langkahnya persis, sehingga hasilnya bisa diulang',
            'Expected result menunjuk requirement dan test case pembanding',
          ],
        },
      ),
      p(
        'Test case di sebelah kanan lebih panjang, tetapi setiap barisnya mencegah satu pertanyaan. Waktu yang dihemat dengan menulis singkat hampir selalu dibayar berlipat oleh orang berikutnya yang harus menebak maksudnya.',
      ),

      h2('Expected result yang tidak bisa diperdebatkan'),
      p(
        'Bagian paling penting dari test case adalah expected result, dan bagian ini juga yang paling sering ditulis kabur. Ukurannya sederhana. Dua orang yang membaca expected result yang sama dan melihat actual result yang sama harus sampai pada kesimpulan yang sama, lulus atau gagal.',
      ),
      table(
        ['Expected result yang kabur', 'Expected result yang bisa diperiksa'],
        [
          ['Login berhasil', 'Halaman menampilkan "Masuk sebagai Ayu"'],
          [
            'Muncul pesan error',
            'Ditolak dengan pesan yang sama persis untuk email salah dan password salah',
          ],
          ['Diskon diterapkan', 'Potongan Rp12.000 untuk subtotal Rp120.000 dengan kode HEMAT10'],
          ['Stok berkurang', 'Stok Kumpulan Cerpen Senja turun dari 10 menjadi 9'],
          [
            'Sistem berjalan normal',
            'Tidak bisa diperbaiki, karena tidak menyebut apa pun yang bisa diamati',
          ],
        ],
      ),
      p(
        'Baris terakhir sengaja dibiarkan tanpa perbaikan. Kalimat seperti "sistem berjalan normal" tidak menyebut satu pun hal yang bisa diamati, sehingga test case itu perlu ditulis ulang dari tujuannya, bukan sekadar diperjelas kalimatnya.',
      ),

      h2('Satu test case, satu tujuan'),
      p(
        'Godaan yang umum adalah memasukkan banyak pemeriksaan ke dalam satu test case supaya terlihat efisien, misalnya "daftar dengan umur 17, lalu login, lalu pesan buku dengan diskon". Kalau test itu gagal, kamu tidak langsung tahu bagian mana yang salah. Lebih buruk lagi, kegagalan di langkah pertama menghentikan langkah berikutnya, sehingga bug di langkah ketiga tidak pernah terlihat.',
      ),
      p(
        'Silabus ISTQB menyebut gejala ini *defect masking*, yaitu satu defect menutupi defect lain sehingga yang kedua tidak terdeteksi. Pemecahannya adalah satu test case untuk satu tujuan. Kalau beberapa test case butuh langkah persiapan yang sama, seperti login, tulis persiapan itu sebagai prasyarat, bukan sebagai bagian yang diuji.',
      ),

      h2('Positif dulu, lalu negatif'),
      p(
        'Silabus ISTQB, saat membahas ATDD, menyarankan urutan menulis test case. Pertama test positif yang memastikan perilaku benar tanpa pengecualian. Lalu test negatif. Terakhir karakteristik non-fungsional seperti kecepatan dan kemudahan pakai. Urutan ini masuk akal. Tidak ada gunanya menguji puluhan cara login gagal kalau login yang benar saja belum bekerja.',
      ),
      steps(
        {
          title: 'Positif',
          body: 'TC-LOGIN-01, login dengan email dan password yang benar berhasil dan menampilkan nama pengguna.',
        },
        {
          title: 'Negatif',
          body: 'TC-LOGIN-02 dan TC-LOGIN-03, login dengan email yang tidak terdaftar dan dengan password yang salah sama-sama ditolak dengan pesan yang sama.',
        },
        {
          title: 'Non-fungsional',
          body: 'Misalnya, pesan penolakan muncul dalam waktu yang wajar dan bisa dibaca pembaca layar. Dibahas di Bab 3.',
        },
      ),

      h2('Rangkuman'),
      ul(
        'Test case ditulis untuk orang lain, sehingga harus bisa dijalankan ulang dengan hasil sama tanpa bertanya.',
        'Isi minimumnya adalah ID, judul, requirement asal, prasyarat, test data, langkah, dan expected result.',
        'Expected result yang baik bisa diperiksa, sehingga dua orang selalu sampai pada kesimpulan yang sama.',
        'Satu test case punya satu tujuan, supaya kegagalan menunjuk tempat yang jelas dan tidak menutupi bug lain.',
        'Tulis test positif lebih dulu, lalu negatif, lalu non-fungsional.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina menulis ulang `Cek login. Hasil: OK.` menjadi tiga test case berdasarkan requirement R2.1 dan R2.2. R2.2 berbunyi "bila gagal masuk, tampilkan pesan yang sama tanpa memberi tahu bagian mana yang salah".',
      ),
      table(
        ['ID', 'Test data', 'Expected result'],
        [
          ['TC-LOGIN-01', '`ayu@contoh.id`, `rahasia123`', 'Berhasil, nama Ayu dikembalikan'],
          [
            'TC-LOGIN-02',
            '`tidakada@contoh.id`, `rahasia123`',
            'Ditolak, pesannya sama persis dengan TC-LOGIN-03',
          ],
          [
            'TC-LOGIN-03',
            '`ayu@contoh.id`, `salah12345`',
            'Ditolak, pesannya sama persis dengan TC-LOGIN-02',
          ],
        ],
      ),
      p(
        'Ketiganya dijalankan pada Kedai Buku 1.4.2. Token di baris pertama disingkat, karena isinya 32 karakter acak yang berbeda setiap kali.',
      ),
      code(
        'text',
        `
        TC-LOGIN-01  {"token":"(32 karakter acak)","nama":"Ayu"}
        TC-LOGIN-02  {"error":"Email tidak terdaftar"}
        TC-LOGIN-03  {"error":"Password salah"}
        `,
      ),
      p(
        'TC-LOGIN-01 lulus. TC-LOGIN-02 dan TC-LOGIN-03 gagal, karena pesannya berbeda. Perhatikan bahwa `Cek login. Hasil: OK.` bisa saja dianggap lulus untuk keadaan yang sama, karena login yang salah memang ditolak dan memang muncul error. Bug-nya baru terlihat karena expected result menyebut sesuatu yang bisa diperiksa, yaitu pesannya harus sama persis, dan karena dua test negatifnya dipisah lalu dibandingkan.',
      ),

      h2('Saat error-nya muncul'),
      p('Dua pesan penolakan login itu tampak sopan dan membantu. Justru di situlah masalahnya.'),
      code(
        'text',
        `
        {"error":"Email tidak terdaftar"}
        {"error":"Password salah"}
        `,
      ),
      p(
        'Dengan dua pesan berbeda, siapa saja bisa mengetahui apakah sebuah email terdaftar di Kedai Buku hanya dengan mencoba login. Orang yang berniat jahat bisa mencoba ribuan alamat email dan mengumpulkan daftar pelanggan, lalu memusatkan percobaan menebak password hanya pada akun yang terbukti ada. Kelemahan ini sering disebut *user enumeration* dan dibahas di [bab Identitas dan Kewenangan](/kelas/keamanan-fullstack/identitas-kewenangan) pada jalur Fullstack. Requirement R2.2 ada justru untuk mencegahnya.',
      ),
      p(
        'Pelajaran bagi tester, sebuah pesan error yang ramah belum tentu benar. Selalu bandingkan dengan requirement, dan untuk pesan penolakan, bandingkan juga pesan-pesan itu satu sama lain.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Email tidak terdaftar`',
            'Server memeriksa email dan password secara terpisah, lalu memberi pesan berbeda untuk masing-masing',
            'Laporkan sebagai bug terhadap R2.2. Kedua kegagalan harus memakai satu pesan, misalnya "email atau password salah"',
          ],
          [
            '`Password salah`',
            'Sama dengan baris di atas, dari cabang kode yang berbeda',
            'Satu laporan cukup untuk keduanya, karena akar masalahnya sama',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kebanyakan test case yang buruk lahir dari menulis untuk diri sendiri, bukan untuk orang lain.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis expected result "berhasil" atau "muncul error"',
            'Semua orang di tim tahu maksudnya',
            'Bug pesan login di studi kasus lolos dari expected result seperti itu',
          ],
          [
            'Menggabungkan banyak pemeriksaan dalam satu test case',
            'Lebih sedikit test case yang harus ditulis',
            'Satu kegagalan menutupi bug di langkah berikutnya, dan lokasinya tidak jelas',
          ],
          [
            'Menulis "data sembarang" sebagai test data',
            'Datanya memang tidak penting',
            'Setiap orang mencoba data berbeda, sehingga hasilnya tidak bisa dibandingkan',
          ],
          [
            'Tidak mencatat versi aplikasi di actual result',
            'Versinya kan sudah jelas',
            'Dua minggu kemudian tidak ada yang tahu test itu lulus di versi mana',
          ],
          [
            'Mengganti ID test case saat merapikan dokumen',
            'Nomornya jadi lebih urut',
            'Laporan bug dan tabel traceability yang merujuk ID lama menjadi tidak berarti',
          ],
          [
            'Hanya menulis test positif',
            'Fitur utamanya sudah terbukti jalan',
            'Bug paling sering ada di cara sistem menolak, seperti pesan login di studi kasus',
          ],
        ],
      ),
      p(
        'Baris pertama dan baris terakhir saling berkaitan. Tester yang hanya menulis test positif jarang memikirkan bagaimana penolakan seharusnya terlihat, sehingga expected result untuk penolakan akhirnya ditulis seadanya. Biasakan menulis expected result untuk penolakan sama telitinya dengan untuk keberhasilan.',
      ),
      callout(
        'tip',
        'Uji test case-mu dengan orang lain',
        'Sebelum menyimpan test case, berikan kepada rekan yang belum pernah melihat fiturnya dan minta ia menjalankannya tanpa bertanya. Setiap pertanyaan yang muncul adalah bagian test case yang perlu diperjelas.',
      ),

      references(
        {
          label: 'test case',
          href: 'https://glossary.istqb.org/en_US/term/test-case',
          source: 'ISTQB Glossary',
        },
        {
          label: 'test oracle',
          href: 'https://glossary.istqb.org/en_US/term/test-oracle',
          source: 'ISTQB Glossary',
        },
        {
          label: 'test procedure',
          href: 'https://glossary.istqb.org/en_US/term/test-procedure',
          source: 'ISTQB Glossary',
        },
        {
          label: 'test data',
          href: 'https://glossary.istqb.org/en_US/term/test-data',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Authentication Cheat Sheet, Authentication and Error Messages',
          href: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html#authentication-and-error-messages',
          source: 'OWASP Cheat Sheet Series',
          note: 'Alasan resmi OWASP kenapa pesan gagal login harus sama untuk email dan password yang salah',
        },
      ),
    ],
  ),
  written(
    'equivalence-partitioning',
    'Equivalence Partitioning',
    12,
    'Membagi kemungkinan masukan menjadi kelompok yang diperlakukan sama, lalu menguji satu wakil dari setiap kelompok.',
    [
      p(
        'Requirement R1.3 Kedai Buku berbunyi "umur pengguna minimal 17 tahun dan maksimal 100 tahun". Umur yang sah saja ada 84 angka, dari 17 sampai 100. Umur yang tidak sah jumlahnya tak terhingga, mulai dari minus sejuta, nol, 16, 101, 5000, sampai 17,5 dan tulisan "tujuh belas". Kamu tidak mungkin mencoba semuanya, dan sub-bab 1.3 sudah membuktikan bahwa mencoba tiga angka acak juga tidak cukup.',
      ),
      p(
        'Bayangkan kamu mencuci pakaian. Kamu tidak mencoba deterjen pada setiap kaus satu per satu. Kamu memisahkan pakaian menjadi tumpukan putih, berwarna, dan hitam, karena semua pakaian dalam satu tumpukan diperlakukan dengan cara yang sama. Mencoba satu kaus dari tiap tumpukan sudah memberitahumu bagaimana nasib tumpukan itu.',
      ),
      p(
        'Equivalence partitioning bekerja dengan cara yang sama untuk data uji. Analogi ini punya satu batas penting. Pakaian yang kamu kira putih bisa ternyata krem dan luntur di mesin. Begitu juga di testing, dua nilai yang menurut requirement seharusnya diperlakukan sama bisa saja diperlakukan berbeda oleh aplikasi. Tempat seperti itulah yang paling sering menyembunyikan bug, dan sub-bab ini akan menemukannya di fitur pendaftaran Kedai Buku.',
      ),

      terms(
        {
          term: 'equivalence partitioning (EP)',
          meaning:
            'Teknik black-box yang membagi data menjadi kelompok bernama partisi, dengan anggapan semua anggota satu partisi diproses dengan cara yang sama. Dibaca "ikwivalens partisyening". Disingkat EP. Kalau satu nilai dari sebuah partisi menemukan defect, nilai lain dari partisi yang sama seharusnya menemukan defect yang sama juga, sehingga satu test per partisi dianggap cukup.',
        },
        {
          term: 'equivalence partition',
          meaning:
            'Satu kelompok nilai yang diharapkan diperlakukan sama oleh sistem. Contohnya umur 17 sampai 100 untuk R1.3. Silabus ISTQB menyebut partisi tidak boleh saling tumpang tindih dan tidak boleh kosong, artinya setiap nilai hanya masuk ke satu partisi.',
        },
        {
          term: 'valid partition dan invalid partition',
          meaning:
            'Valid partition berisi nilai yang seharusnya diterima dan diproses, misalnya umur 17 sampai 100. Invalid partition berisi nilai yang seharusnya ditolak, misalnya umur di bawah 17. Silabus ISTQB mengingatkan bahwa arti valid dan invalid bisa berbeda antar tim, jadi sepakati dulu artinya sebelum mulai.',
        },
        {
          term: 'coverage item',
          meaning:
            'Sesuatu yang dihitung untuk mengukur seberapa lengkap sebuah teknik sudah diterapkan. Pada EP, coverage item-nya adalah partisi itu sendiri. Kalau ada enam partisi umur, ada enam coverage item yang harus disentuh.',
        },
        {
          term: 'coverage',
          meaning:
            'Ukuran seberapa banyak coverage item yang sudah disentuh test, dinyatakan dalam persen. Untuk EP, rumusnya jumlah partisi yang sudah diuji minimal sekali dibagi jumlah seluruh partisi, lalu dikalikan seratus. Coverage seratus persen artinya setiap partisi sudah diwakili, bukan bahwa tidak ada bug.',
        },
        {
          term: 'Each Choice coverage',
          meaning:
            'Kriteria coverage paling sederhana kalau ada beberapa masukan sekaligus, misalnya umur dan email. Setiap partisi dari setiap masukan harus muncul minimal sekali di salah satu test case. Silabus ISTQB menegaskan kriteria ini tidak memperhitungkan kombinasi antar partisi.',
        },
        {
          term: 'representative value (nilai wakil)',
          meaning:
            'Satu nilai yang dipilih untuk mewakili sebuah partisi di test case, misalnya umur 30 untuk partisi 17 sampai 100. Secara teori nilai mana pun dari partisi itu sama baiknya. Di sub-bab ini kamu akan melihat kenapa wakil dari tengah partisi bisa melewatkan bug yang ada di tepinya.',
        },
      ),

      h2('Gagasan dasarnya'),
      p(
        'Silabus ISTQB merumuskan teorinya begini. Kalau sebuah test case yang menguji satu nilai dari sebuah partisi menemukan defect, defect itu seharusnya juga ditemukan oleh test case yang menguji nilai lain dari partisi yang sama. Akibatnya satu test per partisi cukup. Dari 84 umur sah dan tak terhingga umur tidak sah, kamu hanya perlu beberapa test case, asalkan partisinya dibuat dengan benar.',
      ),
      p(
        'Partisi tidak hanya untuk masukan berupa angka. Silabus menyebut partisi bisa dibuat untuk masukan, keluaran, pengaturan, nilai di dalam sistem, nilai waktu, dan parameter antarmuka. Partisinya bisa berurutan seperti rentang umur, atau tidak berurutan seperti pilihan kode diskon.',
      ),

      h2('Langkah membuat partisi'),
      steps(
        {
          title: 'Pilih satu data yang diuji',
          body: 'Misalnya umur di form pendaftaran. Kerjakan satu data dulu sampai selesai.',
        },
        {
          title: 'Baca requirement untuk data itu',
          body: 'R1.3 menyebut minimal 17 dan maksimal 100. Itu langsung memberi tiga partisi, yaitu di bawah, di dalam, dan di atas rentang.',
        },
        {
          title: 'Tambahkan partisi yang tidak disebut requirement',
          body: 'Nilai yang bukan bilangan bulat, nilai yang bukan angka, dan nilai yang tidak diisi sama sekali. Requirement jarang menyebutnya, tetapi pengguna dan program lain bisa mengirimnya.',
        },
        {
          title: 'Periksa tumpang tindih',
          body: 'Setiap nilai harus masuk tepat satu partisi. Kalau 17,5 bisa masuk partisi "17 sampai 100" dan partisi "bukan bilangan bulat", pisahkan dengan jelas.',
        },
        {
          title: 'Pilih satu wakil per partisi',
          body: 'Tulis wakilnya beserta expected result yang diturunkan dari requirement.',
        },
      ),

      h2('Partisi untuk umur'),
      p(
        'Langkah di atas menghasilkan enam partisi untuk R1.3. Kolom terakhir adalah hasil sungguhan dari Kedai Buku 1.4.2.',
      ),
      table(
        ['Partisi', 'Jenis', 'Wakil', 'Expected', 'Actual'],
        [
          ['Kurang dari 17', 'Invalid', '10', 'Ditolak', 'Ditolak'],
          ['17 sampai 100', 'Valid', '30', 'Diterima', 'Diterima'],
          ['Lebih dari 100', 'Invalid', '150', 'Ditolak', 'Ditolak'],
          ['Bukan bilangan bulat', 'Invalid', '17.5', 'Ditolak', 'Ditolak'],
          ['Bukan angka', 'Invalid', '"30" sebagai teks', 'Ditolak', 'Ditolak'],
          ['Tidak diisi', 'Invalid', 'Kolom umur tidak dikirim', 'Ditolak', 'Ditolak'],
        ],
      ),
      code(
        'text',
        `
        umur 30 -> {"id":3,"nama":"Dina","email":"dina30@contoh.id"}
        umur 10 -> {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        umur 150 -> {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        umur 17.5 -> {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        umur "30" -> {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        tanpa umur -> {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        `,
        {
          caption:
            'Setiap baris adalah satu pendaftaran lewat API dengan data lain yang sah. Tanda titik pada 17.5 adalah cara JSON menulis pecahan.',
        },
      ),
      p(
        'Keenam partisi sudah diuji, sehingga coverage EP untuk umur mencapai seratus persen, dan semuanya lulus. Padahal kamu sudah tahu dari Bab 1 bahwa umur 17 ditolak. EP tidak salah. Wakil yang dipilih, yaitu 30, memang berada di partisi yang benar, dan aplikasi memang menerimanya. Bug-nya bersembunyi tepat di tepi partisi, sedangkan EP memilih wakil dari mana saja di dalamnya. Teknik yang khusus mencari tepi partisi dibahas di sub-bab berikutnya.',
      ),
      callout(
        'warning',
        'Coverage seratus persen bukan bukti tidak ada bug',
        'Ini wujud nyata prinsip pertama di sub-bab 1.3. Coverage hanya menghitung berapa banyak partisi yang sudah disentuh, bukan apakah partisinya digambar di tempat yang benar atau wakilnya dipilih dengan cerdik.',
      ),

      h2('Partisi untuk kode diskon'),
      p(
        'Kode diskon adalah contoh partisi yang tidak berurutan. Requirement R3.3 versi 1.3 menyebut huruf besar dan kecil tidak dibedakan, sehingga partisinya menjadi empat. Pesanan dibuat dengan satu buku Dasar Pengujian Perangkat Lunak seharga Rp120.000 supaya syarat belanja minimal selalu terpenuhi.',
      ),
      table(
        ['Partisi', 'Wakil', 'Expected', 'Actual'],
        [
          ['Tanpa kode', 'kosong', 'Diterima tanpa potongan', 'Diterima tanpa potongan'],
          ['HEMAT10 persis', '`HEMAT10`', 'Potongan Rp12.000', 'Potongan Rp12.000'],
          [
            'HEMAT10 dengan huruf berbeda',
            '`hemat10`',
            'Potongan Rp12.000',
            'Ditolak, kode tidak dikenal',
          ],
          ['Kode lain', '`DISKON50`', 'Ditolak, kode tidak dikenal', 'Ditolak, kode tidak dikenal'],
        ],
      ),
      code(
        'text',
        `
        tanpa kode -> {"id":2,"subtotal":120000,"potongan":0,"ongkir":15000,"total":135000,"status":"dibuat"}
        HEMAT10 -> {"id":3,"subtotal":120000,"potongan":12000,"ongkir":15000,"total":123000,"status":"dibuat"}
        hemat10 -> {"error":"Kode diskon tidak dikenal"}
        DISKON50 -> {"error":"Kode diskon tidak dikenal"}
        `,
      ),
      p(
        'Partisi ketiga gagal. Perhatikan bahwa partisi itu hanya ada karena requirement versi 1.3 menyebut huruf besar dan kecil tidak dibedakan. Dengan requirement versi 1.2, kamu tidak punya alasan memisahkannya dari partisi "kode lain", dan bug ini tidak akan terlihat. Partisi yang baik lahir dari requirement yang baik.',
      ),

      h2('Beberapa masukan sekaligus'),
      p(
        'Form pendaftaran punya empat masukan, yaitu nama, email, umur, dan password, dan masing-masing punya partisinya sendiri. Kalau semua kombinasinya diuji, jumlahnya meledak. Each Choice coverage memberi jalan keluar. Setiap partisi dari setiap masukan cukup muncul minimal sekali di salah satu test case.',
      ),
      p(
        'Ada satu kebiasaan yang membuat cara ini aman. Gabungkan sebanyak mungkin partisi **valid** dalam satu test case, tetapi taruh hanya **satu** partisi **invalid** per test case. Kalau satu test case berisi umur 10 sekaligus email yang formatnya salah, kamu tidak tahu penolakan mana yang benar-benar bekerja. Bisa jadi pemeriksaan email rusak tetapi tertutupi oleh penolakan umur. Ini bentuk lain dari defect masking yang dibahas di sub-bab 2.1.',
      ),
      table(
        ['Test case', 'Nama', 'Email', 'Umur', 'Password', 'Partisi invalid yang diuji'],
        [
          ['TC-DAFTAR-01', 'Sah', 'Sah dan baru', 'Sah', 'Sah', 'Tidak ada, ini test positif'],
          ['TC-DAFTAR-02', 'Sah', 'Sah dan baru', '10', 'Sah', 'Umur kurang dari 17'],
          ['TC-DAFTAR-03', 'Sah', '`eka@contoh`', 'Sah', 'Sah', 'Format email tidak valid'],
          ['TC-DAFTAR-04', 'Sah', 'Sah dan baru', 'Sah', '`rahasiaaa`', 'Password tanpa angka'],
        ],
      ),

      h2('Rangkuman'),
      ul(
        'EP membagi data menjadi partisi yang diperlakukan sama, lalu menguji satu wakil per partisi.',
        'Partisi dibuat dari requirement, ditambah partisi yang jarang disebut seperti bukan angka, pecahan, dan tidak diisi.',
        'Partisi tidak boleh tumpang tindih dan tidak boleh kosong.',
        'Coverage EP adalah jumlah partisi yang diuji dibagi jumlah seluruh partisi. Seratus persen belum berarti tidak ada bug.',
        'Untuk banyak masukan, pakai Each Choice coverage dan taruh satu partisi invalid per test case.',
        'Bug paling sering bersembunyi di tempat requirement dan aplikasi menggambar batas partisi secara berbeda.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Setelah pemilik toko menjawab bahwa email dengan huruf besar dan kecil yang berbeda dianggap sama, seperti yang dicatat di sub-bab 1.8, Rina membuat empat partisi untuk email di R1.2.',
      ),
      table(
        ['Partisi', 'Wakil', 'Expected'],
        [
          ['Format valid, belum terdaftar', '`eka@contoh.id`', 'Diterima'],
          ['Format tidak valid', '`eka@contoh`', 'Ditolak karena format'],
          [
            'Sudah terdaftar, huruf sama persis',
            '`ayu@contoh.id`',
            'Ditolak karena sudah terdaftar',
          ],
          ['Sudah terdaftar, huruf berbeda', '`Ayu@contoh.id`', 'Ditolak karena sudah terdaftar'],
        ],
      ),
      code(
        'text',
        `
        email baru -> {"id":4,"nama":"Eka","email":"eka@contoh.id"}
        format salah -> {"error":"Data tidak valid","masalah":["format email tidak valid"]}
        sudah ada sama persis -> {"error":"Email sudah terdaftar"}
        sudah ada beda huruf -> {"id":5,"nama":"Ayu","email":"Ayu@contoh.id"}
        `,
      ),
      p(
        'Partisi keempat gagal. Kedai Buku kini punya dua akun yang sebenarnya milik satu kotak masuk, yaitu `ayu@contoh.id` dan `Ayu@contoh.id`. Akibatnya bisa panjang. Email pengaturan ulang password bisa terkirim ke akun yang salah, pesanan Ayu bisa tersebar di dua akun, dan satu orang bisa mendaftar berkali-kali untuk memanfaatkan promo khusus akun baru.',
      ),
      p(
        'Yang menarik, aplikasi sebenarnya punya pemeriksaan email ganda, dan pemeriksaan itu bekerja untuk partisi ketiga. Yang tidak cocok adalah cara aplikasi menggambar batas partisinya. Bagi aplikasi, `Ayu@contoh.id` dan `ayu@contoh.id` berada di partisi berbeda. Bagi pemilik toko, keduanya satu partisi. Persis seperti pakaian krem yang dikira putih.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Hasil partisi umur memperlihatkan hal yang patut dicatat walau tidak melanggar requirement.',
      ),
      code(
        'text',
        `
        umur 17.5 -> {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        umur "30" -> {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        tanpa umur -> {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        `,
      ),
      p(
        'Tiga partisi yang penyebabnya berbeda menghasilkan pesan yang sama persis. Umur 17,5 memang di antara 17 dan 100, sehingga pesan "umur harus 17 sampai 100 tahun" membingungkan. Umur yang tidak diisi juga mendapat pesan yang sama, padahal masalahnya kolom itu kosong. Penolakannya benar, jadi ini bukan bug terhadap R1.3, tetapi layak diajukan sebagai saran perbaikan, misalnya "umur harus berupa bilangan bulat" dan "umur wajib diisi".',
      ),
      p(
        'Pesan untuk `hemat10` juga patut dicermati. "Kode diskon tidak dikenal" adalah pesan yang sama dengan pesan untuk `DISKON50`. Bagi pembeli, pesan itu berbohong, karena kode yang ia ketik sebenarnya dikenal, hanya hurufnya berbeda.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`umur harus 17 sampai 100 tahun` untuk 17,5 atau kolom kosong',
            'Satu pesan dipakai untuk semua alasan penolakan umur',
            'Bukan bug terhadap R1.3. Ajukan saran pesan yang menyebut alasan sebenarnya',
          ],
          [
            '`Kode diskon tidak dikenal` untuk `hemat10`',
            'Perbandingan teks membedakan huruf besar dan kecil',
            'Laporkan sebagai bug terhadap R3.3 versi 1.3',
          ],
          [
            'Pendaftaran `Ayu@contoh.id` berhasil',
            'Pemeriksaan email ganda membedakan huruf besar dan kecil',
            'Laporkan sebagai bug terhadap R1.2 sesuai jawaban pemilik toko',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('EP terlihat sederhana, sehingga kesalahannya sering tidak terasa sampai bug lolos.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya membuat partisi yang disebut requirement',
            'Requirement adalah dasar test',
            'Pecahan, teks, dan kolom kosong tidak pernah diuji, padahal sering dikirim',
          ],
          [
            'Menganggap coverage seratus persen berarti fitur aman',
            'Semua partisi sudah diuji',
            'Partisi umur mencapai seratus persen dan bug umur 17 tetap lolos',
          ],
          [
            'Menggabungkan dua partisi invalid dalam satu test case',
            'Lebih sedikit test case',
            'Satu penolakan menutupi penolakan lain yang mungkin rusak',
          ],
          [
            'Membuat partisi yang tumpang tindih',
            'Pembagiannya terasa wajar',
            'Satu nilai masuk dua partisi, sehingga hasilnya tidak jelas mewakili yang mana',
          ],
          [
            'Memakai pembagian partisi milik aplikasi, bukan milik requirement',
            'Aplikasinya sudah jadi',
            'Bug email ganda justru terjadi karena pembagian aplikasi berbeda dari pembagian pemilik toko',
          ],
        ],
      ),
      p(
        'Baris terakhir adalah inti dari seluruh sub-bab. Tester menggambar partisi dari apa yang **seharusnya**, lalu membandingkannya dengan apa yang **sebenarnya**. Kalau partisi digambar dengan melihat cara aplikasi bekerja, test-nya akan selalu cocok dengan aplikasi, termasuk dengan bug-bugnya.',
      ),
      callout(
        'tip',
        'Cari batas yang digambar dua kali',
        'Setiap kali requirement berkata dua hal dianggap sama, misalnya huruf besar dan kecil, spasi di awal, atau angka nol di depan nomor telepon, jadikan perbedaan itu partisi tersendiri. Di situlah aplikasi paling sering menggambar batas yang berbeda dari requirement.',
      ),

      references(
        {
          label: 'equivalence partitioning',
          href: 'https://glossary.istqb.org/en_US/term/equivalence-partitioning',
          source: 'ISTQB Glossary',
        },
        {
          label: 'coverage',
          href: 'https://glossary.istqb.org/en_US/term/coverage',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 4.2.1 silabusnya membahas EP, coverage, dan Each Choice coverage',
        },
      ),
    ],
  ),
  written(
    'boundary-value-analysis',
    'Boundary Value Analysis',
    11,
    'Menguji tepat di tepi setiap partisi, tempat developer paling sering salah menulis tanda pembanding.',
    [
      p(
        'Di pintu masuk sebuah parkiran gedung tertulis "tinggi maksimal 2,1 meter". Mobil setinggi 1,5 meter jelas lewat, mobil setinggi 3 meter jelas tidak. Pertanyaan yang menarik justru mobil setinggi tepat 2,1 meter. Boleh masuk atau tidak? Penjaganya mungkin ragu, dan palang besinya mungkin dipasang sedikit terlalu rendah. Semua keraguan berkumpul tepat di angka batasnya.',
      ),
      p(
        'Software mengalami hal yang sama, dengan satu perbedaan penting. Di dunia nyata batas sering kabur, sedangkan di kode batas ditulis dengan satu tanda pembanding yang pasti, yaitu `<`, `<=`, `>`, atau `>=`. Salah memilih satu tanda saja menggeser batas satu angka, dan itu persis yang terjadi pada bug umur 17 di Kedai Buku. Sub-bab 2.2 memperlihatkan bahwa equivalence partitioning melewatkan bug itu karena memilih wakil dari tengah partisi. Boundary value analysis sengaja memilih dari tepinya.',
      ),

      terms(
        {
          term: 'boundary value',
          meaning:
            'Nilai paling kecil atau paling besar dari sebuah partisi yang berurutan, dibaca "baundari velyu". Glosarium ISTQB mendefinisikannya persis begitu. Untuk partisi umur 17 sampai 100, boundary value-nya 17 dan 100. Untuk partisi di bawahnya, boundary value terbesarnya 16.',
        },
        {
          term: 'boundary value analysis (BVA)',
          meaning:
            'Teknik black-box yang memakai boundary value sebagai data uji. Disingkat BVA. Silabus ISTQB menyebut alasannya, developer lebih mungkin salah di nilai batas, sehingga defect yang khas ditemukan BVA adalah batas yang bergeser ke atas atau ke bawah, atau batas yang terlupa sama sekali.',
        },
        {
          term: 'ordered partition (partisi berurutan)',
          meaning:
            'Partisi yang nilainya bisa diurutkan dari kecil ke besar, sehingga punya nilai paling kecil dan paling besar. Umur, panjang teks, dan jumlah barang termasuk partisi berurutan. Kode diskon tidak, karena `HEMAT10` dan `DISKON50` tidak punya urutan. BVA hanya bisa dipakai untuk partisi berurutan.',
        },
        {
          term: 'BVA dua nilai',
          meaning:
            'Versi BVA yang menguji setiap boundary value beserta satu tetangga terdekatnya di partisi sebelah. Untuk batas bawah umur, nilainya 16 dan 17. Untuk batas atas, 100 dan 101. Silabus ISTQB menyebutnya *2-value BVA*.',
        },
        {
          term: 'BVA tiga nilai',
          meaning:
            'Versi BVA yang menguji setiap boundary value beserta kedua tetangganya. Untuk batas bawah umur, nilainya 16, 17, dan 18. Untuk batas atas, 99, 100, dan 101. Silabus ISTQB menyebutnya *3-value BVA* dan menyebutnya lebih teliti, karena bisa menemukan defect yang lolos dari versi dua nilai.',
        },
        {
          term: 'off-by-one',
          meaning:
            'Sebutan sehari-hari developer untuk kesalahan meleset satu angka, dibaca "of bai wan". Contohnya menulis `umur <= 17` padahal maksudnya `umur < 17`, sehingga batasnya bergeser satu. Istilah ini bukan istilah ISTQB, tetapi kamu akan sering mendengarnya dari developer, dan BVA adalah teknik yang paling tepat untuk menangkapnya.',
        },
      ),

      h2('Kenapa batas'),
      p(
        'Aturan "minimal 17" bisa ditulis developer dengan beberapa cara yang terlihat mirip. Hanya satu yang benar.',
      ),
      table(
        ['Kode penolakan', 'Yang sebenarnya ditolak', 'Benar untuk "minimal 17"?'],
        [
          ['`umur < 17`', '16 ke bawah', 'Benar'],
          ['`umur <= 17`', '17 ke bawah', 'Salah, 17 ikut ditolak'],
          ['`umur < 18`', '17 ke bawah', 'Salah, 17 ikut ditolak'],
          ['`umur <= 16`', '16 ke bawah', 'Benar, walau ditulis dengan cara lain'],
        ],
      ),
      p(
        'Semua baris di atas menerima umur 30 dengan benar. Perbedaannya hanya terlihat di angka 16, 17, dan 18. Itulah kenapa wakil dari tengah partisi tidak pernah menemukan kesalahan seperti ini, dan kenapa BVA dibuat.',
      ),

      h2('BVA dua nilai dan tiga nilai'),
      p(
        'Untuk R1.3, partisinya ada tiga yang berurutan, yaitu kurang dari 17, 17 sampai 100, dan lebih dari 100. Batasnya ada di dua tempat, sehingga data ujinya seperti berikut.',
      ),
      table(
        ['Versi', 'Di batas bawah', 'Di batas atas', 'Jumlah test case'],
        [
          ['BVA dua nilai', '16, 17', '100, 101', '4'],
          ['BVA tiga nilai', '16, 17, 18', '99, 100, 101', '6'],
        ],
      ),
      p(
        'Kenapa versi tiga nilai lebih teliti? Silabus ISTQB memberi contoh yang bisa diterjemahkan ke Kedai Buku. Andaikan developer salah menulis pemeriksaan batas atas menjadi "terima hanya kalau umur sama dengan 100", bukan "terima kalau umur paling banyak 100". BVA dua nilai mencoba 100, yang diterima, dan 101, yang ditolak. Keduanya cocok dengan expected result, sehingga kesalahan lolos. BVA tiga nilai ikut mencoba 99, yang seharusnya diterima tetapi ditolak, sehingga kesalahannya ketahuan. Contoh ini hanya untuk menjelaskan, kode Kedai Buku tidak punya kesalahan ini.',
      ),
      callout(
        'info',
        'Pilih versi sesuai risikonya',
        'BVA tiga nilai butuh lebih banyak test case. Untuk batas yang menyangkut uang, akses, atau keamanan, pakai tiga nilai. Untuk batas yang akibatnya kecil, dua nilai biasanya cukup. Keputusan seperti ini adalah penerapan risk-based testing dari sub-bab 1.3.',
      ),

      h2('Batas yang tersembunyi di requirement'),
      p(
        'Tidak semua batas berbentuk angka di requirement. "Nama 2 sampai 50 karakter" dan "password 8 sampai 64 karakter" juga punya batas, hanya saja batasnya ada pada panjang teks. Cara menurunkan data ujinya sama.',
      ),
      table(
        ['Requirement', 'Data yang diuji', 'BVA tiga nilai'],
        [
          ['R1.1 nama 2 sampai 50 karakter', 'Panjang nama', '1, 2, 3, 49, 50, 51'],
          ['R1.3 umur 17 sampai 100', 'Umur', '16, 17, 18, 99, 100, 101'],
          ['R1.4 password 8 sampai 64 karakter', 'Panjang password', '7, 8, 9, 63, 64, 65'],
          ['R3.1 jumlah tiap buku 1 sampai 10', 'Jumlah', '0, 1, 2, 9, 10, 11'],
        ],
      ),
      p(
        'Membuat teks sepanjang 64 atau 65 karakter dengan tangan mudah salah hitung. Di studi kasus, Rina membuatnya dengan perintah kecil sehingga panjangnya pasti. Baris R3.1 sengaja belum dijalankan di sub-bab ini. Jumlah barang punya cerita tersendiri yang dibahas di sub-bab 3.3, tentang pemeriksaan di form yang tidak ikut ada di server.',
      ),

      h2('Batas yang tidak bisa dicapai'),
      p(
        'Requirement R3.3 menyebut kode HEMAT10 berlaku untuk belanja minimal Rp100.000. Secara BVA, data ujinya subtotal Rp99.999, Rp100.000, dan Rp100.001. Masalahnya, harga buku di Kedai Buku adalah Rp45.000, Rp85.000, Rp120.000, dan Rp150.000. Rina menghitung seluruh kombinasi yang mungkin dibentuk dari katalog dan stoknya.',
      ),
      code(
        'text',
        `
        100000 bisa dicapai? false
        terdekat di bawah 100000: 90000  terdekat di atas: 120000
        `,
        {
          caption:
            'Hasil skrip kecil yang mencoba semua kombinasi jumlah dari keempat buku yang stoknya ada.',
        },
      ),
      p(
        'Subtotal tepat Rp100.000 mustahil dibentuk lewat pesanan sungguhan. Batasnya tetap ada di kode, tetapi tidak bisa diuji di level sistem dengan data yang tersedia. Ada tiga jalan keluar, dan tester yang baik menyebutnya terang-terangan, bukan diam-diam melewatinya.',
      ),
      ul(
        '**Minta test di level komponen.** Developer menguji fungsi perhitungan potongan langsung dengan angka 99.999, 100.000, dan 100.001, seperti contoh `node --test` di sub-bab 1.5.',
        '**Siapkan test data khusus.** Di environment uji, tambahkan buku seharga Rp100.000 atau Rp50.000. Cara menyiapkan data seperti ini dibahas di Bab 3.',
        '**Catat sebagai keterbatasan.** Kalau keduanya tidak mungkin, tulis di laporan bahwa batas Rp100.000 hanya diuji dengan Rp90.000 dan Rp120.000, beserta alasannya.',
      ),

      h2('Rangkuman'),
      ul(
        'BVA menguji tepat di tepi partisi berurutan, karena di situlah tanda pembanding paling sering salah tulis.',
        'BVA dua nilai menguji batas dan satu tetangganya. BVA tiga nilai menguji batas dan kedua tetangganya, dan lebih teliti.',
        'Batas juga ada pada panjang teks, bukan hanya pada angka di requirement.',
        'Ada batas yang tidak bisa dicapai lewat aplikasi. Tangani dengan test komponen, test data khusus, atau catatan keterbatasan yang jujur.',
        'BVA melengkapi EP, bukan menggantikannya. EP memastikan setiap partisi diwakili, BVA memastikan tepinya tepat.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina menjalankan BVA tiga nilai untuk umur, panjang password, dan panjang nama di form pendaftaran Kedai Buku 1.4.2. Teks panjang dibuat dengan perintah `node -e` supaya panjangnya pasti. Contohnya, password 65 karakter dibuat dari 64 huruf a ditambah angka 1, sehingga tetap memenuhi syarat memuat angka.',
      ),
      code(
        'text',
        `
        umur 16 -> {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        umur 17 -> {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        umur 18 -> {"id":6,"nama":"Fajar","email":"fajar18@contoh.id"}
        umur 99 -> {"id":7,"nama":"Fajar","email":"fajar99@contoh.id"}
        umur 100 -> {"id":8,"nama":"Fajar","email":"fajar100@contoh.id"}
        umur 101 -> {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}

        password 7 karakter -> {"error":"Data tidak valid","masalah":["password minimal 8 karakter dan memuat angka"]}
        password 8 karakter -> {"id":9,"nama":"Gita","email":"gita8@contoh.id"}
        password 9 karakter -> {"id":10,"nama":"Gita","email":"gita9@contoh.id"}
        password 63 karakter -> {"id":11,"nama":"Gita","email":"gita63@contoh.id"}
        password 64 karakter -> {"id":12,"nama":"Gita","email":"gita64@contoh.id"}
        password 65 karakter -> {"id":13,"nama":"Gita","email":"gita65@contoh.id"}

        nama 1 karakter -> {"error":"Data tidak valid","masalah":["nama harus 2 sampai 50 karakter"]}
        nama 2 karakter -> {"id":14,"nama":"BB","email":"nama2@contoh.id"}
        nama 3 karakter -> {"id":15,"nama":"BBB","email":"nama3@contoh.id"}
        nama 49 karakter -> {"id":16,"nama":"BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB","email":"nama49@contoh.id"}
        nama 50 karakter -> {"id":17,"nama":"BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB","email":"nama50@contoh.id"}
        nama 51 karakter -> {"error":"Data tidak valid","masalah":["nama harus 2 sampai 50 karakter"]}
        `,
      ),
      p(
        'Delapan belas test case, dua gagal. Umur 17 ditolak padahal seharusnya diterima, inilah bug yang lolos dari EP di sub-bab 2.2. Password 65 karakter diterima padahal seharusnya ditolak, karena batas atas 64 sama sekali tidak diperiksa. Ini jenis defect kedua yang disebut silabus ISTQB, yaitu batas yang terlupa sama sekali, bukan hanya bergeser.',
      ),
      p(
        'Batas nama bekerja sempurna di keempat sisinya. Hasil seperti ini sama pentingnya untuk dilaporkan. Laporan yang hanya menyebut yang gagal tidak memberi tahu pemilik toko bagian mana yang sudah terbukti aman.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Bug batas atas password adalah contoh failure yang tidak memunculkan pesan apa pun. Yang perlu dibaca justru keberhasilannya.',
      ),
      code(
        'text',
        `
        password 65 karakter -> {"id":13,"nama":"Gita","email":"gita65@contoh.id"}
        `,
      ),
      p(
        'Akun berhasil dibuat dengan id 13. Tidak ada tulisan merah, tidak ada pesan error. Kalau tester hanya mencari pesan error, test ini tercatat lulus. Padahal pesan error untuk password yang terlalu pendek ada, `password minimal 8 karakter dan memuat angka`, dan pesan itu sendiri sudah memberi petunjuk. Ia hanya menyebut "minimal 8", tidak menyebut maksimal 64. Pesan error yang hanya menyebut satu sisi aturan sering menjadi tanda bahwa sisi lainnya memang tidak diperiksa.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`umur harus 17 sampai 100 tahun` untuk umur 17',
            'Batas bawah bergeser satu, kode memakai `<=` untuk penolakan',
            'Laporkan sebagai bug terhadap R1.3',
          ],
          [
            'Akun dibuat untuk password 65 karakter',
            'Batas atas panjang password tidak diperiksa sama sekali',
            'Laporkan sebagai bug terhadap R1.4',
          ],
          [
            '`password minimal 8 karakter dan memuat angka` tanpa menyebut maksimal',
            'Pesan hanya mencerminkan pemeriksaan yang ada di kode',
            'Sertakan sebagai petunjuk di laporan bug R1.4',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'BVA tampak mekanis, tetapi kesalahannya biasanya terjadi saat menentukan di mana batasnya.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menguji batas bawah',
            'Batas atas jarang dipakai orang',
            'Bug password 65 karakter justru ada di batas atas',
          ],
          [
            'Menguji tepat di batas tanpa tetangganya',
            'Batasnya kan sudah dicoba',
            'Kesalahan `<=` dan `<` baru terlihat kalau nilai di kedua sisinya ikut diuji',
          ],
          [
            'Menghitung panjang teks dengan mata',
            'Hanya perlu mengetik 65 huruf',
            'Mudah meleset satu, persis jenis kesalahan yang sedang dicari. Buat dengan perintah',
          ],
          [
            'Memakai BVA untuk data yang tidak berurutan',
            'Semua data punya batas',
            'Kode diskon tidak punya urutan. Untuk data seperti itu pakai EP',
          ],
          [
            'Diam-diam melewati batas yang tidak bisa dicapai',
            'Toh tidak bisa diuji',
            'Batas itu tetap ada di kode. Minta test komponen atau catat keterbatasannya',
          ],
        ],
      ),
      p(
        'Baris ketiga sering dianggap remeh. Tester yang mencari kesalahan meleset satu angka, lalu sendiri meleset satu huruf saat membuat data ujinya, akan menyimpulkan sebaliknya dari kenyataan. Teks 64 karakter yang ternyata 63 akan lulus, dan bug-nya tetap tersembunyi dengan stempel "sudah diuji".',
      ),
      callout(
        'tip',
        'Tulis data uji BVA di samping requirement-nya',
        'Begitu membaca angka batas di requirement, tulis langsung enam nilainya, yaitu batas dan kedua tetangganya di setiap sisi. Kebiasaan ini membuat BVA tidak pernah terlupa, dan membuat pertanyaan seperti "64 itu masih boleh atau tidak" muncul sejak awal.',
      ),

      references(
        {
          label: 'boundary value analysis',
          href: 'https://glossary.istqb.org/en_US/term/boundary-value-analysis',
          source: 'ISTQB Glossary',
        },
        {
          label: 'boundary value',
          href: 'https://glossary.istqb.org/en_US/term/boundary-value',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 4.2.2 silabusnya membahas BVA dua nilai dan tiga nilai beserta contoh kenapa tiga nilai lebih teliti',
        },
      ),
    ],
  ),
  written(
    'decision-table',
    'Decision Table',
    10,
    'Menguji aturan yang hasilnya bergantung pada gabungan beberapa syarat, tanpa ada kombinasi yang terlewat.',
    [
      p(
        'Aturan diskon dan ongkir Kedai Buku versi 1.3 terdengar sederhana kalau dibaca satu per satu. Kode HEMAT10 memberi potongan 10 persen untuk belanja minimal Rp100.000, potongannya paling banyak Rp25.000, belanja di bawah Rp100.000 dengan kode itu ditolak, dan ongkir gratis kalau belanja sesudah potongan minimal Rp150.000. Masing-masing jelas.',
      ),
      p(
        'Kesulitannya muncul ketika aturan-aturan itu bertemu. Pembeli yang belanja Rp165.000 dengan kode HEMAT10 mendapat potongan, tetapi apakah ia masih dapat gratis ongkir? Pembeli yang belanja Rp255.000 mendapat potongan berapa? Setiap pertanyaan seperti ini adalah gabungan beberapa syarat, dan bug paling sering bersembunyi di gabungan yang tidak terpikirkan siapa pun. Decision table, dibaca "disisyen teibel", adalah cara menuliskan semua gabungan itu supaya tidak ada yang terlewat.',
      ),

      terms(
        {
          term: 'decision table',
          meaning:
            'Tabel yang mencatat bagaimana gabungan beberapa syarat menghasilkan tindakan yang berbeda. Barisnya berisi syarat dan tindakan, kolomnya berisi aturan. Silabus ISTQB menyebutnya cara efektif mencatat logika rumit seperti aturan bisnis. Teknik testing yang memakainya disebut *decision table testing*.',
        },
        {
          term: 'condition (syarat)',
          meaning:
            'Pertanyaan ya atau tidak yang memengaruhi hasil, dibaca "kondisyen". Contohnya "apakah kode HEMAT10 dipakai" dan "apakah subtotal minimal Rp100.000". Di tabel, jawaban ya ditulis T dari kata *true*, dan jawaban tidak ditulis F dari kata *false*.',
        },
        {
          term: 'action (tindakan)',
          meaning:
            'Apa yang dilakukan sistem sebagai akibat gabungan syarat, dibaca "eksyen". Contohnya "beri potongan 10 persen" atau "kenakan ongkir Rp15.000". Di tabel, tindakan yang harus terjadi ditandai X, dan yang tidak terjadi dibiarkan kosong.',
        },
        {
          term: 'rule (aturan)',
          meaning:
            'Satu kolom di decision table, yaitu satu gabungan unik dari jawaban syarat beserta tindakan yang diharapkan. Setiap aturan yang mungkin terjadi menjadi satu coverage item, sehingga satu aturan biasanya menjadi satu test case.',
        },
        {
          term: 'tanda strip dan N/A',
          meaning:
            'Dua tanda khusus di decision table. Strip (–) artinya jawaban syarat itu tidak memengaruhi hasil, misalnya batas potongan Rp25.000 tidak penting kalau pesanannya sudah ditolak. `N/A`, singkatan dari *not applicable*, artinya gabungan itu mustahil terjadi, sehingga tidak perlu diuji.',
        },
        {
          term: 'infeasible combination',
          meaning:
            'Gabungan syarat yang tidak mungkin terjadi di dunia nyata, dibaca "infisibel". Contohnya potongan lebih dari Rp25.000 sementara belanja sesudah potongan kurang dari Rp150.000. Potongan di atas Rp25.000 hanya terjadi kalau subtotal lebih dari Rp250.000, dan subtotal sebesar itu dikurangi Rp25.000 masih jauh di atas Rp150.000. Gabungan seperti ini dibuang dari tabel.',
        },
      ),

      h2('Syarat dan tindakan untuk diskon dan ongkir'),
      p(
        'Langkah pertama adalah menuliskan semua syarat yang memengaruhi hasil, lalu semua tindakan yang mungkin terjadi. Keduanya diambil dari R3.3 dan R3.4 versi 1.3.',
      ),
      table(
        ['Kode', 'Syarat', 'Kode', 'Tindakan'],
        [
          ['S1', 'Kode HEMAT10 dipakai', 'T1', 'Tolak dengan pesan batas belanja'],
          ['S2', 'Subtotal minimal Rp100.000', 'T2', 'Potongan 10 persen dari subtotal'],
          ['S3', 'Sepuluh persen subtotal lebih dari Rp25.000', 'T3', 'Potongan Rp25.000'],
          ['S4', 'Subtotal dikurangi potongan minimal Rp150.000', 'T4', 'Ongkir Rp15.000'],
          ['', '', 'T5', 'Ongkir gratis'],
        ],
      ),
      p(
        'Empat syarat ya atau tidak berarti ada 16 gabungan kalau ditulis lengkap. Silabus ISTQB menyebut tabel bisa disederhanakan dengan membuang gabungan yang mustahil, dan dengan menggabungkan kolom yang syaratnya tidak memengaruhi hasil. Hasilnya enam aturan yang mungkin terjadi.',
      ),

      h2('Tabelnya'),
      table(
        ['', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6'],
        [
          ['S1 Kode HEMAT10 dipakai', 'F', 'F', 'T', 'T', 'T', 'T'],
          ['S2 Subtotal minimal Rp100.000', '–', '–', 'F', 'T', 'T', 'T'],
          ['S3 Sepuluh persen lebih dari Rp25.000', '–', '–', '–', 'F', 'F', 'T'],
          ['S4 Sesudah potongan minimal Rp150.000', 'F', 'T', '–', 'F', 'T', 'T'],
          ['T1 Tolak dengan pesan', '', '', 'X', '', '', ''],
          ['T2 Potongan 10 persen', '', '', '', 'X', 'X', ''],
          ['T3 Potongan Rp25.000', '', '', '', '', '', 'X'],
          ['T4 Ongkir Rp15.000', 'X', '', '', 'X', '', ''],
          ['T5 Ongkir gratis', '', 'X', '', '', 'X', 'X'],
        ],
        'Decision table R3.3 dan R3.4 versi 1.3. Gabungan S3 benar dengan S4 salah tidak muncul karena mustahil.',
      ),
      p(
        'Baca tabel per kolom. Aturan A3, misalnya, berbunyi "kode HEMAT10 dipakai dan subtotal di bawah Rp100.000, maka pesanan ditolak dengan pesan". Syarat S3 dan S4 diberi strip karena keduanya tidak penting begitu pesanannya ditolak.',
      ),
      callout(
        'info',
        'Menyusun tabel sudah merupakan testing',
        'Silabus ISTQB menyebut salah satu kekuatan decision table adalah membantu menemukan celah dan pertentangan di requirement. Kolom A3 tidak bisa diisi dengan requirement versi 1.2, karena versi itu tidak menyebut apa yang terjadi di bawah Rp100.000. Kolom kosong di tabel adalah pertanyaan untuk product owner, persis seperti yang diajukan Rina di sub-bab 1.7.',
      ),

      h2('Memilih data uji untuk tiap aturan'),
      p(
        'Setiap aturan membutuhkan satu pesanan konkret yang dibentuk dari katalog Kedai Buku. Hati-hati di bagian ini. Satu aturan sering mencakup banyak kemungkinan pesanan, dan tidak semuanya sama tajam untuk menemukan bug.',
      ),
      p(
        'Ambil aturan A4, yaitu kode dipakai, subtotal minimal Rp100.000, dan belanja sesudah potongan di bawah Rp150.000. Satu buku Dasar Pengujian Perangkat Lunak seharga Rp120.000 memenuhi aturan ini. Pesanan Rp165.000 dari buku yang sama ditambah satu Kumpulan Cerpen Senja juga memenuhi. Bedanya, pesanan Rp120.000 di bawah Rp150.000 baik sebelum maupun sesudah potongan, sehingga tidak bisa membedakan dua tafsiran aturan ongkir. Pesanan Rp165.000 berada di atas Rp150.000 sebelum potongan dan di bawahnya sesudah potongan. Hanya pesanan inilah yang bisa membuktikan apakah aplikasi menghitung ongkir dari angka yang benar.',
      ),
      table(
        ['Aturan', 'Pesanan', 'Subtotal', 'Expected potongan', 'Expected ongkir', 'Expected total'],
        [
          ['A1', '1 Kumpulan Cerpen Senja, tanpa kode', 'Rp45.000', 'Rp0', 'Rp15.000', 'Rp60.000'],
          ['A2', '1 Atlas Nusantara, tanpa kode', 'Rp150.000', 'Rp0', 'Rp0', 'Rp150.000'],
          ['A3', '1 Kumpulan Cerpen Senja, HEMAT10', 'Rp45.000', 'Ditolak', 'Ditolak', 'Ditolak'],
          [
            'A4',
            '1 Dasar Pengujian dan 1 Kumpulan Cerpen, HEMAT10',
            'Rp165.000',
            'Rp16.500',
            'Rp15.000',
            'Rp163.500',
          ],
          ['A5', '2 Belajar SQL dari Nol, HEMAT10', 'Rp170.000', 'Rp17.000', 'Rp0', 'Rp153.000'],
          ['A6', '3 Belajar SQL dari Nol, HEMAT10', 'Rp255.000', 'Rp25.000', 'Rp0', 'Rp230.000'],
        ],
      ),
      p(
        'Perhatikan juga pilihan untuk A2. Atlas Nusantara seharga tepat Rp150.000 sekaligus menguji batas gratis ongkir, sehingga satu test case memeriksa aturan decision table dan boundary value dari sub-bab 2.3 sekaligus.',
      ),

      h2('Coverage decision table'),
      p(
        'Menurut silabus ISTQB, coverage item decision table adalah kolom berisi gabungan yang mungkin terjadi. Coverage-nya jumlah kolom yang sudah diuji dibagi jumlah seluruh kolom yang mungkin. Tabel di atas punya enam kolom, sehingga enam test case di atas mencapai coverage seratus persen.',
      ),
      p(
        'Silabus juga mengingatkan bahwa jumlah aturan tumbuh berlipat setiap kali satu syarat ditambahkan. Empat syarat memberi 16 gabungan, sepuluh syarat memberi 1.024. Untuk aturan sebesar itu, pakai tabel yang sudah disederhanakan, atau pilih aturan berdasarkan risiko.',
      ),

      h2('Rangkuman'),
      ul(
        'Decision table mencatat bagaimana gabungan syarat menghasilkan tindakan, satu kolom untuk satu aturan.',
        'Syarat ditulis T atau F, tindakan yang terjadi ditandai X, strip berarti tidak berpengaruh, dan gabungan yang mustahil dibuang.',
        'Menyusun tabel sudah termasuk testing, karena kolom yang tidak bisa diisi adalah celah di requirement.',
        'Untuk setiap aturan, pilih data uji yang paling tajam, yaitu yang bisa membedakan tafsiran yang berbeda.',
        'Coverage-nya jumlah kolom yang diuji dibagi jumlah kolom yang mungkin. Jumlah kolom tumbuh berlipat setiap syarat bertambah.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina menjalankan keenam aturan pada Kedai Buku 1.4.2 dengan database yang masih segar, ditambah pesanan Rp120.000 sebagai pembanding untuk aturan A4.',
      ),
      code(
        'text',
        `
        A1  {"id":2,"subtotal":45000,"potongan":0,"ongkir":15000,"total":60000,"status":"dibuat"}
        A2  {"id":3,"subtotal":150000,"potongan":0,"ongkir":0,"total":150000,"status":"dibuat"}
        A3  {"id":4,"subtotal":45000,"potongan":0,"ongkir":15000,"total":60000,"status":"dibuat"}
        A4  {"id":5,"subtotal":120000,"potongan":12000,"ongkir":15000,"total":123000,"status":"dibuat"}
        A5  {"id":6,"subtotal":170000,"potongan":17000,"ongkir":0,"total":153000,"status":"dibuat"}
        A4  {"id":7,"subtotal":165000,"potongan":16500,"ongkir":0,"total":148500,"status":"dibuat"}
        A6  {"id":8,"subtotal":255000,"potongan":25500,"ongkir":0,"total":229500,"status":"dibuat"}
        `,
        {
          caption:
            'Baris A4 pertama memakai pesanan Rp120.000, baris A4 kedua memakai pesanan Rp165.000.',
        },
      ),
      table(
        ['Aturan', 'Expected', 'Actual', 'Hasil'],
        [
          ['A1', 'Ongkir Rp15.000, total Rp60.000', 'Sama', 'Lulus'],
          ['A2', 'Ongkir gratis, total Rp150.000', 'Sama', 'Lulus'],
          [
            'A3',
            'Ditolak dengan pesan batas belanja',
            'Diterima, potongan Rp0, tanpa pesan',
            'Gagal',
          ],
          ['A4 dengan Rp120.000', 'Potongan Rp12.000, ongkir Rp15.000', 'Sama', 'Lulus'],
          [
            'A4 dengan Rp165.000',
            'Ongkir Rp15.000, total Rp163.500',
            'Ongkir Rp0, total Rp148.500',
            'Gagal',
          ],
          ['A5', 'Potongan Rp17.000, ongkir gratis', 'Sama', 'Lulus'],
          [
            'A6',
            'Potongan Rp25.000, total Rp230.000',
            'Potongan Rp25.500, total Rp229.500',
            'Gagal',
          ],
        ],
      ),
      p(
        'Tiga aturan gagal, dan ketiganya bug yang berbeda. A3 gagal karena aplikasi tidak menolak kode di bawah batas belanja. A4 dengan Rp165.000 gagal karena ongkir dihitung dari subtotal sebelum potongan. A6 gagal karena batas potongan Rp25.000 tidak diterapkan sama sekali.',
      ),
      p(
        'Perhatikan baris A4 dengan Rp120.000. Ia lulus, dan seandainya Rina hanya memakai data itu, coverage decision table tetap tercatat seratus persen sementara bug ongkir lolos. Teknik memberi tahu aturan mana yang harus diuji. Ketajaman memilih data di dalam aturan itulah yang memberi tahu apakah test-nya benar-benar bisa menemukan bug.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Tidak satu pun dari tiga kegagalan di atas memunculkan pesan error. Ketiganya berupa angka yang salah di balasan yang tampak berhasil.',
      ),
      code(
        'text',
        `
        {"id":4,"subtotal":45000,"potongan":0,"ongkir":15000,"total":60000,"status":"dibuat"}
        {"id":7,"subtotal":165000,"potongan":16500,"ongkir":0,"total":148500,"status":"dibuat"}
        {"id":8,"subtotal":255000,"potongan":25500,"ongkir":0,"total":229500,"status":"dibuat"}
        `,
      ),
      p(
        'Bug yang menyangkut perhitungan uang hampir selalu terlihat seperti ini. Status `dibuat`, tidak ada tulisan error, dan angkanya masuk akal kalau dilihat sekilas. Selisih Rp500 di pesanan A6 atau Rp15.000 di pesanan A4 hanya terlihat oleh orang yang sudah menghitung expected result-nya lebih dulu. Itulah kenapa kolom expected di decision table ditulis sebagai angka persis, bukan "potongan diterapkan".',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`potongan` 0 untuk HEMAT10 di subtotal Rp45.000',
            'Kode memberi potongan nol diam-diam, tidak menolak',
            'Laporkan sebagai bug terhadap R3.3 versi 1.3',
          ],
          [
            '`ongkir` 0 untuk belanja sesudah potongan Rp148.500',
            'Gratis ongkir dihitung dari subtotal sebelum potongan',
            'Laporkan sebagai bug terhadap R3.4 versi 1.3',
          ],
          [
            '`potongan` 25500 untuk subtotal Rp255.000',
            'Batas potongan paling banyak Rp25.000 tidak diterapkan',
            'Laporkan sebagai bug terhadap R3.3, berlaku di versi 1.2 maupun 1.3',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Decision table paling sering gagal bukan karena tabelnya salah gambar, melainkan karena data ujinya kurang tajam.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menguji setiap syarat sendiri-sendiri',
            'Setiap aturan sudah diuji',
            'Bug ongkir hanya muncul saat diskon dan ongkir bertemu',
          ],
          [
            'Memilih data paling mudah untuk setiap kolom',
            'Data itu memenuhi aturannya',
            'Pesanan Rp120.000 memenuhi A4 tetapi tidak bisa menemukan bug ongkir',
          ],
          [
            'Menulis expected result "potongan diterapkan"',
            'Potongannya memang ada',
            'Selisih Rp500 di A6 lolos karena tidak ada angka pembanding',
          ],
          [
            'Menulis tabel lengkap 16 kolom tanpa membuang yang mustahil',
            'Biar benar-benar lengkap',
            'Waktu habis memikirkan pesanan yang tidak mungkin ada',
          ],
          [
            'Mengisi kolom yang requirement-nya kosong dengan tebakan',
            'Tabelnya harus penuh',
            'Tebakan itu menjadi expected result palsu. Kolom kosong adalah pertanyaan untuk product owner',
          ],
        ],
      ),
      p(
        'Baris kedua adalah pelajaran utama sub-bab ini. Decision table menjamin tidak ada gabungan syarat yang terlewat, tetapi tidak menjamin data yang kamu pilih untuk setiap gabungan cukup tajam. Untuk setiap kolom, tanyakan apakah ada tafsiran lain dari aturan itu, lalu pilih data yang hasilnya berbeda menurut kedua tafsiran.',
      ),
      callout(
        'tip',
        'Hitung expected result sebelum menjalankan',
        'Tulis angka potongan, ongkir, dan total di tabel sebelum menekan tombol pesan. Kalau kamu menghitungnya sesudah melihat hasil aplikasi, pikiranmu cenderung mencari alasan kenapa angka aplikasi masuk akal, dan selisih kecil terlewat.',
      ),

      references(
        {
          label: 'decision table testing',
          href: 'https://glossary.istqb.org/en_US/term/decision-table-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 4.2.3 silabusnya membahas notasi, penyederhanaan, dan coverage decision table',
        },
      ),
    ],
  ),
  written(
    'state-transition',
    'State Transition Testing',
    10,
    'Menguji sesuatu yang perilakunya bergantung pada keadaan sebelumnya, seperti status pesanan, termasuk perpindahan yang seharusnya mustahil.',
    [
      p(
        'Seorang pembeli Kedai Buku membatalkan pesanannya sehari setelah bukunya dikirim. Aplikasi menerima pembatalan itu. Uangnya dikembalikan, stok buku di sistem bertambah lagi, padahal bukunya sudah berada di tangan kurir. Gudang sekarang mencatat satu buku yang tidak ada, dan toko kehilangan uang sekaligus barangnya.',
      ),
      p(
        'Bug seperti ini tidak bisa ditemukan dengan menguji satu masukan saja. Tombol batal yang sama bekerja dengan benar untuk pesanan berstatus dibuat, dan seharusnya ditolak untuk pesanan berstatus dikirim. Hasilnya bergantung pada keadaan pesanan sebelum tombol itu ditekan. Untuk perilaku seperti ini, teknik yang dipakai adalah state transition testing.',
      ),
      p(
        'Bayangkan lampu lalu lintas. Dari merah ia menjadi hijau, dari hijau menjadi kuning, dari kuning menjadi merah. Lampu yang tiba-tiba melompat dari hijau langsung ke merah membuat pengendara terkejut, walau ketiga warnanya sendiri tidak salah. Yang salah adalah perpindahannya. Analogi ini berhenti di satu titik. Lampu berganti karena waktu, sedangkan status pesanan berganti karena tindakan orang atau sistem, dan tindakan itulah yang harus diperiksa boleh atau tidaknya.',
      ),

      terms(
        {
          term: 'state (keadaan)',
          meaning:
            'Kondisi sesuatu pada satu waktu yang menentukan apa yang boleh terjadi berikutnya, dibaca "steit". Pesanan Kedai Buku punya lima state, yaitu dibuat, dibayar, dikirim, selesai, dan dibatalkan.',
        },
        {
          term: 'transition (perpindahan)',
          meaning:
            'Perubahan dari satu state ke state lain, dibaca "transisyen". Contohnya pesanan berpindah dari dibayar ke dikirim. Silabus ISTQB menyebut perpindahan dianggap terjadi seketika.',
        },
        {
          term: 'event, guard condition, dan action',
          meaning:
            'Tiga bagian yang bisa menempel pada sebuah perpindahan. Event adalah pemicunya, misalnya pembeli menekan tombol batal. Guard condition adalah syarat tambahan, misalnya "selama belum dikirim". Action adalah akibat yang dikerjakan sistem, misalnya mengembalikan stok. Silabus ISTQB menuliskannya dengan pola `event [guard] / action`.',
        },
        {
          term: 'state diagram',
          meaning:
            'Gambar yang memperlihatkan semua state beserta perpindahan yang sah di antaranya, dibaca "steit daiagram". Kotak atau lingkaran mewakili state, garis berpanah mewakili perpindahan. Diagram mudah dibaca, tetapi hanya menampilkan perpindahan yang sah.',
        },
        {
          term: 'state table',
          meaning:
            'Tabel yang setara dengan state diagram. Barisnya state, kolomnya event, dan setiap sel berisi state tujuan. Silabus ISTQB menyebut keunggulannya, perpindahan yang tidak sah terlihat jelas sebagai sel kosong. Sel kosong itulah yang paling sering dilupakan saat menguji.',
        },
        {
          term: 'valid transition dan invalid transition',
          meaning:
            'Valid transition adalah perpindahan yang diizinkan requirement, misalnya dibuat ke dibayar. Invalid transition adalah perpindahan yang seharusnya ditolak, misalnya dikirim ke dibatalkan. Bug pembatalan di awal sub-bab ini adalah invalid transition yang ternyata diterima.',
        },
        {
          term: 'defect masking',
          meaning:
            'Keadaan ketika satu defect menutupi defect lain sehingga yang kedua tidak terdeteksi, dibaca "difek masking". Silabus ISTQB menyarankan menguji hanya satu invalid transition per test case untuk menghindarinya. Kalau satu test mencoba dua perpindahan tidak sah berturut-turut, penolakan yang pertama menghentikan test sebelum yang kedua sempat dicoba.',
        },
      ),

      h2('Status pesanan sebagai keadaan'),
      p(
        'Acceptance criteria R4 yang disusun di sub-bab 1.8 sudah berbentuk aturan perpindahan. Kalau digambar sebagai state diagram, bentuknya seperti ini.',
      ),
      code(
        'text',
        `
        [dibuat] ---bayar---> [dibayar] ---kirim---> [dikirim] ---terima---> [selesai]
            |                     |
            +---batal---+         +---batal---+
                        |                     |
                        v                     |
                  [dibatalkan] <--------------+

        batal [belum dikirim] / kembalikan stok
        `,
        {
          caption:
            'Lima state dan lima perpindahan sah. Baris terakhir memakai pola event, guard, dan action dari silabus ISTQB.',
        },
      ),
      p(
        'Diagram ini enak dibaca, tetapi ia diam soal perpindahan yang tidak boleh terjadi. Ia tidak menggambar garis dari dikirim ke dibatalkan, dan tidak ada yang mengingatkan bahwa garis itu harus dicoba juga. Untuk itulah state table dipakai.',
      ),

      h2('State table, tempat perpindahan terlarang terlihat'),
      p(
        'Di Kedai Buku, event-nya adalah permintaan pindah ke status tertentu. State table-nya berisi lima baris dan empat kolom. Sel bertuliskan nama status adalah perpindahan sah. Sel bertanda strip adalah perpindahan yang harus ditolak.',
      ),
      table(
        ['State sekarang', 'Minta dibayar', 'Minta dikirim', 'Minta selesai', 'Minta dibatalkan'],
        [
          ['dibuat', 'dibayar', '–', '–', 'dibatalkan'],
          ['dibayar', '–', 'dikirim', '–', 'dibatalkan'],
          ['dikirim', '–', '–', 'selesai', '–'],
          ['selesai', '–', '–', '–', '–'],
          ['dibatalkan', '–', '–', '–', '–'],
        ],
        'State table R4. Lima sel sah, lima belas sel yang harus ditolak.',
      ),
      p(
        'Dari dua puluh sel, hanya lima yang sah. Lima belas sisanya adalah perpindahan yang harus ditolak. Diagram hanya mengingatkanmu pada lima yang pertama. Tabel memaksamu melihat kelima belas lainnya.',
      ),

      h2('Tiga kriteria coverage'),
      p(
        'Silabus ISTQB membahas tiga cara mengukur seberapa lengkap state transition testing, dari yang paling lemah sampai yang paling kuat.',
      ),
      table(
        ['Kriteria', 'Yang harus disentuh', 'Untuk pesanan Kedai Buku'],
        [
          [
            'All states coverage',
            'Setiap state minimal sekali',
            '5 state. Bisa tercapai dengan dua test tanpa pernah mencoba pembatalan dari dibayar',
          ],
          [
            'Valid transitions coverage',
            'Setiap perpindahan sah minimal sekali. Disebut juga 0-switch coverage',
            '5 perpindahan sah. Kriteria yang paling umum dipakai',
          ],
          [
            'All transitions coverage',
            'Semua perpindahan sah dan percobaan semua perpindahan tidak sah',
            '5 sah ditambah 15 tidak sah, total 20',
          ],
        ],
      ),
      p(
        'Silabus menyebut valid transitions coverage sebagai kriteria yang paling banyak dipakai, dan all transitions coverage sebagai syarat minimum untuk software yang menyangkut keselamatan. Untuk status pesanan yang menyangkut uang dan barang, mencoba perpindahan tidak sah yang paling berisiko adalah kebiasaan yang wajar, walau tidak semua lima belas harus dicoba di putaran pertama.',
      ),

      h2('Test case untuk perpindahan'),
      p(
        'Test case state transition biasanya berupa urutan event yang menghasilkan urutan state. Satu test case boleh mencakup beberapa perpindahan sah. Untuk perpindahan tidak sah, satu test case cukup mencoba satu, supaya tidak terjadi defect masking.',
      ),
      table(
        ['ID', 'Urutan', 'Yang diuji'],
        [
          ['TC-ST-01', 'dibuat, dibayar, dikirim, selesai', 'Tiga perpindahan sah sekaligus'],
          ['TC-ST-02', 'dibuat, dibatalkan', 'Batal dari dibuat'],
          ['TC-ST-03', 'dibuat, dibayar, dibatalkan', 'Batal dari dibayar'],
          ['TC-ST-04', 'dibuat, minta dikirim', 'Tidak sah, melompati pembayaran'],
          ['TC-ST-05', 'dibuat, minta selesai', 'Tidak sah'],
          ['TC-ST-06', 'dibuat, dibayar, minta selesai', 'Tidak sah, melompati pengiriman'],
          [
            'TC-ST-07',
            'dibuat, dibayar, dikirim, minta dibatalkan',
            'Tidak sah, risiko paling tinggi',
          ],
          ['TC-ST-08', 'dibuat, dibayar, dikirim, minta dibayar', 'Tidak sah, mundur'],
          [
            'TC-ST-09',
            'dibuat, dibayar, dikirim, selesai, minta dibatalkan',
            'Tidak sah, dari keadaan akhir',
          ],
          ['TC-ST-10', 'dibuat, dibatalkan, minta dibayar', 'Tidak sah, dari keadaan akhir'],
        ],
      ),
      p(
        'TC-ST-01 sampai TC-ST-03 menyentuh kelima perpindahan sah, sehingga valid transitions coverage mencapai seratus persen. TC-ST-04 sampai TC-ST-10 mencoba tujuh dari lima belas perpindahan tidak sah. Ditambah perpindahan selesai ke dibayar yang sudah dicoba di sub-bab 1.8, delapan dari lima belas sudah dicoba. Artinya all transitions coverage baru 65 persen, yaitu 13 dari 20 sel. Angka ini ditulis apa adanya. Sisanya, seperti selesai ke dikirim atau dibatalkan ke selesai, berisiko lebih rendah dan dijadwalkan untuk putaran berikutnya.',
      ),

      h2('Rangkuman'),
      ul(
        'State transition testing dipakai saat perilaku sistem bergantung pada keadaan sebelumnya.',
        'State diagram mudah dibaca tetapi hanya memperlihatkan perpindahan sah. State table memperlihatkan perpindahan terlarang sebagai sel kosong.',
        'Tiga kriteria coverage dari lemah ke kuat adalah all states, valid transitions, dan all transitions.',
        'Satu test case boleh mencakup banyak perpindahan sah, tetapi cukup satu perpindahan tidak sah supaya tidak terjadi defect masking.',
        'Laporkan coverage apa adanya, termasuk perpindahan yang belum dicoba beserta alasannya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina menjalankan kesepuluh test case pada Kedai Buku 1.4.2. Sembilan berperilaku sesuai state table. Yang kesepuluh, TC-ST-07, adalah yang paling berisiko, dan ia sengaja memeriksa stok buku di setiap langkahnya karena requirement R4.3 menyebut pembatalan berkaitan dengan pengembalian stok.',
      ),
      code(
        'text',
        `
        ## TC-ST-07 dikirim ke dibatalkan
          id | stok
          ---+-----
          3  | 6
          (1 baris)
        pesanan 8 dibuat
          dibayar -> {"id":8,"status":"dibayar"}
          dikirim -> {"id":8,"status":"dikirim"}
          id | stok
          ---+-----
          3  | 5
          (1 baris)
          dibatalkan -> {"id":8,"status":"dibatalkan"}
          id | stok
          ---+-----
          3  | 6
          (1 baris)
        `,
        {
          caption:
            'Stok Kumpulan Cerpen Senja diperiksa sebelum memesan, sesudah dikirim, dan sesudah dibatalkan.',
        },
      ),
      p(
        'Pembatalan pesanan yang sudah dikirim diterima. Lebih dari itu, action yang menempel pada pembatalan ikut berjalan, yaitu stok dikembalikan dari 5 ke 6. Bukunya sudah di jalan, tetapi sistem mencatatnya kembali di rak. Pembeli berikutnya bisa memesan buku yang sebenarnya tidak ada.',
      ),
      p(
        'Di laporannya, Rina menulis dua akibat itu sebagai satu bug, karena keduanya berasal dari satu perpindahan yang seharusnya ditolak. Kalau perpindahannya ditolak, pengembalian stok yang keliru juga tidak akan terjadi. Ia juga mencatat bahwa ketujuh perpindahan tidak sah lain yang dicoba ditolak dengan benar, supaya developer tahu perbaikannya cukup di satu tempat.',
      ),

      h2('Saat error-nya muncul'),
      p('Penolakan perpindahan di Kedai Buku memakai pesan yang seragam, dan pesannya cukup baik.'),
      code(
        'text',
        `
        {"error":"Status tidak bisa berpindah dari \\"dibuat\\" ke \\"dikirim\\""}
        {"error":"Status tidak bisa berpindah dari \\"dibayar\\" ke \\"selesai\\""}
        {"error":"Status tidak bisa berpindah dari \\"selesai\\" ke \\"dibatalkan\\""}
        {"id":8,"status":"dibatalkan"}
        `,
      ),
      p(
        'Tiga baris pertama menyebut state asal dan state tujuan dengan jelas, sehingga tester langsung tahu sel mana di state table yang sedang diuji. Baris terakhir adalah balasan untuk TC-ST-07. Ia terlihat persis seperti balasan sukses lainnya, dan memang itulah masalahnya. Kalau test case hanya mencatat "tidak ada error", bug ini lolos. Expected result untuk perpindahan tidak sah harus menyebut penolakannya secara eksplisit.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Status tidak bisa berpindah dari "dibuat" ke "dikirim"`',
            'Perpindahan tidak sah ditolak. Ini perilaku yang benar',
            'Bukan bug',
          ],
          [
            '`{"id":8,"status":"dibatalkan"}` untuk pesanan yang sudah dikirim',
            'Daftar perpindahan yang diizinkan memasukkan dikirim ke dibatalkan',
            'Laporkan sebagai bug terhadap R4.3, sertakan pengembalian stok yang keliru sebagai akibatnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan di state transition testing hampir selalu berupa perpindahan terlarang yang tidak pernah dicoba.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menguji jalur maju dari awal sampai selesai',
            'Itu alur yang dipakai pembeli',
            'All states coverage tercapai, tetapi bug pembatalan setelah dikirim tidak pernah dicoba',
          ],
          [
            'Hanya memakai state diagram',
            'Gambarnya jelas',
            'Perpindahan terlarang tidak tergambar, sehingga tidak teringat untuk diuji',
          ],
          [
            'Mencoba dua perpindahan tidak sah dalam satu test case',
            'Lebih hemat',
            'Penolakan pertama menghentikan test, perpindahan kedua tidak pernah benar-benar dicoba',
          ],
          [
            'Hanya memeriksa status setelah perpindahan',
            'Yang diuji kan statusnya',
            'Action seperti pengembalian stok terlewat. Bug stok di studi kasus terlihat karena stoknya ikut diperiksa',
          ],
          [
            'Melaporkan coverage tanpa angka',
            'Yang penting sudah diuji',
            'Pembaca laporan mengira semua perpindahan sudah dicoba, padahal baru 13 dari 20',
          ],
        ],
      ),
      p(
        'Baris keempat paling sering terlupa. Perpindahan state hampir selalu membawa action, seperti mengembalikan stok, mengirim email, atau mencatat pengembalian uang. Bug yang paling mahal sering bukan pada status yang salah, melainkan pada action yang berjalan padahal seharusnya tidak.',
      ),
      callout(
        'tip',
        'Mulai dari sel kosong yang paling mahal',
        'Setelah state table selesai, tandai sel kosong yang paling merugikan kalau ternyata diterima. Untuk pesanan, itu biasanya pembatalan setelah barang dikirim dan perubahan apa pun setelah pesanan selesai. Uji sel-sel itu lebih dulu, baru sisanya.',
      ),

      references(
        {
          label: 'state transition testing',
          href: 'https://glossary.istqb.org/en_US/term/state-transition-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 4.2.4 silabusnya membahas state diagram, state table, dan ketiga kriteria coverage',
        },
      ),
    ],
  ),
  written(
    'error-guessing-exploratory',
    'Error Guessing dan Exploratory Testing',
    11,
    'Memakai pengalaman dan rasa ingin tahu secara terarah, untuk menemukan bug yang tidak tertangkap teknik formal.',
    [
      p(
        'Seorang tester senior melihat form pesanan Kedai Buku untuk pertama kalinya. Belum lima menit, ia bertanya, "Kalau buku yang sama dikirim di dua baris, stoknya diperiksa per baris atau dijumlah dulu?" Tidak ada requirement yang menyebut dua baris. Equivalence partitioning, boundary value analysis, dan decision table tidak akan menyarankan pertanyaan itu. Ia bertanya karena pernah melihat bug serupa di aplikasi lain, dan dugaannya tepat.',
      ),
      p(
        'Pengalaman seperti itu tidak bisa diturunkan dari dokumen, tetapi bisa dipakai dengan terarah. Silabus ISTQB mengelompokkannya sebagai teknik berbasis pengalaman, dan menyebut tiga teknik, yaitu error guessing, exploratory testing, dan checklist-based testing. Ketiganya bukan pengganti teknik di sub-bab sebelumnya, melainkan pelengkap untuk bug yang lolos dari teknik formal.',
      ),
      p(
        'Kalau kamu baru mulai dan merasa belum punya pengalaman, kabar baiknya sebagian besar pengalaman itu sudah dituliskan orang lain dalam bentuk daftar kesalahan yang umum. Sub-bab ini memberimu daftar itu, lalu memakainya pada Kedai Buku.',
      ),

      terms(
        {
          term: 'experience-based test technique',
          meaning:
            'Kelompok teknik yang memakai pengetahuan dan pengalaman tester untuk merancang test. Silabus ISTQB menyebut efektivitasnya sangat bergantung pada keterampilan tester, dan bahwa teknik ini bisa menemukan defect yang terlewat oleh teknik black-box maupun white-box.',
        },
        {
          term: 'error guessing',
          meaning:
            'Teknik menebak di mana error, defect, dan failure kemungkinan terjadi berdasarkan pengetahuan tester, dibaca "eror gesing". Sumbernya bisa cara aplikasi bekerja di masa lalu, jenis kesalahan yang biasa dibuat developer, atau jenis failure yang pernah terjadi di aplikasi serupa.',
        },
        {
          term: 'fault attack',
          meaning:
            'Cara menjalankan error guessing secara sistematis, dibaca "folt atek". Tester menyusun daftar kemungkinan kesalahan lebih dulu, lalu merancang test untuk memancing masing-masing. Daftarnya bisa dari pengalaman, data bug masa lalu, atau pengetahuan umum tentang kenapa software gagal.',
        },
        {
          term: 'exploratory testing',
          meaning:
            'Pengujian yang merancang, menjalankan, dan menilai test pada saat yang sama sambil terus mempelajari aplikasinya, dibaca "eksploratori testing". Bukan klik acak. Setiap temuan kecil dipakai untuk memutuskan apa yang dicoba berikutnya.',
        },
        {
          term: 'session-based testing',
          meaning:
            'Cara memberi struktur pada exploratory testing dengan membaginya menjadi sesi berwaktu tetap, misalnya 45 menit. Setiap sesi punya misi tertulis, catatan selama sesi, dan pembahasan singkat sesudahnya. Struktur ini membuat hasil eksplorasi bisa dilaporkan dan dipertanggungjawabkan.',
        },
        {
          term: 'test charter',
          meaning:
            'Pernyataan misi yang menuntun satu sesi exploratory testing, dibaca "tes carter". Glosarium ISTQB mendefinisikannya begitu. Contohnya, "jelajahi keranjang dengan isi yang tidak biasa untuk menemukan cara pesanan lolos dengan isi yang tidak masuk akal". Charter memberi arah tanpa menentukan langkah persisnya.',
        },
        {
          term: 'debriefing',
          meaning:
            'Pembahasan singkat setelah sesi exploratory testing, antara tester dan orang yang berkepentingan pada hasilnya, dibaca "dibrifing". Isinya temuan, pertanyaan yang muncul, dan bagian yang belum sempat dijelajahi.',
        },
        {
          term: 'checklist-based testing',
          meaning:
            'Teknik yang merancang dan menjalankan test untuk menutup butir-butir sebuah checklist, dibaca "ceklis beist testing". Silabus ISTQB menyarankan butirnya ditulis sebagai pertanyaan, bisa diperiksa satu per satu, dan tidak terlalu umum. Contoh butir yang baik, "apakah setiap kolom angka menolak nilai negatif?"',
        },
      ),

      h2('Error guessing dan fault attack'),
      p(
        'Silabus ISTQB memberi peta tempat kesalahan biasanya terjadi. Peta ini berguna sebagai titik awal, terutama ketika kamu belum punya pengalaman sendiri.',
      ),
      table(
        ['Tempat kesalahan', 'Contoh umum', 'Pertanyaan untuk Kedai Buku'],
        [
          [
            'Masukan',
            'Masukan benar tidak diterima, parameter salah atau hilang',
            'Apa yang terjadi kalau nama hanya berisi spasi?',
          ],
          [
            'Keluaran',
            'Format salah, hasil salah',
            'Apakah total di halaman sama dengan total di database?',
          ],
          [
            'Logika',
            'Kasus yang terlewat, operator salah',
            'Bagaimana kalau buku yang sama muncul di dua baris pesanan?',
          ],
          [
            'Perhitungan',
            'Operan salah, rumus salah',
            'Apakah potongan dihitung dari subtotal atau dari total?',
          ],
          [
            'Antarmuka',
            'Parameter tidak cocok, tipe tidak cocok',
            'Apa yang terjadi kalau jumlah dikirim sebagai pecahan?',
          ],
          [
            'Data',
            'Nilai awal salah, tipe salah',
            'Apa yang terjadi kalau buku yang stoknya nol dipesan?',
          ],
        ],
        'Enam tempat kesalahan dari bagian 4.4.1 silabus ISTQB Foundation Level v4.0.1, dengan contoh pertanyaan untuk Kedai Buku.',
      ),
      p(
        'Fault attack mengubah peta itu menjadi daftar serangan yang konkret. Berikut daftar yang dipakai Rina untuk form pendaftaran dan pesanan Kedai Buku. Setiap butir adalah satu tebakan tentang kesalahan yang mungkin dibuat developer.',
      ),
      ul(
        'Teks yang hanya berisi spasi, atau diawali dan diakhiri spasi.',
        'Teks yang sangat panjang, jauh melebihi batas mana pun.',
        'Daftar yang kosong sama sekali.',
        'Rujukan ke sesuatu yang tidak ada, misalnya nomor buku 99.',
        'Angka pecahan di tempat bilangan bulat.',
        'Angka nol dan angka negatif.',
        'Barang yang stoknya sudah habis.',
        'Barang yang sama muncul lebih dari sekali dalam satu permintaan.',
        'Teks yang hampir benar, misalnya kode diskon dengan spasi di belakang.',
      ),
      p(
        'Butir angka nol dan negatif sengaja tidak dijalankan di sub-bab ini. Jumlah barang di Kedai Buku punya cerita sendiri tentang pemeriksaan yang ada di form tetapi tidak ada di server, dan cerita itu dibahas tuntas di sub-bab 3.3.',
      ),

      h2('Exploratory testing yang terarah'),
      p(
        'Exploratory testing sering disalahpahami sebagai mengeklik apa saja tanpa rencana. Silabus ISTQB menggambarkannya berbeda. Test dirancang, dijalankan, dan dinilai pada saat yang sama sambil tester belajar tentang aplikasinya. Setiap hasil memengaruhi langkah berikutnya, sehingga eksplorasi makin dalam di tempat yang mencurigakan.',
      ),
      p(
        'Supaya bisa dipertanggungjawabkan, eksplorasi biasanya dijalankan dengan session-based testing. Bentuknya sederhana.',
      ),
      steps(
        {
          title: 'Tulis charter',
          body: 'Satu kalimat misi. Apa yang dijelajahi, dengan cara apa, untuk menemukan apa. Contohnya, jelajahi keranjang dengan isi yang tidak biasa untuk menemukan cara pesanan lolos dengan isi yang tidak masuk akal.',
        },
        {
          title: 'Tetapkan batas waktu',
          body: 'Biasanya 45 sampai 90 menit. Batas waktu mencegah eksplorasi melebar tanpa ujung.',
        },
        {
          title: 'Catat selama sesi',
          body: 'Tulis apa yang dicoba, apa yang terjadi, dan pertanyaan yang muncul. Catatan ini disebut test session sheet.',
        },
        {
          title: 'Debriefing',
          body: 'Bahas temuan dengan developer atau product owner. Putuskan mana yang bug, mana yang pertanyaan requirement, dan bagian mana yang perlu sesi berikutnya.',
        },
      ),
      p(
        'Silabus menyebut exploratory testing paling berguna ketika spesifikasinya sedikit atau kurang memadai, ketika waktu pengujian sangat terbatas, dan sebagai pelengkap teknik formal. Ia juga bisa memakai teknik lain di dalamnya. Saat menemukan kolom angka yang mencurigakan di tengah sesi, kamu boleh langsung menerapkan BVA.',
      ),

      h2('Checklist-based testing'),
      p(
        'Checklist adalah pengalaman yang dibekukan menjadi daftar. Bedanya dengan daftar serangan, checklist biasanya dipakai berulang untuk banyak fitur sejenis. Silabus ISTQB memberi beberapa aturan agar checklist tetap berguna.',
      ),
      ul(
        'Tulis setiap butir sebagai pertanyaan yang bisa diperiksa sendiri-sendiri.',
        'Jangan masukkan butir yang bisa diperiksa otomatis oleh alat.',
        'Jangan masukkan butir yang terlalu umum, seperti "apakah form bekerja dengan baik?"',
        'Perbarui secara berkala. Butir lama makin kurang efektif karena developer belajar menghindari kesalahan yang sama, dan butir baru perlu ditambahkan dari bug yang baru ditemukan.',
      ),
      checklist(
        'qa-basic/checklist-kolom-masukan',
        'Checklist kolom masukan',
        'Apakah kolom wajib menolak isi kosong, termasuk isi yang hanya berupa spasi?',
        'Apakah batas panjang minimum dan maksimum sama-sama diperiksa?',
        'Apakah kolom angka menolak pecahan, nol, dan negatif sesuai requirement?',
        'Apakah pemeriksaan yang ada di form juga ada di server?',
        'Apakah huruf besar dan kecil diperlakukan sesuai requirement?',
        'Apakah pesan error menyebut alasan sebenarnya, bukan pesan umum untuk semua kasus?',
      ),

      h2('Rangkuman'),
      ul(
        'Teknik berbasis pengalaman melengkapi teknik formal untuk bug yang tidak bisa diturunkan dari requirement.',
        'Error guessing menebak tempat kesalahan dari pengalaman, dan fault attack menjalankannya dengan daftar serangan yang tertulis.',
        'Exploratory testing merancang dan menjalankan test sambil belajar. Session-based testing memberinya charter, batas waktu, catatan, dan debriefing.',
        'Checklist-based testing memakai daftar pertanyaan yang bisa diperiksa satu per satu dan perlu diperbarui berkala.',
        'Efektivitas ketiganya bergantung pada keterampilan tester, sehingga daftar yang dituliskan orang lain adalah titik awal yang baik untuk pemula.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina menjalankan satu sesi exploratory testing selama 45 menit dengan daftar serangan di atas sebagai bekal. Berikut keluaran dari serangan yang ia jalankan.',
      ),
      code(
        'text',
        `
        nama hanya spasi -> {"error":"Data tidak valid","masalah":["nama harus 2 sampai 50 karakter"]}
        email diawali spasi -> {"error":"Data tidak valid","masalah":["format email tidak valid"]}
        password tanpa angka -> {"error":"Data tidak valid","masalah":["password minimal 8 karakter dan memuat angka"]}
        keranjang kosong -> {"error":"Pesanan harus berisi minimal satu buku"}
        buku tidak ada -> {"error":"Buku dengan id 99 tidak ditemukan"}
        jumlah pecahan -> {"error":"Jumlah tiap buku harus 1 sampai 10"}
        jumlah 11 -> {"error":"Jumlah tiap buku harus 1 sampai 10"}
        stok habis -> {"error":"Stok \\"Resep Masakan Rumahan\\" tinggal 0"}
        kode dengan spasi di belakang -> {"error":"Kode diskon tidak dikenal"}
        buku sama dua baris -> {"id":4,"subtotal":450000,"potongan":0,"ongkir":0,"total":450000,"status":"dibuat"}
        `,
      ),
      p(
        'Sembilan serangan ditolak, dan dua di antaranya meninggalkan pertanyaan yang dibahas di bawah. Serangan kesepuluh, Atlas Nusantara dua buah di baris pertama dan satu buah di baris kedua, diterima. Stok Atlas Nusantara hanya dua. Rina langsung memeriksa database.',
      ),
      code(
        'text',
        `
        id | judul           | stok
        ---+-----------------+-----
        4  | Atlas Nusantara | -1
        (1 baris)
        `,
      ),
      p(
        'Tiga buku keluar dari gudang yang berisi dua, dan stok menjadi minus satu. Ini bug stok yang sudah disinggung sebagai contoh di sub-bab 1.2, kini ditemukan dengan cara yang bisa diulang siapa saja, yaitu lewat butir "barang yang sama muncul lebih dari sekali" di daftar serangan. Catatan sesi Rina ditutup seperti ini.',
      ),
      code(
        'text',
        `
        Charter : Jelajahi keranjang dengan isi yang tidak biasa untuk menemukan
                  cara pesanan lolos dengan isi yang tidak masuk akal
        Waktu   : 45 menit, Kedai Buku 1.4.2
        Temuan  :
          BUG  Buku sama di dua baris lolos pemeriksaan stok, stok menjadi -1 (R3.2)
          TANYA  Kode "HEMAT10 " dengan spasi di belakang ditolak. Apakah spasi
                 seharusnya diabaikan seperti huruf besar dan kecil?
          TANYA  Email " hadi@contoh.id" dengan spasi di depan ditolak sebagai format
                 salah. Spasi hasil salin tempel cukup sering terjadi.
        Belum dijelajahi : jumlah nol dan negatif, sengaja untuk sesi berikutnya
        `,
        { caption: 'Test session sheet. Bentuknya bebas selama keempat bagian ini ada.' },
      ),

      h2('Saat error-nya muncul'),
      p(
        'Sesi eksplorasi menghasilkan banyak pesan, dan sebagian besar justru menunjukkan pemeriksaan yang bekerja dengan baik. Membaca pesan yang baik sama pentingnya dengan membaca yang buruk, karena pesan yang baik memberi tahu bagian mana yang tidak perlu dikhawatirkan.',
      ),
      code(
        'text',
        `
        {"error":"Stok \\"Resep Masakan Rumahan\\" tinggal 0"}
        {"error":"Buku dengan id 99 tidak ditemukan"}
        {"error":"Kode diskon tidak dikenal"}
        `,
      ),
      p(
        'Pesan pertama menyebut judul bukunya dan stok yang tersisa, sehingga pembeli tahu persis apa yang salah. Pesan kedua menyebut nomor buku yang dicari. Pesan ketiga, untuk kode `HEMAT10 ` dengan spasi di belakang, adalah pesan yang benar menurut kode tetapi menyesatkan bagi pembeli, karena dari layar spasi itu tidak terlihat sama sekali. Pembeli melihat kode yang tampak benar dan pesan yang berkata kodenya tidak dikenal.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Stok "Resep Masakan Rumahan" tinggal 0`',
            'Buku yang stoknya habis dipesan. Ini perilaku yang benar',
            'Bukan bug',
          ],
          [
            '`Kode diskon tidak dikenal` untuk `HEMAT10 `',
            'Spasi di belakang ikut dibandingkan',
            'Ajukan sebagai pertanyaan requirement R3.3, bukan bug, sampai pemilik toko menjawab',
          ],
          [
            'Pesanan diterima untuk buku yang sama di dua baris',
            'Stok diperiksa per baris, tidak dijumlah per buku',
            'Laporkan sebagai bug terhadap R3.2',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Teknik berbasis pengalaman paling sering gagal karena dijalankan tanpa struktur, atau karena hasilnya tidak dicatat.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengeklik aplikasi tanpa charter dan menyebutnya exploratory testing',
            'Namanya kan eksplorasi',
            'Tidak ada yang tahu apa yang sudah dijelajahi, dan temuan sulit diulang',
          ],
          [
            'Tidak mencatat selama sesi',
            'Nanti saja ditulis',
            'Langkah persis yang memicu bug terlupa, dan laporan tidak bisa direproduksi',
          ],
          [
            'Hanya mengandalkan teknik berbasis pengalaman',
            'Lebih cepat menemukan bug',
            'Bagian yang tidak terpikirkan tetap tidak teruji. Pakai sebagai pelengkap teknik formal',
          ],
          [
            'Memakai checklist yang sama bertahun-tahun',
            'Checklist-nya sudah terbukti',
            'Butirnya makin tidak efektif karena developer sudah belajar menghindarinya',
          ],
          [
            'Melaporkan semua temuan eksplorasi sebagai bug',
            'Semuanya terlihat aneh',
            'Spasi di kode diskon adalah pertanyaan requirement, bukan pelanggaran requirement',
          ],
        ],
      ),
      p(
        'Baris kedua paling sering disesali. Di tengah sesi yang lancar, mencatat terasa memperlambat. Tetapi begitu sebuah bug muncul setelah dua puluh percobaan beruntun, tanpa catatan kamu tidak tahu lagi langkah mana yang memicunya. Catatan pendek seperti "baris 1 Atlas 2, baris 2 Atlas 1, diterima" sudah cukup.',
      ),
      callout(
        'tip',
        'Bangun daftar seranganmu sendiri',
        'Setiap kali menemukan bug, tanyakan jenis kesalahan apa yang menyebabkannya, lalu tambahkan sebagai butir baru di daftar serangan. Setelah beberapa bulan, daftar itu menjadi pengalamanmu yang tertulis, dan bisa dipakai tester baru di timmu.',
      ),

      references(
        {
          label: 'error guessing',
          href: 'https://glossary.istqb.org/en_US/term/error-guessing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'exploratory testing',
          href: 'https://glossary.istqb.org/en_US/term/exploratory-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'session-based testing',
          href: 'https://glossary.istqb.org/en_US/term/session-based-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'test charter',
          href: 'https://glossary.istqb.org/en_US/term/test-charter',
          source: 'ISTQB Glossary',
        },
        {
          label: 'checklist-based testing',
          href: 'https://glossary.istqb.org/en_US/term/checklist-based-testing',
          source: 'ISTQB Glossary',
        },
      ),
    ],
  ),
  written(
    'traceability-dan-prioritas',
    'Traceability dan Memilih Test yang Paling Penting',
    10,
    'Menghubungkan setiap test dengan requirement asalnya untuk menemukan yang belum diuji, lalu menentukan urutan menjalankannya.',
    [
      p(
        'Setelah enam sub-bab, test case Kedai Buku sudah berjumlah 66. Pemilik toko bertanya sederhana, "Jadi semua aturan di dokumen requirement sudah diuji?" Rina hampir menjawab ya. Jumlahnya banyak, tekniknya lengkap, dan sudah banyak bug yang ditemukan. Tetapi ia tidak bisa membuktikan jawabannya tanpa memeriksa satu per satu, dan pertanyaan seperti ini akan datang lagi setiap minggu.',
      ),
      p(
        'Pertanyaan kedua datang dari developer. "Besok ada versi baru dengan perbaikan diskon. Test mana yang harus diulang, dan mana yang duluan?" Menjalankan ulang 66 test setiap kali ada perubahan kecil tidak masuk akal, tetapi memilih dengan perasaan juga berbahaya.',
      ),
      p(
        'Kedua pertanyaan itu dijawab dengan dua alat yang dibahas di sub-bab ini. Traceability menjawab test mana menutup requirement mana. Prioritas menjawab test mana yang dijalankan lebih dulu.',
      ),

      terms(
        {
          term: 'traceability',
          meaning:
            'Kemampuan menghubungkan dengan jelas antara requirement, test case, hasil test, dan bug, dibaca "treisabiliti". Contohnya, dari R3.4 kamu bisa langsung menemukan enam test case yang mengujinya, dan dari bug ongkir kamu bisa langsung menemukan requirement yang dilanggarnya.',
        },
        {
          term: 'traceability matrix',
          meaning:
            'Tabel yang memetakan requirement terhadap test case, dibaca "treisabiliti metriks". Bentuk paling sederhananya satu baris per requirement beserta jumlah atau daftar test case yang menutupinya. Baris dengan angka nol adalah requirement yang belum diuji.',
        },
        {
          term: 'requirement coverage',
          meaning:
            'Persentase requirement yang punya minimal satu test case. Untuk Kedai Buku, 14 dari 15 requirement punya test case. Angka ini tidak berkata apa-apa tentang seberapa baik setiap requirement diuji, hanya tentang ada atau tidaknya test sama sekali.',
        },
        {
          term: 'impact analysis',
          meaning:
            'Memperkirakan bagian mana yang terdampak sebuah perubahan, dibaca "impek analisis". Dengan traceability, impact analysis menjadi pencarian sederhana. Kalau R3.4 berubah, cari semua test case yang menunjuk R3.4. Silabus ISTQB menyarankan langkah ini sebelum regression testing.',
        },
        {
          term: 'test case prioritization',
          meaning:
            'Menentukan urutan menjalankan test case, dibaca "tes keis praioritaiseisyen". Silabus ISTQB menyebut tiga strategi yang paling umum, yaitu berdasarkan risiko, berdasarkan coverage, dan berdasarkan prioritas requirement.',
        },
        {
          term: 'test execution schedule',
          meaning:
            'Rencana urutan dan waktu menjalankan test, dibaca "tes eksekyusyen skejul". Jadwal ini menggabungkan prioritas dengan ketergantungan antar test dan ketersediaan environment maupun orang.',
        },
      ),

      h2('Kenapa traceability'),
      p(
        'Silabus ISTQB menyebut beberapa kegunaan traceability, dan setiap kegunaan menjawab pertanyaan yang benar-benar diajukan orang di tim.',
      ),
      table(
        ['Kegunaan', 'Pertanyaan yang dijawab'],
        [
          ['Menilai coverage', 'Apakah semua requirement sudah punya test?'],
          ['Menilai sisa risiko', 'Requirement berisiko tinggi mana yang test-nya masih gagal?'],
          ['Menentukan dampak perubahan', 'Requirement ini berubah, test mana yang ikut berubah?'],
          [
            'Memudahkan audit',
            'Bisakah kamu membuktikan aturan ini sudah diuji, kapan, dan hasilnya apa?',
          ],
          [
            'Laporan yang dimengerti',
            'Fitur pendaftaran sudah siap atau belum, dalam bahasa pemilik toko?',
          ],
        ],
        'Diringkas dari bagian 1.4.4 silabus ISTQB Foundation Level v4.0.1.',
      ),
      p(
        'Kamu sudah memulai traceability tanpa menyadarinya. Setiap test condition di sub-bab 1.8 mencatat requirement asalnya, dan setiap test case di Bab 2 juga. Yang tersisa hanya mengumpulkannya di satu tempat dan menghitungnya.',
      ),

      h2('Membuat traceability matrix'),
      p(
        'Cara paling sederhana adalah satu file daftar test case dengan dua kolom, yaitu ID test case dan requirement yang diujinya. Satu test case boleh menunjuk lebih dari satu requirement. Berikut potongan awal daftar Kedai Buku dalam format CSV, yaitu teks yang kolomnya dipisah tanda koma dan bisa dibuka di spreadsheet mana pun.',
      ),
      code(
        'text',
        `
        id,requirement
        TC-LOGIN-01,R2.1
        TC-LOGIN-02,R2.2
        TC-LOGIN-03,R2.2
        TC-DAFTAR-01,R1.1 R1.2 R1.3 R1.4
        TC-DAFTAR-02,R1.3
        `,
        { filename: 'test-case.csv' },
      ),
      p(
        'Menghitung 66 baris dengan mata mudah salah, jadi Rina memakai skrip kecil. Kamu tidak perlu menulis skrip seperti ini sekarang. Spreadsheet dengan fungsi penghitung bisa melakukan hal yang sama, dan cara menulis skrip seperti ini diajarkan di kategori QA Automation. Skripnya ditampilkan supaya kamu tahu tidak ada angka yang ditaksir.',
      ),
      code(
        'js',
        `
        import { readFileSync } from 'node:fs';

        const requirement = ['R1.1', 'R1.2', 'R1.3', 'R1.4', 'R2.1', 'R2.2', 'R3.1', 'R3.2', 'R3.3', 'R3.4', 'R3.5', 'R4.1', 'R4.2', 'R4.3', 'R4.4'];
        const baris = readFileSync('test-case.csv', 'utf8').trim().split('\\n').slice(1);
        const jumlah = Object.fromEntries(requirement.map((r) => [r, 0]));

        for (const satu of baris) {
          const [id, daftar] = satu.split(',');
          for (const r of daftar.split(' ')) {
            if (r in jumlah) jumlah[r] += 1;
            else console.log(\`PERINGATAN \${id} menunjuk \${r}, requirement itu tidak ada\`);
          }
        }
        for (const r of requirement) console.log(\`\${r.padEnd(5)} \${String(jumlah[r]).padStart(2)} test case\${jumlah[r] === 0 ? '   <-- BELUM DIUJI' : ''}\`);
        const tertutup = requirement.filter((r) => jumlah[r] > 0).length;
        console.log(\`\\n\${tertutup} dari \${requirement.length} requirement punya test case\`);
        `,
        { filename: 'lacak.mjs' },
      ),

      h2('Memilih urutan menjalankan'),
      p(
        'Traceability memberi tahu apa yang sudah dan belum diuji. Prioritas memberi tahu apa yang dijalankan lebih dulu, terutama ketika waktunya tidak cukup untuk semuanya. Silabus ISTQB menyebut tiga strategi.',
      ),
      table(
        ['Strategi', 'Cara mengurutkan', 'Contoh di Kedai Buku'],
        [
          [
            'Berdasarkan risiko',
            'Test untuk risiko terbesar dijalankan lebih dulu',
            'Perhitungan uang di R3.3 dan R3.4, lalu pembatalan setelah dikirim di R4.3',
          ],
          [
            'Berdasarkan coverage',
            'Test yang menutup paling banyak dijalankan lebih dulu',
            'TC-DAFTAR-01 yang menyentuh empat requirement sekaligus',
          ],
          [
            'Berdasarkan prioritas requirement',
            'Test untuk requirement terpenting menurut stakeholder lebih dulu',
            'Pemilik toko menyebut pesanan lebih penting daripada pendaftaran',
          ],
        ],
      ),
      p(
        'Silabus juga mengingatkan dua hal yang bisa mengacaukan urutan ideal. Pertama, ketergantungan. Test pembatalan pesanan butuh pesanan yang sudah dibuat, dan test pesanan butuh login yang berhasil, sehingga test login harus jalan lebih dulu walau risikonya lebih rendah. Kedua, ketersediaan sumber daya. Kalau environment uji hanya tersedia siang hari, test yang membutuhkannya harus dijadwalkan di jam itu.',
      ),

      h2('Rangkuman'),
      ul(
        'Traceability menghubungkan requirement, test case, hasil, dan bug, sehingga pertanyaan "apa yang sudah diuji" bisa dijawab dengan bukti.',
        'Traceability matrix paling sederhana adalah daftar test case beserta requirement-nya, lalu jumlah test per requirement.',
        'Requirement dengan nol test case adalah celah yang harus ditutup atau dicatat alasannya.',
        'Impact analysis dengan traceability berarti mencari semua test yang menunjuk requirement yang berubah.',
        'Prioritas bisa berdasarkan risiko, coverage, atau prioritas requirement, dan harus menghormati ketergantungan serta ketersediaan sumber daya.',
      ),

      h2('Studi kasus di project nyata'),
      p('Rina menjalankan skrip itu pada daftar seluruh 66 test case yang ditulis di Bab 2.'),
      code(
        'bash',
        `
        $ node lacak.mjs
        PERINGATAN TC-EG-09 menunjuk R3.6, requirement itu tidak ada
        R1.1   8 test case
        R1.2   7 test case
        R1.3  14 test case
        R1.4   9 test case
        R2.1   1 test case
        R2.2   2 test case
        R3.1   4 test case
        R3.2   2 test case
        R3.3   9 test case
        R3.4   6 test case
        R3.5   0 test case   <-- BELUM DIUJI
        R4.1   1 test case
        R4.2   5 test case
        R4.3   3 test case
        R4.4   2 test case

        14 dari 15 requirement punya test case
        `,
      ),
      p(
        'Jawaban untuk pemilik toko kini bisa dibuktikan, dan jawabannya bukan ya. R3.5, "pengguna hanya bisa melihat pesanannya sendiri", belum punya satu pun test case. Ini bukan kebetulan. Semua teknik di Bab 2 berangkat dari masukan form dan aturan perhitungan, sedangkan R3.5 adalah aturan tentang **siapa** yang boleh melihat **apa**. Requirement seperti ini paling mudah terlewat, dan biasanya paling mahal kalau dilanggar. Rina segera menulis test case untuk R3.5. Test itu membutuhkan dua akun dan cara mengirim permintaan langsung ke server, sehingga baru dijalankan di sub-bab 3.5.',
      ),
      p(
        'Angka lain juga patut dibaca. R1.3 punya 14 test case, sedangkan R2.1 hanya satu. Jumlah test tidak harus sama untuk setiap requirement, tetapi selisih sebesar itu patut ditanyakan. Apakah umur memang serumit itu, atau login yang kurang teruji? Untuk Kedai Buku, jawabannya umur memang diuji dengan tiga teknik berbeda, sedangkan login hanya dengan satu.',
      ),
      p(
        'Untuk pertanyaan developer tentang versi baru dengan perbaikan diskon, impact analysis-nya tinggal mencari R3.3 dan R3.4. Hasilnya sembilan dan enam test case, sebagian tumpang tindih, dan itulah regression test untuk versi berikutnya. Urutannya berdasarkan risiko. Test yang tadinya gagal di decision table dijalankan pertama sebagai confirmation testing, lalu sisanya sebagai regression testing.',
      ),

      h2('Saat error-nya muncul'),
      p('Skrip itu juga menangkap satu kesalahan yang mudah terjadi di dokumen test sendiri.'),
      code(
        'text',
        `
        PERINGATAN TC-EG-09 menunjuk R3.6, requirement itu tidak ada
        `,
      ),
      p(
        'TC-EG-09 adalah test kode diskon dengan spasi di belakang dari sub-bab 2.6. Seharusnya ia menunjuk R3.3, tetapi tertulis R3.6. Kesalahan ketik seperti ini berakibat ganda. Test-nya tidak terhitung untuk R3.3, sehingga coverage R3.3 tampak lebih rendah dari kenyataan. Dan kalau suatu hari R3.3 berubah, impact analysis tidak akan menemukan test ini. Defect di testware sama berbahayanya dengan defect di aplikasi, hanya lebih jarang dicari.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`PERINGATAN TC-EG-09 menunjuk R3.6`',
            'Salah ketik nomor requirement di daftar test case',
            'Perbaiki menjadi R3.3, lalu jalankan ulang skripnya',
          ],
          [
            '`R3.5 0 test case <-- BELUM DIUJI`',
            'Belum ada test yang dirancang untuk aturan hak akses pesanan',
            'Tulis test case R3.5, atau catat alasan resmi kenapa belum diuji',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Traceability sering dianggap pekerjaan administrasi, sehingga dikerjakan belakangan atau tidak sama sekali.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis test case tanpa nomor requirement',
            'Nanti saja dilengkapi',
            'Pertanyaan "apa yang belum diuji" tidak bisa dijawab tanpa memeriksa ulang semuanya',
          ],
          [
            'Menganggap jumlah test yang banyak berarti semua sudah diuji',
            '66 test case kan banyak sekali',
            'R3.5 tetap nol test case di tengah 66 test',
          ],
          [
            'Menganggap requirement coverage seratus persen berarti cukup',
            'Semua requirement sudah punya test',
            'R2.1 dengan satu test case terhitung tertutup, padahal mungkin kurang teruji',
          ],
          [
            'Menjalankan test berdasarkan urutan nomornya',
            'Rapi dan mudah diikuti',
            'Kalau waktu habis, yang tidak sempat dijalankan bisa jadi test paling berisiko',
          ],
          [
            'Mengabaikan ketergantungan antar test',
            'Urutannya sudah sesuai prioritas',
            'Test pembatalan gagal bukan karena bug, melainkan karena pesanannya belum dibuat',
          ],
        ],
      ),
      p(
        'Baris kedua adalah jebakan yang terlihat di studi kasus. Banyaknya test memberi rasa aman yang sangat meyakinkan, padahal satu requirement yang paling berisiko bisa tidak tersentuh sama sekali. Traceability adalah cara murah untuk memeriksa rasa aman itu sebelum pemilik toko yang menemukannya.',
      ),
      callout(
        'tip',
        'Cari angka nol dulu, baru angka kecil',
        'Setiap kali traceability matrix diperbarui, lihat dulu requirement dengan nol test case, lalu requirement dengan satu test case. Keduanya paling mungkin menyembunyikan celah, dan keduanya paling murah untuk ditutup.',
      ),

      references(
        {
          label: 'traceability',
          href: 'https://glossary.istqb.org/en_US/term/traceability',
          source: 'ISTQB Glossary',
        },
        {
          label: 'risk-based testing',
          href: 'https://glossary.istqb.org/en_US/term/risk-based-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 1.4.4 tentang traceability dan bagian 5.1.5 tentang tiga strategi prioritas test case',
        },
      ),
    ],
  ),
  written(
    'praktik-test-suite-pendaftaran',
    'Praktik: Test Suite untuk Form Pendaftaran',
    12,
    'Menggabungkan equivalence partitioning, boundary value analysis, dan error guessing menjadi satu test suite yang dijalankan dan dilaporkan.',
    [
      p(
        'Pemilik Kedai Buku meminta satu hal. "Saya ingin satu daftar test untuk form pendaftaran yang bisa dijalankan siapa saja setiap kali ada versi baru, dan saya ingin tahu hasilnya dalam satu kalimat." Sejauh ini test pendaftaran tersebar di beberapa sub-bab, sebagian dari equivalence partitioning, sebagian dari boundary value analysis, sebagian dari error guessing. Ada yang tumpang tindih dan ada yang dicatat dengan format berbeda.',
      ),
      p(
        'Sub-bab ini adalah latihan menyeluruh untuk Bab 2. Kamu akan menyusun satu test suite untuk requirement R1.1 sampai R1.4 dalam enam langkah, menjalankannya, lalu melaporkan hasilnya. Kerjakan setiap langkah sendiri dulu sebelum membaca contoh jawabannya.',
      ),

      terms(
        {
          term: 'test suite',
          meaning:
            'Kumpulan test case yang dijalankan bersama dalam satu putaran, dibaca "tes suit". Suite pendaftaran di sub-bab ini berisi 21 test case untuk empat requirement. Suite yang baik bisa dijalankan siapa saja dengan hasil yang sama.',
        },
        {
          term: 'test run',
          meaning:
            'Satu kali menjalankan test suite terhadap satu versi aplikasi, dibaca "tes ran". Setiap test run punya hasilnya sendiri, dan hasil itu dicatat bersama versi aplikasi serta tanggalnya, supaya bisa dibandingkan dengan putaran berikutnya.',
        },
        {
          term: 'test data independence',
          meaning:
            'Sifat test yang hasilnya tidak bergantung pada data sisa dari test lain atau putaran sebelumnya. Contohnya setiap pendaftaran memakai alamat email yang belum pernah dipakai, dan database dikembalikan ke keadaan awal sebelum suite dijalankan. Bagian "Saat error-nya muncul" memperlihatkan apa yang terjadi tanpanya.',
        },
        {
          term: 'expected status code',
          meaning:
            'Kode angka yang diharapkan dibalas server untuk satu test case. Di Kedai Buku, 201 berarti akun berhasil dibuat, 422 berarti data ditolak karena tidak valid, dan 409 berarti ditolak karena bentrok dengan data yang sudah ada, seperti email yang sudah terdaftar. Arti kode-kode ini dibahas lengkap di sub-bab 3.4.',
        },
        {
          term: 'pass rate',
          meaning:
            'Persentase test case yang lulus dalam satu test run, dibaca "pas reit". Angka yang mudah disampaikan tetapi mudah menyesatkan. Pass rate 86 persen tidak berarti aplikasinya 86 persen siap. Tiga test yang gagal di sub-bab ini mewakili tiga bug yang berbeda, dan satu saja sudah cukup untuk menolak rilis.',
        },
      ),

      h2('Langkah 1, kumpulkan requirement-nya'),
      p(
        'Mulai dari sumber expected result. Untuk form pendaftaran ada empat requirement, dengan R1.2 sudah memuat jawaban pemilik toko dari sub-bab 1.8.',
      ),
      table(
        ['Nomor', 'Bunyi'],
        [
          ['R1.1', 'Nama wajib diisi, 2 sampai 50 karakter.'],
          [
            'R1.2',
            'Email wajib diisi dengan format valid dan belum pernah dipakai, huruf besar dan kecil dianggap sama.',
          ],
          ['R1.3', 'Umur pengguna minimal 17 tahun dan maksimal 100 tahun.'],
          ['R1.4', 'Password 8 sampai 64 karakter dan memuat minimal satu angka.'],
        ],
      ),

      h2('Langkah 2, partisi setiap kolom'),
      p('Pakai equivalence partitioning dari sub-bab 2.2 untuk setiap kolom secara terpisah.'),
      table(
        ['Kolom', 'Partisi valid', 'Partisi invalid'],
        [
          ['Nama', '2 sampai 50 karakter', 'Kurang dari 2, lebih dari 50, hanya spasi'],
          [
            'Email',
            'Format valid dan belum terdaftar',
            'Format salah, sudah terdaftar persis, sudah terdaftar beda huruf',
          ],
          ['Umur', '17 sampai 100', 'Kurang dari 17, lebih dari 100, pecahan, bukan angka'],
          [
            'Password',
            '8 sampai 64 karakter dengan angka',
            'Kurang dari 8, lebih dari 64, tanpa angka',
          ],
        ],
      ),

      h2('Langkah 3, tambahkan nilai batas'),
      p(
        'Untuk kolom yang partisinya berurutan, tambahkan boundary value dari sub-bab 2.3. Nama dan password diuji di batasnya sendiri, umur dengan BVA tiga nilai di batas bawah karena di situlah risiko terbesarnya.',
      ),
      ul(
        'Nama, panjang 1, 2, 50, dan 51.',
        'Umur, 16, 17, 18, 100, dan 101.',
        'Password, panjang 7, 8, 64, dan 65.',
      ),

      h2('Langkah 4, tambahkan serangan'),
      p(
        'Dari daftar serangan di sub-bab 2.6, ambil yang berlaku untuk form pendaftaran dan belum tertutup langkah sebelumnya. Nama yang hanya berisi spasi dan umur berupa tulisan masuk ke sini. Serangan yang jawabannya masih ditanyakan ke pemilik toko, seperti email yang diawali spasi, sengaja tidak dimasukkan dulu, karena expected result-nya belum ada.',
      ),

      h2('Langkah 5, susun suite-nya'),
      p(
        'Gabungkan semuanya, buang yang tumpang tindih, dan pastikan setiap test case negatif hanya berisi satu nilai invalid. Kolom lain diisi data sah yang sama, dan setiap test yang mengharapkan akun dibuat memakai email baru supaya tidak saling bentrok.',
      ),
      table(
        ['ID', 'Req', 'Yang diubah dari data sah', 'Harapan'],
        [
          ['TC-D-01', 'Semua', 'Tidak ada, test positif', '201'],
          ['TC-D-02', 'R1.1', 'Nama 1 karakter', '422'],
          ['TC-D-03', 'R1.1', 'Nama 2 karakter', '201'],
          ['TC-D-04', 'R1.1', 'Nama 50 karakter', '201'],
          ['TC-D-05', 'R1.1', 'Nama 51 karakter', '422'],
          ['TC-D-06', 'R1.1', 'Nama hanya spasi', '422'],
          ['TC-D-07', 'R1.2', 'Email `lina@contoh`', '422'],
          ['TC-D-08', 'R1.2', 'Email `ayu@contoh.id` yang sudah terdaftar', '409'],
          ['TC-D-09', 'R1.2', 'Email `AYU@contoh.id`, terdaftar dengan huruf berbeda', '409'],
          ['TC-D-10', 'R1.3', 'Umur 16', '422'],
          ['TC-D-11', 'R1.3', 'Umur 17', '201'],
          ['TC-D-12', 'R1.3', 'Umur 18', '201'],
          ['TC-D-13', 'R1.3', 'Umur 100', '201'],
          ['TC-D-14', 'R1.3', 'Umur 101', '422'],
          ['TC-D-15', 'R1.3', 'Umur 17,5', '422'],
          ['TC-D-16', 'R1.3', 'Umur berupa tulisan "dua puluh"', '422'],
          ['TC-D-17', 'R1.4', 'Password 7 karakter', '422'],
          ['TC-D-18', 'R1.4', 'Password 8 karakter', '201'],
          ['TC-D-19', 'R1.4', 'Password 64 karakter', '201'],
          ['TC-D-20', 'R1.4', 'Password 65 karakter', '422'],
          ['TC-D-21', 'R1.4', 'Password tanpa angka', '422'],
        ],
        'Data sah dasarnya nama Lina, umur 25, password rahasia123, dan email baru di setiap test.',
      ),

      h2('Langkah 6, jalankan dan laporkan'),
      p(
        'Suite sebesar ini bisa dijalankan dengan tangan lewat form, tetapi 21 kali mengisi form mudah salah ketik. Rina menjalankannya lewat skrip kecil yang mengirim setiap baris ke server, lalu membandingkan kode balasannya dengan kolom harapan. Cara menulis skrip seperti itu diajarkan di kategori QA Automation. Yang penting di sini adalah rancangannya, karena skrip hanya menjalankan apa yang sudah dirancang. Sebelum menjalankan, database Kedai Buku dikembalikan ke keadaan awal.',
      ),
      checklist(
        'qa-basic/daftar-periksa-test-suite',
        'Daftar periksa sebelum menjalankan test suite',
        'Setiap test case mencatat requirement asalnya',
        'Setiap test case negatif hanya berisi satu nilai invalid',
        'Setiap expected result diturunkan dari requirement, bukan dari perilaku aplikasi',
        'Test yang expected result-nya belum diketahui dikeluarkan dulu dan dicatat sebagai pertanyaan',
        'Data uji tidak saling bentrok, misalnya setiap pendaftaran memakai email baru',
        'Database dikembalikan ke keadaan awal sebelum suite dijalankan',
        'Versi aplikasi dan tanggal dicatat bersama hasilnya',
      ),

      h2('Rangkuman'),
      ul(
        'Test suite yang baik menggabungkan beberapa teknik, karena setiap teknik menemukan jenis bug yang berbeda.',
        'Susunannya dimulai dari requirement, lalu partisi, lalu nilai batas, lalu serangan, lalu dibersihkan dari tumpang tindih.',
        'Test yang expected result-nya belum diketahui dikeluarkan dan dicatat sebagai pertanyaan, bukan diisi dengan tebakan.',
        'Data uji harus bebas dari sisa putaran sebelumnya, atau hasilnya bisa menyesatkan ke dua arah.',
        'Laporan hasil memuat jumlah, bug yang ditemukan, dan bagian yang sudah terbukti bekerja, bukan hanya pass rate.',
      ),

      h2('Studi kasus di project nyata'),
      p('Rina menjalankan suite terhadap Kedai Buku 1.4.2 dengan database yang baru direset.'),
      code(
        'bash',
        `
        $ node suite-pendaftaran.mjs
        LULUS  TC-D-01  R1.1-R1.4  harapan 201, dapat 201
        LULUS  TC-D-02  R1.1       harapan 422, dapat 422
        LULUS  TC-D-03  R1.1       harapan 201, dapat 201
        LULUS  TC-D-04  R1.1       harapan 201, dapat 201
        LULUS  TC-D-05  R1.1       harapan 422, dapat 422
        LULUS  TC-D-06  R1.1       harapan 422, dapat 422
        LULUS  TC-D-07  R1.2       harapan 422, dapat 422
        LULUS  TC-D-08  R1.2       harapan 409, dapat 409
        GAGAL  TC-D-09  R1.2       harapan 409, dapat 201
        LULUS  TC-D-10  R1.3       harapan 422, dapat 422
        GAGAL  TC-D-11  R1.3       harapan 201, dapat 422
        LULUS  TC-D-12  R1.3       harapan 201, dapat 201
        LULUS  TC-D-13  R1.3       harapan 201, dapat 201
        LULUS  TC-D-14  R1.3       harapan 422, dapat 422
        LULUS  TC-D-15  R1.3       harapan 422, dapat 422
        LULUS  TC-D-16  R1.3       harapan 422, dapat 422
        LULUS  TC-D-17  R1.4       harapan 422, dapat 422
        LULUS  TC-D-18  R1.4       harapan 201, dapat 201
        LULUS  TC-D-19  R1.4       harapan 201, dapat 201
        GAGAL  TC-D-20  R1.4       harapan 422, dapat 201
        LULUS  TC-D-21  R1.4       harapan 422, dapat 422

        21 test case, 18 lulus, 3 gagal
        $ echo $?
        1
        `,
      ),
      p(
        'Tiga test gagal, dan masing-masing ditemukan oleh teknik yang berbeda. TC-D-09 dari equivalence partitioning, TC-D-11 dan TC-D-20 dari boundary value analysis. Seandainya suite hanya memakai satu teknik, paling sedikit satu bug akan lolos. Skripnya keluar dengan exit code 1, sehingga kalau suite ini kelak dipasang di pipeline, rilis akan berhenti dengan sendirinya.',
      ),
      p('Laporan Rina untuk pemilik toko ditulis dalam satu kalimat ringkas, lalu rinciannya.'),
      code(
        'text',
        `
        Form pendaftaran 1.4.2 belum layak rilis: 3 dari 21 test gagal, tiga bug berbeda.

        Gagal
          R1.2  AYU@contoh.id bisa mendaftar padahal ayu@contoh.id sudah ada (TC-D-09)
          R1.3  Umur 17 ditolak padahal batas bawahnya 17 (TC-D-11)
          R1.4  Password 65 karakter diterima padahal batas atasnya 64 (TC-D-20)

        Terbukti bekerja
          R1.1  Seluruh batas panjang nama dan nama berisi spasi
          R1.3  Batas atas umur, pecahan, dan umur berupa tulisan
          R1.4  Batas bawah password dan password tanpa angka

        Belum diuji, menunggu jawaban
          Email yang diawali atau diakhiri spasi
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Keesokan harinya, seorang rekan menjalankan suite yang sama tanpa mereset database lebih dulu. Hasilnya berbeda jauh.',
      ),
      code(
        'text',
        `
        GAGAL  TC-D-01  R1.1-R1.4  harapan 201, dapat 409
        GAGAL  TC-D-03  R1.1       harapan 201, dapat 409
        GAGAL  TC-D-04  R1.1       harapan 201, dapat 409
        LULUS  TC-D-09  R1.2       harapan 409, dapat 409
        GAGAL  TC-D-12  R1.3       harapan 201, dapat 409
        GAGAL  TC-D-13  R1.3       harapan 201, dapat 409
        GAGAL  TC-D-18  R1.4       harapan 201, dapat 409
        GAGAL  TC-D-19  R1.4       harapan 201, dapat 409
        GAGAL  TC-D-20  R1.4       harapan 422, dapat 409

        21 test case, 12 lulus, 9 gagal
        `,
        {
          caption:
            'Hanya sembilan baris yang hasilnya berubah dan ringkasannya yang ditampilkan. Dua belas test lain hasilnya sama dengan putaran pertama.',
        },
      ),
      p(
        'Sekilas, sembilan kegagalan terdengar lebih buruk daripada tiga. Kenyataannya putaran ini lebih menyesatkan, ke dua arah sekaligus. Kode 409 di banyak baris berarti email yang dipakai sudah terdaftar, dan memang sudah, karena didaftarkan di putaran pertama. Kegagalan itu palsu, bukan bug.',
      ),
      p(
        'Yang lebih berbahaya ada di baris TC-D-09. Test ini sekarang **lulus**. `AYU@contoh.id` ditolak dengan 409, bukan karena aplikasinya sudah benar membandingkan huruf besar dan kecil, melainkan karena `AYU@contoh.id` sendiri sudah terdaftar persis sama dari putaran pertama. Bug-nya masih ada, tetapi tertutup oleh sisa data. Hal yang sama terjadi pada TC-D-20, yang kini gagal dengan alasan yang salah, sehingga bug password 65 karakter tidak lagi terlihat dari angkanya.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`harapan 201, dapat 409` di banyak baris',
            'Email dari putaran sebelumnya masih ada di database',
            'Reset database sebelum menjalankan suite, atau buat email yang unik di setiap putaran',
          ],
          [
            '`LULUS TC-D-09` di putaran kedua',
            'Data sisa membuat test lulus dengan alasan yang salah',
            'Jangan percaya hasil putaran dengan data kotor, termasuk yang lulus',
          ],
          [
            '`21 test case, 12 lulus, 9 gagal`',
            'Angka ringkasan mencampur kegagalan palsu dan sungguhan',
            'Baca setiap baris yang gagal sebelum menyimpulkan apa pun dari ringkasannya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan saat menyusun dan menjalankan test suite biasanya bukan di rancangan test case-nya, melainkan di sekitarnya.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan suite tanpa mereset data',
            'Data lama tidak mengganggu',
            'Putaran kedua menghasilkan kegagalan palsu dan menyembunyikan bug di TC-D-09',
          ],
          [
            'Hanya memakai satu teknik untuk menyusun suite',
            'Tekniknya sudah terbukti',
            'Setiap teknik di suite ini menemukan bug yang tidak ditemukan teknik lain',
          ],
          [
            'Mengisi expected result untuk kasus yang belum dijawab pemilik toko',
            'Supaya suite lengkap',
            'Test itu akan lulus atau gagal berdasarkan tebakan, bukan requirement',
          ],
          [
            'Melaporkan pass rate saja',
            'Satu angka mudah dibaca',
            '86 persen terdengar hampir siap, padahal tiga bug masing-masing cukup untuk menolak rilis',
          ],
          [
            'Hanya melaporkan yang gagal',
            'Yang lulus kan tidak perlu ditindaklanjuti',
            'Pemilik toko tidak tahu bagian mana yang sudah terbukti aman',
          ],
        ],
      ),
      p(
        'Baris pertama mengajarkan hal yang lebih luas dari sekadar mereset database. Sebuah test hanya bisa dipercaya kalau keadaan awalnya diketahui. Itulah kenapa prasyarat di sub-bab 2.1 bukan formalitas, dan kenapa Bab 3 dimulai dengan menyiapkan environment dan data uji sebelum menguji apa pun.',
      ),
      callout(
        'tip',
        'Curigai test yang tiba-tiba lulus',
        'Ketika test yang kemarin gagal hari ini lulus tanpa ada perbaikan yang dirilis, jangan langsung bersyukur. Periksa dulu apakah data, environment, atau versinya berubah. Test yang lulus karena alasan yang salah lebih berbahaya daripada test yang gagal, karena tidak ada yang akan memeriksanya lagi.',
      ),

      references(
        {
          label: 'test suite',
          href: 'https://glossary.istqb.org/en_US/term/test-suite',
          source: 'ISTQB Glossary',
        },
        {
          label: 'test data',
          href: 'https://glossary.istqb.org/en_US/term/test-data',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bab 4 silabusnya memuat seluruh teknik yang digabungkan di sub-bab ini',
        },
      ),
    ],
  ),
];
