import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsAkar } from './teori-ekonomi/akar/lessons';
import { lessons as lessonsKlasik } from './teori-ekonomi/klasik/lessons';
import { lessons as lessonsMarx } from './teori-ekonomi/marx/lessons';
import { lessons as lessonsNeoklasik } from './teori-ekonomi/neoklasik/lessons';
import { lessons as lessonsKeynes } from './teori-ekonomi/keynes/lessons';
import { lessons as lessonsKlasikBaru } from './teori-ekonomi/klasik-baru/lessons';
import { lessons as lessonsMonetarismeAustria } from './teori-ekonomi/monetarisme-austria/lessons';
import { lessons as lessonsIndonesia } from './teori-ekonomi/indonesia/lessons';
import { lessons as lessonsPerilakuInstitusional } from './teori-ekonomi/perilaku-institusional/lessons';

/**
 * Teori dan Aliran Pemikiran Ekonomi — the fourth and last category of the Economics track.
 *
 * Follows economic thought in historical order, from the thinkers before Adam Smith to behavioural and institutional
 * economics, then economic thought in Indonesia (plans/jalur-ekonomi/planning.md, the Kategori 4 table). The
 * thinkers' own words are read from public domain texts on the Project Gutenberg Literary Archive Foundation mirror
 * (K19). Works still under copyright are cited through official pages such as the Nobel Prize site, never quoted at
 * length (K11). OpenStax is cited by section title only, never read (K18).
 *
 * Every computed number is recomputed by plans/jalur-ekonomi/hitung/teori*.py, and every quotation is matched word
 * for word against the dated copy it was taken from.
 */

const akarPemikiranEkonomi = defineChapter({
  slug: 'akar-pemikiran-ekonomi',
  number: 1,
  title: 'Akar Pemikiran Ekonomi',
  summary:
    'Pemikiran ekonomi sebelum Adam Smith. Ibnu Khaldun dengan pengamatannya tentang harga barang pokok dan barang mewah serta pajak di awal dan akhir dinasti, merkantilisme yang menyamakan kekayaan dengan emas dan perak, serta fisiokrat yang menganggap hanya tanah sumber kekayaan. Dibaca lewat catatan UNESCO, buku Ekonomi Mikro Islam Bank Indonesia, buku pegangan pajak Bank Dunia, dan Buku IV The Wealth of Nations, lalu dibandingkan dengan PDB 2025 dan Undang-Undang Perdagangan.',
  objectives: [
    'Menjelaskan siapa Ibnu Khaldun dan apa Kitab al-Ibar menurut catatan UNESCO',
    'Menjelaskan pengamatan Ibnu Khaldun tentang harga dan pajak dengan alat permintaan dan penawaran',
    'Membedakan apa yang ditulis seorang tokoh dari apa yang ditulis orang lain tentang tokoh itu',
    'Menjelaskan gagasan merkantilisme dan kritik Adam Smith bahwa konsumsi adalah satu-satunya tujuan produksi',
    'Menjelaskan tiga kelas masyarakat, neat produce, dan Economical Table menurut ringkasan Smith tentang fisiokrat',
    'Membandingkan gagasan kelas mandul dengan cara PDB modern menghitung nilai tambah semua lapangan usaha',
  ],
  prerequisites: [{ category: 'makroekonomi', chapter: 'krisis-ekonomi' }],
  stackVersions: [
    'Adam Smith, The Wealth of Nations, Project Gutenberg eBook 3300 lewat mirror PGLAF',
    'Ekonomi Mikro Islam terbitan Bank Indonesia bersama KNEKS dan Ekonomi Syariah untuk SMA Kelas X',
    'A Handbook for Tax Simplification, World Bank Group 2009, dan Memory of the World UNESCO',
    'UU 7 Tahun 2014 tentang Perdagangan dan BRS BPS PDB 2025',
  ],
  // 2026-11-28: bab baru, bab pertama kategori Teori (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - setiap kutipan Smith, Mun lewat Smith, Ibnu Khaldun lewat Bank Indonesia dan Bank Dunia, dan UNESCO
  //     dicocokkan kata demi kata oleh hitung/teori1.py ke salinan bertanggal di sumber/
  //   - seluruh hitungan oleh script yang sama, yaitu penerimaan pajak ilustrasi, neraca dua negara, neat produce dan
  //     nilai tambah penggilingan, selisih tahun Hijriah dan Masehi, serta rasio pangsa PDB dan pekerja 2025
  //   - diagram tiga kelas digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - buku Ekonomi Mikro Islam memuat dua pernyataan yang tidak sejalan tentang sikap Ibnu Khaldun terhadap
  //     intervensi pemerintah, dan itu dijadikan latihan membaca sumber
  //   - Smith menulis anggapan Tartar bahwa kekayaan adalah ternak barangkali lebih mendekati kebenaran daripada
  //     anggapan Spanyol bahwa kekayaan adalah emas
  //   - Smith menyebut sistem fisiokrat paling mendekati kebenaran walaupun menolak gagasan kelas mandul
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - draf menyamakan neat produce petani 300 dengan nilai tambahnya menurut PDB, padahal nilai tambah hanya
  //     dikurangi barang antara sehingga upah dan laba ikut terhitung
  //   - draf merujuk Bab 8 Makroekonomi untuk rumus penerimaan pajak, padahal bab itu tidak membahasnya
  //   - draf menyebut kutipan Bank Dunia ada di halaman awal buku, padahal di awal Bab 2 halaman 11
  //   - draf menerjemahkan self-evident sebagai mustahil dibantah, padahal Smith menulis konyol bila dicoba dibuktikan
  //   - draf menyebut fungsi uang di Bab 6 Makroekonomi sebagai ukuran nilai, padahal bab itu memakai satuan hitung
  //   - biografi Ibnu Khaldun di buku Ekonomi Syariah SMA mengutip sebuah blog, jadi tidak dipakai sebagai dasar fakta
  reviewedAt: '2026-11-28',
  lessons: lessonsAkar,
  quiz: [
    q(
      'teori1-q1',
      'Menurut buku Ekonomi Mikro Islam Bank Indonesia, apa yang diamati Ibnu Khaldun tentang harga ketika sebuah kota berkembang dan penduduknya bertambah?',
      [
        'Harga semua barang naik',
        'Harga barang pokok turun dan harga barang mewah naik',
        'Harga barang pokok naik dan harga barang mewah turun',
        'Harga semua barang turun',
      ],
      1,
      'Penawaran barang pokok meningkat karena pengadaannya diprioritaskan, sedangkan permintaan barang mewah naik seiring gaya hidup yang meningkat.',
    ),
    q(
      'teori1-q2',
      'Bila basis pajak sama dengan 1.000 dikurangi 20 untuk setiap 1 persen tarif, berapa penerimaan pajak pada tarif 25 persen?',
      ['80', '125', '250', '500'],
      1,
      'Basisnya 1.000 dikurangi 20 dikali 25, yaitu 500. Penerimaannya 25 persen dari 500, yaitu 125. Tarif 10 dan 40 persen sama-sama menghasilkan 80.',
    ),
    q(
      'teori1-q3',
      'Menurut Adam Smith di Buku IV The Wealth of Nations, apa satu-satunya tujuan semua produksi?',
      ['Menambah emas dan perak', 'Surplus neraca perdagangan', 'Konsumsi', 'Laba produsen'],
      2,
      'Smith menulis bahwa konsumsi adalah satu-satunya tujuan produksi, dan sistem merkantil mengorbankan kepentingan konsumen demi produsen.',
    ),
    q(
      'teori1-q4',
      'Menurut ringkasan Smith, kelas mana yang disebut kelas produktif oleh fisiokrat?',
      [
        'Pemilik tanah',
        'Petani, penggarap, dan buruh desa',
        'Pedagang, perajin, dan pabrikan',
        'Pegawai pemerintah',
      ],
      1,
      'Petani disebut produktif karena kerjanya menghasilkan neat produce, sisa sesudah semua biaya terbayar. Pedagang, perajin, dan pabrikan disebut kelas mandul.',
    ),
    q(
      'teori1-q5',
      'Penggilingan membeli padi seharga 1.000 dari petani lalu menjual berasnya 1.300. Berapa nilai tambah penggilingan menurut cara menghitung PDB?',
      ['0', '300', '1.000', '1.300'],
      1,
      'Nilai tambah penggilingan adalah 1.300 dikurangi 1.000, yaitu 300. Fisiokrat menganggapnya bukan kekayaan baru karena penggilingan termasuk kelas mandul, sedangkan PDB menjumlahkannya bersama nilai tambah pelaku lain.',
    ),
  ],
  practice: {
    id: 'teori-ekonomi/akar-pemikiran-ekonomi',
    title: 'Praktik bab ini',
    items: [
      'Buka buku Ekonomi Mikro Islam di situs Bank Indonesia, cari bagian mekanisme pasar menurut Ibnu Khaldun, lalu catat sumber yang dikutip buku itu untuk setiap klaimnya',
      'Buat hubungan basis pajak dan tarif versimu sendiri, lalu cari tarif yang memberi penerimaan terbesar',
      'Baca Buku IV, Bab I The Wealth of Nations di Project Gutenberg dan catat satu argumen pedagang yang menurut Smith kuat dan satu yang menurut Smith menyesatkan',
      'Cari satu berita tentang neraca perdagangan Indonesia, lalu nilai apakah cara beritanya membaca surplus mirip cara berpikir merkantilis',
      'Gambar ulang diagram tiga kelas fisiokrat untuk desa atau kota tempat tinggalmu',
      'Ambil tabel PDB menurut lapangan usaha dari BRS BPS terbaru, lalu hitung berapa persen PDB yang oleh fisiokrat akan disebut mandul',
    ],
  },
});

