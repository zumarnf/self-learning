import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsMembersihkan } from './analisis-data/membersihkan-data/lessons';
import { lessons as lessonsMengolah } from './analisis-data/mengolah-data/lessons';
import { lessons as lessonsStatistika } from './analisis-data/statistika-eda/lessons';
import { lessons as lessonsVisualisasi } from './analisis-data/visualisasi/lessons';

/**
 * Analisis dan Visualisasi Data — the second category of the Data Science track.
 *
 * Builds on Python untuk Data: the reader already reads a CSV and filters it with pandas. This
 * category cleans dirty data, reshapes and joins tables, draws honest charts with matplotlib, and
 * ends with statistics and a full exploratory analysis, all on the Kopi Pagi dataset
 * (plans/jalur-data-science/planning.md, Kategori 2).
 *
 * Every Python output was produced by a real Jupyter kernel in the uji-py:3.14 image (Python
 * 3.14.10, pandas 3.1.0, NumPy 2.5.4) through plans/jalur-data-science/alat/jalankan.py.
 */

const membersihkan = defineChapter({
  slug: 'membersihkan-data',
  number: 1,
  title: 'Membersihkan Data',
  summary:
    'Membersihkan ekspor kasir Depok bulan Maret yang rusak seperti data sungguhan, dari mengenali kerusakan, nilai kosong, baris ganda, tipe data, teks dan tanggal yang tidak seragam, sampai membuktikan hasilnya terhadap data resmi.',
  objectives: [
    'Memeriksa data baru dengan info, isna, unique, value_counts, duplicated, dan describe, lalu menulis daftar kerusakan sebelum memperbaiki apa pun',
    'Memutuskan nasib nilai kosong dan baris ganda berdasarkan artinya, bukan kebiasaan',
    'Mengubah teks menjadi angka dan tanggal dengan format eksplisit, dan memeriksa nilai yang gagal diubah',
    'Menyeragamkan teks dengan method str dan kamus pengganti',
    'Menyusun langkah pembersihan menjadi satu fungsi yang bisa dijalankan ulang, lalu membuktikan hasilnya terhadap data resmi',
  ],
  prerequisites: [{ category: 'data-science-dasar', chapter: 'pandas-dasar' }],
  stackVersions: ['Python 3.14.10', 'pandas 3.1.0', 'NumPy 2.5.4'],
  // 2026-11-03: bab baru, bab pertama kategori Analisis dan Visualisasi Data, tujuh sub-bab.
  //
  // DATASET: public/data/kopi-pagi/ekspor-kasir-depok-maret.csv, 1248 baris, dibuat oleh
  // alat/buat-data-kotor.py dari baris Depok Maret 2026 di transaksi.csv yang terkunci, seed
  // 20260104, lalu dikunci SHA-256 oleh src/test/dataset-kopi-pagi.test.ts (keputusan K14).
  // produk.csv dipakai di sub-bab 1.4, 1.5, dan 1.7, transaksi.csv sebagai pembanding di 1.7.
  //
  // Yang BENAR-BENAR dieksekusi: seluruh sel lewat alat/jalankan.py (kasus/a1-*.py,
  // keluaran/a1-*.txt), termasuk fungsi bersihkan di 1.7 dan kedua penjaganya yang diuji dengan
  // data yang sengaja dirusak. Hasil akhirnya 1233 baris, sama dengan data resmi kecuali 12
  // jumlah yang ditandai dan 8 cara bayar berlabel Tidak tercatat, dan selisih omzet 227.000
  // sama persis dengan nilai resmi kedua belas baris yang ditandai. Setiap blok keluaran dicek
  // utuh terhadap rekamannya dengan alat/cek-keluaran.py, 79 dari 79 cocok persis.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - jumlah float dikali harga teks memunculkan TypeError can't multiply sequence, tetapi
  //     jumlah bilangan bulat dikali harga teks berjalan tanpa error dan mengulang teksnya
  //   - panjang teks tanggal sama-sama 10 untuk 2026-03-02 dan 02/03/2026
  //   - dropna tanpa subset membuang 13 baris, bukan 5, dan == None menghitung nol
  //   - drop_duplicates dengan subset no_struk membuang 407 baris, padahal yang ganda 15
  //   - inplace di drop_duplicates memunculkan Pandas4Warning deprecated di pandas 3.1.0
  //   - harga 22.000 yang hanya dibuang Rp-nya terbaca 22.0, seribu kali lebih kecil
  //   - str.replace dengan pola tanpa regex=True tidak mengubah apa pun
  //   - pesan error to_datetime menyarankan format mixed bersama dayfirst, dan saran itu
  //     menyebarkan tanggal Maret ke dua belas bulan, 882 dari 1233 baris yang tetap di Maret
  //   - format %m/%d/%Y hanya gagal pada tanggal 13 ke atas
  //   - Maret 2026 punya lima Minggu, Senin, dan Selasa, sehingga Minggu terlihat paling ramai
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - penanda perlu_dicek versi pertama hanya menandai 7 dari 12 baris, karena between pada
  //     <NA> menghasilkan <NA>. Dijadikan bagian materi 1.7 dan diperbaiki dengan fillna(False)
  //   - tabel cara bayar kosong di 1.2 diketik ulang dan kehilangan spasi di akhir americano.
  //     Tertangkap cek-keluaran.py, lalu daftar kerusakan 1.1 dilengkapi dengan menu berakhiran
  //     spasi yang semula tidak disebut
  //   - produk.csv semula disebut berasal dari kategori Python untuk Data, padahal tidak pernah
  //     disebut di sana. Kini diberi link unduhan dan penjelasan
  //   - \D semula ditulis bukan angka 0 sampai 9. Dokumentasi re menyebut setara [^0-9] hanya
  //     dengan flag ASCII
  //   - klaim tidak ada kombinasi argumen format mixed yang benar, dan tidak ada negara yang
  //     menulis tahun-tanggal-bulan, tidak diverifikasi, dihapus
  //   - "fungsi pembersih" dan "tautan" ditolak test istilah
  // 2026-11-05: sapuan istilah K27 (plans/jalur-data-science), hanya prosa. Kode dan keluaran kernel
  // tetap, dan dijaga test istilah praktisi data science. simpangan baku jadi standard deviation.
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Tidak ada perubahan isi. Semua keluaran cocok.
  reviewedAt: '2026-11-20',
  lessons: lessonsMembersihkan,
  quiz: [
    q(
      'avd1-q1',
      'Kolom `jumlah` berisi bilangan bulat dan kolom `harga` berisi teks seperti `"15000"`. Apa hasil `df["jumlah"] * df["harga"]` untuk baris dengan jumlah 2?',
      ['30000', '`TypeError`', 'Teks `1500015000`', 'NaN'],
      2,
      "Teks dikali bilangan bulat berarti teks itu diulang, sehingga hasilnya `1500015000` tanpa error. Hanya bila `jumlah` berupa float muncul `TypeError: can't multiply sequence by non-int of type 'float'`. Karena itu periksa `info()` sebelum menghitung, jangan menunggu error.",
    ),
    q(
      'avd1-q2',
      'Kolom `jumlah` kosong di 5 baris, tetapi `df.dropna()` membuang 13 baris dari ekspor Depok. Kenapa?',
      [
        'Karena ada 8 baris ganda',
        'Karena 8 baris lain kosong di kolom `metode_bayar`',
        'Karena `dropna` juga membuang jumlah nol',
        'Karena NaN tidak sama dengan dirinya sendiri',
      ],
      1,
      'Tanpa argumen, `dropna` membuang baris yang kosong di kolom mana pun. Delapan baris yang cara bayarnya kosong ikut terbuang walau jumlah dan harganya lengkap. `df.dropna(subset=["jumlah"])` hanya membuang 5 baris.',
    ),
    q(
      'avd1-q3',
      'Satu baris ekspor Kopi Pagi adalah satu menu di dalam satu struk. Kolom mana yang tepat untuk `subset` saat mencari baris ganda?',
      ['`["no_struk"]`', '`["kode"]`', '`["no_struk", "kode"]`', '`["tanggal", "jam"]`'],
      2,
      'Nomor struk boleh berulang karena satu struk berisi beberapa menu, dan kode menu berulang ratusan kali. Gabungan keduanya yang seharusnya unik. `subset=["no_struk"]` menyisakan satu baris per struk dan membuang 407 baris, padahal yang ganda hanya 15.',
    ),
    q(
      'avd1-q4',
      'Dimas membuang `Rp` dari harga `Rp22.000`, lalu menjalankan `pd.to_numeric`. Apa hasilnya untuk nilai itu?',
      ['22000', '22.0', '`ValueError`', 'NaN'],
      1,
      'Titik dibaca sebagai tanda desimal, sehingga `22.000` menjadi 22, seribu kali lebih kecil, tanpa error. Buang semua yang bukan angka dengan `str.replace(r"\\D", "", regex=True)`, lalu periksa pasangan kode dan harga.',
    ),
    q(
      'avd1-q5',
      'Ejaan resmi menu Kopi Pagi adalah `Kopi susu`. Rangkaian mana yang mengubah `" kopi susu "` menjadi ejaan resmi?',
      [
        '`str.lower()`',
        '`str.strip().str.title()`',
        '`str.strip().str.capitalize()`',
        '`str.replace(" ", "").str.capitalize()`',
      ],
      2,
      '`title` menghasilkan `Kopi Susu`, yang seragam tetapi tidak cocok dengan data lain. `str.replace(" ", "")` ikut membuang spasi tengah menjadi `Kopisusu`. `lower` tidak membuang spasi. `strip` lalu `capitalize` menghasilkan `Kopi susu`.',
    ),
    q(
      'avd1-q6',
      'Kolom tanggal berisi `2026-03-05` dan `05/03/2026`. Apa hasil `pd.to_datetime(..., format="mixed", dayfirst=True)` untuk `2026-03-05`?',
      ['5 Maret 2026', '3 Mei 2026', '`ValueError`', 'NaT'],
      1,
      'Dengan `dayfirst=True`, angka setelah tahun pun dibaca sebagai hari lebih dulu, sehingga tanggal ISO yang tadinya benar menjadi 3 Mei. Dokumentasi pandas menyebut `format="mixed"` berisiko dan `dayfirst` tidak tegas. Baca setiap format dengan kode format eksplisit, lalu gabungkan dengan `fillna`.',
    ),
    q(
      'avd1-q7',
      '`jumlah` ber-dtype `Int64` dan punya 5 nilai kosong. Berapa baris yang ditandai oleh `~jumlah.between(1, 5)` bila ada 7 jumlah lain di luar rentang?',
      ['12', '7', '5', '0'],
      1,
      'Syarat pada `<NA>` menghasilkan `<NA>`, dan membaliknya dengan `~` tetap `<NA>`, sehingga kelima nilai kosong tidak ditandai. Putuskan sendiri artinya dengan `jumlah.between(1, 5).fillna(False)`, lalu penandanya menjadi 12.',
    ),
  ],
  practice: {
    id: 'analisis-data/membersihkan-data',
    title: 'Praktik bab ini',
    items: [
      'Unduh ekspor-kasir-depok-maret.csv, jalankan info, isna, unique, value_counts, duplicated, dan describe, lalu tulis daftar kerusakanmu sendiri sebelum membaca sub-bab berikutnya',
      'Bandingkan sum, count, dan len kolom jumlah, lalu tulis tabel keputusan untuk setiap kolom yang punya nilai kosong beserta alasannya',
      'Hitung baris ganda dengan semua kolom dan dengan kunci no_struk dan kode, buang ke nama baru dengan ignore_index, lalu buktikan banyaknya struk tidak berubah',
      'Ubah harga menjadi angka dengan pola regex, bandingkan dengan hasil errors coerce, lalu buktikan setiap kode berpasangan dengan satu harga',
      'Seragamkan cabang dan menu, perbaiki salah ketik dengan kamus pengganti, lalu buktikan hasilnya dengan nama menu yang dipulihkan dari kode dan dengan isin terhadap produk.csv',
      'Baca kolom tanggal dengan dua kode format, buktikan setiap baris cocok tepat dengan satu format, lalu bandingkan dengan hasil format mixed per bulan',
      'Tulis fungsi bersihkan dengan penjaganya, uji dengan data yang sengaja dirusak, lalu bandingkan hasilnya dengan transaksi.csv sampai selisih omzetnya bisa dijelaskan',
    ],
  },
});

