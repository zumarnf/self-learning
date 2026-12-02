import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsBerpikir } from './pengantar-ekonomi/berpikir/lessons';
import { lessons as lessonsCampurTangan } from './pengantar-ekonomi/campur-tangan/lessons';
import { lessons as lessonsElastisitas } from './pengantar-ekonomi/elastisitas/lessons';
import { lessons as lessonsPermintaan } from './pengantar-ekonomi/permintaan-penawaran/lessons';
import { lessons as lessonsProduksi } from './pengantar-ekonomi/produksi-pertukaran/lessons';

/**
 * Pengantar Ekonomi — the first category of the Economics track.
 *
 * Written for a reader who has never studied economics (plans/jalur-ekonomi/planning.md, K1 to K6).
 * The order of topics follows OpenStax Principles of Economics 3e, the open textbook the user chose
 * as the theoretical backbone, and every concept is paired with an international and an Indonesian
 * example (K2). Mathematics stays at light algebra (K4).
 *
 * Kopi Pagi figures are illustrations, said so in every lesson, and recomputed by
 * plans/jalur-ekonomi/hitung/. Official figures come from pages and PDFs saved with their fetch date
 * under plans/jalur-ekonomi/sumber/, never from memory (K10).
 */

const berpikir = defineChapter({
  slug: 'berpikir-seperti-ekonom',
  number: 1,
  title: 'Berpikir Seperti Ekonom',
  summary:
    'Kebiasaan berpikir yang dipakai di seluruh ilmu ekonomi. Kelangkaan sebagai titik awal, biaya peluang dan garis anggaran, keputusan di margin termasuk tarif pajak penghasilan berlapis, insentif dan cukai, model dengan asumsi ceteris paribus, serta cara memilah pernyataan positif dan normatif, mikro dan makro, moneter dan fiskal.',
  objectives: [
    'Menjelaskan kelangkaan sebagai dasar ilmu ekonomi dan membedakannya dari barang yang sulit dicari di pasar',
    'Menghitung biaya peluang, termasuk dari garis anggaran dan dari waktu yang terpakai',
    'Memutuskan dengan membandingkan manfaat dan biaya tambahan, mengabaikan sunk cost, dan menghitung pajak penghasilan per lapisan Pasal 17',
    'Mengenali insentif positif dan negatif, termasuk yang bukan uang, dan menebak akibat yang tidak diinginkan dari sebuah aturan',
    'Memakai model dengan menyebut asumsinya, dan memisahkan satu penyebab dari penyebab lain dengan ceteris paribus',
    'Memilah pernyataan positif dan normatif, mikro dan makro, kebijakan moneter dan fiskal, serta membedakan persen dari poin persentase',
  ],
  prerequisites: [],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'Rilis BPS dan Bank Indonesia November 2026',
  ],
  // 2026-11-25: bab baru, bab pertama jalur Ekonomi (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan dan setiap angka hasilnya oleh hitung/bab1.py, yang juga memastikan
  //     angka itu tertulis persis di teks materi hasil ekstraksi (alat/periksa.sh)
  //   - teks OpenStax 1.1 sampai 1.4, 2.1, 2.3, dan 3.2 dirender lewat Chromium headless dan
  //     disimpan di sumber/ bersama tanggal ambilnya
  //   - angka resmi dari rilis BPS 2 dan 5 November 2026, siaran pers Bank Indonesia 2 Maret dan
  //     18 November 2026, dan PDF UUD 1945, UU 7/2021, UU 39/2007, PMK 192/2021, 109/2022,
  //     191/2022, 97/2024, dan Permenaker 16/2024 dari JDIH BPK
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - pertimbangan PMK 191/2022 menyebut target penerimaan, sedangkan pengendalian konsumsi
  //     datang dari Pasal 2 UU Cukai. Studi kasus 1.4 dibangun dari ketegangan dua tujuan itu
  //   - pada 2025 tarif cukai SKM golongan I tidak naik, yang naik batasan harga jual ecerannya
  //   - contoh resmi di penjelasan Pasal 17 UU 7/2021 memberi tarif rata-rata 29,9 persen untuk
  //     tarif tertinggi 35 persen
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - batasan harga jual eceran ditulis sebagai harga terendah di warung, padahal PMK
  //     mendefinisikannya sebagai dasar penghitungan cukai dan memisahkan harga transaksi pasar
  //   - TPT ditulis diumumkan dua kali setahun, padahal daftar rilis BPS memuat rilis November 2025
  //   - asal kata fiskal ditulis dari ingatan tanpa sumber, dihapus
  reviewedAt: '2026-11-25',
  lessons: lessonsBerpikir,
  quiz: [
    q(
      'eko1-q1',
      'Sabtu malam Dimas bisa menonton konser dengan tiket gratis, mengambil shift berupah Rp150.000, atau membantu kakaknya pindahan yang baginya senilai Rp100.000. Di antara pilihan selain konser, Dimas menilai shift paling berharga. Berapa biaya peluang konser itu?',
      ['Rp0, karena tiketnya gratis', 'Rp150.000', 'Rp250.000', 'Rp100.000'],
      1,
      'Biaya peluang adalah nilai pilihan terbaik berikutnya yang dilepas, yaitu shift senilai Rp150.000. Tiket yang gratis tidak membuat biayanya nol. Pilihan lain tidak dijumlahkan, karena Dimas tidak mungkin melakukan semuanya pada malam yang sama.',
    ),
    q(
      'eko1-q2',
      'Uang jajan Dimas Rp90.000, Kopi susu Rp18.000 per gelas, dan tiket bus Rp4.500 per perjalanan. Berapa biaya peluang satu gelas kopi?',
      ['0,25 tiket', 'Rp18.000 saja', '4 tiket', '5 tiket'],
      2,
      'Rp18.000 dibagi Rp4.500 adalah 4, jadi setiap gelas kopi berarti melepas 4 tiket. Angka 0,25 adalah kebalikannya, yaitu biaya peluang satu tiket dihitung dalam kopi.',
    ),
    q(
      'eko1-q3',
      'Rata-rata keuntungan Kopi Pagi Rp150.000 per jam. Jam 22.00 sampai 23.00 memberi pendapatan tambahan Rp80.000 dengan biaya tambahan Rp149.000. Keputusan mana yang tepat?',
      [
        'Tetap buka, karena rata-rata per jam masih untung',
        'Tutup pukul 22.00, karena jam tambahan itu merugi Rp69.000',
        'Tetap buka, karena sewa ruko sudah dibayar',
        'Tutup pukul 21.00, karena malam selalu merugi',
      ],
      1,
      'Keputusan tambahan dilihat dari manfaat dan biaya tambahannya sendiri. Jam itu merugi Rp69.000. Rata-rata mencampur jam ramai dan jam sepi, sedangkan sewa ruko tidak berubah karena satu jam tambahan. Jam 21.00 sampai 22.00 masih untung Rp15.000, jadi menutup pukul 21.00 juga keliru.',
    ),
    q(
      'eko1-q4',
      'Penghasilan Kena Pajak seseorang naik dari Rp60.000.000 menjadi Rp61.000.000 setahun. Dengan tarif Pasal 17 UU Pajak Penghasilan, berapa tambahan pajaknya?',
      ['Rp150.000', 'Rp6.150.000', 'Rp50.000', 'Rp9.150.000'],
      0,
      'Hanya Rp1.000.000 tambahan yang masuk lapisan 15 persen, jadi tambahan pajaknya Rp150.000. Pajak totalnya menjadi Rp3.150.000. Angka Rp9.150.000 muncul kalau seluruh penghasilan dikalikan 15 persen, cara hitung yang melahirkan salah kaprah "naik gaji malah rugi".',
    ),
    q(
      'eko1-q5',
      'Inflasi tahunan Oktober 2026 sebesar 3,23 persen. Kalau beberapa bulan kemudian inflasi tahunan turun menjadi 2 persen, apa artinya?',
      [
        'Harga barang dan jasa secara umum turun',
        'Harga tetap naik dibanding setahun sebelumnya, tetapi lebih lambat',
        'Bank Indonesia pasti menurunkan BI-Rate',
        'Upah minimum ikut turun',
      ],
      1,
      'Inflasi adalah kenaikan harga secara umum. Inflasi 2 persen berarti harga tetap 2 persen lebih mahal daripada setahun sebelumnya. Harga baru benar-benar turun kalau terjadi deflasi. Keputusan BI-Rate dan upah minimum tidak otomatis mengikuti satu angka inflasi.',
    ),
  ],
  practice: {
    id: 'pengantar-ekonomi/berpikir-seperti-ekonom',
    title: 'Praktik bab ini',
    items: [
      'Tulis daftar keinginanmu bulan ini beserta biaya dan waktunya, bandingkan dengan uang dan jam yang kamu punya, lalu tandai sumber daya yang paling membatasi',
      'Untuk satu keputusan minggu ini, tulis pilihan terbaik berikutnya yang kamu lepas dan taksir nilainya dalam rupiah',
      'Buat garis anggaran untuk dua barang yang sering kamu beli, hitung kemiringannya, lalu artikan angka itu sebagai biaya peluang',
      'Hitung pajak penghasilan per lapisan Pasal 17 untuk tiga besaran Penghasilan Kena Pajak, lalu bandingkan tarif marginal dan tarif rata-ratanya',
      'Cari satu insentif di sekitarmu, misalnya promo, denda, atau aturan kantor, lalu tulis satu perilaku yang diharapkan dan satu yang tidak',
      'Ambil satu berita ekonomi, tandai kalimat positif dan normatif, lalu periksa satu angka persennya, apakah persen atau poin persentase dan dibandingkan dengan kapan',
    ],
  },
});