const ekonomiKlasik = defineChapter({
  slug: 'ekonomi-klasik',
  number: 2,
  title: 'Ekonomi Klasik',
  summary:
    'Empat pemikir yang membangun ekonomi politik klasik, dibaca dari karya aslinya. Adam Smith dengan pembagian kerja, kepentingan diri, tangan tak terlihat, dan empat asas pajak, David Ricardo dengan teori sewa tanah dan keunggulan komparatif, Thomas Malthus dengan deret ukur dan deret hitung yang diuji dengan data Indonesia 1961 sampai 2024, serta John Stuart Mill dengan hukum Say, krisis komersial, dan keadaan stasioner.',
  objectives: [
    'Menjelaskan pembagian kerja, kepentingan diri, dan tangan tak terlihat sesuai bunyi teks Adam Smith',
    'Membandingkan empat asas pajak Smith dengan asas dalam Undang-Undang Harmonisasi Peraturan Perpajakan',
    'Menghitung sewa diferensial dan keuntungan spesialisasi dari contoh asli Ricardo',
    'Menjelaskan deret ukur, deret hitung, dan dua hambatan penduduk menurut Malthus',
    'Menguji ramalan Malthus dengan data penduduk dan produksi serealia Indonesia dari Bank Dunia',
    'Menjelaskan hukum Say beserta pengecualian Mill untuk krisis komersial',
  ],
  prerequisites: [{ category: 'teori-ekonomi', chapter: 'akar-pemikiran-ekonomi' }],
  stackVersions: [
    'Smith 1776, Ricardo edisi pertama 1817, Malthus edisi pertama 1798, dan Mill 1848 edisi ringkas Laughlin 1885, lewat mirror PGLAF',
    'World Bank API v2 diperbarui 11 November 2026, dengan data serealia dari FAO',
    'UU 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan',
    'BRS BPS luas panen dan produksi padi 2025',
  ],
  // 2026-11-28: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - setiap kutipan Smith, Ricardo, Malthus, Mill, dan catatan Laughlin dicocokkan kata demi kata oleh
  //     hitung/teori2.py ke salinan bertanggal di sumber/
  //   - seluruh hitungan oleh script yang sama, yaitu peniti Smith, sewa tiga mutu tanah, keuntungan spesialisasi,
  //     tabel Malthus untuk Inggris, rasio penduduk dan serealia Indonesia serta dunia, dan upah per jam Giffen
  //   - dua diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, satu digambar ulang karena label
  //     menimpa batang
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - penduduk Indonesia 1961 sampai 2024 tumbuh lebih lambat daripada deret hitung pangan Malthus
  //   - ungkapan invisible hand hanya muncul sekali di seluruh The Wealth of Nations
  //   - satu-satunya frasa creates its own demand di teks Ricardo dan Mill adalah kutipan Ricardo atas Malthus
  //   - angka Giffen 70 sampai 120 persen sama dengan menjumlahkan persen, hitungan per jam 87,5 sampai 150 persen
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - header salinan Ricardo menyebut edisi ketiga 1821, padahal teksnya edisi pertama 1817
  //   - draf menyebut bab perdagangan luar negeri Ricardo Bab VII dan kutipan Say di Bab XXI, padahal Bab VI dan XIX
  //   - draf menulis UU HPP sebagai Nomor 7 Tahun 2014
  //   - draf menyebut sub-bab 2.3 Pengantar memakai contoh Ricardo, padahal contohnya lain
  //   - draf menyebut Smith bukan pejabat keuangan dan jawaban paradoks air datang hampir seratus tahun kemudian
  //     tanpa sumber
  reviewedAt: '2026-11-28',
  lessons: lessonsKlasik,
  quiz: [
    q(
      'teori2-q1',
      'Menurut Adam Smith, dari mana pembagian kerja berasal?',
      [
        'Dari rencana penguasa yang bijak',
        'Dari kecenderungan manusia untuk berdagang, barter, dan menukar barang',
        'Dari perintah serikat pedagang',
        'Dari undang-undang perburuhan',
      ],
      1,
      'Smith menulis bahwa pembagian kerja bukan hasil kebijaksanaan manusia yang merencanakannya, tetapi akibat lambat dari kecenderungan untuk menukar satu barang dengan barang lain.',
    ),
    q(
      'teori2-q2',
      'Dalam contoh Ricardo, tanah No. 1, No. 2, dan No. 3 menghasilkan 100, 90, dan 80 quarter. Berapa sewa tanah No. 1 saat No. 3 mulai digarap?',
      ['0 quarter', '10 quarter', '20 quarter', '100 quarter'],
      2,
      'Sewa sama dengan selisih hasil dengan tanah terburuk yang digarap, yaitu 100 dikurangi 80, sama dengan 20 quarter.',
    ),
    q(
      'teori2-q3',
      'Dalam contoh Ricardo, Portugal butuh 90 orang untuk kain dan 80 orang untuk anggur, Inggris 100 dan 120. Barang apa yang sebaiknya diekspor Portugal?',
      ['Kain', 'Anggur', 'Kain dan anggur', 'Tidak ada'],
      1,
      'Portugal unggul dalam kedua barang, tetapi pengorbanannya untuk anggur paling kecil. Satu unit kain di Portugal setara 1,125 unit anggur, sedangkan di Inggris hanya sekitar 0,83.',
    ),
    q(
      'teori2-q4',
      'Menurut data Bank Dunia, berapa kali penduduk dan produksi serealia Indonesia naik dari 1961 ke 2024?',
      [
        'Penduduk 5,74 kali, serealia 3,52 kali',
        'Penduduk 3,12 kali, serealia 4,75 kali',
        'Penduduk 4,75 kali, serealia 3,12 kali',
        'Keduanya 3,52 kali',
      ],
      1,
      'Penduduk naik 3,12 kali dan serealia 4,75 kali. Angka 5,74 dan 3,52 adalah ramalan deret ukur dan deret hitung Malthus untuk rentang 63 tahun.',
    ),
    q(
      'teori2-q5',
      'Menurut Mill, apa yang sebenarnya terjadi saat krisis komersial?',
      [
        'Produksi semua barang benar-benar berlebihan untuk selamanya',
        'Kelebihan semua barang di atas permintaan uang, karena orang enggan melepas uangnya',
        'Pemilik tanah menaikkan sewa',
        'Penduduk bertambah menurut deret ukur',
      ],
      1,
      'Mill menulis bahwa saat krisis terjadi kekurangan pasokan uang. Obatnya bukan mengurangi pasokan barang, tetapi memulihkan kepercayaan.',
    ),
  ],
  practice: {
    id: 'teori-ekonomi/ekonomi-klasik',
    title: 'Praktik bab ini',
    items: [
      'Baca Buku I, Bab I sampai III The Wealth of Nations di Project Gutenberg, lalu cari satu contoh pembagian kerja di sekitarmu dan hitung tugas yang terbagi',
      'Bandingkan empat asas pajak Smith dengan satu peraturan pajak daerah tempat tinggalmu',
      'Tambahkan tanah No. 4 yang menghasilkan 70 quarter ke contoh Ricardo, lalu hitung sewa keempat tanah',
      'Ubah angka tenaga dalam contoh kain dan anggur sampai Portugal tidak lagi untung berdagang, lalu jelaskan kenapa',
      'Ambil data penduduk dan produksi serealia sebuah negara dari API Bank Dunia, lalu uji ramalan Malthus seperti di sub-bab 2.3',
      'Cari satu berita krisis keuangan, lalu nilai apakah gambaran orang berebut memegang uang menurut Mill cocok dengan beritanya',
    ],
  },
});