const mengolah = defineChapter({
  slug: 'mengolah-data',
  number: 2,
  title: 'Mengolah dan Menggabung Data',
  summary:
    'Menjawab pertanyaan bisnis dari data yang sudah bersih, dari groupby dan agregasi, pivot_table dan crosstab, menggabungkan tabel dengan merge, mengubah bentuk tabel dengan concat dan melt, data waktu dengan resample dan rolling, sampai mengelompokkan angka dengan cut.',
  objectives: [
    'Menghitung ringkasan per kelompok dengan groupby dan agg, dan membedakan rata-rata per baris dengan rata-rata per struk',
    'Menyusun tabel dua arah dengan pivot_table dan crosstab, termasuk porsi per baris',
    'Menggabungkan tabel dengan merge dan membuktikan hasilnya dengan validate dan indicator',
    'Mengubah bentuk tabel antara lebar dan panjang dengan melt dan pivot',
    'Meringkas data waktu dengan resample dan rolling, lalu membandingkan sebelum dan sesudah sebuah perubahan',
    'Mengelompokkan angka dengan cut dan qcut, dan mengurutkan kategori dengan dtype category',
  ],
  prerequisites: [{ category: 'analisis-data', chapter: 'membersihkan-data' }],
  stackVersions: ['Python 3.14.10', 'pandas 3.1.0', 'NumPy 2.5.4'],
  // 2026-11-03 sampai 2026-11-04: bab baru, tujuh sub-bab, pada empat file Kopi Pagi yang terkunci.
  //
  // Yang BENAR-BENAR dieksekusi: seluruh sel lewat alat/jalankan.py (kasus/a2-*.py,
  // keluaran/a2-*.txt), dan setiap blok keluaran dicek utuh terhadap rekamannya dengan
  // alat/cek-keluaran.py. Klaim di prosa yang bukan keluaran blok juga dijalankan, misalnya
  // banyaknya setiap hari dalam enam bulan, hari hujan lebat per bulan, member yang tidak pernah
  // berbelanja, resample yang mengisi hari kosong dengan 0, dan member di batas kuartil.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - groupby().sum() gagal dengan TypeError karena kolom tanggal, dan sum pada teks
  //     menyambung nama menu menjadi 89850 karakter
  //   - nunique member per cabang berjumlah 582, padahal member berbeda 285
  //   - menyimpan hasil groupby().sum() sebagai kolom mengisi 27108 baris dengan NaN
  //   - rata-rata per hari membalik urutan Rabu dan Kamis dibanding total
  //   - pivot_table tanpa aggfunc merata-ratakan
  //   - porsi QRIS naik dari 49 ke 65 persen struk, tersembunyi di rata-rata 58 persen
  //   - 202 dari 285 member pernah berbelanja di cabang lain
  //   - merge cuaca dengan tanggal saja melipatgandakan baris dan omzet tepat tiga kali
  //   - concat dari dua saringan df yang sama tetap punya index unik. Index ganda baru muncul
  //     dari potongan yang dinomori ulang, seperti file terpisah
  //   - resample("M") ditolak pandas 3, dan minggu terakhir berlabel 5 Juli hanya berisi 2 hari
  //   - cut dengan right=True bawaan membuat 2244 transaksi pukul 7 menjadi NaN
  //   - qcut dengan duplicates="drop" pada kolom jumlah menghasilkan satu kelompok saja
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - URL pandas.core.groupby 404 di pandas 3, diganti pandas.api.typing
  //   - sub-bab 4.1 kategori 1 semula dirujuk untuk pemasangan Series berdasarkan label, padahal
  //     tidak membahasnya
  //   - tabel rata-rata pivot semula disebut terlihat seperti omzet dibagi seribu, ternyata
  //     sekitar lima ribu. Selisih porsi per baris dan per struk semula ditulis empat per seribu,
  //     ternyata lima
  //   - antrean Bandung di akhir pekan disebut tanpa data, diganti struk terbanyak
  //   - dugaan index ganda dari concat saringan df ternyata salah, dibuktikan kernel
  // 2026-11-05: sapuan istilah K27 (plans/jalur-data-science), hanya prosa. Kode dan keluaran kernel
  // tetap, dan dijaga test istilah praktisi data science. rata-rata bergerak jadi moving average, jendela
  // rolling jadi window.
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Tidak ada perubahan isi. Semua keluaran cocok.
  reviewedAt: '2026-11-20',
  lessons: lessonsMengolah,
  quiz: [
    q(
      'avd2-q1',
      'Bu Rina ingin tahu berapa kali pelanggan datang ke kasir di setiap cabang. Kode mana yang tepat untuk data transaksi Kopi Pagi?',
      [
        '`df.groupby("cabang").size()`',
        '`df.groupby("cabang")["no_struk"].nunique()`',
        '`df.groupby("cabang")["jumlah"].sum()`',
        '`df["cabang"].value_counts()`',
      ],
      1,
      'Satu kunjungan adalah satu struk, dan satu struk bisa berisi beberapa baris menu. `size` dan `value_counts` menghitung baris, 10.476 di Bandung, sedangkan `nunique` pada `no_struk` menghitung struk berbeda, 6.977. `sum` atas `jumlah` menghitung gelas dan potong.',
    ),
    q(
      'avd2-q2',
      'Banyaknya member berbeda per cabang adalah 215, 185, dan 182. Kenapa jumlahnya, 582, lebih besar dari 285 member berbeda di seluruh data?',
      [
        'Ada baris member yang tercatat ganda',
        'Member yang berbelanja di beberapa cabang dihitung sekali di setiap cabang',
        '`nunique` ikut menghitung nilai kosong',
        'Data member rusak',
      ],
      1,
      '`nunique` per kelompok hanya bisa dijumlahkan bila setiap nilai milik satu kelompok saja. Struk selalu milik satu cabang, sehingga 6.977, 6.157, dan 4.987 berjumlah tepat 18.121. Member tidak, sehingga totalnya harus dihitung ulang dari seluruh data.',
    ),
    q(
      'avd2-q3',
      'Apa yang dihitung `df.pivot_table(index="cabang", columns="kategori", values="total")` tanpa argumen `aggfunc`?',
      ['Total omzet', 'Rata-rata nilai per baris menu', 'Banyaknya baris', '`ValueError`'],
      1,
      'Dokumentasi pandas menyebut bawaan `aggfunc` adalah `"mean"`. Tabelnya keluar tanpa error dan tanpa tanda bahwa isinya rata-rata, sekitar 22 ribu untuk kopi di Bandung. Untuk total, tulis `aggfunc="sum"`.',
    ),
    q(
      'avd2-q4',
      'Tabel cuaca punya satu baris per tanggal dan kota. Apa yang terjadi bila transaksi digabung dengan cuaca memakai `on="tanggal"` saja dan `how="left"`?',
      [
        'Error karena kunci kurang',
        'Setiap transaksi mendapat tiga baris cuaca, sehingga baris dan omzet menjadi tiga kali lipat',
        'Hanya cuaca kota pertama yang dipakai',
        'Hasilnya benar karena tanggalnya cocok',
      ],
      1,
      'Tanpa error, 27.108 baris menjadi 81.324 dan omzet tiga kali lipat. Kunci yang benar adalah tanggal dan kota. Dengan `validate="many_to_one"`, kesalahan ini berhenti sebagai `MergeError`.',
    ),
    q(
      'avd2-q5',
      'Kuartal pertama dan kedua dibaca dari dua file terpisah, lalu ditumpuk dengan `pd.concat([q1, q2])`. Apa yang dikembalikan `gabung.loc[0]`?',
      [
        'Baris pertama kuartal pertama',
        'Dua baris, baris pertama dari setiap file',
        '`KeyError: 0`',
        'Baris pertama kuartal kedua',
      ],
      1,
      'Setiap file yang dibaca `read_csv` diberi index mulai dari 0, dan `concat` mempertahankannya. Label 0 milik dua baris, struk 1 dan struk 7895. Tulis `pd.concat([q1, q2], ignore_index=True)`.',
    ),
    q(
      'avd2-q6',
      'Omzet mingguan dari `resample("W")` untuk data 1 Januari sampai 30 Juni 2026 berakhir dengan minggu berlabel 5 Juli yang omzetnya hanya seperlima minggu sebelumnya. Apa penyebabnya?',
      [
        'Penjualan anjlok di akhir Juni',
        'Minggu itu hanya berisi 29 dan 30 Juni, dua hari',
        'Kode frekuensi W salah',
        'Ada data yang hilang',
      ],
      1,
      '`"W"` adalah minggu yang berakhir hari Minggu, dan labelnya tanggal hari Minggu itu, walau datanya berakhir lebih dulu. Hitung banyaknya hari dengan `agg(["sum", "size"])`, lalu saring minggu yang penuh sebelum membandingkan atau menggambar.',
    ),
    q(
      'avd2-q7',
      'Jam transaksi bernilai 7 sampai 21. Apa yang terjadi pada transaksi pukul 7 dengan `pd.cut(jam, bins=[7, 11, 15, 22])`?',
      ['Masuk kelompok pertama', 'Menjadi NaN', '`ValueError`', 'Masuk kelompok terakhir'],
      1,
      'Bawaannya `right=True`, sehingga interval pertama adalah `(7, 11]` dan 7 tidak termasuk. 2.244 transaksi menjadi NaN tanpa error. Dengan `right=False`, intervalnya `[7, 11)`, dan periksa hasilnya dengan `value_counts(dropna=False)`.',
    ),
  ],
  practice: {
    id: 'analisis-data/mengolah-data',
    title: 'Praktik bab ini',
    items: [
      'Terjemahkan tiga pertanyaan per cabang ke tabel per apa, kolom apa, dan agregasi apa, lalu jawab dengan groupby dan periksa jumlah semua kelompoknya',
      'Susun satu tabel ringkasan per cabang dengan agregasi bernama, hitung porsi omzet setiap menu di cabangnya dengan transform, lalu bandingkan total dan rata-rata harian per nama hari',
      'Buat tabel omzet cabang dan kategori dengan margins, lalu hitung porsi cara bayar per struk per bulan dengan crosstab dan bandingkan dengan porsi per baris',
      'Gabungkan transaksi dengan pelanggan dan cuaca memakai how, validate, dan indicator, periksa banyaknya baris sebelum dan sesudah, lalu hitung porsi belanja member di luar cabang daftarnya',
      'Tumpuk dua kuartal dengan ignore_index, bandingkan omzetnya berdampingan dengan concat axis 1, lalu ubah tabel omzet bulanan ke bentuk panjang dan kembali lagi',
      'Hitung omzet mingguan beserta banyaknya hari, buang minggu yang tidak penuh, tambahkan moving average tujuh hari, lalu bandingkan hari gajian dan porsi kopi susu sebelum dan sesudah 1 April',
      'Kelompokkan jam menjadi pagi, siang, dan sore dengan cut, bagi member menjadi empat kelompok belanja dengan qcut, lalu susun rata-rata omzet per hari dari Senin sampai Minggu dengan dtype category',
    ],
  },
});

