import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Teori dan Aliran Pemikiran Ekonomi — Chapter 5, three lessons.
 *
 * Keynes and the macroeconomic revolution: Keynes and the Great Depression, effective demand and the fate of his
 * consumption law, and the neoclassical synthesis. The General Theory (1936) is still under copyright in the United
 * States, so it is never quoted (K11). Keynes's own words come from two books that are in the public domain and on the
 * PGLAF mirror (K19): The Economic Consequences of the Peace (1919, eBook 15776) and A Tract on Monetary Reform (1923,
 * eBook 65278), each downloaded twice with matching md5. The General Theory itself is described through the University
 * of Cambridge's Faculty history page and the Nobel press releases of 1970, 1972, 1976, 1981, 1985, 1987, 1999, 2004, and
 * 2022, which say what it claimed and what later research did with it.
 *
 * Indonesian links: the Bank Indonesia heritage book on Kediri for the 1930s depression in the Dutch East Indies, the BI
 * money supply report and BPS GDP releases for Keynes's ratio of currency to income, and World Bank API series for
 * household consumption, domestic saving, and the age dependency ratio of Indonesia from 1960 to 2025.
 * plans/jalur-ekonomi/hitung/teori5.py recomputes every result and checks every quotation.
 */
export const lessons: LessonDraft[] = [
  written(
    'keynes-dan-depresi-besar',
    'Keynes dan Depresi Besar',
    17,
    'Riwayat Keynes dari kata pengantarnya sendiri, kue tabungan Eropa sebelum perang dalam buku 1919, teori kuantitas uang dan kalimat terkenal tentang jangka panjang dalam buku 1923, Depresi Besar menurut penjelasan Nobel 2022, buku 1936 yang menurut Universitas Cambridge mengubah kebijakan publik, dan masa malaise di Keresidenan Kediri menurut buku sejarah Bank Indonesia.',
    [
      p(
        'Pada tahun tanam 1932 sampai 1933, tiga belas pabrik gula di Keresidenan Kediri menanam tebu di lahan seluas 12.950 bau. Setahun kemudian luasnya tinggal 4.731 bau. Beberapa pabrik berhenti menanam sama sekali, karyawan dirumahkan, dan uang yang biasa mengalir ke desa sebagai upah dan sewa tanah menghilang. Menurut buku sejarah Bank Indonesia, krisis itu datang dari tempat yang jauh dari Kediri, yaitu jatuhnya harga saham di Wall Street pada 1929. Di sub-bab 2.4, Mill membela hukum Say bahwa kelebihan pasokan secara umum mustahil, kecuali sementara saat krisis komersial. Namun pengangguran besar ini bertahan bertahun-tahun, bukan sementara. Ekonom yang paling keras menggugat keyakinan lama itu adalah John Maynard Keynes.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Buku Keynes tahun 1936, The General Theory of Employment, Interest and Money, belum bebas hak cipta di Amerika Serikat, jadi tidak dikutip. Kata-kata Keynes diambil dari dua bukunya yang sudah menjadi domain publik di mirror resmi Project Gutenberg, yaitu The Economic Consequences of the Peace terbitan 1919 dan A Tract on Monetary Reform terbitan 1923. Isi buku 1936 dijelaskan lewat halaman sejarah Fakultas Ekonomi Universitas Cambridge dan siaran pers Nobel. Kisah Kediri berasal dari buku Seri Sejarah dan Heritage terbitan Bank Indonesia Institute tahun 2022, yang mengutip arsip, surat kabar, dan penelitian zaman itu.',
      ),

      terms(
        {
          term: 'Depresi Besar (Great Depression)',
          meaning:
            'Krisis ekonomi dunia pada dekade 1930-an. Menurut siaran pers Nobel 2022, krisis ekonomi terburuk dalam sejarah modern. Contohnya pabrik gula di Kediri yang berhenti menanam tebu.',
        },
        {
          term: 'malaise',
          meaning:
            'Nama lain untuk krisis ekonomi tahun 1930. Glosarium buku sejarah Bank Indonesia tentang Aceh mengartikannya keadaan lesu dan serba sulit di bidang perekonomian, dengan salah satu dampaknya komoditas ekspor Hindia Belanda merosot tajam. Contohnya harga rata-rata tembakau krosok Kediri yang tercatat 16 pada 1929 dan 9 pada 1931 dalam buku sejarah Bank Indonesia tentang Kediri.',
        },
        {
          term: 'teori kuantitas uang (quantity theory of money)',
          meaning:
            'Teori bahwa tingkat harga naik turun sebanding dengan jumlah uang, selama kebiasaan orang menyimpan uang tidak berubah. Keynes menulisnya sebagai n sama dengan p dikali k. Contohnya jumlah uang kartal yang berlipat dua sehingga harga ikut berlipat dua.',
        },
        {
          term: 'penarikan dana besar-besaran (bank run)',
          meaning:
            'Keadaan ketika banyak penabung menarik uangnya dari bank pada saat yang sama karena takut bank itu bangkrut. Menurut siaran pers Nobel 2022, desas-desus seperti ini bisa menjadi ramalan yang mewujudkan dirinya sendiri. Contohnya antrean nasabah di depan bank yang diisukan akan tutup.',
        },
        {
          term: 'reparasi (reparation)',
          meaning:
            'Ganti rugi perang yang dibebankan kepada pihak yang kalah. Keynes membahasnya dalam Bab V buku 1919. Contohnya pembayaran yang dituntut dari Jerman lewat Perjanjian Versailles.',
        },
        {
          term: 'pengangguran (unemployment)',
          meaning:
            'Orang yang ingin bekerja tetapi tidak mendapat pekerjaan. Keynes menyebutnya di urutan pertama daftar kesulitan yang menurutnya sebagian besar berasal dari tidak stabilnya nilai uang. Contohnya pekerja pabrik gula yang dirumahkan pada 1930-an.',
        },
      ),

      h2('1. Keynes, Cambridge, dan Versailles'),
      p(
        'Menurut halaman sejarah Fakultas Ekonomi Universitas Cambridge, Keynes hidup dari 1883 sampai 1946, menjadi fellow di King’s College, dan merupakan murid Alfred Marshall, tokoh sub-bab 4.3. Di antara dua perang dunia, menurut halaman yang sama, ia menjadi tokoh paling menonjol di fakultas itu dan terus bergerak antara pemikiran akademis dan kebijakan publik.',
      ),
      p(
        'Kebijakan publik itu sudah ia jalani sebelum terkenal sebagai ahli teori. Dalam kata pengantar buku 1919, Keynes menulis tentang dirinya dengan sebutan orang ketiga. Selama perang ia diperbantukan di Kementerian Keuangan Inggris, menjadi wakil resminya di Konferensi Perdamaian Paris sampai 7 Juni 1919, dan duduk sebagai wakil Menteri Keuangan di Dewan Ekonomi Tertinggi.',
      ),
      code(
        'text',
        `
        "He resigned from these positions when it became evident that hope could
        no longer be entertained of substantial modification in the draft Terms
        of Peace."

        Terjemahan penulis:
        "Ia mengundurkan diri dari jabatan-jabatan ini ketika menjadi jelas bahwa
        harapan akan perubahan berarti pada rancangan Syarat Perdamaian tidak
        bisa lagi dipertahankan."
        `,
        {
          caption:
            'Kata pengantar The Economic Consequences of the Peace, Keynes 1919. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Buku itu terdiri dari tujuh bab, dari Eropa sebelum perang, konferensi, perjanjian, dan reparasi, sampai Eropa sesudah perjanjian dan usulan perbaikannya. Keynes menulis bahwa keberatannya terhadap perjanjian itu, atau lebih tepatnya terhadap seluruh kebijakan konferensi atas masalah ekonomi Eropa, bersifat publik dan berdasar fakta yang diketahui seluruh dunia.',
      ),

      h2('2. Kue yang tidak pernah dimakan'),
      p(
        'Bab II buku 1919 memuat gambaran Keynes tentang Eropa sebelum perang yang kelak penting untuk teorinya. Menurut Keynes, masyarakat Eropa diatur sedemikian rupa supaya modal terkumpul sebanyak-banyaknya. Sebagian besar kenaikan pendapatan jatuh ke tangan kelas yang paling kecil kemungkinannya untuk membelanjakannya. Orang kaya baru abad ke-19 lebih menyukai kekuasaan yang diberikan investasi daripada kesenangan konsumsi. Ketimpangan inilah, menurut Keynes, yang memungkinkan rel kereta api di seluruh dunia dibangun.',
      ),
      p(
        'Keynes menyebut sistem ini bergantung pada tipuan ganda. Kaum pekerja menerima keadaan ketika hanya sedikit bagian kue yang mereka hasilkan bersama alam dan pemilik modal bisa mereka sebut milik sendiri. Pemilik modal boleh menyebut bagian terbaik kue itu miliknya, dengan syarat diam-diam bahwa mereka hanya memakan sedikit.',
      ),
      code(
        'text',
        `
        "The duty of "saving" became nine-tenths of virtue and the growth of the
        cake the object of true religion."

        Terjemahan penulis:
        "Kewajiban "menabung" menjadi sembilan per sepuluh kebajikan, dan
        membesarnya kue menjadi tujuan agama yang sejati."
        `,
        {
          caption:
            'Bab II bagian III The Economic Consequences of the Peace, Keynes 1919. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Keynes menambahkan bahwa ia tidak bermaksud meremehkan kebiasaan generasi itu. Kue tersebut sebenarnya sangat kecil dibanding nafsu konsumsi, sehingga tidak ada yang jauh lebih sejahtera bila kue itu dibagi rata. Dalam gambaran ini tabungan dianggap dengan sendirinya berubah menjadi rel kereta api dan pabrik. Pertanyaan yang kelak menjadi pusat makroekonomi adalah apa yang terjadi bila tabungan tidak sampai menjadi investasi.',
      ),

      h2('3. Teori kuantitas uang dan jangka panjang'),
      p(
        'Buku 1923 berangkat dari masalah lain, yaitu nilai uang yang naik turun sesudah perang. Dalam kata pengantarnya Keynes menulis bahwa pengangguran, hidup pekerja yang serba tidak pasti, harapan yang kecewa, tabungan yang tiba-tiba hilang, dan keuntungan tak terduga para spekulan, sebagian besar berasal dari tidak stabilnya ukuran nilai. Buku itu ia persembahkan kepada para pimpinan Bank of England.',
      ),
      p(
        'Di Bab III Keynes menjelaskan teori kuantitas uang. Orang tidak menginginkan sekian lembar uang kertas, tetapi uang yang cukup untuk membayar upah seminggu, tagihan, atau belanja sehari. Bila daya beli yang ingin mereka pegang setara dengan k satuan konsumsi, jumlah uang beredar n, dan harga satu satuan konsumsi p, maka n sama dengan p dikali k. Selama k tidak berubah, jumlah uang dan tingkat harga naik turun bersama. Keynes mencatat bahwa ia mengikuti cara Pigou dan Marshall, bukan cara Irving Fisher, dan ia mengutip Marshall langsung.',
      ),
      code(
        'text',
        `
        "In every state of society there is some fraction of their income which
        people find it worth while to keep in the form of currency; it may be a
        fifth, or a tenth, or a twentieth."

        Terjemahan penulis:
        "Dalam setiap keadaan masyarakat ada bagian tertentu dari pendapatan yang
        dianggap orang layak disimpan dalam bentuk uang tunai, mungkin seperlima,
        sepersepuluh, atau seperdua puluh."
        `,
        {
          caption:
            'Marshall dalam Money, Credit, and Commerce, dikutip Keynes di Bab III A Tract on Monetary Reform. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Keynes menyebut teori ini mendasar dan kesesuaiannya dengan fakta tidak perlu dipertanyakan. Yang ia tolak adalah cara sebagian penganutnya memakainya, seolah perubahan jumlah uang tidak pernah mengubah kebiasaan orang dan bank. Dalam jangka panjang, menurut Keynes, kesimpulan itu mungkin benar. Lalu ia menulis kalimat yang paling sering dikutip dari bukunya.',
      ),
      code(
        'text',
        `
        "But this long run is a misleading guide to current affairs. In the long
        run we are all dead. Economists set themselves too easy, too useless a
        task if in tempestuous seasons they can only tell us that when the storm
        is long past the ocean is flat again."

        Terjemahan penulis:
        "Namun jangka panjang ini adalah penuntun yang menyesatkan untuk urusan
        sekarang. Dalam jangka panjang kita semua sudah mati. Para ekonom
        memberi diri mereka tugas yang terlalu mudah dan terlalu tidak berguna
        bila di musim badai mereka hanya bisa mengatakan bahwa ketika badai
        sudah lama berlalu, laut akan tenang kembali."
        `,
        {
          caption:
            'Bab III A Tract on Monetary Reform, Keynes 1923. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Konteks ini penting. Keynes tidak sedang mengatakan bahwa masa depan tidak penting. Ia mengkritik ekonom yang puas dengan kesimpulan jangka panjang ketika orang sedang menderita sekarang. Pembedaan jangka pendek dan jangka panjang ini kamu temui di Makroekonomi Bab 5, dalam bentuk kurva penawaran agregat jangka pendek dan jangka panjang.',
      ),

      h2('4. Depresi Besar'),
      p(
        'Enam tahun sesudah buku itu, badai yang dimaksud Keynes datang. Menurut buku sejarah Bank Indonesia tentang Kediri, krisis bermula dari jatuhnya harga saham di Wall Street pada 1929 dan memicu penurunan drastis harga komoditas di pasar internasional, lalu diikuti tahun-tahun depresi sepanjang 1930-an. Siaran pers Nobel 2022 menyebut Depresi Besar sebagai krisis ekonomi terburuk dalam sejarah modern.',
      ),
      code(
        'text',
        `
        "Among other things, he showed how bank runs were a decisive factor in
        the crisis becoming so deep and prolonged."

        Terjemahan penulis:
        "Antara lain, ia menunjukkan bagaimana penarikan dana besar-besaran dari
        bank menjadi faktor yang menentukan sehingga krisis itu begitu dalam dan
        berlangsung lama."
        `,
        {
          caption:
            'Siaran pers Nobel Ekonomi 2022 tentang Ben Bernanke. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Siaran pers yang sama menjelaskan mekanismenya. Ketika bank runtuh, informasi berharga tentang para peminjam ikut hilang dan tidak bisa dibangun kembali dengan cepat, sehingga kemampuan masyarakat menyalurkan tabungan ke investasi yang produktif sangat berkurang. Inilah keadaan ketika tabungan ada, tetapi tidak sampai menjadi investasi.',
      ),

      h2('5. Buku 1936'),
      p(
        'Menurut halaman sejarah Fakultas Ekonomi Cambridge, analisis Keynes tentang peran kebijakan moneter dan fiskal dalam menentukan tingkat kesempatan kerja dalam The General Theory of Employment, Interest and Money meletakkan dasar makroekonomi Keynesian, yang mengubah pembuatan kebijakan publik sesudah Perang Dunia II. Halaman yang sama mencatat bahwa gagasan Keynes berkembang lewat gagasan dan kritik rekan-rekannya di Cambridge, terutama Richard Kahn dan Piero Sraffa, dalam seminar informal yang disebut Circus. Kahn, menurut halaman itu, dikenal lewat teori pengganda.',
      ),
      p(
        'Siaran pers Nobel 2004 menyebut bahwa sampai dekade 1970-an, warisan Keynes dan Depresi Besar mendominasi penelitian tentang siklus bisnis dan kebijakan stabilisasi. Sub-bab 5.4 Makroekonomi sudah memakai alat-alat utama buku itu, yaitu hukum Keynes, upah yang kaku, dan pengganda. Sub-bab 5.2 berikutnya membahas satu klaim buku itu yang paling jelas bisa diuji dengan data, yaitu hubungan konsumsi dengan pendapatan.',
      ),
      table(
        ['Tahun', 'Karya Keynes', 'Pokok yang dibahas di sub-bab ini'],
        [
          [
            '1919',
            'The Economic Consequences of the Peace',
            'Kritik Perjanjian Versailles dan kue tabungan Eropa sebelum perang',
          ],
          ['1923', 'A Tract on Monetary Reform', 'Teori kuantitas uang dan jangka panjang'],
          [
            '1936',
            'The General Theory of Employment, Interest and Money',
            'Kebijakan moneter dan fiskal untuk kesempatan kerja, dibaca lewat Cambridge dan Nobel',
          ],
        ],
        'Tiga buku Keynes dalam sub-bab ini. Dua yang pertama dikutip langsung, yang ketiga tidak karena hak ciptanya.',
      ),

      h2('Coba sendiri'),
      p(
        'Keynes menulis pada 1923 bahwa dalam keadaan modern, uang beredar normalnya sekitar sepersepuluh sampai seperlimabelas pendapatan nasional. Periksa angka itu untuk Indonesia. Menurut laporan uang beredar Bank Indonesia, uang kartal di luar bank umum dan BPR pada September 2026 sebesar Rp1.233,7 triliun. Menurut BPS, PDB atas dasar harga berlaku triwulan I, II, dan III 2026 sebesar Rp6.187,2 triliun, Rp6.552,1 triliun, dan Rp6.741,0 triliun. Perkirakan PDB setahun dari rata-rata ketiganya, lalu hitung perbandingannya.',
      ),
      code(
        'text',
        `
        PDB tiga triwulan     6.187,2 + 6.552,1 + 6.741,0 = 19.480,3 triliun
        perkiraan setahun     19.480,3 ÷ 3 × 4 = 25.973,7 triliun

        uang kartal ÷ PDB     1.233,7 ÷ 25.973,7 × 100 = 4,75 persen
        kira-kira             1 bagian dari 21,05 bagian

        pemeriksa silang      1.214,8 ÷ 23.821,1 × 100 = 5,10 persen
        (uang kartal Desember 2025 dan PDB resmi 2025)

        batas Keynes 1923     1 ÷ 10 = 10 persen   1 ÷ 15 = 6,67 persen
        `,
        {
          caption:
            'Jawaban Coba sendiri. PDB setahun 2026 adalah perkiraan dari tiga triwulan, bukan angka resmi BPS. Pemeriksa silang memakai posisi Desember 2025 dari lampiran laporan yang sama dan PDB 2025 dari BPS.',
        },
      ),
      p(
        'Pemeriksa silang dengan posisi Desember 2025 dan PDB resmi 2025 memberi 5,10 persen, dekat dengan perkiraan tadi. Uang kartal di Indonesia hanya sekitar 5 persen pendapatan setahun, jauh di bawah sepersepuluh sampai seperlimabelas yang disebut Keynes seabad lalu. Itulah maksud Keynes bahwa k bergantung pada kebiasaan. Bagian lain daya beli disimpan sebagai simpanan di bank, yang dalam persamaan lengkap Keynes masuk lewat k aksen dan cadangan bank r, bukan lewat uang tunai.',
      ),

      h2('Rangkuman'),
      ul(
        'Keynes, murid Marshall dan fellow King’s College, mundur dari delegasi Inggris di Paris pada 1919 dan menulis kritik atas Perjanjian Versailles.',
        'Dalam buku 1919 ia menggambarkan Eropa sebelum perang sebagai masyarakat yang memuja tabungan, dengan kue yang terus membesar tetapi tidak pernah dimakan.',
        'Dalam buku 1923 ia menerima teori kuantitas uang untuk jangka panjang, tetapi menolak menjadikan jangka panjang penuntun urusan sekarang.',
        'Menurut penjelasan Nobel 2022, Depresi Besar adalah krisis terburuk dalam sejarah modern dan runtuhnya bank membuatnya dalam dan lama.',
        'Buku 1936 meletakkan dasar makroekonomi Keynesian lewat analisis kebijakan moneter dan fiskal untuk kesempatan kerja, dan dikembangkan bersama Kahn dan Sraffa.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Buku sejarah Bank Indonesia tentang Kediri memperlihatkan Depresi Besar dari dekat. Menurut buku itu, 80 persen gula Jawa dijual ke pasar internasional dan hanya 20 persen diserap pasar dalam negeri. Ketika harga gula jatuh, industri gula justru menaikkan produksi supaya pendapatannya tetap tinggi, padahal negara-negara pembeli satu per satu membatasi impor gula. Gula menumpuk di gudang. Pemerintah kolonial lalu mengadopsi Chadbourne Plan, yang mengurangi area tebu 17,5 persen per tahun, dan mewajibkan izin untuk ekspor gula sejak Mei 1931. Buku itu menyebut tahun adopsinya 1930 di satu bagian dan 1931 di bagian lain, jadi tahun pastinya perlu dicek ke sumber lain sebelum dikutip.',
      ),
      p(
        'Menurut total tabel di buku itu, luas tanam tebu tiga belas pabrik di Keresidenan Kediri turun dari 12.950,257 bau pada 1932 sampai 1933 menjadi 4.731,104 bau pada 1933 sampai 1934, atau berkurang 63,47 persen. Bila baris-baris pabriknya dijumlahkan sendiri, hasilnya 12.947,276 dan 4.728,603 bau, sedikit di bawah total tabel, tetapi penurunannya tetap sekitar 63 persen. Menurut Sumitro Djojohadikusumo yang dikutip buku itu, upah yang dibayarkan industri gula di seluruh Jawa pada 1936 tinggal 7 persen dari jumlah tahun 1928. Pada 1938 baru sebelas dari dua puluh pabrik gula Kediri yang kembali beroperasi.',
      ),
      p(
        'Pemerintah kolonial juga turun tangan. Menurut buku itu, krisis memaksa pemerintah meninggalkan kebijakan ekonomi bebas. Departemen Urusan Ekonomi didirikan dengan keputusan 22 Desember 1933, dengan harapan bisa membelokkan arah spiral yang menurun. Bantuan juga disalurkan kepada para penganggur.',
      ),
      table(
        [
          'Golongan',
          'Penganggur yang dibantu',
          'Bantuan dalam gulden',
          'Bantuan per orang dalam gulden',
        ],
        [
          ['Eropa', '1.026', '378.518', '368,93'],
          ['Pribumi', '1.946', '117.829', '60,55'],
          ['Timur Asing', '362', '55.626', '153,66'],
          ['Jumlah', '3.334', '551.972 menurut buku, 551.973 bila dijumlahkan', '165,56'],
        ],
        'Penganggur terdaftar yang dibantu Komite Pengangguran Daerah di Provinsi Jawa Timur per 31 Desember 1934, menurut buku sejarah Bank Indonesia tentang Kediri yang mengutip Indisch Verslag 1935. Kolom per orang dihitung penulis materi ini.',
      ),
      p(
        'Seorang penganggur Eropa menerima rata-rata 368,93 gulden, sekitar enam kali lipat penganggur pribumi yang menerima 60,55 gulden. Angka ini menunjukkan bahwa kebijakan melawan depresi pun dijalankan di dalam tatanan kolonial yang timpang. Perhatikan juga baris jumlahnya. Ketiga angka bantuan bila dijumlahkan memberi 551.973 gulden, satu gulden lebih banyak daripada total yang ditulis buku. Selisih sekecil ini kemungkinan berasal dari pembulatan di sumber aslinya, tetapi pembaca yang teliti tetap mencatatnya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kalimat-kalimat Keynes sering dikutip lepas dari konteksnya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Keynes berkata masa depan tidak penting karena kita semua akan mati"',
            'Kalimat dalam jangka panjang kita semua sudah mati sering dikutip sendirian',
            'Kalimat itu muncul dalam pembahasan teori kuantitas uang, untuk mengkritik ekonom yang hanya bisa berkata laut akan tenang sesudah badai berlalu',
          ],
          [
            '"Keynes menganggap menabung itu buruk"',
            'Teorinya menekankan belanja',
            'Dalam buku 1919 Keynes menulis bahwa ia tidak bermaksud meremehkan kebiasaan menabung generasi sebelum perang, yang menurutnya membangun rel kereta api dunia',
          ],
          [
            '"Depresi Besar hanya krisis Amerika"',
            'Krisis bermula dari jatuhnya saham di Wall Street',
            'Menurut buku sejarah Bank Indonesia, krisis itu menghantam Hindia Belanda secara penuh pada 1930-an, dan industri gula yang menjual 80 persen hasilnya ke luar negeri paling menderita',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan saat membaca angka dari masa depresi dan dari teori kuantitas biasanya terjadi pada satuan dan periode.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membaca turunnya luas tanam tebu 63,47 persen sebagai turunnya produksi gula',
            'Tebu adalah bahan gula',
            'Angka itu luas tanam dalam bau. Produksi gula pabrik yang masih beroperasi bisa berubah dengan persentase yang berbeda',
          ],
          [
            'Membagi posisi uang kartal Oktober 2026 dengan PDB tahun 2025',
            'Keduanya angka terbaru yang tersedia',
            'Uang kartal adalah posisi pada satu tanggal dan PDB adalah aliran selama setahun, jadi periodenya harus berdekatan. Coba sendiri memakai posisi September 2026 dengan PDB tiga triwulan pertama 2026, dan posisi Desember 2025 dengan PDB 2025',
          ],
          [
            'Menyalin total dari tabel sumber tanpa menjumlahkan sendiri',
            'Angka di buku resmi terasa pasti benar',
            'Rincian bantuan penganggur Jawa Timur 1934 berjumlah 551.973 gulden, sedangkan buku menulis 551.972 gulden',
          ],
        ],
      ),

      references(
        {
          label: 'The Economic Consequences of the Peace',
          href: 'https://gutenberg.pglaf.org/1/5/7/7/15776/15776-0.txt',
          source: 'John Maynard Keynes 1919, Project Gutenberg eBook 15776, mirror PGLAF',
          note: 'Kata pengantar dan Bab II bagian III tentang psikologi masyarakat',
        },
        {
          label: 'A Tract on Monetary Reform',
          href: 'https://gutenberg.pglaf.org/6/5/2/7/65278/65278-0.txt',
          source:
            'John Maynard Keynes, Macmillan 1923, Project Gutenberg eBook 65278, mirror PGLAF',
          note: 'Kata pengantar dan Bab III tentang teori kuantitas uang',
        },
        {
          label: 'History of the Faculty of Economics',
          href: 'https://www.econ.cam.ac.uk/about/history',
          source: 'Faculty of Economics, University of Cambridge',
          note: 'Keynes, The General Theory, Kahn, Sraffa, dan Circus',
        },
        {
          label: 'The Prize in Economic Sciences 2022, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2022/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 2022',
          note: 'Bernanke dan Depresi Besar',
        },
        {
          label:
            'Membangun Kemakmuran di Pedalaman, Bank Indonesia dalam Perkembangan Ekonomi Kediri',
          href: 'https://www.bi.go.id/id/bi-institute/publikasi/Documents/Buku_Seri_Sejarah_Heritage_KPw_BI_Kediri.pdf',
          source: 'Bank Indonesia Institute, Seri Buku Sejarah dan Heritage, 2022',
          note: 'Perekonomian Kediri pada era depresi dan intervensi di masa depresi',
        },
        {
          label:
            'Mendukung Pertumbuhan Ekonomi di Daerah Modal, Bank Indonesia dalam Dinamika Perekonomian Aceh',
          href: 'https://www.bi.go.id/id/bi-institute/publikasi/Documents/Buku_Seri_Sejarah_Heritage_Aceh.pdf',
          source: 'Bank Indonesia Institute',
          note: 'Glosarium, arti kata malaise',
        },
        {
          label: 'Uang Beredar (M2)',
          href: 'https://www.bi.go.id/id/publikasi/laporan/Documents/M2-Oktober-2026.pdf',
          source: 'Bank Indonesia, laporan Oktober 2026',
          note: 'Uang kartal di luar bank umum dan BPR September 2026',
        },
        {
          label: 'Ekonomi Indonesia Triwulan III-2026 Tumbuh 5,47 Persen (Y-on-Y)',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169700/ekonomi-indonesia-triwulan-iii-2026-tumbuh-5-47-persen--y-on-y-.html',
          source: 'Badan Pusat Statistik, BRS No. 111/11/Th. XXIX',
          note: 'PDB atas dasar harga berlaku triwulan II dan III 2026',
        },
        {
          label: 'Berita Resmi Statistik',
          href: 'https://www.bps.go.id/id/pressrelease?keyword=pertumbuhan',
          source: 'Badan Pusat Statistik',
          note: 'Ringkasan rilis Ekonomi Indonesia Triwulan I-2026 dengan PDB atas dasar harga berlaku triwulan I 2026',
        },
        {
          label: 'Ekonomi Indonesia Tahun 2025 Tumbuh 5,11 Persen',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/05/169697/ekonomi-indonesia-tahun-2025-tumbuh-5-11-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'PDB 2025 atas dasar harga berlaku untuk pemeriksa silang',
        },
      ),
    ],
  ),

  written(
    'permintaan-efektif',
    'Permintaan Efektif dan Hukum Konsumsi Keynes',
    13,
    'Dari keyakinan Jevons bahwa tabungan selalu dipakai bank sampai pandangan Keynesian bahwa naik turunnya perekonomian terutama datang dari permintaan. Hukum psikologis konsumsi Keynes menurut siaran pers Nobel 1985, bantahan Kuznets, jawaban Friedman dan Modigliani, upah kaku menurut Tobin, pengganda Kahn dan akselerator Samuelson, lalu porsi konsumsi rumah tangga Indonesia 1960 sampai 2025 dari data Bank Dunia.',
    [
      p(
        'Pada 1878 Jevons menulis di buku ringkasnya bahwa anjuran untuk belanja demi menggerakkan perdagangan adalah kekeliruan. Orang kaya yang menabung, menurutnya, tetap mempekerjakan orang lain, karena uangnya disimpan di bank dan bank meminjamkannya lagi kepada pedagang, pemilik pabrik, dan pembangun. Menabung hanya mengubah jenis pekerjaan, bukan jumlahnya. Hampir enam puluh tahun kemudian, di tengah jutaan penganggur, pertanyaan itu dibuka lagi. Bagaimana bila tabungan tidak dipinjam dan tidak dibelanjakan siapa pun?',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Pandangan Jevons dikutip dari buku ringkasnya yang sudah dipakai di Bab 4. Isi teori Keynes tahun 1936 dan perkembangannya dibaca dari siaran pers Nobel 1970, 1981, dan 1985, penjelasan populer Nobel 2004, serta halaman sejarah Fakultas Ekonomi Cambridge. Data Indonesia berasal dari API Bank Dunia yang diperbarui 11 November 2026.',
      ),

      terms(
        {
          term: 'permintaan efektif (effective demand)',
          meaning:
            'Belanja yang benar-benar dilakukan dan didukung daya beli, bukan sekadar keinginan. Dalam pandangan Keynesian, saat banyak pekerja dan mesin menganggur, besarnya belanja inilah yang menentukan berapa banyak yang diproduksi. Contohnya pabrik yang menambah giliran kerja hanya bila pesanan bertambah.',
        },
        {
          term: 'hukum psikologis konsumsi (psychological law of consumption)',
          meaning:
            'Rumusan Keynes, menurut siaran pers Nobel 1985, bahwa rumah tangga menambah konsumsi ketika pendapatannya naik, tetapi tidak sebanyak kenaikan pendapatannya. Contohnya keluarga yang pendapatannya naik Rp1.000.000 dan konsumsinya naik Rp600.000.',
        },
        {
          term: 'pendapatan permanen (permanent income)',
          meaning:
            'Bagian pendapatan yang dianggap seseorang akan terus diterima, berbeda dari bagian sementara. Menurut siaran pers Nobel 1985, Friedman pada 1957 berpendapat bagian permanen inilah yang menentukan konsumsi dan tabungan. Contohnya gaji bulanan, berbeda dari bonus sekali bayar.',
        },
        {
          term: 'data penampang lintang (cross-section data)',
          meaning:
            'Data banyak rumah tangga atau negara pada satu waktu yang sama, berbeda dari data satu negara sepanjang waktu. Menurut siaran pers Nobel 1985, Friedman menilai hukum Keynes keliru karena diturunkan dari data semacam ini. Contohnya tabel Susenas per golongan pengeluaran di sub-bab 4.1.',
        },
        {
          term: 'pengganda (multiplier)',
          meaning:
            'Kelipatan kenaikan pendapatan nasional akibat tambahan belanja awal, karena belanja satu orang menjadi pendapatan orang lain. Halaman sejarah Fakultas Ekonomi Cambridge mengaitkan teorinya dengan Richard Kahn. Contohnya tambahan belanja Rp100 miliar yang menaikkan pendapatan lebih dari Rp100 miliar di sub-bab 5.4 Makroekonomi.',
        },
        {
          term: 'akselerator (accelerator)',
          meaning:
            'Gagasan bahwa investasi bergantung pada perubahan produksi, bukan pada tingkat produksinya. Bila penjualan naik cepat, perusahaan menambah mesin, dan bila kenaikannya melambat, pembelian mesin bisa turun walaupun penjualan masih naik. Contohnya kedai yang membeli mesin espreso kedua hanya saat pelanggannya terus bertambah.',
        },
      ),

      h2('1. Tabungan menurut Jevons dan Mill'),
      code(
        'text',
        `
        "If he saves up his money he probably puts it into a bank; but the banker
        does not keep it idle."

        Terjemahan penulis:
        "Bila ia menabung uangnya, kemungkinan besar ia menaruhnya di bank, tetapi
        bankir tidak membiarkan uang itu menganggur."
        `,
        {
          caption:
            'Bab II Political Economy, Jevons, bagian 14. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Jevons, ketika orang kaya memutuskan cara membelanjakan uangnya, yang ia putuskan bukan berapa banyak pekerja yang akan bekerja, melainkan pekerjaan jenis apa yang mereka lakukan. Pesta dansa yang mewah menambah penjahit dan pembuat kue, sedangkan rel kereta api baru menambah insinyur dan pekerja besi. Pandangan ini sejalan dengan hukum Say di Bab 2. Mill, di sub-bab 2.4, sudah memberi satu pengecualian, yaitu krisis komersial ketika setiap orang enggan melepas uang tunainya.',
      ),

      h2('2. Permintaan sebagai sumber naik turun'),
      p(
        'Keynes menjadikan pengecualian itu pusat teorinya. Penjelasan populer Nobel 2004 merangkum akibatnya pada ilmu ekonomi.',
      ),
      code(
        'text',
        `
        "Economists regarded macroeconomic fluctuations as due primarily to
        variations in demand, for example in firms' investments and households'
        consumption."

        Terjemahan penulis:
        "Para ekonom memandang naik turunnya perekonomian terutama sebagai akibat
        perubahan permintaan, misalnya pada investasi perusahaan dan konsumsi
        rumah tangga."
        `,
        {
          caption:
            'Penjelasan populer Nobel Ekonomi 2004, tentang masa sampai dekade 1970-an. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut penjelasan yang sama, analisis kebijakan ekonomi pada masa itu berpusat pada kebijakan moneter dan fiskal apa yang harus dijalankan untuk mengimbangi guncangan permintaan. Bila konsumsi dan investasi turun, pemerintah bisa menambah belanja atau bank sentral menurunkan suku bunga. Sub-bab 5.4 Makroekonomi sudah menjelaskan hukum Keynes, yaitu bahwa saat banyak sumber daya menganggur permintaan menciptakan penawarannya sendiri, kebalikan hukum Say.',
      ),
      p(
        'Siaran pers Nobel 1981 untuk James Tobin menjelaskan mengapa perubahan permintaan bisa menimbulkan pengangguran, bukan sekadar perubahan harga.',
      ),
      code(
        'text',
        `
        "Owing to rigid wages in the short run, changes in demand on the
        commodity and labor markets lead to variations in employment rather
        than changes in price level and the inflation rate."

        Terjemahan penulis:
        "Karena upah kaku dalam jangka pendek, perubahan permintaan di pasar
        barang dan pasar tenaga kerja menimbulkan naik turunnya kesempatan
        kerja, bukan perubahan tingkat harga dan laju inflasi."
        `,
        {
          caption:
            'Siaran pers Nobel Ekonomi 1981 tentang James Tobin. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),

      h2('3. Hukum psikologis konsumsi'),
      p(
        'Siaran pers Nobel 1985 untuk Franco Modigliani membuka penjelasannya dengan salah satu batu penjuru teori umum Keynes yang diterbitkan pada 1936, yaitu hubungan antara konsumsi dan pendapatan nasional.',
      ),
      code(
        'text',
        `
        "According to Keynes, it is a "psychological law" that "households
        increase their consumption as their income increases, but not as much
        as their income increases"."

        Terjemahan penulis:
        "Menurut Keynes, merupakan "hukum psikologis" bahwa "rumah tangga
        menambah konsumsinya ketika pendapatannya naik, tetapi tidak sebanyak
        kenaikan pendapatannya"."
        `,
        {
          caption:
            'Siaran pers Nobel Ekonomi 1985. Kalimat dalam tanda kutip kedua adalah rumusan siaran pers itu, bukan kutipan dari buku Keynes. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Siaran pers yang sama menarik akibatnya. Bila hukum ini berlaku, bagian pendapatan nasional yang ditabung akan naik selama perekonomian tumbuh. Semakin kaya sebuah negara, semakin kecil bagian pendapatannya yang dibelanjakan untuk konsumsi. Menurut siaran pers itu, teori tabungan Keynes umumnya diterima para ekonom sezamannya.',
      ),

      h2('4. Bantahan Kuznets dan dua jawabannya'),
      p(
        'Masalah datang dari data. Menurut siaran pers Nobel 1985, pada 1942 Simon Kuznets menunjukkan bahwa di Amerika Serikat perbandingan tabungan terhadap pendapatan dalam jangka panjang tidak naik sepanjang waktu. Paradoks ini menjadi bahan banyak penelitian, sampai Milton Friedman pada 1957 merumuskan hipotesis pendapatan permanen. Menurut Friedman, pendapatan terdiri dari bagian permanen dan bagian sementara, dan bagian permanenlah yang menentukan konsumsi. Ia menilai hukum Keynes keliru karena diturunkan dari data penampang lintang tentang pendapatan total, bukan pendapatan permanen.',
      ),
      p(
        'Siaran pers itu juga mencatat bahwa tiga tahun sebelum Friedman, Modigliani bersama muridnya Richard Brumberg sudah mengajukan hipotesis siklus hidup. Bedanya terletak pada panjang masa perencanaan. Pada Friedman masa itu tak terbatas, sehingga orang menabung juga untuk keturunannya. Pada Modigliani dan Brumberg masa itu terbatas, sehingga orang menabung untuk dirinya sendiri, terutama untuk hari tua. Sub-bab 5.3 membahasnya lebih jauh.',
      ),
      table(
        ['Tokoh dan tahun', 'Klaim tentang konsumsi', 'Akibat untuk tabungan nasional'],
        [
          [
            'Keynes, 1936',
            'Konsumsi naik ketika pendapatan naik, tetapi tidak sebanyak pendapatan',
            'Porsi tabungan naik selama perekonomian tumbuh',
          ],
          [
            'Kuznets, 1942',
            'Data Amerika jangka panjang',
            'Porsi tabungan tidak naik sepanjang waktu',
          ],
          [
            'Modigliani dan Brumberg, tiga tahun sebelum Friedman',
            'Orang meratakan konsumsi sepanjang hidupnya',
            'Tabungan agregat terutama bergantung pada laju pertumbuhan dan susunan umur penduduk',
          ],
          [
            'Friedman, 1957',
            'Konsumsi ditentukan pendapatan permanen',
            'Porsi tabungan jangka panjang tetap',
          ],
        ],
        'Perdebatan tentang hukum konsumsi Keynes menurut siaran pers Nobel Ekonomi 1985.',
      ),

      h2('5. Pengganda dan akselerator'),
      p(
        'Hukum konsumsi Keynes memberi bahan untuk pengganda. Karena rumah tangga membelanjakan sebagian tambahan pendapatannya, tambahan belanja awal menjadi pendapatan orang lain, yang membelanjakan sebagian lagi, dan seterusnya. Halaman sejarah Fakultas Ekonomi Cambridge menyebut Richard Kahn dengan teori pengganda, dan menyebutnya salah satu rekan yang gagasan dan kritiknya membentuk perkembangan pemikiran Keynes. Rumus pengganda dan kebocorannya lewat pajak dan impor ada di sub-bab 5.4 Makroekonomi.',
      ),
      p(
        'Pidato penyerahan Nobel 1970 untuk Paul Samuelson menyebut salah satu sumbangannya adalah menjelaskan siklus bisnis dengan model gabungan pengganda dan akselerator. Pengganda menjelaskan bagaimana tambahan investasi menaikkan pendapatan. Akselerator menjelaskan sebaliknya, bahwa investasi bergantung pada perubahan pendapatan. Bila keduanya digabung, kenaikan bisa memperkuat dirinya sendiri, dan perlambatan kecil bisa berubah menjadi penurunan. Inilah salah satu cara menjelaskan mengapa perekonomian naik turun tanpa harus ada guncangan baru setiap kali.',
      ),

      h2('Coba sendiri'),
      p(
        'Dimas di dunia Kopi Pagi, dalam ilustrasi ini, berpendapatan Rp4.000.000 sebulan dan membelanjakan Rp3.600.000. Setelah naik jabatan, pendapatannya Rp5.000.000 dan belanjanya Rp4.200.000. Hitung bagian pendapatan yang ia belanjakan sebelum dan sesudah naik jabatan, lalu bagian tambahan pendapatan yang ia belanjakan. Apakah Dimas mengikuti hukum psikologis Keynes?',
      ),
      code(
        'text',
        `
        sebelum   3.600.000 ÷ 4.000.000 = 0,90
        sesudah   4.200.000 ÷ 5.000.000 = 0,84

        tambahan konsumsi     4.200.000 - 3.600.000 = 600.000
        tambahan pendapatan   5.000.000 - 4.000.000 = 1.000.000
        bagian tambahan       600.000 ÷ 1.000.000 = 0,60

        pengganda sederhana   1 ÷ (1 - 0,60) = 2,5
        `,
        {
          caption: 'Jawaban Coba sendiri. Semua angka rupiah adalah ilustrasi penulis materi ini.',
        },
      ),
      p(
        'Dimas menambah konsumsinya Rp600.000 dari tambahan pendapatan Rp1.000.000, jadi konsumsinya naik tetapi tidak sebanyak pendapatannya. Bagian pendapatan yang ia belanjakan turun dari 0,90 ke 0,84, persis akibat yang ditarik siaran pers Nobel 1985. Angka 0,60 adalah kecenderungan mengonsumsi marjinal di sub-bab 5.4 Makroekonomi, dan pengganda sederhananya 2,5. Pertanyaan Friedman tetap berlaku. Bila kenaikan itu ternyata bonus sekali bayar, apakah Dimas akan berbelanja sebanyak itu?',
      ),

      h2('Rangkuman'),
      ul(
        'Jevons yakin tabungan selalu dipinjamkan bank dan menabung hanya mengubah jenis pekerjaan, bentuk sederhana hukum Say.',
        'Sampai dekade 1970-an, menurut penjelasan Nobel 2004, para ekonom memandang naik turunnya perekonomian terutama sebagai akibat perubahan permintaan.',
        'Menurut siaran pers Nobel 1981, upah yang kaku dalam jangka pendek membuat perubahan permintaan mengubah kesempatan kerja, bukan hanya harga.',
        'Hukum psikologis Keynes meramalkan porsi tabungan naik selama pertumbuhan, tetapi Kuznets menemukan porsi itu tidak naik di Amerika dalam jangka panjang.',
        'Friedman dengan pendapatan permanen dan Modigliani dengan siklus hidup menjelaskan perbedaan antara data penampang lintang dan data jangka panjang.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Bagaimana dengan Indonesia? Bank Dunia mencatat pengeluaran konsumsi rumah tangga dan lembaga nirlaba yang melayani rumah tangga sebagai persen PDB sejak 1960. Bila hukum Keynes berlaku sepanjang waktu, porsi ini mestinya terus turun selama PDB per kapita naik. Bila Kuznets benar untuk Indonesia, porsi ini mestinya stabil.',
      ),
      table(
        [
          'Periode',
          'Rata-rata porsi konsumsi rumah tangga, persen PDB',
          'PDB per kapita awal dan akhir periode, dolar AS konstan 2015',
        ],
        [
          ['1960 sampai 1969', '86,89', '598 dan 638'],
          ['1970 sampai 1979', '70,10', '668 dan 990'],
          ['1980 sampai 1989', '62,82', '1.062 dan 1.397'],
          ['1990 sampai 1999', '63,61', '1.471 dan 1.768'],
          ['2000 sampai 2009', '63,72', '1.828 dan 2.546'],
          ['2010 sampai 2019', '56,95', '2.671 dan 3.851'],
          ['2020 sampai 2025', '55,45', '3.739 dan 4.555'],
        ],
        'Dihitung dari seri NE.CON.PRVT.ZS dan NY.GDP.PCAP.KD API Bank Dunia untuk Indonesia, diperbarui 11 November 2026.',
      ),
      image(
        '/images/ekonomi/konsumsi-rumah-tangga-indonesia.png',
        'Diagram garis porsi konsumsi rumah tangga Indonesia dalam persen PDB dari 1960 sampai 2025. Garis biru turun tajam dari sekitar 80 sampai 96 persen di dekade 1960-an ke sekitar 60 persen pada 1980, lalu naik turun di kisaran 58 sampai 70 persen sampai akhir 2000-an dengan lonjakan ke 73,94 persen pada 1999, kemudian turun ke sekitar 55 persen sejak 2010-an.',
        640,
        440,
        'Data API Bank Dunia, digambar dengan matplotlib.',
      ),
      p(
        'Hasilnya tidak memihak salah satu teori secara penuh. Dari 1960-an ke 1980-an porsinya turun tajam dari 86,89 ke 62,82 persen, mirip ramalan Keynes. Namun selama tiga dekade berikutnya, ketika PDB per kapita naik dari 1.062 ke 2.546 dolar, rata-rata porsinya hampir tidak bergerak di sekitar 63 persen, mirip temuan Kuznets. Sesudah 2010 porsinya turun lagi ke sekitar 55 persen. Perhatikan juga tahun krisis. Porsi konsumsi naik dari 61,68 persen pada 1997 ke 67,78 persen pada 1998 dan 73,94 persen pada 1999, sementara PDB per kapita riil turun dari 2.082 ke 1.768 dolar. Rumah tangga tidak memangkas konsumsinya secepat turunnya pendapatan. Pola ini cocok dengan gagasan Friedman dan Modigliani bahwa orang meratakan konsumsinya, tetapi data agregat seperti ini tidak bisa membuktikannya sendirian.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Teori Keynes sering diringkas menjadi slogan belanja.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Keynes sendiri yang menemukan pengganda"',
            'Pengganda menjadi alat utama kebijakan Keynesian',
            'Halaman sejarah Fakultas Ekonomi Cambridge mengaitkan teori pengganda dengan Richard Kahn, rekan Keynes',
          ],
          [
            '"Hukum konsumsi Keynes sudah terbukti salah"',
            'Kuznets menemukan porsi tabungan Amerika tidak naik',
            'Menurut siaran pers Nobel 1985, Friedman dan Modigliani menjelaskan perbedaan itu lewat pendapatan permanen dan siklus hidup, dan hubungan konsumsi dengan pendapatan tetap dipakai, misalnya dalam pengganda',
          ],
          [
            '"Menurut Keynes, makin banyak belanja selalu makin baik"',
            'Teorinya menekankan permintaan',
            'Pandangan Keynesian menyasar keadaan ketika banyak pekerja dan mesin menganggur. Sub-bab 5.4 Makroekonomi menunjukkan hukum Keynes paling cocok jauh di bawah PDB potensial, sedangkan hukum Say paling cocok di penawaran agregat jangka panjang',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca hukum konsumsi biasanya terjadi pada perbandingan yang dipakai.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyamakan bagian pendapatan yang dibelanjakan dengan bagian tambahan pendapatan yang dibelanjakan',
            'Keduanya pecahan dari konsumsi dan pendapatan',
            'Pada Dimas bagian keseluruhannya 0,84, sedangkan bagian tambahannya 0,60. Pengganda memakai yang kedua',
          ],
          [
            'Membaca porsi konsumsi yang turun sebagai konsumsi yang berkurang',
            'Kata turun terdengar seperti lebih sedikit',
            'Porsi konsumsi Indonesia turun karena PDB tumbuh lebih cepat, sedangkan nilai konsumsinya sendiri naik bersama pendapatan',
          ],
          [
            'Menganggap seri Bank Dunia hanya mencakup rumah tangga',
            'Namanya pengeluaran konsumsi rumah tangga',
            'Seri NE.CON.PRVT.ZS juga mencakup lembaga nirlaba yang melayani rumah tangga, yang di rilis BPS disebut LNPRT',
          ],
        ],
      ),

      references(
        {
          label: 'Political economy',
          href: 'https://gutenberg.pglaf.org/3/3/2/1/33219/33219-8.txt',
          source:
            'W. Stanley Jevons, seri Science Primers, D. Appleton 1880, Project Gutenberg eBook 33219, mirror PGLAF',
          note: 'Bab II bagian 14 tentang kekeliruan konsumsi',
        },
        {
          label: 'The 2004 Prize in Economic Sciences, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2004/popular-information/',
          source: 'NobelPrize.org, Hadiah Ekonomi 2004',
          note: 'Warisan Keynes dan Depresi Besar sampai dekade 1970-an',
        },
        {
          label: 'The Prize in Economics 1981, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1981/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1981',
          note: 'Tobin dan upah yang kaku dalam jangka pendek',
        },
        {
          label: 'The Prize in Economics 1985, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1985/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1985',
          note: 'Hukum psikologis Keynes, Kuznets, Friedman, dan hipotesis siklus hidup',
        },
        {
          label: 'The Prize in Economics 1970, Presentation Speech',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1970/ceremony-speech/',
          source: 'NobelPrize.org, pidato Assar Lindbeck',
          note: 'Model gabungan pengganda dan akselerator Samuelson',
        },
        {
          label: 'History of the Faculty of Economics',
          href: 'https://www.econ.cam.ac.uk/about/history',
          source: 'Faculty of Economics, University of Cambridge',
          note: 'Richard Kahn dan teori pengganda',
        },
        {
          label: 'Households and NPISHs final consumption expenditure (% of GDP)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/NE.CON.PRVT.ZS?format=json&per_page=500&date=1960:2025',
          source: 'World Bank API v2, diperbarui 11 November 2026',
          note: 'Indonesia 1960 sampai 2025',
        },
        {
          label: 'GDP per capita (constant 2015 US$)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/NY.GDP.PCAP.KD?format=json&per_page=500&date=1960:2025',
          source: 'World Bank API v2, diperbarui 11 November 2026',
          note: 'Indonesia 1960 sampai 2025',
        },
      ),
    ],
  ),

  written(
    'sintesis-neoklasik',
    'Sintesis Neoklasik',
    15,
    'Upaya sesudah Perang Dunia II untuk menyatukan analisis jangka pendek Keynesian dengan analisis jangka panjang klasik. Buku teks Samuelson, model Hicks yang menghubungkan keseimbangan umum dengan siklus bisnis, Solow dan Mundell, mekanisme transmisi Tobin, hipotesis siklus hidup Modigliani, kritik tentang uang yang membuka jalan ke Bab 6, nama-nama yang membingungkan untuk aliran ini, dan tabungan serta susunan umur penduduk Indonesia.',
    [
      p(
        'Menurut halaman fakta Nobel, Paul Samuelson tumbuh dewasa pada masa Depresi Besar dan pengalaman itu memengaruhi pandangan ekonomi dan politiknya. Bukunya tahun 1948, Economics, yang ia tulis untuk ikut menghidupi enam anaknya, menjadi buku teks ekonomi terlaris di dunia. Menurut pidato penyerahan Nobelnya, Samuelson menentukan gaya beberapa generasi ekonom. Namun ia juga hidup di tengah dua cara berpikir yang tampak bertentangan, Keynes yang baru menggugat hukum Say dan teori pasar warisan Marshall dan Walras. Bagaimana keduanya bisa diajarkan berdampingan?',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Bahan sub-bab ini berasal dari halaman fakta dan pidato penyerahan Nobel 1970, serta siaran pers Nobel 1972, 1976, 1981, 1985, 1987, dan 1999, penjelasan populer Nobel 2004, dan data Bank Dunia serta BPS. Istilah sintesis neoklasik tidak dipakai sumber-sumber itu dalam bentuk yang sama, dan bagian 6 membahas kenapa.',
      ),

      terms(
        {
          term: 'sintesis neoklasik (neoclassical synthesis)',
          meaning:
            'Sebutan dalam bab ini untuk gabungan analisis jangka pendek Keynesian dan analisis jangka panjang klasik dan neoklasik yang berkembang sesudah Perang Dunia II. Siaran pers Nobel 1999 menyebut pendekatan keduanya sebagai rapprochement. Contohnya kurva penawaran agregat jangka pendek dan jangka panjang yang diajarkan berdampingan di Makroekonomi Bab 5.',
        },
        {
          term: 'mekanisme transmisi (transmission mechanism)',
          meaning:
            'Jalur yang membawa perubahan di pasar keuangan, misalnya suku bunga atau pembelian obligasi oleh bank sentral, ke keputusan belanja rumah tangga dan perusahaan. Menurut siaran pers Nobel 1981, Tobin menelitinya lewat seluruh susunan aset dan utang. Contohnya BI-Rate yang turun lalu ikut menurunkan bunga kredit, jalur yang dibahas di Makroekonomi Bab 7.',
        },
        {
          term: 'teori pilihan portofolio (portfolio selection theory)',
          meaning:
            'Teori tentang cara rumah tangga dan perusahaan menentukan susunan aset dan utangnya dengan menimbang risiko dan imbal hasil yang diharapkan. Menurut siaran pers Nobel 1981, Tobin salah satu pencetus utamanya. Contohnya keluarga yang membagi tabungannya antara deposito, emas, dan saham.',
        },
        {
          term: 'hipotesis siklus hidup (life-cycle hypothesis)',
          meaning:
            'Gagasan Modigliani dan Brumberg bahwa orang meratakan konsumsinya sepanjang hidup, menabung selama masa kerja, dan memakai tabungan itu di hari tua. Contohnya pekerja yang menyisihkan sebagian gajinya selama empat puluh tahun untuk dua puluh tahun masa pensiun.',
        },
        {
          term: 'rasio ketergantungan (age dependency ratio)',
          meaning:
            'Perbandingan penduduk usia muda dan usia tua terhadap penduduk usia kerja. Bank Dunia menyatakannya dalam persen penduduk usia kerja. Contohnya rasio 50 yang berarti ada 50 penduduk usia tidak produktif untuk setiap 100 penduduk usia kerja.',
        },
        {
          term: 'prinsip korespondensi (correspondence principle)',
          meaning:
            'Temuan Samuelson, menurut pidato penyerahan Nobel 1970, bahwa syarat sebuah sistem ekonomi stabil sering sama dengan syarat yang membuat analisis statis memberi kesimpulan normal, misalnya permintaan yang naik menaikkan harga keseimbangan. Contohnya pasar kopi yang kembali ke keseimbangan setelah terganggu.',
        },
      ),

      h2('1. Samuelson dan satu buku untuk semua'),
      p(
        'Menurut pidato penyerahan Nobel 1970 oleh Assar Lindbeck, sumbangan Samuelson adalah menaikkan tingkat analisis dan metodologi ilmu ekonomi melebihi ekonom mana pun di zamannya. Ia menulis ulang sebagian besar teori ekonomi dan menunjukkan kesatuan masalah dan teknik analisis di dalamnya, antara lain dengan menerapkan metode maksimisasi pada banyak persoalan. Lindbeck membagi sumbangannya ke empat bidang, yaitu teori dinamis dan analisis stabilitas, teori konsumsi, teori keseimbangan umum, dan teori modal.',
      ),
      code(
        'text',
        `
        "It is safe to say that, in many of these fields, you have achieved
        classical, not to say, "definite", formulations in the context of
        neo-classical or neo-Keynesian economic theory."

        Terjemahan penulis:
        "Bisa dikatakan bahwa di banyak bidang ini, Anda telah mencapai rumusan
        klasik, bahkan bisa disebut "final", dalam kerangka teori ekonomi
        neoklasik atau neo-Keynesian."
        `,
        {
          caption:
            'Pidato penyerahan Nobel Ekonomi 1970 oleh Assar Lindbeck. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Perhatikan kata atau di kalimat itu. Pada 1970, neoklasik dan neo-Keynesian disebut dalam satu napas, seolah satu kerangka dengan dua nama. Halaman fakta Nobel menulis bahwa Samuelson menggabungkan gagasan Keynes dengan teori-teori pasar.',
      ),

      h2('2. Hicks dan jembatan ke keseimbangan umum'),
      p(
        'Di sub-bab 4.2 kamu bertemu John Hicks sebagai salah satu pembangun teori keseimbangan umum. Siaran pers Nobel 1972 mencatat bahwa model Hicks dalam Value and Capital tahun 1939 memuat pasar barang, faktor produksi, kredit, dan uang, dan model itu juga sangat penting sebagai penghubung antara teori keseimbangan umum dan teori siklus bisnis pada masanya. Inilah salah satu jembatan antara cara berpikir Walras dan pertanyaan Keynes tentang naik turunnya perekonomian. Siaran pers yang sama mencatat Hicks juga menyumbang pada teori moneter dan teori siklus bisnis.',
      ),

      h2('3. Jangka pendek dan jangka panjang'),
      p(
        'Cara paling sederhana memahami sintesis ini adalah lewat pembagian waktu. Siaran pers Nobel 1987 untuk Robert Solow menulis perbedaannya dengan jelas.',
      ),
      code(
        'text',
        `
        "However, while Keynesians focus on short term instability, Solow is
        interested in an analysis of long term development."

        Terjemahan penulis:
        "Namun, sementara kaum Keynesian berfokus pada ketidakstabilan jangka
        pendek, Solow tertarik pada analisis perkembangan jangka panjang."
        `,
        {
          caption:
            'Siaran pers Nobel Ekonomi 1987. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Siaran pers Nobel 1999 untuk Robert Mundell menyebut karyanya ikut memulai pendekatan yang perlu antara analisis jangka pendek Keynesian dan analisis jangka panjang klasik. Dalam pembagian ini, Keynes menjelaskan resesi yang berlangsung beberapa tahun ketika harga dan upah belum menyesuaikan, sedangkan Marshall, Walras, dan Solow menjelaskan ke mana perekonomian menuju setelah penyesuaian itu selesai. Makroekonomi Bab 5 menggambarkannya sebagai SRAS dan LRAS, dan Makroekonomi Bab 2 memakai model pertumbuhan untuk jangka panjang.',
      ),
      table(
        [
          'Pertanyaan',
          'Jawaban sisi Keynesian, jangka pendek',
          'Jawaban sisi klasik dan neoklasik, jangka panjang',
        ],
        [
          [
            'Apa yang menentukan produksi',
            'Permintaan agregat',
            'Tenaga kerja, modal, dan teknologi',
          ],
          [
            'Bagaimana upah dan harga',
            'Kaku, menyesuaikan lambat',
            'Sempat menyesuaikan sepenuhnya',
          ],
          ['Peran kebijakan', 'Mengimbangi guncangan permintaan', 'Menjaga syarat pertumbuhan'],
          ['Tokoh dalam kategori ini', 'Keynes, Kahn, Tobin', 'Marshall, Walras, Solow'],
        ],
        'Pembagian kerja dalam sintesis neoklasik, dirangkum dari siaran pers Nobel 1981, 1987, dan 1999 serta penjelasan populer Nobel 2004.',
      ),

      h2('4. Tobin dan jalur keuangan'),
      p(
        'Menurut siaran pers Nobel 1981, sumbangan terpenting Tobin adalah teori pasar keuangan dan hubungannya dengan keputusan konsumsi dan investasi, produksi, kesempatan kerja, dan harga. Tobin mengembangkan teori pilihan portofolio menjadi teori keseimbangan umum untuk aset keuangan dan aset riil, dan meneliti mekanisme transmisi, yaitu jalur yang membawa perubahan di pasar keuangan ke keputusan belanja. Menurutnya pengaruh itu tidak datang lewat satu suku bunga umum atau satu ukuran uang, tetapi lewat seluruh susunan keuangan, termasuk banyak lembaga selain bank.',
      ),
      p(
        'Siaran pers itu juga mencatat bahwa Tobin merumuskan ulang hipotesis bahwa investasi perusahaan sangat dipengaruhi perbandingan antara nilai pasar modal riil yang ada dan biaya membeli modal baru yang sejenis. Bila harga saham turun sementara biaya mesin baru tetap atau naik, investasi tertahan. Tobin juga mengkritik keras teori ekspektasi rasional, yang menjadi pusat Bab 7 kategori ini, karena upah yang kaku membuat rumah tangga dan perusahaan sulit menyesuaikan rencana dengan informasi baru dalam jangka pendek.',
      ),

      h2('5. Modigliani dan siklus hidup'),
      p(
        'Siaran pers Nobel 1985 menjelaskan bahwa dalam hipotesis Modigliani dan Brumberg, masa perencanaan orang terbatas, sehingga konsumsi diratakan sepanjang hidup dan selama masa kerja orang membangun kekayaan yang ia habiskan di hari tua. Hipotesis ini teori mikroekonomi, tetapi Modigliani menarik akibat makronya. Yang terpenting, tabungan agregat terutama bergantung pada laju pertumbuhan perekonomian, dan juga pada faktor demografis seperti susunan umur penduduk dan harapan hidup.',
      ),
      p(
        'Menurut siaran pers itu, hipotesis siklus hidup terbukti menjadi alat yang ideal untuk menganalisis sistem pensiun, dan sebagian besar analisis menunjukkan bahwa sistem pensiun umum menurunkan tabungan pribadi, sejalan dengan hipotesis itu. Siaran pers yang sama mencatat bahwa gagasan orang menabung untuk hari tua bukan hal baru dan bukan milik Modigliani sendiri. Sumbangannya adalah mengubah gagasan itu menjadi model formal, menarik akibat makronya, dan mengujinya.',
      ),

      h2('6. Kritik dari dalam dan nama yang membingungkan'),
      p(
        'Sintesis ini tidak bertahan tanpa kritik. Siaran pers Nobel 1976 untuk Milton Friedman menulis bahwa para ekonom yang biasanya menganut tafsiran sempit teori Keynesian lama hampir sepenuhnya mengabaikan peran uang dan kebijakan moneter ketika menganalisis siklus bisnis dan inflasi, dan Friedman disebut pelopor reaksi terhadap keberpihakan itu sejak awal 1950-an. Kritik ini dibahas di Bab 6.',
      ),
      p(
        'Masalah lain adalah nama. Pidato tahun 1970 menyebut neoklasik atau neo-Keynesian. Halaman fakta Samuelson menyebutnya salah satu pembaru terkemuka dalam aliran New Keynesian. Penjelasan populer Nobel 2004 memakai sebutan new-Keynesian untuk analisis yang baru muncul beberapa tahun sebelum 2004 dan memadukan pendekatan Kydland dan Prescott dengan pendekatan yang lebih Keynesian. Jadi satu sebutan dipakai sumber resmi yang sama untuk dua hal yang berjarak puluhan tahun.',
      ),
      table(
        ['Sebutan', 'Dipakai oleh', 'Untuk apa'],
        [
          [
            'Neo-classical or neo-Keynesian',
            'Pidato penyerahan Nobel 1970',
            'Kerangka rumusan Samuelson',
          ],
          [
            'New Keynesian school',
            'Halaman fakta Nobel tentang Samuelson',
            'Aliran yang menggabungkan gagasan Keynes dengan teori pasar',
          ],
          [
            'New-Keynesian',
            'Penjelasan populer Nobel 2004',
            'Analisis siklus bisnis yang baru muncul menjelang 2004',
          ],
          [
            'Sintesis neoklasik',
            'Bab ini',
            'Gabungan jangka pendek Keynesian dan jangka panjang klasik sesudah perang',
          ],
        ],
        'Satu aliran dengan beberapa sebutan. Bab 7 memakai nama Keynesian baru hanya untuk arti ketiga.',
      ),

      h2('Coba sendiri'),
      p(
        'Dalam ilustrasi ini, Sari bekerja empat puluh tahun dengan pendapatan Rp6.000.000 sebulan, lalu pensiun dua puluh tahun tanpa pendapatan. Ia ingin konsumsinya sama setiap bulan sepanjang enam puluh tahun itu. Abaikan bunga dan inflasi. Berapa konsumsinya sebulan, berapa yang ia tabung setiap bulan selama bekerja, dan apakah tabungannya cukup untuk masa pensiun?',
      ),
      code(
        'text',
        `
        pendapatan seumur hidup   6.000.000 × 12 × 40 = 2.880.000.000
        jumlah bulan hidup        12 × 60 = 720 bulan
        konsumsi sebulan          2.880.000.000 ÷ 720 = 4.000.000

        tabungan sebulan bekerja  6.000.000 - 4.000.000 = 2.000.000
        tabungan saat pensiun     2.000.000 × 12 × 40 = 960.000.000
        kebutuhan pensiun         4.000.000 × 12 × 20 = 960.000.000
        `,
        {
          caption: 'Jawaban Coba sendiri. Semua angka rupiah adalah ilustrasi penulis materi ini.',
        },
      ),
      p(
        'Sari mengonsumsi Rp4.000.000 sebulan seumur hidup dan menabung Rp2.000.000 setiap bulan selama bekerja, sehingga tabungannya Rp960.000.000 tepat menutup kebutuhan dua puluh tahun pensiun. Sekarang bayangkan sebuah negara dengan banyak Sari usia kerja dan sedikit pensiunan. Tabungan agregatnya akan besar. Bila susunan umurnya bergeser ke lebih banyak pensiunan, tabungan agregat akan mengecil. Itulah akibat makro yang ditarik Modigliani.',
      ),

      h2('Rangkuman'),
      ul(
        'Buku teks Samuelson tahun 1948 menjadi buku ekonomi terlaris di dunia dan mengajarkan gagasan Keynes bersama teori pasar.',
        'Model Hicks dalam Value and Capital menghubungkan teori keseimbangan umum dengan teori siklus bisnis.',
        'Sintesis itu membagi kerja menurut waktu, dengan Keynesian untuk ketidakstabilan jangka pendek dan analisis klasik untuk perkembangan jangka panjang.',
        'Tobin meneliti jalur dari pasar keuangan ke belanja, dan Modigliani menunjukkan tabungan agregat bergantung pada pertumbuhan dan susunan umur penduduk.',
        'Friedman mengkritik pengabaian peran uang, dan sebutan aliran ini berbeda-beda di sumber resmi yang sama.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Hipotesis siklus hidup meramalkan bahwa negara dengan lebih banyak penduduk usia kerja dibanding penduduk muda dan tua akan menabung lebih banyak. Indonesia mengalami pergeseran umur yang besar sejak 1970. Data Bank Dunia memungkinkan perbandingan kasar.',
      ),
      table(
        [
          'Periode',
          'Rata-rata tabungan domestik bruto, persen PDB',
          'Rata-rata rasio ketergantungan, persen penduduk usia kerja',
        ],
        [
          ['1960 sampai 1969', '5,07', '78,63'],
          ['1970 sampai 1979', '19,89', '83,05'],
          ['1980 sampai 1989', '26,68', '73,70'],
          ['1990 sampai 1999', '28,41', '61,29'],
          ['2000 sampai 2009', '28,25', '53,34'],
          ['2010 sampai 2019', '33,81', '49,60'],
          ['2020 sampai 2025', '36,33', '47,23'],
        ],
        'Dihitung dari seri NY.GDS.TOTL.ZS dan SP.POP.DPND API Bank Dunia untuk Indonesia, diperbarui 11 November 2026.',
      ),
      image(
        '/images/ekonomi/tabungan-ketergantungan-indonesia.png',
        'Dua diagram garis berdampingan untuk Indonesia 1960 sampai 2025. Kiri tabungan domestik bruto dalam persen PDB, dari 8,64 persen pada 1960, sempat negatif 4,81 persen pada 1966 dan 0,08 persen pada 1967, lalu naik dengan naik turun ke 37,24 persen pada 2025. Kanan rasio ketergantungan, naik sampai 84,42 pada 1971 lalu turun terus ke 46,61 pada 2025.',
        640,
        440,
        'Data API Bank Dunia, digambar dengan matplotlib.',
      ),
      p(
        'Arahnya sesuai ramalan. Rasio ketergantungan turun dari puncaknya 84,42 pada 1971 ke 46,61 pada 2025, dan tabungan domestik bruto naik dari 10,63 persen PDB pada 1970 ke 37,24 persen pada 2025. Namun ada tiga catatan yang membuat perbandingan ini kasar. Pertama, tabungan domestik bruto Bank Dunia adalah PDB dikurangi seluruh konsumsi, termasuk konsumsi pemerintah, jadi naiknya sebagian besar adalah cermin turunnya porsi konsumsi rumah tangga di sub-bab 5.2, bukan bukti terpisah. Kedua, tabungan ini mencakup perusahaan dan pemerintah, bukan hanya rumah tangga seperti dalam hipotesis Modigliani. Ketiga, dua garis yang bergerak berlawanan arah tidak membuktikan yang satu menyebabkan yang lain.',
      ),
      p(
        'Ada satu catatan lagi dari BPS. Ringkasan rilis SUPAS 2025 menulis bahwa rasio ketergantungan mengalami peningkatan selama lima tahun terakhir dan mencapai 45,05 persen pada 2025, serta bahwa Indonesia berada pada fase ageing population dengan penduduk lanjut usia 11,97 persen. Data Bank Dunia justru menurun dari 48,02 pada 2020 ke 46,61 pada 2025. Dua lembaga resmi memberi angka dan arah yang berbeda untuk ukuran yang namanya sama, kemungkinan karena sumber data dan cara hitung yang berbeda. Sebelum memakai salah satunya, baca dulu definisinya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Sintesis neoklasik sering dibayangkan sebagai kemenangan satu pihak.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Sesudah Keynes, teori klasik ditinggalkan"',
            'Keynes menggugat hukum Say',
            'Siaran pers Nobel 1987 dan 1999 menunjukkan analisis jangka panjang klasik tetap dipakai berdampingan dengan analisis jangka pendek Keynesian',
          ],
          [
            '"Keynesian dan New Keynesian adalah dua nama untuk hal yang sama"',
            'Keduanya membawa nama Keynes',
            'Sumber resmi sendiri memakai sebutan itu untuk hal yang berbeda, dari rumusan Samuelson sampai analisis yang muncul menjelang 2004',
          ],
          [
            '"Tabungan Indonesia naik karena penduduknya makin produktif"',
            'Rasio ketergantungan turun bersamaan dengan naiknya tabungan',
            'Kedua garis memang berlawanan arah, tetapi tabungan domestik bruto dihitung dari PDB dikurangi konsumsi dan mencakup perusahaan serta pemerintah, jadi data ini tidak membuktikan sebabnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca data tabungan dan umur biasanya terjadi pada definisi.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan rasio ketergantungan BPS dan Bank Dunia seolah satu seri',
            'Namanya sama',
            'BPS menulis 45,05 persen pada 2025 dan menyebutnya meningkat, sedangkan Bank Dunia mencatat 46,61 dan menurun sejak 2020',
          ],
          [
            'Menganggap tabungan domestik bruto sama dengan tabungan rumah tangga',
            'Kata tabungan biasa dipakai untuk rekening keluarga',
            'Tabungan domestik bruto adalah PDB dikurangi seluruh konsumsi, termasuk konsumsi pemerintah, dan mencakup tabungan perusahaan',
          ],
          [
            'Melupakan bunga dan inflasi dalam hitungan siklus hidup',
            'Ilustrasi Sari tepat menutup kebutuhan pensiunnya',
            'Ilustrasi itu sengaja mengabaikan bunga dan inflasi. Dengan bunga tabungan bisa tumbuh, dan dengan inflasi nilai riilnya bisa menyusut',
          ],
        ],
      ),

      references(
        {
          label: 'Paul A. Samuelson, Facts',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1970/samuelson/facts/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1970',
          note: 'Riwayat singkat, buku Economics 1948, dan sebutan aliran',
        },
        {
          label: 'The Prize in Economics 1970, Presentation Speech',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1970/ceremony-speech/',
          source: 'NobelPrize.org, pidato Assar Lindbeck',
          note: 'Empat bidang sumbangan Samuelson dan prinsip korespondensi',
        },
        {
          label: 'The Prize in Economics 1972, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1972/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1972',
          note: 'Model Hicks sebagai penghubung keseimbangan umum dan siklus bisnis',
        },
        {
          label: 'The Prize in Economics 1987, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1987/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1987',
          note: 'Keynesian jangka pendek dan Solow jangka panjang',
        },
        {
          label: 'The Prize in Economic Sciences 1999, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1999/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1999',
          note: 'Pendekatan analisis jangka pendek Keynesian dan jangka panjang klasik',
        },
        {
          label: 'The Prize in Economics 1981, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1981/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1981',
          note: 'Pilihan portofolio, mekanisme transmisi, dan kritik ekspektasi rasional',
        },
        {
          label: 'The Prize in Economics 1985, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1985/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1985',
          note: 'Hipotesis siklus hidup dan sistem pensiun',
        },
        {
          label: 'The Prize in Economics 1976, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1976/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1976',
          note: 'Kritik atas pengabaian peran uang',
        },
        {
          label: 'The 2004 Prize in Economic Sciences, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2004/popular-information/',
          source: 'NobelPrize.org, Hadiah Ekonomi 2004',
          note: 'Sebutan new-Keynesian untuk analisis menjelang 2004',
        },
        {
          label: 'Gross domestic savings (% of GDP)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/NY.GDS.TOTL.ZS?format=json&per_page=500&date=1960:2025',
          source: 'World Bank API v2, diperbarui 11 November 2026',
          note: 'Indonesia 1960 sampai 2025',
        },
        {
          label: 'Age dependency ratio (% of working-age population)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/SP.POP.DPND?format=json&per_page=500&date=1960:2025',
          source: 'World Bank API v2, diperbarui 11 November 2026',
          note: 'Indonesia 1960 sampai 2025',
        },
        {
          label: 'Berita Resmi Statistik',
          href: 'https://www.bps.go.id/id/pressrelease?keyword=pertumbuhan',
          source: 'Badan Pusat Statistik',
          note: 'Ringkasan rilis SUPAS 2025 tentang rasio ketergantungan dan penduduk lanjut usia',
        },
      ),
    ],
  ),
];
