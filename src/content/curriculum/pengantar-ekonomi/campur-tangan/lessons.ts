import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Pengantar Ekonomi — Chapter 5, five lessons.
 *
 * Markets and government intervention: consumer and producer surplus as the yardstick, then a price
 * ceiling, a price floor, a per-unit tax, and a per-unit subsidy, each measured by who gains, who
 * loses, and the deadweight loss. Promises made earlier are kept here: the deadweight loss of the
 * 2 thousand rupiah levy from 4.5, and the government purchase price that protects farmers in the
 * harvest of 4.2. The kopi susu market of Chapter 3 (Qd = 1.120 - 40P, Qs = 40P - 320) runs through
 * every lesson.
 *
 * Since Chapter 4, OpenStax is cited only by section title as further reading, because its pages
 * forbid ingestion into large language models (plans/jalur-ekonomi/planning.md, K3 correction). The
 * explanations are written from general economics. Real figures come from Peraturan Badan Pangan
 * Nasional 7/2023, 5/2024, and 2/2026 (peraturan.go.id), Keputusan Kepala Badan Pangan Nasional
 * 14/2025 (jdih.badanpangan.go.id), Permenaker 16/2024, the Ministry of Energy's press release and
 * decree of 3 September 2022, the Nobel popular explanations for 2020 and 2021, and the World Bank's
 * 2019 tobacco note. Diagrams come from plans/jalur-ekonomi/alat/grafik.py (ADR-0012), and every
 * computed number is recomputed by plans/jalur-ekonomi/hitung/bab5.py.
 */
