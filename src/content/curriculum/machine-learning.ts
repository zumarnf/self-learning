import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsKlasifikasi } from './machine-learning/klasifikasi/lessons';
import { lessons as lessonsKonsep } from './machine-learning/konsep-ml/lessons';
import { lessons as lessonsLanjutan } from './machine-learning/ml-lanjutan/lessons';
import { lessons as lessonsWorkflow } from './machine-learning/workflow-ml/lessons';

/**
 * Machine Learning — the third and last category of the Data Science track.
 *
 * Builds on Analisis dan Visualisasi Data: the reader already cleans, reshapes, charts, and tests
 * the Kopi Pagi data. This category trains models on the same four locked files, measures them on
 * data they never saw, and explains them to the people who use the answers
 * (plans/jalur-data-science/planning.md, Kategori 3, decisions K21 to K25).
 *
 * Every Python output was produced by a real Jupyter kernel in the uji-py:3.14 image (Python
 * 3.14.10, pandas 3.1.0, NumPy 2.5.4, scikit-learn 1.9.1, matplotlib 3.11.2) through
 * plans/jalur-data-science/alat/jalankan.py. The image's scikit-learn, joblib, narwhals,
 * threadpoolctl, and cloudpickle versions were checked equal to what `pip install
 * scikit-learn==1.9.1` installs today, so the reader's kernel matches the recorded one.
 */

