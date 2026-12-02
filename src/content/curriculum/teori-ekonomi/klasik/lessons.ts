import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Teori dan Aliran Pemikiran Ekonomi — Chapter 2, four lessons.
 *
 * The classical economists: Adam Smith, David Ricardo, Thomas Malthus, and John Stuart Mill with Say's law. Their own
 * words come from the Project Gutenberg Literary Archive Foundation mirror (planning.md, K19): The Wealth of Nations
 * (eBook 3300), the 1817 first edition of Ricardo's Principles (eBook 33310), the 1798 first edition of Malthus's Essay
 * (eBook 4239), and Mill's Principles in J. Laurence Laughlin's 1885 abridgment (eBook 30107), whose notes are kept
 * apart from Mill's text. Say's own Treatise is not on Gutenberg, so Say's law is read through Ricardo and Mill.
 *
 * Indonesian and world data come from the World Bank API (population, cereal production and yield, fertility) and
 * BPS. The tax maxims are compared with Pasal 1 of the Tax Harmonisation Law (UU 7/2021), which UU 6/2023 did not
 * amend. plans/jalur-ekonomi/hitung/teori2.py recomputes every result and checks every quotation against the dated
 * copies in sumber/.
 */
export const lessons: LessonDraft[] = [
  written(
    'adam-smith',
    'Adam Smith dan The Wealth of Nations',
    16,
    'Buku yang menurut banyak ekonom menjadi awal ilmu ekonomi modern, pembagian kerja dan asalnya, tukang daging dan pembuat bir yang melayani kita demi kepentingannya sendiri, tangan tak terlihat yang ternyata hanya muncul sekali di seluruh buku, peringatan Smith tentang pedagang sejenis yang berkumpul, paradoks air dan berlian, serta empat asas pajak yang gemanya terdengar di Undang-Undang Harmonisasi Peraturan Perpajakan.',
    [
      p(
        'Tengah malam, warung tenda di pinggir jalan masih menjual nasi goreng. Penjualnya tidak mengenalmu dan tidak sedang beramal. Ia buka sampai larut karena ingin mendapat penghasilan, dan karena itulah kamu bisa makan malam. Dua setengah abad lalu, Adam Smith menulis pengamatan yang sama tentang tukang daging, pembuat bir, dan tukang roti. Dari pengamatan sederhana seperti itu ia menyusun sebuah buku yang menurut penyunting abad ke-19 menjadi titik awal periode baru dalam sejarah ekonomi politik.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Kutipan Adam Smith berasal dari teks The Wealth of Nations di mirror resmi Project Gutenberg. Tahun terbit dan penilaian sejarahnya berasal dari sketsa sejarah ekonomi politik yang ditulis J. Laurence Laughlin pada 1885 sebagai pengantar edisi ringkas buku John Stuart Mill. Asas pajak Indonesia berasal dari Pasal 1 Undang-Undang Nomor 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan beserta penjelasannya, dan perkara kartel dari sub-bab 5.5 Mikroekonomi.',
      ),

      terms(
        {
          term: 'pembagian kerja (division of labour)',
          meaning:
            'Pemecahan sebuah pekerjaan menjadi banyak tugas kecil yang masing-masing dikerjakan orang yang berbeda. Contohnya pembuatan peniti yang menurut Smith terbagi menjadi sekitar delapan belas tugas.',
        },
        {
          term: 'kepentingan diri (self-love)',
          meaning:
            'Istilah Smith untuk perhatian setiap orang pada keuntungannya sendiri, yang menurutnya membuat orang mau melayani orang lain dalam pertukaran. Contohnya tukang roti yang menjual roti karena ingin mendapat uang, bukan karena belas kasihan.',
        },
        {
          term: 'tangan tak terlihat (invisible hand)',
          meaning:
            'Ungkapan Smith untuk keadaan ketika orang yang hanya mengejar keuntungannya sendiri ikut memajukan kepentingan masyarakat tanpa bermaksud demikian. Contohnya pemilik modal yang menanam modalnya di usaha paling bernilai dan karena itu ikut memperbesar pendapatan tahunan masyarakat.',
        },
        {
          term: 'nilai pakai dan nilai tukar (value in use and value in exchange)',
          meaning:
            'Nilai pakai adalah kegunaan sebuah barang, sedangkan nilai tukar adalah kemampuan barang itu ditukar dengan barang lain. Contohnya air yang sangat berguna tetapi hampir tidak bisa ditukar dengan apa pun.',
        },
        {
          term: 'empat asas pajak (four maxims of taxation)',
          meaning:
            'Empat syarat pajak yang baik menurut Smith, yaitu sebanding dengan kemampuan, pasti, mudah dibayar, dan hemat. Contohnya pajak yang waktu, cara, dan jumlah pembayarannya jelas bagi pembayar.',
        },
      ),

      h2('1. Buku yang menjadi titik awal'),
      p(
        'Menurut sketsa sejarah Laughlin, The Wealth of Nations terbit pada 1776. Laughlin mencatat bahwa banyak gagasan di buku itu sudah pernah ditulis orang lain, misalnya David Hume dan Richard Cantillon. Sumbangan Smith adalah menyusun semuanya menjadi sistem ekonomi politik utuh yang pertama. Sistem itu menunjukkan bahwa kerja adalah dasar produksi, bukan hanya di pertanian seperti ajaran fisiokrat di sub-bab 1.3, tetapi di semua usaha.',
      ),
      p(
        'Laughlin juga mencatat bahwa di Glasgow, dari 1751 sampai 1764, Smith mengajar teologi alam, filsafat moral, ilmu hukum, dan ekonomi politik, karena ia menganggap keempatnya saling melengkapi. Jadi Smith datang dari dunia pengajaran filsafat, dan ia memandang ekonomi sebagai bagian dari ilmu tentang manusia dan masyarakat.',
      ),

      h2('2. Pembagian kerja dan asalnya'),
      p(
        'Buku I dibuka dengan pembagian kerja. Sub-bab 2.2 Pengantar Ekonomi sudah membahas contoh peniti yang terkenal. Smith melihat sebuah usaha kecil dengan sepuluh pekerja yang bisa membuat sekitar dua belas pon peniti sehari, dengan lebih dari empat ribu peniti dalam satu pon. Bila setiap orang bekerja sendiri tanpa dilatih untuk pekerjaan itu, menurut Smith mereka pasti tidak bisa membuat dua puluh peniti sehari, bahkan mungkin tidak satu pun.',
      ),
      p(
        'Lalu dari mana pembagian kerja berasal? Jawaban Smith bukan rencana seorang penguasa yang bijak.',
      ),
      code(
        'text',
        `
        "It is the necessary, though very slow and gradual, consequence of a
        certain propensity in human nature, which has in view no such extensive
        utility; the propensity to truck, barter, and exchange one thing for
        another."

        Terjemahan penulis:
        "Pembagian kerja adalah akibat yang pasti, walaupun sangat lambat dan
        bertahap, dari suatu kecenderungan dalam sifat manusia yang tidak
        memikirkan kegunaan seluas itu, yaitu kecenderungan untuk berdagang,
        barter, dan menukar satu barang dengan barang lain."
        `,
        { caption: 'Buku I, Bab II The Wealth of Nations. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Kalimat ini penting karena menjadi pola seluruh buku. Hasil yang menguntungkan masyarakat, yaitu produksi yang jauh lebih besar, tidak lahir dari niat untuk menguntungkan masyarakat. Ia lahir dari kebiasaan sehari-hari orang yang saling menukar barang.',
      ),

      h2('3. Tukang daging, pembuat bir, dan tukang roti'),
      code(
        'text',
        `
        "It is not from the benevolence of the butcher, the brewer, or the baker
        that we expect our dinner, but from their regard to their own interest.
        We address ourselves, not to their humanity, but to their self-love, and
        never talk to them of our own necessities, but of their advantages."

        Terjemahan penulis:
        "Bukan karena kebaikan hati tukang daging, pembuat bir, atau tukang roti
        kita mengharapkan makan malam kita, melainkan karena perhatian mereka pada
        kepentingan mereka sendiri. Kita berbicara bukan kepada rasa kemanusiaan
        mereka, tetapi kepada kepentingan diri mereka, dan tidak pernah
        menceritakan kebutuhan kita, melainkan keuntungan mereka."
        `,
        { caption: 'Buku I, Bab II The Wealth of Nations. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Tepat sebelum kalimat itu, Smith menulis bahwa manusia hampir selalu membutuhkan bantuan sesamanya, dan sia-sia bila hanya mengharapkannya dari kebaikan hati. Siapa pun yang menawarkan pertukaran pada dasarnya berkata, berikan yang aku mau dan kamu akan mendapat yang kamu mau. Lewat cara inilah kita mendapat sebagian besar layanan yang kita butuhkan dari orang lain.',
      ),
      p(
        'Jadi kepentingan diri dalam tulisan Smith bekerja lewat pertukaran sukarela. Penjual nasi goreng hanya mendapat uangmu bila ia menyediakan yang kamu mau. Smith bahkan menambahkan bahwa hanya pengemis yang memilih bergantung terutama pada kebaikan hati sesamanya.',
      ),

      h2('4. Tangan tak terlihat'),
      p(
        'Ungkapan Smith yang paling terkenal ternyata hanya muncul satu kali di seluruh The Wealth of Nations, yaitu di Buku IV, Bab II, dalam pembahasan tentang pemilik modal yang memilih menanam modal di dalam atau di luar negeri.',
      ),
      code(
        'text',
        `
        "By preferring the support of domestic to that of foreign industry, he
        intends only his own security; and by directing that industry in such a
        manner as its produce may be of the greatest value, he intends only his
        own gain; and he is in this, as in many other cases, led by an invisible
        hand to promote an end which was no part of his intention."

        Terjemahan penulis:
        "Dengan lebih mendukung industri dalam negeri daripada industri asing, ia
        hanya bermaksud mengamankan dirinya sendiri, dan dengan mengarahkan
        industri itu agar hasilnya bernilai sebesar mungkin, ia hanya bermaksud
        mendapat keuntungannya sendiri. Dalam hal ini, seperti dalam banyak hal
        lain, ia dituntun oleh tangan tak terlihat untuk memajukan tujuan yang
        sama sekali bukan bagian dari niatnya."
        `,
        {
          caption: 'Buku IV, Bab II The Wealth of Nations. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Penalaran Smith begini. Pendapatan tahunan masyarakat sama dengan nilai tukar seluruh hasil tahunan industrinya. Setiap pemilik modal berusaha agar hasil usahanya bernilai sebesar mungkin demi labanya sendiri. Karena itu, tanpa bermaksud, ia ikut membuat pendapatan tahunan masyarakat sebesar mungkin. Smith lalu menambahkan bahwa setiap orang bisa menilai usaha mana yang paling bernilai di tempatnya jauh lebih baik daripada negarawan atau pembuat undang-undang mana pun.',
      ),
      p(
        'Smith juga menulis bahwa ia belum pernah melihat banyak kebaikan dilakukan oleh orang yang berlagak berdagang demi kepentingan umum. Kalimat ini sering dikutip untuk membela pasar, tetapi Smith tidak berhenti di situ, seperti terlihat di bagian berikutnya.',
      ),

      h2('5. Ketika pedagang sejenis berkumpul'),
      code(
        'text',
        `
        "People of the same trade seldom meet together, even for merriment and
        diversion, but the conversation ends in a conspiracy against the public,
        or in some contrivance to raise prices."

        Terjemahan penulis:
        "Orang-orang dengan usaha yang sama jarang berkumpul, sekalipun untuk
        bersenang-senang dan bersantai, tanpa pembicaraannya berakhir dengan
        persekongkolan melawan masyarakat, atau dengan siasat untuk menaikkan
        harga."
        `,
        { caption: 'Buku I, Bab X The Wealth of Nations. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Smith mengakui bahwa pertemuan seperti itu mustahil dilarang dengan undang-undang yang bisa dijalankan dan tetap sejalan dengan kebebasan dan keadilan. Namun menurutnya hukum tidak boleh berbuat apa pun untuk memudahkan pertemuan itu, apalagi mewajibkannya. Contoh yang ia berikan adalah aturan yang mewajibkan semua pelaku usaha sejenis di satu kota mendaftarkan nama dan alamatnya di daftar umum, karena aturan itu memberi tahu setiap orang di mana menemukan pesaingnya.',
      ),
      p(
        'Jadi tokoh yang dikenal sebagai pembela pasar bebas justru curiga pada pelaku pasar itu sendiri. Bagi Smith, yang melindungi pembeli adalah persaingan, bukan niat baik pedagang. Kecurigaan yang sama terlihat dalam hukum persaingan usaha hari ini, misalnya larangan kartel dalam Undang-Undang Nomor 5 Tahun 1999 yang dibahas di Bab 5 Mikroekonomi.',
      ),

      h2('6. Paradoks air dan berlian'),
      code(
        'text',
        `
        "Nothing is more useful than water; but it will purchase scarce any
        thing; scarce any thing can be had in exchange for it. A diamond, on the
        contrary, has scarce any value in use; but a very great quantity of other
        goods may frequently be had in exchange for it."

        Terjemahan penulis:
        "Tidak ada yang lebih berguna daripada air, tetapi air hampir tidak bisa
        membeli apa pun, hampir tidak ada yang bisa didapat dengan menukarnya.
        Sebaliknya, berlian hampir tidak punya nilai pakai, tetapi sangat banyak
        barang lain sering bisa didapat dengan menukarnya."
        `,
        { caption: 'Buku I, Bab IV The Wealth of Nations. Terjemahan ditulis penulis materi ini.' },
      ),
      p(
        'Smith membedakan dua arti kata nilai, yaitu nilai pakai dan nilai tukar. Barang dengan nilai pakai terbesar sering hampir tidak punya nilai tukar, dan sebaliknya. Sesudah kalimat itu Smith beralih menyelidiki apa yang mengatur nilai tukar, dan di Bab V ia menyebut kerja sebagai ukuran sebenarnya nilai tukar semua barang. Teka-teki air dan berlian baru terjawab lewat gagasan utilitas marginal, yang dibahas di Bab 4 kategori ini. Mikroekonomi Bab 1 sudah memakai alatnya, yaitu tambahan kepuasan dari satu unit berikutnya.',
      ),

      h2('7. Empat asas pajak'),
      p(
        'Di Buku V, Smith menulis empat asas yang menurut Laughlin kini sudah menjadi klasik. Pertama, rakyat setiap negara harus ikut membiayai pemerintah sedekat mungkin sebanding dengan kemampuannya, yaitu penghasilan yang dinikmatinya di bawah perlindungan negara. Kedua, pajak harus pasti dan tidak sewenang-wenang. Waktu, cara, dan jumlah pembayaran harus jelas bagi pembayar dan semua orang. Ketiga, pajak dipungut pada waktu dan dengan cara yang paling mudah bagi pembayar. Keempat, pajak harus mengambil dari rakyat sesedikit mungkin di atas yang masuk ke kas negara.',
      ),
      code(
        'text',
        `
        "The certainty of what each individual ought to pay is, in taxation, a
        matter of so great importance, that a very considerable degree of
        inequality, it appears, I believe, from the experience of all nations,
        is not near so great an evil as a very small degree of uncertainty."

        Terjemahan penulis:
        "Kepastian tentang berapa yang harus dibayar setiap orang adalah hal yang
        begitu penting dalam perpajakan, sehingga ketidaksetaraan yang cukup besar,
        menurut saya terlihat dari pengalaman semua bangsa, jauh tidak seburuk
        ketidakpastian yang sangat kecil."
        `,
        {
          caption:
            'Buku V, Bab II The Wealth of Nations, penjelasan asas kedua. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Untuk asas keempat, Smith menyebut empat cara pajak mengambil lebih banyak daripada yang masuk kas negara. Petugas pemungut yang gajinya menghabiskan sebagian besar penerimaan, pajak yang menghambat orang menjalankan usaha, denda yang menghancurkan orang yang gagal menghindari pajak, dan pemeriksaan petugas yang menyusahkan. Tentang penyelundupan ia menulis bahwa pajak yang tidak bijak menggoda orang untuk menyelundup, sehingga hukum lebih dulu menciptakan godaan, lalu menghukum orang yang tergoda.',
      ),
      p(
        'Undang-undang perpajakan Indonesia memuat asas yang mirip. Pasal 1 ayat (1) Undang-Undang Nomor 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan menyebut enam asas, yaitu keadilan, kesederhanaan, efisiensi, kepastian hukum, kemanfaatan, dan kepentingan nasional. Undang-Undang Nomor 6 Tahun 2023 mengubah undang-undang pajak penghasilan, pajak pertambahan nilai, dan ketentuan umum perpajakan, tetapi tidak mengubah Pasal 1 itu. Perbandingan di bawah adalah tafsiran penulis materi ini, berdasarkan bunyi penjelasan undang-undangnya.',
      ),
      table(
        ['Asas Smith', 'Asas UU HPP yang paling dekat', 'Arti menurut penjelasan UU HPP'],
        [
          [
            'Sebanding dengan kemampuan',
            'Keadilan',
            'Pengaturan perpajakan menjunjung tinggi keseimbangan hak dan kewajiban setiap pihak yang terlibat',
          ],
          [
            'Pasti dan tidak sewenang-wenang',
            'Kepastian hukum',
            'Pengaturan perpajakan harus dapat mewujudkan ketertiban dalam masyarakat melalui jaminan kepastian hukum',
          ],
          [
            'Mudah dibayar',
            'Kesederhanaan',
            'Pengaturan perpajakan harus dapat memberikan kemudahan pelayanan kepada masyarakat dalam memenuhi hak dan kewajibannya',
          ],
          [
            'Hemat',
            'Efisiensi',
            'Pengaturan perpajakan harus berorientasi pada minimalisasi penggunaan sumber daya untuk mencapai hasil kerja yang terbaik',
          ],
        ],
      ),
      p(
        'Kemiripannya tidak sempurna. Keadilan dalam UU HPP dijelaskan sebagai keseimbangan hak dan kewajiban, sedangkan asas pertama Smith berbicara tentang porsi pajak yang sebanding dengan penghasilan. UU HPP juga punya dua asas yang tidak ada dalam daftar Smith, yaitu kemanfaatan dan kepentingan nasional.',
      ),

      h2('Coba sendiri'),
      p(
        'Gunakan angka Smith. Sepuluh pekerja membuat sekitar dua belas pon peniti sehari, dan satu pon berisi lebih dari 4.000 peniti. Berapa peniti per pekerja per hari, dan berapa kali lipat dibanding dua puluh peniti yang paling banyak bisa dibuat satu orang sendirian?',
      ),
      code(
        'text',
        `
        peniti sehari        = 12 pon × 4.000 peniti = 48.000
        peniti per pekerja   = 48.000 ÷ 10           = 4.800
        dibanding sendirian  = 4.800 ÷ 20            = 240 kali
        `,
        { caption: 'Jawaban Coba sendiri, dari angka Smith di Buku I, Bab I.' },
      ),
      p(
        'Smith sendiri menulis hasil yang sama. Orang yang bekerja sendirian pasti tidak menghasilkan seperdua ratus empat puluh dari yang kini bisa mereka kerjakan berkat pembagian kerja. Karena Smith menulis lebih dari 4.000 peniti per pon, 48.000 adalah batas bawah.',
      ),

      h2('Rangkuman'),
      ul(
        'Menurut Laughlin, The Wealth of Nations terbit pada 1776 dan menjadi sistem ekonomi politik utuh yang pertama.',
        'Pembagian kerja, menurut Smith, lahir dari kecenderungan manusia untuk menukar barang, bukan dari rencana siapa pun.',
        'Kita mendapat makan malam dari kepentingan diri tukang daging, pembuat bir, dan tukang roti, lewat pertukaran sukarela.',
        'Tangan tak terlihat hanya muncul sekali di seluruh buku, dalam pembahasan modal yang ditanam di dalam negeri.',
        'Smith curiga pada pedagang sejenis yang berkumpul, dan menurutnya hukum tidak boleh memudahkan pertemuan itu.',
        'Paradoks air dan berlian dicatat Smith tetapi baru terjawab lewat utilitas marginal.',
        'Empat asas pajak Smith mirip dengan asas keadilan, kepastian hukum, kesederhanaan, dan efisiensi dalam UU HPP.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Peringatan Smith tentang pedagang sejenis yang berkumpul terdengar di perkara kartel bibit ayam yang dibahas sub-bab 5.5 Mikroekonomi. Menurut Majelis Komisi KPPU dalam Perkara Nomor 02/KPPU-I/2016, pada 14 September 2015 dua belas perusahaan pembibitan bersepakat memusnahkan 6 juta ekor indukan dan memotong 40 persen telur tetas, dengan pengawasan silang di antara para pembibit yang dievaluasi berkala oleh asosiasi mereka.',
      ),
      p(
        'Para terlapor berdalil bahwa kesepakatan itu diprakarsai pemerintah. Majelis menolaknya, dan menilai kehadiran pejabat dalam proses itu hanya memfasilitasi kepentingan pelaku usaha. Kedua belas terlapor dinyatakan melanggar Pasal 11 Undang-Undang Nomor 5 Tahun 1999. Lebih dari dua abad sebelumnya, Smith sudah menulis bahwa hukum tidak boleh berbuat apa pun untuk memudahkan pertemuan pedagang sejenis.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Smith termasuk tokoh yang paling sering dikutip dan paling sering disalahpahami.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Tangan tak terlihat adalah inti seluruh buku Smith"',
            'Ungkapan itu yang paling sering dikutip',
            'Ungkapan itu hanya muncul sekali di The Wealth of Nations, dalam pembahasan modal yang ditanam di dalam negeri. Pembagian kerja, harga, upah, modal, dan pajak mengisi sebagian besar buku',
          ],
          [
            '"Smith bilang keserakahan itu baik"',
            'Ia menulis tentang kepentingan diri',
            'Kepentingan diri dalam contoh Smith bekerja lewat pertukaran, yaitu memberi yang dibutuhkan orang lain. Smith juga curiga pada pedagang yang bersekongkol menaikkan harga',
          ],
          [
            '"Smith ingin negara tidak berbuat apa-apa"',
            'Ia menolak negara mengatur ke mana modal ditanam',
            'Buku V membahas pengeluaran negara dan empat asas pajak untuk membiayainya. Smith juga menulis bahwa hukum tidak boleh memudahkan persekongkolan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca Smith biasanya terjadi pada angka dan pada kutipan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis 48.000 peniti per pekerja',
            'Angka 48.000 yang paling menonjol',
            '48.000 adalah hasil sepuluh pekerja. Per pekerja 4.800, yaitu 240 kali dari dua puluh peniti',
          ],
          [
            'Menyamakan nilai pakai dengan nilai tukar',
            'Keduanya memakai kata nilai',
            'Air punya nilai pakai besar tetapi nilai tukar kecil, berlian sebaliknya',
          ],
          [
            'Mengutip semboyan laissez faire sebagai kalimat Smith',
            'Smith dikenal sebagai pembela pasar bebas',
            'Kata laissez tidak ada di teks The Wealth of Nations yang dipakai jalur ini. Kutip kalimat yang benar-benar ditulis Smith',
          ],
        ],
      ),

      references(
        {
          label: 'An Inquiry into the Nature and Causes of the Wealth of Nations',
          href: 'https://gutenberg.pglaf.org/3/3/0/3300/3300-0.txt',
          source: 'Adam Smith, Project Gutenberg eBook 3300, mirror PGLAF',
          note: 'Buku I Bab I, II, IV, X, Buku IV Bab II, dan Buku V Bab II',
        },
        {
          label: 'Principles Of Political Economy',
          href: 'https://gutenberg.pglaf.org/3/0/1/0/30107/30107-0.txt',
          source:
            'John Stuart Mill, edisi ringkas J. Laurence Laughlin 1885, Project Gutenberg eBook 30107',
          note: 'Sketsa sejarah ekonomi politik oleh Laughlin di bagian pengantar',
        },
        {
          label: 'UU No. 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan',
          href: 'https://peraturan.bpk.go.id/Details/185162/uu-no-7-tahun-2021',
          source: 'JDIH BPK',
          note: 'Pasal 1 ayat (1) tentang asas dan penjelasannya',
        },
        {
          label: 'Perkara Nomor 02/KPPU-I/2016',
          href: 'https://putusan.kppu.go.id/_lib/file/doc/Putusan_Perkara_No02_KPPU-I_2016_Upload28112016.pdf',
          source: 'Komisi Pengawas Persaingan Usaha',
          note: 'Salinan putusan tentang pengaturan produksi bibit ayam pedaging',
        },
        {
          label: '1.1 What Is Economics, and Why Is It Important?',
          href: 'https://openstax.org/books/principles-economics-3e/pages/1-1-what-is-economics-and-why-is-it-important',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pembagian kerja',
        },
      ),
    ],
  ),

  written(
    'david-ricardo',
    'David Ricardo, Sewa Tanah, dan Keunggulan Komparatif',
    13,
    'Arti sewa tanah menurut Ricardo dan bedanya dengan pembayaran atas perbaikan tanah, sewa yang lahir dari perbedaan mutu tanah, kenapa gandum tidak mahal karena sewa tetapi sewa ada karena gandum mahal, contoh asli kain Inggris dan anggur Portugal tentang keunggulan komparatif, alasan Ricardo bahwa modal tidak berpindah antarnegara semudah antarprovinsi, serta perdebatan pembatasan impor gandum yang melatarbelakanginya.',
    [
      p(
        'Dua petak sawah sama luas, digarap dengan modal dan tenaga yang sama. Satu menghasilkan lebih banyak padi karena tanahnya lebih subur. Siapa yang akhirnya menikmati kelebihan hasil itu, penggarap atau pemilik tanah? Pada 1817 David Ricardo menjawabnya dengan hitungan sederhana, dan di buku yang sama ia menjelaskan kenapa negara yang lebih unggul dalam segala hal tetap untung berdagang dengan negara yang kalah unggul.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Kutipan Ricardo berasal dari edisi pertama On The Principles of Political Economy, and Taxation terbitan John Murray tahun 1817, di mirror resmi Project Gutenberg. Penilaian sejarahnya berasal dari sketsa sejarah Laughlin 1885 di edisi ringkas buku Mill. Semua angka tanah, kain, dan anggur adalah contoh Ricardo sendiri, bukan data.',
      ),

      terms(
        {
          term: 'sewa tanah (rent)',
          meaning:
            'Menurut Ricardo, bagian hasil bumi yang dibayarkan kepada pemilik tanah untuk pemakaian kekuatan asli tanah yang tidak bisa rusak. Contohnya 20 quarter gandum yang dibayar penggarap tanah No. 1 dalam contoh Ricardo.',
        },
        {
          term: 'sewa diferensial (differential rent)',
          meaning:
            'Sewa yang besarnya sama dengan selisih hasil sebuah tanah dengan hasil tanah terburuk yang masih digarap. Contohnya sewa tanah No. 2 sebesar 90 dikurangi 80, yaitu 10 quarter.',
        },
        {
          term: 'quarter',
          meaning:
            'Satuan takaran gandum yang dipakai Ricardo dalam contoh hitungannya. Contohnya tanah No. 1 yang menghasilkan 100 quarter dengan modal dan tenaga tertentu.',
        },
        {
          term: 'keunggulan komparatif (comparative advantage)',
          meaning:
            'Kemampuan menghasilkan sebuah barang dengan pengorbanan barang lain yang lebih kecil daripada pihak lain. Laughlin menyebut gagasan Ricardo ini doktrin biaya komparatif. Contohnya Portugal yang lebih murah membuat anggur dibanding kain, walaupun unggul dalam keduanya.',
        },
        {
          term: 'keunggulan absolut (absolute advantage)',
          meaning:
            'Kemampuan menghasilkan sebuah barang dengan tenaga lebih sedikit daripada pihak lain. Contohnya Portugal yang dalam contoh Ricardo butuh lebih sedikit tenaga daripada Inggris untuk kain maupun anggur.',
        },
      ),

      h2('1. Pedagang yang menulis teori'),
      p(
        'Laughlin menulis bahwa Ricardo adalah pengusaha yang berpengalaman dan berhasil, tetapi justru dialah yang membangun ekonomi politik abstrak, yaitu kumpulan hukum ilmiah yang menurut Laughlin pada akhirnya harus dipatuhi kejadian nyata walaupun sementara tampak menyimpang. Menurut Laughlin, Ricardo adalah ekonom terbesar mazhab Inggris sesudah Smith, dengan tulisan yang padat dan kering tetapi penuh gagasan.',
      ),
      p(
        'Laughlin juga mencatat bahwa hukum sewa ditemukan secara terpisah oleh tidak kurang dari empat orang. Malthus dan West sudah menunjukkan bahwa sewa bukan unsur biaya produksi. Kelebihan Ricardo adalah melihat hubungan sewa dengan bagian lain sistem pembagian pendapatan, yaitu upah, laba, dan nilai barang.',
      ),

      h2('2. Apa yang disebut sewa'),
      code(
        'text',
        `
        "Rent is that portion of the produce of the earth, which is paid to the
        landlord for the use of the original and indestructible powers of the
        soil."

        Terjemahan penulis:
        "Sewa adalah bagian dari hasil bumi yang dibayarkan kepada pemilik tanah
        untuk pemakaian kekuatan asli tanah yang tidak bisa rusak."
        `,
        {
          caption:
            'Bab II On Rent, On The Principles of Political Economy, and Taxation 1817. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Ricardo sengaja mempersempit arti kata itu. Dalam bahasa sehari-hari, sewa adalah apa saja yang dibayar penggarap kepada pemilik tanah setiap tahun. Bila dua kebun sama luas dan sama subur, tetapi satu punya bangunan, saluran air, pupuk, dan pagar, kebun itu tentu disewa lebih mahal. Menurut Ricardo, sebagian pembayaran itu sebenarnya imbalan bagi modal yang dipakai memperbaiki tanah, bukan sewa dalam arti sempit.',
      ),
      p(
        'Ricardo bahkan mengkritik Smith, yang menurutnya kadang memakai kata sewa dalam arti sempit tetapi lebih sering dalam arti sehari-hari. Smith menyebut pembayaran untuk hutan di Norwegia sebagai sewa. Menurut Ricardo, pembayaran itu untuk kayu yang sudah berdiri di atas tanah, jadi pembeli membayar hak menebang dan menjual kayu, bukan hak menumbuhkannya. Bandingkan dengan fisiokrat di sub-bab 1.3, yang menggolongkan perbaikan tanah sebagai pengeluaran produktif pemilik tanah.',
      ),

      h2('3. Sewa lahir dari perbedaan mutu tanah'),
      p(
        'Di negeri baru dengan tanah subur yang berlimpah, menurut Ricardo tidak ada sewa, karena tidak ada orang yang mau membayar untuk tanah selama masih banyak tanah yang belum dimiliki siapa pun. Alasannya sama dengan kenapa tidak ada yang membayar untuk udara dan air. Sewa baru muncul karena tanah berbeda mutunya, dan karena pertambahan penduduk memaksa orang menggarap tanah yang lebih buruk atau letaknya kurang menguntungkan.',
      ),
      p(
        'Ricardo memakai tiga mutu tanah. Dengan modal dan tenaga yang sama, tanah No. 1 menghasilkan 100 quarter gandum, No. 2 menghasilkan 90, dan No. 3 menghasilkan 80. Selama hanya No. 1 yang digarap, seluruh hasil menjadi milik penggarap sebagai laba modalnya. Begitu No. 2 harus digarap, sewa mulai muncul di No. 1 sebesar 10 quarter, karena penggarap No. 2 akan sama untungnya bila menggarap No. 1 sambil membayar 10 quarter. Begitu No. 3 digarap, sewa No. 2 menjadi 10 dan sewa No. 1 naik menjadi 20.',
      ),
      image(
        '/images/ekonomi/sewa-ricardo.png',
        'Diagram batang bertumpuk untuk tiga mutu tanah. Setiap batang punya bagian bawah biru setinggi 80 quarter, yaitu hasil tanah terburuk yang digarap. Tanah No. 1 punya bagian atas oranye setinggi 20 quarter sehingga hasilnya 100. Tanah No. 2 punya bagian oranye 10 quarter sehingga hasilnya 90. Tanah No. 3 tidak punya bagian oranye, hasilnya 80 dan sewanya 0. Garis putus-putus mendatar menandai 80 quarter.',
        640,
        440,
        'Sewa setiap tanah sama dengan selisih hasilnya dengan tanah terburuk yang digarap. Angka dari contoh Ricardo, digambar dengan matplotlib.',
      ),
      p(
        'Setiap kali penduduk bertambah dan tanah yang lebih buruk harus digarap, sewa di semua tanah yang lebih subur ikut naik. Tanah terburuk yang digarap tidak membayar sewa sama sekali, dan tanah itulah yang menjadi patokan.',
      ),

      h2('4. Gandum tidak mahal karena sewa'),
      code(
        'text',
        `
        "Corn is not high because a rent is paid, but a rent is paid because corn
        is high; and it has been justly observed, that no reduction would take
        place in the price of corn, although landlords should forego the whole
        of their rent."

        Terjemahan penulis:
        "Gandum tidak mahal karena sewa dibayar, tetapi sewa dibayar karena
        gandum mahal, dan sudah dicatat dengan tepat bahwa harga gandum tidak akan
        turun sekalipun para pemilik tanah merelakan seluruh sewanya."
        `,
        {
          caption:
            'Bab II On Rent, On The Principles of Political Economy, and Taxation 1817. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Ricardo, nilai gandum ditentukan oleh jumlah tenaga yang dipakai di tanah yang tidak membayar sewa. Gandum menjadi lebih mahal karena bagian terakhir yang dihasilkan butuh tenaga lebih banyak, bukan karena pemilik tanah meminta sewa. Bila pemilik tanah merelakan sewanya, menurut Ricardo hasilnya hanya membuat sebagian penggarap hidup seperti tuan tanah, tanpa mengurangi tenaga yang dibutuhkan di tanah paling buruk.',
      ),

      h2('5. Kain Inggris dan anggur Portugal'),
      p(
        'Bab VI tentang perdagangan luar negeri berisi contoh terkenal tentang kain dan anggur. Gagasannya, keunggulan komparatif, sudah dipelajari di sub-bab 2.3 Pengantar Ekonomi lewat contoh lain, yaitu Dimas dan Bu Rina di Kopi Pagi. Ricardo memakai jumlah orang yang bekerja selama setahun untuk menghasilkan sejumlah kain atau anggur tertentu.',
      ),
      table(
        ['Negara', 'Kain', 'Anggur'],
        [
          ['Inggris', '100 orang selama setahun', '120 orang selama setahun'],
          ['Portugal', '90 orang selama setahun', '80 orang selama setahun'],
        ],
        'Tenaga yang dibutuhkan untuk sejumlah tertentu kain dan anggur dalam contoh Ricardo. Angka yang lebih kecil berarti lebih hemat tenaga.',
      ),
      p(
        'Portugal lebih hemat tenaga untuk kedua barang, jadi Portugal punya keunggulan absolut dalam kain maupun anggur. Namun menurut Ricardo, Portugal tetap untung mengekspor anggur dan mengimpor kain dari Inggris, karena dengan memusatkan modalnya pada anggur, Portugal mendapat lebih banyak kain dari Inggris daripada yang bisa dibuatnya sendiri dengan memindahkan modal dari kebun anggur ke pabrik kain.',
      ),
      code(
        'text',
        `
        "Thus, England would give the produce of the labour of 100 men for the
        produce of the labour of 80. Such an exchange could not take place
        between the individuals of the same country."

        Terjemahan penulis:
        "Jadi Inggris akan memberikan hasil kerja 100 orang untuk hasil kerja 80
        orang. Pertukaran seperti itu tidak bisa terjadi di antara orang-orang di
        negara yang sama."
        `,
        {
          caption:
            'Bab VI On Foreign Trade, On The Principles of Political Economy, and Taxation 1817. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Dengan alat sub-bab 2.3 Pengantar Ekonomi, kuncinya adalah pengorbanan. Di Inggris, tenaga untuk satu unit kain setara dengan 100 per 120 unit anggur, yaitu sekitar 0,83 unit anggur. Di Portugal, tenaga untuk satu unit kain setara dengan 90 per 80 unit anggur, yaitu 1,125 unit anggur. Inggris mengorbankan anggur lebih sedikit untuk membuat kain, jadi Inggris punya keunggulan komparatif dalam kain, dan Portugal dalam anggur.',
      ),

      h2('6. Kenapa hanya antarnegara'),
      p(
        'Ricardo bertanya kenapa hasil kerja 100 orang Inggris bisa ditukar dengan hasil kerja 80 orang Portugal, padahal di dalam satu negara pertukaran seperti itu tidak terjadi. Jawabannya, modal sulit berpindah dari satu negara ke negara lain, tetapi mudah berpindah dari satu provinsi ke provinsi lain. Bila laba di Yorkshire lebih tinggi daripada di London, modal akan cepat pindah ke Yorkshire sampai labanya setara.',
      ),
      p(
        'Antarnegara lain ceritanya. Menurut Ricardo, pengalaman menunjukkan bahwa rasa tidak aman, entah dibayangkan atau nyata, ketika modal tidak berada di bawah pengawasan langsung pemiliknya, ditambah keengganan orang meninggalkan negeri kelahirannya, menahan sebagian besar modal di negerinya sendiri. Karena itulah perdagangan antarnegara mengikuti keunggulan komparatif, bukan keunggulan absolut. Sub-bab 9.4 Makroekonomi membahas aliran modal antarnegara hari ini, yang tercatat di transaksi finansial neraca pembayaran.',
      ),

      h2('Coba sendiri'),
      p(
        'Tanpa perdagangan, Inggris membuat satu unit kain dan satu unit anggur dengan 220 orang, sedangkan Portugal membuat satu unit kain dan satu unit anggur dengan 170 orang. Bila Inggris memakai seluruh 220 orangnya untuk kain dan Portugal seluruh 170 orangnya untuk anggur, berapa kain dan anggur yang dihasilkan kedua negara?',
      ),
      code(
        'text',
        `
        tanpa perdagangan    kain 1 + 1 = 2         anggur 1 + 1 = 2
        Inggris hanya kain   220 ÷ 100 = 2,2 unit kain
        Portugal hanya anggur 170 ÷ 80 = 2,125 unit anggur
        sesudah spesialisasi kain 2,2, anggur 2,125
        `,
        {
          caption:
            'Jawaban Coba sendiri, dari angka Ricardo. Hitungan ini memperluas contoh Ricardo, bukan ditulis Ricardo sendiri.',
        },
      ),
      p(
        'Dengan tenaga yang sama, kedua negara bersama-sama menghasilkan 0,2 unit kain dan 0,125 unit anggur lebih banyak. Tambahan inilah yang bisa dibagi lewat perdagangan sehingga kedua negara untung.',
      ),

      h2('Rangkuman'),
      ul(
        'Menurut Ricardo, sewa adalah bayaran untuk kekuatan asli tanah, bukan untuk perbaikan yang dibangun di atasnya.',
        'Sewa lahir dari perbedaan mutu tanah dan besarnya sama dengan selisih hasil dengan tanah terburuk yang digarap.',
        'Dalam contoh Ricardo, saat tanah No. 3 digarap, sewa No. 1 sebesar 20 quarter, No. 2 sebesar 10, dan No. 3 nol.',
        'Gandum tidak mahal karena sewa dibayar, tetapi sewa dibayar karena gandum mahal.',
        'Portugal unggul dalam kain dan anggur, tetapi tetap untung berspesialisasi pada anggur dan berdagang dengan Inggris.',
        'Menurut Ricardo, keunggulan komparatif berlaku antarnegara karena modal sulit berpindah antarnegara.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Teori sewa tidak lahir di ruang kuliah. Menurut Laughlin, kemajuan menuju hukum hasil yang makin berkurang dan teori sewa didorong oleh perdebatan sengit tentang Corn Laws, aturan gandum Inggris yang diperdebatkan pada masa itu. Ricardo sendiri membahas larangan impor gandum dan subsidi ekspornya di Bab XX. Siapa yang untung bila impor gandum dilarang?',
      ),
      p(
        'Ricardo menjawabnya dengan teorinya sendiri. Bila permintaan gandum bertambah, tanah yang lebih buruk harus digarap, harga alami gandum naik, dan kenaikan itu menurut Ricardo tidak pernah gagal menaikkan sewa. Karena itu, tulisnya, pemilik tanah tidak hanya punya kepentingan sementara, tetapi kepentingan permanen dalam larangan impor gandum dan subsidi ekspornya, sedangkan kepentingan pengusaha manufaktur atas subsidi ekspor barangnya hanya sementara.',
      ),
      p(
        'Hitungan sub-bab 9.1 Makroekonomi menunjukkan pola yang sama di pasar modern. Bea masuk menambah surplus produsen dalam negeri dan mengurangi surplus pembeli yang lebih besar. Teori sewa Ricardo menambahkan bahwa untuk pangan, keuntungan permanennya jatuh ke pemilik tanah, dan makin subur tanahnya makin besar kenaikan sewanya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Contoh Ricardo sering diringkas terlalu pendek sehingga artinya berubah.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Negara yang kalah unggul dalam semua barang tidak akan untung berdagang"',
            'Ia tampak tidak punya apa pun untuk ditawarkan',
            'Dalam contoh Ricardo, Inggris lebih boros tenaga untuk kedua barang, tetapi Inggris dan Portugal sama-sama untung',
          ],
          [
            '"Harga pangan mahal karena pemilik tanah meminta sewa tinggi"',
            'Sewa terlihat sebagai biaya penggarap',
            'Menurut Ricardo, sewa dibayar karena gandum mahal, dan harga gandum ditentukan tenaga di tanah yang tidak membayar sewa',
          ],
          [
            '"Keunggulan komparatif berarti lebih murah dalam rupiah"',
            'Murah biasanya dihitung dengan uang',
            'Ricardo menghitung tenaga yang dikorbankan, yaitu perbandingan 100 dengan 120 di Inggris dan 90 dengan 80 di Portugal',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat menghitung contoh Ricardo biasanya terjadi pada arah angka.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap angka yang lebih besar berarti lebih unggul',
            'Biasanya angka besar berarti hasil besar',
            'Angka Ricardo adalah jumlah orang yang dibutuhkan, jadi angka yang lebih kecil berarti lebih hemat tenaga',
          ],
          [
            'Menghitung sewa No. 1 sebesar 20 padahal yang digarap baru No. 1 dan No. 2',
            'Angka 20 yang paling sering disebut',
            'Selama tanah terburuk yang digarap adalah No. 2, sewa No. 1 adalah 100 dikurangi 90, yaitu 10',
          ],
          [
            'Menjumlahkan sewa ke dalam biaya produksi gandum',
            'Penggarap memang membayarnya',
            'Menurut Ricardo, harga ditentukan di tanah yang tidak membayar sewa, sehingga sewa bukan penyebab harga',
          ],
        ],
      ),

      references(
        {
          label: 'On The Principles of Political Economy, and Taxation',
          href: 'https://gutenberg.pglaf.org/3/3/3/1/33310/33310-8.txt',
          source: 'David Ricardo, edisi pertama 1817, Project Gutenberg eBook 33310, mirror PGLAF',
          note: 'Bab II tentang sewa, Bab VI tentang perdagangan luar negeri, dan Bab XX tentang subsidi ekspor dan larangan impor',
        },
        {
          label: 'Principles Of Political Economy',
          href: 'https://gutenberg.pglaf.org/3/0/1/0/30107/30107-0.txt',
          source:
            'John Stuart Mill, edisi ringkas J. Laurence Laughlin 1885, Project Gutenberg eBook 30107',
          note: 'Sketsa sejarah Laughlin tentang Ricardo, hukum sewa, dan Corn Laws',
        },
        {
          label: '33.1 Absolute and Comparative Advantage',
          href: 'https://openstax.org/books/principles-economics-3e/pages/33-1-absolute-and-comparative-advantage',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang keunggulan absolut dan komparatif',
        },
      ),
    ],
  ),

  written(
    'malthus',
    'Thomas Malthus dan Teori Penduduk',
    13,
    'Dua postulat Malthus, penduduk yang tumbuh menurut deret ukur dan pangan menurut deret hitung beserta hitungan Malthus untuk Inggris, hambatan preventif dan hambatan positif, pendapatnya tentang bantuan bagi orang miskin, lalu ramalan itu diuji dengan data Bank Dunia tentang penduduk, produksi serealia, hasil per hektare, dan angka kelahiran Indonesia dari 1961 sampai 2024.',
    [
      p(
        'Pada 1798 seorang pendeta desa di Inggris menghitung masa depan negerinya. Penduduknya sekitar tujuh juta. Bila penduduk berlipat dua setiap dua puluh lima tahun dan pangan hanya bertambah sebanyak hasil semula dalam waktu yang sama, seratus tahun kemudian akan ada 112 juta orang dengan pangan cukup untuk 35 juta saja. Thomas Malthus menyimpulkan bahwa kesengsaraan tidak bisa dihindari. Apakah hitungannya terbukti, dan bagaimana bila diuji dengan data Indonesia?',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Kutipan Malthus berasal dari edisi pertama An Essay on the Principle of Population tahun 1798 di mirror resmi Project Gutenberg. Keterangan edisi kedua 1803 berasal dari sketsa sejarah Laughlin 1885. Data penduduk, produksi dan hasil per hektare serealia, serta angka kelahiran berasal dari API Bank Dunia yang diperbarui 11 November 2026, dengan data serealia bersumber dari FAO. Keterangan metode luas panen padi berasal dari Berita Resmi Statistik BPS.',
      ),

      terms(
        {
          term: 'deret ukur (geometrical ratio)',
          meaning:
            'Urutan angka yang setiap langkahnya dikalikan dengan bilangan yang sama. Contohnya 1, 2, 4, 8, 16 untuk penduduk yang menurut Malthus berlipat dua setiap dua puluh lima tahun.',
        },
        {
          term: 'deret hitung (arithmetical ratio)',
          meaning:
            'Urutan angka yang setiap langkahnya ditambah dengan bilangan yang sama. Contohnya 1, 2, 3, 4, 5 untuk pangan yang menurut Malthus bertambah sebanyak hasil semula setiap dua puluh lima tahun.',
        },
        {
          term: 'hambatan preventif (preventive check)',
          meaning:
            'Menurut Malthus, pertimbangan tentang sulitnya membesarkan keluarga yang membuat orang menunda atau tidak menikah. Contohnya orang yang menunda menikah karena memikirkan biaya hidup berkeluarga.',
        },
        {
          term: 'hambatan positif (positive check)',
          meaning:
            'Menurut Malthus, hambatan yang menekan pertambahan penduduk yang sudah terjadi, terutama kematian anak di keluarga yang tidak mampu memberi makan dan perawatan yang layak. Contohnya angka kematian anak yang menurut Malthus lebih tinggi di keluarga miskin kota.',
        },
        {
          term: 'angka kelahiran total (total fertility rate)',
          meaning:
            'Menurut Bank Dunia, jumlah anak yang akan dilahirkan seorang perempuan bila ia hidup sampai akhir masa suburnya dan melahirkan sesuai angka kelahiran menurut umur pada tahun itu. Contohnya angka Indonesia 5,522 pada 1961 dan 2,115 pada 2024.',
        },
      ),

      h2('1. Dua postulat'),
      p(
        'Judul lengkap buku Malthus menyebut bahwa esai itu menanggapi gagasan Godwin, Condorcet, dan penulis lain, yaitu para pemikir yang yakin manusia bisa terus menyempurnakan diri dan masyarakatnya. Malthus membalas dengan dua anggapan dasar.',
      ),
      code(
        'text',
        `
        "First, That food is necessary to the existence of man.

        Secondly, That the passion between the sexes is necessary and will
        remain nearly in its present state."

        Terjemahan penulis:
        "Pertama, bahwa makanan diperlukan bagi kehidupan manusia.

        Kedua, bahwa hasrat antara laki-laki dan perempuan diperlukan dan akan
        tetap kurang lebih seperti sekarang."
        `,
        {
          caption:
            'Bab I An Essay on the Principle of Population 1798. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Dari dua anggapan itu Malthus menyimpulkan bahwa kemampuan penduduk untuk bertambah jauh lebih besar daripada kemampuan bumi menghasilkan bahan makan bagi manusia. Karena makanan wajib ada, kedua kekuatan yang tidak seimbang itu harus terus disamakan, dan menurut Malthus beban penyamaannya pasti dirasakan berat oleh banyak manusia.',
      ),

      h2('2. Deret ukur dan deret hitung'),
      code(
        'text',
        `
        "Population, when unchecked, increases in a geometrical ratio.
        Subsistence increases only in an arithmetical ratio."

        Terjemahan penulis:
        "Penduduk, bila tidak dihambat, bertambah menurut deret ukur. Bahan makan
        hanya bertambah menurut deret hitung."
        `,
        {
          caption:
            'Bab I An Essay on the Principle of Population 1798. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Angka penduduk diambil Malthus dari Amerika Serikat, tempat bahan makan lebih berlimpah dan hambatan untuk menikah muda lebih sedikit daripada di Eropa. Di sana penduduk tercatat berlipat dua dalam dua puluh lima tahun. Untuk pangan, Malthus berbaik sangka. Dengan kebijakan terbaik, menurutnya hasil Inggris bisa berlipat dua dalam dua puluh lima tahun pertama, lalu paling banyak bertambah sebanyak hasil semula di setiap dua puluh lima tahun berikutnya.',
      ),
      table(
        ['Tahun ke', 'Penduduk menurut deret ukur', 'Pangan cukup untuk', 'Tanpa pangan'],
        [
          ['0', '7 juta', '7 juta', '0'],
          ['25', '14 juta', '14 juta', '0'],
          ['50', '28 juta', '21 juta', '7 juta'],
          ['75', '56 juta', '28 juta', '28 juta'],
          ['100', '112 juta', '35 juta', '77 juta'],
        ],
        'Hitungan Malthus untuk Inggris dalam Bab II, dimulai dari sekitar tujuh juta penduduk.',
      ),
      p(
        'Untuk seluruh dunia, Malthus menulis deretnya 1, 2, 4, 8, 16, 32, 64, 128, 256, 512 untuk penduduk dan 1, 2, 3 sampai 10 untuk bahan makan. Dalam dua abad seperempat, menurutnya perbandingannya menjadi 512 banding 10, dan dalam tiga abad 4.096 banding 13.',
      ),

      h2('3. Dua hambatan'),
      p(
        'Penduduk Eropa nyatanya tidak berlipat dua setiap dua puluh lima tahun. Malthus menjelaskan dua hambatan yang menahannya. Pertimbangan tentang sulitnya membesarkan keluarga bekerja sebagai hambatan preventif, dan kesusahan nyata sebagian golongan bawah, yang membuat mereka tidak mampu memberi makan dan perawatan layak kepada anak-anaknya, bekerja sebagai hambatan positif.',
      ),
      p(
        'Hambatan positif, menurut Malthus, menekan pertambahan yang sudah terjadi dan terutama menimpa golongan paling bawah. Ia mencatat bahwa dalam catatan kematian, bagian yang terlalu besar dari anak-anak yang meninggal setiap tahun berasal dari keluarga yang tidak mampu. Di edisi 1798, Malthus menyimpulkan bahwa semua hambatan penduduk bisa dikembalikan pada kesengsaraan dan keburukan moral. Menurut Laughlin, di edisi kedua tahun 1803 Malthus memberi tempat lebih besar pada pengekangan diri yang bersifat moral dan bijaksana.',
      ),

      h2('4. Bantuan bagi orang miskin'),
      p(
        'Malthus juga menulis tentang Poor Laws, aturan bantuan bagi orang miskin di Inggris. Penalarannya bisa dibaca dengan alat Pengantar Ekonomi Bab 4. Misalkan orang kaya memberi lima shilling sehari kepada lima ratus ribu orang tanpa mengurangi makanannya sendiri. Para penerima akan hidup lebih nyaman dan makan lebih banyak, sehingga makanan yang tersisa untuk orang lain berkurang dan harga bahan makan naik.',
      ),
      p(
        'Menurut Malthus, pangan di negeri yang sudah lama dihuni bertambah perlahan dan tidak bisa menjawab permintaan yang mendadak. Dalam bahasa Pengantar Ekonomi Bab 4, penawarannya tidak elastis, jadi tambahan permintaan lebih banyak menaikkan harga daripada menambah jumlah. Malthus menyimpulkan bahwa Poor Laws menekan keadaan orang miskin, karena mendorong pertambahan penduduk tanpa menambah pangan. Menurut Laughlin, ajaran Malthus melahirkan sistem rumah penampungan orang miskin di Inggris sejak 1834.',
      ),

      h2('5. Diuji dengan data Indonesia'),
      p(
        'Ramalan Malthus bisa diuji dengan data. Bank Dunia mencatat penduduk Indonesia 90,79 juta jiwa pada 1961 dan 283,49 juta pada 2024. Produksi serealia, yaitu padi-padian seperti padi dan jagung yang dipanen sebagai biji kering, tercatat 14,37 juta ton pada 1961 dan 68,28 juta ton pada 2024. Diagram di bawah menjadikan keempat seri berangka 100 pada 1961.',
      ),
      image(
        '/images/ekonomi/malthus-indonesia.png',
        'Diagram garis indeks dengan 1961 sama dengan 100, dari 1961 sampai 2024. Garis putus-putus biru adalah penduduk menurut deret ukur Malthus, naik melengkung sampai 574. Garis putus-putus oranye adalah pangan menurut deret hitung Malthus, naik lurus sampai 352. Garis biru utuh adalah penduduk Indonesia, naik sampai 312. Garis oranye utuh adalah produksi serealia Indonesia, naik bergerigi sampai sekitar 560 pada pertengahan 2010-an lalu turun ke 475 pada 2024.',
        640,
        480,
        'Penduduk Indonesia tumbuh lebih lambat daripada deret hitung pangan Malthus, sedangkan produksi serealia tumbuh lebih cepat. Data API Bank Dunia, serealia bersumber dari FAO. Digambar dengan matplotlib.',
      ),
      p(
        'Dari 1961 ke 2024, rentang 63 tahun, deret ukur Malthus meramalkan penduduk naik 5,74 kali dan deret hitung meramalkan pangan naik 3,52 kali. Kenyataannya, penduduk Indonesia naik 3,12 kali dan produksi serealia naik 4,75 kali. Kedua ramalan meleset ke arah yang berlawanan. Penduduk tumbuh lebih lambat daripada ramalan, bahkan lebih lambat daripada deret hitung pangan, sedangkan serealia tumbuh lebih cepat daripada deret hitung.',
      ),
      p(
        'Akibatnya, produksi serealia per orang naik dari sekitar 158 kilogram pada 1961 menjadi sekitar 241 kilogram pada 2024. Satu catatan penting tentang garis oranye. Sejak 2018, menurut BPS, luas panen padi dihitung dengan metode Kerangka Sampel Area. Perubahan metode bisa membuat angka sebelum dan sesudahnya tidak sepenuhnya sebanding, jadi lekuk turun sesudah 2018 jangan langsung dibaca sebagai panen yang anjlok. Kesimpulannya tetap sama bila diuji sampai 2017, karena sampai tahun itu penduduk naik 2,94 kali dan serealia 5,60 kali.',
      ),

      h2('6. Kenapa ramalannya meleset'),
      p(
        'Data Bank Dunia memperlihatkan dua penyebab. Dari sisi pangan, hasil serealia per hektare panen di Indonesia naik dari 1.541,7 kilogram pada 1961 menjadi 5.421,4 kilogram pada 2024, atau 3,52 kali. Bila produksi dibagi hasil per hektare, luas panennya hanya naik dari sekitar 9,32 juta hektare menjadi sekitar 12,59 juta hektare, atau 1,35 kali. Jadi sebagian besar tambahan pangan datang dari hasil per hektare, bukan dari tanah baru. Laughlin sudah mencatat pada 1885 bahwa Ricardo kurang memberi tempat pada perbaikan cara produksi yang melawan kecenderungan hasil yang makin berkurang. Data ini menunjukkan seberapa besar perbaikan itu.',
      ),
      p(
        'Dari sisi penduduk, angka kelahiran total Indonesia turun dari 5,522 anak per perempuan pada 1961 menjadi 2,115 pada 2024. Dalam istilah Malthus, keputusan keluarga untuk memiliki lebih sedikit anak lebih dekat ke hambatan preventif daripada hambatan positif, karena pertambahan penduduk ditahan sebelum terjadi.',
      ),

      h2('Coba sendiri'),
      p(
        'Penduduk Indonesia 90,79 juta pada 1961. Bila berlipat dua setiap dua puluh lima tahun seperti deret ukur Malthus, berapa penduduk pada 1986 dan 2011? Bandingkan dengan data Bank Dunia, 170,18 juta pada 1986 dan 249,47 juta pada 2011.',
      ),
      code(
        'text',
        `
        1986   90,79 juta × 2 = 181,58 juta    data 170,18 juta
        2011   90,79 juta × 4 = 363,16 juta    data 249,47 juta
        `,
        { caption: 'Jawaban Coba sendiri. Angka penduduk dari API Bank Dunia.' },
      ),
      p(
        'Sesudah dua puluh lima tahun, selisihnya baru sekitar 11 juta. Sesudah lima puluh tahun, selisihnya melebar menjadi hampir 114 juta. Begitulah deret ukur bekerja. Selisih kecil di awal membesar dengan cepat, sehingga ramalan jangka panjang sangat peka terhadap anggapan laju pertumbuhannya.',
      ),

      h2('Rangkuman'),
      ul(
        'Malthus berangkat dari dua postulat, yaitu makanan diperlukan manusia dan hasrat antara laki-laki dan perempuan akan tetap.',
        'Menurutnya penduduk tanpa hambatan bertambah menurut deret ukur, sedangkan bahan makan menurut deret hitung.',
        'Hambatan preventif menunda pernikahan, hambatan positif menekan pertambahan yang sudah terjadi, terutama di golongan miskin.',
        'Malthus berpendapat Poor Laws menaikkan harga pangan tanpa menambah pangan.',
        'Data Indonesia 1961 sampai 2024 menunjukkan penduduk naik 3,12 kali dan serealia 4,75 kali, berlawanan dengan ramalan Malthus.',
        'Kenaikan hasil per hektare dan turunnya angka kelahiran menjelaskan kenapa ramalan itu meleset.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Hasil yang sama terlihat di tingkat dunia. Menurut data Bank Dunia, dari 1961 sampai 2024 penduduk dunia naik 2,66 kali, sedangkan produksi serealia dunia naik 4,22 kali. Produksi serealia per orang naik dari sekitar 242 kilogram menjadi sekitar 385 kilogram. Angka kelahiran total dunia turun dari 4,56 menjadi 2,19 anak per perempuan.',
      ),
      p(
        'Laughlin, yang menulis pada 1885, sudah mencatat bahwa ajaran Malthus memancing perdebatan panjang. Menurutnya, Godwin menyebut bahwa sampai 1820 sudah ada tiga puluh atau empat puluh tanggapan terhadap esai itu. Laughlin juga mencatat inti ajaran itu sebagai kecenderungan, yaitu bahwa penduduk cenderung bertambah lebih cepat daripada bahan makan bila tidak ada hambatan atau cara baru untuk mendapat bahan makan. Data dua abad kemudian menunjukkan bahwa cara baru itu memang datang.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Nama Malthus sering dipakai untuk ramalan kiamat, padahal isi bukunya lebih rinci.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Menurut Malthus pangan tidak bertambah"',
            'Ia menekankan kelangkaan pangan',
            'Deret hitung berarti pangan bertambah tetap setiap dua puluh lima tahun, yaitu 1, 2, 3, 4, dan seterusnya',
          ],
          [
            '"Penduduk Indonesia tumbuh menurut deret ukur Malthus"',
            'Penduduk Indonesia memang bertambah banyak',
            'Dari 1961 ke 2024 penduduk naik 3,12 kali, sedangkan deret ukur meramalkan 5,74 kali',
          ],
          [
            '"Malthus meramalkan semua orang akan kelaparan"',
            'Hitungannya menyisakan 77 juta orang tanpa pangan',
            'Hitungan itu menggambarkan penduduk tanpa hambatan. Menurut Malthus, hambatan preventif dan positif terus menahan penduduk agar seimbang dengan bahan makan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan saat menguji ramalan Malthus biasanya terjadi pada cara menghitung pertumbuhan.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung 63 tahun deret ukur sebagai 2 dikali 63 dibagi 25',
            'Berlipat dua setiap 25 tahun terdengar seperti perkalian sederhana',
            'Deret ukur berarti 2 dipangkatkan 63 dibagi 25, hasilnya 5,74 kali, bukan 5,04 kali',
          ],
          [
            'Membaca penurunan produksi serealia sesudah 2018 sebagai panen yang anjlok',
            'Garisnya memang turun',
            'BPS mengganti metode penghitungan luas panen padi sejak 2018, jadi bandingkan juga sampai 2017',
          ],
          [
            'Membandingkan penduduk dalam jiwa dengan produksi dalam ton di satu sumbu',
            'Keduanya datang dari sumber yang sama',
            'Satuannya berbeda. Jadikan keduanya indeks dengan tahun awal 100, atau hitung produksi per orang',
          ],
        ],
      ),

      references(
        {
          label: 'An Essay on the Principle of Population',
          href: 'https://gutenberg.pglaf.org/4/2/3/4239/4239.txt',
          source: 'Thomas Malthus, edisi pertama 1798, Project Gutenberg eBook 4239, mirror PGLAF',
          note: 'Bab I dan II tentang dua postulat dan dua deret, Bab IV dan V tentang hambatan dan Poor Laws',
        },
        {
          label: 'Principles Of Political Economy',
          href: 'https://gutenberg.pglaf.org/3/0/1/0/30107/30107-0.txt',
          source:
            'John Stuart Mill, edisi ringkas J. Laurence Laughlin 1885, Project Gutenberg eBook 30107',
          note: 'Sketsa sejarah Laughlin tentang Malthus dan edisi kedua 1803',
        },
        {
          label: 'Population, total',
          href: 'https://api.worldbank.org/v2/country/IDN;WLD/indicator/SP.POP.TOTL?format=json&per_page=500&date=1961:2025',
          source: 'World Bank, API v2',
          note: 'Penduduk Indonesia dan dunia 1961 sampai 2024',
        },
        {
          label: 'Cereal production (metric tons)',
          href: 'https://api.worldbank.org/v2/country/IDN;WLD/indicator/AG.PRD.CREL.MT?format=json&per_page=500&date=1961:2025',
          source: 'World Bank, API v2, dari FAO',
          note: 'Produksi serealia Indonesia dan dunia',
        },
        {
          label: 'Cereal yield (kg per hectare)',
          href: 'https://api.worldbank.org/v2/country/IDN;WLD/indicator/AG.YLD.CREL.KG?format=json&per_page=500&date=1961:2025',
          source: 'World Bank, API v2, dari FAO',
          note: 'Hasil serealia per hektare panen',
        },
        {
          label: 'Fertility rate, total (births per woman)',
          href: 'https://api.worldbank.org/v2/country/IDN;WLD/indicator/SP.DYN.TFRT.IN?format=json&per_page=500&date=1961:2025',
          source: 'World Bank, API v2',
          note: 'Angka kelahiran total Indonesia dan dunia',
        },
        {
          label:
            'Luas panen padi pada tahun 2025 mencapai sekitar 11,32 juta hektare dengan produksi padi sebanyak 60,21 juta ton gabah kering giling (GKG)',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/02/2545/luas-panen-padi-pada-tahun-2025-mencapai-sekitar-11-32-juta-hektare-dengan-produksi-padi-sebanyak-60-21-juta-ton-gabah-kering-giling--gkg-.html',
          source: 'Badan Pusat Statistik',
          note: 'Penjelasan metode Kerangka Sampel Area sejak 2018',
        },
      ),
    ],
  ),

  written(
    'mill-dan-hukum-say',
    'John Stuart Mill dan Hukum Say',
    13,
    'Buku Mill yang merapikan ajaran Ricardo, pembedaan antara hukum produksi yang menyerupai hukum alam dan pembagian kekayaan yang ditentukan manusia, hukum Say menurut Ricardo dan pembelaan Mill bahwa kelebihan pasokan umum mustahil, pengecualian Mill untuk krisis komersial ketika orang enggan melepas uang, serta keadaan stasioner yang justru disambut Mill dan catatan penyunting yang membantahnya.',
    [
      p(
        'Saat krisis, toko di mana-mana terlihat sepi, gudang penuh, dan barang tidak laku. Rasanya seperti semua barang kelebihan sekaligus. Para ekonom abad ke-19 memperdebatkan pertanyaan ini dengan sengit. Bisakah seluruh barang dalam perekonomian kelebihan pasokan pada saat yang sama? Jawaban mereka dikenal sebagai hukum Say, dan kelak dipersoalkan lagi di Bab 5 kategori ini.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Kutipan Mill berasal dari Principles of Political Economy di mirror resmi Project Gutenberg, dalam edisi ringkas yang disusun J. Laurence Laughlin pada 1885. Edisi itu memuat catatan Laughlin di sela teks Mill, dan sub-bab ini selalu menyebut mana yang tulisan Mill dan mana yang catatan Laughlin. Buku Say sendiri tidak tersedia di Project Gutenberg, jadi hukum Say dibaca lewat Ricardo edisi 1817 dan Mill.',
      ),

      terms(
        {
          term: 'hukum Say (Say’s law)',
          meaning:
            'Ajaran bahwa permintaan dan penawaran secara keseluruhan selalu sama, karena setiap orang yang menjual juga membeli. Laughlin menyebutnya sumbangan terpenting Say. Contohnya kalimat Ricardo bahwa hasil produksi selalu dibeli dengan hasil produksi.',
        },
        {
          term: 'kelebihan pasokan umum (general over-supply)',
          meaning:
            'Keadaan ketika semua barang sekaligus melebihi permintaan. Mill menyebut gagasan ini tidak mungkin, kecuali sementara saat krisis komersial. Contohnya anggapan bahwa modal bisa ditumpuk terlalu cepat sehingga semua barang tidak laku.',
        },
        {
          term: 'krisis komersial (commercial crisis)',
          meaning:
            'Istilah Mill untuk keadaan ketika kredit tiba-tiba lenyap dan semua orang ingin memegang uang. Contohnya keadaan yang menurut Mill membuat hampir semua orang menjadi penjual dan hampir tidak ada pembeli.',
        },
        {
          term: 'keadaan stasioner (stationary state)',
          meaning:
            'Keadaan ketika modal dan penduduk berhenti bertambah. Para ekonom sebelum Mill memandangnya buruk, Mill justru menyambutnya. Contohnya masyarakat yang menurut Mill tetap bisa terus maju dalam ilmu dan seni walaupun kekayaannya tidak bertambah.',
        },
        {
          term: 'edisi ringkas (abridged edition)',
          meaning:
            'Edisi sebuah buku yang dipendekkan oleh penyunting. Contohnya edisi Laughlin 1885 yang memotong teks Mill dan menambahkan catatannya sendiri.',
        },
      ),

      h2('1. Mill dan bukunya'),
      p(
        'Menurut Laughlin, Principles of Political Economy terbit pada 1848 dan memberi pengaruh besar di semua negara. Laughlin menilai pengaruh itu bukan karena gagasan yang sangat baru, karena Mill pada dasarnya menyajikan prinsip-prinsip Ricardo dalam bentuk yang lebih baik dan menarik, tetapi karena cara penyajiannya yang jelas dan praktis, penuh contoh, dan memberi unsur kemanusiaan pada tujuannya. Laughlin menyebut Mill penerus sah Ricardo.',
      ),

      h2('2. Produksi seperti hukum alam, pembagian buatan manusia'),
      code(
        'text',
        `
        "The laws and conditions of the Production of Wealth partake of the
        character of physical truths. There is nothing optional or arbitrary in
        them. It is not so with the Distribution of Wealth. That is a matter of
        human institution solely."

        Terjemahan penulis:
        "Hukum dan syarat produksi kekayaan bersifat seperti kebenaran fisika.
        Tidak ada yang bisa dipilih atau sewenang-wenang di dalamnya. Tidak begitu
        halnya dengan pembagian kekayaan. Pembagian kekayaan sepenuhnya urusan
        pranata manusia."
        `,
        {
          caption:
            'Buku II, Bab I Principles of Political Economy, edisi ringkas Laughlin. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Mill, begitu barang sudah ada, manusia secara perorangan maupun bersama-sama bisa berbuat apa saja terhadapnya. Pembagian kekayaan bergantung pada hukum dan kebiasaan masyarakat, sangat berbeda dari zaman ke zaman dan dari negeri ke negeri, dan bisa lebih berbeda lagi bila manusia menghendakinya. Yang tidak bisa dipilih sesuka hati adalah akibat dari aturan pembagian itu.',
      ),
      p(
        'Pembedaan ini memberi ruang bagi kebijakan. Mikroekonomi Bab 8 membahas bantuan sosial yang disalurkan pemerintah kepada jutaan keluarga di Indonesia. Dalam bahasa Mill, bantuan seperti itu mengubah pranata pembagian, bukan hukum produksi.',
      ),

      h2('3. Hukum Say menurut Ricardo'),
      p(
        'Menurut Laughlin, Say menulis Traité d’économie politique pada 1803, dan sumbangan terpentingnya adalah teori bahwa permintaan dan penawaran secara keseluruhan sama besarnya. Ricardo memakai ajaran itu dalam bukunya tahun 1817.',
      ),
      code(
        'text',
        `
        "M. Say has however most satisfactorily shewn, that there is no amount
        of capital which may not be employed in a country, because demand is
        only limited by production. No man produces, but with a view to consume
        or sell, and he never sells, but with an intention to purchase some
        other commodity, which may be immediately useful to him, or which may
        contribute to future production."

        Terjemahan penulis:
        "Namun Tuan Say telah menunjukkan dengan sangat memuaskan bahwa tidak ada
        jumlah modal yang tidak bisa dipakai di sebuah negeri, karena permintaan
        hanya dibatasi oleh produksi. Tidak ada orang yang berproduksi kecuali
        untuk mengonsumsi atau menjual, dan ia tidak pernah menjual kecuali dengan
        niat membeli barang lain, yang langsung berguna baginya atau yang bisa
        membantu produksi berikutnya."
        `,
        {
          caption:
            'Bab XIX Effects of Accumulation on Profits and Interest, On The Principles of Political Economy, and Taxation 1817. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Ricardo lalu memberi contoh. Bila seseorang yang berpenghasilan 100.000 pound setahun diberi 10.000 pound, menurutnya orang itu tidak akan menguncinya di dalam peti. Ia akan membelanjakannya, memakainya sendiri untuk usaha, atau meminjamkannya kepada orang lain, dan dalam semua kasus permintaan bertambah. Ricardo menyimpulkan bahwa hasil produksi selalu dibeli dengan hasil produksi, dan uang hanyalah perantaranya.',
      ),
      p(
        'Ricardo tetap mengakui bahwa satu jenis barang bisa terlalu banyak diproduksi sampai tidak laku. Permintaan gandum dibatasi jumlah mulut yang memakannya. Yang menurutnya tidak mungkin adalah semua barang kelebihan sekaligus. Perhatikan anggapan tentang peti, karena kemungkinan orang menahan uangnya adalah persoalan yang dibahas lagi di Bab 5 kategori ini.',
      ),

      h2('4. Mill membela hukum Say'),
      p(
        'Di Buku III, Bab XI, Mill menulis bahwa gagasan kelebihan pasokan umum mengandung begitu banyak pertentangan sehingga sulit diuraikan dengan jelas. Ia memeriksa dua kemungkinan. Pertama, orang ingin membeli tetapi tidak punya alat pembayaran. Kedua, orang punya alat pembayaran tetapi tidak ingin membeli.',
      ),
      code(
        'text',
        `
        "Each person's means of paying for the productions of other people
        consists of those which he himself possesses. All sellers are inevitably
        and ex vi termini buyers. Could we suddenly double the productive powers
        of the country, we should double the supply of commodities in every
        market; but we should, by the same stroke, double the purchasing power."

        Terjemahan penulis:
        "Alat setiap orang untuk membayar hasil produksi orang lain terdiri atas
        hasil produksi yang ia miliki sendiri. Semua penjual pasti, dan menurut
        arti katanya sendiri, adalah pembeli. Bila kita tiba-tiba melipatgandakan
        kemampuan produksi negeri ini, kita melipatduakan pasokan barang di setiap
        pasar, tetapi dengan pukulan yang sama kita melipatduakan daya beli."
        `,
        {
          caption:
            'Buku III, Bab XI Principles of Political Economy, edisi ringkas Laughlin. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Untuk kemungkinan kedua, Mill memakai contoh pendatang yang membuat jam tangan di negeri yang sudah punya cukup jam tangan, padahal ia sendiri butuh makanan. Menurut Mill, pendatang itu membawa permintaan sebesar semua yang bisa ia hasilkan, hanya saja ia membuat barang yang salah. Kesimpulan Mill, produksinya tidak berlebihan, tetapi salah susun. Setiap orang yang membawa barang tambahan ke pasar juga membawa daya beli tambahan dan keinginan tambahan untuk mengonsumsi.',
      ),

      h2('5. Pengecualian Mill untuk krisis'),
      p(
        'Mill tidak menutup mata terhadap krisis. Di bagian yang sama ia menulis pengecualian penting.',
      ),
      code(
        'text',
        `
        "At such times there is really an excess of all commodities above the
        money demand: in other words, there is an under-supply of money."

        Terjemahan penulis:
        "Pada saat-saat seperti itu memang terjadi kelebihan semua barang di atas
        permintaan uang, dengan kata lain terjadi kekurangan pasokan uang."
        `,
        {
          caption:
            'Buku III, Bab XI Principles of Political Economy, edisi ringkas Laughlin, tentang krisis komersial. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Mill, saat krisis komersial sejumlah besar kredit tiba-tiba lenyap, setiap orang enggan melepas uang tunainya, dan banyak yang ingin mendapatkannya dengan pengorbanan apa pun. Hampir semua orang menjadi penjual dan hampir tidak ada pembeli, sehingga selama krisis berlangsung harga umum bisa jatuh sangat dalam. Namun Mill menegaskan bahwa krisis bukan akibat produksi berlebihan, melainkan akibat pembelian spekulatif yang berlebihan. Penyebab langsungnya penyempitan kredit, dan obatnya bukan mengurangi pasokan, tetapi memulihkan kepercayaan.',
      ),
      p(
        'Kalimat ini menarik bila dibandingkan dengan Ricardo. Ricardo menganggap orang tidak akan mengunci uangnya di peti. Mill mengakui bahwa saat krisis, orang justru ingin memegang uang, dan menganggapnya hanya sementara.',
      ),

      h2('6. Keadaan stasioner'),
      p(
        'Para ekonom sebelum Mill melihat ujung kemajuan ekonomi sebagai keadaan stasioner yang muram, ketika modal dan penduduk berhenti bertambah. Menurut Mill, Smith selalu menganggap keadaan rakyat banyak pasti serba kekurangan dalam keadaan stasioner. Mill berbeda pendapat.',
      ),
      code(
        'text',
        `
        "I can not, therefore, regard the stationary state of capital and wealth
        with the unaffected aversion so generally manifested toward it by
        political economists of the old school. I am inclined to believe that it
        would be, on the whole, a very considerable improvement on our present
        condition."

        Terjemahan penulis:
        "Karena itu saya tidak bisa memandang keadaan stasioner modal dan kekayaan
        dengan rasa enggan yang begitu umum ditunjukkan para ekonom politik aliran
        lama. Saya cenderung percaya bahwa keadaan itu, secara keseluruhan, akan
        menjadi perbaikan yang sangat berarti dibanding keadaan kita sekarang."
        `,
        {
          caption:
            'Buku IV, Bab IV Principles of Political Economy, edisi ringkas Laughlin. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Menurut Mill, di negeri yang paling maju yang dibutuhkan bukan produksi yang lebih besar, tetapi pembagian yang lebih baik. Ia membayangkan masyarakat dengan pekerja yang bergaji baik, tanpa kekayaan raksasa kecuali yang diperoleh dalam satu masa hidup, dan dengan lebih banyak orang yang punya waktu luang. Mill juga menegaskan bahwa modal dan penduduk yang tidak bertambah tidak berarti kemajuan manusia berhenti.',
      ),
      p(
        'Di sini terlihat gunanya membedakan teks Mill dari catatan penyunting. Mill menulis bahwa masih diragukan apakah semua penemuan mesin sudah meringankan kerja harian seorang manusia pun. Laughlin menambahkan catatan yang membantahnya. Menurut Laughlin, kalimat itu sering dikutip lepas dari konteksnya, dan fakta yang dipakai Mill sudah tidak benar lagi. Ia mengutip Giffen, yang menurutnya menunjukkan bahwa pekerja Inggris kini mendapat 50 sampai 100 persen uang lebih banyak untuk kerja 20 persen lebih sedikit dibanding lima puluh tahun sebelumnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Giffen menulis bahwa pekerja mendapat 50 sampai 100 persen uang lebih banyak untuk kerja 20 persen lebih sedikit, dan menyebut hasilnya dalam angka bulat sebagai kenaikan 70 sampai 120 persen. Hitung kenaikan uang yang didapat per jam kerja.',
      ),
      code(
        'text',
        `
        uang per jam = uang ÷ jam kerja

        uang naik 50 persen    1,50 ÷ 0,80 = 1,875   naik 87,5 persen
        uang naik 100 persen   2,00 ÷ 0,80 = 2,50    naik 150 persen

        menjumlahkan persen    50 + 20 = 70          100 + 20 = 120
        `,
        { caption: 'Jawaban Coba sendiri. Angka dari kutipan Giffen dalam catatan Laughlin.' },
      ),
      p(
        'Angka 70 sampai 120 persen sama dengan menjumlahkan kedua persen. Hitungan per jam memberi 87,5 sampai 150 persen. Menjumlahkan persen hanya mendekati hasil sebenarnya bila persennya kecil. Untuk perubahan sebesar ini, bagi dulu baru hitung persennya, seperti beda perkiraan cepat dan hitungan tepat persamaan Fisher di sub-bab 4.4 Makroekonomi.',
      ),

      h2('Rangkuman'),
      ul(
        'Menurut Laughlin, Mill menerbitkan Principles of Political Economy pada 1848 dan menyajikan ajaran Ricardo dengan lebih jelas dan manusiawi.',
        'Mill memisahkan hukum produksi yang menyerupai hukum alam dari pembagian kekayaan yang ditentukan pranata manusia.',
        'Hukum Say menyatakan permintaan dan penawaran secara keseluruhan sama, karena setiap penjual juga pembeli.',
        'Ricardo dan Mill mengakui satu jenis barang bisa berlebih, tetapi menolak kelebihan semua barang sekaligus.',
        'Mill mengakui saat krisis komersial orang enggan melepas uang, dan obatnya adalah memulihkan kepercayaan.',
        'Mill menyambut keadaan stasioner sebagai kesempatan memperbaiki pembagian, dan Laughlin membantah sebagian faktanya.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Resep Mill untuk krisis, yaitu memulihkan kepercayaan dan bukan mengurangi pasokan, terlihat dalam krisis 1997 dan 1998 di sub-bab 10.1 Makroekonomi. Menurut halaman profil Lembaga Penjamin Simpanan, krisis moneter 1998 berimbas pada krisis perbankan yang ditandai dilikuidasinya 16 bank dan menurunnya kepercayaan masyarakat pada sistem perbankan. Pemerintah lalu menjamin seluruh kewajiban pembayaran bank, termasuk simpanan masyarakat.',
      ),
      p(
        'Menurut LPS, penjaminan menyeluruh itu menumbuhkan kembali kepercayaan masyarakat pada perbankan, walaupun ruang lingkupnya yang terlalu luas menimbulkan moral hazard. Mill menulis tentang krisis kredit abad ke-19, tetapi pola yang ia gambarkan, yaitu orang berebut memegang uang dan krisis mereda ketika kepercayaan pulih, masih bisa dikenali satu setengah abad kemudian.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Hukum Say sering diringkas menjadi satu kalimat yang tidak pernah ditulis para pendukungnya.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Menurut hukum Say tidak pernah ada barang yang tidak laku"',
            'Hukum itu menolak kelebihan pasokan',
            'Ricardo dan Mill mengakui satu jenis barang bisa berlebih. Yang mereka tolak adalah kelebihan semua barang sekaligus',
          ],
          [
            '"Ekonom klasik menganggap krisis tidak mungkin terjadi"',
            'Mereka menolak kelebihan pasokan umum',
            'Mill menulis bahwa saat krisis komersial memang terjadi kelebihan semua barang di atas permintaan uang, walaupun hanya sementara',
          ],
          [
            '"Keadaan stasioner berarti masyarakat berhenti maju"',
            'Ekonomi yang tidak tumbuh terdengar mundur',
            'Mill menulis bahwa modal dan penduduk yang tetap tidak berarti kemajuan manusia berhenti',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca hukum Say biasanya terjadi pada kutipan dan pada sumber.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengutip kalimat penawaran menciptakan permintaannya sendiri sebagai kalimat Say',
            'Kalimat itu sering dipakai untuk meringkas hukum Say',
            'Satu-satunya frasa creates its own demand di teks Ricardo dan Mill yang dipakai di sini adalah kutipan Ricardo atas Malthus tentang makanan, dan Ricardo tidak setuju dengannya',
          ],
          [
            'Menganggap semua kalimat di edisi Laughlin sebagai tulisan Mill',
            'Semuanya ada di buku berjudul Principles of Political Economy karya Mill',
            'Catatan Laughlin, misalnya bantahan dengan angka Giffen, adalah tulisan penyunting tahun 1885',
          ],
          [
            'Menjumlahkan persen kenaikan uang dan persen penurunan jam kerja',
            'Cara itu cepat dan terasa wajar',
            'Kenaikan per jam dihitung dengan membagi, hasilnya 87,5 sampai 150 persen, bukan 70 sampai 120 persen',
          ],
        ],
      ),

      references(
        {
          label: 'Principles Of Political Economy',
          href: 'https://gutenberg.pglaf.org/3/0/1/0/30107/30107-0.txt',
          source:
            'John Stuart Mill, edisi ringkas J. Laurence Laughlin 1885, Project Gutenberg eBook 30107',
          note: 'Buku II Bab I, Buku III Bab XI, Buku IV Bab IV, dan sketsa sejarah Laughlin',
        },
        {
          label: 'On The Principles of Political Economy, and Taxation',
          href: 'https://gutenberg.pglaf.org/3/3/3/1/33310/33310-8.txt',
          source: 'David Ricardo, edisi pertama 1817, Project Gutenberg eBook 33310, mirror PGLAF',
          note: 'Bab XIX tentang akumulasi modal, laba, dan hukum Say',
        },
        {
          label: '24.6 Keynes’ Law and Say’s Law in the AD/AS Model',
          href: 'https://openstax.org/books/principles-economics-3e/pages/24-6-keynes-law-and-says-law-in-the-ad-as-model',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang hukum Say dan hukum Keynes',
        },
      ),
    ],
  ),
];
