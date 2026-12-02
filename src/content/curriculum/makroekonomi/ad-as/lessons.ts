import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Makroekonomi — Chapter 5, five lessons.
 *
 * The aggregate demand and aggregate supply model, what shifts each curve, the Keynesian view with its
 * multiplier, and the neoclassical view with the Phillips curve. Official material: BPS releases on growth
 * in 2019 to 2022 (with the BRS of 2020 for the expenditure components), the monthly deflation of July to
 * September 2020, the BRS on consumer prices for September 2022 (No. 68/10/Th. XXV), the Ministry of
 * Energy's fuel price announcement of 3 September 2022, Bank Indonesia's target table and monetary policy
 * page, the Bundesbank's history of inflation, and the Nobel explanations for 1976, 1995, 2004, and 2006.
 * The straight-line AD and SRAS curves of an economy with potential output 100 and the multiplier rounds
 * are labelled illustrations.
 *
 * OpenStax is cited by section title only (planning.md, K18). plans/jalur-ekonomi/hitung/makro5.py
 * recomputes every result and checks every official figure against the dated copies in sumber/.
 */
export const lessons: LessonDraft[] = [
  written(
    'model-ad-as',
    'Model Permintaan dan Penawaran Agregat',
    10,
    'Permintaan agregat dan penawaran agregat sebagai permintaan dan penawaran untuk seluruh perekonomian, alasan kurva AD menurun dan SRAS menanjak, PDB potensial dan kurva LRAS, keseimbangan makro, kesenjangan resesi dan kesenjangan inflasi, serta cara membaca arah output dan harga Indonesia 2020 dan 2022.',
    [
      p(
        'Pada 2020 ekonomi Indonesia menyusut 2,07 persen dan inflasi setahun hanya 1,68 persen. Pada 2022 ekonomi tumbuh 5,31 persen dan inflasi melonjak menjadi 5,51 persen. Dua tahun itu bergerak ke arah yang sangat berbeda, tetapi keduanya bisa dijelaskan dengan satu model yang sama.',
      ),
      p(
        'Model itu adalah permintaan agregat dan penawaran agregat, atau AD AS. Sub-bab ini membangun modelnya, dan empat sub-bab berikutnya memakainya untuk menjelaskan kejutan, kebijakan, dan perdebatan para ekonom.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Kurva AD dan SRAS berupa garis lurus dengan PDB potensial 100 adalah ilustrasi. Pertumbuhan ekonomi 2019 sampai 2022 berasal dari rilis PDB BPS, dan inflasi setiap tahun dari tabel target inflasi Bank Indonesia.',
      ),

      terms(
        {
          term: 'permintaan agregat (aggregate demand, AD)',
          meaning:
            'Jumlah seluruh belanja barang dan jasa akhir dalam perekonomian pada setiap tingkat harga, yaitu konsumsi rumah tangga, investasi, belanja pemerintah, dan ekspor dikurangi impor. Contohnya komponen PDB menurut pengeluaran di Bab 1.',
        },
        {
          term: 'penawaran agregat jangka pendek (short-run aggregate supply, SRAS)',
          meaning:
            'Jumlah seluruh barang dan jasa yang mau diproduksi perusahaan pada setiap tingkat harga, selama upah dan harga input belum menyesuaikan. Contohnya pabrik yang menambah jam lembur saat harga jualnya naik sementara upah kontraknya belum berubah.',
        },
        {
          term: 'PDB potensial (potential GDP)',
          meaning:
            'PDB riil yang dihasilkan saat tenaga kerja dan modal dipakai secara normal, dengan pengangguran pada tingkat alamiahnya. Contohnya angka 100 dalam ilustrasi sub-bab ini.',
        },
        {
          term: 'penawaran agregat jangka panjang (long-run aggregate supply, LRAS)',
          meaning:
            'Garis tegak di PDB potensial, karena dalam jangka panjang produksi ditentukan tenaga kerja, modal, dan teknologi, bukan tingkat harga. Contohnya garis tegak di PDB riil 100.',
        },
        {
          term: 'tingkat harga (price level)',
          meaning:
            'Ukuran harga seluruh barang dan jasa sekaligus dalam bentuk indeks, misalnya IHK atau deflator PDB. Contohnya IHK 112,56 pada Oktober 2026.',
        },
        {
          term: 'keseimbangan makro (macroeconomic equilibrium)',
          meaning:
            'Titik potong AD dan SRAS, yang menentukan PDB riil dan tingkat harga. Contohnya titik E0 pada PDB riil 100 dan tingkat harga 100.',
        },
        {
          term: 'kesenjangan resesi (recessionary gap)',
          meaning:
            'Keadaan ketika PDB riil keseimbangan berada di bawah PDB potensial. Contohnya PDB riil 95 ketika potensialnya 100.',
        },
        {
          term: 'kesenjangan inflasi (inflationary gap)',
          meaning:
            'Keadaan ketika PDB riil keseimbangan berada di atas PDB potensial, sehingga harga terdorong naik. Contohnya PDB riil 105 ketika potensialnya 100.',
        },
      ),

      h2('1. Dari satu pasar ke seluruh perekonomian'),
      p(
        'Pengantar Ekonomi Bab 3 memakai permintaan dan penawaran untuk satu pasar, misalnya kopi susu. Sumbu tegaknya harga kopi susu dan sumbu datarnya jumlah gelas. Model AD AS memakai bentuk yang mirip untuk seluruh perekonomian. Sumbu tegaknya tingkat harga, yaitu harga semua barang sekaligus, dan sumbu datarnya PDB riil, yaitu jumlah semua barang dan jasa akhir.',
      ),
      p(
        'Kemiripan bentuk itu menipu bila alasannya ikut disalin. Kurva permintaan kopi menurun antara lain karena pembeli beralih ke teh saat kopi mahal. Pada tingkat harga, semua barang naik bersama-sama, sehingga tidak ada barang lain di dalam negeri untuk dijadikan pelarian. Alasan kurva AD menurun harus dicari di tempat lain.',
      ),

      h2('2. Kenapa AD menurun'),
      p(
        'Ada tiga jalur yang membuat jumlah belanja turun saat tingkat harga naik, dengan hal lain dianggap tetap.',
      ),
      ul(
        'Jalur kekayaan. Tabungan dan uang yang dipegang rumah tangga bernilai riil lebih kecil saat harga naik, seperti uang pensiun Pak Darto di sub-bab 4.3, sehingga konsumsi berkurang.',
        'Jalur suku bunga. Harga yang lebih tinggi membuat orang dan perusahaan butuh lebih banyak uang untuk berbelanja, sehingga mereka lebih banyak meminjam atau menarik tabungan. Suku bunga naik dan investasi berkurang.',
        'Jalur ekspor neto. Bila harga di dalam negeri naik sementara harga di luar negeri tetap, barang Indonesia menjadi relatif mahal. Ekspor turun dan impor naik.',
      ),

      h2('3. Kenapa SRAS menanjak dan LRAS tegak'),
      p(
        'Dalam jangka pendek, banyak biaya perusahaan sudah terkunci, misalnya upah dalam kontrak kerja dan sewa tempat. Bila harga jual naik sementara biaya itu belum berubah, laba per unit naik dan perusahaan mau berproduksi lebih banyak. Karena itu SRAS menanjak.',
      ),
      p(
        'Dalam jangka panjang, upah dan harga input ikut menyesuaikan. Kenaikan harga jual tidak lagi memberi laba tambahan, sehingga produksi kembali ke batas yang ditentukan jumlah tenaga kerja, modal, dan teknologi, seperti dibahas di Bab 2. Batas itulah PDB potensial, dan kurvanya tegak karena tidak bergantung pada tingkat harga.',
      ),

      h2('4. Keseimbangan'),
      p(
        'Bayangkan perekonomian dengan PDB potensial 100. Kurva AD-nya adalah tingkat harga 200 dikurangi PDB riil, dan kurva SRAS-nya adalah tingkat harga sama dengan PDB riil.',
      ),
      image(
        '/images/ekonomi/ad-as-keseimbangan.png',
        'Diagram AD AS dengan sumbu datar PDB riil dan sumbu tegak tingkat harga. Garis biru AD menurun dari kiri atas ke kanan bawah, garis oranye SRAS menanjak dari kiri bawah ke kanan atas, dan garis putus-putus tegak LRAS berada di PDB riil 100. Ketiganya bertemu di titik E0 pada PDB riil 100 dan tingkat harga 100.',
        640,
        440,
        'Keseimbangan jangka pendek E0 kebetulan berada tepat di PDB potensial. Diagram digambar dengan matplotlib dari garis ilustrasi di sub-bab ini.',
      ),
      code(
        'text',
        `
        AD   : P = 200 - Y
        SRAS : P = Y
        200 - Y = Y  →  Y = 100 dan P = 100
        `,
        {
          caption:
            'Keseimbangan E0. P adalah tingkat harga dan Y adalah PDB riil. Angkanya ilustrasi.',
        },
      ),
      p(
        'Keseimbangan berada di titik potong AD dan SRAS. Dalam contoh ini titik itu kebetulan juga berada di LRAS, sehingga perekonomian berproduksi tepat di potensialnya. Keadaan seperti ini tidak selalu terjadi.',
      ),

      h2('5. Dua jenis kesenjangan'),
      p(
        'Bila keseimbangan berada di kiri LRAS, PDB riil di bawah potensial. Ada tenaga kerja dan mesin yang menganggur, yaitu pengangguran siklikal dari sub-bab 3.2. Keadaan ini disebut kesenjangan resesi.',
      ),
      p(
        'Bila keseimbangan berada di kanan LRAS, perekonomian berproduksi melebihi kebiasaannya, misalnya lewat lembur dan mesin yang dipakai tanpa henti. Biaya terdorong naik dan harga ikut naik. Keadaan ini disebut kesenjangan inflasi. Cara perekonomian keluar dari kedua kesenjangan menjadi bahan perdebatan di sub-bab 5.4 dan 5.5.',
      ),

      h2('Coba sendiri'),
      p(
        'Kurva AD bergeser sehingga menjadi tingkat harga 210 dikurangi PDB riil, sementara SRAS tetap. Di mana keseimbangan barunya, dan kesenjangan apa yang muncul?',
      ),
      code(
        'text',
        `
        210 - Y = Y  →  Y = 105 dan P = 105
        kesenjangan = 105 - 100 = 5, di atas potensial
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'PDB riil 105 berada di atas potensial 100, jadi muncul kesenjangan inflasi sebesar 5. Tingkat harga ikut naik dari 100 menjadi 105.',
      ),

      h2('Rangkuman'),
      ul(
        'AD adalah total belanja pada setiap tingkat harga, dan SRAS adalah total produksi pada setiap tingkat harga dalam jangka pendek.',
        'AD menurun lewat jalur kekayaan, suku bunga, dan ekspor neto, bukan karena pembeli beralih ke barang lain.',
        'SRAS menanjak karena sebagian biaya terkunci dalam jangka pendek, sedangkan LRAS tegak di PDB potensial.',
        'Keseimbangan berada di titik potong AD dan SRAS, dan bisa berada di kiri atau kanan PDB potensial.',
        'PDB riil di bawah potensial berarti kesenjangan resesi, dan di atas potensial berarti kesenjangan inflasi.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Model AD AS memberi satu petunjuk sederhana untuk membaca data. Bila AD bergeser, PDB riil dan harga bergerak ke arah yang sama. Bila SRAS bergeser, keduanya bergerak berlawanan. Petunjuk ini bisa dicoba pada data Indonesia.',
      ),
      table(
        ['Tahun', 'Pertumbuhan ekonomi', 'Inflasi setahun'],
        [
          ['2019', '5,02 persen', '2,72 persen'],
          ['2020', 'minus 2,07 persen', '1,68 persen'],
          ['2021', '3,70 persen', '1,87 persen'],
          ['2022', '5,31 persen', '5,51 persen'],
        ],
        'Pertumbuhan ekonomi dari rilis PDB BPS dan inflasi dari tabel target inflasi Bank Indonesia.',
      ),
      p(
        'Dari 2019 ke 2020, pertumbuhan anjlok dan inflasi melambat dari 2,72 menjadi 1,68 persen. Keduanya turun bersama, pola pergeseran AD ke kiri yang dibahas di sub-bab 5.3. Dari 2021 ke 2022, pertumbuhan naik dari 3,70 menjadi 5,31 persen dan inflasi naik dari 1,87 menjadi 5,51 persen. Keduanya naik bersama, pola AD yang bergeser ke kanan saat ekonomi pulih. Namun BRS BPS September 2022 menunjukkan sebagian besar lonjakan harga datang dari kenaikan harga BBM, yaitu SRAS yang bergeser ke kiri di sub-bab 5.2. Data nyata sering memuat dua pergeseran sekaligus.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Model AD AS sering dibaca seperti permintaan dan penawaran satu barang.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"AD menurun karena orang beralih ke barang yang lebih murah"',
            'Itu alasan kurva permintaan satu barang menurun',
            'Pada tingkat harga, semua harga naik bersama. AD menurun lewat jalur kekayaan, suku bunga, dan ekspor neto',
          ],
          [
            '"Harga naik berarti ekonomi sedang tumbuh pesat"',
            'Pada 2022 harga dan pertumbuhan memang naik bersama',
            'Kejutan penawaran menaikkan harga sambil menurunkan produksi. Arah harga saja tidak cukup, arah PDB riil juga harus dilihat',
          ],
          [
            '"PDB potensial adalah produksi paling besar yang mungkin"',
            'Kata potensial terdengar seperti batas atas',
            'PDB potensial adalah produksi saat sumber daya dipakai secara normal. Untuk sementara perekonomian bisa berproduksi di atasnya lewat lembur, dengan akibat harga terdorong naik',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca diagram AD AS biasanya terjadi pada sumbunya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis inflasi di sumbu tegak',
            'Yang sering diberitakan adalah inflasi',
            'Sumbu tegak model ini tingkat harga, misalnya IHK. Inflasi adalah perubahan tingkat harga dari satu titik ke titik lain',
          ],
          [
            'Memakai PDB nominal di sumbu datar',
            'PDB nominal adalah angka yang paling sering diumumkan',
            'PDB nominal sudah memuat harga, sehingga kenaikan harga terhitung dua kali. Sumbu datar harus PDB riil, seperti dibahas di sub-bab 1.3',
          ],
          [
            'Memakai angka pertumbuhan lama setelah data direvisi',
            'Angka pertama yang diumumkan terasa resmi',
            'Rilis Februari 2022 menulis pertumbuhan 2021 sebesar 3,69 persen, sedangkan rilis Februari 2023 menulisnya 3,70 persen. Pakai angka dari rilis terbaru',
          ],
        ],
      ),

      references(
        {
          label: '24.1 Macroeconomic Perspectives on Demand and Supply',
          href: 'https://openstax.org/books/principles-economics-3e/pages/24-1-macroeconomic-perspectives-on-demand-and-supply',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang sisi permintaan dan sisi penawaran',
        },
        {
          label: '24.2 Building a Model of Aggregate Demand and Aggregate Supply',
          href: 'https://openstax.org/books/principles-economics-3e/pages/24-2-building-a-model-of-aggregate-demand-and-aggregate-supply',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang kurva AD, SRAS, dan LRAS',
        },
        {
          label: 'Ekonomi Indonesia 2019 Tumbuh 5,02 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2020/02/05/900/ekonomi-indonesia-2019-tumbuh-5-02-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan ekonomi 2019',
        },
        {
          label: 'Ekonomi Indonesia 2020 Turun sebesar 2,07 Persen (c-to-c)',
          href: 'https://www.bps.go.id/id/pressrelease/2021/02/05/1811/ekonomi-indonesia-2020-turun-sebesar-2-07-persen--c-to-c-.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan ekonomi 2020',
        },
        {
          label: 'Ekonomi Indonesia Tahun 2022 Tumbuh 5,31 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2023/02/06/63086/ekonomi-indonesia-tahun-2022-tumbuh-5-31-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan ekonomi 2022 dan pertumbuhan 2021 setelah direvisi',
        },
        {
          label: 'Target Inflasi',
          href: 'https://www.bi.go.id/id/statistik/indikator/target-inflasi.aspx',
          source: 'Bank Indonesia',
          note: 'Inflasi setiap tahun 2019 sampai 2022',
        },
      ),
    ],
  ),

  written(
    'pergeseran-penawaran-agregat',
    'Pergeseran Penawaran Agregat',
    9,
    'Faktor yang menggeser SRAS dan LRAS, kejutan penawaran negatif dan stagflasi, kejutan penawaran positif dari produktivitas, peran ekspektasi dan upah yang membuat kejutan menjadi inflasi yang menetap, krisis minyak 1970an, dan kenaikan harga BBM Indonesia September 2022.',
    [
      p(
        'Pada Sabtu 3 September 2022 pukul 14.30 WIB, pemerintah menaikkan harga Pertalite dari Rp7.650 menjadi Rp10.000 per liter dan solar bersubsidi dari Rp5.150 menjadi Rp6.800 per liter. Hari itu tidak ada pabrik yang rusak dan tidak ada pekerja yang hilang. Namun hampir semua usaha, dari angkot sampai pabrik, tiba-tiba menghadapi ongkos yang lebih tinggi pada waktu yang sama.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pergeseran garis dengan PDB potensial 100 adalah ilustrasi lanjutan dari sub-bab 5.1. Harga BBM berasal dari siaran pers Kementerian ESDM tanggal 3 September 2022, dan dampaknya pada harga dari BRS BPS No. 68/10/Th. XXV tentang IHK September 2022. Cerita 1970an berasal dari penjelasan Nobel Ekonomi 2004 dan halaman sejarah inflasi Deutsche Bundesbank.',
      ),

      terms(
        {
          term: 'kejutan penawaran (supply shock)',
          meaning:
            'Peristiwa yang mengubah ongkos produksi atau kemampuan berproduksi seluruh perekonomian sekaligus. Contohnya kenaikan harga BBM September 2022.',
        },
        {
          term: 'stagflasi (stagflation)',
          meaning:
            'Menurut penjelasan Nobel 2004, pengangguran dan inflasi yang terjadi bersamaan. Contohnya negara-negara Barat pada 1970an.',
        },
        {
          term: 'biaya input (input cost)',
          meaning:
            'Harga dari apa saja yang dipakai untuk berproduksi, seperti bahan bakar, bahan baku, dan upah. Contohnya solar untuk truk pengangkut barang.',
        },
        {
          term: 'kejutan penawaran positif (positive supply shock)',
          meaning:
            'Peristiwa yang menurunkan ongkos atau menaikkan kemampuan berproduksi, sehingga SRAS bergeser ke kanan. Contohnya teknologi baru yang menaikkan produktivitas.',
        },
        {
          term: 'efek putaran kedua (second-round effect)',
          meaning:
            'Kenaikan harga lanjutan ketika pekerja dan perusahaan menyesuaikan upah dan harga mereka dengan kejutan pertama. Contohnya tuntutan kenaikan upah setelah harga minyak melonjak pada 1970an.',
        },
      ),

      h2('1. Apa yang menggeser SRAS'),
      p(
        'SRAS menggambarkan berapa banyak yang mau diproduksi perusahaan pada setiap tingkat harga, dengan biaya input tertentu. Bila biaya input berubah, seluruh kurva bergeser. Ongkos yang naik menggeser SRAS ke kiri, karena pada tingkat harga yang sama perusahaan hanya mau memproduksi lebih sedikit.',
      ),
      ul(
        'Harga energi dan bahan baku, misalnya minyak, listrik, dan bahan pangan untuk industri makanan.',
        'Upah yang berubah di luar perubahan produktivitas, misalnya karena perjanjian kerja baru.',
        'Harga yang diatur pemerintah, seperti BBM bersubsidi dan tarif angkutan, yang dibahas di sub-bab 4.2.',
        'Cuaca, bencana, dan gangguan distribusi yang mengurangi barang yang bisa dihasilkan.',
        'Produktivitas, yaitu berapa banyak yang bisa dihasilkan dari tenaga kerja dan modal yang sama.',
      ),
      p(
        'Penting dibedakan antara bergerak di sepanjang SRAS dan menggeser SRAS. Harga jual yang naik karena belanja bertambah menggerakkan perekonomian di sepanjang SRAS. Ongkos produksi yang naik menggeser SRAS itu sendiri.',
      ),

      h2('2. Kejutan penawaran negatif'),
      p(
        'Kembali ke perekonomian sub-bab 5.1. Ongkos semua perusahaan naik sehingga SRAS bergeser ke atas sebesar 10, sementara AD tetap.',
      ),
      image(
        '/images/ekonomi/sras-bergeser.png',
        'Diagram AD AS dengan garis AD biru, garis oranye SRAS0, dan garis oranye putus-putus SRAS1 yang berada lebih tinggi. Keseimbangan pindah dari E0 pada PDB riil 100 dan tingkat harga 100 ke E1 pada PDB riil 95 dan tingkat harga 105, di kiri garis tegak LRAS.',
        640,
        440,
        'Kejutan penawaran negatif menurunkan PDB riil dan menaikkan harga sekaligus. Diagram digambar dengan matplotlib dari garis ilustrasi di sub-bab ini.',
      ),
      code(
        'text',
        `
        AD    : P = 200 - Y
        SRAS1 : P = Y + 10
        200 - Y = Y + 10  →  Y = 95 dan P = 105
        PDB riil turun 5 persen, tingkat harga naik 5 persen
        `,
        { caption: 'Keseimbangan E1 setelah kejutan penawaran negatif. Angkanya ilustrasi.' },
      ),
      p(
        'PDB riil turun dari 100 menjadi 95 dan tingkat harga naik dari 100 menjadi 105. Produksi yang berkurang berarti pengangguran bertambah, dan harga yang naik berarti inflasi. Keduanya terjadi bersamaan. Inilah stagflasi.',
      ),
      p(
        'Stagflasi menempatkan pembuat kebijakan dalam pilihan yang sulit. Menambah belanja untuk memulihkan produksi akan mendorong harga lebih tinggi lagi. Menekan belanja untuk meredam harga akan menurunkan produksi lebih jauh. Tidak ada kebijakan permintaan yang bisa membalikkan keduanya sekaligus.',
      ),

      h2('3. Kejutan penawaran positif'),
      p(
        'Arah sebaliknya juga mungkin. Teknologi baru, harga energi yang turun, atau panen yang sangat baik menurunkan ongkos dan menggeser SRAS ke kanan. PDB riil naik dan harga turun, kombinasi yang jarang terjadi tetapi sangat menyenangkan.',
      ),
      p(
        'Kenaikan produktivitas yang bertahan lama, seperti dibahas di Bab 2, juga menggeser LRAS ke kanan. Itulah pertumbuhan ekonomi jangka panjang dalam bahasa model ini, yaitu PDB potensial yang terus bertambah.',
      ),

      h2('4. Ekspektasi dan upah'),
      p(
        'Kejutan penawaran seharusnya menaikkan tingkat harga satu kali. Masalahnya, kenaikan harga itu bisa memicu kenaikan berikutnya. Halaman sejarah inflasi Deutsche Bundesbank mencatat bahwa antara 1973 dan 1981, terutama saat dua krisis minyak 1973 sampai 1974 dan 1979 sampai 1980, kejutan harga minyak dan pangan melambungkan inflasi. Karena ekspektasi inflasi naik dan serikat pekerja menuntut kenaikan upah yang tinggi, kejutan-kejutan itu berubah menjadi inflasi yang menetap.',
      ),
      p(
        'Bank Indonesia menjelaskan mekanisme serupa di halaman kebijakan moneternya. Inflasi mendorong pekerja mengantisipasi kenaikan harga dengan meminta upah lebih tinggi, dan upah itu pada akhirnya dibebankan produsen kepada konsumen. Karena itu kejutan penawaran tetap diawasi bank sentral, walaupun penyebab pertamanya bukan belanja yang berlebihan.',
      ),

      h2('Coba sendiri'),
      p(
        'Teknologi baru menurunkan ongkos semua perusahaan sehingga SRAS menjadi tingkat harga sama dengan PDB riil dikurangi 10, sementara AD tetap. Di mana keseimbangan barunya?',
      ),
      code(
        'text',
        `
        200 - Y = Y - 10  →  Y = 105 dan P = 95
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'PDB riil naik menjadi 105 dan tingkat harga turun menjadi 95. Arah keduanya kembali berlawanan, tanda pergeseran penawaran. Kali ini arahnya yang menguntungkan.',
      ),

      h2('Rangkuman'),
      ul(
        'SRAS bergeser bila ongkos produksi atau kemampuan berproduksi berubah, misalnya harga energi, upah, cuaca, dan produktivitas.',
        'Kejutan penawaran negatif menurunkan PDB riil dan menaikkan harga sekaligus, yang disebut stagflasi.',
        'Stagflasi sulit diatasi dengan kebijakan permintaan, karena memulihkan produksi dan meredam harga menuntut arah yang berlawanan.',
        'Kenaikan produktivitas yang bertahan lama menggeser SRAS dan LRAS ke kanan.',
        'Ekspektasi inflasi dan tuntutan upah bisa mengubah kejutan satu kali menjadi inflasi yang menetap.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut BRS BPS No. 68/10/Th. XXV, sebulan setelah harga BBM dinaikkan, inflasi September 2022 mencapai 1,17 persen dibanding Agustus dan 5,95 persen dibanding September 2021. Kelompok transportasi naik 8,88 persen dalam sebulan dan memberi andil 1,08 poin. Bensin sendiri memberi andil 0,89 poin, disusul tarif angkutan dalam kota 0,09 poin.',
      ),
      table(
        ['Komponen, September 2022', 'Inflasi dibanding Agustus 2022', 'Andil'],
        [
          ['Inti', '0,30 persen', '0,20 poin'],
          ['Harga yang diatur pemerintah', '6,18 persen', '1,11 poin'],
          ['Bergejolak', 'Deflasi 0,79 persen', 'Deflasi 0,14 poin'],
        ],
        'Inflasi menurut komponen, September 2022, dari BRS BPS No. 68/10/Th. XXV.',
      ),
      p(
        'Lonjakan datang hampir seluruhnya dari harga yang diatur pemerintah, sementara inflasi inti hanya 0,30 persen dalam sebulan. Itulah jejak kejutan ongkos. Produksi tidak turun pada 2022, karena pada saat yang sama AD masih bergeser ke kanan seiring pemulihan dari pandemi. Pertumbuhan triwulan III 2022, triwulan ketika harga BBM naik, tetap 5,72 persen. Dua pergeseran terjadi bersamaan, dan model AD AS membantu memisahkan jejak masing-masing.',
      ),
      p(
        'Contoh internasional yang paling terkenal adalah 1970an. Menurut penjelasan Nobel Ekonomi 2004, negara-negara Barat saat itu mengalami stagflasi, dan teori yang berlaku tidak mampu menjelaskannya. Menjadi jelas bahwa naik turunnya perekonomian tidak hanya digerakkan permintaan, tetapi juga kejutan dari sisi penawaran berupa harga minyak yang naik dan pertumbuhan produktivitas yang melambat. Bundesbank menambahkan bahwa Jerman meredam inflasi akibat kejutan minyak pertama pada musim gugur 1973 relatif cepat dengan kebijakan moneter yang ketat, sehingga inflasinya tidak sampai dua digit.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kejutan penawaran sering dibaca dengan logika permintaan.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kenaikan harga BBM hanya menaikkan harga bensin"',
            'Yang berubah di SPBU hanya harga bensin dan solar',
            'BBM adalah biaya input banyak usaha. Pada September 2022 tarif angkutan dalam kota, solar, dan tarif angkutan antarkota ikut memberi andil inflasi',
          ],
          [
            '"Inflasi tinggi berarti ekonomi kepanasan"',
            'Inflasi sering muncul saat belanja melonjak',
            'Kejutan penawaran menaikkan harga sambil menurunkan produksi. Pada 1970an inflasi dan pengangguran naik bersamaan',
          ],
          [
            '"Bank sentral bisa menghapus kejutan penawaran tanpa biaya"',
            'Bank sentral bertugas menjaga harga',
            'Menekan permintaan untuk meredam harga menurunkan produksi lebih jauh. Pilihan itu selalu ada biayanya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung kejutan biasanya terjadi pada penyebut dan jangka waktu.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung kenaikan harga Pertalite dengan harga baru sebagai penyebut',
            'Harga baru adalah angka yang sedang berlaku',
            'Kenaikan 2.350 rupiah dibagi harga lama 7.650 rupiah memberi sekitar 30,72 persen. Dibagi harga baru memberi 23,50 persen, angka yang salah',
          ],
          [
            'Menyamakan inflasi bulanan September 2022 dengan inflasi tahunan',
            'Keduanya diumumkan dalam rilis yang sama',
            'Inflasi 1,17 persen adalah perubahan sebulan. Inflasi dibanding September 2021 sebesar 5,95 persen',
          ],
          [
            'Menggambar kejutan ongkos sebagai gerakan di sepanjang SRAS',
            'Harga dan jumlah sama-sama berubah',
            'Ongkos yang berubah menggeser seluruh kurva SRAS. Gerakan di sepanjang kurva terjadi bila AD yang bergeser',
          ],
        ],
      ),

      references(
        {
          label: '24.3 Shifts in Aggregate Supply',
          href: 'https://openstax.org/books/principles-economics-3e/pages/24-3-shifts-in-aggregate-supply',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pergeseran penawaran agregat',
        },
        {
          label:
            'Pengalihan Subsidi BBM: Demi Subsidi Tepat Sasaran dan Antisipasi Gejolak Minyak Dunia',
          href: 'https://www.esdm.go.id/id/media-center/arsip-berita/pengalihan-subsidi-bbm-demi-subsidi-tepat-sasaran-dan-antisipasi-gejolak-minyak-dunia',
          source: 'Kementerian Energi dan Sumber Daya Mineral',
          note: 'Harga Pertalite, solar, dan Pertamax mulai 3 September 2022',
        },
        {
          label: 'Inflasi terjadi pada September 2022 inflasi sebesar 1,17 persen',
          href: 'https://www.bps.go.id/id/pressrelease/2022/10/03/208/inflasi-terjadi-pada-september-2022-inflasi-sebesar-1-17-persen--inflasi-tertinggi-terjadi-di-bukittinggi-sebesar-1-87-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Andil bensin, kelompok transportasi, dan komponen inflasi September 2022',
        },
        {
          label: 'Ekonomi Indonesia Triwulan III-2022 Tumbuh 5,72 Persen (y-on-y)',
          href: 'https://www.bps.go.id/id/pressrelease/2022/11/07/238/ekonomi-indonesia-triwulan-iii-2022-tumbuh-5-72-persen--y-on-y-.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan triwulan III 2022',
        },
        {
          label: 'The 2004 Prize in Economic Sciences, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2004/popular-information/',
          source: 'The Nobel Prize',
          note: 'Stagflasi 1970an dan kejutan dari sisi penawaran',
        },
        {
          label: 'Inflation, lessons learnt from history',
          href: 'https://www.bundesbank.de/en/tasks/topics/inflation-lessons-learnt-from-history-666006',
          source: 'Deutsche Bundesbank',
          note: 'Krisis minyak 1973 sampai 1981, ekspektasi, dan tuntutan upah',
        },
        {
          label: 'Moneter',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/default.aspx',
          source: 'Bank Indonesia',
          note: 'Jalur ekspektasi dan tuntutan upah',
        },
      ),
    ],
  ),

  written(
    'pergeseran-permintaan-agregat',
    'Pergeseran Permintaan Agregat',
    10,
    'Faktor yang menggeser AD dari konsumsi, investasi, belanja pemerintah, dan ekspor neto, AD yang bergeser ke kiri dan kesenjangan resesi, AD yang bergeser ke kanan, efek basis dalam angka pemulihan, serta pandemi 2020 di Indonesia sebagai contoh AD yang bergeser ke kiri lengkap dengan data PDB, deflasi bulanan, dan pengangguran.',
    [
      p(
        'Awal 2020, pusat belanja sepi, perjalanan dibatalkan, dan pembeli dari luar negeri berhenti memesan. Tidak ada pabrik yang hancur dan mesin-mesin tetap di tempatnya. Namun pada triwulan II 2020, PDB Indonesia 5,32 persen lebih kecil daripada setahun sebelumnya. Yang hilang bukan kemampuan berproduksi, melainkan pembelinya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pergeseran garis dengan PDB potensial 100 adalah ilustrasi lanjutan dari sub-bab 5.1. Data 2020 berasal dari BRS BPS No. 13/02/Th. XXIV tentang pertumbuhan ekonomi 2020, rilis PDB triwulan II 2020, dan rilis IHK Juli sampai September 2020. Pengangguran Agustus 2020 dan inflasi 2020 sudah dibahas di sub-bab 3.2 dan 4.1.',
      ),

      terms(
        {
          term: 'kejutan permintaan (demand shock)',
          meaning:
            'Peristiwa yang mengubah total belanja di seluruh perekonomian sekaligus. Contohnya pandemi 2020 yang membuat rumah tangga dan perusahaan menahan belanja.',
        },
        {
          term: 'kepercayaan konsumen (consumer confidence)',
          meaning:
            'Keyakinan rumah tangga tentang pendapatan dan pekerjaan mereka di masa depan, yang ikut menentukan besar belanja sekarang. Contohnya keluarga yang menunda membeli motor karena khawatir terkena pemutusan hubungan kerja.',
        },
        {
          term: 'pembentukan modal tetap bruto (gross fixed capital formation, PMTB)',
          meaning:
            'Istilah BPS untuk investasi dalam bentuk bangunan, mesin, dan kendaraan. Contohnya PMTB yang turun 4,95 persen pada 2020.',
        },
        {
          term: 'ekspor neto (net exports)',
          meaning:
            'Ekspor dikurangi impor. Contohnya ekspor yang turun 7,70 persen dan impor yang turun 14,71 persen pada 2020.',
        },
        {
          term: 'pertumbuhan c-to-c (cumulative to cumulative)',
          meaning:
            'Menurut BPS, PDB atas dasar harga konstan kumulatif sampai suatu triwulan dibandingkan periode kumulatif yang sama tahun sebelumnya. Contohnya minus 2,07 persen untuk seluruh tahun 2020.',
        },
        {
          term: 'efek basis (base effect)',
          meaning:
            'Pertumbuhan yang tampak sangat besar atau sangat kecil karena periode pembandingnya luar biasa rendah atau tinggi. Contohnya pertumbuhan 7,07 persen pada triwulan II 2021, yang dibandingkan dengan triwulan II 2020 yang turun 5,32 persen.',
        },
      ),

      h2('1. Empat sumber permintaan'),
      p(
        'AD adalah jumlah empat jenis belanja dari Bab 1, yaitu konsumsi rumah tangga, investasi, belanja pemerintah, dan ekspor neto. Apa pun yang mengubah salah satunya pada tingkat harga yang sama akan menggeser seluruh kurva AD.',
      ),
      table(
        ['Komponen', 'Contoh yang menggeser AD ke kanan', 'Contoh yang menggeser AD ke kiri'],
        [
          [
            'Konsumsi rumah tangga',
            'Kepercayaan konsumen naik, pajak penghasilan turun',
            'Kekhawatiran kehilangan pekerjaan, pajak naik',
          ],
          [
            'Investasi',
            'Perusahaan optimis tentang penjualan, suku bunga turun',
            'Ketidakpastian, suku bunga naik',
          ],
          [
            'Belanja pemerintah',
            'Pembangunan infrastruktur, bantuan sosial',
            'Pemotongan anggaran',
          ],
          [
            'Ekspor neto',
            'Ekonomi negara mitra dagang tumbuh, rupiah melemah',
            'Ekonomi dunia melambat, rupiah menguat',
          ],
        ],
        'Faktor yang menggeser AD menurut komponennya. Bab 7, Bab 8, dan Bab 9 membahas suku bunga, anggaran pemerintah, dan nilai tukar lebih rinci.',
      ),

      h2('2. AD bergeser ke kiri'),
      p(
        'Kembali ke perekonomian sub-bab 5.1. Rumah tangga dan perusahaan mengurangi belanja sehingga AD bergeser ke bawah sebesar 10, sementara SRAS tetap.',
      ),
      image(
        '/images/ekonomi/ad-bergeser.png',
        'Diagram AD AS dengan garis biru AD0, garis biru putus-putus AD1 yang lebih rendah, garis oranye SRAS, dan garis tegak LRAS di PDB riil 100. Keseimbangan pindah dari E0 pada PDB riil 100 dan tingkat harga 100 ke E1 pada PDB riil 95 dan tingkat harga 95.',
        640,
        440,
        'Permintaan yang turun menurunkan PDB riil dan harga ke arah yang sama. Diagram digambar dengan matplotlib dari garis ilustrasi di sub-bab ini.',
      ),
      code(
        'text',
        `
        AD1  : P = 190 - Y
        SRAS : P = Y
        190 - Y = Y  →  Y = 95 dan P = 95
        kesenjangan resesi = 100 - 95 = 5
        `,
        { caption: 'Keseimbangan E1 setelah AD bergeser ke kiri. Angkanya ilustrasi.' },
      ),
      p(
        'PDB riil dan tingkat harga sama-sama turun ke 95. Perekonomian kini berada di kiri LRAS dengan kesenjangan resesi 5, dan sebagian tenaga kerja menganggur karena barangnya tidak dibeli. Inilah pengangguran siklikal dari sub-bab 3.2.',
      ),
      p(
        'Di dunia nyata tingkat harga jarang turun selebar ini, karena banyak harga dan upah sulit diturunkan, seperti dibahas di sub-bab 5.4. Yang biasanya terlihat adalah inflasi yang melambat jauh, kadang disertai deflasi pada beberapa bulan.',
      ),

      h2('3. AD bergeser ke kanan'),
      p(
        'Bila belanja bertambah, AD bergeser ke kanan. PDB riil dan harga naik bersama. Seberapa besar bagian yang menjadi produksi dan seberapa besar yang menjadi kenaikan harga bergantung pada posisi perekonomian.',
      ),
      p(
        'Bila perekonomian jauh di bawah potensial, banyak pekerja dan mesin menganggur, sehingga tambahan belanja terutama menjadi tambahan produksi. Bila perekonomian sudah di sekitar potensial, tambahan belanja terutama menjadi kenaikan harga, dan muncul kesenjangan inflasi. Perbedaan inilah yang memisahkan pandangan Keynesian dan neoklasik di dua sub-bab berikutnya.',
      ),

      h2('4. Pemulihan dan efek basis'),
      p(
        'Setelah pandemi mereda, AD bergeser kembali ke kanan. Menurut rilis BPS, ekonomi Indonesia triwulan II 2021 tumbuh 7,07 persen dibanding triwulan II 2020. Angka itu tampak luar biasa, tetapi pembandingnya adalah triwulan II 2020 yang turun 5,32 persen. Pertumbuhan yang dihitung dari dasar yang anjlok seperti ini disebut terkena efek basis.',
      ),
      code(
        'text',
        `
        PDB riil triwulan II 2020 = 2.589,6 triliun rupiah
        PDB riil triwulan II 2021 = 2.772,8 triliun rupiah
        pertumbuhan               = (2.772,8 ÷ 2.589,6 - 1) × 100 ≈ 7,07 persen
        dibanding triwulan II 2019 ≈ ((1 - 0,0532) × (1 + 0,0707) - 1) × 100 ≈ 1,4 persen dalam dua tahun
        bila tumbuh 5 persen setahun ≈ (1,05 × 1,05 - 1) × 100 = 10,25 persen dalam dua tahun
        `,
        {
          caption:
            'PDB atas dasar harga konstan 2010 dari rilis PDB BPS triwulan II 2020 dan triwulan II 2021.',
        },
      ),
      p(
        'Dua tahun setelah triwulan II 2019, PDB riil triwulan II hanya sekitar 1,4 persen lebih besar. Bila ekonomi terus tumbuh sekitar 5 persen setahun seperti 5,02 persen pada 2019, kenaikannya dalam dua tahun akan sekitar 10,25 persen. Pemulihan memang terjadi, tetapi angka pertumbuhan yang tinggi itu terutama mencerminkan dasar yang rendah, bukan perekonomian yang sudah melampaui keadaan sebelum pandemi.',
      ),

      h2('Coba sendiri'),
      p(
        'Dari keseimbangan E0, belanja bertambah sehingga AD menjadi tingkat harga 210 dikurangi PDB riil. Bandingkan arah PDB riil dan harga dengan kejutan penawaran negatif di sub-bab 5.2.',
      ),
      code(
        'text',
        `
        AD naik   : 210 - Y = Y       →  Y = 105, P = 105   searah
        SRAS naik : 200 - Y = Y + 10  →  Y = 95,  P = 105   berlawanan
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Tingkat harganya sama-sama naik ke 105, tetapi PDB riil bergerak berlawanan. Dari harga saja keduanya tidak bisa dibedakan. Yang membedakan adalah arah PDB riil.',
      ),

      h2('Rangkuman'),
      ul(
        'AD bergeser bila konsumsi, investasi, belanja pemerintah, atau ekspor neto berubah pada tingkat harga yang sama.',
        'AD yang bergeser ke kiri menurunkan PDB riil dan harga bersama-sama, dan menimbulkan kesenjangan resesi.',
        'Di dunia nyata harga jarang turun lebar, sehingga AD yang turun biasanya terlihat sebagai inflasi yang melambat.',
        'AD yang bergeser ke kanan menaikkan PDB riil dan harga, dengan porsi yang bergantung pada jarak ke potensial.',
        'Arah PDB riil dan harga yang searah menandakan pergeseran AD, dan yang berlawanan menandakan pergeseran SRAS.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut BRS BPS No. 13/02/Th. XXIV, ekonomi Indonesia 2020 mengalami kontraksi 2,07 persen. Kontraksi terjadi pada hampir semua komponen pengeluaran, kecuali konsumsi pemerintah yang tumbuh 1,94 persen.',
      ),
      table(
        ['Komponen pengeluaran, 2020', 'Pertumbuhan c-to-c'],
        [
          ['Konsumsi rumah tangga', 'minus 2,63 persen'],
          ['Konsumsi lembaga nonprofit yang melayani rumah tangga', 'minus 4,29 persen'],
          ['Konsumsi pemerintah', '1,94 persen'],
          ['Pembentukan modal tetap bruto', 'minus 4,95 persen'],
          ['Ekspor barang dan jasa', 'minus 7,70 persen'],
          ['Impor barang dan jasa', 'minus 14,71 persen'],
          ['PDB', 'minus 2,07 persen'],
        ],
        'Pertumbuhan PDB menurut pengeluaran 2020, dari BRS BPS No. 13/02/Th. XXIV.',
      ),
      p(
        'Arah harga sejalan dengan model. Rilis IHK BPS mencatat deflasi bulanan 0,10 persen pada Juli 2020, lalu 0,05 persen pada Agustus dan 0,05 persen pada September. Inflasi setahun 2020 hanya 1,68 persen, di bawah rentang sasaran Bank Indonesia, dan TPT Agustus 2020 naik menjadi 7,07 persen. Produksi turun, harga melambat, dan pengangguran naik. Semuanya cocok dengan AD yang bergeser ke kiri.',
      ),
      p(
        'Pandemi juga mengganggu sisi penawaran, misalnya lewat pembatasan kegiatan. Namun bila penawaran yang paling terpukul, harga akan terdorong naik. Data harga 2020 yang justru melambat memberi petunjuk bahwa pukulan terbesar datang dari sisi permintaan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Data pengeluaran sering dibaca tanpa memperhatikan tanda dan cara hitungnya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Impor yang turun ikut menurunkan PDB"',
            'Semua komponen yang turun terdengar buruk bagi PDB',
            'Impor adalah faktor pengurang dalam PDB menurut pengeluaran. Impor yang turun 14,71 persen justru mengurangi kontraksi PDB 2020, walaupun penurunannya juga tanda permintaan yang lemah',
          ],
          [
            '"Resesi selalu membuat harga naik"',
            'Masa sulit sering diingat sebagai masa harga mahal',
            'Resesi karena permintaan turun menekan harga. Pada Juli sampai September 2020 Indonesia justru mengalami deflasi bulanan',
          ],
          [
            '"Pandemi adalah murni kejutan penawaran"',
            'Pembatasan kegiatan menghentikan sebagian produksi',
            'Pembatasan memang mengganggu penawaran, tetapi harga yang melambat menunjukkan permintaan yang turun lebih dominan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca rilis PDB biasanya terjadi pada cara membandingkan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan pertumbuhan triwulanan dengan pertumbuhan setahun',
            'Keduanya disebut pertumbuhan ekonomi',
            'Triwulan II 2020 minus 5,32 persen dibanding triwulan II 2019, sedangkan seluruh 2020 minus 2,07 persen dibanding 2019. Periodenya berbeda',
          ],
          [
            'Membaca pertumbuhan q-to-q triwulan IV sebagai lonjakan belanja pemerintah',
            'Konsumsi pemerintah triwulan IV 2020 tumbuh 27,15 persen dibanding triwulan III',
            'Belanja pemerintah memang menumpuk di akhir tahun. Pertumbuhan setahunnya 1,94 persen',
          ],
          [
            'Menyebut AD turun hanya dari angka PDB',
            'PDB yang turun terlihat jelas',
            'PDB juga turun saat SRAS bergeser ke kiri. Arah harga harus diperiksa untuk membedakannya',
          ],
        ],
      ),

      references(
        {
          label: '24.4 Shifts in Aggregate Demand',
          href: 'https://openstax.org/books/principles-economics-3e/pages/24-4-shifts-in-aggregate-demand',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pergeseran permintaan agregat',
        },
        {
          label: 'Ekonomi Indonesia 2020 Turun sebesar 2,07 Persen (c-to-c)',
          href: 'https://www.bps.go.id/id/pressrelease/2021/02/05/936/ekonomi-indonesia-2020-turun-sebesar-2-07-persen--c-to-c-.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan PDB menurut pengeluaran 2020 dan definisi c-to-c',
        },
        {
          label: 'Ekonomi Indonesia Triwulan II 2020 Turun 5,32 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2020/08/05/904/ekonomi-indonesia-triwulan-ii-2020-turun-5-32-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan dan PDB riil triwulan II 2020',
        },
        {
          label: 'Ekonomi Indonesia Triwulan II 2021 Tumbuh 7,07 Persen (y-on-y)',
          href: 'https://www.bps.go.id/id/pressrelease/2021/08/05/940/ekonomi-indonesia-triwulan-ii-2021-tumbuh-7-07-persen--y-on-y-.html',
          source: 'Badan Pusat Statistik',
          note: 'Pertumbuhan dan PDB riil triwulan II 2021',
        },
        {
          label: 'Deflasi terjadi pada Juli 2020 sebesar 0,10 persen',
          href: 'https://www.bps.go.id/id/pressrelease/2020/08/03/848/deflasi-terjadi-pada-juli-2020-sebesar-0-10-persen--deflasi-tertinggi-terjadi-di-manokwari-sebesar-1-09-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Deflasi bulanan Juli 2020',
        },
        {
          label: 'Deflasi terjadi pada Agustus 2020 sebesar 0,05 persen',
          href: 'https://www.bps.go.id/id/pressrelease/2020/09/01/850/deflasi-terjadi-pada-agustus-2020-sebesar-0-05-persen--deflasi-tertinggi-terjadi-di-kupang-sebesar-0-92-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Deflasi bulanan Agustus 2020',
        },
        {
          label: 'Deflasi terjadi pada September 2020 sebesar 0,05 persen',
          href: 'https://www.bps.go.id/id/pressrelease/2020/10/01/852/deflasi-terjadi-pada-september-2020-sebesar-0-05-persen--deflasi-tertinggi-terjadi-di-timika-sebesar-0-83-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Deflasi bulanan September 2020',
        },
      ),
    ],
  ),

  written(
    'pandangan-keynesian-dan-pengganda',
    'Pandangan Keynesian dan Pengganda',
    9,
    'Hukum Say dan hukum Keynes, alasan harga dan upah kaku dalam jangka pendek, kecenderungan mengonsumsi marjinal, pengganda belanja beserta kebocorannya lewat pajak dan impor, kebijakan yang menggeser AD, dan konsumsi pemerintah Indonesia 2020 yang tumbuh saat komponen lain turun.',
    [
      p(
        'Pemerintah membangun pasar baru senilai Rp100 miliar. Uang itu menjadi upah tukang dan laba pemasok bahan. Para tukang membelanjakan sebagian upahnya di warung, pemilik warung membelanjakan sebagian pendapatannya untuk menambah stok, dan pemasok stok itu belanja lagi. Ketika semua putaran itu dijumlahkan, tambahan belanja di seluruh perekonomian bisa jauh lebih besar daripada Rp100 miliar.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pasar baru, putaran belanja, dan angka kecenderungan mengonsumsi adalah ilustrasi. Data konsumsi pemerintah 2020 berasal dari BRS BPS No. 13/02/Th. XXIV. Gambaran tentang warisan Keynes dalam penelitian ekonomi berasal dari penjelasan Nobel Ekonomi 2004.',
      ),

      terms(
        {
          term: 'hukum Say (Say’s law)',
          meaning:
            'Pandangan yang dinamai menurut ekonom Prancis Jean-Baptiste Say, bahwa penawaran menciptakan permintaannya sendiri, karena setiap produksi menghasilkan pendapatan yang akan dibelanjakan. Contohnya pabrik baru yang upah pekerjanya menjadi belanja di toko sekitar.',
        },
        {
          term: 'hukum Keynes (Keynes’ law)',
          meaning:
            'Pandangan yang dinamai menurut ekonom Inggris John Maynard Keynes, bahwa permintaan menciptakan penawarannya sendiri, karena saat banyak pekerja dan mesin menganggur, produksi akan mengikuti belanja. Contohnya pabrik yang menambah shift begitu pesanan naik.',
        },
        {
          term: 'harga dan upah kaku (sticky prices and wages)',
          meaning:
            'Harga dan upah yang tidak langsung turun saat permintaan melemah. Contohnya upah dalam kontrak kerja setahun.',
        },
        {
          term: 'kecenderungan mengonsumsi marjinal (marginal propensity to consume, MPC)',
          meaning:
            'Bagian dari tambahan pendapatan yang dibelanjakan untuk konsumsi. Contohnya MPC 0,8 bila tambahan pendapatan Rp100.000 dibelanjakan Rp80.000.',
        },
        {
          term: 'pengganda (multiplier)',
          meaning:
            'Angka yang menunjukkan berapa kali tambahan belanja awal berlipat menjadi tambahan belanja total. Contohnya pengganda 5 bila MPC 0,8 dan tidak ada kebocoran.',
        },
        {
          term: 'kebocoran (leakage)',
          meaning:
            'Bagian pendapatan yang tidak kembali menjadi belanja barang dalam negeri, yaitu tabungan, pajak, dan impor. Contohnya pajak 10 persen dari setiap tambahan pendapatan.',
        },
        {
          term: 'kecenderungan mengimpor marjinal (marginal propensity to import, MPM)',
          meaning:
            'Bagian dari tambahan pendapatan yang dibelanjakan untuk barang impor. Contohnya MPM 0,1 bila tambahan pendapatan Rp100.000 dipakai membeli barang impor Rp10.000.',
        },
      ),

      h2('1. Dua hukum'),
      p(
        'Hukum Say mengatakan penawaran menciptakan permintaannya sendiri. Setiap barang yang diproduksi menghasilkan pendapatan bagi pekerja, pemilik modal, dan pemasok, dan pendapatan itu akan dibelanjakan. Karena itu, menurut pandangan ini, kekurangan permintaan secara umum tidak akan bertahan lama, dan yang menentukan besar perekonomian adalah kemampuan berproduksinya.',
      ),
      p(
        'Hukum Keynes membalik arah itu. Saat banyak pekerja menganggur dan banyak pabrik beroperasi di bawah kapasitas, perusahaan mau berproduksi lebih banyak asalkan ada pembeli. Produksi mengikuti belanja. Menurut penjelasan Nobel Ekonomi 2004, sampai 1970an warisan Keynes dan Depresi Besar mendominasi penelitian tentang naik turunnya perekonomian, dan naik turun itu terutama dipandang sebagai akibat perubahan permintaan.',
      ),
      p(
        'Dalam bahasa model AD AS, hukum Keynes paling cocok di bagian SRAS yang landai, jauh di bawah potensial. Hukum Say paling cocok di LRAS, ketika harga dan upah sudah sempat menyesuaikan.',
      ),

      h2('2. Kenapa harga dan upah kaku'),
      p(
        'Inti pandangan Keynesian adalah harga dan upah tidak langsung turun saat permintaan melemah. Upah banyak pekerja diatur kontrak, dan pekerja menolak pemotongan upah nominal karena terasa tidak adil. Perusahaan juga enggan mengubah harga terlalu sering karena ada biaya menu dari sub-bab 4.3.',
      ),
      p(
        'Bila harga dan upah kaku, perekonomian menyesuaikan diri lewat jumlah. Pesanan yang berkurang dijawab dengan produksi yang berkurang dan pekerja yang dirumahkan, bukan dengan harga yang lebih murah. Kesenjangan resesi bisa bertahan lama, dan menurut pandangan ini menunggu harga turun dengan sendirinya terlalu mahal ongkosnya.',
      ),

      h2('3. Pengganda'),
      p(
        'Kembali ke pasar baru senilai Rp100 miliar. Misalkan setiap orang membelanjakan 80 persen dari tambahan pendapatannya, artinya MPC 0,8, dan belum ada pajak maupun impor.',
      ),
      image(
        '/images/ekonomi/pengganda.png',
        'Diagram batang jumlah belanja kumulatif dalam miliar rupiah setelah setiap putaran belanja, dari putaran 1 sampai 15. Batang pertama 100, batang kedua 180, batang kelima sekitar 336,2, dan batang kesepuluh sekitar 446,3. Batang makin tinggi tetapi tambahannya makin kecil, mendekati garis putus-putus batas 500.',
        640,
        440,
        'Setiap putaran menambah 80 persen dari putaran sebelumnya, dan jumlahnya mendekati 500. Diagram digambar dengan matplotlib dari rumus pengganda di sub-bab ini.',
      ),
      code(
        'text',
        `
        putaran 1, 2, 3, 4 : 100 + 80 + 64 + 51,2 + ...
        setelah 5 putaran  : 100 × (1 - 0,8^5) ÷ (1 - 0,8) ≈ 336,16 miliar rupiah
        setelah 10 putaran : 100 × (1 - 0,8^10) ÷ (1 - 0,8) ≈ 446,31 miliar rupiah
        pengganda          : 1 ÷ (1 - 0,8) = 5
        total              : 100 × 5 = 500 miliar rupiah
        `,
        { caption: 'Pengganda belanja dengan MPC 0,8 tanpa pajak dan impor. Angkanya ilustrasi.' },
      ),
      p(
        'Belanja awal Rp100 miliar berlipat menjadi Rp500 miliar. Pengganda dihitung dari 1 dibagi bagian yang tidak dibelanjakan, yaitu 1 dikurangi MPC. Makin besar MPC, makin besar penggandanya.',
      ),

      h2('4. Kebocoran'),
      p(
        'Perekonomian nyata punya lebih banyak kebocoran. Misalkan 10 persen dari setiap tambahan pendapatan diambil pajak, MPC dari pendapatan setelah pajak tetap 0,8, dan 0,1 dari setiap tambahan pendapatan dibelanjakan untuk barang impor yang tidak menambah produksi dalam negeri.',
      ),
      code(
        'text',
        `
        belanja dalam negeri per rupiah pendapatan = 0,8 × (1 - 0,10) - 0,1 = 0,62
        pengganda = 1 ÷ (1 - 0,62) ≈ 2,63
        total     ≈ 100 × 2,63 ≈ 263,16 miliar rupiah
        `,
        { caption: 'Pengganda dengan pajak 10 persen dan MPM 0,1. Angkanya ilustrasi.' },
      ),
      p(
        'Pengganda turun dari 5 menjadi sekitar 2,63. Perekonomian yang terbuka dan memungut pajak punya pengganda yang jauh lebih kecil daripada rumus sederhana. Pengganda juga mengecil bila perekonomian sudah dekat potensial, karena sebagian tambahan belanja menjadi kenaikan harga, bukan tambahan produksi.',
      ),

      h2('5. Kebijakan yang menggeser AD'),
      p(
        'Dari pandangan Keynesian lahir resep kebijakan yang sederhana. Saat terjadi kesenjangan resesi, pemerintah menambah belanja atau memotong pajak, dan bank sentral menurunkan suku bunga, agar AD bergeser ke kanan. Saat terjadi kesenjangan inflasi, arahnya dibalik. Bab 7 dan Bab 8 membahas kebijakan moneter dan fiskal, termasuk batas dan risikonya.',
      ),

      h2('Coba sendiri'),
      p(
        'MPC sebuah perekonomian 0,75. Berapa pengganda dan total belanja dari tambahan belanja Rp100 miliar tanpa kebocoran lain? Lalu hitung ulang dengan pajak 20 persen dan MPM 0,1.',
      ),
      code(
        'text',
        `
        tanpa kebocoran lain : 1 ÷ (1 - 0,75) = 4, total 400 miliar rupiah
        dengan kebocoran     : 0,75 × (1 - 0,20) - 0,1 = 0,5
                               1 ÷ (1 - 0,5) = 2, total 200 miliar rupiah
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p('Pajak dan impor memotong pengganda menjadi separuhnya, dari 4 menjadi 2.'),

      h2('Rangkuman'),
      ul(
        'Hukum Say menyatakan penawaran menciptakan permintaan, dan hukum Keynes menyatakan permintaan menciptakan penawaran saat banyak sumber daya menganggur.',
        'Harga dan upah yang kaku membuat perekonomian menyesuaikan diri lewat produksi dan lapangan kerja, bukan lewat harga.',
        'Pengganda sederhana sama dengan 1 dibagi 1 dikurangi MPC.',
        'Pajak, impor, dan tabungan adalah kebocoran yang mengecilkan pengganda.',
        'Pandangan Keynesian menganjurkan kebijakan yang menggeser AD untuk menutup kesenjangan resesi dan inflasi.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut BRS BPS No. 13/02/Th. XXIV, pada 2020 kontraksi terjadi pada hampir semua komponen PDB pengeluaran, kecuali konsumsi pemerintah yang tumbuh 1,94 persen. Konsumsi rumah tangga turun 2,63 persen, investasi atau PMTB turun 4,95 persen, dan ekspor turun 7,70 persen.',
      ),
      p(
        'Dalam bahasa sub-bab ini, belanja pemerintah adalah satu-satunya komponen yang tetap tumbuh saat belanja lain menyusut, sehingga ia menahan pergeseran AD ke kiri. Menurut logika pengganda, setiap rupiah belanja itu juga menjadi pendapatan bagi pekerja dan pemasok yang sebagian dibelanjakan lagi. BRS itu sendiri tidak menghitung pengganda belanja pemerintah, dan besar pengganda yang sebenarnya bergantung pada kebocoran, sehingga dampak pastinya perlu dihitung dengan model yang lebih lengkap.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pengganda sering dibaca lebih besar daripada kenyataannya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Menabung selalu baik bagi perekonomian"',
            'Menabung baik bagi setiap keluarga',
            'Saat resesi, bila semua orang menambah tabungan sekaligus, belanja turun dan pendapatan ikut turun. Dalam jangka panjang tabungan membiayai investasi seperti dibahas di Bab 2',
          ],
          [
            '"Setiap belanja pemerintah pasti berlipat lima kali"',
            'Rumus pengganda dengan MPC 0,8 memberi 5',
            'Pajak dan impor memotong pengganda. Dengan pajak 10 persen dan MPM 0,1 penggandanya hanya sekitar 2,63',
          ],
          [
            '"Pandangan Keynesian berarti pemerintah harus selalu defisit"',
            'Kebijakan Keynesian identik dengan menambah belanja',
            'Resepnya simetris. Saat kesenjangan inflasi, pandangan yang sama menganjurkan belanja dikurangi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung pengganda biasanya terjadi pada penyebutnya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung pengganda sebagai 1 dibagi MPC',
            'MPC adalah angka yang diketahui',
            'Penyebutnya bagian yang tidak dibelanjakan. Dengan MPC 0,8, 1 dibagi 0,8 memberi 1,25, sedangkan yang benar 1 dibagi 0,2, yaitu 5',
          ],
          [
            'Mengurangkan MPM dari MPC sebelum pajak',
            'Urutan hitungannya terasa tidak penting',
            'MPC berlaku untuk pendapatan setelah pajak, jadi 0,8 dikali 0,9 dulu, baru dikurangi 0,1, sehingga hasilnya 0,62',
          ],
          [
            'Menganggap seluruh putaran terjadi seketika',
            'Rumus langsung memberi angka akhir',
            'Putaran belanja butuh waktu. Setelah sepuluh putaran baru terkumpul sekitar 446,31 dari 500 miliar rupiah',
          ],
        ],
      ),

      references(
        {
          label: '24.6 Keynes’ Law and Say’s Law in the AD/AS Model',
          href: 'https://openstax.org/books/principles-economics-3e/pages/24-6-keynes-law-and-says-law-in-the-ad-as-model',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang hukum Keynes dan hukum Say',
        },
        {
          label: '25.1 Aggregate Demand in Keynesian Analysis',
          href: 'https://openstax.org/books/principles-economics-3e/pages/25-1-aggregate-demand-in-keynesian-analysis',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang permintaan agregat dalam analisis Keynesian',
        },
        {
          label: '25.2 The Building Blocks of Keynesian Analysis',
          href: 'https://openstax.org/books/principles-economics-3e/pages/25-2-the-building-blocks-of-keynesian-analysis',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang harga kaku dan pengganda',
        },
        {
          label: '25.4 The Keynesian Perspective on Market Forces',
          href: 'https://openstax.org/books/principles-economics-3e/pages/25-4-the-keynesian-perspective-on-market-forces',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pandangan Keynesian terhadap pasar',
        },
        {
          label: 'Ekonomi Indonesia 2020 Turun sebesar 2,07 Persen (c-to-c)',
          href: 'https://www.bps.go.id/id/pressrelease/2021/02/05/936/ekonomi-indonesia-2020-turun-sebesar-2-07-persen--c-to-c-.html',
          source: 'Badan Pusat Statistik',
          note: 'Konsumsi pemerintah 2020 yang tumbuh saat komponen lain turun',
        },
        {
          label: 'The 2004 Prize in Economic Sciences, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2004/popular-information/',
          source: 'The Nobel Prize',
          note: 'Warisan Keynes dan Depresi Besar dalam penelitian naik turunnya perekonomian',
        },
      ),
    ],
  ),

  written(
    'pandangan-neoklasik-dan-kurva-phillips',
    'Pandangan Neoklasik dan Kurva Phillips',
    11,
    'Pandangan neoklasik tentang harga yang lentur dan PDB potensial, kurva Phillips dan kritiknya oleh Friedman, Phelps, dan Lucas, ekspektasi rasional, masalah konsistensi waktu dan kredibilitas bank sentral, data pengangguran dan inflasi Indonesia 2019 sampai 2025, serta perpaduan pandangan Keynesian dan neoklasik.',
    [
      p(
        'Pada 1960an, banyak ekonom percaya pemerintah bisa memilih di antara dua keadaan. Pengangguran yang rendah dengan inflasi agak tinggi, atau inflasi yang rendah dengan pengangguran agak tinggi. Pilihan itu tampak didukung data dari banyak negara. Lalu datang 1970an, ketika inflasi dan pengangguran naik bersama-sama.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Penyesuaian jangka panjang dengan PDB potensial 100 adalah ilustrasi lanjutan dari sub-bab 5.3. Sejarah kurva Phillips berasal dari penjelasan Nobel Ekonomi 1976, 1995, 2004, dan 2006. Data Indonesia memakai TPT Agustus dari rilis Sakernas BPS dan inflasi setiap tahun dari tabel target inflasi Bank Indonesia, yang sudah dibahas di sub-bab 3.2 dan 4.1.',
      ),

      terms(
        {
          term: 'pandangan neoklasik (neoclassical perspective)',
          meaning:
            'Pandangan bahwa harga dan upah cukup lentur sehingga dalam jangka panjang perekonomian kembali ke PDB potensial dengan sendirinya. Contohnya upah yang akhirnya turun saat banyak pekerja menganggur.',
        },
        {
          term: 'kurva Phillips (Phillips curve)',
          meaning:
            'Hubungan negatif antara inflasi dan pengangguran. Contohnya pandangan 1960an bahwa menurunkan pengangguran harus dibayar dengan inflasi yang lebih tinggi.',
        },
        {
          term: 'kurva Phillips dengan ekspektasi (expectations-augmented Phillips curve)',
          meaning:
            'Menurut penjelasan Nobel 2006 tentang karya Edmund Phelps, kurva Phillips yang memasukkan ekspektasi, sehingga pada tingkat pengangguran tertentu kenaikan inflasi yang diharapkan sebesar satu poin menaikkan inflasi sebesar satu poin. Contohnya pekerja yang meminta upah lebih tinggi karena menduga harga akan naik.',
        },
        {
          term: 'ekspektasi adaptif (adaptive expectations)',
          meaning:
            'Perkiraan tentang masa depan yang dibentuk dari pengalaman masa lalu. Contohnya menduga inflasi tahun depan sama dengan inflasi tahun ini.',
        },
        {
          term: 'ekspektasi rasional (rational expectations)',
          meaning:
            'Menurut penjelasan Nobel 1995 tentang karya Robert Lucas, perkiraan yang benar-benar melihat ke depan dan memakai semua informasi yang tersedia tanpa kesalahan yang sistematis. Contohnya pedagang yang ikut memperhitungkan pengumuman kebijakan bank sentral.',
        },
        {
          term: 'konsistensi waktu (time consistency)',
          meaning:
            'Menurut penjelasan Nobel 2004, masalah ketika kebijakan yang terbaik saat diumumkan menjadi menggoda untuk ditinggalkan setelah masyarakat menyesuaikan diri dengannya. Contohnya bank sentral yang menjanjikan inflasi rendah lalu tergoda menurunkan suku bunga demi pengangguran yang lebih rendah sesaat.',
        },
      ),

      h2('1. Jangka panjang menurut pandangan neoklasik'),
      p(
        'Pandangan neoklasik menerima bahwa harga dan upah bisa kaku sebentar, tetapi menekankan bahwa dalam jangka panjang semuanya menyesuaikan. Kembali ke kesenjangan resesi di sub-bab 5.3. Banyak pekerja menganggur, sehingga lama-lama upah dan harga input turun. Ongkos yang turun menggeser SRAS ke kanan sampai perekonomian kembali ke PDB potensial.',
      ),
      code(
        'text',
        `
        jangka pendek  : AD1 P = 190 - Y dan SRAS P = Y       →  Y = 95,  P = 95
        jangka panjang : SRAS bergeser menjadi P = Y - 10   →  Y = 100, P = 90
        `,
        { caption: 'Penyesuaian jangka panjang setelah AD bergeser ke kiri. Angkanya ilustrasi.' },
      ),
      p(
        'Dalam jangka panjang PDB riil kembali ke 100. Yang tersisa dari turunnya AD hanyalah tingkat harga yang lebih rendah, 90. Dengan logika yang sama, AD yang bergeser ke kanan dalam jangka panjang hanya menaikkan harga. Karena itu pandangan neoklasik ragu terhadap kebijakan yang terus menggeser AD, dan lebih menekankan hal-hal yang menggeser LRAS, yaitu produktivitas dari Bab 2.',
      ),

      h2('2. Kurva Phillips'),
      p(
        'Menurut penjelasan Nobel Ekonomi 2006, pandangan yang berlaku pada 1960an adalah ada hubungan negatif yang stabil antara inflasi dan pengangguran, yang disebut kurva Phillips. Hubungan itu tampak terbukti oleh data dari beberapa negara. Artinya kebijakan ekonomi bisa memilih antara inflasi rendah dan pengangguran rendah. Dengan memperbesar permintaan lewat kebijakan fiskal dan moneter, pengangguran bisa diturunkan dengan harga berupa inflasi yang lebih tinggi.',
      ),
      p(
        'Penjelasan yang sama mencatat masalahnya. Kurva Phillips hanyalah hubungan statistik, tanpa kaitan yang jelas dengan perilaku perusahaan dan rumah tangga, dan tanpa teori tentang tingkat pengangguran terendah yang mungkin.',
      ),

      h2('3. Ekspektasi mengubah segalanya'),
      p(
        'Pada akhir 1960an, Edmund Phelps menunjukkan bahwa inflasi tidak hanya bergantung pada pengangguran, tetapi juga pada ekspektasi perusahaan dan pekerja tentang kenaikan harga dan upah. Menurut penjelasan Nobel 2006, kesimpulannya adalah tidak ada pilihan jangka panjang antara inflasi dan pengangguran, karena ekspektasi inflasi akan menyesuaikan diri dengan inflasi yang terjadi. Upaya menekan pengangguran di bawah tingkat keseimbangannya secara permanen hanya menghasilkan inflasi yang terus naik.',
      ),
      p(
        'Siaran pers Nobel Ekonomi 1976 menyebut Milton Friedman sebagai yang pertama menunjukkan bahwa pilihan sederhana antara pengangguran dan inflasi hanyalah gejala sementara, dan dalam jangka lebih panjang, lebih dari lima tahun, pilihan itu tidak ada. Menurut penjelasan Nobel 1995, kritik Friedman dan Phelps masih memakai ekspektasi adaptif. Robert Lucas kemudian memakai ekspektasi rasional untuk memberi penjelasan teoretis yang memuaskan tentang kurva Phillips yang miring dalam jangka pendek tetapi tegak dalam jangka panjang.',
      ),
      p(
        'Penjelasan Nobel 2004 tentang karya Finn Kydland dan Edward Prescott menambah satu lapis. Pembuat kebijakan yang tidak terikat aturan sering berakhir dengan inflasi tinggi walaupun menyatakan menginginkan inflasi rendah, karena setelah masyarakat percaya inflasi akan rendah, ada godaan untuk melonggarkan kebijakan demi pengangguran yang lebih rendah sesaat. Karena itu rancangan kelembagaan menentukan kebijakan mana yang kredibel. Bank Indonesia menerapkan kerangka penargetan inflasi sejak 1 Juli 2005, dan menurut halamannya sasaran inflasi yang eksplisit dan diumumkan secara transparan memberi sinyal komitmen bank sentral dan memperkuat kepercayaan publik.',
      ),

      h2('4. Perpaduan dua pandangan'),
      p(
        'Kedua pandangan tidak saling meniadakan. Dalam jangka pendek, saat harga dan upah kaku, pandangan Keynesian lebih cocok dan kebijakan permintaan bisa mengurangi kesenjangan. Dalam jangka panjang, saat semua harga sempat menyesuaikan, pandangan neoklasik lebih cocok dan yang menentukan besar perekonomian adalah PDB potensial. Penjelasan Nobel 2006 mencatat bahwa bank sentral kini rutin mendasarkan keputusan suku bunganya pada perkiraan tingkat pengangguran keseimbangan dan pada pilihan antara dampak kebijakan dalam jangka waktu yang berbeda.',
      ),

      h2('Coba sendiri'),
      p(
        'Menurut kurva Phillips dengan ekspektasi, pada tingkat pengangguran tertentu inflasinya 3 persen ketika inflasi yang diharapkan 3 persen. Bila inflasi yang diharapkan naik menjadi 5 persen sementara pengangguran tetap, berapa inflasinya?',
      ),
      code(
        'text',
        `
        kenaikan inflasi yang diharapkan = 5 - 3 = 2 poin
        inflasi baru = 3 + 2 = 5 persen
        `,
        {
          caption:
            'Jawaban Coba sendiri, dengan aturan satu banding satu dari penjelasan Nobel 2006.',
        },
      ),
      p(
        'Inflasi naik menjadi 5 persen tanpa pengangguran turun sedikit pun. Inilah sebabnya bank sentral sangat memperhatikan ekspektasi inflasi.',
      ),

      h2('Rangkuman'),
      ul(
        'Pandangan neoklasik menekankan bahwa harga dan upah menyesuaikan dalam jangka panjang, sehingga perekonomian kembali ke PDB potensial.',
        'Kurva Phillips 1960an menjanjikan pilihan antara inflasi dan pengangguran.',
        'Phelps dan Friedman menunjukkan pilihan itu hanya ada dalam jangka pendek karena ekspektasi menyesuaikan.',
        'Lucas memakai ekspektasi rasional, dan Kydland dan Prescott menunjukkan pentingnya kebijakan yang kredibel.',
        'Pandangan Keynesian cocok untuk jangka pendek dan pandangan neoklasik untuk jangka panjang.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Diagram berikut memasangkan TPT Agustus dengan inflasi setahun Indonesia dari 2019 sampai 2025.',
      ),
      image(
        '/images/ekonomi/phillips-indonesia.png',
        'Diagram titik dengan sumbu datar TPT Agustus dan sumbu tegak inflasi setahun, satu titik untuk setiap tahun 2019 sampai 2025. Titik 2020 berada di kanan bawah dengan TPT 7,07 dan inflasi 1,68, dan 2021 di dekatnya. Titik 2022 berada paling atas dengan inflasi 5,51 dan TPT 5,86. Titik 2024 berada di kiri bawah dengan TPT 4,91 dan inflasi 1,57. Titik 2019, 2023, dan 2025 berkumpul di sekitar TPT 5 dan inflasi 2,6 sampai 2,9.',
        640,
        440,
        'Titik-titiknya tidak membentuk garis menurun yang rapi. Diagram digambar dengan matplotlib dari rilis Sakernas BPS dan tabel target inflasi Bank Indonesia.',
      ),
      table(
        ['Tahun', 'TPT Agustus', 'Inflasi setahun'],
        [
          ['2019', '5,23 persen', '2,72 persen'],
          ['2020', '7,07 persen', '1,68 persen'],
          ['2021', '6,49 persen', '1,87 persen'],
          ['2022', '5,86 persen', '5,51 persen'],
          ['2023', '5,32 persen', '2,61 persen'],
          ['2024', '4,91 persen', '1,57 persen'],
          ['2025', '4,85 persen', '2,92 persen'],
        ],
        'TPT Agustus dari rilis Sakernas BPS dan inflasi setiap tahun dari tabel target inflasi Bank Indonesia.',
      ),
      p(
        'Tahun 2020 dan 2021 cocok dengan kurva Phillips, karena pengangguran tinggi bersamaan dengan inflasi rendah saat AD bergeser ke kiri. Tahun 2022 punya inflasi tertinggi, tetapi lonjakannya datang dari kenaikan harga BBM, kejutan penawaran dari sub-bab 5.2, bukan dari pengangguran yang sangat rendah. Tahun 2024 punya inflasi terendah sekaligus pengangguran yang rendah, kebalikan dari kurva Phillips sederhana. Tujuh titik ini terlalu sedikit untuk menyimpulkan apa pun dengan yakin, tetapi cukup untuk menunjukkan bahwa kejutan penawaran dan ekspektasi bisa menutupi hubungan itu.',
      ),
      p(
        'Pelajaran yang sama datang dari 1970an. Menurut penjelasan Nobel 2004, negara-negara Barat saat itu mengalami stagflasi, pengangguran dan inflasi sekaligus, dan teori yang berlaku tidak mampu menjelaskannya. Penjelasan Nobel 1995 mencatat bahwa pengalaman 1970an dan 1980an menunjukkan inflasi yang lebih tinggi tidak memberi kenaikan lapangan kerja yang permanen, dan pandangan ini kini menjadi landasan kebijakan moneter di sejumlah negara yang berusaha menjaga inflasi rendah dan stabil.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kurva Phillips sering dibaca sebagai menu kebijakan yang tetap.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Pemerintah bisa terus menekan pengangguran asal rela inflasi tinggi"',
            'Itulah pilihan yang dijanjikan kurva Phillips 1960an',
            'Ekspektasi menyesuaikan, sehingga dalam jangka panjang upaya itu hanya menghasilkan inflasi yang terus naik tanpa pengangguran yang lebih rendah',
          ],
          [
            '"Kurva Phillips sudah terbukti salah, jadi tidak berguna"',
            'Stagflasi 1970an menghancurkan versi 1960an',
            'Hubungan jangka pendeknya tetap dipakai, setelah ditambah ekspektasi. Yang ditolak adalah pilihan jangka panjang',
          ],
          [
            '"Keynesian dan neoklasik pasti salah satu yang benar"',
            'Keduanya memberi resep yang berbeda',
            'Keduanya menjawab jangka waktu yang berbeda. Keynesian untuk jangka pendek saat harga kaku, neoklasik untuk jangka panjang',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca data inflasi dan pengangguran biasanya terjadi pada waktu dan sebab.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap kedua angka diukur pada bulan yang sama',
            'Keduanya ditulis untuk tahun yang sama',
            'TPT diukur setiap Agustus, sedangkan inflasi setahun diukur dari Desember ke Desember. Pasangan itu hanya perkiraan kasar',
          ],
          [
            'Membaca titik 2022 sebagai bukti pengangguran rendah memicu inflasi',
            'Inflasi tertinggi muncul pada tahun itu',
            'Lonjakan 2022 datang dari harga yang diatur pemerintah. Pada September 2022 andilnya 1,11 poin dari inflasi bulanan 1,17 persen',
          ],
          [
            'Menyamakan ekspektasi adaptif dan rasional',
            'Keduanya sama-sama perkiraan tentang masa depan',
            'Ekspektasi adaptif hanya melihat masa lalu, sedangkan ekspektasi rasional ikut memperhitungkan kebijakan yang diumumkan',
          ],
        ],
      ),

      references(
        {
          label: '25.3 The Phillips Curve',
          href: 'https://openstax.org/books/principles-economics-3e/pages/25-3-the-phillips-curve',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang kurva Phillips',
        },
        {
          label: '26.1 The Building Blocks of Neoclassical Analysis',
          href: 'https://openstax.org/books/principles-economics-3e/pages/26-1-the-building-blocks-of-neoclassical-analysis',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pandangan neoklasik',
        },
        {
          label: '26.3 Balancing Keynesian and Neoclassical Models',
          href: 'https://openstax.org/books/principles-economics-3e/pages/26-3-balancing-keynesian-and-neoclassical-models',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang perpaduan dua pandangan',
        },
        {
          label: 'The Prize in Economic Sciences 2006, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2006/popular-information/',
          source: 'The Nobel Prize',
          note: 'Kurva Phillips 1960an dan kurva Phillips dengan ekspektasi',
        },
        {
          label: 'The Prize in Economics 1976, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1976/press-release/',
          source: 'The Nobel Prize',
          note: 'Pilihan antara pengangguran dan inflasi yang hanya sementara',
        },
        {
          label: 'The Prize in Economic Sciences 1995, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1995/press-release/',
          source: 'The Nobel Prize',
          note: 'Ekspektasi rasional dan kurva Phillips jangka panjang',
        },
        {
          label: 'The 2004 Prize in Economic Sciences, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2004/popular-information/',
          source: 'The Nobel Prize',
          note: 'Konsistensi waktu dan stagflasi 1970an',
        },
        {
          label: 'Moneter',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/default.aspx',
          source: 'Bank Indonesia',
          note: 'Kerangka penargetan inflasi sejak 1 Juli 2005',
        },
        {
          label: 'Target Inflasi',
          href: 'https://www.bi.go.id/id/statistik/indikator/target-inflasi.aspx',
          source: 'Bank Indonesia',
          note: 'Inflasi setiap tahun 2019 sampai 2025',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'TPT Agustus 2024 dan 2025. Angka 2019 sampai 2023 sama dengan diagram TPT di sub-bab 3.2',
        },
      ),
    ],
  ),
];