const konsep = defineChapter({
  slug: 'konsep-ml',
  number: 1,
  title: 'Konsep dan Model Pertama',
  summary:
    'Dari aturan buatan tangan sampai model regresi pertama dengan scikit-learn, pada pertanyaan berapa struk besok di Kopi Pagi, lengkap dengan cara menyusun fitur, menguji di hari yang belum pernah dilihat, mengukur kesalahan, dan mengenali model yang menghafal.',
  objectives: [
    'Membedakan aturan yang ditulis manusia dari aturan yang ditemukan dari data, dan mengenali regresi, klasifikasi, serta clustering',
    'Menyusun fitur dan target yang diketahui saat menebak, lalu memisahkan training set dan test set menurut waktu',
    'Melatih regresi linear, membaca koefisiennya, dan mengukur kesalahannya terhadap baseline',
    'Mengenali underfitting dari training error yang besar dan overfitting dari test error yang berhenti membaik saat training error terus turun',
  ],
  prerequisites: [{ category: 'analisis-data', chapter: 'statistika-eda' }],
  stackVersions: [
    'Python 3.14.10',
    'pandas 3.1.0',
    'NumPy 2.5.4',
    'scikit-learn 1.9.1',
    'matplotlib 3.11.2',
  ],
  // 2026-11-04: bab baru, bab pertama kategori Machine Learning, enam sub-bab, 4 grafik.
  //
  // DATASET: transaksi.csv dan cuaca.csv yang terkunci, diringkas menjadi 543 baris satu hari satu
  // cabang. Latih 1 Januari sampai 30 April (360 baris), uji Mei dan Juni (183 baris) di seluruh bab,
  // keputusan K22. pelanggan.csv dipakai di 1.5 untuk membuktikan sumber pertumbuhan.
  //
  // Yang BENAR-BENAR dieksekusi: seluruh sel lewat alat/jalankan.py (kasus/m1-*.py,
  // keluaran/m1-*.txt). pip install scikit-learn==1.9.1, ModuleNotFoundError tanpa sklearn, dan
  // pip install sklearn dijalankan di container python:3.14-slim sekali pakai tanpa folder project.
  // Versi scikit-learn, joblib, narwhals, threadpoolctl, dan cloudpickle di image uji dicek sama
  // dengan hasil pip install itu. Setiap blok keluaran dicek utuh dengan alat/cek-keluaran.py.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - aturan rata-rata per hari terlalu rendah di 60 dari 61 hari karena tidak tahu pertumbuhan
  //   - fit menerima kolom tanggal tanpa error, dan check_array tetap menyimpannya sebagai datetime,
  //     sehingga materi tidak mengklaim angka apa yang dipelajari
  //   - omzet hari yang sama sebagai fitur menurunkan MAE dari 5,93 ke 2,57, contoh kebocoran
  //   - kelima pemisahan acak memberi kesalahan uji di bawah pemisahan menurut waktu
  //   - drop_first pada data yang hanya berisi Bogor membuang kolom Bogor sendiri, dan reindex
  //     dengan 0 diam-diam menebak Bandung, 2,7 struk terlalu tinggi
  //   - fungsi metrik scikit-learn 1.9.1 mengembalikan float biasa, .round memunculkan AttributeError
  //   - mean_squared_error(squared=False) dari tutorial lama ditolak dengan TypeError
  //   - pohon penuh 325 daun untuk 360 baris, kesalahan latih 0 dan uji 6,67, dan tidak pernah
  //     menebak di atas 56, nilai tertinggi data latih
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - studi kasus 1.1 semula memperbaiki aturan dengan 21,6 dari data uji. Diganti dengan
  //     penjelasan kenapa itu tidak boleh
  //   - 1.3 semula menulis empat dari lima pemisahan acak lebih kecil, padahal kelimanya
  //   - 1.4 perbaikan reindex semula dipakai sebagai jawaban dan menebak Bandung. Ditemukan dari
  //     keluaran kernel dan dijadikan materi
  //   - 1.5 semula membulatkan dua kali, 5,935 menjadi 5,94, padahal nilainya 5,9346
  //   - 1.5 semula menyebut model terlalu jauh dari data latih sebagai sebab Juni terlalu tinggi.
  //     Dilatih ulang sampai Mei, sisa Juni masih -3,51, jadi dugaan itu salah. Sebab yang
  //     terbukti, pertumbuhan dari member baru berhenti setelah pendaftaran terakhir 30 Mei
  //   - kata variabel lingkungan tertangkap test istilah, diganti environment variable
  //
  // REVIEW 2026-11-04 (agen reviewer terpisah, menjalankan ulang ke-12 kasus dan mendapat keluaran
  // serta PNG yang identik byte demi byte). Tidak ada Critical. Enam Important, semuanya diperbaiki
  // dan setiap klaim barunya direkam di kasus/m1-review.py:
  //   - penjelasan drop_first semula menyebut satu koefisien hari dinaikkan, seharusnya ketujuhnya
  //   - gejala model tanpa drop_first semula disebut koefisien aneh. Kernel memperlihatkan nilai yang
  //     tampak wajar (hari_0 -3,43, hari_5 7,12) tetapi bukan selisih terhadap hari mana pun
  //   - 1.6 semula menyebut jarak kesalahan latih dan uji sebagai tanda kedua masalah. Jarak di
  //     kedalaman 1 (1,68) lebih besar dari kedalaman 3 (1,04), dan jarak melebar dari kedalaman 3
  //     ke 5 saat kesalahan uji masih membaik. Kini underfitting dari kesalahan latih yang besar,
  //     overfitting dari kesalahan uji yang berhenti membaik
  //   - alasan to_numpy() di 1.2 salah, index X dan bocor sama. Kode disederhanakan dan direkam ulang
  //   - saran reshape(-1, 1) di 1.1 gagal pada Index pandas, AttributeError direkam
  //   - perbandingan pemisahan acak dan menurut waktu di 1.3 mencampur skala bulan yang lebih ramai.
  //     Di baris Mei dan Juni saja, dua dari lima pemisahan acak lebih buruk dari 5,93
  // Minor yang diperbaiki: rujukan day_of_week dan apply yang belum pernah diajarkan, Depok lebih
  // dari seperlima rata-rata Mei dan Juni (30,4), tanggal 20 Mei di alt, logika studi kasus 1.4,
  // jebakan random_state pohon penuh (6,31 sampai 7,89 di 30 seed), dan posisi jawaban kuis yang
  // semula selalu indeks 1.
  // 2026-11-05: sapuan istilah K27 (plans/jalur-data-science), hanya prosa. Kode dan keluaran kernel
  // tetap, dan dijaga test istilah praktisi data science. data latih dan uji, kesalahan latih dan uji,
  // pohon keputusan, model pembanding, kolom pembanding, sisa kesalahan, naik turun biasa, kebocoran
  // data. Training set, test set, dan baseline kini dikenalkan di sub-bab 1.1.
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Untuk pemula: equals di 1.3, strategy dan div di 1.5, get_depth, get_n_leaves, dan feature_names
  // di 1.6 kini dijelaskan.
  reviewedAt: '2026-11-20',
  lessons: lessonsKonsep,
  quiz: [
    q(
      'ml1-q1',
      'Aturan rata-rata per hari dari Januari sampai April meleset rata-rata 21,8 struk di Mei dan Juni, dengan rata-rata selisih bertanda 21,6. Apa artinya?',
      [
        'Separuh tebakannya terlalu tinggi dan separuh terlalu rendah, sehingga hampir saling menutup',
        'Aturannya perlu diperbaiki dengan menambahkan 21,6 yang dihitung dari Mei dan Juni',
        'Hampir semua tebakannya terlalu rendah, karena aturan itu tidak tahu Kopi Pagi tumbuh',
        'Kesalahan 21,8 kecil karena rata-rata struk di atas 90',
      ],
      2,
      'Bila besar kesalahan dan selisih bertandanya hampir sama, hampir semua kesalahan searah. Dihitung, tebakan terlalu rendah di 60 dari 61 hari. Memperbaikinya dengan angka dari Mei dan Juni memakai test set untuk membuat aturan, sehingga ujiannya tidak berarti lagi.',
    ),
    q(
      'ml1-q2',
      'Menambah omzet hari yang sama sebagai fitur menurunkan kesalahan di Mei dan Juni dari 5,93 menjadi 2,57 struk. Apakah fitur itu dipakai?',
      [
        'Tidak, omzet hari itu baru diketahui setelah harinya lewat, sehingga model tidak bisa dipakai untuk menyusun jadwal',
        'Ya, kesalahannya turun lebih dari separuh',
        'Ya, asalkan model diuji dengan pemisahan menurut waktu',
        'Tidak, karena omzet dan struk punya satuan yang berbeda',
      ],
      0,
      'Ini data leakage, keterangan yang tidak tersedia saat menebak ikut dipakai untuk melatih. Pemisahan menurut waktu tidak menolong, karena omzet setiap hari di test set tetap ikut menjadi fitur. Jadwal disusun Jumat untuk minggu depan, dan omzet minggu depan belum ada. Kesalahan yang tiba-tiba sangat kecil adalah tanda bahaya, bukan kabar baik.',
    ),
    q(
      'ml1-q3',
      'Lima pemisahan acak memberi test error 4,43 sampai 5,82, sedangkan pemisahan menurut waktu, training set Januari sampai April dan test set Mei dan Juni, memberi 5,93. Angka mana yang dilaporkan untuk jadwal dua bulan ke depan?',
      [
        '4,43, karena paling kecil',
        'Rata-rata kelima pemisahan acak, supaya tidak bergantung pada satu pengacakan',
        '4,9, kesalahan di seluruh data',
        '5,93, karena pemisahan itu meniru keadaan saat model dipakai, menebak masa depan sesudah semua training set',
      ],
      3,
      'Pemisahan acak menyebar test set ke seluruh enam bulan, sehingga model sudah melihat hari-hari dari periode yang ditebaknya. Merata-ratakan pengacakan tidak memperbaiki itu. Memilih 4,43 karena paling kecil adalah memilih hasil sesudah melihatnya, dan 4,9 diukur di training set.',
    ),
    q(
      'ml1-q4',
      'Data untuk menebak Bogor minggu depan hanya berisi cabang Bogor. Setelah `get_dummies(..., drop_first=True)`, model menolak karena kolom `cabang_Bogor` dan `cabang_Depok` hilang. Dimas menambalnya dengan `reindex(columns=X.columns, fill_value=0)`. Apa akibatnya?',
      [
        'Tidak ada, kolomnya kini lengkap dan tebakannya untuk Bogor',
        'Model menebak Bandung, reference category-nya, sehingga setiap tebakan 2,7 struk terlalu tinggi tanpa error',
        'Model menebak rata-rata ketiga cabang',
        'Model menebak Depok, karena kolom Depok ditambahkan terakhir',
      ],
      1,
      'Kedua kolom cabang bernilai 0 berarti Bandung. Perbaikan yang benar memberi `pd.Categorical` daftar kategori lengkap sebelum `get_dummies`, lalu memeriksa bahwa kolomnya sama dengan training set dan `cabang_Bogor` bernilai 1. Bab 3 memakai `OneHotEncoder` di dalam `Pipeline` yang mengingat daftar kategorinya sendiri.',
    ),
    q(
      'ml1-q5',
      'Regresi linear rata-rata tepat di Mei, tetapi terlalu tinggi 3,63 struk per cabang per hari di Juni. Dilatih ulang dengan data sampai Mei, sisa Juni masih -3,51. Apa penjelasan yang didukung data?',
      [
        'Model terlalu jauh dari training set, cukup dilatih ulang setiap bulan',
        'Juni punya lebih banyak hari hujan lebat yang tidak dikenali model',
        'Pertumbuhan hampir seluruhnya datang dari member baru, dan pendaftaran berhenti 30 Mei, sedangkan model melanjutkan pertumbuhan lurus lewat `hari_ke`',
        'Fitur `gajian` salah dihitung untuk bulan Juni',
      ],
      2,
      'Struk member naik dari 4,8 sehari di Januari menjadi 34,7 di Mei lalu berhenti di 34,9, sedangkan struk bukan member hampir datar. Model tidak punya fitur tentang member, sehingga tidak bisa tahu sumber pertumbuhannya berhenti. Melatih ulang dengan data Mei hampir tidak mengubah apa pun, karena garis Januari sampai Mei tetap naik. Hujan lebat dan gajian sudah menjadi fitur model.',
    ),
    q(
      'ml1-q6',
      'Decision tree tanpa batas kedalaman punya training error 0 dan test error 6,67. Decision tree berkedalaman 1 punya training error 6,74 dan test error 8,42. Bagaimana membacanya?',
      [
        'Decision tree tanpa batas paling bagus karena training error-nya nol',
        'Keduanya overfitting, karena test error keduanya lebih besar dari training error',
        'Decision tree berkedalaman 1 lebih jujur karena jarak training error dan test error-nya lebih kecil',
        'Yang pertama overfitting, menghafal training set. Yang kedua underfitting, terlalu sederhana untuk mempelajari pola',
      ],
      3,
      'Decision tree penuh punya 325 daun untuk 360 baris training set, hampir satu daun per hari, sehingga ia mengingat training set dan test error-nya tidak membaik. Decision tree satu pertanyaan sudah besar kesalahannya di training set sendiri, 6,74, tanda underfitting. Jarak kedua kesalahan saja tidak cukup untuk membedakan keduanya.',
    ),
    q(
      'ml1-q7',
      'Tebakan terbesar decision tree di Mei dan Juni adalah 56, sama dengan nilai tertinggi di training set, padahal ada hari dengan 65 struk. Kenapa?',
      [
        'Setiap daun berisi rata-rata training set, sehingga decision tree tidak bisa menebak di luar rentang yang pernah dilihatnya',
        'max_depth terlalu kecil, decision tree yang lebih dalam akan menebak 65',
        'Hari dengan 65 struk adalah outlier yang dibuang decision tree',
        'Decision tree membulatkan tebakannya ke nilai yang pernah muncul',
      ],
      0,
      'Dokumentasi scikit-learn menyebut tebakan decision tree berupa potongan bernilai tetap, sehingga tidak pandai menebak di luar rentang training set. Decision tree penuh pun tetap berhenti di 56. Untuk Kopi Pagi yang sedang tumbuh, ini membuat decision tree terbaik, 6,24, kalah dari regresi linear, 5,93, yang bisa melanjutkan pertumbuhan lewat `hari_ke`.',
    ),
  ],
  practice: {
    id: 'machine-learning/konsep-ml',
    title: 'Praktik bab ini',
    items: [
      'Pasang scikit-learn 1.9.1, buat aturan rata-rata per hari dan garis tren dari Januari sampai April, lalu bandingkan kesalahan dan arah kesalahan keduanya di Mei dan Juni',
      'Susun tabel satu hari satu cabang dengan fitur hari, gajian, hujan, suhu, dan cabang, ubah hari dan cabang dengan get_dummies, lalu tulis untuk setiap kolom apakah ia diketahui saat jadwal disusun',
      'Bandingkan training error dan test error untuk pemisahan acak dengan lima random_state dan pemisahan menurut tanggal, lalu jelaskan angka mana yang menjawab pertanyaan Bu Rina',
      'Latih regresi linear dengan reference category, tulis setiap koefisien sebagai satu kalimat dan cocokkan dengan temuan kategori sebelumnya, lalu tebak Depok untuk tujuh hari pertama Juli dengan kategori lengkap',
      'Hitung MAE, RMSE, dan R kuadrat regresi linear dan DummyRegressor di Mei dan Juni, gambar residual terhadap tanggal, lalu cari penjelasannya dengan memecah struk member dan bukan member per bulan',
      'Latih decision tree dengan max_depth 1 sampai tanpa batas, gambar training error dan test error, tandai bagian underfitting dan overfitting, lalu bandingkan dengan regresi linear',
      'Tulis laporan satu halaman untuk Bu Rina berisi model terpilih, pemisahan data, kesalahan dibanding baseline, koefisien yang terbaca, dan batas model termasuk cuaca sebagai prakiraan sempurna dan member yang berhenti bertambah',
    ],
  },
});