export const lessons: LessonDraft[] = [
  written(
    'surplus-konsumen-dan-produsen',
    'Surplus Konsumen dan Surplus Produsen',
    11,
    'Selisih antara harga yang rela dibayar dan harga yang benar-benar dibayar, cara menghitung surplus konsumen dan surplus produsen sebagai luas segitiga, kenapa keseimbangan pasar memberi surplus total terbesar, dan lelang sebagai cara menemukan kesediaan membayar.',
    [
      p(
        'Pagi itu Dimas berangkat terburu-buru dan belum sarapan. Kalau ditanya, ia rela membayar sampai Rp22.000 untuk segelas kopi susu pagi itu. Di kasir, harganya Rp18.000. Ia membayar, menerima kopinya, dan berjalan ke kampus dengan perasaan untung. Untung itu tidak tercatat di struk mana pun, tetapi nyata, yaitu Rp4.000 selisih antara yang rela ia bayar dan yang benar-benar ia bayar.',
      ),
      p(
        'Di sisi lain meja kasir, Bu Rina juga merasa untung. Untuk gelas terakhir pagi itu, ia sebenarnya sudah mau menjual pada Rp15.000, karena biaya susu, kopi, dan tenaga untuk satu gelas tambahan memang sekitar segitu. Ia menerima Rp18.000. Sub-bab ini memberi nama dan cara menghitung kedua rasa untung itu, lalu memakainya sebagai alat ukur untuk setiap campur tangan pemerintah di sisa bab ini.',
      ),
      callout(
        'info',
        'Masih pasar yang sama',
        'Bab ini tetap memakai pasar kopi susu dari Bab 3, permintaan `Qd = 1.120 - 40P` dan penawaran `Qs = 40P - 320`, dengan harga dalam ribu rupiah per gelas dan jumlah dalam gelas per hari. Semua campur tangan pemerintah pada kopi susu adalah rekaan. Angka HET beras, HPP gabah, upah minimum, dan harga BBM berasal dari peraturan dan siaran pers resmi.',
      ),

      terms(
        {
          term: 'kesediaan membayar (willingness to pay)',
          meaning:
            'Harga tertinggi yang rela dibayar seorang pembeli untuk satu barang. Contohnya Dimas rela membayar sampai Rp22.000 untuk kopi susu pagi itu. Kurva permintaan bisa dibaca sebagai deretan kesediaan membayar, dari pembeli yang paling ingin sampai yang paling tidak ingin.',
        },
        {
          term: 'surplus konsumen (consumer surplus)',
          meaning:
            'Selisih antara kesediaan membayar dan harga yang benar-benar dibayar, dijumlahkan untuk semua pembeli. Contohnya Dimas mendapat surplus Rp4.000, dan seluruh pembeli kopi susu di sekitar kampus mendapat Rp2.000.000 sehari.',
        },
        {
          term: 'surplus produsen (producer surplus)',
          meaning:
            'Selisih antara harga yang diterima penjual dan harga terendah yang masih mau mereka terima, dijumlahkan untuk semua penjual. Contohnya Bu Rina mau menjual gelas terakhirnya pada Rp15.000 tetapi menerima Rp18.000, dan seluruh penjual di kawasan itu mendapat Rp2.000.000 sehari.',
        },
        {
          term: 'surplus total (total surplus)',
          meaning:
            'Surplus konsumen ditambah surplus produsen, ditambah penerimaan pemerintah bila ada pajak. Ukuran seberapa besar manfaat bersih sebuah pasar bagi semua pihak. Contohnya Rp4.000.000 sehari di pasar kopi susu tanpa campur tangan.',
        },
        {
          term: 'efisien (efficient)',
          meaning:
            'Keadaan ketika surplus total tidak bisa diperbesar lagi. Contohnya penjualan 400 gelas di keseimbangan, karena menambah atau mengurangi gelas dari jumlah itu mengecilkan surplus total.',
        },
        {
          term: 'deadweight loss',
          meaning:
            'Surplus total yang hilang karena jumlah yang terjual menjauh dari jumlah keseimbangan, dan tidak menjadi milik siapa pun. Contohnya Rp40.000 sehari bila hanya 360 gelas kopi susu yang terjual.',
        },
      ),

      h2('1. Kesediaan membayar dan kurva permintaan'),
      p(
        'Bayangkan semua pembeli kopi susu di sekitar kampus berbaris, diurutkan dari yang paling rela membayar mahal sampai yang paling tidak. Orang pertama di barisan rela membayar hampir Rp28.000, orang ke-200 rela membayar Rp23.000, orang ke-400 rela membayar Rp18.000. Barisan itu, bila digambar, adalah kurva permintaan. Setiap titiknya menjawab pertanyaan berapa kesediaan membayar pembeli ke sekian.',
      ),
      p('Persamaan permintaan bisa dibalik agar terbaca seperti itu.'),
      code(
        'text',
        `
        Qd = 1.120 - 40P
        40P = 1.120 - Qd
        P = 28 - Qd / 40

        pembeli ke-200   P = 28 - 200 / 40 = 23 ribu
        pembeli ke-400   P = 28 - 400 / 40 = 18 ribu
        `,
        { caption: 'Persamaan permintaan dibaca sebagai kesediaan membayar. Angkanya ilustrasi.' },
      ),
      p(
        'Pada harga pasar Rp18.000, setiap pembeli sebelum orang ke-400 membayar kurang dari kesediaannya. Pembeli ke-200 rela membayar Rp23.000 tetapi hanya membayar Rp18.000, jadi ia mendapat surplus Rp5.000. Pembeli ke-400 mendapat surplus hampir nol. Pembeli sesudah orang ke-400 tidak membeli, karena kesediaannya di bawah Rp18.000.',
      ),

      h2('2. Surplus konsumen sebagai luas segitiga'),
      p(
        'Jumlah surplus semua pembeli adalah luas daerah di bawah kurva permintaan dan di atas garis harga, dari gelas pertama sampai gelas ke-400. Karena kurvanya lurus, daerah itu berbentuk segitiga. Alasnya 400 gelas, tingginya selisih antara harga saat tidak ada yang membeli, yaitu Rp28.000, dan harga pasar Rp18.000.',
      ),
      code(
        'text',
        `
        surplus konsumen = 1/2 × alas × tinggi
                         = 1/2 × 400 gelas × (28 - 18) ribu
                         = 2.000 ribu rupiah per hari
        `,
        { caption: 'Surplus konsumen pasar kopi susu. Angkanya ilustrasi.' },
      ),
      p(
        'Surplus konsumen pasar kopi susu adalah Rp2.000.000 sehari. Angka itu bukan uang yang berpindah tangan. Ia adalah manfaat yang dirasakan pembeli melebihi uang yang mereka keluarkan.',
      ),

      h2('3. Surplus produsen'),
      p(
        'Kurva penawaran bisa dibaca dengan cara yang sama. Setiap titiknya menunjukkan harga terendah yang masih mau diterima penjual untuk gelas ke sekian, karena di bawah harga itu menambah satu gelas lagi tidak menutup biayanya. Dari `Qs = 40P - 320` didapat `P = 8 + Qs / 40`. Gelas pertama sudah mau dijual pada sekitar Rp8.000, gelas ke-400 baru mau dijual pada Rp18.000.',
      ),
      code(
        'text',
        `
        surplus produsen = 1/2 × 400 gelas × (18 - 8) ribu
                         = 2.000 ribu rupiah per hari

        surplus total    = 2.000 + 2.000 = 4.000 ribu rupiah per hari
        `,
        { caption: 'Surplus produsen dan surplus total pasar kopi susu. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/surplus-kopi-susu.png',
        'Garis permintaan biru menurun dari 28 ribu dan garis penawaran oranye menanjak dari 8 ribu, bertemu di titik E, 18 ribu dan 400 gelas. Segitiga di atas harga 18 ribu dan di bawah permintaan diberi warna biru tipis dan berlabel surplus konsumen Rp2.000.000. Segitiga di bawah harga 18 ribu dan di atas penawaran diberi warna oranye tipis dan berlabel surplus produsen Rp2.000.000.',
        640,
        440,
        'Surplus konsumen dan surplus produsen di keseimbangan. Diagram digambar dengan matplotlib dari persamaan Bab 3.',
      ),
      p(
        'Kedua surplus sama besar hanya karena angka ilustrasi ini memakai dua garis yang sama curam. Di pasar lain keduanya bisa sangat berbeda.',
      ),

      h2('4. Kenapa keseimbangan memberi surplus terbesar'),
      p(
        'Surplus total adalah ukuran manfaat bersih sebuah pasar. Pertanyaannya, apakah ada jumlah lain yang memberi surplus total lebih besar daripada 400 gelas? Coba dua kemungkinan, lebih sedikit dan lebih banyak.',
      ),
      code(
        'text',
        `
        360 gelas   kesediaan membayar      28 - 360 / 40 = 19 ribu
                    harga terendah penjual  8 + 360 / 40  = 17 ribu
                    surplus hilang = 1/2 × 40 × (19 - 17) = 40 ribu rupiah

        440 gelas   kesediaan membayar      28 - 440 / 40 = 17 ribu
                    harga terendah penjual  8 + 440 / 40  = 19 ribu
                    surplus hilang = 1/2 × 40 × (19 - 17) = 40 ribu rupiah
        `,
        {
          caption:
            'Surplus total yang hilang bila jumlah menjauh dari keseimbangan. Angkanya ilustrasi.',
        },
      ),
      p(
        'Kalau hanya 360 gelas yang terjual, gelas ke-361 sampai ke-400 tidak terjadi, padahal pembelinya rela membayar lebih dari harga terendah penjualnya. Manfaat yang hilang berbentuk segitiga kecil senilai Rp40.000. Kalau 440 gelas yang terjual, 40 gelas tambahan jatuh kepada pembeli yang kesediaannya di bawah biaya penjual. Gelas ke-440 hanya bernilai Rp17.000 bagi pembelinya tetapi butuh biaya Rp19.000, dan setiap gelas seperti itu mengurangi surplus total.',
      ),
      p(
        'Jadi terlalu sedikit dan terlalu banyak sama-sama merugikan. Surplus total paling besar tepat di keseimbangan, dan keadaan itu disebut efisien. Surplus yang hilang karena jumlah menjauh dari keseimbangan disebut deadweight loss. Ia tidak berpindah ke pembeli, ke penjual, atau ke pemerintah. Ia hilang. Sisa bab ini memakai ukuran ini untuk menilai harga maksimum, harga minimum, pajak, dan subsidi.',
      ),
      callout(
        'warning',
        'Efisien belum tentu adil',
        'Efisiensi hanya berbicara tentang besar surplus total, bukan tentang siapa yang mendapatkannya. Pasar yang efisien bisa tetap membagi manfaat dengan timpang. Apakah sebuah pembagian adil adalah pertanyaan normatif seperti di sub-bab 1.6. Ekonomi bisa menunjukkan berapa ongkos efisiensi dari setiap pilihan, tetapi tidak bisa memutuskan pilihan mana yang adil.',
      ),

      h2('Coba sendiri'),
      p(
        'Pada harga pasar Rp18.000, berapa surplus konsumen pembeli ke-100? Lalu hitung surplus konsumen seluruh pasar seandainya harga kopi susu Rp20.000 dan pembeli membeli 320 gelas. Berapa yang hilang dari pembeli, dan dari mana asalnya?',
      ),
      code(
        'text',
        `
        pembeli ke-100   kesediaan 28 - 100 / 40 = 25,5 ribu
                         surplus   25,5 - 18     = 7,5 ribu

        harga 20 ribu, 320 gelas
        surplus konsumen = 1/2 × 320 × (28 - 20) = 1.280 ribu rupiah
        hilang           = 2.000 - 1.280         = 720 ribu rupiah
          membayar lebih untuk 320 gelas   320 × 2        = 640 ribu
          80 gelas tidak jadi dibeli       1/2 × 80 × 2   = 80 ribu
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Pembeli ke-100 mendapat surplus Rp7.500. Pada harga Rp20.000, surplus konsumen turun dari Rp2.000.000 ke Rp1.280.000. Pembeli kehilangan Rp720.000, yaitu Rp640.000 karena membayar lebih mahal untuk 320 gelas yang tetap dibeli dan Rp80.000 karena 80 gelas tidak jadi dibeli. Sub-bab 5.3 memperlihatkan siapa yang mendapat sebagian kehilangan itu.',
      ),

      h2('Rangkuman'),
      ul(
        'Kurva permintaan adalah deretan kesediaan membayar, dan kurva penawaran adalah deretan harga terendah yang mau diterima penjual.',
        'Surplus konsumen adalah selisih kesediaan membayar dan harga, dihitung sebagai segitiga di bawah permintaan dan di atas harga.',
        'Surplus produsen adalah selisih harga dan harga terendah yang mau diterima penjual, dihitung sebagai segitiga di atas penawaran dan di bawah harga.',
        'Di pasar kopi susu, surplus konsumen dan surplus produsen masing-masing Rp2.000.000 sehari, surplus totalnya Rp4.000.000.',
        'Keseimbangan memberi surplus total terbesar. Jumlah yang lebih sedikit atau lebih banyak menimbulkan deadweight loss.',
        'Efisien tidak sama dengan adil. Pembagian surplus adalah pertanyaan normatif.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Kurva permintaan tampak seperti alat di papan tulis, tetapi kesediaan membayar bisa diamati, salah satunya lewat lelang. Hadiah Nobel Ekonomi 2020 diberikan kepada Paul Milgrom dan Robert Wilson untuk penyempurnaan teori lelang dan penemuan format lelang baru. Penjelasan populer Nobel mencatat bahwa lelang menentukan banyak hal sehari-hari, misalnya frekuensi radio yang dipakai operator telepon seluler, dan menyebut bahwa semua negara kini meminjam dengan menjual obligasi pemerintah lewat lelang.',
      ),
      p(
        'Untuk barang yang nilainya pribadi, contoh penjelasan Nobel adalah lelang amal untuk makan malam bersama tokoh terkenal. Berapa yang rela kamu bayar bersifat subjektif, dan nasihatnya jelas, jangan menawar lebih dari nilai makan malam itu bagimu. Dengan kata lain, jangan menawar di atas kesediaan membayarmu sendiri. Pemenang yang membayar di bawah kesediaannya mendapat surplus konsumen, persis seperti Dimas di kasir.',
      ),
      p(
        "Penjelasan yang sama memberi peringatan untuk barang yang nilainya sama bagi semua penawar, misalnya berlian mentah yang akan dipotong dan dijual lagi. Setiap pedagang hanya menaksir nilainya, dan pemenang lelang cenderung pedagang yang taksirannya paling optimistis. Pemenang seperti itu bisa merugi. Gejala ini disebut winner's curse, kutukan pemenang. Di sini kesediaan membayar yang terungkap ternyata lebih tinggi daripada nilai barang yang sebenarnya.",
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kata surplus dan efisien punya arti sehari-hari yang berbeda dari arti teknisnya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Surplus konsumen adalah uang yang disimpan pembeli"',
            'Kata surplus terdengar seperti sisa uang',
            'Surplus konsumen adalah manfaat di atas harga yang dibayar, bukan uang tunai. Ia tidak tercatat di rekening mana pun',
          ],
          [
            '"Semakin banyak yang terjual, semakin baik"',
            'Penjualan besar terdengar seperti kemakmuran',
            'Menjual 440 gelas mengurangi surplus total Rp40.000 dibanding 400 gelas, karena gelas tambahan bernilai lebih kecil daripada biayanya',
          ],
          [
            '"Pasar yang efisien pasti adil"',
            'Kata efisien terdengar baik dalam segala hal',
            'Efisiensi hanya soal besar surplus total, bukan soal pembagiannya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung surplus biasanya terjadi pada rumus segitiga dan pada satuan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Lupa mengalikan setengah',
            'Rumus luas persegi panjang lebih sering dipakai',
            'Daerah surplus berbentuk segitiga. Tanpa setengah, hasilnya Rp4.000.000, dua kali yang benar',
          ],
          [
            'Memakai harga yang salah sebagai puncak segitiga',
            'Puncak permintaan tidak muncul di tabel harga',
            'Tinggi segitiga surplus konsumen dihitung dari harga saat jumlah yang diminta nol, yaitu Rp28.000',
          ],
          [
            'Mencampur ribu rupiah dengan rupiah',
            'Persamaan memakai ribu rupiah',
            'Hasil 2.000 dari rumus adalah 2.000 ribu rupiah, yaitu Rp2.000.000',
          ],
          [
            'Menyamakan surplus produsen dengan pendapatan penjual',
            'Keduanya terasa seperti keuntungan penjual',
            'Pendapatan Rp7.200.000 masih memuat biaya. Surplus produsen hanya bagian di atas harga terendah yang mau diterima',
          ],
        ],
      ),

      references(
        {
          label: '3.4 Price Ceilings and Price Floors',
          href: 'https://openstax.org/books/principles-economics-3e/pages/3-4-price-ceilings-and-price-floors',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang harga maksimum, harga minimum, dan surplus',
        },
        {
          label: 'The Prize in Economic Sciences 2020, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2020/popular-information/',
          source: 'NobelPrize.org',
          note: "Lelang dalam kehidupan sehari-hari, nilai pribadi, dan winner's curse",
        },
      ),
    ],
  ),

  written(
    'harga-maksimum',
    'Harga Maksimum dan HET Beras',
    11,
    'Batas harga tertinggi yang ditetapkan pemerintah, kenapa batas di bawah keseimbangan menimbulkan kekurangan dan deadweight loss, siapa yang untung dan siapa yang rugi, dan cara Indonesia menjaga harga eceran tertinggi beras lewat operasi pasar.',
    [
      p(
        'Bayangkan pemerintah kota menganggap kopi susu sudah terlalu mahal bagi mahasiswa, lalu menetapkan bahwa tidak boleh ada kedai yang menjual di atas Rp16.000 per gelas. Niatnya baik, mahasiswa membayar lebih murah. Hari pertama aturan berlaku, antrean di Kopi Pagi cabang Bogor jauh lebih panjang dari biasanya, dan sebelum pukul sepuluh pagi susu sudah habis. Dimas terpaksa menolak puluhan pembeli.',
      ),
      p(
        'Kejadian rekaan itu meringkas apa yang terjadi saat harga ditahan di bawah keseimbangan. Sub-bab 3.5 sudah memperlihatkan bahwa harga di bawah keseimbangan menimbulkan kekurangan. Bedanya, di sub-bab itu harga bisa naik sampai kekurangannya hilang. Di sini kenaikan itu dilarang.',
      ),

      terms(
        {
          term: 'harga maksimum (price ceiling)',
          meaning:
            'Batas harga tertinggi yang boleh dikenakan penjual, ditetapkan pemerintah. Contohnya larangan menjual kopi susu di atas Rp16.000 dalam ilustrasi ini.',
        },
        {
          term: 'harga eceran tertinggi (HET)',
          meaning:
            'Harga maksimum untuk beras di Indonesia. Peraturan Badan Pangan Nasional Nomor 7 Tahun 2023 mendefinisikan HET beras sebagai harga tertinggi penjualan beras di tingkat konsumen. Contohnya HET beras medium di Jawa, Lampung, dan Sumatera Selatan Rp12.500 per kg dalam tabel Peraturan Badan Pangan Nasional Nomor 5 Tahun 2024.',
        },
        {
          term: 'mengikat (binding)',
          meaning:
            'Sifat batas harga yang benar-benar mengubah hasil pasar. Harga maksimum mengikat bila letaknya di bawah harga keseimbangan. Contohnya batas Rp16.000 mengikat untuk kopi susu yang keseimbangannya Rp18.000, sedangkan batas Rp20.000 tidak.',
        },
        {
          term: 'penjatahan (rationing)',
          meaning:
            'Cara membagi barang yang tidak cukup untuk semua yang mau membeli pada harga itu. Contohnya antrean, siapa datang duluan, atau batas dua gelas per orang.',
        },
        {
          term: 'pasar gelap (black market)',
          meaning:
            'Jual beli di atas harga maksimum yang dilakukan diam-diam. Contohnya pembeli yang kehabisan menitip kepada teman yang sudah antre lalu membayar lebih dari Rp16.000.',
        },
        {
          term: 'operasi pasar',
          meaning:
            'Penjualan barang dari cadangan pemerintah langsung ke pasar. Menurut Peraturan Badan Pangan Nasional Nomor 2 Tahun 2026, beras cadangan pemerintah disalurkan lewat Operasi Pasar Umum sepanjang tahun dengan harga yang mengacu pada HET.',
        },
      ),

      h2('1. Batas yang mengikat dan yang tidak'),
      p(
        'Harga maksimum hanya berpengaruh bila letaknya di bawah harga keseimbangan. Batas Rp20.000 untuk kopi susu yang keseimbangannya Rp18.000 tidak mengubah apa pun, karena harga pasar sudah di bawah batas itu. Batas seperti itu tidak mengikat. Batas Rp16.000 mengikat, karena pasar ingin menuju Rp18.000 tetapi dihalangi.',
      ),

      h2('2. Kekurangan pada harga Rp16.000'),
      code(
        'text',
        `
        P = 16   Qd = 1.120 - 40 × 16 = 480 gelas
                 Qs = 40 × 16 - 320   = 320 gelas
        kekurangan = 480 - 320 = 160 gelas per hari
        `,
        {
          caption:
            'Jumlah yang diminta dan ditawarkan pada harga maksimum Rp16.000. Angkanya ilustrasi.',
        },
      ),
      p(
        'Jumlah yang benar-benar terjual ditentukan oleh sisi yang lebih kecil. Pembeli mau 480 gelas, tetapi penjual hanya mau membuat 320 gelas pada Rp16.000. Jadi hanya 320 gelas yang terjual, 80 gelas lebih sedikit daripada keseimbangan, dan 160 gelas permintaan tidak terlayani setiap hari.',
      ),
      image(
        '/images/ekonomi/harga-maksimum.png',
        'Garis permintaan biru dan garis penawaran oranye bersilangan di 18 ribu dan 400 gelas. Garis putus-putus hitam mendatar di 16 ribu berlabel harga maksimum. Pada garis itu ditandai dua titik, ditawarkan 320 gelas dan diminta 480 gelas, dengan panah di bawahnya berlabel kekurangan 160 gelas. Segitiga kecil berarsir antara 320 dan 400 gelas, di antara kedua kurva, berlabel deadweight loss.',
        640,
        440,
        'Harga maksimum yang mengikat. Diagram digambar dengan matplotlib dari persamaan Bab 3.',
      ),

      h2('3. Siapa untung, siapa rugi'),
      p('Alat surplus dari sub-bab 5.1 menunjukkan siapa yang menanggung batas harga ini.'),
      code(
        'text',
        `
                           tanpa batas    dengan batas Rp16.000
        jumlah terjual     400 gelas      320 gelas
        surplus konsumen   2.000 ribu     2.560 ribu
        surplus produsen   2.000 ribu     1.280 ribu
        surplus total      4.000 ribu     3.840 ribu
        deadweight loss    0              160 ribu
        `,
        { caption: 'Surplus sebelum dan sesudah harga maksimum. Angkanya ilustrasi.' },
      ),
      p(
        'Pembeli yang kebagian membayar Rp2.000 lebih murah untuk 320 gelas, jadi Rp640.000 berpindah dari penjual ke pembeli. Tetapi 80 gelas tidak lagi terjual, dan surplus dari gelas-gelas itu hilang, Rp80.000 dari sisi pembeli dan Rp80.000 dari sisi penjual.',
      ),
      code(
        'text',
        `
        surplus konsumen   +640 dari harga yang lebih murah
                            -80 dari gelas yang tidak terjual
                           = +560, dari 2.000 ke 2.560 ribu

        surplus produsen   -640 karena harga lebih murah
                            -80 dari gelas yang tidak terjual
                           = -720, dari 2.000 ke 1.280 ribu

        deadweight loss    80 + 80 = 160 ribu rupiah per hari
        `,
        { caption: 'Asal perubahan surplus. Angkanya ilustrasi.' },
      ),
      p(
        'Hitungan ini memakai anggapan yang sangat baik bagi pembeli, yaitu 320 gelas jatuh ke pembeli yang paling rela membayar. Kenyataannya gelas dibagi lewat antrean. Mahasiswa yang datang paling pagi mendapat kopi walaupun kesediaannya rendah, sementara yang sangat ingin tetapi ada kuliah pagi tidak kebagian. Waktu antre juga biaya. Karena itu surplus konsumen yang sesungguhnya bisa jauh lebih kecil daripada 2.560 ribu.',
      ),

      h2('4. Ke mana kekurangan itu pergi'),
      p(
        'Kekurangan 160 gelas tidak lenyap, ia mencari jalan keluar. Kedai bisa membatasi dua gelas per orang, yang berarti penjatahan. Pembeli yang kehabisan bisa menitip kepada teman yang sudah antre dan membayar lebih, yang berarti pasar gelap kecil-kecilan. Kedai bisa juga diam-diam mengecilkan gelas atau mengencerkan susu, karena harga tidak boleh naik tetapi mutunya boleh turun. Setiap jalan keluar itu adalah cara pasar mengembalikan harga yang sebenarnya, hanya dalam bentuk yang tidak tertulis di menu.',
      ),

      h2('5. Bila gelas dibagi lewat antrean'),
      p(
        'Antrean punya akibat yang bisa dihitung. Pada harga Rp16.000 ada permintaan 480 gelas untuk 320 gelas yang tersedia. Antrean memanjang sampai cukup banyak orang menyerah, dan orang menyerah bila harga ditambah biaya menunggu melebihi kesediaan membayarnya. Jumlah yang diminta baru turun ke 320 gelas bila harga total yang dirasakan, yaitu uang ditambah waktu, mencapai kesediaan membayar pembeli ke-320.',
      ),
      code(
        'text',
        `
        kesediaan membayar pembeli ke-320   28 - 320 / 40 = 20 ribu
        harga di menu                       16 ribu
        biaya menunggu per gelas            20 - 16       = 4 ribu
        biaya menunggu seluruh pembeli      4 × 320       = 1.280 ribu rupiah per hari

        surplus konsumen setelah antre      1/2 × 320 × (28 - 20) = 1.280 ribu
        surplus total                       1.280 + 1.280         = 2.560 ribu
        `,
        { caption: 'Harga maksimum bila gelas dibagi lewat antrean. Angkanya ilustrasi.' },
      ),
      p(
        'Hasilnya mengejutkan. Bila antrean yang membagi gelas, pembeli tidak lagi untung. Surplus konsumen turun dari Rp2.000.000 ke Rp1.280.000, lebih rendah daripada tanpa batas harga sama sekali. Rp640.000 yang direbut dari penjual habis dibakar sebagai waktu tunggu, ditambah Rp640.000 lagi dari pembeli sendiri. Waktu itu tidak menjadi milik siapa pun, sehingga surplus total jatuh ke Rp2.560.000, jauh di bawah Rp3.840.000 pada hitungan bagian 3.',
      ),
      p(
        'Hitungan ini menyederhanakan, karena biaya waktu setiap orang berbeda. Mahasiswa yang waktunya murah lebih sabar antre daripada pegawai yang dikejar jam kantor. Tetapi arahnya jelas. Semakin banyak keuntungan pembeli yang habis untuk menunggu, semakin kecil manfaat harga maksimum bagi pembeli yang ingin dilindunginya.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan batasnya Rp17.000, bukan Rp16.000. Hitung kekurangan, jumlah yang terjual, dan deadweight loss-nya. Apakah batas yang lebih dekat ke keseimbangan menimbulkan kerugian lebih kecil?',
      ),
      code(
        'text',
        `
        P = 17   Qd = 1.120 - 40 × 17 = 440 gelas
                 Qs = 40 × 17 - 320   = 360 gelas
        kekurangan = 440 - 360 = 80 gelas

        pada 360 gelas   kesediaan membayar 28 - 360 / 40 = 19 ribu
        deadweight loss = 1/2 × (400 - 360) × (19 - 17) = 40 ribu rupiah
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Kekurangannya 80 gelas, separuh dari kekurangan pada Rp16.000, dan deadweight loss-nya Rp40.000, seperempat dari Rp160.000. Semakin jauh batas dari keseimbangan, semakin cepat kerugiannya membesar, karena alas dan tinggi segitiganya sama-sama membesar.',
      ),

      h2('Rangkuman'),
      ul(
        'Harga maksimum hanya mengikat bila letaknya di bawah harga keseimbangan.',
        'Harga maksimum yang mengikat menimbulkan kekurangan, dan yang terjual adalah jumlah yang ditawarkan.',
        'Pembeli yang kebagian untung, penjual rugi, dan transaksi yang hilang menimbulkan deadweight loss.',
        'Kekurangan dibagi lewat antrean, penjatahan, pasar gelap, atau mutu yang turun.',
        'Di Indonesia, HET beras ditetapkan per wilayah dan dijaga dengan menyalurkan beras cadangan pemerintah lewat operasi pasar.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Beras adalah contoh harga maksimum yang paling dekat bagi pembaca Indonesia. Peraturan Badan Pangan Nasional Nomor 7 Tahun 2023 mendefinisikan HET beras sebagai harga tertinggi penjualan beras di tingkat konsumen. Peraturan Badan Pangan Nasional Nomor 5 Tahun 2024, yang ditetapkan pada 3 Juni 2024, mengubah tabelnya menjadi seperti ini.',
      ),
      table(
        ['Wilayah', 'HET beras medium per kg', 'HET beras premium per kg'],
        [
          ['Jawa, Lampung, dan Sumatera Selatan', 'Rp12.500', 'Rp14.900'],
          [
            'Aceh, Sumatera Utara, Sumatera Barat, Bengkulu, Riau, Kepulauan Riau, Jambi, dan Kepulauan Bangka Belitung',
            'Rp13.100',
            'Rp15.400',
          ],
          ['Bali dan Nusa Tenggara Barat', 'Rp12.500', 'Rp14.900'],
          ['Nusa Tenggara Timur', 'Rp13.100', 'Rp15.400'],
          ['Sulawesi', 'Rp12.500', 'Rp14.900'],
          ['Kalimantan', 'Rp13.100', 'Rp15.400'],
          ['Maluku', 'Rp13.500', 'Rp15.800'],
          ['Papua', 'Rp13.500', 'Rp15.800'],
        ],
        'Lampiran Peraturan Badan Pangan Nasional Nomor 5 Tahun 2024. Peraturan yang sama menyebut perubahan HET sesudahnya ditetapkan dengan Keputusan Kepala Badan Pangan Nasional.',
      ),
      p(
        'Peraturan itu juga menyebut HET dapat dievaluasi sewaktu-waktu, dan bila berubah, perubahannya ditetapkan dengan Keputusan Kepala Badan Pangan Nasional. Karena itu tabel di atas adalah keadaan pada Juni 2024, bukan harga yang pasti berlaku hari ini. Berita tentang perubahan HET sesudahnya tidak dikutip di sini, karena salinan resmi keputusannya tidak ditemukan saat bab ini ditulis.',
      ),
      p(
        'Yang menarik dari sudut pandang sub-bab ini adalah cara HET dijaga. Bagian 2 memperlihatkan bahwa harga maksimum yang mengikat menimbulkan kekurangan bila pasokannya dibiarkan. Peraturan Badan Pangan Nasional Nomor 2 Tahun 2026 tentang cadangan beras pemerintah mengatur bahwa beras cadangan disalurkan lewat Operasi Pasar Umum sepanjang tahun, harganya mengacu pada HET, dan bila penyalurannya melebihi HET, pemerintah pusat dapat memberikan kompensasi atas selisih harganya.',
      ),
      p(
        'Dalam bahasa diagram, pemerintah tidak hanya menggambar garis batas. Ia juga menambah pasokan pada harga batas itu, sehingga penawaran bergeser ke kanan dan kekurangan mengecil. Di pasar kopi susu, batas Rp16.000 tidak akan menimbulkan kekurangan bila pemerintah ikut menjual 160 gelas tambahan sehari pada harga itu. Biaya untuk menutup selisihnya ditanggung anggaran negara, dan itulah ongkos menjaga harga maksimum tanpa antrean.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Harga maksimum sering dibicarakan seolah cukup ditulis di peraturan.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Dengan HET, beras pasti murah dan selalu tersedia"',
            'Batas harga terdengar seperti jaminan',
            'Batas yang mengikat tanpa pasokan tambahan menimbulkan kekurangan. HET dijaga dengan menyalurkan beras cadangan lewat operasi pasar',
          ],
          [
            '"Harga maksimum melindungi semua pembeli"',
            'Harga lebih murah terdengar menguntungkan pembeli',
            'Pembeli yang kebagian untung, tetapi 160 gelas permintaan tidak terlayani dan sebagian keuntungan habis untuk antre',
          ],
          [
            '"Kekurangan berarti barangnya langka"',
            'Rak kosong terlihat seperti barang habis',
            'Kekurangan di sini akibat harga yang ditahan, bukan karena barangnya lenyap, seperti perbedaan kekurangan dan kelangkaan di sub-bab 3.5',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung harga maksimum biasanya terjadi pada jumlah yang dipakai.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap jumlah terjual sama dengan jumlah yang diminta',
            'Pembeli memang mau 480 gelas',
            'Yang terjual adalah sisi yang lebih kecil, yaitu 320 gelas yang ditawarkan',
          ],
          [
            'Menghitung kekurangan untuk batas di atas keseimbangan',
            'Setiap batas terasa membatasi',
            'Batas di atas keseimbangan tidak mengikat dan tidak menimbulkan kekurangan',
          ],
          [
            'Memakai harga batas sebagai tinggi segitiga deadweight loss',
            'Harga batas adalah angka yang paling terlihat',
            'Tinggi segitiganya selisih kesediaan membayar dan harga terendah penjual pada 320 gelas, yaitu 20 dikurangi 16',
          ],
          [
            'Membandingkan harga beras di penggilingan dengan HET',
            'Keduanya harga beras per kg',
            'HET berlaku di tingkat konsumen. Harga di penggilingan yang dilaporkan BPS berada di tingkat rantai yang berbeda',
          ],
        ],
      ),

      references(
        {
          label: '3.4 Price Ceilings and Price Floors',
          href: 'https://openstax.org/books/principles-economics-3e/pages/3-4-price-ceilings-and-price-floors',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang harga maksimum dan harga minimum',
        },
        {
          label: 'Peraturan Badan Pangan Nasional Republik Indonesia Nomor 7 Tahun 2023',
          href: 'https://peraturan.go.id/files/peraturan-bapanas-no-7-tahun-2023.pdf',
          source: 'peraturan.go.id',
          note: 'Pasal 1 tentang definisi HET beras',
        },
        {
          label: 'Peraturan Badan Pangan Nasional Republik Indonesia Nomor 5 Tahun 2024',
          href: 'https://peraturan.go.id/files/peraturan-bapanas-no-5-tahun-2024.pdf',
          source: 'peraturan.go.id',
          note: 'Pasal 2 dan lampiran tabel HET beras per wilayah',
        },
        {
          label: 'Peraturan Badan Pangan Nasional Republik Indonesia Nomor 2 Tahun 2026',
          href: 'https://peraturan.go.id/files/peraturan-bapanas-no-2-tahun-2026.pdf',
          source: 'peraturan.go.id',
          note: 'Pasal 25 tentang Operasi Pasar Umum yang mengacu pada HET',
        },
      ),
    ],
  ),

  written(
    'harga-minimum',
    'Harga Minimum, HPP Gabah, dan Upah Minimum',
    12,
    'Batas harga terendah yang ditetapkan pemerintah, kenapa batas di atas keseimbangan menimbulkan kelebihan, harga dasar beras yang dijaga lewat pembelian pemerintah sebagai jawaban atas teka-teki panen raya, dan bukti tentang upah minimum dari penelitian yang diganjar Nobel 2021.',
    [
      p(
        'Kembali ke panen raya di sub-bab 4.2. Dengan pembeli beras yang kurang peka, panen yang melimpah menjatuhkan harga ke Rp12.400 per kg, dan pendapatan petani di kabupaten itu turun Rp1.104 juta, padahal mereka memanen lebih banyak. Para petani meminta pemerintah turun tangan. Salah satu jawaban yang tersedia adalah kebalikan dari sub-bab 5.2, yaitu batas harga terendah.',
      ),
      p(
        'Sub-bab ini membahas harga minimum dalam tiga bentuk. Pertama larangan menjual di bawah harga tertentu, dengan kopi susu sebagai ilustrasi. Kedua harga dasar yang dijaga pemerintah dengan membeli, seperti harga pembelian gabah. Ketiga harga minimum di pasar tenaga kerja, yaitu upah minimum.',
      ),

      terms(
        {
          term: 'harga minimum (price floor)',
          meaning:
            'Batas harga terendah yang ditetapkan pemerintah. Ia hanya mengikat bila letaknya di atas harga keseimbangan. Contohnya larangan menjual kopi susu di bawah Rp20.000 dalam ilustrasi ini.',
        },
        {
          term: 'kelebihan penawaran (excess supply)',
          meaning:
            'Jumlah yang ditawarkan melebihi jumlah yang diminta pada harga tertentu. Di sub-bab 3.5 keadaan ini disebut surplus, yang berbeda dari surplus konsumen dan surplus produsen di sub-bab 5.1. Contohnya 160 gelas kopi susu yang tidak laku pada harga Rp20.000.',
        },
        {
          term: 'harga pembelian pemerintah (HPP)',
          meaning:
            'Menurut Peraturan Badan Pangan Nasional Nomor 2 Tahun 2026, harga pembelian gabah, beras, atau keduanya oleh pemerintah pusat di tingkat produsen untuk dijadikan cadangan beras pemerintah. Contohnya HPP gabah kering panen di tingkat petani Rp6.500 per kg menurut Keputusan Kepala Badan Pangan Nasional Nomor 14 Tahun 2025.',
        },
        {
          term: 'cadangan beras pemerintah (CBP)',
          meaning:
            'Persediaan beras milik pemerintah yang dibeli dan disalurkan untuk menjaga ketersediaan dan harga. Peraturan yang sama menyebut penyelenggaraannya antarwaktu dan antarwilayah. Contohnya beras yang dibeli saat panen raya lalu dijual lewat operasi pasar di sub-bab 5.2.',
        },
        {
          term: 'upah minimum (minimum wage)',
          meaning:
            'Harga minimum di pasar tenaga kerja. Permenaker Nomor 16 Tahun 2024 mendefinisikannya sebagai upah bulanan terendah di perusahaan yang ditetapkan oleh gubernur. Contohnya upah minimum provinsi 2025 yang naik 6,5 persen dari 2024 menurut peraturan yang sama.',
        },
        {
          term: 'eksperimen alami (natural experiment)',
          meaning:
            'Keadaan nyata yang menyerupai percobaan terkontrol, misalnya perubahan aturan di satu wilayah tetapi tidak di wilayah tetangganya. Contohnya kenaikan upah minimum di New Jersey yang dibandingkan dengan Pennsylvania timur, menurut penjelasan Nobel 2021.',
        },
      ),

      h2('1. Batas yang mengikat menimbulkan kelebihan'),
      p(
        'Misalkan pemerintah kota melarang kedai menjual kopi susu di bawah Rp20.000, dengan alasan melindungi usaha kecil. Karena keseimbangannya Rp18.000, batas ini mengikat.',
      ),
      code(
        'text',
        `
        P = 20   Qd = 1.120 - 40 × 20 = 320 gelas
                 Qs = 40 × 20 - 320   = 480 gelas
        kelebihan penawaran = 480 - 320 = 160 gelas per hari
        `,
        {
          caption:
            'Jumlah yang diminta dan ditawarkan pada harga minimum Rp20.000. Angkanya ilustrasi.',
        },
      ),
      p(
        'Kini sisi yang lebih kecil adalah pembeli. Penjual mau membuat 480 gelas, tetapi pembeli hanya mau 320 gelas pada Rp20.000. Yang terjual 320 gelas, dan 160 gelas lainnya tidak laku atau tidak jadi dibuat.',
      ),
      code(
        'text',
        `
                           tanpa batas    dengan batas Rp20.000
        jumlah terjual     400 gelas      320 gelas
        surplus konsumen   2.000 ribu     1.280 ribu
        surplus produsen   2.000 ribu     2.560 ribu
        surplus total      4.000 ribu     3.840 ribu
        deadweight loss    0              160 ribu
        `,
        { caption: 'Surplus sebelum dan sesudah harga minimum. Angkanya ilustrasi.' },
      ),
      p(
        'Hasilnya cermin dari harga maksimum. Kali ini Rp640.000 berpindah dari pembeli ke penjual, dan transaksi 80 gelas yang hilang menimbulkan deadweight loss Rp160.000. Angka surplus produsen di atas memakai anggapan yang sangat baik bagi penjual, yaitu 320 gelas dibuat oleh penjual yang biayanya paling rendah. Bila kedai yang berbiaya tinggi ikut berebut pembeli, atau gelas yang tidak laku sudah terlanjur dibuat, surplus produsen sesungguhnya lebih kecil.',
      ),

      h2('2. Harga dasar yang dijaga dengan membeli'),
      p(
        'Larangan menjual di bawah harga tertentu sulit diterapkan pada jutaan petani. Cara yang lebih umum untuk hasil pertanian adalah pemerintah sendiri membeli pada harga dasar, sehingga petani punya pembeli pada harga itu. Pakai lagi pasar beras dari sub-bab 4.2 saat panen raya, dengan permintaan kurang peka `Qd = 1.350 - 25P` dan penawaran `Qs = 100P - 200`. Tanpa campur tangan, harganya jatuh ke Rp12.400. Pemerintah lalu menyatakan siap membeli berapa pun pada Rp14.000 per kg.',
      ),
      code(
        'text',
        `
        P = 14   Qd = 1.350 - 25 × 14 = 1.000 ton
                 Qs = 100 × 14 - 200  = 1.200 ton
        dibeli pemerintah = 1.200 - 1.000 = 200 ton
        biaya pembelian   = 14 ribu per kg × 200 ton = Rp2.800 juta

        pendapatan petani dengan harga dasar   14 × 1.200      = Rp16.800 juta
        pendapatan petani tanpa harga dasar    12,4 × 1.040    = Rp12.896 juta
        selisih                                                = +Rp3.904 juta
        `,
        {
          caption: 'Harga dasar beras yang dijaga lewat pembelian pemerintah. Angkanya ilustrasi.',
        },
      ),
      image(
        '/images/ekonomi/harga-minimum-beras.png',
        'Garis permintaan biru yang curam berlabel permintaan kurang peka dan garis penawaran oranye berlabel penawaran saat panen raya. Garis putus-putus hitam mendatar di 14 ribu berlabel harga dasar. Pada garis itu ditandai dua titik, diminta 1.000 ton dan ditawarkan 1.200 ton, dengan panah di atasnya berlabel dibeli pemerintah 200 ton. Titik berongga di 12,4 ribu dan 1.040 ton berlabel tanpa harga dasar.',
        640,
        440,
        'Harga dasar beras saat panen raya. Diagram digambar dengan matplotlib dari persamaan sub-bab 4.2.',
      ),
      p(
        'Teka-teki panen raya kini punya jawaban kebijakan. Dengan harga dasar, pendapatan petani naik Rp3.904 juta dibanding tanpa campur tangan. Ongkosnya juga jelas. Pemerintah mengeluarkan Rp2.800 juta untuk 200 ton beras yang tidak diminta pembeli pada harga itu, dan pembeli membayar Rp14.000, bukan Rp12.400, untuk beras yang mereka makan.',
      ),
      p(
        'Beras yang dibeli tidak dibuang. Ia menjadi cadangan yang bisa dijual lagi saat panen sedikit dan harga cenderung naik, misalnya lewat operasi pasar di sub-bab 5.2. Dengan begitu satu cadangan bekerja di dua arah. Saat panen raya ia menahan harga agar tidak jatuh terlalu dalam, saat paceklik ia menahan harga agar tidak naik terlalu tinggi.',
      ),

      h2('3. Upah minimum'),
      p(
        'Pasar tenaga kerja juga punya permintaan dan penawaran. Yang membeli adalah perusahaan, yang menjual adalah pekerja, dan harganya adalah upah. Upah minimum adalah harga minimum di pasar ini. Model sederhana bagian 1 meramalkan bahwa upah minimum di atas keseimbangan menimbulkan kelebihan penawaran tenaga kerja, yaitu orang yang mau bekerja pada upah itu tetapi tidak mendapat pekerjaan.',
      ),
      p(
        'Ramalan itu pernah dianggap hampir pasti. Penjelasan populer Nobel 2021 mencatat bahwa pada awal 1990-an, pandangan umum di kalangan ekonom adalah upah minimum yang lebih tinggi menurunkan jumlah pekerja karena menaikkan biaya upah perusahaan. Lalu David Card dan Alan Krueger memakai eksperimen alami. Upah minimum per jam di New Jersey naik dari 4,25 menjadi 5,05 dolar AS, sedangkan di Pennsylvania tidak. Mereka membandingkan restoran cepat saji di New Jersey dengan Pennsylvania timur, wilayah tetangga yang pasar tenaga kerjanya mirip.',
      ),
      p(
        'Hasilnya berlawanan dengan penelitian sebelumnya. Kenaikan upah minimum itu tidak berpengaruh pada jumlah pekerja. Penelitian lanjutan yang banyak menyusul, dan kesimpulan umumnya menurut penjelasan Nobel adalah efek negatif kenaikan upah minimum kecil, jauh lebih kecil daripada dugaan 30 tahun sebelumnya. Card menerima separuh hadiah Nobel 2021, antara lain untuk penelitian ini.',
      ),
      p(
        'Penjelasan Nobel menyebut dua kemungkinan alasannya. Perusahaan bisa meneruskan kenaikan biaya ke harga jual tanpa banyak kehilangan pembeli. Atau perusahaan yang menguasai pasar tenaga kerja di wilayahnya bisa menahan upah tetap rendah, sehingga upah minimum yang lebih tinggi justru membuat lebih banyak orang mau bekerja dan jumlah pekerja naik. Bila perusahaan punya kekuatan pasar seperti itu, menurut penjelasan yang sama, efek perubahan upah minimum pada jumlah pekerja tidak bisa ditentukan di muka. Model persaingan sempurna di bab ini tidak menangkap kemungkinan kedua, dan kategori Mikroekonomi membahasnya lebih jauh.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan harga minimum kopi susu Rp19.000. Hitung kelebihan penawaran dan deadweight loss-nya, lalu bandingkan dengan batas Rp20.000.',
      ),
      code(
        'text',
        `
        P = 19   Qd = 1.120 - 40 × 19 = 360 gelas
                 Qs = 40 × 19 - 320   = 440 gelas
        kelebihan penawaran = 440 - 360 = 80 gelas

        pada 360 gelas   harga terendah penjual 8 + 360 / 40 = 17 ribu
        deadweight loss = 1/2 × (400 - 360) × (19 - 17) = 40 ribu rupiah
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Kelebihannya 80 gelas dan deadweight loss-nya Rp40.000, seperempat dari batas Rp20.000. Polanya sama dengan harga maksimum. Batas yang dua kali lebih jauh dari keseimbangan menimbulkan kerugian empat kali lebih besar.',
      ),

      h2('Rangkuman'),
      ul(
        'Harga minimum hanya mengikat bila letaknya di atas harga keseimbangan, dan yang terjual adalah jumlah yang diminta.',
        'Harga minimum yang mengikat menimbulkan kelebihan penawaran, memindahkan surplus dari pembeli ke penjual, dan menimbulkan deadweight loss.',
        'Harga dasar hasil pertanian biasanya dijaga dengan pembelian pemerintah, yang menaikkan pendapatan petani dengan ongkos dari anggaran negara.',
        'Cadangan yang dibeli saat panen raya bisa dijual lagi saat paceklik, sehingga menahan harga di dua arah.',
        'Model sederhana meramalkan upah minimum mengurangi pekerjaan, tetapi penelitian yang diganjar Nobel 2021 menemukan efek negatifnya kecil.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Harga dasar gabah di Indonesia berjalan persis seperti bagian 2. Keputusan Kepala Badan Pangan Nasional Nomor 14 Tahun 2025, yang ditetapkan dan berlaku pada 24 Januari 2025, menetapkan harga gabah kering panen di tingkat petani sebesar Rp6.500 per kg, dan menugaskan Perum BULOG membeli gabah kering panen di tingkat petani dengan harga itu. Keputusan yang sama mewajibkan BULOG melaporkan data petani yang menjual, volume pembelian, dan lokasinya.',
      ),
      p(
        'Peraturan Badan Pangan Nasional Nomor 2 Tahun 2026 menjelaskan kapan harga itu bekerja. Pasal 10 menyebut, bila rata-rata harga pasar setempat di tingkat produsen di bawah HPP, pembelian dilakukan dengan mengacu pada HPP. Bila harga pasar di atas HPP, diberikan fleksibilitas harga pembelian dalam jangka waktu tertentu. Dalam bahasa bagian 1, HPP mengikat saat panen raya ketika harga pasar jatuh di bawahnya, dan tidak mengikat saat harga pasar sudah lebih tinggi.',
      ),
      p(
        'Upah minimum adalah sisi lain dari harga minimum di Indonesia. Permenaker Nomor 16 Tahun 2024 menetapkan kenaikan upah minimum provinsi tahun 2025 sebesar 6,5 persen dari upah minimum provinsi tahun 2024, dan kenaikan yang sama untuk upah minimum kabupaten dan kota. Berapa pengaruhnya pada jumlah pekerja di Indonesia tidak bisa dijawab dari peraturan itu. Pelajaran dari penelitian Card dan Krueger adalah cara menjawabnya, yaitu membandingkan wilayah yang terkena perubahan dengan wilayah pembanding yang mirip, bukan hanya melihat satu wilayah sebelum dan sesudahnya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Harga minimum sering diperdebatkan dengan kesimpulan yang terlalu pasti, ke arah mana pun.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Upah minimum pasti mengurangi lapangan kerja"',
            'Model sederhana memang meramalkannya',
            'Penelitian Card dan Krueger tidak menemukan efek pada jumlah pekerja restoran cepat saji di New Jersey, dan penelitian lanjutan menemukan efek negatifnya kecil',
          ],
          [
            '"Upah minimum tidak punya efek samping sama sekali"',
            'Kebalikan dari baris sebelumnya',
            'Kecil tidak sama dengan nol. Penjelasan Nobel menyebut efeknya tidak bisa ditentukan di muka bila perusahaan punya kekuatan pasar',
          ],
          [
            '"HPP berarti semua gabah dibeli Rp6.500"',
            'HPP terdengar seperti harga resmi untuk semua transaksi',
            'HPP adalah harga pembelian pemerintah untuk cadangan. Pasal 10 sendiri membedakan harga pasar setempat dari HPP',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung harga minimum mirip dengan harga maksimum, ditambah soal biaya pemerintah.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap jumlah terjual sama dengan jumlah yang ditawarkan',
            'Penjual memang mau 480 gelas',
            'Pada harga minimum yang terjual adalah sisi yang lebih kecil, yaitu 320 gelas yang diminta',
          ],
          [
            'Lupa menghitung biaya pembelian pemerintah',
            'Yang terlihat hanya pendapatan petani yang naik',
            'Pendapatan petani naik Rp3.904 juta, tetapi pemerintah mengeluarkan Rp2.800 juta untuk membeli 200 ton',
          ],
          [
            'Menyamakan HPP gabah dengan harga beras',
            'Keduanya dari padi',
            'Rp6.500 adalah harga gabah kering panen per kg di tingkat petani. Beras adalah hasil olahannya, dengan harga dan satuan berbeda',
          ],
          [
            'Menyimpulkan efek upah minimum dari satu wilayah saja',
            'Perubahan sebelum dan sesudah terlihat jelas',
            'Tanpa wilayah pembanding, perubahan lain seperti keadaan ekonomi ikut terhitung. Card dan Krueger memakai Pennsylvania timur sebagai pembanding',
          ],
        ],
      ),

      references(
        {
          label: 'Keputusan Kepala Badan Pangan Nasional Nomor 14 Tahun 2025',
          href: 'https://jdih.badanpangan.go.id/doc/40704480-06f4-4bb3-bde3-50045d06ae9d',
          source: 'JDIH Badan Pangan Nasional',
          note: 'Diktum kedua sampai keenam, HPP gabah kering panen Rp6.500 per kg dan pembelian oleh Perum BULOG',
        },
        {
          label: 'Peraturan Badan Pangan Nasional Republik Indonesia Nomor 2 Tahun 2026',
          href: 'https://peraturan.go.id/files/peraturan-bapanas-no-2-tahun-2026.pdf',
          source: 'peraturan.go.id',
          note: 'Pasal 1 angka 5 tentang HPP dan Pasal 10 tentang pembelian saat harga di bawah HPP',
        },
        {
          label: 'Permenaker No. 16 Tahun 2024 tentang Penetapan Upah Minimum Tahun 2025',
          href: 'https://peraturan.bpk.go.id/Details/309918/permenaker-no-16-tahun-2024',
          source: 'JDIH BPK',
          note: 'Definisi upah minimum dan kenaikan 6,5 persen',
        },
        {
          label: 'The Prize in Economic Sciences 2021, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2021/popular-information/',
          source: 'NobelPrize.org',
          note: 'Bagian The effects of a minimum wage tentang penelitian Card dan Krueger',
        },
      ),
    ],
  ),

  written(
    'pajak-dan-deadweight-loss',
    'Pajak dan Deadweight Loss',
    10,
    'Menghitung surplus konsumen, surplus produsen, penerimaan pajak, dan deadweight loss dari pajak per unit, kenapa menggandakan pajak melipatempatkan deadweight loss, dan kenapa pajak atas barang yang inelastis menimbulkan kerugian efisiensi yang lebih kecil.',
    [
      p(
        'Sub-bab 4.5 berhenti di satu kalimat yang belum dijelaskan. Pungutan Rp2.000 per gelas menurunkan penjualan dari 400 ke 360 gelas, dan transaksi 40 gelas yang hilang itu tidak menghasilkan penerimaan bagi siapa pun. Waktu itu kamu belum punya alat untuk mengukurnya. Sekarang alat itu sudah ada, yaitu surplus.',
      ),
      p(
        'Pertanyaan sub-bab ini sederhana. Bila pembeli dan penjual bersama-sama kehilangan sejumlah surplus karena pajak, apakah seluruhnya berpindah ke kas pemerintah? Jawabannya tidak, dan selisihnya adalah ongkos pajak yang paling sering terlupa.',
      ),

      terms(
        {
          term: 'penerimaan pajak (tax revenue)',
          meaning:
            'Pajak per unit dikali jumlah yang terjual setelah pajak. Dalam diagram ia berbentuk persegi panjang di antara harga pembeli dan harga penjual. Contohnya Rp2.000 dikali 360 gelas, yaitu Rp720.000 sehari.',
        },
        {
          term: 'deadweight loss pajak',
          meaning:
            'Bagian surplus pembeli dan penjual yang hilang karena pajak tetapi tidak menjadi penerimaan pemerintah. Ia berasal dari transaksi yang tidak jadi terjadi. Contohnya Rp40.000 sehari dari 40 gelas kopi susu yang tidak lagi terjual.',
        },
        {
          term: 'beban berlebih (excess burden)',
          meaning:
            'Nama lain deadweight loss pajak, yang menekankan bahwa beban pajak bagi masyarakat lebih besar daripada uang yang diterima negara. Contohnya pembeli dan penjual kehilangan Rp760.000, sedangkan negara menerima Rp720.000.',
        },
        {
          term: 'eksternalitas (externality)',
          meaning:
            'Akibat sebuah transaksi pada pihak lain yang tidak ikut bertransaksi dan tidak tercermin di harga. Konsep ini dibahas penuh di kategori Mikroekonomi. Contohnya biaya kesehatan dari rokok yang tidak masuk ke perhitungan surplus di sub-bab ini.',
        },
      ),

      h2('1. Membagi surplus total setelah pajak'),
      p(
        'Dari sub-bab 4.5, pungutan Rp2.000 membuat pembeli membayar Rp19.000, kedai menerima Rp17.000, dan 360 gelas terjual. Kini hitung setiap bagian surplus.',
      ),
      code(
        'text',
        `
        surplus konsumen   1/2 × 360 × (28 - 19)   = 1.620 ribu
        surplus produsen   1/2 × 360 × (17 - 8)    = 1.620 ribu
        penerimaan pajak   2 × 360                 =   720 ribu
        surplus total      1.620 + 1.620 + 720     = 3.960 ribu

        tanpa pajak                                = 4.000 ribu
        deadweight loss    4.000 - 3.960           =    40 ribu
        `,
        { caption: 'Surplus pasar kopi susu dengan pajak Rp2.000 per gelas. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/dwl-pajak.png',
        'Garis permintaan biru, garis penawaran oranye tanpa pajak, dan garis oranye putus-putus penawaran dengan pajak. Segitiga biru tipis di atas harga 19 ribu berlabel surplus konsumen Rp1.620.000. Persegi panjang abu-abu tipis antara 17 dan 19 ribu dari 0 sampai 360 gelas berlabel penerimaan pajak Rp720.000. Segitiga oranye tipis di bawah 17 ribu berlabel surplus produsen Rp1.620.000. Segitiga kecil berarsir antara 360 dan 400 gelas berlabel deadweight loss Rp40.000.',
        640,
        440,
        'Pembagian surplus setelah pajak per unit. Diagram digambar dengan matplotlib dari persamaan Bab 3.',
      ),
      p(
        'Pembeli kehilangan Rp380.000 surplus dan penjual juga Rp380.000, total Rp760.000. Pemerintah menerima Rp720.000. Selisih Rp40.000 adalah deadweight loss. Segitiganya berada di antara 360 dan 400 gelas, tepat di gelas-gelas yang tidak jadi terjual karena pajak.',
      ),
      code(
        'text',
        `
        hilang dari pembeli   1 × 360 + 1/2 × 40 × 1   = 380 ribu
        hilang dari penjual   1 × 360 + 1/2 × 40 × 1   = 380 ribu
        jumlah                                         = 760 ribu
        diterima pemerintah                            = 720 ribu
        deadweight loss       1/2 × 40 × 2             =  40 ribu
        `,
        {
          caption:
            'Asal deadweight loss, dengan harga dalam ribu rupiah per gelas. Angkanya ilustrasi.',
        },
      ),

      h2('2. Pajak dua kali lipat, deadweight loss empat kali lipat'),
      p(
        'Coba Rp4.000 dan Rp6.000 per gelas. Dengan cara sub-bab 4.5, pajak Rp4.000 memberi harga pembeli Rp20.000, harga penjual Rp16.000, dan 320 gelas. Pajak Rp6.000 memberi Rp21.000, Rp15.000, dan 280 gelas.',
      ),
      table(
        [
          'Pajak per gelas',
          'Jumlah terjual',
          'Penerimaan pajak per hari',
          'Deadweight loss per hari',
        ],
        [
          ['Rp2.000', '360 gelas', 'Rp720.000', 'Rp40.000'],
          ['Rp4.000', '320 gelas', 'Rp1.280.000', 'Rp160.000'],
          ['Rp6.000', '280 gelas', 'Rp1.680.000', 'Rp360.000'],
        ],
        'Penerimaan dan deadweight loss untuk tiga besar pajak di pasar kopi susu. Angkanya ilustrasi.',
      ),
      p(
        'Dua pola terlihat. Penerimaan pajak naik lebih lambat daripada tarifnya, karena jumlah yang terjual terus menyusut. Deadweight loss justru naik lebih cepat. Pajak dua kali lipat membuat deadweight loss empat kali lipat, dan pajak tiga kali lipat membuatnya sembilan kali lipat. Alasannya ada di bentuk segitiga. Pajak yang lebih besar memperlebar alasnya, yaitu jumlah gelas yang hilang, dan sekaligus mempertinggi tingginya, yaitu besar pajak itu sendiri.',
      ),
      callout(
        'tip',
        'Akibat praktisnya',
        'Untuk mengumpulkan jumlah penerimaan yang sama, beberapa pajak kecil pada banyak barang biasanya menimbulkan deadweight loss lebih kecil daripada satu pajak besar pada satu barang. Ini kesimpulan dari model garis lurus, dan pajak yang sesungguhnya juga dinilai dari keadilan dan kemudahan memungutnya.',
      ),

      h2('3. Elastisitas menentukan besar kerugian'),
      p(
        'Sub-bab 4.5 memakai dua permintaan lain yang melewati keseimbangan yang sama, satu kurang peka dan satu peka. Dengan pajak Rp2.000 yang sama, deadweight loss-nya berbeda jauh.',
      ),
      table(
        ['Permintaan', 'Jumlah terjual', 'Penerimaan pajak', 'Deadweight loss'],
        [
          ['`Qd = 580 - 10P`, kurang peka', '384 gelas', 'Rp768.000', 'Rp16.000'],
          ['`Qd = 1.120 - 40P`, model Bab 3', '360 gelas', 'Rp720.000', 'Rp40.000'],
          ['`Qd = 2.560 - 120P`, peka', '340 gelas', 'Rp680.000', 'Rp60.000'],
        ],
        'Pajak Rp2.000 per gelas pada tiga permintaan. Angkanya ilustrasi.',
      ),
      p(
        'Semakin peka pembeli, semakin banyak transaksi yang hilang, sehingga deadweight loss lebih besar dan penerimaan lebih kecil. Pajak atas barang yang permintaannya inelastis mengumpulkan lebih banyak uang dengan kerugian efisiensi lebih kecil, dan model ini menjelaskan kenapa barang seperti itu menarik sebagai sasaran pajak. Di sub-bab 4.5 kamu juga melihat akibat sampingnya, yaitu pembeli yang kurang peka menanggung bagian beban yang lebih besar.',
      ),

      h2('4. Pajak yang terlalu tinggi menurunkan penerimaan'),
      p(
        'Di pasar ini, setiap kenaikan pajak Rp2.000 mengurangi penjualan 40 gelas. Jadi jumlah yang terjual adalah `Q = 400 - 20t`, dengan t besar pajak dalam ribu rupiah per gelas, dan penerimaan pajak adalah t dikali Q. Tabel berikut memperlihatkan apa yang terjadi bila pajak terus dinaikkan.',
      ),
      table(
        [
          'Pajak per gelas',
          'Jumlah terjual',
          'Penerimaan pajak per hari',
          'Deadweight loss per hari',
        ],
        [
          ['Rp2.000', '360 gelas', 'Rp720.000', 'Rp40.000'],
          ['Rp6.000', '280 gelas', 'Rp1.680.000', 'Rp360.000'],
          ['Rp10.000', '200 gelas', 'Rp2.000.000', 'Rp1.000.000'],
          ['Rp14.000', '120 gelas', 'Rp1.680.000', 'Rp1.960.000'],
          ['Rp18.000', '40 gelas', 'Rp720.000', 'Rp3.240.000'],
          ['Rp20.000', '0 gelas', 'Rp0', 'Rp4.000.000'],
        ],
        'Penerimaan dan deadweight loss untuk pajak yang makin besar, dengan `Q = 400 - 20t`. Angkanya ilustrasi.',
      ),
      p(
        'Penerimaan naik sampai pajak Rp10.000 per gelas, lalu turun. Pajak Rp14.000 menghasilkan penerimaan yang sama dengan pajak Rp6.000, yaitu Rp1.680.000, tetapi deadweight loss-nya Rp1.960.000, bukan Rp360.000. Pada Rp20.000 tidak ada lagi yang membeli, karena pembeli harus membayar Rp28.000 dan penjual hanya menerima Rp8.000. Penerimaan nol, dan seluruh surplus Rp4.000.000 hilang.',
      ),
      p(
        'Tarif di atas puncak penerimaan merugikan semua pihak, termasuk pemerintah sendiri, karena tarif yang lebih rendah bisa memberi penerimaan yang sama dengan kerugian jauh lebih kecil. Di mana puncak itu berada untuk pajak sungguhan bergantung pada elastisitas permintaan dan penawarannya, dan memperkirakannya adalah pekerjaan empiris, bukan sesuatu yang bisa dibaca dari model ilustrasi.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung penerimaan pajak dan deadweight loss untuk pungutan Rp1.000 per gelas. Apakah deadweight loss-nya seperempat dari pajak Rp2.000?',
      ),
      code(
        'text',
        `
        Qs = 40 × (P - 1) - 320 = 40P - 360
        1.120 - 40P = 40P - 360
              1.480 = 80P
                  P = 18,5 untuk pembeli, 17,5 untuk kedai
                  Q = 1.120 - 40 × 18,5 = 380 gelas

        penerimaan pajak   1 × 380                 = 380 ribu
        deadweight loss    1/2 × (400 - 380) × 1   =  10 ribu
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Deadweight loss-nya Rp10.000, tepat seperempat dari Rp40.000, sedangkan penerimaannya Rp380.000, lebih dari separuh Rp720.000. Pajak kecil hampir tidak menimbulkan deadweight loss, dan kerugian itu membesar dengan cepat saat pajaknya diperbesar.',
      ),

      h2('Rangkuman'),
      ul(
        'Setelah pajak, surplus total terdiri dari surplus konsumen, surplus produsen, dan penerimaan pajak.',
        'Pembeli dan penjual kehilangan lebih banyak daripada yang diterima pemerintah. Selisihnya adalah deadweight loss.',
        'Deadweight loss berasal dari transaksi yang tidak jadi terjadi karena pajak.',
        'Pada garis lurus, pajak dua kali lipat membuat deadweight loss empat kali lipat, sedangkan penerimaan naik kurang dari dua kali lipat.',
        'Pajak atas barang yang permintaannya inelastis menimbulkan deadweight loss lebih kecil dan penerimaan lebih besar.',
        'Perhitungan surplus di sini belum memasukkan eksternalitas seperti biaya kesehatan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Cukai rokok tampak seperti contoh sempurna bagian 3. Catatan Bank Dunia di sub-bab 4.1 memberi elastisitas harga sekitar 0,52 untuk kretek dan 0,63 untuk rokok putih di Indonesia, keduanya inelastis, sehingga menurut model ini cukai rokok menghasilkan penerimaan besar dengan deadweight loss yang relatif kecil.',
      ),
      p(
        'Tetapi cukai rokok tidak dirancang hanya untuk penerimaan. Pasal 2 UU Cukai, sebagaimana diubah UU 39 Tahun 2007, menyebut barang kena cukai antara lain barang yang konsumsinya perlu dikendalikan dan yang pemakaiannya dapat menimbulkan dampak negatif bagi masyarakat atau lingkungan hidup. Model surplus di sub-bab ini menganggap jumlah sebelum pajak sudah jumlah terbaik bagi masyarakat. Bila setiap batang rokok menimbulkan biaya yang tidak ikut dibayar di kasir, anggapan itu tidak berlaku, dan berkurangnya transaksi bisa berarti manfaat, bukan kerugian.',
      ),
      p(
        'Catatan Bank Dunia yang sama memperlihatkan cara menghitung yang lebih lengkap, yang disebutnya extended cost benefit analysis. Selain perubahan belanja tembakau, analisis itu memasukkan perubahan biaya pengobatan dan perubahan tahun hidup produktif yang hilang. Kerangka seperti itu termasuk pembahasan eksternalitas di kategori Mikroekonomi. Pelajaran untuk bab ini cukup satu. Deadweight loss adalah ongkos yang nyata, tetapi ia bukan satu-satunya angka yang menentukan apakah sebuah pajak layak.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Perdebatan pajak sering hanya menghitung uang yang berpindah ke kas negara.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Pajak hanya memindahkan uang dari rakyat ke pemerintah"',
            'Uang pajak memang masuk ke kas negara',
            'Selain memindahkan Rp720.000, pajak di model ini menghapus Rp40.000 yang tidak diterima siapa pun',
          ],
          [
            '"Tarif dua kali lipat berarti penerimaan dua kali lipat"',
            'Pajak per gelas memang dua kali lipat',
            'Jumlah yang terjual ikut turun, sehingga penerimaan hanya naik dari Rp720.000 ke Rp1.280.000',
          ],
          [
            '"Ada deadweight loss berarti pajak itu buruk"',
            'Kata loss terdengar seperti kegagalan',
            'Deadweight loss adalah ongkos. Layak atau tidaknya bergantung pada manfaat belanja pemerintah dan, untuk barang seperti rokok, pada biaya kesehatan yang tidak ada di model ini',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung deadweight loss biasanya terjadi saat penerimaan pajak terlupa.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyebut seluruh penurunan surplus pembeli dan penjual sebagai deadweight loss',
            'Keduanya sama-sama kehilangan',
            'Penurunannya Rp760.000, tetapi Rp720.000 menjadi penerimaan pajak. Deadweight loss hanya Rp40.000',
          ],
          [
            'Memakai harga pembeli untuk menghitung surplus produsen',
            'Hanya ada satu harga di menu',
            'Surplus produsen dihitung dari harga yang diterima penjual, Rp17.000, bukan Rp19.000',
          ],
          [
            'Menganggap deadweight loss naik sebanding dengan pajak',
            'Pajak dua kali lipat terasa seperti kerugian dua kali lipat',
            'Untuk garis lurus, deadweight loss naik empat kali saat pajak naik dua kali',
          ],
          [
            'Menghitung penerimaan dari jumlah sebelum pajak',
            'Jumlah semula yang paling mudah diingat',
            'Penerimaan dihitung dari 360 gelas setelah pajak, bukan 400 gelas',
          ],
        ],
      ),

      references(
        {
          label: '5.3 Elasticity and Pricing',
          href: 'https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang elastisitas dan harga',
        },
        {
          label:
            'UU No. 39 Tahun 2007 tentang Perubahan atas Undang-Undang Nomor 11 Tahun 1995 tentang Cukai',
          href: 'https://peraturan.bpk.go.id/Details/39962/uu-no-39-tahun-2007',
          source: 'JDIH BPK',
          note: 'Pasal 2 tentang sifat barang kena cukai',
        },
        {
          label:
            'Is Tobacco Taxation Regressive? Evidence on Public Health, Domestic Resource Mobilization, and Equity Improvements',
          href: 'https://documents1.worldbank.org/curated/en/893811554737147697/pdf/Is-Tobacco-Taxation-Regressive-Evidence-on-Public-Health-Domestic-Resource-Mobilization-and-Equity-Improvements.pdf',
          source: 'World Bank, April 2019',
          note: 'Bagian The Extended Cost Benefit Analysis Methodology',
        },
      ),
    ],
  ),

  written(
    'subsidi-bbm',
    'Subsidi dan Harga BBM',
    11,
    'Subsidi per unit sebagai kebalikan pajak, kenapa biayanya selalu lebih besar daripada tambahan surplus, siapa yang paling menikmati subsidi harga, kenapa tagihannya bisa membengkak tanpa harga di pompa berubah, dan penyesuaian harga BBM bersubsidi pada 3 September 2022.',
    [
      p(
        'Sabtu, 3 September 2022, pukul 14.30 WIB, harga Pertalite berubah dari Rp7.650 menjadi Rp10.000 per liter. Siaran pers Kementerian ESDM hari itu menjelaskan alasannya. Gejolak harga minyak dunia berdampak besar pada APBN, dan subsidi serta kompensasi energi tahun 2022 sudah meningkat tiga kali lipat, dari Rp152 triliun menjadi Rp502 triliun.',
      ),
      p(
        'Kenapa pemerintah menahan harga BBM di bawah harga pasar, kenapa biayanya bisa membengkak secepat itu, dan siapa yang sebenarnya menikmatinya? Sub-bab ini menjawabnya dengan alat yang sama seperti pajak, karena subsidi per unit adalah pajak per unit yang dibalik arahnya.',
      ),

      terms(
        {
          term: 'subsidi per unit (per-unit subsidy)',
          meaning:
            'Pembayaran pemerintah dengan jumlah rupiah tetap untuk setiap unit yang terjual. Ia menggeser penawaran ke bawah sebesar subsidinya. Contohnya subsidi Rp2.000 per gelas kopi susu dalam ilustrasi ini.',
        },
        {
          term: 'biaya subsidi',
          meaning:
            'Subsidi per unit dikali jumlah yang terjual setelah subsidi. Contohnya Rp2.000 dikali 440 gelas, yaitu Rp880.000 sehari.',
        },
        {
          term: 'subsidi harga dan bantuan langsung',
          meaning:
            'Dua cara membantu pembeli. Subsidi harga menurunkan harga untuk setiap unit, sehingga yang membeli lebih banyak menerima lebih banyak. Bantuan langsung memberi uang kepada orang tertentu tanpa mengubah harga barangnya. Contohnya pemilik mobil yang mengisi 40 liter menerima subsidi harga sepuluh kali lebih besar daripada pengendara motor yang mengisi 4 liter.',
        },
        {
          term: 'BBM khusus penugasan dan BBM tertentu',
          meaning:
            'Dua golongan BBM yang harga jual ecerannya ditetapkan Menteri ESDM. Contohnya bensin RON 90, yang dijual dengan nama Pertalite, termasuk BBM khusus penugasan, dan minyak solar termasuk BBM tertentu, menurut keputusan Menteri ESDM 3 September 2022.',
        },
      ),

      h2('1. Subsidi menggeser penawaran ke bawah'),
      p(
        'Misalkan pemerintah kota membayar kedai Rp2.000 untuk setiap gelas kopi susu yang terjual. Bagi kedai, setiap gelas kini menghasilkan harga dari pembeli ditambah Rp2.000. Kedai yang dulu mau menjual sejumlah gelas pada Rp18.000 kini mau menjual jumlah yang sama walaupun pembeli hanya membayar Rp16.000. Penawaran bergeser ke bawah sebesar subsidinya.',
      ),
      code(
        'text',
        `
        Qs = 40 × (P + 2) - 320 = 40P - 240

        1.120 - 40P = 40P - 240
              1.360 = 80P
                  P = 17 ribu, harga yang dibayar pembeli
              P + 2 = 19 ribu, yang diterima kedai
                  Q = 1.120 - 40 × 17 = 440 gelas

        biaya subsidi   2 ribu × 440 gelas = 880 ribu rupiah per hari
        `,
        { caption: 'Keseimbangan dengan subsidi Rp2.000 per gelas. Angkanya ilustrasi.' },
      ),
      p(
        'Pembeli membayar Rp1.000 lebih murah dan kedai menerima Rp1.000 lebih banyak. Subsidi terbagi di antara keduanya dengan aturan yang sama seperti pajak di sub-bab 4.5, yaitu menurut elastisitas. Jumlah yang terjual naik dari 400 ke 440 gelas.',
      ),

      h2('2. Biaya selalu lebih besar daripada tambahan surplus'),
      code(
        'text',
        `
                           tanpa subsidi   dengan subsidi Rp2.000
        surplus konsumen   2.000 ribu      1/2 × 440 × (28 - 17) = 2.420 ribu
        surplus produsen   2.000 ribu      1/2 × 440 × (19 - 8)  = 2.420 ribu
        tambahan surplus                   420 + 420             =   840 ribu
        biaya subsidi                      2 × 440               =   880 ribu
        deadweight loss                    880 - 840             =    40 ribu
        `,
        { caption: 'Surplus dan biaya subsidi di pasar kopi susu. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/subsidi-kopi.png',
        'Garis permintaan biru, garis penawaran oranye tanpa subsidi, dan garis oranye putus-putus penawaran dengan subsidi yang lebih rendah. Persegi panjang abu-abu tipis antara 17 dan 19 ribu dari 0 sampai 440 gelas berlabel biaya subsidi Rp880.000. Di atasnya tertulis penjual menerima 19 ribu, di bawahnya pembeli membayar 17 ribu. Segitiga kecil berarsir antara 400 dan 440 gelas berlabel deadweight loss Rp40.000.',
        640,
        440,
        'Subsidi per unit dan deadweight loss-nya. Diagram digambar dengan matplotlib dari persamaan Bab 3.',
      ),
      p(
        'Pembeli dan penjual bersama-sama untung Rp840.000, tetapi pemerintah membayar Rp880.000. Selisih Rp40.000 adalah deadweight loss, sama besar dengan pajak Rp2.000, hanya letaknya di sisi lain keseimbangan. Asalnya 40 gelas tambahan, gelas ke-401 sampai ke-440. Gelas ke-440 butuh biaya Rp19.000 tetapi hanya bernilai Rp17.000 bagi pembelinya. Subsidi membayar agar transaksi yang tidak sepadan itu tetap terjadi.',
      ),

      h2('3. Siapa yang menikmati subsidi harga'),
      p(
        'Subsidi per unit diberikan untuk setiap unit, jadi siapa pun yang membeli lebih banyak menerima lebih banyak. Seorang mahasiswa yang membeli satu gelas sehari menerima Rp1.000 dari bagian pembeli. Kantor yang memesan 30 gelas untuk rapat menerima Rp30.000. Subsidi tidak bertanya siapa pembelinya, hanya berapa banyak ia membeli.',
      ),
      p(
        'Pada BBM pola ini berarti subsidi mengalir paling banyak kepada yang mengisi paling banyak liter. Dalam siaran pers 3 September 2022, Kementerian ESDM mengutip Presiden Joko Widodo yang menyebut lebih dari 70 persen subsidi justru dinikmati kelompok masyarakat mampu, yaitu pemilik mobil pribadi. Judul siaran pers itu memakai istilah pengalihan subsidi demi subsidi tepat sasaran, dan pertimbangan keputusan Menteri ESDM hari itu menyebut pengalihan subsidi BBM dalam bentuk bantuan langsung tunai dan bantuan sosial. Model sub-bab ini menjelaskan logikanya. Subsidi harga membantu menurut jumlah liter, sedangkan bantuan langsung bisa diarahkan kepada orang tertentu. Pilihan di antara keduanya tetap pertanyaan normatif.',
      ),

      h2('4. Kenapa tagihannya bisa membengkak'),
      p(
        'Bayangkan pemerintah tidak membayar subsidi tetap Rp2.000, tetapi berjanji harga kopi susu untuk pembeli tetap Rp17.000 dan menutup berapa pun selisihnya. Lalu harga susu segar naik dan penawaran bergeser ke kiri menjadi `Qs = 40P - 400`, seperti di sub-bab 3.4. Pembeli tetap meminta 440 gelas pada Rp17.000. Untuk menyediakan 440 gelas dengan penawaran yang baru, kedai harus menerima harga yang lebih tinggi.',
      ),
      code(
        'text',
        `
        pembeli tetap membayar 17 ribu, Qd = 1.120 - 40 × 17 = 440 gelas
        penawaran baru  440 = 40P - 400,   P = 21 ribu untuk kedai

        subsidi per gelas   21 - 17   = 4 ribu
        biaya subsidi       4 × 440   = 1.760 ribu rupiah per hari
        `,
        { caption: 'Harga pembeli yang ditahan saat biaya naik. Angkanya ilustrasi.' },
      ),
      p(
        'Biaya subsidi naik dua kali lipat, dari Rp880.000 ke Rp1.760.000 sehari, padahal harga yang dilihat pembeli tidak berubah sedikit pun. Inilah mekanisme yang disebut siaran pers ESDM. Saat harga minyak dunia naik sementara harga eceran ditahan, selisih per liter melebar, dan selisih itu dikalikan dengan seluruh liter yang terjual. Pembeli tidak merasakan apa pun di pompa, sementara tagihannya pindah ke APBN.',
      ),

      h2('5. Diberikan ke pembeli atau ke penjual, hasilnya sama'),
      p(
        'Bagian 1 memberi subsidi kepada kedai. Bagaimana bila pemerintah memberi kupon Rp2.000 kepada setiap pembeli untuk setiap gelas? Kini yang bergeser adalah permintaan. Pembeli yang dulu rela membayar Rp18.000 kepada kedai kini rela membayar Rp20.000 kepada kedai, karena Rp2.000 di antaranya ditanggung kupon.',
      ),
      code(
        'text',
        `
        Qd = 1.120 - 40 × (P - 2) = 1.200 - 40P,  dengan P harga yang diterima kedai
        1.200 - 40P = 40P - 320
              1.520 = 80P
                  P = 19 ribu untuk kedai
              P - 2 = 17 ribu dari kantong pembeli
                  Q = 40 × 19 - 320 = 440 gelas
        `,
        { caption: 'Subsidi Rp2.000 per gelas yang diberikan lewat pembeli. Angkanya ilustrasi.' },
      ),
      p(
        'Hasilnya sama persis dengan bagian 1, yaitu 440 gelas, Rp17.000 dari kantong pembeli, Rp19.000 untuk kedai, dan biaya Rp880.000 sehari. Permintaan yang bergeser ini kebetulan sama dengan permintaan baru di sub-bab 3.2, `Qd = 1.200 - 40P`. Seperti pajak di sub-bab 4.5, pihak yang menerima subsidi di atas kertas tidak menentukan siapa yang menikmatinya. Yang menentukan pembagiannya adalah elastisitas.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung keseimbangan, biaya subsidi, dan deadweight loss untuk subsidi Rp4.000 per gelas. Apakah deadweight loss-nya juga empat kali lipat dari subsidi Rp2.000?',
      ),
      code(
        'text',
        `
        Qs = 40 × (P + 4) - 320 = 40P - 160
        1.120 - 40P = 40P - 160
              1.280 = 80P
                  P = 16 ribu untuk pembeli, 20 ribu untuk kedai
                  Q = 1.120 - 40 × 16 = 480 gelas

        biaya subsidi      4 × 480                  = 1.920 ribu
        tambahan surplus   (2.880 - 2.000) × 2      = 1.760 ribu
        deadweight loss    1.920 - 1.760            =   160 ribu
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Deadweight loss-nya Rp160.000, empat kali Rp40.000, persis seperti pajak di sub-bab 5.4. Surplus konsumen dan surplus produsen masing-masing naik ke Rp2.880.000, tetapi biaya subsidinya Rp1.920.000, lebih besar daripada tambahan surplus Rp1.760.000.',
      ),

      h2('Rangkuman'),
      ul(
        'Subsidi per unit menggeser penawaran ke bawah sebesar subsidinya, dan manfaatnya terbagi antara pembeli dan penjual menurut elastisitas.',
        'Biaya subsidi selalu lebih besar daripada tambahan surplus pembeli dan penjual. Selisihnya adalah deadweight loss.',
        'Subsidi harga paling banyak dinikmati yang membeli paling banyak.',
        'Bila harga untuk pembeli ditahan sementara biaya naik, biaya subsidi membengkak tanpa terlihat di harga.',
        'Pada 3 September 2022, harga Pertalite disesuaikan dari Rp7.650 ke Rp10.000 per liter, setelah subsidi dan kompensasi energi 2022 meningkat tiga kali lipat.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Siaran pers Kementerian ESDM Nomor 340.Pers/04/SJI/2022 mencatat tiga harga yang berubah pada 3 September 2022 pukul 14.30 WIB.',
      ),
      table(
        ['Jenis BBM', 'Harga lama per liter', 'Harga baru per liter', 'Kenaikan'],
        [
          ['Pertalite', 'Rp7.650', 'Rp10.000', '30,72 persen'],
          ['Solar bersubsidi', 'Rp5.150', 'Rp6.800', '32,04 persen'],
          ['Pertamax, non-subsidi', 'Rp12.500', 'Rp14.500', '16,00 persen'],
        ],
        'Harga BBM sebelum dan sesudah 3 September 2022. Harga dari siaran pers Kementerian ESDM, persen kenaikan dihitung dari harga lama.',
      ),
      p(
        'Dasar hukumnya adalah Keputusan Menteri ESDM Nomor 218.K/MG.01/MEM.M/2022 yang ditetapkan pada hari yang sama. Keputusan itu menetapkan harga jual eceran bensin RON 90 sebagai BBM khusus penugasan sebesar Rp10.000 per liter, dan minyak solar sebagai BBM tertentu sebesar Rp6.800 per liter, keduanya sudah termasuk PPN dan PBBKB. Keputusan yang sama menetapkan minyak tanah Rp2.500 per liter. Pertamax tidak ada dalam keputusan itu, dan siaran pers ESDM menyebutnya BBM non-subsidi.',
      ),
      p(
        'Dalam bahasa diagram, menaikkan harga Pertalite dari Rp7.650 ke Rp10.000 mengecilkan selisih antara biaya penyediaan dan harga yang dibayar pembeli, sehingga subsidi per liter, biaya total, dan deadweight loss ikut mengecil. Ongkosnya ditanggung pembeli BBM lewat surplus konsumen yang turun. Siaran pers ESDM menyebut subsidi dan kompensasi energi 2022 meningkat tiga kali lipat, dari Rp152 triliun menjadi Rp502 triliun. Dengan angka itu, Rp502 triliun dibagi Rp152 triliun sama dengan 3,30. Model bagian 4 menjelaskan kenapa kenaikan sebesar itu bisa terjadi tanpa harga di pompa berubah, yaitu karena selisih per liter melebar saat harga minyak dunia naik.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Subsidi sering terlihat seperti hadiah karena biayanya tidak muncul di harga.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Subsidi BBM itu gratis bagi rakyat"',
            'Harga di pompa lebih murah',
            'Subsidi dibayar APBN. Di model ini biayanya Rp880.000 untuk tambahan surplus Rp840.000',
          ],
          [
            '"Subsidi harga paling membantu orang miskin"',
            'Harga yang murah terasa membantu semua orang',
            'Subsidi per liter paling banyak dinikmati yang membeli paling banyak liter. Siaran pers ESDM 2022 mengutip Presiden bahwa lebih dari 70 persen subsidi dinikmati kelompok mampu',
          ],
          [
            '"Harga di pompa tidak naik, berarti tidak ada masalah"',
            'Pembeli tidak merasakan perubahan',
            'Saat biaya naik dan harga ditahan, selisihnya pindah ke APBN. Di model, biaya subsidi berlipat dua tanpa harga untuk pembeli berubah',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung subsidi mirip dengan pajak, ditambah soal persen kenaikan harga.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung biaya subsidi dari jumlah sebelum subsidi',
            'Jumlah semula yang paling mudah diingat',
            'Biaya dihitung dari 440 gelas setelah subsidi, Rp880.000, bukan 400 gelas yang memberi Rp800.000',
          ],
          [
            'Menganggap seluruh subsidi dinikmati pembeli',
            'Harga untuk pembeli yang turun',
            'Di model ini pembeli membayar Rp1.000 lebih murah dan penjual menerima Rp1.000 lebih banyak',
          ],
          [
            'Menghitung persen kenaikan dengan harga baru sebagai pembagi',
            'Harga baru yang sedang dibicarakan',
            'Kenaikan Pertalite Rp2.350 dibagi harga lama Rp7.650 adalah 30,72 persen. Dibagi harga baru hasilnya 23,50 persen, jawaban untuk pertanyaan lain',
          ],
          [
            'Menyamakan semua BBM di SPBU sebagai BBM bersubsidi',
            'Semuanya dijual di tempat yang sama',
            'Siaran pers ESDM menyebut Pertamax sebagai BBM non-subsidi',
          ],
        ],
      ),

      references(
        {
          label:
            'Pengalihan Subsidi BBM: Demi Subsidi Tepat Sasaran dan Antisipasi Gejolak Minyak Dunia',
          href: 'https://www.esdm.go.id/id/media-center/arsip-berita/pengalihan-subsidi-bbm-demi-subsidi-tepat-sasaran-dan-antisipasi-gejolak-minyak-dunia',
          source: 'Kementerian ESDM',
          note: 'Siaran pers 3 September 2022, harga BBM lama dan baru serta besar subsidi dan kompensasi energi',
        },
        {
          label: 'Kepmen ESDM Tentang Harga Jual Eceran BBM Jenis Tertentu dan Khusus Penugasan',
          href: 'https://migas.esdm.go.id/post/kepmen-esdm-tentang-harga-jual-eceran-bbm-jenis-tertentu-dan-khusus-penugasan',
          source: 'Ditjen Migas Kementerian ESDM',
          note: 'Isi Keputusan Menteri ESDM Nomor 218.K/MG.01/MEM.M/2022',
        },
      ),
    ],
  ),
];
