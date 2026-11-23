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
 * Machine Learning — Chapter 4, stronger models and the final project.
 *
 * Ensembles, feature importance, clustering, PCA, saving a model, and one end-to-end project, all on
 * the locked Kopi Pagi files and with the honest workflow of Chapter 3 (TimeSeriesSplit for daily
 * data, the test set opened once). Where an ensemble wins on the test set only because June changed,
 * the lesson says so instead of switching models after the fact (plans/jalur-data-science/planning.md,
 * Bab 4, K29 to K31). Terminology follows K27.
 *
 * Every output was produced by a real Jupyter kernel (Python 3.14.10, pandas 3.1.0, NumPy 2.5.4,
 * scikit-learn 1.9.1, matplotlib 3.11.2, joblib 1.6.0) reading the locked files under
 * public/data/kopi-pagi/. Cases kasus/m4-*.py, outputs keluaran/m4-*.txt and keluaran/m4-*.png.
 */

export const lessons: LessonDraft[] = [
  written(
    'random-forest-dan-boosting',
    'Random Forest dan Gradient Boosting',
    19,
    'Dua cara menggabungkan banyak decision tree, random forest yang merata-ratakan pohon-pohon dan gradient boosting yang memperbaiki kesalahan selangkah demi selangkah, diuji dengan jujur di data harian dan data churn Kopi Pagi, termasuk kenapa ensemble yang kalah di cross-validation justru menang di test set dan kenapa itu bukan alasan untuk memilihnya.',
    [
      p(
        'Rafi membaca bahwa random forest dan gradient boosting adalah model yang paling sering menang untuk data berbentuk tabel. Ia bertanya kenapa Dimas masih memakai regresi linear, model paling sederhana yang ada. Dimas tidak menjawab dengan pendapat. Ia menjalankan kedua model itu dengan cara kerja Bab 3, pipeline yang sama dan fold `TimeSeriesSplit` yang sama, lalu membiarkan angkanya yang menjawab.',
      ),
      p(
        'Kedua model ini dibangun dari bahan yang sudah dikenal, decision tree dari sub-bab 1.6. Satu decision tree mudah menghafal training set. Idenya sederhana, gabungkan banyak decision tree supaya kesalahan masing-masing saling menutupi. Cara menggabungkannya yang membedakan keduanya.',
      ),

      terms(
        {
          term: 'ensemble',
          meaning:
            'Model yang menggabungkan tebakan banyak model kecil menjadi satu tebakan, dibaca on-som-bel. Seperti menanyakan perkiraan banyaknya pengunjung ke sepuluh pegawai lalu merata-ratakannya, hasilnya biasanya lebih stabil daripada bertanya ke satu orang.',
        },
        {
          term: 'random forest',
          meaning:
            'Ensemble berisi banyak decision tree yang dilatih sendiri-sendiri, masing-masing dengan sampel bootstrap dari training set, sampel acak dengan pengembalian dari sub-bab 4.4 kategori Analisis dan Visualisasi Data. Tebakan regresinya rata-rata semua pohon. Arti harfiahnya hutan acak.',
        },
        {
          term: 'n_estimators',
          meaning:
            'Banyaknya model kecil di dalam ensemble, untuk random forest banyaknya pohon. Bawaan scikit-learn 100. Bab ini memakai 300 untuk random forest.',
        },
        {
          term: 'gradient boosting',
          meaning:
            'Ensemble yang membuat decision tree kecil satu per satu secara berurutan. Setiap pohon baru belajar dari residual pohon-pohon sebelumnya, bagian yang belum berhasil ditebak, lalu menambahkan sedikit koreksi. Seberapa sedikit diatur `learning_rate`, bawaannya 0,1.',
        },
        {
          term: 'HistGradientBoostingRegressor',
          meaning:
            'Versi gradient boosting yang lebih dulu mengelompokkan setiap fitur angka ke paling banyak 255 bin, seperti batang histogram, sebelum mencari pertanyaan terbaik. Dokumentasi scikit-learn menyebutnya jauh lebih cepat untuk data besar. Versi klasifikasinya `HistGradientBoostingClassifier`.',
        },
        {
          term: 'extrapolation',
          meaning:
            'Menebak di luar rentang yang pernah dilihat di training set, misalnya menebak 65 struk padahal training set paling banyak 56. Dibaca eks-tra-po-lei-syen. Regresi linear bisa melakukannya karena garisnya terus memanjang, decision tree tidak.',
        },
      ),

      h2('1. Lima kandidat, fold yang sama'),
      code(
        'python',
        `
        import pandas as pd
        import numpy as np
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
        from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor, HistGradientBoostingRegressor
        from sklearn.model_selection import TimeSeriesSplit, cross_val_score
        kandidat = {
            "linear": LinearRegression(),
            "pohon_3": DecisionTreeRegressor(max_depth=3, random_state=0),
            "random_forest": RandomForestRegressor(n_estimators=300, random_state=0),
            "gradient_boosting": GradientBoostingRegressor(random_state=0),
            "hist_gb": HistGradientBoostingRegressor(random_state=0),
        }
        pipa = {nama: Pipeline([("siapkan", preprocessor), ("model", m)]) for nama, m in kandidat.items()}
        cv = pd.DataFrame({nama: -cross_val_score(p, X_latih, y_latih, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error") for nama, p in pipa.items()})
        cv.agg(["mean", "std"]).round(2).T
        `,
      ),
      code(
        'text',
        `
                           mean   std
        linear             5.32  0.78
        pohon_3            6.61  0.50
        random_forest      6.14  0.40
        gradient_boosting  6.14  0.42
        hist_gb            6.13  0.81
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        'Persiapannya sama dengan Bab 3. `kandidat` berisi lima model, regresi linear terpilih dari sub-bab 3.6, decision tree kedalaman 3 dari sub-bab 3.5, dan tiga ensemble. Setiap model dibungkus pipeline dengan `preprocessor` yang sama, sehingga satu-satunya yang berbeda adalah modelnya. Standardization tidak berpengaruh pada decision tree, tetapi tetap dipasang supaya perbandingannya identik. `.T` membalik tabel supaya satu model satu baris.',
      ),
      p(
        'Ketiga ensemble jauh lebih baik dari satu decision tree, sekitar 6,13 dibanding 6,61. Menggabungkan pohon memang bekerja. Tetapi ketiganya kalah dari regresi linear, 5,32, dan selisihnya lebih besar dari standard deviation antar fold. Menurut cara kerja Bab 3, regresi linear tetap terpilih.',
      ),

      h2('2. Di dalam random forest'),
      code(
        'python',
        `
        rf = pipa["random_forest"].fit(X_latih, y_latih)
        satu_hari = rf["siapkan"].transform(X_uji.head(1))
        [round(pohon.predict(satu_hari)[0], 1) for pohon in rf["model"].estimators_[:5]], len(rf["model"].estimators_), round(rf.predict(X_uji.head(1))[0], 2), round(np.mean([pohon.predict(satu_hari)[0] for pohon in rf["model"].estimators_]), 2)
        `,
      ),
      code(
        'text',
        `
        ([np.float64(44.0),
          np.float64(33.0),
          np.float64(47.0),
          np.float64(33.0),
          np.float64(33.0)],
         300,
         np.float64(40.6),
         np.float64(40.6))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Baris pertama test set adalah Bandung pada 1 Mei, dengan 41 struk sebenarnya. `estimators_` berisi 300 decision tree yang sudah dilatih, dan setiap pohon menerima data yang sudah diubah `preprocessor`. Lima pohon pertama menebak 44, 33, 47, 33, dan 33, sangat berbeda satu sama lain, karena setiap pohon dilatih dengan sampel bootstrap yang berbeda dan menghafal sampelnya sendiri. Rata-rata ke-300 tebakan itu 40,6, sama persis dengan tebakan forest, dan dekat dengan 41.',
      ),
      p(
        'Itulah seluruh rahasia random forest untuk regresi. Pohon yang terlalu tinggi dan pohon yang terlalu rendah saling menutupi saat dirata-ratakan. Untuk `RandomForestRegressor`, bawaannya setiap pohon boleh memakai semua fitur di setiap pertanyaan, sehingga perbedaan antar pohon datang dari sampel bootstrap. `RandomForestClassifier` bawaannya hanya memakai akar dari banyaknya fitur di setiap pertanyaan, sumber keacakan kedua.',
      ),

      h2('3. Di dalam gradient boosting'),
      code(
        'python',
        `
        gb = pipa["gradient_boosting"].fit(X_latih, y_latih)
        X_latih_siap = gb["siapkan"].transform(X_latih)
        tahap = list(gb["model"].staged_predict(X_latih_siap))
        gb["model"].n_estimators_, [round(mean_absolute_error(y_latih, tahap[i]), 2) for i in [0, 9, 49, 99]]
        `,
      ),
      code('text', `(100, [7.06, 5.45, 3.76, 3.07])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Gradient boosting bekerja berurutan. `staged_predict` memberikan tebakan setelah setiap tahap, dan `tahap[0]` adalah tebakan setelah pohon pertama. MAE di training set turun dari 7,06 setelah 1 pohon, 5,45 setelah 10, 3,76 setelah 50, sampai 3,07 setelah 100 pohon, banyaknya pohon bawaan. Setiap pohon hanya sedalam 3 pertanyaan, bawaan `max_depth`, dan hanya menambahkan sepersepuluh dari koreksi yang ia temukan, bawaan `learning_rate` 0,1.',
      ),
      p(
        'Angka yang terus turun ini juga peringatan. Training error gradient boosting bisa terus mengecil bila pohon terus ditambah, persis seperti decision tree yang terus didalamkan di sub-bab 1.6. Banyaknya pohon, kedalamannya, dan `learning_rate` adalah hyperparameter yang dipilih dengan `GridSearchCV` dari sub-bab 3.5, bukan dengan melihat training error.',
      ),

      h2('4. Sekali melihat test set'),
      p(
        'Keputusan sudah dibuat dengan cross-validation. Untuk pelajaran saja, Dimas mengukur kelima model di test set dan memecahnya per bulan.',
      ),
      code(
        'python',
        `
        baris = []
        bulan = data.loc[~latih, "tanggal"].dt.month
        for nama, p in pipa.items():
            p.fit(X_latih, y_latih)
            tebak = p.predict(X_uji)
            selisih = y_uji - tebak
            baris.append({"model": nama, "mae_uji": round(mean_absolute_error(y_uji, tebak), 2), "mae_mei": round(selisih[bulan == 5].abs().mean(), 2), "mae_juni": round(selisih[bulan == 6].abs().mean(), 2), "selisih_juni": round(selisih[bulan == 6].mean(), 2), "tebakan_maks": round(tebak.max(), 1)})
        pd.DataFrame(baris)
        `,
      ),
      code(
        'text',
        `
                       model  mae_uji  mae_mei  mae_juni  selisih_juni  tebakan_maks
        0             linear     5.93     5.57      6.31         -3.63          56.5
        1            pohon_3     6.66     6.67      6.65          2.54          43.9
        2      random_forest     6.00     5.99      6.01         -0.08          49.0
        3  gradient_boosting     5.80     5.80      5.79         -0.56          52.2
        4            hist_gb     5.71     5.60      5.82          0.16          49.7
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      code('python', `y_latih.max(), y_uji.max()`),
      code('text', `(np.int64(56), np.int64(65))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Urutannya berubah. Di test set, HistGradientBoosting paling baik, 5,71, lalu gradient boosting 5,80, regresi linear baru ketiga, 5,93, dan random forest 6,00. Di Mei, regresi linear dan ketiga ensemble mirip, 5,57 sampai 5,99. Perbedaannya ada di Juni. Regresi linear rata-rata menebak 3,63 struk terlalu tinggi, angka yang sama dengan sub-bab 1.5, sedangkan ketiga ensemble hampir tidak condong ke mana pun.',
      ),
      p(
        'Kolom terakhir menjelaskan sebabnya. Struk terbanyak di training set 56, dan di test set sampai 65. Tebakan tertinggi random forest 49,0, karena rata-rata nilai di daun pohon tidak pernah bisa melewati nilai terbesar yang pernah dilihat. Tebakan tertinggi gradient boosting 52,2, juga di bawahnya. Ensemble tidak bisa melakukan extrapolation, dan tren `hari_ke` yang terus naik di regresi linear tidak ada padanannya di pohon. Di Juni, pertumbuhan member berhenti karena pendaftaran ditutup akhir Mei, sehingga ketidakmampuan itu kebetulan cocok dengan kenyataan.',
      ),
      code(
        'python',
        `
        import matplotlib.pyplot as plt
        plt.style.use("petroff8")
        harian = data.loc[~latih, ["tanggal"]].assign(asli=y_uji, linear=pipa["linear"].predict(X_uji), hist_gb=pipa["hist_gb"].predict(X_uji)).groupby("tanggal").sum()
        rata7 = harian.rolling(7).mean().dropna()
        fig, ax = plt.subplots(figsize=(8, 4))
        ax.plot(rata7.index, rata7["asli"], label="struk sebenarnya", color="C0", linewidth=2)
        ax.plot(rata7.index, rata7["linear"], label="regresi linear", color="C1", linestyle="--")
        ax.plot(rata7.index, rata7["hist_gb"], label="HistGradientBoosting", color="C3", linestyle=":", linewidth=2)
        ax.set_ylabel("struk per hari, tiga cabang, rata-rata 7 hari")
        ax.legend(loc="upper left")
        ax.tick_params(axis="x", labelrotation=30)
        fig.tight_layout()
        `,
      ),
      image(
        '/images/data-science/ml/4-1-ensemble.png',
        'Grafik garis struk per hari untuk ketiga cabang, rata-rata tujuh hari, dari 7 Mei sampai 30 Juni 2026. Garis biru tebal, struk sebenarnya, naik turun antara sekitar 104 dan 127, dengan puncak di awal Juni dan lembah di pertengahan Juni, lalu berakhir sekitar 118. Garis oranye putus-putus, regresi linear, mengikuti puncak awal Juni dengan baik, turun ke sekitar 117 di sekitar 9 Juni, lalu naik terus dan berakhir sekitar 134, jauh di atas garis biru. Garis titik-titik ungu, HistGradientBoosting, lebih datar di antara sekitar 108 dan 117, sekitar 7 struk di bawah garis biru di akhir Mei, di atasnya di pertengahan Juni saat garis biru turun ke sekitar 104, dan dekat dengannya di akhir Juni.',
        787,
        390,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        '`assign` menempelkan struk sebenarnya dan tebakan kedua model ke tanggalnya, `groupby("tanggal").sum()` menjumlahkan ketiga cabang, dan `rolling(7).mean()` dari kategori Analisis dan Visualisasi Data meredam naik turun mingguan. `dropna` membuang enam hari pertama yang belum punya tujuh hari. Gaya garis yang berbeda membuat ketiganya tetap terbedakan tanpa warna.',
      ),
      p(
        'Gambarnya memperlihatkan dua sisi. Regresi linear menangkap lonjakan gajian di akhir Mei dan awal Juni, sedangkan HistGradientBoosting meleset di bawahnya. Di akhir Juni sebaliknya. Rata-rata tujuh hari pada 30 Juni 118,3 struk, regresi linear menebak 133,7, dan HistGradientBoosting 116,9. Ensemble tidak lebih pintar membaca Juni. Ia hanya tidak bisa ikut naik.',
      ),
      callout(
        'warning',
        'Kenapa model tidak diganti',
        'Mengganti regresi linear dengan HistGradientBoosting sesudah melihat angka ini sama dengan memilih kedalaman dari test set di sub-bab 3.5. Kemenangannya datang dari perubahan yang tidak terlihat di training set, dan bisa berbalik di bulan berikutnya bila pertumbuhan kembali. Yang dipelajari dari tabel ini adalah kelemahan regresi linear, tren yang diteruskan begitu saja, dan perbaikannya ada di fitur, misalnya keterangan apakah pendaftaran member masih dibuka.',
      ),

      h2('5. Ensemble untuk churn'),
      code(
        'python',
        `
        from sklearn.linear_model import LogisticRegression
        from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, HistGradientBoostingClassifier
        from sklearn.pipeline import make_pipeline
        from sklearn.model_selection import StratifiedKFold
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
        model_churn = {
            "logistik": make_pipeline(StandardScaler(), LogisticRegression()),
            "random_forest": RandomForestClassifier(n_estimators=300, min_samples_leaf=5, random_state=0),
            "gradient_boosting": GradientBoostingClassifier(random_state=0),
            "hist_gb": HistGradientBoostingClassifier(random_state=0),
        }
        baris = []
        for nama, m in model_churn.items():
            skor = cross_val_score(m, churn_latih[fitur_churn], churn_latih["berhenti"], cv=StratifiedKFold(5, shuffle=True, random_state=0), scoring="roc_auc")
            m.fit(churn_latih[fitur_churn], churn_latih["berhenti"])
            peluang = m.predict_proba(churn_uji[fitur_churn])[:, 1]
            baris.append({"model": nama, "auc_cv": round(skor.mean(), 3), "std_cv": round(skor.std(), 3), "auc_uji": round(roc_auc_score(churn_uji["berhenti"], peluang), 3), "tertangkap_60": churn_uji.assign(p=peluang).nlargest(60, "p")["berhenti"].sum()})
        pd.DataFrame(baris)
        `,
      ),
      code(
        'text',
        `
                       model  auc_cv  std_cv  auc_uji  tertangkap_60
        0           logistik   0.857   0.084    0.868             31
        1      random_forest   0.818   0.094    0.852             32
        2  gradient_boosting   0.750   0.134    0.829             29
        3            hist_gb   0.771   0.160    0.866             33
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Fungsi `potret` dan kedua snapshot sama dengan Bab 2, dan regresi logistiknya pipeline dari sub-bab 3.2, supaya angkanya bisa dibandingkan dengan AUC 0,868. Member di satu snapshot tidak berurutan waktu, sehingga cross-validation di training snapshot memakai `StratifiedKFold` yang diacak, saran callout sub-bab 3.3. Stratified berarti setiap fold mendapat bagian member berhenti yang kira-kira sama. `min_samples_leaf=5` mencegah random forest membuat daun berisi satu member saja, karena dengan pohon penuh AUC cross-validation-nya lebih buruk saat dijajaki, 0,787. Model berbasis decision tree tidak butuh `StandardScaler`.',
      ),
      p(
        'Regresi logistik tetap paling baik di cross-validation, 0,857. Lihat juga kolom `std_cv`. Training snapshot hanya punya 24 member berhenti, sekitar 5 di setiap fold, sehingga AUC satu fold bisa bergeser jauh karena satu atau dua member. Standard deviation 0,08 sampai 0,16 lebih besar dari selisih regresi logistik dengan random forest dan HistGradientBoosting, 0,039 dan 0,086. Hanya gradient boosting yang tertinggal lebih jauh, 0,107. Di test snapshot, HistGradientBoosting menangkap 33 member berhenti dengan 60 voucher, dua lebih banyak dari regresi logistik. Dengan sebaran sebesar itu, dua member bukan bukti. Regresi logistik yang lebih sederhana dan koefisiennya bisa dibaca tetap dipakai.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu. Random forest dengan 1 pohon, 10, 50, dan 300 pohon, mana yang paling baik di `TimeSeriesSplit`, dan apakah 300 pohon mulai menghafal?',
      ),
      code(
        'python',
        `
        hasil = []
        for n in [1, 10, 50, 300]:
            p = Pipeline([("siapkan", preprocessor), ("model", RandomForestRegressor(n_estimators=n, random_state=0))])
            hasil.append((n, (-cross_val_score(p, X_latih, y_latih, cv=TimeSeriesSplit(5), scoring="neg_mean_absolute_error")).mean().round(2)))
        hasil
        `,
      ),
      code(
        'text',
        `
        [(1, np.float64(8.1)),
         (10, np.float64(6.35)),
         (50, np.float64(6.1)),
         (300, np.float64(6.14))]
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Satu pohon tanpa batas kedalaman meleset 8,1, karena ia menghafal sampel bootstrap-nya sendiri, masalah yang sama dengan sub-bab 1.6. Sepuluh pohon sudah memangkasnya menjadi 6,35, dan sesudah 50 pohon angkanya praktis datar, 6,10 dan 6,14. Menambah pohon di random forest tidak membuatnya menghafal, karena yang bertambah hanya banyaknya tebakan yang dirata-ratakan. Yang bertambah adalah waktu melatih. Berbeda dengan gradient boosting, yang terus belajar dari residual dan bisa menghafal bila pohonnya terlalu banyak.',
      ),

      h2('Rangkuman'),
      ul(
        'Random forest merata-ratakan banyak decision tree yang dilatih dengan sampel bootstrap berbeda. Satu hari di Bandung ditebak 33 sampai 47 oleh pohon yang berbeda, dan 40,6 oleh rata-ratanya.',
        'Gradient boosting menambah pohon kecil satu per satu untuk memperbaiki residual, dan training error-nya terus turun, 7,06 sampai 3,07.',
        'Di data harian, cross-validation memilih regresi linear, 5,32 dibanding sekitar 6,13 untuk ketiga ensemble.',
        'Di test set, HistGradientBoosting menang, 5,71 dibanding 5,93, karena decision tree tidak bisa extrapolation dan pertumbuhan Juni memang berhenti. Itu bukan alasan mengganti model.',
        'Di data churn, tidak ada ensemble yang mengalahkan regresi logistik. Selisih terhadap random forest dan HistGradientBoosting lebih kecil dari sebaran antar fold.',
        'Random forest tidak menghafal karena pohonnya ditambah. Sesudah sekitar 50 pohon, hasilnya datar.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menjawab Rafi dengan tabel bagian 4 dan satu kalimat. Ensemble kalah di semua yang kita ketahui sampai akhir April, dan menang di Juni karena ia tidak ikut naik saat Kopi Pagi berhenti tumbuh. Keputusannya dua. Model harian tetap regresi linear yang dilatih ulang sampai Juni, seperti sub-bab 3.6, dan di daftar pekerjaan berikutnya ditulis satu fitur baru, apakah pendaftaran member sedang dibuka, supaya tren tidak lagi diteruskan secara buta. HistGradientBoosting dicatat sebagai kandidat yang diukur ulang saat data Juli sudah ada.',
      ),
      steps(
        {
          title: 'Masukkan ensemble ke daftar kandidat',
          body: 'Random forest, gradient boosting, dan HistGradientBoosting, dengan `random_state` tetap.',
        },
        {
          title: 'Ukur di fold yang sama dengan model sederhana',
          body: 'Pipeline yang sama, cara membagi yang sama, baca rata-rata dan sebarannya.',
        },
        {
          title: 'Pilih dari cross-validation',
          body: 'Ensemble hanya menang bila selisihnya lebih besar dari sebaran antar fold.',
        },
        {
          title: 'Periksa kemampuan extrapolation',
          body: 'Bandingkan tebakan tertinggi dengan nilai terbesar di training set bila datanya bertren.',
        },
        {
          title: 'Catat pelajaran dari test set, jangan pilih ulang darinya',
          body: 'Perbedaan di test set menunjuk kelemahan model, dan perbaikannya dicari di fitur.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: could not convert string to float: 'Bandung'`",
            'Random forest dilatih langsung dengan `X_latih` yang masih berisi kolom cabang berupa teks',
            'Pakai pipeline dengan `OneHotEncoder` dari sub-bab 3.2',
          ],
          [
            "`InvalidParameterError: The 'max_features' parameter of RandomForestRegressor must be ...`, diakhiri `Got 'auto' instead.`",
            'Kode dari tutorial lama. Nilai `"auto"` sudah dihapus dari scikit-learn',
            'Pakai `1.0` untuk semua fitur atau `"sqrt"`, sesuai daftar di pesannya',
          ],
          [
            'Tidak ada error, angka random forest berubah setiap dijalankan',
            '`random_state` tidak diberikan, sehingga sampel bootstrap berbeda setiap kali',
            'Selalu beri `random_state`, misalnya `random_state=0`',
          ],
          [
            'Tidak ada error, tebakan tidak pernah melewati sekitar 50 padahal datanya terus naik',
            'Model berbasis decision tree tidak bisa extrapolation',
            'Untuk data bertren, bandingkan dengan regresi linear dan periksa tebakan tertinggi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Langsung memakai ensemble karena terkenal paling akurat',
            'Banyak kompetisi data tabel dimenangkan ensemble',
            'Di data harian Kopi Pagi ensemble kalah di cross-validation, 6,13 dibanding 5,32',
          ],
          [
            'Mengganti model karena menang di test set',
            'Test set adalah ukuran paling jujur',
            'Memilih dari test set membuatnya tidak jujur lagi, dan kemenangan HistGradientBoosting datang dari Juni yang berubah',
          ],
          [
            'Membandingkan AUC churn tanpa sebarannya',
            'Selisih 0,04 terlihat jelas',
            'Standard deviation antar fold 0,08 sampai 0,16, lebih besar dari selisihnya',
          ],
          [
            'Menambah pohon random forest sampai ribuan supaya lebih akurat',
            'Lebih banyak pohon, lebih baik',
            'Sesudah sekitar 50 pohon hasilnya datar, yang bertambah hanya waktu',
          ],
        ],
      ),

      references(
        {
          label: 'Ensembles: Gradient boosting, random forests, bagging, voting, stacking',
          href: 'https://scikit-learn.org/stable/modules/ensemble.html',
          source: 'scikit-learn',
          note: 'Cara kerja random forest, gradient boosting, dan versi histogram',
        },
        {
          label: 'sklearn.ensemble.RandomForestRegressor',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.RandomForestRegressor.html',
          source: 'scikit-learn',
          note: 'Nilai bawaan max_features dan bootstrap',
        },
        {
          label: 'sklearn.ensemble.GradientBoostingRegressor',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingRegressor.html',
          source: 'scikit-learn',
          note: 'learning_rate, max_depth, dan staged_predict',
        },
        {
          label: 'sklearn.ensemble.HistGradientBoostingRegressor',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.HistGradientBoostingRegressor.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),
  written(
    'feature-importance',
    'Feature Importance',
    18,
    'Menjawab pertanyaan keterangan mana yang paling dipakai model untuk menebak member yang berhenti, dari impurity importance random forest yang memberi kolom acak nilai tinggi, permutation importance yang diukur di test snapshot, fitur kembar yang berbagi importance, sampai batas yang tidak boleh dilewati, importance bukan sebab.',
    [
      p(
        'Setelah melihat model churn bekerja, Bu Rina bertanya hal yang wajar. Dari semua keterangan tentang member, mana yang paling menentukan? Ia ingin tahu di mana harus bertindak. Random forest menyediakan jawaban siap pakai dalam satu atribut, dan justru karena semudah itu, jawabannya sering dibaca berlebihan.',
      ),
      p(
        'Sub-bab ini membandingkan dua cara mengukur seberapa penting sebuah fitur bagi model. Yang pertama dihitung saat melatih, yang kedua diukur di data yang belum pernah dilihat model. Perbedaannya terlihat jelas dengan satu percobaan, menambahkan kolom berisi angka acak murni yang pasti tidak berguna.',
      ),

      terms(
        {
          term: 'feature importance',
          meaning:
            'Angka yang menyatakan seberapa besar sebuah fitur dipakai model untuk menebak. Ia menjelaskan model, bukan dunia nyata. Fitur yang penting bagi model belum tentu penyebab dari yang ditebak.',
        },
        {
          term: 'impurity importance',
          meaning:
            'Feature importance bawaan decision tree dan random forest, tersimpan di `feature_importances_`. Dihitung saat melatih dari seberapa banyak pertanyaan tentang fitur itu membuat daun lebih murni, berisi satu kelas saja. Dokumentasi scikit-learn menyebutnya juga mean decrease in impurity, disingkat MDI. Jumlah semua angkanya 1.',
        },
        {
          term: 'permutation importance',
          meaning:
            'Feature importance yang diukur dengan mengacak urutan nilai satu kolom di data yang tidak dipakai melatih, lalu melihat seberapa besar skor model turun. Permutation berarti susunan ulang, seperti di permutation test sub-bab 4.5 kategori Analisis dan Visualisasi Data. Bekerja untuk model apa pun.',
        },
        {
          term: 'n_repeats',
          meaning:
            'Berapa kali setiap kolom diacak ulang di `permutation_importance`. Setiap pengacakan memberi angka yang sedikit berbeda, sehingga hasilnya dilaporkan sebagai rata-rata dan standard deviation.',
        },
      ),

      h2('1. Angka yang langsung tersedia'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.preprocessing import StandardScaler
        from sklearn.linear_model import LogisticRegression
        from sklearn.pipeline import make_pipeline
        from sklearn.ensemble import RandomForestClassifier
        from sklearn.inspection import permutation_importance
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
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
        rf = RandomForestClassifier(n_estimators=300, min_samples_leaf=5, random_state=0).fit(churn_latih[fitur_churn], churn_latih["berhenti"])
        pd.Series(rf.feature_importances_, index=fitur_churn).round(3).sort_values(ascending=False)
        `,
      ),
      code(
        'text',
        `
        hari_sejak_terakhir     0.393
        kunjungan_per_minggu    0.315
        belanja                 0.120
        umur_hari               0.108
        kunjungan               0.064
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        'Persiapannya sama dengan sub-bab 4.1, dan random forest-nya juga sama, 300 pohon dengan `min_samples_leaf=5`. `feature_importances_` berisi satu angka per fitur dalam urutan kolom saat `fit`, sehingga dijadikan Series dengan nama fitur sebagai index lalu diurutkan. Hari sejak kunjungan terakhir paling atas, 0,393, disusul laju kunjungan per minggu, 0,315. Belanja, umur, dan banyaknya kunjungan bersama-sama kurang dari sepertiga.',
      ),
      p(
        'Angka ini terlihat seperti jawaban untuk Bu Rina. Sebelum dipakai, Dimas mengujinya dengan satu percobaan.',
      ),

      h2('2. Uji kolom acak'),
      code(
        'python',
        `
        churn_latih["acak"] = np.random.default_rng(0).normal(size=len(churn_latih))
        churn_uji["acak"] = np.random.default_rng(1).normal(size=len(churn_uji))
        fitur_acak = fitur_churn + ["acak"]
        rf_acak = RandomForestClassifier(n_estimators=300, random_state=0).fit(churn_latih[fitur_acak], churn_latih["berhenti"])
        pd.Series(rf_acak.feature_importances_, index=fitur_acak).round(3).sort_values(ascending=False)
        `,
      ),
      code(
        'text',
        `
        hari_sejak_terakhir     0.278
        kunjungan_per_minggu    0.221
        acak                    0.183
        belanja                 0.139
        umur_hari               0.110
        kunjungan               0.069
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kolom `acak` berisi angka acak dari distribusi normal, generator NumPy dari kategori Python untuk Data, dengan seed berbeda untuk kedua snapshot. Tidak ada hubungan apa pun dengan berhenti atau tidaknya seorang member. Random forest ini sengaja tanpa `min_samples_leaf`, sehingga pohonnya boleh tumbuh sampai daun berisi satu member.',
      ),
      p(
        'Hasilnya, kolom acak murni berada di urutan ketiga, 0,183, di atas belanja, umur, dan banyaknya kunjungan. Sebabnya ada pada cara angka ini dihitung. Impurity importance dihitung di training snapshot, dari pohon yang sedang menghafal. Kolom angka acak punya 147 nilai berbeda, sehingga ia menawarkan banyak sekali titik potong, dan pohon yang dalam memakainya untuk memisahkan member-member terakhir yang belum terpisah. Belanja juga punya banyak nilai berbeda, dan kolom acak tetap mengalahkannya. Itu bukti bahwa urutan impurity importance tidak bisa dibaca sebagai urutan kegunaan. Dokumentasi scikit-learn menyebut kedua kelemahan ini, dihitung dari training set dan condong ke fitur dengan banyak nilai berbeda.',
      ),

      h2('3. Permutation importance di test snapshot'),
      code(
        'python',
        `
        perm = permutation_importance(rf_acak, churn_uji[fitur_acak], churn_uji["berhenti"], scoring="roc_auc", n_repeats=30, random_state=0)
        tabel = pd.DataFrame({"impurity": rf_acak.feature_importances_, "permutation": perm.importances_mean, "std": perm.importances_std}, index=fitur_acak).round(3)
        tabel.sort_values("permutation", ascending=False)
        `,
      ),
      code(
        'text',
        `
                              impurity  permutation    std
        hari_sejak_terakhir      0.278        0.181  0.030
        kunjungan_per_minggu     0.221        0.020  0.013
        kunjungan                0.069        0.012  0.007
        umur_hari                0.110       -0.000  0.012
        belanja                  0.139       -0.002  0.011
        acak                     0.183       -0.012  0.012
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`permutation_importance` bekerja di test snapshot yang tidak dipakai melatih. Untuk setiap kolom, nilai-nilainya diacak urutannya di antara 215 member, sehingga keterangan di kolom itu hilang tetapi sebarannya tetap sama. AUC dihitung ulang, dan penurunannya dari AUC asli adalah importance kolom itu. `n_repeats=30` mengulang pengacakan 30 kali, sehingga ada rata-rata dan standard deviation. `random_state` membuat pengacakannya sama setiap kali dijalankan.',
      ),
      p(
        'Gambarnya sekarang jauh lebih jelas. Mengacak hari sejak kunjungan terakhir menurunkan AUC 0,181, besar sekali. Laju kunjungan dan banyaknya kunjungan sedikit membantu, 0,020 dan 0,012. Umur dan belanja praktis nol. Kolom acak -0,012, artinya mengacaknya kebetulan sedikit memperbaiki AUC, angka yang masih di dalam standard deviation-nya sendiri, 0,012. Bila penurunan lebih kecil dari standard deviation-nya, fitur itu dibaca tidak dipakai.',
      ),
      code(
        'python',
        `
        fig, ax = plt.subplots(figsize=(7, 4))
        urut = tabel.sort_values("permutation")
        posisi = np.arange(len(urut))
        ax.barh(posisi + 0.2, urut["impurity"], height=0.4, color="C0", label="impurity, training snapshot")
        ax.barh(posisi - 0.2, urut["permutation"], height=0.4, xerr=urut["std"], color="C1", label="permutation, test snapshot")
        ax.set_yticks(posisi, urut.index)
        ax.axvline(0, color="black", linewidth=0.8)
        ax.set_xlabel("importance")
        ax.legend(loc="center right")
        fig.tight_layout()
        `,
      ),
      image(
        '/images/data-science/ml/4-2-importance.png',
        'Grafik batang mendatar berpasangan untuk enam fitur, dari atas ke bawah hari_sejak_terakhir, kunjungan_per_minggu, kunjungan, umur_hari, belanja, dan acak. Batang biru, impurity importance di training snapshot, semuanya positif, paling panjang 0,278 untuk hari_sejak_terakhir, lalu 0,221, 0,069, 0,110, 0,139, dan 0,183 untuk acak. Batang oranye, permutation importance di test snapshot dengan garis hitam sebaran, hanya panjang untuk hari_sejak_terakhir, sekitar 0,18, sangat pendek untuk kunjungan_per_minggu dan kunjungan, hampir nol untuk umur_hari dan belanja, dan sedikit negatif untuk acak. Garis tegak hitam menandai nol.',
        690,
        390,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        '`barh` menggambar batang mendatar, dan `posisi + 0.2` serta `posisi - 0.2` menggeser kedua batang supaya berdampingan di setiap fitur. `xerr` menambahkan garis sebaran dari standard deviation. `axvline` menggambar garis nol, karena di permutation importance angka di sekitar nol adalah informasi penting. Kolom acak, batang biru yang ketiga terpanjang, hampir tidak punya batang oranye.',
      ),

      h2('4. Untuk model apa pun'),
      code(
        'python',
        `
        logistik = make_pipeline(StandardScaler(), LogisticRegression()).fit(churn_latih[fitur_churn], churn_latih["berhenti"])
        perm_log = permutation_importance(logistik, churn_uji[fitur_churn], churn_uji["berhenti"], scoring="roc_auc", n_repeats=30, random_state=0)
        pd.DataFrame({"koefisien": logistik[-1].coef_[0], "permutation": perm_log.importances_mean}, index=fitur_churn).round(3)
        `,
      ),
      code(
        'text',
        `
                              koefisien  permutation
        kunjungan                -0.362        0.022
        belanja                  -0.169        0.005
        hari_sejak_terakhir       0.940        0.134
        umur_hari                 0.324       -0.002
        kunjungan_per_minggu     -0.777        0.017
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Regresi logistik yang dipakai Bu Rina tidak punya `feature_importances_`, tetapi `permutation_importance` hanya butuh model yang bisa menebak, sehingga ia bekerja untuk pipeline ini juga. Pipeline diacak di kolom mentahnya, dan `StandardScaler` di dalamnya ikut bekerja seperti biasa. `logistik[-1]` adalah langkah terakhir, regresi logistik itu sendiri.',
      ),
      p(
        'Karena fitur sudah distandardisasi di sub-bab 3.1, koefisiennya kini per satu standard deviation dan besarnya boleh dibandingkan, hal yang dilarang di sub-bab 2.2 saat satuannya masih rupiah dan hari. Kedua cara sepakat soal yang terpenting. Hari sejak kunjungan terakhir punya koefisien terbesar, 0,940, dan permutation importance terbesar, 0,134. Untuk fitur lain urutannya tidak sama, misalnya laju kunjungan per minggu punya koefisien besar, -0,777, tetapi permutation importance kecil, 0,017. Keduanya menjawab pertanyaan berbeda. Koefisien menyatakan perubahan tebakan bila satu fitur berubah dan fitur lain tetap, sedangkan permutation importance menyatakan berapa banyak AUC di test snapshot hilang bila satu kolom dirusak.',
      ),

      h2('5. Fitur kembar'),
      code(
        'python',
        `
        round(churn_latih["kunjungan"].corr(churn_latih["belanja"]), 2), round(churn_latih["kunjungan"].corr(churn_latih["kunjungan_per_minggu"]), 2)
        `,
      ),
      code('text', `(np.float64(0.98), np.float64(0.23))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Banyaknya kunjungan dan total belanja hampir kembar, korelasinya 0,98, karena member yang lebih sering datang tentu belanja lebih banyak. Laju per minggu jauh lebih lepas, 0,23, karena ia membagi kunjungan dengan umur keanggotaan. Fitur kembar menimbulkan masalah bagi permutation importance. Saat kunjungan diacak, belanja masih membawa keterangan yang hampir sama, sehingga model tidak kehilangan banyak, dan kunjungan terlihat kurang penting dari keterangan yang sebenarnya ia bawa.',
      ),
      code(
        'python',
        `
        tanpa = ["kunjungan", "hari_sejak_terakhir", "umur_hari", "kunjungan_per_minggu"]
        log_tanpa = make_pipeline(StandardScaler(), LogisticRegression()).fit(churn_latih[tanpa], churn_latih["berhenti"])
        perm_tanpa = permutation_importance(log_tanpa, churn_uji[tanpa], churn_uji["berhenti"], scoring="roc_auc", n_repeats=30, random_state=0)
        pd.Series(perm_tanpa.importances_mean, index=tanpa).round(3)
        `,
      ),
      code(
        'text',
        `
        kunjungan               0.037
        hari_sejak_terakhir     0.138
        umur_hari              -0.002
        kunjungan_per_minggu    0.020
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tanpa kembarannya, permutation importance kunjungan naik dari 0,022 menjadi 0,037. Keterangannya tidak berubah, yang berubah hanya tidak ada lagi kolom lain yang bisa menggantikannya saat ia diacak. Untuk fitur yang berkorelasi tinggi, importance dibaca bersama sebagai satu kelompok, misalnya seberapa sering dan seberapa banyak member berbelanja, bukan satu per satu.',
      ),
      callout(
        'warning',
        'Importance bukan sebab',
        'Hari sejak kunjungan terakhir paling dipakai model untuk menebak siapa yang berhenti. Itu tidak berarti hari sejak kunjungan terakhir menyebabkan member berhenti. Ia gejala, member yang sudah mulai pergi memang lama tidak datang. Seperti korelasi di sub-bab 4.3 kategori Analisis dan Visualisasi Data, feature importance menjelaskan apa yang dipakai model, bukan apa yang harus diubah di dunia nyata.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu. Bila permutation importance kolom acak dihitung di training snapshot, tempat random forest itu dilatih, angkanya di sekitar nol, positif, atau negatif?',
      ),
      code(
        'python',
        `
        perm_latih = permutation_importance(rf_acak, churn_latih[fitur_acak], churn_latih["berhenti"], scoring="roc_auc", n_repeats=30, random_state=0)
        pd.Series(perm_latih.importances_mean, index=fitur_acak).round(3)
        `,
      ),
      code(
        'text',
        `
        kunjungan               0.000
        belanja                 0.003
        hari_sejak_terakhir     0.080
        umur_hari               0.001
        kunjungan_per_minggu    0.005
        acak                    0.022
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Di training snapshot, kolom acak bernilai positif, 0,022, lebih besar dari belanja, umur, banyaknya kunjungan, dan laju per minggu. Pohon-pohon yang menghafal memang memakai kolom acak untuk memisahkan member training snapshot, sehingga merusaknya merusak hafalan itu. Permutation importance hanya jujur bila diukur di data yang tidak dipakai melatih, alasan yang sama dengan test set di sub-bab 1.3.',
      ),

      h2('Rangkuman'),
      ul(
        '`feature_importances_` random forest dihitung dari training set dan memberi kolom acak murni 0,183, urutan ketiga.',
        'Permutation importance mengacak satu kolom di data yang tidak dipakai melatih dan mengukur turunnya skor. Kolom acak mendapat -0,012, di dalam sebarannya sendiri.',
        'Permutation importance bekerja untuk model apa pun, termasuk pipeline regresi logistik.',
        'Hari sejak kunjungan terakhir paling penting menurut semua cara, 0,181 untuk random forest dan 0,134 untuk regresi logistik.',
        'Fitur kembar berbagi importance. Tanpa belanja, importance kunjungan naik dari 0,022 menjadi 0,037.',
        'Importance menjelaskan model, bukan sebab di dunia nyata.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menjawab pertanyaan Bu Rina dengan satu kalimat dan satu catatan. Keterangan yang paling dipakai model adalah sudah berapa lama member tidak datang, jauh di atas yang lain, dan seberapa sering serta seberapa banyak ia berbelanja ikut membantu sedikit. Catatannya, ini tanda, bukan sebab, sehingga yang bisa dilakukan adalah menghubungi member lebih cepat saat jeda kunjungannya mulai panjang, bukan mengubah angka itu sendiri. Daftar `feature_importances_` yang sempat ia tempel di draf laporan dihapus, karena di dalamnya belanja terlihat lebih penting dari yang ditunjukkan pengukuran di test snapshot.',
      ),
      steps(
        {
          title: 'Ukur dengan permutation importance',
          body: 'Di test set atau test snapshot, dengan `scoring` yang sama dengan ukuran model, misalnya `"roc_auc"`.',
        },
        {
          title: 'Ulangi pengacakan',
          body: '`n_repeats` cukup besar, lalu baca rata-rata bersama standard deviation-nya.',
        },
        {
          title: 'Tambahkan kolom acak sebagai pembanding',
          body: 'Fitur yang tidak lebih penting dari kolom acak tidak dipakai model.',
        },
        {
          title: 'Kelompokkan fitur kembar',
          body: 'Periksa korelasi, lalu baca importance fitur yang berkorelasi tinggi bersama-sama.',
        },
        {
          title: 'Tulis sebagai penjelasan model',
          body: 'Bukan sebagai sebab, dan bukan sebagai saran mengubah angka fitur itu.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: The feature names should match those that were passed during fit.` dengan `Feature names seen at fit time, yet now missing: - acak`',
            'Data untuk `permutation_importance` tidak punya kolom yang dipakai saat `fit`',
            'Kirim kolom yang sama persis, misalnya `churn_uji[fitur_acak]`',
          ],
          [
            "`NotFittedError: This RandomForestClassifier instance is not fitted yet. Call 'fit' with appropriate arguments before using this estimator.`",
            '`feature_importances_` dibaca dari model yang belum dilatih',
            'Panggil `fit` dulu',
          ],
          [
            'Tidak ada error, hampir semua permutation importance nol atau negatif, hari sejak kunjungan terakhir hanya 0,037',
            '`scoring` tidak diberikan, sehingga yang dipakai akurasi bawaan model, yang hanya berubah bila tebakan melewati threshold 0,5',
            'Berikan `scoring="roc_auc"` atau ukuran lain yang dipakai untuk menilai model',
          ],
          [
            'Tidak ada error, kolom yang tidak masuk akal mendapat impurity importance tinggi',
            'Impurity importance dihitung di training set dan condong ke fitur dengan banyak nilai berbeda',
            'Pakai permutation importance di data yang tidak dipakai melatih',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Melaporkan `feature_importances_` apa adanya',
            'Angkanya datang dari model dan jumlahnya rapi, 1',
            'Kolom acak murni mendapat 0,183, di atas tiga fitur asli',
          ],
          [
            'Menghitung permutation importance di training set',
            'Datanya lebih banyak dan sudah tersedia',
            'Kolom acak mendapat 0,022, positif, karena model menghafalnya',
          ],
          [
            'Membaca fitur kembar satu per satu',
            'Setiap kolom punya angkanya sendiri',
            'Kunjungan 0,022 saat ada belanja, 0,037 tanpa belanja. Keterangannya dibagi dua',
          ],
          [
            'Menyimpulkan fitur terpenting sebagai sebab',
            'Model paling bergantung padanya',
            'Hari sejak kunjungan terakhir adalah gejala member yang pergi, bukan penyebabnya',
          ],
        ],
      ),

      references(
        {
          label: 'Permutation feature importance',
          href: 'https://scikit-learn.org/stable/modules/permutation_importance.html',
          source: 'scikit-learn',
          note: 'Cara kerja, fitur yang berkorelasi, dan kelemahan impurity importance',
        },
        {
          label: 'sklearn.inspection.permutation_importance',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.inspection.permutation_importance.html',
          source: 'scikit-learn',
        },
        {
          label: 'Permutation Importance vs Random Forest Feature Importance (MDI)',
          href: 'https://scikit-learn.org/stable/auto_examples/inspection/plot_permutation_importance.html',
          source: 'scikit-learn',
          note: 'Contoh resmi dengan kolom acak',
        },
      ),
    ],
  ),
  written(
    'clustering-k-means',
    'Clustering K-Means',
    19,
    'Mengelompokkan 285 member Kopi Pagi tanpa label dengan k-means pada tiga fitur RFM, kenapa standardization wajib, memilih banyaknya kelompok dengan inertia dan silhouette, membandingkan silhouette dengan data acak, lalu menamai kelompok dengan jujur sebagai segmen untuk tindakan, bukan tipe pelanggan yang ditemukan.',
    [
      p(
        'Di sub-bab 1.1, tabel jenis masalah machine learning menyimpan satu pertanyaan untuk bab ini. Member Kopi Pagi terbagi menjadi kelompok apa saja? Bu Rina ingin mengirim pesan yang berbeda, ucapan terima kasih untuk yang setia, pengingat untuk yang mulai jarang, dan tawaran khusus untuk yang sudah lama tidak datang. Tetapi tidak ada kolom yang memberi tahu siapa masuk kelompok mana.',
      ),
      p(
        'Regresi dan klasifikasi belajar dari jawaban yang sudah ada. Di sini tidak ada jawaban, sehingga model harus mencari sendiri baris-baris yang mirip. Itulah clustering, bagian dari unsupervised learning di sub-bab 1.1. Tanpa jawaban, tidak ada test set yang bisa menilai apakah kelompoknya benar, dan sub-bab ini banyak membahas cara menilai hasil yang tidak punya kunci jawaban.',
      ),

      terms(
        {
          term: 'clustering',
          meaning:
            'Mengelompokkan baris-baris yang mirip tanpa label, dibaca klas-te-ring. Hasilnya nomor kelompok untuk setiap baris. Arti kelompok itu harus dibaca manusia dari isinya.',
        },
        {
          term: 'k-means',
          meaning:
            'Cara clustering yang paling sering dipakai. Ia menaruh k titik pusat, memasukkan setiap baris ke pusat terdekat, memindahkan setiap pusat ke rata-rata anggotanya, lalu mengulang dua langkah terakhir sampai tidak ada yang berpindah. Banyaknya kelompok, k, ditentukan manusia.',
        },
        {
          term: 'RFM',
          meaning:
            'Singkatan recency, frequency, monetary, tiga keterangan klasik untuk mengenali pelanggan. Recency, sudah berapa lama sejak kunjungan terakhir. Frequency, seberapa sering datang. Monetary, seberapa banyak berbelanja.',
        },
        {
          term: 'centroid',
          meaning:
            'Titik pusat sebuah kelompok, yaitu rata-rata semua anggotanya untuk setiap fitur, dibaca sen-troid. Di scikit-learn tersimpan di `cluster_centers_`.',
        },
        {
          term: 'inertia',
          meaning:
            'Jumlah kuadrat jarak setiap baris ke centroid kelompoknya, dibaca i-ner-sya. Makin kecil, makin rapat kelompoknya. Ia selalu turun bila k ditambah, karena lebih banyak pusat berarti setiap baris lebih dekat ke salah satunya.',
        },
        {
          term: 'silhouette score',
          meaning:
            'Ukuran seberapa jelas kelompok-kelompok terpisah, dibaca si-lu-et. Untuk setiap baris dibandingkan jarak rata-rata ke anggota kelompoknya sendiri dengan jarak ke kelompok terdekat lainnya. Nilainya dari -1 sampai 1. Mendekati 1 berarti kelompoknya terpisah jelas, mendekati 0 berarti banyak baris berada di perbatasan.',
        },
        {
          term: 'n_init',
          meaning:
            'Berapa kali k-means dijalankan ulang dengan titik pusat awal yang berbeda. Hasil dengan inertia terkecil yang disimpan. Bab ini memakai 10, bersama `random_state` supaya hasilnya sama setiap kali.',
        },
      ),

      h2('1. Tabel member'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.preprocessing import StandardScaler
        from sklearn.cluster import KMeans
        from sklearn.metrics import silhouette_score
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        struk = df[df["id_member"].notna()].groupby("no_struk").agg(tanggal=("tanggal", "first"), id_member=("id_member", "first"), total=("total", "sum"))
        akhir = pd.Timestamp("2026-06-30")
        member = struk.groupby("id_member").agg(kunjungan=("tanggal", "count"), rata_belanja=("total", "mean"), terakhir=("tanggal", "max"), pertama=("tanggal", "min"))
        member["hari_sejak_terakhir"] = (akhir - member["terakhir"]).dt.days
        member["umur_hari"] = (akhir - member["pertama"]).dt.days
        member["kunjungan_per_minggu"] = (member["kunjungan"] / ((member["umur_hari"] + 1) / 7)).round(2)
        rfm = ["hari_sejak_terakhir", "kunjungan_per_minggu", "rata_belanja"]
        len(member), member[rfm].describe().loc[["mean", "std", "min", "max"]].round(1)
        `,
      ),
      code(
        'text',
        `
        (285,
               hari_sejak_terakhir  kunjungan_per_minggu  rata_belanja
         mean                 24.1                   1.0       30278.7
         std                  34.4                   0.8        7649.5
         min                   0.0                   0.1       12000.0
         max                 166.0                   3.5       73000.0)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        'Satu baris per member, dihitung dari seluruh data sampai 30 Juni, akhir data. Ketiga fitur RFM-nya hari sejak kunjungan terakhir, laju kunjungan per minggu dengan cara yang sama seperti `potret` di Bab 2, dan rata-rata belanja per struk. Rata-rata dipakai, bukan total, karena total belanja hampir kembar dengan banyaknya kunjungan, seperti yang terlihat di sub-bab 4.2. `describe` dari kategori Python untuk Data diambil empat barisnya saja dengan `loc`.',
      ),
      p(
        'Satuan ketiganya sangat berbeda. Recency dalam hari, sampai 166. Frequency dalam kunjungan per minggu, paling banyak 3,5. Monetary dalam rupiah, dari 12.000 sampai 73.000. K-means bekerja dengan jarak, dan perbedaan satuan ini langsung menjadi masalah.',
      ),

      h2('2. Tanpa standardization'),
      code(
        'python',
        `
        km_mentah = KMeans(n_clusters=3, n_init=10, random_state=0).fit(member[rfm])
        member.assign(kelompok=km_mentah.labels_).groupby("kelompok")[rfm].mean().round(1).assign(n=pd.Series(km_mentah.labels_).value_counts().sort_index().to_numpy()).reset_index()
        `,
      ),
      code(
        'text',
        `
           kelompok  hari_sejak_terakhir  kunjungan_per_minggu  rata_belanja    n
        0         0                 18.2                   1.2       30051.2  195
        1         1                 30.7                   0.7       42162.2   46
        2         2                 43.5                   0.6       18863.4   44
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`n_clusters=3` meminta tiga kelompok, dan `labels_` berisi nomor kelompok setiap member, dan rata-rata setiap fitur per kelompok adalah centroid-nya dalam satuan asli. `n` menghitung anggotanya. Ketiga kelompok terbelah hampir hanya oleh belanja, 42 ribu, 30 ribu, dan 19 ribu per struk, sedangkan recency dan frequency tidak banyak berbeda. Selisih belanja seribu rupiah dihitung seribu kali lebih jauh dari selisih satu hari. Ini masalah skala yang sama dengan regresi logistik di sub-bab 2.2, dan obatnya juga sama, `StandardScaler` dari sub-bab 3.1.',
      ),

      h2('3. Dengan standardization'),
      code(
        'python',
        `
        scaler = StandardScaler().fit(member[rfm])
        Z = scaler.transform(member[rfm])
        km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(Z)
        member["kelompok"] = km.labels_
        member.groupby("kelompok")[rfm].mean().round(1).assign(n=member["kelompok"].value_counts().sort_index()).reset_index()
        `,
      ),
      code(
        'text',
        `
           kelompok  hari_sejak_terakhir  kunjungan_per_minggu  rata_belanja    n
        0         0                 16.0                   0.7       29587.6  151
        1         1                 95.5                   0.2       32201.2   43
        2         2                  3.8                   2.0       30517.2   91
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Setelah ketiga fitur memakai satuan standard deviation, gambarnya berubah total. Kelompok 2 berisi 91 member yang rata-rata datang 3,8 hari lalu dan dua kali seminggu. Kelompok 0 berisi 151 member yang datang 16 hari lalu, 0,7 kali seminggu. Kelompok 1 berisi 43 member yang terakhir datang rata-rata 95,5 hari lalu, lebih dari tiga bulan. Belanja per struk ketiganya hampir sama, sekitar 30 ribu, sehingga yang membedakan member Kopi Pagi adalah kapan dan seberapa sering mereka datang, bukan seberapa banyak mereka belanja sekali datang.',
      ),
      p(
        'Clustering tidak memberi nama. Dari isinya, Dimas menamai kelompok 2 aktif, kelompok 0 sedang, dan kelompok 1 menghilang. Nomornya sendiri tidak berarti apa-apa, seperti yang terlihat di bagian Coba sendiri.',
      ),

      h2('4. Berapa kelompok?'),
      code(
        'python',
        `
        baris = []
        for k in range(2, 9):
            model = KMeans(n_clusters=k, n_init=10, random_state=0).fit(Z)
            baris.append({"k": k, "inertia": round(model.inertia_, 1), "silhouette": round(silhouette_score(Z, model.labels_), 3)})
        pd.DataFrame(baris)
        `,
      ),
      code(
        'text',
        `
           k  inertia  silhouette
        0  2    566.6       0.399
        1  3    414.8       0.324
        2  4    315.6       0.344
        3  5    262.7       0.336
        4  6    227.0       0.326
        5  7    188.6       0.341
        6  8    159.6       0.338
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Inertia turun terus dari 566,6 sampai 159,6, dan akan terus turun sampai setiap member punya kelompok sendiri. Karena itu inertia terkecil tidak pernah bisa dipakai untuk memilih k. Cara yang sering diajarkan adalah mencari siku, titik saat penurunannya mulai melambat, dan di tabel ini tidak ada siku yang jelas. Silhouette tertinggi di k sama dengan 2, 0,399, lalu berkisar 0,32 sampai 0,34 untuk k lainnya.',
      ),
      p(
        'Seberapa bagus 0,399? Clustering tidak punya baseline seperti `DummyRegressor`, sehingga Dimas membuatnya sendiri. Ia mengukur silhouette pada data yang pasti tidak punya kelompok, angka acak seragam dengan ukuran yang sama.',
      ),
      code(
        'python',
        `
        U = StandardScaler().fit_transform(np.random.default_rng(0).uniform(size=Z.shape))
        [(k, round(silhouette_score(U, KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(U)), 3)) for k in range(2, 6)]
        `,
      ),
      code('text', `[(2, 0.259), (3, 0.271), (4, 0.292), (5, 0.295)]`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`uniform` membuat 285 baris dan 3 kolom angka acak seragam antara 0 dan 1, tanpa kelompok apa pun. `fit_predict` melatih dan mengembalikan nomor kelompok sekaligus. Data tanpa kelompok pun mendapat silhouette 0,26 sampai 0,30, karena k-means selalu membagi data menjadi k bagian, ada atau tidak kelompok aslinya. Member Kopi Pagi hanya sedikit di atas itu, 0,324 untuk tiga kelompok.',
      ),
      callout(
        'info',
        'Yang boleh dan tidak boleh disimpulkan',
        'Member Kopi Pagi tidak terbagi menjadi tipe-tipe yang terpisah jelas. Mereka tersebar bersambung dari yang sangat aktif sampai yang sudah lama pergi, dan k-means memotong sebaran itu menjadi tiga. Tiga dipilih karena Bu Rina punya tiga tindakan, bukan karena data menunjukkan tiga. Kelompoknya sah dipakai sebagai segmen untuk tindakan, asal tidak dilaporkan sebagai tipe pelanggan yang ditemukan.',
      ),

      h2('5. Gambar ketiga segmen'),
      code(
        'python',
        `
        nama = {0: "sedang", 1: "menghilang", 2: "aktif"}
        fig, ax = plt.subplots(figsize=(7, 4.5))
        for kode, bentuk in [(2, "o"), (0, "s"), (1, "^")]:
            bagian = member[member["kelompok"] == kode]
            ax.scatter(bagian["hari_sejak_terakhir"], bagian["kunjungan_per_minggu"], s=22, marker=bentuk, alpha=0.8, color=f"C{kode}", label=f"{nama[kode]} ({len(bagian)})")
        ax.set_xlabel("hari sejak kunjungan terakhir, per 30 Juni")
        ax.set_ylabel("kunjungan per minggu")
        ax.legend(loc="upper right")
        fig.tight_layout()
        `,
      ),
      image(
        '/images/data-science/ml/4-3-kmeans.png',
        'Diagram sebar 285 member, sumbu mendatar hari sejak kunjungan terakhir per 30 Juni dari 0 sampai sekitar 166, sumbu tegak kunjungan per minggu dari sekitar 0,1 sampai 3,5. Lingkaran merah, aktif 91 member, berkumpul di kiri atas, hampir semuanya di bawah 15 hari dan di atas sekitar 1,2 kunjungan per minggu. Kotak biru, sedang 151 member, mengisi kiri bawah sampai sekitar 55 hari dengan kunjungan di bawah sekitar 1,4. Segitiga oranye, menghilang 43 member, tersebar di kanan dari sekitar 55 sampai 166 hari dengan kunjungan di bawah 0,8. Ketiga kelompok bersambung tanpa celah di antaranya.',
        690,
        440,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Setiap kelompok digambar terpisah dengan warna dan bentuk penanda sendiri, lingkaran, kotak, dan segitiga, supaya tetap terbedakan tanpa warna. Label legenda memuat banyaknya anggota. Belanja tidak digambar, karena ia tidak membedakan kelompok. Gambarnya menegaskan callout tadi. Tidak ada celah kosong di antara kelompok. Member di dekat perbatasan, misalnya yang datang sekali seminggu dan terakhir datang 10 hari lalu, bisa saja masuk kelompok sebelahnya.',
      ),

      h2('6. Yang tidak membedakan'),
      code(
        'python',
        `
        df["jam_angka"] = df["jam"].str.slice(0, 2).astype(int)
        selera = df[df["id_member"].notna()].groupby("id_member").agg(jam_rata=("jam_angka", "mean"), porsi_kopi=("kategori", lambda s: (s == "Kopi").mean()))
        member.join(selera).groupby("kelompok")[["jam_rata", "porsi_kopi"]].mean().round(2).reset_index()
        `,
      ),
      code(
        'text',
        `
           kelompok  jam_rata  porsi_kopi
        0         0     13.09        0.46
        1         1     12.72        0.46
        2         2     12.91        0.48
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Rafi menduga member aktif adalah pembeli kopi pagi, dan yang menghilang pembeli teh sore. Dimas memeriksanya. `str.slice(0, 2)` mengambil dua angka jam dari teks seperti `07:15`, dan `lambda` dari sub-bab 2.7 kategori Analisis dan Visualisasi Data menghitung bagian baris yang menunya kopi. `join` menempelkan kolom `selera` ke `member` menurut index yang sama, yaitu id member. Ketiga kelompok rata-rata datang sekitar jam 13 dan memesan kopi di 46 sampai 48 persen barisnya. Dugaan Rafi tidak didukung data. Laporan menyebutnya terus terang, kelompok-kelompok ini berbeda dalam kebiasaan datang, tidak dalam selera.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu. Bila `random_state` diganti dari 0 menjadi 1, apakah nomor kelompok setiap member tetap sama?',
      ),
      code(
        'python',
        `
        lain = KMeans(n_clusters=3, n_init=10, random_state=1).fit_predict(Z)
        pd.crosstab(member["kelompok"], lain).rename_axis(index=None, columns=None)
        `,
      ),
      code(
        'text',
        `
            0   1    2
        0   0   5  146
        1  43   0    0
        2   0  90    1
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Baris adalah nomor kelompok dengan `random_state=0`, kolom nomor dengan `random_state=1`, dan `rename_axis(index=None, columns=None)` hanya membuang judul sumbu supaya tabelnya ringkas. Nomornya bertukar. Yang tadi kelompok 1, menghilang, kini kelompok 0, dan yang tadi kelompok 2, aktif, kini kelompok 1. Kelompoknya hampir sama, hanya 6 dari 285 member yang pindah, 5 dari sedang ke aktif dan 1 sebaliknya, semuanya member di perbatasan. Nomor kelompok tidak boleh dipakai sebagai nama di sistem lain. Simpan nama yang dibaca dari isinya, misalnya aktif, sedang, dan menghilang.',
      ),

      h2('Rangkuman'),
      ul(
        'Clustering mengelompokkan baris yang mirip tanpa label. K-means menaruh k pusat dan memindahkannya ke rata-rata anggotanya sampai stabil.',
        'K-means bekerja dengan jarak, sehingga fitur wajib distandardisasi. Tanpanya, belanja dalam rupiah menentukan segalanya.',
        'Tiga segmen member, aktif 91, sedang 151, dan menghilang 43, berbeda dalam recency dan frequency, tidak dalam belanja per struk, jam, atau menu.',
        'Inertia selalu turun bila k ditambah. Silhouette tertinggi di k sama dengan 2, 0,399.',
        'Data acak seragam mendapat silhouette 0,26 sampai 0,30. Member Kopi Pagi hanya sedikit di atasnya, sehingga kelompoknya segmen untuk tindakan, bukan tipe yang ditemukan.',
        'Nomor kelompok berubah dengan `random_state`. Yang bermakna adalah isi kelompoknya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menyetujui tiga pesan. Member aktif mendapat ucapan terima kasih dan stempel ganda selama seminggu, member sedang mendapat pengingat menu baru, dan member yang menghilang mendapat tawaran khusus untuk kembali. Daftar voucher tetap dibuat dari model churn, karena segmen ini tidak dibuat untuk menebak siapa yang berhenti. Dimas menulis aturan pengelompokan di dokumen proyek dalam bentuk yang bisa diulang setiap bulan, fitur RFM per akhir bulan, `StandardScaler` dan `KMeans` yang sama, lalu nama dibaca dari centroid, bukan dari nomor. Di bagian batas laporan ia menulis bahwa silhouette hanya sedikit di atas data acak, sehingga member di perbatasan bisa berpindah segmen dari bulan ke bulan tanpa perubahan perilaku yang berarti.',
      ),
      steps(
        {
          title: 'Susun satu baris per entitas',
          body: 'Untuk member, fitur RFM pada satu tanggal, dengan satuan yang jelas.',
        },
        {
          title: 'Standardisasi fiturnya',
          body: '`StandardScaler` sebelum `KMeans`, karena k-means bekerja dengan jarak.',
        },
        {
          title: 'Bandingkan beberapa k',
          body: 'Inertia dan silhouette, lalu silhouette data acak seragam sebagai baseline.',
        },
        {
          title: 'Baca dan namai centroid',
          body: 'Rata-rata setiap fitur per kelompok dalam satuan asli, beserta banyaknya anggota.',
        },
        {
          title: 'Periksa yang tidak membedakan',
          body: 'Fitur lain per kelompok, supaya cerita tentang kelompok tidak melebihi datanya.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: Number of labels is 1. Valid values are 2 to n_samples - 1 (inclusive)`',
            '`silhouette_score` diberi label yang semuanya satu kelompok',
            'Silhouette butuh paling sedikit dua kelompok. Mulai perulangan k dari 2',
          ],
          [
            "`ValueError: could not convert string to float: 'Bogor'`",
            'Kolom teks seperti cabang ikut masuk ke `KMeans`',
            'Pilih kolom angka saja, atau ubah kategori dengan `OneHotEncoder` dulu',
          ],
          [
            'Tidak ada error, kelompok hanya berbeda dalam satu fitur',
            'Fitur tidak distandardisasi, dan fitur dengan angka terbesar menguasai jarak',
            '`StandardScaler` sebelum `KMeans`',
          ],
          [
            'Tidak ada error, nomor kelompok berubah setiap dijalankan',
            '`random_state` tidak diberikan, atau nomornya dipakai sebagai nama',
            'Beri `random_state`, dan namai kelompok dari centroid-nya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan k-means pada fitur mentah',
            'Angka aslinya lebih mudah dibaca',
            'Tiga kelompok terbelah hanya oleh belanja, 42 ribu, 30 ribu, dan 19 ribu',
          ],
          [
            'Memilih k dari inertia terkecil',
            'Inertia mengukur kerapatan kelompok',
            'Inertia selalu turun bila k ditambah, dari 566,6 di k 2 sampai 159,6 di k 8',
          ],
          [
            'Melaporkan kelompok sebagai tipe pelanggan yang ditemukan',
            'K-means selalu menemukan kelompok',
            'Data acak tanpa kelompok pun mendapat silhouette 0,26 sampai 0,30',
          ],
          [
            'Menebak arti kelompok dari dugaan',
            'Ceritanya terdengar masuk akal',
            'Jam dan porsi kopi sama di ketiga kelompok. Dugaan pembeli kopi pagi tidak didukung data',
          ],
        ],
      ),

      references(
        {
          label: 'Clustering, K-means',
          href: 'https://scikit-learn.org/stable/modules/clustering.html#k-means',
          source: 'scikit-learn',
          note: 'Cara kerja k-means, inertia, dan n_init',
        },
        {
          label: 'sklearn.cluster.KMeans',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.cluster.KMeans.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.metrics.silhouette_score',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.silhouette_score.html',
          source: 'scikit-learn',
        },
        {
          label: 'Selecting the number of clusters with silhouette analysis on KMeans clustering',
          href: 'https://scikit-learn.org/stable/auto_examples/cluster/plot_kmeans_silhouette_analysis.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),
  written(
    'pca',
    'PCA',
    18,
    'Meringkas tujuh fitur member menjadi beberapa komponen dengan principal component analysis, membaca explained variance dan loading, mengenali komponen yang lahir dari porsi menu yang saling mengunci, menggambar ketiga segmen di dua dimensi, dan mengenali kapan PCA benar-benar meringkas, seperti dua fitur kembar yang menjadi satu.',
    [
      p(
        'Segmen di sub-bab 4.3 dibuat dari tiga fitur, cukup sedikit untuk digambar di satu bidang. Rafi ingin melihat member dengan semua keterangan yang ada, termasuk umur keanggotaan, jam rata-rata datang, porsi kopi, dan porsi teh, tujuh fitur sekaligus. Tujuh dimensi tidak bisa digambar, dan membaca tujuh kolom untuk 285 member juga tidak mungkin.',
      ),
      p(
        'PCA membuat sumbu-sumbu baru dari fitur asli, diurutkan dari yang menangkap sebaran data paling banyak. Bila dua atau tiga sumbu pertama sudah menangkap sebagian besar sebaran, data tujuh dimensi bisa dilihat di dua dimensi tanpa banyak kehilangan. Bila tidak, PCA juga memberi tahu hal itu, dan itu sama pentingnya.',
      ),

      terms(
        {
          term: 'PCA',
          meaning:
            'Singkatan principal component analysis, dibaca per huruf, pi-si-ei. Cara membuat sumbu baru dari kombinasi fitur asli, sumbu pertama searah dengan sebaran data yang paling besar, sumbu kedua tegak lurus dengannya dengan sebaran terbesar berikutnya, dan seterusnya.',
        },
        {
          term: 'principal component',
          meaning:
            'Satu sumbu baru hasil PCA, disingkat PC. PC1 adalah sumbu pertama, PC2 sumbu kedua. Setiap komponen adalah jumlah semua fitur asli yang masing-masing dikali bobotnya.',
        },
        {
          term: 'explained variance ratio',
          meaning:
            'Bagian sebaran data yang ditangkap setiap komponen, tersimpan di `explained_variance_ratio_`. Jumlah semua komponennya 1. Bila PC1 0,8, sumbu itu saja sudah membawa 80 persen sebaran data.',
        },
        {
          term: 'loading',
          meaning:
            'Bobot setiap fitur asli di sebuah komponen, tersimpan di `components_`. Fitur dengan bobot besar dan bertanda sama bergerak searah di komponen itu, fitur dengan tanda berlawanan bergerak berlawanan. Dibaca lou-ding.',
        },
        {
          term: 'dimensionality reduction',
          meaning:
            'Mengurangi banyaknya fitur dengan menyimpan sebagian komponen saja, misalnya dua komponen pertama untuk digambar. Selalu ada keterangan yang hilang, dan explained variance ratio memberi tahu berapa banyak.',
        },
      ),

      h2('1. Tujuh fitur, tujuh komponen'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.preprocessing import StandardScaler
        from sklearn.cluster import KMeans
        from sklearn.decomposition import PCA
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        df["jam_angka"] = df["jam"].str.slice(0, 2).astype(int)
        struk = df[df["id_member"].notna()].groupby("no_struk").agg(tanggal=("tanggal", "first"), id_member=("id_member", "first"), total=("total", "sum"))
        akhir = pd.Timestamp("2026-06-30")
        member = struk.groupby("id_member").agg(kunjungan=("tanggal", "count"), rata_belanja=("total", "mean"), terakhir=("tanggal", "max"), pertama=("tanggal", "min"))
        member["hari_sejak_terakhir"] = (akhir - member["terakhir"]).dt.days
        member["umur_hari"] = (akhir - member["pertama"]).dt.days
        member["kunjungan_per_minggu"] = (member["kunjungan"] / ((member["umur_hari"] + 1) / 7)).round(2)
        selera = df[df["id_member"].notna()].groupby("id_member").agg(jam_rata=("jam_angka", "mean"), porsi_kopi=("kategori", lambda s: (s == "Kopi").mean()), porsi_teh=("kategori", lambda s: (s == "Teh").mean()))
        member = member.join(selera)
        tujuh = ["hari_sejak_terakhir", "kunjungan_per_minggu", "rata_belanja", "umur_hari", "jam_rata", "porsi_kopi", "porsi_teh"]
        Z7 = StandardScaler().fit_transform(member[tujuh])
        pca = PCA().fit(Z7)
        pca.explained_variance_ratio_.round(3), pca.explained_variance_ratio_.cumsum().round(3)
        `,
      ),
      code(
        'text',
        `
        (array([0.272, 0.225, 0.151, 0.129, 0.112, 0.057, 0.054]),
         array([0.272, 0.497, 0.648, 0.777, 0.889, 0.946, 1.   ]))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        'Tabel member sama dengan sub-bab 4.3, ditambah umur keanggotaan dan porsi teh. Ketujuh fitur distandardisasi lebih dulu, karena PCA mencari arah dengan sebaran terbesar, dan tanpa standardization sebaran rupiah akan menang begitu saja, seperti di bagian Coba sendiri. `PCA()` tanpa argumen membuat komponen sebanyak fiturnya, tujuh. `cumsum` dari kategori Python untuk Data menjumlahkan bagian sebaran secara berurutan.',
      ),
      p(
        'PC1 menangkap 27,2 persen sebaran, PC2 22,5 persen, dan keduanya bersama 49,7 persen. Tidak ada komponen yang mendominasi. Keterangan member Kopi Pagi tersebar di banyak arah, sehingga gambar dua dimensi nanti hanya memperlihatkan separuh cerita. Hal itu wajib ditulis di setiap gambar PCA, misalnya di label sumbunya.',
      ),

      h2('2. Membaca komponen'),
      code(
        'python',
        `pd.DataFrame(pca.components_[:2], columns=tujuh, index=["PC1", "PC2"]).round(2).T`,
      ),
      code(
        'text',
        `
                               PC1   PC2
        hari_sejak_terakhir  -0.22  0.66
        kunjungan_per_minggu  0.17 -0.64
        rata_belanja         -0.37 -0.08
        umur_hari            -0.14  0.23
        jam_rata              0.34  0.13
        porsi_kopi           -0.55 -0.21
        porsi_teh             0.60  0.17
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`components_` berisi loading, satu baris per komponen dan satu kolom per fitur. Dua baris pertama dijadikan tabel lalu dibalik dengan `.T` supaya setiap fitur satu baris. Bobot terbesar di PC1 adalah porsi teh, 0,60, dan porsi kopi, -0,55, dengan tanda berlawanan. Member dengan nilai PC1 tinggi memesan lebih banyak teh dan lebih sedikit kopi, belanja per struknya lebih kecil, -0,37, dan datang lebih siang, 0,34. PC1 adalah poros teh lawan kopi.',
      ),
      p(
        'PC2 didominasi hari sejak kunjungan terakhir, 0,66, dan laju kunjungan per minggu, -0,64, juga berlawanan. Member dengan PC2 tinggi sudah lama tidak datang dan jarang datang. PC2 adalah poros menghilang lawan aktif, poros yang sama dengan segmen sub-bab 4.3. Arah plus dan minus sebuah komponen sendiri tidak bermakna. Yang bermakna adalah fitur mana yang searah dan mana yang berlawanan di dalamnya.',
      ),

      h2('3. Kenapa kopi lawan teh menjadi yang pertama'),
      code(
        'python',
        `
        round(member["porsi_kopi"].corr(member["porsi_teh"]), 2), round(member["porsi_kopi"].corr(member["rata_belanja"]), 2), round(member["porsi_teh"].corr(member["jam_rata"]), 2), round(member["hari_sejak_terakhir"].corr(member["kunjungan_per_minggu"]), 2)
        `,
      ),
      code('text', `(np.float64(-0.58), np.float64(0.15), np.float64(0.22), np.float64(-0.56))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      code(
        'python',
        `
        df.groupby("kategori").agg(harga_rata=("harga", "mean"), jam_rata=("jam_angka", "mean")).round(1).reset_index()
        `,
      ),
      code(
        'text',
        `
          kategori  harga_rata  jam_rata
        0     Kopi     18135.8      12.3
        1  Makanan     18025.3      13.0
        2      Teh     12396.8      14.3
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Porsi kopi dan porsi teh berkorelasi -0,58, korelasi yang kuat. Sebabnya sederhana. Porsi kopi, teh, dan makanan adalah bagian dari keseluruhan yang sama, jumlahnya selalu 1, sehingga lebih banyak teh pasti menyisakan lebih sedikit tempat untuk kopi. Hubungan yang dipaksa oleh cara fitur dihitung ini menjadi arah sebaran terbesar, dan PCA menjadikannya PC1. Tabel per kategori menjelaskan dua bobot lainnya. Teh rata-rata lebih murah, 12.397 rupiah dibanding 18.136 untuk kopi, dan dipesan lebih siang, sekitar jam 14 dibanding jam 12.',
      ),
      p(
        'Pelajarannya penting. Komponen pertama adalah arah sebaran terbesar, bukan arah yang paling penting untuk pertanyaan Bu Rina. Sub-bab 4.3 memperlihatkan bahwa segmen member tidak berbeda dalam porsi kopi, sehingga PC1 jauh kurang berguna untuk memahami siapa yang aktif dan siapa yang menghilang. Yang lebih berguna adalah PC2, dengan korelasi recency dan frequency -0,56.',
      ),

      h2('4. Ketiga segmen di dua dimensi'),
      code(
        'python',
        `
        rfm = ["hari_sejak_terakhir", "kunjungan_per_minggu", "rata_belanja"]
        member["kelompok"] = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(StandardScaler().fit_transform(member[rfm]))
        proyeksi = PCA(n_components=2).fit_transform(Z7)
        nama = {0: "sedang", 1: "menghilang", 2: "aktif"}
        fig, ax = plt.subplots(figsize=(7, 4.5))
        for kode, bentuk in [(2, "o"), (0, "s"), (1, "^")]:
            pilih = (member["kelompok"] == kode).to_numpy()
            ax.scatter(proyeksi[pilih, 0], proyeksi[pilih, 1], s=22, marker=bentuk, alpha=0.8, color=f"C{kode}", label=nama[kode])
        ax.set_xlabel(f"PC1, {pca.explained_variance_ratio_[0] * 100:.0f} persen variance")
        ax.set_ylabel(f"PC2, {pca.explained_variance_ratio_[1] * 100:.0f} persen variance")
        ax.legend(loc="upper left", bbox_to_anchor=(1.0, 1.0))
        fig.tight_layout()
        `,
      ),
      image(
        '/images/data-science/ml/4-4-pca.png',
        'Diagram sebar 285 member pada dua sumbu PCA, sumbu mendatar PC1 dengan 27 persen variance dari sekitar -5 sampai 6, sumbu tegak PC2 dengan 23 persen variance dari sekitar -2,5 sampai 4,3. Lingkaran merah, aktif, berkumpul di bawah, PC2 di antara sekitar -2,6 dan -0,4. Kotak biru, sedang, berada di tengah, PC2 di sekitar -1 sampai 2. Segitiga oranye, menghilang, tersebar di atas, PC2 dari sekitar 0,4 sampai 4,3. Ketiga kelompok tersebar lebar di sepanjang PC1 dan bertumpuk di sumbu itu, tetapi tersusun berlapis dari bawah ke atas di sepanjang PC2.',
        690,
        440,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Segmen dibuat ulang persis seperti sub-bab 4.3, dari tiga fitur RFM. `PCA(n_components=2).fit_transform` menyimpan dua komponen saja dan langsung mengubah setiap member menjadi dua angka. `pilih` diubah menjadi array NumPy dengan `to_numpy`, karena `proyeksi` adalah array, bukan DataFrame. Label sumbu dihitung dari `pca` sendiri, sehingga persentasenya tidak bisa salah ketik.',
      ),
      code(
        'python',
        `
        pd.DataFrame(proyeksi, columns=["pc1", "pc2"], index=member.index).groupby(member["kelompok"]).mean().round(2).reset_index()
        `,
      ),
      code(
        'text',
        `
           kelompok   pc1   pc2
        0         0  0.09  0.12
        1         1 -0.90  2.11
        2         2  0.28 -1.20
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Rata-rata PC2 per segmen tersusun rapi, aktif -1,20, sedang 0,12, menghilang 2,11, jarak lebih dari tiga satuan dari ujung ke ujung. Di PC1, jaraknya jauh lebih kecil. Gambar dan tabel ini sepakat dengan sub-bab 4.3. Segmen member berbeda di poros aktif lawan menghilang, bukan di poros selera menu.',
      ),

      h2('5. Saat PCA benar-benar meringkas'),
      p(
        'Untuk tujuh fitur member, dua komponen hanya membawa separuh sebaran. Bandingkan dengan dua fitur kembar dari sub-bab 4.2, banyaknya kunjungan dan total belanja.',
      ),
      code(
        'python',
        `
        kembar = StandardScaler().fit_transform(member[["kunjungan"]].assign(belanja=struk.groupby("id_member")["total"].sum()))
        PCA().fit(kembar).explained_variance_ratio_.round(3)
        `,
      ),
      code('text', `array([0.994, 0.006])`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Total belanja per member dihitung dari `struk`, lalu ditempelkan di samping banyaknya kunjungan. Satu komponen membawa 99,4 persen sebaran kedua kolom, dan komponen kedua hanya 0,6 persen. Dua kolom itu sebenarnya satu keterangan, seberapa banyak member berinteraksi dengan Kopi Pagi, sehingga PCA bisa meringkasnya menjadi satu angka hampir tanpa kehilangan. PCA meringkas dengan baik bila fitur-fiturnya saling berkorelasi kuat, dan meringkas dengan buruk bila setiap fitur membawa keterangan sendiri.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu. Bila ketujuh fitur tidak distandardisasi, berapa explained variance ratio PC1, dan fitur mana yang menguasainya?',
      ),
      code(
        'python',
        `
        PCA().fit(member[tujuh]).explained_variance_ratio_.round(3), pd.Series(PCA().fit(member[tujuh]).components_[0], index=tujuh).round(3).abs().idxmax()
        `,
      ),
      code('text', `(array([1., 0., 0., 0., 0., 0., 0.]), 'rata_belanja')`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'PC1 menangkap praktis seluruh sebaran, 1,0 setelah dibulatkan tiga angka, dan fitur dengan bobot terbesarnya adalah rata-rata belanja. `abs` mengabaikan tanda, dan `idxmax` mengambil nama fitur dengan nilai terbesar. Standard deviation belanja 7.649,5 rupiah dari sub-bab 4.3, sedangkan fitur lain paling besar puluhan. Tanpa standardization, PCA hanya menemukan kolom dengan angka terbesar, masalah yang sama dengan k-means di sub-bab 4.3.',
      ),

      h2('Rangkuman'),
      ul(
        'PCA membuat sumbu baru dari kombinasi fitur asli, diurutkan dari sebaran terbesar.',
        '`explained_variance_ratio_` memberi tahu berapa bagian sebaran yang dibawa setiap komponen. Untuk tujuh fitur member, dua komponen hanya 49,7 persen.',
        '`components_` berisi loading. PC1 member Kopi Pagi adalah teh lawan kopi, PC2 menghilang lawan aktif.',
        'Arah sebaran terbesar belum tentu yang paling berguna. PC1 lahir dari porsi menu yang jumlahnya selalu 1, dan jarak antar segmen di sana jauh lebih kecil daripada di PC2.',
        'PCA meringkas dengan baik fitur yang berkorelasi kuat. Kunjungan dan total belanja menjadi satu komponen dengan 99,4 persen.',
        'Tanpa standardization, satu fitur dengan angka terbesar menguasai PC1 sepenuhnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rafi memasang gambar bagian 4 di laporan bulanan, dengan satu kalimat di bawahnya. Sumbu tegak adalah gabungan sudah berapa lama dan seberapa sering member datang, sumbu mendatar adalah kebiasaan memesan teh atau kopi, dan kedua sumbu bersama hanya membawa separuh keterangan tentang member. Dimas menambahkan satu keputusan teknis. Untuk model churn, kunjungan dan total belanja tidak perlu dipakai bersama, cukup salah satu, karena keduanya membawa keterangan yang sama, seperti yang diperlihatkan PCA dan sub-bab 4.2.',
      ),
      steps(
        {
          title: 'Standardisasi fitur',
          body: '`StandardScaler` sebelum `PCA`, kecuali semua fitur memang bersatuan sama.',
        },
        {
          title: 'Fit PCA dengan semua komponen',
          body: 'Baca `explained_variance_ratio_` dan jumlah kumulatifnya.',
        },
        {
          title: 'Baca loading komponen pertama',
          body: 'Fitur mana yang searah dan mana yang berlawanan, lalu cari sebabnya di cara fitur dihitung.',
        },
        {
          title: 'Gambar dua komponen bila perlu',
          body: 'Tulis persentase variance di label sumbu supaya pembaca tahu berapa yang tidak terlihat.',
        },
        {
          title: 'Hubungkan dengan pertanyaannya',
          body: 'Komponen dengan sebaran terbesar belum tentu yang menjawab pertanyaan.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: n_components=8 must be between 0 and min(n_samples, n_features)=7 with svd_solver='covariance_eigh'`",
            'Diminta lebih banyak komponen daripada fitur yang ada',
            'Banyaknya komponen paling banyak sama dengan banyaknya fitur, di sini 7',
          ],
          [
            "`AttributeError: 'PCA' object has no attribute 'components_'`",
            '`components_` dibaca dari PCA yang belum di-fit',
            'Panggil `fit` atau `fit_transform` dulu',
          ],
          [
            'Tidak ada error, PC1 membawa hampir 100 persen dan hanya berisi satu fitur',
            'Fitur tidak distandardisasi, dan fitur dengan angka terbesar menguasai sebaran',
            '`StandardScaler` sebelum `PCA`',
          ],
          [
            'Tidak ada error, gambar dua komponen tidak memperlihatkan pola apa pun',
            'Dua komponen pertama hanya membawa sebagian kecil sebaran',
            'Baca `explained_variance_ratio_` dulu, dan jangan menyimpulkan apa pun dari gambar yang membawa sedikit sebaran',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan PCA pada fitur mentah',
            'PCA terasa seperti alat matematika yang tidak peduli satuan',
            'PC1 membawa 1,0 sebaran dan hanya berisi rata-rata belanja dalam rupiah',
          ],
          [
            'Menganggap PC1 sebagai hal terpenting tentang member',
            'Ia komponen pertama dan terbesar',
            'PC1 member Kopi Pagi adalah teh lawan kopi, yang memisahkan segmen jauh lebih sedikit daripada PC2',
          ],
          [
            'Menyimpan dua komponen tanpa memeriksa explained variance',
            'Dua dimensi cukup untuk digambar',
            'Dua komponen hanya membawa 49,7 persen sebaran tujuh fitur member',
          ],
          [
            'Memberi arti pada tanda plus dan minus sebuah komponen',
            'Angkanya terlihat seperti arah',
            'Yang bermakna hanya fitur mana yang searah dan mana yang berlawanan di dalam komponen itu',
          ],
        ],
      ),

      references(
        {
          label: 'Decomposing signals in components, PCA',
          href: 'https://scikit-learn.org/stable/modules/decomposition.html#pca',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.decomposition.PCA',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html',
          source: 'scikit-learn',
          note: 'explained_variance_ratio_ dan components_',
        },
        {
          label: 'Importance of Feature Scaling',
          href: 'https://scikit-learn.org/stable/auto_examples/preprocessing/plot_scaling_importance.html',
          source: 'scikit-learn',
          note: 'Contoh resmi PCA dengan dan tanpa standardization',
        },
      ),
    ],
  ),
  written(
    'menyimpan-model',
    'Menyimpan Model',
    17,
    'Menyimpan pipeline yang sudah dilatih dengan joblib, memuatnya di notebook baru tanpa melatih ulang, menyimpan metadata versi dan fitur di sampingnya, membandingkan ukuran file model, dan satu aturan keamanan yang tidak boleh dilanggar, jangan pernah memuat file model dari sumber yang tidak dipercaya.',
    [
      p(
        'Setiap Jumat, Rafi membuka notebook sub-bab 3.6 dan menjalankan semuanya dari awal, membaca CSV, menyusun fitur, melatih model final, lalu menebak tujuh hari ke depan. Di data Kopi Pagi semua itu hanya beberapa detik. Di proyek sungguhan, melatih bisa memakan berjam-jam, dan setiap kali dilatih ulang, model bisa berubah diam-diam bila datanya berubah, misalnya ada baris yang diperbaiki di CSV.',
      ),
      p(
        'Yang dibutuhkan adalah melatih sekali, menyimpan model yang sudah jadi ke sebuah file, lalu memuat file itu setiap kali tebakan diperlukan. Sub-bab 1.1 menyebut joblib, library yang ikut terpasang bersama scikit-learn, untuk pekerjaan ini. Sub-bab ini memakainya, dan membahas satu bahaya yang membuat file model harus diperlakukan seperti program, bukan seperti data.',
      ),

      terms(
        {
          term: 'model persistence',
          meaning:
            'Menyimpan model yang sudah dilatih ke file supaya bisa dimuat lagi persis sama tanpa melatih ulang, dibaca per-sis-ten. Judul halaman dokumentasi scikit-learn tentang hal ini.',
        },
        {
          term: 'joblib',
          meaning:
            'Library Python yang ikut terpasang bersama scikit-learn. `joblib.dump(objek, nama_file)` menyimpan objek Python ke file, dan `joblib.load(nama_file)` memuatnya kembali. Dibaca job-lib.',
        },
        {
          term: 'pickle',
          meaning:
            'Format bawaan Python untuk menyimpan hampir semua objek Python ke file, termasuk model yang sudah dilatih. joblib dibangun di atasnya. Saat dimuat, file pickle bisa menjalankan kode Python, dan dari sinilah bahayanya datang.',
        },
        {
          term: 'metadata',
          meaning:
            'Keterangan tentang sesuatu, bukan isinya sendiri. Untuk model, misalnya daftar fitur, periode data yang dipakai melatih, ukuran kesalahannya, dan versi setiap library saat model dibuat.',
        },
        {
          term: 'InconsistentVersionWarning',
          meaning:
            'Peringatan scikit-learn yang menurut dokumentasinya muncul saat model dimuat dengan versi scikit-learn yang berbeda dari versi saat disimpan. Dokumentasi yang sama menyebut memuat model dari versi yang berbeda tidak didukung.',
        },
      ),

      h2('1. Menyimpan'),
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
        import os
        import sys
        import json
        import joblib
        import numpy as np
        import sklearn
        final = Pipeline([("siapkan", preprocessor), ("model", LinearRegression())]).fit(data[fitur], data["struk"])
        joblib.dump(final, "model_struk_harian.joblib"), os.path.getsize("model_struk_harian.joblib")
        `,
      ),
      code('text', `(['model_struk_harian.joblib'], 3857)`, {
        caption: 'Keluaran asli dari kernel Jupyter, joblib 1.6.0',
      }),
      p(
        'Persiapannya sama dengan Bab 3, dan `final` adalah model final sub-bab 3.6, pipeline regresi linear yang dilatih dengan seluruh data Januari sampai Juni. `joblib.dump` menyimpan seluruh pipeline, termasuk `StandardScaler` dan `OneHotEncoder` yang sudah di-fit, ke satu file, lalu mengembalikan daftar nama file yang ditulisnya. Ekstensi `.joblib` hanya kebiasaan supaya jenis filenya mudah dikenali. File itu tersimpan di folder kerja notebook, folder yang sama dengan `transaksi.csv`.',
      ),
      p(
        '`os.path.getsize` dari library bawaan Python mengukur ukuran file dalam byte, 3.857 byte, kurang dari 4 kilobyte. Isinya hanya rata-rata dan standard deviation dari `StandardScaler`, daftar kategori dari `OneHotEncoder`, dan lima belas koefisien regresi linear beserta intercept-nya.',
      ),

      h2('2. Metadata di samping model'),
      code(
        'python',
        `
        info = {
            "model": "regresi linear dalam pipeline, sub-bab 3.6",
            "fitur": fitur,
            "dilatih_dengan": "2026-01-01 sampai 2026-06-30",
            "mae_test_set_mei_juni": 5.93,
            "python": sys.version.split()[0],
            "scikit_learn": sklearn.__version__,
            "pandas": pd.__version__,
            "numpy": np.__version__,
        }
        with open("model_struk_harian.json", "w") as f:
            json.dump(info, f, indent=2)
        print(open("model_struk_harian.json").read())
        `,
      ),
      code(
        'text',
        `
        {
          "model": "regresi linear dalam pipeline, sub-bab 3.6",
          "fitur": [
            "hari_ke",
            "hari",
            "gajian",
            "hujan_mm",
            "hujan_lebat",
            "suhu_c",
            "cabang"
          ],
          "dilatih_dengan": "2026-01-01 sampai 2026-06-30",
          "mae_test_set_mei_juni": 5.93,
          "python": "3.14.10",
          "scikit_learn": "1.9.1",
          "pandas": "3.1.0",
          "numpy": "2.5.4"
        }
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'File `.joblib` tidak memberi tahu fitur apa yang dibutuhkan, data apa yang dipakai melatih, atau versi library apa yang membuatnya. Dokumentasi scikit-learn menyarankan menyimpan keterangan itu, karena model hanya bisa dimuat dengan aman di lingkungan dengan versi yang sama. `info` adalah dictionary dari kategori Python untuk Data, dan `json.dump` menulisnya ke file teks dalam format JSON yang bisa dibaca manusia. `indent=2` membuat setiap kunci di baris sendiri, dan `open(...).read()` membaca seluruh isi file itu sebagai teks supaya bisa dicetak. `__version__` adalah versi setiap library yang sedang terpasang.',
      ),
      p(
        'MAE yang dicatat adalah 5,93 dari test set Mei dan Juni, ukuran untuk cara membuat model ini, seperti dibahas di sub-bab 3.6. Model final sendiri tidak punya test set lagi, karena Mei dan Juni sudah ikut dipakai melatihnya.',
      ),

      h2('3. Memuat di notebook baru'),
      p(
        'Rafi membuka notebook baru yang kosong, di folder yang sama. Tidak ada kode melatih, tidak ada `fit`, dan tidak ada persiapan fitur dari `transaksi.csv`.',
      ),
      code(
        'python',
        `
        import json
        import joblib
        import pandas as pd
        import sklearn
        with open("model_struk_harian.json") as f:
            info = json.load(f)
        info["scikit_learn"] == sklearn.__version__, info["dilatih_dengan"], info["mae_test_set_mei_juni"]
        `,
      ),
      code('text', `(True, '2026-01-01 sampai 2026-06-30', 5.93)`, {
        caption: 'Keluaran asli dari kernel Jupyter, kernel baru',
      }),
      p(
        'Langkah pertama membaca metadata dan membandingkan versi scikit-learn yang tercatat dengan yang sedang terpasang. `True` berarti sama, sehingga versi yang dipakai didukung. Pemeriksaan ini tidak membuktikan file itu aman. Metadata bisa dipalsukan, dan file ini boleh dimuat hanya karena Dimas membuatnya sendiri. Bila `False`, berhenti di sini dan pasang versi yang tercatat, atau latih ulang model dengan versi yang baru.',
      ),
      code(
        'python',
        `
        model = joblib.load("model_struk_harian.joblib")
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        juli = pd.DataFrame({"tanggal": pd.date_range("2026-07-01", "2026-07-07")})
        juli["cabang"] = "Bogor"
        juli["hari_ke"] = (juli["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        juli["hari"] = juli["tanggal"].dt.day_of_week
        juli["gajian"] = ((juli["tanggal"].dt.day >= 25) | (juli["tanggal"].dt.day <= 2)).astype(int)
        juli["hujan_mm"] = 0.0
        juli["hujan_lebat"] = 0
        juli["suhu_c"] = cuaca.loc[cuaca["kota"] == "Bogor", "suhu_c"].mean().round(1)
        model.predict(juli[info["fitur"]]).round(1)
        `,
      ),
      code('text', `array([41.6, 41.4, 41.9, 48.5, 47.4, 37.6, 36.8])`, {
        caption: 'Keluaran asli dari kernel Jupyter, kernel baru',
      }),
      code('python', `type(model).__name__, list(model.named_steps)`),
      code('text', `('Pipeline', ['siapkan', 'model'])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`joblib.load` mengembalikan pipeline yang sama persis, lengkap dengan nama langkahnya. Data Juli disusun seperti sub-bab 3.2, dan kolomnya diambil dari daftar `fitur` di metadata, sehingga urutan dan namanya pasti sama dengan saat melatih. Tebakannya, 41,6 sampai 36,8 struk, sama persis dengan kolom `jan_jun` di sub-bab 3.6. Model yang dimuat tidak dilatih ulang dan tidak berubah sedikit pun.',
      ),

      h2('4. Ukuran file'),
      code(
        'python',
        `
        from sklearn.ensemble import RandomForestRegressor
        hutan = Pipeline([("siapkan", preprocessor), ("model", RandomForestRegressor(n_estimators=300, random_state=0))]).fit(data[fitur], data["struk"])
        joblib.dump(hutan, "model_hutan.joblib")
        round(os.path.getsize("model_hutan.joblib") / 1_000_000, 1)
        `,
      ),
      code('text', `13.5`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Kembali ke notebook pertama. Random forest 300 pohon dari sub-bab 4.1, dilatih dengan data yang sama, menghasilkan file 13,5 megabyte, lebih dari tiga ribu kali file regresi linear. `1_000_000` adalah satu juta, garis bawah hanya pemisah ribuan yang diizinkan Python. Random forest menyimpan setiap pertanyaan dan setiap daun dari ke-300 pohonnya. Ukuran ini menentukan berapa lama model dimuat dan berapa banyak memori yang dipakai, pertimbangan yang ikut dihitung saat memilih model untuk dipakai setiap hari.',
      ),
      callout(
        'danger',
        'Jangan pernah memuat file model dari sumber yang tidak dipercaya',
        'Dokumentasi `joblib.load` menulis bahwa fungsi itu bergantung pada pickle sehingga bisa menjalankan kode Python apa pun, dan tidak boleh dipakai untuk file dari sumber yang tidak dipercaya. Dokumentasi Python sendiri menyebut modul pickle tidak aman. File model bisa berisi program yang menghapus file, mencuri password, atau mengirim data keluar, dan program itu berjalan saat `joblib.load` dipanggil, sebelum model sempat dipakai. Muat hanya file yang kamu buat sendiri atau dari sumber yang benar-benar dipercaya, bukan lampiran email, file kiriman di grup chat, atau model yang diunduh dari internet tanpa pemeriksaan. Dokumentasi scikit-learn menyebut skops.io sebagai format yang lebih aman bila model harus diterima dari pihak lain. Kategori ini tidak memasangnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu. Bila pipeline disimpan sebelum `fit`, apakah `joblib.dump` menolaknya, atau masalahnya baru muncul saat model dimuat dan dipakai?',
      ),
      code(
        'python',
        `
        belum = Pipeline([("siapkan", preprocessor), ("model", LinearRegression())])
        joblib.dump(belum, "model_belum.joblib")
        joblib.load("model_belum.joblib").predict(X_uji.head(1))
        `,
      ),
      code(
        'text',
        `NotFittedError: This Pipeline instance is not fitted yet. Call 'fit' with appropriate arguments before using this estimator.`,
        { caption: 'Akhir traceback asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        '`joblib.dump` menyimpan objek apa pun tanpa bertanya, termasuk pipeline yang belum pernah dilatih. Error baru muncul saat model dimuat dan `predict` dipanggil, mungkin berhari-hari kemudian di notebook orang lain. Karena itu, langsung muat ulang file yang baru disimpan dan bandingkan tebakannya dengan model aslinya, seperti bagian 3. Sesudah percobaan, file yang tidak dipakai dihapus.',
      ),
      code(
        'python',
        `
        os.remove("model_hutan.joblib")
        os.remove("model_belum.joblib")
        sorted(f for f in os.listdir(".") if f.startswith("model_"))
        `,
      ),
      code('text', `['model_struk_harian.joblib', 'model_struk_harian.json']`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`os.remove` menghapus file, dan `os.listdir(".")` mendaftar isi folder kerja. Yang tersisa hanya model yang dipakai dan metadata-nya, dua file yang selalu disimpan dan dipindahkan bersama.',
      ),

      h2('Rangkuman'),
      ul(
        '`joblib.dump` menyimpan seluruh pipeline yang sudah dilatih ke satu file, dan `joblib.load` memuatnya kembali persis sama.',
        'Model yang dimuat di notebook baru memberi tebakan Juli yang sama dengan sub-bab 3.6, tanpa melatih ulang.',
        'Simpan metadata di samping model, minimal daftar fitur, periode data, ukuran kesalahan, dan versi setiap library. Periksa versinya sebelum memuat.',
        'Ukuran file bergantung pada modelnya. Regresi linear 3.857 byte, random forest 300 pohon 13,5 megabyte.',
        'Memuat file joblib atau pickle bisa menjalankan kode apa pun. Muat hanya file yang dibuat sendiri atau dari sumber yang benar-benar dipercaya.',
        '`joblib.dump` tidak memeriksa apakah model sudah dilatih. Muat ulang dan uji setiap file yang baru disimpan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rafi kini punya notebook kedua yang pendek, hanya membaca metadata, memeriksa versi, memuat model, dan menebak tujuh hari ke depan. Dimas melatih ulang model sebulan sekali, dan setiap model baru disimpan dengan nama yang memuat tanggalnya, misalnya `model_struk_harian_2026-07.joblib`, bersama file JSON-nya, supaya model bulan lalu masih ada bila model baru ternyata lebih buruk. Ketika seorang kenalan menawarkan model prakiraan penjualan kopi yang katanya lebih akurat dalam bentuk file `.pkl`, Dimas menolak memuatnya. Yang ia minta adalah kode dan datanya, supaya model itu bisa dilatih sendiri.',
      ),
      steps(
        {
          title: 'Latih model final',
          body: 'Dengan seluruh data, sesudah semua pengukuran selesai, seperti sub-bab 3.6.',
        },
        {
          title: 'Simpan model dan metadata bersama',
          body: '`joblib.dump` untuk model, `json.dump` untuk fitur, periode data, kesalahan, dan versi.',
        },
        {
          title: 'Uji file yang baru disimpan',
          body: 'Muat ulang dan bandingkan tebakannya dengan model aslinya.',
        },
        {
          title: 'Di notebook pemakai, periksa versi dulu',
          body: 'Bandingkan versi di metadata dengan yang terpasang sebelum `joblib.load`.',
        },
        {
          title: 'Hanya muat file yang dipercaya',
          body: 'File buatan sendiri, bukan kiriman atau unduhan dari pihak yang tidak dikenal.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`FileNotFoundError: [Errno 2] No such file or directory: 'model_struk.joblib'`",
            'Nama file salah ketik, atau notebook berjalan di folder lain',
            'Periksa isi folder kerja dengan `os.listdir(".")`, lalu pakai nama yang tepat',
          ],
          [
            "`NotFittedError: This Pipeline instance is not fitted yet. Call 'fit' with appropriate arguments before using this estimator.`",
            'Pipeline disimpan sebelum `fit`',
            'Panggil `fit` sebelum `joblib.dump`, lalu uji file yang disimpan',
          ],
          [
            'Muncul peringatan `InconsistentVersionWarning` saat memuat, menurut dokumentasi scikit-learn',
            'Versi scikit-learn saat memuat berbeda dari saat menyimpan',
            'Pasang versi yang tercatat di metadata, atau latih ulang dengan versi yang baru',
          ],
          [
            "`ValueError: columns are missing: {'suhu_c'}`",
            'Data baru tidak punya salah satu kolom fitur, seperti di sub-bab 3.2',
            'Susun data baru dari daftar `fitur` di metadata',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memuat file model dari internet atau kiriman orang',
            'Hemat waktu, model sudah jadi',
            'Memuatnya bisa menjalankan kode apa pun di komputer sendiri',
          ],
          [
            'Menyimpan model tanpa metadata',
            'File modelnya sudah berisi semuanya',
            'Daftar fitur, periode data, dan versi library tidak tercatat, dan baru dicari saat terjadi masalah',
          ],
          [
            'Melatih ulang setiap kali butuh tebakan',
            'Selalu memakai data terbaru',
            'Model berubah diam-diam setiap kali data berubah, dan tebakan minggu ini tidak bisa diulang',
          ],
          [
            'Menganggap file model bisa dibuka di versi library apa pun',
            'File-nya hanya data',
            'Dokumentasi scikit-learn menyebut memuat model dari versi yang berbeda tidak didukung',
          ],
        ],
      ),

      references(
        {
          label: 'Model persistence',
          href: 'https://scikit-learn.org/stable/model_persistence.html',
          source: 'scikit-learn',
          note: 'Pilihan format, keamanan, versi, dan InconsistentVersionWarning',
        },
        {
          label: 'joblib.dump',
          href: 'https://joblib.readthedocs.io/en/stable/generated/joblib.dump.html',
          source: 'joblib',
        },
        {
          label: 'joblib.load',
          href: 'https://joblib.readthedocs.io/en/stable/generated/joblib.load.html',
          source: 'joblib',
          note: 'Peringatan memuat file dari sumber yang tidak dipercaya',
        },
        {
          label: 'pickle, Python object serialization',
          href: 'https://docs.python.org/3/library/pickle.html',
          source: 'Python',
          note: 'Peringatan bahwa modul pickle tidak aman',
        },
      ),
    ],
  ),
  written(
    'proyek-akhir',
    'Proyek Akhir: Daftar Voucher Juli',
    22,
    'Satu proyek utuh dari pertanyaan Bu Rina pada 30 Juni sampai file daftar voucher Juli, dengan tanggal keputusan yang menentukan data mana yang boleh dipakai, backtest seluruh prosedur selangkah lebih awal, baseline aturan sederhana yang ternyata sama baiknya dengan model, keputusan yang jujur, model kandidat yang disimpan, dan laporan beserta batasnya.',
    [
      p(
        'Tanggal 30 Juni sore, Bu Rina menulis pesan singkat ke Dimas. Saya punya 60 voucher untuk bulan Juli. Kirim ke siapa? Pertanyaannya sama dengan Bab 2, tetapi kali ini tidak ada lagi yang diatur untuk pelajaran. Datanya berhenti di hari ini, voucher dikirim besok, dan tidak ada yang tahu siapa yang akan datang di bulan Juli.',
      ),
      p(
        'Sub-bab ini mengerjakannya dari awal sampai akhir dengan semua yang sudah dipelajari di kategori ini, dari merumuskan label, memilih data yang sah, mengukur dengan jujur, memutuskan, menyimpan, sampai menulis laporan. Hasil akhirnya mungkin tidak seperti yang dibayangkan di awal, dan justru itu bagian dari pelajarannya.',
      ),

      terms(
        {
          term: 'tanggal keputusan',
          meaning:
            'Tanggal saat tebakan dibutuhkan dan tindakan diambil, di sini 30 Juni. Semua data yang dipakai, termasuk label training set, harus sudah ada pada tanggal ini.',
        },
        {
          term: 'backtest',
          meaning:
            'Menjalankan seluruh prosedur seolah-olah berada di tanggal yang sudah lewat, memakai hanya data yang tersedia saat itu, lalu membandingkan hasilnya dengan yang benar-benar terjadi sesudahnya. Dibaca bek-tes. Istilah yang lazim di keuangan dan data science untuk data berurutan waktu.',
        },
        {
          term: 'baseline aturan',
          meaning:
            'Baseline berupa aturan sederhana yang bisa dijalankan tanpa model, misalnya urutkan member dari yang paling lama tidak datang. Model hanya layak dipakai bila jelas lebih baik dari aturan seperti ini.',
        },
      ),

      h2('Langkah 1. Tanggal keputusan menentukan data'),
      code(
        'python',
        `
        import os
        import json
        import sys
        import joblib
        import numpy as np
        import pandas as pd
        import sklearn
        from sklearn.preprocessing import StandardScaler
        from sklearn.linear_model import LogisticRegression
        from sklearn.pipeline import make_pipeline
        from sklearn.metrics import roc_auc_score
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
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
        snap = {b: potret(b) for b in ["2026-02-28", "2026-04-30", "2026-06-30"]}
        pd.DataFrame({b: {"member": len(t), "berhenti": t["berhenti"].sum(), "label_sampai": (pd.Timestamp(b) + pd.Timedelta(days=61)).date()} for b, t in snap.items()}).T
        `,
      ),
      code(
        'text',
        `
                   member berhenti label_sampai
        2026-02-28     90        8   2026-04-30
        2026-04-30    215       41   2026-06-30
        2026-06-30    285      285   2026-08-30
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        'Fungsi `potret` sama dengan Bab 2. `snap` adalah dictionary berisi tiga snapshot, dan tabelnya mencatat banyaknya member, banyaknya yang berlabel berhenti, dan tanggal label window-nya berakhir. Inilah aturan dari sub-bab 3.4. Pada tanggal keputusan 30 Juni, training snapshot hanya boleh yang label window-nya selesai paling lambat 30 Juni, yaitu snapshot 30 April, 215 member dengan 41 berhenti.',
      ),
      p(
        'Baris 30 Juni memperlihatkan jebakan terbesar proyek ini. Ke-285 member berlabel berhenti. Bukan karena semuanya pergi, tetapi karena belum ada satu pun struk sesudah 30 Juni, dan `potret` memberi label 1 kepada setiap member yang tidak ia temukan sesudah cut-off date. Untuk snapshot 30 Juni, kolom `berhenti` tidak berisi label, ia berisi ketidaktahuan. Untungnya, mencoba melatih dengannya langsung gagal.',
      ),
      code(
        'python',
        `
        make_pipeline(StandardScaler(), LogisticRegression()).fit(snap["2026-06-30"][fitur_churn], snap["2026-06-30"]["berhenti"])
        `,
      ),
      code(
        'text',
        `ValueError: This solver needs samples of at least 2 classes in the data, but the data contains only one class: np.int64(1)`,
        { caption: 'Akhir traceback asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        'Regresi logistik butuh kedua kelas, dan di snapshot ini hanya ada satu. Error ini menyelamatkan. Yang lebih berbahaya adalah snapshot yang label window-nya baru terisi sebagian. Saat Dimas menjajaki data, snapshot 31 Mei memberi 75 member berhenti tanpa error apa pun, padahal separuh label window-nya, bulan Juli, belum terjadi. Label seperti itu salah diam-diam. Karena itu label window selalu dihitung dari tanggal keputusan, bukan dilihat dari ada tidaknya error.',
      ),

      h2('Langkah 2. Backtest seluruh prosedur'),
      p(
        'Sebelum memakai apa pun pada 30 Juni, prosedurnya diuji seolah-olah dijalankan dua bulan lebih awal, pada 30 April. Saat itu, training snapshot yang sah adalah 28 Februari, dan hasilnya dinilai dengan snapshot 30 April yang labelnya kini sudah lengkap. Dua cara dibandingkan, regresi logistik dari Bab 2, dan baseline aturan yang tidak butuh model sama sekali, urutkan member dari yang paling lama tidak datang.',
      ),
      code(
        'python',
        `
        def tertangkap(label, skor, anggaran=60):
            return int(label[np.argsort(-skor, kind="stable")[:anggaran]].sum())
        latih_uji, uji_uji = snap["2026-02-28"], snap["2026-04-30"]
        model_uji = make_pipeline(StandardScaler(), LogisticRegression()).fit(latih_uji[fitur_churn], latih_uji["berhenti"])
        p_model = model_uji.predict_proba(uji_uji[fitur_churn])[:, 1]
        p_aturan = uji_uji["hari_sejak_terakhir"].to_numpy()
        y = uji_uji["berhenti"].to_numpy()
        pd.DataFrame({"cara": ["aturan hari sejak terakhir", "regresi logistik"], "auc": [round(roc_auc_score(y, p_aturan), 3), round(roc_auc_score(y, p_model), 3)], "tertangkap_60": [tertangkap(y, p_aturan), tertangkap(y, p_model)], "berhenti": [y.sum(), y.sum()]})
        `,
      ),
      code(
        'text',
        `
                                 cara    auc  tertangkap_60  berhenti
        0  aturan hari sejak terakhir  0.877             32        41
        1            regresi logistik  0.867             31        41
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`tertangkap` mengurutkan skor dari yang terbesar dengan `np.argsort` pada skor yang dibalik tandanya, mengambil 60 teratas, lalu menghitung berapa yang benar-benar berhenti. `kind="stable"` membuat member dengan skor sama tetap dalam urutan aslinya. Tanpanya, urutan member dengan skor sama tidak dijamin dan bisa berbeda di versi NumPy atau komputer lain. Untuk aturan, skornya hari sejak kunjungan terakhir itu sendiri. `roc_auc_score` menerima skor apa pun yang makin besar makin condong ke berhenti, tidak harus peluang.',
      ),
      p(
        'Hasilnya membalik dugaan. Aturan sederhana mendapat AUC 0,877 dan menangkap 32 dari 41 member yang berhenti dengan 60 voucher. Regresi logistik 0,867 dan 31. Dimas memeriksa satu hal sebelum mempercayai angka 32. Member di urutan ke-60 sudah 13 hari tidak datang, dan hanya dua member yang punya angka itu, keduanya masuk daftar dan keduanya tidak berhenti, sehingga angka 32 tidak bergantung pada cara memutus nilai yang sama.',
      ),

      h2('Langkah 3. Memutuskan'),
      callout(
        'tip',
        'Keputusan proyek ini',
        'Model tidak mengalahkan aturan sederhana. Selisihnya satu member dan 0,01 AUC, jauh lebih kecil dari sebaran antar fold di sub-bab 4.1, perbandingan kasar karena cara mengukurnya berbeda, tetapi cukup untuk menunjukkan selisih sekecil ini tidak berarti. Bila dua cara sama baiknya, yang lebih sederhana dipakai. Daftar voucher Juli dibuat dari aturan, urutkan member dari yang paling lama tidak datang. Aturan ini bisa dijelaskan ke pegawai kasir dalam satu kalimat, tidak butuh library apa pun, dan tidak perlu dirawat.',
      ),
      p(
        'Ini bukan kegagalan machine learning. Pekerjaan di Bab 2 sampai sub-bab 4.2 yang menemukan bahwa hari sejak kunjungan terakhir adalah keterangan paling penting, dan backtest ini yang membuktikan bahwa keterangan itu saja sudah cukup untuk data Kopi Pagi saat ini. Tanpa pengukuran itu, aturan sederhana hanya tebakan. Dengan pengukuran itu, ia keputusan yang bisa dipertanggungjawabkan. Model tetap disiapkan sebagai kandidat, karena dengan data yang lebih banyak, misalnya setelah beberapa bulan lagi, keterangan lain bisa saja mulai membantu.',
      ),

      h2('Langkah 4. Model kandidat'),
      code(
        'python',
        `
        final = make_pipeline(StandardScaler(), LogisticRegression()).fit(snap["2026-04-30"][fitur_churn], snap["2026-04-30"]["berhenti"])
        pd.Series(final[-1].coef_[0], index=fitur_churn).round(3), final[-1].n_iter_
        `,
      ),
      code(
        'text',
        `
        (kunjungan              -0.206
         belanja                -0.210
         hari_sejak_terakhir     1.461
         umur_hari              -0.032
         kunjungan_per_minggu   -0.220
         dtype: float64,
         array([9], dtype=int32))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Model kandidat dilatih dengan training snapshot yang sah untuk 30 Juni, snapshot 30 April, dan selesai belajar dalam 9 langkah. Koefisiennya per standard deviation, dan satu angka menonjol jauh, hari sejak kunjungan terakhir 1,461, sedangkan fitur lain sekitar -0,2 atau mendekati nol. Model ini hampir sama dengan aturan tadi, ditambah sedikit koreksi dari fitur lain. Itu menjelaskan kenapa keduanya hampir sama baiknya.',
      ),

      h2('Langkah 5. Daftar Juli'),
      code(
        'python',
        `
        juni = snap["2026-06-30"].drop(columns="berhenti")
        juni["peluang_model"] = final.predict_proba(juni[fitur_churn])[:, 1].round(3)
        daftar_aturan = juni.sort_values("hari_sejak_terakhir", ascending=False, kind="stable").head(60)
        daftar_model = juni.sort_values("peluang_model", ascending=False, kind="stable").head(60)
        len(set(daftar_aturan.index) & set(daftar_model.index)), daftar_aturan["hari_sejak_terakhir"].min(), int((juni["hari_sejak_terakhir"] >= 39).sum()), snap["2026-04-30"]["hari_sejak_terakhir"].max(), juni["hari_sejak_terakhir"].max()
        `,
      ),
      code('text', `(57, np.int64(39), 60, np.int64(105), np.int64(166))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Kolom `berhenti` dibuang lebih dulu, karena di snapshot ini ia bukan label. Peluang model ikut dicatat sebagai pembanding. Kedua daftar 60 member beririsan 57, sehingga untuk Juli pilihan antara aturan dan model hanya menyangkut tiga member. Member terakhir di daftar aturan sudah 39 hari tidak datang, dan tepat 60 member yang angkanya 39 atau lebih, sehingga tidak ada nilai sama yang terpotong di batas anggaran.',
      ),
      p(
        'Dua angka terakhir adalah alasan tambahan untuk tidak mempercayai peluang model begitu saja. Di training snapshot, member yang paling lama tidak datang baru 105 hari. Di snapshot 30 Juni sampai 166 hari, tepat 61 hari lebih lama. Keduanya dihitung dari kunjungan terakhir yang sama tanggalnya, 15 Januari, yang dua bulan kemudian makin jauh di belakang. Model menebak jauh di luar rentang yang pernah ia lihat.',
      ),
      code(
        'python',
        `
        daftar_aturan[["hari_sejak_terakhir", "kunjungan_per_minggu", "peluang_model"]].head(5).reset_index()
        `,
      ),
      code(
        'text',
        `
          id_member  hari_sejak_terakhir  kunjungan_per_minggu  peluang_model
        0     M0205                  166                  0.20            1.0
        1     M0019                  153                  0.16            1.0
        2     M0154                  147                  0.09            1.0
        3     M0252                  145                  0.09            1.0
        4     M0073                  134                  0.15            1.0
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Lima teratas sudah lebih dari empat bulan tidak datang, dan peluang model untuk mereka 1,0 setelah dibulatkan, angka yang terlalu yakin untuk member sejauh itu dari training set. Peluang seperti ini tidak ditampilkan ke kepala cabang, sama seperti keputusan Dimas di sub-bab 2.4.',
      ),

      h2('Langkah 6. Menyimpan hasil'),
      code(
        'python',
        `
        daftar_aturan[["hari_sejak_terakhir", "peluang_model"]].to_csv("voucher_juli.csv")
        joblib.dump(final, "model_churn_2026-06.joblib")
        info = {
            "model": "regresi logistik dengan StandardScaler",
            "status": "kandidat, belum dipakai. Daftar Juli dibuat dari aturan hari sejak kunjungan terakhir",
            "fitur": fitur_churn,
            "training_snapshot": "2026-04-30, label window 61 hari sampai 2026-06-30",
            "backtest": "latih 2026-02-28, uji 2026-04-30, AUC 0.867 dan 31 tertangkap, aturan 0.877 dan 32, dari 41 berhenti dengan 60 voucher",
            "dibandingkan_lagi": "2026-08-30, saat label snapshot 2026-06-30 lengkap",
            "python": sys.version.split()[0],
            "scikit_learn": sklearn.__version__,
        }
        with open("model_churn_2026-06.json", "w") as f:
            json.dump(info, f, indent=2)
        pd.read_csv("voucher_juli.csv").shape, sorted(f for f in os.listdir(".") if "churn_2026" in f or f.startswith("voucher"))
        `,
      ),
      code(
        'text',
        `
        ((60, 3),
         ['model_churn_2026-06.joblib',
          'model_churn_2026-06.json',
          'voucher_juli.csv'])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`to_csv` dari kategori Python untuk Data menyimpan daftar dengan id member sebagai kolom pertama, sehingga file yang dibaca ulang punya 60 baris dan 3 kolom. Model kandidat disimpan seperti sub-bab 4.5, dengan metadata yang menulis terus terang statusnya, bukti backtest-nya, dan tanggal ia dibandingkan lagi. Pada 30 Agustus, label snapshot 30 Juni sudah lengkap, dan saat itulah aturan dan model diukur ulang dengan member yang benar-benar tidak kembali di Juli dan Agustus.',
      ),

      h2('Langkah 7. Laporan untuk Bu Rina'),
      table(
        ['Bagian', 'Isi'],
        [
          [
            'Pertanyaan',
            'Siapa 60 member yang menerima voucher Juli, supaya voucher sampai ke yang paling mungkin tidak kembali',
          ],
          [
            'Daftar',
            '60 member yang paling lama tidak datang per 30 Juni, semuanya 39 hari atau lebih, di file `voucher_juli.csv`',
          ],
          ['Arti berhenti', 'Tidak datang sekali pun dalam 61 hari sesudah tanggal keputusan'],
          [
            'Bukti',
            'Diuji seolah-olah pada 30 April. Dari 60 voucher, 32 sampai ke member yang memang berhenti, dari 41 yang berhenti',
          ],
          [
            'Model',
            'Regresi logistik tidak lebih baik dari aturan, 31 dibanding 32, sehingga tidak dipakai. Disimpan sebagai kandidat',
          ],
          [
            'Batas',
            'Label tidak sempurna, sebagian member berlabel berhenti datang lagi sesudah 61 hari seperti di sub-bab 2.1. Pendaftaran berhenti sejak akhir Mei, sehingga Juli tidak sama dengan April. Data kecil, 41 member berhenti di training snapshot. Backtest melatih model dengan hanya 8 member berhenti, sehingga kemampuan model kemungkinan dinilai terlalu rendah',
          ],
          [
            'Pemeriksaan berikutnya',
            '30 Agustus, saat diketahui siapa yang benar-benar kembali di Juli dan Agustus',
          ],
        ],
      ),
      p(
        'Setiap baris berasal dari satu langkah yang sudah dikerjakan, dan setiap angka bisa dilacak ke satu sel. Laporan tidak menjanjikan bahwa voucher akan membuat member kembali. Yang diukur hanya siapa yang paling mungkin tidak kembali bila tidak ada tindakan. Apakah voucher berhasil adalah pertanyaan lain, dan menjawabnya butuh pembanding, misalnya sebagian member dari daftar sengaja tidak dikirimi voucher, keputusan yang menjadi milik Bu Rina.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu. Bila anggarannya 40 atau 80 voucher, apakah regresi logistik mulai mengejar aturan sederhana di backtest?',
      ),
      code(
        'python',
        `
        hasil = []
        for anggaran in [40, 60, 80]:
            hasil.append((anggaran, tertangkap(y, p_model, anggaran), tertangkap(y, p_aturan, anggaran)))
        hasil
        `,
      ),
      code('text', `[(40, 23, 24), (60, 31, 32), (80, 34, 35)]`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Setiap pasangan berisi anggaran, tangkapan model, dan tangkapan aturan. Di ketiga anggaran, aturan menang satu member, 24 lawan 23, 32 lawan 31, dan 35 lawan 34. Polanya konsisten, tetapi selisihnya tetap satu member, terlalu kecil untuk disebut aturan lebih pintar. Kesimpulannya tidak berubah, keduanya sama baiknya, dan yang lebih sederhana dipakai. Perhatikan juga tambahan dari 60 ke 80 voucher hanya menangkap tiga member lagi, keterangan yang berguna bagi Bu Rina saat menimbang anggaran bulan depan.',
      ),

      h2('Rangkuman'),
      ul(
        'Tanggal keputusan menentukan data yang sah. Pada 30 Juni, training snapshot yang labelnya lengkap adalah 30 April.',
        'Snapshot 30 Juni berlabel berhenti untuk semua member, karena masa depannya belum terjadi. Label window yang baru terisi sebagian lebih berbahaya karena salah tanpa error.',
        'Backtest menjalankan seluruh prosedur seolah-olah pada tanggal yang sudah lewat, dengan data saat itu saja.',
        'Aturan sederhana, urutkan dari yang paling lama tidak datang, sama baiknya dengan regresi logistik, 32 dan 31 dari 41. Yang lebih sederhana dipakai.',
        'Model disimpan sebagai kandidat dengan metadata yang jujur, lalu dibandingkan lagi saat label baru lengkap.',
        'Laporan memuat daftar, arti label, bukti, keputusan tentang model, batas, dan tanggal pemeriksaan berikutnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina sempat kecewa. Setelah berminggu-minggu bekerja, jawabannya ternyata aturan yang bisa ia tebak sendiri. Dimas menunjukkan baris bukti di laporan. Sebelum backtest, tidak ada yang tahu apakah aturan itu bagus, setengah bagus, atau buruk, dan tidak ada yang tahu bahwa 60 voucher akan menangkap sekitar 32 member yang memang akan pergi. Bu Rina mengirim voucher ke 60 member itu pada 1 Juli, dan menandai 30 Agustus di kalender kasir. Proyek ini juga meninggalkan alat yang bisa dipakai lagi, fungsi snapshot, cara backtest, model kandidat, dan format laporan, sehingga pertanyaan bulan depan bisa dijawab dalam satu sore.',
      ),
      steps(
        {
          title: 'Tulis pertanyaan dan tanggal keputusan',
          body: 'Siapa yang dicari, untuk tindakan apa, dan kapan tebakan dibutuhkan.',
        },
        {
          title: 'Rumuskan label dan pilih snapshot yang sah',
          body: 'Label window harus selesai paling lambat pada tanggal keputusan.',
        },
        {
          title: 'Siapkan baseline aturan',
          body: 'Aturan sederhana yang bisa dijalankan tanpa model.',
        },
        {
          title: 'Backtest model dan baseline',
          body: 'Seolah-olah pada tanggal yang sudah lewat, dengan data saat itu saja.',
        },
        {
          title: 'Putuskan, simpan, laporkan',
          body: 'Yang lebih sederhana bila sama baiknya. Simpan hasil dan kandidat dengan metadata, tulis batas dan tanggal pemeriksaan berikutnya.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: This solver needs samples of at least 2 classes in the data, but the data contains only one class: np.int64(1)`',
            'Label diambil dari snapshot yang masa depannya belum terjadi, sehingga semua member berlabel berhenti',
            'Latih dengan snapshot yang label window-nya sudah selesai pada tanggal keputusan',
          ],
          [
            'Tidak ada error, banyak member berlabel berhenti di snapshot yang baru',
            'Label window baru terisi sebagian. Snapshot 31 Mei memberi 75 berhenti padahal Juli belum terjadi',
            'Hitung tanggal akhir label window dari tanggal keputusan sebelum memakai snapshot apa pun',
          ],
          [
            'Tidak ada error, peluang model 1,0 untuk banyak member',
            'Fitur di snapshot baru jauh di luar rentang training snapshot, sampai 166 hari dibanding 105',
            'Bandingkan rentang fitur sebelum mempercayai peluang, dan jangan tampilkan peluang sebagai kepastian',
          ],
          [
            'Tidak ada error, hasil backtest berbeda di komputer atau versi NumPy lain',
            'Banyak member punya skor sama di batas anggaran, dan urutan nilai sama tidak dijamin tanpa sort yang stabil',
            '`kind="stable"` saat mengurutkan, lalu periksa nilai sama di batas anggaran',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Langsung membuat model tanpa baseline aturan',
            'Model pasti lebih pintar dari aturan',
            'Di backtest, aturan menangkap 32 dan model 31',
          ],
          [
            'Memakai snapshot terbaru untuk melatih',
            'Data terbaru paling menggambarkan keadaan sekarang',
            'Label snapshot terbaru belum lengkap. Snapshot 30 Juni berlabel berhenti untuk semua member',
          ],
          [
            'Memakai model karena sudah dibuat dengan susah payah',
            'Sayang kalau pekerjaannya tidak dipakai',
            'Model yang tidak lebih baik dari aturan hanya menambah biaya perawatan',
          ],
          [
            'Menjanjikan voucher akan membuat member kembali',
            'Daftarnya berisi member yang berisiko',
            'Yang diukur hanya siapa yang paling mungkin pergi tanpa tindakan, bukan efek voucher',
          ],
        ],
      ),

      references(
        {
          label: 'Common pitfalls and recommended practices',
          href: 'https://scikit-learn.org/stable/common_pitfalls.html',
          source: 'scikit-learn',
          note: 'Data leakage dan cara kerja yang konsisten',
        },
        {
          label: 'sklearn.linear_model.LogisticRegression',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.metrics.roc_auc_score',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_auc_score.html',
          source: 'scikit-learn',
          note: 'Skor apa pun yang mengurutkan, tidak harus peluang',
        },
        {
          label: 'numpy.argsort',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.argsort.html',
          source: 'NumPy',
          note: 'Argumen kind dan urutan yang stabil',
        },
      ),
    ],
  ),
];
