import {
  callout,
  code,
  dedent,
  h2,
  p,
  references,
  steps,
  table,
  terms,
  ul,
} from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python untuk Data — Chapter 4, six lessons.
 *
 * pandas 3 on the real Kopi Pagi dataset: Series and DataFrame, reading and inspecting a CSV,
 * selecting with loc and iloc under Copy-on-Write, filtering, sorting and new columns, and saving
 * results. This chapter keeps three promises made earlier in the category: nlargest with ties
 * (lesson 1.1), Copy-on-Write (lessons 2.3 and 3.3), and integer columns that turn into float
 * when a value is missing (lesson 3.6).
 *
 * Every output was produced by a real Jupyter kernel (Python 3.14.10, pandas 3.1.0, NumPy 2.5.4)
 * reading public/data/kopi-pagi/transaksi.csv, which src/test/dataset-kopi-pagi.test.ts locks
 * byte for byte. Cases kasus/d4-*.py, outputs keluaran/d4-*.txt. Wide DataFrame output keeps
 * pandas' own line-continuation backslashes, written doubled in the template literals.
 */

const kodeBaca = `
  import pandas as pd
  df = pd.read_csv("transaksi.csv")
  `;

/**
 * The two reading lines followed by a lesson's own lines. Each part is dedented on its own before
 * joining: concatenating two template literals first left the second half indented by the
 * difference between them, which Python rejects (found 2026-11-03, guarded by the integrity test
 * 'blok kode Python tidak punya indentasi yang tidak terduga').
 */
function denganBaca(lanjutan: string): string {
  return `${dedent(kodeBaca)}\n${dedent(lanjutan)}`;
}

