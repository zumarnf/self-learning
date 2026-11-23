import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Mahir — Chapter 3, five lessons.
 *
 * Type hints and the mypy type checker: what an annotation is and what Python does with it at
 * runtime, running mypy 2.4.1, the types of collections and callables, generics and protocols,
 * and a practice lesson that annotates the daily report program from Python Menengah 5.4 until
 * mypy --strict is clean.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python. mypy comes from the image's
 * /opt/mahir venv (K19), except the install transcript in 3.2, which talks to PyPI (K15).
 */
export const lessons: LessonDraft[] = [
  written(
    'anotasi-tipe',
    'Anotasi Tipe dan Type Hints',
    12,
    'Menulis anotasi tipe untuk parameter, nilai kembali, dan variabel, tipe koleksi bawaan seperti list[str] dan dict[str, int], int | None untuk nilai yang boleh kosong, kenapa Python tidak memeriksa anotasi saat program berjalan, anotasi yang ditunda di Python 3.14 sehingga forward reference tidak perlu string, dan cara membacanya dengan annotationlib.',
    [
      p(
        'Kuis Bab 4 Python Menengah memperlihatkan dataclass yang menerima teks lima belas ribu untuk field `harga: int` tanpa protes. Dimas mengira tulisan `: int` itu semacam pemeriksaan, ternyata Python membiarkannya lewat. Ia mulai bertanya, kalau tidak diperiksa, untuk apa anotasi itu ditulis.',
      ),
      p(
        'Dokumentasi modul `typing` menjawabnya di kalimat pertama. Python tidak menegakkan anotasi tipe saat program berjalan, dan anotasi itu dipakai oleh alat lain seperti type checker dan editor. Sub-bab ini membahas cara menulis anotasi dan apa yang Python lakukan dengannya, termasuk perubahan besar di Python 3.14. Sub-bab 3.2 memasang alat yang benar-benar memeriksanya, yaitu mypy, menepati janji sub-bab 4.5 Python Menengah.',
      ),

      terms(
        {
          term: 'anotasi tipe (type annotation)',
          meaning:
            'Keterangan jenis data yang ditulis sesudah titik dua di parameter atau variabel, seperti `harga: int`, dan sesudah panah untuk nilai kembali, seperti `-> int`.',
        },
        {
          term: 'type hint',
          meaning:
            'Sebutan lain untuk anotasi tipe, karena sifatnya petunjuk bagi pembaca dan alat. Python sendiri tidak memaksakannya.',
        },
        {
          term: 'type checker',
          meaning:
            'Program yang membaca kode tanpa menjalankannya, lalu melaporkan pemakaian yang bertentangan dengan anotasi. mypy, yang dipakai mulai sub-bab 3.2, adalah salah satunya.',
        },
        {
          term: 'union',
          meaning:
            'Tipe yang boleh berupa salah satu dari beberapa tipe, ditulis dengan garis tegak, seperti `int | None` untuk angka yang boleh kosong.',
        },
        {
          term: 'forward reference',
          meaning:
            'Anotasi yang menyebut nama yang baru didefinisikan lebih bawah di file, seperti class yang ditulis sesudah fungsi yang memakainya.',
        },
      ),

      h2('1. Anotasi parameter dan nilai kembali'),
      code(
        'python',
        `
        def subtotal(harga: int, jumlah: int) -> int:
            """Harga satu menu dikali jumlahnya."""
            return harga * jumlah


        print(subtotal(18000, 2))
        print(subtotal("18000", 2))
        print(subtotal.__annotations__)
        `,
        { filename: 'anotasi.py' },
      ),
      code(
        'text',
        `
        $ python anotasi.py
        36000
        1800018000
        {'harga': <class 'int'>, 'jumlah': <class 'int'>, 'return': <class 'int'>}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Anotasi `harga: int` dan `-> int` menyatakan bahwa `subtotal` menerima dua int dan memberi int. Pemanggilan kedua melanggarnya dengan teks, dan Python tetap menjalankannya. Hasilnya bukan error, melainkan teks 18000 yang diulang dua kali, karena teks yang dikali angka berarti diulang, seperti di sub-bab 2.6 Python Dasar. Bug seperti ini yang ingin ditangkap type checker sebelum program dijalankan.',
      ),
      p(
        'Anotasi tetap disimpan dan bisa dibaca, di sini lewat atribut `__annotations__` milik fungsi. Isinya dict dari nama parameter ke tipenya, dengan kunci khusus `return` untuk nilai kembali. Editor dan type checker membaca keterangan ini, sedangkan Python sendiri tidak pernah memakainya untuk memeriksa argumen.',
      ),

      h2('2. Anotasi variabel dan tipe koleksi'),
      code(
        'python',
        `
        import sys
        from annotationlib import get_annotations

        total: int = 0
        kode_menu: list[str] = ["KP-01", "MK-05"]
        harga: dict[str, int] = {"KP-01": 18000, "MK-05": 15000}
        pesanan: tuple[str, int] = ("KP-01", 2)
        meja_aktif: set[int] = {1, 3, 5}
        diskon: int

        for kode in kode_menu:
            total += harga[kode]
        print(total)
        print(get_annotations(sys.modules[__name__]))
        `,
        { filename: 'variabel.py' },
      ),
      code(
        'text',
        `
        $ python variabel.py
        33000
        {'total': <class 'int'>, 'kode_menu': list[str], 'harga': dict[str, int], 'pesanan': tuple[str, int], 'meja_aktif': set[int], 'diskon': <class 'int'>}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Variabel juga bisa dianotasi, dengan atau tanpa nilai awal. Untuk koleksi, isi kurung siku menyebut tipe isinya. `list[str]` berarti list berisi teks, `dict[str, int]` berarti dict dengan kunci teks dan nilai int, `tuple[str, int]` berarti tuple berisi tepat dua isi dengan tipe itu, dan `set[int]` berarti set berisi int. Bentuk ini memakai class bawaan langsung, tanpa perlu meng-import apa pun.',
      ),
      p(
        "`diskon: int` tanpa nilai hanya mencatat anotasi, tanpa membuat variabel. Ia tetap muncul di daftar anotasi, tetapi memakai `diskon` sebelum diberi nilai memunculkan `NameError`, seperti yang diperlihatkan bagian Saat error-nya muncul. Daftar anotasi tingkat modul dibaca dengan `annotationlib.get_annotations`, fungsi yang disarankan dokumentasi What's New Python 3.14.",
      ),

      h2('3. Nilai yang boleh kosong'),
      code(
        'python',
        `
        def cari_harga(kode: str, menu: dict[str, int]) -> int | None:
            """Harga menu, atau None bila kodenya tidak ada."""
            return menu.get(kode)


        def cetak_struk(meja: int, catatan: str | None = None) -> None:
            baris = f"struk meja {meja}"
            if catatan is not None:
                baris = f"{baris}, {catatan}"
            print(baris)


        MENU = {"KP-01": 18000}
        print(cari_harga("KP-01", MENU), cari_harga("XX-99", MENU))
        cetak_struk(3)
        cetak_struk(5, "tanpa gula")
        print(cetak_struk.__annotations__)
        `,
        { filename: 'union.py' },
      ),
      code(
        'text',
        `
        $ python union.py
        18000 None
        struk meja 3
        struk meja 5, tanpa gula
        {'meja': <class 'int'>, 'catatan': str | None, 'return': None}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`int | None` berarti hasilnya int atau None, sesuai `dict.get` yang memberi None untuk kunci yang tidak ada. Anotasi ini memberi tahu pemanggil bahwa mereka wajib memeriksa None sebelum memakai hasilnya. `cetak_struk` memakai `str | None = None` untuk parameter yang boleh tidak diisi, dan `-> None` untuk fungsi yang tidak mengembalikan apa pun, seperti fungsi yang hanya mencetak.',
      ),
      p(
        'Garis tegak di antara tipe ditulis seperti operator atau, dan baris terakhir memperlihatkan Python menyimpannya sebagai `str | None`. Kode lama sering menulis `Optional[str]` dari modul `typing` untuk arti yang sama. Keduanya setara, dan bentuk dengan garis tegak lebih ringkas.',
      ),

      h2('4. Anotasi yang ditunda di Python 3.14'),
      code(
        'python',
        `
        from annotationlib import Format, get_annotations


        class Pesanan:
            def __init__(self, meja: int) -> None:
                self.meja = meja
                self.item: list[Menu] = []

            def tambah(self, menu: Menu) -> None:
                self.item.append(menu)


        class Menu:
            def __init__(self, nama: str, harga: int) -> None:
                self.nama = nama
                self.harga = harga


        pesanan = Pesanan(3)
        pesanan.tambah(Menu("Kopi susu", 18000))
        print(len(pesanan.item), "item")
        print(get_annotations(Pesanan.tambah))
        print(get_annotations(Pesanan.tambah, format=Format.STRING))
        `,
        { filename: 'tertunda.py' },
      ),
      code(
        'text',
        `
        $ python tertunda.py
        1 item
        {'menu': <class '__main__.Menu'>, 'return': None}
        {'menu': 'Menu', 'return': 'None'}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        "`Pesanan.tambah` memakai `Menu` sebagai anotasi, padahal class `Menu` baru didefinisikan sesudahnya. What's New Python 3.14 menyebut anotasi tidak lagi dievaluasi saat definisi, melainkan disimpan dan baru dievaluasi saat dibutuhkan, sehingga forward reference tidak perlu ditulis sebagai string lagi. Python 3.12 menolak program yang sama dengan `NameError` saat membaca definisi class `Pesanan`, terbukti dengan menjalankannya.",
      ),
      p(
        "Modul baru `annotationlib` membaca anotasi yang tertunda itu. Format bawaannya memberi class `Menu` sungguhan, sedangkan `Format.STRING` memberi teks seperti yang tertulis di kode. Kode lama sering diawali `from __future__ import annotations` untuk tujuan yang sama, dan What's New Python 3.14 menyebut pernyataan itu kini usang dan akan dihapus di versi mendatang, paling cepat setelah masa dukungan Python 3.13 berakhir pada 2029.",
      ),

      h2('Coba sendiri'),
      p(
        'Tebak dua baris yang dicetak program berikut. Apakah pemanggilan kedua memunculkan error?',
      ),
      code(
        'python',
        `
        def kali_dua(teks: int) -> int:
            return teks * 2


        print(kali_dua(21))
        print(kali_dua("KP"))
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        42
        KPKP
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tidak ada error. Anotasi `teks: int` tidak diperiksa saat program berjalan, sehingga `kali_dua("KP")` menjalankan `"KP" * 2` dan memberi KPKP. Nama parameter `teks` yang dianotasi int juga memperlihatkan bahwa anotasi dan nama bisa saling bertentangan tanpa Python peduli.',
      ),

      h2('Rangkuman'),
      ul(
        'Anotasi ditulis sesudah titik dua untuk parameter dan variabel, dan sesudah panah untuk nilai kembali.',
        'Python menyimpan anotasi tetapi tidak memeriksanya saat program berjalan. Pemeriksaannya tugas type checker.',
        'Tipe koleksi ditulis dengan class bawaan dan kurung siku, seperti `list[str]` dan `dict[str, int]`.',
        '`int | None` menyatakan nilai yang boleh kosong, dan `-> None` untuk fungsi yang tidak mengembalikan apa pun.',
        'Python 3.14 menunda evaluasi anotasi, sehingga forward reference cukup ditulis apa adanya, dan anotasi dibaca dengan `annotationlib`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menambahkan anotasi ke `format_rupiah`, fungsi yang dipakai di banyak tempat sejak Python Menengah, supaya rekan kerjanya tahu fungsi itu butuh angka. `inspect.signature` memperlihatkan bentuk fungsi lengkap dengan anotasinya, seperti yang ditampilkan editor saat nama fungsi diketik.',
      ),
      code(
        'python',
        `
        import inspect


        def format_rupiah(nilai: int) -> str:
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")


        print(inspect.signature(format_rupiah))
        print(format_rupiah(54000))
        print(format_rupiah("54000"))
        `,
        { filename: 'rupiah.py' },
      ),
      code(
        'text',
        `
        $ python rupiah.py
        (nilai: int) -> str
        54.000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/rupiah.py", line 11, in <module>
            print(format_rupiah("54000"))
                  ~~~~~~~~~~~~~^^^^^^^^^
          File "/home/dimas/belajar-python/rupiah.py", line 6, in format_rupiah
            return f"{nilai:,}".replace(",", ".")
                     ^^^^^^^^^
        ValueError: Cannot specify ',' with 's'.
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Anotasinya sudah benar, dan editor menampilkannya, tetapi seseorang tetap memanggil `format_rupiah` dengan teks dari ekspor CSV. Python baru gagal di dalam fungsi, saat format ribuan dipakai untuk teks, dengan pesan yang tidak menyebut apa pun soal tipe parameter. Bug seperti ini muncul saat program dijalankan, mungkin saat Bu Rina mencetak laporan malam hari. Sub-bab 3.2 memperlihatkan mypy menemukan baris yang sama tanpa menjalankan programnya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        def subtotal(harga: Integer, jumlah: int) -> int:
            return harga * jumlah


        print(subtotal(18000, 2))
        print(subtotal.__annotations__)
        `,
        { filename: 'salah_ketik.py' },
      ),
      code(
        'text',
        `
        $ python salah_ketik.py
        36000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/salah_ketik.py", line 6, in <module>
            print(subtotal.__annotations__)
                  ^^^^^^^^^^^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/salah_ketik.py", line 1, in __annotate__
            def subtotal(harga: Integer, jumlah: int) -> int:
                                ^^^^^^^
        NameError: name 'Integer' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Anotasi `Integer` salah ketik, tetapi fungsinya tetap bisa didefinisikan dan dipanggil, karena di Python 3.14 anotasi belum dievaluasi. Kesalahannya baru muncul saat anotasi dibaca, dan traceback-nya menunjuk ke `__annotate__`, fungsi khusus tempat Python menyimpan anotasi yang tertunda. Artinya, salah ketik di anotasi tidak lagi ketahuan saat program dijalankan biasa. mypy menemukannya tanpa perlu membaca anotasi saat program berjalan.',
      ),
      code(
        'python',
        `
        diskon: int
        total: int = 54000
        print(total - diskon)
        `,
        { filename: 'tanpa_nilai.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_nilai.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tanpa_nilai.py", line 3, in <module>
            print(total - diskon)
                          ^^^^^^
        NameError: name 'diskon' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`diskon: int` tanpa tanda sama dengan hanya anotasi, bukan pembuatan variabel. Python mencatat bahwa `diskon` seharusnya int, tetapi nama itu belum menunjuk nilai apa pun. Beri nilai awal bila variabelnya dipakai, misalnya `diskon: int = 0`.',
      ),
      code(
        'python',
        `
        jumlah: int = input("Jumlah gelas: ")
        print(jumlah + 1)
        `,
        { filename: 'bukan_konversi.py' },
      ),
      code(
        'text',
        `
        $ python bukan_konversi.py
        Jumlah gelas: 2
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/bukan_konversi.py", line 2, in <module>
            print(jumlah + 1)
                  ~~~~~~~^~~
        TypeError: can only concatenate str (not "int") to str
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Anotasi `int` tidak mengubah apa pun. `input` tetap memberi teks, seperti di sub-bab 2.6 Python Dasar, sehingga `jumlah + 1` gagal karena teks tidak bisa ditambah angka. Konversinya tetap harus ditulis, `jumlah = int(input(...))`, dan anotasinya boleh menyusul.',
      ),
      code(
        'python',
        `
        total: int = 0
        print(__annotations__)
        `,
        { filename: 'anotasi_modul.py' },
      ),
      code(
        'text',
        `
        $ python anotasi_modul.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/anotasi_modul.py", line 2, in <module>
            print(__annotations__)
                  ^^^^^^^^^^^^^^^
        NameError: name '__annotations__' is not defined. Did you mean: '__annotate__'?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tutorial lama sering membaca anotasi tingkat modul dengan nama `__annotations__`. Di Python 3.14.10, nama itu tidak tersedia langsung di tingkat modul, sedangkan Python 3.12 masih mencetak dict-nya, keduanya terbukti dengan menjalankannya. Pakai `annotationlib.get_annotations` seperti di bagian 2, cara yang disarankan dokumentasi untuk Python 3.14.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Fungsi beranotasi int menerima teks tanpa error',
            'Python tidak memeriksa anotasi saat berjalan',
            'Periksa dengan mypy di sub-bab 3.2',
          ],
          [
            '`NameError` di dalam `__annotate__`',
            'Nama di anotasi salah ketik atau tidak ada',
            'Perbaiki namanya, mypy menemukannya lebih awal',
          ],
          [
            "`NameError: name 'diskon' is not defined`",
            'Variabel hanya dianotasi, belum diberi nilai',
            '`diskon: int = 0`',
          ],
          [
            '`TypeError: can only concatenate str (not "int") to str`',
            'Anotasi dikira mengubah tipe',
            'Ubah sendiri dengan `int(...)`',
          ],
          [
            "`NameError: name '__annotations__' is not defined`",
            'Membaca anotasi modul dengan cara lama di 3.14',
            '`annotationlib.get_annotations(...)`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira anotasi memeriksa argumen saat program berjalan',
            'Bahasa lain seperti TypeScript dan Java terasa begitu',
            'Python menyimpan anotasi tanpa memeriksanya, perlu type checker',
          ],
          [
            'Mengira anotasi mengubah nilai, seperti `jumlah: int = input()`',
            'Anotasinya terlihat seperti perintah',
            'Nilainya tetap teks, anotasi hanya keterangan',
          ],
          [
            'Menulis forward reference sebagai string di Python 3.14',
            'Banyak tutorial lama melakukannya',
            'Tidak salah, tetapi tidak perlu lagi sejak 3.14',
          ],
          [
            'Menganotasi semua variabel lokal',
            'Terasa lebih lengkap',
            'Type checker biasanya bisa menebak tipe variabel dari nilainya, yang dibahas di 3.2',
          ],
        ],
      ),
      p(
        'Baris pertama tabel adalah alasan bab ini membutuhkan mypy. Anotasi tanpa type checker tetap berguna sebagai dokumentasi yang dibaca editor, tetapi janji yang tertulis di sana tidak pernah ditagih. Dengan type checker, setiap pemanggilan yang melanggar anotasi dilaporkan sebelum program dijalankan.',
      ),
      callout(
        'info',
        'TypeScript dan Python',
        'Bagi yang sudah belajar TypeScript di kategori Frontend Basic, idenya mirip. Tipe di TypeScript juga hanya diperiksa saat kompilasi, lalu dibuang dari JavaScript yang dijalankan. Bedanya, Python tidak punya langkah kompilasi terpisah, sehingga pemeriksaan tipe harus dijalankan sendiri lewat type checker.',
      ),

      references(
        {
          label: 'typing: Support for type hints',
          href: 'https://docs.python.org/3.14/library/typing.html',
          source: 'Python',
          note: 'Python tidak menegakkan anotasi saat berjalan',
        },
        {
          label: 'Annotations Best Practices',
          href: 'https://docs.python.org/3.14/howto/annotations.html',
          source: 'Python',
        },
        {
          label: "What's New In Python 3.14: Deferred evaluation of annotations",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html#whatsnew314-deferred-annotations',
          source: 'Python',
        },
        {
          label: "What's New In Python 3.14: Changes in annotations",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html#whatsnew314-porting-annotations',
          source: 'Python',
          note: 'Membaca anotasi dengan annotationlib.get_annotations',
        },
        {
          label: 'annotationlib',
          href: 'https://docs.python.org/3.14/library/annotationlib.html',
          source: 'Python',
        },
        {
          label: 'Static Typing with Python',
          href: 'https://typing.python.org/en/latest/',
          source: 'Python',
        },
        {
          label: 'PEP 604: Allow writing union types as X | Y',
          href: 'https://peps.python.org/pep-0604/',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'mypy',
    'Memeriksa Tipe dengan mypy',
    14,
    'Memasang mypy 2.4.1 di venv, membaca pesan errornya beserta kode seperti arg-type, kenapa fungsi tanpa anotasi tidak diperiksa, tipe yang ditebak mypy dan reveal_type, memeriksa nilai yang boleh None, mode --strict dan --check-untyped-defs, menemukan return kosong sebelum program dijalankan, dan kapan komentar pengabai boleh dipakai.',
    [
      p(
        'Di akhir sub-bab 3.1, `format_rupiah` yang sudah dianotasi tetap menerima teks dan baru gagal saat program berjalan, dengan pesan yang tidak menyebut apa pun soal tipe. Anotasinya benar, tetapi tidak ada yang menagihnya. Dimas ingin kesalahan seperti itu ketahuan saat ia menulis kode, bukan saat Bu Rina mencetak laporan malam hari.',
      ),
      p(
        'mypy adalah type checker yang membaca kode tanpa menjalankannya, lalu membandingkan setiap pemakaian dengan anotasinya. Dokumentasi typing.python.org menyebut dokumentasi mypy relatif mudah dipahami dan lengkap. Sub-bab ini memasang mypy 2.4.1, versi yang dipilih untuk kategori ini, lalu memakainya pada contoh dari sub-bab 3.1 dan beberapa bug yang biasa lolos dari mata.',
      ),

      terms(
        {
          term: 'pemeriksaan statis (static type checking)',
          meaning:
            'Memeriksa tipe dengan membaca kode, tanpa menjalankannya. Kebalikannya, kesalahan tipe yang baru ketahuan saat program berjalan.',
        },
        {
          term: 'kode error',
          meaning:
            'Nama pendek di akhir setiap pesan mypy, seperti `[arg-type]`. Dokumentasi mypy punya daftar lengkapnya beserta contoh, dan kode ini juga dipakai untuk mengabaikan satu jenis pesan.',
        },
        {
          term: 'inferensi tipe (type inference)',
          meaning:
            'Kemampuan type checker menebak tipe variabel dari nilai pertamanya, sehingga `total = 0` dianggap int tanpa anotasi.',
        },
        {
          term: 'fungsi tanpa anotasi (dynamically typed function)',
          meaning:
            'Sebutan dokumentasi mypy untuk fungsi yang tidak punya anotasi sama sekali. Isinya tidak diperiksa secara bawaan.',
        },
        {
          term: 'type narrowing',
          meaning:
            'Penyempitan tipe oleh type checker setelah sebuah pemeriksaan, misalnya `int | None` menjadi int setelah `if harga is None` ditangani.',
        },
      ),

      h2('1. Memasang mypy'),
      code(
        'text',
        `
        $ python -m venv .venv
        $ source .venv/bin/activate
        (.venv) $ python -m pip install mypy==2.4.1
        Collecting mypy==2.4.1
          Downloading mypy-2.4.1-cp314-cp314-manylinux2014_x86_64.manylinux_2_17_x86_64.manylinux_2_28_x86_64.whl.metadata (2.4 kB)
        Collecting typing_extensions>=4.6.0 (from mypy==2.4.1)
          Downloading typing_extensions-4.16.0-py3-none-any.whl.metadata (3.3 kB)
        Collecting mypy_extensions>=1.0.0 (from mypy==2.4.1)
          Downloading mypy_extensions-1.2.0-py3-none-any.whl.metadata (1.1 kB)
        Collecting pathspec>=1.0.0 (from mypy==2.4.1)
          Downloading pathspec-1.1.1-py3-none-any.whl.metadata (14 kB)
        Collecting librt>=0.16.0 (from mypy==2.4.1)
          Downloading librt-0.17.0-cp314-cp314-manylinux2014_x86_64.manylinux_2_17_x86_64.manylinux_2_28_x86_64.whl.metadata (1.3 kB)
        Collecting ast-serialize<1.0.0,>=0.12.1 (from mypy==2.4.1)
          Downloading ast_serialize-0.13.1-cp39-abi3-manylinux_2_17_x86_64.manylinux2014_x86_64.whl.metadata (1.4 kB)
        Downloading mypy-2.4.1-cp314-cp314-manylinux2014_x86_64.manylinux_2_17_x86_64.manylinux_2_28_x86_64.whl (15.4 MB)
           ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 15.4/15.4 MB 819.1 kB/s  0:00:18
        Downloading ast_serialize-0.13.1-cp39-abi3-manylinux_2_17_x86_64.manylinux2014_x86_64.whl (1.3 MB)
           ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 1.3/1.3 MB 695.5 kB/s  0:00:01
        Downloading librt-0.17.0-cp314-cp314-manylinux2014_x86_64.manylinux_2_17_x86_64.manylinux_2_28_x86_64.whl (613 kB)
           ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 613.7/613.7 kB 866.8 kB/s  0:00:00
        Downloading mypy_extensions-1.2.0-py3-none-any.whl (5.1 kB)
        Downloading pathspec-1.1.1-py3-none-any.whl (57 kB)
        Downloading typing_extensions-4.16.0-py3-none-any.whl (45 kB)
        Installing collected packages: typing_extensions, pathspec, mypy_extensions, ast-serialize, librt, mypy
        Successfully installed ast-serialize-0.13.1 librt-0.17.0 mypy-2.4.1 mypy_extensions-1.2.0 pathspec-1.1.1 typing_extensions-4.16.0

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        (.venv) $ mypy --version
        mypy 2.4.1 (compiled: yes)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'mypy adalah library dari PyPI, jadi dipasang di venv seperti pytest di sub-bab 1.4 Python Menengah, dengan versi yang dikunci. Ia ikut memasang lima dependency, termasuk `typing_extensions` dan `mypy_extensions`. Baris compiled yes berarti mypy terpasang dalam bentuk yang sudah dikompilasi sehingga berjalan cepat. Seperti di Python Menengah, perintah berikutnya di sub-bab ini ditulis dengan awalan `(.venv)` karena venv-nya aktif, dan mulai sub-bab 3.3 ditulis tanpa awalan.',
      ),

      h2('2. Pemeriksaan pertama'),
      code(
        'python',
        `
        def format_rupiah(nilai: int) -> str:
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")


        print(format_rupiah(54000))
        print(format_rupiah("54000"))
        `,
        { filename: 'rupiah.py' },
      ),
      code(
        'text',
        `
        (.venv) $ mypy rupiah.py
        rupiah.py:7: error: Argument 1 to "format_rupiah" has incompatible type "str"; expected "int"  [arg-type]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'mypy menemukan baris 7, pemanggilan yang di sub-bab 3.1 baru gagal saat program berjalan, tanpa menjalankan satu baris pun. Setiap pesan punya bentuk yang sama, nama file dan nomor baris, jenisnya error atau note, isi pesan, lalu kode error dalam kurung siku. `arg-type` berarti argumen tidak cocok dengan tipe parameternya, dan daftar kode error di dokumentasi mypy menjelaskan setiap kode beserta contohnya. Baris terakhir merangkum berapa error di berapa file.',
      ),

      h2('3. Fungsi tanpa anotasi tidak diperiksa'),
      code(
        'python',
        `
        def subtotal(harga, jumlah):
            return harga * jumlah


        print(subtotal("18000", "2"))
        `,
        { filename: 'tanpa_anotasi.py' },
      ),
      code(
        'text',
        `
        (.venv) $ mypy tanpa_anotasi.py
        Success: no issues found in 1 source file
        (.venv) $ python tanpa_anotasi.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tanpa_anotasi.py", line 5, in <module>
            print(subtotal("18000", "2"))
                  ~~~~~~~~^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/tanpa_anotasi.py", line 2, in subtotal
            return harga * jumlah
                   ~~~~~~^~~~~~~~
        TypeError: can't multiply sequence by non-int of type 'str'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'mypy menyatakan sukses, lalu program yang sama langsung gagal. Ini bukan kesalahan mypy. Dokumentasinya menyebut fungsi tanpa anotasi dianggap dynamically typed, dan secara bawaan mypy tidak memeriksanya, bahkan bila fungsi itu dipakai dengan salah. Akibatnya, menambahkan mypy ke program lama yang belum dianotasi hampir tidak menemukan apa pun. Pemeriksaan baru bekerja pada fungsi yang sudah diberi anotasi.',
      ),

      h2('4. Tipe yang ditebak mypy'),
      code(
        'python',
        `
        from typing import reveal_type

        total = 0
        kode_menu = ["KP-01", "MK-05"]
        reveal_type(total)
        reveal_type(kode_menu)
        total = "nol"
        `,
        { filename: 'tebak.py' },
      ),
      code(
        'text',
        `
        (.venv) $ mypy tebak.py
        tebak.py:5: note: Revealed type is "int"
        tebak.py:6: note: Revealed type is "list[str]"
        tebak.py:7: error: Incompatible types in assignment (expression has type "str", variable has type "int")  [assignment]
        Found 1 error in 1 file (checked 1 source file)
        (.venv) $ python tebak.py
        Runtime type is 'int'
        Runtime type is 'list'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`total` dan `kode_menu` tidak dianotasi, tetapi mypy menebak tipenya dari nilai pertama, int dan list berisi str. Itulah alasan sub-bab 3.1 menyebut variabel lokal tidak perlu dianotasi semuanya. Setelah ditebak int, `total` tidak boleh lagi diisi teks, dan mypy melaporkannya dengan kode `assignment`. Mengganti tipe sebuah variabel di tengah jalan jarang disengaja, dan lebih sering tanda bahwa satu nama dipakai untuk dua hal.',
      ),
      p(
        '`reveal_type` meminta mypy menyebut tipe yang ditebaknya, berguna saat kamu bingung kenapa mypy protes. Dokumentasi `typing` menyebut saat program dijalankan fungsi ini mencetak tipe runtime ke stderr, sehingga tulisannya berbeda, list tanpa isi tipe. Contoh di dokumentasi itu menulis builtins.int, sedangkan mypy 2.4.1 menuliskannya int saja. Hapus `reveal_type` setelah selesai memeriksa.',
      ),

      h2('5. Nilai yang boleh None'),
      code(
        'python',
        `
        def cari_harga(kode: str, menu: dict[str, int]) -> int | None:
            return menu.get(kode)


        MENU = {"KP-01": 18000}
        harga = cari_harga("KP-01", MENU)
        print(harga * 2)
        `,
        { filename: 'cari.py' },
      ),
      code(
        'text',
        `
        (.venv) $ mypy cari.py
        cari.py:7: error: Unsupported operand types for * ("None" and "int")  [operator]
        cari.py:7: note: Left operand is of type "int | None"
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`cari_harga` dianotasi mengembalikan `int | None`, sehingga mypy tahu `harga` bisa None, dan None tidak bisa dikali. Catatan di bawahnya menyebut tipe sebenarnya. Program ini akan berjalan benar untuk KP-01, tetapi gagal untuk kode yang tidak ada di menu, dan mypy menangkap kemungkinan itu sebelum terjadi.',
      ),
      code(
        'python',
        `
        def cari_harga(kode: str, menu: dict[str, int]) -> int | None:
            return menu.get(kode)


        MENU = {"KP-01": 18000}
        harga = cari_harga("KP-01", MENU)
        if harga is None:
            print("kode tidak dikenal")
        else:
            print(harga * 2)
        `,
        { filename: 'cari.py' },
      ),
      code(
        'text',
        `
        (.venv) $ mypy cari.py
        Success: no issues found in 1 source file
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setelah `if harga is None` ditangani, mypy tahu bahwa di cabang `else` nilai `harga` pasti int. Panduan type narrowing di typing.python.org menyebut ini penyempitan tipe, dan pemeriksaan seperti `is None` adalah cara paling umum melakukannya. Pola ini membuat setiap kemungkinan None ditangani secara terang, bukan dilupakan.',
      ),

      h2('6. Mode yang lebih ketat'),
      code(
        'text',
        `
        (.venv) $ mypy --strict tanpa_anotasi.py
        tanpa_anotasi.py:1: error: Function is missing a type annotation  [no-untyped-def]
        tanpa_anotasi.py:5: error: Call to untyped function "subtotal" in typed context  [no-untyped-call]
        Found 2 errors in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi mypy menyebut `--strict` menyalakan sejumlah pemeriksaan tambahan, termasuk melaporkan fungsi tanpa anotasi. File yang sama yang tadi sukses kini punya dua error, fungsi tanpa anotasi dan pemanggilan fungsi tanpa anotasi dari kode yang bertipe. Dokumentasi yang sama menyebut dengan `--strict` hampir tidak ada error tipe saat program berjalan yang tidak dilaporkan mypy, tetapi mode ini mungkin terlalu keras untuk program lama yang besar.',
      ),
      code(
        'python',
        `
        def label_total(daftar_harga):
            total = 0
            for harga in daftar_harga:
                total += harga
            total = f"Rp {total}"
            return total
        `,
        { filename: 'label_total.py' },
      ),
      code(
        'text',
        `
        (.venv) $ mypy label_total.py
        Success: no issues found in 1 source file
        (.venv) $ mypy --check-untyped-defs label_total.py
        label_total.py:5: error: Incompatible types in assignment (expression has type "str", variable has type "int")  [assignment]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`--check-untyped-defs` adalah jalan tengah. Fungsi tanpa anotasi tetap boleh, tetapi isinya ikut diperiksa sejauh yang bisa ditebak, sehingga `total` yang berganti dari int menjadi teks tetap ketahuan. Untuk program lama, mulailah dengan pilihan ini, lalu tambahkan anotasi sedikit demi sedikit sampai `--strict` bisa dipakai.',
      ),

      h2('Coba sendiri'),
      p('Tebak apakah mypy melaporkan error untuk program berikut, dan di baris berapa.'),
      code(
        'python',
        `
        def total_porsi(porsi: dict[str, int]) -> int:
            return sum(porsi.values())


        print(total_porsi({"KP-01": 2, "MK-05": "1"}))
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        (.venv) $ mypy coba.py
        coba.py:5: error: Dict entry 1 has incompatible type "str": "str"; expected "str": "int"  [dict-item]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Parameter `porsi` dianotasi `dict[str, int]`, sedangkan dict yang diberikan berisi teks 1 untuk MK-05. mypy memeriksa isi dict yang ditulis langsung dan menunjuk entri kedua, entry 1 bila dihitung dari nol. Saat dijalankan, program ini gagal di `sum` karena int tidak bisa dijumlahkan dengan teks.',
      ),

      h2('Rangkuman'),
      ul(
        'Pasang mypy di venv dengan versi terkunci, lalu jalankan `mypy nama_file.py` sebelum menjalankan programnya.',
        'Setiap pesan mypy berisi file, baris, isi pesan, dan kode error seperti `arg-type` yang dijelaskan dokumentasinya.',
        'Fungsi tanpa anotasi tidak diperiksa secara bawaan, sehingga mypy hanya membantu sejauh kode dianotasi.',
        'mypy menebak tipe variabel dari nilai pertamanya, dan `reveal_type` memperlihatkan tebakannya.',
        'Nilai `int | None` harus diperiksa dengan `is None` sebelum dipakai, dan `--strict` mewajibkan semua fungsi dianotasi.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Aturan diskon member Kopi Pagi berlaku mulai belanja 50.000. Dimas menulis `diskon_member` yang langsung keluar untuk belanja di bawahnya, lalu mencobanya dengan belanja 60.000, dan hasilnya benar.',
      ),
      code(
        'python',
        `
        def diskon_member(total: int) -> int:
            """Diskon 10 persen untuk belanja member mulai 50.000."""
            if total < 50_000:
                return
            return total * 10 // 100


        def total_bayar(total: int) -> int:
            return total - diskon_member(total)


        print(total_bayar(60_000))
        print(total_bayar(40_000))
        `,
        { filename: 'diskon.py' },
      ),
      code(
        'text',
        `
        (.venv) $ python diskon.py
        54000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/diskon.py", line 13, in <module>
            print(total_bayar(40_000))
                  ~~~~~~~~~~~^^^^^^^^
          File "/home/dimas/belajar-python/diskon.py", line 9, in total_bayar
            return total - diskon_member(total)
                   ~~~~~~^~~~~~~~~~~~~~~~~~~~~~
        TypeError: unsupported operand type(s) for -: 'int' and 'NoneType'
        (.venv) $ mypy diskon.py
        diskon.py:4: error: Return value expected  [return-value]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Uji coba dengan 60.000 lolos, tetapi belanja 40.000 membuat program gagal, karena `return` tanpa nilai memberi None, dan None tidak bisa dikurangkan dari int. Bug ini hanya muncul untuk sebagian masukan, persis jenis bug yang lolos dari uji coba sekilas. mypy menunjuk baris 4 dengan `return-value`, karena fungsi yang dianotasi mengembalikan int tidak boleh keluar tanpa nilai, dan ia melakukannya tanpa perlu mencoba belanja 40.000.',
      ),
      code(
        'python',
        `
        def diskon_member(total: int) -> int:
            """Diskon 10 persen untuk belanja member mulai 50.000."""
            if total < 50_000:
                return 0
            return total * 10 // 100


        def total_bayar(total: int) -> int:
            return total - diskon_member(total)


        print(total_bayar(60_000))
        print(total_bayar(40_000))
        `,
        { filename: 'diskon.py' },
      ),
      code(
        'text',
        `
        (.venv) $ mypy diskon.py
        Success: no issues found in 1 source file
        (.venv) $ python diskon.py
        54000
        40000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perbaikannya mengembalikan 0 untuk belanja di bawah 50.000, sehingga fungsi selalu memberi int seperti yang dijanjikan anotasinya. mypy kini sukses, dan kedua belanja dihitung dengan benar. Sub-bab 3.5 menjalankan mypy pada seluruh program laporan dari Python Menengah, dan Bab 4 menambahkan uji yang mencoba setiap batas aturan seperti ini secara otomatis.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        def subtotal(harga: Integer, jumlah: int) -> int:
            return harga * jumlah
        `,
        { filename: 'salah_ketik.py' },
      ),
      code(
        'text',
        `
        (.venv) $ mypy salah_ketik.py
        salah_ketik.py:1: error: Name "Integer" is not defined  [name-defined]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Salah ketik di anotasi yang di sub-bab 3.1 baru ketahuan saat anotasinya dibaca, langsung ditemukan mypy dengan kode `name-defined`. Ini salah satu alasan menjalankan mypy rutin, karena di Python 3.14 nama yang salah di anotasi tidak lagi menghentikan program saat definisi.',
      ),
      code(
        'python',
        `
        def format_rupiah(nilai: int) -> str:
            return f"{nilai:,}".replace(",", ".")


        print(format_rupiah("54000"))  # type: ignore[arg-type]
        `,
        { filename: 'abaikan.py' },
      ),
      code(
        'text',
        `
        (.venv) $ mypy abaikan.py
        Success: no issues found in 1 source file
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Komentar `# type: ignore[arg-type]` membungkam satu jenis error di satu baris, dan mypy kini menyatakan sukses, padahal program ini tetap akan gagal saat dijalankan. Dokumentasi mypy menyediakan komentar ini untuk error yang keliru, misalnya library tanpa informasi tipe, dan menyarankan bentuk dengan kode error supaya error lain di baris yang sama tidak ikut terbungkam. Jangan memakainya untuk menyembunyikan bug sungguhan seperti contoh di atas.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Argument 1 to ... has incompatible type ...  [arg-type]`',
            'Argumen tidak cocok dengan anotasi parameter',
            'Ubah argumennya, misalnya `int(teks)`, atau perbaiki anotasinya',
          ],
          [
            '`Return value expected  [return-value]`',
            '`return` tanpa nilai di fungsi yang dianotasi mengembalikan nilai',
            'Kembalikan nilai, atau ubah anotasi menjadi `int | None`',
          ],
          [
            '`Unsupported operand types ... ("None" and "int")  [operator]`',
            'Nilai `int | None` dipakai tanpa pemeriksaan',
            'Tangani `if nilai is None` lebih dulu',
          ],
          [
            '`Incompatible types in assignment ...  [assignment]`',
            'Variabel diisi tipe lain dari tipe pertamanya',
            'Pakai nama variabel lain untuk nilai bertipe lain',
          ],
          [
            '`Name "Integer" is not defined  [name-defined]`',
            'Salah ketik di anotasi',
            'Perbaiki nama tipenya',
          ],
          [
            'mypy sukses tetapi program tetap gagal',
            'Fungsi tanpa anotasi, atau `# type: ignore` menyembunyikan bug',
            'Tambahkan anotasi, pakai `--check-untyped-defs`, hapus ignore yang keliru',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap mypy sukses berarti program bebas bug tipe',
            'Tidak ada satu pun error',
            'Fungsi tanpa anotasi sama sekali tidak diperiksa',
          ],
          [
            'Menambah `# type: ignore` setiap kali mypy protes',
            'Pesannya hilang dengan cepat',
            'Bug sungguhan ikut terbungkam, seperti contoh di atas',
          ],
          [
            'Langsung memakai `--strict` pada program lama yang besar',
            'Pemeriksaan paling lengkap',
            'Ratusan error sekaligus membuatnya ditinggalkan, mulai dari `--check-untyped-defs`',
          ],
          [
            'Menganotasi `-> int` lalu mengembalikan None di satu cabang',
            'Cabang itu jarang terjadi',
            'Pemanggil mempercayai anotasi, dan program gagal tepat di kasus yang jarang',
          ],
        ],
      ),
      p(
        'Baris pertama tabel adalah salah paham yang paling berbahaya, karena memberi rasa aman palsu. mypy hanya memeriksa sejauh anotasi yang ada. Cara yang jujur membaca hasil sukses adalah, kode yang dianotasi konsisten dengan anotasinya, bukan program pasti benar. Bab 4 melengkapinya dengan pytest, yang menjalankan program dan memeriksa hasilnya.',
      ),
      callout(
        'tip',
        'Jalankan mypy sebelum python',
        'Biasakan `mypy nama_file.py` lebih dulu setiap kali selesai mengubah kode. Sebagian besar editor juga bisa menjalankan mypy otomatis dan menandai baris yang bermasalah saat kamu mengetik.',
      ),

      references(
        {
          label: 'mypy: Getting started',
          href: 'https://mypy.readthedocs.io/en/stable/getting_started.html',
          source: 'mypy',
          note: 'Fungsi tanpa anotasi tidak diperiksa secara bawaan',
        },
        {
          label: 'mypy: Error codes enabled by default',
          href: 'https://mypy.readthedocs.io/en/stable/error_code_list.html',
          source: 'mypy',
        },
        {
          label: 'mypy: --strict',
          href: 'https://mypy.readthedocs.io/en/stable/command_line.html#cmdoption-mypy-strict',
          source: 'mypy',
        },
        {
          label: 'mypy: --check-untyped-defs',
          href: 'https://mypy.readthedocs.io/en/stable/command_line.html#cmdoption-mypy-check-untyped-defs',
          source: 'mypy',
        },
        {
          label: 'mypy: Spurious errors and locally silencing the checker',
          href: 'https://mypy.readthedocs.io/en/stable/common_issues.html#spurious-errors-and-locally-silencing-the-checker',
          source: 'mypy',
        },
        {
          label: 'typing.reveal_type',
          href: 'https://docs.python.org/3.14/library/typing.html#typing.reveal_type',
          source: 'Python',
        },
        {
          label: 'Type Narrowing',
          href: 'https://typing.python.org/en/latest/guides/type_narrowing.html',
          source: 'Python',
        },
        {
          label: 'mypy 2.4.1 di PyPI',
          href: 'https://pypi.org/project/mypy/2.4.1/',
          source: 'PyPI',
        },
      ),
    ],
  ),
  written(
    'tipe-koleksi-dan-callable',
    'Tipe Koleksi, Callable, dan Literal',
    13,
    'Memilih tipe parameter yang umum seperti Iterable, Sequence, dan Mapping dari collections.abc, tipe untuk fungsi dengan Callable, alias tipe dengan pernyataan type, tipe untuk generator dengan Iterator, pilihan tetap dengan Literal, beda Any dan object, lalu memberi tipe pada pembaca CSV supaya teks yang lupa diubah menjadi angka ketahuan.',
    [
      p(
        'Setelah mypy terpasang, Dimas mulai menganotasi fungsi-fungsi kasir. Fungsi pertama yang ia anotasi, `total_list(harga: list[int])`, langsung membuat mypy menolak pemanggilan dengan tuple, padahal fungsinya bekerja dengan baik untuk tuple. Anotasinya ternyata lebih sempit dari yang sebenarnya dibutuhkan fungsi itu.',
      ),
      p(
        'Panduan Typing Best Practices di typing.python.org memberi aturan untuk memilih tipe. Untuk parameter, pilih tipe abstrak seperti `Iterable`, `Sequence`, dan `Mapping`. Untuk nilai kembali, pilih tipe konkret seperti `list` dan `dict`. Sub-bab ini menerapkan aturan itu, lalu membahas tipe untuk fungsi, generator, dan pilihan tetap, alat yang dibutuhkan untuk menganotasi program sungguhan.',
      ),

      terms(
        {
          term: 'tipe abstrak',
          meaning:
            'Tipe yang menyebut kemampuan, bukan class tertentu. `Iterable[int]` berarti apa pun yang bisa diulang dan berisi int, entah list, tuple, atau generator.',
        },
        {
          term: '`collections.abc`',
          meaning:
            'Modul standard library berisi tipe abstrak untuk koleksi, seperti `Iterable`, `Iterator`, `Sequence`, `Mapping`, dan `Callable`. Panduan typing menyarankan mengambilnya dari sini.',
        },
        {
          term: '`Callable`',
          meaning:
            'Tipe untuk fungsi. `Callable[[int], int]` berarti fungsi yang menerima satu int dan mengembalikan int.',
        },
        {
          term: 'alias tipe (type alias)',
          meaning:
            'Nama pendek untuk tipe yang panjang, dibuat dengan pernyataan `type` sejak Python 3.12, seperti `type AturanDiskon = Callable[[int], int]`.',
        },
        {
          term: '`Literal`',
          meaning:
            'Tipe yang hanya menerima nilai-nilai tertentu yang ditulis langsung, seperti `Literal["teks", "json", "semua"]` untuk pilihan format.',
        },
      ),

      h2('1. Menerima yang umum dengan Iterable'),
      code(
        'python',
        `
        from collections.abc import Iterable


        def total_list(harga: list[int]) -> int:
            return sum(harga)


        def total(harga: Iterable[int]) -> int:
            return sum(harga)


        pesanan = (18000, 15000)
        print(total_list(pesanan))
        print(total(pesanan), total([22000]), total(h * 2 for h in pesanan))
        `,
        { filename: 'total.py' },
      ),
      code(
        'text',
        `
        $ mypy total.py
        total.py:13: error: Argument 1 to "total_list" has incompatible type "tuple[int, int]"; expected "list[int]"  [arg-type]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`total_list` sebenarnya hanya mengulang `harga` lewat `sum`, sehingga tuple pun bekerja saat dijalankan. Anotasi `list[int]` lebih sempit dari kebutuhan itu, dan mypy menegakkan anotasinya, bukan kebutuhan fungsinya. Panduan Typing Best Practices memberi contoh persis ini sebagai yang tidak dianjurkan.',
      ),
      code(
        'python',
        `
        from collections.abc import Iterable


        def total_list(harga: list[int]) -> int:
            return sum(harga)


        def total(harga: Iterable[int]) -> int:
            return sum(harga)


        pesanan = (18000, 15000)
        print(total(pesanan), total([22000]), total(h * 2 for h in pesanan))
        `,
        { filename: 'total.py' },
      ),
      code(
        'text',
        `
        $ mypy total.py
        Success: no issues found in 1 source file
        $ python total.py
        33000 22000 66000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Iterable[int]` dari `collections.abc` menerima list, tuple, maupun generator expression, karena ketiganya bisa diulang dan berisi int. Ini menyambung Bab 1, karena iterable adalah apa pun yang bisa diberikan ke `for`. Panduan yang sama menyarankan bentuk dari `collections.abc`, bukan nama lama dari modul `typing` seperti `typing.Iterable`.',
      ),

      h2('2. Mapping untuk dict yang hanya dibaca'),
      code(
        'python',
        `
        from collections.abc import Mapping


        def harga_menu(menu: Mapping[str, int], kode: str) -> int:
            menu[kode] = menu.get(kode, 0) + 1000
            return menu[kode]
        `,
        { filename: 'harga_menu.py' },
      ),
      code(
        'text',
        `
        $ mypy harga_menu.py
        harga_menu.py:5: error: Unsupported target for indexed assignment ("Mapping[str, int]")  [index]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Mapping[str, int]` adalah tipe abstrak untuk dict yang hanya dibaca. Fungsi yang seharusnya hanya membaca harga ternyata diam-diam menaikkan harga di menu pemanggil, dan mypy menolak penugasannya dengan kode `index`. Dengan memilih `Mapping` untuk parameter, anotasi sekaligus menjadi janji bahwa fungsi ini tidak mengubah dict yang diberikan.',
      ),

      h2('3. Callable dan alias tipe'),
      code(
        'python',
        `
        from collections.abc import Callable

        type AturanDiskon = Callable[[int], int]


        def diskon_member(total: int) -> int:
            return total * 10 // 100


        def diskon_teks(total: int) -> str:
            return f"diskon {total // 10}"


        def bayar(total: int, aturan: AturanDiskon) -> int:
            return total - aturan(total)


        print(bayar(60_000, diskon_member))
        print(bayar(60_000, diskon_teks))
        `,
        { filename: 'aturan.py' },
      ),
      code(
        'text',
        `
        $ mypy aturan.py
        aturan.py:19: error: Argument 2 to "bayar" has incompatible type "Callable[[int], str]"; expected "Callable[[int], int]"  [arg-type]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Callable[[int], int]` menyebut daftar tipe parameter di kurung siku pertama, lalu tipe nilai kembali. `diskon_teks` mengembalikan teks, sehingga mypy menolaknya sebagai aturan diskon, kesalahan yang saat dijalankan baru muncul di dalam `bayar` sebagai pengurangan int dengan str. Ini cara memberi tipe pada fungsi yang dikirim sebagai nilai, seperti aturan diskon di sub-bab 2.2.',
      ),
      p(
        'Pernyataan `type AturanDiskon = Callable[[int], int]` membuat alias, nama pendek yang bisa dipakai berulang. Language reference menyebut pernyataan ini baru ada sejak Python 3.12, dan nilainya baru dievaluasi saat dibutuhkan, sejalan dengan anotasi tertunda di sub-bab 3.1. Pesan mypy tetap menulis tipe lengkapnya, bukan nama aliasnya.',
      ),

      h2('4. Tipe untuk generator'),
      code(
        'python',
        `
        from collections.abc import Iterator


        def nomor_antrean(mulai: int = 1) -> Iterator[str]:
            nomor = mulai
            while True:
                yield f"A{nomor:03d}"
                nomor += 1


        antre = nomor_antrean()
        print(next(antre))
        print(next(antre) + 1)
        `,
        { filename: 'antrean.py' },
      ),
      code(
        'text',
        `
        $ mypy antrean.py
        antrean.py:13: error: Unsupported operand types for + ("str" and "int")  [operator]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Generator nomor antrean dari sub-bab 1.2 dianotasi `-> Iterator[str]`, karena memanggilnya memberi iterator yang menghasilkan teks. Dari anotasi itu mypy tahu `next(antre)` adalah teks, sehingga menambahkan angka 1 ditolak. Untuk generator yang hanya diulang, `Iterator` cukup. Modul `collections.abc` juga punya `Generator` dengan tiga parameter tipe untuk generator yang memakai `send`, yang tidak dibahas di sini.',
      ),

      h2('5. Pilihan tetap dengan Literal'),
      code(
        'python',
        `
        from typing import Literal

        type Format = Literal["teks", "json", "semua"]


        def buat_laporan(format: Format) -> str:
            return f"laporan {format}"


        print(buat_laporan("json"))
        print(buat_laporan("jsn"))
        `,
        { filename: 'laporan_format.py' },
      ),
      code(
        'text',
        `
        $ mypy laporan_format.py
        laporan_format.py:11: error: Argument 1 to "buat_laporan" has incompatible type "Literal['jsn']"; expected "Literal['teks', 'json', 'semua']"  [arg-type]
        Found 1 error in 1 file (checked 1 source file)
        $ python laporan_format.py
        laporan json
        laporan jsn
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Literal["teks", "json", "semua"]` hanya menerima tiga teks itu, pilihan yang sama dengan `choices` argparse di sub-bab 5.4 Python Menengah. Salah ketik jsn ditolak mypy, sedangkan saat dijalankan program tetap mencetak laporan jsn, laporan yang tidak pernah dimaksud. Untuk pilihan yang dipakai di banyak tempat, `StrEnum` dari sub-bab 4.6 Python Menengah adalah pilihan lain.',
      ),

      h2('6. Any dan object'),
      code(
        'python',
        `
        from typing import Any


        def catat(nilai: Any) -> None:
            print(nilai.upper())


        def catat_aman(nilai: object) -> None:
            print(nilai.upper())
        `,
        { filename: 'catat.py' },
      ),
      code(
        'text',
        `
        $ mypy catat.py
        catat.py:9: error: "object" has no attribute "upper"  [attr-defined]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kedua fungsi menerima nilai apa pun, tetapi mypy memperlakukannya berbeda. `Any` mematikan pemeriksaan, sehingga `nilai.upper()` di baris 5 diterima walaupun nilainya bisa int. `object` berarti nilai apa pun yang hanya boleh dipakai dengan cara yang dimiliki semua objek, sehingga `.upper()` di baris 9 ditolak. Panduan Typing Best Practices menyarankan `object` untuk parameter yang memang menerima nilai apa pun, dan `Any` hanya untuk tipe yang tidak bisa dinyatakan dengan sistem tipe yang ada.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak apakah mypy menerima ketiga pemanggilan berikut, lalu tebak hasilnya saat dijalankan.',
      ),
      code(
        'python',
        `
        from collections.abc import Sequence


        def pertama(menu: Sequence[str]) -> str:
            return menu[0]


        print(pertama(["Latte"]), pertama(("Kopi susu",)), pertama("Teh tarik"))
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ mypy coba.py
        Success: no issues found in 1 source file
        $ python coba.py
        Latte Kopi susu T
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'mypy menerima ketiganya, termasuk teks Teh tarik. String juga sebuah `Sequence[str]`, karena ia urutan yang isinya string satu karakter, sehingga `pertama` memberi huruf T. Jebakan ini sering muncul di fungsi yang menerima daftar nama, dan mypy tidak bisa menangkapnya. Fungsi seperti ini perlu memeriksa `isinstance(menu, str)` sendiri bila teks tunggal bukan masukan yang wajar.',
      ),

      h2('Rangkuman'),
      ul(
        'Untuk parameter, pilih tipe abstrak dari `collections.abc` seperti `Iterable`, `Sequence`, dan `Mapping`.',
        'Untuk nilai kembali, pilih tipe konkret seperti `list` dan `dict`.',
        '`Callable[[int], int]` memberi tipe pada fungsi, dan `type Nama = ...` membuat alias tipe.',
        'Generator dianotasi `-> Iterator[...]`, dan pilihan tetap dengan `Literal[...]`.',
        'Pakai `object` untuk parameter yang menerima apa pun, dan hindari `Any` yang mematikan pemeriksaan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas memberi tipe pada pipeline pembaca transaksi dari Bab 1. `csv.DictReader` memberi dict berisi teks, sehingga tipe setiap barisnya `dict[str, str]`.',
      ),
      code(
        'text',
        `
        id,kode,jumlah
        T001,KP-01,2
        T002,MK-05,1
        T003,KP-01,3
        `,
        { filename: 'transaksi.csv' },
      ),
      code(
        'python',
        `
        import csv
        from collections import Counter
        from collections.abc import Iterable, Iterator, Mapping
        from pathlib import Path


        def baca_baris(path: Path) -> Iterator[dict[str, str]]:
            with open(path, newline="", encoding="utf-8") as f:
                yield from csv.DictReader(f)


        def porsi_per_kode(baris: Iterable[Mapping[str, str]]) -> Counter[str]:
            porsi: Counter[str] = Counter()
            for b in baris:
                porsi[b["kode"]] += b["jumlah"]
            return porsi


        print(porsi_per_kode(baca_baris(Path("transaksi.csv"))))
        `,
        { filename: 'porsi.py' },
      ),
      code(
        'text',
        `
        $ mypy porsi.py
        porsi.py:15: error: Unsupported operand types for + ("int" and "str")  [operator]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Karena setiap nilai dari CSV bertipe str, mypy tahu `b["jumlah"]` adalah teks, dan menolak menjumlahkannya ke hitungan `Counter` yang berisi int. Lupa mengubah teks dari CSV menjadi angka adalah bug yang berulang kali muncul sejak praktik laporan harian Python Menengah, dan kini tertangkap sebelum program dijalankan.',
      ),
      code(
        'python',
        `
        import csv
        from collections import Counter
        from collections.abc import Iterable, Iterator, Mapping
        from pathlib import Path


        def baca_baris(path: Path) -> Iterator[dict[str, str]]:
            with open(path, newline="", encoding="utf-8") as f:
                yield from csv.DictReader(f)


        def porsi_per_kode(baris: Iterable[Mapping[str, str]]) -> Counter[str]:
            porsi: Counter[str] = Counter()
            for b in baris:
                porsi[b["kode"]] += int(b["jumlah"])
            return porsi


        print(porsi_per_kode(baca_baris(Path("transaksi.csv"))))
        `,
        { filename: 'porsi.py' },
      ),
      code(
        'text',
        `
        $ mypy porsi.py
        Success: no issues found in 1 source file
        $ python porsi.py
        Counter({'KP-01': 5, 'MK-05': 1})
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dengan `int(b["jumlah"])`, mypy sukses dan hitungannya benar. Perhatikan pilihan tipenya. `porsi_per_kode` menerima `Iterable[Mapping[str, str]]`, sehingga bisa diberi generator `baca_baris`, list hasil `list(csv.DictReader(f))`, maupun list dict buatan di uji coba. Nilai kembalinya `Counter[str]`, tipe konkret yang memberi tahu pemanggil bahwa `most_common` tersedia.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from collections.abc import Iterable


        def rata_rata(harga: Iterable[int]) -> float:
            return sum(harga) / len(harga)
        `,
        { filename: 'rata.py' },
      ),
      code(
        'text',
        `
        $ mypy rata.py
        rata.py:5: error: Argument 1 to "len" has incompatible type "Iterable[int]"; expected "Sized"  [arg-type]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Iterable` hanya menjanjikan bisa diulang, tidak menjanjikan panjang, persis pelajaran sub-bab 1.1 bahwa iterator tidak punya `len`. mypy menyebut `len` butuh `Sized`, tipe untuk objek yang punya panjang. Fungsi ini juga mengulang `harga` dua kali, sekali di `sum` dan sekali di `len`, sesuatu yang tidak aman untuk iterator. Perbaikannya `Sequence[int]`, yang punya panjang dan bisa diulang berkali-kali.',
      ),
      code(
        'python',
        `
        from collections.abc import Sequence


        def rata_rata(harga: Sequence[int]) -> float:
            """Butuh panjang dan dua kali pengulangan, jadi Sequence."""
            return sum(harga) / len(harga)
        `,
        { filename: 'rata.py' },
      ),
      code(
        'text',
        `
        $ mypy rata.py
        Success: no issues found in 1 source file
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      code(
        'python',
        `
        from collections.abc import Callable


        def bayar(total: int, aturan: Callable[[int], int]) -> int:
            return total - aturan(total)


        print(bayar(60_000, lambda: 5000))
        `,
        { filename: 'bayar.py' },
      ),
      code(
        'text',
        `
        $ mypy bayar.py
        bayar.py:8: error: Cannot infer type of lambda  [misc]
        bayar.py:8: error: Argument 2 to "bayar" has incompatible type "Callable[[], int]"; expected "Callable[[int], int]"  [arg-type]
        Found 2 errors in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`lambda: 5000` tidak menerima argumen, sedangkan `aturan` harus menerima satu int. mypy memberi dua pesan, tidak bisa menebak tipe lambda dan argumen yang tidak cocok. Bila sebuah lambda memang perlu mengabaikan argumennya, tulis parameternya tetap ada, `lambda total: 5000`.',
      ),
      code(
        'python',
        `
        from typing import Literal

        type Format = Literal["teks", "json", "semua"]


        def buat_laporan(format: Format) -> str:
            return f"laporan {format}"


        pilihan = "json"
        print(buat_laporan(pilihan))
        `,
        { filename: 'pilihan.py' },
      ),
      code(
        'text',
        `
        $ mypy pilihan.py
        pilihan.py:11: error: Argument 1 to "buat_laporan" has incompatible type "str"; expected "Literal['teks', 'json', 'semua']"  [arg-type]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Teks json yang disimpan dulu di variabel ditebak mypy sebagai str biasa, bukan sebagai salah satu pilihan `Literal`, sehingga ditolak. Perbaikannya menganotasi variabel itu dengan alias yang sama, `pilihan: Format = "json"`, dan mypy pun menerimanya.',
      ),
      code(
        'python',
        `
        from typing import Literal

        type Format = Literal["teks", "json", "semua"]


        def buat_laporan(format: Format) -> str:
            return f"laporan {format}"


        pilihan: Format = "json"
        print(buat_laporan(pilihan))
        `,
        { filename: 'pilihan.py' },
      ),
      code(
        'text',
        `
        $ mypy pilihan.py
        Success: no issues found in 1 source file
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`... incompatible type "tuple[int, int]"; expected "list[int]"`',
            'Parameter dianotasi lebih sempit dari kebutuhannya',
            'Pakai `Iterable` atau `Sequence`',
          ],
          [
            '`Unsupported target for indexed assignment ("Mapping[str, int]")`',
            'Fungsi mengubah dict yang dijanjikan hanya dibaca',
            'Jangan ubah, atau anotasi `dict` bila memang mengubah',
          ],
          [
            '`Argument 1 to "len" has incompatible type "Iterable[int]"; expected "Sized"`',
            '`Iterable` tidak punya panjang',
            'Pakai `Sequence`',
          ],
          [
            '`incompatible type "Callable[[], int]"; expected "Callable[[int], int]"`',
            'Fungsi yang dikirim beda parameter',
            'Samakan parameternya',
          ],
          [
            '`incompatible type "str"; expected "Literal[...]"`',
            'Variabel ditebak str biasa',
            'Anotasi variabelnya dengan tipe `Literal`',
          ],
          [
            'mypy menerima teks untuk `Sequence[str]`',
            'String juga sebuah `Sequence[str]`',
            'Periksa `isinstance(nilai, str)` sendiri',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganotasi semua parameter koleksi dengan `list`',
            'Yang biasa diberikan memang list',
            'Tuple dan generator ditolak, padahal fungsinya bisa memakainya',
          ],
          [
            'Memakai `Any` supaya mypy berhenti protes',
            'Pesannya hilang',
            'Pemeriksaan untuk nilai itu dimatikan sepenuhnya',
          ],
          [
            'Memakai `Iterable` lalu memanggil `len` atau mengulang dua kali',
            'Lebih umum terasa lebih baik',
            'Iterator tidak punya panjang dan habis sekali jalan',
          ],
          [
            'Mengimpor `List`, `Dict`, dan `Iterable` dari `typing`',
            'Banyak contoh lama memakainya',
            'Panduan typing menyarankan `list`, `dict`, dan `collections.abc`',
          ],
        ],
      ),
      p(
        'Baris pertama dan ketiga tabel adalah dua sisi aturan yang sama. Pilih tipe paling umum yang tetap menyediakan semua yang dipakai fungsi. Bila fungsi hanya mengulang sekali, `Iterable`. Bila butuh panjang, indeks, atau mengulang dua kali, `Sequence`. Bila mengubah isinya, baru `list`.',
      ),
      callout(
        'info',
        'Nama lama dari modul typing',
        'Kode lama sering menulis `List[int]`, `Dict[str, int]`, dan `Optional[str]` dari modul `typing`. Semuanya masih bekerja, tetapi panduan Typing Best Practices menyarankan bentuk bawaan `list[int]`, `dict[str, int]`, dan `str | None`.',
      ),

      references(
        {
          label: 'Typing Best Practices: Arguments and Return Types',
          href: 'https://typing.python.org/en/latest/reference/best_practices.html#arguments-and-return-types',
          source: 'Python',
        },
        {
          label: 'Typing Best Practices: Any and object',
          href: 'https://typing.python.org/en/latest/reference/best_practices.html#using-any-and-object',
          source: 'Python',
        },
        {
          label: 'collections.abc',
          href: 'https://docs.python.org/3.14/library/collections.abc.html',
          source: 'Python',
        },
        {
          label: 'typing.Literal',
          href: 'https://docs.python.org/3.14/library/typing.html#typing.Literal',
          source: 'Python',
        },
        {
          label: 'The type statement',
          href: 'https://docs.python.org/3.14/reference/simple_stmts.html#the-type-statement',
          source: 'Python',
          note: 'Baru di 3.12',
        },
        {
          label: 'mypy: Built-in types',
          href: 'https://mypy.readthedocs.io/en/stable/builtin_types.html',
          source: 'mypy',
        },
      ),
    ],
  ),
  written(
    'generic-dan-protocol',
    'Generic, Protocol, dan TypedDict',
    13,
    'Fungsi dan class generic dengan sintaks tipe parameter dari Python 3.12 supaya tipe masukan terbawa ke keluaran, Protocol untuk duck typing yang diperiksa mypy tanpa inheritance, TypedDict untuk dict berkunci tetap seperti ringkasan laporan dan data JSON, apa yang tetap tidak diperiksa saat program berjalan, dan pesan mypy untuk method yang parameternya berbeda.',
    [
      p(
        'Dimas menulis fungsi kecil `pertama` yang mengembalikan isi pertama dari daftar apa pun, kadang daftar harga, kadang daftar nama menu. Bila dianotasi `Sequence[object]`, mypy kehilangan jejak, karena hasilnya hanya diketahui sebagai object sehingga `.upper()` pun ditolak. Bila dianotasi `Sequence[str]`, daftar harga tidak bisa dipakai. Yang ia butuhkan adalah cara mengatakan bahwa tipe keluarannya sama dengan tipe isi masukannya.',
      ),
      p(
        'Sub-bab ini membahas tiga alat untuk masalah seperti itu. Generic membawa tipe dari masukan ke keluaran. Protocol memberi tipe pada duck typing, kebiasaan Python menerima objek apa pun yang punya method yang dibutuhkan. TypedDict memberi tipe pada dict yang kuncinya tetap, seperti hasil `ringkas` di program laporan Python Menengah, persiapan untuk praktik di sub-bab 3.5.',
      ),

      terms(
        {
          term: 'generic',
          meaning:
            'Fungsi atau class yang ditulis sekali untuk banyak tipe, dengan tipe parameter seperti `T` sebagai penanda tipe yang ditentukan saat dipakai.',
        },
        {
          term: 'tipe parameter (type parameter)',
          meaning:
            'Nama tipe sementara di kurung siku sesudah nama fungsi atau class, seperti `[T]`. Language reference menyebut sintaks ini baru ada sejak Python 3.12.',
        },
        {
          term: 'duck typing',
          meaning:
            'Kebiasaan Python menilai objek dari method yang dimilikinya, bukan dari class induknya. Bila ia bisa dicetak ke struk, ia boleh masuk struk.',
        },
        {
          term: 'Protocol',
          meaning:
            'Class dari modul `typing` yang mendaftar method yang dibutuhkan. Dokumentasinya menyebutnya static duck typing, karena class lain cukup punya method itu tanpa menjadi turunannya.',
        },
        {
          term: 'TypedDict',
          meaning:
            'Tipe untuk dict dengan kunci tertentu dan tipe nilai untuk setiap kunci. Dokumentasinya menyebut saat program berjalan isinya hanyalah dict biasa.',
        },
      ),

      h2('1. Fungsi generic'),
      code(
        'python',
        `
        from collections.abc import Sequence
        from typing import reveal_type


        def pertama[T](daftar: Sequence[T]) -> T:
            """Isi pertama dari daftar apa pun, dengan tipe yang sama."""
            return daftar[0]


        harga = pertama([18000, 15000])
        nama = pertama(["Kopi susu", "Latte"])
        reveal_type(harga)
        reveal_type(nama)
        print(harga + 2000, nama.upper())
        print(nama + 2000)
        `,
        { filename: 'pertama.py' },
      ),
      code(
        'text',
        `
        $ mypy pertama.py
        pertama.py:12: note: Revealed type is "int"
        pertama.py:13: note: Revealed type is "str"
        pertama.py:15: error: Unsupported operand types for + ("str" and "int")  [operator]
        Found 1 error in 1 file (checked 1 source file)
        $ python pertama.py
        Runtime type is 'int'
        Runtime type is 'str'
        20000 KOPI SUSU
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/pertama.py", line 15, in <module>
            print(nama + 2000)
                  ~~~~~^~~~~~
        TypeError: can only concatenate str (not "int") to str
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`def pertama[T](...)` menyatakan bahwa `pertama` punya satu tipe parameter, `T`. Parameter `daftar` bertipe `Sequence[T]` dan hasilnya `T`, sehingga setiap pemanggilan mengisi `T` dengan tipe isi daftarnya. `reveal_type` membuktikannya, int untuk daftar harga dan str untuk daftar nama, sehingga `harga + 2000` dan `nama.upper()` diterima, sedangkan `nama + 2000` ditolak.',
      ),
      p(
        'Sintaks tipe parameter dalam kurung siku baru ada sejak Python 3.12. Kode lama menulis `T = TypeVar("T")` di atas fungsinya untuk arti yang sama, dan bentuk itu masih akan sering kamu temui di library.',
      ),

      h2('2. Class generic'),
      code(
        'python',
        `
        from collections import deque


        class Antrean[T]:
            """Antrean yang hanya menerima satu jenis isi."""

            def __init__(self) -> None:
                self._isi: deque[T] = deque()

            def tambah(self, isi: T) -> None:
                self._isi.append(isi)

            def layani(self) -> T:
                return self._isi.popleft()


        meja: Antrean[int] = Antrean()
        meja.tambah(3)
        meja.tambah(5)
        print(meja.layani() + 100)
        meja.tambah("meja tujuh")
        `,
        { filename: 'antrean.py' },
      ),
      code(
        'text',
        `
        $ mypy antrean.py
        antrean.py:21: error: Argument 1 to "tambah" of "Antrean" has incompatible type "str"; expected "int"  [arg-type]
        Found 1 error in 1 file (checked 1 source file)
        $ python antrean.py
        103
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`class Antrean[T]` membuat antrean yang isinya satu jenis, dengan `deque` dari sub-bab 5.1 Python Menengah di dalamnya. `Antrean[int]` mengisi `T` dengan int, sehingga `layani` diketahui mengembalikan int dan teks meja tujuh ditolak. Saat dijalankan, teks itu tetap masuk ke antrean tanpa protes, dan baru akan menimbulkan masalah saat dilayani nanti. Pengaman ini hanya ada saat mypy dijalankan.',
      ),

      h2('3. Protocol untuk duck typing'),
      code(
        'python',
        `
        from typing import Protocol


        class BisaMasukStruk(Protocol):
            def baris_struk(self) -> str: ...


        class Menu:
            def __init__(self, nama: str, harga: int) -> None:
                self.nama = nama
                self.harga = harga

            def baris_struk(self) -> str:
                return f"{self.nama:<12}{self.harga:>8}"


        class Ongkir:
            def __init__(self, kecamatan: str, biaya: int) -> None:
                self.kecamatan = kecamatan
                self.biaya = biaya

            def baris_struk(self) -> str:
                return f"Ongkir {self.kecamatan:<5}{self.biaya:>8}"


        class Catatan:
            def __init__(self, teks: str) -> None:
                self.teks = teks


        def cetak_struk(isi: list[BisaMasukStruk]) -> None:
            for baris in isi:
                print(baris.baris_struk())


        cetak_struk([Menu("Kopi susu", 18000), Ongkir("Bogor", 8000)])
        cetak_struk([Menu("Latte", 22000), Catatan("tanpa gula")])
        `,
        { filename: 'struk.py' },
      ),
      code(
        'text',
        `
        $ mypy struk.py
        struk.py:37: error: List item 1 has incompatible type "Catatan"; expected "BisaMasukStruk"  [list-item]
        Found 1 error in 1 file (checked 1 source file)
        $ python struk.py
        Kopi susu      18000
        Ongkir Bogor    8000
        Latte          22000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/struk.py", line 37, in <module>
            cetak_struk([Menu("Latte", 22000), Catatan("tanpa gula")])
            ~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/struk.py", line 33, in cetak_struk
            print(baris.baris_struk())
                  ^^^^^^^^^^^^^^^^^
        AttributeError: 'Catatan' object has no attribute 'baris_struk'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`BisaMasukStruk` hanya mendaftar satu method, `baris_struk` yang mengembalikan str. Badan method berupa titik tiga, karena Protocol tidak berisi kode, hanya daftar kemampuan. `Menu` dan `Ongkir` tidak mewarisi `BisaMasukStruk`, tetapi keduanya punya `baris_struk`, sehingga mypy menerimanya. `Catatan` tidak punya method itu, sehingga ditolak, kesalahan yang saat dijalankan baru muncul sebagai `AttributeError` setelah dua baris struk tercetak.',
      ),
      p(
        'Dokumentasi `typing.Protocol` menyebut ini structural subtyping, atau static duck typing. Inheritance dari sub-bab 4.4 Python Menengah menuntut setiap class menyatakan induknya. Protocol hanya menuntut bentuknya cocok, sehingga class dari library lain yang tidak bisa diubah pun bisa memenuhi Protocol buatanmu.',
      ),

      h2('4. TypedDict untuk dict berkunci tetap'),
      code(
        'python',
        `
        from typing import TypedDict


        class Ringkasan(TypedDict):
            transaksi: int
            total: int
            jam_tersibuk: int


        def ringkas() -> Ringkasan:
            return {"transaksi": 6, "total": 181000, "jam_tersibuk": 7}


        hasil = ringkas()
        print(hasil["total"] // hasil["transaksi"])
        print(hasil["totl"])
        salah: Ringkasan = {"transaksi": 6, "total": "181.000", "jam_tersibuk": 7}
        `,
        { filename: 'ringkasan.py' },
      ),
      code(
        'text',
        `
        $ mypy ringkasan.py
        ringkasan.py:16: error: TypedDict "Ringkasan" has no key "totl"  [typeddict-item]
        ringkasan.py:16: note: Did you mean "total"?
        ringkasan.py:17: error: Incompatible types (expression has type "str", TypedDict item "total" has type "int")  [typeddict-item]
        Found 2 errors in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fungsi `ringkas` di program laporan Python Menengah mengembalikan dict dengan kunci tetap. `dict[str, int]` tidak bisa menyatakan kunci mana saja yang ada, sedangkan `Ringkasan` menyebut ketiga kunci beserta tipenya. mypy lalu menolak kunci yang salah ketik dan menyarankan nama yang benar, serta menolak nilai yang tipenya tidak cocok untuk kuncinya.',
      ),
      p(
        'Dokumentasi `typing.TypedDict` menegaskan bahwa saat program berjalan isinya hanyalah dict biasa, dan harapan soal kuncinya tidak diperiksa. TypedDict cocok untuk data yang memang berbentuk dict, seperti JSON dan baris CSV. Untuk data buatan programmu sendiri, dataclass dari sub-bab 4.5 Python Menengah biasanya lebih baik, karena atributnya juga terbaca editor dan ada `__repr__` yang rapi.',
      ),

      h2('Coba sendiri'),
      p('Tebak dua tipe yang disebut `reveal_type` untuk program berikut.'),
      code(
        'python',
        `
        from collections.abc import Sequence
        from typing import reveal_type


        def pertama[T](daftar: Sequence[T]) -> T:
            return daftar[0]


        reveal_type(pertama(["KP-01", "MK-05"]))
        reveal_type(pertama(("KP-01", 2)))
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ mypy coba.py
        coba.py:9: note: Revealed type is "str"
        coba.py:10: note: Revealed type is "object"
        Success: no issues found in 1 source file
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Daftar berisi dua teks memberi str. Tuple berisi teks dan angka membuat mypy mencari satu tipe yang cocok untuk keduanya, dan ia memilih object, induk semua tipe, bukan str atau int. Akibatnya hasil `pertama` hampir tidak bisa dipakai tanpa pemeriksaan lebih lanjut. Generic paling berguna untuk koleksi yang isinya sejenis.',
      ),

      h2('Rangkuman'),
      ul(
        'Tipe parameter seperti `def pertama[T](...)` membawa tipe isi masukan ke tipe keluaran.',
        '`class Antrean[T]` membuat class generic, dan `Antrean[int]` mengisi tipe parameternya.',
        'Protocol mendaftar method yang dibutuhkan, dan class apa pun yang punya method itu diterima tanpa inheritance.',
        'TypedDict memberi tipe pada setiap kunci dict, cocok untuk JSON dan baris CSV.',
        'Semua pemeriksaan ini hanya terjadi saat mypy dijalankan, bukan saat program berjalan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Aplikasi pesan antar mengirim pesanan Kopi Pagi sebagai JSON. Dimas memberi tipe pada setiap pesanan dengan TypedDict supaya kunci yang dipakai di kode bisa diperiksa.',
      ),
      code(
        'json',
        `
        [
          {"id": "A101", "kecamatan": "Bogor Tengah", "total": 54000, "ongkir": 8000},
          {"id": "A102", "kecamatan": "Bogor Barat", "total": 36000, "ongkir": 12000}
        ]
        `,
        { filename: 'pesanan.json' },
      ),
      code(
        'python',
        `
        import json
        from pathlib import Path
        from typing import TypedDict


        class PesananAntar(TypedDict):
            id: str
            kecamatan: str
            total: int
            ongkir: int


        def tagihan(pesanan: list[PesananAntar]) -> int:
            return sum(p["total"] + p["ongkos"] for p in pesanan)


        data: list[PesananAntar] = json.loads(Path("pesanan.json").read_text(encoding="utf-8"))
        print(tagihan(data))
        `,
        { filename: 'tagihan.py' },
      ),
      code(
        'text',
        `
        $ mypy tagihan.py
        tagihan.py:14: error: TypedDict "PesananAntar" has no key "ongkos"  [typeddict-item]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kunci yang benar adalah ongkir, sedangkan kode menulis ongkos. Tanpa TypedDict, kesalahan ini baru muncul sebagai `KeyError` saat program membaca pesanan pertama. Dengan TypedDict, mypy menemukannya tanpa menjalankan apa pun.',
      ),
      code(
        'python',
        `
        import json
        from pathlib import Path
        from typing import TypedDict


        class PesananAntar(TypedDict):
            id: str
            kecamatan: str
            total: int
            ongkir: int


        def tagihan(pesanan: list[PesananAntar]) -> int:
            return sum(p["total"] + p["ongkir"] for p in pesanan)


        data: list[PesananAntar] = json.loads(Path("pesanan.json").read_text(encoding="utf-8"))
        print(tagihan(data))
        `,
        { filename: 'tagihan.py' },
      ),
      code(
        'text',
        `
        $ mypy tagihan.py
        Success: no issues found in 1 source file
        $ python tagihan.py
        110000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setelah kuncinya diperbaiki, tagihannya 110000, total dan ongkir kedua pesanan. Ada satu batas yang perlu diingat. `json.loads` tidak tahu isi file, sehingga mypy hanya mempercayai anotasi `list[PesananAntar]` pada `data`. Bila aplikasi pesan antar suatu hari mengubah nama kuncinya, mypy tidak akan tahu, dan pemeriksaan isi data tetap harus dilakukan saat program berjalan, seperti validasi baris di praktik 3.6 Python Menengah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from typing import Protocol


        class BisaMasukStruk(Protocol):
            def baris_struk(self) -> str: ...


        class Diskon:
            def baris_struk(self, lebar: int) -> str:
                return f"{'Diskon':<{lebar}}-5000"


        def cetak_struk(isi: list[BisaMasukStruk]) -> None:
            for baris in isi:
                print(baris.baris_struk())


        cetak_struk([Diskon()])
        `,
        { filename: 'diskon_struk.py' },
      ),
      code(
        'text',
        `
        $ mypy diskon_struk.py
        diskon_struk.py:18: error: List item 0 has incompatible type "Diskon"; expected "BisaMasukStruk"  [list-item]
        diskon_struk.py:18: note: Following member(s) of "Diskon" have conflicts:
        diskon_struk.py:18: note:     Expected:
        diskon_struk.py:18: note:         def baris_struk(self) -> str
        diskon_struk.py:18: note:     Got:
        diskon_struk.py:18: note:         def baris_struk(self, lebar: int) -> str
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Diskon` punya `baris_struk`, tetapi dengan parameter `lebar` yang wajib. Protocol menuntut method yang bisa dipanggil tanpa argumen, sehingga mypy menolaknya dan memperlihatkan dua bentuk method itu, yang diharapkan dan yang ditemukan. Perbaikannya memberi `lebar` nilai bawaan, `lebar: int = 12`, sehingga pemanggilan tanpa argumen tetap sah.',
      ),
      code(
        'python',
        `
        from typing import Protocol


        class BisaMasukStruk(Protocol):
            def baris_struk(self) -> str: ...


        class Menu:
            def baris_struk(self) -> str:
                return "Kopi susu 18000"


        print(isinstance(Menu(), BisaMasukStruk))
        `,
        { filename: 'cek_protocol.py' },
      ),
      code(
        'text',
        `
        $ python cek_protocol.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/cek_protocol.py", line 13, in <module>
            print(isinstance(Menu(), BisaMasukStruk))
                  ~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/typing.py", line 2048, in __instancecheck__
            raise TypeError("Instance and class checks can only be used with"
                            " @runtime_checkable protocols")
        TypeError: Instance and class checks can only be used with @runtime_checkable protocols
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Protocol biasa hanya untuk mypy dan tidak bisa dipakai di `isinstance`. Dokumentasinya menyebut Protocol harus diberi decorator `@runtime_checkable` lebih dulu, dan bahkan setelah itu `isinstance` hanya memeriksa apakah method-nya ada, tanpa memeriksa tipe parameter dan nilai kembalinya.',
      ),
      code(
        'python',
        `
        from typing import TypedDict


        class Ringkasan(TypedDict):
            transaksi: int
            total: int
            jam_tersibuk: int


        hasil: Ringkasan = {"transaksi": 6, "total": 181000}
        `,
        { filename: 'kurang_kunci.py' },
      ),
      code(
        'text',
        `
        $ mypy kurang_kunci.py
        kurang_kunci.py:10: error: Missing key "jam_tersibuk" for TypedDict "Ringkasan"  [typeddict-item]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap kunci TypedDict wajib ada secara bawaan, sehingga dict tanpa `jam_tersibuk` ditolak. Bila sebuah kunci memang boleh tidak ada, dokumentasi `typing` menyediakan `NotRequired` untuk menandainya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`List item ... has incompatible type "Catatan"; expected "BisaMasukStruk"`',
            'Class tidak punya method yang didaftar Protocol',
            'Tambahkan method-nya, atau jangan masukkan objek itu',
          ],
          [
            '`Following member(s) of "Diskon" have conflicts`',
            'Method ada tetapi parameternya berbeda',
            'Samakan parameternya, misalnya dengan nilai bawaan',
          ],
          [
            '`TypeError: Instance and class checks can only be used with @runtime_checkable protocols`',
            'Protocol biasa dipakai di `isinstance`',
            'Tambahkan `@runtime_checkable`',
          ],
          [
            '`TypedDict "..." has no key "..."`',
            'Kunci salah ketik',
            'Pakai nama yang disarankan mypy',
          ],
          [
            '`Missing key "..." for TypedDict "..."`',
            'Kunci wajib tidak diisi',
            'Isi kuncinya, atau tandai `NotRequired`',
          ],
          [
            'Revealed type is object',
            'Generic diberi isi yang tidak sejenis',
            'Pakai koleksi yang isinya sejenis',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira `Antrean[int]` menolak teks saat program berjalan',
            'Tipenya tertulis jelas di kode',
            'Python tidak memeriksanya, hanya mypy yang menolak',
          ],
          [
            'Membuat class induk hanya supaya beberapa class bisa dipakai bersama',
            'Begitulah inheritance diajarkan',
            'Protocol cukup, tanpa mengubah class-class itu',
          ],
          [
            'Mempercayai TypedDict untuk data JSON dari luar',
            'mypy tidak protes',
            'Isi file tidak diperiksa, kunci yang berubah baru ketahuan saat berjalan',
          ],
          [
            'Memakai generic untuk koleksi yang isinya campuran',
            'Terdengar paling fleksibel',
            'Tipe yang ditebak menjadi object dan hampir tidak berguna',
          ],
        ],
      ),
      p(
        'Baris ketiga tabel berlaku untuk semua data dari luar program, entah JSON, CSV, atau ketikan pengguna. Anotasi menyatakan bentuk yang diharapkan, dan mypy memeriksa bahwa kodemu memakai bentuk itu dengan benar. Memastikan data yang datang memang berbentuk seperti itu tetap tugas validasi saat program berjalan.',
      ),
      callout(
        'info',
        'Pilih yang paling sederhana',
        'Untuk data buatan sendiri, dataclass. Untuk dict dari luar seperti JSON, TypedDict. Untuk menerima objek dari berbagai class yang punya kemampuan sama, Protocol. Generic hanya bila tipe keluaran memang bergantung pada tipe masukan.',
      ),

      references(
        {
          label: 'Generic functions',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#generic-functions',
          source: 'Python',
          note: 'Sintaks tipe parameter baru di 3.12',
        },
        {
          label: 'Generic classes',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#generic-classes',
          source: 'Python',
        },
        {
          label: 'typing.Protocol',
          href: 'https://docs.python.org/3.14/library/typing.html#typing.Protocol',
          source: 'Python',
          note: 'Static duck typing dan runtime_checkable',
        },
        {
          label: 'typing.TypedDict',
          href: 'https://docs.python.org/3.14/library/typing.html#typing.TypedDict',
          source: 'Python',
          note: 'Saat berjalan hanya dict biasa',
        },
        {
          label: 'Generics',
          href: 'https://typing.python.org/en/latest/reference/generics.html',
          source: 'Python',
        },
        {
          label: 'Protocols and structural subtyping',
          href: 'https://typing.python.org/en/latest/reference/protocols.html',
          source: 'Python',
        },
        {
          label: 'mypy: TypedDict',
          href: 'https://mypy.readthedocs.io/en/stable/typed_dict.html',
          source: 'mypy',
        },
      ),
    ],
  ),
  written(
    'praktik-type-laporan',
    'Praktik: Program Laporan Bertipe',
    19,
    'Menganotasi program laporan harian dari Python Menengah 5.4 sampai mypy --strict bersih, mulai dari dua puluh error, memakai TypedDict untuk hasil ringkas dan tipe abstrak untuk parameter, memindahkan pilihan command line dari Namespace yang bertipe Any ke dataclass Pilihan, lalu membuktikan pilihan itu menangkap bug yang lolos lewat Any.',
    [
      p(
        'Program laporan harian dari praktik 5.4 Python Menengah sudah dipakai Bu Rina setiap malam selama berminggu-minggu. Dimas akan menambah fitur baru dan ingin mypy menjaganya, tetapi program itu ditulis sebelum ia mengenal anotasi. Menjalankan mypy biasa tidak menemukan apa pun, dan itu justru yang membuatnya curiga.',
      ),
      p(
        'Praktik ini menutup Bab 3 dengan menganotasi seluruh program itu sampai `mypy --strict` bersih, menepati janji praktik 5.4 Python Menengah. Hampir semua alat dari sub-bab 3.1 sampai 3.4 terpakai di sini. Satu perubahan desain juga dilakukan, karena ternyata ada bagian program yang tidak akan pernah bisa diperiksa mypy bila dibiarkan seperti semula.',
      ),

      terms(
        {
          term: 'anotasi bertahap (gradual typing)',
          meaning:
            'Menambah anotasi sedikit demi sedikit ke program yang sudah ada, sementara bagian yang belum dianotasi tetap berjalan seperti biasa.',
        },
        {
          term: 'batas Any',
          meaning:
            'Tempat nilai bertipe Any masuk ke program, misalnya hasil `json.load` atau atribut `Namespace` dari argparse. Setelah lewat batas itu, mypy tidak bisa memeriksa nilai tersebut.',
        },
        {
          term: '`argparse.Namespace`',
          meaning:
            'Objek hasil `parse_args` dari sub-bab 5.3 Python Menengah. Atributnya dibuat saat program berjalan, sehingga mypy menganggap semuanya Any.',
        },
      ),

      h2('1. Titik awal'),
      code(
        'python',
        `
        """Laporan harian Kopi Pagi dari ekspor mesin kasir, sebagai perintah command line."""

        import argparse
        import csv
        import json
        import logging
        import re
        import sys
        from collections import Counter
        from dataclasses import dataclass
        from datetime import date, datetime
        from pathlib import Path
        from zoneinfo import ZoneInfo

        FOLDER = Path(__file__).parent
        WIB = ZoneInfo("Asia/Jakarta")
        HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
        POLA_KODE = re.compile(r"[A-Z]{2}-\\d{2}")

        logger = logging.getLogger(__name__)


        @dataclass(frozen=True)
        class Menu:
            """Satu menu dari menu.json."""

            kode: str
            nama: str
            harga: int


        @dataclass(frozen=True)
        class Transaksi:
            """Satu baris ekspor mesin kasir yang sudah diperiksa."""

            id: str
            waktu: datetime
            kode: str
            jumlah: int

            @classmethod
            def dari_baris(cls, baris):
                """Buat Transaksi dari dict hasil DictReader, atau ValueError bila rusak."""
                if not POLA_KODE.fullmatch(baris["kode"]):
                    raise ValueError(f"kode {baris['kode']!r} tidak berbentuk XX-00")
                return cls(
                    id=baris["id"],
                    waktu=datetime.fromisoformat(baris["waktu"]).astimezone(WIB),
                    kode=baris["kode"],
                    jumlah=int(baris["jumlah"]),
                )


        def format_rupiah(nilai):
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")


        def baca_menu(path):
            """Dict kode menu ke Menu."""
            with open(path, encoding="utf-8") as f:
                return {item["kode"]: Menu(**item) for item in json.load(f)}


        def baca_transaksi(path, menu):
            """Transaksi yang sah. Baris rusak, ganda, atau berkode asing dilewati."""
            sah = []
            sudah_ada = set()
            with open(path, newline="", encoding="utf-8") as f:
                pembaca = csv.DictReader(f)
                for baris in pembaca:
                    nomor = pembaca.line_num
                    try:
                        t = Transaksi.dari_baris(baris)
                    except ValueError as err:
                        logger.warning("Baris %s dilewati, %s", nomor, err)
                        continue
                    if t.id in sudah_ada:
                        logger.warning("Baris %s dilewati, id %s ganda", nomor, t.id)
                        continue
                    if t.kode not in menu:
                        logger.warning("Baris %s dilewati, kode %s asing", nomor, t.kode)
                        continue
                    sudah_ada.add(t.id)
                    sah.append(t)
            logger.debug("%s transaksi sah dari %s", len(sah), path.name)
            return sah


        def ringkas(transaksi, menu):
            """Total, porsi per menu, dan jam tersibuk. Transaksi tidak boleh kosong."""
            porsi = Counter()
            per_jam = Counter()
            for t in transaksi:
                porsi[t.kode] += t.jumlah
                per_jam[t.waktu.hour] += 1
            total = sum(menu[kode].harga * jumlah for kode, jumlah in porsi.items())
            jam, banyak = per_jam.most_common(1)[0]
            return {
                "transaksi": len(transaksi),
                "total": total,
                "porsi": porsi,
                "jam": jam,
                "banyak": banyak,
            }


        def teks_laporan(tanggal, ringkasan, menu, top):
            """Laporan yang enak dibaca Bu Rina."""
            baris = [
                f"Laporan Kopi Pagi, {HARI[tanggal.weekday()]} {tanggal.isoformat()}",
                f"Transaksi sah   : {ringkasan['transaksi']}",
                f"Total penjualan : {format_rupiah(ringkasan['total'])}",
                "",
                f"{top} menu terlaris:",
            ]
            for kode, jumlah in ringkasan["porsi"].most_common(top):
                baris.append(f"  {kode}  {menu[kode].nama:<18}{jumlah:>3} porsi")
            jam, banyak = ringkasan["jam"], ringkasan["banyak"]
            baris += ["", f"Jam tersibuk: {jam:02d}.00 WIB, {banyak} transaksi"]
            return "\\n".join(baris) + "\\n"


        def data_json(tanggal, ringkasan):
            """Ringkasan untuk program lain."""
            return {
                "tanggal": tanggal.isoformat(),
                "transaksi": ringkasan["transaksi"],
                "total": ringkasan["total"],
                "porsi": dict(sorted(ringkasan["porsi"].items())),
                "jam_tersibuk": ringkasan["jam"],
            }


        def buat_parser():
            """Parser command line laporan harian."""
            parser = argparse.ArgumentParser(
                description="Laporan harian Kopi Pagi dari ekspor mesin kasir.",
                suggest_on_error=True,
            )
            parser.add_argument(
                "tanggal", type=date.fromisoformat, help="tanggal laporan, misalnya 2026-11-21"
            )
            parser.add_argument(
                "--format",
                choices=["teks", "json", "semua"],
                default="semua",
                metavar="JENIS",
                help="teks, json, atau semua (bawaan %(default)s)",
            )
            parser.add_argument(
                "--top",
                type=int,
                default=3,
                metavar="N",
                help="banyak menu terlaris (bawaan %(default)s)",
            )
            parser.add_argument(
                "-v", "--verbose", action="store_true", help="tampilkan catatan DEBUG"
            )
            return parser


        def main():
            args = buat_parser().parse_args()
            tingkat = logging.DEBUG if args.verbose else logging.INFO
            logging.basicConfig(level=tingkat, format="%(levelname)s %(message)s")
            folder_data = FOLDER / "data"
            nama = args.tanggal.isoformat()
            try:
                menu = baca_menu(folder_data / "menu.json")
                transaksi = baca_transaksi(folder_data / f"transaksi-{nama}.csv", menu)
            except FileNotFoundError as err:
                logger.error("File tidak ditemukan, %s", Path(err.filename).name)
                return 1
            if not transaksi:
                logger.error("Tidak ada transaksi sah untuk %s", nama)
                return 1
            ringkasan = ringkas(transaksi, menu)
            folder_laporan = FOLDER / "laporan"
            folder_laporan.mkdir(exist_ok=True)
            if args.format in ("teks", "semua"):
                path = folder_laporan / f"{nama}.txt"
                teks = teks_laporan(args.tanggal, ringkasan, menu, args.top)
                path.write_text(teks, encoding="utf-8")
                print("Ditulis:", path.relative_to(FOLDER))
            if args.format in ("json", "semua"):
                path = folder_laporan / f"{nama}.json"
                data = data_json(args.tanggal, ringkasan)
                teks = json.dumps(data, indent=2, ensure_ascii=False)
                path.write_text(teks + "\\n", encoding="utf-8")
                print("Ditulis:", path.relative_to(FOLDER))
            return 0


        if __name__ == "__main__":
            sys.exit(main())
        `,
        { filename: 'laporan.py' },
      ),
      code(
        'text',
        `
        $ mypy laporan.py
        Success: no issues found in 1 source file
        $ mypy --strict laporan.py
        laporan.py:42: error: Function is missing a type annotation  [no-untyped-def]
        laporan.py:54: error: Function is missing a type annotation  [no-untyped-def]
        laporan.py:59: error: Function is missing a type annotation  [no-untyped-def]
        laporan.py:65: error: Function is missing a type annotation  [no-untyped-def]
        laporan.py:74: error: Call to untyped function "dari_baris" of "Transaksi" in typed context  [no-untyped-call]
        laporan.py:90: error: Function is missing a type annotation  [no-untyped-def]
        laporan.py:92: error: Need type annotation for "porsi"  [var-annotated]
        laporan.py:93: error: Need type annotation for "per_jam"  [var-annotated]
        laporan.py:108: error: Function is missing a type annotation  [no-untyped-def]
        laporan.py:113: error: Call to untyped function "format_rupiah" in typed context  [no-untyped-call]
        laporan.py:124: error: Function is missing a type annotation  [no-untyped-def]
        laporan.py:135: error: Function is missing a return type annotation  [no-untyped-def]
        laporan.py:164: error: Function is missing a return type annotation  [no-untyped-def]
        laporan.py:165: error: Call to untyped function "buat_parser" in typed context  [no-untyped-call]
        laporan.py:171: error: Call to untyped function "baca_menu" in typed context  [no-untyped-call]
        laporan.py:172: error: Call to untyped function "baca_transaksi" in typed context  [no-untyped-call]
        laporan.py:179: error: Call to untyped function "ringkas" in typed context  [no-untyped-call]
        laporan.py:184: error: Call to untyped function "teks_laporan" in typed context  [no-untyped-call]
        laporan.py:189: error: Call to untyped function "data_json" in typed context  [no-untyped-call]
        laporan.py:197: error: Call to untyped function "main" in typed context  [no-untyped-call]
        Found 20 errors in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Program dari praktik 5.4 Python Menengah ditampilkan ulang di atas tanpa perubahan. mypy biasa menyatakan sukses karena hampir semua fungsinya tanpa anotasi, dan sub-bab 3.2 sudah menjelaskan bahwa fungsi seperti itu tidak diperiksa. `--strict` memperlihatkan keadaan sebenarnya, dua puluh error. Polanya hanya tiga jenis, fungsi tanpa anotasi, pemanggilan fungsi tanpa anotasi, dan `Counter` kosong yang tipenya tidak bisa ditebak.',
      ),

      h2('2. Rencana anotasi'),
      table(
        ['Bagian', 'Anotasi', 'Alasannya'],
        [
          [
            '`Transaksi.dari_baris`',
            '`baris: Mapping[str, str]`, `-> Transaksi`',
            'Baris CSV berupa dict berisi teks yang hanya dibaca',
          ],
          [
            '`baca_menu`',
            '`path: Path`, `-> dict[str, Menu]`',
            'Nilai kembali konkret, sub-bab 3.3',
          ],
          [
            '`baca_transaksi`',
            '`menu: Mapping[str, Menu]`, `-> list[Transaksi]`',
            'Menu hanya dibaca, hasilnya list',
          ],
          ['`ringkas`', '`-> Ringkasan`', 'TypedDict dari sub-bab 3.4 untuk dict berkunci tetap'],
          [
            '`porsi` dan `per_jam`',
            '`Counter[str]` dan `Counter[int]`',
            '`Counter()` kosong tidak bisa ditebak isinya',
          ],
          [
            'Pilihan command line',
            'dataclass `Pilihan` dengan `Format`',
            'Atribut `Namespace` bertipe Any',
          ],
        ],
      ),
      p(
        'Urutannya dari fungsi paling dasar ke fungsi yang memakainya, sehingga setiap fungsi yang dianotasi langsung memanfaatkan anotasi fungsi yang dipanggilnya. Program lama yang besar sebaiknya dianotasi bertahap seperti ini, satu modul atau satu kelompok fungsi setiap kali, dengan `--check-untyped-defs` dari sub-bab 3.2 sebagai langkah antara.',
      ),

      h2('3. Program yang sudah bertipe'),
      code(
        'python',
        `
        """Laporan harian Kopi Pagi dari ekspor mesin kasir, sebagai perintah command line."""

        import argparse
        import csv
        import json
        import logging
        import re
        import sys
        from collections import Counter
        from collections.abc import Mapping, Sequence
        from dataclasses import dataclass
        from datetime import date, datetime
        from pathlib import Path
        from typing import Literal, TypedDict
        from zoneinfo import ZoneInfo

        FOLDER = Path(__file__).parent
        WIB = ZoneInfo("Asia/Jakarta")
        HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
        POLA_KODE = re.compile(r"[A-Z]{2}-\\d{2}")

        type Format = Literal["teks", "json", "semua"]

        logger = logging.getLogger(__name__)


        @dataclass(frozen=True)
        class Menu:
            """Satu menu dari menu.json."""

            kode: str
            nama: str
            harga: int


        @dataclass(frozen=True)
        class Transaksi:
            """Satu baris ekspor mesin kasir yang sudah diperiksa."""

            id: str
            waktu: datetime
            kode: str
            jumlah: int

            @classmethod
            def dari_baris(cls, baris: Mapping[str, str]) -> Transaksi:
                """Buat Transaksi dari dict hasil DictReader, atau ValueError bila rusak."""
                if not POLA_KODE.fullmatch(baris["kode"]):
                    raise ValueError(f"kode {baris['kode']!r} tidak berbentuk XX-00")
                return cls(
                    id=baris["id"],
                    waktu=datetime.fromisoformat(baris["waktu"]).astimezone(WIB),
                    kode=baris["kode"],
                    jumlah=int(baris["jumlah"]),
                )


        class Ringkasan(TypedDict):
            """Hasil ringkas, dipakai laporan teks dan JSON."""

            transaksi: int
            total: int
            porsi: Counter[str]
            jam: int
            banyak: int


        @dataclass(frozen=True)
        class Pilihan:
            """Pilihan command line yang sudah bertipe."""

            tanggal: date
            format: Format
            top: int
            verbose: bool


        def format_rupiah(nilai: int) -> str:
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")


        def baca_menu(path: Path) -> dict[str, Menu]:
            """Dict kode menu ke Menu."""
            with open(path, encoding="utf-8") as f:
                return {item["kode"]: Menu(**item) for item in json.load(f)}


        def baca_transaksi(path: Path, menu: Mapping[str, Menu]) -> list[Transaksi]:
            """Transaksi yang sah. Baris rusak, ganda, atau berkode asing dilewati."""
            sah: list[Transaksi] = []
            sudah_ada: set[str] = set()
            with open(path, newline="", encoding="utf-8") as f:
                pembaca = csv.DictReader(f)
                for baris in pembaca:
                    nomor = pembaca.line_num
                    try:
                        t = Transaksi.dari_baris(baris)
                    except ValueError as err:
                        logger.warning("Baris %s dilewati, %s", nomor, err)
                        continue
                    if t.id in sudah_ada:
                        logger.warning("Baris %s dilewati, id %s ganda", nomor, t.id)
                        continue
                    if t.kode not in menu:
                        logger.warning("Baris %s dilewati, kode %s asing", nomor, t.kode)
                        continue
                    sudah_ada.add(t.id)
                    sah.append(t)
            logger.debug("%s transaksi sah dari %s", len(sah), path.name)
            return sah


        def ringkas(transaksi: Sequence[Transaksi], menu: Mapping[str, Menu]) -> Ringkasan:
            """Total, porsi per menu, dan jam tersibuk. Transaksi tidak boleh kosong."""
            porsi: Counter[str] = Counter()
            per_jam: Counter[int] = Counter()
            for t in transaksi:
                porsi[t.kode] += t.jumlah
                per_jam[t.waktu.hour] += 1
            total = sum(menu[kode].harga * jumlah for kode, jumlah in porsi.items())
            jam, banyak = per_jam.most_common(1)[0]
            return {
                "transaksi": len(transaksi),
                "total": total,
                "porsi": porsi,
                "jam": jam,
                "banyak": banyak,
            }


        def teks_laporan(
            tanggal: date, ringkasan: Ringkasan, menu: Mapping[str, Menu], top: int
        ) -> str:
            """Laporan yang enak dibaca Bu Rina."""
            baris = [
                f"Laporan Kopi Pagi, {HARI[tanggal.weekday()]} {tanggal.isoformat()}",
                f"Transaksi sah   : {ringkasan['transaksi']}",
                f"Total penjualan : {format_rupiah(ringkasan['total'])}",
                "",
                f"{top} menu terlaris:",
            ]
            for kode, jumlah in ringkasan["porsi"].most_common(top):
                baris.append(f"  {kode}  {menu[kode].nama:<18}{jumlah:>3} porsi")
            jam, banyak = ringkasan["jam"], ringkasan["banyak"]
            baris += ["", f"Jam tersibuk: {jam:02d}.00 WIB, {banyak} transaksi"]
            return "\\n".join(baris) + "\\n"


        def data_json(tanggal: date, ringkasan: Ringkasan) -> dict[str, object]:
            """Ringkasan untuk program lain."""
            return {
                "tanggal": tanggal.isoformat(),
                "transaksi": ringkasan["transaksi"],
                "total": ringkasan["total"],
                "porsi": dict(sorted(ringkasan["porsi"].items())),
                "jam_tersibuk": ringkasan["jam"],
            }


        def buat_parser() -> argparse.ArgumentParser:
            """Parser command line laporan harian."""
            parser = argparse.ArgumentParser(
                description="Laporan harian Kopi Pagi dari ekspor mesin kasir.",
                suggest_on_error=True,
            )
            parser.add_argument(
                "tanggal", type=date.fromisoformat, help="tanggal laporan, misalnya 2026-11-21"
            )
            parser.add_argument(
                "--format",
                choices=["teks", "json", "semua"],
                default="semua",
                metavar="JENIS",
                help="teks, json, atau semua (bawaan %(default)s)",
            )
            parser.add_argument(
                "--top",
                type=int,
                default=3,
                metavar="N",
                help="banyak menu terlaris (bawaan %(default)s)",
            )
            parser.add_argument(
                "-v", "--verbose", action="store_true", help="tampilkan catatan DEBUG"
            )
            return parser


        def baca_pilihan(argv: Sequence[str] | None = None) -> Pilihan:
            """Baca command line sekali, lalu pindahkan ke Pilihan yang bertipe."""
            args = buat_parser().parse_args(argv)
            return Pilihan(args.tanggal, args.format, args.top, args.verbose)


        def main(argv: Sequence[str] | None = None) -> int:
            pilihan = baca_pilihan(argv)
            tingkat = logging.DEBUG if pilihan.verbose else logging.INFO
            logging.basicConfig(level=tingkat, format="%(levelname)s %(message)s")
            folder_data = FOLDER / "data"
            nama = pilihan.tanggal.isoformat()
            try:
                menu = baca_menu(folder_data / "menu.json")
                transaksi = baca_transaksi(folder_data / f"transaksi-{nama}.csv", menu)
            except FileNotFoundError as err:
                logger.error("File tidak ditemukan, %s", Path(err.filename).name)
                return 1
            if not transaksi:
                logger.error("Tidak ada transaksi sah untuk %s", nama)
                return 1
            ringkasan = ringkas(transaksi, menu)
            folder_laporan = FOLDER / "laporan"
            folder_laporan.mkdir(exist_ok=True)
            if pilihan.format in ("teks", "semua"):
                path = folder_laporan / f"{nama}.txt"
                teks = teks_laporan(pilihan.tanggal, ringkasan, menu, pilihan.top)
                path.write_text(teks, encoding="utf-8")
                print("Ditulis:", path.relative_to(FOLDER))
            if pilihan.format in ("json", "semua"):
                path = folder_laporan / f"{nama}.json"
                data = data_json(pilihan.tanggal, ringkasan)
                teks = json.dumps(data, indent=2, ensure_ascii=False)
                path.write_text(teks + "\\n", encoding="utf-8")
                print("Ditulis:", path.relative_to(FOLDER))
            return 0


        if __name__ == "__main__":
            sys.exit(main())
        `,
        { filename: 'laporan.py' },
      ),
      code(
        'text',
        `
        $ mypy --strict laporan.py
        Success: no issues found in 1 source file
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kedua puluh error hilang tanpa mengubah perilaku program. Return type `-> Transaksi` di dalam class `Transaksi` sendiri ditulis tanpa tanda kutip, karena anotasi di Python 3.14 ditunda, pelajaran sub-bab 3.1. `type Format` dan `Ringkasan` dari sub-bab 3.3 dan 3.4 memberi nama pada dua bentuk data yang dipakai berulang. `baca_menu` tetap memakai `Menu(**item)` dari JSON yang bertipe Any, sebuah batas Any yang dibiarkan, karena isinya sudah dijaga validasi menu di Python Menengah.',
      ),
      p(
        'Perubahan terbesar ada di akhir program. `baca_pilihan` membaca command line sekali, lalu memindahkan setiap atributnya ke dataclass `Pilihan` yang bertipe. `main` hanya memakai `pilihan`, tidak lagi `args`. Keduanya kini menerima `argv`, daftar argumen yang bisa diberikan langsung, sehingga `main` bisa dipanggil dari program lain dan dari uji di Bab 4 tanpa mengetik di command line. Bila `argv` None, argparse membaca `sys.argv` seperti biasa.',
      ),
      code(
        'json',
        `
        [
          {"kode": "KP-01", "nama": "Kopi susu", "harga": 18000},
          {"kode": "KP-03", "nama": "Latte", "harga": 22000},
          {"kode": "KP-04", "nama": "Café latte", "harga": 24000},
          {"kode": "MK-05", "nama": "Roti bakar, keju", "harga": 15000}
        ]
        `,
        { filename: 'data/menu.json' },
      ),
      code(
        'text',
        `
        id,waktu,kode,jumlah
        T001,2026-11-21T00:05:00+00:00,KP-01,2
        T002,2026-11-21T00:12:00+00:00,MK-05,1
        T003,2026-11-21T00:40:00+00:00,KP-03,1
        T003,2026-11-21T00:40:00+00:00,KP-03,1
        T004,2026-11-21T01:15:00+00:00,KP-09,1
        T005,2026-11-21T01:20:00+00:00,KP-04,dua
        T006,2026-11-21T01:45:00+00:00,KP-01,3
        T007,2026-11-21T05:30:00+00:00,KP-04,1
        T008,2026-11-21T05:50:00+00:00,MK-05,2
        T009,2026-11-21T06:10:00+00:00,kp-03,1
        `,
        { filename: 'data/transaksi-2026-11-21.csv' },
      ),
      code(
        'text',
        `
        $ python laporan.py 2026-11-21 --format teks --top 2
        WARNING Baris 5 dilewati, id T003 ganda
        WARNING Baris 6 dilewati, kode KP-09 asing
        WARNING Baris 7 dilewati, invalid literal for int() with base 10: 'dua'
        WARNING Baris 11 dilewati, kode 'kp-03' tidak berbentuk XX-00
        Ditulis: laporan/2026-11-21.txt
        $ cat laporan/2026-11-21.txt
        Laporan Kopi Pagi, Sabtu 2026-11-21
        Transaksi sah   : 6
        Total penjualan : 181.000

        2 menu terlaris:
          KP-01  Kopi susu           5 porsi
          MK-05  Roti bakar, keju    3 porsi

        Jam tersibuk: 07.00 WIB, 3 transaksi
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dengan data yang sama dengan praktik 5.4 Python Menengah, hasilnya sama persis, termasuk empat peringatan baris rusak. Anotasi tidak mengubah apa yang dikerjakan program, hanya apa yang bisa diperiksa sebelum program dijalankan.',
      ),

      h2('Coba sendiri'),
      p('Tebak dua tipe yang disebut `reveal_type` untuk hasil `parse_args`.'),
      code(
        'python',
        `
        from typing import reveal_type

        from laporan import buat_parser

        args = buat_parser().parse_args(["2026-11-21", "--top", "2"])
        reveal_type(args)
        reveal_type(args.top)
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ mypy --strict coba.py
        coba.py:6: note: Revealed type is "argparse.Namespace"
        coba.py:7: note: Revealed type is "Any"
        Success: no issues found in 1 source file
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`parse_args` diketahui mengembalikan `Namespace`, tetapi atributnya Any, karena atribut itu baru dibuat saat program berjalan dari `add_argument`. mypy tidak bisa tahu bahwa `top` adalah int. Itulah batas Any yang membuat `Pilihan` diperlukan.',
      ),

      h2('Rangkuman'),
      ul(
        'mypy biasa yang sukses pada program tanpa anotasi tidak berarti apa-apa, jalankan `--strict` untuk melihat keadaan sebenarnya.',
        'Anotasi bertahap dari fungsi paling dasar ke fungsi yang memakainya.',
        'Pakai TypedDict untuk dict berkunci tetap, dan beri tipe pada `Counter()` kosong.',
        'Pindahkan nilai dari batas Any, seperti `Namespace`, ke struktur bertipe sedekat mungkin dengan asalnya.',
        'Fungsi `main` yang menerima `argv` bisa dipanggil dari program lain dan dari uji.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Untuk membuktikan bahwa `Pilihan` sepadan dengan usahanya, Dimas sengaja membuat kesalahan yang sama di dua tempat, memberikan format laporan ke parameter `top` yang seharusnya angka, sekali lewat `args` dan sekali lewat `pilihan`.',
      ),
      code(
        'python',
        `
        from laporan import (
            FOLDER,
            baca_menu,
            baca_pilihan,
            baca_transaksi,
            buat_parser,
            ringkas,
            teks_laporan,
        )

        argv = ["2026-11-21", "--top", "2"]
        args = buat_parser().parse_args(argv)
        pilihan = baca_pilihan(argv)
        menu = baca_menu(FOLDER / "data" / "menu.json")
        ringkasan = ringkas(baca_transaksi(FOLDER / "data" / "transaksi-2026-11-21.csv", menu), menu)

        print(teks_laporan(args.tanggal, ringkasan, menu, args.format))
        print(teks_laporan(pilihan.tanggal, ringkasan, menu, pilihan.format))
        `,
        { filename: 'cetak_dua.py' },
      ),
      code(
        'text',
        `
        $ mypy --strict cetak_dua.py
        cetak_dua.py:18: error: Argument 4 to "teks_laporan" has incompatible type "Literal['teks', 'json', 'semua']"; expected "int"  [arg-type]
        Found 1 error in 1 file (checked 1 source file)
        $ python cetak_dua.py
        Baris 5 dilewati, id T003 ganda
        Baris 6 dilewati, kode KP-09 asing
        Baris 7 dilewati, invalid literal for int() with base 10: 'dua'
        Baris 11 dilewati, kode 'kp-03' tidak berbentuk XX-00
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/cetak_dua.py", line 17, in <module>
            print(teks_laporan(args.tanggal, ringkasan, menu, args.format))
                  ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/laporan.py", line 143, in teks_laporan
            for kode, jumlah in ringkasan["porsi"].most_common(top):
                                ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^
          File "/usr/local/lib/python3.14/collections/__init__.py", line 645, in most_common
            return heapq.nlargest(n, self.items(), key=_itemgetter(1))
                   ~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/heapq.py", line 556, in nlargest
            if n >= size:
               ^^^^^^^^^
        TypeError: '>=' not supported between instances of 'str' and 'int'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'mypy hanya menunjuk baris 18, yang memakai `pilihan.format`, karena tipenya diketahui berupa pilihan teks, bukan int. Baris 17 dengan `args.format` lolos, karena Any diterima di mana saja. Saat dijalankan, baris 17 itulah yang gagal di dalam `most_common`, jauh dari tempat kesalahannya ditulis. Peringatan baris rusak kali ini tercetak tanpa awalan WARNING, karena `cetak_dua.py` tidak memanggil `basicConfig`, sehingga logging memakai handler of last resort, seperti di sub-bab 2.5 Python Menengah.',
      ),
      p(
        'Pelajarannya berlaku untuk setiap batas Any, entah argparse, `json.load`, atau library tanpa anotasi. Ubah nilainya menjadi struktur bertipe sedekat mungkin dengan tempat ia masuk, seperti `baca_pilihan`, lalu biarkan sisa program hanya memakai struktur bertipe itu.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from collections import Counter


        def porsi_per_kode(kode_terjual: list[str]) -> Counter[str]:
            porsi = Counter()
            for kode in kode_terjual:
                porsi[kode] += 1
            return porsi
        `,
        { filename: 'hitung.py' },
      ),
      code(
        'text',
        `
        $ mypy --strict hitung.py
        hitung.py:5: error: Need type annotation for "porsi"  [var-annotated]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Counter()` kosong tidak memberi petunjuk apa isinya, sehingga mypy meminta anotasi. Error ini juga muncul tanpa `--strict`, karena tanpa tipenya mypy tidak bisa memeriksa pemakaian `porsi` berikutnya. Perbaikannya `porsi: Counter[str] = Counter()`, seperti di `ringkas`.',
      ),
      code(
        'python',
        `
        from collections import Counter


        def porsi_per_kode(kode_terjual: list[str]) -> Counter:
            porsi: Counter = Counter()
            for kode in kode_terjual:
                porsi[kode] += 1
            return porsi
        `,
        { filename: 'hitung.py' },
      ),
      code(
        'text',
        `
        $ mypy --strict hitung.py
        hitung.py:4: error: Missing type arguments for generic type "Counter"  [type-arg]
        hitung.py:5: error: Missing type arguments for generic type "Counter"  [type-arg]
        Found 2 errors in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`Counter` tanpa kurung siku berarti Counter berisi apa saja, setara dengan Counter berisi Any. `--strict` menolaknya dengan kode `type-arg`, karena tipe generic tanpa isi diam-diam mematikan pemeriksaan isinya. Sebutkan isinya, `Counter[str]`.',
      ),
      code(
        'python',
        `
        import argparse


        def banyak_terlaris(argv: list[str]) -> int:
            parser = argparse.ArgumentParser()
            parser.add_argument("--top", type=int, default=3)
            args = parser.parse_args(argv)
            return args.top
        `,
        { filename: 'top.py' },
      ),
      code(
        'text',
        `
        $ mypy --strict top.py
        top.py:8: error: Returning Any from function declared to return "int"  [no-any-return]
        Found 1 error in 1 file (checked 1 source file)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`args.top` bertipe Any, dan `--strict` menolak fungsi beranotasi int yang mengembalikan Any, karena anotasi int itu tidak dijamin apa pun. Ini pesan yang muncul tepat di batas Any. Perbaikannya memindahkan nilai ke tipe yang jelas, misalnya `top: int = args.top` lalu `return top`, atau memakai pola `Pilihan`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Function is missing a type annotation  [no-untyped-def]`',
            'Fungsi tanpa anotasi di mode `--strict`',
            'Anotasi parameter dan nilai kembali',
          ],
          [
            '`Call to untyped function ... in typed context  [no-untyped-call]`',
            'Fungsi beranotasi memanggil fungsi tanpa anotasi',
            'Anotasi fungsi yang dipanggil lebih dulu',
          ],
          [
            '`Need type annotation for "porsi"  [var-annotated]`',
            'Wadah kosong tidak bisa ditebak isinya',
            '`porsi: Counter[str] = Counter()`',
          ],
          [
            '`Missing type arguments for generic type "Counter"  [type-arg]`',
            'Tipe generic tanpa isi',
            '`Counter[str]`',
          ],
          [
            '`Returning Any from function declared to return "int"  [no-any-return]`',
            'Nilai dari batas Any dikembalikan langsung',
            'Pindahkan ke variabel atau struktur bertipe',
          ],
          [
            'Bug lolos mypy lalu gagal saat berjalan',
            'Nilainya Any, misalnya atribut `Namespace`',
            'Pola `Pilihan`, ubah ke struktur bertipe sedini mungkin',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Puas dengan mypy biasa yang sukses pada program lama',
            'Tidak ada error',
            'Fungsi tanpa anotasi tidak diperiksa, `--strict` memperlihatkan dua puluh error',
          ],
          [
            'Menganotasi seluruh program besar dalam satu kali kerja',
            'Selesai sekaligus',
            'Ratusan error bersamaan, lalu ditinggalkan setengah jalan',
          ],
          [
            'Memakai `args` dari argparse di seluruh program',
            'Itu yang diajarkan dokumentasi argparse',
            'Semua atributnya Any, sehingga kesalahan seperti studi kasus lolos',
          ],
          [
            'Menambah `Any` atau `# type: ignore` sampai `--strict` diam',
            'Tujuannya terlihat tercapai',
            'Pemeriksaan dimatikan tepat di tempat yang paling butuh',
          ],
        ],
      ),
      p(
        'Baris ketiga tabel bukan kesalahan argparse. Dokumentasinya memang mengajarkan `args`, dan itu benar untuk program kecil. Masalahnya baru terasa saat program tumbuh dan nilai `args` mengalir ke banyak fungsi. Pola `Pilihan` membatasi Any di satu fungsi kecil yang mudah diperiksa dengan mata, sehingga sisa program kembali berada dalam jangkauan mypy.',
      ),
      callout(
        'info',
        'Bab 3 selesai',
        'Program laporan kini bertipe dan `main` menerima `argv`. Bab 4 memakainya untuk menulis uji dengan pytest, menggantikan `uji_laporan.py` dari praktik 5.4 Python Menengah. Mulai Bab 4, mypy tetap bisa dijalankan kapan saja dengan perintah yang sama.',
      ),

      references(
        {
          label: 'mypy: Using mypy with an existing codebase',
          href: 'https://mypy.readthedocs.io/en/stable/existing_code.html',
          source: 'mypy',
          note: 'Anotasi bertahap pada program lama',
        },
        {
          label: 'mypy: --strict',
          href: 'https://mypy.readthedocs.io/en/stable/command_line.html#cmdoption-mypy-strict',
          source: 'mypy',
        },
        {
          label: 'argparse.ArgumentParser.parse_args',
          href: 'https://docs.python.org/3.14/library/argparse.html#argparse.ArgumentParser.parse_args',
          source: 'Python',
          note: 'args berupa daftar argumen, bawaan sys.argv',
        },
        {
          label: 'typing.TypedDict',
          href: 'https://docs.python.org/3.14/library/typing.html#typing.TypedDict',
          source: 'Python',
        },
        {
          label: 'Typing Best Practices',
          href: 'https://typing.python.org/en/latest/reference/best_practices.html',
          source: 'Python',
        },
      ),
    ],
  ),
];
