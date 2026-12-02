import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Teori dan Aliran Pemikiran Ekonomi — Chapter 7, three lessons.
 *
 * The new classical and new Keynesian schools: rational expectations and the Lucas critique, real business cycles, and
 * sticky prices in the new Keynesian synthesis. Lucas, Kydland, Prescott, Sargent, and Sims wrote under copyright, so
 * their work is read through the Nobel press releases, popular and scientific backgrounds of 1995, 2004, and 2011, the
 * laureates' facts pages, and Lucas's 1995 Nobel lecture, quoted only in short passages (K11). Lucas opens that lecture
 * with Hume's essay Of Money of 1752, which is in the public domain, so Hume is quoted from the PGLAF mirror (eBook 59792,
 * downloaded twice with matching md5).
 *
 * Makroekonomi lesson 5.5 already introduced rational expectations and time consistency in a few paragraphs; this
 * chapter goes into the evidence and the methods, and does not repeat the time consistency argument. Lesson 5.3 promised
 * that the name Keynesian baru is used here only for the analysis the Nobel 2004 popular text calls new-Keynesian.
 *
 * Indonesian links: World Bank API series for inflation and growth in the 1966 to 1970 stabilisation, for the volatility
 * of output, household consumption, and fixed investment since 1961, and Bank Indonesia's 2011 working paper on the
 * flexible inflation targeting framework for inflation persistence and the new Keynesian Phillips curve.
 * plans/jalur-ekonomi/hitung/teori7.py recomputes every result and checks every quotation.
 */
