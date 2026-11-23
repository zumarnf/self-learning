import {
  callout,
  code,
  h2,
  image,
  p,
  references,
  steps,
  table,
  terms,
  ul,
} from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Machine Learning — Chapter 3, an honest workflow.
 *
 * Chapters 1 and 2 left three promises open: categories that silently change between training and
 * prediction (1.4), features on wildly different scales (2.2), and hyperparameters picked by
 * looking at the test set (1.6). This chapter keeps them with preprocessing, Pipeline,
 * cross-validation, and GridSearchCV, all on the training set, so the test set stays untouched
 * until one final measurement (plans/jalur-data-science/planning.md, Bab 3 and K26).
 *
 * Terminology follows decision K27: the words data science practitioners and the scikit-learn
 * documentation use (training set, test set, data leakage, baseline). Variable names in the code
 * stay Indonesian (`latih`, `uji`, `potret`) because the code and its output are recorded.
 *
 * Every output was produced by a real Jupyter kernel (Python 3.14.10, pandas 3.1.0, NumPy 2.5.4,
 * scikit-learn 1.9.1, matplotlib 3.11.2) reading the locked files under public/data/kopi-pagi/.
 * Cases kasus/m3-*.py, outputs keluaran/m3-*.txt and keluaran/m3-*.png.
 */

