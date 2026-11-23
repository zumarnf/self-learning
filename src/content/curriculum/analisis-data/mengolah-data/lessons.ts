import { callout, code, h2, p, references, steps, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Analisis dan Visualisasi Data — Chapter 2, reshaping and joining data.
 *
 * Works on the four locked Kopi Pagi files (transaksi, produk, pelanggan, cuaca). Keeps three
 * promises made earlier: receipts per branch (Python untuk Data 4.2), cups per menu (chapter 1,
 * lesson 1.5), and a fair average per weekday (chapter 1, lesson 1.6).
 *
 * Every output was produced by a real Jupyter kernel (Python 3.14.10, pandas 3.1.0, NumPy 2.5.4)
 * reading the files under public/data/kopi-pagi/, locked by src/test/dataset-kopi-pagi.test.ts.
 * Cases kasus/a2-*.py, outputs keluaran/a2-*.txt.
 */

export const lessons: LessonDraft[] = [
  written(
    'groupby-dasar',
    'Mengelompokkan dengan groupby',
    14,
    'Menjawab pertanyaan per cabang, per menu, dan per hari dengan groupby, dari pola split, apply, combine, menghitung baris, struk, dan gelas per kelompok, membedakan rata-rata per baris dengan rata-rata per struk, sampai jebakan sum yang menyambung teks.',
    [
      p(
        'Satu pesan dari Bu Rina berisi tiga pertanyaan yang sudah tertunda sejak lama. Berapa kali pelanggan datang ke kasir di setiap cabang, pertanyaan dari sub-bab 4.2 kategori Python untuk Data. Berapa gelas dan potong yang terjual untuk setiap menu, pertanyaan dari sub-bab 1.5 bab sebelumnya. Dan hari apa yang paling ramai, dari sub-bab 1.6. Ketiganya ditunda dengan alasan yang sama, butuh `groupby`.',
      ),
      p(
        'Dengan alat yang sudah ada, Dimas bisa menjawabnya dengan menyaring satu per satu. Saring Bandung, hitung, saring Bogor, hitung, saring Depok, hitung, lalu ulangi untuk tujuh menu dan tujuh hari. Tujuh belas saringan untuk tiga pertanyaan, dan setiap saringan adalah kesempatan untuk salah ketik. `groupby` mengerjakan semua saringan itu dalam satu baris, dan sub-bab ini memperlihatkan apa yang sebenarnya terjadi di balik satu baris itu.',
      ),

      terms(
        {
          term: 'groupby',
          meaning:
            'Method DataFrame yang mengelompokkan baris berdasarkan nilai satu kolom atau lebih, ditulis `df.groupby("cabang")`. Hasilnya belum berupa angka, melainkan objek kelompok yang menunggu diberi tahu apa yang harus dihitung.',
        },
        {
          term: 'split, apply, combine',
          meaning:
            'Tiga langkah di balik `groupby` menurut panduan pengguna pandas. Split memecah baris menjadi kelompok, apply menghitung sesuatu untuk setiap kelompok, dan combine menyatukan hasilnya menjadi satu tabel.',
        },
        {
          term: 'agregasi',
          meaning:
            'Meringkas banyak nilai menjadi satu, misalnya `sum`, `mean`, `max`, atau `nunique`, istilah Inggrisnya aggregation. Setelah `groupby`, agregasi dijalankan sekali untuk setiap kelompok.',
        },
        {
          term: 'kunci kelompok',
          meaning:
            'Kolom yang dipakai untuk mengelompokkan, misalnya `cabang`. Nilai-nilainya menjadi index hasil agregasi, sehingga hasil `groupby("cabang")` berlabel Bandung, Bogor, dan Depok.',
        },
        {
          term: 'size dan nunique',
          meaning:
            '`size` menghitung banyaknya baris di setiap kelompok. `nunique` menghitung banyaknya nilai berbeda di satu kolom untuk setiap kelompok, misalnya banyaknya struk berbeda per cabang.',
        },
        {
          term: 'reset_index',
          meaning:
            'Method yang memindahkan index kembali menjadi kolom biasa, sehingga hasil `groupby` berbentuk tabel dengan kolom `cabang` dan index 0, 1, 2. Hal yang sama bisa diminta sejak awal dengan `groupby(..., as_index=False)`.',
        },
      ),

      h2('1. Split, apply, combine dengan tangan'),
      p(
        'Sebelum memakai satu baris `groupby`, lihat dulu langkah-langkahnya dengan perulangan dari sub-bab 2.6 kategori Python untuk Data. Objek kelompok bisa diulang, dan setiap putaran memberikan nama kelompok beserta potongan DataFrame-nya.',
      ),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        for nama, grup in df.groupby("cabang"):
            print(nama, len(grup), grup["total"].sum())
        `,
      ),
      code(
        'text',
        `
        Bandung 10476 214402000
        Bogor 9245 190544000
        Depok 7387 150894000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Inilah ketiga langkahnya. `groupby` memecah 27.108 baris menjadi tiga potongan, satu per cabang. Di setiap putaran, `grup` adalah DataFrame berisi baris cabang itu saja, 10.476 baris untuk Bandung, dan `grup["total"].sum()` menghitung omzetnya. `print` menyatukan hasilnya, walau baru sebagai teks di layar.',
      ),

      h2('2. Satu baris groupby'),
      code('python', `df.groupby("cabang")["total"].sum()`),
      code(
        'text',
        `
        cabang
        Bandung    214402000
        Bogor      190544000
        Depok      150894000
        Name: total, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Hasilnya sama, kini berupa Series yang bisa dihitung lebih lanjut. Baca dari kiri ke kanan. Kelompokkan berdasarkan `cabang`, ambil kolom `total` dari setiap kelompok, lalu jumlahkan. Nama cabang menjadi index, dan nama kolom yang dijumlahkan menjadi nama Series.',
      ),
      p(
        'Tanpa agregasi di ujungnya, `df.groupby("cabang")` hanya menampilkan `<pandas.api.typing.DataFrameGroupBy object at 0x7c184c9e2d50>`. Angka di akhirnya alamat memori yang berbeda di setiap komputer. Objek ini sudah tahu cara memecah baris, tetapi belum menghitung apa pun, karena belum diberi tahu apa yang harus dihitung.',
      ),
      p(
        'Satu pemeriksaan yang layak dijadikan kebiasaan, jumlah semua kelompok harus sama dengan jumlah keseluruhan. `df["total"].sum(), df.groupby("cabang")["total"].sum().sum()` menghasilkan `(np.int64(555840000), np.int64(555840000))`. Bila kedua angka ini berbeda, ada baris yang tidak masuk ke kelompok mana pun, misalnya karena kunci kelompoknya kosong.',
      ),

      h2('3. Baris, struk, dan gelas'),
      p(
        'Pertanyaan pertama Bu Rina adalah banyaknya kunjungan. Bandingkan dua cara menghitungnya.',
      ),
      code('python', `df.groupby("cabang").size()`),
      code(
        'text',
        `
        cabang
        Bandung    10476
        Bogor       9245
        Depok       7387
        dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      code('python', `df.groupby("cabang")["no_struk"].nunique()`),
      code(
        'text',
        `
        cabang
        Bandung    6977
        Bogor      6157
        Depok      4987
        Name: no_struk, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`size` menghasilkan angka yang sama dengan `value_counts` di sub-bab 4.2 kategori Python untuk Data, banyaknya baris menu. `nunique` pada `no_struk` menghasilkan banyaknya struk berbeda, dan itulah banyaknya kunjungan ke kasir, 6.977 di Bandung. Jumlah ketiganya 18.121, sama dengan `df["no_struk"].nunique()`, karena setiap struk hanya dicetak di satu cabang. Janji dari kategori pertama terpenuhi.',
      ),
      code('python', `df.groupby("menu")["jumlah"].sum().sort_values(ascending=False)`),
      code(
        'text',
        `
        menu
        Kopi susu     7244
        Teh tarik     5129
        Latte         4615
        Croissant     4442
        Roti bakar    4300
        Americano     4289
        Teh lemon     3361
        Name: jumlah, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Pertanyaan kedua, gelas dan potong per menu, adalah jumlah kolom `jumlah`, bukan banyaknya baris. Kopi susu terjual 7.244 gelas dalam enam bulan. Croissant dan roti bakar dihitung dalam potong, karena kolom `jumlah` mencatat banyaknya apa pun yang dibeli. Jumlah ketujuh angka ini 33.380, sama dengan `df["jumlah"].sum()`, pemeriksaan yang sama dengan bagian 2.',
      ),

      h2('4. Rata-rata per baris dan rata-rata per struk'),
      p(
        'Bu Rina lalu bertanya, berapa rata-rata belanja sekali datang di setiap cabang? Jawaban yang paling cepat ternyata salah.',
      ),
      code('python', `df.groupby("cabang")["total"].mean()`),
      code(
        'text',
        `
        cabang
        Bandung    20466.017564
        Bogor      20610.492158
        Depok      20426.966292
        Name: total, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`mean` merata-ratakan baris, dan satu baris adalah satu menu. Pelanggan yang membeli kopi susu dan roti bakar dalam satu struk dihitung sebagai dua belanja kecil, bukan satu belanja besar. Rata-rata per kunjungan adalah omzet dibagi banyaknya struk.',
      ),
      code(
        'python',
        `
        df.groupby("cabang")["total"].sum() / df.groupby("cabang")["no_struk"].nunique()
        `,
      ),
      code(
        'text',
        `
        cabang
        Bandung    30729.826573
        Bogor      30947.539386
        Depok      30257.469420
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Sekitar 30 ribu per kunjungan, satu setengah kali rata-rata per baris. Pembagian dua Series hasil `groupby` berjalan karena keduanya punya index yang sama, Bandung, Bogor, dan Depok. pandas memasangkan nilai berdasarkan label index, bukan posisi, sehingga omzet Bandung selalu dibagi struk Bandung. Perbedaan antara kedua angka ini adalah grain dari sub-bab 1.3, ditanyakan ulang dengan cara lain. Rata-rata selalu berarti rata-rata dari sesuatu, dan sesuatu itu harus disebut.',
      ),

      h2('5. Hasil sebagai tabel'),
      code('python', `df.groupby("cabang", as_index=False)["total"].sum()`),
      code(
        'text',
        `
            cabang      total
        0  Bandung  214402000
        1    Bogor  190544000
        2    Depok  150894000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Dengan `as_index=False`, cabang tetap menjadi kolom biasa, dan hasilnya DataFrame dengan index 0, 1, 2. Hasil yang sama didapat dengan `df.groupby("cabang")["total"].sum().reset_index()`. Bentuk tabel ini lebih mudah disimpan ke CSV dan digabung dengan tabel lain di sub-bab 2.4. Bentuk Series dengan index cabang lebih mudah dipakai untuk mencari nilai. `per_cabang = df.groupby("cabang")["total"].sum()` lalu `per_cabang["Bogor"], per_cabang.idxmax()` menghasilkan `(np.int64(190544000), \'Bandung\')`. `idxmax` mengembalikan label nilai terbesar, bukan nilainya.',
      ),

      h2('6. Dua kunci dan beberapa kolom'),
      code('python', `df.groupby(["cabang", "kategori"])["total"].sum()`),
      code(
        'text',
        `
        cabang   kategori
        Bandung  Kopi        111820000
                 Makanan      61720000
                 Teh          40862000
        Bogor    Kopi        102161000
                 Makanan      52840000
                 Teh          35543000
        Depok    Kopi         78978000
                 Makanan      43080000
                 Teh          28836000
        Name: total, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Dengan list berisi dua kolom, setiap kombinasi cabang dan kategori menjadi satu kelompok, sembilan kelompok. Index hasilnya punya dua tingkat, dan pandas tidak mengulang nama cabang di setiap baris supaya lebih mudah dibaca. Di semua cabang, kopi menyumbang omzet terbesar. Sub-bab 2.3 menyusun hasil seperti ini menjadi tabel dua arah yang lebih mudah dibandingkan.',
      ),
      code('python', `df.groupby("kategori")[["jumlah", "total"]].sum()`),
      code(
        'text',
        `
                  jumlah      total
        kategori
        Kopi       16148  292959000
        Makanan     8742  157640000
        Teh         8490  105241000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kurung siku ganda memilih dua kolom sekaligus, seperti memilih kolom di sub-bab 4.3 kategori Python untuk Data, dan hasilnya DataFrame. Setiap kolom dijumlahkan sendiri-sendiri untuk setiap kategori.',
      ),

      h2('Coba sendiri'),
      p(
        'Pertanyaan ketiga Bu Rina, hari apa yang paling ramai. Kunci kelompok tidak harus kolom yang sudah ada. Ia boleh berupa Series yang dihitung dari kolom lain, misalnya nama hari. Tebak dulu hari apa yang omzetnya paling besar, lalu jalankan.',
      ),
      code('python', `df.groupby(df["tanggal"].dt.day_name())["total"].sum()`),
      code(
        'text',
        `
        tanggal
        Friday       82664000
        Monday       69363000
        Saturday     96138000
        Sunday       94169000
        Thursday     73733000
        Tuesday      68833000
        Wednesday    70940000
        Name: total, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Sabtu paling ramai, 96,1 juta dalam enam bulan, disusul Minggu. Perhatikan dua hal sebelum melaporkannya. Urutan hari mengikuti abjad Inggris, Friday lebih dulu, dan sub-bab 2.7 memperbaikinya. Lalu, banyaknya setiap hari dalam Januari sampai Juni 2026 tidak sama. `pd.Series(pd.date_range("2026-01-01", "2026-06-30")).dt.day_name().value_counts()` menghasilkan 26 untuk setiap hari kecuali Rabu, yang 25. Perbedaannya kecil di data enam bulan, tetapi di sub-bab 1.6 perbedaan seperti ini membuat Minggu terlihat paling ramai di Depok. Rata-rata per hari yang adil adalah isi sub-bab 2.2.',
      ),

      h2('Rangkuman'),
      ul(
        '`groupby` memecah baris menjadi kelompok, menghitung sesuatu di setiap kelompok, lalu menyatukan hasilnya. Tanpa agregasi di ujungnya, ia belum menghitung apa pun.',
        '`size` menghitung baris per kelompok, `nunique` menghitung nilai berbeda, dan `sum` atas kolom `jumlah` menghitung gelas dan potong.',
        'Rata-rata per baris berbeda dengan rata-rata per struk. Sebut selalu rata-rata dari apa.',
        'Jumlah semua kelompok harus sama dengan jumlah keseluruhan.',
        '`as_index=False` atau `reset_index()` membuat hasil berbentuk tabel biasa.',
        'Kunci kelompok bisa berupa list beberapa kolom, atau Series yang dihitung dari kolom lain.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menemukan bahwa setiap pertanyaan Bu Rina yang dimulai dengan kata per bisa diterjemahkan ke `groupby` dengan tiga pertanyaan kecil. Per apa, itu kunci kelompok. Apa yang dihitung, itu kolomnya. Dihitung dengan cara apa, itu fungsi agregasinya. Ia menuliskannya sebagai tabel sebelum menulis kode.',
      ),
      table(
        ['Pertanyaan Bu Rina', 'Per apa', 'Kolom', 'Agregasi'],
        [
          ['Berapa kali pelanggan datang di setiap cabang?', '`cabang`', '`no_struk`', '`nunique`'],
          ['Berapa gelas dan potong setiap menu?', '`menu`', '`jumlah`', '`sum`'],
          ['Berapa omzet setiap cabang?', '`cabang`', '`total`', '`sum`'],
          [
            'Berapa belanja sekali datang?',
            '`cabang`',
            '`total` dan `no_struk`',
            '`sum` dibagi `nunique`',
          ],
        ],
      ),
      steps(
        {
          title: 'Terjemahkan pertanyaan',
          body: 'Per apa, kolom apa, agregasi apa. Bila salah satunya tidak jelas, tanyakan dulu, seperti rata-rata per baris atau per struk.',
        },
        {
          title: 'Tulis groupby-nya',
          body: '`df.groupby(kunci)[kolom].agregasi()`.',
        },
        {
          title: 'Periksa jumlah totalnya',
          body: 'Jumlah semua kelompok sama dengan jumlah keseluruhan.',
        },
        {
          title: 'Laporkan satuannya',
          body: 'Baris, struk, gelas, atau rupiah, dan dalam periode berapa lama.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `df.groupby("Cabang")["total"].sum()`),
      code(
        'text',
        `
        KeyError: 'Cabang'
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Nama kolom kunci salah huruf besar. Pesannya sama dengan salah ketik nama kolom di sub-bab 4.3 kategori Python untuk Data, dan perbaikannya juga sama, salin nama dari `df.columns`.',
      ),
      code('python', `df.groupby("cabang").sum()`),
      code(
        'text',
        `
        TypeError: datetime64 type does not support operation 'sum'
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Tanpa memilih kolom, `sum` mencoba menjumlahkan semua kolom, termasuk `tanggal`, dan tanggal tidak bisa dijumlahkan. Ada argumen `numeric_only=True` yang membuat error ini hilang, tetapi lihat hasilnya.',
      ),
      code('python', `df.groupby("cabang").sum(numeric_only=True)`),
      code(
        'text',
        `
                 no_struk  jumlah      harga      total
        cabang
        Bandung  95626005   12869  174633000  214402000
        Bogor    83232164   11435  154057000  190544000
        Depok    65928772    9076  122855000  150894000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tidak ada error, tetapi dua dari empat kolomnya tidak berarti apa pun. Jumlah nomor struk bukan informasi, dan jumlah harga satuan juga bukan, karena harga sudah dikali jumlah di kolom `total`. Ini pelajaran yang sama dengan nomor struk di `describe` sub-bab 4.2 kategori Python untuk Data. Pilih kolom yang memang ingin dijumlahkan, jangan biarkan pandas memilihkannya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          ["`KeyError: 'Cabang'`", 'Nama kolom kunci salah ketik', 'Salin dari `df.columns`'],
          [
            "`TypeError: datetime64 type does not support operation 'sum'`",
            '`sum` tanpa memilih kolom, dan ada kolom tanggal',
            'Pilih kolomnya, `df.groupby(...)[kolom].sum()`',
          ],
          [
            'Tidak ada error, tampil `DataFrameGroupBy object at ...`',
            'Agregasi belum dipanggil',
            'Tambahkan `.sum()`, `.mean()`, atau lainnya',
          ],
          [
            'Tidak ada error, kolom berisi jumlah yang tidak bermakna',
            '`numeric_only=True` menjumlahkan semua kolom angka',
            'Pilih kolomnya sendiri',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            '`mean` untuk rata-rata belanja per kunjungan',
            'Kolomnya memang total belanja',
            'Yang dirata-rata baris menu, sekitar 20 ribu, bukan struk, sekitar 30 ribu',
          ],
          [
            '`size` untuk banyaknya kunjungan',
            'Satu baris terasa satu transaksi',
            'Menghitung baris menu, 10.476 di Bandung, bukan 6.977 struk',
          ],
          [
            '`sum` pada kolom teks',
            'Pandas tidak menolak',
            'Teksnya disambung. `df.groupby("cabang")["menu"].sum().str.len()` menghasilkan 89850 karakter untuk Bandung',
          ],
          [
            'Membandingkan total per hari dalam seminggu',
            'Semua hari terlihat setara',
            'Banyaknya setiap hari dalam periode tidak selalu sama',
          ],
          [
            'Tidak memeriksa jumlah semua kelompok',
            'Hasil `groupby` terlihat lengkap',
            'Baris dengan kunci kosong bisa hilang tanpa disebut',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga layak dibuktikan sekali. `sum` pada teks menyambung semua nama menu cabang Bandung menjadi satu teks sepanjang 89.850 karakter, tanpa error. Inilah jebakan teks yang diulang dari sub-bab 1.1, dalam bentuk baru.',
      ),
      callout(
        'info',
        'Kunci kelompok yang kosong',
        'Secara bawaan, `groupby` tidak membuat kelompok untuk nilai kunci yang kosong, sehingga baris itu tidak masuk ke hasil mana pun. Dokumentasi `groupby` menyebut argumen `dropna=False` untuk menyertakannya. Kolom `cabang` di data ini tidak pernah kosong, jadi pemeriksaan jumlah di bagian 2 cocok, tetapi pada kolom seperti `id_member` perbedaan ini menjadi penting.',
      ),

      references(
        {
          label: 'Group by: split-apply-combine',
          href: 'https://pandas.pydata.org/docs/user_guide/groupby.html',
          source: 'pandas',
        },
        {
          label: 'pandas.DataFrame.groupby',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.groupby.html',
          source: 'pandas',
          note: 'Argumen as_index dan dropna',
        },
        {
          label: 'SeriesGroupBy.nunique',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.api.typing.SeriesGroupBy.nunique.html',
          source: 'pandas',
        },
        {
          label: 'DataFrameGroupBy.size',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.api.typing.DataFrameGroupBy.size.html',
          source: 'pandas',
        },
        {
          label: 'pandas.DataFrame.reset_index',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.reset_index.html',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'agregasi-lanjut',
    'Agregasi Lanjut',
    14,
    'Beberapa ringkasan sekaligus dengan agg bernama, size, count, dan nunique yang tidak selalu bisa dijumlahkan, transform yang hasilnya sepanjang tabel asli, porsi di dalam kelompok, dan agregasi bertingkat untuk rata-rata per hari dalam seminggu yang adil.',
    [
      p(
        'Laporan bulanan untuk Bu Rina butuh satu tabel per cabang berisi omzet, banyaknya struk, gelas dan potong yang terjual, dan belanja rata-rata per struk. Dengan cara di sub-bab 2.1, itu empat baris `groupby` yang hasilnya harus disatukan dengan tangan, dan setiap penyatuan adalah kesempatan untuk salah memasangkan angka.',
      ),
      p(
        'Masih ada satu janji dari sub-bab 1.6. Membandingkan total omzet per hari dalam seminggu tidak adil bila banyaknya setiap hari berbeda. Sub-bab ini menyusun satu tabel ringkasan dengan satu perintah, memperkenalkan tiga cara menghitung yang namanya mirip tetapi artinya berbeda, dan menutup janji itu dengan agregasi dua tingkat.',
      ),

      terms(
        {
          term: 'agg',
          meaning:
            'Method objek kelompok untuk menjalankan satu atau beberapa fungsi agregasi sekaligus. Bisa diberi list nama fungsi seperti `["sum", "mean"]`, atau pasangan bernama.',
        },
        {
          term: 'agregasi bernama',
          meaning:
            'Bentuk `agg(nama_hasil=("kolom", "fungsi"))`, istilah Inggrisnya named aggregation. Setiap argumen menjadi satu kolom hasil dengan nama yang kamu tentukan, sehingga tabel ringkasan langsung punya nama kolom yang jelas.',
        },
        {
          term: 'count',
          meaning:
            'Agregasi yang menghitung nilai yang tidak kosong di setiap kelompok. Berbeda dengan `size`, yang menghitung semua baris termasuk yang kosong.',
        },
        {
          term: 'transform',
          meaning:
            'Method objek kelompok yang menghitung agregasi per kelompok, lalu mengembalikan hasilnya untuk setiap baris asli, sehingga panjangnya sama dengan tabel semula. Cocok untuk menambah kolom seperti omzet cabang di setiap baris transaksi.',
        },
        {
          term: 'porsi',
          meaning:
            'Bagian sebuah nilai dari total kelompoknya, misalnya omzet kopi susu dibagi omzet seluruh menu di cabang yang sama. Semua porsi di dalam satu kelompok berjumlah 1, dan itu pemeriksaan termurahnya.',
        },
        {
          term: 'agregasi bertingkat',
          meaning:
            'Meringkas dua kali dengan kunci yang berbeda, misalnya menjumlah omzet per tanggal, lalu merata-ratakan hasil itu per nama hari. Dipakai saat pertanyaannya rata-rata dari total, bukan rata-rata dari baris.',
        },
      ),

      h2('1. Satu tabel ringkasan dengan agregasi bernama'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        ringkas = df.groupby("cabang").agg(
            omzet=("total", "sum"),
            struk=("no_struk", "nunique"),
            gelas=("jumlah", "sum"),
        )
        ringkas["per_struk"] = ringkas["omzet"] / ringkas["struk"]
        ringkas
        `,
      ),
      code(
        'text',
        `
                     omzet  struk  gelas     per_struk
        cabang
        Bandung  214402000   6977  12869  30729.826573
        Bogor    190544000   6157  11435  30947.539386
        Depok    150894000   4987   9076  30257.469420
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Setiap argumen `agg` berbentuk nama sama dengan pasangan kolom dan fungsi. `omzet=("total", "sum")` artinya buat kolom hasil bernama `omzet`, isinya jumlah kolom `total` di setiap kelompok. Tiga ringkasan dari tiga kolom berbeda dihitung dalam satu perintah, dan hasilnya sudah berbentuk tabel dengan nama kolom yang dipilih sendiri. Kolom `per_struk` ditambahkan sesudahnya dari dua kolom hasil, sama dengan pembagian di sub-bab 2.1, dan angkanya sama persis.',
      ),
      p(
        'Penulisan dengan satu argumen per baris di dalam kurung bukan keharusan. Python mengizinkan kurung yang terbuka berlanjut ke baris berikutnya, dan bentuk ini membuat setiap ringkasan mudah dibaca, ditambah, atau dihapus.',
      ),

      h2('2. size, count, dan nunique'),
      p(
        'Kolom `id_member` kosong untuk pelanggan yang bukan member. Ketiga fungsi hitung memperlakukan kekosongan itu dengan cara berbeda.',
      ),
      code(
        'python',
        `
        df.groupby("cabang").agg(baris=("id_member", "size"), baris_member=("id_member", "count"), member=("id_member", "nunique"))
        `,
      ),
      code(
        'text',
        `
                 baris  baris_member  member
        cabang
        Bandung  10476          2293     215
        Bogor     9245          2203     185
        Depok     7387          1585     182
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`size` menghitung semua baris, 10.476 di Bandung, sama berapa pun isinya. `count` hanya menghitung yang tidak kosong, 2.293 baris dibeli member, mengikuti aturan `sum` di sub-bab 1.2 yang melewati nilai kosong. `nunique` menghitung member berbeda, 215 orang yang pernah berbelanja di Bandung.',
      ),
      p(
        'Sekarang jumlahkan kolom `member`, 215 ditambah 185 ditambah 182, hasilnya 582. Padahal sub-bab 4.2 kategori Python untuk Data mencatat hanya 285 member berbeda di seluruh data. Selisihnya bukan kesalahan. Member yang pernah berbelanja di dua cabang dihitung sekali di setiap cabang. Di sub-bab 2.1, jumlah struk per cabang tepat 18.121 karena satu struk hanya dicetak di satu cabang. Member tidak terikat ke satu cabang seperti struk, sehingga `nunique` per kelompok tidak bisa dijumlahkan untuk mendapat total. Total harus dihitung ulang dari seluruh data.',
      ),

      h2('3. Beberapa fungsi untuk satu kolom'),
      code('python', `df.groupby("menu")["total"].agg(["sum", "mean", "count"])`),
      code(
        'text',
        `
                          sum          mean  count
        menu
        Americano    64335000  18287.379193   3518
        Croissant    88840000  24670.924743   3601
        Kopi susu   127094000  21610.950519   5881
        Latte       101530000  27074.666667   3750
        Roti bakar   68800000  19595.556821   3511
        Teh lemon    43693000  16081.339713   2717
        Teh tarik    61548000  14902.663438   4130
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Dengan list berisi nama fungsi, setiap fungsi menjadi satu kolom yang dinamai sesuai fungsinya. Kopi susu menyumbang omzet terbesar, 127 juta, dari 5.881 baris. `mean` di sini adalah rata-rata nilai satu baris menu, yang lebih besar dari harga satuan karena sebagian baris berjumlah lebih dari satu. Bentuk list cepat untuk melihat-lihat, sedangkan agregasi bernama lebih cocok untuk tabel yang dilaporkan, karena nama kolomnya bisa dipilih.',
      ),

      h2('4. transform, hasil sepanjang tabel asli'),
      code(
        'python',
        `
        df["omzet_cabang"] = df.groupby("cabang")["total"].transform("sum")
        df[["cabang", "total", "omzet_cabang"]].head(3), len(df["omzet_cabang"])
        `,
      ),
      code(
        'text',
        `
        (  cabang  total  omzet_cabang
         0  Bogor  34000     190544000
         1  Depok  17000     150894000
         2  Bogor  16000     190544000,
         27108)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`transform("sum")` menghitung omzet setiap cabang, lalu menempelkan angka itu ke setiap baris milik cabang tersebut. Hasilnya 27.108 nilai, satu untuk setiap baris, sehingga bisa langsung disimpan sebagai kolom. Baris Bogor berisi 190.544.000 dan baris Depok 150.894.000. Bandingkan dengan yang terjadi bila hasil `sum` biasa yang disimpan sebagai kolom.',
      ),
      code(
        'python',
        `
        df["salah"] = df.groupby("cabang")["total"].sum()
        df["salah"].isna().sum(), len(df)
        `,
      ),
      code('text', `(np.int64(27108), 27108)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tidak ada error, dan seluruh 27.108 baris kolom `salah` kosong. Hasil `sum` punya index Bandung, Bogor, dan Depok, sedangkan `df` punya index 0 sampai 27107. pandas memasangkan nilai berdasarkan label index, dan tidak ada satu label pun yang sama, sehingga semua baris mendapat NaN. `transform` menghindari masalah ini karena hasilnya memakai index tabel asli.',
      ),

      h2('5. Porsi di dalam kelompok'),
      p(
        'Pemakaian `transform` yang paling sering adalah porsi. Bu Rina ingin tahu menu apa yang paling penting bagi setiap cabang, diukur dari bagiannya terhadap omzet cabang itu.',
      ),
      code(
        'python',
        `
        per_menu = df.groupby(["cabang", "menu"], as_index=False)["total"].sum()
        per_menu["porsi"] = per_menu["total"] / per_menu.groupby("cabang")["total"].transform("sum")
        per_menu[per_menu["cabang"] == "Depok"].sort_values("porsi", ascending=False)
        `,
      ),
      code(
        'text',
        `
           cabang        menu     total     porsi
        16  Depok   Kopi susu  34019000  0.225450
        17  Depok       Latte  27544000  0.182539
        15  Depok   Croissant  23880000  0.158257
        18  Depok  Roti bakar  19200000  0.127242
        14  Depok   Americano  17415000  0.115412
        20  Depok   Teh tarik  17292000  0.114597
        19  Depok   Teh lemon  11544000  0.076504
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Langkah pertama meringkas omzet per cabang dan menu, 21 baris. Langkah kedua membagi setiap baris dengan total cabangnya, yang dihitung `transform` dan ditempelkan ke setiap baris. Di Depok, kopi susu menyumbang 22,5 persen omzet, dan teh lemon 7,7 persen. `per_menu.groupby("cabang")["porsi"].sum()` menghasilkan 1.0 untuk ketiga cabang, bukti bahwa setiap porsi dibagi dengan total yang benar.',
      ),

      h2('6. Rata-rata per hari yang adil'),
      p(
        'Kembali ke pertanyaan hari paling ramai. Yang ingin diketahui Bu Rina adalah omzet sehari pada umumnya untuk setiap nama hari. Itu dua pertanyaan bertingkat. Pertama, berapa omzet setiap tanggal. Kedua, berapa rata-rata omzet tanggal-tanggal itu untuk setiap nama hari.',
      ),
      code(
        'python',
        `
        harian = df.groupby("tanggal")["total"].sum()
        per_hari = harian.groupby(harian.index.day_name()).agg(["sum", "count", "mean"])
        per_hari["mean"] = per_hari["mean"].round().astype("int64")
        per_hari.sort_values("mean", ascending=False)
        `,
      ),
      code(
        'text',
        `
                        sum  count     mean
        tanggal
        Saturday   96138000     26  3697615
        Sunday     94169000     26  3621885
        Friday     82664000     26  3179385
        Wednesday  70940000     25  2837600
        Thursday   73733000     26  2835885
        Monday     69363000     26  2667808
        Tuesday    68833000     26  2647423
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`harian` berisi 181 nilai, satu untuk setiap tanggal Januari sampai Juni. `groupby` kedua mengelompokkan ke-181 tanggal itu berdasarkan nama harinya, dan `count` membuktikan Rabu hanya 25 tanggal. `mean` dibulatkan dan diubah menjadi bilangan bulat supaya tidak tampil dalam notasi ilmiah seperti `3.697615e+06`.',
      ),
      p(
        'Lihat Rabu dan Kamis. Dari total di sub-bab 2.1, Kamis lebih ramai, 73,7 juta dibanding 70,9 juta. Dari rata-rata per hari, urutannya terbalik, Rabu 2.837.600 dan Kamis 2.835.885. Total Rabu lebih kecil hanya karena Rabu muncul sekali lebih sedikit. Selisih rata-ratanya sangat kecil, sehingga kesimpulan yang jujur adalah Rabu dan Kamis sama ramainya, sedangkan Sabtu dan Minggu jelas paling ramai, sekitar 3,6 sampai 3,7 juta sehari. Janji dari sub-bab 1.6 terpenuhi.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu nama kolom hasil `df.groupby("cabang")["total"].agg(["sum", "mean"]).round(0)`, lalu jalankan.',
      ),
      code(
        'text',
        `
                       sum     mean
        cabang
        Bandung  214402000  20466.0
        Bogor    190544000  20610.0
        Depok    150894000  20427.0
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Nama kolomnya `sum` dan `mean`, nama fungsinya. Untuk laporan, nama seperti itu kurang jelas, karena pembaca tidak tahu `mean` di sini adalah rata-rata per baris, bukan per struk. Ubah perintahnya menjadi agregasi bernama dengan nama `omzet` dan `rata_per_baris`, dan perhatikan betapa nama kolom membuat tabel lebih jujur.',
      ),

      h2('Rangkuman'),
      ul(
        'Agregasi bernama `agg(nama=("kolom", "fungsi"))` membuat satu tabel ringkasan dengan nama kolom yang dipilih sendiri.',
        '`size` menghitung semua baris, `count` hanya yang tidak kosong, dan `nunique` nilai berbeda.',
        '`nunique` per kelompok hanya bisa dijumlahkan bila setiap nilai milik satu kelompok saja, seperti struk. Member yang berbelanja di beberapa cabang terhitung berulang.',
        '`transform` mengembalikan hasil sepanjang tabel asli. Menyimpan hasil agregasi biasa sebagai kolom mengisi semua baris dengan NaN tanpa error.',
        'Porsi di dalam kelompok dihitung dengan membagi nilai dengan total kelompok lewat `transform`, dan semua porsi satu kelompok berjumlah 1.',
        'Rata-rata dari total butuh agregasi bertingkat, jumlahkan per tanggal dulu, baru rata-ratakan per nama hari.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Laporan bulanan Dimas kini dimulai dengan satu sel berisi satu `agg`. Bu Rina sempat bertanya kenapa jumlah member per cabang di laporannya lebih besar dari jumlah member di sistem pendaftaran. Dimas menunjukkan bagian 2, dan Bu Rina justru tertarik. Ada member yang berbelanja di lebih dari satu cabang, dan itu pertanyaan baru yang akan dijawab dengan `merge` di sub-bab 2.4.',
      ),
      steps(
        {
          title: 'Tulis daftar ringkasan yang dibutuhkan',
          body: 'Nama kolom hasil, kolom asal, dan fungsinya. Daftar ini langsung menjadi argumen `agg`.',
        },
        {
          title: 'Hitung dengan satu agregasi bernama',
          body: 'Tambahkan kolom turunan seperti per struk sesudahnya.',
        },
        {
          title: 'Periksa yang bisa diperiksa',
          body: 'Total yang bisa dijumlahkan harus sama dengan total keseluruhan, dan porsi setiap kelompok berjumlah 1.',
        },
        {
          title: 'Hitung ulang yang tidak bisa dijumlahkan',
          body: 'Banyaknya member, pelanggan, atau produk berbeda di seluruh data dihitung dari data lengkap, bukan dari jumlah per kelompok.',
        },
        {
          title: 'Untuk rata-rata dari total, ringkas dua kali',
          body: 'Jumlahkan per satuan waktu dulu, lalu rata-ratakan per kelompok yang diinginkan.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `df.groupby("cabang").agg(omzet=("total", "summ"))`),
      code(
        'text',
        `
        AttributeError: 'SeriesGroupBy' object has no attribute 'summ'
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Nama fungsi di dalam pasangan salah ketik. pandas mencari method bernama `summ` di objek kelompok dan tidak menemukannya. Nama fungsi yang sah antara lain `sum`, `mean`, `median`, `min`, `max`, `count`, `size`, dan `nunique`.',
      ),
      code('python', `df.groupby("cabang").agg(omzet=("sum", "total"))`),
      code(
        'text',
        `
        KeyError: "Label(s) ['sum'] do not exist"
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Urutan pasangannya terbalik. Bagian pertama selalu nama kolom, dan pandas mencari kolom bernama `sum`. Ingat urutannya dengan membaca pasangan itu sebagai kalimat, kolom total dijumlahkan.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`AttributeError: 'SeriesGroupBy' object has no attribute 'summ'`",
            'Nama fungsi agregasi salah ketik',
            'Periksa ejaan nama fungsi',
          ],
          [
            '`KeyError: "Label(s) [\'sum\'] do not exist"`',
            'Pasangan ditulis fungsi lalu kolom',
            'Kolom dulu, lalu fungsi',
          ],
          [
            'Tidak ada error, kolom baru kosong semua',
            'Hasil agregasi biasa disimpan sebagai kolom',
            '`transform` untuk hasil sepanjang tabel asli',
          ],
          [
            'Tidak ada error, total per kelompok melebihi total keseluruhan',
            '`nunique` per kelompok dijumlahkan',
            'Hitung `nunique` dari seluruh data',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan hasil `groupby(...).sum()` sebagai kolom',
            'Ingin setiap baris tahu omzet cabangnya',
            'Index tidak cocok, 27.108 baris berisi NaN',
          ],
          [
            'Menjumlahkan banyaknya member per cabang',
            'Struk per cabang bisa dijumlahkan',
            '582, padahal member berbeda hanya 285',
          ],
          [
            '`count` untuk banyaknya baris',
            'Namanya terdengar menghitung baris',
            '`count` melewati nilai kosong, `size` tidak',
          ],
          [
            'Merata-ratakan baris untuk mencari omzet sehari',
            'Kolom `total` adalah omzet',
            'Yang dirata-rata baris menu, bukan hari. Jumlahkan per tanggal dulu',
          ],
          [
            'Memakai nama kolom bawaan `sum` dan `mean` di laporan',
            'Hasilnya sudah benar',
            'Pembaca tidak tahu rata-rata dari apa',
          ],
        ],
      ),
      callout(
        'tip',
        'Rata-rata dari apa',
        'Setiap kali menulis `mean`, sebutkan dalam satu kalimat apa yang dirata-rata. Rata-rata per baris menu, per struk, per tanggal, dan per nama hari adalah empat angka berbeda dari data yang sama, dan keempatnya sudah muncul di bab ini.',
      ),

      references(
        {
          label: 'Group by, Named aggregation',
          href: 'https://pandas.pydata.org/docs/user_guide/groupby.html#named-aggregation',
          source: 'pandas',
        },
        {
          label: 'DataFrameGroupBy.agg',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.api.typing.DataFrameGroupBy.agg.html',
          source: 'pandas',
        },
        {
          label: 'SeriesGroupBy.transform',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.api.typing.SeriesGroupBy.transform.html',
          source: 'pandas',
        },
        {
          label: 'SeriesGroupBy.count',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.api.typing.SeriesGroupBy.count.html',
          source: 'pandas',
          note: 'Menghitung nilai yang tidak kosong',
        },
      ),
    ],
  ),
  written(
    'pivot-dan-crosstab',
    'pivot_table dan crosstab',
    12,
    'Menyusun ringkasan menjadi tabel dua arah seperti PivotTable di jalur Spreadsheet, dari pivot_table dengan aggfunc yang bawaannya rata-rata, baris total dengan margins, crosstab dan porsi per kolom, grain yang menentukan apa yang dihitung, sampai pivot yang menolak index ganda.',
    [
      p(
        'Hasil `groupby` dengan dua kunci di sub-bab 2.1 benar, tetapi sulit dibandingkan. Sembilan angka tersusun dalam satu kolom panjang, dan untuk membandingkan kopi di Bandung dengan kopi di Depok, mata harus melompat enam baris. Bu Rina terbiasa dengan bentuk lain, tabel dengan cabang di kiri dan kategori di atas, seperti PivotTable yang ia pakai di aplikasi spreadsheet.',
      ),
      p(
        'pandas punya padanannya, `pivot_table`, dan sepupunya untuk menghitung kemunculan, `crosstab`. Bila kamu datang dari jalur Spreadsheet, [Konsep PivotTable](/kelas/spreadsheet-mahir/pivot-grafik-laporan/konsep-pivottable) memakai gagasan yang sama, baris, kolom, nilai, dan cara meringkas. Sub-bab ini memperlihatkan satu perbedaan bawaan yang sering menipu, dan satu pertanyaan tentang grain yang menentukan apa yang sebenarnya dihitung.',
      ),

      terms(
        {
          term: 'tabel dua arah',
          meaning:
            'Tabel ringkasan dengan satu kelompok di baris dan kelompok lain di kolom, sehingga setiap sel adalah ringkasan untuk satu pasangan. Istilah Inggrisnya two-way table atau pivot table.',
        },
        {
          term: 'pivot_table',
          meaning:
            'Method DataFrame yang membuat tabel dua arah. Argumen `index` untuk kelompok di baris, `columns` untuk kelompok di kolom, `values` untuk kolom yang diringkas, dan `aggfunc` untuk cara meringkasnya.',
        },
        {
          term: 'aggfunc',
          meaning:
            'Fungsi peringkas di `pivot_table`. Dokumentasi pandas menyebut bawaannya `"mean"`, rata-rata, sehingga untuk total harus ditulis `aggfunc="sum"`.',
        },
        {
          term: 'margins',
          meaning:
            'Argumen `pivot_table` yang menambah baris dan kolom total. Namanya bisa diganti dengan `margins_name`, misalnya `"Total"`.',
        },
        {
          term: 'crosstab',
          meaning:
            'Fungsi pandas untuk menghitung berapa kali setiap pasangan nilai dari dua kolom muncul, ditulis `pd.crosstab(baris, kolom)`. Dengan `normalize`, hitungannya diubah menjadi porsi.',
        },
        {
          term: 'pivot',
          meaning:
            'Method yang hanya menyusun ulang bentuk tabel tanpa meringkas. Setiap pasangan baris dan kolom harus muncul tepat sekali. Bila ada yang muncul lebih dari sekali, ia menolak dengan error.',
        },
      ),

      h2('1. Tabel dua arah dengan pivot_table'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        df.pivot_table(index="cabang", columns="kategori", values="total", aggfunc="sum")
        `,
      ),
      code(
        'text',
        `
        kategori       Kopi   Makanan       Teh
        cabang
        Bandung   111820000  61720000  40862000
        Bogor     102161000  52840000  35543000
        Depok      78978000  43080000  28836000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Angkanya sama persis dengan sembilan angka di sub-bab 2.1, hanya susunannya berbeda. Cabang di baris, kategori di kolom, dan setiap sel adalah omzet satu cabang untuk satu kategori. Sekarang perbandingan bisa dibaca lurus. Ke bawah, kopi di Depok paling kecil. Ke samping, di setiap cabang urutannya sama, kopi, makanan, lalu teh. Satu sel bisa diambil dengan `loc`, `.loc["Depok", "Teh"]` menghasilkan `np.int64(28836000)`.',
      ),

      h2('2. aggfunc yang bawaannya rata-rata'),
      p('Dimas sempat lupa menulis `aggfunc`, dan hasilnya tetap keluar tanpa error.'),
      code(
        'python',
        `
        df.pivot_table(index="cabang", columns="kategori", values="total")
        `,
      ),
      code(
        'text',
        `
        kategori          Kopi       Makanan           Teh
        cabang
        Bandung   22261.596655  22106.017192  15355.881248
        Bogor     22413.558578  22164.429530  15433.347807
        Depok     22135.089686  22252.066116  15313.860860
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tanpa `aggfunc`, `pivot_table` merata-ratakan, dan yang dirata-rata adalah baris menu. Sekilas tabel ini terlihat sah, dan tidak ada apa pun di tampilannya yang memberi tanda bahwa isinya rata-rata, bukan total. Bila kolom `values` adalah uang, selalu tulis `aggfunc` secara eksplisit, walau kamu memang menginginkan rata-rata, supaya pembaca kodenya tidak perlu menebak.',
      ),

      h2('3. Baris dan kolom total'),
      code(
        'python',
        `
        df.pivot_table(index="cabang", columns="kategori", values="total", aggfunc="sum", margins=True, margins_name="Total")
        `,
      ),
      code(
        'text',
        `
        kategori       Kopi    Makanan        Teh      Total
        cabang
        Bandung   111820000   61720000   40862000  214402000
        Bogor     102161000   52840000   35543000  190544000
        Depok      78978000   43080000   28836000  150894000
        Total     292959000  157640000  105241000  555840000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kolom Total berisi omzet per cabang dari sub-bab 2.1, baris Total berisi omzet per kategori, dan sudut kanan bawah 555.840.000, omzet seluruhnya. Baris dan kolom total ini sekaligus menjadi pemeriksaan bawaan, karena keduanya harus berjumlah ke angka yang sama di sudut.',
      ),

      h2('4. Bulan sebagai kolom atau baris'),
      code(
        'python',
        `
        df["bulan"] = df["tanggal"].dt.month
        df.pivot_table(index="bulan", columns="cabang", values="total", aggfunc="sum")
        `,
      ),
      code(
        'text',
        `
        cabang   Bandung     Bogor     Depok
        bulan
        1       29864000  26015000  22430000
        2       28708000  25459000  19657000
        3       32266000  32137000  24848000
        4       38289000  35154000  27847000
        5       43960000  37966000  28657000
        6       41315000  33813000  27455000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Dengan bulan di baris, tren terbaca dari atas ke bawah. Ketiga cabang tumbuh dari Januari ke Mei, Februari sedikit turun, dan Juni lebih rendah dari Mei. Angka Depok di bulan 3, 24.848.000, adalah omzet resmi yang sama dengan pembanding di sub-bab 1.7. Untuk tabel dengan banyak periode, waktu biasanya diletakkan di baris, karena enam baris lebih mudah dibaca daripada enam kolom, dan sub-bab 2.6 membahas cara meringkas waktu yang lebih luwes.',
      ),

      h2('5. crosstab dan porsi'),
      p(
        'Bu Rina ingin tahu apakah pelanggan Depok lebih jarang memakai QRIS dibanding cabang lain. Ini pertanyaan tentang kemunculan, bukan tentang uang, sehingga alatnya `crosstab`.',
      ),
      code('python', `pd.crosstab(df["metode_bayar"], df["cabang"])`),
      code(
        'text',
        `
        cabang        Bandung  Bogor  Depok
        metode_bayar
        Debit            1518   1339   1080
        QRIS             6081   5345   4269
        Tunai            2877   2561   2038
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Angka mentahnya tidak bisa langsung dibandingkan, karena Bandung jauh lebih besar dari Depok. `normalize="columns"` membagi setiap angka dengan total kolomnya, sehingga setiap kolom berjumlah 1.',
      ),
      code(
        'python',
        `
        pd.crosstab(df["metode_bayar"], df["cabang"], normalize="columns").round(3)
        `,
      ),
      code(
        'text',
        `
        cabang        Bandung  Bogor  Depok
        metode_bayar
        Debit           0.145  0.145  0.146
        QRIS            0.580  0.578  0.578
        Tunai           0.275  0.277  0.276
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Sekitar 58 persen di ketiga cabang, sehingga Depok tidak berbeda. Tetapi ada yang perlu dipertanyakan sebelum angka ini dilaporkan, yaitu 58 persen dari apa.',
      ),

      h2('6. Grain menentukan apa yang dihitung'),
      p(
        'Cara bayar dipilih sekali per struk, tetapi tabel transaksi punya satu baris per menu. Struk berisi tiga menu tercatat tiga kali di `crosstab` tadi, dan struk berisi satu menu sekali. Jadi angka 58 persen tadi adalah porsi baris menu, bukan porsi struk. Pertanyaan Bu Rina tentang pelanggan, dan satu kedatangan pelanggan adalah satu struk.',
      ),
      code(
        'python',
        `
        struk = df.drop_duplicates(subset=["no_struk"])
        len(struk), df.groupby("no_struk")["metode_bayar"].nunique().max()
        `,
      ),
      code('text', `(18121, np.int64(1))`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Di sini `subset=["no_struk"]` justru benar, kebalikan dari sub-bab 1.3, karena yang diinginkan memang satu baris per struk. Hasilnya 18.121 baris, sama dengan banyaknya struk. Pemeriksaan kedua membuktikan bahwa setiap struk hanya punya satu cara bayar, sehingga baris mana pun yang disisakan memberi cara bayar yang sama.',
      ),
      code(
        'python',
        `
        pd.crosstab(struk["metode_bayar"], struk["cabang"], normalize="columns").round(3)
        `,
      ),
      code(
        'text',
        `
        cabang        Bandung  Bogor  Depok
        metode_bayar
        Debit           0.147  0.145  0.148
        QRIS            0.581  0.582  0.577
        Tunai           0.272  0.272  0.275
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Di data ini perbedaannya kecil, paling besar lima per seribu untuk tunai di Bogor, dan kesimpulannya tetap sama, Depok tidak berbeda. Perbedaan kecil itu bukan alasan untuk melewatkan langkah ini. Di toko yang pembeli QRIS-nya cenderung membeli lebih banyak menu sekaligus, porsi per baris akan melebih-lebihkan QRIS, dan hanya porsi per struk yang menjawab pertanyaan tentang pelanggan.',
      ),

      h2('Coba sendiri'),
      p(
        'Ganti cabang dengan bulan. Tebak dulu, apakah porsi QRIS per struk berubah dari Januari ke Juni? Jalankan `pd.crosstab(struk["metode_bayar"], struk["bulan"], normalize="columns").round(3)`. Kolom `bulan` sudah ada di `struk`, karena `struk` dibuat dari `df` sesudah bagian 4.',
      ),
      code(
        'text',
        `
        bulan             1      2      3      4      5      6
        metode_bayar
        Debit         0.174  0.169  0.155  0.147  0.126  0.123
        QRIS          0.490  0.523  0.545  0.595  0.634  0.650
        Tunai         0.337  0.308  0.299  0.258  0.240  0.227
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Porsi QRIS naik setiap bulan, dari 49 persen di Januari ke 65 persen di Juni, sedangkan tunai dan debit turun. Rata-rata enam bulan yang 58 persen tadi menyembunyikan perubahan ini. Satu angka ringkasan untuk periode panjang bisa menutupi tren di dalamnya, dan memecahnya per waktu adalah cara termurah untuk memeriksanya.',
      ),

      h2('Rangkuman'),
      ul(
        '`pivot_table` menyusun ringkasan menjadi tabel dua arah dengan `index`, `columns`, `values`, dan `aggfunc`.',
        'Bawaan `aggfunc` adalah rata-rata. Untuk total, tulis `aggfunc="sum"`, dan tulis `aggfunc` secara eksplisit setiap kali.',
        '`margins=True` menambah baris dan kolom total yang sekaligus menjadi pemeriksaan.',
        '`crosstab` menghitung kemunculan pasangan nilai, dan `normalize="columns"` mengubahnya menjadi porsi per kolom.',
        'Hitung pada grain yang sesuai pertanyaan. Cara bayar dipilih per struk, sehingga porsinya dihitung dari satu baris per struk.',
        '`pivot` hanya menyusun ulang dan menolak bila ada pasangan yang muncul lebih dari sekali.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Untuk rapat bulanan, Dimas menyiapkan dua tabel. Omzet per cabang dan kategori dengan baris total, dari `pivot_table`, dan porsi cara bayar per struk per bulan, dari `crosstab`. Tabel kedua yang paling banyak dibicarakan. Kenaikan QRIS yang konsisten membuat Bu Rina memutuskan memasang mesin QRIS kedua di cabang Bandung, cabang dengan struk terbanyak di sub-bab 2.1.',
      ),
      steps(
        {
          title: 'Tentukan baris, kolom, nilai, dan cara meringkas',
          body: 'Empat keputusan yang sama dengan PivotTable di aplikasi spreadsheet.',
        },
        {
          title: 'Tulis aggfunc secara eksplisit',
          body: 'Terutama untuk uang. Bawaannya rata-rata.',
        },
        {
          title: 'Periksa grain',
          body: 'Bila yang dihitung adalah sesuatu yang dipilih per struk atau per pelanggan, ringkas ke satu baris per struk atau per pelanggan dulu.',
        },
        {
          title: 'Ubah ke porsi bila ukuran kelompoknya berbeda',
          body: '`normalize="columns"` atau `normalize="index"`, lalu bulatkan untuk dibaca.',
        },
        {
          title: 'Pecah per waktu sebelum menyimpulkan',
          body: 'Satu angka untuk enam bulan bisa menyembunyikan tren.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `df.pivot(index="cabang", columns="kategori", values="total")`),
      code(
        'text',
        `
        ValueError: Index contains duplicate entries, cannot reshape
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        '`pivot` tidak meringkas, ia hanya memindahkan nilai ke posisi baru. Pasangan Bandung dan Kopi muncul ribuan kali di data transaksi, dan `pivot` tidak tahu nilai mana yang harus diletakkan di sel itu. Bila datanya memang perlu diringkas, pakai `pivot_table` dengan `aggfunc`. `pivot` cocok untuk data yang setiap pasangannya sudah unik, misalnya hasil `groupby` di sub-bab 2.1 yang sudah di-`reset_index`, dan sub-bab 2.5 memakainya untuk itu.',
      ),
      code(
        'python',
        `
        df.pivot_table(index="cabang", columns="kategori", values="totl", aggfunc="sum")
        `,
      ),
      code(
        'text',
        `
        KeyError: 'totl'
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: Index contains duplicate entries, cannot reshape`',
            '`pivot` pada data yang pasangannya berulang',
            '`pivot_table` dengan `aggfunc`',
          ],
          ["`KeyError: 'totl'`", 'Nama kolom di `values` salah ketik', 'Salin dari `df.columns`'],
          [
            'Tidak ada error, angka tabel jauh lebih kecil dari dugaan',
            '`aggfunc` tidak ditulis, bawaannya rata-rata',
            '`aggfunc="sum"`',
          ],
          [
            'Tidak ada error, porsi tidak menjawab pertanyaan tentang pelanggan',
            'Dihitung per baris menu',
            'Ringkas ke satu baris per struk dulu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            '`pivot_table` tanpa `aggfunc`',
            'Di aplikasi spreadsheet, angka biasanya dijumlahkan',
            'pandas merata-ratakan, dan tabelnya tidak menandai hal itu',
          ],
          [
            'Membandingkan hitungan mentah antar cabang',
            'Angkanya tersusun rapi',
            'Cabang besar selalu terlihat unggul. Ubah ke porsi',
          ],
          [
            'Menghitung porsi cara bayar dari tabel transaksi langsung',
            'Kolomnya ada di tabel itu',
            'Struk berisi banyak menu terhitung berkali-kali',
          ],
          [
            'Melaporkan satu porsi untuk enam bulan',
            'Satu angka mudah diingat',
            'QRIS naik dari 49 ke 65 persen, dan rata-rata menyembunyikannya',
          ],
          [
            'Memakai `pivot` untuk meringkas',
            'Namanya mirip PivotTable',
            '`pivot` tidak meringkas dan menolak data yang berulang',
          ],
        ],
      ),
      callout(
        'tip',
        'Tabel untuk dibaca, bukan untuk dihitung',
        'Tabel dua arah bagus untuk laporan dan untuk mata, tetapi kurang praktis untuk perhitungan lanjutan dan grafik. Sub-bab 2.5 memperlihatkan kapan tabel lebar seperti ini perlu diubah kembali menjadi tabel panjang.',
      ),

      references(
        {
          label: 'pandas.DataFrame.pivot_table',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.pivot_table.html',
          source: 'pandas',
          note: 'Bawaan aggfunc adalah mean',
        },
        {
          label: 'pandas.crosstab',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.crosstab.html',
          source: 'pandas',
          note: 'Argumen normalize',
        },
        {
          label: 'pandas.DataFrame.pivot',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.pivot.html',
          source: 'pandas',
        },
        {
          label: 'Reshaping and pivot tables',
          href: 'https://pandas.pydata.org/docs/user_guide/reshaping.html',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'merge',
    'Menggabungkan Tabel dengan merge',
    16,
    'Menggabungkan transaksi dengan pelanggan, cuaca, dan daftar produk, dari jenis join left dan inner, indicator dan validate sebagai pemeriksa, kunci dengan nama berbeda, kunci yang jenisnya berbeda, baris yang berlipat karena kunci tidak lengkap, sampai akhiran _x dan _y.',
    [
      p(
        'Di sub-bab 2.2, Bu Rina tertarik pada satu hal kecil, ada member yang berbelanja di lebih dari satu cabang. Tabel transaksi hanya tahu di cabang mana sebuah struk dicetak. Cabang tempat member mendaftar ada di file lain, `pelanggan.csv`. Untuk menjawab pertanyaan Bu Rina, kedua tabel harus disatukan, baris transaksi diberi keterangan dari baris pelanggan yang nomor membernya sama.',
      ),
      p(
        'Di jalur Spreadsheet, pekerjaan ini dilakukan dengan XLOOKUP, satu rumus per sel yang mencari nilai di tabel lain. pandas melakukannya untuk seluruh tabel sekaligus dengan `merge`. Sub-bab ini menggabungkan transaksi dengan tiga file lain, dan memperlihatkan tiga cara penggabungan bisa salah tanpa error, membuang baris, melipatgandakan baris, dan memberi nama kolom yang membingungkan.',
      ),

      terms(
        {
          term: 'merge',
          meaning:
            'Method DataFrame untuk menggabungkan dua tabel berdasarkan kolom kunci yang sama isinya, ditulis `kiri.merge(kanan, on="kunci")`. Setiap baris kiri dipasangkan dengan baris kanan yang kuncinya sama. Istilah umumnya join, dari dunia database.',
        },
        {
          term: 'left join dan inner join',
          meaning:
            'Dua jenis penggabungan yang dipilih dengan `how`. `how="left"` menyimpan semua baris tabel kiri, dan kolom dari kanan menjadi kosong bila tidak ada pasangannya. `how="inner"`, bawaannya, hanya menyimpan baris yang punya pasangan di kedua tabel.',
        },
        {
          term: 'indicator',
          meaning:
            'Argumen `merge` yang menambah kolom `_merge` berisi asal setiap baris, `both` bila punya pasangan, `left_only` bila hanya ada di kiri, dan `right_only` bila hanya ada di kanan.',
        },
        {
          term: 'validate',
          meaning:
            'Argumen `merge` yang memeriksa sifat kunci sebelum menggabungkan. `validate="many_to_one"` berarti banyak baris kiri boleh berpasangan dengan satu baris kanan, tetapi kunci di kanan harus unik. Bila tidak, `merge` berhenti dengan `MergeError`.',
        },
        {
          term: 'left_on dan right_on',
          meaning:
            'Pasangan argumen untuk kunci yang namanya berbeda di kedua tabel, misalnya `cabang` di transaksi dan `kota` di cuaca. Bisa berupa list untuk kunci dari beberapa kolom.',
        },
        {
          term: 'suffixes',
          meaning:
            'Akhiran untuk kolom yang namanya sama di kedua tabel tetapi bukan kunci. Bawaannya `_x` untuk kiri dan `_y` untuk kanan, dan bisa diganti dengan `suffixes=("", "_daftar")`.',
        },
      ),

      h2('1. Mengenal tabel kanan dulu'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        pelanggan = pd.read_csv("pelanggan.csv", parse_dates=["tanggal_daftar"])
        pelanggan.head(3), pelanggan.shape, pelanggan["id_member"].is_unique
        `,
      ),
      code(
        'text',
        `
        (  id_member tanggal_daftar cabang_daftar
         0     M0001     2026-03-03         Bogor
         1     M0002     2026-01-04         Depok
         2     M0003     2026-03-16       Bandung,
         (300, 3),
         True)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Unduh [pelanggan.csv](/data/kopi-pagi/pelanggan.csv) ke folder notebook-mu. Isinya 300 member, satu baris per member, dengan tanggal dan cabang pendaftarannya. `is_unique` bernilai `True`, sehingga setiap nomor member muncul sekali. Inilah grain tabel kanan, dan memeriksanya sebelum menggabungkan adalah kebiasaan yang menyelamatkan di bagian 5. Perhatikan juga bahwa tabel ini punya 300 member, sedangkan transaksi hanya mencatat 285. Lima belas member mendaftar tetapi tidak pernah tercatat berbelanja.',
      ),

      h2('2. Left join dan pemeriksaannya'),
      code(
        'python',
        `
        gabung = df.merge(pelanggan, on="id_member", how="left", indicator=True, validate="many_to_one")
        gabung.shape, gabung["_merge"].value_counts()
        `,
      ),
      code(
        'text',
        `
        ((27108, 15),
         _merge
         left_only     21027
         both           6081
         right_only        0
         Name: count, dtype: int64)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Baca argumennya satu per satu. `on="id_member"` adalah kuncinya. `how="left"` menyimpan semua 27.108 baris transaksi. `validate="many_to_one"` memastikan setiap member di kanan unik, sehingga satu baris transaksi tidak mungkin mendapat dua pasangan. `indicator=True` menambah kolom `_merge`.',
      ),
      p(
        'Hasilnya tetap 27.108 baris, dan itu pemeriksaan pertama. Left join dengan kunci kanan yang unik tidak pernah menambah atau mengurangi baris. Kolom `_merge` menjelaskan sisanya. 6.081 baris punya pasangan, persis banyaknya baris dengan `id_member` di sub-bab 4.2 kategori Python untuk Data. 21.027 baris tidak punya pasangan, yaitu transaksi bukan member, dan kolom `tanggal_daftar` serta `cabang_daftar` mereka kosong. Tidak ada `right_only` di left join, karena baris yang hanya ada di kanan tidak disimpan.',
      ),

      h2('3. Inner join yang membuang baris'),
      code(
        'python',
        `
        dalam = df.merge(pelanggan, on="id_member", how="inner")
        dalam.shape, dalam["total"].sum(), df["total"].sum()
        `,
      ),
      code('text', `((6081, 14), np.int64(124802000), np.int64(555840000))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Inner join hanya menyimpan baris yang punya pasangan, dan karena `how="inner"` adalah bawaan `merge`, ia juga yang terjadi bila `how` tidak ditulis. Tanpa error, 21.027 transaksi bukan member hilang, dan omzet turun dari 555,8 juta menjadi 124,8 juta. Untuk pertanyaan tentang member saja, ini memang yang diinginkan. Untuk menambah keterangan ke seluruh transaksi, ini kehilangan data. Tulis `how` setiap kali, sama seperti `aggfunc` di sub-bab 2.3, dan bandingkan banyaknya baris sebelum dan sesudah.',
      ),

      h2('4. Jawaban untuk Bu Rina'),
      code(
        'python',
        `
        member = gabung[gabung["_merge"] == "both"]
        (member["cabang"] != member["cabang_daftar"]).mean().round(3), member.loc[member["cabang"] != member["cabang_daftar"], "id_member"].nunique()
        `,
      ),
      code('text', `(np.float64(0.141), 202)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Setelah digabung, cabang belanja dan cabang daftar ada di baris yang sama dan bisa dibandingkan langsung. Rata-rata dari kolom boolean adalah porsi nilai `True`, sehingga 14,1 persen baris belanja member terjadi di cabang selain cabang daftarnya. Yang lebih mengejutkan, 202 dari 285 member pernah melakukannya setidaknya sekali. Member Kopi Pagi bukan pelanggan satu cabang, dan itu sebabnya jumlah member per cabang di sub-bab 2.2 lebih besar dari jumlah member seluruhnya.',
      ),

      h2('5. Kunci dari dua kolom dengan nama berbeda'),
      p(
        'Bu Rina juga ingin tahu apakah hujan membuat Kopi Pagi sepi. Data cuaca harian per kota ada di [cuaca.csv](/data/kopi-pagi/cuaca.csv), dengan kunci dua kolom, tanggal dan kota. Di transaksi, kota itu bernama `cabang`.',
      ),
      code(
        'python',
        `
        cuaca = pd.read_csv("cuaca.csv")
        df.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left")
        `,
      ),
      code(
        'text',
        `
        ValueError: You are trying to merge on datetime64[us] and str columns for key 'tanggal'. If you wish to proceed you should use pd.concat
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Kunci `tanggal` di transaksi sudah datetime karena `parse_dates`, sedangkan di cuaca masih teks. Bagi pandas, `2026-01-01` sebagai tanggal dan `"2026-01-01"` sebagai teks adalah dua hal berbeda, dan `merge` menolak memasangkannya. Saran di akhir pesan, `pd.concat`, untuk keperluan lain dan bukan perbaikannya, pelajaran yang sama dengan sub-bab 1.6. Perbaikannya, samakan jenis kuncinya.',
      ),
      code(
        'python',
        `
        cuaca = pd.read_csv("cuaca.csv", parse_dates=["tanggal"])
        dengan_cuaca = df.merge(cuaca, left_on=["tanggal", "cabang"], right_on=["tanggal", "kota"], how="left", validate="many_to_one")
        dengan_cuaca.shape, dengan_cuaca["hujan_mm"].isna().sum()
        `,
      ),
      code('text', `((27108, 15), np.int64(0))`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tetap 27.108 baris, dan tidak ada satu pun `hujan_mm` yang kosong, sehingga setiap transaksi menemukan cuaca kotanya di hari itu. `validate` lolos, karena setiap pasangan tanggal dan kota muncul sekali di cuaca.',
      ),

      h2('6. Baris yang berlipat'),
      p('Sebelum menemukan bentuk yang benar, Dimas sempat menggabungkan dengan tanggal saja.'),
      code(
        'python',
        `
        berlipat = df.merge(cuaca, on="tanggal", how="left")
        berlipat.shape, len(df) * 3, berlipat["total"].sum() / df["total"].sum()
        `,
      ),
      code('text', `((81324, 15), 81324, np.float64(3.0))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Tidak ada error, dan tabelnya kini tiga kali lebih panjang, 81.324 baris. Cuaca punya tiga baris untuk setiap tanggal, satu per kota, sehingga setiap transaksi dipasangkan dengan ketiganya. Omzet ikut menjadi tiga kali lipat. Inilah kesalahan penggabungan yang paling mahal, karena hasilnya terlihat seperti tabel biasa dengan kolom yang benar, hanya angkanya yang salah.',
      ),
      code('python', `df.merge(cuaca, on="tanggal", how="left", validate="many_to_one")`),
      code(
        'text',
        `
        MergeError: Merge keys are not unique in right dataset; not a many-to-one merge
        Duplicates in right:
            tanggal
        2026-01-01
        2026-01-01
        2026-01-02
        2026-01-02
        2026-01-03 ...
        `,
        { caption: 'Akhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Dengan `validate`, kesalahan yang sama berhenti dengan error, dan pesannya menampilkan contoh tanggal yang berulang di tabel kanan. Inilah alasan `validate` ditulis di bagian 2 dan 5, walau saat itu tidak terlihat ada gunanya. Ia tidak mengubah hasil penggabungan yang benar, dan mengubah penggabungan yang salah menjadi error.',
      ),

      h2('7. Kolom bernama sama dan akhiran _x _y'),
      p(
        'Penggabungan terakhir dengan [produk.csv](/data/kopi-pagi/produk.csv). Kedua tabel punya kolom `menu`, `kategori`, dan `harga`, dan hanya `kode` yang menjadi kunci.',
      ),
      code(
        'python',
        `
        produk = pd.read_csv("produk.csv")
        df.merge(produk, on="kode").columns.tolist()
        `,
      ),
      code(
        'text',
        `
        ['no_struk',
         'tanggal',
         'jam',
         'cabang',
         'kode',
         'menu_x',
         'kategori_x',
         'jumlah',
         'harga_x',
         'metode_bayar',
         'id_member',
         'total',
         'menu_y',
         'kategori_y',
         'harga_y']
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kolom yang namanya sama diberi akhiran `_x` dan `_y`, dan `df["harga"]` tidak lagi ada. Kode berikutnya yang memakai `harga` akan gagal dengan `KeyError`, atau lebih buruk, seseorang memilih `harga_y` tanpa sadar bahwa itu harga dari daftar produk, bukan harga di struk. Ambil hanya kolom yang dibutuhkan dari tabel kanan, dan beri akhiran yang bermakna.',
      ),
      code(
        'python',
        `
        dp = df.merge(produk[["kode", "harga"]], on="kode", suffixes=("", "_daftar"))
        beda = dp[dp["harga"] != dp["harga_daftar"]]
        len(beda), beda["kode"].unique(), beda["tanggal"].max()
        `,
      ),
      code(
        'text',
        `
        (2660,
         <StringArray>
         ['KP-01']
         Length: 1, dtype: str,
         Timestamp('2026-03-31 00:00:00'))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Dengan `suffixes=("", "_daftar")`, harga di struk tetap bernama `harga`, dan harga dari daftar produk menjadi `harga_daftar`. Hanya 2.660 baris yang harganya berbeda, semuanya kopi susu, dan yang terakhir tanggal 31 Maret. Penjelasannya sama dengan sub-bab 1.4. Daftar produk menyimpan harga terbaru, 18.000, sedangkan sebelum 1 April kopi susu dijual 17.000. Penggabungan ini sekaligus membuktikan bahwa tidak ada harga lain yang menyimpang dari daftar di enam bulan data.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan `dengan_cuaca`, jawab pertanyaan Bu Rina tentang hujan. Ringkas dulu ke satu baris per tanggal dan cabang, lalu bandingkan rata-rata struk per hari saat hujan lebat, di atas 20 milimeter, dan saat tidak. Tebak dulu, berapa besar pengaruhnya?',
      ),
      code(
        'python',
        `
        harian = dengan_cuaca.groupby(["tanggal", "cabang"]).agg(struk=("no_struk", "nunique"), hujan_mm=("hujan_mm", "first")).reset_index()
        harian["lebat"] = harian["hujan_mm"] > 20
        harian.groupby(["cabang", "lebat"])["struk"].mean().round(1)
        `,
      ),
      code(
        'text',
        `
        cabang   lebat
        Bandung  False    39.5
                 True     33.1
        Bogor    False    35.0
                 True     27.7
        Depok    False    28.1
                 True     23.1
        Name: struk, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Di ketiga cabang, hari hujan lebat rata-rata punya lebih sedikit struk. `first` mengambil nilai hujan pertama di setiap kelompok, dan aman di sini karena semua baris satu tanggal dan satu cabang punya hujan yang sama. Tetapi jangan buru-buru menyimpulkan hujan penyebabnya. `(cuaca["hujan_mm"] > 20).groupby(cuaca["tanggal"].dt.month).sum()` memperlihatkan hari hujan lebat di ketiga kota berjumlah 16, 17, dan 16 di Januari sampai Maret, dan hanya 9, 9, dan 7 di April sampai Juni. Sub-bab 2.3 memperlihatkan bulan-bulan awal itu memang lebih sepi karena alasan lain. Memisahkan pengaruh hujan dari pengaruh bulan adalah pekerjaan bab statistika.',
      ),

      h2('Rangkuman'),
      ul(
        'Periksa grain tabel kanan sebelum menggabungkan, misalnya dengan `is_unique` pada kuncinya.',
        'Tulis `how` setiap kali. Bawaannya `inner`, yang membuang baris tanpa pasangan.',
        '`indicator=True` menjelaskan asal setiap baris, dan `validate` menghentikan penggabungan yang kuncinya tidak sesuai dugaan.',
        'Left join dengan kunci kanan yang unik tidak mengubah banyaknya baris. Bandingkan `shape` sebelum dan sesudah.',
        'Kunci harus sama jenisnya. Tanggal sebagai datetime dan tanggal sebagai teks tidak bisa dipasangkan.',
        'Kunci yang tidak lengkap melipatgandakan baris dan semua total, tanpa error.',
        'Ambil hanya kolom yang dibutuhkan dari tabel kanan, dan beri `suffixes` yang bermakna.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Temuan bahwa 202 dari 285 member pernah berbelanja di cabang lain mengubah rencana Bu Rina. Program member yang semula akan dibuat terpisah per cabang dijadikan satu program untuk ketiga cabang. Dimas menulis satu fungsi kecil untuk setiap penggabungan yang ia pakai setiap bulan, dengan `how`, `validate`, dan pemeriksaan `shape` di dalamnya, sehingga orang lain yang memakainya tidak perlu mengingat ketiganya.',
      ),
      steps(
        {
          title: 'Kenali kunci di kedua tabel',
          body: 'Nama kolomnya, jenisnya, dan apakah unik. `is_unique` untuk kunci satu kolom, `duplicated(subset=...)` untuk kunci beberapa kolom.',
        },
        {
          title: 'Samakan jenis kunci',
          body: 'Tanggal dengan tanggal, teks dengan teks, dan ejaan yang sama seperti di sub-bab 1.5.',
        },
        {
          title: 'Gabungkan dengan how, validate, dan indicator',
          body: '`how` sesuai pertanyaan, `validate` sesuai grain, `indicator` untuk melihat yang tidak berpasangan.',
        },
        {
          title: 'Periksa banyaknya baris dan total',
          body: 'Left join dengan kunci kanan unik tidak mengubah `shape`. Total uang juga tidak boleh berubah.',
        },
        {
          title: 'Lihat baris yang tidak berpasangan',
          body: '`_merge` bernilai `left_only` bisa berarti data yang memang tidak punya pasangan, atau ejaan kunci yang berbeda.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `df.merge(pelanggan, on="id_membr", how="left")`),
      code(
        'text',
        `
        KeyError: 'id_membr'
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Nama kunci salah ketik. `on` mencari kolom itu di kedua tabel, jadi pastikan namanya ada di keduanya. Bila namanya berbeda di kedua tabel, pakai `left_on` dan `right_on`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`KeyError: 'id_membr'`",
            'Nama kunci salah ketik atau tidak ada di salah satu tabel',
            'Periksa `columns` kedua tabel',
          ],
          [
            '`ValueError: You are trying to merge on datetime64[us] and str columns`',
            'Jenis kunci berbeda',
            '`parse_dates` di kedua tabel',
          ],
          [
            '`MergeError: Merge keys are not unique in right dataset`',
            'Kunci kanan berulang, biasanya kunci belum lengkap',
            'Tambahkan kolom kunci yang kurang',
          ],
          [
            'Tidak ada error, baris dan total berlipat',
            'Kunci tidak lengkap tanpa `validate`',
            'Tulis `validate` dan periksa `shape`',
          ],
          [
            'Tidak ada error, baris berkurang',
            '`how` tidak ditulis, bawaannya `inner`',
            '`how="left"` bila semua baris kiri harus tetap ada',
          ],
          [
            "`KeyError: 'harga'` setelah merge",
            'Kolom bernama sama mendapat akhiran `_x` dan `_y`',
            'Pilih kolom kanan seperlunya, beri `suffixes`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            '`merge` tanpa `how`',
            'Hasilnya keluar tanpa error',
            'Inner join membuang 21.027 transaksi bukan member',
          ],
          [
            'Menggabungkan cuaca dengan tanggal saja',
            'Tanggal terasa sudah cukup sebagai kunci',
            'Setiap transaksi mendapat tiga kota, baris dan omzet menjadi tiga kali',
          ],
          [
            'Tidak menulis `validate`',
            'Penggabungannya sudah benar',
            'Penggabungan yang salah berikutnya tidak berhenti',
          ],
          [
            'Menggabungkan seluruh kolom tabel kanan',
            'Lebih lengkap',
            'Kolom bernama sama menjadi `_x` dan `_y`',
          ],
          [
            'Menyimpulkan hujan membuat sepi dari satu perbandingan',
            'Angkanya berbeda jelas',
            'Hujan lebat lebih sering di bulan yang memang lebih sepi',
          ],
        ],
      ),
      callout(
        'tip',
        'Hitung baris sebelum dan sesudah',
        'Satu baris `len(df), len(hasil)` setelah setiap `merge` menangkap hampir semua kesalahan di sub-bab ini. Inner join yang tidak disengaja membuat angka kedua lebih kecil, dan kunci yang tidak lengkap membuatnya lebih besar.',
      ),

      references(
        {
          label: 'pandas.DataFrame.merge',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html',
          source: 'pandas',
          note: 'Argumen how, validate, indicator, dan suffixes',
        },
        {
          label: 'Merge, join, concatenate and compare',
          href: 'https://pandas.pydata.org/docs/user_guide/merging.html',
          source: 'pandas',
        },
        {
          label: 'pandas.errors.MergeError',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.errors.MergeError.html',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'concat-dan-melt',
    'concat, melt, dan Bentuk Tabel',
    12,
    'Menumpuk tabel dengan concat, index ganda dari sumber terpisah dan ignore_index, kolom yang namanya tidak sama, concat ke samping untuk membandingkan dua periode, lalu mengubah tabel lebar menjadi panjang dengan melt dan kembali dengan pivot.',
    [
      p(
        'Kopi Pagi menutup kuartal kedua, dan Bu Rina ingin tahu seberapa besar setiap cabang tumbuh dibanding kuartal pertama. Di banyak usaha, data seperti ini datang sebagai beberapa file terpisah, satu per bulan atau satu per kuartal, seperti ekspor Depok bulan Maret di bab sebelumnya. Sebelum dianalisis, file-file itu harus ditumpuk menjadi satu tabel.',
      ),
      p(
        'Setelah ditumpuk dan diringkas, muncul pertanyaan bentuk. Tabel omzet per bulan dan cabang dari sub-bab 2.3 enak dibaca, tetapi kurang praktis untuk dihitung lebih lanjut dan untuk banyak alat grafik. Sub-bab ini memperkenalkan `concat` untuk menumpuk, dan `melt` serta `pivot` untuk berpindah antara dua bentuk tabel.',
      ),

      terms(
        {
          term: 'concat',
          meaning:
            'Fungsi pandas untuk menumpuk beberapa DataFrame atau Series, ditulis `pd.concat([a, b])` dengan list. Bawaannya ke bawah, baris b di bawah baris a. Dengan `axis=1`, ke samping.',
        },
        {
          term: 'ignore_index',
          meaning:
            'Argumen `concat` yang membuang index lama dan memberi nomor baru 0 sampai akhir, sama dengan argumen bernama sama di `drop_duplicates` sub-bab 1.3.',
        },
        {
          term: 'keys',
          meaning:
            'Argumen `concat` yang memberi nama untuk setiap bagian yang ditumpuk. Saat menumpuk ke samping, nama-nama itu menjadi nama kolom.',
        },
        {
          term: 'tabel lebar dan tabel panjang',
          meaning:
            'Dua bentuk untuk data yang sama. Tabel lebar menyimpan satu kelompok sebagai kolom, misalnya satu kolom per cabang. Tabel panjang menyimpan kelompok itu sebagai nilai di satu kolom, sehingga satu baris berisi satu pengamatan, misalnya bulan, cabang, dan omzet. Istilah Inggrisnya wide dan long.',
        },
        {
          term: 'melt',
          meaning:
            'Method yang mengubah tabel lebar menjadi panjang. `id_vars` adalah kolom yang dipertahankan, `var_name` nama kolom baru untuk nama-nama kolom lama, dan `value_name` nama kolom baru untuk isinya.',
        },
      ),

      h2('1. Menumpuk dua kuartal'),
      p(
        'Untuk latihan, dua kuartal dibuat dari `transaksi.csv` dengan saringan tanggal, lalu ditumpuk kembali. Hasilnya bisa dibandingkan dengan tabel asli, sehingga setiap langkah bisa dibuktikan.',
      ),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        q1 = df[df["tanggal"] < "2026-04-01"]
        q2 = df[df["tanggal"] >= "2026-04-01"]
        len(q1), len(q2), len(q1) + len(q2) == len(df)
        `,
      ),
      code('text', `(11865, 15243, True)`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      }),
      code(
        'python',
        `
        semua = pd.concat([q1, q2], ignore_index=True)
        semua.shape, semua.index.is_unique, semua["total"].sum() == df["total"].sum()
        `,
      ),
      code('text', `((27108, 12), True, np.True_)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Kuartal kedua punya lebih banyak baris dari kuartal pertama, 15.243 dibanding 11.865, sesuai tren naik di sub-bab 2.3. `pd.concat` menerima list berisi tabel yang akan ditumpuk, dan hasilnya kembali 27.108 baris dengan omzet yang sama persis. Dua pemeriksaan itu, banyaknya baris dan total, sama dengan pemeriksaan setelah `merge`.',
      ),

      h2('2. Index ganda dari sumber terpisah'),
      p(
        'Di dunia nyata, kedua kuartal dibaca dari dua file, dan setiap file yang dibaca `read_csv` diberi index mulai dari 0. Keadaan itu bisa ditiru dengan `reset_index(drop=True)` pada setiap potongan.',
      ),
      code(
        'python',
        `
        q1 = df[df["tanggal"] < "2026-04-01"].reset_index(drop=True)
        q2 = df[df["tanggal"] >= "2026-04-01"].reset_index(drop=True)
        gabung = pd.concat([q1, q2])
        gabung.index.is_unique, len(gabung.loc[0]), gabung.loc[0, ["no_struk", "tanggal"]]
        `,
      ),
      code(
        'text',
        `
        (False,
         2,
            no_struk    tanggal
         0         1 2026-01-01
         0      7895 2026-04-01)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tanpa `ignore_index`, `concat` mempertahankan index masing-masing, sehingga label 0 kini milik dua baris, struk 1 dari Januari dan struk 7895 dari April. `gabung.loc[0]` mengembalikan keduanya, dan kode yang mengira `loc[0]` adalah satu baris akan berperilaku aneh tanpa error. Untuk menumpuk file yang dibaca terpisah, tulis `ignore_index=True`, seperti di bagian 1.',
      ),

      h2('3. Nama kolom yang tidak sama'),
      p(
        'Ekspor dari dua sistem kasir kadang memberi nama berbeda untuk kolom yang sama. Bayangkan kuartal kedua menulis `qty` alih-alih `jumlah`.',
      ),
      code(
        'python',
        `
        salah = pd.concat([q1, q2.rename(columns={"jumlah": "qty"})], ignore_index=True)
        salah.shape, salah[["jumlah", "qty"]].isna().sum()
        `,
      ),
      code(
        'text',
        `
        ((27108, 13),
         jumlah    15243
         qty       11865
         dtype: int64)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`concat` mencocokkan kolom berdasarkan nama, bukan posisi. Kolom yang hanya ada di salah satu tabel tetap dibuat, dan diisi kosong untuk baris dari tabel lain. Hasilnya 13 kolom, bukan 12. Kolom `jumlah` kosong di 15.243 baris kuartal kedua, dan `qty` kosong di 11.865 baris kuartal pertama. Tidak ada error, dan `sum` di sub-bab 1.2 akan diam-diam melewati semua nilai kosong itu. Samakan nama kolom sebelum menumpuk, lalu bandingkan `shape` dengan dugaanmu.',
      ),

      h2('4. Menumpuk ke samping untuk membandingkan'),
      code(
        'python',
        `
        omzet_q1 = q1.groupby("cabang")["total"].sum()
        omzet_q2 = q2.groupby("cabang")["total"].sum()
        banding = pd.concat([omzet_q1, omzet_q2], axis=1, keys=["Q1", "Q2"])
        banding["naik"] = (banding["Q2"] / banding["Q1"] - 1).round(3)
        banding
        `,
      ),
      code(
        'text',
        `
                       Q1         Q2   naik
        cabang
        Bandung  90838000  123564000  0.360
        Bogor    83611000  106933000  0.279
        Depok    66935000   83959000  0.254
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Dengan `axis=1`, kedua Series diletakkan berdampingan, dan baris dipasangkan berdasarkan label index, Bandung dengan Bandung. `keys` memberi nama kolomnya. Kolom `naik` adalah pertumbuhan, kuartal kedua dibagi kuartal pertama dikurangi satu. Bandung tumbuh 36 persen, Bogor 27,9 persen, dan Depok 25,4 persen. Inilah jawaban untuk Bu Rina, dan sekaligus temuan baru. Cabang terbesar juga tumbuh paling cepat.',
      ),

      h2('5. Tabel lebar dan tabel panjang'),
      code(
        'python',
        `
        lebar = df.pivot_table(index=df["tanggal"].dt.month.rename("bulan"), columns="cabang", values="total", aggfunc="sum")
        panjang = lebar.reset_index().melt(id_vars="bulan", var_name="cabang", value_name="omzet")
        panjang.shape, panjang.head(4)
        `,
      ),
      code(
        'text',
        `
        ((18, 3),
            bulan   cabang     omzet
         0      1  Bandung  29864000
         1      2  Bandung  28708000
         2      3  Bandung  32266000
         3      4  Bandung  38289000)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`lebar` adalah tabel dari sub-bab 2.3, enam bulan di baris dan tiga cabang di kolom. `.rename("bulan")` memberi nama `bulan` pada Series bulan yang dipakai sebagai index. `reset_index()` memindahkan bulan menjadi kolom biasa, lalu `melt` mempertahankan kolom `bulan` dan memutar ketiga kolom cabang menjadi baris. Hasilnya 18 baris, enam bulan kali tiga cabang, dan setiap baris berisi satu pengamatan lengkap, bulan berapa, cabang apa, dan berapa omzetnya.',
      ),
      p(
        'Bentuk panjang inilah yang cocok untuk `groupby`. `panjang.groupby("cabang")["omzet"].agg(["min", "max"])` menghasilkan omzet bulanan terkecil dan terbesar setiap cabang dalam satu baris, misalnya Bandung 28.708.000 dan 43.960.000. Di bentuk lebar, pertanyaan yang sama butuh satu perintah per kolom, dan cabang keempat berarti menulis perintah keempat. Di bentuk panjang, cabang keempat hanyalah nilai baru di kolom `cabang`. Banyak alat grafik juga meminta data dalam bentuk panjang, dan bab berikutnya memakai keduanya.',
      ),

      h2('6. Kembali ke tabel lebar dengan pivot'),
      code(
        'python',
        `
        kembali = panjang.pivot(index="bulan", columns="cabang", values="omzet")
        (kembali == lebar).all().all(), kembali.shape
        `,
      ),
      code('text', `(np.True_, (6, 3))`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`pivot` membalik `melt`, dan setiap sel hasilnya sama dengan tabel lebar semula. Di sub-bab 2.3, `pivot` menolak data transaksi karena pasangan cabang dan kategori berulang ribuan kali. Di sini setiap pasangan bulan dan cabang muncul tepat sekali, sehingga `pivot` hanya perlu memindahkan nilai. `.all().all()` memeriksa semua kolom lalu semua hasil kolom, sehingga satu sel yang berbeda saja sudah membuatnya `False`.',
      ),

      h2('Coba sendiri'),
      p(
        'Kembali ke bagian 1, sebelum `ignore_index` ditulis. Tebak dulu, apakah index hasil `pd.concat([q1, q2])` unik bila `q1` dan `q2` adalah saringan langsung dari `df`, tanpa `reset_index`?',
      ),
      code('text', `((27108, 12), True)`, {
        caption: 'Keluaran asli dari kernel Jupyter untuk semua.shape, semua.index.is_unique',
      }),
      p(
        'Unik. Saringan mempertahankan label baris asli dari `df`, sehingga label kuartal pertama dan kedua tidak pernah bertabrakan. Index ganda di bagian 2 muncul karena setiap potongan diberi nomor sendiri, seperti file yang dibaca terpisah. Karena kamu tidak selalu tahu asal sebuah tabel, menulis `ignore_index=True` saat menumpuk adalah kebiasaan yang aman.',
      ),

      h2('Rangkuman'),
      ul(
        '`pd.concat([a, b])` menumpuk tabel ke bawah. Periksa banyaknya baris dan total sesudahnya.',
        'Tabel yang dibaca terpisah punya index mulai dari 0 masing-masing. `ignore_index=True` mencegah label yang bertabrakan.',
        '`concat` mencocokkan kolom berdasarkan nama. Nama yang berbeda menghasilkan kolom tambahan berisi nilai kosong, tanpa error.',
        '`axis=1` dengan `keys` meletakkan Series berdampingan, cocok untuk membandingkan dua periode.',
        'Tabel lebar enak dibaca, tabel panjang enak diolah. `melt` mengubah lebar menjadi panjang, dan `pivot` sebaliknya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Mulai bulan berikutnya, setiap cabang mengirim ekspor bulanannya sendiri, dan Dimas menumpuknya dengan satu `concat`. Sebelum menumpuk, ia memeriksa satu hal yang pernah membuatnya kehilangan setengah hari. Ekspor Bogor dari mesin kasir baru menulis kolom `qty`, sedangkan dua cabang lain `jumlah`. Pemeriksaannya sederhana, semua tabel harus punya daftar kolom yang sama persis.',
      ),
      steps(
        {
          title: 'Samakan nama kolom',
          body: 'Bandingkan `columns` setiap tabel. Ganti nama yang berbeda dengan `rename` sebelum menumpuk.',
        },
        {
          title: 'Tumpuk dengan ignore_index',
          body: '`pd.concat(daftar_tabel, ignore_index=True)`.',
        },
        {
          title: 'Periksa baris, kolom, dan total',
          body: 'Banyaknya baris sama dengan jumlah semua tabel, banyaknya kolom tidak bertambah, dan total uang sama.',
        },
        {
          title: 'Ringkas di bentuk panjang',
          body: '`groupby` bekerja paling baik ketika setiap baris adalah satu pengamatan.',
        },
        {
          title: 'Ubah ke bentuk lebar untuk laporan',
          body: '`pivot` atau `pivot_table` di langkah terakhir, saat tabel akan dibaca manusia.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `pd.concat(q1, q2)`),
      code(
        'text',
        `
        TypeError: concat() takes 1 positional argument but 2 were given
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        '`concat` menerima satu argumen berupa list tabel, bukan beberapa tabel terpisah. Perbaikannya kurung siku, `pd.concat([q1, q2])`.',
      ),
      code('python', `lebar.reset_index().melt(id_vars="Bulan")`),
      code(
        'text',
        `
        KeyError: "The following id_vars or value_vars are not present in the DataFrame: ['Bulan']"
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`TypeError: concat() takes 1 positional argument but 2 were given`',
            'Tabel tidak dimasukkan ke list',
            '`pd.concat([q1, q2])`',
          ],
          [
            '`KeyError: "The following id_vars or value_vars are not present ..."`',
            'Nama kolom di `id_vars` salah ketik',
            'Salin dari `columns`',
          ],
          [
            'Tidak ada error, `loc[0]` mengembalikan dua baris',
            'Index ganda setelah `concat`',
            '`ignore_index=True`',
          ],
          [
            'Tidak ada error, kolom bertambah dan berisi nilai kosong',
            'Nama kolom berbeda di tabel yang ditumpuk',
            '`rename` sebelum `concat`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menumpuk file terpisah tanpa `ignore_index`',
            'Baris tertumpuk dengan benar',
            'Label index bertabrakan, dan `loc` mengembalikan lebih dari satu baris',
          ],
          [
            'Tidak memeriksa daftar kolom sebelum menumpuk',
            'Isi kolomnya sama',
            'Kolom bernama beda menjadi dua kolom yang setengah kosong',
          ],
          [
            'Memakai `concat` untuk menambah keterangan dari tabel lain',
            'Keduanya menyatukan tabel',
            '`concat` menumpuk, sedangkan menambah keterangan berdasarkan kunci adalah pekerjaan `merge`',
          ],
          [
            'Menyimpan hasil kerja dalam bentuk lebar',
            'Bentuk itu yang ditampilkan di laporan',
            'Setiap pertanyaan baru butuh satu perintah per kolom',
          ],
        ],
      ),
      callout(
        'tip',
        'Satu baris, satu pengamatan',
        'Saat ragu bentuk mana yang dipakai untuk mengolah, tanyakan apa yang diamati dalam satu baris. Bila jawabannya satu bulan untuk tiga cabang sekaligus, tabelnya lebar. Bila satu bulan untuk satu cabang, tabelnya panjang, dan bentuk itu biasanya yang paling mudah diolah.',
      ),

      references(
        {
          label: 'pandas.concat',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.concat.html',
          source: 'pandas',
          note: 'Argumen axis, keys, dan ignore_index',
        },
        {
          label: 'pandas.DataFrame.melt',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.melt.html',
          source: 'pandas',
        },
        {
          label: 'Reshaping, melt and wide_to_long',
          href: 'https://pandas.pydata.org/docs/user_guide/reshaping.html#melt-and-wide-to-long',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'data-waktu',
    'Data Waktu',
    16,
    'Meringkas transaksi per hari, minggu, dan bulan dengan resample, minggu pertama dan terakhir yang tidak penuh, kode frekuensi ME yang menggantikan M di pandas 3, moving average dengan rolling, lalu menemukan efek hari gajian dan kenaikan harga kopi susu.',
    [
      p(
        'Grafik tren adalah hal pertama yang diminta pemilik usaha mana pun, dan Bu Rina tidak berbeda. Apakah Kopi Pagi tumbuh? Apakah ada hari-hari tertentu dalam sebulan yang lebih ramai? Apakah kenaikan harga kopi susu di bulan April membuat pelanggan beralih? Ketiganya pertanyaan tentang waktu, dan semuanya dimulai dari meringkas 27.108 transaksi menjadi satu angka per hari, per minggu, atau per bulan.',
      ),
      p(
        'Dengan `groupby` dari sub-bab 2.1, meringkas per tanggal sudah bisa. Meringkas per minggu atau per bulan juga bisa, dengan kolom bantu seperti `bulan` di sub-bab 2.3. pandas punya alat yang lebih luwes untuk data waktu, `resample`, dan alat untuk menghaluskan data harian yang naik turun, `rolling`. Sub-bab ini memakai keduanya, dan memperlihatkan dua jebakan yang khas data waktu, periode yang tidak penuh dan kode frekuensi yang sudah berubah.',
      ),

      terms(
        {
          term: 'deret waktu',
          meaning:
            'Data yang diamati berurutan menurut waktu, misalnya omzet per hari, istilah Inggrisnya time series. Urutannya bermakna, sehingga hari ini bisa dibandingkan dengan kemarin atau dengan minggu lalu.',
        },
        {
          term: 'DatetimeIndex',
          meaning:
            'Index berisi tanggal. `resample` dan `rolling` berbasis waktu membutuhkannya, sehingga kolom tanggal biasanya dipindah menjadi index dengan `set_index("tanggal")` lebih dulu.',
        },
        {
          term: 'resample',
          meaning:
            'Method untuk meringkas deret waktu ke periode lain, misalnya `resample("W").sum()` untuk total per minggu. Mirip `groupby` dengan kunci berupa periode waktu, termasuk periode yang tidak punya data sama sekali.',
        },
        {
          term: 'kode frekuensi',
          meaning:
            'Teks pendek yang menyebut panjang periode, misalnya `"D"` untuk hari, `"W"` untuk minggu yang berakhir hari Minggu, dan `"ME"` untuk akhir bulan. Dokumentasi pandas menyebutnya offset alias.',
        },
        {
          term: 'rolling',
          meaning:
            'Method untuk menghitung sesuatu di window yang bergeser, misalnya rata-rata tujuh hari terakhir yang dihitung ulang setiap hari. Hasilnya disebut moving average, rata-rata yang ikut bergeser bersama hari.',
        },
      ),

      h2('1. Dari transaksi ke omzet harian'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        harian = df.set_index("tanggal")["total"].resample("D").sum()
        len(harian), harian.head(3)
        `,
      ),
      code(
        'text',
        `
        (181,
         tanggal
         2026-01-01    2314000
         2026-01-02    2968000
         2026-01-03    2704000
         Freq: D, Name: total, dtype: int64)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        '`set_index("tanggal")` menjadikan tanggal sebagai index, lalu `resample("D")` mengelompokkan per hari dan `sum` menjumlahkannya. Hasilnya 181 hari, Januari sampai Juni, sama dengan `harian` dari `groupby("tanggal")` di sub-bab 2.2. Bedanya ada di baris `Freq: D`. Index hasil `resample` tahu bahwa jaraknya satu hari, dan seandainya ada hari tanpa transaksi, `resample` tetap membuat barisnya dengan omzet 0, sedangkan `groupby` melewatinya. Kopi Pagi buka setiap hari, sehingga keduanya sama di data ini.',
      ),

      h2('2. Per minggu, dan minggu yang tidak penuh'),
      code(
        'python',
        `
        mingguan = harian.resample("W").agg(["sum", "size"])
        len(mingguan), mingguan.head(2), mingguan.tail(2)
        `,
      ),
      code(
        'text',
        `
        (27,
                          sum  size
         tanggal
         2026-01-04  10751000     4
         2026-01-11  16856000     7,
                          sum  size
         tanggal
         2026-06-28  25511000     7
         2026-07-05   5348000     2)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`"W"` berarti minggu yang berakhir hari Minggu, dan labelnya adalah tanggal hari Minggu itu. Minggu pertama berlabel 4 Januari, tetapi `size` memperlihatkan hanya 4 hari, karena data dimulai Kamis 1 Januari. Minggu terakhir berlabel 5 Juli, tanggal yang tidak ada di data sama sekali, dan hanya berisi 2 hari, 29 dan 30 Juni. Omzetnya 5,3 juta, seperlima minggu sebelumnya.',
      ),
      p(
        'Seandainya minggu-minggu ini digambar sebagai grafik garis, ujung kanannya terjun tajam, dan siapa pun yang melihatnya akan mengira Kopi Pagi mengalami minggu terburuk di akhir Juni. Padahal minggu itu belum selesai. Saring minggu yang penuh dengan `mingguan[mingguan["size"] == 7]`, dan tersisa 25 minggu, dari 16.856.000 di minggu pertama yang penuh sampai 25.511.000 di minggu terakhir yang penuh. Pertumbuhannya sekitar setengah dalam enam bulan.',
      ),

      h2('3. Per bulan, dan kode frekuensi yang berubah'),
      code('python', `df.set_index("tanggal")["total"].resample("ME").sum()`),
      code(
        'text',
        `
        tanggal
        2026-01-31     78309000
        2026-02-28     73824000
        2026-03-31     89251000
        2026-04-30    101290000
        2026-05-31    110583000
        2026-06-30    102583000
        Freq: ME, Name: total, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`"ME"` berarti month end, akhir bulan, dan label setiap bulan adalah tanggal terakhirnya. Angkanya sama dengan jumlah ketiga cabang di tabel bulanan sub-bab 2.3. Februari terendah, sebagian karena hanya 28 hari, dan Mei tertinggi.',
      ),
      code('python', `df.set_index("tanggal")["total"].resample("M").sum()`),
      code(
        'text',
        `
        ValueError: Invalid frequency: M. Failed to parse with error message: ValueError("'M' is no longer supported for offsets. Please use 'ME' instead.")
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Banyak tutorial menulis `resample("M")`. Di pandas 3.1.0, kode itu ditolak, dan pesannya langsung menyebut penggantinya, `"ME"`. Ini salah satu perbedaan yang paling sering ditemui pembaca tutorial lama. Daftar lengkap kode frekuensi yang berlaku ada di bagian offset aliases panduan pengguna pandas.',
      ),

      h2('4. Moving average'),
      p(
        'Omzet harian naik turun mengikuti hari dalam seminggu, sehingga tren sulit dilihat dari angka harian. Rata-rata tujuh hari terakhir menghaluskan naik turun itu, karena setiap window tujuh hari berisi tepat satu Senin, satu Selasa, sampai satu Minggu.',
      ),
      code(
        'python',
        `
        rata7 = harian.rolling(7).mean()
        pd.DataFrame({"harian": harian, "rata7": rata7.round()}).head(8)
        `,
      ),
      code(
        'text',
        `
                     harian      rata7
        tanggal
        2026-01-01  2314000        NaN
        2026-01-02  2968000        NaN
        2026-01-03  2704000        NaN
        2026-01-04  2765000        NaN
        2026-01-05  1921000        NaN
        2026-01-06  1809000        NaN
        2026-01-07  1782000  2323286.0
        2026-01-08  2801000  2392857.0
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Enam baris pertama kosong, karena belum ada tujuh hari untuk dirata-rata. Baris ketujuh, 7 Januari, adalah rata-rata 1 sampai 7 Januari, dan baris kedelapan rata-rata 2 sampai 8 Januari. Window-nya bergeser satu hari setiap baris. `rata7.iloc[[6, 90, 180]].round()` menghasilkan 2.323.286 di awal Januari, 3.220.286 di 1 April, dan 3.642.143 di 30 Juni. Dari moving average, pertumbuhan Kopi Pagi terlihat jelas tanpa gangguan akhir pekan.',
      ),

      h2('5. Hari gajian'),
      p(
        'Kepala cabang Bandung bilang tokonya selalu ramai menjelang dan sesudah gajian. Dimas menguji klaim itu dengan menandai tanggal 25 sampai akhir bulan dan tanggal 1 sampai 2.',
      ),
      code(
        'python',
        `
        gajian = (harian.index.day >= 25) | (harian.index.day <= 2)
        harian.groupby(gajian).agg(["mean", "count"]).round()
        `,
      ),
      code(
        'text',
        `
                    mean  count
        False  2982606.0    132
        True   3308898.0     49
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`harian.index.day` adalah tanggal dalam bulan dari index, dan dua syaratnya digabung dengan `|`, atau, dari sub-bab 4.4 kategori Python untuk Data. Hasilnya mask boolean yang langsung dipakai sebagai kunci `groupby`. Di 49 hari sekitar gajian, rata-rata omzet sehari 3.308.898, sekitar 11 persen di atas 132 hari lainnya. Klaim kepala cabang didukung data, walau bab statistika akan memeriksa apakah selisih sebesar itu bisa saja terjadi karena kebetulan.',
      ),

      h2('6. Sebelum dan sesudah kenaikan harga'),
      p(
        'Kopi susu naik dari 17.000 menjadi 18.000 pada 1 April. Bu Rina ingin tahu apakah pelanggan beralih ke menu lain. Pertanyaannya tentang porsi, bukan jumlah, karena Kopi Pagi tumbuh di periode sesudah April dan jumlah semua menu ikut naik.',
      ),
      code(
        'python',
        `
        df["periode"] = (df["tanggal"] >= "2026-04-01").map({False: "sebelum", True: "sesudah"})
        gelas = df.pivot_table(index="periode", columns="menu", values="jumlah", aggfunc="sum")
        (gelas["Kopi susu"] / gelas.sum(axis=1)).round(4)
        `,
      ),
      code(
        'text',
        `
        periode
        sebelum    0.2253
        sesudah    0.2106
        dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`map` dengan dict dari sub-bab 1.5 mengubah `True` dan `False` menjadi label yang terbaca. `gelas.sum(axis=1)` menjumlahkan ke samping, semua menu dalam satu periode. Sebelum kenaikan, kopi susu adalah 22,53 persen dari semua gelas dan potong yang terjual. Sesudahnya 21,06 persen. Porsinya turun sekitar satu setengah poin persen, sedangkan omzet keseluruhan tetap naik. Turunnya porsi ini cocok dengan dugaan sebagian pelanggan beralih, tetapi sebelum dilaporkan sebagai akibat kenaikan harga, perlu dipastikan tidak ada perubahan lain di bulan April, dan itu pertanyaan bab statistika.',
      ),

      h2('Coba sendiri'),
      p(
        'Omzet per minggu untuk setiap menu bisa dihitung dengan menggabungkan `groupby` dan `resample`. Tebak dulu bentuk hasilnya, lalu jalankan `df.set_index("tanggal").groupby("menu").resample("W")["jumlah"].sum().head(3)`.',
      ),
      code(
        'text',
        `
        menu       tanggal
        Americano  2026-01-04     72
                   2026-01-11    146
                   2026-01-18    126
        Name: jumlah, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Hasilnya Series dengan index dua tingkat, menu lalu minggu, seperti `groupby` dengan dua kunci di sub-bab 2.1. Angka 72 untuk minggu pertama lebih kecil karena minggu itu hanya 4 hari, jebakan yang sama dengan bagian 2. Coba ubah hasilnya menjadi tabel lebar dengan satu kolom per menu memakai `unstack("menu")`, bentuk yang di bab berikutnya bisa langsung digambar satu garis per menu.',
      ),

      h2('Rangkuman'),
      ul(
        '`resample` meringkas deret waktu ke periode lain dan butuh tanggal sebagai index. `set_index("tanggal")` lebih dulu.',
        '`"D"` hari, `"W"` minggu yang berakhir hari Minggu, `"ME"` akhir bulan. `"M"` sudah ditolak di pandas 3.',
        'Periode pertama dan terakhir sering tidak penuh. Hitung banyaknya hari per periode dengan `size`, dan saring sebelum membandingkan atau menggambar.',
        '`rolling(7).mean()` menghaluskan naik turun harian. Enam nilai pertamanya kosong.',
        'Mask boolean dari tanggal bisa langsung menjadi kunci `groupby`, misalnya hari gajian.',
        'Untuk dampak sebuah perubahan, bandingkan porsi, bukan jumlah, bila usahanya sedang tumbuh.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Laporan bulanan Dimas kini memuat satu tabel tren mingguan, hanya minggu yang penuh, ditambah moving average tujuh hari. Bulan pertama ia lupa menyaring minggu yang tidak penuh, dan Bu Rina menelepon dengan panik karena omzet minggu terakhir turun 80 persen. Sejak itu, setiap tabel tren di notebook Dimas punya kolom `size` di sebelah totalnya.',
      ),
      steps(
        {
          title: 'Jadikan tanggal index',
          body: '`set_index("tanggal")`, dengan tanggal yang sudah datetime dari `parse_dates`.',
        },
        {
          title: 'Ringkas dengan kode frekuensi yang benar',
          body: '`"D"`, `"W"`, atau `"ME"`. Periksa dokumentasi versi yang terpasang bila menyalin dari tutorial.',
        },
        {
          title: 'Hitung banyaknya hari setiap periode',
          body: '`agg(["sum", "size"])`, lalu buang periode yang tidak penuh sebelum membandingkan.',
        },
        {
          title: 'Haluskan untuk melihat tren',
          body: '`rolling(7).mean()` pada data harian.',
        },
        {
          title: 'Bandingkan porsi untuk pertanyaan sebelum dan sesudah',
          body: 'Dan catat perubahan lain di periode yang sama sebelum menyimpulkan sebab.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `df["total"].resample("D").sum()`),
      code(
        'text',
        `
        TypeError: Only valid with DatetimeIndex, TimedeltaIndex or PeriodIndex, but got an instance of 'RangeIndex'
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Index `df` masih nomor baris 0 sampai 27107, `RangeIndex`, dan `resample` tidak tahu tanggal mana yang harus dipakai. Pindahkan kolom tanggal menjadi index dengan `set_index("tanggal")`, seperti di bagian 1.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: Only valid with DatetimeIndex ... but got an instance of 'RangeIndex'`",
            'Tanggal belum menjadi index',
            '`set_index("tanggal")`',
          ],
          [
            '`ValueError: Invalid frequency: M`',
            'Kode frekuensi lama dari tutorial',
            '`"ME"` untuk akhir bulan',
          ],
          [
            'Tidak ada error, minggu terakhir turun tajam',
            'Minggu terakhir belum penuh',
            'Hitung `size`, saring periode yang penuh',
          ],
          [
            'Tidak ada error, enam nilai pertama moving average kosong',
            'Window tujuh hari belum terisi',
            'Wajar. Jangan diisi nol',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan minggu pertama dan terakhir begitu saja',
            'Labelnya minggu',
            'Minggu pertama 4 hari dan minggu terakhir 2 hari',
          ],
          [
            'Menyalin `resample("M")` dari tutorial',
            'Tutorialnya populer',
            'Ditolak di pandas 3, ganti `"ME"`',
          ],
          [
            'Menilai tren dari omzet harian',
            'Datanya paling rinci',
            'Naik turun akhir pekan menutupi tren. Pakai moving average',
          ],
          [
            'Membandingkan jumlah kopi susu sebelum dan sesudah kenaikan harga',
            'Pertanyaannya tentang kopi susu',
            'Semua menu tumbuh. Bandingkan porsinya',
          ],
          [
            'Menyimpulkan sebab dari satu perbandingan sebelum dan sesudah',
            'Waktunya cocok',
            'Perubahan lain di periode yang sama bisa menjadi penyebabnya',
          ],
        ],
      ),
      callout(
        'warning',
        'Label periode bukan isi periode',
        'Label `2026-07-05` pada minggu terakhir adalah tanggal yang tidak ada di data. Label hanya nama periodenya, bukan bukti bahwa periode itu terisi penuh. Setiap kali meringkas ke minggu atau bulan, lihat label pertama dan terakhir, dan cocokkan dengan tanggal pertama dan terakhir datamu.',
      ),

      references(
        {
          label: 'Time series, Resampling',
          href: 'https://pandas.pydata.org/docs/user_guide/timeseries.html#resampling',
          source: 'pandas',
        },
        {
          label: 'Time series, Offset aliases',
          href: 'https://pandas.pydata.org/docs/user_guide/timeseries.html#offset-aliases',
          source: 'pandas',
          note: 'Kode frekuensi D, W, dan ME',
        },
        {
          label: 'pandas.DataFrame.resample',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.resample.html',
          source: 'pandas',
        },
        {
          label: 'Windowing operations',
          href: 'https://pandas.pydata.org/docs/user_guide/window.html',
          source: 'pandas',
          note: 'rolling',
        },
      ),
    ],
  ),
  written(
    'cut-dan-kategori',
    'Mengelompokkan Angka dengan cut',
    14,
    'Mengubah angka menjadi kelompok dengan cut, batas kanan bawaan yang diam-diam membuang jam 7, qcut untuk kelompok sama besar dan kapan ia gagal, lalu dtype category berurutan untuk hari Senin sampai Minggu, menutup bab dengan tabel hari yang adil dan terurut.',
    [
      p(
        'Di sub-bab 4.5 kategori Python untuk Data, Dimas membuat label pagi, siang, dan sore dengan `np.where` bersarang dua tingkat. Bekerja, tetapi Bu Rina kini ingin empat kelompok, dengan pagi dibagi menjadi pagi buta dan pagi. Satu kelompok lagi berarti satu `np.where` lagi di dalam yang lain, dan kode itu mulai sulit dibaca.',
      ),
      p(
        'Masih ada janji dari sub-bab 2.1, urutan hari yang mengikuti abjad Inggris, Friday lebih dulu. Sub-bab ini menyelesaikan keduanya. `cut` mengubah angka menjadi kelompok berdasarkan batas, `qcut` membuat kelompok yang sama besar, dan dtype category menyimpan urutan yang bermakna, sehingga Senin selalu datang sebelum Selasa.',
      ),

      terms(
        {
          term: 'binning',
          meaning:
            'Mengubah angka menjadi beberapa kelompok rentang, misalnya jam menjadi pagi, siang, dan sore, atau belanja menjadi rendah sampai tinggi. Istilah Inggris yang dipakai dokumentasi pandas, dari kata bin, wadah.',
        },
        {
          term: 'cut',
          meaning:
            'Fungsi pandas untuk binning berdasarkan batas yang kamu tentukan, ditulis `pd.cut(nilai, bins=[...], labels=[...])`. Hasilnya dtype category.',
        },
        {
          term: 'interval',
          meaning:
            'Rentang di antara dua batas, ditulis seperti `(7.0, 11.0]`. Kurung biasa berarti batas itu tidak termasuk, kurung siku berarti termasuk. Jadi `(7.0, 11.0]` berisi angka di atas 7 sampai 11.',
        },
        {
          term: 'qcut',
          meaning:
            'Fungsi pandas untuk binning berdasarkan kuantil, sehingga setiap kelompok berisi kira-kira sama banyak nilai. `pd.qcut(nilai, 4)` membuat empat kelompok seperempat-seperempat.',
        },
        {
          term: 'kuantil',
          meaning:
            'Nilai yang membagi data terurut menjadi bagian sama besar. Kuartil dari `describe` di sub-bab 4.2 kategori Python untuk Data adalah kuantil yang membagi menjadi empat.',
        },
        {
          term: 'dtype category',
          meaning:
            'dtype pandas untuk kolom yang nilainya terbatas pada daftar kategori tertentu. Bila dibuat berurutan, dengan `ordered=True`, urutan daftar itu yang dipakai untuk mengurutkan dan membandingkan, bukan abjad.',
        },
      ),

      h2('1. Batas kanan yang diam-diam membuang jam 7'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        df = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df["total"] = df["jumlah"] * df["harga"]
        jam = df["jam"].str.slice(0, 2).astype("int64")
        jam.min(), jam.max()
        `,
      ),
      code('text', `(np.int64(7), np.int64(21))`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      }),
      p(
        '`str.slice(0, 2)` mengambil dua karakter pertama teks jam, `07` dari `07:15`, lalu `astype` menjadikannya bilangan bulat. Transaksi Kopi Pagi tercatat dari pukul 7 sampai 21. Dimas menulis batas pagi 7 sampai 11, siang 11 sampai 15, dan sore 15 sampai 22.',
      ),
      code('python', `pd.cut(jam, bins=[7, 11, 15, 22]).value_counts(dropna=False).sort_index()`),
      code(
        'text',
        `
        jam
        (7.0, 11.0]     8503
        (11.0, 15.0]    7812
        (15.0, 22.0]    8549
        NaN             2244
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Lihat bentuk intervalnya. `(7.0, 11.0]` berarti di atas 7 sampai 11, dengan 7 tidak termasuk dan 11 termasuk. Dokumentasi `cut` menyebut ini bawaannya, `right=True`, batas kanan termasuk. Akibatnya dua hal salah sekaligus. Transaksi pukul 11 masuk ke pagi, dan transaksi pukul 7, 2.244 baris, tidak masuk ke kelompok mana pun dan menjadi NaN. Tidak ada error. Tanpa `dropna=False`, baris NaN itu bahkan tidak muncul di `value_counts`.',
      ),

      h2('2. right=False dan label'),
      code(
        'python',
        `
        waktu = pd.cut(jam, bins=[7, 11, 15, 22], right=False, labels=["pagi", "siang", "sore"])
        waktu.value_counts().sort_index(), waktu.dtype
        `,
      ),
      code(
        'text',
        `
        (jam
         pagi      9068
         siang     7663
         sore     10377
         Name: count, dtype: int64,
         CategoricalDtype(categories=['pagi', 'siang', 'sore'], ordered=True, categories_dtype=str))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Dengan `right=False`, intervalnya menjadi `[7, 11)`, 7 termasuk dan 11 tidak, cara kebanyakan orang membaca jam pagi sampai pukul 11. Jumlah ketiga kelompok 27.108, tidak ada yang hilang. `labels` memberi nama yang terbaca, dan banyaknya label selalu satu lebih sedikit dari banyaknya batas, karena empat batas membentuk tiga interval. Hasilnya dtype category yang sudah berurutan, pagi, siang, lalu sore, mengikuti urutan batas.',
      ),
      p(
        'Untuk memastikan tidak ada yang berubah, Dimas membandingkannya dengan cara lama dari sub-bab 4.5 kategori Python untuk Data. `lama = np.where(df["jam"] < "11:00", "pagi", np.where(df["jam"] < "15:00", "siang", "sore"))` lalu `(waktu.astype(str) == lama).all()` menghasilkan `np.True_`. Kedua cara sama di setiap baris, dan kelompok keempat yang diminta Bu Rina kini cukup satu batas dan satu label tambahan.',
      ),
      code(
        'python',
        `
        df["waktu"] = waktu
        pd.crosstab(df["waktu"], df["kategori"], normalize="index").round(3)
        `,
      ),
      code(
        'text',
        `
        kategori   Kopi  Makanan    Teh
        waktu
        pagi      0.599    0.267  0.134
        siang     0.473    0.260  0.268
        sore      0.395    0.260  0.345
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Dengan `normalize="index"`, setiap baris berjumlah 1. Kopi adalah 59,9 persen baris menu di pagi hari dan turun menjadi 39,5 persen di sore hari, sedangkan teh naik dari 13,4 menjadi 34,5 persen. Makanan stabil sekitar 26 persen sepanjang hari. Pelanggan Kopi Pagi minum kopi di pagi hari dan teh di sore hari, temuan yang langsung bisa dipakai untuk mengatur stok.',
      ),

      h2('3. Kelompok sama besar dengan qcut'),
      p(
        'Bu Rina ingin mengenal membernya. Siapa yang belanjanya rendah, siapa yang teratas? Batasnya tidak diketahui di awal, jadi `cut` dengan batas buatan sendiri akan menebak. `qcut` menentukan batasnya dari data, sehingga setiap kelompok berisi kira-kira seperempat member.',
      ),
      code(
        'python',
        `
        belanja = df.groupby("id_member")["total"].sum()
        kelas = pd.qcut(belanja, 4, labels=["rendah", "sedang", "tinggi", "teratas"])
        kelas.value_counts().sort_index()
        `,
      ),
      code(
        'text',
        `
        total
        rendah     72
        sedang     72
        tinggi     70
        teratas    71
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`belanja` adalah total belanja setiap member selama enam bulan, 285 member. Pembagiannya 72, 72, 70, dan 71, tidak persis sama karena 285 tidak habis dibagi empat, dan member dengan total yang sama harus masuk ke kelompok yang sama. Ada dua member yang totalnya tepat 135.000 dan tiga yang tepat 301.000, persis di batas kelompok. `pd.qcut(belanja, 4).value_counts().sort_index()` memperlihatkan batasnya, dan kelompok teratas berisi member dengan belanja di atas 644.000 sampai 1.996.000.',
      ),
      code(
        'python',
        `
        belanja.groupby(kelas).agg(["min", "max", "sum"]).assign(porsi=lambda t: (t["sum"] / t["sum"].sum()).round(3))
        `,
      ),
      code(
        'text',
        `
                    min      max       sum  porsi
        total
        rendah    12000   135000   4960000  0.040
        sedang   139000   301000  15298000  0.123
        tinggi   307000   644000  30687000  0.246
        teratas  646000  1996000  73857000  0.592
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Seperempat member teratas menyumbang 59,2 persen belanja seluruh member, sedangkan seperempat terbawah hanya 4 persen. `assign` menambah kolom baru ke hasil tanpa mengubah tabel aslinya, dan `lambda t:` adalah fungsi kecil tanpa nama yang menerima tabel itu sendiri. Bentuk ini berguna untuk menambah kolom turunan di akhir satu baris perintah. Temuan ini mengubah rencana program member Bu Rina dari sub-bab 2.4. Kehilangan satu member teratas sama dengan kehilangan belanja belasan member terbawah.',
      ),

      h2('4. Kapan qcut gagal'),
      code('python', `pd.qcut(df["jumlah"], 4)`),
      code(
        'text',
        `
        ValueError: Bin edges must be unique: Index([1.0, 1.0, 1.0, 1.0, 3.0], dtype='float64', name='jumlah').
        You can drop duplicate edges by setting the 'duplicates' kwarg
        `,
        { caption: 'Akhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Kolom `jumlah` hampir semuanya 1, sehingga kuantil 0, 25, 50, dan 75 persen semuanya 1, dan batas kelompok tidak bisa sama. Pesannya menyarankan argumen `duplicates`. Dimas mencobanya, `pd.qcut(df["jumlah"], 4, duplicates="drop").value_counts()`, dan hasilnya satu kelompok saja, `(0.999, 3.0]`, berisi semua 27.108 baris. Tidak ada error, dan tidak ada yang berguna. `qcut` cocok untuk nilai yang beragam seperti total belanja, bukan untuk nilai yang hanya punya tiga kemungkinan. Untuk kolom seperti `jumlah`, `value_counts` sudah merupakan pengelompokan terbaik.',
      ),

      h2('5. Hari Senin sampai Minggu yang berurutan'),
      code(
        'python',
        `
        hari_id = {"Monday": "Senin", "Tuesday": "Selasa", "Wednesday": "Rabu", "Thursday": "Kamis", "Friday": "Jumat", "Saturday": "Sabtu", "Sunday": "Minggu"}
        urutan = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
        harian = df.groupby("tanggal")["total"].sum().reset_index()
        harian["hari"] = pd.Categorical(harian["tanggal"].dt.day_name().map(hari_id), categories=urutan, ordered=True)
        harian.groupby("hari", observed=True)["total"].mean().round()
        `,
      ),
      code(
        'text',
        `
        hari
        Senin     2667808.0
        Selasa    2647423.0
        Rabu      2837600.0
        Kamis     2835885.0
        Jumat     3179385.0
        Sabtu     3697615.0
        Minggu    3621885.0
        Name: total, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Inilah tabel hari yang Bu Rina minta sejak sub-bab 1.6, dan bab ini menutupnya. Nama hari dalam bahasa Indonesia seperti sub-bab 4.5 kategori Python untuk Data, rata-rata per hari yang adil dari sub-bab 2.2, dan urutan Senin sampai Minggu. `pd.Categorical` dengan `categories=urutan` dan `ordered=True` menyimpan urutan itu di dalam kolomnya, sehingga `groupby` mengikutinya. `observed=True` meminta hanya kategori yang benar-benar muncul di data yang ditampilkan.',
      ),
      p(
        'Urutan itu juga berlaku untuk perbandingan. `(harian["hari"] > "Jumat").sum()` menghasilkan 52, yaitu 26 Sabtu dan 26 Minggu, karena di kategori berurutan, Sabtu dan Minggu memang datang sesudah Jumat. Di kolom teks biasa, perbandingan yang sama mengikuti abjad dan hasilnya tidak bermakna.',
      ),

      h2('Coba sendiri'),
      p(
        'Bandingkan dengan kolom teks biasa. Buat `harian["hari_teks"] = harian["tanggal"].dt.day_name().map(hari_id)`, lalu tebak urutan hasil `harian.groupby("hari_teks")["total"].mean().round().index.tolist()` sebelum menjalankannya.',
      ),
      code('text', `['Jumat', 'Kamis', 'Minggu', 'Rabu', 'Sabtu', 'Selasa', 'Senin']`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Urutan abjad, Jumat lebih dulu dan Senin paling akhir. Menerjemahkan nama hari saja tidak cukup. Tanpa dtype category berurutan, setiap tabel dan setiap grafik harus diurutkan ulang dengan tangan, dan sumbu grafik di bab berikutnya akan membaca Jumat, Kamis, Minggu.',
      ),

      h2('Rangkuman'),
      ul(
        '`pd.cut` mengelompokkan angka berdasarkan batas yang kamu tentukan. Banyaknya label satu lebih sedikit dari banyaknya batas.',
        'Bawaan `right=True` membuat batas kiri pertama tidak termasuk, sehingga nilai terkecil bisa menjadi NaN tanpa error. Periksa dengan `value_counts(dropna=False)`.',
        '`right=False` menghasilkan interval seperti `[7, 11)`, sesuai cara membaca jam.',
        '`pd.qcut` membuat kelompok kira-kira sama besar berdasarkan kuantil, cocok untuk nilai yang beragam.',
        '`qcut` gagal atau tidak berguna untuk kolom yang hanya punya sedikit nilai berbeda.',
        '`pd.Categorical` dengan `ordered=True` menyimpan urutan bermakna untuk pengurutan, `groupby`, dan perbandingan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bab ini dimulai dengan tiga janji dan berakhir dengan satu laporan. Struk per cabang, gelas per menu, rata-rata per hari yang adil, dan kini hari yang berurutan. Dimas merangkum temuan bab ini untuk Bu Rina dalam satu halaman, dan setiap angkanya berasal dari satu `groupby`, `pivot_table`, `merge`, atau `resample` yang sudah diperiksa.',
      ),
      table(
        ['Temuan', 'Dari sub-bab', 'Alat'],
        [
          [
            'Belanja rata-rata sekali datang sekitar 30 ribu di ketiga cabang',
            '2.1',
            '`groupby`, `nunique`',
          ],
          [
            'Sabtu dan Minggu paling ramai, Rabu dan Kamis setara',
            '2.2 dan 2.7',
            'agregasi bertingkat, category',
          ],
          ['QRIS naik dari 49 ke 65 persen struk dalam enam bulan', '2.3', '`crosstab`'],
          ['202 dari 285 member pernah berbelanja di cabang lain', '2.4', '`merge`'],
          ['Bandung tumbuh 36 persen di kuartal kedua', '2.5', '`concat`'],
          ['Hari sekitar gajian 11 persen lebih ramai', '2.6', '`resample`'],
          ['Kopi di pagi hari, teh di sore hari', '2.7', '`cut`, `crosstab`'],
          ['Seperempat member teratas menyumbang 59 persen belanja member', '2.7', '`qcut`'],
        ],
      ),
      steps(
        {
          title: 'Pilih cut atau qcut',
          body: '`cut` bila batasnya bermakna dari luar data, seperti jam buka. `qcut` bila ingin kelompok sama besar dan batasnya boleh ditentukan data.',
        },
        {
          title: 'Tulis batas dan label bersama',
          body: 'Satu label lebih sedikit dari batas, dan putuskan `right` dengan sengaja.',
        },
        {
          title: 'Periksa yang hilang',
          body: '`value_counts(dropna=False)` dan jumlah semua kelompok sama dengan banyaknya baris.',
        },
        {
          title: 'Simpan urutan dengan category',
          body: 'Untuk hari, bulan, atau tingkat seperti rendah sampai teratas.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `pd.cut(jam, bins=[7, 11, 15, 22], right=False, labels=["pagi", "siang"])`),
      code(
        'text',
        `
        ValueError: Bin labels must be one fewer than the number of bin edges
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Empat batas membentuk tiga interval, jadi labelnya harus tiga. Pesannya menyebut aturannya dengan tepat. Hitung batasnya, kurangi satu, dan itulah banyaknya label.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: Bin labels must be one fewer than the number of bin edges`',
            'Banyaknya label tidak sesuai banyaknya interval',
            'Label satu lebih sedikit dari batas',
          ],
          [
            '`ValueError: Bin edges must be unique`',
            '`qcut` pada kolom dengan sedikit nilai berbeda',
            'Pakai `value_counts` atau `cut` dengan batas sendiri',
          ],
          [
            'Tidak ada error, sebagian baris menjadi NaN',
            'Nilai di luar batas, atau batas kiri pertama tidak termasuk',
            '`right=False`, dan periksa `min` dan `max` sebelum menulis batas',
          ],
          [
            'Tidak ada error, urutan hari mengikuti abjad',
            'Kolom hari masih teks biasa',
            '`pd.Categorical(..., categories=urutan, ordered=True)`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            '`cut` tanpa memikirkan `right`',
            'Batasnya sudah tertulis benar',
            '2.244 transaksi pukul 7 menjadi NaN, dan pukul 11 masuk pagi',
          ],
          [
            '`value_counts` tanpa `dropna=False` setelah `cut`',
            'Ketiga kelompok terlihat lengkap',
            'Baris yang tidak masuk kelompok tidak muncul',
          ],
          [
            '`qcut` dengan `duplicates="drop"` untuk menghilangkan error',
            'Sarannya dari pesan error',
            'Hasilnya satu kelompok berisi semua baris',
          ],
          [
            'Menerjemahkan nama hari tanpa category',
            'Namanya sudah bahasa Indonesia',
            'Urutannya Jumat, Kamis, Minggu, mengikuti abjad',
          ],
          [
            'Menebak batas kelompok belanja',
            'Angka bulat terasa wajar',
            'Kelompoknya tidak seimbang. `qcut` membiarkan data menentukan',
          ],
        ],
      ),
      callout(
        'tip',
        'Bab berikutnya',
        'Semua tabel di bab ini akan digambar di bab visualisasi, dan bentuk yang dipilih di sini menentukan seberapa mudah menggambarnya. Tabel hari yang berurutan, tren mingguan yang hanya berisi minggu penuh, dan tabel panjang dari sub-bab 2.5 adalah bahan yang paling siap digambar.',
      ),

      references(
        {
          label: 'pandas.cut',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.cut.html',
          source: 'pandas',
          note: 'Argumen right dan labels',
        },
        {
          label: 'pandas.qcut',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.qcut.html',
          source: 'pandas',
          note: 'Argumen duplicates',
        },
        {
          label: 'Categorical data',
          href: 'https://pandas.pydata.org/docs/user_guide/categorical.html',
          source: 'pandas',
          note: 'Kategori berurutan',
        },
      ),
    ],
  ),
];
