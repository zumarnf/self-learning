import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Mikroekonomi — Chapter 7, five lessons.
 *
 * When a free market does not deliver the best result for society. 7.1 keeps the promise of Bab 3.5:
 * the plastic cups of the long-run pujasera cost others an amount per glass that no kiosk pays, so the
 * market makes too many. 7.2 turns the sign around with a flu vaccine on Dimas's campus. 7.3 shows how a
 * Pigouvian tax, bargaining, and emissions trading can correct the first case, and reads the carbon tax
 * of UU 7/2021. 7.4 lights the pujasera corridor to explain public goods and free riders, and 7.5 sells
 * used motorbikes to explain asymmetric information. Every constant is in
 * plans/jalur-ekonomi/alat/grafik.py, and plans/jalur-ekonomi/hitung/mikro7.py recomputes every result.
 *
 * OpenStax is cited by section title only (planning.md, K18). Real cases come from the World Bank note on
 * tobacco taxation of April 2019, the Nobel explanations for 1991, 2001, 2009, and 2018, UU 7/2021 on tax
 * harmonization, and UU 8/1999 on consumer protection.
 */
export const lessons: LessonDraft[] = [
  written(
    'eksternalitas-negatif',
    'Eksternalitas Negatif',
    11,
    'Biaya yang ditanggung orang di luar transaksi, perbedaan biaya pribadi dan biaya sosial, kenapa pasar yang bersaing membuat terlalu banyak barang yang menimbulkan biaya seperti itu, deadweight loss dari eksternalitas, kenapa jumlah terbaik bukan nol, dan catatan Bank Dunia tentang asap rokok yang dihirup orang lain.',
    [
      p(
        'Kembali ke pujasera stasiun di akhir Bab 3. Empat puluh kios menjual kopi susu Rp16.000 per gelas, dan setiap hari 7.200 gelas terjual. Di sub-bab 3.5, keadaan ini disebut efisien. Tetapi setiap malam, petugas kebersihan stasiun mengangkut berkarung-karung gelas plastik bekas, dan sebagian berakhir di tempat pembuangan sampah di pinggir kota, dekat rumah warga.',
      ),
      p(
        'Dimas teringat catatan di akhir sub-bab 3.5. Kesimpulan efisien itu hanya memperhitungkan biaya yang ditanggung kios dan nilai yang dirasakan pembeli. Biaya mengangkut, memilah, dan menimbun gelas plastik tidak dibayar oleh kios maupun pembeli, tetapi tetap ada dan ditanggung orang lain. Sub-bab ini menghitung akibatnya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Biaya Rp2.000 per gelas untuk membersihkan dan menimbun sampah gelas plastik adalah angka rekaan. Permintaan dan biaya kios sama dengan keseimbangan jangka panjang pujasera di Bab 3. Fakta tentang asap rokok di studi kasus berasal dari catatan Bank Dunia April 2019 yang juga dipakai di sub-bab 4.1 dan 5.4 Pengantar.',
      ),

      terms(
        {
          term: 'eksternalitas (externality)',
          meaning:
            'Akibat sebuah transaksi pada pihak lain yang tidak ikut bertransaksi, yang tidak dibayar atau dibayarkan lewat harga. Contohnya sampah gelas plastik yang harus diangkut petugas kebersihan setelah kopi dibeli dan diminum.',
        },
        {
          term: 'eksternalitas negatif (negative externality)',
          meaning:
            'Eksternalitas berupa biaya bagi pihak lain. Contohnya asap pemanggang kopi yang masuk ke rumah tetangga, atau knalpot motor yang dihirup pejalan kaki.',
        },
        {
          term: 'biaya pribadi (private cost)',
          meaning:
            'Biaya yang ditanggung pihak yang membuat atau menjual barang. Contohnya Rp16.000 per gelas yang ditanggung kios untuk bahan, upah, sewa, dan laba normal.',
        },
        {
          term: 'biaya luar (external cost)',
          meaning:
            'Bagian biaya yang ditanggung pihak di luar transaksi. Contohnya Rp2.000 per gelas untuk mengangkut dan menimbun sampah gelas plastik.',
        },
        {
          term: 'biaya sosial (social cost)',
          meaning:
            'Seluruh biaya membuat sebuah barang bagi masyarakat, yaitu biaya pribadi ditambah biaya luar. Contohnya Rp16.000 ditambah Rp2.000, yaitu Rp18.000 per gelas.',
        },
      ),

      h2('1. Biaya yang tidak masuk ke harga'),
      p(
        'Di Bab 3, persaingan membuat harga sama dengan biaya kios, dan setiap gelas yang dinilai pembeli lebih tinggi daripada biayanya benar-benar dibuat. Kesimpulan itu bergantung pada satu anggapan yang jarang disebut, yaitu semua biaya membuat segelas kopi ditanggung kios. Gelas plastik mematahkan anggapan itu. Setelah kopinya habis, gelasnya masih menimbulkan biaya bagi petugas kebersihan, bagi warga di dekat tempat pembuangan, dan bagi sungai yang mungkin menampungnya.',
      ),
      p(
        'Biaya seperti ini nyata, tetapi tidak ada yang membayarnya di dalam transaksi. Pembeli membayar Rp16.000 kepada kios, kios membayar bahan dan barista, dan transaksi selesai. Akibat pada pihak di luar transaksi seperti ini disebut eksternalitas. Contohnya ada di mana-mana, dari knalpot motor, musik keras tetangga, asap rokok di ruang tunggu, sampai limbah pabrik yang dibuang ke sungai.',
      ),

      h2('2. Biaya pribadi dan biaya sosial'),
      p(
        'Untuk melihat akibatnya, pisahkan dua macam biaya. Biaya pribadi adalah biaya yang ditanggung kios, Rp16.000 per gelas. Misalkan biaya mengangkut dan menimbun satu gelas plastik bekas, yang ditanggung orang lain, sebesar Rp2.000. Biaya sosial, yaitu seluruh biaya bagi masyarakat, adalah jumlah keduanya.',
      ),
      code(
        'text',
        `
        biaya pribadi per gelas = Rp16.000, ditanggung kios
        biaya luar per gelas    = Rp2.000, ditanggung orang lain
        biaya sosial per gelas  = Rp16.000 + Rp2.000 = Rp18.000
        `,
        { caption: 'Biaya segelas kopi susu bagi kios dan bagi masyarakat. Angkanya ilustrasi.' },
      ),

      h2('3. Pasar membuat terlalu banyak'),
      p(
        'Kios hanya melihat biaya pribadinya, jadi pasar tetap menjual 7.200 gelas pada Rp16.000, sama seperti di Bab 3. Bagi masyarakat secara keseluruhan, segelas kopi baru layak dibuat bila pembelinya menilainya paling sedikit Rp18.000, karena itulah seluruh biayanya. Permintaan `Qd = 16.800 - 600P` menunjukkan bahwa pada harga Rp18.000 hanya 6.000 gelas yang dibeli.',
      ),
      code(
        'text',
        `
        jumlah pasar              = 16.800 - 600 × 16 = 7.200 gelas
        jumlah terbaik masyarakat = 16.800 - 600 × 18 = 6.000 gelas
        kelebihan                 = 7.200 - 6.000 = 1.200 gelas sehari
        `,
        { caption: 'Jumlah pasar dan jumlah terbaik bagi masyarakat. Angkanya ilustrasi.' },
      ),
      p(
        'Gelas ke-6.001 sampai ke-7.200 dinilai pembelinya di antara Rp16.000 dan Rp18.000. Pembeli dan kios sama-sama untung dari transaksi itu, tetapi masyarakat rugi, karena nilainya lebih kecil daripada seluruh biaya yang ditimbulkannya. Pasar dengan eksternalitas negatif membuat terlalu banyak.',
      ),

      h2('4. Deadweight loss dari eksternalitas'),
      p(
        'Kerugian dari 1.200 gelas yang berlebih bisa dihitung seperti deadweight loss di Pengantar Bab 5. Untuk gelas pertama yang berlebih, nilai bagi pembeli hampir Rp18.000, jadi kerugiannya hampir nol. Untuk gelas ke-7.200, nilainya hanya Rp16.000, jadi kerugiannya Rp2.000. Rata-ratanya Rp1.000 per gelas.',
      ),
      code(
        'text',
        `
        deadweight loss = 1/2 × 1.200 gelas × Rp2.000 = Rp1.200.000 sehari
        `,
        { caption: 'Deadweight loss karena biaya luar gelas plastik. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/eksternalitas-negatif.png',
        'Diagram dengan jumlah gelas per hari di sumbu datar dan rupiah per gelas dalam ribu di sumbu tegak. Garis biru permintaan turun dari 28. Garis oranye mendatar pada 16 adalah biaya yang ditanggung kios, dan garis putus hitam pada 18 adalah biaya bagi masyarakat termasuk sampah. Pasar berada di 7.200 gelas pada garis oranye, sedangkan jumlah terbaik bagi masyarakat di 6.000 gelas pada garis putus. Segitiga berarsir di antara kedua garis dan permintaan, dari 6.000 sampai 7.200 gelas, adalah deadweight loss Rp1.200.000.',
        640,
        440,
        'Pasar mengikuti biaya kios, sedangkan masyarakat menanggung biaya yang lebih tinggi. Diagram digambar dengan matplotlib dari hitungan di atas.',
      ),
      p(
        'Perhatikan bahwa deadweight loss jauh lebih kecil daripada seluruh biaya luar. Tabel berikut menghitung nilai bagi pembeli dikurangi seluruh biaya, untuk jumlah pasar dan jumlah terbaik.',
      ),
      table(
        [
          'Jumlah gelas',
          'Nilai bagi pembeli',
          'Biaya kios',
          'Biaya luar',
          'Selisih bagi masyarakat',
        ],
        [
          ['7.200', 'Rp158.400.000', 'Rp115.200.000', 'Rp14.400.000', 'Rp28.800.000'],
          ['6.000', 'Rp138.000.000', 'Rp96.000.000', 'Rp12.000.000', 'Rp30.000.000'],
        ],
        'Nilai bagi pembeli adalah luas di bawah kurva permintaan sampai jumlah itu. Angkanya ilustrasi.',
      ),
      p(
        'Pada jumlah terbaik pun, biaya luar masih Rp12.000.000 sehari. Tujuannya bukan nol sampah, melainkan jumlah ketika setiap gelas yang dibuat bernilai paling sedikit sebesar seluruh biayanya. Selisih antara kedua baris, Rp1.200.000, sama dengan deadweight loss tadi.',
      ),

      h2('5. Kenapa pasar tidak membereskannya sendiri'),
      p(
        'Tidak ada pihak dalam transaksi yang punya alasan untuk mengurangi gelas. Pembeli membayar Rp16.000 dan pulang. Kios tidak menanggung biaya sampahnya. Warga di dekat tempat pembuangan menanggung biayanya, tetapi tidak ikut bertransaksi dan tidak punya cara mudah untuk menuntut ganti dari ribuan pembeli kopi. Masalahnya juga menyangkut hak. Siapa yang berhak atas lingkungan yang bersih di sekitar tempat pembuangan, dan siapa yang harus membayar bila hak itu dilanggar?',
      ),
      p(
        'Kalau pihaknya hanya sedikit, misalnya satu pemanggang kopi dan satu tetangga, mereka mungkin bisa berunding sendiri. Kalau pihaknya ribuan, perundingan hampir mustahil. Sub-bab 7.3 membahas pilihan yang tersedia, dari perundingan sampai pajak.',
      ),

      h2('6. Eksternalitas dari produksi dan dari konsumsi'),
      p(
        'Eksternalitas bisa muncul saat barang dibuat atau saat barang dipakai. Asap pemanggang kopi dan limbah pabrik muncul saat produksi, sedangkan asap rokok di ruang tunggu dan musik keras tetangga muncul saat konsumsi. Gelas plastik di pujasera termasuk yang kedua, karena biayanya baru muncul setelah kopi diminum dan gelasnya dibuang.',
      ),
      p(
        'Untuk hitungan di sub-bab ini, asalnya tidak mengubah hasil. Yang penting adalah ada biaya per gelas yang tidak ditanggung pembeli maupun kios. Asalnya baru penting ketika memilih obat. Biaya dari produksi biasanya paling mudah dikenakan pada pabrik atau penjual, sedangkan biaya dari konsumsi bisa dikenakan pada penjual, pada pembeli, atau lewat aturan tentang tempat dan cara memakai barang itu, seperti larangan merokok di ruang tertutup. Sub-bab 7.3 membahas pilihan-pilihan itu.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan hitungan dinas kebersihan menunjukkan biaya luar segelas plastik ternyata Rp4.000, bukan Rp2.000. Berapa jumlah terbaik bagi masyarakat, berapa gelas yang berlebih, dan berapa deadweight loss pasar?',
      ),
      code(
        'text',
        `
        biaya sosial            = Rp16.000 + Rp4.000 = Rp20.000
        jumlah terbaik          = 16.800 - 600 × 20 = 4.800 gelas
        kelebihan               = 7.200 - 4.800 = 2.400 gelas
        deadweight loss         = 1/2 × 2.400 × Rp4.000 = Rp4.800.000 sehari
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Biaya luar dua kali lipat membuat deadweight loss empat kali lipat, dari Rp1.200.000 menjadi Rp4.800.000, karena tinggi dan lebar segitiganya sama-sama dua kali lipat. Pola yang sama muncul untuk pajak di sub-bab 5.4 Pengantar.',
      ),

      h2('Rangkuman'),
      ul(
        'Eksternalitas adalah akibat sebuah transaksi pada pihak lain yang tidak ikut bertransaksi dan tidak tercermin di harga.',
        'Biaya sosial adalah biaya pribadi ditambah biaya luar yang ditanggung orang lain.',
        'Dengan eksternalitas negatif, pasar mengikuti biaya pribadi dan membuat lebih banyak daripada jumlah terbaik bagi masyarakat.',
        'Deadweight loss eksternalitas hanya datang dari jumlah yang berlebih, bukan dari seluruh biaya luar, sehingga jumlah terbaik biasanya bukan nol.',
        'Pasar sulit membereskannya sendiri bila pihak yang terkena banyak dan haknya tidak jelas.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Di akhir sub-bab 5.4 Pengantar, hitungan surplus cukai rokok sengaja belum memasukkan biaya kesehatan. Catatan Bank Dunia April 2019 tentang pajak tembakau memberi bahan untuk melanjutkannya. Catatan itu, mengutip WHO, menyebut lebih dari 7 juta orang meninggal setiap tahun karena tembakau. Sebagian besar kematian itu akibat penggunaan tembakau secara langsung, sedangkan hampir 10 persen adalah orang yang tidak merokok tetapi terpapar asap rokok orang lain.',
      ),
      p(
        'Bagi ekonom, perbedaan itu penting. Bahaya rokok bagi perokok sendiri bukan eksternalitas, karena ditanggung oleh orang yang membuat keputusan membeli, walaupun sub-bab 1.5 tentang ekonomi perilaku mengingatkan bahwa keputusan seperti itu tidak selalu ditimbang dengan baik. Bahaya bagi orang yang menghirup asap rokok orang lain adalah eksternalitas negatif dalam arti sub-bab ini, karena ditanggung pihak yang tidak ikut membeli.',
      ),
      p(
        'Catatan Bank Dunia itu juga memberi gambaran besarnya untuk satu negara. Di Amerika Serikat, menurut catatan itu, penyakit akibat merokok menimbulkan biaya lebih dari 300 miliar dolar AS setiap tahun, termasuk hampir 170 miliar dolar AS untuk perawatan langsung orang dewasa dan lebih dari 156 miliar dolar AS kehilangan produktivitas. Dari kehilangan produktivitas itu, 5,6 miliar dolar AS disebut akibat paparan asap rokok orang lain. Catatan itu menyebut pajak tembakau sebagai salah satu cara mengurangi risiko kesehatan dari asap rokok orang lain, dan sub-bab 7.3 membahas logika pajak seperti itu.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Eksternalitas sering dicampur dengan semua kerugian yang ditimbulkan sebuah barang.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Semua kerugian akibat sebuah barang adalah eksternalitas"',
            'Kerugiannya sama-sama nyata',
            'Eksternalitas hanya biaya yang ditanggung pihak di luar transaksi. Bahaya rokok bagi perokok sendiri bukan eksternalitas, sedangkan asap yang dihirup orang lain adalah eksternalitas',
          ],
          [
            '"Jumlah sampah yang terbaik adalah nol"',
            'Sampah selalu merugikan',
            'Pada 6.000 gelas, biaya luar masih Rp12.000.000 sehari, tetapi gelas-gelas itu dinilai pembeli lebih tinggi daripada seluruh biayanya',
          ],
          [
            '"Pasar yang bersaing pasti efisien"',
            'Begitulah kesimpulan Bab 3',
            'Kesimpulan Bab 3 hanya berlaku bila semua biaya ditanggung penjual dan semua manfaat dinikmati pembeli. Dengan biaya luar Rp2.000, pasar membuat 1.200 gelas terlalu banyak',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung eksternalitas biasanya terjadi karena biaya yang dipakai keliru.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyamakan deadweight loss dengan seluruh biaya luar',
            'Biaya luar Rp14.400.000 terlihat seluruhnya sebagai kerugian',
            'Deadweight loss hanya dari 1.200 gelas yang berlebih, yaitu Rp1.200.000. Biaya luar dari 6.000 gelas pertama sebanding dengan manfaatnya',
          ],
          [
            'Mencari jumlah terbaik dengan biaya pribadi',
            'Biaya pribadi adalah biaya yang tercatat di pembukuan kios',
            'Jumlah terbaik bagi masyarakat dicari dari biaya sosial Rp18.000, sehingga hasilnya 6.000 gelas, bukan 7.200 gelas',
          ],
          [
            'Mengira harga yang dibayar pembeli sudah memuat seluruh biaya',
            'Harga biasanya mencerminkan biaya',
            'Harga Rp16.000 hanya mencerminkan biaya kios. Rp2.000 per gelas ditanggung petugas kebersihan dan warga di sekitar tempat pembuangan',
          ],
        ],
      ),

      references(
        {
          label: '12.1 The Economics of Pollution',
          href: 'https://openstax.org/books/principles-economics-3e/pages/12-1-the-economics-of-pollution',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang eksternalitas negatif',
        },
        {
          label:
            'Is Tobacco Taxation Regressive? Evidence on Public Health, Domestic Resource Mobilization, and Equity Improvements',
          href: 'https://documents1.worldbank.org/curated/en/893811554737147697/pdf/Is-Tobacco-Taxation-Regressive-Evidence-on-Public-Health-Domestic-Resource-Mobilization-and-Equity-Improvements.pdf',
          source: 'World Bank, April 2019',
          note: 'Kematian akibat asap rokok orang lain dan biaya merokok di Amerika Serikat',
        },
      ),
    ],
  ),

  written(
    'eksternalitas-positif',
    'Eksternalitas Positif',
    11,
    'Manfaat yang dinikmati orang di luar transaksi, perbedaan manfaat pribadi dan manfaat sosial, kenapa pasar membuat terlalu sedikit barang yang menimbulkan manfaat seperti itu, subsidi sebagai obatnya beserta siapa yang menikmatinya, dan teori Paul Romer tentang riset yang kurang dilakukan pasar.',
    [
      p(
        'Klinik kampus menawarkan vaksin flu seharga Rp150.000. Dimas menimbang-nimbang. Uang itu cukup untuk delapan gelas kopi susu Rp18.000 di kantin kampus, padahal ia jarang sakit. Tetapi minggu depan ujian, dan sakit flu seminggu bisa membuatnya tertinggal. Ia memutuskan nilainya bagi dirinya sedikit di bawah Rp150.000, jadi ia tidak jadi divaksin.',
      ),
      p(
        'Sari protes. "Kamu cuma menghitung untukmu sendiri. Kalau kamu divaksin, teman sekamarmu dan aku juga lebih kecil kemungkinannya tertular." Dimas terdiam. Manfaat itu memang tidak masuk ke hitungannya, karena ia tidak dibayar oleh teman-temannya untuk divaksin. Sub-bab ini membahas kebalikan dari sub-bab 7.1, yaitu manfaat yang dinikmati orang lain.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Permintaan vaksin flu di kampus Dimas, biayanya Rp150.000, dan manfaat Rp50.000 bagi orang lain setiap ada satu mahasiswa yang divaksin adalah angka rekaan. Teori Paul Romer di studi kasus berasal dari penjelasan populer Nobel Ekonomi 2018.',
      ),

      terms(
        {
          term: 'eksternalitas positif (positive externality)',
          meaning:
            'Eksternalitas berupa manfaat bagi pihak lain yang tidak ikut bertransaksi dan tidak membayar. Contohnya teman sekamar yang lebih kecil kemungkinannya tertular flu karena seseorang divaksin.',
        },
        {
          term: 'manfaat pribadi (private benefit)',
          meaning:
            'Manfaat yang dinikmati pembeli sendiri, yang tercermin dalam kesediaannya membayar. Contohnya nilai vaksin bagi Dimas karena ia tidak jadi sakit saat ujian.',
        },
        {
          term: 'manfaat sosial (social benefit)',
          meaning:
            'Seluruh manfaat sebuah barang bagi masyarakat, yaitu manfaat pribadi ditambah manfaat bagi orang lain. Contohnya nilai vaksin bagi Dimas ditambah Rp50.000 bagi orang-orang di sekitarnya.',
        },
        {
          term: 'subsidi Pigou (Pigouvian subsidy)',
          meaning:
            'Bantuan per unit sebesar manfaat bagi orang lain, supaya pembeli ikut menghitung manfaat itu. Nama Pigou berasal dari ekonom Inggris Arthur Pigou. Contohnya potongan Rp50.000 untuk setiap mahasiswa yang divaksin.',
        },
        {
          term: 'limpahan pengetahuan (knowledge spillover)',
          meaning:
            'Pengetahuan baru yang bisa dipakai orang lain selain penemunya, tanpa penemunya mendapat bayaran penuh. Contohnya cara meracik kopi yang lebih hemat yang lalu ditiru kedai-kedai lain.',
        },
      ),

      h2('1. Manfaat yang dinikmati orang lain'),
      p(
        'Di sub-bab 7.1, sebagian biaya ditanggung orang di luar transaksi. Di sini sebaliknya, sebagian manfaat dinikmati orang di luar transaksi. Mahasiswa yang divaksin tidak hanya melindungi dirinya, tetapi juga mengurangi peluang flu menyebar ke teman kuliah, teman sekamar, dan keluarganya. Mereka menikmati manfaat itu tanpa membayar apa pun.',
      ),
      p(
        'Contoh lain mudah ditemukan. Tetangga yang merawat taman di depan rumahnya membuat lingkungan lebih asri bagi semua yang lewat. Pendidikan membuat seseorang lebih produktif, dan manfaatnya bisa ikut dirasakan rekan kerja dan tetangga yang belajar darinya. Penemuan cara baru membuat kopi yang lebih hemat bisa ditiru kedai lain. Semuanya adalah eksternalitas positif.',
      ),

      h2('2. Manfaat pribadi dan manfaat sosial'),
      p(
        'Dalam ilustrasi ini, permintaan vaksin flu di kampus Dimas adalah `Qd = 6.000 - 20P`, dengan `P` dalam ribu rupiah. Permintaan ini hanya mencerminkan manfaat pribadi, karena itulah yang ditimbang setiap mahasiswa. Misalkan setiap mahasiswa yang divaksin memberi manfaat Rp50.000 bagi orang-orang di sekitarnya. Manfaat sosial setiap mahasiswa adalah manfaat pribadinya ditambah Rp50.000, sehingga garisnya bergeser naik Rp50.000.',
      ),
      code(
        'text',
        `
        manfaat pribadi : Q = 6.000 - 20P
        manfaat sosial  : Q = 6.000 - 20 × (P - 50) = 7.000 - 20P
        `,
        {
          caption:
            'Permintaan vaksin dari sisi pribadi dan dari sisi masyarakat. Angkanya ilustrasi.',
        },
      ),

      h2('3. Pasar membuat terlalu sedikit'),
      p(
        'Setiap vaksin berbiaya Rp150.000. Mahasiswa hanya membandingkan biaya itu dengan manfaat pribadinya, jadi pasar menghasilkan 3.000 mahasiswa yang divaksin. Bagi masyarakat, vaksin layak diberikan selama manfaat sosialnya paling sedikit Rp150.000, yaitu sampai 4.000 mahasiswa.',
      ),
      code(
        'text',
        `
        jumlah pasar          = 6.000 - 20 × 150 = 3.000 mahasiswa
        jumlah terbaik        = 7.000 - 20 × 150 = 4.000 mahasiswa
        deadweight loss       = 1/2 × 1.000 mahasiswa × Rp50.000 = Rp25.000.000
        `,
        { caption: 'Vaksin yang kurang diberikan. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/eksternalitas-positif.png',
        'Diagram dengan jumlah mahasiswa yang divaksin di sumbu datar dan ribu rupiah per mahasiswa di sumbu tegak. Garis biru manfaat bagi yang divaksin turun dari 300 ke nol pada 6.000 mahasiswa. Garis biru putus-putus manfaat bagi masyarakat berada 50 lebih tinggi dan turun dari 350 ke nol pada 7.000 mahasiswa. Garis oranye mendatar pada 150 adalah biaya per vaksin. Pasar berada di 3.000 mahasiswa, jumlah terbaik di 4.000 mahasiswa, dan segitiga berarsir di antara garis putus-putus dan garis biaya dari 3.000 sampai 4.000 adalah deadweight loss Rp25.000.000.',
        640,
        440,
        'Pasar mengikuti manfaat pribadi, sehingga lebih sedikit mahasiswa yang divaksin daripada yang terbaik bagi masyarakat. Diagram digambar dengan matplotlib dari hitungan di atas.',
      ),
      p(
        'Seribu mahasiswa, termasuk Dimas, tidak divaksin walaupun manfaat vaksin bagi masyarakat lebih besar daripada biayanya. Kerugiannya adalah deadweight loss Rp25.000.000, dengan bentuk segitiga yang sama dengan sub-bab 7.1 tetapi di sisi yang berlawanan.',
      ),

      h2('4. Subsidi sebagai obat'),
      p(
        'Kalau eksternalitas negatif dikoreksi dengan pajak, eksternalitas positif dikoreksi dengan subsidi. Misalkan kampus memberi potongan Rp50.000 untuk setiap mahasiswa yang divaksin, persis sebesar manfaat bagi orang lain. Mahasiswa kini membayar Rp100.000, dan pada harga itu permintaan pribadinya sama dengan jumlah terbaik.',
      ),
      code(
        'text',
        `
        harga yang dibayar mahasiswa = Rp150.000 - Rp50.000 = Rp100.000
        jumlah                       = 6.000 - 20 × 100 = 4.000 mahasiswa
        biaya subsidi                = 4.000 × Rp50.000 = Rp200.000.000
        dinikmati 3.000 mahasiswa yang tetap akan divaksin = 3.000 × Rp50.000 = Rp150.000.000
        `,
        { caption: 'Subsidi Pigou untuk vaksin flu. Angkanya ilustrasi.' },
      ),
      p(
        'Subsidi mencapai jumlah terbaik, tetapi biayanya besar. Dari Rp200.000.000, sebesar Rp150.000.000 dinikmati 3.000 mahasiswa yang sebenarnya akan divaksin tanpa subsidi. Karena itu pembuat kebijakan sering mencari cara yang lebih tepat sasaran, misalnya memberi vaksin gratis hanya untuk kelompok yang paling mungkin menulari orang lain, atau mewajibkan vaksin untuk penghuni asrama.',
      ),

      h2('5. Pendidikan, riset, dan penemuan'),
      p(
        'Eksternalitas positif yang paling besar dampaknya bagi perekonomian adalah pengetahuan. Penemu cara baru hanya menerima sebagian manfaat penemuannya, karena orang lain bisa meniru dan memakainya. Akibatnya, menurut logika sub-bab ini, pasar melakukan riset lebih sedikit daripada yang terbaik bagi masyarakat. Paten di sub-bab 4.1 adalah salah satu jawaban negara, yaitu memberi penemu monopoli sementara supaya ia bisa memperoleh kembali biaya risetnya. Subsidi riset dan pendanaan sekolah adalah jawaban lainnya.',
      ),

      h2('6. Tidak semua manfaat layak disubsidi'),
      p(
        'Hampir setiap kegiatan bisa diklaim bermanfaat bagi orang lain. Pemilik kedai bisa berkata kedainya membuat jalan lebih ramai dan aman, dan pengusaha mana pun bisa berkata usahanya membuka lapangan kerja. Kalau setiap klaim seperti itu dibalas subsidi, anggaran negara cepat habis dan banyak subsidi jatuh ke kegiatan yang akan tetap berjalan tanpa subsidi.',
      ),
      p(
        'Karena itu ekonom mengajukan tiga pertanyaan sebelum mendukung subsidi Pigou. Pertama, apakah manfaatnya benar-benar dinikmati orang di luar transaksi, bukan oleh pembelinya sendiri. Kedua, seberapa besar manfaat itu per unit, karena subsidi yang tepat sebesar manfaat itu, tidak lebih. Ketiga, apakah ada cara yang lebih murah untuk mencapai jumlah terbaik, misalnya kewajiban atau bantuan yang hanya diberikan kepada kelompok tertentu. Pada vaksin flu, jawaban ketiga sering berupa vaksin gratis untuk kelompok yang paling rentan menularkan, bukan potongan harga untuk semua orang.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan penelitian dinas kesehatan menunjukkan manfaat bagi orang lain dari satu mahasiswa yang divaksin sebesar Rp100.000. Biaya vaksin tetap Rp150.000. Berapa jumlah terbaik, berapa deadweight loss pasar, dan berapa biaya subsidi Pigou yang dibutuhkan?',
      ),
      code(
        'text',
        `
        manfaat sosial  : Q = 6.000 - 20 × (P - 100) = 8.000 - 20P
        jumlah terbaik  = 8.000 - 20 × 150 = 5.000 mahasiswa
        deadweight loss = 1/2 × 2.000 × Rp100.000 = Rp100.000.000
        biaya subsidi   = 5.000 × Rp100.000 = Rp500.000.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Dengan manfaat luar yang lebih besar, jarak antara pasar dan jumlah terbaik melebar menjadi 2.000 mahasiswa, dan deadweight loss empat kali lipat. Subsidinya juga jauh lebih mahal, sehingga pertanyaan tentang cara memberi bantuan yang tepat sasaran makin penting.',
      ),

      h2('Rangkuman'),
      ul(
        'Eksternalitas positif adalah manfaat bagi pihak di luar transaksi yang tidak membayar untuk manfaat itu.',
        'Manfaat sosial adalah manfaat pribadi ditambah manfaat bagi orang lain.',
        'Dengan eksternalitas positif, pasar mengikuti manfaat pribadi dan menghasilkan lebih sedikit daripada jumlah terbaik bagi masyarakat.',
        'Subsidi sebesar manfaat bagi orang lain bisa mencapai jumlah terbaik, tetapi sebagian besar subsidi bisa dinikmati orang yang akan membeli tanpa subsidi.',
        'Pengetahuan dan riset adalah contoh penting, dan paten serta subsidi riset adalah dua jawaban negara.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Hadiah Nobel Ekonomi 2018 diberikan kepada William Nordhaus dan Paul Romer. Penjelasan populernya menyebut bahwa kedua pemenang menyoroti limpahan bagi masyarakat, yaitu akibat bagi orang lain yang tidak diperhitungkan oleh penemu atau pencemar. Ekonom menyebut limpahan seperti itu eksternalitas. Bagian Nordhaus tentang iklim dibahas di sub-bab 7.3, sedangkan bagian Romer tentang pengetahuan termasuk eksternalitas positif.',
      ),
      p(
        'Romer mengembangkan teori pertumbuhan endogen, yaitu pertumbuhan yang didorong oleh ide-ide baru yang dihasilkan secara sengaja di dalam perekonomian. Menurut penjelasan Nobel itu, ide berbeda dari mesin atau insinyur. Satu mesin hanya bisa dipakai di satu pabrik pada satu waktu, sedangkan satu ide bisa dipakai banyak orang sekaligus tanpa berkurang. Penjelasan itu juga menyebut bahwa pengetahuan baru dari riset pada prinsipnya bisa bermanfaat bagi pengusaha dan penemu di mana pun di dunia, sekarang maupun di masa depan.',
      ),
      p(
        'Kesimpulannya persis seperti vaksin flu tadi. Menurut penjelasan Nobel, pasar umumnya tidak memberi imbalan penuh kepada pencipta pengetahuan baru atas seluruh manfaat penemuannya, sehingga riset dan pengembangan yang dilakukan terlalu sedikit selama pengetahuan baru itu bermanfaat bagi masyarakat. Romer menunjukkan bahwa kekurangan ini perlu diatasi dengan campur tangan pemerintah yang dirancang baik, seperti subsidi riset dan aturan paten. Aturan paten, menurut penjelasan itu, harus menyeimbangkan dorongan untuk menciptakan ide baru dengan kemampuan orang lain untuk memakainya, dengan membatasi hak monopoli penemu dalam waktu dan wilayah. Itulah logika di balik batas 20 tahun di Undang-Undang Paten yang dibahas di sub-bab 4.1.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Eksternalitas positif sering dianggap tidak perlu dipikirkan karena tidak merugikan siapa pun.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Eksternalitas positif tidak menimbulkan masalah"',
            'Orang lain justru diuntungkan',
            'Masalahnya ada di jumlah. Pasar hanya menghasilkan 3.000 mahasiswa yang divaksin, padahal yang terbaik bagi masyarakat 4.000, dan kerugiannya Rp25.000.000',
          ],
          [
            '"Subsidi hanya dinikmati orang yang tadinya tidak mampu membeli"',
            'Subsidi dimaksudkan untuk menambah pembeli',
            'Dari subsidi Rp200.000.000, sebesar Rp150.000.000 dinikmati 3.000 mahasiswa yang akan divaksin tanpa subsidi',
          ],
          [
            '"Paten murni merugikan masyarakat"',
            'Paten menciptakan monopoli',
            'Tanpa perlindungan, penemu tidak menerima imbalan atas manfaat yang dinikmati peniru, dan riset menjadi terlalu sedikit. Paten adalah pertukaran yang dibatasi waktu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan di sub-bab ini biasanya terjadi saat arah pergeseran garis tertukar.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menggeser garis biaya, bukan garis manfaat',
            'Di sub-bab 7.1 yang bergeser adalah biaya',
            'Pada eksternalitas positif, yang bertambah adalah manfaat. Garis manfaat sosial berada Rp50.000 di atas garis permintaan pribadi',
          ],
          [
            'Menghitung biaya subsidi hanya untuk mahasiswa tambahan',
            'Mahasiswa tambahan yang menjadi tujuan subsidi',
            'Potongan diberikan kepada setiap mahasiswa yang divaksin, yaitu 4.000 orang, sehingga biayanya Rp200.000.000, bukan 1.000 dikali Rp50.000',
          ],
          [
            'Mengira manfaat pribadi dan manfaat sosial sama karena yang divaksin juga orang',
            'Masyarakat terdiri dari orang-orang seperti Dimas',
            'Manfaat pribadi hanya yang dinikmati Dimas. Manfaat bagi teman sekamarnya tidak masuk ke keputusan Dimas',
          ],
        ],
      ),

      references(
        {
          label: '13.1 Investments in Innovation',
          href: 'https://openstax.org/books/principles-economics-3e/pages/13-1-investments-in-innovation',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang eksternalitas positif dan riset',
        },
        {
          label: 'The Prize in Economic Sciences 2018, Popular science background',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2018/popular-information/',
          source: 'NobelPrize.org',
          note: 'Limpahan pengetahuan dan riset yang kurang dilakukan pasar menurut Paul Romer',
        },
      ),
    ],
  ),

  written(
    'pajak-pigou-dan-pajak-karbon',
    'Pajak Pigou dan Pajak Karbon',
    13,
    'Pajak Pigou yang membuat penjual menanggung biaya luar dan mengembalikan jumlah terbaik bagi masyarakat, kenapa larangan dan kuota tidak selalu lebih baik, perundingan menurut Ronald Coase dan biaya transaksi, pilihan antara pajak dan perdagangan emisi, sulitnya menentukan besar pajak, serta rekomendasi William Nordhaus dan pajak karbon dalam Undang-Undang Harmonisasi Peraturan Perpajakan.',
    [
      p(
        'Pengelola stasiun menerima keluhan dari dinas kebersihan kota tentang sampah gelas plastik dari pujasera. Dalam rapat, tiga usulan muncul. Pertama, larang gelas plastik sama sekali. Kedua, batasi seluruh pujasera hanya boleh memakai 6.000 gelas plastik sehari lewat izin. Ketiga, pungut Rp2.000 untuk setiap gelas plastik yang dipakai, lalu serahkan uangnya kepada dinas kebersihan.',
      ),
      p(
        'Bu Rina, yang diundang sebagai wakil pedagang, diminta memberi pendapat. Sub-bab ini membandingkan ketiga usulan itu dengan angka sub-bab 7.1, lalu melihat bagaimana logika yang sama dipakai untuk masalah yang jauh lebih besar, yaitu emisi karbon dan perubahan iklim.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pungutan gelas plastik, rapat di stasiun, dan pemanggang kopi di bagian 3 adalah ilustrasi dengan angka sub-bab 7.1. Pajak karbon di studi kasus dikutip dari Undang-Undang Nomor 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan, rekomendasi William Nordhaus dari penjelasan populer Nobel Ekonomi 2018, dan gagasan Ronald Coase dari siaran pers Nobel Ekonomi 1991.',
      ),

      terms(
        {
          term: 'pajak Pigou (Pigouvian tax)',
          meaning:
            'Pajak per unit sebesar biaya luar yang ditimbulkan unit itu, supaya pihak yang bertransaksi ikut menanggung biaya yang tadinya ditanggung orang lain. Namanya dari ekonom Inggris Arthur Pigou. Contohnya pungutan Rp2.000 per gelas plastik.',
        },
        {
          term: 'menginternalisasi eksternalitas (internalizing an externality)',
          meaning:
            'Membuat pihak yang bertransaksi ikut menanggung atau menikmati akibat transaksinya pada orang lain. Contohnya pungutan yang membuat kios menghitung biaya sampah sebagai bagian dari biayanya sendiri.',
        },
        {
          term: 'hak kepemilikan (property rights)',
          meaning:
            'Hak yang jelas atas sesuatu, yang menentukan siapa harus meminta izin atau membayar kepada siapa. Contohnya hak tetangga atas udara bersih di rumahnya, atau hak sebuah usaha untuk mengeluarkan asap.',
        },
        {
          term: 'biaya transaksi (transaction cost)',
          meaning:
            'Biaya untuk mencari pihak lain, berunding, membuat perjanjian, dan memastikan perjanjian itu dijalankan. Contohnya biaya mengumpulkan ribuan pembeli kopi untuk berunding dengan warga di dekat tempat pembuangan sampah.',
        },
        {
          term: 'perdagangan emisi (emissions trading)',
          meaning:
            'Cara mengendalikan pencemaran dengan menetapkan batas jumlah emisi, membagi izin emisi sebanyak batas itu, lalu membiarkan izin diperjualbelikan. Contohnya pasar karbon tempat perusahaan yang berhasil mengurangi emisi bisa menjual sisa izinnya.',
        },
        {
          term: 'karbon dioksida ekuivalen (carbon dioxide equivalent)',
          meaning:
            'Satuan yang menyamakan berbagai gas rumah kaca dengan jumlah karbon dioksida yang dampak pemanasannya setara, ditulis CO2e. Contohnya tarif pajak karbon dalam rupiah per kilogram karbon dioksida ekuivalen.',
        },
      ),

      h2('1. Membuat kios menanggung biaya luar'),
      p(
        'Mulai dari usulan ketiga. Dengan pungutan Rp2.000 per gelas plastik, setiap gelas kini berbiaya Rp18.000 bagi kios, sama dengan biaya sosialnya. Dalam jangka panjang, persaingan mendorong harga ke biaya kios yang baru, Rp18.000, dan pada harga itu pembeli hanya membeli 6.000 gelas. Jumlah itu tepat sama dengan jumlah terbaik bagi masyarakat di sub-bab 7.1.',
      ),
      code(
        'text',
        `
        biaya kios setelah pungutan = Rp16.000 + Rp2.000 = Rp18.000 per gelas
        harga jangka panjang         = Rp18.000
        jumlah                       = 16.800 - 600 × 18 = 6.000 gelas
        penerimaan pungutan          = 6.000 × Rp2.000 = Rp12.000.000 sehari
        `,
        { caption: 'Pungutan Pigou di pujasera. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/pajak-pigou.png',
        'Diagram dengan jumlah gelas per hari di sumbu datar dan rupiah per gelas dalam ribu di sumbu tegak. Garis biru permintaan turun dari 28. Garis oranye pada 16 adalah biaya yang ditanggung kios dan garis putus hitam pada 18 adalah biaya bagi masyarakat. Dengan pungutan, harga naik ke Rp18.000 dan jumlahnya 6.000 gelas. Persegi panjang oranye muda di antara 16 dan 18, dari nol sampai 6.000 gelas, adalah penerimaan pajak Rp12.000.000.',
        640,
        440,
        'Pungutan sebesar biaya luar membuat harga sama dengan biaya bagi masyarakat. Diagram digambar dengan matplotlib dari hitungan di atas.',
      ),
      p(
        'Kini hitung surplus bagi masyarakat. Penerimaan pungutan tidak hilang, karena berpindah ke dinas kebersihan, sedangkan biaya luar dari 6.000 gelas tetap ada.',
      ),
      code(
        'text',
        `
        surplus konsumen       = 1/2 × 6.000 × (Rp28.000 - Rp18.000) = Rp30.000.000
        penerimaan pungutan    = Rp12.000.000
        biaya luar             = 6.000 × Rp2.000 = Rp12.000.000
        jumlah bagi masyarakat = Rp30.000.000 + Rp12.000.000 - Rp12.000.000 = Rp30.000.000
        `,
        { caption: 'Surplus bagi masyarakat setelah pungutan. Angkanya ilustrasi.' },
      ),
      p(
        'Hasilnya Rp30.000.000, sama dengan baris jumlah terbaik di tabel sub-bab 7.1, sehingga deadweight loss Rp1.200.000 hilang. Bandingkan dengan sub-bab 5.4 Pengantar, ketika pajak justru menimbulkan deadweight loss. Bedanya, pasar di sana sudah efisien sebelum ada pajak, sedangkan pasar di sini membuat terlalu banyak. Pajak yang tepat memperbaiki kesalahan pasar, bukan menambah kesalahan baru. Pungutan juga mendorong kios mencari wadah lain yang biaya luarnya lebih kecil, karena setiap gelas plastik yang dihindari menghemat Rp2.000.',
      ),

      h2('2. Larangan dan kuota'),
      p(
        'Usulan pertama, larangan total, membuat jumlah gelas plastik menjadi nol, padahal jumlah terbaik 6.000. Kalau tidak ada wadah pengganti, larangan menghapus seluruh surplus kopi di pujasera. Larangan hanya tepat bila biaya luar sebuah barang lebih besar daripada nilainya bagi semua pembeli, seperti zat yang sangat beracun.',
      ),
      p(
        'Usulan kedua, kuota 6.000 gelas lewat izin, bisa mencapai jumlah yang sama dengan pungutan. Tetapi pengelola stasiun harus memutuskan siapa yang mendapat izin, dan kalau izin dibagi rata, kios yang pembelinya paling menghargai kopi tidak bisa menjual lebih banyak. Kalau izin boleh diperjualbelikan, kios yang paling membutuhkannya akan membeli dari kios lain, dan kuota itu berubah menjadi perdagangan emisi dalam bentuk kecil. Pungutan dan kuota sama-sama butuh informasi yang sama, yaitu besar biaya luar.',
      ),

      h2('3. Berunding tanpa pemerintah'),
      p(
        'Ronald Coase, pemenang Nobel Ekonomi 1991, menunjukkan cara lain melihat masalah ini. Bayangkan satu pemanggang kopi yang asapnya masuk ke rumah satu tetangga. Kerugian tetangga Rp300.000 sebulan, sedangkan filter asap berbiaya Rp200.000 sebulan. Hasilnya ternyata sama, siapa pun yang memegang hak.',
      ),
      code(
        'text',
        `
        kerugian tetangga karena asap = Rp300.000 sebulan
        biaya filter asap              = Rp200.000 sebulan

        bila tetangga berhak atas udara bersih:
          pemanggang memasang filter, karena Rp200.000 lebih murah daripada ganti rugi Rp300.000
        bila pemanggang berhak mengeluarkan asap:
          tetangga membayar antara Rp200.000 dan Rp300.000 supaya filter dipasang
        `,
        { caption: 'Perundingan antara satu pemanggang dan satu tetangga. Angkanya ilustrasi.' },
      ),
      p(
        'Dalam kedua keadaan, filter terpasang, karena itulah cara termurah menghilangkan kerugian Rp300.000. Yang berbeda hanya siapa membayar siapa. Siaran pers Nobel 1991 merumuskannya begini. Bila hak kepemilikan jelas, bisa dialihkan, dan biaya transaksi untuk mengalihkannya nol, pemakaian sumber daya tidak bergantung pada siapa yang semula memegang hak itu.',
      ),
      p(
        'Syaratnya berat. Di pujasera, pihaknya ribuan pembeli dan ratusan warga, sehingga biaya berunding jauh lebih besar daripada manfaatnya. Siaran pers yang sama menekankan bahwa biaya transaksi tidak pernah nol, dan justru biaya transaksi itulah yang menjelaskan banyak aturan dan lembaga dalam perekonomian. Ketika perundingan terlalu mahal, pajak dan aturan pemerintah mengambil alih.',
      ),

      h2('4. Pajak atau perdagangan emisi'),
      p(
        'Untuk pencemaran besar seperti emisi pabrik dan pembangkit listrik, dua alat pasar paling sering dibandingkan. Pajak menetapkan harga setiap unit emisi dan membiarkan jumlahnya menyesuaikan diri. Perdagangan emisi menetapkan jumlah emisi lewat batas dan izin, lalu membiarkan harga izin terbentuk di pasar. Kalau pembuat kebijakan tahu persis biaya luar dan biaya mengurangi emisi, keduanya bisa menghasilkan jumlah yang sama.',
      ),
      p(
        'Dalam kenyataan, informasi itu tidak pernah lengkap. Pajak memberi kepastian harga tetapi jumlah emisinya bisa meleset. Perdagangan emisi memberi kepastian jumlah tetapi harganya bisa naik turun. Keduanya sama-sama mendorong pencemar yang paling murah mengurangi emisinya untuk melakukannya lebih dulu.',
      ),

      h2('5. Menentukan besar pajaknya'),
      p(
        'Pajak Pigou hanya bekerja bila besarnya mendekati biaya luar. Masalahnya, biaya luar sulit diukur. Berapa sebenarnya biaya sebuah gelas plastik di tempat pembuangan, atau satu kilogram karbon di atmosfer? Pajak yang terlalu rendah membuat jumlahnya masih terlalu banyak, dan pajak yang terlalu tinggi membuat jumlahnya terlalu sedikit.',
      ),
      code(
        'text',
        `
        pungutan Rp3.000 untuk biaya luar Rp2.000: harga Rp19.000, jumlah = 16.800 - 600 × 19 = 5.400 gelas
        deadweight loss baru = 1/2 × (6.000 - 5.400) × (Rp19.000 - Rp18.000) = Rp300.000 sehari
        `,
        { caption: 'Pungutan yang terlalu tinggi. Angkanya ilustrasi.' },
      ),
      p(
        'Kesalahan Rp1.000 per gelas tetap menimbulkan kerugian Rp300.000 sehari, walaupun jauh lebih kecil daripada Rp1.200.000 tanpa pungutan sama sekali. Ini masalah informasi yang sama dengan pengaturan monopoli alamiah di sub-bab 4.4.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan sebuah pembangkit listrik mengeluarkan 1.000.000 kilogram CO2e sehari. Berapa pajak karbonnya sehari dengan tarif paling rendah dalam Undang-Undang Harmonisasi Peraturan Perpajakan, yaitu Rp30 per kilogram? Lalu misalkan pajak hanya dikenakan pada emisi di atas batas 800.000 kilogram sehari. Berapa pajaknya?',
      ),
      code(
        'text',
        `
        pajak atas seluruh emisi = 1.000.000 kg × Rp30 = Rp30.000.000 sehari
        pajak atas emisi di atas batas = (1.000.000 - 800.000) kg × Rp30 = Rp6.000.000 sehari
        `,
        { caption: 'Jawaban Coba sendiri. Angka emisi dan batasnya rekaan.' },
      ),
      p(
        'Batas emisi mengurangi pajak yang dibayar, tetapi dorongan untuk mengurangi emisi di atas batas tetap Rp30 per kilogram. Pembangkit yang bisa mengurangi satu kilogram emisi dengan biaya kurang dari Rp30 tetap untung bila melakukannya.',
      ),

      h2('Rangkuman'),
      ul(
        'Pajak Pigou sebesar biaya luar membuat pihak yang bertransaksi menanggung seluruh biaya, sehingga pasar kembali ke jumlah terbaik dan deadweight loss hilang.',
        'Larangan total terlalu keras bila jumlah terbaik bukan nol, sedangkan kuota butuh informasi yang sama dengan pajak dan menimbulkan soal pembagian izin.',
        'Menurut Coase, bila hak jelas dan biaya transaksi rendah, pihak-pihak bisa berunding sendiri menuju hasil efisien, siapa pun yang memegang hak.',
        'Pajak memberi kepastian harga emisi, sedangkan perdagangan emisi memberi kepastian jumlahnya.',
        'Pajak yang terlalu tinggi atau terlalu rendah tetap menimbulkan kerugian, sehingga mengukur biaya luar adalah bagian tersulit.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Emisi karbon adalah eksternalitas negatif dalam skala dunia. Penjelasan populer Nobel Ekonomi 2018 menyebut bahwa satu unit karbon yang baru dilepaskan, dari mana pun asalnya, dengan cepat menyebar di atmosfer dan ikut menyebabkan perubahan iklim yang memengaruhi seluruh umat manusia, sekarang dan di masa depan. William Nordhaus, salah satu pemenangnya, membangun model yang menggabungkan perekonomian dan iklim untuk menghitung biaya dan manfaat kebijakan iklim.',
      ),
      p(
        'Menurut penelitian Nordhaus, obat paling efisien untuk masalah emisi gas rumah kaca adalah skema pajak karbon global yang dikenakan seragam di semua negara. Penjelasan Nobel itu menyebut rekomendasi ini berangkat dari hasil Arthur Pigou pada 1920-an, yaitu setiap pencemar harus membayar biaya sosial dari kerusakan yang ditimbulkan emisinya lewat harga yang tepat. Sistem perdagangan emisi global bisa melakukan hal yang sama, asalkan batas emisinya cukup rendah sehingga harga karbon cukup tinggi.',
      ),
      p(
        'Indonesia memasukkan pajak karbon ke dalam Undang-Undang Nomor 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan. Menurut Pasal 13, pajak karbon dikenakan atas emisi karbon yang memberikan dampak negatif bagi lingkungan hidup. Tarifnya ditetapkan lebih tinggi atau sama dengan harga karbon di pasar karbon, dan bila harga di pasar karbon lebih rendah dari Rp30 per kilogram karbon dioksida ekuivalen, tarifnya paling rendah Rp30. Penerimaannya dapat dialokasikan untuk pengendalian perubahan iklim, dan wajib pajak yang ikut perdagangan emisi dapat diberi pengurangan pajak karbon. Jadi undang-undang ini menggabungkan pajak dan perdagangan emisi.',
      ),
      p(
        'Pasal 17 ayat 3 menyebut ketentuan pajak karbon mulai berlaku pada 1 April 2022, dan pertama kali dikenakan terhadap badan di bidang pembangkit listrik tenaga uap batubara dengan tarif Rp30 per kilogram. Penjelasannya memuat peta jalan, yaitu mekanisme pajak berdasarkan batas emisi atau cap and tax untuk pembangkit batubara pada 2022 sampai 2024, lalu perdagangan karbon penuh dan perluasan sektor bertahap mulai 2025. Rincian tarif dan dasar pengenaannya, menurut Pasal 13 ayat 10, diatur dengan Peraturan Menteri Keuangan setelah dikonsultasikan dengan DPR. Undang-undang ini kemudian diubah Undang-Undang Nomor 6 Tahun 2023 tentang Cipta Kerja, tetapi perubahan itu tidak menyentuh bab pajak karbon. Materi ini membahas isi undang-undangnya. Bagaimana ketentuan itu dijalankan bergantung pada peraturan pelaksananya, yang perlu dicek sendiri di JDIH.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pajak lingkungan sering diperdebatkan dengan kesimpulan dari pasar tanpa eksternalitas.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Semua pajak menimbulkan deadweight loss"',
            'Begitulah hasil sub-bab 5.4 Pengantar',
            'Pajak Pigou sebesar biaya luar justru menghapus deadweight loss Rp1.200.000, karena pasar tanpa pajak sudah membuat terlalu banyak',
          ],
          [
            '"Cara terbaik menghadapi pencemaran adalah melarangnya"',
            'Larangan terdengar paling tegas',
            'Larangan membuat jumlahnya nol, padahal jumlah terbaik 6.000 gelas. Larangan hanya tepat bila biaya luarnya lebih besar daripada nilai barang itu bagi semua pembeli',
          ],
          [
            '"Pencemar harus selalu membayar korbannya supaya hasilnya efisien"',
            'Terdengar paling adil',
            'Menurut Coase, bila hak jelas dan biaya transaksi rendah, filter tetap terpasang siapa pun yang memegang hak. Soal siapa membayar adalah soal keadilan, bukan efisiensi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan di sub-bab ini biasanya terjadi saat penerimaan pajak dan biaya luar dicampur.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menetapkan pungutan setinggi mungkin supaya lingkungan lebih terlindungi',
            'Pajak yang lebih tinggi terasa lebih tegas',
            'Pungutan Rp3.000 untuk biaya luar Rp2.000 menurunkan jumlah ke 5.400 gelas dan menimbulkan deadweight loss baru Rp300.000 sehari',
          ],
          [
            'Menghitung penerimaan pajak sebagai kerugian masyarakat',
            'Uang keluar dari kantong pembeli dan kios',
            'Penerimaan Rp12.000.000 berpindah, bukan hilang, dan bisa dipakai membiayai kebersihan',
          ],
          [
            'Menganggap Rp30 per kilogram sebagai tarif tetap pajak karbon',
            'Angka itu tertulis di undang-undang',
            'Pasal 13 ayat 8 mewajibkan tarif paling sedikit sebesar harga karbon di pasar karbon, dan Rp30 di ayat 9 adalah tarif paling rendah ketika harga pasar lebih rendah',
          ],
        ],
      ),

      references(
        {
          label: '12.3 Market-Oriented Environmental Tools',
          href: 'https://openstax.org/books/principles-economics-3e/pages/12-3-market-oriented-environmental-tools',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pajak pencemaran dan izin yang diperdagangkan',
        },
        {
          label: 'UU No. 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan',
          href: 'https://peraturan.bpk.go.id/Details/185162/uu-no-7-tahun-2021',
          source: 'JDIH BPK',
          note: 'Pasal 13 tentang pajak karbon dan Pasal 17 ayat 3 tentang mulai berlakunya',
        },
        {
          label: 'The Prize in Economic Sciences 2018, Popular science background',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2018/popular-information/',
          source: 'NobelPrize.org',
          note: 'Rekomendasi pajak karbon global dari William Nordhaus',
        },
        {
          label: 'The Prize in Economics 1991, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1991/press-release/',
          source: 'NobelPrize.org',
          note: 'Hak kepemilikan dan biaya transaksi menurut Ronald Coase',
        },
      ),
    ],
  ),

  written(
    'barang-publik-dan-free-rider',
    'Barang Publik dan Free Rider',
    11,
    'Dua ciri yang membedakan barang, yaitu rival dan bisa dikecualikan, barang publik yang manfaatnya dinikmati bersama, kenapa penumpang gelap atau free rider membuat barang publik kurang tersedia, iuran wajib sebagai jalan keluar, sumber daya bersama yang cenderung dipakai berlebihan, dan penelitian Elinor Ostrom tentang masyarakat yang mengelola sumber daya bersamanya sendiri.',
    [
      p(
        'Lorong pujasera stasiun gelap setelah pukul tujuh malam. Penumpang yang pulang kerja enggan mampir ke kios yang remang-remang, dan beberapa pedagang mengeluh dagangannya sepi. Pak Hendra, yang saat itu masih berjualan di sana, menghitung bahwa lampu dan listrik untuk seluruh lorong berbiaya Rp400.000 semalam. Bagi kiosnya sendiri, lorong yang terang ia nilai sekitar Rp15.000 semalam dari tambahan pembeli.',
      ),
      p(
        'Rp15.000 jauh lebih kecil daripada Rp400.000, jadi Pak Hendra tidak akan memasang lampu sendirian. Tetapi ada 40 kios di lorong itu, dan semuanya akan menikmati cahaya yang sama. Pak Hendra mengusulkan iuran Rp10.000 per kios. Usulnya masuk akal, tetapi minggu berikutnya sebagian kios tidak membayar. Sub-bab ini menjelaskan kenapa.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Biaya lampu, nilai cahaya bagi setiap kios, dan iurannya adalah ilustrasi. Penelitian Elinor Ostrom di studi kasus berasal dari penjelasan populer Nobel Ekonomi 2009, dan pembagian barang menurut rival dan bisa dikecualikan dari penjelasan populer Nobel Ekonomi 2018.',
      ),

      terms(
        {
          term: 'rival (rival good)',
          meaning:
            'Sifat barang yang pemakaiannya oleh satu orang mengurangi yang tersisa bagi orang lain. Contohnya segelas kopi, yang begitu diminum Dimas tidak bisa diminum Sari.',
        },
        {
          term: 'bisa dikecualikan (excludable)',
          meaning:
            'Sifat barang yang pemakaiannya bisa dicegah bagi orang yang tidak membayar. Contohnya kopi di kios, yang hanya diberikan kepada pembeli yang membayar.',
        },
        {
          term: 'barang publik (public good)',
          meaning:
            'Barang yang tidak rival dan tidak bisa dikecualikan, sehingga satu orang yang memakainya tidak mengurangi bagian orang lain dan tidak ada yang bisa dicegah ikut menikmatinya. Contohnya lampu lorong pujasera, pertahanan negara, dan rumus matematika.',
        },
        {
          term: 'free rider',
          meaning:
            'Orang yang menikmati manfaat sebuah barang tanpa ikut membayar biayanya, karena tidak bisa dicegah menikmatinya. Dalam bahasa Indonesia kadang disebut penumpang gelap. Contohnya kios yang tidak membayar iuran lampu tetapi tetap menikmati lorong yang terang.',
        },
        {
          term: 'sumber daya bersama (common-pool resource)',
          meaning:
            'Barang yang rival tetapi sulit dikecualikan, sehingga siapa pun bisa mengambil dan setiap pengambilan mengurangi bagian orang lain. Contohnya ikan di laut lepas, padang rumput bersama, dan air tanah.',
        },
        {
          term: 'tragedi sumber daya bersama (tragedy of the commons)',
          meaning:
            'Kecenderungan sumber daya bersama dipakai berlebihan sampai rusak, karena setiap pemakai hanya menimbang manfaatnya sendiri dan mengabaikan berkurangnya bagian orang lain. Contohnya ikan di sebuah danau yang habis karena setiap nelayan menangkap sebanyak mungkin.',
        },
      ),

      h2('1. Dua ciri barang'),
      p(
        'Kopi yang dijual di kios punya dua ciri yang jarang kita pikirkan. Pertama, kopi itu rival. Segelas yang diminum Dimas tidak bisa diminum Sari. Kedua, kopi itu bisa dikecualikan. Kios bisa menolak memberikannya kepada orang yang tidak membayar. Pasar bekerja baik untuk barang seperti ini, karena penjual bisa menagih setiap pembeli.',
      ),
      p(
        'Cahaya lampu lorong berbeda dalam kedua ciri itu. Ia tidak rival, karena terangnya lorong bagi kios Pak Hendra tidak mengurangi terangnya bagi kios sebelah. Ia juga tidak bisa dikecualikan, karena tidak ada cara memadamkan lampu hanya untuk kios yang tidak membayar. Gabungan kedua ciri itu memberi empat jenis barang.',
      ),
      table(
        ['Jenis barang', 'Rival', 'Bisa dikecualikan', 'Contoh'],
        [
          ['Barang pribadi', 'Ya', 'Ya', 'Segelas kopi, sepeda motor'],
          [
            'Sumber daya bersama',
            'Ya',
            'Tidak',
            'Ikan di laut lepas, air tanah, padang rumput bersama',
          ],
          ['Barang klub', 'Tidak', 'Ya', 'Layanan streaming, jalan tol yang lengang'],
          ['Barang publik', 'Tidak', 'Tidak', 'Lampu lorong, pertahanan negara, rumus matematika'],
        ],
        'Empat jenis barang menurut dua cirinya.',
      ),

      h2('2. Lampu lorong pujasera'),
      p(
        'Untuk barang publik, pertanyaannya bukan berapa nilai lampu bagi satu kios, melainkan berapa nilainya bagi semua yang menikmatinya. Karena cahaya yang sama dinikmati 40 kios sekaligus, nilai seluruhnya adalah jumlah nilai bagi setiap kios.',
      ),
      code(
        'text',
        `
        nilai lampu bagi satu kios     = Rp15.000 semalam, lebih kecil dari biaya Rp400.000
        nilai lampu bagi seluruh kios  = 40 × Rp15.000 = Rp600.000 semalam
        selisih nilai dan biaya        = Rp600.000 - Rp400.000 = Rp200.000 semalam
        `,
        { caption: 'Nilai lampu lorong bagi satu kios dan bagi seluruh kios. Angkanya ilustrasi.' },
      ),
      p(
        'Lampu itu layak dipasang, karena nilainya bagi seluruh kios Rp200.000 lebih besar daripada biayanya. Tetapi tidak ada satu kios pun yang mau memasangnya sendirian. Aturan untuk barang publik adalah menyediakannya selama jumlah nilai bagi semua yang menikmatinya paling sedikit sebesar biayanya.',
      ),

      h2('3. Free rider'),
      p(
        'Iuran Rp10.000 per kios menutup biaya Rp400.000, dan setiap kios untung Rp5.000 semalam bila semua membayar. Tetapi dari sudut pandang satu kios, ada pilihan yang lebih menguntungkan. Kalau kios lain tetap membayar, kios yang tidak membayar tetap menikmati cahaya senilai Rp15.000 tanpa mengeluarkan apa pun.',
      ),
      code(
        'text',
        `
        bila membayar iuran       : untung Rp15.000 - Rp10.000 = Rp5.000 semalam
        bila tidak membayar iuran : untung Rp15.000 semalam, selama kios lain tetap membayar
        `,
        { caption: 'Godaan menjadi free rider. Angkanya ilustrasi.' },
      ),
      p(
        'Godaan ini persis dilema tahanan di sub-bab 5.3. Tidak membayar lebih menguntungkan bagi setiap kios apa pun pilihan kios lain, tetapi bila banyak kios memilih tidak membayar, iuran yang terkumpul kurang dari Rp400.000 dan lampu tidak terpasang. Semua kios kembali ke lorong gelap, lebih buruk daripada bila semua membayar. Karena itu barang publik cenderung kurang tersedia bila diserahkan kepada sumbangan sukarela.',
      ),

      h2('4. Iuran wajib'),
      p(
        'Jalan keluarnya adalah membuat iuran wajib. Pengelola stasiun bisa menambahkan Rp10.000 semalam ke sewa setiap kios dan memasang lampu sendiri. Karena sewa tidak bisa dihindari, tidak ada lagi free rider. Inilah alasan negara membiayai barang publik seperti pertahanan, penerangan jalan umum, dan penelitian dasar dengan pajak, yang wajib dibayar siapa pun yang menikmatinya.',
      ),
      p(
        'Iuran wajib menyelesaikan masalah free rider, tetapi menimbulkan masalah lain. Pengelola harus tahu berapa nilai lampu bagi setiap kios, padahal kios yang ditanya punya alasan untuk mengecilkan nilainya supaya iurannya rendah, atau membesarkannya bila tahu iuran tidak bergantung pada jawabannya. Menentukan berapa banyak barang publik yang disediakan tetap merupakan keputusan yang sulit.',
      ),

      h2('5. Sumber daya bersama'),
      p(
        'Sumber daya bersama punya masalah sebaliknya. Barang publik kurang tersedia, sedangkan sumber daya bersama cenderung dipakai berlebihan. Bayangkan danau di sebuah desa yang boleh dipancing siapa pun. Setiap ikan yang ditangkap satu nelayan mengurangi ikan bagi nelayan lain, tetapi nelayan itu hanya menimbang manfaatnya sendiri. Pengurangan bagi orang lain adalah eksternalitas negatif seperti sub-bab 7.1. Akibatnya ikan ditangkap lebih cepat daripada kemampuannya berkembang biak.',
      ),
      p(
        'Jawaban buku teks biasanya dua. Pemerintah mengatur dengan kuota atau pajak, atau sumber daya itu dibagi dan diberikan kepada pemilik pribadi. Penelitian Elinor Ostrom di studi kasus menunjukkan ada jawaban ketiga yang sering terlewat.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan setengah kios di lorong pindah, sehingga tinggal 20 kios yang masing-masing menilai lampu Rp15.000 semalam. Apakah lampu Rp400.000 masih layak dipasang? Bagaimana bila 20 kios itu masing-masing menilai lampu Rp25.000?',
      ),
      code(
        'text',
        `
        20 kios × Rp15.000 = Rp300.000, lebih kecil dari Rp400.000, tidak layak
        20 kios × Rp25.000 = Rp500.000, lebih besar dari Rp400.000, layak, iuran Rp20.000 per kios
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Kelayakan barang publik bergantung pada jumlah nilai bagi semua yang menikmatinya. Makin sedikit yang menikmati, makin tinggi nilai yang dibutuhkan dari setiap pihak supaya barang itu layak disediakan.',
      ),

      h2('Rangkuman'),
      ul(
        'Barang dibedakan menurut dua ciri, yaitu rival atau tidak, dan bisa dikecualikan atau tidak.',
        'Barang publik tidak rival dan tidak bisa dikecualikan, dan layak disediakan selama jumlah nilai bagi semua yang menikmatinya paling sedikit sebesar biayanya.',
        'Free rider menikmati barang publik tanpa membayar, sehingga sumbangan sukarela cenderung membuat barang publik kurang tersedia.',
        'Iuran wajib atau pajak menghilangkan free rider, tetapi tetap butuh perkiraan nilai yang sulit didapat.',
        'Sumber daya bersama rival tetapi sulit dikecualikan, sehingga cenderung dipakai berlebihan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Penjelasan populer Nobel Ekonomi 2018 memakai dua ciri yang sama untuk menjelaskan ide. Menurut penjelasan itu, mesin atau insinyur adalah barang rival, sedangkan ide tidak rival, karena satu orang yang memakai sebuah ide tidak menghalangi orang lain memakainya juga. Sebagian ide sulit atau tidak mungkin dikecualikan, misalnya hasil penelitian dasar seperti teorema Pythagoras, sedangkan ide lain bisa dikecualikan lewat cara teknis seperti enkripsi atau lewat undang-undang paten.',
      ),
      p(
        'Hadiah Nobel Ekonomi 2009 untuk Elinor Ostrom menyangkut sumber daya bersama. Menurut penjelasan populernya, banyak sumber daya alam seperti stok ikan, padang rumput, hutan, danau, dan air tanah dikelola sebagai milik bersama. Pandangan umum menyebut milik bersama pasti dipakai berlebihan, sehingga harus diatur pemerintah lewat pajak atau kuota, atau diprivatisasi. Berdasarkan banyak penelitian lapangan, Ostrom menyimpulkan bahwa milik bersama sering dikelola dengan baik secara mengejutkan, karena para pemakainya sendiri bisa membuat dan menegakkan aturan yang mencegah pemakaian berlebihan.',
      ),
      p(
        'Penjelasan Nobel itu memberi contoh. Di Mongolia, penggembala yang berpindah sesuai musim mempertahankan tradisinya, sedangkan di wilayah tetangga di Tiongkok dan Rusia pemerintah menerapkan pertanian kolektif dan kemudian privatisasi. Citra satelit menunjukkan bahwa kolektivisasi maupun privatisasi berakhir lebih buruk bagi padang rumput daripada pengelolaan tradisional berbasis kelompok. Di Nepal, bendungan irigasi modern dari beton dan baja yang dibangun pemerintah sering gagal, karena bendungan yang awet memutus kerja sama antara petani di hulu dan di hilir, sehingga hasil panen di sekitar bendungan tradisional yang sederhana sering justru lebih tinggi.',
      ),
      p(
        'Pelajarannya bukan bahwa pengelolaan oleh pemakai selalu lebih baik. Penjelasan yang sama menyebut ada banyak keadaan ketika privatisasi atau aturan pemerintah memberi hasil lebih baik. Yang penting, aturan bersama yang tumbuh lama sering lebih cocok daripada yang dibayangkan orang luar. Percobaan Ostrom juga menemukan bahwa banyak orang mau menanggung biaya pribadi untuk menghukum free rider, sebuah temuan yang sejalan dengan cerita kios-kios yang tidak membayar iuran lampu.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Barang publik sering disamakan dengan barang yang disediakan pemerintah.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Barang publik adalah semua barang yang dibuat pemerintah"',
            'Kata publik terdengar seperti milik pemerintah',
            'Barang publik ditentukan oleh dua ciri, tidak rival dan tidak bisa dikecualikan. Lampu lorong yang dipasang para kios bersama tetap barang publik',
          ],
          [
            '"Kalau barang itu bermanfaat, orang pasti mau iuran"',
            'Semua kios memang diuntungkan oleh lampu',
            'Setiap kios lebih untung bila tidak membayar, selama yang lain membayar. Itulah masalah free rider',
          ],
          [
            '"Sumber daya bersama pasti rusak kecuali diprivatisasi atau diatur pemerintah"',
            'Begitulah argumen tragedi sumber daya bersama',
            'Ostrom menemukan banyak sumber daya bersama dikelola dengan baik oleh pemakainya sendiri lewat aturan yang mereka buat dan tegakkan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menilai barang publik biasanya terjadi karena nilainya tidak dijumlahkan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan biaya barang publik dengan nilai bagi satu pihak',
            'Begitulah cara menilai barang pribadi',
            'Nilai barang publik adalah jumlah nilai bagi semua yang menikmatinya, yaitu 40 kali Rp15.000, bukan Rp15.000 saja',
          ],
          [
            'Menyebut barang yang tidak rival pasti barang publik',
            'Tidak rival terdengar sama dengan untuk semua orang',
            'Layanan streaming tidak rival tetapi bisa dikecualikan, sehingga termasuk barang klub, bukan barang publik',
          ],
          [
            'Menganggap sumber daya bersama sama dengan barang publik',
            'Keduanya sama-sama sulit dikecualikan',
            'Sumber daya bersama rival, sehingga pemakaian satu orang mengurangi bagian orang lain dan masalahnya pemakaian berlebihan, bukan kekurangan',
          ],
        ],
      ),

      references(
        {
          label: '13.3 Public Goods',
          href: 'https://openstax.org/books/principles-economics-3e/pages/13-3-public-goods',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang barang publik dan free rider',
        },
        {
          label: 'The Prize in Economic Sciences 2009, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2009/popular-information/',
          source: 'NobelPrize.org',
          note: 'Penelitian Elinor Ostrom tentang pengelolaan sumber daya bersama',
        },
        {
          label: 'The Prize in Economic Sciences 2018, Popular science background',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2018/popular-information/',
          source: 'NobelPrize.org',
          note: 'Ide sebagai barang yang tidak rival dan cara mengecualikannya',
        },
      ),
    ],
  ),

  written(
    'informasi-asimetris',
    'Informasi Asimetris',
    11,
    'Pasar ketika penjual tahu lebih banyak daripada pembeli, pasar motor bekas yang bisa menyusut sampai tinggal motor jelek, seleksi merugikan, sinyal dan penyaringan sebagai jalan keluar, moral hazard yang muncul setelah transaksi, serta penjelasan Nobel 2001 dan Undang-Undang Perlindungan Konsumen.',
    [
      p(
        'Dimas ingin membeli sepeda motor bekas supaya tidak terlambat kuliah malam. Di situs jual beli, ratusan motor dengan tipe dan tahun yang sama ditawarkan antara Rp6.000.000 dan Rp12.000.000. Semuanya difoto mengilap, dan semua penjual menulis mesin halus, tidak pernah turun mesin, dan surat lengkap.',
      ),
      p(
        'Dimas tidak bisa membedakan motor yang benar-benar terawat dari motor yang mesinnya sudah hampir rusak. Penjualnya tahu, karena mereka yang memakai motor itu bertahun-tahun. Ketimpangan pengetahuan seperti ini ternyata bisa membuat pasar menyusut, bahkan hilang. Sub-bab ini menjelaskan bagaimana, dan apa yang dilakukan orang serta pemerintah untuk mengatasinya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pasar motor bekas dan semua angkanya adalah ilustrasi. Penjelasan tentang seleksi merugikan, sinyal, dan penyaringan berasal dari penjelasan populer Nobel Ekonomi 2001, dan kewajiban penjual dari Undang-Undang Nomor 8 Tahun 1999 tentang Perlindungan Konsumen di JDIH BPK.',
      ),

      terms(
        {
          term: 'informasi asimetris (asymmetric information)',
          meaning:
            'Keadaan ketika satu pihak dalam transaksi tahu lebih banyak daripada pihak lain tentang hal yang penting bagi transaksi itu. Contohnya penjual motor bekas yang tahu kondisi mesinnya, sedangkan pembeli tidak.',
        },
        {
          term: 'lemon',
          meaning:
            'Sebutan dalam bahasa Inggris sehari-hari untuk mobil bekas yang ternyata cacat, yang kemudian menjadi istilah ekonomi untuk barang bermutu rendah yang tidak bisa dibedakan pembeli. Contohnya motor bekas yang mesinnya hampir rusak tetapi dipoles mengilap.',
        },
        {
          term: 'seleksi merugikan (adverse selection)',
          meaning:
            'Keadaan ketika informasi asimetris membuat pihak dengan barang atau risiko yang buruk lebih banyak tersisa di pasar, sedangkan pihak yang baik mundur. Contohnya pemilik motor terawat yang tidak mau menjual karena harga pasar terlalu rendah, sehingga yang tersisa hanya motor jelek.',
        },
        {
          term: 'sinyal (signaling)',
          meaning:
            'Tindakan pihak yang tahu lebih banyak untuk meyakinkan pihak lain tentang mutunya, yang hanya dipercaya bila terlalu mahal ditiru pihak yang bermutu rendah. Contohnya dealer yang berani memberi garansi mesin enam bulan.',
        },
        {
          term: 'penyaringan (screening)',
          meaning:
            'Tindakan pihak yang tahu lebih sedikit untuk memancing pihak lain mengungkapkan informasinya. Contohnya perusahaan asuransi yang menawarkan pilihan premi murah dengan risiko sendiri besar atau premi mahal dengan risiko sendiri kecil.',
        },
        {
          term: 'moral hazard',
          meaning:
            'Perubahan perilaku setelah transaksi, ketika satu pihak tidak lagi menanggung seluruh akibat tindakannya dan pihak lain tidak bisa mengawasinya. Contohnya pemilik motor yang sudah diasuransikan lalu tidak lagi repot mengunci ganda motornya.',
        },
      ),

      h2('1. Penjual tahu lebih banyak'),
      p(
        'Model pasar di bab-bab sebelumnya menganggap pembeli dan penjual tahu apa yang mereka perjualbelikan. Segelas kopi susu bisa langsung dicicipi, dan kalau tidak enak, pembeli tidak kembali besok. Banyak barang lain tidak seperti itu. Mutu motor bekas, kesehatan calon peminjam uang, dan kejujuran tukang servis baru ketahuan jauh setelah transaksi selesai, kalau ketahuan sama sekali.',
      ),
      p(
        'Ketimpangan pengetahuan seperti ini disebut informasi asimetris. Ia bukan sekadar membuat sebagian pembeli tertipu. Ekonom George Akerlof menunjukkan bahwa ia bisa membuat pasar barang bermutu baik menyusut, bahkan hilang, walaupun ada pembeli yang bersedia membayar lebih dari yang diminta penjualnya.',
      ),

      h2('2. Pasar motor bekas'),
      p(
        'Misalkan separuh motor bekas di pasar itu bagus dan separuh lagi jelek. Pemilik motor bagus baru mau melepasnya pada harga paling sedikit Rp10.000.000, dan pembeli menilai motor bagus Rp12.000.000. Pemilik motor jelek mau melepasnya pada Rp5.000.000, dan pembeli menilainya Rp6.000.000.',
      ),
      table(
        ['Jenis motor', 'Bagian di pasar', 'Harga terendah bagi penjual', 'Nilai bagi pembeli'],
        [
          ['Bagus', '50 persen', 'Rp10.000.000', 'Rp12.000.000'],
          ['Jelek', '50 persen', 'Rp5.000.000', 'Rp6.000.000'],
        ],
        'Pasar motor bekas ilustrasi.',
      ),
      p(
        'Kalau pembeli bisa melihat mutu setiap motor, semua motor laku. Motor bagus terjual di antara Rp10.000.000 dan Rp12.000.000, dan motor jelek di antara Rp5.000.000 dan Rp6.000.000. Setiap transaksi menguntungkan kedua pihak, karena pembeli menilai motornya lebih tinggi daripada harga terendah bagi penjualnya.',
      ),

      h2('3. Saat pembeli tidak bisa membedakan'),
      p(
        'Sekarang kembali ke keadaan Dimas, yang tidak bisa membedakan motor bagus dari motor jelek. Yang bisa ia hitung hanyalah nilai rata-rata, karena peluang mendapat motor bagus separuh.',
      ),
      code(
        'text',
        `
        nilai rata-rata bagi pembeli = 0,5 × Rp12.000.000 + 0,5 × Rp6.000.000 = Rp9.000.000
        pemilik motor bagus baru mau menjual pada Rp10.000.000 atau lebih, jadi mereka mundur
        yang tersisa hanya motor jelek, yang bernilai paling tinggi Rp6.000.000 bagi pembeli
        `,
        { caption: 'Pasar motor bekas ketika mutu tidak terlihat. Angkanya ilustrasi.' },
      ),
      p(
        'Dimas tidak mau membayar lebih dari Rp9.000.000. Pada harga itu, pemilik motor bagus memilih tidak menjual. Pembeli yang paham ini lalu sadar bahwa motor yang masih ditawarkan pasti motor jelek, sehingga harga turun lagi ke paling tinggi Rp6.000.000. Pasar menyusut menjadi pasar motor jelek. Motor jelek yang buruk mengusir motor bagus dari pasar, dan inilah seleksi merugikan.',
      ),
      p(
        'Kerugiannya nyata. Setiap motor bagus yang tidak terjual adalah transaksi yang sebenarnya bisa menghasilkan keuntungan sampai Rp2.000.000, selisih antara nilai Rp12.000.000 bagi pembeli dan Rp10.000.000 bagi penjual, yang hilang karena tidak ada cara meyakinkan pembeli.',
      ),

      h2('4. Sinyal, penyaringan, dan pihak ketiga'),
      p(
        'Karena kerugian itu, penjual motor bagus punya alasan kuat untuk membuktikan mutunya, dan pembeli punya alasan kuat untuk mencari tahu. Beberapa cara muncul dengan sendirinya. Dealer memberi garansi mesin, yang mahal bagi penjual motor jelek karena mereka akan sering membayar perbaikan. Itu sinyal. Pembeli membawa motor ke bengkel langganan untuk diperiksa sebelum membayar, sehingga pihak ketiga yang menutup kesenjangan informasi. Merek dan reputasi dealer yang sudah lama berdiri juga berfungsi sebagai jaminan, karena dealer itu punya banyak yang dipertaruhkan bila menjual motor jelek sebagai motor bagus.',
      ),
      p(
        'Pihak yang tahu lebih sedikit juga bisa menyaring. Perusahaan asuransi kendaraan tidak tahu pengendara mana yang ceroboh, jadi ia menawarkan dua pilihan, premi murah dengan risiko sendiri besar atau premi mahal dengan risiko sendiri kecil. Pengendara yang tahu dirinya berhati-hati cenderung memilih yang pertama, sehingga pilihan itu sendiri mengungkapkan informasi.',
      ),

      h2('5. Moral hazard'),
      p(
        'Informasi asimetris juga bisa muncul setelah transaksi. Setelah motornya diasuransikan terhadap pencurian, pemiliknya mungkin tidak lagi repot memasang kunci ganda, karena sebagian besar kerugiannya akan ditanggung perusahaan asuransi, dan perusahaan asuransi tidak bisa mengawasinya setiap malam. Perubahan perilaku seperti ini disebut moral hazard.',
      ),
      p(
        'Obatnya membuat pihak itu tetap menanggung sebagian akibat tindakannya. Risiko sendiri dalam polis asuransi, yaitu bagian kerugian yang tetap dibayar pemilik, adalah salah satu contohnya. Gaji pokok ditambah bonus berdasarkan hasil, untuk pekerja yang tidak bisa diawasi terus-menerus, adalah contoh lain.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan 80 persen motor bekas di pasar itu bagus dan 20 persen jelek, dengan nilai dan harga terendah yang sama. Apakah pemilik motor bagus tetap mau menjual? Berapa bagian motor bagus paling sedikit supaya pasar motor bagus tidak hilang?',
      ),
      code(
        'text',
        `
        nilai rata-rata = 0,8 × Rp12.000.000 + 0,2 × Rp6.000.000 = Rp10.800.000
        Rp10.800.000 lebih besar dari Rp10.000.000, jadi pemilik motor bagus tetap mau menjual

        nilai rata-rata = Rp6.000.000 + bagian motor bagus × Rp6.000.000
        Rp6.000.000 + bagian × Rp6.000.000 = Rp10.000.000, sehingga bagian = 2/3, yaitu 66,67 persen
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Selama motor bagus paling sedikit dua pertiga dari pasar, nilai rata-rata bagi pembeli masih menutup harga terendah pemilik motor bagus, sehingga pasar motor bagus bertahan, walaupun pembeli tetap membayar harga yang sama untuk motor bagus dan jelek. Di bawah dua pertiga, seleksi merugikan mulai menyusutkan pasar.',
      ),

      h2('Rangkuman'),
      ul(
        'Informasi asimetris terjadi ketika satu pihak tahu lebih banyak tentang hal yang penting bagi transaksi.',
        'Bila pembeli hanya bisa membayar nilai rata-rata, penjual barang bagus bisa mundur dan pasar menyusut menjadi pasar barang jelek, yang disebut seleksi merugikan.',
        'Sinyal seperti garansi dan pendidikan dipakai pihak yang tahu lebih banyak, sedangkan penyaringan seperti pilihan premi dipakai pihak yang tahu lebih sedikit.',
        'Moral hazard muncul setelah transaksi ketika seseorang tidak lagi menanggung seluruh akibat tindakannya dan tidak bisa diawasi.',
        'Undang-undang perlindungan konsumen mewajibkan penjual memberi informasi yang benar, sebagai salah satu cara mengurangi ketimpangan pengetahuan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Hadiah Nobel Ekonomi 2001 diberikan kepada George Akerlof, Michael Spence, dan Joseph Stiglitz atas analisis mereka tentang pasar dengan informasi asimetris. Menurut penjelasan populernya, esai Akerlof tahun 1970 berjudul The Market for Lemons adalah studi terpenting dalam ekonomi informasi. Akerlof menunjukkan bahwa masalah informasi bisa membuat seluruh pasar runtuh atau menyusut menjadi pasar barang bermutu rendah, persis seperti pasar motor bekas tadi. Ia juga memberi contoh dari pasar kredit di India pada 1960-an, ketika pemberi pinjaman lokal memasang bunga dua kali lipat bunga di kota besar.',
      ),
      p(
        'Penjelasan yang sama mencatat bahwa banyak lembaga pasar bisa dipandang sebagai usaha mengatasi informasi asimetris, seperti garansi dari dealer mobil, merek, toko berjaringan, dan waralaba. Spence menunjukkan bahwa pendidikan bisa berfungsi sebagai sinyal produktivitas di pasar kerja, asalkan biaya memperoleh pendidikan cukup berbeda antara pelamar yang lebih dan kurang produktif. Stiglitz, bersama Michael Rothschild, menunjukkan bahwa perusahaan asuransi bisa memancing nasabah mengungkapkan risikonya lewat penyaringan, yaitu menu kontrak dengan risiko sendiri yang lebih besar ditukar dengan premi yang lebih rendah.',
      ),
      p(
        'Di Indonesia, Undang-Undang Nomor 8 Tahun 1999 tentang Perlindungan Konsumen menjawab masalah yang sama dengan kewajiban hukum. Halaman JDIH BPK untuk undang-undang ini tidak mencantumkan perubahan, teks Undang-Undang Cipta Kerja tidak menyebutnya, dan Putusan Mahkamah Konstitusi Nomor 235/PUU-XXIII/2025 yang tercatat di sana menyangkut Pasal 31 tentang Badan Perlindungan Konsumen Nasional, bukan pasal-pasal yang dikutip di sini. Pasal 4 memberi konsumen hak atas informasi yang benar, jelas, dan jujur mengenai kondisi dan jaminan barang. Pasal 7 mewajibkan pelaku usaha memberikan informasi yang benar, jelas, dan jujur mengenai kondisi dan jaminan barang, serta memberi kesempatan kepada konsumen untuk menguji atau mencoba barang tertentu dan memberi jaminan atau garansi.',
      ),
      p(
        'Untuk barang bekas, Pasal 8 ayat 2 melarang pelaku usaha memperdagangkan barang yang rusak, cacat atau bekas, dan tercemar tanpa memberikan informasi secara lengkap dan benar atas barang itu. Pasal 9 ayat 1 melarang penawaran dan iklan yang tidak benar, antara lain seolah-olah barang itu tidak mengandung cacat tersembunyi. Dalam bahasa sub-bab ini, aturan seperti itu berusaha mengurangi informasi asimetris dengan memaksa penjual mengungkapkan apa yang ia tahu, walaupun pembeli tetap perlu memeriksa sendiri karena aturan baru berguna bila pelanggarannya bisa dibuktikan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Informasi asimetris sering dikira hanya soal penjual yang curang.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Masalahnya hanya pembeli yang tertipu sesekali"',
            'Kasus penipuan terdengar seperti kejadian satu-satu',
            'Seleksi merugikan bisa menghilangkan seluruh pasar motor bagus, sehingga pembeli yang mau membayar Rp12.000.000 pun tidak menemukan motor bagus',
          ],
          [
            '"Garansi hanyalah trik pemasaran"',
            'Garansi terdengar seperti bujukan',
            'Garansi mahal bagi penjual motor jelek, sehingga ia menjadi sinyal mutu yang bisa dipercaya',
          ],
          [
            '"Asuransi membuat orang lebih berhati-hati"',
            'Orang yang berasuransi terlihat lebih bertanggung jawab',
            'Setelah sebagian kerugian ditanggung perusahaan asuransi, dorongan untuk berhati-hati bisa berkurang, dan itulah moral hazard',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan di sub-bab ini biasanya terjadi karena seleksi merugikan dan moral hazard tertukar.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyamakan seleksi merugikan dengan moral hazard',
            'Keduanya berasal dari informasi asimetris',
            'Seleksi merugikan terjadi sebelum transaksi karena mutu tersembunyi, sedangkan moral hazard terjadi sesudah transaksi karena perilaku tersembunyi',
          ],
          [
            'Menghitung harga pasar dari nilai motor bagus',
            'Motor bagus yang dicari pembeli',
            'Pembeli yang tidak bisa membedakan hanya mau membayar nilai rata-rata, yaitu Rp9.000.000 bila separuh motor bagus',
          ],
          [
            'Mengira setiap sinyal bisa dipercaya',
            'Penjual motor jelek pun bisa mengaku motornya bagus',
            'Sinyal hanya dipercaya bila terlalu mahal ditiru pihak bermutu rendah. Ucapan mesin halus tidak berbiaya, sehingga tidak bermakna',
          ],
        ],
      ),

      references(
        {
          label: '16.1 The Problem of Imperfect Information and Asymmetric Information',
          href: 'https://openstax.org/books/principles-economics-3e/pages/16-1-the-problem-of-imperfect-information-and-asymmetric-information',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang informasi asimetris',
        },
        {
          label: 'The 2001 Prize in Economic Sciences, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2001/popular-information/',
          source: 'NobelPrize.org',
          note: 'Seleksi merugikan menurut Akerlof, sinyal menurut Spence, dan penyaringan menurut Stiglitz',
        },
        {
          label: 'UU No. 8 Tahun 1999 tentang Perlindungan Konsumen',
          href: 'https://peraturan.bpk.go.id/Details/45288/uu-no-8-tahun-1999',
          source: 'JDIH BPK',
          note: 'Pasal 4, Pasal 7, Pasal 8, dan Pasal 9 tentang hak atas informasi dan kewajiban pelaku usaha',
        },
      ),
    ],
  ),
];
