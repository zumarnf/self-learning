import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Mahir — Chapter 2, five lessons.
 *
 * Functions that wrap other functions: decorators from scratch, decorators that take their own
 * arguments, the ready-made ones in functools, then the with statement from the inside, as a
 * class with __enter__ and __exit__ and as a generator through contextlib.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python.
 */
export const lessons: LessonDraft[] = [
  written(
    'decorator',
    'Decorator dari Nol',
    13,
    'Fungsi yang menerima fungsi lalu mengembalikan wrapper, sintaks @ sebagai cara singkat menulisnya, functools.wraps supaya nama dan docstring tidak hilang, decorator untuk mengukur waktu dan memeriksa argumen, urutan decorator yang ditumpuk, pencatat transaksi dengan logging, dan empat kesalahan yang paling sering.',
    [
      p(
        'Bu Rina ingin setiap pembayaran dan pembatalan di kasir tercatat, lengkap dengan argumennya dan hasilnya, supaya selisih uang di laci bisa ditelusuri. Dimas bisa menambahkan dua baris `logger.info` di awal dan akhir setiap fungsi, tetapi kasirnya punya belasan fungsi, dan baris yang sama di belasan tempat pasti suatu hari tidak seragam.',
      ),
      p(
        'Jalan keluarnya adalah decorator, baris berawalan `@` yang sudah dipakai sejak sub-bab 4.2 Python Menengah untuk `@property` dan `@classmethod`, dengan janji bahwa cara kerjanya dibahas tuntas di kategori ini. Sub-bab ini menepati janji itu. Decorator ternyata bukan sintaks ajaib, melainkan fungsi biasa yang menerima fungsi lain, memakai closure dari sub-bab 5.4 Python Dasar.',
      ),

      terms(
        {
          term: 'decorator',
          meaning:
            'Glosarium resmi menyebutnya fungsi yang mengembalikan fungsi lain, biasanya dipakai lewat sintaks `@wrapper` untuk mengubah sebuah fungsi. `@classmethod` dan `@staticmethod` adalah contohnya.',
        },
        {
          term: 'wrapper',
          meaning:
            'Fungsi yang dibuat decorator untuk membungkus fungsi asli. Ia dipanggil menggantikan fungsi asli, mengerjakan sesuatu sebelum dan sesudahnya, lalu memanggil fungsi asli di tengahnya.',
        },
        {
          term: 'syntactic sugar',
          meaning:
            'Cara tulis yang lebih ringkas untuk sesuatu yang sebenarnya bisa ditulis biasa. Glosarium resmi menyebut sintaks decorator hanya syntactic sugar untuk `f = decorator(f)`.',
        },
        {
          term: '`*args` dan `**kwargs`',
          meaning:
            'Parameter penampung semua positional argument dan keyword argument dari sub-bab 5.2 Python Dasar. Wrapper memakainya supaya bisa membungkus fungsi dengan parameter apa pun.',
        },
        {
          term: '`functools.wraps`',
          meaning:
            'Decorator dari standard library untuk wrapper, yang menyalin nama, docstring, dan keterangan lain dari fungsi asli ke wrapper-nya.',
        },
      ),

      h2('1. Fungsi yang membungkus fungsi'),
      code(
        'python',
        `
        def catat(fungsi):
            """Bungkus fungsi supaya setiap pemanggilannya tercetak."""
            def wrapper(*args, **kwargs):
                print(f"memanggil {fungsi.__name__}{args}")
                hasil = fungsi(*args, **kwargs)
                print(f"{fungsi.__name__} memberi {hasil}")
                return hasil
            return wrapper


        def subtotal(harga, jumlah):
            return harga * jumlah


        subtotal_dicatat = catat(subtotal)
        print(subtotal_dicatat(18000, 2))
        print(subtotal(15000, 1))
        `,
        { filename: 'catat_manual.py' },
      ),
      code(
        'text',
        `
        $ python catat_manual.py
        memanggil subtotal(18000, 2)
        subtotal memberi 36000
        36000
        15000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`catat` menerima sebuah fungsi dan mengembalikan fungsi baru bernama `wrapper`. Setiap kali `wrapper` dipanggil, ia mencetak argumennya, memanggil fungsi asli dengan argumen yang sama persis lewat `*args` dan `**kwargs`, mencetak hasilnya, lalu mengembalikan hasil itu. `wrapper` bisa memakai `fungsi` walaupun `catat` sudah selesai, karena ia closure yang mengingat variabel milik fungsi pembuatnya.',
      ),
      p(
        'Baris terakhir memperlihatkan bahwa `subtotal` aslinya tidak berubah. Yang dicatat hanya pemanggilan lewat `subtotal_dicatat`. Bila `subtotal_dicatat` diberi nama `subtotal` lagi, setiap pemanggilan `subtotal` di program itu ikut tercatat, dan itulah yang dikerjakan sintaks `@`.',
      ),

      h2('2. Sintaks @'),
      code(
        'python',
        `
        def catat(fungsi):
            """Bungkus fungsi supaya setiap pemanggilannya tercetak."""
            def wrapper(*args, **kwargs):
                print(f"memanggil {fungsi.__name__}{args}")
                hasil = fungsi(*args, **kwargs)
                print(f"{fungsi.__name__} memberi {hasil}")
                return hasil
            return wrapper


        @catat
        def subtotal(harga, jumlah):
            return harga * jumlah


        @catat
        def kembalian(total, uang):
            return uang - total


        print(subtotal(18000, 2))
        print(kembalian(36000, uang=50000))
        `,
        { filename: 'catat_at.py' },
      ),
      code(
        'text',
        `
        $ python catat_at.py
        memanggil subtotal(18000, 2)
        subtotal memberi 36000
        36000
        memanggil kembalian(36000,)
        kembalian memberi 14000
        14000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`@catat` di atas `def subtotal` sama artinya dengan menulis `subtotal = catat(subtotal)` sesudah definisinya. Glosarium resmi menyebut kedua bentuk itu setara, dan sintaks `@` hanya syntactic sugar. Satu decorator kini dipakai untuk dua fungsi dengan parameter berbeda, karena `*args` dan `**kwargs` meneruskan apa pun yang diberikan.',
      ),
      p(
        'Perhatikan baris memanggil kembalian. Yang tercetak hanya `(36000,)`, karena `args` hanya berisi positional argument. `uang=50000` ditulis dengan nama, sehingga masuk ke `kwargs`, dan `catat` tidak mencetak `kwargs`. Decorator di bagian studi kasus mencetak keduanya.',
      ),

      h2('3. functools.wraps menjaga identitas fungsi'),
      code(
        'python',
        `
        def catat(fungsi):
            def wrapper(*args, **kwargs):
                return fungsi(*args, **kwargs)
            return wrapper


        @catat
        def subtotal(harga, jumlah):
            """Harga satu menu dikali jumlahnya."""
            return harga * jumlah


        print(subtotal.__name__, subtotal.__doc__)
        `,
        { filename: 'tanpa_wraps.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_wraps.py
        wrapper None
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setelah didekorasi, `subtotal` sebenarnya adalah `wrapper`, sehingga namanya wrapper dan docstring-nya hilang. Akibatnya terasa di setiap tempat yang membaca nama fungsi. `help(subtotal)` menampilkan function wrapper tanpa docstring, dan decorator lain yang ditumpuk di atasnya, seperti `catat` yang mencetak `fungsi.__name__`, akan mencetak memanggil wrapper. Keduanya sudah dicoba dengan Python 3.14.10.',
      ),
      code(
        'python',
        `
        from functools import wraps


        def catat(fungsi):
            @wraps(fungsi)
            def wrapper(*args, **kwargs):
                return fungsi(*args, **kwargs)
            return wrapper


        @catat
        def subtotal(harga, jumlah):
            """Harga satu menu dikali jumlahnya."""
            return harga * jumlah


        print(subtotal.__name__, subtotal.__doc__)
        print(subtotal.__wrapped__(18000, 3))
        `,
        { filename: 'dengan_wraps.py' },
      ),
      code(
        'text',
        `
        $ python dengan_wraps.py
        subtotal Harga satu menu dikali jumlahnya.
        54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`@wraps(fungsi)` di atas `wrapper` menyalin nama, docstring, dan keterangan lain dari fungsi asli. Dokumentasi `functools.wraps` menyebut tanpa decorator ini nama fungsi akan menjadi wrapper dan docstring aslinya hilang. Ia juga menambahkan atribut `__wrapped__` yang menunjuk fungsi asli, sehingga fungsi tanpa bungkus tetap bisa dipanggil, misalnya saat diuji. Biasakan menulis `@wraps` di setiap decorator. Satu hal tidak diubahnya, yaitu traceback. Baris traceback tetap menyebut `in wrapper`, karena nama di sana berasal dari kode fungsinya, seperti yang terlihat di studi kasus.',
      ),

      h2('4. Decorator untuk mengukur waktu'),
      code(
        'python',
        `
        import time
        from functools import wraps


        def ukur_waktu(fungsi):
            """Cetak berapa detik sebuah fungsi berjalan."""
            @wraps(fungsi)
            def wrapper(*args, **kwargs):
                mulai = time.perf_counter()
                hasil = fungsi(*args, **kwargs)
                durasi = time.perf_counter() - mulai
                print(f"{fungsi.__name__} selesai dalam {durasi:.1f} detik")
                return hasil
            return wrapper


        @ukur_waktu
        def cetak_struk(meja):
            time.sleep(0.3)
            return f"struk meja {meja}"


        print(cetak_struk(3))
        `,
        { filename: 'ukur_waktu.py' },
      ),
      code(
        'text',
        `
        $ python ukur_waktu.py
        cetak_struk selesai dalam 0.3 detik
        struk meja 3
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`time.perf_counter()` adalah jam dengan ketelitian tertinggi untuk mengukur durasi pendek. Dokumentasinya menyebut titik awalnya tidak ditentukan, sehingga yang bermakna hanya selisih dua panggilannya. `time.sleep(0.3)` di sini menggantikan pekerjaan sungguhan seperti mengirim struk ke printer. Pola pengukur waktu ini dipakai lagi di Bab 6 saat membandingkan program yang memakai thread dan yang tidak.',
      ),

      h2('5. Decorator untuk memeriksa argumen'),
      code(
        'python',
        `
        from functools import wraps


        def harus_positif(fungsi):
            """Tolak pemanggilan bila ada argumen angka yang nol atau minus."""
            @wraps(fungsi)
            def wrapper(*args, **kwargs):
                for nilai in [*args, *kwargs.values()]:
                    if isinstance(nilai, int) and nilai <= 0:
                        raise ValueError(f"{fungsi.__name__} menerima {nilai}, harus lebih dari 0")
                return fungsi(*args, **kwargs)
            return wrapper


        @harus_positif
        def subtotal(harga, jumlah):
            return harga * jumlah


        print(subtotal(18000, 2))
        try:
            subtotal(18000, jumlah=0)
        except ValueError as err:
            print("Ditolak:", err)
        `,
        { filename: 'harus_positif.py' },
      ),
      code(
        'text',
        `
        $ python harus_positif.py
        36000
        Ditolak: subtotal menerima 0, harus lebih dari 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Decorator juga bisa menolak pemanggilan sebelum fungsi aslinya berjalan. `harus_positif` memeriksa setiap argumen, baik positional maupun keyword, dan memunculkan `ValueError` bila ada angka yang nol atau minus. Fungsi asli tidak pernah dipanggil untuk argumen yang ditolak, sehingga `subtotal` sendiri tetap bersih dari pemeriksaan.',
      ),

      h2('6. Decorator yang ditumpuk'),
      code(
        'python',
        `
        from functools import wraps


        def luar(fungsi):
            @wraps(fungsi)
            def wrapper(*args, **kwargs):
                print("masuk luar")
                hasil = fungsi(*args, **kwargs)
                print("keluar luar")
                return hasil
            return wrapper


        def dalam(fungsi):
            @wraps(fungsi)
            def wrapper(*args, **kwargs):
                print("masuk dalam")
                hasil = fungsi(*args, **kwargs)
                print("keluar dalam")
                return hasil
            return wrapper


        @luar
        @dalam
        def total():
            print("  menghitung total")
            return 54000


        print(total())
        `,
        { filename: 'tumpuk.py' },
      ),
      code(
        'text',
        `
        $ python tumpuk.py
        masuk luar
        masuk dalam
          menghitung total
        keluar dalam
        keluar luar
        54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Language reference menyebut beberapa decorator diterapkan secara bersarang. `@luar` di atas `@dalam` sama dengan `total = luar(dalam(total))`, sehingga decorator yang paling dekat dengan `def` membungkus lebih dulu. Saat dipanggil, wrapper milik `luar` berjalan paling awal, masuk ke wrapper milik `dalam`, lalu ke fungsi asli, dan keluar dengan urutan terbalik. Dua decorator di atas hanya berbeda di satu kata, dan sub-bab 2.2 memperlihatkan cara menulisnya sebagai satu decorator yang menerima argumen.',
      ),

      h2('Coba sendiri'),
      p('Tebak urutan tiga baris yang dicetak program berikut. Kapan tulisan mendekorasi muncul?'),
      code(
        'python',
        `
        def tandai(fungsi):
            print("mendekorasi", fungsi.__name__)
            return fungsi


        @tandai
        def total():
            return 54000


        print("sebelum memanggil")
        print(total())
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        mendekorasi total
        sebelum memanggil
        54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Language reference menyebut decorator dijalankan saat fungsi didefinisikan, bukan saat fungsi dipanggil. `tandai` berjalan ketika Python membaca `def total`, sebelum baris sebelum memanggil. Karena itu isi decorator di luar wrapper hanya berjalan sekali, dan isi wrapper berjalan di setiap pemanggilan.',
      ),

      h2('Rangkuman'),
      ul(
        'Decorator adalah fungsi yang menerima fungsi dan mengembalikan wrapper, dan `@decorator` sama dengan `f = decorator(f)`.',
        'Wrapper menerima `*args` dan `**kwargs`, memanggil fungsi asli, lalu mengembalikan hasilnya.',
        'Tulis `@wraps(fungsi)` di atas wrapper supaya nama, docstring, dan `__wrapped__` tetap benar.',
        'Decorator yang paling dekat dengan `def` membungkus lebih dulu, dan wrapper paling luar berjalan paling awal.',
        'Isi decorator berjalan sekali saat definisi, sedangkan isi wrapper berjalan di setiap pemanggilan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis decorator pencatat untuk permintaan Bu Rina, memakai logging dari sub-bab 2.5 Python Menengah. Decorator ini juga mencatat exception yang muncul, lalu meneruskannya, sehingga kasir tetap tahu ada yang salah.',
      ),
      code(
        'python',
        `
        import logging
        from functools import wraps

        logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
        logger = logging.getLogger(__name__)


        def catat_transaksi(fungsi):
            """Catat setiap pemanggilan, hasilnya, dan exception yang muncul."""
            @wraps(fungsi)
            def wrapper(*args, **kwargs):
                logger.info("%s dipanggil dengan %s %s", fungsi.__name__, args, kwargs)
                try:
                    hasil = fungsi(*args, **kwargs)
                except Exception:
                    logger.exception("%s gagal", fungsi.__name__)
                    raise
                logger.info("%s memberi %r", fungsi.__name__, hasil)
                return hasil
            return wrapper


        @catat_transaksi
        def bayar(total, uang):
            if uang < total:
                raise ValueError(f"uang kurang {total - uang}")
            return uang - total


        @catat_transaksi
        def batalkan(id_transaksi, alasan=""):
            return f"{id_transaksi} dibatalkan"


        bayar(36000, 50000)
        batalkan("T004", alasan="salah menu")
        try:
            bayar(36000, 30000)
        except ValueError:
            print("Kasir diminta memeriksa uangnya lagi")
        `,
        { filename: 'kasir_log.py' },
      ),
      code(
        'text',
        `
        $ python kasir_log.py
        INFO bayar dipanggil dengan (36000, 50000) {}
        INFO bayar memberi 14000
        INFO batalkan dipanggil dengan ('T004',) {'alasan': 'salah menu'}
        INFO batalkan memberi 'T004 dibatalkan'
        INFO bayar dipanggil dengan (36000, 30000) {}
        ERROR bayar gagal
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kasir_log.py", line 14, in wrapper
            hasil = fungsi(*args, **kwargs)
          File "/home/dimas/belajar-python/kasir_log.py", line 26, in bayar
            raise ValueError(f"uang kurang {total - uang}")
        ValueError: uang kurang 6000
        Kasir diminta memeriksa uangnya lagi
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap pemanggilan kini tercatat dengan argumen positional dan keyword-nya, termasuk alasan pembatalan T004. Untuk pembayaran yang uangnya kurang, wrapper menangkap `Exception`, mencatatnya dengan `logger.exception` lengkap dengan traceback, lalu memunculkannya lagi dengan `raise` tanpa argumen, re-raise dari sub-bab 2.2 Python Menengah. Program pemanggil tetap menerima `ValueError` dan bisa menangani sendiri, di sini dengan meminta kasir memeriksa uangnya.',
      ),
      p(
        'Menangkap `Exception` di wrapper ini aman, karena exception-nya tidak ditelan. Tanpa `raise`, decorator akan mengubah setiap kegagalan menjadi `None` yang diam-diam dikembalikan, dan itu jauh lebih sulit ditelusuri. Traceback di log juga menyebut baris di dalam `wrapper` dan di dalam `bayar`, sehingga letak kesalahannya tetap terlihat.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        def catat(fungsi):
            def wrapper(*args, **kwargs):
                print("memanggil", fungsi.__name__)
                fungsi(*args, **kwargs)
            return wrapper


        @catat
        def subtotal(harga, jumlah):
            return harga * jumlah


        total = subtotal(18000, 2) + subtotal(15000, 1)
        print(total)
        `,
        { filename: 'lupa_return.py' },
      ),
      code(
        'text',
        `
        $ python lupa_return.py
        memanggil subtotal
        memanggil subtotal
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/lupa_return.py", line 13, in <module>
            total = subtotal(18000, 2) + subtotal(15000, 1)
                    ~~~~~~~~~~~~~~~~~~~^~~~~~~~~~~~~~~~~~~~
        TypeError: unsupported operand type(s) for +: 'NoneType' and 'NoneType'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Wrapper memanggil `fungsi(*args, **kwargs)` tetapi tidak mengembalikan hasilnya, sehingga setiap `subtotal` yang didekorasi memberi None. Kesalahannya baru terasa saat hasil itu dipakai, di sini dijumlahkan. Bila fungsi yang didekorasi tiba-tiba memberi None, periksa `return hasil` di wrapper lebih dulu.',
      ),
      code(
        'python',
        `
        def catat(fungsi):
            def wrapper(*args, **kwargs):
                print("memanggil", fungsi.__name__)
                return fungsi(*args, **kwargs)


        @catat
        def subtotal(harga, jumlah):
            return harga * jumlah


        print(subtotal(18000, 2))
        `,
        { filename: 'lupa_wrapper.py' },
      ),
      code(
        'text',
        `
        $ python lupa_wrapper.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/lupa_wrapper.py", line 12, in <module>
            print(subtotal(18000, 2))
                  ~~~~~~~~^^^^^^^^^^
        TypeError: 'NoneType' object is not callable
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kali ini `catat` lupa `return wrapper`, sehingga `catat(subtotal)` memberi None, dan nama `subtotal` kini menunjuk None. Pesannya muncul di baris pemanggilan, bukan di decorator, karena Python baru mencoba memanggil None di sana.',
      ),
      code(
        'python',
        `
        def catat(fungsi):
            def wrapper(*args, **kwargs):
                print("memanggil", fungsi.__name__)
                return fungsi(*args, **kwargs)
            return wrapper


        @catat()
        def subtotal(harga, jumlah):
            return harga * jumlah
        `,
        { filename: 'kurung.py' },
      ),
      code(
        'text',
        `
        $ python kurung.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kurung.py", line 8, in <module>
            @catat()
             ~~~~~^^
        TypeError: catat() missing 1 required positional argument: 'fungsi'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`@catat()` dengan kurung memanggil `catat` tanpa argumen lebih dulu, lalu memakai hasilnya sebagai decorator. Karena `catat` butuh argumen `fungsi`, pemanggilan tanpa argumen itu gagal di baris decorator. Tanda kurung hanya ditulis untuk decorator yang memang menerima argumen sendiri, seperti `@wraps(fungsi)`, yang dibahas di sub-bab 2.2.',
      ),
      code(
        'python',
        `
        def catat(fungsi):
            def wrapper():
                print("memanggil", fungsi.__name__)
                return fungsi()
            return wrapper


        @catat
        def subtotal(harga, jumlah):
            return harga * jumlah


        print(subtotal(18000, 2))
        `,
        { filename: 'tanpa_args.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_args.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tanpa_args.py", line 13, in <module>
            print(subtotal(18000, 2))
                  ~~~~~~~~^^^^^^^^^^
        TypeError: catat.<locals>.wrapper() takes 0 positional arguments but 2 were given
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Wrapper tanpa parameter tidak bisa menerima dua argumen yang diberikan kepada `subtotal`. Pesannya menyebut `catat.<locals>.wrapper`, nama lengkap fungsi yang dibuat di dalam `catat`, dan itu petunjuk bahwa yang dipanggil adalah wrapper, bukan `subtotal`. Wrapper umum selalu ditulis dengan `*args, **kwargs`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: unsupported operand type(s) for +: 'NoneType' ...`",
            'Wrapper tidak mengembalikan hasil',
            '`return hasil` di akhir wrapper',
          ],
          [
            "`TypeError: 'NoneType' object is not callable`",
            'Decorator tidak mengembalikan wrapper',
            '`return wrapper` di akhir decorator',
          ],
          [
            "`TypeError: catat() missing 1 required positional argument: 'fungsi'`",
            'Decorator tanpa argumen ditulis dengan kurung',
            'Tulis `@catat` tanpa kurung',
          ],
          [
            '`TypeError: catat.<locals>.wrapper() takes 0 positional arguments ...`',
            'Wrapper tidak menerima argumen',
            '`def wrapper(*args, **kwargs):`',
          ],
          [
            '`help` atau decorator lain menyebut wrapper',
            '`@wraps` tidak dipakai',
            'Tambahkan `@wraps(fungsi)` di atas wrapper',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memanggil `fungsi()` langsung di badan decorator, di luar wrapper',
            'Fungsinya memang ingin dijalankan',
            'Fungsi berjalan sekali saat definisi, bukan setiap kali dipanggil',
          ],
          [
            'Menelan exception di wrapper tanpa `raise`',
            'Program jadi tidak pernah berhenti',
            'Kegagalan berubah menjadi None yang diam-diam dikembalikan',
          ],
          [
            'Melupakan `@wraps`',
            'Decorator tetap bekerja',
            'Nama dan docstring hilang, dan decorator di atasnya mencetak wrapper',
          ],
          [
            'Menaruh decorator dengan urutan sembarang',
            'Semuanya tetap diterapkan',
            'Yang paling dekat dengan `def` membungkus lebih dulu, dan urutan itu mengubah perilaku',
          ],
        ],
      ),
      p(
        'Baris pertama tabel berasal dari Coba sendiri. Badan decorator berjalan sekali saat `def` dibaca, sehingga apa pun yang ditulis di sana, di luar wrapper, juga hanya berjalan sekali. Segala sesuatu yang harus terjadi di setiap pemanggilan, seperti mencatat, mengukur, atau memeriksa, selalu ditulis di dalam wrapper.',
      ),
      callout(
        'tip',
        'Kerangka decorator',
        'Hampir setiap decorator mengikuti kerangka yang sama, `def decorator(fungsi)`, lalu `@wraps(fungsi)` di atas `def wrapper(*args, **kwargs)`, lalu `return fungsi(*args, **kwargs)` di dalamnya, dan `return wrapper` di akhir.',
      ),

      references(
        {
          label: 'Glossary: decorator',
          href: 'https://docs.python.org/3.14/glossary.html#term-decorator',
          source: 'Python',
          note: 'Sintaks @ hanya syntactic sugar',
        },
        {
          label: 'Function definitions',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#function-definitions',
          source: 'Python',
          note: 'Decorator dijalankan saat definisi dan diterapkan bersarang',
        },
        {
          label: 'functools.wraps',
          href: 'https://docs.python.org/3.14/library/functools.html#functools.wraps',
          source: 'Python',
        },
        {
          label: 'functools.update_wrapper',
          href: 'https://docs.python.org/3.14/library/functools.html#functools.update_wrapper',
          source: 'Python',
          note: 'Atribut __wrapped__',
        },
        {
          label: 'time.perf_counter',
          href: 'https://docs.python.org/3.14/library/time.html#time.perf_counter',
          source: 'Python',
        },
        {
          label: 'PEP 318: Decorators for Functions and Methods',
          href: 'https://peps.python.org/pep-0318/',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'decorator-berargumen',
    'Decorator yang Menerima Argumen',
    12,
    'Decorator tiga lapis yang menerima argumen sendiri seperti label nama dan coba_lagi untuk printer yang kadang gagal, decorator pendaftar yang menyimpan fungsi ke dict seperti route di framework web, decorator yang bisa dipakai dengan atau tanpa kurung seperti dataclass, urutan evaluasi decorator bertumpuk, dan bahaya menangkap semua exception.',
    [
      p(
        'Printer struk di Kopi Pagi kadang tidak menjawab pada percobaan pertama, lalu berhasil di percobaan berikutnya. Dimas ingin decorator yang mengulang pemanggilan saat printer gagal. Untuk printer, tiga kali percobaan cukup, tetapi untuk mengirim laporan ke email Bu Rina, lima kali lebih masuk akal. Decorator dari sub-bab 2.1 tidak punya tempat untuk angka tiga atau lima itu.',
      ),
      p(
        'Jawabannya decorator yang menerima argumen, seperti `@wraps(fungsi)` yang sudah dipakai di sub-bab 2.1. Bentuk ini juga yang ada di balik `@dataclass(frozen=True)` dari sub-bab 4.5 Python Menengah. Sub-bab ini membangunnya selapis demi selapis, lalu memakainya untuk pengulangan, pendaftaran aturan diskon, dan decorator yang bisa dipakai dengan maupun tanpa kurung.',
      ),

      terms(
        {
          term: 'decorator factory',
          meaning:
            'Fungsi yang menerima argumen lalu mengembalikan decorator. `label("luar")` adalah decorator factory, dan hasilnya decorator yang siap menerima fungsi.',
        },
        {
          term: 'retry (coba lagi)',
          meaning:
            'Mengulang sebuah pekerjaan yang gagal karena gangguan sementara, seperti printer yang belum siap, dengan batas jumlah percobaan.',
        },
        {
          term: 'registry (pendaftaran)',
          meaning:
            'Tempat menyimpan fungsi berdasarkan nama, biasanya dict, supaya program bisa memilih fungsi yang tepat saat berjalan. Decorator sering dipakai untuk mendaftarkan fungsi ke sana.',
        },
        {
          term: 'keyword-only argument',
          meaning:
            'Parameter sesudah `*` yang hanya bisa diisi dengan nama, dari sub-bab 5.2 Python Dasar. Dipakai di sini supaya argumen decorator tidak tertukar dengan fungsi.',
        },
      ),

      h2('1. Tiga lapis fungsi'),
      code(
        'python',
        `
        from functools import wraps


        def label(nama):
            """Buat decorator yang mencetak nama ini saat masuk dan keluar."""
            def decorator(fungsi):
                @wraps(fungsi)
                def wrapper(*args, **kwargs):
                    print(f"masuk {nama}")
                    hasil = fungsi(*args, **kwargs)
                    print(f"keluar {nama}")
                    return hasil
                return wrapper
            return decorator


        @label("luar")
        @label("dalam")
        def total():
            print("  menghitung total")
            return 54000


        print(total())

        dekor_kasir = label("kasir")
        print(type(dekor_kasir).__name__, dekor_kasir.__name__)
        `,
        { filename: 'label.py' },
      ),
      code(
        'text',
        `
        $ python label.py
        masuk luar
        masuk dalam
          menghitung total
        keluar dalam
        keluar luar
        54000
        function decorator
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua decorator `luar` dan `dalam` dari sub-bab 2.1 kini menjadi satu `label` yang menerima nama. Ada tiga lapis. `label(nama)` adalah decorator factory yang menyimpan nama lalu mengembalikan `decorator`. `decorator(fungsi)` adalah decorator biasa dari sub-bab 2.1. `wrapper` adalah fungsi yang berjalan di setiap pemanggilan, dan ia bisa memakai `nama` maupun `fungsi` karena keduanya diingat lewat closure.',
      ),
      p(
        '`@label("luar")` dibaca dalam dua langkah. Python lebih dulu memanggil `label("luar")`, yang memberi sebuah decorator, lalu decorator itu diterapkan ke fungsi di bawahnya. Dua baris terakhir membuktikannya. `label("kasir")` saja menghasilkan fungsi bernama `decorator`, belum membungkus apa pun.',
      ),

      h2('2. coba_lagi untuk printer yang kadang gagal'),
      code(
        'python',
        `
        from functools import wraps


        def coba_lagi(kali):
            """Ulangi fungsi sampai berhasil, paling banyak sebanyak kali."""
            def decorator(fungsi):
                @wraps(fungsi)
                def wrapper(*args, **kwargs):
                    for percobaan in range(1, kali + 1):
                        try:
                            return fungsi(*args, **kwargs)
                        except ConnectionError as err:
                            print(f"  percobaan {percobaan} gagal, {err}")
                    raise ConnectionError(f"{fungsi.__name__} gagal {kali} kali")
                return wrapper
            return decorator


        gagal_tersisa = 2


        @coba_lagi(kali=3)
        def kirim_ke_printer(teks):
            global gagal_tersisa
            if gagal_tersisa > 0:
                gagal_tersisa -= 1
                raise ConnectionError("printer tidak menjawab")
            return f"dicetak: {teks}"


        print(kirim_ke_printer("struk meja 3"))
        `,
        { filename: 'coba_lagi.py' },
      ),
      code(
        'text',
        `
        $ python coba_lagi.py
          percobaan 1 gagal, printer tidak menjawab
          percobaan 2 gagal, printer tidak menjawab
        dicetak: struk meja 3
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`coba_lagi(kali=3)` membuat decorator yang mengulang fungsi paling banyak tiga kali. `return` di dalam `try` langsung keluar dari wrapper begitu fungsi berhasil, sehingga percobaan berikutnya tidak dijalankan. Bila ketiganya gagal, perulangan selesai dan wrapper memunculkan `ConnectionError` sendiri. `kirim_ke_printer` di sini meniru printer yang gagal dua kali, memakai variabel `global` dari sub-bab 5.3 Python Dasar sebagai penghitung.',
      ),
      p(
        'Yang diulang hanya `ConnectionError`, jenis exception bawaan untuk gangguan koneksi. Kesalahan lain, seperti argumen yang salah, tidak akan membaik dengan dicoba lagi, sehingga tidak boleh ditangkap di sini. Bagian Saat error-nya muncul memperlihatkan akibatnya bila aturan ini dilanggar.',
      ),

      h2('3. Decorator pendaftar'),
      code(
        'python',
        `
        ATURAN_DISKON = {}


        def aturan_diskon(nama):
            """Daftarkan fungsi sebagai aturan diskon dengan nama ini."""
            def decorator(fungsi):
                if nama in ATURAN_DISKON:
                    raise ValueError(f"aturan {nama!r} sudah terdaftar")
                ATURAN_DISKON[nama] = fungsi
                return fungsi
            return decorator


        @aturan_diskon("member")
        def diskon_member(total):
            return total * 10 // 100


        @aturan_diskon("pagi")
        def diskon_pagi(total):
            return 5000 if total >= 50_000 else 0


        print(sorted(ATURAN_DISKON))
        for nama in ["member", "pagi"]:
            print(nama, ATURAN_DISKON[nama](60_000))
        print(diskon_member(20_000))
        `,
        { filename: 'aturan_diskon.py' },
      ),
      code(
        'text',
        `
        $ python aturan_diskon.py
        ['member', 'pagi']
        member 6000
        pagi 5000
        2000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Decorator tidak wajib membungkus. `aturan_diskon` menyimpan fungsi ke dict `ATURAN_DISKON` dengan nama yang diberikan, lalu mengembalikan fungsi itu apa adanya. Kasir kini bisa memilih aturan diskon dari nama yang dipilih di layar, tanpa deretan `if`. Baris terakhir membuktikan `diskon_member` tetap fungsi biasa yang bisa dipanggil langsung.',
      ),
      p(
        'Standard library sendiri memakai pola ini. Dokumentasi `functools.singledispatch` menyebut implementasi tambahan didaftarkan lewat atribut `register` yang bisa dipakai sebagai decorator, sehingga fungsi yang tepat dipilih menurut jenis argumennya. `aturan_diskon` juga menolak nama ganda, supaya aturan baru tidak diam-diam menimpa aturan lama.',
      ),

      h2('4. Dipakai dengan atau tanpa kurung'),
      code(
        'python',
        `
        from functools import wraps


        def catat(fungsi=None, *, awalan=">>"):
            """Bisa dipakai sebagai @catat maupun @catat(awalan=...)."""
            def decorator(f):
                @wraps(f)
                def wrapper(*args, **kwargs):
                    print(awalan, f.__name__, args)
                    return f(*args, **kwargs)
                return wrapper

            if fungsi is None:
                return decorator
            return decorator(fungsi)


        @catat
        def subtotal(harga, jumlah):
            return harga * jumlah


        @catat(awalan="[kasir]")
        def kembalian(total, uang):
            return uang - total


        print(subtotal(18000, 2))
        print(kembalian(36000, 50000))
        `,
        { filename: 'dua_cara.py' },
      ),
      code(
        'text',
        `
        $ python dua_cara.py
        >> subtotal (18000, 2)
        36000
        [kasir] kembalian (36000, 50000)
        14000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi `dataclass` menyebut `@dataclass`, `@dataclass()`, dan `@dataclass` dengan semua argumen bawaan setara. `catat` di atas meniru kebiasaan itu. Saat ditulis `@catat`, Python memanggil `catat(subtotal)`, sehingga `fungsi` berisi fungsi dan langsung didekorasi. Saat ditulis `@catat(awalan="[kasir]")`, `fungsi` bernilai None, sehingga `catat` mengembalikan decorator yang lalu diterapkan ke `kembalian`.',
      ),
      p(
        'Bintang di `def catat(fungsi=None, *, awalan=">>")` membuat `awalan` keyword-only. Tanpa bintang, `@catat("[kasir]")` akan mengira teks itu adalah fungsi yang didekorasi. Bentuk ini berguna untuk decorator yang dipakai banyak orang. Untuk decorator di programmu sendiri, cukup pilih satu bentuk dan pakai secara konsisten.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak urutan empat baris pertama yang dicetak program berikut. Mana yang lebih dulu, A atau B?',
      ),
      code(
        'python',
        `
        def label(nama):
            print("membuat decorator", nama)

            def decorator(fungsi):
                print("mendekorasi", fungsi.__name__, "dengan", nama)
                return fungsi

            return decorator


        @label("A")
        @label("B")
        def total():
            return 54000


        print(total())
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        membuat decorator A
        membuat decorator B
        mendekorasi total dengan B
        mendekorasi total dengan A
        54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Language reference menyebut `@f1(arg)` di atas `@f2` kurang lebih sama dengan `func = f1(arg)(f2(func))`. Python menghitung ekspresi decorator dari atas, sehingga `label("A")` dibuat lebih dulu, lalu `label("B")`. Tetapi penerapannya bersarang dari yang paling dekat dengan `def`, sehingga decorator B membungkus lebih dulu, baru A. Membuat dari atas ke bawah, menerapkan dari bawah ke atas.',
      ),

      h2('Rangkuman'),
      ul(
        'Decorator yang menerima argumen punya tiga lapis, factory yang menerima argumen, decorator yang menerima fungsi, dan wrapper.',
        '`@factory(argumen)` memanggil factory lebih dulu, lalu menerapkan decorator hasilnya ke fungsi.',
        'Decorator pendaftar menyimpan fungsi ke dict dan mengembalikannya tanpa dibungkus.',
        'Decorator bisa dibuat untuk dipakai dengan atau tanpa kurung lewat parameter `fungsi=None` dan argumen keyword-only.',
        'Retry hanya untuk exception gangguan sementara yang disebut jelas, bukan untuk semua exception.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Printer di meja kasir kini sering macet kertasnya. Dimas memakai `coba_lagi` untuk pencetakan struk, mencatat setiap percobaan yang gagal ke log, dan menyiapkan rencana cadangan bila ketiga percobaan gagal. Hasil printer di bawah ditiru dengan iterator dari sub-bab 1.1, supaya urutan macet dan berhasilnya tetap.',
      ),
      code(
        'python',
        `
        import logging
        from functools import wraps

        logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
        logger = logging.getLogger(__name__)


        def coba_lagi(kali, kecuali=(ConnectionError,)):
            """Ulangi fungsi bila muncul exception di kecuali, paling banyak sebanyak kali."""
            def decorator(fungsi):
                @wraps(fungsi)
                def wrapper(*args, **kwargs):
                    for percobaan in range(1, kali + 1):
                        try:
                            return fungsi(*args, **kwargs)
                        except kecuali as err:
                            logger.warning("%s percobaan %d gagal, %s", fungsi.__name__, percobaan, err)
                            terakhir = err
                    raise terakhir
                return wrapper
            return decorator


        hasil_printer = iter(["macet", "macet", "ok", "macet", "macet", "macet"])


        @coba_lagi(kali=3)
        def cetak_struk(meja):
            if next(hasil_printer) == "macet":
                raise ConnectionError("kertas macet")
            return f"struk meja {meja} dicetak"


        print(cetak_struk(3))
        try:
            print(cetak_struk(5))
        except ConnectionError as err:
            print("Kasir menulis struk dengan tangan:", err)
        `,
        { filename: 'printer.py' },
      ),
      code(
        'text',
        `
        $ python printer.py
        WARNING cetak_struk percobaan 1 gagal, kertas macet
        WARNING cetak_struk percobaan 2 gagal, kertas macet
        struk meja 3 dicetak
        WARNING cetak_struk percobaan 1 gagal, kertas macet
        WARNING cetak_struk percobaan 2 gagal, kertas macet
        WARNING cetak_struk percobaan 3 gagal, kertas macet
        Kasir menulis struk dengan tangan: kertas macet
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Struk meja 3 berhasil di percobaan ketiga setelah dua kali macet, dan kedua kegagalannya tercatat sebagai WARNING. Struk meja 5 gagal tiga kali, sehingga wrapper memunculkan lagi exception terakhir yang ditangkapnya, kertas macet, dan program pemanggil memilih rencana cadangan. Tanpa decorator, logika pengulangan dan pencatatan ini harus ditulis ulang di setiap fungsi yang bicara dengan printer.',
      ),
      p(
        'Parameter `kecuali` menerima tuple jenis exception, dengan `ConnectionError` sebagai bawaan. `except kecuali as err` bekerja karena `except` menerima tuple, seperti `except (ValueError, ZeroDivisionError)` di sub-bab 2.1 Python Menengah. Exception terakhir disimpan di `terakhir`, karena nama `err` dihapus Python begitu blok `except` selesai, lalu dimunculkan lagi setelah perulangan habis. Dengan begitu fungsi yang mengulang untuk `TimeoutError`, `@coba_lagi(kali=5, kecuali=(TimeoutError,))`, juga gagal dengan `TimeoutError`, bukan jenis lain.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from functools import wraps


        def coba_lagi(kali):
            def decorator(fungsi):
                @wraps(fungsi)
                def wrapper(*args, **kwargs):
                    for percobaan in range(kali):
                        try:
                            return fungsi(*args, **kwargs)
                        except ConnectionError:
                            pass
                    raise ConnectionError(f"gagal {kali} kali")
                return wrapper
            return decorator


        @coba_lagi
        def cetak_struk(meja):
            return f"struk meja {meja} dicetak"


        print(cetak_struk(3))
        `,
        { filename: 'tanpa_kurung.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_kurung.py
        <function coba_lagi.<locals>.decorator.<locals>.wrapper at 0x7d77f441d7a0>
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tidak ada traceback, tetapi hasilnya fungsi, bukan struk. `@coba_lagi` tanpa kurung memanggil `coba_lagi(cetak_struk)`, sehingga `kali` berisi fungsi dan hasilnya `decorator`. Saat `cetak_struk(3)` dipanggil, yang berjalan sebenarnya `decorator(3)`, yang mengembalikan sebuah wrapper. Nama panjang `coba_lagi.<locals>.decorator.<locals>.wrapper` adalah petunjuknya. Decorator factory selalu ditulis dengan kurung, `@coba_lagi(3)`, atau dibuat bisa dipakai keduanya seperti `catat` di bagian 4.',
      ),
      code(
        'python',
        `
        ATURAN_DISKON = {}


        def aturan_diskon(nama):
            def decorator(fungsi):
                if nama in ATURAN_DISKON:
                    raise ValueError(f"aturan {nama!r} sudah terdaftar")
                ATURAN_DISKON[nama] = fungsi
                return fungsi
            return decorator


        @aturan_diskon("member")
        def diskon_member(total):
            return total * 10 // 100


        @aturan_diskon("member")
        def diskon_member_baru(total):
            return total * 15 // 100
        `,
        { filename: 'aturan_ganda.py' },
      ),
      code(
        'text',
        `
        $ python aturan_ganda.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/aturan_ganda.py", line 18, in <module>
            @aturan_diskon("member")
             ~~~~~~~~~~~~~^^^^^^^^^^
          File "/home/dimas/belajar-python/aturan_ganda.py", line 7, in decorator
            raise ValueError(f"aturan {nama!r} sudah terdaftar")
        ValueError: aturan 'member' sudah terdaftar
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Exception ini memang disengaja. Pemeriksaan nama ganda di decorator pendaftar berjalan saat definisi, sehingga kesalahannya muncul begitu file dijalankan, bukan saat kasir memilih aturan member di tengah hari. Traceback-nya menunjuk baris `@aturan_diskon("member")` yang kedua.',
      ),
      code(
        'python',
        `
        from functools import wraps


        def coba_lagi(kali):
            def decorator(fungsi):
                @wraps(fungsi)
                def wrapper(*args, **kwargs):
                    for percobaan in range(1, kali + 1):
                        try:
                            return fungsi(*args, **kwargs)
                        except Exception as err:
                            print(f"  percobaan {percobaan} gagal, {err!r}")
                    return None
                return wrapper
            return decorator


        @coba_lagi(kali=3)
        def subtotal(harga, jumlah):
            return harga * jumlah


        print(subtotal("18000", jumlah=None))
        `,
        { filename: 'telan.py' },
      ),
      code(
        'text',
        `
        $ python telan.py
          percobaan 1 gagal, TypeError("can't multiply sequence by non-int of type 'NoneType'")
          percobaan 2 gagal, TypeError("can't multiply sequence by non-int of type 'NoneType'")
          percobaan 3 gagal, TypeError("can't multiply sequence by non-int of type 'NoneType'")
        None
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Versi `coba_lagi` ini menangkap semua `Exception` dan memberi None setelah percobaan habis. `subtotal` dipanggil dengan argumen yang salah, kesalahan yang tidak akan membaik walau diulang seribu kali. Akibatnya tiga percobaan yang sia-sia, lalu None yang diam-diam dikembalikan, sehingga kesalahannya baru terasa jauh dari sini. Tangkap hanya exception yang memang bisa hilang dengan dicoba lagi, dan munculkan exception saat percobaan habis.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Hasilnya `<function ...decorator.<locals>.wrapper ...>`',
            'Decorator factory dipakai tanpa kurung',
            '`@coba_lagi(3)` dengan kurung',
          ],
          [
            "`ValueError: aturan 'member' sudah terdaftar`",
            'Dua fungsi didaftarkan dengan nama sama',
            'Beri nama lain, atau hapus pendaftaran lama',
          ],
          [
            'Percobaan diulang untuk `TypeError`',
            'Retry menangkap semua `Exception`',
            'Sebutkan jenisnya, misalnya `ConnectionError`',
          ],
          [
            'Fungsi memberi None setelah gagal',
            'Wrapper tidak memunculkan exception saat percobaan habis',
            '`raise` setelah perulangan selesai',
          ],
          [
            'Urutan cetak decorator tidak sesuai dugaan',
            'Ekspresi dihitung dari atas, diterapkan dari bawah',
            'Baca `@a` di atas `@b` sebagai `a(b(f))`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis decorator berargumen dengan dua lapis saja',
            'Decorator biasa juga dua lapis',
            'Argumen diterima di tempat fungsi seharusnya diterima',
          ],
          [
            'Mengulang untuk semua exception',
            'Lebih banyak kegagalan yang tertangani',
            'Bug sungguhan diulang sia-sia lalu tersembunyi',
          ],
          [
            'Decorator pendaftar yang lupa `return fungsi`',
            'Fungsinya sudah tersimpan di dict',
            'Nama fungsi di modul berubah menjadi None',
          ],
          [
            'Memakai argumen posisi untuk decorator yang bisa tanpa kurung',
            'Lebih ringkas ditulis',
            'Teks argumen dikira fungsi yang didekorasi',
          ],
        ],
      ),
      p(
        'Baris pertama tabel paling mudah dikenali dari jumlah `def`. Decorator tanpa argumen punya dua `def` bersarang, decorator dengan argumen punya tiga. Bila kamu menghitung hanya dua `def` tetapi memakainya dengan kurung, salah satu lapisnya hilang.',
      ),
      callout(
        'info',
        'Retry yang lebih lengkap',
        'Program sungguhan biasanya menambah jeda yang makin panjang di antara percobaan, misalnya `time.sleep(1)` lalu `time.sleep(2)`, supaya printer atau server punya waktu untuk pulih. `coba_lagi` di sini sudah memuat inti idenya, dan jeda itu cukup satu baris di dalam `except`.',
      ),

      references(
        {
          label: 'Function definitions',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#function-definitions',
          source: 'Python',
          note: '@f1(arg) di atas @f2 sama dengan f1(arg)(f2(func))',
        },
        {
          label: 'functools.wraps',
          href: 'https://docs.python.org/3.14/library/functools.html#functools.wraps',
          source: 'Python',
        },
        {
          label: 'dataclasses.dataclass',
          href: 'https://docs.python.org/3.14/library/dataclasses.html#dataclasses.dataclass',
          source: 'Python',
          note: 'Tiga cara pakai yang setara',
        },
        {
          label: 'functools.singledispatch',
          href: 'https://docs.python.org/3.14/library/functools.html#functools.singledispatch',
          source: 'Python',
          note: 'Pendaftaran lewat decorator register',
        },
        {
          label: 'ConnectionError',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#ConnectionError',
          source: 'Python',
        },
        {
          label: 'The try statement',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#the-try-statement',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'functools',
    'Decorator Siap Pakai dari functools',
    13,
    'Decorator dan alat dari modul functools yang paling sering dipakai, cache dan lru_cache untuk mengingat hasil fungsi yang lambat beserta cache_info, partial untuk membekukan argumen termasuk Placeholder yang baru di Python 3.14, total_ordering untuk melengkapi operator pembanding, cached_property untuk atribut yang dihitung sekali, dan kapan cache justru memberi hasil basi.',
    [
      p(
        'Kasir Kopi Pagi kini mengambil harga dari server pusat, supaya harga di semua cabang sama. Setiap permintaan butuh sekitar 0,2 detik, dan satu pesanan rombongan bisa meminta harga Kopi susu belasan kali. Dimas sempat berpikir menulis decorator sendiri yang menyimpan hasil di dict, lalu menemukan bahwa standard library sudah menyediakannya.',
      ),
      p(
        'Modul `functools` berisi decorator dan alat untuk bekerja dengan fungsi, termasuk `wraps` dari sub-bab 2.1. Sub-bab ini membahas lima lainnya yang paling sering dipakai. Dua untuk mengingat hasil fungsi, satu untuk membekukan sebagian argumen, satu untuk melengkapi operator pembanding pada class dari sub-bab 4.3 Python Menengah, dan satu untuk property yang dihitung sekali.',
      ),

      terms(
        {
          term: 'cache',
          meaning:
            'Simpanan hasil yang sudah pernah dihitung, supaya permintaan berikutnya dengan masukan yang sama tidak perlu dihitung ulang. Dokumentasi `functools.cache` juga menyebutnya memoize.',
        },
        {
          term: 'hit dan miss',
          meaning:
            'Hit berarti hasil ditemukan di cache, miss berarti belum ada sehingga fungsi aslinya harus dijalankan. `cache_info()` menghitung keduanya.',
        },
        {
          term: 'LRU (least recently used)',
          meaning:
            'Aturan membuang isi cache yang paling lama tidak dipakai saat cache penuh. `lru_cache` memakai aturan ini dengan batas `maxsize`.',
        },
        {
          term: 'partial application',
          meaning:
            'Membekukan sebagian argumen sebuah fungsi sehingga terbentuk fungsi baru yang lebih sederhana. `partial` dari `functools` mengerjakannya.',
        },
        {
          term: 'hasil basi (stale)',
          meaning:
            'Hasil di cache yang sudah tidak sesuai dengan keadaan sebenarnya, misalnya harga lama setelah server mengubahnya.',
        },
      ),

      h2('1. cache untuk fungsi yang lambat'),
      code(
        'python',
        `
        import time
        from functools import cache

        HARGA_SERVER = {"KP-01": 18000, "MK-05": 15000, "KP-03": 22000}


        @cache
        def harga_dari_server(kode):
            """Tiru permintaan lambat ke server harga pusat."""
            print(f"  mengambil harga {kode} dari server")
            time.sleep(0.2)
            return HARGA_SERVER[kode]


        mulai = time.perf_counter()
        for kode in ["KP-01", "MK-05", "KP-01", "KP-01", "MK-05"]:
            print(kode, harga_dari_server(kode))
        print(f"Selesai dalam {time.perf_counter() - mulai:.1f} detik")
        print(harga_dari_server.cache_info())
        `,
        { filename: 'harga_cache.py' },
      ),
      code(
        'text',
        `
        $ python harga_cache.py
          mengambil harga KP-01 dari server
        KP-01 18000
          mengambil harga MK-05 dari server
        MK-05 15000
        KP-01 18000
        KP-01 18000
        MK-05 15000
        Selesai dalam 0.4 detik
        CacheInfo(hits=3, misses=2, maxsize=None, currsize=2)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Lima permintaan harga hanya menghasilkan dua permintaan ke server, satu untuk setiap kode yang berbeda. Sisanya diambil dari cache, sehingga semuanya selesai dalam 0,4 detik, bukan 1 detik. Dokumentasi `cache` menyebutnya cache sederhana tanpa batas yang sama dengan `lru_cache(maxsize=None)`, berupa dict di belakang layar dengan argumen sebagai kuncinya. `cache_info()` membuktikannya dengan tiga hit dan dua miss.',
      ),

      h2('2. lru_cache dengan batas ukuran'),
      code(
        'python',
        `
        from functools import lru_cache


        @lru_cache(maxsize=2)
        def ongkir(kecamatan):
            print(f"  menghitung ongkir {kecamatan}")
            return {"Bogor Tengah": 8000, "Bogor Barat": 12000, "Tanah Sareal": 10000}[kecamatan]


        for kecamatan in ["Bogor Tengah", "Bogor Barat", "Bogor Tengah", "Tanah Sareal", "Bogor Barat"]:
            print(kecamatan, ongkir(kecamatan))
        print(ongkir.cache_info())
        `,
        { filename: 'ongkir_lru.py' },
      ),
      code(
        'text',
        `
        $ python ongkir_lru.py
          menghitung ongkir Bogor Tengah
        Bogor Tengah 8000
          menghitung ongkir Bogor Barat
        Bogor Barat 12000
        Bogor Tengah 8000
          menghitung ongkir Tanah Sareal
        Tanah Sareal 10000
          menghitung ongkir Bogor Barat
        Bogor Barat 12000
        CacheInfo(hits=1, misses=4, maxsize=2, currsize=2)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`cache` tidak pernah membuang apa pun, sehingga fungsi yang dipanggil dengan ribuan argumen berbeda akan menyimpan ribuan hasil. `lru_cache(maxsize=2)` hanya menyimpan dua hasil terbaru. Saat Tanah Sareal masuk, cache sudah penuh, sehingga Bogor Barat yang paling lama tidak dipakai dibuang. Karena itu Bogor Barat di akhir dihitung ulang. Dokumentasinya menyebut `maxsize` bawaannya 128, dan `@lru_cache` tanpa kurung juga boleh dipakai.',
      ),
      p(
        'Pilih `cache` bila jumlah argumen berbedanya sedikit dan tetap, seperti kode menu. Pilih `lru_cache` dengan `maxsize` bila argumennya bisa banyak sekali, seperti alamat pengiriman, supaya memori tidak terus bertambah.',
      ),

      h2('3. partial dan Placeholder'),
      code(
        'python',
        `
        from functools import Placeholder, partial


        def potongan(total, persen):
            return total * persen // 100


        potongan_member = partial(potongan, persen=10)
        print(potongan_member(60_000))

        titik_ribuan = partial(str.replace, Placeholder, ",", ".")
        print(titik_ribuan(f"{1_250_000:,}"))
        print(titik_ribuan.func, titik_ribuan.args)
        `,
        { filename: 'partial_demo.py' },
      ),
      code(
        'text',
        `
        $ python partial_demo.py
        6000
        1.250.000
        <method 'replace' of 'str' objects> (Placeholder, ',', '.')
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`partial(potongan, persen=10)` membuat fungsi baru yang memanggil `potongan` dengan `persen` sudah terisi 10, sehingga cukup diberi total. Dokumentasinya menyebut partial membekukan sebagian argumen dan menghasilkan objek dengan pemanggilan yang lebih sederhana. Atribut `func` dan `args` menyimpan fungsi asli dan argumen yang dibekukan.',
      ),
      p(
        'Kadang argumen yang ingin dibekukan bukan yang pertama, dan tidak bisa diisi lewat nama. `str.replace` hanya menerima teks lama dan baru sebagai positional argument. `Placeholder`, yang baru ada sejak Python 3.14, menyisakan tempat untuk argumen pertama, sehingga `titik_ribuan` mengganti koma dengan titik pada teks apa pun yang diberikan. Ini cara rapi untuk format rupiah yang berulang kali dipakai sejak Python Menengah.',
      ),

      h2('4. total_ordering untuk operator pembanding'),
      code(
        'python',
        `
        class Menu:
            def __init__(self, nama, harga):
                self.nama = nama
                self.harga = harga

            def __eq__(self, other):
                return self.harga == other.harga

            def __lt__(self, other):
                return self.harga < other.harga


        kopi = Menu("Kopi susu", 18000)
        teh = Menu("Teh tarik", 15000)
        print(kopi > teh)
        print(kopi >= teh)
        `,
        { filename: 'tanpa_total_ordering.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_total_ordering.py
        True
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tanpa_total_ordering.py", line 16, in <module>
            print(kopi >= teh)
                  ^^^^^^^^^^^
        TypeError: '>=' not supported between instances of 'Menu' and 'Menu'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Class dengan `__eq__` dan `__lt__` dari sub-bab 4.3 Python Menengah ternyata mendukung `>`, karena Python mencoba kebalikannya, `teh < kopi`. Tetapi `>=` gagal, karena tidak ada `__ge__` maupun kebalikannya `__le__`.',
      ),
      code(
        'python',
        `
        from functools import total_ordering


        @total_ordering
        class Menu:
            def __init__(self, nama, harga):
                self.nama = nama
                self.harga = harga

            def __eq__(self, other):
                if not isinstance(other, Menu):
                    return NotImplemented
                return self.harga == other.harga

            def __lt__(self, other):
                if not isinstance(other, Menu):
                    return NotImplemented
                return self.harga < other.harga


        kopi = Menu("Kopi susu", 18000)
        teh = Menu("Teh tarik", 15000)
        print(kopi > teh, kopi >= teh, teh <= kopi)
        print(max(kopi, teh).nama)
        `,
        { filename: 'urutan_menu.py' },
      ),
      code(
        'text',
        `
        $ python urutan_menu.py
        True True True
        Kopi susu
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`@total_ordering` adalah decorator untuk class. Dokumentasinya menyebut class cukup menulis salah satu dari `__lt__`, `__le__`, `__gt__`, atau `__ge__`, ditambah `__eq__`, lalu decorator melengkapi sisanya. Dokumentasi yang sama mengingatkan bahwa operator buatan decorator ini lebih lambat, jadi tulis keenamnya sendiri bila pengukuran membuktikannya menjadi masalah. Untuk class data, `@dataclass(order=True)` dari sub-bab 4.5 Python Menengah adalah pilihan lain.',
      ),

      h2('5. cached_property'),
      code(
        'python',
        `
        from functools import cached_property


        class LaporanHarian:
            def __init__(self, transaksi):
                self.transaksi = transaksi

            @cached_property
            def total(self):
                print("  menjumlahkan", len(self.transaksi), "transaksi")
                return sum(self.transaksi)


        laporan = LaporanHarian([36000, 15000, 22000])
        print(laporan.total)
        print(laporan.total)
        laporan.transaksi.append(18000)
        print(laporan.total)
        del laporan.total
        print(laporan.total)
        `,
        { filename: 'laporan_harian.py' },
      ),
      code(
        'text',
        `
        $ python laporan_harian.py
          menjumlahkan 3 transaksi
        73000
        73000
        73000
          menjumlahkan 4 transaksi
        91000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`cached_property` bekerja seperti `@property` dari sub-bab 4.2 Python Menengah, tetapi hasilnya disimpan sebagai atribut biasa setelah pertama kali dihitung. Pembacaan kedua tidak menjalankan method-nya lagi. Akibatnya terlihat di baris ketiga. Transaksi baru sudah ditambahkan, tetapi `total` tetap 73000, karena nilainya diambil dari simpanan. Dokumentasinya menyebut nilai simpanan dihapus dengan `del`, dan setelah itu method-nya berjalan lagi dan menghitung 91000.',
      ),
      p(
        'Dokumentasi `cached_property` menyebutnya cocok untuk atribut yang mahal dihitung pada objek yang praktis tidak berubah. Laporan yang transaksinya masih bisa bertambah bukan tempat yang tepat, kecuali kamu siap menghapus simpanannya setiap kali datanya berubah.',
      ),

      h2('Coba sendiri'),
      p('Tebak tiga baris yang dicetak program berikut. Berapa kali tulisan mencari muncul?'),
      code(
        'python',
        `
        from functools import cache


        @cache
        def harga(kode):
            print("mencari", kode)
            return {"KP-01": 18000, "MK-05": 15000}[kode]


        print(harga("KP-01") + harga("MK-05") + harga("KP-01"))
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        mencari KP-01
        mencari MK-05
        51000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'KP-01 dicari sekali dan MK-05 sekali. Pemanggilan ketiga untuk KP-01 diambil dari cache tanpa menjalankan isi fungsi, sehingga mencari KP-01 tidak tercetak lagi. Jumlahnya tetap benar, 18000 ditambah 15000 ditambah 18000.',
      ),

      h2('Rangkuman'),
      ul(
        '`@cache` mengingat hasil fungsi tanpa batas, dan `@lru_cache(maxsize=n)` mengingat n hasil terbaru.',
        '`cache_info()` memperlihatkan hit dan miss, dan `cache_clear()` mengosongkan cache.',
        '`partial` membekukan sebagian argumen, dan `Placeholder` dari Python 3.14 menyisakan tempat untuk argumen posisi.',
        '`@total_ordering` melengkapi operator pembanding dari `__eq__` dan satu operator urutan.',
        '`@cached_property` menghitung atribut sekali, dan simpanannya dihapus dengan `del`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Layanan antar Kopi Pagi menghitung ongkir dari layanan peta yang lambat, sekitar 0,2 detik per kecamatan. Dalam satu sore ada delapan pesanan, tetapi hanya dari tiga kecamatan. Dimas membandingkan perhitungan dengan dan tanpa cache.',
      ),
      code(
        'python',
        `
        import time
        from functools import lru_cache

        ONGKIR = {"Bogor Tengah": 8000, "Bogor Barat": 12000, "Tanah Sareal": 10000}


        def ongkir_lambat(kecamatan):
            time.sleep(0.2)
            return ONGKIR[kecamatan]


        @lru_cache(maxsize=32)
        def ongkir(kecamatan):
            return ongkir_lambat(kecamatan)


        pesanan = ["Bogor Tengah", "Bogor Barat", "Bogor Tengah", "Tanah Sareal",
                   "Bogor Tengah", "Bogor Barat", "Tanah Sareal", "Bogor Tengah"]

        for nama, hitung in [("tanpa cache", ongkir_lambat), ("lru_cache", ongkir)]:
            mulai = time.perf_counter()
            total = sum(hitung(k) for k in pesanan)
            print(f"{nama:<11}  total ongkir {total}  {time.perf_counter() - mulai:.1f} detik")
        print(ongkir.cache_info())
        `,
        { filename: 'ongkir.py' },
      ),
      code(
        'text',
        `
        $ python ongkir.py
        tanpa cache  total ongkir 76000  1.6 detik
        lru_cache    total ongkir 76000  0.6 detik
        CacheInfo(hits=5, misses=3, maxsize=32, currsize=3)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Total ongkirnya sama, 76000, tetapi waktunya turun dari 1,6 detik menjadi 0,6 detik. Tanpa cache, kedelapan pesanan memanggil layanan peta. Dengan `lru_cache`, hanya tiga kecamatan berbeda yang dihitung, dan lima sisanya hit. `maxsize=32` dipilih karena kota itu punya kurang dari tiga puluh dua kecamatan yang dilayani, sehingga cache tidak akan pernah membuang apa pun tetapi juga tidak bisa tumbuh tanpa batas bila suatu hari ada alamat aneh.',
      ),
      p(
        'Fungsi `ongkir_lambat` sengaja dipisah dari `ongkir` yang di-cache. Selain memudahkan perbandingan seperti di atas, pemisahan ini juga membuat fungsi aslinya tetap bisa dipanggil tanpa cache, walaupun `ongkir.__wrapped__` dari sub-bab 2.1 juga menyediakannya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from functools import cache


        @cache
        def total_pesanan(daftar_harga):
            return sum(daftar_harga)


        print(total_pesanan((18000, 15000)))
        print(total_pesanan([18000, 15000]))
        `,
        { filename: 'total_pesanan.py' },
      ),
      code(
        'text',
        `
        $ python total_pesanan.py
        33000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/total_pesanan.py", line 10, in <module>
            print(total_pesanan([18000, 15000]))
                  ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^
        TypeError: unhashable type: 'list'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi `lru_cache` menyebut argumen fungsi yang di-cache harus hashable, karena cache adalah dict dengan argumen sebagai kuncinya. Tuple bisa menjadi kunci dict, list tidak, seperti aturan kunci dict di sub-bab 4.3 Python Dasar. Perbaikannya mengubah list menjadi tuple sebelum memanggil, `total_pesanan(tuple(daftar))`.',
      ),
      code(
        'python',
        `
        from functools import cache

        HARGA_SERVER = {"KP-01": 18000}


        @cache
        def harga_dari_server(kode):
            return HARGA_SERVER[kode]


        print(harga_dari_server("KP-01"))
        HARGA_SERVER["KP-01"] = 20000
        print(harga_dari_server("KP-01"))
        harga_dari_server.cache_clear()
        print(harga_dari_server("KP-01"))
        `,
        { filename: 'harga_basi.py' },
      ),
      code(
        'text',
        `
        $ python harga_basi.py
        18000
        18000
        20000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini bukan error, dan karena itu lebih berbahaya. Harga KP-01 di server sudah naik menjadi 20000, tetapi fungsi yang di-cache tetap memberi 18000, karena cache tidak tahu datanya berubah. `cache_clear()` mengosongkan cache sehingga permintaan berikutnya membaca harga baru. Fungsi yang hasilnya bisa berubah seiring waktu, seperti harga, stok, atau jam, hanya boleh di-cache bila kamu juga punya rencana kapan cache dikosongkan, misalnya setiap pagi saat kasir dibuka.',
      ),
      code(
        'text',
        `
        >>> from functools import partial, total_ordering
        >>> partial(str.replace, old=",", new=".")("54,000")
        Traceback (most recent call last):
          File "<python-input-1>", line 1, in <module>
            partial(str.replace, old=",", new=".")("54,000")
            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^^
        TypeError: replace() takes at least 2 positional arguments (0 given)
        >>> @total_ordering
        ... class Menu:
        ...     def __eq__(self, other):
        ...         return True
        ...
        Traceback (most recent call last):
          File "<python-input-2>", line 1, in <module>
            @total_ordering
             ^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/functools.py", line 193, in total_ordering
            raise ValueError('must define at least one ordering operation: < > <= >=')
        ValueError: must define at least one ordering operation: < > <= >=
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pesan pertama menjelaskan alasan `Placeholder` ada. `str.replace` tidak menerima teks lama dan baru lewat nama, sehingga partial dengan keyword gagal saat dipanggil. Pesan kedua muncul saat definisi class, karena `total_ordering` butuh setidaknya satu operator urutan untuk diturunkan menjadi yang lain.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: unhashable type: 'list'`",
            'Fungsi yang di-cache menerima list',
            'Ubah argumennya menjadi tuple',
          ],
          [
            'Hasil lama terus muncul',
            'Data di luar fungsi berubah, cache tidak tahu',
            '`cache_clear()` saat data berubah',
          ],
          [
            '`TypeError: replace() takes at least 2 positional arguments`',
            '`partial` dengan keyword untuk parameter positional-only',
            '`partial(str.replace, Placeholder, ",", ".")`',
          ],
          [
            '`ValueError: must define at least one ordering operation`',
            '`total_ordering` tanpa operator urutan',
            'Tulis `__lt__` atau salah satu lainnya',
          ],
          [
            "`TypeError: '>=' not supported between instances`",
            'Class hanya menulis `__lt__`',
            'Tambahkan `@total_ordering`',
          ],
          [
            '`cached_property` tidak berubah setelah data berubah',
            'Nilainya disimpan setelah dihitung pertama kali',
            '`del objek.nama_atribut` setelah data berubah',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi `@cache` pada fungsi yang mencetak atau menulis file',
            'Fungsinya jadi lebih cepat',
            'Cetakan dan tulisan hanya terjadi di pemanggilan pertama',
          ],
          [
            'Memakai `@cache` untuk argumen yang tidak terbatas',
            'Tidak ada pesan error',
            'Memori terus bertambah selama program berjalan',
          ],
          [
            'Men-cache fungsi yang membaca data yang bisa berubah',
            'Hasilnya benar saat dicoba pertama kali',
            'Hasil basi terus dikembalikan sampai program dijalankan ulang',
          ],
          [
            'Mengira `cached_property` selalu terbaru seperti `@property`',
            'Cara pakainya sama persis',
            'Nilainya hanya dihitung sekali per objek',
          ],
        ],
      ),
      p(
        'Tiga baris pertama tabel punya pertanyaan yang sama. Cache hanya aman untuk fungsi yang hasilnya bergantung sepenuhnya pada argumennya, dan tidak mengerjakan apa pun selain menghitung hasil itu, yaitu fungsi murni dari sub-bab 5.4 Python Menengah. Sebelum menambah `@cache`, tanyakan apakah memanggil fungsi itu dua kali dengan argumen sama selalu boleh dianggap sama dengan memanggilnya sekali.',
      ),
      callout(
        'tip',
        'Ukur sebelum men-cache',
        'Cache menambah tempat bug bersembunyi. Pakai pengukur waktu dari sub-bab 2.1 lebih dulu, dan tambahkan cache hanya pada fungsi yang memang terbukti lambat dan dipanggil berulang dengan argumen yang sama.',
      ),

      references(
        {
          label: 'functools.cache',
          href: 'https://docs.python.org/3.14/library/functools.html#functools.cache',
          source: 'Python',
        },
        {
          label: 'functools.lru_cache',
          href: 'https://docs.python.org/3.14/library/functools.html#functools.lru_cache',
          source: 'Python',
          note: 'Argumen harus hashable, cache_info dan cache_clear',
        },
        {
          label: 'functools.partial',
          href: 'https://docs.python.org/3.14/library/functools.html#functools.partial',
          source: 'Python',
        },
        {
          label: 'functools.Placeholder',
          href: 'https://docs.python.org/3.14/library/functools.html#functools.Placeholder',
          source: 'Python',
          note: 'Baru di 3.14',
        },
        {
          label: 'functools.total_ordering',
          href: 'https://docs.python.org/3.14/library/functools.html#functools.total_ordering',
          source: 'Python',
        },
        {
          label: 'functools.cached_property',
          href: 'https://docs.python.org/3.14/library/functools.html#functools.cached_property',
          source: 'Python',
        },
        {
          label: "What's New In Python 3.14: functools",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html#functools',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'context-manager',
    'Context Manager dengan __enter__ dan __exit__',
    13,
    'Membongkar pernyataan with lewat __enter__ dan __exit__, membuat context manager sendiri untuk laci kasir, apa yang diterima __exit__ saat exception muncul, meredam exception tertentu dengan return True, beberapa context manager dalam satu with, transaksi stok yang dibatalkan seluruhnya bila gagal, dan empat kesalahan yang paling sering.',
    [
      p(
        'Sejak sub-bab 2.4 Python Menengah, Dimas membuka file dengan `with` karena tutorial resmi menjamin file selalu ditutup, walaupun terjadi masalah di tengahnya. Kini Bu Rina punya dua permintaan serupa. Laci uang harus selalu dikunci lagi setelah kasir mengambil kembalian, apa pun yang terjadi. Pengurangan stok untuk satu pesanan harus terjadi seluruhnya atau tidak sama sekali, supaya stok tidak berkurang setengah saat pesanan gagal di tengah.',
      ),
      p(
        'Keduanya bisa ditulis dengan `try` dan `finally`, tetapi pola yang sama akan berulang di setiap tempat laci dibuka. Language reference menyebut `with` dibuat untuk membungkus pola `try`, `except`, dan `finally` yang umum supaya bisa dipakai ulang. Sub-bab ini membongkar cara kerja `with`, lalu membuat context manager sendiri. Sub-bab 2.5 memperlihatkan cara yang lebih pendek dengan generator.',
      ),

      terms(
        {
          term: 'context manager',
          meaning:
            'Objek yang mengatur keadaan sebelum dan sesudah sebuah blok `with`. Glosarium resmi menyebutnya objek yang mengikuti protokol context management.',
        },
        {
          term: '`__enter__`',
          meaning:
            'Method yang dipanggil saat masuk ke blok `with`. Nilai yang dikembalikannya diberikan ke nama sesudah `as`.',
        },
        {
          term: '`__exit__`',
          meaning:
            'Method yang dipanggil saat keluar dari blok `with`, apa pun sebabnya. Ia menerima tiga argumen yang menjelaskan exception, atau tiga None bila tidak ada exception.',
        },
        {
          term: 'suppress (meredam)',
          meaning:
            'Menghentikan exception supaya tidak diteruskan ke luar blok `with`. `__exit__` meredam exception dengan mengembalikan nilai yang bernilai benar.',
        },
        {
          term: 'rollback',
          meaning:
            'Mengembalikan data ke keadaan sebelum sebuah pekerjaan dimulai, karena pekerjaan itu gagal di tengah. Istilah ini berasal dari database.',
        },
      ),

      h2('1. with di balik layar'),
      code(
        'text',
        `
        >>> f = open("catatan.txt", "w", encoding="utf-8")
        >>> f.__enter__() is f
        True
        >>> with f:
        ...     f.write("Kopi susu 18000\\n")
        ...
        16
        >>> f.closed
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File object adalah context manager. `__enter__` milik file mengembalikan file itu sendiri, sehingga `with open(...) as f` memberi nama `f` pada file. Saat blok selesai, `with` memanggil `__exit__`, yang menutup file, sehingga `f.closed` bernilai True. Angka 16 adalah hasil `write`, banyaknya karakter yang ditulis, yang dicetak REPL karena baris itu ekspresi.',
      ),
      p(
        'Language reference menjabarkan urutannya. Ekspresi sesudah `with` dihitung untuk mendapat context manager, `__enter__` dipanggil dan hasilnya diberikan ke nama sesudah `as`, lalu isi blok dijalankan. Setelah itu `__exit__` dipanggil, dan language reference menjamin bahwa bila `__enter__` berhasil, `__exit__` pasti dipanggil.',
      ),

      h2('2. Context manager buatan sendiri'),
      code(
        'python',
        `
        class LaciKasir:
            """Laci uang yang selalu dikunci lagi setelah dipakai."""

            def __init__(self, kasir, isi):
                self.kasir = kasir
                self.isi = isi

            def __enter__(self):
                print(f"laci dibuka oleh {self.kasir}")
                return self

            def __exit__(self, exc_type, exc, tb):
                print(f"laci dikunci lagi, isi {self.isi}")
                return False

            def ambil(self, jumlah):
                if jumlah > self.isi:
                    raise ValueError(f"isi laci hanya {self.isi}")
                self.isi -= jumlah
                return jumlah


        if __name__ == "__main__":
            with LaciKasir("Dimas", 500_000) as laci:
                print("kembalian", laci.ambil(14_000))
            print("kasir melayani pembeli berikutnya")
        `,
        { filename: 'laci.py' },
      ),
      code(
        'text',
        `
        $ python laci.py
        laci dibuka oleh Dimas
        kembalian 14000
        laci dikunci lagi, isi 486000
        kasir melayani pembeli berikutnya
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`LaciKasir` menjadi context manager karena punya dua method itu. `__enter__` mencetak bahwa laci dibuka lalu mengembalikan `self`, sehingga `laci` di dalam blok adalah objek `LaciKasir` itu dan method `ambil` bisa dipanggil. `__exit__` mengunci laci lagi. Kode di dalam blok tidak perlu ingat untuk mengunci, karena `with` yang mengurusnya.',
      ),
      p(
        'Contohnya ditaruh di bawah `if __name__ == "__main__":` dari sub-bab 5.6 Python Dasar, karena file ini juga di-import program lain di bagian berikutnya. Tanpa itu, contoh di bawahnya ikut berjalan setiap kali `LaciKasir` di-import.',
      ),

      h2('3. Yang diterima __exit__'),
      code(
        'python',
        `
        from laci import LaciKasir


        class LaciBerlog(LaciKasir):
            def __exit__(self, exc_type, exc, tb):
                if exc_type is None:
                    print("  __exit__ menerima None, None, None")
                else:
                    print(f"  __exit__ menerima {exc_type.__name__}: {exc}")
                return super().__exit__(exc_type, exc, tb)


        with LaciBerlog("Dimas", 500_000) as laci:
            laci.ambil(14_000)

        try:
            with LaciBerlog("Dimas", 20_000) as laci:
                laci.ambil(50_000)
                print("baris ini tidak tercetak")
        except ValueError as err:
            print("Ditangani di luar:", err)
        `,
        { filename: 'laci_gagal.py' },
      ),
      code(
        'text',
        `
        $ python laci_gagal.py
        laci dibuka oleh Dimas
          __exit__ menerima None, None, None
        laci dikunci lagi, isi 486000
        laci dibuka oleh Dimas
          __exit__ menerima ValueError: isi laci hanya 20000
        laci dikunci lagi, isi 20000
        Ditangani di luar: isi laci hanya 20000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanpa exception, `__exit__` menerima tiga None. Saat `ambil` memunculkan `ValueError`, sisa blok dilewati, dan `__exit__` menerima jenis exception, objek exception, dan traceback-nya. Dokumentasi data model menyebut ketiga argumen itu menjelaskan exception yang membuat blok berakhir. Laci tetap dikunci, lalu karena `__exit__` mengembalikan False, exception diteruskan ke luar dan ditangkap `except` di sana.',
      ),
      p(
        '`LaciBerlog` adalah turunan `LaciKasir` yang hanya mengganti `__exit__`, lalu memanggil versi induknya lewat `super()`, pola inheritance dari sub-bab 4.4 Python Menengah. Dokumentasi data model juga mengingatkan bahwa `__exit__` tidak boleh memunculkan lagi exception yang diterimanya. Cukup kembalikan False, dan `with` yang akan meneruskannya.',
      ),

      h2('4. Meredam exception tertentu'),
      code(
        'python',
        `
        class AbaikanKertasHabis:
            """Teruskan pekerjaan walau printer kehabisan kertas, kesalahan lain tetap muncul."""

            def __enter__(self):
                return self

            def __exit__(self, exc_type, exc, tb):
                if exc_type is not None and issubclass(exc_type, OSError):
                    print(f"  struk tidak dicetak, {exc}")
                    return True
                return False


        def cetak(teks, kertas_ada):
            if not kertas_ada:
                raise OSError("kertas habis")
            print("  dicetak:", teks)


        for meja, kertas_ada in [(3, True), (5, False), (6, True)]:
            with AbaikanKertasHabis():
                cetak(f"struk meja {meja}", kertas_ada)
            print(f"pesanan meja {meja} selesai")
        `,
        { filename: 'kertas_habis.py' },
      ),
      code(
        'text',
        `
        $ python kertas_habis.py
          dicetak: struk meja 3
        pesanan meja 3 selesai
          struk tidak dicetak, kertas habis
        pesanan meja 5 selesai
          dicetak: struk meja 6
        pesanan meja 6 selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Language reference menyebut bila `__exit__` mengembalikan nilai benar, exception diredam dan program berlanjut ke pernyataan sesudah `with`. `AbaikanKertasHabis` meredam hanya `OSError`, yang menurut dokumentasinya dimunculkan saat fungsi sistem gagal, termasuk kegagalan input output seperti file yang tidak ditemukan atau disk yang penuh. Pesanan meja 5 tetap selesai walaupun struknya tidak tercetak, dan kesalahan lain akan tetap muncul karena `__exit__` mengembalikan False untuk mereka.',
      ),
      p(
        '`issubclass(exc_type, OSError)` dipakai alih-alih `exc_type is OSError`, supaya turunan `OSError` seperti `FileNotFoundError` juga tertangkap, sama seperti `except OSError` menangkap turunannya, aturan dari sub-bab 2.3 Python Menengah.',
      ),

      h2('5. Beberapa context manager sekaligus'),
      code(
        'text',
        `
        id,kode,jumlah
        T001,KP-01,2
        T002,MK-05,1
        T003,KP-03,1
        `,
        { filename: 'transaksi.csv' },
      ),
      code(
        'python',
        `
        import csv

        with (
            open("transaksi.csv", newline="", encoding="utf-8") as masuk,
            open("ringkasan.txt", "w", encoding="utf-8") as keluar,
        ):
            for baris in csv.DictReader(masuk):
                keluar.write(f"{baris['kode']} {baris['jumlah']}\\n")
        print(masuk.closed, keluar.closed)
        print(open("ringkasan.txt", encoding="utf-8").read(), end="")
        `,
        { filename: 'dua_file.py' },
      ),
      code(
        'text',
        `
        $ python dua_file.py
        True True
        KP-01 2
        MK-05 1
        KP-03 1
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu `with` boleh berisi beberapa context manager, dipisah koma. Language reference menyebut bentuk ini sama dengan `with` bersarang, dan sejak Python 3.10 daftarnya boleh dibungkus kurung lalu ditulis di beberapa baris. Kedua file ditutup saat blok selesai, dengan urutan terbalik dari urutan pembukaannya.',
      ),

      h2('Coba sendiri'),
      p('Tebak empat baris yang dicetak program berikut, termasuk urutannya.'),
      code(
        'python',
        `
        class Cetak:
            def __enter__(self):
                print("masuk")
                return "isi"

            def __exit__(self, exc_type, exc, tb):
                print("keluar")
                return False


        try:
            with Cetak() as nilai:
                print(nilai)
                raise ValueError("gagal")
        except ValueError as err:
            print("ditangkap:", err)
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        masuk
        isi
        keluar
        ditangkap: gagal
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__enter__` mencetak masuk dan memberi teks isi ke `nilai`. Setelah isi dicetak, `ValueError` membuat sisa blok dilewati, tetapi `__exit__` tetap mencetak keluar lebih dulu. Karena `__exit__` mengembalikan False, exception diteruskan, dan baru di sana ditangkap.',
      ),

      h2('Rangkuman'),
      ul(
        '`with` memanggil `__enter__` di awal dan `__exit__` di akhir, dan `__exit__` pasti dipanggil bila `__enter__` berhasil.',
        'Nilai yang dikembalikan `__enter__` diberikan ke nama sesudah `as`, biasanya `self`.',
        '`__exit__` menerima jenis, objek, dan traceback exception, atau tiga None bila blok selesai normal.',
        'Mengembalikan nilai benar dari `__exit__` meredam exception, jadi lakukan hanya untuk jenis yang disebut jelas.',
        'Satu `with` boleh berisi beberapa context manager, dibungkus kurung bila ditulis di beberapa baris.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Pesanan Kopi Pagi bisa berisi beberapa makanan, dan stok setiap makanan dikurangi satu per satu. Bila makanan kedua ternyata habis, makanan pertama sudah terlanjur berkurang, sehingga stok di sistem tidak lagi sesuai dengan yang ada di etalase. Dimas menulis context manager yang menyimpan salinan stok di awal dan memulihkannya bila terjadi kegagalan.',
      ),
      code(
        'python',
        `
        class TransaksiStok:
            """Terapkan perubahan stok seluruhnya, atau tidak sama sekali."""

            def __init__(self, stok):
                self.stok = stok

            def __enter__(self):
                self.cadangan = dict(self.stok)
                return self.stok

            def __exit__(self, exc_type, exc, tb):
                if exc_type is not None:
                    self.stok.clear()
                    self.stok.update(self.cadangan)
                    print(f"  dibatalkan, stok dikembalikan ({exc})")
                return False


        def kurangi(stok, kode, jumlah):
            if stok[kode] < jumlah:
                raise ValueError(f"stok {kode} tinggal {stok[kode]}")
            stok[kode] -= jumlah


        stok = {"croissant": 5, "roti bakar": 3, "donat": 1}
        pesanan = [
            [("croissant", 2), ("roti bakar", 1)],
            [("croissant", 1), ("donat", 2)],
        ]
        for nomor, isi in enumerate(pesanan, start=1):
            print(f"Pesanan {nomor}:")
            try:
                with TransaksiStok(stok) as s:
                    for kode, jumlah in isi:
                        kurangi(s, kode, jumlah)
                print("  berhasil")
            except ValueError:
                pass
            print("  stok sekarang", stok)
        `,
        { filename: 'stok.py' },
      ),
      code(
        'text',
        `
        $ python stok.py
        Pesanan 1:
          berhasil
          stok sekarang {'croissant': 3, 'roti bakar': 2, 'donat': 1}
        Pesanan 2:
          dibatalkan, stok dikembalikan (stok donat tinggal 1)
          stok sekarang {'croissant': 3, 'roti bakar': 2, 'donat': 1}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pesanan 1 berhasil dan stok berkurang seperti seharusnya. Pesanan 2 mengurangi croissant lebih dulu, lalu gagal di donat yang tinggal satu. `__exit__` menerima `ValueError`, memulihkan stok dari salinan, lalu mengembalikan False sehingga pemanggil tetap tahu pesanan itu gagal. Stok sesudahnya sama persis dengan sebelum pesanan 2, croissant tetap 3.',
      ),
      p(
        '`__enter__` menyimpan salinan dengan `dict(self.stok)`, shallow copy dari sub-bab 4.6 Python Dasar, yang cukup karena isinya hanya angka. Pemulihan memakai `clear` lalu `update` pada dict yang sama, bukan membuat dict baru, supaya semua bagian program yang memegang dict `stok` melihat pemulihannya. Pola ini sama dengan transaksi di database, yang dibatalkan seluruhnya bila satu langkahnya gagal.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from laci import LaciKasir

        with LaciKasir:
            pass
        `,
        { filename: 'tanpa_kurung.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_kurung.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tanpa_kurung.py", line 3, in <module>
            with LaciKasir:
                 ^^^^^^^^^
        TypeError: 'type' object does not support the context manager protocol (missed __exit__ method)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Yang diberikan ke `with` adalah class `LaciKasir`, bukan objek buatannya. Pesannya menyebut missed `__exit__` method padahal class itu jelas punya `__exit__`, karena language reference menyebut `with` mencari method khusus pada jenis objeknya. Jenis dari sebuah class adalah `type`, dan `type` tidak punya `__exit__`. Perbaikannya membuat objek dulu, `with LaciKasir("Dimas", 500_000) as laci`.',
      ),
      code(
        'python',
        `
        class LaciKasir:
            def __init__(self, isi):
                self.isi = isi

            def __enter__(self):
                print("laci dibuka")

            def __exit__(self, exc_type, exc, tb):
                print("laci dikunci")
                return False

            def ambil(self, jumlah):
                self.isi -= jumlah
                return jumlah


        with LaciKasir(500_000) as laci:
            laci.ambil(14_000)
        `,
        { filename: 'lupa_self.py' },
      ),
      code(
        'text',
        `
        $ python lupa_self.py
        laci dibuka
        laci dikunci
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/lupa_self.py", line 18, in <module>
            laci.ambil(14_000)
            ^^^^^^^^^^
        AttributeError: 'NoneType' object has no attribute 'ambil'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__enter__` tidak mengembalikan apa pun, sehingga `laci` bernilai None. Laci tetap dibuka dan dikunci dengan benar, tetapi `laci.ambil` gagal. Bila nama sesudah `as` tiba-tiba None, periksa `return self` di `__enter__`.',
      ),
      code(
        'python',
        `
        class LaciKasir:
            def __enter__(self):
                return self

            def __exit__(self):
                print("laci dikunci")


        with LaciKasir():
            print("mengambil uang")
        `,
        { filename: 'exit_salah.py' },
      ),
      code(
        'text',
        `
        $ python exit_salah.py
        mengambil uang
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/exit_salah.py", line 9, in <module>
            with LaciKasir():
                 ~~~~~~~~~^^
        TypeError: LaciKasir.__exit__() takes 1 positional argument but 4 were given
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`with` selalu memanggil `__exit__` dengan tiga argumen selain `self`, sehingga empat argumen diberikan sekaligus. Isi blok sempat berjalan, karena kesalahannya baru ketahuan saat keluar. Tulis selalu `def __exit__(self, exc_type, exc, tb):`, atau `*args` bila ketiganya tidak dipakai.',
      ),
      code(
        'python',
        `
        class LaciKasir:
            def __init__(self, isi):
                self.isi = isi

            def __enter__(self):
                return self

            def __exit__(self, exc_type, exc, tb):
                print("laci dikunci")
                return self

            def ambil(self, jumlah):
                if jumlah > self.isi:
                    raise ValueError(f"isi laci hanya {self.isi}")
                self.isi -= jumlah


        with LaciKasir(20_000) as laci:
            laci.ambil(50_000)
        print("program berlanjut seolah tidak terjadi apa-apa")
        `,
        { filename: 'tertelan.py' },
      ),
      code(
        'text',
        `
        $ python tertelan.py
        laci dikunci
        program berlanjut seolah tidak terjadi apa-apa
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tidak ada traceback sama sekali, dan itulah masalahnya. `__exit__` mengembalikan `self`, objek yang bernilai benar, sehingga setiap exception diredam, termasuk isi laci yang tidak cukup. Program berlanjut seolah kembalian sudah diberikan. Kembalikan `False` secara jelas, atau `True` hanya untuk jenis exception yang memang ingin diredam.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: 'type' object does not support the context manager protocol`",
            'Class diberikan ke `with`, bukan objeknya',
            'Panggil class-nya, `with LaciKasir(...)`',
          ],
          [
            "`AttributeError: 'NoneType' object has no attribute ...`",
            '`__enter__` tidak mengembalikan apa pun',
            '`return self` di `__enter__`',
          ],
          [
            '`TypeError: ...__exit__() takes 1 positional argument but 4 were given`',
            '`__exit__` tanpa tiga parameter exception',
            '`def __exit__(self, exc_type, exc, tb):`',
          ],
          [
            'Exception hilang tanpa jejak',
            '`__exit__` mengembalikan nilai yang bernilai benar',
            'Kembalikan `False`, atau `True` hanya untuk jenis tertentu',
          ],
          [
            'Data berubah setengah saat pekerjaan gagal',
            'Tidak ada pemulihan saat exception',
            'Simpan salinan di `__enter__`, pulihkan di `__exit__`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengembalikan `self` atau isi lain dari `__exit__`',
            '`__enter__` juga mengembalikan `self`',
            'Nilai benar dari `__exit__` meredam semua exception',
          ],
          [
            'Memunculkan lagi exception yang diterima `__exit__`',
            'Terasa seperti meneruskan kesalahan',
            'Dokumentasi menyebut itu tugas pemanggil, cukup kembalikan False',
          ],
          [
            'Menaruh pembersihan di akhir blok `with`, bukan di `__exit__`',
            'Urutannya terlihat sama',
            'Pembersihan dilewati saat exception muncul di tengah blok',
          ],
          [
            'Meredam semua `Exception` supaya program tidak berhenti',
            'Kasir bisa terus melayani',
            'Kesalahan sungguhan ikut tersembunyi, seperti uang yang tidak cukup',
          ],
        ],
      ),
      p(
        'Baris pertama tabel adalah kesalahan yang paling sulit ditemukan, karena tidak menimbulkan pesan apa pun. Kebiasaan yang aman adalah selalu menulis `return False` di akhir `__exit__`, walaupun None juga bernilai salah, supaya pembaca kode langsung melihat bahwa tidak ada exception yang diredam.',
      ),
      callout(
        'info',
        'Context manager di standard library',
        'Banyak objek di standard library adalah context manager, seperti file, `threading.Lock` yang dipakai di Bab 6, dan alat-alat di modul `contextlib` yang dibahas di sub-bab 2.5.',
      ),

      references(
        {
          label: 'The with statement',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#the-with-statement',
          source: 'Python',
          note: 'Urutan langkah dan bentuk beberapa context manager',
        },
        {
          label: 'With Statement Context Managers',
          href: 'https://docs.python.org/3.14/reference/datamodel.html#context-managers',
          source: 'Python',
        },
        {
          label: 'object.__exit__',
          href: 'https://docs.python.org/3.14/reference/datamodel.html#object.__exit__',
          source: 'Python',
          note: 'Nilai benar meredam exception',
        },
        {
          label: 'Context Manager Types',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#context-manager-types',
          source: 'Python',
        },
        {
          label: 'OSError',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#OSError',
          source: 'Python',
        },
        {
          label: 'Glossary: context manager',
          href: 'https://docs.python.org/3.14/glossary.html#term-context-manager',
          source: 'Python',
        },
        {
          label: 'PEP 343: The "with" Statement',
          href: 'https://peps.python.org/pep-0343/',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'contextlib',
    'contextlib dan Context Manager dari Generator',
    12,
    'Membuat context manager dari generator dengan contextlib.contextmanager, kenapa yield wajib dibungkus try dan finally, rollback stok yang memunculkan lagi exception, context manager yang juga bisa dipakai sebagai decorator, alat siap pakai suppress, redirect_stdout, chdir, dan ExitStack, lalu menyimpan keluaran fungsi lama ke file.',
    [
      p(
        '`LaciKasir` di sub-bab 2.4 butuh sebuah class, method `__init__`, `__enter__`, dan `__exit__` dengan tiga parameter, hanya untuk mencetak satu baris sebelum dan satu baris sesudah blok `with`. Dimas teringat bentuk yang sama di sub-bab 1.2. Generator juga berhenti di tengah, menunggu, lalu dilanjutkan, dan itulah yang dibutuhkan context manager.',
      ),
      p(
        'Modul `contextlib` dari standard library menyediakan decorator `contextmanager` yang mengubah generator menjadi context manager, janji yang ditanam sub-bab 1.4. Sub-bab ini menulis ulang laci kasir dan transaksi stok dengan cara itu, membahas jebakan terbesarnya, lalu berkeliling ke alat siap pakai lain di `contextlib`. Bab 2 selesai di sini.',
      ),

      terms(
        {
          term: '`contextlib.contextmanager`',
          meaning:
            'Decorator yang dokumentasinya sebut cara membuat context manager tanpa class dan tanpa method `__enter__` maupun `__exit__` yang terpisah, cukup dengan sebuah generator.',
        },
        {
          term: 'titik yield',
          meaning:
            'Tempat generator berhenti di dalam context manager. Kode sebelum `yield` berperan sebagai `__enter__`, dan kode sesudahnya sebagai `__exit__`.',
        },
        {
          term: '`ExitStack`',
          meaning:
            'Context manager dari `contextlib` untuk menggabungkan context manager lain yang jumlahnya baru diketahui saat program berjalan, seperti sejumlah file.',
        },
        {
          term: 'stdout',
          meaning:
            'Saluran keluaran standar yang dipakai `print`, pasangan stderr dari sub-bab 2.5 Python Menengah. `redirect_stdout` membelokkannya sementara.',
        },
      ),

      h2('1. Laci kasir sebagai generator'),
      code(
        'python',
        `
        from contextlib import contextmanager


        @contextmanager
        def laci_terbuka(kasir):
            """Buka laci, serahkan ke blok with, lalu selalu kunci lagi."""
            print(f"laci dibuka oleh {kasir}")
            try:
                yield f"laci milik {kasir}"
            finally:
                print("laci dikunci lagi")


        if __name__ == "__main__":
            with laci_terbuka("Dimas") as laci:
                print("memakai", laci)

            try:
                with laci_terbuka("Dimas"):
                    raise ValueError("isi laci tidak cukup")
            except ValueError as err:
                print("Ditangani di luar:", err)
        `,
        { filename: 'laci.py' },
      ),
      code(
        'text',
        `
        $ python laci.py
        laci dibuka oleh Dimas
        memakai laci milik Dimas
        laci dikunci lagi
        laci dibuka oleh Dimas
        laci dikunci lagi
        Ditangani di luar: isi laci tidak cukup
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Hasilnya sama dengan `LaciKasir` di sub-bab 2.4, dengan kode yang jauh lebih pendek. Dokumentasi `contextmanager` menjelaskan cara kerjanya. Generator harus memberikan tepat satu nilai lewat `yield`, dan nilai itu diberikan ke nama sesudah `as`. Isi blok `with` dijalankan saat generator berhenti di `yield`, lalu generator dilanjutkan setelah blok selesai.',
      ),
      p(
        'Bila isi blok memunculkan exception, dokumentasi yang sama menyebut exception itu dimunculkan lagi di dalam generator, tepat di baris `yield`. Karena `yield` dibungkus `try` dan `finally`, laci tetap dikunci, lalu exception-nya diteruskan dan ditangkap di luar.',
      ),

      h2('2. Tanpa finally, pembersihan dilewati'),
      code(
        'python',
        `
        from contextlib import contextmanager


        @contextmanager
        def laci_terbuka(kasir):
            print(f"laci dibuka oleh {kasir}")
            yield
            print("laci dikunci lagi")


        try:
            with laci_terbuka("Dimas"):
                raise ValueError("isi laci tidak cukup")
        except ValueError as err:
            print("Ditangani di luar:", err)
        print("laci masih terbuka")
        `,
        { filename: 'tanpa_finally.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_finally.py
        laci dibuka oleh Dimas
        Ditangani di luar: isi laci tidak cukup
        laci masih terbuka
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini jebakan terbesar `contextmanager`. Exception dimunculkan di baris `yield`, dan tanpa `try`, baris sesudahnya tidak pernah dijalankan, sama seperti fungsi biasa yang berhenti di baris yang gagal. Laci tidak pernah dikunci. Pada class di sub-bab 2.4, `__exit__` selalu dipanggil, tetapi pada generator, kepastian itu hanya ada bila kamu sendiri menulis `finally`. Biasakan setiap `yield` di context manager dibungkus `try` dan `finally`.',
      ),

      h2('3. Rollback dengan except lalu raise'),
      code(
        'python',
        `
        from contextlib import contextmanager


        @contextmanager
        def transaksi_stok(stok):
            """Terapkan perubahan stok seluruhnya, atau kembalikan bila gagal."""
            cadangan = dict(stok)
            try:
                yield stok
            except Exception as err:
                stok.clear()
                stok.update(cadangan)
                print(f"  dibatalkan, stok dikembalikan ({err})")
                raise


        stok = {"croissant": 5, "donat": 1}
        try:
            with transaksi_stok(stok) as s:
                s["croissant"] -= 1
                if s["donat"] < 2:
                    raise ValueError("stok donat tinggal 1")
                s["donat"] -= 2
        except ValueError:
            pass
        print(stok)
        `,
        { filename: 'stok_cm.py' },
      ),
      code(
        'text',
        `
        $ python stok_cm.py
          dibatalkan, stok dikembalikan (stok donat tinggal 1)
        {'croissant': 5, 'donat': 1}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`transaksi_stok` menulis ulang `TransaksiStok` dari sub-bab 2.4. Kali ini dipakai `except` karena pemulihan hanya dilakukan saat ada kegagalan, bukan selalu. Croissant sempat berkurang menjadi 4, lalu dipulihkan menjadi 5 saat donat ternyata tidak cukup.',
      ),
      p(
        '`raise` di akhir `except` wajib ada. Dokumentasi `contextmanager` menyebut bila exception ditangkap hanya untuk dicatat atau untuk mengerjakan sesuatu, bukan untuk diredam, generator harus memunculkannya lagi. Tanpa `raise`, context manager memberi tahu `with` bahwa exception sudah ditangani, dan bagian Saat error-nya muncul memperlihatkan akibatnya.',
      ),

      h2('4. Context manager sebagai decorator'),
      code(
        'python',
        `
        from laci import laci_terbuka


        @laci_terbuka("Dimas")
        def beri_kembalian(jumlah):
            print(f"  menyerahkan kembalian {jumlah}")


        beri_kembalian(14000)
        beri_kembalian(5000)
        `,
        { filename: 'kembalian.py' },
      ),
      code(
        'text',
        `
        $ python kembalian.py
        laci dibuka oleh Dimas
          menyerahkan kembalian 14000
        laci dikunci lagi
        laci dibuka oleh Dimas
          menyerahkan kembalian 5000
        laci dikunci lagi
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi `contextmanager` menyebut context manager yang dibuatnya juga bisa dipakai sebagai decorator, dan setiap pemanggilan fungsi membuat generator baru. Seluruh isi `beri_kembalian` berjalan di dalam `with laci_terbuka("Dimas")`, tanpa menulis `with` di dalam fungsinya. Ini menyambungkan dua topik bab ini, karena decorator yang berbeda di sini hanyalah context manager yang membungkus seluruh fungsi.',
      ),

      h2('5. Alat siap pakai di contextlib'),
      code(
        'python',
        `
        import io
        from contextlib import chdir, redirect_stdout, suppress
        from pathlib import Path

        with suppress(FileNotFoundError):
            Path("struk-lama.txt").unlink()
        print("struk lama dihapus bila ada")

        tangkap = io.StringIO()
        with redirect_stdout(tangkap):
            print("Kopi susu 18000")
        print("Yang tertangkap:", repr(tangkap.getvalue()))

        Path("arsip").mkdir(exist_ok=True)
        with chdir("arsip"):
            print("Di dalam:", Path.cwd().name)
        print("Kembali ke:", Path.cwd().name)
        `,
        { filename: 'alat_contextlib.py' },
      ),
      code(
        'text',
        `
        $ python alat_contextlib.py
        struk lama dihapus bila ada
        Yang tertangkap: 'Kopi susu 18000\\n'
        Di dalam: arsip
        Kembali ke: belajar-python
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`suppress(FileNotFoundError)` meredam satu jenis exception, sama dengan `try` lalu `except FileNotFoundError: pass`. Dokumentasinya mengingatkan bahwa alat ini hanya untuk kesalahan yang sangat spesifik, saat melanjutkan program diam-diam memang benar. Menghapus struk lama yang mungkin belum ada adalah contoh yang tepat.',
      ),
      p(
        '`redirect_stdout` membelokkan `print` sementara ke objek lain, di sini `io.StringIO` yang menyimpan teks di memori. `chdir`, yang baru ada sejak Python 3.11, memindahkan folder kerja selama blok berjalan lalu mengembalikannya. Dokumentasinya mengingatkan bahwa folder kerja berlaku untuk seluruh program, sehingga `chdir` tidak cocok untuk program yang memakai thread, yang dibahas di Bab 6.',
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
        kode,jumlah
        KP-01,2
        MK-05,1
        `,
        { filename: 'harian/2026-11-19.csv' },
      ),
      code(
        'text',
        `
        kode,jumlah
        KP-03,1
        KP-01,3
        `,
        { filename: 'harian/2026-11-20.csv' },
      ),
      code(
        'text',
        `
        kode,jumlah
        KP-04,1
        `,
        { filename: 'harian/2026-11-21.csv' },
      ),
      code(
        'python',
        `
        import csv
        from contextlib import ExitStack
        from pathlib import Path

        files = sorted(Path("harian").glob("*.csv"))
        with ExitStack() as tumpukan:
            terbuka = [tumpukan.enter_context(open(p, newline="", encoding="utf-8")) for p in files]
            print(len(terbuka), "file terbuka")
            porsi = sum(int(b["jumlah"]) for f in terbuka for b in csv.DictReader(f))
        print("Total porsi:", porsi)
        print("Semua tertutup:", all(f.closed for f in terbuka))
        `,
        { filename: 'gabung_harian.py' },
      ),
      code(
        'text',
        `
        $ python gabung_harian.py
        3 file terbuka
        Total porsi: 8
        Semua tertutup: True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu `with` dengan beberapa context manager dari sub-bab 2.4 hanya bisa dipakai bila jumlahnya diketahui saat menulis kode. Jumlah file harian baru diketahui saat program berjalan. Dokumentasi `ExitStack` menyebutnya dibuat untuk menggabungkan context manager yang ditentukan oleh data. Setiap `enter_context` membuka satu file dan mendaftarkannya, lalu semuanya ditutup bersama saat blok selesai, dengan urutan terbalik.',
      ),

      h2('Coba sendiri'),
      p('Tebak urutan empat baris yang dicetak program berikut.'),
      code(
        'python',
        `
        from contextlib import contextmanager


        @contextmanager
        def bingkai():
            print("sebelum yield")
            yield "isi"
            print("sesudah yield")


        with bingkai() as nilai:
            print("di dalam blok", nilai)
        print("sesudah with")
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        sebelum yield
        di dalam blok isi
        sesudah yield
        sesudah with
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kode sebelum `yield` berjalan saat masuk `with`, seperti `__enter__`. Isi blok berjalan saat generator berhenti di `yield`. Kode sesudah `yield` berjalan saat blok selesai, seperti `__exit__`, sebelum program melanjutkan ke baris sesudah `with`.',
      ),

      h2('Rangkuman'),
      ul(
        '`@contextmanager` mengubah generator dengan tepat satu `yield` menjadi context manager.',
        'Bungkus `yield` dengan `try` dan `finally`, karena tanpa itu pembersihan dilewati saat exception muncul.',
        'Bila exception ditangkap hanya untuk dicatat atau dipulihkan, `raise` lagi di akhir `except`.',
        'Context manager dari `@contextmanager` juga bisa dipakai sebagai decorator.',
        '`suppress`, `redirect_stdout`, `chdir`, dan `ExitStack` sudah tersedia, tidak perlu ditulis sendiri.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina masih memakai fungsi laporan lama yang hanya bisa mencetak ke layar, dan fungsi itu dipakai di beberapa tempat lain. Ia ingin laporan hari ini tersimpan di file untuk arsip, tanpa mengubah fungsi lamanya.',
      ),
      code(
        'python',
        `
        def cetak_laporan(tanggal, total, porsi):
            """Fungsi lama yang hanya bisa mencetak ke layar."""
            print(f"Laporan Kopi Pagi {tanggal}")
            print(f"Total penjualan : {total}")
            for kode, jumlah in porsi:
                print(f"  {kode}  {jumlah} porsi")
        `,
        { filename: 'laporan_lama.py' },
      ),
      code(
        'python',
        `
        from contextlib import redirect_stdout

        from laporan_lama import cetak_laporan

        with open("laporan-2026-11-21.txt", "w", encoding="utf-8") as f:
            with redirect_stdout(f):
                cetak_laporan("2026-11-21", 181000, [("KP-01", 5), ("MK-05", 3)])
        print("Laporan ditulis ke file, layar tetap bersih")
        `,
        { filename: 'simpan_laporan.py' },
      ),
      code(
        'text',
        `
        $ python simpan_laporan.py
        Laporan ditulis ke file, layar tetap bersih
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      code(
        'text',
        `
        $ cat laporan-2026-11-21.txt
        Laporan Kopi Pagi 2026-11-21
        Total penjualan : 181000
          KP-01  5 porsi
          MK-05  3 porsi
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`redirect_stdout(f)` membelokkan setiap `print` di dalam blok ke file yang terbuka, termasuk `print` di dalam `cetak_laporan` yang tidak tahu apa-apa soal file. Begitu blok selesai, `print` kembali ke layar, sehingga kalimat terakhir tampil seperti biasa. Dokumentasi `redirect_stdout` menyebut alat ini menambah keluwesan untuk fungsi yang keluarannya terpaku ke stdout, persis keadaan fungsi lama Bu Rina.',
      ),
      p(
        'Dua `with` bersarang di sini bisa digabung menjadi satu baris, `with open(...) as f, redirect_stdout(f):`, karena `f` sudah terbuat saat `redirect_stdout(f)` dihitung. Untuk program baru, lebih baik fungsi laporan menerima tujuan keluaran sebagai parameter, seperti `print(..., file=tujuan)`. `redirect_stdout` paling berguna untuk kode lama yang tidak bisa atau tidak boleh diubah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from contextlib import contextmanager


        @contextmanager
        def laci_terbuka(kasir):
            print("laci dibuka")
            yield
            print("laci dikunci")
            yield


        with laci_terbuka("Dimas"):
            print("mengambil uang")
        `,
        { filename: 'dua_yield.py' },
      ),
      code(
        'text',
        `
        $ python dua_yield.py
        laci dibuka
        mengambil uang
        laci dikunci
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/dua_yield.py", line 12, in <module>
            with laci_terbuka("Dimas"):
                 ~~~~~~~~~~~~^^^^^^^^^
          File "/usr/local/lib/python3.14/contextlib.py", line 153, in __exit__
            raise RuntimeError("generator didn't stop")
        RuntimeError: generator didn't stop
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        "Generator context manager harus berhenti setelah satu `yield`. Setelah blok selesai, `contextlib` melanjutkan generator dan mengharapkannya selesai. Di sini generator justru berhenti lagi di `yield` kedua, sehingga `contextlib` menolaknya dengan generator didn't stop. Traceback-nya menunjuk ke dalam `contextlib.py`, tetapi penyebabnya ada di generator buatanmu.",
      ),
      code(
        'python',
        `
        from contextlib import contextmanager


        @contextmanager
        def laci_terbuka(kasir, punya_kunci):
            if not punya_kunci:
                print(f"{kasir} tidak punya kunci laci")
                return
            print("laci dibuka")
            yield
            print("laci dikunci")


        with laci_terbuka("Rina", punya_kunci=False):
            print("mengambil uang")
        `,
        { filename: 'tak_yield.py' },
      ),
      code(
        'text',
        `
        $ python tak_yield.py
        Rina tidak punya kunci laci
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tak_yield.py", line 14, in <module>
            with laci_terbuka("Rina", punya_kunci=False):
                 ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/contextlib.py", line 143, in __enter__
            raise RuntimeError("generator didn't yield") from None
        RuntimeError: generator didn't yield
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        "Kebalikannya, generator yang selesai tanpa pernah `yield`, di sini karena `return` lebih awal, ditolak dengan generator didn't yield. Context manager tidak bisa memutuskan untuk melewati blok `with`. Bila laci tidak boleh dibuka, munculkan exception dari generator, misalnya `PermissionError`, supaya pemanggil tahu blok tidak dijalankan.",
      ),
      code(
        'python',
        `
        from contextlib import contextmanager


        @contextmanager
        def catat_gagal(nama):
            try:
                yield
            except Exception as err:
                print(f"{nama} gagal: {err}")


        with catat_gagal("bayar"):
            raise ValueError("uang kurang 6000")
        print("program berlanjut, padahal pembayaran gagal")
        `,
        { filename: 'catat_gagal.py' },
      ),
      code(
        'text',
        `
        $ python catat_gagal.py
        bayar gagal: uang kurang 6000
        program berlanjut, padahal pembayaran gagal
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`catat_gagal` menangkap exception untuk mencatatnya tetapi lupa `raise`. Persis seperti peringatan dokumentasinya, `with` menganggap exception sudah ditangani, sehingga pembayaran yang gagal terlihat seperti tidak pernah terjadi. Tambahkan `raise` di akhir `except`, kecuali exception itu memang sengaja diredam.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`RuntimeError: generator didn't stop`",
            'Generator punya lebih dari satu `yield` yang tercapai',
            'Pastikan hanya satu `yield` yang dijalankan',
          ],
          [
            "`RuntimeError: generator didn't yield`",
            'Generator selesai tanpa `yield`',
            'Munculkan exception alih-alih `return` lebih awal',
          ],
          [
            'Pembersihan tidak berjalan saat ada exception',
            '`yield` tidak dibungkus `try` dan `finally`',
            'Bungkus `yield` dengan `try` dan `finally`',
          ],
          [
            'Exception hilang setelah dicatat',
            '`except` tanpa `raise` di generator',
            '`raise` di akhir `except`',
          ],
          [
            "`TypeError: 'function' object does not support the context manager protocol`",
            'Fungsi `contextmanager` dipakai tanpa dipanggil',
            '`with laci_terbuka("Dimas"):` dengan kurung',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `yield` tanpa `try` dan `finally`',
            'Contoh tanpa exception berjalan sempurna',
            'Pembersihan dilewati tepat saat paling dibutuhkan',
          ],
          [
            'Menangkap exception di generator hanya untuk mencetaknya',
            'Pesan kesalahannya terlihat',
            'Exception diredam, dan program berlanjut seolah berhasil',
          ],
          [
            'Memakai `suppress(Exception)`',
            'Lebih ringkas dari `try` dan `except`',
            'Semua kesalahan hilang tanpa jejak, persis yang diperingatkan dokumentasinya',
          ],
          [
            'Memakai `chdir` atau `redirect_stdout` di program yang memakai thread',
            'Di program biasa keduanya aman',
            'Folder kerja dan stdout berlaku untuk seluruh program sekaligus',
          ],
        ],
      ),
      p(
        'Dua baris pertama tabel lahir dari kebiasaan menulis generator biasa di Bab 1, yang tidak pernah menerima exception dari luar. Generator di dalam `contextmanager` berbeda, karena exception dari blok `with` dimunculkan lagi tepat di baris `yield`. Setiap `yield` di context manager adalah tempat exception bisa muncul, jadi perlakukan baris itu seperti baris yang bisa gagal.',
      ),
      callout(
        'info',
        'Bab 2 selesai',
        'Decorator dan context manager akan muncul lagi di bab-bab berikutnya, misalnya fixture pytest di Bab 4 yang ditulis sebagai generator dengan yield, mirip `contextmanager`. Bab 3 membahas type hints dan mypy, mulai dari program laporan Python Menengah.',
      ),

      references(
        {
          label: 'contextlib.contextmanager',
          href: 'https://docs.python.org/3.14/library/contextlib.html#contextlib.contextmanager',
          source: 'Python',
          note: 'Exception dimunculkan lagi di titik yield',
        },
        {
          label: 'contextlib.suppress',
          href: 'https://docs.python.org/3.14/library/contextlib.html#contextlib.suppress',
          source: 'Python',
        },
        {
          label: 'contextlib.redirect_stdout',
          href: 'https://docs.python.org/3.14/library/contextlib.html#contextlib.redirect_stdout',
          source: 'Python',
        },
        {
          label: 'contextlib.chdir',
          href: 'https://docs.python.org/3.14/library/contextlib.html#contextlib.chdir',
          source: 'Python',
          note: 'Baru di 3.11, tidak aman untuk thread',
        },
        {
          label: 'contextlib.ExitStack',
          href: 'https://docs.python.org/3.14/library/contextlib.html#contextlib.ExitStack',
          source: 'Python',
        },
        {
          label: 'io.StringIO',
          href: 'https://docs.python.org/3.14/library/io.html#io.StringIO',
          source: 'Python',
        },
      ),
    ],
  ),
];
