import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Dasar — Chapter 2, six lessons.
 *
 * The values a beginner meets first: names and binding, int and float with their surprises,
 * str and its methods, f-strings for aligned receipts, bool and None, and turning what input()
 * returns into numbers. Every example is a Kopi Pagi calculation that can be checked by hand.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python.
 */
export const lessons: LessonDraft[] = [
  written(
    'variabel',
    'Variabel dan Nama',
    14,
    'Memberi nama pada nilai, arti tanda sama dengan di Python, nama yang menunjuk ke objek, aturan menulis nama dan 35 keyword yang tidak boleh dipakai, gaya penamaan PEP 8, dan beberapa nama sekaligus.',
    [
      p(
        'Bulan ini harga kopi susu di Kopi Pagi naik dari 18.000 menjadi 19.000. Dimas membuka script struknya dan menemukan angka 18000 ditulis di enam tempat, untuk pesanan satu, dua, tiga gelas, paket hemat, dan seterusnya. Ia mengganti lima di antaranya, terlewat satu, dan sorenya seorang pelanggan paket hemat membayar dengan harga lama tanpa ada yang sadar.',
      ),
      p(
        'Masalahnya bukan ketelitian Dimas, melainkan cara programnya ditulis. Bila sebuah nilai dipakai berkali-kali, nilai itu sebaiknya ditulis sekali saja dan diberi nama, lalu nama itulah yang dipakai di mana-mana. Sub-bab ini membahas cara memberi nama, apa yang sebenarnya terjadi saat Python menyimpan nilai, dan aturan serta kebiasaan menulis nama yang dipakai programmer Python.',
      ),

      terms(
        {
          term: 'variable (variabel)',
          meaning:
            'Nama yang ditempelkan pada sebuah nilai supaya bisa dipakai lagi, misalnya `harga_kopi_susu = 18000`. Setelah baris itu dijalankan, menulis `harga_kopi_susu` sama dengan menulis 18000. Bila harganya berubah, cukup baris itu yang diubah.',
        },
        {
          term: 'assignment (`=`)',
          meaning:
            'Pernyataan yang menempelkan nama di sebelah kiri pada nilai di sebelah kanan, dibaca "a-sain-men". Tanda sama dengan di sini artinya simpan dengan nama ini, bukan sama dengan seperti di matematika. Sisi kanan selalu dihitung lebih dulu, baru hasilnya diberi nama.',
        },
        {
          term: 'object (objek)',
          meaning:
            'Setiap nilai di Python, entah angka 18000, teks `"Latte"`, atau apa pun, adalah objek yang punya jenis sendiri. Dokumentasi Execution model menulis bahwa nama merujuk ke objek. Jadi `harga = 18000` berarti nama `harga` menunjuk ke objek angka 18000.',
        },
        {
          term: '`type()`',
          meaning:
            "Fungsi bawaan yang memberi tahu jenis sebuah objek. `type(18000)` menghasilkan `<class 'int'>`, artinya bilangan bulat, dan `type(\"mahal\")` menghasilkan `<class 'str'>`, artinya teks. Kata class di keluarannya berarti jenis, dan dibahas tuntas di kategori Python Menengah.",
        },
        {
          term: 'keyword (kata kunci)',
          meaning:
            'Kata yang sudah dipakai Python untuk tata bahasanya sendiri, misalnya `if`, `for`, `class`, dan `True`. Dokumentasi Lexical analysis mencantumkan 35 keyword yang tidak boleh dipakai sebagai nama. Menulis `class = "Emas"` langsung ditolak dengan `SyntaxError`.',
        },
        {
          term: 'soft keyword',
          meaning:
            'Kata yang hanya berlaku sebagai keyword di tempat tertentu. Di Python 3.14 ada empat, yaitu `match`, `case`, `_`, dan `type`. Di luar tempat khususnya, kata itu boleh dipakai sebagai nama biasa, tetapi sebaiknya tetap dihindari supaya kode tidak membingungkan.',
        },
        {
          term: 'snake_case',
          meaning:
            'Gaya menulis nama dengan huruf kecil dan garis bawah di antara kata, misalnya `harga_kopi_susu`. Dinamai snake karena garis bawahnya membuat nama terlihat memanjang di tanah seperti ular. PEP 8, panduan gaya resmi Python, memakai gaya ini untuk nama variabel dan fungsi.',
        },
        {
          term: 'konstanta (constant)',
          meaning:
            'Nilai yang dimaksudkan tidak berubah selama program berjalan, ditulis dengan huruf besar semua menurut PEP 8, misalnya `HARGA_LATTE = 22000`. Python sendiri tidak melarang konstanta diubah. Huruf besar itu hanya kesepakatan yang memberi tahu pembaca, jangan ubah nilai ini di tengah program.',
        },
        {
          term: 'augmented assignment (`+=`, `-=`)',
          meaning:
            'Bentuk singkat untuk mengubah nilai sebuah nama berdasarkan nilainya sendiri. `stok -= 2` sama artinya dengan `stok = stok - 2`. Tersedia juga `+=`, `*=`, `/=`, dan `//=` untuk operator hitung lain.',
        },
      ),

      h2('1. Memberi nama pada nilai'),
      code(
        'python',
        `
        harga_kopi_susu = 18000
        print("1 gelas:", harga_kopi_susu)
        print("2 gelas:", harga_kopi_susu * 2)
        print("3 gelas:", harga_kopi_susu * 3)
        `,
        { filename: 'v_harga.py' },
      ),
      code(
        'text',
        `
        $ python3 v_harga.py
        1 gelas: 18000
        2 gelas: 36000
        3 gelas: 54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Angka 18000 hanya ditulis sekali, di baris pertama. Tiga baris berikutnya memakai namanya. Ketika harga naik menjadi 19.000, cukup baris pertama yang diubah, dan ketiga hasil ikut berubah saat program dijalankan lagi. Itulah alasan utama variabel ada, yaitu satu nilai, satu tempat untuk mengubahnya.',
      ),
      p(
        'Keuntungan kedua adalah keterbacaan. `harga_kopi_susu * 3` menjelaskan dirinya sendiri, sedangkan `18000 * 3` memaksa pembaca menebak apa arti 18000. Programmer menyebut angka tanpa nama seperti itu magic number, angka ajaib, karena maknanya hanya diketahui penulisnya.',
      ),

      h2('2. Tanda sama dengan berarti simpan'),
      code(
        'python',
        `
        stok_croissant = 20
        stok_croissant = stok_croissant - 3
        print(stok_croissant)
        stok_croissant -= 2
        print(stok_croissant)
        stok_croissant += 10
        print(stok_croissant)
        `,
        { filename: 'v_stok.py' },
      ),
      code(
        'text',
        `
        $ python3 v_stok.py
        17
        15
        25
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Di matematika, `stok_croissant = stok_croissant - 3` adalah kalimat yang mustahil, karena tidak ada bilangan yang sama dengan dirinya dikurangi tiga. Di Python kalimat itu wajar, karena tanda sama dengan berarti simpan. Python menghitung sisi kanan lebih dulu, yaitu 20 dikurangi 3, lalu menempelkan nama `stok_croissant` pada hasilnya, 17. Nilai lama 20 tidak lagi punya nama.',
      ),
      p(
        'Pola ubah berdasarkan nilai sendiri ini begitu sering dipakai sampai Python menyediakan bentuk singkatnya. `stok_croissant -= 2` berarti kurangi dua, dan `stok_croissant += 10` berarti tambah sepuluh, misalnya saat kiriman roti datang. Dokumentasi menyebut bentuk ini augmented assignment.',
      ),

      h2('3. Nama menunjuk ke objek'),
      code(
        'python',
        `
        harga = 18000
        print(type(harga))
        harga = 19000
        print(harga)
        harga = "mahal"
        print(type(harga))
        `,
        { filename: 'v_tipe.py' },
      ),
      code(
        'text',
        `
        $ python3 v_tipe.py
        <class 'int'>
        19000
        <class 'str'>
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bayangkan setiap nilai adalah gelas di meja saji, dan nama adalah kertas label yang ditempel ke gelas itu. `harga = 18000` menempelkan label harga ke gelas berisi 18000. `harga = 19000` tidak mengganti isi gelas lama, melainkan mencabut label itu dan menempelkannya ke gelas lain berisi 19000. Dokumentasi Execution model menyatakan hal yang sama dengan kalimat names refer to objects, nama merujuk ke objek.',
      ),
      p(
        'Perumpamaan label punya batas yang perlu diingat. Satu gelas bisa ditempeli beberapa label sekaligus, dan bila isi gelas itu bisa diubah, perubahannya terlihat lewat semua labelnya. Untuk angka dan teks hal ini tidak terasa karena keduanya tidak bisa diubah isinya, tetapi untuk list di Bab 4 akibatnya besar, dan sub-bab 4.6 membahasnya.',
      ),
      p(
        'Baris terakhir memperlihatkan sifat penting Python. Label yang sama boleh dipindah ke objek berjenis lain, dari angka ke teks, tanpa protes apa pun. Python tidak mengunci jenis sebuah nama. Kebebasan ini memudahkan, tetapi juga berarti nama `harga` yang tiba-tiba berisi teks baru ketahuan saat dipakai untuk menghitung, seperti `TypeError` di sub-bab 1.5. Pilih satu jenis untuk satu nama dan pertahankan.',
      ),

      h2('4. Aturan menulis nama'),
      p(
        'Dokumentasi Lexical analysis menetapkan aturannya. Nama hanya boleh berisi huruf, angka, dan garis bawah, tidak boleh diawali angka, dan huruf besar kecil dibedakan, sehingga `harga` dan `Harga` adalah dua nama berbeda. Nama juga tidak boleh sama dengan keyword.',
      ),
      table(
        ['Nama', 'Boleh?', 'Alasannya'],
        [
          ['`harga_jual`', 'Boleh', 'Huruf dan garis bawah'],
          ['`meja_2`', 'Boleh', 'Angka boleh, asal tidak di depan'],
          [
            '`harga jual`',
            'Tidak',
            'Spasi memisahkan dua nama, hasilnya `SyntaxError: invalid syntax`',
          ],
          ['`2harga`', 'Tidak', 'Diawali angka, hasilnya `SyntaxError: invalid decimal literal`'],
          ['`class`', 'Tidak', 'Keyword, hasilnya `SyntaxError: invalid syntax`'],
        ],
        'Ketiga pesan error di kolom kanan keluar sungguhan dari Python 3.14.10',
      ),
      code(
        'python',
        `
        import keyword
        print(len(keyword.kwlist))
        print(keyword.iskeyword("class"))
        print(keyword.iskeyword("harga"))
        print(keyword.softkwlist)
        `,
        { filename: 'v_kw.py' },
      ),
      code(
        'text',
        `
        $ python3 v_kw.py
        35
        True
        False
        ['_', 'case', 'match', 'type']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Modul `keyword` dari standard library menyimpan daftar keyword, dan baris `import keyword` memanggilnya supaya bisa dipakai, yang dibahas tuntas di kategori Python Menengah. Hasilnya, Python 3.14 punya 35 keyword. `iskeyword` memeriksa satu kata, dan `softkwlist` berisi empat soft keyword. Kamu tidak perlu menghafal daftarnya. Editor kode mewarnai keyword dengan warna khusus, dan Python menolak bila kamu memakainya.',
      ),
      table(
        ['Keyword Python 3.14', ''],
        [
          [
            '`False` `None` `True` `and` `as` `assert` `async`',
            '`await` `break` `class` `continue` `def` `del` `elif`',
          ],
          [
            '`else` `except` `finally` `for` `from` `global` `if`',
            '`import` `in` `is` `lambda` `nonlocal` `not` `or`',
          ],
          ['`pass` `raise` `return` `try` `while` `with` `yield`', ''],
        ],
        'Dari bagian Keywords di dokumentasi Lexical analysis, sama dengan isi keyword.kwlist',
      ),

      h2('5. Gaya nama yang disepakati'),
      p(
        'Di luar aturan yang dipaksakan Python, ada kesepakatan gaya yang dipakai hampir semua programmer Python, dicatat di PEP 8. Nama variabel ditulis snake_case, huruf kecil dengan garis bawah di antara kata, misalnya `total_harian`. Konstanta ditulis huruf besar semua, misalnya `HARGA_LATTE`. PEP 8 juga meminta huruf l kecil, O besar, dan I besar tidak dipakai sebagai nama satu huruf, karena di beberapa font ketiganya sulit dibedakan dari angka satu dan nol.',
      ),
      p(
        'Kesepakatan paling berguna justru tidak tertulis sebagai aturan, yaitu nama yang menjelaskan isinya. `h` memang lebih pendek dari `harga`, tetapi tiga minggu lagi kamu sendiri tidak akan ingat artinya. Nama boleh agak panjang asalkan jelas. `jumlah_gelas` lebih baik daripada `jg`, dan `stok_croissant` lebih baik daripada `s`.',
      ),

      h2('6. Beberapa nama sekaligus'),
      code(
        'python',
        `
        menu, harga = "Latte", 22000
        print(menu, harga)
        terjual = sisa = 0
        print(terjual, sisa)
        `,
        { filename: 'v_multi.py' },
      ),
      code(
        'text',
        `
        $ python3 v_multi.py
        Latte 22000
        0 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama memberi dua nama sekaligus. Nilai pertama di kanan untuk nama pertama di kiri, nilai kedua untuk nama kedua, dan jumlah keduanya harus sama. Cara ini disebut unpacking, dan sub-bab 4.2 membahasnya lebih dalam. Baris ketiga menempelkan dua nama pada nilai yang sama, cocok untuk membuat beberapa penghitung yang dimulai dari nol.',
      ),

      h2('Coba sendiri'),
      p(
        'Stok Latte pagi ini 40 gelas. Sampai siang terjual 12 dan 9 gelas, lalu datang tambahan bahan untuk 24 gelas. Tulis programnya dengan augmented assignment, dan tebak sisa stoknya sebelum menjalankan.',
      ),
      code(
        'python',
        `
        stok_latte = 40
        stok_latte -= 12
        stok_latte -= 9
        stok_latte += 24
        print("Sisa stok Latte:", stok_latte)
        `,
        { filename: 'v_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 v_coba.py
        Sisa stok Latte: 43
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Empat puluh dikurangi dua puluh satu sama dengan 19, ditambah 24 menjadi 43. Setiap baris mengubah nilai yang ditunjuk nama `stok_latte`, dan urutan barisnya menentukan hasil di setiap langkah.',
      ),

      h2('Rangkuman'),
      ul(
        'Variabel adalah nama untuk sebuah nilai. Tulis nilai sekali, beri nama, lalu pakai namanya di mana-mana.',
        'Tanda `=` berarti simpan. Sisi kanan dihitung lebih dulu, dan `x -= 2` adalah singkatan `x = x - 2`.',
        'Nama menunjuk ke objek dan boleh dipindah ke objek lain, bahkan yang jenisnya berbeda. `type()` menunjukkan jenisnya.',
        'Nama berisi huruf, angka, dan garis bawah, tidak diawali angka, membedakan huruf besar kecil, dan bukan salah satu dari 35 keyword.',
        'PEP 8 memakai snake_case untuk variabel dan HURUF_BESAR untuk konstanta, dan nama yang baik menjelaskan isinya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke kenaikan harga. Dimas menulis ulang script rekap mejanya. Semua harga ditulis sekali di bagian atas sebagai konstanta, dan seluruh perhitungan memakai namanya.',
      ),
      code(
        'python',
        `
        HARGA_KOPI_SUSU = 19000
        HARGA_LATTE = 22000

        meja_1 = 2 * HARGA_KOPI_SUSU
        meja_2 = HARGA_KOPI_SUSU + HARGA_LATTE
        meja_3 = 3 * HARGA_KOPI_SUSU + HARGA_LATTE
        print("Meja 1:", meja_1)
        print("Meja 2:", meja_2)
        print("Meja 3:", meja_3)
        print("Total:", meja_1 + meja_2 + meja_3)
        `,
        { filename: 'v_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 v_studi.py
        Meja 1: 38000
        Meja 2: 41000
        Meja 3: 79000
        Total: 158000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Angka 19000 kini hanya muncul sekali, walau dipakai di tiga meja. Saat harga naik lagi, Dimas cukup mengubah baris pertama, dan tidak mungkin ada tempat yang terlewat. Huruf besar pada `HARGA_KOPI_SUSU` memberi tahu siapa pun yang membaca bahwa nilai ini adalah pengaturan, bukan hasil hitungan yang berubah di tengah program. Baris kosong setelah dua konstanta juga disengaja, karena memisahkan bagian pengaturan dari bagian perhitungan membuat file lebih mudah dibaca.',
      ),
      p(
        'Satu hal tidak bisa dicegah Python. Bila seseorang menulis `HARGA_LATTE = 25000` di tengah program, Python menurutinya tanpa peringatan, karena konstanta di Python hanyalah kesepakatan. Perlindungannya adalah kebiasaan tim, yaitu tidak pernah mengubah nama berhuruf besar. Kategori Python Mahir memperkenalkan alat pemeriksa type hints yang bisa menangkap pelanggaran semacam ini sebelum program dijalankan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        print(total)
        total = 54000
        `,
        { filename: 'v_urut.py' },
      ),
      code(
        'text',
        `
        $ python3 v_urut.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/v_urut.py", line 1, in <module>
            print(total)
                  ^^^^^
        NameError: name 'total' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Nama `total` dipakai di baris 1, tetapi baru dibuat di baris 2. Python berjalan dari atas ke bawah, jadi saat baris 1 dijalankan, nama itu memang belum ada. Pindahkan pembuatan nama ke atas pemakaiannya.',
      ),
      code(
        'text',
        `
        class = "Emas"
        print(class)
        `,
        { filename: 'v_class.py' },
      ),
      code(
        'text',
        `
        $ python3 v_class.py
          File "/home/dimas/belajar-python/v_class.py", line 1
            class = "Emas"
                  ^
        SyntaxError: invalid syntax
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dimas ingin menyimpan kelas member, Emas, dengan nama `class`. Kata itu adalah keyword untuk membuat class, sehingga Python mengharapkan nama class setelahnya dan bingung bertemu tanda sama dengan. Pesannya tidak menyebut keyword sama sekali, jadi kenali polanya. Bila nama yang wajar ditolak dengan invalid syntax, periksa apakah nama itu keyword. Ganti dengan `kelas_member`.',
      ),
      code(
        'python',
        `
        print = 5
        print("Total", 54000)
        `,
        { filename: 'v_print.py' },
      ),
      code(
        'text',
        `
        $ python3 v_print.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/v_print.py", line 2, in <module>
            print("Total", 54000)
            ~~~~~^^^^^^^^^^^^^^^^
        TypeError: 'int' object is not callable
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`print` bukan keyword, melainkan nama fungsi bawaan, sehingga Python mengizinkan `print = 5`. Akibatnya label `print` kini menempel pada angka 5, dan baris 2 mencoba memanggil angka itu seperti fungsi. Callable artinya bisa dipanggil dengan tanda kurung, dan angka tidak bisa. Nama bawaan lain yang sering tertimpa tanpa sengaja adalah `sum`, `max`, `min`, `list`, dan `input`. Jangan memakai nama-nama itu untuk variabel.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`NameError: name 'total' is not defined`",
            'Nama dipakai sebelum dibuat, atau salah ketik',
            'Buat nama di atas pemakaiannya, cocokkan ejaannya',
          ],
          [
            '`SyntaxError: invalid syntax` pada nama yang wajar',
            'Nama itu keyword, misalnya `class`',
            'Pakai nama lain seperti `kelas_member`',
          ],
          [
            "`TypeError: 'int' object is not callable`",
            'Nama fungsi bawaan tertimpa variabel',
            'Ganti nama variabelnya, lalu jalankan ulang',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi nama satu huruf seperti `h`, `j`, `t`',
            'Lebih cepat diketik',
            'Kode jadi teka-teki bagi pembaca, termasuk dirimu sendiri minggu depan',
          ],
          [
            'Memakai `sum`, `list`, atau `input` sebagai nama variabel',
            'Namanya pas dengan isinya',
            'Fungsi bawaan dengan nama itu tertimpa dan baris berikutnya gagal dengan error yang membingungkan',
          ],
          [
            'Mengira konstanta berhuruf besar terlindungi',
            'Bahasa lain punya konstanta yang dikunci',
            'Python tetap mengizinkan `HARGA_LATTE = 25000` tanpa peringatan',
          ],
          [
            'Memakai `Harga` dan `harga` sebagai nama yang sama',
            'Hurufnya sama',
            'Python membedakan huruf besar dan kecil, keduanya dua nama berbeda',
          ],
        ],
      ),
      p(
        "Baris kedua paling licin, karena error-nya muncul jauh dari penyebabnya. Seseorang menulis `sum = 0` di awal program untuk menjumlah penjualan, lalu ratusan baris kemudian rekan kerjanya memanggil fungsi `sum` bawaan dan mendapat `'int' object is not callable`. Baris yang ditunjuk traceback tidak salah sama sekali, seperti pelajaran di sub-bab 1.5. Pakai nama yang lebih spesifik, misalnya `total_penjualan`, dan masalah ini tidak akan pernah terjadi.",
      ),
      callout(
        'tip',
        'Nama yang baik menghemat komentar',
        'Sebelum menulis komentar untuk menjelaskan sebuah angka, coba beri angka itu nama yang menjelaskan dirinya. `ONGKOS_KIRIM = 2000` tidak butuh komentar, sedangkan `total + 2000` selalu memancing pertanyaan dua ribu itu apa.',
      ),

      references(
        {
          label: 'An Informal Introduction to Python',
          href: 'https://docs.python.org/3.14/tutorial/introduction.html',
          source: 'Python',
          note: 'Tanda sama dengan untuk memberi nilai pada variabel',
        },
        {
          label: 'Execution model: Naming and binding',
          href: 'https://docs.python.org/3.14/reference/executionmodel.html#naming-and-binding',
          source: 'Python',
          note: 'Names refer to objects, nama merujuk ke objek',
        },
        {
          label: 'Lexical analysis: Names (identifiers and keywords)',
          href: 'https://docs.python.org/3.14/reference/lexical_analysis.html#identifiers',
          source: 'Python',
          note: 'Aturan nama, daftar keyword, dan soft keyword',
        },
        {
          label: 'keyword — Testing for Python keywords',
          href: 'https://docs.python.org/3.14/library/keyword.html',
          source: 'Python',
        },
        {
          label: 'PEP 8 – Style Guide for Python Code',
          href: 'https://peps.python.org/pep-0008/',
          source: 'Python',
          note: 'Bagian Naming Conventions, termasuk konstanta dan nama yang dihindari',
        },
      ),
    ],
  ),
  written(
    'angka',
    'Angka dan Operasi Hitung',
    13,
    'Bilangan bulat dan pecahan, operator hitung dan urutannya, tiga cara membagi termasuk divmod, pecahan yang tidak selalu tepat, aturan pembulatan ke genap, dan Decimal untuk hitungan uang yang harus persis.',
    [
      p(
        'Tiga mahasiswa makan siang bersama di Kopi Pagi dan tagihannya 86.000. Mereka minta dibagi rata. Kalkulator di ponsel Dimas menjawab 28.666,666 dan seterusnya, padahal uang rupiah tidak punya pecahan sekecil itu. Berapa yang dibayar tiap orang, dan ke mana larinya sisa rupiahnya?',
      ),
      p(
        'Pertanyaan sederhana ini membuka dua hal yang akan terus kamu temui. Python menyimpan bilangan bulat dan bilangan pecahan dengan cara berbeda, dan operasi yang tampak sama, yaitu membagi, punya beberapa bentuk dengan hasil yang berbeda. Sub-bab ini membahas keduanya, ditambah jebakan pembulatan yang bisa membuat laporan keuangan selisih tanpa satu pun pesan error.',
      ),

      terms(
        {
          term: 'int',
          meaning:
            'Singkatan integer, bilangan bulat, dibaca "in-tejer". Contohnya 18000, 3, dan minus 5. Dokumentasi Python menyebut int punya presisi tak terbatas, artinya sebesar apa pun bilangannya tetap dihitung persis. Harga dalam rupiah dan jumlah gelas paling tepat disimpan sebagai int.',
        },
        {
          term: 'float',
          meaning:
            'Bilangan pecahan, ditulis dengan titik sebagai tanda desimal, misalnya `2.5`. Namanya dari floating point, cara komputer menyimpan pecahan dalam bentuk biner. Hasil pembagian dengan garis miring selalu float, walau pembagiannya habis.',
        },
        {
          term: 'operator',
          meaning:
            'Tanda yang mengerjakan sesuatu pada nilai, misalnya `+` untuk menjumlah dan `*` untuk mengali. Python juga punya operator yang tidak ada di kalkulator biasa, yaitu `//` untuk pembagian bulat, `%` untuk sisa bagi, dan `**` untuk pangkat.',
        },
        {
          term: 'floor division (`//`)',
          meaning:
            'Pembagian yang membulatkan hasilnya ke bawah, dibaca "flor di-vi-syen". `86000 // 3` menghasilkan 28666. Dokumentasi menegaskan pembulatannya selalu ke arah minus tak hingga, sehingga untuk bilangan negatif hasilnya berbeda dari sekadar membuang pecahan.',
        },
        {
          term: 'modulo (`%`)',
          meaning:
            'Sisa dari pembagian bulat, dibaca "mo-du-lo". `86000 % 3` menghasilkan 2, karena 28666 kali 3 sama dengan 85998. Di Python, tanda persen ini tidak ada hubungannya dengan persen.',
        },
        {
          term: '`divmod()`',
          meaning:
            'Fungsi bawaan yang mengerjakan `//` dan `%` sekaligus, lalu memberi kedua hasilnya berpasangan. `divmod(86000, 3)` menghasilkan `(28666, 2)`. Pasangan seperti itu disebut tuple, dibahas di sub-bab 4.2.',
        },
        {
          term: '`round()`',
          meaning:
            'Fungsi bawaan untuk membulatkan. Dengan satu argumen ia membulatkan ke bilangan bulat, dan dengan argumen kedua ke sekian angka di belakang titik. Bila nilainya tepat di tengah, dokumentasi menyebut pembulatannya ke arah genap, sehingga `round(2.5)` menghasilkan 2.',
        },
        {
          term: 'Decimal',
          meaning:
            'Jenis angka dari modul `decimal` di standard library yang menyimpan pecahan desimal secara persis. Tutorial resmi menyebutnya sangat membantu untuk aplikasi keuangan dan untuk hasil yang harus sama dengan hitungan tangan. Selalu dibuat dari teks, misalnya `Decimal("0.1")`.',
        },
      ),

      h2('1. Dua jenis angka'),
      code(
        'python',
        `
        print(type(18000))
        print(type(18000.0))
        print(18_000 * 3)
        print(2 ** 100)
        `,
        { filename: 'a_tipe.py' },
      ),
      code(
        'text',
        `
        $ python3 a_tipe.py
        <class 'int'>
        <class 'float'>
        54000
        1267650600228229401496703205376
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Angka tanpa titik adalah int, angka dengan titik adalah float, walau nilainya sama-sama delapan belas ribu. Baris ketiga memperlihatkan bahwa garis bawah boleh dipakai sebagai pemisah ribuan saat mengetik angka, sehingga `18_000` mudah dibaca dan tetap bernilai 18000. Garis bawah itu hanya membantu mata dan tidak ikut tersimpan.',
      ),
      p(
        'Baris keempat menghitung dua pangkat seratus, bilangan 31 digit, dan hasilnya persis sampai digit terakhir. Inilah maksud presisi tak terbatas di dokumentasi. Banyak bahasa lain membatasi bilangan bulat pada ukuran tertentu dan memberi hasil aneh bila batasnya terlewati, sedangkan int Python tidak pernah begitu.',
      ),

      h2('2. Operator hitung dan urutannya'),
      code(
        'python',
        `
        print(54000 - 5000)
        print(18000 * 3)
        print(54000 / 3)
        print(86000 // 3)
        print(86000 % 3)
        print(2 ** 10)
        print(divmod(86000, 3))
        `,
        { filename: 'a_op.py' },
      ),
      code(
        'text',
        `
        $ python3 a_op.py
        49000
        54000
        18000.0
        28666
        2
        1024
        (28666, 2)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      table(
        ['Operator', 'Contoh', 'Hasil', 'Artinya'],
        [
          ['`+` dan `-`', '`54000 - 5000`', '`49000`', 'Tambah dan kurang'],
          ['`*`', '`18000 * 3`', '`54000`', 'Kali'],
          ['`/`', '`54000 / 3`', '`18000.0`', 'Bagi, hasilnya selalu float'],
          ['`//`', '`86000 // 3`', '`28666`', 'Bagi lalu bulatkan ke bawah'],
          ['`%`', '`86000 % 3`', '`2`', 'Sisa bagi'],
          ['`**`', '`2 ** 10`', '`1024`', 'Pangkat'],
        ],
        'Kolom hasil diambil dari keluaran di atas',
      ),
      code(
        'python',
        `
        print(18000 + 15000 * 2)
        print((18000 + 15000) * 2)
        print(2 * 3 ** 2)
        `,
        { filename: 'a_urut.py' },
      ),
      code(
        'text',
        `
        $ python3 a_urut.py
        48000
        66000
        18
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Urutan pengerjaannya sama dengan matematika sekolah. Pangkat dikerjakan paling dulu, lalu kali dan bagi, lalu tambah dan kurang. Baris pertama menghitung 15000 kali 2 lebih dulu, sehingga hasilnya 48000. Bila maksudnya dua kopi susu dan dua Americano, kurung wajib ditulis, dan hasilnya 66000. Baris ketiga menghitung 3 pangkat 2 lebih dulu, baru dikali 2. Bila ragu, tambahkan kurung. Kurung yang tidak perlu tidak pernah merusak hasil, sedangkan kurung yang terlupa bisa.',
      ),

      h2('3. Tiga cara membagi'),
      p(
        'Kembali ke tagihan 86.000 untuk tiga orang. Garis miring `/` memberi hasil pecahan, 28666.666 dan seterusnya, yang tidak bisa dibayar dengan uang. Dua garis miring `//` memberi bagian bulat, 28666, dan persen `%` memberi sisanya, 2. `divmod` memberi keduanya sekaligus. Untuk uang, pasangan bagian bulat dan sisa hampir selalu yang dibutuhkan.',
      ),
      code(
        'python',
        `
        print(7 // 2, 7 % 2)
        print(-7 // 2, -7 % 2)
        print(int(-3.5))
        `,
        { filename: 'a_neg.py' },
      ),
      code(
        'text',
        `
        $ python3 a_neg.py
        3 1
        -4 1
        -3
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Untuk bilangan negatif ada kejutan. `-7 // 2` menghasilkan minus 4, bukan minus 3. Dokumentasi menjelaskan bahwa hasil `//` selalu dibulatkan ke arah minus tak hingga, sehingga minus 3,5 turun ke minus 4. Sisanya ikut menyesuaikan supaya minus 4 kali 2 ditambah 1 tetap sama dengan minus 7. Fungsi `int` berperilaku lain, ia membuang pecahan ke arah nol, sehingga `int(-3.5)` menghasilkan minus 3. Ini penting saat menghitung pengembalian uang yang ditulis sebagai angka negatif.',
      ),

      h2('4. Pecahan tidak selalu tepat'),
      code(
        'python',
        `
        print(0.1 + 0.2)
        print(0.1 + 0.2 == 0.3)
        print(round(0.1 + 0.2, 2) == 0.3)
        import math
        print(math.isclose(0.1 + 0.2, 0.3))
        `,
        { filename: 'a_float.py' },
      ),
      code(
        'text',
        `
        $ python3 a_float.py
        0.30000000000000004
        False
        True
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini bukan bug. Tutorial resmi punya satu bab khusus, Floating-Point Arithmetic, yang menjelaskan bahwa komputer menyimpan pecahan dalam bentuk biner, dan kebanyakan pecahan desimal seperti 0,1 tidak bisa disimpan persis dalam biner. Sama seperti sepertiga tidak bisa ditulis persis dalam desimal, hanya 0,333 dan seterusnya. Akibatnya dua float yang seharusnya sama bisa berbeda di digit ke-17.',
      ),
      p(
        'Tanda `==` yang dipakai di baris kedua membandingkan dua nilai dan menjawab `True` bila sama atau `False` bila berbeda, dan sub-bab 2.5 membahasnya. Pelajarannya, jangan membandingkan dua float dengan `==`. Bulatkan dulu, atau pakai `math.isclose` dari modul `math` yang memeriksa apakah dua angka cukup dekat. Untuk uang, cara paling aman adalah menyimpan rupiah sebagai int sejak awal, sehingga masalah ini tidak pernah muncul.',
      ),

      h2('5. Aturan pembulatan yang mengejutkan'),
      code(
        'python',
        `
        print(round(2.5), round(3.5), round(4.5))
        print(round(2.675, 2))
        print(round(19980.0))
        print(int(19.98), int(-19.98))
        `,
        { filename: 'a_round.py' },
      ),
      code(
        'text',
        `
        $ python3 a_round.py
        2 4 4
        2.67
        19980
        19 -19
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Di sekolah, 2,5 dibulatkan menjadi 3. Python memberi 2. Dokumentasi `round` menjelaskan bahwa bila sebuah nilai tepat di tengah dua kemungkinan, pembulatannya ke arah angka genap. Karena itu 2,5 menjadi 2, sedangkan 3,5 dan 4,5 sama-sama menjadi 4. Aturan ini mengurangi selisih saat banyak angka setengah dibulatkan sekaligus, tetapi berarti `round` tidak cocok bila aturan bisnismu menyebut setengah dibulatkan ke atas.',
      ),
      p(
        'Baris kedua lebih licin. `round(2.675, 2)` menghasilkan 2.67, bukan 2.68, dan dokumentasi `round` sendiri memakai contoh persis ini. Penyebabnya bagian 4. Angka 2,675 tersimpan sebagai float yang sedikit di bawah 2,675, sehingga dibulatkan ke bawah. Baris terakhir mengingatkan bahwa `int` memotong pecahan tanpa membulatkan, jadi `int(19.98)` menghasilkan 19. Jangan memakai `int` untuk membulatkan harga.',
      ),
      code(
        'python',
        `
        from decimal import Decimal, ROUND_HALF_UP
        print(Decimal("0.1") + Decimal("0.2"))
        print(Decimal(0.1))
        print(Decimal("2.5").quantize(Decimal("1"), rounding=ROUND_HALF_UP))
        print(Decimal("2.675").quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))
        `,
        { filename: 'a_dec.py' },
      ),
      code(
        'text',
        `
        $ python3 a_dec.py
        0.3
        0.1000000000000000055511151231257827021181583404541015625
        3
        2.68
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Untuk hitungan yang wajib persis seperti hitungan tangan, tutorial resmi menganjurkan `Decimal` dari modul `decimal`. Baris `from decimal import Decimal, ROUND_HALF_UP` mengambil dua nama dari modul itu. `Decimal("0.1") + Decimal("0.2")` menghasilkan tepat 0.3. Baris kedua memperlihatkan jebakannya. Bila Decimal dibuat dari float, ketidaktepatan float ikut terbawa, sehingga Decimal harus selalu dibuat dari teks berkutip. Method `quantize` membulatkan ke contoh angka yang diberikan, `Decimal("1")` untuk bilangan bulat dan `Decimal("0.01")` untuk dua angka di belakang titik, dan `ROUND_HALF_UP` memilih aturan setengah ke atas seperti di sekolah.',
      ),

      h2('Coba sendiri'),
      p(
        'Dapur Kopi Pagi memanggang 50 croissant, dan satu kotak kemasan berisi 6 croissant. Berapa kotak penuh yang bisa dibuat, dan berapa croissant tersisa di luar kotak? Tebak dulu sebelum menjalankan.',
      ),
      code(
        'python',
        `
        croissant = 50
        isi_kotak = 6
        print("Kotak penuh:", croissant // isi_kotak)
        print("Sisa croissant:", croissant % isi_kotak)
        `,
        { filename: 'a_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 a_coba.py
        Kotak penuh: 8
        Sisa croissant: 2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Delapan kotak berisi 48 croissant, dan 2 sisanya dijual satuan. Pola `//` lalu `%` ini berlaku untuk apa pun yang harus dibagi utuh, dari kemasan sampai lembar uang kembalian.',
      ),

      h2('Rangkuman'),
      ul(
        'int untuk bilangan bulat dengan presisi tak terbatas, float untuk pecahan. Garis bawah boleh dipakai sebagai pemisah ribuan, `18_000`.',
        '`/` selalu menghasilkan float, `//` membulatkan ke bawah ke arah minus tak hingga, `%` memberi sisa, dan `divmod` memberi keduanya.',
        'Urutan operasi mengikuti matematika sekolah, dan kurung selalu aman ditambahkan.',
        'Float tidak selalu tepat, jadi jangan bandingkan dengan `==`. Simpan rupiah sebagai int, atau pakai `math.isclose`.',
        '`round` membulatkan nilai tengah ke genap, `int` memotong tanpa membulatkan, dan `Decimal` dari teks memberi hasil persis dengan aturan pembulatan pilihanmu.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis script untuk tagihan tiga mahasiswa tadi. Ia membandingkan pembagian biasa dengan `divmod`, lalu memeriksa bahwa tidak ada rupiah yang hilang.',
      ),
      code(
        'python',
        `
        tagihan = 86000
        orang = 3
        bagian, sisa = divmod(tagihan, orang)
        print("Per orang:", bagian)
        print("Sisa:", sisa)
        print("Cek:", bagian * orang + sisa)
        print("Kalau dibagi biasa:", tagihan / orang)
        `,
        { filename: 'a_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 a_studi.py
        Per orang: 28666
        Sisa: 2
        Cek: 86000
        Kalau dibagi biasa: 28666.666666666668
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris `bagian, sisa = divmod(tagihan, orang)` memakai cara memberi dua nama sekaligus dari sub-bab 2.1. Setiap orang membayar 28.666, dan sisa 2 rupiah dibayar salah satu dari mereka atau dibulatkan kasir. Baris cek membuktikan 28.666 kali 3 ditambah 2 kembali menjadi 86.000, jadi tidak ada rupiah yang muncul atau hilang. Kebiasaan menulis baris cek seperti ini akan menyelamatkanmu berkali-kali.',
      ),
      p(
        'Baris terakhir memperlihatkan kenapa pembagian biasa tidak dipakai. Selain pecahannya tidak bisa dibayar, digit terakhirnya juga keliru, 668 di ujung padahal seharusnya 666 berulang, akibat penyimpanan biner di bagian 4. Bila hasil seperti ini dibulatkan, dijumlah, lalu dibandingkan dengan total, selisih kecil bisa muncul di laporan. Dengan int, `//`, dan `%`, seluruh hitungan tetap bilangan bulat dan selalu cocok.',
      ),

      h2('Saat error-nya muncul'),
      code('python', `print(86000 % 0)`, { filename: 'a_nol.py' }),
      code(
        'text',
        `
        $ python3 a_nol.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/a_nol.py", line 1, in <module>
            print(86000 % 0)
                  ~~~~~~^~~
        ZeroDivisionError: division by zero
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Sisa bagi dengan nol sama mustahilnya dengan membagi dengan nol, jadi Python 3.14 memberi pesan yang sama untuk `/`, `//`, dan `%`. Di program sungguhan nol seperti ini hampir selalu datang dari data, misalnya jumlah orang yang belum diisi. Bab 3 mengajarkan cara memeriksanya dengan `if` sebelum membagi.',
      ),
      code(
        'python',
        `
        print(2 ** 1000 > 0)
        print(10.0 ** 400)
        `,
        { filename: 'a_overflow.py' },
      ),
      code(
        'text',
        `
        $ python3 a_overflow.py
        True
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/a_overflow.py", line 2, in <module>
            print(10.0 ** 400)
                  ~~~~~^^~~~~
        OverflowError: (34, 'Numerical result out of range')
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perbedaan int dan float terlihat jelas di sini. Dua pangkat seribu, bilangan lebih dari 300 digit, dihitung tanpa masalah karena int tidak punya batas. Sepuluh pangkat 400 dalam float gagal dengan `OverflowError`, artinya hasilnya melampaui batas terbesar yang bisa disimpan float. Angka sebesar ini jarang muncul di kasir, tetapi menunjukkan bahwa float punya batas, sedangkan int tidak.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ZeroDivisionError: division by zero`',
            'Pembagi bernilai nol, untuk `/`, `//`, maupun `%`',
            'Periksa pembagi sebelum membagi, dibahas di Bab 3',
          ],
          [
            "`OverflowError: (34, 'Numerical result out of range')`",
            'Hasil float melampaui batas float',
            'Pakai int bila memang bilangan bulat, atau periksa kenapa angkanya sebesar itu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis pangkat dengan `^`, misalnya `2 ^ 10`',
            'Kalkulator dan spreadsheet memakai tanda itu',
            'Di Python `^` adalah operasi bit XOR. `2 ^ 10` menghasilkan 8 tanpa error',
          ],
          [
            'Menulis delapan belas ribu sebagai `18.000`',
            'Begitu cara menulis di Indonesia',
            'Python membacanya delapan belas koma nol, sehingga `18.000 * 3` menghasilkan `54.0`',
          ],
          [
            'Membandingkan dua float dengan `==`',
            'Di matematika 0,1 ditambah 0,2 memang 0,3',
            '`0.1 + 0.2 == 0.3` menghasilkan `False`',
          ],
          [
            'Memakai `int()` atau `round()` untuk pembulatan uang setengah ke atas',
            'Keduanya membuat angka jadi bulat',
            '`int` memotong, `round` membulatkan ke genap. Pakai `Decimal` dengan `ROUND_HALF_UP`',
          ],
        ],
      ),
      code(
        'python',
        `
        print(2 ^ 10)
        print(2 ** 10)
        `,
        { filename: 'a_xor.py' },
      ),
      code(
        'text',
        `
        $ python3 a_xor.py
        8
        1024
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama tabel paling berbahaya, karena tidak ada error sama sekali. Tanda `^` sah di Python, hanya artinya lain, yaitu operasi XOR pada bit-bit penyusun bilangan yang jarang dibutuhkan pemula. Hasilnya angka yang tampak wajar, 8, dan bisa lolos sampai ke laporan. Untuk pangkat, selalu tulis dua bintang `**`, dan biasakan menebak kira-kira hasilnya sebelum menjalankan program.',
      ),
      callout(
        'tip',
        'Uang sebagai bilangan bulat',
        'Simpan rupiah sebagai int, kerjakan perkalian dan penjumlahan dalam int, dan pakai `//` dengan `%` saat membagi. Bila aturan bisnis menuntut persentase dengan pembulatan tertentu, pakai `Decimal` yang dibuat dari teks. Semakin sedikit float yang menyentuh uang, semakin kecil peluang selisih misterius di laporan.',
      ),

      references(
        {
          label: 'An Informal Introduction to Python: Numbers',
          href: 'https://docs.python.org/3.14/tutorial/introduction.html#numbers',
          source: 'Python',
        },
        {
          label: 'Numeric Types — int, float, complex',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#numeric-types-int-float-complex',
          source: 'Python',
          note: 'Tabel operator, presisi tak terbatas, dan pembulatan floor division',
        },
        {
          label: 'Floating-Point Arithmetic: Issues and Limitations',
          href: 'https://docs.python.org/3.14/tutorial/floatingpoint.html',
          source: 'Python',
        },
        {
          label: 'Built-in Functions: round',
          href: 'https://docs.python.org/3.14/builtins/functions.html#round',
          source: 'Python',
          note: 'Pembulatan ke genap dan contoh round(2.675, 2)',
        },
        {
          label: 'Brief Tour of the Standard Library, Part II',
          href: 'https://docs.python.org/3.14/tutorial/stdlib2.html',
          source: 'Python',
          note: 'Bagian Decimal floating-point arithmetic untuk aplikasi keuangan',
        },
        {
          label: 'decimal — Decimal fixed-point and floating-point arithmetic',
          href: 'https://docs.python.org/3.14/library/decimal.html',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'string',
    'String dan Method-nya',
    13,
    'Menulis teks dengan tanda kutip, escape sequence dan raw string, panjang dan indeks, slicing, string yang tidak bisa diubah, method untuk merapikan teks, serta menyambung dan mencari di dalam teks.',
    [
      p(
        'Kopi Pagi memberi poin untuk setiap pembelian member. Akhir bulan, Bu Rina melihat rekap poin dan heran karena satu pelanggan setianya, Rina Sari, muncul tiga kali dengan poin terpecah. Ternyata kasir mengetik namanya dengan tiga cara, `" rina sari "`, `"RINA SARI"`, dan `"Rina   Sari"` dengan spasi berlebih. Bagi manusia ketiganya jelas orang yang sama. Bagi komputer, ketiganya teks yang berbeda.',
      ),
      p(
        'Teks seperti nama, kode menu, dan alamat adalah data yang paling sering diolah program sehari-hari, dan teks hampir selalu datang dalam keadaan berantakan. Sub-bab ini mengajarkan cara Python menyimpan teks, cara mengambil sebagian isinya, dan method yang merapikannya, sampai ketiga nama tadi menjadi satu.',
      ),

      terms(
        {
          term: 'string (str)',
          meaning:
            'Teks di Python, dibaca "s-tring". Nama jenisnya `str`. Ditulis di antara tanda kutip tunggal atau ganda, misalnya `"Kopi susu"` atau `\'Kopi susu\'`, dan keduanya sama persis. Tanda kutipnya hanya penanda awal dan akhir, tidak ikut menjadi isi teks.',
        },
        {
          term: 'escape sequence',
          meaning:
            'Pasangan garis miring terbalik dan satu karakter yang mewakili karakter khusus. `\\n` berarti pindah baris, `\\t` berarti tab, dan `\\\\` berarti satu garis miring terbalik. Garis miring terbalik di dalam string selalu dibaca sebagai awal escape sequence, dan itulah sumber masalah path Windows di bagian error.',
        },
        {
          term: 'raw string',
          meaning:
            'String yang diawali huruf `r` sebelum tanda kutip, misalnya `r"C:\\Users\\rina"`. Di dalamnya garis miring terbalik dibaca apa adanya, bukan sebagai escape sequence. Tutorial resmi menganjurkannya bila teks berisi banyak garis miring terbalik.',
        },
        {
          term: 'index (indeks)',
          meaning:
            'Nomor posisi sebuah karakter di dalam string, dimulai dari 0. Pada `"Kopi susu"`, `menu[0]` adalah K. Indeks negatif dihitung dari belakang, sehingga `menu[-1]` adalah karakter terakhir, u.',
        },
        {
          term: 'slicing',
          meaning:
            'Mengambil sepotong string dengan bentuk `teks[awal:akhir]`. Karakter di posisi akhir tidak ikut. `"KP-01"[:2]` menghasilkan `"KP"`. Bila awal atau akhir dikosongkan, artinya dari paling depan atau sampai paling belakang.',
        },
        {
          term: 'immutable',
          meaning:
            'Tidak bisa diubah setelah dibuat, dibaca "i-myu-ta-bel". Tutorial resmi menyebut string Python immutable. Method seperti `strip` tidak mengubah string aslinya, melainkan membuat string baru yang harus disimpan dengan nama.',
        },
        {
          term: 'method',
          meaning:
            'Fungsi yang menempel pada sebuah objek dan dipanggil dengan titik, misalnya `nama.strip()`. Bedanya dengan fungsi biasa seperti `len(nama)`, method dipanggil dari objeknya. Setiap jenis objek punya method-nya sendiri, dan daftar method string ada di bagian String Methods dokumentasi.',
        },
        {
          term: '`len()`',
          meaning:
            'Fungsi bawaan yang menghitung panjang, singkatan dari length. `len("Kopi susu")` menghasilkan 9, karena spasi juga dihitung sebagai karakter.',
        },
      ),

      h2('1. Menulis string'),
      code(
        'python',
        `
        print('Menu "Latte" habis')
        print("Kopi susu\\t18000\\nLatte\\t22000")
        `,
        { filename: 's_kutip.py' },
      ),
      code(
        'text',
        `
        $ python3 s_kutip.py
        Menu "Latte" habis
        Kopi susu       18000
        Latte   22000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama memakai tanda kutip tunggal di luar supaya tanda kutip ganda di dalamnya ikut menjadi isi teks. Cara ini lebih mudah dibaca daripada menulis garis miring terbalik di depan setiap tanda kutip. Baris kedua memakai dua escape sequence. `\\t` menyisipkan tab, yang di terminal tampil sebagai lompatan ke kolom berikutnya, dan `\\n` memindahkan sisa teks ke baris baru. Karena lompatan tab bergantung pada panjang teks sebelumnya, Kopi susu dan Latte tidak berakhir di kolom yang sama, dan sub-bab 2.4 punya cara yang lebih rapi.',
      ),
      code(
        'python',
        `
        kop = """KOPI PAGI
        Jl. Pajajaran 12, Bogor
        -----------------------"""
        print(kop)
        `,
        { filename: 's_triple.py' },
      ),
      code(
        'text',
        `
        $ python3 s_triple.py
        KOPI PAGI
        Jl. Pajajaran 12, Bogor
        -----------------------
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tiga tanda kutip berturut-turut membuka string yang boleh melintasi beberapa baris, dan tutorial resmi menyebutnya cara paling mudah menulis teks panjang. Pindah barisnya ikut tersimpan apa adanya, cocok untuk kepala struk yang selalu sama.',
      ),
      code(
        'python',
        `
        print(r"C:\\Users\\rina\\data.csv")
        print("C:\\\\Users\\\\rina\\\\data.csv")
        `,
        { filename: 's_users_raw.py' },
      ),
      code(
        'text',
        `
        $ python3 s_users_raw.py
        C:\\Users\\rina\\data.csv
        C:\\Users\\rina\\data.csv
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Path Windows memakai garis miring terbalik, dan itu bertabrakan dengan escape sequence. Ada dua cara aman yang hasilnya sama. Raw string dengan awalan `r` membaca garis miring terbalik apa adanya, sedangkan cara kedua menggandakan setiap garis miring terbalik. Apa yang terjadi bila keduanya dilupakan diperlihatkan di bagian error.',
      ),

      h2('2. Panjang, indeks, dan slicing'),
      code(
        'python',
        `
        menu = "Kopi susu"
        kode = "KP-01"
        print(len(menu))
        print(menu[0], menu[-1])
        print(menu[0:4])
        print(menu[5:])
        print(kode[:2], kode[3:])
        `,
        { filename: 's_index.py' },
      ),
      code(
        'text',
        `
        $ python3 s_index.py
        9
        K u
        Kopi
        susu
        KP 01
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Kopi susu` punya 9 karakter, karena spasi di tengahnya ikut dihitung. Indeks dimulai dari 0, jadi karakter pertama adalah `menu[0]`, dan indeks negatif menghitung dari belakang, jadi `menu[-1]` adalah karakter terakhir.',
      ),
      p(
        'Untuk slicing, tutorial resmi menyarankan cara mengingat yang praktis, yaitu bayangkan nomor indeks menunjuk ke celah di antara karakter, bukan ke karakternya. Celah sebelum K bernomor 0, celah antara i dan spasi bernomor 4. `menu[0:4]` mengambil semua karakter di antara celah 0 dan celah 4, yaitu Kopi. `menu[5:]` mengambil dari celah 5 sampai akhir, yaitu susu. Perumpamaan celah ini hanya berlaku untuk slicing. Untuk satu karakter seperti `menu[0]`, angkanya tetap berarti karakter di posisi itu.',
      ),
      p(
        'Kode menu Kopi Pagi selalu berbentuk dua huruf, tanda hubung, dua angka. `kode[:2]` mengambil jenisnya, KP untuk kopi, dan `kode[3:]` mengambil nomornya, 01. Slicing seperti ini sering dipakai untuk memecah kode yang formatnya tetap.',
      ),

      h2('3. String tidak bisa diubah'),
      code(
        'python',
        `
        menu = "Kopi susu"
        menu[0] = "k"
        `,
        { filename: 's_ubah.py' },
      ),
      code(
        'text',
        `
        $ python3 s_ubah.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/s_ubah.py", line 2, in <module>
            menu[0] = "k"
            ~~~~^^^
        TypeError: 'str' object does not support item assignment
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Item assignment adalah mengganti satu bagian dengan tanda sama dengan, dan string menolaknya. Tutorial resmi menyebut string Python immutable, tidak bisa diubah. Yang bisa dilakukan adalah membuat string baru dari string lama, misalnya `"k" + menu[1:]`, lalu menyimpannya. Sifat ini menjelaskan perilaku method di bagian berikutnya, yang selalu memberi string baru alih-alih mengubah yang lama.',
      ),

      h2('4. Method untuk merapikan teks'),
      code(
        'python',
        `
        nama = "  rina SARI  "
        print(nama.strip())
        print(nama.strip().lower())
        print(nama.strip().title())
        print("18.000".replace(".", ""))
        print("KP-01".startswith("KP"))
        print("Kopi susu".find("susu"))
        print("Kopi susu".count("u"))
        print("18000".isdigit())
        `,
        { filename: 's_method.py' },
      ),
      code(
        'text',
        `
        $ python3 s_method.py
        rina SARI
        rina sari
        Rina Sari
        18000
        True
        5
        2
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      table(
        ['Method', 'Yang dikerjakannya'],
        [
          [
            '`strip()`',
            'Membuang spasi di awal dan akhir. Ada juga `lstrip` untuk kiri dan `rstrip` untuk kanan',
          ],
          ['`lower()` dan `upper()`', 'Mengubah semua huruf menjadi kecil atau besar'],
          ['`title()`', 'Huruf pertama setiap kata besar, sisanya kecil'],
          ['`replace(lama, baru)`', 'Mengganti setiap kemunculan teks lama dengan teks baru'],
          [
            '`startswith` dan `endswith`',
            'Menjawab `True` bila teks diawali atau diakhiri potongan tertentu',
          ],
          ['`find(potongan)`', 'Indeks kemunculan pertama, atau -1 bila tidak ada'],
          ['`count(potongan)`', 'Berapa kali potongan muncul'],
          ['`isdigit()`', 'Menjawab `True` bila semua karakter adalah angka'],
        ],
        'Dari bagian String Methods dokumentasi Python',
      ),
      p(
        'Method bisa dirangkai. `nama.strip().title()` berarti buang spasi dulu, lalu jadikan huruf awal setiap kata besar. Python mengerjakan rangkaian dari kiri ke kanan, dan setiap method bekerja pada hasil method sebelumnya. Hasil `True` dan `False` dari `startswith` dan `isdigit` adalah nilai benar dan salah, yang dibahas di sub-bab 2.5. Baris `replace` membuang titik ribuan dari `"18.000"`, langkah yang sering dibutuhkan sebelum teks harga diubah menjadi angka di sub-bab 2.6.',
      ),
      code(
        'python',
        `
        pesanan = "KP-01,KP-02,TH-01"
        print(pesanan.split(","))
        print(" + ".join(pesanan.split(",")))
        print(" ".join("Rina   Sari".split()))
        `,
        { filename: 's_split.py' },
      ),
      code(
        'text',
        `
        $ python3 s_split.py
        ['KP-01', 'KP-02', 'TH-01']
        KP-01 + KP-02 + TH-01
        Rina Sari
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`split(",")` memecah teks di setiap koma dan menghasilkan list, deretan nilai dalam kurung siku yang dibahas tuntas di sub-bab 4.1. `join` melakukan kebalikannya. Ia dipanggil dari teks pemisahnya, `" + "`, lalu menyambung semua potongan dengan pemisah itu. Baris terakhir adalah trik yang sangat berguna. `split()` tanpa argumen memecah di setiap deretan spasi berapa pun panjangnya, lalu `" ".join` menyambungnya lagi dengan satu spasi, sehingga spasi berlebih di tengah nama hilang.',
      ),

      h2('5. Menyambung, mengulang, dan mencari'),
      code(
        'python',
        `
        print("susu" in "Kopi susu")
        print("Susu" in "Kopi susu")
        print("Kopi" + " " + "susu")
        print("=" * 20)
        `,
        { filename: 's_in.py' },
      ),
      code(
        'text',
        `
        $ python3 s_in.py
        True
        False
        Kopi susu
        ====================
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`in` memeriksa apakah sebuah potongan ada di dalam teks. Pemeriksaan ini membedakan huruf besar dan kecil, sehingga Susu dengan S besar tidak ditemukan. Tanda `+` menyambung dua string, dan `*` dengan bilangan bulat mengulang string, yang sudah dipakai untuk garis pemisah struk. Ingat dari sub-bab 1.5, `+` hanya menyambung string dengan string. Angka harus diubah dulu menjadi teks dengan `str()`, dibahas di sub-bab 2.6.',
      ),

      h2('Coba sendiri'),
      p(
        'Kasir mengetik kode menu Teh lemon sebagai `"th-02 "`, huruf kecil dengan spasi di belakang. Rapikan menjadi kode baku, lalu ambil jenis dan nomornya. Tebak keempat baris keluarannya.',
      ),
      code(
        'python',
        `
        kode = "th-02 "
        kode = kode.strip().upper()
        print(kode)
        print(kode[:2])
        print(kode[3:])
        print(len(kode))
        `,
        { filename: 's_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 s_coba.py
        TH-02
        TH
        02
        5
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perhatikan baris kedua. Hasil `strip().upper()` disimpan kembali ke nama `kode`, karena method tidak mengubah string aslinya. Setelah spasi dibuang, panjangnya 5, bukan 6.',
      ),

      h2('Rangkuman'),
      ul(
        'String ditulis di antara tanda kutip tunggal atau ganda. Tiga tanda kutip membuat teks beberapa baris.',
        'Garis miring terbalik memulai escape sequence seperti `\\n` dan `\\t`. Pakai raw string `r"..."` untuk path Windows.',
        'Indeks dimulai dari 0, indeks negatif dari belakang, dan slicing `teks[awal:akhir]` tidak menyertakan posisi akhir.',
        'String immutable. Method seperti `strip`, `lower`, `title`, dan `replace` menghasilkan string baru yang harus disimpan.',
        '`split` memecah teks menjadi list, `join` menyambungnya, dan `in` mencari potongan dengan membedakan huruf besar kecil.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis aturan perapian nama member, lalu mencobanya pada tiga cara kasir mengetik nama Rina Sari.',
      ),
      code(
        'python',
        `
        nama_1 = " rina sari "
        nama_2 = "RINA SARI"
        nama_3 = "Rina   Sari"
        bersih_1 = " ".join(nama_1.split()).title()
        bersih_2 = " ".join(nama_2.split()).title()
        bersih_3 = " ".join(nama_3.split()).title()
        print(bersih_1)
        print(bersih_2)
        print(bersih_3)
        print(bersih_1 == bersih_2 == bersih_3)
        `,
        { filename: 's_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 s_studi.py
        Rina Sari
        Rina Sari
        Rina Sari
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Aturannya dua langkah. `" ".join(nama.split())` merapikan spasi, sekaligus membuang spasi di awal dan akhir karena `split()` tanpa argumen mengabaikannya. Lalu `title()` menyeragamkan huruf besar kecil. Baris terakhir membandingkan ketiga hasil, dan `True` berarti ketiganya kini sama persis.',
      ),
      p(
        'Aturan ini cukup untuk nama sederhana, tetapi punya batas yang perlu Dimas sadari. `title()` membuat huruf setelah tanda kutip tunggal menjadi besar, jadi nama dengan apostrof bisa berubah aneh, dan dokumentasi `str.title` sendiri menyebut keterbatasan ini. Nama yang memang ditulis dengan huruf besar di tengah juga ikut diubah. Untuk mencocokkan member, yang penting kedua sisi diperlakukan dengan aturan yang sama. Untuk mencetak nama di struk, sebaiknya pakai nama seperti yang didaftarkan pemiliknya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        nama = "  Rina  "
        print(nama.trim())
        `,
        { filename: 's_trim.py' },
      ),
      code(
        'text',
        `
        $ python3 s_trim.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/s_trim.py", line 2, in <module>
            print(nama.trim())
                  ^^^^^^^^^
        AttributeError: 'str' object has no attribute 'trim'. Did you mean: 'strip'?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Programmer yang pernah memakai JavaScript sering menulis `trim`, nama method yang sama fungsinya di bahasa itu. `AttributeError` berarti objek tidak punya atribut atau method dengan nama itu. Python 3.14 menyarankan nama yang mirip, `strip`, dan sarannya tepat.',
      ),
      code(
        'python',
        `
        menu = "Kopi susu"
        print(menu[5:20])
        print(menu[20])
        `,
        { filename: 's_index_err.py' },
      ),
      code(
        'text',
        `
        $ python3 s_index_err.py
        susu
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/s_index_err.py", line 3, in <module>
            print(menu[20])
                  ~~~~^^^^
        IndexError: string index out of range
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua baris ini memperlihatkan perbedaan yang dicatat tutorial resmi. Slicing di luar batas ditangani dengan tenang, sehingga `menu[5:20]` hanya memberi apa yang ada, yaitu susu. Indeks tunggal di luar batas ditolak dengan `IndexError`, karena tidak ada karakter di posisi 20.',
      ),
      code(
        'text',
        `
        print("C:\\Users\\rina\\data.csv")
        `,
        { filename: 's_users.py' },
      ),
      code(
        'text',
        `
        $ python3 s_users.py
          File "/home/dimas/belajar-python/s_users.py", line 1
            print("C:\\Users\\rina\\data.csv")
                  ^^^^^^^^^^^^^^^^^^^^^^^^
        SyntaxError: (unicode error) 'unicodeescape' codec can't decode bytes in position 2-3: truncated \\UXXXXXXXX escape
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pesan ini menakutkan, tetapi penyebabnya sederhana. `\\U` adalah awal escape sequence untuk karakter Unicode yang harus diikuti delapan digit heksadesimal. Python menemukan `\\Users` dan tidak bisa membacanya sebagai kode Unicode, sehingga seluruh file ditolak. Hampir semua path Windows yang diawali `C:\\Users` memicu error ini. Perbaikannya raw string atau garis miring terbalik ganda dari bagian 1.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`AttributeError: 'str' object has no attribute 'trim'`",
            'Nama method dari bahasa lain atau salah ketik',
            'Ikuti saran Did you mean, atau cari di String Methods',
          ],
          [
            '`IndexError: string index out of range`',
            'Indeks tunggal melebihi panjang teks',
            'Periksa `len()`, atau pakai slicing yang tidak error',
          ],
          [
            "`TypeError: 'str' object does not support item assignment`",
            'Mencoba mengubah satu karakter string',
            'Buat string baru, misalnya `"k" + menu[1:]`',
          ],
          [
            "`SyntaxError: (unicode error) 'unicodeescape' codec can't decode bytes`",
            'Path Windows `C:\\Users` di string biasa',
            'Pakai raw string `r"C:\\Users\\..."`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memanggil `nama.strip()` tanpa menyimpan hasilnya',
            'Di banyak aplikasi, perintah merapikan langsung mengubah teksnya',
            'String immutable, jadi `nama` tetap berisi spasi',
          ],
          [
            'Mengambil huruf pertama dengan `menu[1]`',
            'Manusia menghitung dari satu',
            '`menu[1]` adalah huruf kedua, o. Huruf pertama `menu[0]`',
          ],
          [
            'Membandingkan nama tanpa menyeragamkan huruf',
            'Rina dan rina jelas orang yang sama',
            '`"Rina" == "rina"` menghasilkan `False`',
          ],
          [
            'Menulis path Windows di string biasa',
            'Path itu disalin persis dari File Explorer',
            'Garis miring terbalik dibaca sebagai escape sequence',
          ],
        ],
      ),
      code(
        'python',
        `
        nama = "  Rina  "
        nama.strip()
        print("[" + nama + "]")
        nama = nama.strip()
        print("[" + nama + "]")
        `,
        { filename: 's_tetap.py' },
      ),
      code(
        'text',
        `
        $ python3 s_tetap.py
        [  Rina  ]
        [Rina]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama tabel paling sering terjadi, dan contoh di atas memperlihatkannya. Kurung siku ditambahkan supaya spasi terlihat. Pemanggilan `nama.strip()` di baris kedua memang membuat string baru tanpa spasi, tetapi string itu tidak disimpan ke mana pun dan langsung hilang. Baru setelah hasilnya disimpan kembali ke `nama`, spasinya benar-benar hilang. Tidak ada error yang memperingatkan, jadi biasakan selalu menyimpan hasil method string.',
      ),
      callout(
        'tip',
        'Rapikan di pintu masuk',
        'Teks yang datang dari luar program, entah ketikan kasir atau isi file, rapikan sekali saat pertama diterima, misalnya dengan `strip`, lalu simpan hasilnya. Bagian program sesudahnya bisa menganggap teksnya sudah bersih dan tidak perlu merapikan berulang kali di setiap tempat.',
      ),

      references(
        {
          label: 'An Informal Introduction to Python: Text',
          href: 'https://docs.python.org/3.14/tutorial/introduction.html#text',
          source: 'Python',
          note: 'Tanda kutip, escape sequence, raw string, indeks, slicing, dan immutable',
        },
        {
          label: 'Text Sequence Type — str',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#textseq',
          source: 'Python',
        },
        {
          label: 'String Methods',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#string-methods',
          source: 'Python',
          note: 'Daftar lengkap method string, termasuk batas str.title',
        },
        {
          label: 'Lexical analysis: String and Bytes literals',
          href: 'https://docs.python.org/3.14/reference/lexical_analysis.html#strings',
          source: 'Python',
          note: 'Tabel escape sequence dan raw string',
        },
      ),
    ],
  ),
  written(
    'f-string',
    'Format Output dengan f-string',
    12,
    'Menyisipkan nilai ke dalam teks dengan f-string, mengatur lebar dan perataan kolom, pemisah ribuan, angka di belakang titik dan persen, penanda sama dengan untuk memeriksa nilai, serta beda str dan repr.',
    [
      p(
        'Struk meja 4 di sub-bab 1.4 masih mengganggu Dimas. Baris pesanannya kebetulan rata, tetapi baris totalnya bergeser karena kata Total lebih pendek dari Kopi susu. Bu Rina juga ingin harga ditulis dengan titik ribuan seperti di struk mesin kasir, 36.000, bukan 36000. Dengan `print` dan `sep` saja, keduanya tidak mungkin.',
      ),
      p(
        'Python punya cara menulis teks yang isinya diambil dari nilai, sekaligus mengatur lebar, perataan, dan bentuk angkanya, yaitu f-string. Sub-bab ini membangun struk yang rapi langkah demi langkah, dan di akhir struk meja 4 akan tampil persis seperti struk sungguhan.',
      ),

      terms(
        {
          term: 'f-string',
          meaning:
            'String yang diawali huruf `f` sebelum tanda kutip, singkatan dari formatted string literal. Di dalamnya, apa pun yang ditulis di antara kurung kurawal dihitung lalu hasilnya disisipkan ke teks. `f"Total {total}"` dengan `total` berisi 56000 menjadi `Total 56000`.',
        },
        {
          term: 'replacement field (`{}`)',
          meaning:
            'Bagian berkurung kurawal di dalam f-string, tempat sebuah nilai disisipkan. Isinya boleh nama, hitungan, atau pemanggilan method, misalnya `{jumlah * harga}` atau `{menu.upper()}`. Untuk menulis kurung kurawal sebagai teks biasa, gandakan menjadi `{{` dan `}}`.',
        },
        {
          term: 'format specifier',
          meaning:
            'Petunjuk bentuk tampilan yang ditulis setelah titik dua di dalam kurung kurawal, misalnya `{harga:>8,}`. Aturan lengkapnya disebut Format Specification Mini-Language di dokumentasi modul `string`, dan bagian 2 sampai 4 sub-bab ini memakai bagian yang paling sering dibutuhkan.',
        },
        {
          term: 'width (lebar)',
          meaning:
            'Jumlah karakter minimal yang ditempati sebuah nilai. `{menu:12}` membuat nama menu selalu menempati 12 karakter, dan sisanya diisi spasi. Lebar tetap inilah yang membuat kolom struk rata.',
        },
        {
          term: 'alignment (`<`, `>`, `^`)',
          meaning:
            'Arah perataan di dalam lebar yang tersedia. `<` rata kiri, `>` rata kanan, dan `^` tengah. Dokumentasi menyebut angka rata kanan secara bawaan, sedangkan teks rata kiri.',
        },
        {
          term: 'grouping option (`,` dan `_`)',
          meaning:
            'Pemisah kelompok ribuan untuk angka. `{54000:,}` menghasilkan `54,000` dengan koma gaya Inggris, dan `{54000:_}` memakai garis bawah. Pemisah titik ala Indonesia tidak tersedia langsung, sehingga koma diganti titik dengan `replace` setelah angka diformat.',
        },
        {
          term: '`repr()`',
          meaning:
            'Fungsi bawaan yang memberi bentuk sebuah nilai seperti ditulis di kode, dibaca "re-per". Untuk teks, hasilnya lengkap dengan tanda kutip, misalnya `\'Latte\'`, persis yang ditampilkan REPL di sub-bab 1.3. Di f-string, `{menu!r}` memakai `repr` alih-alih tampilan biasa.',
        },
      ),

      h2('1. Menyisipkan nilai ke dalam teks'),
      code(
        'python',
        `
        menu = "Latte"
        jumlah = 2
        harga = 22000
        print(f"{jumlah} {menu} = {jumlah * harga}")
        print(f"Pesanan: {menu.upper()}")
        `,
        { filename: 'f_dasar.py' },
      ),
      code(
        'text',
        `
        $ python3 f_dasar.py
        2 Latte = 44000
        Pesanan: LATTE
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Huruf `f` di depan tanda kutip mengubah cara Python membaca teksnya. Setiap kurung kurawal dihitung, lalu hasilnya disisipkan. `{jumlah * harga}` menghitung 2 kali 22000 lebih dulu, dan `{menu.upper()}` memanggil method seperti di sub-bab 2.3. Tutorial resmi menyebut f-string memungkinkan nilai ekspresi Python dimasukkan ke dalam string. Dibanding menyambung dengan `+`, f-string tidak memerlukan `str()` untuk angka dan jauh lebih mudah dibaca.',
      ),

      h2('2. Lebar dan perataan kolom'),
      code(
        'python',
        `
        print(f"{'Kopi susu':<12}{'x2':>4}{36000:>8}")
        print(f"{'Croissant':<12}{'x1':>4}{20000:>8}")
        print("-" * 24)
        print(f"{'Total':<16}{56000:>8}")
        `,
        { filename: 'f_rata.py' },
      ),
      code(
        'text',
        `
        $ python3 f_rata.py
        Kopi susu     x2   36000
        Croissant     x1   20000
        ------------------------
        Total              56000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        "Setiap kolom kini punya lebar tetap. `{'Kopi susu':<12}` menaruh nama menu rata kiri dalam 12 karakter, `{'x2':>4}` menaruh jumlah rata kanan dalam 4 karakter, dan `{36000:>8}` menaruh harga rata kanan dalam 8 karakter. Total memakai lebar 16 untuk labelnya, sama dengan 12 ditambah 4, sehingga angkanya jatuh di kolom yang sama dengan harga di atasnya. Teks di dalam kurung kurawal ditulis dengan tanda kutip tunggal karena f-string-nya memakai tanda kutip ganda.",
      ),
      p(
        'Bila nilainya lebih panjang dari lebar yang diminta, Python tidak memotongnya. Dokumentasi menyebut angka setelah titik dua sebagai lebar minimum, jadi nilai yang lebih panjang tetap tampil utuh dan hanya kolomnya yang bergeser. Pilih lebar berdasarkan nilai terpanjang yang mungkin muncul.',
      ),

      h2('3. Pemisah ribuan, desimal, dan persen'),
      code(
        'python',
        `
        print(f"{54000:,}")
        print(f"{54000:,}".replace(",", "."))
        print(f"{1234567:_}")
        print(f"{0.05:.0%}")
        print(f"{22000 / 3:.2f}")
        print(f"{7:03}")
        print(f"{'Latte':^11}|")
        print(f"{'Latte':*^11}")
        `,
        { filename: 'f_angka.py' },
      ),
      code(
        'text',
        `
        $ python3 f_angka.py
        54,000
        54.000
        1_234_567
        5%
        7333.33
        007
           Latte   |
        ***Latte***
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      table(
        ['Format', 'Hasil', 'Artinya'],
        [
          ['`{54000:,}`', '`54,000`', 'Pemisah ribuan koma'],
          ['`{1234567:_}`', '`1_234_567`', 'Pemisah ribuan garis bawah'],
          ['`{0.05:.0%}`', '`5%`', 'Dikali 100, nol angka di belakang titik, diberi tanda persen'],
          ['`{22000 / 3:.2f}`', '`7333.33`', 'Dua angka di belakang titik, dibulatkan'],
          ['`{7:03}`', '`007`', 'Lebar 3, sisa diisi nol, cocok untuk nomor antrean'],
          ["`{'Latte':^11}`", '`   Latte   `', 'Tengah dalam 11 karakter'],
          ["`{'Latte':*^11}`", '`***Latte***`', 'Tengah, sisa diisi bintang'],
        ],
        'Kolom hasil diambil dari keluaran di atas',
      ),
      p(
        'Dokumentasi Format Specification Mini-Language menyebut tipe `%` mengalikan angka dengan 100 lalu menambahkan tanda persen, sehingga diskon disimpan sebagai `0.05` tetapi tampil `5%`. Pemisah ribuan hanya tersedia sebagai koma atau garis bawah. Untuk gaya Indonesia, format angkanya dulu dengan koma, lalu ganti koma menjadi titik dengan `replace`, seperti baris kedua. Karakter sebelum tanda perataan, misalnya bintang di baris terakhir, adalah karakter pengisi, dan bawaannya spasi.',
      ),

      h2('4. Memeriksa nilai dengan tanda sama dengan'),
      code(
        'python',
        `
        total = 56000
        print(f"{total=}")
        print(f"{total * 0.95=}")
        print(f"{total = :,}")
        `,
        { filename: 'f_debug.py' },
      ),
      code(
        'text',
        `
        $ python3 f_debug.py
        total=56000
        total * 0.95=53200.0
        total = 56,000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanda sama dengan sebelum kurung kurawal ditutup mencetak tulisan ekspresinya, tanda sama dengan, lalu nilainya. Tutorial resmi menyebut penanda ini untuk menampilkan ekspresi sekaligus hasilnya. Ini cara cepat memeriksa nilai saat menelusuri error seperti di sub-bab 1.5, karena kamu langsung tahu nilai mana yang tercetak. Spasi di sekitar tanda sama dengan ikut tercetak, dan format specifier tetap bisa ditambahkan setelahnya, seperti baris ketiga.',
      ),

      h2('5. Kurung kurawal sebagai teks, str, dan repr'),
      code(
        'python',
        `
        menu = "Latte"
        print(f"{{menu}} berisi {menu}")
        print(menu)
        print(repr(menu))
        print(f"{menu!r}")
        print(f"Menu: {menu!r} habis")
        `,
        { filename: 'f_repr.py' },
      ),
      code(
        'text',
        `
        $ python3 f_repr.py
        {menu} berisi Latte
        Latte
        'Latte'
        'Latte'
        Menu: 'Latte' habis
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kurung kurawal ganda menghasilkan satu kurung kurawal sebagai teks biasa, sehingga baris pertama mencetak tulisan `{menu}` lalu nilai `menu`. Tiga baris berikutnya memperlihatkan dua cara menampilkan nilai yang sama. Tampilan biasa, yang dipakai `print`, menunjukkan isi teks untuk dibaca manusia. `repr` menunjukkan bentuk nilai seperti ditulis di kode, lengkap dengan tanda kutip. Di f-string, `!r` memilih bentuk `repr`. Bentuk ini berguna saat memeriksa data, karena spasi tersembunyi di awal atau akhir teks langsung terlihat di antara tanda kutip.',
      ),

      h2('Coba sendiri'),
      p(
        'Total belanja member 145.000 dengan diskon 10 persen. Tampilkan persen diskonnya dan jumlah yang dibayar dengan titik ribuan. Tebak dulu hasilnya.',
      ),
      code(
        'python',
        `
        diskon = 0.1
        total = 145000
        bayar = total * (1 - diskon)
        bayar_teks = f"{bayar:,.0f}".replace(",", ".")
        print(f"Diskon {diskon:.0%}, bayar Rp{bayar_teks}")
        `,
        { filename: 'f_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 f_coba.py
        Diskon 10%, bayar Rp130.500
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Format `,.0f` menggabungkan pemisah ribuan dengan nol angka di belakang titik, karena `bayar` adalah float hasil perkalian dengan `0.9`. Angkanya diformat dan diganti titiknya di baris tersendiri, lalu baru disisipkan ke kalimat. Kenapa tidak `replace` sekali di akhir kalimat? Karena koma setelah 10% ikut berubah menjadi titik, dan kesalahan umum di bawah membahasnya.',
      ),

      h2('Rangkuman'),
      ul(
        'f-string diawali `f`, dan isi kurung kurawalnya dihitung lalu disisipkan, baik nama, hitungan, maupun pemanggilan method.',
        'Format specifier setelah titik dua mengatur lebar, perataan `<` `>` `^`, dan karakter pengisi, sehingga kolom struk bisa rata.',
        '`,` dan `_` memisahkan ribuan, `.2f` mengatur angka di belakang titik, dan `%` mengalikan 100 lalu menambah tanda persen.',
        'Pemisah titik ala Indonesia dibuat dengan `replace(",", ".")` pada teks angkanya saja.',
        '`{nilai=}` mencetak ekspresi dan hasilnya untuk memeriksa nilai, dan `!r` menampilkan bentuk `repr` lengkap dengan tanda kutip.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis ulang struk meja 4 dengan f-string. Lebar setiap kolom ditentukan sekali, dan semua harga ditulis dengan titik ribuan.',
      ),
      code(
        'python',
        `
        menu_1, jumlah_1, harga_1 = "Kopi susu", 2, 18000
        menu_2, jumlah_2, harga_2 = "Croissant", 1, 20000
        subtotal_1 = jumlah_1 * harga_1
        subtotal_2 = jumlah_2 * harga_2
        total = subtotal_1 + subtotal_2

        print(f"{'KOPI PAGI - Cabang Bogor':^28}")
        print("-" * 28)
        print(f"{menu_1:<14}{jumlah_1:>3}{subtotal_1:>11,}".replace(",", "."))
        print(f"{menu_2:<14}{jumlah_2:>3}{subtotal_2:>11,}".replace(",", "."))
        print("-" * 28)
        print(f"{'Total':<17}{total:>11,}".replace(",", "."))
        `,
        { filename: 'f_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 f_studi.py
          KOPI PAGI - Cabang Bogor
        ----------------------------
        Kopi susu       2     36.000
        Croissant       1     20.000
        ----------------------------
        Total                 56.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Lebar struk 28 karakter. Nama menu menempati 14, jumlah 3, dan subtotal 11, totalnya 28. Label Total menempati 17, sama dengan 14 ditambah 3, sehingga angka total jatuh tepat di bawah kolom subtotal. Judul diratakan tengah dalam 28 karakter. Kini setiap angka berakhir di kolom yang sama, apa pun panjang nama menunya, selama tidak melebihi 14 karakter.',
      ),
      p(
        'Di sini `replace` dipanggil pada seluruh baris, dan itu aman karena tidak ada koma lain di baris pesanan. Bila suatu saat nama menu memuat koma, misalnya Roti bakar, keju, koma itu ikut berubah menjadi titik. Dimas mencatatnya sebagai batas yang diketahui. Bab 5 memperbaikinya dengan fungsi `format_rupiah` yang hanya menyentuh angkanya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        total = 56000
        print("Total: {total}")
        `,
        { filename: 'f_lupa.py' },
      ),
      code(
        'text',
        `
        $ python3 f_lupa.py
        Total: {total}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Huruf `f` terlupa, sehingga kurung kurawal dicetak apa adanya sebagai teks biasa. Tidak ada error sama sekali, dan kesalahannya baru terlihat saat struk dibaca. Inilah kesalahan f-string yang paling sering terjadi.',
      ),
      code(
        'python',
        `
        menu = "Latte"
        print(f"{menu:,}")
        `,
        { filename: 'f_koma_str.py' },
      ),
      code(
        'text',
        `
        $ python3 f_koma_str.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/f_koma_str.py", line 2, in <module>
            print(f"{menu:,}")
                    ^^^^^^^^
        ValueError: Cannot specify ',' with 's'.
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pemisah ribuan hanya berlaku untuk angka. Huruf `s` di pesannya adalah tipe tampilan untuk string, jadi pesannya berarti koma tidak bisa dipakai bersama teks. Penyebab paling umum adalah harga yang ternyata masih berupa teks, misalnya hasil `input()` yang belum diubah dengan `int()`, dibahas di sub-bab 2.6.',
      ),
      code(
        'python',
        `
        menu = "Latte"
        print(f"{menu:d}")
        `,
        { filename: 'f_d_str.py' },
      ),
      code(
        'text',
        `
        $ python3 f_d_str.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/f_d_str.py", line 2, in <module>
            print(f"{menu:d}")
                    ^^^^^^^^
        ValueError: Unknown format code 'd' for object of type 'str'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tipe `d` berarti bilangan bulat desimal, dan tidak dikenal untuk objek bertipe `str`. Pesan ini muncul untuk setiap kode format angka yang dipakai pada teks, seperti `f`, `d`, dan `%`. Seperti error sebelumnya, periksa jenis nilainya dengan `type()`.',
      ),
      code(
        'text',
        `
        total = 56000
        print(f"Total: {total")
        `,
        { filename: 'f_kurung.py' },
      ),
      code(
        'text',
        `
        $ python3 f_kurung.py
          File "/home/dimas/belajar-python/f_kurung.py", line 2
            print(f"Total: {total")
                                 ^
        SyntaxError: f-string: expecting '}'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kurung kurawal pembuka tidak ditutup. Pesannya jelas, f-string mengharapkan tanda penutup, dan tanda topi menunjuk tempat Python menyadarinya. Karena ini syntax error, seluruh file tidak dijalankan.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Kurung kurawal tercetak apa adanya',
            'Huruf `f` terlupa',
            'Tambahkan `f` di depan tanda kutip',
          ],
          [
            "`ValueError: Cannot specify ',' with 's'.`",
            'Pemisah ribuan dipakai pada teks',
            'Ubah nilainya menjadi angka dengan `int()` lebih dulu',
          ],
          [
            "`ValueError: Unknown format code 'd' for object of type 'str'`",
            'Kode format angka dipakai pada teks',
            'Periksa jenisnya dengan `type()`, ubah menjadi angka',
          ],
          [
            "`SyntaxError: f-string: expecting '}'`",
            'Kurung kurawal tidak ditutup',
            'Tutup kurung kurawal di posisi yang ditunjuk',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memanggil `replace(",", ".")` pada seluruh kalimat',
            'Cara cepat mengganti pemisah ribuan',
            'Koma lain di kalimat, misalnya setelah persen, ikut menjadi titik',
          ],
          [
            'Memformat uang dengan `.2f`',
            'Kebiasaan menulis dua angka di belakang koma',
            'Rupiah tidak punya sen, sehingga struk menampilkan .00 yang membingungkan',
          ],
          [
            'Menyimpan diskon sebagai `10` lalu memakai `:%`',
            'Diskonnya memang sepuluh persen',
            'Tipe `%` mengalikan 100, sehingga tampil `1000%`',
          ],
          [
            'Memilih lebar kolom sependek nilai contoh',
            'Contohnya sudah terlihat rapi',
            'Nilai yang lebih panjang tidak dipotong dan menggeser seluruh kolom',
          ],
        ],
      ),
      p(
        'Baris pertama tabel adalah alasan Coba sendiri di atas memformat angka di baris terpisah. Kalimat `f"Diskon {diskon:.0%}, bayar Rp{bayar:,.0f}"` yang langsung diberi `replace` akan menjadi `Diskon 10%. bayar Rp130.500`, dengan titik yang salah setelah persen. Tidak ada error, hanya struk yang aneh dibaca. Ganti pemisah hanya pada teks angkanya, lalu sisipkan hasilnya ke kalimat.',
      ),
      callout(
        'tip',
        'Sejak Python 3.12, tanda kutip di dalam f-string lebih bebas',
        'Halaman What\'s New Python 3.12 mencatat PEP 701, yang mengizinkan f-string memakai tanda kutip yang sama di dalam kurung kurawalnya, misalnya `f"{"latte".upper()}"`. Di Python 3.11 ke bawah, bentuk itu syntax error. Supaya kodemu bisa dijalankan di versi lama dan tetap mudah dibaca, materi ini memakai tanda kutip yang berbeda di dalam kurung kurawal.',
      ),

      references(
        {
          label: 'Input and Output: Formatted String Literals',
          href: 'https://docs.python.org/3.14/tutorial/inputoutput.html#formatted-string-literals',
          source: 'Python',
          note: 'Dasar f-string, lebar kolom, konversi !r, dan penanda sama dengan',
        },
        {
          label: 'Format Specification Mini-Language',
          href: 'https://docs.python.org/3.14/library/string.html#format-specification-mini-language',
          source: 'Python',
          note: 'Perataan, karakter pengisi, pemisah ribuan, presisi, dan tipe persen',
        },
        {
          label: 'Built-in Functions: repr',
          href: 'https://docs.python.org/3.14/builtins/functions.html#repr',
          source: 'Python',
        },
        {
          label: "What's New In Python 3.12",
          href: 'https://docs.python.org/3.14/whatsnew/3.12.html',
          source: 'Python',
          note: 'PEP 701, tanda kutip yang sama di dalam f-string',
        },
      ),
    ],
  ),
  written(
    'boolean-dan-none',
    'Boolean, Perbandingan, dan None',
    14,
    'Nilai True dan False, enam operator perbandingan termasuk untuk teks, perbandingan berantai, and, or, dan not beserta urutannya, nilai benar dan salah dari objek lain, None untuk nilai yang belum ada, dan kapan memakai is.',
    [
      p(
        'Aturan diskon member Kopi Pagi berbunyi begini. Member mendapat diskon bila belanjanya minimal 50.000, dan pada hari Jumat promo berlaku untuk semua pelanggan, juga dengan belanja minimal 50.000. Dimas menuliskan aturan itu dalam satu baris Python. Sore harinya seorang member yang hanya belanja 30.000 ikut mendapat diskon, dan Dimas tidak mengerti kenapa, karena kata-kata di barisnya terdengar persis seperti aturan Bu Rina.',
      ),
      p(
        'Setiap keputusan program, apakah diskon berlaku, apakah stok cukup, apakah kode menu dikenal, bermuara pada jawaban ya atau tidak. Sub-bab ini membahas nilai ya dan tidak di Python, cara mendapatkannya dari perbandingan, cara menggabungkannya, dan jebakan urutan pengerjaan yang membuat baris Dimas salah. Di akhir sub-bab, kamu akan bisa menemukan sendiri di mana letak kesalahannya.',
      ),

      terms(
        {
          term: 'bool (boolean)',
          meaning:
            'Jenis nilai yang hanya punya dua kemungkinan, `True` dan `False`, dibaca "bul-in". Dokumentasi menyebut bool adalah turunan int, sehingga `True` bernilai 1 dan `False` bernilai 0 saat dihitung.',
        },
        {
          term: 'comparison operator',
          meaning:
            'Operator yang membandingkan dua nilai dan menghasilkan bool, yaitu `==` sama dengan, `!=` tidak sama dengan, `<`, `<=`, `>`, dan `>=`. Dua tanda sama dengan berarti bandingkan, sedangkan satu tanda sama dengan berarti simpan, seperti di sub-bab 2.1.',
        },
        {
          term: 'chained comparison',
          meaning:
            'Beberapa perbandingan yang ditulis bersambung, misalnya `50000 <= total < 100000`. Dokumentasi menyebutnya sama dengan `50000 <= total and total < 100000`, hanya `total` dihitung sekali. Bentuk ini cocok untuk rentang seperti tingkat diskon.',
        },
        {
          term: '`and`, `or`, `not`',
          meaning:
            'Operator boolean. `and` benar bila kedua sisi benar, `or` benar bila salah satu sisi benar, dan `not` membalik benar menjadi salah. Urutan pengerjaannya `not` dulu, lalu `and`, lalu `or`, dan urutan inilah sumber kesalahan baris Dimas.',
        },
        {
          term: 'short-circuit',
          meaning:
            'Sifat `and` dan `or` yang berhenti menghitung begitu jawabannya pasti. Pada `a or b`, bila `a` sudah benar, `b` tidak dihitung sama sekali. Dokumentasi menyebut keduanya short-circuit operator.',
        },
        {
          term: 'truthy dan falsy',
          meaning:
            'Sebutan programmer untuk nilai yang dianggap benar atau salah saat dipakai sebagai syarat. Dokumentasi Truth Value Testing mendaftar nilai yang dianggap salah, antara lain `None`, `False`, angka nol, teks kosong `""`, dan wadah kosong. Semua nilai lain dianggap benar, termasuk teks `"0"`.',
        },
        {
          term: '`None`',
          meaning:
            'Nilai khusus yang berarti tidak ada nilai, jenisnya `NoneType`. Dipakai untuk menandai sesuatu yang belum diisi, misalnya diskon yang belum ditentukan. Fungsi yang tidak mengembalikan apa pun, seperti `print`, sebenarnya mengembalikan `None`.',
        },
        {
          term: '`is`',
          meaning:
            'Operator yang memeriksa apakah dua nama menunjuk ke objek yang sama persis, bukan sekadar bernilai sama. PEP 8 meminta perbandingan dengan `None` memakai `is` atau `is not`. Untuk membandingkan angka dan teks, selalu pakai `==`.',
        },
      ),

      h2('1. True dan False'),
      code(
        'python',
        `
        print(18000 > 15000)
        print(type(True))
        print(54000 == 54000.0)
        print(18000 != 18000)
        `,
        { filename: 'b_dasar.py' },
      ),
      code(
        'text',
        `
        $ python3 b_dasar.py
        True
        <class 'bool'>
        True
        False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perbandingan menghasilkan nilai bertipe `bool`, yaitu `True` atau `False`, ditulis dengan huruf besar di depan. Baris ketiga menarik. Int 54000 dan float 54000.0 dianggap sama oleh `==`, karena yang dibandingkan nilainya, bukan jenisnya. Baris keempat memakai `!=`, tidak sama dengan, dan karena 18000 memang sama dengan 18000, jawabannya `False`.',
      ),

      h2('2. Membandingkan angka dan teks'),
      table(
        ['Operator', 'Contoh', 'Hasil', 'Artinya'],
        [
          ['`==`', '`54000 == 54000.0`', '`True`', 'Sama dengan'],
          ['`!=`', '`18000 != 18000`', '`False`', 'Tidak sama dengan'],
          ['`<` dan `>`', '`18000 > 15000`', '`True`', 'Lebih kecil, lebih besar'],
          [
            '`<=` dan `>=`',
            '`50000 <= 50000`',
            '`True`',
            'Lebih kecil atau sama, lebih besar atau sama',
          ],
        ],
        'Dokumentasi mencatat delapan operator perbandingan, enam ini ditambah is dan is not di bagian 6',
      ),
      code(
        'python',
        `
        print(ord("L"), ord("a"), ord("A"))
        print("Latte" < "americano")
        print("latte" < "americano")
        print("10" < "9", 10 < 9)
        `,
        { filename: 'b_ord.py' },
      ),
      code(
        'text',
        `
        $ python3 b_ord.py
        76 97 65
        True
        False
        True False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Teks juga bisa dibandingkan, dan dokumentasi Expressions menjelaskan caranya. Karakter dibandingkan satu per satu dari depan memakai nomor Unicode-nya, yang bisa dilihat dengan fungsi `ord`. Huruf L besar bernomor 76, sedangkan a kecil bernomor 97, sehingga semua huruf besar dianggap lebih kecil dari semua huruf kecil. Karena itu `"Latte" < "americano"` benar, padahal di kamus americano datang lebih dulu.',
      ),
      p(
        'Baris terakhir adalah jebakan yang sering muncul saat angka tersimpan sebagai teks. Teks `"10"` dibandingkan karakter pertamanya, 1 lawan 9, dan 1 lebih kecil, sehingga `"10" < "9"` benar. Sebagai bilangan, 10 jelas tidak lebih kecil dari 9. Bandingkan angka sebagai angka, dan ubah teks menjadi angka lebih dulu, seperti di sub-bab 2.6.',
      ),

      h2('3. Perbandingan berantai untuk rentang'),
      code(
        'python',
        `
        total = 75000
        print(50000 <= total < 100000)
        print(total >= 50000 and total < 100000)
        `,
        { filename: 'b_rantai.py' },
      ),
      code(
        'text',
        `
        $ python3 b_rantai.py
        True
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tingkat diskon 5 persen berlaku untuk total 50.000 sampai di bawah 100.000. Python mengizinkan rentang itu ditulis seperti di buku matematika, `50000 <= total < 100000`. Dokumentasi menjelaskan bentuk berantai ini setara dengan dua perbandingan yang digabung `and`, seperti baris ketiga, dengan `total` hanya dihitung sekali. Bentuk berantai lebih ringkas dan lebih mirip cara orang menuliskan rentang.',
      ),

      h2('4. Menggabungkan dengan and, or, dan not'),
      code(
        'python',
        `
        member = True
        total = 75000
        print(member and total >= 50000)
        print(member and total >= 100000)
        print(member or total >= 100000)
        print(not member)
        `,
        { filename: 'b_logika.py' },
      ),
      code(
        'text',
        `
        $ python3 b_logika.py
        True
        False
        True
        False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      table(
        ['`a`', '`b`', '`a and b`', '`a or b`'],
        [
          ['`True`', '`True`', '`True`', '`True`'],
          ['`True`', '`False`', '`False`', '`True`'],
          ['`False`', '`True`', '`False`', '`True`'],
          ['`False`', '`False`', '`False`', '`False`'],
        ],
      ),
      p(
        '`and` benar hanya bila kedua sisinya benar, `or` benar bila minimal satu sisi benar, dan `not` membalik nilainya. Dokumentasi mengurutkan ketiganya dari prioritas terendah, yaitu `or`, lalu `and`, lalu `not`. Artinya, dalam satu baris tanpa kurung, `not` dikerjakan paling dulu, lalu `and`, dan `or` paling akhir, sama seperti kali dikerjakan sebelum tambah. Semua operator perbandingan dikerjakan lebih dulu lagi, sebelum ketiganya.',
      ),
      p(
        'Keduanya juga short-circuit. Pada baris `member or total >= 100000`, karena `member` sudah benar, Python tidak lagi memeriksa total, sebab jawabannya pasti benar. Sifat ini akan berguna di Bab 3, misalnya untuk memeriksa jumlah orang tidak nol sebelum membagi dengannya dalam satu baris yang sama.',
      ),

      h2('5. Nilai benar dan salah dari objek lain'),
      code(
        'python',
        `
        print(bool(0), bool(0.0), bool(""), bool(None))
        print(bool("0"), bool(" "), bool(-1), bool("False"))
        `,
        { filename: 'b_truthy.py' },
      ),
      code(
        'text',
        `
        $ python3 b_truthy.py
        False False False False
        True True True True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap nilai di Python bisa dipakai sebagai syarat, dan fungsi `bool` memperlihatkan dianggap apa ia. Dokumentasi Truth Value Testing mendaftar yang dianggap salah. Isinya `None` dan `False`, angka nol dalam bentuk apa pun, serta teks dan wadah yang kosong. Selebihnya dianggap benar. Baris kedua penuh kejutan. Teks `"0"` dianggap benar karena teks itu tidak kosong, berisi satu karakter. Teks `"False"` juga benar karena alasan yang sama. Python hanya melihat apakah teksnya kosong, bukan apa isinya.',
      ),
      code(
        'python',
        `
        nama = ""
        print(nama or "Tamu")
        nama = "Rina"
        print(nama or "Tamu")
        print(0 or 5000)
        print(5000 and 0)
        `,
        { filename: 'b_or.py' },
      ),
      code(
        'text',
        `
        $ python3 b_or.py
        Tamu
        Rina
        5000
        0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ada satu fakta lagi yang dicatat dokumentasi sebagai pengecualian penting. `and` dan `or` tidak selalu menghasilkan `True` atau `False`, melainkan salah satu dari dua nilai yang dibandingkan. `x or y` menghasilkan `x` bila `x` dianggap benar, dan `y` bila tidak. Karena teks kosong dianggap salah, `nama or "Tamu"` menghasilkan Tamu untuk pelanggan tanpa nama dan namanya sendiri bila diisi. Pola ini sering dipakai untuk nilai cadangan, tetapi hati-hati, karena angka 0 yang sah pun dianggap salah dan ikut diganti.',
      ),

      h2('6. None dan operator is'),
      code(
        'python',
        `
        hasil = print("halo")
        print(hasil)
        print(type(None))
        print(hasil is None)
        `,
        { filename: 'b_none.py' },
      ),
      code(
        'text',
        `
        $ python3 b_none.py
        halo
        None
        <class 'NoneType'>
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`print` mencetak halo, lalu mengembalikan `None`, nilai yang berarti tidak ada hasil. Bab 5 menjelaskan bahwa setiap fungsi tanpa hasil mengembalikan `None`. Dalam program, `None` dipakai untuk menandai sesuatu yang belum ada, misalnya `diskon = None` sebelum diskonnya ditentukan. Itu berbeda dari `diskon = 0`, yang berarti sudah ditentukan dan nilainya nol.',
      ),
      code(
        'python',
        `
        diskon = None
        print(diskon is None)
        print(diskon == None)
        print(diskon is not None)
        `,
        { filename: 'b_is_none.py' },
      ),
      code(
        'text',
        `
        $ python3 b_is_none.py
        True
        True
        False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`is` memeriksa apakah dua hal adalah objek yang sama persis, sedangkan `==` memeriksa apakah nilainya sama. Untuk `None` keduanya memberi hasil yang sama, karena hanya ada satu objek `None` di seluruh program. PEP 8 tetap meminta `is None` dan `is not None`, karena maksudnya lebih jelas dan tidak bisa dibelokkan oleh objek yang mendefinisikan `==` dengan caranya sendiri. Untuk angka dan teks, `is` justru keliru, dan bagian kesalahan umum memperlihatkan peringatannya.',
      ),

      h2('Coba sendiri'),
      p(
        'Seorang member belanja 120.000. Periksa apakah ia masuk tingkat diskon 10 persen, yaitu member dengan total 100.000 sampai di bawah 200.000, lalu periksa dengan `not` apakah totalnya tidak di bawah 50.000. Tebak kedua jawabannya.',
      ),
      code(
        'python',
        `
        total = 120000
        member = True
        print(member and 100000 <= total < 200000)
        print(not (total < 50000))
        `,
        { filename: 'b_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 b_coba.py
        True
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama benar karena `member` benar dan 120.000 berada di dalam rentang. Baris kedua benar karena 120.000 tidak di bawah 50.000. Kurung di baris kedua sebenarnya tidak wajib, sebab perbandingan dikerjakan sebelum `not`, tetapi kurung membuat maksudnya terbaca tanpa harus mengingat urutan prioritas.',
      ),

      h2('Rangkuman'),
      ul(
        'Perbandingan menghasilkan `True` atau `False`. `==` membandingkan nilai, dan satu tanda sama dengan tetap berarti simpan.',
        'Teks dibandingkan karakter demi karakter memakai nomor Unicode, sehingga huruf besar lebih kecil dari huruf kecil dan `"10" < "9"` benar.',
        'Rentang bisa ditulis berantai, `50000 <= total < 100000`.',
        'Tanpa kurung, `not` dikerjakan dulu, lalu `and`, lalu `or`. `and` dan `or` short-circuit dan menghasilkan salah satu operandnya.',
        'Nilai kosong, nol, `None`, dan `False` dianggap salah, selebihnya benar. Bandingkan dengan `None` memakai `is`, dan angka atau teks memakai `==`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke baris Dimas. Aturan Bu Rina adalah diskon berlaku bila pelanggannya member atau harinya Jumat, dan dalam kedua kasus belanjanya minimal 50.000. Ini data member yang belanja 30.000 pada hari biasa, ditulis dengan baris Dimas dan dengan baris yang diperbaiki.',
      ),
      code(
        'python',
        `
        member = True
        promo_jumat = False
        total = 30000
        print(member or promo_jumat and total >= 50000)
        print((member or promo_jumat) and total >= 50000)
        `,
        { filename: 'b_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 b_studi.py
        True
        False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris Dimas menjawab `True`, artinya diskon diberikan, padahal belanjanya hanya 30.000. Penyebabnya urutan prioritas dari bagian 4. `and` dikerjakan sebelum `or`, sehingga Python membacanya sebagai `member or (promo_jumat and total >= 50000)`. Bagian dalam kurung itu salah, tetapi `member` benar, dan `or` cukup butuh satu sisi benar. Syarat minimal belanja hanya menempel pada promo Jumat, tidak pada member.',
      ),
      p(
        'Baris kedua menambahkan kurung di sekitar `member or promo_jumat`, sehingga syarat 50.000 berlaku untuk keduanya, dan jawabannya `False` seperti seharusnya. Kalimat bahasa Indonesia tidak punya kurung, jadi ambiguitas seperti ini mudah lolos saat aturan bisnis diterjemahkan ke kode. Kebiasaan yang menyelamatkan adalah selalu menulis kurung bila `and` dan `or` muncul di baris yang sama, walau urutan bawaannya kebetulan benar.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        harga = "18000"
        print(harga < 20000)
        `,
        { filename: 'b_banding_str_int.py' },
      ),
      code(
        'text',
        `
        $ python3 b_banding_str_int.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/b_banding_str_int.py", line 2, in <module>
            print(harga < 20000)
                  ^^^^^^^^^^^^^
        TypeError: '<' not supported between instances of 'str' and 'int'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Python menolak menebak apakah teks `"18000"` lebih kecil dari bilangan 20000. Pesannya menyebut operator yang gagal dan kedua jenis nilainya, `str` dan `int`. Berbeda dengan `==`, yang diam-diam menjawab `False` untuk teks dan angka, operator urutan seperti `<` memilih berhenti. Ubah teksnya dengan `int()` lebih dulu.',
      ),
      code(
        'python',
        `
        total = 75000
        print(total = 50000)
        `,
        { filename: 'b_print_kw.py' },
      ),
      code(
        'text',
        `
        $ python3 b_print_kw.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/b_print_kw.py", line 2, in <module>
            print(total = 50000)
            ~~~~~^^^^^^^^^^^^^^^
        TypeError: print() got an unexpected keyword argument 'total'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Maksudnya membandingkan, tetapi yang tertulis satu tanda sama dengan. Di dalam kurung pemanggilan fungsi, `nama=nilai` dibaca sebagai keyword argument seperti `sep=" - "` di sub-bab 1.4, sehingga Python mengira kamu memberi `print` argumen bernama `total`. Pesannya tidak menyebut perbandingan sama sekali, jadi kenali polanya. Bila muncul unexpected keyword argument dengan nama variabelmu, periksa apakah seharusnya `==`.',
      ),
      code(
        'text',
        `
        member = True
        promo = False
        print(member == not promo)
        `,
        { filename: 'b_not.py' },
      ),
      code(
        'text',
        `
        $ python3 b_not.py
          File "/home/dimas/belajar-python/b_not.py", line 3
            print(member == not promo)
                            ^^^
        SyntaxError: invalid syntax
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi menyebut contoh ini secara khusus. Karena `not` prioritasnya lebih rendah dari `==`, bentuk `a == not b` tidak sah. Tulis dengan kurung, `member == (not promo)`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: '<' not supported between instances of 'str' and 'int'`",
            'Teks dibandingkan urutannya dengan angka',
            'Ubah teks menjadi angka dengan `int()`',
          ],
          [
            "`TypeError: print() got an unexpected keyword argument 'total'`",
            'Satu tanda sama dengan di dalam kurung fungsi, maksudnya membandingkan',
            'Ganti menjadi `==`',
          ],
          [
            '`SyntaxError: invalid syntax` pada `== not`',
            '`not` prioritasnya lebih rendah dari `==`',
            'Bungkus dengan kurung, `== (not promo)`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `and` dan `or` dalam satu baris tanpa kurung',
            'Kalimatnya sudah sama dengan aturan bisnis',
            '`and` dikerjakan lebih dulu, dan syaratnya bisa menempel ke bagian yang salah',
          ],
          [
            'Memakai `is` untuk membandingkan angka atau teks',
            '`is` terbaca seperti kata adalah',
            '`is` memeriksa objek yang sama, dan Python memberi `SyntaxWarning` untuk bentuk ini',
          ],
          [
            'Menganggap teks `"0"` atau `"False"` bernilai salah',
            'Isinya terlihat seperti nol dan salah',
            'Teks yang tidak kosong selalu dianggap benar',
          ],
          [
            'Membandingkan angka yang tersimpan sebagai teks',
            'Angkanya terlihat sama saja',
            '`"10" < "9"` benar karena dibandingkan per karakter',
          ],
        ],
      ),
      code(
        'python',
        `
        jumlah = 5
        print(jumlah is 5)
        `,
        { filename: 'b_is5.py' },
      ),
      code(
        'text',
        `
        $ python3 b_is5.py
        /home/dimas/belajar-python/b_is5.py:2: SyntaxWarning: "is" with 'int' literal. Did you mean "=="?
          print(jumlah is 5)
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris kedua tabel diperingatkan Python sendiri. `SyntaxWarning` adalah peringatan, bukan error, sehingga program tetap berjalan dan bahkan menjawab `True`. Jawaban itu kebetulan, karena untuk bilangan kecil Python kadang memakai ulang objek yang sama. Untuk bilangan lain atau teks yang dibuat dengan cara berbeda, `is` bisa menjawab `False` walau nilainya sama. Pesannya sudah menyebut perbaikannya, yaitu memakai `==`. Simpan `is` hanya untuk `None`.',
      ),
      callout(
        'tip',
        'Tulis kurung, walau tidak wajib',
        'Setiap kali sebuah syarat menggabungkan `and` dan `or`, tulis kurung yang menunjukkan maksudmu, misalnya `(member or promo_jumat) and total >= 50000`. Kurung tidak memperlambat apa pun, dan membuat pembaca berikutnya, termasuk dirimu sendiri, tidak perlu mengingat urutan prioritas untuk tahu aturan bisnisnya.',
      ),

      references(
        {
          label: 'Truth Value Testing',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#truth-value-testing',
          source: 'Python',
          note: 'Daftar nilai yang dianggap salah',
        },
        {
          label: 'Boolean Operations — and, or, not',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#boolean-operations-and-or-not',
          source: 'Python',
          note: 'Urutan prioritas, short-circuit, dan operand yang dikembalikan',
        },
        {
          label: 'Comparisons',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#comparisons',
          source: 'Python',
          note: 'Delapan operator perbandingan dan perbandingan berantai',
        },
        {
          label: 'Expressions: Value comparisons',
          href: 'https://docs.python.org/3.14/reference/expressions.html#value-comparisons',
          source: 'Python',
          note: 'Teks dibandingkan memakai nomor Unicode karakternya',
        },
        {
          label: 'Built-in Constants: None',
          href: 'https://docs.python.org/3.14/builtins/constants.html#None',
          source: 'Python',
        },
        {
          label: 'PEP 8 – Style Guide for Python Code',
          href: 'https://peps.python.org/pep-0008/',
          source: 'Python',
          note: 'Bagian Programming Recommendations, perbandingan dengan None memakai is',
        },
      ),
    ],
  ),
  written(
    'input-dan-konversi',
    'Input dan Konversi Tipe',
    12,
    'Menerima ketikan pengguna dengan input, kenapa hasilnya selalu teks, mengubah teks menjadi angka dengan int dan float dan sebaliknya dengan str, memeriksa jenis dengan type dan isinstance, lalu membangun kasir interaktif pertama.',
    [
      p(
        'Semua program Dimas sejauh ini menghitung angka yang sudah tertulis di dalam file. Untuk pesanan berikutnya, ia harus membuka file, mengganti angka, menyimpan, lalu menjalankan lagi. Itu bukan kasir, itu kalkulator yang merepotkan. Kasir sungguhan bertanya, menu apa, berapa harganya, berapa gelas, lalu menghitung dari jawaban yang diketik.',
      ),
      p(
        'Python menyediakan fungsi `input` untuk bertanya kepada pengguna. Fungsinya sederhana, tetapi menyimpan satu jebakan yang menjebak hampir semua pemula di hari pertama, yaitu jawaban yang diketik selalu diterima sebagai teks, walau isinya angka. Sub-bab ini membahas jebakan itu, cara mengubah teks menjadi angka dan sebaliknya, dan apa yang terjadi bila ketikan pengguna tidak sesuai harapan.',
      ),

      terms(
        {
          term: '`input()`',
          meaning:
            'Fungsi bawaan yang menampilkan pertanyaan, menunggu pengguna mengetik lalu menekan Enter, dan mengembalikan ketikan itu. Dokumentasi menyebut hasilnya selalu string, tanpa karakter Enter di ujungnya. `input("Jumlah gelas: ")` menampilkan Jumlah gelas lalu menunggu.',
        },
        {
          term: 'prompt',
          meaning:
            'Teks pertanyaan yang diberikan ke `input`, misalnya `"Jumlah gelas: "`. Dokumentasi menyebut prompt ditulis tanpa pindah baris, sehingga ketikan pengguna muncul tepat di sebelahnya. Itu sebabnya prompt yang baik diakhiri titik dua dan satu spasi.',
        },
        {
          term: 'konversi tipe',
          meaning:
            'Mengubah nilai dari satu jenis ke jenis lain, misalnya teks `"3"` menjadi bilangan 3. Di Python caranya memanggil nama jenis tujuan seperti fungsi, yaitu `int()`, `float()`, atau `str()`. Konversi tidak mengubah nilai aslinya, melainkan membuat nilai baru.',
        },
        {
          term: '`int()`',
          meaning:
            'Mengubah teks atau angka menjadi bilangan bulat. Dokumentasi menyebut teksnya boleh diawali tanda plus atau minus, dikelilingi spasi, dan diselingi garis bawah di antara digit, tetapi tidak boleh berisi titik atau huruf. Untuk float, `int` memotong pecahan ke arah nol.',
        },
        {
          term: '`float()`',
          meaning:
            'Mengubah teks atau angka menjadi bilangan pecahan. Tanda desimalnya wajib titik, sehingga `float("2.5")` berhasil dan `float("2,5")` gagal. Kebiasaan menulis koma desimal ala Indonesia adalah penyebab error ini yang paling sering.',
        },
        {
          term: '`str()`',
          meaning:
            'Mengubah nilai apa pun menjadi teks, misalnya `str(54000)` menjadi `"54000"`. Dibutuhkan saat angka hendak disambung ke teks dengan tanda tambah, walau f-string dari sub-bab 2.4 biasanya lebih praktis.',
        },
        {
          term: '`isinstance()`',
          meaning:
            'Fungsi bawaan yang menjawab apakah sebuah nilai berjenis tertentu, misalnya `isinstance(54000, int)` menghasilkan `True`. Bedanya dengan `type()`, ia menjawab ya atau tidak, sehingga cocok dipakai sebagai syarat di Bab 3.',
        },
        {
          term: '`ValueError`',
          meaning:
            'Exception yang muncul bila jenis nilainya benar tetapi isinya tidak bisa dipakai. `int("3 gelas")` menerima teks, jenis yang benar, tetapi isi teks itu bukan tulisan bilangan bulat. Kategori Python Menengah mengajarkan cara menangkapnya supaya program tidak berhenti.',
        },
      ),

      h2('1. input selalu memberi teks'),
      code(
        'python',
        `
        jumlah = input("Jumlah gelas: ")
        print(jumlah * 2)
        print(type(jumlah))
        `,
        { filename: 'i_str.py' },
      ),
      code(
        'text',
        `
        $ python3 i_str.py
        Jumlah gelas: 3
        33
        <class 'str'>
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Angka 3 di baris kedua transkrip adalah ketikan pengguna, diikuti Enter. Program lalu mencetak 33, bukan 6. Baris berikutnya menjelaskan sebabnya. `jumlah` bertipe `str`, teks berisi karakter 3, dan teks dikali 2 berarti diulang dua kali, seperti `"-" * 30` untuk garis struk. Dokumentasi `input` menegaskan hal ini, apa pun yang diketik dikembalikan sebagai string. Python tidak menebak bahwa kamu bermaksud angka, sesuai prinsip refuse the temptation to guess dari sub-bab 1.1.',
      ),

      h2('2. Mengubah teks menjadi angka'),
      code(
        'python',
        `
        jumlah = int(input("Jumlah gelas: "))
        print("Total:", jumlah * 18000)
        `,
        { filename: 'i_int.py' },
      ),
      code(
        'text',
        `
        $ python3 i_int.py
        Jumlah gelas: 3
        Total: 54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pemanggilan bersarang ini dibaca dari dalam ke luar. `input` bertanya dan mengembalikan teks `"3"`, lalu `int` mengubahnya menjadi bilangan 3, lalu hasilnya diberi nama `jumlah`. Sekarang perkaliannya benar. Ini pola yang akan kamu tulis berkali-kali, `int(input(...))` untuk bilangan bulat dan `float(input(...))` untuk pecahan.',
      ),
      code(
        'python',
        `
        print(int("3"), int(" 3 "), int(3.9))
        print(float("2.5"), float("18000"))
        print(str(54000) + " rupiah")
        print(int("-5"))
        `,
        { filename: 'i_konversi.py' },
      ),
      code(
        'text',
        `
        $ python3 i_konversi.py
        3 3 3
        2.5 18000.0
        54000 rupiah
        -5
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Beberapa hal patut dicatat dari keluaran ini. `int(" 3 ")` berhasil karena dokumentasi `int` mengizinkan spasi di sekitar angka, jadi spasi tak sengaja di ketikan pengguna tidak menjadi masalah. `int(3.9)` menghasilkan 3, karena untuk float `int` memotong pecahan, bukan membulatkan, seperti di sub-bab 2.2. `float("18000")` menghasilkan 18000.0, float walau tidak ada pecahannya. `str(54000)` membuat teks sehingga bisa disambung dengan tanda tambah. Tanda minus di depan angka juga diterima.',
      ),

      h2('3. Memeriksa jenis dan isi'),
      code(
        'python',
        `
        print("3".isdigit())
        print("3 gelas".isdigit())
        print("-3".isdigit())
        print(" 3".isdigit())
        print(isinstance(54000, int), isinstance("54000", int))
        `,
        { filename: 'i_isdigit.py' },
      ),
      code(
        'text',
        `
        $ python3 i_isdigit.py
        True
        False
        False
        False
        True False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Method `isdigit` dari sub-bab 2.3 menjawab apakah semua karakter sebuah teks adalah angka. Ia berguna untuk memeriksa ketikan sebelum diubah, tetapi perhatikan batasnya. `"-3"` dan `" 3"` sama-sama dijawab `False`, karena tanda minus dan spasi bukan angka, padahal `int` menerima keduanya. Jadi `isdigit` cocok untuk ketikan yang memang tidak boleh negatif, seperti jumlah gelas, dan sebaiknya didahului `strip`.',
      ),
      p(
        '`isinstance` bekerja pada jenis nilai, bukan isi teks. `isinstance(54000, int)` benar, sedangkan `isinstance("54000", int)` salah karena nilainya teks, walau isinya angka. Kedua alat ini menjadi bahan syarat `if` di Bab 3, misalnya menolak ketikan yang bukan angka sebelum program berhenti dengan error.',
      ),

      h2('4. Kasir interaktif pertama'),
      code(
        'python',
        `
        menu = input("Menu: ").strip()
        harga = int(input("Harga satuan: "))
        jumlah = int(input("Jumlah: "))
        subtotal = harga * jumlah
        print(f"{jumlah} x {menu} = Rp{subtotal:,}".replace(",", "."))
        `,
        { filename: 'i_kasir.py' },
      ),
      code(
        'text',
        `
        $ python3 i_kasir.py
        Menu:  Latte
        Harga satuan: 22000
        Jumlah: 3
        3 x Latte = Rp66.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Program ini menggabungkan hampir semua yang sudah dipelajari di bab ini. `input` bertanya tiga kali. Nama menu dirapikan dengan `strip`, karena pengguna mengetik spasi sebelum Latte. Harga dan jumlah diubah dengan `int`. Hasilnya diformat dengan f-string dan titik ribuan. Bandingkan dengan program di awal bab ini. Program yang sama kini melayani pesanan apa pun tanpa satu baris pun diubah.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis program yang menanyakan uang yang dibayar dan total belanja, lalu mencetak kembaliannya. Coba dengan uang 100.000 dan belanja 58.000, dan tebak hasilnya.',
      ),
      code(
        'python',
        `
        bayar = int(input("Uang dibayar: "))
        total = int(input("Total belanja: "))
        print("Kembalian:", bayar - total)
        `,
        { filename: 'i_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 i_coba.py
        Uang dibayar: 100000
        Total belanja: 58000
        Kembalian: 42000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kembaliannya 42.000. Coba juga jalankan lagi dan ketik uang yang lebih kecil dari belanjanya. Program mencetak kembalian negatif tanpa keberatan, karena ia belum tahu bahwa itu mustahil. Menolak ketikan seperti itu butuh `if`, alat pertama di Bab 3.',
      ),

      h2('Rangkuman'),
      ul(
        '`input(prompt)` menampilkan prompt tanpa pindah baris, menunggu Enter, dan selalu mengembalikan string.',
        'Ubah teks menjadi angka dengan `int()` atau `float()`, dan angka menjadi teks dengan `str()`. Polanya `int(input(...))`.',
        '`int` menerima spasi, tanda plus minus, dan garis bawah, tetapi menolak titik dan huruf. `float` hanya menerima titik sebagai tanda desimal.',
        '`isdigit` memeriksa isi teks, sedangkan `type` dan `isinstance` memeriksa jenis nilai.',
        'Ketikan yang tidak bisa diubah memunculkan `ValueError`, dan program berhenti sampai Bab 3 dan kategori Menengah mengajarkan cara mencegah dan menangkapnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas memasang kasir interaktif itu di laptop meja kasir. Hari pertama, kasir yang terbiasa menulis harga dengan titik ribuan mengetik 22.000.',
      ),
      code(
        'text',
        `
        $ python3 i_kasir.py
        Menu: Latte
        Harga satuan: 22.000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/i_kasir.py", line 2, in <module>
            harga = int(input("Harga satuan: "))
        ValueError: invalid literal for int() with base 10: '22.000'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        "Program berhenti di pertanyaan kedua. Literal adalah tulisan sebuah nilai, dan pesannya berkata teks `'22.000'` bukan tulisan bilangan bulat berbasis 10 yang sah, karena ada titik di dalamnya. Dimas punya dua pilihan, melatih kasir supaya tidak mengetik titik, atau membuat program menerima kebiasaan kasir. Ia memilih yang kedua, karena program seharusnya menyesuaikan diri dengan cara kerja orang, bukan sebaliknya.",
      ),
      code(
        'python',
        `
        menu = input("Menu: ").strip()
        harga = int(input("Harga satuan: ").replace(".", ""))
        jumlah = int(input("Jumlah: "))
        subtotal = harga * jumlah
        print(f"{jumlah} x {menu} = Rp{subtotal:,}".replace(",", "."))
        `,
        { filename: 'i_kasir.py' },
      ),
      code(
        'text',
        `
        $ python3 i_kasir.py
        Menu: Latte
        Harga satuan: 22.000
        Jumlah: 3
        3 x Latte = Rp66.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu tambahan, `.replace(".", "")`, membuang titik dari teks sebelum diubah menjadi angka, persis contoh `"18.000".replace(".", "")` di sub-bab 2.3. Kini 22.000 dan 22000 sama-sama diterima. Batasnya juga perlu Dimas ingat. Bila kasir mengetik huruf, misalnya dua puluh dua ribu, program tetap berhenti dengan `ValueError`. Menangani ketikan yang benar-benar salah butuh pemeriksaan dengan `if` di Bab 3 dan penanganan exception di kategori Python Menengah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        jumlah = int(input("Jumlah gelas: "))
        print("Total:", jumlah * 18000)
        `,
        { filename: 'i_gelas.py' },
      ),
      code(
        'text',
        `
        $ python3 i_gelas.py
        Jumlah gelas: 3 gelas
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/i_gelas.py", line 1, in <module>
            jumlah = int(input("Jumlah gelas: "))
        ValueError: invalid literal for int() with base 10: '3 gelas'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pengguna mengetik satuan setelah angkanya, kebiasaan yang wajar dalam percakapan. `int` menolak teks yang berisi huruf. Perhatikan bahwa traceback ini tidak menampilkan tanda topi, tetapi pesannya cukup jelas karena memuat ketikan yang ditolak di antara tanda kutip. Prompt yang lebih jelas membantu, misalnya `"Jumlah gelas (angka saja): "`.',
      ),
      code('python', `print(float("2,5"))`, { filename: 'i_float_koma.py' }),
      code(
        'text',
        `
        $ python3 i_float_koma.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/i_float_koma.py", line 1, in <module>
            print(float("2,5"))
                  ~~~~~^^^^^^^
        ValueError: could not convert string to float: '2,5'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Koma desimal ala Indonesia ditolak, karena `float` hanya mengenal titik. Ini kebalikan persis dari masalah 22.000 di studi kasus. Untuk pecahan, ganti koma dengan titik, `float(teks.replace(",", "."))`. Di program yang menerima keduanya, tentukan dulu aturan yang dipakai, karena teks seperti 1.500,5 butuh dua penggantian dengan urutan yang benar.',
      ),
      code('python', `print(int("3.0"))`, { filename: 'i_int_titik.py' }),
      code(
        'text',
        `
        $ python3 i_int_titik.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/i_int_titik.py", line 1, in <module>
            print(int("3.0"))
                  ~~~^^^^^^^
        ValueError: invalid literal for int() with base 10: '3.0'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kasus yang lebih mengejutkan. `int(3.0)` dengan float berhasil, tetapi `int("3.0")` dengan teks gagal. Dokumentasi `int` hanya menerima teks yang berupa tulisan bilangan bulat. Bila teksnya mungkin berisi pecahan, ubah dulu dengan `float`, lalu baru dengan `int`, yaitu `int(float("3.0"))`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: invalid literal for int() with base 10: '3 gelas'`",
            'Ketikan berisi huruf atau satuan',
            'Prompt yang jelas, lalu periksa dengan `isdigit` di Bab 3',
          ],
          [
            "`ValueError: invalid literal for int() with base 10: '22.000'`",
            'Titik ribuan ala Indonesia',
            'Buang titiknya dengan `replace(".", "")` sebelum `int`',
          ],
          [
            "`ValueError: could not convert string to float: '2,5'`",
            'Koma desimal ala Indonesia',
            'Ganti koma menjadi titik sebelum `float`',
          ],
          [
            "`ValueError: invalid literal for int() with base 10: '3.0'`",
            'Teks berisi pecahan diberikan ke `int`',
            '`int(float(teks))`, atau pakai `float` saja',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai hasil `input` langsung untuk menghitung',
            'Yang diketik memang angka',
            'Hasilnya teks, sehingga dikali menjadi pengulangan dan ditambah menjadi penyambungan',
          ],
          [
            'Memakai `eval(input())` supaya angka langsung jadi angka',
            'Cara ini muncul di banyak contoh lama di internet',
            'Dokumentasi memperingatkan `eval` menjalankan kode apa pun. Ketikan pengguna bisa berubah menjadi perintah yang dijalankan programmu',
          ],
          [
            'Mengira `isdigit` sama dengan bisa diubah oleh `int`',
            'Keduanya tentang angka',
            '`"-3"` dan `" 3"` ditolak `isdigit` tetapi diterima `int`',
          ],
          [
            'Menyambung angka ke teks dengan tanda tambah',
            'Di beberapa bahasa lain angka otomatis menjadi teks',
            'Python menolak dengan `TypeError`. Pakai `str()` atau f-string',
          ],
        ],
      ),
      code(
        'python',
        `
        harga = input("Harga: ")
        print("Total: " + harga * 2)
        print("Total:", int(harga) * 2)
        `,
        { filename: 'i_tambah.py' },
      ),
      code(
        'text',
        `
        $ python3 i_tambah.py
        Harga: 18000
        Total: 1800018000
        Total: 36000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama tabel paling licin karena tidak selalu memunculkan error. Teks dikali angka menghasilkan pengulangan, lalu disambung dengan teks lain, dan semuanya sah. Hasilnya `1800018000`, angka yang terlihat seperti angka tetapi salah total. Baris ketiga yang memakai `int` memberi jawaban yang benar, 36000. Biasakan mengubah hasil `input` tepat di baris yang sama dengan pemanggilannya, sehingga tidak ada nama yang sempat menyimpan angka dalam bentuk teks.',
      ),
      callout(
        'danger',
        'Jangan pernah memakai eval untuk ketikan pengguna',
        'Fungsi `eval` menjalankan teks sebagai kode Python. Dokumentasi resminya memberi peringatan bahwa memanggil `eval` dengan masukan pengguna yang tidak dipercaya akan menimbulkan celah keamanan, karena pengguna bisa mengetik kode yang menghapus file atau membaca data rahasia, dan programmu yang menjalankannya. Untuk mengubah teks menjadi angka, `int` dan `float` sudah cukup dan aman, karena keduanya hanya bisa menghasilkan angka atau error.',
      ),

      references(
        {
          label: 'Built-in Functions: input',
          href: 'https://docs.python.org/3.14/builtins/functions.html#input',
          source: 'Python',
          note: 'Prompt tanpa pindah baris dan hasil yang selalu string',
        },
        {
          label: 'Built-in Functions: int',
          href: 'https://docs.python.org/3.14/builtins/functions.html#int',
          source: 'Python',
          note: 'Teks yang diterima, termasuk spasi, tanda, dan garis bawah',
        },
        {
          label: 'Built-in Functions: float',
          href: 'https://docs.python.org/3.14/builtins/functions.html#float',
          source: 'Python',
        },
        {
          label: 'Built-in Functions: isinstance',
          href: 'https://docs.python.org/3.14/builtins/functions.html#isinstance',
          source: 'Python',
        },
        {
          label: 'Built-in Functions: eval',
          href: 'https://docs.python.org/3.14/builtins/functions.html#eval',
          source: 'Python',
          note: 'Peringatan keamanan untuk masukan pengguna',
        },
      ),
    ],
  ),
];
