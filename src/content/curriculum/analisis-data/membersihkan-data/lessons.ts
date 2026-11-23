import { callout, code, h2, p, references, steps, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Analisis dan Visualisasi Data — Chapter 1, cleaning data.
 *
 * The chapter works on one deliberately dirty file, ekspor-kasir-depok-maret.csv: every Depok row
 * of March 2026 from the locked transaksi.csv, damaged the way an old cashier export damages data
 * (plans/jalur-data-science/alat/buat-data-kotor.py, decision K14). Because the clean version
 * exists, the last lesson can prove the cleaning right row by row instead of hoping it is.
 *
 * Every output was produced by a real Jupyter kernel (Python 3.14.10, pandas 3.1.0, NumPy 2.5.4)
 * reading the files under public/data/kopi-pagi/, locked by src/test/dataset-kopi-pagi.test.ts.
 * Cases kasus/a1-*.py, outputs keluaran/a1-*.txt. Wide DataFrame output keeps pandas' own
 * line-continuation backslashes, written doubled in the template literals.
 */

export const lessons: LessonDraft[] = [
  written(
    'mengenali-data-kotor',
    'Mengenali Data Kotor',
    12,
    'Memeriksa ekspor kasir yang belum dibersihkan sebelum menghitung apa pun, mulai dari hasil salah yang tidak memunculkan error, dtype dan nilai kosong lewat info, ejaan berbeda lewat unique dan value_counts, baris ganda dan angka mustahil lewat duplicated dan describe, sampai menyusun daftar kerusakan.',
    [
      p(
        'Cabang Depok Kopi Pagi masih memakai mesin kasir lama. Setiap awal bulan, kepala cabangnya mengirim hasil ekspor mesin itu ke kantor pusat, lalu seseorang di kantor pusat merapikannya dengan tangan sebelum digabung ke `transaksi.csv`, file yang kamu pakai sepanjang kategori Python untuk Data. Pekerjaan tangan itu lambat, tidak bisa diulang persis, dan tidak bisa diperiksa orang lain.',
      ),
      p(
        'Bu Rina meminta Dimas menggantinya dengan kode. Untuk latihan, ia memberi ekspor bulan Maret 2026, yang versi rapinya sudah ada di `transaksi.csv`. Artinya, di akhir bab ini Dimas tidak perlu berharap pembersihannya benar. Ia bisa membuktikannya dengan mencocokkan hasilnya baris demi baris dengan data resmi. Sub-bab ini adalah langkah pertama, yaitu mengenali apa saja yang rusak sebelum memperbaiki apa pun.',
      ),
      callout(
        'info',
        'Unduh datanya dulu',
        'Unduh [ekspor-kasir-depok-maret.csv](/data/kopi-pagi/ekspor-kasir-depok-maret.csv), sekitar 70 KB, ke folder notebook-mu. Simpan apa adanya tanpa dibuka lalu disimpan ulang di aplikasi lain, karena bab ini menghitung kerusakannya sampai ke satu baris. `transaksi.csv` dari kategori Python untuk Data dipakai lagi di sub-bab 1.7 sebagai pembanding.',
      ),

      terms(
        {
          term: 'data kotor',
          meaning:
            'Data yang isinya tidak sesuai aturan yang seharusnya berlaku, misalnya angka yang tersimpan sebagai teks, nama cabang yang ditulis dengan beberapa ejaan, baris yang tercatat dua kali, atau jumlah pesanan negatif. Istilah Inggrisnya dirty data. Data kotor jarang membuat program berhenti. Lebih sering ia membuat hasil hitungan salah tanpa tanda apa pun.',
        },
        {
          term: 'data cleaning',
          meaning:
            'Pembersihan data, yaitu proses menemukan dan memperbaiki data kotor sebelum dianalisis. Di bab ini setiap perbaikan ditulis sebagai kode di notebook, bukan disunting langsung di file, sehingga langkahnya bisa diulang untuk ekspor bulan berikutnya dan diperiksa orang lain.',
        },
        {
          term: 'data profiling',
          meaning:
            'Kegiatan memeriksa isi data secara sistematis untuk mengetahui bentuknya, misalnya jenis setiap kolom, banyaknya nilai kosong, nilai apa saja yang muncul, dan rentang angkanya. Enam perintah perkenalan di sub-bab 4.2 kategori Python untuk Data adalah bentuk paling sederhananya.',
        },
        {
          term: 'unique',
          meaning:
            'Method Series yang mengembalikan semua nilai berbeda di satu kolom, dalam urutan kemunculannya. Bedanya dengan `value_counts`, setiap nilai teks ditampilkan di dalam tanda kutip, sehingga spasi di awal atau akhir teks ikut terlihat.',
        },
        {
          term: 'duplicated',
          meaning:
            'Method DataFrame yang menghasilkan boolean mask, bernilai True untuk setiap baris yang isinya persis sama dengan baris lain yang muncul lebih dulu. `df.duplicated().sum()` menghitung banyaknya baris ganda. Dengan `keep=False`, semua anggota pasangan ganda ikut ditandai, termasuk yang pertama.',
        },
        {
          term: 'daftar kerusakan',
          meaning:
            'Sebutan di bab ini untuk catatan berisi setiap masalah yang ditemukan, kolomnya, banyak barisnya, dan rencana perbaikannya. Ditulis sebelum memperbaiki apa pun, supaya tidak ada masalah yang terlupa dan setiap perbaikan bisa diperiksa terhadap catatannya.',
        },
      ),

      h2('1. Hasil salah yang tidak memunculkan error'),
      p(
        'Dimas membuka file itu dan langsung menghitung omzet bulan Maret, persis seperti yang diperingatkan sub-bab 4.2 kategori Python untuk Data.',
      ),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("ekspor-kasir-depok-maret.csv")
        (df["jumlah"] * df["harga"]).sum()
        `,
      ),
      code(
        'text',
        `
        TypeError: can't multiply sequence by non-int of type 'float'
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Pesannya terdengar aneh karena tidak menyebut pandas sama sekali. Sequence di sini adalah teks, dan pesan itu berkata teks tidak bisa dikali float. Artinya kolom `harga` berisi teks dan kolom `jumlah` berisi float. Keduanya seharusnya bilangan bulat. Dimas merasa sial mendapat error, padahal sebenarnya ia beruntung. Lihat apa yang terjadi bila `jumlah` kebetulan berisi bilangan bulat.',
      ),
      code(
        'python',
        `
        contoh = pd.DataFrame({"jumlah": [1, 2], "harga": ["17000", "15000"]})
        contoh["jumlah"] * contoh["harga"]
        `,
      ),
      code(
        'text',
        `
        0         17000
        1    1500015000
        dtype: str
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tidak ada error. Baris kedua menghasilkan teks `1500015000`, yaitu teks `15000` yang diulang dua kali, jebakan yang sama dengan `"3" * 18000` di sub-bab 2.1 kategori Python untuk Data. `.sum()` atas hasil ini pun berjalan, dan menghasilkan teks `\'170001500015000\'` yang terlihat seperti angka sangat besar. Laporan omzet bisa saja berisi angka itu tanpa seorang pun sadar.',
      ),
      p(
        'Pelajarannya, error bukan alat untuk menemukan data kotor. Error hanya muncul bila kebetulan ada operasi yang tidak sah. Data kotor harus dicari dengan sengaja, dan bagian berikut memperlihatkan caranya.',
      ),

      h2('2. info dan isna, jenis kolom sebagai tanda pertama'),
      code('python', `df.info()`),
      code(
        'text',
        `
        <class 'pandas.DataFrame'>
        RangeIndex: 1248 entries, 0 to 1247
        Data columns (total 9 columns):
         #   Column        Non-Null Count  Dtype
        ---  ------        --------------  -----
         0   no_struk      1248 non-null   int64
         1   tanggal       1248 non-null   str
         2   jam           1248 non-null   str
         3   cabang        1248 non-null   str
         4   kode          1248 non-null   str
         5   menu          1248 non-null   str
         6   jumlah        1243 non-null   float64
         7   harga         1248 non-null   str
         8   metode_bayar  1240 non-null   str
        dtypes: float64(1), int64(1), str(7)
        memory usage: 87.9 KB
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Bandingkan dengan `info()` atas `transaksi.csv` di sub-bab 4.2 kategori Python untuk Data. Di sana `jumlah` dan `harga` sama-sama `int64`. Di sini ada dua penyimpangan, dan masing-masing menunjuk penyebab yang berbeda.',
      ),
      ul(
        '`harga` ber-dtype `str`. `read_csv` menebak jenis kolom dari seluruh isinya, dan satu saja nilai yang bukan angka membuat seluruh kolom dibaca sebagai teks. Jadi pasti ada nilai harga yang ditulis dengan cara lain.',
        '`jumlah` ber-dtype `float64` dan hanya 1.243 dari 1.248 yang tidak kosong. Ini janji dari sub-bab 4.1 kategori Python untuk Data yang terbukti di data sungguhan. Kolom bilangan bulat yang punya nilai kosong berubah menjadi float, karena NaN adalah nilai float.',
        '`metode_bayar` hanya 1.240 yang tidak kosong, sehingga ada 8 transaksi yang cara bayarnya tidak tercatat.',
      ),
      code('python', `df.isna().sum()`),
      code(
        'text',
        `
        no_struk        0
        tanggal         0
        jam             0
        cabang          0
        kode            0
        menu            0
        jumlah          5
        harga           0
        metode_bayar    8
        dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`isna().sum()` menghitung nilai kosong per kolom secara langsung, tanpa perlu mengurangkan angka Non-Null Count dari banyaknya baris. Lima `jumlah` kosong dan delapan `metode_bayar` kosong. Kolom lain penuh, tetapi penuh tidak berarti benar, seperti diperlihatkan bagian berikut.',
      ),

      h2('3. unique dan value_counts, ejaan yang berbeda'),
      code('python', `df["cabang"].unique()`),
      code(
        'text',
        `
        <StringArray>
        ['Depok', ' Depok', 'depok', 'DEPOK']
        Length: 4, dtype: str
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'File ini hanya berisi satu cabang, tetapi ada empat nilai berbeda. Nilai kedua diawali spasi, dan spasi itu hanya terlihat karena `unique` menampilkan setiap nilai di dalam tanda kutip. Bagi pandas, keempatnya adalah empat cabang yang berbeda, sehingga `df[df["cabang"] == "Depok"]` diam-diam membuang 31 baris.',
      ),
      code('python', `df["cabang"].value_counts()`),
      code(
        'text',
        `
        cabang
        Depok     1217
        DEPOK       11
         Depok      10
        depok       10
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`value_counts` memberi banyaknya setiap ejaan, 11, 10, dan 10 baris. Perhatikan baris ketiga. Spasi di awal ` Depok` hanya tampak sebagai teks yang sedikit menjorok, mudah disangka masalah tampilan. Karena itu periksa dengan keduanya, `unique` untuk melihat bentuk persisnya dan `value_counts` untuk banyaknya.',
      ),
      p(
        'Kolom `menu` lebih parah. `df["menu"].value_counts()` menghasilkan 15 nilai, padahal Kopi Pagi hanya punya tujuh menu. Tujuh di antaranya ejaan resmi seperti `Kopi susu` 259 baris, lalu ada `Croisant` 6 baris yang salah ketik, dan tujuh ejaan huruf kecil seperti `kopi susu` dan `teh tarik` masing-masing 6 baris. `df["menu"].unique()` memperlihatkan hal yang disembunyikan `value_counts`, ketujuh ejaan huruf kecil itu berakhiran spasi, misalnya `\'kopi susu \'`. `df["menu"].str.endswith(" ").sum()` menghitungnya, 25 baris. Kolom `kode`, sebaliknya, bersih.',
      ),
      code('python', `df[["kode", "menu"]].value_counts().sort_index()`),
      code(
        'text',
        `
        kode   menu
        KP-01  Kopi susu      259
               kopi susu        6
        KP-02  Americano      145
               americano        2
        KP-03  Latte          174
               latte            3
        MK-01  Roti bakar     174
               roti bakar       3
        MK-02  Croisant         6
               Croissant      157
               croissant        3
        TH-01  Teh tarik      199
               teh tarik        6
        TH-02  Teh lemon      109
               teh lemon        2
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`value_counts` atas dua kolom sekaligus menghitung setiap pasangan. Hasilnya memperlihatkan bahwa setiap kode hanya pernah berpasangan dengan satu menu, dalam beberapa ejaan. Kode ditulis mesin kasir dari daftar tetap, sedangkan nama menu ternyata bisa diketik ulang. Temuan ini penting. Bila suatu saat ejaan menu terlalu kacau untuk diperbaiki, kodenya bisa dipakai untuk mengembalikan nama resminya dari `produk.csv`.',
      ),

      h2('4. duplicated dan describe, baris ganda dan angka mustahil'),
      code('python', `df.duplicated().sum()`),
      code('text', `np.int64(15)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Ada 15 baris yang isinya persis sama dengan baris sebelumnya, di semua kolom. `df[df.duplicated(keep=False)]` menampilkan pasangannya. Baris 13 dan 14 contohnya, keduanya struk 5010 tanggal 1 Maret pukul 12.12, satu teh tarik seharga 12.000, dibayar QRIS. Satu struk tidak mungkin berisi dua baris teh tarik terpisah, karena mesin kasir menulis jumlah 2 untuk dua gelas. Jadi baris itu tercatat dua kali.',
      ),
      code('python', `df.describe()`),
      code(
        'text',
        `
                  no_struk       jumlah
        count  1248.000000  1243.000000
        mean   6465.387821     1.221239
        std     835.848930     0.615264
        min    4965.000000    -1.000000
        25%    5694.500000     1.000000
        50%    6505.000000     1.000000
        75%    7174.500000     1.000000
        max    7890.000000    10.000000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Ada dua hal yang dikatakan `describe`. Pertama, `harga` tidak ikut dirangkum, karena `describe` hanya merangkum kolom angka dan `harga` sedang berupa teks. Kolom yang hilang dari `describe` adalah tanda yang sama dengan dtype `str` di `info`. Kedua, `jumlah` paling kecil -1 dan paling besar 10. Di `transaksi.csv` rentangnya 1 sampai 3.',
      ),
      code('python', `df["jumlah"].value_counts(dropna=False).sort_index()`),
      code(
        'text',
        `
        jumlah
        -1.0        3
         0.0        3
         1.0     1013
         2.0      178
         3.0       44
         10.0       2
         NaN        5
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tiga baris berjumlah -1 dan tiga berjumlah 0, sesuatu yang tidak mungkin dicetak di struk. Dua baris berjumlah 10. Sepuluh gelas dalam satu baris bukan mustahil, tetapi tidak pernah terjadi di enam bulan data resmi, dan dua barisnya ternyata satu pasangan ganda dari bagian sebelumnya. Argumen `dropna=False` membuat lima nilai kosong ikut dihitung. Tanpanya, NaN tidak muncul sama sekali.',
      ),

      h2('5. Teks yang menyamar sebagai angka dan tanggal'),
      code(
        'python',
        `
        df.loc[df["harga"].str.contains("Rp"), "harga"].unique()
        `,
      ),
      code(
        'text',
        `
        <StringArray>
        [   'Rp22.000',    'Rp15.000',    'Rp13.000',    'Rp17.000',    'Rp16.000',
         'Rp 22.000,-',    'Rp20.000',    'Rp12.000', 'Rp 15.000,-', 'Rp 12.000,-',
         'Rp 17.000,-', 'Rp 16.000,-', 'Rp 20.000,-', 'Rp 13.000,-']
        Length: 14, dtype: str
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`df["harga"].str.contains("Rp").sum()` menghasilkan 85. Sebagian besar harga ditulis polos seperti `17000`, tetapi 85 baris ditulis dengan dua gaya lain, `Rp17.000` dan `Rp 17.000,-`, lengkap dengan titik ribuan ala Indonesia. Satu saja dari 85 baris itu sudah cukup untuk membuat seluruh kolom dibaca sebagai teks.',
      ),
      p(
        'Tanggal lebih licin. Dimas mula-mula memeriksa panjang teksnya dengan `df["tanggal"].str.len().value_counts()`, dan hasilnya 1.248 baris sama-sama sepuluh karakter. Terlihat seragam. Ternyata tidak.',
      ),
      code('python', `df.loc[df["tanggal"].str.contains("/"), "tanggal"].head()`),
      code(
        'text',
        `
        43     02/03/2026
        50     02/03/2026
        80     03/03/2026
        97     03/03/2026
        115    04/03/2026
        Name: tanggal, dtype: str
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Ada 70 baris yang memakai format tanggal-bulan-tahun dengan garis miring, `02/03/2026`, sedangkan sisanya tahun-bulan-tanggal, `2026-03-02`. Keduanya kebetulan sama-sama sepuluh karakter, sehingga pemeriksaan panjang tidak bisa membedakannya. Bagi pembaca Indonesia `02/03/2026` jelas 2 Maret, tetapi sub-bab 1.6 memperlihatkan bahwa pandas bisa membacanya sebagai 3 Februari.',
      ),

      h2('6. Daftar kerusakan'),
      p(
        'Dimas belum memperbaiki apa pun, dan memang belum boleh. Ia menulis semua temuannya ke satu tabel, di sel Markdown tepat di bawah sel perkenalan notebook-nya. Setiap baris tabel menjadi satu langkah di sub-bab berikutnya.',
      ),
      table(
        ['Kolom', 'Kerusakan', 'Banyak baris', 'Diperbaiki di'],
        [
          ['semua', 'Baris ganda persis', '15', 'Sub-bab 1.3'],
          ['`jumlah`', 'Kosong', '5', 'Sub-bab 1.2'],
          ['`metode_bayar`', 'Kosong', '8', 'Sub-bab 1.2'],
          ['`harga`', 'Ditulis `Rp17.000` atau `Rp 17.000,-`', '85', 'Sub-bab 1.4'],
          ['`cabang`', 'Ejaan ` Depok`, `depok`, `DEPOK`', '31', 'Sub-bab 1.5'],
          [
            '`menu`',
            'Huruf kecil berakhiran spasi, dan salah ketik `Croisant`',
            '31',
            'Sub-bab 1.5',
          ],
          ['`tanggal`', 'Format `dd/mm/yyyy`', '70', 'Sub-bab 1.6'],
          ['`jumlah`', 'Nol, negatif, dan 10', '8', 'Sub-bab 1.7'],
        ],
        'Dihitung dari keluaran asli kernel di bagian 2 sampai 5',
      ),
      p(
        'Kolom `no_struk`, `jam`, dan `kode` tidak ada di daftar karena sudah diperiksa dan bersih. Itu juga temuan yang layak dicatat, karena sub-bab berikutnya bisa mengandalkan ketiganya. Banyak baris di tabel ini dihitung dari file apa adanya, sebelum baris ganda dibuang, sehingga angkanya bisa bergeser sedikit setelah sub-bab 1.3.',
      ),
      callout(
        'warning',
        'Jangan menyunting file aslinya',
        'Godaan terbesar saat melihat 31 ejaan cabang yang salah adalah membuka file di aplikasi spreadsheet, memakai Find and Replace, lalu menyimpannya. Hasilnya memang rapi, tetapi langkahnya hilang. Bulan depan pekerjaan yang sama harus diulang dengan tangan, dan tidak ada yang bisa memeriksa apa saja yang diubah. Biarkan file asli apa adanya, dan tulis setiap perbaikan sebagai kode.',
      ),

      h2('Coba sendiri'),
      p(
        'Kolom `metode_bayar` punya delapan nilai kosong. Tebak dulu, apakah nilai kosong itu terlihat bila kamu menjalankan `df["metode_bayar"].value_counts()` biasa? Jalankan, lalu ulangi dengan `dropna=False`.',
      ),
      table(
        ['Perintah', 'Hasil asli kernel'],
        [
          ['`df["metode_bayar"].value_counts()`', 'QRIS 689, Tunai 367, Debit 184'],
          [
            '`df["metode_bayar"].value_counts(dropna=False)`',
            'QRIS 689, Tunai 367, Debit 184, NaN 8',
          ],
        ],
        'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      ),
      p(
        'Tanpa `dropna=False`, delapan transaksi itu lenyap dari hitungan tanpa pemberitahuan. Jumlah ketiga angkanya 1.240, bukan 1.248. Lalu periksa kolom `jam` dengan `df["jam"].str.len().value_counts()`. Hasilnya 1.248 baris sama-sama lima karakter, cocok dengan format `07:05`. Seperti tanggal di bagian 5, panjang yang seragam belum membuktikan formatnya seragam, jadi tampilkan juga beberapa nilainya dengan `df["jam"].sample(5, random_state=2026)`.',
      ),

      h2('Rangkuman'),
      ul(
        'Data kotor jarang memunculkan error. Kolom angka bertipe teks bisa menghasilkan teks yang diulang dan disambung tanpa pesan apa pun.',
        '`info` dan `isna().sum()` memperlihatkan dtype yang menyimpang dan nilai kosong. Kolom angka ber-dtype `str` atau `float64` yang seharusnya `int64` adalah tanda pertama.',
        '`unique` menampilkan bentuk persis setiap nilai, termasuk spasi. `value_counts` menghitung banyaknya, dan butuh `dropna=False` supaya nilai kosong ikut terhitung.',
        '`duplicated().sum()` menghitung baris ganda, dan `describe` memperlihatkan angka di luar rentang wajar serta kolom angka yang hilang karena tersimpan sebagai teks.',
        'Panjang teks yang seragam tidak membuktikan format yang seragam.',
        'Semua temuan dicatat di daftar kerusakan sebelum memperbaiki apa pun, dan file asli tidak pernah disunting.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas melaporkan temuannya ke Bu Rina sebelum menulis satu baris perbaikan. Ia membuka dengan perbandingan sederhana. Ekspor Depok bulan Maret berisi 1.248 baris, sedangkan `transaksi.csv` mencatat 1.233 baris untuk Depok di bulan yang sama. Selisihnya 15, sama persis dengan banyaknya baris ganda. Angka yang cocok seperti ini membuat Bu Rina percaya pada sisa laporannya.',
      ),
      steps(
        {
          title: 'Hitung bentuk datanya',
          body: '`shape`, `info`, dan `isna().sum()` di satu sel, tepat setelah `read_csv`.',
        },
        {
          title: 'Cocokkan dengan sumber lain bila ada',
          body: 'Banyak baris, total, atau rentang tanggal dari laporan lain. Selisih yang bisa dijelaskan adalah bukti, selisih yang tidak bisa dijelaskan adalah pertanyaan.',
        },
        {
          title: 'Periksa setiap kolom sesuai jenisnya',
          body: 'Teks dengan `unique` dan `value_counts`, angka dengan `describe`, seluruh baris dengan `duplicated`.',
        },
        {
          title: 'Tulis daftar kerusakan',
          body: 'Kolom, kerusakan, banyak baris, dan rencana perbaikan.',
        },
        {
          title: 'Tanyakan yang tidak bisa diputuskan sendiri',
          body: 'Dimas bisa memperbaiki ejaan cabang sendiri, tetapi tidak bisa menebak jumlah pesanan yang kosong. Pertanyaan semacam itu dibawa ke pemilik data.',
        },
      ),
      p(
        'Untuk langkah terakhir, Bu Rina menanyakan baris ganda ke kepala cabang Depok. Jawabannya, mesin kasir lama kadang membeku saat ekspor dan harus diulang, sehingga sebagian struk tertulis dua kali. Penjelasan itu membuat Dimas yakin bahwa membuang baris ganda adalah keputusan yang benar, bukan sekadar kebiasaan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        TypeError: can't multiply sequence by non-int of type 'float'
        `,
        { caption: 'Baris terakhir traceback asli dari (df["jumlah"] * df["harga"]).sum()' },
      ),
      p(
        'Kata sequence di pesan ini merujuk ke teks. Satu kolom berisi teks dan kolom lainnya float, sehingga perkaliannya tidak sah. Jangan memperbaikinya dengan mengubah kolom teks menjadi angka secara paksa saat itu juga. Jalankan `df.info()` dulu untuk melihat kolom mana yang berjenis salah, lalu cari tahu kenapa dengan `unique`.',
      ),
      code('python', `df["jumlah"].astype("int64")`),
      code(
        'text',
        `
        IntCastingNaNError: Cannot convert non-finite values (NA or inf) to integer. Replace or remove non-finite values or cast to an integer type that supports these values (e.g. 'Int64')
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Dimas mencoba mengembalikan `jumlah` menjadi bilangan bulat. Pesannya panjang tetapi jelas. Kolom itu masih punya nilai kosong, dan `int64` tidak bisa menyimpan nilai kosong. Pesan itu menawarkan dua jalan, membuang atau mengganti nilai kosongnya, atau memakai `Int64` berhuruf I kapital dari sub-bab 4.1 kategori Python untuk Data. Memilih di antara keduanya adalah isi sub-bab 1.2.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: can't multiply sequence by non-int`",
            'Salah satu kolom berisi teks',
            'Periksa `info()`, lalu ubah jenisnya di sub-bab 1.4',
          ],
          [
            '`IntCastingNaNError: Cannot convert non-finite values`',
            'Kolom masih punya nilai kosong',
            'Putuskan nasib nilai kosong dulu, sub-bab 1.2',
          ],
          [
            'Tidak ada error, hasilnya teks angka yang sangat panjang',
            'Bilangan bulat dikali kolom teks, teksnya diulang',
            'Periksa dtype hasil, seharusnya bukan `str`',
          ],
          [
            'Tidak ada error, saringan cabang kehilangan baris',
            'Ejaan cabang berbeda-beda',
            '`unique()` pada kolom itu, lalu sub-bab 1.5',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memeriksa dengan `head()` saja',
            'Lima baris pertama rapi',
            'Lima baris pertama file ini memang bersih semua. Kerusakannya tersebar di tengah',
          ],
          [
            'Menganggap tidak ada error berarti data aman',
            'Program berjalan sampai selesai',
            'Teks yang diulang dan saringan yang kehilangan baris tidak memunculkan error',
          ],
          [
            '`value_counts()` tanpa `dropna=False`',
            'Hasilnya tampak lengkap',
            'Nilai kosong tidak ikut dihitung dan tidak disebut',
          ],
          [
            'Memeriksa panjang teks untuk memastikan format',
            'Semua tanggal sepuluh karakter',
            '`02/03/2026` dan `2026-03-02` sama panjang',
          ],
          [
            'Langsung memperbaiki begitu menemukan masalah',
            'Terasa lebih cepat',
            'Masalah yang ditemukan belakangan terlupa, dan urutan perbaikan jadi kacau',
          ],
        ],
      ),
      p(
        'Kesalahan kedua paling mahal, karena tidak ada yang memaksamu berhenti. Biasakan setiap kali menghitung total, periksa juga dtype hasilnya. Hasil penjumlahan uang seharusnya angka, bukan `str`.',
      ),

      references(
        {
          label: 'Working with missing data',
          href: 'https://pandas.pydata.org/docs/user_guide/missing_data.html',
          source: 'pandas',
        },
        {
          label: 'pandas.DataFrame.info',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.info.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.unique',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.unique.html',
          source: 'pandas',
        },
        {
          label: 'pandas.DataFrame.value_counts',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.value_counts.html',
          source: 'pandas',
          note: 'Menghitung pasangan nilai di beberapa kolom',
        },
        {
          label: 'pandas.DataFrame.duplicated',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.duplicated.html',
          source: 'pandas',
          note: 'Argumen keep',
        },
        {
          label: 'Common Sequence Operations',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html',
          source: 'Python',
          note: 'Teks dikali bilangan bulat berarti diulang',
        },
      ),
    ],
  ),
  written(
    'nilai-kosong',
    'Nilai Kosong',
    12,
    'Memutuskan nasib setiap nilai kosong berdasarkan artinya, dari hitungan yang diam-diam melewati NaN, pilihan membuang, mengisi, atau membiarkan, dtype Int64 untuk bilangan bulat yang boleh kosong, label untuk teks yang tidak tercatat, sampai cara memeriksa kosong yang benar.',
    [
      p(
        'Sebelum membersihkan apa pun, Dimas tergoda menjawab satu pertanyaan Bu Rina yang paling sederhana, berapa gelas dan potong yang terjual di Depok bulan Maret. Kolom `harga` masih berupa teks, tetapi `jumlah` sudah angka, jadi ia menjalankan `df["jumlah"].sum()` dan mendapat 1.518. Tidak ada error, tidak ada peringatan.',
      ),
      p(
        'Bu Rina membaca daftar kerusakan dari sub-bab 1.1 dan bertanya, "Lima baris yang jumlahnya kosong itu dihitung berapa?" Dimas tidak tahu. Angka 1.518 terdengar pasti, padahal ia tidak bisa menjelaskan apa yang terjadi pada lima baris itu. Sub-bab ini menjawab pertanyaan Bu Rina, lalu memutuskan nasib setiap nilai kosong di ekspor Depok satu per satu, berdasarkan artinya.',
      ),

      terms(
        {
          term: 'nilai kosong',
          meaning:
            'Sel yang tidak berisi apa pun, istilah Inggrisnya missing value. Di CSV ia berupa dua koma yang berdempetan, dan pandas membacanya sebagai `NaN` di kolom angka maupun kolom teks. Kosong berbeda dengan nol. Nol berarti tidak ada yang terjual, kosong berarti tidak diketahui berapa yang terjual.',
        },
        {
          term: 'skipna',
          meaning:
            'Argumen di method perhitungan pandas seperti `sum`, `mean`, dan `max`, yang menentukan apakah nilai kosong dilewati. Bawaannya `True`, sehingga nilai kosong dilewati tanpa pemberitahuan. Dengan `skipna=False`, satu nilai kosong membuat hasilnya ikut kosong, seperti `np.sum` di sub-bab 3.6 kategori Python untuk Data.',
        },
        {
          term: 'dropna',
          meaning:
            'Method yang membuang baris berisi nilai kosong. Tanpa argumen, ia membuang baris yang kosong di kolom mana pun. Dengan `subset=["jumlah"]`, hanya kekosongan di kolom yang disebut yang dihitung.',
        },
        {
          term: 'fillna',
          meaning:
            'Method yang mengganti nilai kosong dengan nilai yang ditentukan, misalnya `fillna(0)` atau `fillna("Tidak tercatat")`. Hasilnya objek baru, sehingga perubahan baru tersimpan bila hasilnya ditulis kembali ke kolom.',
        },
        {
          term: 'imputasi',
          meaning:
            'Istilah data science untuk mengisi nilai kosong dengan nilai tebakan, misalnya rata-rata atau median kolom itu. Imputation dalam bahasa Inggris. Kadang memang perlu, terutama di machine learning, tetapi hasilnya tetap tebakan dan harus diperlakukan seperti tebakan.',
        },
        {
          term: 'Int64 dan pd.NA',
          meaning:
            '`Int64` dengan huruf I kapital adalah dtype bilangan bulat pandas yang boleh kosong, diperkenalkan di sub-bab 4.1 kategori Python untuk Data. Kosongnya ditampilkan sebagai `<NA>`, yaitu nilai `pd.NA`, penanda kosong milik pandas yang berbeda dari `NaN` milik NumPy.',
        },
      ),

      h2('1. Melihat baris yang kosong'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("ekspor-kasir-depok-maret.csv")
        df[df["jumlah"].isna()]
        `,
      ),
      code(
        'text',
        `
             no_struk     tanggal    jam cabang   kode       menu  jumlah  harga  \\
        19       5027  2026-03-01  13:54  Depok  TH-01  Teh tarik     NaN  12000
        497      6245  2026-03-15  13:35  Depok  KP-02  Americano     NaN  15000
        568      6395  2026-03-16  19:35  Depok  TH-01  Teh tarik     NaN  12000
        576      6418  2026-03-17  08:36  Depok  KP-02  Americano     NaN  15000
        705      6666  2026-03-19  21:25  Depok  KP-03      Latte     NaN  22000

            metode_bayar
        19          QRIS
        497         QRIS
        568         QRIS
        576         QRIS
        705        Tunai
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Sebelum memutuskan apa pun, lihat dulu barisnya. Kelima baris ini bukan baris rusak total. Nomor struk, tanggal, jam, menu, harga, dan cara bayarnya lengkap dan masuk akal. Struk 5027 jelas pernah ada, pukul 13.54 tanggal 1 Maret, seseorang membeli teh tarik dan membayar dengan QRIS. Yang hilang hanya satu angka, berapa gelas yang dibeli.',
      ),
      p(
        'Temuan ini sudah menyingkirkan satu pilihan yang menggoda. Membuang kelima baris berarti menghapus lima penjualan yang benar-benar terjadi, hanya karena satu kolomnya tidak lengkap.',
      ),

      h2('2. Hitungan yang diam-diam melewati nilai kosong'),
      code(
        'python',
        `
        df["jumlah"].sum(), df["jumlah"].count(), len(df)
        `,
      ),
      code('text', `(np.float64(1518.0), np.int64(1243), 1248)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Inilah jawaban untuk Bu Rina. `sum` menjumlah 1.243 nilai yang tidak kosong dan melewati lima sisanya. `count` menghitung nilai yang tidak kosong, sedangkan `len` menghitung semua baris. Selisih keduanya adalah banyaknya nilai yang dilewati. Hasilnya juga ditulis `1518.0`, float, karena kolomnya float sejak ada nilai kosong.',
      ),
      code(
        'python',
        `
        df["jumlah"].mean(), df["jumlah"].mean(skipna=False)
        `,
      ),
      code('text', `(np.float64(1.2212389380530972), np.float64(nan))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Perilaku ini kebalikan dari NumPy. Di sub-bab 3.6 kategori Python untuk Data, `np.sum` atas array berisi NaN menghasilkan NaN, sehingga masalahnya langsung terlihat, dan kamu harus sengaja memakai `np.nansum` untuk melewatinya. pandas memilih sebaliknya, melewati secara bawaan, dan hanya `skipna=False` yang membuat kekosongan itu terlihat lagi.',
      ),
      p(
        'Kedua pilihan itu masuk akal untuk kegunaannya masing-masing, tetapi akibatnya untuk laporan sama. Setiap angka yang dihitung pandas dari kolom yang punya nilai kosong harus disertai keterangan berapa baris yang dilewati. Kalimat yang jujur untuk Bu Rina adalah 1.518 gelas dan potong dari 1.243 baris, ditambah 5 baris yang jumlahnya tidak tercatat.',
      ),

      h2('3. Membuang, mengisi, atau membiarkan'),
      p(
        'Ada empat hal yang bisa dilakukan pada lima nilai kosong itu. Dimas mencoba semuanya pada salinan data, lalu membandingkan akibatnya.',
      ),
      code(
        'python',
        `
        df.dropna().shape, df.dropna(subset=["jumlah"]).shape
        `,
      ),
      code('text', `((1235, 9), (1243, 9))`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Hasil pertama membuktikan bahaya `dropna` tanpa argumen. Yang dibuang 13 baris, bukan 5, karena delapan baris dengan `metode_bayar` kosong ikut terbuang, padahal jumlah dan harganya lengkap. `subset=["jumlah"]` membatasi pembuangan ke kolom yang memang dimaksud, dan menyisakan 1.243 baris.',
      ),
      code(
        'python',
        `
        df["jumlah"].fillna(0).sum(), df["jumlah"].fillna(df["jumlah"].median()).sum()
        `,
      ),
      code('text', `(np.float64(1518.0), np.float64(1523.0))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Mengisi dengan nol tidak mengubah total, karena nol memang tidak menambah apa-apa. Tetapi isinya sekarang berbohong. Kolom itu kini berkata kelima struk menjual nol gelas, padahal struk hanya dicetak bila ada yang dibeli. Median kolom `jumlah` adalah 1, sehingga mengisi dengan median menambah tepat 5, menjadi 1.523. Angka itu masuk akal, karena 1.013 dari 1.243 baris memang berjumlah 1, tetapi tetap tebakan.',
      ),
      table(
        ['Pilihan', 'Total gelas', 'Yang terjadi pada lima baris', 'Masalahnya'],
        [
          [
            '`dropna(subset=["jumlah"])`',
            '1.518',
            'Hilang dari data',
            'Lima penjualan yang nyata ikut hilang, termasuk dari hitungan per menu',
          ],
          ['`fillna(0)`', '1.518', 'Tercatat menjual nol', 'Data mengatakan sesuatu yang mustahil'],
          [
            'Isi median, `fillna(1)`',
            '1.523',
            'Tercatat menjual satu',
            'Tebakan yang tercampur dengan data asli, tidak bisa dibedakan lagi',
          ],
          [
            'Dibiarkan kosong',
            '1.518',
            'Tetap ada, jumlahnya tidak diketahui',
            'Setiap laporan harus menyebut 5 baris yang dilewati',
          ],
        ],
        'Total dari keluaran asli kernel di atas',
      ),
      p(
        'Dimas memilih baris terakhir. Kelima penjualan tetap ada di data, dan kekosongannya tetap terlihat, sehingga sub-bab 1.7 masih bisa menanganinya bersama jumlah lain yang tidak masuk akal. Ini bukan aturan umum. Di machine learning, misalnya, banyak model di scikit-learn tidak menerima nilai kosong, sehingga imputasi sering diperlukan, dan kategori ketiga membahas cara melakukannya tanpa menipu diri sendiri. Yang menjadi aturan umum adalah alasannya. Pilihan diambil dari arti kekosongan itu, bukan dari kebiasaan.',
      ),

      h2('4. Int64, bilangan bulat yang boleh kosong'),
      p(
        'Membiarkan kosong menyisakan satu gangguan, kolom `jumlah` tetap float. Jumlah gelas tidak pernah 1,5, dan hasil `sum` yang tertulis `1518.0` membingungkan pembaca laporan. Error `IntCastingNaNError` di sub-bab 1.1 menawarkan jalan keluarnya, dtype yang mendukung nilai kosong, `Int64`.',
      ),
      code(
        'python',
        `
        j = df["jumlah"].astype("Int64")
        j.isna().sum(), j.dtype, j.sum()
        `,
      ),
      code('text', `(np.int64(5), Int64Dtype(), np.int64(1518))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Kelima nilai kosong tetap kosong, dtype-nya `Int64Dtype()`, dan hasil `sum` kini bilangan bulat 1518 tanpa `.0`. `j[j.isna()]` menampilkan kelima baris dengan tanda `<NA>`, bukan `NaN`. Tanda baru ini punya aturannya sendiri.',
      ),
      code('python', `pd.NA + 1, pd.NA == 1`),
      code('text', `(<NA>, <NA>)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Apa pun yang dihitung dengan `pd.NA` menghasilkan `pd.NA` lagi, termasuk perbandingan. Pertanyaan apakah sesuatu yang tidak diketahui sama dengan 1 dijawab tidak diketahui, bukan benar atau salah. Konsekuensinya penting untuk sub-bab berikutnya. Saringan `j > 0` berisi `<NA>` di lima baris itu, dengan dtype `BooleanDtype`, dan pandas memperlakukan `<NA>` di dalam saringan sebagai tidak terpilih. `len(j[j > 0])` menghasilkan 1237, yaitu 1.248 dikurangi 5 kosong, 3 nol, dan 3 negatif. Kelima baris kosong ikut tersisih tanpa disebut, sama diamnya dengan `sum`.',
      ),

      h2('5. Nilai kosong di kolom teks'),
      code(
        'python',
        `
        df[df["metode_bayar"].isna()][["no_struk", "tanggal", "menu", "metode_bayar"]]
        `,
      ),
      code(
        'text',
        `
             no_struk     tanggal        menu metode_bayar
        130      5323  2026-03-05  americano           NaN
        485      6208  2026-03-15   Americano          NaN
        634      6534  2026-03-18   Croissant          NaN
        676      6615  2026-03-19   Teh tarik          NaN
        685      6635  2026-03-19   Kopi susu          NaN
        694      6647  19/03/2026  americano           NaN
        737      6727  2026-03-20   Teh tarik          NaN
        779      6823  2026-03-21  Roti bakar          NaN
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Delapan transaksi tidak mencatat cara bayarnya. Perhatikan `americano` di baris 130 dan 694 yang tampak bergeser satu huruf ke kiri. Itu spasi di akhir teks, kerusakan menu dari sub-bab 1.1 yang kebetulan terlihat di sini. Lihat juga baris 694, yang sekaligus punya tanggal bergaris miring, nama menu huruf kecil, dan cara bayar kosong. Kerusakan sering menumpuk di baris yang sama, dan itu alasan setiap perbaikan di bab ini dikerjakan pada seluruh kolom, bukan dengan menyunting baris satu per satu.',
      ),
      p(
        'Keputusan untuk kolom ini berbeda dengan `jumlah`. Cara bayar tidak dipakai untuk menghitung omzet, jadi baris-barisnya tidak perlu disisihkan. Yang perlu dijaga adalah laporan per cara bayar. Bila kosongnya dibiarkan, `value_counts()` diam-diam melewati delapan transaksi seperti di Coba sendiri sub-bab 1.1. Solusinya, beri label yang jujur.',
      ),
      code(
        'python',
        `
        df["metode_bayar"].fillna("Tidak tercatat").value_counts()
        `,
      ),
      code(
        'text',
        `
        metode_bayar
        QRIS              689
        Tunai             367
        Debit             184
        Tidak tercatat      8
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Label `Tidak tercatat` bukan tebakan. Ia menyatakan dengan kata-kata apa yang sebelumnya dinyatakan oleh sel kosong, sehingga muncul di setiap tabel dan grafik tanpa perlu `dropna=False`. Bandingkan dengan mengisinya dengan `QRIS`, cara bayar yang paling sering. Itu tebakan, dan tebakan itu akan menambah porsi QRIS di laporan bulanan tanpa seorang pun tahu.',
      ),

      h2('6. Memeriksa kosong dengan cara yang benar'),
      p(
        'Dimas sempat menulis saringan kosong dengan cara yang terasa paling wajar bagi pemula Python.',
      ),
      code(
        'python',
        `
        (df["metode_bayar"] == None).sum(), df["metode_bayar"].isna().sum()
        `,
      ),
      code('text', `(np.int64(0), np.int64(8))`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Membandingkan dengan `None` menghasilkan nol, padahal ada delapan nilai kosong. Tidak ada error. Nilai kosong di pandas bukan `None`, dan perbandingan dengan nilai kosong tidak pernah menghasilkan benar. Bahkan NaN tidak sama dengan dirinya sendiri.',
      ),
      code(
        'python',
        `
        import numpy as np
        np.nan == np.nan, pd.isna(np.nan)
        `,
      ),
      code('text', `(False, True)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Satu-satunya cara yang bisa diandalkan adalah method dan fungsi yang memang dibuat untuk itu, `isna` dan kebalikannya `notna`, atau `pd.isna` untuk satu nilai. Keduanya mengenali `NaN`, `None`, dan `pd.NA` sekaligus, sehingga kamu tidak perlu tahu tanda kosong mana yang dipakai kolom itu.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu sebelum menjalankan. Bila `df.dropna()` membuang 13 baris, berapa baris yang dibuang `df.dropna(subset=["metode_bayar"])`? Lalu periksa dengan `len(df) - len(...)`.',
      ),
      p(
        'Jawabannya 8, sesuai banyaknya cara bayar kosong. Karena 5 ditambah 8 sama dengan 13, tidak ada satu baris pun yang kosong di kedua kolom sekaligus. Itu juga temuan. Seandainya jumlahnya kurang dari 13, artinya ada baris yang kehilangan dua informasi dan perlu diperiksa lebih teliti. Lalu coba `df["jumlah"].astype("Int64").head(3)`. Tiga baris pertama tertulis `1` tanpa `.0`, dengan `dtype: Int64` di bawahnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Kosong berbeda dengan nol. Lihat baris yang kosong dulu sebelum memutuskan apa pun.',
        '`sum`, `mean`, dan perhitungan pandas lainnya melewati nilai kosong secara bawaan. `count` dibanding `len` menunjukkan berapa yang dilewati, dan `skipna=False` membuatnya terlihat.',
        '`dropna()` tanpa `subset` membuang baris yang kosong di kolom mana pun, termasuk kolom yang tidak kamu pedulikan.',
        '`fillna(0)` pada jumlah membuat data berbohong, dan mengisi dengan median atau rata-rata adalah imputasi, tebakan yang bercampur dengan data asli.',
        '`Int64` menyimpan bilangan bulat yang boleh kosong, dengan tanda `<NA>`.',
        'Kosong di kolom teks bisa diberi label jujur seperti `Tidak tercatat`, supaya tidak hilang dari hitungan.',
        'Periksa kosong dengan `isna` dan `notna`, tidak pernah dengan `== None` atau `== np.nan`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menambahkan satu tabel keputusan di notebook-nya, tepat di bawah daftar kerusakan. Tabel ini yang dibaca Bu Rina, bukan kodenya.',
      ),
      table(
        ['Kolom', 'Kosong', 'Keputusan', 'Alasan'],
        [
          [
            '`jumlah`',
            '5',
            'Dibiarkan kosong, dtype `Int64`, ditandai untuk diperiksa',
            'Penjualannya nyata, angkanya tidak bisa ditebak',
          ],
          [
            '`metode_bayar`',
            '8',
            'Diisi `Tidak tercatat`',
            'Tidak dipakai menghitung uang, tetapi harus tetap terlihat di laporan',
          ],
        ],
      ),
      steps(
        {
          title: 'Hitung kosong per kolom',
          body: '`df.isna().sum()`, dan bandingkan `dropna()` dengan dan tanpa `subset` untuk melihat apakah kekosongannya menumpuk di baris yang sama.',
        },
        {
          title: 'Lihat barisnya',
          body: 'Apakah kolom lain di baris itu lengkap? Baris yang hampir lengkap jarang layak dibuang.',
        },
        {
          title: 'Tanyakan arti kekosongannya',
          body: 'Tidak tercatat, tidak berlaku, atau memang nol? Masing-masing butuh perlakuan berbeda.',
        },
        {
          title: 'Putuskan per kolom dan tulis alasannya',
          body: 'Buang, isi dengan label, isi dengan tebakan, atau biarkan. Keputusan tanpa alasan tertulis akan diubah orang berikutnya tanpa sadar.',
        },
        {
          title: 'Bawa yang tidak bisa diputuskan ke pemilik data',
          body: 'Bu Rina meminta kepala cabang Depok mencocokkan lima struk itu dengan arsip struk kertas.',
        },
      ),
      p(
        'Langkah terakhir menghasilkan hal yang tidak bisa diberikan kode mana pun. Arsip struk kertas berisi jumlah yang sebenarnya, dan sub-bab 1.7 akan memperlihatkan bahwa data resmi di `transaksi.csv` memang berbeda dari ekspor ini tepat di baris-baris semacam itu.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        /tmp/ipykernel_7/4069619655.py:1: Pandas4Warning: 'int' is not supported as a fill value for str dtype. In a future version, calling fillna with an incompatible value will raise. Explicitly cast to a common dtype before filling.
        `,
        {
          caption:
            'Baris pertama peringatan asli dari df.fillna(0), pandas 3.1.0. Awalnya adalah nama file sementara milik kernel, berbeda di setiap komputer',
        },
      ),
      p(
        '`df.fillna(0)` tanpa nama kolom mengisi nol ke semua kolom, termasuk kolom teks seperti `metode_bayar`. pandas 3 memperingatkan bahwa angka bukan isian yang cocok untuk kolom ber-dtype `str`, dan bahwa di versi mendatang ini akan menjadi error. Ia tetap mengerjakannya, dan akibatnya terlihat di `df.fillna(0)["metode_bayar"].value_counts()`, yang kini berisi cara bayar bernama `0` sebanyak 8, dan dtype kolomnya berubah menjadi `object`. Perbaikannya, sebut kolomnya dan pilih isian yang sejenis, misalnya `df["metode_bayar"].fillna("Tidak tercatat")`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Pandas4Warning: 'int' is not supported as a fill value for str dtype`",
            '`fillna` angka di kolom teks',
            'Isi per kolom dengan nilai sejenis',
          ],
          [
            '`IntCastingNaNError: Cannot convert non-finite values`',
            '`astype("int64")` pada kolom yang masih kosong',
            '`astype("Int64")`, atau putuskan nasib kosongnya dulu',
          ],
          [
            'Tidak ada error, `== None` menghitung nol',
            'Nilai kosong pandas bukan `None`',
            '`isna()`',
          ],
          [
            'Tidak ada error, total terlihat wajar',
            '`sum` melewati nilai kosong',
            'Bandingkan `count()` dengan `len()`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            '`df.dropna()` untuk membersihkan',
            'Satu perintah, data langsung bersih',
            'Baris yang kosong di kolom tak penting ikut terbuang, 13 baris di file ini, bukan 5',
          ],
          [
            '`fillna(0)` untuk jumlah dan angka lain',
            'Totalnya tidak berubah',
            'Data kini menyatakan sesuatu yang tidak pernah terjadi',
          ],
          [
            'Mengisi dengan rata-rata karena tutorial melakukannya',
            'Terdengar ilmiah',
            'Tebakan bercampur dengan data asli dan tidak bisa dibedakan lagi',
          ],
          [
            'Melaporkan hasil `sum` tanpa keterangan',
            'Angkanya tidak kosong',
            'Pembaca tidak tahu ada baris yang dilewati',
          ],
          [
            'Menyaring kosong dengan `== None` atau `== np.nan`',
            'Begitu cara Python biasa',
            'Hasilnya selalu tidak ada yang cocok, tanpa error',
          ],
        ],
      ),
      p(
        'Kesalahan pertama yang paling sering. `dropna()` tanpa argumen terlihat seperti tombol bersihkan, padahal ia membuang berdasarkan kolom yang mungkin tidak kamu pedulikan. Biasakan selalu menulis `subset`, walau kolomnya hanya satu.',
      ),
      callout(
        'tip',
        'Simpan keputusan di dekat kodenya',
        'Tabel keputusan di studi kasus ditulis di sel Markdown tepat di atas sel yang menjalankan `fillna` dan `astype`. Bila tiga bulan lagi seseorang bertanya kenapa jumlah dibiarkan kosong, jawabannya ada di satu layar yang sama dengan kodenya.',
      ),

      references(
        {
          label: 'Working with missing data',
          href: 'https://pandas.pydata.org/docs/user_guide/missing_data.html',
          source: 'pandas',
        },
        {
          label: 'Nullable integer data type',
          href: 'https://pandas.pydata.org/docs/user_guide/integer_na.html',
          source: 'pandas',
          note: 'Int64 dan pd.NA',
        },
        {
          label: 'pandas.DataFrame.dropna',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.dropna.html',
          source: 'pandas',
          note: 'Argumen subset dan how',
        },
        {
          label: 'pandas.DataFrame.fillna',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.fillna.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.sum',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.sum.html',
          source: 'pandas',
          note: 'Argumen skipna',
        },
        {
          label: 'pandas.isna',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.isna.html',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'baris-ganda',
    'Baris Ganda',
    12,
    'Menemukan dan membuang baris yang tercatat dua kali tanpa ikut membuang pesanan yang sah, dari arti satu baris data, duplicated dan argumen keep, drop_duplicates dan index yang berlubang, subset yang terlalu sempit, sampai membuktikan tidak ada struk yang hilang.',
    [
      p(
        'Dimas menceritakan 15 baris ganda dari sub-bab 1.1 kepada Rafi, rekannya di kantor pusat. Rafi menyarankan cara yang ia pakai di pekerjaan lamanya. "Nomor struk itu kan unik. Buang saja baris yang nomor struknya sama, beres." Dimas menjalankan `df.drop_duplicates(subset=["no_struk"])`, dan data yang tadinya 1.248 baris tinggal 841.',
      ),
      p(
        'Yang terbuang 407 baris, bukan 15. Dimas hampir mengirim hasil itu ke Bu Rina sebelum sadar bahwa angka 407 tidak cocok dengan apa pun di daftar kerusakannya. Saran Rafi tidak salah di pekerjaan lamanya, karena di sana satu baris memang satu struk. Di ekspor Kopi Pagi, satu baris adalah satu menu di dalam satu struk. Sub-bab ini dimulai dari pertanyaan yang seharusnya ditanyakan sebelum membuang apa pun, satu baris data ini mewakili apa.',
      ),

      terms(
        {
          term: 'baris ganda',
          meaning:
            'Baris yang mencatat kejadian yang sama lebih dari sekali, istilah Inggrisnya duplicate row. Baris ganda persis sama di semua kolom. Ada juga baris ganda yang tidak persis, misalnya salinan yang ejaan cabangnya berbeda, dan yang ini hanya tertangkap lewat kunci.',
        },
        {
          term: 'grain',
          meaning:
            'Arti satu baris di sebuah tabel, misalnya satu struk, satu menu dalam satu struk, atau satu pelanggan per hari. Istilah ini dipakai di dunia data warehouse dan jarang diterjemahkan. Grain menentukan kolom mana yang seharusnya tidak pernah berulang bersama-sama.',
        },
        {
          term: 'kunci',
          meaning:
            'Kolom atau gabungan kolom yang nilainya seharusnya unik untuk setiap baris, istilah Inggrisnya key. Untuk ekspor Kopi Pagi kuncinya gabungan `no_struk` dan `kode`, karena satu struk tidak pernah mencatat menu yang sama di dua baris. Jumlahnya ditulis di kolom `jumlah`.',
        },
        {
          term: 'drop_duplicates',
          meaning:
            'Method yang membuang baris ganda dan menyisakan satu. Argumen `subset` membatasi kolom yang dibandingkan, `keep` menentukan salinan mana yang disisakan, dan `ignore_index=True` memberi nomor index baru 0 sampai akhir.',
        },
        {
          term: 'keep',
          meaning:
            'Argumen `duplicated` dan `drop_duplicates` yang menentukan salinan mana yang dianggap ganda. `"first"`, bawaannya, menganggap kemunculan pertama asli dan sisanya ganda. `"last"` kebalikannya. `False` menandai semua anggota pasangan ganda, berguna untuk melihat pasangannya.',
        },
        {
          term: 'inplace',
          meaning:
            'Argumen lama di banyak method pandas yang mengubah objek asli alih-alih mengembalikan objek baru. Catatan rilis pandas 3.1.0 menyatakan argumen ini deprecated untuk `drop_duplicates`, `dropna`, `sort_values`, `reset_index`, dan beberapa method lain, artinya masih jalan tetapi akan dihapus.',
        },
      ),

      h2('1. Arti satu baris'),
      p(
        'Sebelum mencari baris ganda, tentukan dulu grain tabelnya. Di sub-bab 4.2 kategori Python untuk Data, Dimas sudah menemukan bahwa satu struk bisa berisi beberapa baris. Struk 4974 di awal ekspor ini contohnya, ia punya dua baris, satu kopi susu dan satu roti bakar. Keduanya sah, dan keduanya bernomor struk sama.',
      ),
      p(
        'Jadi grain ekspor ini adalah satu menu di dalam satu struk. Kuncinya gabungan `no_struk` dan `kode`. Nomor struk saja bukan kunci, karena memang boleh berulang. Kode menu saja juga bukan kunci, karena kopi susu dijual ratusan kali. Gabungan keduanya yang seharusnya tidak pernah berulang, karena mesin kasir menulis dua kopi susu sebagai satu baris berjumlah 2.',
      ),

      h2('2. duplicated dan keep'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("ekspor-kasir-depok-maret.csv")
        df.duplicated().sum(), df.duplicated(keep=False).sum(), df.duplicated(keep="last").sum()
        `,
      ),
      code('text', `(np.int64(15), np.int64(30), np.int64(15))`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      }),
      p(
        'Tanpa argumen, `duplicated` membandingkan semua kolom dan menandai 15 baris. Dengan `keep=False` yang ditandai 30, karena kedua anggota setiap pasangan ikut ditandai. Dengan `keep="last"` tetap 15, hanya saja yang ditandai salinan yang muncul lebih dulu. Lihat salah satu pasangannya.',
      ),
      code('python', `df.loc[[13, 14, 15]]`),
      code(
        'text',
        `
            no_struk     tanggal    jam cabang   kode       menu  jumlah  harga  \\
        13      5010  2026-03-01  12:12  Depok  TH-01  Teh tarik     1.0  12000
        14      5010  2026-03-01  12:12  Depok  TH-01  Teh tarik     1.0  12000
        15      5012  2026-03-01  12:22  Depok  KP-03      Latte     1.0  22000

           metode_bayar
        13         QRIS
        14         QRIS
        15         QRIS
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Baris 13 dan 14 sama persis, dan baris 15 sudah struk lain. `df.duplicated(keep="first").loc[[13, 14]].tolist()` menghasilkan `[False, True]`, sedangkan dengan `keep="last"` hasilnya `[True, False]`. Untuk baris yang sama persis, pilihan ini tidak mengubah isi data, hanya mengubah nomor index mana yang tersisa. Pilihan ini baru penting bila salinannya berbeda, misalnya ekspor kedua lebih benar daripada yang pertama.',
      ),

      h2('3. drop_duplicates dan index yang berlubang'),
      code(
        'python',
        `
        bersih = df.drop_duplicates()
        bersih.shape, bersih.index[:16].tolist()
        `,
      ),
      code('text', `((1233, 9), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Tersisa 1.233 baris, tepat 1.248 dikurangi 15, dan sama dengan banyaknya baris Depok bulan Maret di `transaksi.csv`. Tetapi lihat index-nya. Setelah 13 langsung 15, karena baris 14 yang terbuang membawa labelnya pergi. Ini lubang yang sama dengan hasil saringan di sub-bab 4.3 kategori Python untuk Data, dan `bersih.loc[14]` sekarang akan menjadi `KeyError`.',
      ),
      code(
        'python',
        `
        bersih = df.drop_duplicates(ignore_index=True)
        bersih.shape, bersih.index[-3:].tolist()
        `,
      ),
      code('text', `((1233, 9), [1230, 1231, 1232])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Dengan `ignore_index=True`, index diberi nomor baru 0 sampai 1232. Mulai dari sini, sub-bab berikutnya bekerja pada `bersih` hasil sel ini, karena setiap langkah pembersihan berikutnya lebih mudah diperiksa pada data yang tidak lagi berisi salinan.',
      ),

      h2('4. subset yang terlalu sempit'),
      p('Kembali ke saran Rafi. Bandingkan hasilnya dengan banyaknya struk berbeda.'),
      code(
        'python',
        `
        salah = df.drop_duplicates(subset=["no_struk"])
        salah.shape, df["no_struk"].nunique()
        `,
      ),
      code('text', `((841, 9), 841)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Ada 841 struk berbeda, dan `subset=["no_struk"]` menyisakan tepat satu baris per struk. Setiap struk yang berisi dua atau tiga menu kehilangan semua menu selain yang pertama. Dari 407 baris yang terbuang, hanya 15 yang benar-benar ganda. Sisanya, 392 baris, adalah pesanan sah. Roti bakar di struk 4974 ikut lenyap, dan laporan penjualan makanan Depok bulan Maret akan jauh lebih kecil dari kenyataan.',
      ),
      code('python', `df.duplicated(subset=["no_struk", "kode"]).sum()`),
      code('text', `np.int64(15)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Dengan kunci yang benar, `no_struk` dan `kode`, hasilnya 15, sama dengan pemeriksaan semua kolom. Kesamaan ini bukan kebetulan yang boleh dilewati. Ia membuktikan bahwa setiap pasangan ganda di file ini memang salinan persis. Seandainya pemeriksaan kunci menemukan lebih banyak, misalnya 17, artinya ada dua pasangan yang kuncinya sama tetapi isinya berbeda, misalnya ejaan cabangnya, dan pasangan seperti itu harus dilihat satu per satu sebelum dibuang.',
      ),

      h2('5. Membuktikan tidak ada yang hilang'),
      code(
        'python',
        `
        bersih.duplicated().sum(), bersih["no_struk"].nunique(), df["no_struk"].nunique()
        `,
      ),
      code('text', `(np.int64(0), 841, 841)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tiga angka ini adalah bukti yang Dimas sertakan di laporannya. Tidak ada baris ganda tersisa, dan banyaknya struk berbeda tetap 841 sebelum dan sesudah pembuangan, sehingga tidak ada satu struk pun yang hilang. Pembuangan baris ganda yang benar hanya mengurangi baris, tidak pernah mengurangi struk.',
      ),
      code('python', `bersih[bersih["jumlah"] >= 10]`),
      code(
        'text',
        `
              no_struk     tanggal    jam cabang   kode        menu  jumlah  harga  \\
        1183      7759  2026-03-30  15:35  Depok  MK-01  Roti bakar    10.0  16000

             metode_bayar
        1183         QRIS
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Dua baris berjumlah 10 dari sub-bab 1.1 kini tinggal satu, karena keduanya ternyata satu pasangan ganda. Jumlah 10 itu sendiri belum tentu benar, dan sub-bab 1.7 yang akan memutuskannya. Pembuangan baris ganda tidak memperbaiki isi baris, ia hanya memastikan setiap kejadian tercatat sekali.',
      ),
      p(
        'Karena 15 baris terbuang, sebagian hitungan di daftar kerusakan ikut bergeser. Dimas menghitung ulang semuanya pada `bersih`. Hanya dua yang berubah, cabang dengan ejaan salah turun dari 31 menjadi 30 baris, dan jumlah 10 dari 2 menjadi 1 baris. Harga bertuliskan Rp tetap 85, tanggal bergaris miring tetap 70, menu berakhiran spasi tetap 25, `Croisant` tetap 6, `jumlah` kosong tetap 5, nol atau negatif tetap 6, dan `metode_bayar` kosong tetap 8. Angka-angka inilah yang dipakai sub-bab 1.4 sampai 1.7.',
      ),

      h2('6. Kenapa tidak memakai inplace'),
      p(
        'Banyak tutorial lama menulis `df.drop_duplicates(inplace=True)`, supaya `df` berubah tanpa perlu ditulis ulang. Di pandas 3.1.0 cara itu masih jalan, tetapi memunculkan peringatan.',
      ),
      code(
        'text',
        `
        /tmp/ipykernel_7/2186946751.py:1: Pandas4Warning: The inplace keyword in DataFrame.drop_duplicates is deprecated and will be removed in a future version (PDEP-8).
        See https://pandas.pydata.org/docs/dev/whatsnew/v3.1.0.html#deprecation-inplace for more details.
        `,
        {
          caption:
            'Dua baris pertama peringatan asli dari df.drop_duplicates(inplace=True), pandas 3.1.0. Awal baris pertama adalah nama file sementara milik kernel',
        },
      ),
      p(
        'Catatan rilis pandas 3.1.0 menjelaskan alasannya. Untuk method seperti `drop_duplicates`, `inplace` sebenarnya tidak pernah mengubah data di tempat. Ia hanya cara singkat untuk menulis ulang hasilnya ke nama yang sama, dan sejak Copy-on-Write di pandas 3.0, argumen itu juga tidak lagi diperlukan untuk menghindari salinan. Tulis hasilnya ke nama yang jelas, `bersih = df.drop_duplicates(ignore_index=True)`. Bentuk ini juga menjaga `df` tetap berisi data asli, sehingga perbandingan sebelum dan sesudah di bagian 5 masih bisa dijalankan.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dulu, berapa baris yang tersisa dari `df.drop_duplicates(subset=["no_struk", "kode"])`? Lalu jalankan `df.drop_duplicates()` tanpa menyimpan hasilnya ke nama apa pun, dan periksa `len(df)` sesudahnya.',
      ),
      table(
        ['Perintah', 'Hasil asli kernel'],
        [
          ['`len(df.drop_duplicates(subset=["no_struk", "kode"]))`', '1233'],
          ['`df.drop_duplicates()` lalu `len(df)` di sel yang sama', '1248'],
        ],
        'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      ),
      p(
        'Hasil pertama 1.233, sama dengan pembuangan berdasarkan semua kolom, karena kuncinya benar dan setiap salinan persis. Hasil kedua sering mengejutkan pemula. `df` masih 1.248 baris, karena `drop_duplicates` mengembalikan DataFrame baru, dan DataFrame baru itu tidak disimpan ke nama apa pun. Sel berjalan tanpa error, dan baris gandanya tetap di tempat.',
      ),

      h2('Rangkuman'),
      ul(
        'Tentukan grain tabel dulu, satu baris mewakili apa. Dari situ kuncinya bisa ditentukan.',
        '`duplicated()` menandai baris ganda, dan `keep=False` menandai semua anggota pasangan untuk dilihat.',
        '`drop_duplicates()` membuang salinannya. `ignore_index=True` mencegah index yang berlubang.',
        '`subset` yang terlalu sempit membuang baris sah. Di ekspor ini, `subset=["no_struk"]` membuang 407 baris padahal yang ganda hanya 15.',
        'Bandingkan pemeriksaan semua kolom dengan pemeriksaan kunci. Bila hasilnya berbeda, ada salinan yang isinya tidak persis sama.',
        'Buktikan dengan `nunique` pada kolom yang tidak boleh berkurang, misalnya nomor struk.',
        'Simpan hasil ke nama baru, jangan memakai `inplace`, yang deprecated di pandas 3.1.0.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina bertanya dari mana baris ganda itu berasal. Kepala cabang Depok menjelaskan bahwa mesin kasir lama kadang membeku di tengah ekspor, lalu ekspornya diulang dari struk terakhir yang ia ingat, sehingga beberapa struk tertulis dua kali. Penjelasan itu cocok dengan temuan Dimas. Salinannya persis sama, dan letaknya selalu tepat di bawah baris aslinya.',
      ),
      steps(
        {
          title: 'Tulis grain dan kuncinya',
          body: 'Satu baris adalah satu menu dalam satu struk, kuncinya `no_struk` dan `kode`. Tulis ini di sel Markdown, karena orang berikutnya akan tergoda memakai `no_struk` saja.',
        },
        {
          title: 'Hitung dua cara',
          body: '`df.duplicated().sum()` dan `df.duplicated(subset=kunci).sum()`. Sama berarti salinannya persis. Berbeda berarti ada salinan yang perlu dilihat satu per satu.',
        },
        {
          title: 'Lihat beberapa pasangan',
          body: '`df[df.duplicated(keep=False)].head(6)`. Pastikan pasangannya memang tidak mungkin dua kejadian berbeda.',
        },
        {
          title: 'Buang ke nama baru',
          body: '`bersih = df.drop_duplicates(ignore_index=True)`, tanpa `inplace`.',
        },
        {
          title: 'Buktikan',
          body: 'Selisih baris sama dengan banyaknya ganda, tidak ada ganda tersisa, dan `nunique` kolom struk tidak berubah.',
        },
      ),
      p(
        'Untuk ekspor bulan berikutnya, Bu Rina meminta satu hal lagi. Bila pemeriksaan kunci suatu saat lebih besar dari pemeriksaan semua kolom, notebook harus berhenti dan menampilkan pasangannya, bukan membuangnya diam-diam. Permintaan ini menjadi bagian dari fungsi yang menjalankan seluruh langkah pembersihan di sub-bab 1.7.',
      ),

      h2('Saat error-nya muncul'),
      code('python', `df.drop_duplicates(subset="no_strk")`),
      code(
        'text',
        `
        KeyError: Index(['no_strk'], dtype='str')
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Nama kolom di `subset` salah ketik. Pesannya menampilkan nama yang tidak ditemukan di dalam `Index([...])`, karena `subset` bisa berisi beberapa nama dan pandas menyebut semua yang tidak ada. Salin nama kolom dari `df.columns` untuk menghindarinya.',
      ),
      code('python', `df.duplicated(keep="none")`),
      code(
        'text',
        `
        ValueError: keep must be either "first", "last" or False
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Untuk menandai semua anggota pasangan, `keep` diisi `False` tanpa tanda kutip, nilai boolean Python, bukan teks `"none"` atau `"False"`. Pesannya menyebut ketiga pilihan yang sah.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`KeyError: Index(['no_strk'], dtype='str')`",
            'Nama kolom di `subset` salah ketik',
            'Salin dari `df.columns`',
          ],
          [
            '`ValueError: keep must be either "first", "last" or False`',
            'Nilai `keep` berupa teks yang tidak dikenal',
            '`keep=False` tanpa kutip',
          ],
          [
            '`Pandas4Warning: The inplace keyword ... is deprecated`',
            '`inplace=True`',
            'Simpan hasilnya ke nama baru',
          ],
          [
            'Tidak ada error, baris berkurang jauh lebih banyak dari dugaan',
            '`subset` tidak mencakup seluruh kunci',
            'Tentukan grain dan kuncinya dulu',
          ],
          [
            'Tidak ada error, baris ganda tetap ada',
            'Hasil `drop_duplicates` tidak disimpan',
            'Tulis `bersih = df.drop_duplicates(...)`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            '`subset=["no_struk"]` karena nomor struk terasa unik',
            'Satu struk memang satu transaksi',
            'Satu struk berisi beberapa baris, 392 pesanan sah ikut terbuang',
          ],
          [
            'Membuang ganda tanpa melihat pasangannya',
            'Sama persis pasti salinan',
            'Dua pembeli berbeda bisa saja membeli hal yang sama di menit yang sama bila grain-nya tidak mencatat nomor struk',
          ],
          [
            'Hanya memeriksa ganda di semua kolom',
            'Ganda berarti sama persis',
            'Salinan dengan ejaan berbeda lolos. Periksa juga lewat kunci',
          ],
          [
            '`df.drop_duplicates()` tanpa menyimpan hasil',
            'Sel berjalan tanpa error',
            '`df` tidak berubah',
          ],
          [
            'Tidak memeriksa ulang setelah membuang',
            'Perintahnya sudah benar',
            'Tidak ada bukti bahwa tidak ada struk yang hilang',
          ],
        ],
      ),
      p(
        'Kesalahan kedua layak dipikirkan lebih lama. Di ekspor Kopi Pagi, dua baris yang sama persis pasti salinan, karena nomor struknya ikut sama. Di tabel yang tidak punya kolom pengenal seperti nomor struk, misalnya catatan jumlah pengunjung per jam, dua baris yang sama bisa saja dua kejadian nyata. Karena itu grain selalu diputuskan lebih dulu, sebelum `drop_duplicates` dijalankan.',
      ),

      references(
        {
          label: 'pandas.DataFrame.duplicated',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.duplicated.html',
          source: 'pandas',
          note: 'Argumen keep dan subset',
        },
        {
          label: 'pandas.DataFrame.drop_duplicates',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html',
          source: 'pandas',
          note: 'Argumen ignore_index',
        },
        {
          label: 'pandas.Series.nunique',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.nunique.html',
          source: 'pandas',
        },
        {
          label: "What's new in 3.1.0",
          href: 'https://pandas.pydata.org/docs/whatsnew/v3.1.0.html',
          source: 'pandas',
          note: 'Bagian Deprecated inplace keyword for various methods',
        },
      ),
    ],
  ),
  written(
    'tipe-data',
    'Mengubah Tipe Data',
    12,
    'Mengubah harga bertuliskan Rp menjadi angka, dari astype dan to_numeric yang menolak, errors coerce yang menghilangkan error tetapi tidak menghilangkan masalah, pembersihan setengah jalan yang membuat harga seribu kali lebih kecil, pola regex untuk membuang selain angka, sampai membuktikan hasilnya dan menghitung omzet sementara.',
    [
      p(
        'Baris ganda sudah dibuang, dan Dimas akhirnya bisa menghitung omzet. Hanya satu yang menghalangi, kolom `harga` masih berupa teks. Ia mencari cara mengubah teks menjadi angka dan menemukan saran yang terlihat sempurna, `pd.to_numeric(..., errors="coerce")`. Tidak ada error, dan omzet Depok bulan Maret keluar, 19.017.000.',
      ),
      p(
        'Angka itu salah sekitar lima juta rupiah, dan tidak ada apa pun di layar yang memberi tahu Dimas. Sub-bab ini mengubah `harga` menjadi angka dengan cara yang tidak kehilangan satu harga pun, dan memperlihatkan dua jalan pintas yang menghasilkan angka salah tanpa error. Kodenya melanjutkan `bersih` dari sub-bab 1.3, yaitu ekspor Depok tanpa baris ganda.',
      ),

      terms(
        {
          term: 'astype',
          meaning:
            'Method untuk mengubah dtype seluruh kolom, misalnya `astype("int64")`. Ia menolak dengan error bila ada satu saja nilai yang tidak bisa diubah, dan itu justru sifat yang baik.',
        },
        {
          term: 'to_numeric',
          meaning:
            'Fungsi pandas untuk mengubah teks menjadi angka, ditulis `pd.to_numeric(kolom)`. Bawaannya juga menolak dengan error. Argumen `errors="coerce"` mengubah sikap itu, nilai yang gagal diubah diganti NaN tanpa pesan apa pun.',
        },
        {
          term: 'coerce',
          meaning:
            'Bahasa Inggris untuk memaksa. Di pandas berarti memaksa konversi tetap jalan dengan mengganti nilai yang gagal menjadi kosong. Berguna, asalkan banyaknya nilai yang menjadi kosong selalu dihitung.',
        },
        {
          term: 'regex',
          meaning:
            'Singkatan regular expression, bahasa kecil untuk menulis pola teks. `\\D` adalah pola untuk satu karakter apa pun yang bukan digit angka. Dokumentasi modul `re` menyebut, untuk teks biasa, digit di sini termasuk angka dari aksara lain, dan baru sama persis dengan 0 sampai 9 bila flag ASCII dipakai. Python menyediakan regex lewat modul `re`, dan method `str` pandas memakainya bila diminta.',
        },
        {
          term: 'raw string',
          meaning:
            'Teks Python yang diawali huruf `r`, misalnya `r"\\D"`. Garis miring terbalik di dalamnya dibaca apa adanya, tidak sebagai awal karakter khusus. Dokumentasi modul `re` menganjurkan raw string untuk menulis pola regex.',
        },
      ),

      h2('1. Dua cara yang menolak'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("ekspor-kasir-depok-maret.csv")
        bersih = df.drop_duplicates(ignore_index=True)
        bersih["harga"].astype("int64")
        `,
      ),
      code(
        'text',
        `
        ValueError: invalid literal for int() with base 10: 'Rp22.000'
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      code('python', `pd.to_numeric(bersih["harga"])`),
      code(
        'text',
        `
        ValueError: Unable to parse string 'Rp22.000' at position 10
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Keduanya menolak, dan keduanya menyebut nilai pertama yang tidak bisa diubah. `to_numeric` bahkan menyebut posisinya, baris ke-10. Error seperti ini bukan musuh. Ia memberi tahu bahwa kolom itu belum siap, dan menunjuk contoh yang bisa langsung kamu lihat dengan `bersih["harga"].iloc[10]`.',
      ),

      h2('2. errors coerce, error hilang tetapi masalahnya tidak'),
      code(
        'python',
        `
        coba = pd.to_numeric(bersih["harga"], errors="coerce")
        coba.isna().sum(), coba.dtype, coba.sum()
        `,
      ),
      code('text', `(np.int64(85), dtype('float64'), np.float64(19017000.0))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Inilah sumber angka 19.017.000. `errors="coerce"` mengubah 85 harga yang bertuliskan Rp menjadi NaN, dan `sum` dari sub-bab 1.2 melewati NaN tanpa pemberitahuan. Omzet Dimas kehilangan 85 baris transaksi. Kolomnya juga menjadi float, karena ada nilai kosong.',
      ),
      p(
        'Aturannya sederhana. Setiap kali memakai `errors="coerce"`, hitung nilai kosong sebelum dan sesudahnya. Kolom `harga` tidak punya satu pun nilai kosong sebelum diubah, jadi 85 nilai kosong sesudahnya adalah 85 harga yang gagal dibaca, bukan harga yang memang tidak ada. Bila selisihnya bukan nol, kembali ke `unique` untuk melihat kenapa.',
      ),

      h2('3. Membersihkan setengah jalan'),
      p(
        'Dimas lalu membuang tulisan yang ia lihat di sub-bab 1.1 satu per satu, yaitu `Rp`, `,-`, dan spasi.',
      ),
      code(
        'python',
        `
        setengah = bersih["harga"].str.replace("Rp", "").str.replace(",-", "").str.strip()
        setengah.unique()
        `,
      ),
      code(
        'text',
        `
        <StringArray>
        [ '17000',  '16000',  '12000',  '22000',  '15000', '22.000', '15.000',
          '20000',  '13000', '13.000', '17.000', '16.000', '20.000', '12.000']
        Length: 14, dtype: str
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Rp dan tanda strip sudah hilang, tetapi titik ribuan masih ada. Masalahnya, `to_numeric` tidak menolak `22.000`.',
      ),
      code('python', `pd.to_numeric(setengah).value_counts().sort_index()`),
      code(
        'text',
        `
        harga
        12.0        10
        13.0         7
        15.0        13
        16.0        10
        17.0        23
        20.0        12
        22.0        10
        12000.0    190
        13000.0    102
        15000.0    132
        16000.0    164
        17000.0    241
        20000.0    154
        22000.0    165
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tidak ada error, dan inilah yang paling berbahaya di sub-bab ini. Python dan pandas memakai titik sebagai tanda desimal, seperti dibahas di sub-bab 2.1 kategori Python untuk Data, sehingga `22.000` dibaca dua puluh dua koma nol nol nol, yaitu 22. Ke-85 harga itu kini seribu kali lebih kecil dari seharusnya. Jumlah baris ketujuh harga kecil di tabel ini 85, persis banyaknya harga bertuliskan Rp.',
      ),
      p(
        'Kesalahan ini hanya tertangkap karena Dimas melihat `value_counts`, bukan `sum`. Total omzet dengan harga 22 alih-alih 22.000 tetap terlihat seperti angka jutaan yang wajar, hanya sedikit lebih kecil.',
      ),

      h2('4. Pola untuk membuang semua yang bukan angka'),
      p(
        'Daripada mendaftar setiap tulisan yang harus dibuang, lebih aman menyebut apa yang harus disisakan, yaitu angka. Pola regex `\\D` cocok dengan satu karakter apa pun yang bukan digit angka, termasuk R, p, titik, koma, strip, dan spasi. Mengganti semua yang cocok dengan teks kosong menyisakan angkanya saja. Tetapi ada satu jebakan lagi.',
      ),
      code('python', `bersih["harga"].str.replace(r"\\D", "").unique()[:6]`),
      code(
        'text',
        `
        <StringArray>
        ['17000', '16000', '12000', '22000', '15000', 'Rp22.000']
        Length: 6, dtype: str
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`Rp22.000` masih utuh. Tanpa `regex=True`, `str.replace` mencari teks `\\D` secara harfiah, garis miring terbalik lalu huruf D, dan tentu tidak menemukannya di mana pun. Sekali lagi tidak ada error. Dokumentasi `str.replace` menyebut bawaan argumen `regex` adalah `False`, jadi pola harus diminta dengan sengaja.',
      ),
      code(
        'python',
        `
        angka = bersih["harga"].str.replace(r"\\D", "", regex=True)
        angka.unique(), angka.str.len().value_counts()
        `,
      ),
      code(
        'text',
        `
        (<StringArray>
         ['17000', '16000', '12000', '22000', '15000', '20000', '13000']
         Length: 7, dtype: str,
         harga
         5    1233
         Name: count, dtype: int64)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tersisa tujuh harga berbeda, sesuai tujuh menu, dan semua 1.233 nilai tepat lima karakter. Pemeriksaan panjang tidak cukup untuk tanggal di sub-bab 1.1, tetapi di sini ia berguna sebagai pemeriksaan kedua, karena harga Kopi Pagi memang semuanya puluhan ribu.',
      ),

      h2('5. Mengubah, lalu membuktikan'),
      code(
        'python',
        `
        bersih["harga"] = angka.astype("int64")
        bersih["harga"].dtype, bersih["harga"].min(), bersih["harga"].max()
        `,
      ),
      code('text', `(dtype('int64'), np.int64(12000), np.int64(22000))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Konversi terakhir memakai `astype`, bukan `to_numeric` dengan coerce. Bila suatu saat ekspor bulan berikutnya punya gaya penulisan baru yang tidak tertangani pola tadi, `astype` akan menolak dengan error, dan itu yang diinginkan. Rentangnya 12.000 sampai 22.000, sama dengan `transaksi.csv`. Bukti yang lebih tajam datang dari kolom yang sudah terbukti bersih di sub-bab 1.1, yaitu `kode`.',
      ),
      code('python', `bersih[["kode", "harga"]].value_counts().sort_index()`),
      code(
        'text',
        `
        kode   harga
        KP-01  17000    264
        KP-02  15000    145
        KP-03  22000    175
        MK-01  16000    174
        MK-02  20000    166
        TH-01  12000    200
        TH-02  13000    109
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Setiap kode tepat berpasangan dengan satu harga. Seandainya pembersihan setengah jalan di bagian 3 yang dipakai, KP-03 akan berpasangan dengan dua harga, 22 dan 22.000. Pemeriksaan pasangan seperti ini menangkap kesalahan skala yang lolos dari `sum` dan dari rentang minimum dan maksimum yang hanya melihat ujung-ujungnya.',
      ),

      h2('6. jumlah sebagai Int64, dan omzet sementara'),
      code(
        'python',
        `
        bersih["jumlah"] = bersih["jumlah"].astype("Int64")
        omzet = (bersih["jumlah"] * bersih["harga"]).sum()
        omzet, type(omzet)
        `,
      ),
      code('text', `(np.int64(24731000), numpy.int64)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Sesuai keputusan sub-bab 1.2, `jumlah` diubah menjadi `Int64` dan lima nilai kosongnya tetap kosong. Perkalian `Int64` dengan `int64` menghasilkan `Int64`, dan kelima baris itu menghasilkan `<NA>` yang dilewati `sum`. Omzetnya 24.731.000, bilangan bulat tanpa `.0`, sekitar 5,7 juta lebih besar dari angka coerce di awal sub-bab.',
      ),
      p(
        'Dimas menyebutnya omzet sementara, dan menuliskan kata itu di laporannya. Angka ini masih melewati lima jumlah kosong, dan masih memasukkan tiga jumlah nol, tiga jumlah negatif, dan satu jumlah 10 yang belum diputuskan. Sub-bab 1.7 menyelesaikannya dan membandingkan hasil akhirnya dengan data resmi.',
      ),

      h2('Coba sendiri'),
      p(
        'Pola `\\D` membuang semua yang bukan angka, termasuk tanda desimal. Tebak hasil `pd.Series(["Rp 17.000,50"]).str.replace(r"\\D", "", regex=True)` sebelum menjalankannya.',
      ),
      code(
        'text',
        `
        0    1700050
        dtype: str
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tujuh belas ribu rupiah lima puluh sen menjadi satu juta tujuh ratus ribu lima puluh. Pola ini aman untuk Kopi Pagi hanya karena harganya selalu rupiah bulat, dan pemeriksaan panjang lima karakter di bagian 4 membuktikan asumsi itu untuk file ini. Untuk data yang punya sen, koma desimalnya harus diubah menjadi titik lebih dulu, dan hasilnya diperiksa dengan cara yang sama. Lalu jalankan `bersih.describe()`. Kolom `harga` kini ikut dirangkum, dan kolom `jumlah` tertulis `count 1228.0`, yaitu 1.233 baris dikurangi lima yang kosong.',
      ),

      h2('Rangkuman'),
      ul(
        '`astype` dan `to_numeric` menolak teks yang tidak bisa diubah, dan pesan errornya menunjuk contoh nilai yang bermasalah.',
        '`errors="coerce"` mengubah nilai yang gagal menjadi NaN tanpa pesan. Selalu hitung nilai kosong sebelum dan sesudahnya.',
        'Titik di `22.000` dibaca sebagai tanda desimal. Pembersihan setengah jalan menghasilkan harga seribu kali lebih kecil tanpa error.',
        'Pola `\\D` dengan `regex=True` membuang semua yang bukan angka. Tanpa `regex=True`, polanya dicari secara harfiah dan tidak menemukan apa pun.',
        'Buktikan hasil konversi dengan kolom lain yang sudah bersih, misalnya pasangan kode dan harga, bukan hanya dengan total.',
        'Omzet yang masih melewati nilai kosong atau memasukkan nilai yang belum diputuskan disebut sementara.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Untuk pemeriksaan terakhir, Dimas membandingkan tujuh pasangan kode dan harga dengan [produk.csv](/data/kopi-pagi/produk.csv), daftar menu resmi Kopi Pagi beserta harga terbarunya. Enam cocok. Satu tidak, `produk.csv` mencatat Kopi susu 18.000, sedangkan ekspor Maret 17.000. Dimas hampir menandainya sebagai kerusakan, lalu teringat sub-bab 4.4 kategori Python untuk Data. Harga Kopi susu naik menjadi 18.000 pada 1 April 2026, dan `produk.csv` menyimpan harga terbaru, bukan harga yang berlaku di bulan Maret.',
      ),
      steps(
        {
          title: 'Lihat semua bentuk penulisan dulu',
          body: '`unique()` pada nilai yang gagal diubah, bukan hanya contoh pertama di pesan error.',
        },
        {
          title: 'Sebut apa yang disisakan, bukan apa yang dibuang',
          body: 'Pola `\\D` lebih tahan terhadap gaya penulisan baru daripada daftar `replace` satu per satu.',
        },
        {
          title: 'Ubah dengan cara yang menolak',
          body: '`astype("int64")` di langkah terakhir, supaya bentuk penulisan baru di bulan depan memunculkan error, bukan NaN.',
        },
        {
          title: 'Buktikan dengan kolom lain',
          body: 'Pasangan kode dan harga, rentang nilai, dan banyaknya nilai kosong sebelum dan sesudah.',
        },
        {
          title: 'Bandingkan dengan sumber lain, dengan memperhatikan waktunya',
          body: 'Daftar harga yang berlaku hari ini belum tentu berlaku di bulan yang sedang dibersihkan.',
        },
      ),
      p(
        'Langkah terakhir mengajarkan hal yang sering terlupa. Perbedaan dengan sumber lain belum tentu kerusakan. Kadang kedua sumber sama-sama benar, untuk waktu yang berbeda.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: invalid literal for int() with base 10: 'Rp22.000'`",
            '`astype` pada teks yang belum bersih',
            'Bersihkan dengan pola dulu, `astype` di langkah terakhir',
          ],
          [
            "`ValueError: Unable to parse string 'Rp22.000' at position 10`",
            '`to_numeric` pada teks yang belum bersih',
            'Lihat `unique()` nilai yang gagal, lalu bersihkan',
          ],
          [
            '`IntCastingNaNError: Cannot convert non-finite values`',
            '`astype("int64")` pada kolom yang punya nilai kosong',
            '`astype("Int64")`, sesuai sub-bab 1.2',
          ],
          [
            'Tidak ada error, total lebih kecil dari dugaan',
            '`errors="coerce"` mengubah sebagian nilai menjadi NaN',
            'Hitung nilai kosong sebelum dan sesudah',
          ],
          [
            'Tidak ada error, sebagian harga bernilai puluhan',
            'Titik ribuan dibaca sebagai titik desimal',
            'Buang semua yang bukan angka dengan pola `\\D`',
          ],
          [
            'Tidak ada error, `str.replace` tidak mengubah apa pun',
            'Pola regex tanpa `regex=True`',
            'Tambahkan `regex=True`',
          ],
        ],
      ),
      p(
        'Hanya dua baris pertama tabel ini yang berupa error. Empat sisanya adalah hasil salah yang berjalan mulus, dan semuanya tertangkap oleh pemeriksaan yang sama, melihat `unique` atau `value_counts` hasilnya, bukan hanya totalnya.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            '`errors="coerce"` supaya errornya hilang',
            'Sel berjalan dan angkanya keluar',
            '85 harga menjadi NaN dan dilewati `sum`, omzet kurang 5,7 juta',
          ],
          [
            'Membuang `Rp` lalu langsung mengubah ke angka',
            'Teksnya sudah terlihat seperti angka',
            '`22.000` dibaca 22',
          ],
          [
            'Menulis pola tanpa `regex=True`',
            'Polanya sudah benar',
            'Pola dicari sebagai teks biasa dan tidak ditemukan',
          ],
          [
            'Memakai `\\D` untuk data yang punya sen',
            'Berhasil di data rupiah bulat',
            'Koma desimal ikut terbuang, 17.000,50 menjadi 1.700.050',
          ],
          [
            'Memeriksa hasil dengan total saja',
            'Total terlihat wajar',
            'Kesalahan skala dan nilai yang hilang tidak terlihat di total',
          ],
        ],
      ),
      callout(
        'tip',
        'Error lebih baik daripada NaN yang diam',
        'Di langkah terakhir setiap konversi, pilih cara yang menolak. Notebook yang berhenti dengan error di bulan April karena ada gaya penulisan harga baru jauh lebih murah daripada laporan April yang diam-diam kehilangan puluhan transaksi.',
      ),

      references(
        {
          label: 'pandas.to_numeric',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.to_numeric.html',
          source: 'pandas',
          note: 'Argumen errors',
        },
        {
          label: 'pandas.Series.astype',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.astype.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.str.replace',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.str.replace.html',
          source: 'pandas',
          note: 'Bawaan regex adalah False',
        },
        {
          label: 'Working with text data',
          href: 'https://pandas.pydata.org/docs/user_guide/text.html',
          source: 'pandas',
        },
        {
          label: 're — Regular expression operations',
          href: 'https://docs.python.org/3.14/library/re.html',
          source: 'Python',
          note: 'Pola \\D dan anjuran raw string',
        },
      ),
    ],
  ),
  written(
    'teks-tidak-seragam',
    'Teks yang Tidak Seragam',
    12,
    'Menyeragamkan ejaan cabang dan menu dengan method str, dari urutan strip dan huruf kecil, title yang justru membuat ejaan baru, kamus pengganti untuk salah ketik, bedanya replace dan str.replace, sampai membuktikan hasilnya dengan nama menu yang dipulihkan dari kode.',
    [
      p(
        'Bu Rina ingin tahu menu apa yang paling laku di Depok bulan Maret. Pertanyaan ini terdengar seperti satu baris `value_counts`, dan memang hanya satu baris, tetapi di sub-bab 1.1 baris itu menghasilkan 15 menu untuk kedai yang menjual tujuh. Kopi susu terbelah menjadi `Kopi susu` dan `kopi susu `, croissant menjadi tiga ejaan, dan setiap belahan itu mengurangi angka menu aslinya.',
      ),
      p(
        'Masalah yang sama ada di kolom `cabang`. File ini hanya berisi Depok, tetapi saringan `bersih["cabang"] == "Depok"` akan melewatkan 30 baris yang ditulis dengan ejaan lain. Sub-bab ini menyeragamkan kedua kolom dengan method `str`, memperbaiki satu salah ketik dengan kamus pengganti, lalu membuktikan hasilnya dengan cara kedua yang tidak bergantung pada teks sama sekali.',
      ),

      terms(
        {
          term: 'accessor str',
          meaning:
            'Pintu ke method teks pandas, ditulis `.str` setelah nama kolom, misalnya `bersih["menu"].str.strip()`. Method di baliknya menerapkan method teks Python dari sub-bab 2.2 kategori Python untuk Data ke setiap nilai di kolom sekaligus, tanpa perulangan.',
        },
        {
          term: 'str.strip',
          meaning:
            'Membuang spasi, tab, dan baris baru di awal dan akhir teks, tidak di tengahnya. `" Depok"` menjadi `"Depok"`, dan `"kopi susu "` menjadi `"kopi susu"`, dengan spasi di antara dua kata tetap ada.',
        },
        {
          term: 'str.lower, str.title, str.capitalize',
          meaning:
            '`lower` mengubah semua huruf menjadi kecil. `title` membuat huruf pertama setiap kata kapital, `Kopi Susu`. `capitalize` membuat hanya huruf pertama teks yang kapital dan sisanya kecil, `Kopi susu`. Ketiganya tidak mengubah apa pun selain huruf.',
        },
        {
          term: 'kamus pengganti',
          meaning:
            'Sebutan di bab ini untuk dict yang memetakan ejaan salah ke ejaan benar, misalnya `{"Croisant": "Croissant"}`. Disimpan di satu tempat, sehingga salah ketik baru di bulan berikutnya cukup ditambahkan sebagai satu pasangan lagi.',
        },
        {
          term: 'replace dan str.replace',
          meaning:
            '`replace` milik Series mengganti nilai yang sama persis secara utuh. `str.replace` mengganti potongan teks di dalam setiap nilai. Keduanya mirip namanya, tetapi berbeda sasarannya.',
        },
        {
          term: 'map',
          meaning:
            'Method Series yang mengganti setiap nilai dengan pasangannya di dict, misalnya kode `KP-01` menjadi `Kopi susu`. Nilai yang tidak punya pasangan di dict menjadi NaN, sehingga kekurangan dict langsung terlihat.',
        },
      ),

      h2('1. Urutan langkah untuk cabang'),
      p(
        'Sel pertama membaca ulang file dan membuang baris ganda seperti sub-bab 1.3, supaya sub-bab ini bisa dijalankan sendiri. Langkah sub-bab 1.4 hanya mengubah kolom angka, jadi tidak memengaruhi kolom teks yang dibahas di sini.',
      ),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("ekspor-kasir-depok-maret.csv")
        bersih = df.drop_duplicates(ignore_index=True)
        bersih["cabang"].value_counts()
        `,
      ),
      code(
        'text',
        `
        cabang
        Depok     1203
         Depok      10
        depok       10
        DEPOK       10
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Setelah baris ganda dibuang, ejaan salahnya tinggal 30 baris, masing-masing 10. Cara yang paling terpikir adalah menyamakan huruf besar kecil lebih dulu.',
      ),
      code('python', `bersih["cabang"].str.lower().value_counts()`),
      code(
        'text',
        `
        cabang
        depok     1223
         depok      10
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`DEPOK` dan `depok` sudah menyatu, tetapi ` depok` dengan spasi di depan tetap terpisah, karena `lower` hanya mengubah huruf. Spasi harus dibuang dengan langkah tersendiri. Urutan yang aman adalah buang spasi dulu, baru seragamkan huruf, karena spasi tidak pernah bisa disamakan oleh method huruf mana pun.',
      ),
      code(
        'python',
        `
        bersih["cabang"] = bersih["cabang"].str.strip().str.title()
        bersih["cabang"].value_counts()
        `,
      ),
      code(
        'text',
        `
        cabang
        Depok    1233
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Satu nilai, 1.233 baris. `str.strip().str.title()` adalah rangkaian, hasil `strip` langsung diberikan ke `title`, seperti rangkaian method di sub-bab 2.2 kategori Python untuk Data. Di sini dipakai `title` karena nama cabang hanya satu kata, dan bentuk resminya memang huruf pertama kapital, sama dengan `transaksi.csv`.',
      ),

      h2('2. title justru membuat ejaan baru'),
      p('Dimas menerapkan rangkaian yang sama ke kolom `menu`.'),
      code('python', `bersih["menu"].str.strip().str.title().value_counts()`),
      code(
        'text',
        `
        menu
        Kopi Susu     264
        Teh Tarik     200
        Latte         175
        Roti Bakar    174
        Croissant     160
        Americano     145
        Teh Lemon     109
        Croisant        6
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Hitungannya sudah menyatu, tetapi ejaannya salah dengan cara baru. `transaksi.csv` dan `produk.csv` menulis `Kopi susu` dengan s kecil, sedangkan `title` mengubah setiap kata menjadi kapital. Hasilnya seragam di dalam file ini, tetapi tidak cocok dengan data lain milik Kopi Pagi. Saat hasilnya dibandingkan dengan `transaksi.csv` di sub-bab 1.7, atau digabung dengan file lain di bab berikutnya, `Kopi Susu` dan `Kopi susu` akan dianggap dua menu berbeda.',
      ),
      p(
        'Seragam saja tidak cukup. Yang dicari adalah seragam dengan ejaan resmi, dan ejaan resmi Kopi Pagi adalah huruf pertama kapital, sisanya kecil. Itu persis yang dilakukan `capitalize`.',
      ),
      code(
        'python',
        `
        rapi = bersih["menu"].str.strip().str.capitalize()
        rapi.value_counts()
        `,
      ),
      code(
        'text',
        `
        menu
        Kopi susu     264
        Teh tarik     200
        Latte         175
        Roti bakar    174
        Croissant     160
        Americano     145
        Teh lemon     109
        Croisant        6
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tujuh ejaan resmi ditambah satu salah ketik. `Croisant` tidak bisa diperbaiki dengan method huruf, karena masalahnya bukan huruf besar kecil, melainkan satu huruf s yang hilang.',
      ),

      h2('3. Kamus pengganti untuk salah ketik'),
      p(
        'Untuk salah ketik, pandas punya dua alat yang namanya hampir sama. Perbedaannya paling jelas bila keduanya diberi tugas yang sama.',
      ),
      code(
        'python',
        `
        rapi.replace("susu", "Susu").value_counts().head(3), rapi.str.replace("susu", "Susu").value_counts().head(3)
        `,
      ),
      code(
        'text',
        `
        (menu
         Kopi susu    264
         Teh tarik    200
         Latte        175
         Name: count, dtype: int64,
         menu
         Kopi Susu    264
         Teh tarik    200
         Latte        175
         Name: count, dtype: int64)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`replace` tidak mengubah apa pun, karena tidak ada nilai yang isinya persis `susu`. `str.replace` mengganti potongan `susu` di dalam `Kopi susu`. Untuk memperbaiki salah ketik nama, yang dibutuhkan adalah `replace`, yang mengganti nilai utuh. `str.replace("Croisant", "Croissant")` kebetulan juga berhasil, tetapi kamus pengganti yang berisi potongan pendek bisa ikut mengubah nama lain yang mengandung potongan itu.',
      ),
      code(
        'python',
        `
        bersih["menu"] = rapi.replace({"Croisant": "Croissant"})
        bersih["menu"].value_counts()
        `,
      ),
      code(
        'text',
        `
        menu
        Kopi susu     264
        Teh tarik     200
        Latte         175
        Roti bakar    174
        Croissant     166
        Americano     145
        Teh lemon     109
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tujuh menu, dan croissant kini 166, gabungan dari 160 dan 6. Inilah jawaban untuk Bu Rina, kopi susu paling sering muncul di struk Depok bulan Maret, 264 baris. Perhatikan bahwa angka ini masih baris, bukan gelas, seperti dibedakan di sub-bab 4.2 kategori Python untuk Data. Menjumlah gelas per menu butuh `groupby` dari bab berikutnya.',
      ),

      h2('4. Bukti kedua dari kode menu'),
      p(
        'Sub-bab 1.1 menemukan bahwa kolom `kode` bersih, dan setiap kode hanya berpasangan dengan satu menu. Artinya nama menu bisa dipulihkan dari kode tanpa menyentuh teks sama sekali, lalu dibandingkan dengan hasil pembersihan teks tadi.',
      ),
      code(
        'python',
        `
        produk = pd.read_csv("produk.csv")
        nama = dict(zip(produk["kode"], produk["menu"]))
        nama
        `,
      ),
      code(
        'text',
        `
        {'KP-01': 'Kopi susu',
         'KP-02': 'Americano',
         'KP-03': 'Latte',
         'TH-01': 'Teh tarik',
         'TH-02': 'Teh lemon',
         'MK-01': 'Roti bakar',
         'MK-02': 'Croissant'}
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '[produk.csv](/data/kopi-pagi/produk.csv) adalah daftar menu resmi Kopi Pagi beserta harga terbarunya, tujuh baris, bagian dari dataset yang sama dengan `transaksi.csv`. Unduh ke folder notebook-mu. `zip` dari sub-bab 2.6 memasangkan kode dan nama, dan `dict` menjadikannya kamus.',
      ),
      code(
        'python',
        `
        dari_kode = bersih["kode"].map(nama)
        (bersih["menu"] != dari_kode).sum(), dari_kode.isna().sum()
        `,
      ),
      code('text', `(np.int64(0), np.int64(0))`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Nol perbedaan, dan nol kode yang tidak dikenal. Dua cara yang sama sekali berbeda, satu membersihkan teks dan satu memulihkan dari kode, menghasilkan kolom yang sama di 1.233 baris. Kesepakatan dua cara yang tidak saling bergantung adalah bukti yang jauh lebih kuat daripada melihat `value_counts` dan merasa hasilnya benar.',
      ),
      p(
        'Kenapa tidak langsung memakai `map` dan melewatkan pembersihan teks? Untuk file ini, bisa saja. Tetapi tidak setiap data punya kolom pengenal yang bersih seperti `kode`, misalnya nama kota yang diketik pelanggan di formulir. Kemampuan membersihkan teks tetap dibutuhkan, dan kolom pengenal, bila ada, dipakai sebagai pemeriksa.',
      ),

      h2('Coba sendiri'),
      p(
        'Dimas sempat mengira spasi bisa dibuang dengan `str.replace(" ", "")`. Tebak dulu apa yang terjadi pada nama menu yang terdiri dari dua kata, lalu jalankan `bersih["menu"].str.replace(" ", "").str.capitalize().value_counts()` pada kolom yang belum dibersihkan.',
      ),
      table(
        ['Menu asli', 'Hasil dari kernel'],
        [
          ['Kopi susu', '`Kopisusu` 264'],
          ['Teh tarik', '`Tehtarik` 200'],
          ['Roti bakar', '`Rotibakar` 174'],
          ['Teh lemon', '`Tehlemon` 109'],
          ['Latte, Croissant, Americano', 'Tidak berubah'],
        ],
        'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      ),
      p(
        'Hitungannya menyatu dengan benar, sehingga sekilas terlihat berhasil, tetapi setiap nama dua kata kehilangan spasi tengahnya. `strip` hanya membuang spasi di ujung, dan itu yang dibutuhkan.',
      ),

      h2('Rangkuman'),
      ul(
        'Ejaan yang berbeda memecah hitungan dan membuat saringan melewatkan baris, tanpa error.',
        'Buang spasi dengan `str.strip()` dulu, baru seragamkan huruf. `lower` saja tidak menyatukan teks yang berbeda spasinya.',
        'Pilih method huruf sesuai ejaan resmi. `title` untuk Depok, `capitalize` untuk Kopi susu.',
        'Salah ketik diperbaiki dengan kamus pengganti lewat `replace`, yang mengganti nilai utuh, bukan `str.replace`, yang mengganti potongan.',
        '`str.replace(" ", "")` membuang spasi di tengah nama. Untuk spasi di ujung, pakai `strip`.',
        'Bila ada kolom pengenal yang bersih, pulihkan nilai dari situ dengan `map` dan bandingkan dengan hasil pembersihan teks.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina khawatir dengan ekspor bulan April. Bagaimana bila ada salah ketik baru, misalnya `Americnao`, yang tidak ada di kamus pengganti Dimas? Dimas menjawab dengan satu pemeriksaan yang dijalankan sebelum dan sesudah pembersihan, nilai mana yang tidak ada di daftar menu resmi.',
      ),
      code(
        'python',
        `
        (~bersih["menu"].isin(produk["menu"])).sum()
        `,
      ),
      p(
        'Pada kolom yang belum dibersihkan, hasilnya 31 baris dengan 8 ejaan berbeda, yaitu `Croisant` dan tujuh ejaan huruf kecil berakhiran spasi. Setelah dibersihkan, hasilnya 0. Bulan depan, angka yang bukan nol setelah pembersihan berarti ada ejaan baru yang belum dikenal, dan notebook menampilkannya untuk ditambahkan ke kamus.',
      ),
      steps(
        {
          title: 'Tentukan daftar nilai resmi',
          body: 'Untuk menu, `produk.csv`. Untuk cabang, tiga nama kota. Tanpa daftar resmi, seragam bisa berarti seragam salah.',
        },
        {
          title: 'Buang spasi, seragamkan huruf sesuai ejaan resmi',
          body: '`str.strip()` lalu `str.capitalize()` atau `str.title()`, dipilih dari bentuk resminya.',
        },
        {
          title: 'Perbaiki salah ketik dengan kamus pengganti',
          body: 'Satu dict di satu sel, `replace` untuk nilai utuh.',
        },
        {
          title: 'Periksa nilai di luar daftar resmi',
          body: '`~kolom.isin(daftar)` harus nol. Bila tidak, tampilkan nilainya, jangan menebak.',
        },
        {
          title: 'Bandingkan dengan kolom pengenal bila ada',
          body: 'Pemulihan dari `kode` lewat `map` adalah pemeriksa yang tidak bergantung pada teks.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `bersih["menu"].strip()`),
      code(
        'text',
        `
        AttributeError: 'Series' object has no attribute 'strip'
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        '`strip` adalah method teks Python, dan Series bukan teks. Method teks untuk seluruh kolom ada di balik `.str`, sehingga yang benar `bersih["menu"].str.strip()`.',
      ),
      code('python', `bersih["jumlah"].str.strip()`),
      code(
        'text',
        `
        AttributeError: Can only use .str accessor with string values, not floating
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Kebalikannya, `.str` hanya ada untuk kolom teks. Kolom `jumlah` di sel ini masih float, karena sub-bab ini membaca ulang file tanpa langkah sub-bab 1.4, dan pesannya menyebut jenis yang ditemukan, floating. Bila error ini muncul di kolom yang kamu kira teks, periksa dtype-nya dengan `info()`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`AttributeError: 'Series' object has no attribute 'strip'`",
            'Method teks dipanggil langsung pada Series',
            'Sisipkan `.str`',
          ],
          [
            '`AttributeError: Can only use .str accessor with string values, not floating`',
            '`.str` pada kolom angka',
            'Periksa dtype kolom dengan `info()`',
          ],
          [
            "`AttributeError: 'StringMethods' object has no attribute 'Strip'`",
            'Nama method salah huruf besar',
            'Nama method selalu huruf kecil, `strip`',
          ],
          [
            'Tidak ada error, `replace` tidak mengubah apa pun',
            '`replace` mencari nilai utuh',
            '`str.replace` untuk potongan teks',
          ],
          ['Tidak ada error, nama dua kata menyatu', '`str.replace(" ", "")`', '`str.strip()`'],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            '`str.title()` untuk semua kolom nama',
            'Hasilnya rapi dan seragam',
            '`Kopi Susu` tidak cocok dengan `Kopi susu` di data lain',
          ],
          [
            '`str.lower()` tanpa `str.strip()`',
            'Huruf sudah seragam',
            '` depok` dengan spasi tetap terpisah, 10 baris',
          ],
          [
            '`str.replace(" ", "")` untuk membuang spasi',
            'Spasi di ujung memang hilang',
            'Spasi di tengah ikut hilang, `Kopisusu`',
          ],
          [
            'Memperbaiki salah ketik yang terlihat saja',
            '`value_counts` sudah terlihat bersih',
            'Salah ketik bulan depan lolos. Periksa dengan daftar resmi',
          ],
          [
            'Memakai `str.replace` untuk kamus pengganti',
            'Hasilnya sama untuk `Croisant`',
            'Potongan pendek bisa ikut mengubah nama lain',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling sulit terlihat, karena hasilnya rapi. Seragam di dalam satu file belum tentu seragam dengan file lain, dan analisis di bab berikutnya selalu menggabungkan beberapa file.',
      ),

      references(
        {
          label: 'Working with text data',
          href: 'https://pandas.pydata.org/docs/user_guide/text.html',
          source: 'pandas',
          note: 'Method di balik accessor str',
        },
        {
          label: 'pandas.Series.str.strip',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.str.strip.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.str.capitalize',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.str.capitalize.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.replace',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.replace.html',
          source: 'pandas',
          note: 'Mengganti nilai utuh, termasuk dengan dict',
        },
        {
          label: 'pandas.Series.map',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.map.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.isin',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.isin.html',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'tanggal',
    'Tanggal dengan Dua Format',
    14,
    'Membaca tanggal yang ditulis dalam dua format, dari error to_datetime dan sarannya, format mixed bersama dayfirst yang menyebarkan tanggal Maret ke dua belas bulan, kode format eksplisit, dua format dalam dua langkah yang dibuktikan tidak tumpang tindih, sampai format bulan dulu yang hanya gagal pada tanggal 13 ke atas.',
    [
      p(
        'Bu Rina ingin tahu hari apa yang paling ramai di Depok. Untuk itu kolom `tanggal` harus menjadi datetime, seperti `parse_dates` di sub-bab 4.2 kategori Python untuk Data. Dimas menjalankan `pd.to_datetime`, mendapat error, lalu membaca pesannya dengan teliti, persis seperti yang diajarkan sub-bab 1.5 kategori itu. Pesannya bahkan memberi saran, dan Dimas mengikutinya.',
      ),
      p(
        'Tidak ada error lagi. Kolom tanggal kini datetime, dan Dimas hampir melanjutkan ke pertanyaan Bu Rina, sampai ia iseng memeriksa bulannya. File yang hanya berisi bulan Maret ternyata kini berisi tanggal dari Januari sampai Desember. Sub-bab ini membahas kenapa saran yang tertulis di pesan error itu sendiri bisa merusak data, dan bagaimana membaca dua format tanggal tanpa menebak.',
      ),

      terms(
        {
          term: 'to_datetime',
          meaning:
            'Fungsi pandas untuk mengubah teks menjadi datetime, ditulis `pd.to_datetime(kolom)`. Hasilnya ber-dtype `<M8[us]`, datetime dengan ketelitian mikrodetik di pandas 3, sama dengan hasil `parse_dates`.',
        },
        {
          term: 'kode format',
          meaning:
            'Teks yang menjelaskan susunan tanggal kepada Python dan pandas, misalnya `"%d/%m/%Y"`. `%d` adalah tanggal dua digit, `%m` bulan dua digit, `%Y` tahun empat digit, dan karakter lain seperti garis miring atau strip harus sama persis dengan teksnya. Daftar lengkapnya ada di dokumentasi modul `datetime`.',
        },
        {
          term: 'ISO 8601',
          meaning:
            'Standar internasional penulisan tanggal yang dimulai dari tahun, misalnya `2026-03-05`. Formatnya tidak ambigu, karena urutannya selalu tahun, bulan, lalu tanggal.',
        },
        {
          term: 'format mixed',
          meaning:
            'Pilihan `format="mixed"` di `to_datetime` yang menebak format setiap nilai satu per satu. Dokumentasi pandas sendiri menyebut pilihan ini berisiko dan menyarankan memakainya bersama `dayfirst`.',
        },
        {
          term: 'dayfirst',
          meaning:
            'Argumen `to_datetime` yang meminta tanggal dibaca dengan hari di depan, gaya Indonesia. Dokumentasi pandas memberi peringatan bahwa `dayfirst=True` tidak tegas, ia hanya mengutamakan hari di depan, bukan memaksanya.',
        },
        {
          term: 'NaT',
          meaning:
            'Singkatan Not a Time, penanda kosong untuk kolom datetime, padanan NaN untuk angka. Muncul saat `errors="coerce"` gagal mengubah sebuah teks menjadi tanggal.',
        },
      ),

      h2('1. Error pertama, beserta sarannya'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("ekspor-kasir-depok-maret.csv")
        bersih = df.drop_duplicates(ignore_index=True)
        pd.to_datetime(bersih["tanggal"])
        `,
      ),
      code(
        'text',
        `
        ValueError: time data "02/03/2026" doesn't match format "%Y-%m-%d". You might want to try:
            - passing \`format\` if your strings have a consistent format;
            - passing \`format='ISO8601'\` if your strings are all ISO8601 but not necessarily in exactly the same format;
            - passing \`format='mixed'\`, and the format will be inferred for each element individually. You might want to use \`dayfirst\` alongside this.
        `,
        { caption: 'Akhir traceback asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Pesannya jelas. pandas membaca kolom ini dengan format `%Y-%m-%d`, tahun-bulan-tanggal, format sebagian besar nilainya, lalu menemukan `02/03/2026` yang tidak cocok. Lalu ia menawarkan tiga jalan. Jalan pertama, memberi `format`, tidak cocok karena kolom ini punya dua format. Jalan kedua, `ISO8601`, juga tidak, karena `02/03/2026` bukan ISO. Tersisa jalan ketiga, lengkap dengan saran tambahan memakai `dayfirst`.',
      ),

      h2('2. Mengikuti saran, lalu tanggal tersebar ke dua belas bulan'),
      code(
        'python',
        `
        campur = pd.to_datetime(bersih["tanggal"], format="mixed", dayfirst=True)
        campur.dt.month.value_counts().sort_index()
        `,
      ),
      code(
        'text',
        `
        tanggal
        1      34
        2      37
        3     882
        4      16
        5      33
        6      33
        7      48
        8      54
        9      28
        10     21
        11     29
        12     18
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Hanya 882 dari 1.233 baris yang tetap di bulan Maret. Sisanya, 351 baris, tersebar ke sebelas bulan lain, padahal yang ditulis dengan garis miring hanya 70 baris. Artinya yang rusak bukan hanya tanggal bergaris miring. Tanggal ISO yang tadinya benar ikut rusak.',
      ),
      p(
        'Tidak ada error, tidak ada peringatan. Seandainya Dimas langsung menghitung penjualan per hari dalam seminggu, ia akan mendapat jawaban yang terlihat wajar dari tanggal yang sebagian besar salah.',
      ),

      h2('3. Kenapa tanggal ISO ikut terbalik'),
      p('Untuk melihat apa yang terjadi, Dimas mencoba tiga tanggal saja.'),
      code(
        'python',
        `
        contoh = pd.Series(["2026-03-05", "05/03/2026", "13/03/2026"])
        pd.to_datetime(contoh, format="mixed", dayfirst=True)
        `,
      ),
      code(
        'text',
        `
        0   2026-05-03
        1   2026-03-05
        2   2026-03-13
        dtype: datetime64[us]
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Baris kedua dan ketiga benar, 5 Maret dan 13 Maret. Baris pertama, `2026-03-05`, tanggal ISO yang tidak ambigu, menjadi 3 Mei. Dengan `dayfirst=True`, angka setelah tahun pun dibaca sebagai hari lebih dulu, sehingga 03 menjadi tanggal dan 05 menjadi bulan. Dokumentasi pandas sudah memperingatkan bahwa `format="mixed"` berisiko dan `dayfirst` tidak tegas. Di data nyata, peringatan itu berarti tanggal ISO 1 sampai 12 setiap bulan ikut tertukar.',
      ),
      code('python', `pd.to_datetime(contoh, format="mixed")`),
      code(
        'text',
        `
        0   2026-03-05
        1   2026-05-03
        2   2026-03-13
        dtype: datetime64[us]
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tanpa `dayfirst`, kebalikannya yang terjadi. Tanggal ISO benar, tetapi `05/03/2026` dibaca bulan dulu, gaya Amerika, menjadi 3 Mei. `13/03/2026` tetap benar hanya karena tidak ada bulan ke-13. Dengan atau tanpa `dayfirst`, `format="mixed"` merusak sebagian data ini, hanya bagian yang dirusaknya yang berbeda. `pd.to_datetime("02/03/2026")` untuk satu nilai pun menghasilkan `Timestamp(\'2026-02-03 00:00:00\')`, 3 Februari, seperti diperingatkan di sub-bab 1.1.',
      ),

      h2('4. Kode format, tidak ada yang ditebak'),
      p(
        'Jalan keluarnya adalah berhenti meminta pandas menebak, dan menyebut sendiri susunan setiap format. Ekspor ini punya dua susunan, dan masing-masing punya kode format.',
      ),
      table(
        ['Teks di file', 'Susunan', 'Kode format'],
        [
          ['`2026-03-05`', 'Tahun, bulan, tanggal, dipisah strip', '`"%Y-%m-%d"`'],
          ['`05/03/2026`', 'Tanggal, bulan, tahun, dipisah garis miring', '`"%d/%m/%Y"`'],
        ],
      ),
      p(
        'Dengan kode format, tidak ada yang ambigu lagi. `%d/%m/%Y` menyatakan bahwa dua digit pertama adalah tanggal, apa pun nilainya. Kode format juga tegas pada pemisahnya. `"%d-%m-%Y"` dengan strip tidak akan cocok dengan teks bergaris miring, dan sebaliknya.',
      ),

      h2('5. Dua format, dua langkah'),
      code(
        'python',
        `
        iso = pd.to_datetime(bersih["tanggal"], format="%Y-%m-%d", errors="coerce")
        indo = pd.to_datetime(bersih["tanggal"], format="%d/%m/%Y", errors="coerce")
        iso.notna().sum(), indo.notna().sum(), (iso.notna() & indo.notna()).sum()
        `,
      ),
      code('text', `(np.int64(1163), np.int64(70), np.int64(0))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Setiap baris dibaca dua kali, sekali dengan setiap format. `errors="coerce"` membuat nilai yang tidak cocok menjadi NaT, bukan error. Hasilnya, 1.163 baris cocok dengan format ISO, 70 baris cocok dengan format Indonesia, dan tidak ada satu baris pun yang cocok dengan keduanya. Karena 1.163 ditambah 70 sama dengan 1.233, setiap baris terbaca tepat satu kali. Inilah pemakaian `errors="coerce"` yang aman dari sub-bab 1.4, karena banyaknya NaT dihitung dan dijelaskan.',
      ),
      code(
        'python',
        `
        bersih["tanggal"] = iso.fillna(indo)
        bersih["tanggal"].isna().sum(), bersih["tanggal"].min(), bersih["tanggal"].max(), bersih["tanggal"].dtype
        `,
      ),
      code(
        'text',
        `
        (np.int64(0),
         Timestamp('2026-03-01 00:00:00'),
         Timestamp('2026-03-31 00:00:00'),
         dtype('<M8[us]'))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`iso.fillna(indo)` mengisi setiap NaT di hasil ISO dengan nilai dari hasil Indonesia di baris yang sama. Tidak ada yang kosong, rentangnya 1 sampai 31 Maret, dan dtype-nya `<M8[us]`. `bersih["tanggal"].dt.day.nunique()` menghasilkan 31, sehingga setiap tanggal di bulan Maret muncul, dan `bersih["tanggal"].between("2026-03-01", "2026-03-31").all()` menghasilkan `np.True_`.',
      ),

      h2('6. Format bulan dulu yang hanya gagal sebagian'),
      p(
        'Satu jebakan lagi muncul bila kode formatnya keliru urutan, misalnya seseorang menulis `"%m/%d/%Y"`, gaya Amerika, untuk data Indonesia.',
      ),
      code(
        'python',
        `
        pd.to_datetime(pd.Series(["02/03/2026", "31/03/2026"]), format="%m/%d/%Y", errors="coerce")
        `,
      ),
      code(
        'text',
        `
        0   2026-02-03
        1          NaT
        dtype: datetime64[us]
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`31/03/2026` gagal, karena tidak ada bulan ke-31. Tetapi `02/03/2026` berhasil, dan hasilnya 3 Februari. Format yang salah urutan hanya gagal pada tanggal 13 sampai 31. Untuk tanggal 1 sampai 12, ia diam-diam menukar tanggal dan bulan. Tanpa `errors="coerce"`, yang terlihat hanya error untuk tanggal 31, dan orang yang memperbaikinya dengan membuang baris itu akan menyisakan puluhan tanggal yang tertukar tanpa tanda. Itulah alasan pemeriksaan di bagian 5 menghitung banyaknya baris yang cocok, bukan hanya memastikan tidak ada error.',
      ),

      h2('Coba sendiri'),
      p(
        'Sekarang pertanyaan Bu Rina bisa dijawab. Jalankan `bersih["tanggal"].dt.day_name().value_counts()`. Tebak dulu, hari apa yang paling banyak barisnya?',
      ),
      code(
        'text',
        `
        tanggal
        Sunday       245
        Saturday     190
        Monday       182
        Tuesday      174
        Friday       168
        Thursday     144
        Wednesday    130
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Minggu paling banyak, dan Senin di atas Jumat. Sebelum melaporkannya, periksa berapa kali setiap hari muncul di bulan Maret 2026 dengan `pd.Series(pd.date_range("2026-03-01", "2026-03-31")).dt.day_name().value_counts()`. Hasilnya Minggu, Senin, dan Selasa masing-masing lima kali, sedangkan hari lain empat kali. Minggu punya satu hari lebih banyak untuk mengumpulkan baris. Perbandingan yang adil adalah rata-rata per hari, yang butuh `groupby` di bab berikutnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Kolom dengan dua format tanggal membuat `to_datetime` gagal, dan pesannya menawarkan `format="mixed"` bersama `dayfirst`.',
        'Saran itu merusak data ini. Dengan `dayfirst=True`, tanggal ISO 1 sampai 12 ikut tertukar, dan file Maret tersebar ke dua belas bulan tanpa error.',
        'Kode format seperti `"%Y-%m-%d"` dan `"%d/%m/%Y"` menyebut susunan tanggal secara tegas, termasuk pemisahnya.',
        'Baca setiap format dengan `errors="coerce"`, buktikan setiap baris cocok tepat dengan satu format, lalu gabungkan dengan `fillna`.',
        'Format yang salah urutan hanya gagal pada tanggal 13 ke atas, dan diam-diam menukar sisanya.',
        'Periksa hasil dengan rentang, banyaknya tanggal berbeda, dan banyaknya baris yang cocok, bukan hanya dengan tidak adanya error.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas bertanya ke kepala cabang Depok kenapa ada dua format. Jawabannya, mesin kasir lama menulis tanggal sesuai pengaturan tanggal di komputernya, dan pengaturan itu pernah diubah teknisi di tengah bulan lalu dikembalikan. Dua format dalam satu file biasanya berarti ada dua sumber atau dua pengaturan, dan setiap sumber punya formatnya sendiri yang bisa disebut dengan tegas.',
      ),
      steps(
        {
          title: 'Kenali semua format yang ada',
          body: 'Saring nilai yang tidak cocok dengan format utama, misalnya `str.contains("/")`, dan lihat contohnya.',
        },
        {
          title: 'Tulis kode format untuk setiap format',
          body: 'Satu kode per format, termasuk pemisahnya. Jangan memakai `format="mixed"`.',
        },
        {
          title: 'Baca terpisah dengan errors coerce',
          body: 'Satu hasil per format, lalu hitung `notna` masing-masing dan irisannya.',
        },
        {
          title: 'Buktikan jumlahnya pas',
          body: 'Jumlah semua hasil sama dengan banyaknya baris, dan irisannya nol. Bila ada baris yang tidak cocok dengan format mana pun, tampilkan, jangan buang.',
        },
        {
          title: 'Periksa rentang dan sebarannya',
          body: '`min`, `max`, dan `dt.month.value_counts()`. File bulanan harus berisi satu bulan.',
        },
      ),

      h2('Saat error-nya muncul'),
      code('python', `pd.to_datetime(df["tanggal"], format="%d-%m-%Y")`),
      code(
        'text',
        `
        ValueError: time data "2026-03-01" doesn't match format "%d-%m-%Y". You might want to try:
        `,
        { caption: 'Baris pertama pesan error asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Pesannya menyebut nilai pertama yang tidak cocok dan format yang dipakai. Bandingkan keduanya karakter demi karakter. Di sini urutannya terbalik, karena kode format meminta tanggal di depan sedangkan teksnya diawali tahun. Tiga saran yang mengikutinya sama dengan bagian 1, dan sub-bab ini sudah memperlihatkan kenapa saran ketiga harus dipertimbangkan dengan sangat hati-hati.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: time data "02/03/2026" doesn\'t match format "%Y-%m-%d"`',
            'Kolom berisi lebih dari satu format',
            'Baca setiap format terpisah, bagian 5',
          ],
          [
            '`ValueError: Time data 02/03/2026 is not ISO8601 format`',
            '`format="ISO8601"` pada data yang tidak semuanya ISO',
            'Kode format eksplisit',
          ],
          [
            '`ValueError: time data "2026-03-01" doesn\'t match format "%d-%m-%Y"`',
            'Urutan atau pemisah di kode format tidak sama dengan teksnya',
            'Cocokkan karakter demi karakter',
          ],
          [
            'Tidak ada error, tanggal tersebar ke bulan lain',
            '`format="mixed"`, dengan atau tanpa `dayfirst`',
            'Kode format eksplisit per format',
          ],
          [
            'Hanya tanggal 13 ke atas yang gagal',
            'Kode format bulan dulu untuk data hari dulu',
            '`"%d/%m/%Y"`, lalu periksa ulang semua baris',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengikuti saran di pesan error apa adanya',
            'Sarannya datang dari pandas sendiri',
            'Saran itu umum. Untuk data ini, ia menukar tanggal ISO',
          ],
          [
            '`dayfirst=True` untuk data Indonesia',
            'Tanggal Indonesia memang hari dulu',
            'Tidak tegas, dan ikut membaca tanggal ISO dengan hari dulu',
          ],
          [
            'Menganggap tidak ada error berarti benar',
            'Kolomnya sudah datetime',
            '351 dari 1.233 tanggal pindah bulan',
          ],
          [
            'Membuang baris tanggal 31 yang error',
            'Hanya beberapa baris yang bermasalah',
            'Format salah urutan, dan tanggal 1 sampai 12 tertukar diam-diam',
          ],
          [
            'Membandingkan banyaknya baris per hari dalam sebulan',
            'Setiap hari punya kesempatan sama',
            'Maret 2026 punya lima Minggu, Senin, dan Selasa',
          ],
        ],
      ),
      callout(
        'warning',
        'Saran di pesan error bukan perintah',
        'Pesan error ditulis untuk semua orang yang pernah memakai fungsi itu, tanpa mengenal datamu. Sarannya titik awal yang baik, tetapi setiap saran yang diikuti tetap harus diperiksa hasilnya, sama ketatnya dengan kode yang kamu tulis sendiri.',
      ),

      references(
        {
          label: 'pandas.to_datetime',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.to_datetime.html',
          source: 'pandas',
          note: 'Peringatan untuk format mixed dan dayfirst',
        },
        {
          label: 'strftime() and strptime() Format Codes',
          href: 'https://docs.python.org/3.14/library/datetime.html#format-codes',
          source: 'Python',
          note: 'Arti %d, %m, %Y, dan kode lainnya',
        },
        {
          label: 'Time series / date functionality',
          href: 'https://pandas.pydata.org/docs/user_guide/timeseries.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.dt.day_name',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.dt.day_name.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.between',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.between.html',
          source: 'pandas',
        },
      ),
    ],
  ),
  written(
    'nilai-tidak-masuk-akal-dan-bukti',
    'Nilai Tidak Masuk Akal dan Bukti Akhir',
    16,
    'Menutup bab dengan aturan rentang untuk jumlah yang mustahil, NA di dalam aturan yang diam-diam meloloskan baris, menandai alih-alih membuang, satu fungsi berisi seluruh langkah beserta penjaganya, lalu membuktikan hasilnya terhadap data resmi sampai ke selisih omzet terakhir.',
    [
      p(
        'Daftar kerusakan dari sub-bab 1.1 tinggal satu baris, yaitu jumlah yang nol, negatif, dan satu yang bernilai 10. Setelah itu Dimas punya enam langkah pembersihan yang tersebar di enam sub-bab dan puluhan sel. Bulan depan, ekspor April datang, dan Dimas harus mengulang semuanya dalam urutan yang sama tanpa ada yang terlewat.',
      ),
      p(
        'Sub-bab ini menyelesaikan baris terakhir daftar kerusakan, menyatukan semua langkah menjadi satu fungsi yang bisa dijalankan untuk ekspor bulan apa pun, lalu melakukan sesuatu yang jarang bisa dilakukan di pekerjaan sungguhan. Hasilnya dibandingkan dengan versi resmi di `transaksi.csv`, baris demi baris, untuk membuktikan bahwa pembersihannya benar.',
      ),

      terms(
        {
          term: 'nilai tidak masuk akal',
          meaning:
            'Nilai yang jenisnya benar tetapi isinya mustahil atau sangat tidak wajar menurut dunia nyata, misalnya jumlah pesanan negatif. Istilah Inggris yang sering dipakai adalah invalid value. Ia tidak memunculkan error, karena -1 adalah bilangan bulat yang sah bagi Python.',
        },
        {
          term: 'aturan rentang',
          meaning:
            'Batas bawah dan atas yang diturunkan dari pengetahuan tentang datanya, misalnya jumlah pesanan per baris antara 1 dan 5. Ditulis dengan `between` dari sub-bab 4.4 kategori Python untuk Data.',
        },
        {
          term: 'logika tiga nilai',
          meaning:
            'Aturan pandas untuk `pd.NA` dalam operasi logika, yaitu benar, salah, atau tidak diketahui. Dokumentasi pandas menyebutnya juga Kleene logic. Akibatnya, syarat apa pun yang diterapkan pada nilai kosong menghasilkan `<NA>`, bukan `False`.',
        },
        {
          term: 'where',
          meaning:
            'Method Series yang mempertahankan nilai di baris yang syaratnya `True`, dan mengganti sisanya dengan nilai kosong. `jumlah.where(wajar)` menyisakan jumlah yang wajar saja.',
        },
        {
          term: 'raise',
          meaning:
            'Kata kunci Python untuk memunculkan error dengan sengaja, misalnya `raise ValueError("Menu tidak dikenal")`. Program berhenti di situ dengan traceback seperti yang kamu baca di sub-bab 1.5 kategori Python untuk Data, hanya saja pesannya kamu tulis sendiri.',
        },
        {
          term: 'penjaga',
          meaning:
            'Sebutan di bab ini untuk pemeriksaan di dalam fungsi yang menghentikan proses dengan `raise` bila datanya tidak sesuai dugaan. Penjaga mengubah masalah yang biasanya diam menjadi error yang terlihat.',
        },
      ),

      h2('1. Aturan rentang untuk jumlah'),
      code(
        'python',
        `
        import pandas as pd
        df = pd.read_csv("ekspor-kasir-depok-maret.csv")
        produk = pd.read_csv("produk.csv")
        bersih = df.drop_duplicates(ignore_index=True)
        jumlah = bersih["jumlah"].astype("Int64")
        jumlah.value_counts(dropna=False).sort_index()
        `,
      ),
      code(
        'text',
        `
        jumlah
        -1         3
        0          3
        1       1000
        2        177
        3         44
        10         1
        <NA>       5
        Name: count, dtype: Int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Jumlah nol dan negatif mustahil, karena mesin kasir hanya mencetak menu yang dibeli. Jumlah 10 tidak mustahil, sepuluh roti bakar untuk rapat kantor bisa saja terjadi, tetapi `describe` di sub-bab 4.2 kategori Python untuk Data memperlihatkan bahwa enam bulan data resmi tidak pernah mencatat jumlah di atas 3. Dimas memilih aturan 1 sampai 5. Batas bawahnya pasti, batas atasnya memberi ruang untuk pesanan besar yang wajar, dan apa pun di luar itu diperiksa manusia.',
      ),
      code('python', `jumlah[~jumlah.between(1, 5)]`),
      code(
        'text',
        `
        888      0
        941      0
        953      0
        989     -1
        1080    -1
        1139    -1
        1183    10
        Name: jumlah, dtype: Int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tujuh baris di luar aturan, sesuai daftar kerusakan. Tetapi daftar kerusakan juga mencatat lima jumlah kosong, dan tidak satu pun muncul di sini.',
      ),

      h2('2. NA di dalam aturan'),
      code(
        'python',
        `
        jumlah.between(1, 5).sum(), (~jumlah.between(1, 5)).sum(), jumlah.between(1, 5).isna().sum()
        `,
      ),
      code('text', `(np.int64(1221), np.int64(7), np.int64(5))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Aturan itu menghasilkan tiga jenis jawaban, 1.221 benar, 7 salah, dan 5 tidak diketahui. Ini logika tiga nilai dari sub-bab 1.2. Apakah jumlah yang tidak diketahui berada di antara 1 dan 5? Jawabannya tidak diketahui, `<NA>`, dan membaliknya dengan `~` tetap `<NA>`. Saat dijadikan saringan, `<NA>` diperlakukan sebagai tidak terpilih, sehingga lima jumlah kosong lolos dari kedua sisi tanpa suara.',
      ),
      p(
        'Dimas tidak menemukan ini dengan membaca. Versi pertama fungsinya di bagian 4 hanya menandai 7 baris, dan ia baru curiga saat angka 7 tidak cocok dengan daftar kerusakannya, yang mencatat 12. Perbaikannya, putuskan sendiri arti tidak diketahui. Untuk aturan ini, jumlah yang tidak diketahui bukan jumlah yang wajar.',
      ),
      code(
        'python',
        `
        wajar = jumlah.between(1, 5).fillna(False)
        wajar.sum(), (~wajar).sum()
        `,
      ),
      code('text', `(np.int64(1221), np.int64(12))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Dua belas, yaitu 5 kosong, 3 nol, 3 negatif, dan 1 jumlah 10. Angka ini cocok dengan daftar kerusakan, dan kecocokan itulah yang membuat Dimas yakin aturannya kini benar.',
      ),

      h2('3. Menandai, bukan membuang'),
      p(
        'Kedua belas baris itu adalah penjualan yang benar-benar terjadi, seperti lima baris kosong di sub-bab 1.2. Yang tidak bisa dipercaya hanya angka jumlahnya. Karena itu Dimas tidak membuang barisnya, dan juga tidak mengganti angkanya dengan tebakan seperti 1. Ia melakukan dua hal.',
      ),
      ul(
        'Angka jumlah yang tidak wajar dikosongkan dengan `jumlah.where(wajar)`, sehingga tidak ikut dihitung sebagai 0, -1, atau 10.',
        'Kolom baru `perlu_dicek` bernilai `True` di kedua belas baris itu, sehingga daftar baris yang harus dicocokkan dengan struk kertas bisa diambil dengan satu saringan.',
      ),
      p(
        'Dengan cara ini, tidak ada informasi yang hilang dan tidak ada informasi yang dikarang. Omzet yang dihitung dari hasilnya adalah omzet dari 1.221 baris yang jumlahnya bisa dipercaya, dan laporannya bisa menyebut dengan tepat berapa baris yang belum dihitung.',
      ),

      h2('4. Satu fungsi untuk seluruh langkah'),
      p(
        'Fungsi dari sub-bab 2.7 kategori Python untuk Data menyatukan semua langkah bab ini, dalam urutan yang sama dengan daftar kerusakan. Setiap langkah yang bisa salah diam-diam diberi penjaga.',
      ),
      code(
        'python',
        `
        def bersihkan(df, produk):
            """Clean one cashier export. Stops with an error instead of guessing."""
            beda_isi = df.duplicated(subset=["no_struk", "kode"]) & ~df.duplicated()
            if beda_isi.any():
                raise ValueError(f"Kunci sama, isi berbeda di struk {df.loc[beda_isi, 'no_struk'].tolist()}")
            hasil = df.drop_duplicates(ignore_index=True)

            hasil["harga"] = hasil["harga"].str.replace(r"\\D", "", regex=True).astype("int64")

            hasil["cabang"] = hasil["cabang"].str.strip().str.title()
            hasil["menu"] = hasil["menu"].str.strip().str.capitalize().replace({"Croisant": "Croissant"})
            asing = hasil.loc[~hasil["menu"].isin(produk["menu"]), "menu"].unique()
            if len(asing) > 0:
                raise ValueError(f"Menu tidak dikenal: {list(asing)}")

            iso = pd.to_datetime(hasil["tanggal"], format="%Y-%m-%d", errors="coerce")
            indo = pd.to_datetime(hasil["tanggal"], format="%d/%m/%Y", errors="coerce")
            if (iso.notna() & indo.notna()).any() or (iso.isna() & indo.isna()).any():
                raise ValueError("Ada tanggal yang cocok dengan dua format atau tidak cocok sama sekali")
            hasil["tanggal"] = iso.fillna(indo)

            hasil["metode_bayar"] = hasil["metode_bayar"].fillna("Tidak tercatat")

            jumlah = hasil["jumlah"].astype("Int64")
            wajar = jumlah.between(1, 5).fillna(False)
            hasil["perlu_dicek"] = ~wajar
            hasil["jumlah"] = jumlah.where(wajar)
            return hasil
        `,
      ),
      p(
        'Setiap bagian fungsi ini berasal dari satu sub-bab, dan tiga penjaganya menepati janji di sub-bab sebelumnya.',
      ),
      table(
        ['Langkah di fungsi', 'Dari sub-bab', 'Penjaga'],
        [
          [
            'Baris ganda',
            '1.3',
            'Berhenti bila ada kunci sama dengan isi berbeda, dan menyebut nomor struknya',
          ],
          ['Harga menjadi angka', '1.4', '`astype("int64")` menolak gaya penulisan baru'],
          ['Cabang dan menu', '1.5', 'Berhenti bila ada menu di luar `produk.csv`'],
          [
            'Tanggal',
            '1.6',
            'Berhenti bila ada tanggal yang cocok dengan dua format atau tidak cocok sama sekali',
          ],
          ['Cara bayar kosong', '1.2', 'Tidak perlu, labelnya jujur'],
          ['Jumlah', '1.2 dan bagian 2', 'Tidak berhenti, menandai dengan `perlu_dicek`'],
        ],
      ),
      p(
        'Baris pertama fungsi, teks bertanda kutip tiga, adalah docstring dari sub-bab 2.7, ditulis dalam bahasa Inggris seperti komentar kode lainnya. Perhatikan juga bahwa jumlah tidak diberi penjaga yang menghentikan proses. Jumlah yang tidak wajar sudah diperkirakan ada setiap bulan, dan keputusannya sudah jelas, sehingga cukup ditandai. Penjaga dipakai untuk hal yang belum pernah terlihat, karena untuk hal seperti itu belum ada keputusan yang bisa dijalankan mesin.',
      ),
      code(
        'python',
        `
        hasil = bersihkan(df, produk)
        hasil.shape, hasil["perlu_dicek"].sum(), hasil["jumlah"].isna().sum()
        `,
      ),
      code('text', `((1233, 10), np.int64(12), np.int64(12))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      code(
        'python',
        `hasil[hasil["perlu_dicek"]][["no_struk", "tanggal", "menu", "jumlah", "harga"]]`,
      ),
      code(
        'text',
        `
              no_struk    tanggal        menu  jumlah  harga
        18        5027 2026-03-01   Teh tarik    <NA>  12000
        491       6245 2026-03-15   Americano    <NA>  15000
        562       6395 2026-03-16   Teh tarik    <NA>  12000
        570       6418 2026-03-17   Americano    <NA>  15000
        699       6666 2026-03-19       Latte    <NA>  22000
        888       7088 2026-03-24   Kopi susu    <NA>  17000
        941       7228 2026-03-25   Kopi susu    <NA>  17000
        953       7245 2026-03-26  Roti bakar    <NA>  16000
        989       7344 2026-03-27   Kopi susu    <NA>  17000
        1080      7522 2026-03-28   Croissant    <NA>  20000
        1139      7661 2026-03-29   Teh lemon    <NA>  13000
        1183      7759 2026-03-30  Roti bakar    <NA>  16000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Inilah daftar yang dikirim Dimas ke kepala cabang Depok, dua belas struk dengan tanggal, menu, dan harganya, untuk dicocokkan dengan arsip struk kertas. Tanggal sudah datetime, nama menu sudah resmi, dan harga sudah angka, sehingga daftar ini bisa langsung dibaca orang yang tidak pernah membuka notebook.',
      ),

      h2('5. Bukti terhadap data resmi'),
      p(
        'Di pekerjaan sungguhan, versi resmi biasanya tidak ada, dan itu alasan bab ini memakai ekspor bulan Maret. Kantor pusat sudah merapikan bulan ini dengan tangan, termasuk mencocokkan struk kertas, dan hasilnya ada di `transaksi.csv`.',
      ),
      code(
        'python',
        `
        resmi = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        resmi = resmi[(resmi["cabang"] == "Depok") & (resmi["tanggal"].dt.month == 3)]
        resmi = resmi.drop(columns=["kategori", "id_member"]).reset_index(drop=True)
        kolom = list(resmi.columns)
        beda = {k: int((hasil[k].astype(str) != resmi[k].astype(str)).sum()) for k in kolom}
        beda
        `,
      ),
      code(
        'text',
        `
        {'no_struk': 0,
         'tanggal': 0,
         'jam': 0,
         'cabang': 0,
         'kode': 0,
         'menu': 0,
         'jumlah': 12,
         'harga': 0,
         'metode_bayar': 8}
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Versi resmi Depok bulan Maret punya 1.233 baris, sama dengan hasil Dimas. Setiap kolom dibandingkan sebagai teks, supaya `Int64` dan `int64` atau `<NA>` dan angka bisa dibandingkan tanpa aturan khusus. Tujuh kolom sama persis di semua baris, termasuk tanggal, menu, cabang, dan harga yang dibersihkan di sub-bab 1.4 sampai 1.6. Perbedaannya hanya di dua kolom, dan banyaknya tepat sama dengan dua keputusan yang memang tidak menebak, 12 jumlah yang ditandai dan 8 cara bayar yang diberi label `Tidak tercatat`.',
      ),
      code(
        'python',
        `
        mentah = df.drop_duplicates(ignore_index=True)
        cek = hasil["perlu_dicek"]
        pd.DataFrame({"no_struk": resmi["no_struk"], "menu": resmi["menu"], "ekspor": mentah["jumlah"], "resmi": resmi["jumlah"]})[cek]
        `,
      ),
      code(
        'text',
        `
              no_struk        menu  ekspor  resmi
        18        5027   Teh tarik     NaN      1
        491       6245   Americano     NaN      2
        562       6395   Teh tarik     NaN      1
        570       6418   Americano     NaN      1
        699       6666       Latte     NaN      1
        888       7088   Kopi susu     0.0      1
        941       7228   Kopi susu     0.0      1
        953       7245  Roti bakar     0.0      1
        989       7344   Kopi susu    -1.0      1
        1080      7522   Croissant    -1.0      2
        1139      7661   Teh lemon    -1.0      1
        1183      7759  Roti bakar    10.0      1
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tabel ini memperlihatkan isi struk kertas. Jumlah 10 di struk 7759 ternyata 1, salah ketik dengan nol tambahan, sehingga aturan rentang tadi menyelamatkan laporan dari sembilan roti bakar yang tidak pernah terjual. Struk 6245 dan 7522 berjumlah 2, jadi menebak 1 untuk semua baris yang kosong, seperti imputasi median di sub-bab 1.2, akan salah di dua baris. Untuk cara bayar, `resmi.loc[hasil["metode_bayar"] == "Tidak tercatat", "metode_bayar"].value_counts()` menghasilkan QRIS 6 dan Tunai 2. Mengisi kekosongan itu dengan QRIS, cara bayar yang paling sering, akan salah di dua baris juga.',
      ),

      h2('6. Selisih omzet sampai rupiah terakhir'),
      code(
        'python',
        `
        omzet_hasil = (hasil["jumlah"] * hasil["harga"]).sum()
        omzet_resmi = (resmi["jumlah"] * resmi["harga"]).sum()
        selisih_dicek = (resmi.loc[hasil["perlu_dicek"], "jumlah"] * resmi.loc[hasil["perlu_dicek"], "harga"]).sum()
        omzet_hasil, omzet_resmi, omzet_resmi - omzet_hasil, selisih_dicek
        `,
      ),
      code('text', `(np.int64(24621000), np.int64(24848000), np.int64(227000), np.int64(227000))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Omzet hasil pembersihan Dimas 24.621.000, omzet resmi 24.848.000. Selisihnya 227.000, dan nilai resmi kedua belas baris yang ditandai juga tepat 227.000. Artinya seluruh selisih omzet berasal dari baris yang memang sudah ditandai `perlu_dicek`, dan tidak ada satu rupiah pun yang hilang atau bertambah karena kesalahan pembersihan.',
      ),
      p(
        'Bandingkan dengan omzet sementara di sub-bab 1.4, 24.731.000. Angka itu lebih dekat ke omzet resmi, tetapi untuk alasan yang salah. Ia masih menghitung jumlah 10 sebagai sepuluh roti bakar dan jumlah -1 sebagai pengembalian uang, dua kesalahan yang kebetulan saling menutupi sebagian. Angka yang dekat dengan kebenaran belum tentu dihitung dengan benar.',
      ),

      h2('7. Penjaga yang bekerja'),
      p(
        'Penjaga hanya berguna bila ia benar-benar berhenti saat dibutuhkan. Dimas mengujinya dengan merusak salinan data secara sengaja, satu salah ketik menu yang belum ada di kamus pengganti.',
      ),
      code(
        'python',
        `
        uji = df.copy()
        uji.loc[0, "menu"] = "Americnao"
        bersihkan(uji, produk)
        `,
      ),
      code(
        'text',
        `
        ValueError: Menu tidak dikenal: ['Americnao']
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Lalu satu baris ganda yang ejaan cabangnya diubah, sehingga kuncinya sama tetapi isinya tidak. Baris 14 adalah salinan baris 13 dari sub-bab 1.3.',
      ),
      code(
        'python',
        `
        uji = df.copy()
        uji.loc[14, "cabang"] = "DEPOK"
        bersihkan(uji, produk)
        `,
      ),
      code(
        'text',
        `
        ValueError: Kunci sama, isi berbeda di struk [5010]
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Keduanya berhenti dengan pesan yang langsung menunjuk masalahnya, sesuai permintaan Bu Rina di sub-bab 1.3. Tanpa penjaga, salah ketik pertama akan menjadi menu kedelapan di laporan April, dan salinan kedua akan menjadi dua struk 5010.',
      ),

      h2('Coba sendiri'),
      p(
        'Simpan hasilnya dengan `hasil.to_csv("depok-maret-bersih.csv", index=False)`, lalu baca ulang dan periksa `dtypes`-nya. Tebak dulu, kolom mana saja yang jenisnya berubah?',
      ),
      table(
        ['Kolom', 'Di `hasil`', 'Setelah dibaca ulang'],
        [
          ['`tanggal`', '`datetime64[us]`', '`str`'],
          ['`jumlah`', '`Int64`', '`float64`'],
          ['`perlu_dicek`', '`boolean`', '`bool`'],
          ['`harga`', '`int64`', '`int64`'],
        ],
        'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      ),
      p(
        'Persis pelajaran sub-bab 4.6 kategori Python untuk Data. CSV hanya menyimpan teks, sehingga tanggal kembali menjadi teks dan jumlah yang punya nilai kosong kembali menjadi float. Siapa pun yang membaca file bersih ini harus memakai `parse_dates`, dan sebaiknya diberi tahu lewat catatan di samping filenya. Atau, lebih sederhana, ia memanggil `bersihkan` sendiri dari ekspor aslinya.',
      ),

      h2('Rangkuman'),
      ul(
        'Aturan rentang untuk nilai yang tidak masuk akal diturunkan dari pengetahuan tentang data, misalnya jumlah pesanan 1 sampai 5.',
        'Syarat apa pun pada `<NA>` menghasilkan `<NA>`, dan `<NA>` di dalam saringan diperlakukan sebagai tidak terpilih. Putuskan sendiri artinya dengan `fillna(False)` atau `fillna(True)`.',
        'Baris yang nyata tetapi angkanya tidak bisa dipercaya ditandai dan angkanya dikosongkan, tidak dibuang dan tidak ditebak.',
        'Satu fungsi berisi seluruh langkah membuat pembersihan bisa diulang untuk bulan berikutnya, dan penjaga dengan `raise` membuat hal yang belum pernah terlihat menghentikan proses.',
        'Bukti terbaik adalah perbandingan dengan sumber yang benar. Di sini setiap perbedaan dan setiap rupiah selisih omzet bisa dijelaskan.',
        'Angka yang dekat dengan kebenaran belum tentu dihitung dengan benar.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Di rapat bulanan, Dimas melaporkan omzet Depok bulan Maret sebagai 24.621.000 dari 1.221 baris, ditambah 12 baris yang menunggu pencocokan struk kertas. Bu Rina bertanya kenapa tidak langsung menulis angka kantor pusat. Jawaban Dimas menjadi aturan tim sejak itu. Angka kantor pusat butuh dua minggu kerja tangan, sedangkan angka Dimas keluar sepuluh menit setelah ekspor diterima, dengan daftar yang tepat tentang apa yang belum diketahui. Bulan berikutnya, kepala cabang mengirim jumlah yang benar untuk struk yang ditandai, dan laporan diperbarui.',
      ),
      steps(
        {
          title: 'Jalankan fungsi pada ekspor baru',
          body: '`hasil = bersihkan(df, produk)`. Bila berhenti dengan error, baca pesannya, putuskan, lalu perbarui fungsi, misalnya menambah pasangan ke kamus pengganti.',
        },
        {
          title: 'Periksa ringkasannya',
          body: '`shape`, banyaknya `perlu_dicek`, dan rentang tanggal. Bandingkan dengan bulan sebelumnya.',
        },
        {
          title: 'Kirim daftar perlu dicek',
          body: 'Dua belas baris dengan nomor struk, tanggal, dan menu, ke orang yang memegang struk kertas.',
        },
        {
          title: 'Laporkan dengan keterangan',
          body: 'Omzet dari baris yang bisa dipercaya, ditambah banyaknya baris yang belum dihitung.',
        },
        {
          title: 'Simpan fungsinya di satu tempat',
          body: 'Satu notebook atau satu file Python yang dipakai setiap bulan, bukan salinan sel yang disunting ulang setiap kali.',
        },
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error di sub-bab ini sebagian besar adalah error buatan sendiri, dan itu disengaja. Pesannya ditulis supaya orang yang menjalankan fungsi bulan depan, mungkin bukan Dimas, langsung tahu apa yang harus diperiksa.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: Menu tidak dikenal: ['Americnao']`",
            'Ejaan menu baru yang belum ada di kamus pengganti',
            'Tambahkan pasangan ke kamus, jangan menghapus penjaganya',
          ],
          [
            '`ValueError: Kunci sama, isi berbeda di struk [5010]`',
            'Dua baris dengan nomor struk dan kode sama tetapi isinya berbeda',
            'Lihat kedua baris itu dan putuskan mana yang benar',
          ],
          [
            '`ValueError: Ada tanggal yang cocok dengan dua format atau tidak cocok sama sekali`',
            'Muncul format tanggal ketiga',
            'Lihat nilainya, tambahkan kode format baru',
          ],
          [
            '`ValueError: invalid literal for int() with base 10`',
            'Gaya penulisan harga baru yang tidak tertangani pola',
            'Lihat `unique()` harga, sesuaikan pembersihannya',
          ],
          [
            'Tidak ada error, `perlu_dicek` lebih sedikit dari dugaan',
            '`<NA>` di dalam syarat',
            '`fillna(False)` pada hasil syarat',
          ],
        ],
      ),
      p(
        'Baris terakhir adalah kesalahan yang Dimas buat sendiri di bagian 2, dan satu-satunya di tabel ini yang tidak memunculkan error. Ia tertangkap karena ada angka pembanding, 12 di daftar kerusakan. Tanpa daftar kerusakan yang ditulis di sub-bab 1.1, angka 7 akan terlihat wajar.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membuang baris yang jumlahnya tidak wajar',
            'Data yang tersisa bersih',
            'Dua belas penjualan nyata hilang dari semua laporan, termasuk hitungan per menu',
          ],
          [
            'Mengganti jumlah tidak wajar dengan 1',
            'Kebanyakan baris memang 1',
            'Dua dari dua belas baris ternyata 2, dan tebakan tercampur dengan data asli',
          ],
          [
            'Menentukan batas dari statistik, misalnya rata-rata ditambah tiga standard deviation',
            'Terdengar objektif',
            'Dari `describe` di sub-bab 1.4 batasnya sekitar 2,9, sehingga 44 baris sah yang berjumlah 3 ikut ditandai',
          ],
          [
            'Lupa bahwa syarat pada `<NA>` menghasilkan `<NA>`',
            'Saringan berjalan tanpa error',
            'Lima jumlah kosong lolos dari penanda',
          ],
          [
            'Membuktikan dengan total saja',
            'Totalnya mendekati angka resmi',
            'Omzet sementara di sub-bab 1.4 lebih dekat ke angka resmi, padahal dihitung dari data yang salah',
          ],
        ],
      ),
      p(
        'Baris ketiga layak diingat. Batas statistik dihitung dari data itu sendiri, termasuk dari nilai yang rusak, sehingga ia mengukur seberapa aneh sebuah nilai dibanding nilai lain, bukan seberapa mungkin nilai itu terjadi di dunia nyata. Untuk data yang aturannya diketahui, seperti jumlah pesanan, aturan dari dunia nyata lebih bisa dipercaya. Bab statistika di kategori ini membahas kapan batas statistik justru yang tepat.',
      ),
      callout(
        'tip',
        'Bab ini dalam satu kalimat',
        'Catat dulu semua kerusakan, perbaiki setiap kolom dengan cara yang menolak bila ragu, tandai apa yang tidak bisa diputuskan, satukan semuanya dalam satu fungsi berpenjaga, lalu buktikan hasilnya dengan sesuatu yang tidak bergantung pada pembersihan itu sendiri.',
      ),

      references(
        {
          label: 'Working with missing data, Logical operations',
          href: 'https://pandas.pydata.org/docs/user_guide/missing_data.html#logical-operations',
          source: 'pandas',
          note: 'NA dan logika tiga nilai',
        },
        {
          label: 'pandas.Series.between',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.between.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.where',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.where.html',
          source: 'pandas',
        },
        {
          label: 'Errors and Exceptions, Raising Exceptions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#raising-exceptions',
          source: 'Python',
          note: 'raise',
        },
        {
          label: 'pandas.DataFrame.to_csv',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html',
          source: 'pandas',
        },
      ),
    ],
  ),
];