const marx = defineChapter({
  slug: 'marx',
  number: 3,
  title: 'Marx dan Kritik Kapitalisme',
  summary:
    'Kritik Karl Marx terhadap kapitalisme dibaca dari karya yang tersedia di lembaga resmi. Teori nilai kerja dalam A Contribution to the Critique of Political Economy dan nilai lebih menurut Engels, krisis produksi berlebih dalam Manifesto Komunis dan perbandingannya dengan Mill, pandangan materialis tentang sejarah, lalu sosialisme dalam praktik lewat pertimbangan Mill, Nobel Kantorovich dan Hayek, serta reformasi Tiongkok dan Vietnam dengan data Bank Dunia.',
  objectives: [
    'Menjelaskan nilai pakai, nilai tukar, dan waktu kerja sebagai ukuran nilai menurut Marx',
    'Menjelaskan nilai lebih seperti dirumuskan Engels dan membedakannya dari upah yang tidak dibayar',
    'Membandingkan pandangan Marx dan Engels tentang krisis dengan pandangan Mill',
    'Menghubungkan sebagian tuntutan Manifesto dengan aturan yang kini berlaku di Indonesia',
    'Menjelaskan peran harga dalam ekonomi terencana menurut Kantorovich dan masalah pengetahuan menurut Hayek',
    'Membaca pertumbuhan PDB per kapita riil Tiongkok dan Vietnam sejak reformasi dengan cara yang benar',
  ],
  prerequisites: [{ category: 'teori-ekonomi', chapter: 'ekonomi-klasik' }],
  stackVersions: [
    'Marx 1859 terjemahan Stone 1904, Manifesto Komunis edisi Inggris 1888, dan Engels terjemahan Aveling, lewat mirror PGLAF',
    'Siaran pers Nobel Ekonomi 1974 dan 1975, halaman negara Bank Dunia untuk Tiongkok dan Vietnam',
    'World Bank API v2 diperbarui 11 November 2026 dan Sakernas Agustus 2026',
    'UUD 1945 Pasal 31 dan UU 27 Tahun 2026 Pasal 106',
  ],
  // 2026-11-29: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - setiap kutipan Marx, Engels, Mill, dan siaran pers Nobel dicocokkan kata demi kata oleh hitung/teori3.py ke
  //     salinan bertanggal di sumber/, termasuk judul bagian tempat kutipan itu berada
  //   - seluruh hitungan oleh script yang sama, yaitu jarak krisis Engels, kerja terampil, ilustrasi nilai lebih,
  //     pangsa pendidikan pekerja, kelipatan dan laju pertumbuhan PDB per kapita Tiongkok dan Vietnam
  //   - satu diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, label nilai awalnya dihapus karena
  //     melayang jauh dari titiknya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - terjemahan Inggris Das Kapital tidak ada di Project Gutenberg dan teks Jermannya di Deutsches Textarchiv
  //     menolak bot, jadi nilai lebih dibaca lewat Engels
  //   - PDB per kapita Vietnam naik 11,61 kali dalam dolar berlaku tetapi 7,09 kali dalam dolar konstan 2015
  //   - BPS menyebut 33,89 persen pekerja berpendidikan SD ke bawah sebagai sebagian besar
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - alamat UUD 1945 di rujukan ditulis dari ingatan, diganti alamat JDIH BPK yang sudah diverifikasi bab lain
  //   - draf menyebut Kantorovich memperbaiki perencanaan Soviet, padahal siaran pers menulis ia menunjukkan bahwa
  //     perencanaan itu bisa diperbaiki
  //   - draf menyebut kedua negara dipimpin partai komunis dan hak waris tetap ada tanpa sumber, keduanya dihapus
  //   - dua file Gutenberg terpotong saat diunduh dan baru dipakai sesudah disambung dan dicocokkan md5-nya
  reviewedAt: '2026-11-29',
  lessons: lessonsMarx,
  quiz: [
    q(
      'teori3-q1',
      'Menurut Marx dalam A Contribution to the Critique of Political Economy, apa yang menjadi ukuran nilai tukar barang dagangan?',
      ['Kegunaan barang', 'Waktu kerja', 'Jumlah uang yang beredar', 'Sewa tanah'],
      1,
      'Marx menulis bahwa sebagai nilai tukar semua barang dagangan adalah ukuran tertentu dari waktu kerja yang membeku, dan yang dihitung adalah waktu kerja yang diperlukan.',
    ),
    q(
      'teori3-q2',
      'Menurut Engels, apakah nilai lebih tetap muncul bila pemilik modal membayar tenaga kerja dengan nilai penuhnya?',
      [
        'Tidak, nilai lebih hanya muncul bila upah ditahan',
        'Ya, karena pemilik modal tetap mengambil nilai lebih besar daripada yang ia bayar',
        'Tidak, karena semua nilai kembali ke pekerja',
        'Ya, tetapi hanya di sektor pertanian',
      ],
      1,
      'Engels menulis bahwa sekalipun kapitalis membeli tenaga kerja dengan nilai penuhnya, ia tetap mengambil nilai yang lebih besar daripada yang ia bayar.',
    ),
    q(
      'teori3-q3',
      'Engels menulis pada 1877 bahwa sejak 1825 terjadi lima siklus krisis dan yang keenam sedang berlangsung. Berapa rata-rata jarak antarkrisis?',
      ['5,2 tahun', '8,7 tahun', '10,4 tahun', '52 tahun'],
      2,
      'Rentangnya 1877 dikurangi 1825, yaitu 52 tahun. Enam krisis punya lima jarak, jadi rata-ratanya 52 dibagi 5, yaitu 10,4 tahun.',
    ),
    q(
      'teori3-q4',
      'Menurut siaran pers Nobel Ekonomi 1975, apa syarat agar keputusan dalam ekonomi terencana bisa didesentralisasi?',
      [
        'Semua pabrik dimiliki swasta',
        'Adanya sistem harga yang rasional',
        'Penghapusan semua perencanaan',
        'Pajak penghasilan progresif',
      ],
      1,
      'Kantorovich menunjukkan bahwa kemungkinan mendesentralisasi keputusan dalam ekonomi terencana bergantung pada adanya sistem harga yang rasional, termasuk suku bunga hitungan yang seragam.',
    ),
    q(
      'teori3-q5',
      'PDB per kapita Vietnam naik 11,61 kali dalam dolar berlaku dan 7,09 kali dalam dolar konstan 2015 dari 1986 ke 2025. Kenapa berbeda?',
      [
        'Karena data dolar konstan salah hitung',
        'Karena dolar berlaku ikut naik akibat inflasi',
        'Karena penduduk Vietnam berkurang',
        'Karena kurs dong selalu tetap',
      ],
      1,
      'Dolar berlaku memasukkan kenaikan harga. Untuk melihat kenaikan nyata, pakai dolar konstan, yang memberi 7,09 kali.',
    ),
  ],
  practice: {
    id: 'teori-ekonomi/marx',
    title: 'Praktik bab ini',
    items: [
      'Baca Bab I A Contribution to the Critique of Political Economy di Project Gutenberg, lalu catat tiga contoh barang yang dipakai Marx untuk menjelaskan nilai tukar',
      'Buat ilustrasi nilai lebih versimu sendiri dengan jam kerja dan kebutuhan hidup yang berbeda, lalu hitung jam kerja yang tidak dibayar',
      'Bandingkan gambaran krisis menurut Engels dengan berita krisis 2008 atau 2020, lalu catat mana yang cocok dan mana yang tidak',
      'Cari tiga tuntutan Manifesto yang tidak dibahas di sub-bab 3.2, lalu periksa apakah ada aturan serupa di Indonesia',
      'Ambil PDB per kapita riil sebuah negara dari API Bank Dunia sejak tahun reformasinya, lalu hitung laju pertumbuhan rata-ratanya',
      'Tulis jawabanmu sendiri atas pertanyaan Mill tentang siapa yang menentukan berapa pemintalan kapas setara dengan pembajakan sawah',
    ],
  },
});

