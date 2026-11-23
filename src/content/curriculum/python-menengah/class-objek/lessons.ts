import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Menengah — Chapter 4, six lessons.
 *
 * The program's own types: classes and instances, properties and the two other kinds of method,
 * special methods, inheritance next to composition, dataclasses, and enums. Exceptions that carry
 * their own attributes (promised in 2.3) and the transaction dataclass for the daily report
 * (promised in 3.6) land here.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python. A memory address such as
 * `0x7f...` changes on every run, and the runner masks it (planning.md, K4).
 */
export const lessons: LessonDraft[] = [
  written(
    'class-dan-instance',
    'Class dan Instance',
    13,
    'Membuat class sendiri dengan __init__ dan self, method yang bekerja dengan data objeknya, atribut instance dan class variable, jebakan list yang dipakai bersama, dan class Pesanan yang menjaga aturannya sendiri.',
    [
      p(
        'Sejak Python Dasar, satu menu Kopi Pagi disimpan sebagai tuple seperti `("Kopi susu", 18000)` atau dict seperti `{"nama": "Kopi susu", "harga": 18000}`. Program kasir Dimas kini berisi belasan fungsi yang semuanya menerima tuple atau dict itu, dan setiap fungsi harus ingat sendiri bahwa harga ada di posisi 1 atau di kunci `"harga"`. Satu salah ketik di nama kunci baru ketahuan saat programnya dijalankan.',
      ),
      p(
        'Tutorial resmi menyebut class sebagai cara menyatukan data dengan fungsi yang mengolahnya. Membuat class berarti membuat jenis objek baru, seperti int dan list yang sudah kamu pakai, sehingga program bisa punya objek `Menu` dan `Pesanan` sendiri. Sub-bab 2.3 sudah memakai class dalam bentuk paling sederhana untuk exception. Sub-bab ini membahas class secara utuh, dari `__init__` dan `self` sampai class variable beserta jebakannya.',
      ),

      terms(
        {
          term: 'class',
          meaning:
            'Cetakan untuk membuat objek dengan jenis yang sama. PEP 8 meminta nama class ditulis dengan huruf besar di awal setiap kata, seperti `Menu` dan `StokHabisError`.',
        },
        {
          term: 'instance',
          meaning:
            'Satu objek yang dibuat dari sebuah class, misalnya `Menu("KP-01", "Kopi susu", 18000)`. Satu class bisa menghasilkan banyak instance, masing-masing dengan datanya sendiri.',
        },
        {
          term: 'atribut instance',
          meaning:
            'Data yang menempel pada satu instance, seperti `kopi.harga`. Tutorial resmi menyebutnya data attribute, dan atribut ini muncul begitu pertama kali diberi nilai.',
        },
        {
          term: 'method',
          meaning:
            'Fungsi yang didefinisikan di dalam class dan dipanggil lewat instance, seperti `kopi.harga_untuk(3)`.',
        },
        {
          term: '`self`',
          meaning:
            'Parameter pertama setiap method, berisi instance yang sedang dipakai. Tutorial resmi menyebut nama `self` hanya kebiasaan, tetapi kebiasaan yang diikuti hampir semua kode Python.',
        },
        {
          term: '`__init__`',
          meaning:
            'Method khusus yang dijalankan otomatis setiap kali instance baru dibuat, tempat atribut awalnya diisi.',
        },
        {
          term: 'class variable',
          meaning:
            'Nilai yang ditulis langsung di badan class, di luar method, dan dipakai bersama oleh semua instance class itu.',
        },
      ),

      h2('1. Class pertama dan __init__'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga


        kopi = Menu("KP-01", "Kopi susu", 18000)
        latte = Menu("KP-03", "Latte", 22000)
        print(kopi.nama, kopi.harga)
        print(latte.nama, latte.harga)
        print(type(kopi))
        print(isinstance(latte, Menu))
        `,
        { filename: 'menu.py' },
      ),
      code(
        'text',
        `
        $ python menu.py
        Kopi susu 18000
        Latte 22000
        <class '__main__.Menu'>
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris `class Menu:` membuat class baru, dan docstring di bawahnya menjelaskan gunanya. `__init__` adalah method khusus. Tutorial resmi menjelaskan bahwa saat class dipanggil seperti fungsi, `Menu("KP-01", "Kopi susu", 18000)`, Python membuat objek baru lalu menjalankan `__init__` dengan objek itu sebagai `self` dan ketiga argumen sebagai `kode`, `nama`, dan `harga`. Baris `self.kode = kode` menempelkan atribut pada objek yang baru dibuat.',
      ),
      p(
        '`kopi` dan `latte` adalah dua instance dari class yang sama, masing-masing dengan nama dan harganya sendiri. `type(kopi)` menulis `__main__.Menu`, karena class-nya dibuat di script yang sedang dijalankan, dan `isinstance` membuktikan `latte` adalah sebuah `Menu`, sama seperti `issubclass` untuk class di sub-bab 2.3.',
      ),

      h2('2. Method dan self'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def harga_untuk(self, jumlah):
                """Harga total untuk sejumlah porsi."""
                return self.harga * jumlah


        kopi = Menu("KP-01", "Kopi susu", 18000)
        print(kopi.harga_untuk(3))
        print(Menu.harga_untuk(kopi, 3))
        `,
        { filename: 'menu.py' },
      ),
      code(
        'text',
        `
        $ python menu.py
        54000
        54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`harga_untuk` adalah method, fungsi di dalam class yang parameter pertamanya `self`. Saat dipanggil sebagai `kopi.harga_untuk(3)`, Python mengisi `self` dengan `kopi` dan `jumlah` dengan 3. Baris kedua membuktikannya, karena tutorial resmi menyebut `kopi.harga_untuk(3)` sama persis dengan `Menu.harga_untuk(kopi, 3)`. Di dalam method, `self.harga` mengambil harga milik instance yang sedang dipakai, sehingga method yang sama memberi hasil berbeda untuk `kopi` dan `latte`.',
      ),

      h2('3. Setiap instance punya datanya sendiri'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def harga_untuk(self, jumlah):
                """Harga total untuk sejumlah porsi."""
                return self.harga * jumlah


        kopi = Menu("KP-01", "Kopi susu", 18000)
        latte = Menu("KP-03", "Latte", 22000)
        kopi.harga = 19000
        kopi.catatan = "promo pagi"
        print(vars(kopi))
        print(vars(latte))
        print(kopi)
        `,
        { filename: 'menu.py' },
      ),
      code(
        'text',
        `
        $ python menu.py
        {'kode': 'KP-01', 'nama': 'Kopi susu', 'harga': 19000, 'catatan': 'promo pagi'}
        {'kode': 'KP-03', 'nama': 'Latte', 'harga': 22000}
        <__main__.Menu object at 0x748f7e3b4590>
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Mengubah `kopi.harga` hanya mengubah instance itu, dan `latte` tidak terpengaruh. Atribut baru seperti `catatan` bahkan bisa ditambahkan dari luar class, karena tutorial resmi menyebut atribut instance tidak perlu dideklarasikan dan muncul begitu pertama kali diberi nilai. `vars` memperlihatkan atribut sebuah instance sebagai dict. Kebebasan ini praktis, tetapi juga berarti salah ketik seperti `kopi.hrga = 20000` diam-diam membuat atribut baru alih-alih mengubah harga.',
      ),
      p(
        'Baris terakhir memperlihatkan cara Python mencetak objek yang tidak memberi tahu cara mencetak dirinya, yaitu nama class dan alamat memorinya. Alamat itu berubah setiap kali program dijalankan. Sub-bab 4.3 mengajarkan cara membuat class mencetak dirinya dengan lebih berguna.',
      ),

      h2('4. Class variable dan jebakan list bersama'),
      p(
        'Nilai yang ditulis langsung di badan class disebut class variable dan dipakai bersama semua instance. Dimas mencoba menyimpan item pesanan dengan cara itu.',
      ),
      code(
        'python',
        `
        class Pesanan:
            """Pesanan satu meja."""

            item = []

            def __init__(self, meja):
                self.meja = meja

            def tambah(self, nama, jumlah):
                self.item.append((nama, jumlah))


        meja1 = Pesanan(1)
        meja2 = Pesanan(2)
        meja1.tambah("Kopi susu", 2)
        meja2.tambah("Latte", 1)
        print("Meja 1:", meja1.item)
        print("Meja 2:", meja2.item)
        `,
        { filename: 'pesanan.py' },
      ),
      code(
        'text',
        `
        $ python pesanan.py
        Meja 1: [('Kopi susu', 2), ('Latte', 1)]
        Meja 2: [('Kopi susu', 2), ('Latte', 1)]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Meja 2 ikut berisi Kopi susu milik meja 1. `item = []` di badan class hanya dibuat sekali, saat class dibuat, sehingga semua instance memakai list yang sama, dan `append` dari meja mana pun mengubah list itu. Tutorial resmi memakai contoh yang sama dengan anjing beserta triknya, lalu menyebut list seperti ini seharusnya tidak dijadikan class variable. Ini kerabat dekat masalah referensi dari sub-bab 4.6 Python Dasar.',
      ),
      code(
        'python',
        `
        class Pesanan:
            """Pesanan satu meja."""

            def __init__(self, meja):
                self.meja = meja
                self.item = []

            def tambah(self, nama, jumlah):
                self.item.append((nama, jumlah))


        meja1 = Pesanan(1)
        meja2 = Pesanan(2)
        meja1.tambah("Kopi susu", 2)
        meja2.tambah("Latte", 1)
        print("Meja 1:", meja1.item)
        print("Meja 2:", meja2.item)
        `,
        { filename: 'pesanan.py' },
      ),
      code(
        'text',
        `
        $ python pesanan.py
        Meja 1: [('Kopi susu', 2)]
        Meja 2: [('Latte', 1)]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`self.item = []` di dalam `__init__` membuat list baru untuk setiap instance, karena `__init__` dijalankan sekali untuk setiap pesanan. Pegangannya, class variable cocok untuk nilai yang memang sama bagi semua instance dan tidak diubah, sedangkan data milik masing-masing instance diisi di `__init__`.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak tiga baris yang dicetak program berikut. Perhatikan atribut yang diberi nilai pada instance dan yang diubah pada class.',
      ),
      code(
        'python',
        `
        class Cabang:
            kota = "Bogor"
            jam_buka = "07.00"


        pusat = Cabang()
        baru = Cabang()
        baru.kota = "Makassar"
        print(pusat.kota, pusat.jam_buka)
        print(baru.kota, baru.jam_buka)
        Cabang.jam_buka = "06.30"
        print(pusat.jam_buka, baru.jam_buka)
        `,
        { filename: 'cabang.py' },
      ),
      code(
        'text',
        `
        $ python cabang.py
        Bogor 07.00
        Makassar 07.00
        06.30 06.30
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`baru.kota = "Makassar"` membuat atribut instance yang menutupi class variable, sehingga `baru.kota` berbeda sementara `pusat.kota` tetap Bogor. Tutorial resmi menjelaskan bahwa bila nama yang sama ada di instance dan di class, yang di instance didahulukan. `jam_buka` tidak pernah diberi nilai pada instance mana pun, sehingga keduanya membaca class variable, dan mengubah `Cabang.jam_buka` mengubah keduanya sekaligus.',
      ),

      h2('Rangkuman'),
      ul(
        '`class Nama:` membuat jenis objek baru, dan memanggil class seperti fungsi membuat instance.',
        '`__init__` dijalankan setiap kali instance dibuat, tempat atribut awal diisi lewat `self`.',
        'Method adalah fungsi di dalam class, dan `kopi.harga_untuk(3)` sama dengan `Menu.harga_untuk(kopi, 3)`.',
        'Setiap instance punya atributnya sendiri, dan atribut baru bisa muncul kapan saja saat diberi nilai.',
        'Class variable dipakai bersama semua instance, jadi jangan menaruh list atau dict yang akan diubah di sana.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menyusun class `Pesanan` yang menyimpan menu beserta jumlahnya, menghitung total, dan mencetak struk. Aturan bahwa jumlah minimal 1 kini dijaga di satu tempat, yaitu method `tambah`, sehingga tidak ada bagian program lain yang bisa memasukkan jumlah nol.',
      ),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def harga_untuk(self, jumlah):
                """Harga total untuk sejumlah porsi."""
                return self.harga * jumlah


        class Pesanan:
            """Pesanan satu meja beserta itemnya."""

            def __init__(self, meja):
                self.meja = meja
                self.item = []

            def tambah(self, menu, jumlah):
                """Catat satu menu dengan jumlahnya."""
                if jumlah < 1:
                    raise ValueError(f"jumlah {menu.nama} harus minimal 1")
                self.item.append((menu, jumlah))

            def total(self):
                """Jumlah harga semua item."""
                return sum(menu.harga_untuk(jumlah) for menu, jumlah in self.item)

            def cetak_struk(self):
                """Cetak rincian dan total pesanan."""
                print(f"Meja {self.meja}")
                for menu, jumlah in self.item:
                    print(f"  {menu.nama:<12}{jumlah:>3} {menu.harga_untuk(jumlah):>8}")
                print(f"  {'Total':<15} {self.total():>8}")


        kopi = Menu("KP-01", "Kopi susu", 18000)
        roti = Menu("MK-05", "Roti bakar", 15000)
        meja3 = Pesanan(3)
        meja3.tambah(kopi, 2)
        meja3.tambah(roti, 1)
        meja3.cetak_struk()
        meja3.tambah(roti, 0)
        `,
        { filename: 'kasir_kelas.py' },
      ),
      code(
        'text',
        `
        $ python kasir_kelas.py
        Meja 3
          Kopi susu     2    36000
          Roti bakar    1    15000
          Total              51000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kasir_kelas.py", line 45, in <module>
            meja3.tambah(roti, 0)
            ~~~~~~~~~~~~^^^^^^^^^
          File "/home/dimas/belajar-python/kasir_kelas.py", line 24, in tambah
            raise ValueError(f"jumlah {menu.nama} harus minimal 1")
        ValueError: jumlah Roti bakar harus minimal 1
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Pesanan` menyimpan instance `Menu`, bukan tuple nama dan harga, sehingga `menu.nama` dan `menu.harga_untuk(jumlah)` terbaca jelas di setiap baris. Method `total` memanggil method milik setiap menu, dan `cetak_struk` memanggil `total`. Baris terakhir sengaja mencoba jumlah 0, dan `tambah` menolaknya dengan `ValueError` seperti di sub-bab 2.2. Aturan bisnis yang tinggal di dalam class seperti ini tidak bisa terlewat oleh kode yang lupa memeriksanya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga


        kopi = Menu("KP-01", "Kopi susu")
        `,
        { filename: 'kurang_argumen.py' },
      ),
      code(
        'text',
        `
        $ python kurang_argumen.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kurang_argumen.py", line 10, in <module>
            kopi = Menu("KP-01", "Kopi susu")
        TypeError: Menu.__init__() missing 1 required positional argument: 'harga'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Argumen yang dikirim ke class diteruskan ke `__init__`, sehingga pesannya menyebut `Menu.__init__()` beserta nama parameter yang kurang, `harga`. Periksa urutan argumen terhadap definisi `__init__`.',
      ),
      code(
        'python',
        `
        class Menu:
            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def harga_untuk(jumlah):
                return self.harga * jumlah


        kopi = Menu("KP-01", "Kopi susu", 18000)
        print(kopi.harga_untuk(3))
        `,
        { filename: 'tanpa_self.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_self.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tanpa_self.py", line 12, in <module>
            print(kopi.harga_untuk(3))
                  ~~~~~~~~~~~~~~~~^^^
        TypeError: Menu.harga_untuk() takes 1 positional argument but 2 were given
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pesan ini membingungkan karena panggilannya hanya mengirim satu argumen, 3. Python ikut menghitung instance yang otomatis dikirim sebagai argumen pertama, sehingga totalnya dua, sedangkan `harga_untuk` hanya menerima satu karena `self` lupa ditulis. Setiap method biasa menerima `self` di posisi pertama.',
      ),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga


        kopi = Menu("KP-01", "Kopi susu", 18000)
        print(kopi.hrga)
        `,
        { filename: 'salah_ketik.py' },
      ),
      code(
        'text',
        `
        $ python salah_ketik.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/salah_ketik.py", line 11, in <module>
            print(kopi.hrga)
                  ^^^^^^^^^
        AttributeError: 'Menu' object has no attribute 'hrga'. Did you mean: 'harga'?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Membaca atribut yang tidak ada memunculkan `AttributeError`, dan Python menyarankan nama yang mirip, `harga`. Perhatikan bedanya dengan menulis. `kopi.hrga = 20000` tidak memunculkan error apa pun dan malah membuat atribut baru, seperti dibahas di bagian 3.',
      ),
      code(
        'python',
        `
        class Menu:
            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def harga_untuk(self, jumlah):
                return harga * jumlah


        kopi = Menu("KP-01", "Kopi susu", 18000)
        print(kopi.harga_untuk(3))
        `,
        { filename: 'lupa_self.py' },
      ),
      code(
        'text',
        `
        $ python lupa_self.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/lupa_self.py", line 12, in <module>
            print(kopi.harga_untuk(3))
                  ~~~~~~~~~~~~~~~~^^^
          File "/home/dimas/belajar-python/lupa_self.py", line 8, in harga_untuk
            return harga * jumlah
                   ^^^^^
        NameError: name 'harga' is not defined. Did you mean: 'self.harga'?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Di dalam method, atribut instance harus diambil lewat `self`. Tanpa `self.`, `harga` dicari sebagai variabel biasa, tidak ditemukan, dan Python langsung menyarankan perbaikannya, `self.harga`. Tutorial resmi justru menganggap keharusan ini membantu, karena variabel lokal dan atribut instance tidak pernah tertukar saat method dibaca.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: Menu.__init__() missing 1 required positional argument: 'harga'`",
            'Argumen pembuatan instance kurang',
            'Cocokkan argumen dengan parameter `__init__`',
          ],
          [
            '`TypeError: ... takes 1 positional argument but 2 were given`',
            '`self` lupa ditulis di definisi method',
            'Jadikan `self` parameter pertama',
          ],
          [
            "`AttributeError: 'Menu' object has no attribute 'hrga'`",
            'Nama atribut salah ketik saat dibaca',
            'Ikuti saran Did you mean, lalu periksa juga baris yang menulis atribut',
          ],
          [
            "`NameError: name 'harga' is not defined. Did you mean: 'self.harga'?`",
            'Atribut diambil tanpa `self.` di dalam method',
            'Tulis `self.harga`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Lupa menulis `self` di definisi method',
            'Saat memanggil, `self` memang tidak ditulis',
            '`TypeError` tentang jumlah argumen yang membingungkan',
          ],
          [
            'Menaruh list atau dict sebagai class variable',
            'Cukup ditulis sekali untuk semua pesanan',
            'Semua instance berbagi isi yang sama',
          ],
          [
            'Menamai class dengan huruf kecil, seperti `menu`',
            'Sama seperti nama fungsi',
            'PEP 8 meminta CapWords, dan nama kecil mudah tertukar dengan variabel',
          ],
          [
            'Membuat class untuk satu fungsi tanpa data',
            'Terasa lebih rapi dan profesional',
            'Fungsi biasa lebih sederhana bila tidak ada data yang perlu disimpan',
          ],
        ],
      ),
      p(
        'Baris terakhir tabel menjaga supaya class tidak dipakai berlebihan. Class berguna bila ada data yang hidup bersama fungsi yang mengolahnya, seperti pesanan beserta itemnya. Fungsi `format_rupiah` dari Python Dasar tidak menyimpan data apa pun, sehingga tetap lebih baik sebagai fungsi biasa.',
      ),
      callout(
        'info',
        'Kebiasaan nama dari PEP 8',
        'PEP 8 meminta nama class memakai CapWords, seperti `Pesanan` dan `StokHabisError`, sedangkan nama method memakai aturan nama fungsi, yaitu huruf kecil dengan garis bawah, seperti `harga_untuk`. Membedakan keduanya sekilas mata membuat kode orang lain lebih cepat dibaca.',
      ),

      references(
        {
          label: 'Classes: A First Look at Classes',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#a-first-look-at-classes',
          source: 'Python',
          note: '`__init__`, atribut instance, dan method',
        },
        {
          label: 'Classes: Method Objects',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#method-objects',
          source: 'Python',
        },
        {
          label: 'Classes: Class and Instance Variables',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#class-and-instance-variables',
          source: 'Python',
          note: 'Contoh list yang tidak boleh menjadi class variable',
        },
        {
          label: 'Classes: Random Remarks',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#random-remarks',
          source: 'Python',
          note: 'Kebiasaan nama `self` dan atribut instance yang didahulukan',
        },
        {
          label: 'vars',
          href: 'https://docs.python.org/3.14/builtins/functions.html#vars',
          source: 'Python',
        },
        {
          label: 'PEP 8: Class Names',
          href: 'https://peps.python.org/pep-0008/#class-names',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'property-dan-method',
    'Property, classmethod, dan staticmethod',
    12,
    'Menjaga atribut dengan property dan setter yang memeriksa nilai, property yang dihitung, kebiasaan garis bawah untuk atribut non-publik, classmethod sebagai cara lain membuat instance, dan staticmethod untuk fungsi bantu di dalam class.',
    [
      p(
        'Class `Menu` dari sub-bab 4.1 menerima harga apa pun. Seorang kasir baru salah memasukkan harga promo sebagai minus 5.000, dan struk mencetak total minus 10.000 tanpa protes. Aturan bahwa harga harus angka positif sudah ada di kepala Bu Rina, tetapi belum ada di class.',
      ),
      p(
        'Sub-bab 4.1 menjaga aturan jumlah lewat method `tambah`. Untuk atribut seperti harga, Python menyediakan property, sehingga `kopi.harga = 19000` tetap ditulis seperti biasa tetapi diperiksa lebih dulu. Sub-bab ini juga membahas dua jenis method lain, classmethod untuk cara lain membuat instance dan staticmethod untuk fungsi bantu, serta tanda `@` di atas `def` yang disebut decorator.',
      ),

      terms(
        {
          term: 'property',
          meaning:
            'Atribut yang nilainya diambil dan diubah lewat method, sehingga bisa diperiksa atau dihitung, tetapi tetap ditulis seperti atribut biasa, `kopi.harga`.',
        },
        {
          term: 'getter dan setter',
          meaning:
            'Method yang dijalankan saat property dibaca dan saat diberi nilai. Getter dibuat dengan `@property`, sedangkan setter dengan `@nama.setter`.',
        },
        {
          term: 'decorator',
          meaning:
            'Baris berawalan `@` di atas `def` yang mengubah fungsi di bawahnya, seperti `@property`. Cara kerjanya dibahas tuntas di kategori Python Mahir, dan di sini cukup dipakai.',
        },
        {
          term: 'atribut non-publik',
          meaning:
            'Atribut yang namanya diawali garis bawah, seperti `_harga`. Tutorial resmi menyebut ini kebiasaan, bukan aturan yang ditegakkan Python, untuk menandai bagian dalam yang tidak untuk dipakai dari luar.',
        },
        {
          term: '`classmethod`',
          meaning:
            'Method yang menerima class sebagai argumen pertama, biasanya bernama `cls`, bukan instance. Sering dipakai sebagai cara lain membuat instance.',
        },
        {
          term: '`staticmethod`',
          meaning:
            'Method yang tidak menerima instance maupun class, sehingga berperilaku seperti fungsi biasa yang tinggal di dalam class.',
        },
      ),

      h2('1. Atribut yang bebas diubah'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def harga_untuk(self, jumlah):
                return self.harga * jumlah


        kopi = Menu("KP-01", "Kopi susu", 18000)
        kopi.harga = -5000
        print(kopi.harga_untuk(2))
        `,
        { filename: 'menu_bebas.py' },
      ),
      code(
        'text',
        `
        $ python menu_bebas.py
        -10000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Python tidak tahu bahwa harga minus tidak masuk akal, sehingga perhitungannya berjalan dan hasilnya salah tanpa peringatan. Memeriksa harga di setiap tempat yang mengubahnya mudah terlewat. Yang dibutuhkan adalah pemeriksaan yang menempel pada atribut itu sendiri.',
      ),

      h2('2. property untuk dibaca'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self._harga = harga

            @property
            def harga(self):
                """Harga satu porsi dalam rupiah."""
                return self._harga


        kopi = Menu("KP-01", "Kopi susu", 18000)
        print(kopi.harga)
        kopi.harga = -5000
        `,
        { filename: 'menu_baca.py' },
      ),
      code(
        'text',
        `
        $ python menu_baca.py
        18000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/menu_baca.py", line 17, in <module>
            kopi.harga = -5000
            ^^^^^^^^^^
        AttributeError: property 'harga' of 'Menu' object has no setter
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`@property` mengubah method `harga` menjadi atribut yang dibaca tanpa kurung, `kopi.harga`. Nilainya disimpan di `_harga`, dengan garis bawah di depan sebagai tanda bahwa atribut itu bagian dalam class. Dokumentasi `property` menyebut bentuk decorator ini cara mudah membuat atribut yang hanya bisa dibaca, dan baris terakhir membuktikannya. Mengubah `kopi.harga` ditolak dengan `AttributeError`, karena property ini belum punya setter.',
      ),

      h2('3. Setter yang memeriksa nilai'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            @property
            def harga(self):
                """Harga satu porsi dalam rupiah."""
                return self._harga

            @harga.setter
            def harga(self, nilai):
                if not isinstance(nilai, int):
                    raise TypeError(f"harga harus int, bukan {type(nilai).__name__}")
                if nilai <= 0:
                    raise ValueError(f"harga harus lebih dari 0, bukan {nilai}")
                self._harga = nilai


        kopi = Menu("KP-01", "Kopi susu", 18000)
        kopi.harga = 19000
        print(kopi.harga)
        for nilai in [-5000, "15000"]:
            try:
                kopi.harga = nilai
            except (TypeError, ValueError) as err:
                print("Ditolak:", err)
        print(kopi.harga)
        teh = Menu("KP-09", "Teh tarik", 0)
        `,
        { filename: 'menu_setter.py' },
      ),
      code(
        'text',
        `
        $ python menu_setter.py
        19000
        Ditolak: harga harus lebih dari 0, bukan -5000
        Ditolak: harga harus int, bukan str
        19000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/menu_setter.py", line 32, in <module>
            teh = Menu("KP-09", "Teh tarik", 0)
          File "/home/dimas/belajar-python/menu_setter.py", line 7, in __init__
            self.harga = harga
            ^^^^^^^^^^
          File "/home/dimas/belajar-python/menu_setter.py", line 19, in harga
            raise ValueError(f"harga harus lebih dari 0, bukan {nilai}")
        ValueError: harga harus lebih dari 0, bukan 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`@harga.setter` menambahkan method yang dijalankan setiap kali `harga` diberi nilai. Setter memeriksa jenis dengan `isinstance`, lalu memeriksa nilainya, dan memunculkan `TypeError` atau `ValueError` sesuai pedoman sub-bab 2.2. Kode yang memakai `Menu` tetap menulis `kopi.harga = 19000`, tetapi kini setiap nilai melewati pemeriksaan yang sama, dan nilai yang ditolak tidak mengubah apa pun.',
      ),
      p(
        'Perhatikan `__init__`. Ia menulis `self.harga = harga`, bukan `self._harga`, sehingga harga awal juga melewati setter. Baris terakhir membuktikannya, karena `Menu("KP-09", "Teh tarik", 0)` ditolak sejak dibuat. Traceback-nya memperlihatkan jalur lengkap, dari pembuatan instance, ke `__init__`, lalu ke setter.',
      ),

      h2('4. Property yang dihitung, classmethod, dan staticmethod'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            @property
            def harga(self):
                """Harga satu porsi dalam rupiah."""
                return self._harga

            @harga.setter
            def harga(self, nilai):
                if not isinstance(nilai, int):
                    raise TypeError(f"harga harus int, bukan {type(nilai).__name__}")
                if nilai <= 0:
                    raise ValueError(f"harga harus lebih dari 0, bukan {nilai}")
                self._harga = nilai

            @property
            def harga_member(self):
                """Harga untuk member, potongan 10 persen."""
                return self.harga * 90 // 100

            @classmethod
            def dari_dict(cls, data):
                """Buat Menu dari dict seperti isi menu.json."""
                return cls(data["kode"], data["nama"], data["harga"])

            @staticmethod
            def format_rupiah(nilai):
                """Ubah angka menjadi teks dengan titik ribuan."""
                return f"{nilai:,}".replace(",", ".")
        `,
        { filename: 'menu_kopi.py' },
      ),
      code(
        'python',
        `
        from menu_kopi import Menu

        latte = Menu.dari_dict({"kode": "KP-03", "nama": "Latte", "harga": 22000})
        print(latte.nama, latte.harga, latte.harga_member)
        print(Menu.format_rupiah(1250000))
        print(type(latte).__name__, isinstance(latte, Menu))
        `,
        { filename: 'pakai_menu.py' },
      ),
      code(
        'text',
        `
        $ python pakai_menu.py
        Latte 22000 19800
        1.250.000
        Menu True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`harga_member` adalah property tanpa setter yang dihitung dari `harga` setiap kali dibaca, sehingga nilainya selalu cocok dengan harga terbaru tanpa perlu disimpan terpisah. Tidak ada kemungkinan harga member tertinggal saat harga biasa berubah.',
      ),
      p(
        '`dari_dict` diberi `@classmethod`. Dokumentasi menyebut classmethod menerima class sebagai argumen pertama, seperti method biasa menerima instance, sehingga `cls` di sini adalah `Menu` dan `cls(...)` membuat instance baru lewat `__init__`. Bentuk ini cara lain membuat instance, cocok untuk data dari file JSON di sub-bab 3.4. `format_rupiah` diberi `@staticmethod`, method yang tidak menerima argumen otomatis apa pun. Ia ditaruh di class karena berhubungan erat dengan harga menu, dan dipanggil lewat class, `Menu.format_rupiah(...)`.',
      ),
      p(
        'Garis bawah di `_harga` hanya kebiasaan. Tutorial resmi menegaskan tidak ada atribut privat yang benar-benar tidak bisa diakses dari luar di Python, sehingga `kopi._harga = -1` tetap jalan dan melewati setter. Garis bawah adalah pesan kepada sesama programmer bahwa atribut itu bagian dalam class dan bisa berubah kapan saja, jadi jangan disentuh dari luar.',
      ),

      h2('Coba sendiri'),
      p('Tebak apa yang terjadi bila harga dari dict berupa teks, lalu dibuat lewat `dari_dict`.'),
      code(
        'python',
        `
        from menu_kopi import Menu

        try:
            Menu.dari_dict({"kode": "KP-04", "nama": "Café latte", "harga": "24000"})
        except TypeError as err:
            print("Ditolak:", err)
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        Ditolak: harga harus int, bukan str
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`dari_dict` memanggil `cls(...)`, yang menjalankan `__init__`, yang memberi nilai `self.harga`, yang menjalankan setter. Pemeriksaan yang sama menjaga ketiga pintu masuk, yaitu pembuatan langsung, pengubahan atribut, dan classmethod, sehingga tidak ada jalan pintas untuk harga yang salah.',
      ),

      h2('Rangkuman'),
      ul(
        '`@property` membuat atribut yang dibaca lewat method, dan tanpa setter atribut itu hanya bisa dibaca.',
        '`@nama.setter` memeriksa setiap nilai baru, dan `__init__` yang menulis `self.nama = ...` ikut melewati pemeriksaan itu.',
        'Property tanpa setter cocok untuk nilai yang dihitung, seperti harga member, karena selalu cocok dengan data terbaru.',
        '`@classmethod` menerima class sebagai `cls` dan cocok sebagai cara lain membuat instance, sedangkan `@staticmethod` adalah fungsi biasa yang tinggal di class.',
        'Garis bawah di depan nama hanya kebiasaan untuk menandai bagian dalam, bukan perlindungan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Daftar menu cabang baru dikirim sebagai `menu.json`, dan dua isinya salah, satu harga ditulis sebagai teks dan satu harga minus. Dimas memuat semuanya lewat `Menu.dari_dict`, sehingga pemeriksaan di setter otomatis berlaku untuk setiap baris.',
      ),
      code(
        'json',
        `
        [
          {"kode": "KP-01", "nama": "Kopi susu", "harga": 18000},
          {"kode": "KP-03", "nama": "Latte", "harga": 22000},
          {"kode": "KP-07", "nama": "Es kopi", "harga": "20000"},
          {"kode": "MK-05", "nama": "Roti bakar", "harga": -15000}
        ]
        `,
        { filename: 'menu.json' },
      ),
      code(
        'python',
        `
        import json
        import logging

        from menu_kopi import Menu

        logging.basicConfig(format="%(levelname)s %(message)s")
        logger = logging.getLogger(__name__)

        with open("menu.json", encoding="utf-8") as f:
            data = json.load(f)

        daftar = []
        for baris in data:
            try:
                daftar.append(Menu.dari_dict(baris))
            except (TypeError, ValueError) as err:
                logger.warning("Menu %s dilewati, %s", baris["kode"], err)

        for menu in daftar:
            harga = Menu.format_rupiah(menu.harga)
            member = Menu.format_rupiah(menu.harga_member)
            print(f"{menu.kode}  {menu.nama:<10}{harga:>8}{member:>8}")
        `,
        { filename: 'muat_menu.py' },
      ),
      code(
        'text',
        `
        $ python muat_menu.py
        WARNING Menu KP-07 dilewati, harga harus int, bukan str
        WARNING Menu MK-05 dilewati, harga harus lebih dari 0, bukan -15000
        KP-01  Kopi susu   18.000  16.200
        KP-03  Latte       22.000  19.800
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Program pemuat tidak memeriksa harga sama sekali. Ia cukup menangkap exception dari `Menu`, mencatatnya dengan `logging` dari sub-bab 2.5, lalu melanjutkan ke baris berikutnya. Aturan harga tinggal di satu tempat, di setter, dan berlaku sama untuk menu yang diketik kasir maupun yang dimuat dari file. Bila Bu Rina kelak menambah aturan, misalnya harga harus kelipatan 500, cukup satu baris di setter yang diubah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        class Menu:
            def __init__(self, harga):
                self._harga = harga

            @property
            def harga(self):
                return self.harga


        print(Menu(18000).harga)
        `,
        { filename: 'rekursi.py' },
      ),
      code(
        'text',
        `
        $ python rekursi.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/rekursi.py", line 10, in <module>
            print(Menu(18000).harga)
                  ^^^^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/rekursi.py", line 7, in harga
            return self.harga
                   ^^^^^^^^^^
          File "/home/dimas/belajar-python/rekursi.py", line 7, in harga
            return self.harga
                   ^^^^^^^^^^
          File "/home/dimas/belajar-python/rekursi.py", line 7, in harga
            return self.harga
                   ^^^^^^^^^^
          [Previous line repeated 1016 more times]
        RecursionError: maximum recursion depth exceeded
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Getter mengembalikan `self.harga`, yang memanggil getter itu sendiri, yang mengembalikan `self.harga` lagi, tanpa henti. Python menghentikannya dengan `RecursionError`, exception yang sama dengan rekursi tanpa base case di sub-bab 5.5 Python Dasar. Getter harus membaca atribut penyimpannya, `self._harga`, bukan nama property-nya sendiri.',
      ),
      code(
        'python',
        `
        from menu_kopi import Menu

        kopi = Menu("KP-01", "Kopi susu", 18000)
        print(kopi.harga_member())
        `,
        { filename: 'panggil.py' },
      ),
      code(
        'text',
        `
        $ python panggil.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/panggil.py", line 4, in <module>
            print(kopi.harga_member())
                  ~~~~~~~~~~~~~~~~~^^
        TypeError: 'int' object is not callable
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Property dibaca tanpa kurung. `kopi.harga_member` sudah menghasilkan angka 16200, lalu kurung sesudahnya mencoba memanggil angka itu seperti fungsi. Pesan `int object is not callable` di baris yang membaca property hampir selalu berarti kurung yang berlebih.',
      ),
      code(
        'python',
        `
        class Menu:
            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def dari_dict(cls, data):
                return cls(data["kode"], data["nama"], data["harga"])


        latte = Menu.dari_dict({"kode": "KP-03", "nama": "Latte", "harga": 22000})
        `,
        { filename: 'tanpa_classmethod.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_classmethod.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tanpa_classmethod.py", line 11, in <module>
            latte = Menu.dari_dict({"kode": "KP-03", "nama": "Latte", "harga": 22000})
        TypeError: Menu.dari_dict() missing 1 required positional argument: 'data'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanpa `@classmethod`, `dari_dict` adalah fungsi biasa yang dipanggil lewat class, sehingga tidak ada yang otomatis dikirim sebagai `cls`. Dict yang dikirim mengisi `cls`, dan `data` kosong. Tambahkan `@classmethod` di atas `def`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`AttributeError: property 'harga' of 'Menu' object has no setter`",
            'Property tanpa setter diberi nilai',
            'Tambahkan `@harga.setter`, atau biarkan memang hanya bisa dibaca',
          ],
          [
            '`RecursionError: maximum recursion depth exceeded` di getter',
            'Getter membaca nama property-nya sendiri',
            'Baca atribut penyimpannya, `self._harga`',
          ],
          [
            "`TypeError: 'int' object is not callable`",
            'Property dipanggil dengan kurung',
            'Hapus kurungnya',
          ],
          [
            "`TypeError: Menu.dari_dict() missing 1 required positional argument: 'data'`",
            '`@classmethod` lupa ditulis',
            'Tambahkan `@classmethod` di atas `def`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis method `get_harga()` dan `set_harga()`',
            'Pola ini lazim di bahasa pemrograman lain',
            'Di Python cukup atribut biasa, lalu diganti property bila perlu tanpa mengubah kode pemanggil',
          ],
          [
            'Mengira `_harga` tidak bisa diubah dari luar',
            'Namanya terlihat seperti rahasia',
            'Tutorial resmi menyebut garis bawah hanya kebiasaan, dan atributnya tetap bisa diubah',
          ],
          [
            'Getter mengembalikan `self.harga`',
            'Namanya memang harga',
            'Getter memanggil dirinya sendiri sampai `RecursionError`',
          ],
          [
            'Menaruh pekerjaan berat di property, misalnya membaca file',
            'Ditulis seperti atribut biasa',
            'Pemanggil tidak menyangka membaca atribut bisa lambat atau gagal',
          ],
        ],
      ),
      p(
        'Baris pertama tabel adalah keunggulan property yang paling berguna. Sub-bab 4.1 memakai `self.harga` biasa, dan sub-bab ini menggantinya dengan property tanpa mengubah satu baris pun di kode yang memakai `Menu`. Karena itu atribut biasa adalah awal yang tepat, dan property ditambahkan saat aturan seperti validasi benar-benar dibutuhkan.',
      ),
      callout(
        'tip',
        'Satu aturan, satu tempat',
        'Taruh pemeriksaan sebuah atribut di setter-nya, lalu buat `__init__` dan classmethod memberi nilai lewat atribut itu juga. Dengan begitu aturan tidak perlu diulang di setiap tempat yang membuat atau mengubah objek, dan tidak ada jalan masuk yang lupa diperiksa.',
      ),

      references(
        {
          label: 'property',
          href: 'https://docs.python.org/3.14/builtins/functions.html#property',
          source: 'Python',
          note: 'Bentuk decorator untuk atribut yang hanya bisa dibaca, dan setter',
        },
        {
          label: 'classmethod',
          href: 'https://docs.python.org/3.14/builtins/functions.html#classmethod',
          source: 'Python',
        },
        {
          label: 'staticmethod',
          href: 'https://docs.python.org/3.14/builtins/functions.html#staticmethod',
          source: 'Python',
          note: 'Saran classmethod untuk cara lain membuat instance',
        },
        {
          label: 'Classes: Private Variables',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#private-variables',
          source: 'Python',
          note: 'Garis bawah sebagai kebiasaan, bukan perlindungan',
        },
        {
          label: 'Glossary: decorator',
          href: 'https://docs.python.org/3.14/glossary.html#term-decorator',
          source: 'Python',
        },
        {
          label: 'isinstance',
          href: 'https://docs.python.org/3.14/builtins/functions.html#isinstance',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'special-method',
    'Special Method',
    14,
    'Membuat objek buatan sendiri bekerja dengan fungsi dan operator bawaan lewat special method, yaitu __repr__ dan __str__ untuk tampilan, __eq__ dan __hash__ untuk kesamaan, __lt__ untuk pengurutan, serta __len__ dan __contains__ untuk len dan in.',
    [
      p(
        'Sub-bab 4.1 berakhir dengan objek yang tercetak sebagai `<__main__.Menu object at 0x...>`, tampilan yang tidak berguna saat Dimas mencari bug. Masalah lain menyusul. Dua menu dengan kode yang sama dianggap berbeda oleh `==`, daftar menu tidak bisa diurutkan dengan `sorted`, dan `len(pesanan)` ditolak.',
      ),
      p(
        'Fungsi dan operator bawaan Python bekerja dengan objek apa pun yang menyediakan method dengan nama tertentu. Language reference menyebut method ini special method, dan namanya selalu diapit dua garis bawah, seperti `__init__` yang sudah kamu pakai. Sub-bab ini membahas special method yang paling sering dibutuhkan, sehingga `Menu` dan `Pesanan` bisa dicetak, dibandingkan, diurutkan, dan ditanya isinya seperti list dan dict.',
      ),

      terms(
        {
          term: 'special method',
          meaning:
            'Method dengan nama berapit dua garis bawah yang dipanggil Python sendiri untuk menjalankan fungsi atau operator bawaan, seperti `__len__` untuk `len()`. Sering disebut dunder method, dari double underscore.',
        },
        {
          term: '`__repr__` dan `__str__`',
          meaning:
            '`__repr__` memberi tampilan resmi untuk programmer dan dipakai `repr()`, sedangkan `__str__` memberi tampilan yang enak dibaca dan dipakai `print()` serta `str()`.',
        },
        {
          term: '`__eq__` dan `__hash__`',
          meaning:
            '`__eq__` menentukan arti `==`, dan `__hash__` memberi angka hash yang dibutuhkan set dan kunci dict. Objek yang sama menurut `__eq__` harus punya hash yang sama.',
        },
        {
          term: '`__lt__`',
          meaning:
            'Method untuk operator `<`. Sorting HOWTO menyebut `sorted` dan `sort` memakai `<` saat membandingkan dua objek.',
        },
        {
          term: '`NotImplemented`',
          meaning:
            'Nilai khusus yang dikembalikan method pembanding saat tidak tahu cara membandingkan dengan objek jenis lain, supaya Python mencoba cara lain. Ia bukan exception, dan berbeda dengan `NotImplementedError`.',
        },
        {
          term: '`__len__` dan `__contains__`',
          meaning:
            'Method untuk `len()` dan operator `in`. Objek yang `__len__`-nya mengembalikan 0 dianggap False di `if`.',
        },
      ),

      h2('1. __repr__ dan __str__'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def __repr__(self):
                return f"Menu({self.kode!r}, {self.nama!r}, {self.harga!r})"

            def __str__(self):
                return f"{self.nama} seharga {self.harga}"


        kopi = Menu("KP-01", "Kopi susu", 18000)
        latte = Menu("KP-03", "Latte", 22000)
        print(kopi)
        print(repr(kopi))
        print(f"Pesanan: {kopi}, kode {kopi.kode!r}")
        print([kopi, latte])
        `,
        { filename: 'menu_repr.py' },
      ),
      code(
        'text',
        `
        $ python menu_repr.py
        Kopi susu seharga 18000
        Menu('KP-01', 'Kopi susu', 18000)
        Pesanan: Kopi susu seharga 18000, kode 'KP-01'
        [Menu('KP-01', 'Kopi susu', 18000), Menu('KP-03', 'Latte', 22000)]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        "`print(kopi)` dan f-string memakai `__str__`, tampilan untuk pembaca struk. `repr(kopi)` memakai `__repr__`, yang ditulis menyerupai kode untuk membuat objek itu, `Menu('KP-01', 'Kopi susu', 18000)`. Language reference menyarankan bentuk ini bila memungkinkan, karena repr terutama dipakai saat debugging dan harus kaya informasi serta tidak ambigu. `!r` di f-string dari sub-bab 2.4 Python Dasar memakai repr untuk satu nilai.",
      ),
      p(
        'Baris terakhir sering mengejutkan. List yang dicetak menampilkan isinya dengan repr, bukan str, sehingga di sinilah `__repr__` yang baik paling terasa. Language reference juga menyebut bila sebuah class hanya mendefinisikan `__repr__`, method itu dipakai juga untuk `str`. Jadi bila hanya sempat menulis satu, tulislah `__repr__`.',
      ),

      h2('2. __eq__, kapan dua objek sama'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def __repr__(self):
                return f"Menu({self.kode!r}, {self.nama!r}, {self.harga!r})"

            def __str__(self):
                return f"{self.nama} seharga {self.harga}"


        kopi = Menu("KP-01", "Kopi susu", 18000)
        salinan = Menu("KP-01", "Kopi susu", 18000)
        print(kopi == salinan, kopi == kopi)
        `,
        { filename: 'menu_eq.py' },
      ),
      code(
        'text',
        `
        $ python menu_eq.py
        False True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanpa `__eq__`, `==` hanya bernilai True untuk objek yang benar-benar sama. Dua instance dengan isi identik tetap dianggap berbeda, karena language reference menyebut class buatan pengguna secara bawaan menganggap semua objek tidak sama, kecuali dengan dirinya sendiri.',
      ),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def __repr__(self):
                return f"Menu({self.kode!r}, {self.nama!r}, {self.harga!r})"

            def __str__(self):
                return f"{self.nama} seharga {self.harga}"

            def __eq__(self, lain):
                if not isinstance(lain, Menu):
                    return NotImplemented
                return self.kode == lain.kode


        kopi = Menu("KP-01", "Kopi susu", 18000)
        salinan = Menu("KP-01", "Kopi susu", 18000)
        print(kopi == salinan, kopi == kopi)
        print(kopi == "KP-01")
        print(kopi != Menu("KP-03", "Latte", 22000))
        `,
        { filename: 'menu_eq.py' },
      ),
      code(
        'text',
        `
        $ python menu_eq.py
        True True
        False
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__eq__` kini menganggap dua menu sama bila kodenya sama. Pemeriksaan `isinstance` di awal penting. Untuk objek yang bukan `Menu`, method mengembalikan `NotImplemented`, yang menurut language reference berarti method ini tidak menangani pasangan itu, sehingga Python mencoba cara lain sebelum menyimpulkan keduanya tidak sama. Itulah sebabnya `kopi == "KP-01"` bernilai False tanpa error. Language reference juga menyebut `!=` secara bawaan meneruskan pekerjaannya ke `__eq__` lalu membalik hasilnya, jadi `__ne__` tidak perlu ditulis.',
      ),

      h2('3. Hash dan pengurutan'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def __repr__(self):
                return f"Menu({self.kode!r}, {self.nama!r}, {self.harga!r})"

            def __str__(self):
                return f"{self.nama} seharga {self.harga}"

            def __eq__(self, lain):
                if not isinstance(lain, Menu):
                    return NotImplemented
                return self.kode == lain.kode

            def __hash__(self):
                return hash(self.kode)

            def __lt__(self, lain):
                if not isinstance(lain, Menu):
                    return NotImplemented
                return self.harga < lain.harga


        daftar = [
            Menu("KP-03", "Latte", 22000),
            Menu("KP-01", "Kopi susu", 18000),
            Menu("MK-05", "Roti bakar", 15000),
        ]
        print(sorted(daftar))
        print(min(daftar))
        print(len({daftar[0], daftar[1], Menu("KP-01", "Kopi susu", 18000)}))
        `,
        { filename: 'menu_urut.py' },
      ),
      code(
        'text',
        `
        $ python menu_urut.py
        [Menu('MK-05', 'Roti bakar', 15000), Menu('KP-01', 'Kopi susu', 18000), Menu('KP-03', 'Latte', 22000)]
        Roti bakar seharga 15000
        2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Language reference menyebut class yang mendefinisikan `__eq__` tanpa `__hash__` otomatis tidak bisa dipakai di set maupun sebagai kunci dict. `__hash__` yang mengembalikan `hash(self.kode)` memulihkannya, dan mengikuti aturan bahwa objek yang sama harus punya hash yang sama, karena keduanya dihitung dari kode. Set tiga menu di baris terakhir hanya berisi 2, karena dua di antaranya sama menurut `__eq__`.',
      ),
      p(
        '`__lt__` menentukan arti `<`, di sini berdasarkan harga. Sorting HOWTO menyebut rutin pengurutan memakai `<`, sehingga `sorted(daftar)` langsung mengurutkan dari yang termurah, dan `min` memberi Roti bakar. Hasil `min` tercetak dengan `__str__` karena dicetak langsung, sedangkan list hasil `sorted` tercetak dengan `__repr__`.',
      ),

      h2('4. __len__, __contains__, dan nilai kebenaran'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def __repr__(self):
                return f"Menu({self.kode!r}, {self.nama!r}, {self.harga!r})"

            def __str__(self):
                return f"{self.nama} seharga {self.harga}"

            def __eq__(self, lain):
                if not isinstance(lain, Menu):
                    return NotImplemented
                return self.kode == lain.kode

            def __hash__(self):
                return hash(self.kode)

            def __lt__(self, lain):
                if not isinstance(lain, Menu):
                    return NotImplemented
                return self.harga < lain.harga


        class Pesanan:
            """Pesanan satu meja beserta itemnya."""

            def __init__(self, meja):
                self.meja = meja
                self.item = []

            def tambah(self, menu, jumlah):
                self.item.append((menu, jumlah))

            def __len__(self):
                return len(self.item)

            def __contains__(self, kode):
                return any(menu.kode == kode for menu, _ in self.item)


        meja = Pesanan(4)
        print(len(meja), bool(meja))
        if not meja:
            print("Belum ada pesanan")
        meja.tambah(Menu("KP-01", "Kopi susu", 18000), 2)
        print(len(meja), bool(meja))
        print("KP-01" in meja, "MK-05" in meja)
        `,
        { filename: 'pesanan_len.py' },
      ),
      code(
        'text',
        `
        $ python pesanan_len.py
        0 False
        Belum ada pesanan
        1 True
        True False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`len(meja)` memanggil `__len__`, di sini banyaknya baris item. Language reference menyebut objek tanpa `__bool__` yang `__len__`-nya 0 dianggap False, sehingga `if not meja` bekerja seperti pada list kosong. `__contains__` menjalankan operator `in`. `any` adalah fungsi bawaan yang bernilai True bila paling sedikit satu nilai dari generator expression bernilai True, di sini bila salah satu menu di pesanan punya kode yang dicari.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak tiga baris yang dicetak program berikut, yang hanya memakai `__repr__` dan `__str__`.',
      ),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def __repr__(self):
                return f"Menu({self.kode!r}, {self.nama!r}, {self.harga!r})"

            def __str__(self):
                return f"{self.nama} seharga {self.harga}"


        kopi = Menu("KP-01", "Kopi susu", 18000)
        print(kopi)
        print([kopi])
        print({"favorit": kopi})
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        Kopi susu seharga 18000
        [Menu('KP-01', 'Kopi susu', 18000)]
        {'favorit': Menu('KP-01', 'Kopi susu', 18000)}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Hanya `print(kopi)` yang memakai `__str__`. List dan dict menampilkan isinya dengan repr, sama seperti teks di dalam list yang selalu tampil lengkap dengan kutip. Kebiasaan ini membuat isi wadah tetap tidak ambigu, misalnya string `"1"` dan angka `1` tampil berbeda.',
      ),

      h2('Rangkuman'),
      ul(
        'Special method dipanggil Python sendiri, misalnya `__len__` oleh `len()` dan `__eq__` oleh `==`, sehingga objek buatanmu bekerja seperti objek bawaan.',
        '`__repr__` untuk programmer dan dipakai juga oleh isi list serta dict, sedangkan `__str__` untuk tampilan yang enak dibaca.',
        '`__eq__` yang ditulis membuat `__hash__` otomatis hilang, jadi tulis `__hash__` dari atribut yang sama bila objeknya perlu masuk set atau menjadi kunci dict.',
        'Kembalikan `NotImplemented` untuk jenis yang tidak dikenali, dan `__lt__` sudah cukup untuk `sorted`.',
        '`__len__` yang mengembalikan 0 membuat objek bernilai False, dan `__contains__` menjalankan operator `in`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas mengumpulkan semua special method ke modul `kasir.py`, lalu memakainya untuk mencetak struk dua meja dan menghitung porsi terjual per menu.',
      ),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def __repr__(self):
                return f"Menu({self.kode!r}, {self.nama!r}, {self.harga!r})"

            def __str__(self):
                return f"{self.nama} seharga {self.harga}"

            def __eq__(self, lain):
                if not isinstance(lain, Menu):
                    return NotImplemented
                return self.kode == lain.kode

            def __hash__(self):
                return hash(self.kode)

            def __lt__(self, lain):
                if not isinstance(lain, Menu):
                    return NotImplemented
                return self.harga < lain.harga


        class Pesanan:
            """Pesanan satu meja beserta itemnya."""

            def __init__(self, meja):
                self.meja = meja
                self.item = []

            def tambah(self, menu, jumlah):
                self.item.append((menu, jumlah))

            def __len__(self):
                return len(self.item)

            def total(self):
                return sum(menu.harga * jumlah for menu, jumlah in self.item)

            def __str__(self):
                baris = [f"Meja {self.meja}"]
                for menu, jumlah in self.item:
                    baris.append(f"  {menu.nama:<12}{jumlah:>3}{menu.harga * jumlah:>9}")
                baris.append(f"  {'Total':<15}{self.total():>9}")
                return "\\n".join(baris)

            def __contains__(self, kode):
                return any(menu.kode == kode for menu, _ in self.item)
        `,
        { filename: 'kasir.py' },
      ),
      code(
        'python',
        `
        from kasir import Menu, Pesanan

        kopi = Menu("KP-01", "Kopi susu", 18000)
        latte = Menu("KP-03", "Latte", 22000)
        roti = Menu("MK-05", "Roti bakar", 15000)

        meja1 = Pesanan(1)
        meja1.tambah(kopi, 2)
        meja1.tambah(roti, 1)
        meja2 = Pesanan(2)
        meja2.tambah(latte, 1)
        meja2.tambah(kopi, 1)
        print(meja1)
        print(meja2)

        terjual = {}
        for pesanan in [meja1, meja2]:
            for menu, jumlah in pesanan.item:
                terjual[menu] = terjual.get(menu, 0) + jumlah
        for menu in sorted(terjual):
            print(menu, "terjual", terjual[menu])
        `,
        { filename: 'struk.py' },
      ),
      code(
        'text',
        `
        $ python struk.py
        Meja 1
          Kopi susu     2    36000
          Roti bakar    1    15000
          Total              51000
        Meja 2
          Latte         1    22000
          Kopi susu     1    18000
          Total              40000
        Roti bakar seharga 15000 terjual 1
        Kopi susu seharga 18000 terjual 3
        Latte seharga 22000 terjual 1
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`print(meja1)` mencetak struk lengkap karena `Pesanan.__str__` menyusun baris-barisnya dengan `"\\n".join`. Dict `terjual` memakai objek `Menu` sebagai kunci, yang hanya mungkin berkat `__hash__`, karena `Menu` mendefinisikan `__eq__`. Bagian 3 membuktikan dua instance berbeda dengan kode yang sama dianggap satu, sehingga menu yang dimuat ulang dari file pun tetap terkumpul di kunci yang sama. `sorted(terjual)` mengurutkan kunci dict dengan `__lt__`, dari menu termurah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def __repr__(self):
                return f"Menu({self.kode!r}, {self.nama!r}, {self.harga!r})"

            def __str__(self):
                return f"{self.nama} seharga {self.harga}"

            def __eq__(self, lain):
                if not isinstance(lain, Menu):
                    return NotImplemented
                return self.kode == lain.kode


        kopi = Menu("KP-01", "Kopi susu", 18000)
        favorit = {kopi}
        `,
        { filename: 'set_menu.py' },
      ),
      code(
        'text',
        `
        $ python set_menu.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/set_menu.py", line 22, in <module>
            favorit = {kopi}
                      ^^^^^^
        TypeError: cannot use 'Menu' as a set element (unhashable type: 'Menu')
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__eq__` didefinisikan tanpa `__hash__`, sehingga hash-nya otomatis dimatikan sesuai aturan language reference. Pesan Python 3.14 menyebut langsung bahwa `Menu` tidak bisa menjadi isi set, perbaikan pesan error yang dicatat whatsnew 3.14. Tambahkan `__hash__` yang memakai atribut yang sama dengan `__eq__`.',
      ),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def __repr__(self):
                return f"Menu({self.kode!r}, {self.nama!r}, {self.harga!r})"

            def __str__(self):
                return f"{self.nama} seharga {self.harga}"


        daftar = [Menu("KP-03", "Latte", 22000), Menu("KP-01", "Kopi susu", 18000)]
        print(sorted(daftar))
        `,
        { filename: 'urut_tanpa_lt.py' },
      ),
      code(
        'text',
        `
        $ python urut_tanpa_lt.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/urut_tanpa_lt.py", line 17, in <module>
            print(sorted(daftar))
                  ~~~~~~^^^^^^^^
        TypeError: '<' not supported between instances of 'Menu' and 'Menu'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`sorted` butuh `<`, dan class tanpa `__lt__` tidak punya arti untuk operator itu. Tambahkan `__lt__`, atau urutkan dengan `key`, misalnya `sorted(daftar, key=lambda m: m.harga)`, bila urutan itu hanya dibutuhkan di satu tempat.',
      ),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def __str__(self):
                return self.harga


        print(Menu("KP-01", "Kopi susu", 18000))
        `,
        { filename: 'str_angka.py' },
      ),
      code(
        'text',
        `
        $ python str_angka.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/str_angka.py", line 13, in <module>
            print(Menu("KP-01", "Kopi susu", 18000))
            ~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        TypeError: __str__ returned non-string (type int)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__str__` dan `__repr__` wajib mengembalikan string, dan language reference menyebutnya terang-terangan. Ubah angka dengan f-string atau `str()` sebelum dikembalikan.',
      ),
      code(
        'python',
        `
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def __eq__(self, lain):
                return self.kode == lain.kode


        kopi = Menu("KP-01", "Kopi susu", 18000)
        print(kopi == "KP-01")
        `,
        { filename: 'eq_tanpa_cek.py' },
      ),
      code(
        'text',
        `
        $ python eq_tanpa_cek.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/eq_tanpa_cek.py", line 14, in <module>
            print(kopi == "KP-01")
                  ^^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/eq_tanpa_cek.py", line 10, in __eq__
            return self.kode == lain.kode
                                ^^^^^^^^^
        AttributeError: 'str' object has no attribute 'kode'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__eq__` tanpa pemeriksaan jenis mengira objek lain selalu punya atribut `kode`. Perbandingan dengan string, None, atau angka lalu gagal dengan `AttributeError`, padahal `==` seharusnya cukup menjawab False. Periksa jenisnya lebih dulu dan kembalikan `NotImplemented`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: cannot use 'Menu' as a set element (unhashable type: 'Menu')`",
            '`__eq__` ditulis tanpa `__hash__`',
            'Tambahkan `__hash__` dari atribut yang sama dengan `__eq__`',
          ],
          [
            "`TypeError: '<' not supported between instances of 'Menu' and 'Menu'`",
            'Diurutkan tanpa `__lt__`',
            'Tambahkan `__lt__`, atau pakai `key` di `sorted`',
          ],
          [
            '`TypeError: __str__ returned non-string (type int)`',
            '`__str__` mengembalikan angka',
            'Kembalikan string, misalnya lewat f-string',
          ],
          [
            "`AttributeError: 'str' object has no attribute 'kode'` di `__eq__`",
            'Jenis objek lain tidak diperiksa',
            'Periksa `isinstance` dan kembalikan `NotImplemented`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memanggil `kopi.__str__()` langsung',
            'Nama method-nya terlihat jelas',
            'Special method untuk dipanggil Python, jadi tulis `str(kopi)` atau `print(kopi)`',
          ],
          [
            '`__repr__` yang hanya berisi nama, misalnya Kopi susu',
            'Enak dibaca',
            'Saat debugging, string Kopi susu dan objek `Menu` tidak bisa dibedakan',
          ],
          [
            '`__eq__` dan `__hash__` dari atribut yang bisa berubah',
            'Atribut itulah penentu kesamaan',
            'Language reference memperingatkan objek bisa tersesat di set bila hash-nya berubah',
          ],
          [
            'Mengembalikan False alih-alih `NotImplemented` untuk jenis lain',
            'Hasilnya sama-sama tidak sama',
            'Python tidak mendapat kesempatan mencoba cara pembanding milik objek lainnya',
          ],
        ],
      ),
      p(
        'Baris ketiga tabel menjelaskan kenapa `Menu` memakai kode, bukan harga, untuk `__eq__` dan `__hash__`. Harga bisa berubah saat promo, sedangkan kode tetap. Language reference menyebut hash sebuah kunci tidak boleh berubah, karena objek yang hash-nya berubah akan tersimpan di tempat yang salah di dalam set atau dict.',
      ),
      callout(
        'info',
        'Masih banyak special method',
        'Language reference memuat daftar lengkapnya, termasuk `__add__` untuk `+`, `__getitem__` untuk indeks dengan kurung siku, dan `__iter__` untuk perulangan `for`. `__iter__` dibahas di kategori Python Mahir bersama iterator dan generator.',
      ),

      references(
        {
          label: 'Data model: Special method names',
          href: 'https://docs.python.org/3.14/reference/datamodel.html#special-method-names',
          source: 'Python',
        },
        {
          label: 'object.__repr__',
          href: 'https://docs.python.org/3.14/reference/datamodel.html#object.__repr__',
          source: 'Python',
          note: 'Tampilan yang menyerupai kode, dan dipakai untuk `str` bila `__str__` tidak ada',
        },
        {
          label: 'object.__eq__',
          href: 'https://docs.python.org/3.14/reference/datamodel.html#object.__eq__',
          source: 'Python',
          note: '`NotImplemented` dan `__ne__` yang mengikuti `__eq__`',
        },
        {
          label: 'object.__hash__',
          href: 'https://docs.python.org/3.14/reference/datamodel.html#object.__hash__',
          source: 'Python',
          note: '`__hash__` yang hilang saat `__eq__` ditulis',
        },
        {
          label: 'object.__len__',
          href: 'https://docs.python.org/3.14/reference/datamodel.html#object.__len__',
          source: 'Python',
        },
        {
          label: 'Sorting Techniques: Odds and Ends',
          href: 'https://docs.python.org/3.14/howto/sorting.html#odds-and-ends',
          source: 'Python',
          note: 'Pengurutan memakai `<`',
        },
        {
          label: 'any',
          href: 'https://docs.python.org/3.14/builtins/functions.html#any',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'inheritance-dan-komposisi',
    'Inheritance dan Komposisi',
    13,
    'Membuat class turunan yang mewarisi dan mengganti method induknya, memakai super, membaca MRO, memberi exception atribut sendiri seperti janji sub-bab 2.3, dan memilih komposisi bila hubungan dua class bukan jenis dari.',
    [
      p(
        'Menu Kopi Pagi makin beragam. Minuman bisa dipesan panas atau dingin, dan beberapa menu sedang promo dengan potongan persen. Menyalin seluruh class `Menu` untuk setiap jenis berarti setiap perbaikan harus diulang di beberapa tempat. Di sisi lain, sub-bab 2.3 meninggalkan janji, yaitu exception yang membawa nama menu dan sisa stok sebagai atribut, bukan hanya teks pesan.',
      ),
      p(
        'Tutorial resmi menyebut sebuah fitur bahasa tidak layak disebut class tanpa inheritance. Sub-bab ini membahas class turunan yang mewarisi atribut dan method induknya lalu mengganti sebagian, `super()` untuk memanggil versi milik induk, urutan pencarian method, dan exception dengan atribut. Di bagian akhir dibahas komposisi, alternatif inheritance yang sering lebih tepat.',
      ),

      terms(
        {
          term: 'inheritance',
          meaning:
            'Cara membuat class baru dari class yang sudah ada, ditulis `class Minuman(Menu)`. Class baru mewarisi semua atribut dan method induknya.',
        },
        {
          term: 'base class dan derived class',
          meaning:
            'Istilah tutorial resmi untuk class induk, seperti `Menu`, dan class turunannya, seperti `Minuman`. Sub-bab 2.3 sudah memakai hubungan ini untuk exception.',
        },
        {
          term: 'override',
          meaning:
            'Menulis method di class turunan dengan nama yang sama dengan method induk, sehingga versi turunan yang dipakai.',
        },
        {
          term: '`super()`',
          meaning:
            'Fungsi bawaan yang memberi akses ke method class induk, misalnya `super().__init__(...)` untuk menjalankan `__init__` milik induk.',
        },
        {
          term: 'MRO (method resolution order)',
          meaning:
            'Urutan class yang diperiksa Python saat mencari sebuah atribut atau method, tersimpan di atribut `__mro__` milik class.',
        },
        {
          term: 'komposisi',
          meaning:
            'Membangun class dari objek lain yang disimpan sebagai atribut, misalnya `Pesanan` yang menyimpan list item miliknya, alih-alih menjadi turunan list.',
        },
      ),

      h2('1. Class turunan dan override'),
      code(
        'python',
        `
        """Menu Kopi Pagi dan turunannya."""


        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga

            def harga_untuk(self, jumlah):
                return self.harga * jumlah

            def __str__(self):
                return f"{self.nama} {self.harga}"


        class Minuman(Menu):
            """Menu minuman, dengan pilihan panas atau dingin."""

            def __init__(self, kode, nama, harga, dingin=False):
                super().__init__(kode, nama, harga)
                self.dingin = dingin

            def __str__(self):
                suhu = "dingin" if self.dingin else "panas"
                return f"{self.nama} {suhu} {self.harga}"


        class MenuPromo(Menu):
            """Menu dengan potongan persen."""

            def __init__(self, kode, nama, harga, potongan):
                super().__init__(kode, nama, harga)
                self.potongan = potongan

            def harga_untuk(self, jumlah):
                normal = super().harga_untuk(jumlah)
                return normal - normal * self.potongan // 100

            def __str__(self):
                return f"{self.nama} promo {self.potongan} persen"
        `,
        { filename: 'menu.py' },
      ),
      code(
        'python',
        `
        from menu import Menu, Minuman

        kopi = Minuman("KP-01", "Kopi susu", 18000, dingin=True)
        roti = Menu("MK-05", "Roti bakar", 15000)
        print(kopi)
        print(roti)
        print(kopi.harga_untuk(2))
        print(isinstance(kopi, Menu), isinstance(roti, Minuman))
        print([kelas.__name__ for kelas in Minuman.__mro__])
        `,
        { filename: 'turunan.py' },
      ),
      code(
        'text',
        `
        $ python turunan.py
        Kopi susu dingin 18000
        Roti bakar 15000
        36000
        True False
        ['Minuman', 'Menu', 'object']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`class Minuman(Menu)` membuat class turunan. Tutorial resmi menjelaskan bahwa atribut yang tidak ditemukan di class turunan dicari di class induknya, sehingga `kopi.harga_untuk(2)` memakai method milik `Menu` tanpa ditulis ulang. `Minuman` mengganti dua hal, yaitu `__init__` yang menerima `dingin`, dan `__str__` yang menyebut suhunya. Mengganti method induk dengan nama yang sama inilah yang disebut override.',
      ),
      p(
        '`isinstance(kopi, Menu)` bernilai True, karena sebuah `Minuman` juga sebuah `Menu`, tetapi tidak sebaliknya. `__mro__` memperlihatkan urutan pencarian yang dipakai Python, dari `Minuman`, lalu `Menu`, lalu `object`, induk semua class di Python.',
      ),

      h2('2. super() dan polymorphism'),
      code(
        'python',
        `
        from menu import Menu, MenuPromo, Minuman

        daftar = [
            Minuman("KP-01", "Kopi susu", 18000),
            Menu("MK-05", "Roti bakar", 15000),
            MenuPromo("KP-03", "Latte", 22000, potongan=20),
        ]
        for menu in daftar:
            print(f"{type(menu).__name__:<10}{menu.nama:<12}{menu.harga_untuk(2):>7}")
        `,
        { filename: 'promo.py' },
      ),
      code(
        'text',
        `
        $ python promo.py
        Minuman   Kopi susu     36000
        Menu      Roti bakar    30000
        MenuPromo Latte         35200
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`super().__init__(kode, nama, harga)` di `Minuman` dan `MenuPromo` menjalankan `__init__` milik `Menu`, sehingga pengisian atribut dasar tidak ditulis ulang. Dokumentasi `super` menyebutnya cara mengakses method warisan yang sudah di-override. `MenuPromo.harga_untuk` memanggil `super().harga_untuk(jumlah)` untuk mendapat harga normal, lalu memotongnya sesuai persen promo. Ini memperluas method induk, bukan menggantinya sama sekali.',
      ),
      p(
        'Perulangan memanggil `harga_untuk(2)` yang sama untuk ketiga objek, dan setiap objek menjawab dengan caranya sendiri, sehingga Latte promo hanya 35.200 untuk dua gelas. Kode pemanggil tidak perlu tahu jenis menu yang ia pegang. Kemampuan ini disebut polymorphism, dan inilah keuntungan utama inheritance.',
      ),

      h2('3. Exception dengan atribut sendiri'),
      code(
        'python',
        `
        class StokHabisError(Exception):
            """Menu yang diminta sudah habis, lengkap dengan sisa stoknya."""

            def __init__(self, nama, sisa):
                super().__init__(f"{nama} tinggal {sisa}")
                self.nama = nama
                self.sisa = sisa


        try:
            raise StokHabisError("Croissant", 2)
        except StokHabisError as err:
            print("Pesan:", err)
            print("Sisa:", err.sisa)
            if err.sisa > 0:
                print(f"Tawarkan {err.sisa} {err.nama} yang tersisa")
        `,
        { filename: 'stok_habis.py' },
      ),
      code(
        'text',
        `
        $ python stok_habis.py
        Pesan: Croissant tinggal 2
        Sisa: 2
        Tawarkan 2 Croissant yang tersisa
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini janji sub-bab 2.3. `StokHabisError` kini punya `__init__` yang menerima nama dan sisa stok, menyusun pesan untuk `super().__init__`, lalu menyimpan keduanya sebagai atribut. Pesan exception tetap muncul seperti biasa, sedangkan pemanggil bisa membaca `err.sisa` sebagai angka dan memutuskan sesuatu darinya, tanpa memotong-motong teks pesan. Tutorial resmi menyebut class exception biasanya dibuat sederhana, sering hanya menyediakan beberapa atribut untuk dibaca handler, persis seperti ini.',
      ),

      h2('4. Komposisi, saat hubungannya bukan jenis dari'),
      p(
        'Inheritance cocok bila class turunan memang sebuah jenis dari induknya, seperti minuman adalah sebuah menu. Dimas tergoda membuat `Pesanan` sebagai turunan `list`, karena pesanan memang berisi daftar item.',
      ),
      code(
        'python',
        `
        from menu import Menu


        class Pesanan(list):
            """Pesanan yang mewarisi list."""

            def total(self):
                return sum(menu.harga_untuk(jumlah) for menu, jumlah in self)


        meja = Pesanan()
        meja.append((Menu("KP-01", "Kopi susu", 18000), 2))
        meja.append("Kopi susu dua")
        print(len(meja))
        print(meja.total())
        `,
        { filename: 'pesanan_list.py' },
      ),
      code(
        'text',
        `
        $ python pesanan_list.py
        2
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/pesanan_list.py", line 15, in <module>
            print(meja.total())
                  ~~~~~~~~~~^^
          File "/home/dimas/belajar-python/pesanan_list.py", line 8, in total
            return sum(menu.harga_untuk(jumlah) for menu, jumlah in self)
          File "/home/dimas/belajar-python/pesanan_list.py", line 8, in <genexpr>
            return sum(menu.harga_untuk(jumlah) for menu, jumlah in self)
                                                    ^^^^^^^^^^^^
        ValueError: too many values to unpack (expected 2)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Pesanan` mewarisi semua method list, termasuk `append` yang menerima apa saja. Teks Kopi susu dua masuk tanpa pemeriksaan, dan masalahnya baru meledak di `total`, saat teks itu dicoba di-unpack menjadi menu dan jumlah. Tutorial resmi memang menyebut tipe bawaan boleh dijadikan class induk, tetapi dengan begitu seluruh method-nya ikut menjadi bagian class, termasuk yang melewati aturanmu.',
      ),
      code(
        'python',
        `
        from menu import Menu


        class Pesanan:
            """Pesanan yang menyimpan item di dalam list miliknya."""

            def __init__(self):
                self._item = []

            def tambah(self, menu, jumlah):
                if not isinstance(menu, Menu):
                    raise TypeError(f"yang dipesan harus Menu, bukan {type(menu).__name__}")
                self._item.append((menu, jumlah))

            def total(self):
                return sum(menu.harga_untuk(jumlah) for menu, jumlah in self._item)


        meja = Pesanan()
        meja.tambah(Menu("KP-01", "Kopi susu", 18000), 2)
        print(meja.total())
        meja.tambah("Kopi susu dua", 1)
        `,
        { filename: 'pesanan_komposisi.py' },
      ),
      code(
        'text',
        `
        $ python pesanan_komposisi.py
        36000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/pesanan_komposisi.py", line 22, in <module>
            meja.tambah("Kopi susu dua", 1)
            ~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/pesanan_komposisi.py", line 12, in tambah
            raise TypeError(f"yang dipesan harus Menu, bukan {type(menu).__name__}")
        TypeError: yang dipesan harus Menu, bukan str
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Versi komposisi menyimpan list sebagai atribut `_item`, dan hanya `tambah` yang mengisinya. Aturan bahwa yang dipesan harus `Menu` kini ditegakkan di pintu masuk, dan teks ditolak sebelum sempat masuk. Pertanyaan sederhana untuk memilih adalah apakah hubungannya jenis dari atau punya. Minuman adalah jenis dari menu, sehingga inheritance tepat. Pesanan punya daftar item, sehingga komposisi lebih tepat.',
      ),

      h2('Coba sendiri'),
      p('Class `Teh` di bawah tidak menulis apa pun di badannya. Tebak dua baris yang dicetak.'),
      code(
        'python',
        `
        from menu import Minuman


        class Teh(Minuman):
            pass


        teh = Teh("TH-01", "Teh tarik", 15000)
        print(teh)
        print([kelas.__name__ for kelas in Teh.__mro__])
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        Teh tarik panas 15000
        ['Teh', 'Minuman', 'Menu', 'object']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Teh` mewarisi `__init__` dan `__str__` dari `Minuman`, dan `harga_untuk` dari `Menu`. `__mro__` memperlihatkan urutan pencariannya, dan Python berhenti di class pertama yang punya atribut yang dicari. `__str__` ditemukan di `Minuman`, sehingga tehnya tercetak panas, nilai bawaan parameter `dingin`.',
      ),

      h2('Rangkuman'),
      ul(
        '`class Turunan(Induk)` mewarisi semua atribut dan method induk, dan method dengan nama yang sama di turunan meng-override versi induk.',
        '`super().__init__(...)` menjalankan `__init__` induk, dan `super().method(...)` memanggil versi induk untuk diperluas.',
        'Python mencari atribut mengikuti `__mro__`, dari class itu sendiri ke induk-induknya sampai `object`.',
        'Exception buatan sendiri bisa membawa atribut lewat `__init__` yang memanggil `super().__init__(pesan)`.',
        'Pakai inheritance untuk hubungan jenis dari, dan komposisi untuk hubungan punya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menggabungkan semuanya di kasir. `Pesanan` memakai komposisi dan berbagi stok dengan seluruh kasir, sedangkan item pesanannya boleh berupa `Menu`, `Minuman`, atau `MenuPromo`. Saat stok kurang, `StokHabisError` membawa sisa stok yang dipakai untuk mencatat jumlah yang masih tersedia.',
      ),
      code(
        'python',
        `
        from menu import Menu, MenuPromo, Minuman


        class StokHabisError(Exception):
            """Menu yang diminta sudah habis, lengkap dengan sisa stoknya."""

            def __init__(self, nama, sisa):
                super().__init__(f"{nama} tinggal {sisa}")
                self.nama = nama
                self.sisa = sisa


        class Pesanan:
            """Pesanan satu meja, memakai stok bersama."""

            def __init__(self, meja, stok):
                self.meja = meja
                self.stok = stok
                self._item = []

            def tambah(self, menu, jumlah):
                sisa = self.stok.get(menu.kode, 0)
                if sisa < jumlah:
                    raise StokHabisError(menu.nama, sisa)
                self.stok[menu.kode] = sisa - jumlah
                self._item.append((menu, jumlah))

            def cetak(self):
                print(f"Meja {self.meja}")
                for menu, jumlah in self._item:
                    print(f"  {str(menu):<22}{jumlah:>2}{menu.harga_untuk(jumlah):>8}")
                total = sum(menu.harga_untuk(jumlah) for menu, jumlah in self._item)
                print(f"  {'Total':<24}{total:>8}")


        stok = {"KP-01": 30, "KP-03": 10, "MK-05": 2}
        meja = Pesanan(5, stok)
        for menu, jumlah in [
            (Minuman("KP-01", "Kopi susu", 18000, dingin=True), 2),
            (MenuPromo("KP-03", "Latte", 22000, potongan=20), 1),
            (Menu("MK-05", "Roti bakar", 15000), 3),
        ]:
            try:
                meja.tambah(menu, jumlah)
            except StokHabisError as err:
                print(f"{err.nama} kurang, tinggal {err.sisa}. Dicatat {err.sisa} saja.")
                meja.tambah(menu, err.sisa)
        meja.cetak()
        `,
        { filename: 'kasir_campuran.py' },
      ),
      code(
        'text',
        `
        $ python kasir_campuran.py
        Roti bakar kurang, tinggal 2. Dicatat 2 saja.
        Meja 5
          Kopi susu dingin 18000 2   36000
          Latte promo 20 persen  1   17600
          Roti bakar 15000       2   30000
          Total                      83600
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`cetak` memanggil `str(menu)` dan `menu.harga_untuk(jumlah)` untuk setiap item tanpa memeriksa jenisnya, dan setiap jenis menjawab sendiri. Minuman menyebut suhunya, dan Latte promo menyebut potongannya sekaligus menghitung harga 17.600. Roti bakar diminta tiga tetapi stoknya dua. `tambah` memunculkan `StokHabisError`, dan handler membaca `err.nama` serta `err.sisa` untuk mencatat dua porsi yang tersedia. Tanpa atribut itu, handler harus memotong angka dari teks pesan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        class Menu:
            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga


        class Minuman(Menu):
            def __init__(self, kode, nama, harga, dingin=False):
                self.dingin = dingin


        kopi = Minuman("KP-01", "Kopi susu", 18000)
        print(kopi.kode)
        `,
        { filename: 'lupa_super.py' },
      ),
      code(
        'text',
        `
        $ python lupa_super.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/lupa_super.py", line 14, in <module>
            print(kopi.kode)
                  ^^^^^^^^^
        AttributeError: 'Minuman' object has no attribute 'kode'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__init__` milik `Minuman` menggantikan `__init__` milik `Menu`, dan tanpa `super().__init__(...)` versi induk tidak pernah dijalankan. Akibatnya `kode`, `nama`, dan `harga` tidak pernah dibuat, dan error baru muncul jauh dari penyebabnya, saat atributnya dibaca. Setiap `__init__` di class turunan hampir selalu perlu memanggil `super().__init__`.',
      ),
      code(
        'python',
        `
        class Menu:
            def __init__(self, kode, nama, harga):
                self.kode = kode
                self.nama = nama
                self.harga = harga


        class Minuman(Menu):
            def __init__(self, kode, nama, harga, dingin=False):
                super().__init__(kode, nama)
                self.dingin = dingin


        kopi = Minuman("KP-01", "Kopi susu", 18000)
        `,
        { filename: 'super_kurang.py' },
      ),
      code(
        'text',
        `
        $ python super_kurang.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/super_kurang.py", line 14, in <module>
            kopi = Minuman("KP-01", "Kopi susu", 18000)
          File "/home/dimas/belajar-python/super_kurang.py", line 10, in __init__
            super().__init__(kode, nama)
            ~~~~~~~~~~~~~~~~^^^^^^^^^^^^
        TypeError: Menu.__init__() missing 1 required positional argument: 'harga'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`super().__init__` menerima argumen yang sama dengan `__init__` milik induk. Pesannya menyebut `Menu.__init__()`, bukan `Minuman`, karena yang kekurangan argumen adalah panggilan ke induk. Teruskan semua argumen yang dibutuhkan induk.',
      ),
      code(
        'python',
        `
        class StokHabisError(Exception):
            def __init__(self, nama, sisa):
                super().__init__(f"{nama} tinggal {sisa}")
                self.nama = nama
                self.sisa = sisa


        raise StokHabisError("Croissant tinggal 0")
        `,
        { filename: 'exception_satu_argumen.py' },
      ),
      code(
        'text',
        `
        $ python exception_satu_argumen.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/exception_satu_argumen.py", line 8, in <module>
            raise StokHabisError("Croissant tinggal 0")
                  ~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^
        TypeError: StokHabisError.__init__() missing 1 required positional argument: 'sisa'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setelah `StokHabisError` punya `__init__` sendiri, bentuk lama dengan satu pesan teks dari sub-bab 2.3 tidak berlaku lagi. Semua tempat yang memunculkannya harus mengirim nama dan sisa. Cari semua `raise StokHabisError` di program sebelum mengubah `__init__` sebuah exception.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`AttributeError: 'Minuman' object has no attribute 'kode'`",
            '`super().__init__` lupa dipanggil',
            'Panggil `super().__init__(...)` di awal `__init__` turunan',
          ],
          [
            "`TypeError: Menu.__init__() missing 1 required positional argument: 'harga'`",
            'Argumen untuk induk kurang',
            'Teruskan semua argumen yang dibutuhkan `__init__` induk',
          ],
          [
            "`TypeError: StokHabisError.__init__() missing 1 required positional argument: 'sisa'`",
            'Exception dimunculkan dengan bentuk lama',
            'Perbarui semua `raise` agar mengirim argumen baru',
          ],
          [
            'Data salah masuk ke turunan `list`',
            'Method warisan seperti `append` melewati aturan',
            'Pakai komposisi dan satu method pintu masuk',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mewarisi class hanya untuk memakai ulang beberapa method',
            'Kodenya jadi lebih pendek',
            'Semua method induk ikut terbuka, seperti `append` pada `Pesanan`',
          ],
          [
            'Lupa `super().__init__()` di turunan',
            '`__init__` turunan sudah mengisi atribut barunya',
            'Atribut milik induk tidak pernah dibuat',
          ],
          [
            'Override dengan parameter berbeda, misalnya `harga_untuk(self)`',
            'Turunan itu tidak butuh jumlah',
            'Kode yang memanggil semua menu dengan cara yang sama tiba-tiba gagal',
          ],
          [
            'Rantai turunan yang sangat panjang',
            'Setiap jenis punya class sendiri',
            'Mencari asal sebuah method harus membaca banyak class sekaligus',
          ],
        ],
      ),
      p(
        'Baris ketiga tabel adalah syarat polymorphism. Perulangan di bagian 2 bekerja karena ketiga jenis menu menerima `harga_untuk(jumlah)` dengan cara yang sama. Satu turunan yang mengubah parameternya merusak semua kode yang memperlakukan menu secara seragam, dan error-nya baru muncul saat jenis itu kebetulan lewat.',
      ),
      callout(
        'info',
        'Multiple inheritance',
        'Python juga mengizinkan class dengan beberapa induk, `class C(A, B)`, dan tutorial resmi membahas urutan pencariannya. Untuk program seperti kasir, satu induk ditambah komposisi hampir selalu cukup, sehingga multiple inheritance tidak dibahas lebih jauh di sini.',
      ),

      references(
        {
          label: 'Classes: Inheritance',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#inheritance',
          source: 'Python',
          note: 'Pencarian atribut ke class induk dan override',
        },
        {
          label: 'Classes: Multiple Inheritance',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#multiple-inheritance',
          source: 'Python',
        },
        {
          label: 'Classes',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#classes',
          source: 'Python',
          note: 'Tipe bawaan yang boleh dijadikan class induk',
        },
        {
          label: 'super',
          href: 'https://docs.python.org/3.14/builtins/functions.html#super',
          source: 'Python',
        },
        {
          label: 'type.__mro__',
          href: 'https://docs.python.org/3.14/reference/datamodel.html#type.__mro__',
          source: 'Python',
        },
        {
          label: 'Errors and Exceptions: User-defined Exceptions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#user-defined-exceptions',
          source: 'Python',
          note: 'Exception yang menyediakan atribut untuk handler',
        },
      ),
    ],
  ),
  written(
    'dataclass',
    'dataclass',
    13,
    'Membuat class data dengan @dataclass yang menulis __init__, __repr__, dan __eq__ sendiri, default dengan field dan default_factory, validasi di __post_init__, frozen dan order, asdict dan replace, lalu transaksi laporan harian sebagai dataclass.',
    [
      p(
        'Class `Menu` di sub-bab 4.3 butuh lima method hanya supaya bisa dicetak dengan jelas, dibandingkan, dan masuk ke set. Hampir semuanya pola yang sama, menyalin atribut di `__init__`, menyusun repr dari atribut, lalu membandingkan atribut satu per satu. Dimas mulai bosan menulis ulang pola itu untuk setiap class kecil.',
      ),
      p(
        'Tutorial resmi menyebut dataclass cara yang idiomatis untuk menyatukan beberapa data bernama, mirip record di bahasa lain. Sub-bab 4.5 Python Dasar dan praktik 3.6 sama-sama menjanjikannya. Sub-bab ini membahas `@dataclass` yang menulis method-method itu sendiri, cara memberi nilai bawaan dengan aman, validasi, objek yang tidak bisa diubah, dan cara mengubah dataclass menjadi dict untuk JSON.',
      ),

      terms(
        {
          term: 'dataclass',
          meaning:
            'Class yang diberi decorator `@dataclass` dari modul `dataclasses`. Dokumentasinya menyebut decorator ini menambahkan special method seperti `__init__` dan `__repr__` secara otomatis.',
        },
        {
          term: 'field',
          meaning:
            'Satu atribut dataclass, ditulis sebagai nama dengan anotasi tipe di badan class, seperti `harga: int`. Hanya nama yang punya anotasi yang menjadi field.',
        },
        {
          term: 'anotasi tipe',
          meaning:
            'Keterangan jenis data sesudah titik dua, seperti `: int`. Dataclass memakainya untuk menemukan field, tetapi tidak memeriksa jenis nilainya. Pemeriksaan jenis dibahas di kategori Python Mahir.',
        },
        {
          term: '`default_factory`',
          meaning:
            'Argumen `field()` berisi fungsi yang dipanggil untuk membuat nilai bawaan baru bagi setiap instance, misalnya `field(default_factory=list)`.',
        },
        {
          term: '`__post_init__`',
          meaning:
            'Method yang dipanggil otomatis oleh `__init__` buatan dataclass sesudah semua field diisi, tempat validasi ditaruh.',
        },
        {
          term: '`frozen` dan `order`',
          meaning:
            'Pilihan `@dataclass(frozen=True)` membuat field tidak bisa diubah sesudah dibuat, dan `order=True` menambahkan `<` serta pembanding lain.',
        },
      ),

      h2('1. dataclass pertama'),
      code(
        'python',
        `
        from dataclasses import dataclass


        @dataclass
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            kode: str
            nama: str
            harga: int

            def harga_untuk(self, jumlah):
                return self.harga * jumlah


        kopi = Menu("KP-01", "Kopi susu", 18000)
        print(kopi)
        print(kopi == Menu("KP-01", "Kopi susu", 18000))
        print(kopi.harga_untuk(2))
        print(Menu("KP-09", "Teh tarik", "lima belas ribu"))
        `,
        { filename: 'menu_dc.py' },
      ),
      code(
        'text',
        `
        $ python menu_dc.py
        Menu(kode='KP-01', nama='Kopi susu', harga=18000)
        True
        36000
        Menu(kode='KP-09', nama='Teh tarik', harga='lima belas ribu')
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Badan class hanya berisi tiga baris field dan satu method, tetapi instance-nya langsung bisa dibuat dengan tiga argumen, dicetak dengan repr yang lengkap, dan dibandingkan dengan `==`. Dokumentasi menyebut `@dataclass` memeriksa class untuk menemukan field, yaitu class variable yang punya anotasi tipe, lalu membuat `__init__` dengan parameter sesuai urutan field. Method biasa seperti `harga_untuk` tetap bisa ditulis seperti di class lain.',
      ),
      p(
        'Baris terakhir penting. Harga berupa teks diterima tanpa protes, karena dokumentasi menyebut `@dataclass` tidak memeriksa tipe yang ditulis di anotasi. Anotasi `int` hanya keterangan untuk pembaca dan alat bantu. Bagian 3 memperlihatkan cara menambahkan pemeriksaan sendiri.',
      ),

      h2('2. Nilai bawaan dan default_factory'),
      code(
        'python',
        `
        from dataclasses import dataclass, field


        @dataclass
        class Pesanan:
            """Pesanan satu meja."""

            meja: int
            item: list = field(default_factory=list)
            catatan: str = ""


        meja1 = Pesanan(1)
        meja2 = Pesanan(2, catatan="tanpa gula")
        meja1.item.append(("KP-01", 2))
        print(meja1)
        print(meja2)
        `,
        { filename: 'pesanan_dc.py' },
      ),
      code(
        'text',
        `
        $ python pesanan_dc.py
        Pesanan(meja=1, item=[('KP-01', 2)], catatan='')
        Pesanan(meja=2, item=[], catatan='tanpa gula')
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Field dengan nilai bawaan ditulis seperti parameter fungsi, `catatan: str = ""`. Untuk list, nilai bawaannya ditulis lewat `field(default_factory=list)`, yang memanggil `list()` setiap kali instance baru dibuat, sehingga `meja1` dan `meja2` punya list masing-masing. Dokumentasi menjelaskan bahwa dataclass menolak `item: list = []` justru untuk mencegah list bersama, jebakan yang sama dengan default mutable di sub-bab 5.2 Python Dasar dan class variable di sub-bab 4.1. Bagian Saat error-nya muncul memperlihatkan penolakannya.',
      ),

      h2('3. Validasi di __post_init__'),
      code(
        'python',
        `
        from dataclasses import dataclass


        @dataclass
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            kode: str
            nama: str
            harga: int

            def __post_init__(self):
                if not isinstance(self.harga, int) or self.harga <= 0:
                    raise ValueError(f"harga {self.nama} tidak sah: {self.harga!r}")


        print(Menu("KP-01", "Kopi susu", 18000))
        for data in [("KP-09", "Teh tarik", "15000"), ("MK-05", "Roti bakar", -15000)]:
            try:
                Menu(*data)
            except ValueError as err:
                print("Ditolak:", err)
        `,
        { filename: 'menu_post_init.py' },
      ),
      code(
        'text',
        `
        $ python menu_post_init.py
        Menu(kode='KP-01', nama='Kopi susu', harga=18000)
        Ditolak: harga Teh tarik tidak sah: '15000'
        Ditolak: harga Roti bakar tidak sah: -15000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi menyebut `__post_init__` dipanggil oleh `__init__` buatan dataclass, sesudah semua field terisi. Di sinilah aturan seperti harga positif ditaruh, karena `__init__`-nya sendiri ditulis dataclass. `Menu(*data)` membongkar tuple menjadi tiga argumen, cara yang sama dengan `*pesanan` di sub-bab 5.2 Python Dasar. Harga berupa teks dan harga minus kini ditolak dengan `ValueError` sejak instance dibuat.',
      ),

      h2('4. frozen dan order'),
      code(
        'python',
        `
        from dataclasses import dataclass


        @dataclass(frozen=True, order=True)
        class Menu:
            """Menu yang tidak bisa diubah, diurutkan menurut harga lalu kode."""

            harga: int
            kode: str
            nama: str


        daftar = [
            Menu(22000, "KP-03", "Latte"),
            Menu(15000, "MK-05", "Roti bakar"),
            Menu(18000, "KP-01", "Kopi susu"),
        ]
        for menu in sorted(daftar):
            print(menu.harga, menu.nama)
        print(len({daftar[0], Menu(22000, "KP-03", "Latte")}))
        `,
        { filename: 'menu_beku.py' },
      ),
      code(
        'text',
        `
        $ python menu_beku.py
        15000 Roti bakar
        18000 Kopi susu
        22000 Latte
        1
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi menyebut `order=True` membuat pembanding yang membandingkan instance seperti tuple berisi field-field-nya, sesuai urutan penulisan. Field pertama di sini `harga`, sehingga `sorted` mengurutkan dari yang termurah, dan kode baru dibandingkan bila harganya sama. Urutan field menentukan urutan pengurutan.',
      ),
      p(
        '`frozen=True` membuat field tidak bisa diubah sesudah instance dibuat. Karena objeknya tetap dan `__eq__` juga dibuat, dokumentasi menyebut dataclass ikut membuat `__hash__`, sehingga menu bisa masuk set tanpa menulis apa pun, dan dua menu yang sama hanya dihitung sekali. Dataclass yang tidak frozen sebaliknya dibuat tidak bisa di-hash, karena isinya bisa berubah.',
      ),

      h2('5. asdict, replace, dan JSON'),
      code(
        'python',
        `
        import json
        from dataclasses import asdict, dataclass, replace


        @dataclass(frozen=True)
        class Menu:
            """Satu menu Kopi Pagi beserta harganya."""

            kode: str
            nama: str
            harga: int


        kopi = Menu("KP-01", "Kopi susu", 18000)
        promo = replace(kopi, harga=15000)
        print(promo)
        print(kopi)
        print(asdict(promo))
        print(json.dumps([asdict(kopi), asdict(promo)]))
        `,
        { filename: 'menu_json.py' },
      ),
      code(
        'text',
        `
        $ python menu_json.py
        Menu(kode='KP-01', nama='Kopi susu', harga=15000)
        Menu(kode='KP-01', nama='Kopi susu', harga=18000)
        {'kode': 'KP-01', 'nama': 'Kopi susu', 'harga': 15000}
        [{"kode": "KP-01", "nama": "Kopi susu", "harga": 18000}, {"kode": "KP-01", "nama": "Kopi susu", "harga": 15000}]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`replace` membuat salinan dengan beberapa field diganti, cara wajar mengubah dataclass yang frozen tanpa menyentuh aslinya, sehingga `kopi` tetap 18.000. `asdict` mengubah dataclass menjadi dict, dan dict itu bisa langsung diubah menjadi JSON dengan `json.dumps` dari sub-bab 3.4. Untuk field yang tidak dikenal JSON, seperti `datetime`, ubah dulu nilainya menjadi teks ISO 8601 seperti di sub-bab 3.5.',
      ),

      h2('Coba sendiri'),
      p(
        'Kali ini field pertama adalah `kode`, dan `order=True` dipasang. Tebak urutan nama menu yang dicetak.',
      ),
      code(
        'python',
        `
        from dataclasses import dataclass


        @dataclass(order=True)
        class Menu:
            kode: str
            nama: str
            harga: int


        daftar = [
            Menu("KP-03", "Latte", 22000),
            Menu("MK-05", "Roti bakar", 15000),
            Menu("KP-01", "Kopi susu", 18000),
        ]
        print([menu.nama for menu in sorted(daftar)])
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        ['Kopi susu', 'Latte', 'Roti bakar']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Urutannya menurut kode, KP-01, KP-03, lalu MK-05, bukan menurut harga. `order=True` membandingkan field dari atas ke bawah, dan field pertamanya `kode`. Bila yang diinginkan urutan harga, taruh `harga` sebagai field pertama seperti di bagian 4, atau urutkan dengan `key`.',
      ),

      h2('Rangkuman'),
      ul(
        '`@dataclass` membuat `__init__`, `__repr__`, dan `__eq__` dari field yang ditulis dengan anotasi tipe.',
        'Anotasi tipe tidak diperiksa, jadi taruh validasi di `__post_init__`.',
        'Nilai bawaan list atau dict ditulis dengan `field(default_factory=list)`, bukan `= []`.',
        '`frozen=True` membuat field tetap dan instance bisa di-hash, sedangkan `order=True` mengurutkan menurut field dari atas.',
        '`replace` membuat salinan dengan field yang diganti, dan `asdict` mengubah dataclass menjadi dict untuk JSON.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Praktik 3.6 menyimpan setiap transaksi sebagai dict berisi kode, jumlah, dan waktu, dan menjanjikan bentuk yang lebih tetap di bab ini. Dimas mengubahnya menjadi dataclass frozen dengan classmethod untuk membangunnya dari satu baris CSV.',
      ),
      code(
        'text',
        `
        id,waktu,kode,jumlah
        T001,2026-11-21T00:05:00+00:00,KP-01,2
        T002,2026-11-21T00:12:00+00:00,MK-05,1
        T006,2026-11-21T01:45:00+00:00,KP-01,3
        `,
        { filename: 'transaksi.csv' },
      ),
      code(
        'python',
        `
        import csv
        from dataclasses import dataclass
        from datetime import datetime
        from zoneinfo import ZoneInfo

        WIB = ZoneInfo("Asia/Jakarta")


        @dataclass(frozen=True)
        class Transaksi:
            """Satu baris ekspor mesin kasir yang sudah diperiksa."""

            id: str
            waktu: datetime
            kode: str
            jumlah: int

            @classmethod
            def dari_baris(cls, baris):
                """Buat Transaksi dari dict hasil csv.DictReader."""
                return cls(
                    id=baris["id"],
                    waktu=datetime.fromisoformat(baris["waktu"]).astimezone(WIB),
                    kode=baris["kode"],
                    jumlah=int(baris["jumlah"]),
                )


        with open("transaksi.csv", newline="", encoding="utf-8") as f:
            transaksi = [Transaksi.dari_baris(baris) for baris in csv.DictReader(f)]

        print(transaksi[0])
        for t in transaksi:
            print(t.id, t.waktu.strftime("%H:%M"), t.kode, t.jumlah)
        print("Porsi KP-01:", sum(t.jumlah for t in transaksi if t.kode == "KP-01"))
        `,
        { filename: 'transaksi_dc.py' },
      ),
      code(
        'text',
        `
        $ python transaksi_dc.py
        Transaksi(id='T001', waktu=datetime.datetime(2026, 11, 21, 7, 5, tzinfo=zoneinfo.ZoneInfo(key='Asia/Jakarta')), kode='KP-01', jumlah=2)
        T001 07:05 KP-01 2
        T002 07:12 MK-05 1
        T006 08:45 KP-01 3
        Porsi KP-01: 5
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Transaksi.dari_baris` mengumpulkan semua konversi dari praktik 3.6 di satu tempat, yaitu waktu ISO 8601 menjadi `datetime` WIB dan jumlah menjadi int, lalu memanggil `cls(...)` dengan argumen bernama supaya jelas field mana yang diisi. Hasilnya dipakai dengan atribut, `t.jumlah` dan `t.waktu`, sehingga salah ketik nama langsung memunculkan `AttributeError` dengan saran nama, bukan `KeyError` dari dict. Karena frozen, transaksi tidak bisa terubah tanpa sengaja di tengah laporan, dan repr-nya memperlihatkan semua isinya saat debugging.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from dataclasses import dataclass


        @dataclass
        class Pesanan:
            meja: int
            item: list = []
        `,
        { filename: 'default_list.py' },
      ),
      code(
        'text',
        `
        $ python default_list.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/default_list.py", line 4, in <module>
            @dataclass
             ^^^^^^^^^
          File "/usr/local/lib/python3.14/dataclasses.py", line 1451, in dataclass
            return wrap(cls)
          File "/usr/local/lib/python3.14/dataclasses.py", line 1441, in wrap
            return _process_class(cls, init, repr, eq, order, unsafe_hash,
                                  frozen, match_args, kw_only, slots,
                                  weakref_slot)
          File "/usr/local/lib/python3.14/dataclasses.py", line 1066, in _process_class
            cls_fields.append(_get_field(cls, name, type, kw_only))
                              ~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/dataclasses.py", line 917, in _get_field
            raise ValueError(f'mutable default {type(f.default)} for field '
                             f'{f.name} is not allowed: use default_factory')
        ValueError: mutable default <class 'list'> for field item is not allowed: use default_factory
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dataclass menolak list sebagai nilai bawaan sejak class dibuat, sebelum satu instance pun ada. Dokumentasi menjelaskan bahwa dataclass menganggap nilai yang tidak bisa di-hash sebagai nilai yang bisa berubah, lalu menolaknya. Pesannya sendiri menyebut perbaikannya, `default_factory`. Traceback panjang di tengah berasal dari dalam modul `dataclasses` dan boleh dilewati.',
      ),
      code(
        'python',
        `
        from dataclasses import dataclass


        @dataclass(frozen=True)
        class Menu:
            kode: str
            nama: str
            harga: int


        kopi = Menu("KP-01", "Kopi susu", 18000)
        kopi.harga = 19000
        `,
        { filename: 'ubah_beku.py' },
      ),
      code(
        'text',
        `
        $ python ubah_beku.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/ubah_beku.py", line 12, in <module>
            kopi.harga = 19000
            ^^^^^^^^^^
          File "<string>", line 17, in __setattr__
        dataclasses.FrozenInstanceError: cannot assign to field 'harga'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Field dataclass frozen tidak bisa diberi nilai baru. Pasangan baris `File "<string>"` menunjuk `__setattr__` yang dibuat dataclass saat class didefinisikan, sehingga tidak punya file sumber. Pakai `replace` untuk membuat salinan dengan harga baru.',
      ),
      code(
        'python',
        `
        from dataclasses import dataclass


        @dataclass
        class Menu:
            kode: str
            nama: str = "Tanpa nama"
            harga: int
        `,
        { filename: 'urutan_default.py' },
      ),
      code(
        'text',
        `
        $ python urutan_default.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/urutan_default.py", line 4, in <module>
            @dataclass
             ^^^^^^^^^
          File "/usr/local/lib/python3.14/dataclasses.py", line 1451, in dataclass
            return wrap(cls)
          File "/usr/local/lib/python3.14/dataclasses.py", line 1441, in wrap
            return _process_class(cls, init, repr, eq, order, unsafe_hash,
                                  frozen, match_args, kw_only, slots,
                                  weakref_slot)
          File "/usr/local/lib/python3.14/dataclasses.py", line 1136, in _process_class
            _init_fn(all_init_fields,
            ~~~~~~~~^^^^^^^^^^^^^^^^^
                     std_init_fields,
                     ^^^^^^^^^^^^^^^^
            ...<9 lines>...
                     slots,
                     ^^^^^^
                     )
                     ^
          File "/usr/local/lib/python3.14/dataclasses.py", line 687, in _init_fn
            raise TypeError(f'non-default argument {f.name!r} '
                            f'follows default argument {seen_default.name!r}')
        TypeError: non-default argument 'harga' follows default argument 'nama'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Field tanpa nilai bawaan tidak boleh ditulis sesudah field yang punya nilai bawaan, aturan yang sama dengan parameter fungsi di sub-bab 5.2 Python Dasar, karena `__init__` buatan dataclass memakai urutan field. Pindahkan field dengan nilai bawaan ke bawah.',
      ),
      code(
        'python',
        `
        from dataclasses import dataclass


        @dataclass
        class Menu:
            kode = ""
            nama: str
            harga: int


        print(Menu("KP-01", "Kopi susu", 18000))
        `,
        { filename: 'tanpa_anotasi.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_anotasi.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tanpa_anotasi.py", line 11, in <module>
            print(Menu("KP-01", "Kopi susu", 18000))
                  ~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        TypeError: Menu.__init__() takes 3 positional arguments but 4 were given
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`kode = ""` tanpa anotasi bukan field, melainkan class variable biasa, karena dataclass hanya mengenali nama yang punya anotasi. `__init__` buatannya hanya menerima `nama` dan `harga`, dan pesan tentang jumlah argumen ikut menghitung `self`. Tulis `kode: str = ""` bila memang butuh nilai bawaan.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ValueError: mutable default <class 'list'> for field item is not allowed`",
            'List ditulis sebagai nilai bawaan',
            'Pakai `field(default_factory=list)`',
          ],
          [
            "`FrozenInstanceError: cannot assign to field 'harga'`",
            'Field dataclass frozen diubah',
            'Buat salinan dengan `replace`',
          ],
          [
            "`TypeError: non-default argument 'harga' follows default argument 'nama'`",
            'Field tanpa nilai bawaan ditulis sesudah field bernilai bawaan',
            'Pindahkan field bernilai bawaan ke bawah',
          ],
          [
            '`TypeError: Menu.__init__() takes 3 positional arguments but 4 were given`',
            'Satu atribut ditulis tanpa anotasi sehingga bukan field',
            'Tambahkan anotasi tipe',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira anotasi `int` menolak teks',
            'Tipenya tertulis jelas',
            'Dataclass tidak memeriksa tipe, dan harga berupa teks tetap diterima',
          ],
          [
            'Menulis `item: list = []`',
            'Sama dengan nilai bawaan parameter biasa',
            'Ditolak dengan `ValueError`, karena list bersama menjadi sumber bug',
          ],
          [
            'Memasang `order=True` tanpa memperhatikan urutan field',
            'Yang penting bisa diurutkan',
            'Urutannya mengikuti field pertama, yang belum tentu yang dimaksud',
          ],
          [
            'Mengira `frozen=True` membuat seluruh isi tidak bisa diubah',
            'Namanya berarti beku',
            'List di dalam field tetap bisa diubah isinya',
          ],
        ],
      ),
      code(
        'python',
        `
        from dataclasses import dataclass, field


        @dataclass(frozen=True)
        class Pesanan:
            meja: int
            item: list = field(default_factory=list)


        meja = Pesanan(1)
        meja.item.append(("KP-01", 2))
        print(meja)
        `,
        { filename: 'beku_dangkal.py' },
      ),
      code(
        'text',
        `
        $ python beku_dangkal.py
        Pesanan(meja=1, item=[('KP-01', 2)])
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris terakhir tabel terbukti di sini. `frozen=True` hanya menolak pemberian nilai baru pada field, sehingga `meja.item = []` ditolak, tetapi list yang sudah ada di dalam field tetap bisa diubah lewat `append`. Dokumentasi menyebut Python tidak bisa membuat objek yang benar-benar tidak bisa diubah, dan `frozen` hanya menirunya. Untuk data yang benar-benar tetap, pakai tuple di dalam field.',
      ),
      callout(
        'tip',
        'Kapan memakai dataclass',
        'Pakai dataclass untuk class yang tugas utamanya menyimpan data dengan beberapa method kecil, seperti menu, transaksi, dan baris laporan. Untuk class yang perilakunya rumit dan atributnya diatur ketat lewat property, seperti di sub-bab 4.2, class biasa sering lebih jelas.',
      ),

      references(
        {
          label: 'dataclasses: Data Classes',
          href: 'https://docs.python.org/3.14/library/dataclasses.html#dataclasses.dataclass',
          source: 'Python',
          note: 'Field dari anotasi, `order`, `frozen`, dan tipe yang tidak diperiksa',
        },
        {
          label: 'dataclasses.field',
          href: 'https://docs.python.org/3.14/library/dataclasses.html#dataclasses.field',
          source: 'Python',
        },
        {
          label: 'dataclasses: Mutable default values',
          href: 'https://docs.python.org/3.14/library/dataclasses.html#mutable-default-values',
          source: 'Python',
        },
        {
          label: 'dataclasses: Post-init processing',
          href: 'https://docs.python.org/3.14/library/dataclasses.html#post-init-processing',
          source: 'Python',
        },
        {
          label: 'dataclasses: Frozen instances',
          href: 'https://docs.python.org/3.14/library/dataclasses.html#frozen-instances',
          source: 'Python',
        },
        {
          label: 'dataclasses.replace',
          href: 'https://docs.python.org/3.14/library/dataclasses.html#dataclasses.replace',
          source: 'Python',
        },
        {
          label: 'Classes: Odds and Ends',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#odds-and-ends',
          source: 'Python',
          note: 'Dataclass sebagai record yang idiomatis',
        },
      ),
    ],
  ),
  written(
    'enum',
    'Enum untuk Pilihan yang Tetap',
    12,
    'Mengganti string penanda status dengan Enum, membaca name dan value, membandingkan dengan is, StrEnum dan auto untuk nilai teks, method dan property di dalam enum, memakai enum di match case, dan menyimpan enum ke JSON.',
    [
      p(
        'Layar antrean Kopi Pagi menampilkan status setiap pesanan, yaitu baru, diproses, siap, atau selesai. Dimas menyimpan status sebagai string, dan suatu hari pesanan yang sudah siap tidak pernah muncul di layar pengambilan. Penyebabnya status ditulis Siap dengan huruf besar di satu tempat dan siap di tempat lain, dan Python menganggap keduanya teks yang berbeda.',
      ),
      p(
        'Enum HOWTO menyebut enum sebagai kumpulan nama simbolik yang terikat pada nilai unik, paling berguna untuk variabel yang hanya boleh berisi salah satu dari sedikit pilihan. Sub-bab ini membahas `Enum` untuk status pesanan, `StrEnum` untuk nilai yang perlu berupa teks, method di dalam enum, enum di `match` yang melanjutkan sub-bab 3.5 Python Dasar, dan cara menyimpannya ke JSON.',
      ),

      terms(
        {
          term: 'enum',
          meaning:
            'Class turunan `Enum` yang berisi sekumpulan pilihan tetap, misalnya tahap pesanan. Dibuat dengan menulis nama dan nilai di badan class.',
        },
        {
          term: 'member',
          meaning:
            'Satu pilihan di dalam enum, seperti `StatusPesanan.SIAP`. Setiap member punya `name` berupa nama yang ditulis dan `value` berupa nilainya.',
        },
        {
          term: '`auto()`',
          meaning:
            'Fungsi yang memberi nilai member secara otomatis. Untuk `StrEnum`, nilainya nama member dengan huruf kecil.',
        },
        {
          term: '`StrEnum`',
          meaning:
            'Jenis enum yang member-nya juga string, sehingga bisa dibandingkan dengan teks dan langsung ditulis ke JSON. Tersedia sejak Python 3.11.',
        },
        {
          term: 'value pattern',
          meaning:
            'Pola di `match` yang berupa nama bertitik, seperti `StatusPesanan.SIAP`. Language reference menyebut pola ini cocok bila subject sama dengan nilai yang ditunjuk nama itu, berbeda dengan nama biasa yang selalu cocok.',
        },
      ),

      h2('1. Enum pertama'),
      code(
        'python',
        `
        from enum import Enum


        class StatusPesanan(Enum):
            """Tahap sebuah pesanan dari dicatat sampai diserahkan."""

            BARU = 1
            DIPROSES = 2
            SIAP = 3
            SELESAI = 4


        status = StatusPesanan.DIPROSES
        print(status)
        print(repr(status))
        print(status.name, status.value)
        print(StatusPesanan(3))
        print(StatusPesanan["SELESAI"])
        print([s.name for s in StatusPesanan])
        print(type(status), isinstance(status, StatusPesanan))
        `,
        { filename: 'status_dasar.py' },
      ),
      code(
        'text',
        `
        $ python status_dasar.py
        StatusPesanan.DIPROSES
        <StatusPesanan.DIPROSES: 2>
        DIPROSES 2
        StatusPesanan.SIAP
        StatusPesanan.SELESAI
        ['BARU', 'DIPROSES', 'SIAP', 'SELESAI']
        <enum 'StatusPesanan'> True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Enum dibuat seperti class biasa yang mewarisi `Enum`, dengan nama member dan nilainya di badan class. Enum HOWTO sangat menyarankan nama member ditulis dengan huruf besar, karena member berperan sebagai konstanta. `print` menampilkan nama enum dan member, sedangkan repr ikut menampilkan nilainya. `name` dan `value` membaca keduanya terpisah.',
      ),
      p(
        'Dokumentasi menyebut tiga cara mengambil member. Lewat atribut, `StatusPesanan.DIPROSES`. Lewat nilai dengan tanda kurung, `StatusPesanan(3)`. Lewat nama dengan kurung siku, `StatusPesanan["SELESAI"]`. Perulangan atas enum menghasilkan semua member sesuai urutan penulisan, dan setiap member adalah instance enum-nya.',
      ),

      h2('2. Membandingkan member'),
      code(
        'python',
        `
        from enum import Enum


        class StatusPesanan(Enum):
            """Tahap sebuah pesanan dari dicatat sampai diserahkan."""

            BARU = 1
            DIPROSES = 2
            SIAP = 3
            SELESAI = 4


        status = StatusPesanan.DIPROSES
        print(status is StatusPesanan.DIPROSES, status == StatusPesanan.SIAP)
        print(status == 2, status.value == 2)
        print(StatusPesanan.BARU < StatusPesanan.SIAP)
        `,
        { filename: 'banding.py' },
      ),
      code(
        'text',
        `
        $ python banding.py
        True False
        False True
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/banding.py", line 16, in <module>
            print(StatusPesanan.BARU < StatusPesanan.SIAP)
                  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        TypeError: '<' not supported between instances of 'StatusPesanan' and 'StatusPesanan'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Enum HOWTO menyebut member dibandingkan berdasarkan identitas, sehingga `is` adalah cara yang wajar, dan `==` juga bekerja. Member tidak sama dengan nilainya. `status == 2` bernilai False, karena dokumentasi menyebut perbandingan dengan nilai yang bukan member selalu tidak sama, sedangkan `status.value == 2` bernilai True. Perbandingan urutan seperti `<` juga tidak didukung, karena member bukan angka, dan baris terakhir ditolak dengan `TypeError`.',
      ),
      p(
        'Inilah perlindungan yang dicari Dimas. Salah ketik nama member, misalnya `StatusPesanan.SAIP`, langsung memunculkan `AttributeError`, alih-alih diam-diam menjadi string berbeda seperti Siap dan siap.',
      ),

      h2('3. StrEnum dan auto'),
      code(
        'python',
        `
        import json
        from enum import StrEnum, auto


        class Ukuran(StrEnum):
            """Ukuran gelas minuman."""

            KECIL = auto()
            SEDANG = auto()
            BESAR = auto()


        print(Ukuran.SEDANG, repr(Ukuran.SEDANG))
        print(Ukuran.SEDANG == "sedang")
        print(Ukuran("besar"))
        print(json.dumps({"kode": "KP-01", "ukuran": Ukuran.BESAR}))
        `,
        { filename: 'ukuran.py' },
      ),
      code(
        'text',
        `
        $ python ukuran.py
        sedang <Ukuran.SEDANG: 'sedang'>
        True
        besar
        {"kode": "KP-01", "ukuran": "besar"}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        "Ukuran gelas akan dikirim ke aplikasi pesan antar sebagai teks, sehingga lebih praktis bila nilainya string. `StrEnum` membuat member yang juga string. `auto()` memberi nilai otomatis, dan dokumentasi menyebut untuk `StrEnum` nilainya nama member dengan huruf kecil, sehingga `Ukuran.SEDANG` bernilai `'sedang'`. Berbeda dengan `Enum` biasa, member `StrEnum` sama dengan teks nilainya, tercetak sebagai teks itu, dan langsung bisa ditulis ke JSON.",
      ),

      h2('4. Method di dalam enum, dan match'),
      code(
        'python',
        `
        """Status pesanan Kopi Pagi."""

        from enum import Enum


        class StatusPesanan(Enum):
            """Tahap sebuah pesanan dari dicatat sampai diserahkan."""

            BARU = 1
            DIPROSES = 2
            SIAP = 3
            SELESAI = 4

            def berikutnya(self):
                """Tahap sesudah tahap ini."""
                if self is StatusPesanan.SELESAI:
                    raise ValueError("pesanan sudah selesai")
                return StatusPesanan(self.value + 1)

            @property
            def bisa_dibatalkan(self):
                """Pesanan hanya boleh dibatalkan sebelum siap."""
                return self in (StatusPesanan.BARU, StatusPesanan.DIPROSES)


        def keterangan(status):
            """Kalimat untuk layar antrean."""
            match status:
                case StatusPesanan.BARU:
                    return "menunggu barista"
                case StatusPesanan.DIPROSES:
                    return "sedang dibuat"
                case StatusPesanan.SIAP:
                    return "silakan diambil"
                case _:
                    return "sudah diserahkan"
        `,
        { filename: 'status.py' },
      ),
      code(
        'python',
        `
        from status import StatusPesanan, keterangan

        status = StatusPesanan.BARU
        while True:
            print(f"{status.name:<9}{keterangan(status):<18}batal boleh: {status.bisa_dibatalkan}")
            if status is StatusPesanan.SELESAI:
                break
            status = status.berikutnya()
        `,
        { filename: 'tahap.py' },
      ),
      code(
        'text',
        `
        $ python tahap.py
        BARU     menunggu barista  batal boleh: True
        DIPROSES sedang dibuat     batal boleh: True
        SIAP     silakan diambil   batal boleh: False
        SELESAI  sudah diserahkan  batal boleh: False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Enum HOWTO menyebut enum Python bisa punya perilaku sendiri, tidak hanya pasangan nama dan nilai. `berikutnya` memakai `value` untuk mencari tahap sesudahnya, dan menolak dengan `ValueError` bila pesanan sudah selesai. `bisa_dibatalkan` adalah property dari sub-bab 4.2 yang menjawab apakah tahap itu masih boleh dibatalkan. Aturan tentang tahap kini tinggal bersama tahapnya.',
      ),
      p(
        '`keterangan` memakai `match` dari sub-bab 3.5 Python Dasar. Di sana, konstanta seperti `HARGA_LATTE` tidak bisa dipakai sebagai pola karena menjadi pola penangkap yang selalu cocok, dan sub-bab itu menyebut nama bertitik sebagai jalan keluarnya. Member enum adalah nama bertitik, `StatusPesanan.BARU`, sehingga language reference memperlakukannya sebagai value pattern yang cocok hanya bila subject sama dengan member itu.',
      ),

      h2('Coba sendiri'),
      p('Tebak tiga nilai True atau False yang dicetak program berikut.'),
      code(
        'python',
        `
        from enum import Enum, StrEnum, auto


        class StatusPesanan(Enum):
            BARU = 1


        class Ukuran(StrEnum):
            KECIL = auto()


        print(StatusPesanan.BARU == 1)
        print(Ukuran.KECIL == "kecil")
        print(StatusPesanan(1) is StatusPesanan.BARU)
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        False
        True
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Enum` biasa tidak sama dengan nilainya, sehingga `StatusPesanan.BARU == 1` bernilai False. `StrEnum` sengaja dibuat sama dengan teksnya, sehingga perbandingan kedua bernilai True. Baris ketiga membuktikan bahwa mengambil member lewat nilai menghasilkan objek yang persis sama, karena setiap member hanya ada satu.',
      ),

      h2('Rangkuman'),
      ul(
        'Enum menyatukan pilihan yang tetap, seperti tahap pesanan, sehingga salah ketik menjadi `AttributeError`, bukan teks berbeda yang diam-diam lolos.',
        'Setiap member punya `name` dan `value`, dan bisa diambil lewat atribut, lewat nilai `Enum(nilai)`, atau lewat nama `Enum["NAMA"]`.',
        'Bandingkan member dengan `is` atau `==`, dan ingat member `Enum` biasa tidak sama dengan nilainya serta tidak bisa dibandingkan dengan `<`.',
        '`StrEnum` dengan `auto()` memberi nilai teks huruf kecil yang sama dengan string dan langsung bisa ditulis ke JSON.',
        'Member enum adalah nama bertitik, sehingga aman dipakai sebagai pola di `match`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menggabungkan enum dengan dataclass dari sub-bab 4.5. Setiap pesanan menyimpan statusnya sebagai member `StatusPesanan`, maju satu tahap dengan `maju`, dan hanya bisa dibatalkan selama tahapnya mengizinkan. Antrean disimpan ke JSON supaya bertahan bila program ditutup.',
      ),
      code(
        'python',
        `
        import json
        from dataclasses import dataclass

        from status import StatusPesanan, keterangan


        @dataclass
        class Pesanan:
            """Pesanan satu meja beserta tahapnya."""

            meja: int
            status: StatusPesanan = StatusPesanan.BARU

            def maju(self):
                self.status = self.status.berikutnya()

            def batalkan(self):
                if not self.status.bisa_dibatalkan:
                    raise ValueError(f"meja {self.meja} sudah {self.status.name}, tidak bisa dibatalkan")
                self.status = StatusPesanan.SELESAI


        antrean = [Pesanan(1), Pesanan(2), Pesanan(3)]
        antrean[0].maju()
        antrean[0].maju()
        antrean[1].maju()
        for pesanan in antrean:
            print(pesanan.meja, keterangan(pesanan.status))

        try:
            antrean[0].batalkan()
        except ValueError as err:
            print("Ditolak:", err)

        disimpan = json.dumps([{"meja": p.meja, "status": p.status.name} for p in antrean])
        print(disimpan)
        dimuat = [Pesanan(d["meja"], StatusPesanan[d["status"]]) for d in json.loads(disimpan)]
        print(dimuat[0])
        `,
        { filename: 'antrean.py' },
      ),
      code(
        'text',
        `
        $ python antrean.py
        1 silakan diambil
        2 sedang dibuat
        3 menunggu barista
        Ditolak: meja 1 sudah SIAP, tidak bisa dibatalkan
        [{"meja": 1, "status": "SIAP"}, {"meja": 2, "status": "DIPROSES"}, {"meja": 3, "status": "BARU"}]
        Pesanan(meja=1, status=<StatusPesanan.SIAP: 3>)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Nilai bawaan `status` adalah `StatusPesanan.BARU`, aman dipakai sebagai default dataclass karena member enum tidak bisa diubah. `batalkan` bertanya kepada enum, `self.status.bisa_dibatalkan`, sehingga aturan pembatalan tidak tersebar ke mana-mana. Meja 1 sudah siap, dan pembatalannya ditolak dengan pesan yang menyebut tahapnya.',
      ),
      p(
        'Saat disimpan, setiap status ditulis sebagai `name`, teks seperti SIAP, karena `Enum` biasa tidak bisa langsung menjadi JSON. Saat dimuat, `StatusPesanan[d["status"]]` mengubah teks itu kembali menjadi member. Nama dipilih alih-alih nilai karena lebih mudah dibaca di file, dan tetap benar walaupun nilai angkanya kelak diubah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        >>> from status import StatusPesanan
        >>> StatusPesanan(5)
        Traceback (most recent call last):
          File "<python-input-1>", line 1, in <module>
            StatusPesanan(5)
            ~~~~~~~~~~~~~^^^
          File "/usr/local/lib/python3.14/enum.py", line 709, in __call__
            return cls.__new__(cls, value)
                   ~~~~~~~~~~~^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/enum.py", line 1194, in __new__
            raise ve_exc
        ValueError: 5 is not a valid StatusPesanan
        >>> StatusPesanan["Siap"]
        Traceback (most recent call last):
          File "<python-input-2>", line 1, in <module>
            StatusPesanan["Siap"]
            ~~~~~~~~~~~~~^^^^^^^^
          File "/usr/local/lib/python3.14/enum.py", line 776, in __getitem__
            return cls._member_map_[name]
                   ~~~~~~~~~~~~~~~~^^^^^^
        KeyError: 'Siap'
        >>> StatusPesanan.BARU = 9
        Traceback (most recent call last):
          File "<python-input-3>", line 1, in <module>
            StatusPesanan.BARU = 9
            ^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/enum.py", line 822, in __setattr__
            raise AttributeError('cannot reassign member %r' % (name, ))
        AttributeError: cannot reassign member 'BARU'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tiga cara yang paling sering salah saat mengambil atau mengubah member. `StatusPesanan(5)` mencari member bernilai 5 dan tidak menemukannya, sehingga muncul `ValueError`. `StatusPesanan["Siap"]` mencari lewat nama, dan nama member peka huruf besar, sehingga muncul `KeyError`. Terakhir, member tidak bisa diberi nilai baru, dan Python menolaknya dengan `AttributeError`. Pasangan baris `File` tentang `enum.py` berasal dari dalam modul `enum`.',
      ),
      code(
        'python',
        `
        import json

        from status import StatusPesanan

        print(json.dumps({"meja": 1, "status": StatusPesanan.BARU}))
        `,
        { filename: 'json_enum.py' },
      ),
      code(
        'text',
        `
        $ python json_enum.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/json_enum.py", line 5, in <module>
            print(json.dumps({"meja": 1, "status": StatusPesanan.BARU}))
                  ~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/json/__init__.py", line 235, in dumps
            return _default_encoder.encode(obj)
                   ~~~~~~~~~~~~~~~~~~~~~~~^^^^^
          File "/usr/local/lib/python3.14/json/encoder.py", line 202, in encode
            chunks = self.iterencode(o, _one_shot=True)
          File "/usr/local/lib/python3.14/json/encoder.py", line 263, in iterencode
            return _iterencode(o, 0)
          File "/usr/local/lib/python3.14/json/encoder.py", line 182, in default
            raise TypeError(f'Object of type {o.__class__.__name__} '
                            f'is not JSON serializable')
        TypeError: Object of type StatusPesanan is not JSON serializable
        when serializing dict item 'status'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Member `Enum` biasa tidak dikenal JSON, dan catatan Python 3.14 dari sub-bab 3.4 menunjuk kunci `status` sebagai tempatnya. Simpan `status.name` atau `status.value`, lalu ubah kembali saat dimuat seperti di studi kasus. Bila nilainya memang teks, pakai `StrEnum`, yang langsung bisa ditulis ke JSON.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: 5 is not a valid StatusPesanan`',
            'Tidak ada member dengan nilai itu',
            'Periksa nilainya, atau tangkap `ValueError` untuk data dari luar',
          ],
          [
            "`KeyError: 'Siap'`",
            'Nama member peka huruf besar',
            'Pakai nama persis seperti ditulis, misalnya `"SIAP"`',
          ],
          [
            "`AttributeError: cannot reassign member 'BARU'`",
            'Member diberi nilai baru',
            'Member tetap, jadi buat member baru di definisi enum bila perlu',
          ],
          [
            '`TypeError: Object of type StatusPesanan is not JSON serializable`',
            '`Enum` biasa ditulis langsung ke JSON',
            'Simpan `name` atau `value`, atau pakai `StrEnum`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan status sebagai string biasa',
            'String mudah dicetak dan disimpan',
            'Huruf besar, spasi, dan salah ketik membuat status yang sama terlihat berbeda',
          ],
          [
            'Membandingkan member dengan nilainya, `StatusPesanan.BARU == 1`',
            'Nilainya memang 1',
            'Hasilnya False, karena member `Enum` biasa tidak sama dengan nilainya',
          ],
          [
            'Memakai `<` untuk membandingkan tahap',
            'Tahap memang berurutan',
            'Member `Enum` biasa tidak bisa dibandingkan, jadi bandingkan `value`-nya',
          ],
          [
            'Menulis `Enum` biasa langsung ke JSON',
            'Member tercetak rapi di layar',
            '`TypeError`, karena JSON tidak mengenal member enum',
          ],
        ],
      ),
      code(
        'python',
        `
        BARU, DIPROSES, SIAP = "baru", "diproses", "siap"


        def keterangan(status):
            if status == SIAP:
                return "silakan diambil"
            return "belum siap"


        print(keterangan("siap"))
        print(keterangan("Siap"))
        print(keterangan("siap "))
        `,
        { filename: 'status_teks.py' },
      ),
      code(
        'text',
        `
        $ python status_teks.py
        silakan diambil
        belum siap
        belum siap
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Program ini memakai konstanta string, cara Dimas sebelum mengenal enum. Ketikan siap cocok, tetapi Siap dan siap dengan spasi di ujung dianggap belum siap tanpa pesan apa pun, persis bug di awal sub-bab. Dengan enum, teks dari luar harus diubah dulu menjadi member, dan teks yang salah langsung ditolak di titik itu, bukan diam-diam diperlakukan sebagai status lain.',
      ),
      callout(
        'info',
        'IntEnum dan Flag',
        'Modul `enum` juga punya `IntEnum` yang member-nya sama dengan angka, dan `Flag` untuk pilihan yang boleh digabung, misalnya hari buka dalam seminggu. Enum HOWTO menyarankan `Enum` dan `Flag` untuk sebagian besar kode baru, sedangkan `IntEnum` untuk keperluan kecocokan dengan kode lama yang memakai angka.',
      ),

      references(
        {
          label: 'Enum HOWTO',
          href: 'https://docs.python.org/3.14/howto/enum.html',
          source: 'Python',
          note: 'Nama member huruf besar dan perilaku di dalam enum',
        },
        {
          label: 'Enum HOWTO: Comparisons',
          href: 'https://docs.python.org/3.14/howto/enum.html#comparisons',
          source: 'Python',
        },
        {
          label: 'enum: Support for enumerations',
          href: 'https://docs.python.org/3.14/library/enum.html',
          source: 'Python',
          note: 'Tiga cara mengambil member',
        },
        {
          label: 'enum.StrEnum',
          href: 'https://docs.python.org/3.14/library/enum.html#enum.StrEnum',
          source: 'Python',
        },
        {
          label: 'enum.auto',
          href: 'https://docs.python.org/3.14/library/enum.html#enum.auto',
          source: 'Python',
        },
        {
          label: 'The match statement: Value Patterns',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#value-patterns',
          source: 'Python',
        },
      ),
    ],
  ),
];
