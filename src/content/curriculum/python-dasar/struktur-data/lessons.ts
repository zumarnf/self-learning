import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Dasar — Chapter 4, six lessons.
 *
 * The four built-in collections and the one idea that ties them together: list for an order that
 * grows and changes, tuple for a fixed record and unpacking, dict for menu codes and prices, set for
 * uniqueness and overlap, comprehensions to build them in one line, and names that share one
 * mutable object, which is where most collection bugs come from.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python. Sets of strings are always
 * printed through sorted(), because their order changes with every run's hash seed.
 */
export const lessons: LessonDraft[] = [
  written(
    'list',
    'List',
    13,
    'Menyimpan banyak nilai berurutan dalam satu list, mengambil isi dengan indeks dan slicing, mengubah, menambah, dan menghapus isi, menggabung dan mencari, mengurutkan dengan sorted dan sort, serta list di dalam list.',
    [
      p(
        'Struk meja 4 di sub-bab 2.4 memakai nama `menu_1`, `menu_2`, `jumlah_1`, `jumlah_2`, dan seterusnya. Untuk dua menu hal itu masih bisa diterima. Lalu datang rombongan kantor yang memesan sebelas menu. Dimas tidak mungkin menulis `menu_11`, dan ia juga tidak bisa tahu sebelumnya berapa menu yang akan dipesan tiap meja.',
      ),
      p(
        'Yang dibutuhkan adalah satu wadah yang bisa menyimpan nilai sebanyak apa pun, berurutan, dan bisa bertambah atau berkurang selama program berjalan. Di Python wadah itu bernama list, dan kamu sudah melihatnya sekilas di Bab 3 sebagai bahan perulangan `for`. Sub-bab ini membahas list secara utuh, dari membuat dan mengambil isinya sampai mengurutkan dan menyimpan list di dalam list.',
      ),

      terms(
        {
          term: 'list',
          meaning:
            'Deretan nilai berurutan di dalam kurung siku, dipisah koma, misalnya `["Kopi susu", "Latte"]`. Isinya boleh bertambah, berkurang, dan diganti. Tutorial resmi menyebut list biasanya berisi nilai sejenis yang diproses satu per satu dengan perulangan.',
        },
        {
          term: 'element (isi)',
          meaning:
            'Satu nilai di dalam list. List `["Kopi susu", "Latte", "Croissant"]` punya tiga isi. Isi list boleh berjenis apa pun, termasuk angka, teks, bahkan list lain.',
        },
        {
          term: 'mutable',
          meaning:
            'Bisa diubah setelah dibuat, dibaca "myu-ta-bel". List mutable, berbeda dengan string dari sub-bab 2.3 yang immutable. Karena itu `pesanan[1] = "Americano"` sah untuk list, sedangkan hal yang sama untuk string ditolak dengan `TypeError`.',
        },
        {
          term: '`append()`, `insert()`, `extend()`',
          meaning:
            'Method untuk menambah isi. `append(x)` menambah di akhir, `insert(posisi, x)` menyisipkan di posisi tertentu, dan `extend(list_lain)` menambah seluruh isi list lain di akhir. Ketiganya mengubah list itu sendiri.',
        },
        {
          term: '`remove()`, `pop()`, `del`',
          meaning:
            'Cara mengurangi isi. `remove(x)` membuang isi pertama yang sama dengan `x`, `pop()` mengambil dan membuang isi terakhir, atau isi di posisi tertentu dengan `pop(posisi)`, dan pernyataan `del pesanan[0]` membuang isi di sebuah posisi tanpa mengembalikannya.',
        },
        {
          term: '`sorted()` dan `.sort()`',
          meaning:
            '`sorted(list)` adalah fungsi bawaan yang membuat list baru yang terurut dan membiarkan aslinya. `.sort()` adalah method yang mengurutkan list itu sendiri dan mengembalikan `None`. Tutorial resmi menyebut method yang mengubah list memang tidak mengembalikan apa pun.',
        },
        {
          term: '`key=`',
          meaning:
            'Argumen untuk `sorted` dan `.sort` yang menentukan dasar pengurutan. `key=str.lower` mengurutkan tanpa membedakan huruf besar kecil, dan `key=len` mengurutkan menurut panjang. Sorting HOWTO di dokumentasi membahasnya panjang lebar.',
        },
      ),

      h2('1. Membuat list dan mengambil isinya'),
      code(
        'python',
        `
        pesanan = ["Kopi susu", "Latte", "Croissant"]
        print(pesanan)
        print(len(pesanan))
        print(pesanan[0], pesanan[-1])
        print(pesanan[1:])
        kosong = []
        print(kosong, len(kosong))
        `,
        { filename: 'l_buat.py' },
      ),
      code(
        'text',
        `
        $ python3 l_buat.py
        ['Kopi susu', 'Latte', 'Croissant']
        3
        Kopi susu Croissant
        ['Latte', 'Croissant']
        [] 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'List ditulis dengan kurung siku, dan `print` menampilkannya dengan bentuk yang sama, lengkap dengan tanda kutip untuk setiap teks. Hampir semua yang kamu pelajari tentang string di sub-bab 2.3 berlaku juga di sini. `len` menghitung isinya, indeks dimulai dari 0, indeks negatif dihitung dari belakang, dan slicing `pesanan[1:]` menghasilkan list baru berisi isi kedua sampai terakhir. List kosong ditulis `[]`, titik awal yang umum untuk list yang akan diisi sedikit demi sedikit.',
      ),

      h2('2. Mengubah isi list'),
      code(
        'python',
        `
        pesanan = ["Kopi susu", "Latte", "Croissant"]
        pesanan[1] = "Americano"
        pesanan.append("Teh tarik")
        pesanan.insert(0, "Roti bakar")
        print(pesanan)
        pesanan.remove("Croissant")
        terakhir = pesanan.pop()
        pertama = pesanan.pop(0)
        print(pesanan)
        print(terakhir, pertama)
        `,
        { filename: 'l_ubah.py' },
      ),
      code(
        'text',
        `
        $ python3 l_ubah.py
        ['Roti bakar', 'Kopi susu', 'Americano', 'Croissant', 'Teh tarik']
        ['Kopi susu', 'Americano']
        Teh tarik Roti bakar
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Di sinilah list berbeda dari string. Baris kedua mengganti isi di posisi 1, Latte menjadi Americano, dan Python menerimanya karena list mutable. `append` menambah Teh tarik di akhir, dan `insert(0, ...)` menyisipkan Roti bakar di paling depan sehingga isi lain bergeser satu posisi. Lalu `remove` membuang Croissant, `pop()` mengambil isi terakhir, dan `pop(0)` mengambil isi pertama. Kedua `pop` mengembalikan isi yang diambilnya, sehingga bisa disimpan dengan nama seperti `terakhir` dan `pertama`.',
      ),

      h2('3. Menggabung, mencari, dan menghitung'),
      code(
        'python',
        `
        meja_1 = ["Kopi susu", "Latte"]
        meja_2 = ["Latte", "Croissant"]
        semua = meja_1 + meja_2
        print(semua)
        print("Latte" in semua, semua.count("Latte"), semua.index("Latte"))
        meja_1.extend(meja_2)
        print(meja_1)
        `,
        { filename: 'l_gabung.py' },
      ),
      code(
        'text',
        `
        $ python3 l_gabung.py
        ['Kopi susu', 'Latte', 'Latte', 'Croissant']
        True 2 1
        ['Kopi susu', 'Latte', 'Latte', 'Croissant']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanda tambah membuat list baru dari dua list, dan kedua list asal tidak berubah. `in` memeriksa keanggotaan seperti pada string, `count` menghitung berapa kali sebuah nilai muncul, dan `index` memberi posisi kemunculan pertamanya, yaitu 1. `extend` hasilnya mirip tanda tambah, tetapi bedanya penting. Ia tidak membuat list baru, melainkan menambah isi `meja_2` ke `meja_1` sendiri, sehingga `meja_1` berubah.',
      ),

      h2('4. Mengurutkan'),
      code(
        'python',
        `
        hargas = [22000, 15000, 18000, 12000]
        print(sorted(hargas))
        print(hargas)
        hargas.sort(reverse=True)
        print(hargas)
        menus = ["latte", "Americano", "Kopi susu"]
        print(sorted(menus))
        print(sorted(menus, key=str.lower))
        print(sorted(menus, key=len))
        `,
        { filename: 'l_urut.py' },
      ),
      code(
        'text',
        `
        $ python3 l_urut.py
        [12000, 15000, 18000, 22000]
        [22000, 15000, 18000, 12000]
        [22000, 18000, 15000, 12000]
        ['Americano', 'Kopi susu', 'latte']
        ['Americano', 'Kopi susu', 'latte']
        ['latte', 'Americano', 'Kopi susu']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua baris pertama keluaran memperlihatkan beda terpenting. `sorted(hargas)` memberi list baru yang terurut, sementara `hargas` sendiri tidak berubah. `.sort()` justru mengubah list itu sendiri, dan `reverse=True` membalik urutannya menjadi dari yang terbesar. Pengurutan teks mengikuti aturan sub-bab 2.5, huruf besar lebih dulu dari huruf kecil, sehingga latte jatuh di akhir. Kebetulan di sini `key=str.lower` memberi urutan yang sama, karena huruf pertama A, K, dan l memang urut. `key=len` mengurutkan menurut panjang teks, dari latte yang lima huruf sampai Kopi susu yang sembilan.',
      ),
      code(
        'python',
        `
        hargas = [22000, 15000, 18000]
        urut = hargas.sort()
        print(urut)
        print(hargas)
        `,
        { filename: 'l_none.py' },
      ),
      code(
        'text',
        `
        $ python3 l_none.py
        None
        [15000, 18000, 22000]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini jebakan yang sering terjadi. `.sort()` mengurutkan `hargas`, lalu mengembalikan `None`, sehingga `urut` berisi `None`. Tutorial resmi menyebut ini prinsip desain untuk semua struktur data yang mutable di Python, yaitu method yang mengubah objeknya sendiri tidak mengembalikan apa pun. Pilih salah satu. `hargas.sort()` bila list aslinya boleh berubah, atau `urut = sorted(hargas)` bila aslinya harus tetap.',
      ),

      h2('5. List di dalam list'),
      code(
        'python',
        `
        pesanan = [["Kopi susu", 2, 18000], ["Croissant", 1, 20000]]
        print(pesanan[0])
        print(pesanan[0][1])
        total = 0
        for item in pesanan:
            nama, jumlah, harga = item
            total += jumlah * harga
            print(f"{jumlah} x {nama}")
        print("Total:", total)
        `,
        { filename: 'l_bersarang.py' },
      ),
      code(
        'text',
        `
        $ python3 l_bersarang.py
        ['Kopi susu', 2, 18000]
        2
        2 x Kopi susu
        1 x Croissant
        Total: 56000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap isi `pesanan` adalah list kecil berisi nama, jumlah, dan harga satu menu. `pesanan[0]` mengambil list kecil pertama, dan `pesanan[0][1]` mengambil isi posisi 1 dari list kecil itu, yaitu jumlahnya. Di dalam perulangan, `nama, jumlah, harga = item` membongkar list kecil menjadi tiga nama, cara yang sama dengan memberi beberapa nama sekaligus di sub-bab 2.1. Struktur seperti ini menggantikan `menu_1`, `jumlah_1`, dan seterusnya, dan bekerja untuk berapa pun jumlah menu.',
      ),

      h2('6. Menghapus dengan del'),
      code(
        'python',
        `
        pesanan = ["Kopi susu", "Latte", "Croissant", "Teh tarik"]
        del pesanan[0]
        print(pesanan)
        del pesanan[1:]
        print(pesanan)
        `,
        { filename: 'l_del.py' },
      ),
      code(
        'text',
        `
        $ python3 l_del.py
        ['Latte', 'Croissant', 'Teh tarik']
        ['Latte']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`del` adalah pernyataan, bukan method, dan bisa menghapus satu posisi atau seluruh potongan. `del pesanan[1:]` menghapus semua isi mulai posisi 1, sehingga hanya Latte yang tersisa. Pakai `del` bila kamu tahu posisinya, `remove` bila kamu tahu nilainya, dan `pop` bila kamu butuh nilai yang diambil.',
      ),

      h2('Coba sendiri'),
      p(
        'Daftar stok lima menu adalah `[12, 0, 5, 0, 8]`. Cetak banyaknya menu, jumlah semua stok, dan stok terbesar, lalu urutkan list-nya dan hitung berapa menu yang stoknya nol. Tebak keempat baris keluarannya.',
      ),
      code(
        'python',
        `
        stok = [12, 0, 5, 0, 8]
        print(len(stok), sum(stok), max(stok))
        stok.sort()
        print(stok)
        print(stok.count(0))
        `,
        { filename: 'l_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 l_coba.py
        5 25 12
        [0, 0, 5, 8, 12]
        2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fungsi `len`, `sum`, dan `max` dari Bab 3 bekerja langsung pada list. Setelah `stok.sort()`, kedua nol berada di depan. Perhatikan bahwa urutan asli stok kini hilang. Bila urutan itu masih dibutuhkan, misalnya karena posisinya mewakili menu tertentu, pakai `sorted(stok)` untuk melihat urutannya tanpa mengubah aslinya.',
      ),

      h2('Rangkuman'),
      ul(
        'List menyimpan nilai berurutan di dalam kurung siku. Indeks, indeks negatif, slicing, `len`, dan `in` bekerja seperti pada string.',
        'List mutable. Isinya bisa diganti dengan indeks, ditambah dengan `append`, `insert`, dan `extend`, serta dibuang dengan `remove`, `pop`, dan `del`.',
        'Tanda tambah membuat list baru, sedangkan `extend` mengubah list yang ada.',
        '`sorted` membuat list baru yang terurut, `.sort` mengubah list sendiri dan mengembalikan `None`, dan `key=` menentukan dasar urutan.',
        'List boleh berisi list lain, diambil dengan dua indeks seperti `pesanan[0][1]` dan dibongkar dengan beberapa nama sekaligus.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Pelanggan meja 7 memesan dua Kopi susu, satu Latte, dan dua Croissant, lalu membatalkan Latte dan menggantinya dengan Teh tarik. Dimas memperbarui list pesanan dan mencetak ulang rinciannya.',
      ),
      code(
        'python',
        `
        pesanan = [["Kopi susu", 2, 18000], ["Latte", 1, 22000], ["Croissant", 2, 20000]]
        batal = "Latte"
        for item in pesanan:
            if item[0] == batal:
                pesanan.remove(item)
                break
        pesanan.append(["Teh tarik", 1, 12000])
        total = 0
        for nama, jumlah, harga in pesanan:
            subtotal = jumlah * harga
            total += subtotal
            print(f"{nama:<11}{jumlah:>3}{subtotal:>8}")
        print(f"{'Total':<14}{total:>8}")
        `,
        { filename: 'l_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 l_studi.py
        Kopi susu    2   36000
        Croissant    2   40000
        Teh tarik    1   12000
        Total            88000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perulangan pertama mencari list kecil yang namanya Latte, membuangnya dengan `remove`, lalu langsung berhenti dengan `break`. `break` di sini bukan sekadar menghemat waktu. Mengubah isi list sambil terus mengulangnya membuat Python melompati isi tertentu, dan sub-bab 4.6 memperlihatkan akibatnya. Perulangan kedua membongkar setiap list kecil langsung di baris `for nama, jumlah, harga in pesanan`, bentuk yang lebih ringkas dari `nama, jumlah, harga = item`.',
      ),
      p(
        'Totalnya 88.000, yaitu 36.000 ditambah 40.000 ditambah 12.000, dan Dimas mencocokkannya dengan hitungan tangan. Ia mencatat satu kelemahan. Isi list kecil diakses dengan posisi, `item[0]` untuk nama, sehingga pembaca harus ingat bahwa posisi 0 adalah nama dan posisi 2 adalah harga. Sub-bab 4.2 dan 4.3 memperkenalkan tuple dan dict yang membuat bentuk data seperti ini lebih jelas.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        pesanan = ["Kopi susu", "Latte"]
        print(pesanan[2])
        `,
        { filename: 'l_index_err.py' },
      ),
      code(
        'text',
        `
        $ python3 l_index_err.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/l_index_err.py", line 2, in <module>
            print(pesanan[2])
                  ~~~~~~~^^^
        IndexError: list index out of range
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'List berisi dua isi punya indeks 0 dan 1. Indeks 2 berada di luar jangkauan. Penyebab paling umum adalah menghitung dari satu, atau memakai `len(pesanan)` sebagai indeks, padahal indeks terakhir adalah `len(pesanan) - 1`, atau cukup `pesanan[-1]`.',
      ),
      code(
        'python',
        `
        pesanan = ["Kopi susu", "Latte"]
        pesanan.remove("Teh tarik")
        `,
        { filename: 'l_remove_err.py' },
      ),
      code(
        'text',
        `
        $ python3 l_remove_err.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/l_remove_err.py", line 2, in <module>
            pesanan.remove("Teh tarik")
            ~~~~~~~~~~~~~~^^^^^^^^^^^^^
        ValueError: list.remove(x): x not in list
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`remove` menolak membuang nilai yang tidak ada. Pesannya memakai huruf x sebagai pengganti nilainya dan tidak menyebut Teh tarik, jadi baca baris kode di atasnya untuk tahu nilai mana yang dicari. `index` memberi pesan serupa, `list.index(x): x not in list`. Periksa dulu dengan `in` bila nilainya mungkin tidak ada.',
      ),
      code(
        'python',
        `
        pesanan = ["Kopi susu"]
        pesanan.push("Latte")
        `,
        { filename: 'l_push.py' },
      ),
      code(
        'text',
        `
        $ python3 l_push.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/l_push.py", line 2, in <module>
            pesanan.push("Latte")
            ^^^^^^^^^^^^
        AttributeError: 'list' object has no attribute 'push'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`push` adalah nama method untuk menambah isi di JavaScript dan beberapa bahasa lain. Di Python namanya `append`. Kali ini Python tidak memberi saran Did you mean, karena tidak ada method list yang namanya mirip dengan push.',
      ),
      code(
        'python',
        `
        pesanan = ["Kopi susu"]
        pesanan = pesanan + "Latte"
        `,
        { filename: 'l_plus_str.py' },
      ),
      code(
        'text',
        `
        $ python3 l_plus_str.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/l_plus_str.py", line 2, in <module>
            pesanan = pesanan + "Latte"
                      ~~~~~~~~^~~~~~~~~
        TypeError: can only concatenate list (not "str") to list
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanda tambah hanya menyambung list dengan list. Teks Latte harus dibungkus dulu menjadi list, `pesanan + ["Latte"]`, atau cukup `pesanan.append("Latte")`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`IndexError: list index out of range`',
            'Indeks melebihi posisi terakhir',
            'Ingat indeks terakhir `len - 1`, atau pakai `[-1]`',
          ],
          [
            '`ValueError: list.remove(x): x not in list`',
            'Nilai yang dibuang tidak ada di list',
            'Periksa dengan `in` lebih dulu',
          ],
          [
            '`ValueError: list.index(x): x not in list`',
            'Nilai yang dicari posisinya tidak ada',
            'Periksa dengan `in` lebih dulu',
          ],
          [
            "`AttributeError: 'list' object has no attribute 'push'`",
            'Nama method dari bahasa lain',
            'Pakai `append`',
          ],
          [
            '`TypeError: can only concatenate list (not "str") to list`',
            'List ditambah teks',
            'Pakai `append`, atau bungkus teksnya menjadi list',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `urut = hargas.sort()`',
            'Fungsi lain mengembalikan hasilnya',
            '`urut` berisi `None`, dan `hargas` sendiri yang terurut',
          ],
          [
            'Memakai `+` di dalam perulangan untuk menambah satu isi',
            'Tanda tambah memang menyambung list',
            'Setiap putaran membuat list baru lalu menempelkan nama ke list itu. `append` mengubah list yang ada dan lebih jelas maksudnya',
          ],
          [
            'Mengurutkan dengan `.sort()` padahal urutan asli masih dibutuhkan',
            'Hanya ingin melihat urutannya',
            'Urutan asli hilang selamanya. Pakai `sorted()` untuk melihat tanpa mengubah',
          ],
          [
            'Membuang isi list di dalam perulangan yang mengulang list itu sendiri',
            'Setiap isi diperiksa satu per satu',
            'Isi sesudah yang dibuang ikut terlewat, dan sub-bab 4.6 membuktikannya',
          ],
        ],
      ),
      p(
        'Baris pertama tabel menghasilkan error yang muncul jauh dari penyebabnya. `urut` berisi `None`, dan baru beberapa baris kemudian, saat `urut[0]` atau `for h in urut` dijalankan, Python menolak dengan pesan tentang `NoneType`. Bila kamu melihat `NoneType` di sebuah error, salah satu tersangka pertama adalah hasil method yang mengubah objek, seperti `sort`, `append`, atau `reverse`, yang tanpa sengaja disimpan ke sebuah nama.',
      ),
      callout(
        'tip',
        'Mengubah atau membuat baru?',
        'Setiap kali memakai operasi list, tanyakan apakah ia mengubah list yang ada atau membuat list baru. `append`, `insert`, `extend`, `remove`, `pop`, `sort`, dan `del` mengubah. Tanda tambah, slicing, dan `sorted` membuat yang baru. Pertanyaan ini akan menjadi sangat penting di sub-bab 4.6.',
      ),

      references(
        {
          label: 'An Informal Introduction to Python: Lists',
          href: 'https://docs.python.org/3.14/tutorial/introduction.html#lists',
          source: 'Python',
        },
        {
          label: 'Data Structures: More on Lists',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html#more-on-lists',
          source: 'Python',
          note: 'Daftar method list dan prinsip method pengubah yang mengembalikan None',
        },
        {
          label: 'Data Structures: The del statement',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html#the-del-statement',
          source: 'Python',
        },
        {
          label: 'Sequence Types: Lists',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#lists',
          source: 'Python',
        },
        {
          label: 'Sorting Techniques',
          href: 'https://docs.python.org/3.14/howto/sorting.html',
          source: 'Python',
          note: 'sorted, sort, key, dan reverse',
        },
      ),
    ],
  ),
  written(
    'tuple-dan-unpacking',
    'Tuple dan Unpacking',
    11,
    'Tuple sebagai catatan tetap berisi beberapa bagian, koma yang sebenarnya membuat tuple, isi yang tidak bisa diubah, membongkar tuple ke beberapa nama termasuk dengan bintang, dan tuple yang diam-diam dihasilkan divmod, enumerate, dan zip.',
    [
      p(
        'Di akhir sub-bab 4.1, Dimas menyimpan setiap menu sebagai list kecil, `["Kopi susu", 2, 18000]`, lalu mengambil namanya dengan `item[0]`. Bentuk itu bekerja, tetapi punya dua masalah. Siapa pun yang membaca kode harus ingat bahwa posisi 0 adalah nama dan posisi 2 adalah harga. Dan karena list mutable, sebuah baris di bagian lain program bisa saja menulis `item[2] = 0` dan mengubah harga tanpa disengaja.',
      ),
      p(
        'Python punya wadah yang cocok untuk data seperti ini, yaitu catatan dengan jumlah bagian yang tetap, misalnya kode, nama, dan harga sebuah menu. Wadah itu bernama tuple. Sub-bab ini membahas tuple dan pasangannya yang paling berguna, unpacking, yaitu cara membongkar isi tuple langsung ke beberapa nama yang jelas artinya.',
      ),

      terms(
        {
          term: 'tuple',
          meaning:
            'Deretan nilai yang tidak bisa diubah, biasanya ditulis di dalam kurung biasa, misalnya `("KP-01", "Kopi susu", 18000)`. Dibaca "tu-pel" atau "tap-el", dan kedua cara itu sama-sama dipakai programmer. Tutorial resmi menyebut tuple biasanya berisi bagian-bagian yang berbeda jenis dan diakses lewat unpacking.',
        },
        {
          term: 'packing',
          meaning:
            'Menggabungkan beberapa nilai menjadi satu tuple hanya dengan koma, misalnya `koordinat = 1, 2`. Tutorial resmi menyebut koma inilah yang membuat tuple, sedangkan kurung hanya membantu keterbacaan dan dibutuhkan di beberapa tempat.',
        },
        {
          term: 'unpacking',
          meaning:
            'Membongkar isi sebuah deretan ke beberapa nama sekaligus, misalnya `kode, nama, harga = menu`. Jumlah nama di kiri harus sama dengan jumlah isi di kanan. Unpacking berlaku untuk tuple, list, string, dan deretan lain.',
        },
        {
          term: 'star unpacking (`*`)',
          meaning:
            'Tanda bintang di depan salah satu nama saat unpacking, yang menampung semua isi sisanya sebagai list. `pertama, *sisanya = ["KP-01", "KP-02", "TH-01"]` membuat `sisanya` berisi `["KP-02", "TH-01"]`. Hanya satu nama yang boleh berbintang.',
        },
        {
          term: '`_` (nama buangan)',
          meaning:
            'Garis bawah yang dipakai sebagai nama untuk nilai yang sengaja diabaikan, misalnya `*_, terakhir = daftar`. Ini hanya kebiasaan programmer, bukan aturan Python, karena di luar `match` garis bawah adalah nama biasa. Di dalam `match`, sub-bab 3.5, garis bawah adalah wildcard.',
        },
        {
          term: 'record (catatan)',
          meaning:
            'Sebutan untuk satu kumpulan data yang bagian-bagiannya punya arti berbeda, seperti satu baris menu berisi kode, nama, dan harga. Tuple cocok untuk record sederhana. Kategori Python Menengah memperkenalkan dataclass untuk record yang lebih besar.',
        },
      ),

      h2('1. Membuat tuple'),
      code(
        'python',
        `
        menu = ("KP-01", "Kopi susu", 18000)
        print(menu[1], len(menu))
        koordinat = 1, 2
        print(koordinat, type(koordinat))
        satu = ("Latte",)
        bukan = ("Latte")
        print(type(satu), type(bukan))
        print(())
        `,
        { filename: 't_buat.py' },
      ),
      code(
        'text',
        `
        $ python3 t_buat.py
        Kopi susu 3
        (1, 2) <class 'tuple'>
        <class 'tuple'> <class 'str'>
        ()
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Indeks dan `len` bekerja seperti pada list. Baris ketiga memperlihatkan bahwa kurung tidak wajib, karena `1, 2` saja sudah menjadi tuple. Tutorial resmi menyebut koma yang membuat tuple. Akibatnya terlihat di baris berikutnya. `("Latte",)` dengan koma adalah tuple berisi satu teks, sedangkan `("Latte")` tanpa koma hanyalah teks Latte di dalam kurung, sama seperti `(18000)` hanyalah angka. Tutorial sendiri menyebut aturan tuple satu isi ini jelek tetapi efektif. Tuple kosong ditulis `()`.',
      ),

      h2('2. Tuple tidak bisa diubah'),
      code(
        'python',
        `
        menu = ("KP-01", "Kopi susu", 18000)
        menu[2] = 19000
        `,
        { filename: 't_ubah.py' },
      ),
      code(
        'text',
        `
        $ python3 t_ubah.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/t_ubah.py", line 2, in <module>
            menu[2] = 19000
            ~~~~^^^
        TypeError: 'tuple' object does not support item assignment
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pesannya sama persis dengan pesan untuk string di sub-bab 2.3, karena tuple juga immutable. Bagi pemula ini terdengar seperti kekurangan, padahal justru itulah gunanya. Catatan menu yang tidak bisa diubah tidak mungkin rusak oleh baris lain di program secara tidak sengaja. Bila harga memang berubah, kamu membuat tuple baru dan menempelkan namanya ke tuple itu, sehingga perubahannya selalu disengaja dan terlihat. Sub-bab 4.3 memperlihatkan satu kegunaan lain, tuple boleh menjadi kunci dict, sedangkan list tidak.',
      ),

      h2('3. Membongkar dengan unpacking'),
      code(
        'python',
        `
        menu = ("KP-01", "Kopi susu", 18000)
        kode, nama, harga = menu
        print(kode, nama, harga)
        a, b = 18000, 22000
        a, b = b, a
        print(a, b)
        pertama, *sisanya = ["KP-01", "KP-02", "TH-01", "MK-01"]
        print(pertama, sisanya)
        *_, terakhir = ["KP-01", "KP-02", "TH-01"]
        print(terakhir)
        `,
        { filename: 't_unpack.py' },
      ),
      code(
        'text',
        `
        $ python3 t_unpack.py
        KP-01 Kopi susu 18000
        22000 18000
        KP-01 ['KP-02', 'TH-01', 'MK-01']
        TH-01
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris kedua membongkar tuple menjadi tiga nama yang jelas artinya, dan inilah jawaban untuk `item[0]` di sub-bab 4.1. Setelah dibongkar, kode tidak perlu lagi mengingat posisi. Baris `a, b = b, a` menukar dua nilai dalam satu langkah. Python membuat tuple dari sisi kanan lebih dulu, `(22000, 18000)`, lalu membongkarnya ke `a` dan `b`. Di banyak bahasa lain, menukar dua nilai butuh variabel sementara.',
      ),
      p(
        'Bintang menampung sisanya. `pertama, *sisanya` memberi isi pertama ke `pertama` dan semua isi lain, sebagai list, ke `sisanya`. `*_, terakhir` adalah kebalikannya, mengambil isi terakhir dan membuang sisanya ke nama `_`, kebiasaan programmer untuk nilai yang tidak dipakai.',
      ),

      h2('4. Tuple ada di mana-mana'),
      code(
        'python',
        `
        print(divmod(86000, 3))
        print(list(enumerate(["Latte", "Teh"], start=1)))
        print(list(zip(["KP-01", "KP-02"], [18000, 15000])))
        `,
        { filename: 't_dari_fungsi.py' },
      ),
      code(
        'text',
        `
        $ python3 t_dari_fungsi.py
        (28666, 2)
        [(1, 'Latte'), (2, 'Teh')]
        [('KP-01', 18000), ('KP-02', 15000)]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kamu sudah memakai tuple sejak Bab 2 tanpa menyadarinya. `divmod` mengembalikan tuple berisi bagian dan sisa. `enumerate` dan `zip` menghasilkan tuple untuk setiap putaran, dan `list()` di sini hanya dipakai supaya isinya bisa dilihat. Itu sebabnya `for nomor, menu in enumerate(...)` di sub-bab 3.3 bekerja, karena setiap tuple langsung dibongkar menjadi dua nama.',
      ),

      h2('5. List berisi tuple'),
      code(
        'python',
        `
        MENU = [("KP-01", "Kopi susu", 18000), ("KP-02", "Americano", 15000), ("KP-03", "Latte", 22000)]
        for kode, nama, harga in MENU:
            print(f"{kode}  {nama:<10}{harga:>6}")
        `,
        { filename: 't_list_tuple.py' },
      ),
      code(
        'text',
        `
        $ python3 t_list_tuple.py
        KP-01  Kopi susu  18000
        KP-02  Americano  15000
        KP-03  Latte      22000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bentuk ini sering dipakai dan mengikuti pembagian peran yang dijelaskan tutorial resmi. List yang isinya sejenis, di sini daftar menu, diulang dengan `for`. Tuple yang bagiannya berbeda arti, di sini satu catatan menu, dibongkar dengan unpacking. Daftar menu boleh bertambah, sehingga cocok sebagai list. Satu catatan menu selalu punya tiga bagian, sehingga cocok sebagai tuple.',
      ),

      h2('Coba sendiri'),
      p(
        'Simpan nama tiga cabang Kopi Pagi dalam tuple, lalu bongkar dengan bintang supaya cabang pertama menjadi `pusat` dan sisanya menjadi `lainnya`. Cetak keduanya, lalu cetak banyaknya cabang dan apakah Depok termasuk di dalamnya. Tebak keluarannya.',
      ),
      code(
        'python',
        `
        cabang = ("Bogor", "Bandung", "Depok")
        pusat, *lainnya = cabang
        print(pusat)
        print(lainnya)
        print(len(cabang), "Depok" in cabang)
        `,
        { filename: 't_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 t_coba.py
        Bogor
        ['Bandung', 'Depok']
        3 True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perhatikan bahwa `lainnya` berupa list, bukan tuple, walau asalnya tuple. Nama berbintang dalam unpacking selalu menampung sisanya sebagai list.',
      ),

      h2('Rangkuman'),
      ul(
        'Tuple adalah deretan yang tidak bisa diubah, cocok untuk catatan dengan jumlah bagian yang tetap.',
        'Koma yang membuat tuple. Tuple satu isi wajib ditulis dengan koma, `("Latte",)`.',
        'Unpacking membongkar deretan ke beberapa nama, dan jumlah nama harus sama dengan jumlah isi, kecuali ada satu nama berbintang yang menampung sisanya.',
        '`a, b = b, a` menukar dua nilai, dan `_` dipakai untuk nilai yang sengaja diabaikan.',
        '`divmod`, `enumerate`, dan `zip` menghasilkan tuple. List yang berisi tuple adalah bentuk umum untuk daftar catatan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina mengirim daftar transaksi besar hari ini sebagai pasangan cabang dan nilai. Ia ingin tahu transaksi terbesar beserta cabangnya, lalu dua transaksi terbesar untuk laporan.',
      ),
      code(
        'python',
        `
        transaksi = [("Bogor", 54000), ("Bandung", 125000), ("Bogor", 38000), ("Depok", 210000), ("Bandung", 76000)]
        terbesar_cabang, terbesar_nilai = transaksi[0]
        for cabang, nilai in transaksi:
            if nilai > terbesar_nilai:
                terbesar_cabang, terbesar_nilai = cabang, nilai
        print(f"Terbesar: {terbesar_cabang}, {terbesar_nilai}")
        urut = sorted(transaksi, key=lambda t: t[1], reverse=True)
        print(urut[:2])
        `,
        { filename: 't_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 t_studi.py
        Terbesar: Depok, 210000
        [('Depok', 210000), ('Bandung', 125000)]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pola mencari terbesar dari sub-bab 3.4 kini menyimpan dua nilai sekaligus, cabang dan nilai, dan keduanya diperbarui bersamaan dengan satu baris unpacking. Bagian kedua memakai `sorted` dengan `key`. `lambda t: t[1]` adalah fungsi satu baris yang mengambil bagian kedua dari setiap tuple, sehingga pengurutan berdasarkan nilai, bukan nama cabang. Sub-bab 5.4 membahas `lambda` tuntas. `urut[:2]` lalu mengambil dua teratas.',
      ),
      p(
        'Kalau `key` tidak diberikan, `sorted` mengurutkan tuple menurut bagian pertamanya lebih dulu, yaitu nama cabang, sehingga hasilnya urut abjad Bandung, Bogor, Depok, dan itu bukan yang diminta Bu Rina. Memilih dasar pengurutan dengan sadar adalah bagian dari menjawab pertanyaan yang benar.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        menu = ("KP-01", "Kopi susu", 18000)
        kode, nama = menu
        `,
        { filename: 't_kebanyakan.py' },
      ),
      code(
        'text',
        `
        $ python3 t_kebanyakan.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/t_kebanyakan.py", line 2, in <module>
            kode, nama = menu
            ^^^^^^^^^^
        ValueError: too many values to unpack (expected 2, got 3)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tuple berisi tiga bagian, tetapi hanya ada dua nama untuk menampungnya. Python 3.14 menyebut keduanya di pesan, diharapkan 2 dan didapat 3. Tambahkan nama ketiga, atau pakai bintang, `kode, *sisanya = menu`.',
      ),
      code(
        'python',
        `
        menu = ("KP-01", "Kopi susu")
        kode, nama, harga = menu
        `,
        { filename: 't_kurang.py' },
      ),
      code(
        'text',
        `
        $ python3 t_kurang.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/t_kurang.py", line 2, in <module>
            kode, nama, harga = menu
            ^^^^^^^^^^^^^^^^^
        ValueError: not enough values to unpack (expected 3, got 2)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kebalikannya, tiga nama tetapi hanya dua bagian. Error ini sering muncul saat salah satu catatan di sebuah list tidak lengkap, misalnya satu menu yang lupa diberi harga, sehingga perulangan yang membongkar setiap catatan gagal tepat di catatan itu.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: 'tuple' object does not support item assignment`",
            'Mencoba mengganti isi tuple',
            'Buat tuple baru, atau pakai list bila isinya memang harus berubah',
          ],
          [
            '`ValueError: too many values to unpack (expected 2, got 3)`',
            'Nama di kiri lebih sedikit dari isi di kanan',
            'Tambahkan nama, atau tampung sisanya dengan bintang',
          ],
          [
            '`ValueError: not enough values to unpack (expected 3, got 2)`',
            'Nama di kiri lebih banyak dari isi di kanan',
            'Periksa catatan yang tidak lengkap',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `("Latte")` untuk tuple satu isi',
            'Tuple ditulis dengan kurung',
            'Tanpa koma hasilnya teks biasa, bukan tuple',
          ],
          [
            'Tidak sengaja menaruh koma di akhir baris, `harga = 18000,`',
            'Koma terlihat seperti tanda baca biasa',
            'Koma membuat tuple, sehingga `harga` berisi `(18000,)` dan perkaliannya berubah arti',
          ],
          [
            'Memakai tuple untuk daftar yang harus bertambah',
            'Tuple dan list terlihat mirip',
            'Tuple tidak punya `append`, dan setiap tambahan butuh tuple baru',
          ],
          [
            'Memakai list untuk catatan berbagian tetap',
            'List lebih fleksibel',
            'Isinya bisa berubah tanpa sengaja, dan tidak bisa dipakai sebagai kunci dict',
          ],
        ],
      ),
      code(
        'python',
        `
        harga = 18000,
        print(harga)
        print(harga * 2)
        `,
        { filename: 't_koma.py' },
      ),
      code(
        'text',
        `
        $ python3 t_koma.py
        (18000,)
        (18000, 18000)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris kedua tabel adalah bug yang sulit ditemukan karena tidak ada error sama sekali. Satu koma yang tertinggal, misalnya setelah menyalin baris dari dalam sebuah tuple, membuat `harga` menjadi tuple satu isi. Lalu `harga * 2` tidak menghasilkan 36000, melainkan tuple yang diulang dua kali, seperti string yang dikali angka di sub-bab 2.3. Bila sebuah angka tiba-tiba tampil di dalam kurung dengan koma, cari koma yang tertinggal di baris tempat nama itu dibuat.',
      ),
      callout(
        'tip',
        'List atau tuple?',
        'Pakai list untuk kumpulan yang bertambah dan berkurang, yang isinya sejenis dan diulang satu per satu, seperti daftar pesanan. Pakai tuple untuk satu catatan yang bagiannya tetap dan punya arti berbeda, seperti kode, nama, dan harga satu menu, lalu bongkar dengan unpacking supaya setiap bagian punya nama.',
      ),

      references(
        {
          label: 'Data Structures: Tuples and Sequences',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html#tuples-and-sequences',
          source: 'Python',
          note: 'Koma yang membuat tuple, tuple satu isi, packing dan unpacking',
        },
        {
          label: 'Sequence Types: Tuples',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#tuples',
          source: 'Python',
        },
        {
          label: 'Simple statements: Assignment statements',
          href: 'https://docs.python.org/3.14/reference/simple_stmts.html#assignment-statements',
          source: 'Python',
          note: 'Aturan unpacking, termasuk nama berbintang',
        },
      ),
    ],
  ),
  written(
    'dict',
    'Dictionary',
    11,
    'Menyimpan pasangan kunci dan nilai, mengambil nilai lewat kunci, menambah dan menghapus pasangan, get untuk kunci yang mungkin tidak ada, mengulang kunci dan nilai, dict di dalam dict, dan pola menghitung kemunculan.',
    [
      p(
        'Di sub-bab 3.6, harga tujuh menu Kopi Pagi tertanam di tujuh `case` yang hampir sama, dan Dimas mencatat bahwa setiap perubahan harga harus menyentuh logika program. Di sub-bab 3.3, menu dan harga disimpan di dua list sejajar yang mudah tidak sinkron. Keduanya menyelesaikan masalah yang sama dengan cara yang rapuh, yaitu mencari harga sebuah menu berdasarkan kodenya.',
      ),
      p(
        'Python punya wadah yang dibuat khusus untuk mencari nilai lewat sebuah kunci, seperti mencari arti kata di kamus lewat katanya. Namanya dictionary, ditulis `dict`. Tutorial resmi menyebut wadah seperti ini di bahasa lain dikenal sebagai associative array. Sub-bab ini membahas dict dari dasar sampai pola menghitung, dan di studi kasus, tujuh `case` dari sub-bab 3.6 menjadi satu dict.',
      ),

      terms(
        {
          term: 'dict (dictionary)',
          meaning:
            'Kumpulan pasangan kunci dan nilai di dalam kurung kurawal, misalnya `{"KP-01": 18000, "KP-02": 15000}`. Nilai diambil lewat kuncinya, `harga["KP-01"]`, bukan lewat posisi. Dict mutable, jadi pasangannya bisa ditambah, diganti, dan dihapus.',
        },
        {
          term: 'key (kunci)',
          meaning:
            'Bagian kiri setiap pasangan, dipakai untuk mencari, misalnya kode menu `"KP-01"`. Tutorial resmi menyebut kunci harus unik di dalam satu dict dan harus berjenis immutable, sehingga teks, angka, dan tuple boleh, sedangkan list tidak.',
        },
        {
          term: 'value (nilai)',
          meaning:
            'Bagian kanan setiap pasangan, yaitu yang dicari, misalnya harga 18000. Nilai boleh berjenis apa pun dan boleh sama di beberapa pasangan, termasuk list, tuple, atau dict lain.',
        },
        {
          term: '`get()`',
          meaning:
            'Method untuk mengambil nilai tanpa error bila kuncinya tidak ada. `harga.get("XX-99")` menghasilkan `None`, dan `harga.get("XX-99", 0)` menghasilkan 0. Tutorial resmi menganjurkannya sebagai pengganti `harga["XX-99"]` yang memunculkan `KeyError`.',
        },
        {
          term: '`items()`, `keys()`, `values()`',
          meaning:
            'Method yang memberi pandangan ke isi dict, yaitu pasangan, kunci saja, atau nilai saja. Paling sering dipakai dalam perulangan, `for kode, harga in harga.items():`.',
        },
        {
          term: 'hashable',
          meaning:
            "Sifat objek yang boleh menjadi kunci dict atau isi set. Objek immutable seperti teks, angka, dan tuple berisi nilai immutable bersifat hashable, sedangkan list dan dict tidak. Python 3.14 menyebut istilah ini di pesan error, `unhashable type: 'list'`.",
        },
        {
          term: 'insertion order (urutan sisipan)',
          meaning:
            'Urutan pasangan di dalam dict, yaitu urutan saat pasangan itu pertama kali ditambahkan. Tutorial resmi menyebut `list(d)` mengembalikan kunci dalam urutan sisipan, sehingga dict yang dicetak selalu tampil dengan urutan yang sama.',
        },
      ),

      h2('1. Mencari nilai lewat kunci'),
      code(
        'python',
        `
        harga = {"KP-01": 18000, "KP-02": 15000, "KP-03": 22000}
        print(harga["KP-03"])
        print(len(harga))
        print("KP-01" in harga, 18000 in harga)
        print(harga)
        `,
        { filename: 'd_buat.py' },
      ),
      code(
        'text',
        `
        $ python3 d_buat.py
        22000
        3
        True False
        {'KP-01': 18000, 'KP-02': 15000, 'KP-03': 22000}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap pasangan ditulis `kunci: nilai`, dan pasangan dipisah koma. `harga["KP-03"]` langsung memberi 22000 tanpa perulangan atau `match`, karena dict dibuat untuk pencarian seperti ini. `len` menghitung pasangannya. Perhatikan baris keempat. `in` pada dict memeriksa kunci, bukan nilai, sehingga `"KP-01" in harga` benar, sedangkan `18000 in harga` salah walau 18000 adalah salah satu harganya.',
      ),

      h2('2. Menambah, mengganti, dan menghapus'),
      code(
        'python',
        `
        harga = {"KP-01": 18000, "KP-02": 15000}
        harga["TH-01"] = 12000
        harga["KP-01"] = 19000
        del harga["KP-02"]
        print(harga)
        lama = harga.pop("TH-01")
        print(lama, harga)
        `,
        { filename: 'd_ubah.py' },
      ),
      code(
        'text',
        `
        $ python3 d_ubah.py
        {'KP-01': 19000, 'TH-01': 12000}
        12000 {'KP-01': 19000}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Menulis ke kunci yang belum ada menambah pasangan baru, seperti TH-01. Menulis ke kunci yang sudah ada mengganti nilainya, seperti KP-01 yang naik menjadi 19000. Tutorial resmi menyebut nilai lama itu dilupakan. Karena kunci selalu unik, satu kode menu tidak mungkin punya dua harga. `del` menghapus pasangan, dan `pop` menghapus sekaligus mengembalikan nilainya.',
      ),

      h2('3. get untuk kunci yang mungkin tidak ada'),
      code(
        'python',
        `
        harga = {"KP-01": 18000, "KP-02": 15000}
        print(harga.get("KP-01"))
        print(harga.get("XX-99"))
        print(harga.get("XX-99", 0))
        `,
        { filename: 'd_get.py' },
      ),
      code(
        'text',
        `
        $ python3 d_get.py
        18000
        None
        0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`get` memberi nilai bila kuncinya ada dan `None` bila tidak, tanpa error. Argumen kedua menggantikan `None` dengan nilai cadangan pilihanmu. Ini cara aman membaca dict, tetapi punya sisi gelap yang dibahas di bagian kesalahan umum. Kode menu yang salah ketik tidak boleh diam-diam dianggap berharga 0.',
      ),

      h2('4. Mengulang isi dict'),
      code(
        'python',
        `
        harga = {"KP-01": 18000, "KP-02": 15000, "KP-03": 22000}
        for kode in harga:
            print(kode)
        for kode, nilai in harga.items():
            print(kode, nilai)
        print(list(harga.keys()))
        print(list(harga.values()))
        print(sum(harga.values()))
        `,
        { filename: 'd_loop.py' },
      ),
      code(
        'text',
        `
        $ python3 d_loop.py
        KP-01
        KP-02
        KP-03
        KP-01 18000
        KP-02 15000
        KP-03 22000
        ['KP-01', 'KP-02', 'KP-03']
        [18000, 15000, 22000]
        55000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Mengulang dict langsung memberi kuncinya. `items()` memberi pasangan sebagai tuple, yang dibongkar menjadi dua nama seperti di sub-bab 4.2. `keys()` dan `values()` memberi kunci saja dan nilai saja, dan `values()` bisa langsung diberikan ke `sum`. Urutannya selalu urutan saat pasangan ditambahkan, sehingga KP-01 selalu tampil lebih dulu. Ini berbeda dari set di sub-bab berikutnya, yang tidak menjanjikan urutan apa pun.',
      ),

      h2('5. Dict di dalam dict'),
      code(
        'python',
        `
        MENU = {
            "KP-01": {"nama": "Kopi susu", "harga": 18000},
            "MK-02": {"nama": "Croissant", "harga": 20000},
        }
        print(MENU["MK-02"]["nama"])
        for kode, info in MENU.items():
            print(f"{kode}: {info['nama']} {info['harga']}")
        `,
        { filename: 'd_nested.py' },
      ),
      code(
        'text',
        `
        $ python3 d_nested.py
        Croissant
        KP-01: Kopi susu 18000
        MK-02: Croissant 20000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Nilai sebuah dict boleh berupa dict lain. `MENU["MK-02"]` mengambil dict kecil milik Croissant, lalu `["nama"]` mengambil namanya. Berbeda dengan list kecil di sub-bab 4.1 yang diakses lewat posisi, di sini setiap bagian diakses lewat nama yang jelas, `info[\'nama\']` dan `info[\'harga\']`. Dict yang ditulis beberapa baris seperti ini boleh diberi koma di akhir pasangan terakhir, dan kebiasaan itu memudahkan menambah menu baru.',
      ),

      h2('6. Menghitung kemunculan'),
      code(
        'python',
        `
        pesanan = ["KP-01", "MK-02", "KP-01", "TH-01", "KP-01", "MK-02"]
        jumlah = {}
        for kode in pesanan:
            jumlah[kode] = jumlah.get(kode, 0) + 1
        print(jumlah)
        `,
        { filename: 'd_hitung.py' },
      ),
      code(
        'text',
        `
        $ python3 d_hitung.py
        {'KP-01': 3, 'MK-02': 2, 'TH-01': 1}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini salah satu pola dict yang paling sering dipakai. Dict kosong diisi saat perulangan berjalan. Untuk setiap kode, `jumlah.get(kode, 0)` mengambil hitungan sejauh ini, atau 0 bila kode itu baru muncul pertama kali, lalu ditambah satu dan disimpan kembali. Hasilnya, KP-01 terjual tiga kali, MK-02 dua kali, dan TH-01 sekali. Kategori Python Menengah memperkenalkan `Counter` dari standard library yang mengerjakan pola ini dalam satu baris.',
      ),

      h2('Coba sendiri'),
      p(
        'Stok tiga menu disimpan di dict. Tambahkan 10 ke stok Latte, tambahkan menu baru Teh tarik dengan stok 7, lalu cetak semua menu dan sisanya. Tebak urutan tampilnya.',
      ),
      code(
        'python',
        `
        stok = {"Kopi susu": 12, "Latte": 0, "Croissant": 5}
        stok["Latte"] += 10
        stok["Teh tarik"] = 7
        for menu, sisa in stok.items():
            print(f"{menu}: {sisa}")
        `,
        { filename: 'd_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 d_coba.py
        Kopi susu: 12
        Latte: 10
        Croissant: 5
        Teh tarik: 7
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`stok["Latte"] += 10` membaca nilai lama, menambah sepuluh, dan menyimpannya kembali, seperti augmented assignment di sub-bab 2.1. Teh tarik tampil paling akhir karena ditambahkan paling akhir, sesuai urutan sisipan. Mengubah nilai Latte tidak memindahkan posisinya.',
      ),

      h2('Rangkuman'),
      ul(
        'Dict menyimpan pasangan kunci dan nilai di kurung kurawal, dan nilai diambil lewat kunci, `harga["KP-01"]`.',
        'Kunci unik dan harus hashable, misalnya teks, angka, atau tuple. List tidak boleh menjadi kunci.',
        'Menulis ke kunci baru menambah pasangan, ke kunci lama mengganti nilainya. `del` dan `pop` menghapus.',
        '`get(kunci, cadangan)` membaca tanpa error, dan `in` memeriksa kunci, bukan nilai.',
        '`items()` memberi pasangan untuk perulangan, urutannya urutan sisipan, dan pola `d[k] = d.get(k, 0) + 1` menghitung kemunculan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menepati catatannya dari sub-bab 3.6. Tujuh `case` yang berisi nama dan harga diganti satu dict bernama `MENU`, dengan nilai berupa tuple nama dan harga dari sub-bab 4.2.',
      ),
      code(
        'python',
        `
        MENU = {
            "KP-01": ("Kopi susu", 18000),
            "KP-02": ("Americano", 15000),
            "KP-03": ("Latte", 22000),
            "TH-01": ("Teh tarik", 12000),
            "TH-02": ("Teh lemon", 13000),
            "MK-01": ("Roti bakar", 16000),
            "MK-02": ("Croissant", 20000),
        }
        for kode in ["KP-03", "MK-02", "XX-99"]:
            if kode not in MENU:
                print(f"Kode {kode} tidak dikenal")
                continue
            nama, harga = MENU[kode]
            print(f"{kode}: {nama} {harga}")
        print(len(MENU), "menu")
        `,
        { filename: 'd_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 d_studi.py
        KP-03: Latte 22000
        MK-02: Croissant 20000
        Kode XX-99 tidak dikenal
        7 menu
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Seluruh `match` di kasir kini cukup diganti tiga baris, `if kode not in MENU`, `continue`, dan `nama, harga = MENU[kode]`. Menambah Matcha latte KP-04 tidak lagi menyentuh logika program, cukup satu baris baru di dalam `MENU`. Daftar menu terkumpul di satu tempat yang bisa dibaca Bu Rina tanpa harus memahami perulangan, dan `len(MENU)` langsung menjawab berapa menu yang dijual.',
      ),
      p(
        'Pemeriksaan `if kode not in MENU` sengaja dipakai, bukan `MENU.get(kode)`. Kode yang tidak dikenal harus ditolak dengan pesan, bukan diam-diam diberi nilai cadangan. Pemisahan data dari logika seperti ini adalah langkah pertama menuju program yang datanya bisa dipindah ke file, yang dikerjakan di kategori Python Menengah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        harga = {"KP-01": 18000, "KP-02": 15000}
        print(harga["XX-99"])
        `,
        { filename: 'd_keyerror.py' },
      ),
      code(
        'text',
        `
        $ python3 d_keyerror.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/d_keyerror.py", line 2, in <module>
            print(harga["XX-99"])
                  ~~~~~^^^^^^^^^
        KeyError: 'XX-99'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`KeyError` berarti kunci yang diminta tidak ada, dan pesannya hanya berisi kunci itu, lengkap dengan tanda kutip. Tutorial resmi menyebut mengambil kunci yang tidak ada dengan kurung siku memang memunculkan error ini. Periksa dulu dengan `in`, atau pakai `get` bila nilai cadangan memang masuk akal. Perhatikan juga kemungkinan salah ketik dan perbedaan huruf besar kecil, karena `"kp-01"` dan `"KP-01"` adalah dua kunci berbeda.',
      ),
      code(
        'python',
        `
        harga = {}
        harga[["KP-01", "KP-02"]] = 33000
        `,
        { filename: 'd_unhashable.py' },
      ),
      code(
        'text',
        `
        $ python3 d_unhashable.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/d_unhashable.py", line 2, in <module>
            harga[["KP-01", "KP-02"]] = 33000
            ~~~~~^^^^^^^^^^^^^^^^^^^^
        TypeError: cannot use 'list' as a dict key (unhashable type: 'list')
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dimas ingin menyimpan harga paket Kopi susu dan Croissant dengan kunci berupa list kedua kodenya. Pesan Python 3.14 menjelaskannya dengan jelas, list tidak bisa dipakai sebagai kunci dict karena unhashable. Tutorial resmi menyebut alasannya, list bisa diubah sehingga kuncinya bisa berubah diam-diam. Pakai tuple, yang immutable.',
      ),
      code(
        'python',
        `
        paket = {("KP-01", "MK-02"): 35000}
        print(paket[("KP-01", "MK-02")])
        `,
        { filename: 'd_tuple_key.py' },
      ),
      code(
        'text',
        `
        $ python3 d_tuple_key.py
        35000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`KeyError: 'XX-99'`",
            'Kunci tidak ada, sering karena salah ketik atau beda huruf',
            'Periksa dengan `in`, atau `get` bila cadangan masuk akal',
          ],
          [
            "`TypeError: cannot use 'list' as a dict key (unhashable type: 'list')`",
            'List dipakai sebagai kunci',
            'Ubah menjadi tuple',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memeriksa nilai dengan `18000 in harga`',
            '`in` pada list memeriksa isinya',
            'Pada dict, `in` memeriksa kunci. Pakai `18000 in harga.values()`',
          ],
          [
            'Memakai `get(kode, 0)` untuk kode menu dari kasir',
            'Program jadi tidak pernah error',
            'Kode salah ketik dianggap menu seharga 0 dan pesanan tercatat tanpa harga',
          ],
          [
            'Mengira menulis ke kunci yang sudah ada akan menambah pasangan baru',
            'Di list, `append` selalu menambah',
            'Nilai lama diganti dan hilang, karena kunci selalu unik',
          ],
          [
            'Menghapus pasangan dict di dalam perulangan dict itu sendiri',
            'Setiap kunci diperiksa satu per satu',
            'Python berhenti dengan `RuntimeError`, dibahas di sub-bab 4.6',
          ],
        ],
      ),
      p(
        'Baris kedua tabel paling merugikan karena programnya terlihat sehat. `get` dengan nilai cadangan memang mencegah error, tetapi untuk data yang wajib ada, mencegah error sama dengan menyembunyikan kesalahan. Kasir yang mengetik KP-10 alih-alih KP-01 akan mencatat menu gratis tanpa ada yang sadar. Prinsip errors should never pass silently dari sub-bab 1.1 berlaku di sini. Pakai `get` hanya bila nilai cadangan memang benar secara bisnis, seperti hitungan yang dimulai dari 0 di bagian 6.',
      ),
      callout(
        'tip',
        'Pisahkan data dari logika',
        'Setiap kali kamu menulis rangkaian `if` atau `case` yang hanya memetakan satu nilai ke nilai lain, seperti kode menu ke harga, pertimbangkan dict. Datanya terkumpul di satu tempat, mudah dibaca dan diubah, dan logikanya tinggal satu pencarian.',
      ),

      references(
        {
          label: 'Data Structures: Dictionaries',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html#dictionaries',
          source: 'Python',
          note: 'Kunci immutable, get, del, dan urutan sisipan',
        },
        {
          label: 'Mapping Types — dict',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#mapping-types-dict',
          source: 'Python',
        },
        {
          label: 'dict.get',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#dict.get',
          source: 'Python',
        },
        {
          label: 'Glossary: hashable',
          href: 'https://docs.python.org/3.14/glossary.html#term-hashable',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'set',
    'Set',
    10,
    'Kumpulan tanpa duplikat, kenapa urutan set tidak bisa diandalkan, gabungan, irisan, dan selisih dua set, menambah dan membuang isi, set kosong, dan cara menghapus duplikat sambil menjaga urutan.',
    [
      p(
        'Bu Rina ingin tahu berapa pelanggan berbeda yang datang hari ini. Daftar kunjungan dari kasir berisi nama Rina dua kali karena ia datang pagi dan sore, Sari tiga kali, dan seterusnya. `len` dari list itu menghitung kunjungan, bukan orang. Ia juga ingin tahu siapa saja yang datang pagi dan sore sekaligus, dan siapa yang hanya datang pagi.',
      ),
      p(
        'Pertanyaan seperti ini, tentang keunikan dan tumpang tindih, dijawab dengan set. Tutorial resmi menyebut set sebagai kumpulan tanpa urutan yang tidak berisi duplikat, dengan kegunaan utama memeriksa keanggotaan dan menghapus duplikat. Sub-bab ini membahas set, termasuk satu sifatnya yang sering membuat pemula bingung, yaitu urutannya yang tidak bisa diandalkan.',
      ),

      terms(
        {
          term: 'set',
          meaning:
            'Kumpulan nilai tanpa duplikat, ditulis di dalam kurung kurawal tanpa titik dua, misalnya `{"KP-01", "TH-01"}`, atau dibuat dengan `set()`. Menambahkan nilai yang sudah ada tidak mengubah apa pun. Isinya harus hashable seperti kunci dict.',
        },
        {
          term: 'unordered (tanpa urutan)',
          meaning:
            'Set tidak menyimpan urutan isinya, sehingga tidak bisa diakses dengan indeks seperti `kode[0]`. Untuk set berisi teks, urutan tampilnya bahkan bisa berbeda setiap kali program dijalankan, seperti dibuktikan di bagian 2.',
        },
        {
          term: 'union (`|`)',
          meaning:
            'Gabungan, semua isi yang ada di salah satu atau kedua set. Member Bogor gabung member Bandung berarti semua member dari kedua cabang, dan orang yang terdaftar di keduanya hanya dihitung sekali.',
        },
        {
          term: 'intersection (`&`)',
          meaning:
            'Irisan, isi yang ada di kedua set sekaligus. Member Bogor iris member Bandung berarti orang yang terdaftar di kedua cabang.',
        },
        {
          term: 'difference (`-`)',
          meaning:
            'Selisih, isi yang ada di set pertama tetapi tidak di set kedua. Urutannya penting, karena Bogor dikurangi Bandung berbeda dari Bandung dikurangi Bogor.',
        },
        {
          term: 'symmetric difference (`^`)',
          meaning:
            'Isi yang ada di salah satu set saja, tidak di keduanya. Kebalikan dari irisan di dalam gabungan. Di sini tanda `^` bukan pangkat, sama seperti peringatan di sub-bab 2.2.',
        },
        {
          term: '`PYTHONHASHSEED`',
          meaning:
            'Environment variable yang mengatur bilangan acak untuk hash teks. Dokumentasi command line menyebut bila tidak diatur, nilainya acak setiap kali Python dijalankan. Karena hash menentukan letak isi set di memori, urutan tampil set berisi teks ikut berubah.',
        },
      ),

      h2('1. Membuat set dan menghilangkan duplikat'),
      code(
        'python',
        `
        kode_terjual = {"KP-01", "TH-01", "KP-01", "MK-02", "TH-01"}
        print(len(kode_terjual))
        print(sorted(kode_terjual))
        print("MK-02" in kode_terjual)
        print({"Latte", "Americano"} == {"Americano", "Latte"})
        `,
        { filename: 'st_buat.py' },
      ),
      code(
        'text',
        `
        $ python3 st_buat.py
        3
        ['KP-01', 'MK-02', 'TH-01']
        True
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Lima kode ditulis, tetapi set hanya menyimpan tiga, karena KP-01 dan TH-01 yang berulang dibuang otomatis. Untuk ditampilkan, set diurutkan dulu dengan `sorted`, yang menghasilkan list, dan bagian 2 menjelaskan kenapa langkah ini penting. `in` pada set memeriksa keanggotaan seperti pada list. Baris terakhir memperlihatkan bahwa dua set dengan isi sama dianggap sama, walau ditulis dengan urutan berbeda.',
      ),

      h2('2. Set tidak menjanjikan urutan'),
      code('python', `print({"Latte", "Americano", "Kopi susu", "Croissant"})`, {
        filename: 'urutan_set.py',
      }),
      code(
        'text',
        `
        $ env PYTHONHASHSEED=1 python3 urutan_set.py
        {'Latte', 'Croissant', 'Kopi susu', 'Americano'}
        $ env PYTHONHASHSEED=2 python3 urutan_set.py
        {'Croissant', 'Americano', 'Kopi susu', 'Latte'}
        $ env PYTHONHASHSEED=3 python3 urutan_set.py
        {'Latte', 'Americano', 'Kopi susu', 'Croissant'}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File yang sama dijalankan tiga kali, dan urutan tampilnya tiga kali berbeda. Perintah `env PYTHONHASHSEED=1` di Linux dan macOS hanya mengatur satu environment variable untuk satu perintah, supaya percobaannya bisa diulang dengan hasil yang sama. Tanpa itu, dokumentasi command line menjelaskan nilainya diacak setiap kali Python dijalankan, sehingga urutan set berisi teks di komputermu bisa berbeda lagi dari ketiga baris ini.',
      ),
      p(
        'Jadi jangan pernah bergantung pada urutan set. Bila urutannya penting untuk ditampilkan, urutkan dengan `sorted` seperti di bagian 1, dan semua contoh set di jalur ini memakai cara itu. Bila urutan aslinya yang penting, pakai list, atau dict yang menjaga urutan sisipan seperti di bagian 5.',
      ),

      h2('3. Gabungan, irisan, dan selisih'),
      code(
        'python',
        `
        member_bogor = {"Rina", "Sari", "Joko", "Ayu"}
        member_bandung = {"Sari", "Ayu", "Budi"}
        print(sorted(member_bogor | member_bandung))
        print(sorted(member_bogor & member_bandung))
        print(sorted(member_bogor - member_bandung))
        print(sorted(member_bogor ^ member_bandung))
        `,
        { filename: 'st_ops.py' },
      ),
      code(
        'text',
        `
        $ python3 st_ops.py
        ['Ayu', 'Budi', 'Joko', 'Rina', 'Sari']
        ['Ayu', 'Sari']
        ['Joko', 'Rina']
        ['Budi', 'Joko', 'Rina']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bayangkan dua lingkaran yang saling menumpuk, satu untuk member Bogor dan satu untuk member Bandung. Gabungan adalah seluruh daerah kedua lingkaran, lima orang. Irisan adalah daerah tumpukan, Ayu dan Sari yang terdaftar di keduanya. Selisih Bogor dikurangi Bandung adalah bagian Bogor yang tidak tertumpuk, Joko dan Rina. Symmetric difference adalah kedua bagian yang tidak tertumpuk, Budi, Joko, dan Rina.',
      ),
      p(
        'Gambaran lingkaran ini punya batas. Lingkaran menyiratkan ada urutan atau letak, sedangkan set hanya peduli apakah sesuatu ada di dalamnya atau tidak. Dan operasi ini membandingkan nilai persis, sehingga Rina dan rina dihitung dua orang. Rapikan teksnya dulu dengan cara di sub-bab 2.3 sebelum membandingkan.',
      ),

      h2('4. Menambah dan membuang isi'),
      code(
        'python',
        `
        kode = {"KP-01"}
        kode.add("TH-01")
        kode.add("KP-01")
        kode.discard("XX-99")
        print(sorted(kode))
        kode.remove("XX-99")
        `,
        { filename: 'st_ubah.py' },
      ),
      code(
        'text',
        `
        $ python3 st_ubah.py
        ['KP-01', 'TH-01']
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/st_ubah.py", line 6, in <module>
            kode.remove("XX-99")
            ~~~~~~~~~~~^^^^^^^^^
        KeyError: 'XX-99'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`add` menambah satu isi, dan menambah KP-01 untuk kedua kalinya tidak mengubah apa pun. Untuk membuang ada dua method yang berbeda sikap. `discard` diam saja bila isinya tidak ada, sedangkan `remove` memunculkan `KeyError`. Pilih `remove` bila isi yang hilang adalah kesalahan yang perlu diketahui, dan `discard` bila memang tidak masalah.',
      ),

      h2('5. Set kosong dan menghapus duplikat dengan urutan'),
      code(
        'python',
        `
        print(type({}))
        print(type(set()))
        print(set())
        `,
        { filename: 'st_kosong.py' },
      ),
      code(
        'text',
        `
        $ python3 st_kosong.py
        <class 'dict'>
        <class 'set'>
        set()
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kurung kurawal kosong adalah dict kosong, bukan set kosong. Tutorial resmi menegaskan set kosong harus dibuat dengan `set()`, dan Python sendiri menampilkannya sebagai `set()`, bukan `{}`.',
      ),
      code(
        'python',
        `
        pesanan = ["Latte", "Kopi susu", "Latte", "Croissant", "Kopi susu"]
        print(len(set(pesanan)))
        print(list(dict.fromkeys(pesanan)))
        `,
        { filename: 'st_dedupe.py' },
      ),
      code(
        'text',
        `
        $ python3 st_dedupe.py
        3
        ['Latte', 'Kopi susu', 'Croissant']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`set(pesanan)` cepat menjawab ada berapa menu berbeda, yaitu tiga. Tetapi bila daftar unik itu harus tetap berurutan sesuai pesanan pertama, set tidak bisa diandalkan. `dict.fromkeys(pesanan)` membuat dict dengan setiap menu sebagai kunci, dan karena kunci dict unik dan menjaga urutan sisipan, hasilnya daftar tanpa duplikat yang urutannya tetap, Latte, Kopi susu, lalu Croissant.',
      ),

      h2('Coba sendiri'),
      p(
        'Cabang Bogor menjual Kopi susu, Latte, Croissant, dan Teh tarik. Cabang Depok menjual Kopi susu, Teh tarik, dan Roti bakar. Menu apa yang hanya ada di Bogor, dan menu apa yang ada di kedua cabang? Tebak sebelum menjalankan.',
      ),
      code(
        'python',
        `
        menu_bogor = {"Kopi susu", "Latte", "Croissant", "Teh tarik"}
        menu_depok = {"Kopi susu", "Teh tarik", "Roti bakar"}
        print(sorted(menu_bogor - menu_depok))
        print(sorted(menu_bogor & menu_depok))
        `,
        { filename: 'st_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 st_coba.py
        ['Croissant', 'Latte']
        ['Kopi susu', 'Teh tarik']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Croissant dan Latte hanya ada di Bogor, sedangkan Kopi susu dan Teh tarik ada di keduanya. Roti bakar tidak muncul di kedua jawaban, karena ia hanya ada di Depok. Untuk menemukannya, kamu butuh `menu_depok - menu_bogor`.',
      ),

      h2('Rangkuman'),
      ul(
        'Set menyimpan nilai tanpa duplikat, dibuat dengan kurung kurawal tanpa titik dua atau dengan `set()`.',
        'Urutan set tidak dijanjikan, dan untuk teks bisa berubah setiap kali program dijalankan. Tampilkan dengan `sorted`.',
        '`|` gabungan, `&` irisan, `-` selisih, dan `^` symmetric difference.',
        '`add` menambah, `discard` membuang tanpa error, dan `remove` membuang dengan `KeyError` bila isinya tidak ada.',
        '`{}` adalah dict kosong. Untuk menghapus duplikat sambil menjaga urutan, pakai `list(dict.fromkeys(daftar))`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke pertanyaan Bu Rina di awal. Dimas punya dua list kunjungan, pagi dan sore, yang berisi nama berulang.',
      ),
      code(
        'python',
        `
        pagi = ["Rina", "Sari", "Joko", "Rina", "Ayu"]
        sore = ["Sari", "Budi", "Ayu", "Sari"]
        print("Pelanggan unik hari ini:", len(set(pagi) | set(sore)))
        print("Datang pagi dan sore:", sorted(set(pagi) & set(sore)))
        print("Hanya pagi:", sorted(set(pagi) - set(sore)))
        `,
        { filename: 'st_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 st_studi.py
        Pelanggan unik hari ini: 5
        Datang pagi dan sore: ['Ayu', 'Sari']
        Hanya pagi: ['Joko', 'Rina']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Sembilan kunjungan berasal dari lima orang berbeda. Tiga pertanyaan Bu Rina dijawab tiga baris, masing-masing satu operasi set, tanpa perulangan dan tanpa `if`. Mengubah list menjadi set dengan `set(pagi)` sekaligus membuang nama yang berulang di dalam satu sesi, seperti Rina yang tercatat dua kali di pagi hari.',
      ),
      p(
        'Dimas mencatat batas jawaban ini. Set menjawab siapa, bukan berapa kali. Untuk tahu Sari datang tiga kali, ia butuh pola menghitung dengan dict dari sub-bab 4.3. Memilih wadah yang tepat untuk pertanyaan yang tepat adalah separuh pekerjaan, dan bab ini memberi empat pilihan, list untuk urutan, tuple untuk catatan, dict untuk pencarian, dan set untuk keunikan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        kode = {"KP-01", "TH-01"}
        print(kode[0])
        `,
        { filename: 'st_index.py' },
      ),
      code(
        'text',
        `
        $ python3 st_index.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/st_index.py", line 2, in <module>
            print(kode[0])
                  ~~~~^^^
        TypeError: 'set' object is not subscriptable
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Subscriptable berarti bisa diakses dengan kurung siku, seperti list dan dict. Set tidak, karena ia tidak punya posisi pertama. Bila butuh isi tertentu, ubah dulu menjadi list yang terurut, `sorted(kode)[0]`, atau periksa keanggotaan dengan `in`.',
      ),
      code('python', `kode = {["KP-01"]}`, { filename: 'st_list.py' }),
      code(
        'text',
        `
        $ python3 st_list.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/st_list.py", line 1, in <module>
            kode = {["KP-01"]}
                   ^^^^^^^^^^^
        TypeError: cannot use 'list' as a set element (unhashable type: 'list')
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Isi set punya syarat yang sama dengan kunci dict, harus hashable. Python 3.14 memberi pesan yang serupa dengan kasus dict di sub-bab 4.3, hanya kini menyebut set element. Pakai tuple bila isinya memang berupa pasangan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: 'set' object is not subscriptable`",
            'Set diakses dengan indeks',
            'Pakai `in`, atau `sorted(set)[0]` bila memang butuh posisi',
          ],
          [
            "`TypeError: cannot use 'list' as a set element (unhashable type: 'list')`",
            'List dimasukkan ke set',
            'Ubah menjadi tuple',
          ],
          [
            "`KeyError: 'XX-99'` dari `remove`",
            'Isi yang dibuang tidak ada di set',
            'Pakai `discard`, atau periksa dengan `in`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membuat set kosong dengan `{}`',
            'Set ditulis dengan kurung kurawal',
            '`{}` adalah dict kosong, dan `add` akan gagal dengan `AttributeError`',
          ],
          [
            'Menampilkan set langsung dan menganggap urutannya tetap',
            'Hasilnya sama setiap kali dicoba sekali',
            'Untuk teks, urutan bisa berbeda di setiap jalan program dan di komputer lain',
          ],
          [
            'Menghapus duplikat dengan `list(set(daftar))` lalu mengandalkan urutannya',
            'Duplikatnya memang hilang',
            'Urutan asli ikut hilang. Pakai `list(dict.fromkeys(daftar))`',
          ],
          [
            'Memakai set untuk menghitung berapa kali sesuatu muncul',
            'Set berurusan dengan keunikan',
            'Set membuang informasi jumlah. Pakai pola menghitung dengan dict',
          ],
        ],
      ),
      p(
        'Baris kedua tabel menjebak justru karena ia sering tampak benar. Kamu menjalankan program sekali, urutan setnya kebetulan cocok, dan kamu menulis program yang bergantung pada urutan itu. Besok, atau di komputer Bu Rina, urutannya berbeda, dan programnya rusak tanpa ada kode yang diubah. Bug yang hanya muncul kadang-kadang adalah yang paling sulit dicari. Bagian 2 sengaja memperlihatkan tiga urutan berbeda supaya kamu tidak pernah mengandalkannya.',
      ),
      callout(
        'tip',
        'Set untuk pertanyaan ya atau tidak',
        'Bila pertanyaanmu berbentuk apakah ini ada, siapa yang ada di keduanya, atau ada berapa yang berbeda, set biasanya jawaban paling ringkas. Bila pertanyaanmu menyangkut urutan atau jumlah kemunculan, set membuang informasi yang kamu butuhkan.',
      ),

      references(
        {
          label: 'Data Structures: Sets',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html#sets',
          source: 'Python',
          note: 'Tanpa urutan, tanpa duplikat, dan set kosong dengan set()',
        },
        {
          label: 'Set Types — set, frozenset',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#set-types-set-frozenset',
          source: 'Python',
        },
        {
          label: 'Command line and environment: PYTHONHASHSEED',
          href: 'https://docs.python.org/3.14/using/cmdline.html#envvar-PYTHONHASHSEED',
          source: 'Python',
          note: 'Hash teks diacak setiap kali Python dijalankan',
        },
      ),
    ],
  ),
  written(
    'comprehension',
    'Comprehension',
    11,
    'Membuat list baru dari list lain dalam satu baris, menyaring dengan if, memilih nilai dengan conditional expression, dict dan set comprehension, comprehension bersarang, generator expression untuk sum, dan kapan perulangan biasa lebih baik.',
    [
      p(
        'Untuk promo pembukaan, Dimas perlu daftar harga baru yang semuanya dipotong 10 persen. Dengan alat dari Bab 3, ia menulis empat baris, list kosong, perulangan, hitungan, lalu `append`. Pola yang sama ia tulis lagi untuk daftar menu yang harganya minimal 18.000, lalu lagi untuk daftar nama yang ditulis dengan huruf besar. Polanya selalu sama, buat list baru dari list lain, dan selalu empat baris.',
      ),
      p(
        'Python punya bentuk ringkas untuk pola itu, yaitu comprehension. Tutorial resmi menyebut list comprehension sebagai cara ringkas membuat list, misalnya list baru yang setiap isinya hasil operasi pada isi list lain, atau list berisi isi yang memenuhi syarat tertentu. Sub-bab ini membahas bentuknya untuk list, dict, dan set, serta batas kapan bentuk ringkas ini justru membuat kode sulit dibaca.',
      ),

      terms(
        {
          term: 'comprehension',
          meaning:
            'Bentuk satu baris untuk membuat list, dict, atau set baru dari deretan lain, dibaca "kom-pre-hen-syen". Bentuk dasarnya `[ekspresi for nama in deretan]`.',
        },
        {
          term: 'list comprehension',
          meaning:
            'Comprehension di dalam kurung siku yang menghasilkan list. `[harga * 2 for harga in hargas]` menghasilkan list berisi setiap harga dikali dua. Tutorial resmi menyebutnya lebih ringkas dan lebih mudah dibaca daripada perulangan dengan `append`.',
        },
        {
          term: '`if` di akhir (penyaring)',
          meaning:
            'Bagian `if syarat` di akhir comprehension yang hanya mengambil isi yang memenuhi syarat. `[h for h in hargas if h >= 18000]` membuang harga di bawah 18.000. Tanpa `else`, karena tugasnya menyaring, bukan memilih.',
        },
        {
          term: 'dict comprehension dan set comprehension',
          meaning:
            'Comprehension di dalam kurung kurawal. Dengan titik dua, `{kode: harga for ...}`, hasilnya dict. Tanpa titik dua, `{kode[:2] for ...}`, hasilnya set. Aturan penyaringnya sama dengan list comprehension.',
        },
        {
          term: 'generator expression',
          meaning:
            'Bentuk seperti list comprehension tetapi dengan kurung biasa, yang menghasilkan nilai satu per satu tanpa membuat list utuh. Tutorial resmi menyebutnya cocok bila hasilnya langsung dipakai fungsi lain, misalnya `sum(h for h in hargas)`. Kategori Python Mahir membahas generator tuntas.',
        },
        {
          term: 'side effect (efek samping)',
          meaning:
            'Sesuatu yang dikerjakan sebuah ekspresi selain menghasilkan nilai, misalnya mencetak ke layar dengan `print`. Comprehension dibuat untuk menghasilkan nilai, bukan untuk efek samping, dan bagian kesalahan umum memperlihatkan kenapa.',
        },
      ),

      h2('1. Dari perulangan ke satu baris'),
      code(
        'python',
        `
        hargas = [18000, 15000, 22000, 12000]
        promo = []
        for harga in hargas:
            promo.append(harga * 90 // 100)
        print(promo)
        print([harga * 90 // 100 for harga in hargas])
        `,
        { filename: 'c_loop.py' },
      ),
      code(
        'text',
        `
        $ python3 c_loop.py
        [16200, 13500, 19800, 10800]
        [16200, 13500, 19800, 10800]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kedua cara menghasilkan list yang sama. Baca comprehension dari tengah. `for harga in hargas` mengulang setiap harga, lalu `harga * 90 // 100` di depannya adalah apa yang dimasukkan ke list baru untuk setiap harga itu. Kurung siku di luarnya berarti hasilnya list. Empat baris menjadi satu, dan maksudnya terbaca dalam satu kalimat, harga promo untuk setiap harga.',
      ),

      h2('2. Menyaring dengan if'),
      code(
        'python',
        `
        hargas = [18000, 15000, 22000, 12000]
        print([harga * 2 for harga in hargas])
        print([harga for harga in hargas if harga >= 18000])
        `,
        { filename: 'c_list.py' },
      ),
      code(
        'text',
        `
        $ python3 c_list.py
        [36000, 30000, 44000, 24000]
        [18000, 22000]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bagian `if harga >= 18000` di akhir menyaring. Hanya harga yang memenuhi syarat yang masuk ke list baru, sehingga empat harga menjadi dua. Tutorial resmi menyebut comprehension boleh diikuti nol atau lebih bagian `for` dan `if`. Ekspresi di depan boleh tetap nama itu sendiri, `harga`, bila yang diinginkan hanya penyaringan.',
      ),

      h2('3. Memilih nilai untuk setiap isi'),
      code(
        'python',
        `
        hargas = [18000, 15000, 22000, 12000]
        print(["mahal" if harga >= 20000 else "biasa" for harga in hargas])
        `,
        { filename: 'c_ifelse.py' },
      ),
      code(
        'text',
        `
        $ python3 c_ifelse.py
        ['biasa', 'biasa', 'mahal', 'biasa']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini berbeda dari bagian 2 dan sering tertukar. Di sini `if` dan `else` berada di depan `for`, sebagai conditional expression dari sub-bab 3.1, sehingga setiap harga tetap menghasilkan satu isi, hanya isinya dipilih di antara dua kemungkinan. Hasilnya tetap empat isi. Aturannya mudah diingat. `if` di akhir tanpa `else` membuang isi, sedangkan `if` dengan `else` di depan memilih isi.',
      ),

      h2('4. Dict dan set comprehension'),
      code(
        'python',
        `
        HARGA = {"KP-01": 18000, "KP-02": 15000, "KP-03": 22000}
        promo = {kode: harga * 90 // 100 for kode, harga in HARGA.items()}
        print(promo)
        print({kode: harga for kode, harga in HARGA.items() if harga < 20000})
        `,
        { filename: 'c_dict.py' },
      ),
      code(
        'text',
        `
        $ python3 c_dict.py
        {'KP-01': 16200, 'KP-02': 13500, 'KP-03': 19800}
        {'KP-01': 18000, 'KP-02': 15000}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dengan kurung kurawal dan titik dua, hasilnya dict. `items()` dari sub-bab 4.3 memberi pasangan yang dibongkar menjadi `kode` dan `harga`, lalu `kode: harga * 90 // 100` menentukan pasangan baru. Baris kedua menyaring, hanya menu di bawah 20.000 yang dipertahankan.',
      ),
      code(
        'python',
        `
        kodes = ["KP-01", "TH-01", "KP-03", "MK-02", "TH-02"]
        print(sorted({kode[:2] for kode in kodes}))
        `,
        { filename: 'c_set.py' },
      ),
      code(
        'text',
        `
        $ python3 c_set.py
        ['KP', 'MK', 'TH']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanpa titik dua, kurung kurawal menghasilkan set. Setiap kode dipotong dua huruf pertamanya, dan karena hasilnya set, KP dan TH yang muncul dua kali hanya disimpan sekali. Sesuai pelajaran sub-bab 4.4, hasilnya ditampilkan lewat `sorted`.',
      ),

      h2('5. Comprehension bersarang'),
      code(
        'python',
        `
        meja = [["Kopi susu", "Latte"], ["Croissant"], ["Latte", "Teh tarik"]]
        print([item for daftar in meja for item in daftar])
        `,
        { filename: 'c_flatten.py' },
      ),
      code(
        'text',
        `
        $ python3 c_flatten.py
        ['Kopi susu', 'Latte', 'Croissant', 'Latte', 'Teh tarik']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tiga list pesanan meja diratakan menjadi satu list. Urutan kedua `for` sama dengan urutan perulangan bersarang biasa. `for daftar in meja` di luar, lalu `for item in daftar` di dalam. Bila urutan ini terasa membingungkan, itu tanda yang wajar, dan perulangan bersarang biasa dengan `append` sama sahnya.',
      ),

      h2('6. Generator expression untuk sum'),
      code(
        'python',
        `
        hargas = [18000, 15000, 22000, 12000]
        print(sum(harga for harga in hargas if harga >= 18000))
        `,
        { filename: 'c_gen.py' },
      ),
      code(
        'text',
        `
        $ python3 c_gen.py
        40000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanpa kurung siku, bentuk di dalam `sum` adalah generator expression. Ia memberi harga satu per satu langsung ke `sum`, tanpa membuat list perantara. Tutorial resmi menyebut bentuk ini cocok saat hasilnya langsung dipakai fungsi lain, dan lebih hemat memori. Untuk empat harga perbedaannya tidak terasa, tetapi kebiasaan ini berguna untuk data yang sangat besar.',
      ),

      h2('Coba sendiri'),
      p(
        'Dari daftar empat menu, buat list berisi nama menu yang mengandung spasi, ditulis dengan huruf besar. Lalu buat dict yang memetakan setiap menu ke panjang namanya. Tebak kedua hasilnya.',
      ),
      code(
        'python',
        `
        menus = ["Kopi susu", "Latte", "Teh tarik", "Croissant"]
        print([menu.upper() for menu in menus if " " in menu])
        print({menu: len(menu) for menu in menus})
        `,
        { filename: 'c_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 c_coba.py
        ['KOPI SUSU', 'TEH TARIK']
        {'Kopi susu': 9, 'Latte': 5, 'Teh tarik': 9, 'Croissant': 9}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Hanya Kopi susu dan Teh tarik yang mengandung spasi. Di dict, Kopi susu, Teh tarik, dan Croissant sama-sama sembilan karakter, karena spasi ikut dihitung oleh `len`.',
      ),

      h2('Rangkuman'),
      ul(
        '`[ekspresi for nama in deretan]` membuat list baru dari deretan lain dalam satu baris.',
        '`if syarat` di akhir menyaring isi, sedangkan `a if syarat else b` di depan memilih nilai untuk setiap isi.',
        'Kurung kurawal dengan titik dua menghasilkan dict, tanpa titik dua menghasilkan set.',
        'Beberapa `for` dalam satu comprehension mengikuti urutan perulangan bersarang biasa.',
        'Generator expression di dalam fungsi seperti `sum` tidak membuat list perantara. Comprehension untuk menghasilkan nilai, bukan untuk efek samping.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina punya data transaksi sebagai list berisi dict, setiap dict mencatat cabang, total, dan status member. Ia ingin daftar total transaksi member yang minimal 50.000, jumlahnya, dan cabang mana saja yang tercatat.',
      ),
      code(
        'python',
        `
        transaksi = [
            {"cabang": "Bogor", "total": 54000, "member": True},
            {"cabang": "Bandung", "total": 125000, "member": False},
            {"cabang": "Bogor", "total": 210000, "member": True},
            {"cabang": "Depok", "total": 38000, "member": True},
        ]
        besar_member = [t["total"] for t in transaksi if t["member"] and t["total"] >= 50000]
        print(besar_member)
        print(sum(besar_member))
        per_cabang = {t["cabang"] for t in transaksi}
        print(sorted(per_cabang))
        `,
        { filename: 'c_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 c_studi.py
        [54000, 210000]
        264000
        ['Bandung', 'Bogor', 'Depok']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'List berisi dict adalah bentuk data yang akan sering kamu temui, termasuk saat membaca file JSON di kategori Python Menengah. Comprehension pertama menyaring dengan dua syarat yang digabung `and` dari sub-bab 2.5, lalu mengambil totalnya saja. Transaksi Bandung tidak masuk karena bukan member, dan transaksi Depok tidak masuk karena di bawah 50.000. Set comprehension mengumpulkan nama cabang tanpa duplikat.',
      ),
      p(
        'Dimas sempat ingin menambahkan syarat ketiga dan perhitungan diskon ke dalam baris yang sama, lalu mengurungkannya. Comprehension yang memuat tiga syarat dan hitungan bertingkat lebih lama dibaca daripada perulangan biasa yang setiap langkahnya punya baris sendiri. Zen of Python berkata readability counts, dan untuk comprehension artinya sederhana. Bila tidak bisa dibaca dalam satu tarikan napas, tulis sebagai perulangan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        hargas = [18000, 22000]
        print([h for h in hargas if h >= 20000 else 0])
        `,
        { filename: 'c_salah.py' },
      ),
      code(
        'text',
        `
        $ python3 c_salah.py
          File "/home/dimas/belajar-python/c_salah.py", line 2
            print([h for h in hargas if h >= 20000 else 0])
                                                   ^^^^
        SyntaxError: invalid syntax
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Penyaring di akhir tidak boleh punya `else`. Bila maksudnya memilih antara dua nilai untuk setiap isi, pindahkan `if` dan `else` ke depan, `[h if h >= 20000 else 0 for h in hargas]`, seperti bagian 3. Bila maksudnya membuang isi, hapus `else 0`.',
      ),
      code(
        'python',
        `
        hargas = [18000, 15000]
        mahal = [h for h in hargas if h > 16000]
        print(mahal)
        print(h)
        `,
        { filename: 'c_bocor.py' },
      ),
      code(
        'text',
        `
        $ python3 c_bocor.py
        [18000]
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/c_bocor.py", line 4, in <module>
            print(h)
                  ^
        NameError: name 'h' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Berbeda dengan perulangan `for` biasa di sub-bab 3.3, nama yang dipakai di dalam comprehension tidak tersisa setelahnya. Tutorial resmi menyebut perulangan biasa membuat atau menimpa nama itu, sedangkan comprehension menghasilkan list yang sama tanpa efek samping tersebut. Ini justru melindungi, karena nama `h` di luar tidak tertimpa diam-diam.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`SyntaxError: invalid syntax` pada `if ... else` di akhir',
            'Penyaring diberi `else`',
            'Pindahkan `if ... else` ke depan `for`, atau hapus `else`',
          ],
          [
            "`NameError: name 'h' is not defined` setelah comprehension",
            'Nama di dalam comprehension tidak tersisa di luar',
            'Pakai hasil comprehension-nya, bukan namanya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai comprehension hanya untuk mencetak, `[print(m) for m in menus]`',
            'Lebih pendek dari perulangan',
            'List berisi `None` ikut dibuat dan dibuang, dan maksud kodenya jadi kabur',
          ],
          [
            'Menulis comprehension dengan banyak syarat dan `for` bertingkat',
            'Semuanya muat di satu baris',
            'Kode yang ringkas belum tentu mudah dibaca, dan kesalahan di dalamnya sulit dicari',
          ],
          [
            'Menukar posisi penyaring dan pemilih nilai',
            'Keduanya memakai kata `if`',
            'Penyaring membuang isi, pemilih tidak, dan `else` di akhir ditolak',
          ],
          [
            'Memakai kurung kurawal tanpa titik dua dan berharap dict',
            'Dict juga memakai kurung kurawal',
            'Hasilnya set, bukan dict',
          ],
        ],
      ),
      code(
        'python',
        `
        hasil = [print(menu) for menu in ["Latte", "Teh tarik"]]
        print(hasil)
        `,
        { filename: 'c_efek.py' },
      ),
      code(
        'text',
        `
        $ python3 c_efek.py
        Latte
        Teh tarik
        [None, None]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama tabel terlihat cerdas, tetapi keluaran ini memperlihatkan apa yang sebenarnya terjadi. `print` dijalankan untuk setiap menu, lalu nilai kembaliannya, `None` dari sub-bab 2.5, dikumpulkan menjadi list yang tidak dipakai siapa pun. Comprehension menjanjikan pembaca bahwa sebuah list baru sedang dibuat. Bila tujuannya mencetak atau mengubah sesuatu, perulangan `for` biasa menyampaikan maksud itu dengan jujur.',
      ),
      callout(
        'tip',
        'Uji satu tarikan napas',
        'Bacakan comprehension-mu dalam satu kalimat, misalnya harga promo untuk setiap harga yang minimal 18.000. Bila kalimatnya lancar, comprehension adalah pilihan yang baik. Bila kamu harus berhenti untuk mengurai di tengah kalimat, tulis sebagai perulangan biasa.',
      ),

      references(
        {
          label: 'Data Structures: List Comprehensions',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html#list-comprehensions',
          source: 'Python',
          note: 'Bentuk dasar, penyaring, dan nama yang tidak tersisa',
        },
        {
          label: 'Data Structures: Nested List Comprehensions',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html#nested-list-comprehensions',
          source: 'Python',
        },
        {
          label: 'Classes: Generator Expressions',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#generator-expressions',
          source: 'Python',
        },
        {
          label: 'Expressions: Displays for lists, sets and dictionaries',
          href: 'https://docs.python.org/3.14/reference/expressions.html#displays-for-lists-sets-and-dictionaries',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'referensi-dan-salinan',
    'Referensi, Mutabilitas, dan Salinan',
    12,
    'Dua nama yang menunjuk satu list yang sama, cara membuat salinan, beda shallow copy dan deep copy, jebakan perkalian list, kenapa angka dan teks aman, dan bahaya mengubah wadah sambil mengulangnya.',
    [
      p(
        'Dimas membuat list pesanan meja 1, lalu menulis `pesanan_meja_2 = pesanan_meja_1` karena pesanan kedua meja kebetulan sama. Ia menambahkan Croissant ke meja 2. Saat struk meja 1 dicetak, Croissant ikut muncul di sana, padahal meja 1 tidak pernah memesannya. Tidak ada error, tidak ada peringatan, dan Dimas yakin ia hanya mengubah meja 2.',
      ),
      p(
        'Peristiwa ini bukan bug Python, melainkan cara kerja nama yang sudah disinggung di sub-bab 2.1, nama menunjuk ke objek. Tutorial resmi menyebut beberapa nama boleh menunjuk objek yang sama, dan bahwa hal ini bisa diabaikan untuk angka, teks, dan tuple, tetapi berakibat mengejutkan untuk list dan dict. Sub-bab ini membahas akibat itu sampai tuntas, karena di sinilah sumber sebagian besar bug struktur data.',
      ),

      terms(
        {
          term: 'reference (referensi)',
          meaning:
            'Hubungan antara sebuah nama dan objek yang ditunjuknya. `pesanan_a = ["Latte"]` membuat nama `pesanan_a` merujuk ke sebuah list. Dokumentasi modul `copy` menegaskan bahwa pernyataan assignment tidak pernah menyalin objek, melainkan hanya membuat hubungan seperti ini.',
        },
        {
          term: 'aliasing',
          meaning:
            'Keadaan ketika dua nama atau lebih menunjuk objek yang sama, dibaca "a-li-a-sing". Tutorial resmi memakai istilah ini. Setelah `b = a`, `a` dan `b` adalah dua nama untuk satu list, bukan dua list.',
        },
        {
          term: '`is` lawan `==`',
          meaning:
            '`==` menjawab apakah dua nilai sama isinya, sedangkan `is` menjawab apakah dua nama menunjuk objek yang sama persis. Dua list berisi sama bisa `==` benar tetapi `is` salah, karena keduanya objek terpisah.',
        },
        {
          term: 'shallow copy (salinan dangkal)',
          meaning:
            'Salinan wadah luarnya saja. Dokumentasi `copy` menjelaskan shallow copy membuat wadah baru lalu mengisinya dengan rujukan ke objek yang sama dengan aslinya. `list.copy()`, `list(a)`, dan `a[:]` semuanya shallow copy.',
        },
        {
          term: 'deep copy (salinan dalam)',
          meaning:
            'Salinan wadah beserta seluruh isinya sampai ke dalam. Dokumentasi `copy` menyebut deep copy membuat wadah baru lalu mengisinya dengan salinan dari objek aslinya secara berulang. Dibuat dengan `copy.deepcopy(a)` dari modul `copy`.',
        },
        {
          term: '`RuntimeError`',
          meaning:
            'Exception untuk kesalahan yang terdeteksi saat program berjalan dan tidak masuk jenis lain. Di sub-bab ini muncul dengan pesan `dictionary changed size during iteration`, yaitu dict yang dihapus isinya di tengah perulangan dict itu sendiri.',
        },
      ),

      h2('1. Dua nama, satu list'),
      code(
        'python',
        `
        pesanan_a = ["Kopi susu", "Latte"]
        pesanan_b = pesanan_a
        pesanan_b.append("Croissant")
        print(pesanan_a)
        print(pesanan_a is pesanan_b)
        `,
        { filename: 'r_alias.py' },
      ),
      code(
        'text',
        `
        $ python3 r_alias.py
        ['Kopi susu', 'Latte', 'Croissant']
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris kedua tidak membuat list baru. Ia hanya menempelkan nama kedua, `pesanan_b`, ke list yang sama dengan `pesanan_a`. Ingat perumpamaan label dan gelas di sub-bab 2.1. Ada satu gelas dengan dua label. Saat isinya ditambah lewat label `pesanan_b`, isi gelas itu berubah, dan siapa pun yang melihat lewat label `pesanan_a` melihat perubahan yang sama. `is` membuktikannya, keduanya objek yang sama persis.',
      ),
      p(
        'Perumpamaan label ini kini bertemu batasnya yang dulu dijanjikan. Untuk angka dan teks, yang tidak bisa diubah isinya, dua label pada satu gelas tidak pernah menimbulkan kejutan, karena isi gelas itu memang tidak bisa berubah. Kejutan hanya terjadi pada objek mutable seperti list dan dict, yang isinya bisa diubah di tempat.',
      ),

      h2('2. Membuat salinan'),
      code(
        'python',
        `
        asli = ["Kopi susu", "Latte"]
        salinan = asli.copy()
        salinan.append("Croissant")
        print(asli)
        print(salinan)
        print(asli == ["Kopi susu", "Latte"], asli is salinan)
        `,
        { filename: 'r_copy.py' },
      ),
      code(
        'text',
        `
        $ python3 r_copy.py
        ['Kopi susu', 'Latte']
        ['Kopi susu', 'Latte', 'Croissant']
        True False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`asli.copy()` membuat list baru yang isinya sama. Sekarang ada dua gelas, dan menambah isi salah satunya tidak menyentuh yang lain. Baris terakhir memperlihatkan beda `==` dan `is`. `asli` bernilai sama dengan list `["Kopi susu", "Latte"]` yang ditulis ulang, tetapi `asli is salinan` salah karena keduanya objek berbeda. `list(asli)` dan `asli[:]` dari sub-bab 4.1 juga membuat salinan dengan cara yang sama.',
      ),

      h2('3. Shallow copy dan deep copy'),
      code(
        'python',
        `
        import copy
        pesanan = [["Latte", 1], ["Croissant", 2]]
        dangkal = pesanan.copy()
        dangkal[0][1] = 5
        print(pesanan)
        pesanan = [["Latte", 1], ["Croissant", 2]]
        dalam = copy.deepcopy(pesanan)
        dalam[0][1] = 5
        print(pesanan)
        print(dalam)
        `,
        { filename: 'r_dangkal.py' },
      ),
      code(
        'text',
        `
        $ python3 r_dangkal.py
        [['Latte', 5], ['Croissant', 2]]
        [['Latte', 1], ['Croissant', 2]]
        [['Latte', 5], ['Croissant', 2]]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Hasil pertama mengejutkan. Jumlah Latte di `dangkal` diubah menjadi 5, dan `pesanan` ikut berubah, padahal `dangkal` adalah salinan. Dokumentasi modul `copy` menjelaskan sebabnya. Shallow copy membuat list luar yang baru, tetapi isinya tetap rujukan ke list-list kecil yang sama. Jadi ada dua list luar, tetapi hanya satu list kecil `["Latte", 1]`, ditunjuk dari keduanya.',
      ),
      p(
        '`copy.deepcopy` dari modul `copy` menyalin sampai ke dalam, membuat list luar baru beserta list-list kecil yang baru. Mengubah `dalam` tidak lagi menyentuh `pesanan`. Pakai shallow copy untuk list berisi angka atau teks, dan deep copy bila isinya adalah list atau dict lain yang mungkin diubah.',
      ),

      h2('4. Jebakan perkalian list'),
      code(
        'python',
        `
        meja = [[]] * 3
        meja[0].append("Latte")
        print(meja)
        meja = [[] for _ in range(3)]
        meja[0].append("Latte")
        print(meja)
        `,
        { filename: 'r_kali.py' },
      ),
      code(
        'text',
        `
        $ python3 r_kali.py
        [['Latte'], ['Latte'], ['Latte']]
        [['Latte'], [], []]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dimas ingin tiga list pesanan kosong untuk tiga meja. `[[]] * 3` terlihat benar, tetapi Latte yang ditambahkan ke meja pertama muncul di ketiga meja. Perkalian list tidak membuat tiga list kosong, melainkan mengulang rujukan ke satu list kosong yang sama sebanyak tiga kali. FAQ pemrograman Python punya satu bagian khusus untuk jebakan ini. Perbaikannya comprehension dari sub-bab 4.5, yang membuat list kosong baru di setiap putaran. `_` di sana adalah nama buangan dari sub-bab 4.2, karena nilai dari `range` tidak dipakai.',
      ),

      h2('5. Kenapa angka dan teks aman'),
      code(
        'python',
        `
        harga = 18000
        harga_lama = harga
        harga += 1000
        print(harga, harga_lama)
        menu = "Latte"
        menu_lama = menu
        menu += " dingin"
        print(menu, menu_lama)
        `,
        { filename: 'r_immutable.py' },
      ),
      code(
        'text',
        `
        $ python3 r_immutable.py
        19000 18000
        Latte dingin Latte
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Di sini `harga_lama` dan `menu_lama` tidak ikut berubah. Angka dan teks immutable, sehingga `harga += 1000` tidak mengubah objek 18000. Ia membuat objek baru, 19000, lalu memindahkan label `harga` ke objek baru itu. `harga_lama` tetap menempel di 18000. Inilah maksud tutorial resmi saat menyebut aliasing bisa diabaikan untuk tipe immutable seperti angka, teks, dan tuple. Bedanya dengan `append` pada list adalah `append` mengubah objek yang sama, sedangkan `+=` pada angka membuat objek baru.',
      ),

      h2('6. Mengubah list sambil mengulangnya'),
      code(
        'python',
        `
        hargas = [12000, 15000, 13000, 22000]
        for h in hargas:
            if h < 16000:
                hargas.remove(h)
        print(hargas)
        `,
        { filename: 'r_list_iter.py' },
      ),
      code(
        'text',
        `
        $ python3 r_list_iter.py
        [15000, 22000]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Maksudnya membuang semua harga di bawah 16.000, tetapi 15.000 masih tersisa, tanpa error. Penyebabnya, perulangan maju posisi demi posisi. Saat 12.000 di posisi 0 dibuang, semua isi bergeser ke kiri, sehingga 15.000 kini berada di posisi 0, sementara perulangan sudah melangkah ke posisi 1, tempat 13.000. 15.000 terlewat sama sekali. Tutorial resmi mengingatkan bahwa mengubah wadah sambil mengulang wadah yang sama itu rumit, dan menyarankan mengulang salinannya atau membuat wadah baru, misalnya `[h for h in hargas if h >= 16000]`.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak isi `b` dan `c` setelah program ini dijalankan. Ingat, `b` dibuat dengan assignment, sedangkan `c` dibuat dengan slicing.',
      ),
      code(
        'python',
        `
        a = [1, 2]
        b = a
        c = a[:]
        a.append(3)
        print(b)
        print(c)
        `,
        { filename: 'r_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 r_coba.py
        [1, 2, 3]
        [1, 2]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`b` adalah nama kedua untuk list yang sama dengan `a`, sehingga ikut berisi 3. `c` adalah list baru hasil slicing yang dibuat sebelum 3 ditambahkan, sehingga tetap berisi 1 dan 2.',
      ),

      h2('Rangkuman'),
      ul(
        'Assignment tidak pernah menyalin. `b = a` membuat dua nama untuk objek yang sama, dan `is` membuktikannya.',
        'Untuk list dan dict, perubahan lewat satu nama terlihat lewat semua nama yang menunjuk objek yang sama.',
        '`copy()`, `list(a)`, dan `a[:]` membuat shallow copy. `copy.deepcopy` menyalin sampai ke list atau dict di dalamnya.',
        '`[[]] * 3` mengulang satu list yang sama tiga kali. Pakai `[[] for _ in range(3)]`.',
        'Angka, teks, dan tuple aman karena immutable. Jangan membuang isi wadah di dalam perulangan wadah itu sendiri.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menyiapkan satu dict cetakan untuk catatan harian setiap cabang, lalu menyalinnya untuk Bogor dan Bandung. Ia memakai `copy()`, karena tahu assignment biasa tidak menyalin.',
      ),
      code(
        'python',
        `
        TEMPLATE = {"cabang": "", "pesanan": []}
        bogor = TEMPLATE.copy()
        bogor["cabang"] = "Bogor"
        bogor["pesanan"].append("Latte")
        bandung = TEMPLATE.copy()
        bandung["cabang"] = "Bandung"
        print(bandung)
        print(TEMPLATE)
        `,
        { filename: 'r_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 r_studi.py
        {'cabang': 'Bandung', 'pesanan': ['Latte']}
        {'cabang': '', 'pesanan': ['Latte']}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Nama cabangnya benar, karena `bogor["cabang"] = "Bogor"` mengganti nilai di dict luar milik `bogor` sendiri, dan dict luar itu memang baru. Tetapi pesanan Latte milik Bogor muncul di Bandung, bahkan di `TEMPLATE` sendiri. `copy()` pada dict juga shallow copy. Dict luarnya baru, tetapi nilai `"pesanan"` di ketiganya adalah satu list yang sama. `append` lewat `bogor` mengubah list itu, dan semua yang menunjuknya ikut berubah.',
      ),
      code(
        'python',
        `
        import copy
        TEMPLATE = {"cabang": "", "pesanan": []}
        bogor = copy.deepcopy(TEMPLATE)
        bogor["cabang"] = "Bogor"
        bogor["pesanan"].append("Latte")
        bandung = copy.deepcopy(TEMPLATE)
        bandung["cabang"] = "Bandung"
        print(bogor)
        print(bandung)
        print(TEMPLATE)
        `,
        { filename: 'r_studi_fix.py' },
      ),
      code(
        'text',
        `
        $ python3 r_studi_fix.py
        {'cabang': 'Bogor', 'pesanan': ['Latte']}
        {'cabang': 'Bandung', 'pesanan': []}
        {'cabang': '', 'pesanan': []}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dengan `copy.deepcopy`, setiap cabang mendapat list pesanannya sendiri, dan `TEMPLATE` tetap bersih. Bab 5 memperkenalkan cara yang lebih umum dipakai programmer, yaitu fungsi yang membuat dict baru setiap kali dipanggil, sehingga tidak ada cetakan bersama yang bisa tercemar sama sekali.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        stok = {"Kopi susu": 12, "Latte": 0, "Croissant": 0}
        for menu in stok:
            if stok[menu] == 0:
                del stok[menu]
        `,
        { filename: 'r_dict_iter.py' },
      ),
      code(
        'text',
        `
        $ python3 r_dict_iter.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/r_dict_iter.py", line 2, in <module>
            for menu in stok:
                        ^^^^
        RuntimeError: dictionary changed size during iteration
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dimas ingin membuang menu yang stoknya habis. Untuk dict, Python tidak diam seperti list di bagian 6, melainkan berhenti dengan `RuntimeError`, karena ukuran dict berubah di tengah perulangan. Perbaikannya mengulang salinan daftar kuncinya, sesuai saran tutorial.',
      ),
      code(
        'python',
        `
        stok = {"Kopi susu": 12, "Latte": 0, "Croissant": 0}
        for menu in list(stok):
            if stok[menu] == 0:
                del stok[menu]
        print(stok)
        `,
        { filename: 'r_dict_iter_ok.py' },
      ),
      code(
        'text',
        `
        $ python3 r_dict_iter_ok.py
        {'Kopi susu': 12}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`list(stok)` membuat list baru berisi kunci-kunci dict, dan perulangan berjalan di atas list itu, bukan di atas dict. Menghapus dari dict tidak lagi mengganggu perulangannya. Cara lain yang sama baiknya adalah dict comprehension, `{m: s for m, s in stok.items() if s > 0}`, yang membuat dict baru tanpa mengubah yang lama.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`RuntimeError: dictionary changed size during iteration`',
            'Dict ditambah atau dihapus isinya di dalam perulangan dict itu sendiri',
            'Ulang `list(d)`, atau buat dict baru dengan comprehension',
          ],
          [
            'Isi list terlewat saat dibuang di dalam perulangan, tanpa error',
            'Posisi bergeser setelah setiap penghapusan',
            'Buat list baru dengan comprehension, atau ulang salinannya',
          ],
          [
            'Perubahan di satu list muncul di list lain, tanpa error',
            'Dua nama menunjuk objek yang sama, atau shallow copy',
            'Pakai `copy()`, atau `copy.deepcopy` bila isinya wadah lain',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `b = a` untuk menyalin list',
            'Untuk angka, cara itu terasa seperti menyalin',
            'Tidak ada yang disalin, keduanya satu list',
          ],
          [
            'Memakai `copy()` untuk list berisi list atau dict',
            'Namanya copy',
            'Hanya wadah luar yang baru, isi di dalamnya tetap dipakai bersama',
          ],
          [
            'Membuat list berisi list kosong dengan `[[]] * 3`',
            '`"-" * 30` untuk teks bekerja dengan baik',
            'Ketiga isinya satu list yang sama',
          ],
          [
            'Membandingkan dua list dengan `is`',
            '`is` terbaca seperti sama dengan',
            '`is` menjawab apakah objeknya sama persis, bukan isinya. Pakai `==`',
          ],
        ],
      ),
      p(
        'Baris kedua tabel adalah alasan bug studi kasus Dimas lolos, karena ia sudah merasa berhati-hati. Kata copy memberi rasa aman yang palsu bila wadahnya berisi wadah lain. Sebelum menyalin, tanyakan apa yang ada di dalam wadah itu. Bila isinya angka atau teks saja, shallow copy cukup. Bila isinya list atau dict yang akan diubah, butuh deep copy, atau lebih baik lagi, wadah baru yang dibuat dari awal.',
      ),
      callout(
        'warning',
        'Bug referensi tidak pernah memunculkan error',
        'Semua masalah di sub-bab ini, kecuali `RuntimeError`, menghasilkan data yang salah tanpa satu pun pesan error. Program terlihat berjalan normal. Satu-satunya pertahanan adalah memahami kapan dua nama menunjuk objek yang sama, dan mencetak isi wadah sesudah mengubahnya, seperti yang dilakukan setiap contoh di sini.',
      ),

      references(
        {
          label: 'Classes: A Word About Names and Objects',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#a-word-about-names-and-objects',
          source: 'Python',
          note: 'Aliasing, aman untuk tipe immutable dan mengejutkan untuk list dan dict',
        },
        {
          label: 'copy — Shallow and deep copy operations',
          href: 'https://docs.python.org/3.14/library/copy.html',
          source: 'Python',
          note: 'Assignment tidak menyalin, dan beda shallow copy dengan deep copy',
        },
        {
          label: 'Programming FAQ: How do I create a multidimensional list?',
          href: 'https://docs.python.org/3.14/faq/programming.html#how-do-i-create-a-multidimensional-list',
          source: 'Python',
        },
        {
          label: 'More Control Flow Tools: for Statements',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#for-statements',
          source: 'Python',
          note: 'Saran mengulang salinan saat mengubah wadah yang sama',
        },
      ),
    ],
  ),
];