const ekonomiNeoklasik = defineChapter({
  slug: 'ekonomi-neoklasik',
  number: 4,
  title: 'Revolusi Marginal dan Ekonomi Neoklasik',
  summary:
    'Antara 1871 dan 1874 tiga ekonom di tiga negara menjelaskan nilai lewat utilitas marginal. Bab ini membaca Jevons dari buku ringkasnya, mazhab Austria lewat Smart, dan sejarahnya lewat Gide dan Rist, lalu mengikuti Walras ke keseimbangan umum sampai bukti Arrow dan Debreu, dan menutup dengan Alfred Marshall yang menyatukan sisi permintaan dan sisi penawaran. Contohnya data Susenas 2025, dua pasar Kopi Pagi, kenaikan harga BBM September 2022, dan Perpres tentang kerja sama pemerintah dan badan usaha.',
  objectives: [
    'Menjelaskan siapa Jevons, Menger, dan Walras dan kenapa penemuan mereka disebut serentak menurut Gide dan Rist',
    'Menjelaskan utilitas marginal dengan contoh pelaut dan anjingnya serta lima karung gandum Crusoe',
    'Menjawab teka-teki air dan berlian dan menjelaskan kenapa Jevons menolak kerja sebagai penyebab nilai',
    'Membedakan keseimbangan parsial dan keseimbangan umum, lalu menghitung keduanya untuk dua pasar dengan aljabar ringan',
    'Menjelaskan sumbangan Hicks, Arrow, dan Debreu serta syarat efisiensi Pareto menurut siaran pers Nobel',
    'Menjelaskan elastisitas dan surplus konsumen sebagai alat Marshall serta kedudukannya di Cambridge',
  ],
  prerequisites: [{ category: 'teori-ekonomi', chapter: 'marx' }],
  stackVersions: [
    'Jevons Political Economy 1878 cetakan Appleton 1880, Smart An Introduction to the Theory of Value edisi keempat 1920, dan Gide dan Rist terjemahan Richards dari edisi kedua 1913, lewat mirror PGLAF',
    'Siaran pers Nobel Ekonomi 1972 dan 1983, halaman Fakultas Ekonomi, Perpustakaan Marshall, dan Perpustakaan Digital Universitas Cambridge',
    'Tabel Susenas pengeluaran perkotaan menurut golongan 2013 sampai 2025 dan BRS IHK September 2022',
    'UUD 1945 Pasal 31 ayat (4) dan Perpres 38 Tahun 2015 Pasal 21',
  ],
  // 2026-11-29: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - setiap kutipan Jevons, Smart, Gide dan Rist, siaran pers Nobel, dan halaman Cambridge dicocokkan kata demi kata
  //     oleh hitung/teori4.py ke salinan bertanggal di sumber/, termasuk bab, bagian, atau catatan kaki tempatnya
  //   - seluruh hitungan oleh script yang sama, yaitu porsi bukan makanan Susenas, dua pasar kopi dan teh dengan pecahan
  //     eksak, nilai gabah Pak Darto, surplus konsumen, dan andil transportasi September 2022
  //   - dua diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dan 90 diagram lama terbukti identik
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - porsi pendidikan perkotaan 2025 berbentuk U, tertinggi di golongan terbawah, jadi urutan kebutuhan Jevons hanya
  //     cocok untuk perumahan dan barang tahan lama
  //   - Smart mengaitkan kata marginal dengan Wieser, sedangkan Gide dan Rist dengan para ekonom Amerika
  //   - Cambridge menyebut Marshall memaparkan analisis geometris, Gide dan Rist mencatat ia menganjurkan diagram
  //     sesedikit mungkin, dan halaman koleksi Perpustakaan Digital Cambridge menulis 1833 untuk Principles yang terbit 1890
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - ringkasan hasil pencarian menyebut halaman Cambridge membahas pembagian periode waktu Marshall, padahal
  //     halamannya tidak memuat itu
  //   - draf mencampur kalimat Gide dan Rist dengan kalimat Marshall tentang hukum ekonomi, dan menyebut setiap diagram
  //     kategori ini hanya punya satu atau dua garis
  //   - tarif air, kenaikan BBM, anggaran pendidikan, dan upah menurut pendidikan ternyata sudah dipakai bab lain, jadi
  //     dirujuk singkat dan studi kasus Marshall memakai Perpres 38/2015
  reviewedAt: '2026-11-29',
  lessons: lessonsNeoklasik,
  quiz: [
    q(
      'teori4-q1',
      'Menurut Gide dan Rist, siapa yang menerbitkan teori nilai berdasarkan utilitas marginal pada 1871?',
      ['Adam Smith dan David Ricardo', 'Jevons dan Menger', 'Marx dan Engels', 'Walras dan Pareto'],
      1,
      'Gide dan Rist mencatat buku Jevons dan buku Menger sama-sama terbit pada 1871, sedangkan bagian pertama buku Walras terbit pada 1874.',
    ),
    q(
      'teori4-q2',
      'Dalam contoh Böhm-Bawerk yang dipakai Smart, Crusoe punya lima karung gandum. Pemakaian mana yang menentukan nilai satu karung?',
      [
        'Roti sehari-hari',
        'Rata-rata kelima pemakaian',
        'Makanan anjing, kucing, dan hewan peliharaan lain',
        'Minuman keras sederhana',
      ],
      2,
      'Bila satu karung hilang, Crusoe hanya berhenti memberi makan hewan peliharaannya. Pemakaian terakhir itu adalah utilitas marginal yang menentukan nilai setiap karung.',
    ),
    q(
      'teori4-q3',
      'Dalam ilustrasi kopi susu dan teh manis, analisis parsial memberi harga kopi Rp23.750, sedangkan analisis umum Rp24.000. Kenapa berbeda?',
      [
        'Karena penawaran teh ikut bergeser',
        'Karena harga teh ikut naik sehingga permintaan kopi bertambah',
        'Karena analisis umum salah hitung',
        'Karena permintaan kopi tidak bergantung pada harga teh',
      ],
      1,
      'Harga kopi yang naik mendorong peminum ke teh, harga teh naik ke Rp11.000, dan harga teh yang naik itu menambah permintaan kopi. Analisis parsial menganggap harga teh tetap Rp10.000.',
    ),
    q(
      'teori4-q4',
      'Menurut siaran pers Nobel 1983, apa yang dibuktikan Arrow dan Debreu?',
      [
        'Bahwa pasar bebas selalu adil',
        'Bahwa harga keseimbangan dalam model pasar seperti milik Walras memang ada',
        'Bahwa kerja adalah penyebab nilai',
        'Bahwa perencanaan pusat lebih efisien daripada pasar',
      ],
      1,
      'Arrow dan Debreu membuktikan keberadaan harga keseimbangan, sehingga model pasar Smith dan Walras konsisten secara logika.',
    ),
    q(
      'teori4-q5',
      'Harga gandum 20 shilling dan empat pembeli rela membayar paling tinggi 25, 24, 23, dan 22 shilling. Berapa surplus konsumen mereka bersama?',
      ['94 shilling', '14 shilling', '5 shilling', '80 shilling'],
      1,
      'Surplus tiap pembeli adalah selisih antara yang rela ia bayar dan harga, yaitu 5, 4, 3, dan 2 shilling. Jumlahnya 14 shilling. Menurut Gide dan Rist, Marshall menyebutnya consumer’s rent.',
    ),
  ],
  practice: {
    id: 'teori-ekonomi/ekonomi-neoklasik',
    title: 'Praktik bab ini',
    items: [
      'Baca Bab II Political Economy karya Jevons di Project Gutenberg, lalu tulis urutan kebutuhan versimu sendiri dan bandingkan dengan urutan Jevons',
      'Buat skala kebutuhan untuk lima bungkus mi instan seperti lima karung Crusoe, lalu tentukan pemakaian mana yang menentukan nilai satu bungkus',
      'Ambil kolom 2025 tabel Susenas perdesaan dari BPS, lalu periksa apakah porsi perumahan dan barang tahan lama juga naik menurut golongan pengeluaran',
      'Ubah angka harga teh di persamaan permintaan kopi dalam ilustrasi dua pasar menjadi nol, lalu jelaskan kenapa harga kopi dari analisis parsial dan umum kini sama',
      'Cari peraturan lain di JDIH BPK yang mewajibkan analisis biaya manfaat, lalu catat apakah peraturan itu menjelaskan cara menghitung manfaatnya',
      'Tulis tiga barang yang menurutmu permintaannya tidak elastis seperti garam dapur dan tiga yang elastis, lalu jelaskan alasannya',
    ],
  },
});

const keynes = defineChapter({
  slug: 'keynes',
  number: 5,
  title: 'Keynes dan Revolusi Makroekonomi',
  summary:
    'Keynes dari dua bukunya yang sudah menjadi domain publik, yaitu kritik Perjanjian Versailles 1919 dan buku teori uang 1923 dengan kalimat terkenal tentang jangka panjang. Depresi Besar menurut penjelasan Nobel 2022 dan masa malaise di Kediri menurut buku sejarah Bank Indonesia. Lalu nasib hukum konsumsi Keynes di tangan Kuznets, Friedman, dan Modigliani, dan sintesis jangka pendek Keynesian dengan jangka panjang klasik. Semuanya diuji dengan data Bank Dunia untuk Indonesia sejak 1960.',
  objectives: [
    'Menjelaskan riwayat Keynes dan isi dua bukunya yang sudah domain publik, termasuk konteks kalimat tentang jangka panjang',
    'Menjelaskan Depresi Besar menurut penjelasan Nobel 2022 dan dampaknya di Hindia Belanda',
    'Menjelaskan permintaan efektif, hukum psikologis konsumsi, dan peran upah kaku dalam pandangan Keynesian',
    'Menjelaskan bantahan Kuznets serta jawaban pendapatan permanen dan siklus hidup',
    'Menjelaskan sintesis jangka pendek Keynesian dan jangka panjang klasik serta sumbangan Samuelson, Hicks, Tobin, dan Modigliani',
    'Membaca data konsumsi, tabungan, dan rasio ketergantungan Indonesia dengan memperhatikan definisi dan periodenya',
  ],
  prerequisites: [{ category: 'teori-ekonomi', chapter: 'ekonomi-neoklasik' }],
  stackVersions: [
    'Keynes, The Economic Consequences of the Peace 1919 dan A Tract on Monetary Reform 1923, lewat mirror PGLAF',
    'Siaran pers Nobel Ekonomi 1972, 1976, 1981, 1985, 1987, 1999, dan 2022, pidato dan halaman fakta 1970, penjelasan populer 2004',
    'Buku Seri Sejarah dan Heritage Bank Indonesia tentang Kediri dan Aceh, laporan uang beredar BI Oktober 2026, rilis PDB BPS 2026',
    'World Bank API v2 diperbarui 11 November 2026 untuk Indonesia 1960 sampai 2025',
  ],
  // 2026-12-01: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - setiap kutipan Keynes, Marshall lewat Keynes, Jevons, dan siaran pers Nobel dicocokkan kata demi kata oleh
  //     hitung/teori5.py ke salinan bertanggal di sumber/, termasuk bab tempatnya
  //   - seluruh hitungan oleh script yang sama, yaitu uang kartal terhadap PDB, luas tebu dan bantuan penganggur Kediri,
  //     ilustrasi Dimas dan Sari, serta rata-rata per dekade dari seri Bank Dunia
  //   - dua diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dan 92 diagram lama terbukti identik
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - porsi konsumsi rumah tangga Indonesia turun tajam sampai 1980, mendatar tiga dekade, lalu turun lagi, jadi data
  //     tidak memihak Keynes atau Kuznets secara penuh
  //   - BPS menyebut rasio ketergantungan 2025 sebesar 45,05 persen dan meningkat, Bank Dunia mencatat 46,61 dan menurun
  //   - total tabel luas tebu dan total bantuan penganggur di buku sejarah BI berbeda tipis dari jumlah baris-barisnya
  //   - tabungan domestik bruto Indonesia sempat negatif pada 1966
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - alamat rilis BPS triwulan III 2026 sempat ditebak, diganti alamat dari salinan sumber/
  //   - hukum Say sempat dirumuskan sebagai penawaran menciptakan permintaannya sendiri, rumusan yang Bab 2 sendiri tolak
  //   - tiga klaim tanpa sumber dihapus, dan pendapatan per kapita sempat disebut jatuh pada 1999 padahal jatuhnya 1998
  //   - diagram tabungan sempat memotong nilai negatif 1966 di sumbu nol
  reviewedAt: '2026-12-01',
  lessons: lessonsKeynes,
  quiz: [
    q(
      'teori5-q1',
      'Dalam konteks apa Keynes menulis kalimat dalam jangka panjang kita semua sudah mati?',
      [
        'Saat menolak pentingnya investasi',
        'Saat mengkritik ekonom yang puas dengan kesimpulan jangka panjang teori kuantitas uang',
        'Saat menulis tentang Perjanjian Versailles',
        'Saat membahas usia pensiun',
      ],
      1,
      'Kalimat itu ada di Bab III A Tract on Monetary Reform. Keynes menerima teori kuantitas uang untuk jangka panjang, tetapi menolak menjadikannya penuntun urusan sekarang.',
    ),
    q(
      'teori5-q2',
      'Menurut siaran pers Nobel 2022, apa yang membuat Depresi Besar begitu dalam dan lama?',
      [
        'Kenaikan pajak',
        'Penarikan dana besar-besaran dari bank',
        'Perang dagang semata',
        'Kenaikan upah minimum',
      ],
      1,
      'Bernanke menunjukkan penarikan dana besar-besaran dari bank menjadi faktor yang menentukan, karena runtuhnya bank menghilangkan informasi tentang peminjam.',
    ),
    q(
      'teori5-q3',
      'Uang kartal September 2026 Rp1.233,7 triliun dan perkiraan PDB setahun Rp25.973,7 triliun. Berapa perbandingannya?',
      ['10,00 persen', '6,67 persen', '4,75 persen', '21,05 persen'],
      2,
      'Hitungannya 1.233,7 dibagi 25.973,7 dikali 100, yaitu 4,75 persen, jauh di bawah sepersepuluh sampai seperlimabelas yang disebut Keynes pada 1923.',
    ),
    q(
      'teori5-q4',
      'Menurut siaran pers Nobel 1985, apa yang ditemukan Kuznets pada 1942?',
      [
        'Porsi tabungan Amerika naik terus',
        'Perbandingan tabungan terhadap pendapatan Amerika jangka panjang tidak naik',
        'Konsumsi tidak bergantung pada pendapatan',
        'Pengganda selalu bernilai satu',
      ],
      1,
      'Kuznets menunjukkan perbandingan tabungan terhadap pendapatan di Amerika tidak naik sepanjang waktu, bertentangan dengan akibat hukum psikologis Keynes.',
    ),
    q(
      'teori5-q5',
      'Dimas menambah konsumsi Rp600.000 dari tambahan pendapatan Rp1.000.000. Berapa pengganda sederhananya?',
      ['1,6', '2,5', '0,6', '6,0'],
      1,
      'Bagian tambahan yang dibelanjakan 0,60, jadi pengganda sederhananya 1 dibagi 0,40, yaitu 2,5.',
    ),
  ],
  practice: {
    id: 'teori-ekonomi/keynes',
    title: 'Praktik bab ini',
    items: [
      'Baca Bab III A Tract on Monetary Reform di Project Gutenberg, lalu tulis ulang dengan kata-katamu sendiri apa yang dikritik Keynes sebelum kalimat tentang jangka panjang',
      'Hitung lagi perbandingan uang kartal terhadap PDB memakai laporan uang beredar BI dan rilis PDB terbaru, lalu bandingkan dengan 4,75 persen',
      'Cari satu tabel lain di buku sejarah Bank Indonesia tentang Kediri dan periksa apakah jumlah baris-barisnya sama dengan totalnya',
      'Ambil seri porsi konsumsi rumah tangga Bank Dunia untuk negara tetangga, lalu hitung rata-rata per dekade dan bandingkan dengan Indonesia',
      'Ulangi ilustrasi Sari dengan masa kerja tiga puluh lima tahun dan masa pensiun dua puluh lima tahun',
      'Baca definisi rasio ketergantungan di Bank Dunia dan BPS, lalu jelaskan kenapa arah keduanya untuk 2020 sampai 2025 bisa berbeda',
    ],
  },
});