const visualisasi = defineChapter({
  slug: 'visualisasi',
  number: 3,
  title: 'Visualisasi dengan matplotlib',
  summary:
    'Menggambar temuan bab sebelumnya dengan matplotlib, dari Figure dan Axes, grafik garis untuk tren, batang untuk perbandingan, histogram dan boxplot untuk sebaran, scatter untuk hubungan, beberapa grafik sekaligus, sampai grafik yang jujur dan aman untuk buta warna.',
  objectives: [
    'Membuat grafik dengan Figure dan Axes, lengkap dengan judul, label bersatuan, dan angka sumbu yang terbaca',
    'Memilih bentuk grafik dari pertanyaannya, garis untuk tren, batang untuk perbandingan, histogram dan boxplot untuk sebaran, scatter untuk hubungan',
    'Menyusun beberapa grafik dalam satu figure dan memakai small multiples sebagai pengganti sumbu ganda',
    'Mengenali grafik yang menyesatkan dan memeriksa palet warna dengan perhitungan, bukan perkiraan',
  ],
  prerequisites: [{ category: 'analisis-data', chapter: 'mengolah-data' }],
  stackVersions: ['Python 3.14.10', 'pandas 3.1.0', 'matplotlib 3.11.2'],
  // 2026-11-04: bab baru, tujuh sub-bab, 33 grafik.
  //
  // Yang BENAR-BENAR dieksekusi: setiap grafik digambar kernel Jupyter lewat alat/jalankan.py
  // (kasus/a3-*.py) dan PNG-nya disalin byte demi byte ke public/images/data-science/visualisasi/
  // (ADR-0011). Setiap gambar dilihat sebelum teks alternatifnya ditulis. Ukuran setiap PNG dicek
  // test terhadap header file-nya. Palet dipilih dengan validator skill dataviz (K17). Error
  // grouped_bar di matplotlib 3.10.9 dijalankan di container sekali pakai (keluaran/a3-3-mpl310.txt).
  // Halaman 3.1 diperiksa di browser sungguhan dan diaudit web-design-guidelines.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - plt.savefig di sel lain menyimpan kanvas kosong 640x480 tanpa error
  //   - ax.plot(x, y1, y2) ternyata benar, y2 digambar terhadap index tanggalnya sendiri, jadi
  //     tidak dipakai sebagai jebakan
  //   - grouped_bar baru ada di matplotlib 3.11 dan masih provisional
  //   - boxplot(labels=...) ditolak, dan saran di pesan errornya, label, menyesatkan
  //   - bins dengan tepi terakhir di bawah nilai terbesar membuang data tanpa peringatan
  //   - pengaruh hujan tetap ada di Bogor setelah periode disamakan, jadi hujan dan bulan
  //     sama-sama berpengaruh
  //   - sharey ditambah set_ylim di dalam perulangan memotong grafik kopi susu tanpa peringatan
  //   - warna bawaan tab10 untuk tiga seri gagal validator, hijau dan oranye DeltaE 0,7 protan
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - jalankan.py mewarisi MPLBACKEND=Agg sehingga tidak ada PNG sama sekali, diperbaiki di alat
  //   - tepi bins 3.4 semula berhenti di 138 dan 130, dua struk hilang. Dijadikan bahan Coba sendiri
  //   - set_ylim di dalam perulangan 3.6 memotong data. Dijadikan bagian 4
  //   - escape kutip tunggal tertulis ganda dua kali, tertangkap tsc dan grep
  //   - klaim yang dibetulkan setelah dihitung: selisih harian 1,6 bukan 2 juta, Bogor melampaui
  //     bukan menyamai Bandung, wadah 10 sampai 20 ribu hanya struk satu barang, Bogor paling banyak
  //     hari hujan tetapi bukan hari hujan lebat, kenaikan kopi susu terbesar dalam dua minggu
  //     bukan satu minggu, atribusi small multiples ke Tufte dihapus karena dari ingatan
  //   - rujukan membongkar tuple ke sub-bab 2.3 kategori 1 salah, diganti enumerate di 2.6
  //
  // KESALAHAN YANG TERTANGKAP SESUDAH BAB SELESAI (2026-11-04, saat menulis 4.6):
  //   - 3.2 menyebut Bandung tetap teratas dan minggu 29 Maret satu-satunya minggu Bogor di atas
  //     Bandung. Kernel (kasus/a4-6-cek-salip.py) menemukan dua dari 25 minggu penuh, 1 Maret
  //     selisih 0,46 juta dan 29 Maret 0,32 juta. Grafiknya sudah benar sejak awal, yang salah
  //     kalimat yang ditulis dari pengamatan grafik tanpa dihitung. Teks, alt, dan studi kasus
  //     dibetulkan. Depok terbawah di 25 dari 25 minggu, dihitung di kasus yang sama.
  // 2026-11-05: sapuan istilah K27 (plans/jalur-data-science), hanya prosa. Kode dan keluaran kernel
  // tetap, dan dijaga test istilah praktisi data science. kumis jadi whisker, pencilan jadi outlier,
  // jarak antarkuartil jadi IQR. Entri boxplot dan outlier ditulis ulang untuk pemula.
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Untuk pemula: cara membaca daftar warna lewat rcParams di 3.7 kini dijelaskan.
  reviewedAt: '2026-11-20',
  lessons: lessonsVisualisasi,
  quiz: [
    q(
      'avd3-q1',
      'Grafik dibuat di satu sel, lalu di sel berikutnya Dimas menjalankan `plt.savefig("omzet.png")`. Apa isi file itu?',
      [
        'Grafik dari sel sebelumnya',
        'Kanvas kosong tanpa grafik',
        '`ValueError`',
        'Grafik dengan latar transparan',
      ],
      1,
      'Di akhir setiap sel, JupyterLab menampilkan grafik lalu menutupnya, sehingga `plt.savefig` di sel lain menyimpan Figure baru yang kosong, tanpa error. `fig.savefig` menyebut Figure-nya dengan nama dan tidak terkena masalah ini.',
    ),
    q(
      'avd3-q2',
      'Grafik garis omzet mingguan dari `resample("W")` terjun tajam di titik terakhirnya. Langkah pertama yang tepat?',
      [
        'Melaporkan penurunan omzet',
        'Memeriksa apakah minggu terakhir berisi tujuh hari',
        'Mengganti grafik garis dengan grafik batang',
        'Menghapus titik terakhir tanpa memeriksa',
      ],
      1,
      'Minggu terakhir data Kopi Pagi hanya berisi 2 hari, 29 dan 30 Juni. Hitung banyaknya hari dengan `agg(["sum", "size"])`, simpan hanya minggu yang `size`-nya 7, lalu gambar ulang. Kejatuhannya hilang, dan yang terlihat adalah lompatan di akhir Maret.',
    ),
    q(
      'avd3-q3',
      'Supaya menu terlaris tampil paling atas di grafik `barh`, bagaimana Series `gelas` diurutkan sebelum digambar?',
      [
        '`gelas.sort_values(ascending=False)`',
        '`gelas.sort_values()`, dari kecil ke besar',
        '`gelas.sort_index()`',
        'Tidak perlu diurutkan',
      ],
      1,
      '`barh` menggambar nilai pertama di posisi terbawah. Urutan kecil ke besar di data menjadi besar di atas di grafik. Dengan urutan besar ke kecil, menu paling sedikit terjual yang tampil di atas.',
    ),
    q(
      'avd3-q4',
      'Belanja per struk Kopi Pagi punya rata-rata 30,7 ribu dan median 25 ribu. Apa artinya?',
      [
        'Datanya salah',
        'Sebaran miring ke kanan, beberapa struk besar menarik rata-rata ke atas',
        'Sebagian besar struk berbelanja di atas 30 ribu',
        'Rata-rata dan median selalu berbeda lima ribu',
      ],
      1,
      'Separuh struk berbelanja 25 ribu atau kurang, dan ekor panjang struk besar sampai 150 ribu menarik rata-rata ke kanan. Histogram memperlihatkannya. Untuk menggambarkan belanja pelanggan yang khas, median lebih jujur.',
    ),
    q(
      'avd3-q5',
      'Di Bogor, hari hujan lebat lebih sepi, tetapi hujan lebat juga lebih sering di Januari sampai Maret yang memang lebih sepi. Cara apa yang memisahkan kedua pengaruh itu?',
      [
        'Membuang hari hujan',
        'Membandingkan hari hujan lebat dan hari lain di dalam periode yang sama',
        'Memperbesar ukuran titik scatter',
        'Menghitung rata-rata seluruh enam bulan',
      ],
      1,
      'Di April sampai Juni, hari hujan lebat rata-rata 33,2 struk dibanding 38,6, dan di Januari sampai Maret 24,6 dibanding 31,0. Pengaruh hujan tetap ada setelah periodenya disamakan, dan pengaruh bulan juga ada.',
    ),
    q(
      'avd3-q6',
      'Tujuh grafik menu dibuat dengan `sharey=True`, dan `ax.set_ylim(bottom=0)` dipanggil di dalam perulangan. Grafik kopi susu, menu terlaris, hampir kosong. Kenapa?',
      [
        'Data kopi susu hilang',
        'Batas sumbu bersama dikunci dari grafik pertama, sehingga data yang lebih besar terpotong',
        '`sharey` hanya berlaku untuk dua grafik',
        'Warna kopi susu sama dengan latar',
      ],
      1,
      'Menetapkan batas berarti berhenti menyesuaikan diri. Di putaran pertama batasnya dihitung dari americano saja, sekitar 230, dan kopi susu sampai 345 tergambar di luar batas. Panggil `set_ylim` sekali sesudah semua menu tergambar.',
    ),
    q(
      'avd3-q7',
      'Omzet Bandung 1,42 kali Depok. Grafik batang dengan sumbu tegak mulai dari 140 juta membuat batang Bandung tampak berapa kali batang Depok?',
      ['1,42 kali', '2,25 kali', '6,8 kali', 'Sama tinggi'],
      2,
      'Yang tergambar hanya bagian di atas 140, sehingga 74,4 dibanding 10,9, sekitar 6,8 kali. Panjang batang hanya sebanding dengan nilainya bila diukur dari nol, dan karena itu batang selalu dimulai dari nol.',
    ),
  ],
  practice: {
    id: 'analisis-data/visualisasi',
    title: 'Praktik bab ini',
    items: [
      'Gambar omzet per cabang dengan plt.subplots dan ax.bar, lengkapi judul, label, dan satuan juta rupiah, lalu simpan dengan fig.savefig dan buka file-nya',
      'Gambar omzet mingguan sebelum dan sesudah membuang minggu yang tidak penuh, lalu gambar omzet per cabang dengan satu garis berlabel per cabang dan legenda',
      'Gambar gelas per menu sebagai batang mendatar yang terurut, rata-rata omzet per hari dengan penekanan pada akhir pekan, dan omzet kategori per cabang dengan grouped_bar',
      'Gambar histogram belanja per struk dengan tiga lebar wadah, tandai median dan rata-rata, periksa jumlah isinya, lalu bandingkan ketiga cabang dengan boxplot',
      'Gambar hubungan hujan dan struk harian dengan scatter, atasi titik yang bertumpuk, lalu warnai Bogor menurut periode dan bandingkan hari hujan lebat di dalam setiap periode',
      'Buat small multiples tiga cabang dan tujuh menu dengan sumbu bersama, periksa tidak ada petak yang terpotong, dan gambar omzet serta struk mingguan sebagai dua grafik bertumpuk',
      'Ambil satu grafik dari bab ini, buat versi menyesatkannya dengan sumbu terpotong atau warna yang berpindah, lalu periksa keduanya dengan daftar pertanyaan di sub-bab 3.7',
    ],
  },
});

