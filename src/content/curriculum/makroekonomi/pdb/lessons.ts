import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Makroekonomi — Chapter 1, five lessons.
 *
 * Measuring the whole economy with GDP. Macroeconomics uses real data (planning.md, K7), so every
 * figure about Indonesia comes from BPS releases saved in plans/jalur-ekonomi/sumber/: the 2025 annual
 * GDP release (BRS No. 18/02/Th. XXIX), the third-quarter 2026 release (BRS No. 111/11/Th. XXIX), the
 * list of quarterly releases from 2025 to 2026, the 2020 release, and the 2026 Human Development Index
 * (BRS No. 114/11/Th. XXIX). Income groups come from the World Bank's own classification page for its
 * 2027 fiscal year. Two illustrations remain, both labelled: a coffee chain from farmer to roaster to
 * Kopi Pagi for value added, and a two-good economy for real GDP.
 *
 * OpenStax is cited by section title only (planning.md, K18), with the section addresses taken from the
 * book's own table of contents in sumber/openstax-daftar-makro.txt. plans/jalur-ekonomi/hitung/makro1.py
 * recomputes every result and checks every official figure against the dated copies.
 */
export const lessons: LessonDraft[] = [
  written(
    'apa-itu-pdb',
    'Apa Itu PDB',
    10,
    'Definisi Produk Domestik Bruto, kenapa yang dihitung hanya barang dan jasa akhir, cara menghitung nilai tambah di sebuah rantai produksi, apa saja yang tidak masuk PDB, beda PDB dan PNB, serta PDB Indonesia tahun 2025 menurut lapangan usaha.',
    [
      p(
        'Setiap awal Februari, BPS mengumumkan satu angka yang dikutip hampir semua berita ekonomi, misalnya "ekonomi Indonesia tahun 2025 tumbuh 5,11 persen". Di balik angka itu ada jutaan kegiatan, mulai dari petani yang memanen kopi, pabrik yang merakit motor, sampai barista yang menyajikan segelas kopi di Kopi Pagi. Bagaimana semua kegiatan yang begitu berbeda bisa diringkas menjadi satu angka?',
      ),
      p(
        'Jawabannya Produk Domestik Bruto, atau PDB. Bab-bab Pengantar dan Mikroekonomi melihat satu pasar, satu perusahaan, atau satu konsumen. Makroekonomi melihat seluruh perekonomian sekaligus, dan PDB adalah alat ukurnya yang paling dasar. Sub-bab ini membongkar definisinya kata demi kata.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Rantai petani kopi, penyangrai, dan Kopi Pagi adalah ilustrasi. Angka PDB Indonesia berasal dari Berita Resmi Statistik BPS No. 18/02/Th. XXIX tanggal 5 Februari 2026 tentang pertumbuhan ekonomi tahun 2025.',
      ),

      terms(
        {
          term: 'produk domestik bruto (gross domestic product, PDB)',
          meaning:
            'Nilai pasar seluruh barang dan jasa akhir yang diproduksi di wilayah suatu negara dalam satu periode. Contohnya Rp23.821,1 triliun untuk Indonesia tahun 2025 atas dasar harga berlaku.',
        },
        {
          term: 'barang akhir (final goods)',
          meaning:
            'Barang dan jasa yang dibeli pemakai terakhirnya, bukan untuk diolah atau dijual lagi. Contohnya segelas kopi hitam yang diminum pembeli di Kopi Pagi.',
        },
        {
          term: 'barang antara (intermediate goods)',
          meaning:
            'Barang dan jasa yang habis dipakai untuk membuat barang lain. Contohnya biji kopi mentah yang dibeli penyangrai, dan kopi sangrai yang dibeli Kopi Pagi.',
        },
        {
          term: 'nilai tambah (value added)',
          meaning:
            'Nilai produksi sebuah usaha dikurangi nilai barang antara yang dipakainya. Contohnya penyangrai yang menjual kopi sangrai Rp1.400.000 dari biji seharga Rp600.000 menambah nilai Rp800.000.',
        },
        {
          term: 'lapangan usaha (industry)',
          meaning:
            'Kelompok kegiatan produksi yang dipakai BPS untuk menghitung PDB, misalnya pertanian, industri pengolahan, dan perdagangan. Contohnya industri pengolahan, yang menyumbang 19,07 persen PDB Indonesia tahun 2025.',
        },
        {
          term: 'produk nasional bruto (gross national product, PNB)',
          meaning:
            'PDB ditambah pendapatan yang diterima penduduk suatu negara dari luar negeri, dikurangi pendapatan yang dibayarkan ke penduduk negara lain. Bank Dunia memakai ukuran serupa yang disebut gross national income atau GNI. Contohnya laba perusahaan asing di Indonesia yang dikirim ke negara asalnya, yang masuk PDB Indonesia tetapi tidak masuk PNB Indonesia.',
        },
        {
          term: 'aliran dan stok (flow and stock)',
          meaning:
            'Aliran diukur per periode, sedangkan stok diukur pada satu saat. PDB adalah aliran. Contohnya produksi setahun, berbeda dari jumlah gedung dan mesin yang dimiliki sebuah negara pada akhir tahun.',
        },
      ),

      h2('1. Membaca definisinya kata demi kata'),
      p(
        'PDB adalah nilai pasar seluruh barang dan jasa akhir yang diproduksi di wilayah suatu negara dalam satu periode. Setiap bagian definisi itu punya alasan.',
      ),
      ul(
        'Nilai pasar. Kopi, motor, dan jasa potong rambut tidak bisa dijumlahkan dalam satuannya masing-masing, jadi semuanya diukur dengan harga jualnya dalam rupiah.',
        'Barang dan jasa. Jasa ikut dihitung, misalnya pelajaran di sekolah, perawatan di rumah sakit, dan sajian barista. Di Indonesia jasa justru bagian besar PDB.',
        'Akhir. Hanya barang yang sampai ke pemakai terakhir yang dihitung, supaya tidak ada yang terhitung dua kali. Bagian 2 menunjukkan kenapa.',
        'Diproduksi di wilayah suatu negara. Yang menentukan adalah tempat produksinya, bukan pemiliknya. Pabrik milik perusahaan Jepang di Bekasi ikut menyumbang PDB Indonesia.',
        'Dalam satu periode. PDB diukur per triwulan atau per tahun. Barang yang dibuat tahun lalu tidak dihitung lagi saat dijual tahun ini.',
      ),

      h2('2. Rantai secangkir kopi'),
      p(
        'Bayangkan rantai produksi kopi yang sangat sederhana. Seorang petani menjual 10 kilogram biji kopi mentah kepada penyangrai seharga Rp600.000. Supaya mudah, anggap petani tidak membeli apa pun dari pihak lain. Penyangrai mengolahnya menjadi kopi sangrai dan menjualnya kepada Kopi Pagi seharga Rp1.400.000. Kopi Pagi memakai kopi sangrai itu untuk 400 gelas kopi hitam yang dijual Rp8.000 per gelas.',
      ),
      table(
        ['Pelaku', 'Membeli barang antara', 'Menjual', 'Nilai tambah'],
        [
          ['Petani kopi', 'nol', 'Rp600.000', 'Rp600.000'],
          ['Penyangrai', 'Rp600.000', 'Rp1.400.000', 'Rp800.000'],
          ['Kopi Pagi', 'Rp1.400.000', 'Rp3.200.000', 'Rp1.800.000'],
          ['Jumlah', 'Rp2.000.000', 'Rp5.200.000', 'Rp3.200.000'],
        ],
        'Penjualan dan nilai tambah di rantai produksi kopi. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        nilai barang akhir      = 400 gelas × Rp8.000 = Rp3.200.000
        jumlah nilai tambah     = Rp600.000 + Rp800.000 + Rp1.800.000 = Rp3.200.000
        jumlah seluruh penjualan = Rp600.000 + Rp1.400.000 + Rp3.200.000 = Rp5.200.000
        `,
        {
          caption:
            'Dua cara yang benar dan satu cara yang salah menghitung produksi rantai kopi. Angkanya ilustrasi.',
        },
      ),
      p(
        'Menjumlahkan semua penjualan memberi Rp5.200.000, padahal yang sampai ke peminum kopi hanya senilai Rp3.200.000. Selisihnya, Rp2.000.000, adalah nilai biji kopi dan kopi sangrai yang terhitung lagi di dalam harga segelas kopi. Biji kopi itu terhitung tiga kali, sekali saat dijual petani, sekali di dalam harga kopi sangrai, dan sekali lagi di dalam harga kopi hitam.',
      ),
      p(
        'Ada dua cara yang benar. Pertama, hitung hanya nilai barang akhir. Kedua, jumlahkan nilai tambah setiap pelaku, yaitu nilai yang benar-benar ia ciptakan. Keduanya selalu sama, karena nilai barang akhir tersusun dari tambahan nilai di setiap tahap. Cara kedua dipakai BPS untuk menghitung PDB dari sisi produksi.',
      ),

      h2('3. Yang tidak masuk PDB'),
      p(
        'Karena PDB mengukur produksi baru, banyak transaksi yang tidak ikut dihitung walaupun melibatkan uang besar.',
      ),
      ul(
        'Barang bekas. Motor bekas yang dijual tahun ini sudah dihitung saat dibuat dulu. Yang masuk PDB hanya jasa perantaranya, misalnya komisi dealer motor bekas.',
        'Transaksi keuangan. Membeli saham, menabung di bank, atau memindahkan uang antarrekening hanya memindahkan kepemilikan, tidak menghasilkan barang atau jasa.',
        'Transfer. Bantuan sosial dari pemerintah, seperti yang dibahas di Mikroekonomi sub-bab 8.3, bukan pembayaran atas barang atau jasa. Yang masuk PDB adalah barang yang kemudian dibeli dengan uang bantuan itu.',
        'Kegiatan di luar pasar. Memasak untuk keluarga sendiri atau mengasuh anak sendiri tidak punya harga pasar, sehingga tidak masuk PDB. Sub-bab 1.5 membahas akibatnya.',
      ),

      h2('4. Domestik atau nasional'),
      p(
        'Kata domestik berarti yang dihitung adalah produksi di dalam wilayah, siapa pun pemiliknya. Bila sebuah cabang Kopi Pagi di Bogor dimiliki investor dari Singapura, seluruh kopi yang dijualnya masuk PDB Indonesia, walaupun labanya dikirim ke Singapura. Sebaliknya, gaji seorang perawat Indonesia yang bekerja di luar negeri tidak masuk PDB Indonesia, karena jasanya diproduksi di negara lain.',
      ),
      p(
        'Ukuran yang mengikuti pemilik, bukan tempat, disebut produk nasional bruto atau PNB. PNB sama dengan PDB, ditambah pendapatan yang diterima penduduk Indonesia dari luar negeri, dikurangi pendapatan yang dibayarkan ke penduduk negara lain. Bank Dunia mengelompokkan negara menurut ukuran serupa, gross national income per kapita, yang dibahas di sub-bab 1.4.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan Kopi Pagi juga membeli gula seharga Rp200.000 dari sebuah pabrik gula, dan anggap pabrik itu tidak membeli apa pun dari pihak lain. Harga dan jumlah kopi hitam tetap. Berapa nilai tambah Kopi Pagi sekarang, dan berapa jumlah nilai tambah seluruh rantai?',
      ),
      code(
        'text',
        `
        nilai tambah Kopi Pagi = Rp3.200.000 - Rp1.400.000 - Rp200.000 = Rp1.600.000
        nilai tambah pabrik gula = Rp200.000
        jumlah nilai tambah = Rp600.000 + Rp800.000 + Rp200.000 + Rp1.600.000 = Rp3.200.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Jumlahnya tetap Rp3.200.000, sama dengan nilai barang akhir. Menambah pemasok tidak menambah PDB bila barang akhirnya tidak berubah. Yang berubah hanya pembagian nilai tambah di antara para pelakunya.',
      ),

      h2('Rangkuman'),
      ul(
        'PDB adalah nilai pasar seluruh barang dan jasa akhir yang diproduksi di wilayah suatu negara dalam satu periode.',
        'Hanya barang akhir yang dihitung, supaya barang antara tidak terhitung berulang kali.',
        'Jumlah nilai tambah di setiap tahap produksi selalu sama dengan nilai barang akhir.',
        'Barang bekas, transaksi keuangan, transfer, dan kegiatan di luar pasar tidak masuk PDB.',
        'PDB mengikuti tempat produksi, sedangkan PNB mengikuti kepemilikan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut Berita Resmi Statistik BPS tentang pertumbuhan ekonomi Indonesia tahun 2025, PDB Indonesia tahun 2025 atas dasar harga berlaku mencapai Rp23.821,1 triliun. BPS menghitungnya dari sisi produksi menurut 17 kelompok lapangan usaha, dari pertanian sampai jasa lainnya, persis dengan cara menjumlahkan nilai tambah seperti di rantai kopi tadi.',
      ),
      table(
        ['Lapangan usaha, 2025', 'Bagian dari PDB'],
        [
          ['Industri pengolahan', '19,07 persen'],
          ['Perdagangan besar dan eceran, reparasi mobil dan sepeda motor', '13,17 persen'],
          ['Pertanian, kehutanan, dan perikanan', '13,10 persen'],
          ['Konstruksi', '9,83 persen'],
          ['Pertambangan dan penggalian', '8,75 persen'],
        ],
        'Lima lapangan usaha terbesar dalam PDB Indonesia atas dasar harga berlaku tahun 2025, dari BRS BPS No. 18/02/Th. XXIX.',
      ),
      p(
        'Kelima lapangan usaha itu bersama-sama menyumbang 63,92 persen PDB. Rantai kopi tadi tersebar di tiga di antaranya, yaitu pertanian untuk petani, industri pengolahan untuk penyangrai, dan penyediaan akomodasi dan makan minum untuk Kopi Pagi. Rilis yang sama juga memecah PDB menurut wilayah. Selama tahun 2025, kelompok provinsi di Pulau Jawa menyumbang 56,93 persen perekonomian Indonesia.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('PDB sering dibaca seperti omzet atau seperti kekayaan.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"PDB adalah jumlah semua transaksi di sebuah negara"',
            'Semua transaksi melibatkan uang',
            'Menjumlahkan semua penjualan menghitung barang antara berulang kali. Di rantai kopi, jumlah penjualan Rp5.200.000, tetapi produksinya hanya Rp3.200.000',
          ],
          [
            '"PDB menunjukkan kekayaan sebuah negara"',
            'Angkanya sangat besar dan sering disebut ukuran ekonomi',
            'PDB adalah aliran produksi dalam satu periode, bukan stok kekayaan seperti gedung, jalan, dan tabungan yang terkumpul dari tahun ke tahun',
          ],
          [
            '"Produksi pabrik asing tidak menguntungkan Indonesia, jadi tidak masuk PDB"',
            'Labanya mengalir ke luar negeri',
            'PDB mengikuti tempat produksi. Produksi pabrik asing di Indonesia masuk PDB Indonesia, dan labanya yang dikirim keluar baru dikurangkan saat menghitung PNB',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung PDB hampir selalu soal apa yang dimasukkan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjumlahkan penjualan setiap usaha dalam satu rantai',
            'Setiap usaha memang menghasilkan sesuatu',
            'Barang antara terhitung berulang. Jumlahkan nilai tambahnya, yaitu penjualan dikurangi barang antara yang dibeli',
          ],
          [
            'Memasukkan penjualan rumah atau motor bekas',
            'Uangnya nyata dan nilainya besar',
            'Barang itu sudah dihitung pada tahun dibuat. Hanya komisi perantara yang masuk PDB tahun ini',
          ],
          [
            'Memasukkan pembelian saham sebagai produksi',
            'Orang menyebutnya investasi',
            'Membeli saham hanya memindahkan kepemilikan. Investasi dalam PDB berarti membeli barang modal baru seperti mesin dan bangunan, dibahas di sub-bab 1.2',
          ],
        ],
      ),

      references(
        {
          label: '19.1 Measuring the Size of the Economy: Gross Domestic Product',
          href: 'https://openstax.org/books/principles-economics-3e/pages/19-1-measuring-the-size-of-the-economy-gross-domestic-product',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang definisi dan cara menghitung PDB',
        },
        {
          label: 'Ekonomi Indonesia Tahun 2025 Tumbuh 5,11 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/05/169697/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'PDB 2025 atas dasar harga berlaku dan struktur PDB menurut lapangan usaha dan wilayah',
        },
      ),
    ],
  ),

  written(
    'pdb-menurut-pengeluaran',
    'PDB Menurut Pengeluaran',
    10,
    'Tiga cara menghitung PDB yang seharusnya memberi hasil sama, rumus pengeluaran konsumsi, investasi, belanja pemerintah, dan ekspor neto, kenapa impor dikurangi, arti investasi dalam PDB, diskrepansi statistik, dan struktur PDB Indonesia tahun 2025 menurut pengeluaran.',
    [
      p(
        'Sub-bab 1.1 menghitung produksi rantai kopi dari sisi yang membuatnya. Tetapi segelas kopi hitam yang sama juga bisa dilihat dari sisi yang membelinya, yaitu peminum kopi yang mengeluarkan Rp8.000. Dan dari sisi ketiga, uang Rp8.000 itu akhirnya menjadi pendapatan seseorang, entah upah barista, sewa tempat, atau laba Bu Rina.',
      ),
      p(
        'Ketiga sisi itu melihat aliran yang sama dari arah berbeda, seperti diagram aliran melingkar di Pengantar sub-bab 1.5. Sub-bab ini membahas sisi pengeluaran, karena sisi inilah yang paling sering muncul di berita, misalnya "konsumsi rumah tangga menopang pertumbuhan".',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Contoh mesin espresso Kopi Pagi adalah ilustrasi. Angka PDB Indonesia menurut pengeluaran berasal dari Tabel 4 dan Tabel 6 Berita Resmi Statistik BPS No. 18/02/Th. XXIX tanggal 5 Februari 2026.',
      ),

      terms(
        {
          term: 'pendekatan produksi, pengeluaran, dan pendapatan',
          meaning:
            'Tiga cara menghitung PDB. Pendekatan produksi menjumlahkan nilai tambah semua lapangan usaha, pendekatan pengeluaran menjumlahkan belanja atas barang dan jasa akhir, dan pendekatan pendapatan menjumlahkan upah, sewa, bunga, dan laba yang diterima pemilik faktor produksi. Contohnya PDB Indonesia 2025 yang dirilis BPS dari sisi produksi dan sisi pengeluaran.',
        },
        {
          term: 'konsumsi rumah tangga (household consumption)',
          meaning:
            'Belanja rumah tangga atas barang dan jasa, dari makanan sampai jasa transportasi. BPS menyingkatnya PK-RT. Contohnya 53,88 persen PDB Indonesia tahun 2025.',
        },
        {
          term: 'pembentukan modal tetap bruto (gross fixed capital formation, PMTB)',
          meaning:
            'Pembelian barang modal baru yang dipakai berulang kali dalam produksi, seperti bangunan, mesin, dan kendaraan. Inilah arti investasi dalam PDB. Contohnya mesin espresso baru yang dibeli Kopi Pagi.',
        },
        {
          term: 'perubahan inventori (change in inventories)',
          meaning:
            'Selisih persediaan barang di akhir dan awal periode. Barang yang sudah diproduksi tetapi belum terjual dihitung sebagai tambahan inventori. Contohnya kopi sangrai yang masih tersimpan di gudang penyangrai pada akhir tahun.',
        },
        {
          term: 'ekspor neto (net exports)',
          meaning:
            'Ekspor dikurangi impor. Contohnya ekspor barang dan jasa Indonesia tahun 2025 sebesar Rp5.442,3 triliun dikurangi impor Rp4.894,0 triliun, yaitu Rp548,3 triliun.',
        },
        {
          term: 'diskrepansi statistik (statistical discrepancy)',
          meaning:
            'Menurut catatan BPS, selisih PDB lapangan usaha dan PDB pengeluaran. Selisih ini ada karena kedua sisi dihitung dari sumber data yang berbeda. Contohnya Rp1.028,5 triliun pada tahun 2025.',
        },
      ),

      h2('1. Tiga pintu ke ruangan yang sama'),
      p(
        'Setiap rupiah yang dibelanjakan untuk barang akhir pasti diterima seseorang sebagai pendapatan, dan pasti mencerminkan nilai yang ditambahkan di sepanjang rantai produksinya. Karena itu, secara prinsip ketiga pendekatan memberi angka yang sama. Rp3.200.000 yang dibayar peminum kopi di sub-bab 1.1 sama dengan jumlah nilai tambah petani, penyangrai, dan Kopi Pagi, dan sama dengan jumlah upah, sewa, dan laba yang mereka terima.',
      ),
      p(
        'Dalam praktik, setiap pendekatan dihitung dari sumber data yang berbeda, sehingga hasilnya tidak pernah persis sama. Selisihnya dilaporkan BPS secara terbuka sebagai diskrepansi statistik, bukan disembunyikan.',
      ),

      h2('2. Rumus sisi pengeluaran'),
      p('Dari sisi pengeluaran, PDB dibagi menurut siapa yang membeli barang dan jasa akhir.'),
      code(
        'text',
        `
        PDB = C + I + G + (X - M)

        C  konsumsi rumah tangga dan lembaga nonprofit yang melayani rumah tangga
        I  investasi, yaitu pembentukan modal tetap bruto dan perubahan inventori
        G  konsumsi pemerintah atas barang dan jasa
        X  ekspor barang dan jasa
        M  impor barang dan jasa
        `,
        { caption: 'Rumus PDB menurut pengeluaran.' },
      ),
      p(
        'Konsumsi adalah belanja rumah tangga, seperti kopi, beras, ongkos ojek, dan uang sekolah. Investasi adalah pembelian barang modal baru, seperti mesin espresso dan bangunan kedai, ditambah barang yang diproduksi tetapi belum terjual. Konsumsi pemerintah adalah belanja pemerintah atas barang dan jasa, termasuk gaji guru dan tenaga kesehatan yang jasanya dinikmati masyarakat. Bantuan sosial tidak masuk G, karena itu transfer, bukan pembelian barang atau jasa.',
      ),
      p(
        'BPS memisahkan satu bagian kecil konsumsi, yaitu konsumsi lembaga nonprofit yang melayani rumah tangga atau LNPRT, misalnya yayasan dan organisasi kemasyarakatan. Lembaga seperti ini menyediakan jasa bagi rumah tangga tanpa mencari laba, dan bagiannya hanya 1,35 persen PDB tahun 2025.',
      ),

      h2('3. Kenapa impor dikurangi'),
      p(
        'Misalkan Kopi Pagi membeli mesin espresso buatan Italia seharga Rp60.000.000. Pembelian itu tercatat di I sebagai investasi. Tetapi mesin itu tidak diproduksi di Indonesia, jadi tidak boleh menambah PDB Indonesia. Karena itu nilainya dikurangkan kembali di M.',
      ),
      code(
        'text',
        `
        I bertambah                Rp60.000.000
        M bertambah                Rp60.000.000
        sumbangan bersih ke PDB    Rp60.000.000 - Rp60.000.000 = Rp0
        `,
        {
          caption: 'Mesin impor tercatat di investasi dan di impor sekaligus. Angkanya ilustrasi.',
        },
      ),
      p(
        'Jadi impor dikurangi bukan karena impor itu buruk, tetapi karena barang impor sudah ikut terhitung di C, I, atau G, dan PDB hanya boleh memuat produksi dalam negeri. Bila Kopi Pagi membayar teknisi lokal Rp2.000.000 untuk memasang mesin itu, jasa pemasangan itulah yang menambah PDB Indonesia.',
      ),

      h2('4. Investasi bukan membeli saham'),
      p(
        'Di percakapan sehari-hari, investasi sering berarti membeli saham, emas, atau tanah. Dalam PDB, investasi hanya berarti membeli barang modal baru dan menambah persediaan. Membeli saham hanya memindahkan kepemilikan dari satu orang ke orang lain. Membeli tanah juga tidak menghasilkan barang baru. Yang masuk PDB adalah ketika uang hasil penjualan saham itu dipakai perusahaan untuk membangun pabrik atau membeli mesin.',
      ),
      image(
        '/images/ekonomi/pdb-pengeluaran-2025.png',
        'Diagram batang mendatar struktur PDB Indonesia tahun 2025 menurut pengeluaran, dalam persen PDB atas dasar harga berlaku. Konsumsi rumah tangga 53,88, pembentukan modal tetap bruto 28,77, ekspor barang dan jasa 22,85, konsumsi pemerintah 7,53, diskrepansi statistik 4,31, perubahan inventori 1,85, dan konsumsi LNPRT 1,35, semuanya batang biru ke kanan. Impor barang dan jasa minus 20,54, batang oranye ke kiri.',
        640,
        440,
        'Konsumsi rumah tangga menyumbang lebih dari separuh PDB, dan impor menjadi pengurang. Diagram digambar dengan matplotlib dari Tabel 6 BRS BPS No. 18/02/Th. XXIX.',
      ),

      h2('5. Sisi pendapatan'),
      p(
        'Pintu ketiga melihat ke mana nilai tambah itu mengalir. Nilai tambah Kopi Pagi di sub-bab 1.1, Rp1.800.000, tidak hilang begitu saja. Ia dibagi kepada pemilik setiap faktor produksi yang dipakai kedai itu.',
      ),
      table(
        ['Penerima', 'Bentuk pendapatan', 'Jumlah'],
        [
          ['Barista', 'Upah', 'Rp900.000'],
          ['Pemilik tempat', 'Sewa', 'Rp400.000'],
          ['Bank yang meminjamkan modal', 'Bunga', 'Rp100.000'],
          ['Bu Rina sebagai pemilik usaha', 'Laba', 'Rp400.000'],
          ['Jumlah', '', 'Rp1.800.000'],
        ],
        'Pembagian nilai tambah Kopi Pagi menurut penerimanya. Angkanya ilustrasi.',
      ),
      p(
        'Jumlahnya selalu sama dengan nilai tambah, karena laba adalah sisa setelah semua pihak lain dibayar. Bila harga kopi naik sementara upah, sewa, dan bunga tetap, labanya yang naik, sehingga kesamaan itu tetap terjaga. Dalam neraca nasional yang sebenarnya, sisi pendapatan juga memuat penyusutan barang modal dan pajak atas produksi, tetapi gagasannya sama. Setiap rupiah yang dibelanjakan untuk barang akhir menjadi pendapatan seseorang.',
      ),

      h2('Coba sendiri'),
      p(
        'Tabel 4 rilis yang sama memuat komponen PDB tahun 2024 atas dasar harga berlaku, dalam triliun rupiah. Konsumsi rumah tangga 11.965,4, konsumsi LNPRT 300,1, konsumsi pemerintah 1.714,6, PMTB 6.452,5, perubahan inventori 498,3, ekspor 4.939,1, impor 4.538,6, dan diskrepansi statistik 807,6. Hitung PDB 2024.',
      ),
      code(
        'text',
        `
        11.965,4 + 300,1 + 1.714,6 + 6.452,5 + 498,3 + 4.939,1 - 4.538,6 + 807,6 = 22.139,0 triliun
        `,
        { caption: 'Jawaban Coba sendiri, sama dengan PDB 2024 di Tabel 4 BRS BPS.' },
      ),
      p(
        'Hasilnya Rp22.139,0 triliun, sama persis dengan angka PDB 2024 di tabel itu. Perhatikan bahwa impor dikurangkan, dan diskrepansi statistik ditambahkan supaya sisi pengeluaran sama dengan sisi produksi.',
      ),

      h2('Rangkuman'),
      ul(
        'PDB bisa dihitung dari sisi produksi, pengeluaran, atau pendapatan, dan secara prinsip ketiganya sama.',
        'Dari sisi pengeluaran, PDB adalah konsumsi, investasi, konsumsi pemerintah, dan ekspor dikurangi impor.',
        'Impor dikurangi karena barang impor sudah ikut tercatat di komponen lain, bukan karena impor merugikan.',
        'Investasi dalam PDB berarti barang modal baru dan tambahan persediaan, bukan membeli saham atau tanah.',
        'Selisih antara sisi produksi dan sisi pengeluaran dilaporkan BPS sebagai diskrepansi statistik.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Tabel 4 dan Tabel 6 Berita Resmi Statistik BPS tentang pertumbuhan ekonomi tahun 2025 memuat PDB menurut pengeluaran.',
      ),
      table(
        ['Komponen, 2025', 'Triliun rupiah, harga berlaku', 'Bagian dari PDB'],
        [
          ['Konsumsi rumah tangga', '12.834,8', '53,88 persen'],
          ['Konsumsi LNPRT', '321,5', '1,35 persen'],
          ['Konsumsi pemerintah', '1.794,3', '7,53 persen'],
          ['Pembentukan modal tetap bruto', '6.852,6', '28,77 persen'],
          ['Perubahan inventori', '441,1', '1,85 persen'],
          ['Ekspor barang dan jasa', '5.442,3', '22,85 persen'],
          ['Dikurangi impor barang dan jasa', '4.894,0', '20,54 persen'],
          ['Diskrepansi statistik', '1.028,5', '4,31 persen'],
          ['PDB', '23.821,1', '100,00 persen'],
        ],
        'PDB Indonesia tahun 2025 menurut pengeluaran, dari Tabel 4 dan Tabel 6 BRS BPS No. 18/02/Th. XXIX.',
      ),
      p(
        'Konsumsi rumah tangga mencakup lebih dari separuh PDB, sehingga perubahan belanja rumah tangga sangat terasa pada pertumbuhan ekonomi. Ekspor neto tahun 2025 sebesar Rp548,3 triliun, yaitu ekspor Rp5.442,3 triliun dikurangi impor Rp4.894,0 triliun. Menurut Tabel 6, atas dasar harga konstan konsumsi rumah tangga tumbuh 4,98 persen pada tahun 2025, PMTB tumbuh 5,09 persen, ekspor tumbuh 7,03 persen, dan konsumsi pemerintah tumbuh 2,50 persen.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Rumus pengeluaran sering dibaca seperti daftar baik dan buruk.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Impor mengurangi PDB, jadi semua impor merugikan"',
            'Di rumusnya impor diberi tanda minus',
            'Impor dikurangi karena sudah tercatat di konsumsi, investasi, atau belanja pemerintah. Mesin impor Rp60.000.000 menambah I dan M sama besar, sehingga sumbangan bersihnya nol',
          ],
          [
            '"Bantuan sosial menambah belanja pemerintah di PDB"',
            'Uangnya berasal dari anggaran pemerintah',
            'Bantuan sosial adalah transfer. Yang masuk PDB adalah belanja rumah tangga penerimanya, yang tercatat di konsumsi rumah tangga',
          ],
          [
            '"Investasi naik karena orang ramai membeli saham"',
            'Membeli saham disebut berinvestasi',
            'Investasi dalam PDB hanya mencakup barang modal baru dan tambahan persediaan. Jual beli saham tidak menghasilkan barang apa pun',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung PDB pengeluaran biasanya terjadi pada tanda dan pada komponen kecil.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menambahkan impor ke PDB',
            'Impor juga barang yang dibeli penduduk',
            'Impor harus dikurangkan. Menambahkannya membuat PDB 2025 kelebihan dua kali Rp4.894,0 triliun',
          ],
          [
            'Mengabaikan diskrepansi statistik',
            'Namanya terdengar seperti kesalahan yang bisa dibuang',
            'Tanpa diskrepansi Rp1.028,5 triliun, jumlah komponen pengeluaran 2025 tidak sama dengan PDB resmi Rp23.821,1 triliun',
          ],
          [
            'Menyamakan bagian konsumsi dengan sumbangan pertumbuhan',
            'Komponen terbesar terasa paling menentukan',
            'Bagian dari PDB dan pertumbuhan adalah dua hal berbeda. Pada tahun 2025, konsumsi rumah tangga 53,88 persen PDB tumbuh 4,98 persen, sedangkan ekspor tumbuh lebih cepat, 7,03 persen',
          ],
        ],
      ),

      references(
        {
          label: '19.1 Measuring the Size of the Economy: Gross Domestic Product',
          href: 'https://openstax.org/books/principles-economics-3e/pages/19-1-measuring-the-size-of-the-economy-gross-domestic-product',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang PDB menurut pengeluaran',
        },
        {
          label: 'Ekonomi Indonesia Tahun 2025 Tumbuh 5,11 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/05/169697/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Tabel 4 dan Tabel 6, PDB menurut pengeluaran tahun 2023 sampai 2025',
        },
      ),
    ],
  ),

  written(
    'pdb-nominal-dan-riil',
    'PDB Nominal dan Riil',
    10,
    'Beda PDB atas dasar harga berlaku dan atas dasar harga konstan, cara menghitung pertumbuhan riil, deflator PDB, tiga cara BPS membandingkan pertumbuhan, yaitu y-on-y, q-to-q, dan c-to-c, serta kenapa ekonomi bisa terkontraksi dibanding triwulan sebelumnya padahal tumbuh dibanding tahun lalu.',
    [
      p(
        'PDB Indonesia atas dasar harga berlaku naik dari Rp22.139,0 triliun pada tahun 2024 menjadi Rp23.821,1 triliun pada tahun 2025, naik 7,60 persen. Tetapi BPS mengumumkan ekonomi tumbuh 5,11 persen, bukan 7,60 persen. Ke mana selisihnya?',
      ),
      p(
        'Selisih itu adalah kenaikan harga. Nilai rupiah bisa naik karena barang yang diproduksi bertambah, atau karena harga barang yang sama naik, atau keduanya. Pertumbuhan ekonomi hanya ingin mengukur yang pertama. Sub-bab ini membahas cara memisahkan keduanya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Ekonomi dua barang, kopi susu dan roti, adalah ilustrasi. Angka Indonesia berasal dari BRS BPS No. 18/02/Th. XXIX tentang tahun 2025, BRS No. 111/11/Th. XXIX tentang triwulan III 2026, dan daftar rilis pertumbuhan ekonomi BPS dari Mei 2025 sampai November 2026.',
      ),

      terms(
        {
          term: 'PDB atas dasar harga berlaku (nominal GDP)',
          meaning:
            'PDB yang dihitung dengan harga pada tahun itu sendiri. Nilainya naik bila produksi bertambah atau bila harga naik. Contohnya Rp23.821,1 triliun untuk Indonesia tahun 2025.',
        },
        {
          term: 'PDB atas dasar harga konstan (real GDP)',
          meaning:
            'PDB yang dihitung dengan harga satu tahun dasar yang tetap, sehingga perubahannya hanya mencerminkan perubahan jumlah produksi. BPS memakai harga tahun 2010. Contohnya Rp13.580,5 triliun untuk Indonesia tahun 2025.',
        },
        {
          term: 'deflator PDB (GDP deflator)',
          meaning:
            'PDB harga berlaku dibagi PDB harga konstan, dikali 100. Angka ini mengukur tingkat harga seluruh barang dan jasa akhir dibanding tahun dasar. Contohnya 175,41 untuk Indonesia tahun 2025.',
        },
        {
          term: 'pertumbuhan ekonomi (economic growth)',
          meaning:
            'Persentase kenaikan PDB atas dasar harga konstan. Contohnya 5,11 persen untuk Indonesia tahun 2025.',
        },
        {
          term: 'y-on-y, q-to-q, dan c-to-c',
          meaning:
            'Tiga cara BPS membandingkan pertumbuhan. Year on year membandingkan dengan triwulan yang sama tahun sebelumnya, quarter to quarter dengan triwulan tepat sebelumnya, dan cumulative to cumulative membandingkan jumlah sejak awal tahun dengan periode yang sama tahun sebelumnya. Contohnya triwulan III 2026 tumbuh 5,47 persen y-on-y dan 1,59 persen q-to-q.',
        },
        {
          term: 'pola musiman (seasonality)',
          meaning:
            'Naik turun yang berulang setiap tahun pada bulan atau triwulan yang sama. Contohnya PDB triwulan I yang terkontraksi dibanding triwulan IV, baik pada tahun 2025 maupun 2026.',
        },
      ),

      h2('1. Ekonomi dua barang'),
      p(
        'Misalkan sebuah perekonomian hanya menghasilkan kopi susu dan roti. Tahun 2024 dijadikan tahun dasar.',
      ),
      table(
        ['Barang', 'Jumlah 2024', 'Harga 2024', 'Jumlah 2025', 'Harga 2025'],
        [
          ['Kopi susu', '1.000 gelas', 'Rp18.000', '1.050 gelas', 'Rp19.800'],
          ['Roti', '500 potong', 'Rp12.000', '510 potong', 'Rp13.200'],
        ],
        'Jumlah dan harga dua barang. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        PDB nominal 2024 = 1.000 × Rp18.000 + 500 × Rp12.000 = Rp24.000.000
        PDB nominal 2025 = 1.050 × Rp19.800 + 510 × Rp13.200 = Rp27.522.000
        PDB riil 2025, dengan harga 2024 = 1.050 × Rp18.000 + 510 × Rp12.000 = Rp25.020.000
        `,
        { caption: 'PDB nominal dan PDB riil ekonomi dua barang. Angkanya ilustrasi.' },
      ),
      p(
        'PDB riil memakai harga tahun dasar untuk jumlah tahun 2025. Karena harganya sengaja dibekukan, perubahan PDB riil hanya bisa datang dari perubahan jumlah gelas dan potong roti.',
      ),

      h2('2. Pertumbuhan nominal dan riil'),
      code(
        'text',
        `
        pertumbuhan nominal = Rp27.522.000 ÷ Rp24.000.000 - 1 = 14,68 persen
        pertumbuhan riil    = Rp25.020.000 ÷ Rp24.000.000 - 1 = 4,25 persen
        deflator 2025       = Rp27.522.000 ÷ Rp25.020.000 × 100 = 110
        1,0425 × 1,10 = 1,14675
        `,
        {
          caption:
            'Pertumbuhan nominal tersusun dari pertumbuhan riil dan kenaikan harga. Angkanya ilustrasi.',
        },
      ),
      p(
        'Nilai rupiah naik 14,68 persen, tetapi produksi sungguhan hanya naik 4,25 persen. Sisanya kenaikan harga, karena kedua harga naik tepat 10 persen dan deflatornya menjadi 110. Hubungannya perkalian, bukan penjumlahan. Kenaikan nominal 1,14675 kali sama dengan kenaikan riil 1,0425 kali dikalikan kenaikan harga 1,10 kali. Menjumlahkan 4,25 dan 10 memberi 14,25 persen, sedikit di bawah angka yang benar.',
      ),

      h2('3. Deflator PDB Indonesia'),
      p(
        'BPS menerbitkan PDB dalam dua versi, atas dasar harga berlaku dan atas dasar harga konstan 2010. Deflator PDB didapat dengan membagi keduanya.',
      ),
      image(
        '/images/ekonomi/pdb-nominal-riil.png',
        'Diagram batang berkelompok PDB Indonesia tahun 2023, 2024, dan 2025 dalam triliun rupiah. Batang biru harga berlaku 20.892,3, 22.139,0, dan 23.821,1. Batang oranye harga konstan 2010 12.301,5, 12.920,5, dan 13.580,5. Batang biru naik lebih cepat daripada batang oranye.',
        640,
        440,
        'PDB harga berlaku naik lebih cepat daripada PDB harga konstan karena harga ikut naik. Diagram digambar dengan matplotlib dari Tabel 4 BRS BPS No. 18/02/Th. XXIX.',
      ),
      code(
        'text',
        `
        deflator 2024 = 22.139,0 ÷ 12.920,5 × 100 = 171,35
        deflator 2025 = 23.821,1 ÷ 13.580,5 × 100 = 175,41
        pertumbuhan nominal 2025 = 23.821,1 ÷ 22.139,0 - 1 = 7,60 persen
        pertumbuhan riil 2025    = 13.580,5 ÷ 12.920,5 - 1 = 5,11 persen
        kenaikan deflator 2025   = 175,41 ÷ 171,35 - 1 = 2,37 persen
        `,
        {
          caption:
            'Pertumbuhan nominal, riil, dan deflator PDB Indonesia tahun 2025, dari Tabel 4 BRS BPS.',
        },
      ),
      p(
        'Deflator 175,41 berarti tingkat harga seluruh barang dan jasa akhir pada tahun 2025 sekitar 1,75 kali tingkat harga tahun 2010. Dari kenaikan nominal 7,60 persen, sekitar 5,11 persen berasal dari produksi yang bertambah dan sekitar 2,37 persen dari harga yang naik. Deflator PDB berbeda dari inflasi yang diumumkan BPS setiap bulan, yang memakai indeks harga konsumen dan hanya mencakup barang yang dibeli rumah tangga. Bab 4 membahasnya.',
      ),

      h2('4. Tiga cara membandingkan pertumbuhan'),
      p(
        'Setiap rilis PDB triwulanan BPS memuat tiga angka pertumbuhan. Untuk triwulan III 2026, ketiganya adalah 1,59 persen q-to-q, 5,47 persen y-on-y, dan 5,45 persen c-to-c. Ketiganya benar, karena masing-masing membandingkan dengan periode yang berbeda.',
      ),
      ul(
        'q-to-q membandingkan triwulan III 2026 dengan triwulan II 2026.',
        'y-on-y membandingkan triwulan III 2026 dengan triwulan III 2025.',
        'c-to-c membandingkan triwulan I sampai III 2026 dengan triwulan I sampai III 2025.',
      ),
      image(
        '/images/ekonomi/pertumbuhan-triwulanan.png',
        'Diagram batang berkelompok pertumbuhan ekonomi Indonesia dari triwulan I 2025 sampai triwulan III 2026, dalam persen. Batang biru y-on-y selalu antara 4,87 dan 5,61. Batang oranye q-to-q naik turun, minus 0,98 pada triwulan I 2025, 4,04 pada triwulan II 2025, 1,43, 0,86, lalu minus 0,77 pada triwulan I 2026, 3,73 pada triwulan II 2026, dan 1,59 pada triwulan III 2026.',
        640,
        440,
        'Angka q-to-q naik turun mengikuti pola musiman, sedangkan y-on-y stabil di sekitar 5 persen. Diagram digambar dengan matplotlib dari tujuh rilis pertumbuhan ekonomi BPS.',
      ),
      p(
        'Perhatikan triwulan I. Pada tahun 2025 ekonomi terkontraksi 0,98 persen q-to-q, dan pada tahun 2026 terkontraksi 0,77 persen q-to-q. Pada triwulan yang sama, pertumbuhan y-on-y justru 4,87 dan 5,61 persen. Penurunan q-to-q itu bukan tanda ekonomi memburuk, tetapi pola musiman yang berulang setiap tahun. Rilis triwulan I 2026, misalnya, mencatat konsumsi pemerintah terkontraksi 30,13 persen dibanding triwulan IV 2025. Sebaliknya, pertanian mencatat pertumbuhan q-to-q tertinggi pada triwulan II, 13,53 persen pada tahun 2025 dan 12,26 persen pada tahun 2026.',
      ),
      p(
        'Karena pola musiman ini, angka y-on-y yang paling sering dikutip untuk menilai arah ekonomi. Membandingkan triwulan III dengan triwulan III membuat pengaruh musim saling meniadakan.',
      ),

      h2('Coba sendiri'),
      p(
        'Menurut rilis BPS, PDB atas dasar harga konstan 2010 adalah Rp3.444,8 triliun pada triwulan III 2025, Rp3.576,2 triliun pada triwulan II 2026, dan Rp3.633,2 triliun pada triwulan III 2026. Hitung pertumbuhan triwulan III 2026 secara q-to-q dan y-on-y.',
      ),
      code(
        'text',
        `
        q-to-q = 3.633,2 ÷ 3.576,2 - 1 = 1,59 persen
        y-on-y = 3.633,2 ÷ 3.444,8 - 1 = 5,47 persen
        `,
        { caption: 'Jawaban Coba sendiri, sama dengan angka rilis BPS No. 111/11/Th. XXIX.' },
      ),
      p(
        'Kedua hasil sama dengan angka yang diumumkan BPS. Pertumbuhan selalu dihitung dari PDB harga konstan, bukan harga berlaku, supaya kenaikan harga tidak ikut terhitung sebagai produksi.',
      ),

      h2('Rangkuman'),
      ul(
        'PDB atas dasar harga berlaku naik karena produksi dan harga, sedangkan PDB atas dasar harga konstan hanya karena produksi.',
        'Pertumbuhan ekonomi adalah pertumbuhan PDB atas dasar harga konstan.',
        'Deflator PDB adalah PDB harga berlaku dibagi PDB harga konstan dikali 100, dan mengukur tingkat harga seluruh barang dan jasa akhir.',
        'Pertumbuhan nominal sama dengan perkalian pertumbuhan riil dan kenaikan deflator, bukan penjumlahannya.',
        'q-to-q dipengaruhi pola musiman, sehingga y-on-y lebih tepat untuk menilai arah ekonomi.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'PDB riil tidak selalu naik. Menurut Berita Resmi Statistik BPS tentang ekonomi Indonesia tahun 2020, ekonomi Indonesia terkontraksi 2,07 persen c-to-c dibanding tahun 2019. Dari sisi produksi, kontraksi terdalam terjadi pada lapangan usaha transportasi dan pergudangan, sebesar 15,04 persen. Dari sisi pengeluaran, hampir semua komponen terkontraksi, dengan ekspor barang dan jasa terkontraksi 7,70 persen dan impor terkontraksi 14,71 persen. Bab 10 membahas pandemi 2020 lebih lengkap.',
      ),
      p(
        'Pada tahun 2025 keadaannya berbalik. PDB riil tumbuh 5,11 persen, sedikit lebih tinggi daripada 5,03 persen pada tahun 2024. Seluruh angka triwulanan di diagram bagian 4 juga positif secara y-on-y. Perlu diingat, rilis BPS menandai angka terbaru sebagai angka sangat sementara atau sangat sangat sementara, sehingga angka itu bisa direvisi pada rilis berikutnya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Angka pertumbuhan sering dibaca tanpa memperhatikan pembandingnya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"PDB naik 7,60 persen, jadi produksi naik 7,60 persen"',
            'Nilai PDB dalam rupiah memang naik sebesar itu',
            'Itu kenaikan PDB harga berlaku. Produksi, yaitu PDB harga konstan, hanya naik 5,11 persen pada tahun 2025, dan sisanya kenaikan harga',
          ],
          [
            '"Ekonomi terkontraksi 0,77 persen, berarti ekonomi sedang memburuk"',
            'Angka negatif terdengar seperti kemunduran',
            'Kontraksi 0,77 persen pada triwulan I 2026 adalah q-to-q dan berulang setiap triwulan I. Pada triwulan yang sama ekonomi tumbuh 5,61 persen y-on-y',
          ],
          [
            '"Harga konstan berarti harga barang tidak berubah"',
            'Kata konstan terdengar seperti tetap',
            'Harga di pasar tetap berubah. Harga konstan adalah cara menghitung, yaitu memakai harga tahun dasar 2010 untuk semua tahun supaya kenaikan harga tidak terhitung sebagai produksi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung pertumbuhan biasanya terjadi karena memakai PDB yang salah.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung pertumbuhan dari PDB harga berlaku',
            'Angka harga berlaku yang paling sering disebut',
            'Hasilnya 7,60 persen untuk tahun 2025, karena kenaikan harga ikut terhitung. Pertumbuhan ekonomi dihitung dari PDB harga konstan, yaitu 5,11 persen',
          ],
          [
            'Membandingkan angka q-to-q satu triwulan dengan angka y-on-y triwulan lain',
            'Keduanya disebut pertumbuhan',
            'Pembandingnya berbeda. Bandingkan q-to-q dengan q-to-q dan y-on-y dengan y-on-y',
          ],
          [
            'Menjumlahkan pertumbuhan riil dan kenaikan harga',
            'Untuk angka kecil hasilnya hampir sama',
            'Hubungannya perkalian. Di ekonomi dua barang, 4,25 ditambah 10 memberi 14,25 persen, padahal yang benar 14,68 persen',
          ],
        ],
      ),

      references(
        {
          label: '19.2 Adjusting Nominal Values to Real Values',
          href: 'https://openstax.org/books/principles-economics-3e/pages/19-2-adjusting-nominal-values-to-real-values',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang nilai nominal, nilai riil, dan deflator',
        },
        {
          label: '19.3 Tracking Real GDP over Time',
          href: 'https://openstax.org/books/principles-economics-3e/pages/19-3-tracking-real-gdp-over-time',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang naik turunnya PDB riil',
        },
        {
          label: 'Ekonomi Indonesia Tahun 2025 Tumbuh 5,11 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/05/169697/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'PDB harga berlaku dan harga konstan 2010 tahun 2023 sampai 2025',
        },
        {
          label: 'Ekonomi Indonesia Triwulan III-2026 Tumbuh 5,47 Persen (Y-on-Y)',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169700/ekonomi-indonesia-triwulan-iii-2026-tumbuh-5-47-persen--y-on-y-.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan triwulan III 2026 secara q-to-q, y-on-y, dan c-to-c',
        },
        {
          label: 'Ekonomi Indonesia 2020 Turun sebesar 2,07 Persen (c-to-c)',
          href: 'https://www.bps.go.id/id/pressrelease/2021/02/05/1811/ekonomi-indonesia-2020-turun-sebesar-2-07-persen--c-to-c-.html',
          source: 'Badan Pusat Statistik',
          note: 'Kontraksi ekonomi Indonesia tahun 2020',
        },
      ),
    ],
  ),

  written(
    'pdb-per-kapita-dan-antarnegara',
    'PDB per Kapita dan Perbandingan Antarnegara',
    10,
    'PDB per kapita sebagai ukuran rata-rata, kenapa PDB per kapita dalam dolar bisa tumbuh lebih lambat daripada dalam rupiah, kurs pasar dan paritas daya beli, klasifikasi negara menurut pendapatan dari Bank Dunia, dan posisi Indonesia di antara negara tetangganya.',
    [
      p(
        'PDB Indonesia tahun 2025 sebesar Rp23.821,1 triliun, sebuah angka yang sangat besar. Apakah itu berarti penduduk Indonesia makmur? Belum tentu. Sebuah negara bisa punya PDB besar hanya karena penduduknya banyak, sementara negara kecil dengan PDB jauh lebih kecil bisa punya penduduk yang rata-rata jauh lebih makmur.',
      ),
      p(
        'Untuk membandingkan tingkat kemakmuran, PDB perlu dibagi dengan jumlah penduduk, lalu dinyatakan dalam satuan yang sama untuk semua negara. Kedua langkah itu ternyata punya jebakan masing-masing.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Contoh harga kopi susu di dua negara adalah ilustrasi. PDB per kapita Indonesia berasal dari Tabel 7 BRS BPS No. 18/02/Th. XXIX. Batas kelompok pendapatan berasal dari halaman World Bank Country and Lending Groups untuk tahun fiskal 2027.',
      ),

      terms(
        {
          term: 'PDB per kapita (GDP per capita)',
          meaning:
            'PDB dibagi jumlah penduduk, yaitu rata-rata nilai produksi per orang. Contohnya Rp83,7 juta untuk Indonesia tahun 2025.',
        },
        {
          term: 'kurs (exchange rate)',
          meaning:
            'Harga satu mata uang dalam mata uang lain. Contohnya banyaknya rupiah yang dibutuhkan untuk membeli satu dolar Amerika.',
        },
        {
          term: 'paritas daya beli (purchasing power parity, PPP)',
          meaning:
            'Kurs yang menyamakan harga sekeranjang barang dan jasa yang sama di dua negara, sehingga perbandingannya mencerminkan banyaknya barang yang bisa dibeli, bukan sekadar nilai tukar mata uang. Contohnya kurs paritas 3.600 rupiah per dolar bila kopi susu Rp18.000 di Indonesia dan 5 dolar di negara lain.',
        },
        {
          term: 'GNI per kapita (gross national income per capita)',
          meaning:
            'Pendapatan nasional bruto dibagi jumlah penduduk. Ukuran ini mengikuti pendapatan penduduk suatu negara, termasuk yang diterima dari luar negeri, seperti PNB di sub-bab 1.1. Contohnya ukuran yang dipakai Bank Dunia untuk mengelompokkan negara.',
        },
        {
          term: 'kelompok pendapatan Bank Dunia (World Bank income groups)',
          meaning:
            'Empat kelompok negara menurut GNI per kapita yang dihitung dengan metode Atlas Bank Dunia, yaitu pendapatan rendah, menengah bawah, menengah atas, dan tinggi. Contohnya Indonesia, yang termasuk kelompok pendapatan menengah atas untuk tahun fiskal 2027.',
        },
      ),

      h2('1. Membagi dengan jumlah penduduk'),
      p(
        'Menurut Tabel 7 rilis BPS, PDB per kapita Indonesia atas dasar harga berlaku adalah Rp83,7 juta pada tahun 2025. Angka ini adalah rata-rata, yaitu seluruh nilai produksi dibagi rata kepada setiap penduduk, termasuk bayi dan lansia. Ia bukan penghasilan seorang pekerja, dan bukan pula penghasilan sebagian besar orang.',
      ),
      p('Dari dua angka di rilis yang sama, jumlah penduduk yang dipakai bisa diperkirakan.'),
      code(
        'text',
        `
        penduduk ≈ Rp23.821,1 triliun ÷ Rp83,7 juta ≈ 284,6 juta orang
        `,
        {
          caption:
            'Perkiraan jumlah penduduk dari PDB dan PDB per kapita 2025. Hasilnya perkiraan karena kedua angka sudah dibulatkan.',
        },
      ),
      p(
        'Karena rata-rata, PDB per kapita tidak menunjukkan bagaimana produksi itu terbagi. Mikroekonomi sub-bab 8.2 menunjukkan bahwa pada Maret 2026, 40 persen penduduk termiskin hanya memegang 19,22 persen pengeluaran. Rata-rata yang sama bisa menyembunyikan pembagian yang sangat berbeda.',
      ),

      h2('2. Rupiah atau dolar'),
      p('BPS menerbitkan PDB per kapita dalam rupiah dan dalam dolar Amerika.'),
      table(
        ['Tahun', 'Juta rupiah', 'Dolar Amerika'],
        [
          ['2023', '75,0', '4.919,7'],
          ['2024', '78,6', '4.960,3'],
          ['2025', '83,7', '5.083,4'],
        ],
        'PDB per kapita Indonesia atas dasar harga berlaku, dari Tabel 7 BRS BPS No. 18/02/Th. XXIX.',
      ),
      code(
        'text',
        `
        dalam rupiah: 83,7 ÷ 78,6 - 1 = 6,49 persen
        dalam dolar:  5.083,4 ÷ 4.960,3 - 1 = 2,48 persen
        kurs tersirat 2025 ≈ Rp83,7 juta ÷ 5.083,4 ≈ Rp16.465 per dolar
        `,
        {
          caption:
            'Kenaikan PDB per kapita 2025 dalam dua mata uang. Kurs tersirat adalah perkiraan dari dua angka yang sudah dibulatkan.',
        },
      ),
      p(
        'Dalam rupiah PDB per kapita naik 6,49 persen, tetapi dalam dolar hanya 2,48 persen. Produksinya sama. Yang berbeda adalah kurs, karena rupiah melemah terhadap dolar, sehingga setiap rupiah ditukar menjadi lebih sedikit dolar. Jadi PDB per kapita dalam dolar bisa turun walaupun ekonomi tumbuh, cukup karena kurs melemah. Kurs dibahas di Bab 9.',
      ),

      h2('3. Kurs pasar dan paritas daya beli'),
      p(
        'Masalah kedua lebih halus. Misalkan segelas kopi susu berharga Rp18.000 di Jakarta dan 5 dolar di sebuah kota di negara lain, dan kurs pasar Rp16.000 per dolar. Dengan kurs pasar, kopi di negara lain itu setara Rp80.000.',
      ),
      code(
        'text',
        `
        harga kopi di negara lain, dengan kurs pasar = 5 × Rp16.000 = Rp80.000
        kurs paritas daya beli untuk kopi = Rp18.000 ÷ 5 = Rp3.600 per dolar
        `,
        { caption: 'Kurs pasar dan kurs paritas daya beli untuk satu barang. Angkanya ilustrasi.' },
      ),
      p(
        'Penghasilan 5 dolar di negara lain hanya cukup untuk segelas kopi, sedangkan Rp80.000 di Jakarta cukup untuk empat gelas lebih. Bila penghasilan di kedua negara dibandingkan dengan kurs pasar, penghasilan di Jakarta terlihat lebih kecil daripada daya belinya yang sebenarnya. Kurs paritas daya beli memperbaikinya dengan memakai kurs yang menyamakan harga barang yang sama, di contoh ini Rp3.600 per dolar.',
      ),
      p(
        'Hasilnya bergantung pada barang yang dipilih. Misalkan potong rambut berharga Rp30.000 di Jakarta dan 20 dolar di kota tadi. Untuk potong rambut saja, kurs paritasnya Rp1.500 per dolar. Untuk keranjang berisi satu kopi susu dan satu kali potong rambut, hasilnya berada di antara keduanya.',
      ),
      code(
        'text',
        `
        harga keranjang di Jakarta              = Rp18.000 + Rp30.000 = Rp48.000
        harga keranjang di kota lain            = 5 + 20 = 25 dolar
        kurs paritas daya beli keranjang        = Rp48.000 ÷ 25 = Rp1.920 per dolar
        keranjang kota lain dengan kurs pasar   = 25 × Rp16.000 = Rp400.000
        `,
        { caption: 'Kurs paritas daya beli untuk keranjang dua barang. Angkanya ilustrasi.' },
      ),
      p(
        'Dalam praktik, kurs paritas daya beli dihitung dari sekeranjang besar barang dan jasa, bukan satu barang. Perbedaannya biasanya besar untuk jasa yang tidak bisa diperdagangkan antarnegara, seperti potong rambut dan sajian barista, karena harganya mengikuti upah setempat. Akibatnya, PDB per kapita negara berpenghasilan rendah dan menengah umumnya terlihat lebih tinggi bila diukur dengan paritas daya beli daripada dengan kurs pasar.',
      ),

      h2('4. Kelompok pendapatan Bank Dunia'),
      p(
        'Bank Dunia mengelompokkan negara menurut GNI per kapita, bukan PDB per kapita, yang dihitung dengan metode Atlas miliknya. Untuk tahun fiskal 2027, batasnya memakai GNI per kapita tahun 2025.',
      ),
      table(
        ['Kelompok', 'GNI per kapita tahun 2025'],
        [
          ['Pendapatan rendah', '1.175 dolar atau kurang'],
          ['Pendapatan menengah bawah', '1.176 sampai 4.635 dolar'],
          ['Pendapatan menengah atas', '4.636 sampai 14.375 dolar'],
          ['Pendapatan tinggi', 'lebih dari 14.375 dolar'],
        ],
        'Batas kelompok pendapatan Bank Dunia untuk tahun fiskal 2027, dari halaman World Bank Country and Lending Groups.',
      ),
      p(
        'Karena ukurannya GNI, bukan PDB, angka 5.083,4 dolar dari BPS tidak bisa langsung dicocokkan dengan batas ini. GNI Indonesia lebih kecil daripada PDB bila pendapatan yang dibayarkan ke luar negeri, misalnya laba perusahaan asing, lebih besar daripada yang diterima dari luar negeri.',
      ),

      h2('Coba sendiri'),
      p(
        'PDB per kapita Indonesia tahun 2023 adalah Rp75,0 juta atau 4.919,7 dolar, dan tahun 2024 Rp78,6 juta atau 4.960,3 dolar. Hitung kenaikannya pada tahun 2024 dalam rupiah dan dalam dolar. Apa artinya bagi kurs?',
      ),
      code(
        'text',
        `
        dalam rupiah: 78,6 ÷ 75,0 - 1 = 4,80 persen
        dalam dolar:  4.960,3 ÷ 4.919,7 - 1 = 0,83 persen
        `,
        { caption: 'Jawaban Coba sendiri, dari Tabel 7 BRS BPS.' },
      ),
      p(
        'Dalam rupiah PDB per kapita naik 4,80 persen, tetapi dalam dolar hanya 0,83 persen. Seperti pada tahun 2025, selisih yang besar ini berarti rupiah melemah terhadap dolar sepanjang tahun 2024, sehingga kenaikan dalam rupiah tidak terbawa penuh ke angka dolar.',
      ),

      h2('Rangkuman'),
      ul(
        'PDB per kapita adalah PDB dibagi jumlah penduduk, sebuah rata-rata yang tidak menunjukkan pembagiannya.',
        'PDB per kapita dalam dolar dipengaruhi kurs, sehingga bisa tumbuh lebih lambat daripada dalam rupiah.',
        'Kurs paritas daya beli menyamakan harga barang yang sama di dua negara, sehingga perbandingannya mencerminkan daya beli.',
        'Bank Dunia mengelompokkan negara menurut GNI per kapita metode Atlas, bukan PDB per kapita.',
        'Indonesia termasuk kelompok pendapatan menengah atas untuk tahun fiskal 2027.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Halaman World Bank Country and Lending Groups mencantumkan 59 negara di kelompok pendapatan menengah atas untuk tahun fiskal 2027, dengan GNI per kapita 4.636 sampai 14.375 dolar. Indonesia termasuk di dalamnya, bersama sejumlah negara tetangga di Asia Tenggara dan Asia Timur, yaitu Malaysia, Thailand, Vietnam, Filipina, dan Tiongkok. Kelompok pendapatan tinggi berisi 87 negara dengan GNI per kapita lebih dari 14.375 dolar.',
      ),
      p(
        'Halaman yang sama memberi contoh kenapa ukuran ini perlu dibaca hati-hati. Catatannya menyebut bahwa karena keterbatasan metode Atlas dalam mengelompokkan negara yang mengalami inflasi tinggi terus-menerus, Argentina dan Turki tetap dikelompokkan sebagai negara pendapatan menengah atas. Kurs dan inflasi, dua hal yang dibahas di bab-bab berikutnya, ikut menentukan posisi sebuah negara dalam pengelompokan ini.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Perbandingan antarnegara sering dibuat dengan angka yang tidak sebanding.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Negara dengan PDB lebih besar pasti rakyatnya lebih makmur"',
            'PDB disebut ukuran ekonomi',
            'PDB perlu dibagi jumlah penduduk. Negara dengan PDB besar tetapi penduduk sangat banyak bisa punya PDB per kapita yang jauh lebih kecil',
          ],
          [
            '"PDB per kapita Rp83,7 juta berarti setiap orang berpenghasilan Rp83,7 juta setahun"',
            'Per kapita artinya per orang',
            'Itu rata-rata seluruh nilai produksi, termasuk laba perusahaan dan penyusutan, dibagi semua penduduk termasuk anak-anak. Pembagiannya tidak merata',
          ],
          [
            '"PDB per kapita dalam dolar naik sedikit, jadi ekonomi hampir tidak tumbuh"',
            'Angka dolar yang dipakai untuk perbandingan dunia',
            'Pada tahun 2024 angka dolar hanya naik 0,83 persen karena rupiah melemah, padahal dalam rupiah naik 4,80 persen',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membandingkan negara biasanya soal satuan dan ukuran.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mencocokkan PDB per kapita BPS dengan batas kelompok Bank Dunia',
            'Keduanya dalam dolar per orang',
            'Batas Bank Dunia memakai GNI per kapita metode Atlas, bukan PDB per kapita dengan kurs biasa',
          ],
          [
            'Membandingkan penghasilan antarnegara dengan kurs pasar saja',
            'Kurs pasar yang tersedia di mana-mana',
            'Harga jasa setempat berbeda jauh. Di contoh kopi, kurs pasar Rp16.000 per dolar, tetapi kurs paritas daya beli untuk kopi Rp3.600 per dolar',
          ],
          [
            'Menghitung kurs dari angka yang sudah dibulatkan lalu menganggapnya tepat',
            'Hasil hitungannya terlihat rinci',
            'Rp83,7 juta sudah dibulatkan, sehingga kurs tersirat sekitar Rp16.465 hanya perkiraan kasar, bukan kurs resmi',
          ],
        ],
      ),

      references(
        {
          label: '19.4 Comparing GDP among Countries',
          href: 'https://openstax.org/books/principles-economics-3e/pages/19-4-comparing-gdp-among-countries',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang kurs dan paritas daya beli',
        },
        {
          label: 'World Bank Country and Lending Groups',
          href: 'https://datahelpdesk.worldbank.org/knowledgebase/articles/906519-world-bank-country-and-lending-groups',
          source: 'World Bank',
          note: 'Batas kelompok pendapatan tahun fiskal 2027 dan daftar negara di setiap kelompok',
        },
        {
          label: 'Ekonomi Indonesia Tahun 2025 Tumbuh 5,11 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/05/169697/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Tabel 7, PDB per kapita dalam rupiah dan dolar tahun 2023 sampai 2025',
        },
      ),
    ],
  ),

  written(
    'keterbatasan-pdb',
    'Keterbatasan PDB',
    9,
    'Apa saja yang tidak tertangkap PDB, yaitu kerja rumah tangga, waktu luang, kerusakan lingkungan, pemerataan, serta mutu dan barang baru, kenapa bencana bisa menaikkan PDB, dan Indeks Pembangunan Manusia BPS sebagai ukuran pelengkap.',
    [
      p(
        'Bu Rina biasa memasak sendiri untuk keluarganya. Bulan ini ia sibuk mengurus cabang baru Kopi Pagi, jadi ia memesan katering Rp1.500.000 untuk makan keluarga sebulan. Makanan yang dimakan keluarganya kurang lebih sama, tetapi PDB Indonesia naik Rp1.500.000, karena katering adalah jasa yang dijual di pasar, sedangkan masakan sendiri tidak.',
      ),
      p(
        'Contoh kecil ini menunjukkan bahwa PDB adalah ukuran produksi yang dijual di pasar, bukan ukuran kesejahteraan. Untuk banyak keperluan keduanya bergerak searah, tetapi ada celah yang perlu diketahui sebelum memakai PDB untuk menilai apakah kehidupan membaik.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Katering Bu Rina adalah ilustrasi. Angka IPM berasal dari Berita Resmi Statistik BPS No. 114/11/Th. XXIX tanggal 5 November 2026, dan rasio Gini dari BRS BPS No. 81/08/Th. XXIX yang dibahas di Mikroekonomi sub-bab 8.2.',
      ),

      terms(
        {
          term: 'produksi rumah tangga (household production)',
          meaning:
            'Barang dan jasa yang dibuat rumah tangga untuk dipakai sendiri tanpa dijual, seperti memasak, mencuci, dan mengasuh anak. Kegiatan ini tidak masuk PDB. Contohnya masakan Bu Rina untuk keluarganya.',
        },
        {
          term: 'kesejahteraan (well-being)',
          meaning:
            'Seberapa baik kehidupan seseorang atau masyarakat, mencakup penghasilan, kesehatan, pendidikan, waktu luang, lingkungan, dan rasa aman. Contohnya hal-hal yang ingin diukur ketika orang bertanya apakah hidup tahun ini lebih baik daripada tahun lalu.',
        },
        {
          term: 'Indeks Pembangunan Manusia (Human Development Index, IPM)',
          meaning:
            'Ukuran BPS yang menggabungkan umur harapan hidup, harapan lama sekolah, rata-rata lama sekolah, dan pengeluaran riil per kapita yang disesuaikan. Contohnya 76,59 untuk Indonesia tahun 2026.',
        },
        {
          term: 'umur harapan hidup (life expectancy, UHH)',
          meaning:
            'Rata-rata tahun yang diperkirakan dapat dijalani seseorang sejak lahir. Contohnya 74,68 tahun untuk Indonesia tahun 2026.',
        },
        {
          term: 'harapan lama sekolah dan rata-rata lama sekolah (HLS dan RLS)',
          meaning:
            'Menurut BPS, HLS dihitung untuk penduduk umur 7 tahun ke atas dan RLS untuk penduduk umur 25 tahun ke atas. Contohnya HLS 13,34 tahun dan RLS 9,16 tahun pada tahun 2026.',
        },
      ),

      h2('1. Ukuran produksi, bukan ukuran kehidupan'),
      p(
        'PDB dirancang untuk mengukur nilai barang dan jasa yang diproduksi dan dijual. Ia sangat berguna untuk melihat apakah produksi bertambah, kapan perekonomian melemah, dan seberapa besar perekonomian dibanding negara lain. Tetapi banyak hal yang membuat hidup lebih baik atau lebih buruk tidak punya harga pasar, sehingga tidak tercatat di PDB. Bagian berikut membahas lima celah utamanya.',
      ),

      h2('2. Kerja yang tidak dibayar'),
      p(
        'Memasak, membersihkan rumah, mengasuh anak, dan merawat orang tua yang sakit menghasilkan jasa yang sangat bernilai, tetapi tidak masuk PDB selama dikerjakan sendiri. Begitu jasa yang sama dibeli dari pasar, misalnya katering, jasa binatu, atau tempat penitipan anak, PDB naik walaupun jasa yang dinikmati keluarga tidak bertambah.',
      ),
      p(
        'Akibatnya, ketika semakin banyak anggota keluarga bekerja di luar rumah dan membeli jasa yang dulu dikerjakan sendiri, PDB bisa naik lebih cepat daripada kesejahteraan yang sebenarnya.',
      ),

      h2('3. Waktu luang dan lingkungan'),
      p(
        'Bila semua orang bekerja dua jam lebih lama setiap hari, PDB naik, tetapi waktu untuk keluarga dan istirahat berkurang. PDB tidak mengurangkan waktu luang yang hilang. Mikroekonomi sub-bab 6.2 menunjukkan bahwa waktu luang punya nilai yang ditimbang setiap orang saat memutuskan jam kerjanya.',
      ),
      p(
        'Kerusakan lingkungan juga tidak dikurangkan. Sampah gelas plastik di Mikroekonomi sub-bab 7.1 menimbulkan biaya bagi orang lain, tetapi PDB hanya mencatat penjualan kopinya. Lebih aneh lagi, membersihkan kerusakan justru menambah PDB. Setelah banjir, jasa tukang yang memperbaiki rumah dan pembelian perabot baru masuk PDB, padahal masyarakat hanya kembali ke keadaan sebelum banjir.',
      ),

      h2('4. Pemerataan'),
      p(
        'PDB per kapita adalah rata-rata, sehingga tidak berubah ketika pembagiannya berubah. Dua negara dengan PDB per kapita yang sama bisa sangat berbeda bila di satu negara produksinya terbagi rata dan di negara lain sebagian besar dinikmati sedikit orang. Menurut BPS, rasio Gini pengeluaran penduduk Indonesia pada Maret 2026 sebesar 0,368, dan sub-bab 8.2 Mikroekonomi membahas cara membacanya.',
      ),
      p(
        'Contoh sederhana memperlihatkan masalahnya. Kampung A berisi sepuluh orang yang masing-masing menghasilkan Rp10 juta setahun. Kampung B juga berisi sepuluh orang, tetapi satu orang menghasilkan Rp55 juta dan sembilan lainnya masing-masing Rp5 juta.',
      ),
      table(
        [
          'Kampung',
          'Jumlah produksi',
          'Rata-rata per orang',
          'Yang diterima sembilan dari sepuluh orang',
        ],
        [
          ['A', 'Rp100 juta', 'Rp10 juta', 'Rp10 juta'],
          ['B', 'Rp100 juta', 'Rp10 juta', 'Rp5 juta'],
        ],
        'Dua kampung dengan produksi per orang yang sama. Angkanya ilustrasi.',
      ),
      p(
        'Rata-rata kedua kampung sama, Rp10 juta per orang, sehingga PDB per kapitanya juga sama. Tetapi sembilan dari sepuluh orang di kampung B hanya mendapat separuh rata-rata itu. PDB per kapita tidak bisa membedakan kedua kampung, dan rasio Gini bisa.',
      ),

      h2('5. Mutu dan barang baru'),
      p(
        'Telepon genggam hari ini jauh lebih canggih daripada dua puluh tahun lalu, padahal harganya tidak naik sebanyak kemampuannya. PDB mencatat nilai rupiahnya, dan sulit menangkap sepenuhnya mutu yang naik atau barang yang dulu belum ada. Sebaliknya, layanan gratis seperti peta digital dan aplikasi pesan memberi manfaat besar tanpa harga yang dibayar pemakainya.',
      ),

      h2('6. Indeks Pembangunan Manusia sebagai pelengkap'),
      p(
        'Karena celah-celah itu, BPS juga menerbitkan Indeks Pembangunan Manusia atau IPM. Indeks ini tidak menggantikan PDB, tetapi melengkapinya dengan memasukkan kesehatan dan pendidikan. Menurut rilis BPS, IPM dibangun dari empat indikator, yaitu umur harapan hidup saat lahir, harapan lama sekolah, rata-rata lama sekolah, dan pengeluaran riil per kapita per tahun yang disesuaikan.',
      ),

      h2('7. Kenapa PDB tetap dipakai'),
      p(
        'Dengan semua keterbatasan itu, kenapa PDB tetap menjadi angka ekonomi yang paling sering dikutip? Ada tiga alasan. Pertama, PDB terbit rutin setiap triwulan, sehingga bisa dipakai untuk melihat apakah perekonomian sedang menguat atau melemah. Kedua, cara menghitungnya mengikuti standar yang sama di banyak negara, sehingga hasilnya bisa dibandingkan. Ketiga, produksi tetap menjadi dasar banyak hal lain, karena lapangan kerja, penerimaan pajak, dan kemampuan membiayai sekolah dan rumah sakit semuanya bergantung pada apa yang diproduksi.',
      ),
      p(
        'Jadi sikap yang tepat bukan membuang PDB, tetapi membacanya bersama ukuran lain, seperti rasio Gini untuk pemerataan, IPM untuk kesehatan dan pendidikan, dan tingkat pengangguran yang dibahas di Bab 3.',
      ),

      h2('Coba sendiri'),
      p(
        'Tentukan mana yang menambah PDB Indonesia tahun ini. Pertama, Bu Rina memasak untuk keluarganya. Kedua, Bu Rina membayar katering Rp1.500.000. Ketiga, Dimas membeli motor bekas dari tetangganya. Keempat, setelah banjir, Kopi Pagi membayar tukang untuk memperbaiki lantai kedai. Kelima, seorang warga membeli saham perusahaan kopi.',
      ),
      table(
        ['Kegiatan', 'Masuk PDB', 'Alasannya'],
        [
          ['Memasak untuk keluarga sendiri', 'Tidak', 'Produksi rumah tangga tanpa harga pasar'],
          ['Membayar katering Rp1.500.000', 'Ya', 'Jasa baru yang dijual di pasar'],
          [
            'Membeli motor bekas dari tetangga',
            'Tidak',
            'Motornya sudah dihitung pada tahun dibuat',
          ],
          [
            'Membayar tukang memperbaiki lantai setelah banjir',
            'Ya',
            'Jasa baru, walaupun hanya memulihkan kerusakan',
          ],
          ['Membeli saham perusahaan kopi', 'Tidak', 'Hanya memindahkan kepemilikan'],
        ],
        'Jawaban Coba sendiri. Contohnya ilustrasi.',
      ),
      p(
        'Kegiatan keempat menunjukkan celah yang paling sering dikritik. Banjir menurunkan kesejahteraan, tetapi perbaikannya menaikkan PDB.',
      ),

      h2('Rangkuman'),
      ul(
        'PDB mengukur produksi yang dijual di pasar, bukan kesejahteraan.',
        'Kerja rumah tangga yang tidak dibayar dan waktu luang tidak masuk PDB.',
        'Kerusakan lingkungan tidak dikurangkan, sedangkan perbaikan setelah bencana justru menambah PDB.',
        'PDB per kapita tidak berubah ketika pembagian pendapatan berubah, sehingga perlu dibaca bersama ukuran ketimpangan.',
        'IPM melengkapi PDB dengan memasukkan kesehatan dan pendidikan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut Berita Resmi Statistik BPS tentang IPM tahun 2026, IPM Indonesia mencapai 76,59, naik 0,69 poin dibanding tahun sebelumnya yang 75,90. Umur harapan hidup saat lahir naik 0,21 tahun menjadi 74,68 tahun, harapan lama sekolah naik 0,04 tahun menjadi 13,34 tahun, rata-rata lama sekolah naik 0,09 tahun menjadi 9,16 tahun, dan pengeluaran riil per kapita per tahun yang disesuaikan naik Rp566 ribu menjadi Rp13,37 juta.',
      ),
      p(
        'Antarprovinsi, IPM tahun 2026 berkisar dari 55,25 di Papua Pegunungan sampai 85,88 di DKI Jakarta. BPS mengelompokkan 5 provinsi berstatus pembangunan manusia sangat tinggi, 30 tinggi, 2 sedang, dan 1 rendah. Pengeluaran riil per kapita yang disesuaikan, Rp13,37 juta setahun, juga jauh di bawah PDB per kapita Rp83,7 juta pada tahun 2025. Keduanya mengukur hal berbeda. PDB per kapita membagi seluruh nilai produksi, termasuk laba dan penyusutan, sedangkan pengeluaran riil per kapita hanya mencakup belanja penduduk yang disesuaikan dengan harga.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('PDB sering diperlakukan sebagai rapor kehidupan.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"PDB naik, berarti hidup semua orang membaik"',
            'Produksi yang bertambah terdengar seperti kemakmuran yang bertambah',
            'PDB tidak memasukkan waktu luang, lingkungan, dan pembagian pendapatan. Rasio Gini 0,368 pada Maret 2026 menunjukkan pembagiannya tidak merata',
          ],
          [
            '"Bencana pasti menurunkan PDB"',
            'Bencana merusak rumah dan usaha',
            'Produksi bisa terganggu, tetapi jasa perbaikan dan pembelian barang pengganti setelah bencana justru masuk PDB',
          ],
          [
            '"IPM menggantikan PDB"',
            'IPM terdengar lebih lengkap',
            'IPM melengkapi PDB. Pengeluaran riil per kapita yang disesuaikan, salah satu indikatornya, tetap berasal dari ukuran ekonomi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca keterbatasan PDB biasanya terjadi karena terlalu jauh ke salah satu arah.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap PDB tidak berguna karena punya keterbatasan',
            'Celahnya banyak',
            'PDB tetap ukuran terbaik untuk produksi dan siklus ekonomi. Yang keliru adalah memakainya sebagai satu-satunya ukuran kesejahteraan',
          ],
          [
            'Membandingkan pengeluaran riil per kapita IPM dengan PDB per kapita',
            'Keduanya rupiah per orang per tahun',
            'Rp13,37 juta dan Rp83,7 juta mengukur hal berbeda. Yang pertama belanja penduduk yang disesuaikan, yang kedua seluruh nilai produksi',
          ],
          [
            'Menghitung kerja rumah tangga sebagai bagian PDB',
            'Kerjanya nyata dan bernilai',
            'Selama tidak dijual di pasar, kerja itu tidak masuk PDB. Begitu diganti katering Rp1.500.000, barulah PDB naik',
          ],
        ],
      ),

      references(
        {
          label: '19.5 How Well GDP Measures the Well-Being of Society',
          href: 'https://openstax.org/books/principles-economics-3e/pages/19-5-how-well-gdp-measures-the-well-being-of-society',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang PDB dan kesejahteraan',
        },
        {
          label:
            'Indeks Pembangunan Manusia (IPM) Indonesia tahun 2026 mencapai 76,59, meningkat 0,69 poin dibandingkan tahun sebelumnya yang sebesar 75,90.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/171255/indeks-pembangunan-manusia--ipm--indonesia-tahun-2026-mencapai-76-59--meningkat-0-69-poin-dibandingkan-tahun-sebelumnya-yang-sebesar-75-90-.html',
          source: 'Badan Pusat Statistik',
          note: 'IPM 2026, indikator penyusunnya, dan capaian provinsi',
        },
        {
          label: 'Gini ratio Maret 2026 tercatat sebesar 0,368.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/08/05/167934/gini-ratio-maret-2026-tercatat-sebesar-0-368-.html',
          source: 'Badan Pusat Statistik',
          note: 'Rasio Gini pengeluaran penduduk Indonesia Maret 2026',
        },
      ),
    ],
  ),
];