export const lessons: LessonDraft[] = [
  written(
    'series-dan-dataframe',
    'Series dan DataFrame',
    10,
    'Dua struktur data utama pandas, Series sebagai kolom berlabel dan DataFrame sebagai tabel, hubungan keduanya dengan array NumPy dan dict, dtype str di pandas 3, dan nilai hilang yang mengubah kolom bilangan bulat menjadi float.',
    [
      p(
        'Di Bab 3, Dimas menyimpan harga dan nama menu dalam dua array terpisah yang harus dijaga tetap sejajar. Satu `sort` yang lupa diterapkan ke array kedua sudah cukup untuk membuat harga Latte tertempel ke Teh tarik. Di Bab 2, ia menyimpan transaksi sebagai list berisi dict, yang aman dari pasangan tertukar tetapi lambat dan merepotkan untuk dihitung.',
      ),
      p(
        'pandas menggabungkan kelebihan keduanya. Tabelnya menyimpan setiap baris sebagai satu kesatuan seperti dict, dan setiap kolomnya adalah array NumPy yang cepat dihitung. Sub-bab ini memperkenalkan dua strukturnya, Series dan DataFrame, sebelum sub-bab berikutnya membuka 27 ribu baris transaksi Kopi Pagi yang sungguhan.',
      ),

      terms(
        {
          term: 'pandas',
          meaning:
            'Library untuk mengolah data tabel, di-import dengan alias `pd`. Dokumentasinya menyebut pandas dibangun di atas NumPy. Versi yang dipakai di materi ini 3.1.0, dan beberapa perilakunya berbeda dari tutorial lama yang ditulis untuk pandas 2 atau 1, seperti ditandai di sepanjang bab.',
        },
        {
          term: 'Series',
          meaning:
            'Satu kolom data berlabel, dibaca "si-ris". Isinya array NumPy, ditambah label untuk setiap elemen yang disebut index. Setiap kolom di DataFrame adalah sebuah Series.',
        },
        {
          term: 'DataFrame',
          meaning:
            'Tabel dua dimensi berisi beberapa kolom bernama, dibaca "data-freim". Setiap kolom boleh punya dtype sendiri, misalnya kolom menu berisi teks dan kolom harga berisi angka. Biasanya disimpan dengan nama `df`, kebiasaan di dokumentasi pandas, bukan kata wajib.',
        },
        {
          term: 'index',
          meaning:
            'Label baris di pandas, ditampilkan di sebelah kiri. Bila tidak ditentukan, pandas memberi nomor 0, 1, 2, dan seterusnya. Index juga bisa berupa teks, misalnya nama menu, sehingga elemen bisa dicari lewat namanya seperti kunci dict.',
        },
        {
          term: 'dtype str',
          meaning:
            'dtype bawaan pandas 3 untuk kolom teks. Panduan migrasi pandas menyebut pandas 3.0 memperkenalkan tipe data string bawaan yang baru. Di pandas versi sebelumnya kolom teks ber-dtype `object`, sehingga tutorial lama menampilkan `object` di tempat yang di materi ini tertulis `str`.',
        },
        {
          term: 'nullable integer (Int64)',
          meaning:
            'dtype bilangan bulat pandas yang bisa menyimpan nilai hilang, ditulis dengan huruf I kapital, `Int64`. Nilai hilangnya tampil sebagai `<NA>`. Berbeda dengan `int64` biasa milik NumPy, yang tidak bisa menyimpan NaN seperti dibuktikan di sub-bab 3.6.',
        },
      ),

      h2('1. Series, array yang punya label'),
      code(
        'python',
        `
        import pandas as pd
        harga = pd.Series([18000, 15000, 22000], index=["Kopi susu", "Americano", "Latte"])
        harga
        `,
      ),
      code(
        'text',
        `
        Kopi susu    18000
        Americano    15000
        Latte        22000
        dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Series ditampilkan dua kolom, label di kiri dan nilai di kanan, lalu dtype di bawahnya. Labelnya nama menu, sehingga `harga["Latte"]` menghasilkan 22000, seperti dict di sub-bab 2.4. Posisinya juga tetap bisa dipakai lewat `iloc`, sehingga `harga.iloc[0]` menghasilkan 18000. Di dalamnya, `harga.to_numpy()` mengeluarkan `array([18000, 15000, 22000])`, array NumPy dari Bab 3, dan `harga.index` berisi label dengan dtype `str`.',
      ),
      p(
        'Semua yang berlaku di array berlaku juga di Series. `harga * 1.1` mengalikan setiap elemen dan menjadi float, dan `harga[harga > 16000]` menyaring dengan boolean mask, menyisakan Kopi susu dan Latte. Bedanya, hasilnya tetap membawa label, sehingga kamu tidak pernah kehilangan jejak harga mana milik menu mana.',
      ),

      h2('2. DataFrame, tabel berisi beberapa Series'),
      code(
        'python',
        `
        menu = pd.DataFrame({
            "kode": ["KP-01", "KP-02", "KP-03", "TH-01"],
            "menu": ["Kopi susu", "Americano", "Latte", "Teh tarik"],
            "kategori": ["Kopi", "Kopi", "Kopi", "Teh"],
            "harga": [18000, 15000, 22000, 12000],
        })
        menu
        `,
      ),
      code(
        'text',
        `
            kode       menu kategori  harga
        0  KP-01  Kopi susu     Kopi  18000
        1  KP-02  Americano     Kopi  15000
        2  KP-03      Latte     Kopi  22000
        3  TH-01  Teh tarik      Teh  12000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        "Bentuk ini sama dengan cicipan sub-bab 1.1, yaitu dict berisi list per kolom. `menu.shape, menu.columns.tolist()` menghasilkan `((4, 4), ['kode', 'menu', 'kategori', 'harga'])`, empat baris dan empat kolom. Angka 0 sampai 3 di kiri adalah index bawaan. Mengambil satu kolom, `menu[\"harga\"]`, menghasilkan sebuah Series, dan `menu[\"harga\"].sum()` menghasilkan 67000.",
      ),
      code('python', `menu.dtypes`),
      code(
        'text',
        `
        kode          str
        menu          str
        kategori      str
        harga       int64
        dtype: object
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Setiap kolom punya dtype sendiri, tiga kolom teks ber-dtype `str` dan satu kolom angka ber-dtype `int64`. Baris terakhir, `dtype: object`, adalah dtype dari tabel kecil daftar dtype itu sendiri, bukan dari kolom mana pun, jadi abaikan saja. Kolom teks juga punya method teks seperti sub-bab 2.2, dipanggil lewat `.str`. `menu["menu"].str.upper()` menghasilkan KOPI SUSU, AMERICANO, LATTE, dan TEH TARIK untuk keempat baris sekaligus.',
      ),

      h2('3. Nilai hilang dan dtype'),
      table(
        ['Kode', 'Hasil asli kernel', 'dtype'],
        [
          ['`pd.Series([18000, None, 22000])`', '`18000.0`, `NaN`, `22000.0`', '`float64`'],
          [
            '`pd.Series([18000, None, 22000], dtype="Int64")`',
            '`18000`, `<NA>`, `22000`',
            '`Int64`',
          ],
          ['`pd.Series(["Bogor", None, "Depok"])`', '`Bogor`, `NaN`, `Depok`', '`str`'],
        ],
      ),
      p(
        'Baris pertama memenuhi janji sub-bab 3.6. Begitu satu nilai hilang di kolom bilangan bulat, pandas menyimpannya sebagai NaN, dan karena NaN hanya ada di float, seluruh kolom ikut menjadi float. Angka 18000 tampil `18000.0`. Ini bukan kerusakan, tetapi akan terlihat aneh di laporan, dan pembagian atau penjumlahannya menghasilkan float.',
      ),
      p(
        'Baris kedua adalah jalan keluarnya. dtype `Int64` dengan huruf I kapital adalah bilangan bulat milik pandas yang bisa menyimpan nilai hilang, tampil sebagai `<NA>`. Baris ketiga memperlihatkan kolom teks, yang tetap ber-dtype `str` dengan nilai hilang tampil `NaN`. Kolom `id_member` di dataset Kopi Pagi persis seperti ini, karena pelanggan bukan member tidak punya nomor.',
      ),

      h2('4. Index yang bermakna'),
      p(
        'Index bawaan 0, 1, 2 hanya nomor urut. Bila sebuah kolom berisi nilai unik yang sering dipakai untuk mencari, misalnya kode menu, kolom itu bisa dijadikan index dengan `set_index`. Hasilnya mirip dict harga per kode di sub-bab 2.4, tetapi dengan semua kolom lain ikut terbawa.',
      ),
      code(
        'python',
        `
        per_kode = menu.set_index("kode")
        per_kode
        per_kode.loc["KP-03", "harga"], per_kode["harga"].to_dict()
        `,
        { caption: 'Baris kedua dan ketiga dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
                    menu kategori  harga
        kode
        KP-01  Kopi susu     Kopi  18000
        KP-02  Americano     Kopi  15000
        KP-03      Latte     Kopi  22000
        TH-01  Teh tarik      Teh  12000
        (np.int64(22000),
         {'KP-01': 18000, 'KP-02': 15000, 'KP-03': 22000, 'TH-01': 12000})
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kolom `kode` pindah ke kiri dan menjadi label baris, ditandai namanya di baris kedua tampilan. `per_kode.loc["KP-03", "harga"]` mencari harga Latte lewat kodenya, dan `to_dict()` mengubah kolom harga kembali menjadi dict Python biasa. Mencari kode yang tidak ada, `per_kode.loc["KP-09"]`, menghasilkan `KeyError: \'KP-09\'`, sama jujurnya dengan kurung siku pada dict di sub-bab 2.4.',
      ),

      p(
        'Sampai di sini kamu sudah mengenal lima wadah data. Tabel berikut merangkum kapan masing-masing paling tepat, supaya pilihan di notebook berikutnya tidak lagi berupa tebakan.',
      ),
      table(
        ['Wadah', 'Paling tepat untuk', 'Dibahas di'],
        [
          ['list', 'Kumpulan kecil yang tidak dihitung, seperti daftar nama file', 'Sub-bab 2.3'],
          ['dict', 'Mencari satu nilai lewat kunci, seperti harga per kode', 'Sub-bab 2.4'],
          [
            'array NumPy',
            'Angka sejenis dalam jumlah besar, seperti tabel gelas per hari',
            'Bab 3',
          ],
          ['Series', 'Satu kolom berlabel, seperti harga per menu', 'Sub-bab ini'],
          [
            'DataFrame',
            'Tabel berisi kolom berbeda jenis, seperti transaksi',
            'Sub-bab ini dan seterusnya',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p('Dengan Series `harga` dari bagian 1, tebak hasil setiap baris berikut.'),
      table(
        ['Kode', 'Jawaban, keluaran asli kernel'],
        [
          ['`harga["Latte"]`', '`np.int64(22000)`'],
          ['`harga.iloc[0]`', '`np.int64(18000)`'],
          ['`harga["Mocha"]`', "`KeyError: 'Mocha'`"],
          ['`harga[0]`', '`KeyError: 0`'],
        ],
      ),
      p(
        'Baris terakhir yang paling mengejutkan, dan dibahas di bagian error. Di pandas 3, kurung siku pada Series selalu membaca isinya sebagai label. Karena tidak ada menu berlabel 0, hasilnya `KeyError`. Untuk posisi, pakai `iloc`.',
      ),

      h2('Rangkuman'),
      ul(
        'Series adalah array NumPy berlabel. DataFrame adalah tabel berisi beberapa Series yang berbagi index.',
        'Label diakses dengan kurung siku seperti dict, posisi dengan `iloc`.',
        'Setiap kolom DataFrame punya dtype sendiri. Kolom teks di pandas 3 ber-dtype `str`, bukan `object` seperti di tutorial lama.',
        'Satu nilai hilang di kolom bilangan bulat mengubah seluruh kolom menjadi float. dtype `Int64` menyimpannya sebagai `<NA>` dan tetap bulat.',
        'Operasi, mask, dan method teks dari Bab 2 dan 3 bekerja langsung pada kolom.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menerima daftar stok croissant tiga cabang dari kasir. Cabang Depok belum mengirim angkanya, sehingga ia mengetik `None`. Laporannya menampilkan stok `18.0` dan `22.0`, dan Bu Rina bertanya kenapa ada setengah croissant.',
      ),
      steps(
        {
          title: 'Kenali penyebabnya',
          body: 'Satu nilai `None` membuat kolom menjadi float, sesuai bagian 3. Angkanya tetap benar, hanya tampilannya berpecahan.',
        },
        {
          title: 'Putuskan apakah boleh kosong',
          body: 'Stok Depok memang belum diketahui, jadi mengisinya dengan 0 akan berbohong, pelajaran yang sama dengan sub-bab 3.6.',
        },
        {
          title: 'Pakai dtype yang tepat',
          body: 'Dimas membuat Series dengan `dtype="Int64"`. Angkanya kembali bulat, dan nilai Depok tampil `<NA>`, jelas terbaca sebagai belum ada.',
        },
      ),
      p(
        'Laporan berikutnya menampilkan 18, `<NA>`, dan 22. Bu Rina langsung mengerti bahwa Depok belum melapor, dan tidak ada lagi setengah croissant. Kategori kedua membahas cara mengubah dtype seluruh kolom dataset dengan cara yang sama.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        ---------------------------------------------------------------------------
        KeyError                                  Traceback (most recent call last)
        ...
        KeyError: 0
        `,
        { caption: 'Awal dan akhir traceback asli dari harga[0], pandas 3.1.0' },
      ),
      p(
        'Di pandas versi lama, `harga[0]` pada Series berlabel teks diam-diam diartikan sebagai posisi pertama. Catatan rilis pandas 3.0 menyebut perilaku itu diubah, sehingga kunci bilangan bulat di kurung siku Series selalu diperlakukan sebagai label, tidak pernah sebagai posisi, sama seperti DataFrame. Banyak tutorial di internet masih memakai bentuk lama dan akan gagal di pandas 3. Untuk posisi, tulis `harga.iloc[0]`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`KeyError: 0` pada Series berlabel teks',
            'Pandas 3 membaca 0 sebagai label',
            'Pakai `iloc[0]` untuk posisi',
          ],
          ["`KeyError: 'Mocha'`", 'Label tidak ada di index', 'Periksa `harga.index`'],
          [
            'Tidak ada error, angka bulat tampil `18000.0`',
            'Ada nilai hilang di kolom',
            'Pakai `dtype="Int64"` atau isi nilai yang hilang dengan sadar',
          ],
          [
            'Tidak ada error, dtype tertulis `object`, bukan `str`',
            'Tutorial atau lingkungan memakai pandas versi lama',
            'Periksa `pd.__version__`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengikuti tutorial lama apa adanya',
            'Kodenya terlihat sederhana',
            'Beberapa perilaku berubah di pandas 3, misalnya `harga[0]`',
          ],
          [
            'Menyimpan kolom berpasangan dalam dua Series terpisah',
            'Seperti dua array di Bab 3',
            'Pasangan bisa tergeser. Satukan dalam satu DataFrame',
          ],
          [
            'Mengisi nilai hilang dengan 0 supaya tetap bulat',
            'Tampilannya jadi rapi',
            'Angka 0 berbohong, sedangkan `Int64` tetap jujur',
          ],
          [
            'Mengira `dtype: object` di bawah `dtypes` milik sebuah kolom',
            'Letaknya di bawah daftar kolom',
            'Itu dtype daftar itu sendiri, bukan kolom',
          ],
        ],
      ),
      p(
        'Baris pertama adalah alasan setiap bab di jalur ini menulis versinya. Saat sebuah contoh dari internet gagal, periksa dulu versi pandas yang dipakai penulisnya sebelum menyimpulkan kodemu salah.',
      ),
      callout(
        'info',
        'Membaca dokumentasi sesuai versi',
        'Dokumentasi pandas punya halaman per versi, dan halaman yang dirujuk materi ini adalah versi 3.1.0. Panduan migrasi pandas merangkum perubahan dari versi 2 ke 3, termasuk dtype string dan Copy-on-Write yang dibahas di sub-bab 4.3.',
      ),

      references(
        {
          label: 'Intro to data structures',
          href: 'https://pandas.pydata.org/docs/user_guide/dsintro.html',
          source: 'pandas',
          note: 'Series dan DataFrame',
        },
        {
          label: 'What kind of data does pandas handle?',
          href: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/01_table_oriented.html',
          source: 'pandas',
        },
        {
          label: 'Migration Guides',
          href: 'https://pandas.pydata.org/docs/user_guide/migration.html',
          source: 'pandas',
          note: 'dtype string bawaan dan Copy-on-Write di pandas 3',
        },
        {
          label: "What's new in 3.0.0",
          href: 'https://pandas.pydata.org/docs/whatsnew/v3.0.0.html',
          source: 'pandas',
          note: 'Kunci bilangan bulat di Series selalu dibaca sebagai label',
        },
        {
          label: 'Nullable integer data type',
          href: 'https://pandas.pydata.org/docs/user_guide/integer_na.html',
          source: 'pandas',
        },
      ),
    ],
  ),

  written(
    'membaca-csv',
    'Membaca CSV dan Mengenali Data',
    10,
    'Mengunduh dataset Kopi Pagi, membacanya dengan read_csv, lalu mengenali isinya lewat head, shape, info, describe, value_counts, dan nunique sebelum menghitung apa pun, termasuk tanggal yang terbaca sebagai teks.',
    [
      p(
        'Untuk pertama kalinya di jalur ini, kamu akan memegang data sungguhan, yaitu seluruh transaksi Kopi Pagi selama enam bulan pertama 2026. Godaan pertama setiap orang adalah langsung menghitung total penjualan. Data scientist berpengalaman justru melakukan hal lain lebih dulu, yaitu berkenalan dengan datanya. Berapa barisnya, apa saja kolomnya, apa jenis setiap kolom, dan di mana ada yang kosong.',
      ),
      p(
        'Kebiasaan ini mencegah sebagian besar kesalahan yang dibahas di Bab 1 sampai 3, seperti angka yang tersimpan sebagai teks dan data hilang yang menular. Sub-bab ini mengajarkan enam perintah yang dijalankan setiap kali membuka dataset baru, dan memperlihatkan apa yang dikatakan masing-masing tentang data Kopi Pagi.',
      ),
      callout(
        'info',
        'Unduh datanya dulu',
        'Dataset Kopi Pagi adalah data fiktif yang dibuat untuk jalur ini. Unduh [transaksi.csv](/data/kopi-pagi/transaksi.csv), sekitar 1,8 MB, lalu simpan di folder yang sama dengan notebook-mu, misalnya `belajar-data`. Isinya tidak akan berubah selama materi ini dipakai, sehingga setiap angka di bab ini bisa kamu cocokkan persis.',
      ),

      terms(
        {
          term: 'CSV',
          meaning:
            'Singkatan comma-separated values, nilai yang dipisah koma. File teks berisi tabel, satu baris per baris tabel, dan nilai dalam satu baris dipisah koma. Baris pertama biasanya nama kolom. Jalur Spreadsheet membahas CSV dari sisi Excel dan LibreOffice.',
        },
        {
          term: 'read_csv',
          meaning:
            'Fungsi pandas untuk membaca file CSV menjadi DataFrame, ditulis `pd.read_csv("transaksi.csv")`. Ia menebak dtype setiap kolom dari isinya, berbeda dengan modul `csv` di sub-bab 2.8 yang membaca semuanya sebagai teks.',
        },
        {
          term: 'head dan tail',
          meaning:
            'Method yang menampilkan beberapa baris pertama dan terakhir, lima baris bila tidak disebut. Cara tercepat melihat bentuk data tanpa mencetak 27 ribu baris.',
        },
        {
          term: 'info',
          meaning:
            'Method yang mencetak ringkasan teknis DataFrame, yaitu banyaknya baris, nama dan dtype setiap kolom, banyaknya nilai yang tidak kosong, dan perkiraan pemakaian memori. Satu perintah ini menjawab hampir semua pertanyaan perkenalan.',
        },
        {
          term: 'describe',
          meaning:
            'Method yang merangkum kolom angka, yaitu banyaknya nilai, rata-rata, standard deviation, minimum, kuartil, dan maksimum. Kuartil 25%, 50%, dan 75% adalah nilai yang membagi data terurut menjadi empat bagian, dan 50% sama dengan median.',
        },
        {
          term: 'value_counts dan nunique',
          meaning:
            '`value_counts` menghitung berapa kali setiap nilai muncul di satu kolom, padanan perulangan penghitung di sub-bab 2.6 dalam satu baris. `nunique` menghitung banyaknya nilai berbeda.',
        },
        {
          term: 'parse_dates',
          meaning:
            'Argumen `read_csv` yang meminta kolom tertentu dibaca sebagai tanggal, bukan teks, misalnya `parse_dates=["tanggal"]`. Tanpa argumen ini, tanggal di CSV dibaca sebagai teks biasa.',
        },
      ),

      h2('1. Membaca dan melihat sekilas'),
      code('python', denganBaca(`df.head()`)),
      code(
        'text',
        `
           no_struk     tanggal    jam cabang   kode        menu kategori  jumlah  \\
        0         1  2026-01-01  07:15  Bogor  KP-01   Kopi susu     Kopi       2
        1         2  2026-01-01  07:22  Depok  KP-01   Kopi susu     Kopi       1
        2         3  2026-01-01  07:31  Bogor  MK-01  Roti bakar  Makanan       1
        3         4  2026-01-01  07:34  Bogor  TH-02   Teh lemon      Teh       1
        4         5  2026-01-01  07:49  Depok  KP-02   Americano     Kopi       1

           harga metode_bayar id_member
        0  17000         QRIS       NaN
        1  17000         QRIS       NaN
        2  16000        Tunai       NaN
        3  13000        Debit       NaN
        4  15000        Tunai       NaN
        `,
        {
          caption:
            'Keluaran asli bentuk teks. Di JupyterLab tabel ini tampil utuh tanpa terpotong menjadi dua bagian',
        },
      ),
      p(
        'Tabelnya terlalu lebar untuk satu baris teks, sehingga pandas memotongnya menjadi dua bagian dan menandai sambungannya dengan garis miring terbalik di ujung baris. Setiap baris adalah satu menu di dalam satu struk. Struk nomor 1 dibuat pukul 07.15 di Bogor, berisi 2 kopi susu seharga 17.000. Satu struk bisa berisi beberapa baris dengan nomor yang sama. Struk 5 di Depok pukul 07.49 contohnya, ia punya baris kedua tepat di bawah tampilan ini, 3 kopi susu, sehingga baris 4 dan 5 sama-sama bernomor struk 5.',
      ),
      p(
        '`df.shape` menghasilkan `(27108, 11)`, yaitu 27.108 baris dan 11 kolom. `df.tail(3)` memperlihatkan baris terakhir, struk 18121 tanggal 30 Juni 2026 pukul 21.54 di Bandung. Kolom `id_member` berisi `NaN` di lima baris pertama, artinya pelanggannya bukan member.',
      ),

      h2('2. info, perkenalan dalam satu perintah'),
      code('python', `df.info()`),
      code(
        'text',
        `
        <class 'pandas.DataFrame'>
        RangeIndex: 27108 entries, 0 to 27107
        Data columns (total 11 columns):
         #   Column        Non-Null Count  Dtype
        ---  ------        --------------  -----
         0   no_struk      27108 non-null  int64
         1   tanggal       27108 non-null  str
         2   jam           27108 non-null  str
         3   cabang        27108 non-null  str
         4   kode          27108 non-null  str
         5   menu          27108 non-null  str
         6   kategori      27108 non-null  str
         7   jumlah        27108 non-null  int64
         8   harga         27108 non-null  int64
         9   metode_bayar  27108 non-null  str
         10  id_member     6081 non-null   str
        dtypes: int64(3), str(8)
        memory usage: 2.3 MB
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Baca dari atas. RangeIndex berarti index bawaan 0 sampai 27107. Kolom Non-Null Count adalah banyaknya nilai yang tidak kosong, dan hanya `id_member` yang tidak penuh, 6.081 dari 27.108. Kolom Dtype memperlihatkan bahwa `read_csv` menebak dengan benar, `jumlah` dan `harga` menjadi `int64`, sehingga bisa langsung dihitung. Bandingkan dengan modul `csv` di sub-bab 2.8, yang membaca angka sebagai teks.',
      ),
      p(
        'Satu hal yang tidak ditebak adalah tanggal. `tanggal` dan `jam` ber-dtype `str`, teks biasa. `df["tanggal"].min(), df["tanggal"].max()` tetap menghasilkan `(\'2026-01-01\', \'2026-06-30\')` karena format tahun-bulan-tanggal kebetulan terurut benar sebagai teks, tetapi kamu belum bisa bertanya hari apa atau bulan apa. Bagian 4 memperbaikinya.',
      ),

      h2('3. describe, value_counts, dan nunique'),
      code('python', `df.describe()`),
      code(
        'text',
        `
                   no_struk        jumlah         harga
        count  27108.000000  27108.000000  27108.000000
        mean    9030.062749      1.231371  16657.259849
        std     5234.549097      0.491370   3273.654105
        min        1.000000      1.000000  12000.000000
        25%     4476.750000      1.000000  13000.000000
        50%     9031.000000      1.000000  16000.000000
        75%    13563.250000      1.000000  20000.000000
        max    18121.000000      3.000000  22000.000000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`describe` hanya merangkum kolom angka. Rata-rata jumlah per baris 1,23 gelas, dan minimal 1, maksimal 3, sehingga tidak ada jumlah nol atau negatif seperti data rusak di sub-bab 2.6. Harga berkisar 12.000 sampai 22.000, cocok dengan daftar menu. Baris `no_struk` tidak berarti apa-apa. Rata-rata nomor struk bukan informasi, dan itu pengingat bahwa tidak semua kolom angka adalah besaran yang bisa dirata-rata.',
      ),
      table(
        ['Kode', 'Hasil asli kernel', 'Artinya'],
        [
          [
            '`df["cabang"].value_counts()`',
            'Bandung 10476, Bogor 9245, Depok 7387',
            'Baris transaksi per cabang',
          ],
          [
            '`df["id_member"].isna().sum(), df["id_member"].notna().sum()`',
            '`(np.int64(21027), np.int64(6081))`',
            'Baris tanpa dan dengan member',
          ],
          [
            '`df["no_struk"].nunique(), df["id_member"].nunique()`',
            '`(18121, 285)`',
            'Banyaknya struk dan member berbeda',
          ],
          [
            '`df["menu"].unique()`',
            'Tujuh menu, dimulai Kopi susu',
            'Nilai yang muncul di kolom menu',
          ],
        ],
      ),
      p(
        'Dari 27.108 baris, hanya ada 18.121 struk, karena satu struk bisa berisi beberapa menu. Ada 285 member berbeda yang pernah bertransaksi. Menghitung kosong dengan `isna().sum()` adalah versi pandas dari `np.isnan(...).sum()` di sub-bab 3.6, dan bekerja untuk kolom teks juga.',
      ),

      h2('4. Membaca tanggal sebagai tanggal'),
      code(
        'python',
        `
        df2 = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
        df2["tanggal"].dtype, df2["tanggal"].min()
        `,
      ),
      code('text', `(dtype('<M8[us]'), Timestamp('2026-01-01 00:00:00'))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Sekarang kolom tanggal ber-dtype `<M8[us]`, cara NumPy menulis datetime64 dengan ketelitian mikrodetik, dan nilainya berupa Timestamp, bukan teks. Catatan rilis pandas 3.0 menyebut ketelitian bawaan saat membaca tanggal kini mikrodetik, sehingga tutorial lama yang menulis `ns` untuk nanodetik tidak cocok lagi persis. Untuk data per hari seperti Kopi Pagi, perbedaan ini tidak berpengaruh. Sub-bab 4.5 memakai kolom tanggal ini untuk mencari nama hari.',
      ),

      h2('Coba sendiri'),
      p(
        'Ambil tiga baris acak dengan `df.sample(3, random_state=2026)`. Argumen `random_state` berperan seperti seed di sub-bab 3.6, sehingga hasilnya sama di komputer siapa pun yang memakai dataset dan versi yang sama. Tebak dulu apakah ketiga baris itu dari cabang yang sama.',
      ),
      table(
        ['Index baris', 'Tanggal dan jam', 'Cabang', 'Menu dan jumlah'],
        [
          ['8284', '2026-03-07 09:19', 'Bogor', 'Kopi susu, 1'],
          ['9060', '2026-03-13 11:48', 'Bogor', 'Americano, 1'],
          ['11304', '2026-03-28 13:21', 'Depok', 'Latte, 2'],
        ],
        'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      ),
      p(
        'Mengambil sampel acak adalah cara yang baik untuk melihat isi data di luar baris pertama, yang sering kali tidak mewakili, misalnya karena semuanya dari hari pertama.',
      ),

      h2('Rangkuman'),
      ul(
        '`pd.read_csv` membaca CSV menjadi DataFrame dan menebak dtype setiap kolom.',
        'Enam perintah perkenalan, `head`, `shape`, `info`, `describe`, `value_counts`, dan `nunique`, dijalankan sebelum menghitung apa pun.',
        '`info` memperlihatkan dtype dan banyaknya nilai yang tidak kosong. `isna().sum()` menghitung yang kosong.',
        'Tanggal dibaca sebagai teks kecuali diminta dengan `parse_dates`. Di pandas 3 ketelitiannya mikrodetik.',
        'Tidak semua kolom angka bisa dirata-rata, misalnya nomor struk.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina bertanya, berapa jumlah transaksi setiap cabang? Dimas menjawab cepat dengan `value_counts`, Bandung 10.476. Lalu ia teringat hasil `nunique` di bagian 3. Angka 10.476 adalah banyaknya baris, bukan banyaknya struk, dan satu struk bisa berisi tiga baris.',
      ),
      p(
        'Pertanyaan Bu Rina ternyata punya tiga jawaban yang sama-sama benar, tergantung yang dihitung, yaitu baris menu, struk, atau gelas. Seperti pelajaran sub-bab 1.1, Dimas bertanya balik apa maksudnya. Bu Rina ingin tahu berapa kali pelanggan datang ke kasir, jadi yang dihitung adalah struk. Menghitung struk per cabang butuh `groupby`, yang dibahas di kategori kedua. Untuk sementara, Dimas mencatat di laporannya bahwa angka 10.476 adalah baris menu, bukan kunjungan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        FileNotFoundError: [Errno 2] No such file or directory: 'Transaksi.csv'
        `,
        { caption: 'Baris terakhir traceback asli dari pd.read_csv("Transaksi.csv")' },
      ),
      p(
        'Nama file membedakan huruf besar kecil di Linux, sehingga `Transaksi.csv` dan `transaksi.csv` adalah dua file berbeda. Windows dan macOS dengan pengaturan bawaannya tidak membedakannya, sehingga notebook yang berjalan di laptopmu bisa gagal saat dipindah ke server Linux. Penyebab lain yang sama seringnya adalah file tersimpan di folder Unduhan, bukan di folder notebook. Periksa folder kerja notebook di file browser JupyterLab, dan pindahkan file ke sana.',
      ),
      code(
        'python',
        `
        salah = pd.read_csv("transaksi.csv", sep=";")
        salah.shape, salah.columns.tolist()
        `,
      ),
      code(
        'text',
        `
        ((27108, 1),
         ['no_struk,tanggal,jam,cabang,kode,menu,kategori,jumlah,harga,metode_bayar,id_member'])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kesalahan yang lebih licin tidak memunculkan error. File ini dipisah koma, tetapi Dimas mengira titik koma, karena jalur Spreadsheet menyebut file dari komputer berpengaturan Indonesia sering memakai titik koma. Dengan `sep=";"`, pandas tidak menemukan satu pun titik koma. Seluruh baris masuk ke satu kolom bernama sangat panjang. `shape` dengan satu kolom adalah tanda paling cepat bahwa pemisahnya salah.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`FileNotFoundError: ... Transaksi.csv`',
            'Nama salah ketik atau file di folder lain',
            'Periksa ejaan dan letak file',
          ],
          [
            'Tidak ada error, `shape` hanya satu kolom',
            'Pemisah `sep` tidak cocok dengan isi file',
            'Buka file sebagai teks, lihat pemisahnya',
          ],
          [
            'Tidak ada error, tanggal tidak bisa ditanya harinya',
            'Tanggal terbaca sebagai `str`',
            '`parse_dates=["tanggal"]`',
          ],
          [
            'Tidak ada error, kolom angka ber-dtype `str`',
            'Ada teks di kolom itu, misalnya titik ribuan',
            'Periksa `info()` lalu bersihkan, kategori kedua',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Langsung menghitung total setelah membaca',
            'Ingin cepat dapat jawaban',
            'Masalah dtype dan data kosong baru ketahuan di laporan',
          ],
          [
            'Menganggap banyaknya baris sama dengan banyaknya transaksi',
            'Satu baris terasa seperti satu transaksi',
            'Satu struk bisa berisi beberapa baris menu',
          ],
          [
            'Melihat `head()` saja',
            'Lima baris pertama terlihat rapi',
            'Baris pertama sering tidak mewakili. Pakai juga `sample`',
          ],
          [
            'Merata-rata semua kolom angka',
            '`describe` menampilkannya',
            'Nomor struk dan kode bukan besaran',
          ],
        ],
      ),
      p(
        'Baris kedua adalah sumber laporan salah yang paling umum di data transaksi. Selalu tanyakan satu baris data ini mewakili apa, lalu periksa dengan `nunique` pada kolom yang seharusnya unik.',
      ),
      callout(
        'tip',
        'Sel perkenalan',
        'Jadikan kebiasaan, setiap notebook yang membaca data punya satu sel tepat setelah `read_csv` berisi `df.shape`, `df.info()`, dan `df.isna().sum()`. Restart Kernel and Run All Cells dari sub-bab 1.4 akan mencetaknya ulang setiap kali, sehingga perubahan data langsung terlihat.',
      ),

      references(
        {
          label: 'How do I read and write tabular data?',
          href: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/02_read_write.html',
          source: 'pandas',
        },
        {
          label: 'pandas.read_csv',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html',
          source: 'pandas',
          note: 'sep, parse_dates, dan argumen lainnya',
        },
        {
          label: 'pandas.DataFrame.info',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.info.html',
          source: 'pandas',
        },
        {
          label: 'pandas.DataFrame.describe',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.describe.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.value_counts',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.value_counts.html',
          source: 'pandas',
        },
        {
          label: "What's new in 3.0.0",
          href: 'https://pandas.pydata.org/docs/whatsnew/v3.0.0.html',
          source: 'pandas',
          note: 'Ketelitian bawaan tanggal menjadi mikrodetik',
        },
      ),
    ],
  ),

  written(
    'memilih-kolom-dan-baris',
    'Memilih Kolom dan Baris, loc, iloc, dan Copy-on-Write',
    10,
    'Mengambil kolom dan baris dengan kurung siku, loc untuk label, dan iloc untuk posisi, memahami index yang berlubang setelah menyaring, lalu Copy-on-Write di pandas 3 yang membuat setiap potongan berperilaku seperti salinan.',
    [
      p(
        'Dimas ingin mengubah semua jumlah transaksi cabang Bogor menjadi nol untuk sebuah simulasi. Ia menulis `df[df["cabang"] == "Bogor"]["jumlah"] = 0`, cara yang ia lihat di sebuah forum. Sel berjalan, muncul peringatan panjang berwarna merah muda, dan ketika ia memeriksa `df`, tidak ada satu angka pun yang berubah.',
      ),
      p(
        'Peringatan itu datang dari aturan baru pandas 3 bernama Copy-on-Write, yang menutup masalah view dari sub-bab 3.3. Sebelum sampai ke sana, sub-bab ini mengajarkan cara memilih kolom dan baris dengan benar, karena aturan Copy-on-Write paling mudah dipahami lewat cara memilih itu.',
      ),

      terms(
        {
          term: 'kurung siku pada DataFrame',
          meaning:
            '`df["menu"]` mengambil satu kolom sebagai Series, dan `df[["menu", "harga"]]` dengan kurung siku ganda mengambil beberapa kolom sebagai DataFrame. Bila isinya boolean mask, kurung siku menyaring baris.',
        },
        {
          term: 'loc',
          meaning:
            'Pemilih berdasarkan label, ditulis `df.loc[baris, kolom]`. Label baris adalah index, dan label kolom adalah nama kolom. Slicing dengan `loc` menyertakan label akhirnya, berbeda dengan slicing Python.',
        },
        {
          term: 'iloc',
          meaning:
            'Pemilih berdasarkan posisi, ditulis `df.iloc[baris, kolom]` dengan nomor mulai dari 0. Huruf i di depan berarti integer. Slicing dengan `iloc` tidak menyertakan posisi akhirnya, sama seperti slicing Python.',
        },
        {
          term: 'reset_index',
          meaning:
            'Method untuk membuat ulang index menjadi 0, 1, 2, dan seterusnya. Argumen `drop=True` membuang index lama alih-alih menyimpannya sebagai kolom baru.',
        },
        {
          term: 'Copy-on-Write (CoW)',
          meaning:
            'Aturan pandas 3 yang membuat setiap DataFrame atau Series yang diturunkan dari objek lain selalu berperilaku seperti salinan. Panduan migrasi pandas menyebutnya mode bawaan dan satu-satunya mode di pandas 3.0. Data baru benar-benar disalin hanya saat salah satu objek diubah, dan dari situ namanya berasal.',
        },
        {
          term: 'chained assignment',
          meaning:
            'Mengubah data lewat dua kurung siku berderet, misalnya `df[mask]["jumlah"] = 0`. Panduan migrasi pandas menyebut chained assignment tidak akan pernah berhasil di pandas 3, dan pandas memunculkan `ChainedAssignmentError` sebagai peringatan.',
        },
      ),

      h2('1. Memilih kolom'),
      code('python', denganBaca(`df[["tanggal", "cabang", "menu", "jumlah"]].head(3)`)),
      code(
        'text',
        `
              tanggal cabang        menu  jumlah
        0  2026-01-01  Bogor   Kopi susu       2
        1  2026-01-01  Depok   Kopi susu       1
        2  2026-01-01  Bogor  Roti bakar       1
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kurung siku ganda berisi list nama kolom menghasilkan DataFrame baru dengan kolom yang diminta, dalam urutan yang ditulis. Bedanya dengan kurung siku tunggal terlihat dari shape. `df[["menu"]].shape, df["menu"].shape` menghasilkan `((27108, 1), (27108,))`, yang pertama tabel satu kolom dan yang kedua Series. Keduanya berisi data yang sama, tetapi Series lebih tepat untuk dihitung, dan DataFrame lebih tepat untuk ditampilkan atau disimpan.',
      ),

      h2('2. loc untuk label, iloc untuk posisi'),
      table(
        ['Kode', 'Hasil asli kernel'],
        [
          ['`df.loc[0, "menu"], df.iloc[0, 5]`', "`('Kopi susu', 'Kopi susu')`"],
          ['`df.loc[0:2, ["menu", "harga"]]`', 'Tiga baris, index 0, 1, dan 2'],
          ['`df.iloc[0:2, [5, 8]]`', 'Dua baris, posisi 0 dan 1'],
        ],
      ),
      p(
        'Baris pertama mengambil sel yang sama dengan dua cara. `loc` memakai label baris 0 dan nama kolom `menu`. `iloc` memakai posisi baris 0 dan posisi kolom 5, karena `menu` adalah kolom keenam. Baris kedua dan ketiga memperlihatkan perbedaan penting. `loc[0:2]` menyertakan label 2, sehingga hasilnya tiga baris, sedangkan `iloc[0:2]` berhenti sebelum posisi 2, sehingga hasilnya dua baris. `df.loc[0]` tanpa kolom mengambil seluruh baris pertama sebagai Series yang dtype-nya `object`, karena isinya campuran teks dan angka.',
      ),

      h2('3. Index yang berlubang setelah menyaring'),
      code(
        'python',
        `
        depok = df[df["cabang"] == "Depok"]
        depok.index[:3].tolist()
        `,
      ),
      code('text', `[1, 4, 5]`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Menyaring mempertahankan index asli. Baris Depok pertama punya label 1, karena baris 0 adalah transaksi Bogor. Akibatnya `depok.loc[0]` menghasilkan `KeyError: 0`, karena label 0 tidak ada di `depok`. Yang ada adalah posisi 0, sehingga `depok.iloc[0]["menu"]` dan `depok.loc[1, "menu"]` sama-sama menghasilkan `Kopi susu`. Bila index lama memang tidak dibutuhkan, `depok.reset_index(drop=True)` memberi index baru mulai 0.',
      ),
      p(
        'Ini alasan terkuat untuk membiasakan diri memilih antara `loc` dan `iloc` secara sadar. Pertanyaannya selalu, saya sedang menyebut label baris atau urutan baris? Setelah menyaring, keduanya tidak lagi sama.',
      ),

      h2('4. Copy-on-Write di pandas 3'),
      code(
        'python',
        `
        bogor = df[df["cabang"] == "Bogor"]
        bogor["jumlah"] = 0
        (df["jumlah"] == 0).sum(), (bogor["jumlah"] == 0).sum()
        `,
      ),
      code('text', `(np.int64(0), np.int64(9245))`, {
        caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0',
      }),
      p(
        'Semua 9.245 baris di `bogor` menjadi nol, tetapi `df` tidak tersentuh, nol baris berjumlah nol. Panduan migrasi pandas menjelaskan aturannya, setiap DataFrame atau Series yang diturunkan dari objek lain dengan cara apa pun selalu berperilaku seperti salinan. Bandingkan dengan view NumPy di sub-bab 3.3, tempat mengubah potongan ikut mengubah aslinya. Di pandas 3, potongan selalu aman diubah, dan tidak perlu lagi `.copy()` hanya untuk menghindari kejutan seperti itu.',
      ),
      callout(
        'warning',
        'Dua nama tetap satu tabel',
        'Copy-on-Write hanya berlaku untuk objek yang diturunkan, misalnya hasil saringan atau kolom yang dipilih. Menulis `b = a` tidak menurunkan apa pun, persis seperti dua nama untuk satu list di sub-bab 2.3. Coba `a = pd.DataFrame({"x": [1, 2]})`, lalu `b = a` dan `b.loc[0, "x"] = 99`. Hasil `a.loc[0, "x"], b is a` adalah `(np.int64(99), True)`, sehingga `a` ikut berubah. Untuk salinan yang sengaja dipisah, tetap tulis `a.copy()`, seperti di studi kasus sub-bab ini.',
      ),
      p(
        'Konsekuensinya, satu-satunya cara mengubah `df` adalah mengubah `df` itu sendiri, dalam satu langkah. Bentuk yang benar memakai `loc` dengan mask dan nama kolom sekaligus.',
      ),
      code(
        'python',
        `
        df.loc[df["cabang"] == "Bogor", "catatan"] = "kota hujan"
        df["catatan"].notna().sum(), df["catatan"].dtype
        `,
      ),
      code('text', `(np.int64(9245), <StringDtype(storage='python', na_value=nan)>)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Kolom baru `catatan` terisi di 9.245 baris Bogor, dan baris lain berisi NaN. dtype-nya ditampilkan panjang, `StringDtype(...)`, padahal itu dtype `str` yang sama dengan bagian sebelumnya. Bentuk panjang ini muncul saat dtype ditampilkan sendirian, dan kamu tidak perlu menghafalnya. Bila library pyarrow ikut terpasang di lingkunganmu, tampilannya menjadi `<StringDtype(na_value=nan)>` tanpa kata storage, tetapi dtype-nya tetap `str` yang sama.',
      ),

      h2('5. loc dengan mask dan kolom sekaligus'),
      p(
        '`loc` tidak hanya menerima label. Bagian barisnya juga bisa diisi mask, sehingga menyaring baris dan memilih kolom terjadi dalam satu langkah, bentuk yang sama dengan cara mengubah data di bagian 4.',
      ),
      code(
        'python',
        `
        df.loc[df["cabang"] == "Depok", ["menu", "jumlah"]].head(3)
        `,
      ),
      code(
        'text',
        `
                menu  jumlah
        1  Kopi susu       1
        4  Americano       1
        5  Kopi susu       3
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Index 1, 4, dan 5 adalah label asli baris Depok, sesuai bagian 3. Baris 4 dan 5 sama-sama milik struk nomor 5, yang dibahas di sub-bab 4.2. Dengan satu kolom, hasilnya Series yang langsung bisa dirangkum. `df.loc[df["cabang"] == "Depok", "jumlah"].sum()` menghasilkan 9076, banyaknya gelas dan potong makanan yang terjual di Depok selama enam bulan. Untuk mengambil baris terakhir menurut posisi, `df.iloc[-2:]` memberi dua baris terakhir, yaitu Latte dan Teh lemon dari struk 18121.',
      ),

      table(
        ['Yang ingin diambil', 'Bentuk kode', 'Hasilnya'],
        [
          ['Satu kolom', '`df["menu"]`', 'Series'],
          ['Beberapa kolom', '`df[["menu", "harga"]]`', 'DataFrame'],
          ['Baris menurut label', '`df.loc[0]` atau `df.loc[0:2]`', 'Label akhir ikut'],
          ['Baris menurut posisi', '`df.iloc[0]` atau `df.iloc[0:2]`', 'Posisi akhir tidak ikut'],
          [
            'Baris bersyarat, kolom tertentu',
            '`df.loc[mask, ["menu", "jumlah"]]`',
            'Saring dan pilih sekaligus',
          ],
          [
            'Mengubah data asli',
            '`df.loc[mask, "kolom"] = nilai`',
            'Satu langkah, sesuai Copy-on-Write',
          ],
        ],
        'Rangkuman sub-bab ini, semua bentuknya dijalankan di kernel Jupyter',
      ),

      h2('Coba sendiri'),
      p('Tanpa menjalankan dulu, tebak berapa baris yang dihasilkan setiap kode berikut.'),
      table(
        ['Kode', 'Jawaban'],
        [
          ['`df.loc[0:2]`', '3 baris, karena loc menyertakan label akhir'],
          ['`df.iloc[0:2]`', '2 baris, karena iloc tidak menyertakan posisi akhir'],
          ['`depok.loc[0]`', '`KeyError: 0`, karena label 0 milik baris Bogor'],
        ],
        'Ketiganya dibuktikan di kernel Jupyter untuk sub-bab ini',
      ),
      p(
        'Bila tebakanmu untuk baris pertama dan kedua sama, ingat bahwa loc dan iloc berbeda justru di batas akhirnya. Dokumentasi pandas menandai perbedaan ini dengan tanda seru, berlawanan dengan slicing Python biasa, awal dan akhir sama-sama disertakan bila ada di index.',
      ),

      h2('Rangkuman'),
      ul(
        '`df["kolom"]` menghasilkan Series, `df[["a", "b"]]` menghasilkan DataFrame.',
        '`loc` memilih dengan label dan menyertakan label akhir. `iloc` memilih dengan posisi dan tidak menyertakan posisi akhir.',
        'Menyaring mempertahankan index asli, sehingga label dan posisi tidak lagi sama. `reset_index(drop=True)` membuat ulang index.',
        'Di pandas 3 dengan Copy-on-Write, setiap potongan berperilaku seperti salinan. Mengubah potongan tidak mengubah aslinya.',
        'Untuk mengubah data asli, tulis dalam satu langkah, `df.loc[mask, "kolom"] = nilai`. Chained assignment tidak pernah berhasil.',
      ),

      h2('Studi kasus di project nyata'),
      p('Kembali ke simulasi Dimas. Ini peringatan yang ia lihat saat menulis chained assignment.'),
      code(
        'text',
        `
        /tmp/ipykernel_47/2365041661.py:1: ChainedAssignmentError: A value is being set on a copy of a DataFrame or Series through chained assignment.
        Such chained assignment never works to update the original DataFrame or Series, because the intermediate object on which we are setting values always behaves as a copy (due to Copy-on-Write).

        Try using '.loc[row_indexer, col_indexer] = value' instead, to perform the assignment in a single step.
        `,
        {
          caption:
            'Potongan peringatan asli dari `df[df["cabang"] == "Bogor"]["jumlah"] = 0`, pandas 3.1.0, tanpa baris link dokumentasi dan baris kode di akhirnya. Awal baris pertama adalah nama file sementara milik kernel, berbeda di setiap komputer. Sesudahnya `(df["jumlah"] == 0).sum()` tetap 0',
        },
      ),
      p(
        'Pesannya menjelaskan dirinya sendiri. Kurung siku pertama menghasilkan potongan Bogor, yang berperilaku seperti salinan, lalu kurung siku kedua mengubah salinan itu, yang langsung dibuang. Hasil yang benar didapat dengan satu langkah, `df.loc[df["cabang"] == "Bogor", "jumlah"] = 0`. Dimas sebenarnya tidak ingin merusak data asli untuk simulasi, jadi ia memilih cara yang lebih aman, yaitu membuat `simulasi = df.copy()` lalu mengubah `simulasi` dengan `loc`. Data asli tetap utuh untuk laporan lain.',
      ),
      p(
        'Ia memeriksanya, bukan sekadar percaya. `(df["jumlah"] == 0).sum(), (simulasi["jumlah"] == 0).sum()` menghasilkan `(np.int64(0), np.int64(9245))`. Data asli tidak punya satu pun jumlah nol, dan salinan simulasinya punya 9.245, tepat sebanyak baris Bogor. Dua angka ini, dijalankan sesudah setiap perubahan, adalah bukti termurah bahwa perubahan jatuh ke tabel yang dimaksud.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        KeyError: 'Menu'
        KeyError: 0
        `,
        { caption: 'Baris terakhir traceback asli dari df["Menu"] dan depok.loc[0]' },
      ),
      p(
        'Error pertama sudah kamu kenal sejak sub-bab 1.1, nama kolom membedakan huruf besar kecil. Error kedua muncul karena label 0 tidak ada di DataFrame hasil saringan. Keduanya `KeyError`, karena keduanya mencari label yang tidak ada.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`KeyError: 'Menu'`",
            'Nama kolom beda huruf besar kecil',
            'Salin nama dari `df.columns`',
          ],
          [
            '`KeyError: 0` setelah menyaring',
            '`loc` mencari label yang tidak ada',
            'Pakai `iloc[0]` atau `reset_index(drop=True)`',
          ],
          [
            'Peringatan `ChainedAssignmentError`, data tidak berubah',
            'Dua kurung siku berderet saat mengubah',
            '`df.loc[mask, "kolom"] = nilai`',
          ],
          [
            'Tidak ada error, hasil `loc[0:2]` satu baris lebih banyak dari dugaan',
            'loc menyertakan label akhir',
            'Pakai `iloc` bila maksudnya posisi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengubah data dengan `df[mask]["kolom"] = nilai`',
            'Banyak contoh lama di internet memakainya',
            'Tidak pernah berhasil di pandas 3',
          ],
          [
            'Menambah `.copy()` di setiap potongan',
            'Saran lama untuk menghindari peringatan',
            'Di pandas 3 potongan sudah berperilaku seperti salinan',
          ],
          [
            'Memakai `loc` dengan nomor setelah menyaring',
            'Nomornya terlihat seperti posisi',
            'Itu label lama, bukan posisi',
          ],
          [
            'Mengira mengubah potongan ikut mengubah aslinya',
            'Begitu perilaku view di NumPy',
            'pandas 3 melindungi aslinya',
          ],
        ],
      ),
      p(
        'Dua baris pertama berasal dari era sebelum pandas 3. `.copy()` tetap berguna saat kamu memang ingin salinan terpisah yang disengaja, seperti `simulasi` di studi kasus, tetapi tidak lagi wajib hanya untuk menghindari peringatan.',
      ),
      callout(
        'tip',
        'Satu langkah, satu loc',
        'Saat mengubah data, tulis baris, kolom, dan nilai di dalam satu `loc`. Bentuk ini benar di pandas 3, benar di versi sebelumnya, dan langsung terbaca, ubah kolom ini di baris-baris itu.',
      ),

      references(
        {
          label: 'How do I select a subset of a DataFrame?',
          href: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/03_subset_data.html',
          source: 'pandas',
        },
        {
          label: 'Indexing and selecting data',
          href: 'https://pandas.pydata.org/docs/user_guide/indexing.html',
          source: 'pandas',
          note: 'loc, iloc, dan slicing berlabel yang menyertakan ujung',
        },
        {
          label: 'pandas.DataFrame.loc',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.loc.html',
          source: 'pandas',
        },
        {
          label: 'pandas.DataFrame.iloc',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.iloc.html',
          source: 'pandas',
        },
        {
          label: 'Migration Guides',
          href: 'https://pandas.pydata.org/docs/user_guide/migration.html',
          source: 'pandas',
          note: 'Copy-on-Write dan chained assignment di pandas 3',
        },
      ),
    ],
  ),
  written(
    'menyaring-baris',
    'Menyaring Baris dengan Syarat',
    10,
    'Menyaring transaksi dengan boolean mask seperti di NumPy, menggabungkan syarat, memakai isin, between, str.contains, notna, dan query, lalu mengenali saringan yang kosong atau salah sasaran tanpa pesan error.',
    [
      p(
        'Bu Rina menduga pelanggan cabang Bandung di pagi hari kebanyakan memesan kopi, sedangkan sore hari lebih banyak teh dan makanan. Bila benar, ia ingin menyiapkan lebih banyak susu di pagi hari dan lebih banyak roti di sore hari. Untuk menjawabnya, Dimas perlu mengambil sebagian baris saja, yaitu transaksi Bandung sebelum pukul 09.00.',
      ),
      p(
        'Menyaring baris di pandas memakai cara yang sama persis dengan boolean mask di sub-bab 3.3, hanya saja hasilnya tabel lengkap, bukan satu array. Sub-bab ini mengajarkan saringan dari yang paling sederhana sampai gabungan beberapa syarat, ditambah beberapa method yang membuat saringan umum lebih pendek. Lalu bagian error membahas saringan yang berjalan tanpa error tetapi diam-diam salah.',
      ),

      terms(
        {
          term: 'mask pada DataFrame',
          meaning:
            'Series berisi `True` dan `False`, satu untuk setiap baris, hasil perbandingan seperti `df["cabang"] == "Bogor"`. Ditaruh di dalam kurung siku, `df[mask]` mengambil baris yang bernilai `True`, lengkap dengan semua kolomnya.',
        },
        {
          term: 'isin',
          meaning:
            'Method yang memeriksa apakah nilai termasuk salah satu dari daftar, misalnya `df["menu"].isin(["Teh tarik", "Teh lemon"])`. Padanan pandas dari `in` dengan list di sub-bab 2.5, untuk seluruh kolom sekaligus.',
        },
        {
          term: 'between',
          meaning:
            'Method yang memeriksa apakah nilai berada di antara dua batas, `df["harga"].between(15000, 18000)`. Kedua batas disertakan secara bawaan, sama dengan `>=` dan `<=` digabung.',
        },
        {
          term: 'str.contains',
          meaning:
            'Method teks yang memeriksa apakah sebuah potongan teks ada di dalam setiap nilai, misalnya `df["menu"].str.contains("Teh")`. Ia membedakan huruf besar kecil, seperti operator `in` pada teks di sub-bab 2.2.',
        },
        {
          term: 'isna dan notna',
          meaning:
            'Method yang menandai nilai kosong dan nilai yang tidak kosong. `df["id_member"].notna()` bernilai benar untuk transaksi member. Padanan pandas dari `np.isnan` di sub-bab 3.6, dan bekerja juga untuk kolom teks.',
        },
        {
          term: 'query',
          meaning:
            'Method yang menerima syarat dalam bentuk teks, misalnya `df.query("cabang == \'Depok\' and jumlah >= 3")`. Di dalam teks query, kata `and` dan `or` boleh dipakai. Praktis untuk syarat panjang, tetapi salah ketik nama kolom baru ketahuan saat dijalankan.',
        },
      ),

      h2('1. Satu syarat'),
      code('python', denganBaca(`(df["cabang"] == "Bogor").sum()`)),
      code('text', `np.int64(9245)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Perbandingan pada kolom menghasilkan mask sepanjang 27.108 baris, dan menjumlahnya menghitung yang benar, persis seperti sub-bab 3.3. Angkanya sama dengan hasil `value_counts` di sub-bab 4.2. Mask itu juga bisa langsung dipakai untuk memilih kolom dari baris yang lolos. `df[df["harga"] > 18000]["menu"].unique()` menghasilkan Croissant dan Latte, dua menu berharga di atas 18.000.',
      ),

      h2('2. Gabungan syarat, pertanyaan Bu Rina'),
      code(
        'python',
        `
        pagi = df[(df["cabang"] == "Bandung") & (df["jam"] < "09:00")]
        len(pagi)
        pagi["menu"].value_counts().head(3)
        `,
        { caption: 'Dua baris terakhir dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        1940
        menu
        Kopi susu     508
        Americano     342
        Roti bakar    328
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Aturannya sama dengan sub-bab 3.3, setiap syarat dibungkus kurung lalu digabung dengan `&`. Kolom `jam` berisi teks seperti `07:15`, dan membandingkan teks jam dengan `"09:00"` bekerja benar karena jamnya selalu ditulis dua digit, sehingga urutan abjadnya sama dengan urutan waktu. Ada 1.940 baris transaksi Bandung sebelum pukul 09.00, dan tiga menu teratasnya kopi susu, americano, dan roti bakar. Dugaan Bu Rina tentang pagi hari terbukti.',
      ),

      h2('3. Method yang memendekkan saringan'),
      table(
        ['Kode', 'Hasil asli kernel'],
        [
          ['`df[df["menu"].isin(["Teh tarik", "Teh lemon"])].shape`', '`(6847, 11)`'],
          [
            '`df[df["harga"].between(15000, 18000)]["menu"].unique()`',
            'Kopi susu, Roti bakar, Americano',
          ],
          ['`df[df["menu"].str.contains("Teh")]["menu"].unique()`', 'Teh lemon, Teh tarik'],
          [
            '`member = df[df["id_member"].notna()]` lalu `len(member), member["id_member"].nunique()`',
            '`(6081, 285)`',
          ],
          ['`df.query("cabang == \'Depok\' and jumlah >= 3").shape`', '`(244, 11)`'],
        ],
      ),
      p(
        '`isin` menggantikan rangkaian `|` untuk banyak pilihan. `between` menyertakan kedua batas, sehingga kopi susu seharga 17.000 dan 18.000 sama-sama lolos. `str.contains` mencari potongan teks, `notna` mengambil transaksi member, dan `query` menulis syarat seperti kalimat. Kelima bentuk ini menghasilkan mask yang sama seperti perbandingan biasa, hanya lebih pendek dan lebih mudah dibaca.',
      ),
      code(
        'python',
        `
        member = df[df["id_member"].notna()]
        member["cabang"].value_counts()
        (member["cabang"].value_counts() / df["cabang"].value_counts()).round(3)
        `,
        { caption: 'Dua baris terakhir dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        cabang
        Bandung    2293
        Bogor      2203
        Depok      1585
        Name: count, dtype: int64
        cabang
        Bandung    0.219
        Bogor      0.238
        Depok      0.215
        Name: count, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Hasil saringan bisa langsung dirangkum. Bandung punya baris transaksi member terbanyak, tetapi baris kedua bertanya hal lain, berapa porsi transaksi member di setiap cabang. Pembagian dua Series dicocokkan menurut labelnya, bukan posisinya, sehingga Bandung dibagi Bandung walau urutan kedua hasil `value_counts` berbeda. Hasilnya Bogor punya porsi member tertinggi, 23,8 persen, temuan yang tidak terlihat dari hitungan mentah.',
      ),

      h2('4. Menyaring dengan tanggal'),
      code(
        'python',
        `
        kp01 = df[df["kode"] == "KP-01"]
        kp01[kp01["tanggal"] < "2026-04-01"]["harga"].unique(), kp01[kp01["tanggal"] >= "2026-04-01"]["harga"].unique()
        `,
      ),
      code('text', `(array([17000]), array([18000]))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Kopi susu dijual 17.000 sebelum 1 April 2026 dan 18.000 sesudahnya, sama dengan tabel tarif di jalur Spreadsheet. Perbandingan dengan teks `"2026-04-01"` bekerja di sini karena tanggal ditulis tahun-bulan-tanggal, sehingga urutan abjadnya sama dengan urutan waktu, alasan yang sama dengan kolom jam. Bila tanggal ditulis tanggal-bulan-tahun seperti `01/04/2026`, cara ini salah. Untuk aman, baca tanggal sebagai datetime dengan `parse_dates` dari sub-bab 4.2.',
      ),

      h2('5. Pagi dibanding sore, jawaban untuk Bu Rina'),
      p(
        'Bagian 2 baru membuktikan separuh dugaan Bu Rina, yaitu pagi hari didominasi kopi. Separuh lainnya, sore hari lebih banyak teh dan makanan, dijawab dengan saringan kedua dari tabel Bandung yang sama.',
      ),
      code(
        'python',
        `
        bandung = df[df["cabang"] == "Bandung"]
        pagi = bandung[bandung["jam"] < "09:00"]
        sore = bandung[bandung["jam"] >= "15:00"]
        len(pagi), len(sore)
        sore["menu"].value_counts().head(3)
        (pagi["kategori"] == "Kopi").mean().round(3), (sore["kategori"] == "Kopi").mean().round(3)
        `,
        { caption: 'Tiga baris terakhir dijalankan di tiga sel terpisah' },
      ),
      code(
        'text',
        `
        (1940, 4065)
        menu
        Teh tarik    809
        Kopi susu    709
        Croissant    654
        Name: count, dtype: int64
        (np.float64(0.589), np.float64(0.389))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Di sore hari, menu teratas Bandung adalah Teh tarik, disusul Kopi susu dan Croissant. Baris ketiga memakai trik dari sub-bab 3.3, rata-rata mask sama dengan proporsi yang benar, karena `True` dihitung 1. Di pagi hari 58,9 persen baris transaksi Bandung adalah kopi, sedangkan di sore hari hanya 38,9 persen. Dugaan Bu Rina terbukti lengkap, dan ia bisa menyiapkan susu lebih banyak di pagi hari serta teh dan croissant di sore hari.',
      ),
      p(
        'Perhatikan bahwa kedua saringan memakai batas jam yang berbeda, pagi sebelum pukul 09.00 dan sore mulai pukul 15.00. Jam di antaranya sengaja tidak dihitung, supaya perbandingannya tajam. Keputusan seperti ini wajib ditulis di laporan, karena pembaca tidak bisa menebaknya dari angka.',
      ),

      steps(
        {
          title: 'Periksa ukurannya',
          body: '`len(hasil)` atau `hasil.shape`. Nol berarti syaratnya mungkin salah ketik, seperti `"bogor"` di bagian Coba sendiri.',
        },
        {
          title: 'Periksa isi kolom kuncinya',
          body: '`hasil["kategori"].unique()` atau kolom lain yang menjadi alasan saringan. Ini yang membongkar saringan salah sasaran di studi kasus.',
        },
        {
          title: 'Bandingkan dengan angka yang sudah diketahui',
          body: 'Saringan Bogor harus 9.245 baris, sama dengan `value_counts` di sub-bab 4.2. Angka yang meleset berarti saringan atau datanya berubah.',
        },
      ),

      h2('Coba sendiri'),
      p(
        'Tebak hasil setiap saringan berikut sebelum menjalankannya. Perhatikan terutama baris terakhir.',
      ),
      table(
        ['Kode', 'Jawaban, keluaran asli kernel'],
        [
          ['`(df["cabang"] == "Bogor").sum()`', '9245'],
          ['`df[df["harga"] > 18000]["menu"].unique()`', 'Croissant dan Latte'],
          ['`df[df["cabang"] == "bogor"].shape`', '`(0, 11)`'],
        ],
      ),
      p(
        'Baris terakhir menghasilkan tabel kosong tanpa error, karena nama cabang di data ditulis Bogor dengan B kapital. Saringan kosong adalah hasil yang sah, sehingga pandas tidak pernah memperingatkannya, sama seperti array kosong di sub-bab 3.3.',
      ),

      h2('Rangkuman'),
      ul(
        '`df[mask]` mengambil baris yang bernilai benar, lengkap dengan semua kolom.',
        'Syarat gabungan memakai `&`, `|`, dan `~`, dengan setiap syarat dibungkus kurung.',
        '`isin`, `between`, `str.contains`, `notna`, dan `query` memendekkan saringan yang umum.',
        'Membandingkan teks jam dan tanggal bekerja hanya bila formatnya berurutan seperti 09:00 dan 2026-04-01.',
        'Saringan yang tidak menemukan apa pun menghasilkan tabel kosong tanpa error. Selalu periksa `shape` atau `len` hasilnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina juga ingin tahu menu bukan kopi apa yang paling laku, untuk merancang paket teh dan roti. Dimas menulis saringan berdasarkan nama menu yang tidak mengandung kata Kopi, lalu memeriksa kategori yang lolos.',
      ),
      code(
        'python',
        `
        df[~df["menu"].str.contains("Kopi")]["kategori"].unique()
        `,
      ),
      code(
        'text',
        `
        <StringArray>
        ['Makanan', 'Teh', 'Kopi']
        Length: 3, dtype: str
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kategori Kopi masih ikut lolos. Penyebabnya, hanya Kopi susu yang namanya mengandung kata Kopi, sedangkan Americano dan Latte juga kopi tetapi namanya tidak. Saringan berjalan tanpa error dan memberi tabel yang terlihat wajar. Hanya pemeriksaan `unique` pada kolom kategori yang membongkarnya. Dimas mengganti saringannya menjadi `df[df["kategori"] != "Kopi"]`, yang bertanya tepat pada kolom yang memang menyimpan jawabannya.',
      ),
      p(
        'Pelajarannya berlaku jauh di luar kopi. Saring berdasarkan kolom yang memang menyimpan arti yang kamu tanyakan, dan setelah menyaring, periksa nilai unik kolom kunci di hasilnya untuk memastikan yang lolos memang yang dimaksud.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        ValueError: The truth value of a Series is ambiguous. Use a.empty, a.item(), a.any() or a.all().
        TypeError: Cannot perform 'rand_' with a dtyped [int64] array and scalar of type [bool]
        `,
        {
          caption:
            'Baris terakhir traceback asli dari `df[df["cabang"] == "Bogor" and df["jumlah"] > 1]` dan `df[df["cabang"] == "Bogor" & df["jumlah"] > 1]`',
        },
      ),
      p(
        'Pesan pertama adalah versi pandas dari pesan NumPy di sub-bab 3.3. `and` hanya bisa menilai satu benar atau salah, sedangkan mask berisi 27.108 nilai. Pesan kedua jauh lebih membingungkan. Tanpa tanda kurung, `&` dikerjakan lebih dulu antara `"Bogor"` dan kolom `jumlah`, dan pandas mengeluh tentang operasi bernama `rand_` antara array int64 dan sebuah bool. Nama `rand_` adalah nama internal pandas untuk operasi `&` yang kedua sisinya ditukar, bukan sesuatu yang kamu tulis. Obat keduanya sama, `&` dengan setiap syarat di dalam kurung.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`The truth value of a Series is ambiguous`',
            '`and` atau `or` dipakai pada mask',
            'Pakai `&` atau `|`',
          ],
          [
            "`Cannot perform 'rand_' with a dtyped [int64] array`",
            '`&` tanpa tanda kurung di setiap syarat',
            'Bungkus setiap perbandingan dengan kurung',
          ],
          [
            'Tidak ada error, hasil `(0, 11)`',
            'Nilai yang dicari beda ejaan atau huruf besar kecil',
            'Periksa `df["kolom"].unique()`',
          ],
          [
            'Tidak ada error, kategori yang tidak dimaksud ikut lolos',
            'Menyaring dari kolom yang salah',
            'Saring dari kolom yang menyimpan artinya, lalu periksa `unique`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyaring dari nama menu untuk menjawab soal kategori',
            'Namanya terdengar jelas',
            'Americano dan Latte tidak mengandung kata Kopi',
          ],
          [
            'Tidak memeriksa ukuran hasil saringan',
            'Tidak ada error berarti berhasil',
            'Saringan kosong tidak pernah memicu error',
          ],
          [
            'Membandingkan tanggal teks berformat 01/04/2026',
            'Berhasil di format lain',
            'Urutan abjadnya tidak sama dengan urutan waktu',
          ],
          [
            'Menulis `and` di antara dua syarat',
            'Begitu cara di sub-bab 2.5',
            'ValueError, mask butuh `&`',
          ],
        ],
      ),
      p(
        'Baris pertama paling berbahaya karena hasilnya bukan kosong, melainkan tercampur, sehingga terlihat masuk akal. Biasakan dua pemeriksaan setelah setiap saringan penting, yaitu berapa barisnya dan nilai unik apa saja yang lolos di kolom kuncinya.',
      ),
      callout(
        'tip',
        'Beri nama pada mask',
        'Untuk saringan yang panjang, simpan setiap syarat ke nama yang menjelaskan artinya, misalnya `di_bandung = df["cabang"] == "Bandung"` dan `pagi_hari = df["jam"] < "09:00"`, lalu tulis `df[di_bandung & pagi_hari]`. Kodenya terbaca seperti kalimat, dan setiap syarat bisa diperiksa sendiri dengan `.sum()`.',
      ),

      references(
        {
          label: 'How do I select a subset of a DataFrame?',
          href: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/03_subset_data.html',
          source: 'pandas',
          note: 'Menyaring baris dengan syarat',
        },
        {
          label: 'pandas.Series.isin',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.isin.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.between',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.between.html',
          source: 'pandas',
        },
        {
          label: 'pandas.Series.str.contains',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.str.contains.html',
          source: 'pandas',
        },
        {
          label: 'pandas.DataFrame.query',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.query.html',
          source: 'pandas',
        },
      ),
    ],
  ),

  written(
    'mengurutkan-dan-kolom-baru',
    'Mengurutkan dan Membuat Kolom Baru',
    10,
    'Membuat kolom total, hari, dan label waktu dari kolom yang ada, mengurutkan dengan satu atau beberapa kunci, mengambil yang terbesar dengan nlargest termasuk yang seri, dan pengurutan yang tidak stabil.',
    [
      p(
        'Di sub-bab 1.1, Dimas mengambil tiga menu teratas dengan `head(3)` dan tanpa sadar membuang Teh tarik yang seri dengan Latte. Saat itu janjinya, `nlargest` dengan nilai seri dibahas lagi di Bab 4. Sekarang datanya sungguhan, dan masalah seri muncul dalam skala yang jauh lebih besar. Ada 120 baris transaksi yang sama-sama bernilai tertinggi, 66.000.',
      ),
      p(
        'Sub-bab ini membahas dua pekerjaan yang hampir selalu dilakukan bersama. Pertama, membuat kolom baru dari kolom yang ada, seperti total belanja, nama hari, dan label pagi atau sore. Kedua, mengurutkan tabel berdasarkan kolom-kolom itu. Di antara keduanya ada satu perilaku yang jarang diketahui pemula, yaitu urutan baris yang nilainya sama tidak dijamin.',
      ),

      terms(
        {
          term: 'kolom baru dari kolom lain',
          meaning:
            'Ditulis seperti menyimpan ke dict, `df["total"] = df["jumlah"] * df["harga"]`. Perhitungannya element-wise seperti array NumPy, satu hasil per baris, tanpa `for`.',
        },
        {
          term: 'sort_values',
          meaning:
            'Method untuk mengurutkan baris berdasarkan satu atau beberapa kolom. `ascending=False` mengurutkan dari terbesar. Dengan beberapa kolom, `ascending` bisa berupa list, satu arah per kolom. Hasilnya tabel baru, tabel asli tidak berubah.',
        },
        {
          term: 'stable sort',
          meaning:
            'Pengurutan yang mempertahankan urutan asli baris-baris yang nilainya sama. Dokumentasi `sort_values` menyebut bawaannya quicksort, dan hanya mergesort dan stable yang stabil. Tanpa itu, urutan baris yang seri bisa berbeda dari urutan aslinya.',
        },
        {
          term: 'nlargest',
          meaning:
            'Method untuk mengambil n baris dengan nilai terbesar. Dokumentasinya menyebut ia setara dengan mengurutkan menurun lalu mengambil n teratas. Argumen `keep="all"` menyertakan semua baris yang seri dengan nilai terakhir, walau hasilnya jadi lebih dari n.',
        },
        {
          term: 'dt accessor',
          meaning:
            'Pintu ke method tanggal pada kolom datetime, ditulis `.dt`, seperti `.str` untuk teks. `df["tanggal"].dt.day_name()` memberi nama hari dan `.dt.month` memberi nomor bulan. Hanya bekerja setelah kolomnya diubah dengan `pd.to_datetime`.',
        },
        {
          term: 'drop dan rename',
          meaning:
            '`drop(columns=[...])` membuang kolom, dan `rename(columns={"lama": "baru"})` mengganti nama kolom. Keduanya menghasilkan tabel baru, sehingga hasilnya harus disimpan bila ingin dipakai.',
        },
      ),

      h2('1. Kolom total'),
      code(
        'python',
        denganBaca(`
        df["total"] = df["jumlah"] * df["harga"]
        df[["menu", "jumlah", "harga", "total"]].head(3)
        `),
      ),
      code(
        'text',
        `
                 menu  jumlah  harga  total
        0   Kopi susu       2  17000  34000
        1   Kopi susu       1  17000  17000
        2  Roti bakar       1  16000  16000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Satu baris membuat 27.108 total sekaligus, operasi element-wise yang sama dengan array di sub-bab 3.1. `df["total"].sum()` menghasilkan `np.int64(555840000)`, omzet enam bulan seluruh cabang, sekitar 555,8 juta rupiah. Kolom ini tetap int64 karena kedua kolom asalnya bilangan bulat, sesuai saran sub-bab 2.1 untuk menyimpan rupiah sebagai bilangan bulat.',
      ),

      h2('2. Kolom hari, bulan, dan label waktu'),
      code(
        'python',
        `
        import numpy as np
        df["tanggal"] = pd.to_datetime(df["tanggal"])
        df["hari"] = df["tanggal"].dt.day_name()
        df["bulan"] = df["tanggal"].dt.month
        df["waktu"] = np.where(df["jam"] < "11:00", "pagi", np.where(df["jam"] < "15:00", "siang", "sore"))
        df["waktu"].value_counts()
        `,
      ),
      code(
        'text',
        `
        waktu
        sore     10377
        pagi      9068
        siang     7663
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`pd.to_datetime` mengubah kolom teks tanggal menjadi datetime, dan setelah itu `.dt` membuka method tanggal. Tanggal 1 Januari 2026 bernilai `Thursday` di kolom hari, dalam bahasa Inggris seperti `strftime` di sub-bab 2.8, dan 1 di kolom bulan. Label waktu dibuat dengan `np.where` bersarang dari sub-bab 3.3, pagi sebelum pukul 11, siang sebelum pukul 15, sisanya sore. Satu kolom bool juga berguna, `df["member"] = df["id_member"].notna()`, yang memberi `True` untuk 6.081 baris dan `False` untuk 21.027 baris.',
      ),

      h2('3. Mengurutkan, dan nilai yang seri'),
      code(
        'python',
        `
        df.sort_values("total", ascending=False).head(3)[["tanggal", "cabang", "menu", "jumlah", "total"]]
        `,
      ),
      code(
        'text',
        `
                 tanggal   cabang   menu  jumlah  total
        13433 2026-04-11    Bogor  Latte       3  66000
        86    2026-01-01  Bandung  Latte       3  66000
        15063 2026-04-21  Bandung  Latte       3  66000
        `,
        {
          caption:
            'Keluaran asli dari kernel Jupyter, setelah kolom tanggal diubah menjadi datetime',
        },
      ),
      p(
        'Tiga transaksi teratas sama-sama tiga latte, 66.000, tetapi perhatikan index-nya, 13433, 86, lalu 15063. Urutannya tidak mengikuti urutan baris asli. Dokumentasi `sort_values` menjelaskan bahwa algoritma bawaannya quicksort, yang tidak menjamin urutan baris yang seri. Hasilnya tetap benar, karena ketiganya memang terbesar, tetapi baris mana yang muncul bisa berbeda dari yang kamu harapkan.',
      ),
      p(
        'Ada dua cara membuatnya pasti. `kind="stable"` mempertahankan urutan asli, dan menambah kunci kedua yang unik, misalnya `sort_values(["total", "no_struk"], ascending=[False, True])`, memecah seri secara eksplisit. Dalam percobaan, keduanya menghasilkan index `[86, 178, 193]`, urutan asli transaksi. Pola kunci kedua yang unik ini sama dengan pemecah seri `ORDER BY` di materi SQL jalur Fullstack.',
      ),

      h2('4. nlargest, dan janji dari sub-bab 1.1'),
      code(
        'python',
        `
        df.nlargest(3, "total")[["no_struk", "menu", "jumlah", "total"]]
        len(df.nlargest(3, "total", keep="all"))
        `,
        { caption: 'Dua baris dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
             no_struk   menu  jumlah  total
        86         64  Latte       3  66000
        178       125  Latte       3  66000
        193       137  Latte       3  66000
        120
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`nlargest(3, "total")` memberi tiga baris dengan urutan asli, karena bawaannya `keep="first"`. Tetapi ada 120 baris yang sama-sama bernilai 66.000, sehingga memilih tiga di antaranya pada dasarnya sembarang. `keep="all"` mengembalikan semua 120, jauh lebih banyak dari tiga. Bagi Bu Rina, jawaban jujurnya adalah transaksi terbesar bernilai 66.000, dan ada 120 transaksi seperti itu, semuanya tiga latte. Itulah masalah `head(3)` di sub-bab 1.1 dalam skala sungguhan.',
      ),
      p(
        'Pengurutan dengan beberapa kunci juga sering dibutuhkan. `df.sort_values(["cabang", "total"], ascending=[True, False])` mengurutkan cabang menurut abjad, lalu di dalam setiap cabang dari total terbesar, sehingga baris teratasnya transaksi Bandung bernilai 66.000.',
      ),

      h2('5. Membuang, mengganti nama, dan proporsi'),
      p(
        'Tabel kerja cepat bertambah lebar. Setelah bagian 2, `df` punya 16 kolom. `df.drop(columns=["kategori"]).shape, df.shape` menghasilkan `((27108, 15), (27108, 16))`, sehingga terlihat jelas bahwa `drop` membuat tabel baru berkolom 15 sedangkan `df` tetap 16 kolom. Mengganti nama juga begitu. `df.rename(columns={"jumlah": "qty"})` menghasilkan tabel baru yang kolom kedelapannya bernama `qty`.',
      ),
      code(
        'python',
        `
        df["metode_bayar"].value_counts(normalize=True).round(3)
        `,
      ),
      code(
        'text',
        `
        metode_bayar
        QRIS     0.579
        Tunai    0.276
        Debit    0.145
        Name: proportion, dtype: float64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Argumen `normalize=True` mengubah hitungan menjadi proporsi, dan nama hasilnya berubah dari `count` menjadi `proportion`. Hampir 58 persen baris transaksi dibayar dengan QRIS. Proporsi sering lebih berguna daripada hitungan mentah, karena bisa dibandingkan antar cabang yang ukurannya berbeda, pokok bahasan `groupby` di kategori kedua.',
      ),

      table(
        ['Perintah', 'Mengubah `df`?', 'Supaya hasilnya terpakai'],
        [
          ['`df["total"] = ...`', 'Ya, menambah kolom', 'Tidak perlu apa-apa'],
          ['`df.loc[mask, "kolom"] = nilai`', 'Ya, mengubah nilai', 'Tidak perlu apa-apa'],
          ['`df.sort_values(...)`', 'Tidak', 'Simpan ke nama atau rangkai'],
          ['`df.drop(columns=[...])`', 'Tidak', 'Simpan ke nama atau rangkai'],
          ['`df.rename(columns={...})`', 'Tidak', 'Simpan ke nama atau rangkai'],
        ],
        'Disusun dari keluaran asli di sub-bab ini dan sub-bab 4.3',
      ),

      h2('6. Nama hari dalam bahasa Indonesia'),
      code(
        'python',
        `
        nama_hari = {"Monday": "Senin", "Tuesday": "Selasa", "Wednesday": "Rabu", "Thursday": "Kamis",
                     "Friday": "Jumat", "Saturday": "Sabtu", "Sunday": "Minggu"}
        df["hari"] = df["hari"].map(nama_hari)
        df["hari"].value_counts().head(3)
        `,
      ),
      code(
        'text',
        `
        hari
        Sabtu     4680
        Minggu    4576
        Jumat     3998
        Name: count, dtype: int64
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`map` mengganti setiap nilai kolom dengan pasangannya di dict, sehingga Saturday menjadi Sabtu untuk 27.108 baris sekaligus. Ini dict dari sub-bab 2.4 yang dipakai pada seluruh kolom. Satu hal wajib diperiksa sesudahnya. Nilai yang tidak ada di dict diubah menjadi NaN tanpa peringatan. Dalam percobaan, `pd.Series(["Monday", "Senin"]).map(nama_hari)` menghasilkan Senin dan NaN, karena kata Senin bukan kunci dict. Karena itu, jalankan `df["hari"].isna().sum()` setelah `map`. Untuk data Kopi Pagi hasilnya 0, artinya ketujuh nama hari terpetakan semua.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung banyaknya baris transaksi per hari dengan `df["hari"].value_counts()`. Tebak dulu hari apa yang paling ramai dan paling sepi.',
      ),
      table(
        ['Hari', 'Baris transaksi, keluaran asli kernel'],
        [
          ['Saturday', '4680'],
          ['Sunday', '4576'],
          ['Friday', '3998'],
          ['Thursday', '3605'],
          ['Wednesday', '3465'],
          ['Monday', '3434'],
          ['Tuesday', '3350'],
        ],
      ),
      p(
        'Sabtu paling ramai dan Selasa paling sepi, pola yang sama dengan data latihan NumPy di Bab 3, kini dari enam bulan data. `value_counts` sudah mengurutkan hasilnya dari terbesar, sehingga tidak perlu `sort_values` lagi.',
      ),
      p(
        'Untuk urutan menurut label, bukan menurut jumlah, pakai `sort_index`. `df["bulan"].value_counts().sort_index()` menghasilkan 3833, 3677, 4355, 4874, 5366, dan 5003 baris untuk bulan 1 sampai 6. Februari paling sedikit, wajar karena hanya 28 hari, lalu jumlahnya naik dan mencapai puncak di Mei. Pola naik dari bulan ke bulan ini, bersama kenaikan harga kopi susu di April, menjadi bahan analisis di kategori kedua.',
      ),

      h2('Rangkuman'),
      ul(
        'Kolom baru dibuat dengan menyimpan hasil perhitungan element-wise ke nama kolom baru.',
        '`pd.to_datetime` lalu `.dt` membuka nama hari, bulan, dan bagian tanggal lain.',
        '`sort_values` mengurutkan dengan satu atau beberapa kunci. Bawaannya tidak stabil untuk nilai yang seri.',
        'Pakai `kind="stable"` atau kunci kedua yang unik supaya urutan baris yang seri pasti.',
        '`nlargest(n, kolom, keep="all")` mengembalikan semua baris yang seri, walau lebih dari n.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menjalankan `df.sort_values("total", ascending=False)` di satu sel, lalu di sel berikutnya menampilkan `df.head(1)` untuk melaporkan transaksi terbesar. Yang muncul adalah struk nomor 1, kopi susu senilai 34.000.',
      ),
      p(
        'Tidak ada error. `sort_values` menghasilkan tabel baru yang terurut, dan karena hasilnya tidak disimpan ke nama mana pun, tabel itu langsung dibuang. `df` tetap dalam urutan aslinya. Ini pola yang sama dengan `strip()` tanpa disimpan di sub-bab 2.2 dan `sorted` di sub-bab 2.3. Perbaikannya, simpan hasilnya, `urut = df.sort_values("total", ascending=False)`, atau langsung rangkai `.head(1)` di baris yang sama. Dimas memilih yang kedua untuk laporan, dan menambahkan `keep="all"` lewat `nlargest`, supaya laporannya menyebut 120 transaksi seri, bukan satu yang dipilih sembarang.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        KeyError: 'Harga'
        `,
        {
          caption:
            'Baris terakhir traceback asli dari `df["total_salah"] = df["jumlah"] * df["Harga"]`',
        },
      ),
      p(
        'Membuat kolom baru dari kolom yang salah ketik memunculkan `KeyError` untuk kolom asalnya, bukan untuk kolom baru. Kolom baru sendiri tidak pernah memicu error, karena menulis ke nama yang belum ada justru cara membuatnya. Akibatnya, salah ketik di nama kolom baru, misalnya `df["totl"]`, diam-diam membuat kolom kedua dan kolom `total` yang lama tidak terbarui.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          ["`KeyError: 'Harga'`", 'Kolom asal salah ketik', 'Salin nama dari `df.columns`'],
          [
            '`AttributeError: Can only use .dt accessor with datetimelike values`',
            'Kolom tanggal masih teks',
            '`pd.to_datetime` lebih dulu',
          ],
          [
            'Tidak ada error, `head(1)` menampilkan baris lama',
            'Hasil `sort_values` tidak disimpan',
            'Simpan hasilnya atau rangkai di baris yang sama',
          ],
          [
            'Tidak ada error, urutan baris seri berubah-ubah',
            'Pengurutan bawaan tidak stabil',
            '`kind="stable"` atau kunci kedua yang unik',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira `sort_values` mengubah `df`',
            'Tabelnya tampil terurut',
            'Hasil terurut dibuang bila tidak disimpan',
          ],
          [
            'Melaporkan tiga teratas dengan `head(3)`',
            'Tiga baris pertama memang terbesar',
            'Bisa ada puluhan baris lain dengan nilai yang sama',
          ],
          [
            'Membuat kolom tanggal turunan dari teks',
            'Tanggalnya terlihat seperti tanggal',
            '`.dt` hanya bekerja pada datetime',
          ],
          [
            'Menyimpan total sebagai float dengan `* 1.0`',
            'Supaya aman untuk pembagian nanti',
            'Rupiah bulat lebih jujur sebagai int64',
          ],
        ],
      ),
      p(
        'Baris kedua adalah inti janji sub-bab 1.1. Setiap kali melaporkan peringkat, tanyakan apakah ada nilai yang seri di batasnya, dan `keep="all"` menjawabnya dalam satu langkah.',
      ),
      callout(
        'tip',
        'Simpan atau rangkai',
        'Hampir semua method pandas mengembalikan tabel baru dan tidak mengubah aslinya. Setiap kali memanggil method seperti `sort_values`, `drop`, atau `rename`, pastikan hasilnya disimpan ke nama, atau dirangkai langsung dengan langkah berikutnya di baris yang sama.',
      ),

      references(
        {
          label: 'How to create new columns derived from existing columns',
          href: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/05_add_columns.html',
          source: 'pandas',
        },
        {
          label: 'pandas.DataFrame.sort_values',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sort_values.html',
          source: 'pandas',
          note: 'Argumen kind dan algoritma yang stabil',
        },
        {
          label: 'pandas.DataFrame.nlargest',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.nlargest.html',
          source: 'pandas',
          note: 'Argumen keep untuk nilai yang seri',
        },
        {
          label: 'pandas.to_datetime',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.to_datetime.html',
          source: 'pandas',
        },
      ),
    ],
  ),

  written(
    'menyimpan-hasil',
    'Menyimpan Hasil Olahan',
    10,
    'Menyimpan DataFrame ke CSV tanpa kolom index yang tidak diinginkan, apa yang hilang saat data disimpan lalu dibaca ulang, menyiapkan CSV untuk Excel berpengaturan Indonesia, dan error saat menyimpan ke Excel atau Parquet tanpa library pendukungnya.',
    [
      p(
        'Dimas sudah menyaring transaksi cabang Bogor dan menambah kolom total. Bu Rina ingin file itu untuk dibuka di laptopnya. Dimas menyimpannya ke CSV, lalu iseng membacanya ulang di notebook untuk memeriksa. Ada kolom baru di paling kiri bernama `Unnamed: 0` yang tidak pernah ia buat.',
      ),
      p(
        'Menyimpan hasil terdengar seperti langkah paling mudah, tetapi di sinilah data paling sering berubah tanpa disadari, karena format file tidak menyimpan semua yang ada di DataFrame. Sub-bab penutup kategori pertama ini membahas cara menyimpan yang benar, apa yang hilang di perjalanan, dan cara memeriksanya dengan membaca ulang.',
      ),

      terms(
        {
          term: 'to_csv',
          meaning:
            'Method untuk menyimpan DataFrame ke file CSV, `df.to_csv("nama.csv", index=False)`. Tanpa nama file, ia mengembalikan isi CSV sebagai teks, berguna untuk melihat isinya tanpa membuat file.',
        },
        {
          term: 'index=False',
          meaning:
            'Argumen yang meminta `to_csv` tidak menulis index sebagai kolom. Secara bawaan index ikut ditulis tanpa nama kolom, lalu saat dibaca ulang muncul sebagai kolom bernama `Unnamed: 0`.',
        },
        {
          term: 'round trip',
          meaning:
            'Menyimpan data lalu membacanya ulang untuk memeriksa apakah hasilnya sama dengan aslinya, dibaca "raund trip". Istilah umum di dunia data, bukan nama fungsi. Cara termurah untuk menangkap informasi yang hilang saat disimpan.',
        },
        {
          term: 'sep dan decimal',
          meaning:
            'Argumen `to_csv` untuk memilih pemisah kolom dan tanda desimal. `sep=";"` dan `decimal=","` menghasilkan CSV bergaya pengaturan regional Indonesia, sesuai yang dibahas di jalur Spreadsheet.',
        },
        {
          term: 'openpyxl',
          meaning:
            'Library yang dipakai pandas untuk menulis file Excel xlsx. Halaman instalasi pandas mencantumkannya sebagai dependency opsional, artinya tidak ikut terpasang bersama pandas dan harus dipasang sendiri bila dibutuhkan.',
        },
        {
          term: 'Parquet',
          meaning:
            'Format file kolom yang ringkas dan menyimpan dtype, dibaca "par-ke". pandas butuh library pyarrow atau fastparquet untuk menulisnya. Lazim di pekerjaan data skala besar, tetapi tidak bisa dibuka di Excel.',
        },
      ),

      h2('1. Kolom `Unnamed: 0`'),
      code(
        'python',
        denganBaca(`
        df["total"] = df["jumlah"] * df["harga"]
        bogor = df[df["cabang"] == "Bogor"]
        bogor.to_csv("transaksi-bogor.csv")
        pd.read_csv("transaksi-bogor.csv").columns[:3].tolist()
        `),
      ),
      code('text', `['Unnamed: 0', 'no_struk', 'tanggal']`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Secara bawaan, `to_csv` menulis index sebagai kolom pertama tanpa nama. Saat dibaca ulang, pandas memberi kolom tanpa nama itu sebutan `Unnamed: 0`. Isinya label baris lama, 0, 2, 3, dan seterusnya, karena `bogor` adalah hasil saringan dengan index berlubang seperti di sub-bab 4.3. Bagi Bu Rina, kolom itu hanya membingungkan.',
      ),
      code(
        'python',
        `
        bogor.to_csv("transaksi-bogor.csv", index=False)
        baca = pd.read_csv("transaksi-bogor.csv")
        baca.columns[:3].tolist(), baca.shape, bogor.shape
        `,
      ),
      code('text', `(['no_struk', 'tanggal', 'jam'], (9245, 12), (9245, 12))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Dengan `index=False`, kolom pertama kembali `no_struk`, dan shape hasil baca ulang sama persis dengan aslinya, 9.245 baris dan 12 kolom. Membandingkan shape sesudah membaca ulang adalah round trip paling sederhana. File ini berukuran 657.306 byte, sekitar 640 KB.',
      ),

      h2('2. Yang hilang di perjalanan'),
      code(
        'python',
        `
        df["tanggal"] = pd.to_datetime(df["tanggal"])
        df[["tanggal", "total"]].to_csv("tanggal-uji.csv", index=False)
        df["tanggal"].dtype, pd.read_csv("tanggal-uji.csv")["tanggal"].dtype
        `,
      ),
      code('text', `(dtype('<M8[us]'), <StringDtype(storage='python', na_value=nan)>)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Sebelum disimpan, kolom tanggal ber-dtype datetime. Setelah disimpan dan dibaca ulang, ia kembali menjadi teks. CSV hanya berisi teks, sehingga jenis setiap kolom tidak ikut tersimpan, dan `read_csv` menebak ulang dari isinya. Angka bulat kembali bulat karena mudah ditebak, tetapi tanggal butuh `parse_dates` lagi. dtype khusus juga tidak ikut. Dalam percobaan, kolom stok ber-dtype `Int64` dari studi kasus sub-bab 4.1, dengan satu nilai kosong, kembali menjadi `float64` setelah disimpan lalu dibaca ulang. Setiap notebook yang membaca CSV harus menetapkan ulang jenis kolomnya.',
      ),
      p(
        'Membaca ulang juga tidak harus mengambil semua kolom. `pd.read_csv("transaksi.csv", usecols=["tanggal", "cabang", "jumlah"])` hanya membaca tiga kolom, dan hasilnya berbentuk `(27108, 3)`. Untuk file besar, membaca kolom yang dibutuhkan saja membuat notebook lebih ringan, dan daftar `usecols` sekaligus mendokumentasikan kolom apa yang dipakai analisis itu.',
      ),

      h2('3. CSV untuk Excel berpengaturan Indonesia'),
      code(
        'python',
        `
        rata = pd.DataFrame({"menu": ["Kopi susu", "Latte"], "rata_jumlah": [1.25, 1.2]})
        print(rata.to_csv(sep=";", decimal=",", index=False))
        `,
      ),
      code(
        'text',
        `
        menu;rata_jumlah
        Kopi susu;1,25
        Latte;1,2
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tanpa nama file, `to_csv` mengembalikan teks, sehingga `print` memperlihatkan isi file persis seperti yang akan ditulis. Dengan titik koma sebagai pemisah dan koma sebagai tanda desimal, CSV ini cocok dengan kebiasaan pengaturan regional Indonesia yang dibahas di jalur Spreadsheet. Tanpa kedua argumen itu, angka 1,25 ditulis `1.25` dan kolomnya dipisah koma. Perilaku Excel saat membuka file seperti itu dibahas di jalur Spreadsheet, dan materi ini tidak mengujinya di Excel.',
      ),

      h2('4. Excel dan Parquet butuh library tambahan'),
      code(
        'text',
        `
        ModuleNotFoundError: No module named 'openpyxl'
        ImportError: Unable to find a usable engine; tried using: 'pyarrow', 'fastparquet'.
        `,
        {
          caption:
            'Baris terakhir traceback asli dari `bogor.to_excel("transaksi-bogor.xlsx", index=False)` dan `bogor.to_parquet("transaksi-bogor.parquet")`',
        },
      ),
      p(
        'Virtual environment dari sub-bab 1.2 hanya berisi pandas, NumPy, matplotlib, dan JupyterLab beserta dependency-nya. Menulis Excel butuh openpyxl, dan menulis Parquet butuh pyarrow atau fastparquet, yang tidak ikut terpasang. Halaman instalasi pandas mencantumkan keduanya sebagai dependency opsional, lengkap dengan versi minimum. Untuk openpyxl versi minimumnya 3.1.5.',
      ),
      p(
        'Bila Excel memang dibutuhkan, pasang openpyxl di venv yang aktif dengan versi tertulis, misalnya `pip install openpyxl==3.1.5`, lalu catat di `requirements.txt` sesuai sub-bab 1.2. Dalam percobaan di container terpisah, setelah openpyxl 3.1.5 terpasang, `to_excel` dan `read_excel` berjalan tanpa error. Untuk jalur ini, CSV sudah cukup, sehingga kedua library itu tidak ikut dipasang.',
      ),

      h2('5. Menyimpan satu file per cabang'),
      p(
        'Bu Rina ingin setiap kepala cabang menerima file transaksinya sendiri. Perulangan dari sub-bab 2.6 dan f-string dari sub-bab 2.2 menyelesaikannya, dengan round trip yang diperiksa `assert` dari sub-bab 2.7 untuk setiap file.',
      ),
      code(
        'python',
        `
        for cabang in ["Bandung", "Bogor", "Depok"]:
            bagian = df[df["cabang"] == cabang]
            bagian.to_csv(f"transaksi-{cabang.lower()}.csv", index=False)
            baca = pd.read_csv(f"transaksi-{cabang.lower()}.csv")
            assert baca.shape == bagian.shape
            print(cabang, baca.shape)
        `,
      ),
      code(
        'text',
        `
        Bandung (10476, 12)
        Bogor (9245, 12)
        Depok (7387, 12)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Nama file dibangun dari nama cabang dengan huruf kecil, sehingga hasilnya `transaksi-bandung.csv` dan seterusnya, nama tanpa huruf kapital dan spasi yang aman di sistem operasi mana pun. Setiap file langsung dibaca ulang dan dibandingkan shape-nya, sehingga bila satu file gagal ditulis dengan benar, `assert` menghentikan perulangan di cabang itu. Jumlah baris ketiga file, 10.476, 9.245, dan 7.387, sama dengan `value_counts` di sub-bab 4.2, dan totalnya 27.108.',
      ),

      table(
        ['Format', 'Paling tepat untuk', 'Butuh library tambahan', 'Menyimpan dtype'],
        [
          [
            'CSV',
            'Berbagi dengan siapa pun, dibuka di aplikasi apa pun',
            'Tidak',
            'Tidak, ditebak ulang saat dibaca',
          ],
          [
            'Excel xlsx',
            'Dikirim ke orang yang bekerja di Excel',
            'Ya, openpyxl',
            'Sebagian, tidak diuji di materi ini',
          ],
          [
            'Parquet',
            'Data besar yang dibaca ulang oleh pandas sendiri',
            'Ya, pyarrow atau fastparquet',
            'Ya, menurut tujuannya, tidak diuji di materi ini',
          ],
        ],
        'Kolom CSV dibuktikan di sub-bab ini. Excel dan Parquet hanya sejauh error dan pemasangan openpyxl yang dijalankan',
      ),

      h2('Coba sendiri'),
      p(
        'Simpan transaksi Depok ke `transaksi-depok.csv` dengan `index=False`, baca ulang, lalu bandingkan shape dan tiga nama kolom pertamanya dengan aslinya. Tebak dulu shape-nya dari sub-bab 4.2.',
      ),
      table(
        ['Pemeriksaan', 'Yang seharusnya terjadi'],
        [
          ['Banyaknya baris', '7387, sama dengan `value_counts` Depok di sub-bab 4.2'],
          ['Kolom pertama hasil baca ulang', '`no_struk`, tanpa `Unnamed: 0`'],
          [
            'dtype kolom tanggal hasil baca ulang',
            'Teks, `str`, kecuali dibaca dengan `parse_dates`',
          ],
        ],
        'Diturunkan dari keluaran asli di sub-bab 4.2 dan bagian 1 dan 2 sub-bab ini',
      ),
      p(
        'Bila banyaknya baris berbeda, periksa saringanmu. Bila ada `Unnamed: 0`, `index=False` terlupa. Bila tanggal ingin tetap tanggal, tambahkan `parse_dates` saat membaca, karena CSV tidak pernah menyimpan jenis kolom.',
      ),

      h2('Rangkuman'),
      ul(
        'Simpan dengan `to_csv("nama.csv", index=False)` supaya index tidak menjadi kolom `Unnamed: 0`.',
        'CSV tidak menyimpan dtype. Tanggal kembali menjadi teks, dan `Int64` kembali menjadi tebakan.',
        'Lakukan round trip, simpan lalu baca ulang dan bandingkan shape serta kolomnya.',
        '`sep=";"` dan `decimal=","` menghasilkan CSV bergaya pengaturan Indonesia.',
        'Excel butuh openpyxl dan Parquet butuh pyarrow atau fastparquet. Keduanya dependency opsional pandas.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kategori pertama ditutup dengan notebook yang dijalankan Dimas setiap awal bulan. Isinya merangkai semua yang sudah dipelajari dari sub-bab 1.4 sampai 4.6.',
      ),
      steps(
        {
          title: 'Sel import dan pengaturan',
          body: '`import pandas as pd`, lalu nama file dan cabang yang dilaporkan, sesuai pola sub-bab 1.4 dan 2.8.',
        },
        {
          title: 'Baca dan kenali',
          body: '`pd.read_csv("transaksi.csv", parse_dates=["tanggal"])`, lalu `shape`, `info()`, dan `isna().sum()` dari sub-bab 4.2.',
        },
        {
          title: 'Saring dan tambah kolom',
          body: 'Saring cabang dengan mask dari sub-bab 4.4, tambah kolom total dan hari dari sub-bab 4.5, dan ubah data hanya lewat `loc` dari sub-bab 4.3.',
        },
        {
          title: 'Simpan dan periksa',
          body: '`to_csv(..., index=False)`, lalu baca ulang dan bandingkan shape-nya dengan `assert` dari sub-bab 2.7.',
        },
        {
          title: 'Jalankan dari kosong',
          body: 'Restart Kernel and Run All Cells sebelum file dikirim ke Bu Rina, sesuai sub-bab 1.4.',
        },
      ),
      p(
        'Notebook ini belum menjawab pertanyaan seperti total per cabang per bulan atau rata-rata belanja member, karena keduanya butuh mengelompokkan data. Pengelompokan, penggabungan beberapa tabel, pembersihan data kotor, dan grafik adalah isi kategori kedua, Analisis dan Visualisasi Data, yang memakai dataset Kopi Pagi yang sama.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kedua error di bagian 4 adalah yang paling sering muncul saat menyimpan. Pesannya menyebut nama library yang kurang, jadi perbaikannya jelas. Masalah yang lebih sering justru tidak memunculkan error sama sekali.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`No module named 'openpyxl'`",
            'Library penulis Excel belum terpasang',
            'Pasang di venv yang aktif dengan versi tertulis, atau simpan ke CSV',
          ],
          [
            "`Unable to find a usable engine; tried using: 'pyarrow', 'fastparquet'`",
            'Library Parquet belum terpasang',
            'Pasang salah satunya, atau simpan ke CSV',
          ],
          ['Tidak ada error, muncul kolom `Unnamed: 0`', 'Index ikut ditulis', '`index=False`'],
          [
            'Tidak ada error, tanggal hasil baca ulang berupa teks',
            'CSV tidak menyimpan dtype',
            '`parse_dates` saat membaca',
          ],
          [
            'Tidak ada error, file lama tertimpa',
            '`to_csv` menimpa file bernama sama tanpa bertanya',
            'Beri nama file yang memuat tanggal atau versi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan tanpa `index=False`',
            'Itu bawaannya',
            'Kolom `Unnamed: 0` muncul saat dibaca ulang',
          ],
          [
            'Mengirim file tanpa membacanya ulang',
            'Menyimpan tidak pernah gagal',
            'Kolom tambahan dan dtype yang hilang tidak terlihat',
          ],
          [
            'Memasang openpyxl tanpa versi',
            'Hanya untuk satu kali simpan',
            'Versi di laptop lain bisa berbeda, sub-bab 1.2',
          ],
          [
            'Menimpa file data asli dengan hasil olahan',
            'Supaya hanya ada satu file',
            'Data asli hilang, dan pengolahan tidak bisa diulang',
          ],
        ],
      ),
      p(
        'Baris terakhir paling merugikan. Simpan hasil olahan ke file baru, dan biarkan `transaksi.csv` tetap seperti saat diunduh. Notebook yang bisa dijalankan ulang dari data asli adalah inti kebiasaan reproducible dari sub-bab 1.1.',
      ),
      callout(
        'tip',
        'Data mentah tidak pernah ditimpa',
        'Pisahkan folder data asli dan folder hasil, misalnya `data/` dan `hasil/`. Notebook hanya membaca dari yang pertama dan hanya menulis ke yang kedua, sehingga kesalahan apa pun di pengolahan selalu bisa diulang dari awal.',
      ),

      references(
        {
          label: 'How do I read and write tabular data?',
          href: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/02_read_write.html',
          source: 'pandas',
        },
        {
          label: 'pandas.DataFrame.to_csv',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html',
          source: 'pandas',
          note: 'index, sep, dan decimal',
        },
        {
          label: 'IO tools (text, CSV, HDF5, …)',
          href: 'https://pandas.pydata.org/docs/user_guide/io.html',
          source: 'pandas',
        },
        {
          label: 'Installation',
          href: 'https://pandas.pydata.org/docs/getting_started/install.html',
          source: 'pandas',
          note: 'Dependency opsional untuk Excel dan Parquet beserta versi minimumnya',
        },
      ),
    ],
  ),
];
