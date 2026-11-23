import { callout, code, h2, p, references, steps, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python untuk Data — Chapter 3, six lessons.
 *
 * NumPy as the bridge between Python lists and pandas: why arrays, dtypes and silent overflow,
 * boolean masks and views, broadcasting with a week of Kopi Pagi sales across three branches,
 * aggregation along an axis, and NaN plus reproducible random numbers. The weekly sales grid
 * (7 days by 3 branches) and the per-branch price of Kopi susu (18000, 17000, 18000, from the
 * Spreadsheet track's harga_cabang table) are fixed across the chapter.
 *
 * Every output was produced by a real Jupyter kernel (Python 3.14.10, NumPy 2.5.4) through
 * plans/jalur-data-science/alat/jalankan.py, cases kasus/d3-*.py, outputs keluaran/d3-*.txt.
 * The %timeit figures are one machine's measurement and are labelled as such.
 */

const kodeGelas = `
  import numpy as np
  gelas = np.array([[42, 35, 28],
                    [38, 31, 30],
                    [45, 40, 33],
                    [41, 36, 29],
                    [52, 47, 38],
                    [68, 61, 49],
                    [63, 55, 44]])
  harga_cabang = np.array([18000, 17000, 18000])
  omzet = gelas * harga_cabang
  `;

export const lessons: LessonDraft[] = [
  written(
    'kenapa-numpy',
    'Kenapa NumPy, Array Pertama',
    10,
    'Apa itu array NumPy, kenapa perilakunya berbeda dari list untuk operasi yang terlihat sama, seberapa cepat ia untuk sejuta angka, dan kenapa setiap kolom pandas sebenarnya adalah array NumPy.',
    [
      p(
        'Dimas ingin menaikkan semua harga menu Kopi Pagi sebesar 10 persen untuk simulasi. Dengan list dari Bab 2, ia mencoba cara yang terasa paling wajar, `harga_list * 1.1`, dan langsung mendapat `TypeError`. Lalu ia mencoba `harga_list * 2` untuk melihat harga dua gelas, dan tidak ada error, tetapi hasilnya list berisi empat belas harga, yaitu tujuh harga yang diulang dua kali.',
      ),
      p(
        'List memang tidak dibuat untuk hitungan. Ia wadah serbaguna yang bisa menyimpan apa saja, sehingga tanda kali baginya berarti mengulang isi. NumPy menyediakan wadah lain, array, yang dibuat khusus untuk angka. Di array, tanda kali berarti mengalikan setiap elemen, dan pekerjaannya jauh lebih cepat. Sub-bab ini memperkenalkan array dan memperlihatkan bedanya dengan list lewat hasil yang dijalankan sungguhan.',
      ),

      terms(
        {
          term: 'NumPy',
          meaning:
            'Library Python untuk mengolah angka dalam jumlah besar, dibaca "nam-pai", singkatan Numerical Python. Dokumentasi pandas menyebut pandas dibangun di atas NumPy, dan halaman depan scikit-learn menyebut dirinya dibangun di atas NumPy, SciPy, dan matplotlib. Ia di-import dengan alias `np`, sesuai kebiasaan di dokumentasi resminya. Versi yang dipakai di materi ini 2.5.4.',
        },
        {
          term: 'array (ndarray)',
          meaning:
            'Wadah NumPy berisi elemen yang semuanya sejenis, misalnya semuanya bilangan bulat. Nama resminya ndarray, singkatan n-dimensional array, karena ia bisa berdimensi satu seperti deretan harga, atau dua seperti tabel penjualan per hari dan per cabang. Dibuat dengan `np.array(...)`.',
        },
        {
          term: 'element-wise',
          meaning:
            'Dikerjakan pada setiap elemen secara berpasangan. `harga * 2` di array mengalikan setiap harga dengan 2, dan `harga + harga` menjumlahkan elemen yang posisinya sama. Kebalikan dari perilaku list, yang memperlakukan seluruh isinya sebagai satu kesatuan.',
        },
        {
          term: 'vectorization (vektorisasi)',
          meaning:
            'Menulis perhitungan untuk seluruh array sekaligus, tanpa `for`. `harga * 1.1` adalah kode yang tervektorisasi. Halaman What is NumPy menjelaskan bahwa perulangannya tetap ada, hanya dijalankan di balik layar oleh kode C yang sudah dikompilasi, bukan oleh Python baris demi baris.',
        },
        {
          term: 'dtype',
          meaning:
            'Singkatan data type, yaitu jenis semua elemen di dalam array, misalnya `int64` untuk bilangan bulat 64 bit atau `float64` untuk pecahan. Satu array hanya punya satu dtype. Sub-bab 3.2 membahasnya panjang.',
        },
        {
          term: 'shape, ndim, size',
          meaning:
            '`shape` adalah ukuran array per dimensi, ditulis dalam kurung, misalnya `(7,)` untuk tujuh elemen satu baris. `ndim` adalah banyaknya dimensi, dan `size` banyaknya elemen seluruhnya. Ketiganya atribut, ditulis tanpa kurung pemanggil di belakangnya.',
        },
        {
          term: '%timeit',
          meaning:
            'Perintah khusus IPython untuk mengukur lama sebuah baris kode berjalan, dibaca "taim-it". Ia menjalankan baris itu berkali-kali lalu melaporkan rata-ratanya. Tanda persen di depan menandai magic command, fitur notebook yang tidak ada di Python biasa.',
        },
      ),

      h2('1. Array pertama'),
      code(
        'python',
        `
        import numpy as np
        harga_list = [18000, 15000, 22000, 12000, 13000, 16000, 20000]
        harga = np.array(harga_list)
        harga
        `,
      ),
      code('text', `array([18000, 15000, 22000, 12000, 13000, 16000, 20000])`, {
        caption: 'Keluaran asli dari kernel Jupyter, NumPy 2.5.4',
      }),
      p(
        "`np.array` mengubah list menjadi array. Tampilannya mirip list, tetapi dibungkus tulisan `array(...)` supaya kamu tahu jenisnya. Atributnya bisa diperiksa sekaligus dengan `type(harga), harga.dtype, harga.shape, harga.ndim, harga.size`, yang menghasilkan `(numpy.ndarray, dtype('int64'), (7,), 1, 7)`. Artinya ndarray berisi bilangan bulat 64 bit, tujuh elemen dalam satu dimensi.",
      ),
      p(
        'Tanda koma di `(7,)` bukan salah ketik. Itu cara Python menulis kumpulan berisi satu angka, untuk membedakannya dari angka 7 biasa di dalam kurung. Array dua dimensi di sub-bab 3.4 punya shape seperti `(7, 3)`, yaitu tujuh baris dan tiga kolom.',
      ),

      h2('2. Tanda yang sama, arti yang berbeda'),
      table(
        ['Kode', 'Hasil untuk list', 'Hasil untuk array'],
        [
          [
            '`* 2`',
            'List diulang, menjadi 14 elemen',
            '`array([36000, 30000, 44000, 24000, 26000, 32000, 40000])`',
          ],
          [
            '`+` dengan dirinya',
            'List disambung, menjadi 14 elemen',
            'Sama dengan dikali 2, setiap elemen dijumlah pasangannya',
          ],
          [
            '`* 1.1`',
            "`TypeError: can't multiply sequence by non-int of type 'float'`",
            '`array([19800., 16500., 24200., 13200., 14300., 17600., 22000.])`',
          ],
        ],
        'Semua sel adalah keluaran asli kernel Jupyter',
      ),
      p(
        'Tabel ini adalah alasan terpenting untuk tidak mencampur list dan array secara sembarangan. Kode `harga * 2` terlihat sama persis, tetapi hasilnya bergantung pada jenis wadahnya. Pada list, tanda kali dan tambah bekerja pada wadahnya, yaitu mengulang dan menyambung. Pada array, keduanya bekerja pada isinya, yaitu menghitung setiap angka.',
      ),
      p(
        'Hasil `* 1.1` di array ditulis `19800.` dengan titik di belakang. Itu cara NumPy menampilkan float yang tidak punya pecahan. Seperti pandas di sub-bab 2.6, NumPy membulatkan tampilannya, sehingga elemen ketiga tampil `24200.` walau nilai yang tersimpan sama dengan hasil Python biasa.',
      ),

      h2('3. Ringkasan langsung dari array'),
      code(
        'python',
        `
        harga.sum(), harga.mean(), harga.max(), harga.min()
        `,
      ),
      code(
        'text',
        `
        (np.int64(116000),
         np.float64(16571.428571428572),
         np.int64(22000),
         np.int64(12000))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Array punya method untuk merangkum dirinya sendiri, dan angkanya sama dengan hasil `sum` dan `len` di sub-bab 2.3. Tulisan `np.int64(...)` dan `np.float64(...)` sudah kamu temui di cicipan sub-bab 1.1. Itu tanda bahwa hasilnya angka jenis NumPy, yang dipakai seperti angka biasa. Bedanya dengan list, rata-rata langsung tersedia sebagai `mean`, tanpa membagi sendiri.',
      ),

      h2('4. Seberapa cepat'),
      p(
        'Dokumentasi NumPy menyebut list Python cukup cepat untuk operasi pada beberapa elemen saja, dan bahwa NumPy unggul saat data sejenisnya berjumlah besar. Untuk melihatnya sendiri, Dimas membuat sejuta angka dalam bentuk list dan array, lalu mengalikan semuanya dengan 2.',
      ),
      code(
        'python',
        `
        juta = list(range(1_000_000))
        arr = np.arange(1_000_000)
        %timeit [x * 2 for x in juta]
        %timeit arr * 2
        `,
        { caption: 'Kedua baris %timeit dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        46.4 ms ± 1.2 ms per loop (mean ± std. dev. of 7 runs, 10 loops each)
        981 μs ± 13.7 μs per loop (mean ± std. dev. of 7 runs, 1,000 loops each)
        `,
        {
          caption:
            'Keluaran asli dari satu mesin uji. Angka di komputermu akan berbeda, perbandingannya yang penting',
        },
      ),
      p(
        '`np.arange(1_000_000)` membuat array berisi 0 sampai 999.999, padanan `range` untuk array yang dibahas di sub-bab 3.2. List comprehension butuh sekitar 46,4 milidetik, sedangkan array sekitar 981 mikrodetik, kurang dari satu milidetik. Di mesin uji ini array sekitar 47 kali lebih cepat. Satuan μs dibaca mikrodetik, yaitu sepersejuta detik. Baris laporannya juga menyebut `%timeit` menjalankan kode list 10 kali per putaran dan kode array 1.000 kali per putaran, karena kode yang lebih cepat perlu diulang lebih banyak supaya terukur dengan teliti.',
      ),
      p(
        'Hasilnya tetap sama. `sum(juta), arr.sum()` menghasilkan `(499999500000, np.int64(499999500000))`. Halaman What is NumPy menjelaskan sumber kecepatannya. Operasi pada setiap elemen dikerjakan oleh kode C yang sudah dikompilasi, bukan oleh Python baris demi baris. Halaman yang sama menyebut ndarray berisi data sejenis dengan banyak operasi yang dijalankan kode terkompilasi demi kinerja. Untuk tujuh harga perbedaan ini tidak terasa. Untuk data transaksi setahun, perbedaannya antara menunggu sekejap dan menunggu kopi dingin.',
      ),

      h2('5. NumPy di balik pandas'),
      code(
        'python',
        `
        import pandas as pd
        s = pd.Series(harga_list)
        type(s.to_numpy()), s.to_numpy().dtype
        `,
      ),
      code('text', `(numpy.ndarray, dtype('int64'))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Kolom pandas berisi angka disimpan sebagai array NumPy, dan `to_numpy()` mengeluarkannya. Itu sebabnya Bab 3 ada sebelum pandas. Semua aturan di bab ini, dari dtype, operasi element-wise, sampai NaN, berlaku juga di pandas. Saat sebuah kolom pandas berperilaku aneh, penjelasannya sering ada di NumPy.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan `harga_list` dan `harga` dari bagian 1, tebak dulu hasil setiap baris, terutama panjangnya.',
      ),
      table(
        ['Kode', 'Jawaban, keluaran asli kernel'],
        [
          ['`len(harga_list * 2)`', '14, karena list diulang'],
          ['`(harga * 2)[0]`', '36000, harga kopi susu dua gelas'],
          ['`harga_list + harga_list`', 'List 14 elemen, tujuh harga lalu tujuh harga yang sama'],
          ['`harga + harga`', 'Array 7 elemen, sama dengan `harga * 2`'],
        ],
      ),
      p(
        'Bila tebakanmu untuk baris pertama adalah tujuh, ingat bahwa tanda kali pada list tidak pernah menyentuh angkanya. Kebiasaan aman yang dipakai mulai sekarang, ubah data angka menjadi array atau kolom pandas sebelum dihitung.',
      ),

      h2('Rangkuman'),
      ul(
        'Array NumPy menyimpan elemen sejenis dan dibuat dengan `np.array`. Ia di-import sebagai `np`.',
        'Pada list, `*` dan `+` mengulang dan menyambung. Pada array, keduanya menghitung setiap elemen.',
        '`shape`, `ndim`, `size`, dan `dtype` menjelaskan bentuk dan jenis isi array.',
        'Untuk sejuta angka, operasi array di mesin uji sekitar 47 kali lebih cepat daripada list comprehension.',
        'Kolom pandas berisi angka adalah array NumPy, sehingga aturan bab ini berlaku juga di pandas.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis notebook simulasi kenaikan harga. Versi pertamanya memakai list dan sebuah `for`, seperti yang ia pelajari di Bab 2. Versi keduanya memakai array.',
      ),
      code(
        'python',
        `
        # Versi list
        [h * 1.1 for h in harga_list]

        # Versi array
        harga * 1.1
        `,
      ),
      p(
        'Untuk tujuh menu, keduanya sama benar dan selisih waktunya tidak terasa. Bedanya terasa saat Bu Rina meminta simulasi untuk seluruh transaksi setahun, ratusan ribu baris, dengan tiga skenario kenaikan. Versi list harus menulis perulangan untuk setiap skenario, sedangkan versi array cukup satu baris per skenario, dan pengukuran di bagian 4 menunjukkan selisih waktunya puluhan kali lipat. Dimas memindahkan seluruh notebook ke array, dan kode yang tersisa lebih pendek sekaligus lebih mudah diperiksa.',
      ),
      p(
        'Ada satu keputusan kecil yang ia ambil dengan sadar. Daftar nama menu tetap disimpan sebagai list, karena tidak pernah dihitung. Array dipakai untuk angka yang akan diolah. Aturan sederhana ini mencegah tanda kali yang berubah arti di tengah notebook.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        ---------------------------------------------------------------------------
        TypeError                                 Traceback (most recent call last)
        Cell In[8], line 1
        ----> 1 harga_list * 1.1

        TypeError: can't multiply sequence by non-int of type 'float'
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kata sequence di pesan ini berarti list, atau wadah berurutan lain seperti teks. List hanya bisa dikali bilangan bulat, yang artinya mengulang isinya, sehingga pengali pecahan seperti 1,1 tidak masuk akal baginya. Perbaikannya, ubah list menjadi array dengan `np.array`, lalu kalikan. Pesan yang sama muncul untuk teks, seperti di sub-bab 2.2, karena teks juga sequence.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`can't multiply sequence by non-int of type 'float'`",
            'List dikali pecahan',
            'Ubah dulu dengan `np.array`',
          ],
          [
            "`NameError: name 'np' is not defined`",
            'Baris `import numpy as np` belum dijalankan',
            'Jalankan sel import di paling atas',
          ],
          [
            'Tidak ada error, list jadi dua kali lebih panjang',
            'List dikali bilangan bulat',
            'Pakai array untuk hitungan',
          ],
          [
            'Tidak ada error, `+` menyambung alih-alih menjumlah',
            'Kedua operand masih list',
            'Ubah keduanya menjadi array',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung dengan list karena sudah biasa',
            'List sudah dipelajari di Bab 2',
            'Tanda hitung pada list berarti mengulang dan menyambung',
          ],
          [
            'Menulis `for` untuk setiap perhitungan kolom',
            'Cara yang sudah terbukti di Bab 2',
            'Kode lebih panjang dan jauh lebih lambat untuk data besar',
          ],
          [
            'Membandingkan kecepatan dari satu kali jalan',
            'Satu angka sudah cukup',
            'Waktu satu kali jalan berubah-ubah. `%timeit` mengulang dan melaporkan rata-rata',
          ],
          [
            'Menganggap angka kecepatan berlaku di semua komputer',
            'Angkanya tertulis di materi',
            'Angka mutlaknya bergantung mesin. Yang bertahan adalah perbandingannya',
          ],
        ],
      ),
      p(
        'Baris pertama adalah yang paling sering menimbulkan hasil salah tanpa error, karena `harga_list * 2` berjalan mulus. Biasakan memeriksa jenis wadah dengan `type()` setiap kali hasil sebuah hitungan terlihat aneh, terutama panjangnya.',
      ),
      callout(
        'info',
        'List tetap berguna',
        'Array tidak menggantikan list. List tetap tepat untuk kumpulan kecil yang isinya campuran atau tidak dihitung, seperti daftar nama file atau pengaturan. Array dipakai untuk angka sejenis yang akan diolah, dan mulai Bab 4 sebagian besar angka akan berada di dalam kolom pandas.',
      ),

      references(
        {
          label: 'NumPy: the absolute basics for beginners',
          href: 'https://numpy.org/doc/stable/user/absolute_beginners.html',
          source: 'NumPy',
          note: 'Bagian Why use NumPy dan pengertian array',
        },
        {
          label: 'What is NumPy?',
          href: 'https://numpy.org/doc/stable/user/whatisnumpy.html',
          source: 'NumPy',
          note: 'Vektorisasi dan sumber kecepatan array',
        },
        {
          label: 'NumPy quickstart',
          href: 'https://numpy.org/doc/stable/user/quickstart.html',
          source: 'NumPy',
        },
        {
          label: 'Built-in magic commands',
          href: 'https://ipython.readthedocs.io/en/stable/interactive/magics.html',
          source: 'IPython',
          note: 'Cara kerja %timeit',
        },
        {
          label: 'pandas.Series.to_numpy',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.to_numpy.html',
          source: 'pandas',
        },
      ),
    ],
  ),

  written(
    'array-dan-dtype',
    'Membuat Array dan Memahami dtype',
    11,
    'Bagaimana NumPy memilih satu dtype untuk seluruh isi array, cara membuat array tanpa mengetik isinya, mengubah dtype dengan astype, dan overflow yang membuat angka penjualan menjadi negatif tanpa pesan error.',
    [
      p(
        'Dimas membaca artikel bahwa array berisi bilangan bulat kecil menghemat memori. Ia menyimpan jumlah gelas harian Kopi Pagi sebagai `int16`, lalu menghitung omzet bulanannya dengan mengalikan jumlah gelas dengan harga. Laporannya menunjukkan omzet negatif di beberapa hari, dan tidak ada satu pun pesan error yang menjelaskan kenapa.',
      ),
      p(
        'Penyebabnya dtype, yaitu jenis angka yang disimpan array. Di Bab 2 Python mengurus jenis angka diam-diam, dan bilangan bulat Python bisa sebesar apa pun. NumPy berbeda. Setiap array punya satu dtype dengan ukuran tetap, dan memahami ukuran itu adalah syarat untuk tidak tertipu angka yang terlihat masuk akal. Sub-bab ini membahas cara NumPy memilih dtype, cara mengubahnya, dan apa yang terjadi saat angka tidak muat.',
      ),

      terms(
        {
          term: 'int64 dan float64',
          meaning:
            'Dua dtype yang paling sering dipakai. `int64` adalah bilangan bulat yang disimpan dalam 64 bit, dan `float64` bilangan pecahan 64 bit. Angka 64 adalah ukurannya, setara 8 byte per elemen. NumPy memilih keduanya sebagai bawaan untuk bilangan bulat dan pecahan.',
        },
        {
          term: 'upcasting',
          meaning:
            'NumPy menaikkan jenis seluruh array ke jenis yang bisa menampung semua elemennya, dibaca "ap-kas-ting". Satu pecahan di antara bilangan bulat membuat seluruh array menjadi float. Satu teks di antara angka membuat seluruh array menjadi teks.',
        },
        {
          term: '<U9',
          meaning:
            'Cara NumPy menulis dtype teks. `U` berarti Unicode, angkanya panjang maksimum teks, dan tanda kurang dari menjelaskan urutan byte di memori. `<U9` berarti teks dengan panjang paling banyak 9 karakter, cukup untuk `Kopi susu`.',
        },
        {
          term: 'astype',
          meaning:
            'Method untuk membuat salinan array dengan dtype lain, misalnya `harga.astype(float)`. Mengubah float menjadi int dengan `astype(int)` memotong pecahannya, sama seperti `int()` di sub-bab 2.1, bukan membulatkan.',
        },
        {
          term: 'overflow',
          meaning:
            'Keadaan saat hasil hitungan lebih besar dari yang bisa disimpan dtype-nya. Dokumentasi NumPy menyebut ukuran tetap tipe angka NumPy bisa menyebabkan overflow. Pada bilangan bulat NumPy, overflow tidak menghentikan program, melainkan menghasilkan angka yang berputar menjadi negatif.',
        },
        {
          term: 'arange dan linspace',
          meaning:
            'Dua cara membuat deret angka. `np.arange(awal, akhir, langkah)` mirip `range` di sub-bab 2.6, dan angka akhirnya tidak ikut. `np.linspace(awal, akhir, banyak)` membuat sejumlah angka berjarak sama, dan angka akhirnya ikut.',
        },
        {
          term: 'itemsize dan nbytes',
          meaning:
            'Dua atribut ukuran memori. `itemsize` adalah byte per elemen, misalnya 8 untuk `int64`, dan `nbytes` adalah byte seluruh isi array, yaitu itemsize dikali banyaknya elemen.',
        },
      ),

      h2('1. Satu array, satu dtype'),
      code('python', `import numpy as np`, {
        caption: 'Sel pertama notebook sub-bab ini, dipakai semua contoh di bawah',
      }),
      table(
        ['Kode', 'Hasil asli kernel', 'Yang terjadi'],
        [
          ['`np.array([18000, 15000, 22000]).dtype`', "`dtype('int64')`", 'Semua bilangan bulat'],
          [
            '`np.array([18000, 15000.5, 22000])`',
            '`array([18000. , 15000.5, 22000. ])` dengan dtype float64',
            'Satu pecahan menaikkan semuanya menjadi float',
          ],
          [
            '`np.array(["Kopi susu", "Latte"]).dtype`',
            "`dtype('<U9')`",
            'Teks, paling panjang 9 karakter',
          ],
          [
            '`np.array([18000, "Latte"])`',
            "`array(['18000', 'Latte'], dtype='<U21')`",
            'Angka ikut menjadi teks',
          ],
        ],
      ),
      p(
        "Baris terakhir yang paling berbahaya. Satu teks di antara angka membuat seluruh array berisi teks, termasuk 18000 yang kini tersimpan sebagai `'18000'`. Tidak ada peringatan sama sekali. Ini persis masalah sub-bab 2.8, ketika file CSV dibaca sebagai teks, dan akan muncul lagi di pandas saat satu sel kolom angka berisi tulisan.",
      ),

      h2('2. Membuat array tanpa mengetik isinya'),
      table(
        ['Kode', 'Hasil asli kernel'],
        [
          ['`np.zeros(3)`', '`array([0., 0., 0.])`'],
          ['`np.ones(3, dtype=int)`', '`array([1, 1, 1])`'],
          ['`np.arange(1, 8)`', '`array([1, 2, 3, 4, 5, 6, 7])`'],
          ['`np.arange(0, 1, 0.25)`', '`array([0.  , 0.25, 0.5 , 0.75])`'],
          ['`np.linspace(0, 1, 5)`', '`array([0.  , 0.25, 0.5 , 0.75, 1.  ])`'],
        ],
      ),
      p(
        '`np.zeros` menghasilkan float sebagai bawaan, sehingga tampil `0.` dengan titik. Argumen `dtype=int` memintanya menjadi bilangan bulat. `np.arange(1, 8)` menghasilkan nomor hari 1 sampai 7, berhenti sebelum 8. Perbandingan dua baris terakhir menunjukkan beda utamanya, `arange` berhenti sebelum 1, sedangkan `linspace` menyertakan 1. Pakai `linspace` saat yang penting adalah banyaknya titik, misalnya lima titik untuk sumbu grafik.',
      ),

      h2('3. Mengubah dtype dengan astype'),
      code(
        'python',
        `
        harga = np.array([18000, 15000, 22000])
        harga.astype(float)
        np.array([19.98, -19.98]).astype(int)
        `,
        { caption: 'Dua baris terakhir dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        array([18000., 15000., 22000.])
        array([ 19, -19])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`astype` membuat salinan baru dan tidak mengubah array aslinya, sama seperti method teks di sub-bab 2.2. Hasil kedua mengulang pelajaran `int()`, yaitu pecahan dipotong, bukan dibulatkan. Untuk membulatkan, pakai `np.round` lebih dulu, lalu `astype(int)`. `astype` juga bisa mengubah teks berisi angka menjadi angka.',
      ),
      code(
        'python',
        `
        teks = np.array(["18000", "15000", "22000"])
        teks.astype(int).sum()
        `,
      ),
      code('text', `np.int64(55000)`, { caption: 'Keluaran asli dari kernel Jupyter' }),

      h2('4. Ukuran di memori'),
      p(
        'Untuk array `harga` berisi tiga int64, `harga.nbytes, harga.itemsize` menghasilkan `(24, 8)`. Setiap elemen memakai 8 byte, jadi tiga elemen memakai 24 byte. Sejuta harga int64 memakai sekitar 8 MB, ukuran yang masih sangat ringan untuk laptop mana pun. Godaan menghemat memori dengan dtype yang lebih kecil baru masuk akal untuk data ratusan juta elemen, dan bagian berikut memperlihatkan harganya.',
      ),

      h2('5. Overflow, angka yang berputar diam-diam'),
      code(
        'python',
        `
        kecil = np.array([100, 120], dtype=np.int8)
        kecil + 50
        kecil.dtype, np.iinfo(np.int8).min, np.iinfo(np.int8).max
        `,
        { caption: 'Dua baris terakhir dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        array([-106,  -86], dtype=int8)
        (dtype('int8'), -128, 127)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`int8` hanya bisa menyimpan angka minus 128 sampai 127, seperti dilaporkan `np.iinfo`. Seratus ditambah lima puluh seharusnya 150, tetapi 150 tidak muat, sehingga angkanya berputar melewati batas atas dan muncul dari batas bawah, menjadi minus 106. Bayangkan odometer motor yang hanya punya tiga digit. Setelah 999 kilometer ia kembali ke 000. Perumpamaan ini berhenti di satu hal. Odometer berputar ke nol, sedangkan bilangan bertanda seperti `int8` berputar ke angka negatif.',
      ),
      p(
        'Tidak ada error, tidak ada peringatan. Dokumentasi NumPy menulisnya terang-terangan, ukuran tetap tipe angka NumPy bisa menyebabkan overflow. Kebiasaan aman untuk data science adalah memakai dtype bawaan, int64 dan float64, dan mengubahnya ke ukuran lebih kecil hanya bila memang perlu dan sudah dipastikan angkanya muat.',
      ),

      h2('6. Membulatkan seluruh array, dan membaca notasi e'),
      code(
        'python',
        `
        np.round(np.array([2.5, 3.5, 19.98, 19980.5]))
        np.round(np.array([2.5, 3.5, 19.98])).astype(int)
        `,
        { caption: 'Dua baris dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        array([2.000e+00, 4.000e+00, 2.000e+01, 1.998e+04])
        array([ 2,  4, 20])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Hasil pertama ditulis dalam notasi ilmiah, karena angkanya berselisih sangat jauh, dari 2 sampai belasan ribu. Bacanya, `e+04` berarti dikali 10 pangkat 4, yaitu dikali 10.000. Jadi `1.998e+04` adalah 19.980, dan `2.000e+01` adalah 20. Notasi ini hanya cara menampilkan, nilainya tidak berubah. Perhatikan juga bahwa `np.round` memakai aturan pembulatan ke genap yang sama dengan `round` di sub-bab 2.1, sehingga 2,5 menjadi 2 dan 19.980,5 menjadi 19.980.',
      ),
      p(
        'Untuk pembulatan ke atas dan ke bawah, NumPy punya `np.ceil` dan `np.floor`, padanan `math.ceil` dan `math.floor` di sub-bab 2.8 untuk seluruh array. Soal kotak croissant dari sub-bab itu kini bisa dihitung untuk ketiga cabang sekaligus.',
      ),
      code(
        'python',
        `
        croissant = np.array([19, 25, 6])
        np.ceil(croissant / 6), np.ceil(croissant / 6).astype(int)
        `,
      ),
      code('text', `(array([4., 5., 1.]), array([4, 5, 1]))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Bandung butuh 4 kotak isi 6 untuk 19 croissant, Bogor 5 kotak untuk 25, dan Depok 1 kotak untuk 6. Hasil `np.ceil` berupa float, sehingga diakhiri `astype(int)` setelah pembulatan, urutan yang aman menurut bagian 3. Sebagai pembanding, `np.floor(croissant / 6).astype(int)` memberi `[3, 4, 1]` kotak yang penuh, dan `croissant % 6` memberi `[1, 1, 0]` croissant yang tersisa di kotak terakhir.',
      ),

      h2('Coba sendiri'),
      p('Tebak dtype hasil setiap baris berikut sebelum menjalankannya.'),
      table(
        ['Kode', 'Jawaban, keluaran asli kernel'],
        [
          ['`np.array([18000, 15000, 22000]).dtype`', "`dtype('int64')`"],
          ['`np.array([18000, 15000.5, 22000]).dtype`', "`dtype('float64')`"],
          ['`np.array([18000, "Latte"])`', 'Teks, `<U21`, termasuk angkanya'],
          ['`np.array([19.98, -19.98]).astype(int)`', '`array([ 19, -19])`'],
        ],
      ),
      p(
        'Bila jawabanmu untuk baris ketiga adalah campuran angka dan teks, ingat bahwa satu array hanya punya satu dtype. NumPy memilih jenis yang bisa menampung semuanya, dan teks bisa menampung angka, tidak sebaliknya.',
      ),

      h2('Rangkuman'),
      ul(
        'Setiap array punya satu dtype. Bilangan bulat menjadi int64, pecahan menjadi float64, teks menjadi `<U` diikuti panjangnya.',
        'Satu elemen berjenis lebih luas menaikkan jenis seluruh array, termasuk angka yang ikut menjadi teks.',
        '`zeros`, `ones`, `arange`, dan `linspace` membuat array tanpa mengetik isinya. `arange` tidak menyertakan angka akhir, `linspace` menyertakannya.',
        '`astype` membuat salinan berjenis lain. Float ke int memotong pecahan.',
        'dtype kecil seperti int8 dan int16 bisa overflow menjadi negatif tanpa error. Tetap pakai int64 dan float64 kecuali ada alasan kuat.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke laporan omzet Dimas yang negatif. Ia menyimpan jumlah gelas sebagai `int16` untuk menghemat memori, lalu mengalikannya dengan 3 untuk menguji perhitungan sederhana.',
      ),
      code(
        'python',
        `
        np.array([18000, 15000], dtype=np.int16) * 3
        `,
      ),
      code('text', `array([-11536, -20536], dtype=int16)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`int16` hanya muat sampai 32767, sedangkan 18000 kali 3 sama dengan 54000. Hasilnya berputar menjadi minus 11536. Penghematan memorinya, dari 8 byte menjadi 2 byte per angka, tidak sebanding dengan laporan yang salah. Dimas mengembalikan semua kolom angka ke int64 dan menambahkan satu kebiasaan baru, yaitu memeriksa `dtype` setiap array setelah dibuat atau dibaca dari file. Satu baris `print(arr.dtype)` jauh lebih murah daripada menjelaskan omzet negatif kepada Bu Rina.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        TypeError: The 'out' kwarg is necessary when using the string multiply ufunc directly. Use numpy.strings.multiply to multiply strings without specifying 'out'.
        `,
        { caption: 'Baris terakhir traceback asli dari `teks * 2`, dengan `teks` berdtype `<U5`' },
      ),
      p(
        'Pesan ini membingungkan karena tidak menyebut masalah sebenarnya. Dimas hanya ingin menggandakan harga, tetapi array-nya ternyata berisi teks. NumPy 2 punya fungsi khusus untuk mengulang teks, dan pesannya mengarahkan ke sana. Bagi data science, pesan yang menyebut `string` atau `str` saat kamu menghitung angka hampir selalu berarti satu hal, yaitu angkanya tersimpan sebagai teks. Periksa `dtype`, lalu ubah dengan `astype(int)`.',
      ),
      code(
        'text',
        `
        ValueError: invalid literal for int() with base 10: np.str_('18.000')
        ValueError: setting an array element with a sequence. The requested array has an inhomogeneous shape after 1 dimensions. The detected shape was (2,) + inhomogeneous part.
        `,
        {
          caption:
            'Baris terakhir traceback asli dari `np.array(["18.000"]).astype(int)` dan `np.array([[18000, 15000], [22000]])`',
        },
      ),
      p(
        'Pesan pertama adalah kawan lama dari sub-bab 1.5. Titik ribuan membuat teks itu bukan bilangan bulat, dan `np.str_` hanyalah cara NumPy menyebut teksnya. Pesan kedua muncul karena baris kedua hanya berisi satu angka sedangkan baris pertama dua. Array harus berbentuk persegi panjang, setiap baris sama panjang. Kata inhomogeneous berarti tidak seragam.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`The 'out' kwarg is necessary when using the string multiply ufunc`",
            'Array berisi teks, bukan angka',
            'Periksa `dtype`, ubah dengan `astype(int)`',
          ],
          [
            '`invalid literal for int() with base 10`',
            'Teks angka masih bertitik ribuan atau berhuruf',
            'Bersihkan teksnya dulu, sub-bab 2.2',
          ],
          [
            '`inhomogeneous shape`',
            'Baris berbeda panjang',
            'Lengkapi setiap baris sampai sama panjang',
          ],
          [
            'Tidak ada error, angka negatif yang tidak masuk akal',
            'Overflow pada int8 atau int16',
            'Pakai int64',
          ],
          [
            'Tidak ada error, angka tersimpan sebagai teks',
            'Satu teks di antara angka saat membuat array',
            'Periksa `dtype` setelah membuat array',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memilih int8 atau int16 untuk menghemat memori',
            'Artikel optimasi menyarankannya',
            'Hasil hitungan bisa overflow tanpa error',
          ],
          [
            'Membulatkan dengan `astype(int)`',
            'Hasilnya jadi bulat',
            'Pecahan dipotong, 19,98 menjadi 19',
          ],
          [
            'Tidak memeriksa dtype setelah membuat array',
            'Isinya terlihat seperti angka',
            'Satu teks membuat semuanya teks',
          ],
          [
            'Memakai `arange` untuk jumlah titik tertentu',
            'Mirip `range` yang sudah dikenal',
            '`arange` dengan langkah pecahan mudah meleset jumlahnya, `linspace` lebih tepat',
          ],
        ],
      ),
      p(
        'Baris pertama adalah contoh optimasi yang lebih mahal daripada masalah yang ingin diselesaikan. Untuk data sebesar transaksi Kopi Pagi, memori bukan masalah, sedangkan angka yang salah adalah masalah besar.',
      ),
      callout(
        'tip',
        'Tiga pertanyaan setelah membuat array',
        'Berapa `shape`-nya, apa `dtype`-nya, dan apakah angka terbesar yang mungkin muncul muat di dtype itu. Ketiga pertanyaan ini menangkap hampir semua kejutan di sub-bab ini sebelum sempat masuk ke laporan.',
      ),

      references(
        {
          label: 'Data types',
          href: 'https://numpy.org/doc/stable/user/basics.types.html',
          source: 'NumPy',
          note: 'Daftar dtype dan peringatan overflow',
        },
        {
          label: 'Array creation',
          href: 'https://numpy.org/doc/stable/user/basics.creation.html',
          source: 'NumPy',
        },
        {
          label: 'numpy.ndarray.astype',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.ndarray.astype.html',
          source: 'NumPy',
        },
        {
          label: 'numpy.arange',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.arange.html',
          source: 'NumPy',
        },
        {
          label: 'numpy.linspace',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.linspace.html',
          source: 'NumPy',
        },
      ),
    ],
  ),

  written(
    'indexing-dan-mask',
    'Indexing, Boolean Mask, dan View',
    10,
    'Mengambil elemen array dengan index dan slicing, menyaring dengan boolean mask, menggabungkan syarat dengan tanda dan, atau, serta bukan, memberi label dengan np.where, dan jebakan view yang ikut mengubah array asli.',
    [
      p(
        'Bu Rina bertanya, menu apa saja yang harganya di atas 16.000? Dengan cara Bab 2, Dimas menulis `for` yang memeriksa setiap harga dengan `if`, lalu mengumpulkan namanya ke list baru. Hasilnya benar, tetapi butuh lima baris untuk pertanyaan sependek itu, dan setiap pertanyaan baru butuh lima baris lagi.',
      ),
      p(
        'NumPy menjawabnya dalam satu baris lewat boolean mask, yaitu array berisi benar dan salah yang dipakai untuk memilih elemen. Cara berpikir ini juga dipakai pandas untuk menyaring baris tabel di Bab 4, jadi sub-bab ini adalah salah satu yang paling sering terpakai di seluruh jalur. Di akhir sub-bab ada satu jebakan yang tidak ada di list, yaitu potongan array yang ternyata masih terhubung dengan aslinya.',
      ),

      terms(
        {
          term: 'boolean mask',
          meaning:
            'Array berisi `True` dan `False` yang panjangnya sama dengan array data, dibaca "bu-li-an mask". Mask dihasilkan oleh perbandingan seperti `harga > 16000`, lalu dipakai di dalam kurung siku untuk mengambil elemen yang posisinya bernilai `True`. Dokumentasi NumPy menyebutnya boolean array indexing.',
        },
        {
          term: '&, |, ~',
          meaning:
            'Tanda untuk menggabungkan mask. `&` berarti dan, `|` berarti atau, dan `~` berarti bukan. Di array, kata `and`, `or`, dan `not` dari sub-bab 2.5 tidak bisa dipakai, dan setiap perbandingan wajib dibungkus tanda kurung.',
        },
        {
          term: 'advanced indexing',
          meaning:
            'Mengambil elemen dengan array atau list berisi posisi, misalnya `harga[[0, 2, 6]]` untuk elemen pertama, ketiga, dan ketujuh, atau dengan boolean mask. Dokumentasi NumPy memakai nama ini untuk keduanya, dan membedakannya dari basic indexing seperti index tunggal dan slicing.',
        },
        {
          term: 'np.where',
          meaning:
            'Fungsi yang memilih antara dua nilai untuk setiap elemen berdasarkan sebuah mask, mirip kondisi satu baris di sub-bab 2.5 tetapi untuk seluruh array. `np.where(harga > 16000, "premium", "reguler")` memberi label pada setiap menu.',
        },
        {
          term: 'view',
          meaning:
            'Potongan array yang tidak menyalin isinya, melainkan menunjuk ke memori array asli. Dokumentasi NumPy menyebut basic indexing, termasuk slicing, selalu menghasilkan view. Mengubah view berarti mengubah array asli.',
        },
        {
          term: 'copy',
          meaning:
            'Salinan terpisah yang punya memorinya sendiri, dibuat dengan `.copy()`. Mengubah copy tidak memengaruhi array asli. Dokumentasi NumPy menyebut advanced indexing, termasuk mask dan list posisi, selalu menghasilkan copy.',
        },
        {
          term: 'argsort',
          meaning:
            'Fungsi yang mengembalikan posisi elemen bila array diurutkan, bukan nilai yang diurutkan. Posisi itu bisa dipakai untuk mengurutkan array lain yang sejajar, seperti nama menu, sehingga pasangan harga dan nama tetap utuh.',
        },
      ),

      h2('1. Index dan slicing, sama dengan list'),
      code(
        'python',
        `
        import numpy as np
        harga = np.array([18000, 15000, 22000, 12000, 13000, 16000, 20000])
        menu = np.array(["Kopi susu", "Americano", "Latte", "Teh tarik",
                         "Teh lemon", "Roti bakar", "Croissant"])
        harga[0], harga[-1], harga[1:3]
        `,
      ),
      code('text', `(np.int64(18000), np.int64(20000), array([15000, 22000]))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Aturannya sama persis dengan list dan teks, mulai dari 0, index negatif dari belakang, dan slicing yang tidak menyertakan batas akhirnya. Dua array `harga` dan `menu` disusun sejajar, sehingga posisi yang sama menunjuk menu yang sama. Kelemahan susunan sejajar ini sudah dibahas di sub-bab 2.3, dan pandas akan menghilangkannya.',
      ),

      h2('2. Boolean mask'),
      code(
        'python',
        `
        harga > 16000
        menu[harga > 16000]
        harga[harga > 16000]
        `,
        { caption: 'Tiga baris dijalankan di tiga sel terpisah' },
      ),
      code(
        'text',
        `
        array([ True, False,  True, False, False, False,  True])
        array(['Kopi susu', 'Latte', 'Croissant'], dtype='<U10')
        array([18000, 22000, 20000])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Perbandingan pada array menghasilkan satu nilai benar atau salah untuk setiap elemen, yang disebut mask. Saat mask itu ditaruh di dalam kurung siku, hanya elemen yang posisinya `True` yang diambil. Karena `harga` dan `menu` sejajar, mask dari harga bisa dipakai untuk memilih nama menu. Pertanyaan Bu Rina terjawab dalam satu baris, Kopi susu, Latte, dan Croissant.',
      ),
      p(
        'Mask juga bisa dihitung. `(harga > 16000).sum()` menghasilkan `np.int64(3)`, karena saat dijumlah, `True` dihitung sebagai 1 dan `False` sebagai 0. Pola ini menjawab pertanyaan berapa banyak yang memenuhi syarat, padanan `COUNTIF` di jalur Spreadsheet.',
      ),

      h2('3. Menggabungkan syarat'),
      table(
        ['Kode', 'Hasil asli kernel', 'Artinya'],
        [
          [
            '`menu[(harga >= 13000) & (harga <= 18000)]`',
            "`['Kopi susu', 'Americano', 'Teh lemon', 'Roti bakar']`",
            'Harga 13.000 sampai 18.000',
          ],
          [
            '`menu[(harga < 13000) | (harga > 20000)]`',
            "`['Latte', 'Teh tarik']`",
            'Termurah atau termahal',
          ],
          [
            '`menu[~(harga > 16000)]`',
            "`['Americano', 'Teh tarik', 'Teh lemon', 'Roti bakar']`",
            'Kebalikan dari bagian 2',
          ],
        ],
      ),
      p(
        'Setiap perbandingan dibungkus tanda kurung sendiri, dan ini wajib, bukan kerapian. Tanda `&` dan `|` dikerjakan Python lebih dulu daripada `>=` dan `<=`, sehingga tanpa kurung perhitungannya kacau, seperti diperlihatkan di bagian error. Tanda `~` membalik setiap nilai mask, benar menjadi salah dan sebaliknya.',
      ),

      h2('4. Memilih posisi, memberi label, dan mengurutkan'),
      code(
        'python',
        `
        harga[[0, 2, 6]]
        np.where(harga > 16000, "premium", "reguler")
        `,
        { caption: 'Dua baris dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        array([18000, 22000, 20000])
        array(['premium', 'reguler', 'premium', 'reguler', 'reguler', 'reguler',
               'premium'], dtype='<U7')
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Advanced indexing dengan list posisi mengambil elemen 0, 2, dan 6 sekaligus. `np.where` memberi label pada ketujuh menu tanpa `for`, padanan rumus `IF` yang disalin ke seluruh kolom di spreadsheet. Untuk mengurutkan dua array sejajar bersama-sama, pakai `argsort`.',
      ),
      code(
        'python',
        `
        urut = np.argsort(harga)
        urut, menu[urut[::-1]][:3]
        `,
      ),
      code(
        'text',
        `
        (array([3, 4, 1, 5, 0, 6, 2]),
         array(['Latte', 'Croissant', 'Kopi susu'], dtype='<U10'))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`argsort` tidak mengembalikan harga yang terurut, melainkan posisinya. Posisi 3, yaitu Teh tarik, paling murah, dan posisi 2, Latte, paling mahal. Slicing `[::-1]` membalik urutan itu menjadi dari termahal, lalu `[:3]` mengambil tiga teratas. Karena posisi yang sama dipakai untuk `menu`, nama dan harga tidak pernah tertukar.',
      ),

      h2('5. View, potongan yang masih terhubung'),
      code(
        'python',
        `
        potong = harga[0:3]
        potong[0] = 99999
        harga
        `,
      ),
      code('text', `array([99999, 15000, 22000, 12000, 13000, 16000, 20000])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Yang diubah `potong`, tetapi harga kopi susu di `harga` ikut menjadi 99999. Slicing array tidak menyalin isinya. Dokumentasi NumPy menyebut basic indexing selalu menghasilkan view, yaitu jendela ke memori yang sama. Bandingkan dengan list. Setelah `potong_list = harga_list[0:2]` lalu `potong_list[0] = 99999`, `harga_list` tetap `[18000, 15000, 22000]`, karena slicing list membuat salinan.',
      ),
      code(
        'python',
        `
        harga = np.array([18000, 15000, 22000, 12000, 13000, 16000, 20000])
        salinan = harga[0:3].copy()
        salinan[0] = 99999
        harga[:3], salinan
        `,
      ),
      code('text', `(array([18000, 15000, 22000]), array([99999, 15000, 22000]))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Dengan `.copy()`, potongan menjadi salinan terpisah dan array asli aman. Ini saudara dekat masalah dua nama untuk satu list di sub-bab 2.3, dan keduanya punya obat yang sama. Bab 4 membahas bagaimana pandas 3 dengan Copy-on-Write menangani masalah ini untuk tabel.',
      ),

      h2('Coba sendiri'),
      p('Dengan `harga` dan `menu` dari bagian 1, tebak hasil setiap baris berikut.'),
      table(
        ['Kode', 'Jawaban, keluaran asli kernel'],
        [
          ['`(harga > 16000).sum()`', '`np.int64(3)`'],
          ['`menu[(harga < 13000) | (harga > 20000)]`', 'Latte dan Teh tarik'],
          ['`harga[harga > 30000]`', '`array([], dtype=int64)`, array kosong'],
        ],
      ),
      p(
        'Baris terakhir tidak memunculkan error. Mask yang semuanya `False` menghasilkan array kosong, dan `harga[harga > 30000].size` bernilai 0. Ini perilaku yang benar, tetapi berarti filter dengan syarat yang salah ketik tidak akan memperingatkanmu. Biasakan memeriksa `size` hasil filter sebelum memakainya untuk menghitung rata-rata.',
      ),

      h2('Rangkuman'),
      ul(
        'Index dan slicing array sama dengan list dan teks.',
        'Perbandingan pada array menghasilkan boolean mask, dan `arr[mask]` mengambil elemen yang bernilai `True`.',
        'Gabungkan mask dengan `&`, `|`, dan `~`, dan bungkus setiap perbandingan dengan tanda kurung.',
        '`np.where` memberi nilai berdasarkan mask, dan `argsort` mengembalikan posisi urutan untuk mengurutkan array sejajar.',
        'Slicing array menghasilkan view yang terhubung dengan aslinya. Pakai `.copy()` untuk salinan terpisah.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin daftar menu premium untuk dicetak di papan menu baru, dengan label di setiap menu, dan tiga menu termahal di urutan teratas. Dimas menyusunnya dari potongan-potongan sub-bab ini.',
      ),
      steps(
        {
          title: 'Beri label',
          body: '`np.where(harga > 16000, "premium", "reguler")` menghasilkan label untuk ketujuh menu dalam satu baris.',
        },
        {
          title: 'Hitung yang premium',
          body: '`(harga > 16000).sum()` memberi 3, cukup untuk satu baris di papan menu.',
        },
        {
          title: 'Urutkan dari termahal',
          body: '`menu[np.argsort(harga)[::-1]][:3]` memberi Latte, Croissant, dan Kopi susu, tanpa nama dan harga tertukar.',
        },
        {
          title: 'Periksa batasnya',
          body: 'Roti bakar seharga 16.000 tepat di batas dan berlabel reguler, karena syaratnya lebih dari, bukan minimal. Bu Rina setuju batas itu memang disengaja.',
        },
      ),
      p(
        'Langkah keempat adalah pelajaran sub-bab 2.5 yang terbawa ke NumPy. Mask dengan `>` dan `>=` berbeda tepat di batasnya, dan keputusan itu milik pemilik usaha, bukan milik kode.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        ValueError: The truth value of an array with more than one element is ambiguous. Use a.any() or a.all()
        `,
        {
          caption:
            'Baris terakhir traceback asli, sama untuk `harga > 16000 and harga < 20000` dan untuk `harga >= 13000 & harga <= 18000`',
        },
      ),
      p(
        'Pesan ini muncul dari dua kesalahan berbeda. Yang pertama memakai `and`, kata yang hanya bisa menilai satu benar atau salah, padahal mask berisi tujuh. Kata ambiguous berarti Python tidak tahu apakah yang dimaksud semuanya benar atau salah satunya benar, dan menyarankan `any` atau `all`. Saran itu jarang tepat untuk menyaring. Yang benar adalah `&` dengan tanda kurung. Kesalahan kedua sudah memakai `&` tetapi tanpa kurung, sehingga `13000 & harga` dihitung lebih dulu dan seluruh ekspresinya berubah arti, lalu berakhir di pesan yang sama.',
      ),
      code(
        'text',
        `
        IndexError: index 10 is out of bounds for axis 0 with size 7
        `,
        { caption: 'Baris terakhir traceback asli dari harga[10]' },
      ),
      p(
        'Versi NumPy dari `IndexError` lebih informatif daripada versi list. Ia menyebut index yang diminta, 10, dan ukuran array, 7. Kata axis 0 berarti dimensi pertama, yang akan sangat penting di sub-bab 3.5.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`The truth value of an array ... is ambiguous`',
            '`and` atau `or` dipakai pada mask, atau `&` tanpa tanda kurung',
            'Pakai `&` dan `|`, bungkus setiap perbandingan dengan kurung',
          ],
          [
            '`index 10 is out of bounds for axis 0 with size 7`',
            'Index melewati ukuran array',
            'Index terakhir adalah ukuran dikurangi satu',
          ],
          [
            'Tidak ada error, array asli ikut berubah',
            'Slicing menghasilkan view',
            'Tambahkan `.copy()`',
          ],
          [
            'Tidak ada error, hasil filter kosong',
            'Tidak ada elemen yang memenuhi syarat',
            'Periksa `size` hasil filter dan syaratnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `and` di antara dua mask',
            'Begitu cara di sub-bab 2.5',
            'ValueError karena `and` hanya menilai satu nilai',
          ],
          [
            'Menulis `&` tanpa tanda kurung',
            'Seperti menulis rumus biasa',
            '`&` dikerjakan lebih dulu dan artinya berubah',
          ],
          [
            'Mengubah hasil slicing sebagai data baru',
            'Sama seperti slicing list',
            'Array asli ikut berubah',
          ],
          [
            'Memakai `np.sort` untuk harga lalu mencari namanya',
            'Harganya jadi terurut',
            'Nama menu tidak ikut terurut. Pakai `argsort`',
          ],
        ],
      ),
      p(
        'Baris ketiga paling berbahaya karena kesalahannya muncul jauh dari penyebabnya. Sel yang mengubah potongan tampak benar, dan kerusakan baru terlihat di sel lain yang memakai array asli. Bila sebuah angka berubah tanpa ada sel yang mengubahnya, curigai view.',
      ),
      callout(
        'tip',
        'Kurung dulu, baru gabungkan',
        'Saat menulis syarat gabungan, tulis setiap perbandingan dalam kurungnya sendiri lebih dulu, misalnya `(harga >= 13000)`, baru sambungkan dengan `&` atau `|`. Kebiasaan ini juga berlaku persis sama saat menyaring baris di pandas.',
      ),

      references(
        {
          label: 'Indexing on ndarrays',
          href: 'https://numpy.org/doc/stable/user/basics.indexing.html',
          source: 'NumPy',
          note: 'Basic indexing, boolean array indexing, dan fancy indexing',
        },
        {
          label: 'Copies and views',
          href: 'https://numpy.org/doc/stable/user/basics.copies.html',
          source: 'NumPy',
          note: 'Kenapa slicing menghasilkan view',
        },
        {
          label: 'numpy.where',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.where.html',
          source: 'NumPy',
        },
        {
          label: 'numpy.argsort',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.argsort.html',
          source: 'NumPy',
        },
      ),
    ],
  ),
  written(
    'operasi-dan-broadcasting',
    'Array Dua Dimensi, Operasi Vektor, dan Broadcasting',
    11,
    'Menyimpan penjualan seminggu tiga cabang sebagai array dua dimensi, menghitung omzet dengan harga yang berbeda per cabang tanpa perulangan, memahami aturan broadcasting, dan memperbaiki shape yang tidak cocok.',
    [
      p(
        'Kopi susu Kopi Pagi dijual dengan harga berbeda per cabang, 18.000 di Bandung, 17.000 di Bogor, dan 18.000 di Depok, sama dengan tabel harga cabang di jalur Spreadsheet. Bu Rina punya catatan jumlah gelas kopi susu terjual selama seminggu di ketiga cabang, dan ingin tahu omzet setiap hari di setiap cabang. Itu 21 perkalian, masing-masing dengan harga cabangnya sendiri.',
      ),
      p(
        'Di spreadsheet, ini satu rumus dengan referensi campuran yang disalin ke seluruh tabel. Di NumPy, ini satu baris perkalian, berkat aturan bernama broadcasting. Broadcasting adalah fitur yang paling kuat sekaligus paling sering membingungkan di NumPy, karena ia bisa bekerja diam-diam ke arah yang salah. Sub-bab ini membangunnya pelan-pelan dari array dua dimensi.',
      ),

      terms(
        {
          term: 'array dua dimensi',
          meaning:
            'Array berbentuk tabel, punya baris dan kolom. Shape `(7, 3)` berarti 7 baris dan 3 kolom. Di sub-bab ini setiap baris adalah satu hari, Senin sampai Minggu, dan setiap kolom satu cabang, Bandung, Bogor, Depok.',
        },
        {
          term: 'axis',
          meaning:
            'Nama untuk setiap dimensi array. Axis 0 adalah arah baris, turun dari atas ke bawah, dan axis 1 arah kolom, dari kiri ke kanan. Shape `(7, 3)` berarti axis 0 berukuran 7 dan axis 1 berukuran 3. Sub-bab 3.5 memakainya untuk merangkum.',
        },
        {
          term: 'broadcasting',
          meaning:
            'Aturan NumPy untuk menghitung dua array yang shape-nya berbeda, dengan cara merentangkan array yang lebih kecil supaya cocok, dibaca "brod-kas-ting". Dokumentasi NumPy menyebut dua dimensi cocok bila ukurannya sama, atau salah satunya bernilai 1, dibandingkan dari dimensi paling kanan.',
        },
        {
          term: 'reshape',
          meaning:
            'Method untuk mengubah shape array tanpa mengubah isinya, misalnya `faktor.reshape(7, 1)` mengubah tujuh angka sebaris menjadi tujuh baris berisi satu angka. Banyaknya elemen harus tetap sama.',
        },
        {
          term: 'np.newaxis',
          meaning:
            'Penanda untuk menambah satu dimensi berukuran 1 saat slicing, misalnya `faktor[:, np.newaxis]`. Hasilnya sama dengan `reshape(7, 1)`, dan keduanya sering dipakai untuk menyiapkan broadcasting per baris.',
        },
        {
          term: 'np.diff',
          meaning:
            'Fungsi yang menghitung selisih setiap elemen dengan elemen sebelumnya, sehingga hasilnya satu elemen lebih pendek. Berguna untuk melihat naik turun penjualan dari hari ke hari.',
        },
      ),

      h2('1. Array dua dimensi'),
      code('python', kodeGelas, {
        caption:
          'Dipakai di sub-bab ini dan 3.5. Baris Senin sampai Minggu, kolom Bandung, Bogor, Depok',
      }),
      p(
        'List berisi list dari sub-bab 2.3 diubah menjadi array dua dimensi. `gelas.shape` menghasilkan `(7, 3)`. Indexing dua dimensi ditulis dengan koma, baris dulu baru kolom.',
      ),
      table(
        ['Kode', 'Hasil asli kernel', 'Artinya'],
        [
          ['`gelas[0]`', '`array([42, 35, 28])`', 'Baris Senin, ketiga cabang'],
          ['`gelas[:, 1]`', '`array([35, 31, 40, 36, 47, 61, 55])`', 'Kolom Bogor, ketujuh hari'],
          ['`gelas[5, 2]`', '`np.int64(49)`', 'Sabtu, cabang Depok'],
        ],
      ),
      p(
        'Titik dua sendirian di `gelas[:, 1]` berarti semua baris. Jadi `[:, 1]` dibaca semua baris, kolom index 1. Pola ini akan terus dipakai untuk mengambil satu kolom dari tabel.',
      ),

      h2('2. Operasi dengan satu angka'),
      p(
        '`gelas + 1` menambah satu gelas di setiap sel, dan hasilnya tetap berbentuk `(7, 3)`, dari `[43, 36, 29]` di baris Senin sampai `[64, 56, 45]` di baris Minggu. Satu angka dianggap berlaku untuk seluruh array. Ini bentuk broadcasting yang paling sederhana, dan kamu sudah memakainya sejak `harga * 1.1` di sub-bab 3.1.',
      ),

      h2('3. Broadcasting per kolom, harga yang berbeda tiap cabang'),
      code(
        'text',
        `
        array([[ 756000,  595000,  504000],
               [ 684000,  527000,  540000],
               [ 810000,  680000,  594000],
               [ 738000,  612000,  522000],
               [ 936000,  799000,  684000],
               [1224000, 1037000,  882000],
               [1134000,  935000,  792000]])
        `,
        { caption: 'Isi `omzet = gelas * harga_cabang`, keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`gelas` berbentuk `(7, 3)` dan `harga_cabang` berbentuk `(3,)`. NumPy membandingkan shape dari kanan. Dimensi paling kanan keduanya sama-sama 3, jadi cocok. `harga_cabang` tidak punya dimensi baris, sehingga NumPy merentangkannya ke ketujuh baris. Hasilnya setiap kolom dikali harga cabangnya sendiri. Baris pertama, 42 kali 18000 sama dengan 756000 untuk Bandung, 35 kali 17000 sama dengan 595000 untuk Bogor, dan 28 kali 18000 sama dengan 504000 untuk Depok.',
      ),
      p(
        'Bayangkan stempel harga selebar tiga kolom yang dicap ke setiap baris tabel, dari Senin sampai Minggu. Perumpamaan ini berhenti di satu hal. Stempel sungguhan hanya bisa dicap di arah yang cocok dengan bentuknya, sedangkan NumPy tidak bertanya ke arah mana kamu bermaksud. Ia hanya mencocokkan ukuran dari kanan, dan bagian error memperlihatkan akibatnya.',
      ),

      h2('4. Broadcasting per baris, dan reshape'),
      p(
        'Bu Rina memberi diskon 10 persen di akhir pekan. Dimas membuat faktor untuk setiap hari, satu untuk Senin sampai Jumat dan 0,9 untuk Sabtu dan Minggu, lalu mencoba mengalikannya dengan `omzet`.',
      ),
      code(
        'python',
        `
        faktor = np.array([1, 1, 1, 1, 1, 0.9, 0.9])
        omzet * faktor
        `,
      ),
      code(
        'text',
        `
        ValueError: operands could not be broadcast together with shapes (7,3) (7,)
        `,
        { caption: 'Baris terakhir traceback asli dari kernel Jupyter' },
      ),
      p(
        'Faktornya per baris, tetapi NumPy mencocokkan dari kanan. Dimensi paling kanan `omzet` adalah 3, sedangkan `faktor` 7. Keduanya tidak sama dan tidak ada yang bernilai 1, sehingga NumPy menolak. Perbaikannya, ubah `faktor` menjadi satu kolom berisi tujuh baris.',
      ),
      code(
        'python',
        `
        faktor.reshape(7, 1).shape, faktor[:, np.newaxis].shape
        omzet_promo = omzet * faktor.reshape(7, 1)
        omzet_promo[4:]
        `,
        { caption: 'Baris pertama dan dua baris berikutnya dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        ((7, 1), (7, 1))
        array([[ 936000.,  799000.,  684000.],
               [1101600.,  933300.,  793800.],
               [1020600.,  841500.,  712800.]])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Sekarang shape-nya `(7, 3)` dan `(7, 1)`. Dari kanan, 3 dan 1 cocok karena salah satunya 1, lalu 7 dan 7 cocok karena sama. Faktor direntangkan ke ketiga kolom, sehingga setiap baris dikali faktornya sendiri. Jumat tetap utuh, sedangkan Sabtu dan Minggu turun 10 persen, misalnya Sabtu Bandung dari 1224000 menjadi 1101600. Hasilnya float karena faktornya pecahan.',
      ),

      h2('5. Perhitungan lain tanpa perulangan'),
      table(
        ['Kode', 'Hasil asli kernel', 'Artinya'],
        [
          [
            '`(omzet * 1.11).round().astype(int)[0]`',
            '`array([839160, 660450, 559440])`',
            'Omzet Senin termasuk PPN 11 persen, dibulatkan',
          ],
          [
            '`gelas[1] - gelas[0]`',
            '`array([-4, -4,  2])`',
            'Selisih Selasa dikurangi Senin per cabang',
          ],
          [
            '`np.diff(gelas[:, 0])`',
            '`array([-4,  7, -4, 11, 16, -5])`',
            'Naik turun harian cabang Bandung',
          ],
        ],
      ),
      p(
        'Baris pertama menggabungkan tiga langkah dari sub-bab 3.2, kali, bulatkan, lalu ubah ke int. `np.round` dipakai sebelum `astype(int)` supaya pecahan dibulatkan, bukan dipotong. Baris ketiga memperlihatkan Bandung naik paling tinggi dari Jumat ke Sabtu, 16 gelas, yaitu dari 52 menjadi 68, lalu turun 5 gelas dari Sabtu ke Minggu. Enam angka untuk tujuh hari, karena selisih selalu satu lebih sedikit.',
      ),

      h2('6. Membandingkan setiap hari dengan rata-rata cabangnya'),
      p(
        'Bu Rina ingin tahu hari mana yang di atas atau di bawah kebiasaan setiap cabang. Kebiasaan itu adalah rata-rata gelas per cabang, `gelas.mean(axis=0).round(1)`, yang menghasilkan `[49.9, 43.6, 35.9]`. Argumen `axis` dibahas tuntas di sub-bab 3.5. Untuk sekarang cukup tahu bahwa hasilnya tiga angka, satu per cabang, berbentuk `(3,)`.',
      ),
      code(
        'python',
        `
        (gelas - gelas.mean(axis=0)).round(1)
        `,
      ),
      code(
        'text',
        `
        array([[ -7.9,  -8.6,  -7.9],
               [-11.9, -12.6,  -5.9],
               [ -4.9,  -3.6,  -2.9],
               [ -8.9,  -7.6,  -6.9],
               [  2.1,   3.4,   2.1],
               [ 18.1,  17.4,  13.1],
               [ 13.1,  11.4,   8.1]])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Ini broadcasting yang sama dengan harga per cabang di bagian 3. Tabel `(7, 3)` dikurangi rata-rata `(3,)`, sehingga setiap kolom dikurangi rata-rata cabangnya sendiri. Angka positif berarti di atas kebiasaan, negatif di bawah. Polanya langsung terlihat, Senin sampai Kamis negatif di ketiga cabang, sedangkan Jumat sampai Minggu positif, dengan Sabtu tertinggi. `(gelas > gelas.mean(axis=0)).sum(axis=0)` menghitung banyaknya hari di atas rata-rata untuk setiap cabang, dan hasilnya `[3, 3, 3]`, yaitu tiga hari akhir pekan.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung omzet Senin ketiga cabang dan totalnya hanya dengan baris Senin. Tebak dulu shape hasilnya.',
      ),
      code(
        'python',
        `
        harga_cabang * gelas[0], (harga_cabang * gelas[0]).sum()
        `,
      ),
      code('text', `(array([756000, 595000, 504000]), np.int64(1855000))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Kedua array berbentuk `(3,)`, sehingga tidak ada yang perlu direntangkan. Hasilnya sama dengan baris pertama `omzet`, dan totalnya 1.855.000. Angka ini muncul lagi di sub-bab 3.5 sebagai omzet hari Senin.',
      ),

      h2('Rangkuman'),
      ul(
        'Array dua dimensi punya shape `(baris, kolom)`. `arr[i, j]` mengambil satu sel, `arr[:, j]` satu kolom.',
        'Broadcasting mencocokkan shape dari kanan. Dua dimensi cocok bila sama atau salah satunya 1.',
        'Array `(3,)` direntangkan ke setiap baris array `(7, 3)`, sehingga cocok untuk nilai per kolom.',
        'Untuk nilai per baris, ubah menjadi `(7, 1)` dengan `reshape(7, 1)` atau `[:, np.newaxis]`.',
        'Bulatkan dengan `round` sebelum `astype(int)`, dan pakai `np.diff` untuk selisih berurutan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Untuk menguji kode promonya dengan data yang lebih kecil, Dimas memotong tiga hari pertama dan memberi diskon untuk hari ketiga saja. Ia lupa reshape.',
      ),
      code(
        'python',
        `
        gelas3 = np.array([[42, 35, 28], [38, 31, 30], [45, 40, 33]])
        faktor_hari = np.array([1, 1, 0.9])
        gelas3 * faktor_hari
        `,
      ),
      code(
        'text',
        `
        array([[42. , 35. , 25.2],
               [38. , 31. , 27. ],
               [45. , 40. , 29.7]])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tidak ada error, karena data percobaannya kebetulan persegi, 3 hari dan 3 cabang. Dari kanan, 3 dan 3 cocok, sehingga faktor direntangkan per kolom, bukan per baris. Akibatnya diskon jatuh ke cabang Depok setiap hari, bukan ke hari Rabu di semua cabang. Lihat kolom terakhir, 28 menjadi 25.2, 30 menjadi 27.0, dan 33 menjadi 29.7.',
      ),
      p(
        'Dengan `gelas3 * faktor_hari.reshape(3, 1)`, hasilnya benar. Baris Senin dan Selasa utuh, dan baris Rabu menjadi `[40.5, 36. , 29.7]`. Dimas mengambil dua pelajaran. Pertama, data percobaan yang persegi menyembunyikan kesalahan arah broadcasting, jadi data percobaan sebaiknya punya jumlah baris dan kolom yang berbeda. Kedua, nilai per baris selalu ditulis sebagai kolom, `reshape(-1, 1)` atau `[:, np.newaxis]`, walau shape-nya kebetulan cocok tanpa itu.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        ValueError: operands could not be broadcast together with shapes (3,) (2,)
        `,
        {
          caption: 'Baris terakhir traceback asli dari `np.array([1, 2, 3]) + np.array([10, 20])`',
        },
      ),
      p(
        'Pesan broadcasting selalu menyebut kedua shape, dan itu petunjuk terbaiknya. Tulis kedua shape dan bandingkan dari kanan. Di sini 3 dan 2 tidak sama dan tidak ada yang 1, jadi tidak bisa dihitung. Biasanya ini tanda dua array yang seharusnya sejajar ternyata berbeda panjang, misalnya satu data hari kurang satu.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`could not be broadcast together with shapes (7,3) (7,)`',
            'Nilai per baris ditulis sebagai array satu dimensi',
            '`reshape(7, 1)` atau `[:, np.newaxis]`',
          ],
          [
            '`could not be broadcast together with shapes (3,) (2,)`',
            'Dua array yang seharusnya sejajar berbeda panjang',
            'Periksa kenapa satu data kurang',
          ],
          [
            'Tidak ada error, nilai per baris jatuh ke kolom',
            'Array persegi, broadcasting ke arah kolom',
            'Selalu reshape nilai per baris menjadi kolom',
          ],
          [
            'Angka pecahan kecil setelah `astype(int)`',
            '`astype` memotong, bukan membulatkan',
            '`round()` dulu, baru `astype(int)`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menguji kode dengan data persegi',
            'Data kecil lebih mudah dihitung',
            'Kesalahan arah broadcasting tidak terlihat',
          ],
          [
            'Mengira NumPy tahu maksud per baris',
            'Panjangnya sama dengan jumlah baris',
            'NumPy selalu mencocokkan dari kanan',
          ],
          [
            'Menulis `for` per baris untuk menerapkan faktor',
            'Pola Bab 2 yang sudah dikuasai',
            'Satu reshape cukup, dan lebih cepat',
          ],
          [
            'Menulis `gelas[5][2]`',
            'Cara mengambil dari list di dalam list',
            'Berhasil, tetapi `gelas[5, 2]` adalah bentuk NumPy yang lebih jelas',
          ],
        ],
      ),
      p(
        'Dua baris pertama adalah inti sub-bab ini. Broadcasting tidak memahami arti baris dan kolom, ia hanya mencocokkan angka ukuran. Bila hasil sebuah perhitungan terlihat wajar tetapi sedikit aneh, periksa shape setiap operand dan tanyakan ke arah mana nilainya direntangkan.',
      ),
      callout(
        'tip',
        'Tulis shape di komentar',
        'Saat menulis perhitungan dengan dua array berbeda bentuk, tulis shape-nya di komentar, misalnya `# omzet (7, 3) dikali faktor (7, 1)`. Kebiasaan kecil ini membuat kesalahan arah langsung terlihat saat dibaca ulang.',
      ),

      references(
        {
          label: 'Broadcasting',
          href: 'https://numpy.org/doc/stable/user/basics.broadcasting.html',
          source: 'NumPy',
          note: 'Aturan dua dimensi yang cocok, dibandingkan dari kanan',
        },
        {
          label: 'numpy.reshape',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.reshape.html',
          source: 'NumPy',
        },
        {
          label: 'numpy.diff',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.diff.html',
          source: 'NumPy',
        },
        {
          label: 'NumPy: the absolute basics for beginners',
          href: 'https://numpy.org/doc/stable/user/absolute_beginners.html',
          source: 'NumPy',
          note: 'Array dua dimensi dan indexing-nya',
        },
      ),
    ],
  ),

  written(
    'agregasi-dan-axis',
    'Agregasi dan Axis',
    10,
    'Merangkum array dua dimensi menjadi total, rata-rata, dan nilai terbesar per cabang atau per hari dengan argumen axis, menemukan posisi nilai terbesar dengan argmax, menghitung persentase, dan membandingkan rata-rata dengan median.',
    [
      p(
        'Dari tabel omzet sub-bab 3.4, Bu Rina punya tiga pertanyaan. Berapa omzet seminggu seluruhnya? Berapa omzet setiap cabang? Hari apa yang paling ramai? Ketiganya adalah rangkuman dari tabel yang sama, hanya ke arah yang berbeda. Total seluruhnya merangkum semua sel, total per cabang merangkum setiap kolom, dan total per hari merangkum setiap baris.',
      ),
      p(
        'Di NumPy, arah rangkuman ditentukan oleh satu argumen, `axis`. Argumen ini membingungkan hampir semua pemula, karena axis 0 justru menghasilkan angka per kolom. Sub-bab ini membongkar logikanya dengan data Kopi Pagi, lalu memakainya untuk laporan mingguan yang lengkap.',
      ),

      terms(
        {
          term: 'agregasi',
          meaning:
            'Merangkum banyak angka menjadi lebih sedikit angka, misalnya menjumlah, merata-rata, atau mencari yang terbesar. Kata serapan yang lazim di dunia data. Di pandas, istilah yang sama dipakai untuk `groupby` di kategori kedua.',
        },
        {
          term: 'axis=0 dan axis=1',
          meaning:
            'Arah rangkuman. `axis=0` merangkum sepanjang baris, dari atas ke bawah, sehingga setiap kolom menjadi satu angka. `axis=1` merangkum sepanjang kolom, dari kiri ke kanan, sehingga setiap baris menjadi satu angka. Dokumentasi `numpy.sum` menyebutnya axis along which a sum is performed, sumbu yang dilalui penjumlahan.',
        },
        {
          term: 'argmax',
          meaning:
            'Posisi nilai terbesar, bukan nilainya. Dibaca "arg-maks", singkatan argument of the maximum. Bila array dua dimensi dirangkum dengan `argmax(axis=0)`, hasilnya posisi baris terbesar untuk setiap kolom.',
        },
        {
          term: 'cumsum',
          meaning:
            'Jumlah berjalan, singkatan cumulative sum. Setiap elemen hasilnya adalah jumlah semua elemen sampai posisi itu, sehingga elemen terakhir sama dengan total.',
        },
        {
          term: 'median',
          meaning:
            'Nilai tengah setelah data diurutkan, sudah dikenal dari sub-bab 2.8. Median tidak terpengaruh satu dua nilai yang sangat besar, berbeda dengan rata-rata.',
        },
        {
          term: 'keepdims',
          meaning:
            'Argumen yang mempertahankan dimensi yang dirangkum sebagai dimensi berukuran 1. `sum(axis=1, keepdims=True)` pada array `(7, 3)` menghasilkan `(7, 1)`, bukan `(7,)`, sehingga hasilnya langsung siap dipakai untuk broadcasting per baris.',
        },
        {
          term: 'AxisError',
          meaning:
            'Error saat axis yang diminta tidak ada, misalnya `axis=2` pada array dua dimensi. Axis hanya bernomor 0 sampai banyaknya dimensi dikurangi satu.',
        },
      ),

      h2('1. Total seluruhnya, per cabang, dan per hari'),
      code('python', kodeGelas, { caption: 'Data yang sama dengan sub-bab 3.4' }),
      table(
        ['Kode', 'Hasil asli kernel', 'Artinya'],
        [
          ['`omzet.sum()`', '`np.int64(15985000)`', 'Omzet kopi susu seminggu, ketiga cabang'],
          [
            '`omzet.sum(axis=0)`',
            '`array([6282000, 5185000, 4518000])`',
            'Satu angka per kolom, yaitu per cabang',
          ],
          [
            '`omzet.sum(axis=1)`',
            '`array([1855000, 1751000, 2084000, 1872000, 2419000, 3143000, 2861000])`',
            'Satu angka per baris, yaitu per hari',
          ],
        ],
      ),
      p(
        'Cara mengingatnya, axis yang disebut adalah arah yang dilalui lalu dihilangkan. Shape `omzet` adalah `(7, 3)`. `axis=0` melalui ketujuh baris dan menghilangkan dimensi itu, sehingga yang tersisa `(3,)`, satu angka per cabang. `axis=1` melalui ketiga kolom, sehingga yang tersisa `(7,)`, satu angka per hari. Bayangkan melipat kertas tabel. Melipat ke bawah sepanjang baris menyisakan satu baris berisi total kolom. Perumpamaan lipatan ini hanya menolong untuk dua dimensi. Untuk array berdimensi lebih banyak, kembali ke aturan dimensi mana yang hilang dari shape.',
      ),
      p(
        'Angka pertama hasil per hari, 1855000, sama dengan total Senin di bagian Coba sendiri sub-bab 3.4. Mencocokkan satu angka seperti ini dengan hasil yang sudah kamu tahu adalah cara tercepat memastikan axis yang dipilih benar.',
      ),
      p(
        'Tabel berikut menerjemahkan pertanyaan sehari-hari menjadi axis, lengkap dengan panjang hasil yang harus kamu harapkan. Panjang itulah alat periksa paling cepat.',
      ),
      table(
        ['Pertanyaan tentang tabel 7 hari dan 3 cabang', 'Kode', 'Panjang hasil'],
        [
          ['Berapa total seluruhnya', '`omzet.sum()`', 'Satu angka'],
          ['Berapa total setiap cabang', '`omzet.sum(axis=0)`', '3, sebanyak cabang'],
          ['Berapa total setiap hari', '`omzet.sum(axis=1)`', '7, sebanyak hari'],
          [
            'Hari terbaik setiap cabang',
            '`omzet.argmax(axis=0)`',
            '3, satu posisi hari per cabang',
          ],
          [
            'Cabang terbaik setiap hari',
            '`omzet.argmax(axis=1)`',
            '7, satu posisi cabang per hari',
          ],
        ],
      ),

      h2('2. Di mana yang terbesar'),
      code(
        'python',
        `
        hari = np.array(["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"])
        cabang = np.array(["Bandung", "Bogor", "Depok"])
        per_hari = omzet.sum(axis=1)
        hari[per_hari.argmax()], per_hari.max()
        `,
      ),
      code('text', `(np.str_('Sabtu'), np.int64(3143000))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`argmax` memberi posisi hari terbesar, dan posisi itu dipakai untuk mengambil nama hari dari array sejajar, sama seperti pola `index` dan `max` di sub-bab 2.3. Sabtu adalah hari teramai dengan omzet 3.143.000. Pertanyaan yang sama untuk setiap cabang juga satu baris.',
      ),
      code(
        'python',
        `
        omzet.max(axis=0), omzet.argmax(axis=0)
        hari[omzet.argmax(axis=0)]
        `,
        { caption: 'Dua baris dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        (array([1224000, 1037000,  882000]), array([5, 5, 5]))
        array(['Sabtu', 'Sabtu', 'Sabtu'], dtype='<U6')
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Di ketiga cabang, hari terbaiknya sama-sama Sabtu, posisi 5. Hasil `argmax(axis=0)` berupa array posisi, dan array posisi itu langsung dipakai sebagai advanced indexing pada `hari`, sehingga nama harinya keluar sekaligus.',
      ),

      h2('3. Persentase dan keepdims'),
      code(
        'python',
        `
        per_cabang = omzet.sum(axis=0)
        np.round(per_cabang / per_cabang.sum() * 100, 1)
        `,
      ),
      code('text', `array([39.3, 32.4, 28.3])`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Bandung menyumbang 39,3 persen omzet kopi susu seminggu, Bogor 32,4 persen, dan Depok 28,3 persen. Untuk pertanyaan lain, berapa porsi setiap cabang di setiap hari, total per hari harus dibagikan ke setiap baris. Ini broadcasting per baris dari sub-bab 3.4, dan `keepdims=True` menyiapkannya.',
      ),
      code(
        'python',
        `
        (omzet / omzet.sum(axis=1, keepdims=True) * 100).round(1)[5]
        `,
      ),
      code('text', `array([38.9, 33. , 28.1])`, {
        caption: 'Keluaran asli dari kernel Jupyter, baris Sabtu',
      }),
      p(
        '`omzet.sum(axis=1, keepdims=True)` berbentuk `(7, 1)`, bukan `(7,)`, sehingga setiap baris dibagi total harinya sendiri. Di hari Sabtu, porsinya 38,9, 33,0, dan 28,1 persen, dan ketiganya berjumlah 100. Bila `keepdims` dilupakan, hasilnya error broadcasting yang sama dengan sub-bab 3.4, seperti diperlihatkan di bagian error.',
      ),

      h2('4. Jumlah berjalan, rata-rata, dan median'),
      code(
        'python',
        `
        per_hari.cumsum()
        np.median(per_hari), per_hari.mean()
        `,
        { caption: 'Dua baris dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        array([ 1855000,  3606000,  5690000,  7562000,  9981000, 13124000,
               15985000])
        (np.float64(2084000.0), np.float64(2283571.4285714286))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Jumlah berjalan memperlihatkan kapan omzet seminggu terkumpul. Sampai Jumat baru 9.981.000, lalu akhir pekan menambah 6.004.000 dalam dua hari, lebih banyak dari gabungan Senin sampai Rabu. Elemen terakhirnya 15.985.000, sama dengan `omzet.sum()`. Rata-rata harian 2.283.571, sedangkan mediannya 2.084.000. Rata-rata lebih tinggi karena Sabtu dan Minggu menariknya ke atas. Untuk menjawab berapa omzet hari biasa, median lebih jujur. Untuk merencanakan target mingguan, rata-rata lebih tepat, karena dikali tujuh ia kembali menjadi total seminggu.',
      ),

      h2('5. Rangkuman lain, min, std, any, dan all'),
      code(
        'python',
        `
        omzet.min(axis=0), omzet.std(axis=0).round()
        (gelas > 60).any(axis=0), (gelas >= 30).all(axis=0)
        (gelas >= 30).all(axis=1)
        `,
        { caption: 'Tiga baris dijalankan di tiga sel terpisah' },
      ),
      code(
        'text',
        `
        (array([684000, 527000, 504000]), array([193729., 175698., 135190.]))
        (array([ True,  True, False]), array([ True,  True, False]))
        array([False,  True,  True, False,  True,  True,  True])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`min` memberi omzet terendah setiap cabang. `std`, singkatan standard deviation, mengukur seberapa jauh omzet harian menyebar dari rata-ratanya. Angka Bandung paling besar, artinya omzet hariannya paling naik turun. Pengertian lengkap standard deviation dibahas di bab statistika kategori kedua. Untuk sekarang, cukup baca sebagai ukuran seberapa tidak rata.',
      ),
      p(
        '`any` dan `all` merangkum mask. `(gelas > 60).any(axis=0)` menjawab apakah setiap cabang pernah menjual lebih dari 60 gelas sehari, dan hanya Depok yang tidak. `(gelas >= 30).all(axis=0)` menjawab apakah setiap cabang selalu menjual minimal 30 gelas, dan lagi-lagi Depok tidak, karena Senin 28 dan Kamis 29. Dengan `axis=1`, pertanyaannya berbalik menjadi per hari. Senin dan Kamis bernilai salah, karena di hari itu ada cabang yang menjual di bawah 30 gelas.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung total gelas per cabang, lalu total semua gelas dengan dua cara. Tebak dulu apakah kedua total sama.',
      ),
      code(
        'python',
        `
        gelas.sum(axis=0), gelas.sum(axis=0).sum(), gelas.sum()
        `,
      ),
      code('text', `(array([349, 305, 251]), np.int64(905), np.int64(905))`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Bandung menjual 349 gelas, Bogor 305, dan Depok 251, dan totalnya 905 dengan cara mana pun. Merangkum per kolom lalu menjumlah hasilnya selalu sama dengan menjumlah seluruh sel. Bila kedua cara memberi angka berbeda, ada sesuatu yang salah, misalnya NaN dari sub-bab 3.6.',
      ),

      h2('Rangkuman'),
      ul(
        'Tanpa axis, `sum`, `mean`, dan `max` merangkum seluruh array menjadi satu angka.',
        '`axis=0` menghilangkan dimensi baris, sehingga hasilnya satu angka per kolom. `axis=1` menghasilkan satu angka per baris.',
        '`argmax` memberi posisi nilai terbesar, yang bisa dipakai untuk mengambil nama dari array sejajar.',
        '`keepdims=True` mempertahankan dimensi berukuran 1 sehingga hasil rangkuman siap untuk broadcasting.',
        'Rata-rata terpengaruh hari yang sangat ramai, median tidak. Pilih sesuai pertanyaannya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Setiap Senin pagi Bu Rina meminta laporan minggu lalu dalam lima angka. Dimas menyusunnya dalam satu sel yang dijalankan ulang setiap minggu dengan data baru.',
      ),
      table(
        ['Pertanyaan Bu Rina', 'Kode', 'Jawaban minggu ini'],
        [
          ['Omzet kopi susu seminggu', '`omzet.sum()`', '15.985.000'],
          [
            'Cabang terbesar dan porsinya',
            '`cabang[per_cabang.argmax()]` dan persentase bagian 3',
            'Bandung, 39,3 persen',
          ],
          ['Hari teramai', '`hari[per_hari.argmax()]`', 'Sabtu, 3.143.000'],
          ['Omzet hari biasa', '`np.median(per_hari)`', '2.084.000'],
          ['Gelas terjual', '`gelas.sum()`', '905'],
        ],
        'Angka dari keluaran asli kernel Jupyter di sub-bab ini',
      ),
      p(
        'Kelima angka itu berasal dari satu array dan satu kosakata, `sum`, `argmax`, `median`, dan `axis`. Dimas menambahkan satu baris pemeriksaan di akhir, `assert gelas.sum(axis=0).sum() == gelas.sum()`, memakai `assert` dari sub-bab 2.7. Baris itu memastikan rangkuman per cabang dan total seluruhnya tidak pernah saling bertentangan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        AxisError: axis 2 is out of bounds for array of dimension 2
        ValueError: operands could not be broadcast together with shapes (7,3) (7,)
        `,
        {
          caption:
            'Baris terakhir traceback asli dari `omzet.sum(axis=2)` dan `omzet / omzet.sum(axis=1)`',
        },
      ),
      p(
        'Pesan pertama berarti array dua dimensi hanya punya axis 0 dan 1. Pesan kedua muncul saat membagi tabel dengan total per hari tanpa `keepdims=True`. Total per hari berbentuk `(7,)`, dan NumPy mencocokkannya dengan kolom, bukan baris, sesuai aturan sub-bab 3.4. Tambahkan `keepdims=True`, atau reshape totalnya menjadi `(7, 1)`.',
      ),
      p(
        'Kesalahan axis yang paling sering justru tidak memunculkan error. Bila Dimas ingin total per cabang tetapi menulis `axis=1`, hasilnya array tujuh angka, bukan tiga, dan tidak ada yang protes. Yang menangkapnya hanyalah kebiasaan memeriksa panjang hasil. Total per cabang harus berisi tiga angka, karena cabangnya tiga.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`axis 2 is out of bounds for array of dimension 2`',
            'Axis melebihi banyaknya dimensi',
            'Pakai 0 atau 1 untuk array dua dimensi',
          ],
          [
            '`could not be broadcast together with shapes (7,3) (7,)`',
            'Membagi dengan total per baris tanpa keepdims',
            '`keepdims=True` atau `reshape(7, 1)`',
          ],
          [
            'Tidak ada error, hasil per cabang berisi tujuh angka',
            'Axis tertukar',
            'Periksa panjang hasil terhadap banyaknya cabang',
          ],
          [
            'Tidak ada error, persentase per baris tidak berjumlah 100',
            'Pembagi diambil dari arah yang salah',
            'Jumlahkan hasil per baris untuk memeriksa',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira `axis=0` artinya per baris',
            'Nol adalah baris pertama',
            'Axis 0 dilalui lalu hilang, hasilnya per kolom',
          ],
          [
            'Memakai rata-rata untuk omzet hari biasa',
            'Rata-rata adalah ukuran yang paling dikenal',
            'Akhir pekan menariknya ke atas. Median lebih mewakili',
          ],
          [
            'Memakai `max` saat butuh nama harinya',
            '`max` sudah menjawab berapa',
            'Untuk menjawab kapan, pakai `argmax`',
          ],
          [
            'Tidak memeriksa panjang hasil rangkuman',
            'Angkanya terlihat wajar',
            'Axis yang tertukar tetap menghasilkan angka',
          ],
        ],
      ),
      p(
        'Baris pertama berasal dari intuisi yang masuk akal tetapi keliru. Ingat satu kalimat saja, axis yang disebut adalah yang hilang. Setelah itu, periksa shape hasilnya.',
      ),
      callout(
        'tip',
        'Cocokkan dengan satu angka yang sudah diketahui',
        'Sebelum mempercayai rangkuman baru, cocokkan satu elemennya dengan angka yang kamu hitung dengan cara lain. Omzet Senin dari baris pertama, 1.855.000, cukup untuk memastikan `axis=1` memang menghasilkan per hari.',
      ),

      references(
        {
          label: 'numpy.sum',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.sum.html',
          source: 'NumPy',
          note: 'Arti argumen axis dan keepdims',
        },
        {
          label: 'numpy.argmax',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.argmax.html',
          source: 'NumPy',
        },
        {
          label: 'numpy.cumsum',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.cumsum.html',
          source: 'NumPy',
        },
        {
          label: 'numpy.median',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.median.html',
          source: 'NumPy',
        },
      ),
    ],
  ),

  written(
    'nan-dan-angka-acak',
    'NaN dan Angka Acak yang Bisa Diulang',
    10,
    'Mencatat data yang hilang dengan NaN, kenapa satu NaN membuat total menjadi NaN, cara menghitung tanpa NaN, kenapa NaN tidak sama dengan dirinya sendiri, lalu membuat angka acak yang sama setiap kali dengan seed.',
    [
      p(
        'Rabu lalu mesin kasir Kopi Pagi Bogor mati seharian, dan jumlah gelas kopi susu hari itu tidak tercatat. Dimas harus mengisi sesuatu di sel Rabu. Mengisi 0 berarti mengatakan tidak ada satu gelas pun terjual, dan itu bohong. Mengosongkannya tidak mungkin, karena array harus berisi angka di setiap posisi.',
      ),
      p(
        'NumPy menyediakan nilai khusus untuk keadaan ini, NaN, yang berarti bukan angka. NaN adalah cara jujur menulis tidak diketahui, dan pandas memakainya untuk setiap sel kosong di tabel. Sub-bab ini membahas cara NaN menular ke setiap hitungan, cara menghitung tanpanya, dan satu sifat NaN yang membuat pemeriksaan biasa diam-diam gagal. Bagian kedua membahas angka acak, alat untuk membuat data latihan yang bisa diulang persis.',
      ),

      terms(
        {
          term: 'NaN',
          meaning:
            'Singkatan Not a Number, artinya bukan angka, dibaca "nan" atau per huruf. Ditulis `np.nan` di kode. Ia nilai float khusus, sehingga array yang berisi NaN selalu berdtype float. Di data science, NaN dipakai untuk menandai data yang hilang atau tidak diketahui.',
        },
        {
          term: 'np.isnan',
          meaning:
            'Fungsi yang memeriksa setiap elemen apakah NaN, dan mengembalikan boolean mask. Dokumentasinya menyebut fungsi ini menguji NaN elemen demi elemen. Inilah satu-satunya cara yang benar untuk mencari NaN, karena perbandingan biasa tidak bisa.',
        },
        {
          term: 'nansum dan nanmean',
          meaning:
            'Versi `sum` dan `mean` yang melewati NaN, sehingga hasilnya dihitung dari data yang ada saja. Ada juga `nanmax`, `nanmin`, dan `nanargmax`. Awalan nan pada nama fungsi NumPy berarti mengabaikan NaN.',
        },
        {
          term: 'random number generator',
          meaning:
            'Pembuat angka acak, disingkat RNG. Angka acak di komputer sebenarnya dihasilkan rumus yang sangat panjang, sehingga terlihat acak tetapi bisa diulang bila titik awalnya sama. Di NumPy dibuat dengan `np.random.default_rng`.',
        },
        {
          term: 'seed',
          meaning:
            'Titik awal pembuat angka acak, berupa bilangan bulat. Seed yang sama menghasilkan urutan angka yang sama. Dokumentasi NumPy menyarankan seed berupa bilangan besar dan unik. Materi ini memakai 2026 supaya mudah dibaca dan diketik ulang.',
        },
        {
          term: 'reproducible',
          meaning:
            'Bisa diulang dengan hasil yang sama, dibaca "ri-pro-dyu-si-bel". Notebook yang memakai angka acak dengan seed tetap bersifat reproducible. Kebijakan kompatibilitas NumPy menjamin urutan yang sama untuk seed, urutan panggilan, dan build NumPy yang sama.',
        },
      ),

      h2('1. NaN menular'),
      code(
        'python',
        `
        import numpy as np
        gelas_bogor = np.array([35, 31, np.nan, 36, 47, 61, 55])
        gelas_bogor
        gelas_bogor.sum(), gelas_bogor.mean()
        `,
        { caption: 'Dua baris terakhir dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        array([35., 31., nan, 36., 47., 61., 55.])
        (np.float64(nan), np.float64(nan))
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        "Semua angka berubah menjadi float, ditandai titik di belakangnya, karena NaN hanya ada di jenis float. `gelas_bogor.dtype` menghasilkan `dtype('float64')`. Lalu jumlah dan rata-ratanya sama-sama NaN. Satu nilai yang tidak diketahui membuat total tidak diketahui. Ini bukan kesalahan, melainkan kejujuran. NumPy menolak berpura-pura tahu total seminggu bila satu harinya tidak tercatat.",
      ),

      h2('2. Menghitung dari data yang ada'),
      code(
        'python',
        `
        np.nansum(gelas_bogor), np.nanmean(gelas_bogor)
        np.isnan(gelas_bogor)
        gelas_bogor[~np.isnan(gelas_bogor)]
        `,
        { caption: 'Tiga baris dijalankan di tiga sel terpisah' },
      ),
      code(
        'text',
        `
        (np.float64(265.0), np.float64(44.166666666666664))
        array([False, False,  True, False, False, False, False])
        array([35., 31., 36., 47., 61., 55.])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`nansum` menjumlah enam hari yang tercatat, 265 gelas, dan `nanmean` merata-ratanya, sekitar 44,2 gelas per hari. `isnan` menghasilkan mask yang hanya bernilai benar di posisi Rabu, dan `np.isnan(gelas_bogor).sum()` menghitung banyaknya data hilang, yaitu 1. Mask yang dibalik dengan `~` membuang NaN, sehingga tersisa enam angka.',
      ),
      p(
        'Hati-hati membaca angka 265. Itu bukan jumlah gelas seminggu di Bogor, melainkan jumlah gelas enam hari. Bila Dimas melaporkannya sebagai total seminggu, laporannya salah walau kodenya benar. Setiap kali memakai fungsi berawalan nan, sebutkan dalam laporan berapa data yang dilewati.',
      ),

      h2('3. NaN tidak sama dengan dirinya sendiri'),
      code(
        'python',
        `
        np.nan == np.nan
        gelas_bogor == np.nan
        `,
        { caption: 'Dua baris dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        False
        array([False, False, False, False, False, False, False])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Sifat ini terasa aneh tetapi disengaja. Dua nilai yang tidak diketahui belum tentu sama, sehingga perbandingan sama dengan pada NaN selalu salah, bahkan dengan dirinya sendiri. Akibatnya `gelas_bogor == np.nan` menghasilkan mask yang semuanya salah, dan bila dijumlah memberi 0, seolah tidak ada data hilang. Pakai selalu `np.isnan`.',
      ),

      h2('4. Angka acak yang bisa diulang'),
      code(
        'python',
        `
        rng = np.random.default_rng(2026)
        rng.integers(25, 70, size=7)
        rng.integers(25, 70, size=7)
        `,
        { caption: 'Dua baris integers dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        array([63, 33, 26, 53, 41, 46, 28])
        array([41, 53, 40, 62, 60, 56, 65])
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`default_rng(2026)` membuat pembuat angka acak dengan seed 2026, dan `integers(25, 70, size=7)` membuat tujuh bilangan bulat dari 25 sampai sebelum 70, seperti jumlah gelas harian. Panggilan kedua memberi angka berbeda, karena pembuatnya melanjutkan urutannya. Bila `rng = np.random.default_rng(2026)` dijalankan ulang lalu `integers` dipanggil lagi, hasilnya kembali `[63, 33, 26, 53, 41, 46, 28]`, persis sama.',
      ),
      table(
        ['Kode, setelah default_rng(2026) yang baru', 'Hasil asli kernel'],
        [
          [
            '`rng.normal(loc=40, scale=8, size=5).round(1)`',
            '`array([33.7, 41.9, 24.8, 51.2, 45.1])`',
          ],
          [
            '`rng.choice(["Kopi susu", "Latte", "Teh tarik"], size=10, p=[0.5, 0.3, 0.2])`',
            'Kopi susu 6 kali, Latte 3 kali, Teh tarik 1 kali',
          ],
        ],
      ),
      p(
        '`normal` membuat angka yang berkumpul di sekitar 40 dengan sebaran 8, bentuk yang dibahas di bab statistika kategori kedua. `choice` memilih menu dengan peluang tertentu, 50 persen kopi susu, 30 persen latte, dan 20 persen teh tarik. Hitungannya diambil dengan `np.unique(pilihan, return_counts=True)`. Dengan hanya 10 pilihan, hasilnya tidak persis 5, 3, dan 2, dan itulah sifat acak.',
      ),

      h2('5. Dua cara lama dan baru'),
      p(
        'Tutorial lama di internet sering memakai `np.random.seed(2026)` lalu `np.random.randint(25, 70, size=7)`. Dijalankan di kernel yang sama, cara ini menghasilkan `array([26, 31, 51, 38, 38, 54, 53])`, berbeda total dari cara baru walau seed-nya sama-sama 2026. Keduanya memakai pembuat angka yang berbeda. Dokumentasi NumPy menyebut fungsi lama itu tidak dijadwalkan dihapus, tetapi menyarankan beralih ke `Generator` yang dibuat `default_rng`. Jalur ini selalu memakai cara baru, jadi jangan mencampurnya dengan contoh dari tutorial lama.',
      ),

      h2('6. Mengisi NaN dengan sadar'),
      p(
        'Kadang laporan butuh angka untuk setiap hari, termasuk Rabu yang hilang. Mengisinya adalah keputusan, bukan kebiasaan, dan pilihannya menghasilkan angka yang berbeda. `np.where` dari sub-bab 3.3 dipakai untuk mengganti NaN saja dan membiarkan nilai lain.',
      ),
      code(
        'python',
        `
        isi_rata = np.where(np.isnan(gelas_bogor), np.nanmean(gelas_bogor), gelas_bogor)
        isi_median = np.where(np.isnan(gelas_bogor), np.nanmedian(gelas_bogor), gelas_bogor)
        isi_nol = np.where(np.isnan(gelas_bogor), 0, gelas_bogor)
        `,
      ),
      table(
        ['Cara mengisi Rabu', 'Nilai Rabu', 'Total seminggu', 'Rata-rata harian'],
        [
          ['Rata-rata hari lain', '44,2', '309,17', '44,17'],
          ['Median hari lain', '41,5', '306,5', 'tidak dihitung'],
          ['Nol', '0', '265', '37,86'],
          ['Tidak diisi, `nanmean`', 'NaN', 'tidak diketahui', '44,17'],
        ],
        'Keluaran asli dari kernel Jupyter. Nilai dibulatkan untuk tabel',
      ),
      p(
        '`np.where` dari sub-bab 3.3 memasang pengganti hanya di posisi yang NaN, dan `np.nanmedian` adalah median yang melewati NaN, pasangan `nanmean`. Mengisi dengan nol menurunkan rata-rata harian dari 44,17 menjadi 37,86, padahal tidak ada satu gelas pun yang benar-benar hilang dari penjualan, yang hilang hanya catatannya. Mengisi dengan rata-rata atau median menghasilkan total seminggu yang masuk akal, tetapi angka Rabu itu tebakan, bukan catatan. Tidak ada pilihan yang selalu benar. Yang selalu benar adalah menuliskan pilihannya di laporan, misalnya Rabu diisi median enam hari lain karena mesin kasir mati.',
      ),

      h2('Coba sendiri'),
      p(
        'Jalankan sel berikut dua kali, masing-masing setelah Restart Kernel. Tebak apakah hasilnya sama.',
      ),
      code(
        'python',
        `
        rng = np.random.default_rng(2026)
        simulasi = rng.integers(25, 70, size=(7, 3))
        simulasi.sum(axis=0)
        `,
      ),
      code('text', `array([301, 343, 328])`, {
        caption: 'Keluaran asli dari kernel Jupyter, NumPy 2.5.4',
      }),
      p(
        'Hasilnya sama setiap kali, karena seed dan urutan panggilannya sama. Argumen `size=(7, 3)` membuat array dua dimensi seperti `gelas` di sub-bab 3.4, dan `sum(axis=0)` merangkumnya per cabang. Bila kamu memakai versi NumPy lain, angkanya bisa berbeda, karena kebijakan kompatibilitas NumPy hanya menjamin hasil yang sama untuk build yang sama.',
      ),

      h2('Rangkuman'),
      ul(
        'NaN menandai data yang tidak diketahui. Array berisi NaN selalu float.',
        'Satu NaN membuat `sum` dan `mean` menjadi NaN. `nansum` dan `nanmean` menghitung dari data yang ada.',
        'NaN tidak sama dengan apa pun, termasuk dirinya. Cari dengan `np.isnan`, bukan `== np.nan`.',
        '`np.random.default_rng(seed)` membuat angka acak yang bisa diulang. Seed sama, urutan panggilan sama, hasil sama.',
        'Jangan mencampur `np.random.seed` dari tutorial lama dengan `default_rng`. Hasilnya berbeda walau seed-nya sama.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebelum data penjualan bulan depan tersedia, Bu Rina ingin laporan mingguan Dimas dari sub-bab 3.5 sudah siap. Dimas membuat data latihan dengan `default_rng(2026)` berbentuk `(7, 3)`, lalu menjalankan seluruh kode laporannya di atas data itu. Karena seed-nya tetap, setiap kali notebook dijalankan ulang, laporan latihan memberi angka yang sama, dan perubahan angka berarti perubahan kode, bukan perubahan data.',
      ),
      p(
        'Ia juga menyisipkan satu NaN ke data latihan untuk menguji bagaimana laporannya bereaksi pada hari yang hilang. Total yang memakai `sum` menjadi NaN, dan itu memberi tahu Dimas bahwa laporannya harus memutuskan sesuatu. Ia memilih menampilkan total dengan `nansum` beserta catatan berapa hari yang hilang, bukan diam-diam mengganti NaN dengan 0. Keputusan seperti ini, apa yang dilakukan pada data yang hilang, adalah pokok bahasan bab membersihkan data di kategori kedua.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        ValueError: cannot convert float NaN to integer
        `,
        {
          caption:
            'Baris terakhir traceback asli dari `utuh = np.array([35, 31, 36])` lalu `utuh[1] = np.nan`',
        },
      ),
      p(
        'Array `utuh` berdtype int64, dan bilangan bulat tidak punya tempat untuk NaN. NumPy menolak memasukkannya. Perbaikannya, buat array sebagai float sejak awal, misalnya `astype(float)` lebih dulu. Inilah alasan kolom angka di pandas sering berubah menjadi float begitu ada satu sel kosong, hal yang akan kamu temui di Bab 4.',
      ),
      p(
        'Masalah yang lebih sering justru tanpa error. `gelas_bogor.max()` menghasilkan `np.float64(nan)`, sedangkan `np.nanmax(gelas_bogor), np.nanargmax(gelas_bogor)` menghasilkan `(np.float64(61.0), np.int64(5))`, yaitu 61 gelas di hari Sabtu. Fungsi biasa diam-diam memberi NaN, dan NaN itu menular ke setiap hitungan berikutnya sampai ke laporan.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`cannot convert float NaN to integer`',
            'NaN dimasukkan ke array bilangan bulat',
            'Ubah array menjadi float dulu',
          ],
          [
            'Tidak ada error, total dan rata-rata NaN',
            'Ada data hilang di array',
            'Periksa dengan `np.isnan(...).sum()`, lalu putuskan memakai fungsi nan',
          ],
          [
            'Tidak ada error, `== np.nan` menghitung 0 data hilang',
            'NaN tidak sama dengan apa pun',
            'Pakai `np.isnan`',
          ],
          [
            'Tidak ada error, angka acak berbeda dari materi',
            'Tanpa seed, `np.random.seed` lama, atau versi NumPy lain',
            'Pakai `default_rng(2026)` di NumPy 2.5.4',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengisi data yang hilang dengan 0',
            'Array harus berisi angka',
            'Rata-rata turun, seolah tidak ada yang terjual hari itu',
          ],
          [
            'Langsung memakai `nansum` tanpa melapor',
            'Hasilnya tidak NaN lagi',
            'Total enam hari dibaca sebagai total seminggu',
          ],
          [
            'Mencari NaN dengan `== np.nan`',
            'Begitu cara mencari nilai lain',
            'Selalu salah, hasilnya nol data hilang',
          ],
          [
            'Membuat data latihan tanpa seed',
            'Data acak memang seharusnya berubah',
            'Hasil notebook berubah setiap dijalankan, sehingga perubahan kode tidak bisa dibedakan dari perubahan data',
          ],
        ],
      ),
      p(
        'Baris pertama paling merugikan, karena 0 adalah angka yang sah dan tidak pernah memicu peringatan apa pun. Rata-rata gelas Bogor dengan Rabu diisi 0 akan lebih rendah daripada kenyataannya, dan keputusan stok yang diambil dari angka itu ikut salah.',
      ),
      callout(
        'tip',
        'Hitung yang hilang sebelum menghitung yang ada',
        'Sebelum merangkum data apa pun, jalankan `np.isnan(data).sum()`. Bila hasilnya bukan 0, putuskan dulu apa yang dilakukan pada data yang hilang, dan tulis keputusan itu di laporan.',
      ),

      references(
        {
          label: 'numpy.isnan',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.isnan.html',
          source: 'NumPy',
        },
        {
          label: 'numpy.nansum',
          href: 'https://numpy.org/doc/stable/reference/generated/numpy.nansum.html',
          source: 'NumPy',
        },
        {
          label: 'Random sampling',
          href: 'https://numpy.org/doc/stable/reference/random/index.html',
          source: 'NumPy',
          note: 'default_rng, saran seed, dan anjuran beralih dari fungsi lama',
        },
        {
          label: 'Random Generator',
          href: 'https://numpy.org/doc/stable/reference/random/generator.html',
          source: 'NumPy',
          note: 'integers, normal, dan choice',
        },
        {
          label: 'Compatibility policy',
          href: 'https://numpy.org/doc/stable/reference/random/compatibility.html',
          source: 'NumPy',
          note: 'Kapan seed yang sama menjamin angka yang sama',
        },
      ),
    ],
  ),
];