export const lessons: LessonDraft[] = [
  written(
    'preprocessing',
    'Preprocessing',
    18,
    'Mengubah data mentah menjadi angka yang siap dipakai model dengan transformer scikit-learn, StandardScaler untuk menyamakan skala, OneHotEncoder yang mengingat daftar kategori sejak fit, ColumnTransformer untuk menggabungkan keduanya, dan satu aturan yang tidak boleh dilanggar, fit hanya di training set.',
    [
      p(
        'Dimas menyimpan dua catatan dari bab sebelumnya. Catatan pertama dari sub-bab 1.4. Saat menebak Bogor untuk bulan Juli, `get_dummies` membuat kolom yang berbeda dari data yang dipakai melatih model, dan perbaikan populer dengan `reindex` diam-diam membuat model menebak Bandung. Catatan kedua dari sub-bab 2.2. Belanja dalam rupiah membuat regresi logistik tidak selesai belajar dalam 100 langkah, dan masalahnya waktu itu diakali dengan mengubah satuannya menjadi ribu rupiah.',
      ),
      p(
        'Kedua catatan itu sebenarnya masalah yang sama. Data mentah harus diubah dulu sebelum masuk ke model, dan perubahan itu harus dilakukan dengan cara yang persis sama di data untuk melatih, di data untuk menguji, dan di data bulan Juli yang belum ada saat model dibuat. Pekerjaan mengubah data ini disebut preprocessing. scikit-learn punya alat khusus untuknya, dan sub-bab ini mengenalkan tiga yang paling sering dipakai.',
      ),
      callout(
        'info',
        'Istilah di bab ini',
        'Data untuk melatih model disebut training set, dan data untuk mengujinya disebut test set, istilah yang dipakai dokumentasi scikit-learn dan para praktisi data science. Di kode, nama variabelnya tetap `latih` dan `uji`, sehingga `X_latih` adalah fitur training set dan `X_uji` fitur test set.',
      ),

      terms(
        {
          term: 'preprocessing',
          meaning:
            'Semua langkah yang mengubah data mentah menjadi angka yang siap dipakai model, misalnya menyamakan skala kolom atau mengubah nama cabang menjadi kolom 0 dan 1. Dibaca pri-prosesing. Istilah Inggrisnya dipakai apa adanya oleh praktisi dan dokumentasi scikit-learn.',
        },
        {
          term: 'transformer',
          meaning:
            'Objek scikit-learn yang mengubah data. Ia bekerja dalam dua langkah. `fit` mempelajari sesuatu dari data, misalnya rata-rata atau daftar kategori, lalu `transform` menerapkan apa yang sudah dipelajari ke data mana pun. `fit_transform` menjalankan keduanya sekaligus pada data yang sama. Tidak ada hubungannya dengan arsitektur transformer di model bahasa.',
        },
        {
          term: 'StandardScaler',
          meaning:
            'Transformer yang mengurangi setiap nilai dengan rata-rata kolomnya, lalu membaginya dengan standard deviation kolom itu. Rata-rata disimpan di `mean_` dan standard deviation di `scale_` saat `fit`. Standard deviation yang dipakai versi `ddof=0`, sama dengan NumPy di sub-bab 4.1 kategori Analisis dan Visualisasi Data.',
        },
        {
          term: 'standardization',
          meaning:
            'Hasil kerja `StandardScaler`, mengubah sebuah kolom sehingga rata-ratanya 0 dan standard deviation-nya 1 di data tempat ia di-fit. Setelah itu semua kolom memakai satuan yang sama, banyaknya standard deviation.',
        },
        {
          term: 'z-score',
          meaning:
            'Hasil standardization untuk satu nilai, yaitu berapa standard deviation nilai itu berada di atas atau di bawah rata-rata. 0 berarti tepat di rata-rata, 2 berarti dua standard deviation di atasnya, dan -1 berarti satu standard deviation di bawahnya.',
        },
        {
          term: 'OneHotEncoder',
          meaning:
            'Transformer yang mengubah satu kolom kategori menjadi beberapa kolom 0 dan 1, satu kolom untuk setiap kategori. Cara ini disebut one-hot encoding, sama dengan `get_dummies` di sub-bab 1.4, tetapi daftar kategorinya diingat sejak `fit`.',
        },
        {
          term: 'ColumnTransformer',
          meaning:
            'Wadah yang menjalankan transformer yang berbeda untuk kelompok kolom yang berbeda, lalu menyatukan hasilnya menjadi satu tabel.',
        },
        {
          term: 'handle_unknown',
          meaning:
            'Argumen `OneHotEncoder` yang menentukan apa yang terjadi bila muncul kategori yang tidak pernah dilihat saat `fit`. Bawaannya `"error"`, berhenti dengan pesan. Pilihan `"ignore"` mengisi semua kolom kategori itu dengan 0 tanpa pesan apa pun.',
        },
      ),

      h2('1. Skala yang jauh berbeda'),
      p(
        'Fitur hujan dan suhu sama-sama angka, tetapi satuannya berbeda, milimeter dan derajat. Pertanyaan apakah hujan 28 mm lebih luar biasa daripada suhu 21 derajat tidak bisa dijawab dari angka mentahnya. `StandardScaler` mengubah keduanya ke satuan yang sama.',
      ),
      code(
        'python',
        `
        import pandas as pd
        from sklearn.preprocessing import StandardScaler, OneHotEncoder
        from sklearn.compose import ColumnTransformer
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        data = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        data = data.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one").drop(columns="kota")
        data["hari_ke"] = (data["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        data["hari"] = data["tanggal"].dt.day_of_week
        data["gajian"] = ((data["tanggal"].dt.day >= 25) | (data["tanggal"].dt.day <= 2)).astype(int)
        data["hujan_lebat"] = (data["hujan_mm"] > 20).astype(int)
        fitur = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c", "cabang"]
        latih = data["tanggal"] < "2026-05-01"
        X_latih, X_uji = data.loc[latih, fitur], data.loc[~latih, fitur]
        scaler = StandardScaler().fit(X_latih[["hujan_mm", "suhu_c"]])
        scaler.mean_.round(2), scaler.scale_.round(2)
        `,
      ),
      code('text', `(array([ 9.25, 25.67]), array([11.14,  2.69]))`, {
        caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Persiapan datanya sama persis dengan Bab 1, satu baris per hari per cabang, dan `latih` memilih Januari sampai April sebagai training set. `X_latih` dan `X_uji` adalah fitur training set dan test set. `StandardScaler().fit` hanya melihat training set dan menyimpan dua angka untuk setiap kolom. `mean_` berisi rata-ratanya, 9,25 mm hujan dan 25,67 derajat. `scale_` berisi standard deviation-nya, 11,14 mm dan 2,69 derajat. Kedua standard deviation itu tidak bisa dibandingkan langsung, karena satuannya masih berbeda.',
      ),
      code(
        'python',
        `
        z_latih = scaler.transform(X_latih[["hujan_mm", "suhu_c"]])
        X_latih[["hujan_mm", "suhu_c"]].head(2), z_latih[:2].round(3)
        `,
      ),
      code(
        'text',
        `
        (   hujan_mm  suhu_c
         0      28.0    21.0
         1       6.6    26.5,
         array([[ 1.683, -1.737],
                [-0.237,  0.309]]))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Baris pertama adalah Bandung pada 1 Januari, dengan hujan 28 mm. 28 dikurangi rata-rata 9,25, lalu dibagi standard deviation 11,14, hasilnya 1,683. Artinya hujan hari itu 1,7 standard deviation di atas rata-rata, hari yang sangat basah. Suhunya 21 derajat menjadi -1,737, hampir dua standard deviation di bawah rata-rata ketiga cabang. Angka seperti ini disebut z-score. Sekarang kedua kolom memakai satuan yang sama, banyaknya standard deviation, dan pertanyaan tadi terjawab. Hari itu sama luar biasanya dari sisi hujan dan dari sisi suhu, hanya arahnya berlawanan.',
      ),
      p(
        '`transform` mengembalikan array NumPy tanpa nama kolom, sehingga `[:2]` mengambil dua baris pertama seperti di kategori Python untuk Data. Bagian 5 memperlihatkan cara mendapatkan DataFrame dengan nama kolom.',
      ),

      h2('2. Fit di training set, transform di mana saja'),
      code(
        'python',
        `
        z_uji = scaler.transform(X_uji[["hujan_mm", "suhu_c"]])
        z_latih.mean(axis=0).round(2), z_latih.std(axis=0).round(2), z_uji.mean(axis=0).round(2), z_uji.std(axis=0).round(2)
        `,
      ),
      code(
        'text',
        `
        (array([-0.,  0.]),
         array([1., 1.]),
         array([-0.3 , -0.01]),
         array([0.88, 0.95]))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`mean(axis=0)` menghitung rata-rata setiap kolom array, dan `std(axis=0)` standard deviation-nya. Di training set hasilnya tepat 0 dan 1, karena dari data itulah `mean_` dan `scale_` dihitung. Tanda minus di `-0.` hanya sisa pembulatan dari angka yang sangat kecil di bawah nol.',
      ),
      p(
        'Di test set, rata-rata hujan menjadi -0,3, bukan 0. Ini bukan kesalahan. Dimas memeriksa angka mentahnya.',
      ),
      code(
        'python',
        `
        X_latih["hujan_mm"].mean().round(2), X_uji["hujan_mm"].mean().round(2)
        `,
      ),
      code('text', `(np.float64(9.25), np.float64(5.88))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Rata-rata hujan Mei dan Juni 5,88 mm, lebih kering dari Januari sampai April. Karena test set diukur dengan penggaris training set, perbedaan itu tetap terlihat sebagai -0,3 standard deviation. Bila `StandardScaler` di-fit ulang di test set, rata-ratanya dipaksa kembali ke 0, dan hujan 28 mm di bulan Mei akan mendapat z-score yang berbeda dari hujan 28 mm di bulan Januari. Model mempelajari arti angka 1,683 dari training set, sehingga angka yang sama harus berarti hujan yang sama di mana pun.',
      ),
      p(
        'Ada alasan kedua yang lebih sederhana. Saat model dipakai, data yang datang hanya satu hari, yaitu besok. Dari satu hari saja, rata-ratanya adalah hari itu sendiri dan sebarannya nol, sehingga tidak ada penggaris yang bisa dibuat. Satu-satunya penggaris yang tersedia adalah penggaris dari training set.',
      ),
      callout(
        'warning',
        'Aturan yang dipakai sepanjang bab ini',
        '`fit` hanya di training set. `transform` boleh di mana saja, dengan objek yang sama. Melanggarnya membuat test set ikut menentukan penggaris, salah satu bentuk data leakage yang diukur di sub-bab 3.4.',
      ),

      h2('3. Kategori menjadi kolom 0 dan 1'),
      code(
        'python',
        `
        encoder = OneHotEncoder(sparse_output=False).fit(X_latih[["hari", "cabang"]])
        encoder.categories_, encoder.get_feature_names_out().tolist()
        `,
      ),
      code(
        'text',
        `
        ([array([0, 1, 2, 3, 4, 5, 6], dtype=int32),
          array(['Bandung', 'Bogor', 'Depok'], dtype=object)],
         ['hari_0',
          'hari_1',
          'hari_2',
          'hari_3',
          'hari_4',
          'hari_5',
          'hari_6',
          'cabang_Bandung',
          'cabang_Bogor',
          'cabang_Depok'])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Saat `fit`, `OneHotEncoder` mencatat daftar kategori setiap kolom di `categories_`, tujuh hari dari 0 untuk Senin sampai 6 untuk Minggu, dan tiga cabang. `get_feature_names_out` menuliskan nama sepuluh kolom yang akan dibuatnya, nama kolom asli, garis bawah, lalu kategorinya. `sparse_output=False` meminta hasil berupa array biasa. Bawaannya sparse matrix, format yang hanya menyimpan angka yang bukan 0 supaya hemat memori, dan isinya tidak langsung terlihat saat dicetak.',
      ),
      p(
        'Tidak ada kolom yang dibuang, berbeda dari `drop_first=True` di sub-bab 1.4. Ada kolom untuk Bandung dan untuk Senin. Sub-bab 3.2 memperlihatkan bahwa tebakan regresi linear tetap sama, dan apa akibatnya bagi pembacaan koefisien.',
      ),
      code(
        'python',
        `
        baru = pd.DataFrame({"hari": [2, 5], "cabang": ["Bogor", "Bogor"]})
        encoder.transform(baru)
        `,
      ),
      code(
        'text',
        `
        array([[0., 0., 1., 0., 0., 0., 0., 0., 1., 0.],
               [0., 0., 0., 0., 0., 1., 0., 0., 1., 0.]])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Inilah perbaikan untuk masalah sub-bab 1.4. Data baru hanya berisi Bogor, tetapi hasilnya tetap sepuluh kolom, karena daftar kategorinya berasal dari `fit`, bukan dari data yang sedang diubah. Baris pertama, Rabu di Bogor, bernilai 1 di kolom ketiga, `hari_2`, dan di kolom kesembilan, `cabang_Bogor`. Baris kedua, Sabtu, bernilai 1 di `hari_5`. Tidak perlu `pd.Categorical`, tidak perlu `reindex`, dan tidak ada kesempatan untuk diam-diam menebak Bandung.',
      ),

      h2('4. Cabang yang belum pernah dilihat'),
      p(
        'Bu Rina sedang mempertimbangkan cabang keempat di Cibubur. Rafi bertanya, bisakah model yang sama menebak struk Cibubur?',
      ),
      code(
        'python',
        `
        cibubur = pd.DataFrame({"hari": [2], "cabang": ["Cibubur"]})
        encoder.transform(cibubur)
        `,
      ),
      code(
        'text',
        `ValueError: Found unknown categories ['Cibubur'] in column 1 during transform`,
        {
          caption: 'Akhir traceback asli dari kernel Jupyter, scikit-learn 1.9.1',
        },
      ),
      p(
        '`column 1` adalah kolom kedua yang diberikan ke `OneHotEncoder`, yaitu `cabang`, karena penghitungan dimulai dari 0. Error ini jujur. Model belum pernah melihat satu hari pun dari Cibubur, sehingga ia memang tidak punya dasar untuk menebaknya. Nilai bawaan `handle_unknown="error"` memaksa pertanyaan itu dijawab manusia, bukan disembunyikan.',
      ),
      code(
        'python',
        `
        encoder_ignore = OneHotEncoder(sparse_output=False, handle_unknown="ignore").fit(X_latih[["hari", "cabang"]])
        encoder_ignore.transform(cibubur)
        `,
      ),
      code('text', `array([[0., 0., 1., 0., 0., 0., 0., 0., 0., 0.]])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Dengan `handle_unknown="ignore"`, Cibubur menjadi baris dengan 0 di ketiga kolom cabang. Tidak ada error, tetapi model kini menebak sebuah cabang tanpa keterangan cabang sama sekali, hanya dari hari, cuaca, dan tren. Tebakan itu bukan tebakan untuk Cibubur, dan tidak ada yang memberi tahu pemakainya.',
      ),
      table(
        ['Pilihan', 'Cocok bila', 'Contoh'],
        [
          [
            '`"error"`, bawaannya',
            'Kategori baru berarti model tidak bisa menjawab, dan manusia harus memutuskan',
            'Cabang baru. Kumpulkan dulu data Cibubur, lalu latih ulang modelnya',
          ],
          [
            '`"ignore"`',
            'Kategori baru memang akan sering muncul, dan tebakan tanpa keterangan kategori itu masih berguna',
            'Kolom kode promo yang berganti setiap bulan, bila yang ditebak adalah ramainya hari, bukan promonya',
          ],
        ],
      ),
      p(
        'Untuk kolom cabang di Kopi Pagi, Dimas memakai bawaannya. Kolom hari tidak pernah punya kategori baru, karena selalu 0 sampai 6.',
      ),

      h2('5. Satu langkah untuk semua kolom'),
      p(
        'Fitur Kopi Pagi terdiri dari tiga jenis kolom. Angka dengan skalanya sendiri, `hari_ke`, `hujan_mm`, dan `suhu_c`. Kategori, `hari` dan `cabang`. Lalu kolom yang sudah berisi 0 dan 1, `gajian` dan `hujan_lebat`. `ColumnTransformer` menjalankan transformer yang tepat untuk setiap kelompok dalam satu langkah.',
      ),
      code(
        'python',
        `
        preprocessor = ColumnTransformer([
            ("angka", StandardScaler(), ["hari_ke", "hujan_mm", "suhu_c"]),
            ("kategori", OneHotEncoder(sparse_output=False), ["hari", "cabang"]),
        ], remainder="passthrough")
        preprocessor.set_output(transform="pandas")
        hasil = preprocessor.fit_transform(X_latih)
        hasil.shape, hasil.columns.tolist()
        `,
      ),
      code(
        'text',
        `
        ((360, 15),
         ['angka__hari_ke',
          'angka__hujan_mm',
          'angka__suhu_c',
          'kategori__hari_0',
          'kategori__hari_1',
          'kategori__hari_2',
          'kategori__hari_3',
          'kategori__hari_4',
          'kategori__hari_5',
          'kategori__hari_6',
          'kategori__cabang_Bandung',
          'kategori__cabang_Bogor',
          'kategori__cabang_Depok',
          'remainder__gajian',
          'remainder__hujan_lebat'])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Setiap baris di dalam daftar berisi tiga hal, nama langkah, transformer-nya, dan kolom yang diubahnya. Nama `angka` dan `kategori` bebas dipilih, dan menjadi awalan nama kolom hasil, dipisah dua garis bawah. `remainder="passthrough"` meneruskan kolom yang tidak disebut, `gajian` dan `hujan_lebat`, tanpa diubah, dengan awalan `remainder`. `set_output(transform="pandas")` meminta hasil berupa DataFrame dengan nama kolom.',
      ),
      p(
        'Hasilnya 360 baris, yaitu 120 hari dari Januari sampai April untuk tiga cabang. Kolomnya 15, dari 3 kolom angka, 10 kolom kategori, dan 2 kolom yang diteruskan. Dua baris pertama lebih mudah dibaca bila dibalik, kolom menjadi baris.',
      ),
      code('python', `hasil.head(2).round(2).T`),
      code(
        'text',
        `
                                     0     1
        angka__hari_ke           -1.72 -1.72
        angka__hujan_mm           1.68 -0.24
        angka__suhu_c            -1.74  0.31
        kategori__hari_0          0.00  0.00
        kategori__hari_1          0.00  0.00
        kategori__hari_2          0.00  0.00
        kategori__hari_3          1.00  1.00
        kategori__hari_4          0.00  0.00
        kategori__hari_5          0.00  0.00
        kategori__hari_6          0.00  0.00
        kategori__cabang_Bandung  1.00  0.00
        kategori__cabang_Bogor    0.00  1.00
        kategori__cabang_Depok    0.00  0.00
        remainder__gajian         1.00  1.00
        remainder__hujan_lebat    1.00  0.00
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`T` adalah transpose dari sub-bab 4.1 kategori Analisis dan Visualisasi Data, menukar baris dan kolom. Kedua baris adalah 1 Januari, hari Kamis, sehingga `hari_3` bernilai 1, di Bandung dan Bogor. `hari_ke` keduanya -1,72, karena hari pertama jauh di bawah rata-rata nomor hari Januari sampai April. Tanggal 1 termasuk hari gajian, dan hujan 28 mm di Bandung melewati batas hujan lebat 20 mm. Tabel ini siap dipakai model scikit-learn.',
      ),

      h2('6. Janji dari sub-bab 2.2'),
      p(
        'Sub-bab 2.2 menunda satu pertanyaan. Belanja dalam rupiah membuat regresi logistik berhenti di batas 100 langkah dengan `ConvergenceWarning`, dan solusinya waktu itu mengubah belanja menjadi ribu rupiah. Cara itu bekerja karena hanya satu fitur yang skalanya jauh berbeda. `StandardScaler` menyelesaikannya untuk semua fitur sekaligus, tanpa perlu memilih satuan satu per satu.',
      ),
      code(
        'python',
        `
        from sklearn.linear_model import LogisticRegression
        from sklearn.metrics import roc_auc_score
        df["total"] = df["jumlah"] * df["harga"]
        struk = df[df["id_member"].notna()].groupby("no_struk").agg(tanggal=("tanggal", "first"), id_member=("id_member", "first"), total=("total", "sum"))
        def potret(batas, panjang=61):
            batas = pd.Timestamp(batas)
            lalu = struk[struk["tanggal"] <= batas]
            nanti = struk[(struk["tanggal"] > batas) & (struk["tanggal"] <= batas + pd.Timedelta(days=panjang))]
            f = lalu.groupby("id_member").agg(kunjungan=("tanggal", "count"), belanja=("total", "sum"), terakhir=("tanggal", "max"), pertama=("tanggal", "min"))
            f["hari_sejak_terakhir"] = (batas - f["terakhir"]).dt.days
            f["umur_hari"] = (batas - f["pertama"]).dt.days
            f["kunjungan_per_minggu"] = (f["kunjungan"] / ((f["umur_hari"] + 1) / 7)).round(2)
            f["berhenti"] = (~f.index.isin(nanti["id_member"])).astype(int)
            return f.drop(columns=["terakhir", "pertama"])
        churn_latih = potret("2026-03-31")
        churn_uji = potret("2026-04-30")
        fitur_churn = ["kunjungan", "belanja", "hari_sejak_terakhir", "umur_hari", "kunjungan_per_minggu"]
        churn_latih[fitur_churn].std().round(1).tolist()
        `,
      ),
      code('text', `[6.7, 206419.5, 13.1, 24.8, 1.2]`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Fungsi `potret` sama dengan Bab 2, membuat snapshot member pada satu cut-off date, dengan belanja tetap dalam rupiah. `churn_latih` adalah snapshot 31 Maret untuk melatih dan `churn_uji` snapshot 30 April untuk menguji. Standard deviation kunjungan 6,7, hari sejak kunjungan terakhir 13,1, umur 24,8 hari, laju per minggu 1,2, dan belanja 206.419,5 rupiah. Skala belanja lebih dari seratus ribu kali skala laju per minggu.',
      ),
      code(
        'python',
        `
        scaler_churn = StandardScaler().fit(churn_latih[fitur_churn])
        model = LogisticRegression().fit(scaler_churn.transform(churn_latih[fitur_churn]), churn_latih["berhenti"])
        peluang = model.predict_proba(scaler_churn.transform(churn_uji[fitur_churn]))[:, 1]
        model.n_iter_, round(roc_auc_score(churn_uji["berhenti"], peluang), 3)
        `,
      ),
      code('text', `(array([11], dtype=int32), 0.868)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Penggaris dibuat dari snapshot 31 Maret saja, lalu dipakai untuk kedua snapshot. Dengan kelima fitur distandardisasi, model selesai dalam 11 langkah, dibanding 100 langkah yang belum selesai dengan rupiah dan 63 langkah dengan ribu rupiah di sub-bab 2.2. AUC di snapshot 30 April 0,868, hampir sama dengan 0,869 dari model ribu rupiah.',
      ),
      p(
        'Standardization tidak membuat model lebih pintar di sini. Ia membuat pencarian koefisiennya jauh lebih mudah, dan koefisiennya kini dibaca per satu standard deviation, bukan per rupiah atau per hari. Untuk regresi logistik dan model lain yang mencari koefisien selangkah demi selangkah, ini sering menjadi pembeda antara model yang selesai belajar dan yang tidak.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu. Bila `StandardScaler` di-fit dengan seluruh data Januari sampai Juni, berapa rata-rata hasilnya di seluruh data itu? Lalu bila `scaler` dari training set dipakai pada seluruh data yang sama, berapa rata-ratanya?',
      ),
      code(
        'python',
        `
        StandardScaler().fit_transform(data[["hujan_mm", "suhu_c"]]).mean(axis=0).round(2), scaler.transform(data[["hujan_mm", "suhu_c"]]).mean(axis=0).round(2)
        `,
      ),
      code('text', `(array([0., 0.]), array([-0.1, -0. ]))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Penggaris dari seluruh data memberi rata-rata tepat 0, karena Mei dan Juni ikut dihitung. Penggaris dari training set memberi -0,1 untuk hujan, karena enam bulan itu secara keseluruhan sedikit lebih kering dari empat bulan pertamanya. Selisih kecil ini adalah jejak test set di dalam penggaris. Di data ini selisihnya kecil, tetapi kebiasaan yang sama pada langkah lain, misalnya memilih fitur, bisa membuat model terlihat jauh lebih baik dari kenyataannya. Sub-bab 3.4 mengukurnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Preprocessing mengubah data mentah menjadi angka untuk model, dan harus sama persis di training set, test set, dan data baru.',
        'Setiap transformer punya `fit` untuk belajar dan `transform` untuk menerapkan. `fit` hanya di training set.',
        '`StandardScaler` mengubah setiap nilai menjadi z-score dengan rata-rata dan standard deviation training set. Test set tidak harus menjadi 0, dan memang tidak boleh dipaksa.',
        '`OneHotEncoder` mengingat daftar kategori sejak `fit`, sehingga data Juli yang hanya berisi Bogor tetap punya kolom yang sama.',
        'Kategori baru memunculkan error secara bawaan. `handle_unknown="ignore"` hanya dipakai bila tebakan tanpa kategori itu memang masih berguna.',
        '`ColumnTransformer` menggabungkan semua transformer, dan `remainder="passthrough"` menjaga kolom yang tidak disebut.',
        'Dengan `StandardScaler`, regresi logistik churn selesai dalam 11 langkah tanpa memilih satuan belanja, dengan AUC yang hampir sama.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis satu `preprocessor` untuk model struk harian dan satu `scaler_churn` untuk model churn, lalu memakai keduanya untuk setiap data baru tanpa menyusun kolom dengan tangan lagi. Untuk pertanyaan Rafi tentang Cibubur, jawabannya ditulis terang-terangan. Model belum bisa menebak cabang yang belum punya data. Sampai beberapa minggu data Cibubur terkumpul, jadwal pegawai Cibubur disusun dari angka Depok, cabang yang paling sepi, dan ditandai sebagai perkiraan manusia, bukan tebakan model.',
      ),
      steps(
        {
          title: 'Kelompokkan kolom menurut jenisnya',
          body: 'Angka dengan skalanya sendiri, kategori, dan kolom yang sudah berisi 0 dan 1.',
        },
        {
          title: 'Pilih transformer untuk setiap kelompok',
          body: '`StandardScaler`, `OneHotEncoder`, dan `passthrough`, lalu satukan dengan `ColumnTransformer`.',
        },
        {
          title: 'Fit hanya di training set',
          body: 'Rata-rata, standard deviation, dan daftar kategori semuanya berasal dari training set.',
        },
        {
          title: 'Transform semua data dengan objek yang sama',
          body: 'Training set, test set, dan data baru, tanpa fit ulang.',
        },
        {
          title: 'Putuskan nasib kategori baru',
          body: 'Biarkan error bawaannya kecuali ada alasan tertulis untuk `"ignore"`.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: Found unknown categories ['Cibubur'] in column 1 during transform`",
            'Data baru berisi kategori yang tidak ada di training set',
            'Putuskan dulu apakah model boleh menebaknya. `handle_unknown="ignore"` hanya bila jawabannya ya',
          ],
          [
            "`NotFittedError: This StandardScaler instance is not fitted yet. Call 'fit' with appropriate arguments before using this estimator.`",
            '`transform` dipanggil pada objek baru yang belum pernah di-fit',
            'Pakai objek yang sudah di-fit di training set, misalnya `scaler`, bukan `StandardScaler()` yang baru',
          ],
          [
            '`ValueError: Pandas output does not support sparse data.`',
            '`set_output(transform="pandas")` dipakai bersama `OneHotEncoder` yang keluarannya sparse matrix',
            'Tambahkan `sparse_output=False` di `OneHotEncoder`',
          ],
          [
            'Tidak ada error, `gajian` dan `hujan_lebat` hilang dari hasil',
            '`remainder` bawaannya `"drop"`, membuang kolom yang tidak disebut. Hasilnya 13 kolom, bukan 15',
            '`remainder="passthrough"`',
          ],
          [
            'Tidak ada error, rata-rata test set tepat 0',
            '`StandardScaler` di-fit ulang di test set',
            'Pakai `scaler` yang di-fit di training set',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Fit `StandardScaler` di seluruh data sebelum memisah training set dan test set',
            'Sekali jalan, kodenya lebih pendek',
            'Penggarisnya ikut memuat test set. Rata-rata hujan seluruh data menjadi tepat 0, bukan -0,1',
          ],
          [
            'Fit ulang di test set supaya adil',
            'Kedua data sama-sama menjadi rata-rata 0',
            'Hujan 28 mm mendapat z-score yang berbeda di Januari dan Mei, padahal model belajar dari Januari',
          ],
          [
            'Memakai `handle_unknown="ignore"` di semua kolom',
            'Tidak ada error lagi',
            'Cabang baru ditebak tanpa keterangan cabang, diam-diam',
          ],
          [
            'Menganggap `StandardScaler` membuat model lebih akurat',
            'Model yang tadinya tidak konvergen kini konvergen',
            'AUC churn 0,868, hampir sama dengan 0,869. Yang berubah langkah belajarnya, 11 lawan 63',
          ],
        ],
      ),

      references(
        {
          label: 'Preprocessing data',
          href: 'https://scikit-learn.org/stable/modules/preprocessing.html',
          source: 'scikit-learn',
          note: 'Panduan standardization dan one-hot encoding',
        },
        {
          label: 'sklearn.preprocessing.StandardScaler',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.StandardScaler.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.preprocessing.OneHotEncoder',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html',
          source: 'scikit-learn',
          note: 'Argumen handle_unknown dan sparse_output',
        },
        {
          label: 'sklearn.compose.ColumnTransformer',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.compose.ColumnTransformer.html',
          source: 'scikit-learn',
          note: 'Argumen remainder',
        },
      ),
    ],
  ),
  written(
    'pipeline',
    'Pipeline',
    17,
    'Menyatukan preprocessing dan model dalam satu Pipeline yang dilatih dengan satu fit dan dipakai dengan satu predict, sehingga data Juli cukup berisi kolom mentah, lengkap dengan cara membaca koefisien dari dalamnya, make_pipeline untuk model churn, dan nama parameter dengan dua garis bawah yang dipakai di sub-bab berikutnya.',
    [
      p(
        'Setelah sub-bab 3.1, Dimas punya dua objek, `preprocessor` dan model. Setiap kali model dipakai, urutannya harus benar. Data baru di-`transform` dengan `preprocessor` yang sudah di-fit, lalu hasilnya dikirim ke `predict`. Rafi akan memakai model ini setiap minggu untuk menyusun jadwal pegawai. Bila suatu hari ia lupa langkah pertama, model menerima kolom mentah dan berhenti dengan error. Bila ia memanggil `fit_transform` pada data Juli, penggarisnya berganti diam-diam dan tidak ada error sama sekali.',
      ),
      p(
        'Masalahnya bukan ketelitian Rafi, tetapi bentuk kodenya yang menyerahkan urutan langkah ke ingatan manusia. `Pipeline` menyatukan semua langkah menjadi satu objek. Melatihnya cukup satu `fit`, memakainya cukup satu `predict`, dan urutan di dalamnya selalu benar. Pipeline juga menjadi dasar sub-bab 3.3 sampai 3.5, karena cross-validation dan hyperparameter tuning harus mengulang preprocessing dengan benar berkali-kali.',
      ),

      terms(
        {
          term: 'Pipeline',
          meaning:
            'Objek scikit-learn yang menjalankan beberapa langkah secara berurutan. Semua langkah kecuali yang terakhir adalah transformer, dan langkah terakhir biasanya model. `fit` pada pipeline menjalankan `fit_transform` di setiap transformer lalu `fit` di model, sedangkan `predict` menjalankan `transform` lalu `predict`.',
        },
        {
          term: 'estimator',
          meaning:
            'Sebutan scikit-learn untuk objek apa pun yang punya `fit`, termasuk transformer, model, dan pipeline. Karena pipeline sendiri adalah estimator, ia bisa dipakai di mana pun model biasa dipakai, misalnya di `cross_val_score` sub-bab 3.3.',
        },
        {
          term: 'langkah atau step',
          meaning:
            'Satu pasangan nama dan objek di dalam pipeline, misalnya `("model", LinearRegression())`. Namanya dipilih sendiri dan dipakai untuk mengambil objek itu kembali, misalnya `pipe["model"]`.',
        },
        {
          term: 'make_pipeline',
          meaning:
            'Fungsi yang membuat pipeline tanpa perlu menulis nama langkah. Namanya dibuat otomatis dari nama kelasnya dalam huruf kecil, misalnya `standardscaler`.',
        },
        {
          term: 'nama__parameter',
          meaning:
            'Cara menyebut pengaturan sebuah langkah dari luar pipeline, nama langkah, dua garis bawah, lalu nama parameternya, misalnya `model__fit_intercept`. Cara ini dipakai `GridSearchCV` di sub-bab 3.5.',
        },
      ),

      h2('1. Dua langkah menjadi satu objek'),
      code(
        'python',
        `
        import pandas as pd
        from sklearn.preprocessing import StandardScaler, OneHotEncoder
        from sklearn.compose import ColumnTransformer
        from sklearn.pipeline import Pipeline
        from sklearn.linear_model import LinearRegression
        from sklearn.metrics import mean_absolute_error
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        data = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        data = data.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one").drop(columns="kota")
        data["hari_ke"] = (data["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        data["hari"] = data["tanggal"].dt.day_of_week
        data["gajian"] = ((data["tanggal"].dt.day >= 25) | (data["tanggal"].dt.day <= 2)).astype(int)
        data["hujan_lebat"] = (data["hujan_mm"] > 20).astype(int)
        fitur = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c", "cabang"]
        latih = data["tanggal"] < "2026-05-01"
        X_latih, X_uji = data.loc[latih, fitur], data.loc[~latih, fitur]
        y_latih, y_uji = data.loc[latih, "struk"], data.loc[~latih, "struk"]
        preprocessor = ColumnTransformer([
            ("angka", StandardScaler(), ["hari_ke", "hujan_mm", "suhu_c"]),
            ("kategori", OneHotEncoder(sparse_output=False), ["hari", "cabang"]),
        ], remainder="passthrough")
        pipe = Pipeline([("siapkan", preprocessor), ("model", LinearRegression())])
        pipe.fit(X_latih, y_latih)
        round(mean_absolute_error(y_uji, pipe.predict(X_uji)), 2)
        `,
      ),
      code('text', `5.93`, { caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1' }),
      p(
        'Persiapannya sama dengan sub-bab 3.1, ditambah `y_latih` dan `y_uji`, banyaknya struk di training set dan test set. `Pipeline` menerima daftar langkah, setiap langkah berupa pasangan nama dan objek. Langkah `siapkan` adalah `preprocessor` dari sub-bab 3.1, dan langkah `model` adalah regresi linear.',
      ),
      p(
        '`pipe.fit(X_latih, y_latih)` menjalankan dua hal berurutan. `preprocessor` di-fit dan mengubah `X_latih`, lalu regresi linear dilatih dengan hasil ubahannya. `pipe.predict(X_uji)` juga menjalankan dua hal, tetapi tanpa fit. `X_uji` hanya di-`transform` dengan penggaris training set, lalu hasilnya ditebak. `mean_absolute_error` mengembalikan float Python biasa, sehingga dibulatkan dengan `round` bawaan Python, bukan metode `.round` milik pandas.',
      ),
      p(
        'MAE di Mei dan Juni 5,93, sama persis dengan sub-bab 1.4. Standardization tidak mengubah tebakan regresi linear, karena koefisiennya menyesuaikan diri dengan skala apa pun. Kolom kategori yang tidak dibuang juga tidak mengubahnya, karena kolom itu tidak menambah keterangan. Ketiga kolom cabang selalu berjumlah 1, sehingga isi satu kolom sudah bisa dihitung dari dua kolom lainnya. Yang berubah hanya cara membaca koefisiennya, dibahas di bagian 3.',
      ),
      code('python', `print(pipe)`),
      code(
        'text',
        `
        Pipeline(steps=[('siapkan',
                         ColumnTransformer(remainder='passthrough',
                                           transformers=[('angka', StandardScaler(),
                                                          ['hari_ke', 'hujan_mm',
                                                           'suhu_c']),
                                                         ('kategori',
                                                          OneHotEncoder(sparse_output=False),
                                                          ['hari', 'cabang'])])),
                        ('model', LinearRegression())])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`print` menuliskan seluruh resep dalam satu teks berlapis, setiap langkah dengan namanya dan setiap pengaturan yang berbeda dari bawaannya. Di JupyterLab, menulis `pipe` saja di akhir sel menampilkan versi diagramnya yang bisa diklik untuk membuka setiap langkah.',
      ),

      h2('2. Menebak Juli dengan kolom mentah'),
      code(
        'python',
        `
        juli = pd.DataFrame({"tanggal": pd.date_range("2026-07-01", "2026-07-07")})
        juli["cabang"] = "Bogor"
        juli["hari_ke"] = (juli["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        juli["hari"] = juli["tanggal"].dt.day_of_week
        juli["gajian"] = ((juli["tanggal"].dt.day >= 25) | (juli["tanggal"].dt.day <= 2)).astype(int)
        juli["hujan_mm"] = 0.0
        juli["hujan_lebat"] = 0
        juli["suhu_c"] = cuaca.loc[cuaca["kota"] == "Bogor", "suhu_c"].mean().round(1)
        pipe.predict(juli[fitur]).round(1)
        `,
      ),
      code('text', `array([43.5, 43.9, 44. , 50.9, 49.9, 40.5, 39.5])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Data Juli disusun persis seperti sub-bab 1.4, tetapi tanpa `pd.Categorical`, tanpa `get_dummies`, dan tanpa memeriksa kolom. Hasilnya sama dengan tebakan yang benar di sub-bab 1.4, 43,5 struk di Rabu sampai 39,5 di Selasa, dan tidak ada jalan untuk menebak Bandung secara tidak sengaja. Pipeline menerima kolom mentah yang sama dengan `X_latih`, dan semua ubahan dikerjakan di dalam. Rafi cukup menyusun tabel dengan tujuh kolom fitur.',
      ),

      h2('3. Membaca koefisien dari dalam pipeline'),
      code(
        'python',
        `
        koef = pd.Series(pipe["model"].coef_, index=pipe["siapkan"].get_feature_names_out())
        koef.round(2)
        `,
      ),
      code(
        'text',
        `
        angka__hari_ke              3.30
        angka__hujan_mm            -0.19
        angka__suhu_c              -0.58
        kategori__hari_0           -3.43
        kategori__hari_1           -4.54
        kategori__hari_2           -2.96
        kategori__hari_3           -2.68
        kategori__hari_4            0.40
        kategori__hari_5            7.12
        kategori__hari_6            6.08
        kategori__cabang_Bandung    3.49
        kategori__cabang_Bogor      0.83
        kategori__cabang_Depok     -4.32
        remainder__gajian           3.01
        remainder__hujan_lebat     -4.91
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Setiap langkah diambil dengan namanya. `pipe["model"]` adalah regresi linear yang sudah dilatih, dan `pipe["siapkan"]` adalah `preprocessor` yang sudah di-fit. Nama kolomnya diambil dari `get_feature_names_out`, sehingga setiap koefisien punya label yang benar.',
      ),
      p(
        'Dua jenis koefisien di sini dibaca berbeda dari sub-bab 1.4. Koefisien angka kini per satu standard deviation, bukan per satuan aslinya. `hujan_lebat` -4,91 dan `gajian` 3,01 tidak berubah, karena keduanya diteruskan tanpa diubah. Koefisien kategori lebih licin. Tanpa reference category, ada banyak kumpulan koefisien yang memberi tebakan sama persis, dan angka satu kolom bergantung pada cara solver memilih salah satunya, hal yang tidak dijamin dokumentasi. Bandung 3,49 karena itu tidak boleh dibaca sendirian. Yang pasti dan berarti adalah selisih antar kolom.',
      ),
      code(
        'python',
        `
        round(koef["kategori__cabang_Bogor"] - koef["kategori__cabang_Bandung"], 2), round(koef["kategori__cabang_Depok"] - koef["kategori__cabang_Bandung"], 2), round(koef["kategori__hari_5"] - koef["kategori__hari_0"], 2)
        `,
      ),
      code('text', `(np.float64(-2.66), np.float64(-7.82), np.float64(10.56))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Bogor 2,66 struk lebih sepi dari Bandung, Depok 7,82 lebih sepi, dan Sabtu 10,56 lebih ramai dari Senin. Ketiganya sama persis dengan koefisien sub-bab 1.4, yang memakai Bandung dan Senin sebagai reference category. Bila koefisien akan dibacakan ke Bu Rina, lebih mudah meminta `OneHotEncoder` membuang kolom pertama setiap kategori.',
      ),
      code(
        'python',
        `
        pipe_drop = Pipeline([
            ("siapkan", ColumnTransformer([
                ("angka", StandardScaler(), ["hari_ke", "hujan_mm", "suhu_c"]),
                ("kategori", OneHotEncoder(drop="first", sparse_output=False), ["hari", "cabang"]),
            ], remainder="passthrough")),
            ("model", LinearRegression()),
        ])
        pipe_drop.fit(X_latih, y_latih)
        koef_drop = pd.Series(pipe_drop["model"].coef_, index=pipe_drop["siapkan"].get_feature_names_out())
        round(mean_absolute_error(y_uji, pipe_drop.predict(X_uji)), 2), koef_drop.round(2)
        `,
      ),
      code(
        'text',
        `
        (5.93,
         angka__hari_ke             3.30
         angka__hujan_mm           -0.19
         angka__suhu_c             -0.58
         kategori__hari_1          -1.11
         kategori__hari_2           0.47
         kategori__hari_3           0.76
         kategori__hari_4           3.84
         kategori__hari_5          10.56
         kategori__hari_6           9.52
         kategori__cabang_Bogor    -2.66
         kategori__cabang_Depok    -7.82
         remainder__gajian          3.01
         remainder__hujan_lebat    -4.91
         dtype: float64)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`drop="first"` membuang kategori pertama di `categories_`, yaitu 0 untuk Senin dan Bandung untuk cabang, sama dengan `drop_first=True` di `get_dummies`. MAE tetap 5,93, dan koefisien kategori kini langsung terbaca sebagai selisih terhadap reference category. Koefisien angka juga bisa dikembalikan ke satuan aslinya.',
      ),
      code(
        'python',
        `
        round(koef_drop["angka__suhu_c"] / pipe_drop["siapkan"].named_transformers_["angka"].scale_[2], 2)
        `,
      ),
      code('text', `np.float64(-0.22)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`named_transformers_` mengambil transformer di dalam `ColumnTransformer` dengan namanya, dan `scale_[2]` adalah standard deviation kolom ketiga, `suhu_c`. -0,58 per standard deviation dibagi 2,69 derajat menjadi -0,22 per derajat, angka yang sama dengan sub-bab 1.4.',
      ),

      h2('4. make_pipeline untuk model churn'),
      code(
        'python',
        `
        from sklearn.pipeline import make_pipeline
        from sklearn.linear_model import LogisticRegression
        from sklearn.metrics import roc_auc_score
        df["total"] = df["jumlah"] * df["harga"]
        struk = df[df["id_member"].notna()].groupby("no_struk").agg(tanggal=("tanggal", "first"), id_member=("id_member", "first"), total=("total", "sum"))
        def potret(batas, panjang=61):
            batas = pd.Timestamp(batas)
            lalu = struk[struk["tanggal"] <= batas]
            nanti = struk[(struk["tanggal"] > batas) & (struk["tanggal"] <= batas + pd.Timedelta(days=panjang))]
            f = lalu.groupby("id_member").agg(kunjungan=("tanggal", "count"), belanja=("total", "sum"), terakhir=("tanggal", "max"), pertama=("tanggal", "min"))
            f["hari_sejak_terakhir"] = (batas - f["terakhir"]).dt.days
            f["umur_hari"] = (batas - f["pertama"]).dt.days
            f["kunjungan_per_minggu"] = (f["kunjungan"] / ((f["umur_hari"] + 1) / 7)).round(2)
            f["berhenti"] = (~f.index.isin(nanti["id_member"])).astype(int)
            return f.drop(columns=["terakhir", "pertama"])
        churn_latih = potret("2026-03-31")
        churn_uji = potret("2026-04-30")
        fitur_churn = ["kunjungan", "belanja", "hari_sejak_terakhir", "umur_hari", "kunjungan_per_minggu"]
        pipe_churn = make_pipeline(StandardScaler(), LogisticRegression())
        pipe_churn.fit(churn_latih[fitur_churn], churn_latih["berhenti"])
        peluang = pipe_churn.predict_proba(churn_uji[fitur_churn])[:, 1]
        list(pipe_churn.named_steps), pipe_churn[-1].n_iter_, round(roc_auc_score(churn_uji["berhenti"], peluang), 3)
        `,
      ),
      code('text', `(['standardscaler', 'logisticregression'], array([11], dtype=int32), 0.868)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Model churn hanya punya fitur angka, sehingga `ColumnTransformer` tidak diperlukan. `make_pipeline` menerima langkah-langkahnya langsung dan memberi nama otomatis, `standardscaler` dan `logisticregression`. `named_steps` berisi semua langkah dengan namanya, dan `pipe_churn[-1]` mengambil langkah terakhir dengan nomor urut, seperti list Python.',
      ),
      p(
        'Hasilnya sama dengan sub-bab 3.1, 11 langkah belajar dan AUC 0,868 di snapshot 30 April. Bedanya, tidak ada lagi `scaler_churn` yang harus diingat. `predict_proba` pada pipeline otomatis memakai penggaris dari snapshot 31 Maret.',
      ),

      h2('5. Nama langkah dan dua garis bawah'),
      p(
        'Sub-bab 3.5 akan mengubah pengaturan model dari luar pipeline. Dimas mencobanya dengan cara yang paling terasa wajar.',
      ),
      code('python', `pipe.set_params(fit_intercept=False)`),
      code(
        'text',
        `
        ValueError: Invalid parameter 'fit_intercept' for estimator Pipeline(steps=[('siapkan',
                         ColumnTransformer(remainder='passthrough',
                                           transformers=[('angka', StandardScaler(),
                                                          ['hari_ke', 'hujan_mm',
                                                           'suhu_c']),
                                                         ('kategori',
                                                          OneHotEncoder(sparse_output=False),
                                                          ['hari', 'cabang'])])),
                        ('model', LinearRegression())]). Valid parameters are: ['memory', 'steps', 'transform_input', 'verbose'].
        `,
        { caption: 'Akhir traceback asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        '`set_params` mengubah pengaturan sebuah estimator. Pesannya panjang, tetapi bagian akhirnya menjelaskan semuanya. Pipeline sendiri hanya punya empat pengaturan, `memory`, `steps`, `transform_input`, dan `verbose`. `fit_intercept` adalah milik regresi linear di dalamnya, sehingga harus disebut bersama nama langkahnya.',
      ),
      code(
        'python',
        `
        [nama for nama in pipe.get_params() if nama.startswith("model__")]
        `,
      ),
      code(
        'text',
        `
        ['model__copy_X',
         'model__fit_intercept',
         'model__n_jobs',
         'model__positive',
         'model__tol']
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`get_params` berisi semua pengaturan pipeline dan semua langkah di dalamnya, dan list comprehension dari kategori Python untuk Data memilih yang berawalan `model__`. Pengaturan regresi linear disebut `model__fit_intercept`, nama langkah, dua garis bawah, lalu nama parameternya. Untuk langkah yang bersarang, dua garis bawah dipakai berlapis, misalnya `siapkan__kategori__drop` untuk argumen `drop` milik `OneHotEncoder` di dalam `ColumnTransformer`. Pola inilah yang ditulis di `GridSearchCV` sub-bab 3.5.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu dua hal. Bila urutan ketujuh kolom fitur diacak, apakah tebakan berubah atau muncul error? Lalu bila seluruh tabel `data` untuk Mei dan Juni dikirim, termasuk kolom `tanggal` dan `struk` yang justru jawabannya, apa yang terjadi?',
      ),
      code(
        'python',
        `
        X_acak = X_uji[["cabang", "suhu_c", "hari", "hujan_mm", "gajian", "hari_ke", "hujan_lebat"]]
        pipe.predict(X_acak)[:3].round(2), pipe.predict(X_uji)[:3].round(2)
        `,
      ),
      code('text', `(array([44.61, 40.88, 34.88]), array([44.61, 40.88, 34.88]))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      code('python', `pipe.predict(data.loc[~latih])[:3].round(2)`),
      code('text', `array([44.61, 40.88, 34.88])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Keduanya memberi tebakan yang sama, tanpa error. `ColumnTransformer` memilih kolom dengan namanya, bukan dengan posisinya, sehingga urutan tidak penting. Kolom `remainder` juga ditetapkan saat fit, yaitu `gajian` dan `hujan_lebat`, sehingga kolom tambahan seperti `tanggal` dan `struk` diabaikan. Di sini sifat itu melindungi, karena jawaban yang ikut terkirim tidak dipakai. Tetapi kebiasaan yang aman tetap mengirim tepat kolom `fitur`, supaya tabel yang salah tidak lolos tanpa disadari.',
      ),

      h2('Rangkuman'),
      ul(
        '`Pipeline` menyatukan preprocessing dan model. `fit` melatih semua langkah di training set, `predict` hanya menerapkan.',
        'Data baru cukup berisi kolom mentah yang sama dengan `X_latih`. Tebakan Juli untuk Bogor sama dengan cara benar di sub-bab 1.4.',
        'Standardization dan one-hot tanpa kolom dibuang tidak mengubah tebakan regresi linear, MAE tetap 5,93.',
        'Tanpa reference category, hanya selisih antar koefisien kategori yang berarti. `drop="first"` mengembalikan cara baca sub-bab 1.4.',
        '`make_pipeline` memberi nama langkah otomatis. Model churn dalam pipeline tetap 11 langkah belajar dan AUC 0,868.',
        'Pengaturan langkah disebut dengan `nama__parameter`, misalnya `model__fit_intercept`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menyerahkan satu objek ke Rafi, `pipe`, dengan satu kalimat petunjuk. Susun tabel tujuh kolom untuk minggu depan, lalu panggil `pipe.predict`. Rafi tidak perlu tahu ada `StandardScaler` dan `OneHotEncoder` di dalamnya. Untuk laporan bulanan ke Bu Rina, Dimas memakai `pipe_drop`, karena koefisiennya bisa dibacakan langsung sebagai selisih terhadap Bandung dan Senin. Tebakan keduanya sama, sehingga pilihan ini hanya soal siapa pembacanya.',
      ),
      steps(
        {
          title: 'Tulis preprocessing sebagai ColumnTransformer',
          body: 'Satu kelompok kolom untuk setiap jenis ubahan.',
        },
        {
          title: 'Satukan dengan model dalam Pipeline',
          body: 'Beri nama langkah yang mudah dibaca, misalnya `siapkan` dan `model`.',
        },
        {
          title: 'Fit sekali di training set',
          body: '`pipe.fit(X_latih, y_latih)`, dengan fitur dan target.',
        },
        {
          title: 'Pakai predict untuk semua data lain',
          body: 'Test set dan data baru dikirim sebagai kolom mentah yang sama.',
        },
        {
          title: 'Baca isinya dengan nama langkah',
          body: '`pipe["model"].coef_` dan `pipe["siapkan"].get_feature_names_out()`.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`NotFittedError: This Pipeline instance is not fitted yet. Call 'fit' with appropriate arguments before using this estimator.`",
            'Pipeline baru dibuat lalu langsung dipakai untuk `predict`',
            'Panggil `fit` di training set dulu, atau pakai pipeline yang sudah di-fit',
          ],
          [
            '`ValueError: This LinearRegression estimator requires y to be passed, but the target y is None.`',
            '`pipe.fit(X_latih)` tanpa target',
            '`pipe.fit(X_latih, y_latih)`',
          ],
          [
            "`ValueError: columns are missing: {'suhu_c'}`",
            'Data baru tidak punya kolom yang disebut di `ColumnTransformer`',
            'Lengkapi data baru dengan semua kolom `fitur`',
          ],
          [
            "`ValueError: Invalid parameter 'fit_intercept' for estimator Pipeline`",
            'Pengaturan langkah disebut tanpa nama langkahnya',
            '`model__fit_intercept`, nama langkah, dua garis bawah, lalu nama parameter',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memanggil `fit_transform` pada data Juli',
            'Data baru memang perlu diubah',
            'Penggarisnya berganti diam-diam. Dengan pipeline, data baru cukup dikirim ke `predict`',
          ],
          [
            'Membaca koefisien satu kolom kategori tanpa reference category',
            'Bandung 3,49 terlihat seperti tambahan 3,5 struk',
            'Hanya selisih antar kolom yang berarti, Bogor -2,66 terhadap Bandung',
          ],
          [
            'Mengira standardization membuat regresi linear lebih tepat',
            'Semua kolom kini sebanding',
            'MAE tetap 5,93. Yang berubah hanya satuan koefisiennya',
          ],
          [
            'Mengirim seluruh tabel, termasuk target, ke `predict`',
            'Tidak ada error, tebakannya sama',
            'Kolom tambahan memang diabaikan, tetapi tabel yang salah juga lolos tanpa disadari',
          ],
        ],
      ),

      references(
        {
          label: 'Pipelines and composite estimators',
          href: 'https://scikit-learn.org/stable/modules/compose.html',
          source: 'scikit-learn',
          note: 'Pipeline, nama langkah, dan ColumnTransformer',
        },
        {
          label: 'sklearn.pipeline.Pipeline',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.pipeline.Pipeline.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.pipeline.make_pipeline',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.pipeline.make_pipeline.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),
  written(
    'cross-validation',
    'Cross-Validation',
    18,
    'Mengukur model berkali-kali di dalam training set tanpa menyentuh test set, dari cross_val_score dan skor neg_mean_absolute_error, KFold yang diacak dan bahayanya untuk data berurutan waktu, sampai TimeSeriesSplit yang hanya belajar dari masa lalu dan memberi angka paling dekat dengan test set.',
    [
      p(
        'Sub-bab 1.6 meninggalkan satu masalah. Dimas ingin memilih kedalaman decision tree, dan satu-satunya angka yang ia punya adalah kesalahan di test set. Memilih dengan angka itu membuat test set ikut menentukan model, sehingga ia tidak lagi menjadi ujian yang jujur. Masalah yang sama muncul saat memilih antara regresi linear dan decision tree, atau antara dua cara menyusun fitur.',
      ),
      p(
        'Yang dibutuhkan adalah ujian kedua yang diambil dari training set sendiri. Cara paling sederhana memisahkan sebagian training set sekali lagi, tetapi hasilnya bergantung pada untung tidaknya satu pemisahan, dan bagian itu tidak ikut melatih model. Cross-validation membagi training set menjadi beberapa bagian, dan setiap bagian bergiliran menjadi ujiannya. Test set tetap tersimpan rapat sampai sub-bab 3.6.',
      ),

      terms(
        {
          term: 'validation set',
          meaning:
            'Bagian training set yang disisihkan sementara untuk mengukur model, bukan untuk melatihnya. Berbeda dari test set, validation set boleh dipakai untuk memilih model, karena test set tetap utuh untuk ujian terakhir.',
        },
        {
          term: 'cross-validation',
          meaning:
            'Cara mengukur model dengan membagi training set menjadi beberapa bagian, lalu bergiliran memakai satu bagian sebagai validation set dan sisanya untuk melatih. Hasilnya beberapa angka kesalahan, satu untuk setiap giliran, yang biasanya dirata-ratakan. Sering disingkat CV.',
        },
        {
          term: 'fold',
          meaning:
            'Satu giliran di dalam cross-validation, berisi pasangan bagian untuk melatih dan validation set-nya. Lima fold berarti model dilatih dan diukur lima kali.',
        },
        {
          term: 'KFold',
          meaning:
            'Cara membagi yang memotong baris menjadi beberapa bagian sama besar. Dengan `shuffle=True`, baris diacak dulu sebelum dipotong. Tanpanya, bagian-bagian itu berurutan seperti aslinya.',
        },
        {
          term: 'TimeSeriesSplit',
          meaning:
            'Cara membagi untuk data berurutan waktu. Setiap fold melatih dengan baris-baris awal dan mengukur di baris-baris sesudahnya, sehingga model tidak pernah belajar dari masa depan validation set-nya. Baris harus sudah urut waktu.',
        },
        {
          term: 'cross_val_score',
          meaning:
            'Fungsi scikit-learn yang menjalankan cross-validation dan mengembalikan satu skor untuk setiap fold. Model yang diberikan disalin untuk setiap fold, sehingga objek aslinya tidak ikut dilatih.',
        },
        {
          term: 'scoring',
          meaning:
            'Argumen yang memilih ukuran skor. scikit-learn menganggap skor yang lebih besar selalu lebih baik, sehingga ukuran kesalahan seperti MAE ditulis terbalik dengan awalan `neg_`, misalnya `neg_mean_absolute_error`.',
        },
      ),

      h2('1. Lima ujian kecil di dalam training set'),
      code(
        'python',
        `
        import pandas as pd
        from sklearn.preprocessing import StandardScaler, OneHotEncoder
        from sklearn.compose import ColumnTransformer
        from sklearn.pipeline import Pipeline
        from sklearn.linear_model import LinearRegression
        from sklearn.metrics import mean_absolute_error
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        data = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        data = data.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one").drop(columns="kota")
        data["hari_ke"] = (data["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        data["hari"] = data["tanggal"].dt.day_of_week
        data["gajian"] = ((data["tanggal"].dt.day >= 25) | (data["tanggal"].dt.day <= 2)).astype(int)
        data["hujan_lebat"] = (data["hujan_mm"] > 20).astype(int)
        fitur = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c", "cabang"]
        latih = data["tanggal"] < "2026-05-01"
        X_latih, X_uji = data.loc[latih, fitur], data.loc[~latih, fitur]
        y_latih, y_uji = data.loc[latih, "struk"], data.loc[~latih, "struk"]
        preprocessor = ColumnTransformer([
            ("angka", StandardScaler(), ["hari_ke", "hujan_mm", "suhu_c"]),
            ("kategori", OneHotEncoder(sparse_output=False), ["hari", "cabang"]),
        ], remainder="passthrough")
        pipe = Pipeline([("siapkan", preprocessor), ("model", LinearRegression())])
        from sklearn.model_selection import KFold, TimeSeriesSplit, cross_val_score
        skor = cross_val_score(pipe, X_latih, y_latih, cv=KFold(5, shuffle=True, random_state=0), scoring="neg_mean_absolute_error")
        skor.round(2)
        `,
      ),
      code('text', `array([-4.62, -5.52, -5.04, -4.14, -4.43])`, {
        caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Persiapan dan `pipe` sama dengan sub-bab 3.2. `cross_val_score` menerima pipeline, fitur dan target training set, cara membagi di `cv`, dan ukuran skornya di `scoring`. `KFold(5, shuffle=True, random_state=0)` mengacak 360 baris training set lalu memotongnya menjadi lima bagian. Di setiap fold, satu bagian menjadi validation set, empat bagian lainnya melatih pipeline dari awal, termasuk `StandardScaler` dan `OneHotEncoder` di dalamnya, lalu MAE di validation set dicatat.',
      ),
      p(
        'Kelima angkanya negatif karena aturan `neg_`. scikit-learn memperlakukan skor yang lebih besar sebagai lebih baik, sehingga MAE 4,62 ditulis -4,62, dan model dengan -4,14 lebih baik daripada -5,52. Untuk dibaca manusia, tandanya dibalik lagi.',
      ),
      code(
        'python',
        `
        mae_acak = -skor
        mae_acak.round(2), mae_acak.mean().round(2)
        `,
      ),
      code('text', `(array([4.62, 5.52, 5.04, 4.14, 4.43]), np.float64(4.75))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'MAE di kelima fold antara 4,14 dan 5,52 struk, rata-ratanya 4,75. Perbedaan antar fold ini sendiri adalah keterangan berharga. Satu pemisahan saja bisa memberi 4,14 atau 5,52 tergantung untungnya, dan rata-rata lima fold jauh lebih stabil daripada salah satunya.',
      ),

      h2('2. Apa yang ada di setiap fold'),
      p(
        'Angka 4,75 terlihat menggembirakan, jauh di bawah 5,93 di test set. Dimas curiga dan memeriksa bulan apa saja yang masuk validation set setiap fold.',
      ),
      code(
        'python',
        `
        tanggal_latih = data.loc[latih, "tanggal"]
        for i, (a, b) in enumerate(KFold(5, shuffle=True, random_state=0).split(X_latih)):
            print(i + 1, len(a), len(b), tanggal_latih.iloc[b].dt.month.value_counts().sort_index().tolist())
        `,
      ),
      code(
        'text',
        `
        1 288 72 [22, 17, 22, 11]
        2 288 72 [16, 20, 19, 17]
        3 288 72 [13, 19, 19, 21]
        4 288 72 [24, 14, 15, 19]
        5 288 72 [18, 14, 18, 22]
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`split` memberikan nomor baris untuk melatih, `a`, dan untuk validation set, `b`, di setiap fold. `enumerate` dari kategori Python untuk Data memberi nomor fold. Setiap fold melatih dengan 288 baris dan mengukur di 72 baris, dan list di ujung adalah banyaknya baris validation set dari Januari, Februari, Maret, dan April.',
      ),
      p(
        'Setiap validation set berisi keempat bulan. Di fold 1, model menebak 22 baris Januari sambil sudah belajar dari baris-baris April. Saat Bu Rina benar-benar memakai model, bulan depan belum pernah terjadi. KFold acak membuat ujian yang lebih mudah dari kenyataan, persis seperti pemisahan acak yang ditolak di sub-bab 1.3, hanya kini diulang lima kali. Tanpa `shuffle`, bagiannya berurutan.',
      ),
      code(
        'python',
        `
        mae_urut = -cross_val_score(pipe, X_latih, y_latih, cv=KFold(5), scoring="neg_mean_absolute_error")
        mae_urut.round(2), mae_urut.mean().round(2)
        `,
      ),
      code('text', `(array([4.62, 4.68, 4.67, 4.93, 5.38]), np.float64(4.85))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Rata-ratanya 4,85. Bagian-bagiannya kini blok tanggal yang utuh, tetapi masalahnya belum selesai. Fold 1 memakai blok pertama, awal Januari, sebagai validation set, dan melatih dengan blok-blok sesudahnya sampai akhir April. Model tetap belajar dari masa depan, hanya dari arah yang lain. `cv=5` yang sering ditemukan di tutorial menghasilkan pembagian yang sama.',
      ),
      code(
        'python',
        `
        (-cross_val_score(pipe, X_latih, y_latih, cv=5, scoring="neg_mean_absolute_error")).round(2)
        `,
      ),
      code('text', `array([4.62, 4.68, 4.67, 4.93, 5.38])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Angkanya sama persis dengan `KFold(5)`. Untuk model regresi, bilangan bulat di `cv` berarti `KFold` tanpa acak, menurut dokumentasi `cross_val_score`. Untuk model klasifikasi, bilangan yang sama berarti `StratifiedKFold`, yang menjaga perbandingan kelas di setiap fold.',
      ),

      h2('3. TimeSeriesSplit, hanya belajar dari masa lalu'),
      code(
        'python',
        `
        for i, (a, b) in enumerate(TimeSeriesSplit(5).split(X_latih)):
            print(i + 1, len(a), tanggal_latih.iloc[a].max().date(), len(b), tanggal_latih.iloc[b].min().date(), tanggal_latih.iloc[b].max().date())
        `,
      ),
      code(
        'text',
        `
        1 60 2026-01-20 60 2026-01-21 2026-02-09
        2 120 2026-02-09 60 2026-02-10 2026-03-01
        3 180 2026-03-01 60 2026-03-02 2026-03-21
        4 240 2026-03-21 60 2026-03-22 2026-04-10
        5 300 2026-04-10 60 2026-04-11 2026-04-30
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Setiap baris adalah satu fold, berisi banyaknya baris untuk melatih, tanggal terakhirnya, banyaknya baris validation set, lalu tanggal awal dan akhirnya. Fold 1 melatih dengan 60 baris, 20 hari pertama Januari di tiga cabang, lalu mengukur di 21 Januari sampai 9 Februari. Fold berikutnya melatih dengan semua yang sudah lewat, dan mengukur di 20 hari sesudahnya. Validation set selalu terletak setelah tanggal terakhir yang dipakai melatih, sama seperti Bu Rina yang hanya punya masa lalu saat menyusun jadwal.',
      ),
      p(
        '60 baris berarti tepat 20 hari, karena setiap tanggal punya tiga baris dan baris sudah urut tanggal. Bila tidak urut, batas fold bisa jatuh di tengah hari yang sama, atau lebih buruk, tidak mengikuti waktu sama sekali. Gambar di bawah membandingkan kedua cara membagi.',
      ),
      code(
        'python',
        `
        import numpy as np
        import matplotlib.pyplot as plt
        plt.style.use("petroff8")
        fig, axes = plt.subplots(2, 1, figsize=(9, 4.8), sharex=True)
        for ax, (judul, cv) in zip(axes, [("KFold(5, shuffle=True)", KFold(5, shuffle=True, random_state=0)), ("TimeSeriesSplit(5)", TimeSeriesSplit(5))]):
            for i, (a, b) in enumerate(cv.split(X_latih)):
                ax.scatter(a, np.full(len(a), i), marker="|", s=80, color="C0", label="training" if i == 0 else None)
                ax.scatter(b, np.full(len(b), i), marker="|", s=80, color="C1", label="validation" if i == 0 else None)
            ax.set_title(judul, loc="left")
            ax.set_yticks(range(5), [f"fold {i + 1}" for i in range(5)])
            ax.set_ylim(4.6, -0.6)
        posisi = [int(np.argmax(tanggal_latih.dt.month.to_numpy() == m)) for m in [1, 2, 3, 4]]
        axes[1].set_xticks(posisi, ["1 Jan", "1 Feb", "1 Mar", "1 Apr"])
        axes[1].set_xlabel("baris training set, urut tanggal")
        axes[0].legend(loc="upper left", bbox_to_anchor=(1.0, 1.0))
        fig.tight_layout()
        `,
      ),
      image(
        '/images/data-science/ml/3-3-fold.png',
        'Dua panel bergaris, masing-masing lima baris berlabel fold 1 sampai fold 5, dengan sumbu mendatar baris training set yang urut tanggal dari 1 Januari sampai akhir April. Panel atas, KFold dengan shuffle, setiap fold berupa garis biru training sepanjang Januari sampai April yang diselingi garis-garis oranye validation yang tersebar acak di keempat bulan. Panel bawah, TimeSeriesSplit, setiap fold berupa batang biru training dari 1 Januari yang makin panjang, disusul satu blok oranye validation tepat sesudahnya. Fold 1 berlatih sampai 20 Januari dan diuji sampai awal Februari, fold 5 berlatih sampai 10 April dan diuji sampai akhir April. Di panel bawah tidak ada biru di kanan oranye.',
        890,
        470,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        '`split` hanya membuat nomor baris, sehingga setiap fold bisa digambar sebagai titik pada nomor barisnya. `np.full(len(a), i)` membuat deretan angka `i` sepanjang `a`, yaitu tinggi baris fold itu. `marker="|"` membuat setiap titik berupa garis tegak, dan garis-garis yang rapat menyatu menjadi batang. `set_yticks` menulis nama fold di sumbu tegak. `np.argmax` mencari posisi True pertama, yaitu baris pertama setiap bulan, untuk penanda sumbu. Di panel atas, oranye tersebar di semua bulan dan dikelilingi biru. Di panel bawah, biru selalu berada di kiri oranye, masa lalu sebelum masa depan.',
      ),
      code(
        'python',
        `
        mae_waktu = -cross_val_score(pipe, X_latih, y_latih, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error")
        mae_waktu.round(2), mae_waktu.mean().round(2)
        `,
      ),
      code('text', `(array([6.65, 5.02, 4.72, 4.85, 5.36]), np.float64(5.32))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Rata-ratanya 5,32. Fold 1 paling besar, 6,65, karena model hanya belajar dari 20 hari dan harus menebak 20 hari sesudahnya. Fold-fold berikutnya belajar dari data yang makin banyak dan kesalahannya turun ke kisaran 4,7 sampai 5,4. Ini juga keterangan yang jujur. Model yang dilatih dengan sedikit data memang menebak lebih buruk.',
      ),

      h2('4. Angka mana yang paling jujur'),
      p(
        'Untuk membandingkan, Dimas akhirnya membuka test set sekali, hanya untuk pelajaran ini. Di pekerjaan sungguhan, langkah ini menunggu sampai model dipilih, seperti di sub-bab 3.6.',
      ),
      code(
        'python',
        `
        pipe.fit(X_latih, y_latih)
        round(mean_absolute_error(y_uji, pipe.predict(X_uji)), 2)
        `,
      ),
      code('text', `5.93`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      code(
        'python',
        `
        pd.DataFrame({
            "cara": ["KFold acak", "KFold urut", "TimeSeriesSplit", "test set"],
            "mae": [mae_acak.mean().round(2), mae_urut.mean().round(2), mae_waktu.mean().round(2), round(mean_absolute_error(y_uji, pipe.predict(X_uji)), 2)],
        })
        `,
      ),
      code(
        'text',
        `
                      cara   mae
        0       KFold acak  4.75
        1       KFold urut  4.85
        2  TimeSeriesSplit  5.32
        3         test set  5.93
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`cross_val_score` melatih salinan pipeline, sehingga `pipe` sendiri baru dilatih di sel sebelumnya. Ketiga cara cross-validation memakai data yang sama, model yang sama, dan lima fold. Yang berbeda hanya siapa boleh belajar dari siapa. KFold acak paling optimis, 4,75, karena setiap hari di validation set-nya punya hari-hari tetangga, sebelum dan sesudahnya, di data untuk melatih, kemudahan yang sama dengan pemisahan acak di sub-bab 1.3. TimeSeriesSplit paling dekat dengan test set, 5,32.',
      ),
      p(
        'TimeSeriesSplit pun masih di bawah 5,93, dan sebabnya sudah dikenal dari sub-bab 1.5. Di Juni, pertumbuhan member berhenti karena pendaftaran berakhir 30 Mei, sehingga tren yang dipelajari dari Januari sampai April tidak lagi berlaku. Tidak ada fold di dalam Januari sampai April yang bisa melihat perubahan itu. Cross-validation mengukur seberapa baik model di kondisi masa lalu, bukan meramal kejadian yang belum pernah terjadi.',
      ),
      callout(
        'tip',
        'Pilihan untuk data Kopi Pagi',
        'Mulai sub-bab ini, setiap cross-validation untuk data harian Kopi Pagi memakai `TimeSeriesSplit(5)`. Pembagian acak tetap tepat untuk data yang barisnya saling lepas dan tidak berurutan waktu, misalnya satu baris per member pada satu snapshot yang sama.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu. Bila `random_state` KFold acak diganti, apakah ada pengacakan yang membuat rata-ratanya mendekati 5,93?',
      ),
      code(
        'python',
        `
        hasil = []
        for r in range(5):
            hasil.append((-cross_val_score(pipe, X_latih, y_latih, cv=KFold(5, shuffle=True, random_state=r), scoring="neg_mean_absolute_error")).mean().round(2))
        hasil
        `,
      ),
      code(
        'text',
        `
        [np.float64(4.75),
         np.float64(4.77),
         np.float64(4.7),
         np.float64(4.82),
         np.float64(4.8)]
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kelima pengacakan memberi 4,70 sampai 4,82, semuanya jauh di bawah 5,93. `np.float64` hanya cara NumPy menuliskan angka desimalnya. Rasa optimis KFold acak bukan nasib buruk satu pengacakan, tetapi sifat caranya. Selama model boleh belajar dari masa depan, angkanya akan tetap terlalu bagus, berapa kali pun diacak ulang.',
      ),

      h2('Rangkuman'),
      ul(
        'Cross-validation mengukur model berkali-kali di dalam training set, sehingga test set tetap utuh untuk ujian terakhir.',
        '`cross_val_score` melatih salinan pipeline di setiap fold, termasuk preprocessing di dalamnya, dan mengembalikan satu skor per fold.',
        'Ukuran kesalahan ditulis dengan awalan `neg_` dan bernilai negatif. Balik tandanya sebelum dibaca.',
        'KFold acak dan KFold urut membiarkan model belajar dari masa depan, 4,75 dan 4,85.',
        '`TimeSeriesSplit` hanya melatih dengan masa lalu, 5,32, paling dekat dengan test set 5,93.',
        'Cross-validation tidak bisa melihat perubahan yang belum pernah terjadi di training set, seperti pendaftaran member yang berhenti di akhir Mei.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rafi mengikuti sebuah tutorial cross-validation, menulis `cv=5`, dan melaporkan ke Bu Rina bahwa model hanya meleset 4,85 struk sehari. Dimas menjalankan ulang dengan `TimeSeriesSplit` dan mendapat 5,32. Ia menulis satu catatan di dokumen proyek. Angka cross-validation hanya bisa dibandingkan bila cara membaginya sama, dan untuk jadwal pegawai yang disusun dari masa lalu, hanya cara yang menghormati waktu yang menjawab pertanyaan Bu Rina. Jadwal disusun dengan cadangan untuk kesalahan sekitar 5 sampai 6 struk, bukan 4,85.',
      ),
      steps(
        {
          title: 'Pastikan baris urut waktu',
          body: 'Urutkan dengan `sort_values("tanggal")` bila belum, karena `TimeSeriesSplit` mempercayai urutan baris.',
        },
        {
          title: 'Pilih cara membagi yang sesuai data',
          body: '`TimeSeriesSplit` untuk data berurutan waktu, `KFold` acak untuk baris yang saling lepas.',
        },
        {
          title: 'Jalankan cross_val_score dengan pipeline',
          body: 'Preprocessing ikut dilatih ulang di setiap fold.',
        },
        {
          title: 'Baca setiap fold, bukan hanya rata-ratanya',
          body: 'Selisih antar fold memperlihatkan seberapa stabil modelnya.',
        },
        {
          title: 'Simpan test set untuk akhir',
          body: 'Cross-validation untuk memilih, test set untuk satu ukuran terakhir.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`InvalidParameterError: The 'scoring' parameter of cross_val_score must be a str among {...}`, diakhiri `Got 'mae' instead.`",
            'Nama ukuran skor tidak dikenal. Daftar lengkapnya ada di dalam kurung kurawal pesan',
            '`scoring="neg_mean_absolute_error"`',
          ],
          [
            'Tidak ada error, MAE bernilai negatif',
            'Aturan `neg_`, skor lebih besar selalu lebih baik',
            'Balik tandanya, `-cross_val_score(...)`',
          ],
          [
            'Tidak ada error, `TimeSeriesSplit` memberi 4,96, bukan 5,32',
            'Baris tidak urut tanggal, misalnya setelah `sample(frac=1)`, sehingga fold tidak lagi mengikuti waktu',
            'Urutkan baris menurut tanggal sebelum cross-validation',
          ],
          [
            'Tidak ada error, KFold acak memberi angka berbeda setiap dijalankan',
            '`shuffle=True` tanpa `random_state`',
            'Kunci dengan `random_state`, seperti seed di kategori Python untuk Data',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `cv=5` atau KFold acak untuk data harian',
            'Bawaan banyak tutorial',
            'Model belajar dari masa depan. 4,75 dan 4,85, dibanding 5,32 yang menghormati waktu',
          ],
          [
            'Mengganti `random_state` sampai angkanya terlihat wajar',
            'Siapa tahu pengacakan pertama sial',
            'Lima pengacakan memberi 4,70 sampai 4,82. Masalahnya di cara membagi, bukan pengacakannya',
          ],
          [
            'Melaporkan cross-validation sebagai kesalahan yang pasti terjadi bulan depan',
            'Angkanya dari lima fold, terasa kokoh',
            'TimeSeriesSplit 5,32, test set 5,93. Perubahan baru di Juni tidak terlihat dari masa lalu',
          ],
          [
            'Membandingkan angka cross-validation dari cara membagi yang berbeda',
            'Sama-sama MAE',
            'Cara membagi yang berbeda menjawab pertanyaan yang berbeda',
          ],
        ],
      ),

      references(
        {
          label: 'Cross-validation: evaluating estimator performance',
          href: 'https://scikit-learn.org/stable/modules/cross_validation.html',
          source: 'scikit-learn',
          note: 'KFold, TimeSeriesSplit, dan gambar pembagian setiap cara',
        },
        {
          label: 'sklearn.model_selection.cross_val_score',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.cross_val_score.html',
          source: 'scikit-learn',
          note: 'Arti bilangan bulat di argumen cv',
        },
        {
          label: 'sklearn.model_selection.TimeSeriesSplit',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html',
          source: 'scikit-learn',
        },
        {
          label: 'Metrics and scoring',
          href: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
          source: 'scikit-learn',
          note: 'Daftar nama scoring dan aturan neg_',
        },
      ),
    ],
  ),
  written(
    'data-leakage',
    'Data Leakage',
    19,
    'Mengenali keterangan yang bocor ke dalam model padahal belum ada saat model dipakai, dari fitur item terjual yang memotong kesalahan menjadi separuh, memilih fitur sebelum cross-validation yang membuat data acak terlihat bisa ditebak, sampai data leakage yang halus di desain Bab 2 sendiri, lengkap dengan daftar pertanyaan pemeriksanya.',
    [
      p(
        'Rafi datang dengan wajah senang. Ia menambahkan satu fitur ke model struk harian, banyaknya item yang terjual hari itu di setiap cabang, dan kesalahan cross-validation turun dari 5,32 menjadi 2,73 struk. Ia sudah menyiapkan pesan untuk Bu Rina bahwa jadwal pegawai kini bisa disusun dua kali lebih tepat.',
      ),
      p(
        'Dimas bertanya satu hal. Kapan angka item terjual untuk Kamis minggu depan diketahui? Jawabannya, Kamis malam itu, setelah toko tutup. Padahal jadwal pegawai untuk hari itu disusun Jumat sebelumnya, untuk tujuh hari ke depan seperti di Bab 1. Model Rafi tidak lebih pintar. Ia menebak dengan keterangan yang tidak akan pernah tersedia pada saat tebakan dibutuhkan. Inilah data leakage, masalah yang sama dengan omzet hari yang sama di sub-bab 1.2. Bedanya, kali ini cross-validation yang sudah dikerjakan dengan benar pun tertipu. Sub-bab ini membahas tiga bentuknya, termasuk satu yang terselip di Bab 2.',
      ),

      terms(
        {
          term: 'data leakage',
          meaning:
            'Keterangan yang ikut dipakai melatih atau mengukur model, padahal tidak akan tersedia saat model benar-benar dipakai. Akibatnya angka model terlihat lebih bagus dari kenyataan. Istilah Inggrisnya dipakai apa adanya oleh praktisi dan dokumentasi scikit-learn.',
        },
        {
          term: 'target leakage',
          meaning:
            'Bentuk data leakage berupa fitur yang baru diketahui setelah target terjadi, atau dihitung dari target itu sendiri. Item terjual hari ini dan hari sejak kunjungan terakhir yang dihitung sampai 30 Juni di sub-bab 2.1 adalah contohnya.',
        },
        {
          term: 'train-test contamination',
          meaning:
            'Bentuk data leakage berupa langkah yang belajar dari data yang seharusnya hanya dipakai untuk mengukur, misalnya `StandardScaler` atau pemilihan fitur yang di-fit dengan validation set atau test set.',
        },
        {
          term: 'feature selection',
          meaning:
            'Memilih sebagian kolom yang paling berguna dari banyak kolom fitur. Pemilihan ini belajar dari label, sehingga ia adalah langkah yang di-fit seperti transformer lainnya.',
        },
        {
          term: 'SelectKBest',
          meaning:
            'Transformer scikit-learn untuk feature selection yang menyimpan `k` kolom dengan skor tertinggi. Dengan `f_classif`, skornya mengukur seberapa jauh rata-rata kolom itu berbeda antara kelas 0 dan kelas 1.',
        },
      ),

      h2('1. Fitur yang terlalu bagus'),
      code(
        'python',
        `
        import pandas as pd
        from sklearn.preprocessing import StandardScaler, OneHotEncoder
        from sklearn.compose import ColumnTransformer
        from sklearn.pipeline import Pipeline
        from sklearn.linear_model import LinearRegression
        from sklearn.metrics import mean_absolute_error
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        data = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        data = data.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one").drop(columns="kota")
        data["hari_ke"] = (data["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        data["hari"] = data["tanggal"].dt.day_of_week
        data["gajian"] = ((data["tanggal"].dt.day >= 25) | (data["tanggal"].dt.day <= 2)).astype(int)
        data["hujan_lebat"] = (data["hujan_mm"] > 20).astype(int)
        fitur = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c", "cabang"]
        latih = data["tanggal"] < "2026-05-01"
        X_latih, X_uji = data.loc[latih, fitur], data.loc[~latih, fitur]
        y_latih, y_uji = data.loc[latih, "struk"], data.loc[~latih, "struk"]
        preprocessor = ColumnTransformer([
            ("angka", StandardScaler(), ["hari_ke", "hujan_mm", "suhu_c"]),
            ("kategori", OneHotEncoder(sparse_output=False), ["hari", "cabang"]),
        ], remainder="passthrough")
        pipe = Pipeline([("siapkan", preprocessor), ("model", LinearRegression())])
        from sklearn.model_selection import TimeSeriesSplit, cross_val_score
        item = df.groupby(["tanggal", "cabang"], as_index=False).agg(item_terjual=("jumlah", "sum"))
        data = data.merge(item, on=["tanggal", "cabang"], how="left", validate="one_to_one")
        data[["struk", "item_terjual"]].corr().round(3)
        `,
      ),
      code(
        'text',
        `
                      struk  item_terjual
        struk         1.000         0.953
        item_terjual  0.953         1.000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Persiapannya sama dengan sub-bab 3.3. `item_terjual` menjumlahkan kolom `jumlah` di `transaksi.csv` untuk setiap tanggal dan cabang, lalu ditempelkan ke `data` dengan `merge` yang dijaga `validate`. Korelasinya dengan banyaknya struk 0,953, hampir sempurna. Tentu saja, karena setiap struk berisi satu item atau lebih. Hari yang ramai struknya pasti ramai itemnya.',
      ),
      code(
        'python',
        `
        fitur_bocor = fitur + ["item_terjual"]
        pipe_bocor = Pipeline([
            ("siapkan", ColumnTransformer([
                ("angka", StandardScaler(), ["hari_ke", "hujan_mm", "suhu_c", "item_terjual"]),
                ("kategori", OneHotEncoder(sparse_output=False), ["hari", "cabang"]),
            ], remainder="passthrough")),
            ("model", LinearRegression()),
        ])
        mae_bocor = -cross_val_score(pipe_bocor, data.loc[latih, fitur_bocor], y_latih, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error")
        mae_bocor.round(2), mae_bocor.mean().round(2)
        `,
      ),
      code('text', `(array([4.22, 2.25, 2.47, 2.38, 2.33]), np.float64(2.73))`, {
        caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Pipeline-nya sama dengan sub-bab 3.2, hanya `item_terjual` ditambahkan ke kolom angka. Dengan `TimeSeriesSplit` yang jujur soal waktu, MAE rata-ratanya 2,73, separuh dari 5,32 tanpa fitur itu. Cross-validation sudah dikerjakan dengan benar, dan tetap tertipu. Lalu bagaimana dengan test set?',
      ),
      code(
        'python',
        `
        pipe_bocor.fit(data.loc[latih, fitur_bocor], y_latih)
        round(mean_absolute_error(y_uji, pipe_bocor.predict(data.loc[~latih, fitur_bocor])), 2)
        `,
      ),
      code('text', `2.44`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Test set juga tertipu, 2,44 struk. Ini pelajaran terpenting sub-bab ini. Test set Mei dan Juni berisi `item_terjual` yang sudah tercatat, sehingga model yang bocor tetap terlihat hebat di sana. Test set bisa menangkap model yang menghafal, tetapi tidak bisa menangkap fitur yang ikut tersedia di dalamnya padahal tidak akan ada saat model dipakai. Satu-satunya pemeriksa untuk target leakage adalah pertanyaan Dimas tadi, untuk setiap fitur. Kapan angka ini diketahui, dibanding saat tebakan dibutuhkan?',
      ),
      callout(
        'warning',
        'Tanda yang patut dicurigai',
        'Satu fitur baru yang tiba-tiba memotong kesalahan menjadi separuh, atau AUC yang mendekati 1, lebih sering berarti data leakage daripada penemuan. Di sub-bab 2.1, fitur hari sejak kunjungan terakhir yang dihitung sampai 30 Juni menebak ke-215 member tanpa satu kesalahan, dengan sebab yang sama.',
      ),
      p(
        'Item terjual tidak harus dibuang seluruhnya. Untuk Jumat minggu depan, item terjual hari yang sama seminggu sebelumnya adalah Jumat hari ini, yang belum selesai saat jadwal disusun. Item terjual pada hari yang sama dua minggu sebelumnya selalu sudah tercatat pada hari Jumat, sehingga boleh menjadi fitur. Yang membedakan bukan kolomnya, tetapi tanggal kapan nilainya tersedia.',
      ),

      h2('2. Memilih fitur sebelum cross-validation'),
      p(
        'Bentuk kedua lebih licin, karena setiap fiturnya sah. Bayangkan tabel member dengan sangat banyak kolom, misalnya 2.000, dan hanya 147 baris, seukuran snapshot 31 Maret. Untuk membuktikan bahayanya, Dimas memakai data yang sepenuhnya acak, sehingga tidak ada model jujur yang bisa melakukan lebih baik dari menebak, AUC sekitar 0,5.',
      ),
      code(
        'python',
        `
        import numpy as np
        from sklearn.feature_selection import SelectKBest, f_classif
        from sklearn.linear_model import LogisticRegression
        from sklearn.pipeline import make_pipeline
        rng = np.random.default_rng(0)
        X_acak = rng.normal(size=(147, 2000))
        y_acak = rng.integers(0, 2, 147)
        pilih = SelectKBest(f_classif, k=10).fit(X_acak, y_acak)
        bocor = cross_val_score(LogisticRegression(), pilih.transform(X_acak), y_acak, cv=5, scoring="roc_auc")
        bocor.round(2), bocor.mean().round(3)
        `,
      ),
      code('text', `(array([0.8 , 0.85, 0.82, 0.81, 0.9 ]), np.float64(0.835))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`rng.normal` membuat 147 baris dan 2.000 kolom angka acak, dan `rng.integers(0, 2, 147)` membuat label 0 atau 1 secara acak, seperti generator acak di kategori Python untuk Data. Tidak ada hubungan apa pun antara kolom dan label. `SelectKBest` memilih 10 kolom yang rata-ratanya paling berbeda antara label 0 dan 1, lalu cross-validation lima fold mengukur regresi logistik di 10 kolom itu.',
      ),
      p(
        'AUC rata-ratanya 0,835, padahal datanya acak murni. Sebabnya ada di urutan langkah. `SelectKBest` di-fit dengan seluruh 147 baris, termasuk baris-baris yang nantinya menjadi validation set di setiap fold. Dari 2.000 kolom acak, selalu ada beberapa yang kebetulan sedikit berbeda antara kedua label di 147 baris itu. Pemilihan menemukan kebetulan itu, dan cross-validation sesudahnya mengukurnya di baris-baris yang sama. Pemilihan fitur adalah langkah yang belajar dari label, sehingga ia harus ikut diulang di setiap fold.',
      ),
      code(
        'python',
        `
        jujur = cross_val_score(make_pipeline(SelectKBest(f_classif, k=10), LogisticRegression()), X_acak, y_acak, cv=5, scoring="roc_auc")
        jujur.round(2), jujur.mean().round(3)
        `,
      ),
      code('text', `(array([0.61, 0.69, 0.69, 0.39, 0.58]), np.float64(0.59))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Kini `SelectKBest` berada di dalam pipeline, sehingga di setiap fold ia hanya melihat baris untuk melatih. AUC rata-ratanya 0,59, dengan fold antara 0,39 dan 0,69. Angka 0,59 masih di atas 0,5, dan Dimas ingin tahu apakah itu kebetulan. Ia mengulang percobaannya dengan lima seed lain.',
      ),
      code(
        'python',
        `
        baris = []
        for seed in range(1, 6):
            rng = np.random.default_rng(seed)
            X_s = rng.normal(size=(147, 2000))
            y_s = rng.integers(0, 2, 147)
            luar = cross_val_score(LogisticRegression(), SelectKBest(f_classif, k=10).fit_transform(X_s, y_s), y_s, cv=5, scoring="roc_auc").mean()
            dalam = cross_val_score(make_pipeline(SelectKBest(f_classif, k=10), LogisticRegression()), X_s, y_s, cv=5, scoring="roc_auc").mean()
            baris.append({"seed": seed, "di_luar": round(luar, 3), "di_dalam": round(dalam, 3)})
        pd.DataFrame(baris)
        `,
      ),
      code(
        'text',
        `
           seed  di_luar  di_dalam
        0     1    0.822     0.387
        1     2    0.851     0.606
        2     3    0.857     0.562
        3     4    0.842     0.419
        4     5    0.881     0.483
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Pemilihan di luar cross-validation selalu memberi 0,82 sampai 0,88, angka yang akan membuat siapa pun percaya modelnya bagus. Di dalam pipeline, angkanya naik turun di sekitar 0,5, dari 0,387 sampai 0,606, seperti yang seharusnya untuk data tanpa pola. Dengan hanya 147 baris, satu percobaan bisa jatuh cukup jauh dari 0,5 karena kebetulan, sehingga 0,59 tadi bukan tanda adanya pola.',
      ),
      p(
        'Hal yang sama berlaku untuk setiap langkah yang di-fit, `StandardScaler` di sub-bab 3.1, `OneHotEncoder`, pengisian nilai kosong dengan rata-rata, atau langkah apa pun yang belajar dari data. Dampaknya berbeda-beda, dari tidak berpengaruh sama sekali pada tebakan regresi linear untuk `StandardScaler` sampai sebesar ini untuk feature selection. Aturannya tetap satu. Semua langkah yang belajar dari data masuk ke pipeline, sehingga cross-validation mengulangnya di setiap fold.',
      ),

      h2('3. Data leakage yang lolos di Bab 2'),
      p(
        'Saat menyiapkan sub-bab ini, Dimas memeriksa ulang desain Bab 2 dengan pertanyaan yang sama, kapan setiap angka diketahui. Model churn dilatih dengan snapshot 31 Maret dan diuji dengan snapshot 30 April. Fiturnya bersih, semuanya dihitung sampai cut-off date. Tetapi labelnya tidak. Label snapshot 31 Maret adalah apakah member datang dalam 61 hari sesudahnya, sampai 31 Mei. Pada 30 April, saat Bu Rina ingin mengirim voucher, kunjungan bulan Mei belum terjadi. Model itu baru bisa dilatih sesudah 31 Mei.',
      ),
      p(
        'Snapshot yang benar-benar tersedia pada 30 April adalah snapshot yang label window-nya selesai paling lambat 30 April, yaitu cut-off date 28 Februari. Dimas membandingkan keduanya.',
      ),
      code(
        'python',
        `
        from sklearn.metrics import roc_auc_score
        df["total"] = df["jumlah"] * df["harga"]
        struk = df[df["id_member"].notna()].groupby("no_struk").agg(tanggal=("tanggal", "first"), id_member=("id_member", "first"), total=("total", "sum"))
        def potret(batas, panjang=61):
            batas = pd.Timestamp(batas)
            lalu = struk[struk["tanggal"] <= batas]
            nanti = struk[(struk["tanggal"] > batas) & (struk["tanggal"] <= batas + pd.Timedelta(days=panjang))]
            f = lalu.groupby("id_member").agg(kunjungan=("tanggal", "count"), belanja=("total", "sum"), terakhir=("tanggal", "max"), pertama=("tanggal", "min"))
            f["hari_sejak_terakhir"] = (batas - f["terakhir"]).dt.days
            f["umur_hari"] = (batas - f["pertama"]).dt.days
            f["kunjungan_per_minggu"] = (f["kunjungan"] / ((f["umur_hari"] + 1) / 7)).round(2)
            f["berhenti"] = (~f.index.isin(nanti["id_member"])).astype(int)
            return f.drop(columns=["terakhir", "pertama"])
        fitur_churn = ["kunjungan", "belanja", "hari_sejak_terakhir", "umur_hari", "kunjungan_per_minggu"]
        churn_uji = potret("2026-04-30")
        baris = []
        for batas in ["2026-02-28", "2026-03-31"]:
            churn_latih = potret(batas)
            pipe_churn = make_pipeline(StandardScaler(), LogisticRegression()).fit(churn_latih[fitur_churn], churn_latih["berhenti"])
            peluang = pipe_churn.predict_proba(churn_uji[fitur_churn])[:, 1]
            baris.append({
                "snapshot": batas,
                "label_sampai": (pd.Timestamp(batas) + pd.Timedelta(days=61)).date(),
                "member": len(churn_latih),
                "berhenti": churn_latih["berhenti"].sum(),
                "auc_uji": round(roc_auc_score(churn_uji["berhenti"], peluang), 3),
                "tertangkap_60": churn_uji.assign(p=peluang).nlargest(60, "p")["berhenti"].sum(),
            })
        pd.DataFrame(baris)
        `,
      ),
      code(
        'text',
        `
             snapshot label_sampai  member  berhenti  auc_uji  tertangkap_60
        0  2026-02-28   2026-04-30      90         8    0.867             31
        1  2026-03-31   2026-05-31     147        24    0.868             31
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Fungsi `potret` sama dengan Bab 2, dan model churn memakai pipeline dari sub-bab 3.2. Untuk setiap training snapshot, perulangan mencatat sampai kapan labelnya, banyaknya member dan yang berhenti, AUC di snapshot 30 April, dan banyaknya member berhenti di antara 60 peluang tertinggi, anggaran voucher dari sub-bab 2.4. `nlargest` dari kategori Python untuk Data mengambil 60 baris dengan peluang terbesar.',
      ),
      p(
        'Snapshot 28 Februari labelnya selesai tepat 30 April, sehingga benar-benar bisa dipakai pada hari itu. Ia hanya berisi 90 member dan 8 yang berhenti, jauh lebih sedikit dari 147 dan 24, karena program member baru berjalan dua bulan. Hasilnya hampir sama, AUC 0,867 dibanding 0,868, dan 31 member yang berhenti tertangkap oleh 60 voucher di keduanya. Angka 31 ini dari model yang distandardisasi, sedangkan 30 di sub-bab 2.4 dari model dengan belanja dalam ribu rupiah.',
      ),
      p(
        'Jadi desain Bab 2 memang mengandung data leakage, label yang memakai bulan Mei untuk sebuah keputusan tanggal 30 April. Di data ini dampaknya hampir nol, dan angka-angka Bab 2 tetap bisa dipakai. Tetapi tidak ada jaminan dampaknya selalu kecil. Bila di bulan Mei terjadi sesuatu yang mengubah kebiasaan member, misalnya promo besar, label training snapshot dan label test snapshot sama-sama terpengaruh, dan model terlihat lebih baik dari yang bisa dicapai pada 30 April. Data leakage ini tidak terlihat dari angka apa pun. Ia hanya terlihat dari tanggal.',
      ),

      h2('4. Pertanyaan pemeriksa'),
      p(
        'Ketiga bentuk tadi tertangkap dengan pertanyaan, bukan dengan alat. Dimas menempelkan daftar ini di dokumen proyek dan memeriksanya setiap kali ada fitur atau langkah baru.',
      ),
      table(
        ['Pertanyaan', 'Bila jawabannya buruk', 'Contoh di Kopi Pagi'],
        [
          [
            'Kapan nilai fitur ini diketahui, dibanding saat tebakan dibutuhkan?',
            'Target leakage. Ganti dengan versi yang sudah diketahui, misalnya nilai dua minggu sebelumnya',
            'Item terjual hari itu, 2,73 menjadi terlihat seperti kemajuan',
          ],
          [
            'Apakah fitur ini dihitung dari target, atau dari data sesudah cut-off date?',
            'Target leakage. Hitung ulang dari data sampai cut-off date saja',
            'Hari sejak kunjungan terakhir sampai 30 Juni di sub-bab 2.1',
          ],
          [
            'Apakah ada langkah yang di-fit di luar pipeline?',
            'Train-test contamination. Pindahkan langkah itu ke dalam pipeline',
            'Feature selection di luar cross-validation, AUC 0,82 sampai 0,88 pada data acak',
          ],
          [
            'Apakah cara membagi menghormati waktu?',
            'Model belajar dari masa depan. Pakai `TimeSeriesSplit`',
            'KFold acak 4,75 dibanding 5,32 di sub-bab 3.3',
          ],
          [
            'Kapan label training set selesai, dibanding tanggal keputusan?',
            'Label memakai masa depan. Pakai snapshot yang label window-nya sudah selesai',
            'Snapshot 31 Maret dengan label sampai 31 Mei',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Model struk harian memakai hujan dan suhu yang sebenarnya terjadi, padahal saat jadwal disusun hari Jumat, yang tersedia hanya prakiraan cuaca. Ini juga data leakage, yang sudah disebut di batas model Bab 1. Tebak dulu, seberapa besar cuaca membantu? Bila ketiga kolom cuaca dikeluarkan, berapa MAE `TimeSeriesSplit`, dibanding 5,32?',
      ),
      code(
        'python',
        `
        tanpa_cuaca = Pipeline([
            ("siapkan", ColumnTransformer([
                ("angka", StandardScaler(), ["hari_ke"]),
                ("kategori", OneHotEncoder(sparse_output=False), ["hari", "cabang"]),
            ], remainder="passthrough")),
            ("model", LinearRegression()),
        ])
        fitur_tanpa_cuaca = ["hari_ke", "hari", "gajian", "cabang"]
        mae_tc = -cross_val_score(tanpa_cuaca, X_latih[fitur_tanpa_cuaca], y_latih, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error")
        mae_tc.mean().round(2)
        `,
      ),
      code('text', `np.float64(5.41)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tanpa cuaca sama sekali, MAE 5,41, hanya 0,09 struk lebih buruk dari 5,32. Cuaca yang sebenarnya hanya sedikit membantu model ini, sehingga leakage-nya kecil. Seberapa baik model bila diberi prakiraan sungguhan belum bisa diukur, karena data prakiraan tidak ada. Bandingkan dengan item terjual, yang memotong kesalahan menjadi separuh. Besarnya data leakage bisa diukur dengan cara ini, membandingkan model dengan dan tanpa fitur yang dicurigai.',
      ),

      h2('Rangkuman'),
      ul(
        'Data leakage adalah keterangan yang dipakai model padahal tidak tersedia saat model dipakai, dan membuat angkanya terlalu bagus.',
        'Target leakage tidak tertangkap test set. Item terjual memberi 2,73 di cross-validation dan 2,44 di test set, keduanya palsu.',
        'Langkah yang belajar dari label, seperti `SelectKBest`, harus berada di dalam pipeline. Di luar, data acak murni mendapat AUC 0,82 sampai 0,88.',
        'Label juga bisa bocor. Snapshot 31 Maret memakai kunjungan sampai 31 Mei untuk keputusan 30 April. Di data ini dampaknya hampir nol, 0,867 dan 0,868.',
        'Data leakage ditemukan dengan pertanyaan kapan setiap angka diketahui, lalu diukur dengan membandingkan model dengan dan tanpa bagian yang dicurigai.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rafi tidak jadi mengirim pesannya. Bersama Dimas, ia mengganti item terjual hari itu dengan item terjual pada hari yang sama dua minggu sebelumnya, angka yang sudah ada di kasir setiap Jumat, dan mencatat pengukurannya sebagai pekerjaan berikutnya. Untuk model churn, Dimas menambahkan satu baris di laporan Bab 2. Model dilatih dengan snapshot 31 Maret yang labelnya baru lengkap 31 Mei. Untuk pemakaian sungguhan, training snapshot selalu dipilih yang label window-nya sudah selesai pada tanggal keputusan, dan di data ini perbedaannya terbukti hampir nol.',
      ),
      steps(
        {
          title: 'Tulis tanggal keputusan',
          body: 'Kapan tebakan dibutuhkan, misalnya Jumat untuk jadwal tujuh hari ke depan, atau 30 April untuk voucher.',
        },
        {
          title: 'Periksa setiap fitur',
          body: 'Apakah nilainya sudah diketahui pada tanggal keputusan itu.',
        },
        {
          title: 'Periksa label',
          body: 'Apakah label window training set sudah selesai pada tanggal keputusan.',
        },
        {
          title: 'Masukkan semua langkah yang di-fit ke pipeline',
          body: 'Scaler, encoder, pengisian nilai kosong, dan feature selection.',
        },
        {
          title: 'Ukur yang mencurigakan',
          body: 'Bandingkan cross-validation dengan dan tanpa fitur atau langkah itu.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`UserWarning: k=10 is greater than n_features=5. All the features will be returned.`',
            '`k` di `SelectKBest` lebih besar dari banyaknya kolom, sehingga semua fitur dikembalikan dan tidak ada yang dibuang',
            'Pakai `k` yang lebih kecil dari banyaknya fitur, atau tidak memakai feature selection',
          ],
          [
            'Tidak ada error, satu fitur baru memotong kesalahan menjadi separuh',
            'Fitur itu baru diketahui setelah targetnya terjadi',
            'Tanyakan kapan nilainya diketahui, lalu ganti dengan versi yang sudah tersedia',
          ],
          [
            'Tidak ada error, test set ikut membaik bersama cross-validation',
            'Fitur yang bocor juga ada di test set, sehingga test set tidak bisa menangkapnya',
            'Periksa ketersediaan fitur, bukan hanya angka test set',
          ],
          [
            'Tidak ada error, AUC cross-validation jauh di atas 0,5 pada data yang seharusnya sulit',
            'Feature selection atau langkah lain di-fit dengan seluruh data sebelum cross-validation',
            'Masukkan langkah itu ke pipeline',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Percaya test set akan menangkap semua masalah',
            'Test set adalah data yang belum pernah dilihat',
            'Item terjual memberi 2,44 di test set, karena fitur yang bocor ikut ada di sana',
          ],
          [
            'Memilih fitur dengan seluruh data, baru cross-validation',
            'Pemilihan fitur terasa seperti persiapan, bukan pelatihan',
            'Data acak murni mendapat AUC 0,82 sampai 0,88',
          ],
          [
            'Menganggap data leakage selalu terlihat dari angka yang terlalu bagus',
            'Data leakage item terjual memang dramatis',
            'Label snapshot 31 Maret bocor tanpa mengubah angka, 0,867 dan 0,868. Hanya tanggalnya yang memperlihatkan',
          ],
          [
            'Membuang semua fitur yang mencurigakan',
            'Lebih aman tanpa risiko',
            'Cuaca hanya bocor sedikit, 5,41 dan 5,32. Ukur dulu, lalu putuskan',
          ],
        ],
      ),

      references(
        {
          label: 'Common pitfalls and recommended practices',
          href: 'https://scikit-learn.org/stable/common_pitfalls.html',
          source: 'scikit-learn',
          note: 'Bagian data leakage, termasuk feature selection di luar pipeline',
        },
        {
          label: 'sklearn.feature_selection.SelectKBest',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.feature_selection.SelectKBest.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.feature_selection.f_classif',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.feature_selection.f_classif.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),
  written(
    'hyperparameter-tuning',
    'Hyperparameter Tuning',
    18,
    'Memilih pengaturan model seperti max_depth tanpa menyentuh test set, dengan GridSearchCV yang mencoba setiap pilihan lewat cross-validation di training set, membaca cv_results_, memakai model terpilih yang sudah dilatih ulang, lalu melihat kenapa memilih dari test set memberi angka yang terlalu bagus.',
    [
      p(
        'Di sub-bab 1.6, Dimas melatih decision tree dengan berbagai kedalaman dan melihat kesalahannya di test set. Kedalaman 5 terbaik, 6,24 struk. Rafi bertanya kenapa tidak memakai kedalaman 5 saja, dan Dimas menjawab bahwa kedalaman itu dipilih dengan melihat test set, sehingga angka 6,24 bukan lagi perkiraan yang jujur. Bab 3 dijanjikan memberi caranya.',
      ),
      p(
        'Semua bahannya kini sudah ada. Pipeline dari sub-bab 3.2 menyatukan preprocessing dan model, nama `model__max_depth` menyebut pengaturan di dalamnya, dan `TimeSeriesSplit` dari sub-bab 3.3 mengukur dengan jujur di dalam training set. Yang tersisa adalah alat yang mencoba setiap pilihan secara otomatis.',
      ),

      terms(
        {
          term: 'hyperparameter tuning',
          meaning:
            'Memilih nilai hyperparameter, pengaturan yang ditentukan manusia sebelum `fit` seperti `max_depth`, dengan mencoba beberapa nilai dan mengukur hasilnya. Pengukurannya harus memakai cross-validation di training set, bukan test set.',
        },
        {
          term: 'GridSearchCV',
          meaning:
            'Alat scikit-learn yang mencoba setiap kombinasi nilai dari daftar yang diberikan, mengukur masing-masing dengan cross-validation, lalu memilih yang skornya terbaik. Grid berarti kisi, semua kombinasi dari semua daftar. CV berarti cross-validation.',
        },
        {
          term: 'param_grid',
          meaning:
            'Argumen kedua `GridSearchCV`, sebuah dictionary yang kuncinya nama hyperparameter dan isinya daftar nilai yang dicoba. Untuk pipeline, nama kuncinya memakai pola `nama__parameter` dari sub-bab 3.2.',
        },
        {
          term: 'best_params_ dan best_score_',
          meaning:
            'Hasil `GridSearchCV` setelah `fit`. `best_params_` berisi kombinasi terpilih, dan `best_score_` rata-rata skor cross-validation-nya, masih bertanda negatif bila `scoring` memakai awalan `neg_`.',
        },
        {
          term: 'cv_results_',
          meaning:
            'Dictionary berisi hasil setiap kombinasi, termasuk rata-rata skor di `mean_test_score`, sebarannya di `std_test_score`, dan peringkatnya di `rank_test_score`. Kata test di nama kolom ini berarti validation set di setiap fold, bukan test set.',
        },
        {
          term: 'refit',
          meaning:
            'Langkah terakhir `GridSearchCV`, bawaannya aktif. Setelah kombinasi terbaik dipilih, model dilatih ulang dengan seluruh training set memakai kombinasi itu, dan hasilnya disimpan di `best_estimator_`.',
        },
      ),

      h2('1. Mencoba setiap kedalaman dengan cross-validation'),
      code(
        'python',
        `
        import pandas as pd
        from sklearn.preprocessing import StandardScaler, OneHotEncoder
        from sklearn.compose import ColumnTransformer
        from sklearn.pipeline import Pipeline
        from sklearn.linear_model import LinearRegression
        from sklearn.metrics import mean_absolute_error
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        data = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        data = data.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one").drop(columns="kota")
        data["hari_ke"] = (data["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        data["hari"] = data["tanggal"].dt.day_of_week
        data["gajian"] = ((data["tanggal"].dt.day >= 25) | (data["tanggal"].dt.day <= 2)).astype(int)
        data["hujan_lebat"] = (data["hujan_mm"] > 20).astype(int)
        fitur = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c", "cabang"]
        latih = data["tanggal"] < "2026-05-01"
        X_latih, X_uji = data.loc[latih, fitur], data.loc[~latih, fitur]
        y_latih, y_uji = data.loc[latih, "struk"], data.loc[~latih, "struk"]
        preprocessor = ColumnTransformer([
            ("angka", StandardScaler(), ["hari_ke", "hujan_mm", "suhu_c"]),
            ("kategori", OneHotEncoder(sparse_output=False), ["hari", "cabang"]),
        ], remainder="passthrough")
        from sklearn.tree import DecisionTreeRegressor
        from sklearn.model_selection import GridSearchCV, TimeSeriesSplit
        pipe_pohon = Pipeline([("siapkan", preprocessor), ("model", DecisionTreeRegressor(random_state=0))])
        grid = GridSearchCV(pipe_pohon, {"model__max_depth": [2, 3, 4, 5, 6, 8, None]}, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error")
        grid.fit(X_latih, y_latih)
        grid.best_params_, round(-grid.best_score_, 2)
        `,
      ),
      code('text', `({'model__max_depth': 3}, np.float64(6.61))`, {
        caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Persiapannya sama dengan sub-bab 3.3, dan `pipe_pohon` adalah pipeline yang sama dengan model decision tree dari sub-bab 1.6. `GridSearchCV` menerima tiga hal utama, pipeline-nya, daftar nilai yang dicoba, dan cara membagi. `{"model__max_depth": [2, 3, 4, 5, 6, 8, None]}` berarti coba tujuh kedalaman, dengan `None` berarti tanpa batas.',
      ),
      p(
        'Satu `fit` menjalankan banyak pekerjaan. Untuk setiap kedalaman, pipeline dilatih dan diukur di lima fold `TimeSeriesSplit`, sehingga totalnya 35 kali melatih, lalu sekali lagi untuk refit. Kedalaman 3 terpilih, dengan MAE cross-validation rata-rata 6,61 struk. `best_score_` bertanda negatif seperti `cross_val_score`, sehingga dibalik dulu.',
      ),

      h2('2. Membaca semua hasil'),
      code(
        'python',
        `
        hasil = pd.DataFrame(grid.cv_results_)
        tabel = pd.DataFrame({
            "max_depth": hasil["param_model__max_depth"],
            "mae_cv": (-hasil["mean_test_score"]).round(2),
            "std_cv": hasil["std_test_score"].round(2),
            "peringkat": hasil["rank_test_score"],
        })
        tabel
        `,
      ),
      code(
        'text',
        `
          max_depth  mae_cv  std_cv  peringkat
        0         2    6.99    0.85          3
        1         3    6.61    0.44          1
        2         4    6.77    0.55          2
        3         5    7.25    0.58          4
        4         6    7.86    0.71          5
        5         8    7.93    0.73          6
        6      None    8.26    0.62          7
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`cv_results_` berisi banyak kolom, dan empat yang terpenting diambil ke tabel yang lebih ringkas. `param_model__max_depth` adalah nilai yang dicoba, `mean_test_score` dan `std_test_score` rata-rata dan standard deviation skor di kelima fold, dan `rank_test_score` peringkatnya. Ingat, kata test di nama kolom itu berarti validation set di setiap fold.',
      ),
      p(
        'Polanya sama dengan sub-bab 1.6. Kedalaman 2 terlalu sederhana, 6,99. Kedalaman 3 terbaik, 6,61, lalu kesalahan naik terus sampai 8,26 untuk decision tree tanpa batas yang menghafal. Kedalaman 4 hanya 0,16 lebih buruk dari kedalaman 3, lebih kecil dari standard deviation antar fold keduanya, 0,44 dan 0,55. Keduanya pilihan yang wajar, dan `GridSearchCV` memilih yang rata-ratanya terkecil.',
      ),

      h2('3. Satu kali ke test set'),
      code(
        'python',
        `
        round(mean_absolute_error(y_uji, grid.predict(X_uji)), 2), grid.best_estimator_["model"].get_depth()
        `,
      ),
      code('text', `(6.66, 3)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Karena refit aktif, `grid` sendiri bisa langsung menebak. `grid.predict` memakai `best_estimator_`, pipeline dengan kedalaman 3 yang dilatih ulang dengan seluruh 360 baris training set. `get_depth` dari sub-bab 1.6 memastikan kedalamannya 3. Di test set, MAE-nya 6,66, sangat dekat dengan perkiraan cross-validation 6,61. Angka 6,66 adalah perkiraan jujur, karena tidak ada satu keputusan pun yang dibuat dengan melihat Mei dan Juni.',
      ),

      h2('4. Kenapa tidak memilih dari test set'),
      p(
        'Untuk pelajaran ini saja, Dimas mengukur ketujuh kedalaman di test set, cara yang dipakai sub-bab 1.6.',
      ),
      code(
        'python',
        `
        uji_per_depth = []
        for d in [2, 3, 4, 5, 6, 8, None]:
            m = Pipeline([("siapkan", preprocessor), ("model", DecisionTreeRegressor(max_depth=d, random_state=0))]).fit(X_latih, y_latih)
            uji_per_depth.append(round(mean_absolute_error(y_uji, m.predict(X_uji)), 2))
        tabel["mae_uji"] = uji_per_depth
        tabel
        `,
      ),
      code(
        'text',
        `
          max_depth  mae_cv  std_cv  peringkat  mae_uji
        0         2    6.99    0.85          3     7.23
        1         3    6.61    0.44          1     6.66
        2         4    6.77    0.55          2     6.49
        3         5    7.25    0.58          4     6.21
        4         6    7.86    0.71          5     6.75
        5         8    7.93    0.73          6     6.98
        6      None    8.26    0.62          7     6.81
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Test set kembali memilih kedalaman 5, kini 6,21, karena kolom kategorinya tidak lagi dibuang. Cross-validation menaruh kedalaman yang sama di peringkat 4, dengan 7,25. Gambar berikut menaruh kedua garis berdampingan.',
      ),
      code(
        'python',
        `
        import matplotlib.pyplot as plt
        plt.style.use("petroff8")
        fig, ax = plt.subplots(figsize=(7, 4))
        label_x = ["2", "3", "4", "5", "6", "8", "tanpa\\nbatas"]
        ax.plot(label_x, tabel["mae_cv"], marker="o", label="cross-validation, training set")
        ax.plot(label_x, tabel["mae_uji"], marker="s", linestyle="--", label="test set, hanya untuk pelajaran")
        ax.annotate("dipilih GridSearchCV", xy=(1, tabel["mae_cv"][1]), xytext=(1.25, 7.45), arrowprops={"arrowstyle": "->"})
        ax.annotate("terkecil di test set", xy=(3, tabel["mae_uji"][3]), xytext=(3.4, 5.92), arrowprops={"arrowstyle": "->"})
        ax.set_ylim(5.8, 8.6)
        ax.set_xlabel("max_depth")
        ax.set_ylabel("MAE, struk per hari")
        ax.legend(loc="upper left")
        fig.tight_layout()
        `,
      ),
      image(
        '/images/data-science/ml/3-5-kedalaman.png',
        'Grafik garis MAE terhadap max_depth 2, 3, 4, 5, 6, 8, dan tanpa batas. Garis biru bertitik bulat, cross-validation di training set, turun dari 6,99 ke titik terendah 6,61 di kedalaman 3 yang diberi panah bertuliskan dipilih GridSearchCV, lalu naik terus sampai 8,26. Garis oranye putus-putus bertitik kotak, test set yang hanya untuk pelajaran, turun dari 7,23 ke titik terendah 6,21 di kedalaman 5 yang diberi panah bertuliskan terkecil di test set, lalu naik ke sekitar 6,8 sampai 7. Di kedalaman 3 kedua garis hampir bertemu, 6,61 dan 6,66.',
        690,
        390,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        '`annotate` menulis teks dengan panah ke satu titik. `xy` adalah titik yang ditunjuk, dengan posisi mendatar berupa urutan label, 0 untuk kedalaman 2, dan `xytext` letak tulisannya. `"\\n"` di label terakhir memecah tulisan menjadi dua baris.',
      ),
      p(
        'Kenapa 6,21 tidak bisa dipercaya? Ada tujuh angka di garis oranye, dan setiap angka mengandung sedikit keberuntungan, hari-hari Mei dan Juni yang kebetulan cocok atau tidak cocok dengan aturan decision tree tertentu. Memilih yang terkecil dari tujuh angka sama dengan memilih yang paling beruntung. Angka terpilih cenderung lebih bagus dari yang akan terjadi di bulan berikutnya. Kedalaman 5 mungkin memang lebih cocok untuk Mei dan Juni, tetapi tidak ada cara mengetahuinya tanpa data baru, dan pada akhir April, saat model dibuat, tidak ada yang bisa memilih kedalaman 5 dari data yang tersedia.',
      ),
      callout(
        'info',
        'Apa yang sebenarnya dipelajari dari sub-bab ini',
        'Pilihan terbaik bukan selalu yang paling bagus di test set. Yang dicari adalah pilihan yang dibuat hanya dengan data yang tersedia saat itu, ditambah satu angka jujur tentang seberapa baik ia akan bekerja. `GridSearchCV` dengan `TimeSeriesSplit` memberi keduanya, kedalaman 3 dan perkiraan 6,61 yang ternyata meleset hanya 0,05.',
      ),

      h2('5. Lebih dari satu hyperparameter'),
      code(
        'python',
        `
        grid2 = GridSearchCV(pipe_pohon, {"model__max_depth": [3, 4, 5, 6], "model__min_samples_leaf": [1, 5, 10, 20]}, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error")
        grid2.fit(X_latih, y_latih)
        len(grid2.cv_results_["params"]), grid2.best_params_, round(-grid2.best_score_, 2), round(mean_absolute_error(y_uji, grid2.predict(X_uji)), 2)
        `,
      ),
      code(
        'text',
        `
        (16,
         {'model__max_depth': 3, 'model__min_samples_leaf': 5},
         np.float64(6.45),
         6.66)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`min_samples_leaf` adalah banyaknya baris paling sedikit di setiap daun, pengaturan lain yang mencegah decision tree menghafal. Empat nilai kedalaman dan empat nilai `min_samples_leaf` menjadi 16 kombinasi, dan dengan lima fold, 80 kali melatih. Banyaknya kombinasi dikalikan, sehingga grid membesar dengan cepat. Untuk daftar yang sangat besar, scikit-learn menyediakan `RandomizedSearchCV`, yang hanya mencoba sebagian kombinasi secara acak.',
      ),
      p(
        'Yang menarik ada di dua angka terakhir. MAE cross-validation turun dari 6,61 menjadi 6,45, tetapi test set tetap 6,66. Sebagian penurunan itu mungkin memang perbaikan dari `min_samples_leaf`, sebagian lagi keberuntungan, karena makin banyak kombinasi yang dicoba, makin besar peluang satu kombinasi kebetulan cocok dengan kelima fold. Satu angka test set tidak bisa memisahkan keduanya. Karena itu `best_score_` dibaca sebagai sedikit optimis, dan test set tetap dibutuhkan untuk ukuran terakhir.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu. Bila `GridSearchCV` memakai KFold acak dari sub-bab 3.3, kedalaman mana yang terpilih, dan seberapa jauh perkiraannya dari test set?',
      ),
      code(
        'python',
        `
        from sklearn.model_selection import KFold
        grid_acak = GridSearchCV(pipe_pohon, {"model__max_depth": [2, 3, 4, 5, 6, 8, None]}, cv=KFold(5, shuffle=True, random_state=0), scoring="neg_mean_absolute_error")
        grid_acak.fit(X_latih, y_latih)
        grid_acak.best_params_, round(-grid_acak.best_score_, 2), round(mean_absolute_error(y_uji, grid_acak.predict(X_uji)), 2)
        `,
      ),
      code('text', `({'model__max_depth': 4}, np.float64(5.56), 6.49)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Hasilnya tidak sesuai dugaan yang paling mudah. KFold acak memilih kedalaman 4, dan di test set kedalaman 4 justru sedikit lebih baik, 6,49, dari pilihan `TimeSeriesSplit`, 6,66. Tetapi lihat perkiraannya. KFold acak menjanjikan 5,56, meleset hampir satu struk dari kenyataan, sedangkan `TimeSeriesSplit` menjanjikan 6,61 dan meleset 0,05. Pilihan antara kedalaman 3 dan 4 memang tipis, seperti terlihat di bagian 2, sehingga keduanya bisa menang di test set. Yang membedakan kedua cara adalah kejujuran angkanya. Jadwal pegawai yang disusun dengan janji 5,56 akan menyiapkan cadangan pegawai yang terlalu tipis.',
      ),

      h2('Rangkuman'),
      ul(
        '`GridSearchCV` mencoba setiap kombinasi hyperparameter dengan cross-validation di training set dan memilih yang terbaik.',
        'Untuk pipeline, nama di `param_grid` memakai pola `nama__parameter`, misalnya `model__max_depth`.',
        '`cv_results_` memperlihatkan semua kombinasi. Kata test di sana berarti validation set di setiap fold.',
        'Refit melatih ulang kombinasi terbaik dengan seluruh training set, sehingga `grid.predict` langsung memakai model terpilih.',
        'Kedalaman 3 terpilih dengan perkiraan 6,61, dan test set memberi 6,66. Memilih dari test set memberi 6,21 yang tidak jujur.',
        'Makin banyak kombinasi, makin optimis `best_score_`. Test set tetap untuk ukuran terakhir.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rafi bertanya lagi soal kedalaman 5, yang terlihat terbaik di grafik. Dimas menjawab dengan tabel bagian 4. Kedalaman 5 terbaik di Mei dan Juni, tetapi peringkat 4 di semua yang diketahui sampai akhir April, dan tidak ada yang bisa memilihnya pada akhir April. Untuk laporan, ia menulis decision tree kedalaman 3, dipilih dengan `GridSearchCV` dan `TimeSeriesSplit`, kesalahan sekitar 6,6 struk sehari. Sub-bab 3.6 memutuskan apakah decision tree ini atau regresi linear yang dipakai.',
      ),
      steps(
        {
          title: 'Bungkus preprocessing dan model dalam pipeline',
          body: 'Supaya setiap kombinasi dan setiap fold mengulang preprocessing dengan benar.',
        },
        {
          title: 'Tulis param_grid dengan nama langkah',
          body: 'Mulai dari sedikit nilai yang masuk akal, misalnya beberapa kedalaman.',
        },
        {
          title: 'Pilih cara membagi yang jujur',
          body: '`TimeSeriesSplit` untuk data berurutan waktu.',
        },
        {
          title: 'Baca cv_results_, bukan hanya pemenangnya',
          body: 'Bandingkan selisih antar kombinasi dengan standard deviation antar fold.',
        },
        {
          title: 'Ukur model terpilih di test set satu kali',
          body: 'Lewat `grid.predict`, lalu laporkan angka itu.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: Invalid parameter 'max_depth' for estimator Pipeline(...)`, diakhiri `Valid parameters are: ['memory', 'steps', 'transform_input', 'verbose'].`",
            'Nama di `param_grid` tidak menyebut nama langkahnya',
            '`{"model__max_depth": [...]}`',
          ],
          [
            "`AttributeError: 'GridSearchCV' object has no attribute 'best_estimator_'`",
            '`GridSearchCV` belum di-fit',
            'Panggil `grid.fit(X_latih, y_latih)` dulu',
          ],
          [
            '`FitFailedWarning: 5 fits failed out of a total of 15.` dengan `InvalidParameterError` tentang `max_depth` yang `Got 0 instead.`',
            'Ada nilai yang tidak sah di daftar, misalnya kedalaman 0. Kombinasi itu mendapat skor `nan`, sisanya tetap jalan',
            'Buang nilai yang tidak sah. `error_score="raise"` membuat kesalahan seperti ini langsung berhenti',
          ],
          [
            'Tidak ada error, `best_score_` negatif',
            'Aturan `neg_` dari `scoring`',
            'Balik tandanya, `-grid.best_score_`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memilih hyperparameter dari test set',
            'Test set adalah ukuran yang paling dipercaya',
            'Kedalaman 5 menang di test set dengan 6,21, padahal peringkat 4 di cross-validation. Angka 6,21 tidak lagi jujur',
          ],
          [
            'Melaporkan `best_score_` sebagai kesalahan bulan depan',
            'Angkanya dari cross-validation yang jujur',
            'Dengan 16 kombinasi, `best_score_` 6,45 sedangkan test set 6,66',
          ],
          [
            'Memperbesar grid terus sampai `best_score_` membaik',
            'Lebih banyak pilihan, lebih baik',
            'Waktu melatih berlipat dan `best_score_` makin optimis',
          ],
          [
            'Memakai KFold acak karena pilihannya ternyata bagus di test set',
            'Kedalaman 4 memberi 6,49',
            'Perkiraannya 5,56, meleset hampir satu struk. Pilihannya kebetulan bagus, angkanya tidak jujur',
          ],
        ],
      ),

      references(
        {
          label: 'Tuning the hyper-parameters of an estimator',
          href: 'https://scikit-learn.org/stable/modules/grid_search.html',
          source: 'scikit-learn',
          note: 'GridSearchCV, RandomizedSearchCV, dan nama parameter pipeline',
        },
        {
          label: 'sklearn.model_selection.GridSearchCV',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html',
          source: 'scikit-learn',
          note: 'Argumen refit, error_score, dan isi cv_results_',
        },
        {
          label: 'sklearn.model_selection.RandomizedSearchCV',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.RandomizedSearchCV.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),
  written(
    'memilih-model',
    'Memilih Model dan Melaporkannya',
    19,
    'Menutup alur kerja yang jujur, membandingkan baseline, regresi linear, dan decision tree di fold yang sama, memakai nested cross-validation untuk model yang di-tuning, membuka test set satu kali, membaca kesalahannya per bulan, lalu melatih model final dengan seluruh data dan menuliskan laporan yang bisa dipertanggungjawabkan.',
    [
      p(
        'Bu Rina tidak perlu tahu apa itu pipeline atau fold. Ia butuh dua hal, satu model untuk menyusun jadwal Juli, dan satu angka jujur tentang seberapa jauh model itu bisa meleset. Sub-bab 3.1 sampai 3.5 menyiapkan semua alatnya. Sub-bab ini memakainya berurutan dari awal sampai akhir, sekali jalan, seperti di proyek sungguhan.',
      ),
      p(
        'Urutannya tidak boleh ditukar. Kandidat dibandingkan dengan cross-validation di training set, satu dipilih, test set dibuka satu kali untuk model terpilih, kesalahannya diperiksa lebih dalam, lalu model final dilatih dengan seluruh data. Setiap langkah yang ditukar membuka celah untuk data leakage dari sub-bab 3.4.',
      ),

      terms(
        {
          term: 'baseline',
          meaning:
            'Model paling sederhana yang menjadi patokan, misalnya `DummyRegressor` yang selalu menebak rata-rata training set. Model yang tidak jauh lebih baik dari baseline tidak layak dipakai, betapa pun rumitnya.',
        },
        {
          term: 'nested cross-validation',
          meaning:
            'Cross-validation berlapis dua. Lapisan dalam, misalnya `GridSearchCV`, memilih hyperparameter. Lapisan luar mengukur seluruh proses memilih itu di fold yang tidak pernah dilihat lapisan dalam. Dipakai untuk mengukur model yang di-tuning dengan jujur.',
        },
        {
          term: 'cross_validate',
          meaning:
            'Saudara `cross_val_score` yang mengembalikan dictionary berisi skor dan keterangan lain. Dengan `return_estimator=True`, ia juga menyimpan model yang dilatih di setiap fold, sehingga isinya bisa diperiksa.',
        },
        {
          term: 'clone',
          meaning:
            'Fungsi scikit-learn yang membuat salinan baru sebuah estimator dengan pengaturan yang sama, tetapi belum dilatih. Dipakai supaya melatih model baru tidak menimpa model lama.',
        },
        {
          term: 'model final',
          meaning:
            'Model terpilih yang dilatih ulang dengan semua data yang ada, termasuk test set, sesudah semua pengukuran selesai. Ia yang dipakai, sedangkan angka kesalahan yang dilaporkan tetap berasal dari test set.',
        },
      ),

      h2('1. Tiga kandidat, lima fold yang sama'),
      code(
        'python',
        `
        import pandas as pd
        from sklearn.preprocessing import StandardScaler, OneHotEncoder
        from sklearn.compose import ColumnTransformer
        from sklearn.pipeline import Pipeline
        from sklearn.linear_model import LinearRegression
        from sklearn.metrics import mean_absolute_error
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        data = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        data = data.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one").drop(columns="kota")
        data["hari_ke"] = (data["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        data["hari"] = data["tanggal"].dt.day_of_week
        data["gajian"] = ((data["tanggal"].dt.day >= 25) | (data["tanggal"].dt.day <= 2)).astype(int)
        data["hujan_lebat"] = (data["hujan_mm"] > 20).astype(int)
        fitur = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c", "cabang"]
        latih = data["tanggal"] < "2026-05-01"
        X_latih, X_uji = data.loc[latih, fitur], data.loc[~latih, fitur]
        y_latih, y_uji = data.loc[latih, "struk"], data.loc[~latih, "struk"]
        preprocessor = ColumnTransformer([
            ("angka", StandardScaler(), ["hari_ke", "hujan_mm", "suhu_c"]),
            ("kategori", OneHotEncoder(sparse_output=False), ["hari", "cabang"]),
        ], remainder="passthrough")
        from sklearn.dummy import DummyRegressor
        from sklearn.tree import DecisionTreeRegressor
        from sklearn.model_selection import TimeSeriesSplit, cross_val_score, GridSearchCV
        kandidat = {
            "baseline": DummyRegressor(),
            "linear": Pipeline([("siapkan", preprocessor), ("model", LinearRegression())]),
            "pohon_3": Pipeline([("siapkan", preprocessor), ("model", DecisionTreeRegressor(max_depth=3, random_state=0))]),
        }
        per_fold = pd.DataFrame({nama: -cross_val_score(m, X_latih, y_latih, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error") for nama, m in kandidat.items()})
        per_fold.index = [f"fold {i}" for i in range(1, 6)]
        per_fold.round(2)
        `,
      ),
      code(
        'text',
        `
                baseline  linear  pohon_3
        fold 1      6.89    6.65     7.41
        fold 2      7.11    5.02     6.55
        fold 3      6.08    4.72     6.04
        fold 4      7.53    4.85     6.58
        fold 5      9.80    5.36     6.47
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        'Ketiga kandidat disimpan di dictionary dengan nama yang mudah dibaca. `DummyRegressor` adalah baseline dari sub-bab 1.5 yang selalu menebak rata-rata training set, regresi linear adalah pipeline sub-bab 3.2, dan decision tree memakai kedalaman 3 hasil `GridSearchCV` di sub-bab 3.5. Dictionary comprehension dari kategori Python untuk Data menjalankan `cross_val_score` untuk setiap kandidat dengan `TimeSeriesSplit(5)`, sehingga ketiganya diukur di fold yang persis sama.',
      ),
      p(
        'Membandingkan per fold lebih adil daripada membandingkan rata-rata saja. Fold 1, yang hanya belajar dari 20 hari, paling sulit bagi regresi linear dan decision tree, sedangkan fold 5 yang berisi April, saat struk naik paling cepat, membuat baseline meleset 9,80 karena rata-ratanya tertinggal jauh.',
      ),
      code('python', `per_fold.agg(["mean", "std"]).round(2)`),
      code(
        'text',
        `
              baseline  linear  pohon_3
        mean      7.48    5.32     6.61
        std       1.40    0.78     0.50
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      code(
        'python',
        `
        (per_fold["linear"] < per_fold["pohon_3"]).sum(), (per_fold["linear"] < per_fold["baseline"]).sum()
        `,
      ),
      code('text', `(np.int64(5), np.int64(5))`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`agg` dengan daftar fungsi memberi rata-rata dan standard deviation setiap kolom. Regresi linear rata-rata 5,32, decision tree 6,61, baseline 7,48. Perbandingan `<` per kolom menghasilkan True dan False untuk setiap fold, dan `sum` menghitung True-nya. Regresi linear lebih baik dari decision tree di kelima fold, dan lebih baik dari baseline di kelima fold. Selisih 1,29 struk antara regresi linear dan decision tree juga lebih besar dari standard deviation keduanya, 0,78 dan 0,50. Ini bukan kemenangan kebetulan.',
      ),

      h2('2. Adil terhadap model yang di-tuning'),
      p(
        'Ada satu ketidakadilan kecil di tabel tadi. Kedalaman 3 dipilih `GridSearchCV` dengan fold yang sama, sehingga 6,61 sedikit optimis, seperti `best_score_` di sub-bab 3.5. Regresi linear tidak punya hyperparameter yang dipilih, sehingga angkanya tidak membawa keuntungan itu. Cara yang adil adalah nested cross-validation, `GridSearchCV` di lapisan dalam untuk memilih, dan cross-validation lapisan luar untuk mengukur proses memilih itu.',
      ),
      code(
        'python',
        `
        pipe_pohon = Pipeline([("siapkan", preprocessor), ("model", DecisionTreeRegressor(random_state=0))])
        grid = GridSearchCV(pipe_pohon, {"model__max_depth": [2, 3, 4, 5, 6, 8, None]}, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error")
        nested = -cross_val_score(grid, X_latih, y_latih, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error")
        nested.round(2), nested.mean().round(2)
        `,
      ),
      code(
        'text',
        `ValueError: Found unknown categories [np.int32(0), np.int32(1), np.int32(2)] in column 0 during transform`,
        { caption: 'Potongan peringatan asli dari kernel Jupyter, muncul tujuh kali' },
      ),
      p(
        'Sel ini tidak berhenti, tetapi memunculkan rentetan peringatan `Scoring failed` dan tujuh kali pesan di atas. Sebabnya ada di ukuran fold. Fold luar pertama hanya berisi 60 baris, dan `GridSearchCV` di dalamnya membaginya lagi menjadi potongan 10 baris. Potongan pertama untuk melatih hanya berisi 1 sampai 4 Januari, Kamis sampai Minggu, sehingga `OneHotEncoder` tidak pernah melihat Senin, Selasa, dan Rabu, kategori 0, 1, dan 2. Saat validation set berisi hari-hari itu, terjadilah error yang sama dengan Cibubur di sub-bab 3.1.',
      ),
      p(
        'Peringatan terakhirnya menyebut ketujuh skor di fold itu `nan`. Dimas memeriksa isinya. Semua kedalaman berperingkat 1, dan kedalaman 2 terpilih hanya karena berada di urutan pertama daftar, bukan karena terbaik. Angka yang keluar dari sel ini tidak bisa dipercaya, walau terlihat normal. Perbaikannya menyebut daftar kategori secara langsung, karena tujuh hari dalam seminggu dan tiga cabang memang sudah diketahui sebelum data apa pun dilihat.',
      ),
      code(
        'python',
        `
        from sklearn.model_selection import cross_validate
        pipe_pohon_k = Pipeline([
            ("siapkan", ColumnTransformer([
                ("angka", StandardScaler(), ["hari_ke", "hujan_mm", "suhu_c"]),
                ("kategori", OneHotEncoder(categories=[list(range(7)), ["Bandung", "Bogor", "Depok"]], sparse_output=False), ["hari", "cabang"]),
            ], remainder="passthrough")),
            ("model", DecisionTreeRegressor(random_state=0)),
        ])
        grid_k = GridSearchCV(pipe_pohon_k, {"model__max_depth": [2, 3, 4, 5, 6, 8, None]}, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error")
        nested = cross_validate(grid_k, X_latih, y_latih, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error", return_estimator=True)
        (-nested["test_score"]).round(2), (-nested["test_score"]).mean().round(2), [g.best_params_["model__max_depth"] for g in nested["estimator"]]
        `,
      ),
      code('text', `(array([6.92, 6.75, 5.93, 6.23, 7.55]), np.float64(6.67), [2, 2, 2, 4, 4])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`categories` menerima satu daftar untuk setiap kolom, sesuai urutan kolom yang diberikan, `range(7)` untuk hari dan tiga nama untuk cabang. Dengan daftar ini, potongan untuk melatih yang belum berisi Senin tetap punya kolom `hari_0`, hanya isinya 0 semua. Tidak ada lagi peringatan.',
      ),
      p(
        '`cross_validate` dengan `return_estimator=True` menyimpan `GridSearchCV` yang dilatih di setiap fold luar, sehingga kedalaman pilihannya bisa dibaca. Hasilnya berbeda-beda, kedalaman 2 di tiga fold pertama dan 4 di dua fold terakhir. Memilih kedalaman pun mengandung ketidakpastian, dan nested cross-validation ikut mengukurnya. Angka jujur untuk decision tree yang di-tuning adalah 6,67, sedikit lebih buruk dari 6,61. Koreksinya kecil dan searah dengan dugaan, sehingga keputusannya tidak berubah. Regresi linear tetap terbaik. Satu hal perlu dicatat. Bila keluaran sel yang gagal tadi dibandingkan, angkanya ternyata sama persis, karena kali ini kedalaman 2 memang terbaik di fold pertama. Kesamaan itu keberuntungan, bukan bukti bahwa sel yang memunculkan peringatan bisa dipercaya.',
      ),

      h2('3. Satu kali ke test set'),
      code(
        'python',
        `
        terpilih = kandidat["linear"].fit(X_latih, y_latih)
        baseline = kandidat["baseline"].fit(X_latih, y_latih)
        round(mean_absolute_error(y_uji, terpilih.predict(X_uji)), 2), round(mean_absolute_error(y_uji, baseline.predict(X_uji)), 2)
        `,
      ),
      code('text', `(5.93, 9.83)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Model terpilih dilatih dengan seluruh training set, lalu diukur di test set untuk pertama dan terakhir kalinya. MAE-nya 5,93, dan baseline 9,83, angka yang sama dengan sub-bab 1.5. Di kursus ini, test set Mei dan Juni sudah beberapa kali dibuka untuk pelajaran, tetapi di proyek sungguhan langkah inilah satu-satunya saat test set disentuh. Bila hasilnya mengecewakan, godaan untuk kembali mengubah model lalu mengukur lagi sangat besar, dan setiap putaran seperti itu mengubah test set menjadi validation set.',
      ),

      h2('4. Kesalahan per bulan'),
      code(
        'python',
        `
        uji = data.loc[~latih, ["tanggal", "cabang", "struk"]].assign(tebakan=terpilih.predict(X_uji))
        uji["meleset"] = (uji["struk"] - uji["tebakan"]).abs()
        uji["selisih"] = uji["struk"] - uji["tebakan"]
        uji.groupby(uji["tanggal"].dt.month.rename("bulan")).agg(mae=("meleset", "mean"), rata_selisih=("selisih", "mean")).round(2).reset_index()
        `,
      ),
      code(
        'text',
        `
           bulan   mae  rata_selisih
        0      5  5.57         -0.19
        1      6  6.31         -3.63
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Satu angka 5,93 menyembunyikan dua bulan yang berbeda. `meleset` adalah selisih tanpa tanda untuk MAE, dan `selisih` selisih bertanda, positif bila model menebak terlalu rendah. `rename("bulan")` memberi nama kelompoknya. Di Mei, model meleset 5,57 dan hampir tidak condong ke mana pun, -0,19. Di Juni, kesalahannya naik ke 6,31 dan model menebak rata-rata 3,63 struk terlalu tinggi.',
      ),
      p(
        'Temuan ini sama dengan sub-bab 1.5, dan sebabnya sudah diketahui. Pendaftaran member hanya berlangsung 1 Januari sampai 30 Mei, sehingga di Juni pertumbuhan dari member baru berhenti, sedangkan model terus menaikkan tebakannya lewat `hari_ke`. Laporan yang jujur menyebut kedua bulan, bukan hanya rata-ratanya, karena pembaca yang hanya melihat 5,93 akan mengira kesalahannya merata.',
      ),

      h2('5. Model final dengan seluruh data'),
      p(
        'Pengukuran sudah selesai. Untuk menebak Juli, data Mei dan Juni terlalu berharga untuk dibuang, terutama Juni yang memperlihatkan pertumbuhan berhenti. Model final dilatih dengan seluruh data, Januari sampai Juni.',
      ),
      code(
        'python',
        `
        juli = pd.DataFrame({"tanggal": pd.date_range("2026-07-01", "2026-07-07")})
        juli["cabang"] = "Bogor"
        juli["hari_ke"] = (juli["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        juli["hari"] = juli["tanggal"].dt.day_of_week
        juli["gajian"] = ((juli["tanggal"].dt.day >= 25) | (juli["tanggal"].dt.day <= 2)).astype(int)
        juli["hujan_mm"] = 0.0
        juli["hujan_lebat"] = 0
        juli["suhu_c"] = cuaca.loc[cuaca["kota"] == "Bogor", "suhu_c"].mean().round(1)
        from sklearn.base import clone
        final = clone(kandidat["linear"]).fit(data[fitur], data["struk"])
        pd.DataFrame({
            "hari": juli["tanggal"].dt.day_name(),
            "jan_apr": terpilih.predict(juli[fitur]).round(1),
            "jan_jun": final.predict(juli[fitur]).round(1),
        })
        `,
      ),
      code(
        'text',
        `
                hari  jan_apr  jan_jun
        0  Wednesday     43.5     41.6
        1   Thursday     43.9     41.4
        2     Friday     44.0     41.9
        3   Saturday     50.9     48.5
        4     Sunday     49.9     47.4
        5     Monday     40.5     37.6
        6    Tuesday     39.5     36.8
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Data Juli disusun seperti sub-bab 3.2. `clone` membuat pipeline baru dengan pengaturan yang sama tetapi belum dilatih, lalu `fit` melatihnya dengan seluruh `data`. Kolom `jan_apr` adalah tebakan model yang diukur di test set, dan `jan_jun` tebakan model final. Model final menebak sekitar 2 sampai 3 struk lebih rendah setiap hari, karena ia sudah melihat Juni.',
      ),
      code(
        'python',
        `
        koef_awal = pd.Series(terpilih["model"].coef_, index=terpilih["siapkan"].get_feature_names_out())
        koef_final = pd.Series(final["model"].coef_, index=final["siapkan"].get_feature_names_out())
        (koef_awal["angka__hari_ke"] / terpilih["siapkan"].named_transformers_["angka"].scale_[0]).round(3), (koef_final["angka__hari_ke"] / final["siapkan"].named_transformers_["angka"].scale_[0]).round(3)
        `,
      ),
      code('text', `(np.float64(0.095), np.float64(0.077))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Seperti di sub-bab 3.2, koefisien `hari_ke` dibagi standard deviation-nya supaya kembali ke satuan per hari. Model dari Januari sampai April menaikkan tebakan 0,095 struk setiap hari, model final 0,077. Garis pertumbuhannya melandai karena Juni ikut dipelajari, walau belum sepenuhnya datar.',
      ),
      p(
        'Model final tidak punya test set lagi, dan itu wajar. Angka yang dilaporkan untuknya tetap 5,93 dari test set, karena yang diukur sebenarnya adalah proses membuat model, pipeline yang sama dengan data yang lebih banyak. Ada satu jebakan di sini yang menjelaskan kenapa `clone` dipakai.',
      ),
      code('python', `terpilih is kandidat["linear"], final is kandidat["linear"]`),
      code('text', `(True, False)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`is` memeriksa apakah dua nama menunjuk objek yang sama. `fit` mengembalikan objek itu sendiri, sehingga `terpilih` dan `kandidat["linear"]` adalah satu pipeline yang sama. Tanpa `clone`, melatih ulang `kandidat["linear"]` dengan seluruh data akan diam-diam mengubah `terpilih` juga, dan kolom `jan_apr` di tabel tadi ikut berubah tanpa ada yang sadar.',
      ),

      h2('6. Laporan untuk Bu Rina'),
      table(
        ['Bagian', 'Isi'],
        [
          ['Model', 'Regresi linear dalam pipeline dengan `StandardScaler` dan `OneHotEncoder`'],
          ['Cara memilih', '`TimeSeriesSplit(5)` di Januari sampai April, menang di kelima fold'],
          [
            'Kandidat lain',
            'Baseline 7,48 dan decision tree 6,67 dengan nested cross-validation, regresi linear 5,32',
          ],
          [
            'Kesalahan di test set',
            '5,93 struk per cabang per hari di Mei dan Juni, baseline 9,83',
          ],
          ['Per bulan', 'Mei 5,57 tanpa condong, Juni 6,31 dengan tebakan 3,63 terlalu tinggi'],
          [
            'Model yang dipakai',
            'Dilatih ulang Januari sampai Juni, pertumbuhan 0,077 struk per hari',
          ],
          [
            'Batas',
            'Cuaca di data adalah cuaca sebenarnya, tanpanya MAE cross-validation 5,41 dibanding 5,32. Pendaftaran member berhenti sejak akhir Mei',
          ],
        ],
      ),
      p(
        'Setiap baris di laporan ini berasal dari langkah yang sudah dikerjakan, dan setiap angka bisa dilacak ke satu sel. Baris batas sama pentingnya dengan baris hasil, karena ia memberi tahu Bu Rina kapan harus berhenti mempercayai model.',
      ),

      h2('Coba sendiri'),
      p(
        'Model final masih menaikkan tebakannya 0,077 struk sehari. Tebak dulu, apakah rata-rata struk per hari di Juni lebih tinggi atau lebih rendah dari Mei?',
      ),
      code('python', `data.groupby(data["tanggal"].dt.month)["struk"].mean().round(1)`),
      code(
        'text',
        `
        tanggal
        1    27.2
        2    29.0
        3    31.5
        4    35.9
        5    38.8
        6    37.6
        Name: struk, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Rata-rata Juni 37,6, sedikit lebih rendah dari Mei, 38,8, setelah lima bulan naik terus. Model final melihat satu bulan yang turun di antara lima bulan yang naik, sehingga garisnya hanya melandai, belum turun. Di bulan Juli, model ini kemungkinan masih menebak sedikit terlalu tinggi. Dimas menuliskannya di laporan sebagai hal yang harus diperiksa di akhir Juli, dengan tabel per bulan yang sama seperti bagian 4, kali ini untuk tebakan Juli dan struk Juli yang sebenarnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Bandingkan semua kandidat, termasuk baseline, di fold yang sama dan baca per fold, bukan hanya rata-ratanya.',
        'Model yang di-tuning diukur dengan nested cross-validation. Decision tree 6,67, sedikit di atas `best_score_` 6,61.',
        'Fold dalam yang kecil bisa tidak berisi semua kategori. Sebutkan `categories` bila daftarnya sudah diketahui, dan jangan abaikan peringatan.',
        'Test set dibuka sekali untuk model terpilih, 5,93 dibanding baseline 9,83, lalu dipecah per bulan.',
        'Model final dilatih ulang dengan seluruh data memakai `clone`, dan angka yang dilaporkan tetap dari test set.',
        'Laporan menyebut hasil dan batasnya, dengan setiap angka bisa dilacak ke satu sel.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina membaca laporan itu dan hanya bertanya satu hal, berapa pegawai cadangan untuk Sabtu di Bogor. Dimas menjawab dari dua baris laporan. Model final menebak 48,5 struk untuk Sabtu 4 Juli, dan di test set model ini meleset rata-rata sekitar 6 struk, lebih besar di Juni. Jadwal disusun untuk sekitar 48 struk, dengan satu pegawai cadangan yang dipanggil bila sampai siang antrean sudah lebih panjang dari biasanya. Keputusan itu milik Bu Rina, dan laporan memberinya angka yang cukup jujur untuk memutuskannya.',
      ),
      steps(
        {
          title: 'Bandingkan kandidat di fold yang sama',
          body: 'Baseline selalu ikut. Baca tabel per fold dan hitung berapa kali setiap model menang.',
        },
        {
          title: 'Ukur model yang di-tuning dengan nested cross-validation',
          body: '`cross_validate` di luar, `GridSearchCV` di dalam, dengan kategori yang disebutkan langsung.',
        },
        {
          title: 'Buka test set sekali',
          body: 'Hanya untuk model terpilih, bersama baseline sebagai patokan.',
        },
        {
          title: 'Pecah kesalahannya',
          body: 'Per bulan, per cabang, atau per kelompok lain yang berarti bagi pemakainya.',
        },
        {
          title: 'Latih model final dan tulis laporan',
          body: '`clone` lalu `fit` dengan seluruh data. Laporkan angka test set dan batas model.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`UserWarning: Scoring failed.` dengan `ValueError: Found unknown categories [np.int32(0), np.int32(1), np.int32(2)] in column 0 during transform`',
            'Fold dalam nested cross-validation terlalu kecil untuk berisi semua hari',
            '`OneHotEncoder(categories=[list(range(7)), ["Bandung", "Bogor", "Depok"]])`',
          ],
          [
            '`UserWarning: One or more of the test scores are non-finite: [nan nan nan nan nan nan nan]`',
            'Semua kombinasi gagal di satu fold, dan pilihan jatuh ke kombinasi pertama, bukan yang terbaik',
            'Perbaiki penyebab kegagalannya. Jangan pakai angka dari sel yang memunculkan peringatan ini',
          ],
          [
            'Tidak ada error, tebakan model lama ikut berubah setelah model final dilatih',
            '`fit` mengembalikan objek yang sama, sehingga model lama dan baru adalah satu objek',
            'Latih model final dari `clone(...)`',
          ],
          [
            'Tidak ada error, tebakan model final berbeda dari model yang diukur',
            'Model final belajar dari data yang lebih banyak, termasuk Juni',
            'Wajar. Laporkan angka test set untuk proses yang sama',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan `best_score_` model yang di-tuning dengan model lain begitu saja',
            'Sama-sama angka cross-validation',
            '`best_score_` 6,61 sedikit optimis. Nested cross-validation memberi 6,67',
          ],
          [
            'Mengabaikan peringatan karena angkanya tetap keluar',
            'Sel tidak berhenti dan hasilnya terlihat normal',
            'Kedalaman 2 di fold pertama terpilih karena urutan daftar, bukan karena terbaik',
          ],
          [
            'Melaporkan satu angka kesalahan saja',
            '5,93 sudah jujur',
            'Mei 5,57 dan Juni 6,31 dengan tebakan terlalu tinggi. Satu angka menyembunyikan arah kesalahan',
          ],
          [
            'Memakai model Januari sampai April untuk Juli',
            'Model itu yang sudah diukur',
            'Ia belum melihat Juni. Pertumbuhannya 0,095 sehari, model final 0,077',
          ],
        ],
      ),

      references(
        {
          label: 'Nested versus non-nested cross-validation',
          href: 'https://scikit-learn.org/stable/auto_examples/model_selection/plot_nested_cross_validation_iris.html',
          source: 'scikit-learn',
          note: 'Contoh resmi selisih skor dengan dan tanpa nested cross-validation',
        },
        {
          label: 'sklearn.model_selection.cross_validate',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.cross_validate.html',
          source: 'scikit-learn',
          note: 'Argumen return_estimator',
        },
        {
          label: 'sklearn.base.clone',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.base.clone.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.dummy.DummyRegressor',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyRegressor.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),
];