const monetarismeAustria = defineChapter({
  slug: 'monetarisme-austria',
  number: 6,
  title: 'Monetarisme dan Mazhab Austria',
  summary:
    'Dua penerima Nobel yang sama-sama menggugat pandangan Keynesian lama dari arah berbeda. Milton Friedman mengembalikan peran uang lewat teori kuantitas, permintaan uang yang stabil, dan kritiknya atas kurva Phillips. Friedrich von Hayek dari Wina menjelaskan ekspansi kredit dan salah alokasi modal, lalu dalam kuliah Nobelnya menggugat ekonom yang hanya percaya pada yang terukur. Gagasannya tentang harga sebagai pembawa informasi kemudian diuji teori rancangan mekanisme Hurwicz. Semuanya dibaca dengan data uang beredar, inflasi, dan kredit bank Indonesia sejak 1970 dan keputusan harga BBM 2013 sampai 2015.',
  objectives: [
    'Menjelaskan teori kuantitas uang, persamaan pertukaran, dan peran permintaan uang yang stabil dalam monetarisme Friedman',
    'Menjelaskan aturan pertumbuhan uang yang stabil, kajian Federal Reserve dalam krisis 1929, dan tiga tahap kurva Phillips dalam kuliah Nobel Friedman',
    'Menguji teori kuantitas dengan rata-rata uang beredar, PDB riil, dan inflasi Indonesia per dekade, serta menjelaskan peralihan Bank Indonesia ke kerangka target inflasi',
    'Menjelaskan teori siklus bisnis Hayek tentang ekspansi kredit dan salah alokasi struktur modal',
    'Menjelaskan kritik Hayek atas sikap saintistis, kerumitan terorganisasi, dan prediksi pola',
    'Menjelaskan harga sebagai pembawa informasi, teori rancangan mekanisme Hurwicz, dan batas pasar pada barang publik',
  ],
  prerequisites: [{ category: 'teori-ekonomi', chapter: 'keynes' }],
  stackVersions: [
    'Siaran pers Nobel Ekonomi 1974 dan 1976, halaman fakta dan riwayat hidup Hayek dan Friedman, kuliah Nobel keduanya di NobelPrize.org',
    'Penjelasan populer dan penjelasan ilmiah Nobel Ekonomi 2007 tentang teori rancangan mekanisme',
    'Seri Kebanksentralan Bank Indonesia No. 22 Inflasi, No. 23 Inflasi di Indonesia, dan No. 24 Nilai Tukar',
    'World Bank API v2 diperbarui 11 November 2026 untuk uang beredar, inflasi, PDB riil, dan kredit bank Indonesia',
  ],
  // 2026-12-01: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - setiap kutipan kuliah Nobel Hayek dan Friedman, siaran pers Nobel 1976, dan penjelasan Nobel 2007 dicocokkan kata
  //     demi kata oleh hitung/teori6.py ke salinan bertanggal di sumber/, termasuk bagian kuliah tempatnya
  //   - seluruh hitungan oleh script yang sama, yaitu rata-rata per periode dari seri Bank Dunia, rasio kredit bank,
  //     persamaan pertukaran di Coba sendiri, dan persentase kenaikan harga BBM 2013 dan 2014
  //   - dua diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dan 94 diagram lama terbukti identik
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - urutan periode menurut pertumbuhan uang dikurangi pertumbuhan riil sama persis dengan urutan inflasinya, tetapi
  //     sebelum 2000 besarnya terpaut 8,82 sampai 12,87 poin, sejalan dengan temuan BI bahwa perputaran uang kurang stabil
  //   - rata-rata inflasi 1960-an menurut Bank Dunia 213,29 persen, bukan angka yang sempat tercatat di catatan riset
  //   - perdebatan perhitungan sosialis sudah diceritakan di sub-bab 3.3, jadi sub-bab 6.3 dibangun di atas
  //     rancangan mekanisme, bukan mengulangnya
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - alamat PDF Seri Kebanksentralan No. 24 sempat ditebak tanpa akhiran nama penulis, diganti alamat dari sumber/
  //   - mekanisme suku bunga dalam teori Hayek sempat ditulis dari ingatan, dihapus karena tidak ada di sumber resmi
  //   - lokasi kuliah Hayek, contoh molekul gas, dan lamanya harga premium tidak berubah sebelum 2013 dihapus karena
  //     tidak bersumber
  reviewedAt: '2026-12-01',
  lessons: lessonsMonetarismeAustria,
  quiz: [
    q(
      'teori6-q1',
      'Menurut siaran pers Nobel 1976, temuan Friedman tentang relevansi teori kuantitas dibangun di atas premis apa?',
      [
        'Perputaran uang selalu naik',
        'Permintaan uang sangat stabil',
        'Pengangguran selalu nol',
        'Bank sentral tidak punya efek tunda',
      ],
      1,
      'Siaran pers itu menulis temuan Friedman dibangun di atas premis bahwa permintaan uang ternyata sangat stabil. Bank Indonesia kemudian menemukan premis ini kurang terpenuhi di Indonesia.',
    ),
    q(
      'teori6-q2',
      'Uang beredar tumbuh 10 persen, PDB riil tumbuh 5 persen, dan perputaran uang tetap. Berapa inflasinya menurut persamaan pertukaran?',
      ['15,00 persen', '5,00 persen', '4,76 persen', '2,00 persen'],
      2,
      'Harga naik menjadi 1,10 dibagi 1,05, yaitu 1,0476 kali, jadi inflasinya 4,76 persen. Angka 5 persen hanya perkiraan cepat.',
    ),
    q(
      'teori6-q3',
      'Menurut kuliah Nobel Hayek 1974, kenapa ekonom tidak bisa mengetahui harga dan upah keseimbangan secara persis?',
      [
        'Karena data statistik selalu dipalsukan',
        'Karena faktanya tersebar di antara banyak orang dan tidak bisa diketahui satu otak mana pun',
        'Karena harga tidak pernah berubah',
        'Karena matematika tidak berguna dalam ekonomi',
      ],
      1,
      'Hayek menulis harga dan upah memuat informasi khusus setiap peserta pasar, sekumpulan fakta yang secara keseluruhan tidak bisa diketahui pengamat ilmiah atau otak tunggal mana pun.',
    ),
    q(
      'teori6-q4',
      'Menurut penjelasan Nobel 2007, bagaimana Hurwicz pada 1960 mendefinisikan mekanisme?',
      [
        'Sebagai pasar dengan persaingan sempurna',
        'Sebagai sistem komunikasi tempat peserta mengirim pesan, dengan aturan yang menentukan hasil untuk setiap kumpulan pesan',
        'Sebagai rencana produksi lima tahunan',
        'Sebagai harga yang ditetapkan pemerintah',
      ],
      1,
      'Hurwicz mendefinisikan mekanisme sebagai sistem komunikasi ketika peserta mengirim pesan satu sama lain atau ke pusat pesan, dan aturan yang ditetapkan lebih dulu menentukan hasilnya.',
    ),
    q(
      'teori6-q5',
      'Harga premium naik dari Rp4.500 menjadi Rp6.500 pada 2013, lalu menjadi Rp8.500 pada 2014. Berapa kenaikan totalnya?',
      ['75,21 persen', '88,89 persen', '44,44 persen', '30,77 persen'],
      1,
      'Kenaikan total 4.000 dibagi 4.500, yaitu 88,89 persen. Menjumlahkan 44,44 dan 30,77 persen memberi 75,21 persen yang keliru, karena kenaikan kedua dihitung dari harga yang sudah naik.',
    ),
  ],
  practice: {
    id: 'teori-ekonomi/monetarisme-austria',
    title: 'Praktik bab ini',
    items: [
      'Baca bagian 3 kuliah Nobel Friedman, lalu jelaskan dengan kata-katamu sendiri kenapa yang penting adalah inflasi yang tidak diantisipasi',
      'Ambil seri uang beredar luas, inflasi, dan pertumbuhan PDB riil Bank Dunia untuk negara tetangga, lalu ulangi tabel per periode dan periksa apakah urutannya sama',
      'Baca catatan kaki tentang perputaran uang di Seri Kebanksentralan No. 22, lalu tulis kenapa temuan itu membuat Bank Indonesia beralih ke kerangka target inflasi',
      'Baca bagian penutup kuliah Nobel Hayek, lalu beri satu contoh kebijakan di Indonesia yang menurutmu bersikap seperti tukang dan satu yang seperti tukang kebun',
      'Ambil seri kredit bank kepada sektor swasta Bank Dunia untuk Thailand dan bandingkan polanya dengan Indonesia dari 1985 sampai 2005',
      'Hitung kenaikan harga solar pada 2013 dan 2014 dari catatan kaki Seri Kebanksentralan No. 23, lalu bandingkan kenaikan totalnya dengan jumlah kedua persentasenya',
    ],
  },
});

