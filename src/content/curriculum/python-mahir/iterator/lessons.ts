import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Mahir — Chapter 1, four lessons.
 *
 * The iteration protocol underneath every for loop, generators as the short way to write an
 * iterator, itertools for the common shapes of a data stream, and a practice lesson that rewrites
 * the daily report as a lazy pipeline and measures the memory it saves.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python.
 */
export const lessons: LessonDraft[] = [
  written(
    'iterable-dan-iterator',
    'Iterable dan Iterator',
    14,
    'Apa yang dikerjakan for di balik layar lewat iter dan next, beda iterable dengan iterator, iterator yang habis sekali jalan seperti zip, map, file, dan csv.DictReader, membuat iterator sendiri dengan __iter__ dan __next__, class yang bisa diulang berkali-kali, dan iter dengan sentinel untuk input kasir.',
    [
      p(
        'Sejak Python Dasar, Dimas memakai `for` untuk list, string, dict, file, sampai hasil `zip`, dan semuanya berjalan. Suatu sore ia menyimpan `zip` kode menu dan harga ke sebuah variabel, mengubahnya menjadi dict untuk struk, lalu mengubahnya sekali lagi untuk laporan. Dict kedua kosong, tanpa error apa pun, dan laporannya berisi nol.',
      ),
      p(
        'Penyebabnya ada di cara `for` bekerja. Di balik setiap perulangan ada dua fungsi bawaan, `iter` dan `next`, dan dua jenis objek, iterable dan iterator, yang sering tertukar. Sub-bab ini membongkar keduanya, memperlihatkan iterator bawaan yang habis sekali jalan, lalu membuat iterator sendiri. Di sini juga janji sub-bab 4.3 Python Menengah ditepati, yaitu `__iter__` yang membuat class bisa diulang dengan `for`.',
      ),

      terms(
        {
          term: 'iterable',
          meaning:
            'Objek yang bisa memberikan isinya satu per satu, seperti list, string, dict, dan file. Glosarium resmi menyebut iterable bisa dipakai di `for`, dan `iter()` mengubahnya menjadi iterator.',
        },
        {
          term: 'iterator',
          meaning:
            'Objek yang mewakili aliran data. Setiap kali `next()` dipanggil, ia memberi isi berikutnya, dan saat isinya habis ia memunculkan `StopIteration`.',
        },
        {
          term: 'protokol iterator (iterator protocol)',
          meaning:
            'Kesepakatan dua method yang membuat sebuah objek menjadi iterator, yaitu `__iter__` yang mengembalikan dirinya sendiri dan `__next__` yang memberi isi berikutnya.',
        },
        {
          term: '`StopIteration`',
          meaning:
            'Exception yang dimunculkan iterator saat isinya habis. `for` menangkapnya sendiri sebagai tanda berhenti, sehingga kamu jarang melihatnya.',
        },
        {
          term: 'habis (exhausted)',
          meaning:
            'Keadaan iterator yang sudah memberikan semua isinya. Glosarium resmi menyebut iterator yang habis terus memunculkan `StopIteration`, sehingga terlihat seperti wadah kosong.',
        },
        {
          term: 'sentinel',
          meaning:
            'Nilai penanda yang berarti berhenti, seperti kata selesai yang diketik kasir. Bentuk kedua `iter()` menerima fungsi dan sentinel ini.',
        },
      ),

      h2('1. Yang dikerjakan for di balik layar'),
      code(
        'text',
        `
        >>> menu = ["Kopi susu", "Latte", "Teh tarik"]
        >>> it = iter(menu)
        >>> type(it)
        <class 'list_iterator'>
        >>> next(it)
        'Kopi susu'
        >>> next(it)
        'Latte'
        >>> next(it)
        'Teh tarik'
        >>> next(it)
        Traceback (most recent call last):
          File "<python-input-6>", line 1, in <module>
            next(it)
            ~~~~^^^^
        StopIteration
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`iter(menu)` meminta list memberikan sebuah iterator, objek jenis `list_iterator` yang mengingat sampai mana pembacaan sudah berjalan. Setiap `next(it)` memberi satu nama menu berikutnya. Setelah Teh tarik, tidak ada lagi yang bisa diberikan, sehingga `next` keempat memunculkan `StopIteration`. Tutorial resmi menjelaskan bahwa `for` memanggil `iter()` pada wadahnya, lalu memanggil `next` berulang kali sampai `StopIteration` muncul.',
      ),
      code(
        'python',
        `
        menu = ["Kopi susu", "Latte", "Teh tarik"]

        it = iter(menu)
        while True:
            try:
                nama = next(it)
            except StopIteration:
                break
            print(nama)
        print("Perulangan selesai")
        `,
        { filename: 'for_manual.py' },
      ),
      code(
        'text',
        `
        $ python for_manual.py
        Kopi susu
        Latte
        Teh tarik
        Perulangan selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Program di atas menulis ulang `for nama in menu` dengan tangan. `while True` mengulang tanpa batas, `next(it)` mengambil isi berikutnya, dan `except StopIteration` menghentikan perulangan dengan `break`. Kamu tidak perlu menulis seperti ini di program sungguhan, karena `for` sudah mengerjakan semuanya. Gunanya hanya untuk melihat bahwa `for` tidak punya keajaiban, ia hanya memakai `iter`, `next`, dan satu exception.',
      ),

      h2('2. Iterable dan iterator itu berbeda'),
      code(
        'python',
        `
        menu = ["Kopi susu", "Latte"]
        print(iter(menu) is iter(menu))

        it = iter(menu)
        print(iter(it) is it)
        print(list(it))
        print(list(it))

        pasangan = zip(["KP-01", "MK-05"], [18000, 15000])
        print(dict(pasangan))
        print(dict(pasangan))
        `,
        { filename: 'sekali_jalan.py' },
      ),
      code(
        'text',
        `
        $ python sekali_jalan.py
        False
        True
        ['Kopi susu', 'Latte']
        []
        {'KP-01': 18000, 'MK-05': 15000}
        {}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama bernilai False karena list adalah iterable, bukan iterator. Setiap kali `iter` dipanggil, list membuat iterator baru yang dimulai dari awal, sehingga list bisa diulang berapa kali pun. Iterator berbeda. `iter(it) is it` bernilai True, karena dokumentasi Iterator Types meminta `__iter__` milik iterator mengembalikan dirinya sendiri. Akibatnya, `list(it)` pertama mengambil semua isi, dan `list(it)` kedua tidak menemukan apa pun.',
      ),
      p(
        '`zip` mengembalikan iterator, bukan list. `dict(pasangan)` pertama menghabiskan isinya, dan `dict(pasangan)` kedua memberi dict kosong. Inilah yang terjadi di struk Dimas. Glosarium resmi menyebut iterator yang dipakai untuk kedua kalinya akan mengembalikan objek yang sama yang sudah habis, sehingga terlihat seperti wadah kosong. Bila datanya perlu dipakai dua kali, simpan sebagai list atau dict sekali saja, lalu pakai hasil itu.',
      ),
      table(
        ['', 'Iterable', 'Iterator'],
        [
          [
            'Contoh',
            'list, tuple, str, dict, set, `range`',
            '`zip`, `map`, `enumerate`, file, `csv.DictReader`',
          ],
          ['`iter(x) is x`', 'False, selalu iterator baru', 'True, dirinya sendiri'],
          ['Bisa diulang lagi', 'Ya, dari awal', 'Tidak, sekali jalan'],
          ['Punya `next`', 'Tidak', 'Ya'],
        ],
      ),

      h2('3. Iterator bawaan yang sering ditemui'),
      code(
        'python',
        `
        harga = {"KP-01": 18000, "MK-05": 15000}
        calon = [
            ("list", list(harga)),
            ("dict.items()", harga.items()),
            ("range(3)", range(3)),
            ("zip", zip(harga, harga.values())),
            ("map", map(str, harga)),
            ("enumerate", enumerate(harga)),
        ]
        for label, objek in calon:
            print(f"{label:<13} iterator: {iter(objek) is objek}")
        `,
        { filename: 'jenis.py' },
      ),
      code(
        'text',
        `
        $ python jenis.py
        list          iterator: False
        dict.items()  iterator: False
        range(3)      iterator: False
        zip           iterator: True
        map           iterator: True
        enumerate     iterator: True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Cara termudah mengenali iterator adalah `iter(objek) is objek`. List, view `dict.items()`, dan `range` adalah iterable yang bisa diulang berkali-kali. `zip`, `map`, dan `enumerate` adalah iterator yang dibuat untuk satu kali jalan. Fungsi bawaan seperti ini sengaja mengembalikan iterator supaya tidak membuat list besar di memori bila hasilnya hanya akan dibaca sekali.',
      ),
      p(
        'File yang dibuka dengan `open` juga iterator. Setiap putaran `for` membaca satu baris berikutnya dari file.',
      ),
      code(
        'text',
        `
        18000
        22000
        15000
        `,
        { filename: 'setoran.txt' },
      ),
      code(
        'python',
        `
        with open("setoran.txt", encoding="utf-8") as f:
            print(iter(f) is f)
            total = sum(int(baris) for baris in f)
            banyak = sum(1 for baris in f)
        print(total, banyak)
        `,
        { filename: 'baca_dua_kali.py' },
      ),
      code(
        'text',
        `
        $ python baca_dua_kali.py
        True
        55000 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`sum` pertama membaca ketiga baris dan memberi 55000. Saat `sum` kedua mulai, posisi baca file sudah di akhir, sehingga tidak ada baris tersisa dan hasilnya 0. Tidak ada error, hanya angka yang salah. Untuk menghitung dua hal dari file yang sama, baca barisnya ke list lebih dulu, atau hitung keduanya di dalam satu perulangan.',
      ),

      h2('4. Membuat iterator sendiri'),
      p(
        'Tutorial resmi menjelaskan cara menambah kemampuan iterator ke class buatan sendiri. Tulis `__iter__` yang mengembalikan `self`, lalu `__next__` yang memberi isi berikutnya dan memunculkan `StopIteration` saat habis.',
      ),
      code(
        'python',
        `
        class SisaStok:
            """Iterator yang menghitung mundur sisa stok sebuah menu."""

            def __init__(self, nama, jumlah):
                self.nama = nama
                self.jumlah = jumlah

            def __iter__(self):
                return self

            def __next__(self):
                if self.jumlah == 0:
                    raise StopIteration
                self.jumlah -= 1
                return f"{self.nama} tinggal {self.jumlah}"


        stok = SisaStok("croissant", 3)
        for kabar in stok:
            print(kabar)
        print(list(stok))
        print(next(stok, "stok habis"))
        `,
        { filename: 'sisa_stok.py' },
      ),
      code(
        'text',
        `
        $ python sisa_stok.py
        croissant tinggal 2
        croissant tinggal 1
        croissant tinggal 0
        []
        stok habis
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`SisaStok` menyimpan keadaannya sendiri di atribut `jumlah`. Setiap `__next__` mengurangi satu lalu memberi kabar sisa stok, dan saat jumlahnya nol ia memunculkan `StopIteration`. Karena `__iter__` mengembalikan `self`, objek ini adalah iterator, sehingga `list(stok)` setelah perulangan memberi list kosong. Dokumentasi Iterator Types menyebut iterator yang sudah memunculkan `StopIteration` harus terus memunculkannya, dan iterator yang melanggarnya dianggap rusak. `next` dengan argumen kedua memberi nilai pengganti, di sini stok habis, alih-alih memunculkan exception.',
      ),

      h2('5. Class yang bisa diulang berkali-kali'),
      p(
        'Kebanyakan class buatan sendiri adalah wadah, seperti `Pesanan` dari sub-bab 4.4 Python Menengah. Wadah seharusnya bisa diulang berkali-kali, seperti list. Caranya, `__iter__` mengembalikan iterator baru setiap kali dipanggil, bukan `self`.',
      ),
      code(
        'python',
        `
        class Pesanan:
            """Pesanan satu meja yang bisa diulang dengan for berkali-kali."""

            def __init__(self, meja):
                self.meja = meja
                self.item = []

            def tambah(self, kode, jumlah):
                self.item.append((kode, jumlah))

            def __iter__(self):
                return iter(self.item)


        pesanan = Pesanan(3)
        pesanan.tambah("KP-01", 2)
        pesanan.tambah("MK-05", 1)
        for kode, jumlah in pesanan:
            print(kode, jumlah)
        print(list(pesanan))
        print(sum(jumlah for _, jumlah in pesanan))
        print(("KP-01", 2) in pesanan)
        `,
        { filename: 'pesanan.py' },
      ),
      code(
        'text',
        `
        $ python pesanan.py
        KP-01 2
        MK-05 1
        [('KP-01', 2), ('MK-05', 1)]
        3
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__iter__` di sini mengembalikan `iter(self.item)`, iterator baru dari list item setiap kali `for`, `list`, atau `sum` memulai pembacaan. Karena itu `pesanan` bisa diulang tiga kali dan selalu dimulai dari awal. Baris terakhir memperlihatkan bonus kecil. Language reference menyebut class yang tidak punya `__contains__` tetapi punya `__iter__` tetap bisa diperiksa dengan `in`, dengan cara mengulang isinya sampai ketemu yang sama.',
      ),
      p(
        'Pembagian tugasnya jelas. Wadah seperti `Pesanan` adalah iterable dan cukup menulis `__iter__`. Iterator seperti `SisaStok` menulis `__iter__` dan `__next__`. Sub-bab 1.2 memperlihatkan cara yang jauh lebih pendek untuk membuat iterator, yaitu generator.',
      ),

      h2('6. iter dengan sentinel untuk input kasir'),
      code(
        'python',
        `
        total = 0
        for teks in iter(lambda: input("Harga: "), "selesai"):
            total += int(teks)
        print("Total:", total)
        `,
        { filename: 'kasir_iter.py' },
      ),
      code(
        'text',
        `
        $ python kasir_iter.py
        Harga: 18000
        Harga: 22000
        Harga: selesai
        Total: 40000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi `iter()` menyebut bentuk kedua yang menerima fungsi dan sentinel. Iterator yang dibuatnya memanggil fungsi itu tanpa argumen di setiap putaran, dan berhenti begitu hasilnya sama dengan sentinel. Di sini fungsinya `lambda` dari sub-bab 5.4 Python Dasar yang memanggil `input`, dan sentinelnya teks selesai. Hasilnya perulangan input kasir tanpa `while True` dan tanpa `break`.',
      ),

      h2('Coba sendiri'),
      p('Tebak tiga baris yang dicetak program berikut sebelum melihat jawabannya.'),
      code(
        'python',
        `
        harga = [18000, 22000, 15000]
        it = iter(harga)
        print(next(it))
        print(list(it))
        print(sum(it))
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        18000
        [22000, 15000]
        0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`next(it)` mengambil 18000. `list(it)` mengambil sisanya, mulai dari 22000, bukan dari awal. Saat `sum(it)` dipanggil, iterator sudah habis, sehingga `sum` menjumlahkan nol isi dan memberi 0.',
      ),

      h2('Rangkuman'),
      ul(
        '`for` memanggil `iter` pada wadahnya, lalu `next` berulang kali sampai `StopIteration` muncul.',
        'Iterable memberi iterator baru setiap kali diulang, sedangkan iterator hanya bisa dibaca sekali jalan.',
        '`zip`, `map`, `enumerate`, file, dan `csv.DictReader` adalah iterator. Simpan ke list bila hasilnya perlu dipakai dua kali.',
        'Iterator buatan sendiri menulis `__iter__` yang mengembalikan `self` dan `__next__` yang memunculkan `StopIteration` saat habis.',
        'Class wadah cukup menulis `__iter__` yang mengembalikan iterator baru, supaya bisa diulang berkali-kali.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis ringkasan cepat untuk Bu Rina, berapa transaksi dan berapa porsi hari ini, dari ekspor transaksi.',
      ),
      code(
        'text',
        `
        id,kode,jumlah
        T001,KP-01,2
        T002,MK-05,1
        T003,KP-03,1
        T004,KP-01,3
        T005,KP-04,1
        T006,MK-05,2
        `,
        { filename: 'transaksi.csv' },
      ),
      code(
        'python',
        `
        import csv

        with open("transaksi.csv", newline="", encoding="utf-8") as f:
            baris = csv.DictReader(f)
            banyak = sum(1 for _ in baris)
            porsi = sum(int(b["jumlah"]) for b in baris)
        print(f"{banyak} transaksi, {porsi} porsi")
        `,
        { filename: 'ringkas_transaksi.py' },
      ),
      code(
        'text',
        `
        $ python ringkas_transaksi.py
        6 transaksi, 0 porsi
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Enam transaksi benar, tetapi porsi nol jelas salah. `csv.DictReader` adalah iterator yang membaca file baris demi baris. `sum` pertama membaca keenam baris untuk menghitung transaksi, dan saat `sum` kedua mulai, tidak ada baris tersisa. Bug seperti ini berbahaya justru karena tidak ada traceback. Laporannya terlihat wajar sampai seseorang memeriksa angkanya.',
      ),
      code(
        'python',
        `
        import csv

        with open("transaksi.csv", newline="", encoding="utf-8") as f:
            baris = list(csv.DictReader(f))
        banyak = len(baris)
        porsi = sum(int(b["jumlah"]) for b in baris)
        print(f"{banyak} transaksi, {porsi} porsi")
        `,
        { filename: 'ringkas_transaksi.py' },
      ),
      code(
        'text',
        `
        $ python ringkas_transaksi.py
        6 transaksi, 10 porsi
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`list(csv.DictReader(f))` membaca semua baris sekali dan menyimpannya di list, yang bisa diulang berkali-kali dan punya `len`. Untuk ekspor satu hari dengan puluhan baris, cara ini paling mudah dibaca. Untuk file yang sangat besar, sub-bab 1.4 memperlihatkan cara menghitung beberapa hal dalam satu kali jalan tanpa menyimpan semua baris.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        >>> menu = ["Kopi susu", "Latte"]
        >>> next(menu)
        Traceback (most recent call last):
          File "<python-input-1>", line 1, in <module>
            next(menu)
            ~~~~^^^^^^
        TypeError: 'list' object is not an iterator
        >>> for angka in 18000:
        ...     print(angka)
        ...
        Traceback (most recent call last):
          File "<python-input-2>", line 1, in <module>
            for angka in 18000:
                         ^^^^^
        TypeError: 'int' object is not iterable
        >>> len(zip(menu, [18000, 22000]))
        Traceback (most recent call last):
          File "<python-input-3>", line 1, in <module>
            len(zip(menu, [18000, 22000]))
            ~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^
        TypeError: object of type 'zip' has no len()
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tiga pesan ini menunjuk tiga kesalahpahaman. `next` hanya menerima iterator, dan list adalah iterable, jadi pesannya `not an iterator`. Angka 18000 bukan iterable sama sekali, sehingga `for` tidak bisa memulai. `len` butuh objek yang tahu panjangnya, sedangkan iterator seperti `zip` baru tahu panjangnya setelah semua isinya dibaca.',
      ),
      code(
        'python',
        `
        harga = map(int, ["18000", "22000", "15000"])
        print("Total:", sum(harga))
        print("Termahal:", max(harga))
        `,
        { filename: 'ringkas_harga.py' },
      ),
      code(
        'text',
        `
        $ python ringkas_harga.py
        Total: 55000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/ringkas_harga.py", line 3, in <module>
            print("Termahal:", max(harga))
                               ~~~^^^^^^^
        ValueError: max() iterable argument is empty
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`map` juga iterator. `sum` menghabiskannya, sehingga `max` menerima iterator kosong dan menolaknya dengan `ValueError`. Error ini sebenarnya beruntung, karena `sum` atau `list` di posisi yang sama hanya akan memberi 0 atau list kosong tanpa peringatan. Perbaikannya `harga = list(map(int, ...))`, atau langsung list comprehension.',
      ),
      code(
        'python',
        `
        class Menu:
            def __init__(self):
                self.daftar = ["Kopi susu", "Latte"]

            def __iter__(self):
                return self.daftar


        for nama in Menu():
            print(nama)
        `,
        { filename: 'menu_iter.py' },
      ),
      code(
        'text',
        `
        $ python menu_iter.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/menu_iter.py", line 9, in <module>
            for nama in Menu():
                        ~~~~^^
        TypeError: iter() returned non-iterator of type 'list'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__iter__` harus mengembalikan iterator, bukan list. List memang iterable, tetapi tidak punya `__next__`, sehingga `for` menolaknya dengan pesan `iter() returned non-iterator`. Perbaikannya satu kata, `return iter(self.daftar)`, persis seperti `Pesanan` di bagian 5.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: 'list' object is not an iterator`",
            '`next` dipanggil pada iterable',
            'Panggil `iter` dulu, atau pakai `for`',
          ],
          [
            "`TypeError: 'int' object is not iterable`",
            'Mengulang sesuatu yang bukan wadah',
            'Ulangi wadahnya, misalnya `range(n)` atau list',
          ],
          [
            "`TypeError: object of type 'zip' has no len()`",
            'Iterator tidak tahu panjangnya',
            'Ubah ke list dulu bila panjangnya dibutuhkan',
          ],
          [
            '`ValueError: max() iterable argument is empty`',
            'Iterator sudah dihabiskan perintah sebelumnya',
            'Simpan sebagai list sebelum dipakai dua kali',
          ],
          [
            "`TypeError: iter() returned non-iterator of type 'list'`",
            '`__iter__` mengembalikan list',
            '`return iter(self.daftar)`',
          ],
          [
            'Hasil kedua kosong atau nol tanpa error',
            'Iterator yang sama dibaca dua kali',
            'Baca sekali ke list, atau hitung dalam satu perulangan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan `zip` atau `map` ke variabel lalu memakainya dua kali',
            'Variabel biasa bisa dibaca berulang kali',
            'Pemakaian kedua menerima iterator yang sudah habis',
          ],
          [
            'Menulis `__iter__` yang mengembalikan `self` pada class wadah',
            'Pola itu ada di tutorial resmi',
            'Wadahnya hanya bisa diulang sekali, karena ia menjadi iterator',
          ],
          [
            'Memanggil `len` atau indeks `[0]` pada hasil `map`',
            'Hasilnya terlihat seperti list saat dicetak lewat `list()`',
            'Iterator tidak punya panjang dan tidak bisa diindeks',
          ],
          [
            'Menangkap `StopIteration` di mana-mana',
            'Terasa aman dari error',
            '`for` dan `next` dengan nilai pengganti sudah menanganinya',
          ],
        ],
      ),
      p(
        'Baris pertama tabel adalah sumber bug yang paling sering, karena tidak pernah memunculkan traceback. Kebiasaan yang menolong sederhana. Bila hasil `zip`, `map`, `filter`, atau pembaca file akan dipakai lebih dari sekali, ubah menjadi list di baris yang sama dengan pembuatannya, sehingga pembaca kode langsung tahu bahwa isinya disimpan.',
      ),
      callout(
        'tip',
        'Cara cepat memeriksa',
        'Bila ragu apakah sebuah objek bisa diulang dua kali, periksa `iter(objek) is objek` di REPL. True berarti iterator yang habis sekali jalan.',
      ),

      references(
        {
          label: 'Classes: Iterators',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#iterators',
          source: 'Python',
        },
        {
          label: 'Glossary: iterable',
          href: 'https://docs.python.org/3.14/glossary.html#term-iterable',
          source: 'Python',
        },
        {
          label: 'Glossary: iterator',
          href: 'https://docs.python.org/3.14/glossary.html#term-iterator',
          source: 'Python',
          note: 'Iterator yang dipakai dua kali terlihat seperti wadah kosong',
        },
        {
          label: 'Iterator Types',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#iterator-types',
          source: 'Python',
        },
        {
          label: 'iter()',
          href: 'https://docs.python.org/3.14/builtins/functions.html#iter',
          source: 'Python',
          note: 'Bentuk kedua dengan sentinel',
        },
        {
          label: 'next()',
          href: 'https://docs.python.org/3.14/builtins/functions.html#next',
          source: 'Python',
        },
        {
          label: 'Membership test operations',
          href: 'https://docs.python.org/3.14/reference/expressions.html#membership-test-details',
          source: 'Python',
        },
        {
          label: 'Functional Programming HOWTO: Iterators',
          href: 'https://docs.python.org/3.14/howto/functional.html#iterators',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'generator',
    'Generator dan yield',
    14,
    'Membuat iterator dengan fungsi yang memakai yield, menelusuri kapan isi generator dijalankan, generator tanpa akhir, hemat memori dibanding list, generator expression yang habis sekali jalan, yield from, generator sebagai __iter__, berhenti lebih awal saat mencari, dan dua error khas generator.',
    [
      p(
        'Class `SisaStok` di sub-bab 1.1 butuh dua method, satu atribut penyimpan keadaan, dan `raise StopIteration` yang ditulis sendiri, hanya untuk menghitung mundur tiga angka. Dimas merasa seharusnya ada cara yang lebih pendek, karena yang ia inginkan sebenarnya hanya sebuah perulangan yang bisa berhenti sejenak di setiap angka.',
      ),
      p(
        'Cara itu adalah generator. Tutorial resmi menyebut generator alat sederhana dan kuat untuk membuat iterator, ditulis seperti fungsi biasa tetapi memakai `yield` setiap kali ingin memberikan data. Sub-bab ini menulis ulang `SisaStok` sebagai generator, menelusuri kapan isinya benar-benar dijalankan, mengukur memori yang dihemat, lalu menepati janji sub-bab 4.5 Python Dasar tentang generator yang dibahas tuntas.',
      ),

      terms(
        {
          term: 'generator function',
          meaning:
            'Fungsi yang di dalamnya ada `yield`. Memanggilnya tidak menjalankan isinya, melainkan mengembalikan sebuah generator.',
        },
        {
          term: 'generator',
          meaning:
            'Iterator yang dibuat generator function atau generator expression. Glosarium resmi menyebut setiap `yield` menghentikan sementara prosesnya sambil mengingat keadaan, termasuk variabel lokal.',
        },
        {
          term: '`yield`',
          meaning:
            'Kata kunci yang memberikan satu nilai kepada pemanggil lalu menghentikan fungsi sementara di baris itu. Pada `next` berikutnya, fungsi dilanjutkan dari sana.',
        },
        {
          term: 'lazy (malas)',
          meaning:
            'Sifat menghitung nilai hanya saat diminta, bukan semuanya di depan. Generator bersifat lazy, sedangkan list comprehension langsung membuat seluruh isinya.',
        },
        {
          term: 'generator expression',
          meaning:
            'Bentuk singkat generator yang ditulis seperti list comprehension dengan kurung biasa, seperti `(h * 90 // 100 for h in harga)`, sudah dikenalkan di sub-bab 4.5 Python Dasar.',
        },
        {
          term: '`yield from`',
          meaning:
            'Bentuk `yield` yang memberikan semua isi sebuah iterable satu per satu, pengganti `for` bersarang yang hanya berisi `yield`.',
        },
      ),

      h2('1. Fungsi dengan yield'),
      code(
        'python',
        `
        def sisa_stok(nama, jumlah):
            """Hitung mundur sisa stok sebuah menu."""
            while jumlah > 0:
                jumlah -= 1
                yield f"{nama} tinggal {jumlah}"


        for kabar in sisa_stok("croissant", 3):
            print(kabar)

        stok = sisa_stok("donat", 1)
        print(type(stok).__name__, iter(stok) is stok)
        print(list(stok), list(stok))
        `,
        { filename: 'sisa_stok.py' },
      ),
      code(
        'text',
        `
        $ python sisa_stok.py
        croissant tinggal 2
        croissant tinggal 1
        croissant tinggal 0
        generator True
        ['donat tinggal 0'] []
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Hasilnya sama dengan class `SisaStok` di sub-bab 1.1, tetapi kodenya hanya empat baris di dalam fungsi. Keadaan yang dulu disimpan di atribut `self.jumlah` kini cukup berupa variabel lokal `jumlah`, karena generator mengingatnya di antara dua `next`. Tutorial resmi menyebut `__iter__` dan `__next__` dibuat otomatis, dan `StopIteration` dimunculkan sendiri saat fungsi selesai.',
      ),
      p(
        'Dua baris terakhir memastikan bahwa generator adalah iterator biasa. Jenisnya `generator`, `iter(stok) is stok` bernilai True, dan isinya habis sekali jalan seperti `zip` di sub-bab 1.1. Untuk mengulang dari awal, panggil fungsinya sekali lagi, `sisa_stok("donat", 1)`, yang membuat generator baru.',
      ),

      h2('2. Kapan isi generator dijalankan'),
      code(
        'python',
        `
        def antrean():
            print("  mulai")
            yield "meja 1"
            print("  lanjut setelah meja 1")
            yield "meja 2"
            print("  selesai")


        gen = antrean()
        print("generator dibuat")
        print(next(gen))
        print(next(gen))
        print(next(gen, "antrean kosong"))
        `,
        { filename: 'jejak.py' },
      ),
      code(
        'text',
        `
        $ python jejak.py
        generator dibuat
          mulai
        meja 1
          lanjut setelah meja 1
        meja 2
          selesai
        antrean kosong
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Urutan barisnya menjelaskan cara kerja generator. `gen = antrean()` tidak mencetak mulai, karena memanggil generator function hanya membuat generator. Language reference menyebut eksekusi baru dimulai saat salah satu method generator dipanggil, lalu berjalan sampai `yield` pertama dan berhenti di sana. `next` kedua melanjutkan dari baris sesudah `yield` itu sampai `yield` berikutnya. `next` ketiga menjalankan sisa fungsi, mencetak selesai, lalu fungsi berakhir, sehingga `next` dengan nilai pengganti memberi antrean kosong.',
      ),
      p(
        'Fungsi biasa dimulai dari awal setiap kali dipanggil dan variabel lokalnya hilang saat ia selesai. Generator justru berhenti di tengah dan menunggu. Functional Programming HOWTO menyebutnya fungsi yang bisa dilanjutkan, resumable function.',
      ),

      h2('3. Generator tanpa akhir'),
      code(
        'python',
        `
        def nomor_antrean(mulai=1):
            """Nomor antrean tanpa akhir, A001, A002, dan seterusnya."""
            nomor = mulai
            while True:
                yield f"A{nomor:03d}"
                nomor += 1


        antre = nomor_antrean()
        print(next(antre), next(antre), next(antre))
        for nomor in antre:
            print("Berikutnya:", nomor)
            if nomor == "A005":
                break
        print("Dilanjutkan:", next(antre))
        `,
        { filename: 'nomor_antrean.py' },
      ),
      code(
        'text',
        `
        $ python nomor_antrean.py
        A001 A002 A003
        Berikutnya: A004
        Berikutnya: A005
        Dilanjutkan: A006
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`while True` di dalam generator tidak membuat program macet, karena setiap `yield` menyerahkan kendali kembali kepada pemanggil. Nomor baru hanya dibuat saat diminta. `for` di sini berhenti dengan `break` di A005, dan karena generatornya masih menyimpan keadaan, `next` sesudahnya melanjutkan ke A006. List tidak bisa melakukan ini, karena list tanpa akhir tidak akan pernah selesai dibuat.',
      ),

      h2('4. Hemat memori'),
      code(
        'python',
        `
        import sys

        harga_list = [18000 for _ in range(1_000_000)]
        harga_gen = (18000 for _ in range(1_000_000))
        print("list     :", sys.getsizeof(harga_list), "byte")
        print("generator:", sys.getsizeof(harga_gen), "byte")
        print(sum(harga_gen) == sum(harga_list))
        `,
        { filename: 'memori.py' },
      ),
      code(
        'text',
        `
        $ python memori.py
        list     : 8448728 byte
        generator: 200 byte
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'List berisi sejuta harga butuh lebih dari 8 juta byte, sedangkan generator yang setara cukup 200 byte, apa pun jumlah isinya. `sys.getsizeof` hanya mengukur objek list itu sendiri, yaitu tempat sejuta penunjuk ke isinya. Di contoh ini sejuta penunjuk itu mengarah ke satu angka 18000 yang sama, sedangkan baris ekspor sungguhan punya isi sendiri di setiap baris yang ikut memakan memori. Sub-bab 1.4 mengukur memori seluruh isinya dengan `tracemalloc`. Baris terakhir memastikan keduanya memberi jumlah yang sama, hanya cara menyimpannya yang berbeda.',
      ),
      p(
        'Harga dari hemat memori ini adalah sekali jalan. Bila kamu butuh isinya lebih dari sekali, butuh `len`, atau butuh indeks, list tetap pilihan yang tepat. Generator unggul saat datanya besar dan hanya dibaca sekali dari awal sampai akhir, seperti baris-baris sebuah ekspor.',
      ),

      h2('5. Generator expression'),
      code(
        'text',
        `
        >>> harga = [18000, 22000, 15000]
        >>> diskon = (h * 90 // 100 for h in harga)
        >>> diskon
        <generator object <genexpr> at 0x78c2ea957030>
        >>> sum(diskon)
        49500
        >>> sum(diskon)
        0
        >>> sum(h * 90 // 100 for h in harga)
        49500
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kurung biasa di sekeliling bentuk comprehension membuat generator, yang tercetak sebagai `generator object <genexpr>`. `sum` pertama memberi 49500, dan `sum` kedua memberi 0 karena generatornya sudah habis, kejadian yang sama dengan `zip` di sub-bab 1.1. Baris terakhir memperlihatkan bentuk yang paling sering dipakai. Generator expression yang menjadi satu-satunya argumen fungsi tidak perlu kurung tambahan, dan Functional Programming HOWTO menyebut kurung pemanggilan fungsi sudah dihitung.',
      ),

      h2('6. yield from'),
      code(
        'python',
        `
        MENU = {
            "kopi": ["Kopi susu", "Latte"],
            "makanan": ["Roti bakar", "Croissant"],
        }


        def semua_menu(menu):
            for daftar in menu.values():
                yield from daftar


        def semua_menu_panjang(menu):
            for daftar in menu.values():
                for nama in daftar:
                    yield nama


        print(list(semua_menu(MENU)))
        print(list(semua_menu(MENU)) == list(semua_menu_panjang(MENU)))
        `,
        { filename: 'semua_menu.py' },
      ),
      code(
        'text',
        `
        $ python semua_menu.py
        ['Kopi susu', 'Latte', 'Roti bakar', 'Croissant']
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`yield from daftar` memberikan setiap isi `daftar` satu per satu, persis seperti `for nama in daftar: yield nama`. Baris kedua membuktikan kedua bentuk menghasilkan isi yang sama. Language reference menyebut ekspresi sesudah `yield from` harus iterable, sehingga list, tuple, string, maupun generator lain bisa dipakai. Bentuk ini paling berguna saat generator menggabungkan isi dari beberapa sumber.',
      ),

      h2('7. Generator sebagai __iter__'),
      code(
        'python',
        `
        class Pesanan:
            """Pesanan satu meja, kini dengan __iter__ berupa generator."""

            def __init__(self, meja):
                self.meja = meja
                self.item = []

            def tambah(self, kode, jumlah, harga):
                self.item.append((kode, jumlah, harga))

            def __iter__(self):
                for kode, jumlah, harga in self.item:
                    yield f"{kode}  {jumlah} x {harga}  {jumlah * harga}"


        pesanan = Pesanan(3)
        pesanan.tambah("KP-01", 2, 18000)
        pesanan.tambah("MK-05", 1, 15000)
        for baris in pesanan:
            print(baris)
        print(len(list(pesanan)), "baris struk")
        `,
        { filename: 'struk.py' },
      ),
      code(
        'text',
        `
        $ python struk.py
        KP-01  2 x 18000  36000
        MK-05  1 x 15000  15000
        2 baris struk
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Di sub-bab 1.1, `__iter__` milik `Pesanan` mengembalikan `iter(self.item)`. Di sini `__iter__` ditulis sebagai generator yang menyusun satu baris struk untuk setiap item. Dokumentasi Generator Types menyebut `__iter__` yang ditulis sebagai generator otomatis mengembalikan iterator. Karena setiap `for` memanggil `__iter__` lagi, setiap pembacaan mendapat generator baru, sehingga `pesanan` tetap bisa diulang berkali-kali.',
      ),

      h2('Coba sendiri'),
      p('Tebak empat baris yang dicetak program berikut, termasuk letak tulisan menghitung.'),
      code(
        'python',
        `
        def harga_diskon(daftar):
            print("menghitung")
            for harga in daftar:
                yield harga * 90 // 100


        hasil = harga_diskon([20000, 15000])
        print("siap")
        print(list(hasil))
        print(list(hasil))
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        siap
        menghitung
        [18000, 13500]
        []
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'siap tercetak lebih dulu, karena `harga_diskon(...)` hanya membuat generator. Tulisan menghitung baru muncul saat `list` pertama mulai meminta isi. `list` kedua menerima generator yang sudah habis, sehingga hasilnya list kosong dan menghitung tidak tercetak lagi.',
      ),

      h2('Rangkuman'),
      ul(
        'Fungsi yang berisi `yield` adalah generator function, dan memanggilnya hanya membuat generator tanpa menjalankan isinya.',
        'Setiap `next` menjalankan fungsi sampai `yield` berikutnya, lalu berhenti sambil mengingat variabel lokalnya.',
        'Generator bersifat lazy dan hanya butuh sedikit memori, tetapi habis sekali jalan dan tidak punya `len` maupun indeks.',
        '`yield from` memberikan semua isi sebuah iterable, dan `__iter__` boleh ditulis sebagai generator.',
        'Generator berhenti membaca begitu pemanggil berhenti meminta, sehingga pencarian dengan `next` tidak membaca sisa data.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin tahu transaksi pertama hari ini yang totalnya di atas 100.000, untuk memeriksa apakah pesanan rombongan pagi sudah tercatat. Dimas menulis pembaca transaksi sebagai generator dan memberinya tulisan membaca baris supaya terlihat berapa baris yang benar-benar dibaca.',
      ),
      code(
        'text',
        `
        id,meja,total
        T001,3,54000
        T002,5,36000
        T003,1,128000
        T004,2,22000
        T005,4,156000
        T006,6,18000
        T007,3,94000
        T008,1,40000
        `,
        { filename: 'transaksi.csv' },
      ),
      code(
        'python',
        `
        import csv


        def baca_transaksi(path):
            """Beri satu transaksi setiap kali diminta, total sudah berupa int."""
            with open(path, newline="", encoding="utf-8") as f:
                for nomor, baris in enumerate(csv.DictReader(f), start=1):
                    print(f"  membaca baris {nomor}")
                    baris["total"] = int(baris["total"])
                    yield baris


        besar = next((t for t in baca_transaksi("transaksi.csv") if t["total"] > 100_000), None)
        print("Pertama di atas 100.000:", besar["id"], "meja", besar["meja"])

        semua = [t for t in baca_transaksi("transaksi.csv") if t["total"] > 100_000]
        print("Semua di atas 100.000:", [t["id"] for t in semua])
        `,
        { filename: 'cari_besar.py' },
      ),
      code(
        'text',
        `
        $ python cari_besar.py
          membaca baris 1
          membaca baris 2
          membaca baris 3
        Pertama di atas 100.000: T003 meja 1
          membaca baris 1
          membaca baris 2
          membaca baris 3
          membaca baris 4
          membaca baris 5
          membaca baris 6
          membaca baris 7
          membaca baris 8
        Semua di atas 100.000: ['T003', 'T005']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`next` dengan generator expression berhenti di baris 3, transaksi pertama yang cocok, dan kelima baris sisanya tidak pernah dibaca dari file. List comprehension di bawahnya membaca kedelapan baris, karena ia harus menemukan semua yang cocok. Untuk ekspor delapan baris perbedaannya tidak terasa. Untuk ekspor sebulan dengan puluhan ribu baris, pencarian yang berhenti di baris ke-3 dibanding membaca semuanya adalah perbedaan yang terasa.',
      ),
      p(
        '`next(..., None)` memberi None bila tidak ada satu pun yang cocok, alih-alih `StopIteration`. Pembaca transaksi juga menaruh `with open` di dalam generator, sehingga file tetap terbuka selama barisnya masih dibaca. Bagian berikut memperlihatkan apa yang terjadi bila `with` ditaruh di tempat yang salah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        18000
        22000
        15000
        `,
        { filename: 'setoran.txt' },
      ),
      code(
        'python',
        `
        def baca_baris(path):
            with open(path, encoding="utf-8") as f:
                return (baris.strip() for baris in f)


        for baris in baca_baris("setoran.txt"):
            print(baris)
        `,
        { filename: 'baca_baris.py' },
      ),
      code(
        'text',
        `
        $ python baca_baris.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/baca_baris.py", line 6, in <module>
            for baris in baca_baris("setoran.txt"):
                         ~~~~~~~~~~^^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/baca_baris.py", line 3, in <genexpr>
            return (baris.strip() for baris in f)
                                               ^
        ValueError: I/O operation on closed file.
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`baca_baris` bukan generator function, karena isinya tidak memakai `yield`. Ia mengembalikan generator expression yang membaca `f`, lalu `return` langsung keluar dari blok `with`, yang menutup file. Saat `for` di luar mulai meminta baris pertama, file sudah tertutup, sehingga muncul `I/O operation on closed file`. Traceback-nya menunjuk baris `<genexpr>`, tempat pembacaan benar-benar terjadi.',
      ),
      code(
        'python',
        `
        def baca_baris(path):
            with open(path, encoding="utf-8") as f:
                for baris in f:
                    yield baris.strip()


        for baris in baca_baris("setoran.txt"):
            print(baris)
        `,
        { filename: 'baca_baris.py' },
      ),
      code(
        'text',
        `
        $ python baca_baris.py
        18000
        22000
        15000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dengan `yield` di dalam blok `with`, fungsi ini menjadi generator function. Fungsinya berhenti di dalam `with` setiap kali memberikan satu baris, sehingga file tetap terbuka sampai baris terakhir dibaca, lalu ditutup saat generator selesai.',
      ),
      code(
        'python',
        `
        def pasangan(daftar):
            """Beri kode dan harga berpasangan dari list yang berselang-seling."""
            it = iter(daftar)
            while True:
                yield next(it), next(it)


        print(list(pasangan(["KP-01", 18000, "MK-05", 15000])))
        `,
        { filename: 'pasangan.py' },
      ),
      code(
        'text',
        `
        $ python pasangan.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/pasangan.py", line 5, in pasangan
            yield next(it), next(it)
                  ~~~~^^^^
        StopIteration

        The above exception was the direct cause of the following exception:

        Traceback (most recent call last):
          File "/home/dimas/belajar-python/pasangan.py", line 8, in <module>
            print(list(pasangan(["KP-01", 18000, "MK-05", 15000])))
                  ~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        RuntimeError: generator raised StopIteration
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setelah dua pasang, `next(it)` di dalam generator memunculkan `StopIteration` karena list-nya habis. Dokumentasi `StopIteration` menyebut exception ini, bila muncul dari dalam generator, diubah menjadi `RuntimeError` dengan `StopIteration` sebagai penyebabnya. Itulah dua traceback yang tersambung kalimat direct cause, seperti chaining di sub-bab 2.2 Python Menengah. Aturannya ada sejak Python 3.7 lewat PEP 479, supaya `StopIteration` yang tidak sengaja tidak diam-diam menghentikan perulangan di luar. Perbaikan paling ringkas memakai iterator yang sama dua kali di `zip`, `return zip(it, it)`, atau menangkap `StopIteration` lalu `return`.',
      ),
      code(
        'text',
        `
        >>> def sisa_stok(nama, jumlah):
        ...     while jumlah > 0:
        ...         jumlah -= 1
        ...         yield f"{nama} tinggal {jumlah}"
        ...
        >>> sisa_stok("croissant", 3)
        <generator object sisa_stok at 0x7d72f0f7b030>
        >>> sisa_stok("croissant", 3)[0]
        Traceback (most recent call last):
          File "<python-input-2>", line 1, in <module>
            sisa_stok("croissant", 3)[0]
            ~~~~~~~~~~~~~~~~~~~~~~~~~^^^
        TypeError: 'generator' object is not subscriptable
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Memanggil generator function tanpa mengulangnya hanya memberi `generator object`, tanpa menjalankan satu baris pun dari isinya. Bila sebuah fungsi yang berisi `yield` terlihat tidak melakukan apa pun, periksa apakah hasilnya sudah dibaca dengan `for`, `list`, atau `next`. Generator juga tidak bisa diindeks, sehingga `[0]` ditolak dengan `not subscriptable`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: I/O operation on closed file.`',
            'Generator expression dikembalikan dari dalam `with`',
            'Tulis `yield` di dalam blok `with`',
          ],
          [
            '`RuntimeError: generator raised StopIteration`',
            '`next` tanpa nilai pengganti di dalam generator',
            'Pakai `next(it, None)`, `zip`, atau tangkap lalu `return`',
          ],
          [
            "`TypeError: 'generator' object is not subscriptable`",
            'Generator diindeks seperti list',
            'Ubah ke list, atau pakai `next`',
          ],
          [
            'Fungsi tidak mencetak apa pun saat dipanggil',
            'Isinya memakai `yield`, jadi hanya membuat generator',
            'Ulangi hasilnya dengan `for` atau `list`',
          ],
          [
            'Hasil kedua kosong',
            'Generator yang sama dibaca dua kali',
            'Panggil generator function sekali lagi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `return` sebuah list di generator function',
            '`return` adalah cara biasa fungsi memberi hasil',
            'Di generator, `return` hanya mengakhiri perulangan, nilainya tidak ikut diulang',
          ],
          [
            'Mengubah semua list comprehension menjadi generator',
            'Generator lebih hemat memori',
            'Data kecil yang dibaca berkali-kali justru lebih cocok sebagai list',
          ],
          [
            'Mengembalikan generator expression dari dalam `with open`',
            'Kodenya pendek dan terlihat sama dengan versi `yield`',
            'File sudah tertutup sebelum generator mulai dibaca',
          ],
          [
            'Memanggil `next` tanpa nilai pengganti di dalam generator',
            'Di luar generator hasilnya `StopIteration` yang wajar',
            'Di dalam generator berubah menjadi `RuntimeError`',
          ],
        ],
      ),
      p(
        'Baris pertama tabel berasal dari kebiasaan fungsi biasa. Dokumentasi `StopIteration` menyebut nilai `return` di generator menjadi atribut `value` milik `StopIteration`, yang tidak dibaca oleh `for` maupun `list`. Satu fungsi sebaiknya memilih salah satu peran, mengembalikan hasil dengan `return`, atau memberikannya satu per satu dengan `yield`.',
      ),
      callout(
        'tip',
        'Kapan memilih generator',
        'Pilih generator bila datanya besar atau tanpa akhir dan dibaca sekali dari awal. Pilih list bila datanya kecil, dibaca berkali-kali, atau butuh len dan indeks.',
      ),

      references(
        {
          label: 'Classes: Generators',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#generators',
          source: 'Python',
        },
        {
          label: 'Classes: Generator Expressions',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#generator-expressions',
          source: 'Python',
        },
        {
          label: 'Glossary: generator iterator',
          href: 'https://docs.python.org/3.14/glossary.html#term-generator-iterator',
          source: 'Python',
        },
        {
          label: 'Yield expressions',
          href: 'https://docs.python.org/3.14/reference/expressions.html#yield-expressions',
          source: 'Python',
          note: 'Kapan eksekusi generator dimulai dan berhenti',
        },
        {
          label: 'Generator Types',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#generator-types',
          source: 'Python',
        },
        {
          label: 'StopIteration',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#StopIteration',
          source: 'Python',
          note: 'Diubah menjadi RuntimeError di dalam generator',
        },
        {
          label: 'sys.getsizeof',
          href: 'https://docs.python.org/3.14/library/sys.html#sys.getsizeof',
          source: 'Python',
        },
        {
          label: 'Functional Programming HOWTO: Generators',
          href: 'https://docs.python.org/3.14/howto/functional.html#generators',
          source: 'Python',
        },
        {
          label: 'PEP 479: Change StopIteration handling inside generators',
          href: 'https://peps.python.org/pep-0479/',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'itertools',
    'itertools untuk Aliran Data',
    13,
    'Alat siap pakai dari modul itertools untuk bentuk-bentuk aliran data yang sering muncul, count dan islice untuk memotong, chain untuk menyambung, groupby yang butuh data terurut, accumulate dan pairwise untuk total berjalan dan selisih, batched untuk membagi, product untuk kombinasi paket, lalu laporan setoran per jam.',
    [
      p(
        'Setelah sub-bab 1.2, Dimas menulis generator untuk hampir semua hal. Satu untuk mengambil sepuluh nomor antrean pertama, satu untuk menyambung pesanan pagi dan sore, satu lagi untuk membagi pesanan ke struk dapur berisi tiga item. Setiap generator hanya lima baris, tetapi bentuknya terasa berulang, dan ia mulai curiga orang lain pasti sudah menulisnya.',
      ),
      p(
        'Dugaannya benar. Modul `itertools` dari standard library berisi kumpulan iterator siap pakai untuk bentuk aliran data yang paling sering muncul. Dokumentasinya menyebut alat-alat ini cepat, hemat memori, dan dirancang untuk digabung satu sama lain. Sub-bab ini memilih yang paling berguna untuk program seperti kasir Kopi Pagi, lalu memakainya untuk laporan setoran per jam.',
      ),

      terms(
        {
          term: '`itertools`',
          meaning:
            'Modul standard library berisi fungsi pembuat iterator. Semua hasilnya iterator yang lazy dan habis sekali jalan, seperti generator di sub-bab 1.2.',
        },
        {
          term: '`islice`',
          meaning:
            'Potongan seperti slice `[awal:akhir:langkah]`, tetapi untuk iterator apa pun, termasuk generator tanpa akhir. Indeks negatif tidak didukung.',
        },
        {
          term: '`groupby`',
          meaning:
            'Pengelompokan isi yang berurutan dengan kunci yang sama. Dokumentasinya menyebut data biasanya perlu diurutkan dulu dengan kunci yang sama.',
        },
        {
          term: 'total berjalan (running total)',
          meaning:
            'Jumlah yang bertambah dari isi ke isi, seperti setoran sampai jam ini. `accumulate` menghitungnya.',
        },
        {
          term: 'produk kartesius (Cartesian product)',
          meaning:
            'Semua pasangan yang bisa dibentuk dari dua daftar atau lebih, seperti setiap kopi dengan setiap makanan. `product` menghasilkannya.',
        },
      ),

      h2('1. count dan islice untuk memotong'),
      code(
        'python',
        `
        from itertools import count, islice

        nomor = (f"A{n:03d}" for n in count(1))
        print(list(islice(nomor, 3)))
        print(list(islice(nomor, 2)))

        menu = ["Kopi susu", "Latte", "Teh tarik", "Roti bakar", "Croissant"]
        print(list(islice(menu, 1, 4)))
        print(list(islice(menu, 0, None, 2)))
        `,
        { filename: 'potong.py' },
      ),
      code(
        'text',
        `
        $ python potong.py
        ['A001', 'A002', 'A003']
        ['A004', 'A005']
        ['Latte', 'Teh tarik', 'Roti bakar']
        ['Kopi susu', 'Teh tarik', 'Croissant']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`count(1)` adalah iterator angka tanpa akhir yang dimulai dari 1, pengganti `while True` di generator nomor antrean sub-bab 1.2. Karena generator tanpa akhir tidak bisa di-slice dengan kurung siku, `islice(nomor, 3)` mengambil tiga isi pertamanya. Panggilan kedua melanjutkan dari A004, karena `nomor` adalah iterator yang mengingat posisinya.',
      ),
      p(
        '`islice` juga menerima awal, akhir, dan langkah seperti slice biasa. `islice(menu, 1, 4)` sama dengan `menu[1:4]`, dan `None` sebagai akhir berarti sampai habis. Untuk list, slice biasa lebih ringkas. `islice` berguna untuk iterator yang tidak bisa di-slice, seperti file dan generator.',
      ),

      h2('2. chain untuk menyambung'),
      code(
        'python',
        `
        from itertools import chain

        pagi = ["KP-01", "MK-05", "KP-01"]
        sore = ["KP-03", "KP-01"]
        for kode in chain(pagi, sore):
            print(kode, end=" ")
        print()

        per_meja = [["KP-01", "MK-05"], ["KP-03"], ["KP-01", "KP-04"]]
        print(list(chain.from_iterable(per_meja)))
        `,
        { filename: 'sambung.py' },
      ),
      code(
        'text',
        `
        $ python sambung.py
        KP-01 MK-05 KP-01 KP-03 KP-01
        ['KP-01', 'MK-05', 'KP-03', 'KP-01', 'KP-04']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`chain(pagi, sore)` memberi isi `pagi` sampai habis, lalu isi `sore`, tanpa membuat list gabungan seperti `pagi + sore`. Dokumentasinya menyebut chain menggabungkan beberapa sumber data menjadi satu iterator. `chain.from_iterable` menerima satu iterable yang isinya iterable, seperti list pesanan per meja, lalu meratakannya menjadi satu aliran kode menu.',
      ),

      h2('3. groupby untuk mengelompokkan'),
      code(
        'python',
        `
        from itertools import groupby

        transaksi = [
            ("07", "KP-01"), ("07", "MK-05"), ("08", "KP-03"),
            ("07", "KP-01"), ("08", "KP-01"), ("09", "KP-04"),
        ]


        def jam(t):
            return t[0]


        print("Tanpa diurutkan:")
        for j, grup in groupby(transaksi, key=jam):
            print(" ", j, [kode for _, kode in grup])

        print("Diurutkan dulu:")
        for j, grup in groupby(sorted(transaksi, key=jam), key=jam):
            print(" ", j, [kode for _, kode in grup])
        `,
        { filename: 'per_jam.py' },
      ),
      code(
        'text',
        `
        $ python per_jam.py
        Tanpa diurutkan:
          07 ['KP-01', 'MK-05']
          08 ['KP-03']
          07 ['KP-01']
          08 ['KP-01']
          09 ['KP-04']
        Diurutkan dulu:
          07 ['KP-01', 'MK-05', 'KP-01']
          08 ['KP-03', 'KP-01']
          09 ['KP-04']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Hasil pertama memperlihatkan sifat `groupby` yang paling sering mengejutkan. Ia membuat kelompok baru setiap kali kuncinya berubah, sehingga jam 07 muncul dua kali karena transaksi jam 07 tidak bersebelahan. Dokumentasinya menyamakannya dengan perintah uniq di Unix, dan menyebutnya berbeda dari GROUP BY di SQL yang mengelompokkan semua isi yang sama di mana pun letaknya.',
      ),
      p(
        'Perbaikannya mengurutkan data lebih dulu dengan fungsi kunci yang sama, `sorted(transaksi, key=jam)`. Setelah itu setiap jam muncul tepat sekali. `sorted` di Python bersifat stabil, sehingga urutan transaksi di dalam satu jam tetap seperti aslinya. Fungsi `jam` ditulis sekali dan dipakai di kedua tempat, supaya kunci pengurutan dan kunci pengelompokan tidak mungkin berbeda.',
      ),

      h2('4. accumulate dan pairwise'),
      code(
        'python',
        `
        from itertools import accumulate, pairwise

        setoran_per_jam = [54000, 36000, 128000, 22000]
        print(list(accumulate(setoran_per_jam)))
        print(list(accumulate(setoran_per_jam, max)))

        stok_croissant = [40, 34, 25, 25, 11]
        print(list(pairwise(stok_croissant)))
        print([sebelum - sesudah for sebelum, sesudah in pairwise(stok_croissant)])
        `,
        { filename: 'berjalan.py' },
      ),
      code(
        'text',
        `
        $ python berjalan.py
        [54000, 90000, 218000, 240000]
        [54000, 54000, 128000, 128000]
        [(40, 34), (34, 25), (25, 25), (25, 11)]
        [6, 9, 0, 14]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`accumulate` memberi total berjalan, setoran sampai jam pertama, sampai jam kedua, dan seterusnya. Dokumentasinya menyebut fungsi bawaannya penjumlahan, dan fungsi lain yang menerima dua argumen bisa diberikan. Dengan `max`, hasilnya setoran terbesar sejauh ini.',
      ),
      p(
        '`pairwise` memberi pasangan isi yang bersebelahan dan saling tumpang, sehingga lima catatan stok menghasilkan empat pasangan. Dokumentasinya menyebut jumlah pasangannya satu lebih sedikit dari jumlah isi. Dari pasangan itu, selisihnya adalah croissant yang terjual di antara dua catatan stok. `pairwise` tersedia sejak Python 3.10.',
      ),

      h2('5. batched untuk membagi'),
      code(
        'python',
        `
        from itertools import batched

        pesanan = ["KP-01", "MK-05", "KP-03", "KP-01", "KP-04", "MK-05", "KP-01"]
        for nomor, isi in enumerate(batched(pesanan, 3), start=1):
            print(f"Struk dapur {nomor}:", isi)
        `,
        { filename: 'struk_dapur.py' },
      ),
      code(
        'text',
        `
        $ python struk_dapur.py
        Struk dapur 1: ('KP-01', 'MK-05', 'KP-03')
        Struk dapur 2: ('KP-01', 'KP-04', 'MK-05')
        Struk dapur 3: ('KP-01',)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dapur Kopi Pagi hanya bisa membaca tiga item per struk. `batched(pesanan, 3)` membagi aliran pesanan menjadi tuple berisi tiga, dan dokumentasinya menyebut kelompok terakhir boleh lebih pendek, seperti struk dapur 3 yang hanya berisi satu item. `batched` baru ada sejak Python 3.12. Python 3.11 menolak `from itertools import batched` dengan `ImportError`, terbukti dengan menjalankannya, sehingga untuk versi lama kamu perlu menulis generator sendiri.',
      ),

      h2('6. product untuk kombinasi paket'),
      code(
        'python',
        `
        from itertools import product

        kopi = ["Kopi susu", "Latte"]
        makanan = ["Roti bakar", "Croissant", "Donat"]
        paket = list(product(kopi, makanan))
        print(len(paket), "paket")
        for k, m in paket[:4]:
            print(f"  {k} dengan {m}")
        `,
        { filename: 'paket.py' },
      ),
      code(
        'text',
        `
        $ python paket.py
        6 paket
          Kopi susu dengan Roti bakar
          Kopi susu dengan Croissant
          Kopi susu dengan Donat
          Latte dengan Roti bakar
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`product(kopi, makanan)` memasangkan setiap kopi dengan setiap makanan, dua kali tiga menjadi enam paket. Ini sama dengan dua `for` bersarang, hanya lebih ringkas. Jumlahnya tumbuh cepat. Sepuluh kopi dan dua puluh makanan sudah menjadi dua ratus paket, jadi hitung dulu jumlahnya sebelum mengubah hasil `product` menjadi list.',
      ),
      code(
        'text',
        `
        >>> from itertools import combinations, takewhile, zip_longest
        >>> list(zip_longest(["KP-01", "MK-05", "KP-03"], [2, 1], fillvalue=0))
        [('KP-01', 2), ('MK-05', 1), ('KP-03', 0)]
        >>> list(takewhile(lambda h: h < 20000, [15000, 18000, 22000, 12000]))
        [15000, 18000]
        >>> list(combinations(["Kopi susu", "Latte", "Teh tarik"], 2))
        [('Kopi susu', 'Latte'), ('Kopi susu', 'Teh tarik'), ('Latte', 'Teh tarik')]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tiga alat lain ini juga sering terpakai. `zip_longest` seperti `zip` tetapi berjalan sampai daftar terpanjang habis dan mengisi yang kurang dengan `fillvalue`. `takewhile` mengambil isi selama syaratnya benar dan berhenti di isi pertama yang gagal, sehingga 12000 di akhir tidak ikut walaupun di bawah 20000. `combinations` memberi pasangan tanpa memperhatikan urutan, berbeda dengan `product`. Daftar lengkapnya ada di dokumentasi `itertools`.',
      ),

      h2('Coba sendiri'),
      p('Tebak dua baris yang dicetak program berikut. Ingat cara `groupby` membuat kelompok.'),
      code(
        'python',
        `
        from itertools import groupby

        kode = ["KP", "KP", "MK", "KP", "KP", "KP"]
        print([k for k, _ in groupby(kode)])
        print([(k, len(list(g))) for k, g in groupby(kode)])
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        ['KP', 'MK', 'KP']
        [('KP', 2), ('MK', 1), ('KP', 3)]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Datanya tidak diurutkan, sehingga `groupby` membuat tiga kelompok, KP, MK, lalu KP lagi. Baris kedua menghitung isi setiap kelompok dengan `len(list(g))`, karena kelompok dari `groupby` adalah iterator yang tidak punya `len`.',
      ),

      h2('Rangkuman'),
      ul(
        'Semua hasil `itertools` adalah iterator yang lazy dan habis sekali jalan.',
        '`islice` memotong iterator apa pun, termasuk `count` dan generator tanpa akhir, tetapi tanpa indeks negatif.',
        '`chain` menyambung beberapa sumber tanpa membuat list gabungan.',
        '`groupby` hanya mengelompokkan isi yang bersebelahan, jadi urutkan dulu dengan fungsi kunci yang sama.',
        '`accumulate`, `pairwise`, `batched`, dan `product` menggantikan generator kecil yang sering ditulis ulang.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin setoran per jam beserta total sampai jam itu, supaya bisa mencocokkannya dengan uang di laci setiap jam. Ekspor dari mesin kasir tidak selalu urut waktu, karena transaksi yang dibatalkan lalu diulang tercatat belakangan, seperti T005 di bawah.',
      ),
      code(
        'text',
        `
        id,waktu,total
        T001,07:05,54000
        T002,07:40,36000
        T003,08:10,128000
        T005,07:55,22000
        T004,08:30,40000
        T006,09:15,18000
        T007,09:50,94000
        `,
        { filename: 'transaksi.csv' },
      ),
      code(
        'python',
        `
        import csv
        from itertools import accumulate, groupby


        def jam(t):
            return t["waktu"][:2]


        with open("transaksi.csv", newline="", encoding="utf-8") as f:
            transaksi = sorted(csv.DictReader(f), key=jam)

        per_jam = [(j, sum(int(t["total"]) for t in grup)) for j, grup in groupby(transaksi, key=jam)]
        kumulatif = accumulate(total for _, total in per_jam)
        print("Jam    Setoran  Sampai kini")
        for (j, total), sampai_kini in zip(per_jam, kumulatif):
            print(f"{j}.00  {total:>7}  {sampai_kini:>11}")
        `,
        { filename: 'setoran_per_jam.py' },
      ),
      code(
        'text',
        `
        $ python setoran_per_jam.py
        Jam    Setoran  Sampai kini
        07.00   112000       112000
        08.00   168000       280000
        09.00   112000       392000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Transaksi diurutkan dengan kunci `jam` sebelum dikelompokkan, sehingga T005 pukul 07.55 masuk ke kelompok 07 walaupun di file letaknya sesudah transaksi jam 08. Tanpa `sorted`, jam 07 akan muncul dua kali dan Bu Rina melihat dua baris untuk jam yang sama. `groupby` dan `sum` menghasilkan setoran per jam, lalu `accumulate` menghitung total sampai kini, dan `zip` menyejajarkan keduanya untuk dicetak.',
      ),
      p(
        'Satu hal sengaja dibiarkan. `sorted` membaca semua transaksi ke list, karena data harus lengkap sebelum bisa diurutkan. Untuk ekspor satu hari hal ini wajar. Sub-bab 1.4 memperlihatkan pilihan lain untuk ekspor yang sangat besar, yaitu menjumlahkan per jam dengan dict tanpa perlu mengurutkan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from itertools import groupby

        transaksi = [("07", "KP-01"), ("07", "MK-05"), ("08", "KP-03"), ("09", "KP-04")]
        per_jam = {j: grup for j, grup in groupby(transaksi, key=lambda t: t[0])}
        print(list(per_jam))
        print(list(per_jam["07"]))

        per_jam = {j: list(grup) for j, grup in groupby(transaksi, key=lambda t: t[0])}
        print(per_jam["07"])
        `,
        { filename: 'simpan_grup.py' },
      ),
      code(
        'text',
        `
        $ python simpan_grup.py
        ['07', '08', '09']
        []
        [('07', 'KP-01'), ('07', 'MK-05')]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dict pertama berisi ketiga jam, tetapi kelompok jam 07 kosong saat dibaca. Dokumentasi `groupby` menjelaskan bahwa setiap kelompok berbagi iterator sumber yang sama dengan `groupby`, sehingga begitu `groupby` maju ke kelompok berikutnya, kelompok sebelumnya tidak terlihat lagi. Dict comprehension memajukan `groupby` sampai habis sebelum kamu sempat membaca kelompok apa pun. Perbaikannya menyimpan setiap kelompok sebagai list saat itu juga, `list(grup)`, seperti yang dianjurkan dokumentasinya.',
      ),
      code(
        'text',
        `
        >>> from itertools import batched, islice
        >>> pesanan = ["KP-01", "MK-05", "KP-03", "KP-01"]
        >>> list(batched(pesanan, 3, strict=True))
        Traceback (most recent call last):
          File "<python-input-2>", line 1, in <module>
            list(batched(pesanan, 3, strict=True))
            ~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        ValueError: batched(): incomplete batch
        >>> list(islice(pesanan, -2, None))
        Traceback (most recent call last):
          File "<python-input-3>", line 1, in <module>
            list(islice(pesanan, -2, None))
                 ~~~~~~^^^^^^^^^^^^^^^^^^^
        ValueError: Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`strict=True` meminta `batched` menolak kelompok terakhir yang tidak penuh, berguna bila data seharusnya selalu datang berpasangan atau bertiga, sehingga kekurangannya berarti ada yang hilang. Pilihan ini baru ada sejak Python 3.13, dan Python 3.12 menolaknya dengan `TypeError`, terbukti dengan menjalankannya. Pesan kedua menegaskan bahwa `islice` tidak menerima indeks negatif. Iterator tidak tahu panjangnya sebelum dibaca sampai habis, sehingga dua terakhir tidak bisa dihitung dari belakang. Untuk list, pakai slice biasa `pesanan[-2:]`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Kunci yang sama muncul dua kali di hasil `groupby`',
            'Data belum diurutkan dengan kunci itu',
            '`sorted(data, key=kunci)` lebih dulu',
          ],
          [
            'Kelompok dari `groupby` kosong saat dibaca belakangan',
            '`groupby` sudah maju ke kelompok lain',
            'Simpan setiap kelompok dengan `list(grup)` saat itu juga',
          ],
          [
            '`ValueError: batched(): incomplete batch`',
            '`strict=True` dan kelompok terakhir tidak penuh',
            'Periksa datanya, atau buang `strict` bila boleh tidak penuh',
          ],
          [
            '`ValueError: Indices for islice() must be None or an integer`',
            'Indeks negatif di `islice`',
            'Pakai slice biasa untuk list',
          ],
          [
            "`ImportError: cannot import name 'batched'`",
            'Python lebih lama dari 3.12',
            'Naikkan versi Python, atau tulis generator sendiri',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `groupby` seperti GROUP BY di SQL',
            'Namanya mirip dan tugasnya terdengar sama',
            'Hanya isi yang bersebelahan yang dikelompokkan',
          ],
          [
            'Mengurutkan dengan kunci yang berbeda dari kunci `groupby`',
            'Datanya sudah terlihat urut',
            'Urutan satu kunci belum tentu urutan kunci lain',
          ],
          [
            'Mengubah hasil `product` dari daftar besar menjadi list',
            'Biasanya hasil iterator diubah ke list',
            'Jumlah kombinasi berlipat, memori cepat habis',
          ],
          [
            'Membaca hasil `itertools` dua kali',
            'Hasilnya terlihat seperti list saat dicetak',
            'Semua hasilnya iterator yang habis sekali jalan',
          ],
        ],
      ),
      p(
        'Dua baris pertama tabel berasal dari sumber yang sama. `groupby` tidak pernah melihat isi yang jauh dari isi sekarang, ia hanya membandingkan dengan tetangganya. Kebiasaan yang aman adalah menulis fungsi kunci sekali, seperti `jam`, lalu memakainya untuk `sorted` dan `groupby` sekaligus.',
      ),
      callout(
        'info',
        'Untuk data yang tidak perlu diurutkan',
        'Bila tujuannya hanya menjumlahkan per kunci, `Counter` atau `defaultdict` dari sub-bab 5.1 Python Menengah tidak butuh data terurut. `groupby` unggul saat data memang sudah urut, seperti ekspor yang diurutkan waktu.',
      ),

      references(
        {
          label: 'itertools',
          href: 'https://docs.python.org/3.14/library/itertools.html',
          source: 'Python',
        },
        {
          label: 'itertools.groupby',
          href: 'https://docs.python.org/3.14/library/itertools.html#itertools.groupby',
          source: 'Python',
          note: 'Data perlu diurutkan dengan kunci yang sama',
        },
        {
          label: 'itertools.islice',
          href: 'https://docs.python.org/3.14/library/itertools.html#itertools.islice',
          source: 'Python',
        },
        {
          label: 'itertools.batched',
          href: 'https://docs.python.org/3.14/library/itertools.html#itertools.batched',
          source: 'Python',
          note: 'Baru di 3.12, strict baru di 3.13',
        },
        {
          label: 'itertools.accumulate',
          href: 'https://docs.python.org/3.14/library/itertools.html#itertools.accumulate',
          source: 'Python',
        },
        {
          label: 'itertools.pairwise',
          href: 'https://docs.python.org/3.14/library/itertools.html#itertools.pairwise',
          source: 'Python',
        },
        {
          label: 'Sorting Techniques: Sort Stability and Complex Sorts',
          href: 'https://docs.python.org/3.14/howto/sorting.html#sort-stability-and-complex-sorts',
          source: 'Python',
        },
        {
          label: 'Functional Programming HOWTO: The itertools module',
          href: 'https://docs.python.org/3.14/howto/functional.html#the-itertools-module',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'praktik-pipeline',
    'Praktik: Pipeline Laporan Setahun',
    14,
    'Menyusun laporan dari ekspor setahun berisi 100.000 baris sebagai pipeline tiga generator yang membaca file satu kali jalan, mengukur puncak memorinya dengan tracemalloc dibanding versi list, menambah tahap penyaring, menggabungkan beberapa file harian dengan chain, dan membaca traceback yang melewati beberapa tahap.',
    [
      p(
        'Menjelang tutup buku, Bu Rina meminta laporan setahun, total penjualan, jam tersibuk, dan tiga menu terlaris. Ekspornya berisi 100.000 transaksi. Program laporan dari Python Menengah membaca semua transaksi ke list lebih dulu, cara yang wajar untuk ekspor satu hari dengan puluhan baris, tetapi Dimas ingin tahu berapa memori yang dipakainya untuk setahun penuh, dan apakah ada cara yang lebih hemat.',
      ),
      p(
        'Praktik ini menutup Bab 1 dengan menyusun laporan sebagai pipeline generator dari sub-bab 1.2, dibantu `itertools` dari sub-bab 1.3. Tiga janji sebelumnya ditepati di sini, yaitu menghitung beberapa ringkasan dalam satu kali jalan (sub-bab 1.1), mengukur memori seluruh isinya dengan `tracemalloc` (sub-bab 1.2), dan menjumlahkan per jam dengan dict tanpa mengurutkan data (sub-bab 1.3).',
      ),

      terms(
        {
          term: 'pipeline',
          meaning:
            'Rangkaian tahap yang masing-masing menerima aliran data dari tahap sebelumnya, mengolahnya, lalu meneruskannya. Di sini setiap tahap adalah generator.',
        },
        {
          term: 'satu kali jalan (single pass)',
          meaning:
            'Membaca data dari awal sampai akhir tepat sekali sambil menghitung semua yang dibutuhkan, alih-alih membacanya berulang untuk setiap ringkasan.',
        },
        {
          term: 'puncak memori (peak memory)',
          meaning:
            'Memori terbesar yang pernah dipakai sepanjang sebuah proses berjalan. Puncak inilah yang menentukan apakah program muat di komputer yang menjalankannya.',
        },
        {
          term: '`tracemalloc`',
          meaning:
            'Modul standard library yang dokumentasinya sebut alat debug untuk melacak blok memori yang dialokasikan Python, termasuk ukuran saat ini dan puncaknya.',
        },
      ),

      h2('1. Rancangan pipeline'),
      table(
        ['Tahap', 'Masuk', 'Keluar', 'Tugas'],
        [
          [
            '`baca_baris`',
            'Path file',
            'dict per baris',
            'Membaca CSV dan mencatat letak setiap baris',
          ],
          [
            '`transaksi_sah`',
            'dict per baris',
            'tuple angka',
            'Mengubah teks menjadi angka dan melewati baris rusak',
          ],
          [
            '`ringkas`',
            'tuple angka',
            'total, per jam, porsi',
            'Menghitung semua ringkasan dalam satu kali jalan',
          ],
        ],
      ),
      p(
        'Dua tahap pertama adalah generator, sehingga setiap baris mengalir dari file ke `ringkas` satu per satu dan langsung dilupakan setelah dihitung. Tahap terakhir bukan generator, karena tugasnya mengubah aliran menjadi beberapa angka. Pembagian ini juga membuat setiap tahap bisa diganti atau ditambah tanpa menyentuh tahap lain, seperti yang terlihat di bagian 5.',
      ),

      h2('2. Ekspor setahun'),
      p(
        'Ekspor sungguhan Kopi Pagi tidak bisa dimuat di sini, jadi program berikut membuat ekspor tiruan dengan alat dari sub-bab 1.3. `cycle` mengulang daftar menu dan jumlah tanpa akhir, `count` memberi nomor transaksi, dan `islice` memotongnya tepat 100.000 baris. Setiap baris ke-25.000 sengaja diberi jumlah dua dalam huruf, supaya pipeline punya baris rusak untuk dilewati.',
      ),
      code(
        'python',
        `
        """Buat ekspor transaksi tiruan setahun berisi 100.000 baris untuk latihan."""
        import csv
        from itertools import count, cycle, islice
        from pathlib import Path

        MENU = cycle([("KP-01", 18000), ("MK-05", 15000), ("KP-03", 22000), ("KP-01", 18000), ("KP-04", 20000)])
        JUMLAH = cycle([1, 2, 1, 3, 1, 2])
        PATH = Path("ekspor-setahun.csv")

        with open(PATH, "w", newline="", encoding="utf-8") as f:
            tulis = csv.writer(f)
            tulis.writerow(["id", "jam", "kode", "jumlah", "harga"])
            for n, (kode, harga), jumlah in islice(zip(count(1), MENU, JUMLAH), 100_000):
                jam = 7 + n * 7 % 15
                tulis.writerow([f"T{n:06d}", jam, kode, "dua" if n % 25_000 == 0 else jumlah, harga])

        ukuran = f"{PATH.stat().st_size:,}".replace(",", ".")
        print(f"{PATH} ditulis, {ukuran} byte")
        with open(PATH, encoding="utf-8") as f:
            for baris in islice(f, 4):
                print(" ", baris.rstrip())
        `,
        { filename: 'buat_ekspor.py' },
      ),
      code(
        'text',
        `
        $ python buat_ekspor.py
        ekspor-setahun.csv ditulis, 2.580.036 byte
          id,jam,kode,jumlah,harga
          T000001,14,KP-01,1,18000
          T000002,21,MK-05,2,15000
          T000003,13,KP-03,1,22000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File-nya sekitar 2,6 juta byte. `islice(f, 4)` mengambil empat baris pertama lalu berhenti, tanpa mengulang sisa file, karena file adalah iterator seperti yang dibahas di sub-bab 1.1.',
      ),

      h2('3. Pipeline tiga tahap'),
      code(
        'python',
        `
        """Laporan setahun sebagai pipeline generator, satu kali jalan dari file."""
        import csv
        import logging
        from collections import Counter, defaultdict
        from pathlib import Path

        logging.basicConfig(format="%(levelname)s %(message)s")
        logger = logging.getLogger(__name__)


        def baca_baris(path):
            """Tahap 1: beri setiap baris CSV sebagai dict, lengkap dengan letaknya."""
            path = Path(path)
            with open(path, newline="", encoding="utf-8") as f:
                for nomor, baris in enumerate(csv.DictReader(f), start=2):
                    baris["letak"] = f"{path.name} baris {nomor}"
                    yield baris


        def transaksi_sah(baris):
            """Tahap 2: ubah teks menjadi angka, lewati baris yang rusak."""
            for b in baris:
                try:
                    jumlah = int(b["jumlah"])
                    yield int(b["jam"]), b["kode"], jumlah, jumlah * int(b["harga"])
                except ValueError:
                    logger.warning("%s dilewati, jumlah %r", b["letak"], b["jumlah"])


        def ringkas(transaksi):
            """Tahap 3: hitung semua ringkasan dalam satu kali jalan."""
            total = 0
            per_jam = defaultdict(int)
            porsi = Counter()
            for jam, kode, jumlah, subtotal in transaksi:
                total += subtotal
                per_jam[jam] += subtotal
                porsi[kode] += jumlah
            return total, per_jam, porsi


        def rupiah(nilai):
            return f"{nilai:,}".replace(",", ".")


        if __name__ == "__main__":
            total, per_jam, porsi = ringkas(transaksi_sah(baca_baris("ekspor-setahun.csv")))
            jam_sibuk = max(per_jam, key=per_jam.get)
            print("Total penjualan :", rupiah(total))
            print(f"Jam tersibuk    : {jam_sibuk:02d}.00, {rupiah(per_jam[jam_sibuk])}")
            print("Tiga terlaris   :", porsi.most_common(3))
        `,
        { filename: 'laporan_setahun.py' },
      ),
      code(
        'text',
        `
        $ python laporan_setahun.py
        WARNING ekspor-setahun.csv baris 25001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 50001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 75001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 100001 dilewati, jumlah 'dua'
        Total penjualan : 3.099.807.000
        Jam tersibuk    : 08.00, 293.304.000
        Tiga terlaris   : [('KP-01', 66667), ('MK-05', 33333), ('KP-03', 33333)]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`baca_baris` memakai `yield` di dalam `with`, pelajaran dari bagian Saat error-nya muncul sub-bab 1.2, sehingga file tetap terbuka sampai baris terakhir. Setiap baris diberi kunci `letak` berisi nama file dan nomor barisnya, dihitung mulai 2 karena baris 1 adalah header. `transaksi_sah` mengubah teks menjadi angka dan mencatat peringatan untuk baris yang gagal, lalu melanjutkan ke baris berikutnya.',
      ),
      p(
        '`ringkas` menepati janji sub-bab 1.1. Total, penjualan per jam, dan porsi per menu dihitung bersama di dalam satu `for`, sehingga file hanya dibaca sekali. Penjualan per jam memakai `defaultdict(int)` dari sub-bab 5.1 Python Menengah, yang tidak butuh data terurut, menepati janji sub-bab 1.3. `rupiah` memformat angka di fungsinya sendiri, karena `.replace(",", ".")` pada seluruh kalimat juga akan mengganti koma sesudah 08.00, kesalahan yang sama dengan sub-bab 5.3 Python Menengah.',
      ),

      h2('4. Mengukur memori'),
      code(
        'python',
        `
        """Bandingkan puncak memori versi list dengan versi pipeline generator."""
        import csv
        import tracemalloc

        from laporan_setahun import baca_baris, ringkas, transaksi_sah


        def versi_list(path):
            with open(path, newline="", encoding="utf-8") as f:
                semua = list(csv.DictReader(f))
            sah = []
            for b in semua:
                try:
                    jumlah = int(b["jumlah"])
                    sah.append((int(b["jam"]), b["kode"], jumlah, jumlah * int(b["harga"])))
                except ValueError:
                    pass
            return ringkas(sah)


        def versi_pipeline(path):
            return ringkas(transaksi_sah(baca_baris(path)))


        tracemalloc.start()
        for nama, fungsi in [("list", versi_list), ("pipeline", versi_pipeline)]:
            tracemalloc.reset_peak()
            total, _, _ = fungsi("ekspor-setahun.csv")
            _, puncak = tracemalloc.get_traced_memory()
            print(f"{nama:<8}  total {total}  puncak memori {puncak / 1_000_000:.1f} MB")
        tracemalloc.stop()
        `,
        { filename: 'ukur_memori.py' },
      ),
      code(
        'text',
        `
        $ python ukur_memori.py
        list      total 3099807000  puncak memori 48.6 MB
        WARNING ekspor-setahun.csv baris 25001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 50001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 75001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 100001 dilewati, jumlah 'dua'
        pipeline  total 3099807000  puncak memori 0.4 MB
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`tracemalloc.start()` mulai melacak setiap blok memori yang dialokasikan Python. Sebelum setiap versi, `reset_peak` menyetel puncaknya ke ukuran saat ini, lalu `get_traced_memory` memberi pasangan ukuran saat ini dan puncak sejak reset terakhir. Dokumentasinya menyebut `reset_peak` tersedia sejak Python 3.9, dan bahwa ia tidak menghapus jejak lain, hanya angka puncaknya.',
      ),
      p(
        'Kedua versi memberi total yang sama persis, tetapi versi list mencapai puncak 48,6 MB karena seratus ribu dict harus ada di memori sekaligus. Versi pipeline cukup 0,4 MB, karena pada satu saat hanya satu baris yang sedang diolah. Angka ini mengukur seluruh isi, termasuk string dan dict di dalam list, berbeda dengan `sys.getsizeof` di sub-bab 1.2 yang hanya mengukur objek list-nya. Saat program yang sama dicoba dengan ekspor 200.000 baris, versi list naik menjadi 97,3 MB, sedangkan versi pipeline tetap 0,4 MB.',
      ),
      p(
        'Peringatan baris rusak hanya muncul sekali, di antara dua baris hasil, karena versi list di program ini sengaja menelan `ValueError` dengan `pass`. Itu juga pengingat bahwa dua versi program yang seharusnya sama bisa berbeda di hal kecil, jadi bandingkan keluarannya, bukan hanya totalnya.',
      ),

      h2('5. Menambah tahap baru'),
      code(
        'python',
        `
        from laporan_setahun import baca_baris, ringkas, rupiah, transaksi_sah


        def hanya_kopi(transaksi):
            """Tahap tambahan: teruskan transaksi kopi saja."""
            return (t for t in transaksi if t[1].startswith("KP"))


        total, per_jam, porsi = ringkas(hanya_kopi(transaksi_sah(baca_baris("ekspor-setahun.csv"))))
        print("Penjualan kopi:", rupiah(total))
        print("Menu kopi     :", sorted(porsi))
        `,
        { filename: 'laporan_kopi.py' },
      ),
      code(
        'text',
        `
        $ python laporan_kopi.py
        WARNING ekspor-setahun.csv baris 25001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 50001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 75001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 100001 dilewati, jumlah 'dua'
        Penjualan kopi: 2.599.812.000
        Menu kopi     : ['KP-01', 'KP-03', 'KP-04']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bu Rina juga ingin laporan penjualan kopi saja. Tahap baru `hanya_kopi` disisipkan di antara `transaksi_sah` dan `ringkas` tanpa mengubah keduanya. Isinya cukup satu generator expression yang meneruskan transaksi berkode KP. Inilah keuntungan pipeline, setiap tahap hanya tahu bentuk data yang masuk dan keluar, sehingga tahap bisa disusun ulang seperti potongan pipa.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak urutan lima baris yang dicetak program berikut. Apakah semua a dicetak lebih dulu, baru semua b?',
      ),
      code(
        'python',
        `
        from itertools import islice


        def tahap_a(data):
            for x in data:
                print("a", x)
                yield x


        def tahap_b(data):
            for x in data:
                print("b", x)
                yield x * 10


        print(list(islice(tahap_b(tahap_a([1, 2, 3])), 2)))
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        a 1
        b 1
        a 2
        b 2
        [10, 20]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Data mengalir baris demi baris, bukan tahap demi tahap. Setiap kali `islice` meminta satu isi, `tahap_b` meminta satu isi dari `tahap_a`, sehingga a dan b bergantian. Setelah dua isi, `islice` berhenti meminta, jadi angka 3 tidak pernah dibaca, bahkan oleh `tahap_a`.',
      ),

      h2('Rangkuman'),
      ul(
        'Susun pengolahan data besar sebagai tahap-tahap generator, dengan tahap terakhir yang mengubah aliran menjadi hasil.',
        'Hitung semua ringkasan di dalam satu perulangan, supaya data cukup dibaca satu kali jalan.',
        'Ukur memori dengan `tracemalloc.start`, `reset_peak`, dan `get_traced_memory`, bukan dengan `sys.getsizeof`.',
        'Catat letak setiap baris di tahap yang membaca file, supaya pesan tetap benar setelah beberapa file digabung.',
        'Tahap baru disisipkan tanpa mengubah tahap lain, selama bentuk data masuk dan keluarnya tetap.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Untuk rapat mingguan, Bu Rina ingin laporan gabungan beberapa hari. Mesin kasir menyimpan satu file per hari di folder `harian`.',
      ),
      code(
        'text',
        `
        $ mkdir harian
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      code(
        'text',
        `
        id,jam,kode,jumlah,harga
        T001,7,KP-01,2,18000
        T002,8,MK-05,1,15000
        `,
        { filename: 'harian/2026-11-19.csv' },
      ),
      code(
        'text',
        `
        id,jam,kode,jumlah,harga
        T003,7,KP-03,1,22000
        T004,9,KP-01,3,18000
        `,
        { filename: 'harian/2026-11-20.csv' },
      ),
      code(
        'text',
        `
        id,jam,kode,jumlah,harga
        T005,8,KP-04,1,20000
        T006,8,KP-01,1,18000
        T007,10,MK-05,dua,15000
        `,
        { filename: 'harian/2026-11-21.csv' },
      ),
      code(
        'python',
        `
        from itertools import chain
        from pathlib import Path

        from laporan_setahun import baca_baris, ringkas, rupiah, transaksi_sah

        files = sorted(Path("harian").glob("*.csv"))
        print("Dibaca:", [p.name for p in files])
        semua_baris = chain.from_iterable(baca_baris(p) for p in files)
        total, per_jam, porsi = ringkas(transaksi_sah(semua_baris))
        print("Total tiga hari:", rupiah(total))
        print("Per jam        :", dict(sorted(per_jam.items())))
        `,
        { filename: 'laporan_mingguan.py' },
      ),
      code(
        'text',
        `
        $ python laporan_mingguan.py
        Dibaca: ['2026-11-19.csv', '2026-11-20.csv', '2026-11-21.csv']
        WARNING 2026-11-21.csv baris 4 dilewati, jumlah 'dua'
        Total tiga hari: 165.000
        Per jam        : {7: 58000, 8: 53000, 9: 54000}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`chain.from_iterable` dari sub-bab 1.3 menyambung pipeline tiap file menjadi satu aliran, sehingga `transaksi_sah` dan `ringkas` tidak perlu tahu ada tiga file. Generator expression `baca_baris(p) for p in files` juga lazy, sehingga file kedua baru dibuka setelah file pertama habis dibaca. Penjualan per jam dicetak lewat `sorted` supaya jamnya urut.',
      ),
      p(
        'Peringatannya menunjuk 2026-11-21.csv baris 4, tepat di baris yang rusak. Ini alasan nomor baris dicatat di `baca_baris`, bukan di `transaksi_sah`. Rancangan awal praktik ini menghitung nomor baris dengan `enumerate` di `transaksi_sah`, dan saat dicoba dengan tiga file, peringatannya menyebut baris 8, nomor urut di aliran gabungan yang tidak ada di file mana pun. Tahap yang membaca file adalah satu-satunya tahap yang tahu nama file dan nomor baris sebenarnya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        id,jam,kode,qty,harga
        T001,7,KP-01,2,18000
        `,
        { filename: 'ekspor-baru.csv' },
      ),
      code(
        'python',
        `
        from laporan_setahun import baca_baris, ringkas, transaksi_sah

        print(ringkas(transaksi_sah(baca_baris("ekspor-baru.csv"))))
        `,
        { filename: 'kolom_baru.py' },
      ),
      code(
        'text',
        `
        $ python kolom_baru.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kolom_baru.py", line 3, in <module>
            print(ringkas(transaksi_sah(baca_baris("ekspor-baru.csv"))))
                  ~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/laporan_setahun.py", line 35, in ringkas
            for jam, kode, jumlah, subtotal in transaksi:
                                               ^^^^^^^^^
          File "/home/dimas/belajar-python/laporan_setahun.py", line 24, in transaksi_sah
            jumlah = int(b["jumlah"])
                         ~^^^^^^^^^^
        KeyError: 'jumlah'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Mesin kasir versi baru menamai kolomnya qty, bukan jumlah. Traceback pipeline dibaca dari atas seperti biasa, dan setiap tahap yang sedang aktif muncul sebagai satu bagian. `ringkas` sedang meminta isi berikutnya di baris `for`, permintaan itu masuk ke `transaksi_sah`, dan di sanalah `b["jumlah"]` gagal dengan `KeyError`. Tahap yang salah adalah bagian paling bawah, tempat exception benar-benar muncul. `KeyError` tidak ditangkap `except ValueError`, sehingga pipeline berhenti, dan itu memang benar, karena kolom yang hilang berarti seluruh file salah format, bukan satu baris yang rusak.',
      ),
      code(
        'python',
        `
        from laporan_setahun import baca_baris, ringkas, transaksi_sah

        transaksi = transaksi_sah(baca_baris("harian/2026-11-19.csv"))
        print("Pertama:", ringkas(transaksi)[0])
        print("Kedua  :", ringkas(transaksi)[0])
        `,
        { filename: 'dua_kali.py' },
      ),
      code(
        'text',
        `
        $ python dua_kali.py
        Pertama: 51000
        Kedua  : 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Gejala sub-bab 1.1 muncul lagi dalam bentuk pipeline. `transaksi` adalah generator, dan `ringkas` pertama menghabiskannya, sehingga `ringkas` kedua menghitung nol transaksi tanpa error. Bila sebuah pipeline perlu dijalankan dua kali, buat pipeline baru dengan memanggil tahap-tahapnya lagi, atau hitung keduanya di `ringkas` yang sama.',
      ),
      code(
        'python',
        `
        import tracemalloc

        from laporan_setahun import baca_baris, ringkas, transaksi_sah

        ringkas(transaksi_sah(baca_baris("ekspor-setahun.csv")))
        print(tracemalloc.get_traced_memory())
        `,
        { filename: 'lupa_start.py' },
      ),
      code(
        'text',
        `
        $ python lupa_start.py
        WARNING ekspor-setahun.csv baris 25001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 50001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 75001 dilewati, jumlah 'dua'
        WARNING ekspor-setahun.csv baris 100001 dilewati, jumlah 'dua'
        (0, 0)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanpa `tracemalloc.start()`, tidak ada yang dilacak, sehingga `get_traced_memory` memberi pasangan nol. Angka nol ini mudah terbaca sebagai program yang sangat hemat. Panggil `tracemalloc.is_tracing()` bila ragu, yang bernilai False sebelum `start`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`KeyError: 'jumlah'` di tahap tengah",
            'Nama kolom di file berubah',
            'Periksa header di tahap pembaca, atau sesuaikan nama kolomnya',
          ],
          [
            'Ringkasan kedua bernilai nol',
            'Generator pipeline sudah dihabiskan',
            'Bangun ulang pipeline, atau hitung bersama di satu tahap',
          ],
          [
            'Puncak memori `(0, 0)`',
            '`tracemalloc.start()` belum dipanggil',
            'Panggil `start` sebelum mengukur',
          ],
          [
            'Nomor baris di peringatan tidak cocok dengan file',
            'Nomor dihitung sesudah beberapa file digabung',
            'Catat letak baris di tahap yang membaca file',
          ],
          [
            'Memori tetap besar walau memakai generator',
            'Ada `list` atau `sorted` di tengah pipeline',
            'Pindahkan tahap yang butuh semua data ke akhir, atau hindari',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyisipkan `list()` atau `sorted()` di tengah pipeline',
            'Memudahkan memeriksa isi tahap',
            'Seluruh data dimuat sekaligus dan penghematan memori hilang',
          ],
          [
            'Membaca file sekali untuk setiap ringkasan',
            'Setiap fungsi ringkasan jadi sederhana',
            'File besar dibaca berkali-kali, atau iteratornya sudah habis',
          ],
          [
            'Mengukur memori dengan `sys.getsizeof`',
            'Fungsinya bernama ukuran',
            'Hanya objek wadahnya yang diukur, bukan isinya',
          ],
          [
            'Menangkap semua exception di tahap pembaca',
            'Pipeline jadi tidak pernah berhenti',
            'Kolom yang hilang ikut ditelan, dan laporan diam-diam berisi nol',
          ],
        ],
      ),
      p(
        'Baris pertama tabel paling sering terjadi saat sedang mencari bug, misalnya `print(list(transaksi))` untuk melihat isi tahap tengah. Selain memuat semua data, `list` itu juga menghabiskan generatornya, sehingga tahap sesudahnya menerima aliran kosong. Untuk mengintip beberapa isi tanpa merusak pipeline, buat pipeline terpisah dan ambil beberapa isi pertamanya dengan `islice`.',
      ),
      callout(
        'info',
        'Bab 1 selesai',
        'Iterator, generator, dan itertools dipakai lagi di bab-bab berikutnya. Bab 2 membahas decorator dan context manager, dua alat yang dibangun di atas fungsi dan generator, termasuk `contextlib.contextmanager` yang membuat context manager dari sebuah generator.',
      ),

      references(
        {
          label: 'tracemalloc',
          href: 'https://docs.python.org/3.14/library/tracemalloc.html',
          source: 'Python',
        },
        {
          label: 'tracemalloc.get_traced_memory',
          href: 'https://docs.python.org/3.14/library/tracemalloc.html#tracemalloc.get_traced_memory',
          source: 'Python',
        },
        {
          label: 'tracemalloc.reset_peak',
          href: 'https://docs.python.org/3.14/library/tracemalloc.html#tracemalloc.reset_peak',
          source: 'Python',
          note: 'Tersedia sejak 3.9',
        },
        {
          label: 'itertools.chain.from_iterable',
          href: 'https://docs.python.org/3.14/library/itertools.html#itertools.chain.from_iterable',
          source: 'Python',
        },
        {
          label: 'collections.defaultdict',
          href: 'https://docs.python.org/3.14/library/collections.html#collections.defaultdict',
          source: 'Python',
        },
        {
          label: 'Functional Programming HOWTO: Generators',
          href: 'https://docs.python.org/3.14/howto/functional.html#generators',
          source: 'Python',
        },
      ),
    ],
  ),
];