const klasifikasi = defineChapter({
  slug: 'klasifikasi',
  number: 2,
  title: 'Klasifikasi',
  summary:
    'Menebak member Kopi Pagi yang tidak akan datang dalam dua bulan, dari merumuskan label tanpa data leakage, regresi logistik, akurasi yang menipu, precision dan recall untuk memilih penerima voucher, kurva ROC, sampai decision tree yang aturannya bisa dibaca.',
  objectives: [
    'Merumuskan label churn dengan cut-off date dan label window, lalu menyusun fitur yang hanya berasal dari masa sebelum cut-off date',
    'Melatih regresi logistik dan membaca peluangnya',
    'Menilai model klasifikasi dengan baseline, confusion matrix, precision, recall, dan AUC, bukan akurasi saja',
    'Memilih threshold dari keputusan bisnis dan membaca aturan decision tree',
  ],
  prerequisites: [{ category: 'machine-learning', chapter: 'konsep-ml' }],
  stackVersions: [
    'Python 3.14.10',
    'pandas 3.1.0',
    'NumPy 2.5.4',
    'scikit-learn 1.9.1',
    'matplotlib 3.11.2',
  ],
  // 2026-11-04 sampai 05: bab baru, enam sub-bab, 3 grafik.
  //
  // DATASET: transaksi.csv dan pelanggan.csv yang terkunci, diringkas menjadi satu baris per struk
  // member (4.082 struk, 285 member). Label berhenti = tidak datang dalam 61 hari sesudah tanggal
  // potong. Potret latih 31 Maret (147 member, 24 berhenti), potret uji 30 April (215 member, 41
  // berhenti), keputusan K22. Kelas positif berhenti = 1.
  //
  // Yang BENAR-BENAR dieksekusi: seluruh sel lewat alat/jalankan.py (kasus/m2-*.py,
  // keluaran/m2-*.txt), termasuk kasus pemeriksa m2-2-cek (empat cara mengatasi ConvergenceWarning)
  // dan m2-5-cek (sudut kurva ROC pohon). Setiap blok keluaran dicek utuh dengan cek-keluaran.py.
  // URL dicek dengan cek-url.py, dan saat jaringan host mengalami TLS reset (curl exit 35), ke-19
  // URL dibuktikan 200 lewat jaringan container.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - fitur hari sejak kunjungan terakhir yang dihitung sampai 30 Juni menebak 215 member tanpa
  //     satu kesalahan, contoh kebocoran waktu
  //   - 3 dari 24 member berlabel berhenti datang lagi di Juni, label tidak berarti selamanya
  //   - 01-04-2026 terbaca 4 Januari tanpa error
  //   - ConvergenceWarning hilang dengan max_iter 10000 setelah 201 langkah, tetapi cukup 63
  //     langkah dengan belanja dalam ribu. Ketiga cara yang konvergen memberi AUC sekitar 0,869
  //   - model yang selalu menebak kembali mendapat akurasi 0,809 dan balanced accuracy 0,5
  //   - confusion_matrix dengan argumen tertukar tidak memunculkan error
  //   - AUC dari kolom peluang yang salah 0,131, tepat 1 dikurangi 0,869
  //   - di satu sudut kurva ROC, FPR 0,195, pohon kedalaman 2 menangkap lebih banyak dari regresi
  //     logistik walau AUC-nya lebih kecil
  //   - akurasi uji pohon hampir datar di semua kedalaman, AUC jatuh dari 0,830 ke 0,641
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - kasus 2.2 pertama mengubah dua hal sekaligus, membuang belanja dan menaikkan max_iter.
  //     Dipisah di m2-2-cek, ternyata skala belanja penyebabnya
  //   - baris pertama blok kode 2.3 jatuh di kolom 0, tertangkap pemeriksa ast
  //   - 2.5 semula menyebut regresi logistik lebih baik di hampir setiap anggaran. Dihitung di sudut
  //     pohon, salah di satu sudut
  //   - 2.6 semula menyebut koefisien terkuat regresi logistik, padahal 2.2 sendiri menulis
  //     koefisien beda satuan tidak bisa dibandingkan, dan menebak sebab tanpa data. Keduanya diganti
  // 2026-11-05: sapuan istilah K27 (plans/jalur-data-science), hanya prosa. Kode dan keluaran kernel
  // tetap, dan dijaga test istilah praktisi data science. potret, tanggal potong, jendela label, ambang,
  // kelas positif, pohon, kebocoran waktu, dan pembanding untuk baseline.
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Untuk pemula: rownames dan colnames di 2.3, recall_score dan f1_score di 2.4, dan
  // DecisionTreeClassifier di 2.5 kini dijelaskan.
  reviewedAt: '2026-11-20',
  lessons: lessonsKlasifikasi,
  quiz: [
    q(
      'ml2-q1',
      'Fitur hari sejak kunjungan terakhir dihitung sampai 30 Juni, akhir data, lalu dipakai untuk menebak member yang tidak datang di Mei dan Juni. Satu aturan, lebih dari 61 hari, menebak ke-215 member dengan benar. Apa yang terjadi?',
      [
        'Fitur itu sangat kuat dan harus dipakai',
        'Datanya kebetulan mudah',
        'Fitur itu berisi jawabannya. Member yang tidak datang di Mei dan Juni pasti terakhir datang paling lambat 30 April',
        'Label window 61 hari terlalu panjang',
      ],
      2,
      'Ini data leakage. Pada 30 April, saat voucher harus dikirim, angka itu belum ada. Semua fitur harus dihitung dari data sampai cut-off date, dan hanya label yang berasal dari label window sesudahnya.',
    ),
    q(
      'ml2-q2',
      '`LogisticRegression` dengan belanja dalam rupiah memunculkan `ConvergenceWarning` setelah 100 langkah. Belanja terbesar 874.000, fitur lain paling besar 87. Perbaikan mana yang menyelesaikan sebabnya?',
      [
        'Mengubah belanja menjadi ribu rupiah, sehingga skala fitur tidak lagi jauh berbeda',
        'Menaikkan max_iter sampai peringatannya hilang',
        'Mengabaikan peringatannya karena model tetap bisa menebak',
        'Mengganti model dengan regresi linear yang tidak pernah memunculkan peringatan itu',
      ],
      0,
      'Dengan belanja dalam ribu, model konvergen dalam 63 langkah. Menaikkan max_iter juga menghilangkan peringatan, tetapi butuh 201 langkah karena masalah skalanya tetap ada. Regresi linear tidak cocok untuk label 0 dan 1, tebakannya keluar dari rentang 0 sampai 1.',
    ),
    q(
      'ml2-q3',
      'Model yang selalu menebak member tetap datang mendapat akurasi 0,809 di test snapshot, regresi logistik 0,856. Balanced accuracy keduanya 0,5 dan 0,715. Apa yang paling tepat dikatakan?',
      [
        'Kedua model hampir sama baiknya karena akurasinya berdekatan',
        'Baseline cukup dipakai karena akurasinya di atas 80 persen',
        'Akurasi tinggi baseline hanya datang dari kelas yang banyak. Ia tidak menemukan satu pun dari 41 member yang berhenti, dan balanced accuracy memperlihatkan jaraknya',
        'Balanced accuracy selalu lebih kecil dari akurasi, jadi tidak perlu dilaporkan',
      ],
      2,
      'Di data tidak seimbang, menebak kelas terbanyak untuk semua orang sudah memberi akurasi tinggi. Confusion matrix baseline berisi 174 benar dan 41 terlewat, sedangkan regresi logistik menemukan 20 dari 41. Balanced accuracy merata-ratakan bagian yang benar per kelas, sehingga baseline mendapat 0,5.',
    ),
    q(
      'ml2-q4',
      'Bu Rina punya 60 voucher. Dimas mengirimnya ke 60 member dengan peluang berhenti tertinggi di snapshot 30 April, threshold-nya 0,225, dan 30 dari 41 member yang berhenti tertangkap. Apakah memilih threshold dengan cara ini sah?',
      [
        'Tidak, threshold apa pun yang dihitung di test set adalah data leakage',
        'Ya, memilih 60 teratas hanya mengurutkan peluang dan tidak memakai label, seperti yang bisa dilakukan pada cut-off date sungguhan',
        'Ya, asalkan threshold-nya dipilih supaya recall setinggi mungkin',
        'Tidak, threshold harus selalu 0,5',
      ],
      1,
      'Label baru dipakai sesudahnya untuk menghitung berapa yang tertangkap. Yang tidak sah adalah memilih threshold yang membuat recall atau F1 di test set paling bagus, karena pilihan itu memakai jawabannya. Precision cara ini 0,5 dan recall sekitar 0,73.',
    ),
    q(
      'ml2-q5',
      'Regresi logistik mendapat AUC 0,869 di test snapshot. Bila `predict_proba(X)[:, 0]` dikirim ke `roc_auc_score` secara tidak sengaja, hasilnya 0,131. Apa artinya?',
      [
        'Kolom yang dikirim adalah peluang kembali, sehingga urutannya terbalik dan AUC menjadi 1 dikurangi 0,869',
        'Model ini lebih buruk dari menebak acak',
        'Test snapshot-nya rusak',
        'AUC di bawah 0,5 berarti model perlu dilatih ulang dengan max_iter lebih besar',
      ],
      0,
      'Untuk dua kelas, `roc_auc_score` menerima peluang kelas berlabel lebih besar, kolom `[:, 1]`. AUC adalah bagian pasangan berhenti dan kembali yang terurut benar, sehingga membalik urutan memberi 1 dikurangi AUC. AUC jauh di bawah 0,5 hampir selalu berarti kolom yang tertukar.',
    ),
    q(
      'ml2-q6',
      'Decision tree di snapshot churn diberi kedalaman 2, 3, dan 4. Test accuracy ketiganya 0,842, 0,819, dan 0,833, sedangkan AUC di test snapshot 0,830, 0,669, dan 0,641. Apa yang terjadi?',
      [
        'Ketiga decision tree sama baiknya karena akurasinya hampir sama',
        'Decision tree kedalaman 4 paling baik karena training accuracy-nya paling tinggi',
        'AUC salah dihitung karena decision tree hanya punya sedikit peluang',
        'Decision tree yang lebih dalam mengurutkan member makin buruk, dan akurasi di threshold 0,5 tidak melihatnya',
      ],
      3,
      'Daun yang kecil memberi peluang yang ditentukan beberapa member training snapshot saja, dan urutannya buruk di member baru. Akurasi hampir datar karena sebagian besar member tetap ditebak kembali. Angka ini dari test set, sehingga hanya pengamatan, bukan cara memilih kedalaman.',
    ),
    q(
      'ml2-q7',
      'Aturan decision tree kedalaman 2 berbunyi, lebih dari 17,5 hari tidak datang dan belanja paling banyak 125 ribu berarti berisiko berhenti. Di training snapshot 15 dari 22 member seperti itu berhenti. Bagaimana memastikan aturan ini layak dipakai kepala cabang?',
      [
        'Memeriksanya di snapshot lain. Di test snapshot, 17 dari 27 member yang memenuhinya berhenti, jauh di atas 19,1 persen semua member',
        'Cukup, karena aturan berasal dari model',
        'Menambah kedalaman decision tree sampai training accuracy 100 persen',
        'Mengganti batas 17,5 hari menjadi angka bulat yang dipilih dari test set',
      ],
      0,
      'Aturan dari 147 member bisa kebetulan, sehingga ia diperiksa di snapshot yang tidak dipakai melatih. Ia bertahan walau sedikit melemah, 63 persen. Menambah kedalaman membuat aturan menghafal, dan memilih batas dari test set memakai jawabannya.',
    ),
  ],
  practice: {
    id: 'machine-learning/klasifikasi',
    title: 'Praktik bab ini',
    items: [
      'Tulis fungsi snapshot untuk cut-off date 31 Maret dan 30 April dengan label window 61 hari, hitung proporsi berhenti di keduanya, lalu periksa berapa member berlabel berhenti yang datang lagi sesudah label window-nya',
      'Latih LogisticRegression dengan belanja dalam rupiah lalu dalam ribu, bandingkan n_iter_, ambil peluang berhenti dengan predict_proba, dan gambar kurva peluang terhadap hari sejak kunjungan terakhir',
      'Bandingkan DummyClassifier dan regresi logistik dengan akurasi, confusion matrix berlabel, dan balanced accuracy, lalu tulis keempat sel confusion matrix sebagai kalimat untuk Bu Rina',
      'Buat tabel precision dan recall untuk threshold 0,5 sampai 0,1, lalu pilih threshold dari anggaran 40 voucher tanpa melihat label dan hitung berapa member yang berhenti tertangkap',
      'Gambar kurva ROC regresi logistik dan decision tree kedalaman 2 di satu grafik, hitung AUC keduanya, lalu buktikan AUC sebagai bagian pasangan yang terurut benar',
      'Latih decision tree kedalaman 1 sampai tanpa batas, bandingkan akurasi dan AUC di test snapshot, tulis aturan decision tree kedalaman 2 dengan export_text, lalu periksa aturan daun berhenti di test snapshot',
      'Tulis laporan satu halaman untuk Bu Rina berisi arti label, snapshot yang dipakai, confusion matrix berlabel, threshold dari anggaran voucher, AUC dibanding baseline, dan satu aturan untuk pegawai kasir',
    ],
  },
});

