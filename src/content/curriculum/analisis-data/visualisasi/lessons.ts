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
 * Analisis dan Visualisasi Data — Chapter 3, charts with matplotlib.
 *
 * Every chart is a PNG drawn by a real Jupyter kernel (matplotlib 3.11.2, inline backend) and
 * copied byte for byte to public/images/data-science/visualisasi/ (ADR-0011). Multi-series charts
 * use matplotlib's own `petroff8` style, chosen with the dataviz skill's palette validator: the
 * default `tab10` fails colour-vision separation for three series (planning.md, K17).
 *
 * Cases kasus/a3-*.py, outputs keluaran/a3-*.txt and keluaran/a3-*.png.
 */

export const lessons: LessonDraft[] = [
  written(
    'figure-dan-axes',
    'Figure dan Axes',
    14,
    'Grafik pertama dengan matplotlib, dari Figure dan Axes, judul dan label bersatuan, angka sumbu dalam juta alih-alih 1e8, gaya warna yang aman untuk buta warna, teks yang tercetak di bawah sel, sampai menyimpan grafik ke file tanpa mendapat gambar kosong.',
    [
      p(
        'Di rapat bulanan, Dimas menampilkan tabel omzet per cabang dari sub-bab 2.1 di layar proyektor. Bu Rina menyipitkan mata membaca angka sembilan digit, dan kepala cabang Depok bertanya, "Jadi kita paling kecil? Seberapa jauh?" Tabel menjawab pertanyaan berapa persisnya. Untuk pertanyaan siapa yang lebih besar dan seberapa jauh, mata manusia jauh lebih cepat membaca panjang batang daripada membandingkan angka.',
      ),
      p(
        'Bab ini menggambar temuan Bab 2 dengan matplotlib, library grafik yang paling banyak dipakai di Python, dan sudah terpasang sejak sub-bab 1.2 kategori Python untuk Data. Sub-bab pertama ini membuat satu grafik batang sampai layak ditampilkan di rapat, dan memperkenalkan dua benda yang ada di balik setiap grafik matplotlib, Figure dan Axes.',
      ),

      terms(
        {
          term: 'matplotlib',
          meaning:
            'Library untuk membuat grafik di Python. Versi yang dipakai di materi ini 3.11.2. Bagian yang paling sering dipakai di-import sebagai `import matplotlib.pyplot as plt`, dengan alias `plt` yang dipakai dokumentasinya sendiri.',
        },
        {
          term: 'Figure',
          meaning:
            'Seluruh kanvas sebuah grafik, termasuk tepinya. Satu Figure bisa berisi satu atau beberapa grafik. Biasanya disimpan dengan nama `fig`.',
        },
        {
          term: 'Axes',
          meaning:
            'Satu bidang grafik di dalam Figure, lengkap dengan sumbu, judul, dan isinya. Bukan bentuk jamak dari axis. Satu Axes punya dua axis, sumbu x dan sumbu y. Biasanya disimpan dengan nama `ax`, dan hampir semua perintah menggambar adalah method-nya, seperti `ax.bar`.',
        },
        {
          term: 'plt.subplots',
          meaning:
            'Fungsi yang membuat satu Figure beserta Axes di dalamnya sekaligus, ditulis `fig, ax = plt.subplots()`. Dengan argumen baris dan kolom, ia membuat beberapa Axes, seperti di sub-bab 3.6.',
        },
        {
          term: 'gaya',
          meaning:
            'Kumpulan pengaturan tampilan bawaan matplotlib, istilah Inggrisnya style sheet, dipasang dengan `plt.style.use("nama")`. Gaya `petroff8` yang dipakai bab ini hanya mengubah urutan warna, dan dipilih karena warnanya bisa dibedakan oleh pembaca buta warna, seperti dibuktikan di sub-bab 3.7.',
        },
        {
          term: 'savefig',
          meaning:
            'Method Figure untuk menyimpan grafik ke file, misalnya PNG untuk slide. `dpi` mengatur ketajamannya dalam titik per inci, dan `bbox_inches="tight"` memangkas tepi kosong.',
        },
      ),

      h2('1. Grafik pertama'),
      code(
        'python',
        `
        import matplotlib.pyplot as plt
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        per_cabang = df.groupby("cabang")["total"].sum()
        fig, ax = plt.subplots()
        ax.bar(per_cabang.index, per_cabang.values)
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-1-grafik-pertama.png',
        'Grafik batang biru polos berisi tiga batang untuk Bandung, Bogor, dan Depok, tanpa judul dan tanpa label sumbu. Sumbu tegak bertuliskan 0.0 sampai 2.0 dengan tulisan 1e8 kecil di pojok kiri atas, dan batang Bandung paling tinggi.',
        547,
        428,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2 dengan warna bawaan',
      ),
      p(
        '`plt.subplots()` membuat kanvas kosong, dan `ax.bar` menggambar satu batang untuk setiap pasangan nama cabang dan omzetnya. Hasil `groupby` dari sub-bab 2.1 langsung dipakai, `.index` untuk nama di bawah batang dan `.values` untuk tingginya. Bandung terlihat paling tinggi, Depok paling pendek, dan jawaban untuk kepala cabang Depok sudah terlihat sekilas.',
      ),
      p(
        'Grafik ini belum layak ditampilkan. Tidak ada judul, tidak ada keterangan apa yang diukur, dan angka sumbunya 0.0 sampai 2.0. Tulisan kecil `1e8` di pojok kiri atas artinya semua angka di sumbu itu dikali 10 pangkat 8, sehingga 2.0 berarti 200 juta. matplotlib melakukannya otomatis untuk angka besar, dan hampir tidak ada peserta rapat yang membacanya dengan benar.',
      ),
      p(
        'Di bawah sel, sebelum grafiknya, JupyterLab juga mencetak teks `<BarContainer object of 3 artists>`. Itu nilai kembalian `ax.bar`, yaitu kumpulan tiga batang yang baru digambar, dan ditampilkan karena baris itu adalah baris terakhir sel, seperti nilai apa pun di baris terakhir. Teks ini tidak berbahaya. Bagian 3 memperlihatkan cara menyembunyikannya.',
      ),

      h2('2. Figure dan Axes'),
      code('python', `type(fig), type(ax)`),
      code('text', `(matplotlib.figure.Figure, matplotlib.axes._axes.Axes)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`plt.subplots()` mengembalikan dua benda, dan `fig, ax = ...` menangkap keduanya dengan dua nama sekaligus, seperti `nomor, nama` di perulangan `enumerate` sub-bab 2.6 kategori Python untuk Data. `fig` adalah kanvasnya, Figure, yang mengurus ukuran dan penyimpanan. `ax` adalah bidang grafiknya, Axes, yang mengurus isi, judul, dan sumbu. Panduan matplotlib membedakan dua cara memakainya. Cara eksplisit memanggil method `ax` dan `fig` seperti di sini, sedangkan cara implisit memanggil fungsi `plt` seperti `plt.bar` dan membiarkan matplotlib menebak grafik mana yang sedang aktif. Materi ini memakai cara eksplisit, karena saat satu Figure berisi beberapa grafik di sub-bab 3.6, tidak ada yang perlu ditebak.',
      ),

      h2('3. Grafik yang bisa dibaca di rapat'),
      code(
        'python',
        `
        plt.style.use("petroff8")
        juta = per_cabang / 1_000_000
        fig, ax = plt.subplots()
        ax.bar(juta.index, juta.values)
        ax.set_title("Omzet Januari sampai Juni 2026 per cabang")
        ax.set_xlabel("Cabang")
        ax.set_ylabel("Omzet (juta rupiah)")
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-1-omzet-cabang.png',
        'Grafik batang biru berjudul Omzet Januari sampai Juni 2026 per cabang. Sumbu tegak berlabel Omzet juta rupiah dari 0 sampai 200, sumbu datar berlabel Cabang. Bandung sekitar 214, Bogor sekitar 191, dan Depok sekitar 151 juta rupiah.',
        572,
        454,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2 dengan gaya petroff8',
      ),
      p(
        'Tiga perubahan membuat grafik ini layak ditampilkan. Pertama, omzet dibagi satu juta sebelum digambar, dan satuannya ditulis di label sumbu, sehingga angka 200 dibaca langsung sebagai 200 juta rupiah, tanpa `1e8`. Garis bawah di `1_000_000` hanya pemisah ribuan untuk mata, seperti di sub-bab 2.1 kategori Python untuk Data. Kedua, judul menyebut apa yang diukur dan periodenya. Ketiga, setiap sumbu punya label.',
      ),
      p(
        'Warnanya juga sedikit berbeda dari grafik pertama, karena `plt.style.use("petroff8")` memasang urutan warna lain. Untuk satu seri data seperti ini, satu warna untuk semua batang memang yang benar, karena ketiga batang mengukur hal yang sama. Gaya ini baru terasa gunanya saat satu grafik berisi tiga cabang dengan tiga warna di sub-bab berikutnya. Pasang sekali di awal notebook, dan semua grafik sesudahnya memakainya.',
      ),
      p(
        'Sel ini mencetak `Text(0, 0.5, \'Omzet (juta rupiah)\')` di atas grafiknya, nilai kembalian baris terakhirnya, `ax.set_ylabel`. Akhiri baris terakhir dengan titik koma, misalnya `ax.set_ylabel("Omzet (juta rupiah)");`, dan JupyterLab hanya menampilkan grafiknya. Titik koma ini kebiasaan IPython, bukan aturan Python biasa.',
      ),

      h2('4. Menyimpan grafik ke file'),
      code(
        'python',
        `
        fig.savefig("omzet-cabang.png", dpi=150, bbox_inches="tight")
        `,
      ),
      p(
        'Untuk slide rapat, grafik perlu menjadi file. `fig.savefig` menyimpan Figure yang dipegang `fig` ke folder notebook. `dpi=150` membuatnya lebih tajam dari tampilan di layar, dan `bbox_inches="tight"` memangkas tepi kosong. Hasilnya, dibuka dengan Pillow, berukuran 856 kali 680 piksel dan 27.038 byte.',
      ),
      p(
        'Sekarang jebakan yang paling sering. Dimas menyimpan dari sel berikutnya dengan cara implisit, `plt.savefig("kosong.png")`. Tidak ada error. File `kosong.png` berukuran 640 kali 480 piksel dan hanya 2.397 byte, kanvas putih tanpa isi. Di akhir setiap sel, JupyterLab menampilkan grafik lalu menutupnya, sehingga di sel berikutnya tidak ada grafik yang aktif, dan `plt.savefig` menyimpan Figure baru yang kosong. `fig.savefig` tidak terkena masalah ini, karena ia menyebut Figure-nya dengan nama. Inilah alasan kedua memakai cara eksplisit.',
      ),

      h2('Coba sendiri'),
      p(
        'Nama cabang yang panjang lebih mudah dibaca di batang mendatar. Ganti `ax.bar` dengan `ax.barh`, sumbunya ikut bertukar, jadi labelnya cukup satu, `ax.set_xlabel("Omzet (juta rupiah)")`. Tebak dulu, di mana Bandung akan berada?',
      ),
      image(
        '/images/data-science/visualisasi/3-1-omzet-mendatar.png',
        'Grafik batang mendatar biru dengan tiga batang. Dari bawah ke atas Bandung paling panjang, Bogor, lalu Depok paling pendek. Sumbu datar berlabel Omzet juta rupiah dari 0 sampai 200.',
        589,
        454,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Bandung di bawah, padahal ia pertama di data. `barh` menggambar nilai pertama di posisi terbawah, sehingga urutan bacaan dari atas ke bawah terbalik. Sub-bab 3.3 memperlihatkan cara mengurutkan batang supaya yang terbesar di atas.',
      ),

      h2('Rangkuman'),
      ul(
        '`fig, ax = plt.subplots()` membuat kanvas, Figure, dan bidang grafik, Axes. Perintah menggambar adalah method `ax`.',
        'Grafik yang layak ditampilkan punya judul berisi apa dan periodenya, label di setiap sumbu, dan satuan yang terbaca.',
        'Bagi angka besar dengan satu juta dan tulis satuannya di label, alih-alih membiarkan `1e8` di pojok sumbu.',
        '`plt.style.use("petroff8")` sekali di awal notebook memasang urutan warna yang aman untuk buta warna.',
        'Titik koma di akhir baris terakhir menyembunyikan teks seperti `Text(...)`.',
        'Simpan dengan `fig.savefig`. `plt.savefig` di sel lain menyimpan gambar kosong tanpa error.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rapat bulan berikutnya, Dimas membawa tiga file PNG, bukan tabel. Kepala cabang Depok tidak lagi bertanya seberapa jauh, karena batangnya menjawab sendiri, dan pertanyaannya berganti menjadi pertanyaan yang lebih berguna, kenapa. Dimas menyusun satu daftar periksa yang ia jalankan sebelum menyimpan grafik apa pun.',
      ),
      table(
        ['Pertanyaan', 'Grafik pertama', 'Grafik akhir'],
        [
          [
            'Apakah judulnya menyebut apa dan kapan?',
            'Tidak ada judul',
            'Omzet Januari sampai Juni 2026 per cabang',
          ],
          [
            'Apakah setiap sumbu punya label dan satuan?',
            'Tidak',
            'Cabang, dan omzet dalam juta rupiah',
          ],
          ['Apakah angka sumbu terbaca tanpa menghitung?', '`1e8`', '0 sampai 200'],
          ['Apakah warnanya punya arti?', 'Satu warna untuk satu seri', 'Sama'],
          ['Apakah disimpan dari Figure yang benar?', 'Belum disimpan', '`fig.savefig`'],
        ],
      ),
      steps(
        {
          title: 'Mulai dengan plt.subplots',
          body: 'Selalu `fig, ax = plt.subplots()`, supaya grafik dan kanvasnya punya nama.',
        },
        {
          title: 'Ubah satuan sebelum menggambar',
          body: 'Juta, ribu, atau persen, dan tulis satuannya di label.',
        },
        {
          title: 'Tulis judul dan kedua label',
          body: 'Judul menyebut apa dan periodenya.',
        },
        {
          title: 'Simpan dengan fig.savefig',
          body: '`dpi=150` dan `bbox_inches="tight"` untuk slide.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `ax.title("Omzet")`),
      code(
        'text',
        `
        TypeError: 'Text' object is not callable
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, matplotlib 3.11.2' },
      ),
      p(
        'Di cara implisit, judul ditulis `plt.title("...")`, dan kebiasaan itu terbawa ke `ax`. Di Axes, `ax.title` bukan fungsi, melainkan objek teks judul itu sendiri, dan objek teks tidak bisa dipanggil. Method-nya bernama `ax.set_title`. Pola yang sama berlaku untuk label, `plt.xlabel` di cara implisit dan `ax.set_xlabel` di cara eksplisit.',
      ),
      code('python', `fig, ax = plt.subplot()`),
      code(
        'text',
        `
        TypeError: cannot unpack non-iterable Axes object
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Satu huruf s yang hilang. `plt.subplot`, tanpa s, hanya mengembalikan satu Axes, dan satu benda tidak bisa dibongkar ke dua nama. Yang dimaksud adalah `plt.subplots`, dengan s, yang mengembalikan Figure dan Axes.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: 'Text' object is not callable`",
            '`ax.title(...)` alih-alih `ax.set_title(...)`',
            'Pakai method `set_`',
          ],
          [
            '`TypeError: cannot unpack non-iterable Axes object`',
            '`plt.subplot` tanpa s',
            '`fig, ax = plt.subplots()`',
          ],
          [
            'Tidak ada error, file PNG kosong',
            '`plt.savefig` di sel yang berbeda dengan grafiknya',
            '`fig.savefig`',
          ],
          [
            'Tidak ada error, sumbu bertuliskan `1e8`',
            'Angka terlalu besar untuk sumbu',
            'Bagi dengan satu juta dan tulis satuannya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Grafik tanpa judul dan label',
            'Pembuatnya tahu isinya',
            'Penonton rapat tidak tahu apa yang diukur dan dalam satuan apa',
          ],
          [
            'Membiarkan `1e8` di sumbu',
            'Angkanya benar',
            'Hampir tidak ada yang membacanya sebagai ratusan juta',
          ],
          [
            'Memberi warna berbeda untuk setiap batang satu seri',
            'Terlihat lebih menarik',
            'Warna mengisyaratkan perbedaan jenis yang tidak ada',
          ],
          [
            '`plt.savefig` di sel berikutnya',
            'Grafiknya baru saja tampil',
            'Grafik sudah ditutup, yang tersimpan kanvas kosong',
          ],
          [
            'Mencampur `plt.` dan `ax.` di satu grafik',
            'Keduanya bekerja',
            'Begitu ada dua grafik, `plt.` mengenai grafik yang tidak dimaksud',
          ],
        ],
      ),
      callout(
        'info',
        'Grafik di materi ini',
        'Setiap gambar grafik di bab ini adalah keluaran asli kernel Jupyter dari kode di atasnya, disalin tanpa diubah. Latar putihnya juga keluaran asli, sama dengan yang muncul di JupyterLab-mu, walau situs ini sedang memakai tema gelap. Angka persisnya selalu ada di tabel keluaran yang menyertainya.',
      ),

      references(
        {
          label: 'Quick start guide',
          href: 'https://matplotlib.org/stable/users/explain/quick_start.html',
          source: 'matplotlib',
          note: 'Bagian-bagian Figure dan Axes',
        },
        {
          label: 'Matplotlib Application Interfaces (APIs)',
          href: 'https://matplotlib.org/stable/users/explain/figure/api_interfaces.html',
          source: 'matplotlib',
          note: 'Cara eksplisit Axes dan cara implisit pyplot',
        },
        {
          label: 'matplotlib.pyplot.subplots',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.subplots.html',
          source: 'matplotlib',
        },
        {
          label: 'matplotlib.axes.Axes.bar',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.bar.html',
          source: 'matplotlib',
        },
        {
          label: 'matplotlib.figure.Figure.savefig',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.figure.Figure.savefig.html',
          source: 'matplotlib',
          note: 'Argumen dpi dan bbox_inches',
        },
        {
          label: 'Style sheets reference',
          href: 'https://matplotlib.org/stable/gallery/style_sheets/style_sheets_reference.html',
          source: 'matplotlib',
          note: 'Gaya petroff8',
        },
      ),
    ],
  ),
  written(
    'grafik-garis',
    'Grafik Garis untuk Tren',
    14,
    'Menggambar tren dengan ax.plot, dari minggu tidak penuh yang membuat grafik terjun di ujungnya, sumbu yang dimulai dari nol, moving average di atas data harian, sampai satu garis per cabang dengan legenda dan warna yang tetap per cabang.',
    [
      p(
        'Pertanyaan pertama Bu Rina di sub-bab 2.6 adalah apakah Kopi Pagi tumbuh. Jawabannya sudah ada dalam angka, dari 16,9 juta di minggu penuh pertama menjadi 25,5 juta di minggu penuh terakhir. Tetapi dua angka hanya memperlihatkan awal dan akhir. Apakah pertumbuhannya mulus, melompat sekali, atau naik turun? Pertanyaan tentang bentuk perubahan dari waktu ke waktu dijawab paling cepat oleh grafik garis.',
      ),
      p(
        'Sub-bab ini menggambar tiga grafik garis dari tabel di sub-bab 2.6, omzet mingguan, omzet harian dengan moving average-nya, dan omzet per cabang. Grafik pertama sengaja dibuat dari data yang belum disaring, karena kesalahan yang terlihat di grafik jauh lebih meyakinkan daripada peringatan di teks.',
      ),

      terms(
        {
          term: 'grafik garis',
          meaning:
            'Grafik yang menghubungkan titik-titik data berurutan dengan garis, istilah Inggrisnya line chart. Cocok untuk perubahan dari waktu ke waktu, karena garisnya menyiratkan urutan dan kesinambungan.',
        },
        {
          term: 'ax.plot',
          meaning:
            'Method Axes untuk menggambar garis, ditulis `ax.plot(x, y)`. Argumen pertama posisi di sumbu datar, kedua di sumbu tegak. matplotlib mengenali tanggal di sumbu datar dan menuliskannya sebagai tanggal.',
        },
        {
          term: 'marker',
          meaning:
            'Tanda di setiap titik data, misalnya `marker="o"` untuk bulatan. Berguna bila titiknya sedikit, karena pembaca bisa melihat di mana data benar-benar ada di antara garis.',
        },
        {
          term: 'legenda',
          meaning:
            'Kotak keterangan yang memasangkan warna garis dengan namanya, istilah Inggrisnya legend. `ax.legend()` membuatnya dari argumen `label` setiap garis.',
        },
        {
          term: 'set_ylim',
          meaning:
            'Method Axes untuk mengatur batas sumbu tegak. `ax.set_ylim(bottom=0)` membuat sumbu dimulai dari nol, dan batas atasnya tetap ditentukan matplotlib.',
        },
      ),

      h2('1. Garis yang terjun di ujungnya'),
      code(
        'python',
        `
        import matplotlib.pyplot as plt
        import pandas as pd
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        harian = df.set_index("tanggal")["total"].resample("D").sum() / 1_000_000
        mingguan = harian.resample("W").agg(["sum", "size"])
        fig, ax = plt.subplots()
        ax.plot(mingguan.index, mingguan["sum"])
        ax.set_title("Omzet mingguan, Januari sampai Juni 2026")
        ax.set_ylabel("Omzet (juta rupiah)");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-2-mingguan-mentah.png',
        'Grafik garis omzet mingguan Januari sampai Juni 2026. Garis mulai rendah sekitar 10,7 juta, melompat ke sekitar 17 juta, naik bertahap ke sekitar 25 juta di bulan Mei dan Juni, lalu terjun tajam ke sekitar 5 juta di titik terakhir awal Juli. Sumbu tegak dimulai dari sekitar 5.',
        563,
        434,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Omzet harian dibagi satu juta sebelum diringkas, seperti sub-bab 3.1, lalu `resample("W")` dari sub-bab 2.6 menjumlahkannya per minggu bersama banyaknya hari. `ax.plot` menghubungkan 27 titik mingguan dengan garis, dan matplotlib menulis tanggal di sumbu datar sebagai bulan.',
      ),
      p(
        'Lihat ujung kanannya. Garis terjun dari sekitar 25 juta ke 5 juta, dan siapa pun yang melihat grafik ini akan bertanya apa yang terjadi di akhir Juni. Jawabannya, tidak ada. Sub-bab 2.6 sudah memperlihatkan bahwa minggu terakhir hanya berisi 2 hari, dan minggu pertama hanya 4 hari, sehingga titik pertama juga terlalu rendah. Di tabel, minggu yang tidak penuh hanya dua baris di antara 27. Di grafik, ia menjadi bagian yang paling mencolok.',
      ),

      h2('2. Hanya minggu penuh, dan sumbu dari nol'),
      code(
        'python',
        `
        penuh = mingguan[mingguan["size"] == 7]
        fig, ax = plt.subplots()
        ax.plot(penuh.index, penuh["sum"], marker="o")
        ax.set_title("Omzet per minggu penuh, Januari sampai Juni 2026")
        ax.set_ylabel("Omzet (juta rupiah)")
        ax.set_ylim(bottom=0);
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-2-mingguan-penuh.png',
        'Grafik garis dengan titik bulat untuk 25 minggu penuh. Sumbu tegak dari 0 sampai sekitar 27 juta rupiah. Omzet bergerak datar sekitar 17 sampai 19 juta di Januari sampai Maret, naik ke sekitar 23 juta di akhir Maret, lalu sekitar 22 sampai 26 juta sampai akhir Juni.',
        578,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Setelah minggu yang tidak penuh dibuang, garisnya bercerita lain. `len(penuh), penuh["sum"].min().round(2), penuh["sum"].max().round(2)` menghasilkan `(25, np.float64(16.75), np.float64(26.39))`, sehingga 25 minggu bergerak antara 16,75 dan 26,39 juta. Tidak ada kejatuhan. Yang terlihat adalah Januari sampai Maret yang datar, lompatan di akhir Maret, lalu periode yang lebih tinggi dan lebih bergejolak di April sampai Juni. Satu lompatan itu tidak terlihat dari angka awal dan akhir saja.',
      ),
      p(
        '`marker="o"` menandai setiap minggu, sehingga terlihat bahwa garis ini dibuat dari 25 titik, bukan pengamatan terus-menerus. `ax.set_ylim(bottom=0)` membuat sumbu dimulai dari nol. Untuk grafik garis, nol tidak selalu wajib, karena yang dibaca adalah bentuk perubahan, bukan panjang. Di sini nol dipilih supaya besar pertumbuhan terbaca jujur, sekitar setengah dari omzet awal. Tanpa nol, matplotlib memulai sumbu dari sekitar 16, dan kenaikan yang sama terlihat seperti berlipat. Sub-bab 3.7 membahas kapan nol wajib.',
      ),

      h2('3. Data harian dan moving average'),
      code(
        'python',
        `
        fig, ax = plt.subplots()
        ax.plot(harian.index, harian.values, linewidth=1, alpha=0.4, label="Harian")
        ax.plot(harian.index, harian.rolling(7).mean(), linewidth=2, label="Rata-rata 7 hari")
        ax.set_title("Omzet harian dan rata-rata 7 hari")
        ax.set_ylabel("Omzet (juta rupiah)")
        ax.set_ylim(bottom=0)
        ax.legend();
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-2-harian-rata7.png',
        'Grafik dua garis. Garis biru tipis dan pucat adalah omzet harian yang naik turun tajam antara sekitar 1,6 dan 4,7 juta. Garis oranye tebal adalah rata-rata 7 hari yang naik halus dari sekitar 2,3 juta di Januari ke sekitar 3,6 juta di akhir Juni. Legenda di kiri atas.',
        564,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Dua garis di satu Axes, dua kali `ax.plot`. Garis harian dibuat tipis dengan `linewidth=1` dan pucat dengan `alpha=0.4`, angka antara 0 sampai 1 yang mengatur ketidaktransparanan, sehingga ia menjadi latar. Garis rata-rata 7 hari dari sub-bab 2.6 dibuat tebal sebagai pesan utama. Inilah bentuk penekanan, satu garis menyampaikan cerita, garis lain memberi konteks.',
      ),
      p(
        'Setiap `ax.plot` diberi `label`, dan `ax.legend()` menyusun kotak keterangan dari label-label itu. Warnanya biru lalu oranye, dua warna pertama gaya `petroff8`, diberikan matplotlib berurutan untuk setiap garis baru. Omzet harian bisa berubah sampai 1,6 juta rupiah dari satu hari ke hari berikutnya, terutama karena akhir pekan, sedangkan rata-ratanya naik dengan tenang. Data harian yang digambar sendirian akan membuat pembaca sibuk dengan gerigi dan kehilangan trennya.',
      ),

      h2('4. Satu garis per cabang'),
      code(
        'python',
        `
        per_cabang = df.set_index("tanggal").groupby("cabang")["total"].resample("W").sum().unstack("cabang") / 1_000_000
        per_cabang = per_cabang.loc[penuh.index]
        per_cabang.shape, per_cabang.columns.tolist()
        `,
      ),
      code('text', `((25, 3), ['Bandung', 'Bogor', 'Depok'])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Inilah tabel lebar yang dijanjikan di Coba sendiri sub-bab 2.6. `groupby("cabang")` lalu `resample("W")` meringkas per cabang per minggu, `unstack("cabang")` memindahkan cabang menjadi kolom, dan `.loc[penuh.index]` hanya menyimpan 25 minggu penuh, memakai index dari bagian 2. Hasilnya 25 baris dan tiga kolom, satu kolom per cabang.',
      ),
      code(
        'python',
        `
        fig, ax = plt.subplots()
        for cabang in per_cabang.columns:
            ax.plot(per_cabang.index, per_cabang[cabang], label=cabang)
        ax.set_title("Omzet per minggu penuh per cabang")
        ax.set_ylabel("Omzet (juta rupiah)")
        ax.set_ylim(bottom=0)
        ax.legend(title="Cabang");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-2-per-cabang.png',
        'Grafik tiga garis omzet per minggu penuh. Bandung biru paling atas, naik dari sekitar 6 ke sekitar 10 juta. Bogor oranye di tengah, dari sekitar 6 ke sekitar 9 juta, sempat sedikit di atas Bandung di awal Maret dan di akhir Maret. Depok merah paling bawah, dari sekitar 4,5 ke sekitar 7 juta. Legenda berjudul Cabang di kiri atas.',
        578,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Perulangan dari sub-bab 2.6 kategori Python untuk Data menggambar satu garis per kolom, dengan nama cabang sebagai label. Ketiga cabang tumbuh, Bandung hampir selalu teratas, dan Depok terbawah di setiap minggu. Grafik ini juga memperlihatkan hal yang tidak terlihat di tabel kuartal sub-bab 2.5. Bogor sempat melampaui Bandung di dua minggu, yang berakhir 1 Maret, 6,90 dibanding 6,44 juta, dan yang berakhir 29 Maret, 8,36 dibanding 8,04 juta. Seminggu sesudah yang kedua keduanya hampir sama, lalu Bogor tertinggal.',
      ),
      p(
        'Perhatikan warnanya. Bandung biru, Bogor oranye, Depok merah, tiga warna pertama `petroff8`, dan urutannya mengikuti urutan kolom, yang mengikuti abjad nama cabang. Selama urutan kolom sama, setiap cabang akan mendapat warna yang sama di setiap grafik bab ini. Warna mengikuti cabangnya, bukan peringkatnya, sehingga pembaca yang sudah belajar Depok merah tidak perlu belajar ulang di grafik berikutnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Gambar ketiga kolom sekaligus tanpa perulangan, `ax.plot(per_cabang.index, per_cabang)`, lalu panggil `ax.legend()`. Tebak dulu apa isi legendanya.',
      ),
      code(
        'text',
        `
        /tmp/ipykernel_7/3405593083.py:3: UserWarning: No artists with labels found to put in legend.  Note that artists whose label start with an underscore are ignored when legend() is called with no argument.
        `,
        {
          caption:
            'Baris pertama peringatan asli dari kernel Jupyter. Awalnya nama file sementara milik kernel, berbeda di setiap komputer',
        },
      ),
      p(
        'Tiga garis tergambar dengan tiga warna, tetapi legenda kosong dan matplotlib memperingatkan bahwa tidak ada garis yang punya label. `ax.plot` dengan DataFrame menggambar satu garis per kolom, tetapi nama kolomnya tidak otomatis menjadi label. Grafik tiga warna tanpa keterangan memaksa pembaca menebak, dan itu sebabnya bagian 4 memakai perulangan dengan `label=cabang`.',
      ),

      h2('Rangkuman'),
      ul(
        '`ax.plot(x, y)` menggambar garis, dan tanggal di sumbu datar ditulis sebagai tanggal.',
        'Periode yang tidak penuh terlihat sebagai lompatan atau kejatuhan di ujung garis. Saring dulu dengan kolom `size` dari sub-bab 2.6.',
        '`marker="o"` memperlihatkan di mana titik data sebenarnya berada.',
        'Data harian dibuat tipis dan pucat, moving average dibuat tebal. Satu garis membawa pesan, garis lain konteks.',
        'Setiap garis diberi `label`, lalu `ax.legend()`. DataFrame yang digambar langsung tidak punya label.',
        'Warna mengikuti entitas. Urutan kolom yang tetap memberi setiap cabang warna yang tetap.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Grafik per cabang menjadi slide pembuka rapat. Kepala cabang Bogor langsung menunjuk dua titik di awal dan akhir Maret, dua minggu saat Bogor melampaui Bandung, dan bertanya apa yang terjadi. Dimas belum tahu jawabannya, dan itu justru hasil yang baik. Grafik yang baik menghasilkan pertanyaan yang tepat, dan pertanyaan ini dibawa ke bab statistika.',
      ),
      steps(
        {
          title: 'Ringkas ke periode yang penuh',
          body: 'Minggu atau bulan dengan banyaknya hari yang lengkap. Periode yang tidak penuh disaring atau ditandai dengan jelas.',
        },
        {
          title: 'Pilih apa yang menjadi pesan',
          body: 'Satu garis tebal untuk pesan utama, garis tipis dan pucat untuk konteks.',
        },
        {
          title: 'Beri label setiap garis dan tampilkan legenda',
          body: 'Untuk dua garis atau lebih, legenda wajib ada.',
        },
        {
          title: 'Jaga urutan kolom',
          body: 'Supaya setiap cabang punya warna yang sama di semua grafik.',
        },
      ),

      h2('Saat error-nya muncul'),
      p(
        'Grafik garis jarang berhenti dengan error. Masalahnya hampir selalu grafik yang tergambar dengan salah, dan dua yang paling sering terlihat seperti ini.',
      ),
      code(
        'python',
        `
        fig, ax = plt.subplots()
        ax.plot(mingguan["sum"], mingguan.index)
        ax.set_title("Sumbu tertukar");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-2-sumbu-tertukar.png',
        'Grafik garis berjudul Sumbu tertukar dengan tanggal Januari sampai Juli di sumbu tegak dan omzet 5 sampai 26 di sumbu datar. Garis berkelok naik ke atas lalu di ujung atas berbelok tajam ke kiri.',
        584,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Urutan argumen tertukar, sehingga omzet di sumbu datar dan tanggal di sumbu tegak. Tidak ada error, karena matplotlib menerima keduanya. Ingat urutannya dengan membaca `ax.plot(x, y)` sebagai apa di bawah, lalu apa di samping. Waktu hampir selalu di bawah.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`UserWarning: No artists with labels found to put in legend`',
            'Garis tidak diberi `label`',
            '`label=` di setiap `ax.plot`',
          ],
          [
            'Tidak ada error, garis terjun di ujung',
            'Periode terakhir tidak penuh',
            'Saring dengan `size`',
          ],
          [
            'Tidak ada error, tanggal di sumbu tegak',
            'Argumen `x` dan `y` tertukar',
            '`ax.plot(waktu, nilai)`',
          ],
          [
            'Tidak ada error, garis harian penuh gerigi',
            'Data harian tanpa penghalusan',
            'Tambahkan moving average',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menggambar semua minggu dari `resample`',
            'Datanya lengkap',
            'Minggu yang tidak penuh menjadi kejatuhan palsu di ujung grafik',
          ],
          ['Menggambar data harian sendirian', 'Paling rinci', 'Gerigi akhir pekan menutupi tren'],
          [
            'Banyak garis tanpa legenda',
            'Warnanya berbeda-beda',
            'Pembaca harus menebak garis mana milik siapa',
          ],
          [
            'Warna ditentukan oleh peringkat, misalnya terbesar selalu biru',
            'Terlihat teratur',
            'Begitu peringkat berubah, warna setiap cabang ikut berubah',
          ],
          [
            'Membiarkan matplotlib memilih batas sumbu',
            'Otomatis',
            'Sumbu dimulai dari angka terkecil, dan perubahan kecil terlihat besar',
          ],
        ],
      ),
      callout(
        'tip',
        'Lihat grafiknya sebelum menyimpulkan',
        'Kejatuhan di grafik pertama bab ini bukan kesalahan kode. Kodenya benar, datanya benar, dan grafiknya menggambar dengan setia apa yang diberikan. Kesalahannya ada pada apa yang diberikan. Setiap kali grafik memperlihatkan sesuatu yang dramatis di ujungnya, periksa dulu apakah periode di ujung itu lengkap.',
      ),

      references(
        {
          label: 'matplotlib.axes.Axes.plot',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.plot.html',
          source: 'matplotlib',
          note: 'Argumen marker, linewidth, alpha, dan label',
        },
        {
          label: 'matplotlib.axes.Axes.legend',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.legend.html',
          source: 'matplotlib',
        },
        {
          label: 'matplotlib.axes.Axes.set_ylim',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.set_ylim.html',
          source: 'matplotlib',
        },
      ),
    ],
  ),
  written(
    'grafik-batang',
    'Grafik Batang untuk Perbandingan',
    14,
    'Membandingkan kategori dengan batang, dari label yang bertumpuk, batang mendatar yang diurutkan supaya yang terbesar di atas, hari Senin sampai Minggu dengan penekanan pada akhir pekan, batang berkelompok dengan grouped_bar yang baru ada di matplotlib 3.11, sampai label angka di ujung batang.',
    [
      p(
        'Bab 2 menghasilkan banyak jawaban berbentuk perbandingan. Menu apa yang paling laku, hari apa yang paling ramai, dan kategori apa yang terbesar di setiap cabang. Semua pertanyaan itu berbentuk siapa lebih besar dari siapa, dan grafik batang adalah jawabannya, karena mata membandingkan panjang dengan sangat teliti.',
      ),
      p(
        'Sub-bab 3.1 sudah membuat satu grafik batang untuk tiga cabang. Dengan tujuh menu, masalah baru muncul, dan sub-bab ini menyelesaikannya satu per satu, dari label yang tidak muat, urutan batang, sampai menekankan batang yang penting dan membandingkan dua kelompok sekaligus.',
      ),

      terms(
        {
          term: 'grafik batang',
          meaning:
            'Grafik yang membandingkan nilai beberapa kategori lewat panjang batang, istilah Inggrisnya bar chart. Karena yang dibaca adalah panjang, batang harus selalu dimulai dari nol.',
        },
        {
          term: 'barh',
          meaning:
            'Method Axes untuk batang mendatar, h dari horizontal. Nama kategori ditulis di kiri, sehingga nama yang panjang tetap terbaca tanpa bertumpuk.',
        },
        {
          term: 'penekanan',
          meaning:
            'Cara menyampaikan satu pesan dengan memberi warna pada bagian yang penting dan warna abu-abu pada sisanya, istilah Inggrisnya emphasis. Pembaca langsung melihat apa yang ingin ditunjukkan, sementara batang lain tetap ada sebagai pembanding.',
        },
        {
          term: 'grouped_bar',
          meaning:
            'Method Axes untuk batang berkelompok, beberapa batang berdampingan untuk setiap kategori. Dokumentasi matplotlib menyebutnya ditambahkan di versi 3.11 dan API-nya masih provisional, artinya bentuknya masih mungkin berubah sedikit di versi berikutnya.',
        },
        {
          term: 'bar_label',
          meaning:
            'Method Axes untuk menulis angka di ujung setiap batang. Argumen `fmt` mengatur bentuk angkanya, misalnya `"%.1f"` untuk satu angka di belakang titik.',
        },
      ),

      h2('1. Label yang bertumpuk'),
      code(
        'python',
        `
        import matplotlib.pyplot as plt
        import pandas as pd
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        gelas = df.groupby("menu")["jumlah"].sum()
        fig, ax = plt.subplots()
        ax.bar(gelas.index, gelas.values)
        ax.set_title("Gelas dan potong terjual per menu, Januari sampai Juni 2026")
        ax.set_ylabel("Gelas dan potong");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-3-menu-tegak.png',
        'Grafik batang tegak tujuh menu dalam urutan abjad. Nama menu di sumbu bawah saling bertumpuk menjadi tulisan seperti AmericanoCroissantKopi susu dan Roti bakarTeh lemonTeh tarik. Kopi susu paling tinggi sekitar 7.200, Teh lemon paling rendah sekitar 3.400.',
        592,
        434,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Angka gelas per menu dari sub-bab 2.1 kini terlihat, kopi susu jauh di depan. Tetapi dua masalah membuat grafik ini sulit dibaca. Nama menu saling bertumpuk di sumbu bawah, karena tujuh nama tidak muat di bawah tujuh batang sempit. Lalu urutannya abjad, hasil bawaan `groupby`, sehingga untuk mencari menu kedua terlaris, mata harus melompat-lompat membandingkan tinggi.',
      ),

      h2('2. Batang mendatar yang diurutkan'),
      code(
        'python',
        `
        urut = gelas.sort_values()
        fig, ax = plt.subplots()
        ax.barh(urut.index, urut.values)
        ax.set_title("Gelas dan potong terjual per menu, Januari sampai Juni 2026")
        ax.set_xlabel("Gelas dan potong");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-3-menu-urut.png',
        'Grafik batang mendatar tujuh menu diurutkan dari terbesar di atas. Kopi susu sekitar 7.200, Teh tarik sekitar 5.100, Latte sekitar 4.600, Croissant sekitar 4.400, Roti bakar dan Americano sekitar 4.300, dan Teh lemon paling bawah sekitar 3.400. Semua nama terbaca di kiri.',
        614,
        454,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Kedua masalah selesai sekaligus. Dengan `barh`, nama menu ditulis di kiri dalam satu baris masing-masing, sehingga tidak ada yang bertumpuk. Urutannya kini peringkat, dan terbaca dari atas ke bawah seperti daftar juara.',
      ),
      p(
        'Perhatikan bahwa `sort_values()` mengurutkan dari kecil ke besar, padahal yang terbesar tampil di atas. Itu karena `barh` menggambar nilai pertama di posisi terbawah, seperti terlihat di Coba sendiri sub-bab 3.1. Urutan kecil ke besar di data menjadi besar di atas di grafik. Bila kamu mengurutkan dari besar ke kecil, teh lemon akan berada di atas.',
      ),

      h2('3. Hari Senin sampai Minggu dengan penekanan'),
      code(
        'python',
        `
        hari_id = {"Monday": "Senin", "Tuesday": "Selasa", "Wednesday": "Rabu", "Thursday": "Kamis", "Friday": "Jumat", "Saturday": "Sabtu", "Sunday": "Minggu"}
        urutan = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
        harian = df.groupby("tanggal")["total"].sum().reset_index()
        harian["hari"] = pd.Categorical(harian["tanggal"].dt.day_name().map(hari_id), categories=urutan, ordered=True)
        per_hari = harian.groupby("hari", observed=True)["total"].mean() / 1_000_000
        warna = ["C0" if h in ("Sabtu", "Minggu") else "#656364" for h in per_hari.index]
        fig, ax = plt.subplots()
        ax.bar(per_hari.index, per_hari.values, color=warna)
        ax.set_title("Rata-rata omzet sehari, akhir pekan paling ramai")
        ax.set_ylabel("Omzet sehari (juta rupiah)");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-3-hari.png',
        'Grafik batang tujuh hari dari Senin sampai Minggu. Lima batang hari kerja berwarna abu-abu gelap, dari sekitar 2,65 juta di Selasa sampai 3,18 juta di Jumat. Sabtu dan Minggu berwarna biru, sekitar 3,70 dan 3,62 juta, paling tinggi. Judul berbunyi Rata-rata omzet sehari, akhir pekan paling ramai.',
        567,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Inilah tabel hari dari sub-bab 2.7, dalam urutan Senin sampai Minggu karena dtype category. Untuk hari, urutan kalender lebih bermakna daripada urutan peringkat, karena pembaca ingin melihat polanya sepanjang minggu. `per_hari.round(2)` memberi angka persisnya, 2,67 untuk Senin sampai 3,70 untuk Sabtu.',
      ),
      p(
        'Dua hal baru ada di grafik ini. Pertama, argumen `color` menerima list berisi satu warna per batang. `"C0"` adalah warna pertama gaya yang sedang dipasang, biru `petroff8`, dan `"#656364"` adalah abu-abu gelap, warna kedelapan gaya yang sama. Inilah penekanan, dua batang yang menjadi pesan diberi warna, dan lima sisanya abu-abu sebagai pembanding. Kedua, judulnya tidak hanya menyebut apa yang diukur, tetapi juga temuannya, akhir pekan paling ramai. Untuk grafik yang dibawa ke rapat, judul berupa temuan menghemat satu kalimat penjelasan.',
      ),

      h2('4. Batang berkelompok'),
      code(
        'python',
        `
        tabel = df.pivot_table(index="kategori", columns="cabang", values="total", aggfunc="sum") / 1_000_000
        fig, ax = plt.subplots()
        ax.grouped_bar(tabel, tick_labels=tabel.index, labels=tabel.columns)
        ax.set_title("Omzet per kategori dan cabang, Januari sampai Juni 2026")
        ax.set_ylabel("Omzet (juta rupiah)")
        ax.legend(title="Cabang");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-3-kelompok.png',
        'Grafik batang berkelompok dengan tiga kelompok, Kopi, Makanan, dan Teh. Di setiap kelompok ada tiga batang berdampingan, Bandung biru, Bogor oranye, dan Depok merah. Kopi tertinggi, Bandung sekitar 112 juta. Teh terendah, Depok sekitar 29 juta. Legenda berjudul Cabang di kanan atas.',
        572,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        '`pivot_table` dari sub-bab 2.3 menghasilkan tabel lebar, kategori di baris dan cabang di kolom, dan `grouped_bar` menggambarnya langsung. Setiap baris menjadi satu kelompok dengan label dari `tick_labels`, dan setiap kolom menjadi satu batang dengan label dari `labels`, sehingga legenda terisi tanpa perulangan. Warna setiap cabang sama dengan sub-bab 3.2, Bandung biru, Bogor oranye, Depok merah, karena urutan kolomnya sama.',
      ),
      p(
        'Grafik ini menjawab dua pertanyaan sekaligus. Membaca di dalam satu kelompok membandingkan cabang, dan Bandung selalu terbesar. Membaca antar kelompok membandingkan kategori, dan kopi selalu terbesar. Cara ini bekerja baik untuk dua atau tiga batang per kelompok. Dengan tujuh batang per kelompok, warna menjadi terlalu banyak untuk diingat, dan sub-bab 3.6 memperlihatkan cara lain.',
      ),

      h2('5. Angka di ujung batang'),
      code(
        'python',
        `
        juta = df.groupby("cabang")["total"].sum() / 1_000_000
        fig, ax = plt.subplots()
        batang = ax.bar(juta.index, juta.values)
        ax.bar_label(batang, fmt="%.1f")
        ax.set_title("Omzet Januari sampai Juni 2026 per cabang")
        ax.set_ylabel("Omzet (juta rupiah)");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-3-label.png',
        'Grafik batang tiga cabang dengan angka di atas setiap batang. Bandung 214.4, Bogor 190.5, dan Depok 150.9 juta rupiah. Sumbu tegak berlabel Omzet juta rupiah dari 0 sampai 200.',
        572,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Grafik di sub-bab 3.1 memperlihatkan siapa lebih besar, tetapi penonton rapat masih menebak angkanya dari sumbu. `ax.bar` mengembalikan kumpulan batang yang digambarnya, teks `<BarContainer object of 3 artists>` di sub-bab 3.1, dan kumpulan itu disimpan ke nama `batang` lalu diberikan ke `ax.bar_label`. `fmt="%.1f"` menulis satu angka di belakang titik desimal, gaya Python, sehingga 214.4 berarti 214,4 juta.',
      ),
      p(
        'Label angka berguna untuk sedikit batang yang angkanya memang akan dikutip. Untuk puluhan batang, atau grafik garis dengan puluhan titik, angka di setiap titik justru membuat grafik sesak dan tidak dibaca. Pilih angka yang penting saja, atau biarkan tabel di sampingnya yang membawa angka persisnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Grafik kategori per cabang di bagian 4 bisa dibalik, cabang sebagai kelompok dan kategori sebagai batang. Tebak dulu pertanyaan apa yang lebih mudah dijawab oleh versi baliknya, lalu ganti `tabel` dengan `tabel.T`, bentuk transpose yang menukar baris dan kolom. Jangan lupa judul legendanya ikut berganti menjadi Kategori.',
      ),
      p(
        'Versi asli memudahkan perbandingan cabang di dalam setiap kategori. Versi balik memudahkan perbandingan komposisi kategori di dalam setiap cabang. Data yang sama bisa menjawab pertanyaan yang berbeda tergantung apa yang diletakkan berdampingan, dan memilihnya adalah keputusan tentang pertanyaan mana yang sedang dijawab.',
      ),

      h2('Rangkuman'),
      ul(
        'Grafik batang membandingkan panjang, sehingga sumbunya selalu dimulai dari nol.',
        'Nama kategori yang panjang atau banyak lebih terbaca dengan `barh`.',
        'Urutkan batang menurut nilainya untuk peringkat. `barh` menggambar nilai pertama di bawah, jadi urutkan dari kecil ke besar supaya yang terbesar di atas.',
        'Untuk kategori yang punya urutan sendiri, seperti hari, pakai urutan itu, bukan peringkat.',
        'Penekanan memberi warna pada batang yang penting dan abu-abu pada sisanya. Judul boleh berupa temuan.',
        '`grouped_bar`, baru ada di matplotlib 3.11, menggambar tabel lebar sebagai batang berkelompok. Cocok untuk dua atau tiga batang per kelompok.',
        '`bar_label` menulis angka di ujung batang. Pakai secukupnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Grafik hari dengan penekanan pada akhir pekan dipakai Bu Rina untuk memutuskan jadwal karyawan paruh waktu. Sebelumnya ia menambah orang di hari Jumat sampai Minggu karena kebiasaan. Grafik itu memperlihatkan Jumat memang lebih ramai dari hari kerja lain, tetapi jauh di bawah Sabtu dan Minggu. Jadwal tambahan di hari Jumat dikurangi, dan dipindah ke Sabtu pagi.',
      ),
      steps(
        {
          title: 'Tentukan urutan yang bermakna',
          body: 'Peringkat untuk menu, kalender untuk hari dan bulan, urutan tetap untuk cabang.',
        },
        {
          title: 'Pilih tegak atau mendatar',
          body: 'Mendatar bila nama kategori panjang atau banyak.',
        },
        {
          title: 'Putuskan apa yang ditekankan',
          body: 'Bila ada satu pesan, beri warna pada batang itu saja dan tulis pesannya di judul.',
        },
        {
          title: 'Tambahkan angka secukupnya',
          body: '`bar_label` untuk sedikit batang yang angkanya akan dikutip.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `ax.bar(["Bandung", "Bogor"], [214.4, 190.5, 150.9])`),
      code(
        'text',
        `
        ValueError: shape mismatch: objects cannot be broadcast to a single shape.  Mismatch is between 'x' with shape (2,) and 'height' with shape (3,).
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, matplotlib 3.11.2' },
      ),
      p(
        'Dua nama, tiga tinggi. Pesannya menyebut nama kedua argumen dan panjangnya, `x` dua dan `height` tiga. Kata broadcast berasal dari NumPy di sub-bab 3.4 kategori Python untuk Data, karena matplotlib mencoba merentangkan keduanya ke ukuran yang sama dan gagal. Kesalahan ini biasanya terjadi saat nama dan nilai diambil dari dua sumber berbeda. Ambil keduanya dari satu Series, `.index` dan `.values`, seperti di bagian 1.',
      ),
      p(
        "Pembaca yang memakai matplotlib lebih lama dari 3.11 akan menemui error lain di bagian 4. Di container sekali pakai dengan matplotlib 3.10.9, `ax.grouped_bar(...)` menghasilkan `AttributeError: 'Axes' object has no attribute 'grouped_bar'`. Periksa versinya dengan `matplotlib.__version__`, dan perbarui sesuai sub-bab 1.2 kategori Python untuk Data, atau pakai `tabel.plot.bar(ax=ax)` milik pandas yang menggambar bentuk yang mirip.",
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: shape mismatch ... between 'x' with shape (2,) and 'height' with shape (3,)`",
            'Banyaknya nama dan nilai tidak sama',
            'Ambil keduanya dari satu Series',
          ],
          [
            "`AttributeError: 'Axes' object has no attribute 'grouped_bar'`",
            'matplotlib lebih lama dari 3.11',
            'Perbarui, atau pakai `tabel.plot.bar(ax=ax)`',
          ],
          [
            'Tidak ada error, label bertumpuk',
            'Terlalu banyak nama di bawah batang tegak',
            '`barh`',
          ],
          [
            'Tidak ada error, yang terbesar di bawah',
            '`barh` dengan urutan dari besar ke kecil',
            '`sort_values()` dari kecil ke besar',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membiarkan urutan abjad untuk peringkat',
            'Urutan bawaan `groupby`',
            'Pembaca harus membandingkan tinggi yang berjauhan',
          ],
          [
            'Memberi tujuh warna untuk tujuh menu',
            'Terlihat meriah',
            'Warna tidak membawa informasi apa pun, dan menutupi pesan',
          ],
          [
            'Mengurutkan hari menurut nilainya',
            'Konsisten dengan menu',
            'Pola sepanjang minggu hilang',
          ],
          [
            'Angka di setiap batang di grafik yang padat',
            'Lebih lengkap',
            'Grafik sesak dan angkanya tidak dibaca',
          ],
          [
            'Sumbu batang yang tidak dimulai dari nol',
            'Perbedaan terlihat lebih jelas',
            'Panjang batang berbohong tentang perbandingannya, dibahas di sub-bab 3.7',
          ],
        ],
      ),
      callout(
        'tip',
        'Satu warna untuk satu seri',
        'Batang tujuh menu adalah satu seri data, gelas per menu, sehingga semuanya satu warna. Warna berbeda baru dipakai bila memang ada beberapa seri, seperti tiga cabang di bagian 4, atau untuk penekanan seperti akhir pekan di bagian 3. Warna yang tidak berarti apa-apa membuat pembaca mencari arti yang tidak ada.',
      ),

      references(
        {
          label: 'matplotlib.axes.Axes.barh',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.barh.html',
          source: 'matplotlib',
        },
        {
          label: 'matplotlib.axes.Axes.grouped_bar',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.grouped_bar.html',
          source: 'matplotlib',
          note: 'Ditambahkan di versi 3.11, API masih provisional',
        },
        {
          label: 'matplotlib.axes.Axes.bar_label',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.bar_label.html',
          source: 'matplotlib',
        },
      ),
    ],
  ),
  written(
    'histogram-dan-boxplot',
    'Histogram dan Boxplot',
    16,
    'Melihat sebaran belanja per struk, bukan hanya rata-ratanya, dari histogram dengan wadah bawaan, wadah yang terlalu sempit dan terlalu lebar, rata-rata dan median di atas histogram, wadah yang diam-diam membuang data, sampai boxplot untuk membandingkan sebaran antar cabang.',
    [
      p(
        'Di sub-bab 2.1, belanja rata-rata per struk sekitar 30 ribu rupiah di ketiga cabang. Bu Rina lalu bertanya hal yang lebih tajam. Apakah sebagian besar pelanggan memang belanja sekitar 30 ribu, atau sebagian kecil belanja sangat banyak dan sebagian besar sedikit? Kedua keadaan itu bisa menghasilkan rata-rata yang sama, dan keputusan yang diambil darinya sangat berbeda.',
      ),
      p(
        'Rata-rata adalah satu angka. Pertanyaan Bu Rina adalah tentang bentuk seluruh sebaran, dan bentuk itu digambar dengan histogram dan boxplot. Sub-bab ini memakai keduanya untuk 18.121 struk Kopi Pagi, dan memperlihatkan satu keputusan yang selalu ada di balik histogram, lebar wadahnya.',
      ),

      terms(
        {
          term: 'sebaran',
          meaning:
            'Bagaimana nilai-nilai tersebar dari yang terkecil sampai terbesar, istilah Inggrisnya distribution. Dua kelompok dengan rata-rata sama bisa punya sebaran yang sangat berbeda.',
        },
        {
          term: 'histogram',
          meaning:
            'Grafik yang membagi rentang nilai menjadi wadah-wadah yang sama lebar, lalu menggambar banyaknya nilai di setiap wadah sebagai batang. Berbeda dengan grafik batang, sumbu datarnya adalah angka yang bersambung, bukan kategori.',
        },
        {
          term: 'bins',
          meaning:
            'Wadah di histogram, sekaligus nama argumennya di `ax.hist`. Bisa berupa banyaknya wadah, misalnya `bins=30`, atau daftar tepi wadah, misalnya `bins=range(0, 160, 10)` untuk wadah selebar 10.',
        },
        {
          term: 'median',
          meaning:
            'Nilai tengah setelah semua nilai diurutkan, sehingga separuh data di bawahnya dan separuh di atasnya. Sama dengan kuartil 50% di `describe`. Tidak terpengaruh oleh beberapa nilai yang sangat besar, berbeda dengan rata-rata.',
        },
        {
          term: 'boxplot',
          meaning:
            'Grafik ringkas sebuah sebaran. Kotaknya dari kuartil pertama sampai kuartil ketiga, dan garis di dalamnya median. Dari atas dan bawah kotak menjulur garis tipis yang disebut whisker, dibaca wis-ker, sampai ke nilai terjauh yang masih wajar. Titik di luar whisker adalah outlier. Nama lengkapnya box and whisker plot.',
        },
        {
          term: 'outlier',
          meaning:
            'Nilai yang jauh dari sebagian besar data, dibaca aut-lai-er. Di boxplot matplotlib, batasnya kuartil ketiga ditambah 1,5 kali IQR, yaitu 1,5 kali tinggi kotak dari kuartil pertama sampai kuartil ketiga, definisi asli Tukey menurut dokumentasinya. Outlier belum tentu kesalahan.',
        },
      ),

      h2('1. Angka ringkasan dulu'),
      code(
        'python',
        `
        import matplotlib.pyplot as plt
        import pandas as pd
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        struk = df.groupby(["no_struk", "cabang"], as_index=False)["total"].sum()
        struk["ribu"] = struk["total"] / 1000
        struk["ribu"].describe().round(1)
        `,
      ),
      code(
        'text',
        `
        count    18121.0
        mean        30.7
        std         17.8
        min         12.0
        25%         17.0
        50%         25.0
        75%         40.0
        max        150.0
        Name: ribu, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Satu baris per struk didapat dengan `groupby` dari sub-bab 2.1, dan cabang ikut menjadi kunci supaya bisa dipakai di bagian 5. Belanja dihitung dalam ribu rupiah. Angka-angkanya sudah memberi petunjuk. Rata-rata 30,7 ribu, tetapi median hanya 25 ribu. Separuh struk berbelanja 25 ribu atau kurang, dan rata-rata ditarik ke atas oleh struk yang besar, sampai 150 ribu. Histogram memperlihatkan bentuk yang menghasilkan angka-angka ini.',
      ),

      h2('2. Histogram dengan wadah bawaan'),
      code(
        'python',
        `
        fig, ax = plt.subplots()
        ax.hist(struk["ribu"])
        ax.set_title("Belanja per struk, Januari sampai Juni 2026")
        ax.set_xlabel("Belanja per struk (ribu rupiah)")
        ax.set_ylabel("Banyak struk");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-4-hist-bawaan.png',
        'Histogram belanja per struk dengan sepuluh batang lebar yang berdempetan. Batang pertama, sekitar 12 sampai 26 ribu, paling tinggi dengan lebih dari 9.000 struk. Batang-batang berikutnya makin pendek ke kanan sampai hampir tidak terlihat setelah 100 ribu.',
        581,
        454,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Tanpa argumen `bins`, matplotlib membagi rentang dari nilai terkecil sampai terbesar, 12 sampai 150, menjadi sepuluh wadah sama lebar, masing-masing 13,8 ribu. Bentuknya sudah terlihat. Sebagian besar struk ada di sisi kiri, lalu banyaknya menurun panjang ke kanan. Bentuk seperti ini disebut miring ke kanan, karena ekornya memanjang ke kanan, dan itulah sebabnya rata-rata lebih besar dari median.',
      ),
      p(
        'Tetapi tepi wadahnya tidak bulat, 12, 25,8, 39,6, dan seterusnya, sehingga pertanyaan sederhana seperti berapa struk di bawah 20 ribu tidak bisa dibaca dari grafik ini. Wadah yang dipilih sendiri dengan tepi bulat lebih mudah dibaca.',
      ),

      h2('3. Wadah yang terlalu sempit'),
      code(
        'python',
        `
        fig, ax = plt.subplots()
        ax.hist(struk["ribu"], bins=range(0, 152, 2))
        ax.set_title("Belanja per struk, wadah selebar 2 ribu rupiah")
        ax.set_xlabel("Belanja per struk (ribu rupiah)")
        ax.set_ylabel("Banyak struk");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-4-hist-2ribu.png',
        'Histogram dengan wadah selebar 2 ribu rupiah dari 0 sampai 150. Batang-batangnya bergerigi tajam, dengan puncak paling tinggi sekitar 2.200 struk di wadah 12 sampai 14 ribu dan sekitar 2.000 di wadah 16 sampai 18 ribu, lalu turun tidak beraturan ke kanan sampai sekitar 100 ribu.',
        581,
        454,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        '`bins=range(0, 152, 2)` memberi tepi 0, 2, 4, sampai 150, sehingga setiap wadah selebar 2 ribu. Batas atasnya 152, bukan 150, karena `range` berhenti sebelum angka keduanya dan nilai terbesar 150 harus masuk. Sekarang muncul gerigi tajam yang tidak terlihat di bagian 2. Dari mana asalnya?',
      ),
      code('python', `struk["ribu"].value_counts().head(5)`),
      code(
        'text',
        `
        ribu
        12.0    1316
        22.0    1185
        20.0    1140
        16.0    1126
        18.0    1116
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Lima nilai belanja yang paling sering adalah harga satu menu, 12 ribu teh tarik, 22 ribu latte, 20 ribu croissant, 16 ribu roti bakar, dan 18 ribu kopi susu sesudah April. Gerigi itu adalah struk berisi satu barang. Informasi ini nyata dan berguna, tetapi bukan jawaban untuk pertanyaan Bu Rina tentang bentuk keseluruhan. Wadah yang terlalu sempit memperlihatkan detail sampai bentuk besarnya tertutup.',
      ),

      h2('4. Wadah yang pas, dengan rata-rata dan median'),
      code(
        'python',
        `
        fig, ax = plt.subplots()
        ax.hist(struk["ribu"], bins=range(0, 160, 10), edgecolor="white")
        ax.axvline(struk["ribu"].median(), color="#656364", linestyle="-", linewidth=2, label="Median")
        ax.axvline(struk["ribu"].mean(), color="C1", linestyle="-", linewidth=2, label="Rata-rata")
        ax.set_title("Belanja per struk, wadah selebar 10 ribu rupiah")
        ax.set_xlabel("Belanja per struk (ribu rupiah)")
        ax.set_ylabel("Banyak struk")
        ax.legend();
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-4-hist-10ribu.png',
        'Histogram dengan wadah selebar 10 ribu rupiah dan celah putih di antara batang. Wadah 10 sampai 20 ribu paling tinggi, sekitar 6.400 struk, disusul 20 sampai 30 dan 30 sampai 40 ribu masing-masing sekitar 3.500, lalu turun ke kanan. Garis tegak abu-abu di 25 menandai median, dan garis tegak oranye di sekitar 31 menandai rata-rata, di sebelah kanan median.',
        581,
        454,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Wadah selebar 10 ribu dengan tepi bulat menjawab pertanyaan Bu Rina dalam sekali lihat. Struk paling banyak berbelanja 10 sampai 20 ribu, sekitar 6.400 struk, dan semuanya struk satu barang, karena dua menu termurah saja sudah 12 ditambah 13 ribu, 25 ribu. Sebaran lalu menurun panjang ke kanan, dan struk di atas 70 ribu jarang. `edgecolor="white"` memberi celah putih di antara batang supaya batang yang bersebelahan tidak menyatu.',
      ),
      p(
        '`ax.axvline` menggambar garis tegak di satu nilai di sumbu datar. Median di 25 dan rata-rata di 30,7, dengan rata-rata di sebelah kanan, ditarik oleh ekor panjang struk besar. Jawabannya untuk Bu Rina jelas. Pelanggan biasa berbelanja sekitar 25 ribu, dan rata-rata 30 ribu bukan gambaran pelanggan biasa. Bila ingin menggambarkan belanja yang khas, sebut median.',
      ),

      h2('5. Boxplot untuk membandingkan cabang'),
      code(
        'python',
        `
        urutan = ["Bandung", "Bogor", "Depok"]
        data = [struk.loc[struk["cabang"] == c, "ribu"] for c in urutan]
        fig, ax = plt.subplots()
        ax.boxplot(data, tick_labels=urutan)
        ax.set_title("Sebaran belanja per struk per cabang")
        ax.set_ylabel("Belanja per struk (ribu rupiah)");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-4-boxplot.png',
        'Tiga boxplot berdampingan untuk Bandung, Bogor, dan Depok yang hampir sama. Setiap kotak dari sekitar 17 sampai 40 ribu dengan garis median oranye sekitar 24 sampai 26 ribu, whisker bawah di 12 ribu dan whisker atas sekitar 72 sampai 74 ribu, lalu banyak lingkaran kecil outlier di atasnya sampai 150 ribu di Bandung, 142 di Bogor, dan 129 di Depok.',
        572,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Tiga histogram berdampingan sulit dibandingkan. Boxplot meringkas setiap sebaran menjadi lima angka yang tergambar, sehingga beberapa kelompok bisa dibandingkan berdampingan. `data` adalah list berisi tiga Series, satu per cabang, dibuat dengan list comprehension dari sub-bab 2.6 kategori Python untuk Data, dan `tick_labels` memberi nama di bawah setiap kotak.',
      ),
      p(
        'Kotak setiap cabang membentang dari kuartil pertama, 17 ribu, sampai kuartil ketiga, 39 atau 40 ribu, sehingga separuh struk di tengah ada di dalam kotak. Garis oranye di dalam kotak adalah median. Whisker atas berakhir di nilai terbesar yang masih di bawah batas Tukey. Untuk seluruh data, `q3 + 1.5 * (q3 - q1)` dengan kuartil 17 dan 40 menghasilkan 74,5, dan 493 struk berada di atasnya, digambar sebagai lingkaran kecil.',
      ),
      p(
        'Jawaban perbandingannya, ketiga cabang hampir identik. `struk.groupby("cabang")["ribu"].describe()` memperlihatkan median 24, 26, dan 24 ribu, dan kuartil yang sama. Perbedaan omzet antar cabang di sub-bab 3.1 bukan karena pelanggan Bandung berbelanja lebih banyak per kunjungan, melainkan karena lebih banyak kunjungan. Boxplot menyingkirkan satu penjelasan yang terdengar masuk akal.',
      ),

      h2('Coba sendiri'),
      p(
        'Wadah histogram adalah daftar tepi, dan nilai di luar tepi terakhir tidak masuk wadah mana pun. Ubah bins menjadi `range(0, 140, 10)`, tepi terakhirnya 130, lalu tebak dulu apakah semua struk masuk histogram. Untuk memeriksa, `plt.hist` mengembalikan banyaknya nilai di setiap wadah.',
      ),
      code(
        'python',
        `
        hitung, tepi, _ = plt.hist(struk["ribu"], bins=range(0, 140, 10))
        int(hitung.sum()), len(struk), int((struk["ribu"] > 130).sum())
        `,
      ),
      code('text', `(18119, 18121, 2)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Histogram hanya memuat 18.119 dari 18.121 struk. Dua struk di atas 130 ribu hilang tanpa error dan tanpa peringatan, dan grafiknya terlihat sempurna. Penulis materi ini sendiri sempat membuat kesalahan ini saat pertama kali menyiapkan bagian 3 dan 4, dengan tepi yang berhenti di 138 dan 130. Ketika memakai daftar tepi, pastikan tepi terakhir lebih besar dari nilai terbesar, dan periksa jumlah `hitung` sama dengan banyaknya data.',
      ),

      h2('Rangkuman'),
      ul(
        'Rata-rata satu angka. Histogram dan boxplot memperlihatkan bentuk seluruh sebaran.',
        'Wadah bawaan histogram berjumlah sepuluh dengan tepi tidak bulat. Pilih tepi sendiri dengan `range`.',
        'Wadah terlalu sempit memperlihatkan gerigi yang menutupi bentuk besar, wadah terlalu lebar menyembunyikan bentuknya.',
        'Sebaran miring ke kanan membuat rata-rata lebih besar dari median. Untuk menggambarkan nilai yang khas, sebut median.',
        'Nilai di luar tepi wadah terakhir hilang tanpa peringatan. Periksa jumlah isi histogram.',
        'Boxplot membandingkan sebaran beberapa kelompok berdampingan. Kotak dari kuartil pertama sampai ketiga, garis tengah median, titik di luar whisker outlier.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina sedang menimbang paket hemat, kopi dan roti dengan harga gabungan. Bila pelanggan biasa berbelanja 30 ribu, paket 30 ribu tidak menambah apa-apa. Histogram mengubah perhitungannya. Pelanggan biasa berbelanja sekitar 25 ribu, dan kelompok terbesar 10 sampai 20 ribu, struk satu barang. Paket 28 ribu berarti mengajak pelanggan terbanyak itu menambah satu barang. Boxplot memberi kabar kedua, ketiga cabang sama, sehingga satu paket cukup untuk semua.',
      ),
      steps(
        {
          title: 'Lihat angka ringkasannya',
          body: '`describe`. Bila rata-rata jauh dari median, sebarannya miring.',
        },
        {
          title: 'Gambar histogram dengan tepi bulat',
          body: 'Lebar wadah yang sesuai pertanyaan, dan tepi terakhir di atas nilai terbesar.',
        },
        {
          title: 'Tandai median dan rata-rata',
          body: '`ax.axvline`, dengan legenda.',
        },
        {
          title: 'Bandingkan kelompok dengan boxplot',
          body: 'Satu kotak per kelompok, berdampingan.',
        },
        {
          title: 'Periksa outlier, jangan langsung buang',
          body: 'Struk 150 ribu bisa jadi pesanan rapat kantor yang sah.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `ax.boxplot(data, labels=urutan)`),
      code(
        'text',
        `
        TypeError: Axes.boxplot() got an unexpected keyword argument 'labels'. Did you mean 'label'?
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, matplotlib 3.11.2' },
      ),
      p(
        'Banyak tutorial menulis `labels=` untuk nama di bawah kotak, dan di matplotlib 3.11.2 argumen itu tidak dikenal lagi. Saran di pesan errornya, `label`, justru menyesatkan, karena `label` adalah nama untuk legenda. Nama yang benar adalah `tick_labels`, seperti di bagian 5 dan di `grouped_bar` sub-bab 3.3. Ini contoh lain dari sub-bab 1.6. Saran di pesan error bukan perintah.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: Axes.boxplot() got an unexpected keyword argument 'labels'`",
            'Nama argumen dari tutorial lama',
            '`tick_labels=`',
          ],
          [
            'Tidak ada error, sebagian data tidak masuk histogram',
            'Tepi wadah terakhir lebih kecil dari nilai terbesar',
            'Naikkan batas `range`, periksa jumlah isi',
          ],
          [
            'Tidak ada error, histogram bergerigi tajam',
            'Wadah terlalu sempit untuk nilai yang berupa harga',
            'Lebarkan wadah',
          ],
          [
            'Tidak ada error, tepi wadah tidak bulat',
            '`bins` bawaan sepuluh wadah',
            '`bins=range(awal, akhir, lebar)`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Melaporkan rata-rata sebagai belanja khas pelanggan',
            'Rata-rata adalah angka yang paling dikenal',
            'Sebaran miring ke kanan, dan pelanggan biasa berbelanja sekitar 25 ribu, bukan 30',
          ],
          [
            'Memakai wadah bawaan',
            'Otomatis',
            'Tepi wadah seperti 25,8 dan 39,6 tidak bisa dibaca',
          ],
          [
            'Tepi wadah yang berhenti sebelum nilai terbesar',
            'Grafiknya terlihat lengkap',
            'Dua struk hilang tanpa peringatan',
          ],
          [
            'Membuang semua titik outlier di boxplot',
            'Disebut outlier',
            '493 struk besar yang sah ikut terbuang',
          ],
          [
            'Membandingkan tiga histogram bertumpuk',
            'Semua data terlihat',
            'Batang saling menutupi. Boxplot lebih mudah dibandingkan',
          ],
        ],
      ),
      callout(
        'info',
        'Batang histogram berdempetan, batang perbandingan berjarak',
        'Di sub-bab 3.3, batang grafik batang berjarak karena kategorinya terpisah, Bandung dan Bogor tidak bersambung. Di histogram, wadah-wadahnya bersambung, 10 sampai 20 langsung disusul 20 sampai 30, sehingga batangnya berdempetan. Celah putih dari `edgecolor` hanya garis pemisah tipis, bukan jarak antar kategori.',
      ),

      references(
        {
          label: 'matplotlib.axes.Axes.hist',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.hist.html',
          source: 'matplotlib',
          note: 'Argumen bins',
        },
        {
          label: 'matplotlib.axes.Axes.boxplot',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.boxplot.html',
          source: 'matplotlib',
          note: 'Argumen whis dan definisi Tukey, tick_labels',
        },
        {
          label: 'matplotlib.axes.Axes.axvline',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.axvline.html',
          source: 'matplotlib',
        },
      ),
    ],
  ),
  written(
    'scatter',
    'Scatter untuk Hubungan',
    14,
    'Melihat hubungan hujan dan banyaknya struk harian dengan scatter, titik yang bertumpuk dan saling menutupi, alpha dan ukuran titik, warna per kelompok, lalu memisahkan pengaruh hujan dari pengaruh bulan dengan membandingkan di dalam periode yang sama.',
    [
      p(
        'Di sub-bab 2.4, Dimas menemukan bahwa hari hujan lebat rata-rata punya lebih sedikit struk, lalu menahan diri untuk tidak menyimpulkan bahwa hujan penyebabnya. Hujan lebat lebih sering di Januari sampai Maret, dan bulan-bulan itu memang lebih sepi karena alasan lain. Dua rata-rata tidak bisa memisahkan kedua pengaruh itu.',
      ),
      p(
        'Grafik scatter memperlihatkan setiap hari sebagai satu titik, sehingga yang terlihat bukan hanya dua rata-rata, melainkan seluruh hubungan antara curah hujan dan banyaknya struk. Sub-bab ini menggambarnya, memperbaiki titik yang saling menutupi, lalu memakai warna untuk melihat apakah pengaruh hujan masih ada setelah pengaruh bulan disingkirkan.',
      ),

      terms(
        {
          term: 'scatter',
          meaning:
            'Grafik titik yang menempatkan setiap pengamatan pada dua sumbu angka, istilah lengkapnya scatter plot. Dipakai untuk melihat hubungan dua besaran, misalnya apakah struk berkurang saat hujan bertambah.',
        },
        {
          term: 'ax.scatter',
          meaning:
            'Method Axes untuk grafik titik, ditulis `ax.scatter(x, y)`. Argumen `s` mengatur ukuran titik, `alpha` ketidaktransparanan, dan `label` nama untuk legenda.',
        },
        {
          term: 'overplotting',
          meaning:
            'Keadaan ketika banyak titik jatuh di tempat yang sama dan saling menutupi, sehingga seratus titik terlihat seperti satu. Istilah Inggris yang dipakai dunia visualisasi data.',
        },
        {
          term: 'hubungan dan sebab',
          meaning:
            'Dua besaran berhubungan bila yang satu cenderung berubah bersama yang lain. Itu belum berarti yang satu menyebabkan yang lain, karena keduanya bisa sama-sama dipengaruhi besaran ketiga, seperti bulan di sub-bab ini.',
        },
      ),

      h2('1. Satu titik per hari per cabang'),
      code(
        'python',
        `
        import matplotlib.pyplot as plt
        import pandas as pd
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        harian = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        harian = harian.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one")
        harian.shape, (harian["hujan_mm"] == 0).sum()
        `,
      ),
      code('text', `((543, 6), np.int64(228))`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      }),
      p(
        'Dua langkah dari Bab 2. `agg` bernama dari sub-bab 2.2 menghitung struk per tanggal per cabang, lalu `merge` dari sub-bab 2.4 menempelkan cuaca kotanya. Kali ini `validate="one_to_one"`, karena setelah diringkas, setiap pasangan tanggal dan cabang muncul sekali di kedua tabel. Hasilnya 543 baris, 181 hari kali tiga cabang, dan 228 di antaranya tanpa hujan sama sekali.',
      ),
      code(
        'python',
        `
        fig, ax = plt.subplots()
        ax.scatter(harian["hujan_mm"], harian["struk"])
        ax.set_title("Hujan dan banyaknya struk per hari per cabang")
        ax.set_xlabel("Curah hujan (mm)")
        ax.set_ylabel("Struk per hari");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-5-scatter-polos.png',
        'Grafik titik biru curah hujan dan struk per hari. Ada kolom titik yang rapat di curah hujan 0 dari sekitar 12 sampai 65 struk. Titik lain tersebar di 1 sampai 50 milimeter antara sekitar 13 dan 56 struk, dengan beberapa titik jauh di 54 dan 91 milimeter. Titik di sebelah kanan cenderung sedikit lebih rendah.',
        563,
        454,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Setiap titik adalah satu hari di satu cabang. Hubungannya samar tetapi ada, titik di sebelah kanan, hari yang lebih hujan, cenderung sedikit lebih rendah. Satu hari di 91 milimeter jauh terpisah dari yang lain, dan 24 struknya tidak terlalu rendah. Grafik ini juga menyembunyikan sesuatu. Kolom titik di curah hujan 0 berisi 228 titik, tetapi karena saling menutupi, ia terlihat seperti garis tipis yang tidak lebih tebal dari wilayah lain.',
      ),

      h2('2. Titik yang saling menutupi'),
      code(
        'python',
        `
        fig, ax = plt.subplots()
        for cabang in ["Bandung", "Bogor", "Depok"]:
            bagian = harian[harian["cabang"] == cabang]
            ax.scatter(bagian["hujan_mm"], bagian["struk"], s=16, alpha=0.5, label=cabang)
        ax.set_title("Hujan dan banyaknya struk per hari per cabang")
        ax.set_xlabel("Curah hujan (mm)")
        ax.set_ylabel("Struk per hari")
        ax.legend(title="Cabang");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-5-per-cabang.png',
        'Grafik titik yang sama dengan titik lebih kecil dan setengah transparan, diwarnai per cabang, Bandung biru, Bogor oranye, Depok merah. Titik Bandung cenderung paling tinggi dan Depok paling rendah. Di kolom curah hujan 0, titik merah Depok yang digambar terakhir menutupi sebagian besar titik cabang lain. Legenda berjudul Cabang di kanan atas.',
        563,
        454,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Tiga perubahan. `s=16` mengecilkan titik, dan `alpha=0.5` membuatnya setengah transparan, sehingga tempat yang dipenuhi banyak titik terlihat lebih pekat. Lalu perulangan menggambar satu kelompok titik per cabang dengan warnanya sendiri, warna yang sama dengan sub-bab 3.2 dan 3.3. Bandung cenderung paling tinggi dan Depok paling rendah, sesuai banyaknya struk per cabang di sub-bab 2.1.',
      ),
      p(
        'Di kolom curah hujan 0 ada masalah yang tidak hilang oleh transparansi. Cabang digambar berurutan, dan titik Depok yang digambar terakhir menutupi titik Bandung dan Bogor di bawahnya, sehingga kolom itu terlihat hampir seluruhnya merah. Grafik scatter dengan banyak kelompok selalu punya masalah urutan gambar ini. Bila satu kelompok yang penting, gambar kelompok itu paling akhir. Bila semua sama penting, pisahkan ke beberapa grafik, seperti di sub-bab 3.6.',
      ),

      h2('3. Memisahkan pengaruh bulan'),
      p(
        'Pertanyaan sebenarnya dari sub-bab 2.4 masih belum terjawab. Apakah hari hujan sepi karena hujannya, atau karena hari-hari hujan kebanyakan jatuh di bulan yang memang sepi? Satu cara memisahkannya adalah membandingkan hari hujan dan hari kering di dalam periode yang sama. Dimas memakai satu cabang, Bogor, yang paling banyak hari hujannya, 115 dari 181 hari menurut `cuaca.csv`, dan memberi warna menurut periode.',
      ),
      code(
        'python',
        `
        bogor = harian[harian["cabang"] == "Bogor"].copy()
        bogor["periode"] = (bogor["tanggal"].dt.month <= 3).map({True: "Januari sampai Maret", False: "April sampai Juni"})
        fig, ax = plt.subplots()
        for periode in ["Januari sampai Maret", "April sampai Juni"]:
            bagian = bogor[bogor["periode"] == periode]
            ax.scatter(bagian["hujan_mm"], bagian["struk"], s=20, alpha=0.6, label=periode)
        ax.set_title("Bogor, hujan dan struk per hari menurut periode")
        ax.set_xlabel("Curah hujan (mm)")
        ax.set_ylabel("Struk per hari")
        ax.legend();
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-5-bogor-periode.png',
        'Grafik titik Bogor dengan dua warna. Titik biru Januari sampai Maret umumnya lebih rendah, kebanyakan di bawah 40 struk walau ada yang sampai 55, dan lebih banyak tersebar di curah hujan di atas 0. Titik oranye April sampai Juni umumnya lebih tinggi, sekitar 22 sampai 56 struk, dan banyak berkumpul di curah hujan 0. Di dalam setiap warna, titik di sebelah kanan cenderung lebih rendah.',
        563,
        454,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        '`.copy()` dari sub-bab 4.3 kategori Python untuk Data membuat `bogor` salinan tersendiri, karena kolom `periode` akan ditambahkan kepadanya. Kedua warna memperlihatkan dua hal sekaligus. Titik oranye April sampai Juni lebih tinggi dan lebih banyak di curah hujan 0, dan titik biru Januari sampai Maret lebih rendah dan lebih sering hujan. Itulah pengaruh bulan yang dicurigai di sub-bab 2.4, kini terlihat langsung.',
      ),
      code(
        'python',
        `
        bogor.groupby(["periode", bogor["hujan_mm"] > 20])["struk"].mean().round(1)
        `,
      ),
      code(
        'text',
        `
        periode               hujan_mm
        April sampai Juni     False       38.6
                              True        33.2
        Januari sampai Maret  False       31.0
                              True        24.6
        Name: struk, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tetapi di dalam setiap warna, titik di sebelah kanan tetap lebih rendah, dan angka ini menegaskannya. Di April sampai Juni, hari hujan lebat di atas 20 milimeter rata-rata 33,2 struk, dibanding 38,6 di hari lain. Di Januari sampai Maret, 24,6 dibanding 31,0. Pengaruh hujan tetap ada setelah periodenya disamakan. Jadi jawabannya keduanya. Bulan berpengaruh, dan hujan juga berpengaruh, dan perbandingan sederhana di sub-bab 2.4 mencampur keduanya.',
      ),
      p(
        'Ini belum bukti sebab-akibat. Masih mungkin ada besaran lain yang berubah bersama hujan, misalnya hari libur. Bab statistika memberi alat untuk mengukur seberapa yakin kesimpulan ini, dan seberapa besar selisih yang bisa saja muncul karena kebetulan.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu sebelum menjalankan. Di Bogor, periode mana yang punya lebih banyak hari hujan, dan berapa rata-rata struk per harinya?',
      ),
      code(
        'python',
        `
        bogor.groupby("periode").agg(hari=("struk", "size"), hari_hujan=("hujan_mm", lambda h: (h > 0).sum()), struk=("struk", "mean")).round(1)
        `,
      ),
      code(
        'text',
        `
                              hari  hari_hujan  struk
        periode
        April sampai Juni       91          46   38.1
        Januari sampai Maret    90          69   29.9
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Januari sampai Maret punya 69 hari hujan dari 90, sedangkan April sampai Juni 46 dari 91, dan rata-rata struknya 29,9 dibanding 38,1. Fungsi kecil `lambda h: (h > 0).sum()` dari sub-bab 2.7 menghitung hari hujan di setiap kelompok. Tabel ini menjelaskan kenapa perbandingan di sub-bab 2.4 bercampur. Hari hujan menumpuk di periode yang memang lebih sepi.',
      ),

      h2('Rangkuman'),
      ul(
        '`ax.scatter(x, y)` menggambar satu titik per pengamatan untuk melihat hubungan dua besaran.',
        'Banyak titik di tempat yang sama saling menutupi. `s` yang lebih kecil dan `alpha` di bawah 1 membantu.',
        'Kelompok yang digambar terakhir menutupi kelompok sebelumnya. Atur urutannya, atau pisahkan ke beberapa grafik.',
        'Warna per kelompok bisa memperlihatkan besaran ketiga, seperti periode, yang mempengaruhi keduanya.',
        'Membandingkan di dalam kelompok yang sama memisahkan pengaruh yang bercampur.',
        'Hubungan di grafik scatter belum berarti sebab.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina sempat berencana memberi diskon khusus hari hujan untuk menarik pelanggan. Grafik periode Bogor membuatnya berpikir ulang tentang urutan masalahnya. Bulan-bulan awal tahun sepi bahkan di hari kering, dan diskon hari hujan tidak menyelesaikan itu. Ia memutuskan menguji diskon hujan hanya di Bogor selama satu bulan, sambil mencatat hasilnya, supaya bab statistika punya data untuk menilai apakah diskonnya benar-benar berpengaruh.',
      ),
      steps(
        {
          title: 'Ringkas ke satu titik per pengamatan yang bermakna',
          body: 'Di sini satu hari per cabang. Transaksi mentah bukan satuan yang tepat untuk hubungan dengan cuaca harian.',
        },
        {
          title: 'Atasi titik yang bertumpuk',
          body: 'Titik kecil dan transparan, dan urutan gambar yang disengaja.',
        },
        {
          title: 'Warnai dengan besaran yang dicurigai',
          body: 'Periode, cabang, atau hari libur. Bila warnanya memisah, besaran itu ikut berpengaruh.',
        },
        {
          title: 'Bandingkan di dalam kelompok yang sama',
          body: 'Bila hubungannya bertahan di setiap kelompok, ia tidak hanya bayangan dari besaran ketiga.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `ax.scatter(harian["hujan_mm"], harian["struk"].head(10))`),
      code(
        'text',
        `
        ValueError: x and y must be the same size
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, matplotlib 3.11.2' },
      ),
      p(
        'Setiap titik butuh pasangan x dan y, sehingga keduanya harus sama panjang. Di sini 543 nilai hujan dipasangkan dengan 10 nilai struk. Kesalahan ini biasanya terjadi setelah salah satu kolom disaring dan yang lain tidak. Ambil keduanya dari DataFrame yang sama, sesudah penyaringan.',
      ),
      code('python', `ax.scatter(harian["hujan_mm"], harian["struk"], c=harian["cabang"])`),
      code(
        'text',
        `
        ValueError: 'c' argument must be a color, a sequence of colors, or a sequence of numbers, not 0      Bandung
        1        Bogor
        2        Depok
        3      Bandung
        4        Bogor
                ...
        `,
        { caption: 'Awal baris terakhir traceback asli dari kernel Jupyter, dipotong' },
      ),
      p(
        'Argumen `c` mewarnai titik satu per satu, dan ia menerima warna atau angka, bukan nama cabang. Pesannya bahkan mencetak isi kolom yang diberikan. Untuk mewarnai per kelompok dengan legenda, cara yang paling jelas adalah perulangan seperti di bagian 2, satu `ax.scatter` per kelompok dengan `label`-nya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: x and y must be the same size`',
            'Panjang x dan y berbeda',
            'Ambil keduanya dari tabel yang sama',
          ],
          [
            "`ValueError: 'c' argument must be a color, a sequence of colors, or a sequence of numbers`",
            'Nama kategori diberikan ke `c`',
            'Perulangan per kelompok dengan `label`',
          ],
          [
            'Tidak ada error, ratusan titik terlihat seperti sedikit',
            'Titik saling menutupi',
            '`s` lebih kecil dan `alpha` di bawah 1',
          ],
          [
            'Tidak ada error, satu warna mendominasi',
            'Kelompok terakhir menutupi yang lain',
            'Atur urutan gambar atau pisahkan grafiknya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpulkan hujan membuat sepi dari satu grafik',
            'Titiknya cenderung turun',
            'Bulan yang sepi juga bulan yang hujan. Pisahkan dulu',
          ],
          [
            'Menggambar transaksi mentah melawan cuaca',
            'Datanya paling lengkap',
            'Satu hari punya puluhan transaksi dengan cuaca yang sama, dan titiknya menumpuk',
          ],
          [
            'Titik besar dan pekat',
            'Bawaan matplotlib',
            '228 hari kering terlihat seperti garis tipis',
          ],
          [
            'Mengabaikan titik yang jauh terpisah',
            'Hanya satu titik',
            'Hari 91 milimeter layak diperiksa, karena bisa kesalahan data atau kejadian khusus',
          ],
        ],
      ),
      callout(
        'tip',
        'Satu pertanyaan, satu besaran ketiga',
        'Setiap kali grafik scatter memperlihatkan hubungan, tanyakan apa yang berubah bersama kedua besaran itu. Di Kopi Pagi, bulan. Di data lain, mungkin hari libur, lokasi, atau umur. Mewarnai titik dengan besaran itu adalah pemeriksaan termurah sebelum menyimpulkan apa pun.',
      ),

      references(
        {
          label: 'matplotlib.axes.Axes.scatter',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.scatter.html',
          source: 'matplotlib',
          note: 'Argumen s, c, dan alpha',
        },
        {
          label: 'pandas.DataFrame.merge',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html',
          source: 'pandas',
          note: 'validate one_to_one',
        },
      ),
    ],
  ),
  written(
    'beberapa-grafik',
    'Beberapa Grafik Sekaligus',
    16,
    'Menyusun beberapa grafik dalam satu Figure, dari subplots dengan baris dan kolom, axes sebagai array, sharey dan sharex, label yang bertabrakan dan layout constrained, dua ukuran berbeda satuan sebagai pengganti sumbu ganda, sampai batas sumbu bersama yang diam-diam memotong data.',
    [
      p(
        'Di sub-bab 3.5, tiga cabang dalam satu grafik scatter saling menutupi, dan titik Depok yang digambar terakhir menyembunyikan titik cabang lain. Di sub-bab 3.3, batang berkelompok bekerja untuk tiga cabang tetapi tidak untuk tujuh menu. Masalah keduanya sama. Terlalu banyak kelompok dijejalkan ke satu grafik.',
      ),
      p(
        'Jalan keluarnya adalah beberapa grafik kecil berdampingan dengan skala yang sama, satu per kelompok, yang dalam dunia visualisasi data disebut small multiples. Sub-bab ini membuat beberapa Axes dalam satu Figure, mengatur skalanya, merapikan tata letaknya, dan memakai cara yang sama untuk menghindari grafik bersumbu ganda.',
      ),

      terms(
        {
          term: 'small multiples',
          meaning:
            'Beberapa grafik kecil dengan bentuk dan skala yang sama, satu per kelompok, disusun berdampingan supaya mudah dibandingkan. Istilah ini biasanya tidak diterjemahkan.',
        },
        {
          term: 'axes',
          meaning:
            'Nama yang lazim untuk kumpulan Axes hasil `plt.subplots(baris, kolom)`. Isinya array NumPy dari sub-bab 3.2 kategori Python untuk Data, sehingga diambil satu per satu dengan indeks seperti `axes[0]`, atau diulang dengan `for ax in axes.flat`.',
        },
        {
          term: 'sharex dan sharey',
          meaning:
            'Argumen `plt.subplots` yang membuat semua grafik memakai skala sumbu datar atau tegak yang sama. Tanpa itu, setiap grafik memilih skalanya sendiri, dan perbandingan antar grafik bisa menyesatkan.',
        },
        {
          term: 'layout constrained',
          meaning:
            'Pengaturan `layout="constrained"` di `plt.subplots` yang menggeser grafik supaya judul dan label tidak saling bertabrakan. Panduannya di dokumentasi matplotlib disebut constrained layout.',
        },
        {
          term: 'suptitle',
          meaning:
            'Method Figure untuk satu judul di atas semua grafik, `fig.suptitle("...")`, berbeda dengan `ax.set_title` yang menjadi judul satu grafik.',
        },
        {
          term: 'sumbu ganda',
          meaning:
            'Grafik dengan dua sumbu tegak berbeda skala, satu di kiri dan satu di kanan, istilah Inggrisnya dual axis. Dihindari di materi ini, alasannya di bagian 4 dan sub-bab 3.7.',
        },
      ),

      h2('1. Satu grafik per cabang'),
      code(
        'python',
        `
        import matplotlib.pyplot as plt
        import pandas as pd
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        harian = df.groupby(["tanggal", "cabang"], as_index=False).agg(struk=("no_struk", "nunique"))
        harian = harian.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="one_to_one")
        fig, axes = plt.subplots(1, 3, figsize=(12, 4), sharey=True)
        for ax, cabang, warna in zip(axes, ["Bandung", "Bogor", "Depok"], ["C0", "C1", "C2"]):
            bagian = harian[harian["cabang"] == cabang]
            ax.scatter(bagian["hujan_mm"], bagian["struk"], s=16, alpha=0.5, color=warna)
            ax.set_title(cabang)
            ax.set_xlabel("Curah hujan (mm)")
        axes[0].set_ylabel("Struk per hari")
        fig.suptitle("Hujan dan struk per hari, satu grafik per cabang");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-6-per-cabang.png',
        'Tiga grafik titik berdampingan berjudul Bandung, Bogor, dan Depok, dengan sumbu tegak yang sama dari sekitar 10 sampai 65 struk per hari. Titik Bandung biru paling tinggi, Bogor oranye di tengah, Depok merah paling rendah. Di setiap grafik ada kolom titik di curah hujan 0. Sumbu datar berbeda, Bandung sampai sekitar 43, Bogor sampai sekitar 53, dan Depok sampai sekitar 91 milimeter.',
        997,
        411,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        '`plt.subplots(1, 3)` membuat satu baris tiga grafik, dan `figsize=(12, 4)` membuat kanvasnya lebar, 12 kali 4 inci, supaya ketiganya tidak sempit. `sharey=True` membuat ketiga grafik memakai skala tegak yang sama. `zip` dari sub-bab 2.6 kategori Python untuk Data memasangkan setiap Axes dengan nama dan warna cabangnya, warna yang sama dengan sub-bab 3.2, sehingga satu perulangan mengisi ketiga grafik.',
      ),
      p(
        'Masalah titik yang saling menutupi di sub-bab 3.5 hilang. Kolom curah hujan 0 setiap cabang kini terlihat utuh, dan karena skala tegaknya sama, perbandingan antar cabang tetap jujur. Bandung paling tinggi dan Depok paling rendah, dan di ketiganya hari yang lebih hujan cenderung lebih rendah.',
      ),
      p(
        'Ada satu hal yang perlu diwaspadai. Hanya sumbu tegak yang dibagi. Sumbu datarnya berbeda, Bandung sampai sekitar 43 milimeter dan Depok sampai sekitar 91, karena satu hari hujan sangat lebat di Depok. Kemiringan titik di grafik Depok terlihat lebih landai hanya karena sumbunya lebih panjang. Bila kemiringan antar grafik akan dibandingkan, tambahkan `sharex=True` juga.',
      ),
      code('python', `type(axes), axes.shape`),
      code('text', `(numpy.ndarray, (3,))`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`axes` adalah array NumPy berisi tiga Axes. `axes[0]` adalah grafik Bandung, dan karena sumbu tegaknya dibagi, label `Struk per hari` cukup ditulis sekali di grafik pertama.',
      ),

      h2('2. Label yang bertabrakan'),
      p(
        'Dengan dua baris grafik, judul baris bawah bisa menabrak label sumbu baris atas. Contoh berikut sengaja memakai judul dan label yang panjang.',
      ),
      code(
        'python',
        `
        fig, axes = plt.subplots(2, 2)
        for ax in axes.flat:
            ax.plot([1, 2, 3], [1000000, 3000000, 2000000])
            ax.set_title("Judul yang cukup panjang untuk grafik ini")
            ax.set_xlabel("Label sumbu datar")
            ax.set_ylabel("Label sumbu tegak");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-6-tanpa-layout.png',
        'Empat grafik dalam dua baris dua kolom yang saling bertabrakan. Judul grafik kanan menimpa judul grafik kiri, judul baris bawah menimpa label sumbu datar baris atas, dan label sumbu tegak grafik kanan menimpa grafik kiri.',
        646,
        469,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        '`axes.flat` mengurutkan grid dua kali dua menjadi empat Axes berurutan, supaya satu perulangan cukup. Hasilnya berantakan. Judul menimpa judul, judul baris bawah menimpa label baris atas, dan label tegak menimpa grafik di sebelahnya. matplotlib membagi kanvas sama rata tanpa memperhitungkan panjang teks.',
      ),
      code(
        'python',
        `
        fig, axes = plt.subplots(2, 2, layout="constrained")
        for ax in axes.flat:
            ax.plot([1, 2, 3], [1000000, 3000000, 2000000])
            ax.set_title("Judul yang cukup panjang untuk grafik ini")
            ax.set_xlabel("Label sumbu datar")
            ax.set_ylabel("Label sumbu tegak");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-6-constrained.png',
        'Empat grafik yang sama dengan layout constrained. Jarak antar baris kini cukup sehingga label sumbu datar dan judul baris bawah tidak bertabrakan, dan label sumbu tegak tidak menimpa grafik. Judul yang panjang masih saling menyentuh di antara kolom kiri dan kanan.',
        699,
        491,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        '`layout="constrained"` menggeser grafik supaya judul, label, dan angka sumbu punya tempat. Tabrakan antar baris hilang. Tetapi perhatikan baris judul. Judul yang lebih lebar dari grafiknya masih bersentuhan dengan judul di sebelahnya, karena tata letak hanya bisa menggeser grafik, tidak bisa memendekkan teks. Di grid, judul setiap grafik sebaiknya pendek, cukup nama kelompoknya, dan kalimat lengkapnya dipindah ke `fig.suptitle`, seperti di bagian 1.',
      ),

      h2('3. Pengganti sumbu ganda'),
      p(
        'Bu Rina ingin melihat omzet dan banyaknya struk mingguan sekaligus, untuk melihat apakah keduanya tumbuh bersama. Satuannya berbeda, rupiah dan struk, dan banyak tutorial menyelesaikannya dengan sumbu ganda, omzet di kiri dan struk di kanan. Materi ini tidak memakainya, karena di grafik bersumbu ganda pembuat grafik bebas mengatur kedua skala sehingga kedua garis tampak berimpit atau berjauhan sesuka hati, dan pertemuan kedua garis itu tidak berarti apa-apa. Penggantinya, dua grafik bertumpuk yang berbagi sumbu waktu.',
      ),
      code(
        'python',
        `
        harian_total = df.set_index("tanggal").resample("D").agg(omzet=("total", "sum"), struk=("no_struk", "nunique"))
        mingguan = harian_total.resample("W").agg(omzet=("omzet", "sum"), struk=("struk", "sum"), hari=("omzet", "size"))
        mingguan = mingguan[mingguan["hari"] == 7]
        fig, (atas, bawah) = plt.subplots(2, 1, sharex=True, layout="constrained")
        atas.plot(mingguan.index, mingguan["omzet"] / 1_000_000, marker="o")
        atas.set_ylabel("Omzet (juta rupiah)")
        atas.set_ylim(bottom=0)
        atas.set_title("Omzet dan struk per minggu penuh")
        bawah.plot(mingguan.index, mingguan["struk"], marker="o", color="#656364")
        bawah.set_ylabel("Struk")
        bawah.set_ylim(bottom=0);
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-6-omzet-struk.png',
        'Dua grafik garis bertumpuk dengan sumbu waktu yang sama. Atas, omzet per minggu penuh dari sekitar 17 juta naik ke sekitar 25 juta, dengan lompatan di akhir Maret. Bawah, struk per minggu dari sekitar 550 naik ke sekitar 820, dengan bentuk naik turun yang hampir sama dan lompatan di minggu yang sama.',
        651,
        491,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        '`resample` dari sub-bab 2.6 meringkas omzet dan struk harian, lalu mingguan, dan hanya minggu penuh yang disimpan. `fig, (atas, bawah) = ...` langsung memberi nama kedua Axes, karena array dua elemen bisa dibongkar ke dua nama. `sharex=True` membuat garis waktunya sejajar, sehingga minggu yang sama selalu tegak lurus satu sama lain. Setiap grafik punya sumbu tegaknya sendiri, dengan satuan yang jelas, dan keduanya dimulai dari nol.',
      ),
      p(
        'Kedua garis hampir sama bentuknya, termasuk lompatan di akhir Maret. Artinya omzet tumbuh karena lebih banyak kunjungan, bukan karena belanja per kunjungan naik. `(mingguan["omzet"] / mingguan["struk"]).round(0).agg(["min", "max"])` memastikannya, belanja per struk mingguan hanya bergerak antara 29.234 dan 31.823 rupiah. Kesimpulan yang sama dengan boxplot di sub-bab 3.4, kini dari arah lain.',
      ),

      h2('4. Batas sumbu bersama yang memotong data'),
      p(
        'Dimas lalu membuat small multiples untuk tujuh menu, gelas per minggu, dari tabel lebar `unstack("menu")` yang dijanjikan di sub-bab 2.6. Ia ingin setiap grafik dimulai dari nol, jadi ia menulis `ax.set_ylim(bottom=0)` di dalam perulangan.',
      ),
      code(
        'python',
        `
        menu_mingguan = df.set_index("tanggal").groupby("menu")["jumlah"].resample("W").sum().unstack("menu")
        menu_mingguan = menu_mingguan.loc[mingguan.index]
        fig, axes = plt.subplots(2, 4, figsize=(12, 5), sharex=True, sharey=True, layout="constrained")
        for ax, menu in zip(axes.flat, menu_mingguan.columns):
            ax.plot(menu_mingguan.index, menu_mingguan[menu], color="C0")
            ax.set_title(menu)
            ax.set_ylim(bottom=0)
            ax.tick_params(axis="x", labelrotation=45)
        axes.flat[-1].axis("off")
        fig.suptitle("Gelas dan potong per minggu penuh, satu grafik per menu");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-6-menu-terpotong.png',
        'Tujuh grafik garis kecil dalam dua baris, satu per menu, dengan sumbu tegak yang sama dari 0 sampai sekitar 230. Grafik Kopi susu hampir kosong, hanya potongan garis kecil di pojok kiri atas, karena garisnya berada di atas batas sumbu. Garis Teh tarik terpotong di bagian atas di akhir periode. Petak kedelapan kosong tanpa sumbu.',
        1211,
        511,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Tidak ada error, tetapi grafik kopi susu, menu terlaris, hampir kosong, dan teh tarik terpotong di atas. Penyebabnya gabungan dua hal. Dengan `sharey=True`, ketujuh grafik berbagi satu sumbu tegak. `set_ylim(bottom=0)` di putaran pertama menetapkan batas sumbu bersama itu dari data americano saja, batas atas sekitar 230, dan menetapkan batas berarti berhenti menyesuaikan diri. Data menu berikutnya yang lebih besar digambar di luar batas itu, terpotong tanpa peringatan.',
      ),
      code(
        'python',
        `
        fig, axes = plt.subplots(2, 4, figsize=(12, 5), sharex=True, sharey=True, layout="constrained")
        for ax, menu in zip(axes.flat, menu_mingguan.columns):
            ax.plot(menu_mingguan.index, menu_mingguan[menu], color="C0")
            ax.set_title(menu)
            ax.tick_params(axis="x", labelrotation=45)
        axes.flat[0].set_ylim(bottom=0)
        axes.flat[-1].axis("off")
        fig.suptitle("Gelas dan potong per minggu penuh, satu grafik per menu");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-6-menu.png',
        'Tujuh grafik garis kecil yang sama, kini sumbu tegaknya 0 sampai sekitar 357 dan semua garis terlihat utuh. Kopi susu paling tinggi, dari sekitar 210 naik ke sekitar 345 di akhir Maret lalu sekitar 300 sampai 340. Menu lain antara sekitar 100 dan 260, sebagian besar naik pelan. Petak kedelapan kosong tanpa sumbu.',
        1211,
        511,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Satu baris dipindah keluar dari perulangan. `set_ylim(bottom=0)` kini dipanggil sekali, sesudah ketujuh menu tergambar, sehingga batas atasnya dihitung dari semua data, 357,3, dan karena sumbunya dibagi, satu panggilan berlaku untuk semua. Kopi susu kini terlihat jauh di atas menu lain, dengan puncak 345 gelas seminggu. `axes.flat[-1].axis("off")` menyembunyikan petak kedelapan, karena grid dua kali empat punya delapan tempat untuk tujuh menu. `ax.tick_params(axis="x", labelrotation=45)` memiringkan tanggal supaya tidak bertabrakan di grafik yang sempit.',
      ),

      h2('Coba sendiri'),
      p(
        'Grid dua kali empat punya berapa Axes, dan berapa menu yang digambar? Tebak dulu, lalu jalankan `len(axes.flat), len(menu_mingguan.columns)`.',
      ),
      code('text', `(8, 7)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Delapan tempat, tujuh menu. `zip` berhenti di daftar yang lebih pendek, sehingga perulangan hanya mengisi tujuh grafik, dan petak terakhir tetap kosong dengan sumbu tanpa isi. Itu sebabnya `axes.flat[-1].axis("off")` perlu. Coba hapus baris itu dan lihat petak kosongnya. Bila banyaknya kelompok berubah bulan depan, misalnya menu kedelapan, grid dan baris itu ikut disesuaikan.',
      ),

      h2('Rangkuman'),
      ul(
        '`plt.subplots(baris, kolom)` membuat beberapa Axes sekaligus dalam array `axes`. Ulangi dengan `axes.flat` atau `zip`.',
        'Small multiples, satu grafik per kelompok dengan skala yang sama, menyelesaikan titik yang saling menutupi dan kelompok yang terlalu banyak.',
        '`sharey` dan `sharex` membuat skala sama. Sumbu yang tidak dibagi bisa membuat kemiringan antar grafik menyesatkan.',
        '`layout="constrained"` mencegah judul dan label bertabrakan, tetapi tidak memendekkan teks. Judul grafik di grid dibuat pendek, kalimat lengkapnya di `fig.suptitle`.',
        'Dua ukuran berbeda satuan digambar sebagai dua grafik bertumpuk dengan `sharex=True`, bukan satu grafik bersumbu ganda.',
        'Dengan sumbu bersama, atur batas sumbu sesudah semua data tergambar. Di dalam perulangan, batasnya dikunci dari grafik pertama dan data lain terpotong tanpa peringatan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Grafik tujuh menu menjadi lampiran laporan bulanan, dan dari situ Bu Rina melihat sesuatu yang tidak terlihat di grafik batang menu sub-bab 3.3. Kopi susu naik dari 246 gelas di minggu yang berakhir 15 Maret menjadi 345 dua minggu kemudian, kenaikan terbesar di antara tujuh menu, tepat sebelum harganya naik pada 1 April. Grafik tidak menjelaskan kenapa. Ia hanya menunjuk tempat yang perlu diperiksa, dan pemeriksaannya adalah pekerjaan bab statistika.',
      ),
      steps(
        {
          title: 'Satu grafik per kelompok',
          body: 'Bila satu grafik berisi lebih dari tiga atau empat kelompok, atau titiknya saling menutupi.',
        },
        {
          title: 'Bagi skala yang akan dibandingkan',
          body: '`sharey` untuk membandingkan tinggi, `sharex` untuk membandingkan waktu atau kemiringan.',
        },
        {
          title: 'Atur batas sesudah semua tergambar',
          body: 'Satu `set_ylim` setelah perulangan, bukan di dalamnya.',
        },
        {
          title: 'Rapikan tata letak',
          body: '`layout="constrained"`, judul pendek per grafik, kalimat lengkap di `fig.suptitle`.',
        },
        {
          title: 'Hindari sumbu ganda',
          body: 'Dua satuan berbeda, dua grafik bertumpuk.',
        },
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        fig, axes = plt.subplots(1, 3)
        axes.plot([1, 2], [3, 4])
        `,
      ),
      code(
        'text',
        `
        AttributeError: 'numpy.ndarray' object has no attribute 'plot'
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, matplotlib 3.11.2' },
      ),
      p(
        'Dengan lebih dari satu grafik, `plt.subplots` mengembalikan array Axes, bukan satu Axes, dan array tidak punya method `plot`. Pilih satu grafiknya, `axes[0].plot(...)`, atau ulangi semuanya. Kebiasaan menulis `fig, ax = plt.subplots()` dari sub-bab 3.1 yang biasanya membuat kesalahan ini, karena `ax` dan `axes` terlihat mirip.',
      ),
      code('python', `axes[3]`),
      code(
        'text',
        `
        IndexError: index 3 is out of bounds for axis 0 with size 3
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Tiga grafik bernomor 0, 1, dan 2, sama seperti indeks list dan array di kategori Python untuk Data. Untuk grid dua dimensi seperti dua kali empat, indeksnya dua angka, `axes[1, 2]` untuk baris kedua kolom ketiga, atau satu angka lewat `axes.flat[6]`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`AttributeError: 'numpy.ndarray' object has no attribute 'plot'`",
            'Method dipanggil pada array Axes',
            '`axes[0].plot(...)` atau perulangan',
          ],
          [
            '`IndexError: index 3 is out of bounds for axis 0 with size 3`',
            'Indeks di luar banyaknya grafik',
            'Mulai dari 0, atau pakai `axes.flat`',
          ],
          [
            'Tidak ada error, judul dan label bertabrakan',
            'Tata letak bawaan tidak memperhitungkan teks',
            '`layout="constrained"` dan judul pendek',
          ],
          [
            'Tidak ada error, grafik tertentu kosong atau terpotong',
            '`set_ylim` di dalam perulangan dengan `sharey`',
            'Panggil sekali sesudah perulangan',
          ],
          [
            'Tidak ada error, ada petak kosong bersumbu',
            'Grid lebih besar dari banyaknya kelompok',
            '`axis("off")` pada petak sisa',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Small multiples tanpa `sharey`',
            'Setiap grafik terlihat penuh',
            'Skala berbeda, cabang kecil terlihat sama besar dengan cabang besar',
          ],
          [
            'Hanya membagi sumbu tegak',
            'Yang dibandingkan tingginya',
            'Kemiringan antar grafik menyesatkan bila sumbu datarnya berbeda',
          ],
          [
            'Sumbu ganda untuk dua satuan',
            'Satu grafik terlihat ringkas',
            'Skala kedua sumbu bisa diatur sesuka hati, dan pertemuan garisnya tidak bermakna',
          ],
          [
            '`set_ylim` di dalam perulangan dengan sumbu bersama',
            'Setiap grafik dimulai dari nol',
            'Batas dikunci dari grafik pertama, data menu terlaris terpotong',
          ],
          [
            'Judul panjang di setiap grafik grid',
            'Lebih jelas',
            'Judul bertabrakan, bahkan dengan layout constrained',
          ],
        ],
      ),
      callout(
        'tip',
        'Lihat setiap petak',
        'Grafik kopi susu yang hampir kosong di bagian 4 mudah terlewat, karena enam grafik lain terlihat wajar. Setiap kali membuat small multiples, periksa satu per satu bahwa setiap petak memperlihatkan seluruh datanya, terutama petak kelompok terbesar.',
      ),

      references(
        {
          label: 'Constrained layout guide',
          href: 'https://matplotlib.org/stable/users/explain/axes/constrainedlayout_guide.html',
          source: 'matplotlib',
        },
        {
          label: 'Shared axis',
          href: 'https://matplotlib.org/stable/gallery/subplots_axes_and_figures/shared_axis_demo.html',
          source: 'matplotlib',
          note: 'sharex dan sharey',
        },
        {
          label: 'matplotlib.figure.Figure.suptitle',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.figure.Figure.suptitle.html',
          source: 'matplotlib',
        },
      ),
    ],
  ),
  written(
    'grafik-yang-jujur',
    'Grafik yang Jujur',
    16,
    'Mengenali grafik yang menyesatkan dengan data yang benar, dari batang bersumbu terpotong yang membesarkan selisih hampir lima kali, sumbu ganda yang bisa dibuat bercerita apa saja, pie untuk nilai yang mirip, warna yang berpindah saat kelompok berkurang, sampai warna bawaan matplotlib yang sulit dibedakan pembaca buta warna.',
    [
      p(
        'Semua grafik di bab ini dibuat dari data yang benar, dan semuanya bisa dibuat menyesatkan tanpa mengubah satu angka pun. Grafik yang menyesatkan jarang dibuat dengan niat buruk. Lebih sering ia muncul karena pembuatnya menerima pilihan bawaan, mengikuti kebiasaan yang terlihat di tempat lain, atau ingin perbedaan terlihat lebih jelas.',
      ),
      p(
        'Sub-bab ini mengumpulkan lima cara grafik menyesatkan yang paling sering, masing-masing digambar dari data Kopi Pagi sehingga akibatnya terlihat, bukan hanya diceritakan. Setiap cara diikuti perbaikannya, dan sebagian besar perbaikannya sudah dipakai di sub-bab sebelumnya. Sub-bab ini menjelaskan kenapa.',
      ),

      terms(
        {
          term: 'sumbu terpotong',
          meaning:
            'Sumbu tegak yang tidak dimulai dari nol, istilah Inggrisnya truncated axis. Di grafik batang, ia membuat panjang batang tidak lagi sebanding dengan nilainya.',
        },
        {
          term: 'twinx',
          meaning:
            'Method Axes yang membuat Axes kedua dengan sumbu tegak sendiri di sisi kanan, berbagi sumbu datar. Inilah cara matplotlib membuat sumbu ganda.',
        },
        {
          term: 'pie',
          meaning:
            'Grafik lingkaran yang membagi satu keseluruhan menjadi irisan. Mata manusia menilai sudut dan luas jauh kurang teliti daripada panjang, sehingga irisan yang mirip besarnya sulit diurutkan.',
        },
        {
          term: 'buta warna',
          meaning:
            'Kesulitan membedakan sebagian warna, istilah Inggrisnya color vision deficiency. Dokumentasi matplotlib menyebut bentuk yang paling umum adalah sulit membedakan merah dan hijau.',
        },
        {
          term: 'plt.style.context',
          meaning:
            'Cara memakai sebuah gaya untuk sementara, di dalam blok `with`. Sesudah blok selesai, gaya sebelumnya kembali dipakai.',
        },
      ),

      h2('1. Batang dengan sumbu terpotong'),
      code(
        'python',
        `
        import matplotlib.pyplot as plt
        import pandas as pd
        plt.style.use("petroff8")
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        juta = df.groupby("cabang")["total"].sum() / 1_000_000
        fig, ax = plt.subplots()
        ax.bar(juta.index, juta.values)
        ax.set_ylim(140, 220)
        ax.set_title("Omzet per cabang, sumbu dimulai dari 140")
        ax.set_ylabel("Omzet (juta rupiah)");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-7-sumbu-terpotong.png',
        'Grafik batang tiga cabang dengan sumbu tegak dari 140 sampai 220 juta. Batang Bandung tinggi sampai sekitar 214, Bogor sekitar 191, dan Depok sangat pendek di sekitar 151, sehingga Depok terlihat jauh lebih kecil dari cabang lain.',
        572,
        434,
        'Keluaran asli dari kernel Jupyter, matplotlib 3.11.2',
      ),
      p(
        'Angkanya sama dengan sub-bab 3.1, hanya sumbunya dimulai dari 140. Depok kini terlihat seperti cabang yang hampir tidak berjualan. Seberapa besar penyesatannya bisa dihitung.',
      ),
      code(
        'python',
        `
        asli = juta["Bandung"] / juta["Depok"]
        tampak = (juta["Bandung"] - 140) / (juta["Depok"] - 140)
        round(asli, 2), round(tampak, 1)
        `,
      ),
      code('text', `(np.float64(1.42), np.float64(6.8))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Omzet Bandung 1,42 kali Depok, tetapi batangnya 6,8 kali lebih tinggi, karena yang tergambar hanya bagian di atas 140. Grafik batang dibaca dari panjangnya, dan panjang batang berarti hanya bila ia diukur dari nol. Aturannya tegas. Batang selalu dimulai dari nol. Grafik garis berbeda, karena yang dibaca bentuk perubahannya, sehingga sumbunya boleh tidak dari nol, seperti dibahas di sub-bab 3.2, asalkan pembaca tidak diajak membandingkan tinggi.',
      ),

      h2('2. Sumbu ganda yang bisa bercerita apa saja'),
      code(
        'python',
        `
        harian = df.set_index("tanggal").resample("D").agg(omzet=("total", "sum"), struk=("no_struk", "nunique"))
        mingguan = harian.resample("W").agg(omzet=("omzet", "sum"), struk=("struk", "sum"), hari=("omzet", "size"))
        mingguan = mingguan[mingguan["hari"] == 7]
        fig, (kiri, kanan) = plt.subplots(1, 2, figsize=(11, 4), layout="constrained")
        for ax, batas_struk, judul in [(kiri, (500, 900), "Versi A"), (kanan, (0, 3000), "Versi B")]:
            ax.plot(mingguan.index, mingguan["omzet"] / 1_000_000, color="C0")
            ax.set_ylim(15, 28)
            ax.set_ylabel("Omzet (juta rupiah)", color="C0")
            ax.tick_params(axis="x", labelrotation=45)
            kedua = ax.twinx()
            kedua.plot(mingguan.index, mingguan["struk"], color="#656364")
            kedua.set_ylim(*batas_struk)
            kedua.set_ylabel("Struk", color="#656364")
            ax.set_title(judul)
        fig.suptitle("Data yang sama, dua sumbu ganda");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-7-sumbu-ganda.png',
        'Dua grafik bersumbu ganda dari data yang sama, omzet biru di sumbu kiri dan struk abu-abu di sumbu kanan. Di Versi A, sumbu kanan 500 sampai 900, dan kedua garis berimpit hampir sempurna, naik bersama. Di Versi B, sumbu kanan 0 sampai 3000, dan garis struk hampir datar di bawah sementara omzet naik tajam.',
        1111,
        411,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Kedua grafik memakai data yang sama dengan sub-bab 3.6. Versi A berkata omzet dan struk tumbuh bersama dengan sangat erat. Versi B berkata omzet tumbuh pesat sementara struk hampir tidak bergerak. Yang berbeda hanya satu angka, batas sumbu kanan. Dua sumbu tegak berarti dua skala yang dipilih terpisah, dan setiap pilihan skala menggeser garis kedua naik turun dan meregangkannya sesuka hati. Pertemuan dan jarak kedua garis tidak punya arti apa pun, padahal justru itu yang dibaca orang.',
      ),
      p(
        'Itulah alasan sub-bab 3.6 memakai dua grafik bertumpuk dengan `sharex=True`, dan kedua sumbu tegaknya dari nol. Setiap grafik punya skala yang jujur untuk satuannya, dan bentuk keduanya bisa dibandingkan tanpa ada yang bisa diatur untuk tampak berimpit. `(*batas_struk)` di kode ini membongkar pasangan angka menjadi dua argumen, bawah dan atas.',
      ),

      h2('3. Pie untuk nilai yang mirip'),
      code(
        'python',
        `
        gelas = df.groupby("menu")["jumlah"].sum()
        fig, ax = plt.subplots()
        ax.pie(gelas.values, labels=gelas.index)
        ax.set_title("Gelas dan potong per menu");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-7-pie.png',
        'Grafik lingkaran tujuh irisan untuk tujuh menu, masing-masing berwarna berbeda. Irisan Kopi susu merah paling besar. Irisan Americano biru, Croissant oranye, Latte ungu, dan Roti bakar zaitun hampir sama besar dan sulit diurutkan. Americano biru tua dan Teh tarik biru muda bersebelahan dengan warna yang mirip.',
        438,
        410,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Coba urutkan americano, croissant, dan roti bakar dari grafik ini. Dari sub-bab 2.1, angkanya 4.289, 4.442, dan 4.300 gelas dan potong, berbeda kurang dari 4 persen, dan sebagai sudut irisan perbedaan itu tidak terlihat. Grafik batang mendatar yang diurutkan di sub-bab 3.3 menjawab pertanyaan yang sama dengan jelas, karena mata membandingkan panjang jauh lebih teliti daripada sudut.',
      ),
      p(
        'Pie ini juga punya masalah kedua. Tujuh irisan butuh tujuh warna, dan warna americano biru tua serta teh tarik biru muda, dua warna `petroff8` yang mirip, kebetulan bersebelahan. Semakin banyak kategori, semakin banyak warna, dan semakin sulit dibedakan. Pie hanya cocok untuk sedikit bagian dengan perbedaan yang jelas, misalnya dua atau tiga bagian, dan bahkan di situ grafik batang biasanya tetap lebih mudah dibaca.',
      ),

      h2('4. Warna yang berpindah saat kelompok berkurang'),
      code(
        'python',
        `
        per_cabang = df.set_index("tanggal").groupby("cabang")["total"].resample("W").sum().unstack("cabang") / 1_000_000
        per_cabang = per_cabang.loc[mingguan.index]
        fig, ax = plt.subplots()
        for cabang in ["Bogor", "Depok"]:
            ax.plot(per_cabang.index, per_cabang[cabang], label=cabang)
        ax.set_title("Bogor dan Depok, warna mengikuti urutan gambar")
        ax.set_ylabel("Omzet (juta rupiah)")
        ax.set_ylim(bottom=0)
        ax.legend();
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-7-warna-urutan.png',
        'Grafik dua garis omzet mingguan. Bogor kini berwarna biru dan Depok oranye, padahal di grafik lain bab ini Bogor oranye dan Depok merah. Legenda di kiri atas.',
        569,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Bandung tidak digambar, dan warna kedua cabang lain bergeser. Bogor kini biru, warna yang sepanjang bab ini milik Bandung, dan Depok oranye, warna Bogor. matplotlib memberi warna menurut urutan garis digambar, bukan menurut nama cabangnya. Pembaca yang sudah belajar dari sub-bab 3.2 bahwa biru adalah Bandung akan salah membaca grafik ini, walau legendanya benar. Perbaikannya, ikat warna ke cabangnya dengan dict.',
      ),
      code(
        'python',
        `
        warna_cabang = {"Bandung": "C0", "Bogor": "C1", "Depok": "C2"}
        fig, ax = plt.subplots()
        for cabang in ["Bogor", "Depok"]:
            ax.plot(per_cabang.index, per_cabang[cabang], label=cabang, color=warna_cabang[cabang])
        ax.set_title("Bogor dan Depok, warna mengikuti cabang")
        ax.set_ylabel("Omzet (juta rupiah)")
        ax.set_ylim(bottom=0)
        ax.legend();
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-7-warna-cabang.png',
        'Grafik dua garis yang sama, kini Bogor berwarna oranye dan Depok merah, sama dengan grafik lain di bab ini. Legenda di kiri atas.',
        569,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Dengan `warna_cabang`, Bogor selalu `"C1"`, oranye, dan Depok selalu `"C2"`, merah, berapa pun cabang yang digambar dan dalam urutan apa pun. Simpan dict seperti ini sekali di awal notebook, di sel yang sama dengan `plt.style.use`, dan pakai di setiap grafik.',
      ),

      h2('5. Warna yang tidak bisa dibedakan semua pembaca'),
      code(
        'python',
        `
        with plt.style.context("default"):
            fig, ax = plt.subplots()
            for cabang in per_cabang.columns:
                ax.plot(per_cabang.index, per_cabang[cabang], label=cabang)
            ax.set_title("Warna bawaan matplotlib untuk tiga cabang")
            ax.set_ylabel("Omzet (juta rupiah)")
            ax.set_ylim(bottom=0)
            ax.legend()
        plt.rcParams["axes.prop_cycle"].by_key()["color"][:3]
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-7-warna-bawaan.png',
        'Grafik tiga garis omzet mingguan dengan warna bawaan matplotlib, Bandung biru, Bogor oranye, dan Depok hijau. Bentuk garisnya sama dengan grafik per cabang di sub-bab 3.2.',
        578,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      code('text', `['#1845fb', '#ff5e02', '#c91f16']`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`plt.style.context("default")` memakai gaya bawaan matplotlib hanya di dalam blok `with`, sehingga grafik ini memperlihatkan warna yang dilihat pembaca yang tidak memasang gaya apa pun, biru, oranye, dan hijau. Baris terakhir, di luar blok, membaca daftar warna yang sedang berlaku lewat `plt.rcParams["axes.prop_cycle"].by_key()["color"]`, dan `[:3]` mengambil tiga yang pertama. Hasilnya membuktikan gaya `petroff8` kembali berlaku, karena tiga warna pertamanya adalah biru, oranye, dan merah gaya itu.',
      ),
      p(
        'Untuk sebagian besar pembaca, hijau dan oranye mudah dibedakan. Dokumentasi matplotlib sendiri mengingatkan bahwa bentuk buta warna yang paling umum adalah sulit membedakan merah dan hijau. Sebelum memilih gaya untuk bab ini, penulis materi ini memeriksa tiga warna pertama dengan skrip validasi palet yang menyimulasikan beberapa jenis buta warna dan mengukur jarak antar warna. Skrip itu bukan bagian dari matplotlib. Hasilnya, hijau dan oranye bawaan hampir tidak terbedakan untuk protanopia, sejenis buta warna merah, dengan jarak 0,7, padahal targetnya minimal 8. Tiga warna pertama `petroff8` lulus semua pemeriksaan. Dokumentasi matplotlib menyebut gaya `petroff` dikembangkan Matthew A. Petroff untuk visualisasi data yang aksesibel.',
      ),
      p(
        'Warna bukan satu-satunya pembeda di grafik bab ini, dan itu disengaja. Setiap grafik dengan beberapa seri punya legenda berisi nama, dan grafik yang penting punya tabel angka di sampingnya, sehingga pembaca yang tidak bisa membedakan warna tetap punya jalan lain.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung berapa kali lebih tinggi batang Bandung dibanding Depok bila sumbu dimulai dari 100, bukan 140. Tebak dulu, lebih dekat ke 1,42 atau ke 6,8?',
      ),
      code(
        'python',
        `
        round((juta["Bandung"] - 100) / (juta["Depok"] - 100), 2), round(juta["Bandung"] / juta["Depok"], 2)
        `,
      ),
      code('text', `(np.float64(2.25), np.float64(1.42))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Dengan sumbu dari 100, batang Bandung tampak 2,25 kali Depok, masih jauh dari 1,42 yang sebenarnya. Semakin dekat awal sumbu ke nilai terkecil, semakin besar penyesatannya. Tidak ada angka awal yang aman selain nol.',
      ),

      h2('Rangkuman'),
      ul(
        'Batang selalu dimulai dari nol. Sumbu dari 140 membuat Bandung tampak 6,8 kali Depok, padahal 1,42 kali.',
        'Sumbu ganda bisa dibuat menunjukkan hubungan apa saja dengan memilih batas sumbu kedua. Pakai dua grafik bertumpuk.',
        'Pie sulit dibaca untuk nilai yang mirip dan banyak kategori. Pakai batang yang diurutkan.',
        'Warna mengikuti urutan gambar, bukan nama kelompok. Ikat warna ke kelompoknya dengan dict.',
        'Warna bawaan matplotlib untuk tiga seri sulit dibedakan pembaca buta warna merah dan hijau. Gaya `petroff8` dipakai di bab ini karena lulus pemeriksaan.',
        'Jangan jadikan warna satu-satunya pembeda. Legenda dan tabel angka memberi jalan lain.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seorang pemasok kopi pernah mengirim grafik penjualan ke Bu Rina dengan sumbu dimulai dari angka besar, sehingga kenaikan kecil di produknya tampak melonjak. Sejak bab ini, Bu Rina punya daftar pertanyaan sendiri untuk setiap grafik yang ia terima, dan Dimas memakai daftar yang sama sebelum menyimpan grafik apa pun.',
      ),
      table(
        ['Pertanyaan', 'Bila jawabannya tidak'],
        [
          [
            'Apakah batangnya dimulai dari nol?',
            'Panjang batang berbohong tentang perbandingannya',
          ],
          [
            'Apakah hanya ada satu sumbu tegak?',
            'Hubungan antar garis bisa diatur sesuka pembuatnya',
          ],
          [
            'Apakah periode di ujung grafik lengkap?',
            'Lompatan atau kejatuhan di ujung bisa palsu, sub-bab 3.2',
          ],
          [
            'Apakah warna setiap kelompok sama di semua grafik?',
            'Pembaca salah mengenali kelompok',
          ],
          [
            'Apakah grafik bisa dibaca tanpa membedakan warna?',
            'Sebagian pembaca kehilangan informasinya',
          ],
          [
            'Apakah skala grafik berdampingan sama?',
            'Perbandingan antar grafik menyesatkan, sub-bab 3.6',
          ],
        ],
      ),
      steps(
        {
          title: 'Pasang gaya dan warna di awal notebook',
          body: '`plt.style.use("petroff8")` dan dict warna per kelompok, di satu sel.',
        },
        {
          title: 'Pilih bentuk dari pertanyaannya',
          body: 'Garis untuk tren, batang untuk perbandingan, histogram dan boxplot untuk sebaran, scatter untuk hubungan.',
        },
        {
          title: 'Periksa dengan daftar di atas',
          body: 'Sebelum menyimpan dan sebelum menampilkan di rapat.',
        },
        {
          title: 'Sertakan angkanya',
          body: 'Tabel di samping grafik, atau angka di ujung batang yang penting.',
        },
      ),

      h2('Saat error-nya muncul'),
      p(
        'Grafik yang menyesatkan hampir tidak pernah memunculkan error. Dua contoh berikut memperlihatkan hal yang serupa, satu tanpa error dan satu dengan error.',
      ),
      code(
        'python',
        `
        fig, ax = plt.subplots()
        ax.bar(juta.index, juta.values)
        ax.set_ylim(220, 0)
        ax.set_title("Batas sumbu tertukar");
        `,
      ),
      image(
        '/images/data-science/visualisasi/3-7-sumbu-terbalik.png',
        'Grafik batang tiga cabang dengan sumbu tegak terbalik, 0 di atas dan 220 di bawah, sehingga batang menggantung dari atas ke bawah. Bandung paling panjang ke bawah, Depok paling pendek.',
        552,
        434,
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Urutan argumen `set_ylim` adalah bawah lalu atas. Bila tertukar, matplotlib tidak menolak, ia membalik sumbunya, dan batang menggantung dari atas. Di grafik ini kesalahannya mudah terlihat, tetapi pada grafik garis, sumbu terbalik membuat kenaikan terlihat seperti penurunan.',
      ),
      code('python', `ax.pie([5, -2, 3], labels=["A", "B", "C"])`),
      code(
        'text',
        `
        ValueError: Wedge sizes 'x' must be non negative values
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, matplotlib 3.11.2' },
      ),
      p(
        'Irisan pie tidak bisa negatif, karena pie menggambarkan bagian dari keseluruhan. Bila datamu punya nilai negatif, misalnya selisih atau pengembalian, pie memang bentuk yang salah, dan pesan ini adalah petunjuk untuk memilih grafik batang.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: Wedge sizes 'x' must be non negative values`",
            'Nilai negatif untuk pie',
            'Grafik batang, yang bisa menggambar nilai negatif',
          ],
          [
            'Tidak ada error, batang menggantung dari atas',
            '`set_ylim` dengan atas dan bawah tertukar',
            '`set_ylim(bawah, atas)`',
          ],
          [
            'Tidak ada error, perbedaan kecil tampak besar',
            'Sumbu batang tidak dari nol',
            '`set_ylim(bottom=0)`',
          ],
          [
            'Tidak ada error, warna kelompok berpindah',
            'Warna mengikuti urutan gambar',
            'Dict warna per kelompok',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memotong sumbu batang supaya selisih terlihat',
            'Perbedaannya memang ada',
            'Selisih 1,42 kali tampak 6,8 kali',
          ],
          [
            'Sumbu ganda untuk dua satuan',
            'Hemat tempat',
            'Pertemuan kedua garis bisa diatur, dan pembaca membacanya sebagai hubungan',
          ],
          [
            'Pie untuk tujuh menu',
            'Terlihat seperti bagian dari keseluruhan',
            'Irisan yang mirip tidak bisa diurutkan, dan warnanya terlalu banyak',
          ],
          [
            'Membiarkan matplotlib memilih warna saat kelompok berkurang',
            'Legendanya tetap benar',
            'Warna yang sudah dikenali pembaca berpindah ke kelompok lain',
          ],
          [
            'Memakai warna bawaan tanpa memeriksanya',
            'Bawaan dari library populer',
            'Hijau dan oranye bawaan sulit dibedakan pembaca buta warna merah dan hijau',
          ],
        ],
      ),
      callout(
        'tip',
        'Bab ini dalam satu kalimat',
        'Pilih bentuk grafik dari pertanyaannya, beri judul, label, dan satuan, mulai batang dari nol, satu sumbu per grafik, warna yang tetap per kelompok dan bisa dibedakan semua pembaca, lalu periksa setiap grafik sebelum ia sampai ke rapat.',
      ),

      references(
        {
          label: 'Petroff style sheets',
          href: 'https://matplotlib.org/stable/gallery/style_sheets/petroff10.html',
          source: 'matplotlib',
          note: 'Urutan warna untuk visualisasi data yang aksesibel',
        },
        {
          label: 'Choosing Colormaps, Color vision deficiencies',
          href: 'https://matplotlib.org/stable/users/explain/colors/colormaps.html#color-vision-deficiencies',
          source: 'matplotlib',
        },
        {
          label: 'matplotlib.axes.Axes.twinx',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.twinx.html',
          source: 'matplotlib',
        },
        {
          label: 'matplotlib.axes.Axes.pie',
          href: 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.pie.html',
          source: 'matplotlib',
        },
        {
          label: 'matplotlib.style',
          href: 'https://matplotlib.org/stable/api/style_api.html',
          source: 'matplotlib',
          note: 'style.use dan style.context',
        },
      ),
    ],
  ),
];