const klasikBaruKeynesianBaru = defineChapter({
  slug: 'klasik-baru-keynesian-baru',
  number: 7,
  title: 'Klasik Baru dan Keynesian Baru',
  summary:
    'Dari pertanyaan Lucas tentang esai Hume tahun 1752 sampai model yang kini dipakai bank sentral. Ekspektasi rasional dan kritik Lucas menurut Nobel 1995, guncangan teknologi dan kalibrasi Kydland dan Prescott menurut Nobel 2004, lalu harga kaku dalam analisis Keynesian baru dan bukti respons impuls Sims menurut Nobel 2011. Semuanya diuji dengan stabilisasi Indonesia 1966 sampai 1970, gejolak output, konsumsi, dan investasi Indonesia sejak 1961, dan persistensi inflasi menurut kertas kerja Bank Indonesia.',
  objectives: [
    'Menjelaskan ekspektasi rasional, pertanyaan Lucas atas esai Hume, dan kritik Lucas terhadap model ekonometrik makro',
    'Menjelaskan perbedaan akibat perubahan uang yang diantisipasi dan yang tidak, serta peran reformasi yang kredibel',
    'Menjelaskan model siklus bisnis riil Kydland dan Prescott, kalibrasi, dan kelemahan model satu guncangan',
    'Menghitung dan membaca simpangan baku pertumbuhan output, konsumsi, dan investasi Indonesia',
    'Menjelaskan inti model Keynesian baru dan bukti respons impuls tentang harga kaku',
    'Membaca persistensi inflasi Indonesia dan membedakan jeda rata-rata dari waktu terserapnya separuh kejutan',
  ],
  prerequisites: [{ category: 'teori-ekonomi', chapter: 'monetarisme-austria' }],
  stackVersions: [
    'Hume, Political Discourses 1752 lewat mirror PGLAF, eBook 59792',
    'Siaran pers Nobel Ekonomi 1995 dan 2004, penjelasan populer 2004 dan 2011, penjelasan ilmiah 2004, kuliah Nobel Lucas 1995, dan halaman fakta para peraih',
    'Seri Kebanksentralan Bank Indonesia No. 22 dan kertas kerja Bank Indonesia Oktober 2011 tentang kerangka target inflasi yang fleksibel',
    'World Bank API v2 diperbarui 11 November 2026 untuk inflasi, PDB riil, konsumsi rumah tangga, dan investasi tetap Indonesia',
  ],
  // 2026-12-02: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - setiap kutipan Hume, kuliah Nobel Lucas, siaran pers dan penjelasan Nobel 1995, 2004, dan 2011 dicocokkan kata
  //     demi kata oleh hitung/teori7.py ke salinan bertanggal di sumber/, termasuk bagian kuliah tempatnya
  //   - seluruh hitungan oleh script yang sama, yaitu daya beli dari angka Hume, simpangan baku pertumbuhan Indonesia,
  //     perbandingan dengan Tabel 1 Nobel 2004, jeda rata-rata, dan sisa kejutan inflasi
  //   - dua diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dan 96 diagram lama terbukti identik
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - konsumsi rumah tangga Indonesia sedikit lebih bergejolak daripada output di ketiga periode, berlawanan dengan
  //     data Amerika di Tabel 1 Nobel 2004
  //   - kertas kerja BI menyebut jeda rata-rata 4 sampai 9 bulan sebagai waktu terserapnya separuh kejutan, padahal
  //     perkalian berulang memberi bulan keempat dan ketujuh
  //   - kertas kerja BI yang sama menulis harga BBM transportasi bersubsidi tidak berubah sejak Oktober 2005, padahal
  //     catatan kakinya mencatat kenaikan Mei 2008
  //   - Bank Dunia mencatat inflasi 1966 sebesar 1.136,25 persen, angka ketiga sesudah dua buku Bank Indonesia
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - artikel DSGE di situs BI ternyata terbitan bank sentral Filipina, jadi tidak dipakai
  //   - tempat Lucas meraih doktor, simpangan baku guncangan per triwulan, dan persaingan sempurna dalam model 1982
  //     sempat ditulis tanpa sumber, lalu dihapus atau ditulis ulang
  reviewedAt: '2026-12-02',
  lessons: lessonsKlasikBaru,
  quiz: [
    q(
      'teori7-q1',
      'Menurut siaran pers Nobel 1995, apa yang ditunjukkan kritik Lucas tahun 1976?',
      [
        'Bahwa uang tidak pernah berpengaruh pada harga',
        'Bahwa hubungan yang dianggap struktural dalam model ekonometrik sebenarnya dipengaruhi kebijakan masa lalu',
        'Bahwa ekspektasi adaptif selalu benar',
        'Bahwa kurva Phillips stabil dalam jangka panjang',
      ],
      1,
      'Lucas menunjukkan hubungan dalam model ekonometrik makro ikut dibentuk kebijakan selama periode datanya, sehingga tidak bisa dipakai menilai kebijakan baru.',
    ),
    q(
      'teori7-q2',
      'Hume mencatat uang dinaikkan tiga per tujuh tetapi harga hanya naik satu per tujuh. Berapa kenaikan daya beli uang?',
      ['28,57 persen', '25,00 persen', '42,86 persen', '14,29 persen'],
      1,
      'Uang naik menjadi sepuluh per tujuh kali dan harga delapan per tujuh kali, jadi daya beli naik 1,25 kali. Mengurangkan tiga per tujuh dengan satu per tujuh memberi 28,57 persen yang keliru.',
    ),
    q(
      'teori7-q3',
      'Menurut Tabel 1 penjelasan Nobel 2004, bagaimana gejolak konsumsi dibanding output dalam data Amerika Serikat?',
      [
        'Konsumsi kira-kira separuh gejolak output',
        'Konsumsi dua kali gejolak output',
        'Konsumsi sama persis dengan output',
        'Konsumsi tidak bergejolak sama sekali',
      ],
      0,
      'Simpangan baku konsumsi dalam data 0,86 persen dan output 1,72 persen, kira-kira separuhnya. Di Indonesia konsumsi justru sedikit lebih bergejolak daripada output.',
    ),
    q(
      'teori7-q4',
      'Menurut penjelasan Nobel 2011, apa yang terjadi pada tingkat harga sesudah bank sentral menaikkan suku bunga dalam data Amerika?',
      [
        'Langsung turun pada triwulan pertama',
        'Hampir tidak terpengaruh sampai enam triwulan, lalu mulai turun',
        'Naik terus selama dua tahun',
        'Tidak pernah berubah',
      ],
      1,
      'Tingkat harga hampir tidak terpengaruh sampai enam triwulan, pola yang sejalan dengan harga kaku dalam model Keynesian baru.',
    ),
    q(
      'teori7-q5',
      'Derajat persistensi inflasi 0,9. Berapa jeda rata-ratanya menurut rumus ρ dibagi 1 dikurangi ρ?',
      ['0,9 bulan', '1,1 bulan', '9 bulan', '90 bulan'],
      2,
      'Jeda rata-ratanya 0,9 dibagi 0,1, yaitu 9 bulan. Sisa kejutannya sudah di bawah separuh pada bulan ketujuh, karena 0,9 pangkat 7 sama dengan 0,4783.',
    ),
  ],
  practice: {
    id: 'teori-ekonomi/klasik-baru-keynesian-baru',
    title: 'Praktik bab ini',
    items: [
      'Baca esai Of Money karya Hume di Project Gutenberg, lalu tulis dengan kata-katamu sendiri kenapa uang yang bertambah menurutnya menggiatkan orang bekerja sebelum menaikkan harga',
      'Ambil seri inflasi dan pertumbuhan PDB riil Bank Dunia untuk satu negara lain yang pernah menghentikan inflasi tinggi, lalu periksa apakah PDB-nya sempat menyusut',
      'Hitung simpangan baku pertumbuhan PDB riil, konsumsi rumah tangga, dan investasi tetap untuk negara tetangga dari API Bank Dunia, lalu bandingkan urutannya dengan Indonesia',
      'Ulangi tabel Indonesia dengan pembagi banyaknya tahun dikurangi satu, lalu periksa apakah urutan ketiga besaran berubah',
      'Baca bagian persistensi inflasi dalam kertas kerja Bank Indonesia 2011, lalu jelaskan beda persistensi yang berasal dari perilaku penetapan harga dan dari faktor penyebab inflasi',
      'Hitung sisa kejutan untuk persistensi 0,85 dan tentukan bulan ketika sisanya pertama kali di bawah separuh',
    ],
  },
});