const workflow = defineChapter({
  slug: 'workflow-ml',
  number: 3,
  title: 'Workflow yang Jujur',
  summary:
    'Menyusun cara kerja yang membuat angka model bisa dipercaya, dari preprocessing dan Pipeline yang mengingat semua langkahnya, cross-validation yang menghormati urutan waktu, data leakage yang membuat model terlihat lebih baik dari kenyataannya, hyperparameter tuning tanpa menyentuh test set, sampai memilih model dan melaporkannya dengan jujur.',
  objectives: [
    'Menerapkan StandardScaler, OneHotEncoder, dan ColumnTransformer dengan fit hanya di training set',
    'Menyatukan preprocessing dan model dalam satu Pipeline yang dipakai untuk melatih, menguji, dan menebak',
    'Mengukur model dengan cross-validation yang sesuai dengan data, termasuk TimeSeriesSplit untuk data berurutan waktu',
    'Mengenali dan mencegah data leakage, memilih hyperparameter dengan GridSearchCV, lalu memakai test set satu kali di akhir',
  ],
  prerequisites: [{ category: 'machine-learning', chapter: 'klasifikasi' }],
  stackVersions: [
    'Python 3.14.10',
    'pandas 3.1.0',
    'NumPy 2.5.4',
    'scikit-learn 1.9.1',
    'matplotlib 3.11.2',
  ],
  // 2026-11-05: bab baru, enam sub-bab, 2 grafik, ditulis dengan istilah praktisi sejak awal (K27).
  //
  // DATASET: tabel satu hari satu cabang dari Bab 1 (training set Januari sampai April, 360 baris,
  // test set Mei dan Juni) dan fungsi potret dari Bab 2. Semua preprocessing di dalam Pipeline, dan
  // setiap cross-validation untuk data harian memakai TimeSeriesSplit(5), keputusan K26.
  //
  // Yang BENAR-BENAR dieksekusi: seluruh sel lewat alat/jalankan.py (kasus/m3-*.py,
  // keluaran/m3-*.txt), termasuk kasus pemeriksa m3-4-jelajah (snapshot 28 Februari) dan m3-6-cek
  // (isi GridSearchCV di fold yang gagal). Setiap blok keluaran dicek utuh dengan cek-keluaran.py.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - urutan kolom yang diacak dan kolom tambahan, termasuk target, tidak mengubah tebakan
  //     pipeline, karena ColumnTransformer memilih kolom dengan nama
  //   - item terjual memotong MAE cross-validation dari 5,32 ke 2,73, dan test set ikut tertipu, 2,44
  //   - desain Bab 2 menyimpan data leakage di label (snapshot 31 Maret berlabel sampai 31 Mei untuk
  //     keputusan 30 April). Snapshot 28 Februari yang jujur memberi AUC 0,867 dibanding 0,868 dan 31
  //     member tertangkap di keduanya. Catatan ditambahkan di sub-bab 2.1
  //   - cuaca sebenarnya hanya menurunkan MAE dari 5,41 ke 5,32
  //   - test set kembali memilih kedalaman 5 (6,21), peringkat 4 di cross-validation
  //   - GridSearchCV dengan KFold acak memilih kedalaman 4 yang lebih baik di test set, 6,49, tetapi
  //     perkiraannya 5,56. Ditulis apa adanya, yang dibela adalah kejujuran angkanya
  //   - nested cross-validation tanpa daftar kategori memunculkan nan di fold pertama, dan kedalaman 2
  //     terpilih karena urutan daftar. Dengan categories eksplisit, 6,67 dan kedalaman [2, 2, 2, 4, 4]
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - draf 3.1 membandingkan standard deviation hujan dan suhu yang satuannya berbeda
  //   - draf 3.1 memakai handle_unknown="ignore" di ColumnTransformer, bertentangan dengan argumen
  //     materinya sendiri. Diganti ke bawaannya
  //   - draf 3.3 menyebut artikel fiktif. Diganti dengan cv=5 yang terekam, 4,85
  //   - draf 3.4 menyebut item terjual minggu lalu sudah diketahui, padahal untuk Jumat depan nilainya
  //     adalah Jumat hari ini. Diganti dua minggu sebelumnya, dan hari menyusun jadwal disamakan
  //     dengan Bab 1, Jumat
  //   - draf 3.6 menjanjikan pemantauan model di Bab 4, yang tidak ada di rencana. Dihapus
  // 2026-11-05: sapuan istilah K27 (plans/jalur-data-science), hanya prosa. Kode dan keluaran kernel
  // tetap, dan dijaga test istilah praktisi data science. snapshot latih jadi training snapshot, kebocoran
  // jadi data leakage.
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Untuk pemula: np.full dan set_yticks di gambar fold 3.3 kini dijelaskan.
  reviewedAt: '2026-11-20',
  lessons: lessonsWorkflow,
  quiz: [
    q(
      'ml3-q1',
      '`StandardScaler` di-fit di training set Januari sampai April. Setelah `transform`, rata-rata hujan di training set 0, tetapi di test set Mei dan Juni -0,3. Apa yang paling tepat dilakukan?',
      [
        'Fit ulang `StandardScaler` di test set supaya rata-ratanya juga 0',
        'Buang kolom hujan karena skalanya tidak stabil',
        'Fit `StandardScaler` di seluruh data supaya keduanya mendekati 0',
        'Biarkan. Mei dan Juni memang lebih kering, 5,88 mm dibanding 9,25, dan penggaris training set memperlihatkannya',
      ],
      3,
      'Test set harus diukur dengan penggaris yang sama dengan yang dipelajari model. Fit ulang di test set membuat hujan 28 mm mendapat z-score berbeda di Januari dan Mei, dan fit di seluruh data membuat test set ikut menentukan penggaris.',
    ),
    q(
      'ml3-q2',
      "Pipeline dengan `OneHotEncoder` bawaan diminta menebak cabang baru di Cibubur dan berhenti dengan `ValueError: Found unknown categories ['Cibubur']`. Respons mana yang paling jujur?",
      [
        'Ganti ke `handle_unknown="ignore"` supaya tebakannya keluar',
        'Terima error itu sebagai jawaban. Model belum punya dasar untuk Cibubur, jadi kumpulkan dulu datanya lalu latih ulang',
        'Ubah nama Cibubur menjadi Depok di data baru',
        'Tambahkan baris palsu Cibubur ke training set',
      ],
      1,
      'Dengan `"ignore"`, Cibubur menjadi baris dengan 0 di semua kolom cabang dan ditebak tanpa keterangan cabang, diam-diam. Error bawaan memaksa keputusan itu dibuat manusia. Mengganti nama atau menambah data palsu hanya menyembunyikan masalahnya.',
    ),
    q(
      'ml3-q3',
      'Regresi linear dalam pipeline dengan `OneHotEncoder` tanpa kolom dibuang memberi koefisien Bandung 3,49 dan Bogor 0,83. Bagaimana membacanya?',
      [
        'Angka satu kolom tidak berarti sendirian. Selisihnya yang berarti, Bogor 2,66 struk lebih sepi dari Bandung, sama dengan sub-bab 1.4',
        'Bandung 3,49 struk lebih ramai dari Depok',
        'Bogor hanya 0,83 struk lebih ramai dari Depok',
        'Model rusak karena koefisiennya berbeda dari sub-bab 1.4',
      ],
      0,
      'Tanpa reference category, konstanta model bisa menyerap berapa pun angka yang sama dari semua kolom cabang, sehingga hanya selisih antar kolom yang tetap. `drop="first"` mengembalikan cara baca sub-bab 1.4, dengan MAE yang sama, 5,93.',
    ),
    q(
      'ml3-q4',
      'Di training set yang sama, KFold acak memberi MAE 4,75, KFold urut 4,85, dan `TimeSeriesSplit` 5,32. Test set Mei dan Juni 5,93. Cara mana yang dipakai untuk data harian Kopi Pagi?',
      [
        'KFold acak, karena angkanya paling kecil',
        'KFold urut, karena bagian-bagiannya blok tanggal yang utuh',
        '`TimeSeriesSplit`, karena hanya melatih dengan masa lalu, seperti Bu Rina yang menyusun jadwal tanpa tahu bulan depan',
        'Ketiganya sama saja, cukup dirata-ratakan',
      ],
      2,
      'KFold acak dan KFold urut sama-sama membiarkan model belajar dari masa depan validation set-nya. Mengganti random_state tidak menolong, lima pengacakan memberi 4,70 sampai 4,82. TimeSeriesSplit pun masih di bawah 5,93, karena perubahan di Juni belum pernah terjadi di Januari sampai April.',
    ),
    q(
      'ml3-q5',
      'Menambah fitur item terjual hari itu menurunkan MAE `TimeSeriesSplit` dari 5,32 ke 2,73, dan MAE test set menjadi 2,44. Kenapa test set tidak menangkap masalahnya?',
      [
        'Karena test set terlalu kecil',
        'Karena item terjual juga tercatat di test set, sehingga model yang bocor tetap terlihat hebat. Yang menangkapnya hanya pertanyaan kapan nilai itu diketahui',
        'Karena TimeSeriesSplit salah dipakai',
        'Karena tidak ada masalah, fitur itu memang bagus',
      ],
      1,
      'Item terjual untuk sebuah hari baru diketahui malam itu, sedangkan jadwal disusun Jumat sebelumnya. Ini target leakage. Test set bisa menangkap model yang menghafal, tetapi tidak fitur bocor yang ikut tersedia di dalamnya. Versi yang sah memakai nilai yang sudah tercatat, misalnya dua minggu sebelumnya.',
    ),
    q(
      'ml3-q6',
      'Pada data acak murni 147 baris dan 2.000 kolom, `SelectKBest` di-fit dengan semua baris lalu cross-validation memberi AUC 0,835. Di dalam pipeline, AUC 0,59. Apa sebabnya?',
      [
        'Pipeline membuat regresi logistik lebih lemah',
        'Data acak kebetulan punya pola',
        'AUC 0,59 lebih buruk, jadi pemilihan di luar lebih baik',
        'Pemilihan di luar sudah melihat label baris yang nanti menjadi validation set, sehingga kebetulan di baris itu ikut terpilih',
      ],
      3,
      'Feature selection belajar dari label, jadi ia harus diulang di setiap fold. Dengan lima seed lain, pemilihan di luar selalu memberi 0,82 sampai 0,88, sedangkan di dalam pipeline naik turun di sekitar 0,5, dari 0,387 sampai 0,606.',
    ),
    q(
      'ml3-q7',
      'GridSearchCV dengan `TimeSeriesSplit` memilih decision tree kedalaman 3, perkiraan 6,61, dan di test set 6,66. Bila kedalaman dipilih dari test set, kedalaman 5 menang dengan 6,21. Angka mana yang dilaporkan ke Bu Rina?',
      [
        '6,21, karena paling kecil di data yang belum pernah dilihat',
        'Rata-rata 6,21 dan 6,66',
        '6,66 untuk kedalaman 3. Kedalaman 5 dipilih dengan melihat test set, sehingga 6,21 adalah angka yang paling beruntung dari tujuh, bukan perkiraan jujur',
        '6,61, karena berasal dari cross-validation',
      ],
      2,
      'Memilih yang terkecil dari tujuh angka test set sama dengan memilih yang paling beruntung, dan pada akhir April tidak ada yang bisa memilih kedalaman 5. best_score_ 6,61 juga sedikit optimis karena dipakai untuk memilih. Test set yang dibuka sekali untuk model terpilih memberi angka yang jujur.',
    ),
  ],
  practice: {
    id: 'machine-learning/workflow-ml',
    title: 'Praktik bab ini',
    items: [
      'Fit StandardScaler untuk hujan dan suhu di training set, bandingkan rata-ratanya di training set dan test set, lalu jelaskan kenapa test set tidak menjadi 0 dan tidak boleh dipaksa',
      'Buat OneHotEncoder dari training set, ubah data Juli yang hanya berisi Bogor, coba cabang Cibubur dengan handle_unknown bawaan dan "ignore", lalu gabungkan semuanya dalam ColumnTransformer dengan dan tanpa remainder="passthrough"',
      'Satukan preprocessing dan regresi linear dalam Pipeline, hitung MAE test set, tebak Juli untuk Bogor dengan kolom mentah, lalu bandingkan koefisien dengan dan tanpa drop="first"',
      'Ukur pipeline dengan KFold acak, KFold urut, dan TimeSeriesSplit, tampilkan bulan di setiap validation set, gambar pembagiannya, lalu bandingkan ketiganya dengan test set',
      'Tambahkan fitur item terjual hari itu dan ukur dengan TimeSeriesSplit, lalu ganti dengan item terjual pada hari yang sama dua minggu sebelumnya, buang 14 hari pertama yang belum punya nilai, dan bandingkan hasilnya',
      'Jalankan GridSearchCV untuk max_depth dan min_samples_leaf dengan TimeSeriesSplit, baca cv_results_, lalu ukur model terpilih di test set satu kali',
      'Bandingkan baseline, regresi linear, dan decision tree per fold, ukur decision tree dengan nested cross-validation, pecah kesalahan test set per bulan, latih model final dengan clone, lalu tulis laporan satu halaman untuk Bu Rina',
    ],
  },
});

