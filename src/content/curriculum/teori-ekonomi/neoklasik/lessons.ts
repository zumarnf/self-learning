import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Teori dan Aliran Pemikiran Ekonomi — Chapter 4, three lessons.
 *
 * The marginal turn and neoclassical economics: Jevons, Menger, and Walras on marginal utility, Walras and general
 * equilibrium, and Alfred Marshall. Jevons is quoted from his 1878 primer Political Economy (eBook 33219), the one
 * Jevons title the PGLAF mirror serves (K19); his 1871 Theory of Political Economy is cited through Gide and Rist.
 * Menger wrote in German and Walras in French, so the Austrian school is read through William Smart's An Introduction
 * to the Theory of Value (eBook 76470, fourth edition 1920 of the 1891 book) and the history through Gide and Rist's
 * A History of Economic Doctrines (eBook 57500, Richards's translation of the 1913 edition). Smart's file arrived in
 * three pieces and was matched by md5 against a second download; Gide and Rist came as a zip whose CRC was tested.
 *
 * Marshall's Principles is not quoted directly: the mirror serves no Marshall title, and planning.md (K3, K11) rules out
 * unofficial copies. His words appear as Gide and Rist quote them, his place in Cambridge comes from the University of
 * Cambridge's own pages, and the Nobel press releases of 1972 and 1983 carry the line from Walras to Hicks, Arrow, and
 * Debreu. Indonesian links: the urban Susenas table by expenditure class, the BPS inflation release for September 2022
 * with the fuel price decision of 3 September 2022, Pasal 31 UUD 1945, and Pasal 22 of UU 17/2025 on the 2026 budget.
 * plans/jalur-ekonomi/hitung/teori4.py recomputes every result and checks every quotation.
 */
export const lessons: LessonDraft[] = [
  written(
    'utilitas-marginal',
    'Jevons, Menger, Walras, dan Utilitas Marginal',
    22,
    'Tiga ekonom di tiga negara yang hampir bersamaan menjelaskan nilai lewat kebutuhan terakhir yang dipenuhi sebuah barang. Kebutuhan yang beragam dan air yang berguna hanya pada tempat dan waktunya menurut Jevons, penolakannya bahwa kerja adalah penyebab nilai, nilai subjektif dan lima karung gandum Crusoe dari mazhab Austria, jawaban atas teka-teki air dan berlian, nilai yang mengalir dari barang jadi ke faktor produksinya, dan urutan kebutuhan Jevons yang diuji dengan data Susenas 2025.',
    [
      p(
        'Seorang pelaut dan anjingnya terapung di atas rakit selama berhari-hari setelah kapal mereka karam. Daratan sudah terlihat tetapi masih jauh, dan bekal mereka tinggal dua biskuit. Keduanya sama laparnya, dan tanpa sebiskuit masing-masing salah satu dari mereka tidak akan sampai ke pantai. Pertanyaannya sederhana. Berapa nilai satu biskuit bagi si pelaut? Contoh ini dipakai William Smart pada 1891 untuk menjelaskan gagasan yang muncul dua puluh tahun sebelumnya, yaitu bahwa nilai sebuah barang ditentukan oleh kebutuhan paling tidak penting yang masih dipenuhinya.',
      ),
      p(
        'Di Bab 2 kamu bertemu teka-teki air dan berlian dari Adam Smith. Air sangat berguna tetapi hampir tidak bisa ditukar dengan apa pun, sedangkan berlian hampir tidak berguna tetapi bisa ditukar dengan banyak barang. Bab 2 menjanjikan jawabannya di sini. Smart mengingatkan pembacanya bahwa John Stuart Mill pada 1848 menyatakan tidak ada lagi yang perlu diperjelas tentang hukum nilai, dan banyak orang tersenyum membaca pernyataan itu. Dua puluh tiga tahun kemudian, jawaban yang berbeda datang dari tiga orang sekaligus.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Kutipan Jevons berasal dari Political Economy, buku ringkas yang ia tulis untuk pengajaran dasar dengan kata pengantar bertanggal 31 Januari 1878, dalam cetakan New York 1880. Buku Menger berbahasa Jerman dan buku Walras berbahasa Prancis, jadi gagasan mazhab Austria dibaca lewat An Introduction to the Theory of Value karya William Smart, penerjemah Böhm-Bawerk ke bahasa Inggris, dan sejarahnya lewat A History of Economic Doctrines karya Charles Gide dan Charles Rist. Ketiganya diambil dari mirror resmi Project Gutenberg. Data belanja rumah tangga berasal dari tabel Susenas BPS.',
      ),

      terms(
        {
          term: 'utilitas marginal (marginal utility)',
          meaning:
            'Kepuasan dari unit terakhir sebuah barang, yaitu pemakaian paling tidak penting yang masih terpenuhi. Jevons menyebutnya final degree of utility dan Walras menyebutnya intensitas kebutuhan terakhir yang terpenuhi. Contohnya karung gandum kelima Crusoe yang dipakai untuk memberi makan anjing dan kucing.',
        },
        {
          term: 'nilai subjektif (subjective value)',
          meaning:
            'Menurut mazhab Austria, pentingnya sebuah barang bagi kesejahteraan seseorang. Nilai tidak melekat pada barang, tetapi lahir dari hubungan barang dengan kebutuhan orang. Contohnya lukisan yang dinilai berbeda oleh orang, kelas, atau bangsa yang berbeda.',
        },
        {
          term: 'skala kebutuhan (scale of wants)',
          meaning:
            'Urutan kebutuhan seseorang dari yang paling mendesak sampai yang paling tidak mendesak. Menurut Smart setiap orang menyusunnya sendiri, sadar atau tidak, saat membagi uangnya. Contohnya gelandangan dengan enam pence yang membelanjakan tiga pence untuk tempat tidur, satu pence untuk roti, dan dua pence untuk tembakau.',
        },
        {
          term: 'hukum keragaman (law of variety)',
          meaning:
            'Menurut Jevons, kebutuhan manusia cenderung beragam. Setiap kebutuhan cepat terpenuhi, lalu kebutuhan lain mulai terasa. Jevons menyebut Senior sebagai pemberi nama itu dan menganggapnya hukum terpenting dalam ekonomi politik. Contohnya orang yang tidak mau makan malam dengan kentang saja.',
        },
        {
          term: 'paradoks nilai (paradox of value)',
          meaning:
            'Teka-teki mengapa barang yang sangat berguna seperti air murah, sedangkan barang yang kurang berguna seperti berlian mahal. Smart menyebutnya old Paradox of Value. Contohnya air dan berlian dalam kalimat Adam Smith.',
        },
        {
          term: 'barang tingkat pertama dan barang tingkat kedua (goods of the first rank, goods of second rank)',
          meaning:
            'Pembagian barang menurut Menger. Barang konsumsi adalah barang tingkat pertama, bahan dan alat yang langsung membuatnya tingkat kedua, bahan untuk barang tingkat kedua tingkat ketiga, dan seterusnya. Contohnya roti sebagai barang tingkat pertama, serta tepung, oven, dan tenaga tukang roti sebagai barang tingkat kedua.',
        },
      ),

      h2('1. Satu gagasan, tiga negara'),
      p(
        'Menurut Gide dan Rist, buku Jevons The Theory of Political Economy terbit pada 1871 di Inggris. Pada tahun yang sama Carl Menger menerbitkan Grundsätze der Volkswirthschaftslehre di Wina. Bagian pertama Éléments d’Économie politique pure karya Léon Walras terbit pada 1874. Gide dan Rist mencatat bahwa Walras sering disebut ekonom Swiss karena sebagian besar hidupnya ia habiskan di Universitas Lausanne, padahal ia orang Prancis.',
      ),
      p(
        'Gide dan Rist menulis bahwa sekitar 1872 sampai 1874 beberapa ekonom terkemuka di Austria, Inggris, Swiss, dan Amerika muncul tiba-tiba dan serentak dengan tuntutan agar ekonomi diperlakukan sebagai ilmu tersendiri. Dalam catatan kakinya mereka menyebut peristiwa ini contoh luar biasa penemuan serentak, yang menurut mereka tidak jarang dalam sejarah pemikiran. Ekonom Amerika J. B. Clark tampaknya sampai pada kesimpulan serupa dalam Philosophy of Value pada 1881 dengan cara yang sama sekali lain.',
      ),
      p(
        'Gagasan itu juga punya pendahulu. Menurut Gide dan Rist, seorang insinyur Prancis bernama Dupuit sudah melontarkannya dalam dua tulisan pada 1844 dan 1849, tetapi arti pentingnya baru disadari jauh kemudian. Buku Gossen terbitan 1853 bernasib sama. Satu eksemplarnya di British Museum, yang menurut mereka mungkin satu-satunya yang tersisa, ditemukan secara kebetulan, dan Jevons orang pertama yang mengakui nilainya.',
      ),
      p(
        'Nama gagasan itu pun berbeda-beda. Menurut catatan Gide dan Rist, Jevons menyebutnya final degree of utility, Walras menyebutnya intensitas kebutuhan terakhir yang terpenuhi atau kelangkaan, dan para ekonom Amerika menyebutnya marginal utility. Smart memberi keterangan yang sedikit berbeda.',
      ),
      code(
        'text',
        `
        "Jevons called this the Last or Final Utility. We shall follow Wieser
        literally in calling it the Marginal Utility."

        Terjemahan penulis:
        "Jevons menyebutnya Last atau Final Utility. Kami mengikuti Wieser secara
        harfiah dengan menyebutnya Marginal Utility."
        `,
        {
          caption:
            'Bab V An Introduction to the Theory of Value, Smart. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Jadi dua sumber memberi asal-usul berbeda untuk kata marginal. Smart mengaitkannya dengan Friedrich von Wieser, tokoh mazhab Austria, sedangkan Gide dan Rist dengan para ekonom Amerika. Keduanya tidak harus saling meniadakan, karena istilah bisa dipakai beberapa kelompok sekaligus. Pembaca yang teliti mencatat perbedaan semacam ini dan tidak memilih salah satunya tanpa bukti. Bab ini memakai sebutan revolusi marginal untuk perubahan tersebut karena pusatnya gagasan marginal. Gide dan Rist sendiri menamai para tokohnya kaum hedonis, dari kata Yunani untuk kesenangan, dan menyebut aliran itu pada dasarnya neoklasik.',
      ),

      h2('2. Jevons dan kebutuhan yang beragam'),
      p(
        'Jevons membuka bab tentang utilitas dalam buku ringkasnya dengan pengamatan sehari-hari. Tidak ada yang mau makan malam dengan kentang saja, roti saja, atau daging saja. Orang yang punya beberapa setelan pakaian ingin setelannya berbeda, ada yang hangat, ada yang tipis, ada yang untuk pesta dan ada yang untuk bepergian. Perpustakaan yang isinya satu judul buku dalam banyak eksemplar akan konyol.',
      ),
      code(
        'text',
        `
        "we learn that human wants tend towards variety; each separate want is
        soon satisfied, or made full (Latin, satis, enough, and facere, to make),
        and then some other want begins to be felt."

        Terjemahan penulis:
        "kita belajar bahwa kebutuhan manusia cenderung beragam. Setiap kebutuhan
        cepat terpenuhi, atau dibuat penuh (bahasa Latin satis, cukup, dan facere,
        membuat), lalu kebutuhan lain mulai terasa."
        `,
        {
          caption:
            'Bab II Political Economy, Jevons, bagian 10. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Jevons juga menyusun urutan kebutuhan secara kasar, yaitu udara, makanan, pakaian, tempat tinggal, bacaan, lalu barang hiasan dan hiburan. Orang yang sudah cukup makan mulai memikirkan pakaian yang baik, lalu rumah, lalu mengisi rumah itu dengan perabot, buku, lukisan, dan alat musik. Dari pengamatan ini Jevons menarik kesimpulan yang berani. Kekayaan tidak mungkin terlalu banyak secara keseluruhan. Yang bisa terjadi hanyalah terlalu banyak satu jenis barang. Petani bisa bangkrut bila menanam gandum begitu banyak sampai tidak ada yang sanggup memakannya, dan mereka sebaiknya beralih ke daging sapi dan susu. Pandangan ini sejalan dengan hukum Say di sub-bab 2.4.',
      ),
      p(
        'Dari situ Jevons masuk ke soal air. Air sering disebut zat paling berguna di dunia, tetapi air yang membanjiri gudang bawah tanah, merembes ke dinding rumah, atau menghalangi penambang mencapai lapisan batu bara jelas tidak berguna. Di New South Wales, Australia, kemarau bisa berlangsung satu sampai tiga tahun, dan menurut Jevons air pernah dijual tiga shilling seember. Ketika kemarau berakhir, banjir datang menghanyutkan bendungan, jembatan, dan rumah.',
      ),
      code(
        'text',
        `
        "All that we can really say is that water is useful when and where we
        want it, and in such quantity as we want, and not otherwise."

        Terjemahan penulis:
        "Yang benar-benar bisa kita katakan hanyalah bahwa air berguna ketika dan
        di mana kita menginginkannya, dan dalam jumlah yang kita inginkan, dan
        tidak dalam keadaan lain."
        `,
        {
          caption:
            'Bab II Political Economy, Jevons, bagian 11. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Inilah benih jawaban teka-teki air dan berlian. Yang berguna bukan air secara umum, melainkan air sebanyak yang dibutuhkan, pada tempat dan waktu yang dibutuhkan. Karena itu menurut Jevons sesuatu hanya menjadi kekayaan bila jumlahnya terbatas, sebab tidak ada orang yang menginginkan jumlah tak terbatas dari apa pun. Ia memberi contoh daging sapi di Amerika Selatan. Dagingnya sama bergizinya dengan daging sapi yang dimakan di Inggris, tetapi kurang bernilai karena ternaknya begitu banyak sampai penduduknya tidak cukup untuk memakannya.',
      ),

      h2('3. Kerja bukan penyebab nilai'),
      p(
        'Di Bab 2 dan Bab 3 kamu melihat Smith, Ricardo, dan Marx sama-sama memakai kerja untuk menjelaskan nilai. Jevons menolak pandangan itu dengan tegas. Bila kerja penyebab nilai, menurutnya, segala sesuatu yang dibuat dengan kerja keras pasti bernilai tinggi, padahal buku yang ditulis, dicetak, dan dijilid dengan susah payah hanya bernilai sebagai kertas bekas bila tidak ada yang menginginkannya. Terowongan Thames dibangun dengan kerja yang sangat besar, tetapi nilainya kecil karena sedikit orang mau melewatinya, sampai terowongan itu dibutuhkan untuk jalur kereta api.',
      ),
      code(
        'text',
        `
        "Thus it is quite certain that labour is not the cause of value."

        Terjemahan penulis:
        "Jadi sudah pasti bahwa kerja bukanlah penyebab nilai."
        `,
        {
          caption:
            'Bab XI Political Economy, Jevons, bagian 74. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Sebaliknya, barang bisa sangat bernilai walaupun hampir tanpa kerja. Seorang penggembala di Australia yang kebetulan memungut bongkahan emas di lereng gunung hampir tidak mengeluarkan tenaga, tetapi emasnya sama berharganya dengan emas lain seberat itu. Dua tambang yang biaya penggaliannya sama bisa menghasilkan emas dalam jumlah sangat berbeda, dan emas dari keduanya tetap dijual dengan harga yang sama menurut berat dan kadarnya.',
      ),
      p(
        'Lalu apa peran kerja? Jevons menjawabnya lewat pertanyaan yang ia sebut sulit, apakah orang menyelam mencari mutiara karena mutiara mahal, atau mutiara mahal karena orang harus menyelam untuk mendapatkannya. Penyelaman memang berat dan berbahaya. Namun bila kerja penyebabnya, kulit kerang tempat mutiara ditemukan seharusnya sama mahalnya, padahal kulit kerang murah. Penyelam juga tidak bisa memungut batu sembarang di dasar laut lalu menuntut harga tinggi karena ia sudah menyelam untuknya.',
      ),
      code(
        'text',
        `
        "The labour which is required to get more of a commodity governs the
        supply of it; the supply determines whether people do or do not want
        more of it eagerly; and this eagerness of want or demand governs value."

        Terjemahan penulis:
        "Kerja yang diperlukan untuk mendapatkan lebih banyak sebuah barang
        mengatur penawarannya. Penawaran menentukan apakah orang sangat
        menginginkan tambahannya atau tidak. Dan besarnya keinginan atau
        permintaan inilah yang mengatur nilai."
        `,
        {
          caption:
            'Bab XI Political Economy, Jevons, bagian 75. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Rantai ini penting karena sering disalahpahami. Kerja tidak dihapus dari cerita. Kerja menentukan berapa banyak barang yang bisa didapat, jumlah itu menentukan seberapa besar keinginan orang akan tambahannya, dan keinginan itulah yang menentukan nilai. Jadi biaya tetap berpengaruh, tetapi lewat jumlah barang, bukan langsung.',
      ),

      h2('4. Menger, Wieser, dan Böhm-Bawerk'),
      p(
        'Di Wina, gagasan Menger dikembangkan lebih jauh oleh Friedrich von Wieser dan Eugen von Böhm-Bawerk. Karena sebagian besar tokohnya orang Austria, menurut Gide dan Rist aliran ini umumnya disebut mazhab Austria walaupun asal-usulnya lintas negara. Smart, yang menerjemahkan dua buku Böhm-Bawerk ke bahasa Inggris, menulis bukunya pada 1891 untuk mengeluarkan teori ini dari kemasan Jermannya supaya terjangkau mahasiswa berbahasa Inggris.',
      ),
      p(
        'Titik awal mereka adalah nilai subjektif. Menurut Smart, nilai tidak melekat pada barang seperti berat atau warna. Nilai muncul ketika pemenuhan sebuah kebutuhan yang benar-benar terasa bergantung pada barang itu. Semakin sebuah barang mendekati pemberian alam yang melimpah, semakin kecil nilainya. Kegunaannya tidak berkurang, tetapi persediaan yang melimpah menghapus ketergantungan tadi.',
      ),
      p(
        'Kembali ke rakit tadi. Selama ada dua biskuit, satu untuk si pelaut dan satu untuk anjingnya. Smart bertanya, bila satu biskuit hilang, kebutuhan mana yang tidak terpenuhi? Jawabannya kebutuhan anjing, karena biskuit yang tersisa pasti dimakan si pelaut sendiri. Jadi nilai satu biskuit bagi si pelaut ditentukan oleh kebutuhan yang kurang penting, yaitu kebutuhan anjingnya. Ketika satu biskuit benar-benar hilang, biskuit yang tersisa naik nilainya, karena kini yang bergantung padanya hanya nyawa si pelaut.',
      ),
      code(
        'text',
        `
        "The value of a good is measured by the importance of that concrete want
        which is least urgent among the wants satisfied."

        Terjemahan penulis:
        "Nilai sebuah barang diukur dengan pentingnya kebutuhan nyata yang paling
        tidak mendesak di antara kebutuhan yang terpenuhi."
        `,
        {
          caption:
            'Bab V An Introduction to the Theory of Value, Smart. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Smart lalu meminjam contoh Böhm-Bawerk. Seorang Robinson Crusoe modern baru memanen lima karung gandum yang harus menghidupinya sampai musim gugur berikutnya. Ia membagi kelimanya menurut skala kebutuhannya.',
      ),
      table(
        ['Karung', 'Pemakaian menurut Crusoe'],
        [
          ['Pertama', 'Roti sehari-hari'],
          ['Kedua', 'Kue, puding, dan sejenisnya'],
          ['Ketiga', 'Pakan unggas'],
          ['Keempat', 'Minuman keras sederhana'],
          ['Kelima', 'Makanan anjing, kucing, dan hewan peliharaan lain'],
        ],
        'Pembagian lima karung gandum Crusoe dalam contoh Böhm-Bawerk, menurut Bab V Smart.',
      ),
      p(
        'Bila satu karung hilang, Crusoe tidak akan berhenti makan roti. Ia membagi empat karung sisanya seperti semula dan hanya berhenti memberi makan hewan peliharaannya. Karena itu nilai satu karung adalah nilai pemakaian kelima, pemakaian di batas atau margin, dan dari sinilah nama utilitas marginal. Kelima karung sama dan bisa saling menggantikan, sehingga nilai pemakaian terakhir itu menjadi nilai setiap karung. Menurut Smart, nilai sejumlah barang yang sama adalah nilai barang marginal dikali jumlahnya.',
      ),
      p(
        'Bila karung hilang lagi, nilai satu karung naik ke pemakaian berikutnya, yaitu minuman keras, lalu pakan unggas. Bila Crusoe tinggal punya satu karung, kehilangannya berarti kematian, dan utilitas marginal sama dengan utilitas tertinggi. Smart menambahkan bahwa sebagai pedagang, Crusoe yang punya lima karung akan menjual satu dengan murah, dengan empat karung ia meminta harga lebih tinggi, dan dengan satu karung ia tidak akan melepasnya berapa pun harganya. Itulah sebabnya pertambahan persediaan menurunkan nilai dan pengurangannya menaikkan nilai.',
      ),

      h2('5. Teka-teki air dan berlian terjawab'),
      p(
        'Dengan alat ini teka-teki Smith runtuh. Menurut Smart, bila sebuah barang tersedia begitu banyak sehingga semua kebutuhan akan barang itu terpenuhi dan masih ada sisa, utilitas marginalnya nol dan nilai seluruh persediaannya pun nol. Berlian sebaliknya. Jumlahnya tidak pernah cukup untuk memenuhi lebih dari sebagian kecil keinginan orang, sehingga utilitas marginalnya tinggi. Roti bisa didapat di mana-mana dengan kerja yang relatif kecil, dan persediaannya yang besar dibanding kebutuhan yang terbatas membuat utilitas marginalnya rendah.',
      ),
      p(
        'Gide dan Rist memberi gambaran yang sama dengan seratus gelas air. Orang yang punya seratus gelas air tidak akan menilai satu gelas pun lebih tinggi daripada gelas keseratus, walaupun gelas yang sama akan ia tukar dengan emas seberatnya bila ia sangat haus dan itu satu-satunya air. Gelas keseratus selalu siap menggantikan gelas mana pun. Mereka menyimpulkan bahwa nilai setiap jenis kekayaan ditentukan oleh nilai bagian yang paling sedikit gunanya.',
      ),
      p(
        'Jevons sendiri menulis bahwa orang tidak membayar barang sebanding kegunaannya, sebab kalau begitu udara dan air akan menjadi barang paling mahal. Sub-bab 1.1 Mikroekonomi sudah memakai alat yang sama untuk teka-teki ini, termasuk aturan tarif air minum di Indonesia yang memisahkan kebutuhan pokok dari pemakaian di atasnya. Sub-bab ini menelusuri dari mana alat itu datang.',
      ),

      h2('6. Nilai mengalir dari barang jadi'),
      p(
        'Ekonom klasik menjelaskan nilai barang dari biaya membuatnya. Menurut Smart, mazhab Austria membalik arah itu. Menger menyebut barang konsumsi sebagai barang tingkat pertama, bahan dan alat yang langsung membuatnya barang tingkat kedua, bahan untuk barang tingkat kedua barang tingkat ketiga, dan seterusnya. Untuk sepotong roti, tepung, oven, dan tenaga tukang roti adalah tingkat kedua. Gandum, penggilingan, dan bahan pembuat oven tingkat ketiga, lalu tanah dan alat pertanian tingkat keempat.',
      ),
      p(
        'Nilai roti di toko ditentukan utilitas marginalnya bagi pembeli. Tepung dan oven bernilai karena keduanya adalah roti yang sedang dibuat, dan tanah gandum bernilai karena gandumnya akan menjadi roti. Menurut Smart, tidak ada orang yang menghargai bijih besi karena bijih itu sendiri.',
      ),
      code(
        'text',
        `
        "Thus value comes, not from the past of goods but from their future;
        that is to say, from the side of consumption in satisfying want."

        Terjemahan penulis:
        "Jadi nilai datang bukan dari masa lalu barang, tetapi dari masa
        depannya, yaitu dari sisi konsumsi dalam memenuhi kebutuhan."
        `,
        {
          caption:
            'Bab XII An Introduction to the Theory of Value, Smart. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Gagasan ini mengingatkan pada sewa tanah Ricardo di sub-bab 2.2. Gide dan Rist mencatat bahwa mazhab klasik sudah tegas mengajarkan harga menentukan sewa, bukan sewa yang menentukan harga. Mazhab Austria memperluas logika itu ke semua faktor produksi. Dengan logika yang sama, nilai sawah dan gabah pada akhirnya bersumber dari nasi yang akan dimakan orang, bukan sebaliknya.',
      ),

      h2('7. Tiga jawaban tentang sumber nilai'),
      table(
        ['Aliran', 'Sumber nilai menurut aliran itu', 'Contoh dari bab sebelumnya dan bab ini'],
        [
          [
            'Smith dan Ricardo',
            'Kerja sebagai ukuran nilai tukar, dan biaya di tanah terburuk',
            'Ricardo menghitung nilai gandum dari tenaga di tanah terburuk, sub-bab 2.2',
          ],
          [
            'Marx',
            'Waktu kerja yang diperlukan, yang membeku dalam barang',
            'Satu ton besi mengandung kerja yang sama siapa pun pembuatnya, sub-bab 3.1',
          ],
          [
            'Jevons dan mazhab Austria',
            'Utilitas marginal, yaitu kebutuhan terakhir yang dipenuhi',
            'Nilai karung gandum Crusoe ditentukan oleh pemakaian kelima',
          ],
        ],
        'Tiga jawaban atas pertanyaan dari mana nilai datang, dari Bab 2 sampai Bab 4.',
      ),

      h2('Coba sendiri'),
      p(
        'Pak Darto, petani dalam ilustrasi ini, baru memanen lima karung gabah yang sama. Ia menimbang setiap pemakaian dengan uang yang rela ia lepas daripada kehilangan pemakaian itu. Makan keluarga sampai panen berikutnya bernilai Rp2.000.000, benih untuk musim depan Rp1.200.000, dijual untuk biaya sekolah anak Rp800.000, pakan ayam Rp450.000, dan kue untuk hajatan tetangga Rp300.000. Hitung nilai seluruh gabahnya menurut rumus Smart, lalu hitung lagi bila satu karung rusak terkena banjir.',
      ),
      code(
        'text',
        `
        lima karung, pemakaian terakhir kue hajatan
        nilai satu karung     Rp300.000
        nilai lima karung     5 × 300.000 = 1.500.000

        empat karung, kue hajatan dilepas
        nilai satu karung     Rp450.000
        nilai empat karung    4 × 450.000 = 1.800.000
        `,
        {
          caption: 'Jawaban Coba sendiri. Semua angka rupiah adalah ilustrasi penulis materi ini.',
        },
      ),
      p(
        'Hasilnya terasa aneh. Pak Darto kehilangan satu karung, tetapi nilai gabahnya naik dari Rp1.500.000 ke Rp1.800.000, karena setiap karung yang tersisa kini menanggung kebutuhan yang lebih penting. Jevons sudah menulis bahwa petani bisa bangkrut bila menanam terlalu banyak, dan pertanyaan serupa dibahas di sub-bab 4.2 Pengantar Ekonomi lewat teka-teki pendapatan petani saat panen raya.',
      ),

      h2('Rangkuman'),
      ul(
        'Jevons dan Menger menerbitkan teori nilai berdasarkan utilitas marginal pada 1871, dan Walras pada 1874, dengan pendahulu seperti Dupuit dan Gossen.',
        'Menurut Jevons kebutuhan manusia beragam, air berguna hanya pada tempat, waktu, dan jumlah yang dibutuhkan, dan kerja bukan penyebab nilai.',
        'Kerja mengatur jumlah barang, jumlah menentukan seberapa besar keinginan akan tambahannya, dan keinginan itulah yang mengatur nilai.',
        'Menurut mazhab Austria, nilai sebuah barang ditentukan kebutuhan paling tidak mendesak yang masih dipenuhinya, seperti karung kelima Crusoe.',
        'Air murah karena persediaannya melebihi kebutuhan, berlian mahal karena persediaannya tidak pernah cukup, dan nilai faktor produksi berasal dari nilai barang jadinya.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Jevons menyusun urutan kebutuhan dari pengamatan, bukan dari data. Kini urutan itu bisa diuji dengan Survei Sosial Ekonomi Nasional atau Susenas. BPS membagi penduduk perkotaan menurut golongan pengeluaran per orang sebulan. Sub-bab 4.4 Pengantar Ekonomi sudah menunjukkan bahwa porsi makanan turun dari 66,83 persen di golongan Rp200.000 sampai Rp299.999 ke 40,57 persen di golongan lebih dari Rp1.500.000. Tabel di bawah melihat sisi lainnya, yaitu empat kelompok bukan makanan.',
      ),
      table(
        [
          'Golongan pengeluaran per orang sebulan',
          'Perumahan',
          'Pakaian',
          'Pendidikan',
          'Barang tahan lama',
        ],
        [
          ['Rp200.000 sampai Rp299.999', '17,96', '1,53', '4,72', '0,18'],
          ['Rp300.000 sampai Rp499.999', '20,10', '2,10', '3,28', '0,50'],
          ['Rp500.000 sampai Rp749.999', '20,60', '2,08', '2,77', '0,78'],
          ['Rp750.000 sampai Rp999.999', '22,76', '2,22', '2,85', '1,12'],
          ['Rp1.000.000 sampai Rp1.499.999', '24,80', '2,39', '3,05', '1,65'],
          ['Lebih dari Rp1.500.000', '28,53', '2,55', '4,09', '5,37'],
        ],
        'Porsi empat kelompok bukan makanan dalam persen dari seluruh pengeluaran per orang sebulan, perkotaan 2025, dihitung dari tabel Susenas BPS. Perumahan termasuk bahan bakar, penerangan, dan air.',
      ),
      image(
        '/images/ekonomi/bukan-makanan-kota-2025.png',
        'Diagram garis porsi empat kelompok bukan makanan menurut enam golongan pengeluaran perkotaan 2025. Garis biru perumahan naik dari 17,96 ke 28,53 persen. Garis oranye barang tahan lama mendatar dekat nol lalu melonjak ke 5,37 persen di golongan teratas. Garis hijau pendidikan mulai dari 4,72 persen, turun ke sekitar 3 persen, lalu naik ke 4,09 persen. Garis putus abu-abu pakaian naik pelan dari 1,53 ke 2,55 persen.',
        640,
        440,
        'Sumbu mendatar menyebut batas bawah tiap golongan. Data tabel Susenas BPS, digambar dengan matplotlib.',
      ),
      p(
        'Porsi perumahan naik di setiap golongan, dari 17,96 ke 28,53 persen. Barang tahan lama paling mencolok. Golongan terbawah membelanjakan Rp503 per orang sebulan untuk barang tahan lama, golongan teratas Rp162.596, sekitar 323 kali lipat, padahal seluruh pengeluaran mereka hanya sekitar 11 kali lipat. Angka ini menggambarkan kalimat Jevons tentang orang yang sudah punya rumah lalu ingin mengisinya dengan perabot. Pakaian naik pelan dari 1,53 ke 2,55 persen.',
      ),
      p(
        'Namun tidak semuanya cocok. Porsi pendidikan tertinggi justru ada di golongan terbawah, 4,72 persen, lalu turun ke 2,77 persen dan naik lagi ke 4,09 persen di golongan teratas. Data ini tidak menjelaskan sebabnya, dan Jevons sendiri menyebut bacaan, bukan biaya sekolah. Ingat juga bahwa tabel ini membandingkan rumah tangga yang berbeda pada tahun yang sama, bukan satu rumah tangga yang makin kaya. Kesimpulan yang jujur hanya ini. Urutan kebutuhan Jevons cocok untuk perumahan dan barang tahan lama, tetapi tidak untuk pendidikan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Revolusi marginal sering diringkas menjadi slogan yang keliru.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Menurut aliran marginal, biaya produksi tidak berpengaruh pada harga"',
            'Jevons menulis bahwa kerja bukan penyebab nilai',
            'Menurut Jevons kerja mengatur jumlah barang dan jumlah itu menentukan nilai. Smart juga mencatat harga barang yang bisa dibuat sesuka hati cenderung sama dengan biaya produksinya',
          ],
          [
            '"Utilitas marginal ditemukan satu orang jenius"',
            'Penemuan besar biasanya dibayangkan sebagai karya satu orang',
            'Jevons dan Menger menerbitkannya pada 1871 dan Walras pada 1874, dan menurut Gide dan Rist sudah ada pendahulu, yaitu Dupuit dan Gossen',
          ],
          [
            '"Ekonom aliran marginal semuanya menolak campur tangan negara"',
            'Kesimpulan mereka tentang persaingan bebas mirip mazhab klasik',
            'Menurut Gide dan Rist, Jevons membela campur tangan negara, dan Walras mengusulkan nasionalisasi tanah serta penghapusan semua pajak',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat memakai utilitas marginal biasanya terjadi pada apa yang dibandingkan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menilai sebuah barang dari kegunaannya yang paling penting',
            'Air memang bisa menyelamatkan nyawa',
            'Menurut Smart yang menentukan nilai bukan utilitas terbesar dan bukan utilitas rata-rata, tetapi utilitas marginal',
          ],
          [
            'Membandingkan utilitas marginal dua orang untuk menentukan siapa yang lebih untung',
            'Keduanya tampak diukur dengan satuan yang sama',
            'Gide dan Rist menegaskan tidak ada ukuran bersama untuk membandingkan keinginan orang yang berbeda. Yang setara adalah dua pilihan dari orang yang sama',
          ],
          [
            'Membaca porsi yang turun sebagai belanja yang berkurang',
            'Porsi pendidikan turun dari 4,72 ke 2,77 persen',
            'Dalam rupiah belanja pendidikan justru naik dari Rp12.945 ke Rp17.751. Porsinya turun karena seluruh pengeluaran naik lebih cepat',
          ],
        ],
      ),

      references(
        {
          label: 'Political economy',
          href: 'https://gutenberg.pglaf.org/3/3/2/1/33219/33219-8.txt',
          source:
            'W. Stanley Jevons, seri Science Primers, D. Appleton 1880, Project Gutenberg eBook 33219, mirror PGLAF',
          note: 'Kata pengantar, Bab II tentang utilitas, dan Bab XI tentang pertukaran',
        },
        {
          label: 'An Introduction to the Theory of Value',
          href: 'https://gutenberg.pglaf.org/7/6/4/7/76470/76470-0.txt',
          source:
            'William Smart, edisi keempat Macmillan 1920, Project Gutenberg eBook 76470, mirror PGLAF',
          note: 'Bab I, IV, V, dan XII tentang nilai subjektif, skala kebutuhan, utilitas marginal, dan biaya produksi',
        },
        {
          label: 'A History of Economic Doctrines',
          href: 'https://gutenberg.pglaf.org/5/7/5/0/57500/57500-0.txt',
          source:
            'Charles Gide dan Charles Rist, terjemahan R. Richards dari edisi kedua 1913, Project Gutenberg eBook 57500, mirror PGLAF',
          note: 'Buku V Bab I tentang kaum hedonis beserta catatan kakinya',
        },
        {
          label:
            'Rata-Rata Pengeluaran per Kapita Sebulan di Daerah Perkotaan Menurut Kelompok Barang dan Golongan Pengeluaran, 2013-2025',
          href: 'https://www.bps.go.id/id/statistics-table/1/OTQyIzE=/rata-rata-pengeluaran-per-kapita-sebulan-di-daerah-perkotaan-menurut-kelompok-barang-dan-golongan-pengeluaran-2013-2025.html',
          source: 'Badan Pusat Statistik',
          note: 'Kolom 2025, dasar tabel porsi kelompok bukan makanan',
        },
      ),
    ],
  ),

  written(
    'keseimbangan-umum',
    'Walras dan Keseimbangan Umum',
    20,
    'Cara berpikir yang melihat semua pasar sekaligus. Walras dan aliran matematis menurut Gide dan Rist, seluruh masyarakat yang dibayangkan berkumpul di satu ruangan, tiga hukum pasar, dua pasar Kopi Pagi yang dihitung dengan aljabar ringan untuk membandingkan keseimbangan parsial dan umum, bukti Arrow dan Debreu bahwa harga keseimbangan memang ada, efisiensi Pareto beserta batasnya, dan kenaikan harga BBM September 2022 yang dibaca dengan kacamata Walras.',
    [
      p(
        'Pada Sabtu 3 September 2022 pukul 14.30 WIB, pemerintah menaikkan harga Pertalite dari Rp7.650 menjadi Rp10.000 per liter. Keputusan itu menyentuh satu pasar, yaitu pasar bahan bakar. Sebulan kemudian, BPS mencatat harga yang naik di daftar yang jauh lebih panjang, dari tarif angkutan dalam kota dan ojek online sampai bakso siap santap, sekaligus harga yang turun, seperti cabai merah dan bawang merah. Apakah semua itu akibat bensin? Untuk menjawabnya, kamu perlu cara berpikir yang melihat banyak pasar sekaligus. Cara berpikir itu dirumuskan Léon Walras pada 1874.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Gambaran sistem Walras berasal dari A History of Economic Doctrines karya Gide dan Rist, karena buku Walras sendiri berbahasa Prancis. Perkembangan sesudahnya dibaca dari siaran pers Nobel Ekonomi 1972 untuk John Hicks dan Kenneth Arrow serta 1983 untuk Gerard Debreu. Contoh Indonesia berasal dari siaran pers Kementerian ESDM tentang harga BBM dan Berita Resmi Statistik BPS tentang inflasi September 2022.',
      ),

      terms(
        {
          term: 'keseimbangan parsial (partial equilibrium)',
          meaning:
            'Analisis satu pasar dengan menganggap harga di pasar lain tetap. Cara inilah yang dipakai hampir semua diagram permintaan dan penawaran di kategori sebelumnya. Contohnya menghitung harga kopi susu sambil menganggap harga teh manis tidak berubah.',
        },
        {
          term: 'keseimbangan umum (general equilibrium)',
          meaning:
            'Keadaan ketika semua pasar seimbang pada saat yang sama, dengan harga yang saling memengaruhi. Menurut siaran pers Nobel 1983, Walras merumuskannya sebagai sistem persamaan untuk permintaan, penawaran, dan kesamaan keduanya di setiap pasar. Contohnya harga kopi susu dan teh manis yang dicari bersama.',
        },
        {
          term: 'jasa produktif (productive services)',
          meaning:
            'Sebutan Walras untuk kesuburan tanah, daya hasil modal, dan tenaga kerja yang dijual pemiliknya kepada pengusaha. Bayarannya menjadi sewa, bunga, dan upah. Contohnya tenaga barista yang dibeli kedai dengan upah.',
        },
        {
          term: 'entrepreneur',
          meaning:
            'Dalam gambaran Walras, pihak di tengah pasar yang membeli jasa produktif dari pemilik tanah, pemilik modal, dan pekerja, lalu menjual hasilnya kepada orang-orang yang sama. Contohnya Bu Rina yang membayar barista lalu menjual kopi kepada para pekerja di sekitar kedainya.',
        },
        {
          term: 'efisiensi Pareto (Pareto efficiency)',
          meaning:
            'Keadaan ketika setiap usaha membuat seseorang lebih baik pasti mengambil sesuatu dari orang lain, sehingga tidak ada pemborosan sama sekali. Istilah ini memakai nama Vilfredo Pareto, ekonom Italia dari aliran matematis menurut Gide dan Rist. Contohnya pembagian dua kue di antara dua anak yang tidak bisa diubah lagi tanpa membuat salah satunya rugi.',
        },
        {
          term: 'bukti eksistensi (existence proof)',
          meaning:
            'Pembuktian matematis bahwa sebuah sistem persamaan benar-benar punya jawaban. Menurut siaran pers Nobel 1983, Arrow dan Debreu membuktikan bahwa harga keseimbangan dalam model pasar seperti milik Walras memang ada. Contohnya menunjukkan bahwa dua persamaan kopi dan teh punya satu pasang harga yang memenuhi keduanya.',
        },
      ),

      h2('1. Walras, orang Prancis di Lausanne'),
      p(
        'Léon Walras menerbitkan bagian pertama Éléments d’Économie politique pure pada 1874. Gide dan Rist menyebutnya doyen, yaitu tokoh paling senior aliran baru itu, dan mencatat bahwa ia terpaksa meninggalkan Prancis untuk mencari lingkungan yang lebih ramah bagi gagasannya. Menurut mereka, sampai belum lama sebelum buku mereka ditulis, hampir tidak ada buku atau kuliah di Prancis yang mengajarkan atau bahkan mengkritik gagasan aliran ini.',
      ),
      p(
        'Walras termasuk aliran matematis. Menurut Gide dan Rist, aliran ini berpijak pada kenyataan bahwa setiap pertukaran bisa ditulis sebagai persamaan. Mereka mencatat bahwa aliran itu umumnya dianggap bermula dari buku Cournot tahun 1838, yang mengganti rumus lama bahwa harga berubah searah permintaan dan berlawanan dengan penawaran dengan rumus baru, yaitu permintaan adalah fungsi dari harga. Cournot sendiri bernasib malang. Selama beberapa tahun tidak satu pun eksemplar bukunya terjual.',
      ),
      p(
        'Gide dan Rist menjelaskan kenapa rumus baru itu penting. Harga memang ditentukan permintaan dan penawaran, tetapi permintaan dan penawaran juga ditentukan harga, sehingga tidak bisa dikatakan mana sebab dan mana akibat. Harga, permintaan, dan penawaran seperti tiga bagian satu mesin yang tidak ada yang bisa bergerak sendirian. Masalahnya adalah menemukan hukum saling ketergantungan di antara ketiganya.',
      ),

      h2('2. Seluruh masyarakat di satu ruangan'),
      p(
        'Gide dan Rist menggambarkan sistem Walras dengan cara yang mudah dibayangkan. Bayangkan seluruh masyarakat berkumpul di satu ruangan, misalnya Bursa Efek London, yang riuh oleh orang yang datang untuk membeli dan menjual sambil meneriakkan harga. Di tengahnya duduk entrepreneur, entah pedagang, pemilik pabrik, atau petani, yang memegang dua peran sekaligus.',
      ),
      p(
        'Pertama, ia membeli apa yang Walras sebut jasa produktif dari pemilik tanah, pemilik modal, dan pekerja, yaitu kesuburan tanah, daya hasil modal, dan tenaga kerja. Bayarannya menjadi sewa bagi pemilik tanah, bunga bagi pemilik modal, dan upah bagi pekerja. Harga setiap jasa naik atau turun sampai jumlah yang ditawarkan sama dengan jumlah yang diminta. Kedua, ia menjual barang hasil pabrik atau kebunnya kepada orang-orang yang sama, yang kini berganti peran menjadi konsumen.',
      ),
      p(
        'Dari sini terlihat sesuatu yang lebih besar. Nilai seluruh jasa produktif harus sama dengan nilai seluruh barang. Entrepreneur tidak mungkin menerima dari konsumen lebih banyak daripada yang ia bayarkan kepada orang-orang itu ketika mereka menjadi produsen, karena dari mana mereka mendapat uang lebih? Menurut Gide dan Rist ini sirkuit tertutup, dan penjelasan itu sangat mirip Economical Table Quesnay yang kamu temui di sub-bab 1.3, hanya saja jauh lebih dekat dengan kenyataan.',
      ),
      p('Di kedua pasar itu, pasar jasa dan pasar barang, harga ditentukan tiga hukum yang sama.'),
      code(
        'text',
        `
        "(a) On the same market there can be only one price for the same class
        of goods.

        (b) This price must be such that the quantity offered and the quantity
        demanded shall exactly coincide.

        (c) The price must be such as will give maximum satisfaction to the
        maximum number of buyers and sellers."

        Terjemahan penulis:
        "(a) Di pasar yang sama hanya bisa ada satu harga untuk barang yang
        sejenis.
        (b) Harga itu harus sedemikian rupa sehingga jumlah yang ditawarkan dan
        jumlah yang diminta tepat sama.
        (c) Harga itu harus memberi kepuasan maksimum kepada jumlah pembeli dan
        penjual yang maksimum."
        `,
        {
          caption:
            'Buku V Bab I bagian III A History of Economic Doctrines, Gide dan Rist. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Ada catatan penting. Menurut Gide dan Rist, bila keseimbangan ini diambil harfiah, entrepreneur menerima persis sebanyak yang ia bayarkan, sehingga tidak mendapat laba. Walras dan Pareto mengakui keanehan ini, yang hanya berlaku dalam persaingan bebas sempurna, dan Gide dan Rist menyebutnya kembali ke rumus lama bahwa dalam persaingan bebas harga jual pasti sama dengan biaya produksi. Sub-bab 3.4 Mikroekonomi sampai pada hasil serupa lewat laba ekonomi nol dalam jangka panjang. Laba nyata, menurut Gide dan Rist, adalah hasil ayunan sistem di sekitar titik keseimbangan yang tidak pernah benar-benar dicapai, seperti ombak di permukaan laut.',
      ),

      h2('3. Sebanyak persamaan, sebanyak yang dicari'),
      p(
        'Kenapa Walras memakai aljabar, bukan gambar? Gide dan Rist menjelaskan bahwa gambar hanya bisa menunjukkan hubungan dua besaran, atau paling banyak tiga. Dengan aljabar, jumlah besaran yang berubah boleh sebanyak apa pun asalkan jumlah persamaannya sama dengan jumlah besaran yang dicari. Itulah cara melihat banyak pasar sekaligus.',
      ),
      p(
        'Sistem Walras yang lengkap memuat sangat banyak pasar. Contoh berikut hanya memakai dua, dengan aljabar ringan, supaya bedanya dengan analisis satu pasar terlihat jelas. Ini ilustrasi di dunia Kopi Pagi, bukan data. Di sebuah kota, kopi susu dan teh manis saling menggantikan, jadi harga yang satu ikut menentukan permintaan yang lain. Sub-bab 4.4 Pengantar Ekonomi sudah menunjukkan bahwa elastisitas silang keduanya positif.',
      ),
      code(
        'text',
        `
        harga dalam ribu rupiah per gelas, jumlah dalam ratus gelas per hari
        Pk harga kopi susu, Pt harga teh manis

        kopi susu   permintaan   Qk = 60 - 2Pk + Pt
                    penawaran    Qk = 2Pk - 10
        teh manis   permintaan   Qt = 20 - 2Pt + Pk
                    penawaran    Qt = 2Pt
        `,
        {
          caption:
            'Dua pasar dalam ilustrasi ini. Semua angka adalah ilustrasi penulis materi ini.',
        },
      ),
      p(
        'Setiap pasar seimbang ketika jumlah yang diminta sama dengan jumlah yang ditawarkan. Persamaan pasar kopi memuat harga teh, dan persamaan pasar teh memuat harga kopi, jadi keduanya harus diselesaikan bersama. Caranya adalah substitusi, langkah yang sama dengan mencari titik potong dua garis.',
      ),
      code(
        'text',
        `
        pasar kopi   60 - 2Pk + Pt = 2Pk - 10   menjadi   4Pk = 70 + Pt
        pasar teh    20 - 2Pt + Pk = 2Pt        menjadi   4Pt = 20 + Pk

        dari pasar teh           Pt = 5 + Pk ÷ 4
        masukkan ke pasar kopi   4Pk = 70 + 5 + Pk ÷ 4
                                 15Pk ÷ 4 = 75
                                 Pk = 20   Pt = 5 + 20 ÷ 4 = 10
        jumlah                   Qk = 2 × 20 - 10 = 30   Qt = 2 × 10 = 20
        `,
        { caption: 'Keseimbangan awal kedua pasar.' },
      ),
      p(
        'Jadi kopi susu Rp20.000 dengan 3.000 gelas sehari, dan teh manis Rp10.000 dengan 2.000 gelas. Dua persamaan, dua harga yang dicari, persis syarat yang disebut Gide dan Rist.',
      ),

      h2('4. Satu guncangan, dua cara menghitung'),
      p(
        'Sekarang harga susu naik. Pada setiap harga, kedai-kedai menawarkan 1.500 gelas kopi susu lebih sedikit daripada sebelumnya, sehingga angka 10 di persamaan penawaran kopi menjadi 25.',
      ),
      p(
        'Cara pertama adalah keseimbangan parsial. Harga teh dianggap tetap Rp10.000, dan hanya pasar kopi yang dihitung ulang. Cara kedua adalah keseimbangan umum. Kedua pasar dihitung bersama, karena harga kopi yang naik membuat sebagian peminum pindah ke teh, harga teh ikut naik, dan harga teh yang naik itu kembali mendorong sebagian orang ke kopi.',
      ),
      code(
        'text',
        `
        penawaran kopi baru   Qk = 2Pk - 25

        parsial, Pt tetap 10
        60 - 2Pk + 10 = 2Pk - 25   menjadi   4Pk = 95
        Pk = 23,75   Qk = 2 × 23,75 - 25 = 22,5

        umum, kedua pasar bersama
        4Pk = 85 + Pt   dan   Pt = 5 + Pk ÷ 4
        15Pk ÷ 4 = 90   maka   Pk = 24   Pt = 5 + 24 ÷ 4 = 11
        Qk = 2 × 24 - 25 = 23   Qt = 2 × 11 = 22
        `,
        { caption: 'Keseimbangan sesudah harga susu naik, dihitung dua cara.' },
      ),
      image(
        '/images/ekonomi/dua-pasar-kopi-teh.png',
        'Dua diagram berdampingan. Kiri pasar kopi susu dengan harga ribu rupiah di sumbu tegak dan ratus gelas per hari di sumbu datar. Garis oranye S0 bergeser ke kiri menjadi garis putus S1, dan garis biru permintaan D0 bergeser sedikit ke kanan menjadi garis putus D1. Titik A di harga 20 dan 30 ratus gelas pindah ke titik B di harga 24 dan 23 ratus gelas. Kanan pasar teh manis dengan garis penawaran S yang tidak bergerak dan permintaan D0 yang bergeser ke kanan menjadi garis putus D1, sehingga titik A di harga 10 dan 20 ratus gelas pindah ke titik B di harga 11 dan 22 ratus gelas.',
        640,
        440,
        'Permintaan kopi bergeser sedikit karena teh ikut mahal, dan permintaan teh bergeser karena kopi mahal. Angkanya ilustrasi, digambar dengan matplotlib.',
      ),
      p(
        'Analisis satu pasar memberi kopi susu Rp23.750, sedangkan analisis dua pasar memberi Rp24.000. Selisih Rp250 terlihat kecil, tetapi kekeliruan yang lebih besar adalah hal yang sama sekali tidak terlihat oleh analisis parsial. Harga teh manis naik dari Rp10.000 ke Rp11.000 dan jumlahnya naik dari 2.000 ke 2.200 gelas, padahal tidak ada apa pun yang berubah di pasar teh. Itulah inti keseimbangan umum. Guncangan di satu pasar merambat ke pasar lain, lalu kembali lagi.',
      ),
      p(
        'Analisis parsial tidak salah. Ia cukup baik bila pengaruh pasar lain kecil, dan jauh lebih mudah dikerjakan. Alfred Marshall, tokoh sub-bab berikutnya, menurut Gide dan Rist justru menganjurkan matematika yang menerangi bagian kecil gerak ekonomi daripada menggambarkan seluruh kerumitannya. Yang penting adalah tahu kapan anggapan harga lain tetap masih masuk akal.',
      ),

      h2('5. Dari Walras ke Arrow dan Debreu'),
      p(
        'Pareto, menurut Gide dan Rist, memuji Walras sebagai orang pertama yang menunjukkan pentingnya persamaan-persamaan ini dan membandingkan penemuannya dengan Principia Newton. Namun pertanyaan dasarnya lama terbuka. Siaran pers Nobel 1983 merangkum perjalanannya sejak Adam Smith.',
      ),
      code(
        'text',
        `
        "Towards the end of the 19th century, Léon Walras formulated this idea
        in mathematical terms as a system of equations"

        Terjemahan penulis:
        "Menjelang akhir abad ke-19, Léon Walras merumuskan gagasan ini dalam
        bahasa matematika sebagai sistem persamaan"
        `,
        {
          caption:
            'Siaran pers Nobel Ekonomi 1983. Gagasan yang dimaksud adalah jawaban Smith bahwa sistem harga mengoordinasikan rencana orang dengan sendirinya. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Siaran pers itu melanjutkan bahwa sistem persamaan Walras baru lama kemudian diperiksa, apakah benar punya jawaban yang bermakna secara ekonomi, dengan kata lain apakah bangunan teori yang sangat penting untuk memahami sistem pasar itu konsisten secara logika. Seorang pemula mungkin mengira cukup menghitung jumlah persamaan dan jumlah besaran seperti di contoh kopi dan teh. Untuk sistem yang besar, itu belum menjamin jawabannya ada dan bermakna.',
      ),
      p(
        'Jawabannya datang dari dua generasi. Menurut siaran pers Nobel 1972, John Hicks dalam Value and Capital tahun 1939 memberi teori ini relevansi ekonomi yang lebih besar, dengan model lengkap yang memuat pasar barang, faktor produksi, kredit, dan uang. Kenneth Arrow lalu memakai matematika yang lebih modern, yaitu teori himpunan cembung. Makalahnya tahun 1954 bersama Gerard Debreu menjadi titik berangkat sebagian besar penelitian sesudahnya. Menurut siaran pers Nobel 1983, Arrow dan Debreu membuktikan bahwa harga keseimbangan memang ada, sehingga model pasar Smith dan Walras konsisten secara logika. Hicks dan Arrow menerima Nobel 1972, Debreu menerima Nobel 1983. Siaran pers 1972 mengeja namanya Gerhard, sedangkan siaran pers 1983 untuk dirinya sendiri mengeja Gerard, dan sub-bab ini mengikuti yang kedua.',
      ),

      h2('6. Efisiensi Pareto dan batasnya'),
      p(
        'Siaran pers Nobel 1983 juga mengajukan pertanyaan yang bisa ditelusuri sampai Adam Smith. Apakah tangan tak terlihat pasar membawa pemakaian sumber daya yang langka secara efisien? Efisien di sini berarti keadaan ketika setiap usaha membuat seseorang lebih baik pasti mengambil sesuatu dari orang lain, keadaan tanpa pemborosan sama sekali. Menurut siaran pers itu, sudah lama diketahui bahwa pembentukan harga pasar dalam keadaan tertentu punya sifat efisien seperti ini, tetapi sifat dan cakupan syarat-syaratnya baru dijelaskan dan dianalisis rinci lewat kerja Debreu dan para penerusnya. Siaran pers Nobel 1972 menyebut teorema tentang optimalitas Pareto dari keseimbangan persaingan, yang diperumum oleh Arrow. Sub-bab 3.5 Mikroekonomi membahas efisiensi persaingan sempurna dengan alat yang lebih sederhana.',
      ),
      p(
        'Kata syarat-syarat itu penting. Siaran pers Nobel 1972 mencatat bahwa Arrow juga menunjukkan adanya kecenderungan umum alokasi sumber daya yang tidak optimal antara penelitian dan investasi modal fisik. Bersama Leonid Hurwicz, Arrow menganalisis kemungkinan keputusan terdesentralisasi dalam masyarakat yang sistem harganya ditetapkan otoritas pusat, soal yang dekat dengan perdebatan perencanaan di sub-bab 3.3.',
      ),
      p(
        'Pareto sendiri, menurut Gide dan Rist, berhati-hati dengan kesimpulannya. Menurut mereka Pareto bahkan berpendapat bahwa secara teori kesejahteraan maksimum juga bisa dicapai dalam rezim kolektivis, walaupun ia tidak menganggapnya sudah mungkin dilaksanakan.',
      ),
      code(
        'text',
        `
        "we have assumed the existence of private property. But to assume on the
        strength of the conclusion which we have established that a régime of
        private property gives the maximum of well-being would clearly be to beg
        the question."

        Terjemahan penulis:
        "kami telah mengandaikan adanya hak milik pribadi. Namun mengandaikan,
        berdasarkan kesimpulan yang telah kami buktikan, bahwa rezim hak milik
        pribadi memberi kesejahteraan maksimum jelas berarti berputar dalam
        lingkaran."
        `,
        {
          caption:
            'Pareto dikutip Gide dan Rist, catatan kaki 1137 untuk Buku V Bab I. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),

      h2('Coba sendiri'),
      p(
        'Ulangi hitungan dua pasar, tetapi kali ini harga susu turun, sehingga pada setiap harga kedai-kedai menawarkan 1.500 gelas lebih banyak dari keadaan awal. Penawaran kopi menjadi `Qk = 2Pk + 5`. Hitung harga kopi susu dengan cara parsial dan dengan cara umum, lalu lihat apa yang terjadi pada harga teh manis.',
      ),
      code(
        'text',
        `
        penawaran kopi baru   Qk = 2Pk + 5

        parsial, Pt tetap 10
        60 - 2Pk + 10 = 2Pk + 5   menjadi   4Pk = 65
        Pk = 16,25   Qk = 2 × 16,25 + 5 = 37,5

        umum, kedua pasar bersama
        4Pk = 55 + Pt   dan   Pt = 5 + Pk ÷ 4
        15Pk ÷ 4 = 60   maka   Pk = 16   Pt = 5 + 16 ÷ 4 = 9
        Qk = 2 × 16 + 5 = 37   Qt = 2 × 9 = 18
        `,
        { caption: 'Jawaban Coba sendiri. Semua angka adalah ilustrasi penulis materi ini.' },
      ),
      p(
        'Arahnya terbalik tetapi pelajarannya sama. Analisis parsial memberi Rp16.250, analisis umum Rp16.000, dan harga teh manis ikut turun dari Rp10.000 ke Rp9.000 walaupun tidak ada yang berubah di pasar teh.',
      ),

      h2('Rangkuman'),
      ul(
        'Walras menerbitkan bagian pertama Éléments pada 1874 dan merumuskan seluruh pasar sebagai sistem persamaan yang saling bergantung.',
        'Dalam gambaran Walras, entrepreneur membeli jasa produktif dan menjual barang kepada orang-orang yang sama, sehingga perekonomian menjadi sirkuit tertutup.',
        'Keseimbangan parsial menganggap harga pasar lain tetap, sedangkan keseimbangan umum mencari semua harga bersama dan menangkap rambatan antarpasar.',
        'Arrow dan Debreu membuktikan bahwa harga keseimbangan dalam model seperti milik Walras memang ada, dan Hicks, Arrow, serta Debreu menerima Nobel.',
        'Efisiensi Pareto dari keseimbangan persaingan berlaku dengan syarat tertentu, dan Pareto sendiri menolak menjadikannya bukti bahwa hak milik pribadi pasti terbaik.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Sub-bab 5.2 Makroekonomi memakai kenaikan harga BBM 3 September 2022 untuk menjelaskan pergeseran penawaran agregat. Di sini peristiwa yang sama dibaca dengan kacamata Walras, yaitu pasar mana saja yang bergerak. Pertalite naik dari Rp7.650 menjadi Rp10.000 per liter, solar bersubsidi dari Rp5.150 menjadi Rp6.800, dan Pertamax dari Rp12.500 menjadi Rp14.500.',
      ),
      table(
        ['Arah harga', 'Komoditas yang disebut BPS untuk September 2022'],
        [
          [
            'Naik',
            'Beras, telur ayam ras, rokok kretek filter, rokok kretek, air kemasan, bahan bakar rumah tangga, bensin, tarif angkutan dalam kota, solar, tarif angkutan antar kota, tarif kendaraan roda 2 online, tarif kendaraan roda 4 online, uang kuliah akademi atau perguruan tinggi, dan bakso siap santap',
          ],
          [
            'Turun',
            'Bawang merah, cabai merah, minyak goreng, tomat, cabai rawit, ikan segar, tarif angkutan udara, dan emas perhiasan',
          ],
        ],
        'Komoditas yang harganya naik dan turun pada September 2022 menurut BRS BPS No. 68/10/Th. XXV.',
      ),
      p(
        'Dari empat belas komoditas yang naik, enam langsung berkaitan dengan bahan bakar kendaraan dan angkutan, yaitu bensin, solar, tarif angkutan dalam kota, tarif angkutan antar kota, serta tarif kendaraan online roda dua dan roda empat. Andil kelompok transportasi 1,08 poin dari inflasi bulanan 1,17 persen, atau 92,31 persen dari seluruh inflasi bulan itu. Bensin sendiri memberi andil 0,89 poin, tarif angkutan dalam kota 0,09 poin, solar dan tarif angkutan antar kota masing-masing 0,03 poin, kendaraan online roda dua 0,02 poin, dan roda empat 0,01 poin.',
      ),
      p(
        'Bagi Walras, daftar ini gambaran keseimbangan umum. Bensin adalah bahan yang dibeli pengusaha angkutan dan pengemudi ojek, sehingga harga di pasar mereka ikut bergerak. Namun daftar yang turun mengingatkan bahwa setiap pasar juga punya keadaannya sendiri. Cabai merah dan bawang merah turun pada bulan yang sama, dan BRS hanya mencantumkannya tanpa mengaitkannya dengan BBM. Apakah kenaikan beras, rokok, atau bakso berasal dari BBM juga tidak bisa disimpulkan dari daftar ini saja. Keseimbangan umum tidak berarti semua harga bergerak searah. Artinya setiap harga dipengaruhi harga-harga lain sekaligus oleh keadaan pasarnya sendiri, dan karena itu satu sebab tidak bisa dibaca dari satu daftar.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Keseimbangan umum sering dibaca lebih jauh daripada yang dibuktikannya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Keseimbangan umum membuktikan pasar bebas selalu paling efisien"',
            'Arrow dan Debreu membuktikan harga keseimbangan memang ada',
            'Siaran pers Nobel 1983 menekankan syarat-syarat efisiensi yang harus dipenuhi, dan siaran pers 1972 mencatat Arrow menunjukkan kecenderungan alokasi yang tidak optimal untuk penelitian',
          ],
          [
            '"Ekonom matematis mengaku bisa mengukur perasaan orang"',
            'Mereka menulis kepuasan sebagai angka dan kurva',
            'Menurut Gide dan Rist mereka tidak mengukur keinginan. Mereka hanya menyatakan dalam uang nilai yang kita berikan pada mendapat atau kehilangan sebuah barang, seperti yang kita semua lakukan',
          ],
          [
            '"Keseimbangan berarti ekonomi diam dan tidak ada yang berubah"',
            'Kata keseimbangan terdengar seperti keadaan berhenti',
            'Menurut Gide dan Rist setiap gangguan memicu kecenderungan kembali ke keseimbangan, dan laba nyata adalah ayunan di sekitar titik yang tidak pernah benar-benar dicapai',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat memakai keseimbangan umum biasanya terjadi pada apa yang dianggap tetap.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung satu pasar sambil menganggap harga barang pengganti tetap, padahal ikut berubah',
            'Itulah cara yang dipakai hampir semua diagram',
            'Dalam ilustrasi kopi dan teh, analisis parsial memberi Rp23.750 dan analisis umum Rp24.000, dan kenaikan harga teh ke Rp11.000 tidak terlihat sama sekali',
          ],
          [
            'Mencoba mencari dua harga hanya dari persamaan pasar kopi',
            'Persamaan pasar kopi sudah memuat harga kopi',
            'Persamaan itu juga memuat harga teh, jadi dua besaran butuh dua persamaan. Gide dan Rist menulis jumlah persamaan harus sama dengan jumlah besaran yang dicari',
          ],
          [
            'Membaca semua komoditas yang naik pada September 2022 sebagai akibat BBM',
            'Kenaikannya tercatat sebulan setelah harga BBM naik',
            'Daftar BPS tidak menyebut sebab untuk setiap komoditas, dan pada bulan yang sama cabai merah dan bawang merah justru turun',
          ],
        ],
      ),

      references(
        {
          label: 'A History of Economic Doctrines',
          href: 'https://gutenberg.pglaf.org/5/7/5/0/57500/57500-0.txt',
          source:
            'Charles Gide dan Charles Rist, terjemahan R. Richards dari edisi kedua 1913, Project Gutenberg eBook 57500, mirror PGLAF',
          note: 'Buku V Bab I bagian I, III, dan IV tentang aliran matematis dan sistem Walras, serta catatan kaki 1119, 1127, 1128, dan 1137',
        },
        {
          label: 'The Prize in Economics 1983, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1983/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1983',
          note: 'Walras, bukti keberadaan harga keseimbangan oleh Arrow dan Debreu, dan efisiensi',
        },
        {
          label: 'The Prize in Economics 1972, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1972/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1972',
          note: 'Hicks, Arrow, makalah 1954 bersama Debreu, dan optimalitas Pareto',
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
          note: 'Komoditas yang naik dan turun serta andil kelompok transportasi September 2022',
        },
      ),
    ],
  ),

  written(
    'alfred-marshall',
    'Alfred Marshall dan Ekonomi Neoklasik',
    17,
    'Marshall dan Cambridge menurut halaman resmi universitas itu, Principles of Economics 1890 yang menyatukan sisi permintaan dan sisi penawaran, elastisitas dan surplus konsumen seperti dijelaskan Gide dan Rist, manusia dari darah dan daging, matematika secukupnya, modal yang ditanamkan pada manusia, para penerusnya di Cambridge, dan analisis biaya manfaat yang kini diwajibkan Perpres 38 Tahun 2015 untuk proyek kerja sama pemerintah dan badan usaha.',
    [
      p(
        'Hampir setiap diagram di Pengantar Ekonomi memakai dua garis yang bersilangan, permintaan yang menurun dan penawaran yang naik. Cara menggambar ini sudah begitu biasa sampai jarang ditanya dari mana asalnya. Menurut Fakultas Ekonomi Universitas Cambridge, Alfred Marshall memaparkan analisis geometris permintaan dan penawaran dalam Principles of Economics pada 1890. Gide dan Rist, yang edisi kedua sejarah pemikiran ekonominya terbit pada 1913, menyebutnya ahli teori modern terbesar.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Principles of Economics tidak ditemukan saat koleksi Project Gutenberg ditelusuri untuk bab ini, dan rencana kategori ini hanya memakai perpustakaan digital resmi. Karena itu kata-kata Marshall di sub-bab ini dikutip lewat Gide dan Rist, yang menyebut bab dan bagian Principles yang mereka kutip, dan lewat Perpustakaan Digital Universitas Cambridge. Kedudukan Marshall di Cambridge berasal dari halaman resmi Fakultas Ekonomi dan Perpustakaan Marshall. Contoh Indonesia berasal dari Peraturan Presiden Nomor 38 Tahun 2015 di JDIH BPK.',
      ),

      terms(
        {
          term: 'ekonomi neoklasik (neoclassical economics)',
          meaning:
            'Aliran yang memakai utilitas marginal dan keseimbangan untuk melanjutkan karya ekonom klasik. Gide dan Rist menyebut aliran baru itu pada dasarnya neoklasik, dan halaman Fakultas Ekonomi Cambridge menyebut Marshall salah satu pendirinya. Contohnya penjelasan harga kopi lewat permintaan dan penawaran sekaligus.',
        },
        {
          term: 'elastisitas (elasticity)',
          meaning:
            'Seberapa peka jumlah yang diminta terhadap perubahan harga. Gide dan Rist memakai istilah Marshall ini untuk menjelaskan kenapa kurva permintaan ada yang landai dan ada yang curam. Contohnya garam dapur yang hampir tidak bertambah lakunya walaupun harganya turun banyak.',
        },
        {
          term: 'surplus konsumen (consumer surplus)',
          meaning:
            'Selisih antara harga tertinggi yang rela dibayar pembeli dan harga yang benar-benar ia bayar. Menurut Gide dan Rist, Marshall menamainya consumer’s rent. Contohnya pembeli gandum yang rela membayar 25 shilling tetapi cukup membayar 20 shilling.',
        },
        {
          term: 'hukum ekonomi (economic law)',
          meaning:
            'Menurut Marshall seperti dikutip Gide dan Rist, pernyataan tentang kecenderungan ekonomi, bukan kepastian. Contohnya pernyataan bahwa harga yang naik cenderung mengurangi jumlah yang diminta, yang bisa tidak terjadi bila ada gangguan lain.',
        },
        {
          term: 'modal manusia (human capital)',
          meaning:
            'Kemampuan yang ditanamkan pada diri orang lewat pendidikan dan pelatihan, yang menurut sub-bab 6.3 Mikroekonomi menaikkan produk marginalnya. Contohnya pelatihan yang membuat seorang barista bekerja lebih cepat dan rapi.',
        },
        {
          term: 'analisis biaya manfaat (cost-benefit analysis)',
          meaning:
            'Penilaian sebuah proyek dengan membandingkan seluruh biaya dan seluruh manfaatnya bagi masyarakat, termasuk manfaat yang tidak dibayar lewat harga. Menurut siaran pers Nobel 1972, surplus konsumen hasil revisi Hicks berpengaruh besar di bidang ini. Contohnya menimbang biaya sebuah jembatan dengan manfaat waktu tempuh yang dihemat warga.',
        },
      ),

      h2('1. Marshall dan Cambridge'),
      p(
        'Halaman sejarah Fakultas Ekonomi Universitas Cambridge menyebut Marshall salah satu pendiri ekonomi neoklasik. Sebagai Profesor Ekonomi Politik, pada 1903 ia mendirikan apa yang kemudian menjadi Economics Tripos, program sarjana ekonomi di Cambridge. Halaman yang sama menyebut ia kemudian mengembangkan teori kuantitas uang untuk memahami ekonomi secara makro.',
      ),
      p(
        'Istrinya, Mary Paley Marshall, termasuk perempuan pertama yang diterima belajar di Newnham College pada 1871 dan salah satu yang pertama lulus ujian tripos Ilmu Moral, tetapi sebagai perempuan ia tidak bisa diwisuda. Ia diundang menjadi dosen ekonomi perempuan pertama dan menerbitkan The Economics of Industry bersama suaminya pada 1879. Perpustakaan Marshall didirikan setelah Alfred wafat pada 1924. Menurut Perpustakaan Digital Universitas Cambridge, Mary menjadi pustakawan sukarelanya selama hampir dua puluh tahun sampai pensiun pada usia 87 tahun.',
      ),
      p(
        'Menurut Perpustakaan Marshall, Principles of Economics menjadi buku teks inti di Cambridge dan di tempat lain selama bertahun-tahun. Jilid pertamanya terbit pada 1890 dan disambut pujian di seluruh dunia, sehingga Marshall dikenal sebagai salah satu ekonom terkemuka di zamannya. Murid-muridnya yang terpenting antara lain Mary Paley sendiri dan John Maynard Keynes, tokoh Bab 5.',
      ),

      h2('2. Dua sisi satu teori nilai'),
      p(
        'Bab 2 sampai sub-bab 4.1 memperlihatkan dua jawaban yang tampak bertentangan. Ekonom klasik menjelaskan nilai dari biaya, yaitu sisi penawaran. Jevons dan mazhab Austria menjelaskannya dari utilitas marginal, yaitu sisi permintaan. Smart, penulis buku mazhab Austria di sub-bab 4.1, menulis pada 1910 bahwa sebenarnya hanya ada satu teori nilai.',
      ),
      code(
        'text',
        `
        "the one Theory of Value (for there is only one, however much
        individuals may emphasise the demand side or the supply side)"

        Terjemahan penulis:
        "satu-satunya Teori Nilai (karena memang hanya ada satu, betapapun orang
        menekankan sisi permintaan atau sisi penawaran)"
        `,
        {
          caption:
            'Kata pengantar edisi kedua An Introduction to the Theory of Value, Smart 1910. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Dalam kata pengantar yang sama, Smart menyebut Principles karya Marshall sebagai buku klasik yang telah membentuk pemikiran ekonomi modern, dan meminta mahasiswanya mempelajari ringkasan kuliahnya bersama Buku III Principles. Gide dan Rist mencatat bahwa aliran baru tidak lagi mencari mana sebab dan mana akibat antara biaya produksi dan harga. Di antara keduanya ada semacam tarik-menarik menuju keseimbangan, karena setiap kekurangan atau kelebihan barang langsung memicu kekuatan yang mengembalikannya. Itulah gagasan yang kamu pakai di Pengantar Ekonomi Bab 3, harga keseimbangan di titik potong permintaan dan penawaran.',
      ),

      h2('3. Elastisitas dan kurva yang berbeda-beda'),
      p(
        'Gide dan Rist menggambarkan kurva permintaan sebagai garis yang turun ketika harga naik, sampai menyatu dengan sumbu ketika permintaannya habis. Menurut mereka bentuk kurvanya berbeda untuk setiap barang. Ada yang landai dan ada yang curam, tergantung pada besar kecilnya elastisitas permintaan, seperti dikatakan Marshall. Setiap barang seolah punya kurva khasnya sendiri, sehingga secara teori barang itu bisa dikenali di antara seratus barang lain.',
      ),
      p(
        'Mereka memberi contoh. Garam dapur hampir tidak bertambah lakunya walaupun harganya turun banyak. Berlian bahkan bisa kurang diminati bila harganya jatuh terlalu jauh, karena menjadi terlalu murah. Sebaliknya, untuk barang yang mulai terjangkau banyak orang, penurunan harga sedikit saja bisa membawa lapisan pembeli baru, karena dompet tipis jauh lebih banyak daripada dompet tebal. Pengantar Ekonomi Bab 4 membahas alat ini secara lengkap, termasuk cara menghitungnya dengan metode titik tengah.',
      ),

      h2('4. Surplus konsumen'),
      p(
        'Gide dan Rist menjelaskan gagasan Marshall yang lain lewat pasar gandum. Misalkan harganya 20 shilling. Ada pembeli yang sebenarnya rela membayar 25 shilling daripada tidak mendapatkannya, dan ada yang rela 24, 23, 22 shilling, dan seterusnya. Semua membayar 20 shilling, sehingga hampir setiap pembeli mendapat kelebihan.',
      ),
      code(
        'text',
        `
        "Every one of those who ex hypothesi only pay 20s. gains a surplus which
        Professor Marshall has called consumer's rent"

        Terjemahan penulis:
        "Setiap orang yang menurut anggapan ini hanya membayar 20 shilling
        mendapat kelebihan yang oleh Profesor Marshall disebut consumer's rent"
        `,
        {
          caption:
            'Gide dan Rist, catatan kaki 1116 untuk Buku V Bab I, yang merujuk Principles Buku III Bab 6. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Gide dan Rist, Marshall memilih nama itu supaya mudah dibandingkan dengan sewa produsen, yang sudah lama dikenal. Mereka sendiri mengingatkan bahwa kemiripannya hanya pada kata. Sewa konsumen bersifat subjektif, sedangkan sewa produsen bisa diperjualbelikan. Kesimpulan yang lebih aman menurut mereka adalah bahwa harga yang sama tidak berarti kepuasan yang sama bagi orang yang berbeda.',
      ),
      p(
        'Gagasan ini hidup terus. Siaran pers Nobel 1972 menyebut bahwa John Hicks merevisi konsep surplus konsumen, dan dalam bentuk barunya konsep itu berpengaruh besar, antara lain dalam analisis biaya dan manfaat. Sub-bab 5.1 Pengantar Ekonomi memakai surplus konsumen dan surplus produsen untuk mengukur untung rugi pasar dengan luas segitiga di diagram.',
      ),

      h2('5. Manusia dari darah dan daging'),
      p(
        'Aliran baru sering dituduh menganggap manusia sebagai mesin pencari keuntungan. Gide dan Rist mengutip Marshall ketika membahas kritik mazhab sejarah Jerman terhadap manusia ekonomi yang abstrak.',
      ),
      code(
        'text',
        `
        "with man as he is; not with an abstract or 'economic' man, but a man of
        flesh and blood."

        Terjemahan penulis:
        "dengan manusia apa adanya, bukan dengan manusia abstrak atau manusia
        'ekonomi', tetapi manusia dari darah dan daging."
        `,
        {
          caption:
            'Marshall dikutip Gide dan Rist di Buku IV Bab I, dari Principles Buku I Bab 5. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Gide dan Rist, Marshall menjelaskan bahwa ekonom memberi perhatian khusus pada keinginan mendapat uang bukan karena ingin mengubah ilmu ini menjadi sejarah alam tentang keegoisan. Alasannya, uang adalah satu-satunya alat yang mudah untuk mengukur dorongan manusia dalam skala besar. Marshall juga memakai ungkapan Mill bahwa hukum ekonomi adalah pernyataan tentang kecenderungan ekonomi. Gide dan Rist menambahkan bahwa hukum seperti ini hanya benar selama tidak ada gangguan lain. Menurut mereka, Marshall sendiri mencatat bahwa hukum fisika dan kimia pun berubah ketika fakta baru membuat rumus lama tidak memadai.',
      ),

      h2('6. Matematika secukupnya'),
      p(
        'Cambridge menyebut Marshall memaparkan analisis geometris permintaan dan penawaran. Namun menurut Gide dan Rist, Marshall sendiri menyatakan berpihak pada metode biologis dan menganjurkan agar diagram dan kurva dipakai sesedikit mungkin. Gide dan Rist menutup bab mereka tentang aliran baru dengan nasihat seorang ekonom yang menurut mereka menguasai aliran matematis sekaligus aliran klasik, dan catatan kakinya menunjuk tulisan Marshall di Economic Journal Maret 1898.',
      ),
      code(
        'text',
        `
        "The most useful applications of mathematics to economics are those
        which are short and simple and which employ few symbols; and which aim
        at throwing a bright light on some small part of the great economic
        movement rather than at representing its endless complexities."

        Terjemahan penulis:
        "Penerapan matematika yang paling berguna dalam ekonomi adalah yang
        singkat dan sederhana dan memakai sedikit simbol, dan yang bertujuan
        menerangi dengan jelas sebagian kecil gerak ekonomi yang besar, bukan
        menggambarkan kerumitannya yang tak berujung."
        `,
        {
          caption:
            'Marshall 1898, dikutip Gide dan Rist di akhir Buku V Bab I, catatan kaki 1147. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Kalimat ini bisa dibaca sebagai alasan analisis parsial di sub-bab 4.2 tetap berguna. Satu pasar yang diterangi dengan jelas sering lebih bermanfaat daripada seluruh perekonomian yang ditulis dalam persamaan yang tidak bisa dipahami pembacanya. Kategori ini sendiri berusaha mengikuti nasihat itu dengan memakai aljabar ringan saja.',
      ),

      h2('7. Modal yang paling berharga'),
      code(
        'text',
        `
        "The most valuable of all capital is that invested in human beings"

        Terjemahan penulis:
        "Modal yang paling berharga dari semuanya adalah yang ditanamkan pada
        manusia"
        `,
        {
          caption:
            'Marshall, Principles Buku VI Bab IV, dikutip di halaman koleksi Marshall Perpustakaan Digital Universitas Cambridge. Terjemahan Indonesia ditulis penulis materi ini.',
        },
      ),
      p(
        'Halaman koleksi itu menulis tahun 1833 di belakang kutipannya, padahal halaman sejarah fakultas dan halaman Perpustakaan Marshall sama-sama menyebut Principles terbit pada 1890. Salah ketik bisa muncul bahkan di halaman lembaga resmi, jadi tahun dan angka selalu dicocokkan dengan sumber kedua.',
      ),
      p(
        'Gagasan ini dekat dengan modal manusia di sub-bab 6.3 Mikroekonomi, yang memakai data BPS untuk menunjukkan upah buruh berpendidikan tinggi jauh di atas upah buruh berpendidikan SD ke bawah. Di Indonesia, pentingnya pendidikan juga tertulis di konstitusi. Pasal 31 ayat (4) UUD 1945 hasil perubahan keempat mewajibkan negara memprioritaskan anggaran pendidikan sekurang-kurangnya dua puluh persen dari APBN serta dari APBD. Sub-bab 8.1 Makroekonomi menunjukkan bagaimana angka itu dipenuhi dalam APBN 2026 dan diuji di Mahkamah Konstitusi.',
      ),

      h2('8. Para penerus di Cambridge'),
      p(
        'Menurut halaman sejarah Fakultas Ekonomi Cambridge, jabatan profesor Marshall diteruskan Arthur Cecil Pigou, yang meletakkan dasar ekonomi publik modern dalam The Economics of Welfare pada 1920. Pajak Pigou di sub-bab 7.3 Mikroekonomi memakai namanya. Murid Marshall, John Maynard Keynes, menjadi tokoh paling menonjol di fakultas itu di antara dua perang dunia dan meletakkan dasar makroekonomi Keynesian, yang dibahas di Bab 5. Joan Robinson dalam The Economics of Imperfect Competition tahun 1933 menganalisis pasar ketika perusahaan punya kekuatan pasar dan memperkenalkan antara lain gagasan monopsoni, yang kamu temui di sub-bab 6.4 Mikroekonomi.',
      ),
      table(
        ['Tokoh', 'Karya menurut Cambridge', 'Tempatnya di kurikulum ini'],
        [
          [
            'Alfred Marshall',
            'Principles of Economics, 1890',
            'Diagram permintaan dan penawaran di Pengantar Ekonomi',
          ],
          [
            'Mary Paley Marshall',
            'The Economics of Industry bersama suaminya, 1879',
            'Dosen ekonomi perempuan pertama di Cambridge',
          ],
          [
            'Arthur Cecil Pigou',
            'The Economics of Welfare, 1920',
            'Pajak Pigou, sub-bab 7.3 Mikroekonomi',
          ],
          [
            'John Maynard Keynes',
            'The General Theory of Employment, Interest and Money',
            'Bab 5 kategori ini',
          ],
          [
            'Joan Robinson',
            'The Economics of Imperfect Competition, 1933',
            'Monopsoni, sub-bab 6.4 Mikroekonomi',
          ],
        ],
        'Marshall dan para penerusnya menurut halaman sejarah Fakultas Ekonomi Universitas Cambridge.',
      ),

      h2('Coba sendiri'),
      p(
        'Pakai angka Gide dan Rist. Harga gandum 20 shilling, dan empat pembeli rela membayar paling tinggi 25, 24, 23, dan 22 shilling. Hitung surplus konsumen keempatnya. Lalu misalkan harga turun menjadi 19 shilling dan keempat pembeli itu tetap membeli satu takaran. Berapa surplus mereka sekarang?',
      ),
      code(
        'text',
        `
        harga 20 shilling
        pembeli 1   25 - 20 = 5
        pembeli 2   24 - 20 = 4
        pembeli 3   23 - 20 = 3
        pembeli 4   22 - 20 = 2
        jumlah      5 + 4 + 3 + 2 = 14 shilling

        harga 19 shilling
        jumlah      6 + 5 + 4 + 3 = 18 shilling
        bertambah   18 - 14 = 4 shilling, yaitu 1 shilling untuk tiap pembeli
        `,
        {
          caption:
            'Jawaban Coba sendiri. Angka 25, 24, 23, 22, dan 20 shilling berasal dari catatan kaki Gide dan Rist, harga 19 shilling ilustrasi penulis materi ini.',
        },
      ),
      p(
        'Keempat pembeli membayar harga yang sama, tetapi surplus mereka berbeda, dari 5 sampai 2 shilling. Itulah maksud Gide dan Rist bahwa harga yang sama tidak berarti kepuasan yang sama. Ketika harga turun 1 shilling, surplus bertambah 4 shilling karena setiap pembeli lama menghemat 1 shilling. Bila ada pembeli baru yang hanya rela membayar 19 shilling, ia ikut membeli tetapi surplusnya nol.',
      ),

      h2('Rangkuman'),
      ul(
        'Menurut Universitas Cambridge, Marshall memaparkan analisis geometris permintaan dan penawaran dalam Principles of Economics tahun 1890 dan mendirikan Economics Tripos pada 1903.',
        'Smart menulis bahwa hanya ada satu teori nilai, betapapun orang menekankan sisi permintaan atau sisi penawaran, dan menyebut Principles sebagai buku klasik yang membentuk pemikiran ekonomi modern.',
        'Elastisitas menjelaskan kenapa kurva permintaan setiap barang berbeda, dan surplus konsumen yang dinamai Marshall consumer’s rent kemudian direvisi Hicks dan dipakai dalam analisis biaya manfaat.',
        'Marshall menyatakan ekonom membahas manusia dari darah dan daging, dan menganjurkan matematika yang singkat, sederhana, dan menerangi bagian kecil perekonomian.',
        'Pigou, Keynes, dan Joan Robinson meneruskan tradisi Cambridge, dan gagasan mereka dipakai di Mikroekonomi serta Bab 5 kategori ini.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Jalur dari surplus konsumen Marshall ke analisis biaya manfaat sampai juga ke peraturan Indonesia. Peraturan Presiden Nomor 38 Tahun 2015 mengatur Kerjasama Pemerintah dengan Badan Usaha atau KPBU dalam penyediaan infrastruktur. Menurut JDIH BPK statusnya berlaku, dan peraturan ini mencabut Perpres 67 Tahun 2005 beserta tiga perubahannya.',
      ),
      table(
        ['Huruf', 'Yang dipertimbangkan paling kurang, menurut Pasal 21 ayat (2)'],
        [
          [
            'a',
            'Kesesuaian dengan Rencana Pembangunan Jangka Menengah Nasional atau Daerah dan rencana strategis sektor infrastruktur',
          ],
          ['b', 'Kesesuaian dengan Rencana Tata Ruang dan Wilayah'],
          ['c', 'Keterkaitan antar sektor infrastruktur dan antar wilayah'],
          ['d', 'Analisa biaya manfaat dan sosial'],
          ['e', 'Analisa nilai manfaat uang atau Value for Money'],
        ],
        'Pertimbangan identifikasi penyediaan infrastruktur yang akan dikerjasamakan dengan badan usaha, Pasal 21 ayat (2) Perpres 38 Tahun 2015.',
      ),
      p(
        'Huruf d adalah tempat gagasan Marshall dan Hicks bekerja. Manfaat sebuah jembatan atau jalan bagi pemakainya tidak hanya sebesar tarif yang mereka bayar. Selisih antara yang rela mereka bayar dan yang benar-benar mereka bayar adalah surplus konsumen, dan bagian itu tidak tercatat di pendapatan proyek. Pasal ini tidak menyebut istilah surplus konsumen dan tidak mengatur cara menghitungnya, jadi hubungan ini adalah penafsiran, bukan isi peraturan. Huruf c juga menarik, karena keterkaitan antar sektor dan antar wilayah dekat dengan pertanyaan keseimbangan umum di sub-bab 4.2.',
      ),
      p(
        'Perhatikan juga bahwa huruf d menulis analisa biaya manfaat dan sosial, bukan analisis biaya manfaat sosial. Bahasa peraturan dikutip apa adanya, dan bila ingin tahu cara analisis itu dijalankan, pembaca harus mencari peraturan pelaksananya, bukan menebak dari satu frasa.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Marshall sering diingat lewat diagramnya saja.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Marshall yang pertama menggambar kurva permintaan"',
            'Analisis geometris permintaan dan penawaran memang dipaparkan dalam Principles',
            'Menurut Gide dan Rist, insinyur Dupuit yang pertama memakai kurva permintaan, dan Cournot sudah menulis permintaan sebagai fungsi harga pada 1838',
          ],
          [
            '"Ekonomi neoklasik menganggap manusia mesin pencari untung"',
            'Teorinya bertumpu pada pilihan yang dihitung',
            'Marshall menulis bahwa ekonom membahas manusia apa adanya, manusia dari darah dan daging, dan memakai uang karena uang alat ukur yang mudah',
          ],
          [
            '"Marshall menyukai matematika yang rumit"',
            'Ia menguasai aliran matematis',
            'Menurut Gide dan Rist, Marshall menganjurkan diagram dan kurva dipakai sesedikit mungkin, dan menulis bahwa penerapan matematika paling berguna adalah yang singkat dan sederhana',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat memakai alat Marshall biasanya terjadi pada selisih dan sumber.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung surplus konsumen dari harga tertinggi yang rela dibayar, bukan dari selisihnya',
            'Harga tertinggi itu angka yang paling mudah diingat',
            'Pembeli yang rela membayar 25 shilling dan membayar 20 shilling mendapat surplus 5 shilling, bukan 25 shilling',
          ],
          [
            'Menganggap surplus konsumen tercatat di pendapatan penjual',
            'Pembeli dan penjual bertemu di transaksi yang sama',
            'Surplus konsumen adalah kelebihan di pihak pembeli. Penjual hanya menerima harga, dan menurut Gide dan Rist surplus itu bersifat subjektif',
          ],
          [
            'Mempercayai tahun di satu halaman resmi tanpa membandingkan',
            'Halamannya milik universitas tempat Marshall mengajar',
            'Halaman koleksi Perpustakaan Digital Cambridge menulis 1833 untuk kutipan Principles, sedangkan halaman sejarah fakultas dan Perpustakaan Marshall menyebut 1890',
          ],
        ],
      ),

      references(
        {
          label: 'History of the Faculty of Economics',
          href: 'https://www.econ.cam.ac.uk/about/history',
          source: 'Faculty of Economics, University of Cambridge',
          note: 'Marshall, Economics Tripos 1903, Mary Paley Marshall, Pigou, Keynes, dan Joan Robinson',
        },
        {
          label: 'The Use of a Library : Marshall Library Centenary Exhibition',
          href: 'https://www.marshall.econ.cam.ac.uk/archives/use-library-marshall-library-centenary-exhibition',
          source: 'Marshall Library of Economics, University of Cambridge',
          note: 'Principles of Economics 1890 dan murid-murid Marshall',
        },
        {
          label: 'Marshall Library',
          href: 'https://cudl.lib.cam.ac.uk/collections/marshall',
          source: 'Cambridge Digital Library, University of Cambridge',
          note: 'Kutipan tentang modal yang ditanamkan pada manusia dan sejarah Perpustakaan Marshall',
        },
        {
          label: 'A History of Economic Doctrines',
          href: 'https://gutenberg.pglaf.org/5/7/5/0/57500/57500-0.txt',
          source:
            'Charles Gide dan Charles Rist, terjemahan R. Richards dari edisi kedua 1913, Project Gutenberg eBook 57500, mirror PGLAF',
          note: 'Buku IV Bab I dan Buku V Bab I, catatan kaki 831, 839, 1116, 1123, 1124, 1144, dan 1147',
        },
        {
          label: 'An Introduction to the Theory of Value',
          href: 'https://gutenberg.pglaf.org/7/6/4/7/76470/76470-0.txt',
          source:
            'William Smart, edisi keempat Macmillan 1920, Project Gutenberg eBook 76470, mirror PGLAF',
          note: 'Kata pengantar edisi kedua 1910',
        },
        {
          label: 'The Prize in Economics 1972, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1972/press-release/',
          source: 'NobelPrize.org, Hadiah Ekonomi 1972',
          note: 'Revisi surplus konsumen oleh Hicks dan analisis biaya manfaat',
        },
        {
          label: 'UUD 1945 dan Amandemen',
          href: 'https://peraturan.bpk.go.id/Details/101646/uud-no---uud-1945-dan-amandemen',
          source: 'JDIH BPK',
          note: 'Pasal 31 ayat (4) tentang anggaran pendidikan',
        },
        {
          label:
            'PERPRES No. 38 Tahun 2015 tentang Kerjasama Pemerintah dengan Badan Usaha dalam Penyediaan Infrastruktur',
          href: 'https://peraturan.bpk.go.id/Details/41764/perpres-no-38-tahun-2015',
          source: 'JDIH BPK',
          note: 'Pasal 21 ayat (2) tentang identifikasi penyediaan infrastruktur, dan status peraturan',
        },
      ),
    ],
  ),
];