export const lessons: LessonDraft[] = [
  written(
    'ekspektasi-rasional-dan-kritik-lucas',
    'Ekspektasi Rasional dan Kritik Lucas',
    15,
    'Uang yang menggerakkan rajin bekerja sebelum menaikkan harga menurut esai Hume tahun 1752, pertanyaan Lucas tentang kenapa orang tertipu oleh uang, ekspektasi rasional menurut siaran pers Nobel 1995, kritik Lucas tahun 1976 terhadap model ekonometrik makro, bukti yang dikumpulkan dalam kuliah Nobel Lucas, metode Sargent menurut penjelasan Nobel 2011, serta stabilisasi Indonesia 1966 sampai 1970 ketika inflasi turun tanpa PDB jatuh.',
    [
      p(
        'Menurut Bank Dunia, harga barang konsumsi di Indonesia naik 1.136,25 persen pada 1966. Empat tahun kemudian inflasinya tinggal 12,40 persen. Di tengah jalan itu, pada 1968, PDB riil justru tumbuh 10,92 persen. Banyak orang menduga menghentikan inflasi setinggi itu pasti memukul produksi. Kuliah Nobel Robert Lucas pada 1995 merangkum penelitian yang menunjukkan bahwa dugaan itu tidak selalu benar, dan bahwa yang menentukan adalah apa yang diharapkan orang tentang kebijakan.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Kutipan David Hume berasal dari esai Of Money dalam Political Discourses terbitan 1752, lewat mirror resmi Project Gutenberg. Karya Lucas dan Sargent belum bebas hak cipta, jadi gagasannya dibaca lewat siaran pers Nobel Ekonomi 1995, halaman fakta Lucas, kuliah Nobel Lucas pada 7 Desember 1995 yang hanya dikutip sepotong pendek, dan penjelasan populer Nobel Ekonomi 2011. Data Indonesia berasal dari API Bank Dunia yang diperbarui 11 November 2026 dan buku Seri Kebanksentralan No. 22 Bank Indonesia. Sub-bab 5.5 Makroekonomi sudah memperkenalkan ekspektasi rasional secara singkat, dan sub-bab ini membahas bukti dan akibatnya.',
      ),

      terms(
        {
          term: 'ekspektasi rasional (rational expectations)',
          meaning:
            'Menurut siaran pers Nobel 1995, perkiraan yang memanfaatkan informasi yang tersedia tanpa kesalahan sistematis seperti dalam teori sebelumnya, dan terus diperbarui saat informasi baru datang. Contohnya pedagang yang menaikkan harga begitu mendengar uang akan dicetak besar-besaran, bukan menunggu inflasi bulan depan.',
        },
        {
          term: 'kritik Lucas (Lucas critique)',
          meaning:
            'Peringatan Lucas pada 1976 bahwa hubungan statistik dalam model ekonometrik makro ikut dibentuk oleh kebijakan yang berlaku saat datanya dikumpulkan, sehingga bisa berubah begitu kebijakannya berubah. Contohnya kurva Phillips yang bergeser ketika pemerintah mencoba memanfaatkannya.',
        },
        {
          term: 'model ekonometrik makro (macroeconometric model)',
          meaning:
            'Kumpulan persamaan tentang konsumsi, investasi, harga, dan besaran lain yang ditaksir dari data masa lalu, lalu dipakai untuk meramal dan menilai kebijakan. Contohnya model yang menaksir berapa pengangguran turun bila inflasi naik satu poin.',
        },
        {
          term: 'perubahan yang diantisipasi (anticipated change)',
          meaning:
            'Perubahan kebijakan yang sudah diperkirakan masyarakat sebelum terjadi. Kuliah Nobel Lucas menyebut temuan utama penelitian 1970-an adalah bahwa akibatnya sangat berbeda dari perubahan yang tidak diantisipasi. Contohnya kenaikan uang beredar yang diumumkan jauh hari.',
        },
        {
          term: 'reformasi yang kredibel (credible reform)',
          meaning:
            'Perubahan kebijakan yang dipercaya masyarakat akan dijalankan dan dipertahankan. Menurut kuliah Lucas, Sargent menunjukkan bahwa berakhirnya empat hiperinflasi Eropa sesudah Perang Dunia I diperkirakan masyarakat karena disertai perbaikan fiskal yang terlihat. Contohnya anggaran negara yang benar-benar diseimbangkan.',
        },
      ),

      h2('1. Hume dan uang yang beredar pelan-pelan'),
      p(
        'Kuliah Nobel Lucas berjudul Monetary Neutrality, dan ia membukanya dengan dua esai David Hume tahun 1752, Of Money dan Of Interest, yang ia sebut esai yang luar biasa. Dalam Of Money, Hume menulis bahwa uang bukan roda perdagangan, tetapi minyak yang membuat roda itu bergerak lebih licin. Bila satu kerajaan dilihat sendiri, banyak sedikitnya uang tidak penting, karena harga barang selalu sebanding dengan banyaknya uang. Itulah teori kuantitas uang di sub-bab 6.1 dalam bentuk awalnya.',
      ),
      p(
        'Namun Hume juga mengamati bahwa negeri yang baru kebanjiran uang tampak bergairah. Menurutnya, harga yang tinggi memang akibat bertambahnya emas dan perak, tetapi tidak datang seketika. Uang mula-mula masuk ke peti segelintir pedagang, yang langsung mempekerjakan lebih banyak buruh. Buruh membawa upahnya ke pasar dan mendapati harga masih sama seperti dulu.',
      ),
      code(
        'text',
        `
        "It is easy to trace the money in its progress through the whole
        commonwealth; where we shall find that it must first quicken the
        diligence of every individual, before it increase the price of
        labour."

        Terjemahan penulis:
        "Mudah menelusuri perjalanan uang ke seluruh negeri, dan kita akan
        mendapati bahwa uang itu pasti lebih dulu menggiatkan setiap orang
        bekerja sebelum menaikkan harga tenaga kerja."
        `,
        {
          caption:
            'Esai Of Money karya David Hume dalam Political Discourses, 1752, Project Gutenberg eBook 59792. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Hume menulis bahwa ada selang waktu sebelum keadaan menyesuaikan diri, dan selang itu sama merugikannya bagi usaha ketika uang berkurang seperti menguntungkannya ketika uang bertambah. Meski begitu kesimpulannya tetap bahwa, bagi kebahagiaan dalam negeri sebuah negara, banyak sedikitnya uang tidak penting. Jadi Hume memegang dua pandangan sekaligus, yaitu uang netral dalam jangka panjang tetapi menggerakkan produksi selama harga belum menyesuaikan.',
      ),

      h2('2. Pertanyaan Lucas dan ekspektasi rasional'),
      p(
        'Lucas bertanya kenapa penerima uang pertama mendapati harga masih sama seperti dulu. Bila semua orang mengerti bahwa harga akhirnya akan naik sebanding dengan uang, kenapa penjual tidak langsung menaikkan harga?',
      ),
      code(
        'text',
        `
        "Perhaps he simply did not see that the irrelevance of units changes
        from which he deduces the long run neutrality of money has similar
        implications for the initial reaction to money changes as well."

        Terjemahan penulis:
        "Barangkali ia memang tidak melihat bahwa tidak berpengaruhnya
        perubahan satuan, yang ia pakai untuk menyimpulkan netralitas uang
        jangka panjang, punya akibat serupa bagi reaksi awal terhadap
        perubahan uang."
        `,
        {
          caption:
            'Bagian Introduction kuliah Nobel Lucas, Monetary Neutrality, 7 Desember 1995. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Jawabannya terletak pada cara orang membentuk perkiraan. Menurut siaran pers Nobel 1995, selama bertahun-tahun ekonom hanya memberi perhatian sekadarnya pada ekspektasi. Dua puluh tahun sebelum 1995, ekonom biasa menganggap harga yang diharapkan sama dengan harga hari ini, atau menyesuaikannya secara mekanis dengan selisih harga hari ini dan perkiraan sebelumnya, yaitu ekspektasi adaptif di sub-bab 5.5 Makroekonomi.',
      ),
      code(
        'text',
        `
        "The rational expectations hypothesis means that agents exploit
        available information without making the systematic mistakes implied
        by earlier theories."

        Terjemahan penulis:
        "Hipotesis ekspektasi rasional berarti para pelaku memanfaatkan
        informasi yang tersedia tanpa membuat kesalahan sistematis seperti yang
        tersirat dalam teori-teori sebelumnya."
        `,
        { caption: 'Siaran pers Nobel Ekonomi 1995. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Siaran pers itu mencatat bahwa rumusan tepat pertama hipotesis ini diajukan John Muth pada 1961, tetapi baru menonjol pada 1970-an ketika Lucas memakainya untuk model seluruh perekonomian. Menurut halaman fakta Nobel, Lucas lahir di Yakima, Washington, pada 15 September 1937, kuliah di University of Chicago sampai meraih gelar sarjana sejarah, meraih doktor ekonomi pada 1964, lalu bekerja di Carnegie Mellon University dan University of Chicago. Siaran pers yang sama menyebutnya ekonom yang paling berpengaruh pada penelitian makroekonomi sejak 1970.',
      ),

      h2('3. Kritik Lucas tahun 1976'),
      code(
        'text',
        `
        "In a 1976 study, introducing what is now known as the "Lucas
        critique", Lucas demonstrated that relations which had so far been
        regarded as "structural" in econometric analysis were in fact
        influenced by past policy."

        Terjemahan penulis:
        "Dalam kajian tahun 1976 yang memperkenalkan apa yang kini dikenal
        sebagai "kritik Lucas", Lucas menunjukkan bahwa hubungan yang selama ini
        dianggap "struktural" dalam analisis ekonometrik sebenarnya dipengaruhi
        kebijakan masa lalu."
        `,
        { caption: 'Siaran pers Nobel Ekonomi 1995. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Menurut siaran pers itu, dua puluh tahun sebelum 1995 hampir semua model ekonometrik makro memuat hubungan yang ternyata bergantung pada kebijakan fiskal dan moneter selama periode datanya. Hubungan yang sama tidak bisa dipakai menilai kebijakan baru. Kurva Phillips adalah contohnya. Kurva yang miring dalam jangka pendek tetapi tegak dalam jangka panjang menunjukkan bahayanya bersandar tanpa kritik pada model yang ditaksir dari data.',
      ),
      p(
        'Siaran pers yang sama menyebut kritik ini kini hampir dianggap jelas dengan sendirinya. Saat menilai pergantian rezim kebijakan, misalnya sistem kurs baru, kebijakan moneter baru, reformasi pajak, atau aturan tunjangan pengangguran yang baru, ekonom memperhitungkan perubahan perilaku karena ekspektasi yang ikut berubah. Jalan keluar yang diusulkan Lucas adalah model keseimbangan dengan ekspektasi rasional, yang hubungannya tidak peka terhadap perubahan kebijakan.',
      ),
      p(
        'Indonesia mengalami pergantian rezim seperti itu. Menurut kertas kerja Bank Indonesia tahun 2011 tentang rancangan kerangka kebijakan moneternya, sebelum krisis 1997 pelaku ekonomi selalu mengharapkan rupiah melemah, sedangkan sesudah krisis dan sistem kurs mengambang bebas, ada kalanya mereka mengharapkan rupiah menguat. Menurut logika kritik Lucas, hubungan antara kurs dan harga yang ditaksir dari data sebelum 1997 tidak bisa begitu saja dipakai untuk masa sesudahnya. Sub-bab 7.3 kembali ke kertas kerja ini.',
      ),

      h2('4. Bukti dalam kuliah Nobel Lucas'),
      p(
        'Lucas merangkum bukti dari banyak peneliti. Untuk jangka panjang, ia mengutip gambar McCandless dan Weber tentang rata-rata inflasi dan rata-rata pertumbuhan M2 selama tiga puluh tahun, 1960 sampai 1990, di 110 negara. Titik-titiknya kira-kira berada di garis 45 derajat seperti ramalan teori kuantitas, dengan korelasi 0,95. Sebaliknya, dalam gambar mereka rata-rata pertumbuhan uang dan rata-rata pertumbuhan output tidak menunjukkan hubungan, walaupun Lucas mencatat bahwa bukti dari kajian lain lebih bercampur. Tabel per dekade Indonesia di sub-bab 6.1 memperlihatkan arah yang sama dengan besaran yang belum cocok sebelum 2000.',
      ),
      p(
        'Untuk jangka pendek, buktinya lebih bercampur. Data Amerika Serikat 1950 sampai 1994 yang dikutip Lucas memperlihatkan kurva Phillips yang harus terus digeser supaya cocok. Friedman dan Schwartz menunjukkan setiap depresi besar Amerika antara 1867 dan 1960 disertai penyusutan uang yang besar. Sargent meneliti berakhirnya empat hiperinflasi Eropa sesudah Perang Dunia I dan menemukan bahwa pertumbuhan uang yang dipangkas drastis tidak disertai kemerosotan output yang besar.',
      ),
      code(
        'text',
        `
        "Large scale reductions in money growth can be associated with large
        scale depressions or, if carried out in the form of a credible reform,
        with no depression at all."

        Terjemahan penulis:
        "Pemangkasan besar pertumbuhan uang bisa disertai depresi besar, atau,
        bila dijalankan dalam bentuk reformasi yang kredibel, tanpa depresi sama
        sekali."
        `,
        {
          caption:
            'Bagian Evidence kuliah Nobel Lucas 1995. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Kesimpulan kuliah itu merangkum temuan utama penelitian 1970-an. Ekspansi uang yang diantisipasi menimbulkan pajak inflasi dan premi inflasi pada suku bunga nominal, tetapi tidak merangsang lapangan kerja dan produksi seperti yang digambarkan Hume. Ekspansi yang tidak diantisipasi bisa merangsang produksi, dan penyusutan yang tidak diantisipasi bisa memicu depresi. Lucas menambahkan bahwa tidak satu pun model 1970-an kini bisa dianggap teori siklus bisnis yang memuaskan, dan banyak penelitian sesudahnya mengikuti Kydland dan Prescott, yang menjadi pokok sub-bab 7.2.',
      ),

      h2('5. Metode Sargent'),
      p(
        'Menurut penjelasan populer Nobel 2011, Thomas Sargent mengembangkan cara memakai data sejarah untuk memahami akibat perubahan kebijakan yang sistematis, dalam tiga langkah. Pertama, menyusun model struktural yang parameternya, misalnya selera rumah tangga, tidak berubah ketika kebijakan berubah. Kedua, menyelesaikan model itu dengan syarat bahwa ekspektasi inflasi para pelaku sama dengan ramalan model itu sendiri. Ketiga, menaksir parameternya dari data, sehingga model bisa dipakai sebagai laboratorium untuk mencoba kebijakan lain.',
      ),
      p(
        'Penjelasan yang sama mencatat bahwa Sargent juga menerapkan metodenya pada hiperinflasi di beberapa negara Eropa dan pada 1970-an, ketika banyak negara mula-mula membiarkan inflasi tinggi lalu menurunkannya. Ia menunjukkan bahwa cara masyarakat membentuk ekspektasi dan pemahaman bank sentral tentang inflasi didasarkan pada belajar sedikit demi sedikit.',
      ),

      h2('Coba sendiri'),
      p(
        'Hume mengutip pengamatan bahwa pada tahun terakhir pemerintahan Louis XIV, nilai uang dinaikkan tiga per tujuh, tetapi harga hanya naik satu per tujuh. Berapa kenaikan daya beli uang yang dipegang orang?',
      ),
      code(
        'text',
        `
        Uang naik menjadi    1 + 3/7 = 10/7 kali
        Harga naik menjadi   1 + 1/7 =  8/7 kali
        Daya beli uang       10/7 ÷ 8/7 = 10/8 = 1,25 kali

        Daya beli naik 25 persen, bukan 3/7 dikurangi 1/7 = 28,57 persen
        `,
        { caption: 'Jawaban Coba sendiri, dari angka yang dikutip Hume dalam Of Money.' },
      ),
      p(
        'Menurut kuliah Lucas, Hume sendiri meragukan sumber angka ini dan mengakui bahwa fakta yang diajukan pengarang itu di kesempatan lain sering mencurigakan. Lucas berkelakar bahwa ketegangan antara ahli teori dan ahli data sudah ada sejak abad ke-18.',
      ),

      h2('Rangkuman'),
      ul(
        'Hume pada 1752 menulis bahwa uang netral dalam jangka panjang, tetapi menggiatkan orang bekerja selama harga belum menyesuaikan.',
        'Lucas bertanya kenapa harga tidak langsung menyesuaikan bila semua orang tahu akibat akhirnya, dan menjawabnya dengan ekspektasi rasional yang pertama dirumuskan Muth pada 1961.',
        'Kritik Lucas tahun 1976 menunjukkan bahwa hubungan dalam model ekonometrik makro ikut dibentuk kebijakan masa lalu, sehingga tidak bisa dipakai menilai kebijakan baru.',
        'Menurut kuliah Nobel Lucas, perubahan uang yang diantisipasi dan yang tidak diantisipasi punya akibat yang sangat berbeda, dan reformasi yang kredibel bisa menghentikan inflasi tanpa depresi.',
        'Sargent mengembangkan model struktural yang parameternya tidak berubah ketika kebijakan berubah.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Indonesia menghentikan hiperinflasi pada akhir 1960-an. Sub-bab 4.5 Makroekonomi menceritakan pemotongan nilai uang Desember 1965 yang tidak menghentikan inflasi. Tabel berikut menambahkan pertanyaan Sargent, yaitu apakah produksi ikut jatuh ketika inflasi diturunkan.',
      ),
      table(
        ['Tahun', 'Inflasi harga konsumen', 'Pertumbuhan PDB riil'],
        [
          ['1965', '306,76', '1,08'],
          ['1966', '1.136,25', '2,79'],
          ['1967', '106,00', '1,38'],
          ['1968', '128,84', '10,92'],
          ['1969', '15,48', '6,82'],
          ['1970', '12,40', '7,55'],
        ],
        'Persen per tahun. Data API Bank Dunia, diperbarui 11 November 2026.',
      ),
      p(
        'Menurut buku Seri Kebanksentralan No. 22, kebijakan untuk menurunkan inflasi dari di atas 400 persen pada 1967 menjadi 8,9 persen pada 1970 antara lain berupa anggaran pendapatan dan belanja negara yang seimbang, penyesuaian harga beberapa barang dan jasa, dan sistem baru pengadaan pangan oleh BULOG. Selama inflasi turun, PDB riil tidak menyusut sekali pun, dan pada 1968 sampai 1970 tumbuh 10,92, 6,82, dan 7,55 persen. Anggaran yang diseimbangkan adalah perbaikan fiskal yang terlihat, mirip dengan reformasi yang menurut Sargent membuat berakhirnya hiperinflasi Eropa diperkirakan masyarakat.',
      ),
      p(
        'Kesimpulan ini perlu dibatasi. Buku yang sama menyebut membaiknya inflasi juga disebabkan meningkatnya produksi pangan, terutama beras, dan membaiknya keamanan dalam negeri, jadi tidak semua pertumbuhan bisa disebut hasil kredibilitas kebijakan. Angkanya juga berbeda menurut sumber. Bank Dunia mencatat 106,00 persen untuk 1967 dan 12,40 persen untuk 1970, sedangkan buku Bank Indonesia menulis di atas 400 persen dan 8,9 persen, kemungkinan karena cara mengukur antartahun yang berbeda. Sub-bab 4.5 Makroekonomi mencatat angka ketiga untuk 1966, yaitu 635,3 persen. Ketiga sumber sepakat tentang arahnya, bukan tentang besarnya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Ekspektasi rasional sering dibantah dengan versi yang tidak pernah diajukan para penganutnya.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Ekspektasi rasional berarti semua orang selalu menebak dengan benar"',
            'Kata rasional terdengar sempurna',
            'Siaran pers Nobel 1995 menyebut pelaku memakai informasi yang tersedia tanpa kesalahan yang sistematis. Kesalahan acak tetap ada, dan siaran pers itu menyebut penelitian lanjutan tentang rasionalitas terbatas dan belajar bertahap',
          ],
          [
            '"Kritik Lucas berarti model statistik tidak berguna"',
            'Lucas mengkritik model ekonometrik',
            'Lucas mengusulkan program penelitian baru dengan model keseimbangan yang hubungannya tidak peka kebijakan, dan siaran pers Nobel 1995 menyebut lahirnya ekonometrika ekspektasi rasional',
          ],
          [
            '"Menurunkan inflasi selalu menimbulkan resesi"',
            'Banyak contoh disinflasi yang mahal',
            'Menurut kuliah Lucas, pemangkasan pertumbuhan uang bisa tanpa depresi bila dijalankan sebagai reformasi yang kredibel. Indonesia 1967 sampai 1970 tidak mengalami PDB yang menyusut',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan saat membaca angka disinflasi biasanya terjadi pada sumber dan cara menghitung.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mencampur angka inflasi dari dua sumber dalam satu perbandingan',
            'Keduanya resmi',
            'Bank Dunia menulis 106,00 persen untuk 1967, Bank Indonesia menulis di atas 400 persen. Satu perbandingan memakai satu sumber',
          ],
          [
            'Mengurangkan kenaikan harga dari kenaikan uang',
            'Hasilnya cepat',
            'Daya beli dihitung dengan membagi. Angka Hume memberi 25 persen, bukan 28,57 persen',
          ],
          [
            'Menyebut pertumbuhan 10,92 persen pada 1968 sepenuhnya hasil stabilisasi',
            'Pertumbuhan datang sesudah kebijakan',
            'Bank Indonesia juga menyebut produksi pangan dan keamanan, dan data tahunan tidak memisahkan penyebabnya',
          ],
        ],
      ),

      references(
        {
          label: "Hume's Political Discourses",
          href: 'https://gutenberg.pglaf.org/5/9/7/9/59792/59792-0.txt',
          source:
            'David Hume, suntingan William Bell Robertson, Project Gutenberg eBook 59792, mirror PGLAF',
          note: 'Esai Of Money tentang uang yang menggiatkan orang bekerja sebelum menaikkan harga',
        },
        {
          label: 'The Prize in Economic Sciences 1995, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1995/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1995',
          note: 'Ekspektasi rasional, Muth 1961, dan kritik Lucas',
        },
        {
          label: 'Robert E. Lucas Jr., Facts',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1995/lucas/facts/',
          source: 'NobelPrize.org',
          note: 'Riwayat singkat Lucas',
        },
        {
          label: 'Monetary Neutrality',
          href: 'https://www.nobelprize.org/uploads/2018/06/lucas-lecture.pdf',
          source: 'Robert E. Lucas Jr., kuliah Nobel 7 Desember 1995, NobelPrize.org',
          note: 'Hume, bukti jangka panjang dan jangka pendek, dan kesimpulan',
        },
        {
          label: 'The Prize in Economic Sciences 2011, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2011/popular-information/',
          source: 'NobelPrize.org, penjelasan populer Hadiah Ekonomi 2011',
          note: 'Tiga langkah metode Sargent',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/edukasi/Documents/22.%20Inflasi.pdf',
          source: 'Bank Indonesia, Seri Kebanksentralan No. 22, Suseno dan Siti Astiyah',
          note: 'Kebijakan menurunkan inflasi 1967 sampai 1970',
        },
        {
          label: 'Disain Kerangka Kerja Kebijakan Moneter Di Indonesia Pasca Krisis',
          href: 'https://www.bi.go.id/id/bi-institute/policy-mix/ITF/Documents/Disain-Kerangka-Kerja-Kebijakan-Moneter-di-Indonesia-Pasca-Krisis-Flexible-Inflation-Targeting-Framework.pdf',
          source:
            'Bank Indonesia, Direktorat Riset Ekonomi dan Kebijakan Moneter, Working Paper Oktober 2011',
          note: 'Ekspektasi kurs sebelum dan sesudah krisis 1997',
        },
        {
          label: 'Inflation, consumer prices (annual %)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/FP.CPI.TOTL.ZG?format=json&per_page=500&date=1960:2025',
          source: 'World Bank, API v2',
          note: 'Inflasi Indonesia 1965 sampai 1970',
        },
        {
          label: 'GDP growth (annual %)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=500&date=1960:2025',
          source: 'World Bank, API v2',
          note: 'Pertumbuhan PDB riil Indonesia 1965 sampai 1970',
        },
      ),
    ],
  ),

  written(
    'siklus-bisnis-riil',
    'Siklus Bisnis Riil',
    11,
    'Guncangan penawaran pada 1970-an menurut penjelasan Nobel 2004, riwayat Kydland dan Prescott, model 1982 yang menyatukan teori siklus bisnis dengan teori pertumbuhan, kalibrasi dan perbandingan model dengan data Amerika Serikat, kelemahan model yang hanya punya satu guncangan, serta naik turunnya output, konsumsi, dan investasi Indonesia sejak 1961 yang ternyata tidak mengikuti pola Amerika.',
    [
      p(
        'Pada 1972 kemarau panjang membuat panen padi di Indonesia kurang baik, dan menurut Bank Indonesia harga beras naik 88 persen. Setahun kemudian harga minyak dunia melonjak. Pemicu kedua peristiwa itu bukan jumlah uang atau keinginan orang berbelanja, melainkan cuaca dan harga bahan baku dunia. Menurut penjelasan Nobel 2004, pengalaman 1970-an seperti inilah yang membuat ekonom meragukan anggapan bahwa naik turunnya perekonomian terutama didorong perubahan permintaan.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Karya Kydland dan Prescott dibaca lewat siaran pers Nobel Ekonomi 2004, halaman fakta keduanya di NobelPrize.org, dan penjelasan ilmiah Nobel 2004 tentang makroekonomi dinamis. Peristiwa 1972 sampai 1974 berasal dari buku Seri Kebanksentralan No. 22 Bank Indonesia. Pertumbuhan PDB riil, konsumsi rumah tangga, dan pembentukan modal tetap bruto Indonesia berasal dari API Bank Dunia yang diperbarui 11 November 2026, dan simpangan bakunya dihitung penulis materi ini.',
      ),

      terms(
        {
          term: 'siklus bisnis riil (real business cycle)',
          meaning:
            'Pandangan bahwa naik turunnya perekonomian bisa berasal dari guncangan pada sisi penawaran, terutama teknologi, bukan hanya dari permintaan atau uang. Contohnya produksi yang turun karena panen gagal walaupun daya beli tidak berubah.',
        },
        {
          term: 'guncangan teknologi (technology shock)',
          meaning:
            'Menurut penjelasan ilmiah Nobel 2004, naik turunnya laju kemajuan teknologi dalam jangka pendek di sekitar tren pertumbuhannya. Contohnya tahun ketika cara produksi baru lebih lambat menyebar daripada biasanya.',
        },
        {
          term: 'kalibrasi (calibration)',
          meaning:
            'Cara memberi nilai pada parameter model dari pengetahuan di luar data siklus yang ingin dijelaskan, misalnya dari kajian pemakaian waktu atau perhitungan pertumbuhan, lalu membandingkan hasil simulasi model dengan data. Penjelasan Nobel 2004 menyebutnya bentuk penaksiran yang sederhana tetapi informatif.',
        },
        {
          term: 'perataan konsumsi (consumption smoothing)',
          meaning:
            'Kecenderungan rumah tangga menjaga konsumsinya tetap rata walaupun pendapatannya naik turun, sejalan dengan pendapatan permanen di sub-bab 5.2. Contohnya keluarga yang tetap makan seperti biasa di bulan sepi dengan memakai tabungan.',
        },
        {
          term: 'simpangan baku (standard deviation)',
          meaning:
            'Ukuran seberapa jauh angka-angka menyebar dari rata-ratanya. Makin besar simpangan bakunya, makin bergejolak angkanya. Contohnya pertumbuhan investasi yang kadang naik 20 persen dan kadang turun 30 persen.',
        },
      ),

      h2('1. Dua peneliti dari Carnegie Mellon'),
      p(
        'Menurut siaran pers Nobel 2004, Finn Kydland lahir pada 1943 di Norwegia dan meraih doktor dari Carnegie Mellon University pada 1973, sedangkan Edward Prescott lahir pada 1940 di New York dan meraih doktor dari universitas yang sama pada 1967. Halaman fakta Kydland mencatat bahwa disertasinya tentang perencanaan ekonomi terdesentralisasi dibimbing Prescott. Hadiah 2004 diberikan untuk dua sumbangan, yaitu konsistensi waktu kebijakan ekonomi yang sudah dibahas di sub-bab 5.5 Makroekonomi, dan kekuatan pendorong siklus bisnis yang menjadi pokok sub-bab ini.',
      ),

      h2('2. Guncangan dari sisi penawaran'),
      code(
        'text',
        `
        "Whereas earlier research had emphasized macroeconomic shocks on the
        demand side of the economy, Kydland and Prescott demonstrated that
        shocks on the supply side may have far-reaching effects."

        Terjemahan penulis:
        "Penelitian sebelumnya menekankan guncangan makroekonomi dari sisi
        permintaan, sedangkan Kydland dan Prescott menunjukkan bahwa guncangan
        dari sisi penawaran bisa berdampak luas."
        `,
        { caption: 'Siaran pers Nobel Ekonomi 2004. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Menurut penjelasan ilmiah Nobel 2004, pengalaman 1970-an meragukan gagasan bahwa siklus bisnis terutama didorong perubahan permintaan. Naik turunnya perekonomian saat itu tampak banyak disebabkan guncangan penawaran, seperti lonjakan harga minyak pada 1973 sampai 1974 dan 1979 dan perlambatan pertumbuhan produktivitas di seluruh dunia sejak pertengahan 1970-an. Lucas, seperti di sub-bab 7.1, sudah mengusulkan teori makro yang dibangun dari perilaku konsumen dan perusahaan, tetapi menurut penjelasan itu usulannya belum disertai cara menjalankannya.',
      ),
      p(
        'Makalah Kydland dan Prescott tahun 1982 memberi cara itu. Mereka memakai model pertumbuhan neoklasik, keluarga model Solow di sub-bab 5.3, dalam versi yang memuat guncangan acak. Guncangan teknologi, yaitu naik turunnya teknologi dalam jangka pendek di sekitar tren yang membuat perekonomian tumbuh dalam jangka panjang, ternyata bisa menjadi penyebab penting naik turunnya output. Dengan cara ini teori siklus bisnis disatukan dengan teori pertumbuhan. Model itu diselesaikan dengan perhitungan angka dan simulasi komputer, pada tingkat yang menurut penjelasan Nobel belum pernah dipakai dalam ilmu ekonomi.',
      ),

      h2('3. Kalibrasi dan perbandingan dengan data'),
      p(
        'Parameter model tidak ditaksir dari data siklus yang ingin dijelaskan, tetapi diambil dari pengetahuan lain. Menurut penjelasan ilmiah Nobel 2004, bagian waktu yang dipakai bekerja diambil dari kajian pemakaian waktu, sikap terhadap risiko dari kajian mikroekonomi, dan guncangan teknologi dari perhitungan pertumbuhan, dengan korelasi berurutan 0,95 dan simpangan baku 0,7 persen. Model lalu disimulasikan seratus kali dan hasilnya dibandingkan dengan data triwulanan Amerika Serikat dari 1954 sampai 1991 yang sudah dibuang trennya.',
      ),
      table(
        [
          'Besaran',
          'Simpangan baku, model',
          'Simpangan baku, data',
          'Korelasi dengan output, model',
          'Korelasi dengan output, data',
        ],
        [
          ['Output', '1,35', '1,72', '1', '1'],
          ['Konsumsi', '0,33', '0,86', '0,84', '0,83'],
          ['Investasi', '5,95', '8,24', '0,99', '0,91'],
          ['Jam kerja', '0,77', '1,59', '0,86', '0,99'],
          ['Produktivitas tenaga kerja', '0,61', '0,55', '0,98', '0,03'],
        ],
        'Tabel 1 penjelasan ilmiah Nobel Ekonomi 2004, dari kajian Cooley dan Prescott 1995. Simpangan baku dalam persen.',
      ),
      p(
        'Menurut penjelasan itu, gejolak output dalam model sedikit lebih rendah daripada data tetapi selisihnya tidak besar. Model meramalkan konsumsi jauh lebih tenang dan investasi jauh lebih bergejolak daripada output, akibat perataan konsumsi, dan data Amerika memang begitu. Dalam data, simpangan baku konsumsi kira-kira separuh output dan simpangan baku investasi hampir lima kali output.',
      ),

      h2('4. Kelemahan model satu guncangan'),
      p(
        'Penjelasan yang sama terbuka tentang kekurangannya. Gejolak jam kerja dalam model kurang dari separuh data, karena model hanya mengubah jam kerja setiap pekerja dan tidak memodelkan orang yang keluar masuk pekerjaan. Korelasi produktivitas dengan output dalam model 0,98, padahal dalam data hampir nol, yaitu 0,03. Penyebabnya, menurut penjelasan itu, model hanya punya satu guncangan.',
      ),
      p(
        'Penelitian sesudahnya menambah unsur yang diabaikan, misalnya uang, guncangan dari nilai tukar perdagangan internasional, dan berbagai jenis konsumen. Penjelasan Nobel 2004 menulis bahwa dalam model makro masa kini guncangan penawaran biasanya berperan bersama guncangan permintaan. Kuliah Lucas di sub-bab 7.1 juga mencatat bahwa banyak peneliti mencoba memasukkan kembali unsur moneter ke model ini. Hasil dari usaha itu adalah Keynesian baru di sub-bab 7.3.',
      ),

      h2('Coba sendiri'),
      p(
        'Pertumbuhan sebuah perekonomian selama tiga tahun adalah 4, 6, dan 5 persen. Hitung simpangan bakunya dengan membagi jumlah kuadrat selisih dengan banyaknya angka.',
      ),
      code(
        'text',
        `
        Rata-rata                 (4 + 6 + 5) ÷ 3 = 5
        Selisih dari rata-rata    -1, 1, 0
        Kuadrat selisih           1, 1, 0
        Rata-rata kuadrat         (1 + 1 + 0) ÷ 3 = 0,6667
        Simpangan baku            akar 0,6667 = 0,82 poin
        `,
        { caption: 'Jawaban Coba sendiri. Cara yang sama dipakai untuk tabel Indonesia di bawah.' },
      ),
      p(
        'Bila pertumbuhannya 4, 6, dan 5 persen untuk output tetapi 2, 8, dan 5 persen untuk konsumsi, simpangan baku konsumsi menjadi 2,45 poin, tiga kali output. Itulah yang diukur di bagian studi kasus.',
      ),

      h2('Rangkuman'),
      ul(
        'Pengalaman 1970-an dengan lonjakan harga minyak dan perlambatan produktivitas meragukan anggapan bahwa siklus bisnis terutama didorong permintaan.',
        'Kydland dan Prescott pada 1982 menunjukkan bahwa guncangan teknologi di sekitar tren pertumbuhan bisa menjadi penyebab penting naik turunnya output, sehingga teori siklus disatukan dengan teori pertumbuhan.',
        'Parameter model dikalibrasi dari pengetahuan lain, lalu hasil simulasi dibandingkan dengan data. Untuk Amerika, model meramalkan konsumsi lebih tenang dan investasi lebih bergejolak daripada output.',
        'Model satu guncangan gagal menjelaskan jam kerja dan produktivitas, sehingga penelitian sesudahnya menambah guncangan lain termasuk uang.',
        'Di Indonesia sejak 1961, konsumsi rumah tangga justru sedikit lebih bergejolak daripada output, berlawanan dengan data Amerika.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Apakah pola Amerika berlaku di Indonesia? Bank Dunia menyediakan pertumbuhan tahunan PDB riil, konsumsi rumah tangga, dan pembentukan modal tetap bruto sejak 1961. Simpangan baku pertumbuhan itu dihitung untuk tiga periode, karena krisis 1998 dan 1999 sangat besar sehingga bisa menguasai hasilnya.',
      ),
      table(
        [
          'Periode',
          'PDB riil',
          'Konsumsi rumah tangga',
          'Investasi tetap',
          'Konsumsi dibagi PDB',
          'Investasi dibagi PDB',
        ],
        [
          ['1961 sampai 2025', '3,28', '3,80', '11,61', '1,16', '3,54'],
          ['1971 sampai 2025 tanpa 1998 dan 1999', '1,84', '3,36', '5,79', '1,83', '3,15'],
          ['2000 sampai 2025', '1,54', '1,70', '4,30', '1,11', '2,79'],
        ],
        'Simpangan baku pertumbuhan tahunan dalam poin persen, dengan pembagi banyaknya tahun. Konsumsi rumah tangga termasuk lembaga nonprofit yang melayani rumah tangga. Data API Bank Dunia, dihitung penulis materi ini.',
      ),
      image(
        '/images/ekonomi/gejolak-siklus-indonesia.png',
        'Diagram batang berkelompok simpangan baku pertumbuhan tahunan Indonesia untuk tiga periode. Untuk 1961 sampai 2025, PDB riil 3,28, konsumsi rumah tangga 3,80, dan investasi tetap 11,61. Untuk 1971 sampai 2025 tanpa 1998 dan 1999, 1,84, 3,36, dan 5,79. Untuk 2000 sampai 2025, 1,54, 1,70, dan 4,30. Di setiap periode batang investasi paling tinggi dan batang konsumsi sedikit lebih tinggi dari batang PDB.',
        640,
        440,
        'Investasi selalu paling bergejolak, tetapi konsumsi tidak lebih tenang daripada output. Data API Bank Dunia, digambar dengan matplotlib.',
      ),
      p(
        'Satu ramalan model cocok. Investasi Indonesia jauh lebih bergejolak daripada output, 2,79 sampai 3,54 kali di ketiga periode, walaupun kurang dari hampir lima kali seperti di Amerika. Ramalan lainnya tidak cocok. Konsumsi rumah tangga Indonesia tidak lebih tenang daripada output, melainkan 1,11 sampai 1,83 kali lebih bergejolak, padahal di Amerika kira-kira separuhnya. Korelasi pertumbuhan konsumsi dengan pertumbuhan PDB 1961 sampai 2025 adalah 0,68, dan korelasi investasi 0,72.',
      ),
      p(
        'Perbandingan ini kasar. Data Amerika di Tabel 1 adalah data triwulanan yang sudah dibuang trennya, sedangkan tabel Indonesia memakai pertumbuhan tahunan, jadi angkanya tidak bisa dibandingkan langsung. Yang bisa dibandingkan hanya urutannya, yaitu besaran mana yang lebih bergejolak daripada output. Materi ini juga tidak menguji kenapa konsumsi Indonesia bergejolak. Data tahunan menunjukkan contoh yang mencolok, misalnya 1967, ketika konsumsi tumbuh 8,84 persen sementara investasi turun 18,43 persen dan PDB hanya tumbuh 1,38 persen.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Teori siklus bisnis riil sering diringkas lebih ekstrem daripada isinya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Teori ini menyatakan uang sama sekali tidak penting"',
            'Model 1982 tidak memuat uang',
            'Penjelasan Nobel 2004 menyebut penelitian lanjutan menambahkan guncangan moneter, dan model masa kini memakai guncangan penawaran bersama guncangan permintaan',
          ],
          [
            '"Kalibrasi berarti angkanya dikarang supaya cocok"',
            'Parameternya tidak ditaksir dari data siklus',
            'Nilai parameter diambil dari kajian lain seperti pemakaian waktu dan perhitungan pertumbuhan, lalu hasil model diuji terhadap data yang tidak dipakai untuk membuatnya',
          ],
          [
            '"Modelnya cocok sempurna dengan data Amerika"',
            'Banyak angkanya dekat',
            'Penjelasan Nobel 2004 sendiri mencatat jam kerja dan korelasi produktivitas yang jauh meleset, 0,98 dalam model dan 0,03 dalam data',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat mengukur gejolak biasanya terjadi pada jenis data yang dibandingkan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan simpangan baku Indonesia langsung dengan angka Tabel 1',
            'Satuannya sama-sama persen',
            'Tabel 1 memakai data triwulanan yang dibuang trennya, tabel Indonesia memakai pertumbuhan tahunan. Hanya urutan yang bisa dibandingkan',
          ],
          [
            'Menghitung simpangan baku tanpa memeriksa tahun yang ekstrem',
            'Semua tahun dianggap setara',
            'Tanpa 1998 dan 1999 simpangan baku PDB 1971 sampai 2025 turun menjadi 1,84 poin. Satu krisis bisa menguasai hasilnya',
          ],
          [
            'Menganggap setiap penurunan produksi pasti guncangan teknologi',
            'Teorinya menekankan teknologi',
            'Kemarau 1972 dan lonjakan harga minyak adalah guncangan penawaran, tetapi data tahunan tidak memisahkan guncangan penawaran dari permintaan',
          ],
        ],
      ),

      references(
        {
          label: 'The Prize in Economic Sciences 2004, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2004/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 2004',
          note: 'Guncangan penawaran dan riwayat singkat Kydland dan Prescott',
        },
        {
          label: 'Finn E. Kydland, Facts',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2004/kydland/facts/',
          source: 'NobelPrize.org',
          note: 'Disertasi yang dibimbing Prescott',
        },
        {
          label: 'Edward C. Prescott, Facts',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2004/prescott/facts/',
          source: 'NobelPrize.org',
          note: 'Riwayat singkat Prescott',
        },
        {
          label: 'Finn Kydland and Edward Prescott’s Contribution to Dynamic Macroeconomics',
          href: 'https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2004-1.pdf',
          source: 'Royal Swedish Academy of Sciences, penjelasan ilmiah Nobel Ekonomi 2004',
          note: 'Bagian 3, model 1982, kalibrasi, Tabel 1, dan penelitian lanjutan',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/edukasi/Documents/22.%20Inflasi.pdf',
          source: 'Bank Indonesia, Seri Kebanksentralan No. 22, Suseno dan Siti Astiyah',
          note: 'Kemarau 1972, harga beras, dan harga minyak 1973 sampai 1974',
        },
        {
          label: 'GDP growth (annual %)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=500&date=1960:2025',
          source: 'World Bank, API v2',
          note: 'Pertumbuhan PDB riil Indonesia sejak 1961',
        },
        {
          label: 'Households and NPISHs Final consumption expenditure (annual % growth)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/NE.CON.PRVT.KD.ZG?format=json&per_page=500&date=1960:2025',
          source: 'World Bank, API v2',
          note: 'Pertumbuhan konsumsi rumah tangga Indonesia sejak 1961',
        },
        {
          label: 'Gross fixed capital formation (annual % growth)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/NE.GDI.FTOT.KD.ZG?format=json&per_page=500&date=1960:2025',
          source: 'World Bank, API v2',
          note: 'Pertumbuhan pembentukan modal tetap bruto Indonesia sejak 1961',
        },
      ),
    ],
  ),

  written(
    'harga-kaku-dan-keynesian-baru',
    'Harga Kaku dan Keynesian Baru',
    13,
    'Arti sebutan Keynesian baru menurut penjelasan Nobel 2004, inti modelnya berupa biaya mengubah harga, persaingan monopolistik, dan keputusan yang melihat ke depan, bukti dari analisis respons impuls Sims menurut penjelasan Nobel 2011, serta persistensi inflasi Indonesia dan kurva Phillips Keynesian baru menurut kertas kerja Bank Indonesia tahun 2011.',
    [
      p(
        'Setiap menjelang Idul Fitri harga di Indonesia naik, dan menurut kertas kerja Bank Indonesia tahun 2011, inflasi tahunan biasanya bertambah sekitar 0,6 sampai 0,8 poin persen karenanya. Kertas kerja yang sama menulis bahwa harga di Indonesia cenderung naik secara berkala dengan persentase yang relatif sama. Bila harga bisa menyesuaikan seketika seperti dalam model sub-bab 7.2, gejala seperti ini sulit dijelaskan. Aliran yang menjelaskannya disebut Keynesian baru.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Analisis Keynesian baru dibaca lewat penjelasan populer dan penjelasan ilmiah Nobel Ekonomi 2004. Bukti tentang reaksi harga terhadap suku bunga berasal dari penjelasan populer Nobel Ekonomi 2011 tentang karya Christopher Sims dan halaman faktanya. Data Indonesia berasal dari kertas kerja Direktorat Riset Ekonomi dan Kebijakan Moneter Bank Indonesia, Oktober 2011, tentang rancangan kerangka target inflasi yang fleksibel. Sesuai janji sub-bab 5.3, nama Keynesian baru di sini hanya dipakai untuk analisis yang disebut new-Keynesian dalam penjelasan Nobel 2004.',
      ),

      terms(
        {
          term: 'Keynesian baru (new Keynesian)',
          meaning:
            'Menurut penjelasan Nobel 2004, analisis siklus bisnis yang memadukan cara Kydland dan Prescott dengan pendekatan yang lebih Keynesian, yaitu harga dan upah yang kaku. Contohnya model bank sentral yang memuat ekspektasi rasional sekaligus harga yang tidak bisa berubah setiap hari.',
        },
        {
          term: 'harga kaku (sticky prices)',
          meaning:
            'Harga yang tidak langsung menyesuaikan ketika permintaan atau biaya berubah. Contohnya harga menu warung yang baru diganti beberapa bulan sekali walaupun harga bahan sudah naik.',
        },
        {
          term: 'persaingan monopolistik (monopolistic competition)',
          meaning:
            'Pasar dengan banyak penjual yang barangnya sedikit berbeda, sehingga setiap penjual bisa menetapkan harganya sendiri, dibahas di sub-bab 5.1 Mikroekonomi. Contohnya kedai kopi yang masing-masing punya racikan dan harga sendiri.',
        },
        {
          term: 'persistensi inflasi (inflation persistence)',
          meaning:
            'Menurut kertas kerja Bank Indonesia, seberapa lambat inflasi kembali ke tingkat jangka panjangnya sesudah terkena kejutan. Persistensi yang tinggi berarti persentase kenaikan harga sulit berubah. Contohnya derajat persistensi 0,8 sampai 0,9 yang dihitung untuk Indonesia.',
        },
        {
          term: 'kurva Phillips Keynesian baru (New Keynesian Phillips Curve, NKPC)',
          meaning:
            'Hubungan inflasi dengan keadaan perekonomian dan inflasi yang diharapkan ke depan, yang diturunkan dari model penetapan harga Keynesian baru. Menurut penjelasan Nobel 2004, model Keynesian baru bisa menghasilkan kurva Phillips. Contohnya model yang dipakai Alamsyah dalam kajian yang dikutip Bank Indonesia untuk mengukur persistensi inflasi sesudah krisis.',
        },
        {
          term: 'respons impuls (impulse response)',
          meaning:
            'Gambaran bagaimana satu guncangan, misalnya kenaikan suku bunga yang tidak terduga, memengaruhi besaran lain dari waktu ke waktu. Menurut penjelasan Nobel 2011, ini langkah ketiga metode Sims. Contohnya grafik PDB dan harga dalam beberapa triwulan sesudah bank sentral menaikkan suku bunga.',
        },
      ),

      h2('1. Arti sebutan Keynesian baru'),
      p(
        'Sub-bab 5.3 menunjukkan bahwa sumber resmi memakai sebutan mirip untuk hal yang berjarak puluhan tahun, dari neo-Keynesian dalam pidato Nobel 1970 sampai new-Keynesian dalam penjelasan Nobel 2004. Sub-bab ini memakai arti yang terakhir.',
      ),
      code(
        'text',
        `
        "The so-called new-Keynesian business-cycle analysis emerging in the
        last few years is particularly relevant in that it synthesizes Kydland
        and Prescott's approach to business cycles and a more Keynesian
        approach."

        Terjemahan penulis:
        "Analisis siklus bisnis yang disebut new-Keynesian, yang muncul dalam
        beberapa tahun terakhir, sangat relevan karena memadukan pendekatan
        Kydland dan Prescott terhadap siklus bisnis dengan pendekatan yang
        lebih Keynesian."
        `,
        {
          caption: 'Penjelasan populer Nobel Ekonomi 2004. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut penjelasan itu, model Keynesian baru memuat anggapan tentang harga atau upah yang kaku dan persaingan yang tidak sempurna di berbagai pasar, tetapi selebihnya punya banyak kesamaan dengan model asli Kydland dan Prescott, termasuk penekanan pada keputusan yang melihat ke depan. Jadi Keynesian baru bukan kembali ke model Keynesian lama di sub-bab 5.2, melainkan kelanjutan dari kritik Lucas dan model siklus bisnis riil.',
      ),

      h2('2. Inti model Keynesian baru'),
      p(
        'Penjelasan ilmiah Nobel 2004 menguraikan intinya. Model Keynesian baru dibangun di sekitar inti yang sangat mirip model Kydland dan Prescott, ditambah anggapan mikroekonomi tentang biaya mengubah harga bagi perusahaan, yang biasanya bersaing secara monopolistik. Biaya seperti ini mirip biaya menu di sub-bab 4.3 Makroekonomi. Keputusan menetapkan harga dan upah dimodelkan melihat ke depan dan berdasar ekspektasi rasional.',
      ),
      p(
        'Akibatnya, menurut penjelasan yang sama, model ini bisa menghasilkan kurva Phillips. Guncangan moneter bisa berdampak besar pada output, dan kebijakan moneter bisa menimbulkan atau meredam naik turunnya perekonomian dalam jangka pendek. Karena dibangun dari parameter dalam, model ini juga dianggap lebih tahan terhadap kritik Lucas daripada hubungan agregat yang ditaksir dari data. Penjelasan itu menyimpulkan bahwa pendekatan Keynesian baru telah memadukan analisis Keynesian lama dengan analisis siklus bisnis riil.',
      ),
      table(
        ['Unsur', 'Siklus bisnis riil 1982', 'Keynesian baru'],
        [
          ['Ekspektasi', 'Rasional, melihat ke depan', 'Rasional, melihat ke depan'],
          ['Harga dan upah', 'Tanpa biaya mengubah harga', 'Kaku karena ada biaya mengubahnya'],
          ['Pasar', 'Tidak dimodelkan sebagai persaingan monopolistik', 'Persaingan monopolistik'],
          ['Guncangan utama', 'Teknologi', 'Teknologi dan guncangan moneter'],
          [
            'Peran kebijakan moneter',
            'Tidak dimodelkan',
            'Bisa memengaruhi output dalam jangka pendek',
          ],
        ],
        'Ringkasan dari penjelasan populer dan penjelasan ilmiah Nobel Ekonomi 2004.',
      ),

      h2('3. Bukti dari respons impuls Sims'),
      p(
        'Menurut halaman fakta Nobel, Christopher Sims lahir di Washington, D.C., pada 1942 dan meraih doktor dari Harvard University pada 1968. Penjelasan populer Nobel 2011 menyebut makalahnya tahun 1980, Macroeconomics and Reality, memperkenalkan cara baru membaca data makro. Langkah pertama adalah meramal dengan model vektor autoregresi, yaitu model deret waktu yang memakai nilai masa lalu. Langkah kedua memisahkan guncangan dasar dari kesalahan ramalan itu. Langkah ketiga adalah analisis respons impuls.',
      ),
      p(
        'Penjelasan itu memberi contoh dari data Amerika sesudah perang, dari kajian Christiano, Eichenbaum, dan Evans tahun 1999. Sesudah bank sentral menaikkan suku bunga, PDB turun terus selama beberapa triwulan dan baru berbalik naik sesudah enam triwulan.',
      ),
      code(
        'text',
        `
        "The price level, on the other hand, is hardly affected at all until
        after six quarters, when prices start to fall – the rate of inflation
        goes down."

        Terjemahan penulis:
        "Sebaliknya, tingkat harga hampir tidak terpengaruh sama sekali sampai
        enam triwulan, ketika harga mulai turun, yaitu laju inflasi menurun."
        `,
        {
          caption: 'Penjelasan populer Nobel Ekonomi 2011. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Harga yang hampir diam selama enam triwulan sementara PDB sudah turun adalah pola yang diramalkan harga kaku, dan sulit dijelaskan model dengan harga yang lentur sepenuhnya. Menurut penjelasan yang sama, bank sentral yang menargetkan inflasi kini lazim menyesuaikan suku bunga untuk mencapai sasaran dalam satu sampai dua tahun, sesuai jeda yang terlihat. Sub-bab 7.3 Makroekonomi mencatat angka serupa dari Bank of England, sekitar 18 sampai 24 bulan.',
      ),

      h2('4. Persistensi inflasi Indonesia'),
      p(
        'Kertas kerja Bank Indonesia tahun 2011 menyebut laju inflasi Indonesia yang bertahan tinggi walaupun kejutannya sudah dikeluarkan sebagai tanda persistensi yang tinggi. Mengutip Alamsyah tahun 2008, derajat persistensi inflasi IHK dan kelompok barang dan jasanya sekitar 0,8 sampai 0,9, dengan tren menurun dari sebelum ke sesudah krisis. Menurut catatan kakinya, angka itu berarti separuh kejutan diserap dalam 4 sampai 9 bulan, dihitung dengan rumus jeda rata-rata ρ dibagi 1 dikurangi ρ.',
      ),
      p(
        'Kertas kerja itu menyebut beberapa sumber persistensi. Inflasi menjelang Idul Fitri bertambah sekitar 0,6 sampai 0,8 poin persen. Kenaikan harga di awal periode untuk berjaga-jaga terhadap pelemahan rupiah menambah inflasi tahunan sekitar 0,05 sampai 0,1 poin persen saat rupiah melemah. Kenaikan upah minimum setiap tahun yang mengacu pada inflasi kebutuhan hidup minimum bisa menaikkan harga jual secara terus-menerus, tetapi bila diteruskan sepenuhnya ke harga, dampaknya diperkirakan hanya sekitar 0,01 poin persen karena kecilnya porsi biaya tenaga kerja.',
      ),
      p(
        'Temuan yang paling dekat dengan teori Keynesian baru ada di catatan kaki berikutnya. Dengan model kurva Phillips Keynesian baru, Alamsyah menemukan persistensi inflasi berkurang sesudah krisis. Salah satu penyebab yang menurut kertas kerja itu biasa dikaitkan adalah berkurangnya penetapan harga yang melihat ke belakang. Sifat adaptif itu, tulisnya, digeser oleh penetapan harga yang lebih mengacu pada ekspektasi harga ke depan. Dalam bahasa sub-bab 7.1, pelaku ekonomi Indonesia sesudah krisis bergerak dari ekspektasi adaptif ke arah ekspektasi yang melihat ke depan.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan persistensi inflasi diukur per bulan, seperti tersirat dari satuan bulan dalam kertas kerja itu, sehingga setiap bulan tersisa ρ kali kejutan bulan sebelumnya. Hitung jeda rata-ratanya untuk ρ sama dengan 0,8 dan 0,9, lalu periksa dengan perkalian berulang kapan sisa kejutan turun di bawah separuh.',
      ),
      code(
        'text',
        `
        Jeda rata-rata   0,8 ÷ (1 − 0,8) = 4 bulan
                         0,9 ÷ (1 − 0,9) = 9 bulan

        Sisa kejutan, ρ = 0,8   bulan 3: 0,512    bulan 4: 0,4096
        Sisa kejutan, ρ = 0,9   bulan 6: 0,5314   bulan 7: 0,4783
        `,
        { caption: 'Jawaban Coba sendiri. Sisa kejutan sesudah n bulan adalah ρ dipangkatkan n.' },
      ),
      p(
        'Rumus jeda rata-rata memberi 4 dan 9 bulan seperti di kertas kerja itu. Perkalian berulang menunjukkan sisa kejutan sudah di bawah separuh pada bulan keempat untuk 0,8 dan bulan ketujuh untuk 0,9. Jadi jeda rata-rata dan waktu terserapnya separuh kejutan bukan ukuran yang sama, dan untuk 0,9 selisihnya dua bulan.',
      ),
      image(
        '/images/ekonomi/sisa-kejutan-inflasi.png',
        'Diagram garis sisa kejutan inflasi dari bulan 0 sampai 12. Garis biru untuk persistensi 0,8 turun dari 1 ke 0,41 pada bulan 4 dan 0,07 pada bulan 12. Garis oranye untuk persistensi 0,9 turun lebih pelan, 0,48 pada bulan 7 dan 0,28 pada bulan 12. Garis putus-putus mendatar di 0,5 menandai separuh kejutan.',
        640,
        440,
        'Ilustrasi penulis materi ini dari derajat persistensi 0,8 dan 0,9 dalam kertas kerja Bank Indonesia 2011, digambar dengan matplotlib.',
      ),

      h2('Rangkuman'),
      ul(
        'Menurut penjelasan Nobel 2004, analisis Keynesian baru memadukan pendekatan Kydland dan Prescott dengan harga dan upah yang kaku serta persaingan yang tidak sempurna.',
        'Model Keynesian baru memuat biaya mengubah harga dan ekspektasi rasional, menghasilkan kurva Phillips, dan memberi kebijakan moneter peran dalam jangka pendek.',
        'Analisis respons impuls Sims pada data Amerika menunjukkan tingkat harga hampir tidak bergerak sampai enam triwulan sesudah suku bunga dinaikkan.',
        'Kertas kerja Bank Indonesia 2011 menghitung persistensi inflasi Indonesia 0,8 sampai 0,9 dan menemukan dengan kurva Phillips Keynesian baru bahwa persistensi berkurang sesudah krisis.',
        'Jeda rata-rata 4 dan 9 bulan tidak sama dengan waktu terserapnya separuh kejutan, yang jatuh pada bulan keempat dan ketujuh.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Kertas kerja Bank Indonesia tahun 2011 juga mencatat bagaimana harga yang diatur pemerintah membuat inflasi lebih bergejolak sesudah krisis, dan di situ ditemukan satu ketidakcocokan kecil dalam dokumen itu sendiri.',
      ),
      table(
        ['Hal yang dicatat', 'Menurut kertas kerja Bank Indonesia 2011'],
        [
          [
            'Kenaikan harga BBM 2005',
            'Dua kali, Maret rata-rata 30 persen dan Oktober rata-rata 96 persen',
          ],
          ['Kenaikan harga BBM 2008', 'Mei, sekitar 33 persen'],
          [
            'Sebelum krisis 1997',
            'BBM industri dan transportasi masih disubsidi seluruhnya, dan kenaikannya lebih teratur sehingga lebih bisa diperkirakan',
          ],
          [
            'Sesudah krisis',
            'Frekuensi kenaikan BBM bersubsidi berkurang dan keteraturannya juga berkurang, antara lain karena penundaan',
          ],
          [
            'Volatilitas inflasi',
            'Meningkat pada periode target inflasi dibandingkan 2000 sampai 2005, dari nilai tukar, harga yang diatur, dan pangan',
          ],
        ],
        'Dari bagian tentang karakteristik inflasi dan catatan kakinya dalam kertas kerja Bank Indonesia, Oktober 2011.',
      ),
      p(
        'Kertas kerja itu memberi contoh bahwa harga bahan bakar transportasi bersubsidi tidak berubah sejak dinaikkan pada Oktober 2005. Kalimat itu tidak sejalan dengan catatan kaki di dokumen yang sama, yang mencatat kenaikan BBM pada Mei 2008 sekitar 33 persen, dan dengan buku Seri Kebanksentralan No. 23 di sub-bab 6.3 yang juga mencatat kenaikan Mei 2008. Pembaca sebaiknya memegang catatan kakinya.',
      ),
      p(
        'Bagi teori Keynesian baru, catatan ini menunjukkan dua jenis kekakuan. Ada kekakuan yang lahir dari perilaku penjual, yang menurut kertas kerja itu makin berkurang karena penetapan harga makin melihat ke depan. Ada pula kekakuan yang lahir dari aturan, yaitu harga yang diatur pemerintah, yang menurut sub-bab 6.3 berubah sekaligus sebagai lompatan. Model Keynesian baru di penjelasan Nobel 2004 terutama menjelaskan jenis yang pertama.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Keynesian baru sering disamakan dengan aliran lain karena namanya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Keynesian baru adalah Keynes tahun 1936 yang dihidupkan lagi"',
            'Namanya memuat Keynes',
            'Menurut penjelasan Nobel 2004, intinya sangat mirip model Kydland dan Prescott dengan ekspektasi rasional, ditambah harga yang kaku',
          ],
          [
            '"Harga kaku berarti harga tidak pernah naik"',
            'Kata kaku terdengar diam',
            'Harga tetap naik, tetapi tidak setiap saat. Kertas kerja Bank Indonesia menulis harga cenderung naik berkala dengan persentase yang relatif sama',
          ],
          [
            '"Dengan ekspektasi rasional, kebijakan moneter tidak berpengaruh sama sekali"',
            'Kuliah Lucas menekankan perubahan yang diantisipasi',
            'Dalam model Keynesian baru ekspektasinya rasional, tetapi karena harga kaku, guncangan moneter bisa berdampak besar pada output dalam jangka pendek',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca angka persistensi biasanya terjadi pada satuan dan ukurannya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyamakan jeda rata-rata dengan waktu terserapnya separuh kejutan',
            'Kertas kerja itu menyebut keduanya bersama',
            'Untuk 0,9 jeda rata-ratanya 9 bulan, tetapi separuh kejutan sudah terserap pada bulan ketujuh',
          ],
          [
            'Membaca 0,6 sampai 0,8 poin persen sebagai persen',
            'Keduanya ditulis dengan angka kecil',
            'Poin persen adalah tambahan pada laju inflasi, misalnya dari 4 persen menjadi 4,7 persen, bukan kenaikan 0,7 persen dari 4 persen',
          ],
          [
            'Menganggap kenaikan upah minimum penyebab utama inflasi',
            'Upah naik setiap tahun',
            'Kertas kerja Bank Indonesia memperkirakan dampaknya hanya sekitar 0,01 poin persen karena kecilnya porsi biaya tenaga kerja',
          ],
        ],
      ),

      references(
        {
          label: 'The 2004 Prize in Economic Sciences, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2004/popular-information/',
          source: 'NobelPrize.org, penjelasan populer Hadiah Ekonomi 2004',
          note: 'Analisis siklus bisnis new-Keynesian',
        },
        {
          label: 'Finn Kydland and Edward Prescott’s Contribution to Dynamic Macroeconomics',
          href: 'https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2004-1.pdf',
          source: 'Royal Swedish Academy of Sciences, penjelasan ilmiah Nobel Ekonomi 2004',
          note: 'Bagian 3.4 tentang penelitian new-Keynesian',
        },
        {
          label: 'The Prize in Economic Sciences 2011, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2011/popular-information/',
          source: 'NobelPrize.org, penjelasan populer Hadiah Ekonomi 2011',
          note: 'Metode Sims dan respons impuls suku bunga',
        },
        {
          label: 'Christopher A. Sims, Facts',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2011/sims/facts/',
          source: 'NobelPrize.org',
          note: 'Riwayat singkat Sims',
        },
        {
          label: 'Disain Kerangka Kerja Kebijakan Moneter Di Indonesia Pasca Krisis',
          href: 'https://www.bi.go.id/id/bi-institute/policy-mix/ITF/Documents/Disain-Kerangka-Kerja-Kebijakan-Moneter-di-Indonesia-Pasca-Krisis-Flexible-Inflation-Targeting-Framework.pdf',
          source:
            'Bank Indonesia, Direktorat Riset Ekonomi dan Kebijakan Moneter, Working Paper Oktober 2011',
          note: 'Persistensi inflasi, kurva Phillips Keynesian baru, dan kenaikan harga BBM',
        },
      ),
    ],
  ),
];
