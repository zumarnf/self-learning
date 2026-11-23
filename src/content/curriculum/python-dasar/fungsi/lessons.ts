import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Dasar — Chapter 5, six lessons.
 *
 * Functions, from the first def to a cashier split into small tested pieces: defining and calling,
 * return versus print, parameters with defaults and the shared mutable default, *args and
 * **kwargs, scope and UnboundLocalError, functions as values with key, lambda, and closures,
 * recursion over nested data, and a practice lesson that tests the cashier with assert and reuses
 * it from a second program through import and the __name__ check.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python. A function's repr carries a
 * memory address that changes on every run, and the runner masks it before comparing.
 */
export const lessons: LessonDraft[] = [
  written(
    'mendefinisikan-fungsi',
    'Mendefinisikan Fungsi',
    14,
    'Membungkus baris yang berulang menjadi fungsi dengan def, memberi parameter, mengembalikan hasil dengan return, membedakan print dari return, menulis docstring, dan membaca traceback yang melewati sebuah fungsi.',
    [
      p(
        'Bu Rina meminta setiap struk diawali kop berisi nama kedai dan cabangnya. Dimas menyalin dua baris `print` untuk kop itu ke setiap bagian program yang mencetak struk. Sebulan kemudian nama cabangnya berubah dari Bogor menjadi Bogor Tengah, dan Dimas harus mencari semua salinan itu satu per satu. Satu salinan terlewat, sehingga sebagian struk masih tercetak dengan nama lama.',
      ),
      p(
        'Masalahnya bukan dua baris `print`, melainkan baris yang sama ditulis di banyak tempat. Python menyediakan fungsi untuk mengatasinya. Kamu menulis baris-barisnya sekali, memberinya nama, lalu memanggil nama itu di mana pun dibutuhkan. Bila isinya berubah, cukup satu tempat yang diubah. Kamu sudah memakai banyak fungsi bawaan sejak Bab 1, seperti `print`, `len`, dan `input`. Sub-bab ini mengajarkan cara membuat fungsimu sendiri.',
      ),

      terms(
        {
          term: 'function (fungsi)',
          meaning:
            'Sekumpulan baris yang diberi nama dan bisa dijalankan kapan saja dengan menulis namanya diikuti kurung, misalnya `cetak_kop()`. `print` dan `len` adalah fungsi bawaan, dan fungsi yang kamu tulis sendiri bekerja dengan cara yang sama.',
        },
        {
          term: '`def`',
          meaning:
            'Kata kunci yang memulai definisi fungsi. Baris `def cetak_kop():` memberi nama fungsinya, dan baris menjorok di bawahnya adalah isi fungsi. Isi itu belum dijalankan saat Python membaca `def`, dan baru dijalankan saat fungsinya dipanggil.',
        },
        {
          term: 'call (memanggil)',
          meaning:
            'Menjalankan fungsi dengan menulis namanya diikuti kurung, seperti `cetak_kop()`. Tanpa kurung, `cetak_kop` hanya menyebut fungsinya tanpa menjalankannya, dan bagian error memperlihatkan akibatnya.',
        },
        {
          term: 'parameter dan argumen',
          meaning:
            'Parameter adalah nama di dalam kurung saat fungsi didefinisikan, seperti `harga` dan `jumlah` di `def subtotal(harga, jumlah):`. Argumen adalah nilai yang dikirim saat fungsi dipanggil, seperti 18000 dan 3 di `subtotal(18000, 3)`. FAQ resmi Python punya satu pertanyaan khusus tentang beda keduanya.',
        },
        {
          term: 'return value (nilai kembalian)',
          meaning:
            'Hasil yang dikirim fungsi kembali ke pemanggilnya lewat pernyataan `return`. Nilai itu bisa disimpan, dicetak, atau dipakai dalam hitungan lain. Fungsi yang selesai tanpa menjalankan `return` mengembalikan `None`.',
        },
        {
          term: 'docstring',
          meaning:
            'Teks dalam tiga tanda kutip di baris pertama isi fungsi yang menjelaskan gunanya fungsi itu, misalnya `"""Ubah angka menjadi teks rupiah."""`. Python menyimpannya bersama fungsinya, sehingga bisa dibaca lagi tanpa membuka kodenya.',
        },
      ),

      h2('1. Membungkus baris yang berulang dengan def'),
      code(
        'python',
        `
        def cetak_kop():
            print("KOPI PAGI - Cabang Bogor")
            print("-" * 24)

        cetak_kop()
        print("Meja 1: Latte")
        cetak_kop()
        print("Meja 2: Croissant")
        `,
        { filename: 'fn_kop.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_kop.py
        KOPI PAGI - Cabang Bogor
        ------------------------
        Meja 1: Latte
        KOPI PAGI - Cabang Bogor
        ------------------------
        Meja 2: Croissant
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris `def cetak_kop():` memberi tahu Python bahwa ada fungsi bernama `cetak_kop`, dan dua baris menjorok di bawahnya adalah isinya. Aturan menjoroknya sama dengan `if` dan `for` di Bab 3, termasuk titik dua di akhir baris `def`. Saat membaca `def`, Python hanya mengingat fungsinya dan belum mencetak apa pun. Kop baru tercetak saat baris `cetak_kop()` dijalankan, dan setiap pemanggilan menjalankan seluruh isinya dari awal. Kurung kosong berarti fungsi ini tidak membutuhkan nilai apa pun dari luar.',
      ),
      p(
        'Kini nama cabang hanya tertulis di satu tempat. Bila berubah menjadi Bogor Tengah, cukup satu baris di dalam `cetak_kop` yang diubah, dan semua struk ikut berubah. Nama fungsi mengikuti aturan nama variabel dari sub-bab 2.1, huruf kecil dengan garis bawah di antara kata. PEP 8, panduan gaya resmi Python, memakai gaya yang sama untuk keduanya. Pilih nama yang menyebut apa yang dikerjakan fungsinya, misalnya `cetak_kop`, `hitung_total`, atau `cari_meja`.',
      ),

      h2('2. Parameter dan nilai kembalian'),
      code(
        'python',
        `
        def subtotal(harga, jumlah):
            return harga * jumlah

        print(subtotal(18000, 3))
        total = subtotal(22000, 2) + subtotal(20000, 1)
        print(total)
        `,
        { filename: 'fn_param.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_param.py
        54000
        64000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fungsi `subtotal` punya dua parameter, `harga` dan `jumlah`. Saat `subtotal(18000, 3)` dipanggil, Python memasangkan argumen dengan parameter menurut urutannya, 18000 untuk `harga` dan 3 untuk `jumlah`, lalu menjalankan isinya. `return harga * jumlah` menghitung 54000 dan mengirimkannya kembali ke tempat pemanggilan, sehingga `print(subtotal(18000, 3))` sama dengan `print(54000)`.',
      ),
      p(
        'Baris berikutnya memperlihatkan kekuatan sebenarnya dari nilai kembalian. Hasil dua pemanggilan dijumlahkan seperti angka biasa, 44000 dan 20000 menjadi 64000. Pemanggilan fungsi yang mengembalikan nilai boleh diletakkan di mana pun sebuah nilai boleh diletakkan, di dalam hitungan, di dalam f-string, atau sebagai argumen fungsi lain.',
      ),

      h2('3. print bukan return'),
      code(
        'python',
        `
        def subtotal_cetak(harga, jumlah):
            print(harga * jumlah)

        hasil = subtotal_cetak(18000, 3)
        print(hasil)
        print(hasil + 2000)
        `,
        { filename: 'fn_print.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_print.py
        54000
        None
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/fn_print.py", line 6, in <module>
            print(hasil + 2000)
                  ~~~~~~^~~~~~
        TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fungsi ini terlihat bekerja, karena 54000 muncul di layar. Tetapi angka itu dicetak oleh `print` di dalam fungsi, lalu hilang. Fungsinya sendiri tidak punya `return`, sehingga mengembalikan `None`, dan `hasil` berisi `None`. Inilah penjelasan yang dijanjikan sub-bab 2.6. Tutorial resmi menyebut fungsi tanpa `return` tetap mengembalikan sebuah nilai, yaitu `None`. Akibatnya baru terasa di baris terakhir, saat `None` ditambah 2000 dan Python menolak.',
      ),
      p(
        'Bedakan keduanya dengan satu pertanyaan, untuk siapa hasilnya. `print` menampilkan sesuatu untuk dibaca manusia di layar, sedangkan `return` menyerahkan nilai kepada kode yang memanggil. Fungsi yang menghitung sesuatu sebaiknya memakai `return`, lalu pemanggilnya yang memutuskan apakah hasilnya dicetak, disimpan, atau dihitung lagi.',
      ),

      h2('4. return mengakhiri fungsi'),
      code(
        'python',
        `
        def persen_diskon(total, member):
            if not member:
                return 0
            if total >= 200000:
                return 15
            if total >= 100000:
                return 10
            if total >= 50000:
                return 5
            return 0

        print(persen_diskon(150000, True))
        print(persen_diskon(150000, False))
        print(persen_diskon(40000, True))
        `,
        { filename: 'fn_return_awal.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_return_awal.py
        10
        0
        0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Begitu `return` dijalankan, fungsi langsung selesai, dan baris sesudahnya di dalam fungsi tidak dijalankan lagi. Karena itu tingkat diskon dari sub-bab 3.1 bisa ditulis tanpa `elif`. Untuk pelanggan bukan member, `return 0` di baris kedua langsung mengakhiri fungsi, sehingga total tidak pernah diperiksa. Untuk total 150.000, pemeriksaan 200.000 gagal, lalu `return 10` mengakhiri fungsi sebelum pemeriksaan 50.000 sempat dijalankan. `return 0` di baris terakhir menangkap semua yang lolos dari pemeriksaan di atasnya.',
      ),
      code(
        'python',
        `
        def cari_meja(semua_meja, menu, minimal):
            for nomor, pesanan in semua_meja.items():
                print("Memeriksa meja", nomor)
                for nama, jumlah in pesanan:
                    if nama == menu and jumlah >= minimal:
                        return nomor
            return None

        semua_meja = {
            1: [("Kopi susu", 1), ("Latte", 1)],
            2: [("Latte", 3), ("Croissant", 2)],
            3: [("Latte", 4)],
        }
        print(cari_meja(semua_meja, "Latte", 3))
        print(cari_meja(semua_meja, "Croissant", 5))
        `,
        { filename: 'fn_cari.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_cari.py
        Memeriksa meja 1
        Memeriksa meja 2
        2
        Memeriksa meja 1
        Memeriksa meja 2
        Memeriksa meja 3
        None
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Sifat yang sama menjawab janji sub-bab 3.4, yaitu cara menghentikan dua perulangan bersarang sekaligus. `break` hanya keluar dari perulangan terdalam, sedangkan `return` keluar dari seluruh fungsi. Pada pencarian pertama, meja 2 memesan tiga Latte, `return nomor` dijalankan, dan meja 3 tidak pernah diperiksa. Buktinya, baris Memeriksa meja 3 tidak muncul. Pada pencarian kedua tidak ada meja yang cocok, kedua perulangan berjalan sampai habis, dan `return None` memberi tahu pemanggilnya bahwa tidak ada hasil.',
      ),

      h2('5. Docstring'),
      code(
        'python',
        `
        def format_rupiah(nilai):
            """Ubah angka menjadi teks rupiah dengan titik ribuan."""
            return f"Rp{nilai:,}".replace(",", ".")

        print(format_rupiah(56000))
        print(format_rupiah.__doc__)
        `,
        { filename: 'fn_doc.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_doc.py
        Rp56.000
        Ubah angka menjadi teks rupiah dengan titik ribuan.
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Teks dalam tiga tanda kutip di baris pertama isi fungsi adalah docstring. Ia tidak mengubah cara kerja fungsi, tetapi Python menyimpannya di atribut `__doc__`, sehingga bisa dibaca lagi seperti di baris terakhir. `help(format_rupiah)` di mode interaktif juga menampilkannya, dengan penampil halaman yang sama seperti `help(len)` di sub-bab 1.3. Tutorial resmi menganjurkan baris pertama docstring berupa ringkasan singkat tentang gunanya, dan menyebut menulis docstring sebagai kebiasaan yang baik.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis fungsi `kembalian` yang menerima uang dari pelanggan dan total belanja, lalu mengembalikan selisihnya. Panggil untuk pelanggan yang membayar 100.000 untuk belanja 58.000, lalu untuk pelanggan yang membayar pas 50.000. Tebak kedua keluarannya.',
      ),
      code(
        'python',
        `
        def kembalian(bayar, total):
            return bayar - total

        print(kembalian(100000, 58000))
        print(kembalian(50000, 50000))
        `,
        { filename: 'fn_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_coba.py
        42000
        0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Urutan argumen menentukan isinya. 100000 masuk ke `bayar` dan 58000 ke `total`, sehingga hasilnya 42000. Bila urutannya tertukar, `kembalian(58000, 100000)` menghasilkan angka negatif tanpa error apa pun. Sub-bab 5.2 memperlihatkan cara memanggil dengan nama parameter supaya kesalahan seperti itu sulit terjadi.',
      ),

      h2('Rangkuman'),
      ul(
        '`def nama(parameter):` mendefinisikan fungsi, dan isinya yang menjorok baru dijalankan saat fungsi dipanggil dengan kurung.',
        'Argumen dipasangkan dengan parameter menurut urutannya, dan `return` mengirim hasilnya kembali ke pemanggil.',
        '`print` menampilkan untuk manusia, `return` menyerahkan nilai untuk kode. Fungsi tanpa `return` mengembalikan `None`.',
        '`return` langsung mengakhiri fungsi, termasuk dari dalam perulangan bersarang.',
        'Docstring di baris pertama isi fungsi menjelaskan gunanya dan tersimpan di `__doc__`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Di sub-bab 2.4 Dimas mencatat satu batas yang diketahui pada struknya. Ia mengganti koma menjadi titik dengan `replace` pada seluruh baris, sehingga koma di nama menu ikut berubah. Bu Rina baru saja menambah menu Roti bakar, keju, dan bug itu kini benar-benar muncul. Dimas memindahkan pemformatan angka ke fungsi sendiri yang hanya menyentuh angkanya.',
      ),
      code(
        'python',
        `
        def format_rupiah(nilai):
            """Ubah angka menjadi teks dengan titik sebagai pemisah ribuan."""
            return f"{nilai:,}".replace(",", ".")

        def baris_struk(menu, jumlah, harga):
            """Satu baris struk selebar 28 karakter."""
            return f"{menu:<17}{jumlah:>3}{format_rupiah(jumlah * harga):>8}"

        print(baris_struk("Kopi susu", 2, 18000))
        print(baris_struk("Roti bakar, keju", 1, 16000))
        total = 2 * 18000 + 1 * 16000
        print(f"{'Total':<20}{format_rupiah(total):>8}")
        `,
        { filename: 'fn_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_studi.py
        Kopi susu          2  36.000
        Roti bakar, keju   1  16.000
        Total                 52.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`format_rupiah` hanya menerima angka, sehingga `replace` hanya pernah melihat teks angka seperti `36,000` dan tidak mungkin menyentuh nama menu. Koma di Roti bakar, keju tetap koma. `baris_struk` memakai `format_rupiah` di dalamnya, contoh fungsi yang memanggil fungsi lain. Kini aturan pemformatan angka hanya tertulis di satu tempat. Bila Bu Rina suatu hari ingin awalan Rp di setiap angka, Dimas cukup mengubah satu baris `return`.',
      ),
      p(
        'Dimas juga mencatat manfaat yang belum ia pakai. Fungsi kecil yang mengerjakan satu hal bisa diperiksa sendiri, terpisah dari program yang memakainya. Sub-bab 5.6 memanfaatkan sifat ini untuk menguji program kasir tanpa mengetik apa pun di keyboard.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        print(subtotal(18000, 3))

        def subtotal(harga, jumlah):
            return harga * jumlah
        `,
        { filename: 'fn_urutan.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_urutan.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/fn_urutan.py", line 1, in <module>
            print(subtotal(18000, 3))
                  ^^^^^^^^
        NameError: name 'subtotal' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Python menjalankan file dari atas ke bawah. Saat baris pertama dijalankan, `def subtotal` belum terbaca, sehingga nama `subtotal` belum ada. Kebiasaan yang umum adalah menaruh semua fungsi di bagian atas file dan kode yang memanggilnya di bagian bawah.',
      ),
      code(
        'python',
        `
        def subtotal(harga, jumlah):
            return harga * jumlah

        print(subtotal(18000))
        `,
        { filename: 'fn_kurang.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_kurang.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/fn_kurang.py", line 4, in <module>
            print(subtotal(18000))
                  ~~~~~~~~^^^^^^^
        TypeError: subtotal() missing 1 required positional argument: 'jumlah'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      code(
        'python',
        `
        def subtotal(harga, jumlah):
            return harga * jumlah

        print(subtotal(18000, 3, 2000))
        `,
        { filename: 'fn_lebih.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_lebih.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/fn_lebih.py", line 4, in <module>
            print(subtotal(18000, 3, 2000))
                  ~~~~~~~~^^^^^^^^^^^^^^^^
        TypeError: subtotal() takes 2 positional arguments but 3 were given
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Jumlah argumen harus sama dengan jumlah parameter. Kedua pesan menyebut nama fungsinya dan apa yang salah, dan yang pertama bahkan menyebut parameter yang tidak mendapat nilai, yaitu `jumlah`. Bandingkan pemanggilannya dengan baris `def` untuk melihat berapa argumen yang diminta.',
      ),
      code(
        'python',
        `
        def format_rupiah(nilai):
            return f"Rp{nilai:,}".replace(",", ".")

        bayar = input("Uang dari pelanggan: ")
        print(format_rupiah(bayar))
        `,
        { filename: 'fn_dua_frame.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_dua_frame.py
        Uang dari pelanggan: 100000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/fn_dua_frame.py", line 5, in <module>
            print(format_rupiah(bayar))
                  ~~~~~~~~~~~~~^^^^^^^
          File "/home/dimas/belajar-python/fn_dua_frame.py", line 2, in format_rupiah
            return f"Rp{nilai:,}".replace(",", ".")
                       ^^^^^^^^^
        ValueError: Cannot specify ',' with 's'.
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Inilah traceback bertingkat yang dijanjikan sub-bab 1.5. Ada dua pasang baris `File`. Yang pertama, `in <module>`, menunjuk baris 5 di tingkat teratas file, tempat fungsi dipanggil. Yang kedua, `in format_rupiah`, menunjuk baris 2 di dalam fungsi, tempat error benar-benar terjadi. Urutannya dari pemanggil paling luar sampai tempat kejadian, sehingga baris terakhir tetap yang paling penting.',
      ),
      p(
        'Pesannya berarti format koma tidak bisa dipakai pada teks, yang dalam bahasa format ditandai huruf s. `input` selalu mengembalikan teks, seperti di sub-bab 2.6, sehingga `nilai` berisi teks 100000, bukan angka. Kesalahannya tidak berada di dalam fungsi, melainkan di baris 4 yang lupa mengubah teks itu dengan `int`. Traceback menunjuk tempat error terjadi, tetapi penyebabnya bisa berada di tingkat pemanggil.',
      ),
      code(
        'python',
        `
        def format_rupiah(nilai):
            return f"Rp{nilai:,}".replace(",", ".")

        print(format_rupiah)
        `,
        { filename: 'fn_tanpa_kurung.py' },
      ),
      code(
        'text',
        `
        $ python3 fn_tanpa_kurung.py
        <function format_rupiah at 0x71608aaff480>
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini bukan error, tetapi gejala yang sering membingungkan. Tanpa kurung, fungsinya tidak dipanggil, dan `print` menampilkan fungsi itu sendiri. Angka heksadesimal setelah kata at berbeda di setiap run. Bila kamu melihat `<function ...>` di tempat yang seharusnya berisi hasil, periksa kurung pemanggilannya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`NameError: name 'subtotal' is not defined`",
            'Fungsi dipanggil sebelum `def`-nya terbaca',
            'Pindahkan `def` ke atas',
          ],
          [
            "`TypeError: subtotal() missing 1 required positional argument: 'jumlah'`",
            'Argumen kurang',
            'Kirim satu argumen untuk setiap parameter',
          ],
          [
            '`TypeError: subtotal() takes 2 positional arguments but 3 were given`',
            'Argumen berlebih',
            'Cocokkan dengan parameter di baris `def`',
          ],
          [
            "`ValueError: Cannot specify ',' with 's'.`",
            'Teks dari `input` dikirim ke fungsi yang butuh angka',
            'Ubah dengan `int` sebelum memanggil',
          ],
          [
            "`TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`",
            'Fungsi memakai `print`, bukan `return`',
            'Ganti `print` di dalam fungsi dengan `return`',
          ],
          [
            '`<function format_rupiah at 0x...>` tercetak',
            'Kurung pemanggilan terlupa',
            'Tulis `format_rupiah(56000)`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `print` di dalam fungsi yang seharusnya menghitung',
            'Hasilnya terlihat di layar',
            'Hasil tidak bisa dipakai lagi, dan pemanggilnya menerima `None`',
          ],
          [
            'Memanggil fungsi tanpa kurung',
            'Namanya sudah ditulis',
            'Fungsinya tidak dijalankan sama sekali',
          ],
          [
            'Menulis `def` di bawah baris yang memanggilnya',
            'Semua barisnya ada di file yang sama',
            'Python membaca dari atas, dan nama fungsinya belum ada saat dipanggil',
          ],
          [
            'Menulis baris sesudah `return` di dalam fungsi yang sama',
            'Baris itu masih menjorok di dalam fungsi',
            'Baris itu tidak pernah dijalankan, karena `return` sudah mengakhiri fungsinya',
          ],
        ],
      ),
      p(
        'Baris pertama tabel paling sering lolos tanpa disadari, karena programnya terlihat bekerja selama hasilnya hanya dicetak. Masalahnya baru muncul saat hasil itu dipakai untuk hal lain, dan pesan error-nya menyebut `NoneType` di baris yang jauh dari fungsinya. Sama seperti `.sort()` di sub-bab 4.1, bila kamu melihat `NoneType` di sebuah error, salah satu tersangka pertama adalah fungsi yang lupa menulis `return`.',
      ),
      callout(
        'tip',
        'Satu fungsi, satu tugas',
        'Bila nama fungsimu butuh kata dan, misalnya `hitung_dan_cetak_struk`, pertimbangkan memecahnya menjadi dua. Fungsi yang menghitung mengembalikan nilai, dan fungsi yang mencetak memanggilnya. Pembagian ini membuat fungsi penghitung bisa dipakai ulang dan diperiksa tanpa melihat layar.',
      ),

      references(
        {
          label: 'Defining Functions',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#defining-functions',
          source: 'Python',
          note: 'def, return, None, dan nama lain untuk fungsi yang sama',
        },
        {
          label: 'Documentation Strings',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#documentation-strings',
          source: 'Python',
        },
        {
          label: 'Function definitions',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#function-definitions',
          source: 'Python',
        },
        {
          label: 'What is the difference between arguments and parameters?',
          href: 'https://docs.python.org/3.14/faq/programming.html#what-is-the-difference-between-arguments-and-parameters',
          source: 'Python',
        },
        {
          label: 'PEP 8 – Style Guide for Python Code',
          href: 'https://peps.python.org/pep-0008/#function-and-variable-names',
          source: 'Python',
          note: 'Nama fungsi huruf kecil dengan garis bawah, sama dengan nama variabel',
        },
      ),
    ],
  ),
  written(
    'parameter-dan-argumen',
    'Parameter dan Argumen',
    13,
    'Memanggil dengan keyword argument, memberi nilai default, menghindari jebakan default yang mutable, menerima argumen sebanyak apa pun dengan args dan kwargs, membatasi cara pemanggilan, serta membongkar tuple dan dict menjadi argumen.',
    [
      p(
        'Fungsi `kembalian(bayar, total)` di sub-bab 5.1 menyimpan jebakan kecil. Bila kasir menulis `kembalian(58000, 100000)`, urutannya tertukar, dan hasilnya negatif tanpa error apa pun. Masalah lain muncul di fungsi diskon. Hampir semua transaksi tidak memakai diskon, tetapi Dimas tetap harus menulis angka 0 setiap kali memanggilnya.',
      ),
      p(
        'Python punya beberapa cara untuk membuat pemanggilan fungsi lebih jelas dan lebih aman. Argumen bisa dikirim dengan menyebut nama parameternya, parameter bisa punya nilai default, dan fungsi bisa menerima argumen sebanyak apa pun. Sub-bab ini membahas semuanya, termasuk satu jebakan nilai default yang terkenal karena hasilnya terlihat seperti sihir.',
      ),

      terms(
        {
          term: 'positional argument',
          meaning:
            'Argumen yang dipasangkan dengan parameter menurut posisinya. Di `subtotal(18000, 3)`, 18000 masuk ke parameter pertama karena ditulis pertama.',
        },
        {
          term: 'keyword argument',
          meaning:
            'Argumen yang dikirim dengan menyebut nama parameternya, misalnya `subtotal(jumlah=3, harga=18000)`. Urutannya bebas, karena Python memasangkannya menurut nama.',
        },
        {
          term: 'default value (nilai default)',
          meaning:
            'Nilai yang dipakai parameter bila pemanggil tidak mengirim argumen untuknya, ditulis di baris `def` seperti `persen=0`. Tutorial resmi memberi peringatan penting bahwa nilai default dihitung hanya sekali.',
        },
        {
          term: '`*args`',
          meaning:
            'Parameter berbintang satu yang mengumpulkan semua positional argument sisa ke dalam satu tuple. Nama args hanya kebiasaan, dan `*hargas` sama sahnya.',
        },
        {
          term: '`**kwargs`',
          meaning:
            'Parameter berbintang dua yang mengumpulkan semua keyword argument sisa ke dalam satu dict. Nama kwargs juga hanya kebiasaan, misalnya `**keterangan`.',
        },
        {
          term: 'keyword-only dan positional-only',
          meaning:
            'Parameter sesudah tanda `*` di baris `def` hanya boleh diisi dengan menyebut namanya. Parameter sebelum tanda `/` hanya boleh diisi menurut posisi. Keduanya membatasi cara fungsi dipanggil.',
        },
      ),

      h2('1. Positional dan keyword argument'),
      code(
        'python',
        `
        def subtotal(harga, jumlah):
            return harga * jumlah

        print(subtotal(18000, 3))
        print(subtotal(jumlah=3, harga=18000))
        print(subtotal(18000, jumlah=3))
        `,
        { filename: 'pa_keyword.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_keyword.py
        54000
        54000
        54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ketiga pemanggilan menghasilkan angka yang sama dengan cara berbeda. Yang pertama memakai posisi. Yang kedua menyebut nama setiap parameter, sehingga urutannya boleh dibalik. Yang ketiga mencampur keduanya, posisi untuk harga dan nama untuk jumlah. Tutorial resmi memberi satu aturan untuk pencampuran ini, yaitu keyword argument harus ditulis sesudah positional argument. Bagian error memperlihatkan pesannya bila aturan ini dilanggar.',
      ),
      p(
        'Keyword argument paling berguna saat arti sebuah angka tidak jelas dari posisinya. `kembalian(bayar=100000, total=58000)` memang lebih panjang, tetapi tidak mungkin tertukar, dan pembaca berikutnya langsung tahu angka mana yang merupakan uang pelanggan.',
      ),

      h2('2. Nilai default'),
      code(
        'python',
        `
        def total_bayar(total, persen=0):
            return total - total * persen // 100

        print(total_bayar(150000))
        print(total_bayar(150000, 10))
        print(total_bayar(150000, persen=15))
        `,
        { filename: 'pa_default.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_default.py
        150000
        135000
        127500
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`persen=0` di baris `def` berarti parameter `persen` boleh tidak diisi. Pemanggilan pertama hanya mengirim total, sehingga `persen` memakai nilai default 0 dan totalnya tidak berubah. Pemanggilan kedua dan ketiga mengirim persen, dengan posisi dan dengan nama, sehingga nilai default tidak dipakai. Parameter dengan default harus ditulis sesudah parameter tanpa default, dan bagian error memperlihatkan akibatnya bila urutan ini dibalik.',
      ),

      h2('3. Jebakan default yang mutable'),
      code(
        'python',
        `
        def tambah_pesanan(menu, pesanan=[]):
            pesanan.append(menu)
            return pesanan

        print(tambah_pesanan("Latte"))
        print(tambah_pesanan("Croissant"))
        `,
        { filename: 'pa_mutable.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_mutable.py
        ['Latte']
        ['Latte', 'Croissant']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pemanggilan kedua tidak mengirim list, sehingga Dimas berharap mendapat list baru berisi Croissant saja. Ternyata Latte dari pemanggilan pertama ikut muncul. Tutorial resmi menyebutnya sebagai peringatan penting, nilai default dihitung hanya sekali, yaitu saat `def` dijalankan. List kosong di baris `def` dibuat satu kali, lalu dipakai bersama oleh setiap pemanggilan yang tidak mengirim list. `append` mengubah list bersama itu, persis seperti dua nama untuk satu list di sub-bab 4.6.',
      ),
      code(
        'python',
        `
        def tambah_pesanan(menu, pesanan=None):
            if pesanan is None:
                pesanan = []
            pesanan.append(menu)
            return pesanan

        print(tambah_pesanan("Latte"))
        print(tambah_pesanan("Croissant"))
        `,
        { filename: 'pa_mutable_fix.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_mutable_fix.py
        ['Latte']
        ['Croissant']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perbaikannya adalah pola yang juga dipakai tutorial resmi. Default diganti `None`, lalu list baru dibuat di dalam isi fungsi. Isi fungsi dijalankan ulang di setiap pemanggilan, sehingga setiap pemanggilan tanpa list mendapat list kosongnya sendiri. Pemeriksaan dengan `is None` adalah cara memeriksa `None` yang dibahas di sub-bab 2.5.',
      ),

      h2('4. Argumen sebanyak apa pun'),
      code(
        'python',
        `
        def total_semua(*hargas):
            print(hargas)
            return sum(hargas)

        print(total_semua(18000, 22000, 20000))
        print(total_semua())
        `,
        { filename: 'pa_args.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_args.py
        (18000, 22000, 20000)
        60000
        ()
        0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bintang di depan `hargas` membuat parameter itu mengumpulkan semua positional argument ke dalam satu tuple, berapa pun jumlahnya. Baris `print(hargas)` di dalam fungsi membuktikannya. Tiga harga menjadi tuple berisi tiga angka, dan tanpa argumen menjadi tuple kosong. Karena isinya tuple, semua yang kamu pelajari di sub-bab 4.2 berlaku, termasuk memberikannya langsung ke `sum`. Fungsi bawaan `print` didefinisikan dengan cara yang sama, `print(*objects, ...)`, sehingga bisa menerima berapa pun nilai untuk dicetak.',
      ),
      code(
        'python',
        `
        def catat(menu, **keterangan):
            print(menu, keterangan)

        catat("Latte", gula="sedikit", es=True)
        catat("Croissant")
        `,
        { filename: 'pa_kwargs.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_kwargs.py
        Latte {'gula': 'sedikit', 'es': True}
        Croissant {}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua bintang mengumpulkan keyword argument yang tidak punya parameter sendiri ke dalam dict. Nama argumennya menjadi kunci, dan nilainya menjadi nilai. Pola ini berguna untuk catatan tambahan yang jenisnya tidak bisa ditebak sebelumnya, seperti permintaan gula dan es. Tanpa keterangan, dict-nya kosong.',
      ),

      h2('5. Membatasi cara pemanggilan'),
      code(
        'python',
        `
        def bayar(total, *, member=False):
            return total * 90 // 100 if member else total

        print(bayar(100000, member=True))
        print(bayar(100000, True))
        `,
        { filename: 'pa_kwonly.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_kwonly.py
        90000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/pa_kwonly.py", line 5, in <module>
            print(bayar(100000, True))
                  ~~~~~^^^^^^^^^^^^^^
        TypeError: bayar() takes 1 positional argument but 2 were given
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bintang yang berdiri sendiri di baris `def` adalah pembatas. Parameter sesudahnya, `member`, hanya bisa diisi dengan menyebut namanya. Alasannya terlihat di pemanggilan kedua. `bayar(100000, True)` sulit dibaca, karena True tidak menjelaskan apa pun, dan Python menolaknya dengan pesan bahwa fungsi ini hanya menerima satu positional argument. Tutorial resmi menganjurkan keyword-only untuk parameter yang namanya punya arti. Parameter berisi True atau False cocok sekali dibuat keyword-only, karena nilainya tidak bercerita apa pun tanpa nama. Baris `return` memakai conditional expression dari sub-bab 3.1.',
      ),
      code(
        'python',
        `
        def format_rupiah(nilai, /):
            return f"Rp{nilai:,}".replace(",", ".")

        print(format_rupiah(56000))
        print(format_rupiah(nilai=56000))
        `,
        { filename: 'pa_posonly.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_posonly.py
        Rp56.000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/pa_posonly.py", line 5, in <module>
            print(format_rupiah(nilai=56000))
                  ~~~~~~~~~~~~~^^^^^^^^^^^^^
        TypeError: format_rupiah() got some positional-only arguments passed as keyword arguments: 'nilai'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Garis miring bekerja sebaliknya. Parameter sebelum tanda itu hanya bisa diisi menurut posisi. Tutorial resmi menyarankannya untuk parameter yang namanya tidak punya arti bagi pemanggil, sehingga nama itu boleh diganti kelak tanpa merusak kode yang memanggil. Kamu akan lebih sering bertemu tanda ini saat membaca dokumentasi daripada menulisnya sendiri. Halaman Built-in Functions memakainya di banyak fungsi, misalnya `isinstance(object, classinfo, /)`.',
      ),

      h2('6. Membongkar tuple dan dict menjadi argumen'),
      code(
        'python',
        `
        def subtotal(harga, jumlah):
            return harga * jumlah

        pesanan = (18000, 3)
        print(subtotal(*pesanan))
        opsi = {"harga": 22000, "jumlah": 2}
        print(subtotal(**opsi))
        `,
        { filename: 'pa_unpack.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_unpack.py
        54000
        44000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bintang juga bekerja ke arah sebaliknya, di tempat pemanggilan. `*pesanan` membongkar tuple menjadi dua positional argument, sehingga sama dengan `subtotal(18000, 3)`. `**opsi` membongkar dict menjadi keyword argument, sehingga sama dengan `subtotal(harga=22000, jumlah=2)`. Kunci dict-nya harus sama persis dengan nama parameter. Tutorial resmi membahasnya di bagian Unpacking Argument Lists.',
      ),

      h2('Coba sendiri'),
      p(
        'Fungsi `harga_paket` di bawah menjumlahkan harga berapa pun banyaknya, lalu mengurangi potongan. Tebak ketiga keluarannya, terutama baris terakhir yang mengirim 3000 tanpa nama.',
      ),
      code(
        'python',
        `
        def harga_paket(*hargas, potongan=0):
            return sum(hargas) - potongan

        print(harga_paket(18000, 20000))
        print(harga_paket(18000, 20000, potongan=3000))
        print(harga_paket(18000, 20000, 3000))
        `,
        { filename: 'pa_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_coba.py
        38000
        35000
        41000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Glosarium resmi menjelaskan bahwa parameter sesudah `*hargas` otomatis keyword-only, karena semua positional argument sudah ditampung `hargas`. Karena itu baris terakhir tidak menghasilkan error, melainkan 41000. Angka 3000 dianggap harga ketiga, bukan potongan, dan potongannya tetap 0. Inilah alasan potongan harus dikirim dengan nama.',
      ),

      h2('Rangkuman'),
      ul(
        'Positional argument dipasangkan menurut posisi, keyword argument menurut nama, dan keyword argument selalu ditulis sesudah positional argument.',
        'Parameter dengan nilai default boleh tidak diisi, dan harus ditulis sesudah parameter tanpa default.',
        'Nilai default dihitung sekali saat `def` dijalankan. Untuk list atau dict, pakai default `None` lalu buat wadah baru di dalam fungsi.',
        '`*args` mengumpulkan positional argument sisa menjadi tuple, dan `**kwargs` mengumpulkan keyword argument sisa menjadi dict.',
        'Tanda `*` di baris `def` membuat parameter sesudahnya keyword-only, tanda `/` membuat parameter sebelumnya positional-only, dan bintang di tempat pemanggilan membongkar tuple serta dict.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Di sub-bab 4.6 Dimas menyiapkan dict cetakan untuk catatan harian setiap cabang, dan pesanan Bogor bocor ke Bandung karena `copy()` hanya membuat shallow copy. Kini ia mengganti cetakan itu dengan fungsi. Percobaan pertamanya memakai parameter default, supaya pemanggil boleh mengirim list pesanan sendiri bila mau.',
      ),
      code(
        'python',
        `
        def buat_catatan(cabang, pesanan=[]):
            return {"cabang": cabang, "pesanan": pesanan}

        bogor = buat_catatan("Bogor")
        bogor["pesanan"].append("Latte")
        bandung = buat_catatan("Bandung")
        print(bandung)
        `,
        { filename: 'pa_catatan_bug.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_catatan_bug.py
        {'cabang': 'Bandung', 'pesanan': ['Latte']}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bug yang sama muncul lagi lewat jalan lain. Dict luarnya memang baru di setiap pemanggilan, tetapi list di baris `def` dibuat sekali dan dipakai kedua catatan. Dimas lalu menyadari bahwa ia tidak butuh parameter itu sama sekali, karena setiap catatan harus mulai kosong.',
      ),
      code(
        'python',
        `
        def buat_catatan(cabang):
            """Catatan harian baru untuk satu cabang, dengan list pesanan miliknya sendiri."""
            return {"cabang": cabang, "pesanan": []}

        bogor = buat_catatan("Bogor")
        bogor["pesanan"].append("Latte")
        bandung = buat_catatan("Bandung")
        print(bogor)
        print(bandung)
        print(bogor["pesanan"] is bandung["pesanan"])
        `,
        { filename: 'pa_catatan.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_catatan.py
        {'cabang': 'Bogor', 'pesanan': ['Latte']}
        {'cabang': 'Bandung', 'pesanan': []}
        False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kini list kosong berada di dalam isi fungsi, dan isi fungsi dijalankan ulang di setiap pemanggilan. Setiap catatan mendapat list barunya sendiri, dan `is` membuktikan kedua list itu objek yang berbeda. Inilah cara yang dijanjikan sub-bab 4.6. Tidak ada cetakan bersama yang bisa tercemar, karena memang tidak ada cetakan, hanya fungsi yang membuat dict baru setiap kali dipanggil. Dimas juga tidak membutuhkan `import copy` lagi.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        def subtotal(harga, jumlah):
            return harga * jumlah

        print(subtotal(18000, jumlh=3))
        `,
        { filename: 'pa_salah_ketik.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_salah_ketik.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/pa_salah_ketik.py", line 4, in <module>
            print(subtotal(18000, jumlh=3))
                  ~~~~~~~~^^^^^^^^^^^^^^^^
        TypeError: subtotal() got an unexpected keyword argument 'jumlh'. Did you mean 'jumlah'?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Nama keyword argument harus sama persis dengan nama parameter. Sejak Python 3.13, pesan ini juga menebak nama yang dimaksud, sehingga perbaikannya tinggal mengikuti saran di akhir pesan.',
      ),
      code(
        'text',
        `
        def subtotal(harga, jumlah):
            return harga * jumlah

        print(subtotal(harga=18000, 3))
        `,
        { filename: 'pa_urutan_arg.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_urutan_arg.py
          File "/home/dimas/belajar-python/pa_urutan_arg.py", line 4
            print(subtotal(harga=18000, 3))
                                         ^
        SyntaxError: positional argument follows keyword argument
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Aturan dari bagian 1 dilanggar. Sesudah keyword argument `harga=18000`, Python tidak bisa tahu parameter mana yang dimaksud angka 3. Ini `SyntaxError`, sehingga tidak ada satu baris pun yang dijalankan, sama seperti kesalahan sintaks di sub-bab 1.5.',
      ),
      code(
        'text',
        `
        def total_bayar(persen=0, total):
            return total - total * persen // 100
        `,
        { filename: 'pa_urutan_param.py' },
      ),
      code(
        'text',
        `
        $ python3 pa_urutan_param.py
          File "/home/dimas/belajar-python/pa_urutan_param.py", line 1
            def total_bayar(persen=0, total):
                                      ^^^^^
        SyntaxError: parameter without a default follows parameter with a default
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kesalahan serupa terjadi di baris `def`. Bila `persen` punya default dan `total` tidak, pemanggilan `total_bayar(150000)` tidak jelas mengisi yang mana. Pindahkan parameter tanpa default ke depan.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: subtotal() got an unexpected keyword argument 'jumlh'`",
            'Nama keyword argument salah ketik',
            'Ikuti saran Did you mean',
          ],
          [
            '`SyntaxError: positional argument follows keyword argument`',
            'Positional argument ditulis sesudah keyword argument',
            'Tulis semua positional argument lebih dulu',
          ],
          [
            '`SyntaxError: parameter without a default follows parameter with a default`',
            'Parameter tanpa default ditulis sesudah yang punya default',
            'Pindahkan parameter tanpa default ke depan',
          ],
          [
            '`TypeError: bayar() takes 1 positional argument but 2 were given`',
            'Parameter keyword-only diisi menurut posisi',
            'Sebut namanya, misalnya `member=True`',
          ],
          [
            '`TypeError: format_rupiah() got some positional-only arguments passed as keyword arguments`',
            'Parameter positional-only diisi dengan nama',
            'Kirim menurut posisi saja',
          ],
          [
            'Isi list dari pemanggilan sebelumnya ikut muncul',
            'Default list atau dict dipakai bersama',
            'Pakai default `None`, lalu buat wadah baru di dalam fungsi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi default list atau dict kosong pada parameter',
            'Default terasa seperti dibuat baru setiap kali',
            'Default dibuat sekali dan dipakai bersama oleh semua pemanggilan',
          ],
          [
            'Mengirim True atau False tanpa nama',
            'Python menerimanya',
            'Pembaca tidak tahu arti True itu tanpa membuka baris `def`',
          ],
          [
            'Memakai `*args` di semua fungsi supaya fleksibel',
            'Fungsinya bisa menerima apa saja',
            'Kesalahan jumlah argumen tidak lagi ditolak, dan pemanggil tidak tahu apa yang harus dikirim',
          ],
          [
            'Mengira parameter sesudah `*args` bisa diisi menurut posisi',
            'Parameter itu ditulis di urutan berikutnya',
            'Semua positional argument masuk ke `args`, dan parameter itu hanya bisa diisi dengan nama',
          ],
        ],
      ),
      p(
        'Baris pertama tabel terkenal karena sering lolos dari pemeriksaan. Bila setiap percobaan hanya memanggil fungsinya sekali, hasilnya selalu benar. Bug baru terlihat pada pemanggilan kedua tanpa argumen itu, yang di program sungguhan bisa terjadi berjam-jam kemudian. FAQ resmi Python membahas kasus ini di pertanyaan Why are default values shared between objects, dan menyebut nilai default dibuat tepat sekali, saat fungsi didefinisikan.',
      ),
      callout(
        'warning',
        'Default hanya untuk nilai yang immutable',
        'Angka, teks, True, False, tuple, dan `None` aman dijadikan default karena tidak bisa diubah. List, dict, dan set tidak aman. Bila sebuah parameter butuh wadah kosong sebagai default, tulis `None` di baris `def` lalu buat wadahnya di dalam fungsi.',
      ),

      references(
        {
          label: 'More on Defining Functions',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#more-on-defining-functions',
          source: 'Python',
          note: 'Default, keyword argument, special parameters, args, kwargs, dan unpacking',
        },
        {
          label: 'Default Argument Values',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#default-argument-values',
          source: 'Python',
          note: 'Peringatan bahwa nilai default dihitung hanya sekali',
        },
        {
          label: 'Special parameters',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#special-parameters',
          source: 'Python',
          note: 'Tanda garis miring dan bintang di baris def',
        },
        {
          label: 'Glossary: parameter',
          href: 'https://docs.python.org/3.14/glossary.html#term-parameter',
          source: 'Python',
          note: 'Lima jenis parameter',
        },
        {
          label: 'Why are default values shared between objects?',
          href: 'https://docs.python.org/3.14/faq/programming.html#why-are-default-values-shared-between-objects',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'scope',
    'Scope',
    12,
    'Memahami variabel lokal dan global, urutan Python mencari sebuah nama, kenapa mengubah variabel global dari dalam fungsi memicu UnboundLocalError, kapan memakai global dan nonlocal, dan kenapa parameter dengan return biasanya pilihan yang lebih baik.',
    [
      p(
        'Dimas ingin menghitung total penjualan sepanjang hari. Ia membuat variabel `total = 0` di bagian atas file dan fungsi `tambah(harga)` yang menambahkan setiap harga ke total itu. Programnya langsung berhenti di transaksi pertama dengan `UnboundLocalError`, padahal `total` jelas sudah dibuat beberapa baris di atasnya.',
      ),
      p(
        'Error itu bukan kesalahan Python. Ia muncul karena setiap fungsi punya ruang nama sendiri, dan Python punya aturan tegas tentang nama mana yang terlihat dari mana. Aturan itu disebut scope. Sub-bab ini membahasnya dari contoh paling sederhana sampai error yang menimpa Dimas, lalu dua cara memperbaikinya.',
      ),

      terms(
        {
          term: 'scope',
          meaning:
            'Bagian program tempat sebuah nama bisa dipakai langsung. Nama yang dibuat di dalam fungsi hanya berlaku di dalam fungsi itu, sedangkan nama yang dibuat di tingkat teratas file berlaku di seluruh file.',
        },
        {
          term: 'local variable (variabel lokal)',
          meaning:
            'Variabel yang dibuat di dalam fungsi, termasuk parameternya. Ia dibuat baru setiap kali fungsi dipanggil dan tidak bisa dipakai dari luar fungsinya.',
        },
        {
          term: 'global variable (variabel global)',
          meaning:
            'Variabel yang dibuat di tingkat teratas file, di luar semua fungsi, seperti `total = 0` milik Dimas. Ia bisa dibaca dari dalam fungsi mana pun di file itu.',
        },
        {
          term: 'enclosing (melingkupi)',
          meaning:
            'Sebutan untuk fungsi luar bila sebuah fungsi didefinisikan di dalam fungsi lain. Fungsi dalam bisa membaca variabel milik fungsi yang melingkupinya.',
        },
        {
          term: '`global` dan `nonlocal`',
          meaning:
            'Dua pernyataan yang memberi tahu Python bahwa sebuah nama di dalam fungsi merujuk ke variabel di luar fungsi itu. `global` untuk variabel tingkat file, dan `nonlocal` untuk variabel milik fungsi yang melingkupi.',
        },
        {
          term: 'shadowing',
          meaning:
            'Keadaan ketika nama lokal sama dengan nama di luar, sehingga nama luar tertutup dan tidak terlihat dari dalam fungsi. Nama luarnya sendiri tidak berubah.',
        },
      ),

      h2('1. Nama di dalam fungsi tinggal di dalam fungsi'),
      code(
        'python',
        `
        def hitung():
            subtotal = 18000 * 3
            return subtotal

        print(hitung())
        print(subtotal)
        `,
        { filename: 'sc_lokal.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_lokal.py
        54000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/sc_lokal.py", line 6, in <module>
            print(subtotal)
                  ^^^^^^^^
        NameError: name 'subtotal' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`subtotal` dibuat di dalam `hitung`, sehingga ia variabel lokal milik fungsi itu. Di luar fungsi, nama itu tidak ada, dan baris terakhir yang mencarinya di tingkat file gagal. Yang keluar dari fungsi hanya nilainya, lewat `return`. Tutorial resmi menjelaskan bahwa setiap pemanggilan fungsi membuat tabel nama baru untuk variabel lokalnya. Karena itu dua fungsi boleh memakai nama yang sama tanpa saling mengganggu.',
      ),

      h2('2. Urutan pencarian nama'),
      code(
        'python',
        `
        pesan = "global"

        def luar():
            pesan = "enclosing"
            def dalam():
                pesan = "local"
                print("dalam:", pesan)
            dalam()
            print("luar:", pesan)

        luar()
        print("modul:", pesan)
        `,
        { filename: 'sc_legb.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_legb.py
        dalam: local
        luar: enclosing
        modul: global
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ada tiga variabel bernama `pesan`, masing-masing di tempat berbeda. Fungsi `dalam` didefinisikan di dalam `luar`, dan setiap `print` menemukan `pesan` yang paling dekat dengannya. Tutorial resmi menjelaskan urutan pencariannya. Pertama nama lokal di scope terdalam, lalu nama milik fungsi yang melingkupi, lalu nama global milik modul, dan terakhir nama bawaan seperti `print` dan `len`. Untuk mengingatnya, pakai singkatan LEGB dari Local, Enclosing, Global, dan Built-in. Singkatan ini tidak dipakai dokumentasi resmi, hanya alat bantu ingat.',
      ),
      p(
        'Perhatikan juga bahwa `pesan = "local"` di dalam `dalam` tidak mengubah `pesan` milik `luar`. Assignment di dalam fungsi selalu membuat atau mengubah nama lokal, kecuali Python diberi tahu sebaliknya. Aturan inilah sumber error Dimas.',
      ),

      h2('3. Membaca boleh, mengubah memicu UnboundLocalError'),
      code(
        'python',
        `
        PERSEN_LAYANAN = 10

        def harga_layanan(harga):
            return harga + harga * PERSEN_LAYANAN // 100

        print(harga_layanan(18000))
        `,
        { filename: 'sc_baca.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_baca.py
        19800
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fungsi boleh membaca variabel global. `PERSEN_LAYANAN` tidak ditemukan di scope lokal `harga_layanan`, sehingga Python mencarinya di tingkat file dan menemukannya. Pola ini wajar untuk konstanta, yaitu nilai berhuruf besar yang tidak diubah selama program berjalan, seperti di sub-bab 2.1.',
      ),
      code(
        'python',
        `
        total = 0

        def tambah(harga):
            total = total + harga

        tambah(18000)
        `,
        { filename: 'sc_unbound.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_unbound.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/sc_unbound.py", line 6, in <module>
            tambah(18000)
            ~~~~~~^^^^^^^
          File "/home/dimas/belajar-python/sc_unbound.py", line 4, in tambah
            total = total + harga
                    ^^^^^
        UnboundLocalError: cannot access local variable 'total' where it is not associated with a value
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Inilah error Dimas. Baris `total = total + harga` berisi assignment ke `total`, sehingga Python menganggap `total` variabel lokal di seluruh fungsi `tambah`, bahkan sebelum baris itu dijalankan. Saat ruas kanan mencoba membaca `total` lokal itu, ia belum punya nilai. FAQ resmi merumuskan aturannya. Variabel yang hanya dibaca di dalam fungsi dianggap global, sedangkan variabel yang diberi nilai di mana pun di dalam isi fungsi dianggap lokal, kecuali dinyatakan global.',
      ),
      p(
        'Traceback-nya juga bertingkat seperti di sub-bab 5.1. Baris 6 di `<module>` memanggil `tambah`, dan baris 4 di dalam `tambah` adalah tempat error terjadi.',
      ),

      h2('4. global, dan kenapa return lebih baik'),
      code(
        'python',
        `
        total = 0

        def tambah(harga):
            global total
            total = total + harga

        tambah(18000)
        tambah(22000)
        print(total)
        `,
        { filename: 'sc_global.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_global.py
        40000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`global total` memberi tahu Python bahwa `total` di dalam fungsi ini adalah `total` milik tingkat file, dan programnya kini bekerja. Tetapi fungsi `tambah` sekarang punya efek yang tidak terlihat dari pemanggilannya. Baris `tambah(18000)` tidak memperlihatkan bahwa ia mengubah variabel lain, sehingga pembaca harus membuka isi fungsinya untuk tahu.',
      ),
      code(
        'python',
        `
        def tambah(total, harga):
            return total + harga

        total = 0
        total = tambah(total, 18000)
        total = tambah(total, 22000)
        print(total)
        `,
        { filename: 'sc_return.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_return.py
        40000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Versi ini memberi hasil yang sama tanpa `global`. Semua yang dibutuhkan fungsi masuk lewat parameter, dan hasilnya keluar lewat `return`. Setiap baris pemanggilan memperlihatkan dengan jelas bahwa `total` berubah. Fungsi seperti ini juga mudah diperiksa, karena hasilnya hanya bergantung pada argumennya. Pakai `global` hanya bila tidak ada jalan lain, dan pilih bentuk dengan `return` setiap kali bisa.',
      ),

      h2('5. nonlocal untuk fungsi di dalam fungsi'),
      code(
        'python',
        `
        def buat_penghitung():
            jumlah = 0
            def tambah():
                nonlocal jumlah
                jumlah += 1
                return jumlah
            return tambah

        hitung_gelas = buat_penghitung()
        print(hitung_gelas())
        print(hitung_gelas())
        print(hitung_gelas())
        `,
        { filename: 'sc_nonlocal.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_nonlocal.py
        1
        2
        3
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`nonlocal` bekerja seperti `global`, tetapi untuk variabel milik fungsi yang melingkupi. `buat_penghitung` mengembalikan fungsi `tambah` yang dibuat di dalamnya, dan nama `hitung_gelas` kini menunjuk fungsi itu. Setiap kali `hitung_gelas()` dipanggil, `jumlah` milik `buat_penghitung` bertambah satu, dan nilainya bertahan di antara pemanggilan meski `buat_penghitung` sudah lama selesai. Fungsi yang mengembalikan fungsi memang terlihat aneh sekarang, dan sub-bab 5.4 membahasnya tuntas.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak kedua baris keluaran program ini sebelum menjalankannya. Perhatikan bahwa ada dua variabel bernama `diskon`.',
      ),
      code(
        'python',
        `
        diskon = 5

        def hitung(total):
            diskon = 10
            return total * diskon // 100

        print(hitung(100000))
        print(diskon)
        `,
        { filename: 'sc_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_coba.py
        10000
        5
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Di dalam `hitung`, assignment `diskon = 10` membuat variabel lokal yang menutupi `diskon` global, sehingga hitungannya memakai 10 persen. `diskon` global sama sekali tidak tersentuh dan tetap 5. Inilah shadowing.',
      ),

      h2('Rangkuman'),
      ul(
        'Nama yang dibuat di dalam fungsi, termasuk parameternya, adalah variabel lokal dan tidak bisa dipakai dari luar fungsi itu.',
        'Python mencari nama dengan urutan lokal, fungsi yang melingkupi, global, lalu bawaan.',
        'Fungsi boleh membaca variabel global. Assignment di mana pun di dalam fungsi membuat nama itu lokal untuk seluruh fungsi, dan membacanya sebelum diberi nilai memicu `UnboundLocalError`.',
        '`global` dan `nonlocal` mengizinkan fungsi mengubah variabel di luarnya, tetapi parameter dengan `return` hampir selalu lebih jelas.',
        'Assignment ke parameter tidak terlihat dari luar fungsi, sedangkan perubahan isi list atau dict yang dikirim sebagai argumen terlihat.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin melihat simulasi harga Kopi susu bila dinaikkan 1.000. Dimas menulis fungsi kecil untuknya dan sempat heran, karena harga aslinya tidak berubah setelah fungsi dipanggil.',
      ),
      code(
        'python',
        `
        harga = 18000

        def naikkan(harga):
            harga = harga + 1000
            return harga

        print(naikkan(harga))
        print(harga)
        `,
        { filename: 'sc_bayangan.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_bayangan.py
        19000
        18000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Parameter `harga` adalah variabel lokal yang kebetulan bernama sama dengan variabel global, seperti shadowing di bagian Coba sendiri. Assignment di dalam fungsi hanya mengganti nilai `harga` lokal. Untuk simulasi, hasil ini justru yang diinginkan, karena harga asli tidak boleh berubah. Hari yang sama, Dimas menulis fungsi lain dan mendapat kebalikannya.',
      ),
      code(
        'python',
        `
        def tambah_latte(pesanan):
            pesanan.append("Latte")

        meja = ["Kopi susu"]
        tambah_latte(meja)
        print(meja)
        `,
        { filename: 'sc_list_ubah.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_list_ubah.py
        ['Kopi susu', 'Latte']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kali ini perubahan di dalam fungsi terlihat dari luar. Penjelasannya sama dengan sub-bab 4.6. `pesanan` dan `meja` adalah dua nama untuk satu list yang sama, dan `append` mengubah isi list itu, bukan mengganti nama. Tutorial resmi menyebut cara Python mengirim argumen lebih tepat digambarkan sebagai call by object reference, karena pemanggil akan melihat perubahan yang dibuat fungsi pada objek mutable yang dikirimnya.',
      ),
      p(
        'Dimas lalu menulis aturan untuk dirinya sendiri. Assignment ke parameter tidak pernah terlihat dari luar, sedangkan mengubah isi list atau dict lewat parameter selalu terlihat. Bila sebuah fungsi tidak boleh mengubah list pemanggilnya, ia harus membuat list baru dan mengembalikannya, seperti `buat_catatan` di sub-bab 5.2.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        def hitung_total():
            total = 18000 + 22000
            return total

        def cetak_total():
            print(f"Total {total}")

        hitung_total()
        cetak_total()
        `,
        { filename: 'sc_lain.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_lain.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/sc_lain.py", line 9, in <module>
            cetak_total()
            ~~~~~~~~~~~^^
          File "/home/dimas/belajar-python/sc_lain.py", line 6, in cetak_total
            print(f"Total {total}")
                           ^^^^^
        NameError: name 'total' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`total` adalah variabel lokal milik `hitung_total`, dan `cetak_total` tidak bisa melihatnya. Lagi pula hasil `hitung_total()` di baris 8 dibuang, karena tidak disimpan ke nama apa pun. Kirim nilainya lewat parameter, misalnya `def cetak_total(total):` lalu `cetak_total(hitung_total())`.',
      ),
      code(
        'text',
        `
        total = 0

        def tambah(harga):
            nonlocal total
            total = total + harga
        `,
        { filename: 'sc_nonlocal_salah.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_nonlocal_salah.py
          File "/home/dimas/belajar-python/sc_nonlocal_salah.py", line 4
            nonlocal total
            ^^^^^^^^^^^^^^
        SyntaxError: no binding for nonlocal 'total' found
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`nonlocal` hanya mencari di fungsi yang melingkupi, dan `tambah` tidak berada di dalam fungsi lain. `total` di sini variabel global, sehingga pernyataan yang tepat adalah `global`. Pesan ini muncul sebagai `SyntaxError`, sebelum satu baris pun dijalankan.',
      ),
      code(
        'text',
        `
        total = 0

        def tambah(harga):
            total = total + harga
            global total
        `,
        { filename: 'sc_global_telat.py' },
      ),
      code(
        'text',
        `
        $ python3 sc_global_telat.py
          File "/home/dimas/belajar-python/sc_global_telat.py", line 5
            global total
            ^^^^^^^^^^^^
        SyntaxError: name 'total' is used prior to global declaration
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pernyataan `global` harus ditulis sebelum nama itu dipakai di dalam fungsi. Kesalahan ini biasanya terjadi saat `global` ditambahkan belakangan untuk menghilangkan `UnboundLocalError`, lalu diletakkan di tempat yang salah. Pindahkan ke baris pertama isi fungsi.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`UnboundLocalError: cannot access local variable 'total' where it is not associated with a value`",
            'Variabel global diubah dari dalam fungsi, sehingga dianggap lokal',
            'Kirim lewat parameter dan kembalikan dengan `return`, atau pakai `global`',
          ],
          [
            "`NameError: name 'total' is not defined`",
            'Variabel lokal milik fungsi lain dipakai',
            'Kirim nilainya lewat parameter',
          ],
          [
            "`SyntaxError: no binding for nonlocal 'total' found`",
            '`nonlocal` dipakai untuk variabel global',
            'Pakai `global`, atau lebih baik parameter dengan `return`',
          ],
          [
            "`SyntaxError: name 'total' is used prior to global declaration`",
            '`global` ditulis sesudah nama itu dipakai',
            'Pindahkan `global` ke baris pertama isi fungsi',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengubah variabel global dari dalam fungsi tanpa `global`',
            'Variabelnya terlihat dari dalam fungsi',
            'Assignment membuat nama itu lokal, dan Python berhenti dengan `UnboundLocalError`',
          ],
          [
            'Menambahkan `global` di setiap fungsi supaya error-nya hilang',
            'Error-nya memang hilang',
            'Fungsi diam-diam mengubah keadaan program, dan urutan pemanggilan mulai menentukan hasil',
          ],
          [
            'Memakai variabel lokal milik fungsi lain',
            'Variabelnya sudah dibuat di file yang sama',
            'Variabel lokal hanya ada di dalam fungsinya. Kirim nilainya lewat `return` dan parameter',
          ],
          [
            'Mengira assignment ke parameter mengubah variabel pemanggil',
            'Namanya sama',
            'Assignment hanya mengganti nama lokal. Hanya perubahan isi objek mutable yang terlihat dari luar',
          ],
        ],
      ),
      p(
        'Baris kedua tabel adalah jalan pintas yang paling menggoda, karena `global` benar-benar menghilangkan `UnboundLocalError`. Harganya baru terasa saat program membesar. Bila lima fungsi mengubah `total` yang sama, mencari fungsi yang membuat angkanya salah berarti membaca kelimanya. FAQ resmi menyebut kewajiban menulis `global` untuk variabel yang diubah sebagai penghalang terhadap efek samping yang tidak disengaja.',
      ),
      callout(
        'tip',
        'Masuk lewat parameter, keluar lewat return',
        'Biasakan setiap fungsi menerima semua yang dibutuhkannya lewat parameter dan menyerahkan semua hasilnya lewat `return`. Fungsi seperti ini bisa dipahami tanpa membaca bagian lain program, dan sub-bab 5.6 memperlihatkan betapa mudahnya mengujinya.',
      ),

      references(
        {
          label: 'Python Scopes and Namespaces',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#python-scopes-and-namespaces',
          source: 'Python',
          note: 'Urutan pencarian nama, global, dan nonlocal',
        },
        {
          label: 'Scopes and Namespaces Example',
          href: 'https://docs.python.org/3.14/tutorial/classes.html#scopes-and-namespaces-example',
          source: 'Python',
        },
        {
          label: 'What are the rules for local and global variables in Python?',
          href: 'https://docs.python.org/3.14/faq/programming.html#what-are-the-rules-for-local-and-global-variables-in-python',
          source: 'Python',
        },
        {
          label: 'Why am I getting an UnboundLocalError when the variable has a value?',
          href: 'https://docs.python.org/3.14/faq/programming.html#why-am-i-getting-an-unboundlocalerror-when-the-variable-has-a-value',
          source: 'Python',
        },
        {
          label: 'The global statement',
          href: 'https://docs.python.org/3.14/reference/simple_stmts.html#the-global-statement',
          source: 'Python',
        },
        {
          label: 'The nonlocal statement',
          href: 'https://docs.python.org/3.14/reference/simple_stmts.html#the-nonlocal-statement',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'fungsi-sebagai-nilai',
    'Fungsi sebagai Nilai',
    12,
    'Memperlakukan fungsi sebagai objek yang bisa diberi nama dan dikirim, memakai key pada sorted, max, dan min, menulis lambda, memilih antara map, filter, dan comprehension, serta membuat fungsi yang menghasilkan fungsi lain.',
    [
      p(
        'Di sub-bab 4.2 Dimas mengurutkan transaksi cabang dengan `sorted(transaksi, key=lambda t: t[1], reverse=True)`, dan penjelasan lengkapnya ditunda sampai sub-bab ini. Di baris itu ada sesuatu yang belum pernah kamu lihat. Sebuah fungsi dikirim ke fungsi lain sebagai argumen, persis seperti angka atau teks.',
      ),
      p(
        'Di Python, fungsi adalah nilai. Ia bisa diberi nama kedua, dikirim sebagai argumen, bahkan dibuat dan dikembalikan oleh fungsi lain. Sifat ini membuat banyak hal menjadi ringkas, dari mengurutkan menurut aturan sendiri sampai membuat beberapa aturan promo dari satu cetakan. Sub-bab ini membahasnya satu per satu.',
      ),

      terms(
        {
          term: 'function object (objek fungsi)',
          meaning:
            'Nilai yang dibuat oleh `def`. Nama fungsi hanyalah nama yang menunjuk objek itu, sehingga nama lain bisa menunjuk objek yang sama. Tutorial resmi memperlihatkannya dengan `f = fib`.',
        },
        {
          term: 'key function',
          meaning:
            'Fungsi yang diberikan ke argumen `key` milik `sorted`, `max`, atau `min`. Ia menerima satu isi dan mengembalikan nilai yang dipakai untuk membandingkan. Sorting HOWTO resmi menyebut fungsi ini dipanggil tepat sekali untuk setiap isi.',
        },
        {
          term: 'lambda',
          meaning:
            'Fungsi kecil tanpa nama yang ditulis sebagai satu ekspresi, misalnya `lambda t: t[1]`. Bagian sebelum titik dua adalah parameternya, dan ekspresi sesudahnya adalah nilai yang dikembalikan. Glosarium resmi menyebutnya fungsi anonim satu ekspresi.',
        },
        {
          term: '`map` dan `filter`',
          meaning:
            'Fungsi bawaan yang menerima sebuah fungsi dan sebuah wadah. `map` menerapkan fungsi itu ke setiap isi, dan `filter` menyisakan isi yang membuat fungsi itu bernilai benar. Hasil keduanya bukan list, sehingga biasanya diberikan ke `list()` untuk dilihat.',
        },
        {
          term: 'closure',
          meaning:
            'Fungsi dalam yang mengingat variabel dari fungsi yang membuatnya, bahkan setelah fungsi pembuat itu selesai. `buat_diskon(10)` di bagian 6 menghasilkan closure yang mengingat angka 10.',
        },
      ),

      h2('1. Fungsi adalah nilai'),
      code(
        'python',
        `
        def format_rupiah(nilai):
            return f"Rp{nilai:,}".replace(",", ".")

        tampilkan = format_rupiah
        print(tampilkan(18000))
        print(type(format_rupiah))
        print(tampilkan is format_rupiah)
        `,
        { filename: 'fv_objek.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_objek.py
        Rp18.000
        <class 'function'>
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris `tampilkan = format_rupiah` tidak memanggil fungsi, karena tidak ada kurung. Ia memberi nama kedua untuk objek fungsi yang sama, seperti dua nama untuk satu list di sub-bab 4.6, dan `is` membuktikannya. Memanggil `tampilkan(18000)` sama dengan memanggil `format_rupiah(18000)`. `type` memperlihatkan bahwa fungsi punya tipe sendiri, `function`, sama seperti angka bertipe `int`. Inilah alasan `print(format_rupiah)` tanpa kurung di sub-bab 5.1 mencetak `<function format_rupiah at ...>`. Yang dicetak adalah fungsinya sendiri, bukan hasilnya.',
      ),

      h2('2. Mengirim fungsi sebagai key'),
      code(
        'python',
        `
        def ambil_nilai(transaksi):
            return transaksi[1]

        transaksi = [("Bogor", 54000), ("Depok", 210000), ("Bandung", 125000)]
        print(sorted(transaksi, key=ambil_nilai))
        print(max(transaksi, key=ambil_nilai))
        `,
        { filename: 'fv_key.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_key.py
        [('Bogor', 54000), ('Bandung', 125000), ('Depok', 210000)]
        ('Depok', 210000)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`key=ambil_nilai` mengirim fungsinya tanpa kurung, sehingga `sorted` sendiri yang memanggilnya untuk setiap tuple. Untuk `("Depok", 210000)`, `ambil_nilai` mengembalikan 210000, dan angka itulah yang dibandingkan, bukan nama cabangnya. `max` dan `min` menerima `key` yang sama, sehingga `max` memberi tuple dengan nilai terbesar, Depok, lengkap dengan namanya. Ini lebih ringkas dari pola mencari yang terbesar dengan perulangan di sub-bab 3.4.',
      ),

      h2('3. lambda untuk fungsi sekali pakai'),
      code(
        'python',
        `
        transaksi = [("Bogor", 54000), ("Depok", 210000), ("Bandung", 125000)]
        print(sorted(transaksi, key=lambda t: t[1], reverse=True))
        print(min(transaksi, key=lambda t: t[1]))
        `,
        { filename: 'fv_lambda.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_lambda.py
        [('Depok', 210000), ('Bandung', 125000), ('Bogor', 54000)]
        ('Bogor', 54000)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fungsi `ambil_nilai` hanya dipakai di satu tempat, dan menulis `def` lengkap untuknya terasa berlebihan. `lambda t: t[1]` membuat fungsi yang sama langsung di tempatnya. `t` adalah parameternya, dan `t[1]` adalah nilai yang dikembalikan tanpa perlu menulis `return`. Tutorial resmi menyebut lambda dibatasi satu ekspresi saja dan hanya bentuk singkat dari definisi fungsi biasa. Karena itu pernyataan seperti `for`, `while`, atau `return` tidak bisa ditulis di dalamnya.',
      ),
      code(
        'python',
        `
        promo = lambda h: h * 90 // 100
        print(promo(20000))
        print(promo)
        `,
        { filename: 'fv_lambda_nama.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_lambda_nama.py
        18000
        <function <lambda> at 0x772b0c23f480>
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kode ini berjalan, tetapi PEP 8 meminta bentuk lain. Panduan gaya resmi itu meminta selalu memakai `def` alih-alih memberi nama pada lambda, karena nama fungsinya menjadi `<lambda>` yang umum, bukan promo. Baris terakhir keluaran memperlihatkan nama itu. PEP 8 menyebut nama yang jelas lebih berguna untuk traceback dan tampilan teks fungsi, dan bahwa memberi nama menghapus satu-satunya kelebihan lambda, yaitu bisa ditulis di tengah ekspresi lain. Pakai lambda hanya di tempat fungsinya langsung dikirim, seperti argumen `key`.',
      ),

      h2('4. map, filter, atau comprehension'),
      code(
        'python',
        `
        def format_rupiah(nilai):
            return f"Rp{nilai:,}".replace(",", ".")

        hargas = [18000, 15000, 22000, 12000]
        print(list(map(format_rupiah, hargas)))
        print([format_rupiah(h) for h in hargas])
        print(list(filter(lambda h: h >= 18000, hargas)))
        print([h for h in hargas if h >= 18000])
        `,
        { filename: 'fv_map.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_map.py
        ['Rp18.000', 'Rp15.000', 'Rp22.000', 'Rp12.000']
        ['Rp18.000', 'Rp15.000', 'Rp22.000', 'Rp12.000']
        [18000, 22000]
        [18000, 22000]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`map` menerapkan `format_rupiah` ke setiap harga, dan `filter` menyisakan harga yang membuat lambda-nya bernilai `True`. Masing-masing diikuti comprehension dari sub-bab 4.5 yang memberi hasil persis sama. Functional Programming HOWTO resmi menyebut hasil `map` dan `filter` juga bisa dicapai dengan list comprehension. Untuk kode baru, comprehension biasanya lebih mudah dibaca, terutama bila fungsinya harus ditulis sebagai lambda. `map` tetap ringkas bila fungsinya sudah punya nama, seperti `map(format_rupiah, hargas)`.',
      ),

      h2('5. Fungsi yang menerima fungsi buatanmu'),
      code(
        'python',
        `
        def promo_10(harga):
            return harga * 90 // 100

        def promo_seribu(harga):
            return harga - 1000

        def terapkan(hargas, aturan):
            return [aturan(h) for h in hargas]

        hargas = [18000, 22000, 20000]
        print(terapkan(hargas, promo_10))
        print(terapkan(hargas, promo_seribu))
        `,
        { filename: 'fv_kirim.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_kirim.py
        [16200, 19800, 18000]
        [17000, 21000, 19000]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`terapkan` tidak tahu promo apa yang akan dipakai. Ia hanya tahu bahwa `aturan` adalah sesuatu yang bisa dipanggil dengan satu harga. Promo yang berbeda tinggal dikirim sebagai argumen. Bila Bu Rina menambah promo baru, Dimas cukup menulis satu fungsi kecil lagi, dan `terapkan` tidak perlu disentuh sama sekali.',
      ),

      h2('6. Fungsi yang membuat fungsi'),
      code(
        'python',
        `
        def buat_diskon(persen):
            def hitung(harga):
                return harga * (100 - persen) // 100
            return hitung

        diskon_10 = buat_diskon(10)
        diskon_25 = buat_diskon(25)
        print(diskon_10(20000), diskon_25(20000))
        `,
        { filename: 'fv_buat.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_buat.py
        18000 15000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`buat_diskon` mendefinisikan fungsi `hitung` di dalamnya, lalu mengembalikan fungsi itu tanpa memanggilnya. Yang istimewa, `hitung` tetap ingat nilai `persen` meski `buat_diskon` sudah selesai. `diskon_10` mengingat 10 dan `diskon_25` mengingat 25. Fungsi dalam yang mengingat variabel dari fungsi pembuatnya seperti ini disebut closure. Hal yang sama terjadi pada `buat_penghitung` di sub-bab 5.3, dan tutorial resmi memberi contoh serupa bernama `make_incrementor`.',
      ),

      h2('Coba sendiri'),
      p(
        'Urutkan menu menurut huruf terakhirnya dengan lambda, lalu cari menu dengan nama terpanjang. Tebak kedua keluarannya.',
      ),
      code(
        'python',
        `
        menus = ["Kopi susu", "Latte", "Teh tarik", "Croissant"]
        print(sorted(menus, key=lambda m: m[-1]))
        print(max(menus, key=len))
        `,
        { filename: 'fv_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_coba.py
        ['Latte', 'Teh tarik', 'Croissant', 'Kopi susu']
        Kopi susu
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Huruf terakhirnya u, e, k, dan t, sehingga urutannya Latte, Teh tarik, Croissant, lalu Kopi susu. Baris kedua tidak butuh lambda, karena `len` sudah berupa fungsi yang menerima satu nilai. Kopi susu, Teh tarik, dan Croissant sama-sama sembilan karakter, termasuk spasi, dan `max` memberi yang ditemukan lebih dulu. Dokumentasi `max` menyebut perilaku ini untuk keadaan ada beberapa nilai terbesar.',
      ),

      h2('Rangkuman'),
      ul(
        'Fungsi adalah objek. Nama tanpa kurung menyebut fungsinya, dan nama dengan kurung memanggilnya.',
        'Argumen `key` pada `sorted`, `max`, dan `min` menerima fungsi yang menentukan dasar perbandingan.',
        '`lambda parameter: ekspresi` membuat fungsi satu ekspresi tanpa nama. Pakai untuk fungsi yang langsung dikirim, bukan untuk diberi nama.',
        '`map` dan `filter` menerapkan fungsi ke setiap isi, dan comprehension biasanya memberi hasil yang sama dengan lebih jelas.',
        'Fungsi bisa menerima fungsi dan mengembalikan fungsi. Fungsi dalam yang mengingat variabel pembuatnya disebut closure.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin papan promo minggu ini menampilkan harga Croissant dengan tiga tingkat diskon, 5, 10, dan 15 persen. Dimas membuat ketiga aturan promo dalam satu perulangan, lalu mencobanya pada harga 20.000.',
      ),
      code(
        'python',
        `
        promos = []
        for persen in [5, 10, 15]:
            promos.append(lambda harga: harga * (100 - persen) // 100)

        for promo in promos:
            print(promo(20000))
        `,
        { filename: 'fv_loop.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_loop.py
        17000
        17000
        17000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ketiga promo menghasilkan 17000, harga untuk diskon 15 persen. FAQ resmi Python menjelaskan penyebabnya di pertanyaan tentang lambda yang dibuat di dalam perulangan. `persen` bukan variabel lokal milik lambda, melainkan variabel di luarnya, dan nilainya dibaca saat lambda dipanggil, bukan saat lambda dibuat. Saat ketiga promo dipanggil, perulangan pertama sudah selesai dan `persen` bernilai 15.',
      ),
      code(
        'python',
        `
        def buat_diskon(persen):
            def hitung(harga):
                return harga * (100 - persen) // 100
            return hitung

        promos = []
        for persen in [5, 10, 15]:
            promos.append(buat_diskon(persen))

        for promo in promos:
            print(promo(20000))
        `,
        { filename: 'fv_loop_fix.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_loop_fix.py
        19000
        18000
        17000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dengan `buat_diskon` dari bagian 6, setiap pemanggilan membuat scope baru dengan `persen` miliknya sendiri, sehingga setiap promo mengingat angkanya masing-masing. Dimas mencocokkannya dengan hitungan tangan, yaitu 95 persen, 90 persen, dan 85 persen dari 20.000. Bug seperti ini berbahaya karena tidak menimbulkan error sama sekali, dan baru ketahuan bila hasilnya benar-benar diperiksa.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        menus = ["Latte", "Kopi susu", "Teh"]
        print(sorted(menus, key=len()))
        `,
        { filename: 'fv_panggil_hasil.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_panggil_hasil.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/fv_panggil_hasil.py", line 2, in <module>
            print(sorted(menus, key=len()))
                                    ~~~^^
        TypeError: len() takes exactly one argument (0 given)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dengan kurung, `len()` dipanggil saat itu juga tanpa argumen, sebelum `sorted` sempat bekerja. Argumen `key` membutuhkan fungsinya, bukan hasil pemanggilannya. Tulis `key=len` tanpa kurung.',
      ),
      code(
        'python',
        `
        hargas = [18000, 22000]
        sum = 0
        for h in hargas:
            sum += h
        print(sum)
        print(sum(hargas))
        `,
        { filename: 'fv_sum.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_sum.py
        40000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/fv_sum.py", line 6, in <module>
            print(sum(hargas))
                  ~~~^^^^^^^^
        TypeError: 'int' object is not callable
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Nama `sum` biasanya menunjuk fungsi bawaan. Baris kedua membuat nama global `sum` yang menunjuk angka 0, dan urutan pencarian dari sub-bab 5.3 menemukan nama global itu lebih dulu dari nama bawaan. Perulangannya berjalan baik, tetapi `sum(hargas)` mencoba memanggil angka 40000 seperti fungsi. Pakai nama lain, misalnya `total`, dan hindari nama variabel yang sama dengan fungsi bawaan seperti `sum`, `max`, `list`, dan `input`.',
      ),
      code(
        'python',
        `
        def format_rupiah(nilai):
            return f"Rp{nilai:,}".replace(",", ".")

        print(map(format_rupiah, [18000, 22000]))
        `,
        { filename: 'fv_map_print.py' },
      ),
      code(
        'text',
        `
        $ python3 fv_map_print.py
        <map object at 0x7ba9df37dc40>
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini bukan error, tetapi hasil yang mengejutkan. Dokumentasi `map` menyebut fungsi itu mengembalikan iterator, yaitu objek yang baru menghasilkan isinya satu per satu saat diminta. Berikan ke `list` untuk melihat semua isinya, misalnya `list(map(format_rupiah, hargas))`, atau pakai comprehension.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`TypeError: len() takes exactly one argument (0 given)`',
            'Fungsi untuk `key` ditulis dengan kurung',
            'Tulis `key=len` tanpa kurung',
          ],
          [
            "`TypeError: 'int' object is not callable`",
            'Nama fungsi bawaan tertimpa variabel',
            'Ganti nama variabelnya',
          ],
          [
            '`<map object at 0x...>` tercetak',
            '`map` mengembalikan iterator, bukan list',
            'Berikan ke `list`, atau pakai comprehension',
          ],
          [
            'Semua promo memberi angka yang sama',
            'Lambda di dalam perulangan membaca variabelnya saat dipanggil',
            'Buat fungsinya lewat fungsi pembuat seperti `buat_diskon`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi nama pada lambda, seperti `promo = lambda h: h * 90 // 100`',
            'Lebih pendek dari `def`',
            'Nama fungsinya menjadi `<lambda>`, dan PEP 8 meminta `def`',
          ],
          [
            'Menulis lambda panjang dengan logika rumit',
            'Semuanya muat di satu baris',
            'Sulit dibaca dan tidak punya tempat untuk docstring. Pakai `def` dengan nama yang jelas',
          ],
          [
            'Memakai `map` dan `filter` dengan lambda di semua tempat',
            'Terlihat seperti kode tingkat lanjut',
            'Comprehension memberi hasil yang sama dan biasanya lebih mudah dibaca',
          ],
          [
            'Menamai variabel `sum`, `list`, atau `max`',
            'Namanya cocok dengan isinya',
            'Fungsi bawaan dengan nama itu tidak bisa dipakai lagi di file tersebut',
          ],
        ],
      ),
      p(
        'Baris ketiga tabel sering terbawa dari tutorial bahasa lain. `map` dan `filter` tidak salah, dan kadang memang paling ringkas. Tetapi bila sebuah lambda harus ditulis hanya supaya bisa memakai `map`, comprehension hampir selalu lebih mudah dibaca. Ukurannya sederhana. Pilih bentuk yang langsung dipahami pembaca berikutnya, yang mungkin dirimu sendiri bulan depan.',
      ),
      callout(
        'tip',
        'Tanpa kurung untuk mengirim, dengan kurung untuk memanggil',
        'Setiap kali menulis nama fungsi, tanyakan apakah kamu ingin menjalankannya sekarang atau menyerahkannya ke fungsi lain untuk dijalankan nanti. `key=len` menyerahkan, `len(menu)` menjalankan. Hampir semua error di sub-bab ini berasal dari pertanyaan yang terlewat ini.',
      ),

      references(
        {
          label: 'Lambda Expressions',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#lambda-expressions',
          source: 'Python',
        },
        {
          label: 'Sorting Techniques: Key Functions',
          href: 'https://docs.python.org/3.14/howto/sorting.html#key-functions',
          source: 'Python',
        },
        {
          label: 'Built-in Functions: map',
          href: 'https://docs.python.org/3.14/builtins/functions.html#map',
          source: 'Python',
          note: 'map, filter, sorted, max, dan min ada di halaman yang sama',
        },
        {
          label: 'Functional Programming HOWTO: Built-in functions',
          href: 'https://docs.python.org/3.14/howto/functional.html#built-in-functions',
          source: 'Python',
          note: 'map dan filter dibandingkan dengan list comprehension',
        },
        {
          label: 'PEP 8 – Style Guide for Python Code',
          href: 'https://peps.python.org/pep-0008/#programming-recommendations',
          source: 'Python',
          note: 'Pakai def, bukan lambda yang diberi nama',
        },
        {
          label:
            'Why do lambdas defined in a loop with different values all return the same result?',
          href: 'https://docs.python.org/3.14/faq/programming.html#why-do-lambdas-defined-in-a-loop-with-different-values-all-return-the-same-result',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'rekursi',
    'Rekursi',
    12,
    'Menulis fungsi yang memanggil dirinya sendiri, menentukan base case dan langkah yang mendekatinya, memakai rekursi untuk data bersarang, memahami batas kedalaman dan RecursionError, serta memilih antara rekursi dan perulangan.',
    [
      p(
        'Bu Rina membuat paket keluarga untuk akhir pekan. Satu paket berisi dua minuman, satu paket teh berisi dua teh, dan satu paket camilan yang di dalamnya ada paket roti lagi. Dimas ingin menghitung total harganya. Perulangan `for` biasa bisa menjumlahkan list datar, tetapi di sini list bisa berisi list, yang bisa berisi list lagi, dan Dimas tidak tahu sedalam apa susunannya.',
      ),
      p(
        'Untuk masalah seperti ini ada cara yang terdengar aneh pada awalnya, yaitu fungsi yang memanggil dirinya sendiri. Cara ini disebut rekursi. Sub-bab ini membangunnya dari contoh paling kecil, memperlihatkan dua syarat yang wajib dipenuhi, lalu kembali ke paket keluarga Bu Rina.',
      ),

      terms(
        {
          term: 'recursion (rekursi)',
          meaning:
            'Teknik ketika sebuah fungsi memanggil dirinya sendiri untuk menyelesaikan versi masalah yang lebih kecil, sampai masalahnya cukup kecil untuk dijawab langsung.',
        },
        {
          term: 'base case',
          meaning:
            'Keadaan yang dijawab langsung tanpa memanggil diri lagi, misalnya `if n == 0: return 0`. Tanpa base case, pemanggilan tidak pernah berhenti.',
        },
        {
          term: 'recursive case (langkah rekursif)',
          meaning:
            'Bagian yang memanggil fungsi itu sendiri dengan masalah yang lebih kecil, misalnya `jumlah_sampai(n - 1)`. Setiap langkah harus membawa masalahnya lebih dekat ke base case.',
        },
        {
          term: 'call stack (tumpukan pemanggilan)',
          meaning:
            'Deretan pemanggilan fungsi yang sedang berjalan dan belum selesai. Setiap pemanggilan baru menumpuk di atas pemanggilan yang memanggilnya, dan traceback adalah gambaran tumpukan itu saat error terjadi.',
        },
        {
          term: 'recursion limit',
          meaning:
            'Batas kedalaman tumpukan yang dijaga Python. Dokumentasi resmi menyebut batas ini mencegah rekursi tanpa akhir membuat Python crash. Nilainya bisa dilihat dengan `sys.getrecursionlimit()`.',
        },
        {
          term: '`isinstance`',
          meaning:
            'Fungsi bawaan yang memeriksa apakah sebuah nilai bertipe tertentu. `isinstance(bagian, list)` bernilai `True` bila `bagian` adalah list.',
        },
      ),

      h2('1. Fungsi yang memanggil dirinya sendiri'),
      code(
        'python',
        `
        def hitung_mundur(n):
            if n == 0:
                print("Kedai buka!")
                return
            print(n)
            hitung_mundur(n - 1)

        hitung_mundur(3)
        `,
        { filename: 'rk_mundur.py' },
      ),
      code(
        'text',
        `
        $ python3 rk_mundur.py
        3
        2
        1
        Kedai buka!
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`hitung_mundur(3)` mencetak 3, lalu memanggil `hitung_mundur(2)`, yang mencetak 2 dan memanggil `hitung_mundur(1)`, dan seterusnya. Saat `n` mencapai 0, fungsi mencetak Kedai buka dan berhenti dengan `return` tanpa nilai. Setiap pemanggilan punya `n` miliknya sendiri, karena parameter adalah variabel lokal seperti di sub-bab 5.3. Tutorial resmi menyebut setiap pemanggilan, termasuk pemanggilan diri sendiri secara rekursif, mendapat tabel nama lokal yang baru. Saat `hitung_mundur(1)` berjalan, `n` milik `hitung_mundur(3)` masih 3 dan sedang menunggu.',
      ),

      h2('2. Base case dan langkah yang mendekat'),
      code(
        'python',
        `
        def jumlah_sampai(n):
            if n == 0:
                return 0
            return n + jumlah_sampai(n - 1)

        print(jumlah_sampai(5))
        print(sum(range(1, 6)))
        `,
        { filename: 'rk_dasar.py' },
      ),
      code(
        'text',
        `
        $ python3 rk_dasar.py
        15
        15
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap fungsi rekursif yang benar punya dua bagian. Base case, `if n == 0: return 0`, menjawab masalah terkecil tanpa memanggil diri lagi. Langkah rekursif, `n + jumlah_sampai(n - 1)`, memecah masalah menjadi n ditambah masalah yang satu lebih kecil. Karena `n` berkurang satu di setiap langkah, base case pasti tercapai. Tabel ini menelusuri `jumlah_sampai(3)`.',
      ),
      table(
        ['Pemanggilan', 'Yang dihitung', 'Hasil yang dikembalikan'],
        [
          ['`jumlah_sampai(3)`', '`3 + jumlah_sampai(2)`', '6'],
          ['`jumlah_sampai(2)`', '`2 + jumlah_sampai(1)`', '3'],
          ['`jumlah_sampai(1)`', '`1 + jumlah_sampai(0)`', '1'],
          ['`jumlah_sampai(0)`', 'Base case, tanpa memanggil diri', '0'],
        ],
      ),
      p(
        'Baca kolom tengah dari atas ke bawah untuk melihat pemanggilan yang menumpuk, lalu kolom kanan dari bawah ke atas untuk melihat hasilnya kembali. `jumlah_sampai(0)` menjawab 0, sehingga `jumlah_sampai(1)` bisa menghitung 1, lalu `jumlah_sampai(2)` menghitung 3, dan `jumlah_sampai(3)` menghitung 6. Baris terakhir program membuktikan sesuatu yang penting. Untuk menjumlahkan angka berurutan, `sum(range(1, 6))` memberi hasil yang sama tanpa rekursi sama sekali.',
      ),

      h2('3. Data bersarang, tempat rekursi berguna'),
      code(
        'python',
        `
        def total_harga(isi):
            """Jumlahkan harga, termasuk harga di dalam paket bersarang."""
            total = 0
            for bagian in isi:
                if isinstance(bagian, list):
                    total += total_harga(bagian)
                else:
                    total += bagian
            return total

        paket_keluarga = [18000, 22000, [12000, 13000], [20000, [16000, 16000]]]
        print(total_harga(paket_keluarga))
        `,
        { filename: 'rk_paket.py' },
      ),
      code(
        'text',
        `
        $ python3 rk_paket.py
        117000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Inilah paket keluarga Bu Rina. Dua minuman berada di tingkat teratas, paket teh berisi dua harga, dan paket camilan berisi Croissant serta paket roti yang berisi dua harga lagi. `total_harga` memeriksa setiap bagian dengan `isinstance`. Bila bagiannya angka, langsung dijumlahkan. Bila bagiannya list, fungsi memanggil dirinya sendiri untuk list itu, dan pemanggilan itu mengurus kedalaman berapa pun dengan cara yang sama.',
      ),
      p(
        'Base case-nya tidak ditulis sebagai `if` tersendiri. Ia berada di cabang `else` saat bagiannya angka, dan di list yang tidak berisi list lagi, yang selesai tanpa memanggil diri. Cocokkan hasilnya dengan hitungan tangan. 18.000 ditambah 22.000, ditambah 25.000 dari paket teh, ditambah 52.000 dari paket camilan, sama dengan 117.000. Dengan perulangan biasa, kamu harus menulis satu perulangan bersarang untuk setiap tingkat, padahal kedalamannya tidak diketahui. Rekursi menangani kedalaman berapa pun dengan satu fungsi.',
      ),

      h2('4. Batas kedalaman'),
      code(
        'python',
        `
        import sys
        print(sys.getrecursionlimit())
        `,
        { filename: 'rk_limit.py' },
      ),
      code(
        'text',
        `
        $ python3 rk_limit.py
        1000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Python membatasi seberapa dalam pemanggilan boleh menumpuk. Dokumentasi `sys.getrecursionlimit` menyebut batas ini sebagai kedalaman maksimum tumpukan interpreter, dan gunanya mencegah rekursi tanpa akhir membuat Python crash. Dengan Python 3.14.10, nilainya 1000.',
      ),
      code(
        'python',
        `
        def jumlah_sampai(n):
            if n == 0:
                return 0
            return n + jumlah_sampai(n - 1)

        print(jumlah_sampai(500))
        print(jumlah_sampai(5000))
        `,
        { filename: 'rk_besar.py' },
      ),
      code(
        'text',
        `
        $ python3 rk_besar.py
        125250
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/rk_besar.py", line 7, in <module>
            print(jumlah_sampai(5000))
                  ~~~~~~~~~~~~~^^^^^^
          File "/home/dimas/belajar-python/rk_besar.py", line 4, in jumlah_sampai
            return n + jumlah_sampai(n - 1)
                       ~~~~~~~~~~~~~^^^^^^^
          File "/home/dimas/belajar-python/rk_besar.py", line 4, in jumlah_sampai
            return n + jumlah_sampai(n - 1)
                       ~~~~~~~~~~~~~^^^^^^^
          File "/home/dimas/belajar-python/rk_besar.py", line 4, in jumlah_sampai
            return n + jumlah_sampai(n - 1)
                       ~~~~~~~~~~~~~^^^^^^^
          [Previous line repeated 996 more times]
        RecursionError: maximum recursion depth exceeded
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fungsi yang sama dengan bagian 2, lengkap dengan base case yang benar, tetap gagal untuk 5000. Untuk 500, kedalamannya masih di bawah batas 1000. Untuk 5000, tumpukan menyentuh batas jauh sebelum `n` mencapai 0. Dokumentasi `sys.setrecursionlimit` memang mengizinkan batasnya dinaikkan, tetapi memperingatkan bahwa batas yang terlalu tinggi bisa membuat Python crash. Untuk masalah yang lurus seperti menjumlahkan 1 sampai n, perulangan atau `sum(range(...))` adalah pilihan yang benar.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis fungsi `pangkat(dasar, n)` yang menghitung dasar dipangkatkan n secara rekursif. Base case-nya, bilangan apa pun dipangkatkan 0 sama dengan 1. Tebak keluarannya, lalu bandingkan dengan operator `**` dari sub-bab 2.2.',
      ),
      code(
        'python',
        `
        def pangkat(dasar, n):
            if n == 0:
                return 1
            return dasar * pangkat(dasar, n - 1)

        print(pangkat(2, 10))
        print(2 ** 10)
        `,
        { filename: 'rk_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 rk_coba.py
        1024
        1024
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Langkah rekursifnya mengalikan `dasar` dengan pangkat yang satu lebih kecil, sehingga `pangkat(2, 10)` adalah 2 dikali `pangkat(2, 9)`, dan seterusnya sampai `pangkat(2, 0)` yang menjawab 1. Seperti `sum(range(...))` di bagian 2, Python sudah punya cara langsungnya, yaitu operator `**`. Latihan ini melatih cara berpikir rekursif, bukan untuk dipakai di program kasir.',
      ),

      h2('Rangkuman'),
      ul(
        'Fungsi rekursif memanggil dirinya sendiri untuk versi masalah yang lebih kecil.',
        'Base case menjawab masalah terkecil tanpa memanggil diri lagi, dan setiap langkah rekursif harus mendekatinya.',
        'Setiap pemanggilan punya variabel lokalnya sendiri, dan pemanggilan yang belum selesai menunggu di tumpukan.',
        'Rekursi paling berguna untuk data bersarang yang kedalamannya tidak diketahui, seperti list di dalam list atau kategori di dalam kategori.',
        'Python membatasi kedalaman pemanggilan, 1000 di Python 3.14.10. Untuk masalah yang lurus, perulangan lebih aman.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kopi Pagi akan memasang layar menu di dinding. Bu Rina menyusun menunya dalam kategori, dan sebagian kategori punya subkategori, seperti Minuman yang dibagi menjadi Kopi dan Teh. Dimas menyimpannya sebagai dict bersarang dan menulis satu fungsi untuk mencetak semuanya dengan jarak menjorok sesuai kedalamannya.',
      ),
      code(
        'python',
        `
        MENU = {
            "Minuman": {
                "Kopi": ["Kopi susu", "Americano", "Latte"],
                "Teh": ["Teh tarik", "Teh lemon"],
            },
            "Makanan": ["Roti bakar", "Croissant"],
        }


        def cetak_menu(isi, tingkat=0):
            """Cetak kategori dan menu, menjorok sesuai kedalamannya."""
            jarak = "  " * tingkat
            if isinstance(isi, dict):
                for kategori, bagian in isi.items():
                    print(f"{jarak}{kategori}")
                    cetak_menu(bagian, tingkat + 1)
            else:
                for menu in isi:
                    print(f"{jarak}- {menu}")


        cetak_menu(MENU)
        `,
        { filename: 'rk_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 rk_studi.py
        Minuman
          Kopi
            - Kopi susu
            - Americano
            - Latte
          Teh
            - Teh tarik
            - Teh lemon
        Makanan
          - Roti bakar
          - Croissant
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Parameter `tingkat` dengan nilai default dari sub-bab 5.2 mencatat kedalaman. Pemanggilan pertama mulai dari 0, dan setiap pemanggilan untuk subkategori menambah satu, sehingga jaraknya bertambah dua spasi. Base case-nya adalah list menu, yang dicetak dengan perulangan biasa tanpa memanggil diri lagi. Minuman dicetak di tingkat 0, Kopi dan Teh di tingkat 1, dan menunya di tingkat 2. Makanan tidak punya subkategori, sehingga menunya langsung berada di tingkat 1.',
      ),
      p(
        'Bila suatu hari Bu Rina membagi Kopi lagi menjadi panas dan dingin, Dimas cukup mengubah dict `MENU`, karena fungsinya menangani kedalaman berapa pun. Kategori menu kedai biasanya hanya beberapa tingkat, jauh di bawah batas 1000, sehingga rekursi aman dipakai di sini. Untuk data yang bisa sangat dalam, seperti rantai ribuan langkah, perulangan tetap pilihan yang lebih aman.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        def jumlah_sampai(n):
            return n + jumlah_sampai(n - 1)

        print(jumlah_sampai(5))
        `,
        { filename: 'rk_tanpa_dasar.py' },
      ),
      code(
        'text',
        `
        $ python3 rk_tanpa_dasar.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/rk_tanpa_dasar.py", line 4, in <module>
            print(jumlah_sampai(5))
                  ~~~~~~~~~~~~~^^^
          File "/home/dimas/belajar-python/rk_tanpa_dasar.py", line 2, in jumlah_sampai
            return n + jumlah_sampai(n - 1)
                       ~~~~~~~~~~~~~^^^^^^^
          File "/home/dimas/belajar-python/rk_tanpa_dasar.py", line 2, in jumlah_sampai
            return n + jumlah_sampai(n - 1)
                       ~~~~~~~~~~~~~^^^^^^^
          File "/home/dimas/belajar-python/rk_tanpa_dasar.py", line 2, in jumlah_sampai
            return n + jumlah_sampai(n - 1)
                       ~~~~~~~~~~~~~^^^^^^^
          [Previous line repeated 996 more times]
        RecursionError: maximum recursion depth exceeded
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanpa base case, `jumlah_sampai` terus memanggil dirinya dengan 4, 3, 2, 1, 0, lalu angka negatif tanpa henti, sampai batasnya tercapai. Traceback lengkapnya berisi hampir seribu pasang baris yang sama, sehingga Python meringkasnya. Setelah tiga pasang, baris Previous line repeated 996 more times menggantikan sisanya. Pesan terakhirnya berarti kedalaman maksimum terlampaui. Periksa dua hal, apakah base case-nya ada, dan apakah setiap langkah benar-benar mendekatinya.',
      ),
      code(
        'python',
        `
        def total_harga(isi):
            total = 0
            for bagian in isi:
                if isinstance(bagian, list):
                    total += total_harga(bagian)
                else:
                    total += bagian
            return total

        paket = [18000, [12000, ["13000"]]]
        print(total_harga(paket))
        `,
        { filename: 'rk_dalam.py' },
      ),
      code(
        'text',
        `
        $ python3 rk_dalam.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/rk_dalam.py", line 11, in <module>
            print(total_harga(paket))
                  ~~~~~~~~~~~^^^^^^^
          File "/home/dimas/belajar-python/rk_dalam.py", line 5, in total_harga
            total += total_harga(bagian)
                     ~~~~~~~~~~~^^^^^^^^
          File "/home/dimas/belajar-python/rk_dalam.py", line 5, in total_harga
            total += total_harga(bagian)
                     ~~~~~~~~~~~^^^^^^^^
          File "/home/dimas/belajar-python/rk_dalam.py", line 7, in total_harga
            total += bagian
        TypeError: unsupported operand type(s) for +=: 'int' and 'str'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Harga 13000 di paket terdalam tertulis sebagai teks, misalnya karena diketik lewat `input` tanpa `int`. Traceback-nya punya empat pasang baris `File`, satu untuk tingkat teratas file dan tiga untuk `total_harga`, satu per tingkat kedalaman. Baca dari bawah seperti biasa. Pasangan terakhir menunjuk baris 7, `total += bagian`, di pemanggilan terdalam, tempat teks ditambahkan ke angka. Pasangan di atasnya hanya jalan yang dilalui untuk sampai ke sana.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`RecursionError: maximum recursion depth exceeded` untuk angka kecil',
            'Base case tidak ada atau tidak pernah tercapai',
            'Tambahkan base case, dan pastikan setiap langkah mendekatinya',
          ],
          [
            '`RecursionError` untuk masukan yang besar',
            'Kedalaman pemanggilan melebihi batas 1000',
            'Pakai perulangan untuk masalah yang lurus',
          ],
          [
            "`TypeError: unsupported operand type(s) for +=: 'int' and 'str'` di dalam rekursi",
            'Data di tingkat dalam bertipe salah',
            'Baca pasangan `File` terakhir, lalu perbaiki datanya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Lupa menulis base case',
            'Fungsinya pasti berhenti suatu saat',
            'Pemanggilan terus menumpuk sampai `RecursionError`',
          ],
          [
            'Base case `n == 0` untuk `n` yang bisa dimulai dari angka negatif',
            'Base case-nya sudah ada',
            '`n` terus menjauh dari 0, dan pemanggilan tidak pernah berhenti',
          ],
          [
            'Memakai rekursi untuk semua perulangan',
            'Terlihat lebih elegan',
            'Lebih sulit dibaca dan gagal untuk data yang panjang',
          ],
          [
            'Menaikkan batas dengan `sys.setrecursionlimit` setiap kali kena `RecursionError`',
            'Error-nya hilang',
            'Dokumentasi resmi memperingatkan bahwa batas yang terlalu tinggi bisa membuat Python crash',
          ],
        ],
      ),
      p(
        'Baris kedua tabel paling sulit dikenali, karena base case-nya terlihat benar. Bila `jumlah_sampai(-1)` dipanggil, `n` bergerak ke negatif 2, negatif 3, dan seterusnya, sehingga `n == 0` tidak pernah benar dan hasilnya sama dengan tanpa base case. Base case yang lebih aman memakai `n <= 0`, sehingga angka negatif juga langsung berhenti dengan hasil 0.',
      ),
      callout(
        'tip',
        'Dua pertanyaan sebelum menulis rekursi',
        'Apa masalah terkecil yang bisa dijawab langsung, dan bagaimana masalah ini dibuat sedikit lebih kecil? Jawaban pertama menjadi base case, dan jawaban kedua menjadi langkah rekursif. Bila pertanyaan kedua tidak punya jawaban yang jelas, kemungkinan besar perulangan biasa lebih cocok.',
      ),

      references(
        {
          label: 'Defining Functions',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#defining-functions',
          source: 'Python',
          note: 'Setiap pemanggilan, termasuk yang rekursif, mendapat tabel nama lokal baru',
        },
        {
          label: 'sys.getrecursionlimit',
          href: 'https://docs.python.org/3.14/library/sys.html#sys.getrecursionlimit',
          source: 'Python',
        },
        {
          label: 'sys.setrecursionlimit',
          href: 'https://docs.python.org/3.14/library/sys.html#sys.setrecursionlimit',
          source: 'Python',
          note: 'Peringatan tentang batas yang terlalu tinggi',
        },
        {
          label: 'RecursionError',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#RecursionError',
          source: 'Python',
        },
        {
          label: 'Built-in Functions: isinstance',
          href: 'https://docs.python.org/3.14/builtins/functions.html#isinstance',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'praktik-fungsi',
    'Praktik: Kasir dengan Fungsi',
    15,
    'Memecah kasir dari sub-bab 3.6 menjadi fungsi kecil dengan menu di satu dict, menguji setiap jalannya, menguji fungsi tanpa keyboard dengan assert, membuat file yang bisa dijalankan sekaligus di-import, dan memakai ulang aturan diskon di program lain.',
    [
      p(
        'Kasir dari sub-bab 3.6 sudah dipakai sebulan di Bandung. Bu Rina kini meminta dua hal. Daftar menu harus mudah diubah tanpa menyentuh logika kasir, dan aturan diskon member harus dipakai juga oleh program pesan antar yang sedang disiapkan Dimas. Pada program lama, keduanya tertanam di tengah satu perulangan panjang.',
      ),
      p(
        'Sub-bab praktik ini menyusun ulang kasir dengan semua alat dari bab ini. Menu dipindah ke satu dict seperti di sub-bab 4.3, setiap tugas dipindah ke fungsi kecil dengan nama yang jelas, lalu fungsi-fungsi itu diuji tanpa mengetik apa pun di keyboard. Di akhir, aturan diskon yang sama dipakai program kedua tanpa disalin satu baris pun.',
      ),

      terms(
        {
          term: 'refactoring',
          meaning:
            'Menyusun ulang kode tanpa mengubah hasilnya. Kasir di sub-bab ini harus menghitung total, diskon, dan bayar yang sama persis dengan versi sub-bab 3.6 untuk pesanan yang sama.',
        },
        {
          term: 'module (modul)',
          meaning:
            'Setiap file `.py` adalah modul, dan nama modulnya adalah nama file tanpa `.py`. File `kasir_fungsi.py` adalah modul bernama `kasir_fungsi`.',
        },
        {
          term: '`import`',
          meaning:
            'Memakai fungsi atau nilai dari modul lain. `from kasir_fungsi import format_rupiah` mengambil fungsi `format_rupiah` dari `kasir_fungsi.py`. Tutorial resmi menyebut Python memeriksa modul bawaan lebih dulu, lalu mencari file-nya di daftar folder yang diawali folder tempat script yang dijalankan berada.',
        },
        {
          term: '`__name__`',
          meaning:
            'Variabel yang dibuat Python di setiap modul. Isinya `"__main__"` bila file itu dijalankan langsung, dan nama modulnya bila file itu di-import dari file lain.',
        },
        {
          term: '`assert`',
          meaning:
            'Pernyataan yang memeriksa sebuah syarat. Bila syaratnya benar, tidak terjadi apa-apa. Bila salah, program berhenti dengan `AssertionError`, ditambah pesan bila ada.',
        },
        {
          term: 'test (uji)',
          meaning:
            'Kode yang memeriksa apakah kode lain bekerja benar, dengan membandingkan hasilnya dengan hasil hitungan tangan. Uji bisa dijalankan ulang kapan saja, misalnya setiap kali aturan diskon diubah.',
        },
      ),

      h2('1. Dari satu perulangan panjang menjadi fungsi kecil'),
      table(
        ['Fungsi', 'Tugasnya', 'Membaca keyboard?'],
        [
          ['`format_rupiah(nilai)`', 'Angka menjadi teks dengan titik ribuan', 'Tidak'],
          ['`persen_diskon(total, member)`', 'Persen diskon menurut tingkat total', 'Tidak'],
          ['`minta_jumlah(nama)`', 'Menanyakan jumlah sampai ketikannya sah', 'Ya'],
          ['`catat_pesanan()`', 'Mengumpulkan pesanan sampai kasir mengetik selesai', 'Ya'],
          [
            '`cetak_struk(pesanan, member)`',
            'Menghitung dan mencetak rincian, diskon, dan bayar',
            'Tidak',
          ],
          ['`jalankan_kasir()`', 'Menyusun semuanya menjadi satu alur', 'Ya, lewat fungsi lain'],
        ],
      ),
      p(
        'Kolom terakhir penting untuk bagian 4. Fungsi yang tidak membaca keyboard bisa diuji dengan memanggilnya langsung dan memeriksa hasilnya, tanpa ada orang yang mengetik. Karena itu Dimas sengaja memisahkan perhitungan diskon dari pertanyaan member, dan pemformatan angka dari pencetakan struk.',
      ),

      h2('2. Program lengkap'),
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


        def format_rupiah(nilai):
            """Ubah angka menjadi teks dengan titik ribuan, misalnya 54000 menjadi 54.000."""
            return f"{nilai:,}".replace(",", ".")


        def persen_diskon(total, member):
            """Persen diskon member menurut tingkat total belanja."""
            if not member:
                return 0
            if total >= 200000:
                return 15
            if total >= 100000:
                return 10
            if total >= 50000:
                return 5
            return 0


        def minta_jumlah(nama):
            """Tanyakan jumlah sampai kasir mengetik angka lebih dari nol."""
            while True:
                teks = input(f"Jumlah {nama}: ").strip()
                if teks.isdigit() and int(teks) > 0:
                    return int(teks)
                print("Jumlah harus angka lebih dari nol")


        def catat_pesanan():
            """Kumpulkan pesanan sampai kasir mengetik selesai."""
            pesanan = []
            while True:
                kode = input("Kode menu: ").strip().upper()
                if kode == "SELESAI":
                    return pesanan
                if kode not in MENU:
                    print(f"Kode {kode} tidak dikenal")
                    continue
                nama, harga = MENU[kode]
                pesanan.append((nama, minta_jumlah(nama), harga))


        def cetak_struk(pesanan, member):
            """Cetak rincian, diskon, dan jumlah bayar."""
            total = sum(jumlah * harga for _, jumlah, harga in pesanan)
            persen = persen_diskon(total, member)
            potongan = total * persen // 100
            for nama, jumlah, harga in pesanan:
                print(f"{nama:<12}{jumlah:>3}{format_rupiah(jumlah * harga):>15}")
            print("-" * 30)
            print(f"{'Total':<18}{format_rupiah(total):>12}")
            print(f"{'Diskon ' + str(persen) + '%':<18}{format_rupiah(potongan):>12}")
            print(f"{'Bayar':<18}{format_rupiah(total - potongan):>12}")


        def jalankan_kasir():
            print("KASIR KOPI PAGI")
            pesanan = catat_pesanan()
            member = input("Member? (y/n): ").strip().lower() == "y"
            cetak_struk(pesanan, member)


        if __name__ == "__main__":
            jalankan_kasir()
        `,
        { filename: 'kasir_fungsi.py' },
      ),
      p(
        'Bandingkan dengan kasir di sub-bab 3.6. Tujuh `case` yang hampir sama kini menjadi tujuh baris dict `MENU`, sehingga menambah menu cukup dengan satu baris. `MENU` ditulis huruf besar karena ia konstanta yang dibaca beberapa fungsi, seperti di sub-bab 5.3. `persen_diskon` memakai `return` lebih awal dari sub-bab 5.1, dan `catat_pesanan` mengumpulkan pesanan sebagai list berisi tuple nama, jumlah, dan harga, seperti di sub-bab 4.2.',
      ),
      p(
        '`minta_jumlah` memperbaiki satu kekurangan versi lama. Di sub-bab 3.6, jumlah yang salah membuat kasir harus mengetik ulang kode menunya. Kini `while True` di dalam `minta_jumlah` terus bertanya sampai jumlahnya sah, lalu `return` sekaligus mengakhiri perulangan dan fungsinya. `cetak_struk` menghitung total dengan generator expression dari sub-bab 4.5, dan garis bawah di `for _, jumlah, harga` adalah nama kebiasaan dari sub-bab 4.2 untuk nilai yang tidak dipakai. Dua baris terakhir file dibahas di bagian 4. Untuk sekarang, cukup ketahui bahwa keduanya menjalankan kasir saat file ini dijalankan langsung.',
      ),

      h2('3. Menjalankan dan memeriksa setiap jalan'),
      code(
        'text',
        `
        $ python3 kasir_fungsi.py
        KASIR KOPI PAGI
        Kode menu: KP-03
        Jumlah Latte: 2
        Kode menu: mk-02
        Jumlah Croissant: nol
        Jumlah harus angka lebih dari nol
        Jumlah Croissant: 1
        Kode menu: XX-99
        Kode XX-99 tidak dikenal
        Kode menu: KP-01
        Jumlah Kopi susu: 3
        Kode menu: selesai
        Member? (y/n): y
        Latte         2         44.000
        Croissant     1         20.000
        Kopi susu     3         54.000
        ------------------------------
        Total                  118.000
        Diskon 10%              11.800
        Bayar                  106.200
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      table(
        ['Yang diuji', 'Ketikan', 'Hasil yang diharapkan', 'Terbukti di transkrip'],
        [
          ['Happy path', 'KP-03 dengan jumlah 2', 'Latte dicatat 44.000', 'Ya'],
          ['Normalisasi huruf kecil', 'mk-02', 'Dikenali sebagai Croissant', 'Ya'],
          ['Jumlah bukan angka', 'nol', 'Ditanya ulang untuk menu yang sama', 'Ya'],
          ['Kode tidak dikenal', 'XX-99', 'Ditolak, program lanjut', 'Ya'],
          ['Tingkat diskon member', 'Total 118.000, member', '10 persen, potongan 11.800', 'Ya'],
        ],
      ),
      p(
        'Angkanya sama persis dengan uji di sub-bab 3.6, total 118.000 dengan diskon 11.800 dan bayar 106.200, karena aturannya memang tidak berubah. Bedanya ada di ketikan nol. Kasir tidak perlu mengetik ulang MK-02, karena `minta_jumlah` langsung bertanya lagi untuk Croissant. Rincian setiap menu kini dicetak bersama struk, bukan setiap kali menu dicatat.',
      ),

      h2('4. Menguji fungsi tanpa keyboard'),
      p(
        'Menjalankan kasir dan mengetik semua kemungkinan setiap kali aturan diskon berubah sangat melelahkan. Dimas menulis file kedua yang memanggil fungsi-fungsinya langsung dan memeriksa hasilnya dengan `assert`.',
      ),
      code(
        'python',
        `
        from kasir_fungsi import format_rupiah, persen_diskon

        assert format_rupiah(54000) == "54.000"
        assert format_rupiah(1250000) == "1.250.000"
        assert persen_diskon(49999, True) == 0
        assert persen_diskon(50000, True) == 5
        assert persen_diskon(100000, True) == 10
        assert persen_diskon(200000, True) == 15
        assert persen_diskon(250000, False) == 0
        print("Semua uji lulus")
        `,
        { filename: 'uji_kasir.py' },
      ),
      code(
        'text',
        `
        $ python3 uji_kasir.py
        Semua uji lulus
        $ ls
        __pycache__  kasir_fungsi.py  uji_kasir.py
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris `from kasir_fungsi import format_rupiah, persen_diskon` mengambil dua fungsi dari modul `kasir_fungsi`. Setiap `assert` memeriksa satu hasil yang sudah dihitung dengan tangan. Bila semuanya benar, tidak terjadi apa-apa, dan baris terakhir mencetak Semua uji lulus. Perhatikan angka yang diuji, 49.999 dan 50.000 berdampingan, karena bug diskon paling sering bersembunyi tepat di batas tingkat, seperti edge case di sub-bab 3.6.',
      ),
      p(
        'Perintah `ls` memperlihatkan folder baru, `__pycache__`. Tutorial resmi menjelaskan bahwa Python menyimpan versi terjemahan setiap modul yang di-import di folder itu supaya lain kali lebih cepat dimuat, dan menyebut prosesnya sepenuhnya otomatis. Kamu tidak perlu mengurus folder itu, dan Python Menengah membahasnya lebih lanjut.',
      ),
      p(
        'Masih ada satu pertanyaan. Tutorial resmi menyebut pernyataan di tingkat teratas sebuah modul dijalankan saat modul itu pertama kali di-import. Lalu kenapa kasirnya tidak ikut berjalan dan menanyakan kode menu? Jawabannya ada di variabel `__name__`.',
      ),
      code(
        'python',
        `
        print("__name__ berisi", __name__)
        `,
        { filename: 'cek_nama.py' },
      ),
      code(
        'python',
        `
        import cek_nama

        print("Selesai mengimpor")
        `,
        { filename: 'impor_nama.py' },
      ),
      code(
        'text',
        `
        $ python3 cek_nama.py
        __name__ berisi __main__
        $ python3 impor_nama.py
        __name__ berisi cek_nama
        Selesai mengimpor
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Saat `cek_nama.py` dijalankan langsung, `__name__` berisi `__main__`. Saat file yang sama di-import dari file lain, `__name__` berisi nama modulnya, `cek_nama`, dan `print` di dalamnya tetap ikut berjalan. Dokumentasi resmi modul `__main__` menjelaskan aturan yang sama. Karena itu `if __name__ == "__main__":` di akhir `kasir_fungsi.py` hanya benar saat kasir dijalankan langsung. Saat di-import oleh `uji_kasir.py`, syaratnya salah, `jalankan_kasir()` tidak dipanggil, dan yang terambil hanya fungsi-fungsinya.',
      ),

      h2('5. Saat uji gagal'),
      p(
        'Uji yang tidak pernah bisa gagal tidak membuktikan apa-apa. Dimas sengaja menulis satu uji dengan harapan yang salah untuk melihat rupa kegagalannya.',
      ),
      code(
        'python',
        `
        from kasir_fungsi import persen_diskon

        assert persen_diskon(100000, True) == 5, "batas 100.000 seharusnya 10 persen"
        print("Semua uji lulus")
        `,
        { filename: 'uji_gagal.py' },
      ),
      code(
        'text',
        `
        $ python3 uji_gagal.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/uji_gagal.py", line 3, in <module>
            assert persen_diskon(100000, True) == 5, "batas 100.000 seharusnya 10 persen"
                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        AssertionError: batas 100.000 seharusnya 10 persen
        $ python3 -O uji_gagal.py
        Semua uji lulus
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`assert` menerima pesan opsional sesudah koma, dan pesan itu muncul di baris terakhir traceback. Tanda topi menunjuk seluruh perbandingan yang bernilai salah. Bila uji gagal, ada dua kemungkinan, kodenya salah atau harapannya salah. Di sini harapannya yang salah, karena aturan Bu Rina memang memberi 10 persen untuk total 100.000. Selalu periksa keduanya sebelum mengubah kode.',
      ),
      p(
        'Perintah kedua menjalankan file yang sama dengan pilihan `-O`, dan ujinya lulus padahal harapannya salah. Dokumentasi resmi pernyataan `assert` menyebut tidak ada kode yang dibuat untuk `assert` bila optimasi diminta, dan `-O` adalah cara memintanya. Karena itu `assert` hanya untuk uji dan pemeriksaan selama pengembangan, tidak pernah untuk menolak ketikan pengguna. Untuk ketikan, pakai `if` seperti di `minta_jumlah`.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis dua `assert` untuk batas 200.000 milik member, tepat di bawahnya dan tepat di batasnya. Hitung dulu dengan tangan persen yang seharusnya. Lalu jalankan kasir untuk sepuluh Teh tarik oleh seorang member dan tebak struknya.',
      ),
      code(
        'python',
        `
        from kasir_fungsi import persen_diskon

        assert persen_diskon(199999, True) == 10
        assert persen_diskon(200000, True) == 15
        print("Uji batas 200.000 lulus")
        `,
        { filename: 'uji_batas.py' },
      ),
      code(
        'text',
        `
        $ python3 uji_batas.py
        Uji batas 200.000 lulus
        $ python3 kasir_fungsi.py
        KASIR KOPI PAGI
        Kode menu: TH-01
        Jumlah Teh tarik: 10
        Kode menu: selesai
        Member? (y/n): y
        Teh tarik    10        120.000
        ------------------------------
        Total                  120.000
        Diskon 10%              12.000
        Bayar                  108.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '199.999 masih di tingkat 100.000, sehingga diskonnya 10 persen, dan 200.000 tepat masuk tingkat 15 persen karena syaratnya memakai `>=`. Sepuluh Teh tarik berharga 120.000, masuk tingkat 10 persen, sehingga potongannya 12.000 dan bayarnya 108.000. Bila tebakanmu cocok untuk keduanya, kamu sudah bisa membaca aturan diskon seperti Python membacanya.',
      ),

      h2('Rangkuman'),
      ul(
        'Pisahkan data dari logika. Menu di satu dict membuat perubahan harga tidak menyentuh perulangan dan diskon.',
        'Pecah program menjadi fungsi kecil yang masing-masing punya satu tugas, dan pisahkan fungsi yang menghitung dari fungsi yang membaca keyboard.',
        'Uji fungsi dengan `assert` terhadap hasil hitungan tangan, termasuk tepat di batas setiap aturan.',
        '`if __name__ == "__main__":` membuat file bisa dijalankan langsung sekaligus di-import tanpa menjalankan programnya.',
        '`assert` dibuang saat Python dijalankan dengan `-O`, sehingga hanya cocok untuk uji, bukan untuk memeriksa ketikan pengguna.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Program pesan antar yang diminta Bu Rina menerima pesanan dari aplikasi chat, bukan dari kasir. Pesanannya sudah berupa daftar kode dan jumlah, dan setiap pengiriman dikenai ongkir tetap 10.000. Aturan diskon member harus sama persis dengan kasir. Dimas tidak menyalin `persen_diskon`, melainkan meng-import-nya.',
      ),
      code(
        'python',
        `
        from kasir_fungsi import MENU, format_rupiah, persen_diskon

        ONGKIR = 10000
        pesanan = [("KP-03", 3), ("MK-02", 2)]

        total = 0
        for kode, jumlah in pesanan:
            nama, harga = MENU[kode]
            total += jumlah * harga
        persen = persen_diskon(total, True)
        bayar = total - total * persen // 100 + ONGKIR
        print(f"Belanja {format_rupiah(total)}, diskon {persen}%, ongkir {format_rupiah(ONGKIR)}")
        print(f"Bayar {format_rupiah(bayar)}")
        `,
        { filename: 'pesan_antar.py' },
      ),
      code(
        'text',
        `
        $ python3 pesan_antar.py
        Belanja 106.000, diskon 10%, ongkir 10.000
        Bayar 105.400
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Belanjanya tiga Latte dan dua Croissant, 66.000 ditambah 40.000 sama dengan 106.000. Total itu masuk tingkat 100.000, sehingga diskonnya 10 persen atau 10.600, lalu ongkir ditambahkan sesudah diskon, dan bayarnya 105.400. `MENU` pun ikut di-import, sehingga harga di kasir dan di pesan antar tidak mungkin berbeda.',
      ),
      p(
        'Bila bulan depan Bu Rina mengubah tingkat diskon, Dimas cukup mengubah `persen_diskon` di satu tempat, menambah `assert` untuk batas barunya, dan kedua program langsung memakai aturan baru. Seandainya fungsinya disalin, aturan yang sama akan tertulis di dua program dan lambat laun berbeda.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Sebelum mengenal `if __name__ == "__main__":`, Dimas sempat menulis baris percobaan langsung di bawah fungsi diskonnya. Ini versi kecil dari kejadian itu.',
      ),
      code(
        'python',
        `
        def persen_diskon(total, member):
            if not member:
                return 0
            if total >= 100000:
                return 10
            return 0

        print("Coba:", persen_diskon(150000, True))
        `,
        { filename: 'diskon.py' },
      ),
      code(
        'python',
        `
        from diskon import persen_diskon

        print("Diskon meja 3:", persen_diskon(80000, True))
        `,
        { filename: 'struk.py' },
      ),
      code(
        'text',
        `
        $ python3 struk.py
        Coba: 10
        Diskon meja 3: 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris `Coba: 10` tidak diminta siapa pun. Ia berasal dari `print` percobaan di `diskon.py`, yang ikut dijalankan saat `struk.py` meng-import modul itu. Pada kasir sungguhan, gejalanya lebih mengganggu. Bila `jalankan_kasir()` ditulis tanpa `if`, menjalankan `uji_kasir.py` langsung memunculkan KASIR KOPI PAGI dan pertanyaan kode menu, lalu menunggu ketikan. Perbaikannya, pindahkan baris percobaan ke bawah `if __name__ == "__main__":`.',
      ),
      code(
        'python',
        `
        def persen_diskon(total, member):
            if not member:
                return 0
            if total >= 100000:
                return 10
            return 0

        if __name__ == "__main__":
            print("Coba:", persen_diskon(150000, True))
        `,
        { filename: 'diskon.py' },
      ),
      code(
        'text',
        `
        $ python3 struk.py
        Diskon meja 3: 0
        $ python3 diskon.py
        Coba: 10
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kini `struk.py` hanya mencetak barisnya sendiri, dan baris percobaan tetap bisa dijalankan dengan menjalankan `diskon.py` langsung.',
      ),
      code(
        'python',
        `
        from kasir_fungsi import format_rupia

        print(format_rupia(54000))
        `,
        { filename: 'uji_ketik.py' },
      ),
      code(
        'text',
        `
        $ python3 uji_ketik.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/uji_ketik.py", line 1, in <module>
            from kasir_fungsi import format_rupia
        ImportError: cannot import name 'format_rupia' from 'kasir_fungsi' (/home/dimas/belajar-python/kasir_fungsi.py). Did you mean: 'format_rupiah'?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`ImportError` di sini berarti modulnya ditemukan, tetapi nama yang diminta tidak ada di dalamnya. Pesannya menyebut path file modul yang dibaca dan menebak nama yang dimaksud.',
      ),
      code(
        'python',
        `
        import kasir_fungsii
        `,
        { filename: 'uji_modul.py' },
      ),
      code(
        'text',
        `
        $ python3 uji_modul.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/uji_modul.py", line 1, in <module>
            import kasir_fungsii
        ModuleNotFoundError: No module named 'kasir_fungsii'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`ModuleNotFoundError` berarti file modulnya sendiri tidak ditemukan, dan kali ini tidak ada saran. Periksa ejaan nama file, dan pastikan kedua file berada di folder yang sama. Nama file modul juga harus berupa nama Python yang sah. File bernama `kasir-fungsi.py` tidak bisa di-import, karena `import kasir-fungsi` ditolak dengan `SyntaxError`, sehingga pakai garis bawah, bukan tanda hubung.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Baris percobaan muncul saat sebuah modul di-import',
            'Kode di tingkat teratas modul ikut berjalan saat di-import',
            'Pindahkan ke bawah `if __name__ == "__main__":`',
          ],
          [
            'Uji tiba-tiba menanyakan kode menu',
            '`jalankan_kasir()` dipanggil tanpa `if __name__ == "__main__":`',
            'Tulis pemanggilannya di dalam `if` itu',
          ],
          [
            "`ImportError: cannot import name 'format_rupia' from 'kasir_fungsi'`",
            'Nama yang di-import salah ketik',
            'Ikuti saran Did you mean',
          ],
          [
            "`ModuleNotFoundError: No module named 'kasir_fungsii'`",
            'Nama modul salah, atau file berada di folder lain',
            'Periksa ejaan dan foldernya',
          ],
          [
            '`AssertionError` dengan pesanmu sendiri',
            'Kodenya atau harapan ujinya yang salah',
            'Hitung ulang dengan tangan sebelum mengubah kode',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menguji hanya dengan menjalankan program dan mengetik',
            'Hasilnya terlihat langsung di layar',
            'Setiap perubahan aturan harus diuji ulang dengan mengetik semua kemungkinan, dan biasanya ada yang terlewat',
          ],
          [
            'Memakai `assert` untuk menolak ketikan pengguna',
            'Programnya berhenti bila ketikannya salah',
            'Dengan `-O`, semua `assert` dibuang dan ketikan yang salah lolos',
          ],
          [
            'Menyalin fungsi diskon ke program kedua',
            'Lebih cepat daripada memikirkan import',
            'Dua salinan aturan lambat laun berbeda, dan pelanggan mendapat diskon berbeda di kasir dan pesan antar',
          ],
          [
            'Mencampur `input` dengan perhitungan di satu fungsi',
            'Semua langkahnya berurutan dan jelas',
            'Fungsi itu tidak bisa diuji tanpa orang yang mengetik',
          ],
        ],
      ),
      p(
        'Baris ketiga tabel adalah alasan utama fungsi ada. Bab ini dimulai dengan kop struk yang disalin ke banyak tempat dan satu salinan yang terlewat. Kasir dan pesan antar adalah masalah yang sama dalam skala lebih besar. Setiap kali kamu akan menyalin kode yang sudah ada, tanyakan apakah kode itu sebaiknya menjadi fungsi yang dipakai bersama.',
      ),
      callout(
        'tip',
        'Tulis uji untuk setiap batas aturan',
        'Setiap aturan yang berbunyi paling sedikit atau di atas punya batas, dan batas adalah tempat bug paling sering bersembunyi. Untuk setiap batas, tulis satu `assert` tepat di batasnya dan satu tepat di bawahnya, seperti 49.999 dan 50.000. Python Mahir memperkenalkan pytest, tool uji yang membuat pola ini lebih rapi.',
      ),

      references(
        {
          label: 'Modules',
          href: 'https://docs.python.org/3.14/tutorial/modules.html',
          source: 'Python',
          note: 'Modul sebagai file, import, dan pernyataan yang dijalankan saat import pertama',
        },
        {
          label: 'Executing modules as scripts',
          href: 'https://docs.python.org/3.14/tutorial/modules.html#executing-modules-as-scripts',
          source: 'Python',
        },
        {
          label: '"Compiled" Python files',
          href: 'https://docs.python.org/3.14/tutorial/modules.html#compiled-python-files',
          source: 'Python',
          note: 'Folder __pycache__',
        },
        {
          label: '__main__ — Top-level code environment',
          href: 'https://docs.python.org/3.14/library/__main__.html#name-main',
          source: 'Python',
        },
        {
          label: 'The assert statement',
          href: 'https://docs.python.org/3.14/reference/simple_stmts.html#the-assert-statement',
          source: 'Python',
          note: 'Tidak ada kode untuk assert saat optimasi diminta',
        },
      ),
    ],
  ),
];
