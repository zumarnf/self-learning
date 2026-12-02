import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Teori dan Aliran Pemikiran Ekonomi — Chapter 9, three lessons.
 *
 * Economic thought in Indonesia, read only from official documents: Hatta and the cooperative, the cooperative before
 * the Constitutional Court, and the debate over Pasal 33 in the 1999 to 2002 amendments with Mubyarto's ekonomi
 * Pancasila. Hatta's own books are still under copyright, so his words come only where the Constitutional Court quoted
 * them in its rulings of 2004 (case 001-021-022/PUU-I/2003) and 2014 (case 28/PUU-XI/2013). The original Elucidation
 * of the 1945 Constitution is a state document and is quoted from three official copies whose wording differs.
 *
 * Pengantar Ekonomi lesson 2.6 already gives the five paragraphs of Pasal 33 and the electricity ruling of 2004, and
 * twice promises that this chapter covers the thinkers behind paragraph 1; this chapter keeps that promise and does not
 * retell the electricity case.
 *
 * Sources: the Elucidation from JDIH Kemenkeu and mkri.id, the Fourth Amendment, the MK rulings and the 2014 hearing
 * record, the MK's Naskah Komprehensif Book VII on the economic chapter of the amendments, the BI heritage book on
 * Kediri for Hatta and the first state bank, UU 59/2024 (RPJPN) for the cooperative target, the JDIH BPK abstract of
 * Inpres 9/2025, and MK news on case 399/PUU-XXIV/2026. The Ministry of Cooperatives and the Perpusnas presidential
 * library refuse automated readers and are not used. plans/jalur-ekonomi/hitung/teori9.py checks every quotation and
 * recomputes every number.
 */
