import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Mikroekonomi — Chapter 1, five lessons.
 *
 * Consumer choice: total and marginal utility, the best choice under a budget, the substitution and
 * income effects of a price change, the demand curve derived from those choices, and behavioural
 * economics. The illustration continues Pengantar 1.2: Dimas's weekly allowance of Rp90.000 for kopi
 * susu at Rp18.000 and bus tickets at Rp4.500, with invented utility tables kept in
 * plans/jalur-ekonomi/alat/grafik.py. Because both goods come in whole units, every best choice stated
 * here is found by plans/jalur-ekonomi/hitung/mikro1.py trying every affordable combination, not only
 * by the marginal-utility-per-rupiah rule.
 *
 * OpenStax is cited by section title only (planning.md, K18). Real cases come from Permendagri
 * 71/2016 and 21/2020 on drinking water tariffs, the BPS table of urban household spending for 2025,
 * the Ministry of Energy's release of 3 September 2022, the World Bank's 2019 tobacco note, and the
 * Nobel popular explanation for 2017.
 */
export const lessons: LessonDraft[] = [
  written(
    'utilitas-total-dan-marginal',
    'Utilitas Total dan Utilitas Marginal',
    11,
    'Kepuasan dari memakai barang sebagai dasar pilihan konsumen, beda utilitas total dan utilitas marginal, kenapa utilitas marginal menurun, teka-teki air dan berlian, dan aturan tarif air minum di Indonesia yang memisahkan kebutuhan pokok dari pemakaian tambahan.',
    [
      p(
        'Senin pagi, Dimas membeli kopi susu pertamanya sebelum kuliah, dan rasanya luar biasa. Gelas kedua saat makan siang masih enak. Gelas ketiga sore hari terasa biasa saja. Kalau ia membeli gelas keempat malam itu, ia mulai bosan, dan gelas kelima hampir tidak menambah apa-apa. Uangnya cukup untuk lima gelas, tetapi ia tidak pernah membeli sebanyak itu.',
      ),
      p(
        'Kategori Pengantar Ekonomi membahas permintaan sebagai kurva yang sudah jadi. Kategori Mikroekonomi mulai dari pertanyaan yang lebih dekat, yaitu bagaimana satu orang memutuskan apa yang dibeli. Bab pertamanya berangkat dari rasa puas yang dialami Dimas, yang dalam ilmu ekonomi disebut utilitas.',
      ),
      callout(
        'info',
        'Kelanjutan dari Pengantar Ekonomi',
        'Bab ini melanjutkan uang jajan Dimas dari Pengantar sub-bab 1.2, yaitu Rp90.000 seminggu untuk kopi susu Rp18.000 dan tiket bus Rp4.500. Angka utilitas di bab ini rekaan dan disebut ilustrasi. Aturan tarif air minum, data belanja rumah tangga BPS, dan harga BBM berasal dari peraturan dan rilis resmi.',
      ),

      terms(
        {
          term: 'utilitas (utility)',
          meaning:
            'Kepuasan atau manfaat yang dirasakan seseorang dari memakai barang atau jasa, dibaca "yutiliti". Utilitas bersifat pribadi, tetapi tetap nyata dan memengaruhi apa yang dibeli. Contohnya kepuasan Dimas dari kopi susu pagi yang membuatnya bersemangat kuliah.',
        },
        {
          term: 'util',
          meaning:
            'Satuan rekaan untuk menghitung utilitas. Angka util hanya bermakna saat dibandingkan untuk orang yang sama, misalnya gelas pertama lebih memuaskan daripada gelas kedua. Contohnya gelas pertama Dimas bernilai 180 util, yang tidak sama dengan Rp180 atau angka apa pun milik orang lain.',
        },
        {
          term: 'utilitas total (total utility)',
          meaning:
            'Jumlah kepuasan dari seluruh unit yang dipakai. Contohnya tiga gelas kopi susu memberi Dimas utilitas total 378 util, yaitu 180 ditambah 126 ditambah 72.',
        },
        {
          term: 'utilitas marginal (marginal utility)',
          meaning:
            'Tambahan utilitas dari satu unit tambahan, yaitu selisih utilitas total sebelum dan sesudah unit itu. Kata marginal di sini berarti tambahan, seperti di Pengantar sub-bab 1.3. Contohnya gelas kedua menaikkan utilitas total dari 180 ke 306, jadi utilitas marginalnya 126 util.',
        },
        {
          term: 'hukum utilitas marginal yang menurun',
          meaning:
            'Pola bahwa semakin banyak satu barang dipakai dalam satu periode, semakin kecil tambahan kepuasan dari unit berikutnya. Nama Inggrisnya law of diminishing marginal utility. Contohnya utilitas marginal kopi susu Dimas turun dari 180 ke 126, 72, 36, lalu 18 util.',
        },
        {
          term: 'standar kebutuhan pokok air minum',
          meaning:
            'Menurut Permendagri Nomor 71 Tahun 2016, kebutuhan air sebanyak 10 meter kubik per kepala keluarga per bulan atau 60 liter per orang per hari. Batas ini dipakai untuk memisahkan tarif pemakaian pokok dari tarif pemakaian di atasnya.',
        },
      ),

      h2('1. Kepuasan yang bisa dibandingkan'),
      p(
        'Tidak ada alat yang bisa mengukur kepuasan Dimas, dan ekonom tidak memerlukannya. Yang diperlukan hanya perbandingan. Dimas tahu gelas pertama lebih memuaskan daripada gelas kedua, dan bahwa dua gelas lebih memuaskan daripada satu. Untuk menulis perbandingan itu dengan angka, bab ini memakai satuan rekaan bernama util.',
      ),
      p(
        'Angka util tidak punya arti di luar perbandingan. Kalau semua angka utilitas Dimas dikalikan dua, pilihan-pilihannya tidak berubah sama sekali, karena urutan mana yang lebih memuaskan tetap sama. Angka util juga tidak bisa dibandingkan antarorang. Pengantar sub-bab 5.1 memakai ukuran yang bisa diamati, yaitu kesediaan membayar dalam rupiah, dan kedua ukuran itu saling melengkapi.',
      ),

      h2('2. Utilitas total dan utilitas marginal'),
      p('Tabel berikut adalah utilitas kopi susu Dimas dalam seminggu.'),
      table(
        ['Gelas ke-', 'Utilitas total', 'Utilitas marginal'],
        [
          ['1', '180 util', '180 util'],
          ['2', '306 util', '126 util'],
          ['3', '378 util', '72 util'],
          ['4', '414 util', '36 util'],
          ['5', '432 util', '18 util'],
        ],
        'Utilitas kopi susu Dimas dalam seminggu. Angkanya ilustrasi.',
      ),
      p(
        'Utilitas marginal dihitung dari selisih utilitas total dua baris yang berurutan. Utilitas total dihitung dengan menjumlahkan semua utilitas marginal sampai gelas itu.',
      ),
      code(
        'text',
        `
        utilitas marginal gelas ke-3 = 378 - 306 = 72 util
        utilitas total 3 gelas       = 180 + 126 + 72 = 378 util
        `,
        { caption: 'Hubungan utilitas total dan utilitas marginal. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/utilitas-kopi.png',
        'Diagram dengan gelas ke-1 sampai ke-5 di sumbu datar dan utilitas dalam util di sumbu tegak. Batang biru adalah utilitas marginal yang menurun dari 180 ke 126, 72, 36, dan 18. Garis oranye dengan titik adalah utilitas total yang naik dari 180 ke 306, 378, 414, dan 432, semakin landai di gelas-gelas akhir.',
        640,
        440,
        'Utilitas total terus naik, tetapi tambahannya terus mengecil. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),

      h2('3. Kenapa utilitas marginal menurun'),
      p(
        'Gelas pertama memenuhi kebutuhan yang paling mendesak, yaitu kantuk di pagi hari. Gelas berikutnya memenuhi kebutuhan yang makin tidak mendesak, sekadar teman mengobrol atau kebiasaan. Pola yang sama berlaku untuk hampir semua barang. Tiket bus pertama minggu itu mengantar Dimas ke kampus, sedangkan tiket kedelapan mungkin hanya untuk jalan-jalan.',
      ),
      p(
        'Hukum ini berbicara tentang satu periode. Kopi susu Senin depan kembali memuaskan seperti gelas pertama, karena kebutuhannya muncul lagi. Itulah sebabnya tabel di atas selalu menyebut periodenya, yaitu dalam seminggu.',
      ),

      h2('4. Total naik, marginal turun'),
      p(
        'Dua hal ini sering tertukar. Selama utilitas marginal masih positif, setiap gelas tambahan tetap menaikkan utilitas total, hanya saja naiknya makin sedikit. Dari gelas keempat ke kelima, utilitas total masih naik 18 util, dari 414 ke 432. Utilitas total baru berhenti naik saat utilitas marginal mencapai nol, dan turun kalau utilitas marginal menjadi negatif, misalnya kalau Dimas terpaksa menghabiskan gelas yang membuatnya mual.',
      ),
      p(
        'Kenapa Dimas berhenti di gelas ketiga walaupun gelas keempat masih menambah kepuasan? Karena gelas keempat dibayar dengan uang yang bisa dipakai untuk hal lain. Pertanyaannya bukan apakah gelas keempat memuaskan, melainkan apakah ia lebih memuaskan daripada pilihan lain seharga Rp18.000. Sub-bab 1.2 menjawabnya.',
      ),

      h2('5. Teka-teki air dan berlian'),
      p(
        'Ada teka-teki lama dalam ilmu ekonomi. Air sangat dibutuhkan untuk hidup, tetapi harganya murah. Berlian tidak dibutuhkan untuk hidup, tetapi harganya sangat mahal. Kenapa barang yang lebih berguna justru lebih murah?',
      ),
      p(
        'Utilitas marginal menjawabnya. Harga ditentukan oleh nilai unit terakhir, bukan oleh nilai seluruh persediaan. Air tersedia sangat banyak, sehingga liter terakhir yang dipakai seseorang hanya untuk keperluan kecil dan utilitas marginalnya rendah. Berlian sangat sedikit, sehingga satu tambahan berlian masih bernilai tinggi bagi pembelinya. Utilitas total air jauh lebih besar daripada berlian, tetapi utilitas marginalnya jauh lebih kecil.',
      ),

      h2('6. Utilitas sebagai urutan, bukan ukuran'),
      p(
        'Kalau angka util tidak punya arti mutlak, kenapa boleh dipakai menghitung? Karena yang dipakai dari angka itu hanya urutannya. Coba kalikan seluruh tabel utilitas Dimas dengan dua. Kombinasi 3 gelas kopi dan 8 tiket berubah dari 685 menjadi 1.370 util, dan kombinasi 2 gelas kopi dan 12 tiket berubah dari 643 menjadi 1.286 util. Angkanya berubah, tetapi yang lebih besar tetap yang lebih besar, sehingga pilihan Dimas tidak berubah sedikit pun.',
      ),
      p(
        'Ekonom menyebut cara pandang ini utilitas ordinal, dari kata ordinal yang berarti urutan. Lawannya, utilitas kardinal, menganggap angka util bisa diukur seperti meter atau kilogram. Bab ini memakai angka seolah kardinal supaya mudah dihitung, tetapi setiap kesimpulannya hanya bergantung pada urutan. Itu juga alasan util tidak pernah dibandingkan antarorang. Urutan pilihan Dimas tidak memberi tahu apa pun tentang urutan pilihan Sari.',
      ),
      p(
        'Utilitas marginal juga bisa negatif. Gelas kopi keenam malam hari mungkin membuat Dimas tidak bisa tidur, sehingga utilitas totalnya turun. Orang yang menimbang pilihannya tidak akan membeli unit dengan utilitas marginal negatif, berapa pun murahnya, karena unit itu mengurangi kepuasan sekaligus mengurangi uang.',
      ),

      h2('Coba sendiri'),
      p(
        'Utilitas total tiket bus Dimas dalam seminggu untuk tiket ke-1 sampai ke-8 adalah 60, 114, 159, 199, 235, 265, 289, dan 307 util. Hitung utilitas marginal tiket ketiga dan keenam. Apakah utilitas marginal tiket bus juga menurun?',
      ),
      code(
        'text',
        `
        utilitas marginal tiket ke-3 = 159 - 114 = 45 util
        utilitas marginal tiket ke-6 = 265 - 235 = 30 util
        semua utilitas marginal      = 60, 54, 45, 40, 36, 30, 24, 18 util
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Utilitas marginal tiket ketiga 45 util dan tiket keenam 30 util. Seluruh deretnya menurun dari 60 ke 18 util, jadi tiket bus juga mengikuti hukum utilitas marginal yang menurun.',
      ),

      h2('Rangkuman'),
      ul(
        'Utilitas adalah kepuasan dari memakai barang, dan angkanya hanya bermakna untuk perbandingan pada orang yang sama.',
        'Utilitas total adalah jumlah kepuasan seluruh unit, utilitas marginal adalah tambahan kepuasan dari satu unit tambahan.',
        'Utilitas marginal cenderung menurun dalam satu periode, karena unit pertama memenuhi kebutuhan yang paling mendesak.',
        'Selama utilitas marginal positif, utilitas total tetap naik walaupun makin pelan.',
        'Harga mengikuti nilai unit terakhir, sehingga air yang melimpah murah dan berlian yang langka mahal.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Aturan tarif air minum di Indonesia memakai logika utilitas marginal secara terang-terangan. Permendagri Nomor 71 Tahun 2016 tentang perhitungan dan penetapan tarif air minum mendefinisikan standar kebutuhan pokok air minum sebagai kebutuhan air sebanyak 10 meter kubik per kepala keluarga per bulan atau 60 liter per orang per hari.',
      ),
      p(
        'Peraturan yang sama mengatur bahwa tarif untuk standar kebutuhan pokok disesuaikan dengan kemampuan membayar pelanggan yang berpenghasilan sama dengan upah minimum provinsi, serta tidak melampaui 4 persen dari pendapatan masyarakat pelanggan. Konsumsi untuk kebutuhan pokok dikelompokkan dalam satu blok, sedangkan pemakaian di atasnya dapat dibagi dalam beberapa blok.',
      ),
      p(
        'Permendagri Nomor 21 Tahun 2020 mengubah pengelompokan pelanggannya. Pelanggan rumah tangga yang memakai air untuk memenuhi standar kebutuhan pokok sehari-hari membayar tarif dasar, sedangkan rumah tangga yang memakai air di atas kebutuhan dasar dikenai tarif penuh. Dalam bahasa sub-bab ini, meter kubik pertama dipakai untuk kebutuhan yang paling mendesak dan bernilai tinggi, sehingga harganya dijaga terjangkau. Meter kubik berikutnya dipakai untuk keperluan yang makin tidak mendesak, misalnya mencuci kendaraan, sehingga dikenai tarif yang lebih tinggi.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Utilitas sering dicampur dengan harga dan dengan kepuasan total.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Barang yang paling berguna pasti paling mahal"',
            'Manfaat besar terasa layak dibayar mahal',
            'Harga mengikuti nilai unit terakhir. Air sangat berguna tetapi melimpah, sehingga liter terakhirnya bernilai kecil',
          ],
          [
            '"Utilitas marginal turun berarti kepuasan berkurang"',
            'Kata turun terdengar seperti makin tidak puas',
            'Utilitas total tetap naik selama utilitas marginal positif. Gelas kelima masih menambah 18 util',
          ],
          [
            '"Util bisa dipakai membandingkan kepuasan dua orang"',
            'Angka util terlihat seperti satuan biasa',
            'Util hanya untuk membandingkan pilihan orang yang sama. Kepuasan antarorang dibandingkan lewat kesediaan membayar, dengan segala batasnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung utilitas biasanya terjadi saat utilitas total dan marginal tertukar.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyebut utilitas total sebagai utilitas marginal',
            'Keduanya tertulis di baris yang sama',
            'Pada gelas ketiga utilitas totalnya 378 util, sedangkan utilitas marginalnya 72 util',
          ],
          [
            'Menghitung utilitas marginal dari nol',
            'Semua angka seolah dimulai dari nol',
            'Utilitas marginal dihitung dari baris sebelumnya, 378 dikurangi 306, bukan 378 dikurangi 0',
          ],
          [
            'Menganggap 180 util sama dengan Rp180',
            'Keduanya angka di samping barang',
            'Util bukan rupiah. Hubungan keduanya baru muncul saat utilitas dibagi harga, di sub-bab 1.2',
          ],
          [
            'Lupa menyebut periode',
            'Utilitas terasa sebagai sifat barang',
            'Utilitas marginal menurun dalam satu periode. Gelas pertama minggu depan kembali bernilai 180 util',
          ],
        ],
      ),

      references(
        {
          label: '6.1 Consumption Choices',
          href: 'https://openstax.org/books/principles-economics-3e/pages/6-1-consumption-choices',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pilihan konsumsi',
        },
        {
          label: 'Peraturan Menteri Dalam Negeri Republik Indonesia Nomor 71 Tahun 2016',
          href: 'https://peraturan.go.id/files/bn1400-2016.pdf',
          source: 'peraturan.go.id',
          note: 'Pasal 1 angka 10, Pasal 3, dan Pasal 8 tentang kebutuhan pokok air minum, keterjangkauan, dan blok konsumsi',
        },
        {
          label: 'Peraturan Menteri Dalam Negeri Republik Indonesia Nomor 21 Tahun 2020',
          href: 'https://peraturan.go.id/files/bn406-2020.pdf',
          source: 'peraturan.go.id',
          note: 'Pasal 9 tentang kelompok pelanggan, tarif dasar, dan tarif penuh',
        },
      ),
    ],
  ),

  written(
    'memilih-dengan-anggaran',
    'Memilih dengan Anggaran',
    11,
    'Cara konsumen memilih kombinasi terbaik dari uang yang terbatas, utilitas marginal per rupiah, kenapa aturan menyamakan rasio itu bekerja, batasnya untuk barang yang dibeli per satuan utuh, dan cara rumah tangga perkotaan Indonesia membagi belanjanya menurut BPS.',
    [
      p(
        'Di Pengantar sub-bab 1.2, garis anggaran memperlihatkan semua kombinasi kopi susu dan tiket bus yang bisa dibeli Dimas dengan Rp90.000. Garis itu menjawab apa yang mungkin, tetapi tidak menjawab apa yang dipilih. Dimas bisa membeli 5 gelas kopi dan tidak naik bus sama sekali, atau 2 gelas kopi dan 12 tiket bus. Keduanya menghabiskan Rp90.000.',
      ),
      p(
        'Sub-bab ini menggabungkan garis anggaran dengan utilitas dari sub-bab 1.1. Hasilnya adalah cara menemukan kombinasi yang memberi kepuasan terbesar, dan sebuah aturan yang ternyata sangat sederhana.',
      ),

      terms(
        {
          term: 'utilitas marginal per rupiah',
          meaning:
            'Utilitas marginal dibagi harga, yaitu tambahan kepuasan dari setiap rupiah yang dibelanjakan untuk unit berikutnya. Di bab ini dihitung per ribu rupiah supaya angkanya mudah dibaca. Contohnya gelas pertama kopi susu memberi 180 util seharga Rp18.000, yaitu 10 util per ribu rupiah.',
        },
        {
          term: 'pilihan optimal (consumer equilibrium)',
          meaning:
            'Kombinasi barang yang memberi utilitas total terbesar dengan anggaran yang ada. Optimal berarti terbaik menurut ukuran yang dipakai. Contohnya 3 gelas kopi dan 8 tiket bus, yang memberi Dimas 685 util dengan Rp90.000.',
        },
        {
          term: 'aturan utilitas marginal per rupiah',
          meaning:
            'Pada pilihan optimal, utilitas marginal per rupiah dari unit terakhir setiap barang sama besar. Kalau tidak sama, memindahkan uang ke barang dengan rasio lebih tinggi menambah kepuasan. Contohnya gelas ketiga dan tiket kedelapan sama-sama memberi 4 util per ribu rupiah.',
        },
        {
          term: 'preferensi terungkap (revealed preference)',
          meaning:
            'Gagasan bahwa pilihan yang benar-benar diambil orang memperlihatkan apa yang mereka hargai, lebih dapat dipercaya daripada apa yang mereka katakan. Contohnya pembagian belanja rumah tangga dalam tabel BPS di studi kasus sub-bab ini.',
        },
      ),

      h2('1. Garis anggaran memberi pilihan, utilitas memberi alasan'),
      p(
        'Persamaan garis anggaran Dimas tetap `90.000 = 18.000 × K + 4.500 × T`. Beberapa titik di garis itu memberi utilitas total yang berbeda jauh, dihitung dari tabel kopi susu dan tiket bus di sub-bab 1.1.',
      ),
      table(
        ['Kombinasi', 'Biaya', 'Utilitas total'],
        [
          ['5 gelas kopi dan 0 tiket', 'Rp90.000', '432 util'],
          ['4 gelas kopi dan 4 tiket', 'Rp90.000', '613 util'],
          ['3 gelas kopi dan 8 tiket', 'Rp90.000', '685 util'],
          ['2 gelas kopi dan 12 tiket', 'Rp90.000', '643 util'],
        ],
        'Empat titik di garis anggaran Dimas. Angkanya ilustrasi.',
      ),
      p(
        'Semua kombinasi itu sama mahalnya, tetapi 3 gelas kopi dan 8 tiket memberi kepuasan terbesar. Mencoba semua kombinasi seperti ini berhasil untuk dua barang, tetapi tidak praktis untuk puluhan barang. Bagian berikutnya memberi cara yang lebih cerdas.',
      ),

      h2('2. Utilitas marginal per rupiah'),
      p(
        'Membandingkan utilitas marginal saja menyesatkan, karena harga kedua barang berbeda. Gelas pertama kopi susu memberi 180 util, jauh lebih besar dari tiket pertama yang memberi 60 util. Tetapi gelas itu seharga empat tiket. Pembanding yang adil adalah kepuasan per rupiah.',
      ),
      code(
        'text',
        `
        gelas ke-1   180 / 18  = 10,00 util per ribu rupiah
        gelas ke-2   126 / 18  =  7,00
        gelas ke-3    72 / 18  =  4,00
        gelas ke-4    36 / 18  =  2,00

        tiket ke-1    60 / 4,5 = 13,33 util per ribu rupiah
        tiket ke-3    45 / 4,5 = 10,00
        tiket ke-5    36 / 4,5 =  8,00
        tiket ke-8    18 / 4,5 =  4,00
        tiket ke-9    12 / 4,5 =  2,67
        `,
        { caption: 'Utilitas marginal per ribu rupiah. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/mu-per-rupiah.png',
        'Diagram batang dengan nomor gelas atau tiket di sumbu datar dan util per ribu rupiah di sumbu tegak. Batang biru untuk kopi susu turun dari 10 ke 7, 4, 2, dan 1. Batang oranye untuk tiket bus turun dari 13,33 sampai 0,22 untuk tiket ke-13. Garis putus-putus mendatar di 4 berlabel batas 4 util per ribu rupiah, 3 gelas dan 8 tiket.',
        640,
        440,
        'Setiap batang di atas garis putus-putus dibeli, yang di bawahnya tidak. Diagram digambar dengan matplotlib dari tabel utilitas Dimas.',
      ),

      h2('3. Belanja seribu demi seribu'),
      p(
        'Bayangkan Dimas membelanjakan uangnya selangkah demi selangkah, dan setiap langkah membeli unit yang memberi kepuasan per rupiah tertinggi di antara yang tersisa. Urutannya mengikuti batang-batang di diagram dari yang paling tinggi.',
      ),
      code(
        'text',
        `
        tiket ke-1   13,33        tiket ke-5    8,00
        tiket ke-2   12,00        gelas ke-2    7,00
        gelas ke-1   10,00        tiket ke-6    6,67
        tiket ke-3   10,00        tiket ke-7    5,33
        tiket ke-4    8,89        gelas ke-3    4,00
                                  tiket ke-8    4,00

        3 gelas × Rp18.000 + 8 tiket × Rp4.500 = Rp54.000 + Rp36.000 = Rp90.000
        `,
        { caption: 'Urutan belanja menurut util per ribu rupiah. Angkanya ilustrasi.' },
      ),
      p(
        'Uangnya habis tepat di gelas ketiga dan tiket kedelapan, dan keduanya memberi 4 util per ribu rupiah. Itulah aturan utilitas marginal per rupiah. Pada pilihan optimal, rupiah terakhir yang dibelanjakan untuk setiap barang memberi kepuasan yang sama.',
      ),
      code(
        'text',
        `
        utilitas marginal kopi / harga kopi = utilitas marginal tiket / harga tiket
                                   72 / 18 = 18 / 4,5
                                         4 = 4
        `,
        {
          caption:
            'Aturan utilitas marginal per rupiah pada pilihan optimal Dimas. Angkanya ilustrasi.',
        },
      ),

      h2('4. Kenapa aturan ini benar'),
      p(
        'Cara paling mudah membuktikannya adalah mencoba memindahkan uang dari pilihan optimal. Kalau Dimas melepas gelas ketiga, ia kehilangan 72 util dan mendapat Rp18.000 untuk empat tiket tambahan, tiket ke-9 sampai ke-12. Kalau ia melepas empat tiket terakhirnya, ia kehilangan tiket ke-5 sampai ke-8 dan mendapat Rp18.000 untuk gelas keempat.',
      ),
      code(
        'text',
        `
        lepas gelas ke-3          -72 util
        beli tiket ke-9 s.d. 12   +12 + 9 + 6 + 3 = +30 util
        hasil                     685 - 72 + 30 = 643 util

        lepas tiket ke-5 s.d. 8   -36 - 30 - 24 - 18 = -108 util
        beli gelas ke-4           +36 util
        hasil                     685 - 108 + 36 = 613 util
        `,
        {
          caption:
            'Memindahkan Rp18.000 dari pilihan optimal ke arah mana pun mengurangi utilitas. Angkanya ilustrasi.',
        },
      ),
      p(
        'Kedua pemindahan mengurangi utilitas total, ke 643 dan 613 util. Hasilnya cocok dengan tabel di bagian 1. Selama ada barang yang memberi kepuasan per rupiah lebih tinggi daripada barang lain, memindahkan uang ke arahnya menambah kepuasan. Pemindahan berhenti menguntungkan tepat saat rasionya sama.',
      ),

      h2('5. Batas aturan ini'),
      p(
        'Kopi susu dan tiket bus dibeli per satuan utuh, tidak bisa setengah gelas. Karena itu rasio di pilihan optimal tidak selalu bisa persis sama, dan cara belanja seribu demi seribu kadang meleset dari kombinasi terbaik. Untuk bab ini, setiap pilihan optimal yang disebut juga diperiksa dengan mencoba semua kombinasi yang terjangkau. Di contoh dasar keduanya sepakat, 3 gelas dan 8 tiket dengan 685 util.',
      ),
      p(
        'Batas kedua lebih mendasar. Tidak ada yang benar-benar menghitung util sebelum membeli kopi. Model ini tidak mengklaim orang berhitung seperti itu. Model ini mengklaim bahwa orang yang menimbang pilihannya berperilaku seolah-olah begitu, dan sub-bab 1.5 membahas kapan klaim itu meleset.',
      ),

      h2('6. Aturan yang sama untuk banyak barang'),
      p(
        'Dimas hanya membagi uangnya untuk dua barang, tetapi aturannya berlaku untuk berapa pun barang. Pada pilihan optimal, rupiah terakhir untuk kopi, untuk bus, untuk pulsa, dan untuk makan siang semuanya memberi kepuasan yang sama. Kalau salah satu memberi lebih, uang dari barang lain sebaiknya dipindah ke sana, sampai rasionya kembali sama.',
      ),
      p(
        'Menabung bisa dipandang sebagai barang tambahan dalam daftar itu, yaitu kepuasan dari konsumsi di masa depan. Uang yang tidak dibelanjakan minggu ini bukan uang yang hilang, melainkan uang yang dialokasikan ke Dimas minggu depan. Sub-bab 1.5 memperlihatkan bahwa pilihan antara hari ini dan masa depan justru tempat perilaku manusia paling sering menyimpang dari model ini.',
      ),

      h2('Coba sendiri'),
      p(
        'Uang jajan Dimas naik menjadi Rp99.000 seminggu, sedangkan harganya tetap. Dengan cara belanja seribu demi seribu, apa yang ia beli dengan Rp9.000 tambahan itu? Berapa utilitas totalnya sekarang?',
      ),
      code(
        'text',
        `
        sesudah 3 gelas dan 8 tiket, tersisa Rp9.000
        rasio tertinggi berikutnya   tiket ke-9   2,67   Rp4.500
                                     tiket ke-10  2,00   Rp4.500
        gelas ke-4 (2,00) butuh Rp18.000, tidak terjangkau

        hasil   3 gelas dan 10 tiket
        utilitas total = 378 + 328 = 706 util
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Seluruh tambahan Rp9.000 dipakai untuk dua tiket bus, dan kopinya tetap 3 gelas. Utilitas totalnya naik ke 706 util. Pada rentang ini, tambahan uang saku sama sekali tidak menambah kopi yang dibeli Dimas.',
      ),

      h2('Rangkuman'),
      ul(
        'Garis anggaran menunjukkan kombinasi yang mungkin, utilitas menunjukkan kombinasi yang dipilih.',
        'Pembanding yang adil adalah utilitas marginal per rupiah, bukan utilitas marginal saja.',
        'Pada pilihan optimal, utilitas marginal per rupiah dari unit terakhir setiap barang sama besar.',
        'Memindahkan uang dari pilihan optimal ke arah mana pun mengurangi utilitas total.',
        'Untuk barang yang dibeli per satuan utuh, aturan ini pemandu, dan pilihan terbaiknya perlu dicek dengan membandingkan kombinasi.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Rumah tangga sungguhan membagi anggarannya ke ratusan barang, dan BPS mencatat hasilnya. Tabel BPS tentang rata-rata pengeluaran per kapita sebulan di perkotaan, yang dipakai juga di Pengantar sub-bab 4.4, mencatat rata-rata pengeluaran Rp1.811.698 per orang sebulan pada 2025. Beberapa kelompok barangnya seperti ini.',
      ),
      table(
        ['Kelompok barang', 'Rata-rata per orang sebulan', 'Bagian dari seluruh pengeluaran'],
        [
          ['Makanan dan minuman jadi', 'Rp294.188', '16,24 persen'],
          ['Tembakau dan sirih', 'Rp88.750', '4,90 persen'],
          ['Padi-padian', 'Rp84.072', '4,64 persen'],
          ['Biaya pendidikan', 'Rp67.704', '3,74 persen'],
          ['Biaya kesehatan', 'Rp48.838', '2,70 persen'],
        ],
        'Rata-rata pengeluaran per kapita sebulan di perkotaan, 2025, kolom rata-rata. Diolah dari tabel statistik BPS. Bagian dihitung dari Rp1.811.698.',
      ),
      p(
        'Dalam bahasa sub-bab ini, angka-angka itu adalah preferensi terungkap. Rata-rata penduduk perkotaan membelanjakan lebih banyak untuk tembakau dan sirih daripada untuk padi-padian, pendidikan, atau kesehatan. Ada dua hal yang perlu diingat sebelum menyimpulkan apa pun. Pertama, angka itu rata-rata seluruh penduduk, termasuk yang tidak merokok, jadi belanja seorang perokok jauh lebih besar. Kedua, rokok membuat ketagihan, dan sub-bab 1.5 membahas kenapa pilihan yang dipengaruhi kendali diri tidak selalu bisa dibaca sebagai kepuasan terbesar.',
      ),

      p(
        'Tabel BPS untuk perdesaan pada tahun yang sama memperlihatkan pola yang lebih tajam. Rata-rata pengeluaran per orang sebulan di perdesaan Rp1.212.690. Dari jumlah itu, padi-padian Rp96.924 atau 7,99 persen, dan tembakau dan sirih Rp96.053 atau 7,92 persen, hampir sama besar. Biaya pendidikan hanya Rp24.823 atau 2,05 persen, dan biaya kesehatan Rp26.614 atau 2,19 persen.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pilihan optimal sering disangka sama dengan membeli yang paling disukai.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Belanjakan semua uang untuk barang yang paling disukai"',
            'Barang favorit memberi kepuasan terbesar',
            'Lima gelas kopi hanya memberi 432 util, jauh di bawah 685 util dari 3 gelas dan 8 tiket',
          ],
          [
            '"Pilih barang dengan utilitas marginal tertinggi"',
            'Unit itu memang paling memuaskan',
            'Harga ikut menentukan. Gelas pertama 180 util kalah per rupiah dari tiket pertama yang hanya 60 util',
          ],
          [
            '"Kalau belanja rokok besar, berarti perokok menikmatinya paling banyak"',
            'Pilihan dianggap selalu mencerminkan kepuasan',
            'Untuk barang yang membuat ketagihan, pilihan dipengaruhi kendali diri. Sub-bab 1.5 membahas batas ini',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menerapkan aturan ini biasanya terjadi pada pembagian harga dan sisa anggaran.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan utilitas marginal tanpa membagi harga',
            'Utilitas terasa sudah cukup sebagai ukuran',
            'Yang dibandingkan adalah utilitas per rupiah. Tanpa itu, barang mahal selalu tampak lebih baik',
          ],
          [
            'Berhenti sebelum uang habis',
            'Rasio sudah terlihat sama',
            'Selama masih ada uang dan barang dengan utilitas marginal positif, membeli lagi menambah kepuasan',
          ],
          [
            'Memaksa rasio persis sama untuk barang utuh',
            'Rumusnya ditulis dengan tanda sama dengan',
            'Untuk barang yang tidak bisa dipecah, rasio terdekat sudah cukup, lalu kombinasi di sekitarnya dicek',
          ],
          [
            'Membagi utilitas dengan harga dalam satuan berbeda',
            'Harga kopi ditulis Rp18.000 dan tiket 4,5',
            'Kedua harga harus dalam satuan sama, di sini ribu rupiah, supaya rasionya bisa dibandingkan',
          ],
        ],
      ),

      references(
        {
          label: '6.1 Consumption Choices',
          href: 'https://openstax.org/books/principles-economics-3e/pages/6-1-consumption-choices',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pilihan konsumsi',
        },
        {
          label:
            'Rata-Rata Pengeluaran per Kapita Sebulan di Daerah Perkotaan Menurut Kelompok Barang dan Golongan Pengeluaran, 2013-2025',
          href: 'https://www.bps.go.id/id/statistics-table/1/OTQyIzE=/rata-rata-pengeluaran-per-kapita-sebulan-di-daerah-perkotaan-menurut-kelompok-barang-dan-golongan-pengeluaran-2013-2025.html',
          source: 'Badan Pusat Statistik',
          note: 'Kolom rata-rata 2025 untuk pembagian belanja per kelompok barang',
        },
      ),
    ],
  ),

  written(
    'efek-substitusi-dan-pendapatan',
    'Efek Substitusi dan Efek Pendapatan',
    10,
    'Dua perubahan yang terjadi sekaligus saat harga sebuah barang naik, yaitu harga relatif dan daya beli, akibatnya pada pilihan Dimas, kenapa pemisahan keduanya tidak selalu terlihat pada barang yang dibeli utuh, dan penyesuaian harga BBM 2022 sebagai contoh.',
    [
      p(
        'Harga susu segar naik, dan semua kedai di sekitar kampus menaikkan harga kopi susu dari Rp18.000 ke Rp22.500. Uang jajan Dimas tetap Rp90.000, dan harga tiket bus tetap Rp4.500. Dimas merasakan dua hal sekaligus. Kopi susu kini terasa mahal dibanding naik bus, dan uang jajannya terasa lebih tipis daripada minggu lalu.',
      ),
      p(
        'Kedua perasaan itu adalah dua perubahan yang berbeda, dan ekonom memberinya nama. Yang pertama efek substitusi, yang kedua efek pendapatan. Keduanya menjelaskan kenapa kurva permintaan menurun.',
      ),

      terms(
        {
          term: 'harga relatif (relative price)',
          meaning:
            'Harga sebuah barang diukur dengan barang lain, yaitu berapa banyak barang lain yang harus dilepas untuk mendapatkannya. Contohnya pada Rp18.000 satu gelas kopi susu setara 4 tiket bus, dan pada Rp22.500 setara 5 tiket.',
        },
        {
          term: 'daya beli (purchasing power)',
          meaning:
            'Banyaknya barang dan jasa yang bisa dibeli dengan sejumlah uang. Daya beli turun saat harga naik walaupun uangnya tetap. Contohnya paket 3 gelas kopi dan 8 tiket yang dulu Rp90.000 kini Rp103.500, sehingga uang jajan Dimas kurang Rp13.500 untuk membeli paket yang sama.',
        },
        {
          term: 'efek substitusi (substitution effect)',
          meaning:
            'Perubahan pilihan karena harga relatif berubah, dengan daya beli dianggap tetap. Barang yang menjadi relatif lebih mahal diganti dengan barang yang relatif lebih murah. Contohnya Dimas beralih dari sebagian kopi susu ke tiket bus karena kopi kini setara 5 tiket.',
        },
        {
          term: 'efek pendapatan (income effect)',
          meaning:
            'Perubahan pilihan karena daya beli berubah akibat perubahan harga. Untuk barang normal, daya beli yang turun mengurangi pembelian. Contohnya Dimas yang merasa lebih miskin karena paket lamanya tidak lagi terjangkau.',
        },
        {
          term: 'barang Giffen (Giffen good)',
          meaning:
            'Barang inferior yang efek pendapatannya begitu kuat sampai jumlah yang dibeli naik saat harganya naik. Di buku teks ia dibahas sebagai kemungkinan teoretis yang jarang, bukan pola yang biasa. Contohnya bahan makanan paling murah yang menghabiskan sebagian besar anggaran keluarga yang sangat miskin.',
        },
      ),

      h2('1. Satu kenaikan harga, dua perubahan'),
      code(
        'text',
        `
        harga relatif kopi dalam tiket
          sebelum   18.000 / 4.500 = 4 tiket per gelas
          sesudah   22.500 / 4.500 = 5 tiket per gelas

        paket lama 3 gelas dan 8 tiket
          sebelum   3 × 18.000 + 8 × 4.500 =  90.000
          sesudah   3 × 22.500 + 8 × 4.500 = 103.500
          kurang                             13.500
        `,
        {
          caption:
            'Harga relatif dan daya beli sebelum dan sesudah kenaikan harga kopi. Angkanya ilustrasi.',
        },
      ),
      p(
        'Perubahan pertama ada di harga relatif. Segelas kopi kini mengorbankan 5 tiket, bukan 4. Perubahan kedua ada di daya beli. Paket yang dulu terjangkau kini kurang Rp13.500. Dimas tidak bisa memilih salah satu perubahan saja, karena keduanya datang dari satu kenaikan harga.',
      ),

      h2('2. Pilihan baru Dimas'),
      p(
        'Dengan cara sub-bab 1.2, utilitas marginal per ribu rupiah kopi susu kini dibagi 22,5, bukan 18. Gelas pertama turun dari 10 ke 8 util per ribu rupiah, gelas kedua dari 7 ke 5,60, gelas ketiga dari 4 ke 3,20. Tiket bus tidak berubah.',
      ),
      table(
        ['Keadaan', 'Pilihan optimal', 'Biaya', 'Utilitas total'],
        [
          ['Kopi Rp18.000', '3 gelas dan 8 tiket', 'Rp90.000', '685 util'],
          ['Kopi Rp22.500', '2 gelas dan 10 tiket', 'Rp90.000', '634 util'],
        ],
        'Pilihan Dimas sebelum dan sesudah kenaikan harga kopi, diperiksa dengan mencoba semua kombinasi. Angkanya ilustrasi.',
      ),
      p(
        'Dimas membeli satu gelas kopi lebih sedikit dan dua tiket bus lebih banyak. Utilitas totalnya turun dari 685 ke 634 util, karena dengan harga baru ia memang lebih miskin. Kopi berkurang karena kedua efek sejalan, yaitu kopi relatif lebih mahal dan daya beli turun. Tiket bertambah karena efek substitusinya lebih kuat daripada efek pendapatannya.',
      ),

      h2('3. Memisahkan kedua efek'),
      p(
        'Secara konsep, kedua efek dipisahkan dengan satu pertanyaan andaian. Seandainya Dimas diberi tambahan uang tepat sebesar yang ia butuhkan, apa yang akan ia beli dengan harga baru? Perubahan dari pilihan lama ke pilihan andaian itu adalah efek substitusi, karena daya belinya sudah dikembalikan. Perubahan dari pilihan andaian ke pilihan yang sebenarnya adalah efek pendapatan.',
      ),
      callout(
        'warning',
        'Pada barang utuh, pemisahan ini tidak selalu terlihat',
        'Seandainya Dimas diberi Rp13.500 sehingga uangnya Rp103.500, kombinasi terbaiknya kembali 3 gelas kopi dan 8 tiket, karena 685 util masih lebih besar daripada kombinasi lain yang terjangkau, misalnya 2 gelas dan 13 tiket dengan 644 util. Pada barang yang dibeli per satuan utuh, efek substitusi bisa terlalu kecil untuk menggeser satu gelas pun. Buku teks memperlihatkan pemisahannya dengan kurva indiferen yang mulus, alat yang memerlukan matematika di atas aljabar ringan, sehingga bab ini membahasnya sebagai konsep.',
      ),
      p(
        'Untuk barang normal, kedua efek mendorong ke arah yang sama saat harganya naik, yaitu membeli lebih sedikit. Karena itu kurva permintaan barang normal pasti menurun. Untuk barang inferior, efek pendapatan berlawanan arah, karena daya beli yang turun justru menambah pembelian barang inferior. Biasanya efek substitusi tetap lebih kuat, sehingga permintaannya tetap menurun. Kalau efek pendapatan sampai lebih kuat, barangnya disebut barang Giffen.',
      ),

      h2('4. Mengembalikan daya beli tanpa mengubah harga relatif'),
      p(
        'Pemisahan kedua efek bukan sekadar latihan di papan tulis. Ia dipakai saat pemerintah menaikkan harga barang yang disubsidi lalu memberi bantuan uang. Bantuan uang mengembalikan sebagian daya beli, yaitu meredam efek pendapatan, tetapi tidak mengubah harga relatif. Pembeli tetap melihat barang itu lebih mahal dibanding barang lain, sehingga efek substitusinya tetap bekerja.',
      ),
      p(
        'Keputusan Menteri ESDM Nomor 218.K/MG.01/MEM.M/2022 yang menaikkan harga Pertalite menyebut pertimbangan ini secara tertulis, yaitu mendukung daya beli masyarakat melalui pengalihan subsidi BBM yang tepat sasaran dalam bentuk bantuan langsung tunai dan bantuan sosial. Dalam bahasa sub-bab ini, harga BBM yang naik membawa efek substitusi menjauh dari BBM, sedangkan bantuan tunai dimaksudkan meredam efek pendapatan bagi penerimanya.',
      ),
      p(
        'Contoh Dimas memperlihatkan batas cara berpikir ini pada barang utuh. Uang Rp13.500 mengembalikannya tepat ke paket lama. Untuk barang yang dibeli dalam jumlah besar dan bisa dipecah halus, seperti liter BBM, efek substitusi lebih mudah terlihat, karena pembeli bisa mengurangi satu atau dua liter tanpa harus melepas satu unit besar.',
      ),

      h2('Coba sendiri'),
      p(
        'Kembali ke harga kopi Rp18.000, tetapi harga tiket bus turun dari Rp4.500 ke Rp3.000. Berapa harga relatif kopi dalam tiket sekarang, berapa uang yang dibebaskan dari paket lama, dan apa pilihan baru Dimas?',
      ),
      code(
        'text',
        `
        harga relatif kopi   18.000 / 3.000 = 6 tiket per gelas
        paket lama           3 × 18.000 + 8 × 3.000 = 78.000
        uang yang bebas      90.000 - 78.000 = 12.000

        pilihan baru         3 gelas dan 12 tiket
        biaya                3 × 18.000 + 12 × 3.000 = 90.000
        utilitas total       378 + 337 = 715 util
        `,
        {
          caption:
            'Jawaban Coba sendiri, diperiksa dengan mencoba semua kombinasi. Angkanya ilustrasi.',
        },
      ),
      p(
        'Kopi kini setara 6 tiket, dan penurunan harga tiket membebaskan Rp12.000 dari paket lama. Dimas tetap membeli 3 gelas kopi dan menambah tiket dari 8 ke 12, sehingga utilitas totalnya naik ke 715 util. Daya beli yang naik dan tiket yang relatif lebih murah sama-sama mendorong pembelian tiket.',
      ),

      h2('Rangkuman'),
      ul(
        'Kenaikan harga sebuah barang mengubah harga relatif dan daya beli sekaligus.',
        'Efek substitusi mendorong pembeli beralih dari barang yang relatif lebih mahal.',
        'Efek pendapatan muncul karena daya beli turun, walaupun uang yang dipegang tetap sama.',
        'Untuk barang normal kedua efek searah, sehingga kurva permintaannya menurun.',
        'Pada barang yang dibeli per satuan utuh, pemisahan kedua efek tidak selalu terlihat pada angka.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Penyesuaian harga BBM pada 3 September 2022 dari siaran pers Kementerian ESDM, yang dibahas di Pengantar sub-bab 5.5, memperlihatkan kedua efek pada barang yang dibeli hampir setiap orang. Harga Pertalite naik dari Rp7.650 ke Rp10.000 per liter, sedangkan Pertamax naik dari Rp12.500 ke Rp14.500 per liter.',
      ),
      code(
        'text',
        `
        harga relatif Pertalite terhadap Pertamax
          sebelum   7.650 / 12.500  = 0,612
          sesudah   10.000 / 14.500 = 0,690
        `,
        {
          caption:
            'Harga relatif dua BBM sebelum dan sesudah 3 September 2022, dihitung dari harga di siaran pers ESDM.',
        },
      ),
      p(
        'Pertalite tetap lebih murah, tetapi relatif terhadap Pertamax ia menjadi lebih mahal. Sebelumnya seliter Pertalite setara 0,612 liter Pertamax, sesudahnya 0,690 liter. Efek substitusi mendorong sebagian pembeli yang berada di perbatasan ke arah Pertamax. Pada saat yang sama, kedua harga naik, sehingga daya beli setiap pengendara turun, dan efek pendapatan mendorong pembelian BBM serta barang lain berkurang. Siaran pers itu tidak melaporkan perubahan perilaku pembeli sesudahnya, jadi besar kedua efek tidak bisa dihitung dari sumber ini. Yang bisa dijelaskan model ini hanyalah arahnya.',
      ),
      p(
        'Selisih dalam rupiah bercerita hal yang sama. Sebelum 3 September 2022, seliter Pertamax Rp4.850 lebih mahal daripada seliter Pertalite. Sesudahnya selisihnya Rp4.500. Bagi pengendara yang menimbang beralih, harga tambahan untuk Pertamax justru menyempit, walaupun kedua harga naik. Itulah wujud efek substitusi dalam angka yang dilihat pengendara di papan harga.',
      ),
      p(
        'Efek pendapatannya bergantung pada berapa banyak BBM yang dipakai. Seorang pengendara yang membeli 30 liter Pertalite sebulan, angka ilustrasi, perlu Rp70.500 lebih banyak untuk jumlah yang sama, karena harganya naik Rp2.350 per liter. Uang itu harus diambil dari belanja lain atau dari BBM itu sendiri. Pengendara yang membeli lebih banyak liter merasakan efek pendapatan yang lebih besar, sejalan dengan pembahasan subsidi harga di Pengantar sub-bab 5.5.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kenaikan harga sering dianggap hanya memengaruhi barang yang harganya naik.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kalau harga kopi naik, yang berubah hanya pembelian kopi"',
            'Barang lain harganya tetap',
            'Lewat efek substitusi dan efek pendapatan, pembelian barang lain ikut berubah. Tiket Dimas naik dari 8 ke 10',
          ],
          [
            '"Efek pendapatan hanya terjadi kalau gaji berubah"',
            'Kata pendapatan terdengar seperti gaji',
            'Kenaikan harga menurunkan daya beli walaupun gaji tetap. Itulah efek pendapatan dari perubahan harga',
          ],
          [
            '"Barang yang tetap dibeli saat harganya naik pasti barang Giffen"',
            'Jumlahnya tidak turun saat harga naik',
            'Faktor lain bisa ikut berubah pada saat yang sama. Tanpa ceteris paribus, kenaikan pembelian tidak membuktikan apa pun',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung kedua efek biasanya terjadi pada harga relatif dan daya beli.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membalik harga relatif',
            'Dua harga dibagi, urutannya terasa bebas',
            'Harga relatif kopi dalam tiket adalah harga kopi dibagi harga tiket, 22.500 dibagi 4.500, yaitu 5',
          ],
          [
            'Menghitung daya beli hanya dari barang yang naik',
            'Barang lain tidak berubah harganya',
            'Daya beli dihitung dari harga seluruh paket, 3 gelas dan 8 tiket, yang kini Rp103.500',
          ],
          [
            'Menjumlahkan persen kenaikan dua barang',
            'Keduanya sama-sama persen',
            'Kenaikan Pertalite 30,72 persen dan Pertamax 16 persen tidak bisa dijumlahkan. Bandingkan lewat harga relatif',
          ],
        ],
      ),

      references(
        {
          label: '6.2 How Changes in Income and Prices Affect Consumption Choices',
          href: 'https://openstax.org/books/principles-economics-3e/pages/6-2-how-changes-in-income-and-prices-affect-consumption-choices',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pengaruh pendapatan dan harga pada pilihan',
        },
        {
          label:
            'Pengalihan Subsidi BBM: Demi Subsidi Tepat Sasaran dan Antisipasi Gejolak Minyak Dunia',
          href: 'https://www.esdm.go.id/id/media-center/arsip-berita/pengalihan-subsidi-bbm-demi-subsidi-tepat-sasaran-dan-antisipasi-gejolak-minyak-dunia',
          source: 'Kementerian ESDM',
          note: 'Harga Pertalite dan Pertamax sebelum dan sesudah 3 September 2022',
        },
      ),
    ],
  ),

  written(
    'dari-pilihan-ke-permintaan',
    'Dari Pilihan Konsumen ke Kurva Permintaan',
    9,
    'Kurva permintaan seorang konsumen dibangun dari pilihan optimalnya pada berbagai harga, kenapa kurva itu menurun dan berbentuk tangga, dan cara menjumlahkan permintaan banyak orang menjadi permintaan pasar.',
    [
      p(
        'Di Pengantar Bab 3, kurva permintaan kopi susu sudah tersedia dalam bentuk persamaan `Qd = 1.120 - 40P`, lalu dipakai untuk menghitung keseimbangan. Dari mana kurva seperti itu berasal? Sub-bab ini membangunnya dari bawah, dimulai dari satu orang, yaitu Dimas, dengan alat dari sub-bab 1.2.',
      ),
      p(
        'Caranya sederhana. Ubah harga kopi susu, cari pilihan optimal Dimas pada setiap harga, lalu catat berapa gelas yang ia beli. Hasilnya adalah skedul permintaan pribadi Dimas.',
      ),

      terms(
        {
          term: 'permintaan individu (individual demand)',
          meaning:
            'Hubungan antara harga sebuah barang dan jumlah yang dibeli satu orang, dengan pendapatan dan harga barang lain tetap. Contohnya Dimas membeli 5 gelas kopi seminggu pada Rp9.000 dan 1 gelas pada Rp36.000.',
        },
        {
          term: 'permintaan pasar (market demand)',
          meaning:
            'Jumlah permintaan individu semua pembeli pada setiap harga. Contohnya pada Rp18.000, Dimas membeli 3 gelas, Sari 3 gelas, dan Raka 1 gelas, sehingga permintaan ketiganya 7 gelas.',
        },
        {
          term: 'penjumlahan mendatar (horizontal summation)',
          meaning:
            'Cara membuat kurva permintaan pasar, yaitu menjumlahkan jumlah yang dibeli semua orang pada harga yang sama. Disebut mendatar karena yang dijumlahkan adalah angka di sumbu datar, bukan harga di sumbu tegak.',
        },
      ),

      h2('1. Pilihan Dimas pada berbagai harga'),
      p(
        'Dengan uang jajan Rp90.000, harga tiket bus Rp4.500, dan tabel utilitas yang sama, pilihan optimal Dimas pada enam harga kopi susu adalah seperti ini. Setiap baris diperiksa dengan mencoba semua kombinasi yang terjangkau.',
      ),
      table(
        ['Harga kopi susu', 'Kopi susu', 'Tiket bus', 'Utilitas total'],
        [
          ['Rp9.000', '5 gelas', '10 tiket', '760 util'],
          ['Rp13.500', '4 gelas', '8 tiket', '721 util'],
          ['Rp18.000', '3 gelas', '8 tiket', '685 util'],
          ['Rp22.500', '2 gelas', '10 tiket', '634 util'],
          ['Rp27.000', '2 gelas', '8 tiket', '613 util'],
          ['Rp36.000', '1 gelas', '12 tiket', '517 util'],
        ],
        'Pilihan optimal Dimas dengan uang jajan Rp90.000 seminggu. Angkanya ilustrasi.',
      ),
      image(
        '/images/ekonomi/permintaan-dimas.png',
        'Diagram dengan jumlah gelas per minggu di sumbu datar dan harga kopi susu dalam ribu rupiah di sumbu tegak. Enam titik biru menurun dari kiri atas ke kanan bawah, yaitu 36 ribu dan 1 gelas, 27 ribu dan 2 gelas, 22,5 ribu dan 2 gelas, 18 ribu dan 3 gelas, 13,5 ribu dan 4 gelas, serta 9 ribu dan 5 gelas, dihubungkan garis putus-putus tipis.',
        640,
        440,
        'Kurva permintaan pribadi Dimas yang dibangun dari pilihan optimalnya. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),

      h2('2. Kenapa kurvanya menurun'),
      p(
        'Setiap kenaikan harga kopi susu menggerakkan dua efek dari sub-bab 1.3. Kopi menjadi relatif lebih mahal dibanding tiket bus, dan daya beli Dimas turun. Karena kopi susu adalah barang normal bagi Dimas, kedua efek mendorong ke arah yang sama, sehingga jumlah gelas yang dibeli turun dari 5 ke 1 saat harganya naik dari Rp9.000 ke Rp36.000.',
      ),
      p(
        'Tabel juga memperlihatkan efek pendapatan pada tiket bus. Saat harga kopi naik dari Rp22.500 ke Rp27.000, jumlah kopinya tetap 2 gelas, tetapi tiketnya turun dari 10 ke 8. Dua gelas kopi kini menghabiskan Rp54.000, bukan Rp45.000, sehingga uang untuk tiket berkurang.',
      ),

      h2('3. Tangga, bukan garis mulus'),
      p(
        'Kurva permintaan Dimas tidak mulus. Antara Rp22.500 dan Rp27.000 jumlahnya sama, 2 gelas. Ini akibat barang yang dibeli per satuan utuh. Satu orang tidak bisa membeli 2,4 gelas, sehingga permintaannya naik turun per anak tangga. Kurva lurus seperti `Qd = 1.120 - 40P` di Pengantar Bab 3 adalah penyederhanaan untuk pasar yang pembelinya ribuan orang, dan bagian berikutnya memperlihatkan kenapa penyederhanaan itu masuk akal.',
      ),

      h2('4. Dari satu orang ke seluruh pasar'),
      p(
        'Permintaan pasar adalah jumlah permintaan semua pembeli pada setiap harga. Misalkan pasar kecil ini hanya berisi tiga mahasiswa. Skedul Sari dan Raka adalah rekaan, sedangkan skedul Dimas berasal dari tabel di atas.',
      ),
      table(
        ['Harga kopi susu', 'Dimas', 'Sari', 'Raka', 'Permintaan pasar'],
        [
          ['Rp9.000', '5', '4', '2', '11 gelas'],
          ['Rp13.500', '4', '3', '2', '9 gelas'],
          ['Rp18.000', '3', '3', '1', '7 gelas'],
          ['Rp22.500', '2', '2', '1', '5 gelas'],
          ['Rp27.000', '2', '1', '1', '4 gelas'],
          ['Rp36.000', '1', '1', '0', '2 gelas'],
        ],
        'Penjumlahan mendatar tiga permintaan individu, dalam gelas per minggu. Skedul Sari dan Raka ilustrasi.',
      ),
      p(
        'Tangga-tangga setiap orang jatuh di harga yang berbeda, sehingga jumlahnya lebih halus daripada tangga satu orang. Dengan ribuan pembeli yang tangganya tersebar di banyak harga, permintaan pasar menjadi hampir mulus, dan garis lurus menjadi penyederhanaan yang wajar. Inilah alasan Pengantar Bab 3 bisa memakai persamaan lurus untuk pasar kopi susu satu kawasan.',
      ),

      h2('5. Saat uang jajan naik, permintaannya bergeser'),
      p(
        'Kurva permintaan Dimas dibangun dengan uang jajan Rp90.000. Kalau uang jajannya naik menjadi Rp99.000, seluruh pencarian harus diulang, dan hasilnya adalah kurva permintaan yang baru. Di Pengantar sub-bab 3.2, pendapatan disebut sebagai salah satu penggeser permintaan. Kini pergeseran itu bisa dilihat terbentuk dari pilihan satu orang.',
      ),
      table(
        ['Harga kopi susu', 'Uang jajan Rp90.000', 'Uang jajan Rp99.000'],
        [
          ['Rp9.000', '5 gelas', '5 gelas'],
          ['Rp13.500', '4 gelas', '4 gelas'],
          ['Rp18.000', '3 gelas', '3 gelas'],
          ['Rp22.500', '2 gelas', '3 gelas'],
          ['Rp27.000', '2 gelas', '2 gelas'],
          ['Rp36.000', '1 gelas', '2 gelas'],
        ],
        'Permintaan kopi susu Dimas dengan dua besar uang jajan, diperiksa dengan mencoba semua kombinasi. Angkanya ilustrasi.',
      ),
      p(
        'Permintaannya bergeser ke kanan, tetapi hanya pada dua harga, Rp22.500 dan Rp36.000. Pada harga lain, tambahan Rp9.000 lebih bernilai dipakai untuk tiket bus. Pergeseran yang berbentuk tangga ini adalah akibat lain dari barang yang dibeli utuh. Kopi susu tetap barang normal bagi Dimas, karena pada tidak satu harga pun ia membeli lebih sedikit saat uang jajannya naik.',
      ),

      h2('6. Harga barang lain juga menggeser permintaan'),
      p(
        'Pengantar sub-bab 3.2 menyebut harga barang lain sebagai penggeser permintaan. Dengan tabel Dimas, pergeseran itu juga bisa dibangun. Misalkan harga tiket bus turun dari Rp4.500 ke Rp3.000 sementara uang jajannya tetap Rp90.000. Pencarian diulang pada setiap harga kopi.',
      ),
      table(
        ['Harga kopi susu', 'Tiket Rp4.500', 'Tiket Rp3.000'],
        [
          ['Rp9.000', '5 gelas', '5 gelas'],
          ['Rp13.500', '4 gelas', '4 gelas'],
          ['Rp18.000', '3 gelas', '3 gelas'],
          ['Rp22.500', '2 gelas', '3 gelas'],
          ['Rp27.000', '2 gelas', '2 gelas'],
          ['Rp36.000', '1 gelas', '2 gelas'],
        ],
        'Permintaan kopi susu Dimas dengan dua harga tiket bus, diperiksa dengan mencoba semua kombinasi. Angkanya ilustrasi.',
      ),
      p(
        'Tiket yang lebih murah justru menambah permintaan kopi pada harga Rp22.500 dan Rp36.000. Kopi susu dan tiket bus bukan pasangan yang dipakai bersama seperti kopi dan roti bakar, jadi penyebabnya bukan hubungan komplemen. Penyebabnya efek pendapatan. Tiket yang lebih murah membebaskan sebagian uang jajan, dan pada harga kopi yang tinggi, sebagian uang itu dipakai untuk kopi. Pergeseran ini mengingatkan bahwa hubungan antarbarang dalam data tidak selalu berasal dari cara barangnya dipakai.',
      ),

      h2('Coba sendiri'),
      p(
        'Periksa baris Rp13.500 di tabel pertama dengan cara belanja seribu demi seribu. Hitung utilitas marginal per ribu rupiah keempat gelas kopi pada harga itu, lalu tentukan pilihan Dimas.',
      ),
      code(
        'text',
        `
        gelas ke-1   180 / 13,5 = 13,33     gelas ke-3   72 / 13,5 = 5,33
        gelas ke-2   126 / 13,5 =  9,33     gelas ke-4   36 / 13,5 = 2,67

        dibeli sampai rasio 2,67   4 gelas dan 8 tiket
        biaya     4 × 13.500 + 8 × 4.500 = 54.000 + 36.000 = 90.000
        utilitas  414 + 307 = 721 util
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Pada Rp13.500, gelas keempat memberi 2,67 util per ribu rupiah, sama dengan tiket kesembilan, dan uangnya habis tepat di gelas keempat dengan 8 tiket. Hasilnya 4 gelas, 8 tiket, dan 721 util, sama dengan baris di tabel.',
      ),

      h2('Rangkuman'),
      ul(
        'Permintaan individu dibangun dari pilihan optimal pada berbagai harga, dengan pendapatan dan harga barang lain tetap.',
        'Kurva permintaan menurun karena efek substitusi dan efek pendapatan bekerja bersama untuk barang normal.',
        'Untuk barang yang dibeli per satuan utuh, permintaan satu orang berbentuk tangga.',
        'Permintaan pasar adalah penjumlahan mendatar permintaan semua pembeli.',
        'Dengan banyak pembeli, permintaan pasar menjadi hampir mulus, sehingga garis lurus menjadi penyederhanaan yang wajar.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Permintaan pasar yang dipakai pembuat kebijakan memang dibangun dari pilihan jutaan rumah tangga. Catatan Bank Dunia April 2019 yang dipakai di Pengantar sub-bab 4.1 mengutip penelitian Fuchs dan Del Carmen yang memakai data Susenas 2015 sampai 2016, survei pengeluaran rumah tangga BPS, untuk memperkirakan elastisitas harga rokok di Indonesia. Hasilnya sekitar 0,52 untuk kretek dan 0,63 untuk rokok putih.',
      ),
      p(
        'Catatan itu juga menyebut rumah tangga berpendapatan lebih rendah lebih peka terhadap perubahan harga. Dalam bahasa sub-bab ini, permintaan individu tidak sama untuk semua orang, dan permintaan pasar adalah penjumlahan dari permintaan yang berbeda-beda itu. Angka 0,52 adalah ringkasan untuk seluruh pasar, bukan kepekaan setiap perokok.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kurva permintaan sering dibayangkan sebagai sifat satu orang.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kurva permintaan pasar adalah kurva satu pembeli rata-rata"',
            'Pasar terdengar seperti satu orang besar',
            'Permintaan pasar adalah jumlah semua permintaan individu yang berbeda-beda, bukan permintaan satu orang khayalan',
          ],
          [
            '"Kalau permintaan saya tidak berubah, permintaan pasar juga tidak"',
            'Diri sendiri terasa mewakili orang lain',
            'Permintaan pasar berubah kalau permintaan sebagian pembeli berubah, walaupun permintaanmu tetap',
          ],
          [
            '"Elastisitas pasar berlaku untuk setiap orang"',
            'Satu angka terdengar berlaku umum',
            'Bank Dunia mencatat rumah tangga berpendapatan rendah lebih peka. Angka pasar adalah ringkasan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membangun permintaan biasanya terjadi saat menjumlahkan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjumlahkan harga, bukan jumlah',
            'Kedua sumbu sama-sama angka',
            'Permintaan pasar menjumlahkan gelas pada harga yang sama. Menjumlahkan harga tidak punya arti',
          ],
          [
            'Mengubah pendapatan bersamaan dengan harga',
            'Keduanya terasa wajar berubah',
            'Kurva permintaan dibangun dengan pendapatan tetap. Pendapatan yang berubah menggeser kurvanya',
          ],
          [
            'Menyambung titik-titik tangga dengan garis miring',
            'Garis miring terlihat seperti kurva di buku',
            'Antara Rp22.500 dan Rp27.000 jumlahnya tetap 2 gelas. Garis putus-putus di diagram hanya penanda urutan',
          ],
        ],
      ),

      references(
        {
          label: '6.2 How Changes in Income and Prices Affect Consumption Choices',
          href: 'https://openstax.org/books/principles-economics-3e/pages/6-2-how-changes-in-income-and-prices-affect-consumption-choices',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pengaruh harga pada pilihan',
        },
        {
          label:
            'Is Tobacco Taxation Regressive? Evidence on Public Health, Domestic Resource Mobilization, and Equity Improvements',
          href: 'https://documents1.worldbank.org/curated/en/893811554737147697/pdf/Is-Tobacco-Taxation-Regressive-Evidence-on-Public-Health-Domestic-Resource-Mobilization-and-Equity-Improvements.pdf',
          source: 'World Bank, April 2019',
          note: 'Elastisitas kretek dan rokok putih dari Susenas 2015 sampai 2016',
        },
      ),
    ],
  ),

  written(
    'ekonomi-perilaku',
    'Ekonomi Perilaku',
    11,
    'Kapan model pilihan konsumen meleset dari perilaku sungguhan, tiga sifat manusia yang ditunjukkan Richard Thaler penerima Nobel Ekonomi 2017, yaitu rasionalitas terbatas, rasa keadilan, dan kendali diri, serta nudge sebagai cara kebijakan memakainya.',
    [
      p(
        'Dimas menyimpan uang jajannya di dua amplop, satu bertulisan kopi dan satu bertulisan bus. Minggu ini kampus libur dan ia tidak perlu naik bus, tetapi Rp36.000 di amplop bus tetap tidak ia sentuh untuk kopi. Di Kopi Pagi ada promo beli tiga bayar dua, dan Dimas pulang dengan tiga gelas walaupun rencananya hanya dua. Malamnya ia berjanji mulai besok akan menabung, janji yang sama dengan minggu lalu.',
      ),
      p(
        'Model sub-bab 1.2 tidak bisa menjelaskan ketiga kejadian itu. Bagi model itu, uang di amplop mana pun sama saja, promo hanya mengubah harga, dan janji menabung yang terus diundur tidak punya tempat. Ekonomi perilaku lahir untuk menjelaskan selisih antara model dan perilaku seperti ini.',
      ),

      terms(
        {
          term: 'ekonomi perilaku (behavioral economics)',
          meaning:
            'Cabang ilmu ekonomi yang memasukkan temuan psikologi tentang cara manusia sungguhan mengambil keputusan. Penjelasan Nobel 2017 menyebutnya jembatan antara analisis ekonomi dan analisis psikologi. Contohnya penjelasan kenapa Dimas tidak memakai uang di amplop bus untuk kopi.',
        },
        {
          term: 'rasionalitas terbatas (bounded rationality)',
          meaning:
            'Gagasan Herbert Simon, penerima Nobel Ekonomi, bahwa orang dan organisasi punya batas kemampuan berpikir, sehingga memakai aturan sederhana alih-alih menimbang semua pilihan. Contohnya membagi uang ke amplop-amplop tetap.',
        },
        {
          term: 'mental accounting',
          meaning:
            'Teori Thaler bahwa orang mengatur keuangannya dalam akun-akun terpisah di kepala, lalu memutuskan menurut akibatnya pada setiap akun, bukan pada seluruh hartanya. Istilah ini biasa dipakai apa adanya. Contohnya amplop kopi dan amplop bus Dimas.',
        },
        {
          term: 'titik acuan (reference point)',
          meaning:
            'Angka pembanding yang dipakai untuk menilai apakah sebuah transaksi untung atau rugi, misalnya harga waktu membeli atau harga termurah yang ditemukan. Contohnya harga coret pada promo, yang membuat harga diskon terasa murah.',
        },
        {
          term: 'endowment effect dan loss aversion',
          meaning:
            'Endowment effect adalah kecenderungan meminta harga lebih tinggi untuk menjual barang yang dimiliki daripada yang rela dibayar untuk membeli barang yang sama. Thaler menjelaskannya dengan loss aversion, yaitu rasa rugi yang terasa lebih kuat daripada rasa untung yang sama besar. Contohnya percobaan mug tahun 1990.',
        },
        {
          term: 'nudge dan pilihan bawaan (default option)',
          meaning:
            'Nudge berarti dorongan halus yang mengarahkan pilihan tanpa melarang apa pun. Pilihan bawaan adalah hasil yang terjadi bila orang tidak aktif memilih, dan menjadi alat nudge yang paling sederhana. Contohnya program menabung yang otomatis berjalan kecuali pesertanya memilih keluar.',
        },
      ),

      h2('1. Asumsi model tradisional'),
      p(
        'Penjelasan populer Hadiah Nobel Ekonomi 2017 merangkum asumsi model tradisional. Orang dianggap punya akses yang baik pada informasi dan bisa mengolahnya dengan sempurna, selalu bisa menjalankan rencananya, dan hanya peduli pada keuntungannya sendiri. Penjelasan itu mengakui bahwa model sederhana ini sudah membantu ekonom menjawab banyak persoalan penting, tetapi selisih antara teori dan kenyataan kadang sistematis dan besar.',
      ),
      p(
        'Richard Thaler menerima hadiah itu karena memperluas dan menyempurnakan analisis ekonomi dengan tiga sifat psikologis yang secara sistematis memengaruhi keputusan, yaitu rasionalitas terbatas, rasa keadilan, dan kurangnya kendali diri. Kata kuncinya sistematis. Kesalahan yang acak saling menghapus, sedangkan kesalahan yang sistematis bisa diramalkan dan dimasukkan ke model.',
      ),

      h2('2. Rasionalitas terbatas dan mental accounting'),
      p(
        'Mental accounting menjelaskan amplop Dimas. Penjelasan Nobel memberi contoh rumah tangga yang membagi anggarannya ke akun tagihan, akun liburan, dan seterusnya, dengan aturan yang melarang uang dari satu akun dipakai untuk akun lain. Akibatnya kadang mahal, misalnya tidak memakai tabungan jangka panjang untuk kebutuhan mendesak dan malah mengambil pinjaman konsumsi yang mahal. Tetapi kebiasaan yang sama juga membantu merencanakan keuangan dan melindungi tabungan.',
      ),
      p(
        'Titik acuan juga bagian dari mental accounting. Penjelasan Nobel memberi contoh seorang pembeli yang tahu jam tangan incarannya 100 krona lebih murah di toko lain. Ia mau pindah toko bila harga jamnya 1.000 krona, tetapi tidak bila harganya 10.000 krona, padahal penghematannya sama-sama 100 krona. Ia menilai persen penghematan, bukan rupiah atau kronanya.',
      ),
      p(
        'Contoh lain dari penelitian Thaler dan rekan-rekannya adalah sopir taksi yang menetapkan target pendapatan harian lalu pulang begitu target tercapai. Akibatnya ia pulang cepat saat penumpang ramai dan pendapatan per jamnya tinggi, dan bekerja lebih lama saat sepi. Dengan aturan lain, ia bisa mendapat lebih banyak sambil bekerja lebih sedikit.',
      ),

      h2('3. Endowment effect dan loss aversion'),
      p(
        'Penjelasan Nobel menceritakan percobaan terkenal tahun 1990 oleh Thaler bersama Daniel Kahneman dan Jack Knetsch. Mug dibagikan kepada sekelompok peserta yang dipilih acak, lalu mereka boleh menjualnya kepada kelompok lain yang tidak mendapat mug. Karena kedua kelompok dipilih acak, rata-rata penilaian mereka seharusnya sama, dan sekitar separuh mug seharusnya berpindah tangan. Ternyata yang kebetulan mendapat mug menilainya lebih tinggi, dan jauh lebih sedikit dari separuh mug yang terjual.',
      ),
      p(
        'Thaler menjelaskannya dengan loss aversion. Melepas barang yang sudah dimiliki terasa sebagai rugi, sedangkan mendapatkan barang yang sama terasa sebagai untung, dan rasa rugi lebih kuat. Promo beli tiga bayar dua di Kopi Pagi memakai mekanisme yang mirip. Menurut penjelasan Nobel, potongan harga dan ajakan seperti beli tiga bayar dua memberi rasa untung dan menggeser titik acuan untuk menilai harga.',
      ),

      h2('4. Rasa keadilan'),
      p(
        'Model tradisional menganggap orang hanya peduli pada keuntungannya sendiri. Percobaan Thaler dan ekonom perilaku lain menunjukkan orang rela melepas keuntungan demi pembagian yang mereka anggap adil, bahkan rela menanggung biaya untuk menghukum orang yang melanggar aturan keadilan.',
      ),
      p(
        'Penjelasan Nobel memberi contoh dari luar laboratorium. Hujan yang tak terduga menaikkan permintaan payung, tetapi penjual yang langsung menaikkan harga dianggap serakah oleh banyak pembeli. Dari Pengantar Bab 3, kenaikan harga itu adalah tanggapan biasa terhadap permintaan yang bergeser. Rasa keadilan membuat penjual menahannya, karena takut ditinggalkan pelanggan. Contoh yang sama berlaku untuk upah. Pemotongan upah nominal sulit diterima, sedangkan kenaikan upah yang lebih kecil dari inflasi lebih mudah diterima, walaupun keduanya sama-sama menurunkan upah riil.',
      ),

      h2('5. Kendali diri dan nudge'),
      p(
        'Janji menabung Dimas yang terus diundur adalah contoh ketegangan yang dimodelkan Thaler bersama Hersh Shefrin, yaitu antara diri yang merencanakan untuk jangka panjang dan diri yang bertindak untuk kesenangan sesaat. Penjelasan Nobel memakai kisah Odysseus yang mengikat dirinya ke tiang kapal agar tidak tergoda nyanyian Siren, dan menyebut makanan, minuman, merokok, belanja, serta menabung untuk masa depan sebagai contoh godaan jangka pendek yang mengancam kesejahteraan jangka panjang.',
      ),
      p(
        'Dari sini muncul gagasan nudge. Thaler dan Cass Sunstein berpendapat lembaga publik dan swasta boleh mendorong orang ke arah yang tepat dengan tetap menjaga kebebasan memilih. Alat paling sederhananya adalah pilihan bawaan. Program Save More Tomorrow yang dirancang Thaler dan Shlomo Benartzi meminta peserta berjanji menyisihkan sebagian kenaikan gaji di masa depan untuk tabungan pensiun, dan menurut penjelasan Nobel berhasil dipakai di sejumlah perusahaan di Amerika Serikat. Penjelasan yang sama mencatat kritik bahwa program seperti ini paternalistik, dan menekankan bahwa keikutsertaannya harus sukarela dan peserta bebas keluar kapan saja.',
      ),

      h2('6. Pengalaman masa lalu dan keputusan berisiko'),
      p(
        'Penjelasan Nobel juga mencatat bahwa pengalaman memengaruhi risiko yang berani diambil. Orang yang baru saja mendapat untung di pasar saham atau di kasino cenderung mengambil risiko lebih besar daripada orang yang baru saja rugi, karena kerugian terasa kurang menyakitkan selama akun mentalnya masih untung. Thaler menyebutnya house money effect, efek uang dari bandar.',
      ),
      p(
        'Titik acuan juga menjelaskan perilaku investor. Karena untung atau rugi dari sebuah saham baru dianggap nyata saat saham itu dijual, investor cenderung menahan saham yang merugi terlalu lama dengan harapan harganya pulih, dan menjual saham yang untung terlalu cepat. Penjelasan Nobel mencatat bahwa cara sebaliknya sering lebih menguntungkan, misalnya karena alasan pajak. Kategori ini tidak memberi saran investasi, tetapi pola seperti ini perlu dikenali siapa pun yang mengambil keputusan dengan uang.',
      ),

      h2('Coba sendiri'),
      p(
        'Minggu libur itu Dimas tidak butuh bus sama sekali. Menurut model sub-bab 1.2, uang di amplop bus seharusnya dipakai untuk kopi bila itu menambah kepuasan. Dengan Rp36.000 dari amplop bus, berapa gelas kopi tambahan yang bisa ia beli, dan berapa util yang ia lepaskan karena tetap mematuhi amplopnya?',
      ),
      code(
        'text',
        `
        uang di amplop bus     36.000 / 18.000 = 2 gelas tambahan
        gelas ke-4 dan ke-5    36 + 18 = 54 util
        utilitas dengan amplop     3 gelas = 378 util
        utilitas tanpa amplop      5 gelas = 432 util
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Uang itu cukup untuk dua gelas tambahan, yang menambah 54 util, dari 378 menjadi 432 util. Itulah harga kebiasaan amplop dalam ukuran model. Tetapi amplop yang sama mungkin yang membuat Dimas tidak kehabisan ongkos bus pada minggu-minggu biasa, sehingga kebiasaan itu tidak bisa langsung disebut keliru.',
      ),

      h2('Rangkuman'),
      ul(
        'Model tradisional menganggap informasi lengkap, pengolahan sempurna, rencana selalu dijalankan, dan hanya peduli diri sendiri.',
        'Thaler menunjukkan tiga penyimpangan yang sistematis, yaitu rasionalitas terbatas, rasa keadilan, dan kurangnya kendali diri.',
        'Mental accounting dan titik acuan menjelaskan kenapa uang yang sama diperlakukan berbeda.',
        'Endowment effect dan loss aversion membuat orang menilai barang miliknya lebih tinggi.',
        'Nudge memakai pilihan bawaan untuk membantu diri yang merencanakan, dengan kebebasan memilih tetap terjaga.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Tabel BPS di sub-bab 1.2 mencatat rata-rata penduduk perkotaan 2025 membelanjakan Rp88.750 sebulan untuk tembakau dan sirih, lebih besar daripada untuk padi-padian, pendidikan, atau kesehatan. Model sub-bab 1.2 membaca angka itu sebagai preferensi terungkap. Ekonomi perilaku menambahkan satu pertanyaan, yaitu apakah pilihan itu dibuat oleh diri yang merencanakan atau oleh diri yang bertindak untuk kesenangan sesaat.',
      ),
      p(
        'Penjelasan Nobel 2017 menyebut merokok sebagai salah satu godaan jangka pendek, dan mencatat bahwa pertimbangan seperti ini menjadi dasar banyak negara membatasi alkohol dan obat-obatan. Di Indonesia, Pasal 2 UU Cukai menyebut barang yang konsumsinya perlu dikendalikan sebagai salah satu sifat barang kena cukai, seperti di Pengantar sub-bab 1.4. Cukai bekerja lewat harga, seperti Pengantar Bab 4 dan 5, sedangkan nudge bekerja lewat cara pilihan disajikan. Keduanya alat yang berbeda untuk masalah yang sama.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Ekonomi perilaku sering dibaca sebagai bukti bahwa ilmu ekonomi keliru.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Ekonomi perilaku membuktikan teori ekonomi salah"',
            'Temuannya bertentangan dengan asumsi model',
            'Penjelasan Nobel menyebut Thaler memperluas dan menyempurnakan analisis ekonomi, bukan menggantinya. Model sederhana tetap berguna untuk banyak persoalan',
          ],
          [
            '"Nudge sama dengan memaksa orang"',
            'Pemerintah ikut mengarahkan pilihan',
            'Nudge menjaga kebebasan memilih. Peserta Save More Tomorrow bebas keluar kapan saja',
          ],
          [
            '"Promo selalu menguntungkan pembeli"',
            'Harga memang lebih murah',
            'Promo menggeser titik acuan. Dimas membeli tiga gelas padahal rencananya dua',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan memakai ekonomi perilaku biasanya terjadi saat menyimpulkan terlalu cepat.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyebut setiap pilihan aneh sebagai bias',
            'Istilah bias terdengar ilmiah',
            'Yang penting adalah penyimpangan yang sistematis dan bisa diramalkan, bukan setiap pilihan yang tidak kita pahami',
          ],
          [
            'Menganggap mental accounting selalu merugikan',
            'Contohnya sering berupa kerugian',
            'Penjelasan Nobel mencatat kebiasaan yang sama membantu merencanakan keuangan dan melindungi tabungan',
          ],
          [
            'Mengira titik acuan hanya harga beli',
            'Harga beli paling mudah diingat',
            'Titik acuan bisa juga harga termurah yang ditemukan atau harga coret pada promo',
          ],
        ],
      ),

      references(
        {
          label: 'The Prize in Economic Sciences 2017, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2017/popular-information/',
          source: 'NobelPrize.org',
          note: 'Rasionalitas terbatas, mental accounting, endowment effect, keadilan, kendali diri, dan nudge',
        },
        {
          label: '6.3 Behavioral Economics: An Alternative Framework for Consumer Choice',
          href: 'https://openstax.org/books/principles-economics-3e/pages/6-3-behavioral-economics-an-alternative-framework-for-consumer-choice',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang ekonomi perilaku',
        },
        {
          label:
            'UU No. 39 Tahun 2007 tentang Perubahan atas Undang-Undang Nomor 11 Tahun 1995 tentang Cukai',
          href: 'https://peraturan.bpk.go.id/Details/39962/uu-no-39-tahun-2007',
          source: 'JDIH BPK',
          note: 'Pasal 2 tentang barang yang konsumsinya perlu dikendalikan',
        },
      ),
    ],
  ),
];
