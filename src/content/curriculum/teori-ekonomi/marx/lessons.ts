import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Teori dan Aliran Pemikiran Ekonomi — Chapter 3, three lessons.
 *
 * Marx and the critique of capitalism: the labour theory of value and surplus value, crises and the legacy, and
 * socialism in practice. The English translation of Capital is not on Project Gutenberg (eBook 37098 is a Greek
 * translation), and the German first edition at the Deutsches Textarchiv answers automated requests with a JavaScript
 * cookie challenge, which planning.md forbids circumventing. So Marx is read from A Contribution to the Critique of
 * Political Economy (1859, N. I. Stone's 1904 translation, eBook 46423) and the Communist Manifesto (Engels's 1888
 * English edition, eBook 61), and surplus value from Engels's Socialism, Utopian and Scientific (Aveling's translation,
 * eBook 39257), all on the PGLAF mirror (K19). Two of those files arrived truncated and were completed by resuming the
 * download, then matched by md5 against a second, independent download.
 *
 * Socialism in practice rests on Mill's 1848 chapter on property (Laughlin's abridgment), the Nobel press releases of
 * 1974 (Hayek) and 1975 (Kantorovich), the World Bank country pages for China and Viet Nam, and the World Bank API.
 * Indonesian links: Sakernas August 2026, Pasal 31 UUD 1945, Pasal 106 UU 27/2026, and the income tax brackets taught
 * in Makroekonomi Bab 8. plans/jalur-ekonomi/hitung/teori3.py recomputes every result and checks every quotation.
 */