export const lessons: LessonDraft[] = [
  written(
    'hatta-dan-koperasi',
    'Hatta dan Koperasi',
    11,
    'Kalimat Penjelasan UUD 1945 bahwa bangun perusahaan yang sesuai dengan Pasal 33 ialah koperasi, tiga salinan resmi yang redaksinya berbeda, pandangan Mohammad Hatta tentang koperasi, asas kekeluargaan, dan modal asing sebagaimana dikutip Mahkamah Konstitusi, peran Hatta dalam berdirinya bank negara pertama, serta sasaran volume usaha koperasi dalam RPJPN 2025 sampai 2045.',
    [
      p(
        'Menurut lampiran Undang-Undang RPJPN 2025 sampai 2045, volume usaha koperasi Indonesia pada 2019 hanya 1,07 persen dari PDB. Sasarannya pada 2045 adalah 5,0 persen. Padahal lebih dari tujuh puluh tahun sebelumnya, Penjelasan UUD 1945 sudah menyebut koperasi sebagai bangun perusahaan yang paling sesuai dengan susunan perekonomian Indonesia. Tokoh yang paling dikaitkan dengan gagasan itu adalah Mohammad Hatta, yang oleh Mahkamah Konstitusi disebut Bapak Koperasi Indonesia.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Buku-buku Hatta belum bebas hak cipta, jadi kata-katanya hanya diambil dari kutipan Mahkamah Konstitusi dalam putusan perkara 001-021-022/PUU-I/2003 dan risalah pengucapan putusan perkara 28/PUU-XI/2013. Penjelasan UUD 1945 dibaca dari salinan JDIH Kementerian Keuangan dan situs Mahkamah Konstitusi. Peran Hatta dalam berdirinya bank negara berasal dari buku Seri Sejarah dan Heritage Bank Indonesia tentang Kediri, dan sasaran koperasi dari lampiran Undang-Undang Nomor 59 Tahun 2024. Situs Kementerian Koperasi dan Kepustakaan Presiden Perpusnas menolak pembaca otomatis, jadi tidak dipakai.',
      ),

      terms(
        {
          term: 'koperasi (cooperative)',
          meaning:
            'Menurut Undang-Undang Nomor 25 Tahun 1992, badan usaha yang beranggotakan orang seorang atau badan hukum koperasi, yang kegiatannya berlandaskan prinsip koperasi dan sekaligus gerakan ekonomi rakyat berdasar asas kekeluargaan. Contohnya koperasi simpan pinjam yang dimiliki dan dijalankan para anggotanya sendiri.',
        },
        {
          term: 'asas kekeluargaan',
          meaning:
            'Dasar susunan perekonomian dalam Pasal 33 ayat (1) UUD 1945. Menurut kutipan Hatta dalam putusan Mahkamah Konstitusi 2014, istilah ini berasal dari Taman Siswa, untuk menunjukkan guru dan murid yang hidup bersama seperti satu keluarga. Contohnya anggota koperasi yang saling membantu seperti saudara.',
        },
        {
          term: 'Penjelasan UUD 1945',
          meaning:
            'Bagian yang menyertai UUD 1945 sebelum diubah dan menerangkan maksud pasal-pasalnya. Sejak Perubahan Keempat tahun 2002, UUD 1945 hanya terdiri atas Pembukaan dan pasal-pasal. Contohnya Penjelasan Pasal 33 yang menyebut koperasi.',
        },
        {
          term: 'demokrasi ekonomi',
          meaning:
            'Menurut Penjelasan Pasal 33, produksi dikerjakan oleh semua, untuk semua, di bawah pimpinan atau penilikan anggota masyarakat, dengan kemakmuran masyarakat yang diutamakan. Sejak 2002 istilah ini masuk ke batang tubuh lewat Pasal 33 ayat (4). Contohnya usaha yang dimiliki dan diawasi banyak orang, bukan satu pemilik.',
        },
        {
          term: 'individualita',
          meaning:
            'Istilah Hatta yang dikutip Mahkamah Konstitusi untuk anggota koperasi yang insaf akan harga dirinya dan giat membela koperasinya, berbeda dari individualisme yang mendahulukan kepentingan diri sendiri. Contohnya anggota yang aktif dalam rapat anggota tahunan.',
        },
      ),

      h2('1. Bangun perusahaan yang sesuai ialah koperasi'),
      p(
        'Sub-bab 2.6 Pengantar Ekonomi sudah membahas kelima ayat Pasal 33 dan menjanjikan bahwa pemikiran di balik ayat (1) dibahas di kategori ini. Ayat itu berbunyi, perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan. Maksudnya diterangkan dalam Penjelasan UUD 1945.',
      ),
      code(
        'text',
        `
        "Dalam pasal 33 tercantum dasar demokrasi ekonomi, produksi dikerjakan
        oleh semua, untuk semua di bawah pimpinan atau penilikan anggauta-anggauta
        masyarakat. Kemakmuran masyarakatlah yang diutamakan bukan kemakmuran
        orang-seorang. Sebab itu perekonomian disusun sebagai usaha bersama
        berdasar atas usaha kekeluargaan. Bangun perusahaan yang sesuai dengan
        itu ialah koperasi."
        `,
        {
          caption:
            'Penjelasan Pasal 33 UUD 1945 sebelum perubahan, salinan JDIH Kementerian Keuangan. Ejaan sesuai salinan itu.',
        },
      ),
      p(
        'Penjelasan yang sama melanjutkan bahwa cabang produksi yang penting bagi negara dan yang menguasai hidup orang banyak harus dikuasai negara, karena kalau tidak, tampuk produksi jatuh ke tangan orang seorang yang berkuasa dan rakyat yang banyak ditindasnya. Hanya perusahaan yang tidak menguasai hajat hidup orang banyak boleh di tangan orang seorang. Jadi Penjelasan membagi perekonomian menjadi tiga, yaitu koperasi sebagai bentuk usaha yang paling sesuai, negara untuk cabang produksi yang penting, dan usaha perorangan untuk sisanya.',
      ),
      table(
        ['Salinan resmi', 'Dasar perekonomian', 'Kalimat sesudah koperasi'],
        [
          [
            'JDIH Kementerian Keuangan',
            'berdasar atas usaha kekeluargaan',
            'Perekonomian berdasar atas demokrasi, kemakmuran bagi segala orang',
          ],
          [
            'Naskah asli di situs Mahkamah Konstitusi',
            'berdasar atas asas kekeluargaan',
            'Perekonomian berdasar atas demokrasi ekonomi, kemakmuran bagi semua orang!',
          ],
          [
            'Kutipan dalam putusan Mahkamah Konstitusi 2014',
            'berdasarkan asas kekeluargaan',
            'Tidak dikutip',
          ],
        ],
        'Perbandingan redaksi Penjelasan Pasal 33 dalam tiga salinan resmi, disusun penulis materi ini.',
      ),
      p(
        'Ketiga salinan sepakat tentang isinya, tetapi kata-katanya berbeda, misalnya usaha kekeluargaan dan asas kekeluargaan. Salinan di situs Mahkamah Konstitusi juga memuat salah ketik seperti tercanturn dan ekonomti. Naskah terbitan pertamanya tidak tersedia di sumber yang dipakai materi ini, jadi tidak bisa dipastikan salinan mana yang paling setia. Karena itu, kutipan Penjelasan sebaiknya selalu disebut bersama salinan yang dipakai.',
      ),

      h2('2. Koperasi menurut Hatta'),
      p(
        'Dalam putusan perkara 28/PUU-XI/2013 yang diucapkan 28 Mei 2014, Mahkamah Konstitusi mengutip Mohammad Hatta sebagai Bapak Koperasi Indonesia, dari buku Kumpulan Pidato II. Menurut kutipan itu, asas kekeluargaan adalah koperasi. Istilahnya berasal dari Taman Siswa, untuk menunjukkan bagaimana guru dan murid yang tinggal bersama hidup sebagai satu keluarga, dan begitulah seharusnya corak koperasi Indonesia. Anggota dididik menjadi orang yang punya individualita, insaf akan harga dirinya, dan karena itu kuat membela koperasinya.',
      ),
      code(
        'text',
        `
        "Koperasi punya disiplin dan dinamik sendiri. Sandarannya adalah orang,
        bukan uang! Koperasi adalah merupakan kumpulan dari pada manusia,
        sedangkan uang faktor kedua. Sedang PT adalah merupakan kumpulan modal."
        `,
        {
          caption:
            'Hatta dalam buku Bung Hatta Menjawab, dikutip Mahkamah Konstitusi dalam risalah pengucapan putusan perkara 28/PUU-XI/2013, 28 Mei 2014.',
        },
      ),
      p(
        'Kalimat ini menjelaskan bedanya koperasi dengan perusahaan dalam sub-bab 8.2. Menurut Hatta, perseroan terbatas adalah kumpulan modal. Koperasi adalah kumpulan manusia, dengan uang sebagai faktor kedua. Sub-bab 9.2 menunjukkan bagaimana Mahkamah memakai gagasan ini untuk membatalkan sebuah undang-undang.',
      ),

      h2('3. Hatta tentang negara dan modal asing'),
      p(
        'Hatta tidak hanya berbicara tentang koperasi. Dalam putusan perkara 001-021-022/PUU-I/2003 tentang ketenagalistrikan, Mahkamah mengutip Hatta dari Kumpulan Pidato II tentang arti dikuasai oleh negara. Menurut kutipan itu, cita-cita Pasal 33 ialah produksi yang besar-besar sedapat-dapatnya dilaksanakan pemerintah dengan bantuan kapital pinjaman luar negeri. Bila siasat itu tidak berhasil, pengusaha asing perlu diberi kesempatan menanamkan modalnya di Indonesia dengan syarat yang ditentukan pemerintah.',
      ),
      p(
        'Jadi Hatta bukan penolak modal asing. Urutannya jelas, yaitu tenaga dan kapital nasional lebih dulu, lalu pinjaman asing, lalu penanaman modal asing dengan syarat dari pemerintah Indonesia sendiri. Menurut putusan itu, tafsiran Hatta tersebut diadopsi Seminar Penjabaran Pasal 33 UUD 1945 tahun 1977 di Jakarta. Pemohon dalam perkara yang sama juga mengutip tulisan Hatta tahun 1977 bahwa pemerintah membangun dari atas hal-hal yang besar seperti tenaga listrik dan persediaan air minum, yang dalam bahasa Inggris disebut public utilities.',
      ),
      p(
        'Hatta juga ikut membangun lembaga keuangan pertama Republik. Menurut buku Seri Sejarah dan Heritage Bank Indonesia tentang Kediri, R.M. Margono Djojohadikoesoemo menyampaikan gagasan mendirikan bank umum sekaligus bank sirkulasi kepada Wakil Presiden Mohammad Hatta, yang lalu menandatangani surat kuasa pemerintah untuk Margono. Jajasan Poesat Bank Indonesia berdiri pada 19 Oktober 1945 dan diketuai Hatta. Bank Negara Indonesia, yang menjalankan peran bank sentral atau sirkulasi milik Indonesia, diresmikan Wakil Presiden Hatta pada 17 Agustus 1946 di Yogyakarta.',
      ),

      h2('Coba sendiri'),
      p(
        'Menurut lampiran RPJPN, rasio volume usaha koperasi terhadap PDB yang menjadi titik awal adalah 1,1 persen dan sasarannya pada 2045 adalah 5,0 persen. Misalkan PDB nominal tumbuh 8 persen setahun selama 20 tahun. Berapa kali volume usaha koperasi harus bertambah, dan berapa pertumbuhan tahunannya?',
      ),
      code(
        'text',
        `
        Rasio naik menjadi            5,0 ÷ 1,1 = 4,5455 kali
        PDB nominal naik menjadi      1,08 pangkat 20 = 4,6610 kali
        Volume koperasi naik menjadi  5,0 ÷ 1,1 × 1,08 pangkat 20 = 21,1862 kali

        21,1862 pangkat (1 ÷ 20) = 1,1649, jadi sekitar 16,49 persen setahun
        `,
        {
          caption:
            'Jawaban Coba sendiri. Pertumbuhan PDB 8 persen adalah anggapan penulis materi ini.',
        },
      ),
      p(
        'Dengan anggapan itu, volume usaha koperasi harus tumbuh sekitar dua kali lebih cepat daripada PDB setiap tahun selama dua puluh tahun. Perkaliannya memakai angka yang belum dibulatkan, karena 4,5455 dikali 4,6610 memberi 21,1866, sedikit berbeda. Cara menghitungnya sama dengan kredit dan PDB di sub-bab 6.2, yaitu kenaikan rasio dikalikan kenaikan PDB.',
      ),

      h2('Rangkuman'),
      ul(
        'Penjelasan Pasal 33 UUD 1945 menyebut koperasi sebagai bangun perusahaan yang sesuai dengan usaha bersama berdasar asas kekeluargaan.',
        'Tiga salinan resmi Penjelasan sepakat tentang isinya tetapi berbeda redaksinya, jadi kutipan sebaiknya disebut bersama salinannya.',
        'Menurut kutipan Mahkamah Konstitusi, Hatta menyebut sandaran koperasi adalah orang, bukan uang, dan istilah asas kekeluargaan berasal dari Taman Siswa.',
        'Hatta menerima modal asing sebagai jalan terakhir dengan syarat dari pemerintah, dan ikut mendirikan bank negara pertama.',
        'RPJPN menargetkan volume usaha koperasi naik dari 1,1 menjadi 5,0 persen PDB pada 2045.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Lampiran Undang-Undang Nomor 59 Tahun 2024 tentang RPJPN 2025 sampai 2045 memuat gambaran koperasi sekarang. UMKM mencapai 99,99 persen dari seluruh pelaku usaha dan menyerap 96,92 persen tenaga kerja pada 2019, dengan sumbangan 60,51 persen terhadap PDB. Pada tahun yang sama, volume usaha koperasi hanya 1,07 persen dari PDB.',
      ),
      table(
        ['Ukuran', 'Angka', 'Keterangan'],
        [
          ['Proporsi UMKM dari seluruh pelaku usaha', '99,99 persen', 'Tahun 2019'],
          ['Tenaga kerja yang diserap UMKM', '96,92 persen', 'Tahun 2019'],
          ['Sumbangan UMKM terhadap PDB', '60,51 persen', 'Tahun 2019'],
          ['Volume usaha koperasi terhadap PDB', '1,07 persen', 'Tahun 2019'],
          ['Rasio volume usaha koperasi, titik awal', '1,1 persen', 'Proyeksi target tahun 2025'],
          ['Rasio volume usaha koperasi, sasaran', '5,0 persen', 'Tahun 2045'],
        ],
        'Dari lampiran Undang-Undang Nomor 59 Tahun 2024, bagian permasalahan dan Tabel 4.2.2.',
      ),
      p(
        'Lampiran itu menyebut beberapa tantangan, antara lain rendahnya kapasitas pengelolaan dan rendahnya jumlah koperasi yang bergerak di sektor riil. Catatan di bawah Tabel 4.2.2 menyebut angka titik awal 2025 adalah proyeksi target, bukan data yang sudah terjadi. Jadi jarak antara cita-cita Penjelasan UUD 1945 dan kenyataan masih jauh, dan pemerintah sendiri mencatatnya dalam rencana jangka panjang.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pemikiran Hatta sering disederhanakan dari dua arah yang berlawanan.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Hatta menolak modal asing"',
            'Ia membela ekonomi rakyat',
            'Menurut kutipan Mahkamah Konstitusi 2004, Hatta menerima pinjaman asing dan penanaman modal asing dengan syarat dari pemerintah bila kapital nasional tidak cukup',
          ],
          [
            '"UUD 1945 mewajibkan semua usaha berbentuk koperasi"',
            'Penjelasan menyebut koperasi',
            'Penjelasan juga menyebut cabang produksi penting dikuasai negara dan usaha lain boleh di tangan orang seorang',
          ],
          [
            '"Penjelasan UUD 1945 masih bagian dari UUD"',
            'Penjelasan sering dikutip',
            'Sejak Perubahan Keempat 2002, UUD 1945 terdiri atas Pembukaan dan pasal-pasal. Mahkamah tetap mengutipnya sebagai dokumen penting untuk memahami maksud pembentuknya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan saat mengutip sumber sejarah biasanya terjadi pada salinan dan jalur kutipannya.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengutip Penjelasan tanpa menyebut salinannya',
            'Semua salinan dianggap sama',
            'Salinan Kemenkeu menulis usaha kekeluargaan, salinan Mahkamah Konstitusi menulis asas kekeluargaan',
          ],
          [
            'Menyebut kutipan Hatta seolah dibaca langsung dari bukunya',
            'Judul bukunya disebut',
            'Materi ini membacanya dari kutipan Mahkamah Konstitusi, jadi sumbernya adalah putusan itu',
          ],
          [
            'Membaca titik awal 1,1 persen sebagai data 2025',
            'Angkanya ada di tabel',
            'Catatan tabel RPJPN menyebutnya proyeksi target. Data yang sudah terjadi adalah 1,07 persen pada 2019',
          ],
        ],
      ),

      references(
        {
          label: 'Penjelasan Undang-Undang Dasar Negara Indonesia',
          href: 'https://jdih.kemenkeu.go.id/api/download/fulltext/1945/uudtahun~1945uudpenj.htm',
          source: 'JDIH Kementerian Keuangan',
          note: 'Penjelasan Pasal 33 sebelum perubahan',
        },
        {
          label: 'Undang-Undang Dasar Negara Republik Indonesia 1945',
          href: 'https://www.mkri.id/public/content/infoumum/regulation/pdf/UUD45%20ASLI.pdf',
          source: 'Mahkamah Konstitusi, naskah asli dengan Penjelasan',
          note: 'Pasal 33 dan Penjelasannya',
        },
        {
          label: 'Risalah Sidang',
          href: 'https://www.mkri.id/public/content/persidangan/risalah/risalah_sidang_6398_Putusan%20Perkara%20Nomor%2028,%2060,%2065%20PUU%20XI.2013%20dan%2022%20PUU.XII.2014%20tanggal%2028%20Mei%202014.pdf',
          source:
            'Mahkamah Konstitusi, pengucapan putusan perkara 28/PUU-XI/2013 dan lainnya, 28 Mei 2014',
          note: 'Kutipan Hatta tentang asas kekeluargaan dan koperasi',
        },
        {
          label: 'Putusan Perkara Nomor 001-021-022/PUU-I/2003',
          href: 'https://www.mkri.id/public/content/persidangan/putusan/Putusan001PUUI2003.pdf',
          source: 'Mahkamah Konstitusi',
          note: 'Kutipan Hatta tentang dikuasai oleh negara dan modal asing',
        },
        {
          label:
            'Membangun Kemakmuran di Pedalaman, Bank Indonesia dalam Perkembangan Ekonomi Kediri',
          href: 'https://www.bi.go.id/id/bi-institute/publikasi/Documents/Buku_Seri_Sejarah_Heritage_KPw_BI_Kediri.pdf',
          source: 'Bank Indonesia Institute, Seri Buku Sejarah dan Heritage, 2022',
          note: 'Hatta, Jajasan Poesat Bank Indonesia, dan Bank Negara Indonesia',
        },
        {
          label:
            'UU No. 59 Tahun 2024 tentang Rencana Pembangunan Jangka Panjang Nasional Tahun 2025-2045',
          href: 'https://peraturan.bpk.go.id/Details/299728/uu-no-59-tahun-2024',
          source: 'JDIH BPK',
          note: 'Lampiran, volume usaha koperasi dan Tabel 4.2.2',
        },
      ),
    ],
  ),

  written(
    'koperasi-di-mahkamah-konstitusi',
    'Koperasi di Mahkamah Konstitusi',
    10,
    'Pembatalan seluruh Undang-Undang Nomor 17 Tahun 2012 tentang Perkoperasian oleh Mahkamah Konstitusi pada 28 Mei 2014, perbandingan definisi koperasi dalam undang-undang 1958, 1965, 1967, 1992, dan 2012, alasan Mahkamah tentang badan hukum, sertifikat modal, dan modal sosial, berlakunya kembali Undang-Undang Nomor 25 Tahun 1992, serta pengujian dasar hukum Koperasi Desa Merah Putih yang masih berjalan pada 2026.',
    [
      p(
        'Pada 28 Mei 2014, Mahkamah Konstitusi membatalkan seluruh Undang-Undang Nomor 17 Tahun 2012 tentang Perkoperasian, padahal para pemohon hanya menguji sebagian pasalnya. Supaya tidak ada kekosongan hukum, Mahkamah memberlakukan kembali undang-undang lama, Undang-Undang Nomor 25 Tahun 1992. Undang-undang lama itu pula yang pada 2026 ikut diuji dalam perkara tentang Koperasi Desa Merah Putih. Bagaimana sebuah pasal tentang asas kekeluargaan bisa membatalkan satu undang-undang utuh?',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Pertimbangan dan amar putusan perkara 28/PUU-XI/2013 dibaca dari risalah sidang pengucapan putusannya di situs Mahkamah Konstitusi. Program Koperasi Desa Merah Putih dibaca dari abstrak Instruksi Presiden Nomor 9 Tahun 2025 di JDIH BPK, dan perkara 399/PUU-XXIV/2026 dari berita resmi Mahkamah Konstitusi. Sub-bab 2.6 Pengantar Ekonomi sudah membahas putusan ketenagalistrikan 2004, jadi putusan itu tidak diceritakan ulang.',
      ),

      terms(
        {
          term: 'pengujian undang-undang (judicial review)',
          meaning:
            'Pemeriksaan oleh Mahkamah Konstitusi apakah sebuah undang-undang bertentangan dengan UUD 1945. Perkaranya diberi kode PUU. Contohnya perkara 28/PUU-XI/2013 tentang Undang-Undang Perkoperasian.',
        },
        {
          term: 'amar putusan',
          meaning:
            'Bagian putusan yang memuat apa yang diputuskan Mahkamah, misalnya mengabulkan permohonan dan menyatakan undang-undang tidak mempunyai kekuatan hukum mengikat. Contohnya amar putusan 28 Mei 2014.',
        },
        {
          term: 'sertifikat modal koperasi',
          meaning:
            'Menurut Undang-Undang Nomor 17 Tahun 2012, bagian modal koperasi yang wajib dibeli anggota di samping setoran pokok. Mahkamah menilai kewajiban ini menggeser koperasi ke arah kumpulan modal. Contohnya anggota yang wajib menambah sertifikat modal ketika koperasi merugi.',
        },
        {
          term: 'modal sosial (social capital)',
          meaning:
            'Menurut keterangan ahli yang dikutip Mahkamah, modal yang berisi saling percaya, pranata sosial, dan jaringan sosial. Mahkamah menyebutnya jati diri koperasi. Contohnya anggota yang saling meminjamkan karena saling kenal dan percaya.',
        },
        {
          term: 'Koperasi Desa atau Kelurahan Merah Putih',
          meaning:
            'Program pemerintah untuk mendirikan, mengembangkan, dan merevitalisasi 80.000 koperasi desa dan kelurahan, menurut abstrak Instruksi Presiden Nomor 9 Tahun 2025. Contohnya koperasi yang dibentuk di setiap desa dengan dukungan anggaran negara dan daerah.',
        },
      ),

      h2('1. Lima undang-undang, lima definisi'),
      p(
        'Menurut Mahkamah, definisi dalam undang-undang memuat filosofi dari hal yang diaturnya, sehingga posisinya penting walaupun tidak berisi norma. Mahkamah lalu membandingkan definisi koperasi dalam undang-undang yang pernah berlaku.',
      ),
      table(
        ['Undang-undang', 'Koperasi didefinisikan sebagai'],
        [
          [
            'Nomor 79 Tahun 1958',
            'Perkumpulan yang beranggotakan orang-orang atau badan hukum yang tidak merupakan konsentrasi modal',
          ],
          [
            'Nomor 14 Tahun 1965',
            'Organisasi ekonomi dan alat Revolusi, wahana menuju Sosialisme Indonesia berdasarkan Pancasila',
          ],
          [
            'Nomor 12 Tahun 1967',
            'Organisasi ekonomi rakyat yang berwatak sosial, sebagai usaha bersama berdasar asas kekeluargaan',
          ],
          [
            'Nomor 25 Tahun 1992',
            'Badan usaha yang beranggotakan orang seorang atau badan hukum koperasi, sekaligus gerakan ekonomi rakyat',
          ],
          [
            'Nomor 17 Tahun 2012',
            'Badan hukum yang didirikan orang perseorangan atau badan hukum koperasi, dengan pemisahan kekayaan anggota sebagai modal',
          ],
        ],
        'Diringkas dari kutipan Mahkamah Konstitusi dalam risalah pengucapan putusan perkara 28/PUU-XI/2013.',
      ),
      p(
        'Menurut Mahkamah, undang-undang sebelum 2012 menonjolkan siapa koperasi itu, yaitu perkumpulan, organisasi ekonomi, atau badan usaha sebagai pelaku ekonomi. Undang-undang 2012 menyebutnya badan hukum, rumusan yang menurut Mahkamah tidak mengandung pengertian substantif koperasi sebagai bangun perusahaan yang khas menurut Pasal 33 ayat (1) dan Penjelasannya. Definisi 1965 memperlihatkan bahwa koperasi pernah dirumuskan sebagai alat Revolusi.',
      ),

      h2('2. Sertifikat modal dan modal sosial'),
      p(
        'Bagian yang paling menentukan adalah permodalan. Undang-undang 2012 mewajibkan anggota membeli sertifikat modal koperasi. Menurut Mahkamah, ketentuan itu tidak sesuai dengan prinsip koperasi yang sukarela dan terbuka, karena modal materiil telah menjadi hal utama dalam berkoperasi. Orientasi koperasi bergeser ke arah kumpulan modal, sehingga mengingkari jati diri koperasi sebagai perkumpulan orang dengan usaha bersama sebagai modal utamanya.',
      ),
      p(
        'Mahkamah mengutip keterangan ahli bahwa modal sosial berisi saling percaya, pranata sosial, dan jaringan sosial, dan menyebut konsep inilah jati diri koperasi, cocok dengan tradisi gotong royong. Pranata sosial adalah institusi dalam bahasa North di sub-bab 8.2. Mahkamah juga khawatir skema permodalan itu membuat modal koperasi sebagian besar dimiliki satu atau beberapa anggota, sehingga pemegang sertifikat modal terbesar berpengaruh kuat walaupun sertifikat itu bukan dasar hak suara, apalagi tidak ada batas maksimal sertifikat modal.',
      ),
      p(
        'Mahkamah menyimpulkan koperasi menurut undang-undang 2012 menjadi sama dan tidak berbeda dengan perseroan terbatas, sehingga kehilangan ruh konstitusionalnya. Karena pasal-pasal yang diuji adalah jantung undang-undang itu, seluruh undang-undang dinyatakan bertentangan dengan UUD 1945 dan tidak mempunyai kekuatan hukum mengikat. Untuk menghindari kekosongan hukum, Undang-Undang Nomor 25 Tahun 1992 berlaku untuk sementara waktu sampai terbentuk undang-undang pengganti.',
      ),

      h2('3. Anggota sebagai pemegang kedaulatan'),
      p(
        'Di luar definisi dan modal, Mahkamah menguji tiga hal lain. Pertama, undang-undang 2012 memberi pengawas tugas mengusulkan pengurus, kewenangan menerima dan menolak anggota baru, memberhentikan anggota, dan memberhentikan pengurus untuk sementara. Menurut Mahkamah, koperasi adalah pelaku dalam sistem ekonomi yang berkarakter demokrasi, sehingga anggota adalah pemegang kedaulatan dalam koperasi, dengan hak memilih dan dipilih lewat rapat anggota tahunan. Kewenangan pengawas yang seluas itu dinilai bertentangan dengan nilai demokrasi dan persamaan yang dinyatakan undang-undang itu sendiri.',
      ),
      p(
        'Kedua, undang-undang 2012 membolehkan pengurus dipilih dari luar anggota. Mahkamah menilai ketentuan itu menghalangi hak anggota untuk memilih dan dipilih. Bila alasannya adalah koperasi yang lebih profesional, menurut Mahkamah yang harus dibangun adalah anggotanya supaya menjadi tenaga profesional. Tenaga profesional dari luar tetap boleh, asalkan direkrut sebagai karyawan, bukan pengurus.',
      ),
      p(
        'Ketiga, undang-undang 2012 membagi koperasi menjadi empat jenis, yaitu konsumen, produsen, jasa, dan simpan pinjam, dan setiap koperasi harus memilih satu. Menurut Mahkamah, pembatasan itu memasung kreativitas koperasi dan tidak sesuai dengan kenyataan, karena banyak koperasi serba usaha justru berhasil. Koperasi kecil di pedesaan, tulis Mahkamah, tidak mungkin didirikan hanya dengan satu jenis usaha karena keterbatasan modal, pengurus, dan anggota.',
      ),
      table(
        ['Ketentuan undang-undang 2012', 'Alasan Mahkamah'],
        [
          [
            'Pengertian koperasi sebagai badan hukum',
            'Tidak memuat pengertian substantif koperasi menurut Pasal 33 ayat (1) dan Penjelasannya',
          ],
          [
            'Kewenangan luas pengawas',
            'Anggota adalah pemegang kedaulatan dengan hak memilih dan dipilih',
          ],
          ['Pengurus dari luar anggota', 'Menghalangi hak anggota untuk memilih dan dipilih'],
          ['Kewajiban membeli sertifikat modal', 'Menggeser koperasi ke arah kumpulan modal'],
          [
            'Empat jenis koperasi',
            'Memasung kreativitas dan tidak sesuai dengan koperasi serba usaha yang berhasil',
          ],
        ],
        'Diringkas dari risalah pengucapan putusan perkara 28/PUU-XI/2013, 28 Mei 2014.',
      ),

      h2('Coba sendiri'),
      p(
        'Sebuah koperasi punya 100 anggota yang masing-masing menyetor simpanan pokok Rp100.000. Satu anggota membeli sertifikat modal Rp90.000.000, sedangkan anggota lain tidak membeli. Berapa porsi modal anggota itu, dan berapa porsi suaranya bila setiap anggota punya satu suara?',
      ),
      code(
        'text',
        `
        Simpanan pokok seluruh anggota   100 × 100.000 = 10.000.000
        Modal seluruhnya                  10.000.000 + 90.000.000 = 100.000.000
        Modal anggota itu                 100.000 + 90.000.000 = 90.100.000

        Porsi modal   90.100.000 ÷ 100.000.000 × 100 = 90,10 persen
        Porsi suara   1 ÷ 100 × 100 = 1,00 persen
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi penulis materi ini.' },
      ),
      p(
        'Satu anggota memegang 90,10 persen modal tetapi hanya 1,00 persen suara. Inilah yang dikhawatirkan Mahkamah, yaitu pengaruh pemegang modal besar atas arah koperasi walaupun hak suaranya tetap satu.',
      ),

      h2('Rangkuman'),
      ul(
        'Pada 28 Mei 2014 Mahkamah Konstitusi membatalkan seluruh Undang-Undang Nomor 17 Tahun 2012 tentang Perkoperasian dan memberlakukan kembali Undang-Undang Nomor 25 Tahun 1992 untuk sementara.',
        'Mahkamah menilai definisi koperasi sebagai badan hukum tidak memuat pengertian substantif koperasi menurut Pasal 33 ayat (1) dan Penjelasannya.',
        'Kewajiban membeli sertifikat modal dinilai menggeser koperasi ke arah kumpulan modal dan mengesampingkan modal sosial.',
        'Koperasi menurut undang-undang 2012 dinilai tidak berbeda dengan perseroan terbatas, sehingga kehilangan ruh konstitusionalnya.',
        'Pada 2026 dasar hukum Koperasi Desa Merah Putih sedang diuji di Mahkamah dalam perkara 399/PUU-XXIV/2026.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut abstrak di JDIH BPK, Instruksi Presiden Nomor 9 Tahun 2025 tentang Percepatan Pembentukan Koperasi Desa atau Kelurahan Merah Putih ditetapkan pada 27 Maret 2025. Pendanaan untuk percepatan pembentukan 80.000 koperasi itu dibebankan pada APBN, APBD, dan sumber lain yang sah dan tidak mengikat.',
      ),
      p(
        'Menurut berita resmi Mahkamah Konstitusi, Koalisi Gugat Koperasi Desa Merah Putih mengajukan perkara 399/PUU-XXIV/2026 yang menguji tiga undang-undang, yaitu Undang-Undang Desa, Undang-Undang Perkoperasian Nomor 25 Tahun 1992, dan Undang-Undang tentang Hubungan Keuangan antara Pemerintah Pusat dan Pemerintahan Daerah. Para pemohonnya adalah seorang kepala desa di Klaten, Yayasan Sajogyo Inti Utama, dan sebuah koperasi. Pada sidang kedua, Senin 16 November 2026, mereka mengurangi norma yang diuji dari 15 menjadi 4, termasuk Pasal 1 angka 1 Undang-Undang Perkoperasian, yaitu definisi koperasi.',
      ),
      table(
        ['Dalil pemohon menurut berita Mahkamah', 'Kaitannya dengan bab ini'],
        [
          [
            'Norma yang diuji mengesampingkan musyawarah desa dan kewenangan anggota menentukan arah usaha koperasi',
            'Menurut kutipan Hatta, anggota koperasi dididik menjadi orang yang insaf akan harga dirinya dan membela koperasinya',
          ],
          [
            'Desa dan koperasi seharusnya tumbuh dari kebutuhan masyarakat, bukan semata dibentuk untuk target program pemerintah',
            'Putusan 2014 menyebut prinsip koperasi bersifat sukarela dan terbuka',
          ],
          [
            'Pembiayaan program tidak boleh otomatis membebani keuangan dan aset desa',
            'Abstrak Instruksi Presiden menyebut pendanaan dari APBN, APBD, dan sumber lain yang sah',
          ],
        ],
        'Dalil pemohon diringkas dari berita Mahkamah Konstitusi tentang sidang 16 November 2026. Kolom kanan disusun penulis materi ini.',
      ),
      p(
        'Perkara ini belum diputus ketika materi ini ditulis, dan materi ini tidak menebak putusannya. Yang bisa dipelajari adalah bahwa pertanyaan tentang siapa yang menentukan arah koperasi, anggotanya atau pihak lain, masih menjadi perkara hukum sampai sekarang, dan para pemohon menyandarkan dalilnya pada prinsip demokrasi ekonomi.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Putusan Mahkamah Konstitusi sering dibaca dari judul beritanya saja.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Mahkamah hanya membatalkan pasal yang diminta"',
            'Pemohon hanya menguji pasal tertentu',
            'Mahkamah membatalkan seluruh Undang-Undang Nomor 17 Tahun 2012 karena pasal yang diuji adalah jantungnya',
          ],
          [
            '"Sesudah 2014 Indonesia tidak punya undang-undang koperasi"',
            'Undang-undangnya dibatalkan',
            'Mahkamah memberlakukan kembali Undang-Undang Nomor 25 Tahun 1992 untuk sementara waktu',
          ],
          [
            '"Mahkamah menolak modal dalam koperasi"',
            'Sertifikat modal dibatalkan',
            'Mahkamah menyebut modal materiil dan finansial penting, tetapi harus berkelindan dengan usaha bersama berdasar asas kekeluargaan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan saat membaca perkara di Mahkamah Konstitusi biasanya terjadi pada status dan nomornya.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap perkara yang sedang disidangkan sudah diputus',
            'Beritanya membahas dalil secara rinci',
            'Sidang 16 November 2026 adalah pemeriksaan perbaikan permohonan, bukan putusan',
          ],
          [
            'Menyamakan nomor perkara dengan nomor undang-undang',
            'Keduanya berisi angka dan tahun',
            'Perkara 28/PUU-XI/2013 menguji Undang-Undang Nomor 17 Tahun 2012, jadi tahun pada nomor perkara bukan tahun undang-undangnya',
          ],
          [
            'Membaca porsi modal sebagai porsi suara',
            'Modal besar biasanya dianggap berarti pengaruh besar',
            'Dalam contoh setiap anggota punya satu suara, sehingga 90,10 persen modal hanya memberi 1,00 persen suara',
          ],
        ],
      ),

      references(
        {
          label: 'Risalah Sidang',
          href: 'https://www.mkri.id/public/content/persidangan/risalah/risalah_sidang_6398_Putusan%20Perkara%20Nomor%2028,%2060,%2065%20PUU%20XI.2013%20dan%2022%20PUU.XII.2014%20tanggal%2028%20Mei%202014.pdf',
          source:
            'Mahkamah Konstitusi, pengucapan putusan perkara 28/PUU-XI/2013 dan lainnya, 28 Mei 2014',
          note: 'Definisi koperasi, sertifikat modal, modal sosial, dan amar putusan',
        },
        {
          label: 'Inpres No. 9 Tahun 2025',
          href: 'https://peraturan.bpk.go.id/Details/316750/inpres-no-9-tahun-2025-percepatan-pembentukan-koperasi-desakelurahan-merah-putih',
          source: 'JDIH BPK',
          note: 'Abstrak, tanggal penetapan, dan pendanaan 80.000 koperasi',
        },
        {
          label: 'Koalisi Kopdes Merah Putih Perbaiki Permohonan',
          href: 'https://www.mkri.id/berita/koalisi-kopdes-merah-putih-perbaiki-permohonan-26158',
          source: 'Mahkamah Konstitusi, berita sidang 16 November 2026',
          note: 'Perkara 399/PUU-XXIV/2026',
        },
      ),
    ],
  ),

  written(
    'perdebatan-pasal-33-dan-ekonomi-pancasila',
    'Perdebatan Pasal 33 dan Ekonomi Pancasila',
    10,
    'Perdebatan Tim Ahli Bidang Ekonomi MPR tentang Pasal 33 pada 2001 menurut Naskah Komprehensif terbitan Mahkamah Konstitusi, dua kubu yang berbeda pendapat, pandangan Mubyarto tentang pasar dan negara serta ekonomi Pancasila, pengunduran dirinya, hasil Perubahan Keempat tahun 2002 dengan ayat (4) dan (5) yang baru, dan penghapusan Penjelasan UUD 1945 yang tetap dikutip Mahkamah sesudahnya.',
    [
      p(
        'Pada rapat Panitia Ad Hoc I Badan Pekerja MPR tanggal 16 Mei 2001, ketua Tim Ahli Bidang Ekonomi, Prof. Dr. Mubyarto, mengundurkan diri dari posisinya. Tim yang ia pimpin terbelah dua tentang satu pasal, yaitu Pasal 33. Satu kubu ingin merombaknya, kubu lain ingin mempertahankannya. Perdebatan ini menentukan bunyi pasal ekonomi dalam UUD 1945 yang berlaku sampai sekarang.',
      ),
      callout(
        'info',
        'Sumber dalam sub-bab ini',
        'Jalannya perdebatan dibaca dari Naskah Komprehensif Perubahan UUD 1945 Buku VII tentang Keuangan, Perekonomian Nasional, dan Kesejahteraan Sosial, edisi revisi terbitan Sekretariat Jenderal dan Kepaniteraan Mahkamah Konstitusi, yang disusun dari risalah resmi rapat MPR. Hasil perubahan dibaca dari naskah Perubahan Keempat UUD 1945. Bunyi kelima ayat Pasal 33 sudah dibahas di sub-bab 2.6 Pengantar Ekonomi.',
      ),

      terms(
        {
          term: 'Perubahan UUD 1945',
          meaning:
            'Empat kali perubahan UUD 1945 oleh MPR pada 1999 sampai 2002. Pasal 33 diubah pada Perubahan Keempat, yang diputuskan 10 Agustus 2002. Contohnya penambahan ayat (4) dan (5) Pasal 33.',
        },
        {
          term: 'Panitia Ad Hoc I (PAH I)',
          meaning:
            'Panitia di bawah Badan Pekerja MPR yang menyiapkan rancangan perubahan UUD 1945, dibantu tim ahli dari berbagai bidang. Contohnya rapat PAH I ke-11 pada 20 Maret 2001 yang membahas bab perekonomian.',
        },
        {
          term: 'ekonomi Pancasila',
          meaning:
            'Menurut Naskah Komprehensif, konsep sistem ekonomi dari Prof. Dr. Mubyarto, yang dalam bagian penutup buku itu dihadapkan dengan sistem ekonomi pasar. Contohnya pandangan bahwa baik buruknya perekonomian nasional ikut menentukan tinggi rendahnya kesejahteraan sosial.',
        },
        {
          term: 'efisiensi berkeadilan',
          meaning:
            'Salah satu prinsip penyelenggaraan perekonomian dalam Pasal 33 ayat (4) hasil perubahan. Menurut penutup Naskah Komprehensif, prinsip kebersamaan dan efisiensi berkeadilan menunjukkan keberpihakan pada kesejahteraan sosial, bukan kesejahteraan orang seorang saja. Contohnya kebijakan yang mencari biaya terendah tanpa mengorbankan kelompok lemah.',
        },
        {
          term: 'ekonomi kerakyatan',
          meaning:
            'Istilah yang menurut Naskah Komprehensif ikut digagas Mubyarto, yang memaknai Pasal 33 dan Pasal 34 sebagai dua pasal yang saling terkait erat. Contohnya pandangan bahwa kesejahteraan sosial bergantung pada baik buruknya perekonomian rakyat banyak.',
        },
      ),

      h2('1. Tim Ahli Bidang Ekonomi'),
      p(
        'Menurut Naskah Komprehensif, Tim Ahli Bidang Ekonomi PAH I terdiri atas Prof. Dr. Mubyarto sebagai ketua, Dr. Sri Mulyani sebagai sekretaris, Prof. Drs. Dawam Rahardjo, Dr. Sahrir, Prof. Dr. Bambang Sudibyo, Dr. Didik J. Rachbini, dan Dr. Sri Adiningsih. Pembahasan bab perekonomian dimulai pada rapat PAH I ke-11 tanggal 20 Maret 2001. Di rapat itu Mubyarto melaporkan bahwa sejak awal perdebatan anggota tim menyadari mereka tidak akan bersepakat, karena perbedaan pandangan yang cukup prinsipil.',
      ),
      p(
        'Pada rapat 29 Maret 2001, Mubyarto menyampaikan pandangannya. Mekanisme pasar sebagai alat membagi sumber daya punya kelebihan dan kekurangan, sehingga bisa berhasil tetapi bisa juga gagal menghasilkan masyarakat yang dicita-citakan, dan karena itu diperlukan aturan perundang-undangan. Sebaliknya, negara yang menguasai dan mengatur kehidupan ekonomi juga punya kelebihan dan kekurangan, sehingga diperlukan rambu-rambu bagi birokrasi. Pandangan ini tidak menolak pasar, melainkan menimbang kegagalan pasar di Mikroekonomi Bab 7 dan kegagalan negara sekaligus.',
      ),

      h2('2. Dua kubu dan pengunduran diri'),
      p(
        'Pada rapat PAH I ke-16, 16 Mei 2001, menurut Naskah Komprehensif tim ahli terbelah menjadi dua kubu. Kubu pertama menyepakati penuh Ketetapan MPR Nomor IX Tahun 2000 dengan merombak total Pasal 33, yaitu Prof. Dr. Bambang Sudibyo, Dr. Sri Adiningsih, Dr. Sri Mulyani, Prof. Dr. Didik J. Rachbini, dan Dr. Sjahrir. Kubu kedua menganggap Pasal 33 harus dipertahankan, yaitu Prof. Dr. Mubyarto dan Prof. Drs. Dawam Rahardjo. Rapat itu juga ditandai pengunduran diri Mubyarto dari posisinya sebagai ketua. Satu anggota ditulis Sahrir dalam daftar tim dan Sjahrir dalam daftar kubu, ejaan yang berbeda di buku yang sama.',
      ),
      table(
        ['Kubu', 'Anggota', 'Sikap terhadap Pasal 33'],
        [
          [
            'Pertama',
            'Bambang Sudibyo, Sri Adiningsih, Sri Mulyani, Didik J. Rachbini, Sjahrir',
            'Menyepakati penuh Ketetapan MPR Nomor IX Tahun 2000 dengan merombak total Pasal 33',
          ],
          ['Kedua', 'Mubyarto, Dawam Rahardjo', 'Pasal 33 harus dipertahankan'],
        ],
        'Dari Naskah Komprehensif Perubahan UUD 1945 Buku VII, tentang rapat PAH I ke-16, 16 Mei 2001.',
      ),
      p(
        'Kubu pertama menjelaskan sikapnya lewat Sri Adiningsih. Menurut Naskah Komprehensif, ia menyebut kelompoknya tidak mensakralkan pasal-pasal ekonomi UUD 1945, terbuka terhadap semua wacana, dan menginginkan perubahan supaya batang tubuh UUD bisa menerjemahkan pokok pikiran Pembukaan sekaligus mengikuti dinamika masyarakat, baik domestik, regional, maupun global.',
      ),
      p(
        'Pada rapat yang sama, Sri Adiningsih juga membacakan catatan pribadi Mubyarto, yang tidak bisa hadir karena keluarganya sedang dirawat di rumah sakit. Menurut catatan itu, tim ahli sudah bertemu lima kali dan tetap menyampaikan dua versi pendapat yang tidak berhasil disatukan, tetapi ketidaksepakatan hanya menyangkut Pasal 33, tidak Pasal 23, 27, dan 34 yang disepakati untuk disempurnakan. Tanggal kelima pertemuan dalam catatan itu tertulis tahun 2002, padahal rapat tempat catatan itu dibacakan berlangsung pada 2001, sebuah ketidakcocokan di dalam buku resmi itu sendiri.',
      ),
      p(
        'Menurut keterangan Bambang Sudibyo di forum PAH I yang tercatat dalam buku yang sama, perbedaannya bukan pada paham tetapi pada rumusan. UUD 1945, katanya, sangat minim mengatur ekonomi, misalnya sektor pasar sama sekali tidak diatur dan sektor moneter hanya diatur bahwa mata uangnya rupiah. Ia menyebut seluruh tim sepakat tentang pahamnya, tetapi Mubyarto dan Dawam bertahan bahwa rumusan Pasal 33 adalah dokumen suci yang tidak boleh diganggu gugat, dan makin sering bertemu, perdebatannya makin emosional.',
      ),

      h2('3. Hasil Perubahan Keempat'),
      p(
        'Hasil akhirnya adalah kompromi. Menurut penutup Naskah Komprehensif, Pasal 33 ayat (1), (2), dan (3) disepakati tetap sebagaimana adanya. Yang ditambahkan adalah ayat (4) tentang prinsip penyelenggaraan perekonomian, yaitu kebersamaan, efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, kemandirian, serta menjaga keseimbangan kemajuan dan kesatuan ekonomi nasional, dan ayat (5) bahwa pelaksanaannya diatur undang-undang. Penutup buku itu menyebut penambahan ayat (4) sebagai upaya sadar membangun perekonomian yang maju dan modern dengan tetap menjaga cita-cita luhur bangsa.',
      ),
      p(
        'Perubahan Keempat yang diputuskan 10 Agustus 2002 juga menetapkan dalam Aturan Tambahan bahwa UUD 1945 terdiri atas Pembukaan dan pasal-pasal. Penjelasan, tempat kalimat tentang koperasi di sub-bab 9.1, tidak lagi menjadi bagian UUD. Menurut laporan Mubyarto yang tercatat dalam buku yang sama, istilah demokrasi ekonomi yang hilang dari Penjelasan memang diusulkan dimunculkan dalam batang tubuh, dan istilah itu kini ada di Pasal 33 ayat (4).',
      ),

      h2('Coba sendiri'),
      p(
        'Pasal 33 ayat (4) menyebut tujuh prinsip. Kelompokkan masing-masing ke dalam prinsip yang lebih dekat dengan argumen kubu pertama, yaitu perekonomian yang efisien dan modern, atau dengan kubu kedua, yaitu kebersamaan dan keadilan. Tidak ada jawaban tunggal, tetapi alasan harus ditulis.',
      ),
      table(
        ['Prinsip dalam ayat (4)', 'Contoh pengelompokan', 'Alasan'],
        [
          ['Kebersamaan', 'Kubu kedua', 'Dekat dengan usaha bersama dalam ayat (1)'],
          ['Efisiensi berkeadilan', 'Keduanya', 'Satu frasa menggabungkan efisiensi dan keadilan'],
          ['Berkelanjutan', 'Keduanya', 'Menyangkut jangka panjang, bukan salah satu kubu'],
          [
            'Berwawasan lingkungan',
            'Keduanya',
            'Menyangkut dampak di luar transaksi, seperti eksternalitas di Mikroekonomi Bab 7',
          ],
          [
            'Kemandirian',
            'Kubu kedua',
            'Dekat dengan urutan modal nasional lebih dulu dalam kutipan Hatta',
          ],
          ['Keseimbangan kemajuan', 'Kubu kedua', 'Menekankan pemerataan antardaerah'],
          [
            'Kesatuan ekonomi nasional',
            'Keduanya',
            'Pasar yang luas dan kesatuan bangsa sama-sama diuntungkan',
          ],
        ],
        'Contoh jawaban penulis materi ini, bukan tafsir resmi.',
      ),
      p(
        'Kebanyakan prinsip bisa dibaca dari dua arah. Itulah sebabnya kompromi 2002 bisa diterima kedua pihak dan tetap bisa ditafsirkan berbeda sesudahnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Tim Ahli Bidang Ekonomi PAH I BP MPR diketuai Mubyarto dan sejak awal terbelah karena perbedaan pandangan yang prinsipil.',
        'Mubyarto menilai pasar dan negara sama-sama punya kelebihan dan kekurangan, sehingga pasar butuh aturan dan birokrasi butuh rambu.',
        'Pada 16 Mei 2001 tim terbelah menjadi kubu perombak dan kubu pembela Pasal 33, dan Mubyarto mundur sebagai ketua.',
        'Perubahan Keempat 2002 mempertahankan ayat (1) sampai (3), menambah ayat (4) dan (5), dan menetapkan UUD terdiri atas Pembukaan dan pasal-pasal.',
        'Naskah Komprehensif menyebut ekonomi Pancasila sebagai konsep Mubyarto dan menulis bahwa memilih antara sistem pasar dan sistem itu tidak mudah, atau mungkin tidak perlu.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Penjelasan UUD 1945 sudah tidak menjadi bagian UUD sejak 2002, tetapi dua belas tahun kemudian Mahkamah Konstitusi masih memakainya. Dalam putusan perkara 28/PUU-XI/2013 di sub-bab 9.2, Mahkamah menulis bahwa untuk memperoleh pengertian yang menjadi intensi pembentuk UUD 1945 secara lebih tepat, perlu dikutip Penjelasannya sebelum perubahan sebagai dokumen penting. Mahkamah juga mencatat bahwa Pasal 33 ayat (1) adalah pasal yang tidak diubah pada waktu perubahan UUD 1945.',
      ),
      p(
        'Jadi bertahannya ayat (1) pada 2002 ternyata berdampak di pengadilan. Karena ayat (1) tidak diubah, Mahkamah bisa membaca ayat itu dengan Penjelasan lamanya, lalu membatalkan sebuah undang-undang koperasi yang menurutnya menyamakan koperasi dengan perseroan terbatas. Bagian penutup Naskah Komprehensif sendiri menulis bahwa dialog dan perdebatan tentang perekonomian nasional tampaknya tidak akan pernah menghasilkan kepuasan bagi semua orang, dan membangun sistem ekonomi nasional mungkin masih harus menjadi dialog nasional yang berkesinambungan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Perdebatan Pasal 33 sering diceritakan sebagai pertarungan dua ideologi yang saling meniadakan.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kubu pembela Pasal 33 menolak pasar"',
            'Mereka menolak perombakan',
            'Mubyarto menyebut mekanisme pasar punya kelebihan dan kekurangan, dan negara juga punya kelebihan dan kekurangan',
          ],
          [
            '"Perubahan 2002 mengganti Pasal 33 seluruhnya"',
            'Pasal 33 diubah dalam Perubahan Keempat',
            'Ayat (1), (2), dan (3) tetap. Yang ditambahkan adalah ayat (4) dan (5)',
          ],
          [
            '"Ekonomi Pancasila adalah sistem resmi dalam UUD 1945"',
            'Istilahnya sering dipakai dalam pidato',
            'Naskah Komprehensif menyebutnya konsep Mubyarto. Istilah itu tidak tercantum dalam pasal UUD 1945',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan saat membaca sejarah perubahan UUD biasanya terjadi pada siapa yang berbicara.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap pendapat seorang anggota tim sebagai pendapat MPR',
            'Pendapatnya tercatat dalam buku resmi',
            'Naskah Komprehensif mencatat pendapat perorangan. Keputusan MPR adalah bunyi pasal hasil perubahan',
          ],
          [
            'Menganggap Penjelasan tidak berguna sesudah 2002',
            'Penjelasan bukan lagi bagian UUD',
            'Mahkamah masih mengutipnya pada 2014 untuk memahami maksud pembentuk UUD',
          ],
          [
            'Menyebut pengunduran diri Mubyarto tanpa tanggal dan forumnya',
            'Peristiwanya terkenal',
            'Naskah Komprehensif mencatatnya pada rapat PAH I BP MPR ke-16, 16 Mei 2001',
          ],
        ],
      ),

      references(
        {
          label: 'Naskah Komprehensif Perubahan UUD 1945, Buku VII',
          href: 'https://www.mkri.id/public/content/infoumum/naskahkomprehensif/pdf/naskah_Naskah%20Komprehensif%20Buku%207.pdf',
          source: 'Sekretariat Jenderal dan Kepaniteraan Mahkamah Konstitusi, edisi revisi',
          note: 'Tim Ahli Bidang Ekonomi, dua kubu, Mubyarto, dan penutup',
        },
        {
          label: 'UUD 1945 dan Amandemen',
          href: 'https://peraturan.bpk.go.id/Details/101646/uud-no---uud-1945-dan-amandemen',
          source: 'JDIH BPK, termasuk Perubahan Keempat yang diputuskan 10 Agustus 2002',
          note: 'Pasal 33 ayat (4) dan (5) serta Aturan Tambahan Pasal II',
        },
        {
          label: 'Risalah Sidang',
          href: 'https://www.mkri.id/public/content/persidangan/risalah/risalah_sidang_6398_Putusan%20Perkara%20Nomor%2028,%2060,%2065%20PUU%20XI.2013%20dan%2022%20PUU.XII.2014%20tanggal%2028%20Mei%202014.pdf',
          source: 'Mahkamah Konstitusi, pengucapan putusan 28 Mei 2014',
          note: 'Penjelasan sebelum perubahan sebagai dokumen penting',
        },
      ),
    ],
  ),
];
