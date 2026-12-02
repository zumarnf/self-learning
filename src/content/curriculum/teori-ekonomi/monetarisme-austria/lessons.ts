import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Teori dan Aliran Pemikiran Ekonomi — Chapter 6, three lessons.
 *
 * Monetarism and the Austrian school: Friedman and the quantity theory of money, Hayek and the limits of knowledge, and
 * prices as carriers of information. Friedman's and Hayek's books are still under copyright, so their ideas are read
 * through the Nobel press releases of 1974 and 1976, the facts and biographical pages, and the two Nobel lectures on
 * nobelprize.org. The lectures are quoted only in short passages, each with a translation, and never at length (K11).
 * The socialist calculation debate itself was already told in lesson 3.3 (Mill, Engels, Kantorovich) and lesson 4.2
 * (Arrow and Hurwicz), so lesson 6.3 refers back to it and continues with mechanism design as the Nobel 2007 scientific
 * background describes it, instead of telling it a second time. Mises and Lange are named by no official source on
 * file, so they are not named here.
 *
 * Indonesian links: Bank Indonesia's Seri Kebanksentralan No. 22 for the quantity theory and its finding that velocity
 * and money demand are unstable in Indonesia, World Bank API series for broad money, inflation, real growth, and bank
 * credit to the private sector, BI Seri No. 24 for the causes of the 1997 crisis, and BI Seri No. 23 for the fuel price
 * decisions of 2013, 2014, and 2015. plans/jalur-ekonomi/hitung/teori6.py recomputes every result and checks every
 * quotation.
 */