export const lessons: LessonDraft[] = [
  written(
    'nilai-kerja-dan-nilai-lebih',
    'Teori Nilai Kerja dan Nilai Lebih',
    13,
    'Riwayat singkat Marx dari kata pengantarnya sendiri, barang dagangan dengan dua sisinya yaitu nilai pakai dan nilai tukar, waktu kerja sebagai ukuran nilai tukar, cara Marx menyamakan kerja terampil dengan kerja sederhana, nilai lebih seperti dijelaskan Engels, perbandingannya dengan Smith dan Ricardo, serta klaim Marx tentang kerja sederhana yang diuji dengan data pendidikan pekerja Indonesia.',
    [
      p(
        'Satu ton besi dan dua puluh yard sutra tidak punya kesamaan apa pun. Yang satu keras dan berat, yang lain halus dan ringan, dan keduanya dipakai untuk keperluan yang sama sekali berbeda. Namun di pasar keduanya bisa ditukar dengan perbandingan tertentu. Apa yang membuat dua barang yang begitu berbeda bisa disamakan? Smith menyebut kerja sebagai ukuran sebenarnya nilai tukar, dan Ricardo menghitung nilai gandum dari tenaga di tanah terburuk. Karl Marx membawa gagasan itu lebih jauh, dan sampai pada kesimpulan yang sangat berbeda dari keduanya.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Kutipan Marx berasal dari A Contribution to the Critique of Political Economy terbitan 1859, dalam terjemahan Inggris N. I. Stone tahun 1904, di mirror resmi Project Gutenberg. Das Kapital tidak dikutip langsung. Terjemahan Inggrisnya tidak tersedia di Project Gutenberg, dan teks Jermannya di Deutsches Textarchiv menolak pembacaan otomatis, jadi konsep nilai lebih dibaca lewat Socialism, Utopian and Scientific karya Friedrich Engels, rekan kerja Marx, dalam terjemahan Edward Aveling. Data pendidikan pekerja berasal dari Berita Resmi Statistik BPS tentang Sakernas Agustus 2026.',
      ),

      terms(
        {
          term: 'barang dagangan (commodity)',
          meaning:
            'Barang yang dibuat untuk ditukar. Marx membuka bukunya dengan menyebut bahwa kekayaan masyarakat kapitalis tampak sebagai tumpukan barang dagangan yang sangat besar. Contohnya sekarung gandum yang dijual di pasar.',
        },
        {
          term: 'nilai pakai dan nilai tukar (use-value and exchange value)',
          meaning:
            'Dua sisi setiap barang dagangan menurut Marx. Nilai pakai adalah kegunaannya, nilai tukar adalah perbandingan ketika barang itu ditukar dengan barang lain. Contohnya gandum yang berguna sebagai makanan dan bisa ditukar dengan sejumlah tertentu kertas atau kain.',
        },
        {
          term: 'waktu kerja (labor-time)',
          meaning:
            'Lamanya kerja, diukur dengan jam, hari, atau minggu. Menurut Marx, waktu kerja yang tertanam dalam barang adalah zat yang membuatnya punya nilai tukar sekaligus ukurannya. Contohnya enam jam kerja untuk membuat sejumlah besi.',
        },
        {
          term: 'kerja sederhana (simple labor)',
          meaning:
            'Kerja rata-rata tanpa keahlian khusus yang bisa dilakukan orang kebanyakan dalam sebuah masyarakat. Menurut Marx, kerja terampil dihitung sebagai kelipatan kerja sederhana. Contohnya satu hari kerja terampil yang dalam contoh Marx setara tiga hari kerja sederhana.',
        },
        {
          term: 'tenaga kerja (labor-power)',
          meaning:
            'Kemampuan seseorang untuk bekerja, yang dijual pekerja kepada pemilik modal. Menurut Engels, pemilik modal membeli tenaga kerja itu sebagai barang dagangan. Contohnya buruh pabrik yang menjual kemampuannya bekerja delapan jam sehari.',
        },
        {
          term: 'nilai lebih (surplus-value)',
          meaning:
            'Menurut Engels, nilai yang diambil pemilik modal dari tenaga kerja melebihi yang ia bayar untuknya. Engels menyebutnya rahasia produksi kapitalis yang diungkap Marx. Contohnya nilai yang dihasilkan pekerja dalam jam-jam yang tidak dibayar dalam ilustrasi Coba sendiri.',
        },
      ),

      h2('1. Marx dan dua bukunya'),
      p(
        'Dalam kata pengantarnya untuk buku 1859 itu, Marx menulis bahwa bidang studinya sebenarnya ilmu hukum, yang ia tekuni sebagai pelengkap filsafat dan sejarah. Pada 1842 dan 1843, sebagai redaktur surat kabar Rheinische Zeitung, ia merasa canggung ketika harus ikut membahas apa yang disebut kepentingan material. Perdebatan tentang pencurian kayu di hutan, keadaan petani Mosel, dan perdagangan bebas melawan proteksi memberinya dorongan pertama untuk mempelajari ekonomi.',
      ),
      p(
        'Ia lalu belajar ekonomi politik di Paris, pindah ke Brussel karena diusir, dan baru bisa melanjutkan studinya di London pada 1850, dengan bahan sejarah ekonomi politik yang sangat banyak di British Museum. Menurut kata pengantar penerjemahnya, buku 1859 itu dimaksudkan sebagai bagian pertama sebuah risalah lengkap. Delapan tahun kemudian Marx menerbitkan jilid pertama Capital, yang merangkum isi buku 1859 itu dan memperluasnya ke seluruh bidang ekonomi politik.',
      ),

      h2('2. Barang dagangan punya dua sisi'),
      p(
        'Marx membuka Bab I dengan kalimat bahwa kekayaan masyarakat di bawah sistem kapitalis tampak sebagai tumpukan barang dagangan yang sangat besar, dan setiap barang dagangan punya dua sisi, yaitu nilai pakai dan nilai tukar. Pembedaan ini sudah dikenal dari Smith di sub-bab 2.1. Marx memakainya dengan cara baru.',
      ),
      code(
        'text',
        `
        "One can not tell by the taste of wheat whether it has been raised by a
        Russian serf, a French peasant, or an English capitalist."

        Terjemahan penulis:
        "Orang tidak bisa mengetahui dari rasa gandum apakah gandum itu ditanam
        oleh budak tani Rusia, petani Prancis, atau kapitalis Inggris."
        `,
        {
          caption:
            'Bab I A Contribution to the Critique of Political Economy, terjemahan Stone. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Maksud Marx, nilai pakai tidak membawa tanda hubungan sosial yang menghasilkannya. Nilai tukar berbeda. Pada pandangan pertama nilai tukar hanya perbandingan, misalnya sebuah buku puisi bernilai sama dengan delapan ons tembakau hirup. Namun bila satu ons emas, satu ton besi, satu quarter gandum, dan dua puluh yard sutra bernilai tukar sama, menurut Marx keempatnya pasti mewakili jumlah yang sama dari sesuatu yang sama. Sesuatu itu adalah kerja.',
      ),

      h2('3. Waktu kerja sebagai ukuran'),
      code(
        'text',
        `
        "Just as motion is measured by time, so is labor measured by labor-time."

        "As exchange values, all commodities are but definite measures of
        congealed labor-time."

        Terjemahan penulis:
        "Sebagaimana gerak diukur dengan waktu, demikian pula kerja diukur dengan
        waktu kerja."

        "Sebagai nilai tukar, semua barang dagangan tidak lain adalah ukuran
        tertentu dari waktu kerja yang membeku."
        `,
        {
          caption:
            'Bab I A Contribution to the Critique of Political Economy, terjemahan Stone. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Marx, waktu kerja yang tertanam dalam nilai pakai barang dagangan adalah zat yang menjadikannya nilai tukar, sekaligus ukuran nilai itu. Barang-barang yang mengandung waktu kerja yang sama adalah setara. Waktu kerja punya ukuran alaminya sendiri, yaitu jam, hari, dan minggu.',
      ),

      h2('4. Kerja rata-rata dan waktu yang diperlukan'),
      p(
        'Kerja orang berbeda-beda. Marx menjawabnya dengan dua langkah. Pertama, semua jenis kerja harus dikembalikan ke kerja sederhana yang seragam, yaitu kerja rata-rata yang bisa dilakukan orang kebanyakan dalam masyarakat tertentu. Menurut Marx, pengembalian ini tampak seperti abstraksi, tetapi abstraksi yang terjadi setiap hari dalam proses produksi sosial. Kerja terampil dihitung sebagai kerja sederhana dengan intensitas lebih tinggi, sehingga misalnya satu hari kerja terampil bisa setara tiga hari kerja sederhana.',
      ),
      p(
        'Kedua, yang dihitung adalah waktu kerja yang diperlukan, yaitu waktu yang dibutuhkan untuk membuat barang yang sama dalam keadaan produksi umum yang sama. Satu ton besi mengandung kerja yang sama, siapa pun pembuatnya. Pekerja yang lamban tidak membuat besinya lebih bernilai. Marx juga memberi contoh bahwa bila A bekerja enam jam membuat besi dan enam jam membuat linen, dan B melakukan hal yang sama, jumlah waktu kerjanya sama dengan bila A membuat besi dua belas jam dan B membuat linen dua belas jam.',
      ),

      h2('5. Nilai lebih menurut Engels'),
      p(
        'Bila barang ditukar menurut waktu kerja yang dikandungnya, dari mana datangnya laba? Engels, yang bekerja bersama Marx sejak 1845 menurut kata pengantar Marx sendiri, menjelaskan jawabannya.',
      ),
      code(
        'text',
        `
        "It was shown that the appropriation of unpaid labor is the basis of
        the capitalist mode of production and of the exploitation of the worker
        that occurs under it; that even if the capitalist buys the labor-power of
        his laborer at its full value as a commodity on the market, he yet
        extracts more value from it than he paid for; and that in the ultimate
        analysis this surplus-value forms those sums of value from which are
        heaped up the constantly increasing masses of capital in the hands of the
        possessing classes."

        Terjemahan penulis:
        "Telah ditunjukkan bahwa pengambilan kerja yang tidak dibayar adalah dasar
        cara produksi kapitalis dan dasar pengisapan pekerja yang terjadi di
        dalamnya, bahwa sekalipun kapitalis membeli tenaga kerja buruhnya dengan
        nilai penuhnya sebagai barang dagangan di pasar, ia tetap mengambil nilai
        yang lebih besar daripada yang ia bayar, dan bahwa pada akhirnya nilai
        lebih inilah yang membentuk jumlah nilai yang ditumpuk menjadi modal yang
        terus membesar di tangan kelas pemilik."
        `,
        {
          caption:
            'Socialism, Utopian and Scientific karya Engels, terjemahan Aveling, bagian II. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Perhatikan bagian tengahnya. Menurut Engels, nilai lebih tidak memerlukan kecurangan. Pemilik modal boleh membayar tenaga kerja dengan nilai penuhnya, dan tetap mendapat lebih banyak daripada yang ia bayar, karena yang ia beli adalah kemampuan bekerja, sedangkan yang ia jual adalah hasil seluruh kerja itu. Engels menyebut pandangan materialis tentang sejarah dan pengungkapan rahasia produksi kapitalis lewat nilai lebih sebagai dua penemuan besar yang menurutnya berutang pada Marx.',
      ),

      h2('6. Dari Smith dan Ricardo ke Marx'),
      table(
        ['Pemikir', 'Peran kerja dalam nilai', 'Kesimpulan yang ditarik'],
        [
          [
            'Adam Smith, sub-bab 2.1',
            'Kerja adalah ukuran sebenarnya nilai tukar semua barang',
            'Pembagian kerja memperbesar kekayaan bangsa',
          ],
          [
            'David Ricardo, sub-bab 2.2',
            'Nilai gandum ditentukan tenaga di tanah yang tidak membayar sewa',
            'Sewa adalah akibat harga gandum, bukan penyebabnya',
          ],
          [
            'Karl Marx, sub-bab ini',
            'Nilai tukar adalah waktu kerja yang membeku, diukur dengan waktu kerja yang diperlukan',
            'Laba berasal dari kerja yang tidak dibayar, yaitu nilai lebih',
          ],
        ],
      ),
      p(
        'Ketiganya memakai kerja untuk menjelaskan nilai, tetapi menariknya ke arah yang berbeda. Bab 4 kategori ini membahas cara lain menjelaskan nilai, lewat utilitas marginal, yang tidak lagi berangkat dari kerja.',
      ),

      h2('Coba sendiri'),
      p(
        'Pertama, gunakan contoh Marx bahwa satu hari kerja terampil setara tiga hari kerja sederhana. Berapa hari kerja sederhana yang terkandung dalam barang hasil dua hari kerja terampil? Kedua, sebuah ilustrasi untuk nilai lebih. Seorang pekerja bekerja 8 jam sehari, sedangkan barang yang ia butuhkan untuk hidup sehari bisa dibuat dalam 5 jam kerja. Bila ia dibayar senilai kebutuhannya, berapa jam kerjanya yang tidak dibayar?',
      ),
      code(
        'text',
        `
        kerja terampil   2 hari × 3 = 6 hari kerja sederhana

        ilustrasi nilai lebih
        kerja sehari                     8 jam
        dibayar senilai kebutuhan hidup  5 jam
        tidak dibayar                    8 - 5 = 3 jam
        `,
        {
          caption:
            'Jawaban Coba sendiri. Angka 8 dan 5 jam adalah ilustrasi penulis materi ini, bukan angka Marx atau Engels.',
        },
      ),
      p(
        'Dalam ilustrasi ini pekerja dibayar dengan nilai penuh tenaga kerjanya, yaitu senilai 5 jam kerja, sesuai gambaran Engels. Namun ia bekerja 8 jam, dan nilai 3 jam sisanya menjadi milik pemilik modal. Itulah yang dimaksud Engels dengan kerja yang tidak dibayar.',
      ),

      h2('Rangkuman'),
      ul(
        'Marx menulis A Contribution to the Critique of Political Economy pada 1859, dan delapan tahun kemudian jilid pertama Capital.',
        'Setiap barang dagangan punya dua sisi, nilai pakai dan nilai tukar, dan menurut Marx nilai tukar adalah waktu kerja yang membeku.',
        'Kerja terampil dihitung sebagai kelipatan kerja sederhana, dan yang dihitung adalah waktu kerja yang diperlukan dalam keadaan produksi umum.',
        'Menurut Engels, nilai lebih adalah nilai yang diambil dari tenaga kerja melebihi yang dibayar untuknya, bahkan bila tenaga kerja dibayar penuh.',
        'Smith, Ricardo, dan Marx sama-sama memakai kerja untuk menjelaskan nilai, tetapi menarik kesimpulan yang berbeda.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Marx menulis bahwa kerja sederhana membentuk bagian terbesar dari semua kerja di masyarakat kapitalis, seperti terlihat dari semua statistik. BPS tidak mengukur kerja sederhana dalam arti Marx, tetapi mencatat pendidikan tertinggi para pekerja, yang bisa dipakai sebagai gambaran kasar.',
      ),
      table(
        ['Pendidikan tertinggi yang ditamatkan', 'Persen penduduk bekerja, Agustus 2026'],
        [
          ['SD ke bawah', '33,89'],
          ['Sekolah Menengah Pertama', '16,99'],
          ['Sekolah Menengah Atas', '21,87'],
          ['Sekolah Menengah Kejuruan', '13,89'],
          ['Diploma I, II, III', '2,27'],
          ['Diploma IV, S1, S2, S3', '11,10'],
        ],
        'Penduduk bekerja menurut pendidikan tertinggi yang ditamatkan, Berita Resmi Statistik BPS tentang Sakernas Agustus 2026.',
      ),
      p(
        'Pekerja berpendidikan SD ke bawah dan SMP berjumlah 50,88 persen, sedikit di atas separuh, sedangkan lulusan Diploma IV sampai S3 hanya 11,10 persen. Pendidikan memang bukan ukuran yang sama dengan kerja sederhana. Lulusan SD bisa saja punya keterampilan tinggi, dan lulusan sarjana bisa mengerjakan pekerjaan rutin. Tetapi data ini memberi cara memeriksa klaim Marx dengan angka, bukan dengan kesan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Teori nilai Marx sering diringkas terlalu pendek.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Menurut Marx, satu jam kerja siapa pun bernilai sama"',
            'Ia mengukur nilai dengan waktu kerja',
            'Marx menghitung kerja terampil sebagai kelipatan kerja sederhana, misalnya satu hari kerja terampil setara tiga hari kerja sederhana',
          ],
          [
            '"Nilai lebih berarti pemilik modal menipu atau tidak membayar upah"',
            'Kata tidak dibayar terdengar seperti upah yang ditahan',
            'Menurut Engels, nilai lebih tetap muncul sekalipun tenaga kerja dibayar dengan nilai penuhnya',
          ],
          [
            '"Marx yang pertama kali menyebut kerja sebagai sumber nilai"',
            'Teori nilai kerja paling sering dikaitkan dengan Marx',
            'Smith menyebut kerja ukuran nilai tukar dan Ricardo menghitung nilai dari tenaga, seperti di Bab 2',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca Marx biasanya terjadi pada sumber dan pada angka.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap pekerja yang lamban membuat barangnya lebih bernilai',
            'Ia memakai waktu kerja lebih banyak',
            'Yang dihitung Marx adalah waktu kerja yang diperlukan dalam keadaan produksi umum, bukan waktu tiap orang',
          ],
          [
            'Mengutip kalimat Engels seolah kalimat Das Kapital',
            'Isinya membahas nilai lebih',
            'Kutipan nilai lebih di sub-bab ini berasal dari Socialism, Utopian and Scientific karya Engels',
          ],
          [
            'Membaca sebagian besar dalam rilis BPS sebagai lebih dari separuh',
            'Dalam percakapan, sebagian besar berarti mayoritas',
            'BPS menyebut 33,89 persen pekerja berpendidikan SD ke bawah sebagai sebagian besar, maksudnya kelompok terbesar',
          ],
        ],
      ),

      references(
        {
          label: 'A Contribution to the Critique of Political Economy',
          href: 'https://gutenberg.pglaf.org/4/6/4/2/46423/46423-0.txt',
          source:
            'Karl Marx, terjemahan N. I. Stone 1904, Project Gutenberg eBook 46423, mirror PGLAF',
          note: 'Kata pengantar penerjemah, kata pengantar Marx, dan Bab I tentang barang dagangan',
        },
        {
          label: 'Socialism: Utopian and Scientific',
          href: 'https://gutenberg.pglaf.org/3/9/2/5/39257/39257-8.txt',
          source:
            'Frederick Engels, terjemahan Edward Aveling, Project Gutenberg eBook 39257, mirror PGLAF',
          note: 'Bagian II tentang nilai lebih',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik, Sakernas Agustus 2026',
          note: 'Penduduk bekerja menurut pendidikan tertinggi yang ditamatkan',
        },
      ),
    ],
  ),

  written(
    'krisis-dan-warisan-marx',
    'Krisis dan Warisan Marx',
    11,
    'Wabah produksi berlebih dalam Manifesto Komunis, krisis yang menurut Engels berulang kira-kira setiap sepuluh tahun sejak 1825, perbandingannya dengan pandangan Mill bahwa krisis hanya sementara, pandangan materialis tentang sejarah dalam kata pengantar Marx 1859, serta sepuluh tuntutan Manifesto yang sebagian kini menjadi bagian biasa perekonomian pasar, termasuk di Indonesia.',
    [
      p(
        'Pada 1877, Engels menghitung bahwa sejak 1825 dunia industri dan perdagangan sudah lima kali dilanda krisis besar, dan saat ia menulis sedang mengalami yang keenam. Gudang penuh barang yang tidak laku, sementara pekerja kekurangan bahan hidup. Makroekonomi Bab 10 membahas krisis 1998, 2008, dan 2020. Apakah krisis memang bagian tetap dari perekonomian pasar, atau kecelakaan yang bisa dicegah? Sub-bab 2.4 sudah menyajikan jawaban Mill. Sub-bab ini menyajikan jawaban Marx dan Engels.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Kutipan Manifesto Komunis berasal dari edisi Inggris 1888 yang disunting Engels, kutipan krisis dari Socialism, Utopian and Scientific karya Engels, dan pandangan tentang sejarah dari kata pengantar Marx dalam A Contribution to the Critique of Political Economy, semuanya di mirror resmi Project Gutenberg. Pasal undang-undang berasal dari UUD 1945 naskah satu naskah dan Undang-Undang Nomor 27 Tahun 2026, dan tarif pajak penghasilan dari Makroekonomi Bab 8.',
      ),

      terms(
        {
          term: 'krisis produksi berlebih (crisis of over-production)',
          meaning:
            'Menurut Manifesto, krisis ketika masyarakat tiba-tiba tampak kekurangan karena terlalu banyak barang, terlalu banyak industri, dan terlalu banyak perdagangan. Contohnya gudang penuh barang tidak laku sementara pekerja kekurangan makanan.',
        },
        {
          term: 'anarki produksi (anarchy of production)',
          meaning:
            'Istilah Engels untuk produksi masyarakat yang tidak mengikuti rencana bersama, karena setiap produsen memutuskan sendiri. Contohnya ribuan pabrik yang masing-masing menambah produksi tanpa tahu berapa yang akan dibeli.',
        },
        {
          term: 'kekuatan produksi dan hubungan produksi (forces and relations of production)',
          meaning:
            'Menurut Marx, kekuatan produksi adalah kemampuan masyarakat menghasilkan barang, sedangkan hubungan produksi adalah hubungan antarmanusia dalam produksi, misalnya hubungan pemilik dan pekerja. Contohnya mesin pabrik sebagai kekuatan produksi dan hubungan majikan dan buruh sebagai hubungan produksi.',
        },
        {
          term: 'pandangan materialis tentang sejarah (materialistic interpretation of history)',
          meaning:
            'Menurut penerjemah Stone, rumusan klasiknya ada dalam kata pengantar Marx 1859. Intinya, cara produksi dalam kehidupan material menentukan watak umum kehidupan sosial, politik, dan pemikiran. Contohnya kalimat Marx bahwa keberadaan sosial manusialah yang menentukan kesadarannya.',
        },
        {
          term: 'pajak penghasilan progresif (progressive income tax)',
          meaning:
            'Pajak yang tarifnya naik seiring naiknya penghasilan. Tuntutan kedua dalam Manifesto. Contohnya tarif 5 sampai 35 persen untuk wajib pajak orang pribadi di Indonesia yang dibahas Makroekonomi Bab 8.',
        },
      ),

      h2('1. Wabah produksi berlebih'),
      code(
        'text',
        `
        "In these crises there breaks out an epidemic that, in all earlier
        epochs, would have seemed an absurdity—the epidemic of over-production."

        Terjemahan penulis:
        "Dalam krisis-krisis ini meletus sebuah wabah yang pada semua zaman
        sebelumnya akan tampak mustahil, yaitu wabah produksi berlebih."
        `,
        {
          caption:
            'Bagian I Manifesto Komunis, edisi Inggris 1888 yang disunting Engels. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Manifesto, dalam krisis masyarakat tiba-tiba seperti terlempar kembali ke keadaan barbar sesaat, seakan kelaparan atau perang besar memutus pasokan bahan hidup. Penyebabnya justru terlalu banyak peradaban, terlalu banyak bahan hidup, terlalu banyak industri, dan terlalu banyak perdagangan. Dalam setiap krisis, sebagian besar barang yang sudah dihasilkan, bahkan sebagian kekuatan produksi yang sudah dibangun, dihancurkan secara berkala.',
      ),
      p(
        'Manifesto juga menulis bagaimana kaum borjuis mengatasi krisis, yaitu dengan memaksa penghancuran banyak kekuatan produksi, dan dengan merebut pasar baru serta memeras pasar lama lebih habis. Menurut Manifesto, cara itu hanya menyiapkan krisis yang lebih luas dan lebih merusak, sambil mengurangi sarana untuk mencegahnya.',
      ),

      h2('2. Krisis berulang menurut Engels'),
      code(
        'text',
        `
        "Commerce is at a stand-still, the markets are glutted, products
        accumulate, as multitudinous as they are unsaleable, hard cash
        disappears, credit vanishes, factories are closed, the mass of the
        workers are in want of the means of subsistence, because they have
        produced too much of the means of subsistence"

        Terjemahan penulis:
        "Perdagangan terhenti, pasar kebanjiran, barang menumpuk, sama banyaknya
        dengan sulitnya dijual, uang tunai lenyap, kredit menghilang, pabrik
        ditutup, sebagian besar pekerja kekurangan bahan hidup, karena mereka
        telah menghasilkan terlalu banyak bahan hidup"
        `,
        {
          caption:
            'Socialism, Utopian and Scientific karya Engels, terjemahan Aveling, bagian III. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Engels menggambarkan siklusnya dengan perbandingan kuda. Sesudah krisis, kemandekan berlangsung bertahun-tahun sampai tumpukan barang habis terjual dengan harga lebih rendah. Lalu produksi bergerak lagi, mula-mula berjalan, lalu berlari kecil, lalu berderap, lalu melaju kencang dalam pacuan industri, kredit, dan spekulasi, sampai akhirnya jatuh lagi ke parit krisis. Menurut Engels, sejak krisis umum pertama pada 1825, dunia industri dan perdagangan terguncang kira-kira sekali setiap sepuluh tahun.',
      ),
      p(
        'Bagi Engels, krisis bukan kecelakaan. Di dalam pabrik, produksi sudah teratur menurut rencana, tetapi di tingkat masyarakat produksi tetap berjalan tanpa rencana. Dalam krisis, menurutnya, uang sebagai alat peredaran justru menjadi penghalang peredaran. Engels juga mengutip angka dari Kongres Industri Jerman kedua di Berlin, 21 Februari 1878, bahwa kerugian industri besi Jerman saja dalam krisis 1873 sampai 1878 mencapai 22.750.000 pound sterling.',
      ),

      h2('3. Berhadapan dengan Mill'),
      p(
        'Sub-bab 2.4 dan sub-bab ini menggambarkan kejadian yang mirip, tetapi menjelaskannya secara berbeda.',
      ),
      table(
        ['Pertanyaan', 'Mill', 'Marx dan Engels'],
        [
          [
            'Apa yang terjadi saat krisis',
            'Semua barang berlebih di atas permintaan uang, karena orang enggan melepas uang',
            'Pasar kebanjiran, uang tunai lenyap, kredit menghilang',
          ],
          [
            'Apa penyebabnya',
            'Pembelian spekulatif yang berlebihan dan penyempitan kredit',
            'Pertentangan antara produksi yang sudah bersifat sosial dan pengambilan hasil oleh kapitalis',
          ],
          [
            'Apakah akan berulang',
            'Hanya gangguan sementara',
            'Berulang kira-kira setiap sepuluh tahun sejak 1825',
          ],
          [
            'Apa obatnya',
            'Memulihkan kepercayaan',
            'Mengganti anarki produksi dengan organisasi yang terencana',
          ],
        ],
      ),
      p(
        'Kedua pihak sepakat bahwa saat krisis uang dan kredit lenyap. Mereka berbeda tentang apakah krisis berasal dari dalam sistem itu sendiri. Makroekonomi Bab 10 menunjukkan bahwa dalam seri Bank Dunia 1990 sampai 2025, perekonomian dunia hanya menyusut pada 2009 dan 2020. Data itu tidak menunjukkan krisis dunia setiap sepuluh tahun dalam periode itu, tetapi juga tidak menunjukkan bahwa krisis sudah hilang.',
      ),

      h2('4. Pandangan materialis tentang sejarah'),
      p(
        'Menurut penerjemah Stone, kata pengantar Marx 1859 memuat rumusan klasik teorinya tentang sejarah. Marx menulis bahwa dalam produksi sosial, manusia memasuki hubungan produksi tertentu yang sesuai dengan tahap perkembangan kekuatan produksi materialnya. Seluruh hubungan produksi itu membentuk struktur ekonomi masyarakat, yaitu dasar nyata tempat berdirinya bangunan hukum dan politik.',
      ),
      code(
        'text',
        `
        "It is not the consciousness of men that determines their existence,
        but, on the contrary, their social existence determines their
        consciousness."

        Terjemahan penulis:
        "Bukan kesadaran manusia yang menentukan keberadaannya, tetapi
        sebaliknya, keberadaan sosialnya yang menentukan kesadarannya."
        `,
        {
          caption:
            'Kata pengantar Marx, A Contribution to the Critique of Political Economy, terjemahan Stone. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Pada tahap tertentu, menurut Marx, kekuatan produksi berbenturan dengan hubungan produksi yang ada, dan hubungan itu berubah dari bentuk perkembangan menjadi belenggu. Lalu datang masa revolusi sosial. Marx menyebut cara produksi Asia, kuno, feodal, dan borjuis modern sebagai zaman-zaman dalam perkembangan masyarakat. Ia juga menulis bahwa tidak ada tatanan sosial yang lenyap sebelum semua kekuatan produksi yang masih bisa tumbuh di dalamnya berkembang.',
      ),

      h2('5. Sepuluh tuntutan Manifesto'),
      p(
        'Di akhir bagian II, Manifesto mendaftar sepuluh tindakan yang menurutnya cukup umum berlaku di negara paling maju. Sebagian sangat radikal, misalnya menghapus kepemilikan tanah, menghapus hak waris, dan menyita harta para emigran dan pemberontak. Namun beberapa tuntutan lain kini menjadi bagian biasa dari perekonomian pasar, termasuk di Indonesia, seperti terlihat di tabel berikut.',
      ),
      table(
        ['Tuntutan Manifesto', 'Bentuknya di Indonesia hari ini'],
        [
          [
            '2. Pajak penghasilan yang berat, progresif, atau bertingkat',
            'Tarif pajak penghasilan orang pribadi 5 sampai 35 persen menurut lapisan penghasilan, di Makroekonomi Bab 8',
          ],
          [
            '10. Pendidikan gratis bagi semua anak di sekolah negeri',
            'Pasal 31 ayat (2) UUD 1945, setiap warga negara wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya',
          ],
          [
            '10. Penghapusan kerja anak di pabrik dalam bentuknya saat itu',
            'Pasal 106 Undang-Undang Nomor 27 Tahun 2026, pemberi kerja dilarang mempekerjakan anak',
          ],
        ],
      ),
      p(
        'Tabel ini tidak menyatakan bahwa aturan Indonesia lahir dari Manifesto. Aturan-aturan itu punya sejarahnya sendiri. Yang diperlihatkan adalah bahwa sebagian tuntutan yang pada 1848 dianggap radikal kini diterima sebagai bagian biasa dari negara yang tetap berekonomi pasar.',
      ),

      h2('Coba sendiri'),
      p(
        'Engels menulis pada 1877 bahwa sejak 1825 dunia sudah lima kali melewati siklus krisis, dan sedang mengalami yang keenam. Bila krisis keenam itu dihitung terjadi pada 1877, berapa rata-rata jarak antarkrisis?',
      ),
      code(
        'text',
        `
        rentang          1877 - 1825 = 52 tahun
        jarak antarkrisis dari yang pertama ke yang keenam = 5 jarak
        rata-rata        52 ÷ 5 = 10,4 tahun
        `,
        { caption: 'Jawaban Coba sendiri, dari angka Engels.' },
      ),
      p(
        'Enam krisis berarti lima jarak di antaranya, bukan enam. Hasil 10,4 tahun sesuai dengan kalimat Engels bahwa dunia terguncang kira-kira sekali setiap sepuluh tahun.',
      ),

      h2('Rangkuman'),
      ul(
        'Manifesto menyebut krisis sebagai wabah produksi berlebih, keadaan yang pada zaman sebelumnya akan tampak mustahil.',
        'Menurut Engels, sejak 1825 krisis berulang kira-kira setiap sepuluh tahun, dan pekerja kekurangan bahan hidup justru karena terlalu banyak menghasilkannya.',
        'Mill menganggap krisis gangguan sementara yang diobati dengan memulihkan kepercayaan, sedangkan Marx dan Engels melihatnya berasal dari dalam sistem.',
        'Menurut kata pengantar Marx 1859, keberadaan sosial manusia menentukan kesadarannya.',
        'Sebagian tuntutan Manifesto, seperti pajak progresif dan pendidikan gratis, kini menjadi bagian biasa perekonomian pasar.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Angka Engels tentang krisis 1873 sampai 1878 bisa dibaca bersama sub-bab 10.1 Makroekonomi. Menurut Engels, kerugian industri besi Jerman saja mencapai 22.750.000 pound sterling. Dalam krisis 1997 dan 1998, menurut Bank Dunia, PDB riil Indonesia menyusut 13,13 persen pada 1998, dan menurut LPS 16 bank dilikuidasi.',
      ),
      p(
        'Gambaran Engels tentang uang tunai yang lenyap dan kredit yang menghilang cocok dengan kedua krisis itu. Namun obat yang dipakai pada 1998, yaitu penjaminan pemerintah atas kewajiban bank, lebih dekat ke resep Mill, yaitu memulihkan kepercayaan, daripada ke resep Engels, yaitu menghapus produksi barang dagangan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Pandangan Marx tentang krisis sering diringkas menjadi ramalan yang tidak pernah ia tulis.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Marx meramalkan krisis tepat setiap sepuluh tahun"',
            'Engels menyebut angka sepuluh tahun',
            'Engels menulis kira-kira sekali setiap sepuluh tahun sejak 1825, sebagai pengamatan atas masa itu',
          ],
          [
            '"Semua tuntutan Manifesto tidak pernah dijalankan di negara pasar"',
            'Manifesto dikenal sebagai dokumen revolusioner',
            'Pajak penghasilan progresif, pendidikan dasar yang dibiayai negara, dan larangan kerja anak kini ada di Indonesia',
          ],
          [
            '"Marx menolak kemajuan produksi kapitalis"',
            'Ia mengkritik kapitalisme',
            'Manifesto justru menulis bahwa masyarakat borjuis menciptakan sarana produksi dan pertukaran yang sangat besar, dan kata pengantar 1859 menyebut tatanan sosial tidak lenyap sebelum kekuatan produksinya berkembang',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan saat membaca krisis dalam karya Marx dan Engels biasanya terjadi pada hitungan dan pada sumber.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membagi 52 tahun dengan 6 krisis',
            'Ada enam krisis',
            'Enam krisis punya lima jarak di antaranya, jadi rata-ratanya 52 dibagi 5, yaitu 10,4 tahun',
          ],
          [
            'Menganggap Manifesto yang dibaca hari ini adalah teks 1848 apa adanya',
            'Judulnya sama',
            'Teks yang dipakai di sini adalah edisi Inggris 1888 yang disunting Engels',
          ],
          [
            'Menyebut kerugian 22.750.000 pound sebagai kerugian seluruh Jerman',
            'Angkanya besar',
            'Menurut Engels, angka itu untuk industri besi Jerman saja dalam krisis 1873 sampai 1878',
          ],
        ],
      ),

      references(
        {
          label: 'The Communist Manifesto',
          href: 'https://gutenberg.pglaf.org/6/61/61-0.txt',
          source:
            'Karl Marx dan Friedrich Engels, edisi Inggris 1888, Project Gutenberg eBook 61, mirror PGLAF',
          note: 'Bagian I tentang krisis dan bagian II tentang sepuluh tuntutan',
        },
        {
          label: 'Socialism: Utopian and Scientific',
          href: 'https://gutenberg.pglaf.org/3/9/2/5/39257/39257-8.txt',
          source:
            'Frederick Engels, terjemahan Edward Aveling, Project Gutenberg eBook 39257, mirror PGLAF',
          note: 'Bagian III tentang krisis berulang',
        },
        {
          label: 'A Contribution to the Critique of Political Economy',
          href: 'https://gutenberg.pglaf.org/4/6/4/2/46423/46423-0.txt',
          source:
            'Karl Marx, terjemahan N. I. Stone 1904, Project Gutenberg eBook 46423, mirror PGLAF',
          note: 'Kata pengantar Marx tentang pandangan materialis tentang sejarah',
        },
        {
          label: 'UUD 1945 dan Amandemen',
          href: 'https://peraturan.bpk.go.id/Details/101646/uud-no--',
          source: 'JDIH BPK',
          note: 'Pasal 31 ayat (2) tentang pendidikan dasar',
        },
        {
          label: 'UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan',
          href: 'https://peraturan.bpk.go.id/Details/359755/uu-no-27-tahun-2026-pelindungan-ketenagakerjaan',
          source: 'JDIH BPK',
          note: 'Pasal 106 tentang larangan mempekerjakan anak',
        },
      ),
    ],
  ),

  written(
    'sosialisme-dalam-praktik',
    'Sosialisme dalam Praktik',
    12,
    'Cara Mill pada 1848 menimbang komunisme dan kesulitan yang menurutnya paling nyata, gambaran Engels tentang produksi terencana, perencanaan di Uni Soviet dan karya Kantorovich yang diberi Nobel 1975, masalah pengetahuan yang tersebar menurut Hayek dalam Nobel 1974, serta reformasi ekonomi di Tiongkok sejak 1978 dan Vietnam sejak 1986 yang dibaca dengan data Bank Dunia.',
    [
      p(
        'Setiap hari, pasar di sebuah negara menentukan harga jutaan barang, dari beras sampai baut mesin, tanpa ada satu kantor pun yang menghitungnya. Engels membayangkan dunia yang berbeda, ketika produksi seluruh masyarakat diatur menurut rencana bersama. Sepanjang abad ke-20, sebagian negara mencoba mewujudkannya. Apa yang dipelajari para ekonom dari percobaan itu?',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Pandangan Mill berasal dari bab tentang kepemilikan dalam Principles of Political Economy, edisi ringkas Laughlin 1885. Gambaran Engels berasal dari Socialism, Utopian and Scientific. Kantorovich dan Hayek dibaca lewat siaran pers Nobel Ekonomi 1975 dan 1974. Reformasi Tiongkok dan Vietnam berasal dari halaman ringkasan negara Bank Dunia, dan PDB per kapita dari API Bank Dunia yang diperbarui 11 November 2026.',
      ),

      terms(
        {
          term: 'ekonomi terencana (planned economy)',
          meaning:
            'Perekonomian yang produksinya diatur menurut rencana pusat, bukan oleh keputusan banyak pembeli dan penjual. Sub-bab 2.5 Pengantar Ekonomi menyebutnya ekonomi komando. Contohnya perencanaan di Uni Soviet, negara Kantorovich, yang menurut siaran pers Nobel 1975 ia tunjukkan bisa diperbaiki dengan pemrograman linear.',
        },
        {
          term: 'pemrograman linear (linear programming)',
          meaning:
            'Teknik matematika untuk mencari pembagian sumber daya terbaik ketika ada banyak batasan. Contohnya memilih berapa yang dibuat setiap pabrik agar hasil total sebesar mungkin dengan bahan dan mesin yang terbatas.',
        },
        {
          term: 'harga bayangan (shadow price)',
          meaning:
            'Harga hitungan yang menunjukkan berharganya sebuah sumber daya ketika tidak ada pasar. Siaran pers Nobel 1975 menyebutnya sistem harga hitungan. Contohnya nilai satu jam mesin tambahan dalam rencana sebuah pabrik.',
        },
        {
          term: 'perhitungan sosialis (socialist calculation)',
          meaning:
            'Persoalan apakah perencana pusat bisa menghitung pembagian sumber daya yang efisien tanpa harga pasar. Siaran pers Nobel 1974 menyebut Hayek mengajukan gagasan baru tentang kesulitan dasarnya. Contohnya pertanyaan berapa kain yang harus dibuat bila tidak ada harga kain.',
        },
        {
          term: 'Đổi Mới',
          meaning:
            'Nama reformasi ekonomi Vietnam yang dimulai pada 1986, menurut halaman Bank Dunia. Dalam bahasa Vietnam artinya pembaruan. Contohnya awal empat dasawarsa pertumbuhan cepat yang membuat Vietnam digolongkan negara berpendapatan menengah atas pada Juli 2026.',
        },
      ),

      h2('1. Mill menimbang komunisme pada 1848'),
      p(
        'Jauh sebelum ada negara sosialis, Mill sudah menimbang keberatan terhadap komunisme dengan cermat. Keberatan yang biasa diajukan adalah bahwa setiap orang akan sibuk menghindari bagian kerjanya. Mill mengakui itu kesulitan nyata, tetapi mengingatkan bahwa kesulitan yang sama sudah ada dalam sistem tempat sembilan per sepuluh urusan masyarakat dijalankan. Di pertanian atau pabrik sosialis, setiap pekerja diawasi bukan oleh satu majikan, tetapi oleh seluruh komunitas.',
      ),
      code(
        'text',
        `
        "A more real difficulty is that of fairly apportioning the labor of the
        community among its members. There are many kinds of work, and by what
        standard are they to be measured one against another? Who is to judge
        how much cotton-spinning, or distributing goods from the stores, or
        brick-laying, or chimney-sweeping, is equivalent to so much plowing?"

        Terjemahan penulis:
        "Kesulitan yang lebih nyata adalah membagi kerja komunitas secara adil
        kepada para anggotanya. Ada banyak jenis kerja, dan dengan ukuran apa satu
        jenis kerja dibandingkan dengan yang lain? Siapa yang menentukan berapa
        banyak pemintalan kapas, atau pembagian barang dari gudang, atau
        pemasangan batu bata, atau pembersihan cerobong asap, yang setara dengan
        sekian banyak pembajakan sawah?"
        `,
        {
          caption:
            'Buku II, Bab I Principles of Political Economy, edisi ringkas Laughlin. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Pertanyaan Mill menarik bila dibandingkan dengan sub-bab 3.1. Marx menjawab dengan mengembalikan semua kerja ke kerja sederhana, misalnya satu hari kerja terampil setara tiga hari kerja sederhana. Mill bertanya siapa yang berhak menetapkan angka tiga itu bila tidak ada pasar. Mill sendiri tidak menolak komunisme. Ia menulis bahwa komunisme pada keadaan terbaiknya harus dibandingkan dengan sistem milik pribadi pada keadaan terbaiknya, dan bahwa manusia masih terlalu kurang tahu untuk memutuskan mana yang akan menjadi bentuk akhir masyarakat.',
      ),
      p(
        'Menurut Mill, keputusannya barangkali bergantung pada satu pertimbangan, yaitu sistem mana yang paling sejalan dengan kebebasan dan keleluasaan manusia. Dalam catatannya pada 1885, Laughlin menulis bahwa sosialisme yang menjadikan negara sebagai pelaksana produksi belum punya contoh nyata.',
      ),

      h2('2. Rencana menggantikan pasar menurut Engels'),
      code(
        'text',
        `
        "Anarchy in social production is replaced by systematic, definite
        organization."

        Terjemahan penulis:
        "Anarki dalam produksi sosial digantikan oleh organisasi yang sistematis
        dan tertentu."
        `,
        {
          caption:
            'Socialism, Utopian and Scientific karya Engels, terjemahan Aveling, bagian III. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Engels, begitu masyarakat mengambil alih alat produksi, produksi barang dagangan berakhir, dan negara perlahan tidak lagi dibutuhkan. Pemerintahan atas orang digantikan oleh pengurusan benda dan pengendalian proses produksi. Negara, tulis Engels, tidak dihapuskan, tetapi mati dengan sendirinya. Engels menggambarkan tujuannya, bukan cara menghitung berapa yang harus dibuat. Pertanyaan Mill tentang ukuran kerja masih terbuka.',
      ),

      h2('3. Perencanaan di Uni Soviet dan Kantorovich'),
      p(
        'Siaran pers Nobel Ekonomi 1975 memberi hadiah kepada Leonid Kantorovich dan Tjalling Koopmans atas sumbangan mereka pada teori pembagian sumber daya yang optimal. Menurut siaran pers itu, sejak awal penelitiannya Kantorovich memakai teknik pemrograman linear untuk menunjukkan bagaimana perencanaan ekonomi di negaranya bisa diperbaiki. Ia disebut wakil terkemuka mazhab matematika dalam penelitian ekonomi Soviet, dan tulisan pertamanya tentang pemakaian sumber daya yang efisien di sebuah perusahaan sudah terbit pada 1939.',
      ),
      p(
        'Temuan Kantorovich yang paling penting untuk pertanyaan Mill adalah hubungan antara pembagian sumber daya dan sistem harga. Menurut siaran pers itu, Kantorovich menunjukkan bahwa kemungkinan mendesentralisasi keputusan dalam ekonomi terencana bergantung pada adanya sistem harga yang rasional, termasuk suku bunga hitungan yang seragam sebagai dasar keputusan investasi. Jadi bahkan rencana yang dihitung dengan matematika tetap membutuhkan harga, walaupun harga itu dihitung, bukan terbentuk di pasar.',
      ),

      h2('4. Pengetahuan yang tersebar menurut Hayek'),
      p(
        'Siaran pers Nobel Ekonomi 1974 menyebut analisis Hayek tentang efisiensi berbagai sistem ekonomi sebagai salah satu sumbangannya yang paling penting. Sejak pertengahan 1930-an Hayek mempelajari masalah perencanaan terpusat, mengajukan gagasan baru tentang kesulitan dasar perhitungan sosialis, dan memeriksa kemungkinan sosialisme pasar yang terdesentralisasi.',
      ),
      code(
        'text',
        `
        "His conclusion is that only by far-reaching decentralization in a
        market system with competition and free price-fixing is it possible to
        make full use of knowledge and information."

        Terjemahan penulis:
        "Kesimpulannya adalah bahwa hanya dengan desentralisasi yang luas dalam
        sistem pasar dengan persaingan dan penetapan harga yang bebas, pengetahuan
        dan informasi bisa dimanfaatkan sepenuhnya."
        `,
        { caption: 'Siaran pers Nobel Ekonomi 1974. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Menurut siaran pers itu, ukuran yang dipakai Hayek adalah seberapa efisien sebuah sistem memanfaatkan semua pengetahuan dan informasi yang tersebar di antara orang dan perusahaan. Siaran pers yang sama mengingatkan bahwa bagi Hayek ini bukan sekadar pembelaan sistem liberal, seperti yang kadang tampak dari versi populer pemikirannya. Karya Hayek dibahas lebih lengkap di Bab 6 kategori ini.',
      ),

      h2('5. Reformasi ekonomi di Tiongkok dan Vietnam'),
      p(
        'Sub-bab 2.5 Pengantar Ekonomi sudah membahas Tiongkok. Menurut halaman Bank Dunia, sejak 1978, awal masa reformasi dan keterbukaan, pertumbuhan PDB Tiongkok rata-rata lebih dari 9 persen setahun dan hampir 800 juta orang keluar dari kemiskinan ekstrem. Vietnam menyusul dengan reformasi Đổi Mới pada 1986. Menurut Bank Dunia, pada Juli 2026 Vietnam digolongkan negara berpendapatan menengah atas, tonggak dari empat dasawarsa pertumbuhan cepat sejak Đổi Mới.',
      ),
      image(
        '/images/ekonomi/pdb-kapita-reformasi.png',
        'Diagram garis PDB per kapita riil dalam dolar AS konstan 2015, dengan sumbu mendatar tahun sejak reformasi. Garis biru Tiongkok mulai dari 386 dolar pada 1978 dan naik melengkung sampai 13.793 dolar pada 2025. Garis oranye Vietnam mulai dari 608 dolar pada 1986, sempat sedikit di atas garis Tiongkok pada belasan tahun pertama, lalu naik sampai 4.308 dolar pada 2025.',
        640,
        440,
        'Tahun nol adalah tahun reformasi, 1978 untuk Tiongkok dan 1986 untuk Vietnam. Data API Bank Dunia, digambar dengan matplotlib.',
      ),
      p(
        'Dalam dolar AS konstan 2015, PDB per kapita Tiongkok naik dari 386 dolar pada 1978 menjadi 13.793 dolar pada 2025, atau 35,72 kali dalam 47 tahun. PDB per kapita Vietnam naik dari 608 dolar pada 1986 menjadi 4.308 dolar pada 2025, atau 7,09 kali dalam 39 tahun. Halaman Bank Dunia untuk Vietnam menulis kenaikan dari di bawah 500 dolar menjadi 5.066 dolar dalam dolar berlaku, dan Kesalahan umum pemula di bawah menjelaskan kenapa angka itu berbeda.',
      ),
      p(
        'Bank Dunia menyebut masa reformasi dan keterbukaan Tiongkok, serta integrasi Vietnam ke arus perdagangan dan investasi dunia, sebagai bagian dari cerita pertumbuhan itu. Data ini tidak membuktikan bahwa satu kebijakan saja yang menyebabkannya, karena banyak hal lain ikut berubah. Namun data ini menunjukkan arah yang diambil kedua negara.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung pertumbuhan rata-rata PDB per kapita riil per tahun untuk Tiongkok dari 1978 sampai 2025, dengan kenaikan 35,72 kali dalam 47 tahun. Petunjuk, balik rumus pertumbuhan majemuk di sub-bab 2.1 Makroekonomi, yaitu cari laju tahunan yang bila dipangkatkan 47 tahun menghasilkan 35,72 kali.',
      ),
      code(
        'text',
        `
        Tiongkok  35,72 pangkat (1 ÷ 47) = 1,0790   rata-rata 7,90 persen setahun
        Vietnam   7,09 pangkat (1 ÷ 39)  = 1,0515   rata-rata 5,15 persen setahun
        `,
        { caption: 'Jawaban Coba sendiri, dari data API Bank Dunia dalam dolar AS konstan 2015.' },
      ),
      p(
        'Membagi 35,72 kali dengan 47 tahun akan salah, karena pertumbuhan bersifat majemuk. Pertumbuhan 7,90 persen setahun selama 47 tahun sudah cukup untuk melipatgandakan PDB per kapita sekitar 36 kali.',
      ),

      h2('Rangkuman'),
      ul(
        'Mill pada 1848 menimbang komunisme dengan hati-hati, dan menyebut kesulitan paling nyata adalah mengukur satu jenis kerja terhadap jenis lain.',
        'Engels membayangkan anarki produksi digantikan organisasi yang terencana, tetapi tidak menjelaskan cara menghitungnya.',
        'Menurut siaran pers Nobel 1975, Kantorovich menunjukkan bahwa keputusan dalam ekonomi terencana hanya bisa didesentralisasi bila ada sistem harga yang rasional.',
        'Menurut siaran pers Nobel 1974, Hayek menyimpulkan bahwa pengetahuan yang tersebar hanya bisa dimanfaatkan penuh lewat pasar dengan persaingan dan harga bebas.',
        'Tiongkok sejak 1978 dan Vietnam sejak 1986 menjalankan reformasi ekonomi, dan PDB per kapita riilnya naik 35,72 kali dan 7,09 kali sampai 2025.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Vietnam memberi contoh angka yang berbeda tergantung cara mengukurnya. Halaman Bank Dunia menulis bahwa PDB per kapita naik dari di bawah 500 dolar pada 1986 menjadi 5.066 dolar pada 2025 dalam dolar berlaku, dan bahwa angka kemiskinan ekstrem, yaitu hidup dengan kurang dari 4,20 dolar sehari, turun dari 14 persen pada 2010 menjadi di bawah 4 persen pada 2025.',
      ),
      p(
        'Halaman yang sama mencatat bahwa hampir semua rumah tangga di Vietnam sudah mendapat listrik sejak 2019, naik dari hanya 14 persen pada 1993. Angka seperti ini membantu menjawab pertanyaan Mill dengan cara yang tidak tersedia baginya pada 1848, yaitu dengan membandingkan hasil nyata sebuah negara sebelum dan sesudah mengubah sistem ekonominya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Perdebatan tentang sosialisme sering dibawakan dengan slogan, bukan dengan isi.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Ekonom pendukung pasar selalu menolak sosialisme tanpa menimbangnya"',
            'Perdebatannya sering keras',
            'Mill pada 1848 menimbang keberatan terhadap komunisme satu per satu dan menyatakan belum bisa memutuskan',
          ],
          [
            '"Perencanaan Soviet tidak memakai harga sama sekali"',
            'Ekonomi terencana tidak punya pasar bebas',
            'Menurut siaran pers Nobel 1975, Kantorovich menunjukkan perlunya sistem harga yang rasional dalam ekonomi terencana',
          ],
          [
            '"Hayek hanya membela kaum kaya"',
            'Ia dikenal sebagai pembela pasar',
            'Siaran pers Nobel 1974 menulis bahwa bagi Hayek ini bukan sekadar pembelaan sistem liberal. Ukurannya adalah pemanfaatan pengetahuan yang tersebar',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membandingkan negara biasanya terjadi pada cara mengukur.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan PDB per kapita dalam dolar berlaku antartahun',
            'Angkanya tersedia di halaman resmi',
            'Dolar berlaku ikut naik karena inflasi. Untuk Vietnam, dolar berlaku memberi kenaikan 11,61 kali, sedangkan dolar konstan 2015 memberi 7,09 kali',
          ],
          [
            'Membagi kenaikan total dengan jumlah tahun',
            'Cara itu cepat',
            'Pertumbuhan bersifat majemuk. Untuk Tiongkok hasilnya 7,90 persen setahun, bukan 35,72 dibagi 47',
          ],
          [
            'Menyimpulkan bahwa satu kebijakan saja penyebab pertumbuhan Tiongkok dan Vietnam',
            'Pertumbuhan datang sesudah reformasi',
            'Data hanya menunjukkan urutan waktu. Banyak hal lain ikut berubah, dan materi ini tidak menguji penyebabnya',
          ],
        ],
      ),

      references(
        {
          label: 'Principles Of Political Economy',
          href: 'https://gutenberg.pglaf.org/3/0/1/0/30107/30107-0.txt',
          source:
            'John Stuart Mill, edisi ringkas J. Laurence Laughlin 1885, Project Gutenberg eBook 30107',
          note: 'Buku II, Bab I tentang komunisme dan catatan Laughlin tentang sosialisme negara',
        },
        {
          label: 'Socialism: Utopian and Scientific',
          href: 'https://gutenberg.pglaf.org/3/9/2/5/39257/39257-8.txt',
          source:
            'Frederick Engels, terjemahan Edward Aveling, Project Gutenberg eBook 39257, mirror PGLAF',
          note: 'Bagian III tentang produksi terencana',
        },
        {
          label: 'The Prize in Economics 1975, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1975/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1975',
          note: 'Kantorovich dan perencanaan ekonomi Soviet',
        },
        {
          label: 'The Prize in Economics 1974, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1974/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1974',
          note: 'Hayek dan perhitungan sosialis',
        },
        {
          label: 'Viet Nam | World Bank Group',
          href: 'https://www.worldbank.org/en/country/vietnam/overview',
          source: 'World Bank',
          note: 'Đổi Mới 1986, PDB per kapita, dan kemiskinan ekstrem',
        },
        {
          label: 'GDP per capita (constant 2015 US$)',
          href: 'https://api.worldbank.org/v2/country/VNM;CHN/indicator/NY.GDP.PCAP.KD?format=json&per_page=500&date=1978:2025',
          source: 'World Bank, API v2',
          note: 'PDB per kapita riil Tiongkok dan Vietnam',
        },
      ),
    ],
  ),
];
