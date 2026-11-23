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
 * Machine Learning — Chapter 1, concepts and a first model.
 *
 * Starts from a question Kopi Pagi already has (how many receipts tomorrow) and compares a rule a
 * person wrote with a rule scikit-learn found, before any terminology piles up. Training data is
 * January to April and test data is May to June throughout, because the daily data has a trend and
 * a random split would leak the future (plans/jalur-data-science/planning.md, K22).
 *
 * Every output was produced by a real Jupyter kernel (Python 3.14.10, pandas 3.1.0, NumPy 2.5.4,
 * scikit-learn 1.9.1, matplotlib 3.11.2) reading the locked files under public/data/kopi-pagi/.
 * Cases kasus/m1-*.py, outputs keluaran/m1-*.txt and keluaran/m1-*.png. The pip transcripts come
 * from throwaway python:3.14-slim containers with no project folder mounted.
 */

export const lessons: LessonDraft[] = [
  written(
    'apa-itu-machine-learning',
    'Apa itu Machine Learning',
    16,
    'Aturan yang ditulis manusia dibanding aturan yang ditemukan dari data, pada pertanyaan berapa struk besok di Kopi Pagi, tiga jenis pertanyaan machine learning, memasang scikit-learn, model pertama dengan fit dan predict, dan apa yang tidak bisa dilakukan machine learning.',
    [
      p(
        'Setiap Jumat, Bu Rina menyusun jadwal pegawai paruh waktu untuk minggu berikutnya. Pertanyaannya sederhana, berapa struk yang akan datang setiap hari. Terlalu sedikit pegawai, antrean memanjang dan pelanggan pergi. Terlalu banyak, upah terbuang. Selama ini Dimas menjawabnya dengan satu aturan. Ambil rata-rata hari yang sama di bulan-bulan sebelumnya, karena Sabtu selalu ramai dan Selasa selalu sepi.',
      ),
      p(
        'Aturan itu ditulis manusia, dari pengamatan manusia. Machine learning membalik caranya. Komputer diberi contoh, yaitu hari-hari yang sudah lewat beserta banyaknya struk, lalu dibiarkan menemukan aturannya sendiri. Sub-bab ini menguji kedua cara pada data Kopi Pagi, dan hasilnya memperlihatkan apa yang bisa dan tidak bisa dilakukan aturan yang ditemukan dari data.',
      ),

      terms(
        {
          term: 'machine learning',
          meaning:
            'Cara membuat program yang aturannya ditemukan dari contoh data, bukan ditulis tangan. Istilah Indonesianya pembelajaran mesin, tetapi istilah Inggrisnya yang dipakai di dokumentasi, lowongan kerja, dan percakapan sehari-hari.',
        },
        {
          term: 'model',
          meaning:
            'Aturan yang ditemukan dari data, berupa rumus atau struktur yang bisa dipakai untuk menebak. Garis tren di sub-bab ini adalah model, dan rumusnya hanya dua angka.',
        },
        {
          term: 'scikit-learn',
          meaning:
            'Library machine learning untuk Python yang dipakai di seluruh kategori ini, dibaca sai-kit lern. Nama paketnya di pip `scikit-learn`, tetapi nama yang diimpor di kode `sklearn`.',
        },
        {
          term: 'estimator',
          meaning:
            'Sebutan dokumentasi scikit-learn untuk objek model, misalnya `LinearRegression()`. Setiap estimator punya method `fit` untuk belajar dari contoh.',
        },
        {
          term: 'fit dan predict',
          meaning:
            'Dua method yang dipakai hampir setiap model scikit-learn. `fit` menerima contoh dan menyesuaikan model, disebut juga melatih. `predict` memakai model yang sudah dilatih untuk menebak data baru.',
        },
        {
          term: 'supervised learning',
          meaning:
            'Belajar dari contoh yang jawabannya sudah diketahui, misalnya hari yang sudah lewat beserta banyaknya struk. Regresi dan klasifikasi termasuk di sini. Kebalikannya unsupervised learning, yang mencari pola tanpa jawaban, misalnya mengelompokkan member.',
        },
      ),

      h2('1. Aturan buatan tangan'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        struk = df.groupby("tanggal")["no_struk"].nunique()
        latih = struk[:"2026-04-30"]
        uji = struk["2026-05-01":]
        len(latih), len(uji), latih.mean().round(1), uji.mean().round(1)
        `,
      ),
      code('text', `(120, 61, np.float64(92.7), np.float64(114.7))`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      }),
      p(
        '`struk` berisi banyaknya struk setiap hari di ketiga cabang. Data dibagi dua menurut tanggal. `latih` berisi 120 hari, 1 Januari sampai 30 April, tempat aturan dibuat. `uji` berisi 61 hari, Mei dan Juni, tempat aturan diuji. Praktisi data science menyebut bagian untuk membuat aturan training set, dan bagian untuk mengujinya test set, istilah yang dipakai sepanjang kategori ini dan dibahas lebih dalam di sub-bab 1.3. Aturan yang bagus harus bekerja di hari yang belum pernah ia lihat, sama seperti jadwal Bu Rina yang selalu untuk minggu depan, bukan minggu lalu. Perhatikan juga rata-ratanya, 92,7 di training set dan 114,7 di test set. Kopi Pagi tumbuh.',
      ),
      code(
        'python',
        `
        aturan = latih.groupby(latih.index.day_of_week).mean().round(1)
        aturan
        `,
      ),
      code(
        'text',
        `
        tanggal
        0     83.2
        1     79.5
        2     84.8
        3     86.1
        4     92.1
        5    113.3
        6    110.5
        Name: no_struk, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Inilah aturan Dimas, rata-rata per hari dalam seminggu, dengan 0 untuk Senin sampai 6 untuk Minggu. `day_of_week` adalah atribut tanggal di pandas yang memberi nomor hari dalam seminggu, saudara `day_name()` dari kategori Python untuk Data. Sabtu 113,3 dan Selasa 79,5. Sekarang aturan itu dipakai untuk menebak setiap hari di bulan Mei dan Juni.',
      ),
      code(
        'python',
        `
        tebakan = pd.Series(uji.index.day_of_week.map(aturan), index=uji.index)
        (uji - tebakan).abs().mean().round(1), (uji - tebakan).mean().round(1)
        `,
      ),
      code('text', `(np.float64(21.8), np.float64(21.6))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`map` mengganti setiap nomor hari dengan rata-ratanya dari tabel `aturan`. Angka pertama adalah rata-rata selisih tanpa tanda, `abs`, yaitu seberapa jauh tebakan biasanya meleset, 21,8 struk sehari. Angka kedua rata-rata selisih dengan tanda, 21,6. Keduanya hampir sama, artinya hampir semua kesalahannya searah. Dihitung satu per satu, tebakan aturan ini terlalu rendah di 60 dari 61 hari. Aturan Dimas tahu ritme mingguan, tetapi tidak tahu Kopi Pagi tumbuh.',
      ),

      h2('2. Tiga jenis pertanyaan'),
      p(
        'Sebelum membuat model, kenali dulu jenis pertanyaannya, karena jenisnya menentukan modelnya. Machine learning di kategori ini menjawab tiga jenis pertanyaan, semuanya dari data Kopi Pagi.',
      ),
      table(
        ['Jenis', 'Yang ditebak', 'Pertanyaan Kopi Pagi', 'Dibahas di'],
        [
          ['Regresi', 'Sebuah angka', 'Berapa struk di Bogor hari Sabtu depan?', 'Bab 1'],
          [
            'Klasifikasi',
            'Sebuah kelompok dari pilihan yang sudah ada',
            'Apakah member ini akan kembali bulan depan, ya atau tidak?',
            'Bab 2',
          ],
          [
            'Clustering',
            'Kelompok yang belum punya nama',
            'Member Kopi Pagi terbagi menjadi kelompok apa saja?',
            'Bab 4',
          ],
        ],
      ),
      p(
        'Regresi dan klasifikasi termasuk supervised learning, karena contohnya punya jawaban, yaitu banyaknya struk yang sebenarnya atau member yang benar-benar kembali. Clustering termasuk unsupervised learning, karena tidak ada yang memberi tahu kelompok mana yang benar. Kata regresi di sini berarti menebak angka, bukan kemunduran seperti arti sehari-harinya.',
      ),

      h2('3. Memasang scikit-learn'),
      p(
        'Pasang ke virtual environment yang sama dengan kategori sebelumnya. Versi yang dipakai kategori ini 1.9.1.',
      ),
      code(
        'bash',
        `
        pip install scikit-learn==1.9.1
        python -c "import sklearn; print(sklearn.__version__)"
        `,
      ),
      code(
        'text',
        `
        Collecting scikit-learn==1.9.1
        Requirement already satisfied: numpy>=1.24.1 in ./.venv/lib/python3.14/site-packages (from scikit-learn==1.9.1) (2.5.4)
        Requirement already satisfied: scipy>=1.10.0 in ./.venv/lib/python3.14/site-packages (from scikit-learn==1.9.1) (1.18.1)
        Collecting joblib>=1.4.0 (from scikit-learn==1.9.1)
        Collecting narwhals>=2.0.1 (from scikit-learn==1.9.1)
        Collecting threadpoolctl>=3.5.0 (from scikit-learn==1.9.1)
        Collecting cloudpickle>=3.0 (from joblib>=1.4.0->scikit-learn==1.9.1)
        Installing collected packages: threadpoolctl, narwhals, cloudpickle, joblib, scikit-learn
        Successfully installed cloudpickle-3.1.2 joblib-1.6.0 narwhals-2.28.0 scikit-learn-1.9.1 threadpoolctl-3.7.0
        1.9.1
        `,
        {
          caption:
            'Keluaran asli di container python:3.14-slim dengan NumPy 2.5.4 dan SciPy 1.18.1 di dalam venv. Baris unduhan, kemajuan, dan pemberitahuan pip dibuang',
        },
      ),
      p(
        'NumPy dan SciPy yang sudah terpasang memenuhi syaratnya, sehingga pip tidak mengubahnya. Empat library ikut terpasang. joblib, untuk menyimpan model di Bab 4, narwhals, dan threadpoolctl dibutuhkan scikit-learn, sedangkan cloudpickle dibutuhkan joblib, seperti tertulis di baris Collecting-nya. Nama paketnya `scikit-learn`, sedangkan nama yang diimpor `sklearn`, perbedaan yang menjebak banyak pemula, dan bagian Saat error-nya muncul memperlihatkan akibatnya. Simpan lagi daftar library dengan `pip freeze > requirements.txt`.',
      ),

      h2('4. Model pertama, fit dan predict'),
      p(
        'Aturan Dimas tidak tahu Kopi Pagi tumbuh. Model pertama mencari aturan untuk pertumbuhan itu sendiri, sebuah garis lurus yang paling dekat dengan banyaknya struk dari hari ke hari.',
      ),
      code(
        'python',
        `
        from sklearn.linear_model import LinearRegression
        X_latih = pd.DataFrame({"hari_ke": range(len(latih))})
        model = LinearRegression()
        model.fit(X_latih, latih)
        model.coef_.round(3), model.intercept_.round(1)
        `,
      ),
      code('text', `(array([0.298]), np.float64(75.0))`, {
        caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Tiga langkah yang akan diulang di seluruh kategori ini. Pertama, siapkan contoh. `X_latih` adalah tabel dengan satu kolom, `hari_ke`, 0 untuk 1 Januari sampai 119 untuk 30 April, dan `latih` adalah jawabannya. Dokumentasi scikit-learn menyebut `X` biasanya berbentuk banyaknya sampel kali banyaknya fitur, satu baris satu contoh dan satu kolom satu keterangan, karena itu `X` selalu tabel, walau kolomnya hanya satu. Kedua, buat estimatornya, `LinearRegression()`. Ketiga, `fit`.',
      ),
      p(
        'Hasilnya dua angka. `coef_` 0,298 adalah kemiringan garis, setiap hari banyaknya struk bertambah sekitar 0,3, kira-kira 2 struk seminggu. `intercept_` 75,0 adalah tinggi garis di hari ke-0, 1 Januari. Nama yang diakhiri garis bawah adalah kebiasaan scikit-learn untuk nilai yang baru ada setelah `fit`. Sekarang garis itu menebak bulan Mei dan Juni.',
      ),
      code(
        'python',
        `
        X_uji = pd.DataFrame({"hari_ke": range(len(latih), len(struk))})
        garis = pd.Series(model.predict(X_uji), index=uji.index)
        (uji - garis).abs().mean().round(1), (uji - garis).mean().round(1)
        `,
      ),
      code('text', `(np.float64(16.3), np.float64(-5.0))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`X_uji` melanjutkan nomor hari dari 120 sampai 180. Garis tren meleset rata-rata 16,3 struk, lebih baik dari 21,8 milik aturan Dimas. Selisih bertandanya -5,0, sehingga kesalahannya tidak lagi searah. Tebakan terlalu tinggi di 39 hari dan terlalu rendah di 22 hari. Model yang sudah dilatih juga bisa menebak hari yang belum ada di data.',
      ),
      code('python', `model.predict(pd.DataFrame({"hari_ke": [181]})).round(1)`),
      code('text', `array([129.])`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Hari ke-181 adalah 1 Juli, sehari sesudah data berakhir, dan garis menebak 129 struk. Tebakan ini menganggap Kopi Pagi terus tumbuh dengan kecepatan yang sama. Model tidak tahu apakah anggapan itu benar, ia hanya melanjutkan garis yang ditemukannya.',
      ),

      h2('5. Membaca kedua tebakan di grafik'),
      code(
        'python',
        `
        import matplotlib.pyplot as plt
        plt.style.use("petroff8")
        fig, ax = plt.subplots(figsize=(9, 4))
        ax.plot(uji.index, uji, marker="o", label="Sebenarnya")
        ax.plot(tebakan.index, tebakan, linestyle="--", label="Aturan rata-rata per hari")
        ax.plot(garis.index, garis, linestyle=":", linewidth=2.5, label="Garis tren dari scikit-learn")
        ax.tick_params(axis="x", labelrotation=45)
        ax.set_ylim(bottom=0)
        ax.set_title("Struk harian Mei sampai Juni dan dua cara menebaknya")
        ax.set_ylabel("Banyaknya struk")
        ax.legend(loc="lower right");
        `,
      ),
      image(
        '/images/data-science/ml/1-1-dua-tebakan.png',
        'Grafik garis Mei sampai Juni 2026. Garis biru bertitik, struk sebenarnya, naik turun tajam setiap minggu antara sekitar 85 dan 150. Garis oranye putus-putus, aturan rata-rata per hari, punya ritme mingguan yang sama tetapi hampir selalu di bawah garis biru, antara sekitar 80 dan 113. Garis merah bertitik-titik, garis tren, lurus naik dari sekitar 111 ke 129 dan memotong di tengah naik turunnya garis biru.',
        786,
        426,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Setiap garis punya gaya sendiri, titik, putus-putus, dan titik-titik, supaya bisa dibedakan tanpa bergantung pada warna, dan `labelrotation` dari kategori sebelumnya mencegah tanggal saling bertumpuk. Grafik ini memperlihatkan kelemahan masing-masing. Aturan Dimas mengikuti ritme mingguan, naik di akhir pekan dan turun di awal minggu, tetapi seluruhnya terlalu rendah. Garis tren berada di ketinggian yang benar, tetapi lurus, sehingga meleset jauh setiap Sabtu dan setiap Selasa.',
      ),
      p(
        'Yang dibutuhkan adalah model yang tahu keduanya sekaligus, ritme hari dan pertumbuhan, dan sebaiknya juga hari gajian dan hujan lebat yang ditemukan di kategori sebelumnya. Model seperti itu dibuat di sub-bab 1.4, setelah sub-bab 1.2 menyiapkan tabel keterangannya dan sub-bab 1.3 membahas cara mengujinya dengan jujur.',
      ),

      h2('6. Yang tidak bisa dilakukan machine learning'),
      ul(
        'Ia hanya menemukan pola yang ada di data. Garis tren tidak tahu ada kampus baru yang dibuka di dekat cabang Depok bulan depan, karena hal itu tidak ada di data mana pun.',
        'Ia menganggap masa depan mirip masa lalu. Tebakan 129 struk untuk 1 Juli hanya benar bila Kopi Pagi terus tumbuh dengan kecepatan yang sama.',
        'Ia menemukan hubungan, bukan sebab. Sub-bab 4.3 kategori Analisis dan Visualisasi Data memperlihatkan suhu yang tampak berpengaruh padahal hanya mewakili cabang, dan model bisa tertipu dengan cara yang sama.',
        'Ia tidak mengambil keputusan. Model menebak banyaknya struk, dan Bu Rina yang memutuskan berapa pegawai yang dijadwalkan, termasuk kapan ia memilih aman dengan pegawai lebih.',
      ),

      h2('Coba sendiri'),
      p(
        'Model yang hanya tahu nomor hari dalam seminggu, Senin 0 sampai Minggu 6, terdengar seperti versi scikit-learn dari aturan Dimas. Tebak dulu apa yang terjadi bila nomor hari itu langsung diberikan ke `fit`.',
      ),
      code('python', `model.fit(latih.index.day_of_week, latih)`),
      code(
        'text',
        `
        ValueError: Expected 2D array, got 1D array instead:
        Reshape your data either using array.reshape(-1, 1) if your data has a single feature or array.reshape(1, -1) if it contains a single sample.
        `,
        {
          caption:
            'Baris pertama dan terakhir pesan asli, deret 120 nomor hari di antaranya dibuang',
        },
      ),
      p(
        "`latih.index.day_of_week` adalah satu deret angka, satu dimensi, sedangkan `fit` meminta tabel, dua dimensi, seperti bagian 4. Pesannya menyarankan `reshape(-1, 1)`, tetapi `reshape` adalah method array NumPy dari kategori Python untuk Data, dan Index pandas tidak memilikinya. Dicoba langsung, `latih.index.day_of_week.reshape(-1, 1)` memunculkan `AttributeError: 'Index' object has no attribute 'reshape'`. Ubah dulu menjadi array, `latih.index.day_of_week.to_numpy().reshape(-1, 1)`, dengan -1 yang berarti banyaknya baris dihitung sendiri oleh NumPy. Cara yang lebih terbaca, bungkus menjadi DataFrame bernama kolom, `pd.DataFrame({\"hari\": latih.index.day_of_week})`. Tetapi garis lurus terhadap nomor hari tetap bukan aturan Dimas. Ia menganggap jarak Senin ke Minggu enam kali jarak Senin ke Selasa, dan memaksa banyaknya struk naik atau turun lurus dari Senin sampai Minggu. Sub-bab 1.2 membahas cara memberi tahu model bahwa hari adalah kelompok, bukan angka.",
      ),

      h2('Rangkuman'),
      ul(
        'Machine learning menemukan aturan dari contoh, sedangkan aturan biasa ditulis manusia.',
        'Aturan dan model diuji di hari yang belum pernah dilihat. Di sini training set Januari sampai April, test set Mei sampai Juni.',
        'Regresi menebak angka, klasifikasi menebak kelompok yang sudah ada, clustering mencari kelompok tanpa nama.',
        'Pasang dengan `pip install scikit-learn==1.9.1`, impor dengan `from sklearn...`.',
        'Pola dasarnya membuat estimator, `fit` dengan contoh, lalu `predict` untuk data baru. `X` selalu tabel dua dimensi.',
        'Aturan per hari meleset 21,8 struk dan hampir selalu terlalu rendah, garis tren meleset 16,3. Keduanya punya kelemahan yang berbeda.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas tidak langsung mengganti aturannya dengan garis tren. Ia menunjukkan grafik bagian 5 ke Bu Rina, dan Bu Rina langsung melihat sesuatu yang sudah ia rasakan berbulan-bulan. Jadwal dari aturan lama selalu kekurangan orang, karena aturan itu memakai bulan-bulan yang lebih sepi. Dimas sempat tergoda menambahkan 21,6 struk ke aturan lama, tetapi angka itu dihitung dari Mei dan Juni, hari yang seharusnya hanya dipakai untuk menguji. Memperbaiki aturan dengan test set membuat ujiannya tidak berarti lagi. Untuk sementara ia memakai rata-rata hari yang sama dari empat minggu terakhir saja, supaya pertumbuhan ikut terbawa, sambil menyiapkan model yang mempelajari ritme dan pertumbuhan sekaligus.',
      ),
      steps(
        {
          title: 'Tulis pertanyaannya dan jenisnya',
          body: 'Berapa struk besok adalah regresi. Pastikan ada keputusan yang bergantung pada jawabannya.',
        },
        {
          title: 'Ukur cara yang sekarang dipakai',
          body: 'Aturan yang sudah ada adalah baseline, patokan paling sederhana yang harus dikalahkan. Model yang tidak mengalahkannya belum berguna.',
        },
        {
          title: 'Pisahkan hari untuk menguji',
          body: 'Uji di hari yang tidak dipakai untuk membuat aturan atau melatih model.',
        },
        {
          title: 'Latih dan tebak',
          body: 'Estimator, `fit`, `predict`.',
        },
        {
          title: 'Lihat arah kesalahannya, bukan hanya besarnya',
          body: 'Rata-rata selisih bertanda memperlihatkan kesalahan yang selalu searah.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ModuleNotFoundError: No module named 'sklearn'`",
            'scikit-learn belum terpasang di venv yang dipakai kernel',
            'Aktifkan venv-nya, `pip install scikit-learn==1.9.1`, lalu restart kernel',
          ],
          [
            "`The 'sklearn' PyPI package is deprecated, use 'scikit-learn'` saat `pip install sklearn`",
            'Nama yang diimpor dipakai sebagai nama paket',
            '`pip install scikit-learn`. Jangan memakai environment variable yang ditawarkan pesan itu untuk memaksanya',
          ],
          [
            '`ValueError: Expected 2D array, got 1D array instead`',
            '`fit` atau `predict` diberi satu deret, bukan tabel',
            'Bungkus menjadi DataFrame dengan nama kolom',
          ],
          [
            "`NotFittedError: This LinearRegression instance is not fitted yet. Call 'fit' with appropriate arguments before using this estimator.`",
            '`predict` dipanggil sebelum `fit`, misalnya pada `LinearRegression()` yang baru dibuat',
            'Jalankan sel `fit` lebih dulu, pada objek yang sama',
          ],
        ],
      ),
      callout(
        'warning',
        'Nama paket dan nama impor berbeda',
        'Paket `sklearn` di PyPI adalah penanda dari pengelola scikit-learn yang sengaja gagal dipasang, dan pesannya menunjuk ke repository mereka. Pelajaran sub-bab 1.2 kategori Python untuk Data tetap berlaku, salin nama paket dari halaman instalasi resmi, bukan dari baris `import`.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengukur aturan atau model di hari yang dipakai untuk membuatnya',
            'Datanya sama-sama data Kopi Pagi',
            'Hasilnya terlalu bagus. Hari yang belum pernah dilihat yang menunjukkan kemampuan sebenarnya',
          ],
          [
            'Hanya melihat besar kesalahan',
            'Angka 21,8 sudah menjelaskan',
            'Arahnya penting. Aturan Dimas terlalu rendah di 60 dari 61 hari',
          ],
          [
            'Menganggap tebakan model untuk 1 Juli pasti',
            'Dihitung oleh komputer',
            'Garis hanya melanjutkan pola Januari sampai April',
          ],
          [
            'Memberi `fit` satu deret angka',
            'Datanya memang satu kolom',
            '`fit` selalu meminta tabel dua dimensi',
          ],
        ],
      ),

      references(
        {
          label: 'Getting Started, scikit-learn',
          href: 'https://scikit-learn.org/stable/getting_started.html',
          source: 'scikit-learn',
          note: 'Estimator, fit, dan bentuk X sebagai sampel kali fitur',
        },
        {
          label: 'Installing scikit-learn',
          href: 'https://scikit-learn.org/stable/install.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.linear_model.LinearRegression',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html',
          source: 'scikit-learn',
          note: 'Atribut coef_ dan intercept_',
        },
        {
          label: 'sklearn.exceptions.NotFittedError',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.exceptions.NotFittedError.html',
          source: 'scikit-learn',
        },
        {
          label: 'scikit-learn di PyPI',
          href: 'https://pypi.org/project/scikit-learn/1.9.1/',
          source: 'PyPI',
          note: 'Versi 1.9.1',
        },
      ),
    ],
  ),
  written(
    'fitur-dan-target',
    'Fitur dan Target',
    18,
    'Menyusun tabel latihan dari data Kopi Pagi, satu baris per hari per cabang, menambah fitur hari, gajian, dan hujan lebat, mengubah teks dan hari menjadi kolom angka dengan get_dummies, dan memilih hanya fitur yang benar-benar diketahui saat menebak.',
    [
      p(
        'Sub-bab 1.1 berakhir dengan dua tebakan yang masing-masing tahu separuh cerita. Aturan Dimas tahu ritme mingguan, garis tren tahu pertumbuhan. Model yang tahu keduanya, ditambah hari gajian dan hujan lebat, butuh semua keterangan itu tersusun dalam satu tabel.',
      ),
      p(
        'Menyusun tabel itu adalah pekerjaan terbesar dalam machine learning, jauh lebih besar dari memanggil `fit`. Keputusan di sini menentukan apa yang bisa dipelajari model, dan satu keputusan yang salah bisa membuat model terlihat hampir sempurna padahal tidak berguna sama sekali. Sub-bab ini memperlihatkan keduanya.',
      ),

      terms(
        {
          term: 'fitur',
          meaning:
            'Satu keterangan yang dipakai model untuk menebak, satu kolom di tabel, istilah Inggrisnya feature. Hari dalam seminggu, hari gajian, dan curah hujan adalah fitur. Di kode, semua fitur dikumpulkan dalam `X` berhuruf besar.',
        },
        {
          term: 'target',
          meaning:
            'Yang ingin ditebak, di sini banyaknya struk. Di kode ditulis `y` berhuruf kecil, satu nilai untuk setiap baris `X`. Disebut juga label, terutama di klasifikasi.',
        },
        {
          term: 'sampel',
          meaning:
            'Satu baris contoh di tabel latihan, istilah yang dipakai dokumentasi scikit-learn. Artinya berbeda dari sampel di statistika sub-bab 4.4 kategori Analisis dan Visualisasi Data, yang berarti sebagian data. Di sini satu sampel adalah satu hari di satu cabang.',
        },
        {
          term: 'one-hot encoding',
          meaning:
            'Cara mengubah satu kolom kategori menjadi beberapa kolom berisi 0 dan 1, satu kolom untuk setiap nilai. Kolom `cabang` menjadi `cabang_Bandung`, `cabang_Bogor`, dan `cabang_Depok`, dan setiap baris berisi 1 di cabangnya sendiri. Di pandas dibuat dengan `get_dummies`.',
        },
        {
          term: 'data leakage',
          meaning:
            'Keterangan yang tidak akan tersedia saat menebak tetapi ikut dipakai untuk melatih model, seperti mengintip kunci jawaban sebelum ujian. Dokumentasi scikit-learn menyebut akibatnya, perkiraan kemampuan yang terlalu optimis dan model yang lebih buruk saat dipakai sungguhan.',
        },
      ),

      h2('1. Satu baris, satu contoh'),
      code(
        'python',
        `
        import pandas as pd
        from sklearn.linear_model import LinearRegression
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        data = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        data = data.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one")
        data = data.drop(columns="kota")
        data.shape, data.columns.tolist()
        `,
      ),
      code('text', `((543, 5), ['tanggal', 'cabang', 'struk', 'hujan_mm', 'suhu_c'])`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      }),
      p(
        'Langkahnya sama dengan sub-bab 4.3 kategori Analisis dan Visualisasi Data, banyaknya struk per hari per cabang, lalu cuaca kotanya ditempelkan. `kota` dibuang karena isinya sama dengan `cabang`. Hasilnya 543 baris, 181 hari kali tiga cabang.',
      ),
      p(
        'Keputusan pertama sudah diambil di sini, yaitu arti satu baris, grain dari sub-bab 1.3 kategori Analisis dan Visualisasi Data. Sub-bab 1.1 memakai satu baris per hari untuk ketiga cabang sekaligus. Di sini satu baris adalah satu hari di satu cabang, karena Bu Rina menyusun jadwal per cabang, dan cuaca setiap kota berbeda. Model hanya bisa menebak dalam satuan yang sama dengan satu barisnya.',
      ),

      h2('2. Menambah fitur'),
      code(
        'python',
        `
        data["hari_ke"] = (data["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        data["hari"] = data["tanggal"].dt.day_of_week
        data["gajian"] = ((data["tanggal"].dt.day >= 25) | (data["tanggal"].dt.day <= 2)).astype(int)
        data["hujan_lebat"] = (data["hujan_mm"] > 20).astype(int)
        data.head(4)
        `,
      ),
      code(
        'text',
        `
             tanggal   cabang  struk  hujan_mm  suhu_c  hari_ke  hari  gajian  \\
        0 2026-01-01  Bandung     29      28.0    21.0        0     3       1
        1 2026-01-01    Bogor     22       6.6    26.5        0     3       1
        2 2026-01-01    Depok     30       7.6    30.7        0     3       1
        3 2026-01-02  Bandung     27      12.0    21.2        1     4       1

           hujan_lebat
        0            1
        1            0
        2            0
        3            0
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Setiap fitur baru berasal dari temuan kategori sebelumnya. `hari_ke` adalah nomor hari sejak 1 Januari, untuk pertumbuhan seperti sub-bab 1.1. `.dt.days` mengambil banyaknya hari dari selisih tanggal, seperti sub-bab 4.6 kategori Analisis dan Visualisasi Data. `hari` adalah hari dalam seminggu, 1 Januari 2026 hari Kamis, jadi 3. `gajian` memakai mask sub-bab 2.6, dan `astype(int)` mengubah `True` dan `False` menjadi 1 dan 0. `hujan_lebat` memakai batas 20 milimeter dari sub-bab 3.5. Tabel ini terlalu lebar untuk satu layar, sehingga pandas memotongnya, dan garis miring terbalik di ujung baris pertama tandanya.',
      ),

      h2('3. Teks harus menjadi angka'),
      p('Dengan fitur yang lengkap, Dimas langsung mencoba melatih model.'),
      code('python', `LinearRegression().fit(data[["hari_ke", "cabang"]], data["struk"])`),
      code('text', `ValueError: could not convert string to float: 'Bandung'`, {
        caption: 'Baris terakhir traceback asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Model regresi linear bekerja dengan perkalian dan penjumlahan, dan Bandung tidak bisa dikalikan. Mengganti Bandung dengan 1, Bogor 2, dan Depok 3 menghilangkan error, tetapi membuat model menganggap Depok tiga kali Bandung dan Bogor tepat di tengahnya, urutan yang tidak ada artinya. Caranya adalah one-hot encoding.',
      ),
      code(
        'python',
        `pd.get_dummies(data[["hari_ke", "cabang"]], columns=["cabang"], dtype=int).head(4)`,
      ),
      code(
        'text',
        `
           hari_ke  cabang_Bandung  cabang_Bogor  cabang_Depok
        0        0               1             0             0
        1        0               0             1             0
        2        0               0             0             1
        3        1               1             0             0
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`get_dummies` mengganti kolom yang disebut di `columns` dengan satu kolom per nilai, dan membiarkan kolom lain apa adanya. Setiap baris berisi 1 tepat di satu kolom cabang. Model kini bisa belajar satu angka tersendiri untuk setiap cabang, tanpa urutan. `dtype=int` membuat isinya 0 dan 1. Dokumentasi `get_dummies` menyebut bawaannya `bool`, `True` dan `False`, yang juga diterima scikit-learn tetapi lebih sulit dibaca.',
      ),

      h2('4. Hari sebagai kelompok, bukan angka'),
      p(
        'Sub-bab 1.1 menunda satu pertanyaan. Hari dalam seminggu sudah berupa angka 0 sampai 6, jadi apakah ia perlu di-one-hot juga? Cara menjawabnya, latih dua model yang hanya tahu hari, lalu bandingkan tebakannya dengan rata-rata sebenarnya.',
      ),
      code(
        'python',
        `
        latih = data[data["tanggal"] < "2026-05-01"]
        uji = data[data["tanggal"] >= "2026-05-01"]
        angka = LinearRegression().fit(latih[["hari"]], latih["struk"])
        kelompok = LinearRegression().fit(pd.get_dummies(latih["hari"], prefix="hari", dtype=int), latih["struk"])
        satu_minggu = pd.DataFrame({"hari": range(7)})
        pd.DataFrame({
            "sebenarnya": latih.groupby("hari")["struk"].mean().round(1),
            "hari_sebagai_angka": angka.predict(satu_minggu).round(1),
            "hari_sebagai_kelompok": kelompok.predict(pd.get_dummies(satu_minggu["hari"], prefix="hari", dtype=int)).round(1),
        })
        `,
      ),
      code(
        'text',
        `
              sebenarnya  hari_sebagai_angka  hari_sebagai_kelompok
        hari
        0           27.7                25.3                   27.7
        1           26.5                27.2                   26.5
        2           28.3                29.0                   28.3
        3           28.7                30.9                   28.7
        4           30.7                32.8                   30.7
        5           37.8                34.6                   37.8
        6           36.8                36.5                   36.8
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Model `angka` hanya bisa menarik satu garis lurus dari Senin ke Minggu, naik sekitar 1,9 struk setiap hari. Hasilnya Senin terlalu rendah, Selasa terlalu tinggi, dan lonjakan Sabtu dari 30,7 ke 37,8 tidak tertangkap. Model `kelompok` punya satu angka untuk setiap hari, dan tebakannya sama persis dengan rata-rata sebenarnya. Angka di kolom data belum tentu besaran. Hari, cabang, dan kode menu adalah kelompok yang kebetulan ditulis dengan angka atau teks, dan model harus diberi tahu dengan one-hot encoding.',
      ),
      p(
        'Kolom yang memang besaran tetap dibiarkan sebagai angka, `hari_ke`, `hujan_mm`, dan `suhu_c`. Hujan 20 milimeter memang dua kali hujan 10 milimeter, sedangkan Minggu bukan dua kali Rabu.',
      ),

      h2('5. Menyusun X dan y'),
      code(
        'python',
        `
        fitur = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c", "cabang"]
        X = pd.get_dummies(data[fitur], columns=["hari", "cabang"], dtype=int)
        y = data["struk"]
        X.shape, y.shape, X.columns.tolist()
        `,
      ),
      code(
        'text',
        `
        ((543, 15),
         (543,),
         ['hari_ke',
          'gajian',
          'hujan_mm',
          'hujan_lebat',
          'suhu_c',
          'hari_0',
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
        'Tujuh fitur menjadi 15 kolom, karena hari menjadi tujuh kolom dan cabang tiga. `X` berbentuk 543 kali 15, dua dimensi seperti yang diminta `fit` di sub-bab 1.1, dan `y` satu deret sepanjang 543. Baris ke-n di `X` dan nilai ke-n di `y` adalah hari dan cabang yang sama. Daftar `fitur` ditulis sebagai variabel supaya keputusan memilih fitur terlihat di satu tempat dan mudah diubah.',
      ),

      h2('6. Fitur yang diketahui saat menebak'),
      p(
        'Ada satu fitur yang sangat menggoda. Omzet sehari pasti berhubungan erat dengan banyaknya struk di hari yang sama. Dimas mencobanya, lalu membandingkan kesalahan di Mei dan Juni dengan model tanpa omzet.',
      ),
      code(
        'python',
        `
        omzet = df.assign(total=df["jumlah"] * df["harga"]).groupby(["tanggal", "cabang"], as_index=False)["total"].sum()
        bocor = data.merge(omzet, on=["tanggal", "cabang"], validate="one_to_one")
        Xb = pd.get_dummies(bocor[fitur + ["total"]], columns=["hari", "cabang"], dtype=int)
        lat = bocor["tanggal"] < "2026-05-01"
        m_bocor = LinearRegression().fit(Xb[lat], bocor.loc[lat, "struk"])
        m_jujur = LinearRegression().fit(X[lat], y[lat])
        (bocor.loc[~lat, "struk"] - m_bocor.predict(Xb[~lat])).abs().mean().round(2), (y[~lat] - m_jujur.predict(X[~lat])).abs().mean().round(2)
        `,
      ),
      code('text', `(np.float64(2.57), np.float64(5.93))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`assign` dari sub-bab 2.7 kategori Analisis dan Visualisasi Data membuat kolom `total` tanpa mengubah `df`. Mask `lat` dibuat dari `bocor`, dan bisa dipakai juga pada `X` karena keduanya punya index yang sama, 0 sampai 542, sebab `merge` mempertahankan urutan baris `data`. Dengan omzet, model meleset rata-rata 2,57 struk, dua kali lebih tepat dari 5,93. Tetapi model ini tidak bisa dipakai. Bu Rina menyusun jadwal hari Jumat untuk minggu depan, dan omzet minggu depan baru diketahui setelah minggu itu lewat. Model yang butuh omzet hari ini untuk menebak struk hari ini tidak menebak apa pun.',
      ),
      p(
        'Inilah data leakage. Dokumentasi scikit-learn mendefinisikannya sebagai keterangan yang tidak akan tersedia saat menebak tetapi dipakai untuk membangun model. Pertanyaan untuk setiap kolom selalu sama, apakah nilai ini sudah diketahui saat tebakan dibutuhkan?',
      ),
      table(
        ['Kolom', 'Diketahui saat menyusun jadwal minggu depan?', 'Keputusan'],
        [
          ['`hari_ke`, `hari`, `gajian`', 'Ya, dari kalender', 'Dipakai'],
          ['`cabang`', 'Ya', 'Dipakai'],
          [
            '`hujan_mm`, `hujan_lebat`, `suhu_c`',
            'Hanya sebagai prakiraan cuaca, yang bisa meleset',
            'Dipakai di bab ini sebagai pengganti prakiraan yang sempurna, dengan catatan',
          ],
          [
            'Omzet hari yang sama',
            'Tidak, baru ada setelah hari itu lewat',
            'Dibuang, data leakage',
          ],
          ['Banyaknya member yang datang hari itu', 'Tidak', 'Dibuang, data leakage'],
        ],
      ),
      callout(
        'info',
        'Cuaca di bab ini adalah prakiraan yang sempurna',
        'Data cuaca Kopi Pagi adalah cuaca yang benar-benar terjadi. Saat menyusun jadwal, yang tersedia hanya prakiraan, yang kadang meleset. Bab ini tetap memakai cuaca sebenarnya supaya pengaruh hujan bisa dipelajari, dengan kesadaran bahwa model yang dipakai sungguhan akan sedikit lebih buruk dari angka di sini. Catatan seperti ini wajib ditulis di laporan model.',
      ),

      h2('Coba sendiri'),
      p(
        'Kolom `tanggal` berisi tanggal, bukan teks. Tebak dulu, apakah `fit` menolaknya seperti menolak Bandung?',
      ),
      code('python', `LinearRegression().fit(data[["tanggal"]], data["struk"])`),
      code('text', `LinearRegression()`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tidak ada error. Keluarannya hanya nama model, tanda `fit` berhasil. Tetapi angka apa yang dipelajari model dari sebuah tanggal tidak tertulis di pesan apa pun, sehingga pembaca kode harus menebaknya sendiri. Lebih baik ubah tanggal menjadi fitur yang artinya jelas, seperti `hari_ke`, `hari`, dan `gajian` di bagian 2.',
      ),

      h2('Rangkuman'),
      ul(
        'Tentukan dulu arti satu baris. Di bab ini satu hari di satu cabang, 543 baris.',
        'Fitur dikumpulkan di `X`, tabel dua dimensi, dan target di `y`, satu deret yang sejajar dengan `X`.',
        'Teks seperti cabang harus menjadi angka. One-hot encoding dengan `get_dummies` membuat satu kolom 0 dan 1 per nilai.',
        'Kelompok yang ditulis dengan angka, seperti hari 0 sampai 6, juga perlu di-one-hot. Besaran seperti curah hujan tetap angka.',
        'Setiap fitur harus diketahui saat tebakan dibutuhkan. Omzet hari yang sama membuat kesalahan turun dari 5,93 ke 2,57, dan model itu tidak bisa dipakai.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas sempat menulis daftar fitur yang panjang, termasuk omzet kemarin, yang memang sudah diketahui saat jadwal disusun untuk besok. Lalu ia ingat jadwal Bu Rina disusun Jumat untuk tujuh hari ke depan. Untuk hari Kamis minggu depan, omzet kemarin adalah omzet Rabu minggu depan, yang belum terjadi. Ia mencoret fitur itu dan menulis satu kalimat di bagian atas notebook, model ini menebak hingga tujuh hari ke depan, sehingga hanya memakai keterangan dari kalender, cabang, dan prakiraan cuaca.',
      ),
      steps(
        {
          title: 'Tentukan arti satu baris',
          body: 'Samakan dengan satuan keputusan, di sini satu hari di satu cabang.',
        },
        {
          title: 'Tulis kapan tebakan dibutuhkan',
          body: 'Misalnya Jumat, untuk tujuh hari berikutnya. Kalimat ini menentukan fitur mana yang sah.',
        },
        {
          title: 'Turunkan fitur dari temuan analisis',
          body: 'Hari, gajian, hujan lebat, dan pertumbuhan dari kategori sebelumnya.',
        },
        {
          title: 'Ubah kelompok menjadi kolom 0 dan 1',
          body: '`get_dummies` dengan `columns` dan `dtype=int`.',
        },
        {
          title: 'Periksa setiap kolom sekali lagi',
          body: 'Apakah nilainya sudah diketahui saat tebakan dibutuhkan? Kesalahan yang tiba-tiba sangat kecil adalah tanda bahaya.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: could not convert string to float: 'Bandung'`",
            'Kolom teks dikirim ke model',
            '`pd.get_dummies(..., columns=[...], dtype=int)`',
          ],
          [
            'Tidak ada error, kolom tanggal diterima',
            'Model menerima tanggal tanpa memberi tahu angka apa yang dipelajari',
            'Turunkan fitur yang jelas, `hari_ke`, `hari`, `gajian`',
          ],
          [
            'Tidak ada error, kesalahan di test set kecil sekali',
            'Ada fitur yang baru diketahui setelah hasilnya terjadi',
            'Periksa setiap kolom, apakah diketahui saat menebak',
          ],
          [
            'Tidak ada error, tebakan per hari membentuk garis lurus',
            'Hari dikirim sebagai angka 0 sampai 6',
            'One-hot encoding untuk hari',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengganti cabang dengan 1, 2, 3',
            'Error-nya hilang',
            'Model menganggap Depok tiga kali Bandung',
          ],
          [
            'Membiarkan hari sebagai angka 0 sampai 6',
            'Kolomnya sudah berisi angka',
            'Lonjakan Sabtu tidak tertangkap, tebakannya garis lurus',
          ],
          [
            'Memakai omzet hari yang sama sebagai fitur',
            'Hubungannya sangat erat dan kesalahannya turun separuh',
            'Omzet baru diketahui setelah hari itu lewat. Data leakage',
          ],
          [
            'Lupa bahwa cuaca di data adalah cuaca sebenarnya',
            'Kolomnya ada di data',
            'Saat menebak hanya ada prakiraan. Tulis catatannya',
          ],
        ],
      ),

      references(
        {
          label: 'Common pitfalls and recommended practices, Data leakage',
          href: 'https://scikit-learn.org/stable/common_pitfalls.html',
          source: 'scikit-learn',
          note: 'Definisi data leakage dan akibatnya',
        },
        {
          label: 'pandas.get_dummies',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.get_dummies.html',
          source: 'pandas',
          note: 'Argumen columns, prefix, dan dtype yang bawaannya bool',
        },
        {
          label: 'pandas.Series.dt.day_of_week',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.dt.day_of_week.html',
          source: 'pandas',
        },
        {
          label: 'Glossary of Common Terms and API Elements',
          href: 'https://scikit-learn.org/stable/glossary.html',
          source: 'scikit-learn',
          note: 'Istilah sample, feature, dan target',
        },
      ),
    ],
  ),
  written(
    'data-latih-dan-uji',
    'Training Set dan Test Set',
    15,
    'Kenapa model diuji di data yang belum pernah dilihatnya, training error yang selalu lebih kecil, train_test_split dan random_state, skor yang bergeser setiap pengacakan, dan pemisahan menurut waktu untuk data yang punya tren.',
    [
      p(
        'Dimas melatih model dari sub-bab 1.2 dengan seluruh 543 baris, lalu mengukurnya di 543 baris yang sama. Kesalahannya 4,9 struk, lebih kecil dari kesalahan model jujur mana pun sejauh ini. Ia hampir mengirim angka itu ke Bu Rina.',
      ),
      p(
        'Masalahnya, angka itu mengukur seberapa baik model mengingat hari-hari yang sudah ia lihat, padahal yang Bu Rina butuhkan adalah seberapa baik model menebak hari yang belum terjadi. Ujian yang soalnya sama dengan latihan tidak mengukur pemahaman. Sub-bab ini memisahkan keduanya, dan memperlihatkan bahwa cara memisahkannya pun mengubah jawabannya.',
      ),

      terms(
        {
          term: 'training set',
          meaning:
            'Bagian data yang dipakai `fit` untuk menemukan aturan, seperti buku latihan soal. Model boleh melihatnya sebanyak apa pun.',
        },
        {
          term: 'test set',
          meaning:
            'Bagian data yang disimpan dan tidak pernah dipakai untuk melatih atau mengubah model, seperti soal ujian yang belum pernah dilihat murid. Kesalahan di sini adalah perkiraan kemampuan model pada data baru. Dokumentasi scikit-learn menulis aturannya terang, jangan pernah memanggil `fit` pada test set.',
        },
        {
          term: 'train_test_split',
          meaning:
            'Fungsi scikit-learn yang membagi `X` dan `y` menjadi training set dan test set sekaligus, secara acak bila tidak diminta lain. Mengembalikan empat potongan dalam urutan tetap, `X_latih`, `X_uji`, `y_latih`, `y_uji`.',
        },
        {
          term: 'random_state',
          meaning:
            'Argumen yang mengunci pengacakan, seperti seed di sub-bab 3.6 kategori Python untuk Data. Dengan angka yang sama, pembagiannya sama setiap kali dijalankan.',
        },
        {
          term: 'training error dan test error',
          meaning:
            'Kesalahan yang diukur di training set dan di test set. Training error hampir selalu lebih kecil, karena model menyesuaikan diri dengan data itu. Selisih keduanya dibahas lagi di sub-bab 1.6.',
        },
      ),

      h2('1. Mengukur di data yang sudah dilihat'),
      code(
        'python',
        `
        import pandas as pd
        from sklearn.linear_model import LinearRegression
        from sklearn.model_selection import train_test_split
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        data = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        data = data.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one").drop(columns="kota")
        data["hari_ke"] = (data["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        data["hari"] = data["tanggal"].dt.day_of_week
        data["gajian"] = ((data["tanggal"].dt.day >= 25) | (data["tanggal"].dt.day <= 2)).astype(int)
        data["hujan_lebat"] = (data["hujan_mm"] > 20).astype(int)
        fitur = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c", "cabang"]
        X = pd.get_dummies(data[fitur], columns=["hari", "cabang"], dtype=int)
        y = data["struk"]
        def mae(model, X, y):
            return (y - model.predict(X)).abs().mean().round(2)
        model = LinearRegression().fit(X, y)
        mae(model, X, y)
        `,
      ),
      code('text', `np.float64(4.9)`, {
        caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Tabel `X` dan `y` sama dengan sub-bab 1.2. Fungsi kecil `mae` menghitung rata-rata selisih tanpa tanda dari sub-bab 1.1, ditulis sekali supaya tidak diulang di setiap sel. Sub-bab 1.5 memperkenalkan versi resminya dari scikit-learn. Model ini dilatih dan diukur di baris yang sama, dan hasilnya 4,9.',
      ),

      h2('2. Memisahkan secara acak'),
      code(
        'python',
        `
        X_latih, X_uji, y_latih, y_uji = train_test_split(X, y, test_size=0.2, random_state=0)
        model = LinearRegression().fit(X_latih, y_latih)
        X_latih.shape, X_uji.shape, mae(model, X_latih, y_latih), mae(model, X_uji, y_uji)
        `,
      ),
      code('text', `((434, 15), (109, 15), np.float64(4.68), np.float64(5.82))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`train_test_split` mengacak baris lalu menyisihkan 20 persen sebagai test set, `test_size=0.2`, yaitu 109 dari 543 baris. Empat hasilnya dibongkar ke empat nama dalam urutan yang selalu sama, `X` lebih dulu, lalu `y`, masing-masing training set lalu test set. Model dilatih hanya di 434 baris. Kesalahannya di training set 4,68, dan di 109 baris yang belum pernah ia lihat 5,82. Angka kedua yang jujur, dan ia lebih besar.',
      ),
      p(
        'Tetapi angka itu bergantung pada baris mana yang kebetulan masuk test set. Ulangi dengan lima `random_state` berbeda.',
      ),
      code(
        'python',
        `
        hasil = []
        for seed in range(5):
            X_latih, X_uji, y_latih, y_uji = train_test_split(X, y, test_size=0.2, random_state=seed)
            hasil.append(mae(LinearRegression().fit(X_latih, y_latih), X_uji, y_uji))
        hasil
        `,
      ),
      code(
        'text',
        `
        [np.float64(5.82),
         np.float64(4.92),
         np.float64(4.43),
         np.float64(4.84),
         np.float64(5.09)]
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Model yang sama, data yang sama, lima angka dari 4,43 sampai 5,82. Ini ketidakpastian sampel dari sub-bab 4.4 kategori Analisis dan Visualisasi Data. 109 baris test set adalah satu sampel, dan sampel lain memberi angka lain. Melaporkan 4,43 karena paling bagus sama dengan memilih hasil sesudah melihatnya, kesalahan di sub-bab 4.6 kategori itu. Sub-bab 3.3 memperkenalkan cross-validation, cara mengukur di banyak pembagian sekaligus, dalam bentuk yang tetap menghormati urutan waktu.',
      ),

      h2('3. Memisahkan menurut waktu'),
      p('Ada masalah yang lebih mendasar. Pengacakan menyebar test set ke seluruh enam bulan.'),
      code(
        'python',
        `
        X_latih, X_uji, y_latih, y_uji = train_test_split(X, y, test_size=0.2, random_state=0)
        data.loc[X_uji.index, "tanggal"].dt.month.value_counts().sort_index().tolist()
        `,
      ),
      code('text', `[16, 19, 15, 19, 20, 20]`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Dari 109 baris test set, 16 di Januari sampai 20 di Juni. Artinya model dilatih dengan hari-hari di bulan Mei dan Juni, lalu diuji di hari Mei dan Juni lainnya. Ia sudah melihat tetangga setiap hari ujiannya. Bu Rina tidak pernah dalam keadaan itu. Saat menyusun jadwal, semua hari yang ditebak ada di masa depan, sesudah semua data yang ada. Pemisahan yang meniru keadaannya adalah pemisahan menurut waktu, seperti sub-bab 1.1.',
      ),
      code(
        'python',
        `
        latih = data["tanggal"] < "2026-05-01"
        model = LinearRegression().fit(X[latih], y[latih])
        latih.sum(), (~latih).sum(), mae(model, X[latih], y[latih]), mae(model, X[~latih], y[~latih])
        `,
      ),
      code('text', `(np.int64(360), np.int64(183), np.float64(4.57), np.float64(5.93))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '360 baris training set, Januari sampai April, dan 183 baris test set, Mei dan Juni. Test error 5,93, lebih besar dari kelima pemisahan acak tadi. Sebagian perbedaannya hanya soal skala. Test set acak juga berisi hari Januari sampai April yang lebih sepi, dan hari yang sepi menghasilkan kesalahan yang kecil dalam struk. Dihitung hanya di baris Mei dan Juni yang kebetulan masuk test set acak, kelima pemisahan itu meleset 6,45, 4,83, 4,23, 4,84, dan 6,38, dua di antaranya lebih buruk dari 5,93. Jadi angka bukan alasannya. Alasannya, pemisahan menurut waktu meniru keadaan Bu Rina, model tidak pernah melihat satu hari pun dari periode yang ditebaknya. Pemisahan acak menjawab pertanyaan lain, seberapa baik model mengisi hari yang hilang di tengah data yang sudah dikenalnya. Untuk data yang punya tren, seperti Kopi Pagi, pemisahan menurut waktu adalah pilihan bawaan di seluruh kategori ini.',
      ),
      p(
        '`train_test_split` juga bisa memisahkan menurut urutan, asalkan tabelnya sudah terurut menurut tanggal.',
      ),
      code(
        'python',
        `
        X_latih, X_uji, y_latih, y_uji = train_test_split(X, y, test_size=183, shuffle=False)
        X_uji.index.min(), data.loc[X_uji.index.min(), "tanggal"].date(), X_uji.index.equals(X[~latih].index)
        `,
      ),
      code('text', `(360, datetime.date(2026, 5, 1), True)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`shuffle=False` mematikan pengacakan, dan `test_size=183`, bilangan bulat, berarti 183 baris terakhir, bukan persen. Test set dimulai dari baris 360, 1 Mei, dan isinya sama persis dengan pemisahan dengan mask tadi. `equals` memeriksa apakah kedua index berisi label yang sama dengan urutan yang sama, dan jawabannya `True`. Cara ini hanya benar bila baris terurut menurut waktu. `groupby` di sub-bab 1.2 menghasilkan urutan tanggal lalu cabang, tetapi tabel lain belum tentu, jadi mask tanggal lebih aman dan lebih mudah dibaca.',
      ),

      h2('4. Aturan memakai test set'),
      ul(
        'Pisahkan test set sebelum melakukan apa pun yang melibatkan model, dan jangan melihat hasilnya sebelum model selesai dipilih.',
        'Test set tidak dipakai untuk memilih fitur, memilih model, atau mengatur apa pun. Sekali dipakai untuk memilih, ia berhenti menjadi ujian dan menjadi latihan tambahan.',
        'Laporkan test error, bukan training error. Training error menjawab pertanyaan yang tidak ditanyakan siapa pun.',
        'Untuk memilih di antara beberapa model, Bab 3 memakai cross-validation di training set, sehingga test set tetap utuh sampai akhir.',
      ),

      h2('Coba sendiri'),
      p(
        'Mask `latih` punya 543 nilai, `True` di 360 di antaranya. Tebak dulu apa yang terjadi bila `y` yang sudah disaring dipasangkan dengan `X` yang belum.',
      ),
      code('python', `train_test_split(X, y[latih], test_size=0.2)`),
      code(
        'text',
        `ValueError: Found input variables with inconsistent numbers of samples: [543, 360]`,
        {
          caption: 'Baris terakhir traceback asli dari kernel Jupyter',
        },
      ),
      p(
        '`X` punya 543 baris dan `y[latih]` 360. scikit-learn menolak, karena setiap baris `X` harus punya pasangan di `y`. Pesan yang sama muncul dari `fit` bila `X` dan `y` disaring dengan mask yang berbeda. Saring keduanya dengan mask yang sama, di satu tempat.',
      ),

      h2('Rangkuman'),
      ul(
        'Mengukur di training set memberi angka yang terlalu bagus. Model yang sama meleset 4,57 di Januari sampai April yang dilatihnya dan 5,93 di Mei dan Juni.',
        '`train_test_split(X, y, test_size=0.2, random_state=0)` mengembalikan `X_latih`, `X_uji`, `y_latih`, `y_uji`.',
        'Test error bergeser setiap pengacakan, dari 4,43 sampai 5,82 di lima `random_state`. Jangan memilih yang paling bagus.',
        'Data yang punya tren dipisah menurut waktu, training set di masa lalu dan test set di masa sesudahnya.',
        'Test set hanya untuk mengukur di akhir, tidak pernah untuk memilih.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Angka 4,9 tidak jadi dikirim. Laporan Dimas kepada Bu Rina memuat satu angka, 5,93, dengan kalimat, model dilatih dengan data Januari sampai April dan diuji di Mei dan Juni, sehingga angka ini adalah perkiraan kesalahan untuk dua bulan ke depan. Ketika Bu Rina bertanya kenapa angkanya lebih buruk dari yang dibicarakan di kantor, Dimas menjelaskan bahwa angka yang lebih kecil itu berasal dari hari-hari yang sudah dilihat model, dan tidak ada jadwal yang disusun untuk hari yang sudah lewat.',
      ),
      steps(
        {
          title: 'Tentukan keadaan saat model dipakai',
          body: 'Menebak hari di masa depan, sesudah semua data yang ada.',
        },
        {
          title: 'Pisahkan test set yang meniru keadaan itu',
          body: 'Untuk Kopi Pagi, menurut tanggal. Mask tanggal lebih aman daripada mengandalkan urutan baris.',
        },
        {
          title: 'Latih hanya di training set',
          body: '`fit(X[latih], y[latih])`, dengan mask yang sama untuk `X` dan `y`.',
        },
        {
          title: 'Ukur di test set sekali',
          body: 'Catat angkanya beserta periode training set dan test set.',
        },
        {
          title: 'Laporkan test error',
          body: 'Training error boleh dicatat sebagai pembanding, tidak pernah sebagai hasil.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: Found input variables with inconsistent numbers of samples: [543, 360]`',
            '`X` dan `y` disaring dengan mask yang berbeda, atau salah satunya tidak disaring',
            'Saring keduanya dengan mask yang sama',
          ],
          [
            'Tidak ada error, kesalahan berbeda setiap sel dijalankan',
            '`train_test_split` tanpa `random_state`',
            'Tulis `random_state` dengan angka tetap',
          ],
          [
            'Tidak ada error, test error lebih kecil dari dugaan',
            'Data yang punya tren dipisah acak, sehingga model sudah melihat tetangga hari ujiannya',
            'Pisahkan menurut tanggal',
          ],
          [
            'Tidak ada error, test set `shuffle=False` bukan hari terakhir',
            'Tabel tidak terurut menurut tanggal',
            'Urutkan dulu, atau pakai mask tanggal',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Melaporkan kesalahan di training set',
            'Angkanya paling bagus',
            'Model hanya mengingat. Kesalahan di hari baru lebih besar',
          ],
          [
            'Mencoba beberapa `random_state` lalu memakai yang paling bagus',
            'Semuanya pembagian yang sah',
            'Itu memilih hasil sesudah melihatnya, angka yang dilaporkan terlalu optimis',
          ],
          [
            'Memisahkan data harian secara acak',
            'Cara bawaan `train_test_split`',
            'Model melihat Mei dan Juni saat dilatih, padahal jadwal selalu untuk masa depan',
          ],
          [
            'Memakai test set untuk mencoba-coba fitur',
            'Hanya melihat angka, tidak mengubah data',
            'Setiap pilihan yang dibuat dari test set membuat ujiannya kurang jujur',
          ],
        ],
      ),

      references(
        {
          label: 'sklearn.model_selection.train_test_split',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html',
          source: 'scikit-learn',
          note: 'Argumen test_size, random_state, dan shuffle',
        },
        {
          label: 'Common pitfalls and recommended practices',
          href: 'https://scikit-learn.org/stable/common_pitfalls.html',
          source: 'scikit-learn',
          note: 'Aturan jangan memanggil fit pada test set',
        },
        {
          label: 'Cross-validation, evaluating estimator performance',
          href: 'https://scikit-learn.org/stable/modules/cross_validation.html',
          source: 'scikit-learn',
          note: 'Kenapa model tidak diuji di training set',
        },
      ),
    ],
  ),
  written(
    'regresi-linear',
    'Regresi Linear',
    18,
    'Model regresi linear dengan semua fitur sub-bab 1.2, reference category dengan drop_first, membaca koefisien dan mencocokkannya dengan temuan hari gajian, hujan lebat, dan suhu di kategori sebelumnya, tebakan dibanding kenyataan, dan menyusun data untuk menebak minggu depan tanpa diam-diam mengganti cabang.',
    [
      p(
        'Dua bahan sudah siap. Sub-bab 1.2 menyusun 15 kolom fitur, dan sub-bab 1.3 menetapkan cara mengujinya, latih Januari sampai April, uji Mei dan Juni. Sub-bab ini melatih model yang tahu ritme hari, pertumbuhan, gajian, hujan, dan cabang sekaligus, lalu membaca apa yang dipelajarinya.',
      ),
      p(
        'Bagian membaca itu yang membuat regresi linear tetap dipakai walau ada model yang lebih kuat. Setiap fitur mendapat satu angka yang bisa dijelaskan ke Bu Rina dalam satu kalimat, dan angka-angka itu bisa dicocokkan dengan temuan kategori Analisis dan Visualisasi Data. Bila cocok, model dan analisisnya saling menguatkan. Bila tidak, salah satunya perlu diperiksa.',
      ),

      terms(
        {
          term: 'regresi linear',
          meaning:
            'Model yang menebak dengan menjumlahkan setiap fitur dikali koefisiennya, ditambah satu angka dasar. Dokumentasi scikit-learn menyebut `LinearRegression` mencari koefisien yang membuat jumlah kuadrat selisih tebakan dan nilai sebenarnya sekecil mungkin di training set.',
        },
        {
          term: 'koefisien',
          meaning:
            'Angka pengali satu fitur, disimpan di `coef_`. Koefisien `gajian` 3 berarti hari gajian ditebak 3 struk lebih banyak dari hari lain yang semua fitur lainnya sama.',
        },
        {
          term: 'intercept',
          meaning:
            'Angka dasar tebakan saat semua fitur bernilai nol, disimpan di `intercept_`. Dengan reference category, ia adalah tebakan untuk Senin di Bandung pada hari ke-0 tanpa hujan, suhu 0 derajat, dan bukan hari gajian, keadaan yang tidak pernah ada, sehingga jarang dibaca sendiri.',
        },
        {
          term: 'reference category',
          meaning:
            'Satu nilai kategori yang kolomnya sengaja dibuang dengan `drop_first=True` di `get_dummies`, sehingga koefisien nilai lain dibaca sebagai selisih terhadapnya. Di bab ini Bandung untuk cabang dan Senin untuk hari.',
        },
      ),

      h2('1. Melatih dengan semua fitur'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.linear_model import LinearRegression
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        data = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        data = data.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one").drop(columns="kota")
        data["hari_ke"] = (data["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        data["hari"] = data["tanggal"].dt.day_of_week
        data["gajian"] = ((data["tanggal"].dt.day >= 25) | (data["tanggal"].dt.day <= 2)).astype(int)
        data["hujan_lebat"] = (data["hujan_mm"] > 20).astype(int)
        fitur = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c", "cabang"]
        X = pd.get_dummies(data[fitur], columns=["hari", "cabang"], drop_first=True, dtype=int)
        y = data["struk"]
        latih = data["tanggal"] < "2026-05-01"
        model = LinearRegression().fit(X[latih], y[latih])
        X.columns.tolist(), round(model.intercept_, 2)
        `,
      ),
      code(
        'text',
        `
        (['hari_ke',
          'gajian',
          'hujan_mm',
          'hujan_lebat',
          'suhu_c',
          'hari_1',
          'hari_2',
          'hari_3',
          'hari_4',
          'hari_5',
          'hari_6',
          'cabang_Bogor',
          'cabang_Depok'],
         np.float64(31.05))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        'Satu perubahan dari sub-bab 1.2, `drop_first=True`. `hari_0`, Senin, dan `cabang_Bandung` hilang, sehingga 15 kolom menjadi 13. Informasinya tidak hilang. Baris yang semua kolom harinya 0 pasti Senin, dan baris yang `cabang_Bogor` dan `cabang_Depok`-nya 0 pasti Bandung. Senin dan Bandung menjadi reference category.',
      ),
      p(
        'Alasannya keterbacaan. Dengan ketujuh kolom hari, setiap baris berisi tepat satu angka 1 di kolom hari, sehingga ketujuh koefisien hari bisa dinaikkan dengan jumlah yang sama dan intercept diturunkan sebanyak itu tanpa mengubah tebakan apa pun. Koefisiennya tidak punya satu nilai yang pasti. Dengan reference category, setiap koefisien hari berarti selisih terhadap Senin. Tebakannya sendiri tidak berubah sama sekali.',
      ),
      code(
        'python',
        `
        X_penuh = pd.get_dummies(data[fitur], columns=["hari", "cabang"], dtype=int)
        penuh = LinearRegression().fit(X_penuh[latih], y[latih])
        np.abs(model.predict(X[~latih]) - penuh.predict(X_penuh[~latih])).max().round(6), (y[~latih] - model.predict(X[~latih])).abs().mean().round(2)
        `,
      ),
      code('text', `(np.float64(0.0), np.float64(5.93))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Selisih terbesar tebakan kedua model di Mei dan Juni adalah nol, dan kesalahannya tetap 5,93 seperti sub-bab 1.3. Pilihan `drop_first` hanya mengubah cara membaca koefisien, bukan kemampuan model.',
      ),

      h2('2. Membaca koefisien'),
      code('python', `pd.Series(model.coef_, index=X.columns).round(2)`),
      code(
        'text',
        `
        hari_ke          0.10
        gajian           3.01
        hujan_mm        -0.02
        hujan_lebat     -4.91
        suhu_c          -0.22
        hari_1          -1.11
        hari_2           0.47
        hari_3           0.76
        hari_4           3.84
        hari_5          10.56
        hari_6           9.52
        cabang_Bogor    -2.66
        cabang_Depok    -7.82
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`coef_` berisi satu angka per kolom dalam urutan yang sama dengan `X.columns`, dan Series dengan index nama kolom membuatnya terbaca. Setiap angka berarti perubahan tebakan bila fitur itu naik satu, sedangkan fitur lain tetap. Kalimat sedangkan fitur lain tetap itu penting, dan bagian 3 kembali kepadanya.',
      ),
      table(
        ['Koefisien', 'Dibaca sebagai', 'Dicocokkan dengan'],
        [
          [
            '`hari_ke` 0,10',
            'Setiap cabang bertambah sekitar 0,1 struk sehari, kira-kira 0,7 seminggu',
            'Sub-bab 1.1 menemukan 0,298 untuk ketiga cabang bersama, sekitar tiga kali 0,1',
          ],
          [
            '`gajian` 3,01',
            'Hari sekitar gajian 3 struk lebih banyak, sekitar 10 persen dari rata-rata 30,9 struk per cabang per hari',
            'Kenaikan omzet hari gajian 10,94 persen di sub-bab 4.4 kategori Analisis dan Visualisasi Data',
          ],
          [
            '`hujan_lebat` -4,91 dan `hujan_mm` -0,02',
            'Hari hujan di atas 20 milimeter hampir 5 struk lebih sedikit, dan berkurang sedikit lagi untuk setiap milimeter',
            'Bogor 5,4 dan 6,4 struk lebih sepi di hari hujan lebat, sub-bab 3.5 kategori yang sama',
          ],
          [
            '`suhu_c` -0,22',
            'Satu derajat lebih panas, 0,2 struk lebih sedikit, pengaruh yang hampir tidak berarti',
            'Korelasi suhu di dalam setiap cabang hampir nol, sub-bab 4.3',
          ],
          [
            '`hari_5` 10,56 dan `hari_6` 9,52',
            'Sabtu 10,6 dan Minggu 9,5 struk lebih banyak dari Senin',
            'Sabtu tertinggi sejak sub-bab 2.2',
          ],
          [
            '`cabang_Bogor` -2,66 dan `cabang_Depok` -7,82',
            'Bogor 2,7 dan Depok 7,8 struk lebih sedikit dari Bandung',
            'Rata-rata Januari sampai April 34,8, 31,8, dan 26,1',
          ],
        ],
      ),
      p(
        'Rata-rata struk per cabang per hari di training set 30,9, dan rata-rata per cabang 34,8 untuk Bandung, 31,8 Bogor, dan 26,1 Depok, dihitung dengan `y[latih].mean()` dan `groupby("cabang")` dari kategori sebelumnya. Semua koefisien searah dengan temuan analisis, atau sama-sama hampir nol seperti suhu, dan besarnya masuk akal. Bedanya, model menahan semua fitur lain tetap sekaligus, termasuk `hari_ke` dan hujan, sesuatu yang tidak dilakukan pemeriksaan tangan di kategori sebelumnya. Model tidak menemukan hal baru di sini. Ia menyatukan semua temuan lama dalam satu rumus yang bisa menebak.',
      ),

      h2('3. Kenapa koefisien suhu berbeda dari korelasinya'),
      p(
        'Sub-bab 4.3 kategori Analisis dan Visualisasi Data menemukan korelasi suhu dan struk -0,368 bila ketiga cabang digabung, lalu hampir nol di dalam setiap cabang. Model ini memberi suhu koefisien -0,22, kecil sekali. Sebabnya kalimat sedangkan fitur lain tetap. Karena `cabang_Bogor` dan `cabang_Depok` ada di model, perbedaan antar cabang sudah ditanggung kolom cabang, dan yang tersisa untuk suhu hanya naik turunnya di dalam cabang. Regresi linear melakukan pemeriksaan yang di sub-bab 4.3 dikerjakan dengan tangan.',
      ),
      p(
        'Ini juga peringatannya. Koefisien bergantung pada fitur apa saja yang ikut. Tanpa kolom cabang, suhu akan menanggung perbedaan antar cabang dan koefisiennya membesar. Koefisien tetap bukan sebab. Ia jawaban atas pertanyaan berapa tebakan berubah bila fitur ini berubah dan fitur lain di model ini tetap.',
      ),

      h2('4. Tebakan dibanding kenyataan'),
      code(
        'python',
        `
        uji = data[~latih].assign(tebakan=model.predict(X[~latih]))
        bogor = uji[uji["cabang"] == "Bogor"]
        fig, ax = plt.subplots(figsize=(9, 4))
        ax.plot(bogor["tanggal"], bogor["struk"], marker="o", label="Sebenarnya")
        ax.plot(bogor["tanggal"], bogor["tebakan"], linestyle="--", label="Tebakan regresi linear")
        ax.tick_params(axis="x", labelrotation=45)
        ax.set_ylim(bottom=0)
        ax.set_title("Struk harian Bogor, Mei sampai Juni")
        ax.set_ylabel("Banyaknya struk")
        ax.legend(loc="lower right");
        `,
      ),
      image(
        '/images/data-science/ml/1-4-bogor.png',
        'Grafik garis struk harian Bogor Mei sampai Juni 2026. Garis biru bertitik, nilai sebenarnya, naik turun antara sekitar 21 dan 55. Garis oranye putus-putus, tebakan regresi linear, mengikuti ritme mingguan yang sama antara sekitar 30 dan 53, dekat dengan garis biru di sebagian besar hari, tetapi tidak ikut turun di beberapa hari yang sangat sepi, misalnya 21 di tanggal 20 Mei dan 22 di tanggal 3 Juni.',
        777,
        426,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        '`assign` menempelkan tebakan ke salinan test set, sehingga tebakan dan nilai sebenarnya berada di baris yang sama. Berbeda dari garis tren sub-bab 1.1, tebakan kini naik di akhir pekan dan turun di awal minggu, pada ketinggian yang benar. Yang tidak tertangkap adalah lonjakan dan kejatuhan sehari, hari-hari yang menyimpang karena hal yang tidak ada di fitur mana pun.',
      ),
      code(
        'python',
        `
        uji.assign(meleset=(uji["struk"] - uji["tebakan"]).abs()).groupby("cabang")["meleset"].mean().round(2).to_dict()
        `,
      ),
      code('text', `{'Bandung': 5.87, 'Bogor': 5.31, 'Depok': 6.62}`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Kolom `meleset` berisi selisih tanpa tanda, lalu dirata-ratakan per cabang dengan `groupby` seperti biasa. Kesalahannya 5,87 di Bandung, 5,31 di Bogor, dan 6,62 di Depok. Depok paling sulit ditebak walau paling kecil. Rata-rata struk Depok di Mei dan Juni 30,4 sehari, sehingga meleset 6,6 struk adalah lebih dari seperlimanya, dibanding Bandung yang rata-ratanya 45,9, sehingga jadwal Depok perlu cadangan pegawai yang relatif lebih besar, kesimpulan yang sama dengan koefisien variasi di sub-bab 4.1 kategori Analisis dan Visualisasi Data.',
      ),

      h2('5. Menebak minggu depan'),
      p(
        'Model dibuat untuk dipakai. Dimas menyusun data untuk Bogor, 1 sampai 7 Juli, dengan prakiraan tanpa hujan dan suhu rata-rata Bogor.',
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
        X_juli = pd.get_dummies(juli[fitur], columns=["hari", "cabang"], drop_first=True, dtype=int)
        model.predict(X_juli)
        `,
      ),
      code(
        'text',
        `
        ValueError: The feature names should match those that were passed during fit.
        Feature names seen at fit time, yet now missing:
        - cabang_Bogor
        - cabang_Depok
        `,
        { caption: 'Akhir traceback asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        '`pd.date_range` dari kategori sebelumnya membuat tujuh tanggal. Pesannya jelas, model dilatih dengan kolom `cabang_Bogor` dan `cabang_Depok`, dan keduanya tidak ada. Data Juli hanya berisi Bogor, sehingga `get_dummies` hanya melihat satu nilai cabang, dan `drop_first=True` membuang kolom satu-satunya itu. scikit-learn mencocokkan nama kolom, bukan hanya banyaknya, sehingga kesalahan ini tertangkap.',
      ),
      p(
        'Perbaikan yang paling sering ditemukan di internet adalah `reindex`, yang menambah kolom yang hilang dan mengisinya dengan 0. Pesannya hilang, tetapi lihat apa yang dikirim ke model.',
      ),
      code(
        'python',
        `
        salah = X_juli.reindex(columns=X.columns, fill_value=0)
        salah[["cabang_Bogor", "cabang_Depok"]].iloc[0].tolist()
        `,
      ),
      code('text', `[0, 0]`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`cabang_Bogor` 0 dan `cabang_Depok` 0 adalah Bandung, reference category-nya. Tanpa error apa pun, model kini menebak Bandung, padahal Dimas bertanya tentang Bogor. Perbaikan yang benar memberi tahu `get_dummies` semua kemungkinan nilainya, dengan dtype category dari sub-bab 2.7 kategori Analisis dan Visualisasi Data.',
      ),
      code(
        'python',
        `
        juli["hari"] = pd.Categorical(juli["hari"], categories=range(7))
        juli["cabang"] = pd.Categorical(juli["cabang"], categories=["Bandung", "Bogor", "Depok"])
        X_juli = pd.get_dummies(juli[fitur], columns=["hari", "cabang"], drop_first=True, dtype=int)
        X_juli.columns.equals(X.columns), X_juli[["cabang_Bogor", "cabang_Depok"]].iloc[0].tolist()
        `,
      ),
      code('text', `(True, [1, 0])`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Dengan daftar kategori lengkap, `get_dummies` membuat kolom untuk setiap kemungkinan, walau nilainya tidak muncul di data Juli, dan `drop_first` membuang Bandung seperti di training set. Kolomnya sama persis dengan `X`, dan `cabang_Bogor` bernilai 1.',
      ),
      code(
        'python',
        `
        pd.DataFrame({
            "hari": juli["tanggal"].dt.day_name(),
            "bogor": model.predict(X_juli).round(1),
            "salah_jadi_bandung": model.predict(salah).round(1),
        })
        `,
      ),
      code(
        'text',
        `
                hari  bogor  salah_jadi_bandung
        0  Wednesday   43.5                46.2
        1   Thursday   43.9                46.5
        2     Friday   44.0                46.7
        3   Saturday   50.9                53.5
        4     Sunday   49.9                52.6
        5     Monday   40.5                43.2
        6    Tuesday   39.5                42.1
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tebakan untuk Bogor dari 39,5 di Selasa sampai 50,9 di Sabtu. Rabu dan Kamis, 1 dan 2 Juli, masih hari gajian. Versi yang salah selalu 2,7 struk lebih tinggi, tepat sebesar koefisien `cabang_Bogor`, cukup kecil untuk lolos dari mata dan cukup besar untuk menambah satu pegawai yang tidak perlu. Bab 3 memakai `OneHotEncoder` di dalam `Pipeline`, yang mengingat daftar kategori dari training set, sehingga kesalahan ini tidak bisa terjadi lagi.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu, apa yang terjadi dengan koefisien suhu bila kolom cabang dikeluarkan dari fitur? Latih ulang di training set yang sama tanpa `cabang`, lalu bandingkan koefisien `suhu_c` dengan -0,22.',
      ),
      code(
        'python',
        `
        tanpa_cabang = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c"]
        X2 = pd.get_dummies(data[tanpa_cabang], columns=["hari"], drop_first=True, dtype=int)
        model2 = LinearRegression().fit(X2[latih], data.loc[latih, "struk"])
        pd.Series(model2.coef_, index=X2.columns).round(2)["suhu_c"], (data.loc[~latih, "struk"] - model2.predict(X2[~latih])).abs().mean().round(2)
        `,
      ),
      code('text', `(np.float64(-1.31), np.float64(6.46))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Koefisien suhu menjadi -1,31, enam kali lebih besar. Tanpa kolom cabang, suhu menanggung perbedaan antar cabang, karena Depok yang paling panas juga yang paling sepi, persis seperti korelasi gabungan di sub-bab 4.3 kategori Analisis dan Visualisasi Data. Kesalahannya di Mei dan Juni juga naik dari 5,93 menjadi 6,46, karena suhu hanya pengganti yang kasar untuk cabang. Satu fitur yang hilang mengubah arti fitur lain.',
      ),

      h2('Rangkuman'),
      ul(
        '`drop_first=True` membuang satu kolom per kategori sebagai reference category. Tebakan tidak berubah, koefisien menjadi selisih terhadap reference category.',
        'Setiap koefisien adalah perubahan tebakan bila satu fitur naik satu dan fitur lain di model tetap.',
        'Koefisien Kopi Pagi searah dengan temuan analisis, gajian 3 struk, hujan lebat -4,9, Sabtu 10,6 lebih dari Senin.',
        'Koefisien bergantung pada fitur lain yang ikut. Suhu hampir nol karena cabang sudah ada di model.',
        'Regresi linear meleset 5,93 struk di Mei dan Juni, paling sulit di Depok, 6,62.',
        'Data untuk menebak harus punya kolom yang sama persis dengan training set. Gunakan `pd.Categorical` dengan daftar kategori lengkap, bukan `reindex` dengan 0.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menyerahkan tabel tebakan Bogor untuk minggu pertama Juli beserta tabel koefisien. Bu Rina tidak membaca angka 3,01, tetapi kalimat di sebelahnya, hari gajian sekitar 3 struk lebih ramai per cabang. Kalimat itu cocok dengan yang ia rasakan, dan itu membuatnya percaya pada tabel tebakan. Seminggu kemudian, kepala cabang Bogor bertanya kenapa jadwal Bogor di laporan lain sama persis dengan jadwal Bandung, setiap hari 2,7 struk lebih ramai dari tabel Dimas. Ternyata laporan lain itu dibuat dengan `reindex` dan diam-diam menebak Bandung. Dimas mengganti semua notebook dengan cara kategori lengkap.',
      ),
      steps(
        {
          title: 'Susun X dengan reference category',
          body: '`get_dummies(..., drop_first=True, dtype=int)` supaya koefisien terbaca.',
        },
        {
          title: 'Latih di training set, ukur di test set',
          body: 'Pemisahan menurut waktu dari sub-bab 1.3.',
        },
        {
          title: 'Baca setiap koefisien sebagai satu kalimat',
          body: 'Lalu cocokkan dengan temuan analisis. Koefisien yang berlawanan arah perlu diperiksa.',
        },
        {
          title: 'Bandingkan tebakan dan kenyataan per kelompok',
          body: 'Kesalahan per cabang menunjukkan di mana model paling lemah.',
        },
        {
          title: 'Susun data masa depan dengan kategori lengkap',
          body: '`pd.Categorical(..., categories=...)` lalu periksa `X_baru.columns.equals(X.columns)`.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: The feature names should match those that were passed during fit.`',
            'Data untuk menebak tidak punya kolom yang sama dengan training set, misalnya karena hanya berisi satu cabang',
            '`pd.Categorical` dengan daftar kategori lengkap sebelum `get_dummies`',
          ],
          [
            'Tidak ada error, tebakan satu cabang selalu sedikit meleset searah',
            '`reindex(..., fill_value=0)` mengubah cabang itu menjadi reference category',
            'Periksa nilai kolom kategori di baris yang ditebak',
          ],
          [
            'Tidak ada error, koefisien hari terlihat wajar tetapi tidak bisa dibaca sebagai selisih terhadap hari mana pun',
            'Semua kolom hari dipakai bersama intercept. scikit-learn memilih satu dari banyak jawaban yang sama baiknya, misalnya `hari_0` -3,43 dan `hari_5` 7,12',
            '`drop_first=True` supaya koefisien terbaca',
          ],
          [
            'Tidak ada error, koefisien berubah besar saat satu fitur ditambah',
            'Fitur baru menanggung sebagian pengaruh yang tadinya ditanggung fitur lain',
            'Baca koefisien bersama daftar fitur lengkapnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menambal kolom yang hilang dengan `reindex` dan 0',
            'Error-nya hilang dan tebakannya keluar',
            'Bogor ditebak sebagai Bandung, 2,7 struk terlalu tinggi setiap hari',
          ],
          [
            'Membaca koefisien sebagai sebab',
            'Angkanya keluar dari model',
            'Koefisien hanya berarti dengan fitur lain di model yang sama tetap',
          ],
          [
            'Membandingkan koefisien fitur yang satuannya berbeda',
            'Angka yang lebih besar terasa lebih penting',
            'Hujan dalam milimeter dan gajian 0 atau 1 tidak bisa dibandingkan langsung',
          ],
          [
            'Hanya melihat kesalahan rata-rata semua cabang',
            '5,93 sudah satu angka ringkas',
            'Depok meleset 6,62, lebih dari seperlima rata-rata struknya di Mei dan Juni',
          ],
        ],
      ),

      references(
        {
          label: 'Linear Models, Ordinary Least Squares',
          href: 'https://scikit-learn.org/stable/modules/linear_model.html',
          source: 'scikit-learn',
          note: 'LinearRegression meminimalkan jumlah kuadrat selisih, coef_ dan intercept_',
        },
        {
          label: 'sklearn.linear_model.LinearRegression',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html',
          source: 'scikit-learn',
        },
        {
          label: 'pandas.get_dummies',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.get_dummies.html',
          source: 'pandas',
          note: 'Argumen drop_first',
        },
        {
          label: 'pandas.Categorical',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Categorical.html',
          source: 'pandas',
          note: 'Argumen categories untuk daftar kategori lengkap',
        },
        {
          label: 'pandas.DataFrame.reindex',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.reindex.html',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'mengukur-kesalahan',
    'Mengukur Kesalahan Regresi',
    17,
    'Baseline DummyRegressor, MAE, RMSE, dan R kuadrat dari sklearn.metrics beserta artinya dalam struk, R kuadrat yang bisa negatif, residual yang memperlihatkan model terlalu optimis di bulan Juni, dan dua jebakan dari tutorial lama.',
    [
      p(
        'Bu Rina membaca laporan Dimas dan bertanya, meleset 5,93 struk itu bagus atau buruk? Pertanyaan yang adil. Angka kesalahan tidak punya arti tanpa baseline, sama seperti nilai ujian 70 tidak berarti apa-apa sebelum tahu nilai rata-rata kelasnya.',
      ),
      p(
        'Sub-bab ini memberi kesalahan baseline, tiga ukuran kesalahan yang paling sering dipakai beserta bedanya, dan satu cara membaca kesalahan yang sering lebih berguna dari angka mana pun, yaitu melihat ke mana arahnya.',
      ),

      terms(
        {
          term: 'baseline',
          meaning:
            'Model paling sederhana yang masuk akal, dibaca beis-lain, artinya garis dasar. Model yang tidak mengalahkannya tidak berguna. `DummyRegressor` dari scikit-learn menebak satu angka yang sama untuk semua baris, bawaannya rata-rata `y` di training set.',
        },
        {
          term: 'MAE',
          meaning:
            'Mean absolute error, rata-rata selisih tanpa tanda antara nilai sebenarnya dan tebakan. Satuannya sama dengan target, di sini struk, sehingga paling mudah dijelaskan. Di scikit-learn dihitung dengan `mean_absolute_error`, versi resmi dari fungsi `mae` buatan sendiri di sub-bab 1.3.',
        },
        {
          term: 'RMSE',
          meaning:
            'Root mean squared error, akar dari rata-rata kuadrat selisih. Satuannya juga struk, tetapi karena selisih dikuadratkan dulu, satu kesalahan besar memperbesarnya jauh lebih banyak daripada banyak kesalahan kecil.',
        },
        {
          term: 'R kuadrat',
          meaning:
            'Ukuran seberapa banyak naik turunnya target yang dijelaskan model dibanding menebak rata-ratanya, ditulis R² dan dibaca R kuadrat. Nilai 1 berarti sempurna, 0 sama dengan selalu menebak rata-rata data itu, dan dokumentasi scikit-learn menyebut nilainya bisa negatif karena model bisa jauh lebih buruk.',
        },
        {
          term: 'residual',
          meaning:
            'Nilai sebenarnya dikurangi tebakan untuk setiap baris, yaitu sisa yang tidak berhasil ditebak model. Positif berarti tebakan terlalu rendah, negatif berarti terlalu tinggi. Polanya memperlihatkan apa yang tidak dipelajari model.',
        },
      ),

      h2('1. Baseline'),
      code(
        'python',
        `
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.linear_model import LinearRegression
        from sklearn.dummy import DummyRegressor
        from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score, mean_squared_error
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        data = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        data = data.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one").drop(columns="kota")
        data["hari_ke"] = (data["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        data["hari"] = data["tanggal"].dt.day_of_week
        data["gajian"] = ((data["tanggal"].dt.day >= 25) | (data["tanggal"].dt.day <= 2)).astype(int)
        data["hujan_lebat"] = (data["hujan_mm"] > 20).astype(int)
        fitur = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c", "cabang"]
        X = pd.get_dummies(data[fitur], columns=["hari", "cabang"], drop_first=True, dtype=int)
        y = data["struk"]
        latih = data["tanggal"] < "2026-05-01"
        X_latih, X_uji, y_latih, y_uji = X[latih], X[~latih], y[latih], y[~latih]
        model = LinearRegression().fit(X_latih, y_latih)
        pembanding = DummyRegressor(strategy="mean").fit(X_latih, y_latih)
        pembanding.predict(X_uji)[:3], y_latih.mean().round(2)
        `,
      ),
      code('text', `(array([30.90555556, 30.90555556, 30.90555556]), np.float64(30.91))`, {
        caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Persiapannya sama dengan sub-bab 1.4, dan empat potongan data diberi nama seperti hasil `train_test_split` supaya sel berikutnya terbaca. `DummyRegressor` dipakai persis seperti model sungguhan, `fit` lalu `predict`, tetapi ia mengabaikan semua fitur dan selalu menebak 30,91, rata-rata struk per cabang per hari di training set. Argumen `strategy="mean"` yang memintanya menebak rata-rata, dan itu memang bawaannya. Dokumentasinya sendiri menyebut model ini berguna sebagai baseline dan tidak untuk dipakai sungguhan.',
      ),

      h2('2. Tiga ukuran kesalahan'),
      code(
        'python',
        `
        hasil = {}
        for nama, m in [("pembanding", pembanding), ("regresi linear", model)]:
            tebakan = m.predict(X_uji)
            hasil[nama] = [mean_absolute_error(y_uji, tebakan), root_mean_squared_error(y_uji, tebakan), r2_score(y_uji, tebakan)]
        pd.DataFrame(hasil, index=["MAE", "RMSE", "R2"]).round(3)
        `,
      ),
      code(
        'text',
        `
              pembanding  regresi linear
        MAE        9.828           5.935
        RMSE      12.397           7.219
        R2        -0.535           0.479
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kini 5,93 punya arti. Menebak rata-rata meleset 9,83 struk, regresi linear 5,93, angka yang sama dengan sub-bab sebelumnya, kira-kira 40 persen lebih tepat. Itulah jawaban untuk Bu Rina.',
      ),
      p(
        'Setiap fungsi metrik menerima nilai sebenarnya lebih dulu, lalu tebakan. Ketiganya memberi pandangan yang berbeda, dan cara paling cepat melihat bedanya adalah contoh kecil.',
      ),
      code(
        'python',
        `
        pd.Series([3, 3, 3, 3]).mean(), mean_absolute_error([10, 10, 10, 10], [7, 7, 7, 7]), root_mean_squared_error([10, 10, 10, 10], [7, 7, 7, 7]), mean_absolute_error([10, 10, 10, 10], [10, 10, 10, -2]), root_mean_squared_error([10, 10, 10, 10], [10, 10, 10, -2])
        `,
      ),
      code('text', `(np.float64(3.0), 3.0, 3.0, 3.0, 6.0)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Empat hari bernilai 10. Tebakan pertama meleset 3 di setiap hari, MAE 3 dan RMSE 3. Tebakan kedua tepat di tiga hari dan meleset 12 di satu hari, MAE tetap 3, tetapi RMSE 6. RMSE menghukum satu kesalahan besar. Untuk jadwal pegawai, satu hari yang meleset 12 struk lebih menyakitkan daripada empat hari yang masing-masing meleset 3 struk, karena antrean panjang di satu hari membuat pelanggan pergi, sehingga RMSE layak dilihat. Untuk dijelaskan ke Bu Rina, MAE lebih mudah, rata-rata meleset sekian struk.',
      ),
      p(
        'Perhatikan juga keluarannya. `mean_absolute_error` mengembalikan `3.0`, bukan `np.float64(3.0)` seperti `mean` milik pandas. Fungsi metrik scikit-learn 1.9.1 mengembalikan bilangan desimal biasa Python, dan itu punya akibat di bagian Coba sendiri.',
      ),

      h2('3. R kuadrat yang negatif'),
      p(
        'R kuadrat baseline -0,535, negatif. Dokumentasi `r2_score` menyebut model yang selalu menebak rata-rata mendapat 0. Kenapa baseline mendapat kurang dari 0?',
      ),
      code(
        'python',
        `
        r2_score(y_uji, [y_uji.mean()] * len(y_uji)), round(r2_score(y_latih, model.predict(X_latih)), 3)
        `,
      ),
      code('text', `(0.0, 0.589)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Yang mendapat 0 adalah rata-rata data itu sendiri, di sini rata-rata Mei dan Juni. Baseline menebak rata-rata Januari sampai April, 30,91, sedangkan Mei dan Juni lebih ramai karena Kopi Pagi tumbuh. Ia lebih buruk dari rata-rata test set-nya sendiri, sehingga R kuadratnya negatif. R kuadrat di test set membandingkan model dengan tebakan yang diam-diam mengintip test set.',
      ),
      p(
        'R kuadrat regresi linear 0,589 di training set dan 0,479 di test set, pola yang sama dengan MAE di sub-bab 1.3. Artinya model menjelaskan kira-kira separuh naik turunnya struk harian. Separuh sisanya adalah hal yang tidak ada di fitur mana pun, dan bagian berikutnya melihatnya langsung.',
      ),

      h2('4. Membaca residual'),
      code(
        'python',
        `
        uji = data[~latih].assign(tebakan=model.predict(X_uji))
        uji["sisa"] = uji["struk"] - uji["tebakan"]
        uji.groupby("hari")["sisa"].mean().round(2).tolist(), uji.groupby(uji["tanggal"].dt.month)["sisa"].mean().round(2).to_dict(), uji["sisa"].mean().round(2)
        `,
      ),
      code(
        'text',
        `
        ([-3.36, -2.78, 0.22, -1.24, -1.18, -2.07, -2.44],
         {5: -0.19, 6: -3.63},
         np.float64(-1.88))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Rata-rata sisa seluruh test set -1,88, artinya tebakan rata-rata hampir 2 struk terlalu tinggi. Dipecah per hari, rata-ratanya dari -3,36 sampai 0,22, semuanya dekat dengan -1,88, sehingga ritme mingguan sudah tertangkap dan tidak ada hari yang meleset jauh berbeda dari hari lain. Dipecah per bulan, ceritanya muncul. Mei hampir tepat, -0,19, tetapi Juni -3,63. Model terlalu optimis untuk Juni.',
      ),
      code(
        'python',
        `
        fig, ax = plt.subplots(figsize=(9, 4))
        ax.scatter(uji["tanggal"], uji["sisa"], s=16, alpha=0.6)
        ax.axhline(0, color="black", linewidth=1)
        ax.tick_params(axis="x", labelrotation=45)
        ax.set_title("Sisa kesalahan regresi linear, Mei sampai Juni")
        ax.set_ylabel("Sebenarnya dikurangi tebakan (struk)");
        `,
      ),
      image(
        '/images/data-science/ml/1-5-sisa.png',
        'Scatter residual regresi linear untuk 183 hari dan cabang, Mei sampai Juni 2026, dengan garis hitam mendatar di nol. Di bulan Mei titik-titik tersebar seimbang di atas dan di bawah nol, antara sekitar minus 17 dan 18. Di bulan Juni lebih banyak titik berada di bawah nol, sebagian besar antara minus 15 dan 7.',
        789,
        426,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Setiap titik satu hari di satu cabang. Di Mei titik tersebar seimbang di sekitar nol, di Juni awan titik bergeser ke bawah. Dugaan pertama Dimas, model terlalu jauh dari training set-nya, dan melatih ulang setiap bulan akan memperbaikinya. Dugaan itu bisa diuji. Dilatih dengan data sampai akhir Mei, sisa rata-rata Juni masih -3,51, hampir sama dengan -3,63, dan koefisien `hari_ke` bergeser dari 0,095 ke 0,094 saja. Dugaan itu salah, dan jawabannya ada di kolom yang belum pernah dipakai.',
      ),
      code(
        'python',
        `
        struk = df.groupby("no_struk").agg(tanggal=("tanggal", "first"), member=("id_member", "first"))
        struk["jenis"] = struk["member"].notna().map({True: "member", False: "bukan_member"})
        per_bulan = struk.groupby([struk["tanggal"].dt.month, "jenis"]).size().unstack("jenis")
        hari = struk.groupby(struk["tanggal"].dt.month)["tanggal"].nunique()
        (per_bulan.div(hari, axis=0)).round(1)
        `,
      ),
      code(
        'text',
        `
        jenis    bukan_member  member
        tanggal
        1                76.8     4.8
        2                74.7    12.2
        3                75.7    18.8
        4                78.3    29.5
        5                81.8    34.7
        6                77.8    34.9
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Setiap struk diringkas menjadi satu baris berisi tanggal dan id member, lalu dihitung per bulan dan per jenis, dibagi banyaknya hari setiap bulan. `div(hari, axis=0)` membagi setiap baris dengan angka bulannya sendiri, sedangkan tanpa `axis=0` pandas mencocokkan menurut nama kolom. Struk bukan member hampir datar, antara 74,7 dan 81,8 sehari. Struk member naik dari 4,8 di Januari menjadi 34,7 di Mei, lalu berhenti di 34,9 di Juni. Pertumbuhan Kopi Pagi hampir seluruhnya datang dari member baru, dan `pelanggan.csv` menunjukkan pendaftarannya dari 1 Januari sampai 30 Mei, tidak satu pun di Juni.',
      ),
      p(
        'Model tidak tahu apa pun tentang member. Ia hanya melihat banyaknya struk naik seiring `hari_ke` dan melanjutkannya lurus, padahal sumber kenaikannya berhenti. Inilah risiko yang disebut di sub-bab 1.1, model menganggap masa depan mirip masa lalu, dan ia tidak bisa mempelajari sesuatu yang tidak ada di fiturnya. Residual yang bergeser menurut waktu adalah tanda seperti ini, dan melatih ulang dengan data yang lebih baru tidak selalu menolong.',
      ),
      code(
        'python',
        `
        uji.loc[uji["sisa"].abs().sort_values(ascending=False).index[:5], ["tanggal", "cabang", "struk", "tebakan", "sisa", "hujan_mm"]].round({"tebakan": 1, "sisa": 1})
        `,
      ),
      code(
        'text',
        `
               tanggal   cabang  struk  tebakan  sisa  hujan_mm
        444 2026-05-29  Bandung     65     47.1  17.9       0.0
        542 2026-06-30    Depok     19     35.9 -16.9       0.0
        434 2026-05-25    Depok     17     33.8 -16.8       0.0
        410 2026-05-17    Depok     56     39.4  16.6       0.0
        460 2026-06-03    Bogor     22     37.6 -15.6       0.0
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Lima kesalahan terbesar, diurutkan menurut besarnya tanpa tanda. `round` dengan dict hanya membulatkan dua kolom, karena kolom tanggal tidak bisa dibulatkan. Tidak satu pun hari hujan, dan harinya beragam, Jumat, Selasa, Senin, Minggu, dan Rabu. Tidak ada pola yang bisa dijadikan fitur baru. Hari-hari ini adalah noise dari sub-bab 4.6 kategori Analisis dan Visualisasi Data, dan 16 dari 183 baris meleset lebih dari 12 struk. Bila Bu Rina tahu sebabnya, misalnya acara di dekat cabang, itulah data yang perlu mulai dicatat.',
      ),

      h2('Coba sendiri'),
      p(
        'Kebiasaan dari pandas, membulatkan dengan `.round(3)`. Tebak dulu apa yang terjadi pada hasil `r2_score`.',
      ),
      code('python', `r2_score(y_uji, model.predict(X_uji)).round(3)`),
      code('text', `AttributeError: 'float' object has no attribute 'round'`, {
        caption: 'Baris terakhir traceback asli dari kernel Jupyter',
      }),
      p(
        'Seperti di bagian 2, fungsi metrik mengembalikan float biasa Python, dan float biasa tidak punya method `round`. Pakai fungsi bawaan `round(nilai, 3)` dari kategori Python untuk Data. Lalu tukar urutan argumennya, karena urutan itu mudah tertukar.',
      ),
      code(
        'python',
        `round(r2_score(y_uji, model.predict(X_uji)), 3), round(r2_score(model.predict(X_uji), y_uji), 3)`,
      ),
      code('text', `(0.479, -0.245)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tanpa error, angkanya berubah dari 0,479 menjadi -0,245. R kuadrat membandingkan dengan rata-rata argumen pertama, sehingga urutannya penting. MAE tidak berubah bila ditukar, tetapi biasakan urutan yang sama untuk semua metrik, nilai sebenarnya lebih dulu, `y_uji`, lalu tebakan.',
      ),

      h2('Rangkuman'),
      ul(
        'Kesalahan baru bermakna dibanding baseline. `DummyRegressor` menebak rata-rata training set dan meleset 9,83, regresi linear 5,93.',
        'MAE adalah rata-rata meleset dalam struk. RMSE menghukum kesalahan besar lebih berat.',
        'R kuadrat 1 sempurna, 0 sama dengan rata-rata data itu, dan bisa negatif. Regresi linear 0,479 di test set.',
        'Fungsi metrik menerima nilai sebenarnya lebih dulu, lalu tebakan, dan mengembalikan float biasa.',
        'Residual memperlihatkan arah. Model ini tepat di Mei dan terlalu optimis 3,63 struk di Juni, karena pertumbuhan dari member baru berhenti dan model melanjutkannya lurus.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Laporan Dimas kini memuat tiga baris, menebak rata-rata meleset 9,8 struk, model meleset 5,9, dan di Juni model rata-rata menebak 3,6 struk terlalu tinggi per cabang per hari karena pertumbuhan dari member baru berhenti. Bu Rina membenarkan bahwa sejak akhir Mei tidak ada pendaftaran member baru, dan ia memutuskan jadwal Juli disusun dari tebakan model dikurangi selisih itu, dengan catatan bahwa selisihnya kemungkinan melebar, karena model terus menaikkan garisnya sedangkan struk berhenti naik, dari -0,19 di Mei menjadi -3,63 di Juni, sehingga angka pengurangnya harus diperiksa lagi di akhir Juli. Untuk menyusun jadwal Juli, Juni sudah menjadi masa lalu, sehingga memakai angkanya sah. Yang tidak sah adalah memakai angka dari test set untuk memperbaiki nilai ujian model itu sendiri, seperti godaan di sub-bab 1.1. Dimas mencatat bahwa model membutuhkan keterangan tentang member, pertanyaan yang muncul lagi di Bab 2 saat member yang akan berhenti datang ditebak.',
      ),
      steps(
        {
          title: 'Ukur baseline',
          body: '`DummyRegressor` di training set yang sama, diukur di test set yang sama.',
        },
        {
          title: 'Hitung MAE, RMSE, dan R kuadrat',
          body: 'Nilai sebenarnya lebih dulu, lalu tebakan. Bulatkan dengan `round`.',
        },
        {
          title: 'Hitung residual',
          body: 'Sebenarnya dikurangi tebakan, lalu rata-ratakan per hari, per bulan, dan per cabang.',
        },
        {
          title: 'Gambar sisa terhadap waktu',
          body: 'Awan titik yang bergeser menunjukkan model yang makin jauh dari kenyataan.',
        },
        {
          title: 'Baca kesalahan terbesar satu per satu',
          body: 'Cari pola yang bisa menjadi fitur. Bila tidak ada, catat sebagai noise.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: got an unexpected keyword argument 'squared'`",
            '`mean_squared_error(..., squared=False)` dari tutorial lama. Argumen itu tidak ada lagi di scikit-learn 1.9.1',
            '`root_mean_squared_error`, yang menurut dokumentasinya ada sejak versi 1.4',
          ],
          [
            "`AttributeError: 'float' object has no attribute 'round'`",
            'Fungsi metrik mengembalikan float biasa Python',
            '`round(nilai, 3)`',
          ],
          [
            'Tidak ada error, R kuadrat negatif',
            'Model lebih buruk dari rata-rata test set itu sendiri, sering karena test set bergeser dari training set',
            'Bandingkan dengan baseline dan periksa residual menurut waktu',
          ],
          [
            'Tidak ada error, R kuadrat berubah saat argumen ditukar',
            'Urutan tebakan dan nilai sebenarnya tertukar',
            'Nilai sebenarnya selalu lebih dulu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Melaporkan kesalahan tanpa baseline',
            'Angkanya sudah dihitung dengan benar',
            'Tidak ada yang tahu 5,93 itu bagus. Baseline 9,83 yang memberinya arti',
          ],
          [
            'Hanya melihat R kuadrat',
            'Satu angka dari 0 sampai 1',
            'Ia tidak bersatuan dan bisa negatif. MAE dalam struk lebih mudah dipakai',
          ],
          [
            'Hanya melihat rata-rata kesalahan',
            'Sudah ringkas',
            'Arahnya tersembunyi. Model terlalu optimis 3,63 di Juni',
          ],
          [
            'Menambah fitur untuk setiap kesalahan besar',
            'Setiap hari yang meleset terasa punya sebab',
            'Lima kesalahan terbesar tidak punya pola. Noise tidak bisa dipelajari',
          ],
        ],
      ),

      references(
        {
          label: 'Metrics and scoring, Regression metrics',
          href: 'https://scikit-learn.org/stable/modules/model_evaluation.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.metrics.r2_score',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.r2_score.html',
          source: 'scikit-learn',
          note: 'Bisa negatif, dan bernilai 0 untuk tebakan rata-rata',
        },
        {
          label: 'sklearn.metrics.root_mean_squared_error',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.root_mean_squared_error.html',
          source: 'scikit-learn',
          note: 'Ditambahkan di versi 1.4',
        },
        {
          label: 'sklearn.metrics.mean_absolute_error',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.metrics.mean_absolute_error.html',
          source: 'scikit-learn',
        },
        {
          label: 'sklearn.dummy.DummyRegressor',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyRegressor.html',
          source: 'scikit-learn',
          note: 'Baseline, tidak untuk dipakai sungguhan',
        },
      ),
    ],
  ),
  written(
    'overfitting-dan-underfitting',
    'Overfitting dan Underfitting',
    17,
    'Decision tree yang menghafal 360 hari latihan sampai kesalahannya nol lalu meleset di hari baru, decision tree yang terlalu sederhana, membaca keduanya dari training error dan test error di setiap kedalaman, dan kenapa decision tree terbaik pun kalah dari regresi linear di data Kopi Pagi.',
    [
      p(
        'Rafi, rekan Dimas di kantor pusat, menyarankan model yang lebih kuat dari regresi linear. Decision tree, katanya, bisa menangkap pola apa pun. Dimas mencobanya, dan di training set hasilnya sempurna, kesalahan nol struk. Ia hampir yakin sudah menemukan model terbaik.',
      ),
      p(
        'Sub-bab 1.3 sudah memperingatkan bahwa kesalahan di training set menjawab pertanyaan yang salah. Sub-bab ini memperlihatkan bentuk terekstrem dari peringatan itu, model yang menghafal, dan kebalikannya, model yang terlalu sederhana untuk mempelajari apa pun. Keduanya terlihat bila training error dan test error dibaca bersama. Training error yang sudah besar menandai model yang terlalu sederhana, dan test error yang berhenti membaik sementara training error terus turun menandai model yang menghafal.',
      ),

      terms(
        {
          term: 'decision tree',
          meaning:
            'Model yang menebak dengan serangkaian pertanyaan ya atau tidak tentang fitur, misalnya apakah hari ke-71 sudah lewat, lalu apakah hari ini Sabtu. Setiap ujung jalan disebut daun dan berisi satu angka tebakan, rata-rata `y` training set yang sampai di daun itu. Bentuknya seperti pohon terbalik dengan akar di atas. Di scikit-learn `DecisionTreeRegressor` untuk regresi.',
        },
        {
          term: 'overfitting',
          meaning:
            'Keadaan ketika model mempelajari training set terlalu persis, termasuk noise yang tidak akan terulang, sehingga training error-nya kecil tetapi test error-nya besar. Seperti siswa yang menghafal kunci jawaban latihan lalu bingung saat soalnya diganti.',
        },
        {
          term: 'underfitting',
          meaning:
            'Kebalikannya, model yang terlalu sederhana untuk menangkap pola yang ada, sehingga training error dan test error-nya sama-sama besar.',
        },
        {
          term: 'max_depth',
          meaning:
            'Argumen yang membatasi banyaknya pertanyaan berurutan dari akar sampai daun. `max_depth=1` hanya boleh satu pertanyaan. Bawaannya `None`, tanpa batas, sehingga decision tree terus bercabang sampai setiap daun murni.',
        },
        {
          term: 'hyperparameter',
          meaning:
            'Pengaturan model yang dipilih manusia sebelum `fit`, bukan dipelajari dari data, misalnya `max_depth`. Kebalikannya koefisien regresi linear, yang dipelajari. Bab 3 membahas cara memilihnya tanpa menyentuh test set.',
        },
      ),

      h2('1. Decision tree yang menghafal'),
      code(
        'python',
        `
        import pandas as pd
        import matplotlib.pyplot as plt
        from sklearn.tree import DecisionTreeRegressor
        from sklearn.linear_model import LinearRegression
        from sklearn.metrics import mean_absolute_error
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        data = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        data = data.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one").drop(columns="kota")
        data["hari_ke"] = (data["tanggal"] - pd.Timestamp("2026-01-01")).dt.days
        data["hari"] = data["tanggal"].dt.day_of_week
        data["gajian"] = ((data["tanggal"].dt.day >= 25) | (data["tanggal"].dt.day <= 2)).astype(int)
        data["hujan_lebat"] = (data["hujan_mm"] > 20).astype(int)
        fitur = ["hari_ke", "hari", "gajian", "hujan_mm", "hujan_lebat", "suhu_c", "cabang"]
        X = pd.get_dummies(data[fitur], columns=["hari", "cabang"], drop_first=True, dtype=int)
        y = data["struk"]
        latih = data["tanggal"] < "2026-05-01"
        X_latih, X_uji, y_latih, y_uji = X[latih], X[~latih], y[latih], y[~latih]
        pohon = DecisionTreeRegressor(random_state=0).fit(X_latih, y_latih)
        pohon.get_depth(), pohon.get_n_leaves(), round(mean_absolute_error(y_latih, pohon.predict(X_latih)), 2), round(mean_absolute_error(y_uji, pohon.predict(X_uji)), 2)
        `,
      ),
      code('text', `(18, np.int64(325), 0.0, 6.67)`, {
        caption: 'Keluaran asli dari kernel Jupyter, scikit-learn 1.9.1',
      }),
      p(
        'Persiapannya sama dengan sub-bab 1.5. `DecisionTreeRegressor` dipakai dengan pola yang sama, `fit` lalu `predict`, dan `random_state=0` mengunci pilihan acak di dalamnya, urutan fitur yang dicoba di setiap cabang. Pengaruhnya tidak kecil untuk decision tree penuh. Dilatih ulang dengan 30 `random_state` berbeda, test error-nya berkisar 6,31 sampai 7,89, sedangkan decision tree kedalaman 5 hanya 6,20 sampai 6,28. Decision tree yang menghafal juga goyah, karena detail yang dihafalnya bergantung pada kebetulan. Tanpa batas, decision tree ini bercabang sampai 18 pertanyaan berurutan dan punya 325 daun untuk 360 baris latihan, angka yang dibaca dengan `get_depth()` dan `get_n_leaves()`. Hampir setiap hari latihan mendapat daun sendiri, dan karena itu training error-nya nol. Di Mei dan Juni, kesalahannya 6,67, lebih buruk dari regresi linear 5,93. Inilah overfitting. Dokumentasi scikit-learn menyebut decision tree bisa tumbuh terlalu rumit sampai tidak lagi menggambarkan data secara umum, dan menyarankan membatasi kedalamannya.',
      ),

      h2('2. Kesalahan di setiap kedalaman'),
      code(
        'python',
        `
        baris = []
        for d in [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, None]:
            m = DecisionTreeRegressor(max_depth=d, random_state=0).fit(X_latih, y_latih)
            baris.append({"max_depth": d, "latih": round(mean_absolute_error(y_latih, m.predict(X_latih)), 2), "uji": round(mean_absolute_error(y_uji, m.predict(X_uji)), 2)})
        hasil = pd.DataFrame(baris)
        hasil
        `,
      ),
      code(
        'text',
        `
            max_depth  latih   uji
        0         1.0   6.74  8.42
        1         2.0   6.09  7.23
        2         3.0   5.62  6.66
        3         4.0   4.96  6.49
        4         5.0   4.37  6.24
        5         6.0   3.70  6.75
        6         8.0   2.22  7.34
        7        10.0   1.05  6.48
        8        12.0   0.36  7.11
        9        15.0   0.01  7.38
        10        NaN   0.00  6.67
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Setiap putaran melatih decision tree dengan batas kedalaman yang berbeda, dari satu pertanyaan sampai tanpa batas, `None`. pandas menulis `None` sebagai `NaN` dan kedalaman lain sebagai desimal, karena satu kolom angka tidak bisa menyimpan keduanya sebagai bilangan bulat, seperti kolom `Int64` di sub-bab 1.2 kategori Analisis dan Visualisasi Data. Grafiknya lebih mudah dibaca.',
      ),
      code(
        'python',
        `
        fig, ax = plt.subplots(figsize=(8, 4))
        kedalaman = hasil["max_depth"].fillna(pohon.get_depth())
        ax.plot(kedalaman, hasil["latih"], marker="o", label="Kesalahan latih")
        ax.plot(kedalaman, hasil["uji"], marker="s", linestyle="--", label="Kesalahan uji")
        ax.set_xticks(kedalaman, [f"{d:.0f}" for d in kedalaman[:-1]] + ["18\\npenuh"])
        ax.set_ylim(bottom=0)
        ax.set_xlabel("Kedalaman maksimum pohon")
        ax.set_ylabel("MAE (struk)")
        ax.set_title("Pohon keputusan, Januari sampai April lawan Mei dan Juni")
        ax.legend();
        `,
      ),
      image(
        '/images/data-science/ml/1-6-kedalaman.png',
        'Grafik dua garis terhadap kedalaman maksimum decision tree dari 1 sampai 18 penuh. Garis biru bertitik bulat, training error, turun terus dari 6,7 di kedalaman 1 sampai hampir 0 di kedalaman 15 dan 18. Garis oranye putus-putus bertitik kotak, test error, turun dari 8,4 ke titik terendah 6,2 di kedalaman 5, lalu naik turun antara 6,5 dan 7,4 di kedalaman yang lebih besar.',
        678,
        412,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        '`fillna` mengganti `None` dengan kedalaman decision tree penuh, 18, supaya bisa digambar, dan `set_xticks` menulis kedalaman yang benar-benar dicoba di sumbu datar. `\\n` di dalam teks label membuat baris baru. Kedua garis bercerita berbeda.',
      ),
      table(
        ['Kedalaman', 'Training error', 'Test error', 'Keadaan'],
        [
          [
            '1 sampai 2',
            'Besar, 6,74 dan 6,09',
            'Besar, 8,42 dan 7,23',
            'Underfitting, decision tree terlalu sederhana',
          ],
          ['4 sampai 5', 'Sedang', 'Terendah, 6,24 di kedalaman 5', 'Paling seimbang'],
          [
            '8 ke atas',
            'Turun menuju nol',
            'Naik turun antara 6,48 dan 7,38',
            'Overfitting, decision tree mulai menghafal',
          ],
        ],
      ),
      p(
        'Training error selalu turun saat decision tree dibuat lebih dalam, tanpa kecuali, karena decision tree yang lebih dalam selalu bisa meniru training set lebih persis. Test error tidak. Ia turun sampai kedalaman 5, lalu berhenti membaik dan naik turun tanpa arah, karena cabang tambahan hanya mempelajari noise dari hari-hari di training set. Tandanya bukan jarak kedua garis saja. Dari kedalaman 3 sampai 5 jaraknya melebar, dari 1,04 menjadi 1,87, padahal test error masih membaik, dan di kedalaman 1 jaraknya 1,68, lebih besar dari kedalaman 3, padahal decision tree itu terlalu sederhana. Overfitting dimulai ketika test error berhenti membaik atau naik sementara training error terus turun, di sini sesudah kedalaman 5. Underfitting terlihat dari training error yang sudah besar.',
      ),

      h2('3. Decision tree yang terlalu sederhana'),
      code(
        'python',
        `
        dangkal = DecisionTreeRegressor(max_depth=1, random_state=0).fit(X_latih, y_latih)
        from sklearn.tree import export_text
        print(export_text(dangkal, feature_names=list(X.columns)))
        `,
      ),
      code(
        'text',
        `
        |--- hari_ke <= 71.50
        |   |--- value: [28.08]
        |--- hari_ke >  71.50
        |   |--- value: [35.14]
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`export_text` menuliskan decision tree sebagai teks, dan `feature_names` memberinya nama kolom supaya pertanyaannya terbaca. Decision tree berkedalaman 1 hanya mengajukan satu pertanyaan, apakah hari ke-71 sudah lewat, sekitar pertengahan Maret. Sebelumnya ia menebak 28,08 struk, sesudahnya 35,14, untuk hari apa pun dan cabang mana pun. Ia menemukan pertumbuhan, pola terbesar di data, tetapi tidak tahu Sabtu, gajian, atau cabang. Training error-nya pun besar, 6,74, karena model ini memang tidak mampu meniru training set. Itulah underfitting.',
      ),

      h2('4. Kenapa decision tree kalah dari regresi linear'),
      code(
        'python',
        `
        lin = LinearRegression().fit(X_latih, y_latih)
        round(mean_absolute_error(y_latih, lin.predict(X_latih)), 2), round(mean_absolute_error(y_uji, lin.predict(X_uji)), 2)
        `,
      ),
      code('text', `(4.57, 5.93)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Regresi linear punya training error 4,57, lebih buruk dari decision tree kedalaman 5 sekalipun, tetapi test error-nya 5,93, lebih baik dari decision tree terbaik, 6,24. Jarak kecil antara 4,57 dan 5,93 berarti model ini tidak banyak menghafal. Ada satu alasan lagi, dan ia terlihat dari angka terbesar.',
      ),
      code('python', `pohon.predict(X_uji).max(), y_latih.max(), y_uji.max()`),
      code('text', `(np.float64(56.0), np.int64(56), np.int64(65))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Tebakan terbesar decision tree di Mei dan Juni 56, sama persis dengan nilai terbesar di training set. Setiap daun berisi rata-rata hari-hari latihan, sehingga decision tree tidak pernah bisa menebak di atas nilai tertinggi yang pernah ia lihat, padahal Mei dan Juni punya hari dengan 65 struk. Dokumentasi scikit-learn menyebut tebakan decision tree berbentuk potongan-potongan bernilai tetap, dan karena itu tidak pandai menebak di luar rentang training set. Regresi linear bisa melanjutkan pertumbuhan lewat `hari_ke`, dengan risiko yang terlihat di sub-bab 1.5. Model yang lebih kuat tidak selalu lebih baik, dan bentuk datanya yang menentukan.',
      ),

      h2('Coba sendiri'),
      p(
        'Kedalaman 0 terdengar seperti model paling sederhana yang mungkin. Tebak dulu apakah scikit-learn menerimanya.',
      ),
      code('python', `DecisionTreeRegressor(max_depth=0).fit(X_latih, y_latih)`),
      code(
        'text',
        `InvalidParameterError: The 'max_depth' parameter of DecisionTreeRegressor must be an int in the range [1, inf) or None. Got 0 instead.`,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, scikit-learn 1.9.1' },
      ),
      p(
        'Ditolak, dengan pesan yang menyebut rentang yang sah, bilangan bulat dari 1 sampai tak terhingga, atau `None`. scikit-learn memeriksa setiap argumen saat `fit`, bukan saat model dibuat, sehingga `DecisionTreeRegressor(max_depth=0)` sendiri tidak memunculkan apa pun. Model paling sederhana yang sungguhan adalah `DummyRegressor` dari sub-bab 1.5, dan ia menjadi batas bawah yang harus dikalahkan setiap decision tree.',
      ),

      h2('Rangkuman'),
      ul(
        'Overfitting berarti training error kecil tetapi test error besar. Decision tree penuh 325 daun untuk 360 baris, training error 0, uji 6,67.',
        'Underfitting berarti keduanya besar. Decision tree kedalaman 1, training error 6,74 dan test error 8,42.',
        'Training error selalu turun saat model dibuat lebih rumit. Test error turun lalu berhenti membaik, di sini terendah 6,24 di kedalaman 5.',
        '`max_depth` adalah hyperparameter, dipilih manusia, bukan dipelajari. Memilihnya dengan melihat test set membuat ujiannya tidak jujur, dan Bab 3 memberi caranya.',
        'Decision tree tidak bisa menebak di luar rentang training set-nya, sehingga regresi linear tetap lebih baik untuk Kopi Pagi yang sedang tumbuh.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas tidak memakai decision tree penuh. Ia mengirim grafik bagian 2 ke Rafi dengan satu kalimat, kesalahan nol di training set adalah tanda menghafal, bukan tanda bagus. Rafi bertanya kenapa tidak memakai kedalaman 5 saja, yang terbaik di test set. Dimas menjawab, kedalaman 5 dipilih dengan melihat test set, sehingga 6,24 bukan lagi perkiraan yang jujur untuk data baru. Lagi pula regresi linear tetap lebih baik di sini. Pilihan model ditunda sampai Bab 3, saat ada cara memilih tanpa menyentuh test set.',
      ),
      steps(
        {
          title: 'Ukur training error dan test error bersama',
          body: 'Satu angka saja tidak cukup untuk melihat menghafal atau tidak.',
        },
        {
          title: 'Coba beberapa tingkat kerumitan',
          body: 'Misalnya `max_depth` dari 1 sampai tanpa batas, lalu gambar kedua kesalahannya.',
        },
        {
          title: 'Kenali kedua ujung',
          body: 'Keduanya besar berarti underfitting. Training error menuju nol dan test error tidak membaik berarti overfitting.',
        },
        {
          title: 'Bandingkan dengan model lain dan baseline',
          body: 'Regresi linear dan `DummyRegressor` di pemisahan yang sama.',
        },
        {
          title: 'Jangan memilih hyperparameter dari test set',
          body: 'Catat hasilnya sebagai pengamatan, dan pilih dengan cara Bab 3.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`InvalidParameterError: The 'max_depth' parameter of DecisionTreeRegressor must be an int in the range [1, inf) or None. Got 0 instead.`",
            'Nilai argumen di luar rentang yang sah',
            'Bilangan bulat mulai 1, atau `None` untuk tanpa batas',
          ],
          [
            'Tidak ada error, training error tepat nol',
            'Decision tree tanpa batas menghafal hampir setiap baris',
            'Batasi `max_depth`, lalu ukur di test set',
          ],
          [
            'Tidak ada error, tebakan tidak pernah melewati nilai tertentu',
            'Daun decision tree hanya berisi rata-rata training set',
            'Untuk data yang tumbuh, bandingkan dengan model yang bisa melanjutkan tren',
          ],
          [
            'Tidak ada error, hasil decision tree berubah setiap dijalankan',
            '`random_state` tidak ditulis',
            '`random_state=0` atau angka tetap lain',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Bangga dengan training error nol',
            'Model terlihat sempurna',
            'Ia menghafal 325 daun untuk 360 baris, dan kalah dari regresi linear di data baru',
          ],
          [
            'Memilih kedalaman terbaik dari test set',
            'Angkanya memang paling kecil di sana',
            'Test set berubah menjadi training set tambahan, dan 6,24 berhenti menjadi perkiraan jujur',
          ],
          [
            'Menganggap model yang lebih kuat pasti lebih baik',
            'Decision tree bisa menangkap pola apa pun',
            'Decision tree tidak bisa menebak di luar rentang training set, dan Kopi Pagi sedang tumbuh',
          ],
          [
            'Membaca naik turun test error di kedalaman besar sebagai pola',
            'Garisnya bergerak',
            'Itu noise. Yang bermakna adalah test error yang berhenti membaik',
          ],
        ],
      ),

      references(
        {
          label: 'Decision Trees',
          href: 'https://scikit-learn.org/stable/modules/tree.html',
          source: 'scikit-learn',
          note: 'Overfitting pada decision tree yang terlalu rumit dan tebakan yang tidak pandai di luar rentang data',
        },
        {
          label: 'sklearn.tree.DecisionTreeRegressor',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeRegressor.html',
          source: 'scikit-learn',
          note: 'Argumen max_depth, get_depth, dan get_n_leaves',
        },
        {
          label: 'sklearn.tree.export_text',
          href: 'https://scikit-learn.org/stable/modules/generated/sklearn.tree.export_text.html',
          source: 'scikit-learn',
        },
        {
          label: 'Underfitting vs. Overfitting',
          href: 'https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),
];
