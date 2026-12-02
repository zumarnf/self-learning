import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Makroekonomi — Chapter 6, five lessons.
 *
 * What money is for, how Indonesia measures it, what a bank's balance sheet looks like, how banks create
 * money, and how banks are supervised and deposits guaranteed. Official material: Bank Indonesia's Seri
 * Kebanksentralan No. 1 on money, its money supply release and report for October 2026, its Monetary
 * Policy Report for the third quarter of 2026, UU 7/2011 on currency as amended by UU 4/2023, Pasal 6 of
 * the OJK law as last amended by UU 4/2026, the Bank of England's 2014 article on money creation, and
 * the deposit insurer LPS (its FAQ, profile, June 2026 press release, and current guarantee rate). The
 * bank balance sheet, the deposit expansion, and the depositor's accounts are labelled illustrations.
 *
 * OpenStax is cited by section title only (planning.md, K18). plans/jalur-ekonomi/hitung/makro6.py
 * recomputes every result and checks every official figure against the dated copies in sumber/.
 */
export const lessons: LessonDraft[] = [
  written(
    'fungsi-uang',
    'Fungsi Uang',
    9,
    'Masalah barter dan kebetulan ganda, empat fungsi uang menurut Bank Indonesia, perjalanan uang dari logam sampai uang fiat, uang giral, dan uang elektronik, Rupiah sebagai mata uang wajib di Indonesia termasuk Rupiah digital, serta porsi uang tunai dalam uang beredar Indonesia Oktober 2026.',
    [
      p(
        'Bu Rina punya kopi dan butuh beras. Petani beras di desa sebelah butuh pupuk, bukan kopi. Penjual pupuk butuh kain, bukan beras. Tanpa uang, Bu Rina harus mencari rantai tukar-menukar yang pas sebelum bisa makan nasi. Dengan uang, ia cukup menjual kopinya kepada siapa saja lalu membeli beras dari siapa saja.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Cerita Bu Rina adalah ilustrasi. Fungsi dan sejarah uang berasal dari buku Seri Kebanksentralan No. 1 Bank Indonesia. Ketentuan Rupiah berasal dari Undang-Undang Nomor 7 Tahun 2011 tentang Mata Uang sebagaimana diubah Undang-Undang Nomor 4 Tahun 2023. Angka uang beredar berasal dari laporan Uang Beredar Bank Indonesia Oktober 2026.',
      ),

      terms(
        {
          term: 'barter',
          meaning:
            'Pertukaran barang dengan barang tanpa uang. Contohnya menukar ayam dengan garam.',
        },
        {
          term: 'kebetulan ganda (double coincidence of wants)',
          meaning:
            'Menurut Bank Indonesia, syarat barter bahwa dua orang kebetulan bertemu dan kebetulan saling membutuhkan barang milik yang lain. Contohnya pemilik ayam yang harus menemukan pemilik garam yang justru butuh ayam.',
        },
        {
          term: 'alat tukar (medium of exchange)',
          meaning:
            'Fungsi uang sebagai sesuatu yang diterima umum untuk membayar barang dan jasa. Contohnya Rp18.000 untuk segelas kopi susu.',
        },
        {
          term: 'penyimpan nilai (store of value)',
          meaning:
            'Fungsi uang sebagai cara menyimpan kekayaan untuk dipakai nanti. Contohnya tabungan untuk biaya sekolah tahun depan.',
        },
        {
          term: 'satuan hitung (unit of account)',
          meaning:
            'Fungsi uang sebagai ukuran yang sama untuk menilai semua barang. Contohnya harga beras dan harga motor yang sama-sama ditulis dalam rupiah.',
        },
        {
          term: 'ukuran pembayaran tertunda (standard of deferred payment)',
          meaning:
            'Fungsi uang sebagai ukuran utang yang dibayar di masa depan. Contohnya pinjaman Rp1 juta yang dilunasi lima tahun lagi.',
        },
        {
          term: 'uang fiat (fiat money)',
          meaning:
            'Menurut Bank Indonesia, uang yang nilai nominalnya lebih besar daripada nilai bahannya, dan diterima karena disepakati. Contohnya uang kertas yang kita pakai sekarang.',
        },
        {
          term: 'uang kartal dan uang giral (currency and deposit money)',
          meaning:
            'Uang kartal adalah uang kertas dan logam yang dikeluarkan bank sentral, uang giral adalah simpanan di bank yang bisa dipakai membayar. Contohnya selembar Rp50.000 dan saldo rekening giro.',
        },
        {
          term: 'Rupiah digital',
          meaning:
            'Macam Rupiah ketiga di samping Rupiah kertas dan Rupiah logam menurut Undang-Undang Mata Uang sebagaimana diubah Undang-Undang Nomor 4 Tahun 2023, yang hanya boleh dikelola Bank Indonesia. Contohnya Rupiah dalam bentuk digital yang diterbitkan Bank Indonesia sebagai alat pembayaran yang sah.',
        },
      ),

      h2('1. Masalah barter'),
      p(
        'Buku Seri Kebanksentralan No. 1 Bank Indonesia memberi contoh orang yang punya banyak ayam dan sangat butuh garam. Tanpa uang, ia harus bertemu orang yang punya garam dan sekaligus ingin ayam. Syarat ini disebut kebetulan ganda. Kebetulan pertama adalah bertemu orang yang mau bertukar, dan kebetulan kedua adalah barang mereka saling dibutuhkan.',
      ),
      p(
        'Makin rumit perekonomian, makin sulit kebetulan ganda dipenuhi. Bu Rina yang butuh beras harus menemukan petani yang kebetulan butuh kopi. Uang memutus rantai itu, karena semua orang mau menerima uang walaupun tidak butuh kopi.',
      ),

      h2('2. Empat fungsi uang'),
      p('Menurut buku yang sama, uang pada dasarnya berfungsi sebagai empat hal.'),
      table(
        ['Fungsi', 'Artinya', 'Contoh'],
        [
          ['Alat tukar', 'Diterima umum untuk membayar', 'Membayar kopi susu Rp18.000'],
          [
            'Penyimpan nilai',
            'Menyimpan kekayaan untuk dipakai nanti',
            'Tabungan untuk biaya sekolah tahun depan',
          ],
          [
            'Satuan hitung',
            'Ukuran yang sama untuk menilai semua barang',
            'Seekor sapi dan dua ekor kambing sama-sama dinilai dalam rupiah',
          ],
          [
            'Ukuran pembayaran tertunda',
            'Ukuran utang yang dibayar di masa depan',
            'Pinjaman Rp1 juta yang dilunasi lima tahun lagi',
          ],
        ],
        'Empat fungsi uang menurut buku Seri Kebanksentralan No. 1 Bank Indonesia. Contoh sapi, kambing, dan pinjaman lima tahun berasal dari buku itu.',
      ),
      p(
        'Buku itu memberi alasan yang mudah diingat untuk fungsi keempat. Lebih masuk akal meminjamkan Rp1 juta selama lima tahun daripada meminjamkan seekor kambing, karena kambing lima tahun lagi sudah berbeda dengan kambing semula. Inflasi dari Bab 4 melemahkan fungsi penyimpan nilai dan ukuran pembayaran tertunda, karena rupiah yang sama membeli lebih sedikit di masa depan.',
      ),

      h2('3. Dari logam ke uang fiat'),
      p(
        'Buku yang sama menceritakan bahwa logam dipilih menjadi uang karena bisa dipecah menjadi satuan kecil, mudah dibawa, tahan lama, dan tidak mudah rusak. Emas dan perak lama menjadi alat tukar yang banyak dipakai.',
      ),
      p(
        'Uang kertas yang kita pakai sekarang berbeda. Nilai nominalnya jauh lebih besar daripada nilai kertasnya, dan menurut buku itu uang seperti ini disebut uang fiat, yang diakui sebagai tanda setuju. Buku itu juga mencatat bahwa jaminan emas atas uang kertas mengalami pasang surut, bahkan sempat tidak dijamin sama sekali sesaat setelah Perang Dunia I. Nilai uang fiat bertumpu pada kepercayaan bahwa orang lain akan menerimanya, dan kepercayaan itu dijaga dengan inflasi yang rendah dan stabil.',
      ),
      p(
        'Uang juga tidak harus berwujud. Simpanan di bank yang bisa dipakai membayar disebut uang giral, dan buku itu menyebut bank umum ikut menciptakan uang giral. Sub-bab 6.4 membahas caranya.',
      ),

      h2('4. Rupiah'),
      p(
        'Undang-Undang Nomor 7 Tahun 2011 tentang Mata Uang menetapkan mata uang Negara Kesatuan Republik Indonesia adalah Rupiah, disimbolkan Rp. Undang-Undang Nomor 4 Tahun 2023 tentang Pengembangan dan Penguatan Sektor Keuangan mengubah Pasal 2 undang-undang itu, sehingga macam Rupiah kini terdiri atas Rupiah kertas, Rupiah logam, dan Rupiah digital. Pasal 14A yang disisipkan undang-undang itu menetapkan Bank Indonesia sebagai satu-satunya lembaga yang berwenang mengelola Rupiah digital, mulai dari perencanaan, penerbitan, pengedaran, sampai penatausahaan.',
      ),
      p(
        'Pasal 21 ayat (1) undang-undang yang sama, yang tidak diubah, mewajibkan Rupiah digunakan dalam setiap transaksi yang mempunyai tujuan pembayaran, penyelesaian kewajiban lain yang harus dipenuhi dengan uang, dan transaksi keuangan lainnya yang dilakukan di wilayah Indonesia. Ayat (2) memberi pengecualian, antara lain untuk transaksi perdagangan internasional dan simpanan di bank dalam valuta asing. Kewajiban ini menjaga fungsi Rupiah sebagai satuan hitung bersama di seluruh negeri.',
      ),

      h2('Coba sendiri'),
      p('Tentukan fungsi uang yang paling menonjol dalam setiap kejadian berikut.'),
      table(
        ['Kejadian', 'Fungsi yang paling menonjol'],
        [
          ['Dimas membandingkan harga dua ponsel di dua toko', 'Satuan hitung'],
          ['Sari menyisihkan uang saku untuk membeli laptop tahun depan', 'Penyimpan nilai'],
          ['Bu Rina membayar pemasok susu', 'Alat tukar'],
          [
            'Pak Darto meminjamkan uang kepada adiknya untuk dilunasi tiga tahun lagi',
            'Ukuran pembayaran tertunda',
          ],
        ],
        'Jawaban Coba sendiri. Kejadiannya ilustrasi.',
      ),
      p(
        'Dalam banyak kejadian beberapa fungsi bekerja bersama. Saat Bu Rina membayar pemasok, rupiah juga menjadi satuan hitung untuk tagihannya. Yang ditanyakan di sini adalah fungsi yang paling menonjol.',
      ),

      h2('Rangkuman'),
      ul(
        'Barter membutuhkan kebetulan ganda, dan uang menghapus syarat itu.',
        'Menurut Bank Indonesia, uang berfungsi sebagai alat tukar, penyimpan nilai, satuan hitung, dan ukuran pembayaran tertunda.',
        'Uang kertas sekarang adalah uang fiat yang nilainya bertumpu pada kepercayaan, bukan pada bahannya.',
        'Macam Rupiah terdiri atas Rupiah kertas, logam, dan digital, dan Rupiah wajib dipakai dalam transaksi pembayaran di Indonesia.',
        'Sebagian besar uang beredar berupa simpanan di bank, bukan uang tunai.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut laporan Uang Beredar Bank Indonesia, pada Oktober 2026 uang beredar dalam arti luas, M2, mencapai Rp10.698,0 triliun. Uang kartal di luar bank umum dan BPR, yaitu uang tunai yang dipegang masyarakat, hanya Rp1.248,7 triliun.',
      ),
      code(
        'text',
        `
        porsi uang tunai = 1.248,7 ÷ 10.698,0 × 100 ≈ 11,67 persen
        porsi lainnya    = 100 - 11,67 = 88,33 persen
        `,
        {
          caption:
            'Porsi uang kartal dalam M2 Oktober 2026, dari Tabel 1 laporan Uang Beredar Bank Indonesia.',
        },
      ),
      p(
        'Hampir 9 dari setiap 10 rupiah uang beredar berupa simpanan di bank dan surat berharga, bukan uang tunai. Laporan yang sama mencatat uang elektronik sebesar Rp19,6 triliun, tumbuh 23,8 persen dibanding setahun sebelumnya, jauh lebih cepat daripada M2 yang tumbuh 9,3 persen. Fungsi uang tetap sama, tetapi wujudnya makin jauh dari lembaran kertas.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Uang sering disamakan dengan uang tunai.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Uang adalah uang kertas dan logam"',
            'Itulah wujud uang yang paling sering dipegang',
            'Uang tunai hanya sekitar 11,67 persen dari M2 Oktober 2026. Sebagian besar uang berupa simpanan di bank',
          ],
          [
            '"Uang bernilai karena dijamin emas"',
            'Dulu uang memang terkait logam mulia',
            'Uang kertas sekarang adalah uang fiat yang nilainya bertumpu pada kepercayaan. Menurut Bank Indonesia, jaminan emas atas uang kertas sudah lama mengalami pasang surut',
          ],
          [
            '"Boleh memakai mata uang apa saja di Indonesia asal kedua pihak setuju"',
            'Jual beli terasa urusan dua pihak',
            'Pasal 21 Undang-Undang Mata Uang mewajibkan Rupiah untuk transaksi pembayaran di wilayah Indonesia, dengan pengecualian yang diatur, seperti perdagangan internasional',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membedakan fungsi dan wujud uang biasanya terjadi pada contoh sehari-hari.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyebut harga di label sebagai fungsi alat tukar',
            'Harga dan pembayaran selalu muncul bersama',
            'Label harga memakai uang sebagai satuan hitung. Fungsi alat tukar baru bekerja saat uang berpindah tangan',
          ],
          [
            'Menghitung uang beredar hanya dari uang yang dicetak',
            'Bank sentral yang mencetak uang',
            'Simpanan di bank juga uang. Pada Oktober 2026 uang kartal di luar bank Rp1.248,7 triliun, sedangkan M2 Rp10.698,0 triliun',
          ],
          [
            'Menganggap uang tetap menjadi penyimpan nilai yang sempurna',
            'Jumlah rupiah di tabungan tidak berkurang',
            'Inflasi menurunkan daya beli rupiah yang disimpan, seperti dihitung di sub-bab 4.3',
          ],
        ],
      ),

      references(
        {
          label: '27.1 Defining Money by Its Functions',
          href: 'https://openstax.org/books/principles-economics-3e/pages/27-1-defining-money-by-its-functions',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang fungsi uang',
        },
        {
          label: 'Uang',
          href: 'https://www.bi.go.id/id/bi-institute/policy-mix/Documents/Uang_BINS.pdf',
          source: 'Bank Indonesia, Seri Kebanksentralan No. 1, Solikin dan Suseno',
          note: 'Fungsi uang, barter, uang fiat, dan uang giral',
        },
        {
          label: 'UU No. 7 Tahun 2011 tentang Mata Uang',
          href: 'https://peraturan.bpk.go.id/Details/39182/uu-no-7-tahun-2011',
          source: 'JDIH BPK',
          note: 'Pasal 2 dan Pasal 21 tentang Rupiah dan kewajiban penggunaannya',
        },
        {
          label: 'UU No. 4 Tahun 2023 tentang Pengembangan dan Penguatan Sektor Keuangan',
          href: 'https://peraturan.bpk.go.id/Details/240203/uu-no-4-tahun-2023',
          source: 'JDIH BPK',
          note: 'Pasal 10 yang menambahkan Rupiah digital',
        },
        {
          label: 'Uang Beredar pada Oktober 2026 Tumbuh Lebih Tinggi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825626.aspx',
          source: 'Bank Indonesia',
          note: 'M2, uang kartal, dan uang elektronik Oktober 2026',
        },
      ),
    ],
  ),

  written(
    'ukuran-uang-beredar',
    'Ukuran Uang Beredar',
    8,
    'Uang diukur bertingkat menurut seberapa mudah dibelanjakan, komponen uang beredar sempit M1 dan uang beredar luas M2 menurut Bank Indonesia, uang primer M0, faktor yang memengaruhi pertumbuhan M2, serta data uang beredar Indonesia Oktober 2026.',
    [
      p(
        'Uang tunai di dompet bisa langsung dibelanjakan. Saldo tabungan bisa dipakai lewat kartu debit atau transfer. Deposito harus menunggu jatuh tempo atau dicairkan lebih dulu. Ketiganya uang, tetapi kemudahannya untuk dibelanjakan berbeda. Karena itu Bank Indonesia tidak mengukur uang dengan satu angka, melainkan bertingkat.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Semua angka berasal dari siaran pers Bank Indonesia 23 November 2026 dan laporan Uang Beredar (M2) dan Faktor yang Memengaruhi Oktober 2026. Angka Oktober 2026 masih berstatus sementara.',
      ),

      terms(
        {
          term: 'likuiditas (liquidity)',
          meaning:
            'Seberapa mudah dan cepat sesuatu dipakai untuk membayar tanpa kehilangan nilai. Contohnya uang tunai yang lebih likuid daripada deposito.',
        },
        {
          term: 'uang beredar sempit (narrow money, M1)',
          meaning:
            'Menurut Bank Indonesia, uang kartal di luar bank umum dan BPR, giro rupiah termasuk uang elektronik, dan tabungan rupiah yang dapat ditarik sewaktu-waktu. Contohnya Rp6.102,4 triliun pada Oktober 2026.',
        },
        {
          term: 'uang kuasi (quasi money)',
          meaning:
            'Simpanan yang tidak langsung bisa dipakai membayar, yaitu simpanan berjangka, tabungan lainnya, dan giro valas. Contohnya Rp4.514,2 triliun pada Oktober 2026.',
        },
        {
          term: 'uang beredar luas (broad money, M2)',
          meaning:
            'M1 ditambah uang kuasi dan surat berharga selain saham. Bank Indonesia juga menyebutnya likuiditas perekonomian. Contohnya Rp10.698,0 triliun pada Oktober 2026.',
        },
        {
          term: 'uang primer (base money, M0)',
          meaning:
            'Uang yang dikeluarkan bank sentral, yaitu uang kartal yang diedarkan dan giro bank umum di Bank Indonesia. Contohnya M0 adjusted Rp2.265,4 triliun pada Oktober 2026.',
        },
        {
          term: 'surat berharga selain saham (securities other than shares)',
          meaning:
            'Menurut catatan Bank Indonesia, surat berharga yang diterbitkan BI dan bank dan dimiliki sektor swasta dalam negeri, seperti sertifikat deposito dan obligasi berjangka sampai satu tahun. Contohnya Rp81,4 triliun pada Oktober 2026.',
        },
      ),

      h2('1. Kenapa bertingkat'),
      p(
        'Ukuran uang disusun dari yang paling likuid. M1 hanya memuat yang bisa langsung dipakai membayar. M2 menambahkan simpanan yang perlu dicairkan dulu. Makin luas ukurannya, makin banyak bentuk kekayaan yang dihitung sebagai uang.',
      ),
      p(
        'Kedua ukuran berguna untuk pertanyaan berbeda. M1 menggambarkan uang yang siap dibelanjakan, sedangkan M2 menggambarkan seluruh likuiditas yang bisa cepat berubah menjadi belanja. Bank Indonesia menyebut M2 sebagai likuiditas perekonomian.',
      ),

      h2('2. Komponen M1 dan M2'),
      image(
        '/images/ekonomi/komposisi-m2-oktober-2026.png',
        'Diagram batang mendatar komponen M2 Oktober 2026 dalam triliun rupiah. Tiga batang biru untuk M1, yaitu uang kartal di luar bank 1.248,7, giro rupiah 2.194,9, dan tabungan rupiah ditarik sewaktu-waktu 2.658,9. Tiga batang oranye untuk uang kuasi, yaitu simpanan berjangka 3.318,5, batang terpanjang, tabungan lainnya 350,3, dan giro valas 845,4. Satu batang hijau pendek untuk surat berharga selain saham 81,4.',
        640,
        440,
        'Komponen terbesar M2 adalah simpanan berjangka, sedangkan uang tunai berada di urutan keempat. Diagram digambar dengan matplotlib dari Tabel 1 laporan Uang Beredar Bank Indonesia.',
      ),
      table(
        ['Ukuran', 'Komponen, Oktober 2026', 'Nilai'],
        [
          ['M1', 'Uang kartal di luar bank umum dan BPR', 'Rp1.248,7 triliun'],
          ['M1', 'Giro rupiah, termasuk uang elektronik Rp19,6 triliun', 'Rp2.194,9 triliun'],
          ['M1', 'Tabungan rupiah yang dapat ditarik sewaktu-waktu', 'Rp2.658,9 triliun'],
          ['Uang kuasi', 'Simpanan berjangka rupiah dan valas', 'Rp3.318,5 triliun'],
          ['Uang kuasi', 'Tabungan lainnya rupiah dan valas', 'Rp350,3 triliun'],
          ['Uang kuasi', 'Giro valas', 'Rp845,4 triliun'],
          ['Surat berharga', 'Surat berharga selain saham', 'Rp81,4 triliun'],
        ],
        'Uang beredar dan komponennya, Oktober 2026, dari Tabel 1 laporan Uang Beredar Bank Indonesia. Angkanya sementara.',
      ),
      code(
        'text',
        `
        M1         = 1.248,7 + 2.194,9 + 2.658,9 = 6.102,5, ditulis BI 6.102,4 triliun rupiah
        uang kuasi = 3.318,5 + 350,3 + 845,4 = 4.514,2 triliun rupiah
        M2         = 6.102,4 + 4.514,2 + 81,4 = 10.698,0 triliun rupiah
        porsi M1   = 6.102,4 ÷ 10.698,0 × 100 ≈ 57,0 persen
        `,
        {
          caption:
            'Menjumlahkan komponen uang beredar Oktober 2026. Selisih 0,1 pada M1 berasal dari pembulatan.',
        },
      ),

      h2('3. Uang primer'),
      p(
        'Di bawah M1 ada ukuran yang lebih sempit lagi, yaitu uang primer atau M0. Uang primer adalah uang yang dikeluarkan bank sentral sendiri, berupa uang kartal yang diedarkan dan giro bank umum di Bank Indonesia. Menurut laporan yang sama, M0 adjusted pada Oktober 2026 tercatat Rp2.265,4 triliun, tumbuh 7,0 persen. Bank Indonesia menyebutnya adjusted karena sudah memisahkan dampak insentif likuiditas yang menurunkan giro bank di Bank Indonesia.',
      ),
      p(
        'Uang primer jauh lebih kecil daripada M2. Selisihnya adalah simpanan yang tercipta di sistem perbankan, yang dibahas di sub-bab 6.4.',
      ),

      h2('4. Apa yang menggerakkan M2'),
      p(
        'Laporan Bank Indonesia tidak hanya mencatat besar M2, tetapi juga faktor yang memengaruhinya. Pada Oktober 2026, pertumbuhan M2 terutama dipengaruhi aktiva luar negeri bersih, yang tumbuh 2,0 persen setelah turun 6,9 persen pada September, dan penyaluran kredit yang tumbuh 12,7 persen. Kredit menjadi faktor karena, seperti dibahas di sub-bab 6.4, kredit bank menciptakan simpanan baru.',
      ),

      h2('5. Definisi yang berubah'),
      p(
        'Isi setiap ukuran uang bisa berubah dari waktu ke waktu. Buku Seri Kebanksentralan No. 1 Bank Indonesia yang terbit 2002 menjelaskan bahwa tabungan dan deposito berjangka tidak dapat ditarik sewaktu-waktu, sehingga uang di dalamnya disebut uang kuasi. Tabel 1 laporan Uang Beredar Oktober 2026 justru memasukkan tabungan rupiah yang dapat ditarik sewaktu-waktu ke dalam M1, dan memasukkan uang elektronik ke dalam giro rupiah. Tabel itu tidak menjelaskan alasan penggolongannya, tetapi nama komponennya menunjukkan bahwa yang masuk M1 hanya tabungan yang bisa ditarik kapan saja.',
      ),
      p(
        'Akibatnya, angka M1 dari buku lama dan dari laporan sekarang tidak bisa dibandingkan begitu saja. Sebelum membandingkan dua angka uang beredar dari waktu yang jauh berbeda, periksa dulu apa saja yang dihitung di dalamnya, seperti saran membandingkan angka pengangguran dengan definisi yang sama di sub-bab 3.1.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan angka Oktober 2026, berapa porsi uang kuasi dan porsi surat berharga selain saham dalam M2?',
      ),
      code(
        'text',
        `
        porsi uang kuasi     = 4.514,2 ÷ 10.698,0 × 100 ≈ 42,20 persen
        porsi surat berharga = 81,4 ÷ 10.698,0 × 100 ≈ 0,76 persen
        `,
        { caption: 'Jawaban Coba sendiri, dari Tabel 1 laporan Uang Beredar Bank Indonesia.' },
      ),
      p(
        'Porsi M1 sekitar 57,0 persen, uang kuasi sekitar 42,20 persen, dan surat berharga kurang dari 1 persen. Jumlahnya kembali ke sekitar 100 persen.',
      ),

      h2('Rangkuman'),
      ul(
        'Uang diukur bertingkat dari yang paling likuid sampai yang paling luas.',
        'M1 terdiri atas uang kartal di luar bank, giro rupiah termasuk uang elektronik, dan tabungan rupiah yang dapat ditarik sewaktu-waktu.',
        'M2 adalah M1 ditambah uang kuasi dan surat berharga selain saham, dan dipakai Bank Indonesia sebagai ukuran likuiditas perekonomian.',
        'Uang primer M0 adalah uang yang dikeluarkan bank sentral, jauh lebih kecil daripada M2.',
        'Pertumbuhan M2 dipengaruhi antara lain aktiva luar negeri bersih dan penyaluran kredit.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Siaran pers Bank Indonesia tanggal 23 November 2026 berjudul Uang Beredar pada Oktober 2026 Tumbuh Lebih Tinggi. M2 tumbuh 9,3 persen dibanding Oktober 2025, lebih tinggi daripada pertumbuhan September 2026 sebesar 8,5 persen, sehingga mencapai Rp10.698,0 triliun. Pertumbuhan itu didorong M1 yang tumbuh 9,5 persen dan uang kuasi yang tumbuh 8,3 persen.',
      ),
      p(
        'Di dalam M1, giro rupiah tumbuh 9,9 persen, uang kartal di luar bank tumbuh 12,60 persen, dan tabungan rupiah yang dapat ditarik sewaktu-waktu tumbuh 7,7 persen. Uang kartal yang diedarkan, bagian dari uang primer, tumbuh 11,5 persen, sedangkan giro bank umum di Bank Indonesia adjusted turun 2,4 persen.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Angka uang beredar sering dibaca seperti jumlah uang yang dicetak.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Uang beredar naik berarti bank sentral mencetak uang lebih banyak"',
            'Bank sentral yang mengedarkan uang kartal',
            'Sebagian besar M2 berupa simpanan di bank. Pada Oktober 2026 pertumbuhan M2 dipengaruhi antara lain penyaluran kredit yang tumbuh 12,7 persen',
          ],
          [
            '"Deposito bukan uang karena tidak bisa langsung dibelanjakan"',
            'Deposito harus dicairkan dulu',
            'Deposito tidak masuk M1, tetapi masuk M2 sebagai uang kuasi, karena bisa dicairkan menjadi uang yang siap dibelanjakan',
          ],
          [
            '"Uang elektronik adalah ukuran uang tersendiri"',
            'Uang elektronik terasa berbeda dari tabungan',
            'Dalam tabel Bank Indonesia, uang elektronik Rp19,6 triliun tercatat sebagai bagian dari giro rupiah di dalam M1',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca tabel uang beredar biasanya terjadi pada pembulatan dan ukurannya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap ada salah hitung karena komponen M1 menjumlah 6.102,5',
            'Tabel menulis M1 sebesar 6.102,4',
            'Setiap komponen sudah dibulatkan ke satu angka desimal, sehingga jumlahnya bisa berbeda 0,1 dari total yang dihitung dari angka belum dibulatkan',
          ],
          [
            'Membandingkan M0 dan M2 seperti dua bagian yang dijumlahkan',
            'Keduanya ukuran uang',
            'M0 bukan bagian terpisah dari M2. Uang kartal yang diedarkan ada di M0, dan sebagian besarnya juga muncul di M2 sebagai uang kartal di luar bank',
          ],
          [
            'Memakai angka bulan terakhir sebagai angka final',
            'Angkanya sudah diumumkan resmi',
            'Bank Indonesia menandai angka Oktober 2026 sebagai angka sementara, jadi bisa direvisi di rilis berikutnya',
          ],
        ],
      ),

      references(
        {
          label: '27.2 Measuring Money: Currency, M1, and M2',
          href: 'https://openstax.org/books/principles-economics-3e/pages/27-2-measuring-money-currency-m1-and-m2',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang ukuran uang',
        },
        {
          label: 'Uang Beredar pada Oktober 2026 Tumbuh Lebih Tinggi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825626.aspx',
          source: 'Bank Indonesia',
          note: 'Pertumbuhan M2, M1, dan uang kuasi Oktober 2026',
        },
        {
          label: 'Uang Beredar (M2)',
          href: 'https://www.bi.go.id/id/publikasi/laporan/Documents/M2-Oktober-2026.pdf',
          source: 'Bank Indonesia, laporan Uang Beredar dan Faktor yang Memengaruhi',
          note: 'Tabel 1 komponen uang beredar dan uang primer Oktober 2026',
        },
      ),
    ],
  ),

  written(
    'bank-dan-neracanya',
    'Bank dan Neracanya',
    9,
    'Peran bank sebagai perantara antara penabung dan peminjam, neraca bank berupa aset, kewajiban, dan modal, sumber laba bank dari selisih bunga, risiko kredit macet dan risiko penarikan besar, giro wajib minimum dan penurunannya pada akhir 2026, serta data simpanan, kredit, dan suku bunga perbankan Indonesia Oktober 2026.',
    [
      p(
        'Sari menabung di bank, dan Bu Rina meminjam dari bank untuk membeli mesin kopi. Mereka tidak pernah bertemu, tetapi bank mempertemukan uang keduanya. Untuk memahami bagaimana bank bisa melakukan itu, sekaligus kenapa bank bisa gagal, kita perlu membaca neracanya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Neraca bank, bunga, dan kejadian di dalamnya adalah ilustrasi dalam miliar rupiah. Angka simpanan, kredit, dan suku bunga Indonesia berasal dari laporan Uang Beredar Bank Indonesia Oktober 2026, dan giro wajib minimum dari Laporan Kebijakan Moneter Bank Indonesia Triwulan III 2026.',
      ),

      terms(
        {
          term: 'neraca (balance sheet)',
          meaning:
            'Catatan tentang apa yang dimiliki sebuah lembaga dan dari mana dananya berasal, pada satu waktu. Contohnya neraca bank dengan aset Rp1.000 miliar.',
        },
        {
          term: 'aset (assets)',
          meaning:
            'Apa yang dimiliki atau menjadi tagihan bank. Contohnya kredit kepada nasabah dan surat berharga.',
        },
        {
          term: 'kewajiban (liabilities)',
          meaning:
            'Apa yang menjadi utang bank kepada pihak lain. Contohnya simpanan nasabah yang sewaktu-waktu bisa ditarik.',
        },
        {
          term: 'modal (equity or capital)',
          meaning:
            'Aset dikurangi kewajiban, yaitu bagian milik pemilik bank. Contohnya modal Rp100 miliar pada bank ilustrasi.',
        },
        {
          term: 'dana pihak ketiga (third-party funds, DPK)',
          meaning:
            'Istilah perbankan Indonesia untuk simpanan masyarakat berupa giro, tabungan, dan simpanan berjangka. Contohnya Rp9.961,5 triliun pada Oktober 2026.',
        },
        {
          term: 'cadangan (reserves)',
          meaning:
            'Uang tunai di kas bank dan saldo giro bank di bank sentral. Contohnya Rp90 miliar pada bank ilustrasi.',
        },
        {
          term: 'giro wajib minimum (reserve requirement, GWM)',
          meaning:
            'Saldo minimum yang wajib dipelihara bank di rekening giro di Bank Indonesia, sebesar persentase dari simpanan. Contohnya GWM rupiah bank umum konvensional yang diturunkan dari 9 persen menjadi 7 persen pada akhir 2026.',
        },
        {
          term: 'kredit macet (non-performing loan)',
          meaning:
            'Pinjaman yang tidak dibayar kembali sesuai perjanjian. Contohnya kredit Rp70 miliar yang tidak kembali.',
        },
      ),

      h2('1. Bank sebagai perantara'),
      p(
        'Bank menghimpun simpanan dari banyak orang lalu menyalurkannya sebagai kredit kepada orang lain. Peran ini disebut perantara atau intermediasi. Penabung mendapat bunga dan rasa aman, peminjam mendapat dana yang tidak bisa ia kumpulkan sendiri, dan bank menanggung pekerjaan menilai siapa yang layak dipinjami.',
      ),
      p(
        'Satu hal membuat bank berbeda dari usaha lain. Utang bank berupa simpanan yang sebagian besar bisa ditarik kapan saja, sedangkan asetnya berupa kredit yang baru kembali bertahun-tahun lagi. Perbedaan jangka waktu inilah sumber kekuatan sekaligus kerentanan bank.',
      ),

      h2('2. Neraca sebuah bank'),
      image(
        '/images/ekonomi/neraca-bank-ilustrasi.png',
        'Diagram dua batang bertumpuk dalam miliar rupiah. Batang Aset setinggi 1.000 terdiri atas cadangan 90 di bawah, surat berharga 210 di tengah, dan kredit 700 di atas. Batang Kewajiban dan modal setinggi 1.000 terdiri atas simpanan nasabah 900 dan modal 100.',
        640,
        440,
        'Kedua sisi neraca selalu sama besar, karena modal adalah selisih aset dan kewajiban. Diagram digambar dengan matplotlib dari angka ilustrasi di sub-bab ini.',
      ),
      code(
        'text',
        `
        aset                = cadangan 90 + surat berharga 210 + kredit 700 = 1.000 miliar rupiah
        kewajiban dan modal = simpanan nasabah 900 + modal 100            = 1.000 miliar rupiah
        cadangan ÷ simpanan = 90 ÷ 900 × 100 = 10 persen
        modal ÷ aset        = 100 ÷ 1.000 × 100 = 10 persen
        `,
        {
          caption:
            'Neraca bank ilustrasi dalam miliar rupiah. Cadangan berupa kas dan giro di Bank Indonesia.',
        },
      ),
      p(
        'Di sisi aset, bank menyimpan cadangan berupa kas dan giro di Bank Indonesia untuk melayani penarikan, membeli surat berharga yang mudah dijual, dan menyalurkan sebagian besar dana sebagai kredit. Di sisi lain, sebagian besar dana bank berasal dari simpanan nasabah, dan hanya sebagian kecil dari modal pemilik.',
      ),

      h2('3. Dari mana bank mendapat laba'),
      p(
        'Bank memungut bunga kredit lebih tinggi daripada bunga yang dibayarkan kepada penabung. Misalkan bunga kredit 9 persen dan bunga simpanan 5 persen setahun.',
      ),
      code(
        'text',
        `
        bunga dari kredit      = 700 × 9 ÷ 100 = 63 miliar rupiah
        bunga untuk penabung   = 900 × 5 ÷ 100 = 45 miliar rupiah
        selisih sebelum biaya  = 63 - 45 = 18 miliar rupiah
        `,
        {
          caption:
            'Selisih bunga bank ilustrasi, belum termasuk biaya pegawai, kantor, dan kredit macet.',
        },
      ),
      p(
        'Selisih 18 miliar rupiah itu harus menutup biaya pegawai, kantor, teknologi, dan kredit yang tidak kembali. Yang tersisa baru menjadi laba.',
      ),

      h2('4. Dua risiko'),
      p(
        'Risiko pertama adalah kredit macet. Kerugian kredit langsung mengurangi modal, karena simpanan nasabah tetap harus dibayar penuh. Bila kredit Rp70 miliar tidak kembali, aset turun menjadi Rp930 miliar sementara simpanan tetap Rp900 miliar, sehingga modal tinggal Rp30 miliar. Bila kredit yang macet lebih dari Rp100 miliar, modal habis dan aset tidak lagi cukup untuk membayar semua simpanan.',
      ),
      p(
        'Risiko kedua adalah penarikan besar. Bila nasabah menarik Rp150 miliar dalam waktu singkat, cadangan Rp90 miliar tidak cukup. Bank harus menjual surat berharga sebesar sisanya, dan bila itu pun belum cukup, kredit tidak bisa ditagih seketika. Bank yang sehat pun bisa kesulitan bila terlalu banyak nasabah menarik dananya bersamaan. Sub-bab 6.5 membahas cara mencegahnya.',
      ),
      code(
        'text',
        `
        kredit macet yang menghabiskan modal = 100 ÷ 700 × 100 ≈ 14,29 persen kredit
        penarikan 150 - cadangan 90          = 60 miliar rupiah dari penjualan surat berharga
        `,
        { caption: 'Dua risiko bank ilustrasi.' },
      ),

      h2('5. Giro wajib minimum'),
      p(
        'Bank Indonesia mewajibkan setiap bank menyimpan sebagian simpanan sebagai saldo giro di Bank Indonesia, yang disebut giro wajib minimum. GWM juga menjadi alat kebijakan moneter. Menurut Laporan Kebijakan Moneter Triwulan III 2026, untuk memperkuat kecukupan likuiditas rupiah, Bank Indonesia menurunkan GWM rupiah secara rata-rata bagi bank umum konvensional dari 9 persen menjadi 7 persen secara bertahap, menjadi 8 persen mulai 1 November 2026 dan 7 persen mulai 1 Desember 2026.',
      ),
      p(
        'Untuk bank ilustrasi dengan simpanan Rp900 miliar, GWM 9 persen berarti Rp81 miliar harus tersimpan di Bank Indonesia, sedangkan GWM 7 persen hanya Rp63 miliar. Selisih Rp18 miliar bisa dipakai bank untuk kebutuhan lain, termasuk menyalurkan kredit.',
      ),

      h2('Coba sendiri'),
      p(
        'Bank ilustrasi mengalami kredit macet 5 persen dari seluruh kreditnya. Berapa modalnya sekarang, dan berapa persen modal terhadap aset?',
      ),
      code(
        'text',
        `
        kredit macet = 700 × 5 ÷ 100 = 35 miliar rupiah
        modal baru   = 100 - 35 = 65 miliar rupiah
        aset baru    = 1.000 - 35 = 965 miliar rupiah
        modal ÷ aset = 65 ÷ 965 × 100 ≈ 6,74 persen
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Kerugian 5 persen kredit memangkas modal lebih dari sepertiga, dari 100 menjadi 65. Itulah sebabnya modal disebut penyangga. Makin tipis modalnya, makin kecil kerugian yang bisa ditanggung bank.',
      ),

      h2('Rangkuman'),
      ul(
        'Bank menjadi perantara yang menghimpun simpanan dan menyalurkannya sebagai kredit.',
        'Neraca bank menyeimbangkan aset dengan kewajiban dan modal, dan modal adalah selisih keduanya.',
        'Laba bank berasal dari selisih bunga kredit dan bunga simpanan setelah dikurangi biaya.',
        'Kredit macet menggerus modal, dan penarikan besar menguras cadangan.',
        'Giro wajib minimum adalah saldo yang wajib disimpan bank di Bank Indonesia dan juga alat kebijakan moneter.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut laporan Uang Beredar Bank Indonesia, dana pihak ketiga perbankan pada Oktober 2026 tercatat Rp9.961,5 triliun, tumbuh 8,8 persen dibanding setahun sebelumnya. Penyaluran kredit tumbuh lebih cepat, 12,7 persen.',
      ),
      p(
        'Laporan yang sama mencatat rata-rata tertimbang suku bunga kredit Oktober 2026 sebesar 8,9 persen. Suku bunga simpanan berjangka naik menjadi 5,4 persen untuk tenor 1 bulan, 6,0 persen untuk 3 bulan, 5,7 persen untuk 6 bulan, dan 5,2 persen untuk 12 bulan. Selisih antara bunga kredit dan bunga simpanan itulah sumber pendapatan utama bank seperti ilustrasi di atas, walaupun kedua angka itu diukur dengan cara yang tidak persis sama.',
      ),
      p(
        'Penurunan GWM rupiah dari 9 persen menjadi 7 persen pada November dan Desember 2026 disebut Bank Indonesia sebagai langkah memperkuat kecukupan likuiditas rupiah. Bab 7 membahas bagaimana alat seperti GWM dan BI-Rate dipakai bersama dalam kebijakan moneter.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Bank sering dibayangkan sebagai gudang uang.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Uang tabungan saya disimpan utuh di brankas bank"',
            'Saldo rekening selalu tersedia saat dicek',
            'Sebagian besar dana bank disalurkan sebagai kredit. Dalam ilustrasi, cadangan hanya 90 dari simpanan 900',
          ],
          [
            '"Bank yang besar tidak mungkin kekurangan uang tunai"',
            'Asetnya sangat besar',
            'Aset bank sebagian besar berupa kredit yang tidak bisa ditagih seketika. Penarikan serentak bisa menyulitkan bank yang sehat sekalipun',
          ],
          [
            '"Modal bank adalah uang nasabah"',
            'Uang di bank terasa milik nasabah semua',
            'Simpanan nasabah adalah kewajiban bank. Modal adalah bagian milik pemilik, dan modal inilah yang pertama menanggung kerugian',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca neraca bank biasanya terjadi pada sisi dan arahnya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mencatat simpanan nasabah sebagai aset bank',
            'Uangnya berada di bank',
            'Bagi bank, simpanan adalah utang kepada nasabah, jadi dicatat sebagai kewajiban. Bagi nasabah, simpanan itulah asetnya',
          ],
          [
            'Mengurangkan kerugian kredit dari simpanan',
            'Uang yang hilang terasa uang nasabah',
            'Simpanan tetap harus dibayar penuh. Kerugian dikurangkan dari modal, sehingga kredit macet Rp70 miliar menurunkan modal dari 100 menjadi 30',
          ],
          [
            'Membaca GWM 7 persen sebagai batas kredit 93 persen',
            'Sisanya terasa boleh dipinjamkan',
            'GWM hanya mengatur saldo minimum di Bank Indonesia. Bank tetap memegang kas dan surat berharga lain untuk berjaga-jaga, dan kreditnya juga dibatasi modal dan risiko',
          ],
        ],
      ),

      references(
        {
          label: '27.3 The Role of Banks',
          href: 'https://openstax.org/books/principles-economics-3e/pages/27-3-the-role-of-banks',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang peran bank dan neracanya',
        },
        {
          label: 'Uang Beredar (M2)',
          href: 'https://www.bi.go.id/id/publikasi/laporan/Documents/M2-Oktober-2026.pdf',
          source: 'Bank Indonesia',
          note: 'Dana pihak ketiga, kredit, dan suku bunga Oktober 2026',
        },
        {
          label: 'Laporan Kebijakan Moneter',
          href: 'https://www.bi.go.id/id/publikasi/laporan/Documents/Laporan-Kebijakan-Moneter-Triwulan-III-2026.pdf',
          source: 'Bank Indonesia, Triwulan III 2026',
          note: 'Penurunan GWM rupiah secara rata-rata pada November dan Desember 2026',
        },
      ),
    ],
  ),

  written(
    'penciptaan-uang',
    'Penciptaan Uang',
    9,
    'Cerita buku teks tentang penciptaan simpanan lewat cadangan dan pengganda uang, penjelasan Bank of England bahwa kredit bank menciptakan simpanan, batas penciptaan uang oleh kebijakan moneter, serta rasio uang beredar luas terhadap uang primer Indonesia Oktober 2026.',
    [
      p(
        'Saldo rekening Bu Rina bertambah Rp200 juta pada hari pinjamannya untuk mesin kopi disetujui. Tidak ada penabung lain yang saldonya berkurang Rp200 juta pada hari itu. Dari mana uang itu datang?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pinjaman Bu Rina, simpanan awal Rp100 juta, dan rasio cadangan 10 persen adalah ilustrasi. Penjelasan cara kerja penciptaan uang berasal dari artikel Money creation in the modern economy dalam Quarterly Bulletin Bank of England 2014. Angka Indonesia berasal dari laporan Uang Beredar Bank Indonesia Oktober 2026.',
      ),

      terms(
        {
          term: 'penciptaan uang (money creation)',
          meaning:
            'Bertambahnya uang beredar, terutama dalam bentuk simpanan bank. Contohnya saldo yang muncul di rekening peminjam saat kredit disetujui.',
        },
        {
          term: 'rasio cadangan (reserve ratio)',
          meaning:
            'Bagian simpanan yang disimpan bank sebagai cadangan. Contohnya 10 persen dalam ilustrasi buku teks.',
        },
        {
          term: 'pengganda uang (money multiplier)',
          meaning:
            'Dalam cerita buku teks, berapa kali simpanan bisa berlipat dari cadangan baru, yaitu 1 dibagi rasio cadangan. Contohnya 10 bila rasio cadangannya 10 persen.',
        },
        {
          term: 'uang bank sentral (central bank money)',
          meaning:
            'Uang yang diterbitkan bank sentral, yaitu uang kartal dan cadangan bank di bank sentral, sama dengan uang primer. Contohnya M0 adjusted Rp2.265,4 triliun pada Oktober 2026.',
        },
        {
          term: 'pelonggaran kuantitatif (quantitative easing, QE)',
          meaning:
            'Menurut Bank of England, serangkaian pembelian aset oleh bank sentral untuk menambah uang dalam perekonomian secara langsung, dipakai saat suku bunga sudah di batas bawah efektifnya. Contohnya bank sentral yang membeli obligasi dari perusahaan asuransi.',
        },
        {
          term: 'simpanan sebagai uang (deposit money)',
          meaning:
            'Saldo di bank yang dipakai membayar seperti uang tunai. Menurut Bank of England, bentuk uang inilah yang paling banyak beredar. Contohnya saldo tabungan yang dipakai transfer.',
        },
      ),

      h2('1. Cerita buku teks'),
      p(
        'Banyak buku teks menjelaskan penciptaan uang seperti ini. Seseorang menyetor Rp100 juta uang baru ke bank. Bank menyimpan 10 persen sebagai cadangan dan meminjamkan sisanya, Rp90 juta. Peminjam membelanjakannya, dan penjual menyetor Rp90 juta itu ke bank lain. Bank kedua menyimpan 10 persen dan meminjamkan Rp81 juta, dan seterusnya.',
      ),
      image(
        '/images/ekonomi/penciptaan-simpanan.png',
        'Diagram batang jumlah simpanan kumulatif dalam juta rupiah setelah setiap putaran pinjaman, dari putaran 1 sampai 20. Batang pertama 100, batang kedua 190, batang kesepuluh sekitar 651,3, dan batang kedua puluh sekitar 878,4, mendekati garis putus-putus batas 1.000.',
        640,
        440,
        'Setiap putaran menambah 90 persen dari putaran sebelumnya, dan jumlahnya mendekati 1.000. Diagram digambar dengan matplotlib dari rumus di sub-bab ini.',
      ),
      code(
        'text',
        `
        putaran 1, 2, 3     : 100 + 90 + 81 + ...
        setelah 10 putaran  : 100 × (1 - 0,9^10) ÷ 0,1 ≈ 651,32 juta rupiah
        setelah 20 putaran  : 100 × (1 - 0,9^20) ÷ 0,1 ≈ 878,42 juta rupiah
        pengganda uang      : 1 ÷ 0,1 = 10
        batas               : 100 × 10 = 1.000 juta rupiah
        `,
        {
          caption:
            'Penciptaan simpanan menurut buku teks dengan rasio cadangan 10 persen. Angkanya ilustrasi.',
        },
      ),
      p(
        'Dalam cerita ini, cadangan baru Rp100 juta pada akhirnya mendukung simpanan sampai Rp1.000 juta. Rumusnya mirip pengganda belanja di sub-bab 5.4, hanya yang bocor di setiap putaran adalah cadangan, bukan tabungan.',
      ),

      h2('2. Apa kata Bank of England'),
      p(
        'Pada 2014, Bank of England, bank sentral Inggris, menerbitkan artikel Money creation in the modern economy yang mengoreksi cerita itu. Artikel itu menjelaskan bahwa sebagian besar uang dalam perekonomian modern diciptakan bank umum ketika memberi pinjaman. Setiap kali bank memberi pinjaman, bank sekaligus menciptakan simpanan yang sama besar di rekening peminjam, sehingga tercipta uang baru.',
      ),
      p(
        'Menurut artikel itu, bank tidak sekadar menjadi perantara yang meminjamkan simpanan para penabung, dan juga tidak sekadar melipatgandakan uang bank sentral. Teori pengganda uang bisa menjadi cara yang berguna untuk memperkenalkan uang dan perbankan di buku teks, tetapi bukan gambaran yang akurat tentang cara uang diciptakan. Arah hubungannya justru terbalik. Bank lebih dulu memutuskan berapa banyak akan meminjamkan, dan simpanan mengikuti.',
      ),
      p(
        'Kembali ke Bu Rina. Saat pinjamannya disetujui, bank mencatat dua hal sekaligus. Di sisi aset bertambah kredit Rp200 juta, dan di sisi kewajiban bertambah simpanan Bu Rina Rp200 juta. Uang baru itu muncul dari pencatatan, bukan dari tabungan orang lain.',
      ),
      code(
        'text',
        `
        aset bank      : kredit kepada Bu Rina      + 200 juta rupiah
        kewajiban bank : simpanan di rekening Bu Rina + 200 juta rupiah
        `,
        { caption: 'Pinjaman yang menciptakan simpanan. Angkanya ilustrasi.' },
      ),

      h2('3. Batas penciptaan uang'),
      p(
        'Bank tidak bisa menciptakan uang tanpa batas. Menurut Bank of England, jumlah uang yang tercipta dalam perekonomian pada akhirnya bergantung pada kebijakan moneter bank sentral, yang pada masa normal dijalankan dengan menetapkan suku bunga. Suku bunga itu memengaruhi bunga kredit, dan bunga kredit memengaruhi berapa banyak orang mau meminjam.',
      ),
      p(
        'Selain itu, bank hanya mau meminjamkan kepada yang dinilai mampu membayar, karena kredit macet menggerus modal seperti di sub-bab 6.3. Peminjam juga harus mau meminjam. Ketika pinjaman dilunasi, simpanan di rekening peminjam berkurang dan uang itu hilang dari peredaran, kebalikan dari saat kredit diberikan.',
      ),

      h2('4. Saat suku bunga sudah sangat rendah'),
      p(
        'Artikel Bank of England juga membahas keadaan luar biasa. Ketika suku bunga sudah berada di batas bawah efektifnya, penciptaan uang dan belanja dalam perekonomian bisa tetap terlalu rendah untuk mencapai sasaran kebijakan moneter. Salah satu jawabannya adalah serangkaian pembelian aset oleh bank sentral, yang disebut pelonggaran kuantitatif atau quantitative easing.',
      ),
      p(
        'Menurut artikel itu, pelonggaran kuantitatif dimaksudkan untuk menambah uang dalam perekonomian secara langsung dengan membeli aset, terutama dari perusahaan keuangan bukan bank. Perusahaan itu mula-mula memegang lebih banyak simpanan bank sebagai ganti aset yang dijualnya, lalu memakai simpanan itu untuk membeli aset lain, sehingga harga aset naik dan belanja terdorong. Dalam kebijakan ini bank sentral menambah uang lewat jalur yang berbeda dari kredit bank umum.',
      ),

      h2('Coba sendiri'),
      p(
        'Dalam cerita buku teks, berapa pengganda uang dan batas simpanan bila rasio cadangannya 20 persen? Bagaimana bila 7 persen, seperti GWM rupiah bank umum konvensional mulai Desember 2026?',
      ),
      code(
        'text',
        `
        rasio cadangan 20 persen : 1 ÷ 0,20 = 5,     batas 100 × 5 = 500 juta rupiah
        rasio cadangan 7 persen  : 1 ÷ 0,07 ≈ 14,29, batas ≈ 1.428,57 juta rupiah
        `,
        { caption: 'Jawaban Coba sendiri menurut rumus buku teks. Angkanya ilustrasi.' },
      ),
      p(
        'Rumus buku teks memberi angka yang besar, tetapi perekonomian nyata tidak mengikutinya karena bank menyimpan cadangan lebih dari yang diwajibkan, masyarakat memegang sebagian uang sebagai uang tunai, dan kredit bergantung pada permintaan pinjaman serta suku bunga.',
      ),

      h2('Rangkuman'),
      ul(
        'Cerita buku teks menjelaskan penciptaan simpanan lewat putaran pinjaman dengan pengganda 1 dibagi rasio cadangan.',
        'Bank of England menjelaskan bahwa sebagian besar uang diciptakan bank umum saat memberi pinjaman, karena kredit sekaligus menciptakan simpanan.',
        'Menurut Bank of England, teori pengganda uang berguna untuk pengantar, tetapi bukan gambaran akurat.',
        'Penciptaan uang dibatasi kebijakan moneter, penilaian risiko bank, dan kemauan orang untuk meminjam.',
        'Pelunasan pinjaman menghapus uang, kebalikan dari pemberian kredit.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Artikel Bank of England mencatat bahwa di Inggris saat itu simpanan bank merupakan bagian terbesar uang beredar luas, yaitu 97 persen, dan simpanan itu sebagian besar diciptakan bank umum sendiri. Data Indonesia menunjukkan pola yang serupa.',
      ),
      code(
        'text',
        `
        M2 Oktober 2026           = 10.698,0 triliun rupiah
        M0 adjusted Oktober 2026  = 2.265,4 triliun rupiah
        M2 ÷ M0                   = 10.698,0 ÷ 2.265,4 ≈ 4,72
        porsi selain uang kartal  = 100 - 1.248,7 ÷ 10.698,0 × 100 ≈ 88,33 persen
        `,
        {
          caption:
            'Rasio M2 terhadap M0 adjusted dan porsi uang di luar uang kartal, dari laporan Uang Beredar Bank Indonesia Oktober 2026.',
        },
      ),
      p(
        'Setiap rupiah uang primer berdampingan dengan sekitar 4,72 rupiah uang beredar luas, dan sekitar 88,33 persen M2 berupa simpanan dan surat berharga, bukan uang tunai. Rasio 4,72 bukan pengganda yang tetap. Rasio itu hasil dari keputusan bank memberi kredit dan keputusan masyarakat menyimpan uangnya. Laporan Bank Indonesia sendiri menyebut penyaluran kredit, yang tumbuh 12,7 persen, sebagai salah satu faktor yang memengaruhi M2 Oktober 2026.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Penciptaan uang sering dibayangkan sebagai urusan mesin cetak.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Hanya bank sentral yang menciptakan uang"',
            'Bank sentral yang mencetak uang kertas',
            'Bank sentral menerbitkan uang kartal dan cadangan, tetapi menurut Bank of England sebagian besar uang diciptakan bank umum saat memberi pinjaman',
          ],
          [
            '"Bank hanya bisa meminjamkan uang yang sudah ditabung orang lain"',
            'Bank tampak seperti perantara antara penabung dan peminjam',
            'Kredit sekaligus menciptakan simpanan baru di rekening peminjam. Bank lebih dulu memutuskan kredit, dan simpanan mengikuti',
          ],
          [
            '"Bank bisa menciptakan uang sebanyak-banyaknya"',
            'Uang tercipta hanya dari pencatatan',
            'Penciptaan uang dibatasi suku bunga kebijakan bank sentral, risiko kredit macet, modal bank, dan kemauan orang untuk meminjam',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung penciptaan uang biasanya terjadi karena rumus buku teks dipakai sebagai kenyataan.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap M2 sama dengan M0 dikali 1 dibagi GWM',
            'Rumus pengganda uang memberi angka yang rapi',
            'Dengan GWM 7 persen rumus itu memberi sekitar 14,29, padahal rasio M2 terhadap M0 adjusted Oktober 2026 hanya sekitar 4,72',
          ],
          [
            'Menghitung pengganda sebagai 1 dikurangi rasio cadangan',
            'Angka 0,9 muncul di setiap putaran',
            'Pengganda buku teks adalah 1 dibagi rasio cadangan. Dengan rasio 10 persen hasilnya 10, bukan 0,9',
          ],
          [
            'Menganggap pelunasan kredit tidak mengubah uang beredar',
            'Uangnya hanya kembali ke bank',
            'Pelunasan mengurangi simpanan peminjam dan menghapus kreditnya sekaligus, sehingga uang beredar berkurang',
          ],
        ],
      ),

      references(
        {
          label: '27.4 How Banks Create Money',
          href: 'https://openstax.org/books/principles-economics-3e/pages/27-4-how-banks-create-money',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang penciptaan uang oleh bank',
        },
        {
          label: 'Money creation in the modern economy',
          href: 'https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/2014/money-creation-in-the-modern-economy.pdf',
          source: 'Bank of England, Quarterly Bulletin 2014 Q1, McLeay, Radia, dan Thomas',
          note: 'Kredit menciptakan simpanan dan batas teori pengganda uang',
        },
        {
          label: 'Uang Beredar (M2)',
          href: 'https://www.bi.go.id/id/publikasi/laporan/Documents/M2-Oktober-2026.pdf',
          source: 'Bank Indonesia',
          note: 'M2, M0 adjusted, dan faktor yang memengaruhi M2 Oktober 2026',
        },
      ),
    ],
  ),

  written(
    'pengawasan-bank-dan-penjaminan-simpanan',
    'Pengawasan Bank dan Penjaminan Simpanan',
    9,
    'Kenapa bank rentan terhadap penarikan serentak, pengawasan bank oleh OJK, penjaminan simpanan oleh LPS sampai Rp2 miliar per nasabah per bank beserta syarat dan tingkat bunga penjaminan, krisis perbankan 1998 dan penjaminan menyeluruh, serta alasan penjaminan dibuat terbatas.',
    [
      p(
        'Kabar burung beredar bahwa sebuah bank akan tutup. Bank itu sebenarnya sehat, tetapi nasabah berpikir lebih aman menarik uang sekarang daripada menyesal nanti. Bila cukup banyak nasabah berpikir sama, cadangan bank habis dalam sehari, dan bank yang tadinya sehat benar-benar kesulitan. Ketakutan itu mewujudkan dirinya sendiri.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Rekening nasabah dalam Coba sendiri adalah ilustrasi. Penjaminan simpanan berasal dari halaman FAQ, profil, beranda, dan siaran pers Lembaga Penjamin Simpanan. Tugas OJK berasal dari Pasal 6 Undang-Undang Otoritas Jasa Keuangan sebagaimana diubah terakhir dengan Undang-Undang Nomor 4 Tahun 2026. Cerita 1998 berasal dari profil LPS dan buku Seri Kebanksentralan No. 1 Bank Indonesia.',
      ),

      terms(
        {
          term: 'penarikan serentak (bank run)',
          meaning:
            'Keadaan ketika banyak nasabah menarik simpanan bersamaan karena khawatir bank gagal. Contohnya antrean nasabah di depan bank setelah beredar kabar buruk.',
        },
        {
          term: 'Otoritas Jasa Keuangan (OJK)',
          meaning:
            'Lembaga negara yang menurut Pasal 6 undang-undangnya melaksanakan tugas pengaturan dan pengawasan kegiatan jasa keuangan, antara lain di sektor perbankan. Contohnya pengawasan kesehatan bank umum.',
        },
        {
          term: 'Lembaga Penjamin Simpanan (LPS)',
          meaning:
            'Lembaga yang menjamin simpanan nasabah bank. Menurut LPS, setiap bank yang berusaha di Indonesia wajib menjadi peserta penjaminan. Contohnya penjaminan simpanan sampai Rp2 miliar per nasabah per bank.',
        },
        {
          term: 'tingkat bunga penjaminan (TBP)',
          meaning:
            'Bunga simpanan tertinggi yang masih dijamin LPS. Contohnya 3,75 persen untuk simpanan rupiah di bank umum pada periode 1 Oktober 2026 sampai 31 Januari 2027.',
        },
        {
          term: 'penjaminan menyeluruh (blanket guarantee)',
          meaning:
            'Jaminan pemerintah atas seluruh kewajiban pembayaran bank, termasuk simpanan masyarakat. Contohnya jaminan yang ditetapkan Keputusan Presiden Nomor 26 Tahun 1998.',
        },
        {
          term: 'moral hazard',
          meaning:
            'Perilaku yang lebih berani mengambil risiko karena kerugiannya ditanggung pihak lain. Contohnya bank yang menawarkan bunga sangat tinggi karena yakin simpanannya pasti dijamin.',
        },
      ),

      h2('1. Kenapa bank rentan'),
      p(
        'Sub-bab 6.3 menunjukkan bahwa bank hanya memegang sebagian kecil simpanan sebagai cadangan, sedangkan sisanya menjadi kredit yang tidak bisa ditagih seketika. Selama nasabah menarik dana sedikit demi sedikit, susunan ini aman. Masalahnya muncul ketika semua orang ingin menarik dana bersamaan.',
      ),
      p(
        'Penarikan serentak bisa menular. Nasabah bank lain ikut khawatir, menarik dananya, dan bank yang sehat ikut kesulitan. Karena itu sistem perbankan dijaga dua lapis, yaitu pengawasan agar bank tetap sehat, dan penjaminan simpanan agar nasabah tidak perlu panik.',
      ),

      h2('2. Pengawasan oleh OJK'),
      p(
        'Pasal 6 ayat (1) Undang-Undang Nomor 21 Tahun 2011 tentang Otoritas Jasa Keuangan, sebagaimana diubah dengan Undang-Undang Nomor 4 Tahun 2023 dan terakhir dengan Undang-Undang Nomor 4 Tahun 2026, menyatakan OJK melaksanakan tugas pengaturan dan pengawasan terhadap kegiatan jasa keuangan di sektor perbankan, di samping sektor lain seperti pasar modal, perasuransian, dan lembaga pembiayaan.',
      ),
      p(
        'Pengawasan memastikan bank punya modal cukup untuk menanggung kerugian dan cadangan cukup untuk melayani penarikan, seperti dua risiko di sub-bab 6.3. Pengawasan mencegah bank gagal, tetapi tidak bisa menjamin tidak ada bank yang gagal. Untuk itulah ada penjaminan simpanan.',
      ),

      h2('3. Penjaminan oleh LPS'),
      p(
        'Menurut halaman FAQ LPS, nilai simpanan yang dijamin LPS paling tinggi Rp2 miliar per nasabah per bank sejak 13 Oktober 2008. Bila seorang nasabah punya beberapa rekening di satu bank, saldo semua rekening itu dijumlahkan. Yang dijamin adalah pokok ditambah bunga untuk bank konvensional, atau pokok ditambah bagi hasil untuk bank syariah.',
      ),
      p(
        'Menurut FAQ yang sama, klaim penjaminan tidak layak dibayar bila salah satu dari tiga hal berikut terjadi.',
      ),
      ul(
        'Data simpanan tidak tercatat pada bank.',
        'Nasabah menerima bunga simpanan melebihi tingkat bunga penjaminan LPS.',
        'Nasabah diindikasikan atau terbukti melakukan perbuatan melanggar hukum yang merugikan bank.',
      ),
      table(
        ['Simpanan', 'Tingkat bunga penjaminan, 1 Oktober 2026 sampai 31 Januari 2027'],
        [
          ['Rupiah di bank umum', '3,75 persen'],
          ['Rupiah di BPR', '6,25 persen'],
          ['Valuta asing di bank umum', '2 persen'],
        ],
        'Tingkat bunga penjaminan yang berlaku, dari beranda situs LPS.',
      ),

      h2('4. Pelajaran 1998'),
      p(
        'Menurut profil LPS, krisis moneter 1998 berimbas pada krisis perbankan yang ditandai dilikuidasinya 16 bank dan turunnya kepercayaan masyarakat pada perbankan. Buku Seri Kebanksentralan No. 1 Bank Indonesia mencatat bahwa pada puncaknya bank-bank kekurangan dana karena penarikan dana oleh masyarakat, lalu menaikkan suku bunga secara drastis untuk menarik dana kembali.',
      ),
      p(
        'Pemerintah lalu menjamin seluruh kewajiban pembayaran bank, termasuk simpanan masyarakat, lewat Keputusan Presiden Nomor 26 Tahun 1998 untuk bank umum dan Nomor 193 Tahun 1998 untuk BPR. Menurut LPS, penjaminan menyeluruh itu memang menumbuhkan kembali kepercayaan, tetapi cakupannya yang terlalu luas menimbulkan moral hazard, baik dari pengelola bank maupun masyarakat. Karena itu penjaminan diganti dengan sistem yang terbatas. Undang-Undang Nomor 24 Tahun 2004 membentuk LPS, dan LPS resmi beroperasi pada 22 September 2005.',
      ),

      h2('5. Kenapa penjaminan dibatasi'),
      p(
        'Batas Rp2 miliar dan syarat tingkat bunga penjaminan menjawab masalah moral hazard. Bila semua simpanan berapa pun bunganya pasti dijamin, nasabah tidak peduli bank mana yang sehat, dan bank yang buruk bisa menarik dana dengan menawarkan bunga sangat tinggi. Dengan batas bunga, nasabah yang tergiur bunga di atas TBP menanggung risikonya sendiri. Dengan batas nilai, sebagian besar penabung kecil tetap terlindungi penuh.',
      ),

      h2('Coba sendiri'),
      p(
        'Seorang nasabah punya tabungan Rp1,2 miliar dan deposito Rp0,9 miliar di Bank A, serta tabungan Rp1,5 miliar di Bank B. Semua bunganya di bawah TBP. Berapa simpanan yang dijamin LPS? Bagaimana bila deposito di Bank A ternyata berbunga 4,5 persen?',
      ),
      code(
        'text',
        `
        Bank A : 1,2 + 0,9 = 2,1 miliar, dijamin paling tinggi 2,0 miliar
        Bank B : 1,5 miliar, dijamin 1,5 miliar
        total dijamin = 2,0 + 1,5 = 3,5 miliar dari simpanan 3,6 miliar

        bila deposito Bank A berbunga 4,5 persen, di atas TBP 3,75 persen:
        Bank A dijamin = 1,2 miliar, Bank B dijamin = 1,5 miliar
        total dijamin  = 1,2 + 1,5 = 2,7 miliar
        `,
        {
          caption:
            'Jawaban Coba sendiri. Rekeningnya ilustrasi, dan batas serta syaratnya dari FAQ LPS.',
        },
      ),
      p(
        'Batas Rp2 miliar berlaku per bank, sehingga simpanan di dua bank bisa dijamin lebih dari Rp2 miliar. Bunga di atas TBP membuat simpanan itu tidak dijamin sama sekali, baik pokok maupun bunganya.',
      ),

      h2('Rangkuman'),
      ul(
        'Bank rentan terhadap penarikan serentak karena sebagian besar simpanan menjadi kredit yang tidak bisa ditagih seketika.',
        'OJK melaksanakan tugas pengaturan dan pengawasan kegiatan jasa keuangan di sektor perbankan.',
        'LPS menjamin simpanan sampai Rp2 miliar per nasabah per bank, dengan syarat tercatat, bunga tidak melebihi TBP, dan tidak ada perbuatan melanggar hukum.',
        'Penjaminan menyeluruh 1998 memulihkan kepercayaan tetapi menimbulkan moral hazard, sehingga diganti penjaminan terbatas oleh LPS sejak 2005.',
        'Batas nilai dan batas bunga melindungi penabung kecil sambil menjaga nasabah tetap memperhatikan kesehatan bank.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Dalam rapat 22 Juni 2026, LPS menaikkan TBP simpanan rupiah di bank umum dan BPR masing-masing 25 basis poin, dari 3,50 persen menjadi 3,75 persen dan dari 6,00 persen menjadi 6,25 persen, sementara TBP valas tetap 2,00 persen. Siaran persnya menyebut keputusan itu mempertimbangkan perkembangan suku bunga pasar simpanan, penghimpunan simpanan yang masih kuat, likuiditas perbankan yang memadai, dan persaingan antarbank yang tetap sehat. LPS juga mencatat cakupan penjaminan simpanan melebihi 90 persen dari total rekening nasabah bank. Beranda LPS menunjukkan tingkat yang sama berlaku untuk periode 1 Oktober 2026 sampai 31 Januari 2027.',
      ),
      p(
        'Di sisi lain, laporan Uang Beredar Bank Indonesia mencatat suku bunga simpanan berjangka Oktober 2026 sebesar 5,2 sampai 6,0 persen menurut tenornya, di atas TBP bank umum 3,75 persen. Nasabah yang ditawari bunga simpanan di atas TBP perlu tahu bahwa simpanan itu tidak dijamin LPS, sehingga keputusan menerima bunga tinggi juga berarti menerima risikonya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Penjaminan simpanan sering dibayangkan lebih luas daripada kenyataannya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Semua uang di bank pasti dijamin pemerintah"',
            'Pada 1998 memang ada penjaminan menyeluruh',
            'Sejak penjaminan terbatas, LPS menjamin paling tinggi Rp2 miliar per nasabah per bank dan hanya bila syaratnya terpenuhi',
          ],
          [
            '"Bunga tinggi dari bank tetap aman karena ada LPS"',
            'Bank peserta LPS terasa otomatis aman',
            'Simpanan yang bunganya melebihi TBP tidak dijamin. Pada periode Oktober 2026 sampai Januari 2027 batasnya 3,75 persen untuk rupiah di bank umum',
          ],
          [
            '"Penjaminan simpanan berarti bank tidak perlu diawasi"',
            'Nasabah sudah terlindungi',
            'Tanpa pengawasan, penjaminan justru mendorong moral hazard. Itulah sebabnya OJK mengawasi bank dan LPS membatasi penjaminannya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung simpanan yang dijamin biasanya terjadi pada cara menjumlahkan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung batas Rp2 miliar per rekening',
            'Setiap rekening punya saldo sendiri',
            'Menurut LPS, saldo seluruh rekening seorang nasabah di satu bank dijumlahkan, lalu batasnya Rp2 miliar per nasabah per bank',
          ],
          [
            'Menghitung batas Rp2 miliar untuk semua bank sekaligus',
            'Batasnya terdengar seperti batas per orang',
            'Batas berlaku per bank. Simpanan Rp1,5 miliar di dua bank berbeda dijamin seluruhnya, Rp3 miliar',
          ],
          [
            'Menganggap hanya bunga di atas TBP yang tidak dijamin',
            'Kelebihan bunganya terasa satu-satunya masalah',
            'Menurut LPS, bunga di atas TBP membuat simpanan itu tidak layak bayar. Yang hilang adalah penjaminan atas simpanan itu, bukan hanya kelebihan bunganya',
          ],
        ],
      ),

      references(
        {
          label: '28.2 Bank Regulation',
          href: 'https://openstax.org/books/principles-economics-3e/pages/28-2-bank-regulation',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pengawasan bank dan penjaminan simpanan',
        },
        {
          label: 'FAQ',
          href: 'https://lps.go.id/faq/',
          source: 'Lembaga Penjamin Simpanan',
          note: 'Batas Rp2 miliar per nasabah per bank dan syarat klaim layak bayar',
        },
        {
          label: 'Profil',
          href: 'https://lps.go.id/profil/',
          source: 'Lembaga Penjamin Simpanan',
          note: 'Krisis 1998, penjaminan menyeluruh, moral hazard, dan berdirinya LPS',
        },
        {
          label: 'LPS Sesuaikan TBP, Guna Memperkuat Stabilitas Perbankan',
          href: 'https://lps.go.id/lps-sesuaikan-tbp-guna-memperkuat-stabilitas-perbankan/',
          source: 'Lembaga Penjamin Simpanan',
          note: 'Kenaikan TBP pada rapat 22 Juni 2026 dan cakupan penjaminan',
        },
        {
          label: 'Lembaga Penjamin Simpanan',
          href: 'https://lps.go.id/',
          source: 'Lembaga Penjamin Simpanan',
          note: 'TBP periode 1 Oktober 2026 sampai 31 Januari 2027',
        },
        {
          label:
            'UU No. 4 Tahun 2026 tentang Perubahan atas Undang-Undang Nomor 4 Tahun 2023 tentang Pengembangan dan Penguatan Sektor Keuangan',
          href: 'https://peraturan.bpk.go.id/Details/350166/uu-no-4-tahun-2026',
          source: 'JDIH BPK',
          note: 'Bunyi terbaru Pasal 6 Undang-Undang Otoritas Jasa Keuangan',
        },
        {
          label: 'Uang',
          href: 'https://www.bi.go.id/id/bi-institute/policy-mix/Documents/Uang_BINS.pdf',
          source: 'Bank Indonesia, Seri Kebanksentralan No. 1, Solikin dan Suseno',
          note: 'Penarikan dana masyarakat dan kenaikan suku bunga pada krisis 1998',
        },
      ),
    ],
  ),
];
