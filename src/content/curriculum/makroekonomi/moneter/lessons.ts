import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Makroekonomi — Chapter 7, five lessons.
 *
 * Who makes monetary policy in Indonesia and under what mandate, how the BI-Rate and monetary operations
 * work, how a rate decision travels to prices, how the Federal Reserve works, and the inflation targeting
 * framework. Official material: the Bank Indonesia law (UU 23/1999) as amended by UU 4/2023 (Pasal 4, 8, 9,
 * 10) and again by UU 4/2026 (Pasal 7 and 43), its JDIH record, Bank Indonesia's monetary policy page, BI-Rate
 * statistics, the November 2026 BI-Rate press release and the Monetary Policy Report for the third quarter of
 * 2026, the October 2026 money supply report, the Federal Reserve's pages on its goals, the FOMC, and open market
 * operations with the FOMC statements of September and October 2026, the Bank of England's monetary policy page,
 * Bank Indonesia's inflation target table, and the Nobel explanations for 1976, 2004, and 2006.
 *
 * OpenStax is cited by section title only (planning.md, K18). plans/jalur-ekonomi/hitung/makro7.py
 * recomputes every result and checks every official figure against the dated copies in sumber/.
 */
export const lessons: LessonDraft[] = [
  written(
    'bank-sentral-dan-mandat-bi',
    'Bank Sentral dan Mandat Bank Indonesia',
    9,
    'Peran bank sentral, tujuan Bank Indonesia menurut Undang-Undang Bank Indonesia sebagaimana diubah terakhir dengan Undang-Undang Nomor 4 Tahun 2026, tiga tugas Bank Indonesia, independensi dan alasannya, serta Rapat Dewan Gubernur sebagai tempat keputusan kebijakan moneter diambil.',
    [
      p(
        'Pada 17 dan 18 November 2026, beberapa orang duduk dalam satu rapat di Jakarta lalu memutuskan menaikkan BI-Rate menjadi 6,00 persen. Keputusan itu ikut menentukan bunga cicilan rumah, bunga deposito, dan nilai rupiah bagi jutaan orang. Siapa mereka, apa yang ditugaskan kepada mereka, dan kenapa pemerintah tidak ikut memberi suara?',
      ),
      callout(
        'info',
        'Angka dan pasal dalam sub-bab ini',
        'Pasal yang dikutip berasal dari Undang-Undang Nomor 23 Tahun 1999 tentang Bank Indonesia sebagaimana diubah Undang-Undang Nomor 4 Tahun 2023 dan terakhir Undang-Undang Nomor 4 Tahun 2026, dibaca langsung dari teks kedua undang-undang perubahan itu. Keputusan RDG berasal dari siaran pers Bank Indonesia 18 November 2026.',
      ),

      terms(
        {
          term: 'bank sentral (central bank)',
          meaning:
            'Lembaga yang menjalankan kebijakan moneter suatu negara dan mengeluarkan mata uangnya. Contohnya Bank Indonesia, yang menurut Pasal 4 undang-undangnya merupakan bank sentral Republik Indonesia.',
        },
        {
          term: 'mandat (mandate)',
          meaning:
            'Tujuan yang ditugaskan undang-undang kepada sebuah lembaga. Contohnya stabilitas nilai rupiah bagi Bank Indonesia.',
        },
        {
          term: 'independensi bank sentral (central bank independence)',
          meaning:
            'Kebebasan bank sentral menjalankan tugasnya tanpa campur tangan pemerintah atau pihak lain, kecuali yang diatur tegas dalam undang-undang. Contohnya larangan campur tangan dalam Pasal 9 Undang-Undang Bank Indonesia.',
        },
        {
          term: 'kebijakan makroprudensial (macroprudential policy)',
          meaning:
            'Kebijakan untuk menjaga sistem keuangan secara keseluruhan tetap stabil, bukan hanya satu bank. Contohnya insentif likuiditas bagi bank yang menyalurkan kredit ke sektor tertentu.',
        },
        {
          term: 'bauran kebijakan (policy mix)',
          meaning:
            'Gabungan beberapa kebijakan yang dijalankan bersama. Contohnya kenaikan BI-Rate yang disertai intervensi valuta asing dan penurunan giro wajib minimum.',
        },
        {
          term: 'Rapat Dewan Gubernur (RDG)',
          meaning:
            'Rapat pimpinan Bank Indonesia yang menetapkan kebijakan, termasuk kebijakan moneter. Contohnya RDG 17 dan 18 November 2026 yang menaikkan BI-Rate.',
        },
      ),

      h2('1. Apa yang dikerjakan bank sentral'),
      p(
        'Bab 6 menunjukkan bahwa uang beredar sebagian besar diciptakan bank umum lewat kredit, sedangkan uang primer dikeluarkan bank sentral. Bank sentral berada di puncak sistem itu. Ia mengeluarkan uang kartal, menjadi tempat bank umum menyimpan cadangan, dan lewat suku bunganya memengaruhi berapa banyak bank mau meminjamkan.',
      ),
      p(
        'Pasal 4 Undang-Undang Bank Indonesia, sebagaimana diubah Undang-Undang Nomor 4 Tahun 2023, menyatakan Bank Indonesia merupakan bank sentral Republik Indonesia. Ayat (2) menyebutnya lembaga negara yang independen dalam melaksanakan tugas dan wewenangnya, bebas dari campur tangan pemerintah maupun pihak lain, kecuali untuk hal tertentu yang secara tegas diatur undang-undang itu. Ayat (3) menyebutnya badan hukum berdasarkan undang-undang itu.',
      ),

      h2('2. Tujuan Bank Indonesia'),
      p(
        'Undang-Undang Nomor 4 Tahun 2026 mengubah lagi Pasal 7. Ayat (1) menyatakan Bank Indonesia bertujuan mencapai stabilitas nilai rupiah, memelihara stabilitas sistem pembayaran, dan turut menjaga stabilitas sistem keuangan dalam rangka mendukung pertumbuhan ekonomi yang berkelanjutan.',
      ),
      p(
        'Ayat (2) yang baru menambahkan bahwa dalam mencapai tujuan itu Bank Indonesia melaksanakan kebijakan dan bauran kebijakan yang dapat menciptakan lingkungan ekonomi yang kondusif bagi pertumbuhan sektor riil dan penciptaan lapangan kerja. Pertumbuhan dan lapangan kerja tidak menjadi tujuan yang berdiri sendiri, tetapi kebijakan yang ditempuh untuk menjaga stabilitas harus memperhatikannya.',
      ),
      p(
        'Apa arti stabilitas nilai rupiah? Menurut halaman Moneter Bank Indonesia, artinya kestabilan harga barang dan jasa serta nilai tukar rupiah. Jadi ada dua sisi. Harga barang dan jasa yang stabil berarti inflasi rendah, dan nilai tukar yang stabil berarti rupiah tidak bergejolak terhadap mata uang lain. Kedua sisi ini muncul lagi di sub-bab 7.3 dan 7.5.',
      ),

      h2('3. Tiga tugas'),
      table(
        ['Tugas menurut Pasal 8', 'Contoh'],
        [
          [
            'Menetapkan dan melaksanakan kebijakan moneter secara berkelanjutan, konsisten, dan transparan',
            'Menaikkan BI-Rate pada November 2026',
          ],
          ['Mengatur dan menjaga kelancaran sistem pembayaran', 'Mengatur transfer dana antarbank'],
          [
            'Menetapkan dan melaksanakan kebijakan makroprudensial',
            'Insentif likuiditas bagi bank yang menyalurkan kredit ke sektor tertentu',
          ],
        ],
        'Tugas Bank Indonesia menurut Pasal 8 Undang-Undang Bank Indonesia sebagaimana diubah Undang-Undang Nomor 4 Tahun 2023.',
      ),
      p(
        'Pasal 10 mengatur tugas pertama lebih rinci. Kebijakan moneter ditetapkan dengan mengacu pada sasaran inflasi yang ditetapkan pemerintah berkoordinasi dengan Bank Indonesia, dan untuk itu Bank Indonesia berwenang antara lain mengelola suku bunga, nilai tukar, dan likuiditas. Sub-bab 7.2 dan 7.5 membahas kedua hal ini.',
      ),

      h2('4. Kenapa independen'),
      p(
        'Pasal 9 melarang pihak lain melakukan segala bentuk campur tangan terhadap pelaksanaan tugas Bank Indonesia, kecuali hal tertentu yang secara tegas diatur undang-undang, dan mewajibkan Bank Indonesia menolak atau mengabaikan campur tangan semacam itu.',
      ),
      p(
        'Alasannya dijelaskan penelitian Finn Kydland dan Edward Prescott yang dibahas di sub-bab 5.5. Menurut penjelasan Nobel 2004, pembuat kebijakan yang tidak terikat aturan sering berakhir dengan inflasi tinggi walaupun menyatakan menginginkan inflasi rendah, karena selalu ada godaan melonggarkan kebijakan demi pengangguran yang lebih rendah sesaat. Penjelasan yang sama menyimpulkan bahwa rancangan kelembagaan menentukan kebijakan mana yang kredibel. Bank sentral yang independen adalah salah satu rancangan seperti itu.',
      ),

      h2('5. Rapat Dewan Gubernur'),
      p(
        'Undang-Undang Nomor 4 Tahun 2026 juga mengubah Pasal 43. RDG untuk menetapkan kebijakan umum di bidang moneter diselenggarakan minimal sekali sebulan, dihadiri satu orang menteri atau lebih yang mewakili pemerintah dengan hak bicara tanpa hak suara. RDG untuk mengevaluasi kebijakan moneter atau menetapkan kebijakan lain yang prinsipiel dan strategis diselenggarakan minimal sekali seminggu. Keputusan diambil secara musyawarah untuk mufakat, dan bila mufakat tidak tercapai, Gubernur menetapkan keputusan akhir.',
      ),
      p(
        'Kehadiran menteri tanpa hak suara menggambarkan keseimbangan yang dicari undang-undang. Pemerintah bisa menyampaikan pandangan dan berkoordinasi, tetapi keputusan moneter tetap di tangan Bank Indonesia.',
      ),

      h2('Coba sendiri'),
      p('Golongkan setiap langkah Bank Indonesia berikut ke dalam tugas menurut Pasal 8.'),
      table(
        ['Langkah', 'Tugas'],
        [
          ['Menaikkan BI-Rate 25 basis poin', 'Kebijakan moneter'],
          ['Mengatur kelancaran transfer dana antarbank', 'Sistem pembayaran'],
          [
            'Memberi insentif likuiditas kepada bank yang menyalurkan kredit untuk usaha yang menciptakan lapangan kerja',
            'Kebijakan makroprudensial',
          ],
          ['Mengoptimalkan intervensi valuta asing untuk stabilisasi rupiah', 'Kebijakan moneter'],
        ],
        'Jawaban Coba sendiri. Langkahnya diambil dari siaran pers Bank Indonesia November 2026, kecuali transfer dana yang merupakan contoh umum.',
      ),
      p(
        'Siaran pers November 2026 sendiri mengelompokkan intervensi valuta asing di bawah kebijakan moneter dan insentif likuiditas di bawah kebijakan makroprudensial, sama dengan jawaban di atas.',
      ),

      h2('Rangkuman'),
      ul(
        'Bank Indonesia adalah bank sentral Republik Indonesia dan lembaga negara yang independen.',
        'Tujuannya stabilitas nilai rupiah, stabilitas sistem pembayaran, dan turut menjaga stabilitas sistem keuangan, untuk mendukung pertumbuhan yang berkelanjutan.',
        'Sejak Undang-Undang Nomor 4 Tahun 2026, kebijakannya juga harus menciptakan lingkungan yang kondusif bagi sektor riil dan lapangan kerja.',
        'Tiga tugasnya adalah kebijakan moneter, sistem pembayaran, dan kebijakan makroprudensial.',
        'Kebijakan moneter diputuskan RDG minimal sekali sebulan, dengan menteri hadir tanpa hak suara.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Siaran pers Bank Indonesia tanggal 18 November 2026 mencatat RDG 17 dan 18 November 2026 memutuskan menaikkan BI-Rate 25 basis poin menjadi 6,00 persen, suku bunga Deposit Facility menjadi 5,25 persen, dan Lending Facility menjadi 6,75 persen. Alasannya memperkuat stabilisasi nilai tukar rupiah dari dampak meningkatnya ketidakpastian global, dan sebagai langkah pre-emptive untuk menjaga inflasi 2026 dan 2027 dalam sasaran 2,5 persen dengan rentang 1 persen ke atas dan ke bawah.',
      ),
      p(
        'Kerangka hukumnya sendiri terus berubah. Halaman JDIH BPK untuk Undang-Undang Nomor 23 Tahun 1999 mencatat perubahan oleh Undang-Undang Nomor 3 Tahun 2004, Undang-Undang Nomor 6 Tahun 2009, Perppu Nomor 1 Tahun 2020, dan Undang-Undang Nomor 4 Tahun 2023. Halaman itu belum mencantumkan Undang-Undang Nomor 4 Tahun 2026, padahal teks undang-undang itu mengubah Pasal 7 dan Pasal 43 Undang-Undang Bank Indonesia lewat perubahan atas Undang-Undang Nomor 4 Tahun 2023.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kedudukan bank sentral sering disamakan dengan kementerian.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Bank Indonesia adalah bagian dari pemerintah"',
            'Bank Indonesia lembaga negara dan pemimpinnya diangkat presiden',
            'Pasal 4 menyebut Bank Indonesia lembaga negara yang independen, dan Pasal 9 melarang campur tangan pihak lain kecuali yang diatur tegas undang-undang',
          ],
          [
            '"Menteri ikut memutuskan BI-Rate"',
            'Menteri hadir di RDG',
            'Menurut Pasal 43, menteri yang hadir di RDG kebijakan moneter punya hak bicara tanpa hak suara',
          ],
          [
            '"Bank Indonesia hanya mengurus inflasi dan tidak peduli lapangan kerja"',
            'Tujuan utamanya stabilitas nilai rupiah',
            'Pasal 7 ayat (2) yang baru meminta kebijakan Bank Indonesia menciptakan lingkungan yang kondusif bagi sektor riil dan penciptaan lapangan kerja',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca dasar hukum bank sentral biasanya terjadi karena teksnya sudah berubah.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengutip Pasal 7 dari teks asli Undang-Undang Nomor 23 Tahun 1999',
            'Itulah nomor undang-undangnya',
            'Pasal 7 sudah diubah Undang-Undang Nomor 4 Tahun 2023 dan diubah lagi Undang-Undang Nomor 4 Tahun 2026. Selalu cari perubahan terakhir',
          ],
          [
            'Menganggap daftar perubahan di satu halaman resmi sudah lengkap',
            'Halaman resmi terasa selalu mutakhir',
            'Halaman JDIH UU 23/1999 belum mencantumkan Undang-Undang Nomor 4 Tahun 2026. Halaman Moneter Bank Indonesia bahkan tidak seragam, bagian tujuannya menyebut perubahan terakhir Undang-Undang Nomor 4 Tahun 2026, sedangkan bagian transparansi dan akuntabilitasnya masih menyebut Undang-Undang Nomor 4 Tahun 2023. Periksa juga perubahan atas undang-undang pengubahnya',
          ],
          [
            'Menyamakan tujuan dan tugas',
            'Keduanya sama-sama disebut di awal undang-undang',
            'Tujuan ada di Pasal 7, yaitu stabilitas yang ingin dicapai. Tugas ada di Pasal 8, yaitu apa yang dikerjakan untuk mencapainya',
          ],
        ],
      ),

      references(
        {
          label: '28.1 The Federal Reserve Banking System and Central Banks',
          href: 'https://openstax.org/books/principles-economics-3e/pages/28-1-the-federal-reserve-banking-system-and-central-banks',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang bank sentral',
        },
        {
          label: 'UU No. 23 Tahun 1999 tentang Bank Indonesia',
          href: 'https://peraturan.bpk.go.id/Details/45332/uu-no-23-tahun-1999',
          source: 'JDIH BPK',
          note: 'Teks asli dan daftar perubahan yang tercatat',
        },
        {
          label: 'UU No. 4 Tahun 2023 tentang Pengembangan dan Penguatan Sektor Keuangan',
          href: 'https://peraturan.bpk.go.id/Details/240203/uu-no-4-tahun-2023',
          source: 'JDIH BPK',
          note: 'Pasal 9 yang mengubah Pasal 4, 8, 9, dan 10 Undang-Undang Bank Indonesia',
        },
        {
          label:
            'UU No. 4 Tahun 2026 tentang Perubahan atas Undang-Undang Nomor 4 Tahun 2023 tentang Pengembangan dan Penguatan Sektor Keuangan',
          href: 'https://peraturan.bpk.go.id/Details/350166/uu-no-4-tahun-2026',
          source: 'JDIH BPK',
          note: 'Bunyi terbaru Pasal 7 dan Pasal 43 Undang-Undang Bank Indonesia',
        },
        {
          label:
            'BI-Rate Naik 25 bps menjadi 6,00%: Memperkuat Stabilitas, Mendorong Pertumbuhan Ekonomi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825426.aspx',
          source: 'Bank Indonesia',
          note: 'Keputusan RDG 17 dan 18 November 2026',
        },
        {
          label: 'The 2004 Prize in Economic Sciences, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2004/popular-information/',
          source: 'The Nobel Prize',
          note: 'Konsistensi waktu dan rancangan kelembagaan',
        },
      ),
    ],
  ),

  written(
    'bi-rate-dan-operasi-moneter',
    'BI-Rate dan Operasi Moneter',
    9,
    'BI-Rate sebagai suku bunga kebijakan dan sejarahnya sejak BI7DRR 2016, koridor suku bunga Deposit Facility dan Lending Facility, operasi moneter untuk mengelola likuiditas dan suku bunga pasar uang, intervensi valuta asing, serta jalur BI-Rate sepanjang 2026.',
    [
      p(
        'BI-Rate diumumkan sebagai satu angka. Tidak ada orang yang meminjam atau menabung tepat pada BI-Rate. Bagaimana satu angka yang diputuskan dalam rapat bisa menggerakkan bunga yang dibayar jutaan orang?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Riwayat BI-Rate berasal dari halaman statistik BI-Rate Bank Indonesia yang memuat sepuluh keputusan terakhir. Koridor suku bunga dan langkah operasi moneter berasal dari siaran pers Bank Indonesia 18 November 2026. Sejarah BI7DRR berasal dari halaman Moneter Bank Indonesia.',
      ),

      terms(
        {
          term: 'suku bunga kebijakan (policy rate)',
          meaning:
            'Suku bunga yang ditetapkan bank sentral sebagai sinyal arah kebijakan moneter. Contohnya BI-Rate 6,00 persen setelah RDG November 2026.',
        },
        {
          term: 'BI 7-Day Reverse Repo Rate (BI7DRR)',
          meaning:
            'Menurut Bank Indonesia, suku bunga kebijakan yang ditetapkan sejak 19 Agustus 2016 dengan tenor setara instrumen moneter 7 hari, menggantikan BI Rate lama yang setara instrumen 12 bulan. Sejak 21 Desember 2023 namanya diganti menjadi BI-Rate. Contohnya BI-Rate 6,00 persen yang operasionalisasinya tetap mengacu pada reverse repo tenor 7 hari.',
        },
        {
          term: 'Deposit Facility dan Lending Facility',
          meaning:
            'Suku bunga bagi bank yang menempatkan dana di Bank Indonesia dan bagi bank yang meminjam dana dari Bank Indonesia. Contohnya 5,25 persen dan 6,75 persen setelah RDG November 2026.',
        },
        {
          term: 'koridor suku bunga (interest rate corridor)',
          meaning:
            'Rentang antara suku bunga Deposit Facility dan Lending Facility, yang menjadi batas bawah dan batas atas suku bunga antarbank jangka sangat pendek. Contohnya 5,25 sampai 6,75 persen.',
        },
        {
          term: 'operasi moneter (monetary operations)',
          meaning:
            'Transaksi Bank Indonesia di pasar uang untuk mengelola likuiditas dan suku bunga agar sejalan dengan BI-Rate. Contohnya operasi moneter pro-market yang disebut dalam siaran pers November 2026.',
        },
        {
          term: 'intervensi valuta asing (foreign exchange intervention)',
          meaning:
            'Jual beli valuta asing oleh bank sentral untuk menstabilkan nilai tukar. Contohnya transaksi spot, NDF di pasar luar negeri, dan DNDF di pasar dalam negeri.',
        },
        {
          term: 'basis poin (basis point)',
          meaning:
            'Seperseratus persen poin. Contohnya kenaikan 25 basis poin dari 5,75 menjadi 6,00 persen.',
        },
      ),

      h2('1. Dari BI Rate ke BI7DRR'),
      p(
        'Menurut halaman Moneter Bank Indonesia, pada 19 Agustus 2016 Bank Indonesia menetapkan BI 7-Day Reverse Repo Rate sebagai suku bunga kebijakan. Sebelumnya, suku bunga acuannya BI Rate yang setara instrumen moneter 12 bulan. Dengan tenor yang lebih pendek, setara instrumen 7 hari, Bank Indonesia berharap transmisi kebijakan moneter lebih cepat dan inflasi lebih mudah diarahkan ke sasarannya.',
      ),
      p(
        'Halaman yang sama mencatat bahwa mulai 21 Desember 2023 Bank Indonesia memakai nama BI-Rate untuk suku bunga kebijakan itu, menggantikan nama BI7DRR, untuk memperkuat komunikasi kebijakan moneter. Penggantian nama itu tidak mengubah makna dan tujuannya, dan operasionalisasinya tetap mengacu pada transaksi reverse repo Bank Indonesia tenor 7 hari.',
      ),
      p(
        'Pasal 10 Undang-Undang Bank Indonesia, sebagaimana diubah Undang-Undang Nomor 4 Tahun 2023, menyatakan bahwa dalam mengelola suku bunga Bank Indonesia menetapkan suku bunga kebijakan, suku bunga penempatan dana di Bank Indonesia dan penyediaan dana oleh Bank Indonesia, serta memengaruhi suku bunga pasar.',
      ),

      h2('2. Koridor suku bunga'),
      p(
        'Bank yang kelebihan dana bisa menempatkannya di Bank Indonesia dengan bunga Deposit Facility. Bank yang kekurangan dana bisa meminjam dari Bank Indonesia dengan bunga Lending Facility. Karena itu tidak ada bank yang mau meminjamkan ke bank lain jauh di bawah Deposit Facility, atau meminjam dari bank lain jauh di atas Lending Facility. Kedua suku bunga itu membentuk koridor.',
      ),
      code(
        'text',
        `
        Deposit Facility = 5,25 persen  = 6,00 - 0,75
        BI-Rate          = 6,00 persen
        Lending Facility = 6,75 persen  = 6,00 + 0,75
        lebar koridor    = 6,75 - 5,25 = 1,50 poin, atau 150 basis poin
        `,
        {
          caption:
            'Koridor suku bunga setelah RDG 17 dan 18 November 2026, dari siaran pers Bank Indonesia.',
        },
      ),
      p(
        'Pada November 2026, BI-Rate berada tepat di tengah koridor, 75 basis poin dari masing-masing batas. Ketika ketiga angka dinaikkan bersamaan 25 basis poin, seluruh koridor bergeser ke atas.',
      ),

      h2('3. Operasi moneter'),
      p(
        'Koridor saja belum cukup. Bank Indonesia juga mengatur jumlah likuiditas di pasar uang lewat operasi moneter, yaitu menyerap dana dari bank saat likuiditas berlebih dan menambah dana saat likuiditas kurang. Menurut halaman Moneter Bank Indonesia, suku bunga kebijakan menjadi sinyal arah kebijakan, sedangkan sasaran operasionalnya adalah suku bunga pasar uang antarbank overnight yang disebut IndONIA, singkatan dari Indonesia Overnight Index Average. Siaran pers November 2026 menyebut langkah mengelola struktur suku bunga di pasar uang sejalan dengan kebijakan BI-Rate dan suku bunga instrumen operasi moneter pro-market.',
      ),
      p(
        'Karena tujuannya juga stabilitas nilai rupiah, Bank Indonesia melakukan intervensi valuta asing. Siaran pers yang sama menyebut intervensi lewat transaksi Non-Deliverable Forward di pasar luar negeri serta transaksi spot dan Domestic Non-Deliverable Forward di pasar dalam negeri. Giro wajib minimum dari sub-bab 6.3 juga termasuk alat pengelolaan likuiditas.',
      ),

      h2('4. BI-Rate dari Maret sampai November 2026'),
      image(
        '/images/ekonomi/bi-rate-2026.png',
        'Diagram garis bertangga BI-Rate setelah setiap keputusan dari Maret sampai November 2026. BI-Rate 4,75 persen pada Maret dan April, naik menjadi 5,25 persen pada 20 Mei, 5,50 persen pada 9 Juni, 5,75 persen pada 18 Juni, bertahan 5,75 persen sampai Oktober, lalu naik menjadi 6,00 persen pada 18 November.',
        640,
        440,
        'BI-Rate naik 125 basis poin dalam empat keputusan sesudah 17 Maret 2026. Diagram digambar dengan matplotlib dari halaman statistik BI-Rate Bank Indonesia.',
      ),
      table(
        ['Tanggal keputusan', 'BI-Rate', 'Perubahan'],
        [
          ['17 Maret 2026', '4,75 persen', 'Keputusan tertua yang tampil di halaman'],
          ['22 April 2026', '4,75 persen', 'Tetap'],
          ['20 Mei 2026', '5,25 persen', 'Naik 50 basis poin'],
          ['9 Juni 2026', '5,50 persen', 'Naik 25 basis poin'],
          ['18 Juni 2026', '5,75 persen', 'Naik 25 basis poin'],
          ['22 Juli sampai 21 Oktober 2026', '5,75 persen', 'Tetap pada empat keputusan'],
          ['18 November 2026', '6,00 persen', 'Naik 25 basis poin'],
        ],
        'Sepuluh keputusan BI-Rate terakhir, dari halaman statistik BI-Rate Bank Indonesia.',
      ),
      p(
        'Halaman statistik itu hanya menampilkan sepuluh keputusan terbaru. Karena keputusan sebelum 17 Maret 2026 tidak tampil, tabel ini tidak bisa menunjukkan apakah keputusan Maret menaikkan, menurunkan, atau mempertahankan BI-Rate.',
      ),

      h2('Coba sendiri'),
      p(
        'Bila pada RDG berikutnya BI-Rate dinaikkan lagi 25 basis poin dan jarak koridor tetap 75 basis poin ke atas dan ke bawah, berapa ketiga suku bunga itu? Berapa total kenaikan BI-Rate sejak Maret 2026?',
      ),
      code(
        'text',
        `
        BI-Rate          = 6,00 + 0,25 = 6,25 persen
        Deposit Facility = 6,25 - 0,75 = 5,50 persen
        Lending Facility = 6,25 + 0,75 = 7,00 persen
        total kenaikan   = 6,25 - 4,75 = 1,50 poin, atau 150 basis poin
        `,
        {
          caption:
            'Jawaban Coba sendiri. Kenaikan berikutnya adalah ilustrasi, bukan keputusan Bank Indonesia.',
        },
      ),

      h2('Rangkuman'),
      ul(
        'BI-Rate adalah suku bunga kebijakan Bank Indonesia, sejak 2016 setara instrumen moneter 7 hari.',
        'Deposit Facility dan Lending Facility membentuk koridor yang membatasi suku bunga antarbank jangka sangat pendek.',
        'Operasi moneter menyerap atau menambah likuiditas agar suku bunga pasar uang sejalan dengan BI-Rate.',
        'Intervensi valuta asing dipakai untuk menstabilkan nilai tukar rupiah.',
        'Dari 17 Maret sampai 18 November 2026 BI-Rate naik dari 4,75 menjadi 6,00 persen dalam empat keputusan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut halaman statistik BI-Rate, Bank Indonesia menaikkan BI-Rate 50 basis poin pada 20 Mei 2026, lalu 25 basis poin pada 9 Juni dan 25 basis poin lagi pada 18 Juni 2026, sehingga menjadi 5,75 persen. Setelah bertahan empat bulan, BI-Rate naik lagi menjadi 6,00 persen pada 18 November 2026.',
      ),
      p(
        'Siaran pers November 2026 menunjukkan bahwa kenaikan itu tidak berjalan sendiri. Bank Indonesia sekaligus mengoptimalkan intervensi valuta asing, menambah insentif untuk transaksi lindung nilai, dan memperkuat dukungan likuiditas perbankan. Di luar siaran pers itu, Laporan Kebijakan Moneter Triwulan III 2026 mencatat penurunan giro wajib minimum rupiah bank umum konvensional dari 9 persen menjadi 8 persen mulai 1 November 2026, lalu menjadi 7 persen mulai 1 Desember 2026, untuk memperkuat kecukupan likuiditas rupiah. Jadi pada akhir 2026 suku bunga kebijakan naik sementara likuiditas rupiah diperkuat, contoh bauran kebijakan dari sub-bab 7.1.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('BI-Rate sering dibaca sebagai bunga yang dibayar masyarakat.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"BI-Rate adalah bunga kredit yang dibayar nasabah"',
            'BI-Rate disebut suku bunga acuan',
            'BI-Rate adalah suku bunga kebijakan. Bunga kredit ditetapkan bank, dan menurut laporan uang beredar Oktober 2026 rata-ratanya 8,9 persen',
          ],
          [
            '"Bank Indonesia menetapkan bunga deposito semua bank"',
            'Bank Indonesia mengelola suku bunga',
            'Menurut Pasal 10, Bank Indonesia menetapkan suku bunga kebijakan dan suku bunga transaksi dengan Bank Indonesia, dan memengaruhi suku bunga pasar, bukan menetapkannya',
          ],
          [
            '"Kenaikan BI-Rate pasti mengurangi likuiditas bank"',
            'Suku bunga naik terasa seperti uang makin sedikit',
            'Pada November 2026 BI-Rate naik, sementara giro wajib minimum turun bertahap mulai 1 November dan 1 Desember 2026 untuk memperkuat kecukupan likuiditas rupiah',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung perubahan suku bunga biasanya terjadi pada satuannya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyebut kenaikan dari 5,75 menjadi 6,00 persen sebagai kenaikan 25 persen',
            'Angka 25 muncul di pengumuman',
            'Kenaikannya 25 basis poin, yaitu 0,25 persen poin. Sebagai persentase dari 5,75, kenaikannya sekitar 4,35 persen',
          ],
          [
            'Menganggap Deposit Facility sebagai bunga deposito di bank umum',
            'Namanya sama-sama memakai kata deposit',
            'Deposit Facility adalah bunga bagi bank yang menempatkan dana di Bank Indonesia, bukan bunga simpanan nasabah',
          ],
          [
            'Menjumlahkan kenaikan dari tabel tanpa memperhatikan keputusan yang tetap',
            'Setiap baris tabel terasa satu kenaikan',
            'Dari sembilan keputusan sesudah 17 Maret 2026, hanya empat yang menaikkan BI-Rate, yaitu 50, 25, 25, dan 25 basis poin. Totalnya 125 basis poin',
          ],
        ],
      ),

      references(
        {
          label: '28.3 How a Central Bank Executes Monetary Policy',
          href: 'https://openstax.org/books/principles-economics-3e/pages/28-3-how-a-central-bank-executes-monetary-policy',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang alat kebijakan moneter',
        },
        {
          label: 'BI-Rate',
          href: 'https://www.bi.go.id/id/statistik/indikator/bi-rate.aspx',
          source: 'Bank Indonesia',
          note: 'Sepuluh keputusan BI-Rate terakhir',
        },
        {
          label:
            'BI-Rate Naik 25 bps menjadi 6,00%: Memperkuat Stabilitas, Mendorong Pertumbuhan Ekonomi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825426.aspx',
          source: 'Bank Indonesia',
          note: 'Koridor suku bunga dan langkah operasi moneter November 2026',
        },
        {
          label: 'Moneter',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/default.aspx',
          source: 'Bank Indonesia',
          note: 'Penetapan BI7DRR sejak 19 Agustus 2016',
        },
        {
          label: 'Laporan Kebijakan Moneter',
          href: 'https://www.bi.go.id/id/publikasi/laporan/Documents/Laporan-Kebijakan-Moneter-Triwulan-III-2026.pdf',
          source: 'Bank Indonesia, Triwulan III 2026',
          note: 'Penurunan giro wajib minimum November dan Desember 2026',
        },
      ),
    ],
  ),

  written(
    'mekanisme-transmisi',
    'Mekanisme Transmisi',
    9,
    'Jalur yang dilalui perubahan BI-Rate sampai memengaruhi inflasi menurut Bank Indonesia, yaitu jalur suku bunga, nilai tukar, harga aset, dan ekspektasi, efek tunda kebijakan moneter dan tiga jenisnya menurut Friedman, kondisi yang membuat transmisi melemah, serta pergerakan suku bunga simpanan dan kredit Oktober 2026.',
    [
      p(
        'Bank Indonesia menaikkan BI-Rate pada 18 November 2026. Bayangkan seorang pedagang di pasar dan seorang keluarga yang sedang mencicil rumah. Keesokan harinya keduanya belum merasakan apa-apa. Perubahan BI-Rate harus melewati rantai panjang sebelum sampai ke harga-harga, dan setiap mata rantainya butuh waktu.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Uraian jalur transmisi berasal dari halaman Moneter Bank Indonesia. Tiga jenis efek tunda berasal dari siaran pers Nobel Ekonomi 1976, dan perkiraan lamanya dari halaman kebijakan moneter Bank of England. Suku bunga simpanan dan kredit berasal dari laporan Uang Beredar Bank Indonesia Oktober 2026.',
      ),

      terms(
        {
          term: 'mekanisme transmisi (transmission mechanism)',
          meaning:
            'Rangkaian jalur yang dilalui perubahan suku bunga kebijakan sampai memengaruhi kegiatan ekonomi dan inflasi. Contohnya BI-Rate yang naik, lalu bunga kredit naik, lalu investasi berkurang.',
        },
        {
          term: 'jalur suku bunga (interest rate channel)',
          meaning:
            'Pengaruh BI-Rate lewat suku bunga deposito dan kredit perbankan. Contohnya kenaikan bunga KPR yang membuat orang menunda membeli rumah.',
        },
        {
          term: 'jalur nilai tukar (exchange rate channel)',
          meaning:
            'Pengaruh BI-Rate lewat selisih bunga dengan luar negeri, aliran modal, dan nilai rupiah. Contohnya rupiah yang menguat sehingga barang impor lebih murah.',
        },
        {
          term: 'jalur harga aset (asset price channel)',
          meaning:
            'Pengaruh BI-Rate lewat harga saham dan obligasi, yang mengubah kekayaan rumah tangga dan perusahaan. Contohnya harga obligasi yang turun saat suku bunga naik.',
        },
        {
          term: 'jalur ekspektasi (expectations channel)',
          meaning:
            'Pengaruh BI-Rate lewat perkiraan masyarakat tentang inflasi, yang ikut menentukan upah dan harga. Contohnya pekerja yang meminta upah lebih tinggi karena menduga inflasi naik.',
        },
        {
          term: 'efek tunda (time lag)',
          meaning:
            'Waktu yang dibutuhkan kebijakan sampai berdampak. Menurut Bank Indonesia, setiap jalur transmisi punya efek tunda yang berbeda. Contohnya dampak kenaikan BI-Rate pada inflasi yang baru terasa berbulan-bulan kemudian.',
        },
      ),

      h2('1. Rantai dari BI-Rate ke inflasi'),
      p(
        'Halaman Moneter Bank Indonesia menyebut tujuan utama kebijakan moneter adalah menjaga dan memelihara stabilitas nilai tukar rupiah, yang salah satunya tercermin dari inflasi yang rendah dan stabil. BI-Rate adalah instrumen utamanya, tetapi untuk mencapai sasaran inflasi dibutuhkan waktu, melalui berbagai jalur yang masing-masing punya efek tunda.',
      ),
      image(
        '/images/ekonomi/jalur-transmisi.png',
        'Bagan alir jalur transmisi kebijakan moneter. Dari kotak BI-Rate di kiri keluar empat panah ke empat kotak, yaitu suku bunga deposito dan kredit, nilai tukar rupiah, harga aset seperti saham dan obligasi, dan ekspektasi inflasi. Tiga kotak pertama mengarah ke kotak konsumsi, investasi, ekspor, dan impor. Kotak ekspektasi inflasi mengarah ke kotak upah dan harga yang ditetapkan. Kedua kotak itu mengarah ke kotak inflasi di kanan. Di bawahnya tertulis setiap jalur punya efek tunda yang berbeda.',
        640,
        440,
        'Empat jalur transmisi dan efek tundanya, diringkas dari halaman Moneter Bank Indonesia. Bagan digambar dengan matplotlib.',
      ),

      h2('2. Jalur suku bunga'),
      p(
        'Menurut Bank Indonesia, perubahan BI-Rate memengaruhi suku bunga deposito dan suku bunga kredit perbankan. Kebijakan yang ketat dengan menaikkan suku bunga berdampak pada permintaan agregat sehingga menurunkan tekanan inflasi. Sebaliknya, penurunan BI-Rate menurunkan suku bunga kredit, meningkatkan permintaan kredit dari perusahaan dan rumah tangga, dan menurunkan biaya modal untuk investasi, sehingga konsumsi dan investasi naik. Dalam bahasa Bab 5, jalur ini menggeser kurva AD.',
      ),

      h2('3. Jalur nilai tukar dan harga aset'),
      p(
        'Kenaikan BI-Rate memperlebar selisih suku bunga Indonesia dengan luar negeri. Menurut Bank Indonesia, hal itu mendorong investor asing menanamkan modal di instrumen keuangan Indonesia, dan aliran modal itu mendorong apresiasi rupiah. Rupiah yang menguat membuat barang impor lebih murah dan barang ekspor kurang kompetitif, sehingga tekanan inflasi turun.',
      ),
      p(
        'Kenaikan suku bunga juga menurunkan harga aset seperti saham dan obligasi. Kekayaan individu dan perusahaan berkurang, sehingga kemampuan mereka berkonsumsi dan berinvestasi ikut berkurang, permintaan agregat turun, dan tekanan inflasi mereda.',
      ),

      h2('4. Jalur ekspektasi'),
      p(
        'Perubahan suku bunga juga memengaruhi ekspektasi masyarakat tentang inflasi. Bank Indonesia memberi contoh arah sebaliknya. Penurunan suku bunga mendorong kegiatan ekonomi, lalu inflasi mendorong pekerja mengantisipasi kenaikan harga dengan meminta upah lebih tinggi, dan upah itu akhirnya dibebankan produsen kepada konsumen lewat kenaikan harga. Jalur ini menghubungkan transmisi dengan kurva Phillips dengan ekspektasi di sub-bab 5.5.',
      ),

      h2('5. Efek tunda dan transmisi yang melemah'),
      p(
        'Siaran pers Nobel Ekonomi 1976 menyebut Milton Friedman yang memperkenalkan istilah observation lag, decision lag, dan effect lag. Ada jeda sampai masalah terlihat dalam data, jeda sampai keputusan diambil, dan jeda sampai keputusan itu berdampak. Masalah dasarnya adalah menentukan waktu yang tepat untuk langkah stabilisasi. Friedman menunjukkan bahwa efek tunda yang panjang, dan yang panjangnya berubah-ubah, misalnya dari perubahan jumlah uang beredar, justru bisa membuat perekonomian makin tidak stabil.',
      ),
      p(
        'Seberapa panjang efek tunda itu? Halaman kebijakan moneter Bank of England menyebut kebijakan moneter bisa butuh sekitar 18 sampai 24 bulan untuk berdampak penuh pada perekonomian. Karena itu anggota komite kebijakannya harus memperhitungkan inflasi dan pertumbuhan beberapa tahun ke depan.',
      ),
      p(
        'Bank Indonesia memakai logika yang sama. Menurut halaman Moneter Bank Indonesia, karena ada efek tunda, sasaran kebijakan moneter didasarkan pada perkiraan inflasi ke depan, bukan inflasi hari ini. Halaman yang sama mengingatkan bahwa transmisi tidak selalu lancar. Bila bank melihat risiko perekonomian cukup tinggi, respons bank terhadap penurunan BI-Rate lebih lambat. Bila bank sedang memperbaiki permodalannya, penurunan suku bunga tidak selalu diikuti penyaluran kredit yang lebih besar. Bila prospek ekonomi lesu, penurunan suku bunga kredit tidak selalu diikuti naiknya permintaan kredit. Efektivitas transmisi dipengaruhi kondisi eksternal, sektor keuangan dan perbankan, serta sektor riil.',
      ),

      h2('Coba sendiri'),
      p(
        'Tentukan jalur transmisi yang paling berperan dalam setiap kejadian berikut setelah BI-Rate naik.',
      ),
      table(
        ['Kejadian', 'Jalur'],
        [
          ['Bunga KPR naik sehingga keluarga menunda membeli rumah', 'Suku bunga'],
          [
            'Investor asing membeli obligasi pemerintah Indonesia dan rupiah menguat',
            'Nilai tukar',
          ],
          ['Harga saham turun sehingga pemilik saham mengurangi belanja', 'Harga aset'],
          [
            'Pedagang tidak jadi menaikkan harga karena yakin inflasi akan tetap terkendali',
            'Ekspektasi',
          ],
        ],
        'Jawaban Coba sendiri. Kejadiannya ilustrasi.',
      ),

      h2('Rangkuman'),
      ul(
        'BI-Rate memengaruhi inflasi lewat jalur suku bunga, nilai tukar, harga aset, dan ekspektasi.',
        'Jalur suku bunga bekerja lewat bunga deposito dan kredit yang mengubah konsumsi dan investasi.',
        'Jalur nilai tukar bekerja lewat aliran modal dan nilai rupiah yang mengubah harga impor dan ekspor.',
        'Setiap jalur punya efek tunda, menurut Bank of England sekitar 18 sampai 24 bulan sampai dampaknya penuh, sehingga Bank Indonesia mendasarkan kebijakannya pada perkiraan inflasi ke depan.',
        'Transmisi bisa melemah ketika bank melihat risiko tinggi atau prospek ekonomi lesu.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Laporan Uang Beredar Bank Indonesia Oktober 2026 memperlihatkan mata rantai pertama jalur suku bunga. Suku bunga simpanan berjangka naik pada semua tenor dibanding September 2026.',
      ),
      table(
        ['Tenor simpanan berjangka', 'September 2026', 'Oktober 2026'],
        [
          ['1 bulan', '5,3 persen', '5,4 persen'],
          ['3 bulan', '5,9 persen', '6,0 persen'],
          ['6 bulan', '5,6 persen', '5,7 persen'],
          ['12 bulan', '5,1 persen', '5,2 persen'],
        ],
        'Suku bunga simpanan berjangka, dari laporan Uang Beredar Bank Indonesia Oktober 2026.',
      ),
      p(
        'Di sisi lain, laporan yang sama mencatat rata-rata tertimbang suku bunga kredit Oktober 2026 sebesar 8,9 persen, relatif stabil dibanding bulan sebelumnya. Data sebulan tidak cukup untuk mengukur seberapa cepat setiap suku bunga mengikuti BI-Rate, tetapi cukup untuk melihat bahwa tidak semua suku bunga bergerak bersamaan. Siaran pers November 2026 sendiri menekankan jalur nilai tukar, dengan menyebut kenaikan BI-Rate sebagai langkah memperkuat stabilisasi rupiah dari dampak ketidakpastian global.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kebijakan moneter sering dibayangkan bekerja seketika.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"BI-Rate naik bulan ini, inflasi pasti turun bulan depan"',
            'Keputusan dan sasarannya terasa berhubungan langsung',
            'Setiap jalur punya efek tunda. Bank of England memperkirakan dampak penuhnya baru tercapai sekitar 18 sampai 24 bulan kemudian, dan Bank Indonesia mendasarkan kebijakan pada perkiraan inflasi ke depan',
          ],
          [
            '"Kebijakan moneter hanya bekerja lewat bunga kredit"',
            'Bunga kredit adalah dampak yang paling terasa',
            'Bank Indonesia menjelaskan juga jalur nilai tukar, harga aset, dan ekspektasi',
          ],
          [
            '"Menurunkan BI-Rate pasti menaikkan kredit"',
            'Kredit menjadi lebih murah',
            'Menurut Bank Indonesia, bila prospek ekonomi lesu, penurunan suku bunga kredit tidak selalu diikuti naiknya permintaan kredit',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca dampak kebijakan biasanya terjadi pada waktu dan arah sebab.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menilai berhasil tidaknya kenaikan BI-Rate dari inflasi bulan berikutnya',
            'Data bulan berikutnya adalah yang paling cepat tersedia',
            'Efek tunda membuat dampak baru terlihat jauh kemudian, dan inflasi bulan berikutnya juga dipengaruhi kejutan pangan dan harga yang diatur pemerintah',
          ],
          [
            'Menganggap bunga simpanan yang naik membuktikan transmisi sudah selesai',
            'Bunga simpanan bergerak searah BI-Rate',
            'Itu baru mata rantai pertama. Pengaruhnya pada konsumsi, investasi, dan harga datang belakangan',
          ],
          [
            'Lupa bahwa jalur nilai tukar bergantung pada suku bunga luar negeri',
            'Kebijakan Bank Indonesia terasa urusan dalam negeri',
            'Selisih bunga dengan luar negeri yang menentukan aliran modal, sehingga kenaikan suku bunga di Amerika Serikat bisa menyempitkan selisih itu, seperti dibahas di sub-bab 7.4',
          ],
        ],
      ),

      references(
        {
          label: '28.4 Monetary Policy and Economic Outcomes',
          href: 'https://openstax.org/books/principles-economics-3e/pages/28-4-monetary-policy-and-economic-outcomes',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang dampak kebijakan moneter',
        },
        {
          label: 'Moneter',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/default.aspx',
          source: 'Bank Indonesia',
          note: 'Jalur transmisi, efek tunda, dan kondisi yang melemahkan transmisi',
        },
        {
          label: 'Uang Beredar (M2)',
          href: 'https://www.bi.go.id/id/publikasi/laporan/Documents/M2-Oktober-2026.pdf',
          source: 'Bank Indonesia, laporan Uang Beredar dan Faktor yang Memengaruhi',
          note: 'Suku bunga simpanan berjangka dan kredit Oktober 2026',
        },
        {
          label: 'The Prize in Economics 1976, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1976/press-release/',
          source: 'The Nobel Prize',
          note: 'Observation lag, decision lag, dan effect lag',
        },
        {
          label: 'Monetary policy',
          href: 'https://www.bankofengland.co.uk/monetary-policy',
          source: 'Bank of England',
          note: 'Perkiraan 18 sampai 24 bulan sampai kebijakan moneter berdampak penuh',
        },
      ),
    ],
  ),

  written(
    'federal-reserve',
    'Federal Reserve',
    9,
    'Susunan Federal Reserve dan FOMC, mandat ganda lapangan kerja maksimum dan harga yang stabil, sasaran inflasi 2 persen yang diukur dengan indeks harga PCE, perjalanan kisaran target suku bunga dana federal dari 2019 sampai 2026, dan pengaruh keputusan Federal Reserve terhadap Indonesia.',
    [
      p(
        'Pada 16 September 2026, sebuah komite bank sentral Amerika Serikat menaikkan suku bunga di negaranya. Dua bulan kemudian, siaran pers Bank Indonesia menyebut prakiraan kenaikan suku bunga kebijakan Amerika Serikat sebagai salah satu sumber tekanan bagi rupiah. Kenapa keputusan bank sentral negara lain ikut dibicarakan di Jakarta?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Susunan, tujuan, dan riwayat suku bunga Federal Reserve berasal dari halaman resmi Federal Reserve, termasuk pernyataan FOMC tanggal 16 September dan 28 Oktober 2026. Pengaruhnya ke Indonesia berasal dari siaran pers Bank Indonesia 18 November 2026.',
      ),

      terms(
        {
          term: 'Federal Reserve (the Fed)',
          meaning:
            'Bank sentral Amerika Serikat, yang terdiri atas Board of Governors dan dua belas Federal Reserve Bank, yaitu Federal Reserve Bank of New York dan sebelas Reserve Bank lainnya. Contohnya Federal Reserve Bank of Dallas.',
        },
        {
          term: 'Federal Open Market Committee (FOMC)',
          meaning:
            'Komite Federal Reserve yang menetapkan kebijakan moneter. Contohnya keputusan FOMC 16 September 2026 yang menaikkan suku bunga.',
        },
        {
          term: 'suku bunga dana federal (federal funds rate)',
          meaning:
            'Suku bunga pinjaman antarbank semalam di Amerika Serikat yang menjadi sasaran kebijakan Federal Reserve. Contohnya kisaran target 3,75 sampai 4,00 persen setelah September 2026.',
        },
        {
          term: 'kisaran target (target range)',
          meaning:
            'Rentang sasaran suku bunga dana federal yang diumumkan FOMC, bukan satu angka. Contohnya 3,75 sampai 4,00 persen.',
        },
        {
          term: 'mandat ganda (dual mandate)',
          meaning:
            'Menurut Federal Reserve, dua tujuan yang ditugaskan Kongres, yaitu lapangan kerja maksimum dan harga yang stabil. Contohnya pernyataan FOMC yang menyebut keputusannya mendukung mandat ganda.',
        },
        {
          term: 'indeks harga PCE (personal consumption expenditures price index)',
          meaning:
            'Ukuran harga belanja konsumsi perorangan di Amerika Serikat yang dipakai FOMC untuk sasaran inflasinya. Contohnya sasaran inflasi 2 persen per tahun menurut indeks ini.',
        },
      ),

      h2('1. Susunan'),
      p(
        'Menurut halaman FOMC Federal Reserve, FOMC beranggotakan dua belas orang, yaitu tujuh anggota Board of Governors, presiden Federal Reserve Bank of New York, dan empat dari sebelas presiden Reserve Bank lainnya yang menjabat setahun secara bergiliran. Presiden Reserve Bank yang tidak memberi suara tetap hadir dan ikut berdiskusi. FOMC mengadakan delapan rapat terjadwal setiap tahun.',
      ),
      p(
        'Susunan ini mirip RDG Bank Indonesia dalam satu hal, yaitu keputusan diambil bersama oleh pimpinan bank sentral dalam rapat berkala. Bedanya, keputusan FOMC diambil dengan pemungutan suara, dan pernyataannya mencatat jumlah suara serta nama anggota yang tidak setuju. RDG menurut Pasal 43 Undang-Undang Bank Indonesia mengambil keputusan secara musyawarah untuk mufakat.',
      ),

      h2('2. Mandat ganda'),
      p(
        'Menurut halaman Federal Reserve, Kongres menugaskan Federal Reserve menjalankan kebijakan moneter untuk mendukung tujuan lapangan kerja maksimum dan harga yang stabil, yang sering disebut mandat ganda. Lapangan kerja maksimum diartikan sebagai tingkat lapangan kerja tertinggi, atau pengangguran terendah, yang bisa dipertahankan perekonomian dalam keadaan harga yang stabil.',
      ),
      p(
        'FOMC menilai inflasi 2 persen dalam jangka panjang, diukur dengan perubahan tahunan indeks harga PCE, paling sesuai dengan mandat harga yang stabil. Bandingkan dengan Bank Indonesia, yang tujuannya stabilitas nilai rupiah, dan sejak Undang-Undang Nomor 4 Tahun 2026 juga diminta menciptakan lingkungan yang kondusif bagi lapangan kerja.',
      ),

      h2('3. Kisaran target 2019 sampai 2026'),
      image(
        '/images/ekonomi/fed-funds-2019-2026.png',
        'Diagram pita bertangga kisaran target suku bunga dana federal dari 2019 sampai 2026. Pita turun dari 2,25 sampai 2,50 persen pada awal 2019 ke 0 sampai 0,25 persen pada Maret 2020, bertahan sampai Maret 2022, lalu naik cepat sampai 5,25 sampai 5,50 persen pada Juli 2023. Pita turun mulai September 2024 sampai 3,50 sampai 3,75 persen pada Desember 2025, lalu naik ke 3,75 sampai 4,00 persen pada September 2026.',
        640,
        440,
        'Kisaran target turun tajam saat pandemi, naik cepat pada 2022 dan 2023, lalu turun dan naik lagi. Diagram digambar dengan matplotlib dari halaman open market operations Federal Reserve.',
      ),
      table(
        ['Periode', 'Perubahan', 'Kisaran target sesudahnya'],
        [
          ['Maret 2020', 'Turun 50 lalu 100 basis poin', '0 sampai 0,25 persen'],
          [
            'Maret sampai Desember 2022',
            'Naik tujuh kali, total 425 basis poin',
            '4,25 sampai 4,50 persen',
          ],
          [
            'Februari sampai Juli 2023',
            'Naik empat kali, total 100 basis poin',
            '5,25 sampai 5,50 persen',
          ],
          [
            'September sampai Desember 2024',
            'Turun tiga kali, total 100 basis poin',
            '4,25 sampai 4,50 persen',
          ],
          [
            'September sampai Desember 2025',
            'Turun tiga kali, total 75 basis poin',
            '3,50 sampai 3,75 persen',
          ],
          ['September 2026', 'Naik 25 basis poin', '3,75 sampai 4,00 persen'],
        ],
        'Perubahan kisaran target suku bunga dana federal, dari halaman open market operations Federal Reserve.',
      ),

      h2('4. Kenapa keputusan Fed sampai ke Indonesia'),
      p(
        'Sub-bab 7.3 menjelaskan jalur nilai tukar. Investor membandingkan imbal hasil di Indonesia dengan di luar negeri, terutama Amerika Serikat. Ketika suku bunga di Amerika Serikat naik atau diperkirakan naik, selisihnya dengan Indonesia menyempit, dan modal bisa keluar dari Indonesia sehingga rupiah tertekan.',
      ),
      p(
        'Siaran pers Bank Indonesia November 2026 menyebut kebijakan moneter global yang ketat diperkirakan berlanjut, termasuk prakiraan kenaikan suku bunga kebijakan Amerika Serikat, Fed Funds Rate, dan imbal hasil US Treasury yang tetap tinggi. Dalam keadaan itu Bank Indonesia menaikkan BI-Rate untuk memperkuat stabilisasi rupiah.',
      ),

      h2('Coba sendiri'),
      p(
        'Kisaran target pada Desember 2022 sebesar 4,25 sampai 4,50 persen setelah tujuh kenaikan sejak Maret 2022, yaitu 25, 50, 75, 75, 75, 75, dan 50 basis poin. Dari kisaran berapa kenaikan itu dimulai?',
      ),
      code(
        'text',
        `
        total kenaikan = 25 + 50 + 75 + 75 + 75 + 75 + 50 = 425 basis poin = 4,25 poin
        batas bawah awal = 4,25 - 4,25 = 0,00 persen
        batas atas awal  = 4,50 - 4,25 = 0,25 persen
        `,
        { caption: 'Jawaban Coba sendiri, dari halaman open market operations Federal Reserve.' },
      ),
      p(
        'Kenaikan dimulai dari kisaran 0 sampai 0,25 persen, kisaran terendah yang ditetapkan pada Maret 2020.',
      ),

      h2('Rangkuman'),
      ul(
        'Federal Reserve terdiri atas Board of Governors dan dua belas Reserve Bank, dan kebijakan moneternya ditetapkan FOMC.',
        'FOMC beranggota dua belas orang dan mengadakan delapan rapat terjadwal setahun.',
        'Mandat gandanya lapangan kerja maksimum dan harga yang stabil, dengan sasaran inflasi 2 persen menurut indeks harga PCE.',
        'Federal Reserve menetapkan kisaran target suku bunga dana federal, bukan satu angka.',
        'Keputusan Federal Reserve memengaruhi Indonesia lewat selisih suku bunga, aliran modal, dan nilai rupiah.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Pernyataan FOMC tanggal 16 September 2026 mencatat keputusan menaikkan kisaran target 0,25 persen poin menjadi 3,75 sampai 4,00 persen untuk mendukung mandat ganda, dengan suara 12 banding 0. Pernyataan itu menyebut inflasi masih tinggi dan bahwa kebijakan itu akan mendukung kembalinya inflasi ke sasaran 2 persen secara lebih tepat waktu.',
      ),
      p(
        'Pada rapat 28 Oktober 2026, FOMC mempertahankan kisaran 3,75 sampai 4,00 persen dengan suara 10 banding 2. Dua anggota yang tidak setuju lebih memilih menaikkan kisaran 0,25 persen poin lagi. Tiga minggu kemudian Bank Indonesia menaikkan BI-Rate, dan siaran persnya menyebut prakiraan kenaikan suku bunga Amerika Serikat sebagai bagian dari ketidakpastian global yang menekan rupiah.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Federal Reserve sering dibayangkan seperti Bank Indonesia versi Amerika.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Fed menetapkan satu angka suku bunga"',
            'Bank Indonesia mengumumkan satu angka BI-Rate',
            'FOMC menetapkan kisaran target, misalnya 3,75 sampai 4,00 persen',
          ],
          [
            '"Fed hanya bertugas menjaga inflasi"',
            'Sasaran inflasi 2 persen paling sering diberitakan',
            'Mandatnya ganda, yaitu lapangan kerja maksimum dan harga yang stabil',
          ],
          [
            '"Keputusan Fed tidak ada urusannya dengan Indonesia"',
            'Fed hanya mengatur ekonomi Amerika Serikat',
            'Lewat selisih suku bunga dan aliran modal, keputusan Fed memengaruhi rupiah. Bank Indonesia menyebut prakiraan kenaikan Fed Funds Rate dalam siaran pers November 2026',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca data Federal Reserve biasanya terjadi pada tanggal dan satuannya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyamakan tanggal rapat dengan tanggal berlaku',
            'Keduanya muncul berdekatan',
            'Rapat FOMC 16 September 2026, sedangkan tabel open market operations mencatat perubahan pada 17 September 2026',
          ],
          [
            'Membaca kata percentage point dalam pernyataan FOMC sebagai persen dari suku bunga',
            'Kata percentage terasa seperti persentase',
            'Pernyataan September 2026 menyebut kenaikan seperempat percentage point, artinya 0,25 persen poin atau 25 basis poin, sehingga kisaran 3,50 sampai 3,75 naik menjadi 3,75 sampai 4,00 persen',
          ],
          [
            'Membandingkan inflasi Amerika Serikat dengan sasaran memakai IHK',
            'IHK adalah ukuran inflasi yang paling dikenal',
            'FOMC memakai indeks harga PCE untuk sasaran 2 persennya',
          ],
        ],
      ),

      references(
        {
          label: '28.1 The Federal Reserve Banking System and Central Banks',
          href: 'https://openstax.org/books/principles-economics-3e/pages/28-1-the-federal-reserve-banking-system-and-central-banks',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang Federal Reserve',
        },
        {
          label: 'Federal Open Market Committee',
          href: 'https://www.federalreserve.gov/monetarypolicy/fomc.htm',
          source: 'Board of Governors of the Federal Reserve System',
          note: 'Susunan FOMC dan jumlah rapat',
        },
        {
          label:
            'What economic goals does the Federal Reserve seek to achieve through its monetary policy?',
          href: 'https://www.federalreserve.gov/faqs/what-economic-goals-does-federal-reserve-seek-to-achieve-through-monetary-policy.htm',
          source: 'Board of Governors of the Federal Reserve System',
          note: 'Mandat ganda dan sasaran inflasi 2 persen',
        },
        {
          label: 'Open Market Operations',
          href: 'https://www.federalreserve.gov/monetarypolicy/openmarket.htm',
          source: 'Board of Governors of the Federal Reserve System',
          note: 'Riwayat kisaran target suku bunga dana federal',
        },
        {
          label: 'Federal Reserve issues FOMC statement',
          href: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm',
          source: 'Board of Governors of the Federal Reserve System',
          note: 'Pernyataan FOMC 16 September 2026',
        },
        {
          label: 'Federal Reserve issues FOMC statement',
          href: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm',
          source: 'Board of Governors of the Federal Reserve System',
          note: 'Pernyataan FOMC 28 Oktober 2026',
        },
        {
          label:
            'BI-Rate Naik 25 bps menjadi 6,00%: Memperkuat Stabilitas, Mendorong Pertumbuhan Ekonomi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825426.aspx',
          source: 'Bank Indonesia',
          note: 'Prakiraan kenaikan Fed Funds Rate sebagai faktor global',
        },
      ),
    ],
  ),

  written(
    'kerangka-target-inflasi',
    'Kerangka Target Inflasi',
    9,
    'Kerangka target inflasi Bank Indonesia sejak 2005, siapa yang menetapkan sasaran inflasi, alasan sasaran diumumkan kepada publik, seberapa sering inflasi Indonesia berada di dalam rentang sasaran dari 2016 sampai 2025, dan perbandingan dengan sasaran inflasi Federal Reserve dan Bank of England.',
    [
      p(
        'Setiap tahun Bank Indonesia mengumumkan angka yang sama berulang-ulang, yaitu sasaran inflasi 2,5 persen dengan rentang 1 persen ke atas dan ke bawah. Kenapa bank sentral repot-repot mengumumkan sasarannya sendiri, sehingga setiap orang bisa menilai apakah ia gagal?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Kerangka target inflasi berasal dari halaman Moneter dan halaman Inflasi Bank Indonesia. Sasaran dan inflasi setiap tahun berasal dari tabel target inflasi Bank Indonesia, yang sudah dibahas di sub-bab 4.1. Pembanding berasal dari halaman resmi Federal Reserve dan Bank of England.',
      ),

      terms(
        {
          term: 'kerangka target inflasi (inflation targeting framework, ITF)',
          meaning:
            'Kerangka kebijakan moneter yang menjadikan inflasi sebagai sasaran yang diutamakan dan mengumumkan sasaran itu kepada publik. Contohnya kerangka yang diterapkan Bank Indonesia sejak 1 Juli 2005.',
        },
        {
          term: 'sasaran yang diutamakan (overriding objective)',
          meaning:
            'Menurut Bank Indonesia, kedudukan inflasi dalam kerangka target inflasi. Contohnya inflasi yang didahulukan bila ada pilihan antartujuan.',
        },
        {
          term: 'titik tengah sasaran (target midpoint)',
          meaning:
            'Angka di tengah rentang sasaran. Contohnya 2,5 persen dalam sasaran 2,5 persen dengan rentang 1 persen ke atas dan ke bawah.',
        },
        {
          term: 'kredibilitas (credibility)',
          meaning:
            'Sejauh mana masyarakat percaya bank sentral akan menepati sasarannya. Contohnya pedagang yang tidak menaikkan harga berlebihan karena yakin inflasi akan dijaga di sekitar sasaran.',
        },
        {
          term: 'kebijakan yang melihat ke depan (forward-looking policy)',
          meaning:
            'Kebijakan yang diputuskan berdasarkan perkiraan keadaan di masa depan, bukan hanya keadaan sekarang. Contohnya kenaikan BI-Rate pre-emptive untuk menjaga inflasi 2026 dan 2027.',
        },
      ),

      h2('1. Kerangka sejak 2005'),
      p(
        'Menurut halaman Moneter Bank Indonesia, Bank Indonesia menerapkan kerangka kebijakan moneter yang disebut Inflation Targeting Framework sejak 1 Juli 2005. Dalam kerangka itu, inflasi menjadi sasaran yang diutamakan. Sasaran inflasi ditetapkan untuk beberapa tahun ke depan dan diumumkan kepada publik. Karena kebijakan moneter punya efek tunda, keputusan didasarkan pada perkiraan inflasi ke depan, bukan inflasi hari ini, seperti dibahas di sub-bab 7.3.',
      ),
      p(
        'Halaman yang sama menjelaskan bahwa pengalaman krisis keuangan global 2008 dan 2009 menunjukkan penerapan ITF yang ketat, yang hanya fokus menjaga inflasi sesuai sasaran, tidak cukup untuk menjaga stabilitas perekonomian secara keseluruhan. Bank Indonesia lalu memperkuat kerangka itu menjadi Flexible ITF, yang memperkuat peran bank sentral dalam menjaga stabilitas sistem keuangan secara terintegrasi dengan mandat stabilitas harga. Strategi penargetan inflasi tetap menjadi strategi dasarnya.',
      ),

      h2('2. Siapa yang menetapkan sasaran'),
      p(
        'Pasal 10 ayat (1) Undang-Undang Bank Indonesia, sebagaimana diubah Undang-Undang Nomor 4 Tahun 2023, menyatakan kebijakan moneter mengacu pada sasaran inflasi yang ditetapkan pemerintah berkoordinasi dengan Bank Indonesia. Halaman Inflasi Bank Indonesia menjelaskan prosesnya. Usulan sasaran dibahas dalam rapat koordinasi kementerian dan lembaga, lalu ditetapkan pemerintah untuk kurun waktu tertentu lewat Peraturan Menteri Keuangan. Contohnya PMK Nomor 101/PMK.010/2021 yang menetapkan sasaran 2022, 2023, dan 2024.',
      ),
      p(
        'Untuk 2026 dan 2027, siaran pers Bank Indonesia November 2026 menyebut sasaran 2,5 persen dengan rentang 1 persen ke atas dan ke bawah. Pembagian ini sama dengan Bank of England, yang menurut halamannya menjaga inflasi 2 persen dalam jangka menengah, sasaran yang ditetapkan pemerintah Inggris.',
      ),

      h2('3. Kenapa diumumkan'),
      p(
        'Menurut halaman Moneter Bank Indonesia, dengan menetapkan sasaran inflasi yang eksplisit dan diumumkan secara transparan, Bank Indonesia memberi sinyal kepada masyarakat dan pelaku pasar tentang komitmennya menjaga stabilitas harga dan memperkuat kepercayaan publik.',
      ),
      p(
        'Penjelasan Nobel 2006 tentang karya Edmund Phelps memberi alasan ekonominya. Inflasi tinggi hari ini berarti ekspektasi inflasi yang lebih tinggi di masa depan, sehingga pilihan kebijakan berikutnya makin sulit. Karena itu kebijakan menjaga inflasi rendah bisa dipandang sebagai investasi pada ekspektasi inflasi yang rendah. Sasaran yang diumumkan dan ditepati adalah cara membangun investasi itu, dan menurut penjelasan Nobel 2004, rancangan kelembagaan seperti ini yang membuat kebijakan kredibel.',
      ),

      h2('4. Seberapa sering tercapai'),
      image(
        '/images/ekonomi/selisih-sasaran-inflasi.png',
        'Diagram batang inflasi dikurangi titik tengah sasaran Bank Indonesia dari 2016 sampai 2025, dengan pita hijau muda dari minus 1 sampai 1 poin sebagai rentang sasaran. Tujuh batang biru berada di dalam pita, yaitu 2016 minus 0,98, 2017 minus 0,39, 2018 minus 0,37, 2019 minus 0,78, 2023 minus 0,39, 2024 minus 0,93, dan 2025 0,42. Tiga batang oranye keluar dari pita, yaitu 2020 minus 1,32, 2021 minus 1,13, dan 2022 2,51.',
        640,
        440,
        'Inflasi berada di dalam rentang sasaran pada tujuh dari sepuluh tahun, dan delapan tahun di bawah titik tengahnya. Diagram digambar dengan matplotlib dari tabel target inflasi Bank Indonesia.',
      ),
      code(
        'text',
        `
        tahun di dalam rentang             = 7 dari 10
        tahun di bawah titik tengah        = 8 dari 10
        rata-rata selisih 2016 sampai 2025 = -3,36 ÷ 10 ≈ -0,34 poin
        `,
        {
          caption:
            'Ringkasan selisih inflasi dari titik tengah sasaran, dihitung dari tabel target inflasi Bank Indonesia.',
        },
      ),
      p(
        'Dari 2016 sampai 2025, inflasi berada di dalam rentang sasaran pada tujuh tahun dan di luar pada tiga tahun. Yang menarik, inflasi lebih sering berada di bawah titik tengah daripada di atasnya, dengan rata-rata selisih sekitar minus 0,34 poin. Satu-satunya tahun di atas rentang sasaran adalah 2022, tahun ketika harga BBM dinaikkan pada September, kejutan penawaran yang dibahas di sub-bab 5.2.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung selisih inflasi dari titik tengah sasaran untuk 2020 dan 2022, lalu tentukan apakah inflasinya berada di dalam rentang sasaran.',
      ),
      code(
        'text',
        `
        2020 : 1,68 - 3,0 = -1,32 poin, di bawah rentang 2 sampai 4 persen
        2022 : 5,51 - 3,0 = 2,51 poin, di atas rentang 2 sampai 4 persen
        `,
        { caption: 'Jawaban Coba sendiri, dari tabel target inflasi Bank Indonesia.' },
      ),

      h2('Rangkuman'),
      ul(
        'Bank Indonesia menerapkan kerangka target inflasi sejak 1 Juli 2005, dengan inflasi sebagai sasaran yang diutamakan.',
        'Sasaran inflasi ditetapkan pemerintah berkoordinasi dengan Bank Indonesia lewat Peraturan Menteri Keuangan.',
        'Sasaran diumumkan untuk menunjukkan komitmen dan membangun ekspektasi inflasi yang rendah.',
        'Dari 2016 sampai 2025 inflasi berada di dalam rentang sasaran pada tujuh tahun dan lebih sering di bawah titik tengahnya.',
        'Federal Reserve dan Bank of England sama-sama memakai sasaran inflasi 2 persen.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Inflasi Oktober 2026 sebesar 3,23 persen, yang dibahas di Bab 4, masih di dalam rentang sasaran 1,5 sampai 3,5 persen. Meski begitu, pada November 2026 Bank Indonesia menaikkan BI-Rate dan menyebutnya langkah pre-emptive untuk menjaga inflasi 2026 dan 2027 tetap dalam sasaran. Keputusan ini contoh kebijakan yang melihat ke depan. Yang dijaga bukan inflasi bulan lalu, melainkan inflasi pada saat dampak kebijakan itu benar-benar tiba.',
      ),
      table(
        ['Bank sentral', 'Sasaran inflasi', 'Ukuran inflasi'],
        [
          [
            'Bank Indonesia',
            '2,5 persen dengan rentang 1 persen ke atas dan ke bawah, 2026 dan 2027',
            'IHK',
          ],
          ['Federal Reserve', '2 persen dalam jangka panjang', 'Indeks harga PCE'],
          [
            'Bank of England',
            '2 persen dalam jangka menengah, ditetapkan pemerintah',
            'Halaman yang dikutip tidak menyebut ukurannya',
          ],
        ],
        'Sasaran inflasi tiga bank sentral, dari siaran pers Bank Indonesia November 2026, halaman Federal Reserve, dan halaman Bank of England.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Sasaran inflasi sering dibaca sebagai janji yang kaku.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Sasaran inflasi ditetapkan sendiri oleh Bank Indonesia"',
            'Bank Indonesia yang mengumumkan dan mengejarnya',
            'Menurut Pasal 10 Undang-Undang Bank Indonesia, sasaran ditetapkan pemerintah berkoordinasi dengan Bank Indonesia, lewat Peraturan Menteri Keuangan',
          ],
          [
            '"Inflasi di bawah sasaran berarti Bank Indonesia sukses besar"',
            'Inflasi rendah terdengar selalu baik',
            'Sasaran berupa rentang di sekitar titik tengah. Inflasi 2020 dan 2021 berada di bawah rentangnya, sama-sama meleset seperti inflasi 2022 yang berada di atas',
          ],
          [
            '"Selama inflasi di dalam sasaran, BI-Rate tidak perlu naik"',
            'Sasarannya sudah tercapai',
            'Kebijakan melihat ke depan. Pada November 2026 inflasi masih di dalam sasaran, tetapi BI-Rate dinaikkan secara pre-emptive',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menilai pencapaian sasaran biasanya terjadi pada pembanding dan ukurannya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan inflasi bulanan dengan sasaran tahunan',
            'Inflasi bulanan diumumkan lebih sering',
            'Sasaran Bank Indonesia memakai inflasi year-on-year, seperti kolom tabel target inflasinya',
          ],
          [
            'Menghitung selisih dari batas atas rentang, bukan dari titik tengah',
            'Batas atas terasa sebagai garis gagal',
            'Selisih dari titik tengah menunjukkan arah melesetnya. Inflasi 2025 sebesar 2,92 persen berada 0,42 poin di atas titik tengah 2,5 persen, walaupun masih di dalam rentang',
          ],
          [
            'Membandingkan sasaran 2 persen Federal Reserve dengan inflasi IHK Amerika Serikat',
            'Keduanya sama-sama disebut inflasi',
            'Federal Reserve memakai indeks harga PCE untuk sasarannya',
          ],
        ],
      ),

      references(
        {
          label: '28.5 Pitfalls for Monetary Policy',
          href: 'https://openstax.org/books/principles-economics-3e/pages/28-5-pitfalls-for-monetary-policy',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang keterbatasan kebijakan moneter',
        },
        {
          label: 'Moneter',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/default.aspx',
          source: 'Bank Indonesia',
          note: 'Inflation Targeting Framework sejak 1 Juli 2005 dan Flexible ITF',
        },
        {
          label: 'Inflasi',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/inflasi/default.aspx',
          source: 'Bank Indonesia',
          note: 'Proses penetapan sasaran inflasi lewat Peraturan Menteri Keuangan',
        },
        {
          label: 'Target Inflasi',
          href: 'https://www.bi.go.id/id/statistik/indikator/target-inflasi.aspx',
          source: 'Bank Indonesia',
          note: 'Sasaran dan inflasi aktual setiap tahun',
        },
        {
          label: 'The Prize in Economic Sciences 2006, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2006/popular-information/',
          source: 'The Nobel Prize',
          note: 'Kebijakan inflasi rendah sebagai investasi pada ekspektasi inflasi yang rendah',
        },
        {
          label: 'Monetary policy',
          href: 'https://www.bankofengland.co.uk/monetary-policy',
          source: 'Bank of England',
          note: 'Sasaran inflasi 2 persen yang ditetapkan pemerintah',
        },
        {
          label:
            'What economic goals does the Federal Reserve seek to achieve through its monetary policy?',
          href: 'https://www.federalreserve.gov/faqs/what-economic-goals-does-federal-reserve-seek-to-achieve-through-monetary-policy.htm',
          source: 'Board of Governors of the Federal Reserve System',
          note: 'Sasaran inflasi 2 persen menurut indeks harga PCE',
        },
      ),
    ],
  ),
];