const statistika = defineChapter({
  slug: 'statistika-eda',
  number: 4,
  title: 'Statistika dan EDA',
  summary:
    'Mengukur dan menguji temuan bab sebelumnya, dari pusat dan sebaran, distribusi dan outlier, korelasi, sampel dan ketidakpastian dengan bootstrap, uji hipotesis dengan SciPy, sampai satu analisis eksploratif utuh yang berakhir dengan laporan yang jujur.',
  objectives: [
    'Merangkum data dengan ukuran pusat dan sebaran yang tepat, dan menjelaskan perbedaan standard deviation NumPy dan pandas',
    'Menandai outlier dengan z-score dan aturan IQR, dan memilih antara aturan statistik dan aturan dunia nyata',
    'Mengukur dan membaca korelasi bersama grafiknya tanpa menyimpulkan sebab',
    'Menyatakan ketidakpastian sebuah angka dengan standard error dan confidence interval bootstrap',
    'Menguji apakah sebuah selisih bisa terjadi karena kebetulan, dan membaca p-value dengan benar',
    'Menjalankan analisis eksploratif dari pertanyaan sampai laporan',
  ],
  prerequisites: [{ category: 'analisis-data', chapter: 'visualisasi' }],
  stackVersions: [
    'Python 3.14.10',
    'pandas 3.1.0',
    'NumPy 2.5.4',
    'SciPy 1.18.1',
    'matplotlib 3.11.2',
  ],
  // 2026-11-04: bab baru, enam sub-bab, 5 grafik. Menutup kategori Analisis dan Visualisasi Data.
  //
  // Yang BENAR-BENAR dieksekusi: setiap keluaran dari kernel Jupyter lewat alat/jalankan.py
  // (kasus/a4-*.py, keluaran/a4-*.txt), dan setiap angka di prosa yang tidak tampil sebagai keluaran
  // dihitung di kasus pemeriksa (a4-3-cek, a4-3-cek2, a4-4-cek, a4-5-cek, a4-6-cek, a4-6-jelajah*).
  // SciPy 1.18.1 dipasang di container python:3.14-slim sekali pakai tanpa folder project
  // (keluaran/a4-5-pip-scipy.txt), begitu juga ModuleNotFoundError tanpa SciPy. Dokumentasi
  // docs.scipy.org dibaca untuk rng (pengganti random_state sejak 1.15), penambahan 1 pada p-value
  // permutasi, equal_var, dan nan_policy. Halaman numpy.var dibaca untuk koreksi Bessel.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - korelasi suhu dan struk -0,368 hilang di dalam cabang (0,04 sampai 0,07). Cabang variabel
  //     ketiga, Bandung paling sejuk dan paling ramai
  //   - korelasi hujan menguat di dalam cabang karena Bandung paling banyak hujan sekaligus paling
  //     ramai, -0,233 setelah rata-rata cabang dibuang
  //   - korelasi mingguan dua cabang 0,732 menjadi -0,046 sesudah diff
  //   - sampel bootstrap pertama (seed 1) meleset dari rata-rata sebenarnya, dipakai untuk menjelaskan
  //     arti 95 persen, lalu 191 dari 200 selang memuatnya
  //   - Series.sample tanpa replace=True membuat bootstrap selebar nol tanpa error
  //   - chi-square pada tabel porsi memberi p-value 1.0 tanpa error
  //   - kenaikan hari gajian Bogor 18 persen dan Bandung 8,6 persen, tetapi selang selisihnya memuat nol
  //   - porsi kopi susu tetap tinggi di 1 sampai 5 April, sehingga penjelasan memborong ditolak.
  //     Lonjakan akhir Maret dibiarkan sebagai temuan terbuka (permutasi 0,0105, sekitar 0,07 untuk
  //     tujuh menu), tanpa sebab karangan di studi kasus
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - 4.3 semula menyebut Bogor per periode sebagai contoh korelasi yang menguat, padahal April
  //     sampai Juni melemah. Kalimat dihapus
  //   - 4.3 semula merujuk struk 2 juta di 4.1 yang tidak ada, dan persen hujan lebat 15 sampai 20
  //     yang setelah dihitung 14 dan 21
  //   - 4.4 rujukan axis ke sub-bab 4.5 NumPy, seharusnya 3.5. Escape \u2019 tertulis di string,
  //     diganti teks biasa sebelum test
  //   - 4.5 Bonferroni semula menghitung lima uji, padahal uji kedua untuk dugaan yang sama bukan
  //     dugaan baru. Kini empat dugaan, batas 0,0125, kesimpulannya sama
  //   - 4.6 keterangan grafik semula oranye, kontras teks kecilnya diragukan, diganti warna bawaan
  //   - 4.6 menemukan kesalahan di 3.2, dicatat di komentar Bab 3
  // 2026-11-05: sapuan istilah K27 (plans/jalur-data-science), hanya prosa. Kode dan keluaran kernel
  // tetap, dan dijaga test istilah praktisi data science. simpangan baku, skor z, pencilan, selang
  // kepercayaan dan selang, uji permutasi, variabel ketiga, naik turun biasa, temuan terbuka.
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Diperbaiki: 961 dari 1.000 sampel di 4.4 dihitung dengan simpangan baku rata-rata sampel, padahal
  // kalimatnya memakai standard error rumus, yang memberi 967. 4.5 dan cheatsheet menyebut fungsi
  // statistik permutation_test butuh axis, padahal axis opsional; tanpa axis p-value sama, 0,0027,
  // hanya sekitar tiga kali lebih lambat. Untuk pemula: abs di 4.2 dan += di 4.4 kini dijelaskan.
  reviewedAt: '2026-11-20',
  lessons: lessonsStatistika,
  quiz: [
    q(
      'avd4-q1',
      'Untuk tujuh angka `[35, 31, 44, 36, 47, 61, 55]`, `Series.std()` menghasilkan 11,05 dan `np.std` menghasilkan 10,23. Kenapa?',
      [
        'Salah satunya keliru',
        'Bawaan ddof berbeda, 1 di pandas dan 0 di NumPy, sehingga pembaginya 6 dan 7',
        'pandas membulatkan hasilnya',
        'NumPy mengabaikan nilai terbesar',
      ],
      1,
      'Dokumentasi keduanya menyebut pembaginya N dikurangi ddof. Dengan data sebanyak 18.121, perbedaannya tidak terlihat. Dengan tujuh data, sudah terlihat di desimal pertama. Sebutkan ddof saat melaporkan.',
    ),
    q(
      'avd4-q2',
      'Batas rata-rata ditambah tiga standard deviation untuk kolom `jumlah`, yang hanya bernilai 1, 2, atau 3, adalah 2,71. Apa akibatnya?',
      [
        'Tidak ada outlier',
        'Semua 862 pesanan berjumlah 3 yang sah ikut ditandai outlier',
        'Hanya pesanan berjumlah 1 yang ditandai',
        '`ValueError`',
      ],
      1,
      'Rata-rata dan standard deviation menggambarkan data dengan sangat sedikit nilai berbeda dengan buruk, sehingga batas yang diturunkan darinya tidak bermakna. Untuk jumlah pesanan, batas dunia nyata seperti 1 sampai 5 di sub-bab 1.7 lebih bisa dipercaya.',
    ),
    q(
      'avd4-q3',
      'Korelasi suhu dan struk harian ketiga cabang digabung adalah -0,368. Di dalam setiap cabang, korelasinya 0,072, 0,050, dan 0,042. Apa kesimpulan yang tepat?',
      [
        'Hari yang panas membuat kedai sepi',
        'Korelasi gabungan datang dari perbedaan antar cabang, cabang yang lebih panas kebetulan lebih sepi',
        'Perhitungan di dalam cabang keliru',
        'Hari yang panas membuat kedai ramai',
      ],
      1,
      'Bandung rata-rata 22,8 derajat dan 38,5 struk sehari, Depok 28,5 derajat dan 27,6 struk. Urutan antar cabang itu saja sudah membuat korelasi gabungan negatif. Cabang adalah confounder, dan di dalam setiap cabang suhu hampir tidak berhubungan dengan ramainya kedai.',
    ),
    q(
      'avd4-q4',
      'Dari 50 struk, bootstrap memberi confidence interval 95 persen 23,30 sampai 30,24 ribu, padahal rata-rata seluruh struk 30,67. Apa yang terjadi?',
      [
        'Bootstrap-nya salah hitung',
        'Sampel ini termasuk yang meleset. Cara ini memuat angka sebenarnya kira-kira 95 kali dari 100, bukan setiap kali',
        'Ada peluang 95 persen 30,67 berada di dalam interval',
        'Sampelnya harus diambil tanpa pengembalian',
      ],
      1,
      'Sampel itu kebetulan tidak memuat struk besar, sehingga rata-ratanya rendah dan sebarannya sempit. Dari 200 sampel baru, 191 interval memuat 30,67. Yang 95 persen adalah caranya, dan dari dalam satu sampel tidak ada cara untuk tahu apakah sampel itu termasuk yang meleset.',
    ),
    q(
      'avd4-q5',
      'Permutation test untuk hari gajian memberi p-value 0,0031. Kalimat mana yang benar?',
      [
        'Peluang hari gajian tidak berpengaruh adalah 0,31 persen',
        'Bila hari gajian tidak berpengaruh, selisih sebesar ini atau lebih muncul kira-kira 3 dari 1.000 kali',
        'Omzet hari gajian naik 0,31 persen',
        'Kenaikannya pasti lebih dari 11 persen',
      ],
      1,
      'p-value dihitung dengan menganggap hipotesis nol benar, sehingga ia tidak bisa memberi peluang hipotesis itu sendiri, dan ia juga bukan ukuran besarnya kenaikan. Dari 10.000 pengacakan label, 31 menghasilkan selisih 326.292 rupiah atau lebih. Besarnya kenaikan dibaca dari interval-nya, 3,5 sampai 19 persen.',
    ),
    q(
      'avd4-q6',
      'Dimas menguji 20 dugaan sekaligus, dan satu memberi p-value 0,04. Apa yang sebaiknya ia lakukan?',
      [
        'Melaporkannya sebagai temuan pasti',
        'Menyebut banyaknya uji, lalu memakai batas yang dikoreksi seperti 0,05 dibagi 20',
        'Mengganti ujinya menjadi satu arah supaya p-value-nya separuh',
        'Membuang 19 uji lainnya dari laporan',
      ],
      1,
      'Bila tidak ada apa-apa, satu dari dua puluh uji tetap tampak signifikan. Dari 1.000 pengacakan label tanpa pengaruh apa pun, 47 memberi p-value di bawah 0,05. Koreksi Bonferroni membagi batasnya dengan banyaknya dugaan, dan 0,04 tidak lolos batas 0,0025.',
    ),
    q(
      'avd4-q7',
      'Kenaikan hari gajian Bogor 18 persen dan Bandung 8,6 persen. Interval bootstrap untuk selisih keduanya -4,3 sampai 23,3 poin persen. Kesimpulan yang tepat?',
      [
        'Pelanggan Bogor dua kali lebih peka gajian',
        'Data belum bisa membedakan pengaruh gajian di kedua cabang dari kebetulan',
        'Hari gajian tidak berpengaruh di Bandung',
        'Interval-nya salah karena memuat angka negatif',
      ],
      1,
      'Interval selisihnya memuat nol, sehingga perbedaan 18 dan 8,6 persen bisa muncul dari noise di 49 hari gajian. Pemeriksaan kedua juga menolak cerita itu, karena dua minggu yang seluruhnya hari gajian justru punya selisih Bandung dan Bogor yang besar.',
    ),
  ],
  practice: {
    id: 'analisis-data/statistika-eda',
    title: 'Praktik bab ini',
    items: [
      'Hitung rata-rata, median, modus, standard deviation, dan koefisien variasi omzet harian setiap cabang, lalu tulis satu kalimat anggaran stok untuk setiap cabang',
      'Tandai outlier belanja per struk dengan z-score dan aturan IQR, bandingkan banyaknya, lalu periksa sepuluh struk terbesar beserta baris aslinya',
      'Hitung korelasi struk harian dengan hujan dan suhu, ulangi di dalam setiap cabang, lalu hitung korelasi struk mingguan dua cabang sebelum dan sesudah diff',
      'Ambil seribu sampel 50 struk dengan seed, bandingkan standard deviation rata-ratanya dengan sem dari satu sampel, lalu hitung interval bootstrap kenaikan hari gajian dan tulis kalimat laporannya',
      'Pasang SciPy 1.18.1, uji hari gajian dengan permutasi buatan sendiri, permutation_test, dan ttest_ind, uji hujan lebat Bogor per periode dan porsi kopi susu dengan chi2_contingency, lalu terapkan koreksi Bonferroni',
      'Ulangi EDA sub-bab 4.6 untuk Bogor dan Depok, ukur selisih mingguannya dengan z-score, uji satu penjelasan dengan ramalannya, lalu tulis laporan satu halaman yang memuat temuan negatif dan terbuka',
      'Pilih satu menu selain kopi susu, cari dua minggu berurutan dengan porsi tertinggi, dan uji dengan permutasi yang menghitung pemilihan itu',
    ],
  },
});

export const analisisData = defineCategory({
  slug: 'analisis-data',
  track: 'data-science',
  order: 2,
  title: 'Analisis dan Visualisasi Data',
  tagline: 'Dari data kotor sampai grafik dan temuan',
  description:
    'Kategori kedua jalur Data Science. Membersihkan data yang rusak seperti data sungguhan, mengolah dan menggabungkan tabel, membuat grafik yang jujur dengan matplotlib, lalu menutup dengan statistika dan analisis eksploratif penuh, semuanya pada data Kopi Pagi.',
  chapters: [membersihkan, mengolah, visualisasi, statistika],
});
