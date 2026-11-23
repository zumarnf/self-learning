import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Menengah — Chapter 1, five lessons.
 *
 * How code is organised and run outside a single file: modules and what import really does,
 * packages with absolute and relative imports and `python -m`, virtual environments, pip against
 * the real PyPI, and a tour of the standard library.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python. Transcripts captioned as
 * connected to PyPI ran with PYPI=1, in a container with a network (planning.md K15), and the venv
 * prompt `(.venv) $` is enforced by the runner (K16).
 */
export const lessons: LessonDraft[] = [
  written(
    'import-dan-modul',
    'Import dan Modul',
    13,
    'Tiga bentuk import, isi modul yang hanya dijalankan sekali, urutan Python mencari modul lewat sys.path, folder __pycache__, gaya import menurut PEP 8, dan bahaya file yang bernama sama dengan modul standard library.',
    [
      p(
        'Di sub-bab 5.6 Python Dasar, Dimas memecah kasir menjadi fungsi dan memakainya dari program pesan antar lewat `import`. Sebulan kemudian folder Kopi Pagi berisi belasan file, dari kasir, pesan antar, dan laporan sampai file uji. Suatu sore, script laporan yang kemarin berjalan baik tiba-tiba berhenti dengan `AttributeError` tentang modul `statistics`, padahal Dimas tidak menyentuh script itu sama sekali. Penyebabnya file yang ia buat sendiri pagi harinya.',
      ),
      p(
        'Sub-bab 5.6 baru memperkenalkan `import` sekilas. Sub-bab ini membongkar apa yang sebenarnya terjadi saat sebuah modul di-import, yaitu bentuk-bentuk import, kapan isi modul dijalankan, di folder mana Python mencarinya, folder `__pycache__` yang dijanjikan sub-bab 5.6, dan cara menulis import yang rapi. Di akhir, misteri `statistics` milik Dimas terjawab.',
      ),

      terms(
        {
          term: 'module (modul)',
          meaning:
            'File `.py` yang isinya bisa dipakai file lain lewat `import`. Nama modulnya adalah nama file tanpa `.py`, sehingga `rupiah.py` menjadi modul `rupiah`.',
        },
        {
          term: '`import`',
          meaning:
            'Pernyataan yang memuat sebuah modul lalu memberi nama untuknya di file yang memanggil. `import rupiah` membuat nama `rupiah` yang menunjuk objek modul, sehingga fungsinya dipanggil dengan `rupiah.format_rupiah(...)`.',
        },
        {
          term: 'standard library',
          meaning:
            'Kumpulan modul yang ikut terpasang bersama Python, seperti `random`, `statistics`, dan `sys`, sehingga bisa langsung di-import tanpa memasang apa pun. Sub-bab 1.5 mengajak berkeliling di dalamnya.',
        },
        {
          term: '`sys.path`',
          meaning:
            'List folder tempat Python mencari file modul, diperiksa dari depan ke belakang. Saat sebuah script dijalankan, isi pertamanya adalah folder tempat script itu berada.',
        },
        {
          term: '`sys.modules`',
          meaning:
            'Dict berisi modul yang sudah dimuat selama program berjalan. Import kedua untuk modul yang sama langsung mengambil dari sini, sehingga isi modul tidak dijalankan ulang.',
        },
        {
          term: '`__pycache__` dan `.pyc`',
          meaning:
            'Folder yang dibuat Python di samping modul yang di-import, berisi versi terjemahan modul dalam file berakhiran `.pyc`. Tutorial resmi menyebut gunanya mempercepat pemuatan dan prosesnya sepenuhnya otomatis.',
        },
        {
          term: 'shadowing modul',
          meaning:
            'Keadaan ketika file buatanmu bernama sama dengan modul standard library, misalnya `statistics.py`. Karena folder script diperiksa lebih dulu, file itulah yang di-import, dan modul aslinya tertutup.',
        },
      ),

      h2('1. Tiga bentuk import'),
      code(
        'python',
        `
        """Format angka rupiah untuk struk Kopi Pagi."""


        def format_rupiah(nilai):
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")
        `,
        { filename: 'rupiah.py' },
      ),
      code(
        'text',
        `
        >>> import rupiah
        >>> rupiah.format_rupiah(54000)
        '54.000'
        >>> from rupiah import format_rupiah
        >>> format_rupiah(54000)
        '54.000'
        >>> import rupiah as rp
        >>> rp.format_rupiah(1250000)
        '1.250.000'
        >>> type(rupiah)
        <class 'module'>
        >>> rupiah.__doc__
        'Format angka rupiah untuk struk Kopi Pagi.'
        >>> rupiah.__file__
        '/home/dimas/belajar-python/rupiah.py'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File `rupiah.py` berisi satu fungsi dan satu docstring di baris pertamanya. Dari REPL yang dibuka di folder yang sama, modul itu dipakai dengan tiga cara. `import rupiah` membuat satu nama, `rupiah`, yang menunjuk objek modul, sehingga fungsinya dipanggil lengkap dengan nama modul di depannya. `from rupiah import format_rupiah` mengambil nama fungsinya langsung, sehingga bisa dipanggil tanpa awalan. `import rupiah as rp` memuat modul yang sama dengan nama yang lebih pendek. Tutorial resmi menyebut bentuk `as` bekerja persis seperti `import rupiah`, dan bedanya hanya nama yang dipakai.',
      ),
      p(
        'Tiga baris terakhir memperlihatkan bahwa modul adalah objek biasa bertipe `module`. Docstring di baris pertama file tersimpan di `__doc__`, sama seperti docstring fungsi di sub-bab 5.1, dan `__file__` mencatat path file yang dimuat. Atribut terakhir ini menjawab pertanyaan file mana yang sebenarnya di-import, pertanyaan yang ternyata penting di studi kasus nanti.',
      ),

      h2('2. Isi modul dijalankan sekali'),
      code(
        'python',
        `
        print("Memuat menu...")

        MENU = {"KP-01": ("Kopi susu", 18000), "KP-03": ("Latte", 22000), "MK-02": ("Croissant", 20000)}
        `,
        { filename: 'menu.py' },
      ),
      code(
        'python',
        `
        import sys

        import menu
        import menu

        print(len(menu.MENU), "menu")
        print("menu" in sys.modules)
        `,
        { filename: 'cek_import.py' },
      ),
      code(
        'text',
        `
        $ python3 cek_import.py
        Memuat menu...
        3 menu
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`menu.py` mencetak Memuat menu di baris pertamanya, dan `cek_import.py` meng-import-nya dua kali, tetapi pesan itu hanya muncul sekali. Saat sebuah modul pertama kali di-import, Python menjalankan seluruh isinya dari atas ke bawah, lalu menyimpan objek modulnya di `sys.modules`. Import berikutnya langsung mengambil dari sana tanpa menjalankan ulang, dan True di baris terakhir membuktikan modulnya tersimpan. Tutorial resmi menyebut pernyataan di dalam modul hanya dijalankan pertama kali nama modul itu ditemui di pernyataan import.',
      ),
      p(
        'Sifat ini punya akibat yang sering membingungkan di REPL. Bila kamu mengubah `rupiah.py` lalu mengetik `import rupiah` lagi di REPL yang masih terbuka, perubahannya tidak terlihat, karena modul lama masih tersimpan. Tutorial resmi menyarankan memulai ulang interpreter, atau memakai `importlib.reload()` untuk satu modul yang sedang dicoba.',
      ),

      h2('3. Di mana Python mencari modul'),
      code(
        'python',
        `
        import random
        import sys

        print(sys.path[0])
        print("sys" in sys.builtin_module_names)
        print(random.__file__)
        `,
        { filename: 'cari.py' },
      ),
      code(
        'text',
        `
        $ python3 cari.py
        /home/dimas/belajar-python
        True
        /usr/local/lib/python3.14/random.py
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Saat menemui `import random`, Python lebih dulu memeriksa modul bawaan yang tertanam di interpreter, yang namanya tercatat di `sys.builtin_module_names`. `sys` termasuk di sana, terbukti dari True di baris kedua. Bila tidak ada di sana, Python mencari file bernama `random.py` di setiap folder dalam list `sys.path`, dari depan ke belakang. Dokumentasi `sys.path` menyebut isi pertamanya adalah folder tempat script yang dijalankan berada, seperti terlihat di baris pertama keluaran.',
      ),
      p(
        'Baris ketiga memperlihatkan file `random.py` asli milik standard library, di folder instalasi Python. Di laptopmu path-nya berbeda, tergantung tempat Python dipasang, tetapi urutannya sama. Folder script selalu diperiksa sebelum folder standard library. Ingat urutan ini, karena itulah kunci studi kasus di akhir sub-bab.',
      ),

      h2('4. Folder __pycache__'),
      code(
        'python',
        `
        from rupiah import format_rupiah

        print("Total", format_rupiah(56000))
        `,
        { filename: 'struk.py' },
      ),
      code(
        'text',
        `
        $ python3 struk.py
        Total 56.000
        $ ls __pycache__
        menu.cpython-314.pyc  rupiah.cpython-314.pyc
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Folder `__pycache__` muncul sendiri di samping modul yang pernah di-import. Isinya file `.pyc` untuk `menu` dan `rupiah`, dua modul yang di-import di bagian-bagian sebelumnya. Tutorial resmi menjelaskan bahwa Python menyimpan versi terjemahan setiap modul di sana supaya pemuatan berikutnya lebih cepat, dan potongan cpython-314 di nama file menandai interpreter dan versinya. Python juga membandingkan waktu perubahan file sumber dengan versi terjemahannya, sehingga modul yang diubah otomatis diterjemahkan ulang.',
      ),
      p(
        'Perhatikan juga yang tidak ada di sana. `struk.py`, `cek_import.py`, dan `cari.py` dijalankan langsung dari terminal, dan tutorial resmi menyebut Python tidak menyimpan hasil terjemahan untuk modul yang dimuat langsung dari command line. Folder ini sepenuhnya diurus Python, sehingga aman diabaikan dan tidak perlu ikut disimpan ke Git.',
      ),

      h2('5. Menulis import yang rapi'),
      code(
        'python',
        `
        """Laporan harian Kopi Pagi."""

        import statistics
        import sys

        from rupiah import format_rupiah

        penjualan = [1250000, 980000, 1430000]
        print("Python", sys.version_info.major, sys.version_info.minor)
        print("Rata-rata", format_rupiah(statistics.mean(penjualan)))
        `,
        { filename: 'laporan_harian.py' },
      ),
      code(
        'text',
        `
        $ python3 laporan_harian.py
        Python 3 14
        Rata-rata 1.220.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'PEP 8 memberi aturan import yang dipakai hampir semua project Python. Import ditulis di bagian paling atas file, sesudah docstring modul, dan setiap modul di barisnya sendiri. Import dikelompokkan menjadi standard library, library pihak ketiga, lalu modul milik project sendiri, dengan satu baris kosong di antara kelompok. `laporan_harian.py` mengikuti aturan itu. `statistics` dan `sys` berada di kelompok pertama, dan `rupiah` milik Dimas di kelompok terakhir. Kelompok library pihak ketiga baru muncul setelah sub-bab 1.4 memasang library pertama dari PyPI.',
      ),
      p(
        '`sys.version_info` memberi nomor versi Python yang sedang berjalan, cara yang lebih andal daripada menebak dari perintah yang diketik. `statistics.mean` menghitung rata-rata, dan sub-bab 1.5 membahas modul seperti ini lebih jauh. Ada juga bentuk `from rupiah import *` yang mengambil semua nama sekaligus. PEP 8 meminta bentuk ini dihindari, karena pembaca tidak bisa tahu nama mana yang tersedia dan dari mana asalnya, dan tutorial resmi menyebut kebanyakan programmer Python memang tidak memakainya.',
      ),

      h2('Coba sendiri'),
      p(
        'Buat `laporan.py` dan `kasir.py` di folder yang sama dengan `menu.py` dari bagian 2. Tebak urutan tiga baris yang dicetak `kasir.py`, dengan mengingat bahwa `kasir.py` dan `laporan.py` sama-sama meng-import `menu`.',
      ),
      code(
        'python',
        `
        import menu

        print("laporan siap,", len(menu.MENU), "menu")
        `,
        { filename: 'laporan.py' },
      ),
      code(
        'python',
        `
        import menu
        import laporan

        print("kasir siap")
        `,
        { filename: 'kasir.py' },
      ),
      code(
        'text',
        `
        $ python3 kasir.py
        Memuat menu...
        laporan siap, 3 menu
        kasir siap
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`kasir.py` meng-import `menu` lebih dulu, sehingga Memuat menu tercetak. Lalu ia meng-import `laporan`, dan `laporan.py` meng-import `menu` lagi. Modul itu sudah ada di `sys.modules`, sehingga tidak dijalankan ulang. Baris laporan siap tercetak saat isi `laporan` dijalankan, dan kasir siap muncul paling akhir.',
      ),

      h2('Rangkuman'),
      ul(
        '`import modul`, `from modul import nama`, dan `import modul as singkatan` memuat modul yang sama dengan cara memberi nama yang berbeda.',
        'Isi modul dijalankan sekali saat pertama di-import, lalu disimpan di `sys.modules`. Di REPL, perubahan modul baru terlihat setelah REPL dimulai ulang atau `importlib.reload`.',
        'Python memeriksa modul bawaan lebih dulu, lalu folder-folder di `sys.path`, dan isi pertamanya adalah folder script.',
        '`__pycache__` berisi file `.pyc` untuk modul yang di-import, diurus Python sepenuhnya, dan tidak dibuat untuk script yang dijalankan langsung.',
        'Tulis import di atas file, satu modul per baris, dikelompokkan menurut PEP 8, dan jangan menamai file sama dengan modul standard library.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke sore Dimas. Paginya ia belajar statistik dan menyimpan catatan percobaannya di file bernama `statistics.py`, di folder yang sama dengan script laporannya. Sorenya ia menjalankan `rata_rata.py`, script lama yang meng-import modul `statistics` milik standard library.',
      ),
      code(
        'python',
        `
        # Catatan percobaan Dimas saat belajar statistik
        nilai = [1250000, 980000, 1430000]
        print(sum(nilai) / len(nilai))
        `,
        { filename: 'statistics.py' },
      ),
      code(
        'python',
        `
        import statistics

        penjualan = [1250000, 980000, 1430000]
        print("Rata-rata:", statistics.mean(penjualan))
        `,
        { filename: 'rata_rata.py' },
      ),
      code(
        'text',
        `
        $ python3 rata_rata.py
        1220000.0
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/rata_rata.py", line 4, in <module>
            print("Rata-rata:", statistics.mean(penjualan))
                                ^^^^^^^^^^^^^^^
        AttributeError: module 'statistics' has no attribute 'mean' (consider renaming '/home/dimas/belajar-python/statistics.py' since it has the same name as the standard library module named 'statistics' and prevents importing that standard library module)
        $ python3 -c "import statistics; print(statistics.__file__)"
        1220000.0
        /home/dimas/belajar-python/statistics.py
        $ mv statistics.py coba_statistik.py
        $ python3 rata_rata.py
        Rata-rata: 1220000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama keluaran, `1220000.0`, berasal dari catatan percobaan Dimas, bukan dari `rata_rata.py`. Itu bukti bahwa `import statistics` memuat file buatan Dimas, karena folder script diperiksa sebelum folder standard library. File itu tidak punya fungsi `mean`, sehingga baris 4 gagal. Sejak Python 3.13, pesannya ikut menyebut penyebabnya dan menyarankan mengganti nama file. Perintah kedua memastikannya dengan `__file__`, dan path yang tercetak berada di folder project, bukan di folder instalasi Python. Dimas mengganti nama catatannya dengan `mv`, dan script lamanya kembali berjalan.',
      ),
      p(
        'Pelajarannya, jangan menamai file sama dengan modul standard library. Nama yang mudah tertabrak adalah nama topik yang sedang dipelajari, seperti `random.py`, `statistics.py`, `json.py`, atau `csv.py`. Bila sebuah modul standard library tiba-tiba kehilangan fungsi yang jelas ada di dokumentasinya, periksa `__file__`-nya seperti Dimas.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        import rupiah

        print(rupiah.format_rupia(54000))
        `,
        { filename: 'cetak.py' },
      ),
      code(
        'text',
        `
        $ python3 cetak.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/cetak.py", line 3, in <module>
            print(rupiah.format_rupia(54000))
                  ^^^^^^^^^^^^^^^^^^^
        AttributeError: module 'rupiah' has no attribute 'format_rupia'. Did you mean: 'format_rupiah'?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Nama yang diminta tidak ada di dalam modul. Pesannya menyebut nama modulnya, dan seperti `ImportError` di sub-bab 5.6, Python menebak nama yang dimaksud. Jenis error yang sama muncul di studi kasus, tetapi di sana sarannya berupa mengganti nama file, karena penyebabnya file yang menutupi modul aslinya.',
      ),
      code(
        'python',
        `
        import rupiah

        print("Laporan", rupiah.format_rupiah(1250000))
        `,
        { filename: 'laporan/harian.py' },
      ),
      code(
        'text',
        `
        $ python3 laporan/harian.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/laporan/harian.py", line 1, in <module>
            import rupiah
        ModuleNotFoundError: No module named 'rupiah'
        $ cd laporan
        $ python3 harian.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/laporan/harian.py", line 1, in <module>
            import rupiah
        ModuleNotFoundError: No module named 'rupiah'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`rupiah.py` ada di folder project, dan terminal pun sedang berada di sana, tetapi Python tetap tidak menemukannya. Ingat bagian 3, isi pertama `sys.path` adalah folder tempat script berada, yaitu `laporan`, bukan folder tempat terminal berada. Masuk ke folder `laporan` dengan `cd` juga tidak menolong, karena `rupiah.py` memang tidak ada di sana. Cara yang benar untuk project bertingkat seperti ini adalah package dan `python3 -m`, tema sub-bab 1.2.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`AttributeError: module 'rupiah' has no attribute 'format_rupia'`",
            'Nama di dalam modul salah ketik',
            'Ikuti saran Did you mean',
          ],
          [
            "`AttributeError: module 'statistics' has no attribute 'mean' (consider renaming ...)`",
            'File buatanmu menutupi modul standard library',
            'Ganti nama file itu',
          ],
          [
            "`ModuleNotFoundError: No module named 'rupiah'`",
            'Modulnya ada di folder lain, bukan di folder script',
            'Susun sebagai package dan jalankan dengan `python3 -m`, seperti di sub-bab 1.2',
          ],
          [
            'Perubahan modul tidak terlihat di REPL',
            'Modul hanya dimuat sekali per sesi',
            'Mulai ulang REPL, atau pakai `importlib.reload`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menamai file sama dengan modul standard library, seperti `random.py`',
            'Nama file menggambarkan isinya',
            'Script lain di folder itu meng-import file tersebut, bukan modul aslinya',
          ],
          [
            'Memakai `from modul import *`',
            'Semua nama langsung tersedia',
            'PEP 8 memintanya dihindari, karena pembaca tidak tahu nama mana datang dari mana',
          ],
          [
            'Mengubah modul lalu meng-import ulang di REPL yang sama',
            'Import terasa seperti memuat ulang file',
            'Modul hanya dimuat sekali per sesi, sehingga versi lama yang terus dipakai',
          ],
          [
            'Menjalankan script di subfolder dan berharap modul di folder project ditemukan',
            'Terminal sedang berada di folder project',
            'Python mencari di folder script, bukan di folder terminal',
          ],
        ],
      ),
      p(
        'Baris pertama tabel paling menjebak, karena error-nya muncul di script yang tidak berubah, jauh dari file penyebabnya. Dimas tidak menyentuh `rata_rata.py`, tetapi script itulah yang rusak. Biasakan memeriksa `__file__` setiap kali sebuah modul standard library berperilaku aneh, karena satu baris itu langsung memberi tahu file mana yang sebenarnya dimuat.',
      ),
      callout(
        'tip',
        'Nama file adalah nama modul',
        'Setiap file `.py` yang kamu buat bisa di-import dengan namanya. Pilih nama yang menggambarkan isi project-mu, seperti `rupiah.py` atau `laporan_harian.py`, dan hindari nama modul standard library. Daftar lengkapnya ada di halaman The Python Standard Library, dan sub-bab 1.5 mengajak berkeliling di sana.',
      ),

      references(
        {
          label: 'Modules',
          href: 'https://docs.python.org/3.14/tutorial/modules.html',
          source: 'Python',
          note: 'import, as, from-import, dan isi modul yang dijalankan sekali',
        },
        {
          label: 'The Module Search Path',
          href: 'https://docs.python.org/3.14/tutorial/modules.html#the-module-search-path',
          source: 'Python',
          note: 'Modul bawaan lebih dulu, lalu folder di sys.path',
        },
        {
          label: '"Compiled" Python files',
          href: 'https://docs.python.org/3.14/tutorial/modules.html#compiled-python-files',
          source: 'Python',
          note: 'Folder __pycache__ dan kapan ia tidak dipakai',
        },
        {
          label: 'sys.path',
          href: 'https://docs.python.org/3.14/library/sys.html#sys.path',
          source: 'Python',
        },
        {
          label: 'PEP 8 – Style Guide for Python Code',
          href: 'https://peps.python.org/pep-0008/#imports',
          source: 'Python',
          note: 'Letak, urutan, dan pengelompokan import, serta menghindari wildcard import',
        },
        {
          label: "What's New In Python 3.13: Improved error messages",
          href: 'https://docs.python.org/3.14/whatsnew/3.13.html#improved-error-messages',
          source: 'Python',
          note: 'Saran mengganti nama file yang menutupi modul standard library',
        },
      ),
    ],
  ),
  written(
    'package',
    'Package',
    12,
    'Mengelompokkan modul ke dalam package dengan __init__.py, meng-import dari package dan subpackage, memakai relative import, menjalankan modul dengan python -m, membuat __main__.py, dan memahami beda sys.path antara script dan python -m.',
    [
      p(
        'Sub-bab 1.1 berakhir dengan masalah. Dimas memindahkan script laporan ke folder `laporan`, dan Python tidak lagi menemukan `rupiah.py` di folder project. Folder Kopi Pagi juga makin ramai oleh menu, diskon, rupiah, struk, dan laporan yang semuanya tergeletak di tingkat yang sama. Dimas butuh cara menyusun modul-modul itu di bawah satu nama, tanpa kehilangan kemampuan meng-import-nya dari mana pun di dalam project.',
      ),
      p(
        'Python menyediakan package untuk itu, yaitu folder berisi modul yang bisa di-import seperti modul biasa. Sub-bab ini menyusun modul Kopi Pagi menjadi package `kopi_pagi`, lalu memperlihatkan dua cara import di dalamnya, cara menjalankan modul yang berada di dalam package, dan jawaban untuk masalah folder `laporan` dari sub-bab 1.1.',
      ),

      terms(
        {
          term: 'package',
          meaning:
            'Folder berisi modul dan file `__init__.py`, yang di-import dengan nama foldernya. Modul di dalamnya dipanggil dengan nama bertitik, misalnya `kopi_pagi.rupiah` untuk file `kopi_pagi/rupiah.py`.',
        },
        {
          term: '`__init__.py`',
          meaning:
            'File yang menandai sebuah folder sebagai package. Isinya dijalankan saat package itu pertama kali di-import. Tutorial resmi menyebut file ini boleh kosong.',
        },
        {
          term: 'subpackage',
          meaning:
            'Package di dalam package, misalnya folder `kopi_pagi/laporan` dengan `__init__.py`-nya sendiri, yang di-import sebagai `kopi_pagi.laporan`.',
        },
        {
          term: 'absolute import dan relative import',
          meaning:
            'Absolute import menulis nama lengkap dari package teratas, `from kopi_pagi.menu import MENU`. Relative import memakai titik untuk package tempat modul itu berada, `from .menu import MENU`. PEP 8 menganjurkan absolute import dan menerima relative import sebagai alternatif.',
        },
        {
          term: '`python -m`',
          meaning:
            'Cara menjalankan modul dengan nama modulnya, bukan path file-nya, misalnya `python3 -m kopi_pagi.cetak`. Modul dijalankan sebagai bagian dari package-nya, dan folder kerja terminal dimasukkan ke depan `sys.path`.',
        },
        {
          term: '`__main__.py`',
          meaning:
            'File di dalam package yang dijalankan saat package itu sendiri dijalankan dengan `python3 -m kopi_pagi`. Dokumentasi resmi menyebut file ini paling sering dipakai untuk menyediakan command-line interface sebuah package.',
        },
        {
          term: 'namespace package',
          meaning:
            'Folder tanpa `__init__.py` yang tetap bisa di-import di Python 3. Tutorial resmi menyebutnya fitur yang relatif lanjut, dan materi ini selalu memakai `__init__.py`.',
        },
      ),

      h2('1. Folder menjadi package'),
      code(
        'text',
        `
        belajar-python/
        ├── kopi_pagi/
        │   ├── __init__.py
        │   ├── diskon.py
        │   ├── menu.py
        │   └── rupiah.py
        └── struk.py
        `,
      ),
      p(
        'Package `kopi_pagi` adalah folder biasa berisi tiga modul dan satu file `__init__.py`. Script `struk.py` berada di luar package, di folder project. Isi keempat file di dalam package ditulis di bawah ini.',
      ),
      code(
        'python',
        `
        """Paket kasir Kopi Pagi."""
        `,
        { filename: 'kopi_pagi/__init__.py' },
      ),
      code(
        'python',
        `
        """Daftar menu dan harga Kopi Pagi."""

        MENU = {
            "KP-01": ("Kopi susu", 18000),
            "KP-03": ("Latte", 22000),
            "MK-02": ("Croissant", 20000),
        }
        `,
        { filename: 'kopi_pagi/menu.py' },
      ),
      code(
        'python',
        `
        """Aturan diskon member Kopi Pagi."""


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
        `,
        { filename: 'kopi_pagi/diskon.py' },
      ),
      code(
        'python',
        `
        """Format angka rupiah untuk struk Kopi Pagi."""


        def format_rupiah(nilai):
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")
        `,
        { filename: 'kopi_pagi/rupiah.py' },
      ),
      code(
        'python',
        `
        from kopi_pagi.diskon import persen_diskon
        from kopi_pagi.menu import MENU
        from kopi_pagi.rupiah import format_rupiah

        nama, harga = MENU["KP-03"]
        total = harga * 3
        print(nama, "x3", format_rupiah(total), "diskon", persen_diskon(total, True), "persen")
        `,
        { filename: 'struk.py' },
      ),
      code(
        'text',
        `
        $ ls kopi_pagi
        __init__.py  diskon.py  menu.py  rupiah.py
        $ python3 struk.py
        Latte x3 66.000 diskon 5 persen
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Modul di dalam package di-import dengan nama bertitik. `kopi_pagi.diskon` berarti modul `diskon` di dalam package `kopi_pagi`, persis seperti path `kopi_pagi/diskon.py` dengan garis miring diganti titik. `struk.py` berada di folder project, sehingga Python menemukan folder `kopi_pagi` di isi pertama `sys.path`, aturan yang sama dengan sub-bab 1.1. Tiga Latte berharga 66.000, masuk tingkat 50.000, sehingga diskon member-nya 5 persen.',
      ),

      h2('2. Isi __init__.py'),
      code(
        'python',
        `
        """Paket kasir Kopi Pagi."""

        from .rupiah import format_rupiah

        print("Memuat paket kopi_pagi")
        `,
        { filename: 'kopi_pagi/__init__.py' },
      ),
      code(
        'text',
        `
        >>> import kopi_pagi
        Memuat paket kopi_pagi
        >>> kopi_pagi.__doc__
        'Paket kasir Kopi Pagi.'
        >>> kopi_pagi.format_rupiah(66000)
        '66.000'
        >>> from kopi_pagi import menu
        >>> menu.MENU["MK-02"]
        ('Croissant', 20000)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__init__.py` adalah modul milik package itu sendiri. Isinya dijalankan saat `import kopi_pagi`, terbukti dari baris Memuat paket kopi_pagi, dan docstring-nya menjadi `__doc__` milik package. Baris `from .rupiah import format_rupiah` mengambil fungsi dari modul `rupiah` di package yang sama, sehingga pemakai cukup menulis `kopi_pagi.format_rupiah` tanpa perlu tahu modul mana yang menyimpannya. Baris terakhir memperlihatkan bahwa modul di dalam package juga bisa di-import dengan bentuk `from kopi_pagi import menu`.',
      ),
      p(
        'Baris `print` tadi hanya untuk membuktikan kapan `__init__.py` dijalankan. Hapus lagi, karena setiap program yang meng-import package ini ikut mencetaknya. Versi akhirnya cukup docstring dan satu import.',
      ),
      code(
        'python',
        `
        """Paket kasir Kopi Pagi."""

        from .rupiah import format_rupiah
        `,
        { filename: 'kopi_pagi/__init__.py' },
      ),

      h2('3. Relative import dan python -m'),
      code(
        'python',
        `
        """Cetak satu baris struk dari kode menu."""

        from .menu import MENU
        from .rupiah import format_rupiah

        nama, harga = MENU["KP-01"]
        print(f"{nama:<12}{format_rupiah(harga):>8}")
        `,
        { filename: 'kopi_pagi/cetak.py' },
      ),
      code(
        'text',
        `
        $ python3 -m kopi_pagi.cetak
        Kopi susu     18.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`cetak.py` berada di dalam package dan memakai relative import. Titik di `.menu` berarti modul `menu` di package yang sama dengan `cetak`. Tutorial resmi menjelaskan bahwa satu titik menunjuk package tempat modul itu berada, dan dua titik menunjuk package induknya. Keuntungannya, nama `kopi_pagi` tidak ditulis di dalam package sendiri, sehingga package-nya tetap bekerja bila suatu hari namanya diganti.',
      ),
      p(
        'Modul seperti ini dijalankan dengan `python3 -m` diikuti nama modulnya yang bertitik, bukan path file-nya. Tutorial resmi menjelaskan bahwa relative import bergantung pada nama package milik modul yang sedang berjalan. `-m` menjalankan `cetak` sebagai bagian dari package `kopi_pagi`, sehingga titik di `.menu` punya pegangan. Bagian error memperlihatkan apa yang terjadi bila file yang sama dijalankan dengan path.',
      ),

      h2('4. Kenapa python -m menemukan package'),
      code(
        'python',
        `
        import sys

        print(sys.path[0])
        `,
        { filename: 'kopi_pagi/cek_path.py' },
      ),
      code(
        'text',
        `
        $ python3 kopi_pagi/cek_path.py
        /home/dimas/belajar-python/kopi_pagi
        $ python3 -m kopi_pagi.cek_path
        /home/dimas/belajar-python
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File yang sama memberi isi pertama `sys.path` yang berbeda. Dokumentasi `sys.path` menyebut kedua aturannya. Menjalankan script dengan path menambahkan folder script itu, yaitu `kopi_pagi`. Menjalankan modul dengan `-m` menambahkan folder kerja terminal, yaitu folder project. Dari folder project, Python bisa menemukan package `kopi_pagi`, sedangkan dari dalam folder `kopi_pagi` sendiri tidak ada package bernama `kopi_pagi`. Inilah sebabnya semua perintah di sub-bab ini dijalankan dari folder project.',
      ),

      h2('5. Subpackage, jawaban masalah sub-bab 1.1'),
      code(
        'python',
        `
        """Laporan penjualan Kopi Pagi."""
        `,
        { filename: 'kopi_pagi/laporan/__init__.py' },
      ),
      code(
        'python',
        `
        """Laporan penjualan harian satu cabang."""

        from kopi_pagi.rupiah import format_rupiah

        penjualan = [1250000, 980000, 1430000]
        print("Total tiga hari", format_rupiah(sum(penjualan)))
        `,
        { filename: 'kopi_pagi/laporan/harian.py' },
      ),
      code(
        'text',
        `
        $ python3 -m kopi_pagi.laporan.harian
        Total tiga hari 3.660.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Folder `laporan` dengan `__init__.py`-nya sendiri menjadi subpackage `kopi_pagi.laporan`. `harian.py` meng-import `format_rupiah` dengan absolute import, nama lengkap dari package teratas. Masalah sub-bab 1.1 selesai di sini. Script laporan tetap berada di subfolder, tetapi karena dijalankan dengan `-m` dari folder project, package `kopi_pagi` selalu ditemukan. Bentuk relative-nya, `from ..rupiah import format_rupiah`, juga sah, karena dua titik menunjuk package induk `kopi_pagi`.',
      ),

      h2('Coba sendiri'),
      p(
        'Buat file `__main__.py` di dalam package, lalu jalankan package itu sendiri dengan `python3 -m kopi_pagi`, tanpa nama modul apa pun di belakangnya. Tebak apa yang tercetak.',
      ),
      code(
        'python',
        `
        from kopi_pagi.menu import MENU

        print("Kasir Kopi Pagi siap dengan", len(MENU), "menu")
        `,
        { filename: 'kopi_pagi/__main__.py' },
      ),
      code(
        'text',
        `
        $ python3 -m kopi_pagi
        Kasir Kopi Pagi siap dengan 3 menu
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi resmi modul `__main__` menyebut `__main__.py` dijalankan saat package itu sendiri dipanggil dengan `-m`. Hasilnya program Kopi Pagi punya satu pintu masuk yang mudah diingat, `python3 -m kopi_pagi`, sementara modul-modulnya tetap bisa di-import satu per satu oleh program lain.',
      ),

      h2('Rangkuman'),
      ul(
        'Package adalah folder berisi modul dan `__init__.py`, dan modul di dalamnya di-import dengan nama bertitik seperti `kopi_pagi.diskon`.',
        '`__init__.py` dijalankan saat package pertama kali di-import, boleh kosong, dan bisa mengambil nama dari modul di dalamnya untuk pemakai package.',
        'Absolute import menulis nama lengkap, relative import memakai titik untuk package sendiri dan dua titik untuk package induk.',
        'Modul di dalam package dijalankan dengan `python3 -m` dan nama bertitik, dari folder yang berisi package itu.',
        '`__main__.py` membuat package bisa dijalankan langsung dengan `python3 -m kopi_pagi`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Setelah semua modul pindah ke `kopi_pagi`, Dimas ingin memastikan uji dari sub-bab 5.6 Python Dasar masih berjalan. Ia hanya mengubah baris import, karena isi fungsi `format_rupiah` dan `persen_diskon` tidak berubah sama sekali.',
      ),
      code(
        'python',
        `
        from kopi_pagi import format_rupiah
        from kopi_pagi.diskon import persen_diskon

        assert format_rupiah(54000) == "54.000"
        assert format_rupiah(1250000) == "1.250.000"
        assert persen_diskon(49999, True) == 0
        assert persen_diskon(50000, True) == 5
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
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama memakai nama yang diambil `__init__.py` dari modul `rupiah`, dan baris kedua mengambil langsung dari modul `diskon`. Keduanya berasal dari package yang sama. Struktur akhir project Dimas kini begini.',
      ),
      code(
        'text',
        `
        belajar-python/
        ├── kopi_pagi/
        │   ├── __init__.py
        │   ├── __main__.py
        │   ├── cetak.py
        │   ├── diskon.py
        │   ├── menu.py
        │   ├── rupiah.py
        │   └── laporan/
        │       ├── __init__.py
        │       └── harian.py
        └── uji_kasir.py
        `,
      ),
      p(
        'Semua kode program berada di dalam package, dan di luar package hanya ada uji yang memakainya. Dimas mencatat aturan kerjanya di catatan project. Terminal selalu dibuka di folder `belajar-python`, program dijalankan dengan `python3 -m kopi_pagi`, dan modul lain dengan `python3 -m kopi_pagi.nama_modul`. Dengan aturan itu, setiap import di dalam project selalu menemukan package-nya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ python3 kopi_pagi/cetak.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kopi_pagi/cetak.py", line 3, in <module>
            from .menu import MENU
        ImportError: attempted relative import with no known parent package
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File yang berjalan baik dengan `-m` di bagian 3 kini dijalankan dengan path. Dijalankan seperti itu, `cetak.py` tidak punya package induk, sehingga titik di `.menu` tidak punya pegangan. Tutorial resmi menyebut modul yang dijalankan sebagai program utama harus memakai absolute import. Jalankan dengan `python3 -m kopi_pagi.cetak` dari folder project.',
      ),
      code(
        'text',
        `
        $ cd kopi_pagi
        $ python3 -m kopi_pagi.laporan.harian
        /usr/local/bin/python3: Error while finding module specification for 'kopi_pagi.laporan.harian' (ModuleNotFoundError: No module named 'kopi_pagi')
        $ cd ..
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perintahnya benar, tetapi dijalankan dari folder yang salah. Dari dalam `kopi_pagi`, `-m` memasukkan folder `kopi_pagi` ke `sys.path`, dan di dalamnya tidak ada package bernama `kopi_pagi`. Path di awal pesan adalah lokasi Python di komputer itu, dan di laptopmu bisa berbeda. Kembali ke folder project dengan `cd ..`, lalu jalankan ulang.',
      ),
      code(
        'text',
        `
        $ python3 -m kopi_pagi/cetak.py
        /usr/local/bin/python3: Error while finding module specification for 'kopi_pagi/cetak.py' (ModuleNotFoundError: No module named 'kopi_pagi/cetak'). Try using 'kopi_pagi/cetak' instead of 'kopi_pagi/cetak.py' as the module name.
        $ python3 -m kopi_pagi/cetak
        /usr/local/bin/python3: No module named kopi_pagi/cetak
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`-m` butuh nama modul, bukan path file. Saran Python di pesan pertama hanya membuang `.py`, dan perintah kedua membuktikan saran itu belum cukup, karena garis miringnya masih ada. Nama modul memakai titik di antara package dan modul, `kopi_pagi.cetak`, tanpa `.py` di akhirnya. Saran di pesan error biasanya membantu, tetapi tetap periksa apakah saran itu benar-benar menjawab masalahnya.',
      ),
      code(
        'python',
        `
        MENU = {"KP-01": ("Kopi susu", 18000)}
        `,
        { filename: 'toko/menu.py' },
      ),
      code(
        'text',
        `
        $ python3 -c "import toko; print(toko)"
        <module 'toko' (namespace) from ['/home/dimas/belajar-python/toko']>
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Folder `toko` tidak punya `__init__.py`, tetapi import-nya tidak gagal. Kata namespace di keluaran adalah tandanya. Python 3 menganggap folder seperti ini namespace package, fitur lanjutan dengan aturan yang berbeda dari package biasa. Bila kamu melihat kata itu untuk package buatanmu sendiri, artinya `__init__.py` terlupa.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ImportError: attempted relative import with no known parent package`',
            'Modul berisi relative import dijalankan dengan path file',
            'Jalankan dengan `python3 -m kopi_pagi.cetak`',
          ],
          [
            "`Error while finding module specification ... No module named 'kopi_pagi'`",
            '`python3 -m` dijalankan dari dalam folder package',
            'Kembali ke folder yang berisi package',
          ],
          [
            '`No module named kopi_pagi/cetak`',
            '`-m` diberi path dengan garis miring',
            'Pakai nama bertitik tanpa `.py`',
          ],
          [
            'Keluaran menyebut `(namespace)` untuk package buatanmu',
            '`__init__.py` terlupa',
            'Buat `__init__.py`, boleh kosong',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan modul di dalam package dengan `python3 kopi_pagi/cetak.py`',
            'Begitulah script biasa dijalankan',
            'Relative import gagal, dan `sys.path` dimulai dari folder package, bukan folder project',
          ],
          [
            'Memakai garis miring atau `.py` dengan `python3 -m`',
            'Terlihat seperti path file',
            '`-m` butuh nama modul bertitik, seperti `kopi_pagi.cetak`',
          ],
          [
            'Menjalankan `python3 -m` dari dalam folder package',
            'File-nya memang ada di folder itu',
            'Folder kerja terminal yang dimasukkan ke `sys.path`, jadi harus folder yang berisi package',
          ],
          [
            'Mencetak sesuatu di `__init__.py`',
            'Membantu melihat kapan package dimuat',
            'Setiap program yang meng-import package ikut mencetaknya',
          ],
        ],
      ),
      p(
        'Tiga baris pertama tabel berakar pada satu hal, yaitu folder mana yang masuk ke `sys.path`. Dijalankan dengan path, folder script yang masuk. Dijalankan dengan `-m`, folder terminal yang masuk. Begitu kamu ingat aturan ini, hampir semua `ModuleNotFoundError` dan `ImportError` di project berpackage bisa dijelaskan dengan satu perintah, `python3 -c "import sys; print(sys.path[0])"`, dari tempat yang sama.',
      ),
      callout(
        'tip',
        'Jalankan dari folder project',
        'Biasakan membuka terminal di folder project, folder yang berisi package `kopi_pagi`, lalu menjalankan semuanya dari sana dengan `python3 -m`. Dengan satu kebiasaan ini, absolute import, relative import, dan subpackage selalu ditemukan.',
      ),

      references(
        {
          label: 'Packages',
          href: 'https://docs.python.org/3.14/tutorial/modules.html#packages',
          source: 'Python',
          note: '__init__.py, subpackage, dan namespace package',
        },
        {
          label: 'Intra-package References',
          href: 'https://docs.python.org/3.14/tutorial/modules.html#intra-package-references',
          source: 'Python',
          note: 'Relative import dan aturan untuk modul utama',
        },
        {
          label: 'sys.path',
          href: 'https://docs.python.org/3.14/library/sys.html#sys.path',
          source: 'Python',
          note: 'Folder yang ditambahkan untuk script dan untuk python -m',
        },
        {
          label: '__main__ — Top-level code environment',
          href: 'https://docs.python.org/3.14/library/__main__.html#main-py-in-python-packages',
          source: 'Python',
          note: '__main__.py di dalam package',
        },
        {
          label: 'Command line and environment: -m',
          href: 'https://docs.python.org/3.14/using/cmdline.html#cmdoption-m',
          source: 'Python',
        },
        {
          label: 'PEP 8 – Style Guide for Python Code',
          href: 'https://peps.python.org/pep-0008/#imports',
          source: 'Python',
          note: 'Absolute import dianjurkan, relative import alternatif yang diterima',
        },
      ),
    ],
  ),
  written(
    'virtual-environment',
    'Virtual Environment',
    11,
    'Membuat venv dengan python3 -m venv, membaca isi foldernya, mengaktifkan dan mematikannya, memastikan python dan pip yang terpanggil milik venv, memakai Python venv tanpa aktivasi, dan memahami kenapa venv tidak dipindah dan tidak disimpan ke Git.',
    [
      p(
        'Bu Rina membeli laptop baru untuk kasir cabang Depok, dan Dimas akan menyiapkan program kasir di sana. Di laptop Dimas sendiri, semua script Kopi Pagi memakai satu Python yang sama, sehingga library yang kelak dipasang untuk satu program akan ikut terlihat oleh semua program lain. Bila dua program butuh versi library yang berbeda, salah satunya pasti rusak. Dimas ingin setiap project punya tempat library sendiri, supaya laptop Depok bisa disiapkan persis sama tanpa menebak.',
      ),
      p(
        'Tempat sendiri itu disebut virtual environment, biasa disingkat venv. Sub-bab ini membuat venv pertama, membuka isi foldernya, lalu mengaktifkannya dan memastikan `python` dan `pip` yang terpanggil benar-benar milik venv itu. Sub-bab 1.4 memakainya untuk memasang library pertama dari PyPI.',
      ),

      terms(
        {
          term: 'virtual environment (venv)',
          meaning:
            'Folder berisi Python dan tempat library khusus untuk satu project. Dokumentasi resmi menyebut venv terpisah dari library di venv lain dan dari Python yang terpasang di sistem operasi.',
        },
        {
          term: '`python3 -m venv .venv`',
          meaning:
            'Perintah untuk membuat venv di folder `.venv`. `venv` adalah modul standard library, dan `.venv` hanyalah nama folder yang lazim dipakai.',
        },
        {
          term: 'activate (mengaktifkan)',
          meaning:
            'Menjalankan `source .venv/bin/activate` supaya perintah `python` dan `pip` di terminal itu menunjuk ke venv. Prompt berubah menjadi `(.venv) $` sebagai tandanya.',
        },
        {
          term: '`deactivate`',
          meaning:
            'Perintah untuk mematikan venv di terminal yang sama, sehingga `python` kembali menunjuk Python di luar venv.',
        },
        {
          term: 'site-packages',
          meaning:
            'Folder tempat library terpasang. Setiap venv punya `site-packages` sendiri di dalam `.venv/lib`, sehingga library satu project tidak bercampur dengan project lain.',
        },
        {
          term: 'shebang',
          meaning:
            'Baris pertama sebuah script yang berawalan `#!` dan menyebut program yang menjalankannya. Script di `.venv/bin` memakai shebang berisi path lengkap ke Python milik venv.',
        },
      ),

      h2('1. Membuat venv'),
      code(
        'text',
        `
        $ python3 -m venv .venv
        $ ls -a .venv
        .  ..  .gitignore  bin  include  lib  lib64  pyvenv.cfg
        $ ls .venv/bin
        Activate.ps1  activate  activate.csh  activate.fish  pip  pip3  pip3.14  python  python3  python3.14  𝜋thon
        $ cat .venv/pyvenv.cfg
        home = /usr/local/bin
        include-system-site-packages = false
        version = 3.14.10
        executable = /usr/local/bin/python3.14
        command = /usr/local/bin/python3 -m venv /home/dimas/belajar-python/.venv
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perintah `python3 -m venv .venv` menjalankan modul `venv` dari standard library dan membuat folder `.venv` di folder project. Bila berhasil, ia tidak mencetak apa pun. Nama `.venv` hanyalah kebiasaan, dan dokumentasi resmi menyebut venv lazim dinamai `.venv` atau `venv` di dalam folder project. Titik di depannya membuat folder itu tersembunyi dari `ls` biasa, sehingga perlu `ls -a` untuk melihat isinya, termasuk file `.gitignore` yang dibahas di bagian 4.',
      ),
      p(
        'Folder `bin` berisi program milik venv. Ada `python` dan `pip`, juga script aktivasi untuk beberapa jenis shell, yaitu `activate` untuk bash dan zsh, `activate.fish`, `activate.csh`, dan `Activate.ps1` untuk PowerShell. File bernama `𝜋thon` hanyalah symlink ke `python3`, nama lain untuk interpreter yang sama, dan dokumentasi resmi tidak membahasnya. Folder `lib` berisi `site-packages`, tempat library venv ini nanti terpasang, dan `lib64` di Linux hanyalah symlink ke `lib`.',
      ),
      p(
        '`pyvenv.cfg` mencatat asal venv. `home` adalah folder Python yang dipakai untuk membuatnya. `include-system-site-packages = false` berarti venv ini tidak bisa melihat library yang terpasang di Python sistem, dan dokumentasi resmi menyebut nilai itu baru menjadi true bila venv dibuat dengan pilihan `--system-site-packages`. Dua baris terakhir mencatat versi Python dan perintah yang membuat venv ini.',
      ),

      h2('2. Mengaktifkan, lalu memastikan'),
      code(
        'text',
        `
        $ which python
        /usr/local/bin/python
        $ source .venv/bin/activate
        (.venv) $ which python
        /home/dimas/belajar-python/.venv/bin/python
        (.venv) $ python --version
        Python 3.14.10
        (.venv) $ pip --version
        pip 26.2.2 from /home/dimas/belajar-python/.venv/lib/python3.14/site-packages/pip (python 3.14)
        (.venv) $ pip list
        Package Version
        ------- -------
        pip     26.2.2
        (.venv) $ deactivate
        $ which python
        /usr/local/bin/python
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Sebelum aktivasi, `which python` menunjuk Python di folder sistem. `source .venv/bin/activate` menjalankan script aktivasi di shell yang sedang terbuka, dan prompt berubah menjadi `(.venv) $` sebagai tanda venv aktif. Dokumentasi resmi menjelaskan bahwa script itu menaruh folder `bin` milik venv di depan PATH, sehingga perintah `python` memanggil interpreter venv. Tiga perintah berikutnya membuktikannya. `which python` kini menunjuk `.venv/bin/python`, versinya tetap 3.14.10 karena venv memakai Python yang sama, dan `pip --version` menunjuk `site-packages` di dalam `.venv`.',
      ),
      p(
        '`pip list` memperlihatkan venv yang benar-benar kosong, hanya berisi pip sendiri. `deactivate` mengembalikan semuanya, dan prompt kembali menjadi `$`. Aktivasi hanya berlaku di terminal tempat ia dijalankan. Terminal baru berarti venv belum aktif, sehingga `source .venv/bin/activate` diketik lagi setiap kali mulai bekerja.',
      ),
      p(
        'Mulai sub-bab 1.5, contoh di materi ini memakai perintah `python`, dengan anggapan venv project-mu sedang aktif. Supaya ringkas, prompt-nya ditulis `$` saja, padahal di terminalmu akan tertulis `(.venv)` di depannya. Di Linux, perintah `python` tanpa venv belum tentu ada, seperti terlihat di bagian error, sedangkan di dalam venv perintah itu selalu tersedia.',
      ),

      h2('3. Di Windows dan macOS'),
      table(
        ['Sistem dan shell', 'Membuat venv', 'Mengaktifkan'],
        [
          [
            'Linux atau macOS, bash atau zsh',
            '`python3 -m venv .venv`',
            '`source .venv/bin/activate`',
          ],
          ['Windows, PowerShell', '`python -m venv .venv`', '`.venv\\Scripts\\Activate.ps1`'],
          ['Windows, Command Prompt', '`python -m venv .venv`', '`.venv\\Scripts\\activate.bat`'],
        ],
        'Dari tabel aktivasi di dokumentasi resmi modul venv. Baris Windows tidak dijalankan di mesin penulis',
      ),
      p(
        'Di macOS langkahnya sama dengan Linux. Di Windows, folder program venv bernama `Scripts`, bukan `bin`. Dokumentasi resmi menyebut PowerShell kadang menolak menjalankan `Activate.ps1` karena kebijakan eksekusinya, dan menyarankan perintah `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser` sekali untuk pengguna itu. Materi ini ditulis di Linux, sehingga langkah Windows di tabel diambil dari dokumentasi resmi dan tidak dijalankan sendiri.',
      ),

      h2('4. Tidak dipindah, tidak disimpan ke Git'),
      code(
        'text',
        `
        $ cat .venv/.gitignore
        # Created by venv; see https://docs.python.org/3/library/venv.html
        *
        $ cat .venv/bin/pip
        #!/home/dimas/belajar-python/.venv/bin/python3
        import sys
        from pip._internal.cli.main import main
        if __name__ == '__main__':
            sys.argv[0] = sys.argv[0].removesuffix('.exe')
            sys.exit(main())
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Sejak Python 3.13, dokumentasi resmi mencatat bahwa venv membuat `.gitignore` di dalam foldernya. Isinya satu bintang, yang berarti Git mengabaikan seluruh isi `.venv`. Dokumentasi yang sama memang menyebut venv tidak untuk disimpan ke sistem version control seperti Git, dan dianggap sekali pakai, mudah dihapus lalu dibuat ulang dari awal.',
      ),
      p(
        'Baris pertama `.venv/bin/pip` adalah shebang yang menyimpan path lengkap ke Python milik venv, `/home/dimas/belajar-python/.venv/bin/python3`. Inilah sebabnya venv tidak boleh dipindah. Bila folder project dipindah atau diganti namanya, path itu tidak lagi menunjuk apa pun. Dokumentasi resmi memperingatkan bahwa venv pada dasarnya tidak portabel, dan cara yang benar adalah membuat ulang venv di tempat yang baru. Sub-bab 1.4 memperlihatkan cara memasang ulang semua library-nya dengan satu perintah.',
      ),

      h2('Coba sendiri'),
      p(
        'Buat venv kedua bernama `.venv-coba`, aktifkan, lalu tebak dua hal sebelum menjalankannya, yaitu tulisan di prompt dan hasil `which python`.',
      ),
      code(
        'text',
        `
        $ python3 -m venv .venv-coba
        $ source .venv-coba/bin/activate
        (.venv-coba) $ which python
        /home/dimas/belajar-python/.venv-coba/bin/python
        (.venv-coba) $ deactivate
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Prompt menampilkan nama folder venv, `(.venv-coba)`, dan `which python` menunjuk `bin` di dalam folder itu. Satu project boleh punya beberapa venv, tetapi hanya satu yang aktif di satu terminal. Hapus `.venv-coba` setelah selesai mencoba, karena venv memang sekali pakai.',
      ),

      h2('Rangkuman'),
      ul(
        '`python3 -m venv .venv` membuat venv di folder `.venv`, berisi Python, pip, script aktivasi, dan `site-packages` sendiri.',
        '`source .venv/bin/activate` menaruh `.venv/bin` di depan PATH dan mengubah prompt menjadi `(.venv) $`, dan `deactivate` mengembalikannya.',
        'Pastikan dengan `which python` dan `pip --version` sebelum memasang apa pun.',
        'Python milik venv bisa dipanggil langsung dengan path `.venv/bin/python`, tanpa aktivasi.',
        'venv tidak dipindah, tidak disalin, dan tidak disimpan ke Git. Bila rusak atau pindah tempat, buat ulang.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin laporan harian dibuat otomatis setiap malam oleh scheduler di laptop kasir. Scheduler menjalankan perintah tanpa membuka terminal, sehingga tidak ada yang mengetik `source .venv/bin/activate` lebih dulu. Dokumentasi resmi menyebut venv tidak harus diaktifkan, karena Python milik venv bisa dipanggil langsung dengan path lengkapnya. Dimas membuktikannya dengan script kecil.',
      ),
      code(
        'python',
        `
        import sys

        print("Python:", sys.executable)
        print("Di dalam venv:", sys.prefix != sys.base_prefix)
        `,
        { filename: 'cek_venv.py' },
      ),
      code(
        'text',
        `
        $ .venv/bin/python cek_venv.py
        Python: /home/dimas/belajar-python/.venv/bin/python
        Di dalam venv: True
        $ python3 cek_venv.py
        Python: /usr/local/bin/python3
        Di dalam venv: False
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dipanggil dengan path `.venv/bin/python`, script itu berjalan di dalam venv walaupun prompt tidak berubah. Dokumentasi resmi menjelaskan cara memeriksanya. Saat Python berjalan dari venv, `sys.prefix` menunjuk folder venv, sedangkan `sys.base_prefix` tetap menunjuk Python asal, sehingga cukup membandingkan keduanya. Dimas menulis perintah untuk scheduler dengan path lengkap ke `.venv/bin/python`, sehingga laporan malam memakai library yang sama dengan yang ia uji di siang hari.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ python3 -m venv .venv
        The virtual environment was not created successfully because ensurepip is not
        available.  On Debian/Ubuntu systems, you need to install the python3-venv
        package using the following command.

            apt install python3.12-venv

        You may need to use sudo with that command.  After installing the python3-venv
        package, recreate your virtual environment.

        Failing command: /home/dimas/belajar-python/.venv/bin/python3
        `,
        { caption: 'Dijalankan sungguhan di Ubuntu 24.04 dengan Python 3.12.3 bawaan sistem' },
      ),
      p(
        'Di Ubuntu, Python sistem dipasang tanpa `ensurepip`, modul yang dipakai venv untuk memasang pip ke venv baru. Pesannya sudah menyebut perbaikannya, yaitu memasang paket `python3.12-venv` dengan `apt`, lalu membuat ulang venv. Angka 3.12 di nama paket itu adalah versi Python sistem Ubuntu 24.04.',
      ),
      code(
        'text',
        `
        $ python --version
        Command 'python' not found, did you mean:
          command 'python3' from deb python3
          command 'python' from deb python-is-python3
        `,
        { caption: 'Dijalankan sungguhan di Ubuntu 24.04 dengan paket command-not-found' },
      ),
      p(
        'Di Ubuntu 24.04, perintah `python` tanpa angka 3 tidak ada sebelum venv diaktifkan, dan paket command-not-found menyarankan `python3`. Di dalam venv yang aktif, `python` selalu tersedia, karena venv membuatnya di folder `bin`-nya sendiri. Inilah alasan materi baru memakai perintah `python` setelah venv diajarkan.',
      ),
      code(
        'text',
        `
        $ pip --version
        pip 26.2.2 from /usr/local/lib/python3.14/site-packages/pip (python 3.14)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini bukan error, tetapi gejala venv yang belum diaktifkan, misalnya di terminal yang baru dibuka. Path-nya menunjuk folder Python sistem, bukan `.venv`. Memasang library dalam keadaan ini memasukkannya ke tempat yang salah, atau ditolak sama sekali seperti di Ubuntu pada sub-bab 1.4. Biasakan melihat prompt dan menjalankan `pip --version` sebelum memasang apa pun.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'The virtual environment was not created successfully because ensurepip is not available',
            'Paket venv untuk Python sistem Ubuntu belum terpasang',
            'Pasang `python3.12-venv` dengan apt, lalu buat ulang venv',
          ],
          [
            "Command 'python' not found",
            'venv belum aktif, dan sistem hanya punya `python3`',
            'Aktifkan venv, atau pakai `python3` di luar venv',
          ],
          [
            '`pip --version` menunjuk folder di luar `.venv`',
            'venv belum diaktifkan di terminal ini',
            'Jalankan `source .venv/bin/activate`',
          ],
          [
            'Prompt tidak menampilkan `(.venv)`',
            'Terminal baru, atau sudah `deactivate`',
            'Aktifkan lagi sebelum bekerja',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memasang library tanpa mengaktifkan venv',
            'Perintahnya sama persis',
            'Library masuk ke Python di luar project, atau ditolak seperti di Ubuntu',
          ],
          [
            'Memindahkan atau menyalin folder `.venv` ke tempat lain',
            'Isinya hanya file biasa',
            'Shebang script di dalamnya menyimpan path lama, dan dokumentasi resmi menyebut venv tidak portabel',
          ],
          [
            'Menyimpan `.venv` ke Git',
            'Supaya teman langsung punya library yang sama',
            'venv sudah menulis `.gitignore` berisi bintang, dan yang dibagikan seharusnya `requirements.txt` dari sub-bab 1.4',
          ],
          [
            'Menaruh kode project di dalam `.venv`',
            'Tempatnya terasa rapi',
            'Dokumentasi resmi menyebut venv sekali pakai, sehingga kode di dalamnya ikut hilang saat venv dibuat ulang',
          ],
        ],
      ),
      p(
        'Baris kedua tabel paling sering terjadi saat folder project dipindah ke drive lain atau diganti namanya. Venv-nya terlihat utuh, tetapi semua script di `bin` masih menunjuk path lama. Jangan mencoba memperbaikinya dengan tangan. Hapus `.venv`, buat ulang dengan `python3 -m venv .venv`, lalu pasang ulang library-nya dengan cara di sub-bab 1.4.',
      ),
      callout(
        'tip',
        'Satu project, satu venv',
        'Buat venv di setiap folder project, beri nama `.venv`, dan aktifkan setiap kali membuka terminal untuk project itu. Kebiasaan sederhana ini mencegah library satu project merusak project lain, dan membuat project mudah disiapkan ulang di komputer mana pun.',
      ),

      references(
        {
          label: 'venv — Creation of virtual environments',
          href: 'https://docs.python.org/3.14/library/venv.html',
          source: 'Python',
          note: 'Sifat venv, tabel aktivasi per shell, dan peringatan venv tidak portabel',
        },
        {
          label: 'How venvs work',
          href: 'https://docs.python.org/3.14/library/venv.html#how-venvs-work',
          source: 'Python',
          note: 'sys.prefix, sys.base_prefix, dan memakai venv tanpa aktivasi',
        },
        {
          label: 'Virtual Environments and Packages: Creating Virtual Environments',
          href: 'https://docs.python.org/3.14/tutorial/venv.html#creating-virtual-environments',
          source: 'Python',
        },
        {
          label: 'sys.prefix',
          href: 'https://docs.python.org/3.14/library/sys.html#sys.prefix',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'pip-dan-pypi',
    'pip dan PyPI',
    14,
    'Memasang library dari PyPI dengan python -m pip dan versi terkunci, membaca dependency yang ikut terpasang, memeriksa dengan pip list dan pip show, mencatat versi di requirements.txt, menghapus dan memasang ulang, serta memahami pesan externally-managed-environment.',
    [
      p(
        'Venv di sub-bab 1.3 masih kosong, hanya berisi pip. Dimas ingin memasang pytest, tool uji yang akan dipakai di Python Mahir untuk menggantikan deretan `assert` di `uji_kasir.py`. pytest tidak ikut terpasang bersama Python. Ia harus diunduh dari PyPI, gudang library Python yang terbuka bagi siapa pun.',
      ),
      p(
        'Sub-bab ini memasang pytest 9.2.0 ke dalam venv dengan pip, lalu memperlihatkan semua yang ikut terjadi, dari library lain yang ikut terpasang sampai cara mencatat versinya, supaya laptop kasir Depok bisa disiapkan persis sama. Transkrip yang menghubungi PyPI dijalankan sungguhan pada 20 November 2026, dan kapsinya menyebut hal itu.',
      ),

      terms(
        {
          term: 'PyPI',
          meaning:
            'Singkatan Python Package Index, gudang library Python di pypi.org. Tutorial resmi menyebut pip memasang package dari PyPI secara default, dan glosarium Python Packaging menyebut PyPI terbuka bagi semua developer Python untuk mengambil dan membagikan library.',
        },
        {
          term: 'pip',
          meaning:
            'Program untuk memasang, memperbarui, dan menghapus library. Tutorial resmi menjalankannya sebagai `python -m pip`, bentuk yang menjamin pip yang dipakai adalah milik Python yang sedang aktif.',
        },
        {
          term: 'dependency',
          meaning:
            'Library lain yang dibutuhkan sebuah library supaya bisa berjalan. pytest 9.2.0 membutuhkan iniconfig, packaging, pluggy, dan pygments, dan pip memasang semuanya sekaligus.',
        },
        {
          term: 'version specifier',
          meaning:
            'Syarat versi yang ditulis sesudah nama library, seperti `==9.2.0` untuk tepat satu versi, atau `>=1.6` dan `<2` untuk sebuah rentang. pytest memakai rentang untuk dependency-nya, misalnya `pluggy<2,>=1.6`.',
        },
        {
          term: 'wheel',
          meaning:
            'File library siap pasang berakhiran `.whl`, seperti `pytest-9.2.0-py3-none-any.whl` di keluaran pip. pip mengunduh file ini dari PyPI lalu memasangnya ke `site-packages`.',
        },
        {
          term: '`requirements.txt`',
          meaning:
            'File berisi daftar library beserta versi tepatnya, dibuat dengan `pip freeze`. Tutorial resmi menyebut file ini disimpan bersama kode project, lalu dipasang di komputer lain dengan `pip install -r requirements.txt`.',
        },
      ),

      h2('1. Memasang dengan versi terkunci'),
      p(
        'Mulai dari folder project, buat venv baru dan aktifkan seperti di sub-bab 1.3, lalu pasang pytest dengan versi yang dikunci.',
      ),
      code(
        'text',
        `
        $ python3 -m venv .venv
        $ source .venv/bin/activate
        (.venv) $ python -m pip install pytest==9.2.0
        Collecting pytest==9.2.0
          Downloading pytest-9.2.0-py3-none-any.whl.metadata (7.9 kB)
        Collecting iniconfig>=2 (from pytest==9.2.0)
          Downloading iniconfig-2.3.1-py3-none-any.whl.metadata (2.8 kB)
        Collecting packaging>=24 (from pytest==9.2.0)
          Downloading packaging-26.3-py3-none-any.whl.metadata (3.5 kB)
        Collecting pluggy<2,>=1.6 (from pytest==9.2.0)
          Downloading pluggy-1.7.0-py3-none-any.whl.metadata (5.0 kB)
        Collecting pygments>=2.15 (from pytest==9.2.0)
          Downloading pygments-2.21.0-py3-none-any.whl.metadata (2.5 kB)
        Downloading pytest-9.2.0-py3-none-any.whl (411 kB)
        Downloading pluggy-1.7.0-py3-none-any.whl (27 kB)
        Downloading iniconfig-2.3.1-py3-none-any.whl (7.6 kB)
        Downloading packaging-26.3-py3-none-any.whl (129 kB)
        Downloading pygments-2.21.0-py3-none-any.whl (1.3 MB)
           ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 1.3/1.3 MB 2.1 MB/s  0:00:00
        Installing collected packages: pygments, pluggy, packaging, iniconfig, pytest
        Successfully installed iniconfig-2.3.1 packaging-26.3 pluggy-1.7.0 pygments-2.21.0 pytest-9.2.0

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Keluaran pip dibaca dari atas. Baris Collecting berarti pip membaca keterangan library dari PyPI, mulai dari pytest sendiri, lalu setiap dependency yang tercantum di keterangan itu beserta syarat versinya, seperti `pluggy<2,>=1.6`. Baris Downloading mengunduh file wheel, dan file yang besar, seperti pygments 1,3 MB, mendapat progress bar dengan kecepatan unduh yang berbeda setiap kali. Installing collected packages memasang kelimanya ke `site-packages` milik venv, dan Successfully installed mencatat versi yang terpasang.',
      ),
      p(
        'Perhatikan bedanya. pytest terpasang tepat 9.2.0 karena versinya dikunci dengan `==`. Dependency-nya dipilih pip sendiri, yaitu versi terbaru yang memenuhi syarat pytest pada hari itu. Bila kamu menjalankan perintah yang sama bulan depan, angka iniconfig, packaging, pluggy, atau pygments bisa lebih baru, dan bagian 3 memperlihatkan cara mengunci semuanya. Dua baris notice di akhir memberi tahu ada pip 26.3, lebih baru dari pip 26.2.2 bawaan Python 3.14.10. Pesan itu tidak menghalangi apa pun, dan pip di dalam venv boleh diperbarui dengan perintah yang disarankannya.',
      ),

      h2('2. Memeriksa yang terpasang'),
      code(
        'text',
        `
        (.venv) $ python -m pip list
        Package   Version
        --------- -------
        iniconfig 2.3.1
        packaging 26.3
        pip       26.2.2
        pluggy    1.7.0
        Pygments  2.21.0
        pytest    9.2.0
        (.venv) $ python -m pip show pytest
        Name: pytest
        Version: 9.2.0
        Summary: pytest: simple powerful testing with Python
        Home-page: https://docs.pytest.org/en/latest/
        Author: Brianna Laugher, Bruno Oliveira, Floris Bruynooghe, Freya Bruhin, Holger Krekel, Others (See AUTHORS), Ronny Pfannschmidt
        Author-email:
        License-Expression: MIT
        Location: /home/dimas/belajar-python/.venv/lib/python3.14/site-packages
        Requires: iniconfig, packaging, pluggy, pygments
        Required-by:
        (.venv) $ pytest --version
        pytest 9.2.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`pip list` kini berisi enam library, pip dan lima yang baru. Pygments ditulis dengan huruf P besar karena begitulah nama yang didaftarkan pembuatnya, walaupun syarat dependency pytest menulisnya dengan huruf kecil. `pip show` membaca keterangan satu library. Requires mendaftar dependency-nya, Location menunjuk `site-packages` di dalam `.venv`, dan Required-by masih kosong karena tidak ada library lain yang membutuhkan pytest.',
      ),
      p(
        '`pytest --version` bisa dijalankan sebagai perintah, karena pip memasang program `pytest` ke folder `.venv/bin`, folder yang sudah ditaruh aktivasi di depan PATH. Bagian 4 memperlihatkan letak file itu.',
      ),

      h2('3. Mencatat versi di requirements.txt'),
      code(
        'text',
        `
        (.venv) $ python -m pip freeze > requirements.txt
        (.venv) $ cat requirements.txt
        iniconfig==2.3.1
        packaging==26.3
        pluggy==1.7.0
        Pygments==2.21.0
        pytest==9.2.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`pip freeze` mencetak setiap library dengan versi tepatnya, dalam bentuk yang bisa dibaca pip lagi. Tanda lebih besar mengalihkan keluaran itu ke file `requirements.txt`, sehingga layar tidak menampilkan apa-apa. pip sendiri tidak ikut tercatat. Kini kelima versi terkunci, termasuk dependency yang tadi dipilih pip sendiri. Tutorial resmi menyebut file ini lazim disimpan bersama kode project, lalu dipakai untuk memasang library yang sama di komputer lain.',
      ),

      h2('4. Menghapus dan memasang ulang'),
      code(
        'text',
        `
        (.venv) $ python -m pip uninstall pytest
        Found existing installation: pytest 9.2.0
        Uninstalling pytest-9.2.0:
          Would remove:
            /home/dimas/belajar-python/.venv/bin/py.test
            /home/dimas/belajar-python/.venv/bin/pytest
            /home/dimas/belajar-python/.venv/lib/python3.14/site-packages/_pytest/*
            /home/dimas/belajar-python/.venv/lib/python3.14/site-packages/py.py
            /home/dimas/belajar-python/.venv/lib/python3.14/site-packages/pytest-9.2.0.dist-info/*
            /home/dimas/belajar-python/.venv/lib/python3.14/site-packages/pytest/*
        Proceed (Y/n)? y
          Successfully uninstalled pytest-9.2.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'pip mendaftar semua yang akan dihapus, lalu meminta persetujuan. Daftarnya membuktikan pip memang memasang program `pytest` dan `py.test` di `.venv/bin`. Yang dihapus hanya pytest, sedangkan keempat dependency-nya tetap tinggal, dan transkrip berikutnya membuktikannya.',
      ),
      code(
        'text',
        `
        (.venv) $ python -m pip install -r requirements.txt
        Requirement already satisfied: iniconfig==2.3.1 in ./.venv/lib/python3.14/site-packages (from -r requirements.txt (line 1)) (2.3.1)
        Requirement already satisfied: packaging==26.3 in ./.venv/lib/python3.14/site-packages (from -r requirements.txt (line 2)) (26.3)
        Requirement already satisfied: pluggy==1.7.0 in ./.venv/lib/python3.14/site-packages (from -r requirements.txt (line 3)) (1.7.0)
        Requirement already satisfied: Pygments==2.21.0 in ./.venv/lib/python3.14/site-packages (from -r requirements.txt (line 4)) (2.21.0)
        Collecting pytest==9.2.0 (from -r requirements.txt (line 5))
          Using cached pytest-9.2.0-py3-none-any.whl.metadata (7.9 kB)
        Using cached pytest-9.2.0-py3-none-any.whl (411 kB)
        Installing collected packages: pytest
        Successfully installed pytest-9.2.0

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Untuk empat dependency, pip menulis Requirement already satisfied, karena versi yang diminta `requirements.txt` sudah terpasang, lengkap dengan nomor barisnya di file itu. Hanya pytest yang dipasang lagi. Using cached berarti pip memakai file yang tadi sudah diunduh dan disimpannya di folder cache di home folder, sehingga tidak perlu mengunduh ulang. Di laptop yang belum pernah memasang apa pun, baris itu menjadi Downloading.',
      ),

      h2('Coba sendiri'),
      p('Tebak isi baris Requires dan Required-by untuk pluggy sebelum menjalankan perintah ini.'),
      code(
        'text',
        `
        (.venv) $ python -m pip show pluggy
        Name: pluggy
        Version: 1.7.0
        Summary: plugin and hook calling mechanisms for python
        Home-page: https://github.com/pytest-dev/pluggy
        Author: Holger Krekel
        Author-email:
        License: MIT
        Location: /home/dimas/belajar-python/.venv/lib/python3.14/site-packages
        Requires:
        Required-by: pytest
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'pluggy tidak membutuhkan library lain, sehingga Requires kosong, dan Required-by menyebut pytest, library yang membuatnya ikut terpasang. Dua baris ini menjawab pertanyaan kenapa sebuah library ada di venv-mu padahal kamu tidak pernah memasangnya sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        'Pasang library di dalam venv yang aktif dengan `python -m pip install nama==versi`, supaya versinya pasti.',
        'pip ikut memasang dependency dengan versi terbaru yang memenuhi syarat, sehingga angkanya bisa berbeda di hari lain.',
        '`pip list` dan `pip show` memeriksa yang terpasang, termasuk dependency dan library yang membutuhkannya.',
        '`pip freeze > requirements.txt` mengunci semua versi, dan `pip install -r requirements.txt` memasang ulang persis sama.',
        '`pip uninstall` hanya menghapus library yang disebut, dan Python sistem tidak dipasangi library sama sekali.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Laptop kasir Depok siap disiapkan. Dimas menyalin folder project tanpa `.venv`, karena venv tidak untuk dipindah, lalu membuat venv baru dan memasang semua library dari `requirements.txt`. Untuk meniru laptop baru di mesin yang sama, ia memakai folder `depok` dengan venv-nya sendiri.',
      ),
      code(
        'text',
        `
        (.venv) $ deactivate
        $ mkdir depok
        $ cd depok
        $ python3 -m venv .venv
        $ source .venv/bin/activate
        (.venv) $ python -m pip install -r ../requirements.txt
        Collecting iniconfig==2.3.1 (from -r ../requirements.txt (line 1))
          Using cached iniconfig-2.3.1-py3-none-any.whl.metadata (2.8 kB)
        Collecting packaging==26.3 (from -r ../requirements.txt (line 2))
          Using cached packaging-26.3-py3-none-any.whl.metadata (3.5 kB)
        Collecting pluggy==1.7.0 (from -r ../requirements.txt (line 3))
          Using cached pluggy-1.7.0-py3-none-any.whl.metadata (5.0 kB)
        Collecting Pygments==2.21.0 (from -r ../requirements.txt (line 4))
          Using cached pygments-2.21.0-py3-none-any.whl.metadata (2.5 kB)
        Collecting pytest==9.2.0 (from -r ../requirements.txt (line 5))
          Using cached pytest-9.2.0-py3-none-any.whl.metadata (7.9 kB)
        Using cached iniconfig-2.3.1-py3-none-any.whl (7.6 kB)
        Using cached packaging-26.3-py3-none-any.whl (129 kB)
        Using cached pluggy-1.7.0-py3-none-any.whl (27 kB)
        Using cached pygments-2.21.0-py3-none-any.whl (1.3 MB)
        Using cached pytest-9.2.0-py3-none-any.whl (411 kB)
        Installing collected packages: Pygments, pluggy, packaging, iniconfig, pytest
        Successfully installed Pygments-2.21.0 iniconfig-2.3.1 packaging-26.3 pluggy-1.7.0 pytest-9.2.0

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        (.venv) $ python -m pip freeze
        iniconfig==2.3.1
        packaging==26.3
        pluggy==1.7.0
        Pygments==2.21.0
        pytest==9.2.0
        (.venv) $ cd ..
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Kali ini setiap baris Collecting menyebut nomor baris di `requirements.txt`, dan setiap versi tepat sama dengan yang dicatat, termasuk dependency yang dulu dipilih pip sendiri. Hasil `pip freeze` di venv baru identik baris demi baris dengan `requirements.txt` aslinya. Using cached muncul karena venv lama dan venv `depok` berada di mesin yang sama dan berbagi cache pip. Di laptop Depok sungguhan, kelima baris itu menjadi Downloading, dan hasil akhirnya tetap sama.',
      ),
      p(
        'Dimas mencatat urutan kerjanya untuk komputer baru mana pun. Salin folder project tanpa `.venv`, buat venv, aktifkan, lalu `python -m pip install -r requirements.txt`. Setiap kali memasang atau memperbarui library, ia menjalankan `pip freeze` lagi, supaya `requirements.txt` selalu mencerminkan isi venv yang sebenarnya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        (.venv) $ python -m pip install requirements.txt
        ERROR: Could not find a version that satisfies the requirement requirements.txt (from versions: none)
        HINT: You are attempting to install a package literally named "requirements.txt" (which cannot exist). Consider using the '-r' flag to install the packages listed in requirements.txt

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        ERROR: No matching distribution found for requirements.txt
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Tanpa `-r`, pip mencari library bernama requirements.txt di PyPI dan tentu tidak menemukannya. pip mengenali kesalahan yang umum ini dan menyarankan pilihan `-r` di baris HINT. Notice pip yang lebih baru kembali muncul di tengah pesan dan boleh diabaikan.',
      ),
      code(
        'text',
        `
        $ pip install pytest==9.2.0
        error: externally-managed-environment

        × This environment is externally managed
        ╰─> To install Python packages system-wide, try apt install
            python3-xyz, where xyz is the package you are trying to
            install.

            If you wish to install a non-Debian-packaged Python package,
            create a virtual environment using python3 -m venv path/to/venv.
            Then use path/to/venv/bin/python and path/to/venv/bin/pip. Make
            sure you have python3-full installed.

            If you wish to install a non-Debian packaged Python application,
            it may be easiest to use pipx install xyz, which will manage a
            virtual environment for you. Make sure you have pipx installed.

            See /usr/share/doc/python3.12/README.venv for more information.

        note: If you believe this is a mistake, please contact your Python installation or OS distribution provider. You can override this, at the risk of breaking your Python installation or OS, by passing --break-system-packages.
        hint: See PEP 668 for the detailed specification.
        `,
        { caption: 'Dijalankan sungguhan di Ubuntu 24.04 dengan Python 3.12.3 bawaan sistem' },
      ),
      p(
        'Di Ubuntu 24.04, pip milik Python sistem menolak memasang apa pun di luar venv. Pesan ini berasal dari PEP 668, yang memberi instalasi Python cara memberi tahu pip bahwa library globalnya diurus pengelola paket sistem operasi. PEP itu menyebut solusi yang lebih baik untuk kebanyakan keperluan adalah memakai pip hanya di dalam venv, dan pesannya sendiri menunjukkan jalan yang sama, `python3 -m venv`. Pesan itu juga menyebut `--break-system-packages`, sekaligus memperingatkan bahwa pilihan itu berisiko merusak instalasi Python atau sistem operasinya. Jangan memakainya.',
      ),
      code(
        'text',
        `
        (.venv) $ deactivate
        $ python3 -c "import pytest"
        Traceback (most recent call last):
          File "<string>", line 1, in <module>
            import pytest
        ModuleNotFoundError: No module named 'pytest'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'pytest terpasang di `site-packages` milik venv, sehingga Python di luar venv tidak bisa menemukannya. Ini bukti bahwa venv bekerja sebagaimana mestinya. Bila error ini muncul di program yang seharusnya bisa memakai pytest, periksa prompt-nya, karena kemungkinan besar venv belum diaktifkan.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ERROR: Could not find a version that satisfies the requirement requirements.txt`',
            '`-r` terlupa, sehingga nama file dianggap nama library',
            'Tulis `pip install -r requirements.txt`',
          ],
          [
            '`error: externally-managed-environment`',
            'pip dijalankan di Python sistem Ubuntu, di luar venv',
            'Buat dan aktifkan venv dulu',
          ],
          [
            "`ModuleNotFoundError: No module named 'pytest'`",
            'Program dijalankan di luar venv tempat pytest terpasang',
            'Aktifkan venv, atau pakai `.venv/bin/python`',
          ],
          [
            'Versi dependency berbeda dari laptop lain',
            'Hanya library utama yang dikunci',
            'Pasang dari `requirements.txt` hasil `pip freeze`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memasang tanpa versi, `pip install pytest`',
            'Selalu mendapat yang terbaru',
            'Komputer lain bulan depan bisa mendapat versi berbeda. Kunci versinya, lalu catat semuanya dengan `pip freeze`',
          ],
          [
            'Memakai `--break-system-packages` supaya pesan di Ubuntu hilang',
            'Pesannya sendiri menyebut pilihan itu',
            'Pesan yang sama memperingatkan risiko merusak Python sistem. Pakai venv',
          ],
          [
            'Menyalin folder `.venv` ke laptop lain',
            'Lebih cepat daripada memasang ulang',
            'venv tidak portabel. Bagikan `requirements.txt`, lalu pasang dengan `-r`',
          ],
          [
            'Mengira `pip uninstall pytest` ikut menghapus dependency-nya',
            'Semuanya dipasang bersamaan',
            'Hanya pytest yang dihapus, dan dependency-nya tetap tinggal',
          ],
        ],
      ),
      p(
        'Baris pertama tabel adalah sumber kalimat terkenal, di laptopku jalan. Dua orang yang sama-sama mengetik `pip install pytest` di hari berbeda bisa mendapat versi berbeda, dan program yang lolos uji di satu laptop gagal di laptop lain. `requirements.txt` hasil `pip freeze` menutup celah itu, karena setiap library, termasuk dependency yang tidak pernah kamu pilih sendiri, tercatat dengan versi tepatnya.',
      ),
      callout(
        'warning',
        'Salin nama library dari dokumentasi resminya',
        'Siapa pun boleh mengunggah library ke PyPI, sehingga nama yang mirip belum tentu library yang sama. Salin nama dan versi dari dokumentasi resmi library itu, bukan dari ingatan atau dari potongan kode tanpa sumber, lalu periksa hasilnya dengan `pip show` setelah memasang.',
      ),

      references(
        {
          label: 'Virtual Environments and Packages: Managing Packages with pip',
          href: 'https://docs.python.org/3.14/tutorial/venv.html#managing-packages-with-pip',
          source: 'Python',
          note: 'install, list, show, freeze, uninstall, dan requirements.txt',
        },
        {
          label: 'Installing Python Modules',
          href: 'https://docs.python.org/3.14/installing/index.html',
          source: 'Python',
        },
        {
          label: 'Python Packaging User Guide: Glossary',
          href: 'https://packaging.python.org/en/latest/glossary/#term-Python-Package-Index-PyPI',
          source: 'Python Packaging Authority',
          note: 'PyPI terbuka bagi semua developer Python',
        },
        {
          label: 'PEP 668 – Marking Python base environments as “externally managed”',
          href: 'https://peps.python.org/pep-0668/',
          source: 'Python',
        },
        {
          label: 'pytest di PyPI',
          href: 'https://pypi.org/project/pytest/9.2.0/',
          source: 'PyPI',
          note: 'Halaman versi 9.2.0 yang dipasang di sub-bab ini',
        },
      ),
    ],
  ),
  written(
    'standard-library',
    'Tur Standard Library',
    11,
    'Berkeliling modul standard library yang paling sering dibutuhkan program kasir, math, random dengan seed, secrets, statistics, dan sys.argv, lalu membaca dokumentasinya sebelum memutuskan memasang library dari luar.',
    [
      p(
        'Bu Rina meminta ringkasan penjualan Latte seminggu, yaitu rata-rata, nilai tengah, dan berapa gelas yang harus terjual untuk mencapai target 5 juta rupiah. Dimas sempat mencari library di PyPI untuk menghitung median, lalu teringat sub-bab 1.1. Modul `statistics` sudah ikut terpasang bersama Python, begitu juga puluhan modul lain yang belum pernah ia buka.',
      ),
      p(
        'Tutorial resmi menyebut Python punya filosofi batteries included, yaitu banyak kemampuan sudah tersedia tanpa memasang apa pun. Sub-bab ini berkeliling ke beberapa modul yang paling sering dibutuhkan program kasir, lalu memperlihatkan cara membaca dokumentasinya sendiri. Mulai sub-bab ini, perintah memakai `python` dengan venv yang aktif, seperti dijanjikan sub-bab 1.3.',
      ),

      terms(
        {
          term: 'batteries included',
          meaning:
            'Ungkapan di tutorial resmi untuk filosofi Python yang membawa banyak modul siap pakai, sehingga tugas umum bisa dikerjakan tanpa library dari luar.',
        },
        {
          term: '`math`',
          meaning:
            'Modul fungsi matematika, seperti pembulatan ke atas `math.ceil`, pembulatan ke bawah `math.floor`, dan perbandingan float `math.isclose`.',
        },
        {
          term: '`random` dan seed',
          meaning:
            '`random` membuat bilangan acak semu untuk simulasi dan permainan. Seed adalah angka awal yang membuat urutan acaknya bisa diulang persis sama.',
        },
        {
          term: '`secrets`',
          meaning:
            'Modul untuk nilai acak yang harus aman, seperti kode voucher atau token. Dokumentasi resmi meminta modul ini dipakai alih-alih `random` untuk keperluan keamanan.',
        },
        {
          term: '`statistics`',
          meaning:
            'Modul ringkasan angka seperti rata-rata `mean`, nilai tengah `median`, dan simpangan baku `stdev`.',
        },
        {
          term: '`sys.argv`',
          meaning:
            'List berisi kata-kata yang diketik sesudah nama script di command line. Isi pertamanya nama script itu sendiri.',
        },
      ),

      h2('1. math untuk hitungan'),
      code(
        'python',
        `
        import math

        print(math.ceil(56000 / 15000))
        print(math.floor(56000 / 15000))
        print(0.1 + 0.2 == 0.3)
        print(math.isclose(0.1 + 0.2, 0.3))
        print(sum([0.1] * 10))
        `,
        { filename: 'hitung.py' },
      ),
      code(
        'text',
        `
        $ python hitung.py
        4
        3
        False
        True
        1.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Seorang member membayar belanja 56.000 dengan voucher 15.000. `math.ceil` membulatkan 3,73 ke atas menjadi 4, jumlah voucher yang dibutuhkan untuk menutup seluruh belanja, dan `math.floor` membulatkan ke bawah menjadi 3, jumlah voucher yang terpakai penuh. Dua baris berikutnya mengulang pelajaran float dari sub-bab 2.2 Python Dasar. `0.1 + 0.2` tidak tepat sama dengan 0.3, sehingga `==` memberi False, sedangkan `math.isclose` membandingkan dengan toleransi kecil dan memberi True.',
      ),
      p(
        'Baris terakhir patut dicatat bila kamu membaca materi yang lebih lama. Di Python 3.11, `sum([0.1] * 10)` menghasilkan `0.9999999999999999`, dan itu sudah dibuktikan dengan menjalankannya. Whatsnew Python 3.12 menyebut `sum` kini memakai Neumaier summation untuk float, sehingga hasilnya di Python 3.14 tepat 1.0. Contoh kecil seperti ini adalah alasan materi ini selalu menjalankan kode di versi yang dipakai, bukan menyalin dari ingatan.',
      ),

      h2('2. random dengan seed, dan secrets untuk yang rahasia'),
      code(
        'python',
        `
        import random

        random.seed(2026)
        menu = ["Kopi susu", "Latte", "Croissant", "Teh tarik", "Roti bakar"]
        print(random.choice(menu))
        print(random.sample(menu, 2))
        print(random.randint(1, 100))
        `,
        { filename: 'acak.py' },
      ),
      code(
        'text',
        `
        $ python acak.py
        Kopi susu
        ['Croissant', 'Kopi susu']
        29
        $ python acak.py
        Kopi susu
        ['Croissant', 'Kopi susu']
        29
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`random.choice` memilih satu isi, `random.sample` memilih beberapa isi tanpa mengulang, dan `random.randint` memilih bilangan bulat termasuk kedua ujungnya. `random.seed(2026)` menetapkan angka awal, sehingga dua kali menjalankan program memberi pilihan yang sama persis. Tanpa seed, Python memilih angka awal sendiri dan hasilnya berbeda setiap kali. Seed berguna untuk simulasi dan pengujian yang harus bisa diulang. Dokumentasi resmi hanya menjamin urutan `random()` tetap sama antarversi Python, sehingga hasil `choice` dan `sample` di versi lain bisa berbeda walaupun seed-nya sama.',
      ),
      code(
        'python',
        `
        import secrets

        kode = secrets.token_hex(8)
        print(len(kode), kode.isalnum())
        `,
        { filename: 'voucher.py' },
      ),
      code(
        'text',
        `
        $ python voucher.py
        16 True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Untuk kode voucher, token, atau password, jangan pakai `random`. Dokumentasi `random` sendiri memperingatkan bahwa generatornya tidak boleh dipakai untuk keamanan, dan menunjuk modul `secrets`. `secrets.token_hex(8)` membuat 8 byte acak yang aman, lalu dokumentasinya menyebut setiap byte ditulis sebagai dua digit heksadesimal, sehingga panjangnya 16 karakter. Isinya berbeda setiap kali dijalankan, sehingga program ini hanya mencetak panjang dan jenis karakternya.',
      ),

      h2('3. statistics untuk ringkasan angka'),
      code(
        'python',
        `
        import statistics

        penjualan = [1250000, 980000, 1430000, 1100000, 2750000]
        print(statistics.mean(penjualan))
        print(statistics.median(penjualan))
        print(round(statistics.stdev(penjualan)))
        `,
        { filename: 'ringkas.py' },
      ),
      code(
        'text',
        `
        $ python ringkas.py
        1502000
        1250000
        717684
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Lima hari penjualan cabang Bogor ini menyimpan satu hari libur yang sangat ramai, 2.750.000. `mean` memberi 1.502.000, tertarik naik oleh hari libur itu. `median` memberi nilai tengah setelah data diurutkan, 1.250.000, angka yang lebih mewakili hari biasa. Dokumentasi resmi menyebut median sebagai ukuran pusat data yang tahan dan kurang terpengaruh outlier. `stdev` mengukur seberapa jauh angka-angka menyebar dari rata-ratanya, di sini sekitar 717.684.',
      ),

      h2('4. sys.argv, masukan dari command line'),
      code(
        'python',
        `
        import sys

        print(sys.argv)
        cabang = sys.argv[1]
        print("Laporan cabang", cabang)
        `,
        { filename: 'laporan.py' },
      ),
      code(
        'text',
        `
        $ python laporan.py Bogor
        ['laporan.py', 'Bogor']
        Laporan cabang Bogor
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kata yang diketik sesudah nama script masuk ke `sys.argv`. Dokumentasi resmi menyebut isi pertamanya nama script, sehingga kata pertama sesudahnya berada di `sys.argv[1]`. Dengan cara ini satu script laporan bisa dipakai untuk cabang mana pun tanpa diubah. Bab 5 memperkenalkan `argparse`, modul standard library yang menangani argumen seperti ini dengan lebih rapi, termasuk pesan bantuan dan pesan error.',
      ),

      h2('5. Membaca dokumentasi standard library'),
      code(
        'python',
        `
        import statistics

        print(statistics.median.__doc__.splitlines()[0])
        `,
        { filename: 'baca_doc.py' },
      ),
      code(
        'text',
        `
        $ python baca_doc.py
        Return the median (middle value) of numeric data.
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Docstring fungsi standard library bisa dibaca seperti docstring fungsimu sendiri di sub-bab 5.1 Python Dasar, dan `help(statistics.median)` di REPL menampilkannya lebih lengkap. Untuk penjelasan utuh, buka halaman The Python Standard Library di docs.python.org, yang mengelompokkan semua modul menurut kegunaannya. Setiap fungsi di sana punya signature, yaitu baris berisi nama dan parameternya, lalu penjelasan, contoh, dan catatan versi seperti Added in version yang memberi tahu sejak versi berapa fungsi itu ada.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak hasil median untuk empat hari penjualan berikut, termasuk apakah hasilnya bilangan bulat atau float.',
      ),
      code(
        'python',
        `
        import statistics

        print(statistics.median([980000, 1100000, 1250000, 1430000]))
        `,
        { filename: 'median_genap.py' },
      ),
      code(
        'text',
        `
        $ python median_genap.py
        1175000.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Jumlah datanya genap, sehingga tidak ada satu nilai tengah. Dokumentasi resmi menjelaskan bahwa median lalu dihitung sebagai rata-rata dua nilai tengah, 1.100.000 dan 1.250.000, yaitu 1.175.000. Hasilnya float, seperti contoh di dokumentasi yang memberi 4.0 untuk median 1, 3, 5, dan 7.',
      ),

      h2('Rangkuman'),
      ul(
        'Standard library ikut terpasang bersama Python. Periksa halaman The Python Standard Library sebelum mencari library di PyPI.',
        '`math.ceil` dan `math.floor` membulatkan ke atas dan ke bawah, dan `math.isclose` membandingkan float dengan aman.',
        '`random` dengan seed membuat hasil acak yang bisa diulang, sedangkan kode voucher, token, dan password memakai `secrets`.',
        '`statistics.median` lebih tahan terhadap outlier daripada `statistics.mean`.',
        '`sys.argv` berisi kata-kata dari command line, dan isi pertamanya nama script.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menargetkan penjualan Latte 5 juta rupiah untuk cabang Bogor, dan ingin tahu posisi seminggu terakhir. Dimas menjawabnya hanya dengan standard library.',
      ),
      code(
        'python',
        `
        import math
        import statistics

        penjualan_latte = [38, 41, 35, 52, 44, 39, 47]
        TARGET = 5000000
        HARGA = 22000
        print("Rata-rata per hari:", statistics.mean(penjualan_latte))
        print("Median per hari:", statistics.median(penjualan_latte))
        print("Gelas untuk target:", math.ceil(TARGET / HARGA))
        `,
        { filename: 'target_latte.py' },
      ),
      code(
        'text',
        `
        $ python target_latte.py
        Rata-rata per hari: 42.285714285714285
        Median per hari: 41
        Gelas untuk target: 228
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Rata-rata harian sekitar 42,3 gelas dan median 41 gelas, keduanya berdekatan karena tidak ada hari yang ekstrem minggu ini. Target 5 juta dengan harga 22.000 butuh 228 gelas, hasil `math.ceil` atas 227,27, karena gelas tidak bisa dijual sebagian. Dengan rata-rata 42 gelas sehari, target itu tercapai dalam enam hari. Dimas tidak memasang satu library pun, sehingga programnya bisa dijalankan di laptop mana pun yang punya Python 3.14.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ python laporan.py
        ['laporan.py']
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/laporan.py", line 4, in <module>
            cabang = sys.argv[1]
                     ~~~~~~~~^^^
        IndexError: list index out of range
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanpa kata sesudah nama script, `sys.argv` hanya berisi nama script, dan `sys.argv[1]` berada di luar jangkauan. Ini `IndexError` yang sama dengan list di sub-bab 4.1 Python Dasar. Periksa panjang `sys.argv` lebih dulu, atau pakai `argparse` di Bab 5, yang menulis pesan yang jelas untuk argumen yang kurang.',
      ),
      code(
        'python',
        `
        import statistics

        print(statistics.mean([]))
        `,
        { filename: 'rata_kosong.py' },
      ),
      code(
        'text',
        `
        $ python rata_kosong.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/rata_kosong.py", line 3, in <module>
            print(statistics.mean([]))
                  ~~~~~~~~~~~~~~~^^^^
          File "/usr/local/lib/python3.14/statistics.py", line 177, in mean
            raise StatisticsError('mean requires at least one data point')
        statistics.StatisticsError: mean requires at least one data point
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pasangan baris `File` kedua menunjuk file `statistics.py` milik standard library, tempat exception itu dibuat. Bagian itu bukan kesalahanmu, dan path-nya berbeda di laptopmu. Baca baris terakhirnya. Nama exception-nya `statistics.StatisticsError`, exception milik modul itu sendiri, dan pesannya berkata `mean` butuh paling sedikit satu data. Dokumentasi resmi menyebut fungsi ini memang menolak data kosong, jadi periksa list-nya sebelum menghitung, misalnya untuk cabang baru yang belum punya penjualan.',
      ),
      code(
        'python',
        `
        import math

        print(math.sqrt(-1))
        `,
        { filename: 'akar.py' },
      ),
      code(
        'text',
        `
        $ python akar.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/akar.py", line 3, in <module>
            print(math.sqrt(-1))
                  ~~~~~~~~~^^^^
        ValueError: expected a nonnegative input, got -1.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Akar kuadrat bilangan negatif tidak ada di bilangan real. Whatsnew Python 3.14 mencatat pesan domain error modul `math` kini lebih rinci, menyebut input yang diharapkan dan angka yang diterima. Python 3.11 menulis pesan yang sama hanya sebagai `math domain error`, terbukti dengan menjalankannya, sehingga pesan yang kamu temui di materi lain bisa berbeda.',
      ),
      code(
        'python',
        `
        import maths
        `,
        { filename: 'salah_nama.py' },
      ),
      code(
        'text',
        `
        $ python salah_nama.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/salah_nama.py", line 1, in <module>
            import maths
        ModuleNotFoundError: No module named 'maths'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Nama modulnya `math`, tanpa huruf s. Untuk nama modul yang salah, Python tidak menebak nama yang dimaksud, berbeda dengan nama atribut yang salah ketik di sub-bab 1.1. Daftar nama modul yang benar ada di halaman The Python Standard Library.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`IndexError: list index out of range` di baris `sys.argv[1]`',
            'Script dijalankan tanpa argumen',
            'Periksa `len(sys.argv)`, atau pakai `argparse`',
          ],
          [
            '`statistics.StatisticsError: mean requires at least one data point`',
            'List yang dihitung kosong',
            'Periksa list sebelum menghitung',
          ],
          [
            '`ValueError: expected a nonnegative input, got -1.0`',
            'Akar kuadrat bilangan negatif',
            'Periksa nilai sebelum memanggil `math.sqrt`',
          ],
          [
            "`ModuleNotFoundError: No module named 'maths'`",
            'Nama modul salah ketik',
            'Cocokkan dengan halaman The Python Standard Library',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `random` untuk kode voucher atau password',
            'Hasilnya terlihat acak',
            'Dokumentasi `random` melarangnya untuk keamanan. Pakai `secrets`',
          ],
          [
            'Membandingkan float dengan `==`',
            'Angkanya terlihat sama',
            '`0.1 + 0.2 == 0.3` bernilai False. Pakai `math.isclose`',
          ],
          [
            'Memasang library dari PyPI untuk hal yang sudah ada di standard library',
            'Library luar terasa lebih lengkap',
            'Menambah dependency yang harus dipasang dan dirawat di setiap komputer',
          ],
          [
            'Memakai `mean` untuk data dengan satu hari yang sangat ramai',
            'Rata-rata terasa paling adil',
            'Satu nilai ekstrem menarik `mean` jauh, sedangkan `median` lebih tahan',
          ],
        ],
      ),
      p(
        'Baris pertama tabel berhubungan langsung dengan keamanan. Urutan `random` bisa diulang dari seed-nya, seperti dibuktikan di bagian 2, sehingga kode voucher yang dibuat dengannya bisa ditebak orang yang tahu caranya. `secrets` dibuat untuk keperluan ini, dan dokumentasinya menyebut `random` dirancang untuk pemodelan dan simulasi, bukan keamanan atau kriptografi.',
      ),
      callout(
        'tip',
        'Cek standard library dulu',
        'Sebelum memasang library dari PyPI, buka halaman The Python Standard Library dan cari kata kunci tugasnya. Setiap library dari luar adalah satu dependency lagi yang harus dipasang, dikunci versinya, dan diperbarui. Modul standard library sudah ada di setiap komputer yang punya Python.',
      ),

      references(
        {
          label: 'Brief Tour of the Standard Library: Batteries Included',
          href: 'https://docs.python.org/3.14/tutorial/stdlib.html#batteries-included',
          source: 'Python',
        },
        {
          label: 'The Python Standard Library',
          href: 'https://docs.python.org/3.14/library/index.html',
          source: 'Python',
          note: 'Daftar semua modul menurut kegunaannya',
        },
        {
          label: 'random: Notes on Reproducibility',
          href: 'https://docs.python.org/3.14/library/random.html#notes-on-reproducibility',
          source: 'Python',
          note: 'Peringatan keamanan dan yang dijamin tetap sama antarversi',
        },
        {
          label: 'secrets.token_hex',
          href: 'https://docs.python.org/3.14/library/secrets.html#secrets.token_hex',
          source: 'Python',
        },
        {
          label: 'statistics.median',
          href: 'https://docs.python.org/3.14/library/statistics.html#statistics.median',
          source: 'Python',
          note: 'Median yang tahan outlier dan median untuk data genap',
        },
        {
          label: 'sys.argv',
          href: 'https://docs.python.org/3.14/library/sys.html#sys.argv',
          source: 'Python',
        },
        {
          label: "What's New In Python 3.14: math",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html#math',
          source: 'Python',
          note: 'Pesan domain error yang lebih rinci',
        },
      ),
    ],
  ),
];
