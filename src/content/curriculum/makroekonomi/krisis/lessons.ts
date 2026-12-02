import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Makroekonomi — Chapter 10, three lessons.
 *
 * The 1997 and 1998 crisis, the 2008 global financial crisis, and the 2020 pandemic, each read with the tools of the
 * nine chapters before it. Official material: World Bank API v2 series for real GDP growth, consumer price inflation,
 * and the national poverty headcount; Bank Indonesia's Seri Kebanksentralan No. 24 on the exchange rate and the 1997
 * float; the deposit insurer's own profile page on the 1998 bank liquidations and the blanket guarantee; the 2022 Nobel
 * press release and popular science background on banks and financial crises; the FOMC statement of 16 December 2008;
 * the Financial System Crisis Law (UU 9/2016) with the three laws that amended it; the revocation of the 2008 safety
 * net Perppu (UU 11/2015) and its JDIH records; Perppu 1/2020 as enacted by UU 2/2020; and Bank Indonesia's 2020
 * annual financial statements on the policy rate, liquidity injection, and primary market SBN purchases.
 *
 * OpenStax has no chapter on these crises (planning.md, K5), so the further reading points to its sections on banks,
 * monetary policy, and the national saving identity by title only (K18).
 * plans/jalur-ekonomi/hitung/makro10.py recomputes every result and checks every official figure against the dated
 * copies in sumber/.
 */