const perilakuInstitusional = defineChapter({
  slug: 'perilaku-institusional',
  number: 8,
  title: 'Ekonomi Perilaku dan Institusional',
  summary:
    'Garis pemikiran yang menggugat manusia sebagai kalkulator untung rugi yang serba tahu. Veblen dengan kebiasaan berpikir dan konsumsi mencolok, dibaca dari bukunya sendiri. Coase, North, dan Williamson dengan biaya transaksi, institusi sebagai aturan main, dan pilihan antara pasar dan perusahaan. Simon dan Kahneman dengan rasionalitas terbatas, jalan pintas berpikir, dan teori prospek. Semuanya diuji dengan belanja pesta dan upacara menurut BPS, pabrik gula dan tebu rakyat di Kediri, dan survei literasi dan inklusi keuangan 2026.',
  objectives: [
    'Menjelaskan kritik Veblen terhadap manusia hedonis, institusi sebagai kebiasaan berpikir, dan konsumsi mencolok',
    'Membaca porsi belanja pesta dan upacara menurut golongan pengeluaran dengan memperhatikan batas datanya',
    'Menjelaskan kenapa perusahaan ada menurut Coase, institusi sebagai aturan main menurut North, dan pasar dan hierarki menurut Williamson',
    'Menerapkan logika biaya transaksi pada keputusan membuat sendiri atau membeli',
    'Menjelaskan rasionalitas terbatas Simon, jalan pintas berpikir dan teori prospek Kahneman dan Tversky',
    'Membaca indeks literasi dan inklusi keuangan dengan memperhatikan metode penghitungannya',
  ],
  prerequisites: [{ category: 'teori-ekonomi', chapter: 'klasik-baru-keynesian-baru' }],
  stackVersions: [
    'Veblen, The Theory of the Leisure Class dan The Place of Science in Modern Civilisation lewat mirror PGLAF, eBook 833 dan 39949',
    'Siaran pers Nobel Ekonomi 1978, 1991, 1993, 2002, dan 2009, penjelasan populer 2002, halaman fakta para peraih, riwayat hidup dan kuliah Nobel Friedman',
    'Tabel BPS rata-rata pengeluaran per kapita menurut golongan 2013 sampai 2025 dan buku sejarah Bank Indonesia tentang Kediri',
    'Siaran pers bersama OJK, LPS, dan BPS tentang SNLIK 2026 dan siaran pers OJK dan BPS tentang SNLIK 2025',
  ],
  // 2026-12-02: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - setiap kutipan Veblen dan siaran pers Nobel dicocokkan kata demi kata oleh hitung/teori8.py ke salinan bertanggal
  //     di sumber/, termasuk bab dan esai tempatnya
  //   - seluruh hitungan oleh script yang sama, yaitu porsi belanja pesta dari TSV BPS, kenaikan tebu rakyat, contoh
  //     membuat atau membeli, peluang lemparan uang logam, dan selisih literasi dan inklusi
  //   - dua diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - porsi belanja pesta naik di setiap golongan dan golongan terbawah yang tercatat di perdesaan masih Rp26, sejalan
  //     dengan kalimat Veblen bahwa tidak ada kelas yang meninggalkan konsumsi mencolok sama sekali
  //   - keuangan syariah punya literasi lebih tinggi daripada inklusi, kebalikan dari angka nasional
  //   - SNLIK 2025 punya dua angka resmi dari dua metode, dan siaran pers 2026 membandingkan dengan metode yang lebih luas
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - sumbu diagram sisa kejutan Bab 7 memakai titik desimal, diperbaiki bersama dua diagram baru bab ini
  //   - tahun terbit buku Veblen, kebangsaannya, dan waktu sewa sawah di Pare sempat ditulis tanpa sumber, lalu dihapus
  //   - selisih inklusi dan literasi sempat dibaca sebagai jumlah orang, padahal hanya batas bawahnya
  reviewedAt: '2026-12-02',
  lessons: lessonsPerilakuInstitusional,
  quiz: [
    q(
      'teori8-q1',
      'Menurut Veblen, apa institusi itu pada dasarnya?',
      [
        'Gedung pemerintahan',
        'Kebiasaan berpikir yang berlaku umum tentang hubungan dan peran tertentu dalam masyarakat',
        'Undang-undang tertulis saja',
        'Perusahaan besar',
      ],
      1,
      'Dalam Bab Delapan The Theory of the Leisure Class, Veblen menulis bahwa institusi pada dasarnya adalah kebiasaan berpikir yang berlaku umum.',
    ),
    q(
      'teori8-q2',
      'Menurut siaran pers Nobel 1991, apa yang terjadi bila biaya transaksi nol?',
      [
        'Semua perusahaan menjadi monopoli',
        'Tidak akan ada perusahaan, dan semua pembagian sumber daya berlangsung lewat kontrak sederhana antarindividu',
        'Harga menjadi nol',
        'Pemerintah harus mengatur semua pasar',
      ],
      1,
      'Coase menunjukkan perusahaan muncul karena ada biaya transaksi. Bila biaya itu nol, semua bisa diatur lewat kontrak sederhana.',
    ),
    q(
      'teori8-q3',
      'Bahan di pasar Rp500.000 per ton ditambah biaya transaksi Rp80.000, sedangkan membuat sendiri Rp520.000 ditambah biaya mengawasi Rp40.000. Untuk 1.000 ton, mana yang lebih murah dan berapa selisihnya?',
      [
        'Beli di pasar, lebih murah Rp20.000.000',
        'Buat sendiri, lebih murah Rp20.000.000',
        'Beli di pasar, lebih murah Rp60.000.000',
        'Sama saja',
      ],
      1,
      'Beli di pasar Rp580.000.000, buat sendiri Rp560.000.000, jadi membuat sendiri lebih murah Rp20.000.000 walaupun harga pasarnya lebih rendah.',
    ),
    q(
      'teori8-q4',
      'Menurut siaran pers Nobel 1978, apa yang dilakukan pengambil keputusan karena tidak bisa memilih alternatif terbaik?',
      [
        'Menyerahkan keputusan kepada pasar',
        'Puas dengan alternatif yang memadai',
        'Selalu memilih secara acak',
        'Menunda keputusan sampai semua informasi lengkap',
      ],
      1,
      'Simon menyatakan pengambil keputusan dibatasi pengetahuan dan ikatan sosial, sehingga harus puas dengan alternatif yang memadai.',
    ),
    q(
      'teori8-q5',
      'Sebuah uang logam dilempar 5 kali. Berapa peluang lebih dari 60 persen hasilnya angka?',
      ['6,25 persen', '18,75 persen', '50,00 persen', '31,25 persen'],
      1,
      'Lebih dari 60 persen berarti 4 atau 5 angka, yaitu 5 dan 1 cara dari 32 kemungkinan, jadi 6 dibagi 32 sama dengan 18,75 persen.',
    ),
  ],
  practice: {
    id: 'teori-ekonomi/perilaku-institusional',
    title: 'Praktik bab ini',
    items: [
      'Baca Bab Empat The Theory of the Leisure Class di Project Gutenberg, lalu cari satu contoh konsumsi mencolok di lingkunganmu dan jelaskan dengan kata-kata Veblen',
      'Hitung porsi belanja pesta dan upacara di perkotaan untuk tahun 2015 dari tabel BPS yang sama, lalu bandingkan polanya dengan 2025',
      'Ambil satu kegiatan di rumah atau usahamu, lalu daftarkan biaya transaksi bila dibeli di pasar dan biaya mengelola bila dikerjakan sendiri',
      'Baca bagian tebu rakyat dalam buku sejarah Bank Indonesia tentang Kediri, lalu jelaskan dengan kata-kata North kenapa luasnya naik sesudah aturan dihapus',
      'Lempar uang logam 10 kali sebanyak sepuluh putaran, catat berapa putaran yang menghasilkan lebih dari 6 angka, lalu bandingkan dengan peluang 17,19 persen',
      'Baca siaran pers SNLIK 2026, lalu hitung selisih inklusi dan literasi untuk tiga kelompok pekerjaan yang disebutkan',
    ],
  },
});