export const lessons: LessonDraft[] = [
  written(
    'friedman-dan-teori-kuantitas',
    'Friedman dan Teori Kuantitas Uang',
    16,
    'Kembalinya peran uang menurut siaran pers Nobel 1976, teori kuantitas uang dalam rumusan Bank Indonesia dan hubungannya dengan rumus Keynes 1923, permintaan uang yang stabil dan aturan pertumbuhan uang yang stabil, kajian Friedman dan Schwartz tentang peran Federal Reserve dalam krisis 1929, tiga tahap kurva Phillips dalam kuliah Nobel Friedman, kritik Keynesian dan titik temunya, serta uang beredar dan inflasi Indonesia per dekade sejak 1970.',
    [
      p(
        'Pada 1998, uang beredar dalam arti luas di Indonesia tumbuh 62,76 persen dalam setahun menurut Bank Dunia. Pada tahun yang sama harga barang konsumsi naik 58,45 persen, sementara PDB riil menyusut 13,13 persen. Uangnya bertambah jauh lebih banyak, barangnya justru berkurang, dan harga melonjak. Pasangan angka seperti ini terasa seperti contoh dari buku pelajaran, padahal selama bertahun-tahun, menurut siaran pers Nobel 1976, banyak ekonom hampir sepenuhnya mengabaikan peran uang ketika menganalisis inflasi. Ekonom yang paling gigih mengembalikan uang ke pusat perhatian adalah Milton Friedman.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Buku-buku Friedman belum bebas hak cipta, jadi gagasannya dibaca lewat siaran pers Nobel Ekonomi 1976, halaman fakta dan riwayat hidupnya di NobelPrize.org, dan kuliah Nobelnya pada 13 Desember 1976 yang hanya dikutip sepotong pendek. Teori kuantitas uang dan temuan tentang Indonesia berasal dari buku Seri Kebanksentralan No. 22 Inflasi terbitan Bank Indonesia. Seri uang beredar, inflasi, dan pertumbuhan PDB riil berasal dari API Bank Dunia yang diperbarui 11 November 2026. Sub-bab 10.1 Makroekonomi mencatat bahwa angka inflasi 1998 berbeda menurut sumbernya, jadi angka Bank Dunia di sini selalu disebut bersama sumbernya.',
      ),

      terms(
        {
          term: 'monetarisme (monetarism)',
          meaning:
            'Aliran yang menekankan peran jumlah uang dalam menjelaskan inflasi dan naik turunnya perekonomian. Menurut halaman fakta Nobel, Friedman dianggap pendirinya. Contohnya pandangan bahwa inflasi tinggi yang berlangsung lama selalu disertai pertumbuhan uang yang tinggi.',
        },
        {
          term: 'persamaan pertukaran (equation of exchange)',
          meaning:
            'Rumus yang menyatakan jumlah uang dikali perputarannya sama dengan tingkat harga dikali volume barang. Bank Indonesia menuliskannya MV sama dengan PT. Contohnya uang Rp100 yang berpindah tangan lima kali setahun membiayai belanja Rp500.',
        },
        {
          term: 'perputaran uang (velocity of circulation)',
          meaning:
            'Berapa kali rata-rata satu rupiah dipakai membayar dalam setahun. Bila orang memegang uang lebih lama, perputarannya turun. Contohnya rumah tangga yang mulai menyimpan gaji di tabungan alih-alih langsung membelanjakannya.',
        },
        {
          term: 'permintaan uang (demand for money)',
          meaning:
            'Jumlah uang yang ingin dipegang masyarakat. Menurut Bank Indonesia, besarnya ditentukan antara lain oleh pertumbuhan ekonomi, suku bunga, dan tingkat harga. Contohnya k dalam rumus Keynes di sub-bab 5.1, yaitu daya beli yang ingin dipegang orang dalam bentuk uang.',
        },
        {
          term: 'netralitas uang (neutrality of money)',
          meaning:
            'Gagasan bahwa jumlah uang hanya mengubah harga dan tidak mengubah besaran riil seperti produksi dan lapangan kerja. Dalam kuliah Nobelnya Friedman menyebut uang netral ketika ekspektasi rata-rata terpenuhi, tetapi tidak netral selama perubahannya tidak diantisipasi. Contohnya harga yang berlipat dua ketika uang berlipat dua sementara produksi tetap.',
        },
        {
          term: 'tingkat pengangguran alamiah (natural rate of unemployment)',
          meaning:
            'Tingkat pengangguran yang tetap ada ketika perekonomian berjalan normal, dibahas di sub-bab 3.3 Makroekonomi. Friedman memperkenalkan istilah ini meniru tingkat bunga alamiah Knut Wicksell. Contohnya pengangguran friksional dan struktural yang tidak hilang walau permintaan dinaikkan.',
        },
      ),

      h2('1. Uang kembali penting'),
      p(
        'Menurut halaman fakta Nobel, Friedman lahir pada 31 Juli 1912 di Brooklyn, New York, dari orang tua imigran, lulus dari Rutgers University pada 1932, dan mulai mengajar teori ekonomi di University of Chicago pada 1946. Dalam riwayat hidupnya untuk Nobel, ia menulis bahwa pada 1937 ia bekerja di National Bureau of Economic Research sebagai pembantu Simon Kuznets, tokoh yang di sub-bab 5.2 membantah hukum konsumsi Keynes. Sekitar waktu ia pindah ke Chicago, Arthur Burns memintanya memimpin kajian Biro tentang peran uang dalam siklus bisnis.',
      ),
      code(
        'text',
        `
        "He has given us the terms "money matters" or even, "only money
        matters", with the emergence of monetarism as a Chicago school."

        Terjemahan penulis:
        "Ia memberi kita istilah "uang itu penting" atau bahkan "hanya uang yang
        penting", bersamaan dengan munculnya monetarisme sebagai mazhab Chicago."
        `,
        { caption: 'Siaran pers Nobel Ekonomi 1976. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Siaran pers itu menjelaskan latar belakangnya. Para ekonom yang biasanya menganut tafsiran sempit teori Keynesian lama hampir sepenuhnya mengabaikan peran uang dan kebijakan moneter ketika menganalisis siklus bisnis dan inflasi. Sejak awal 1950-an Friedman memelopori reaksi terhadap keberatsebelahan itu. Menurut siaran pers yang sama, model makroekonometrik pada 1976 sudah sangat berbeda dari model beberapa dasawarsa sebelumnya dalam hal faktor moneter, dan perdebatan tentang teori Friedman ikut membuat bank sentral, terutama di Amerika Serikat, meninjau ulang kebijakannya.',
      ),
      p(
        'Siaran pers itu juga mencatat hal yang jarang dikutip. Dari sudut pandang ilmiah murni, sumbangan Friedman yang lain, terutama teori pendapatan permanen di sub-bab 5.2, justru dinilai lebih menarik daripada analisis moneternya. Hadiahnya diberikan untuk tiga bidang sekaligus, yaitu analisis konsumsi, sejarah dan teori moneter, dan kerumitan kebijakan stabilisasi.',
      ),

      h2('2. Teori kuantitas uang dan permintaan uang'),
      p(
        'Buku Seri Kebanksentralan No. 22 Bank Indonesia menyebut teori kuantitas sebagai asal mula teori inflasi. Teori ini menyatakan bahwa kenaikan jumlah uang beredar adalah faktor penentu kenaikan tingkat harga. Bentuk ringkasnya adalah persamaan pertukaran.',
      ),
      code(
        'text',
        `
        M × V = P × T

        M  jumlah uang beredar
        V  tingkat perputaran uang
        P  tingkat harga
        T  volume output
        `,
        {
          caption:
            'Persamaan pertukaran menurut catatan kaki Seri Kebanksentralan No. 22 Bank Indonesia, dengan keterangan setiap huruf dari buku yang sama.',
        },
      ),
      p(
        'Menurut buku itu, dalam jangka panjang pertumbuhan jumlah uang tidak memengaruhi output riil tetapi mendorong kenaikan harga secara proporsional. Teori kuantitas juga mencakup empat gagasan, yaitu sebandingnya jumlah uang dengan tingkat harga, mekanisme transmisi moneter, netralitas uang, dan teori moneter tentang tingkat harga. Penganut teori ini kemudian dikenal sebagai aliran monetaris, dan Bank Indonesia menyebut Friedman salah satu tokohnya yang menyempurnakan teori kuantitas dan menyusun teori permintaan uang.',
      ),
      p(
        'Hubungannya dengan sub-bab 5.1 langsung terlihat. Keynes pada 1923 menulis n sama dengan p dikali k, dan selama k tidak berubah, jumlah uang dan harga naik turun bersama. Persamaan pertukaran mengatakan hal yang sama dari sisi lain, karena perputaran uang yang tetap berarti orang memegang porsi pendapatan yang tetap dalam bentuk uang. Seluruh pertanyaannya bergantung pada apakah k atau V memang stabil. Menurut siaran pers Nobel 1976, temuan Friedman tentang relevansi teori kuantitas dibangun di atas premis bahwa permintaan uang ternyata sangat stabil.',
      ),
      p(
        'Bank Indonesia menjelaskan akibatnya dengan bahasa sehari-hari. Tingkat harga hanya berubah bila jumlah uang beredar tidak sesuai dengan jumlah yang diminta perekonomian. Bila uang yang beredar lebih banyak daripada yang dibutuhkan masyarakat, harga naik dan terjadi inflasi. Bila lebih sedikit, harga turun dan terjadi deflasi. Buku yang sama mengutip pernyataan Friedman yang sangat terkenal bahwa inflasi selalu dan di mana pun merupakan gejala moneter.',
      ),

      h2('3. Aturan uang yang stabil dan krisis 1929'),
      p(
        'Sub-bab 7.3 dan 8.3 Makroekonomi sudah membahas tiga efek tunda yang diperkenalkan Friedman, yaitu observation lag, decision lag, dan effect lag. Menurut siaran pers Nobel 1976, Friedman menunjukkan bahwa efek tunda yang panjang dan yang panjangnya berubah-ubah bisa membuat kebijakan justru mengguncang perekonomian. Kesimpulannya, kebijakan moneter sebaiknya disederhanakan dan diarahkan untuk menjaga pertumbuhan jumlah uang yang stabil dalam jangka panjang. Siaran pers itu menulis bahwa pandangan ini sampai batas tertentu diterima beberapa bank sentral terkemuka.',
      ),
      p(
        'Siaran pers yang sama menyebut A Monetary History of the United States, 1867 sampai 1960 sebagai salah satu karya Friedman yang paling mendalam. Yang paling menonjol adalah kajiannya tentang peran strategis kebijakan Federal Reserve dalam memicu krisis 1929 lalu memperdalam dan memperpanjang depresi sesudahnya. Dalam riwayat hidupnya Friedman menulis bahwa di Biro ia dibantu Anna J. Schwartz, sejarawan ekonomi yang membawa ketelitian luar biasa pada rincian. Sub-bab 5.1 menunjukkan bahwa Bernanke, peraih Nobel 2022, kemudian menambahkan peran runtuhnya bank dalam memperdalam Depresi Besar.',
      ),
      p(
        'Menurut siaran pers itu pula, pada awal 1950-an Friedman menjadi pelopor di antara mereka yang menganjurkan sistem moneter internasional dengan kurs bebas, dan termasuk yang pertama bisa menjelaskan kenapa sistem Bretton Woods dengan kurs yang relatif tetap cepat atau lambat akan runtuh.',
      ),

      h2('4. Tiga tahap kurva Phillips dalam kuliah Nobel'),
      p(
        'Kuliah Nobel Friedman berjudul Inflation and Unemployment. Sub-bab 5.5 Makroekonomi sudah menceritakan kurva Phillips dan kritiknya. Kuliah ini menambahkan cara Friedman sendiri membagi sejarahnya menjadi tiga tahap. Tahap pertama adalah kurva Phillips yang miring ke bawah, yang dibaca sebagai pilihan tetap bagi pembuat kebijakan antara pengangguran rendah dengan inflasi lebih tinggi atau sebaliknya. Bukti yang datang kemudian tidak cocok, karena inflasi yang menyertai tingkat pengangguran tertentu terus naik dari waktu ke waktu.',
      ),
      code(
        'text',
        `
        "what matters is not inflation per se, but unanticipated inflation;
        there is no stable trade-off between inflation and unemployment"

        Terjemahan penulis:
        "yang penting bukan inflasi itu sendiri, tetapi inflasi yang tidak
        diantisipasi. Tidak ada pilihan yang stabil antara inflasi dan
        pengangguran"
        `,
        {
          caption:
            'Bagian 3 kuliah Nobel Friedman, Stage 2 Natural Rate Hypothesis, 13 Desember 1976. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Itulah tahap kedua. Pengangguran hanya bisa ditekan di bawah tingkat alamiahnya dengan inflasi yang terus dipercepat. Menurut Friedman, tingkat alamiah itu bukan angka tetap tetapi bergantung pada faktor riil, misalnya seberapa baik pasar kerja berfungsi, tingkat persaingan atau monopoli, dan hambatan untuk bekerja di berbagai pekerjaan. Tahap ketiga sedang dimulai ketika ia berkuliah. Inflasi yang lebih tinggi sering disertai pengangguran yang lebih tinggi pula. Friedman menduga penjelasannya harus memperlakukan sebagian gejala politik sebagai hasil dari keadaan ekonomi, dan bahwa inflasi yang makin naik turun serta campur tangan pemerintah yang makin luas dalam penetapan harga membuat pasar bekerja kurang efisien.',
      ),
      code(
        'text',
        `
        "brute experience proved far more potent than the strongest of
        political or ideological preferences."

        Terjemahan penulis:
        "pengalaman nyata yang keras terbukti jauh lebih kuat daripada
        kecenderungan politik atau ideologis yang paling kuat sekalipun."
        `,
        {
          caption:
            'Bagian 5 kuliah Nobel Friedman, Conclusion. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Friedman memakai cerita kurva Phillips untuk menunjukkan bahwa ilmu ekonomi berubah dengan cara yang sama seperti ilmu alam. Hipotesis diterima sementara, bertentangan dengan pengalaman, ditambal, lalu diganti hipotesis yang lebih baik. Menurutnya perubahan pandangan para ekonom tentang inflasi dan pengangguran tidak lahir dari perang ideologi, melainkan dari kekuatan peristiwa.',
      ),

      h2('5. Kritik Keynesian dan titik temunya'),
      p(
        'Bank Indonesia mencatat dua keberatan ekonom Keynesian. Pertama, teori kuantitas dianggap mengandaikan perekonomian sudah berada pada kapasitas penuh. Bila kapasitas belum penuh, tambahan uang justru menambah output dan lapangan kerja tanpa menaikkan harga. Kedua, perputaran uang tidak tetap. Ia sulit diramalkan, dipengaruhi ekspektasi, dan berubah ketika muncul aset keuangan yang bisa menggantikan uang. Makin maju sektor keuangan sebuah negara, makin sulit perputaran uangnya diramalkan.',
      ),
      p(
        'Menurut buku yang sama, perbedaan antaraliran itu kemudian mengecil. Mengutip Mishkin, buku itu menulis bahwa sepanjang inflasi dilihat sebagai kenaikan harga yang terus-menerus dan berjangka panjang, ekonom monetaris dan Keynesian sama-sama menganggapnya gejala moneter. Kajian Fisher, Sahay, dan Vegh yang dikutip Bank Indonesia menemukan hubungan pertumbuhan uang dan inflasi makin erat dalam jangka panjang, tetapi tidak seketika dan tidak persis satu lawan satu.',
      ),
      p(
        'Untuk Indonesia, buku itu memuat temuan yang menentukan. Hasil kajian empiris Bank Indonesia menyimpulkan bahwa perputaran uang terhadap pendapatan, permintaan uang, dan pengganda uang di Indonesia cenderung kurang stabil, antara lain karena pesatnya perkembangan sektor keuangan dan inovasi produk keuangan. Premis yang menurut siaran pers Nobel 1976 menopang teori Friedman justru tidak terpenuhi. Karena itu kerangka yang berbasis jumlah uang beredar dirasakan kurang efektif, dan Bank Indonesia beralih ke pendekatan suku bunga dengan kerangka target inflasi sejak Juli 2005, yang dibahas di sub-bab 7.5 Makroekonomi.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan dalam setahun uang beredar tumbuh 10 persen, PDB riil tumbuh 5 persen, dan perputaran uang tidak berubah. Berapa inflasinya menurut persamaan pertukaran? Hitung dengan cara pasti, lalu bandingkan dengan perkiraan cepat yang hanya mengurangkan kedua persentase.',
      ),
      code(
        'text',
        `
        M × V naik menjadi 1,10 kali      (V tetap)
        T naik menjadi 1,05 kali
        P naik menjadi 1,10 ÷ 1,05 = 1,0476 kali

        Cara pasti        inflasi 4,76 persen
        Perkiraan cepat   10 − 5 = 5 persen
        `,
        { caption: 'Jawaban Coba sendiri. Kedua sisi persamaan pertukaran tumbuh sama besar.' },
      ),
      p(
        'Perkiraan cepat meleset 0,24 poin. Untuk angka kecil selisihnya tidak berarti, tetapi untuk angka seperti 1998 perkiraan cepat bisa sangat menyesatkan. Cara pasti yang sama dipakai di sub-bab 4.4 Makroekonomi untuk bunga nominal dan bunga riil.',
      ),

      h2('Rangkuman'),
      ul(
        'Menurut siaran pers Nobel 1976, Friedman memberi istilah uang itu penting dan mengembalikan peran uang yang lama diabaikan tafsiran sempit teori Keynesian.',
        'Teori kuantitas uang ditulis sebagai persamaan pertukaran. Bila perputaran uang stabil, pertumbuhan uang yang melebihi pertumbuhan output menaikkan harga.',
        'Friedman menganjurkan pertumbuhan jumlah uang yang stabil karena efek tunda kebijakan, dan bersama Schwartz menunjukkan peran Federal Reserve dalam krisis 1929.',
        'Dalam kuliah Nobelnya, tidak ada pilihan yang stabil antara inflasi dan pengangguran, dan yang penting adalah inflasi yang tidak diantisipasi.',
        'Bank Indonesia menemukan perputaran uang dan permintaan uang di Indonesia kurang stabil, lalu beralih ke kerangka target inflasi sejak Juli 2005.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Seberapa jauh teori kuantitas cocok dengan Indonesia? Persamaan pertukaran memberi perkiraan sederhana. Bila perputaran uang tetap, inflasi kira-kira sama dengan pertumbuhan uang dikurangi pertumbuhan PDB riil. Tabel berikut memakai rata-rata per periode dari API Bank Dunia. Seri uang beredar baru tersedia sejak 1970, jadi dekade 1960-an dengan rata-rata inflasi 213,29 persen tidak bisa ikut diuji. Masa hiperinflasi itu dibahas di sub-bab 4.5 Makroekonomi.',
      ),
      table(
        ['Periode', 'Uang beredar luas', 'PDB riil', 'Selisih', 'Inflasi'],
        [
          ['1970-an', '36,99', '7,21', '29,78', '16,91'],
          ['1980-an', '27,80', '5,77', '22,03', '9,63'],
          ['1990-an', '27,68', '4,31', '23,37', '14,55'],
          ['2000-an', '12,88', '5,11', '7,77', '8,45'],
          ['2010-an', '11,16', '5,42', '5,74', '4,75'],
          ['2020 sampai 2025', '8,79', '3,69', '5,10', '2,58'],
        ],
        'Rata-rata pertumbuhan tahunan dalam persen. Selisih adalah pertumbuhan uang beredar luas dikurangi pertumbuhan PDB riil. Data API Bank Dunia, diperbarui 11 November 2026.',
      ),
      image(
        '/images/ekonomi/uang-inflasi-dekade.png',
        'Diagram batang berpasangan untuk enam periode dari 1970-an sampai 2020 sampai 2025. Batang biru adalah pertumbuhan uang beredar dikurangi pertumbuhan PDB riil, batang oranye adalah inflasi. Pada 1970-an batang biru 29,78 dan oranye 16,91, pada 1980-an 22,03 dan 9,63, pada 1990-an 23,37 dan 14,55, pada 2000-an 7,77 dan 8,45, pada 2010-an 5,74 dan 4,75, dan pada 2020 sampai 2025 5,10 dan 2,58. Kedua batang turun bersama, tetapi sebelum 2000 batang biru jauh lebih tinggi.',
        640,
        440,
        'Urutan periode menurut kedua ukuran sama persis, tetapi besarnya baru mendekat sesudah 2000. Data API Bank Dunia, digambar dengan matplotlib.',
      ),
      p(
        'Arahnya cocok dengan teori. Urutan periode dari selisih terbesar sampai terkecil, yaitu 1970-an, 1990-an, 1980-an, 2000-an, 2010-an, lalu 2020 sampai 2025, sama persis dengan urutan inflasinya. Namun besarnya tidak cocok sebelum 2000. Pada 1970-an selisihnya 29,78 persen sedangkan inflasinya 16,91 persen, jadi sekitar 12,87 poin pertumbuhan uang tidak berubah menjadi kenaikan harga. Menurut persamaan pertukaran, bagian itu tertampung oleh perputaran uang yang turun, artinya masyarakat memegang makin banyak uang untuk setiap rupiah pendapatan. Itulah gejala yang dicatat Bank Indonesia sebagai perputaran uang yang kurang stabil.',
      ),
      p(
        'Sesudah 2000 kedua ukuran jauh lebih dekat, yaitu 7,77 dan 8,45 pada 2000-an, serta 5,74 dan 4,75 pada 2010-an. Rata-rata 1990-an juga perlu dibaca hati-hati, karena memuat 1998 ketika uang beredar tumbuh 62,76 persen dan inflasi 58,45 persen. Kesimpulan yang jujur dari tabel ini adalah teori kuantitas menebak arah dengan baik selama beberapa dekade, tetapi tidak bisa dipakai menebak angka inflasi setahun dari angka uang beredar saja.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Monetarisme sering diringkas menjadi slogan yang lebih kasar daripada isinya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Friedman hanya peduli pada uang"',
            'Ia memberi istilah hanya uang yang penting',
            'Hadiah Nobelnya juga untuk analisis konsumsi dan kebijakan stabilisasi, dan siaran pers Nobel 1976 menilai sumbangan lainnya secara ilmiah lebih menarik daripada analisis moneternya',
          ],
          [
            '"Kurva Phillips berarti pemerintah bisa membeli pengangguran rendah dengan sedikit inflasi untuk selamanya"',
            'Data 1950-an dan 1960-an tampak mendukungnya',
            'Menurut kuliah Nobel Friedman, tidak ada pilihan yang stabil. Pengangguran di bawah tingkat alamiah hanya bertahan dengan inflasi yang terus dipercepat',
          ],
          [
            '"Teori kuantitas berarti harga naik persis sebesar pertumbuhan uang setiap tahun"',
            'Persamaan pertukaran terlihat sederhana',
            'Kajian yang dikutip Bank Indonesia menemukan hubungannya tidak seketika dan tidak persis satu lawan satu, dan perputaran uang di Indonesia kurang stabil',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat menguji teori kuantitas biasanya terjadi pada apa yang dibandingkan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan pertumbuhan uang langsung dengan inflasi',
            'Teorinya tentang uang dan harga',
            'Sebagian tambahan uang dipakai untuk barang yang bertambah. Pertumbuhan PDB riil harus dikurangkan dulu, misalnya 36,99 dikurangi 7,21 untuk 1970-an',
          ],
          [
            'Mengurangkan persentase untuk angka yang besar',
            'Untuk angka kecil hasilnya hampir sama',
            'Cara pastinya membagi, misalnya 1,10 dibagi 1,05. Untuk 10 dan 5 persen selisihnya 0,24 poin, untuk angka puluhan persen selisihnya jauh lebih besar',
          ],
          [
            'Menyamakan uang beredar dengan uang tunai',
            'Uang sehari-hari berupa lembaran',
            'Seri Bank Dunia di sini adalah uang beredar dalam arti luas. Sub-bab 6.2 Makroekonomi menunjukkan sebagian besar M2 berupa simpanan di bank',
          ],
        ],
      ),

      references(
        {
          label: 'The Prize in Economics 1976, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1976/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1976',
          note: 'Monetarisme, permintaan uang yang stabil, efek tunda, kurs bebas, dan A Monetary History',
        },
        {
          label: 'Milton Friedman, Facts',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1976/friedman/facts/',
          source: 'NobelPrize.org',
          note: 'Riwayat singkat dan sebutan pendiri monetarisme',
        },
        {
          label: 'Milton Friedman, Biographical',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1976/friedman/biographical/',
          source: 'NobelPrize.org, riwayat hidup yang ditulis Friedman',
          note: 'Kuznets, kajian peran uang di National Bureau, dan Anna J. Schwartz',
        },
        {
          label: 'Inflation and Unemployment',
          href: 'https://www.nobelprize.org/uploads/2018/06/friedman-lecture-1.pdf',
          source: 'Milton Friedman, kuliah Nobel 13 Desember 1976, NobelPrize.org',
          note: 'Tiga tahap kurva Phillips dan tingkat pengangguran alamiah',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/edukasi/Documents/22.%20Inflasi.pdf',
          source: 'Bank Indonesia, Seri Kebanksentralan No. 22, Suseno dan Siti Astiyah',
          note: 'Teori kuantitas, kritik Keynesian, titik temu, dan kajian perputaran uang di Indonesia',
        },
        {
          label: 'Broad money growth (annual %)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/FM.LBL.BMNY.ZG?format=json&per_page=500&date=1960:2025',
          source: 'World Bank, API v2',
          note: 'Pertumbuhan uang beredar luas Indonesia sejak 1970',
        },
        {
          label: 'Inflation, consumer prices (annual %)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/FP.CPI.TOTL.ZG?format=json&per_page=500&date=1960:2025',
          source: 'World Bank, API v2',
          note: 'Inflasi harga konsumen Indonesia sejak 1960',
        },
        {
          label: 'GDP growth (annual %)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=500&date=1960:2025',
          source: 'World Bank, API v2',
          note: 'Pertumbuhan PDB riil Indonesia sejak 1961',
        },
      ),
    ],
  ),

  written(
    'hayek-dan-batas-pengetahuan',
    'Hayek dan Batas Pengetahuan',
    14,
    'Riwayat Hayek dari Wina sampai Freiburg menurut NobelPrize.org, teori siklus bisnisnya tentang ekspansi uang dan salah alokasi modal menurut siaran pers Nobel 1974, kuliah Nobelnya tentang sikap saintistis, data yang bisa diukur dan penyebab yang tidak terukur, kerumitan terorganisasi dan prediksi pola, perumpamaan tukang dan tukang kebun, serta naik turunnya kredit bank di Indonesia sebelum dan sesudah krisis 1997.',
    [
      p(
        'Pada 11 Desember 1974, ekonom berusia 75 tahun naik ke podium untuk memberi kuliah Nobel. Menurut kuliahnya sendiri, dunia bebas saat itu sedang terancam inflasi yang makin cepat, dan para ekonom diminta menjelaskan cara keluar darinya. Friedrich von Hayek membuka kuliahnya bukan dengan kebanggaan atas ilmunya, tetapi dengan pengakuan bahwa inflasi itu lahir dari kebijakan yang dianjurkan sebagian besar ekonom sendiri.',
      ),
      code(
        'text',
        `
        "We have indeed at the moment little cause for pride: as a profession
        we have made a mess of things."

        Terjemahan penulis:
        "Saat ini kita memang tidak punya banyak alasan untuk bangga. Sebagai
        sebuah profesi, kita sudah membuat segalanya berantakan."
        `,
        {
          caption:
            'Kuliah Nobel Hayek, The Pretence of Knowledge, 11 Desember 1974. Terjemahan ditulis penulis materi ini.',
        },
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Buku-buku Hayek belum bebas hak cipta, jadi gagasannya dibaca lewat siaran pers Nobel Ekonomi 1974, halaman fakta dan riwayat hidupnya di NobelPrize.org, dan kuliah Nobelnya yang hanya dikutip sepotong-sepotong. Penjelasan ilmiah Nobel Ekonomi 2007 dipakai untuk melihat bagaimana gagasannya diuji kemudian. Seri kredit bank berasal dari API Bank Dunia yang diperbarui 11 November 2026, dan penyebab krisis 1997 dari buku Seri Kebanksentralan No. 24 Bank Indonesia.',
      ),

      terms(
        {
          term: 'saintisme (scientism)',
          meaning:
            'Sikap meniru cara kerja ilmu alam secara mekanis untuk bidang yang berbeda. Hayek dalam kuliah Nobelnya mengutip definisinya sendiri dari sekitar tiga puluh tahun sebelumnya bahwa sikap ini justru tidak ilmiah dalam arti yang sebenarnya. Contohnya hanya mau mengakui penyebab yang ada datanya.',
        },
        {
          term: 'salah alokasi sumber daya (misallocation of resources)',
          meaning:
            'Tenaga kerja dan modal yang tertarik ke kegiatan yang tidak bisa bertahan bila keadaan pemicunya berhenti. Menurut siaran pers Nobel 1974, Hayek menunjukkan hal ini bisa terjadi bila ekspansi uang disertai pinjaman yang melebihi tabungan sukarela. Contohnya pabrik yang dibangun karena kredit murah lalu menganggur ketika kredit seret.',
        },
        {
          term: 'struktur modal (capital structure)',
          meaning:
            'Susunan barang modal dari yang paling dekat sampai yang paling jauh dari barang konsumsi. Sub-bab 4.1 menyebutnya barang tingkat pertama, kedua, ketiga, dan seterusnya menurut Menger. Contohnya roti, tepung, gandum, dan mesin penggilingnya.',
        },
        {
          term: 'kerumitan terorganisasi (organized complexity)',
          meaning:
            'Istilah Warren Weaver yang dipakai Hayek untuk struktur yang sifatnya bergantung pada cara setiap unsurnya saling terhubung, bukan hanya pada rata-rata unsurnya. Contohnya pasar, yang tidak bisa diterangkan cukup dengan statistik rata-rata pembeli dan penjual.',
        },
        {
          term: 'prediksi pola (pattern prediction)',
          meaning:
            'Ramalan tentang ciri umum hasil sebuah proses, bukan tentang kejadian tertentu. Menurut Hayek, ramalan seperti ini tetap bisa dibuktikan salah sehingga tetap bernilai empiris. Contohnya perumpamaan Hayek tentang permainan bola, ketika kita tahu kemampuan umum para pemain tetapi tidak bisa meramal hasil pertandingannya.',
        },
      ),

      h2('1. Dari Wina ke London, Chicago, dan Freiburg'),
      p(
        'Menurut halaman fakta dan riwayat hidupnya di NobelPrize.org, Hayek lahir di Wina pada 8 Mei 1899 dan meraih dua gelar doktor di Universitas Wina, hukum pada 1921 dan ilmu politik pada 1923. Wina adalah kota tempat mazhab Austria tumbuh menurut sub-bab 4.1, dari Menger sampai Wieser dan Böhm-Bawerk. Ia mendirikan dan dari 1927 sampai 1931 memimpin Institut Austria untuk Penelitian Siklus Bisnis, lalu mengajar di London School of Economics dari 1931 sampai 1950, di University of Chicago dari 1950 sampai 1962, dan di Universitas Freiburg dari 1962 sampai 1968.',
      ),
      p(
        'Siaran pers Nobel 1974 memberikan hadiah itu bersama kepada Hayek dan Gunnar Myrdal, untuk karya perintis mereka di bidang teori uang dan fluktuasi ekonomi serta analisis tentang saling ketergantungan gejala ekonomi, sosial, dan kelembagaan. Menurut siaran pers itu, keduanya memulai karier dengan teori ekonomi murni pada 1920-an dan 1930-an, lalu memperluas perhatian ke soal sosial dan kelembagaan.',
      ),

      h2('2. Ekspansi uang dan salah alokasi modal'),
      p(
        'Siaran pers Nobel 1974 menyebut teori siklus bisnis Hayek dan pandangannya tentang akibat kebijakan uang dan kredit memicu perdebatan ramai pada 1920-an dan 1930-an. Ia mencoba menembus mekanisme siklus bisnis lebih dalam daripada kebiasaan zaman itu, dan menurut siaran pers itu, barangkali karena itulah ia termasuk sedikit ekonom yang memperingatkan kemungkinan krisis besar sebelum keruntuhan musim gugur 1929.',
      ),
      p(
        'Inti teorinya, menurut siaran pers yang sama, adalah bahwa ekspansi uang yang disertai pinjaman melebihi tabungan sukarela bisa menyebabkan salah alokasi sumber daya, terutama pada struktur modal, yaitu susunan barang dari bahan dan alat sampai barang jadi yang di sub-bab 4.1 disebut barang tingkat pertama, kedua, dan seterusnya menurut Menger. Siaran pers itu mencatat bahwa teori siklus bisnis yang terkait dengan ekspansi uang seperti ini punya ciri dasar yang sama dengan diskusi moneter sesudah perang.',
      ),
      p(
        'Dalam kuliah Nobelnya Hayek memakai gagasan yang sama untuk menjelaskan pengangguran pada 1970-an. Menurutnya, suntikan uang tambahan yang terus-menerus menciptakan permintaan sementara di titik-titik tertentu perekonomian. Permintaan itu menarik tenaga kerja dan sumber daya lain ke pekerjaan yang hanya bertahan selama pertambahan uang berlanjut pada laju yang sama, atau bahkan terus dipercepat. Hasilnya bukan tingkat lapangan kerja yang lebih tinggi, tetapi sebaran lapangan kerja yang tidak bisa dipertahankan tanpa inflasi yang akhirnya mengacaukan seluruh kegiatan ekonomi.',
      ),

      h2('3. Yang terukur belum tentu yang penting'),
      p(
        'Hayek menyebut kesalahan para ekonom sebagai sikap saintistis, yaitu kecenderungan meniru setepat mungkin prosedur ilmu alam yang sangat berhasil. Teori yang menurutnya membimbing kebijakan moneter dan keuangan selama tiga puluh tahun menyatakan ada hubungan positif sederhana antara jumlah lapangan kerja dan besarnya permintaan agregat, sehingga lapangan kerja penuh bisa dijamin dengan menjaga belanja total pada tingkat yang tepat. Hayek mengakui teori ini barangkali satu-satunya penjelasan pengangguran yang didukung bukti kuantitatif kuat, tetapi ia menyebutnya keliru secara mendasar.',
      ),
      p(
        'Alasannya terletak pada data. Dalam ilmu alam, faktor penting yang menentukan sebuah kejadian biasanya bisa diamati dan diukur. Dalam gejala yang rumit seperti pasar, yang bergantung pada tindakan banyak orang, keadaan yang menentukan hasilnya hampir tidak pernah bisa diketahui atau diukur semuanya. Bila hanya yang terukur yang diakui, menurut Hayek, bisa saja ada bukti yang tampak lebih ilmiah bagi teori yang salah daripada bagi penjelasan yang benar tetapi tidak punya cukup data.',
      ),
      p(
        'Penjelasan yang menurut Hayek benar adalah ketidakcocokan antara sebaran permintaan atas berbagai barang dan jasa dengan sebaran tenaga kerja dan sumber daya di antara produksinya. Ekonom tahu syarat umum yang membuat harga dan upah menyesuaikan sampai permintaan sama dengan penawaran. Namun ekonom tidak pernah tahu berapa persisnya harga dan upah yang akan terbentuk dalam keseimbangan itu, jadi juga tidak bisa mengukur seberapa jauh harga sekarang menyimpang darinya.',
      ),
      code(
        'text',
        `
        "I prefer true but imperfect knowledge, even if it leaves much
        indetermined and unpredictable, to a pretence of exact knowledge that
        is likely to be false."

        Terjemahan penulis:
        "Saya lebih suka pengetahuan yang benar tetapi tidak sempurna, walaupun
        banyak hal tetap tidak pasti dan tidak bisa diramalkan, daripada
        berpura-pura punya pengetahuan yang pasti padahal kemungkinan besar
        keliru."
        `,
        { caption: 'Kuliah Nobel Hayek 1974. Terjemahan ditulis penulis materi ini.' },
      ),

      h2('4. Kerumitan terorganisasi dan prediksi pola'),
      p(
        'Hayek meminjam pembedaan dari Warren Weaver antara kerumitan yang tidak terorganisasi dan yang terorganisasi. Pada kerumitan yang tidak terorganisasi, rata-rata dan peluang sudah cukup untuk meramal. Pada kerumitan terorganisasi, sifat strukturnya bergantung pada cara setiap unsur saling terhubung, sehingga informasi statistik tidak bisa menggantikan informasi tentang setiap unsurnya. Menurut Hayek, ilmu sosial berhadapan dengan jenis yang kedua.',
      ),
      p(
        'Hayek tidak menolak matematika. Ia menyebut keunggulan besar persamaan aljabar adalah kemampuannya menggambarkan watak umum sebuah pola walaupun nilai angkanya tidak diketahui, dan tanpa itu gambaran utuh tentang saling ketergantungan dalam pasar, yang di sub-bab 4.2 disebut keseimbangan umum, hampir mustahil. Masalahnya muncul ketika teknik itu dipakai seolah-olah bisa menentukan dan meramalkan nilai angka tersebut. Yang bisa dicapai ilmu sosial menurut Hayek adalah prediksi pola, yang tetap bisa dibuktikan salah sehingga tetap bernilai empiris.',
      ),
      p(
        'Kuliah itu ditutup dengan perumpamaan. Karena manusia tidak bisa memperoleh pengetahuan lengkap yang diperlukan untuk menguasai peristiwa dalam masyarakat, ia sebaiknya tidak bertindak seperti tukang yang membentuk barang buatannya.',
      ),
      code(
        'text',
        `
        "He will therefore have to use what knowledge he can achieve, not to
        shape the results as the craftsman shapes his handiwork, but rather to
        cultivate a growth by providing the appropriate environment, in the
        manner in which the gardener does this for his plants."

        Terjemahan penulis:
        "Karena itu ia harus memakai pengetahuan yang bisa ia capai, bukan untuk
        membentuk hasilnya seperti tukang membentuk barang buatannya, tetapi
        untuk menumbuhkan sesuatu dengan menyediakan lingkungan yang sesuai,
        seperti cara tukang kebun merawat tanamannya."
        `,
        {
          caption: 'Bagian penutup kuliah Nobel Hayek 1974. Terjemahan ditulis penulis materi ini.',
        },
      ),

      h2('5. Gagasan yang diuji kemudian'),
      p(
        'Penjelasan ilmiah Nobel Ekonomi 2007 untuk teori rancangan mekanisme menunjukkan satu jalan ketika gagasan Hayek diuji dengan teori permainan. Lelang ganda, ketika pembeli dan penjual sama-sama memasang harga tawar dan harga minta, bisa menjadi cara berdagang yang efisien walaupun setiap pedagang menyimpan sendiri informasi tentang nilai barangnya. Makin banyak pedagangnya, makin efisien informasi itu terkumpul, sampai akhirnya seluruh informasi tercermin dalam harga keseimbangan. Penjelasan itu menulis bahwa hasil tersebut mendukung argumen Hayek tahun 1945 bahwa pasar mengumpulkan informasi pribadi yang relevan secara efisien. Sub-bab 6.3 membahas teori ini lebih jauh.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan kredit bank sebuah negara bernilai 50 persen PDB, lalu setahun kemudian 55 persen PDB, sementara PDB nominal tumbuh 15 persen. Berapa pertumbuhan kredit nominalnya? Petunjuk, kredit sama dengan rasio dikali PDB, jadi kedua kenaikan dikalikan.',
      ),
      code(
        'text',
        `
        Rasio naik menjadi      55 ÷ 50 = 1,10 kali
        PDB nominal naik menjadi          1,15 kali
        Kredit naik menjadi   1,10 × 1,15 = 1,265 kali

        Pertumbuhan kredit nominal 26,50 persen
        `,
        { caption: 'Jawaban Coba sendiri.' },
      ),
      p(
        'Rasio yang naik 5 poin terdengar kecil, tetapi artinya kredit tumbuh jauh lebih cepat daripada perekonomian. Inilah cara membaca seri Bank Dunia di bagian studi kasus.',
      ),

      h2('Rangkuman'),
      ul(
        'Hayek lahir dan bersekolah di Wina, kota mazhab Austria, lalu memimpin institut penelitian siklus bisnis sebelum pindah ke London pada 1931.',
        'Menurut siaran pers Nobel 1974, Hayek menunjukkan ekspansi uang dengan pinjaman melebihi tabungan sukarela bisa menyebabkan salah alokasi, terutama pada struktur modal, dan ia memperingatkan krisis sebelum 1929.',
        'Dalam kuliah Nobelnya Hayek mengkritik sikap saintistis yang hanya mengakui penyebab yang terukur, dan lebih memilih pengetahuan yang benar tetapi tidak sempurna.',
        'Gejala sosial adalah kerumitan terorganisasi, sehingga yang bisa dicapai adalah prediksi pola, dan pembuat kebijakan sebaiknya bertindak seperti tukang kebun, bukan tukang.',
        'Penjelasan Nobel 2007 menyebut hasil tentang lelang ganda mendukung argumen Hayek bahwa pasar mengumpulkan informasi pribadi secara efisien.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Teori siklus bisnis Hayek berbicara tentang kredit yang tumbuh jauh lebih cepat daripada kemampuan perekonomian menopangnya. Bank Dunia mencatat kredit bank kepada sektor swasta Indonesia sebagai persen PDB sejak 1980. Seri ini menunjukkan ledakan dan keruntuhan yang jarang terlihat setajam itu.',
      ),
      image(
        '/images/ekonomi/kredit-bank-swasta.png',
        'Diagram garis kredit bank kepada sektor swasta Indonesia dalam persen PDB dari 1980 sampai 2025. Garis biru naik dari 9,53 pada 1980 dan 19,30 pada 1985, melompat menjadi sekitar 50 pada awal 1990-an, mencapai puncak 60,82 pada 1997, lalu jatuh menjadi 20,48 pada 1999. Sesudah itu garis naik perlahan sampai sekitar 33 pada pertengahan 2010-an dan berada di 31,78 pada 2025.',
        640,
        440,
        'Kredit bank kepada sektor swasta naik lebih dari tiga kali lipat dari 1985 sampai 1997, lalu jatuh hampir dua pertiga dalam dua tahun. Data API Bank Dunia, digambar dengan matplotlib.',
      ),
      p(
        'Dari 19,30 persen PDB pada 1985, kredit bank kepada swasta naik menjadi 55,43 persen pada 1996 dan 60,82 persen pada 1997, atau 3,15 kali dalam dua belas tahun. Lalu dalam dua tahun angkanya jatuh menjadi 20,48 persen pada 1999. Sesudah krisis, rasio itu naik jauh lebih pelan. Sejak 2013 angkanya bergerak di antara 30,56 dan 33,15 persen, dan pada 2025 sebesar 31,78 persen.',
      ),
      p(
        'Pola ini cocok dengan cerita Hayek tentang kredit yang tumbuh cepat lalu berbalik, tetapi data saja tidak membuktikan mekanismenya. Seri ini tidak menunjukkan apakah kredit itu melebihi tabungan sukarela, ke proyek apa kredit mengalir, atau kenapa rasionya jatuh. Buku Seri Kebanksentralan No. 24 Bank Indonesia menyebut banyak faktor pemicu krisis Asia, di antaranya kurangnya tata kelola yang baik, manajemen perusahaan yang buruk, aksi spekulasi, dan lemahnya pengawasan atas perbankan, serta gelembung aset di Thailand sebagai awalnya. Sub-bab 10.1 Makroekonomi menambahkan utang dalam dolar yang membengkak ketika rupiah melemah. Teori Hayek adalah salah satu cara membaca data ini, bukan satu-satunya.',
      ),
      p(
        'Pelajaran yang diakui sumber resmi sekarang dekat dengan kekhawatiran itu. Buku yang sama menulis bahwa Bank Indonesia memakai kebijakan makroprudensial untuk meredam dampak arus modal masuk pada gelembung harga aset dan pertumbuhan kredit yang berlebihan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kuliah Hayek sering dikutip untuk tujuan yang berlawanan dengan isinya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Hayek menolak matematika dalam ekonomi"',
            'Ia mengkritik ekonom yang meniru ilmu alam',
            'Hayek menyatakan tidak menolak metode matematika. Ia menyebut persamaan aljabar sangat berguna untuk menggambarkan pola, yang ia tolak adalah anggapan bahwa nilai angkanya bisa diramalkan',
          ],
          [
            '"Kalau tidak bisa diukur, berarti tidak ilmiah"',
            'Ilmu alam maju lewat pengukuran',
            'Menurut Hayek, ramalan pola tentang gejala yang tidak bisa diukur penuh tetap bisa dibuktikan salah, sehingga tetap bernilai empiris',
          ],
          [
            '"Hayek dan Friedman sama-sama monetaris"',
            'Keduanya membahas uang dan inflasi',
            'Siaran pers Nobel 1974 menekankan salah alokasi pada struktur modal dan pengetahuan yang tersebar, sedangkan siaran pers 1976 menekankan jumlah uang dan permintaan uang yang stabil',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca data kredit biasanya terjadi pada satuan dan sebab akibat.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan kredit dalam persen PDB dengan tabungan dalam persen PDB',
            'Keduanya berupa persen PDB',
            'Kredit adalah saldo yang menumpuk bertahun-tahun, tabungan domestik bruto adalah arus setahun. Kredit 55,43 persen dan tabungan 30,08 persen PDB pada 1996 tidak bisa langsung dibandingkan',
          ],
          [
            'Membaca kenaikan rasio sebagai kenaikan kredit sebesar itu',
            'Rasionya yang dilaporkan',
            'Rasio bergantung juga pada PDB. Rasio yang naik 1,10 kali dengan PDB nominal naik 1,15 kali berarti kredit naik 26,50 persen',
          ],
          [
            'Menyimpulkan bahwa ledakan kredit pasti menjadi satu-satunya penyebab krisis 1997',
            'Kredit jatuh bersamaan dengan krisis',
            'Bank Indonesia menyebut banyak faktor pemicu, dan seri ini tidak menunjukkan sebab akibat',
          ],
        ],
      ),

      references(
        {
          label: 'The Prize in Economics 1974, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1974/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1974',
          note: 'Teori siklus bisnis, salah alokasi modal, dan peringatan sebelum 1929',
        },
        {
          label: 'Friedrich August von Hayek, Facts',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1974/hayek/facts/',
          source: 'NobelPrize.org',
          note: 'Riwayat singkat dari Wina sampai Freiburg',
        },
        {
          label: 'Friedrich von Hayek, Biographical',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1974/hayek/biographical/',
          source: 'NobelPrize.org',
          note: 'Pendidikan, jabatan, dan daftar buku',
        },
        {
          label: 'The Pretence of Knowledge',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1974/hayek/lecture/',
          source: 'Friedrich von Hayek, kuliah Nobel 11 Desember 1974, NobelPrize.org',
          note: 'Sikap saintistis, kerumitan terorganisasi, dan prediksi pola',
        },
        {
          label: 'Mechanism Design Theory',
          href: 'https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2007-1.pdf',
          source: 'Royal Swedish Academy of Sciences, penjelasan ilmiah Nobel Ekonomi 2007',
          note: 'Lelang ganda dan argumen Hayek tahun 1945',
        },
        {
          label: 'Konsep, Dinamika dan Respon Kebijakan Nilai Tukar di Indonesia',
          href: 'https://www.bi.go.id/id/edukasi/Documents/BSK-24-Nilai-Tukar-Ferry.pdf',
          source: 'Bank Indonesia Institute, Seri Kebanksentralan No. 24, 2015',
          note: 'Faktor pemicu krisis Asia dan kebijakan makroprudensial',
        },
        {
          label: 'Domestic credit to private sector by banks (% of GDP)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/FD.AST.PRVT.GD.ZS?format=json&per_page=500&date=1960:2025',
          source: 'World Bank, API v2',
          note: 'Kredit bank kepada sektor swasta Indonesia sejak 1980',
        },
      ),
    ],
  ),

  written(
    'harga-sebagai-informasi',
    'Harga sebagai Pembawa Informasi',
    12,
    'Jawaban Hayek atas perdebatan perhitungan sosialis dalam kuliah Nobelnya, teori rancangan mekanisme Hurwicz tentang pesan, pusat pesan, dan insentif menurut penjelasan Nobel 2007, batas pasar pada barang publik, harga yang ditetapkan pemerintah dalam kuliah Nobel Friedman, serta keputusan harga BBM bersubsidi Indonesia pada 2013, 2014, dan 2015 menurut Bank Indonesia.',
    [
      p(
        'Pada 22 Juni 2013, harga bensin premium naik dari Rp4.500 menjadi Rp6.500 per liter dalam satu hari. Tidak ada tawar-menawar di SPBU dan tidak ada pedagang yang memasang harga sendiri. Angka itu ditetapkan lewat keputusan Menteri ESDM. Harga minyak dunia naik turun setiap saat, tetapi harga di SPBU baru berubah ketika pemerintah memutuskannya. Peristiwa sehari-hari ini menyentuh pertanyaan yang diperdebatkan para ekonom sejak 1930-an, yaitu informasi apa yang dibawa sebuah harga dan siapa yang sebaiknya menetapkannya.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Perdebatan perhitungan sosialis sudah diceritakan di sub-bab 3.3, dari Mill dan Engels sampai Kantorovich, dan sub-bab 4.2 menyinggung karya Arrow dan Hurwicz. Sub-bab ini melanjutkannya lewat kuliah Nobel Hayek 1974, riwayat hidupnya di NobelPrize.org, penjelasan populer dan ilmiah Nobel Ekonomi 2007, dan kuliah Nobel Friedman 1976. Keputusan harga BBM berasal dari buku Seri Kebanksentralan No. 23 Inflasi di Indonesia terbitan Bank Indonesia Institute tahun 2015.',
      ),

      terms(
        {
          term: 'rancangan mekanisme (mechanism design)',
          meaning:
            'Cabang teori ekonomi yang menanyakan aturan main seperti apa yang memberi hasil terbaik ketika setiap orang menyimpan informasi sendiri. Menurut penjelasan Nobel 2007, teori ini dimulai oleh Leonid Hurwicz pada 1960. Contohnya merancang aturan lelang supaya penawar mau menyebut nilai yang sebenarnya.',
        },
        {
          term: 'informasi pribadi (private information)',
          meaning:
            'Pengetahuan yang hanya dimiliki satu pihak, misalnya biaya produksinya sendiri atau seberapa ia menghargai sebuah barang. Contohnya pedagang beras yang tahu sendiri berapa stok di gudangnya.',
        },
        {
          term: 'keselarasan insentif (incentive compatibility)',
          meaning:
            'Syarat bahwa setiap peserta paling diuntungkan bila bertindak jujur sesuai informasi pribadinya. Menurut penjelasan Nobel 2007, Hurwicz memperkenalkannya pada 1972. Contohnya aturan yang membuat orang tidak untung berpura-pura kurang membutuhkan sebuah fasilitas umum.',
        },
        {
          term: 'barang publik (public good)',
          meaning:
            'Barang yang bisa dinikmati banyak orang sekaligus tanpa saling mengurangi, seperti udara bersih atau pertahanan negara, contoh yang disebut penjelasan Nobel 2007. Contohnya lampu jalan yang menerangi setiap orang yang lewat.',
        },
        {
          term: 'harga yang diatur pemerintah (administered prices)',
          meaning:
            'Menurut Bank Indonesia, kelompok harga yang dominan dipengaruhi kebijakan harga pemerintah, seperti harga BBM bersubsidi, tarif listrik, dan tarif angkutan. Sub-bab 4.2 Makroekonomi membahas bobotnya dalam inflasi. Contohnya harga bensin premium pada 2013.',
        },
      ),

      h2('1. Jawaban Hayek atas perdebatan perhitungan'),
      p(
        'Sub-bab 3.3 menutup dengan kesimpulan Hayek menurut siaran pers Nobel 1974, yaitu bahwa pengetahuan dan informasi hanya bisa dimanfaatkan sepenuhnya lewat desentralisasi yang luas dalam pasar dengan persaingan dan harga bebas. Menurut riwayat hidupnya di NobelPrize.org, Hayek menyunting buku Collectivist Economic Planning yang terbit di London pada 1935, dari masa ketika ia mulai mempelajari masalah perencanaan terpusat. Kuliah Nobelnya menjelaskan kenapa ia sampai pada kesimpulan itu.',
      ),
      p(
        'Menurut Hayek, harga dan upah yang terbentuk di pasar yang berfungsi baik memuat pengaruh dari informasi khusus yang dimiliki setiap peserta pasar. Pedagang tahu stok gudangnya, petani tahu sawahnya, dan pembeli tahu kebutuhannya.',
      ),
      code(
        'text',
        `
        "a sum of facts which in their totality cannot be known to the
        scientific observer, or to any other single brain."

        Terjemahan penulis:
        "sekumpulan fakta yang secara keseluruhan tidak bisa diketahui oleh
        pengamat ilmiah, atau oleh otak tunggal mana pun."
        `,
        { caption: 'Kuliah Nobel Hayek 1974. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Di situlah, menurut Hayek, sumber keunggulan tatanan pasar. Dalam pembagian sumber daya yang dihasilkan pasar, lebih banyak pengetahuan tentang fakta khusus yang ikut terpakai, pengetahuan yang hanya ada tersebar di antara orang yang tak terhitung jumlahnya, daripada yang bisa dimiliki satu orang mana pun. Perencana pusat menghadapi masalah yang sama dengan ekonom dalam sub-bab 6.2. Ia tidak bisa mengetahui semua fakta itu, betapapun pintarnya.',
      ),
      p(
        'Hasil ini berbeda dari Kantorovich di sub-bab 3.3, tetapi tidak sepenuhnya bertentangan. Kantorovich menunjukkan bahwa rencana yang dihitung dengan matematika tetap membutuhkan sistem harga, walaupun harganya dihitung. Hayek bertanya dari mana penghitungnya memperoleh fakta yang dibutuhkan untuk menghitung harga itu.',
      ),

      h2('2. Pesan, pusat pesan, dan insentif'),
      p(
        'Pertanyaan Hayek kemudian dirumuskan dengan matematika. Menurut penjelasan ilmiah Nobel Ekonomi 2007, teori rancangan mekanisme dimulai oleh Leonid Hurwicz pada 1960. Ia mendefinisikan mekanisme sebagai sistem komunikasi ketika para peserta mengirim pesan satu sama lain atau ke sebuah pusat pesan, dan aturan yang sudah ditetapkan menentukan hasil, misalnya pembagian barang dan jasa, untuk setiap kumpulan pesan yang diterima. Dalam kerangka ini pasar bisa dibandingkan dengan berbagai lembaga lain, dari tawar-menawar sampai keputusan manajemen.',
      ),
      p(
        'Menurut penjelasan yang sama, perhatian awalnya tertuju pada biaya informasi dan biaya hitung sebuah mekanisme, tanpa memperhitungkan insentif. Teori ini baru bisa dipakai luas sesudah Hurwicz pada 1972 memperkenalkan gagasan keselarasan insentif, yang memungkinkan analisis perekonomian ketika setiap orang mementingkan dirinya dan menyimpan informasi pribadi. Penjelasan populer Nobel 2007 memberi contohnya. Penjual polis asuransi bisa mengaku biayanya tinggi supaya harga naik, dan pemegang polis yang ikut menikmati proyek bersama bisa mengaku manfaatnya kecil supaya iurannya berkurang.',
      ),
      table(
        ['Mekanisme', 'Pesan yang dikirim', 'Siapa yang menentukan hasil'],
        [
          ['Pasar', 'Harga tawar dan harga minta', 'Pertemuan banyak pembeli dan penjual'],
          [
            'Perencanaan terpusat',
            'Laporan kebutuhan dan kemampuan produksi',
            'Kantor perencana sebagai pusat pesan',
          ],
          ['Lelang', 'Penawaran setiap peserta', 'Aturan lelang yang diumumkan lebih dulu'],
        ],
        'Tiga mekanisme dalam bahasa Hurwicz. Contoh ditulis penulis materi ini dari definisi dalam penjelasan Nobel 2007.',
      ),

      h2('3. Kapan pasar cukup dan kapan tidak'),
      p(
        'Penjelasan populer Nobel 2007 mengingatkan bahwa sebelum ada teori rancangan mekanisme, analisis pembagian sumber daya hampir seluruhnya adalah teori pasar. Bisa dibuktikan bahwa pasar memberi hasil yang sepenuhnya efisien, tetapi hanya pada syarat yang sangat ketat dan tidak realistis, seperti persaingan sempurna, informasi yang tersedia bebas, barang pribadi, dan tidak adanya dampak lingkungan dari produksi dan konsumsi. Sub-bab 4.2 sudah menunjukkan bahwa bukti Arrow dan Debreu juga bergantung pada syarat-syarat seperti ini.',
      ),
      p(
        'Hasilnya tidak memihak satu kubu. Untuk lelang ganda dengan banyak pedagang, sub-bab 6.2 sudah menunjukkan bahwa teori ini mendukung Hayek. Untuk barang publik, penjelasan ilmiah Nobel 2007 mencatat dugaan Paul Samuelson tahun 1954 bahwa tidak ada mekanisme yang bisa menjamin jumlah barang publik yang sepenuhnya efisien, karena setiap orang terdorong memberi sinyal palsu dengan berpura-pura kurang tertarik daripada sebenarnya. Menurut penjelasan itu, teori rancangan mekanisme membantu membenarkan pembiayaan barang publik oleh pemerintah lewat pajak.',
      ),
      code(
        'text',
        `
        "These results support Friedrich Hayek's (1945) argument that markets
        efficiently aggregate relevant private information."

        Terjemahan penulis:
        "Hasil-hasil ini mendukung argumen Friedrich Hayek (1945) bahwa pasar
        mengumpulkan informasi pribadi yang relevan secara efisien."
        `,
        {
          caption:
            'Penjelasan ilmiah Nobel Ekonomi 2007, Mechanism Design Theory, tentang lelang ganda. Terjemahan ditulis penulis materi ini.',
        },
      ),

      h2('4. Harga yang ditetapkan pemerintah'),
      p(
        'Kuliah Nobel Friedman di sub-bab 6.1 menyinggung soal yang sama dari arah lain. Menurut Friedman, di dunia modern pemerintah sendiri menjual jasa di pasar, dari pos sampai banyak barang lain, dan sebagian harga lain diatur pemerintah.',
      ),
      code(
        'text',
        `
        "Other prices are regulated by government, and require government
        approval for change: from air fares to taxicab fares to charges for
        electricity."

        Terjemahan penulis:
        "Harga-harga lain diatur pemerintah dan memerlukan persetujuan pemerintah
        untuk berubah, dari tarif pesawat dan tarif taksi sampai tarif listrik."
        `,
        {
          caption:
            'Bagian 4 kuliah Nobel Friedman, Stage 3, tentang inflasi yang makin naik turun. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Dalam keadaan seperti itu, menurut Friedman, pemerintah tidak bisa menghindar dari ikut menetapkan harga. Ketika inflasi makin naik turun, tekanan sosial dan politik mendorong pemerintah menahan harga di bidang lain pula. Akibat umumnya, tulis Friedman, adalah berkurangnya kemampuan sistem harga untuk membimbing kegiatan ekonomi, harga relatif yang menyimpang, dan kemungkinan besar pengangguran tercatat yang lebih tinggi.',
      ),

      h2('Coba sendiri'),
      p(
        'Menurut Bank Indonesia, harga bensin premium naik dari Rp4.500 menjadi Rp6.500 per liter pada Juni 2013, lalu naik Rp2.000 lagi pada November 2014. Hitung persentase setiap kenaikan dan kenaikan totalnya. Apakah kenaikan total sama dengan jumlah kedua persentase?',
      ),
      code(
        'text',
        `
        Juni 2013       4.500 → 6.500   2.000 ÷ 4.500 = 44,44 persen
        November 2014   6.500 → 8.500   2.000 ÷ 6.500 = 30,77 persen
        Total           4.500 → 8.500   4.000 ÷ 4.500 = 88,89 persen

        Jumlah kedua persentase 75,21 persen, bukan kenaikan total
        `,
        { caption: 'Jawaban Coba sendiri, dari catatan kaki buku Seri Kebanksentralan No. 23.' },
      ),
      p(
        'Kenaikan kedua sama besar dalam rupiah, tetapi lebih kecil dalam persen karena dihitung dari harga yang sudah naik. Kenaikan beruntun dikalikan, bukan dijumlahkan. Faktor 6.500 dibagi 4.500 dikali faktor 8.500 dibagi 6.500 sama dengan 8.500 dibagi 4.500, yaitu 1,8889 kali.',
      ),

      h2('Rangkuman'),
      ul(
        'Menurut kuliah Nobel Hayek, harga pasar memuat fakta yang tersebar di antara banyak orang dan tidak bisa diketahui satu otak mana pun, termasuk perencana pusat.',
        'Menurut penjelasan Nobel 2007, Hurwicz pada 1960 mendefinisikan mekanisme sebagai sistem pesan dengan aturan yang menentukan hasil, lalu pada 1972 menambahkan keselarasan insentif.',
        'Pasar sepenuhnya efisien hanya pada syarat yang sangat ketat. Lelang ganda mendukung Hayek, sedangkan barang publik membenarkan pembiayaan oleh pemerintah lewat pajak.',
        'Friedman mencatat bahwa harga yang diatur pemerintah dan inflasi yang naik turun mengurangi kemampuan sistem harga membimbing kegiatan ekonomi.',
        'Harga premium naik 44,44 persen pada 2013 dan 30,77 persen pada 2014, totalnya 88,89 persen.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Buku Seri Kebanksentralan No. 23 mencatat tiga cara berbeda pemerintah Indonesia menetapkan harga BBM dalam waktu kurang dari dua tahun, dan masing-masing meninggalkan jejak pada inflasi.',
      ),
      table(
        ['Waktu', 'Keputusan', 'Jejak menurut Bank Indonesia'],
        [
          [
            '22 Juni 2013',
            'Premium dari Rp4.500 menjadi Rp6.500 per liter, solar dari Rp4.500 menjadi Rp5.500, lewat Keputusan Menteri ESDM',
            'Inflasi harga yang diatur pemerintah melonjak Juli sampai September 2013, inflasi IHK tertinggi 8,50 persen year on year pada Agustus 2013',
          ],
          [
            '18 November 2014',
            'Premium dan solar masing-masing naik Rp2.000 per liter dari harga Juni 2013',
            'Inflasi IHK memuncak 8,08 persen year on year pada Desember 2014',
          ],
          [
            'Januari 2015',
            'Subsidi premium dicabut, solar diberi subsidi tetap Rp1.000 per liter, harga ditetapkan setiap bulan',
            'Harga naik turun mengikuti minyak mentah dunia dan rupiah, sehingga inflasi harga yang diatur pemerintah berfluktuasi',
          ],
        ],
        'Ringkasan dari bagian tentang inflasi sesudah krisis dan catatan kaki 13 dan 14 buku Seri Kebanksentralan No. 23 Bank Indonesia.',
      ),
      p(
        'Dua keputusan pertama memperlihatkan apa yang dikhawatirkan Friedman. Selama harga ditahan, harga di SPBU tidak ikut bergerak bersama harga minyak dunia, sehingga perubahannya datang sekaligus sebagai lompatan yang menaikkan inflasi. Bank Indonesia mencatat pola serupa pada 2005 dan 2008, ketika harga BBM bersubsidi dinaikkan di tengah melambungnya harga minyak dunia. Cara 2015 lebih dekat ke gagasan Hayek, karena harga mulai membawa informasi tentang minyak mentah dunia dan nilai tukar. Namun Bank Indonesia mencatat bahwa pemerintah kemudian mengubah evaluasi harga menjadi enam bulan sekali untuk mengurangi fluktuasi yang cenderung menimbulkan ketidakpastian dalam perekonomian.',
      ),
      p(
        'Jadi kasus ini tidak memberi pemenang. Harga yang sering berubah membawa lebih banyak informasi tetapi juga lebih banyak ketidakpastian, dan harga yang jarang berubah lebih pasti tetapi menumpuk penyesuaian. Sumber yang dipakai di sini tidak mengukur cara mana yang lebih baik bagi kesejahteraan. Yang bisa dipelajari adalah bahwa pilihan aturan penetapan harga sendiri adalah soal rancangan mekanisme.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Perdebatan tentang harga sering dibawakan seolah-olah hanya ada dua pilihan.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Teori ekonomi sudah membuktikan pasar selalu efisien"',
            'Banyak ekonom membela pasar',
            'Menurut penjelasan Nobel 2007, pasar sepenuhnya efisien hanya pada syarat yang sangat ketat dan tidak realistis',
          ],
          [
            '"Kalau perencana punya komputer cukup besar, masalah Hayek selesai"',
            'Kemampuan hitung terus bertambah',
            'Masalah Hayek bukan kecepatan hitung, tetapi fakta yang tersebar di banyak orang. Hurwicz menambahkan bahwa orang punya insentif untuk tidak melaporkannya dengan jujur',
          ],
          [
            '"Rancangan mekanisme selalu membela pemerintah atau selalu membela pasar"',
            'Hasilnya dikutip kedua kubu',
            'Penjelasan Nobel 2007 menyebut hasil lelang ganda mendukung Hayek, dan hasil tentang barang publik membenarkan pembiayaan lewat pajak',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat menghitung perubahan harga biasanya terjadi pada dasar perhitungannya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjumlahkan persentase kenaikan beruntun',
            'Kedua kenaikan sama-sama Rp2.000',
            'Kenaikan kedua dihitung dari harga yang sudah naik. Totalnya 88,89 persen, bukan 75,21 persen',
          ],
          [
            'Menganggap kenaikan solar sama dengan premium pada 2013',
            'Keduanya diputuskan pada hari yang sama',
            'Premium naik Rp2.000 atau 44,44 persen, solar naik Rp1.000 atau 22,22 persen',
          ],
          [
            'Menyebut inflasi Agustus 2013 seluruhnya akibat BBM',
            'Puncaknya datang dua bulan sesudah kenaikan',
            'Bank Indonesia menyebut lonjakan inflasi harga yang diatur pemerintah, tetapi inflasi IHK juga memuat komponen inti dan bergejolak',
          ],
        ],
      ),

      references(
        {
          label: 'The Pretence of Knowledge',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1974/hayek/lecture/',
          source: 'Friedrich von Hayek, kuliah Nobel 11 Desember 1974, NobelPrize.org',
          note: 'Pengetahuan yang tersebar dan keunggulan tatanan pasar',
        },
        {
          label: 'Friedrich von Hayek, Biographical',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1974/hayek/biographical/',
          source: 'NobelPrize.org',
          note: 'Collectivist Economic Planning 1935',
        },
        {
          label: 'Mechanism Design Theory',
          href: 'https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2007-1.pdf',
          source: 'Royal Swedish Academy of Sciences, penjelasan ilmiah Nobel Ekonomi 2007',
          note: 'Hurwicz 1960 dan 1972, lelang ganda, dan barang publik',
        },
        {
          label: 'The Prize in Economic Sciences 2007, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2007/popular-information/',
          source: 'NobelPrize.org, penjelasan populer Hadiah Ekonomi 2007',
          note: 'Syarat ketat efisiensi pasar dan contoh insentif',
        },
        {
          label: 'Inflation and Unemployment',
          href: 'https://www.nobelprize.org/uploads/2018/06/friedman-lecture-1.pdf',
          source: 'Milton Friedman, kuliah Nobel 13 Desember 1976, NobelPrize.org',
          note: 'Harga yang diatur pemerintah dan kemampuan sistem harga',
        },
        {
          label: 'Inflasi di Indonesia',
          href: 'https://www.bi.go.id/id/edukasi/Documents/BSK-23-Inflasi-di-Indonesia.pdf',
          source: 'Bank Indonesia Institute, Seri Kebanksentralan No. 23, 2015',
          note: 'Harga yang diatur pemerintah dan keputusan harga BBM 2013 sampai 2015',
        },
      ),
    ],
  ),
];