export const lessons: LessonDraft[] = [
  written(
    'krisis-1997-1998',
    'Krisis 1997 dan 1998',
    12,
    'Krisis terdalam dalam sejarah ekonomi Indonesia modern dibaca dengan alat dari bab-bab sebelumnya, yaitu definisi krisis sistem keuangan, jalannya krisis dari serangan terhadap baht sampai rupiah mengambang, kenapa krisis mata uang berubah menjadi krisis perbankan, dampaknya pada PDB, harga, kurs, dan kemiskinan, perbandingan dengan negara tetangga, serta lembaga dan undang-undang yang lahir sesudahnya.',
    [
      p(
        'Menurut data Bank Dunia, PDB riil Indonesia tumbuh 7,82 persen pada 1996. Dua tahun kemudian, pada 1998, PDB riil menyusut 13,13 persen, angka terburuk dalam seluruh seri 1990 sampai 2025. Penyusutan sebesar itu berarti lebih dari satu dari setiap delapan rupiah barang dan jasa yang dihasilkan pada 1997 hilang dalam setahun. Bagaimana perekonomian yang tumbuh cepat bisa jatuh sedalam itu, dan apa yang berubah sesudahnya?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Pertumbuhan PDB riil, inflasi tahunan, dan persentase penduduk miskin berasal dari API Bank Dunia yang diperbarui 11 November 2026. Jalannya krisis berasal dari Seri Kebanksentralan No. 24 Bank Indonesia Institute, likuidasi 16 bank dan penjaminan menyeluruh dari halaman profil Lembaga Penjamin Simpanan, dan definisi krisis sistem keuangan dari Undang-Undang Nomor 9 Tahun 2016. Kurs rata-rata tahunan sama dengan sub-bab 9.3.',
      ),

      terms(
        {
          term: 'krisis sistem keuangan (financial system crisis)',
          meaning:
            'Menurut Pasal 1 Undang-Undang Nomor 9 Tahun 2016, kondisi sistem keuangan yang gagal menjalankan fungsi dan perannya secara efektif dan efisien, yang ditunjukkan dengan memburuknya berbagai indikator ekonomi dan keuangan. Contohnya keadaan perbankan Indonesia pada 1998.',
        },
        {
          term: 'krisis mata uang (currency crisis)',
          meaning:
            'Pelemahan nilai mata uang yang tajam dan cepat, sering disertai menipisnya cadangan devisa. Contohnya rupiah yang rata-ratanya Rp2.909 per dolar AS pada 1997 dan Rp10.014 pada 1998.',
        },
        {
          term: 'penularan (contagion)',
          meaning:
            'Menjalarnya tekanan dari satu negara ke negara lain. Contohnya serangan spekulasi terhadap baht Thailand yang menurut Seri Kebanksentralan No. 24 menjalar ke rupiah pada 1997.',
        },
        {
          term: 'bank sistemik (systemic bank)',
          meaning:
            'Menurut Pasal 1 Undang-Undang Nomor 9 Tahun 2016, bank yang karena ukuran, jaringan, atau keterkaitannya dengan sektor keuangan lain dapat mengakibatkan gagalnya bank lain atau sektor jasa keuangan bila bank itu terganggu atau gagal. Contohnya bank besar yang menjadi tempat penyimpanan dana banyak bank lain.',
        },
        {
          term: 'penjaminan menyeluruh (blanket guarantee)',
          meaning:
            'Jaminan pemerintah atas seluruh kewajiban pembayaran bank, termasuk simpanan masyarakat. Contohnya jaminan menurut Keputusan Presiden Nomor 26 Tahun 1998.',
        },
        {
          term: 'moral hazard',
          meaning:
            'Keadaan ketika pihak yang terlindung dari kerugian menjadi kurang berhati-hati. Contohnya pengelola bank dan nasabah yang menurut LPS menjadi kurang berhati-hati karena penjaminan menyeluruh 1998.',
        },
      ),

      h2('1. Apa yang disebut krisis'),
      p(
        'Perekonomian yang melambat belum tentu krisis. Undang-Undang Nomor 9 Tahun 2016 tentang Pencegahan dan Penanganan Krisis Sistem Keuangan mendefinisikan krisis sistem keuangan sebagai kondisi sistem keuangan yang gagal menjalankan fungsi dan perannya secara efektif dan efisien, yang ditunjukkan dengan memburuknya berbagai indikator ekonomi dan keuangan. Fungsi itu, menurut pasal yang sama, adalah mengumpulkan dana masyarakat dan menyalurkannya untuk mendukung kegiatan ekonomi.',
      ),
      p(
        'Dengan kata lain, krisis terjadi ketika saluran yang menghubungkan penabung dan peminjam tersumbat. Bab 6 menjelaskan bahwa bank menghimpun simpanan lalu menyalurkannya sebagai kredit. Bila saluran itu macet, perusahaan yang sehat pun kesulitan mendapat pinjaman, dan perlambatan biasa bisa berubah menjadi kemerosotan yang dalam. Krisis 1997 dan 1998 adalah contoh ketika krisis mata uang dan krisis perbankan terjadi bersamaan dan saling memperparah.',
      ),
      image(
        '/images/ekonomi/pertumbuhan-indonesia-1990-2025.png',
        'Diagram batang pertumbuhan PDB riil Indonesia setiap tahun dari 1990 sampai 2025. Hampir semua batang biru berada di antara 4 dan 8 persen. Tiga batang oranye menandai tahun krisis, yaitu 1998 minus 13,13 persen yang menjulur jauh ke bawah, 2009 tetap positif 4,63 persen, dan 2020 minus 2,07 persen.',
        640,
        440,
        'Tiga tahun krisis dalam seri yang sama, dengan kedalaman yang sangat berbeda. Angka dari API Bank Dunia. Diagram digambar dengan matplotlib.',
      ),

      h2('2. Jalannya krisis'),
      p(
        'Seri Kebanksentralan No. 24 menceritakan awal krisis. Pada sekitar Juli dan Agustus 1997, serangan spekulasi terhadap rupiah dipicu dampak menjalar serangan spekulasi terhadap baht Thailand. Rupiah melemah, dan investor luar negeri menarik dananya secara besar-besaran pada waktu yang bersamaan. Kepanikan terjadi di pasar valuta asing karena perusahaan dan bank di dalam negeri memborong valuta asing untuk membayar atau melindungi kewajiban luar negerinya, sementara sebagian pelaku pasar berspekulasi.',
      ),
      p(
        'Seperti dibahas di sub-bab 9.4, pemerintah dan Bank Indonesia awalnya berusaha menahan rupiah dengan intervensi dan memperlebar pita intervensi. Cadangan devisa terus menurun, dan pada 14 Agustus 1997 rupiah dilepas mengambang. Pelemahan tidak berhenti di situ. Kurs rata-rata tahunan menurut Bank Dunia naik dari Rp2.909 per dolar AS pada 1997 menjadi Rp10.014 pada 1998.',
      ),
      p(
        'Buku yang sama menyebut satu sebab kenapa krisis sulit ditangani. Di bawah Peraturan Pemerintah Nomor 1 Tahun 1982, penduduk tidak wajib melaporkan lalu lintas devisanya, sehingga besarnya kewajiban luar negeri swasta tidak dapat diketahui dengan jelas. Pemerintah sulit memperkirakan berapa devisa yang dibutuhkan untuk membayar utang luar negeri, dan sulit merundingkan penjadwalan ulang utang swasta.',
      ),

      h2('3. Dari krisis mata uang ke krisis perbankan'),
      p(
        'Utang dalam dolar menjadi jembatan antara pelemahan rupiah dan masalah perbankan. Sub-bab 9.3 menunjukkan bahwa perusahaan yang berutang dalam dolar tetapi berpenghasilan rupiah menanggung tambahan beban ketika rupiah melemah, tanpa meminjam sepeser pun lagi. Ketika harga dolar menjadi lebih dari tiga kali lipat, banyak peminjam tidak sanggup membayar, dan kredit yang macet menggerus modal bank.',
      ),
      p(
        'Halaman profil Lembaga Penjamin Simpanan mencatat bahwa krisis moneter 1998 berimbas pada krisis perbankan, yang ditandai dilikuidasinya 16 bank dan menurunnya kepercayaan masyarakat pada sistem perbankan. Untuk mengatasinya, pemerintah memberi jaminan atas seluruh kewajiban pembayaran bank, termasuk simpanan masyarakat, lewat Keputusan Presiden Nomor 26 Tahun 1998 untuk bank umum dan Nomor 193 Tahun 1998 untuk bank perkreditan rakyat.',
      ),
      p(
        'Jaminan itu bekerja. Menurut LPS, penjaminan menyeluruh menumbuhkan kembali kepercayaan masyarakat pada perbankan. Namun ruang lingkupnya yang terlalu luas menimbulkan moral hazard, baik pada pengelola bank maupun masyarakat. Sub-bab 10.2 menjelaskan kenapa penjaminan simpanan bisa menghentikan kepanikan, dan kenapa penjaminan yang terlalu luas punya biaya.',
      ),

      h2('4. Dampaknya dalam angka'),
      table(
        ['Ukuran', '1996', '1997', '1998', '1999'],
        [
          ['Pertumbuhan PDB riil, persen', '7,82', '4,70', '-13,13', '0,79'],
          ['Inflasi tahunan, persen', '7,97', '6,23', '58,45', '20,48'],
          ['Kurs rata-rata, rupiah per dolar AS', '2.342', '2.909', '10.014', '7.855'],
          ['Penduduk miskin, persen', '17,5', 'tidak tersedia', 'tidak tersedia', '23,4'],
        ],
      ),
      p(
        'Semua angka dalam tabel berasal dari Bank Dunia. Persentase penduduk miskin memakai garis kemiskinan nasional dan tidak tersedia untuk 1997 dan 1998 dalam seri itu. Antara 1996 dan 1999, persentasenya naik 5,9 poin. Bab 2 sudah mencatat bahwa Indonesia turun dari kelompok pendapatan menengah bawah ke kelompok pendapatan rendah pada tahun data 1998.',
      ),
      p(
        'Angka inflasi 1998 perlu dibaca hati-hati. Bab 4 mencatat dua buku Seri Kebanksentralan menulis 77,6 persen dan 60 persen, sedangkan Bank Dunia menulis 58,45 persen sebagai perubahan tahunan biaya sekeranjang barang dan jasa bagi konsumen rata-rata. Tiga sumber resmi memberi tiga angka untuk tahun yang sama, jadi angka inflasi 1998 sebaiknya selalu disebut bersama sumbernya.',
      ),

      h2('5. Indonesia dibanding tetangganya'),
      p(
        'Krisis ini bukan hanya krisis Indonesia. Diagram berikut memperlihatkan pertumbuhan 1998 di dua belas perekonomian.',
      ),
      image(
        '/images/ekonomi/pertumbuhan-1998.png',
        'Diagram batang mendatar pertumbuhan PDB riil 1998 di dua belas perekonomian. Indonesia berwarna oranye minus 13,13 persen, paling dalam. Thailand minus 7,63, Malaysia minus 7,36, Korea Selatan minus 4,94, Filipina minus 0,51, dan Jepang minus 1,77. Vietnam 5,76, Tiongkok 7,92, India 6,18, Amerika Serikat 4,48, kawasan euro 3,00, dan dunia 2,78 tetap tumbuh.',
        640,
        440,
        'Pertumbuhan PDB riil 1998 menurut API Bank Dunia. Diagram digambar dengan matplotlib.',
      ),
      p(
        'Thailand, Malaysia, dan Korea Selatan juga menyusut, sedangkan perekonomian dunia tetap tumbuh 2,78 persen. Seri Kebanksentralan No. 24 mencatat bahwa Korea Selatan dan Thailand juga beralih ke kurs mengambang. Penyusutan Indonesia sekitar 1,7 kali Thailand, yang berada di urutan berikutnya.',
      ),

      h2('6. Yang berubah sesudahnya'),
      p(
        'Krisis ini meninggalkan rangkaian lembaga dan undang-undang yang masih bekerja sampai hari ini. Banyak di antaranya sudah dibahas di bab-bab sebelumnya.',
      ),
      table(
        ['Perubahan', 'Isinya', 'Dibahas di'],
        [
          [
            'Kurs mengambang sejak 14 Agustus 1997',
            'Kurs ditentukan pasar, Bank Indonesia meredam gejolak',
            'Sub-bab 9.4',
          ],
          [
            'Undang-Undang Nomor 23 Tahun 1999, ditetapkan 17 Mei 1999',
            'Bank Indonesia sebagai bank sentral yang independen',
            'Bab 7',
          ],
          [
            'Undang-Undang Nomor 24 Tahun 1999, ditetapkan 17 Mei 1999',
            'Devisa tetap bebas, tetapi penduduk wajib melaporkan lalu lintas devisanya',
            'Sub-bab 9.2 dan 9.4',
          ],
          [
            'Undang-Undang Nomor 24 Tahun 2004',
            'Lembaga Penjamin Simpanan dengan penjaminan terbatas, beroperasi 22 September 2005',
            'Bab 6',
          ],
          [
            'Undang-Undang Nomor 9 Tahun 2016',
            'Komite Stabilitas Sistem Keuangan untuk mencegah dan menangani krisis',
            'Sub-bab 10.2',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan PDB riil 1997 sama dengan 100. Dengan pertumbuhan dari Bank Dunia, yaitu minus 13,13 persen pada 1998, 0,79 pada 1999, 4,92 pada 2000, 3,64 pada 2001, 4,50 pada 2002, dan 4,78 pada 2003, pada tahun berapa PDB riil kembali melampaui tingkat 1997?',
      ),
      code(
        'text',
        `
        1997   100
        1998   100    × (1 - 0,1313) = 86,87
        1999   86,87  × 1,0079       = 87,56
        2000   87,56  × 1,0492       = 91,86
        2001   91,86  × 1,0364       = 95,21
        2002   95,21  × 1,0450       = 99,49
        2003   99,49  × 1,0478       = 104,25
        `,
        {
          caption:
            'Jawaban Coba sendiri. Setiap baris memakai hasil baris sebelumnya yang belum dibulatkan.',
        },
      ),
      p(
        'PDB riil baru melampaui tingkat 1997 pada 2003, enam tahun kemudian. Pada 2002 indeksnya masih 99,49. Seperti dibahas di Bab 2, pertumbuhan majemuk bekerja dua arah, dan satu tahun penyusutan yang dalam butuh bertahun-tahun pertumbuhan untuk ditutup.',
      ),

      h2('Rangkuman'),
      ul(
        'Undang-Undang Nomor 9 Tahun 2016 mendefinisikan krisis sistem keuangan sebagai sistem keuangan yang gagal menjalankan fungsinya, ditunjukkan memburuknya indikator ekonomi dan keuangan.',
        'Krisis 1997 berawal dari serangan spekulasi yang menjalar dari baht Thailand, diikuti penarikan dana investor asing dan perburuan valuta asing oleh perusahaan dan bank.',
        'Utang dalam dolar mengubah krisis mata uang menjadi krisis perbankan, ditandai likuidasi 16 bank dan penjaminan menyeluruh.',
        'Pada 1998 PDB riil menyusut 13,13 persen dan inflasi 58,45 persen menurut Bank Dunia.',
        'Penjaminan menyeluruh memulihkan kepercayaan tetapi menimbulkan moral hazard, lalu diganti penjaminan terbatas oleh LPS.',
        'PDB riil baru melampaui tingkat 1997 pada 2003.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Kisah bank pada 1998 dan perubahan sesudahnya dicatat Lembaga Penjamin Simpanan dalam halaman profilnya. Setelah penjaminan menyeluruh menimbulkan moral hazard, pemerintah memandang perlu lembaga penjamin simpanan dan resolusi bank. Undang-Undang Nomor 24 Tahun 2004 menjadi dasar hukumnya, dan LPS resmi beroperasi pada 22 September 2005. Penjaminannya kini terbatas, paling tinggi Rp2 miliar per nasabah per bank seperti dibahas di Bab 6.',
      ),
      p(
        'Halaman yang sama mencatat bahwa Undang-Undang Nomor 9 Tahun 2016 memperluas mandat LPS dengan dua metode resolusi bank gagal, yaitu purchase and assumption dan bank perantara (bridge bank), serta peran dalam Program Restrukturisasi Perbankan. Pelajaran 1998 diterjemahkan menjadi aturan main yang disiapkan sebelum krisis berikutnya datang, bukan diputuskan di tengah kepanikan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Krisis 1998 sering diceritakan dengan satu penyebab saja.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Krisis 1998 hanya masalah Indonesia"',
            'Dampaknya paling terasa di sini',
            'Thailand, Malaysia, dan Korea Selatan juga menyusut pada 1998, dan menurut Seri Kebanksentralan No. 24 tekanan terhadap rupiah dipicu serangan terhadap baht Thailand',
          ],
          [
            '"Melepas rupiah mengambang menyebabkan krisis"',
            'Rupiah merosot sesudah 14 Agustus 1997',
            'Menurut Seri Kebanksentralan No. 24, sistem lama dilepas karena cadangan devisa terus menurun dan dikhawatirkan habis. Pelemahan sudah terjadi sebelum rupiah dilepas',
          ],
          [
            '"Menjamin semua simpanan selalu solusi terbaik"',
            'Jaminan itu memang memulihkan kepercayaan',
            'Menurut LPS, penjaminan menyeluruh menimbulkan moral hazard, sehingga diganti penjaminan terbatas',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan dengan angka krisis biasanya datang dari mencampur sumber dan arah persen.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap pertumbuhan 0,79 persen pada 1999 berarti ekonomi sudah pulih',
            'Angkanya sudah positif',
            'Pertumbuhan positif hanya berarti tidak menyusut lagi. Indeks PDB riil 1999 masih 87,56 bila 1997 sama dengan 100',
          ],
          [
            'Menjumlahkan persen pertumbuhan untuk menghitung pemulihan',
            'Penjumlahan lebih mudah',
            'Pertumbuhan dihitung berantai. Penyusutan 13,13 persen tidak tertutup oleh pertumbuhan yang jumlahnya 13,13 persen',
          ],
          [
            'Mengutip satu angka inflasi 1998 tanpa sumber',
            'Seolah hanya ada satu angka resmi',
            'Bank Dunia menulis 58,45 persen, sedangkan dua buku Seri Kebanksentralan menulis 77,6 dan 60 persen',
          ],
        ],
      ),

      references(
        {
          label: '27.3 The Role of Banks',
          href: 'https://openstax.org/books/principles-economics-3e/pages/27-3-the-role-of-banks',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang peran bank',
        },
        {
          label: 'Konsep, Dinamika dan Respon Kebijakan Nilai Tukar di Indonesia',
          href: 'https://www.bi.go.id/id/edukasi/Documents/BSK-24-Nilai-Tukar-Ferry.pdf',
          source: 'Bank Indonesia Institute, Seri Kebanksentralan No. 24, 2015',
          note: 'Jalannya tekanan terhadap rupiah pada 1997 dan kewajiban luar negeri swasta',
        },
        {
          label: 'Profil LPS',
          href: 'https://lps.go.id/profil/',
          source: 'Lembaga Penjamin Simpanan',
          note: 'Likuidasi 16 bank, penjaminan menyeluruh, dan lahirnya LPS',
        },
        {
          label: 'UU No. 9 Tahun 2016 tentang Pencegahan dan Penanganan Krisis Sistem Keuangan',
          href: 'https://peraturan.bpk.go.id/Details/37298/uu-no-9-tahun-2016',
          source: 'JDIH BPK',
          note: 'Definisi krisis sistem keuangan dan bank sistemik',
        },
        {
          label: 'GDP growth (annual %)',
          href: 'https://api.worldbank.org/v2/country/IDN;USA;WLD;THA;KOR;MYS;PHL;CHN;IND;VNM;JPN;EMU/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=1000&date=1990:2025',
          source: 'World Bank, API v2',
          note: 'Pertumbuhan PDB riil 1990 sampai 2025',
        },
        {
          label: 'Inflation, consumer prices (annual %)',
          href: 'https://api.worldbank.org/v2/country/IDN;USA/indicator/FP.CPI.TOTL.ZG?format=json&per_page=200&date=1990:2025',
          source: 'World Bank, API v2',
          note: 'Inflasi tahunan 1996 sampai 1999',
        },
        {
          label: 'Poverty headcount ratio at national poverty lines (% of population)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/SI.POV.NAHC?format=json&per_page=100&date=1990:2025',
          source: 'World Bank, API v2',
          note: 'Persentase penduduk miskin 1996 dan 1999',
        },
      ),
    ],
  ),

  written(
    'krisis-keuangan-global-2008',
    'Krisis Keuangan Global 2008',
    13,
    'Kenapa bank rapuh terhadap kepanikan menurut Diamond dan Dybvig, pelajaran Depresi Besar menurut Bernanke, respons Federal Reserve pada Desember 2008, perbandingan pertumbuhan 2009 di dua belas perekonomian, dampak krisis pada Indonesia, Perppu jaring pengaman sistem keuangan yang tidak disetujui DPR, dan Komite Stabilitas Sistem Keuangan menurut Undang-Undang Nomor 9 Tahun 2016.',
    [
      p(
        'Pada 16 Desember 2008, Federal Open Market Committee memutuskan menetapkan rentang sasaran suku bunga dana federal 0 sampai seperempat persen. Bank sentral Amerika Serikat tidak bisa lagi menurunkan suku bunganya lebih jauh, padahal pasar kerja terus memburuk dan pasar keuangan masih sangat tertekan. Bagaimana masalah di sektor keuangan satu negara bisa menyeret perekonomian dunia ke penyusutan pertama dalam seri Bank Dunia sejak 1990, dan kenapa Indonesia tetap tumbuh?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Keputusan Federal Reserve berasal dari pernyataan FOMC 16 Desember 2008. Penjelasan tentang bank dan Depresi Besar berasal dari siaran pers dan latar belakang populer Nobel Ekonomi 2022. Pertumbuhan PDB riil dan kurs rata-rata tahunan berasal dari API Bank Dunia. Penjaminan LPS berasal dari halaman FAQ LPS, status Perppu Nomor 4 Tahun 2008 dari JDIH BPK dan Undang-Undang Nomor 11 Tahun 2015, dan Komite Stabilitas Sistem Keuangan dari Undang-Undang Nomor 9 Tahun 2016. Neraca bank dalam Coba sendiri adalah ilustrasi.',
      ),

      terms(
        {
          term: 'bank run',
          meaning:
            'Penarikan simpanan secara serentak oleh banyak nasabah karena khawatir bank akan bangkrut. Contohnya penarikan serentak yang menurut Nobel Ekonomi 2022 membuat jumlah bank di Amerika Serikat berkurang separuh dalam tiga tahun pada awal 1930-an.',
        },
        {
          term: 'transformasi jatuh tempo (maturity transformation)',
          meaning:
            'Peran bank mengubah simpanan yang bisa ditarik kapan saja menjadi pinjaman jangka panjang. Contohnya tabungan rumah tangga yang dipinjamkan bank untuk membangun pabrik.',
        },
        {
          term: 'fire sale',
          meaning:
            'Penjualan aset secara terburu-buru dengan harga jauh di bawah nilainya karena butuh uang tunai segera. Contohnya bank yang menjual kreditnya dengan rugi besar untuk membayar nasabah yang menarik simpanan.',
        },
        {
          term: 'penjaminan simpanan (deposit insurance)',
          meaning:
            'Jaminan bahwa simpanan nasabah sampai batas tertentu akan dibayar walaupun bank gagal. Contohnya penjaminan LPS paling tinggi Rp2 miliar per nasabah per bank.',
        },
        {
          term: 'jaring pengaman sistem keuangan (financial safety net)',
          meaning:
            'Rangkaian aturan dan lembaga untuk mencegah dan menangani krisis sistem keuangan. Contohnya Perppu Nomor 4 Tahun 2008 yang kemudian dicabut, dan Undang-Undang Nomor 9 Tahun 2016 yang berlaku sekarang.',
        },
        {
          term: 'KSSK (Komite Stabilitas Sistem Keuangan)',
          meaning:
            'Komite yang dibentuk Undang-Undang Nomor 9 Tahun 2016 untuk mencegah dan menangani krisis sistem keuangan. Contohnya KSSK yang beranggotakan Menteri Keuangan, Gubernur Bank Indonesia, Ketua Dewan Komisioner OJK, dan Ketua Dewan Komisioner LPS.',
        },
      ),

      h2('1. Kenapa bank rapuh'),
      p(
        'Hadiah Nobel Ekonomi 2022 diberikan kepada Ben Bernanke, Douglas Diamond, dan Philip Dybvig untuk penelitian tentang bank dan krisis keuangan. Siaran persnya memulai dari sebuah pertentangan. Penabung ingin bisa mengambil uangnya kapan saja untuk keperluan mendadak, sedangkan perusahaan dan pemilik rumah perlu kepastian bahwa pinjamannya tidak harus dilunasi sebelum waktunya.',
      ),
      p(
        'Menurut latar belakang populer hadiah itu, Diamond dan Dybvig menunjukkan bahwa lembaga yang dibangun persis seperti bank adalah jawaban terbaik. Bank menerima simpanan yang bisa ditarik kapan saja, lalu meminjamkannya untuk proyek jangka panjang. Utang bank kepada penyimpan berjangka pendek, sedangkan asetnya berupa pinjaman berjangka panjang. Inilah transformasi jatuh tempo, dan inilah cara bank menciptakan likuiditas, seperti penciptaan uang yang dibahas di Bab 6.',
      ),
      p(
        'Model bisnis yang sama membuat bank rapuh. Menurut latar belakang populer itu, bisa muncul kabar bahwa lebih banyak penabung akan menarik uang daripada yang sanggup dilayani bank. Benar atau tidak kabar itu, penabung bisa bergegas ke bank. Untuk membayar semua penyimpan, bank terpaksa menagih pinjamannya lebih awal, proyek jangka panjang berhenti sebelum waktunya, dan aset dijual terburu-buru. Kerugiannya bisa membuat bank benar-benar runtuh. Siaran pers menyebut kabar seperti itu bisa menjadi ramalan yang mewujudkan dirinya sendiri.',
      ),

      h2('2. Pelajaran dari Depresi Besar'),
      p(
        'Bernanke meneliti Depresi Besar tahun 1930-an. Menurut latar belakang populer Nobel 2022, antara Januari 1930 dan Maret 1933 produksi industri Amerika Serikat turun 46 persen dan pengangguran naik sampai 25 persen. Depresi dimulai sebagai resesi yang cukup biasa pada 1929, tetapi pada 1930 berkembang menjadi krisis perbankan, dan jumlah bank berkurang separuh dalam tiga tahun, banyak di antaranya karena bank run.',
      ),
      p(
        'Temuan Bernanke adalah bahwa penyebab utama Depresi menjadi begitu dalam dan lama adalah merosotnya kemampuan sistem perbankan menyalurkan tabungan ke investasi produktif. Ketika bank runtuh, informasi berharga tentang para peminjam ikut hilang. Bank yang tersisa takut memberi pinjaman baru, sehingga perusahaan sulit membiayai investasinya. Inilah jalur yang sama dengan definisi krisis sistem keuangan di sub-bab 10.1, saluran dari penabung ke peminjam yang tersumbat.',
      ),
      p(
        'Diamond dan Dybvig juga menawarkan jalan keluar, yaitu penjaminan simpanan oleh pemerintah. Bila penyimpan tahu uangnya dijamin negara, mereka tidak perlu bergegas ke bank begitu kabar buruk beredar, dan bank run berhenti sebelum dimulai. Latar belakang populer yang sama juga mengingatkan bahwa penjaminan simpanan tidak selalu bekerja seperti yang diharapkan. Penjaminan bisa mendorong bank berspekulasi dengan risiko yang kerugiannya kelak ditanggung pembayar pajak, sama dengan moral hazard yang dicatat LPS pada 1998.',
      ),

      h2('3. Federal Reserve pada Desember 2008'),
      p(
        'Pernyataan FOMC 16 Desember 2008 menggambarkan keadaan saat itu. Kondisi pasar kerja memburuk, dan data menunjukkan belanja konsumen, investasi bisnis, dan produksi industri menurun. Pasar keuangan masih sangat tertekan dan kredit ketat.',
      ),
      code(
        'text',
        `
        "The Federal Open Market Committee decided today to establish a target range
        for the federal funds rate of 0 to 1/4 percent."

        Terjemahan penulis:
        "Federal Open Market Committee hari ini memutuskan menetapkan rentang sasaran
        suku bunga dana federal 0 sampai 1/4 persen."
        `,
        {
          caption:
            'Kalimat pembuka pernyataan FOMC 16 Desember 2008. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'Karena suku bunga sudah hampir nol, pernyataan itu menyebut alat lain. Federal Reserve akan membeli utang lembaga pemerintah dan efek beragun kredit perumahan (mortgage-backed securities) dalam jumlah besar untuk menopang pasar kredit perumahan, dan sedang menimbang pembelian surat utang pemerintah jangka panjang. Langkah membeli aset dalam jumlah besar seperti ini adalah pelonggaran kuantitatif yang dibahas di Bab 6.',
      ),

      h2('4. Dampaknya di dunia dan di Indonesia'),
      image(
        '/images/ekonomi/pertumbuhan-2009.png',
        'Diagram batang mendatar pertumbuhan PDB riil 2009 di dua belas perekonomian. Indonesia berwarna oranye 4,63 persen. Jepang minus 5,94, kawasan euro minus 4,48, Amerika Serikat minus 2,58, Malaysia minus 1,51, Thailand minus 0,69, dan dunia minus 1,33. Tiongkok 9,41, India 7,86, Vietnam 5,40, Filipina 1,45, dan Korea Selatan 0,82 tetap tumbuh.',
        640,
        440,
        'Pertumbuhan PDB riil 2009 menurut API Bank Dunia. Diagram digambar dengan matplotlib.',
      ),
      p(
        'Menurut Bank Dunia, perekonomian dunia menyusut 1,33 persen pada 2009, satu-satunya tahun penyusutan dunia dalam seri 1990 sampai 2019. Penyusutan paling dalam terjadi di negara maju, yaitu Jepang minus 5,94 persen, kawasan euro minus 4,48 persen, dan Amerika Serikat minus 2,58 persen. Polanya berbeda dari 1998, ketika Amerika Serikat dan kawasan euro tetap tumbuh sementara Indonesia, Thailand, dan Malaysia menyusut dalam.',
      ),
      p(
        'Indonesia tetap tumbuh 4,63 persen, turun dari 6,01 persen pada 2008. Kurs rata-rata tahunan naik dari Rp9.699 per dolar AS pada 2008 menjadi Rp10.390 pada 2009, sehingga harga dolar naik 7,12 persen. Bandingkan dengan kenaikan sekitar 244 persen dari 1997 ke 1998. Menurut halaman FAQ LPS, sejak 13 Oktober 2008 simpanan yang dijamin LPS paling tinggi Rp2 miliar per nasabah per bank, seperti dibahas di Bab 6.',
      ),

      h2('5. Dari Perppu yang dicabut sampai KSSK'),
      p(
        'Dua hari setelah batas penjaminan LPS Rp2 miliar mulai berlaku, pada 15 Oktober 2008, pemerintah menetapkan Perppu Nomor 4 Tahun 2008 tentang Jaring Pengaman Sistem Keuangan. Menurut Undang-Undang Nomor 11 Tahun 2015, Perppu itu tidak mendapat persetujuan DPR dalam Rapat Paripurna tanggal 30 September 2009. Pasal 22 ayat (3) UUD 1945 mengharuskan Perppu yang tidak disetujui DPR dicabut, dan pencabutannya baru dituangkan dalam Undang-Undang Nomor 11 Tahun 2015 yang berlaku 6 Agustus 2015.',
      ),
      p(
        'Kerangka yang berlaku sekarang adalah Undang-Undang Nomor 9 Tahun 2016, yang ditetapkan 15 April 2016. Pasal 4 membentuk Komite Stabilitas Sistem Keuangan dengan empat anggota. Pasal 5 memberi tiga tugas, dan Pasal 6 antara lain memberi wewenang merekomendasikan kepada Presiden untuk memutuskan perubahan status stabilitas sistem keuangan dari kondisi normal menjadi kondisi krisis, atau sebaliknya.',
      ),
      table(
        ['Anggota KSSK menurut Pasal 4 ayat (3)', 'Kedudukan'],
        [
          ['Menteri Keuangan', 'Koordinator merangkap anggota dengan hak suara'],
          ['Gubernur Bank Indonesia', 'Anggota dengan hak suara'],
          ['Ketua Dewan Komisioner Otoritas Jasa Keuangan', 'Anggota dengan hak suara'],
          ['Ketua Dewan Komisioner Lembaga Penjamin Simpanan', 'Anggota tanpa hak suara'],
        ],
      ),
      p(
        'Undang-undang ini sudah diubah tiga kali. Perppu Nomor 1 Tahun 2020 menyatakan Pasal 20 ayat (2) dan (3) tidak berlaku untuk penanganan pandemi, Pasal 276 Undang-Undang Nomor 4 Tahun 2023 mengubah banyak ketentuan mulai dari penyisipan Pasal 15A, dan Undang-Undang Nomor 4 Tahun 2026 mengubah lagi Pasal 16C dan 20B. Halaman JDIH Undang-Undang Nomor 9 Tahun 2016 belum mencantumkan perubahan oleh Undang-Undang Nomor 4 Tahun 2026, karena perubahan itu dilakukan lewat Pasal 276 Undang-Undang Nomor 4 Tahun 2023. Pasal 4 sampai 6 yang dikutip di sini tidak disentuh ketiga perubahan itu.',
      ),

      h2('Coba sendiri'),
      p(
        'Sebuah bank ilustrasi punya simpanan nasabah 100. Asetnya berupa kas 10 dan kredit jangka panjang 90 yang nilainya penuh bila ditunggu sampai jatuh tempo, tetapi bila dijual terburu-buru hanya laku 60 persen dari nilainya. Kabar buruk beredar dan nasabah menarik 25 sekaligus. Berapa kredit yang harus dijual, dan bagaimana keadaan bank sesudahnya?',
      ),
      code(
        'text',
        `
        sebelum kabar buruk     aset = 10 + 90 = 100     simpanan = 100
        penarikan 25, kas hanya 10, kurang 25 - 10 = 15
        kredit yang harus dijual = 15 ÷ 0,6 = 25
        sesudahnya              aset = 90 - 25 = 65      simpanan = 100 - 25 = 75
        kekurangan              75 - 65 = 10
        `,
        { caption: 'Jawaban Coba sendiri. Neraca bank ini ilustrasi.' },
      ),
      p(
        'Sebelum kabar buruk, aset bank sama dengan simpanannya. Bank itu sehat. Penarikan serentak memaksa bank menjual kredit dengan rugi, dan sesudahnya asetnya 10 lebih kecil daripada simpanannya. Kabar bahwa bank akan bermasalah membuat bank benar-benar bermasalah, persis ramalan yang mewujudkan dirinya sendiri dalam siaran pers Nobel 2022.',
      ),

      h2('Rangkuman'),
      ul(
        'Bank meminjam jangka pendek dari penyimpan dan meminjamkan jangka panjang, sehingga rapuh terhadap penarikan serentak.',
        'Bank run bisa membuat bank yang sehat menjadi bermasalah karena aset dijual terburu-buru dengan rugi.',
        'Menurut Bernanke, runtuhnya bank membuat Depresi Besar sangat dalam dan lama, karena saluran tabungan ke investasi tersumbat.',
        'Penjaminan simpanan bisa menghentikan bank run sebelum dimulai, tetapi juga bisa mendorong pengambilan risiko berlebihan.',
        'Pada 2009 perekonomian dunia menyusut 1,33 persen, sedangkan Indonesia tetap tumbuh 4,63 persen.',
        'Perppu Nomor 4 Tahun 2008 tidak disetujui DPR, dan kerangka penanganan krisis kini diatur Undang-Undang Nomor 9 Tahun 2016 lewat KSSK.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Latar belakang populer Nobel 2022 mencatat Depresi Besar menjalar ke seluruh dunia. Pengangguran di Inggris naik sampai 25 persen dan di Australia sampai 29 persen, produksi industri Jerman hampir separuh, dan pendapatan nasional Chili turun 33 persen antara 1929 dan 1932. Perekonomian dunia baru mulai pulih perlahan menjelang pertengahan dekade itu.',
      ),
      p(
        'Dokumen yang sama menulis bahwa krisis keuangan sesudahnya bisa ditangani lebih baik berkat pemahaman dari penelitian para penerima hadiah itu. Respons tahun 2008 memperlihatkan pelajaran itu. Di Amerika Serikat suku bunga diturunkan sampai hampir nol dan bank sentral membeli aset dalam jumlah besar, sedangkan di Indonesia batas penjaminan LPS menjadi Rp2 miliar per nasabah per bank. Tujuannya menjaga agar saluran dari penabung ke peminjam tidak tersumbat seperti pada 1930-an.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Bank run sering dianggap hanya menimpa bank yang memang buruk.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Bank yang sehat tidak mungkin terkena bank run"',
            'Nasabah tampak hanya lari dari bank yang buruk',
            'Menurut Nobel 2022, kabar buruk bisa memicu bank run benar atau tidak kabarnya. Dalam ilustrasi, bank yang asetnya sama dengan simpanannya menjadi kekurangan 10',
          ],
          [
            '"Krisis 2008 memukul semua negara sama keras"',
            'Disebut krisis keuangan global',
            'Menurut Bank Dunia, pada 2009 Jepang menyusut 5,94 persen sedangkan Tiongkok tumbuh 9,41 persen dan Indonesia 4,63 persen',
          ],
          [
            '"Penjaminan simpanan tidak punya sisi buruk"',
            'Penjaminan membuat nasabah tenang',
            'Latar belakang populer Nobel 2022 menyebut penjaminan bisa mendorong bank berspekulasi dengan risiko yang ditanggung pembayar pajak',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca krisis 2008 biasanya terjadi pada perbandingan dan urutan waktu.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyebut Indonesia mengalami resesi pada 2009',
            'Krisis 2008 disebut global',
            'Menurut Bank Dunia, PDB riil Indonesia tumbuh 4,63 persen pada 2009. Pertumbuhan melambat, tetapi tidak menyusut',
          ],
          [
            'Mengira Perppu Nomor 4 Tahun 2008 dicabut pada 2008',
            'Krisisnya terjadi pada 2008',
            'DPR tidak menyetujuinya pada 30 September 2009, dan undang-undang pencabutannya baru berlaku 6 Agustus 2015',
          ],
          [
            'Menghitung kerugian bank dari penarikan saja',
            'Uang yang keluar terlihat jelas',
            'Kerugian datang dari selisih nilai kredit yang dijual terburu-buru. Dalam ilustrasi, kredit senilai 25 hanya menghasilkan 15',
          ],
        ],
      ),

      references(
        {
          label: '28.4 Monetary Policy and Economic Outcomes',
          href: 'https://openstax.org/books/principles-economics-3e/pages/28-4-monetary-policy-and-economic-outcomes',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang kebijakan moneter saat resesi',
        },
        {
          label: 'The Prize in Economic Sciences 2022, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2022/press-release/',
          source: 'The Nobel Prize',
          note: 'Bank, bank run, dan Depresi Besar',
        },
        {
          label: 'The Prize in Economic Sciences 2022, Popular science background',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2022/popular-information/',
          source: 'The Nobel Prize',
          note: 'Transformasi jatuh tempo, penjaminan simpanan, dan angka Depresi Besar',
        },
        {
          label: 'FOMC statement',
          href: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20081216b.htm',
          source: 'Federal Reserve, 16 Desember 2008',
          note: 'Rentang sasaran 0 sampai seperempat persen dan pembelian aset',
        },
        {
          label: 'PERPU No. 4 Tahun 2008 tentang Jaring Pengaman Sistem Keuangan',
          href: 'https://peraturan.bpk.go.id/Details/53224/perpu-no-4-tahun-2008',
          source: 'JDIH BPK',
          note: 'Status tidak berlaku, dicabut Undang-Undang Nomor 11 Tahun 2015',
        },
        {
          label:
            'UU No. 11 Tahun 2015 tentang Pencabutan Peraturan Pemerintah Pengganti Undang-Undang Nomor 4 Tahun 2008 Tentang Jaring Pengaman Sistem Keuangan',
          href: 'https://peraturan.bpk.go.id/Details/38534/uu-no-11-tahun-2015',
          source: 'JDIH BPK',
          note: 'Perppu tidak disetujui DPR dalam Rapat Paripurna 30 September 2009',
        },
        {
          label: 'UU No. 9 Tahun 2016 tentang Pencegahan dan Penanganan Krisis Sistem Keuangan',
          href: 'https://peraturan.bpk.go.id/Details/37298/uu-no-9-tahun-2016',
          source: 'JDIH BPK',
          note: 'Pasal 4 sampai 6 tentang KSSK beserta status perubahannya',
        },
        {
          label: 'GDP growth (annual %)',
          href: 'https://api.worldbank.org/v2/country/IDN;USA;WLD;THA;KOR;MYS;PHL;CHN;IND;VNM;JPN;EMU/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=1000&date=1990:2025',
          source: 'World Bank, API v2',
          note: 'Pertumbuhan 2008 dan 2009 di dua belas perekonomian',
        },
      ),
    ],
  ),

  written(
    'pandemi-2020',
    'Pandemi 2020 dan Kebijakan Bersama',
    11,
    'Pandemi 2020 sebagai krisis yang tidak berawal dari sistem keuangan, respons Bank Indonesia berupa penurunan suku bunga, suntikan likuiditas, dan penurunan GWM, kewenangan membeli SBN di pasar perdana menurut Perppu Nomor 1 Tahun 2020, pembagian beban antara pemerintah dan Bank Indonesia, perbandingan pertumbuhan 2020 di dua belas perekonomian, serta perbandingan tiga krisis.',
    [
      p(
        'Sepanjang 2020, Bank Indonesia membeli Surat Berharga Negara berjangka panjang langsung di pasar perdana sebanyak Rp473,42 triliun. Untuk itu dibutuhkan kewenangan khusus dalam sebuah Perppu, dan pembagian bebannya diatur dalam keputusan bersama Menteri Keuangan dan Gubernur Bank Indonesia. Kenapa langkah itu diambil, bagaimana aturannya, dan apa bedanya krisis pandemi dari krisis 1998 dan 2008?',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Kebijakan Bank Indonesia sepanjang 2020 dan pembelian SBN di pasar perdana berasal dari Laporan Keuangan Tahunan Bank Indonesia Tahun 2020. Kewenangan Bank Indonesia berasal dari Pasal 16 Perppu Nomor 1 Tahun 2020 yang ditetapkan Undang-Undang Nomor 2 Tahun 2020. Pertumbuhan PDB riil, inflasi, dan kurs rata-rata tahunan berasal dari API Bank Dunia. SBN dalam Coba sendiri adalah ilustrasi.',
      ),

      terms(
        {
          term: 'pasar perdana (primary market)',
          meaning:
            'Pasar tempat surat berharga dijual pertama kali oleh penerbitnya. Contohnya lelang SBN oleh pemerintah, tempat Bank Indonesia membeli SBN berjangka panjang pada 2020.',
        },
        {
          term: 'burden sharing',
          meaning:
            'Pembagian beban pembiayaan antara pemerintah dan Bank Indonesia. Contohnya Bank Indonesia yang menanggung seluruh pembiayaan SBN untuk public goods dalam APBN 2020.',
        },
        {
          term: 'public goods dan non-public goods',
          meaning:
            'Dalam Keputusan Bersama 2020, pembagian belanja APBN antara kesehatan, perlindungan sosial, serta sektoral kementerian dan pemerintah daerah di satu sisi, dan dukungan untuk UMKM dan korporasi di sisi lain. Contohnya pembiayaan public goods Rp397,56 triliun.',
        },
        {
          term: 'injeksi likuiditas (liquidity injection)',
          meaning:
            'Tambahan rupiah yang disalurkan bank sentral ke perbankan. Contohnya sekitar Rp726,57 triliun sepanjang 2020, terutama lewat penurunan GWM dan ekspansi moneter.',
        },
        {
          term: 'quantitative easing',
          meaning:
            'Pelonggaran moneter lewat penyediaan likuiditas dalam jumlah besar, bukan hanya lewat suku bunga. Contohnya injeksi likuiditas Bank Indonesia pada 2020, yang dalam laporannya disebut quantitative easing.',
        },
      ),

      h2('1. Krisis yang tidak berawal dari keuangan'),
      p(
        'Krisis 1998 berawal dari tekanan terhadap mata uang, dan krisis 2008 dari sistem keuangan. Pandemi 2020 berawal dari luar ekonomi sama sekali. Bab 5 menjelaskan bahwa pembatasan kegiatan dan rasa takut membuat rumah tangga dan perusahaan menahan belanja, sehingga AD bergeser ke kiri, dan Bab 3 mencatat TPT Agustus 2020 naik menjadi 7,07 persen. Karena sebabnya bukan bank, tugas pertama kebijakan adalah menjaga agar guncangan kesehatan tidak berubah menjadi krisis keuangan.',
      ),
      image(
        '/images/ekonomi/pertumbuhan-2020.png',
        'Diagram batang mendatar pertumbuhan PDB riil 2020 di dua belas perekonomian. Indonesia berwarna oranye minus 2,07 persen. Filipina minus 9,52, Thailand minus 6,09, kawasan euro minus 6,04, India minus 5,78, Malaysia minus 5,46, Jepang minus 4,28, Amerika Serikat minus 2,08, Korea Selatan minus 0,70, dan dunia minus 2,89. Vietnam 2,87 dan Tiongkok 2,34 tetap tumbuh.',
        640,
        440,
        'Pertumbuhan PDB riil 2020 menurut API Bank Dunia. Diagram digambar dengan matplotlib.',
      ),
      p(
        'Kali ini hampir semua perekonomian menyusut bersamaan. Dari dua belas perekonomian pada diagram, hanya Vietnam dan Tiongkok yang tetap tumbuh. Penyusutan Indonesia, minus 2,07 persen, lebih ringan daripada rata-rata dunia yang minus 2,89 persen, dan jauh lebih ringan daripada Filipina yang minus 9,52 persen.',
      ),

      h2('2. Respons Bank Indonesia'),
      p(
        'Laporan Keuangan Tahunan Bank Indonesia Tahun 2020 merangkum langkah moneternya sepanjang tahun.',
      ),
      table(
        ['Langkah', 'Besarnya menurut laporan'],
        [
          [
            'Menurunkan BI 7-Day Reverse Repo Rate',
            'Lima kali, masing-masing 25 bps pada RDG Februari, Maret, Juni, Juli, dan November, total 125 bps menjadi 3,75 persen, terendah sepanjang sejarah',
          ],
          ['Injeksi likuiditas rupiah', 'Sekitar Rp726,57 triliun atau hampir 4,7 persen PDB'],
          [
            'Menurunkan GWM rupiah',
            '300 bps untuk bank umum konvensional dan 150 bps untuk bank umum syariah dan unit usaha syariah',
          ],
          ['Membeli SBN berjangka panjang di pasar perdana', 'Rp473,42 triliun'],
        ],
      ),
      p(
        'Langkah pertama sampai ketiga adalah alat yang sudah dibahas di Bab 7. Suku bunga yang lebih rendah dan likuiditas yang lebih longgar membuat bank tetap bisa menyalurkan kredit. Langkah keempat yang baru, dan karena itu membutuhkan dasar hukum khusus.',
      ),

      h2('3. Membeli SBN di pasar perdana'),
      p(
        'Pasal 16 ayat (1) Perppu Nomor 1 Tahun 2020 memberi Bank Indonesia sejumlah kewenangan untuk mendukung KSSK menangani masalah stabilitas sistem keuangan. Huruf c membolehkan Bank Indonesia membeli Surat Utang Negara dan Surat Berharga Syariah Negara berjangka panjang di pasar perdana untuk menangani masalah sistem keuangan yang membahayakan perekonomian nasional, termasuk SBN yang diterbitkan khusus dalam rangka pandemi. Huruf e bahkan membolehkan Bank Indonesia mengatur kewajiban penerimaan dan penggunaan devisa oleh penduduk, kewenangan yang sejalan dengan kebijakan devisa hasil ekspor di sub-bab 9.4.',
      ),
      p(
        'Pembeliannya diatur dalam dua Keputusan Bersama Menteri Keuangan dan Gubernur Bank Indonesia. Keputusan Bersama tanggal 16 April 2020 mengatur pembelian lewat mekanisme pasar, dengan empat prinsip, yaitu mengutamakan mekanisme pasar, mempertimbangkan dampaknya terhadap inflasi secara terukur, SBN yang dibeli dapat diperdagangkan, dan Bank Indonesia sebagai last resort bila kapasitas pasar tidak mampu menyerap target lelang pemerintah. Keputusan Bersama tanggal 7 Juli 2020 mengatur pembelian langsung dan pembagian beban.',
      ),
      code(
        'text',
        `
        pembelian SBN di pasar perdana oleh Bank Indonesia, 2020
          lewat mekanisme pasar, 33 kali lelang     Rp75,86 triliun
          langsung, untuk public goods              Rp397,56 triliun
          jumlah                                    Rp473,42 triliun
        beban yang dibukukan Bank Indonesia sampai 31 Desember 2020
          SBN public goods                          Rp3,21 triliun
          SBN non-public goods                      Rp1,20 triliun
          jumlah                                    Rp4,41 triliun
        `,
        {
          caption:
            'Angka dari Laporan Keuangan Tahunan Bank Indonesia Tahun 2020. Penjumlahan dicek penulis.',
        },
      ),
      p(
        'Pembagian bebannya berbeda menurut jenis belanja. Untuk public goods di bidang kesehatan, perlindungan sosial, serta sektoral kementerian, lembaga, dan pemerintah daerah, pendanaan dan pembagian beban sepenuhnya ditanggung Bank Indonesia. Untuk non-public goods yang terkait UMKM dan korporasi senilai Rp177,03 triliun, Bank Indonesia menanggung beban bunga sebesar BI7DRR tiga bulan hasil lelang terakhir ditambah 1 persen, dan sisanya ditanggung pemerintah.',
      ),
      p(
        'Laporan itu menegaskan bahwa skema ini dilakukan dengan tetap mengedepankan prinsip kehati-hatian, tata kelola yang baik, serta transparan dan akuntabel, dengan memperhatikan kredibilitas pengelolaan ekonomi dan kesinambungan keuangan Bank Indonesia dan negara. Bab 4 menceritakan hiperinflasi 1960an, ketika defisit anggaran menambah uang beredar dan Bank Indonesia harus memberi uang muka kepada pemerintah. Pengalaman itu menjelaskan kenapa batas dan tata kelola seperti ini penting.',
      ),

      h2('4. Tiga krisis berdampingan'),
      table(
        ['Ukuran', 'Krisis 1997 dan 1998', 'Krisis keuangan global', 'Pandemi'],
        [
          [
            'Asal guncangan',
            'Tekanan terhadap mata uang dan utang luar negeri',
            'Sistem keuangan negara maju',
            'Kesehatan, di luar ekonomi',
          ],
          [
            'Pertumbuhan PDB riil terburuk',
            '-13,13 persen pada 1998',
            '4,63 persen pada 2009',
            '-2,07 persen pada 2020',
          ],
          ['Inflasi pada tahun itu', '58,45 persen', '4,39 persen', '1,92 persen'],
          [
            'Kenaikan harga dolar dari tahun sebelumnya',
            'Sekitar 244 persen',
            '7,12 persen',
            '3,07 persen',
          ],
          [
            'Respons utama',
            'Kurs mengambang dan penjaminan menyeluruh',
            'Penjaminan LPS Rp2 miliar dan Perppu jaring pengaman yang kemudian dicabut',
            'Perppu Nomor 1 Tahun 2020, suku bunga terendah, dan pembelian SBN oleh Bank Indonesia',
          ],
        ],
      ),
      p(
        'Kenaikan harga dolar dihitung dari kurs rata-rata tahunan Bank Dunia, yaitu Rp9.699 ke Rp10.390 untuk 2008 ke 2009, dan Rp14.148 ke Rp14.582 untuk 2019 ke 2020. Di antara ketiga krisis ini, krisis yang disertai lonjakan kurs dan runtuhnya bank, yaitu 1998, adalah yang paling dalam. Pada 2009 dan 2020, harga dolar rata-rata hanya naik 7,12 dan 3,07 persen dari tahun sebelumnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan pemerintah menerbitkan SBN non-public goods Rp100 triliun dengan bunga 7 persen setahun, dan BI7DRR tiga bulan hasil lelang terakhir 3,75 persen. Dengan aturan pembagian beban dalam laporan Bank Indonesia, berapa beban bunga setahun yang ditanggung Bank Indonesia dan pemerintah?',
      ),
      code(
        'text',
        `
        beban Bank Indonesia = BI7DRR 3 bulan + 1 persen = 3,75 + 1 = 4,75 persen
                             = 4,75 persen × Rp100 triliun = Rp4,75 triliun
        beban pemerintah     = 7 - 4,75 = 2,25 persen
                             = 2,25 persen × Rp100 triliun = Rp2,25 triliun
        `,
        {
          caption:
            'Jawaban Coba sendiri. Besar SBN dan bunganya ilustrasi, aturannya dari Laporan Keuangan Tahunan Bank Indonesia Tahun 2020.',
        },
      ),

      h2('Rangkuman'),
      ul(
        'Pandemi 2020 berawal dari luar ekonomi, sehingga tugas utama kebijakan adalah mencegahnya menjadi krisis keuangan.',
        'Pada 2020 hampir semua perekonomian menyusut, dan Indonesia minus 2,07 persen, lebih ringan daripada dunia.',
        'Bank Indonesia menurunkan suku bunga lima kali menjadi 3,75 persen, menyuntikkan likuiditas sekitar Rp726,57 triliun, dan menurunkan GWM.',
        'Pasal 16 Perppu Nomor 1 Tahun 2020 membolehkan Bank Indonesia membeli SBN berjangka panjang di pasar perdana.',
        'Pembelian SBN di pasar perdana sepanjang 2020 mencapai Rp473,42 triliun, dengan pembagian beban menurut jenis belanja.',
        'Di antara tiga krisis, yang disertai lonjakan kurs dan runtuhnya bank, yaitu 1998, adalah yang paling dalam.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Perppu Nomor 1 Tahun 2020 juga menyentuh kerangka penanganan krisis dari sub-bab 10.2. Pasal 28 angka 11 menyatakan Pasal 20 ayat (2) dan ayat (3) Undang-Undang Nomor 9 Tahun 2016 tidak berlaku sepanjang berkaitan dengan kebijakan keuangan negara untuk penanganan pandemi atau ancaman yang membahayakan perekonomian nasional atau stabilitas sistem keuangan berdasarkan Perppu itu. Undang-undang yang disusun sesudah krisis 1998 dan 2008 ternyata perlu disesuaikan lagi untuk krisis jenis baru.',
      ),
      p(
        'Langkah luar biasa itu dibatasi waktu. Bab 8 mencatat bahwa Perppu yang sama membolehkan defisit melampaui 3 persen PDB hanya sampai tahun anggaran 2022. Krisis yang berbeda menuntut alat yang berbeda, tetapi pelajaran dari tiga krisis tetap sama, yaitu aturan main yang jelas dan disiapkan sebelum krisis datang.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pembelian SBN oleh Bank Indonesia sering dibicarakan tanpa melihat aturannya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Bank Indonesia mencetak uang tanpa batas untuk pemerintah"',
            'Bank sentral membeli SBN langsung dari pemerintah',
            'Pembelian diatur dua Keputusan Bersama, dengan prinsip mengutamakan mekanisme pasar, dampak inflasi yang terukur, dan aturan pembagian beban menurut jenis belanja',
          ],
          [
            '"Pandemi adalah krisis keuangan seperti 2008"',
            'Keduanya membuat ekonomi dunia menyusut',
            'Pandemi berawal dari kesehatan, bukan dari sistem keuangan, sehingga kebijakan diarahkan agar guncangan tidak merambat ke perbankan',
          ],
          [
            '"Semua negara menyusut pada 2020"',
            'Dunia menyusut 2,89 persen',
            'Menurut Bank Dunia, Vietnam tumbuh 2,87 persen dan Tiongkok 2,34 persen pada 2020',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca angka kebijakan 2020 biasanya terjadi saat menjumlahkan dan membandingkan.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap seluruh Rp473,42 triliun sebagai beban Bank Indonesia',
            'Angka pembelian yang paling sering dikutip',
            'Itu nilai SBN yang dibeli. Beban yang dibukukan Bank Indonesia sampai akhir 2020 adalah Rp4,41 triliun',
          ],
          [
            'Menjumlahkan penurunan GWM dan BI-Rate sebagai satu angka bps',
            'Keduanya ditulis dalam bps',
            'Penurunan 125 bps adalah suku bunga kebijakan, sedangkan 300 bps adalah rasio GWM. Keduanya alat yang berbeda',
          ],
          [
            'Membandingkan kedalaman krisis dari persen kenaikan harga dolar tahunan saja',
            'Kurs paling sering diberitakan',
            'Kenaikan 3,07 persen dari rata-rata 2019 ke 2020 tidak menunjukkan seberapa dalam PDB menyusut. Pakai beberapa ukuran sekaligus',
          ],
        ],
      ),

      references(
        {
          label: '23.4 The National Saving and Investment Identity',
          href: 'https://openstax.org/books/principles-economics-3e/pages/23-4-the-national-saving-and-investment-identity',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang defisit pemerintah dan pembiayaannya',
        },
        {
          label: 'Laporan Keuangan Tahunan Bank Indonesia Tahun 2020',
          href: 'https://www.bi.go.id/id/publikasi/laporan/Documents/Laporan_Keuangan_Tahunan_BI_Tahun-2020.pdf',
          source: 'Bank Indonesia',
          note: 'Suku bunga, injeksi likuiditas, GWM, dan pembelian SBN di pasar perdana sepanjang 2020',
        },
        {
          label: 'UU No. 2 Tahun 2020',
          href: 'https://peraturan.bpk.go.id/Details/137323/uu-no-2-tahun-2020',
          source: 'JDIH BPK',
          note: 'Penetapan Perppu Nomor 1 Tahun 2020, termasuk Pasal 16 dan Pasal 28',
        },
        {
          label: 'UU No. 9 Tahun 2016 tentang Pencegahan dan Penanganan Krisis Sistem Keuangan',
          href: 'https://peraturan.bpk.go.id/Details/37298/uu-no-9-tahun-2016',
          source: 'JDIH BPK',
          note: 'Status perubahan oleh Perppu Nomor 1 Tahun 2020',
        },
        {
          label: 'GDP growth (annual %)',
          href: 'https://api.worldbank.org/v2/country/IDN;USA;WLD;THA;KOR;MYS;PHL;CHN;IND;VNM;JPN;EMU/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=1000&date=1990:2025',
          source: 'World Bank, API v2',
          note: 'Pertumbuhan 2020 di dua belas perekonomian',
        },
        {
          label: 'Inflation, consumer prices (annual %)',
          href: 'https://api.worldbank.org/v2/country/IDN;USA/indicator/FP.CPI.TOTL.ZG?format=json&per_page=200&date=1990:2025',
          source: 'World Bank, API v2',
          note: 'Inflasi 1998, 2009, dan 2020',
        },
        {
          label: 'Official exchange rate (LCU per US$, period average)',
          href: 'https://api.worldbank.org/v2/country/IDN/indicator/PA.NUS.FCRF?format=json&per_page=100&date=1985:2025',
          source: 'World Bank, API v2',
          note: 'Kurs rata-rata tahunan 2008, 2009, 2019, dan 2020',
        },
      ),
    ],
  ),
];