const pemikiranEkonomiIndonesia = defineChapter({
  slug: 'pemikiran-ekonomi-indonesia',
  number: 9,
  title: 'Pemikiran Ekonomi Indonesia',
  summary:
    'Pemikiran ekonomi Indonesia dibaca dari dokumen resmi negara. Penjelasan Pasal 33 UUD 1945 tentang koperasi dalam tiga salinan yang redaksinya berbeda, pandangan Mohammad Hatta tentang koperasi, negara, dan modal asing sebagaimana dikutip Mahkamah Konstitusi, pembatalan Undang-Undang Perkoperasian 2012 pada 2014, pengujian dasar hukum Koperasi Desa Merah Putih pada 2026, dan perdebatan Tim Ahli Ekonomi MPR tentang Pasal 33 pada 2001 yang melibatkan Mubyarto dan gagasan ekonomi Pancasila.',
  objectives: [
    'Menjelaskan isi Penjelasan Pasal 33 UUD 1945 tentang koperasi dan membandingkan salinan resminya',
    'Menjelaskan pandangan Hatta tentang koperasi, asas kekeluargaan, dan modal asing dari kutipan Mahkamah Konstitusi',
    'Menjelaskan alasan Mahkamah Konstitusi membatalkan Undang-Undang Nomor 17 Tahun 2012 tentang Perkoperasian',
    'Membedakan porsi modal dan porsi suara dalam koperasi',
    'Menjelaskan jalannya perdebatan Pasal 33 pada perubahan UUD 1945 dan hasil Perubahan Keempat',
    'Membedakan pendapat perorangan dalam risalah dari keputusan yang menjadi bunyi pasal',
  ],
  prerequisites: [{ category: 'teori-ekonomi', chapter: 'perilaku-institusional' }],
  stackVersions: [
    'Penjelasan UUD 1945 dari JDIH Kementerian Keuangan dan naskah asli di situs Mahkamah Konstitusi, Perubahan Keempat dan satu naskah UUD 1945',
    'Putusan Mahkamah Konstitusi perkara 001-021-022/PUU-I/2003 dan risalah pengucapan putusan perkara 28/PUU-XI/2013, berita sidang perkara 399/PUU-XXIV/2026',
    'Naskah Komprehensif Perubahan UUD 1945 Buku VII edisi revisi terbitan Mahkamah Konstitusi',
    'Buku sejarah Bank Indonesia tentang Kediri, lampiran Undang-Undang Nomor 59 Tahun 2024, dan abstrak Instruksi Presiden Nomor 9 Tahun 2025 di JDIH BPK',
  ],
  // 2026-12-02: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - setiap kutipan Penjelasan UUD 1945 dan Hatta dicocokkan kata demi kata oleh hitung/teori9.py ke salinan bertanggal
  //     di sumber/, dan kutipan Hatta hanya diambil dari putusan Mahkamah Konstitusi karena bukunya belum bebas hak cipta
  //   - seluruh hitungan oleh script yang sama, yaitu sasaran koperasi RPJPN dan porsi modal dan suara dalam contoh
  //   - Kementerian Koperasi dan Kepustakaan Presiden Perpusnas menolak pembaca otomatis, jadi tidak dipakai
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - tiga salinan resmi Penjelasan Pasal 33 berbeda redaksi, misalnya usaha kekeluargaan dan asas kekeluargaan
  //   - Hatta menerima pinjaman dan modal asing dengan syarat pemerintah, menurut kutipan Mahkamah 2004
  //   - Penjelasan bukan lagi bagian UUD sejak 2002, tetapi Mahkamah masih mengutipnya pada 2014
  //   - Naskah Komprehensif menulis satu anggota tim ahli sebagai Sahrir dan Sjahrir
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - penerbitan pertama Penjelasan dalam Berita Republik 1946, arti angka romawi nomor perkara, dan aturan suara
  //     perseroan terbatas sempat ditulis tanpa sumber, lalu dihapus
  reviewedAt: '2026-12-02',
  lessons: lessonsIndonesia,
  quiz: [
    q(
      'teori9-q1',
      'Menurut Penjelasan Pasal 33 UUD 1945, apa bangun perusahaan yang sesuai dengan usaha bersama berdasar kekeluargaan?',
      ['Perseroan terbatas', 'Koperasi', 'Badan usaha milik negara', 'Firma'],
      1,
      'Penjelasan Pasal 33 menulis bahwa bangun perusahaan yang sesuai dengan itu ialah koperasi.',
    ),
    q(
      'teori9-q2',
      'Menurut kutipan Hatta dalam putusan Mahkamah Konstitusi 2014, apa sandaran koperasi?',
      ['Modal', 'Orang, bukan uang', 'Negara', 'Pasar'],
      1,
      'Hatta menulis sandaran koperasi adalah orang, bukan uang, sedangkan perseroan terbatas adalah kumpulan modal.',
    ),
    q(
      'teori9-q3',
      'Kenapa Mahkamah Konstitusi membatalkan seluruh Undang-Undang Nomor 17 Tahun 2012, bukan hanya pasal yang diuji?',
      [
        'Karena undang-undang itu belum diundangkan',
        'Karena pasal yang diuji adalah jantung undang-undang itu, sehingga pasal lain tidak dapat berfungsi',
        'Karena pemohon meminta seluruhnya',
        'Karena undang-undang itu sudah diganti',
      ],
      1,
      'Mahkamah menilai pasal tentang pengertian dan permodalan adalah jantung undang-undang, sehingga seluruhnya dinyatakan bertentangan dengan UUD 1945.',
    ),
    q(
      'teori9-q4',
      'Koperasi dengan 100 anggota bersimpanan pokok Rp100.000, dan satu anggota membeli sertifikat modal Rp90.000.000. Berapa porsi modal anggota itu?',
      ['1,00 persen', '90,00 persen', '90,10 persen', '99,00 persen'],
      2,
      'Modalnya 90.100.000 dari seluruh modal 100.000.000, yaitu 90,10 persen, padahal suaranya hanya satu dari seratus.',
    ),
    q(
      'teori9-q5',
      'Apa hasil Perubahan Keempat UUD 1945 untuk Pasal 33?',
      [
        'Seluruh ayat diganti',
        'Ayat (1) sampai (3) tetap, ditambah ayat (4) dan (5)',
        'Pasal 33 dihapus',
        'Hanya ayat (1) yang diubah',
      ],
      1,
      'Menurut Naskah Komprehensif, ayat (1), (2), dan (3) disepakati tetap, lalu ditambahkan ayat (4) tentang prinsip perekonomian dan ayat (5).',
    ),
  ],
  practice: {
    id: 'teori-ekonomi/pemikiran-ekonomi-indonesia',
    title: 'Praktik bab ini',
    items: [
      'Bandingkan Penjelasan Pasal 33 di JDIH Kementerian Keuangan dengan naskah asli di situs Mahkamah Konstitusi, lalu catat setiap kata yang berbeda',
      'Baca bagian pertimbangan tentang sertifikat modal dalam risalah putusan 28 Mei 2014, lalu tulis dengan kata-katamu sendiri kenapa Mahkamah menganggapnya mengubah jati diri koperasi',
      'Ulangi contoh porsi modal dengan 500 anggota dan sertifikat modal Rp20.000.000, lalu hitung porsi modal dan porsi suara anggota itu',
      'Ikuti perkara 399/PUU-XXIV/2026 di situs Mahkamah Konstitusi, lalu catat agenda sidang berikutnya dan apakah putusannya sudah diucapkan',
      'Baca bagian penutup Naskah Komprehensif Buku VII, lalu jelaskan kenapa menurut buku itu memilih antara sistem pasar dan ekonomi Pancasila tidak mudah',
      'Ulangi Coba sendiri RPJPN dengan anggapan pertumbuhan PDB nominal 6 persen setahun',
    ],
  },
});

export const teoriEkonomi = defineCategory({
  slug: 'teori-ekonomi',
  track: 'ekonomi',
  order: 4,
  title: 'Teori dan Aliran Pemikiran Ekonomi',
  tagline: 'Dari Ibnu Khaldun dan Adam Smith sampai pemikiran ekonomi Indonesia',
  description:
    'Kategori keempat jalur Ekonomi. Menelusuri aliran pemikiran ekonomi menurut urutan sejarahnya, dari pemikir sebelum Adam Smith, ekonomi klasik, Marx, revolusi marginal, Keynes, monetarisme dan mazhab Austria, sampai ekonomi perilaku dan pemikiran ekonomi di Indonesia. Kata-kata para tokoh dibaca dari karya aslinya bila sudah menjadi domain publik, dan dari lembaga resmi bila belum.',
  chapters: [
    akarPemikiranEkonomi,
    ekonomiKlasik,
    marx,
    ekonomiNeoklasik,
    keynes,
    monetarismeAustria,
    klasikBaruKeynesianBaru,
    perilakuInstitusional,
    pemikiranEkonomiIndonesia,
  ],
});