const produksiPertukaran = defineChapter({
  slug: 'pilihan-produksi-pertukaran',
  number: 2,
  title: 'Pilihan, Produksi, dan Pertukaran',
  summary:
    'Dari pilihan satu orang ke pilihan seluruh masyarakat. Kurva kemungkinan produksi, spesialisasi dan pembagian kerja, keunggulan absolut dan komparatif, perdagangan yang menguntungkan kedua pihak, sistem ekonomi di dunia, dan sistem ekonomi Indonesia menurut Pasal 33 UUD 1945 beserta tafsir Mahkamah Konstitusi.',
  objectives: [
    'Membaca kurva kemungkinan produksi, menghitung biaya peluang antar titik, dan membedakan titik efisien, boros, dan mustahil',
    'Menjelaskan kenapa pembagian kerja menambah hasil dan kenapa spesialisasi selalu membutuhkan pertukaran',
    'Membedakan keunggulan absolut dan komparatif, lalu menentukan keunggulan komparatif dari biaya peluang',
    'Menunjukkan kenapa perdagangan menguntungkan kedua pihak dan menghitung rentang harga tukar yang menguntungkan keduanya',
    'Membedakan ekonomi tradisional, komando, pasar, dan campuran, serta menjelaskan kenapa tidak ada pasar yang benar-benar bebas',
    'Membaca Pasal 33 UUD 1945 dan menjelaskan lima fungsi penguasaan negara menurut Mahkamah Konstitusi',
  ],
  prerequisites: [{ category: 'pengantar-ekonomi', chapter: 'berpikir-seperti-ekonom' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'UUD 1945 dan Putusan MK 001-021-022/PUU-I/2003',
    'Rilis BPS November 2026',
  ],
  // 2026-11-25: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan dan setiap angka hasilnya oleh hitung/bab2.py, termasuk nilai yang
  //     digambar ketiga diagram, yang juga memastikan angka itu tertulis persis di teks materi
  //   - ketiga diagram digambar alat/grafik.py di uji-py:3.14 (matplotlib 3.11.2), warnanya lulus
  //     validator palet dataviz, dan dilihat sendiri untuk tabrakan label (ADR-0012)
  //   - teks OpenStax 1.1, 1.4, 2.2, 33.1 sampai 33.4 dirender lewat Chromium dan disimpan di sumber/
  //   - rilis BPS 5 Februari 2021 dan 2 serta 5 November 2026, termasuk PDF Berita Resmi Statistik
  //     ekspor impor September 2026, naskah asli, Perubahan Keempat, dan satu naskah UUD 1945 dari
  //     JDIH BPK, putusan MK 001-021-022/PUU-I/2003 dari mkri.id, dan halaman Bank Dunia
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - naskah asli UUD 1945 di JDIH BPK tidak memuat Penjelasan, jadi tafsir koperasi dari
  //     Penjelasan tidak dipakai
  //   - MK sendiri merumuskan penguasaan negara sebagai "tidak anti terhadap pasar", dan menyebut
  //     listrik bisa diserahkan ke pasar bila suatu saat dinilai tidak lagi penting
  //   - Indonesia mengekspor dan mengimpor mesin elektrik dalam jumlah besar sekaligus, contoh nyata
  //     perdagangan dua arah OpenStax 33.3
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - Smith disebut filsuf Skotlandia dan judul lengkap bukunya ditulis, tanpa sumber, dihapus
  //   - tokoh pendiri negara disebut memperdebatkan asas kekeluargaan, tanpa sumber, dihapus
  //   - label R di diagram kurva Kopi Pagi menabrak kurva, dipindah ke kiri titik
  reviewedAt: '2026-11-25',
  lessons: lessonsProduksi,
  quiz: [
    q(
      'eko2-q1',
      'Di kurva kemungkinan produksi Kopi Pagi, titik C adalah 36 roti dan 85 gelas. Apa arti kombinasi 36 roti dan 70 gelas?',
      [
        'Tidak mungkin dibuat dengan lima karyawan',
        'Bisa dibuat, tetapi boros, karena 15 gelas bisa ditambah tanpa mengurangi roti',
        'Efisien, karena masih di bawah titik C',
        'Pertumbuhan, karena kurvanya bergeser',
      ],
      1,
      'Kombinasi itu berada di dalam kurva. Kedai bisa membuatnya, tetapi di titik C dengan roti yang sama ia bisa membuat 85 gelas. Titik di dalam kurva tidak efisien secara produktif, dan pertumbuhan adalah kurva yang bergeser keluar, bukan titik yang turun.',
    ),
    q(
      'eko2-q2',
      'Kenapa kurva kemungkinan produksi biasanya melengkung, bukan lurus?',
      [
        'Karena harga dua barang berubah setiap hari',
        'Karena pekerja menjadi malas saat dipindah',
        'Karena sumber daya tidak sama cocoknya untuk semua pekerjaan, sehingga biaya peluang meningkat',
        'Karena ekonom menggambarnya supaya tampak menarik',
      ],
      2,
      'Ini hukum biaya peluang yang meningkat. Karyawan pertama yang dipindah ke roti adalah yang paling cocok memanggang, sehingga hanya 5 gelas yang hilang. Karyawan terakhir adalah barista terbaik, sehingga setiap roti tambahan dibayar 8,75 gelas.',
    ),
    q(
      'eko2-q3',
      'Dalam satu jam, Bu Rina bisa meracik 30 gelas atau mencatat 60 transaksi, sedangkan Dimas 20 gelas atau 20 transaksi. Siapa yang punya keunggulan komparatif dalam meracik?',
      [
        'Bu Rina, karena ia meracik lebih banyak',
        'Dimas, karena satu gelasnya hanya mengorbankan satu catatan, sedangkan satu gelas Bu Rina mengorbankan dua',
        'Tidak ada, karena Bu Rina unggul di keduanya',
        'Keduanya sama',
      ],
      1,
      'Keunggulan komparatif dihitung dari biaya peluang, bukan dari jumlah hasil. Bu Rina punya keunggulan absolut di keduanya, tetapi Dimas melepas lebih sedikit untuk setiap gelas, jadi Dimas unggul komparatif dalam meracik dan Bu Rina dalam mencatat.',
    ),
    q(
      'eko2-q4',
      'Biaya peluang satu barel minyak adalah 0,25 bushel jagung di Arab Saudi dan 2 bushel jagung di Amerika Serikat. Harga tukar mana yang menguntungkan kedua negara?',
      [
        '0,2 bushel jagung per barel',
        '1 bushel jagung per barel',
        '2,5 bushel jagung per barel',
        '3 bushel jagung per barel',
      ],
      1,
      'Harga tukar harus berada di antara biaya peluang kedua pihak, yaitu antara 0,25 dan 2 bushel jagung per barel. Di bawah 0,25, Arab Saudi lebih baik membuat jagung sendiri. Di atas 2, Amerika Serikat lebih baik membuat minyak sendiri.',
    ),
    q(
      'eko2-q5',
      'Menurut putusan Mahkamah Konstitusi Nomor 001-021-022/PUU-I/2003, apa arti "dikuasai oleh negara" dalam Pasal 33 UUD 1945?',
      [
        'Seluruh usaha di cabang itu harus dimiliki dan dijalankan BUMN',
        'Swasta dan modal asing dilarang sama sekali',
        'Mandat kepada negara untuk membuat kebijakan dan melakukan pengurusan, pengaturan, pengelolaan, serta pengawasan',
        'Negara hanya boleh membuat aturan, tanpa memiliki usaha apa pun',
      ],
      2,
      'Mahkamah menafsirkannya dalam arti luas sebagai lima fungsi. Hanya fungsi pengelolaan yang menyangkut kepemilikan saham dan manajemen BUMN, dan putusan yang sama menyebut swasta nasional atau asing dapat ikut serta bila diajak bekerja sama oleh BUMN. Mahkamah secara tegas menolak dua tafsir, yaitu penguasaan yang disamakan dengan kepemilikan perdata dan penguasaan yang hanya sebatas kewenangan mengatur.',
    ),
  ],
  practice: {
    id: 'pengantar-ekonomi/pilihan-produksi-pertukaran',
    title: 'Praktik bab ini',
    items: [
      'Gambar kurva kemungkinan produksi untuk dua kegiatanmu selama seminggu, misalnya jam belajar dan jam bekerja, lalu tandai satu titik efisien, satu titik boros, dan satu titik mustahil',
      'Hitung biaya peluang antar titik di kurvamu dan periksa apakah biayanya meningkat',
      'Amati satu usaha di sekitarmu, catat pembagian kerjanya, lalu taksir berapa hasilnya kalau satu orang mengerjakan semuanya',
      'Bersama teman atau anggota keluarga, catat berapa yang bisa kalian kerjakan per jam untuk dua pekerjaan rumah, lalu tentukan keunggulan komparatif masing-masing',
      'Buka rilis ekspor impor BPS terbaru, lalu tandai golongan barang yang dijual Indonesia lebih banyak daripada yang dibeli, dan sebaliknya',
      'Baca bunyi Pasal 33 di JDIH BPK, cari satu berita yang menyebut pasal itu, lalu tentukan fungsi penguasaan negara mana yang sedang dibicarakan',
    ],
  },
});

const permintaanPenawaran = defineChapter({
  slug: 'permintaan-dan-penawaran',
  number: 3,
  title: 'Permintaan dan Penawaran',
  summary:
    'Model paling dasar dalam ilmu ekonomi. Permintaan dan penawaran beserta hal-hal yang menggesernya, keseimbangan pasar dengan surplus dan kekurangan, proses empat langkah untuk menebak arah harga dan jumlah setelah sebuah kejadian, dan praktik membaca pasar beras dengan data resmi BPS dan Bank Indonesia.',
  objectives: [
    'Membedakan permintaan dari jumlah yang diminta, serta penawaran dari jumlah yang ditawarkan, dan membaca skedul, kurva, serta persamaannya',
    'Menyebut faktor yang menggeser permintaan dan penawaran, lalu menentukan arah pergeserannya',
    'Menghitung harga dan jumlah keseimbangan dari persamaan dan memeriksanya dengan kedua persamaan',
    'Menjelaskan surplus dan kekurangan, serta membedakan kekurangan dari kelangkaan',
    'Menerapkan proses empat langkah pada pergeseran tunggal dan ganda, termasuk mengenali arah yang tidak pasti',
    'Membaca data produksi dan harga beras dengan model permintaan dan penawaran sambil menyebut batas modelnya',
  ],
  prerequisites: [{ category: 'pengantar-ekonomi', chapter: 'pilihan-produksi-pertukaran' }],
  stackVersions: ['OpenStax Principles of Economics 3e', 'Rilis BPS dan Bank Indonesia 2026'],
  // 2026-11-25: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/bab3.py, termasuk koefisien yang digambar ketujuh diagram,
  //     yang juga memastikan setiap angka tertulis persis di teks materi
  //   - ketujuh diagram digambar alat/grafik.py di uji-py:3.14, dilihat sendiri, dan tiga di
  //     antaranya digambar ulang karena labelnya menabrak kurva
  //   - teks OpenStax 3.1, 3.2, dan 3.3 dirender lewat Chromium dan disimpan di sumber/
  //   - siaran pers Bank Indonesia tentang inflasi Januari, Februari, dan Maret 2026, rilis BPS
  //     produksi padi 2025 dan Nilai Tukar Petani Oktober 2026
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - siaran pers BI Januari dan Februari 2026 memperlihatkan cabai turun karena panen lalu naik
  //     karena Ramadan dan cuaca, urutan nyata untuk surplus lalu pergeseran ganda
  //   - BPS melaporkan panen yang sama dalam GKP, GKG, dan beras, sehingga satuan wajib disebut
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - contoh salmon OpenStax ditulis sebagai kejadian nyata, padahal skenario latihan
  //   - isi indeks harga yang dibayar petani dirinci tanpa sumber, dihapus
  //   - pertambahan penduduk ditulis sebagai fakta tanpa sumber, diubah menjadi contoh bersyarat
  reviewedAt: '2026-11-25',
  lessons: lessonsPermintaan,
  quiz: [
    q(
      'eko3-q1',
      'Harga kopi susu di sekitar kampus naik dari Rp18.000 ke Rp21.000, dan mahasiswa membeli lebih sedikit. Kalimat mana yang tepat?',
      [
        'Permintaan kopi susu turun',
        'Jumlah kopi susu yang diminta turun, sedangkan permintaannya tidak berubah',
        'Penawaran kopi susu turun',
        'Kurva permintaan bergeser ke kiri',
      ],
      1,
      'Perubahan harga barang itu sendiri hanya menggerakkan titik di sepanjang kurva permintaan. Yang turun adalah jumlah yang diminta, dari 400 ke 280 gelas. Permintaan, yaitu kurvanya, baru berubah kalau faktor selain harga berubah.',
    ),
    q(
      'eko3-q2',
      'Harga teh manis di kantin naik. Apa yang terjadi pada permintaan kopi susu, kalau teh dan kopi susu saling menggantikan?',
      [
        'Bergeser ke kanan, karena teh adalah substitusi',
        'Bergeser ke kiri, karena teh adalah komplemen',
        'Tidak berubah, karena harga kopi susu tetap',
        'Bergerak di sepanjang kurva permintaan',
      ],
      0,
      'Kenaikan harga substitusi membuat sebagian peminum teh beralih ke kopi susu, sehingga jumlah yang diminta lebih besar pada setiap harga. Kurva permintaan kopi susu bergeser ke kanan.',
    ),
    q(
      'eko3-q3',
      'Permintaan `Qd = 1.120 - 40P` dan penawaran `Qs = 40P - 320`, dengan harga dalam ribu rupiah. Kalau harga ditahan di Rp15.000, apa yang terjadi?',
      ['Surplus 240 gelas', 'Kekurangan 240 gelas', 'Pasar seimbang', 'Kekurangan 80 gelas'],
      1,
      'Pada Rp15.000, jumlah yang diminta 520 gelas dan jumlah yang ditawarkan 280 gelas. Jumlah yang diminta lebih besar, jadi terjadi kekurangan 240 gelas. Harga di bawah keseimbangan selalu menimbulkan kekurangan.',
    ),
    q(
      'eko3-q4',
      'Harga susu segar naik sehingga penawaran kopi susu bergeser ke kiri, sementara permintaan tidak berubah. Apa akibatnya pada keseimbangan?',
      [
        'Harga naik, jumlah naik',
        'Harga turun, jumlah naik',
        'Harga naik, jumlah turun',
        'Harga turun, jumlah turun',
      ],
      2,
      'Penawaran yang turun menaikkan harga dan menurunkan jumlah. Di model bab ini, keseimbangan berpindah dari Rp18.000 dan 400 gelas ke Rp19.000 dan 360 gelas.',
    ),
    q(
      'eko3-q5',
      'Pada bulan Ramadan, permintaan cabai naik sementara cuaca buruk menurunkan pasokannya. Apa yang bisa disimpulkan dengan yakin?',
      [
        'Harga dan jumlah sama-sama naik',
        'Harga naik, sedangkan arah jumlah bergantung pada pergeseran mana yang lebih besar',
        'Jumlah naik, sedangkan arah harga tidak pasti',
        'Harga dan jumlah sama-sama tidak pasti',
      ],
      1,
      'Kedua pergeseran sama-sama mendorong harga naik, jadi harga pasti naik. Untuk jumlah, permintaan yang naik mendorongnya naik sedangkan penawaran yang turun mendorongnya turun, sehingga arahnya bergantung pada pergeseran mana yang lebih besar. Siaran pers Bank Indonesia Februari 2026 hanya mencatat harganya.',
    ),
  ],
  practice: {
    id: 'pengantar-ekonomi/permintaan-dan-penawaran',
    title: 'Praktik bab ini',
    items: [
      'Pilih satu barang yang sering kamu beli, lalu tulis skedul permintaanmu sendiri untuk lima tingkat harga',
      'Untuk barang yang sama, sebutkan satu substitusi dan satu komplemennya, lalu tentukan arah pergeseran permintaan bila harga keduanya naik',
      'Dengan persamaan permintaan dan penawaran di bab ini, hitung keseimbangan baru untuk satu pergeseran yang kamu karang sendiri, lalu periksa hasilnya dengan kedua persamaan',
      'Cari satu siaran pers inflasi Bank Indonesia terbaru, tandai kalimat yang menyebut permintaan dan yang menyebut pasokan, lalu terapkan empat langkah',
      'Buka rilis Nilai Tukar Petani BPS terbaru dan catat harga beras di penggilingan, lalu jelaskan kenapa angka itu tidak boleh dibandingkan langsung dengan harga beras di warung',
      'Tulis satu kalimat ramalan tentang harga sebuah barang dengan menyebut faktor penggesernya dan kata ceteris paribus',
    ],
  },
});

const elastisitas = defineChapter({
  slug: 'elastisitas',
  number: 4,
  title: 'Elastisitas',
  summary:
    'Ukuran kepekaan pembeli dan penjual terhadap harga dan pendapatan. Elastisitas harga permintaan dengan metode titik tengah, hubungannya dengan pendapatan total dan teka-teki panen raya, elastisitas penawaran dan peran waktu, elastisitas pendapatan dan silang dengan data belanja rumah tangga BPS, serta pembagian beban pajak yang menjawab siapa yang menanggung cukai rokok.',
  objectives: [
    'Menghitung elastisitas harga permintaan dan penawaran dengan metode titik tengah, lalu menggolongkannya',
    'Menjelaskan kenapa elastisitas berubah di sepanjang garis permintaan lurus walaupun kemiringannya tetap',
    'Memperkirakan arah perubahan pendapatan total dari elastisitas, termasuk pada pasar beras saat panen raya',
    'Menjelaskan peran waktu dan bahan baku pada elastisitas penawaran dengan data produksi padi BPS',
    'Menggolongkan barang menurut elastisitas pendapatan dan silang, serta membaca hukum Engel dari tabel BPS',
    'Menghitung pembagian beban pajak per unit dan menjelaskan kenapa penyetor tidak menentukan penanggung',
  ],
  prerequisites: [{ category: 'pengantar-ekonomi', chapter: 'permintaan-dan-penawaran' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'Susenas dan Berita Resmi Statistik BPS 2025',
    'UU 39 Tahun 2007 tentang Cukai',
  ],
  // 2026-11-25: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/bab4.py, termasuk koefisien dan angka BPS yang digambar kelima
  //     diagram, yang juga memastikan setiap angka tertulis persis di teks materi
  //   - kelima diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dua di antaranya
  //     digambar ulang karena label menabrak batang atau legenda menabrak kurva
  //   - teks OpenStax 5.1 dan 5.2 dirender lewat Chromium dan disimpan di sumber/. Bagian 5.3 dan 5.4
  //     hanya dirujuk sebagai bacaan lanjutan, isinya tidak dikutip
  //   - catatan Bank Dunia April 2019 tentang pajak tembakau (PDF), tabel BPS pengeluaran per kapita
  //     menurut golongan pengeluaran 2025 (disimpan sebagai TSV agar kolomnya tidak bergeser), Berita
  //     Resmi Statistik produksi padi 2025 angka tetap dengan tabel bulanannya, Pasal 7 UU Cukai, dan
  //     pertimbangan PMK 191/PMK.010/2022
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - model beras sub-bab 3.7 ternyata elastis di titik panen (1,29), jadi pendapatan petani naik.
  //     Teka-teki panen raya baru muncul dengan permintaan kedua yang kurang peka, dan materi
  //     mengatakannya terus terang
  //   - catatan Bank Dunia menulis elastisitas minus 0,3 sampai minus 0,8 sebagai penurunan 0,3 sampai
  //     0,8 persen untuk kenaikan harga 10 persen, padahal seharusnya 3 sampai 8 persen
  //   - contoh apartemen OpenStax 5.1 memberi 3,53 karena persen dibulatkan di tengah. Tanpa
  //     pembulatan hasilnya 3,52
  //   - belanja padi-padian di perkotaan tidak naik rapi antargolongan, dan porsi makanan di perdesaan
  //     baru turun mulai golongan menengah
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - angka produksi padi bulanan dari judul rilis bulanan BPS masih angka perkiraan. Diganti angka
  //     tetap dari Tabel 3 Berita Resmi Statistik 2 Februari 2026
  //   - persen perubahan belanja makanan sempat dihitung 148,06 di kepala, script memberi 148,05
  reviewedAt: '2026-11-25',
  lessons: lessonsElastisitas,
  quiz: [
    q(
      'eko4-q1',
      'Harga kopi susu naik dari Rp18.000 ke Rp20.000 dan jumlah yang diminta turun dari 400 ke 320 gelas. Dengan metode titik tengah, berapa elastisitas harga permintaannya dan termasuk golongan apa?',
      ['1,80, elastis', '2,11, elastis', '2,50, elastis', '0,47, inelastis'],
      1,
      'Perubahan jumlah 80 dibagi rata-rata 360 adalah 22,22 persen, perubahan harga 2 dibagi rata-rata 19 adalah 10,53 persen. Hasil baginya 2,11, lebih dari 1, jadi elastis. Angka 1,80 dan 2,50 muncul bila pembaginya nilai awal, sehingga hasilnya bergantung pada arah perubahan.',
    ),
    q(
      'eko4-q2',
      'Permintaan sebuah barang inelastis. Apa yang terjadi pada pendapatan total penjual bila harganya dinaikkan?',
      [
        'Turun, karena jumlah yang terjual berkurang',
        'Tidak berubah',
        'Naik, karena jumlah turun dalam persen yang lebih kecil daripada kenaikan harga',
        'Tidak bisa diketahui tanpa angka biaya',
      ],
      2,
      'Pada permintaan inelastis, efek harga lebih besar daripada efek jumlah, sehingga pendapatan total naik. Biaya menentukan laba, bukan pendapatan, jadi pilihan terakhir menjawab pertanyaan yang lain.',
    ),
    q(
      'eko4-q3',
      'Kenapa penawaran gabah dalam satu bulan sangat inelastis?',
      [
        'Karena petani tidak peduli harga',
        'Karena padi yang dipanen bulan ini sudah ditanam berbulan-bulan sebelumnya',
        'Karena pemerintah melarang petani menambah produksi',
        'Karena permintaan beras inelastis',
      ],
      1,
      'Dalam jangka pendek, sawah yang padinya belum menguning tidak bisa dipanen berapa pun harganya. BPS mencatat produksi April 2025 lebih dari empat kali produksi Januari 2025 karena kalender tanam, bukan karena harga. Elastisitas permintaan adalah soal sisi pembeli, bukan penjual.',
    ),
    q(
      'eko4-q4',
      'Uang saku naik 10 persen dan pembelian mi instan turun 10,53 persen, dengan harga mi tetap. Golongan barang apa mi instan bagi pembeli ini?',
      ['Barang mewah', 'Barang kebutuhan', 'Barang inferior', 'Barang pelengkap'],
      2,
      'Elastisitas pendapatannya minus 1,05. Tanda negatif berarti jumlah yang diminta turun saat pendapatan naik, yaitu barang inferior. Barang pelengkap adalah istilah untuk elastisitas silang, bukan elastisitas pendapatan.',
    ),
    q(
      'eko4-q5',
      'Pemerintah mengenakan pajak per unit yang disetor penjual. Permintaan barang itu jauh kurang elastis daripada penawarannya. Siapa yang menanggung bagian terbesar pajak?',
      [
        'Penjual, karena penjual yang menyetor ke negara',
        'Pembeli, karena pihak yang kurang elastis menanggung bagian yang lebih besar',
        'Selalu dibagi rata',
        'Pemerintah, karena pajak menurunkan jumlah transaksi',
      ],
      1,
      'Penyetor tidak menentukan penanggung. Pembeli yang kurang peka tidak banyak mengurangi pembelian saat harga naik, sehingga penjual bisa meneruskan sebagian besar pajak ke harga. Di model kopi susu dengan permintaan `Qd = 580 - 10P`, pembeli menanggung 80 persen.',
    ),
  ],
  practice: {
    id: 'pengantar-ekonomi/elastisitas',
    title: 'Praktik bab ini',
    items: [
      'Pilih dua barang yang sering kamu beli, satu yang menurutmu elastis dan satu yang inelastis, lalu tulis alasannya dengan ciri-ciri di sub-bab 4.1',
      'Dengan permintaan `Qd = 1.120 - 40P`, hitung elastisitas untuk ruas Rp20.000 ke Rp22.000 dan periksa apakah pendapatan total naik atau turun',
      'Buka tabel BPS rata-rata pengeluaran per kapita menurut golongan pengeluaran untuk tahun lain, lalu hitung porsi makanan setiap golongan dan bandingkan dengan 2025',
      'Pilih satu kelompok barang di tabel BPS yang sama, misalnya ikan atau tembakau dan sirih, lalu hitung elastisitas belanjanya dari golongan terbawah ke teratas',
      'Hitung pembagian beban pajak Rp1.000 per gelas di model kopi susu Bab 3, lalu periksa hasilnya dengan rumus kemiringan',
      'Tulis satu paragraf tentang cukai rokok yang memakai kata elastisitas, penyetor, dan penanggung dengan arti yang tepat',
    ],
  },
});

const campurTangan = defineChapter({
  slug: 'campur-tangan-pemerintah',
  number: 5,
  title: 'Pasar dan Campur Tangan Pemerintah',
  summary:
    'Surplus konsumen dan surplus produsen sebagai alat ukur, lalu empat bentuk campur tangan pemerintah di pasar. Harga maksimum dan HET beras, harga minimum dengan HPP gabah dan upah minimum, pajak per unit beserta deadweight loss-nya, dan subsidi per unit dengan penyesuaian harga BBM 2022 sebagai studi kasus.',
  objectives: [
    'Membaca kurva permintaan dan penawaran sebagai kesediaan membayar dan harga terendah penjual, lalu menghitung surplus konsumen dan surplus produsen',
    'Menjelaskan kenapa keseimbangan pasar memberi surplus total terbesar dan apa arti deadweight loss',
    'Menghitung kekurangan, kelebihan, dan deadweight loss dari harga maksimum dan harga minimum yang mengikat',
    'Menjelaskan cara HET beras dan HPP gabah dijaga lewat cadangan beras pemerintah, berdasarkan peraturan Badan Pangan Nasional',
    'Menghitung pembagian surplus, penerimaan, dan deadweight loss dari pajak dan subsidi per unit',
    'Membedakan subsidi harga dari bantuan langsung dan menjelaskan kenapa biaya subsidi BBM bisa membengkak tanpa harga eceran berubah',
  ],
  prerequisites: [{ category: 'pengantar-ekonomi', chapter: 'elastisitas' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'Peraturan Badan Pangan Nasional 5 Tahun 2024 dan 2 Tahun 2026',
    'Keputusan Menteri ESDM 218.K Tahun 2022',
  ],
  // 2026-11-25: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/bab5.py, termasuk koefisien yang digambar kelima diagram,
  //     yang juga memastikan setiap angka tertulis persis di teks materi
  //   - kelima diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dua di antaranya
  //     digambar ulang karena label deadweight loss tertimpa garis permintaan
  //   - PDF resmi Peraturan Badan Pangan Nasional 7/2023, 5/2024, dan 2/2026 dari peraturan.go.id,
  //     Keputusan Kepala Badan Pangan Nasional 14/2025 dari JDIH Bapanas, Permenaker 16/2024,
  //     siaran pers ESDM 3 September 2022 dan halaman Kepmen ESDM 218.K, penjelasan populer Nobel 2020
  //     dan 2021, serta catatan Bank Dunia 2019
  //   - OpenStax hanya dirujuk lewat judul bagian sebagai bacaan lanjutan, isinya tidak dibaca
  //     (koreksi K3 di rencana)
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - pajak dan subsidi Rp2.000 menimbulkan deadweight loss yang sama, Rp40.000, di sisi yang
  //     berlawanan dari keseimbangan, dan keduanya menjadi empat kali lipat saat besarnya dilipatduakan
  //   - penelitian Card dan Krueger dalam penjelasan Nobel 2021 bertentangan dengan ramalan model
  //     persaingan sempurna tentang upah minimum, dan materi menyebutnya terus terang
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - angka HET beras Agustus 2025 hanya ditemukan di berita, salinan resmi keputusannya tidak
  //     ditemukan, jadi yang dipakai tabel resmi Perbadan 5/2024 dengan tanggalnya
  //   - kalimat bahwa rokok dan BBM dikenai pajak khusus di banyak negara tidak punya sumber, dihapus
  //   - satuan rupiah dan ribu rupiah sempat tercampur di satu blok kode, diseragamkan ke ribu rupiah
  reviewedAt: '2026-11-25',
  lessons: lessonsCampurTangan,
  quiz: [
    q(
      'eko5-q1',
      'Dimas rela membayar sampai Rp22.000 untuk segelas kopi susu dan membelinya seharga Rp18.000. Berapa surplus konsumen Dimas?',
      ['Rp22.000', 'Rp18.000', 'Rp4.000', 'Rp40.000'],
      2,
      'Surplus konsumen adalah selisih antara kesediaan membayar dan harga yang benar-benar dibayar, yaitu Rp22.000 dikurangi Rp18.000. Angka Rp40.000 adalah deadweight loss pajak Rp2.000 untuk seluruh pasar, bukan surplus satu pembeli.',
    ),
    q(
      'eko5-q2',
      'Pemerintah menetapkan harga maksimum kopi susu Rp16.000, sedangkan harga keseimbangannya Rp18.000. Berapa gelas yang terjual setiap hari?',
      ['480 gelas', '400 gelas', '320 gelas', '160 gelas'],
      2,
      'Pada Rp16.000 pembeli mau 480 gelas, tetapi penjual hanya mau membuat 320 gelas. Yang terjual adalah sisi yang lebih kecil, 320 gelas. Selisih 160 gelas adalah kekurangan.',
    ),
    q(
      'eko5-q3',
      'Menurut Peraturan Badan Pangan Nasional Nomor 2 Tahun 2026, kapan pemerintah membeli gabah atau beras dengan mengacu pada HPP?',
      [
        'Setiap saat, berapa pun harga pasarnya',
        'Bila rata-rata harga pasar setempat di tingkat produsen di bawah HPP',
        'Hanya bila harga beras di konsumen melebihi HET',
        'Hanya saat impor beras dihentikan',
      ],
      1,
      'Pasal 10 menyebut pembelian dengan mengacu pada HPP dilakukan bila rata-rata harga pasar setempat di tingkat produsen di bawah HPP. Saat harga pasar di atas HPP, diberikan fleksibilitas harga pembelian. Itulah ciri harga minimum yang hanya mengikat bila harga pasar jatuh di bawahnya.',
    ),
    q(
      'eko5-q4',
      'Pajak per unit di pasar kopi susu dinaikkan dari Rp2.000 menjadi Rp4.000. Apa yang terjadi pada deadweight loss?',
      [
        'Tetap Rp40.000',
        'Naik dua kali lipat menjadi Rp80.000',
        'Naik empat kali lipat menjadi Rp160.000',
        'Turun karena penerimaan pajak naik',
      ],
      2,
      'Pajak yang lebih besar memperlebar alas segitiga, yaitu gelas yang hilang dari 40 menjadi 80, sekaligus mempertinggi tingginya dari Rp2.000 menjadi Rp4.000. Luasnya naik empat kali, dari Rp40.000 menjadi Rp160.000.',
    ),
    q(
      'eko5-q5',
      'Kenapa biaya subsidi BBM bisa naik tajam walaupun harga eceran di pompa tidak berubah?',
      [
        'Karena pembeli menggunakan BBM lebih hemat',
        'Karena biaya penyediaan naik sementara harga eceran ditahan, sehingga selisih per liter dikali seluruh liter yang terjual melebar',
        'Karena subsidi hanya diberikan kepada kendaraan umum',
        'Karena harga Pertamax ikut ditahan',
      ],
      1,
      'Saat harga minyak dunia naik dan harga eceran ditahan, pemerintah menanggung selisih yang makin lebar untuk setiap liter. Di model kopi susu, menahan harga pembeli di Rp17.000 saat biaya naik membuat biaya subsidi berlipat dua dari Rp880.000 menjadi Rp1.760.000 sehari.',
    ),
  ],
  practice: {
    id: 'pengantar-ekonomi/campur-tangan-pemerintah',
    title: 'Praktik bab ini',
    items: [
      'Pilih satu barang yang sering kamu beli, tulis berapa kesediaan membayarmu dan harga yang biasa kamu bayar, lalu hitung surplus konsumenmu dalam sebulan',
      'Dengan pasar kopi susu Bab 3, hitung kekurangan dan deadweight loss untuk harga maksimum Rp15.000',
      'Buka Peraturan Badan Pangan Nasional Nomor 5 Tahun 2024 dan cari HET beras untuk wilayah tempat tinggalmu, lalu jelaskan kapan batas itu mengikat',
      'Hitung surplus konsumen, surplus produsen, penerimaan pajak, dan deadweight loss untuk pajak Rp3.000 per gelas, lalu periksa pola kuadratnya',
      'Tulis satu paragraf tentang upah minimum yang menyebut ramalan model sederhana sekaligus temuan Card dan Krueger',
      'Bandingkan subsidi harga BBM dengan bantuan langsung tunai dalam satu tabel berisi siapa yang menerima, berapa besarnya, dan apa ongkos efisiensinya',
    ],
  },
});

export const pengantarEkonomi = defineCategory({
  slug: 'pengantar-ekonomi',
  track: 'ekonomi',
  order: 1,
  title: 'Pengantar Ekonomi',
  tagline: 'Cara berpikir ekonom, dari kelangkaan sampai pasar',
  description:
    'Kategori pertama jalur Ekonomi untuk pembaca yang belum pernah belajar ekonomi. Dimulai dari kebiasaan berpikir seorang ekonom, yaitu kelangkaan, biaya peluang, keputusan di margin, insentif, dan model. Setiap konsep diberi contoh dari kedai Kopi Pagi dan dari data resmi Indonesia serta negara lain, dengan hitungan yang cukup memakai aljabar sederhana.',
  chapters: [berpikir, produksiPertukaran, permintaanPenawaran, elastisitas, campurTangan],
});
