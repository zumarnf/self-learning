import { callout, code, h2, p, references, steps, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python untuk Data — Chapter 1, five lessons.
 *
 * The chapter gets a reader who has never programmed from "what is data science" to a working
 * JupyterLab with a virtual environment, and teaches the two habits every later chapter relies
 * on: running notebook cells in order, and reading a traceback from the bottom.
 *
 * Every Python output shown was produced by a real Jupyter kernel (Python 3.14.10, IPython
 * 9.18.1, pandas 3.1.0) through plans/jalur-data-science/alat/jalankan.py, and every terminal
 * output by running the command in a container: python:3.14-slim for the install flow and
 * ubuntu:24.04 for the Debian-specific errors. Windows and macOS installers cannot be run on the
 * machine the material was written on, so those steps are stated only from the official Python
 * documentation, and the lessons say so.
 */
export const lessons: LessonDraft[] = [
  written(
    'apa-itu-data-science',
    'Apa Itu Data Science dan Alur Kerjanya',
    16,
    'Masalah yang diselesaikan data science, enam langkah alur kerjanya, cicipan pertama pandas dengan data Kopi Pagi, dan kapan spreadsheet sebenarnya sudah cukup.',
    [
      p(
        'Kopi Pagi milik Bu Rina kini punya tiga cabang, yaitu Bogor, Bandung, dan Depok. Setiap transaksi tercatat di mesin kasir, dan setiap akhir bulan Bu Rina mengunduh semuanya menjadi satu file. Dulu file itu berisi beberapa ratus baris dan cukup dibuka di spreadsheet. Sekarang isinya puluhan ribu baris, dan pertanyaan Bu Rina juga makin sulit. Menu apa yang paling laku di jam pagi? Kenapa penjualan Depok turun di bulan Maret? Berapa croissant yang sebaiknya dipanggang untuk besok supaya tidak ada yang terbuang?',
      ),
      p(
        'Pertanyaan pertama masih bisa dijawab dengan rumus spreadsheet. Pertanyaan kedua butuh menggali data dari beberapa sisi sekaligus. Pertanyaan ketiga meminta tebakan tentang masa depan yang dihitung dari pola masa lalu. Kumpulan cara untuk menjawab ketiga jenis pertanyaan itu dari data, dengan bantuan program, statistika, dan pemahaman tentang bisnisnya sendiri, itulah yang disebut data science.',
      ),
      p(
        'Jalur ini mengajarkannya dari nol. Kamu tidak perlu pernah memprogram sebelumnya. Kategori pertama mengajarkan bahasa Python dan dua library utamanya, kategori kedua membersihkan, mengolah, dan menggambarkan data, lalu kategori ketiga membangun model machine learning. Semua contoh memakai data Kopi Pagi yang sama dengan jalur Spreadsheet, supaya kamu tidak perlu memahami data baru setiap kali.',
      ),

      terms(
        {
          term: 'data science',
          meaning:
            'Bidang yang mengubah data menjadi jawaban dan keputusan, dibaca "dei-ta sai-ens". Isinya gabungan tiga keahlian, yaitu memprogram untuk mengolah data, statistika untuk membaca pola dengan jujur, dan pemahaman bidang yang datanya diteliti. Menghitung total penjualan per cabang sudah termasuk pekerjaan data science, begitu juga memperkirakan stok croissant besok.',
        },
        {
          term: 'dataset',
          meaning:
            'Sekumpulan data yang diolah bersama, biasanya berbentuk tabel. Satu baris mewakili satu kejadian atau satu benda, misalnya satu transaksi, dan satu kolom mewakili satu keterangan, misalnya `cabang` atau `harga`. File transaksi bulanan Bu Rina adalah sebuah dataset.',
        },
        {
          term: 'Python',
          meaning:
            'Bahasa pemrograman yang paling banyak dipakai untuk data science, dibaca "pai-ton". FAQ resmi Python menyebut namanya diambil dari acara komedi BBC Monty Python’s Flying Circus, bukan dari nama ular. Kode Python ditulis seperti kalimat pendek, misalnya `total = jumlah * harga`, sehingga relatif mudah dibaca pemula.',
        },
        {
          term: 'library',
          meaning:
            'Kumpulan kode siap pakai yang ditulis orang lain dan bisa kamu pasang, dibaca "lai-bre-ri". Python sendiri tidak tahu cara membaca file CSV menjadi tabel atau menggambar grafik. Kemampuan itu datang dari library seperti pandas dan matplotlib. Di dunia Python, library yang dipasang sering juga disebut package atau paket.',
        },
        {
          term: 'pandas',
          meaning:
            'Library Python untuk mengolah data berbentuk tabel, ditulis dengan huruf kecil semua seperti di dokumentasi resminya, juga di awal kalimat. Tabel di pandas disebut DataFrame, dan hampir seluruh jalur ini bekerja dengan DataFrame. Versi yang dipakai di materi ini adalah 3.1.0.',
        },
        {
          term: 'notebook',
          meaning:
            'Dokumen yang mencampur kode, hasilnya, dan tulisan biasa dalam satu halaman, berakhiran `.ipynb`. Kode ditulis di kotak-kotak yang disebut sel, dan hasilnya tampil tepat di bawah selnya. Kamu akan membuat notebook pertamamu di sub-bab 1.3 dengan aplikasi JupyterLab.',
        },
        {
          term: 'machine learning',
          meaning:
            'Cara membuat program yang menemukan pola sendiri dari contoh data, lalu memakai pola itu untuk menebak data baru, dibaca "me-syin ler-ning". Contohnya model yang belajar dari penjualan enam bulan lalu untuk menebak penjualan croissant besok. Machine learning adalah satu bagian dari data science, bukan seluruhnya, dan baru dibahas di kategori ketiga.',
        },
        {
          term: 'EDA (exploratory data analysis)',
          meaning:
            'Tahap menjelajahi data sebelum menarik kesimpulan, yaitu melihat ringkasan angka, menggambar grafik, dan mencari keanehan. Kepanjangannya exploratory data analysis, artinya analisis data yang bersifat menjelajah. Di tahap inilah biasanya ketahuan bahwa satu cabang mencatat harga dalam ribuan rupiah sedangkan cabang lain dalam rupiah penuh.',
        },
      ),

      h2('1. Tiga jenis pertanyaan'),
      p(
        'Pertanyaan Bu Rina terlihat mirip, padahal masing-masing butuh alat yang berbeda. Mengenali jenis pertanyaan sejak awal mencegah kesalahan paling mahal dalam data science, yaitu memakai alat yang terlalu rumit untuk pertanyaan sederhana, atau sebaliknya.',
      ),
      table(
        ['Pertanyaan Bu Rina', 'Jenisnya', 'Yang dibutuhkan', 'Dibahas di'],
        [
          [
            'Berapa total penjualan tiap cabang bulan lalu?',
            'Menggambarkan apa yang sudah terjadi',
            'Menjumlah dan mengelompokkan data',
            'Kategori 1 dan 2',
          ],
          [
            'Kenapa penjualan Depok turun di bulan Maret?',
            'Mencari penjelasan',
            'Menggali data dari beberapa sisi, grafik, dan statistika',
            'Kategori 2',
          ],
          [
            'Berapa croissant yang laku besok?',
            'Menebak yang belum terjadi',
            'Model machine learning yang diuji dengan jujur',
            'Kategori 3',
          ],
        ],
      ),
      p(
        'Perhatikan bahwa baris pertama tidak butuh machine learning sama sekali. Banyak sekali pekerjaan data science sehari-hari berhenti di baris pertama dan kedua, dan itu bukan pekerjaan kelas dua. Laporan yang benar tentang apa yang sudah terjadi sering lebih berguna bagi pemilik usaha daripada tebakan canggih tentang masa depan.',
      ),

      h2('2. Enam langkah alur kerja'),
      p(
        'Hampir setiap pekerjaan data science, dari laporan sederhana sampai model yang rumit, melewati enam langkah yang sama. Urutannya tidak kaku. Kamu akan sering kembali ke langkah sebelumnya ketika menemukan sesuatu yang tidak terduga.',
      ),
      steps(
        {
          title: 'Rumuskan pertanyaannya',
          body: 'Tulis pertanyaan yang bisa dijawab dengan data dan jelas kapan dianggap terjawab. "Menu apa yang paling laku" belum cukup jelas, karena paling laku bisa berarti paling banyak gelasnya atau paling besar uangnya. Studi kasus di bawah memperlihatkan bahwa keduanya bisa memberi jawaban berbeda.',
        },
        {
          title: 'Kumpulkan datanya',
          body: 'Cari tahu data apa yang ada, siapa yang mencatatnya, dan apa artinya tiap kolom. Untuk Kopi Pagi, datanya adalah ekspor mesin kasir tiap cabang.',
        },
        {
          title: 'Bersihkan datanya',
          body: 'Data nyata hampir tidak pernah rapi. Ada nama cabang yang ditulis "bogor" dan "Bogor", harga yang tersimpan sebagai teks, dan transaksi yang tercatat dua kali. Langkah ini sering diremehkan pemula, padahal hasil akhir tidak akan lebih benar dari data yang masuk.',
        },
        {
          title: 'Jelajahi datanya',
          body: 'Ini tahap EDA. Lihat ringkasan angka, gambar grafik, dan cari pola maupun keanehan. Banyak pertanyaan sudah terjawab di tahap ini.',
        },
        {
          title: 'Buat model bila memang perlu',
          body: 'Hanya untuk pertanyaan yang meminta tebakan atau penjelasan yang tidak bisa dilihat langsung. Model selalu dibandingkan dengan tebakan paling sederhana, misalnya rata-rata penjualan minggu lalu, supaya kelihatan apakah ia benar-benar membantu.',
        },
        {
          title: 'Sampaikan hasilnya',
          body: 'Jawaban yang tidak dipahami pemilik usaha tidak mengubah keputusan apa pun. Sampaikan dengan grafik yang jujur, angka yang dibulatkan dengan wajar, dan batas kesimpulannya.',
        },
      ),

      h2('3. Cicipan pertama'),
      p(
        'Supaya kamu punya gambaran ke mana jalur ini menuju, berikut tujuh transaksi Kopi Pagi yang diolah dengan pandas. Kamu belum perlu memahami setiap baris. Bacalah seperti membaca resep masakan dari negeri lain, cukup tangkap maksud tiap langkahnya. Semua tanda baca dan aturan penulisannya dibahas pelan-pelan di Bab 2 sampai Bab 4.',
      ),
      code(
        'python',
        `
        import pandas as pd

        penjualan = pd.DataFrame({
            "tanggal": ["2026-08-01", "2026-08-01", "2026-08-02", "2026-08-02",
                        "2026-08-03", "2026-08-03", "2026-08-04"],
            "cabang": ["Bandung", "Bogor", "Depok", "Bandung", "Bogor", "Depok", "Bandung"],
            "menu": ["Kopi susu", "Teh tarik", "Croissant", "Latte",
                     "Americano", "Americano", "Kopi susu"],
            "jumlah": [3, 2, 1, 2, 1, 2, 1],
            "harga": [18000, 12000, 20000, 22000, 15000, 15000, 18000],
        })
        penjualan["total"] = penjualan["jumlah"] * penjualan["harga"]
        penjualan
        `,
        { caption: 'Sel pertama notebook' },
      ),
      code(
        'text',
        `
              tanggal   cabang       menu  jumlah  harga  total
        0  2026-08-01  Bandung  Kopi susu       3  18000  54000
        1  2026-08-01    Bogor  Teh tarik       2  12000  24000
        2  2026-08-02    Depok  Croissant       1  20000  20000
        3  2026-08-02  Bandung      Latte       2  22000  44000
        4  2026-08-03    Bogor  Americano       1  15000  15000
        5  2026-08-03    Depok  Americano       2  15000  30000
        6  2026-08-04  Bandung  Kopi susu       1  18000  18000
        `,
        {
          caption:
            'Keluaran asli dari kernel Jupyter, Python 3.14.10 dan pandas 3.1.0. Di JupyterLab tabel ini tampil berwarna dan bergaris, isinya sama',
        },
      ),
      p(
        'Baris `import pandas as pd` memanggil library pandas dan memberinya nama pendek `pd`. Nama `pd` hanyalah kebiasaan yang dipakai hampir semua orang, bukan kata wajib, tetapi mengikutinya membuat kodemu mudah dibaca orang lain. Bagian `pd.DataFrame({...})` membuat tabel dari lima daftar, satu daftar untuk tiap kolom. Baris sebelum terakhir membuat kolom baru `total` dengan mengalikan `jumlah` dan `harga` untuk ketujuh baris sekaligus, tanpa perlu menyalin rumus ke bawah seperti di spreadsheet.',
      ),
      p(
        'Angka 0 sampai 6 di sebelah kiri bukan bagian dari data. Itu nomor baris yang dibuat pandas sendiri, disebut index, dan dimulai dari 0. Penomoran dari nol akan kamu temui terus di Python, jadi biasakan sejak sekarang.',
      ),
      code(
        'python',
        `
        penjualan.groupby("cabang")["total"].sum().sort_values(ascending=False)
        `,
        { caption: 'Sel kedua' },
      ),
      code(
        'text',
        `
        cabang
        Bandung    116000
        Depok       50000
        Bogor       39000
        Name: total, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Satu baris ini mengelompokkan transaksi per cabang, menjumlah kolom `total` di tiap kelompok, lalu mengurutkannya dari yang terbesar. Pengurutan itu dikerjakan `sort_values`, dan `ascending=False` berarti dari besar ke kecil. Bandung 54000 ditambah 44000 ditambah 18000 menjadi 116000, sama dengan hitungan tangan. Di jalur Spreadsheet, hasil yang sama butuh satu rumus `SUMIF` per cabang, seperti di sub-bab [SUMIF dan SUMIFS](/kelas/spreadsheet-dasar/logika-dan-rekap/sumif-sumifs). Bedanya, baris pandas ini tetap sama panjang walau cabangnya bertambah menjadi tiga puluh.',
      ),
      code(
        'python',
        `
        penjualan["total"].sum()
        `,
        { caption: 'Sel ketiga' },
      ),
      code('text', `np.int64(205000)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Total seluruh penjualan adalah 205000. Tulisan `np.int64(...)` di sekelilingnya bukan bagian dari angkanya. Itu cara NumPy, library di balik pandas, memberi tahu bahwa angka ini bilangan bulat jenis `int64` miliknya. Sejak NumPy 2, angka seperti ini ditampilkan lengkap dengan jenisnya. Kamu tetap bisa memakainya seperti angka biasa, dan Bab 3 membahas apa arti `int64`.',
      ),

      h2('4. Spreadsheet atau Python'),
      p(
        'Python bukan pengganti spreadsheet untuk semua hal. Pembaca jalur Spreadsheet sudah punya alat yang sangat baik, dan memaksakan Python untuk pekerjaan kecil sama tidak bijaknya dengan memaksakan spreadsheet untuk pekerjaan besar.',
      ),
      table(
        ['Situasi', 'Alat yang lebih cocok', 'Alasannya'],
        [
          [
            'Rekap sekali jalan dari beberapa ratus baris',
            'Spreadsheet',
            'Lebih cepat dibuat, dan orang lain bisa langsung membuka dan memeriksanya',
          ],
          [
            'Laporan yang sama diulang setiap minggu',
            'Python',
            'Notebook dijalankan ulang dengan data baru, tanpa mengulang langkah dengan tangan',
          ],
          [
            'Data dari banyak file yang harus digabung dan dibersihkan',
            'Python',
            'Setiap langkah pembersihan tercatat sebagai kode dan bisa diperiksa ulang',
          ],
          [
            'Puluhan ribu baris atau lebih',
            'Python',
            'Spreadsheet mulai berat dan rumus yang disalin ribuan kali mudah tergeser',
          ],
          [
            'Menebak penjualan besok',
            'Python',
            'Library machine learning seperti scikit-learn tersedia untuk Python',
          ],
          [
            'Tabel kecil yang diisi bersama banyak orang',
            'Spreadsheet',
            'Google Sheets dan Excel memang dibuat untuk itu',
          ],
        ],
      ),
      callout(
        'info',
        'Kelebihan terbesar Python adalah jejaknya',
        'Di spreadsheet, langkah seperti mengurutkan, menghapus baris ganda, atau mengganti teks dilakukan lewat menu dan tidak meninggalkan catatan. Di notebook, setiap langkah adalah baris kode. Bulan depan kamu, atau orang lain, bisa membaca persis apa yang dilakukan pada data dan menjalankannya ulang. Kebiasaan ini disebut reproducible, artinya hasilnya bisa diulang.',
      ),

      h2('5. Peta jalur ini'),
      table(
        ['Kategori', 'Isinya', 'Library utama'],
        [
          [
            'Python untuk Data',
            'Memasang alat kerja, dasar Python, array dengan NumPy, dan tabel dengan pandas',
            'Python 3.14, NumPy 2.5, pandas 3.1, JupyterLab 4.6',
          ],
          [
            'Analisis dan Visualisasi Data',
            'Membersihkan data, menggabung dan merangkum, grafik, statistika, dan EDA',
            'pandas, matplotlib 3.11, SciPy 1.18',
          ],
          [
            'Machine Learning',
            'Konsep, model pertama, cara mengujinya dengan jujur, dan model yang lebih kuat',
            'scikit-learn 1.9',
          ],
        ],
        'Versi yang dipakai untuk menjalankan seluruh contoh di jalur ini',
      ),
      p(
        'Ada beberapa topik yang sengaja tidak dibahas, supaya jalur ini tetap terjangkau pemula. Deep learning dengan jaringan saraf tiruan, pengolahan data raksasa yang butuh banyak komputer seperti Spark, dan cara menjalankan model di server produksi tidak termasuk. Semuanya adalah lanjutan yang wajar setelah jalur ini selesai. SQL untuk mengambil data dari database sudah dibahas di jalur Fullstack, kategori Backend Basic.',
      ),

      h2('Coba sendiri'),
      p(
        'Setelah JupyterLab terpasang di sub-bab 1.3, salin sel pertama dan kedua dari bagian 3. Lalu ubah jumlah transaksi pertama dari 3 menjadi 5. Sebelum menjalankan, tebak dulu total Bandung dan total seluruhnya.',
      ),
      table(
        ['Yang diubah', 'Total Bandung', 'Total seluruh cabang'],
        [
          ['Jumlah transaksi pertama tetap 3', '116000', '205000'],
          ['Jumlah transaksi pertama menjadi 5', '152000', '241000'],
        ],
        'Kedua baris dijalankan di kernel Jupyter. Selisihnya dua gelas kopi susu, yaitu 36000',
      ),
      p(
        'Kalau tebakanmu cocok, kamu baru saja melakukan hal terpenting dalam data science, yaitu memeriksa hasil program dengan hitungan sendiri. Kebiasaan ini akan menyelamatkanmu berkali-kali, karena program bisa salah tanpa memberi tanda apa pun.',
      ),

      h2('Rangkuman'),
      ul(
        'Data science mengubah data menjadi jawaban dengan gabungan pemrograman, statistika, dan pemahaman bidangnya.',
        'Ada tiga jenis pertanyaan, yaitu menggambarkan yang sudah terjadi, mencari penjelasan, dan menebak yang belum terjadi. Machine learning hanya untuk jenis ketiga.',
        'Alur kerjanya enam langkah, yaitu rumuskan pertanyaan, kumpulkan, bersihkan, jelajahi, buat model bila perlu, lalu sampaikan.',
        'pandas mengolah tabel bernama DataFrame. Satu baris `groupby` menggantikan satu rumus `SUMIF` per kelompok.',
        'Spreadsheet tetap tepat untuk pekerjaan kecil sekali jalan. Python unggul untuk pekerjaan berulang, data besar, dan langkah yang harus bisa diperiksa ulang.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina meminta Dimas, keponakannya yang sedang belajar data science, mencari tiga menu paling laku untuk dijadikan paket promo. Dimas menulis satu baris pandas dan langsung mendapat jawaban.',
      ),
      code(
        'python',
        `
        penjualan.groupby("menu")["jumlah"].sum().sort_values(ascending=False).head(3)
        `,
      ),
      code(
        'text',
        `
        menu
        Kopi susu    4
        Americano    3
        Latte        2
        Name: jumlah, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter dengan tujuh transaksi di bagian 3' },
      ),
      p(
        'Jawabannya terlihat meyakinkan, tetapi ada dua masalah yang tidak memberi tanda apa pun. Masalah pertama terlihat saat `.head(3)` dibuang dan seluruh daftarnya ditampilkan.',
      ),
      code(
        'text',
        `
        menu
        Kopi susu    4
        Americano    3
        Latte        2
        Teh tarik    2
        Croissant    1
        Name: jumlah, dtype: int64
        `,
        { caption: 'Keluaran asli, urutan berdasarkan jumlah gelas' },
      ),
      p(
        'Latte dan Teh tarik sama-sama terjual 2. Perintah `.head(3)` mengambil tiga baris teratas begitu saja, sehingga Teh tarik terbuang tanpa peringatan. Masalah kedua muncul saat pertanyaannya dirumuskan ulang. Bagi Bu Rina, paling laku mungkin berarti paling banyak uang yang masuk, bukan paling banyak gelas.',
      ),
      code(
        'text',
        `
        menu
        Kopi susu    72000
        Americano    45000
        Latte        44000
        Teh tarik    24000
        Croissant    20000
        Name: total, dtype: int64
        `,
        { caption: 'Keluaran asli, urutan berdasarkan kolom total' },
      ),
      p(
        'Dengan ukuran uang, Latte unggul jauh dari Teh tarik, yaitu 44000 dibanding 24000. Dimas akhirnya melaporkan dua hal kepada Bu Rina. Menurut jumlah gelas ada empat menu teratas karena Latte dan Teh tarik seri. Menurut uang, tiga teratasnya Kopi susu, Americano, dan Latte. Bu Rina memilih ukuran uang karena paket promo bertujuan menaikkan pendapatan. Pelajarannya, kode yang benar tidak menolong bila pertanyaannya belum jelas, dan itulah sebabnya merumuskan pertanyaan adalah langkah pertama, bukan formalitas.',
      ),
      callout(
        'tip',
        'Mengambil yang teratas tanpa membuang yang seri',
        'pandas punya `nlargest(3, keep="all")` yang ikut menyertakan nilai seri. Dijalankan pada data di atas, hasilnya empat menu, yaitu Kopi susu, Americano, Latte, dan Teh tarik. Fungsi ini dibahas lagi di Bab 4.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Orang yang menyalin cicipan di atas biasanya menemui salah satu dari tiga error berikut. Ketiganya dijalankan sungguhan untuk materi ini.',
      ),
      code(
        'text',
        `
        Traceback (most recent call last):
          File "<string>", line 1, in <module>
            import pandas
        ModuleNotFoundError: No module named 'pandas'
        `,
        { caption: 'Python 3.14.10 tanpa pandas terpasang' },
      ),
      p(
        'Pesan ini berarti Python yang sedang kamu pakai belum punya library pandas. Penyebabnya hampir selalu satu dari dua hal, yaitu pandas memang belum dipasang, atau sudah dipasang di virtual environment lain yang sedang tidak aktif. Sub-bab 1.2 membahas keduanya.',
      ),
      code(
        'text',
        `
        ---------------------------------------------------------------------------
        NameError                                 Traceback (most recent call last)
        Cell In[1], line 1
        ----> 1 penjualan = pd.DataFrame({"cabang": ["Bogor"], "total": [54000]})

        NameError: name 'pd' is not defined
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, sel tanpa baris import' },
      ),
      p(
        'Nama `pd` baru dikenal setelah baris `import pandas as pd` dijalankan. Error ini muncul bila sel berisi import belum dijalankan, atau bila kamu menyalin bagian tengah kode tanpa baris import-nya. Sub-bab 1.4 membahas kenapa urutan menjalankan sel sangat menentukan.',
      ),
      code(
        'text',
        `
        KeyError                                  Traceback (most recent call last)
        Cell In[2], line 3
        ----> 3 penjualan.groupby("Cabang")["total"].sum()
        ...
        KeyError: 'Cabang'
        `,
        {
          caption:
            'Keluaran asli dari kernel Jupyter, dipotong. Baris di tengah berasal dari kode di dalam pandas',
        },
      ),
      p(
        'Kolomnya bernama `cabang` dengan huruf kecil, sedangkan kode memintanya dengan C besar. Python membedakan huruf besar dan kecil di mana pun, termasuk di nama kolom. Error lengkapnya jauh lebih panjang dari potongan ini, dan cara membaca traceback panjang seperti itu dibahas di sub-bab 1.5.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ModuleNotFoundError: No module named 'pandas'`",
            'pandas belum terpasang di Python yang sedang dipakai',
            'Aktifkan virtual environment yang benar, atau pasang pandas di dalamnya',
          ],
          [
            "`NameError: name 'pd' is not defined`",
            'Sel berisi `import pandas as pd` belum dijalankan',
            'Jalankan sel import lebih dulu',
          ],
          [
            "`KeyError: 'Cabang'`",
            'Nama kolom berbeda huruf besar kecilnya',
            'Salin nama kolom persis seperti di tabel',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Langsung belajar machine learning',
            'Itu bagian yang paling sering dibicarakan',
            'Tanpa kemampuan membersihkan dan membaca data, model dibangun di atas data yang belum dipahami',
          ],
          [
            'Menerima hasil program tanpa memeriksanya',
            'Komputer tidak salah hitung',
            'Komputer menghitung persis yang diminta, termasuk permintaan yang keliru seperti `head(3)` yang membuang nilai seri',
          ],
          [
            'Menganggap pertanyaannya sudah jelas',
            'Semua orang tahu maksud paling laku',
            'Paling laku menurut gelas dan menurut uang memberi urutan berbeda',
          ],
          [
            'Meninggalkan spreadsheet sepenuhnya',
            'Python lebih canggih',
            'Untuk tabel kecil yang dibagikan ke orang yang tidak memprogram, spreadsheet tetap lebih praktis',
          ],
        ],
      ),
      p(
        'Baris kedua adalah yang paling merugikan dalam jangka panjang. Program data science jarang gagal dengan cara yang terlihat. Ia lebih sering memberi angka yang tampak masuk akal tetapi menjawab pertanyaan yang sedikit berbeda. Satu-satunya pertahanan adalah kebiasaan mencocokkan sebagian hasil dengan hitungan tangan, seperti yang kamu lakukan di bagian Coba sendiri.',
      ),
      callout(
        'warning',
        'Data pelanggan adalah data orang',
        'Data transaksi yang memuat nama, nomor telepon, atau nomor member adalah data pribadi. Simpan di komputermu sendiri, jangan diunggah ke layanan sembarangan hanya untuk mencoba alat baru, dan ambil hanya kolom yang benar-benar dibutuhkan pertanyaanmu. Data contoh di jalur ini fiktif, tetapi kebiasaannya dimulai dari sini.',
      ),

      references(
        {
          label: 'Getting started tutorials',
          href: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html',
          source: 'pandas',
        },
        {
          label: 'Comparison with spreadsheets',
          href: 'https://pandas.pydata.org/docs/getting_started/comparison/comparison_with_spreadsheets.html',
          source: 'pandas',
          note: 'Padanan langkah spreadsheet di pandas, berguna bagi pembaca jalur Spreadsheet',
        },
        {
          label: 'The Python Tutorial',
          href: 'https://docs.python.org/3.14/tutorial/index.html',
          source: 'Python',
        },
        {
          label: 'NumPy: the absolute basics for beginners',
          href: 'https://numpy.org/doc/stable/user/absolute_beginners.html',
          source: 'NumPy',
        },
        {
          label: 'Getting started',
          href: 'https://matplotlib.org/stable/users/getting_started/index.html',
          source: 'Matplotlib',
        },
        {
          label: 'Getting Started',
          href: 'https://scikit-learn.org/stable/getting_started.html',
          source: 'scikit-learn',
        },
      ),
    ],
  ),

  written(
    'memasang-python',
    'Memasang Python dan Virtual Environment',
    16,
    'Memeriksa dan memasang Python 3.14 di Windows, macOS, dan Linux, membuat virtual environment untuk tiap project, memasang pandas dengan versi terkunci, dan mencatatnya di requirements.txt.',
    [
      p(
        'Dimas sudah memasang pandas di laptopnya, dan notebook rekap penjualan berjalan lancar. Ia lalu menyalin notebook itu ke laptop Bu Rina. Begitu dijalankan, baris pertama langsung gagal dengan `ModuleNotFoundError`. Dimas mencoba memasang pandas di laptop Bu Rina yang memakai Ubuntu, dan muncul pesan baru yang lebih panjang, `externally-managed-environment`. Satu jam habis untuk hal yang belum menyentuh data sama sekali.',
      ),
      p(
        'Hampir semua pemula Python mengalami jam yang hilang seperti itu. Penyebabnya bukan kodenya, melainkan Python yang terpasang di beberapa tempat sekaligus, dan library yang terpasang di tempat yang salah. Sub-bab ini mengajarkan satu kebiasaan yang mencegah seluruh masalah itu, yaitu virtual environment untuk setiap project, ditambah daftar versi yang bisa dipasang ulang di komputer mana pun.',
      ),
      callout(
        'info',
        'Apa yang benar-benar dijalankan untuk sub-bab ini',
        'Semua keluaran terminal Linux di sub-bab ini dijalankan sungguhan di container `python:3.14-slim` dan `ubuntu:24.04`. Pemasang Python untuk Windows dan macOS tidak bisa dijalankan di komputer tempat materi ini ditulis, jadi langkah keduanya hanya diambil dari dokumentasi resmi Python, dan tidak disertai keluaran.',
      ),

      terms(
        {
          term: 'terminal',
          meaning:
            'Jendela tempat kamu mengetik perintah teks ke komputer, lalu menekan Enter. Di Windows namanya Terminal atau PowerShell, di macOS aplikasi Terminal, dan di Linux biasanya Terminal juga. Di materi ini, perintah terminal ditulis di kotak kode, misalnya `python --version`.',
        },
        {
          term: 'interpreter',
          meaning:
            'Program yang membaca kode Python lalu menjalankannya baris demi baris, dibaca "in-ter-pre-ter". Saat orang berkata memasang Python, yang dipasang adalah interpreter ini. Perintah `python` atau `python3` di terminal memanggilnya.',
        },
        {
          term: 'Python install manager',
          meaning:
            'Alat resmi untuk memasang dan mengelola Python di Windows sejak Python 3.14, menurut dokumentasi Python. Ia menyediakan perintah `python`, `py`, dan `pymanager`. Perintah `py install 3.14` memasang versi tertentu, dan `py list` menampilkan versi yang sudah terpasang.',
        },
        {
          term: 'pip',
          meaning:
            'Program untuk memasang library Python, dibaca seperti tulisannya, "pip". Ia ikut terpasang bersama Python dan di dalam setiap virtual environment. Perintah dasarnya `pip install pandas`. Dokumentasi Python menyarankan bentuk `python -m pip` bila perintah `pip` saja tidak ditemukan.',
        },
        {
          term: 'PyPI',
          meaning:
            'Python Package Index, gudang resmi tempat pip mengambil library, dibaca "pai-pi-ai". Halaman setiap library ada di `pypi.org/project/` diikuti namanya, misalnya halaman pandas. Siapa pun bisa mengunggah library ke sana, sehingga nama yang salah ketik bisa saja milik orang lain, seperti yang terbukti di bagian error.',
        },
        {
          term: 'virtual environment (venv)',
          meaning:
            'Folder berisi salinan ringan interpreter Python beserta library khusus untuk satu project, biasanya bernama `.venv`. Dokumentasi Python menyebutnya terpisah dari library project lain dan dari Python milik sistem operasi. Singkatan `venv` juga nama modul Python yang membuatnya, `python -m venv .venv`.',
        },
        {
          term: 'activate',
          meaning:
            'Langkah menyalakan virtual environment di terminal yang sedang terbuka, sehingga perintah `python` dan `pip` berikutnya memakai isi `.venv`. Tandanya, nama `(.venv)` muncul di depan baris perintah. Menutup terminal mematikannya lagi, dan perintah `deactivate` mematikannya tanpa menutup terminal.',
        },
        {
          term: 'requirements.txt',
          meaning:
            'File teks berisi daftar library beserta versinya, satu per baris, misalnya `pandas==3.1.0`. Nama ini hanya kebiasaan yang dipakai hampir semua project Python, bukan nama wajib. File ini dibuat dengan `pip freeze` dan dipasang ulang dengan `pip install -r requirements.txt`.',
        },
        {
          term: 'PATH',
          meaning:
            'Daftar folder yang diperiksa terminal saat kamu mengetik sebuah perintah. Ketika kamu mengetik `python`, terminal mencari program bernama python di folder-folder itu secara berurutan dan menjalankan yang pertama ketemu. Mengaktifkan venv sebenarnya hanya menaruh folder `.venv` di urutan paling depan PATH.',
        },
      ),

      h2('1. Periksa dulu apa yang sudah ada'),
      p(
        'Buka terminal dan ketik perintah di bawah. Di Windows dengan Python install manager, perintahnya `python`. Di macOS dan Linux, perintah yang biasanya tersedia adalah `python3`.',
      ),
      code(
        'bash',
        `
        python --version
        python3 --version
        `,
      ),
      table(
        ['Lingkungan', 'Hasil `python --version`', 'Hasil `python3 --version`'],
        [
          ['Container `python:3.14-slim`', '`Python 3.14.10`', '`Python 3.14.10`'],
          [
            'Container `ubuntu:24.04` sebelum Python dipasang',
            '`python: command not found`',
            '`python3: command not found`',
          ],
          [
            'Container `ubuntu:24.04` setelah paket `python3` dipasang',
            '`python: command not found`',
            '`Python 3.12.3`',
          ],
        ],
        'Dijalankan sungguhan. Image container dibuat seminimal mungkin, sehingga `ubuntu:24.04` belum membawa Python sama sekali sampai paketnya dipasang',
      ),
      p(
        'Baris terakhir memperlihatkan hal yang sering membingungkan pengguna Linux. Ubuntu tidak menyediakan perintah `python` sama sekali, hanya `python3`. Jadi ketika tutorial menulis `python`, pengguna Ubuntu mengetik `python3`. Di dalam virtual environment yang aktif, keduanya tersedia dan menunjuk ke Python yang sama.',
      ),
      p(
        'Materi ini dijalankan dengan Python 3.14.10. Python yang lebih lama masih bisa dipakai selama memenuhi syarat library-nya. Halaman PyPI NumPy 2.5.4 menulis syarat minimal Python 3.12, dan itu syarat tertinggi di antara library jalur ini. Jadi Python 3.12 bawaan Ubuntu 24.04 cukup untuk memasang semuanya, dan itu sudah dicoba. Di container `ubuntu:24.04`, Python 3.12.3 memasang dan meng-import NumPy, pandas, matplotlib, scikit-learn, SciPy, dan JupyterLab dengan versi yang sama persis dengan materi ini. Yang berbeda hanya beberapa pesan error, yang di versi baru lebih membantu.',
      ),

      h2('2. Memasang Python 3.14'),
      table(
        ['Sistem operasi', 'Cara memasang menurut dokumentasi Python', 'Perintah sesudahnya'],
        [
          [
            'Windows',
            'Pasang Python install manager dari halaman unduhan python.org atau dari aplikasi Microsoft Store. Dokumentasi menyebut keduanya identik',
            '`py install 3.14`, lalu `py list` untuk memeriksa',
          ],
          [
            'macOS',
            'Unduh installer `.pkg` dari python.org lalu klik dua kali. Installer resmi berjalan di Mac Apple Silicon maupun Intel',
            '`python3 --version`',
          ],
          [
            'Linux',
            'Pakai Python dari package manager distribusi. Ubuntu 24.04 menyediakan 3.12, yang sudah cukup untuk jalur ini',
            '`python3 --version`',
          ],
        ],
        'Langkah Windows dan macOS diambil dari dokumentasi Python 3.14, tidak dijalankan di sini',
      ),
      p(
        'Untuk Windows, dokumentasi Python 3.14 menyarankan Python install manager sebagai cara utama. Setelah terpasang, perintah `python` menjalankan versi stabil terbaru yang terpasang, sedangkan `py` dipakai bila ada beberapa versi sekaligus. Bila mengetik `python` justru membuka Microsoft Store atau memberi pesan command not found, dokumentasi menyarankan membuka Start, mencari Manage app execution aliases, lalu memastikan alias Python (default) menyala.',
      ),
      p(
        'Di Linux, jangan mengganti atau menghapus Python milik sistem. Sistem operasi Linux sendiri memakai Python itu untuk alat-alat bawaannya. Semua library untuk belajar data science dipasang di virtual environment, bukan di Python sistem, dan bagian berikutnya menjelaskan caranya.',
      ),

      h2('3. Kenapa harus virtual environment'),
      p(
        'Bayangkan setiap project punya kotak perkakasnya sendiri. Project rekap penjualan butuh pandas 3.1.0, sedangkan project lama Dimas dari tahun lalu dibuat dengan pandas versi 2 dan rusak bila dijalankan dengan versi 3. Kalau semua library dimasukkan ke satu kotak bersama, memasang pandas 3 untuk project baru diam-diam merusak project lama. Dengan kotak terpisah, setiap project memegang versinya sendiri.',
      ),
      p(
        'Seperti semua perumpamaan, kotak perkakas ini punya batas. Virtual environment tidak menyalin seluruh Python. Ia membuat folder yang menunjuk ke interpreter yang sudah terpasang, ditambah tempat khusus untuk library. File `pyvenv.cfg` di dalamnya mencatat alamat Python asal itu, misalnya `home = /usr/local/bin`, sehingga venv bergantung pada Python asalnya dan pada letak foldernya sendiri. Dokumentasi Python menyebut virtual environment sebagai sesuatu yang sekali pakai, mudah dihapus lalu dibuat ulang, dan tidak untuk dipindah atau disalin.',
      ),

      h2('4. Membuat dan mengaktifkan virtual environment'),
      p(
        'Buat satu folder untuk seluruh latihan di jalur ini, misalnya `belajar-data`, lalu masuk ke folder itu di terminal. Perintahnya berbeda sedikit per sistem operasi, mengikuti panduan Python Packaging User Guide.',
      ),
      table(
        ['Langkah', 'macOS dan Linux', 'Windows'],
        [
          ['Membuat', '`python3 -m venv .venv`', '`py -m venv .venv`'],
          ['Mengaktifkan', '`source .venv/bin/activate`', '`.venv\\Scripts\\activate`'],
          ['Memeriksa', '`which python`', '`where python`'],
          ['Mematikan', '`deactivate`', '`deactivate`'],
        ],
      ),
      code(
        'text',
        `
        .venv:
        .
        ..
        .gitignore
        bin
        include
        lib
        lib64
        pyvenv.cfg

        .venv/bin:
        .
        ..
        Activate.ps1
        activate
        activate.csh
        activate.fish
        pip
        pip3
        pip3.14
        python
        python3
        python3.14
        𝜋thon
        `,
        {
          caption:
            'Keluaran asli ls -a .venv .venv/bin, venv buatan Python 3.14.10 di Linux. Titik dan dua titik adalah folder itu sendiri dan folder induknya',
        },
      ),
      code(
        'text',
        `
        # Created by venv; see https://docs.python.org/3/library/venv.html
        *
        `,
        { caption: 'Keluaran asli cat .venv/.gitignore' },
      ),
      p(
        'Ada dua hal kecil di daftar ini yang layak diperhatikan. File `.gitignore` berisi satu baris komentar yang menyebut pembuatnya, lalu satu baris `*`, sehingga Git tidak pernah memasukkan folder `.venv` ke repository. Menurut dokumentasi `venv`, file ini dibuat otomatis sejak Python 3.13, dan di Python 3.12 bawaan Ubuntu file itu tidak ada, sehingga kamu perlu menulis `.venv` di `.gitignore` project sendiri. Lalu ada file bernama aneh `𝜋thon`, plesetan nama Python dengan huruf pi. Itu hanya lelucon kecil dari pembuat Python, dan kamu tidak perlu menyentuhnya.',
      ),
      code(
        'bash',
        `
        source .venv/bin/activate
        which python
        python --version
        pip --version
        pip list
        `,
      ),
      code(
        'text',
        `
        /root/belajar-data/.venv/bin/python
        Python 3.14.10
        pip 26.2.2 from /root/belajar-data/.venv/lib/python3.14/site-packages/pip (python 3.14)
        Package Version
        ------- -------
        pip     26.2.2
        `,
        {
          caption:
            'Dijalankan di container sebagai pengguna root, sehingga foldernya berawal /root. Di laptopmu bagian awal itu berupa folder home-mu',
        },
      ),
      p(
        'Baris pertama adalah bukti paling penting. Perintah `python` sekarang menunjuk ke dalam `.venv`, bukan ke Python sistem. Baris `pip --version` juga menyebut folder `.venv`, artinya library yang kamu pasang akan masuk ke sana. Daftar `pip list` hanya berisi pip, karena virtual environment baru selalu kosong. Setelah `deactivate`, perintah `which python` kembali menunjuk `/usr/local/bin/python`, yaitu Python di luar venv.',
      ),
      callout(
        'warning',
        'PowerShell menolak menjalankan skrip aktivasi',
        'Dokumentasi `venv` menyebut bahwa di Windows, skrip `Activate.ps1` mungkin perlu diizinkan lebih dulu dengan perintah PowerShell `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`. Pengaturan ini hanya berlaku untuk akun penggunamu, bukan untuk seluruh komputer.',
      ),

      h2('5. Memasang library dengan versi terkunci'),
      p(
        'Dengan venv aktif, pasang empat library utama Kategori 1. Versinya ditulis lengkap dengan dua tanda sama dengan, supaya hasil di laptopmu sama dengan hasil di materi ini.',
      ),
      code(
        'bash',
        `
        pip install pandas==3.1.0 numpy==2.5.4 matplotlib==3.11.2 jupyterlab==4.6.5
        `,
      ),
      code(
        'text',
        `
        Collecting pandas==3.1.0
          Downloading pandas-3.1.0-cp314-cp314-manylinux_2_24_x86_64.manylinux_2_28_x86_64.whl.metadata (18 kB)
        Collecting numpy==2.5.4
        ...
        Successfully installed ... jupyterlab-4.6.5 ... matplotlib-3.11.2 ... numpy-2.5.4 ... pandas-3.1.0 ...

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        `,
        {
          caption:
            'Dipotong dari keluaran asli. Empat library yang diminta menarik 95 library lain yang mereka butuhkan, sehingga yang terpasang 99',
        },
      ),
      p(
        'Kamu meminta empat library, tetapi pip memasang 99. Sisanya adalah library yang dibutuhkan keempatnya untuk bekerja, disebut dependency. JupyterLab sendiri yang paling banyak membawanya. Folder `.venv` setelah pemasangan ini berukuran 482 MB, satu alasan lagi kenapa folder itu tidak pernah dimasukkan ke Git atau dikirim ke orang lain. Dua baris `[notice]` di akhir hanya kabar bahwa ada pip yang lebih baru. Itu bukan error, dan pemasanganmu sudah berhasil.',
      ),
      code(
        'bash',
        `
        python -c "import pandas, numpy, matplotlib; print(pandas.__version__, numpy.__version__, matplotlib.__version__)"
        pip freeze > requirements.txt
        `,
      ),
      code(
        'text',
        `
        3.1.0 2.5.4 3.11.2
        `,
        { caption: 'Keluaran asli. File requirements.txt yang terbentuk berisi 99 baris' },
      ),
      p(
        'Perintah pertama memastikan ketiga library bisa dipanggil dan versinya benar. Perintah kedua menyimpan daftar semua library beserta versi persisnya ke `requirements.txt`. Saat memindah project ke komputer lain, yang dikirim adalah notebook dan `requirements.txt`, bukan folder `.venv`. Di komputer tujuan, buat venv baru lalu jalankan `pip install -r requirements.txt`.',
      ),

      h2('Coba sendiri'),
      p(
        'Buat venv kedua bernama `.venv-coba` di folder lain, aktifkan, lalu jalankan `pip list`. Sebelum menjalankan, tebak isinya. Lalu jalankan `deactivate` dan periksa lagi lokasi `python`.',
      ),
      table(
        ['Perintah', 'Hasil yang benar'],
        [
          ['`pip list` di venv yang baru dibuat', 'Hanya `pip`, karena venv baru selalu kosong'],
          [
            '`python -c "import pandas"` di venv baru itu',
            "`ModuleNotFoundError: No module named 'pandas'`",
          ],
          ['`which python` setelah `deactivate`', 'Kembali ke Python di luar venv'],
        ],
        'Ketiga perilaku ini dijalankan sungguhan di container `python:3.14-slim`',
      ),
      p(
        'Baris kedua menjelaskan pesan yang dilihat Dimas di laptop Bu Rina. pandas memang terpasang di komputer itu, tetapi di venv lain. Setiap venv adalah dunia terpisah, dan itulah tujuannya.',
      ),

      h2('Rangkuman'),
      ul(
        'Periksa Python dengan `python --version` atau `python3 --version`. Di Ubuntu hanya ada `python3`.',
        'Windows memakai Python install manager sejak Python 3.14. macOS memakai installer dari python.org. Linux memakai Python bawaan distribusi, minimal 3.12 untuk jalur ini.',
        'Buat satu virtual environment per project dengan `python3 -m venv .venv`, lalu aktifkan sebelum memasang apa pun.',
        'Pasang library dengan versi terkunci, lalu simpan daftarnya dengan `pip freeze > requirements.txt`.',
        'Folder `.venv` tidak pernah dikirim atau dimasukkan ke Git. Yang dikirim adalah `requirements.txt`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke masalah Dimas di awal sub-bab. Setelah memahami venv, ia mengubah cara kerjanya menjadi tiga langkah yang sama di laptop mana pun.',
      ),
      code(
        'bash',
        `
        # Di laptop Dimas, sekali saja setelah library terpasang
        pip freeze > requirements.txt

        # Di laptop Bu Rina, setelah menyalin notebook dan requirements.txt
        python3 -m venv .venv
        source .venv/bin/activate
        pip install -r requirements.txt
        `,
      ),
      p(
        'Ubuntu di laptop Bu Rina tadinya menolak `pip install` dengan pesan `externally-managed-environment`, karena Python sistem tidak boleh dicampur library dari pip. Di dalam venv yang aktif, larangan itu tidak berlaku, karena library masuk ke `.venv`, bukan ke sistem. Percobaan di container `ubuntu:24.04` membuktikannya. Setelah paket `python3-venv` dipasang, venv berhasil dibuat dan `pip --version` menunjuk ke `/tmp/.venv`. Notebook yang sama sekarang berjalan di kedua laptop dengan versi library yang persis sama, sehingga angka di laporan pun sama.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        The virtual environment was not created successfully because ensurepip is not
        available.  On Debian/Ubuntu systems, you need to install the python3-venv
        package using the following command.

            apt install python3.12-venv

        You may need to use sudo with that command.  After installing the python3-venv
        package, recreate your virtual environment.
        `,
        { caption: 'Keluaran asli di container `ubuntu:24.04` dengan Python 3.12.3' },
      ),
      p(
        'Ubuntu memecah Python menjadi beberapa paket, dan kemampuan membuat venv ada di paket terpisah. Pesannya sudah menyebut perbaikannya, yaitu `sudo apt install python3.12-venv`, lalu ulangi pembuatan venv.',
      ),
      code(
        'text',
        `
        error: externally-managed-environment

        × This environment is externally managed
        ╰─> To install Python packages system-wide, try apt install
            python3-xyz, where xyz is the package you are trying to
            install.

            If you wish to install a non-Debian-packaged Python package,
            create a virtual environment using python3 -m venv path/to/venv.
        `,
        {
          caption: 'Keluaran asli di `ubuntu:24.04`, dipotong. pip install dijalankan di luar venv',
        },
      ),
      p(
        'Ini bukan kerusakan. Ubuntu sengaja menolak library pip masuk ke Python sistem, mengikuti spesifikasi externally managed environments di Python Packaging User Guide. Di bagian bawah pesannya ada saran memakai `--break-system-packages`. Jangan ikuti saran itu, karena namanya sudah menjelaskan akibatnya. Jalan yang benar adalah venv.',
      ),
      code(
        'text',
        `
        ERROR: Ignored the following yanked versions: 3.0.4
        ERROR: Could not find a version that satisfies the requirement pandas==9.9.9 (from versions: 0.1, 0.2, ...)
        ERROR: No matching distribution found for pandas==9.9.9
        `,
        { caption: 'Keluaran asli, daftar versinya dipotong' },
      ),
      p(
        'Versi yang diminta tidak ada di PyPI. Pesan yang sama juga muncul bila versinya ada tetapi tidak mendukung Python yang kamu pakai. Dicoba sungguhan, `pip install numpy==2.5.4` di Python 3.11.18 berakhir dengan `No matching distribution found for numpy==2.5.4`, dan petunjuknya ada di baris sebelumnya, yaitu `Ignored the following versions that require a different python version`. Periksa angka versinya, lalu periksa Python-mu.',
      ),
      code(
        'text',
        `
        Collecting panda
        ...
          Building wheel for panda (pyproject.toml): finished with status 'done'
        Successfully installed certifi-2026.10.23 charset_normalizer-3.5.2 idna-3.20 panda-0.3.1 requests-2.34.2 setuptools-84.2.1 urllib3-2.8.0

        Name: panda
        Version: 0.3.1
        Summary: A Python implementation of the Panda REST interface
        `,
        {
          caption:
            'Keluaran asli dari pip install panda lalu pip show panda, dijalankan di container sekali pakai',
        },
      ),
      p(
        'Ini kesalahan paling berbahaya di sub-bab ini, justru karena tidak ada error. Kurang satu huruf s, dan pip dengan senang hati memasang library lain bernama panda, yang ternyata tidak ada hubungannya dengan data. Selama pemasangan, pip bahkan menjalankan langkah build milik library itu. Library yang ini tampaknya hanya library lama yang kebetulan bernama mirip, tetapi orang jahat memang sengaja mendaftarkan nama yang mirip library populer supaya terpasang oleh salah ketik. Biasakan menyalin nama library dari dokumentasi resminya, dan buka halamannya di pypi.org bila ragu.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`python: command not found`',
            'Ubuntu hanya punya `python3`, atau Python belum terpasang',
            'Pakai `python3`, atau aktifkan venv',
          ],
          [
            '`ensurepip is not available`',
            'Paket `python3-venv` belum terpasang di Ubuntu',
            '`sudo apt install python3.12-venv`, lalu buat ulang venv',
          ],
          [
            '`externally-managed-environment`',
            '`pip install` dijalankan di luar venv',
            'Aktifkan venv, jangan pakai `--break-system-packages`',
          ],
          [
            '`No matching distribution found`',
            'Versi tidak ada, atau tidak cocok dengan Python-mu',
            'Periksa angka versi dan versi Python',
          ],
          [
            "`No module named 'pandas'`",
            'Venv tempat pandas dipasang sedang tidak aktif',
            'Aktifkan venv yang benar, periksa dengan `which python`',
          ],
          [
            'Tidak ada error, tetapi library yang terpasang salah',
            'Salah ketik nama library',
            'Salin nama dari dokumentasi resmi, periksa dengan `pip show`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memasang library tanpa venv',
            'Lebih cepat, langsung bisa dipakai',
            'Semua project berbagi satu kotak dan saling merusak versi',
          ],
          [
            'Menjalankan `pip install` di terminal baru tanpa mengaktifkan venv',
            'Kemarin perintah yang sama berhasil',
            'venv mati setiap terminal ditutup, jadi library masuk ke tempat lain',
          ],
          [
            'Memasang tanpa versi, `pip install pandas`',
            'Selalu dapat yang terbaru',
            'Laptop lain bulan depan mendapat versi berbeda, dan hasilnya bisa berbeda',
          ],
          [
            'Mengirim folder `.venv` ke teman',
            'Semua library sudah ada di dalamnya',
            'Venv menunjuk ke path komputer asalnya dan tidak bisa dipindah. Kirim `requirements.txt`',
          ],
          [
            'Memakai `--break-system-packages` karena disarankan pesan error',
            'Pesannya sendiri yang menyarankan',
            'Library pip bercampur dengan Python milik sistem operasi',
          ],
        ],
      ),
      p(
        'Baris kedua adalah yang paling sering terjadi, bahkan pada orang yang sudah paham venv. Sebelum mengetik `pip install`, lirik dulu awal baris perintah. Kalau tidak ada `(.venv)`, aktifkan dulu.',
      ),
      callout(
        'tip',
        'Satu perintah untuk memastikan',
        'Bila ragu library akan masuk ke mana, jalankan `python -m pip --version`. Baris itu menyebut folder tempat pip akan memasang, dan dokumentasi Python sendiri menyarankan bentuk `python -m pip` karena selalu memakai pip milik Python yang sedang aktif.',
      ),

      references(
        {
          label: 'Install packages in a virtual environment using pip and venv',
          href: 'https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/',
          source: 'Python Packaging User Guide',
        },
        {
          label: 'venv — Creation of virtual environments',
          href: 'https://docs.python.org/3.14/library/venv.html',
          source: 'Python',
          note: 'Sifat venv, file .gitignore otomatis, dan pengaturan PowerShell',
        },
        {
          label: 'Using Python on Windows',
          href: 'https://docs.python.org/3.14/using/windows.html',
          source: 'Python',
          note: 'Python install manager dan tabel troubleshooting',
        },
        {
          label: 'Using Python on macOS',
          href: 'https://docs.python.org/3.14/using/mac.html',
          source: 'Python',
        },
        {
          label: 'Using Python on Unix platforms',
          href: 'https://docs.python.org/3.14/using/unix.html',
          source: 'Python',
        },
        {
          label: 'Download Python',
          href: 'https://www.python.org/downloads/',
          source: 'python.org',
        },
        {
          label: 'Externally Managed Environments',
          href: 'https://packaging.python.org/en/latest/specifications/externally-managed-environments/',
          source: 'Python Packaging User Guide',
          note: 'Alasan di balik pesan externally-managed-environment',
        },
        {
          label: 'pandas',
          href: 'https://pypi.org/project/pandas/',
          source: 'PyPI',
          note: 'Halaman resmi pandas di PyPI, tempat memeriksa nama dan versinya',
        },
      ),
    ],
  ),

  written(
    'jupyterlab-dan-notebook',
    'JupyterLab dan Notebook Pertama',
    14,
    'Menjalankan JupyterLab dari virtual environment, memahami token yang menjaganya, mengenali bagian layarnya, menulis sel kode dan sel Markdown, dan mengetahui isi file .ipynb sebelum membagikannya.',
    [
      p(
        'Dimas mencoba Python langsung di terminal. Ia mengetik `harga = 18000`, lalu `harga * 3`, dan terminal menjawab 54000. Rasanya menyenangkan, sampai ia ingin memperlihatkan hitungannya kepada Bu Rina besok pagi. Semua yang ia ketik sudah tergulung ke atas, tidak tersimpan di mana pun, dan tidak ada catatan kenapa angka 18000 dipakai.',
      ),
      p(
        'Data scientist bekerja seperti peneliti di laboratorium, mencoba sesuatu, melihat hasilnya, mencatat temuannya, lalu mencoba lagi. Alat yang dibuat untuk cara kerja itu adalah notebook. Kode, hasilnya, dan catatan berbahasa biasa tersimpan berdampingan dalam satu file, dan file itu bisa dibuka lagi besok, dijalankan ulang, atau dibagikan. Di sub-bab ini kamu menjalankan JupyterLab, aplikasi notebook yang dipasang di sub-bab 1.2, lalu membuat notebook pertamamu.',
      ),

      terms(
        {
          term: 'Jupyter',
          meaning:
            'Proyek open source yang membuat format notebook dan aplikasi-aplikasinya, dibaca "ju-pi-ter". Dokumentasi Jupyter menyebut namanya berasal dari tiga bahasa yang pertama didukung, yaitu Julia, Python, dan R. Format notebook-nya juga dipakai alat lain, termasuk Google Colab yang menurut FAQ-nya dibangun di atas Jupyter.',
        },
        {
          term: 'JupyterLab',
          meaning:
            'Aplikasi Jupyter untuk bekerja dengan notebook, dijalankan dari terminal lalu dibuka di browser. Dokumentasinya menyebut ia juga tersedia sebagai aplikasi desktop terpisah, tetapi materi ini memakai versi yang dijalankan dari terminal. Versi yang dipakai adalah 4.6.5.',
        },
        {
          term: 'cell (sel)',
          meaning:
            'Satu kotak di dalam notebook. Sel kode berisi Python dan hasilnya tampil di bawahnya setelah dijalankan. Sel Markdown berisi tulisan biasa untuk judul dan catatan. Di materi ini kata sel dan cell dipakai bergantian.',
        },
        {
          term: 'kernel',
          meaning:
            'Program terpisah yang benar-benar menjalankan kode di notebook, dibaca "ker-nel". JupyterLab hanya tampilan di browser. Ketika kamu menjalankan sel, kodenya dikirim ke kernel Python, lalu hasilnya dikirim balik untuk ditampilkan. Sub-bab 1.4 membahas kenapa pemisahan ini penting.',
        },
        {
          term: 'Markdown',
          meaning:
            'Cara menulis teks berformat dengan tanda sederhana. Satu tanda pagar di awal baris menjadi judul, dan teks di antara dua bintang ganda menjadi tebal. Dipakai di sel Markdown untuk menulis tujuan analisis dan kesimpulannya.',
        },
        {
          term: 'localhost dan port',
          meaning:
            'Alamat `localhost` berarti komputermu sendiri. Port adalah nomor pintu yang dipakai sebuah program, dan JupyterLab memakai 8888 bila pintu itu kosong. Jadi `http://localhost:8888` artinya program di komputermu sendiri yang menunggu di pintu 8888.',
        },
        {
          term: 'token',
          meaning:
            'Deretan huruf dan angka acak yang dibuat JupyterLab setiap kali dijalankan, tertulis di akhir alamat sebagai `?token=...`. Dokumentasi Jupyter Server menyebut autentikasi token menyala secara bawaan. Siapa pun yang memegang alamat lengkap dengan token-nya bisa menjalankan kode di komputermu, jadi perlakukan seperti password.',
        },
        {
          term: '.ipynb',
          meaning:
            'Akhiran file notebook Jupyter, dibaca per huruf "i-pi-wai-en-bi". Dokumentasi Jupyter menyebut file ini disimpan dalam struktur JSON, yaitu teks biasa yang memuat kode, hasil, dan catatan sekaligus. Isinya diperlihatkan di bagian 6.',
        },
      ),

      h2('1. Menjalankan JupyterLab'),
      p(
        'Buka terminal, masuk ke folder `belajar-data`, aktifkan virtual environment, lalu jalankan JupyterLab. Dokumentasi JupyterLab menyarankan menjalankannya dari folder kerjamu, bukan dari akar disk seperti `C:\\` atau garis miring di Linux, supaya file sistem tidak ikut tersentuh.',
      ),
      code(
        'bash',
        `
        cd belajar-data
        source .venv/bin/activate
        jupyter lab
        `,
        { caption: 'Di Windows, baris kedua diganti .venv\\Scripts\\activate' },
      ),
      code(
        'text',
        `
        [I 2026-11-03 14:05:55.857 ServerApp] Serving notebooks from local directory: /tmp/belajar-data
        [I 2026-11-03 14:05:55.857 ServerApp] Jupyter Server 2.21.1 is running at:
        [I 2026-11-03 14:05:55.857 ServerApp] http://localhost:8888/lab?token=<TOKEN>
        [I 2026-11-03 14:05:55.857 ServerApp]     http://127.0.0.1:8888/lab?token=<TOKEN>
        [I 2026-11-03 14:05:55.857 ServerApp] Use Control-C to stop this server and shut down all kernels (twice to skip confirmation).
        [C 2026-11-03 14:05:55.859 ServerApp]

            To access the server, open this file in a browser:
                file:/tmp/.local/share/jupyter/runtime/jpserver-9-open.html
            Or copy and paste one of these URLs:
                http://localhost:8888/lab?token=<TOKEN>
                http://127.0.0.1:8888/lab?token=<TOKEN>
        `,
        {
          caption:
            'Potongan log asli JupyterLab 4.6.5. Token aslinya diganti tulisan TOKEN, dan belasan baris pemuatan extension di atasnya tidak ditampilkan',
        },
      ),
      p(
        'Log ini terlihat menakutkan, padahal hanya empat informasi yang perlu kamu baca. Baris `Serving notebooks from local directory` menyebut folder yang akan tampil di JupyterLab, jadi pastikan itu folder project-mu. Baris `is running at` menyebut alamatnya. Baris `Use Control-C to stop` memberi tahu cara mematikannya. Lalu kotak di bawahnya mengulang alamat lengkap dengan token, untuk disalin bila browser tidak terbuka sendiri.',
      ),
      p(
        'Dokumentasi JupyterLab menyebut browser akan terbuka otomatis. Biarkan jendela terminal itu tetap terbuka selama kamu bekerja, karena terminal itulah yang menjalankan JupyterLab. Menutupnya sama dengan mematikan JupyterLab, dan sel yang belum disimpan bisa hilang.',
      ),

      h2('2. Token menjaga pintu'),
      p(
        'Selama JupyterLab berjalan, siapa pun yang bisa membuka alamatnya bisa menjalankan kode Python di komputermu, termasuk kode yang menghapus file. Token adalah kuncinya. Percobaan berikut mengetuk pintu JupyterLab yang sedang berjalan dengan tiga cara.',
      ),
      table(
        ['Yang dicoba', 'Jawaban JupyterLab'],
        [
          ['Membuka `/lab` tanpa token', '`302`, dialihkan ke `/login?next=%2Flab`'],
          ['Meminta daftar file dengan token salah', '`403`, ditolak'],
          ['Meminta daftar file dengan token yang benar', '`200`, diterima'],
        ],
        'Dijalankan sungguhan terhadap JupyterLab 4.6.5 dengan Jupyter Server 2.21.1',
      ),
      p(
        'Karena itu, jangan menempelkan alamat lengkap dengan token di grup chat, tangkapan layar, atau forum tanya jawab. Bila tidak sengaja terlanjur, matikan JupyterLab dengan `Ctrl+C` lalu jalankan lagi. Token baru dibuat setiap kali dijalankan, sehingga token lama tidak berlaku lagi. Alamat `localhost` juga membantu, karena secara bawaan JupyterLab hanya menunggu di komputermu sendiri, seperti terlihat di log.',
      ),

      h2('3. Bagian-bagian layar'),
      p(
        'Dokumentasi JupyterLab membagi layarnya menjadi tiga bagian besar, yaitu menu bar di atas, sidebar kiri yang bisa dilipat, dan area kerja utama di tengah.',
      ),
      table(
        ['Bagian', 'Letaknya', 'Isinya'],
        [
          [
            'Menu bar',
            'Paling atas',
            'Menu File untuk file dan folder, Edit, View, Run untuk menjalankan sel, Kernel untuk mengelola kernel, dan menu lain',
          ],
          [
            'Sidebar kiri',
            'Tepi kiri, deretan ikon',
            'File browser, daftar kernel dan terminal yang berjalan, command palette, dan daftar tab',
          ],
          [
            'Area kerja utama',
            'Tengah',
            'Notebook dan file yang sedang dibuka, masing-masing di tab sendiri',
          ],
          [
            'Launcher',
            'Tab di area kerja, muncul saat tombol tambah di file browser diklik',
            'Pilihan kernel untuk notebook baru, misalnya Python 3',
          ],
        ],
        'Disusun dari halaman The JupyterLab Interface dan Notebooks di dokumentasi JupyterLab',
      ),

      h2('4. Notebook pertama'),
      steps(
        {
          title: 'Buat notebook',
          body: 'Dokumentasi JupyterLab menyebut caranya, klik tombol tambah di file browser lalu pilih kernel di tab Launcher. Pilih yang bertuliskan Python 3. File baru bernama `Untitled.ipynb` muncul di file browser.',
        },
        {
          title: 'Beri nama',
          body: 'Klik kanan nama file di file browser, pilih Rename, lalu ganti menjadi `rekap-kopi-pagi.ipynb`. Nama tanpa spasi lebih mudah dipakai dari terminal nanti.',
        },
        {
          title: 'Tulis kode di sel pertama',
          body: 'Klik sel kosong, ketik `harga = 18000`, tekan Enter untuk baris baru, lalu ketik `harga * 3`.',
        },
        {
          title: 'Jalankan',
          body: 'Tekan `Shift+Enter`. Hasil 54000 muncul di bawah sel, dan kursor pindah ke sel berikutnya.',
        },
        {
          title: 'Simpan',
          body: 'Tekan `Ctrl+S`, atau `Cmd+S` di Mac. Pengaturan bawaan JupyterLab 4.6.5 juga menyimpan otomatis setiap 120 detik, tetapi biasakan menyimpan sendiri sebelum menutup apa pun.',
        },
      ),
      p(
        'Di sebelah kiri sel yang sudah dijalankan muncul tanda seperti `[1]`. Angka itu urutan eksekusi, yaitu sel ini dijalankan paling pertama sejak kernel menyala. Angka ini akan sangat penting di sub-bab 1.4.',
      ),

      h2('5. Dua mode dan shortcut yang paling berguna'),
      p(
        'Notebook punya dua mode. Dokumentasi JupyterLab menyebutnya edit mode dan command mode. Di edit mode, ketikanmu masuk ke dalam sel dan garis tepi sel berwarna biru. Di command mode, tombol keyboard bekerja pada sel sebagai satu kesatuan, misalnya menambah atau menghapus sel, dan garis tepinya abu-abu. Tekan Enter untuk masuk edit mode dan Esc untuk keluar ke command mode.',
      ),
      table(
        ['Tombol', 'Mode', 'Yang terjadi'],
        [
          ['`Shift+Enter`', 'Edit', 'Jalankan sel, lalu pindah ke sel berikutnya'],
          ['`Ctrl+Enter`', 'Edit dan command', 'Jalankan sel, tetap di sel itu'],
          ['`Alt+Enter`', 'Edit dan command', 'Jalankan sel, lalu sisipkan sel baru di bawahnya'],
          ['`Esc`', 'Edit', 'Keluar ke command mode'],
          ['`Enter`', 'Command', 'Masuk edit mode pada sel yang dipilih'],
          ['`A` atau `B`', 'Command', 'Sisipkan sel baru di atas atau di bawah'],
          ['`M` atau `Y`', 'Command', 'Ubah sel menjadi Markdown atau kembali menjadi kode'],
          ['`D` lalu `D`', 'Command', 'Hapus sel. Tekan `Z` untuk membatalkannya'],
          [
            '`Tab`',
            'Edit',
            'Tampilkan pilihan pelengkap nama, misalnya setelah `harga.` atau `pd.`',
          ],
        ],
        'Dibaca dari schema shortcut bawaan JupyterLab 4.6.5. Di Mac, Ctrl pada baris kedua diganti Cmd',
      ),
      p(
        'Kamu tidak perlu menghafal semuanya hari ini. Mulailah dengan `Shift+Enter` saja. Sisanya akan melekat sendiri setelah beberapa hari memakai notebook.',
      ),

      h2('6. Sel Markdown dan isi file .ipynb'),
      p(
        'Tambahkan sel di atas sel pertama dengan `Esc` lalu `A`, tekan `M` untuk mengubahnya menjadi Markdown, lalu ketik `# Rekap Kopi Pagi` dan jalankan dengan `Shift+Enter`. Tanda pagar dan teksnya berubah menjadi judul besar. Biasakan setiap notebook dibuka dengan judul dan satu kalimat tentang pertanyaan yang ingin dijawab.',
      ),
      p(
        'Sekarang lihat apa yang sebenarnya tersimpan. Notebook dua sel tadi, judul Markdown dan sel kode yang menghasilkan 54000, disimpan sebagai teks JSON seperti di bawah.',
      ),
      code(
        'json',
        `
        {
         "cells": [
          {
           "cell_type": "markdown",
           "source": ["# Rekap Kopi Pagi"]
          },
          {
           "cell_type": "code",
           "execution_count": 1,
           "outputs": [
            {
             "data": {"text/plain": ["54000"]},
             "execution_count": 1,
             "output_type": "execute_result"
            }
           ],
           "source": ["harga = 18000\\n", "harga * 3"]
          }
         ],
         "metadata": {"language_info": {"name": "python", "version": "3.14.10"}},
         "nbformat": 4,
         "nbformat_minor": 5
        }
        `,
        {
          caption:
            'Diringkas dari file asli yang dibuat dan dijalankan dengan nbformat dan kernel Python 3.14.10. Kolom id dan metadata waktu eksekusi dihapus supaya mudah dibaca',
        },
      ),
      p(
        'Perhatikan bagian `outputs`. Hasil setiap sel ikut tersimpan di file, bukan hanya kodenya. Untuk angka 54000 hal itu tidak masalah. Tetapi bila sel menampilkan tabel pelanggan lengkap dengan nomor telepon, nomor-nomor itu ikut tersimpan di file `.ipynb`, dan ikut terkirim saat notebook dibagikan, walau kodenya hanya satu baris `df.head()`.',
      ),

      h2('7. Google Colab sebagai alternatif'),
      p(
        'Google Colab adalah layanan notebook yang berjalan di server Google. FAQ resminya menyebut Colab sebagai layanan Jupyter Notebook yang dihosting, tidak butuh pemasangan apa pun, dan bisa dipakai tanpa biaya, dengan sumber daya yang tidak dijamin dan batas pemakaian yang bisa berubah. Format notebook-nya sama, `.ipynb`, sehingga notebook dari jalur ini bisa dibuka di sana.',
      ),
      p(
        'Jalur ini tetap memakai JupyterLab di komputermu sendiri karena tiga alasan. Versi Python dan library di Colab ditentukan Google, sehingga hasilnya bisa berbeda dari materi. Data yang diunggah ke Colab berada di server orang lain, yang penting diperhatikan untuk data pelanggan sungguhan. Lalu, Colab tidak bisa dijalankan dari komputer tempat materi ini ditulis, jadi perilakunya tidak bisa diperiksa di sini.',
      ),

      h2('Coba sendiri'),
      p(
        'Buat notebook `latihan-1-3.ipynb` dengan tiga sel. Sel pertama Markdown berisi judul. Sel kedua berisi `harga = 15000`. Sel ketiga berisi `harga * 2`. Jalankan semuanya berurutan dengan `Shift+Enter`, lalu tebak dulu sebelum melihat hasilnya.',
      ),
      table(
        ['Sel', 'Yang tampil setelah dijalankan'],
        [
          ['Sel Markdown `# Latihan`', 'Judul besar bertuliskan Latihan, tanpa angka eksekusi'],
          [
            '`harga = 15000`',
            'Tidak ada hasil, karena isinya hanya menyimpan nilai. Tanda `[1]` muncul',
          ],
          ['`harga * 2`', '30000, dengan tanda `[2]`'],
        ],
      ),
      p(
        'Sel kedua tidak menampilkan apa pun, dan itu benar. Notebook hanya menampilkan hasil baris terakhir sebuah sel bila baris itu menghasilkan nilai. Menyimpan nilai ke nama `harga` tidak menghasilkan nilai untuk ditampilkan. Aturan ini dibuktikan lebih lengkap di sub-bab 1.4.',
      ),

      h2('Rangkuman'),
      ul(
        'JupyterLab dijalankan dengan `jupyter lab` dari folder project, setelah virtual environment diaktifkan.',
        'Terminal yang menjalankan JupyterLab harus tetap terbuka. `Ctrl+C` mematikannya.',
        'Token di alamat JupyterLab adalah kunci. Tanpa token ditolak, jadi jangan bagikan alamat lengkapnya.',
        'Notebook terdiri dari sel kode dan sel Markdown. `Shift+Enter` menjalankan sel dan pindah ke sel berikutnya.',
        'File `.ipynb` menyimpan hasil setiap sel, termasuk data yang ditampilkan. Periksa hasilnya sebelum membagikan notebook.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menyelesaikan notebook analisis member Kopi Pagi dan ingin membagikannya ke teman kuliahnya untuk minta pendapat. Salah satu selnya menampilkan lima baris pertama tabel member, lengkap dengan nama dan nomor telepon. Kode sel itu hanya satu baris, tetapi seperti terlihat di bagian 6, hasilnya tersimpan utuh di dalam file.',
      ),
      steps(
        {
          title: 'Hapus hasil sebelum membagikan',
          body: 'Menu Kernel di JupyterLab punya perintah Restart Kernel and Clear Outputs of All Cells. Perintah itu mematikan kernel lalu membersihkan semua hasil, sehingga yang tersisa hanya kode dan tulisan.',
        },
        {
          title: 'Simpan dengan nama berbeda',
          body: 'Simpan salinannya sebagai `analisis-member-tanpa-hasil.ipynb`, supaya notebook aslinya tetap utuh untuk dipakai sendiri.',
        },
        {
          title: 'Periksa ulang',
          body: 'Buka file salinan itu dan pastikan tidak ada tabel yang tampil. Data mentahnya juga tidak ikut dikirim, karena data berada di file CSV terpisah yang tidak dibagikan.',
        },
      ),
      p(
        'Temannya tetap bisa membaca seluruh langkah analisis Dimas, tetapi tidak melihat satu pun data pelanggan. Kebiasaan ini sederhana, dan ia menutup cara bocor data yang paling sering tidak disadari pemula, yaitu file notebook yang terlihat hanya berisi kode padahal membawa hasil di dalamnya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        bash: line 1: jupyter: command not found
        `,
        { caption: 'Keluaran asli di Python 3.14.10 tanpa JupyterLab terpasang' },
      ),
      p(
        'Perintah `jupyter` hanya ada setelah JupyterLab dipasang, dan hanya terlihat saat virtual environment tempat ia dipasang sedang aktif. Penyebab paling umum adalah terminal baru yang belum mengaktifkan venv. Aktifkan venv, lalu ulangi.',
      ),
      code(
        'text',
        `
        [I 2026-11-03 14:06:35.591 ServerApp] The port 8888 is already in use, trying another port.
        [I 2026-11-03 14:06:35.591 ServerApp] Jupyter Server 2.21.1 is running at:
        [I 2026-11-03 14:06:35.591 ServerApp] http://localhost:8889/lab?token=<TOKEN>
        `,
        {
          caption: 'Log asli saat JupyterLab kedua dijalankan sementara yang pertama masih menyala',
        },
      ),
      p(
        'Ini bukan error, tetapi sering membingungkan. Port 8888 sudah dipakai JupyterLab lain yang lupa dimatikan, misalnya di jendela terminal yang tersembunyi, sehingga yang baru pindah ke 8889. Akibatnya ada dua JupyterLab dengan dua kernel. Matikan yang tidak dipakai dengan `Ctrl+C` di terminalnya.',
      ),
      table(
        ['Yang terlihat', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`jupyter: command not found`',
            'JupyterLab belum dipasang, atau venv-nya tidak aktif',
            'Aktifkan venv, lalu `pip install jupyterlab==4.6.5` bila belum',
          ],
          [
            '`The port 8888 is already in use`',
            'Masih ada JupyterLab lain yang berjalan',
            'Matikan yang lama dengan `Ctrl+C`',
          ],
          [
            'Browser menampilkan halaman login',
            'Alamat dibuka tanpa token',
            'Salin alamat lengkap dari terminal, termasuk bagian token',
          ],
          [
            'File project tidak terlihat di file browser',
            'JupyterLab dijalankan dari folder lain',
            'Periksa baris `Serving notebooks from local directory`, lalu jalankan dari folder project',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menutup terminal setelah browser terbuka',
            'Kerjanya kan di browser',
            'Terminal itulah yang menjalankan JupyterLab dan kernelnya',
          ],
          [
            'Menempel alamat lengkap dengan token saat minta bantuan',
            'Supaya orang lain bisa melihat masalahnya',
            'Siapa pun yang bisa mengakses alamat itu dapat menjalankan kode di komputermu',
          ],
          [
            'Membagikan notebook tanpa memeriksa hasilnya',
            'Isinya cuma kode',
            'Hasil setiap sel, termasuk tabel data, tersimpan di file `.ipynb`',
          ],
          [
            'Menjalankan `jupyter lab` dari folder home atau akar disk',
            'Semua file jadi terlihat',
            'File sistem ikut terlihat dan bisa tersentuh. Dokumentasi menyarankan folder kerja',
          ],
        ],
      ),
      p(
        'Baris ketiga adalah yang paling sering lolos, karena dari luar sebuah notebook tampak seperti file kode biasa. Jadikan kebiasaan untuk membersihkan hasil sebelum notebook keluar dari komputermu, kecuali kamu memang sengaja membagikan hasilnya.',
      ),
      callout(
        'tip',
        'Satu notebook, satu pertanyaan',
        'Notebook yang mencoba menjawab semua hal sekaligus cepat menjadi ratusan sel yang tidak bisa dibaca. Buat notebook baru untuk setiap pertanyaan, beri nama yang menjelaskan pertanyaannya, dan tulis tujuannya di sel Markdown pertama.',
      ),

      references(
        {
          label: 'Installation',
          href: 'https://jupyterlab.readthedocs.io/en/stable/getting_started/installation.html',
          source: 'JupyterLab',
        },
        {
          label: 'Starting JupyterLab',
          href: 'https://jupyterlab.readthedocs.io/en/stable/getting_started/starting.html',
          source: 'JupyterLab',
          note: 'Termasuk saran tidak menjalankannya dari akar disk',
        },
        {
          label: 'The JupyterLab Interface',
          href: 'https://jupyterlab.readthedocs.io/en/stable/user/interface.html',
          source: 'JupyterLab',
        },
        {
          label: 'Notebooks',
          href: 'https://jupyterlab.readthedocs.io/en/stable/user/notebook.html',
          source: 'JupyterLab',
          note: 'Membuat notebook, edit mode, dan command mode',
        },
        {
          label: 'Security in the Jupyter Server',
          href: 'https://jupyter-server.readthedocs.io/en/latest/operators/security.html',
          source: 'Jupyter Server',
          note: 'Cara token bekerja',
        },
        {
          label: 'What is Jupyter?',
          href: 'https://docs.jupyter.org/en/latest/what_is_jupyter.html',
          source: 'Project Jupyter',
          note: 'Asal nama Jupyter dan format file .ipynb',
        },
        {
          label: 'Colaboratory Frequently Asked Questions',
          href: 'https://research.google.com/colaboratory/faq.html',
          source: 'Google',
        },
      ),
    ],
  ),

  written(
    'kernel-dan-urutan-sel',
    'Kernel, Sel, dan Urutan Eksekusi',
    13,
    'Kenapa notebook bisa memberi hasil berbeda di dua komputer, apa yang diingat kernel, arti angka di kurung siku, apa yang ditampilkan sebuah sel, dan kebiasaan Restart Kernel and Run All Cells sebelum membagikan hasil.',
    [
      p(
        "Notebook Dimas menghitung total penjualan setelah diskon dan hasilnya 59400. Ia mengirim notebook itu ke Bu Rina. Bu Rina membukanya, memilih menu untuk menjalankan semua sel dari atas, dan sel terakhir berubah menjadi pesan merah, `NameError: name 'diskon' is not defined`. Di laptop Dimas angkanya keluar, di laptop Bu Rina tidak. Kodenya sama persis. Apa yang berbeda?",
      ),
      p(
        'Yang berbeda adalah ingatan kernel. Kemarin Dimas sempat menulis sel berisi `diskon = 0.1`, menjalankannya, lalu menghapus sel itu karena merasa sudah tidak perlu. Selnya hilang dari layar, tetapi kernel di laptopnya masih mengingat `diskon`. Notebook yang dikirim tidak membawa ingatan itu. Sub-bab ini membongkar cara kerja kernel supaya kamu tidak pernah terjebak di sini, dan setiap keluaran di bawah adalah keluaran asli kernel Jupyter.',
      ),

      terms(
        {
          term: 'state (keadaan) kernel',
          meaning:
            'Semua nama dan nilai yang sedang diingat kernel, misalnya `harga` bernilai 22000 dan `jumlah` bernilai 3. Keadaan ini dibentuk oleh sel-sel yang pernah dijalankan, dalam urutan saat dijalankan, bukan oleh sel yang sedang terlihat di layar.',
        },
        {
          term: 'execution count',
          meaning:
            'Angka di dalam kurung siku di kiri sel, misalnya `[3]`, yang menyatakan sel itu dijalankan sebagai yang ketiga sejak kernel menyala. Di keluaran kernel ia tertulis `In [3]`. Sel yang belum pernah dijalankan memiliki kurung kosong.',
        },
        {
          term: 'hidden state',
          meaning:
            'Keadaan kernel yang tidak bisa dilihat dari isi notebook, dibaca "hid-den steit". Contohnya nilai dari sel yang sudah dihapus, atau nilai yang berubah karena satu sel dijalankan dua kali. Hidden state adalah penyebab utama notebook yang jalan di satu komputer tetapi gagal di komputer lain.',
        },
        {
          term: 'restart kernel',
          meaning:
            'Mematikan kernel lalu menyalakannya lagi dalam keadaan kosong. Semua nama dan nilai hilang, tetapi kode dan hasil yang tampil di notebook tetap ada. Ada di menu Kernel.',
        },
        {
          term: 'Restart Kernel and Run All Cells',
          meaning:
            'Perintah di menu Kernel JupyterLab yang me-restart kernel lalu menjalankan semua sel dari atas ke bawah. Ini cara meniru apa yang terjadi saat orang lain membuka notebook-mu untuk pertama kali.',
        },
        {
          term: 'expression (ekspresi)',
          meaning:
            'Potongan kode yang menghasilkan nilai, misalnya `harga * jumlah` yang menghasilkan 66000. Berbeda dengan `harga = 18000`, yang menyimpan nilai tetapi tidak menghasilkan nilai untuk ditampilkan. Notebook menampilkan hasil ekspresi di baris terakhir sebuah sel.',
        },
        {
          term: 'print',
          meaning:
            'Fungsi bawaan Python untuk menampilkan teks, ditulis `print(harga)`. Berbeda dengan tampilan otomatis notebook, `print` menampilkan setiap kali dipanggil, di baris mana pun, dan tetap bekerja saat kode dijalankan di luar notebook.',
        },
        {
          term: 'help',
          meaning:
            'Fungsi bawaan Python yang menampilkan penjelasan sebuah fungsi, misalnya `help(round)`. Isinya diambil dari dokumentasi yang ditulis di dalam fungsi itu sendiri, sehingga selalu cocok dengan versi yang terpasang.',
        },
      ),

      h2('1. Kernel mengingat, notebook tidak'),
      p(
        'Bayangkan kernel sebagai papan tulis di belakang kelas. Setiap kali sebuah sel dijalankan, kernel menulis atau menghapus sesuatu di papan itu. Notebook adalah buku catatan berisi instruksi. Yang menentukan isi papan bukan isi buku, melainkan instruksi mana yang benar-benar sudah dibacakan, berapa kali, dan dalam urutan apa.',
      ),
      p(
        'Perumpamaan ini berhenti berlaku di satu hal. Papan tulis sungguhan bisa dilihat semua orang, sedangkan isi kernel tidak terlihat sama sekali dari notebook. Satu-satunya cara melihatnya adalah menjalankan kode yang menampilkan nilai, atau mengosongkan papan lewat restart lalu membacakan ulang semua instruksi dari awal.',
      ),

      h2('2. Angka di kurung siku'),
      p(
        'Berikut enam sel yang dijalankan berurutan. Perhatikan sel keempat yang sengaja dijalankan dua kali, karena seseorang mengira klik pertamanya belum masuk.',
      ),
      code(
        'python',
        `
        # In [1]
        harga = 18000

        # In [2]
        jumlah = 3

        # In [3]
        harga * jumlah

        # In [4]
        harga = harga + 2000
        harga

        # In [5], sel yang sama dijalankan sekali lagi
        harga = harga + 2000
        harga

        # In [6]
        harga * jumlah
        `,
        { caption: 'Baris yang diawali tanda pagar adalah komentar, diabaikan Python' },
      ),
      table(
        ['Urutan', 'Hasil yang tampil'],
        [
          ['`In [1]` dan `In [2]`', 'Tidak ada, keduanya hanya menyimpan nilai'],
          ['`In [3]`', '54000'],
          ['`In [4]`', '20000'],
          ['`In [5]`', '22000'],
          ['`In [6]`', '66000'],
        ],
        'Keluaran asli dari kernel Jupyter, Python 3.14.10',
      ),
      p(
        'Sel `In [3]` dan `In [6]` berisi kode yang persis sama, tetapi hasilnya 54000 dan 66000. Penyebabnya sel keempat. Ia menambah 2000 ke nilai `harga` yang sedang diingat kernel, dan menjalankannya dua kali berarti menambah 4000. Di layar, sel itu hanya terlihat satu kali, dengan angka `[5]` di kirinya. Orang yang membaca notebook ini tanpa melihat urutan angkanya akan mengira harga yang dipakai 20000, padahal kernel menghitung dengan 22000.',
      ),
      callout(
        'tip',
        'Kebiasaan aman untuk sel yang mengubah nilai',
        'Sel seperti `harga = harga + 2000` hasilnya berbeda setiap kali dijalankan. Lebih aman menulis nilai akhirnya langsung, misalnya `harga = 20000`, atau menghitungnya dari nama lain yang tidak berubah, misalnya `harga_baru = harga_lama + 2000`. Sel seperti itu boleh dijalankan berapa kali pun dengan hasil yang sama.',
      ),

      h2('3. Urutan di layar bukan urutan dijalankan'),
      p(
        'Notebook tidak memaksa sel dijalankan dari atas. Kamu bebas mengklik sel mana pun dan menjalankannya. Bila sel yang memakai sebuah nama dijalankan sebelum sel yang membuat nama itu, kernel belum punya nama tersebut.',
      ),
      code(
        'text',
        `
        ---------------------------------------------------------------------------
        NameError                                 Traceback (most recent call last)
        Cell In[1], line 1
        ----> 1 total = harga * jumlah

        NameError: name 'harga' is not defined
        `,
        {
          caption:
            'Keluaran asli. Sel `total = harga * jumlah` dijalankan pertama, sebelum sel `harga = 18000`',
        },
      ),
      p(
        "Perhatikan `Cell In[1]`. Sel ini dijalankan pertama walaupun di layar letaknya mungkin di bawah. Pesan `name 'harga' is not defined` artinya kernel belum pernah menerima perintah yang membuat `harga`. Perbaikannya bukan mengubah kode, melainkan menjalankan sel pembuat `harga` lebih dulu, atau lebih baik lagi, menjalankan semuanya dari atas.",
      ),

      h2('4. Sel yang dihapus masih diingat'),
      p(
        'Kembali ke masalah Dimas. Di laptopnya, urutannya seperti ini. Ia menjalankan `harga` dan `jumlah`, lalu sel `diskon = 0.1`, lalu sel total, dan mendapat 59400. Setelah itu sel diskon dihapus. Notebook yang tersimpan hanya berisi tiga sel.',
      ),
      code(
        'python',
        `
        harga = 18000

        jumlah = 3

        total = harga * jumlah * (1 - diskon)
        total
        `,
        { caption: 'Tiga sel yang tersisa di notebook, ditulis berurutan' },
      ),
      code(
        'text',
        `
        NameError                                 Traceback (most recent call last)
        Cell In[3], line 1
        ----> 1 total = harga * jumlah * (1 - diskon)
              2 total

        NameError: name 'diskon' is not defined
        `,
        { caption: 'Keluaran asli saat ketiga sel dijalankan di kernel yang baru dinyalakan' },
      ),
      p(
        'Di kernel yang baru, nama `diskon` memang tidak pernah dibuat. Ada satu hal lagi yang tersembunyi di angka 59400 milik Dimas. Kernelnya saat itu juga sudah menjalankan sel penambah harga dua kali, sehingga `harga` bernilai 22000, dan 22000 kali 3 kali 0,9 sama dengan 59400. Dengan harga 18000, jawabannya seharusnya 48600. Angka di laptop Dimas bukan hanya tidak bisa diulang, tetapi juga salah.',
      ),
      p(
        'Tulisan `59400.0` di keluaran asli kernel diakhiri titik nol. Python menulis bilangan pecahan dengan titik sebagai tanda desimal, bukan koma seperti kebiasaan Indonesia. Hasilnya menjadi bilangan pecahan karena dikalikan dengan 0,9. Jenis bilangan ini dibahas di Bab 2.',
      ),

      h2('5. Apa yang ditampilkan sebuah sel'),
      table(
        ['Isi sel', 'Yang tampil', 'Alasannya'],
        [
          [
            '`harga` lalu `jumlah` di baris berikutnya',
            '3 saja',
            'Hanya ekspresi di baris terakhir yang ditampilkan',
          ],
          [
            '`print(harga)` lalu `print(jumlah)`',
            '22000 dan 3',
            '`print` menampilkan setiap kali dipanggil',
          ],
          [
            '`harga;` dengan titik koma di akhir',
            'Tidak ada',
            'Titik koma di akhir menyembunyikan tampilan otomatis',
          ],
          [
            '`harga = 18000`',
            'Tidak ada',
            'Menyimpan nilai tidak menghasilkan nilai untuk ditampilkan',
          ],
        ],
        'Keluaran asli dari kernel Jupyter',
      ),
      p(
        'Baris pertama sering membuat pemula mengira barisnya tidak berjalan. Baris `harga` tetap dijalankan, hanya tidak ditampilkan karena bukan baris terakhir. Bila ingin melihat beberapa nilai sekaligus, pakai `print` untuk setiap nilai. Titik koma di akhir baris adalah kebiasaan khusus notebook yang berguna nanti saat menggambar grafik, untuk menyembunyikan teks yang tidak perlu.',
      ),

      h2('6. Restart Kernel and Run All Cells'),
      p(
        'Seluruh masalah di atas punya satu penangkal, yaitu menjalankan notebook dari keadaan kosong, dari atas ke bawah, sebelum hasilnya dipercaya atau dibagikan. JupyterLab menyediakannya di menu Kernel dengan nama Restart Kernel and Run All Cells.',
      ),
      steps(
        {
          title: 'Simpan notebook',
          body: 'Tekan `Ctrl+S` supaya tidak ada perubahan yang tertinggal.',
        },
        {
          title: 'Jalankan ulang dari kosong',
          body: 'Pilih menu Kernel, lalu Restart Kernel and Run All Cells. Kernel dikosongkan, lalu semua sel dijalankan berurutan dari atas.',
        },
        {
          title: 'Periksa angka eksekusinya',
          body: 'Angka di kiri sel sekarang harus urut 1, 2, 3, dan seterusnya dari atas ke bawah tanpa lompatan. Bila ada sel yang berhenti dengan error, perbaiki notebook-nya, bukan kernel-nya.',
        },
        {
          title: 'Bandingkan hasilnya',
          body: 'Bila angka akhir berbeda dari yang kamu lihat sebelumnya, angka yang sebelumnya itulah yang tidak bisa dipercaya.',
        },
      ),
      p(
        'Bila sebuah sel berjalan terlalu lama dan ingin dihentikan, misalnya karena tidak sengaja mengulang perhitungan jutaan kali, pakai Interrupt Kernel di menu yang sama. Interrupt hanya menghentikan sel yang sedang berjalan dengan `KeyboardInterrupt`, sedangkan nilai lain di kernel tetap diingat. Dalam percobaan, `harga` yang dibuat sebelum perulangan tanpa akhir masih bernilai 18000 setelah interrupt, lalu hilang menjadi `NameError` setelah restart.',
      ),

      h2('7. Bertanya kepada Python'),
      p(
        'Sebelum mencari di internet, tanyakan dulu ke Python. Fungsi `help` menampilkan penjelasan resmi sebuah fungsi.',
      ),
      code('python', `help(round)`),
      code(
        'text',
        `
        Help on built-in function round in module builtins:

        round(number, ndigits=None)
            Round a number to a given precision in decimal digits.

            The return value is an integer if ndigits is omitted or None.
            Otherwise the return value has the same type as the number.  ndigits
            may be negative.
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, Python 3.14.10' },
      ),
      p(
        'Baris `round(number, ndigits=None)` adalah cara memanggilnya. Fungsi `round` menerima angka yang akan dibulatkan dan, bila mau, jumlah angka di belakang koma. Nilai yang dimasukkan ke dalam kurung saat memanggil fungsi disebut argumen, dan Bab 2 membahasnya lebih jauh. Bagian `ndigits=None` artinya argumen kedua boleh tidak ditulis. Di JupyterLab ada dua jalan pintas lain. Tekan `Tab` setelah mengetik sebagian nama untuk melihat pilihan pelengkapnya, dan tekan `Shift+Tab` di dalam nama fungsi untuk melihat penjelasan singkatnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Di notebook baru, buat tiga sel berikut, lalu jalankan dengan urutan sel 1, sel 2, sel 2 lagi, kemudian sel 3. Tebak hasil sel 3 sebelum melihat jawabannya.',
      ),
      code(
        'python',
        `
        # Sel 1
        harga = 18000
        jumlah = 3

        # Sel 2
        harga = harga + 2000
        harga

        # Sel 3
        harga * jumlah
        `,
      ),
      table(
        ['Langkah', 'Hasil yang benar'],
        [
          ['Sel 2 yang pertama', '20000'],
          ['Sel 2 yang kedua', '22000'],
          ['Sel 3', '66000'],
          [
            'Setelah Restart Kernel and Run All Cells, sel 3',
            '60000, karena sel 2 kini hanya berjalan sekali',
          ],
        ],
        'Semua baris adalah keluaran asli kernel Jupyter. Baris terakhir dijalankan di kernel baru dengan urutan sel 1, 2, 3',
      ),
      p(
        'Selisih 66000 dan 60000 adalah gambaran kecil dari masalah Dimas. Kode tidak berubah sedikit pun, yang berubah hanya berapa kali sebuah sel dijalankan.',
      ),

      h2('Rangkuman'),
      ul(
        'Kernel mengingat semua nama dan nilai dari sel yang pernah dijalankan, dalam urutan saat dijalankan.',
        'Angka di kurung siku menunjukkan urutan eksekusi. Angka yang tidak urut adalah tanda bahaya.',
        'Menjalankan sel yang mengubah nilai dua kali memberi hasil yang berbeda. Menghapus sel tidak menghapus nilainya dari kernel.',
        'Notebook hanya menampilkan ekspresi di baris terakhir sel. Pakai `print` untuk menampilkan beberapa nilai.',
        'Sebelum mempercayai atau membagikan hasil, jalankan Restart Kernel and Run All Cells.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Setelah kejadian 59400, Dimas menulis ulang notebook diskonnya dan membuat aturan untuk dirinya sendiri. Semua nilai yang dipakai di banyak tempat ditaruh di sel kedua, tepat setelah sel import, dan tidak pernah diubah oleh sel lain.',
      ),
      code(
        'python',
        `
        # Sel 1. Pengaturan analisis, satu-satunya tempat nilai ini ditulis
        harga = 18000
        jumlah = 3
        diskon = 0.1

        # Sel 2. Perhitungan, tidak mengubah nilai pengaturan
        total = harga * jumlah * (1 - diskon)
        total
        `,
      ),
      p(
        'Dijalankan di kernel yang baru dinyalakan, hasilnya `48600.0`, dan angka itu muncul sama setiap kali notebook dijalankan dari kosong, di laptop siapa pun. Bila Bu Rina ingin mencoba diskon 15 persen, ia cukup mengganti satu angka di sel pertama lalu menjalankan semuanya ulang. Pola ini, pengaturan di atas lalu perhitungan yang tidak mengubah pengaturan, akan dipakai di semua notebook jalur ini.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Hampir semua masalah urutan sel muncul sebagai satu jenis error, yaitu `NameError`. Yang membedakan hanya penyebabnya.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`NameError: name 'harga' is not defined` di sel `In [1]`",
            'Sel pemakai dijalankan sebelum sel pembuat',
            'Jalankan dari atas, atau Restart Kernel and Run All Cells',
          ],
          [
            "`NameError: name 'diskon' is not defined` setelah restart",
            'Sel pembuat `diskon` sudah dihapus, kernel lama masih mengingatnya',
            'Tulis ulang sel pembuatnya di notebook',
          ],
          [
            "`NameError: name 'pd' is not defined`",
            'Sel import belum dijalankan sejak kernel menyala',
            'Jalankan sel import, letakkan di sel paling atas',
          ],
          [
            'Tidak ada error, tetapi angkanya berbeda di laptop lain',
            'Ada sel yang dijalankan berulang atau dihapus',
            'Restart Kernel and Run All Cells, lalu percayai hasil yang baru',
          ],
        ],
      ),
      p(
        'Baris terakhir tidak punya pesan sama sekali, dan karena itu paling berbahaya. Ia hanya ketahuan bila kamu sengaja menjalankan notebook dari kosong, atau bila orang lain menjalankannya dan mendapat angka berbeda.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengklik sel yang mengubah nilai berkali-kali',
            'Klik pertama terasa belum masuk',
            'Setiap klik mengubah nilai sekali lagi',
          ],
          [
            'Menghapus sel yang dirasa tidak perlu',
            'Hasil di bawahnya tetap benar',
            'Hasil itu benar hanya di kernel yang sedang menyala',
          ],
          [
            'Memindah-mindah sel tanpa menjalankan ulang',
            'Urutannya sekarang lebih rapi',
            'Kernel tidak tahu sel dipindah. Hasil yang tampil berasal dari urutan lama',
          ],
          [
            'Membagikan notebook tanpa menjalankannya dari kosong',
            'Semua sel sudah menampilkan hasil',
            'Hasil itu bisa berasal dari hidden state yang tidak ada di file',
          ],
        ],
      ),
      p(
        'Baris kedua adalah pola persis yang menjebak Dimas. Biasakan satu aturan sederhana. Setiap kali menghapus atau memindah sel, langsung jalankan Restart Kernel and Run All Cells. Bila notebook masih berjalan sampai bawah tanpa error dengan angka yang sama, penghapusannya aman.',
      ),
      callout(
        'warning',
        'Angka eksekusi yang tidak urut',
        'Bila notebook yang kamu terima memperlihatkan angka seperti `[12]`, `[3]`, `[27]` dari atas ke bawah, artinya selnya dijalankan dengan urutan acak. Jangan percaya hasilnya sebelum menjalankannya sendiri dari kosong.',
      ),

      references(
        {
          label: 'Notebooks',
          href: 'https://jupyterlab.readthedocs.io/en/stable/user/notebook.html',
          source: 'JupyterLab',
        },
        {
          label: 'Kernels (Programming Languages)',
          href: 'https://docs.jupyter.org/en/latest/projects/kernels.html',
          source: 'Project Jupyter',
          note: 'Peran kernel sebagai program terpisah yang menjalankan kode',
        },
        {
          label: 'Introducing IPython',
          href: 'https://ipython.readthedocs.io/en/stable/interactive/tutorial.html',
          source: 'IPython',
          note: 'Kernel Python yang dipakai JupyterLab, termasuk tampilan hasil otomatis',
        },
        {
          label: 'Built-in Functions',
          href: 'https://docs.python.org/3.14/builtins/functions.html',
          source: 'Python',
          note: 'Penjelasan resmi help, print, dan round',
        },
      ),
    ],
  ),

  written(
    'membaca-traceback',
    'Membaca Traceback, Error Pertamamu',
    13,
    'Cara membaca pesan error Python dari bawah ke atas, membedakan error penulisan dari error saat berjalan, menemukan baris milikmu di traceback panjang dari dalam pandas, dan mewaspadai hasil salah yang tidak memunculkan error.',
    [
      p(
        'Dimas menulis `penjualan["Cabang"]` untuk mengambil kolom cabang, lalu menekan `Shift+Enter`. Layar langsung penuh tulisan berlatar merah, 52 baris, berisi nama-nama file yang tidak pernah ia buat, seperti `base.py` dan `frame.py`, dan potongan kode yang tidak pernah ia tulis. Ia menggulir ke atas, membaca baris pertama, tidak paham, lalu menyerah dan bertanya di grup chat dengan tangkapan layar.',
      ),
      p(
        "Padahal jawabannya ada di satu baris paling bawah, `KeyError: 'Cabang'`, dan satu baris lain di tengah yang menunjuk tepat ke kodenya. Pesan error Python bukan hukuman. Ia adalah laporan rinci tentang apa yang terjadi, dan kemampuan membacanya adalah keterampilan yang paling menghemat waktu bagi pemula. Sub-bab ini mengajarkan cara membacanya. Setiap pesan di bawah adalah keluaran asli Python 3.14.10, sebagian dari kernel Jupyter dan sebagian dari terminal, karena keduanya ternyata berbeda.",
      ),

      terms(
        {
          term: 'exception',
          meaning:
            'Sebutan Python untuk kejadian error saat program berjalan, dibaca "ek-sep-syen". Setiap exception punya jenis, seperti `NameError` atau `KeyError`, dan pesan yang menjelaskannya. Dokumentasi Python menyebut daftar jenisnya di halaman Built-in Exceptions.',
        },
        {
          term: 'traceback',
          meaning:
            'Laporan yang dicetak Python saat terjadi exception, berisi jejak baris-baris kode yang sedang dijalankan sampai error terjadi, dibaca "treis-bek". Judulnya `Traceback (most recent call last)`, artinya panggilan yang paling akhir ditulis paling bawah. Karena itu traceback dibaca dari bawah.',
        },
        {
          term: 'SyntaxError',
          meaning:
            'Error karena penulisan kode melanggar aturan bahasa Python, misalnya titik dua yang lupa ditulis atau kurung yang tidak ditutup. Kode belum dijalankan sama sekali, karena Python sudah menolaknya saat membaca. `IndentationError` adalah salah satu jenisnya, khusus untuk jarak di awal baris.',
        },
        {
          term: 'NameError dan KeyError',
          meaning:
            '`NameError` berarti sebuah nama belum pernah dibuat, misalnya variabel yang salah ketik. `KeyError` berarti sebuah kunci tidak ada di dalam kumpulan data, misalnya nama kolom `Cabang` di tabel yang kolomnya `cabang`. Keduanya sering disebabkan perbedaan huruf besar kecil.',
        },
        {
          term: 'TypeError dan ValueError',
          meaning:
            '`TypeError` berarti jenis datanya tidak cocok dengan operasinya, misalnya menjumlah teks dengan angka. `ValueError` berarti jenisnya benar tetapi isinya tidak bisa dipakai, misalnya mengubah teks `3 gelas` menjadi angka.',
        },
        {
          term: 'ModuleNotFoundError',
          meaning:
            'Error saat `import` tidak menemukan library yang diminta. Penyebabnya library belum terpasang di Python yang sedang dipakai, salah ketik nama, atau virtual environment yang salah. Sub-bab 1.2 membahas ketiganya.',
        },
        {
          term: 'Did you mean',
          meaning:
            "Saran perbaikan yang ditambahkan Python di akhir pesan error, misalnya `Did you mean: 'pendapatan'?` untuk nama yang salah ketik. Dalam percobaan untuk materi ini, saran ini muncul saat kode dijalankan di terminal, tetapi tidak muncul di kernel Jupyter.",
        },
      ),

      h2('1. Anatomi traceback pendek'),
      code(
        'python',
        `
        pendapatan = 54000
        pendaptan
        `,
      ),
      code(
        'text',
        `
        ---------------------------------------------------------------------------
        NameError                                 Traceback (most recent call last)
        Cell In[1], line 2
              1 pendapatan = 54000
        ----> 2 pendaptan

        NameError: name 'pendaptan' is not defined
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, IPython 9.18.1' },
      ),
      table(
        ['Bagian', 'Isinya di contoh ini', 'Artinya'],
        [
          [
            'Baris judul',
            '`NameError` dan `Traceback (most recent call last)`',
            'Jenis error dan tanda bahwa ini traceback',
          ],
          [
            'Lokasi',
            '`Cell In[1], line 2`',
            'Error terjadi di sel yang dijalankan pertama, baris ke-2',
          ],
          [
            'Panah',
            '`----> 2 pendaptan`',
            'Baris persis yang sedang dijalankan saat error terjadi',
          ],
          [
            'Baris terakhir',
            "`NameError: name 'pendaptan' is not defined`",
            'Jenis error dan penjelasannya. Selalu baca ini lebih dulu',
          ],
        ],
      ),
      p(
        'Baris terakhir menjawab apa yang salah, yaitu nama `pendaptan` belum pernah dibuat. Baris berpanah menjawab di mana. Bandingkan ejaannya dengan baris pertama, dan huruf a yang hilang langsung terlihat. Dua pertanyaan itu, apa dan di mana, adalah semua yang dibutuhkan untuk sebagian besar error pemula.',
      ),

      h2('2. Error penulisan, ditolak sebelum dijalankan'),
      p(
        'SyntaxError berbeda bentuknya. Tidak ada judul Traceback, karena kodenya belum dijalankan sama sekali. Python menunjuk letak masalahnya dengan tanda topi `^` di bawah baris yang salah.',
      ),
      code(
        'text',
        `
          Cell In[3], line 2
            if harga > 15000
                            ^
        SyntaxError: expected ':'

          Cell In[4], line 2
            print("mahal")
            ^
        IndentationError: expected an indented block after 'if' statement on line 1
        `,
        { caption: 'Keluaran asli dari kernel Jupyter untuk dua sel berbeda' },
      ),
      p(
        'Pesan pertama sangat jelas, Python mengharapkan titik dua di akhir baris `if`. Pesan kedua menyebut bahwa setelah baris `if`, Python mengharapkan baris yang menjorok ke dalam, tetapi `print` ditulis rata kiri. Di Python, jarak di awal baris bukan soal kerapian. Ia bagian dari aturan bahasa yang menentukan baris mana milik `if`, dan Bab 2 membahasnya.',
      ),

      h2('3. Notebook dan terminal tidak selalu sama'),
      p(
        'Pesan yang sama dijalankan dua kali, sekali di kernel Jupyter dan sekali sebagai file `.py` di terminal. Hasilnya berbeda di dua kasus yang paling sering dialami pemula.',
      ),
      table(
        ['Kode', 'Di kernel Jupyter', 'Di terminal, python file.py'],
        [
          [
            '`pendaptan` setelah `pendapatan = 54000`',
            "`NameError: name 'pendaptan' is not defined`",
            "`NameError: name 'pendaptan' is not defined. Did you mean: 'pendapatan'?`",
          ],
          [
            '`print("Total hari ini"` tanpa kurung tutup',
            '`_IncompleteInputError: incomplete input`',
            "`SyntaxError: '(' was never closed`",
          ],
          [
            '`"bogor".uppercase()`',
            "`AttributeError: 'str' object has no attribute 'uppercase'`",
            'Sama, tanpa saran',
          ],
        ],
        'Keluaran asli Python 3.14.10. Kernel Jupyter memakai IPython 9.18.1',
      ),
      p(
        'Di terminal, Python menebak nama yang kamu maksud dan menyebut kurung yang belum ditutup. Di kernel Jupyter, saran itu tidak muncul, dan kurung yang belum ditutup malah menghasilkan pesan yang lebih membingungkan, `_IncompleteInputError: incomplete input`. Artinya sama, yaitu kode berhenti di tengah sebelum lengkap. Bila menemui pesan itu di notebook, periksa kurung dan tanda kutip yang belum ditutup.',
      ),
      p(
        'Baris ketiga memperlihatkan bahwa saran tidak selalu muncul, bahkan di terminal. Nama metode yang benar untuk huruf kapital adalah `upper`, dan ejaannya terlalu jauh dari `uppercase` untuk ditebak. Di saat seperti ini, tekan `Tab` setelah `"bogor".` di JupyterLab untuk melihat daftar nama yang tersedia.',
      ),

      h2('4. Traceback panjang dari dalam pandas'),
      p(
        'Error dari library terlihat jauh lebih menakutkan, karena traceback ikut mencetak baris-baris kode library itu sendiri. Ini traceback `penjualan["Cabang"]` milik Dimas, yang aslinya 52 baris.',
      ),
      code(
        'text',
        `
        KeyError                                  Traceback (most recent call last)
        File /usr/local/lib/python3.14/site-packages/pandas/core/indexes/base.py:3816, in Index.get_loc(self, key)
           3815 try:
        -> 3816     return self._engine.get_loc(casted_key)
        ...
        KeyError: 'Cabang'

        The above exception was the direct cause of the following exception:

        KeyError                                  Traceback (most recent call last)
        Cell In[12], line 2
              1 penjualan = pd.DataFrame({"cabang": ["Bogor", "Depok"], "total": [54000, 30000]})
        ----> 2 penjualan["Cabang"]

        File /usr/local/lib/python3.14/site-packages/pandas/core/frame.py:4330, in DataFrame.__getitem__(self, key)
        ...
        -> 3823     raise KeyError(key) from err
        ...
        KeyError: 'Cabang'
        `,
        {
          caption: 'Keluaran asli dari kernel Jupyter dengan pandas 3.1.0, dipotong di tiga tempat',
        },
      ),
      p(
        "Ada tiga cara membaca yang membuat traceback ini jinak. Pertama, baca baris terakhir, `KeyError: 'Cabang'`, artinya kunci `Cabang` tidak ditemukan. Kedua, cari baris yang diawali `Cell In`, karena hanya baris itu yang menunjuk ke kodemu sendiri. Semua baris berawalan `File /usr/local/lib/...` adalah isi pandas, dan hampir tidak pernah menjadi tempat kesalahanmu. Ketiga, abaikan kalimat `The above exception was the direct cause of the following exception`. Kalimat itu hanya memberi tahu bahwa pandas menangkap satu error lalu melemparkan error baru, sehingga ada dua traceback yang disambung.",
      ),
      p(
        'Dengan tiga cara itu, 52 baris menyusut menjadi dua baris yang penting, yaitu `penjualan["Cabang"]` dan `KeyError: \'Cabang\'`. Kolomnya ditulis `cabang` dengan huruf kecil. Hal yang sama berlaku untuk `pd.read_csv("transaksi.csv")` saat file-nya tidak ada. Traceback-nya juga puluhan baris dari dalam pandas, dan baris terakhirnya `FileNotFoundError: [Errno 2] No such file or directory: \'transaksi.csv\'`.',
      ),

      h2('5. Error yang paling sering ditemui pemula'),
      table(
        ['Kode', 'Baris terakhir traceback', 'Artinya'],
        [
          [
            '`"Total: " + 54000`',
            '`TypeError: can only concatenate str (not "int") to str`',
            'Teks hanya bisa disambung dengan teks',
          ],
          [
            '`"harga" * "2"`',
            "`TypeError: can't multiply sequence by non-int of type 'str'`",
            'Teks hanya bisa dikali bilangan bulat',
          ],
          [
            '`int("3 gelas")`',
            "`ValueError: invalid literal for int() with base 10: '3 gelas'`",
            'Teks itu tidak bisa dibaca sebagai bilangan bulat',
          ],
          [
            '`int("18.000")`',
            "`ValueError: invalid literal for int() with base 10: '18.000'`",
            'Titik ribuan membuatnya bukan bilangan bulat',
          ],
          ['`54000 / 0`', '`ZeroDivisionError: division by zero`', 'Pembagian dengan nol'],
          [
            '`import panda`',
            "`ModuleNotFoundError: No module named 'panda'`",
            'Library tidak ditemukan, di sini karena salah ketik',
          ],
          [
            '`"bogor".uppercase()`',
            "`AttributeError: 'str' object has no attribute 'uppercase'`",
            'Teks tidak punya metode bernama itu',
          ],
        ],
        'Semua dijalankan di kernel Jupyter, Python 3.14.10',
      ),
      p(
        'Untuk baris pertama ada dua perbaikan yang sama-sama berhasil. `"Total: " + str(54000)` mengubah angka menjadi teks lebih dulu, dan `f"Total: {54000}"` menyisipkan angka langsung ke dalam teks. Keduanya menghasilkan `\'Total: 54000\'` di kernel. Bentuk kedua, yang disebut f-string, dibahas di Bab 2 dan akan sangat sering kamu pakai.',
      ),

      h2('6. Langkah membaca dan meminta bantuan'),
      steps(
        {
          title: 'Baca baris terakhir',
          body: 'Jenis error dan pesannya. Sering kali ini sudah cukup.',
        },
        {
          title: 'Cari baris milikmu',
          body: 'Cari `Cell In[...]` dan baris berpanah di bawahnya. Lewati baris `File` yang menunjuk ke dalam library.',
        },
        {
          title: 'Periksa nilai yang terlibat',
          body: 'Tampilkan nilai yang dipakai di baris itu dengan sel baru, misalnya `penjualan.columns` untuk melihat nama kolom yang sebenarnya.',
        },
        {
          title: 'Cari jenis errornya di dokumentasi',
          body: 'Halaman Built-in Exceptions di dokumentasi Python menjelaskan setiap jenis error bawaan.',
        },
        {
          title: 'Bila meminta bantuan, salin teks, bukan gambar',
          body: 'Salin traceback lengkap sebagai teks beserta kode yang menyebabkannya. Hapus dulu data pribadi dan token JupyterLab bila ikut tersalin.',
        },
      ),

      h2('Coba sendiri'),
      p(
        'Tebak baris terakhir traceback untuk setiap kode berikut sebelum melihat jawabannya. Fokus pada jenis error-nya dulu, baru pesannya.',
      ),
      table(
        ['Kode', 'Jawaban, keluaran asli kernel'],
        [
          ['`int("18.000")`', "`ValueError: invalid literal for int() with base 10: '18.000'`"],
          ['`"harga" * "2"`', "`TypeError: can't multiply sequence by non-int of type 'str'`"],
          ['`"Bogor" * 3`', "Bukan error. Hasilnya `'BogorBogorBogor'`"],
        ],
      ),
      p(
        'Baris ketiga sengaja dimasukkan. Teks dikali bilangan bulat ternyata sah di Python, hasilnya teks yang diulang. Banyak hasil aneh di data science bukan berasal dari error, tetapi dari operasi sah yang tidak kamu maksudkan. Bagian berikut memperlihatkan contoh yang jauh lebih berbahaya.',
      ),

      h2('Rangkuman'),
      ul(
        'Traceback dibaca dari bawah. Baris terakhir menyebut jenis error dan pesannya.',
        'Baris `Cell In[...]` dengan panah menunjuk ke kodemu sendiri. Baris `File` yang menunjuk ke dalam library hampir tidak pernah tempat kesalahanmu.',
        'SyntaxError terjadi sebelum kode dijalankan dan ditandai dengan topi `^` di bawah letak masalahnya.',
        'Di kernel Jupyter, saran Did you mean tidak muncul, dan kurung yang belum ditutup menjadi `_IncompleteInputError`.',
        'Saat meminta bantuan, salin traceback sebagai teks dan hapus data pribadi serta token.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Cabang Depok mengirim harga menu dalam bentuk teks seperti `18.000`, dengan titik sebagai pemisah ribuan sesuai kebiasaan Indonesia. Dimas perlu mengubahnya menjadi angka. Percobaan pertamanya dengan `int` langsung gagal dan memberi error yang jelas.',
      ),
      code(
        'text',
        `
        ValueError: invalid literal for int() with base 10: '18.000'
        `,
        { caption: 'Baris terakhir traceback asli dari int("18.000")' },
      ),
      p(
        'Error ini justru kabar baik, karena ia menghentikan pekerjaan sebelum angka yang salah masuk ke laporan. Dimas membuang titiknya lebih dulu, lalu mengubahnya menjadi angka.',
      ),
      code(
        'python',
        `
        harga_teks = "18.000"
        int(harga_teks.replace(".", "")) * 3
        `,
      ),
      code('text', `54000`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Metode `replace(".", "")` mengganti setiap titik dengan teks kosong, sehingga `18.000` menjadi `18000`, lalu `int` mengubahnya menjadi bilangan bulat. Hasilnya 54000, sama dengan hitungan tangan tiga gelas kopi susu. Bab 4 dan kategori kedua membahas cara melakukan hal yang sama untuk ribuan baris sekaligus dengan pandas.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Bagian ini membahas kasus yang lebih buruk daripada error, yaitu kode yang seharusnya gagal tetapi tidak. Seandainya Dimas memakai `float` alih-alih `int`, inilah yang terjadi.',
      ),
      code(
        'python',
        `
        float("18.000")
        float("18.000") * 3
        `,
        { caption: 'Dua baris dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        18.0
        54.0
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tidak ada error sama sekali. `float` membaca titik sebagai tanda desimal, sehingga delapan belas ribu dibaca delapan belas koma nol. Tiga gelas kopi susu bernilai 54 rupiah, dan angka itu akan masuk ke laporan tanpa satu pun peringatan. Inilah alasan sub-bab 1.1 menekankan kebiasaan mencocokkan hasil dengan hitungan tangan. Error yang muncul bisa dibaca dan diperbaiki. Hasil salah yang tidak memunculkan error hanya bisa ditangkap oleh orang yang tahu angka seharusnya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: invalid literal for int() with base 10: '18.000'`",
            'Titik pemisah ribuan di teks angka',
            'Buang titiknya dengan `replace(".", "")` lalu ubah dengan `int`',
          ],
          [
            'Tidak ada error, tetapi hasilnya ribuan kali lebih kecil',
            '`float` membaca titik ribuan sebagai titik desimal',
            'Bersihkan titik ribuan dulu, dan cocokkan hasil dengan hitungan tangan',
          ],
          [
            '`_IncompleteInputError: incomplete input`',
            'Kurung atau tanda kutip belum ditutup',
            'Periksa pasangan kurung dan kutip di sel itu',
          ],
          [
            '`KeyError` dengan traceback puluhan baris',
            'Nama kolom tidak cocok, biasanya huruf besar kecil',
            'Tampilkan `penjualan.columns` lalu salin nama yang benar',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membaca traceback dari atas',
            'Membaca memang dari atas ke bawah',
            'Bagian atas berisi panggilan paling awal. Penjelasannya ada di baris terakhir',
          ],
          [
            'Mencari kesalahan di file library yang disebut traceback',
            'Error-nya ditunjuk di sana',
            'Library hanya tempat error dilempar. Penyebabnya di baris `Cell In` milikmu',
          ],
          [
            'Mengirim tangkapan layar saat bertanya',
            'Lebih cepat daripada menyalin',
            'Teks di gambar tidak bisa dicari atau disalin, dan sering ikut memperlihatkan data atau token',
          ],
          [
            'Menganggap kode tanpa error pasti benar',
            'Python tidak protes apa-apa',
            '`float("18.000")` memberi 18.0 tanpa error',
          ],
        ],
      ),
      p(
        'Baris terakhir adalah pelajaran terpenting bab ini, dan akan muncul lagi di setiap bab berikutnya dalam bentuk lain. Data dari dunia nyata penuh angka bertitik ribuan, tanggal dengan urutan berbeda, dan nama cabang yang ditulis tidak seragam. Python akan menghitung semuanya dengan patuh, termasuk yang salah.',
      ),
      callout(
        'tip',
        'Cocokkan satu baris dengan tangan',
        'Setiap kali mengubah jenis data, misalnya teks menjadi angka, ambil satu baris dan hitung hasilnya dengan tangan. Bila hitungan tangan dan hasil program berbeda, berhenti dan cari tahu sebabnya sebelum melanjutkan.',
      ),

      references(
        {
          label: 'Errors and Exceptions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html',
          source: 'Python',
          note: 'Perbedaan syntax error dan exception, dengan contoh traceback',
        },
        {
          label: 'Built-in Exceptions',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html',
          source: 'Python',
          note: 'Daftar resmi jenis error bawaan',
        },
        {
          label: "What's new in Python 3.14",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html',
          source: 'Python',
          note: 'Bagian Improved error messages',
        },
        {
          label: 'Python vs IPython',
          href: 'https://ipython.readthedocs.io/en/stable/interactive/python-ipython-diff.html',
          source: 'IPython',
          note: 'Perbedaan Python biasa dengan IPython yang menjadi kernel notebook',
        },
      ),
    ],
  ),
];
