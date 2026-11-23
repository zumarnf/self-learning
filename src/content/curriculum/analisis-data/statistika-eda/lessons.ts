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
 * Analisis dan Visualisasi Data — Chapter 4, statistics and exploratory data analysis.
 *
 * Answers the questions earlier chapters deliberately left open: whether the payday lift, the rain
 * effect, and the drop in kopi susu's share could be chance. SciPy 1.18.1 enters here, so
 * docs.scipy.org joins OFFICIAL_DOC_HOSTS only from this chapter on.
 *
 * Every output was produced by a real Jupyter kernel (Python 3.14.10, pandas 3.1.0, NumPy 2.5.4,
 * SciPy 1.18.1, matplotlib 3.11.2) reading the locked files under public/data/kopi-pagi/.
 * Cases kasus/a4-*.py, outputs keluaran/a4-*.txt and keluaran/a4-*.png.
 */

export const lessons: LessonDraft[] = [
  written(
    'pusat-dan-sebaran',
    'Pusat dan Sebaran',
    14,
    'Merangkum banyak angka menjadi sedikit angka yang jujur, dari rata-rata, median, dan modus, satu nilai ekstrem yang menggeser rata-rata, standard deviation dan kenapa NumPy dan pandas memberi angka berbeda, kuartil dan IQR, sampai koefisien variasi untuk membandingkan sebaran antar cabang.',
    [
      p(
        'Bu Rina sedang menyusun anggaran stok untuk bulan depan. Ia bertanya dua hal tentang omzet harian setiap cabang. Berapa biasanya, dan seberapa jauh ia bisa naik turun dari biasanya. Pertanyaan pertama menentukan berapa stok yang disiapkan. Pertanyaan kedua menentukan berapa cadangan yang perlu ada supaya hari ramai tidak kehabisan.',
      ),
      p(
        'Kedua pertanyaan itu adalah inti statistika deskriptif. Ukuran pusat menjawab berapa biasanya, dan ukuran sebaran menjawab seberapa jauh naik turunnya. Bab 2 dan 3 sudah memakai beberapa di antaranya, rata-rata, median, dan boxplot. Sub-bab ini menyusun semuanya dengan rapi, termasuk satu perbedaan antara NumPy dan pandas yang membuat dua orang menghitung standard deviation data yang sama dan mendapat angka berbeda.',
      ),

      terms(
        {
          term: 'rata-rata',
          meaning:
            'Jumlah semua nilai dibagi banyaknya, istilah Inggrisnya mean. Semua nilai ikut mempengaruhinya, termasuk nilai yang sangat besar atau sangat kecil.',
        },
        {
          term: 'median',
          meaning:
            'Nilai tengah setelah data diurutkan, dibahas di sub-bab 3.4. Separuh data di bawahnya, separuh di atasnya. Tahan terhadap beberapa nilai ekstrem.',
        },
        {
          term: 'modus',
          meaning:
            'Nilai yang paling sering muncul, istilah Inggrisnya mode. `Series.mode()` mengembalikan Series, karena bisa ada lebih dari satu nilai yang sama seringnya.',
        },
        {
          term: 'standard deviation',
          meaning:
            'Ukuran seberapa jauh nilai-nilai biasanya berada dari rata-ratanya, disingkat std. Makin besar angkanya, makin berjauhan nilai-nilai itu satu sama lain. Satuannya sama dengan datanya, misalnya ribu rupiah.',
        },
        {
          term: 'ddof',
          meaning:
            'Singkatan delta degrees of freedom. Dokumentasi pandas dan NumPy sama-sama menyebut pembagi di rumus standard deviation adalah N dikurangi ddof, dengan N banyaknya nilai. Bawaannya berbeda, 1 di pandas dan 0 di NumPy.',
        },
        {
          term: 'IQR',
          meaning:
            'Singkatan interquartile range, dibaca per huruf, ai-kyu-ar. Kuartil ketiga dikurangi kuartil pertama, yaitu lebar rentang yang memuat separuh data di tengah. Ini tinggi kotak di boxplot sub-bab 3.4.',
        },
        {
          term: 'koefisien variasi',
          meaning:
            'Standard deviation dibagi rata-rata, istilah Inggrisnya coefficient of variation, disingkat CV. Tanpa satuan, sehingga sebaran kelompok yang ukurannya berbeda bisa dibandingkan.',
        },
      ),

      h2('1. Tiga ukuran pusat'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        struk = df.groupby("no_struk")["total"].sum() / 1000
        struk.mean().round(2), struk.median(), struk.mode().tolist()
        `,
      ),
      code('text', `(np.float64(30.67), np.float64(25.0), [12.0])`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      }),
      p(
        'Belanja per struk dalam ribu rupiah, seperti sub-bab 3.4, punya tiga pusat yang berbeda. Rata-rata 30,67 ribu, median 25 ribu, dan modus 12 ribu. Ketiganya benar, dan ketiganya menjawab pertanyaan yang berbeda.',
      ),
      table(
        ['Ukuran', 'Nilai', 'Menjawab pertanyaan', 'Dipakai saat'],
        [
          [
            'Rata-rata',
            '30,67 ribu',
            'Bila semua belanja dibagi rata, berapa per struk?',
            'Menghitung total dari banyaknya struk, misalnya omzet yang diharapkan dari 1.000 struk',
          ],
          [
            'Median',
            '25 ribu',
            'Berapa belanja pelanggan yang di tengah?',
            'Menggambarkan pelanggan yang khas, terutama bila sebarannya miring',
          ],
          [
            'Modus',
            '12 ribu',
            'Belanja berapa yang paling sering?',
            'Data yang nilainya berulang, seperti harga satu menu',
          ],
        ],
      ),
      p(
        'Modus 12 ribu adalah satu teh tarik, sesuai `struk.value_counts().head(3)` yang memperlihatkan 1.316 struk bernilai tepat 12 ribu, disusul 22 ribu dan 20 ribu, persis temuan histogram di sub-bab 3.4. Untuk anggaran Bu Rina, rata-rata yang dibutuhkan, karena ia ingin total. Untuk menggambarkan pelanggan biasa di poster promosi, median yang jujur.',
      ),

      h2('2. Satu nilai ekstrem'),
      p(
        'Di 18.121 struk, satu nilai ekstrem hampir tidak terasa. Pengaruhnya jelas di data yang sedikit, misalnya gelas yang terjual di satu cabang selama seminggu.',
      ),
      code(
        'python',
        `
        tujuh = pd.Series([35, 31, 44, 36, 47, 61, 55])
        dengan_rapat = pd.Series([35, 31, 44, 36, 47, 61, 300])
        round(tujuh.mean(), 1), tujuh.median(), round(dengan_rapat.mean(), 1), dengan_rapat.median()
        `,
      ),
      code('text', `(np.float64(44.1), np.float64(44.0), np.float64(79.1), np.float64(44.0))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Hari terakhir berubah dari 55 menjadi 300 gelas karena satu pesanan rapat kantor. Rata-rata seminggu melonjak dari 44,1 menjadi 79,1, hampir dua kali lipat, padahal enam hari lainnya tidak berubah. Median tetap 44. Bila Bu Rina menyiapkan stok harian berdasarkan rata-rata minggu itu, ia akan menyiapkan hampir dua kali yang dibutuhkan di hari biasa. Median tahan terhadap nilai ekstrem karena ia hanya peduli urutan, bukan besarnya nilai di ujung.',
      ),

      h2('3. Standard deviation, dan dua angka untuk data yang sama'),
      code(
        'python',
        `
        struk.std().round(2), np.std(struk.to_numpy()).round(2), struk.std(ddof=0).round(2)
        `,
      ),
      code('text', `(np.float64(17.78), np.float64(17.78), np.float64(17.78))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Standard deviation belanja per struk 17,78 ribu. Kasarnya, sebuah struk biasanya berjarak belasan ribu dari rata-rata 30,67 ribu, sebagian di atas, sebagian di bawah. Ketiga cara menghitungnya memberi angka yang sama. Sekarang ulangi untuk tujuh hari tadi.',
      ),
      code('python', `tujuh.std().round(2), np.std(tujuh.to_numpy()).round(2)`),
      code('text', `(np.float64(11.05), np.float64(10.23))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Data yang sama, dua angka. pandas memberi 11,05, NumPy memberi 10,23. Dokumentasi keduanya menjelaskan sebabnya. Pembaginya N dikurangi `ddof`, dan bawaan pandas `ddof=1` sedangkan NumPy `ddof=0`. Dengan tujuh nilai, pandas membagi dengan 6 dan NumPy dengan 7. Dengan 18.121 nilai, membagi dengan 18.120 atau 18.121 hampir tidak berbeda, dan itu sebabnya angka di atas sama.',
      ),
      p(
        'Mana yang benar? Keduanya benar untuk pertanyaan yang berbeda. `ddof=1` dipakai bila data adalah sampel dan yang ingin ditebak adalah sebaran keseluruhan, alasannya dibahas di sub-bab 4.4. `ddof=0` dipakai bila data adalah keseluruhan yang ingin digambarkan. Yang penting, sebutkan alat dan pengaturannya saat melaporkan, dan jangan heran bila rekan yang memakai NumPy mendapat angka sedikit berbeda. Dokumentasi pandas sendiri menulis, untuk perilaku yang sama dengan `numpy.std`, pakai `ddof=0`.',
      ),

      h2('4. Kuartil, IQR, dan rentang'),
      code('python', `struk.quantile([0.25, 0.5, 0.75, 0.9]).round(1)`),
      code(
        'text',
        `
        0.25    17.0
        0.50    25.0
        0.75    40.0
        0.90    56.0
        Name: total, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`quantile` menerima angka antara 0 dan 1. Seperempat struk berbelanja 17 ribu atau kurang, separuh 25 ribu atau kurang, tiga perempat 40 ribu atau kurang, dan 90 persen 56 ribu atau kurang. Kuantil 0,9 sering lebih berguna daripada maksimum, misalnya untuk menyiapkan kasir bagi pesanan besar yang wajar, karena maksimum hanya satu struk.',
      ),
      p(
        'Dari kuartil, `q3 - q1` menghasilkan IQR 23 ribu, sedangkan rentang, maksimum dikurangi minimum, 138 ribu. Rentang hanya ditentukan dua nilai paling ujung, sehingga satu struk besar mengubahnya. IQR ditentukan separuh data di tengah, dan karena itu lebih tahan, sama seperti median dibanding rata-rata.',
      ),

      h2('5. Membandingkan sebaran antar cabang'),
      code(
        'python',
        `
        harian = df.groupby(["tanggal", "cabang"])["total"].sum().unstack("cabang") / 1_000_000
        ringkas = harian.agg(["mean", "median", "std"]).T.round(2)
        ringkas["cv"] = (ringkas["std"] / ringkas["mean"]).round(3)
        ringkas
        `,
      ),
      code(
        'text',
        `
                 mean  median   std     cv
        cabang
        Bandung  1.18    1.15  0.33  0.280
        Bogor    1.05    1.02  0.30  0.286
        Depok    0.83    0.81  0.25  0.301
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Inilah jawaban untuk Bu Rina, dalam juta rupiah per hari. `unstack` dari sub-bab 2.6 menjadikan setiap cabang satu kolom, `agg` menghitung tiga ukuran untuk setiap kolom, dan `.T` menukar baris dan kolom supaya cabang menjadi baris. Bandung biasanya 1,18 juta sehari, Bogor 1,05, Depok 0,83.',
      ),
      p(
        'Untuk sebaran, standard deviation Bandung terbesar, 0,33 juta, dan Depok terkecil, 0,25. Tetapi Bandung juga yang terbesar omzetnya, sehingga naik turun 0,33 juta di Bandung tidak sebesar naik turun 0,25 juta di Depok, relatif terhadap omzet biasanya. Koefisien variasi menyingkirkan ukuran itu. Depok paling bergejolak, 0,301, artinya naik turun hariannya sekitar 30 persen dari omzet biasanya. Untuk cadangan stok, Depok butuh cadangan yang relatif paling besar, walau angka mutlaknya paling kecil.',
      ),

      h2('Coba sendiri'),
      p(
        'Jalankan `struk.describe().round(2)`, lalu cocokkan setiap baris hasilnya dengan ukuran di sub-bab ini. Tebak dulu, `std` di `describe` memakai `ddof` berapa?',
      ),
      code(
        'text',
        `
        count    18121.00
        mean        30.67
        std         17.78
        min         12.00
        25%         17.00
        50%         25.00
        75%         40.00
        max        150.00
        Name: total, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`describe` adalah ringkasan semua ukuran sub-bab ini dalam satu perintah, kecuali modus. Standard deviation-nya sama dengan `struk.std()`, jadi memakai bawaan pandas, `ddof=1`. Di data sebesar ini perbedaannya tidak terlihat, tetapi di tujuh data ia sudah terlihat di desimal pertama.',
      ),

      h2('Rangkuman'),
      ul(
        'Rata-rata, median, dan modus menjawab pertanyaan berbeda. Rata-rata untuk total, median untuk yang khas, modus untuk yang paling sering.',
        'Satu nilai ekstrem bisa menggeser rata-rata jauh di data yang sedikit. Median dan IQR tahan terhadapnya.',
        'Standard deviation mengukur jarak biasa dari rata-rata, dalam satuan yang sama dengan datanya.',
        'pandas memakai `ddof=1` dan NumPy `ddof=0`. Bedanya terlihat di data yang sedikit.',
        '`quantile` menerima angka 0 sampai 1. Kuantil 0,9 sering lebih berguna daripada maksimum.',
        'Koefisien variasi membandingkan sebaran kelompok yang ukurannya berbeda.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Anggaran stok bulan depan Bu Rina kini dihitung dari dua angka per cabang. Rata-rata omzet harian untuk stok dasar, dan standard deviation untuk cadangan. Untuk Depok, ia menyiapkan cadangan relatif paling besar, sesuai koefisien variasinya, padahal sebelumnya ia menyiapkan cadangan yang sama untuk semua cabang. Untuk materi promosi, ia memakai median, belanja khas 25 ribu, bukan rata-rata 30 ribu yang membuat pelanggan bertanya kenapa belanjanya selalu di bawah rata-rata.',
      ),
      steps(
        {
          title: 'Tentukan pertanyaannya',
          body: 'Total, yang khas, atau yang paling sering. Pilih ukuran pusat dari situ.',
        },
        {
          title: 'Laporkan pusat bersama sebarannya',
          body: 'Rata-rata dengan standard deviation, atau median dengan IQR.',
        },
        {
          title: 'Periksa nilai ekstrem',
          body: 'Bila rata-rata jauh dari median, cari nilai yang menariknya.',
        },
        {
          title: 'Bandingkan dengan ukuran relatif',
          body: 'Koefisien variasi untuk kelompok yang besarnya berbeda.',
        },
        {
          title: 'Sebutkan alat dan pengaturannya',
          body: 'Terutama `ddof`, supaya angka bisa diulang orang lain.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `tujuh.quantile(25)`),
      code(
        'text',
        `
        ValueError: percentiles should all be in the interval [0, 1]
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Kuartil pertama ditulis `0.25`, bukan 25. `quantile` memakai pecahan dari 0 sampai 1, bukan persen, dan pesannya menyebut rentang yang sah itu.',
      ),
      code('python', `struk.mean`),
      code(
        'text',
        `
        <bound method Series.mean of no_struk
        1        34.0
        2        17.0
        3        16.0
        `,
        { caption: 'Awal keluaran asli dari kernel Jupyter, dipotong' },
      ),
      p(
        "Tanpa kurung, `struk.mean` bukan rata-rata, melainkan method itu sendiri, dan JupyterLab menampilkannya bersama isi Series-nya. Tidak ada error. Bila hasil ini dipakai dalam hitungan, misalnya `struk.mean * 2`, barulah muncul `TypeError: unsupported operand type(s) for *: 'method' and 'int'`. Tanda bahwa kurungnya lupa adalah tulisan `bound method` di awal keluaran.",
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: percentiles should all be in the interval [0, 1]`',
            'Kuantil ditulis sebagai persen',
            '`quantile(0.25)`',
          ],
          [
            'Tidak ada error, tampil `<bound method Series.mean ...>`',
            'Method dipanggil tanpa kurung',
            '`struk.mean()`',
          ],
          [
            'Tidak ada error, standard deviation berbeda dengan rekan',
            'Bawaan `ddof` pandas dan NumPy berbeda',
            'Sebutkan dan samakan `ddof`',
          ],
          [
            'Tidak ada error, rata-rata jauh dari median',
            'Nilai ekstrem atau sebaran miring',
            'Periksa nilai terbesar, laporkan median juga',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Melaporkan rata-rata saja',
            'Angka yang paling dikenal',
            'Tanpa sebaran, pembaca tidak tahu seberapa jauh hari biasa bisa menyimpang',
          ],
          [
            'Memakai rata-rata untuk menggambarkan pelanggan biasa',
            'Rata-rata terdengar mewakili',
            'Sebaran miring, pelanggan biasa di bawah rata-rata',
          ],
          [
            'Membandingkan standard deviation cabang besar dan kecil',
            'Satuannya sama',
            'Cabang besar selalu tampak lebih bergejolak. Pakai koefisien variasi',
          ],
          ['Menyamakan hasil NumPy dan pandas', 'Fungsinya bernama sama', 'Bawaan `ddof` berbeda'],
          [
            'Memakai rentang sebagai ukuran sebaran',
            'Mudah dihitung',
            'Ditentukan dua nilai paling ujung saja',
          ],
        ],
      ),
      callout(
        'tip',
        'Pusat dan sebaran selalu berpasangan',
        'Satu angka pusat tanpa sebaran seperti ramalan cuaca yang hanya menyebut suhu rata-rata tanpa menyebut siang dan malam. Biasakan melaporkan pasangan, rata-rata dengan standard deviation, atau median dengan IQR.',
      ),

      references(
        {
          label: 'pandas.Series.std',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.std.html',
          source: 'pandas',
          note: 'Bawaan ddof 1, dan cara menyamakan dengan numpy.std',
        },
        {
          label: 'numpy.std',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.std.html',
          source: 'NumPy',
          note: 'Bawaan ddof 0',
        },
        {
          label: 'pandas.Series.quantile',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.quantile.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.mode',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.mode.html',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'distribusi-dan-pencilan',
    'Distribusi dan Outlier',
    14,
    'Mengenali bentuk distribusi dengan histogram dan skew, mengukur seberapa jauh sebuah nilai dengan z-score, menandai outlier dengan aturan IQR, dan kapan aturan statistik ikut menandai nilai yang sah, janji dari sub-bab 1.7.',
    [
      p(
        'Di sub-bab 3.4, boxplot belanja per struk memperlihatkan ratusan lingkaran kecil di atas whisker-nya, outlier menurut aturan Tukey. Bu Rina bertanya, apakah struk-struk itu kesalahan yang harus dibuang? Di sub-bab 1.7, Dimas menolak memakai batas rata-rata ditambah tiga standard deviation untuk jumlah pesanan, dan berjanji membahas kapan batas statistik tepat dan kapan tidak.',
      ),
      p(
        'Sub-bab ini menepati janji itu. Ia memperkenalkan dua cara mengukur seberapa tidak biasa sebuah nilai, z-score dan aturan IQR, memperlihatkan kenapa keduanya memberi jawaban berbeda di data yang miring, lalu menguji keduanya pada struk terbesar Kopi Pagi untuk melihat apakah struk itu memang kesalahan.',
      ),

      terms(
        {
          term: 'distribusi',
          meaning:
            'Bentuk sebaran nilai, dibaca dari histogram. Distribusi simetris punya ekor kiri dan kanan yang kurang lebih sama panjang. Distribusi miring punya satu ekor yang lebih panjang.',
        },
        {
          term: 'skew',
          meaning:
            'Ukuran kemiringan distribusi, istilah Indonesianya kemencengan. Nol berarti simetris, positif berarti ekornya memanjang ke kanan, negatif ke kiri. Di pandas, `Series.skew()`.',
        },
        {
          term: 'z-score',
          meaning:
            'Jarak sebuah nilai dari rata-rata, diukur dalam satuan standard deviation, dibaca zi-skor. Z-score 2 berarti dua standard deviation di atas rata-rata, dan -1 berarti satu standard deviation di bawahnya. Dihitung dengan `(nilai - rata-rata) / standard deviation`.',
        },
        {
          term: 'aturan IQR',
          meaning:
            'Batas outlier dari kuartil, yaitu kuartil pertama dikurangi 1,5 kali IQR untuk batas bawah dan kuartil ketiga ditambah 1,5 kali untuk batas atas. Batas yang sama dengan yang dipakai whisker boxplot di sub-bab 3.4.',
        },
        {
          term: 'outlier',
          meaning:
            'Nilai yang jauh dari sebagian besar data, dibahas di sub-bab 3.4. Outlier adalah hasil hitungan, bukan vonis. Ia bisa kesalahan, kejadian langka yang sah, atau tanda bahwa aturannya tidak cocok dengan datanya.',
        },
      ),

      h2('1. Dua bentuk distribusi'),
      code(
        'python',
        `
        import matplotlib.pyplot as plt
        import pandas as pd
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        struk = df.groupby("no_struk")["total"].sum() / 1000
        harian_bandung = df[df["cabang"] == "Bandung"].groupby("tanggal")["total"].sum() / 1_000_000
        round(struk.skew(), 2), round(harian_bandung.skew(), 2)
        `,
      ),
      code('text', `(np.float64(1.32), np.float64(0.48))`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      }),
      code(
        'python',
        `
        fig, (kiri, kanan) = plt.subplots(1, 2, figsize=(10, 4), layout="constrained")
        kiri.hist(harian_bandung, bins=15, edgecolor="white")
        kiri.set_title("Omzet harian Bandung, hampir simetris")
        kiri.set_xlabel("Juta rupiah")
        kiri.set_ylabel("Banyak hari")
        kanan.hist(struk, bins=range(0, 160, 10), edgecolor="white", color="C1")
        kanan.set_title("Belanja per struk, miring ke kanan")
        kanan.set_xlabel("Ribu rupiah")
        kanan.set_ylabel("Banyak struk");
        `,
      ),
      image(
        '/images/data-science/statistika/4-2-bentuk.png',
        'Dua histogram berdampingan. Kiri, omzet harian Bandung dalam juta rupiah, berpuncak di sekitar 0,9 sampai 1,3 juta dan menurun ke kedua sisi dari sekitar 0,55 sampai 2,2 juta, hampir simetris. Kanan, belanja per struk dalam ribu rupiah, menumpuk di 10 sampai 20 ribu lalu menurun panjang ke kanan sampai sekitar 100 ribu, miring ke kanan.',
        1011,
        411,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Dua data dari toko yang sama, dua bentuk. Omzet harian Bandung berpuncak di tengah dan menurun ke kedua sisi dengan kecepatan yang kurang lebih sama, skew 0,48, sedikit condong ke kanan. Belanja per struk menumpuk di kiri dan berekor panjang ke kanan, skew 1,32. Bentuknya menjelaskan sebabnya. Omzet harian adalah jumlah dari puluhan struk, dan jumlah banyak nilai cenderung berkumpul di tengah. Belanja per struk punya batas bawah keras, satu barang termurah 12 ribu, tetapi tidak punya batas atas yang jelas.',
      ),

      h2('2. Z-score'),
      code(
        'python',
        `
        z = (struk - struk.mean()) / struk.std()
        z.head(3).round(2)
        `,
      ),
      code(
        'text',
        `
        no_struk
        1    0.19
        2   -0.77
        3   -0.83
        Name: total, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Struk 1 berbelanja 0,19 standard deviation di atas rata-rata, struk 2 sedikit di bawah. Z-score membuat nilai dari data yang berbeda satuan bisa dibandingkan, karena semuanya diukur dalam satuan standard deviation. Aturan yang sering dipakai, nilai dengan z-score di atas 3 atau di bawah -3 dianggap outlier.',
      ),
      code(
        'python',
        `
        (z.abs() > 3).sum(), (z > 3).sum(), (z < -3).sum(), struk[z > 3].min()
        `,
      ),
      code('text', `(np.int64(211), np.int64(211), np.int64(0), np.float64(85.0))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`z.abs()` membuang tanda minus, sehingga `z.abs() > 3` menangkap kedua sisi sekaligus, lalu kedua hitungan berikutnya memisahkan sisi kanan dan kiri. Aturan itu menandai 211 struk, semuanya di sisi kanan, mulai dari 85 ribu. Tidak ada satu pun di sisi kiri, karena struk terkecil, 12 ribu, hanya sekitar satu standard deviation di bawah rata-rata. Di data yang miring, aturan z-score yang simetris hanya bisa menemukan outlier di satu sisi, dan di sisi itu ia menandai ekor yang memang wajar ada.',
      ),

      h2('3. Aturan IQR'),
      code(
        'python',
        `
        q1, q3 = struk.quantile([0.25, 0.75])
        iqr = q3 - q1
        batas_bawah, batas_atas = q1 - 1.5 * iqr, q3 + 1.5 * iqr
        batas_bawah, batas_atas, (struk < batas_bawah).sum(), (struk > batas_atas).sum()
        `,
      ),
      code('text', `(-17.5, 74.5, np.int64(0), np.int64(493))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Batas atas aturan IQR 74,5 ribu, batas yang sama dengan yang dipakai whisker boxplot di sub-bab 3.4, dan menandai 493 struk. Batas bawahnya -17,5 ribu, belanja negatif yang mustahil, sehingga tidak ada outlier bawah. Dua aturan, dua jawaban, 211 dan 493 struk. Aturan IQR lebih ketat di data ini karena kuartil tidak ikut tertarik oleh ekor kanan, sedangkan rata-rata dan standard deviation yang dipakai z-score ikut membesar oleh ekor itu sendiri.',
      ),
      p(
        'Perbedaan ini adalah alasan utama aturan IQR lebih sering dipakai untuk data miring. Z-score cocok untuk distribusi yang kurang lebih simetris, seperti omzet harian Bandung di bagian 1.',
      ),

      h2('4. Janji dari sub-bab 1.7'),
      p(
        'Di sub-bab 1.7, Dimas menghitung bahwa batas rata-rata ditambah tiga standard deviation untuk jumlah pesanan di ekspor Depok sekitar 2,9, sehingga semua pesanan tiga gelas yang sah ikut ditandai. Sekarang dengan data bersih seluruh cabang.',
      ),
      code(
        'python',
        `
        jumlah = df["jumlah"]
        batas_statistik = jumlah.mean() + 3 * jumlah.std()
        round(batas_statistik, 2), (jumlah > batas_statistik).sum(), jumlah.value_counts().sort_index().to_dict()
        `,
      ),
      code('text', `(np.float64(2.71), np.int64(862), {1: 21698, 2: 4548, 3: 862})`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Batasnya 2,71, dan 862 baris ditandai outlier, persis semua baris berjumlah 3. Padahal data ini bersih, dan pesanan tiga gelas adalah kejadian biasa yang terjadi 862 kali. Masalahnya ada pada datanya, hanya tiga nilai yang mungkin, sangat menumpuk di 1. Rata-rata dan standard deviation menggambarkan data seperti ini dengan buruk, dan batas yang diturunkan darinya tidak bermakna.',
      ),
      table(
        ['Situasi', 'Aturan yang tepat', 'Alasannya'],
        [
          [
            'Batas dunia nyata diketahui, misalnya jumlah pesanan 1 sampai 5',
            'Aturan dunia nyata, seperti sub-bab 1.7',
            'Lebih bisa dipercaya daripada apa pun yang dihitung dari data',
          ],
          [
            'Data kurang lebih simetris, banyak nilai berbeda',
            'Z-score',
            'Rata-rata dan standard deviation menggambarkannya dengan baik',
          ],
          ['Data miring', 'Aturan IQR', 'Kuartil tidak tertarik oleh ekor'],
          [
            'Data dengan sangat sedikit nilai berbeda',
            'Lihat `value_counts`, bukan aturan',
            'Batas statistik tidak bermakna',
          ],
        ],
      ),

      h2('5. Memeriksa outlier terbesar'),
      code('python', `struk.nlargest(3)`),
      code(
        'text',
        `
        no_struk
        10038    150.0
        14519    142.0
        394      129.0
        Name: total, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      code(
        'python',
        `
        besar = struk.nlargest(1).index[0]
        df[df["no_struk"] == besar][["no_struk", "tanggal", "cabang", "menu", "jumlah", "total"]]
        `,
      ),
      code(
        'text',
        `
               no_struk    tanggal   cabang        menu  jumlah  total
        15061     10038 2026-04-21  Bandung   Kopi susu       2  36000
        15062     10038 2026-04-21  Bandung  Roti bakar       3  48000
        15063     10038 2026-04-21  Bandung       Latte       3  66000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Struk terbesar, 150 ribu, adalah dua kopi susu, tiga roti bakar, dan tiga latte di Bandung pada 21 April. Itu pesanan untuk beberapa orang, mungkin rapat kecil, bukan kesalahan. Setiap jumlahnya di dalam aturan 1 sampai 5, dan harganya sesuai daftar. Kedua aturan statistik menandainya, dan pemeriksaan langsung membebaskannya. Inilah cara memakai outlier yang benar. Ia daftar yang perlu diperiksa, bukan daftar yang dibuang.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung z-score untuk omzet harian Bandung, lalu tebak dulu, berapa persen hari yang skornya di luar -2 sampai 2? Untuk distribusi simetris yang berbentuk lonceng, angka yang sering disebut sekitar 5 persen.',
      ),
      code(
        'python',
        `
        zb = (harian_bandung - harian_bandung.mean()) / harian_bandung.std()
        (zb.abs() > 2).mean().round(3), (z.abs() > 2).mean().round(3)
        `,
      ),
      code('text', `(np.float64(0.033), np.float64(0.047))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Untuk omzet harian Bandung 3,3 persen, untuk belanja per struk 4,7 persen. Rata-rata dari kolom boolean adalah porsi nilai `True`, seperti di sub-bab 2.4. Angka keduanya tidak jauh dari 5 persen, tetapi letaknya berbeda. Di struk, semua 4,7 persen itu berada di ekor kanan. Angka ringkasan yang mirip bisa berasal dari bentuk yang sangat berbeda, dan itu alasan histogram selalu dilihat lebih dulu.',
      ),

      h2('Rangkuman'),
      ul(
        'Lihat bentuk distribusi dengan histogram sebelum memilih aturan. `skew` positif berarti ekor kanan lebih panjang.',
        'Z-score mengukur jarak dari rata-rata dalam satuan standard deviation, dan cocok untuk data yang kurang lebih simetris.',
        'Aturan IQR memakai kuartil yang tidak tertarik oleh ekor, sehingga lebih cocok untuk data miring.',
        'Batas statistik tidak bermakna untuk data dengan sangat sedikit nilai berbeda. Batas dunia nyata lebih bisa dipercaya bila diketahui.',
        'Outlier adalah daftar yang perlu diperiksa, bukan daftar yang dibuang.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas memeriksa sepuluh struk terbesar satu per satu dengan `groupby` dan `nlargest(10, "total")`. Setiap struk berisi 6 sampai 8 barang, jadi semuanya pesanan beberapa orang sekaligus, bukan kesalahan. Polanya tidak seperti dugaan awalnya, karena kesepuluhnya tersebar di ketiga cabang, Bandung 4, Depok 4, dan Bogor 2, empat di akhir pekan dan enam di hari kerja, dari pukul 8 pagi sampai 8 malam. Temuan itu tetap berubah menjadi ide untuk Bu Rina, paket kelompok untuk enam orang di semua cabang, karena pesanan besar ternyata pelanggan yang belum dilayani secara khusus.',
      ),
      steps(
        {
          title: 'Lihat bentuknya',
          body: 'Histogram dan `skew` sebelum memilih aturan.',
        },
        {
          title: 'Pilih aturan yang cocok',
          body: 'Aturan dunia nyata bila ada, aturan IQR untuk data miring, z-score untuk data simetris.',
        },
        {
          title: 'Hitung banyaknya dan lihat contohnya',
          body: 'Banyaknya outlier dan beberapa yang terbesar, lengkap dengan baris aslinya.',
        },
        {
          title: 'Putuskan per kasus',
          body: 'Kesalahan diperbaiki atau ditandai seperti sub-bab 1.7, kejadian sah dibiarkan dan dicatat.',
        },
      ),

      h2('Saat error-nya muncul'),
      p(
        'Sub-bab ini hampir tidak punya error, karena semua aturannya berjalan dengan data apa pun. Justru itu bahayanya. Kesalahannya selalu berupa hasil yang tidak bermakna.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Tidak ada error, semua outlier di satu sisi',
            'Data miring dan aturan z-score simetris',
            'Aturan IQR',
          ],
          [
            'Tidak ada error, batas bawah IQR negatif',
            'Data yang tidak bisa negatif dan miring ke kanan',
            'Wajar. Tidak ada outlier bawah',
          ],
          [
            'Tidak ada error, ratusan nilai sah ditandai',
            'Data dengan sedikit nilai berbeda',
            'Lihat `value_counts`, pakai batas dunia nyata',
          ],
          [
            'Tidak ada error, z-score semua NaN',
            'Standard deviation nol, semua nilai sama',
            'Tidak ada sebaran yang bisa diukur',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membuang semua outlier',
            'Disebut outlier',
            '493 struk besar yang sah ikut terbuang, termasuk calon pelanggan paket rapat',
          ],
          [
            'Memakai z-score untuk data miring',
            'Aturan tiga standard deviation terkenal',
            'Ekor yang wajar ditandai, sisi lain tidak pernah',
          ],
          [
            'Memakai batas statistik untuk jumlah pesanan',
            'Terlihat objektif',
            '862 pesanan tiga gelas yang sah ditandai',
          ],
          [
            'Tidak melihat baris asli outlier',
            'Angkanya sudah cukup',
            'Kesalahan dan kejadian sah tidak bisa dibedakan dari angka saja',
          ],
        ],
      ),
      callout(
        'tip',
        'Outlier adalah pertanyaan',
        'Setiap outlier menanyakan satu hal, apa yang terjadi di baris ini. Jawabannya bisa kesalahan ketik, seperti jumlah 10 di sub-bab 1.7, atau pelanggan yang belum dikenal, seperti pesanan rapat di sub-bab ini. Aturan statistik hanya menemukan pertanyaannya, dan menjawabnya tetap pekerjaan manusia.',
      ),

      references(
        {
          label: 'pandas.Series.skew',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.skew.html',
          source: 'pandas',
        },
        {
          label: 'matplotlib.axes.Axes.boxplot',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.boxplot.html',
          source: 'matplotlib',
          note: 'Whisker boxplot dan definisi Tukey',
        },
        {
          label: 'pandas.Series.nlargest',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.nlargest.html',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'korelasi',
    'Korelasi',
    14,
    'Mengukur kekuatan hubungan dua besaran dengan korelasi Pearson dan Spearman, korelasi yang menguat di dalam kelompok, suhu yang tampak berpengaruh padahal hanya mewakili cabang, dua deret yang berkorelasi hanya karena sama-sama naik, dan kenapa korelasi lemah belum berarti pengaruh kecil.',
    [
      p(
        'Grafik scatter di sub-bab 3.5 memperlihatkan hari yang lebih hujan cenderung lebih sepi. Bu Rina ingin satu angka. Seberapa kuat hubungannya, dan apakah hujan lebih berpengaruh daripada suhu? Satu angka seperti itu ada, koefisien korelasi, dan pandas menghitungnya dengan satu method.',
      ),
      p(
        'Korelasi adalah salah satu angka yang paling sering disalahpahami dalam analisis data. Sub-bab ini menghitungnya untuk data Kopi Pagi, lalu memperlihatkan tiga cara angka itu bisa menipu, termasuk satu korelasi yang cukup kuat di data ini yang ternyata sama sekali tidak berarti apa yang tampak.',
      ),

      terms(
        {
          term: 'korelasi',
          meaning:
            'Ukuran seberapa erat dua besaran bergerak bersama, istilah Inggrisnya correlation. Angkanya antara -1 dan 1. Positif berarti naik bersama, negatif berarti yang satu naik saat yang lain turun, dan nol berarti tidak ada hubungan garis lurus.',
        },
        {
          term: 'Pearson',
          meaning:
            'Jenis korelasi bawaan pandas, mengukur seberapa dekat titik-titik ke sebuah garis lurus. Dipengaruhi nilai yang sangat jauh, seperti rata-rata di sub-bab 4.1.',
        },
        {
          term: 'Spearman',
          meaning:
            'Jenis korelasi yang dihitung dari urutan nilai, bukan nilainya. Mengukur apakah yang satu cenderung naik saat yang lain naik, tanpa harus garis lurus, dan lebih tahan terhadap nilai ekstrem. Dipilih dengan `method="spearman"`.',
        },
        {
          term: 'confounder',
          meaning:
            'Besaran lain yang mempengaruhi kedua besaran yang dikorelasikan, sehingga keduanya tampak berhubungan walau tidak saling mempengaruhi, dibaca kon-faun-der. Di sub-bab 3.5, bulan adalah confounder bagi hujan dan struk.',
        },
        {
          term: 'diff',
          meaning:
            'Method Series yang menghitung selisih setiap nilai dengan nilai sebelumnya, misalnya perubahan dari minggu ke minggu. Nilai pertamanya kosong, karena tidak ada nilai sebelumnya.',
        },
      ),

      h2('1. Satu angka untuk hubungan'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        harian = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        harian = harian.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one")
        harian[["struk", "hujan_mm", "suhu_c"]].corr().round(3)
        `,
      ),
      code(
        'text',
        `
                  struk  hujan_mm  suhu_c
        struk     1.000    -0.168  -0.368
        hujan_mm -0.168     1.000  -0.195
        suhu_c   -0.368    -0.195   1.000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Tabel `harian` sama dengan sub-bab 3.5, satu baris per hari per cabang. `corr()` menghitung korelasi setiap pasangan kolom dan menyusunnya sebagai tabel. Diagonalnya selalu 1, karena setiap kolom berkorelasi sempurna dengan dirinya sendiri, dan tabelnya simetris.',
      ),
      p(
        'Hujan dan struk -0,168, negatif dan lemah, sesuai scatter di sub-bab 3.5 yang memperlihatkan kecenderungan samar. Suhu dan struk -0,368, lebih dari dua kali lebih kuat. Jawaban cepatnya, suhu lebih berpengaruh dari hujan, dan hari yang lebih panas lebih sepi. Bagian 4 memperlihatkan kenapa jawaban cepat itu salah.',
      ),

      h2('2. Pearson dan Spearman'),
      code(
        'python',
        `
        harian["struk"].corr(harian["hujan_mm"]).round(3), harian["struk"].corr(harian["hujan_mm"], method="spearman").round(3)
        `,
      ),
      code('text', `(np.float64(-0.168), np.float64(-0.182))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`Series.corr` menghitung korelasi dua kolom. Pearson -0,168 dan Spearman -0,182, sangat mirip. Spearman mengurutkan setiap kolom lebih dulu lalu menghitung korelasi dari urutannya, sehingga satu hari hujan 91 milimeter di sub-bab 3.5 hanya dihitung sebagai hari paling hujan, bukan sebagai nilai yang sangat jauh. Bila Pearson dan Spearman berbeda jauh, biasanya ada nilai ekstrem atau hubungan yang tidak lurus, dan scatter-nya perlu dilihat.',
      ),
      code(
        'python',
        `
        tanpa = harian[harian["hujan_mm"] < 60]
        len(harian) - len(tanpa), tanpa["struk"].corr(tanpa["hujan_mm"]).round(3)
        `,
      ),
      code('text', `(1, np.float64(-0.164))`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Membuang hari 91 milimeter itu hanya membuang satu baris dan mengubah Pearson dari -0,168 menjadi -0,164. Di antara 543 titik, satu titik ekstrem hampir tidak berpengaruh, pelajaran yang sama dengan sub-bab 4.1. Nilai ekstrem baru terasa di data yang sedikit.',
      ),

      h2('3. Korelasi yang menguat di dalam kelompok'),
      code('python', `harian.groupby("cabang")[["struk", "hujan_mm"]].corr().round(3)`),
      code(
        'text',
        `
                          struk  hujan_mm
        cabang
        Bandung struk     1.000    -0.255
                hujan_mm -0.255     1.000
        Bogor   struk     1.000    -0.282
                hujan_mm -0.282     1.000
        Depok   struk     1.000    -0.159
                hujan_mm -0.159     1.000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Hasil `groupby` lalu `corr()` adalah satu tabel korelasi kecil untuk setiap cabang, ditumpuk dengan index ganda. Angka yang dibaca cukup satu per cabang, di baris `struk` kolom `hujan_mm`. Di Bandung dan Bogor, korelasinya lebih kuat dari gabungannya, -0,255 dan -0,282 dibanding -0,168. Di Depok -0,159, kira-kira sama.',
      ),
      p('Kenapa gabungannya lebih lemah? Lihat curah hujan rata-rata setiap cabang.'),
      code('python', `harian.groupby("cabang")["hujan_mm"].mean().round(2)`),
      code(
        'text',
        `
        cabang
        Bandung    9.07
        Bogor      8.47
        Depok      6.80
        Name: hujan_mm, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Bandung paling banyak hujan dan juga paling ramai, rata-rata 38,5 struk sehari seperti yang terlihat di bagian 4. Depok paling sedikit hujan dan paling sepi. Antar cabang, hujan dan ramai justru searah. Saat semua titik digabung, arah antar cabang itu melawan arah di dalam cabang dan melemahkan korelasinya. Cara memeriksanya, buang perbedaan antar cabang lebih dulu.',
      ),
      code(
        'python',
        `
        selisih = harian[["cabang"]].copy()
        selisih["struk"] = harian["struk"] - harian.groupby("cabang")["struk"].transform("mean")
        selisih["hujan_mm"] = harian["hujan_mm"] - harian.groupby("cabang")["hujan_mm"].transform("mean")
        selisih["struk"].corr(selisih["hujan_mm"]).round(3)
        `,
      ),
      code('text', `np.float64(-0.233)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`transform("mean")` dari sub-bab 2.2 menempelkan rata-rata cabang ke setiap baris. Setelah setiap nilai dikurangi rata-rata cabangnya, yang tersisa hanya naik turun di dalam cabang, dan korelasinya -0,233, lebih kuat dari -0,168. Satu korelasi gabungan bisa menyembunyikan hubungan yang lebih kuat di dalam setiap kelompok.',
      ),

      h2('4. Suhu, confounder'),
      p('Kembali ke korelasi suhu -0,368. Lihat dulu rata-rata setiap cabang.'),
      code(
        'python',
        `
        harian.groupby("cabang").agg(suhu=("suhu_c", "mean"), struk=("struk", "mean")).round(1)
        `,
      ),
      code(
        'text',
        `
                 suhu  struk
        cabang
        Bandung  22.8   38.5
        Bogor    25.8   34.0
        Depok    28.5   27.6
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Bandung paling sejuk dan paling ramai, Depok paling panas dan paling sepi. Dengan tiga cabang yang berurutan seperti ini, korelasi gabungan akan negatif walaupun di dalam setiap cabang suhu sama sekali tidak berhubungan dengan ramainya kedai. Pertanyaannya, apakah di dalam satu cabang, hari yang lebih panas juga lebih sepi?',
      ),
      code('python', `harian.groupby("cabang")[["struk", "suhu_c"]].corr().round(3)`),
      code(
        'text',
        `
                        struk  suhu_c
        cabang
        Bandung struk   1.000   0.072
                suhu_c  0.072   1.000
        Bogor   struk   1.000   0.050
                suhu_c  0.050   1.000
        Depok   struk   1.000   0.042
                suhu_c  0.042   1.000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Di dalam setiap cabang, korelasi suhu dan struk hampir nol, bahkan sedikit positif. Korelasi -0,368 hampir seluruhnya berasal dari perbedaan antar cabang. Di data ini, hari yang panas tidak terlihat membuat Kopi Pagi sepi. Suhu hanya mewakili cabang, dan cabang yang panas kebetulan cabang yang lebih sepi. Cabang adalah confounder-nya. Bila Bu Rina memakai jawaban cepat di bagian 1, ia mungkin memasang pendingin ruangan di Depok untuk menarik pelanggan, investasi yang tidak didukung data ini.',
      ),

      h2('5. Dua deret yang sama-sama naik'),
      code(
        'python',
        `
        mingguan = harian.set_index("tanggal").groupby("cabang")["struk"].resample("W").sum().unstack("cabang")
        mingguan = mingguan.iloc[1:-1]
        len(mingguan), mingguan["Bandung"].corr(mingguan["Depok"]).round(3), mingguan["Bandung"].diff().corr(mingguan["Depok"].diff()).round(3)
        `,
      ),
      code('text', `(25, np.float64(0.732), np.float64(-0.046))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Minggu yang tidak penuh di sub-bab 2.6 hanya ada di kedua ujung, minggu pertama berisi 4 hari dan minggu terakhir 2 hari, sehingga `iloc[1:-1]` cukup untuk membuang keduanya. Struk mingguan Bandung dan Depok berkorelasi 0,732, kuat. Apakah minggu yang ramai di Bandung juga ramai di Depok? `diff()` menjawabnya. Ia mengubah setiap deret menjadi perubahan dari minggu ke minggu, dan korelasi perubahannya -0,046, hampir nol. Minggu ketika Bandung naik tidak cenderung menjadi minggu ketika Depok naik.',
      ),
      p(
        'Korelasi 0,732 datang dari tren. Kedua cabang tumbuh selama enam bulan, Bandung dari 209 struk di minggu penuh pertama menjadi 317 di minggu penuh terakhir, dan Depok dari 148 menjadi 212. Angka awal keduanya kecil dan angka akhir keduanya besar, sehingga korelasinya tinggi. Dua deret apa pun yang sama-sama tumbuh cenderung berkorelasi tinggi, harga kopi dan tinggi badan anak misalnya, tanpa hubungan apa pun. Untuk data waktu, periksa juga korelasi perubahannya.',
      ),

      h2('6. Korelasi lemah belum berarti pengaruh kecil'),
      p(
        'Korelasi hujan -0,168 terdengar lemah, dan pembaca bisa menyimpulkan hujan hampir tidak berpengaruh. Bandingkan dengan sub-bab 3.5. Di Bogor bulan April sampai Juni, hari hujan lebat di atas 20 milimeter rata-rata 33,2 struk dibanding 38,6 di hari lain, sekitar 14 persen lebih sepi. Di Januari sampai Maret, 24,6 dibanding 31,0, sekitar 21 persen. Bagi kedai kopi, itu pengaruh yang besar.',
      ),
      p(
        'Korelasinya lemah karena dua hal, bukan karena pengaruhnya kecil. Hanya 74 dari 543 titik yang hujan lebat di atas 20 milimeter, sehingga pengaruh hujan hanya muncul di sedikit titik. Dan banyaknya struk naik turun karena banyak hal lain, hari dalam seminggu, gajian, tren, sehingga titik-titiknya tersebar lebar. Korelasi mengukur seberapa erat titik mengikuti garis, bukan seberapa besar perubahan yang dibawa satu besaran pada besaran lain. Untuk besarnya pengaruh, bandingkan rata-rata kelompok seperti sub-bab 3.5, lalu uji di sub-bab 4.5.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu apa yang terjadi bila `corr()` dijalankan pada seluruh tabel `harian`, yang punya kolom teks `cabang` dan `kota`.',
      ),
      code('python', `harian.corr()`),
      code(
        'text',
        `
        ValueError: could not convert string to float: 'Bandung'
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Korelasi hanya untuk angka, dan pandas tidak lagi melewati kolom teks diam-diam. Dokumentasi `DataFrame.corr` mencatat bawaan `numeric_only` menjadi `False` sejak pandas 2.0. Pilih kolomnya sendiri seperti bagian 1, atau tulis `harian.corr(numeric_only=True)`, yang menghasilkan tabel yang sama dengan bagian 1 karena hanya tiga kolom itu yang berupa angka.',
      ),

      h2('Rangkuman'),
      ul(
        '`corr()` menghitung korelasi setiap pasangan kolom angka, antara -1 dan 1. `Series.corr` untuk satu pasangan.',
        'Pearson mengukur kedekatan ke garis lurus, Spearman bekerja dengan urutan dan lebih tahan terhadap nilai ekstrem.',
        'Menggabungkan kelompok yang berbeda bisa melemahkan korelasi yang ada di dalam setiap kelompok.',
        'Korelasi bisa sepenuhnya berasal dari confounder, seperti suhu yang hanya mewakili cabang.',
        'Dua deret yang sama-sama tumbuh berkorelasi tinggi. Periksa korelasi perubahannya dengan `diff()`.',
        'Korelasi lemah belum berarti pengaruh kecil. Ukur besarnya pengaruh dengan membandingkan kelompok.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang penjual pendingin ruangan sempat meyakinkan Bu Rina dengan angka yang mirip bagian 1, cabang yang lebih panas lebih sepi. Dimas menunjukkan korelasi di dalam setiap cabang yang hampir nol, dan Bu Rina menunda pembelian itu. Sebaliknya, pengaruh hujan yang korelasinya lemah tetapi selisihnya besar dimasukkan ke perencanaan stok, dengan cadangan lebih sedikit di hari yang diramalkan hujan lebat.',
      ),
      steps(
        {
          title: 'Hitung korelasinya',
          body: '`corr()` untuk kolom angka yang relevan.',
        },
        {
          title: 'Lihat scatter-nya',
          body: 'Satu angka tidak memperlihatkan nilai ekstrem, kelompok, atau hubungan yang tidak lurus.',
        },
        {
          title: 'Ulangi di dalam setiap kelompok',
          body: 'Cabang, periode, atau kelompok lain yang mungkin menjadi confounder.',
        },
        {
          title: 'Untuk data waktu, periksa perubahannya',
          body: 'Korelasi `diff()` memisahkan hubungan sungguhan dari tren yang sama.',
        },
        {
          title: 'Ukur besarnya pengaruh secara terpisah',
          body: 'Selisih rata-rata kelompok, lalu uji di sub-bab 4.5.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: could not convert string to float: 'Bandung'`",
            '`corr()` pada tabel yang punya kolom teks',
            'Pilih kolom angka, atau `numeric_only=True`',
          ],
          [
            'Tidak ada error, korelasi kuat yang tidak masuk akal',
            'Confounder, misalnya cabang',
            'Hitung di dalam setiap kelompok',
          ],
          [
            'Tidak ada error, dua deret waktu berkorelasi tinggi',
            'Keduanya sama-sama tumbuh',
            'Korelasi `diff()`',
          ],
          [
            'Tidak ada error, korelasi lemah padahal selisihnya besar',
            'Sedikit titik yang terpengaruh, banyak sebab lain',
            'Bandingkan rata-rata kelompok',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpulkan suhu membuat sepi dari korelasi -0,368',
            'Korelasinya cukup kuat',
            'Di dalam setiap cabang hampir nol. Suhu hanya mewakili cabang',
          ],
          [
            'Menganggap korelasi 0,732 dua cabang berarti keduanya bergerak bersama',
            'Angkanya tinggi',
            'Perubahan mingguannya tidak berkorelasi. Yang sama hanya trennya',
          ],
          [
            'Menganggap korelasi -0,17 berarti hujan tidak penting',
            'Angkanya kecil',
            'Hari hujan lebat 14 sampai 21 persen lebih sepi di Bogor',
          ],
          [
            'Menghitung korelasi tanpa melihat grafik',
            'Satu angka sudah cukup',
            'Nilai ekstrem dan kelompok tidak terlihat',
          ],
        ],
      ),
      callout(
        'warning',
        'Korelasi bukan sebab',
        'Korelasi hanya mengatakan dua besaran bergerak bersama di data ini. Ia tidak mengatakan mana yang menggerakkan mana, atau apakah ada besaran lain yang menggerakkan keduanya. Sub-bab ini menemukan dua korelasi yang menyesatkan, suhu dan dua cabang yang sama-sama tumbuh, di tabel yang hanya punya enam kolom. Di data sungguhan dengan puluhan kolom, peluang menemukan korelasi semacam itu jauh lebih besar.',
      ),

      references(
        {
          label: 'pandas.DataFrame.corr',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.corr.html',
          source: 'pandas',
          note: 'Argumen method dan numeric_only',
        },
        {
          label: 'pandas.Series.corr',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.corr.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.diff',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.diff.html',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'sampel-dan-ketidakpastian',
    'Sampel dan Ketidakpastian',
    16,
    'Kenapa angka dari sebagian data selalu meleset, seribu sampel yang memperlihatkan seberapa jauh, standard error, alasan pandas memakai ddof=1, confidence interval dengan bootstrap memakai NumPy beserta arti 95 persen yang sebenarnya, sampai interval untuk kenaikan hari gajian.',
    [
      p(
        'Laporan Dimas memuat dua angka yang sudah dipakai Bu Rina. Rata-rata belanja per struk 30,67 ribu, dan omzet di hari sekitar gajian sekitar 11 persen lebih tinggi dari hari lain. Bu Rina bertanya, kalau enam bulan ini diulang, apakah angkanya akan tetap 11 persen?',
      ),
      p(
        'Hampir pasti tidak. Enam bulan itu hanya satu potongan dari semua bulan yang pernah dan akan dijalani Kopi Pagi, dan pelanggan yang datang di dalamnya hanya sebagian dari semua pelanggan yang mungkin datang. Potongan yang lain akan memberi angka yang sedikit berbeda. Pertanyaan yang lebih berguna adalah seberapa jauh angkanya bisa meleset. Sub-bab ini menjawabnya dua kali. Pertama dengan cara yang hanya mungkin di kelas, mengambil ribuan sampel dari data yang kebenarannya sudah diketahui. Kedua dengan cara yang dipakai di pekerjaan nyata, saat yang ada hanya satu sampel.',
      ),

      terms(
        {
          term: 'populasi',
          meaning:
            'Seluruh kumpulan yang ingin diketahui, istilah Inggrisnya population. Di sub-bab ini, demi latihan, 18.121 struk Kopi Pagi dianggap populasi, sehingga angka sebenarnya diketahui. Di pekerjaan nyata, populasi hampir tidak pernah bisa dilihat utuh.',
        },
        {
          term: 'sampel',
          meaning:
            'Sebagian dari populasi yang benar-benar diamati, istilah Inggrisnya sample. Angka yang dihitung dari sampel adalah tebakan atas angka populasi, dan setiap sampel memberi tebakan yang berbeda.',
        },
        {
          term: 'standard error',
          meaning:
            'Ukuran seberapa jauh angka dari sampel biasanya meleset dari angka populasi. Untuk rata-rata, ia adalah standard deviation dari rata-rata banyak sampel, dan bisa ditaksir dari satu sampel dengan standard deviation sampel dibagi akar banyaknya data. Di pandas, method `sem`, singkatan standard error of the mean.',
        },
        {
          term: 'varians',
          meaning:
            'Standard deviation dikuadratkan, istilah Inggrisnya variance. Rata-rata dari kuadrat jarak setiap nilai ke rata-ratanya. Dipakai di sub-bab ini karena koreksi `ddof` bekerja tepat padanya.',
        },
        {
          term: 'confidence interval',
          meaning:
            'Rentang angka yang dihitung dari sampel dengan cara yang, bila diulang pada banyak sampel, memuat angka populasi dengan peluang tertentu, biasanya 95 persen. Sering disingkat CI. Arti 95 persen-nya sering disalahpahami, dan bagian 5 membahasnya.',
        },
        {
          term: 'bootstrap',
          meaning:
            'Cara menaksir ketidakpastian dari satu sampel dengan mengambil ulang sampel itu sendiri ribuan kali, dengan pengembalian, lalu melihat seberapa beragam hasilnya. Namanya dari ungkapan Inggris mengangkat diri sendiri dengan tali sepatu, karena tidak butuh data lain.',
        },
        {
          term: 'dengan pengembalian',
          meaning:
            'Cara mengambil sampel di mana nilai yang sudah terambil dikembalikan dan bisa terambil lagi, istilah Inggrisnya with replacement. Di pandas dan NumPy diatur argumen `replace`. Bawaannya berbeda, `False` di `Series.sample` dan `True` di `Generator.choice`.',
        },
      ),

      h2('1. Satu sampel, satu angka yang meleset'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        struk = df.groupby("no_struk")["total"].sum() / 1000
        len(struk), struk.mean().round(2), struk.std().round(2)
        `,
      ),
      code('text', `(18121, np.float64(30.67), np.float64(17.78))`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0 dan NumPy 2.5.4',
      }),
      p(
        '`struk` sama dengan sub-bab 4.1, belanja per struk dalam ribu rupiah. Anggap 18.121 struk ini seluruh pelanggan yang ingin diketahui, sehingga rata-rata sebenarnya diketahui, 30,67 ribu. Sekarang bayangkan Dimas tidak punya data kasir dan hanya sempat mencatat 50 struk.',
      ),
      code(
        'python',
        `
        struk.sample(50, random_state=1).mean().round(2), struk.sample(50, random_state=2).mean().round(2)
        `,
      ),
      code('text', `(np.float64(26.76), np.float64(31.76))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`sample(50)` mengambil 50 struk secara acak, dan `random_state` membuat pilihan acaknya sama di komputer siapa pun, seperti di sub-bab 4.2 kategori Python untuk Data. Sampel pertama memberi 26,76 ribu, empat ribu di bawah angka sebenarnya. Sampel kedua 31,76 ribu, satu ribu di atasnya. Tidak ada yang salah hitung. Sampel yang berbeda berisi struk yang berbeda, dan rata-ratanya ikut berbeda. Inilah yang disebut ketidakpastian sampel.',
      ),

      h2('2. Seribu sampel'),
      p(
        'Dua sampel belum memperlihatkan seberapa jauh angkanya biasa meleset. Seribu sampel memperlihatkannya.',
      ),
      code(
        'python',
        `
        rng = np.random.default_rng(2026)
        rata50 = pd.Series([struk.sample(50, random_state=rng).mean() for _ in range(1000)])
        rata50.describe().round(2)
        `,
      ),
      code(
        'text',
        `
        count    1000.00
        mean       30.73
        std         2.47
        min        23.94
        25%        29.00
        50%        30.66
        75%        32.40
        max        39.46
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'List comprehension dari kategori Python untuk Data mengulang pengambilan sampel 1.000 kali. Nama `_` adalah kebiasaan Python untuk variabel perulangan yang nilainya tidak dipakai. `random_state=rng` memberi `sample` pembuat angka acak dari sub-bab 3.6 kategori Python untuk Data, sehingga setiap putaran mengambil struk yang berbeda, tetapi seluruh 1.000 sampel tetap sama setiap kali sel ini dijalankan ulang.',
      ),
      p(
        'Rata-rata dari 1.000 rata-rata sampel adalah 30,73, sangat dekat dengan 30,67. Setiap sampel meleset, tetapi melesetnya tidak condong ke satu arah. Yang paling rendah 23,94 dan yang paling tinggi 39,46, sedangkan separuh sampel jatuh di antara 29,00 dan 32,40. Grafik memperlihatkan dua hal lagi.',
      ),
      code(
        'python',
        `
        fig, (kiri, kanan) = plt.subplots(1, 2, figsize=(10, 4), sharex=True)
        kiri.hist(struk, bins=range(0, 160, 5))
        kiri.set_title("18.121 struk")
        kiri.set_xlabel("Belanja per struk (ribu rupiah)")
        kiri.set_ylabel("Banyaknya struk")
        kanan.hist(rata50, bins=range(0, 160, 1))
        kanan.set_title("Rata-rata dari 1.000 sampel, 50 struk per sampel")
        kanan.set_xlabel("Rata-rata belanja per struk (ribu rupiah)")
        kanan.set_ylabel("Banyaknya sampel")
        fig.tight_layout()
        `,
      ),
      image(
        '/images/data-science/statistika/4-4-sampel.png',
        'Dua histogram dengan sumbu datar yang sama, 0 sampai 160 ribu rupiah. Kiri, 18.121 struk tersebar lebar dari 10 sampai sekitar 100 ribu, menumpuk di 15 sampai 20 ribu dan berekor panjang ke kanan. Kanan, 1.000 rata-rata sampel berkumpul sempit di sekitar 24 sampai 39 ribu dengan puncak di sekitar 30 ribu, hampir simetris.',
        991,
        390,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Karena `sharex=True` dari sub-bab 3.6, kedua grafik memakai sumbu datar yang sama dan lebarnya bisa dibandingkan langsung. Struk satu per satu tersebar dari 12 sampai 150 ribu. Rata-rata 50 struk jauh lebih rapat, karena struk besar dan kecil di dalam satu sampel saling mengimbangi. Bentuknya juga berubah. Struk berekor panjang ke kanan, rata-rata 30,67 dan median 25. Rata-rata sampel hampir simetris, rata-rata 30,73 dan median 30,66. Alasannya sama dengan omzet harian di sub-bab 4.2. Rata-rata dari banyak nilai cenderung berkumpul di tengah, walaupun nilai-nilainya sendiri miring.',
      ),

      h2('3. Standard error'),
      p(
        'Standard deviation dari 1.000 rata-rata sampel, 2,47, menjawab pertanyaan seberapa jauh rata-rata 50 struk biasanya meleset. Angka itu punya nama, standard error. Di pekerjaan nyata, tidak ada 1.000 sampel. Untungnya, standard error bisa ditaksir dengan rumus.',
      ),
      code(
        'python',
        `
        sampel = struk.sample(50, random_state=1)
        rata50.std().round(2), (struk.std() / np.sqrt(50)).round(2), sampel.sem().round(2)
        `,
      ),
      code('text', `(np.float64(2.47), np.float64(2.51), np.float64(1.79))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Angka pertama dari 1.000 sampel, 2,47. Angka kedua dari rumus, standard deviation populasi dibagi akar banyaknya data, 17,78 dibagi akar 50, hasilnya 2,51. Keduanya hampir sama. Rumus ini juga memberi aturan kasar yang berguna. Sekitar 95 persen rata-rata sampel jatuh dalam dua standard error dari angka sebenarnya. Dua kali 2,51 adalah 5,02, dan dari 1.000 sampel tadi, 967 memang jatuh dalam jarak 5,02 dari 30,67.',
      ),
      p(
        'Angka ketiga yang dipakai di pekerjaan nyata. `sem` menghitung rumus yang sama dari satu sampel saja, memakai standard deviation sampel itu. Hasilnya 1,79, lebih kecil dari 2,51. Sampel pertama kebetulan tidak memuat struk besar. Struk terbesarnya 66 ribu, standard deviation-nya 12,68 dibanding 17,78 di populasi, sehingga taksiran ketidakpastiannya ikut terlalu kecil. Standard error dari satu sampel pun adalah taksiran, dan dari sampel kecil ia bisa meleset cukup jauh.',
      ),
      p('Bagaimana bila sampelnya empat kali lebih besar?'),
      code(
        'python',
        `
        rng = np.random.default_rng(2026)
        rata200 = pd.Series([struk.sample(200, random_state=rng).mean() for _ in range(1000)])
        rata200.std().round(2), (struk.std() / np.sqrt(200)).round(2)
        `,
      ),
      code('text', `(np.float64(1.22), np.float64(1.26))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Dengan 200 struk, standard error turun dari sekitar 2,5 menjadi sekitar 1,2, separuhnya, bukan seperempatnya. Pembaginya akar banyaknya data, dan akar 4 adalah 2. Data empat kali lipat hanya membuat ketelitian dua kali lipat. Ketelitian itu mahal.',
      ),

      h2('4. Kenapa pandas memakai ddof=1'),
      p(
        'Sub-bab 4.1 menjanjikan alasan pandas membagi dengan N dikurangi 1. Dengan populasi yang diketahui, alasannya bisa dilihat langsung. Ambil 10.000 sampel kecil, masing-masing 5 struk, hitung varians setiap sampel dengan kedua cara, lalu rata-ratakan.',
      ),
      code(
        'python',
        `
        rng = np.random.default_rng(5)
        kecil = rng.choice(struk.to_numpy(), size=(10000, 5))
        struk.var(ddof=0).round(1), kecil.var(axis=1, ddof=0).mean().round(1), kecil.var(axis=1, ddof=1).mean().round(1)
        `,
      ),
      code('text', `(np.float64(316.2), np.float64(253.0), np.float64(316.2))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`choice` dengan `size=(10000, 5)` mengambil 50.000 struk sekaligus dan menyusunnya menjadi 10.000 baris berisi 5, satu baris satu sampel. `var(axis=1)` menghitung varians setiap baris, `axis` dari sub-bab 3.5 kategori Python untuk Data. Varians populasi dihitung dengan `ddof=0`, karena 18.121 struk itu memang keseluruhannya.',
      ),
      p(
        'Hasilnya jelas. Dengan `ddof=0`, varians sampel rata-rata 253,0, hanya 80 persen dari angka sebenarnya, 316,2. Dengan `ddof=1`, rata-ratanya tepat 316,2. Sebabnya, jarak setiap nilai diukur ke rata-rata sampelnya sendiri. Rata-rata sampel adalah titik yang membuat jumlah kuadrat jarak ke kelima nilai itu sekecil mungkin, lebih kecil daripada bila diukur ke rata-rata populasi yang sebenarnya. Jaraknya jadi terukur terlalu pendek. Membagi dengan 4, bukan 5, mengoreksi kekurangan itu. 253,0 dikali 5 per 4 adalah 316,25. Dokumentasi NumPy menyebut koreksi ini koreksi Bessel dan menyarankan `ddof=1` untuk menaksir varians populasi dari sampel.',
      ),
      callout(
        'info',
        'Tepat untuk varians, sebagian untuk standard deviation',
        'Koreksi itu tepat untuk varians. Untuk standard deviation, akar dari varians, ia hanya mengurangi sebagian besar kekurangannya. Dengan sampel 5 struk yang sama, rata-rata standard deviation sampel 14,43 dengan `ddof=0` dan 16,13 dengan `ddof=1`, masih di bawah 17,78. Di sampel besar, perbedaan ketiganya mengecil sampai tidak terlihat.',
      ),
      p(
        'Jadi aturannya. Bila data adalah keseluruhan yang ingin digambarkan, `ddof=0`. Bila data adalah sampel dan yang ingin ditaksir adalah sebaran yang lebih luas, misalnya semua pelanggan yang mungkin datang, `ddof=1`. Data analisis hampir selalu sampel, dan karena itu pandas memilih `ddof=1` sebagai bawaannya.',
      ),

      h2('5. Bootstrap, ketidakpastian dari satu sampel'),
      p(
        'Kembali ke keadaan nyata. Yang ada hanya `sampel`, 50 struk. Rumus standard error bekerja untuk rata-rata, tetapi tidak semua angka punya rumus semudah itu, misalnya median atau perbandingan dua rata-rata. Bootstrap bekerja untuk hampir semua angka, dengan satu gagasan. Bila sampel mewakili populasi, maka mengambil ulang dari sampel itu meniru mengambil sampel baru dari populasi.',
      ),
      code(
        'python',
        `
        rng = np.random.default_rng(8)
        ulang = rng.choice(sampel.to_numpy(), size=(5000, 50))
        rata_ulang = ulang.mean(axis=1)
        sampel.mean().round(2), rata_ulang.std().round(2), np.percentile(rata_ulang, [2.5, 97.5]).round(2)
        `,
      ),
      code('text', `(np.float64(26.76), np.float64(1.78), array([23.3 , 30.24]))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`choice` mengambil 50 nilai dari 50 struk itu sendiri, 5.000 kali. Bawaannya `replace=True`, dengan pengembalian, sehingga dalam satu pengambilan ulang, satu struk bisa muncul dua atau tiga kali dan struk lain tidak muncul sama sekali. Setiap baris adalah sampel tiruan yang sedikit berbeda, dan rata-ratanya ikut berbeda.',
      ),
      p(
        'Standard deviation dari 5.000 rata-rata tiruan itu 1,78, hampir sama dengan `sem` 1,79 di bagian 3. Dua cara, angka yang sama. `np.percentile` dengan 2,5 dan 97,5 memotong 2,5 persen terbawah dan teratas, dan yang tersisa adalah confidence interval 95 persen, 23,30 sampai 30,24 ribu.',
      ),
      p(
        'Sekarang bandingkan dengan angka sebenarnya, 30,67. Interval ini tidak memuatnya. Sampel pertama adalah sampel yang sial, rata-ratanya rendah dan sebarannya sempit karena tidak satu pun struk besar ikut terambil, dan bootstrap hanya bisa melihat apa yang ada di sampel. Inilah arti 95 persen yang sebenarnya. Cara ini, dipakai pada banyak sampel, memuat angka sebenarnya kira-kira 95 kali dari 100. Sisanya meleset, dan dari dalam satu sampel tidak ada cara untuk tahu apakah sampel yang dipegang termasuk yang meleset.',
      ),
      code(
        'python',
        `
        rng = np.random.default_rng(13)
        kena = 0
        for i in range(200):
            s = struk.sample(50, random_state=rng).to_numpy()
            rata_ulang = rng.choice(s, size=(2000, 50)).mean(axis=1)
            bawah, atas = np.percentile(rata_ulang, [2.5, 97.5])
            kena += bawah <= struk.mean() <= atas
        kena
        `,
      ),
      code('text', `np.int64(191)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Perulangan ini mengambil 200 sampel baru, menghitung interval bootstrap untuk setiap sampel, lalu menghitung berapa yang memuat 30,67. `bawah <= struk.mean() <= atas` adalah perbandingan berantai dari sub-bab 2.5 kategori Python untuk Data, dan hasilnya `True` atau `False`. `kena += ...` adalah singkatan dari `kena = kena + ...`, yaitu menambahkan hasil baris itu ke nilai `kena` yang lama, dan `True` dihitung sebagai 1 saat dijumlahkan. Jadi `kena` bertambah satu setiap kali interval memuat 30,67. Hasilnya 191 dari 200, 95,5 persen, sesuai janjinya.',
      ),
      callout(
        'warning',
        'Interval 23,30 sampai 30,24 tidak berarti 95 persen peluang',
        'Kalimat yang paling sering ditulis, dan salah, adalah ada peluang 95 persen rata-rata sebenarnya berada di antara 23,30 dan 30,24. Rata-rata sebenarnya satu angka tetap, 30,67, dan ia berada di luar interval itu. Yang 95 persen adalah caranya, bukan satu interval tertentu. Tulis di laporan, confidence interval 95 persen 23,30 sampai 30,24, dan jelaskan bahwa interval ini dihitung dari 50 struk.',
      ),

      h2('6. Confidence interval untuk hari gajian'),
      p(
        'Kini pertanyaan Bu Rina. Sub-bab 2.6 menemukan omzet hari sekitar gajian 11 persen lebih tinggi. Seberapa pasti angka itu?',
      ),
      code(
        'python',
        `
        harian = df.groupby("tanggal")["total"].sum()
        gajian = (harian.index.day >= 25) | (harian.index.day <= 2)
        a = harian[gajian].to_numpy()
        b = harian[~gajian].to_numpy()
        len(a), len(b), (a.mean() / b.mean() - 1).round(4)
        `,
      ),
      code('text', `(49, 132, np.float64(0.1094))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Mask `gajian` sama dengan sub-bab 2.6, tanggal 25 sampai akhir bulan dan tanggal 1 sampai 2. `a` berisi omzet 49 hari sekitar gajian dan `b` omzet 132 hari lainnya. Kenaikannya 10,94 persen. Bootstrap dilakukan terpisah untuk setiap kelompok, karena di setiap pengulangan, banyaknya hari gajian harus tetap 49.',
      ),
      code(
        'python',
        `
        rng = np.random.default_rng(25)
        naik = rng.choice(a, size=(5000, len(a))).mean(axis=1) / rng.choice(b, size=(5000, len(b))).mean(axis=1) - 1
        np.percentile(naik, [2.5, 97.5]).round(4)
        `,
      ),
      code('text', `array([0.0351, 0.1879])`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Confidence interval 95 persen untuk kenaikan hari gajian adalah 3,51 sampai 18,79 persen. Jawaban yang jujur untuk Bu Rina, hari sekitar gajian lebih ramai, kenaikannya mungkin sekecil 3,5 persen atau sebesar 19 persen, dan 11 persen hanya titik tengahnya. Interval ini tidak memuat nol, tanda awal bahwa kenaikannya bukan sekadar kebetulan. Sub-bab 4.5 mengujinya dengan cara yang lebih langsung.',
      ),
      p(
        'Satu catatan yang harus ikut dilaporkan. Bootstrap ini menganggap setiap hari di dalam satu kelompok bisa saling menggantikan. Kenyataannya tidak sepenuhnya, karena hari Sabtu rata-rata paling ramai dan omzet tumbuh selama enam bulan. Interval ini cukup untuk menjawab besar kecilnya ketidakpastian, tetapi bukan angka yang boleh dibaca sampai desimal.',
      ),

      h2('Coba sendiri'),
      p(
        'Bootstrap juga bisa ditulis dengan `Series.sample`. Tebak dulu apa yang dihasilkan tiga baris berikut, yang mengambil semua 50 struk, `frac=1`, dengan tiga seed berbeda.',
      ),
      code('python', `[sampel.sample(frac=1, random_state=i).mean().round(2) for i in range(3)]`),
      code('text', `[np.float64(26.76), np.float64(26.76), np.float64(26.76)]`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Ketiganya sama persis. Bawaan `Series.sample` adalah `replace=False`, tanpa pengembalian, sehingga mengambil 50 dari 50 hanya mengacak urutannya, dan rata-ratanya tidak pernah berubah. Bootstrap yang ditulis begini menghasilkan interval selebar nol tanpa error apa pun. Tambahkan `replace=True`.',
      ),
      code(
        'python',
        `[sampel.sample(frac=1, replace=True, random_state=i).mean().round(2) for i in range(3)]`,
      ),
      code('text', `[np.float64(26.46), np.float64(27.9), np.float64(25.9)]`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),

      h2('Rangkuman'),
      ul(
        'Angka dari sampel adalah taksiran, dan sampel yang berbeda memberi angka yang berbeda.',
        'Standard error mengukur seberapa jauh taksiran biasanya meleset. Untuk rata-rata, standard deviation dibagi akar banyaknya data, `sem()` di pandas.',
        'Data empat kali lipat hanya membuat standard error setengahnya.',
        '`ddof=1` membuat varians dari sampel tidak rata-rata terlalu kecil. Itulah alasan bawaan pandas.',
        'Bootstrap mengambil ulang sampel dengan pengembalian, lalu memakai persentil 2,5 dan 97,5 sebagai confidence interval 95 persen.',
        'Arti 95 persen ada pada caranya, bukan pada satu interval. Kira-kira satu dari dua puluh interval meleset.',
        'Interval kenaikan hari gajian 3,51 sampai 18,79 persen. Laporkan interval-nya, bukan hanya 11 persen.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Laporan bulanan Dimas berubah sejak sub-bab ini. Kalimat omzet hari gajian naik 11 persen diganti dengan omzet hari sekitar gajian lebih tinggi, perkiraannya 11 persen dengan confidence interval 95 persen kira-kira 3,5 sampai 19 persen. Bu Rina memakai ujung bawahnya untuk merencanakan tambahan stok, karena kelebihan stok lebih mahal bagi kedai kecil daripada kekurangan beberapa gelas di hari yang ramai.',
      ),
      steps(
        {
          title: 'Sebut angka taksirannya',
          body: 'Rata-rata, selisih, atau perbandingan yang dihitung dari data.',
        },
        {
          title: 'Hitung ketidakpastiannya',
          body: '`sem()` untuk rata-rata, bootstrap untuk angka lain. Pakai seed supaya angkanya bisa diulang.',
        },
        {
          title: 'Periksa cara pengambilan ulangnya',
          body: 'Dengan pengembalian, banyaknya sama dengan sampel aslinya, dan terpisah untuk setiap kelompok.',
        },
        {
          title: 'Laporkan interval-nya',
          body: 'Taksiran, confidence interval, dan dari berapa data interval itu dihitung.',
        },
        {
          title: 'Tulis anggapannya',
          body: 'Misalnya, hari dianggap bisa saling menggantikan. Pembaca berhak tahu batasnya.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: Cannot take a larger sample than population when 'replace=False'`",
            '`struk.sample(20000)` meminta lebih banyak dari 18.121 struk tanpa pengembalian',
            'Kecilkan `n`, atau `replace=True` bila memang bootstrap',
          ],
          [
            'Tidak ada error, semua rata-rata bootstrap sama',
            '`Series.sample` tanpa `replace=True` hanya mengacak urutan',
            '`replace=True`, atau `Generator.choice` yang bawaannya dengan pengembalian',
          ],
          [
            'Tidak ada error, angka berubah setiap sel dijalankan',
            'Tidak ada seed, atau satu `rng` dipakai bergantian oleh beberapa sel',
            '`default_rng` dengan seed di awal setiap sel yang mengambil sampel',
          ],
          [
            'Tidak ada error, interval terlalu sempit',
            'Sampel kecil yang kebetulan tidak memuat nilai ekstrem',
            'Sampel lebih besar, dan laporkan banyaknya data bersama interval-nya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis ada peluang 95 persen angka sebenarnya di dalam interval',
            'Terdengar seperti arti 95 persen',
            'Angka sebenarnya tetap. Yang 95 persen adalah caranya',
          ],
          [
            'Melaporkan naik 11 persen tanpa interval',
            'Angkanya dihitung dengan benar',
            'Interval-nya 3,51 sampai 18,79 persen. Satu angka menyembunyikan ketidakpastian itu',
          ],
          [
            'Mengira data dua kali lipat membuat taksiran dua kali lebih teliti',
            'Lebih banyak data, lebih teliti',
            'Butuh empat kali lipat untuk dua kali lebih teliti',
          ],
          [
            'Memakai `np.std` untuk sebaran dari sampel',
            'Fungsinya bernama standard deviation',
            'Bawaan `ddof=0`, rata-rata terlalu kecil untuk sampel',
          ],
        ],
      ),

      references(
        {
          label: 'pandas.Series.sample',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.sample.html',
          source: 'pandas',
          note: 'Bawaan replace=False dan random_state yang menerima Generator',
        },
        {
          label: 'pandas.Series.sem',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.sem.html',
          source: 'pandas',
          note: 'Standard error dengan bawaan ddof=1',
        },
        {
          label: 'numpy.random.Generator.choice',
          href: 'https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.choice.html',
          source: 'NumPy',
          note: 'Bawaan replace=True',
        },
        {
          label: 'numpy.percentile',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.percentile.html',
          source: 'NumPy',
        },
        {
          label: 'numpy.var',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.var.html',
          source: 'NumPy',
          note: 'Arti ddof dan koreksi Bessel',
        },
      ),
    ],
  ),
  written(
    'uji-hipotesis',
    'Uji Hipotesis',
    18,
    'Menguji apakah selisih hari gajian, hujan lebat, dan porsi kopi susu bisa terjadi karena kebetulan, dari permutation test dengan NumPy, memasang SciPy, uji t dan uji chi-square, membaca p-value dengan benar, sampai bahaya menjalankan terlalu banyak uji.',
    [
      p(
        'Sub-bab 4.4 memberi Bu Rina interval 3,5 sampai 19 persen untuk kenaikan omzet hari sekitar gajian. Kepala cabang Bandung puas, klaimnya terbukti. Dimas belum. Ia ingin menjawab pertanyaan yang lebih tajam. Seandainya hari gajian sama sekali tidak berpengaruh, seberapa sering selisih sebesar ini tetap bisa muncul, hanya karena kebetulan hari-hari mana yang jatuh di tanggal 25 sampai 2?',
      ),
      p(
        'Cara menjawab pertanyaan seperti itu disebut uji hipotesis. Sub-bab ini memakainya untuk tiga pertanyaan yang sudah lama menunggu sejak Bab 2, hari gajian, hujan lebat setelah periodenya disamakan, dan porsi kopi susu sesudah harganya naik. Uji pertama ditulis sendiri dengan NumPy supaya tidak ada yang tersembunyi, lalu SciPy dipasang untuk uji yang sama dan uji lainnya.',
      ),

      terms(
        {
          term: 'hipotesis nol',
          meaning:
            'Anggapan bahwa tidak ada apa-apa, istilah Inggrisnya null hypothesis. Untuk hari gajian, label gajian tidak berarti apa-apa, dan 49 hari berlabel gajian sama saja dengan 49 hari lain mana pun. Uji hipotesis bertanya seberapa cocok data dengan anggapan ini.',
        },
        {
          term: 'p-value',
          meaning:
            'Peluang mendapat hasil sebesar yang teramati, atau lebih ekstrem, seandainya hipotesis nol benar. Dibaca pi value. Kecil berarti data sulit dijelaskan dengan kebetulan saja. Bukan peluang hipotesis nol benar, dan bukan ukuran besarnya pengaruh.',
        },
        {
          term: 'permutation test',
          meaning:
            'Uji yang mengacak label kelompok ribuan kali untuk melihat selisih apa saja yang muncul karena kebetulan, lalu membandingkannya dengan selisih asli. Permutation berarti susunan ulang.',
        },
        {
          term: 'uji t',
          meaning:
            'Uji klasik untuk selisih dua rata-rata, istilah Inggrisnya t-test. Selisihnya dibagi standard error-nya dari sub-bab 4.4, menghasilkan statistik t. Versi Welch tidak menganggap kedua kelompok punya sebaran yang sama.',
        },
        {
          term: 'uji chi-square',
          meaning:
            'Uji untuk tabel hitungan, misalnya gelas kopi susu dan menu lain sebelum dan sesudah kenaikan harga. Dibaca kai-skuer. Membandingkan hitungan asli dengan hitungan yang diharapkan bila porsinya tidak berubah.',
        },
        {
          term: 'satu arah dan dua arah',
          meaning:
            'Uji satu arah, one-sided, hanya menghitung selisih ke arah yang sudah diduga sebelumnya, misalnya hari gajian lebih ramai. Uji dua arah, two-sided, menghitung selisih ke kedua arah, dan p-value-nya kira-kira dua kali lipat.',
        },
        {
          term: 'signifikan',
          meaning:
            'Sebutan untuk hasil dengan p-value di bawah batas yang ditetapkan sebelum uji, lazimnya 0,05. Kata ini hanya berarti sulit dijelaskan dengan kebetulan, bukan penting atau besar.',
        },
      ),

      h2('1. Pertanyaan yang diuji'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        from scipy import stats
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        harian = df.groupby("tanggal")["total"].sum()
        gajian = (harian.index.day >= 25) | (harian.index.day <= 2)
        a = harian[gajian].to_numpy()
        b = harian[~gajian].to_numpy()
        round(a.mean() - b.mean())
        `,
      ),
      code('text', `326292`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0 dan SciPy 1.18.1',
      }),
      p(
        'Baris `from scipy import stats` butuh SciPy yang dipasang di bagian 4. Bila belum terpasang, pindahkan baris itu ke sel bagian 4 dan jalankan sisanya dulu. `harian`, `gajian`, `a`, dan `b` sama dengan sub-bab 4.4. Hari sekitar gajian rata-rata 326.292 rupiah lebih tinggi dari hari lain.',
      ),
      p(
        'Hipotesis nolnya, label gajian tidak berarti apa-apa. Bila itu benar, maka menempelkan label gajian ke 49 hari yang dipilih acak akan menghasilkan selisih yang sama wajarnya dengan 49 hari yang sebenarnya. Permutation test melakukan persis itu, ribuan kali.',
      ),

      h2('2. Permutation test dengan NumPy'),
      code(
        'python',
        `
        rng = np.random.default_rng(31)
        semua = harian.to_numpy()
        def selisih(label):
            return semua[label].mean() - semua[~label].mean()
        acak = np.array([selisih(rng.permutation(gajian)) for _ in range(10000)])
        (acak >= selisih(gajian)).sum(), (acak >= selisih(gajian)).mean()
        `,
      ),
      code('text', `(np.int64(31), np.float64(0.0031))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`def` dari kategori Python untuk Data membuat fungsi `selisih`, yang menerima satu mask label dan mengembalikan selisih rata-rata omzet hari berlabel dan tidak berlabel. `rng.permutation(gajian)` mengembalikan salinan mask yang urutannya diacak. Banyaknya `True` tetap 49, hanya letaknya yang berpindah ke hari lain, dan mask aslinya tidak berubah. Setiap pengacakan adalah satu dunia di mana hipotesis nol benar.',
      ),
      p(
        'Dari 10.000 pengacakan, hanya 31 yang menghasilkan selisih sebesar 326.292 atau lebih. Bagian itu, 0,0031, adalah p-value-nya. Grafiknya memperlihatkan seberapa jauh selisih asli dari selisih karena kebetulan.',
      ),
      code(
        'python',
        `
        fig, ax = plt.subplots(figsize=(8, 4))
        ax.hist(acak / 1000, bins=50)
        ax.axvline(selisih(gajian) / 1000, color="C1", linewidth=2)
        ax.set_title("Selisih dari 10.000 pengacakan label gajian")
        ax.set_xlabel("Selisih rata-rata omzet harian (ribu rupiah)")
        ax.set_ylabel("Banyaknya pengacakan")
        `,
      ),
      image(
        '/images/data-science/statistika/4-5-permutasi.png',
        'Histogram 10.000 selisih rata-rata omzet harian dari label gajian yang diacak, berbentuk lonceng dengan puncak di sekitar 0 dan sebagian besar di antara minus 200 dan 200 ribu rupiah. Garis tegak oranye menandai selisih asli, sekitar 326 ribu, jauh di ekor kanan tempat hanya sedikit pengacakan berada.',
        696,
        392,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Batang biru adalah selisih yang muncul murni karena kebetulan. Mereka berkumpul di sekitar nol, seperti seharusnya, dan sebagian besar berada di antara minus 200 dan 200 ribu. Garis oranye, `C1` dari gaya `petroff8`, adalah selisih asli, jauh di ekor kanan. `axvline` menggambar garis tegak di satu nilai sumbu datar. Sel ini juga mencetak `Text(...)` di atas grafiknya, yang bisa disembunyikan dengan titik koma seperti di sub-bab 3.1.',
      ),

      h2('3. Membaca p-value'),
      p(
        'p-value 0,0031 berarti, seandainya hari gajian tidak berpengaruh, selisih sebesar 326 ribu atau lebih hanya akan muncul di sekitar 31 dari 10.000 pengacakan. Kebetulan bisa menjelaskannya, tetapi kebetulan yang sangat jarang. Kesimpulan yang wajar, label gajian memang berhubungan dengan omzet yang lebih tinggi.',
      ),
      table(
        ['Kalimat', 'Benar atau salah'],
        [
          [
            'Bila hari gajian tidak berpengaruh, selisih sebesar ini atau lebih muncul kira-kira 3 dari 1.000 kali',
            'Benar. Inilah arti p-value',
          ],
          [
            'Peluang hari gajian tidak berpengaruh adalah 0,31 persen',
            'Salah. p-value dihitung dengan menganggap hipotesis nol benar, sehingga tidak bisa memberi peluang hipotesis itu sendiri',
          ],
          [
            'p-value kecil berarti kenaikannya besar',
            'Salah. Besarnya kenaikan dibaca dari selisih dan interval-nya di sub-bab 4.4, 3,5 sampai 19 persen',
          ],
          [
            'p-value di atas 0,05 berarti tidak ada pengaruh',
            'Salah. Artinya data belum cukup untuk membedakannya dari kebetulan',
          ],
        ],
      ),
      p(
        'Batas 0,05 yang lazim dipakai hanya kesepakatan, bukan hukum alam. Tetapkan batasnya sebelum melihat hasil, dan laporkan p-value-nya apa adanya, bukan hanya signifikan atau tidak.',
      ),

      h2('4. Memasang SciPy'),
      p(
        'SciPy adalah library Python untuk komputasi ilmiah, dan modul `scipy.stats`-nya berisi uji statistik yang sudah diperiksa banyak orang. Pasang ke virtual environment yang sama dengan kategori Python untuk Data, dengan versi yang dipakai jalur ini.',
      ),
      code(
        'bash',
        `
        pip install scipy==1.18.1
        python -c "import scipy; print(scipy.__version__)"
        `,
      ),
      code(
        'text',
        `
        Collecting scipy==1.18.1
          Downloading scipy-1.18.1-cp314-cp314-manylinux_2_27_x86_64.manylinux_2_28_x86_64.whl.metadata (62 kB)
        Requirement already satisfied: numpy<2.8,>=2.0.0 in ./.venv/lib/python3.14/site-packages (from scipy==1.18.1) (2.5.4)
        Downloading scipy-1.18.1-cp314-cp314-manylinux_2_27_x86_64.manylinux_2_28_x86_64.whl (35.3 MB)
        Installing collected packages: scipy
        Successfully installed scipy-1.18.1
        1.18.1
        `,
        {
          caption:
            'Keluaran asli di container python:3.14-slim dengan NumPy 2.5.4 di dalam venv, baris kemajuan unduhan dan pemberitahuan pip dibuang',
        },
      ),
      p(
        'Baris ketiga penting. SciPy 1.18.1 butuh NumPy dari 2.0.0 sampai sebelum 2.8, dan NumPy 2.5.4 yang sudah terpasang memenuhinya, sehingga pip tidak mengubahnya. Simpan lagi daftar library dengan `pip freeze > requirements.txt` seperti di kategori Python untuk Data, lalu restart kernel di JupyterLab dan jalankan ulang sel bagian 1 supaya `stats` dikenal.',
      ),

      h2('5. Uji yang sama dengan SciPy'),
      code(
        'python',
        `
        def beda_rata(x, y, axis):
            return np.mean(x, axis=axis) - np.mean(y, axis=axis)
        hasil = stats.permutation_test((a, b), beda_rata, alternative="greater", rng=31)
        round(hasil.statistic), hasil.pvalue.round(4)
        `,
      ),
      code('text', `(326292, np.float64(0.0027))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`permutation_test` menerima kedua kelompok sebagai tuple dan fungsi statistiknya. Fungsi itu sebaiknya menerima argumen `axis`, karena dengan argumen itu SciPy menghitung banyak pengacakan sekaligus dalam satu array dua dimensi, seperti `choice` dengan `size` dua angka di sub-bab 4.4. Tanpa `axis` pun ia tetap berjalan, hanya menghitung pengacakan satu per satu. Dalam percobaan dengan data ini hasilnya sama, p-value 0,0027, tetapi sekitar tiga kali lebih lambat. Bawaannya 9.999 pengacakan. `alternative="greater"` membuatnya satu arah, karena kepala cabang sudah menyebut arahnya, lebih ramai, sebelum data dilihat. `rng=31` adalah seed-nya. Dokumentasi SciPy menyebut argumen ini menggantikan `random_state` sejak versi 1.15.',
      ),
      p(
        'Hasilnya 0,0027, dekat dengan 0,0031 buatan sendiri. Bedanya dari dua hal. Pengacakannya berbeda, dan dokumentasinya menyebut SciPy menambahkan 1 ke pembilang dan penyebut, karena selisih asli dianggap salah satu susunan yang mungkin. Uji klasiknya, uji t, memberi jawaban yang mirip tanpa mengacak apa pun.',
      ),
      code('python', `stats.ttest_ind(a, b, equal_var=False, alternative="greater")`),
      code(
        'text',
        `TtestResult(statistic=np.float64(2.813675512258248), pvalue=np.float64(0.0030599250704240245), df=np.float64(82.5872619596901))`,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`statistic` 2,81 adalah selisih rata-rata dibagi standard error selisihnya, jadi selisih asli berjarak 2,8 standard error dari nol. `pvalue` 0,0031, hampir sama dengan permutation test. `equal_var=False` memilih versi Welch. Dokumentasi `ttest_ind` menyebut bawaannya menganggap kedua kelompok punya varians yang sama, dan tidak ada alasan menganggap omzet 49 hari gajian menyebar sama dengan 132 hari lainnya. `df` adalah derajat kebebasan yang dipakai rumusnya. Uji t bersandar pada sifat yang dilihat di sub-bab 4.4, rata-rata dari banyak nilai mendekati bentuk lonceng, dan dengan 49 dan 132 hari sifat itu sudah cukup kuat.',
      ),
      code('python', `stats.ttest_ind(a, b, equal_var=False).pvalue.round(4)`),
      code('text', `np.float64(0.0061)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tanpa `alternative`, uji ini dua arah, bawaan SciPy, dan p-value-nya dua kali lipat, 0,0061. Dua arah adalah pilihan aman bila arahnya belum diduga sebelum melihat data. Yang tidak boleh adalah memilih satu arah sesudah melihat hasilnya hanya supaya p-value-nya separuh.',
      ),

      h2('6. Hujan lebat setelah periode disamakan'),
      p(
        'Sub-bab 2.4 dan 3.5 menemukan hari hujan lebat di Bogor lebih sepi, dan bahwa hujan lebat lebih sering di Januari sampai Maret yang memang lebih sepi. Uji di dalam setiap periode memisahkan kedua pengaruh itu.',
      ),
      code(
        'python',
        `
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        struk_harian = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        struk_harian = struk_harian.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one")
        bogor = struk_harian[struk_harian["cabang"] == "Bogor"].copy()
        bogor["periode"] = (bogor["tanggal"].dt.month <= 3).map({True: "Januari sampai Maret", False: "April sampai Juni"})
        for nama, g in bogor.groupby("periode"):
            lebat = g["hujan_mm"] > 20
            uji = stats.ttest_ind(g.loc[lebat, "struk"], g.loc[~lebat, "struk"], equal_var=False)
            print(nama, lebat.sum(), (~lebat).sum(), uji.pvalue.round(4))
        `,
      ),
      code(
        'text',
        `
        April sampai Juni 9 82 0.0342
        Januari sampai Maret 16 74 0.0021
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tabel `struk_harian` sama dengan `harian` di sub-bab 4.3, diberi nama lain karena `harian` di sub-bab ini berisi omzet. Perulangan `groupby` dari sub-bab 2.1 menguji setiap periode terpisah, dua arah karena di sini tidak ada klaim yang mendahului data. Di Januari sampai Maret, 16 hari hujan lebat, p-value 0,0021. Di April sampai Juni hanya 9 hari, p-value 0,0342.',
      ),
      p(
        'Keduanya di bawah 0,05, sehingga pengaruh hujan lebat tetap terlihat setelah periodenya disamakan, jawaban untuk pertanyaan sub-bab 2.4. Tetapi 9 hari adalah data yang sedikit, dan 0,0342 tidak jauh dari batasnya. Bagian 8 memperlihatkan kenapa hasil seperti ini perlu dibaca lebih hati-hati.',
      ),

      h2('7. Porsi kopi susu dengan uji chi-square'),
      code(
        'python',
        `
        df["periode"] = (df["tanggal"] >= "2026-04-01").map({False: "sebelum", True: "sesudah"})
        df["kelompok"] = df["menu"].eq("Kopi susu").map({True: "kopi susu", False: "menu lain"})
        gelas = df.pivot_table(index="periode", columns="kelompok", values="jumlah", aggfunc="sum")
        gelas, (gelas["kopi susu"] / gelas.sum(axis=1)).round(4)
        `,
      ),
      code(
        'text',
        `
        (kelompok  kopi susu  menu lain
         periode
         sebelum        3298      11341
         sesudah        3946      14795,
         periode
         sebelum    0.2253
         sesudah    0.2106
         dtype: float64)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Porsi kopi susu turun dari 22,53 menjadi 21,06 persen sesudah harganya naik 1 April, angka yang sama dengan sub-bab 2.6. `eq` sama dengan `==`, dan `map` menjadikannya label yang terbaca di tabel. Hasilnya tabel dua kali dua berisi banyaknya gelas, bentuk yang diterima `chi2_contingency`.',
      ),
      code(
        'python',
        `
        uji = stats.chi2_contingency(gelas)
        uji.statistic.round(2), uji.pvalue, uji.dof
        `,
      ),
      code('text', `(np.float64(10.41), np.float64(0.0012503822914460634), 1)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Uji chi-square menghitung berapa gelas kopi susu yang diharapkan di setiap periode bila porsinya tidak berubah, lalu mengukur seberapa jauh hitungan asli darinya. p-value 0,00125. Porsi yang turun sulit dijelaskan dengan kebetulan.',
      ),
      p(
        'Ada satu masalah. Uji ini menganggap setiap gelas berdiri sendiri, padahal tiga kopi susu dalam satu struk adalah satu keputusan pelanggan. Anggapan yang dilanggar seperti ini cenderung membuat p-value terlalu kecil. Cara memeriksanya, ulangi dengan satuan yang lebih bebas, struk yang memuat kopi susu atau tidak.',
      ),
      code(
        'python',
        `
        ada = df["menu"].eq("Kopi susu").groupby(df["no_struk"]).any()
        periode = df.groupby("no_struk")["periode"].first()
        tabel = pd.crosstab(periode, ada)
        tabel, pd.crosstab(periode, ada, normalize="index").round(4), stats.chi2_contingency(tabel).pvalue
        `,
      ),
      code(
        'text',
        `
        (menu     False  True
         periode
         sebelum   5234   2660
         sesudah   7006   3221,
         menu     False  True
         periode
         sebelum  0.663  0.337
         sesudah  0.685  0.315,
         np.float64(0.0017942080714302875))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`any` per struk bernilai `True` bila struk itu memuat setidaknya satu kopi susu. `crosstab` dengan `normalize="index"` dari sub-bab 2.3 mengubah hitungan menjadi porsi per baris. Struk yang memuat kopi susu turun dari 33,7 menjadi 31,5 persen, dan p-value 0,0018. Kesimpulannya bertahan dengan satuan yang lebih jujur.',
      ),
      callout(
        'info',
        'Signifikan, tetapi kecil',
        'Porsinya turun sekitar 1,5 poin persen, dan p-value-nya kecil terutama karena datanya banyak, 33.380 gelas. Dengan data sebanyak itu, selisih yang sangat kecil pun bisa signifikan. Apakah 1,5 poin cukup penting untuk mengubah harga, itu pertanyaan bisnis untuk Bu Rina, bukan pertanyaan statistik. Uji ini juga tidak mengatakan penyebabnya. Kenaikan harga adalah penjelasan yang masuk akal, tetapi pelanggan baru yang lebih suka menu lain juga bisa menurunkan porsinya.',
      ),

      h2('8. Terlalu banyak uji'),
      p(
        'Bayangkan Dimas menguji 20 dugaan sekaligus, hari promo, jam sibuk, warna gelas, dan seterusnya, dan di antara semua itu tidak ada satu pun yang benar-benar berpengaruh. Berapa yang akan tampak signifikan?',
      ),
      code(
        'python',
        `
        rng = np.random.default_rng(99)
        p_palsu = []
        for _ in range(1000):
            label = rng.permutation(gajian)
            p_palsu.append(stats.ttest_ind(semua[label], semua[~label], equal_var=False).pvalue)
        p_palsu = np.array(p_palsu)
        (p_palsu < 0.05).sum(), (p_palsu[:20] < 0.05).sum()
        `,
      ),
      code('text', `(np.int64(47), np.int64(1))`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Setiap label di sini dipilih acak, sehingga pengaruhnya pasti nol. Tetap saja, 47 dari 1.000 uji, hampir 5 persen, memberi p-value di bawah 0,05, dan dari 20 uji pertama, satu. Itulah arti batas 0,05. Bila tidak ada apa-apa, satu dari dua puluh uji tetap tampak signifikan. Orang yang menguji banyak hal lalu hanya melaporkan yang signifikan besar kemungkinan ikut melaporkan kebetulan.',
      ),
      p(
        'Cara paling sederhana untuk menjaganya disebut koreksi Bonferroni, bagi batas 0,05 dengan banyaknya dugaan yang diuji. Sub-bab ini menguji empat dugaan, hari gajian, hujan di dua periode, dan porsi kopi susu. Uji kedua untuk dugaan yang sama, seperti uji t sesudah permutation test atau satuan struk sesudah satuan gelas, bukan dugaan baru. Batasnya 0,05 dibagi 4, yaitu 0,0125. Hari gajian, hujan di Januari sampai Maret, dan porsi kopi susu tetap lolos. Hujan di April sampai Juni, 0,0342, tidak. Laporan yang jujur menyebut pengaruh hujan di periode itu belum cukup terbukti dengan 9 hari hujan lebat, walaupun arahnya sama.',
      ),

      h2('Coba sendiri'),
      p(
        'Tambahkan satu nilai kosong ke `a`, misalnya hari yang omzetnya belum tercatat. Tebak dulu apa yang dikembalikan `ttest_ind`.',
      ),
      code(
        'python',
        `
        dengan_kosong = np.append(a, np.nan)
        stats.ttest_ind(dengan_kosong, b, equal_var=False).pvalue
        `,
      ),
      code('text', `np.float64(nan)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tidak ada error, hanya `nan`. Dokumentasinya menyebut bawaan `nan_policy="propagate"`, nilai kosong diteruskan ke hasil. `nan_policy="omit"` membuang nilai kosong lebih dulu, dan hasilnya kembali 0,0061, sama dengan uji dua arah di bagian 5. Lebih baik lagi, bersihkan nilai kosong dengan sadar seperti Bab 1 sebelum menguji.',
      ),
      code(
        'python',
        `stats.ttest_ind(dengan_kosong, b, equal_var=False, nan_policy="omit").pvalue.round(4)`,
      ),
      code('text', `np.float64(0.0061)`, { caption: 'Keluaran asli dari kernel Jupyter' }),

      h2('Rangkuman'),
      ul(
        'Hipotesis nol menganggap tidak ada pengaruh. p-value adalah peluang hasil sebesar ini atau lebih bila anggapan itu benar.',
        'Permutation test mengacak label ribuan kali. Hari gajian, 31 dari 10.000 pengacakan, p-value sekitar 0,003.',
        '`stats.permutation_test` dan `stats.ttest_ind` dengan `equal_var=False` memberi jawaban yang hampir sama.',
        'Satu arah hanya bila arahnya disebut sebelum data dilihat. Bawaan SciPy dua arah.',
        'Hujan lebat tetap berpengaruh setelah periode disamakan, kuat di Januari sampai Maret, belum cukup terbukti di April sampai Juni.',
        'Porsi kopi susu turun signifikan, tetapi hanya 1,5 poin. Signifikan tidak berarti besar.',
        'Banyak uji berarti banyak kebetulan yang tampak signifikan. Laporkan semua uji yang dijalankan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kepala cabang Bandung meminta tambahan pegawai paruh waktu untuk hari sekitar gajian. Dimas menyerahkan satu halaman berisi selisih 326 ribu per hari, interval 3,5 sampai 19 persen dari sub-bab 4.4, dan p-value 0,003 dari dua uji yang berbeda. Bu Rina menyetujui tambahan itu untuk tiga bulan percobaan. Untuk hujan, ia tidak membuat aturan baru di April sampai Juni sebelum datanya cukup, sesuai catatan di bagian 8.',
      ),
      steps(
        {
          title: 'Tulis pertanyaan dan arahnya sebelum melihat hasil',
          body: 'Satu arah hanya bila arahnya sudah disebut lebih dulu. Tetapkan batas p-value-nya juga.',
        },
        {
          title: 'Pilih uji sesuai bentuk data',
          body: 'Selisih rata-rata dengan permutation test atau uji t Welch, tabel hitungan dengan chi-square.',
        },
        {
          title: 'Periksa anggapan ujinya',
          body: 'Satuan yang bebas satu sama lain, nilai kosong, dan banyaknya data per kelompok.',
        },
        {
          title: 'Laporkan p-value, besarnya selisih, dan interval-nya',
          body: 'p-value tidak menggantikan selisih dan interval dari sub-bab 4.4.',
        },
        {
          title: 'Hitung semua uji yang dijalankan',
          body: 'Sebutkan banyaknya, dan sesuaikan batasnya bila banyak.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ModuleNotFoundError: No module named 'scipy'`",
            'SciPy belum terpasang di virtual environment yang dipakai kernel',
            'Aktifkan venv-nya, `pip install scipy==1.18.1`, lalu restart kernel',
          ],
          [
            'Tidak ada error, p-value `nan`',
            'Ada nilai kosong, dan bawaannya `nan_policy="propagate"`',
            'Bersihkan dulu, atau `nan_policy="omit"`',
          ],
          [
            'Tidak ada error, p-value chi-square 1.0',
            'Tabel porsi diberikan, bukan tabel hitungan. Dicoba pada tabel porsi kopi susu, hasilnya tepat 1.0',
            'Berikan banyaknya gelas atau struk, bukan persentase',
          ],
          [
            'Tidak ada error, p-value berbeda setiap dijalankan',
            'Permutation test tanpa seed',
            '`rng=` dengan angka tetap',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis peluang hipotesis nol benar 0,3 persen',
            'Angkanya p-value',
            'p-value menganggap hipotesis nol benar. Ia tidak bisa memberi peluangnya',
          ],
          [
            'Memilih uji satu arah sesudah melihat data',
            'Arahnya terlihat jelas di data',
            'p-value menjadi separuh tanpa alasan. Kebetulan ke arah mana pun ikut terhitung sebagai bukti',
          ],
          [
            'Menyimpulkan signifikan berarti penting',
            'Kata sehari-harinya berarti penting',
            'Kopi susu signifikan dengan selisih hanya 1,5 poin, karena datanya 33.380 gelas',
          ],
          [
            'Menguji banyak hal lalu melaporkan yang di bawah 0,05 saja',
            'Setiap uji dihitung dengan benar',
            'Satu dari dua puluh uji tampak signifikan walau tidak ada apa-apa',
          ],
        ],
      ),

      references(
        {
          label: 'scipy.stats.permutation_test',
          href: 'https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.permutation_test.html',
          source: 'SciPy',
          note: 'Argumen rng, alternative, dan penambahan 1 pada p-value',
        },
        {
          label: 'scipy.stats.ttest_ind',
          href: 'https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_ind.html',
          source: 'SciPy',
          note: 'equal_var, alternative, dan nan_policy',
        },
        {
          label: 'scipy.stats.chi2_contingency',
          href: 'https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.chi2_contingency.html',
          source: 'SciPy',
        },
        {
          label: 'numpy.random.Generator.permutation',
          href: 'https://numpy.org/doc/stable/reference/random/generated/numpy.random.Generator.permutation.html',
          source: 'NumPy',
        },
        {
          label: 'scipy di PyPI',
          href: 'https://pypi.org/project/scipy/1.18.1/',
          source: 'PyPI',
          note: 'Versi 1.18.1, butuh Python 3.12 atau lebih baru',
        },
      ),
    ],
  ),
  written(
    'eda-dari-awal-sampai-akhir',
    'EDA dari Awal sampai Akhir',
    20,
    'Satu analisis eksploratif utuh untuk dua pertanyaan rapat yang tersisa dari Bab 3, Bogor yang melampaui Bandung dan lonjakan kopi susu di akhir Maret, dari pertanyaan, pemeriksaan data, ringkasan, grafik, penjelasan yang diuji dan ditolak, sampai laporan satu halaman yang jujur tentang apa yang diketahui dan apa yang belum.',
    [
      p(
        'Dua pertanyaan dari rapat masih menunggu sejak Bab 3. Kepala cabang Bogor menunjuk minggu-minggu ketika omzet Bogor melampaui Bandung dan bertanya apa yang terjadi. Bu Rina melihat kopi susu melonjak dari 246 menjadi 345 gelas seminggu dalam dua minggu terakhir Maret, tepat sebelum harganya naik, dan bertanya apakah pelanggan memborong sebelum harga naik.',
      ),
      p(
        'Sub-bab ini menjawab keduanya dengan semua alat bab ini, dalam urutan yang dipakai analis sungguhan. Hasilnya mungkin mengejutkan. Satu pertanyaan ternyata tidak punya jawaban yang istimewa, dan satu lagi berakhir sebagai pertanyaan terbuka. Keduanya tetap hasil yang berharga, asalkan dilaporkan dengan jujur.',
      ),

      terms(
        {
          term: 'EDA',
          meaning:
            'Singkatan exploratory data analysis, analisis data eksploratif. Menjelajahi data untuk memahami isinya dan menemukan pertanyaan yang layak, dengan ringkasan, grafik, dan pemeriksaan, sebelum atau sambil menarik kesimpulan. Dibaca per huruf, i-di-ei.',
        },
        {
          term: 'noise',
          meaning:
            'Perubahan yang muncul dari minggu ke minggu tanpa sebab khusus, karena banyaknya pelanggan selalu sedikit berbeda. Dibaca nois, arti harfiahnya bising, seperti suara latar yang selalu ada di sebuah ruangan. Sebelum mencari penjelasan untuk sebuah pola, periksa dulu apakah ia lebih besar dari noise.',
        },
        {
          term: 'uji yang dipilih sesudah melihat',
          meaning:
            'Uji untuk pola yang ditemukan karena terlihat menonjol di grafik. p-value-nya cenderung terlalu kecil, karena pola yang paling menonjol dari banyak kemungkinan memang selalu terlihat menonjol. Bagian 7 memperlihatkan cara menghitungnya dengan jujur.',
        },
        {
          term: 'open question',
          meaning:
            'Pola yang sudah diperiksa tetapi belum bisa dijelaskan atau dipastikan. Dilaporkan sebagai pertanyaan beserta data yang dibutuhkan untuk menjawabnya, bukan dibuang dan bukan dipaksakan menjadi kesimpulan.',
        },
      ),

      h2('1. Dari kesan menjadi pertanyaan'),
      p(
        'Kesan di rapat belum bisa dijawab data. Langkah pertama EDA adalah mengubahnya menjadi pertanyaan yang bisa diperiksa, dan menulis keputusan apa yang bergantung pada jawabannya. Bila tidak ada keputusan yang bergantung padanya, analisisnya boleh dilewati.',
      ),
      table(
        ['Kesan di rapat', 'Pertanyaan yang bisa diperiksa', 'Keputusan yang bergantung'],
        [
          [
            'Bogor sedang mengejar Bandung',
            'Apakah minggu-minggu Bogor di atas Bandung lebih dari noise, dan bila ya, apa penyebabnya?',
            'Bila Bogor punya keunggulan khusus, misalnya hari gajian, pola itu bisa ditiru cabang lain',
          ],
          [
            'Pelanggan memborong kopi susu sebelum harga naik',
            'Apakah porsi kopi susu di akhir Maret lebih tinggi dari biasa, dan apakah ia turun begitu harga naik?',
            'Bila pelanggan memborong, kenaikan harga berikutnya perlu diumumkan dengan cara lain',
          ],
        ],
      ),

      h2('2. Data dan pemeriksaan pertama'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        import matplotlib.pyplot as plt
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        df.shape, df["tanggal"].min().date(), df["tanggal"].max().date(), df["no_struk"].nunique()
        `,
      ),
      code('text', `((27108, 12), datetime.date(2026, 1, 1), datetime.date(2026, 6, 30), 18121)`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      }),
      p(
        'Datanya sama dengan seluruh kategori ini, tetapi pemeriksaan pertama tetap dijalankan, karena analisis yang paling mahal adalah analisis yang ternyata memakai file yang salah. 27.108 baris, 12 kolom termasuk `total`, 1 Januari sampai 30 Juni, 18.121 struk, sama dengan banyaknya struk di sub-bab 4.1. `.date()` menampilkan tanggal tanpa jam.',
      ),

      h2('3. Seberapa luar biasa Bogor di atas Bandung?'),
      p(
        'Pertanyaannya tentang selisih dua cabang, jadi yang diringkas adalah selisihnya, bukan dua garis terpisah seperti grafik sub-bab 3.2.',
      ),
      code(
        'python',
        `
        mingguan = df.set_index("tanggal").groupby("cabang")["total"].resample("W").sum().unstack("cabang").iloc[1:-1] / 1_000_000
        selisih = mingguan["Bandung"] - mingguan["Bogor"]
        selisih.describe().round(2)
        `,
      ),
      code(
        'text',
        `
        count    25.00
        mean      0.95
        std       0.72
        min      -0.46
        25%       0.49
        50%       1.07
        75%       1.43
        max       2.74
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tabel mingguan sama dengan sub-bab 3.2, 25 minggu penuh. Rata-rata Bandung unggul 0,95 juta seminggu, dan selisih itu naik turun dengan standard deviation 0,72 juta. Selisih terkecil -0,46, minggu ketika Bogor di atas. Grafik batang memperlihatkan setiap minggu.',
      ),
      code(
        'python',
        `
        fig, ax = plt.subplots(figsize=(8, 4))
        ax.bar(selisih.index, selisih, width=5)
        ax.axhline(0, color="black", linewidth=1)
        ax.set_title("Omzet Bandung dikurangi omzet Bogor per minggu penuh")
        ax.set_ylabel("Selisih (juta rupiah)");
        `,
      ),
      image(
        '/images/data-science/statistika/4-6-selisih.png',
        'Grafik batang 25 minggu penuh, Januari sampai Juni, selisih omzet Bandung dikurangi Bogor dalam juta rupiah, dengan garis hitam di nol. Hampir semua batang di atas nol, antara sekitar 0,1 dan 1,7. Dua batang turun di bawah nol, awal Maret sekitar minus 0,46 dan akhir Maret sekitar minus 0,32. Batang tertinggi di awal Juni sekitar 2,7.',
        706,
        372,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        '`width=5` membuat setiap batang selebar lima hari, karena sumbu datarnya tanggal. `axhline` menggambar garis mendatar di nol, pasangan `axvline` dari sub-bab 4.5. Titik koma di akhir menyembunyikan `Text(...)`, seperti sub-bab 3.1.',
      ),
      p(
        'Grafik ini memperlihatkan sesuatu yang tidak terlihat di grafik dua garis. Dua batang di bawah nol tidak sendirian. Selisihnya memang naik turun lebar setiap minggu, dan ada satu batang yang menonjol ke arah sebaliknya, awal Juni. Z-score dari sub-bab 4.2 mengukurnya.',
      ),
      code(
        'python',
        `
        z = (selisih - selisih.mean()) / selisih.std()
        z.round(2).sort_values().iloc[[0, 1, -1]]
        `,
      ),
      code(
        'text',
        `
        tanggal
        2026-03-01   -1.95
        2026-03-29   -1.76
        2026-06-07    2.48
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`iloc[[0, 1, -1]]` mengambil dua yang terkecil dan satu yang terbesar setelah diurutkan. Kedua minggu Maret berjarak kurang dari 2 standard deviation dari rata-rata. Minggu yang berakhir 7 Juni, saat Bandung unggul 2,74 juta, berjarak 2,48, lebih jauh dari keduanya. Tidak ada yang bertanya tentang minggu Juni itu di rapat, karena di grafik dua garis tidak ada garis yang bersilangan. Yang menarik perhatian adalah persilangannya, bukan seberapa luar biasa minggunya.',
      ),

      h2('4. Penjelasan yang menggoda, hari gajian'),
      p(
        'Kedua minggu Maret berisi lima hari sekitar gajian. Mungkin hari gajian lebih berpengaruh di Bogor?',
      ),
      code(
        'python',
        `
        hari = df.groupby(["tanggal", "cabang"])["total"].sum().unstack("cabang")
        gajian = (hari.index.day >= 25) | (hari.index.day <= 2)
        (hari[gajian].mean() / hari[~gajian].mean() - 1).round(4)
        `,
      ),
      code(
        'text',
        `
        cabang
        Bandung    0.0859
        Bogor      0.1800
        Depok      0.0562
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kenaikan hari gajian di Bogor 18,00 persen, dua kali Bandung yang 8,59 persen. Ceritanya langsung terbentuk, pelanggan Bogor lebih peka gajian. Sebelum cerita itu ditulis, ukur dulu ketidakpastiannya dengan bootstrap dari sub-bab 4.4.',
      ),
      code(
        'python',
        `
        rng = np.random.default_rng(42)
        def naik(cabang):
            a = hari.loc[gajian, cabang].to_numpy()
            b = hari.loc[~gajian, cabang].to_numpy()
            return rng.choice(a, size=(5000, len(a))).mean(axis=1) / rng.choice(b, size=(5000, len(b))).mean(axis=1) - 1
        np.percentile(naik("Bogor") - naik("Bandung"), [2.5, 97.5]).round(3)
        `,
      ),
      code('text', `array([-0.043,  0.233])`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Fungsi `naik` adalah bootstrap kenaikan hari gajian sub-bab 4.4 untuk satu cabang. Selisih kenaikan Bogor dan Bandung, dengan confidence interval 95 persen, adalah -4,3 sampai 23,3 poin persen. Interval itu memuat nol. Dengan 49 hari gajian per cabang, data ini tidak bisa membedakan Bogor yang lebih peka gajian dari kebetulan. Pemeriksaan kedua lebih langsung.',
      ),
      code(
        'python',
        `
        banyak_gajian = pd.Series(gajian, index=hari.index).resample("W").sum().iloc[1:-1]
        pd.DataFrame({"selisih": selisih.round(2), "hari_gajian": banyak_gajian})[banyak_gajian >= 5]
        `,
      ),
      code(
        'text',
        `
                    selisih  hari_gajian
        tanggal
        2026-02-01     1.55            7
        2026-03-01    -0.46            5
        2026-03-29    -0.32            5
        2026-05-03     1.18            6
        2026-05-31     1.69            7
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Mask `gajian` dijadikan Series ber-index tanggal supaya bisa di-`resample`, dan menjumlahkan `True` menghitung hari gajian setiap minggu. Ada lima minggu dengan lima hari gajian atau lebih. Dua minggu yang seluruhnya hari gajian, tujuh hari, justru punya selisih besar, 1,55 dan 1,69 juta. Bila hari gajian yang membuat Bogor menyusul, minggu-minggu itulah yang seharusnya paling kecil selisihnya. Penjelasan hari gajian ditolak.',
      ),
      p(
        'Dimas juga memeriksa hujan lebat dengan cara sub-bab 2.4. Di minggu yang berakhir 1 Maret, ketiga kota sama-sama punya dua hari hujan di atas 20 milimeter. Di minggu yang berakhir 29 Maret, Bandung satu hari dan Bogor tidak ada, sedangkan rata-rata seminggu Bandung 1,08 hari dan Bogor 1,00. Tidak ada perbedaan yang cukup besar untuk menjelaskan apa pun.',
      ),

      h2('5. Jawaban pertanyaan pertama'),
      p(
        'Selisih Bandung dan Bogor naik turun dengan standard deviation 0,72 juta di sekitar 0,95 juta. Bila selisih itu menyebar seperti lonceng, sekitar 8 persen minggu akan berjarak 1,75 standard deviation atau lebih dari rata-rata, ke atas atau ke bawah. Dengan `stats` dari sub-bab 4.5, `stats.norm.sf(1.75)` memberi peluang sebuah nilai berada lebih dari 1,75 standard deviation di atas rata-rata pada sebaran lonceng, dan dikali 2 untuk kedua arah hasilnya 0,0801, atau sekitar 2 dari 25 minggu. Di data ada 3, kedua minggu Maret dan minggu Juni ketika Bandung unggul jauh. Itu sesuai dengan noise. Dua penjelasan yang diperiksa, hari gajian dan hujan lebat, tidak cocok dengan data. Jawaban untuk kepala cabang Bogor, minggu-minggu itu bukan tanda Bogor sedang menyusul. Bandung unggul hampir setiap minggu, dan selisihnya justru lebih besar di bulan Juni.',
      ),
      callout(
        'tip',
        'Tidak ada apa-apa juga sebuah temuan',
        'Laporan yang berbunyi pola ini masih dalam batas noise terasa kurang memuaskan, tetapi ia mencegah keputusan yang salah, misalnya meniru kebijakan Bogor yang tidak pernah ada. Bandingkan dengan suhu di sub-bab 4.3. Di sana jawaban tidak ada apa-apa mencegah pembelian pendingin ruangan.',
      ),

      h2('6. Porsi kopi susu di akhir Maret'),
      p(
        'Pertanyaan kedua tentang porsi, bukan banyaknya gelas, karena di dua minggu yang sama semua menu ikut naik. Kolom bantu menghitung gelas kopi susu di setiap baris.',
      ),
      code(
        'python',
        `
        df["gelas_ks"] = np.where(df["menu"] == "Kopi susu", df["jumlah"], 0)
        gelas_w = df.set_index("tanggal")[["gelas_ks", "jumlah"]].resample("W").sum().iloc[1:-1]
        porsi_w = gelas_w["gelas_ks"] / gelas_w["jumlah"] * 100
        porsi_w.round(2).sort_values(ascending=False).head(4)
        `,
      ),
      code(
        'text',
        `
        tanggal
        2026-04-05    25.49
        2026-03-22    25.27
        2026-03-29    24.86
        2026-05-17    22.72
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`np.where` dari kategori Python untuk Data mengisi `jumlah` untuk baris kopi susu dan 0 untuk baris lain. Tiga minggu dengan porsi tertinggi dari 25 minggu berurutan, yang berakhir 22 Maret, 29 Maret, dan 5 April, semuanya di atas 24,8 persen. Minggu keempat jauh di bawahnya, 22,72. Grafik memperlihatkan di mana tiga minggu itu berada terhadap kenaikan harga.',
      ),
      code(
        'python',
        `
        fig, ax = plt.subplots(figsize=(8, 4))
        ax.plot(porsi_w.index, porsi_w, marker="o")
        ax.axvline(pd.Timestamp("2026-04-01"), color="C1", linestyle="--")
        ax.text(pd.Timestamp("2026-04-03"), 2, "Harga kopi susu naik 1 April")
        ax.set_ylim(bottom=0)
        ax.set_title("Porsi kopi susu dari semua gelas per minggu penuh")
        ax.set_ylabel("Porsi (persen)");
        `,
      ),
      image(
        '/images/data-science/statistika/4-6-porsi-kopi-susu.png',
        'Grafik garis bertitik 25 minggu penuh, porsi kopi susu dari semua gelas dalam persen, sumbu tegak dari 0. Garis bergerak sekitar 20 sampai 23 persen, lalu naik ke tiga titik sekitar 25 persen di dua minggu terakhir Maret dan minggu pertama April, kemudian turun ke sekitar 19 sampai 23 persen sampai akhir Juni. Garis putus-putus oranye tegak menandai 1 April dengan tulisan harga kopi susu naik 1 April.',
        698,
        372,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        '`axvline` menerima tanggal sebagai `pd.Timestamp`, dan `ax.text` menulis keterangan di posisi tanggal 3 April setinggi 2 persen. Sumbu dimulai dari nol supaya naiknya tidak terlihat lebih besar dari sebenarnya, pilihan yang dibahas di sub-bab 3.2. Titik minggu yang berakhir 5 April berada di kanan garis, padahal minggu itu masih memuat 30 dan 31 Maret. Untuk memisahkannya, hitung porsi per periode tanggal.',
      ),
      code(
        'python',
        `
        def porsi(awal, akhir):
            d = df[df["tanggal"].between(awal, akhir)]
            return round(d["gelas_ks"].sum() / d["jumlah"].sum() * 100, 2)
        porsi("2026-01-05", "2026-03-15"), porsi("2026-03-16", "2026-03-31"), porsi("2026-04-01", "2026-04-05"), porsi("2026-04-06", "2026-06-28")
        `,
      ),
      code('text', `(np.float64(21.66), np.float64(25.65), np.float64(23.85), np.float64(20.97))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      table(
        ['Periode', 'Porsi kopi susu'],
        [
          ['5 Januari sampai 15 Maret', '21,66 persen'],
          ['16 sampai 31 Maret, dua minggu sebelum harga naik', '25,65 persen'],
          ['1 sampai 5 April, lima hari pertama sesudah harga naik', '23,85 persen'],
          ['6 April sampai 28 Juni', '20,97 persen'],
        ],
      ),
      p(
        'Bila pelanggan memborong sebelum harga naik, porsinya seharusnya tinggi sampai 31 Maret lalu jatuh ke bawah biasanya begitu harga naik. Yang terjadi, lima hari pertama sesudah harga naik porsinya masih 23,85 persen, lebih tinggi dari Januari sampai pertengahan Maret. Porsi kopi susu tetap lebih tinggi dari biasanya walau harganya sudah 18.000. Penjelasan memborong tidak cocok dengan data.',
      ),

      h2('7. Apakah lonjakan porsi itu kebetulan?'),
      p(
        'Porsi 25,65 persen terlihat jauh di atas 21,66. Tetapi dua minggu itu dipilih karena paling menonjol di grafik. Dari 12 minggu penuh sebelum April, selalu ada dua minggu berurutan yang tertinggi, dan menguji yang tertinggi seolah dipilih sebelumnya membuat p-value terlalu kecil. Permutation test dari sub-bab 4.5 bisa memasukkan pemilihan itu ke dalam ujinya. Acak minggu setiap struk, lalu catat dua minggu berurutan tertinggi dari setiap pengacakan.',
      ),
      code(
        'python',
        `
        pra = df[df["tanggal"].between("2026-01-05", "2026-03-29")].copy()
        pra["minggu"] = (pra["tanggal"] - pd.Timestamp("2026-01-05")).dt.days // 7
        per_struk = pra.groupby("no_struk").agg(minggu=("minggu", "first"), ks=("gelas_ks", "sum"), semua=("jumlah", "sum"))
        def tertinggi_dua_minggu(minggu):
            tiap = per_struk.groupby(minggu)[["ks", "semua"]].sum()
            dua = tiap.rolling(2).sum()
            return (dua["ks"] / dua["semua"]).max()
        rng = np.random.default_rng(43)
        asli = tertinggi_dua_minggu(per_struk["minggu"].to_numpy())
        acak = np.array([tertinggi_dua_minggu(rng.permutation(per_struk["minggu"].to_numpy())) for _ in range(2000)])
        len(per_struk), round(asli * 100, 2), (acak >= asli).mean()
        `,
      ),
      code('text', `(7349, np.float64(25.05), np.float64(0.0105))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Langkahnya satu per satu. `pra` berisi 12 minggu penuh dari 5 Januari sampai 29 Maret. Selisih dua tanggal adalah Timedelta, dan `.dt.days` mengambil banyaknya hari, sehingga dibagi 7 dengan `//` memberi nomor minggu 0 sampai 11. `per_struk` meringkas setiap struk menjadi satu baris, minggunya, gelas kopi susunya, dan semua gelasnya. Satuannya struk, bukan gelas, karena alasan yang sama dengan uji chi-square di sub-bab 4.5.',
      ),
      p(
        '`tertinggi_dua_minggu` menjumlahkan gelas per minggu, menjumlahkan setiap dua minggu berurutan dengan `rolling(2)` dari sub-bab 2.6, lalu mengambil porsi tertingginya. `groupby` di sini menerima array nomor minggu, bukan nama kolom, sehingga array yang sudah diacak bisa langsung dipakai. Setiap pengacakan memindahkan struk ke minggu lain secara acak, dan banyaknya struk per minggu tetap.',
      ),
      p(
        'Dua minggu tertinggi yang asli, 25,05 persen, hanya disamai atau dilampaui di 1,05 persen pengacakan. Bahkan setelah pemilihan dua minggu dihitung, lonjakannya lebih besar dari noise. Tetapi ada satu pemilihan lagi yang belum dihitung. Bu Rina menemukan pola ini di grafik tujuh menu sub-bab 3.6. Bila menu lain yang melonjak, pertanyaannya akan tentang menu itu. Koreksi Bonferroni dari sub-bab 4.5 untuk tujuh menu, 0,0105 dikali 7, menghasilkan sekitar 0,07, di atas 0,05.',
      ),
      p(
        'Jawaban yang jujur untuk pertanyaan kedua, lonjakan porsi kopi susu di akhir Maret cukup besar untuk diperhatikan, tetapi buktinya belum cukup kuat setelah semua pemilihan dihitung, dan penjelasan memborong sebelum harga naik tidak cocok dengan data. Ini open question. Petunjuk berikutnya ada di Coba sendiri.',
      ),

      h2('8. Laporan satu halaman'),
      p(
        'EDA berakhir dengan laporan, dan laporan yang baik memuat semua temuan bab ini, termasuk yang negatif dan yang terbuka. Dimas menyusunnya sebagai tabel, satu baris per temuan, dengan keyakinan yang dinyatakan terang.',
      ),
      table(
        ['Temuan', 'Bukti', 'Keyakinan', 'Langkah berikutnya'],
        [
          [
            'Hari sekitar gajian lebih ramai',
            'Naik 10,94 persen, interval 3,5 sampai 18,8 persen, p-value sekitar 0,003',
            'Kuat',
            'Tambahan pegawai tiga bulan percobaan',
          ],
          [
            'Hujan lebat membuat Bogor lebih sepi',
            'Januari sampai Maret p-value 0,0021. April sampai Juni 0,0342 dengan 9 hari hujan lebat',
            'Kuat di musim hujan, belum cukup di April sampai Juni',
            'Kumpulkan lebih banyak hari hujan lebat di bulan kering',
          ],
          [
            'Porsi kopi susu turun sesudah harga naik',
            '22,53 menjadi 21,06 persen dari gelas, p-value 0,0013, bertahan di satuan struk',
            'Nyata, tetapi kecil dan penyebabnya belum pasti',
            'Bu Rina memutuskan apakah 1,5 poin cukup penting',
          ],
          [
            'Suhu tidak berhubungan dengan ramainya kedai',
            'Korelasi di dalam cabang 0,04 sampai 0,07',
            'Tidak ada bukti pengaruh',
            'Pembelian pendingin ruangan tidak didasarkan pada data ini',
          ],
          [
            'Bogor di atas Bandung di dua minggu Maret',
            'Z-score -1,95 dan -1,76, penjelasan gajian dan hujan ditolak',
            'Noise',
            'Tidak ada',
          ],
          [
            'Porsi kopi susu melonjak di akhir Maret',
            'Permutasi 0,0105, sekitar 0,07 setelah tujuh menu dihitung. Tetap tinggi sesudah harga naik',
            'Open question',
            'Tanyakan ke kepala cabang Bogor dan Depok apa yang terjadi di akhir Maret',
          ],
        ],
      ),
      p(
        'Satu baris sengaja tidak ada. Diskon hari hujan yang direncanakan Bu Rina di sub-bab 3.5 belum dijalankan selama enam bulan ini, sehingga belum ada data untuk menilainya. Laporan menyebutnya sebagai rencana, dengan satu saran dari sub-bab 4.5. Pilih secara acak hari hujan mana yang mendapat diskon, supaya nanti perbandingannya bisa diuji dengan permutation test tanpa campuran pengaruh bulan.',
      ),
      callout(
        'warning',
        'Yang tidak boleh masuk laporan',
        'Kalimat yang lebih yakin dari buktinya, misalnya pelanggan Bogor lebih peka gajian. Pola dari grafik yang belum pernah dihitung. p-value tanpa banyaknya uji yang dijalankan. Dan yang paling sering, membuang temuan yang tidak ada apa-apanya supaya laporan terlihat lebih menarik.',
      ),

      h2('Coba sendiri'),
      p(
        'Open question butuh petunjuk. Hitung gelas kopi susu per cabang di minggu yang berakhir 15 Maret dan 29 Maret. Tebak dulu, apakah lonjakannya merata di ketiga cabang?',
      ),
      code(
        'python',
        `
        ks_cabang = df[df["menu"] == "Kopi susu"].set_index("tanggal").groupby("cabang")["jumlah"].resample("W").sum().unstack("cabang")
        ks_cabang.loc[["2026-03-15", "2026-03-29"]]
        `,
      ),
      code(
        'text',
        `
        cabang      Bandung  Bogor  Depok
        tanggal
        2026-03-15      106     85     55
        2026-03-29      106    137    102
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tidak merata. Bandung tetap 106 gelas, sedangkan Bogor naik 52 dan Depok naik 47. Apa pun yang terjadi di akhir Maret, ia terjadi di Bogor dan Depok, bukan di Bandung. Itulah pertanyaan yang dibawa ke kepala kedua cabang, dan contoh bagaimana EDA yang baik berakhir dengan pertanyaan berikutnya yang lebih tajam.',
      ),

      h2('Rangkuman'),
      ul(
        'EDA dimulai dari pertanyaan yang bisa diperiksa dan keputusan yang bergantung padanya.',
        'Periksa data dulu, walau datanya sudah dikenal.',
        'Ukur dulu seberapa luar biasa sebuah pola dibanding noise, sebelum mencari penjelasannya.',
        'Setiap penjelasan membuat ramalan yang bisa diperiksa, dan penjelasan yang ramalannya gagal ditolak.',
        'Pola yang dipilih karena menonjol harus diuji dengan memasukkan pemilihan itu ke dalam ujinya.',
        'Laporan memuat temuan kuat, temuan negatif, dan open question, masing-masing dengan keyakinannya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Laporan satu halaman Dimas dibacakan di rapat bulan berikutnya. Kepala cabang Bogor kecewa karena minggunya ternyata noise. Baris terakhir memancing diskusi, tetapi tidak ada yang ingat promo atau acara khusus di akhir Maret, dan tidak ada catatan yang bisa diperiksa. Dimas membiarkannya sebagai open question, tidak mengisinya dengan dugaan, dan meminta setiap cabang mulai mencatat promo, acara di sekitar kedai, dan pesanan besar di kolom terpisah, supaya pertanyaan seperti ini bisa dijawab dari data di masa depan.',
      ),
      steps(
        {
          title: 'Ubah kesan menjadi pertanyaan',
          body: 'Tulis pertanyaan yang bisa diperiksa dan keputusan yang bergantung padanya.',
        },
        {
          title: 'Periksa datanya',
          body: 'Ukuran, rentang tanggal, dan angka kunci yang sudah diketahui.',
        },
        {
          title: 'Ukur seberapa luar biasa polanya',
          body: 'Ringkasan, grafik yang menjawab pertanyaan, dan z-score atau permutation test.',
        },
        {
          title: 'Uji setiap penjelasan',
          body: 'Tulis ramalannya, periksa dengan data, dan tolak yang gagal.',
        },
        {
          title: 'Laporkan semuanya',
          body: 'Temuan, bukti, keyakinan, langkah berikutnya. Termasuk yang negatif dan terbuka.',
        },
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`AttributeError: 'Series' object has no attribute 'days'`",
            'Selisih tanggal adalah Series Timedelta. `.days` hanya ada pada satu Timedelta',
            'Lewat accessor, `.dt.days`',
          ],
          [
            "`ConversionError: Failed to convert value(s) to axis units: '2026-04-01'`",
            '`axvline` diberi teks di sumbu yang berisi tanggal',
            '`pd.Timestamp("2026-04-01")`',
          ],
          [
            'Tidak ada error, penjelasan terdengar meyakinkan',
            'Penjelasan dibuat sesudah melihat pola dan belum pernah diuji',
            'Tulis ramalannya dan periksa, seperti hari gajian di bagian 4',
          ],
          [
            'Tidak ada error, p-value sangat kecil untuk pola yang dipilih dari grafik',
            'Pemilihan pola tidak ikut dihitung',
            'Masukkan pemilihan ke dalam uji, lalu koreksi untuk banyaknya pilihan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mencari penjelasan untuk setiap pola di grafik',
            'Setiap pola terasa punya cerita',
            'Dua minggu Bogor di atas Bandung sesuai dengan noise',
          ],
          [
            'Membandingkan dua angka kelompok tanpa interval',
            '18 persen jelas dua kali 8,6 persen',
            'Interval selisihnya -4,3 sampai 23,3 poin, memuat nol',
          ],
          [
            'Menguji pola yang paling menonjol seolah dipilih sebelumnya',
            'Ujinya dihitung dengan benar',
            'p-value terlalu kecil karena pemilihannya tidak dihitung',
          ],
          [
            'Membuang temuan negatif dan terbuka dari laporan',
            'Laporan terlihat lebih rapi',
            'Pembaca mengulang pemeriksaan yang sama, atau mengambil keputusan dari cerita yang sudah ditolak',
          ],
        ],
      ),

      references(
        {
          label: 'numpy.where',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.where.html',
          source: 'NumPy',
        },
        {
          label: 'pandas.Series.dt.days',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.dt.days.html',
          source: 'pandas',
        },
        {
          label: 'pandas.DataFrame.rolling',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.rolling.html',
          source: 'pandas',
        },
        {
          label: 'matplotlib.axes.Axes.axhline',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.axhline.html',
          source: 'matplotlib',
        },
        {
          label: 'matplotlib.axes.Axes.axvline',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.axvline.html',
          source: 'matplotlib',
        },
        {
          label: 'matplotlib.axes.Axes.text',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.text.html',
          source: 'matplotlib',
        },
        {
          label: 'scipy.stats.norm',
          href: 'https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.norm.html',
          source: 'SciPy',
          note: 'Method sf untuk peluang di ekor sebaran lonceng',
        },
      ),
    ],
  ),
];
