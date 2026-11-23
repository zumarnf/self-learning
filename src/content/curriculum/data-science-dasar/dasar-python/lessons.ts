import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python untuk Data — Chapter 2, eight lessons.
 *
 * The Python a data analyst actually needs before pandas: numbers and the float surprises that
 * matter for money, text and f-strings, lists, dicts, conditions, loops and comprehensions,
 * functions, and modules. Every example uses Kopi Pagi's menu, prices, and the member discount
 * tiers from the Spreadsheet track (0, 5, 10, and 15 percent at 50000, 100000, and 200000).
 *
 * Every output was produced by a real Jupyter kernel (Python 3.14.10, IPython 9.18.1) through
 * plans/jalur-data-science/alat/jalankan.py, cases kasus/d2-*.py, outputs keluaran/d2-*.txt.
 */
export const lessons: LessonDraft[] = [
  written(
    'angka-dan-operasi',
    'Angka, Variabel, dan Operasi Hitung',
    11,
    'Menyimpan nilai dengan nama, dua jenis angka di Python, operator hitung termasuk pembagian bulat dan sisa bagi, pecahan yang tidak selalu tepat, dan aturan pembulatan yang berbeda dari kebiasaan sekolah.',
    [
      p(
        'Hari ini Kopi Pagi cabang Bandung mendapat untung 205.000 rupiah, dan Bu Rina ingin membaginya rata sebagai bonus untuk tiga karyawan. Kalkulator menjawab 68.333,333 dan seterusnya. Masalahnya, rupiah tidak punya sen. Berapa yang benar-benar dibayarkan ke tiap orang, dan berapa rupiah yang tersisa?',
      ),
      p(
        'Pertanyaan sederhana ini memperlihatkan dua hal yang akan terus muncul di data science. Pertama, komputer menyimpan angka bulat dan angka pecahan dengan cara berbeda. Kedua, operasi yang tampak sama, yaitu membagi, punya beberapa bentuk dengan hasil berbeda. Sub-bab ini membahas keduanya, mulai dari cara memberi nama pada sebuah nilai.',
      ),

      terms(
        {
          term: 'variable (variabel)',
          meaning:
            'Nama yang ditempelkan pada sebuah nilai supaya bisa dipakai lagi, misalnya `harga = 18000`. Setelah baris itu dijalankan, menulis `harga` sama dengan menulis 18000. Tanda sama dengan di sini artinya simpan ke nama ini, bukan sama dengan seperti di matematika. Untuk membandingkan dua nilai, Python memakai dua tanda sama dengan, dibahas di sub-bab 2.5.',
        },
        {
          term: 'int',
          meaning:
            'Singkatan integer, artinya bilangan bulat, dibaca "in-tejer". Contohnya 18000, 3, dan minus 5. Harga dalam rupiah dan jumlah gelas paling tepat disimpan sebagai int, karena keduanya tidak pernah pecahan.',
        },
        {
          term: 'float',
          meaning:
            'Bilangan pecahan, ditulis dengan titik sebagai tanda desimal, misalnya `2.5` atau `0.1`. Namanya dari floating point, cara komputer menyimpan pecahan dengan titik desimal yang bisa berpindah. Hasil pembagian dengan garis miring selalu float, walau pembagiannya habis.',
        },
        {
          term: 'operator',
          meaning:
            'Tanda yang melakukan operasi pada nilai, misalnya `+` untuk menjumlah dan `*` untuk mengali. Python juga punya operator yang tidak ada di kalkulator biasa, yaitu `//` untuk pembagian bulat, `%` untuk sisa bagi, dan `**` untuk pangkat.',
        },
        {
          term: 'floor division (`//`)',
          meaning:
            'Pembagian yang membuang bagian pecahannya, dibaca "flor di-vi-syen". `54000 // 7` menghasilkan 7714, bukan 7714,28. Cocok untuk pertanyaan berapa kali sesuatu muat, misalnya berapa lembar uang dua puluh ribu dalam kembalian.',
        },
        {
          term: 'modulo (`%`)',
          meaning:
            'Sisa dari pembagian bulat, dibaca "mo-du-lo". `54000 % 7` menghasilkan 2, karena 7714 kali 7 sama dengan 53998 dan sisanya 2. Di Python, tanda persen ini tidak ada hubungannya dengan persen.',
        },
        {
          term: 'type()',
          meaning:
            'Fungsi bawaan yang memberi tahu jenis sebuah nilai. `type(18000)` menghasilkan `int`, dan `type(2.5)` menghasilkan `float`. Berguna saat sebuah angka ternyata tersimpan sebagai teks, seperti yang terjadi di bagian error.',
        },
      ),

      h2('1. Variabel adalah nama untuk nilai'),
      code(
        'python',
        `
        harga = 18000
        jumlah = 3
        harga * jumlah
        `,
      ),
      code('text', `54000`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Dua baris pertama menyimpan nilai, sehingga tidak menampilkan apa pun. Baris ketiga adalah ekspresi, dan seperti dibahas di sub-bab 1.4, ekspresi di baris terakhir sel ditampilkan. Keuntungan memakai nama langsung terasa saat harga naik. Cukup ubah satu baris `harga = 18000`, lalu semua perhitungan yang memakai `harga` ikut berubah saat dijalankan ulang.',
      ),
      p(
        'Nama variabel punya aturan. Dokumentasi Python menyebut nama hanya boleh berisi huruf, angka, dan garis bawah, dan tidak boleh dimulai dengan angka. Huruf besar dan kecil dibedakan, sehingga `harga` dan `Harga` adalah dua nama berbeda. Dalam percobaan, setelah `Harga = 20000` dijalankan, `harga, Harga` menampilkan `(18000, 20000)`.',
      ),
      table(
        ['Nama', 'Boleh?', 'Alasannya'],
        [
          ['`harga_jual`', 'Boleh', 'Huruf dan garis bawah'],
          ['`harga2026`', 'Boleh', 'Angka boleh, asal tidak di depan'],
          ['`harga jual`', 'Tidak', 'Spasi memisahkan dua nama, hasilnya `SyntaxError`'],
          ['`2harga`', 'Tidak', 'Dimulai angka, hasilnya `SyntaxError: invalid decimal literal`'],
        ],
      ),
      p(
        'Materi ini menulis nama dengan huruf kecil dan garis bawah di antara kata, misalnya `harga_jual` dan `total_harian`. Pilih nama yang menjelaskan isinya. `h` memang lebih pendek dari `harga`, tetapi tiga minggu lagi kamu sendiri tidak akan ingat apa arti `h`.',
      ),

      h2('2. Dua jenis angka'),
      code(
        'python',
        `
        type(harga), type(2.5), type(harga * 1.1)
        `,
      ),
      code('text', `(int, float, float)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tiga nilai dipisah koma ditampilkan bersama di dalam kurung. `harga` adalah int karena 18000 ditulis tanpa titik. `2.5` adalah float. Lalu `harga * 1.1` juga float, karena begitu satu bagian perhitungan berupa pecahan, hasilnya ikut pecahan.',
      ),
      code(
        'python',
        `
        54000 / 3
        `,
      ),
      code('text', `18000.0`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Pembagian dengan garis miring selalu menghasilkan float, walau hasilnya bulat. Tulisan `18000.0` memakai titik sebagai tanda desimal, kebalikan dari kebiasaan Indonesia. Untuk angka besar, Python mengizinkan garis bawah sebagai pemisah ribuan saat mengetik, sehingga `18_000 * 3` sama dengan `18000 * 3`, yaitu 54000. Garis bawah itu hanya membantu mata dan tidak ikut tersimpan.',
      ),

      h2('3. Operator hitung'),
      table(
        ['Operator', 'Contoh', 'Hasil', 'Artinya'],
        [
          ['`+` dan `-`', '`54000 - 5000`', '49000', 'Tambah dan kurang'],
          ['`*`', '`harga * jumlah`', '54000', 'Kali'],
          ['`/`', '`54000 / 3`', '`18000.0`', 'Bagi, hasilnya selalu float'],
          ['`//`', '`54000 // 7`', '7714', 'Bagi lalu buang pecahannya'],
          ['`%`', '`54000 % 7`', '2', 'Sisa bagi'],
          ['`**`', '`2 ** 10`', '1024', 'Pangkat'],
        ],
        'Kolom hasil adalah keluaran asli kernel Jupyter',
      ),
      p(
        'Urutan pengerjaannya sama dengan matematika sekolah, yaitu kali dan bagi lebih dulu daripada tambah dan kurang. `18000 + 15000 * 2` menghasilkan 48000, karena 15000 kali 2 dihitung dulu. Bila maksudnya dua kopi susu dan dua americano, pakai tanda kurung, `(18000 + 15000) * 2`, yang menghasilkan 66000. Keduanya dijalankan di kernel. Bila ragu, tambahkan tanda kurung. Tanda kurung yang tidak perlu tidak pernah merusak hasil, sedangkan yang terlupa bisa.',
      ),

      h2('4. Pecahan tidak selalu tepat'),
      code(
        'python',
        `
        0.1 + 0.2
        `,
      ),
      code('text', `0.30000000000000004`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Ini bukan bug Python. Komputer menyimpan pecahan dalam bentuk biner, dan sebagian besar pecahan desimal seperti 0,1 tidak bisa disimpan persis dalam biner, sama seperti sepertiga tidak bisa ditulis persis dalam desimal. Tutorial resmi Python punya satu halaman khusus tentang hal ini, Floating-Point Arithmetic. Akibatnya, `0.1 + 0.2 == 0.3` menghasilkan `False`.',
      ),
      p(
        'Untuk data science, pelajarannya ada dua. Simpan rupiah sebagai bilangan bulat selama mungkin, dan jangan pernah membandingkan dua float dengan dua tanda sama dengan. Untuk menampilkan, `round(0.1 + 0.2, 2)` menghasilkan `0.3`. Untuk membandingkan, Python punya `math.isclose`, yang dibahas di sub-bab 2.8.',
      ),

      h2('5. Membulatkan'),
      code(
        'python',
        `
        harga_ppn = 18000 * 1.11
        harga_ppn, round(harga_ppn)
        `,
      ),
      code('text', `(19980.0, 19980)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`round` dengan satu argumen membulatkan ke bilangan bulat dan menghasilkan int. Dengan argumen kedua, misalnya `round(x, 2)`, ia membulatkan ke dua angka di belakang titik. Ada satu perilaku yang mengejutkan hampir semua pemula.',
      ),
      code(
        'python',
        `
        round(2.5), round(3.5), round(4.5)
        `,
      ),
      code('text', `(2, 4, 4)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Di sekolah, 2,5 dibulatkan menjadi 3. Di Python hasilnya 2. Dokumentasi `round` menjelaskan aturannya. Bila sebuah angka tepat di tengah dua bilangan bulat, ia dibulatkan ke bilangan genap. Karena itu 2,5 menjadi 2, sedangkan 3,5 dan 4,5 sama-sama menjadi 4. Aturan ini mengurangi bias saat banyak angka setengah dibulatkan sekaligus, tetapi berarti `round` tidak boleh dipakai begitu saja bila aturan bisnismu menyebut setengah dibulatkan ke atas.',
      ),
      p(
        'Ada juga `int()`, yang mengubah float menjadi int dengan cara memotong pecahannya, bukan membulatkan. `int(19.98)` menghasilkan 19, dan `int(-19.98)` menghasilkan minus 19. Jangan memakai `int` untuk membulatkan harga.',
      ),

      h2('Coba sendiri'),
      p(
        'Pelanggan membayar 100.000 untuk tiga kopi susu seharga 18.000. Hitung kembaliannya, berapa lembar uang dua puluh ribu yang bisa diberikan, dan sisa yang harus dibayar dengan pecahan lain. Tebak dulu sebelum menjalankan.',
      ),
      code(
        'python',
        `
        uang = 100000
        kembalian = uang - 3 * 18000
        kembalian, kembalian // 20000, kembalian % 20000
        `,
      ),
      code('text', `(46000, 2, 6000)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Kembaliannya 46.000, berisi dua lembar dua puluh ribu dan sisa 6.000. Perhatikan bahwa `3 * 18000` dikerjakan sebelum pengurangan, sesuai urutan operasi, sehingga tidak perlu tanda kurung di sini.',
      ),

      h2('Rangkuman'),
      ul(
        'Tanda `=` menyimpan nilai ke sebuah nama. Nama hanya berisi huruf, angka, dan garis bawah, tidak dimulai angka, dan membedakan huruf besar kecil.',
        'Python punya int untuk bilangan bulat dan float untuk pecahan. Pembagian dengan `/` selalu menghasilkan float.',
        '`//` membagi lalu membuang pecahan, `%` memberi sisa bagi, dan `**` memangkatkan.',
        'Float tidak selalu tepat. `0.1 + 0.2` menghasilkan `0.30000000000000004`, jadi simpan rupiah sebagai int dan jangan membandingkan float dengan `==`.',
        '`round` membulatkan nilai tepat setengah ke bilangan genap, dan `int` memotong pecahan tanpa membulatkan.',
      ),

      h2('Studi kasus di project nyata'),
      p('Kembali ke bonus 205.000 untuk tiga karyawan. Dimas mencoba tiga cara di notebook.'),
      code(
        'python',
        `
        total = 205000
        total / 3
        round(total / 3, 2)
        total // 3, total % 3
        `,
        { caption: 'Tiga baris terakhir dijalankan di tiga sel terpisah' },
      ),
      table(
        ['Cara', 'Hasil asli kernel', 'Masalahnya'],
        [
          ['`total / 3`', '`68333.33333333333`', 'Rupiah tidak punya pecahan sepanjang itu'],
          [
            '`round(total / 3, 2)`',
            '`68333.33`',
            'Masih ada sen, dan tiga kali 68333,33 tidak sama dengan 205000',
          ],
          [
            '`total // 3` dan `total % 3`',
            '`(68333, 1)`',
            'Tidak ada. Setiap orang 68333, sisanya 1 rupiah',
          ],
        ],
      ),
      p(
        'Cara ketiga menjawab pertanyaan bisnisnya dengan tepat. Setiap karyawan menerima 68.333 rupiah, dan satu rupiah sisanya masuk kas. Tiga kali 68.333 ditambah 1 sama dengan 205.000, sehingga tidak ada uang yang hilang atau muncul dari pembulatan. Pola bagi bulat lalu sisa bagi ini berguna setiap kali sesuatu harus dibagi utuh, dari bonus sampai jumlah kemasan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
          Cell In[20], line 1
            harga jual = 18000
                  ^
        SyntaxError: invalid syntax

          Cell In[21], line 1
            2harga = 18000
            ^
        SyntaxError: invalid decimal literal
        `,
        { caption: 'Keluaran asli dari kernel Jupyter untuk dua sel berbeda' },
      ),
      p(
        'Error pertama terjadi karena spasi. Python membaca `harga` dan `jual` sebagai dua nama terpisah yang ditulis berdampingan, dan itu tidak sah. Tanda topi menunjuk ke `jual`, tempat Python mulai bingung. Error kedua menyebut decimal literal, artinya tulisan angka. Python melihat angka 2 di depan, mengira kamu menulis angka, lalu bingung bertemu huruf.',
      ),
      code(
        'text',
        `
        TypeError: can only concatenate str (not "int") to str
        `,
        { caption: 'Baris terakhir traceback asli dari `"18000" + 3`' },
      ),
      p(
        'Angka yang ditulis di dalam tanda kutip adalah teks, bukan angka. Teks hanya bisa disambung dengan teks, jadi menjumlahkannya dengan angka ditolak. Ubah dulu dengan `int("18000")`, lalu kalikan, dan hasilnya 54000. Yang lebih berbahaya justru kasus kebalikannya, yang tidak memunculkan error sama sekali.',
      ),
      code(
        'python',
        `
        jumlah = "3"
        teks = jumlah * harga
        len(teks), teks[:10]
        `,
      ),
      code('text', `(18000, '3333333333')`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Jumlah gelas tersimpan sebagai teks `"3"`, misalnya karena dibaca dari file. Teks dikali bilangan bulat ternyata sah di Python, artinya teks itu diulang. Hasilnya bukan 54000, melainkan teks berisi angka 3 sebanyak 18.000 kali, dan tidak ada satu pun pesan error. `len(teks)` menghitung panjangnya, dan `teks[:10]` hanya mengambil sepuluh karakter pertama supaya layar tidak penuh. Cara mengambil sebagian teks seperti ini dibahas tuntas di sub-bab 2.2. Perintah `type(jumlah)` akan langsung menunjukkan `str`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`SyntaxError: invalid syntax` di nama variabel',
            'Ada spasi di dalam nama',
            'Ganti spasi dengan garis bawah',
          ],
          [
            '`SyntaxError: invalid decimal literal`',
            'Nama dimulai dengan angka',
            'Pindahkan angka ke belakang',
          ],
          [
            '`can only concatenate str (not "int") to str`',
            'Angka tersimpan sebagai teks',
            'Ubah dengan `int()` sebelum dihitung',
          ],
          [
            'Tidak ada error, hasilnya teks panjang',
            'Teks dikali bilangan bulat',
            'Periksa dengan `type()`, ubah dengan `int()`',
          ],
          [
            'Tidak ada error, `round(2.5)` menghasilkan 2',
            'Aturan pembulatan ke genap',
            'Tulis aturan pembulatanmu sendiri bila setengah harus ke atas',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan float dengan `==`',
            'Di matematika 0,1 ditambah 0,2 memang 0,3',
            '`0.1 + 0.2 == 0.3` menghasilkan `False`',
          ],
          [
            'Memakai `int()` untuk membulatkan',
            'Hasilnya jadi bulat',
            '`int(19.98)` menghasilkan 19, pecahannya dipotong',
          ],
          [
            'Menyimpan rupiah sebagai float',
            'Hasil bagi memang float',
            'Muncul pecahan kecil yang tidak pernah ada di uang sungguhan',
          ],
          [
            'Menulis angka dengan titik ribuan, `18.000`',
            'Begitu cara menulis di Indonesia',
            'Python membacanya sebagai delapan belas koma nol',
          ],
        ],
      ),
      p(
        'Baris terakhir menyambung pelajaran sub-bab 1.5. Di dalam angka di kode Python, titik selalu tanda desimal, sehingga `18.000` dibaca delapan belas. Bila ingin pemisah ribuan saat mengetik, pakai garis bawah, `18_000`.',
      ),
      callout(
        'tip',
        'Uang sebagai bilangan bulat',
        'Simpan nilai rupiah sebagai int, lakukan perkalian dan penjumlahan dalam int, dan bulatkan sekali saja di akhir bila ada pembagian atau persentase. Semakin sedikit float yang terlibat, semakin kecil peluang pecahan aneh muncul di laporan.',
      ),

      references(
        {
          label: 'Using Python as a Calculator',
          href: 'https://docs.python.org/3.14/tutorial/introduction.html',
          source: 'Python',
        },
        {
          label: 'Floating-Point Arithmetic: Issues and Limitations',
          href: 'https://docs.python.org/3.14/tutorial/floatingpoint.html',
          source: 'Python',
        },
        {
          label: 'Built-in Functions',
          href: 'https://docs.python.org/3.14/builtins/functions.html',
          source: 'Python',
          note: 'round, int, dan type, termasuk aturan pembulatan ke genap',
        },
        {
          label: 'Lexical analysis',
          href: 'https://docs.python.org/3.14/reference/lexical_analysis.html',
          source: 'Python',
          note: 'Aturan nama yang sah',
        },
      ),
    ],
  ),

  written(
    'teks-dan-f-string',
    'Teks, Memotong, Membersihkan, dan f-string',
    11,
    'Menyimpan teks, mengambil sebagian hurufnya dengan index dan slicing, membersihkan spasi dan huruf besar kecil dengan method, lalu merangkai teks berisi angka yang rapi dengan f-string.',
    [
      p(
        'Kasir cabang Depok mengetik kode menu dengan tangan. Sebagian menulis `KP-02`, sebagian `kp-02`, dan satu orang tidak sengaja menambah spasi di depan, ` kp-02`. Bagi manusia ketiganya jelas americano. Bagi komputer ketiganya tiga teks berbeda, sehingga laporan menghitung americano sebagai tiga menu terpisah.',
      ),
      p(
        'Data teks hampir selalu kotor seperti ini, dan sebelum belajar pandas kamu perlu tahu dulu cara Python memperlakukan sepotong teks. Sub-bab ini mengajarkan cara mengambil sebagian teks, membersihkannya, membandingkannya dengan aman, dan merangkainya kembali menjadi kalimat atau struk yang rapi.',
      ),

      terms(
        {
          term: 'string (str)',
          meaning:
            'Sebutan Python untuk teks, dibaca "string". Ditulis di antara tanda kutip, misalnya `"Kopi susu"`. Kutip tunggal dan kutip ganda sama saja, sehingga `\'Kopi susu\' == "Kopi susu"` bernilai `True`. Jenisnya dinamai `str`.',
        },
        {
          term: 'index',
          meaning:
            'Nomor posisi sebuah huruf di dalam teks, dimulai dari 0. Di `"Kopi susu"`, huruf K ada di index 0. Index negatif menghitung dari belakang, sehingga `menu[-1]` adalah huruf terakhir.',
        },
        {
          term: 'slicing',
          meaning:
            'Mengambil sepotong teks dengan dua index dipisah titik dua, misalnya `menu[0:4]`, dibaca "slai-sing". Index awal ikut terambil, index akhir tidak. Bila salah satunya dikosongkan, artinya dari awal atau sampai akhir.',
        },
        {
          term: 'method',
          meaning:
            'Fungsi yang menempel pada sebuah nilai dan dipanggil dengan titik, misalnya `menu.upper()`. Teks punya banyak method bawaan, seperti `strip` untuk membuang spasi di tepi dan `replace` untuk mengganti potongan teks.',
        },
        {
          term: 'immutable',
          meaning:
            'Tidak bisa diubah setelah dibuat, dibaca "i-myu-ta-bel". Teks di Python immutable. Method seperti `strip()` tidak mengubah teks aslinya, melainkan membuat teks baru. Karena itu hasilnya harus disimpan ke nama, misalnya `cabang = cabang.strip()`.',
        },
        {
          term: 'f-string',
          meaning:
            'Teks yang diawali huruf `f` sebelum tanda kutip, tempat nilai bisa disisipkan di dalam kurung kurawal, misalnya `f"{menu} harganya {harga}"`. Nama lengkapnya formatted string literal. Di dalam kurung kurawal juga bisa ditambahkan aturan tampilan, misalnya pemisah ribuan.',
        },
        {
          term: 'format spec',
          meaning:
            'Aturan tampilan yang ditulis setelah titik dua di dalam kurung kurawal f-string. `{harga:,}` menambah koma pemisah ribuan, `{x:.2f}` menampilkan dua angka di belakang titik, dan `{menu:<12}` meratakan teks ke kiri selebar 12 karakter. Dokumentasinya ada di Format Specification Mini-Language.',
        },
      ),

      h2('1. Membuat dan menampilkan teks'),
      code(
        'python',
        `
        menu = "Kopi susu"
        menu
        `,
      ),
      code('text', `'Kopi susu'`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        "Notebook menampilkan teks lengkap dengan tanda kutipnya, supaya kamu tahu itu teks, bukan nama variabel. Bila ditampilkan dengan `print(menu)`, yang muncul hanya isinya, `Kopi susu`, tanpa kutip. Perbedaan ini penting saat memeriksa data, karena teks `'18000'` dengan kutip dan angka 18000 tanpa kutip terlihat mirip tetapi berperilaku sangat berbeda. Perintah `type(menu), len(menu)` menghasilkan `(str, 9)`, karena spasi juga dihitung sebagai karakter.",
      ),

      h2('2. Index dan slicing'),
      table(
        ['Ekspresi', 'Hasil asli kernel', 'Penjelasan'],
        [
          ['`menu[0]`', "`'K'`", 'Huruf pertama ada di index 0'],
          ['`menu[5]`', "`'s'`", 'Index 4 adalah spasi, index 5 huruf s'],
          ['`menu[-1]`', "`'u'`", 'Index negatif menghitung dari belakang'],
          ['`menu[0:4]`', "`'Kopi'`", 'Dari index 0 sampai sebelum index 4'],
          ['`menu[5:]`', "`'susu'`", 'Dari index 5 sampai akhir'],
          ['`menu[:4]`', "`'Kopi'`", 'Dari awal sampai sebelum index 4'],
        ],
      ),
      p(
        'Bayangkan setiap huruf duduk di kursi bernomor, dimulai dari kursi nol. Slicing `[0:4]` berarti ambil kursi 0, 1, 2, dan 3, lalu berhenti tepat sebelum kursi 4. Perumpamaan kursi ini berhenti berlaku di satu hal, yaitu kursi bioskop tidak bisa dihitung mundur, sedangkan index Python bisa negatif.',
      ),
      p(
        "Slicing sangat berguna untuk kode yang punya pola tetap. Kode menu Kopi Pagi selalu dua huruf kategori, garis, lalu dua angka. Dengan `kode = \"KP-01\"`, ekspresi `kode[:2], kode[3:]` menghasilkan `('KP', '01')`, yaitu kategori dan nomor urutnya.",
      ),

      h2('3. Membersihkan teks dengan method'),
      table(
        ['Ekspresi', 'Hasil asli kernel'],
        [
          ['`menu.upper()`', "`'KOPI SUSU'`"],
          ['`menu.lower()`', "`'kopi susu'`"],
          ['`menu.title()`', "`'Kopi Susu'`"],
          ['`"  bogor ".strip()`', "`'bogor'`"],
          ['`"  bogor ".strip().title()`', "`'Bogor'`"],
          ['`"Kopi susu".replace("susu", "aren")`', "`'Kopi aren'`"],
          ['`"Kopi susu, Latte, Americano".split(", ")`', "`['Kopi susu', 'Latte', 'Americano']`"],
          ['`"susu" in menu` dan `"Susu" in menu`', '`True` dan `False`'],
        ],
      ),
      p(
        'Method bisa dirangkai, seperti `strip().title()`, yang membuang spasi di tepi lalu membuat huruf awal setiap kata menjadi kapital. Rangkaian dikerjakan dari kiri ke kanan. Method `split` memecah teks menjadi beberapa potong dan hasilnya berupa list, yang dibahas di sub-bab berikutnya. Operator `in` memeriksa apakah sebuah potongan teks ada di dalam teks lain, dan ia membedakan huruf besar kecil.',
      ),
      p(
        'Satu hal yang sering terlupa, teks aslinya tidak berubah. Setelah `cabang = "  bogor "` dan `cabang.strip()` dijalankan, menampilkan `cabang` lagi tetap memberi `\'  bogor \'` lengkap dengan spasinya. Teks bersifat immutable. Untuk menyimpan hasil bersihnya, tulis `cabang = cabang.strip()`.',
      ),

      h2('4. Merangkai teks dengan f-string'),
      code(
        'python',
        `
        harga = 18000
        f"{menu} harganya {harga}"
        f"Rp{harga:,}"
        f"Rp{harga:,}".replace(",", ".")
        `,
        { caption: 'Tiga baris terakhir dijalankan di tiga sel terpisah' },
      ),
      code(
        'text',
        `
        'Kopi susu harganya 18000'
        'Rp18,000'
        'Rp18.000'
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Nilai di dalam kurung kurawal disisipkan apa adanya. Tambahan `:,` adalah format spec yang meminta pemisah ribuan, dan dokumentasi Python menyebutnya grouping option. Pemisahnya selalu koma, mengikuti kebiasaan bahasa Inggris. Untuk gaya Indonesia, ganti koma dengan titik memakai `replace`, seperti baris ketiga. Format lain yang sering dipakai adalah `f"{2/3:.2f}"`, yang menghasilkan `\'0.67\'`, dan `f"{0.256:.1%}"`, yang menghasilkan `\'25.6%\'`.',
      ),
      p(
        'Format spec juga bisa mengatur lebar dan perataan, sehingga baris-baris struk tersusun rapi. Tanda `<` meratakan ke kiri, `>` ke kanan, dan angka setelahnya adalah lebar kolom.',
      ),
      code(
        'python',
        `
        jumlah = 3
        print(f"{menu:<12}{jumlah:>3} x {harga:>7,}")
        print(f"{'Americano':<12}{2:>3} x {15000:>7,}")
        `,
      ),
      code(
        'text',
        `
        Kopi susu     3 x  18,000
        Americano     2 x  15,000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),

      h2('5. Langkah demi langkah, harga teks menjadi angka'),
      p(
        'Ekspor kasir lama cabang Depok menulis harga seperti `  Rp 15.000,- `, lengkap dengan spasi di kedua tepi, awalan Rp, titik ribuan, dan akhiran koma strip. Tidak ada satu method pun yang membersihkan semuanya sekaligus. Caranya adalah merangkai beberapa langkah kecil, lalu memeriksa hasil setiap langkah sebelum lanjut.',
      ),
      code(
        'python',
        `
        harga_teks = "  Rp 15.000,- "
        langkah1 = harga_teks.strip()
        langkah2 = langkah1.replace("Rp", "")
        langkah3 = langkah2.replace(",-", "")
        langkah4 = langkah3.replace(".", "")
        langkah5 = langkah4.strip()
        langkah1, langkah2, langkah3, langkah4, langkah5
        `,
      ),
      code('text', `('Rp 15.000,-', ' 15.000,-', ' 15.000', ' 15000', '15000')`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      table(
        ['Langkah', 'Yang dibuang', 'Kenapa urutannya begini'],
        [
          [
            '1, `strip()`',
            'Spasi di kedua tepi',
            'Supaya awalan Rp benar-benar berada paling depan',
          ],
          [
            '2, `replace("Rp", "")`',
            'Awalan mata uang',
            'Spasi setelah Rp masih tersisa, terlihat di hasil kedua',
          ],
          [
            '3, `replace(",-", "")`',
            'Akhiran koma strip',
            'Dibuang utuh sebagai pasangan, supaya tidak tersisa koma',
          ],
          [
            '4, `replace(".", "")`',
            'Titik ribuan',
            'Titik di harga rupiah selalu pemisah ribuan, bukan desimal',
          ],
          [
            '5, `strip()` lagi',
            'Spasi sisa langkah 2',
            'Membuat teksnya benar-benar bersih untuk diperiksa',
          ],
        ],
      ),
      p(
        "Hasil akhirnya teks `'15000'`, dan `int(langkah5) * 2` menghasilkan 30000. Menyimpan hasil setiap langkah ke nama tersendiri memang terlihat bertele-tele, tetapi justru itu yang membuat kesalahan mudah dicari. Bila hasil akhir salah, tampilkan kelima langkah sekaligus seperti di atas, dan langkah yang keliru langsung terlihat. Setelah yakin, langkah-langkah itu boleh dirangkai menjadi satu baris atau satu fungsi.",
      ),
      p(
        'Untuk memeriksa apakah sebuah teks siap diubah menjadi angka, teks punya method `isdigit`, yang bernilai benar hanya bila semua karakternya angka. Untuk memeriksa awalan dan akhiran kode, ada `startswith` dan `endswith`.',
      ),
      table(
        ['Ekspresi', 'Hasil asli kernel', 'Artinya'],
        [
          ['`"18000".isdigit()`', '`True`', 'Aman diubah dengan `int()`'],
          ['`"18.000".isdigit()`', '`False`', 'Masih ada titik ribuan'],
          [
            '`" 18000".isdigit()`',
            '`False`',
            'Spasi bukan angka, walau `int(" 18000 ")` sendiri tetap menghasilkan 18000',
          ],
          ['`"".isdigit()`', '`False`', 'Teks kosong bukan angka'],
          ['`"KP-01".startswith("KP")`', '`True`', 'Kode berawalan KP adalah menu kopi'],
          ['`"KP-01".startswith("kp")`', '`False`', 'Huruf besar kecil tetap dibedakan'],
          [
            '`"Kopi susu, Kopi susu, Latte".count("Kopi susu")`',
            '2',
            'Banyaknya kemunculan sebuah potongan teks',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Dengan `menu = "Kopi susu"` dan `harga = 18000`, tebak hasil setiap ekspresi berikut sebelum menjalankannya.',
      ),
      table(
        ['Ekspresi', 'Jawaban, keluaran asli kernel'],
        [
          ['`menu[0:4]`', "`'Kopi'`"],
          ['`menu.upper()`', "`'KOPI SUSU'`"],
          ['`f"Rp{harga:,}".replace(",", ".")`', "`'Rp18.000'`"],
          ['`menu[20]`', '`IndexError: string index out of range`'],
        ],
      ),
      p(
        'Baris terakhir sengaja dimasukkan. Teks `Kopi susu` hanya punya sembilan karakter, index 0 sampai 8, sehingga index 20 tidak ada. Berbeda dengan slicing, mengambil satu index yang tidak ada selalu menghasilkan error.',
      ),

      h2('Rangkuman'),
      ul(
        'Teks ditulis di antara tanda kutip dan berjenis `str`. Kutip tunggal dan ganda sama saja.',
        'Index dimulai dari 0. Slicing `[a:b]` mengambil dari index a sampai sebelum index b.',
        'Method seperti `strip`, `lower`, `upper`, `title`, `replace`, dan `split` membuat teks baru. Teks aslinya tidak berubah, jadi simpan hasilnya.',
        'Perbandingan teks membedakan huruf besar kecil dan spasi. Bersihkan dulu sebelum membandingkan.',
        'f-string menyisipkan nilai ke teks. `{harga:,}` menambah pemisah ribuan berupa koma.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke kode menu dari kasir Depok. Dimas memeriksa dulu bagaimana Python membandingkan teks yang hampir sama.',
      ),
      code(
        'python',
        `
        "Bogor" == "bogor", " Bogor" == "Bogor", "Bogor".lower() == "bogor".lower()
        `,
      ),
      code('text', `(False, False, True)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Beda huruf besar kecil saja sudah membuat dua teks dianggap berbeda, begitu juga satu spasi di depan. Perbandingan baru sama setelah keduanya dibuat huruf kecil. Dari sini Dimas membuat aturan pembersihan untuk kode menu, yaitu buang spasi di tepi lalu jadikan huruf besar semua.',
      ),
      code(
        'python',
        `
        kode_kasir = " kp-02"
        kode_kasir.strip().upper()
        `,
      ),
      code('text', `'KP-02'`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Ketiga variasi kode dari kasir kini menjadi `KP-02` yang sama. Aturan yang sama dipakai di kategori kedua untuk membersihkan ribuan baris sekaligus dengan pandas, dan bentuknya hampir identik. Dokumentasi pandas menyebut method teksnya umumnya bernama sama dengan method teks bawaan Python. Pembaca jalur Spreadsheet akan mengenali padanannya, yaitu fungsi `TRIM` dan `UPPER`.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        ---------------------------------------------------------------------------
        TypeError                                 Traceback (most recent call last)
        Cell In[21], line 1
        ----> 1 menu[0] = "k"

        TypeError: 'str' object does not support item assignment
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Dimas mencoba mengganti huruf pertama secara langsung. Karena teks immutable, satu huruf di dalamnya tidak bisa diganti. Buat teks baru sebagai gantinya, misalnya dengan `"k" + menu[1:]` atau `menu.lower()`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`IndexError: string index out of range`',
            'Index melewati panjang teks',
            'Periksa dengan `len()`. Index terakhir adalah panjang dikurangi satu',
          ],
          [
            "`TypeError: 'str' object does not support item assignment`",
            'Mencoba mengubah satu huruf di teks',
            'Buat teks baru dengan slicing atau method',
          ],
          [
            'Tidak ada error, tetapi teks masih berspasi',
            'Hasil `strip()` tidak disimpan',
            'Tulis `cabang = cabang.strip()`',
          ],
          [
            'Tidak ada error, `"Susu" in menu` bernilai `False`',
            'Perbandingan membedakan huruf besar kecil',
            'Bandingkan setelah `lower()`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memanggil `strip()` tanpa menyimpan hasilnya',
            'Hasilnya tampil bersih di layar',
            'Teks aslinya tetap kotor',
          ],
          [
            'Mengira index pertama adalah 1',
            'Kita menghitung mulai dari satu',
            'Index pertama 0, sehingga `menu[1]` adalah huruf kedua',
          ],
          [
            'Membandingkan nama cabang apa adanya',
            'Tulisannya sama di mata',
            'Huruf besar kecil dan spasi membuatnya berbeda',
          ],
          [
            'Menyusun teks dengan `+` dan `str()` berulang',
            'Cara itu berhasil',
            'f-string lebih pendek dan lebih jarang salah',
          ],
        ],
      ),
      p(
        'Baris pertama adalah pola yang paling sering membuat data tetap kotor walau kode pembersihnya sudah ditulis. Notebook menampilkan hasil yang bersih, sehingga terasa sudah selesai, padahal nilainya tidak pernah disimpan.',
      ),
      callout(
        'tip',
        'Bersihkan sebelum membandingkan',
        'Setiap kali membandingkan teks yang diketik manusia, seperti nama cabang, nama menu, atau kode, bersihkan kedua sisinya lebih dulu dengan `strip()` dan `lower()` atau `upper()`. Satu kebiasaan ini mencegah sebagian besar laporan yang menghitung satu hal sebagai beberapa hal.',
      ),

      references(
        {
          label: 'An Informal Introduction to Python, Text',
          href: 'https://docs.python.org/3.14/tutorial/introduction.html',
          source: 'Python',
          note: 'Index, slicing, dan teks yang immutable',
        },
        {
          label: 'Built-in Types',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html',
          source: 'Python',
          note: 'Daftar lengkap method teks',
        },
        {
          label: 'Format Specification Mini-Language',
          href: 'https://docs.python.org/3.14/library/string.html',
          source: 'Python',
          note: 'Pemisah ribuan, lebar, dan perataan',
        },
        {
          label: 'Input and Output',
          href: 'https://docs.python.org/3.14/tutorial/inputoutput.html',
          source: 'Python',
          note: 'Formatted string literals atau f-string',
        },
        {
          label: 'Working with text data',
          href: 'https://pandas.pydata.org/docs/user_guide/text.html',
          source: 'pandas',
          note: 'Method teks pandas yang namanya mengikuti method teks Python',
        },
      ),
    ],
  ),

  written(
    'list',
    'List, Menyimpan Banyak Nilai Berurutan',
    10,
    'Menyimpan banyak nilai dalam satu list, mengambil isinya dengan index dan slicing, menjumlah dan mengurutkan, menambah dan mencari isi, serta jebakan dua nama yang menunjuk list yang sama.',
    [
      p(
        'Kopi Pagi punya tujuh menu. Dengan pengetahuan sub-bab 2.1, Dimas harus membuat tujuh variabel, `harga_kopi_susu`, `harga_americano`, dan seterusnya, lalu menjumlahkannya satu per satu untuk mencari rata-rata harga. Bila menu bertambah menjadi dua puluh, ia harus menulis ulang semua rumusnya. Cara ini tidak bertahan lama.',
      ),
      p(
        'List menyelesaikan masalah itu. Ia menyimpan banyak nilai berurutan di bawah satu nama, sehingga tujuh harga, atau tujuh ribu, bisa dijumlah dengan satu perintah. List juga jembatan pertama menuju pandas, karena setiap kolom tabel pada dasarnya adalah deretan nilai berurutan.',
      ),

      terms(
        {
          term: 'list',
          meaning:
            'Deretan nilai berurutan yang ditulis di antara kurung siku dan dipisah koma, misalnya `[18000, 15000, 22000]`, dibaca "list". Isinya boleh dari jenis apa pun, tetapi untuk data sebaiknya satu jenis per list, misalnya semua harga.',
        },
        {
          term: 'element (elemen)',
          meaning:
            'Satu nilai di dalam list, juga disebut item. List harga Kopi Pagi berisi tujuh elemen. Elemen diambil dengan index, sama seperti huruf di teks, dimulai dari 0.',
        },
        {
          term: 'len, sum, min, max',
          meaning:
            'Empat fungsi bawaan yang paling sering dipakai pada list angka. `len` menghitung banyaknya elemen, `sum` menjumlah, `min` dan `max` mencari yang terkecil dan terbesar. Keempatnya juga ada di pandas dengan nama yang mirip.',
        },
        {
          term: 'sorted dan sort',
          meaning:
            'Dua cara mengurutkan. `sorted(harga)` membuat list baru yang terurut dan membiarkan aslinya. `harga.sort()` mengurutkan list aslinya dan tidak mengembalikan list apa pun. Perbedaan ini sumber salah satu error paling umum, dibahas di bawah.',
        },
        {
          term: 'append',
          meaning:
            'Method untuk menambah satu elemen di ujung list, dibaca "a-pend". `menu.append("Teh tarik")` mengubah list `menu` itu sendiri, bukan membuat list baru.',
        },
        {
          term: 'mutable',
          meaning:
            'Bisa diubah setelah dibuat, dibaca "myu-ta-bel". List mutable, berbeda dengan teks yang immutable. Karena list bisa diubah, dua nama yang menunjuk list yang sama akan sama-sama melihat perubahannya.',
        },
        {
          term: 'None',
          meaning:
            'Nilai khusus Python yang berarti tidak ada nilai. Method yang mengubah list, seperti `sort` dan `append`, mengembalikan `None`. Dokumentasi Python menyebut ini prinsip desain untuk semua struktur data yang bisa diubah.',
        },
      ),

      h2('1. Membuat list dan mengambil isinya'),
      code(
        'python',
        `
        harga = [18000, 15000, 22000, 12000, 13000, 16000, 20000]
        len(harga), harga[0], harga[-1]
        `,
      ),
      code('text', `(7, 18000, 20000)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Urutannya mengikuti kode menu, mulai dari KP-01 Kopi susu sampai MK-02 Croissant. List punya tujuh elemen, elemen pertama di index 0 bernilai 18000, dan elemen terakhir di index minus 1 bernilai 20000. Aturan index dan slicing sama persis dengan teks di sub-bab 2.2, sehingga `harga[1:3]` menghasilkan `[15000, 22000]`, yaitu elemen index 1 dan 2.',
      ),

      h2('2. Menjumlah, mencari terkecil, dan rata-rata'),
      code(
        'python',
        `
        sum(harga), min(harga), max(harga)
        sum(harga) / len(harga)
        `,
        { caption: 'Dua baris dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        (116000, 12000, 22000)
        16571.428571428572
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Jumlah ketujuh harga 116.000, termurah Teh tarik 12.000, dan termahal Latte 22.000. Rata-ratanya dihitung dari jumlah dibagi banyaknya elemen, yaitu 16.571,43 rupiah bila dibulatkan. Ingat dari sub-bab 2.1 bahwa pembagian selalu menghasilkan float, sehingga rata-ratanya punya banyak angka di belakang titik.',
      ),

      h2('3. Mengurutkan'),
      code(
        'python',
        `
        sorted(harga)
        harga
        sorted(harga, reverse=True)
        `,
        { caption: 'Tiga baris dijalankan di tiga sel terpisah' },
      ),
      code(
        'text',
        `
        [12000, 13000, 15000, 16000, 18000, 20000, 22000]
        [18000, 15000, 22000, 12000, 13000, 16000, 20000]
        [22000, 20000, 18000, 16000, 15000, 13000, 12000]
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Baris kedua membuktikan bahwa `sorted` tidak menyentuh list aslinya. `harga` tetap berurutan menurut kode menu. Argumen `reverse=True` membalik urutannya menjadi dari terbesar. Bila memang ingin mengubah list aslinya, pakai method `sort()`, seperti contoh berikut.',
      ),
      code(
        'python',
        `
        menu = ["Kopi susu", "Americano", "Latte"]
        menu.append("Teh tarik")
        menu.sort()
        menu
        `,
      ),
      code('text', `['Americano', 'Kopi susu', 'Latte', 'Teh tarik']`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Teks diurutkan menurut abjad, sehingga Americano naik ke depan. Untuk mencari isi, `"Latte" in menu` menghasilkan `True`, dan `menu.index("Latte")` menghasilkan 2, yaitu posisinya setelah diurutkan.',
      ),

      h2('4. Dua nama, satu list'),
      p(
        'Bagian ini menjebak bahkan programmer berpengalaman. Perhatikan apa yang terjadi pada `a`.',
      ),
      code(
        'python',
        `
        a = [18000, 15000]
        b = a
        b.append(22000)
        a
        `,
      ),
      code('text', `[18000, 15000, 22000]`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Yang ditambah adalah `b`, tetapi `a` ikut berubah. Baris `b = a` tidak menyalin list. Ia hanya menempelkan nama kedua pada list yang sama. Bayangkan satu kotak dengan dua label, apa pun yang dimasukkan lewat label `b` ada di kotak yang sama dengan label `a`. Perumpamaan ini berhenti berlaku pada teks dan angka. Keduanya tidak bisa diubah, sehingga dua label pada satu angka tidak pernah menimbulkan masalah.',
      ),
      code(
        'python',
        `
        a = [18000, 15000]
        c = a.copy()
        c.append(22000)
        a, c
        `,
      ),
      code('text', `([18000, 15000], [18000, 15000, 22000])`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Dengan `copy()`, `c` adalah kotak baru berisi salinan isinya, sehingga `a` tidak ikut berubah. Gunakan `copy()` setiap kali ingin mengubah list tanpa mengganggu aslinya. Masalah yang sama muncul lagi di pandas, dan Bab 4 membahas bagaimana pandas 3 menanganinya.',
      ),

      h2('5. List di dalam list, dan urutan huruf yang mengejutkan'),
      p(
        'Elemen list boleh berupa list lagi. Bentuk ini bisa menyimpan tabel kecil, satu list untuk setiap baris.',
      ),
      code(
        'python',
        `
        tabel = [["Kopi susu", 18000], ["Americano", 15000], ["Latte", 22000]]
        tabel[1], tabel[1][0], tabel[2][1]
        `,
      ),
      code('text', `(['Americano', 15000], 'Americano', 22000)`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        '`tabel[1]` mengambil baris kedua. `tabel[1][0]` mengambil baris kedua, lalu elemen pertamanya. Bacanya dari kiri ke kanan, baris dulu, baru kolom. `len(tabel), len(tabel[0])` menghasilkan `(3, 2)`, yaitu tiga baris dan dua kolom. Inilah bentuk paling sederhana dari tabel, dan Bab 3 memperlihatkan bagaimana NumPy menyimpan bentuk seperti ini sebagai array dua dimensi.',
      ),
      p(
        'Satu hal tentang mengurutkan teks layak diketahui sejak sekarang, karena nama menu yang diketik kasir jarang seragam huruf besar kecilnya.',
      ),
      code(
        'python',
        `
        sorted(["Latte", "americano", "Kopi susu"])
        sorted(["Latte", "americano", "Kopi susu"], key=str.lower)
        `,
        { caption: 'Dua baris dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        ['Kopi susu', 'Latte', 'americano']
        ['americano', 'Kopi susu', 'Latte']
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tanpa pengaturan, semua nama berhuruf awal kapital diurutkan lebih dulu, baru yang berhuruf awal kecil, sehingga americano terlempar ke paling belakang. Argumen `key=str.lower` meminta Python membandingkan versi huruf kecil setiap nama, tanpa mengubah nama aslinya. Hasilnya urutan abjad seperti yang diharapkan manusia, dan tulisan aslinya tetap utuh. Dokumentasi Sorting Techniques memberi contoh yang sama dengan `str.casefold`, versi yang lebih teliti untuk huruf di luar abjad Inggris.',
      ),

      h2('Coba sendiri'),
      p(
        'Tanpa menjalankan dulu, tebak isi `a` dan `c` pada kedua contoh di bagian 4 bila baris `c = a.copy()` diganti `c = a`. Lalu periksa jawabanmu.',
      ),
      table(
        ['Baris kedua', 'Isi `a` setelah append pada nama kedua'],
        [
          ['`b = a`', '`[18000, 15000, 22000]`, ikut berubah'],
          ['`c = a.copy()`', '`[18000, 15000]`, tidak berubah'],
        ],
        'Keduanya keluaran asli kernel Jupyter',
      ),
      p(
        'Bila tebakanmu untuk baris pertama adalah `[18000, 15000]`, kamu baru saja menemukan alasan kenapa bug jenis ini sulit dicari. Kodenya terlihat hanya mengubah satu nama, padahal yang berubah adalah data yang dipakai bersama.',
      ),

      h2('Rangkuman'),
      ul(
        'List menyimpan banyak nilai berurutan di dalam kurung siku. Index dan slicing-nya sama dengan teks.',
        '`len`, `sum`, `min`, dan `max` merangkum list angka. Rata-rata adalah `sum` dibagi `len`.',
        '`sorted()` membuat list baru yang terurut. `.sort()` mengubah list aslinya dan mengembalikan `None`.',
        '`append` menambah elemen di ujung. `in` dan `index` mencari elemen.',
        '`b = a` membuat dua nama untuk satu list yang sama. Pakai `copy()` untuk membuat salinan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin tahu hari apa penjualan cabang Bandung paling tinggi minggu lalu. Dimas menyusun dua list yang urutannya sama, satu untuk nama hari dan satu untuk penjualannya.',
      ),
      code(
        'python',
        `
        hari = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
        penjualan = [412000, 388000, 405000, 431000, 520000, 687000, 640000]
        terbesar = max(penjualan)
        terbesar, hari[penjualan.index(terbesar)]
        `,
      ),
      code('text', `(687000, 'Sabtu')`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`max` mencari angka terbesar, `index` mencari posisinya, dan posisi yang sama dipakai untuk mengambil nama hari. Total seminggu dan rata-rata hariannya juga satu baris, `sum(penjualan), round(sum(penjualan) / len(penjualan))`, yang menghasilkan `(3483000, 497571)`. Penjualan Sabtu sekitar 38 persen di atas rata-rata, temuan yang mendorong Bu Rina menambah satu barista di akhir pekan.',
      ),
      p(
        'Cara dua list sejajar ini punya kelemahan. Bila satu list diurutkan dan yang lain tidak, pasangan hari dan penjualan tertukar tanpa error. Tabel pandas menyimpan keduanya dalam satu baris, sehingga masalah ini hilang, dan itulah salah satu alasan Bab 4 memakai DataFrame.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        IndexError: list index out of range
        ValueError: list.index(x): x not in list
        TypeError: unsupported operand type(s) for +: 'int' and 'str'
        `,
        {
          caption:
            'Baris terakhir traceback asli dari harga[7], menu.index("Mocha"), dan sum(["18000", "15000"])',
        },
      ),
      p(
        'Error pertama muncul karena list tujuh elemen punya index 0 sampai 6, sehingga index 7 tidak ada. Error kedua muncul karena `index` mencari sesuatu yang tidak ada di list. Pesan Python 3.14 tidak menyebut nama yang dicari, hanya `x not in list`, jadi periksa ejaan dan huruf besar kecilnya sendiri. Pakai `"Mocha" in menu` lebih dulu bila belum yakin. Hasilnya `False`, tanpa error. Error ketiga muncul karena `sum` mulai dari angka 0 lalu mencoba menambahkan teks, yang tidak bisa.',
      ),
      code(
        'python',
        `
        hasil = menu.sort()
        print(hasil)
        `,
      ),
      code('text', `None`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Kasus ini tidak memunculkan error di tempatnya, dan itulah bahayanya. `sort()` mengurutkan `menu` lalu mengembalikan `None`, sehingga `hasil` berisi `None`. Error baru muncul belakangan, di baris lain yang memakai `hasil`, dan pesannya menyebut `NoneType` yang terlihat tidak berhubungan.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`IndexError: list index out of range`',
            'Index sama dengan atau lebih dari `len`',
            'Index terakhir adalah `len(list) - 1`, atau pakai index minus 1',
          ],
          [
            '`ValueError: list.index(x): x not in list`',
            'Elemen yang dicari tidak ada',
            'Periksa dulu dengan `in`',
          ],
          [
            "`unsupported operand type(s) for +: 'int' and 'str'`",
            'List berisi angka yang tersimpan sebagai teks',
            'Ubah setiap elemen dengan `int()`, dibahas di sub-bab 2.6',
          ],
          [
            'Nilai `None` muncul entah dari mana',
            'Hasil `sort()` atau `append()` disimpan ke nama',
            'Pakai `sorted()` bila butuh list baru',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          ['`urut = harga.sort()`', 'Seperti memanggil fungsi lain', '`urut` berisi `None`'],
          [
            '`salinan = harga` lalu mengubah salinan',
            'Terlihat seperti menyalin',
            'Data asli ikut berubah',
          ],
          [
            'Menyimpan data berpasangan dalam dua list terpisah',
            'Mudah dibuat',
            'Urutan keduanya bisa tergeser tanpa error',
          ],
          [
            'Mencampur angka dan teks dalam satu list',
            'Python mengizinkannya',
            '`sum`, `min`, dan `sorted` gagal atau memberi hasil aneh',
          ],
        ],
      ),
      p(
        'Dua baris pertama punya akar yang sama, yaitu list bersifat mutable. Setiap kali hasil sebuah perintah terlihat aneh, tanyakan dulu apakah perintah itu membuat list baru atau mengubah list yang sudah ada.',
      ),
      callout(
        'info',
        'Satu list, satu jenis data',
        'Python mengizinkan `["Kopi susu", 18000, True]` dalam satu list, dan kernel menampilkannya tanpa keluhan. Untuk data, hindari campuran seperti itu. Simpan satu jenis keterangan per list, seperti satu kolom di tabel, dan gabungkan keterangan yang berbeda dengan dict di sub-bab berikutnya.',
      ),

      references(
        {
          label: 'An Informal Introduction to Python, Lists',
          href: 'https://docs.python.org/3.14/tutorial/introduction.html',
          source: 'Python',
        },
        {
          label: 'Data Structures, More on Lists',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html',
          source: 'Python',
          note: 'Method list dan prinsip mengembalikan None',
        },
        {
          label: 'Sorting Techniques',
          href: 'https://docs.python.org/3.14/howto/sorting.html',
          source: 'Python',
        },
        {
          label: 'Built-in Functions',
          href: 'https://docs.python.org/3.14/builtins/functions.html',
          source: 'Python',
          note: 'len, sum, min, max, dan sorted',
        },
      ),
    ],
  ),

  written(
    'dict',
    'Dict, Pasangan Kunci dan Nilai',
    10,
    'Mencari nilai lewat nama alih-alih posisi dengan dict, menangani kunci yang tidak ada, mengubah isinya, dan menyusun transaksi sebagai list berisi dict yang langsung bisa menjadi tabel pandas.',
    [
      p(
        'Dengan list, harga Latte diambil lewat posisinya, `harga[2]`. Dimas harus ingat bahwa Latte ada di posisi ketiga, dan bila Bu Rina menyisipkan menu baru di depan, semua posisi bergeser. Di jalur Spreadsheet masalah ini diselesaikan dengan `VLOOKUP`, yaitu mencari harga lewat nama menu, bukan lewat nomor baris.',
      ),
      p(
        'Python punya struktur data yang dibuat persis untuk itu, yaitu dict. Isinya pasangan kunci dan nilai, seperti kamus yang memasangkan kata dengan artinya. Sub-bab ini mengajarkan dict dari pencarian sederhana sampai menyusun data transaksi yang langsung bisa diubah menjadi tabel pandas.',
      ),

      terms(
        {
          term: 'dict',
          meaning:
            'Singkatan dictionary, artinya kamus, dibaca "dik". Ditulis di antara kurung kurawal berisi pasangan kunci dan nilai, misalnya `{"Latte": 22000}`. Nilai diambil lewat kuncinya, `harga_menu["Latte"]`, bukan lewat posisinya.',
        },
        {
          term: 'key (kunci)',
          meaning:
            'Bagian kiri setiap pasangan, yang dipakai untuk mencari. Di `harga_menu`, kuncinya nama menu. Kunci harus unik, dan bila ditulis dua kali, yang terakhir menang. Kunci juga membedakan huruf besar kecil, sehingga `"latte"` dan `"Latte"` adalah dua kunci berbeda.',
        },
        {
          term: 'value (nilai)',
          meaning:
            'Bagian kanan setiap pasangan, yaitu yang dicari. Di `harga_menu` nilainya harga. Nilai boleh apa saja, termasuk list atau dict lain.',
        },
        {
          term: 'get',
          meaning:
            'Method untuk mengambil nilai tanpa error bila kuncinya tidak ada. `harga_menu.get("Mocha")` menghasilkan `None`, dan `harga_menu.get("Mocha", 0)` menghasilkan 0. Praktis, tetapi berbahaya bila dipakai sembarangan, seperti terlihat di bagian error.',
        },
        {
          term: 'insertion order',
          meaning:
            'Urutan saat pasangan dimasukkan. Dokumentasi Python menyebut dict mempertahankan urutan ini, dan mengubah nilai sebuah kunci tidak mengubah urutannya. Karena itu dict ditampilkan dalam urutan yang sama dengan saat ditulis.',
        },
        {
          term: 'record',
          meaning:
            'Satu baris data yang memuat beberapa keterangan sekaligus, misalnya satu transaksi berisi tanggal, cabang, menu, dan jumlah. Di Python, record biasa disimpan sebagai dict, dan banyak record sebagai list berisi dict. Istilah ini umum di dunia data, bukan kata kunci Python.',
        },
      ),

      h2('1. Membuat dan membaca dict'),
      code(
        'python',
        `
        harga_menu = {"Kopi susu": 18000, "Americano": 15000, "Latte": 22000}
        harga_menu["Latte"]
        `,
      ),
      code('text', `22000`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Setiap pasangan ditulis kunci, titik dua, lalu nilai, dan antar pasangan dipisah koma. Membaca nilainya memakai kurung siku seperti list, tetapi isinya kunci, bukan nomor posisi. Tidak peduli Latte ditulis pertama atau terakhir, `harga_menu["Latte"]` selalu memberi 22000.',
      ),

      h2('2. Kunci yang tidak ada'),
      code(
        'text',
        `
        ---------------------------------------------------------------------------
        KeyError                                  Traceback (most recent call last)
        Cell In[3], line 1
        ----> 1 harga_menu["Mocha"]

        KeyError: 'Mocha'
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Kopi Pagi belum menjual Mocha, sehingga kuncinya tidak ada dan Python menghentikan sel dengan `KeyError`. Ini jenis error yang sama dengan nama kolom pandas yang salah di sub-bab 1.5, karena kolom pandas juga dicari lewat kunci. Bila kunci yang hilang memang wajar terjadi, pakai `get`.',
      ),
      code(
        'python',
        `
        harga_menu.get("Mocha"), harga_menu.get("Mocha", 0)
        `,
      ),
      code('text', `(None, 0)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tanpa argumen kedua, `get` mengembalikan `None`. Dengan argumen kedua, ia mengembalikan nilai cadangan itu. Pilih nilai cadangan dengan hati-hati, karena angka 0 untuk harga yang tidak ditemukan berarti menu itu dianggap gratis.',
      ),

      h2('3. Mengubah isi dict'),
      table(
        ['Perintah', 'Isi `harga_menu` sesudahnya, keluaran asli kernel'],
        [
          [
            '`harga_menu["Teh tarik"] = 12000`',
            "`{'Kopi susu': 18000, 'Americano': 15000, 'Latte': 22000, 'Teh tarik': 12000}`",
          ],
          [
            '`harga_menu["Latte"] = 23000`',
            "`{'Kopi susu': 18000, 'Americano': 15000, 'Latte': 23000, 'Teh tarik': 12000}`",
          ],
          [
            '`del harga_menu["Teh tarik"]`',
            "`{'Kopi susu': 18000, 'Americano': 15000, 'Latte': 23000}`",
          ],
        ],
      ),
      p(
        'Menulis ke kunci yang belum ada menambah pasangan baru di ujung. Menulis ke kunci yang sudah ada mengganti nilainya, dan Latte tetap di posisinya, sesuai dokumentasi tentang insertion order. Perintah `del` menghapus pasangan. Setelah itu, `len(harga_menu)` memberi banyaknya pasangan, `list(harga_menu.keys())` memberi daftar kunci, dan `list(harga_menu.values())` memberi daftar nilai.',
      ),
      p(
        'Operator `in` pada dict hanya memeriksa kunci. Sebelum Teh tarik dihapus, `len(harga_menu), "Latte" in harga_menu, 23000 in harga_menu` menghasilkan `(4, True, False)`. Angka 23000 memang ada sebagai nilai, tetapi bukan sebagai kunci, sehingga hasilnya `False`.',
      ),

      h2('4. Satu transaksi sebagai dict'),
      code(
        'python',
        `
        transaksi = {"tanggal": "2026-08-01", "cabang": "Bandung", "menu": "Kopi susu", "jumlah": 3}
        transaksi["jumlah"] * harga_menu[transaksi["menu"]]
        `,
      ),
      code('text', `54000`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Dict tidak hanya untuk daftar harga. Ia juga cocok untuk menyimpan satu record, yaitu satu transaksi dengan beberapa keterangan. Baris kedua dibaca dari dalam ke luar. `transaksi["menu"]` menghasilkan `"Kopi susu"`, nilai itu dipakai sebagai kunci untuk `harga_menu`, menghasilkan 18000, lalu dikali jumlah 3.',
      ),

      h2('5. Dari list berisi dict ke tabel pandas'),
      code(
        'python',
        `
        penjualan = [
            {"cabang": "Bandung", "menu": "Kopi susu", "jumlah": 3},
            {"cabang": "Bogor", "menu": "Teh tarik", "jumlah": 2},
        ]
        penjualan[1]["menu"]
        `,
      ),
      code('text', `'Teh tarik'`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'List berisi dict adalah bentuk paling umum untuk menyimpan banyak record di Python biasa. `penjualan[1]` mengambil record kedua, lalu `["menu"]` mengambil menunya. Bentuk ini juga yang dihasilkan banyak sumber data, misalnya API yang mengirim JSON. pandas bisa mengubahnya langsung menjadi tabel.',
      ),
      code(
        'python',
        `
        import pandas as pd
        pd.DataFrame(penjualan)
        `,
      ),
      code(
        'text',
        `
            cabang       menu  jumlah
        0  Bandung  Kopi susu       3
        1    Bogor  Teh tarik       2
        `,
        { caption: 'Keluaran asli dari kernel Jupyter, pandas 3.1.0' },
      ),
      p(
        'Setiap dict menjadi satu baris, dan setiap kunci menjadi nama kolom. Bandingkan dengan cicipan sub-bab 1.1, yang membuat DataFrame dari satu dict berisi list per kolom. Keduanya sah. Pilih yang sesuai bentuk datamu, per baris atau per kolom.',
      ),

      h2('6. Dict di dalam dict, dan update'),
      p(
        'Satu menu punya lebih dari satu keterangan, yaitu nama, harga, dan kategori. Nilai dict boleh berupa dict lagi, sehingga semua keterangan sebuah menu tersimpan di bawah kodenya.',
      ),
      code(
        'python',
        `
        menu_info = {
            "KP-01": {"nama": "Kopi susu", "harga": 18000, "kategori": "Kopi"},
            "TH-01": {"nama": "Teh tarik", "harga": 12000, "kategori": "Teh"},
        }
        menu_info["TH-01"]["harga"], menu_info["KP-01"]["kategori"]
        `,
      ),
      code('text', `(12000, 'Kopi')`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Sama seperti list di dalam list, bacanya dari kiri. `menu_info["TH-01"]` mengambil dict keterangan teh tarik, lalu `["harga"]` mengambil harganya. Bentuk dict bersarang ini juga bentuk data JSON yang dikirim banyak API, sehingga kamu akan sering menemuinya di luar jalur ini.',
      ),
      code(
        'python',
        `
        harga_kode = {"KP-01": 18000, "KP-02": 15000}
        harga_kode.update({"KP-01": 19000, "KP-04": 23000})
        harga_kode
        `,
      ),
      code('text', `{'KP-01': 19000, 'KP-02': 15000, 'KP-04': 23000}`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        "`update` menerima dict lain dan menerapkan setiap pasangannya. Kunci yang sudah ada diganti nilainya, yaitu KP-01 naik menjadi 19000, dan kunci yang belum ada ditambahkan, yaitu KP-04. Satu perintah ini berguna saat Bu Rina mengirim daftar perubahan harga bulanan. Setelah itu `list(harga_kode.items())` menampilkan semua pasangan sebagai `[('KP-01', 19000), ('KP-02', 15000), ('KP-04', 23000)]`, bentuk yang dipakai perulangan di sub-bab 2.6.",
      ),
      p(
        'Sampai di sini kamu punya dua wadah, list dan dict, dan pertanyaan yang wajar adalah kapan memakai yang mana. Jawabannya bergantung pada cara data itu akan dicari.',
      ),
      table(
        ['Kebutuhan', 'Pilih', 'Alasannya'],
        [
          [
            'Deretan nilai sejenis yang urutannya penting, seperti penjualan per hari',
            'list',
            'Diambil lewat posisi, mudah dijumlah dan diurutkan',
          ],
          [
            'Mencari nilai lewat nama atau kode, seperti harga per kode menu',
            'dict',
            'Diambil lewat kunci, tidak terpengaruh urutan',
          ],
          [
            'Satu record dengan beberapa keterangan, seperti satu transaksi',
            'dict',
            'Setiap keterangan punya nama sendiri',
          ],
          [
            'Banyak record, seperti semua transaksi hari ini',
            'list berisi dict',
            'Langsung bisa menjadi DataFrame pandas',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Mulai dari `harga_menu = {"Kopi susu": 18000, "Americano": 15000, "Latte": 23000}`. Tebak hasil kedua ekspresi berikut.',
      ),
      table(
        ['Ekspresi', 'Jawaban, keluaran asli kernel'],
        [
          [
            '`harga_menu.get("Latte"), harga_menu.get("latte", "tidak ada")`',
            "`(23000, 'tidak ada')`",
          ],
          ['`{"Latte": 22000, "Latte": 23000}`', "`{'Latte': 23000}`"],
        ],
      ),
      p(
        'Baris pertama mengingatkan bahwa kunci membedakan huruf besar kecil. Baris kedua memperlihatkan bahwa kunci yang ditulis dua kali tidak memunculkan error. Nilai yang ditulis terakhir menimpa yang pertama tanpa peringatan, sehingga salah ketik saat menyusun dict besar bisa menghilangkan data diam-diam.',
      ),

      h2('Rangkuman'),
      ul(
        'Dict menyimpan pasangan kunci dan nilai di dalam kurung kurawal. Nilai dicari lewat kunci, bukan posisi.',
        'Kunci yang tidak ada menghasilkan `KeyError`. `get(kunci, cadangan)` mengembalikan cadangan tanpa error.',
        'Menulis ke kunci baru menambah pasangan, ke kunci lama mengganti nilai, dan `del` menghapus.',
        '`in` pada dict hanya memeriksa kunci. Dict mempertahankan urutan saat pasangan dimasukkan.',
        'List berisi dict menyimpan banyak record, dan `pd.DataFrame` mengubahnya menjadi tabel.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Mesin kasir hanya mencatat kode menu, bukan harganya. Dimas membuat dict harga per kode, padanan tabel lookup di sub-bab [VLOOKUP exact match](/kelas/spreadsheet-mahir/lookup/vlookup-exact-match) jalur Spreadsheet.',
      ),
      code(
        'python',
        `
        harga_kode = {"KP-01": 18000, "KP-02": 15000, "KP-03": 22000, "TH-01": 12000,
                      "TH-02": 13000, "MK-01": 16000, "MK-02": 20000}
        3 * harga_kode["KP-01"] + 2 * harga_kode["TH-01"]
        `,
      ),
      code('text', `78000`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tiga kopi susu dan dua teh tarik bernilai 78.000. Bila harga kopi susu naik, cukup satu nilai di `harga_kode` yang diubah. Dimas menyimpan dict ini di sel pengaturan paling atas notebook, sesuai pola sub-bab 1.4, sehingga semua perhitungan memakai satu sumber harga yang sama.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Suatu hari kasir Bogor mencatat kode `KP-09`, padahal kode itu tidak ada di menu. Dimas sempat menulis versi yang aman dari error memakai `get`.',
      ),
      code(
        'python',
        `
        3 * harga_kode.get("KP-01", 0) + 2 * harga_kode.get("KP-09", 0)
        `,
      ),
      code('text', `54000`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Tidak ada error, dan angkanya terlihat wajar. Padahal dua barang dari transaksi itu dihitung gratis, karena kode yang tidak dikenal diberi harga cadangan 0. Versi tanpa `get` justru lebih jujur, karena langsung berhenti.',
      ),
      code(
        'text',
        `
        KeyError                                  Traceback (most recent call last)
        Cell In[17], line 1
        ----> 1 3 * harga_kode["KP-01"] + 2 * harga_kode["KP-09"]

        KeyError: 'KP-09'
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Error ini memberi tahu dengan tepat kode mana yang bermasalah, sehingga Dimas bisa menanyakannya ke kasir. Aturannya, pakai `get` dengan nilai cadangan hanya bila nilai cadangan itu memang benar secara bisnis, misalnya diskon 0 untuk pelanggan bukan member. Untuk harga, biarkan error muncul.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`KeyError: 'Mocha'`",
            'Kunci tidak ada di dict',
            'Periksa dengan `in`, atau tambahkan kuncinya',
          ],
          [
            "`KeyError: 'latte'`",
            'Huruf besar kecil kunci berbeda',
            'Bersihkan teks kuncinya dulu, sub-bab 2.2',
          ],
          [
            'Tidak ada error, total lebih kecil dari seharusnya',
            '`get` dengan cadangan 0 menutupi kunci yang hilang',
            'Pakai kurung siku untuk data yang wajib ada',
          ],
          [
            'Tidak ada error, satu pasangan hilang',
            'Kunci yang sama ditulis dua kali',
            'Periksa `len` dict dengan jumlah yang diharapkan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `get(kunci, 0)` di mana-mana',
            'Kode tidak pernah error lagi',
            'Data yang salah lolos tanpa tanda',
          ],
          [
            'Memeriksa nilai dengan `in`',
            '`in` bekerja pada list',
            'Pada dict, `in` hanya memeriksa kunci',
          ],
          [
            'Mencari lewat posisi di list',
            'Data sudah tersusun rapi',
            'Posisi bergeser saat ada data baru di tengah',
          ],
          [
            'Mengetik kunci teks dengan ejaan berbeda-beda',
            'Isinya sama di mata',
            'Setiap ejaan menjadi kunci terpisah',
          ],
        ],
      ),
      p(
        'Baris pertama adalah versi dict dari pelajaran sub-bab 1.5 tentang `float("18.000")`. Kode yang tidak pernah error bukan tanda kode yang benar. Kadang error adalah satu-satunya hal yang memberi tahu bahwa datanya bermasalah.',
      ),
      callout(
        'tip',
        'Kurung siku untuk data wajib, get untuk data opsional',
        'Harga, kode, dan nama kolom adalah data wajib, jadi ambil dengan kurung siku dan biarkan `KeyError` menghentikan pekerjaan bila ada yang hilang. Keterangan opsional, seperti nomor member yang boleh kosong, boleh diambil dengan `get`.',
      ),

      references(
        {
          label: 'Data Structures, Dictionaries',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html',
          source: 'Python',
        },
        {
          label: 'Built-in Types, Mapping Types',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html',
          source: 'Python',
          note: 'get, del, keys, values, dan urutan penyisipan',
        },
        {
          label: 'pandas.DataFrame',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.html',
          source: 'pandas',
        },
        {
          label: 'Intro to data structures',
          href: 'https://pandas.pydata.org/docs/user_guide/dsintro.html',
          source: 'pandas',
          note: 'Membuat DataFrame dari list berisi dict dan dari dict berisi list',
        },
      ),
    ],
  ),

  written(
    'kondisi',
    'Kondisi, Memutuskan dengan if',
    11,
    'Membuat pertanyaan ya atau tidak dengan operator perbandingan, memilih jalan dengan if, elif, dan else, menggabungkan syarat dengan and, or, dan not, serta mengenali nilai yang dianggap salah oleh Python.',
    [
      p(
        'Kopi Pagi punya program member dengan diskon bertingkat, sama dengan tabel diskon di jalur Spreadsheet. Belanja minimal 50.000 mendapat 5 persen, minimal 100.000 mendapat 10 persen, dan minimal 200.000 mendapat 15 persen. Di bawah 50.000 tidak ada diskon. Kasir menghitungnya di kepala, dan sesekali salah tingkat.',
      ),
      p(
        'Aturan seperti ini adalah keputusan, yaitu bila sesuatu benar lakukan ini, bila tidak lakukan itu. Di Python keputusan ditulis dengan `if`. Sub-bab ini membangun aturan diskon itu langkah demi langkah, sekaligus memperlihatkan tiga kesalahan logika yang tidak memunculkan error sama sekali tetapi menghasilkan diskon yang salah.',
      ),

      terms(
        {
          term: 'bool (boolean)',
          meaning:
            'Jenis nilai yang hanya punya dua kemungkinan, `True` atau `False`, dibaca "bul". Huruf awalnya wajib kapital, karena `true` dengan huruf kecil bukan nilai bool melainkan nama yang belum dibuat. Hasil setiap perbandingan, misalnya `harga > 20000`, adalah bool.',
        },
        {
          term: 'operator perbandingan',
          meaning:
            '`==` sama dengan, `!=` tidak sama dengan, `>` lebih dari, `<` kurang dari, `>=` minimal, dan `<=` maksimal. Perhatikan `==` terdiri dari dua tanda sama dengan, berbeda dengan `=` yang menyimpan nilai.',
        },
        {
          term: 'if, elif, else',
          meaning:
            '`if` menjalankan blok kode bila syaratnya `True`. `elif`, singkatan else if, memeriksa syarat berikutnya bila syarat sebelumnya `False`. `else` dijalankan bila tidak ada syarat yang terpenuhi. Python memeriksa dari atas dan berhenti di syarat pertama yang benar.',
        },
        {
          term: 'blok dan indentasi',
          meaning:
            'Baris-baris yang menjorok ke dalam di bawah `if` adalah blok miliknya. Dokumentasi Python menyebut indentasi sebagai cara Python mengelompokkan perintah. Baris yang kembali rata kiri sudah berada di luar `if`. Materi ini memakai empat spasi untuk setiap tingkat.',
        },
        {
          term: 'and, or, not',
          meaning:
            '`and` bernilai `True` bila kedua syarat benar, `or` bila salah satunya benar, dan `not` membalik benar menjadi salah. Ketiganya ditulis sebagai kata bahasa Inggris, bukan simbol.',
        },
        {
          term: 'truthy dan falsy',
          meaning:
            'Sebutan untuk nilai bukan bool yang diperlakukan sebagai benar atau salah di dalam `if`. Dokumentasi Python menyebut `None`, `False`, angka nol, dan kumpulan kosong seperti teks kosong dan list kosong sebagai salah. Semua nilai lain dianggap benar, termasuk teks `"0"`.',
        },
      ),

      h2('1. Pertanyaan ya atau tidak'),
      code(
        'python',
        `
        harga = 22000
        harga > 20000
        `,
      ),
      code('text', `True`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Perbandingan menghasilkan nilai bool. `type(harga > 20000)` menghasilkan `bool`. Dengan harga yang sama, `harga == 22000, harga != 22000, harga >= 22000` menghasilkan `(True, False, True)`. Ingat bahwa `>=` termasuk batasnya sendiri, sehingga 22000 lebih dari atau sama dengan 22000 bernilai benar. Dalam aturan diskon, kata minimal berarti `>=`.',
      ),

      h2('2. if dan else'),
      code(
        'python',
        `
        harga = 15000
        if harga > 20000:
            print("Menu premium")
        else:
            print("Menu reguler")
        `,
      ),
      code('text', `Menu reguler`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Ada tiga hal yang wajib ada. Titik dua di akhir baris `if` dan `else`, baris blok yang menjorok ke dalam, dan `else` yang sejajar dengan `if`. Karena 15000 tidak lebih dari 20000, blok `if` dilewati dan blok `else` dijalankan. Bila `harga` 22000, yang tercetak `Menu premium`. `else` boleh tidak ditulis. Tanpa `else`, tidak terjadi apa-apa saat syaratnya salah.',
      ),

      h2('3. Banyak tingkat dengan elif'),
      code(
        'python',
        `
        total = 75000
        if total >= 200000:
            diskon = 0.15
        elif total >= 100000:
            diskon = 0.10
        elif total >= 50000:
            diskon = 0.05
        else:
            diskon = 0
        diskon, total * (1 - diskon)
        `,
      ),
      code('text', `(0.05, 71250.0)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Python memeriksa syarat dari atas ke bawah. 75000 tidak minimal 200000, tidak minimal 100000, tetapi minimal 50000, sehingga diskonnya 0,05 dan pemeriksaan berhenti di situ. Total setelah diskon 71.250. Urutan dari tingkat tertinggi ke terendah ini disengaja. Studi kasus di bawah memperlihatkan apa yang terjadi bila urutannya dibalik.',
      ),

      h2('4. Menggabungkan syarat'),
      p(
        'Kopi Pagi Bogor ingin memberi promo sarapan untuk pembelian sebelum jam 10. Syaratnya dua, cabangnya Bogor dan jamnya kurang dari 10.',
      ),
      code(
        'python',
        `
        cabang = "Bogor"
        jam = 8
        cabang == "Bogor" and jam < 10
        `,
      ),
      code('text', `True`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      code(
        'python',
        `
        jam = 14
        cabang == "Bogor" and jam < 10, cabang == "Bogor" or jam < 10, not jam < 10
        `,
      ),
      code('text', `(False, True, True)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Pada jam 14, `and` bernilai salah karena syarat jam tidak terpenuhi. `or` bernilai benar karena cabangnya Bogor, satu syarat sudah cukup. `not jam < 10` membalik salah menjadi benar. Untuk promo sarapan, yang tepat jelas `and`, karena kedua syarat harus terpenuhi bersamaan.',
      ),

      h2('5. None dan nilai yang dianggap salah'),
      code(
        'python',
        `
        member = None
        member is None
        bool(0), bool(""), bool([]), bool("0"), bool(" ")
        `,
        { caption: 'Dua baris terakhir dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        True
        (False, False, False, True, True)
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Pelanggan bukan member bisa dicatat dengan `member = None`, dan cara memeriksanya adalah `is None`. Baris kedua memperlihatkan nilai mana yang dianggap salah. Angka nol, teks kosong, dan list kosong dianggap salah, sesuai dokumentasi Python tentang truth value testing. Tetapi teks `"0"` dan teks berisi satu spasi dianggap benar, karena keduanya bukan teks kosong. Ini penting saat data dibaca dari file, karena angka nol yang tersimpan sebagai teks `"0"` akan lolos pemeriksaan `if`.',
      ),

      h2('6. Kondisi satu baris, perbandingan berantai, dan daftar uji batas'),
      p('Untuk pilihan dua arah yang sederhana, Python punya bentuk satu baris.'),
      code(
        'python',
        `
        harga = 22000
        status = "premium" if harga > 20000 else "reguler"
        status
        `,
      ),
      code('text', `'premium'`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Bacanya, status adalah premium bila harga lebih dari 20000, selain itu reguler. Bentuk ini cocok untuk memberi label, dan sebaiknya tidak dipakai untuk lebih dari dua pilihan, karena cepat menjadi sulit dibaca.',
      ),
      p(
        'Python juga mengizinkan perbandingan berantai seperti di matematika. `50000 <= total < 100000` berarti total minimal 50000 dan kurang dari 100000. Dengan `total = 75000`, ekspresi `50000 <= total < 100000, 100000 <= total < 200000` menghasilkan `(True, False)`. Bentuk ini sangat jelas untuk menyatakan satu rentang tingkat.',
      ),
      table(
        ['Total belanja', 'Diskon dari aturan di bagian 3', 'Catatan'],
        [
          ['49999', '0', 'Satu rupiah di bawah tingkat pertama'],
          ['50000', '0.05', 'Tepat di batas, masuk tingkat 5 persen'],
          ['99999', '0.05', 'Satu rupiah di bawah tingkat kedua'],
          ['100000', '0.1', 'Tepat di batas, masuk tingkat 10 persen'],
          ['199999', '0.1', 'Satu rupiah di bawah tingkat ketiga'],
          ['200000', '0.15', 'Tepat di batas, masuk tingkat 15 persen'],
        ],
        'Keluaran asli kernel Jupyter, dihitung dengan aturan yang sama dalam bentuk fungsi dari sub-bab 2.7',
      ),
      p(
        'Enam angka ini adalah daftar uji yang lengkap untuk aturan diskon Kopi Pagi. Setiap batas diuji dari dua sisi, tepat di batas dan satu rupiah di bawahnya. Bila suatu hari aturannya ditulis ulang, cukup jalankan keenam angka ini lalu bandingkan dengan tabel. Sub-bab 2.7 memperlihatkan cara meminta Python membandingkannya sendiri.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan aturan diskon di bagian 3, tebak diskon untuk empat total belanja berikut. Perhatikan total yang tepat di batas tingkat.',
      ),
      table(
        ['Total belanja', 'Diskon yang benar'],
        [
          ['30000', '0'],
          ['75000', '0.05'],
          ['150000', '0.1'],
          ['200000', '0.15'],
        ],
        'Keluaran asli kernel Jupyter dari aturan yang sama, ditulis sebagai fungsi di sub-bab 2.7',
      ),
      p(
        'Total 200000 tepat di batas, dan karena syaratnya `>=`, ia masuk tingkat 15 persen. Bila syaratnya ditulis `>`, total 200000 hanya mendapat 10 persen. Satu tanda sama dengan menentukan diskon pelanggan yang belanjanya tepat di batas.',
      ),

      h2('Rangkuman'),
      ul(
        'Perbandingan menghasilkan bool, yaitu `True` atau `False`. `==` membandingkan, `=` menyimpan.',
        '`if`, `elif`, dan `else` memilih blok yang dijalankan. Python berhenti di syarat pertama yang benar.',
        'Blok ditandai titik dua dan indentasi. Indentasi adalah aturan bahasa, bukan kerapian.',
        '`and` butuh semua syarat benar, `or` cukup satu, dan `not` membalik.',
        'Nol, teks kosong, list kosong, dan `None` dianggap salah. Teks `"0"` dianggap benar.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kasir baru menulis ulang aturan diskon dari ingatan dan mengurutkannya dari tingkat terendah, karena terasa lebih alami.',
      ),
      code(
        'python',
        `
        total = 150000
        if total >= 50000:
            diskon = 0.05
        elif total >= 100000:
            diskon = 0.10
        else:
            diskon = 0
        diskon
        `,
      ),
      code('text', `0.05`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Belanja 150.000 seharusnya mendapat 10 persen, tetapi kodenya memberi 5 persen. Penyebabnya, 150000 sudah memenuhi syarat pertama, minimal 50000, sehingga Python berhenti di situ dan tidak pernah memeriksa syarat kedua. Tidak ada error. Kesalahan ini hanya terlihat bila seseorang mencoba total di atas 100.000 lalu membandingkan dengan aturan tertulis.',
      ),
      p(
        'Perbaikannya adalah urutan dari tingkat tertinggi, seperti di bagian 3. Aturan umumnya, saat syarat-syarat saling tumpang tindih, periksa yang paling sempit lebih dulu. Lalu uji setiap batas tingkat, seperti di bagian Coba sendiri, karena di batas itulah kesalahan seperti ini bersembunyi.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
          Cell In[11], line 1
            if harga = 15000:
               ^
        SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        "Python menolak `=` di dalam `if` dan menyarankan `==`. Berbeda dengan saran nama di sub-bab 1.5 yang tidak muncul di kernel Jupyter, saran untuk SyntaxError ini muncul. Saran kedua, `:=`, adalah operator lanjutan yang tidak dipakai di jalur ini, jadi pilih `==`. Bila baris di bawah `if` lupa menjorok, pesannya `IndentationError: expected an indented block after 'if' statement on line 1`, sama seperti di sub-bab 1.5.",
      ),
      p(
        'Kesalahan logika yang paling licin justru tidak memunculkan error. Dimas ingin menandai cabang Bogor dan Bandung, lalu menulis syaratnya seperti kalimat sehari-hari.',
      ),
      code(
        'python',
        `
        cabang = "Depok"
        if cabang == "Bogor" or "Bandung":
            print("Cabang Jawa Barat bagian selatan")
        cabang == "Bogor" or "Bandung"
        `,
        { caption: 'Baris terakhir dijalankan di sel terpisah' },
      ),
      code(
        'text',
        `
        Cabang Jawa Barat bagian selatan
        'Bandung'
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Untuk cabang Depok pun pesannya tercetak. Python membaca syarat itu sebagai `(cabang == "Bogor") or "Bandung"`. Bagian kiri bernilai `False`, sehingga `or` mengembalikan bagian kanan, yaitu teks `"Bandung"`. Teks yang tidak kosong dianggap benar, jadi `if` selalu dijalankan. Penulisan yang benar adalah `cabang in ["Bogor", "Bandung"]`, yang untuk Depok menghasilkan `False`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Maybe you meant '==' or ':=' instead of '='?`",
            '`=` dipakai untuk membandingkan',
            'Ganti dengan `==`',
          ],
          [
            '`IndentationError: expected an indented block`',
            'Blok `if` tidak menjorok',
            'Tambahkan empat spasi di awal baris blok',
          ],
          [
            'Tidak ada error, diskon terlalu kecil',
            'Syarat diurutkan dari tingkat terendah',
            'Urutkan dari tingkat tertinggi, uji setiap batas',
          ],
          [
            'Tidak ada error, `if` selalu dijalankan',
            '`x == "a" or "b"` dibaca sebagai dua bagian',
            'Pakai `x in ["a", "b"]`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `if x == "a" or "b"`',
            'Terdengar seperti kalimat biasa',
            'Syaratnya selalu benar',
          ],
          [
            'Mengurutkan tingkat dari terendah',
            'Urutan naik terasa wajar',
            'Tingkat tinggi tidak pernah tercapai',
          ],
          [
            'Memakai `>` untuk kata minimal',
            'Lebih dari terasa sama dengan minimal',
            'Nilai tepat di batas tidak masuk tingkatnya',
          ],
          [
            'Memeriksa angka dari file dengan `if jumlah:`',
            'Nol dianggap salah',
            'Teks `"0"` dianggap benar',
          ],
        ],
      ),
      p(
        'Ketiga baris pertama tidak pernah memunculkan error, dan karena itu hanya bisa ditangkap dengan menguji nilai di setiap batas. Biasakan menulis daftar kecil nilai uji, termasuk tepat di batas dan sedikit di bawah batas, lalu cocokkan hasilnya dengan aturan tertulis.',
      ),
      callout(
        'tip',
        'Uji batasnya, bukan tengahnya',
        'Total 75.000 hampir pasti benar di aturan mana pun. Yang membedakan aturan benar dan salah adalah 49.999, 50.000, 99.999, 100.000, dan 200.000. Kesalahan logika kondisi hampir selalu bersembunyi tepat di batas.',
      ),

      references(
        {
          label: 'More Control Flow Tools, if Statements',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html',
          source: 'Python',
        },
        {
          label: 'Built-in Types, Truth Value Testing',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html',
          source: 'Python',
          note: 'Daftar nilai yang dianggap salah, operator and, or, not, dan perbandingan',
        },
        {
          label: 'Expressions, Boolean operations',
          href: 'https://docs.python.org/3.14/reference/expressions.html',
          source: 'Python',
          note: 'Kenapa or mengembalikan salah satu nilainya, bukan selalu True atau False',
        },
      ),
    ],
  ),

  written(
    'perulangan',
    'Perulangan dan List Comprehension',
    11,
    'Mengulang langkah untuk setiap elemen dengan for, menjumlah dengan akumulator, memakai range, enumerate, zip, dan items, membuat list baru dengan list comprehension, dan menghentikan perulangan dengan break.',
    [
      p(
        'Satu struk Kopi Pagi bisa berisi lima baris belanja, dan satu hari berisi ratusan struk. Menulis perhitungan subtotal untuk setiap baris dengan tangan, seperti di sub-bab sebelumnya, jelas tidak mungkin. Yang dibutuhkan adalah cara menulis langkah sekali, lalu meminta Python mengulanginya untuk setiap baris.',
      ),
      p(
        'Itulah perulangan. Sub-bab ini mengajarkan `for` dan beberapa pembantunya, lalu list comprehension, cara singkat membuat list baru dari list lain. Di akhir sub-bab kamu akan menulis program struk lengkap dengan diskon member. Kamu juga akan melihat bahwa pandas melakukan perulangan seperti ini untukmu, yang menjadi alasan utama memakai pandas di Bab 4.',
      ),

      terms(
        {
          term: 'for',
          meaning:
            'Perintah untuk mengulang blok kode sekali untuk setiap elemen sebuah kumpulan. `for h in harga:` berarti untuk setiap elemen di `harga`, beri nama `h`, lalu jalankan blok di bawahnya. Nama `h` hanya kebiasaan penulis, bukan kata wajib.',
        },
        {
          term: 'iterasi',
          meaning:
            'Satu putaran perulangan. Perulangan atas list tiga elemen berjalan tiga iterasi. Istilah iterable dipakai untuk apa saja yang bisa diulang dengan `for`, misalnya list, teks, dict, dan `range`.',
        },
        {
          term: 'akumulator',
          meaning:
            'Variabel yang mengumpulkan hasil dari setiap iterasi, misalnya `total` yang dimulai dari 0 lalu ditambah setiap harga. Istilah ini bukan kata kunci Python, melainkan nama pola yang umum dipakai programmer.',
        },
        {
          term: 'range',
          meaning:
            'Fungsi bawaan yang membuat deret angka, misalnya `range(3)` berisi 0, 1, dan 2. Angka akhirnya tidak ikut, sama seperti slicing. `range(1, 6)` berisi 1 sampai 5, dan `range(0, 10, 2)` melompat dua-dua.',
        },
        {
          term: 'enumerate dan zip',
          meaning:
            '`enumerate` memberi nomor urut pada setiap elemen, `enumerate(menu, start=1)` mulai dari 1. `zip` memasangkan elemen dari dua list yang sejajar, sehingga nama menu dan harganya diulang bersama.',
        },
        {
          term: 'list comprehension',
          meaning:
            'Cara ringkas membuat list baru dari list lain dalam satu baris, misalnya `[h * 1.1 for h in harga]`. Dokumentasi Python menyebutnya cara ringkas membuat list. Bisa ditambah syarat di ujungnya untuk menyaring, misalnya `if h >= 18000`.',
        },
        {
          term: 'break dan while',
          meaning:
            '`break` menghentikan perulangan sebelum semua elemen selesai, biasanya setelah yang dicari ketemu. `while` mengulang selama sebuah syarat masih benar, dan berhenti hanya bila syaratnya menjadi salah, sehingga perlu hati-hati.',
        },
      ),

      h2('1. for untuk setiap elemen'),
      code(
        'python',
        `
        harga = [18000, 15000, 22000]
        for h in harga:
            print(h)
        `,
      ),
      code(
        'text',
        `
        18000
        15000
        22000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Blok di bawah `for` dijalankan tiga kali, sekali untuk setiap elemen, dan setiap kali `h` berisi elemen berikutnya. Aturannya sama dengan `if`, yaitu titik dua di akhir baris dan blok yang menjorok. Di dalam perulangan, hasil ekspresi tidak ditampilkan otomatis, sehingga perlu `print`.',
      ),

      h2('2. Menjumlah dengan akumulator'),
      code(
        'python',
        `
        total = 0
        for h in harga:
            total = total + h
        total
        `,
      ),
      code('text', `55000`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`total` dimulai dari 0 di luar perulangan. Di setiap iterasi nilainya ditambah satu harga, menjadi 18000, lalu 33000, lalu 55000. Baris `total` terakhir rata kiri, sehingga berada di luar perulangan dan hanya dijalankan sekali di akhir. Untuk sekadar menjumlah, `sum(harga)` dari sub-bab 2.3 tentu lebih singkat. Pola akumulator berguna saat setiap iterasi butuh langkah lebih rumit, seperti struk di studi kasus.',
      ),

      h2('3. range, enumerate, zip, dan items'),
      code(
        'python',
        `
        menu = ["Kopi susu", "Americano", "Latte"]
        for nomor, nama in enumerate(menu, start=1):
            print(nomor, nama)
        for nama, h in zip(menu, harga):
            print(f"{nama}: {h}")
        `,
        { caption: 'Kedua perulangan dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        1 Kopi susu
        2 Americano
        3 Latte
        Kopi susu: 18000
        Americano: 15000
        Latte: 22000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        '`enumerate` memberi dua nilai setiap iterasi, nomor dan elemennya, dan keduanya ditangkap oleh dua nama sekaligus, `nomor, nama`. `zip` memasangkan dua list sejajar dengan cara yang sama. Untuk dict, `harga_menu.items()` memberi pasangan kunci dan nilai, sehingga `for nama, h in harga_menu.items():` mencetak setiap menu beserta harganya. Lalu `list(range(1, 6)), list(range(0, 10, 2))` menghasilkan `([1, 2, 3, 4, 5], [0, 2, 4, 6, 8])`.',
      ),

      h2('4. List comprehension'),
      code(
        'python',
        `
        [h * 1.1 for h in harga]
        [round(h * 1.1) for h in harga]
        [h for h in harga if h >= 18000]
        `,
        { caption: 'Tiga baris dijalankan di tiga sel terpisah' },
      ),
      code(
        'text',
        `
        [19800.0, 16500.0, 24200.000000000004]
        [19800, 16500, 24200]
        [18000, 22000]
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Baris pertama dibaca, untuk setiap `h` di `harga`, hitung `h * 1.1`, lalu kumpulkan menjadi list baru. Hasilnya harga setelah naik 10 persen. Elemen ketiga memperlihatkan lagi masalah pecahan dari sub-bab 2.1, 22000 kali 1,1 menjadi `24200.000000000004`. Baris kedua membulatkan setiap hasil sehingga kembali menjadi bilangan bulat. Baris ketiga menyaring dengan `if`, sehingga hanya harga minimal 18000 yang masuk.',
      ),

      h2('5. Berhenti lebih awal dengan break, dan bahaya while'),
      code(
        'python',
        `
        for h in harga:
            if h > 20000:
                print("ketemu", h)
                break
        `,
      ),
      code('text', `ketemu 22000`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`break` menghentikan perulangan begitu menu di atas 20.000 ditemukan, sehingga sisa list tidak diperiksa. `while` bekerja berbeda. Ia mengulang selama syaratnya benar, dan di sinilah jebakannya.',
      ),
      code(
        'python',
        `
        stok = 5
        while stok > 0:
            stok = stok - 2
            print("sisa", stok)
        `,
      ),
      code(
        'text',
        `
        sisa 3
        sisa 1
        sisa -1
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Setiap putaran mengambil dua croissant. Saat stok tinggal 1, syarat `stok > 0` masih benar, sehingga dua croissant tetap diambil dan stok menjadi minus 1. Stok negatif tidak mungkin ada di dunia nyata. Bila pengurangnya diubah sehingga `stok` tidak pernah mencapai nol atau di bawahnya, `while` tidak akan pernah berhenti. Pakai Interrupt Kernel dari sub-bab 1.4 bila itu terjadi. Untuk data, `for` hampir selalu pilihan yang lebih aman.',
      ),

      h2('6. Menghitung kemunculan, dan melewati data rusak'),
      p(
        'Pertanyaan yang sangat sering muncul di data adalah berapa kali setiap nilai muncul. Perulangan dan dict dari sub-bab 2.4 menjawabnya bersama.',
      ),
      code(
        'python',
        `
        pesanan = ["Kopi susu", "Latte", "Kopi susu", "Teh tarik", "Kopi susu", "Latte"]
        hitung = {}
        for m in pesanan:
            hitung[m] = hitung.get(m, 0) + 1
        hitung
        `,
      ),
      code('text', `{'Kopi susu': 3, 'Latte': 2, 'Teh tarik': 1}`, {
        caption: 'Keluaran asli dari kernel Jupyter',
      }),
      p(
        'Di setiap iterasi, `hitung.get(m, 0)` mengambil hitungan menu itu sejauh ini, atau 0 bila menunya baru pertama kali muncul, lalu ditambah satu. Inilah pemakaian `get` dengan cadangan 0 yang memang benar secara bisnis, karena menu yang belum pernah dihitung memang muncul nol kali. Bandingkan dengan harga di sub-bab 2.4, tempat cadangan 0 justru menyembunyikan kesalahan. pandas punya satu method untuk pekerjaan ini, yang dibahas di Bab 4.',
      ),
      p(
        'Data kasir juga kadang memuat baris rusak, misalnya jumlah 0 atau minus karena salah ketik. `continue` melewati sisa blok untuk iterasi itu dan langsung lanjut ke elemen berikutnya.',
      ),
      code(
        'python',
        `
        baris_kasir = [3, 2, 0, -1, 1]
        total_gelas = 0
        for jumlah in baris_kasir:
            if jumlah <= 0:
                print("dilewati:", jumlah)
                continue
            total_gelas = total_gelas + jumlah
        total_gelas
        `,
      ),
      code(
        'text',
        `
        dilewati: 0
        dilewati: -1
        6
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Baris rusak tidak dihitung, tetapi juga tidak dibuang diam-diam, karena setiap baris yang dilewati dicetak. Kebiasaan ini penting. Data yang dilewati tanpa jejak membuat total tampak benar padahal ada yang hilang, dan kamu tidak akan pernah tahu berapa banyak.',
      ),
      p(
        'Seperti list, dict juga punya bentuk comprehension. `{m: h * 2 for m, h in {"Kopi susu": 18000, "Latte": 22000}.items()}` menghasilkan `{\'Kopi susu\': 36000, \'Latte\': 44000}`, yaitu harga dua gelas untuk setiap menu.',
      ),

      h2('Coba sendiri'),
      p(
        'Pindahkan `print(total)` ke dalam perulangan akumulator di bagian 2, lalu tebak apa yang tercetak.',
      ),
      code(
        'python',
        `
        total = 0
        for h in harga:
            total = total + h
            print(total)
        `,
      ),
      code(
        'text',
        `
        18000
        33000
        55000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Karena `print` kini menjorok, ia menjadi bagian blok dan dijalankan di setiap iterasi, sehingga total berjalan tercetak tiga kali. Satu tingkat indentasi mengubah apa yang dilakukan program. Trik ini juga berguna untuk mengintip isi akumulator saat hasil akhirnya terasa salah.',
      ),

      h2('Rangkuman'),
      ul(
        '`for x in kumpulan:` menjalankan blok sekali untuk setiap elemen.',
        'Akumulator dimulai di luar perulangan dan diperbarui di dalamnya.',
        '`range` membuat deret angka, `enumerate` memberi nomor, `zip` memasangkan dua list, dan `.items()` mengulang pasangan dict.',
        'List comprehension `[ekspresi for x in kumpulan if syarat]` membuat list baru dalam satu baris.',
        '`break` menghentikan perulangan. `while` mengulang selama syarat benar dan mudah berjalan terlalu jauh.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis program struk yang menghitung subtotal setiap baris, menjumlahkannya, lalu menerapkan diskon member dari sub-bab 2.5. Setiap baris belanja disimpan sebagai dict, sesuai sub-bab 2.4.',
      ),
      code(
        'python',
        `
        struk = [
            {"menu": "Kopi susu", "jumlah": 3, "harga": 18000},
            {"menu": "Croissant", "jumlah": 2, "harga": 20000},
            {"menu": "Latte", "jumlah": 1, "harga": 22000},
        ]
        total = 0
        for baris in struk:
            subtotal = baris["jumlah"] * baris["harga"]
            total = total + subtotal
            print(f"{baris['menu']:<12}{baris['jumlah']:>3} x {baris['harga']:>7,} = {subtotal:>8,}")
        print(f"{'Total':<27}{total:>8,}")
        `,
      ),
      code(
        'text',
        `
        Kopi susu     3 x  18,000 =   54,000
        Croissant     2 x  20,000 =   40,000
        Latte         1 x  22,000 =   22,000
        Total                       116,000
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Total 116.000 termasuk tingkat minimal 100.000, sehingga aturan diskon dari sub-bab 2.5 memberi 10 persen. Dimas menjalankan aturan yang sama di sel berikutnya, lalu menghitung `bayar = round(total * (1 - diskon))`, dan hasilnya `(0.1, 104400)`. Pelanggan membayar 104.400. Perulangan, dict, kondisi, dan f-string bekerja bersama di sini, dan itulah inti pemrograman data dengan Python biasa.',
      ),
      p(
        'Untuk satu struk, cara ini sudah cukup. Untuk ribuan transaksi, pandas melakukan perulangan seperti ini di dalam dirinya sendiri, dengan kode yang jauh lebih pendek. Sebagai cicipan, `pd.Series(harga) * 1.1` mengalikan setiap harga tanpa `for` sama sekali. Bab 3 dan 4 membahasnya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
          Cell In[15], line 1
            for h in harga
                          ^
        SyntaxError: expected ':'
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Titik dua yang terlupa di akhir baris `for`, sama dengan `if` di sub-bab 1.5. Yang lebih berbahaya adalah kesalahan indentasi yang tidak memunculkan error.',
      ),
      code(
        'python',
        `
        total = 0
        for h in harga:
            total = 0
            total = total + h
        total
        `,
      ),
      code('text', `22000`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Seharusnya 55000. Baris `total = 0` tidak sengaja ikut masuk ke dalam blok, sehingga total dikosongkan di awal setiap iterasi, dan yang tersisa hanya harga terakhir. Kode berjalan tanpa keluhan. Setiap kali hasil akumulator terlihat terlalu kecil, periksa apakah nilai awalnya berada di luar perulangan.',
      ),
      p(
        'Satu hal lagi tentang tampilan pandas. `pd.Series([18000, 15000, 22000]) * 1.1` menampilkan `24200.0`, seolah lebih bersih dari list comprehension. Padahal nilai yang tersimpan tetap `24200.000000000004`, dan dalam percobaan perbandingannya dengan `24200.0` menghasilkan `np.False_`. pandas hanya membulatkan tampilannya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`SyntaxError: expected ':'`",
            'Titik dua di akhir `for` terlupa',
            'Tambahkan titik dua',
          ],
          [
            'Tidak ada error, akumulator hanya berisi nilai terakhir',
            'Nilai awal ikut masuk ke dalam blok',
            'Pindahkan nilai awal ke atas `for`, rata kiri',
          ],
          [
            'Tidak ada error, stok atau saldo menjadi negatif',
            'Syarat `while` diperiksa sebelum pengurangan',
            'Periksa sisa sebelum mengurangi, atau pakai `for`',
          ],
          [
            'Sel tidak pernah selesai',
            '`while` yang syaratnya tidak pernah menjadi salah',
            'Interrupt Kernel, lalu perbaiki syaratnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menaruh nilai awal akumulator di dalam `for`',
            'Semua baris terkait jadi satu tempat',
            'Akumulator direset di setiap iterasi',
          ],
          [
            'Memakai `while` untuk mengolah list',
            'Terasa lebih bebas',
            'Mudah melewati batas atau tidak pernah berhenti',
          ],
          [
            'Menulis `for` untuk setiap perhitungan kolom',
            'Cara yang baru saja dipelajari',
            'pandas melakukannya dengan kode yang jauh lebih singkat',
          ],
          [
            'Mengubah list sambil mengulangnya',
            'Ingin langsung membuang elemen',
            'Elemen terlewat. Membuang 15000 dari `[18000, 15000, 15000, 22000]` dengan `remove` di dalam `for` menyisakan satu 15000',
          ],
        ],
      ),
      p(
        'Baris ketiga bukan berarti `for` tidak berguna. Ia tetap dipakai untuk mengulang file, notebook, atau pengaturan. Untuk menghitung isi kolom tabel, mulai Bab 3, kamu akan belajar menulis operasi pada seluruh kolom sekaligus.',
      ),
      callout(
        'tip',
        'Uji dengan tiga elemen dulu',
        'Sebelum menjalankan perulangan pada ribuan data, jalankan pada list tiga elemen yang hasilnya bisa kamu hitung sendiri, seperti `[18000, 15000, 22000]` dengan total 55000. Kesalahan indentasi dan nilai awal langsung terlihat pada data sekecil itu.',
      ),

      references(
        {
          label: 'More Control Flow Tools, for Statements',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html',
          source: 'Python',
          note: 'for, range, break, dan while',
        },
        {
          label: 'Data Structures, List Comprehensions',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html',
          source: 'Python',
        },
        {
          label: 'Built-in Functions',
          href: 'https://docs.python.org/3.14/builtins/functions.html',
          source: 'Python',
          note: 'enumerate, zip, dan range',
        },
        {
          label: 'pandas.Series',
          href: 'https://pandas.pydata.org/docs/reference/api/pandas.Series.html',
          source: 'pandas',
        },
      ),
    ],
  ),

  written(
    'fungsi',
    'Fungsi, Membungkus Langkah yang Diulang',
    11,
    'Menulis fungsi sendiri dengan def, membedakan parameter dan argumen, mengembalikan hasil dengan return alih-alih print, memberi nilai bawaan dan docstring, serta memahami variabel yang hanya hidup di dalam fungsi.',
    [
      p(
        'Aturan diskon member dari sub-bab 2.5 sekarang ada di tiga notebook Dimas, yaitu notebook struk, notebook laporan harian, dan notebook analisis member. Bulan depan Bu Rina menaikkan batas tingkat Perak dari 100.000 menjadi 120.000. Dimas harus menemukan dan mengubah ketiga salinannya, dan bila satu terlewat, ketiga laporan akan memberi angka yang tidak cocok satu sama lain.',
      ),
      p(
        'Fungsi menyelesaikan masalah itu. Aturan ditulis sekali, diberi nama, lalu dipanggil di mana pun dibutuhkan. Kamu sudah memakai banyak fungsi buatan orang lain, seperti `round`, `len`, dan `sum`. Sub-bab ini mengajarkan cara membuat fungsimu sendiri, beserta satu kesalahan yang hampir pasti dialami setiap pemula, yaitu memakai `print` di tempat yang seharusnya `return`.',
      ),

      terms(
        {
          term: 'def',
          meaning:
            'Kata kunci untuk mendefinisikan fungsi baru, singkatan define. `def hitung_total(harga, jumlah):` membuat fungsi bernama `hitung_total`. Isi fungsi adalah blok yang menjorok di bawahnya, dan blok itu baru dijalankan saat fungsinya dipanggil.',
        },
        {
          term: 'parameter dan argumen',
          meaning:
            'Parameter adalah nama di dalam kurung saat fungsi didefinisikan, misalnya `harga` dan `jumlah`. Argumen adalah nilai yang dikirim saat fungsi dipanggil, misalnya 18000 dan 3 pada `hitung_total(18000, 3)`. Glosarium Python membedakan kedua istilah ini.',
        },
        {
          term: 'return',
          meaning:
            'Perintah untuk mengirim hasil keluar dari fungsi, sekaligus mengakhiri fungsi saat itu juga. Baris setelah `return` di blok yang sama tidak pernah dijalankan. Fungsi tanpa `return` mengembalikan `None`, sesuai dokumentasi Python.',
        },
        {
          term: 'keyword argument',
          meaning:
            'Argumen yang dikirim dengan menyebut nama parameternya, misalnya `hitung_total(jumlah=2, harga=22000)`. Urutannya bebas, dan kode jadi lebih mudah dibaca karena setiap angka punya keterangan.',
        },
        {
          term: 'default value (nilai bawaan)',
          meaning:
            'Nilai yang dipakai bila argumen tidak dikirim, ditulis di definisi, misalnya `member=True`. Parameter dengan nilai bawaan boleh tidak diisi saat memanggil fungsi.',
        },
        {
          term: 'docstring',
          meaning:
            'Teks penjelasan di baris pertama isi fungsi, ditulis di antara tiga tanda kutip, dibaca "dok-string". `help()` menampilkannya, sehingga penjelasan fungsimu muncul dengan cara yang sama seperti penjelasan `round` di sub-bab 1.4.',
        },
        {
          term: 'local variable',
          meaning:
            'Variabel yang dibuat di dalam fungsi dan hanya hidup selama fungsi berjalan. Setelah fungsi selesai, nama itu tidak dikenal di luar, sehingga dua fungsi bisa memakai nama `total` tanpa saling mengganggu.',
        },
      ),

      h2('1. Fungsi pertama'),
      code(
        'python',
        `
        def hitung_total(harga, jumlah):
            return harga * jumlah

        hitung_total(18000, 3)
        `,
      ),
      code('text', `54000`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Dua baris pertama mendefinisikan fungsi, dan tidak menghitung apa pun. Perhitungan baru terjadi di baris terakhir, saat fungsi dipanggil dengan 18000 dan 3. Saat dipanggil, Python menempelkan 18000 ke `harga` dan 3 ke `jumlah`, menjalankan isinya, lalu `return` mengirim 54000 keluar. Dengan keyword argument, `hitung_total(jumlah=2, harga=22000)` menghasilkan 44000, walau urutannya dibalik.',
      ),

      h2('2. Aturan diskon sebagai fungsi'),
      code(
        'python',
        `
        def diskon_member(total):
            if total >= 200000:
                return 0.15
            elif total >= 100000:
                return 0.10
            elif total >= 50000:
                return 0.05
            return 0

        diskon_member(75000), diskon_member(150000), diskon_member(30000), diskon_member(200000)
        `,
      ),
      code('text', `(0.05, 0.1, 0, 0.15)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Setiap cabang `if` langsung mengembalikan diskonnya, dan karena `return` mengakhiri fungsi, cabang lain tidak diperiksa lagi. Baris `return 0` di akhir hanya tercapai bila tidak ada syarat yang terpenuhi, sehingga ia berperan seperti `else`. Sekarang aturan diskon hanya ada di satu tempat. Ketika batas tingkat Perak berubah, cukup satu angka di fungsi ini yang diubah.',
      ),

      h2('3. Nilai bawaan dan fungsi yang memanggil fungsi'),
      code(
        'python',
        `
        def total_bersih(total, member=True):
            if member:
                return total * (1 - diskon_member(total))
            return total

        total_bersih(150000), total_bersih(150000, member=False)
        `,
      ),
      code('text', `(135000.0, 150000)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Parameter `member` punya nilai bawaan `True`, sehingga panggilan pertama tidak perlu menyebutnya. Untuk pelanggan bukan member, kirim `member=False`. Perhatikan bahwa `total_bersih` memanggil `diskon_member`. Fungsi kecil yang masing-masing mengerjakan satu hal bisa disusun menjadi fungsi yang lebih besar. Hasil pertama berupa float, `135000.0`, karena dikali pecahan, sedangkan yang kedua tetap int karena tidak dihitung ulang.',
      ),

      h2('4. Docstring dan help'),
      code(
        'python',
        `
        def format_rupiah(angka):
            """Ubah angka menjadi teks rupiah bertitik ribuan, misalnya 18000 menjadi Rp18.000."""
            return f"Rp{angka:,}".replace(",", ".")

        format_rupiah(205000)
        help(format_rupiah)
        `,
        { caption: 'Dua baris terakhir dijalankan di dua sel terpisah' },
      ),
      code(
        'text',
        `
        'Rp205.000'
        Help on function format_rupiah in module __main__:

        format_rupiah(angka)
            Ubah angka menjadi teks rupiah bertitik ribuan, misalnya 18000 menjadi Rp18.000.
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Fungsi ini membungkus trik f-string dari sub-bab 2.2. Docstring-nya muncul di `help`, persis seperti dokumentasi fungsi bawaan. Tulisan `module __main__` berarti fungsi ini didefinisikan di notebook, bukan di library. Tulis docstring yang menjawab apa yang diterima dan apa yang dikembalikan, sebaiknya dengan satu contoh. Di JupyterLab, `Shift+Tab` di dalam nama fungsi juga menampilkannya.',
      ),

      h2('5. return bukan print'),
      code(
        'python',
        `
        def hitung_total_salah(harga, jumlah):
            print(harga * jumlah)

        hasil = hitung_total_salah(18000, 3)
        print(hasil)
        `,
      ),
      code(
        'text',
        `
        54000
        None
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Angka 54000 memang tercetak, sehingga fungsi terlihat bekerja. Tetapi `print` hanya menampilkan angka ke layar, tidak mengirimnya keluar. Fungsi tanpa `return` mengembalikan `None`, sehingga `hasil` berisi `None`. Bayangkan kasir yang menyebutkan total dengan suara keras tetapi tidak menulisnya di struk. Pelanggan mendengar angkanya, tetapi tidak ada yang bisa dibawa pulang. Perumpamaan ini berhenti di satu hal, yaitu fungsi tanpa `return` tetap mengembalikan sesuatu, yaitu `None`.',
      ),
      p(
        'Hal kedua yang perlu dipahami adalah variabel lokal. Di dalam fungsi berikut ada variabel `ppn`.',
      ),
      code(
        'python',
        `
        def tambah_ppn(harga):
            ppn = harga * 0.11
            return harga + ppn

        tambah_ppn(18000)
        `,
      ),
      code('text', `19980.0`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        "Setelah fungsi selesai, menulis `ppn` di sel lain menghasilkan `NameError: name 'ppn' is not defined`. `ppn` hanya hidup di dalam fungsi. Ini bukan kekurangan, melainkan perlindungan. Fungsi tidak mengotori notebook dengan nama-nama perantara, dan tidak bisa diganggu nama yang sama di luar.",
      ),

      h2('6. Menguji fungsi dengan assert'),
      p(
        'Sub-bab 2.5 menyarankan menguji aturan diskon di setiap batasnya. Python punya perintah untuk melakukannya secara otomatis, yaitu `assert`. Ia memeriksa sebuah syarat, diam bila syaratnya benar, dan berhenti dengan error bila salah.',
      ),
      code(
        'python',
        `
        assert diskon_member(50000) == 0.05
        assert diskon_member(100000) == 0.10
        assert diskon_member(49999) == 0
        print("semua uji lulus")
        `,
      ),
      code('text', `semua uji lulus`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Ketiga syarat benar, sehingga tidak ada yang terjadi sampai baris `print`. Sekarang lihat apa yang terjadi bila seseorang menulis ulang fungsi itu dengan `>` alih-alih `>=`.',
      ),
      code(
        'python',
        `
        def diskon_salah(total):
            if total > 200000:
                return 0.15
            elif total > 100000:
                return 0.10
            elif total > 50000:
                return 0.05
            return 0

        assert diskon_salah(75000) == 0.05
        assert diskon_salah(50000) == 0.05, "total tepat 50000 harus dapat 5 persen"
        `,
      ),
      code(
        'text',
        `
        AssertionError                            Traceback (most recent call last)
        Cell In[20], line 11
              7         return 0.05
              8     return 0
              9
             10 assert diskon_salah(75000) == 0.05
        ---> 11 assert diskon_salah(50000) == 0.05, "total tepat 50000 harus dapat 5 persen"

        AssertionError: total tepat 50000 harus dapat 5 persen
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Uji pertama, total 75000, lulus, karena nilai di tengah tingkat tidak terpengaruh perbedaan `>` dan `>=`. Uji kedua, tepat di batas 50000, gagal dan menghentikan sel. Teks setelah koma di baris `assert` adalah pesan yang ikut tercetak, sehingga orang yang membaca error-nya langsung tahu aturan mana yang dilanggar. Simpan sel berisi uji seperti ini tepat di bawah fungsinya. Dengan begitu, Restart Kernel and Run All Cells dari sub-bab 1.4 menguji ulang fungsimu setiap kali notebook dijalankan.',
      ),

      h2('Coba sendiri'),
      p(
        'Gabungkan semua fungsi di atas menjadi fungsi `rekap` yang menerima struk berbentuk list berisi dict, lalu mengembalikan total dan jumlah yang dibayar member. Tebak hasilnya untuk struk dari studi kasus sub-bab 2.6.',
      ),
      code(
        'python',
        `
        def rekap(struk):
            total = sum(baris["jumlah"] * baris["harga"] for baris in struk)
            bayar = round(total_bersih(total))
            return total, bayar

        rekap([{"jumlah": 3, "harga": 18000}, {"jumlah": 2, "harga": 20000}, {"jumlah": 1, "harga": 22000}])
        `,
      ),
      code('text', `(116000, 104400)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Hasilnya sama dengan program struk di sub-bab 2.6, tetapi kini dalam satu panggilan. Bentuk di dalam `sum` mirip list comprehension tanpa kurung siku. `return total, bayar` mengirim dua nilai sekaligus, yang ditampilkan dalam kurung.',
      ),

      h2('Rangkuman'),
      ul(
        '`def nama(parameter):` mendefinisikan fungsi. Isinya baru dijalankan saat dipanggil.',
        '`return` mengirim hasil keluar dan mengakhiri fungsi. Tanpa `return`, fungsi mengembalikan `None`.',
        '`print` hanya menampilkan. Hasil yang akan dipakai lagi harus dikembalikan dengan `return`.',
        'Nilai bawaan membuat parameter boleh tidak diisi. Keyword argument membuat panggilan mudah dibaca.',
        'Docstring menjelaskan fungsi dan muncul di `help`. Variabel di dalam fungsi tidak dikenal di luar.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas memindahkan `diskon_member`, `total_bersih`, dan `format_rupiah` ke sel pengaturan paling atas di ketiga notebook-nya. Laporan harian sekarang hanya memanggil fungsi.',
      ),
      code(
        'python',
        `
        format_rupiah(round(total_bersih(150000)))
        `,
      ),
      code('text', `'Rp135.000'`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Kalimatnya dibaca dari dalam ke luar, hitung total bersih 150.000, bulatkan, lalu format sebagai rupiah. Ketika batas tingkat Perak berubah, Dimas mengubah satu angka di `diskon_member`. Untuk benar-benar memakai satu salinan fungsi di beberapa notebook, langkah berikutnya adalah menyimpannya di file `.py` sendiri lalu meng-import-nya, yang dibahas di sub-bab 2.8.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        TypeError: hitung_total() missing 1 required positional argument: 'jumlah'
        TypeError: unsupported operand type(s) for *: 'NoneType' and 'int'
        `,
        {
          caption:
            'Baris terakhir traceback asli dari hitung_total(18000) dan hasil * 2, dengan hasil dari fungsi tanpa return',
        },
      ),
      p(
        'Error pertama jelas, fungsi butuh dua argumen tetapi hanya menerima satu, dan pesannya menyebut nama parameter yang kurang. Error kedua adalah akibat dari `print` alih-alih `return`. Pesannya menyebut `NoneType`, jenis dari `None`, dan muncul di baris yang memakai hasil fungsi, bukan di dalam fungsinya. Setiap kali melihat `NoneType` di pesan error, periksa fungsi yang menghasilkan nilai itu, apakah ia punya `return`.',
      ),
      p('Fungsi `format_rupiah` juga punya kelemahan yang tidak memunculkan error.'),
      code(
        'python',
        `
        format_rupiah(19980.5)
        `,
      ),
      code('text', `'Rp19.980.5'`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Untuk float, format `:,` menghasilkan `19,980.5`, lalu `replace` mengubah semua koma menjadi titik. Hasilnya dua titik dengan arti berbeda, dan pembaca bisa mengira angkanya sembilan belas juta. Fungsi ini hanya benar untuk bilangan bulat, sehingga bulatkan angka sebelum memanggilnya, seperti di studi kasus, dan tulis batas itu di docstring-nya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`missing 1 required positional argument`',
            'Argumen yang dikirim kurang',
            'Kirim semua argumen, atau beri nilai bawaan',
          ],
          [
            "`unsupported operand type(s) for *: 'NoneType' and 'int'`",
            'Fungsi memakai `print`, bukan `return`',
            'Ganti `print` dengan `return`',
          ],
          [
            "`NameError: name 'ppn' is not defined`",
            'Memakai variabel lokal di luar fungsinya',
            'Kembalikan nilainya dengan `return`',
          ],
          [
            "Tidak ada error, `'Rp19.980.5'`",
            'Fungsi format dipakai untuk float',
            'Bulatkan dulu, atau perbaiki fungsinya',
          ],
          [
            'Tidak ada error, baris di bawah `return` tidak jalan',
            '`return` mengakhiri fungsi',
            'Pindahkan baris itu ke atas `return`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `print` sebagai hasil fungsi',
            'Angkanya terlihat di layar',
            'Fungsi mengembalikan `None`',
          ],
          [
            'Menyalin aturan bisnis ke banyak notebook',
            'Lebih cepat daripada membuat fungsi',
            'Salinan berbeda-beda saat aturan berubah',
          ],
          [
            'Menaruh `print("selesai")` setelah `return`',
            'Ingin tahu fungsi sudah selesai',
            'Baris itu tidak pernah dijalankan',
          ],
          [
            'Fungsi yang mengerjakan banyak hal sekaligus',
            'Semua ada di satu tempat',
            'Sulit diuji dan sulit dipakai ulang sebagian',
          ],
        ],
      ),
      p(
        'Baris ketiga dibuktikan dalam percobaan. Fungsi berisi `return harga * jumlah` lalu `print("selesai")` dipanggil dengan 15000 dan 2, dan yang muncul hanya `30000`, tanpa kata selesai.',
      ),
      callout(
        'tip',
        'Satu fungsi, satu pekerjaan',
        'Fungsi yang baik bisa dijelaskan dalam satu kalimat tanpa kata dan. `diskon_member` menentukan diskon dari total, `format_rupiah` menampilkan angka sebagai rupiah. Fungsi kecil seperti ini mudah diuji dengan beberapa nilai batas, seperti di sub-bab 2.5.',
      ),

      references(
        {
          label: 'More Control Flow Tools, Defining Functions',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html',
          source: 'Python',
          note: 'def, return, nilai bawaan, keyword argument, dan docstring',
        },
        {
          label: 'Glossary',
          href: 'https://docs.python.org/3.14/glossary.html',
          source: 'Python',
          note: 'Perbedaan parameter dan argument',
        },
        {
          label: 'Built-in Functions',
          href: 'https://docs.python.org/3.14/builtins/functions.html',
          source: 'Python',
          note: 'help',
        },
      ),
    ],
  ),

  written(
    'modul-dan-import',
    'Modul, Import, dan Standard Library',
    11,
    'Memakai kode yang sudah ditulis orang lain lewat import, mengenal modul math, statistics, dan datetime dari standard library, membedakan tiga bentuk import, dan menghindari file yang namanya menutupi library.',
    [
      p(
        'Dimas butuh pembulatan ke atas untuk menghitung berapa kotak kemasan yang dibutuhkan, karena 19 croissant dengan kotak isi 6 tetap butuh 4 kotak. Ia mulai menulis fungsinya sendiri dengan `//` dan `%`, lalu teringat bahwa pekerjaan seperti ini pasti sudah dibuat orang lain. Memang benar, Python sudah menyediakannya sejak dipasang, hanya perlu dipanggil.',
      ),
      p(
        'Kumpulan kode yang ikut terpasang bersama Python disebut standard library, dan isinya dibagi menjadi modul-modul. pandas dan NumPy juga modul, bedanya dipasang dengan pip. Sub-bab terakhir Bab 2 ini mengajarkan cara memanggil semuanya dengan `import`, beberapa modul standar yang sering dipakai dalam data science, dan satu kesalahan penamaan file yang membuat pandas tiba-tiba rusak.',
      ),

      terms(
        {
          term: 'module (modul)',
          meaning:
            'File berisi kode Python, biasanya fungsi dan nilai yang saling berkaitan, yang bisa dipakai di file atau notebook lain. Dokumentasi Python mendefinisikan modul sebagai file berisi definisi dan pernyataan Python. `math` adalah modul untuk hitungan matematika.',
        },
        {
          term: 'import',
          meaning:
            'Perintah untuk memuat modul supaya isinya bisa dipakai. Setelah `import math`, fungsi di dalamnya dipanggil dengan nama modul di depan, misalnya `math.sqrt(144)`. Tanpa import, nama `math` tidak dikenal.',
        },
        {
          term: 'standard library',
          meaning:
            'Kumpulan modul yang ikut terpasang bersama Python, tanpa pip. Contohnya `math`, `statistics`, `datetime`, dan `csv`. Daftar lengkapnya ada di halaman Python Module Index.',
        },
        {
          term: 'library pihak ketiga',
          meaning:
            'Modul yang dibuat di luar tim Python dan dipasang dengan pip, misalnya pandas, NumPy, dan matplotlib. Dari sisi pemakaian, cara meng-import-nya sama persis dengan modul standar.',
        },
        {
          term: 'alias dengan as',
          meaning:
            'Nama pendek untuk modul, ditulis `import pandas as pd`. Setelah itu modul dipanggil sebagai `pd`. Alias `pd` untuk pandas dan `np` untuk NumPy adalah kebiasaan yang dipakai di dokumentasi resmi keduanya.',
        },
        {
          term: 'from ... import',
          meaning:
            'Bentuk import yang mengambil satu nama dari modul, misalnya `from math import ceil`, sehingga bisa dipanggil `ceil(2.5)` tanpa `math.` di depan. Dokumentasi Python menyebut bentuk `from modul import *`, yang mengambil semua nama sekaligus, umumnya tidak disarankan.',
        },
        {
          term: 'shadowing',
          meaning:
            'Keadaan ketika file milikmu punya nama yang sama dengan modul lain, sehingga Python memuat file milikmu dan modul aslinya tertutup, dibaca "sye-do-wing". File bernama `pandas.py` di folder notebook adalah contoh paling umum, dibuktikan di studi kasus.',
        },
      ),

      h2('1. Modul math'),
      code(
        'python',
        `
        import math
        math.sqrt(144), math.ceil(19980.5), math.floor(19980.5)
        `,
      ),
      code('text', `(12.0, 19981, 19980)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        '`sqrt` menghitung akar kuadrat, `ceil` membulatkan ke atas, dan `floor` membulatkan ke bawah. Berbeda dengan `round` di sub-bab 2.1, `ceil` dan `floor` tidak punya aturan genap yang mengejutkan, karena arahnya selalu jelas. Untuk soal kotak croissant, `math.ceil(19 / 6)` adalah jawabannya.',
      ),
      p(
        'Modul ini juga menyelesaikan masalah perbandingan float dari sub-bab 2.1. `math.isclose(0.1 + 0.2, 0.3)` menghasilkan `True`, karena fungsi itu memeriksa apakah dua angka cukup dekat, bukan persis sama. Tutorial Python tentang floating point menyarankan cara ini untuk membandingkan nilai yang tidak eksak.',
      ),

      h2('2. Modul statistics'),
      code(
        'python',
        `
        import statistics
        penjualan = [54000, 24000, 20000, 44000, 15000, 30000, 18000]
        statistics.mean(penjualan), statistics.median(penjualan)
        `,
      ),
      code('text', `(29285.714285714286, 24000)`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'List `penjualan` berisi total ketujuh transaksi dari cicipan sub-bab 1.1. `mean` adalah rata-rata, jumlah dibagi banyaknya, dan `median` adalah nilai tengah setelah diurutkan. Rata-ratanya sekitar 29.286, sedangkan nilai tengahnya 24.000, lebih kecil karena transaksi 54.000 menarik rata-rata ke atas. Perbedaan rata-rata dan nilai tengah ini dibahas panjang di kategori kedua, karena ia sering menentukan cerita yang disampaikan sebuah laporan.',
      ),

      h2('3. Modul datetime'),
      code(
        'python',
        `
        from datetime import date
        tanggal = date(2026, 8, 1)
        tanggal.strftime("%A"), tanggal.weekday()
        (date(2026, 8, 31) - date(2026, 8, 1)).days
        `,
        { caption: 'Baris terakhir dijalankan di sel terpisah' },
      ),
      code(
        'text',
        `
        ('Saturday', 5)
        30
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Tanggal 1 Agustus 2026 jatuh pada hari Sabtu. `strftime("%A")` menulis nama harinya dalam bahasa Inggris, karena itu bahasa bawaan pengaturan tempat kode ini dijalankan. `weekday()` memberi angka 5, karena dokumentasi `datetime` menyebut Senin bernilai 0 dan Minggu 6. Mengurangi dua tanggal menghasilkan selisih, dan `.days` mengambil jumlah harinya, yaitu 30. Bab 4 dan kategori kedua memakai tanggal jauh lebih banyak, lewat pandas.',
      ),

      h2('4. Tiga bentuk import'),
      table(
        ['Bentuk', 'Contoh pemakaian', 'Kapan dipakai'],
        [
          [
            '`import math`',
            '`math.ceil(2.5)`',
            'Bentuk paling jelas, asal fungsi terlihat dari namanya',
          ],
          [
            '`import statistics as st`',
            '`st.mean([10, 20, 30])` menghasilkan 20',
            'Nama modul panjang dan dipakai berkali-kali, seperti `pd` dan `np`',
          ],
          [
            '`from math import ceil`',
            '`ceil(2.5)` menghasilkan 3',
            'Satu atau dua fungsi yang sangat sering dipakai',
          ],
        ],
        'Kedua hasil di kolom tengah adalah keluaran asli kernel Jupyter',
      ),
      p(
        "Bentuk ketiga punya jebakan. Dalam percobaan, `ceil(2.5)` sebelum baris `from math import ceil` dijalankan menghasilkan `NameError: name 'ceil' is not defined`, walau `import math` sudah dijalankan. `import math` hanya membuat nama `math`, bukan nama-nama di dalamnya. Untuk jalur ini, aturan sederhananya adalah `import pandas as pd`, `import numpy as np`, dan modul standar dengan bentuk pertama.",
      ),

      h2('5. Standard library dan library pihak ketiga'),
      code(
        'python',
        `
        import numpy as np
        import pandas as pd
        np.__version__, pd.__version__
        `,
      ),
      code('text', `('2.5.4', '3.1.0')`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        "`math`, `statistics`, dan `datetime` sudah ada sejak Python terpasang. NumPy dan pandas baru ada setelah dipasang dengan pip di sub-bab 1.2, dan versinya bisa diperiksa lewat `__version__`. Membandingkan versi ini dengan versi di materi adalah langkah pertama bila hasilmu berbeda dari yang tertulis. Untuk Python sendiri, `import sys` lalu `sys.version` menghasilkan `'3.14.10 (main, Oct 28 2026, 01:59:47) [GCC 14.2.0]'` di lingkungan materi ini.",
      ),

      h2('6. Membaca file CSV dengan modul csv'),
      p(
        'Standard library juga bisa membaca file CSV, format teks berisi tabel yang sudah dibahas di jalur Spreadsheet. Cicipan ini memperlihatkan satu hal penting sebelum Bab 4 memakai pandas untuk pekerjaan yang sama.',
      ),
      code(
        'python',
        `
        import csv
        with open("contoh-struk.csv", "w", encoding="utf-8", newline="") as f:
            f.write("menu,jumlah,harga\\nKopi susu,3,18000\\nCroissant,2,20000\\nLatte,1,22000\\n")
        with open("contoh-struk.csv", encoding="utf-8") as f:
            baris = list(csv.DictReader(f))
        baris
        `,
      ),
      code(
        'text',
        `
        [{'menu': 'Kopi susu', 'jumlah': '3', 'harga': '18000'},
         {'menu': 'Croissant', 'jumlah': '2', 'harga': '20000'},
         {'menu': 'Latte', 'jumlah': '1', 'harga': '22000'}]
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Bagian `with open(...) as f` membuka file lalu menutupnya otomatis setelah blok selesai. Huruf `"w"` berarti file dibuka untuk ditulis, `encoding="utf-8"` menetapkan cara huruf disimpan supaya sama di komputer mana pun, dan `newline=""` membuat tanda ganti baris ditulis apa adanya, cara membuka file CSV yang disarankan dokumentasi modul `csv`. `f.write(...)` menulis teksnya ke file. Blok pertama menulis tiga transaksi ke file `contoh-struk.csv`, dan tanda garis miring terbalik diikuti huruf n di dalam teks berarti ganti baris. Blok kedua membacanya dengan `csv.DictReader`, yang mengubah setiap baris menjadi dict dengan nama kolom sebagai kunci. Hasilnya list berisi dict, persis bentuk dari sub-bab 2.4.',
      ),
      p(
        'Perhatikan tanda kutip di sekitar angka. `baris[0]["jumlah"], type(baris[0]["jumlah"])` menghasilkan `(\'3\', str)`. Modul `csv` membaca semua isi file sebagai teks, karena file CSV memang hanya berisi teks. Akibatnya `baris[0]["jumlah"] * baris[0]["harga"]` gagal dengan `TypeError: can\'t multiply sequence by non-int of type \'str\'`, sehingga setiap angka harus diubah dulu dengan `int()`.',
      ),
      code(
        'python',
        `
        sum(int(b["jumlah"]) * int(b["harga"]) for b in baris)
        `,
      ),
      code('text', `116000`, { caption: 'Keluaran asli dari kernel Jupyter' }),
      p(
        'Setelah diubah, totalnya 116000, sama dengan struk di sub-bab 2.6. Untuk tiga baris, mengubah setiap angka dengan tangan masih wajar. Untuk ribuan baris dan puluhan kolom, pekerjaan ini melelahkan dan mudah terlewat, dan di Bab 4 kamu akan melihat bagaimana pandas menentukan jenis setiap kolom saat membaca file yang sama.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak hasil setiap baris sebelum menjalankannya. Semuanya memakai modul dari sub-bab ini.',
      ),
      table(
        ['Ekspresi', 'Jawaban, keluaran asli kernel'],
        [
          ['`math.ceil(19980.5)`', '19981'],
          ['`math.floor(19980.5)`', '19980'],
          ['`statistics.median([54000, 24000, 20000, 44000, 15000, 30000, 18000])`', '24000'],
          ['`date(2026, 8, 1).weekday()`', '5, artinya Sabtu'],
        ],
      ),
      p(
        'Bila tebakanmu untuk `weekday` adalah 6 atau 7, kamu menghitung hari dari Minggu atau dari angka 1. Banyak sistem tanggal memakai aturan berbeda, jadi selalu periksa dokumentasi sebelum mengubah angka hari menjadi nama hari.',
      ),

      h2('Rangkuman'),
      ul(
        'Modul adalah file berisi kode yang bisa dipakai ulang. `import` memuatnya.',
        'Standard library ikut terpasang bersama Python, sedangkan pandas dan NumPy dipasang dengan pip. Cara import keduanya sama.',
        '`math` untuk pembulatan ke atas dan ke bawah serta `isclose`, `statistics` untuk rata-rata dan median, `datetime` untuk tanggal.',
        '`import x as y` memberi alias, dan `from x import y` mengambil satu nama. Hindari `from x import *`.',
        'Jangan memberi file milikmu nama yang sama dengan library, seperti `pandas.py` atau `statistics.py`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menyimpan fungsi-fungsi dari sub-bab 2.7 ke sebuah file supaya bisa di-import dari tiga notebook. Ia menamai file-nya `pandas.py`, karena isinya alat bantu untuk mengolah data. Keesokan harinya, semua notebook di folder itu rusak.',
      ),
      code(
        'text',
        `
        ini file pandas.py milik Dimas
        ---------------------------------------------------------------------------
        AttributeError                            Traceback (most recent call last)
        Cell In[1], line 2
              1 import pandas as pd
        ----> 2 pd.DataFrame({"a": [1]})

        AttributeError: module 'pandas' has no attribute 'DataFrame'
        `,
        {
          caption:
            'Keluaran asli dari kernel Jupyter, dengan file pandas.py berisi satu baris print di folder notebook',
        },
      ),
      p(
        'Saat meng-import, Python mencari di folder kerja lebih dulu sebelum library yang terpasang. Ia menemukan `pandas.py` milik Dimas, menjalankannya, lalu memakainya sebagai pandas. Petunjuk paling jelas justru baris pertama, tulisan `ini file pandas.py milik Dimas` dari dalam file itu. Dalam percobaan dengan Python 3.14.10, baik di kernel Jupyter maupun di terminal, pesan error-nya tidak menyebut file yang menutupi pandas. Petunjuknya hanya bahwa pandas tiba-tiba tidak punya `DataFrame`.',
      ),
      p(
        'Perbaikannya, ganti nama file menjadi sesuatu yang tidak mungkin bentrok, misalnya `alat_kopi_pagi.py`, lalu restart kernel. Setelah itu fungsi-fungsinya di-import dengan `from alat_kopi_pagi import diskon_member, format_rupiah`, dan pandas kembali normal.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        ModuleNotFoundError: No module named 'Pandas'
        NameError: name 'ceil' is not defined
        `,
        {
          caption:
            'Baris terakhir traceback asli dari import Pandas dan ceil(2.5) sebelum from math import ceil',
        },
      ),
      p(
        'Nama modul membedakan huruf besar kecil, sehingga `Pandas` tidak ditemukan walau `pandas` terpasang. Error kedua sudah dibahas di bagian 4. Error ketiga datang dari dalam modul standar.',
      ),
      code(
        'text',
        `
        StatisticsError                           Traceback (most recent call last)
        Cell In[11], line 1
        ----> 1 statistics.mean([])

        File /usr/local/lib/python3.14/statistics.py:177, in mean(data)
            175 T, total, n = _sum(data)
            176 if n < 1:
        --> 177     raise StatisticsError('mean requires at least one data point')
            178 return _convert(total / n, T)

        StatisticsError: mean requires at least one data point
        `,
        { caption: 'Keluaran asli dari kernel Jupyter' },
      ),
      p(
        'Rata-rata dari list kosong tidak punya arti, dan `statistics` menolaknya. Traceback-nya memperlihatkan kode di dalam `statistics.py` sendiri, termasuk baris yang melempar error. Sesuai sub-bab 1.5, baca baris terakhir dan baris `Cell In` milikmu. Penyebab nyatanya biasanya filter yang tidak menyisakan data sama sekali, misalnya mencari transaksi cabang yang namanya salah ketik.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`No module named 'Pandas'`",
            'Huruf besar kecil nama modul salah',
            'Tulis `pandas` dengan huruf kecil',
          ],
          [
            "`NameError: name 'ceil' is not defined`",
            'Hanya `import math` yang dijalankan',
            'Panggil `math.ceil`, atau `from math import ceil`',
          ],
          [
            '`mean requires at least one data point`',
            'List yang dirangkum kosong',
            'Periksa kenapa datanya kosong, misalnya filter yang salah',
          ],
          [
            "`module 'pandas' has no attribute 'DataFrame'`",
            'Ada file bernama `pandas.py` di folder kerja',
            'Ganti nama file itu, lalu restart kernel',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menamai file latihan `pandas.py` atau `statistics.py`',
            'Namanya sesuai isi',
            'Library aslinya tertutup di folder itu',
          ],
          [
            'Menulis sendiri fungsi pembulatan atau rata-rata',
            'Belum tahu ada modulnya',
            'Standard library sudah menyediakannya dan sudah teruji',
          ],
          [
            '`from modul import *`',
            'Tidak perlu menulis nama modul',
            'Asal setiap nama jadi tidak jelas, dan nama bisa saling menimpa',
          ],
          [
            'Import di tengah notebook',
            'Baru butuh di situ',
            'Sel itu harus dijalankan dulu, dan mudah terlewat saat dijalankan ulang',
          ],
        ],
      ),
      p(
        'Baris terakhir menyambung sub-bab 1.4. Taruh semua import di sel pertama notebook, sehingga Restart Kernel and Run All Cells selalu memuatnya lebih dulu, dan pembaca notebook langsung tahu library apa saja yang dibutuhkan.',
      ),
      callout(
        'tip',
        'Sel pertama setiap notebook',
        'Biasakan sel pertama berisi semua import, dan sel kedua berisi pengaturan seperti harga dan aturan diskon. Mulai Bab 3, sel pertama hampir selalu berisi `import numpy as np` dan `import pandas as pd`.',
      ),

      references(
        {
          label: 'Modules',
          href: 'https://docs.python.org/3.14/tutorial/modules.html',
          source: 'Python',
          note: 'Bentuk import dan saran menghindari import bintang',
        },
        {
          label: 'Brief Tour of the Standard Library',
          href: 'https://docs.python.org/3.14/tutorial/stdlib.html',
          source: 'Python',
        },
        {
          label: 'math — Mathematical functions',
          href: 'https://docs.python.org/3.14/library/math.html',
          source: 'Python',
        },
        {
          label: 'statistics — Mathematical statistics functions',
          href: 'https://docs.python.org/3.14/library/statistics.html',
          source: 'Python',
        },
        {
          label: 'datetime — Basic date and time types',
          href: 'https://docs.python.org/3.14/library/datetime.html',
          source: 'Python',
          note: 'weekday dengan Senin bernilai 0',
        },
        {
          label: 'Python Module Index',
          href: 'https://docs.python.org/3.14/py-modindex.html',
          source: 'Python',
        },
      ),
    ],
  ),
];