const lanjutan = defineChapter({
  slug: 'ml-lanjutan',
  number: 4,
  title: 'Model Lanjutan dan Proyek Akhir',
  summary:
    'Random forest dan gradient boosting yang diuji dengan jujur, feature importance yang bisa dipercaya, clustering k-means dan PCA untuk data tanpa label, menyimpan model dengan aman, lalu satu proyek utuh dari CSV mentah sampai daftar voucher Juli untuk Bu Rina.',
  objectives: [
    'Melatih dan membandingkan random forest dan gradient boosting dengan model sederhana di fold yang sama, termasuk batas extrapolation-nya',
    'Membaca feature importance dengan permutation importance dan mengenali bias impurity importance',
    'Mengelompokkan member dengan k-means, menilai kelompoknya dengan silhouette, dan meringkas fitur dengan PCA',
    'Menyimpan dan memuat pipeline dengan joblib secara aman, lalu menyelesaikan satu proyek machine learning dari pertanyaan sampai laporan',
  ],
  prerequisites: [{ category: 'machine-learning', chapter: 'workflow-ml' }],
  stackVersions: [
    'Python 3.14.10',
    'pandas 3.1.0',
    'NumPy 2.5.4',
    'scikit-learn 1.9.1',
    'matplotlib 3.11.2',
    'joblib 1.6.0',
  ],
  // 2026-11-05: bab baru dan bab terakhir jalur Data Science, enam sub-bab, 4 grafik, istilah K27.
  //
  // DATASET: data harian Bab 1 dan 3, snapshot churn Bab 2 (31 Maret dan 30 April untuk perbandingan
  // di 4.1 dan 4.2, K30), dan satu baris per member per 30 Juni untuk clustering dan PCA. Proyek akhir
  // memakai desain jujur K28, training snapshot 30 April untuk keputusan 30 Juni.
  //
  // Yang BENAR-BENAR dieksekusi: seluruh sel lewat alat/jalankan.py (kasus/m4-*.py, keluaran/m4-*.txt),
  // termasuk penjajakan m4-jelajah, pemeriksa m4-6-cek (nilai sama di batas anggaran dan irisan dua
  // daftar), dan m4-5-memuat yang memuat model di kernel baru. 44 blok keluaran dicek utuh.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - ensemble kalah di TimeSeriesSplit (sekitar 6,13 lawan 5,32) tetapi HistGradientBoosting menang
  //     di test set (5,71 lawan 5,93), karena decision tree tidak bisa extrapolation dan Juni berhenti
  //     tumbuh. Model tidak diganti (K29)
  //   - kolom acak murni mendapat impurity importance 0,183, urutan ketiga
  //   - pasangan fitur kembar adalah kunjungan dan belanja (0,98), bukan kunjungan dan laju per minggu
  //   - silhouette member hanya sedikit di atas data seragam acak (0,324 lawan 0,26 sampai 0,30), K31
  //   - PC1 member adalah teh lawan kopi, lahir dari porsi menu yang jumlahnya selalu 1
  //   - di proyek akhir, aturan hari sejak kunjungan terakhir sama baiknya dengan regresi logistik
  //     (AUC 0,877 dan 32 tertangkap, lawan 0,867 dan 31). Daftar Juli dibuat dari aturan
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - label sumbu PCA sempat ditulis 26 persen dari penjajakan, padahal 27,2. Kini dihitung dari pca
  //   - 4.4 sempat menyebut kopi membuat belanja lebih tinggi, padahal korelasinya hanya 0,15
  //   - 4.3 sempat menyebut stempel di hari ulang tahun, padahal data tidak punya tanggal lahir
  //   - 4.6 sempat menjelaskan 166 hari dengan pendaftaran yang berhenti, padahal selisihnya tepat 61
  //     hari dari 105, dari tanggal kunjungan terakhir paling awal yang sama, 15 Januari
  //   - 4.5 sempat merujuk sub-bab 1.2 untuk joblib, padahal 1.1
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Diperbaiki: 4.3 menyebut lambda berasal dari kategori Python untuk Data, padahal diajarkan di
  // sub-bab 2.7 kategori Analisis dan Visualisasi Data. Pickle di 4.5 tidak lagi disebut bisa
  // menyimpan objek apa pun. Untuk pemula: n_clusters, join, dan rename_axis di 4.3 serta
  // open(...).read() di 4.5 kini dijelaskan.
  reviewedAt: '2026-11-20',
  lessons: lessonsLanjutan,
  quiz: [
    q(
      'ml4-q1',
      'Di data harian Kopi Pagi, TimeSeriesSplit memberi regresi linear 5,32 dan HistGradientBoosting 6,13. Di test set, HistGradientBoosting 5,71 dan regresi linear 5,93. Apa yang sebaiknya dilakukan?',
      [
        'Mengganti model dengan HistGradientBoosting karena test set adalah ukuran paling jujur',
        'Merata-ratakan kedua angka lalu memilih yang rata-ratanya terkecil',
        'Tetap memakai regresi linear, lalu memperbaiki kelemahan yang terlihat, tren yang diteruskan begitu saja, lewat fitur',
        'Membuang kedua model karena angkanya tidak konsisten',
      ],
      2,
      'HistGradientBoosting menang di test set karena decision tree tidak bisa extrapolation, dan di Juni pertumbuhan kebetulan berhenti. Mengganti model sesudah melihat test set sama dengan memilih dari test set. Yang dipelajari adalah kelemahan regresi linear, dan perbaikannya dicari di fitur, misalnya keterangan apakah pendaftaran member masih dibuka.',
    ),
    q(
      'ml4-q2',
      'Kolom berisi angka acak murni ditambahkan ke data churn. Random forest memberinya `feature_importances_` 0,183, urutan ketiga. Permutation importance di test snapshot memberinya -0,012. Mana yang dipercaya dan kenapa?',
      [
        'Permutation importance, karena diukur di data yang tidak dipakai melatih. Impurity importance dihitung di training set dan condong ke fitur dengan banyak nilai berbeda',
        'Impurity importance, karena dihitung langsung oleh model',
        'Keduanya sama benarnya, hanya skalanya berbeda',
        'Tidak ada, karena kolom acak membuat model rusak',
      ],
      0,
      'Kolom acak pasti tidak berguna, sehingga cara yang memberinya nilai tinggi sedang mengukur hafalan. Di training snapshot, permutation importance pun memberi kolom acak 0,022, alasan yang sama dengan test set di sub-bab 1.3.',
    ),
    q(
      'ml4-q3',
      'Banyaknya kunjungan dan total belanja berkorelasi 0,98. Permutation importance kunjungan 0,022, dan naik menjadi 0,037 setelah belanja dibuang dari model. Apa artinya?',
      [
        'Model tanpa belanja lebih baik',
        'Kunjungan baru menjadi penting setelah belanja dibuang',
        'Permutation importance salah dihitung',
        'Keterangan yang sama dibawa dua kolom. Saat satu diacak, kolom kembarannya menggantikan, sehingga keduanya terlihat kurang penting dari keterangan yang mereka bawa bersama',
      ],
      3,
      'Fitur yang berkorelasi tinggi dibaca sebagai satu kelompok, misalnya seberapa sering dan seberapa banyak member berbelanja. Keterangan kunjungan tidak berubah, yang berubah hanya ada atau tidak ada kolom lain yang bisa menggantikannya.',
    ),
    q(
      'ml4-q4',
      'K-means pada fitur RFM member tanpa standardization membagi member hanya menurut belanja, 42 ribu, 30 ribu, dan 19 ribu per struk. Apa penyebabnya?',
      [
        'Belanja adalah fitur terpenting bagi member',
        'K-means bekerja dengan jarak, dan selisih seribu rupiah dihitung seribu kali lebih jauh dari selisih satu hari',
        'Banyaknya kelompok terlalu sedikit',
        'n_init terlalu kecil',
      ],
      1,
      'Setelah `StandardScaler`, kelompoknya berbeda dalam recency dan frequency, sedangkan belanja per struk hampir sama di ketiganya, sekitar 30 ribu. Masalah skala yang sama dengan regresi logistik di sub-bab 2.2.',
    ),
    q(
      'ml4-q5',
      'Silhouette tiga kelompok member 0,324. Data acak seragam tanpa kelompok apa pun mendapat 0,26 sampai 0,30. Bagaimana melaporkan ketiga kelompok itu?',
      [
        'Sebagai tiga tipe pelanggan yang ditemukan model',
        'Tidak dilaporkan, karena clustering gagal',
        'Sebagai segmen untuk tindakan yang memotong sebaran bersambung, bukan tipe yang terpisah jelas, dengan catatan member di perbatasan bisa berpindah',
        'Sebagai bukti bahwa k 3 adalah jawaban yang benar',
      ],
      2,
      'K-means selalu membagi data menjadi k bagian, ada atau tidak kelompok aslinya. Tiga dipilih karena Bu Rina punya tiga tindakan. Segmennya sah dipakai, asal tidak diklaim lebih dari yang didukung data.',
    ),
    q(
      'ml4-q6',
      'PCA pada tujuh fitur member memberi PC1 27 persen variance, dengan bobot terbesar porsi teh 0,60 dan porsi kopi -0,55. Segmen aktif, sedang, dan menghilang jauh lebih sedikit terpisah di PC1 daripada di PC2. Apa pelajarannya?',
      [
        'Arah sebaran terbesar belum tentu yang paling berguna untuk pertanyaannya. PC1 lahir dari porsi menu yang jumlahnya selalu 1',
        'PC1 selalu yang terpenting, sehingga segmen harus dibuat ulang dari PC1',
        'PCA salah karena fiturnya distandardisasi',
        'Porsi teh adalah penyebab member berhenti',
      ],
      0,
      'Porsi kopi, teh, dan makanan saling mengunci, sehingga berkorelasi -0,58 dan menjadi arah sebaran terbesar. Segmen member berbeda di PC2, poros menghilang lawan aktif.',
    ),
    q(
      'ml4-q7',
      'Pada 30 Juni, Dimas membuat model churn dengan label dari snapshot 30 Juni, dan `LogisticRegression` berhenti dengan ValueError karena hanya ada satu kelas. Kenapa, dan snapshot mana yang sah?',
      [
        'Datanya terlalu sedikit. Gabungkan semua snapshot',
        'Regresi logistik tidak cocok untuk churn. Ganti random forest',
        'Fitur perlu distandardisasi lebih dulu',
        'Belum ada data sesudah 30 Juni, sehingga semua member berlabel berhenti. Yang sah adalah snapshot 30 April, yang label window-nya selesai tepat 30 Juni',
      ],
      3,
      'Label window harus selesai paling lambat pada tanggal keputusan. Snapshot yang label window-nya baru terisi sebagian lebih berbahaya, karena salah tanpa error, seperti snapshot 31 Mei yang memberi 75 member berhenti.',
    ),
  ],
  practice: {
    id: 'machine-learning/ml-lanjutan',
    title: 'Praktik bab ini',
    items: [
      'Bandingkan regresi linear, decision tree kedalaman 3, random forest, gradient boosting, dan HistGradientBoosting dengan TimeSeriesSplit, lalu periksa tebakan tertinggi setiap model dibanding nilai terbesar training set',
      'Buka random forest dan tampilkan tebakan beberapa pohon untuk satu hari, lalu ikuti training error gradient boosting dengan staged_predict',
      'Tambahkan kolom acak ke data churn, bandingkan impurity importance dan permutation importance di test snapshot dan di training snapshot, lalu gambar keduanya berdampingan',
      'Susun fitur RFM member per 30 Juni, jalankan k-means dengan dan tanpa StandardScaler, bandingkan silhouette dengan data acak seragam, lalu namai setiap segmen dari centroid-nya',
      'Jalankan PCA pada tujuh fitur member, baca explained variance dan loading dua komponen pertama, lalu gambar segmen k-means di dua komponen itu',
      'Simpan pipeline model final dengan joblib bersama metadata JSON, lalu muat di notebook baru, periksa versinya, dan pastikan tebakannya sama',
      'Kerjakan proyek voucher untuk tanggal keputusan 31 Mei, pilih training snapshot yang sah, backtest model dan baseline aturan, lalu tulis laporan beserta batasnya',
    ],
  },
});

export const machineLearning = defineCategory({
  slug: 'machine-learning',
  track: 'data-science',
  order: 3,
  title: 'Machine Learning',
  tagline: 'Dari model pertama sampai model yang bisa dipercaya',
  description:
    'Kategori ketiga dan terakhir jalur Data Science. Membuat model yang menebak banyaknya struk, member yang akan kembali, dan kelompok pelanggan dengan scikit-learn, mengujinya dengan jujur di data yang belum pernah dilihat, menghindari data leakage, sampai menyimpan model dan menyelesaikan satu proyek utuh, semuanya pada data Kopi Pagi.',
  chapters: [konsep, klasifikasi, workflow, lanjutan],
});
