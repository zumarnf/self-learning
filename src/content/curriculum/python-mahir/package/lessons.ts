import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Mahir — Chapter 5, five lessons.
 *
 * Packaging the daily report program: pyproject.toml and the src layout, building an sdist and a
 * wheel with build 1.6.1 and Hatchling 1.33.0 (K20), installing it with an entry point and in
 * editable mode, declaring dependencies and dependency groups, and a practice lesson that turns the
 * tested program from 4.5 into the kopi-laporan package.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python. Transcripts captioned as
 * connected to PyPI download build, hatchling, and the dependencies for real (K15), so they are
 * replayed only with PYPI=1.
 */
export const lessons: LessonDraft[] = [
  written(
    'pyproject-toml',
    'pyproject.toml dan Struktur Project',
    14,
    'Membedakan import package dari distribution package, menyusun project dengan src layout, membaca format TOML dan memeriksanya dengan tomllib, mengisi tabel build-system dan project di pyproject.toml, serta memahami kenapa package di folder src belum bisa di-import sebelum dipasang.',
    [
      p(
        'Bu Rina di cabang Makassar ingin membuat laporan harian sendiri. Selama ini Dimas mengirim `laporan.py` lewat chat, lalu menjelaskan panjang lebar bahwa folder `data` harus berada di sebelahnya, bahwa Python yang dipakai harus 3.14, dan bahwa script itu dijalankan dari folder yang benar. Setiap kali programnya diperbaiki, file baru dikirim lagi dan Bu Rina harus menimpa yang lama tanpa tahu versi mana yang sedang ia pakai.',
      ),
      p(
        'pytest dan mypy tidak pernah serumit itu. Keduanya dipasang dengan satu perintah `pip install` dan langsung bisa dipanggil dengan namanya. Bab 5 membuat program laporan bisa dipasang dengan cara yang sama. Sub-bab ini menyiapkan kerangkanya, yaitu susunan folder dan file `pyproject.toml`, satu file konfigurasi yang dibaca oleh semua alat packaging.',
      ),

      terms(
        {
          term: 'import package',
          meaning:
            'Folder berisi modul dan `__init__.py` yang di-import dengan namanya, seperti di sub-bab 1.2 Python Menengah. Glosarium Python Packaging User Guide memakai nama lengkap ini supaya tidak tertukar dengan distribution package.',
        },
        {
          term: 'distribution package',
          meaning:
            'File arsip berversi yang diunduh dan dipasang pengguna, seperti pytest 9.2.0 yang dipasang pip di sub-bab 1.4 Python Menengah. Sehari-hari keduanya sama-sama disebut package.',
        },
        {
          term: '`pyproject.toml`',
          meaning:
            'File konfigurasi di folder teratas project. Isinya keterangan project dan cara membangunnya, dan dibaca oleh pip, build, serta alat lain seperti pytest dan mypy.',
        },
        {
          term: 'TOML',
          meaning:
            "Tom's Obvious Minimal Language, format file konfigurasi berisi pasangan kunci dan nilai yang dikelompokkan ke dalam tabel. Python membacanya dengan modul `tomllib`.",
        },
        {
          term: 'build backend',
          meaning:
            'Library yang benar-benar mengubah kode sumber menjadi distribution package. Bab ini memakai Hatchling, build backend bawaan tutorial resmi Python Packaging User Guide.',
        },
        {
          term: 'metadata',
          meaning:
            'Keterangan tentang project, seperti nama, versi, deskripsi, dan versi Python yang dibutuhkan. pip membacanya sebelum memasang apa pun.',
        },
        {
          term: 'src layout',
          meaning:
            'Susunan project yang menaruh import package di dalam subfolder `src`, terpisah dari file konfigurasi di folder teratas.',
        },
      ),

      h2('1. Dua arti kata package'),
      p(
        'Kata package di Python dipakai untuk dua hal yang berbeda, dan packaging baru masuk akal setelah keduanya dibedakan. Sub-bab 1.2 Python Menengah membuat import package, folder `kopi_pagi` dengan `__init__.py` yang di-import oleh program lain. Sub-bab 1.4 Python Menengah memasang pytest dari PyPI, dan yang diunduh pip waktu itu adalah distribution package, file arsip berisi kode pytest beserta keterangannya.',
      ),
      table(
        ['', 'Import package', 'Distribution package'],
        [
          [
            'Wujudnya',
            'Folder berisi modul dan `__init__.py`',
            'File arsip berversi, wheel atau sdist',
          ],
          ['Dipakai oleh', 'Pernyataan `import`', 'pip, saat memasang'],
          ['Nama di bab ini', '`kopi_laporan`', '`kopi-laporan`'],
          [
            'Aturan nama',
            'Harus nama Python yang sah, tanpa tanda minus',
            'Huruf, angka, titik, garis bawah, dan tanda minus',
          ],
        ],
      ),
      p(
        'Satu distribution package biasanya membawa satu import package, dan namanya boleh berbeda. Nama import harus nama Python yang sah, sehingga tanda minus tidak boleh dipakai dan diganti garis bawah. Nama distribusi boleh memakai tanda minus. Panduan Writing your pyproject.toml menyebut nama distribusi dibandingkan tanpa membedakan huruf besar dan kecil, dan deretan garis bawah, tanda minus, atau titik dianggap sama. Jadi `kopi-laporan`, `Kopi_Laporan`, dan `kopi.laporan` menunjuk project yang sama di mata pip.',
      ),

      h2('2. Struktur src layout'),
      code(
        'text',
        `
        belajar-python/
        └── kopi-laporan/
            ├── pyproject.toml
            ├── README.md
            └── src/
                └── kopi_laporan/
                    ├── __init__.py
                    └── rupiah.py
        `,
      ),
      p(
        'Folder project memakai nama distribusi, `kopi-laporan`. Di dalamnya ada `pyproject.toml` dan `README.md` di tingkat teratas, sedangkan kode yang akan di-import berada di `src/kopi_laporan`. Susunan ini disebut src layout, dan tutorial Packaging Python Projects memakainya. Keempat file-nya ditulis di bawah ini.',
      ),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "0.1.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]
        `,
        { filename: 'kopi-laporan/pyproject.toml' },
      ),
      code(
        'text',
        `
        # kopi-laporan

        Laporan harian Kopi Pagi dari ekspor mesin kasir.
        `,
        { filename: 'kopi-laporan/README.md' },
      ),
      code(
        'python',
        `
        """Laporan harian Kopi Pagi dari ekspor mesin kasir."""
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/__init__.py' },
      ),
      code(
        'python',
        `
        def format_rupiah(nilai: int) -> str:
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/rupiah.py' },
      ),
      p(
        '`rupiah.py` berisi `format_rupiah` dari program laporan. Seluruh program laporan baru dipindahkan ke package ini di praktik 5.5. Sampai di sana, kerangka kecil ini cukup untuk mempelajari setiap bagian packaging tanpa terganggu program sepanjang dua ratus baris.',
      ),

      h2('3. Membaca TOML'),
      p(
        'TOML terdiri dari tabel. Baris seperti `[project]` adalah judul tabel, dan setiap pasangan `kunci = nilai` di bawahnya menjadi anggota tabel itu sampai judul tabel berikutnya. Teks ditulis di antara tanda kutip ganda, daftar ditulis di antara kurung siku, dan `{ name = "Dimas" }` adalah inline table, tabel kecil yang ditulis dalam satu baris. Sejak Python 3.11, standard library punya `tomllib` untuk membacanya.',
      ),
      code(
        'text',
        `
        $ cd kopi-laporan
        $ python3 -q
        >>> import tomllib
        >>> with open("pyproject.toml", "rb") as f:
        ...     data = tomllib.load(f)
        ...
        >>> data["build-system"]
        {'requires': ['hatchling==1.33.0'], 'build-backend': 'hatchling.build'}
        >>> data["project"]["name"], data["project"]["version"]
        ('kopi-laporan', '0.1.0')
        >>> data["project"]["authors"]
        [{'name': 'Dimas'}]
        >>> type(data["project"]["authors"][0])
        <class 'dict'>
        >>> quit()
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi `tomllib` menyebut `load` membutuhkan file yang dibuka dalam mode biner, sehingga `open` diberi `"rb"`. Hasilnya dict biasa. Setiap tabel menjadi dict, daftar menjadi list, dan inline table di dalam daftar `authors` menjadi dict di dalam list. Struktur inilah yang dibaca pip dan build saat memproses project ini.',
      ),
      table(
        ['Di TOML', 'Menjadi di Python', 'Contoh di pyproject.toml'],
        [
          ['Tabel', '`dict`', '`[project]`'],
          ['Teks', '`str`', '`name = "kopi-laporan"`'],
          ['Daftar', '`list`', '`requires = ["hatchling==1.33.0"]`'],
          ['Inline table', '`dict`', '`{ name = "Dimas" }`'],
          ['Bilangan bulat', '`int`', 'Tidak dipakai di file ini'],
          ['Bilangan pecahan', '`float`', 'Tidak dipakai di file ini'],
        ],
      ),
      p(
        '`tomllib` hanya bisa membaca. Dokumentasinya menyebut modul ini tidak mendukung penulisan TOML, sehingga `pyproject.toml` selalu ditulis dengan editor.',
      ),

      h2('4. Tabel build-system'),
      p(
        'Tutorial resmi menjelaskan bahwa pip dan build tidak mengubah kode menjadi package sendiri. Keduanya build frontend, alat yang dijalankan pengguna, dan pekerjaan sesungguhnya diserahkan ke build backend. Tabel `[build-system]` memberi tahu frontend backend mana yang dipakai.',
      ),
      table(
        ['Kunci', 'Isinya di project ini', 'Artinya'],
        [
          [
            '`requires`',
            '`["hatchling==1.33.0"]`',
            'Library yang dibutuhkan untuk membangun, dipasang otomatis oleh frontend',
          ],
          [
            '`build-backend`',
            '`"hatchling.build"`',
            'Nama objek Python yang dipanggil frontend untuk membangun',
          ],
        ],
      ),
      p(
        'Tutorial menulis `hatchling >= 1.26`, versi paling rendah yang boleh dipakai, sehingga hatchling terbaru yang ikut terpasang. Materi ini menguncinya tepat di 1.33.0 supaya setiap keluaran yang kamu lihat bisa diulang persis. Harganya, perbaikan di hatchling versi berikutnya baru ikut setelah angkanya dinaikkan sendiri. Untuk project milikmu, keduanya sah, dan batas bawah seperti di tutorial adalah bentuk yang paling umum.',
      ),

      h2('5. Tabel project'),
      table(
        ['Kunci', 'Isinya', 'Catatan dari panduan resmi'],
        [
          [
            '`name`',
            '`"kopi-laporan"`',
            'Wajib, dan satu-satunya yang tidak boleh diisi belakangan oleh backend',
          ],
          ['`version`', '`"0.1.0"`', 'Wajib, berupa teks'],
          ['`description`', 'Satu kalimat', 'Ringkasan satu baris, seperti judul di halaman PyPI'],
          [
            '`readme`',
            '`"README.md"`',
            'Penjelasan panjang, formatnya ditebak dari akhiran nama file',
          ],
          ['`requires-python`', '`">=3.14"`', 'Versi Python paling rendah yang didukung'],
          ['`authors`', 'Daftar inline table', 'Setiap orang punya `name`, `email`, atau keduanya'],
        ],
      ),
      p(
        '`requires-python` berisi `>=3.14` karena alasan yang konkret. Program laporan memakai nama class `Transaksi` sebagai anotasi di dalam class itu sendiri, dan sub-bab 3.1 membuktikan bahwa bentuk itu ditolak Python 3.12 dengan `NameError`, karena anotasi baru ditunda sejak Python 3.14. Dengan batas ini, pip menolak memasang package-nya di Python yang lebih lama, bukannya membiarkan program gagal saat dijalankan.',
      ),
      p(
        'Panduan resmi juga membahas `license`, `classifiers`, dan `urls`. Ketiganya berguna saat package diterbitkan di PyPI agar mudah ditemukan dan jelas izin pakainya. `kopi-laporan` hanya dipakai di dalam Kopi Pagi, sehingga ketiganya dilewati di bab ini.',
      ),

      h2('6. Package di src belum bisa di-import'),
      code(
        'text',
        `
        $ python3 -c "import kopi_laporan"
        Traceback (most recent call last):
          File "<string>", line 1, in <module>
            import kopi_laporan
        ModuleNotFoundError: No module named 'kopi_laporan'
        $ cd src
        $ python3 -c "import kopi_laporan; print(kopi_laporan.__file__)"
        /home/dimas/belajar-python/kopi-laporan/src/kopi_laporan/__init__.py
        $ cd ..
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dari folder project, `import kopi_laporan` gagal. Sub-bab 1.2 Python Menengah menjelaskan bahwa Python mencari modul di daftar `sys.path`, dan untuk `python3 -c` isinya diawali folder yang sedang aktif. Folder `kopi-laporan` tidak berisi `kopi_laporan`, karena package itu berada satu tingkat lebih dalam di `src`.',
      ),
      p(
        'Setelah pindah ke `src`, import-nya berhasil dan `__file__` menunjuk file di folder project. Ini justru yang ingin dicegah src layout. Diskusi src layout vs flat layout di Python Packaging User Guide menyebut src layout mengharuskan project dipasang lebih dulu sebelum kodenya bisa dijalankan, supaya kode yang dipakai selalu salinan yang terpasang, bukan salinan yang kebetulan berada di folder aktif. Cara memasangnya dibahas di sub-bab 5.3, setelah sub-bab 5.2 membangun package-nya.',
      ),

      h2('Coba sendiri'),
      p(
        'Sub-bab 5.3 menambahkan tabel dengan judul bertitik, `[project.scripts]`. Tebak bentuk dict yang dihasilkan `tomllib.loads` untuk teks berikut sebelum melihat jawabannya.',
      ),
      code(
        'text',
        `
        $ python3 -q
        >>> import tomllib
        >>> tomllib.loads('[project.scripts]\\nlaporan-kopi = "kopi_laporan.cli:main"')
        {'project': {'scripts': {'laporan-kopi': 'kopi_laporan.cli:main'}}}
        >>> quit()
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`tomllib.loads` membaca TOML dari teks, bukan dari file. Judul bertitik membuat tabel bersarang. `scripts` menjadi dict di dalam `project`, sehingga isinya dibaca dengan `data["project"]["scripts"]`. Tanda minus di `laporan-kopi` sah di kunci TOML tanpa tanda kutip.',
      ),

      h2('Rangkuman'),
      ul(
        'Import package adalah folder yang di-import, distribution package adalah arsip berversi yang dipasang pip, dan namanya boleh berbeda seperti `kopi_laporan` dan `kopi-laporan`.',
        'src layout menaruh import package di `src`, terpisah dari `pyproject.toml` dan `README.md` di folder teratas.',
        'TOML terdiri dari tabel berisi pasangan `kunci = nilai`, dan `tomllib.load` membacanya menjadi dict dari file yang dibuka dengan `"rb"`.',
        '`[build-system]` menunjuk build backend dan library yang dibutuhkannya, `[project]` berisi metadata seperti nama, versi, dan `requires-python`.',
        'Package di src layout belum bisa di-import dari folder project sebelum dipasang, dan itu disengaja.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Setelah versi 0.9, Dimas ingin menaikkan versi menjadi 0.10. Ia menulisnya tanpa tanda kutip karena terlihat seperti angka.',
      ),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = 0.10
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]
        `,
        { filename: 'pyproject.toml' },
      ),
      code(
        'text',
        `
        $ python3 -q
        >>> import tomllib
        >>> with open("pyproject.toml", "rb") as f:
        ...     data = tomllib.load(f)
        ...
        >>> data["project"]["version"]
        0.1
        >>> 0.10 == 0.1
        True
        >>> "0.10" == "0.1"
        False
        >>> quit()
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'TOML membaca `0.10` tanpa tanda kutip sebagai bilangan pecahan, dan sebagai bilangan, 0.10 sama dengan 0.1. Angka nol di belakang hilang, sehingga versi yang tercatat mundur jauh ke 0.1. Sebagai teks, `"0.10"` dan `"0.1"` berbeda, dan memang itulah maksud Dimas, versi kesepuluh sesudah 0.9. Hatchling tidak membiarkan kekeliruan ini lolos. Saat package dibangun, ia berhenti dengan `TypeError` berpesan Field project.version must be a string, terbukti dengan menjalankannya. Perbaikannya cukup memberi tanda kutip, lalu file dikembalikan ke versi 0.1.0.',
      ),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "0.1.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]
        `,
        { filename: 'pyproject.toml' },
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ python3 -q
        >>> import tomllib
        >>> with open("pyproject.toml") as f:
        ...     data = tomllib.load(f)
        ...
        Traceback (most recent call last):
          File "<python-input-1>", line 2, in <module>
            data = tomllib.load(f)
          File "/usr/local/lib/python3.14/tomllib/_parser.py", line 138, in load
            raise TypeError(
                "File must be opened in binary mode, e.g. use \`open('foo.toml', 'rb')\`"
            ) from None
        TypeError: File must be opened in binary mode, e.g. use \`open('foo.toml', 'rb')\`
        >>> quit()
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File dibuka dalam mode teks, bawaan `open`. Pesan `TypeError` di baris terakhir langsung menyebut perbaikannya, buka dengan `"rb"`. Mode biner dipakai karena `tomllib` sendiri yang membaca file sebagai UTF-8, sesuai aturan TOML, sehingga tidak bergantung pada encoding bawaan komputer.',
      ),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = kopi-laporan
        version = "0.1.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]
        `,
        { filename: 'pyproject.toml' },
      ),
      code(
        'text',
        `
        $ python3 -c "import tomllib; tomllib.load(open('pyproject.toml', 'rb'))"
        Traceback (most recent call last):
          File "<string>", line 1, in <module>
            import tomllib; tomllib.load(open('pyproject.toml', 'rb'))
                            ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/tomllib/_parser.py", line 141, in load
            return loads(s, parse_float=parse_float)
          File "/usr/local/lib/python3.14/tomllib/_parser.py", line 182, in loads
            pos = key_value_rule(src, pos, out, header, parse_float)
          File "/usr/local/lib/python3.14/tomllib/_parser.py", line 411, in key_value_rule
            pos, key, value = parse_key_value_pair(src, pos, parse_float)
                              ~~~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/tomllib/_parser.py", line 454, in parse_key_value_pair
            pos, value = parse_value(src, pos, parse_float)
                         ~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/tomllib/_parser.py", line 740, in parse_value
            raise TOMLDecodeError("Invalid value", src, pos)
        tomllib.TOMLDecodeError: Invalid value (at line 6, column 8)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perintah satu baris ini cara cepat untuk memeriksa apakah `pyproject.toml` bisa dibaca. Bila tidak ada keluaran, file-nya sah. Di sini ada keluaran, dan baris terakhirnya menunjuk letaknya, baris 6 kolom 8, tepat sesudah `name = `. Teks di TOML wajib bertanda kutip, sehingga `kopi-laporan` tanpa kutip bukan nilai yang sah.',
      ),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "0.1.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]
        version = "0.2.0"
        `,
        { filename: 'pyproject.toml' },
      ),
      code(
        'text',
        `
        $ python3 -c "import tomllib; tomllib.load(open('pyproject.toml', 'rb'))"
        Traceback (most recent call last):
          File "<string>", line 1, in <module>
            import tomllib; tomllib.load(open('pyproject.toml', 'rb'))
                            ~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/tomllib/_parser.py", line 141, in load
            return loads(s, parse_float=parse_float)
          File "/usr/local/lib/python3.14/tomllib/_parser.py", line 182, in loads
            pos = key_value_rule(src, pos, out, header, parse_float)
          File "/usr/local/lib/python3.14/tomllib/_parser.py", line 434, in key_value_rule
            raise TOMLDecodeError("Cannot overwrite a value", src, pos)
        tomllib.TOMLDecodeError: Cannot overwrite a value (at line 12, column 18)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kunci `version` ditulis dua kali di tabel yang sama, di baris 7 dan baris 12. TOML melarang kunci yang sama di satu tabel, dan pesan Cannot overwrite a value menunjuk tempat kunci kedua. Kesalahan seperti ini muncul saat menyalin potongan dari project lain tanpa memeriksa yang sudah ada.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`TypeError: File must be opened in binary mode`',
            '`tomllib.load` diberi file mode teks',
            '`open(path, "rb")`',
          ],
          ['`TOMLDecodeError: Invalid value`', 'Teks tanpa tanda kutip', 'Beri tanda kutip ganda'],
          [
            '`TOMLDecodeError: Cannot overwrite a value`',
            'Kunci yang sama ditulis dua kali di satu tabel',
            'Hapus salah satunya',
          ],
          [
            "`ModuleNotFoundError: No module named 'kopi_laporan'`",
            'Package di `src` belum dipasang',
            'Pasang project-nya, sub-bab 5.3',
          ],
          [
            '`TypeError` saat build, Field project.version must be a string',
            'Versi ditulis tanpa tanda kutip',
            '`version = "0.10"`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai nama distribusi untuk import, `import kopi-laporan`',
            'Namanya sama dengan yang dipasang',
            'Tanda minus dibaca sebagai pengurangan, dan nama import-nya `kopi_laporan`',
          ],
          [
            'Menulis versi tanpa tanda kutip',
            'Versi terlihat seperti angka',
            'TOML membacanya sebagai bilangan pecahan dan nol di belakang hilang',
          ],
          [
            'Menaruh `pyproject.toml` di dalam `src`',
            'Semua file project dikumpulkan di satu tempat',
            'Frontend mencarinya di folder teratas project dan tidak menemukannya',
          ],
          [
            'Menjalankan kode dari dalam `src` supaya import-nya berhasil',
            'Programnya jalan',
            'Yang teruji salinan di folder aktif, bukan package yang akan dipasang pengguna',
          ],
        ],
      ),
      p(
        'Baris pertama dan keempat berakar pada hal yang sama. Nama distribusi dan letak folder hanya penting bagi pip, sedangkan program yang memakai package selalu melihat import package yang terpasang. Selama package belum dipasang, cara yang benar untuk mencobanya adalah memasangnya, bukan mengakali `sys.path`.',
      ),
      callout(
        'tip',
        'Periksa pyproject.toml sebelum membangun',
        "Satu perintah `python3 -c \"import tomllib; tomllib.load(open('pyproject.toml', 'rb'))\"` menangkap kesalahan penulisan TOML lebih awal, dengan nomor baris dan kolom yang tepat, sebelum pesan yang sama tenggelam di keluaran build yang panjang.",
      ),

      references(
        {
          label: 'Python Packaging User Guide: Packaging Python Projects',
          href: 'https://packaging.python.org/en/latest/tutorials/packaging-projects/',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Python Packaging User Guide: Writing your pyproject.toml',
          href: 'https://packaging.python.org/en/latest/guides/writing-pyproject-toml/',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Python Packaging User Guide: src layout vs flat layout',
          href: 'https://packaging.python.org/en/latest/discussions/src-layout-vs-flat-layout/',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Python Packaging User Guide: Glossary, Distribution Package',
          href: 'https://packaging.python.org/en/latest/glossary/#term-Distribution-Package',
          source: 'Python Packaging Authority',
        },
        {
          label: 'tomllib — Parse TOML files',
          href: 'https://docs.python.org/3.14/library/tomllib.html',
          source: 'Python Software Foundation',
        },
      ),
    ],
  ),
  written(
    'build-dan-wheel',
    'Membangun sdist dan Wheel',
    16,
    'Memasang build 1.6.1 di venv project, membangun sdist dan wheel dengan python -m build, memahami build isolation dan kenapa wheel dibangun dari sdist, membaca nama file wheel dan compatibility tag, membuka isi sdist dengan tarfile dan isi wheel dengan zipfile, serta membaca METADATA yang dihasilkan dari pyproject.toml.',
    [
      p(
        'Kerangka `kopi-laporan` dari sub-bab 5.1 masih berupa folder. Mengirim folder itu ke Bu Rina sama saja dengan mengirim `laporan.py` dulu, karena ia tetap harus tahu file mana yang penting dan mana yang hanya milik laptop Dimas, seperti folder `.venv`. pytest tidak pernah dikirim sebagai folder. pip mengunduh satu file wheel dari PyPI, lalu memasangnya.',
      ),
      p(
        'Sub-bab ini membangun file seperti itu untuk `kopi-laporan`. Alatnya build, build frontend resmi dari Python Packaging Authority, yang membaca `pyproject.toml` lalu memanggil Hatchling. Hasilnya dua file di folder `dist`, dan isi keduanya dibuka satu per satu supaya tidak ada yang terasa ajaib.',
      ),

      terms(
        {
          term: 'build frontend',
          meaning:
            'Alat yang dijalankan pengguna untuk membangun atau memasang package, seperti build dan pip. Glosarium Python Packaging User Guide menyebut pekerjaan membangunnya diserahkan ke build backend.',
        },
        {
          term: 'sdist (source distribution)',
          meaning:
            'Arsip `.tar.gz` berisi kode sumber dan metadata, cukup untuk membangun wheel di komputer lain.',
        },
        {
          term: 'wheel',
          meaning:
            'Arsip `.whl` siap pasang, format built distribution standar. Memasangnya hampir sama dengan membongkar isinya ke `site-packages`.',
        },
        {
          term: 'build isolation',
          meaning:
            'Membangun di venv sementara yang hanya berisi library dari `requires`, sehingga hasilnya tidak bergantung pada apa yang kebetulan terpasang di venv kamu.',
        },
        {
          term: 'compatibility tag',
          meaning:
            'Tiga bagian terakhir nama file wheel, yang menyebut versi Python, ABI, dan platform tempat wheel itu boleh dipasang.',
        },
      ),

      h2('1. Kerangka dari sub-bab 5.1'),
      p(
        'Keempat file kerangka sama dengan sub-bab 5.1, ditambah satu file uji di folder `tests`, di luar `src`. File uji ini sengaja ditambahkan untuk melihat ke mana ia pergi saat package dibangun.',
      ),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "0.1.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]
        `,
        { filename: 'kopi-laporan/pyproject.toml' },
      ),
      code(
        'text',
        `
        # kopi-laporan

        Laporan harian Kopi Pagi dari ekspor mesin kasir.
        `,
        { filename: 'kopi-laporan/README.md' },
      ),
      code(
        'python',
        `
        """Laporan harian Kopi Pagi dari ekspor mesin kasir."""
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/__init__.py' },
      ),
      code(
        'python',
        `
        def format_rupiah(nilai: int) -> str:
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/rupiah.py' },
      ),
      code(
        'python',
        `
        from kopi_laporan.rupiah import format_rupiah


        def test_ribuan() -> None:
            assert format_rupiah(1_250_000) == "1.250.000"
        `,
        { filename: 'kopi-laporan/tests/test_rupiah.py' },
      ),

      h2('2. Memasang build'),
      code(
        'text',
        `
        $ cd kopi-laporan
        $ python3 -m venv .venv
        $ source .venv/bin/activate
        (.venv) $ python -m pip install build==1.6.1
        Collecting build==1.6.1
          Downloading build-1.6.1-py3-none-any.whl.metadata (5.6 kB)
        Collecting packaging>=24.0 (from build==1.6.1)
          Downloading packaging-26.3-py3-none-any.whl.metadata (3.5 kB)
        Collecting pyproject_hooks (from build==1.6.1)
          Downloading pyproject_hooks-1.3.3-py3-none-any.whl.metadata (1.3 kB)
        Downloading build-1.6.1-py3-none-any.whl (31 kB)
        Downloading packaging-26.3-py3-none-any.whl (129 kB)
        Downloading pyproject_hooks-1.3.3-py3-none-any.whl (10 kB)
        Installing collected packages: pyproject_hooks, packaging, build
        Successfully installed build-1.6.1 packaging-26.3 pyproject_hooks-1.3.3

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Venv kali ini dibuat di dalam folder project, `kopi-laporan/.venv`, karena setiap project packaging punya venv sendiri. Cara membaca keluaran pip sama dengan sub-bab 1.4 Python Menengah. build hanya membawa dua dependency, packaging dan pyproject_hooks, sesuai halaman depan dokumentasinya yang menyebut dependency-nya sengaja dibuat minimal.',
      ),
      p(
        'Hatchling tidak dipasang di venv ini, dan memang tidak perlu. Ia dipasang oleh build sendiri di tempat lain, seperti yang terlihat di bagian berikutnya.',
      ),

      h2('3. Membangun dengan python -m build'),
      code(
        'text',
        `
        (.venv) $ python -m build
        * Creating isolated environment: venv+pip...
        * Installing packages in isolated environment:
          - hatchling==1.33.0
        * Getting build dependencies for sdist...
        * Installed build dependency versions:
          - hatchling==1.33.0
        * Building sdist...
        * Building wheel from sdist
        * Creating isolated environment: venv+pip...
        * Installing packages in isolated environment:
          - hatchling==1.33.0
        * Getting build dependencies for wheel...
        * Installed build dependency versions:
          - hatchling==1.33.0
        * Building wheel...
        Successfully built kopi_laporan-0.1.0.tar.gz and kopi_laporan-0.1.0-py3-none-any.whl
        (.venv) $ ls dist
        kopi_laporan-0.1.0-py3-none-any.whl  kopi_laporan-0.1.0.tar.gz
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Dokumentasi How it works milik build menjelaskan urutan keluaran ini. Baris Creating isolated environment berarti build membuat venv sementara, lalu memasang `hatchling==1.33.0` yang diminta `requires` di `[build-system]`. Inilah build isolation. Hasil build tidak bergantung pada apa yang terpasang di `.venv` milik Dimas, sehingga laptop lain membangun file yang sama.',
      ),
      p(
        'Lalu urutannya dua tahap. sdist dibangun lebih dulu dari folder project, kemudian Building wheel from sdist, wheel dibangun dari isi sdist yang dibongkar di folder sementara, dengan venv sementaranya sendiri. Dokumentasi yang sama menyebut tujuannya. Bila ada file yang lupa dimasukkan ke sdist, pembangunan wheel ikut gagal, sehingga sdist yang tidak lengkap ketahuan saat itu juga. Setelah selesai, venv sementara dihapus dan yang tersisa hanya dua file di `dist`.',
      ),

      h2('4. Membaca nama file wheel'),
      p(
        'Spesifikasi Binary distribution format menetapkan bentuk nama file wheel, yaitu nama distribusi, versi, lalu tiga compatibility tag, dipisah tanda minus.',
      ),
      table(
        ['Bagian', 'Di kopi_laporan-0.1.0-py3-none-any.whl', 'Artinya'],
        [
          [
            'Nama distribusi',
            '`kopi_laporan`',
            'Nama yang dinormalkan, tanda minus diganti garis bawah',
          ],
          ['Versi', '`0.1.0`', 'Dari `version` di `pyproject.toml`'],
          ['Tag Python', '`py3`', 'Boleh dipasang di Python 3 mana pun'],
          [
            'Tag ABI',
            '`none`',
            'Tidak bergantung pada ABI, karena tidak ada kode C yang dikompilasi',
          ],
          ['Tag platform', '`any`', 'Boleh dipasang di sistem operasi dan prosesor apa pun'],
        ],
      ),
      p(
        'Tanda minus di `kopi-laporan` diganti garis bawah karena tanda minus sudah dipakai sebagai pemisah bagian nama file. `py3-none-any` adalah tanda wheel pure Python. Bandingkan dengan wheel mypy yang diunduh di sub-bab 3.2, `mypy-2.4.1-cp314-cp314-manylinux2014_x86_64`. Wheel itu berisi kode yang sudah dikompilasi, sehingga hanya cocok untuk CPython 3.14 di Linux 64-bit, dan pip memilih file lain di Windows atau macOS. `requires-python` tetap membatasi versi Python yang boleh memasang `kopi-laporan`, walaupun tag-nya `py3`.',
      ),

      h2('5. Isi sdist'),
      code(
        'text',
        `
        (.venv) $ python -m tarfile -l dist/kopi_laporan-0.1.0.tar.gz
        kopi_laporan-0.1.0/src/kopi_laporan/__init__.py
        kopi_laporan-0.1.0/src/kopi_laporan/rupiah.py
        kopi_laporan-0.1.0/tests/test_rupiah.py
        kopi_laporan-0.1.0/README.md
        kopi_laporan-0.1.0/pyproject.toml
        kopi_laporan-0.1.0/PKG-INFO
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        '`python -m tarfile -l` mendaftar isi arsip `.tar.gz` tanpa membongkarnya, fitur command line milik modul `tarfile` di standard library. sdist berisi hampir seluruh project, termasuk `tests`, `README.md`, dan `pyproject.toml`, ditambah `PKG-INFO`, metadata yang dibuat Hatchling. Isinya cukup untuk membangun wheel di komputer lain, dan memang begitulah build memakainya tadi. Folder `.venv` dan `dist` tidak ikut, sehingga sdist tetap kecil.',
      ),

      h2('6. Isi wheel'),
      code(
        'text',
        `
        (.venv) $ python -m zipfile -l dist/kopi_laporan-0.1.0-py3-none-any.whl
        File Name                                             Modified             Size
        kopi_laporan/__init__.py                       2020-02-02 00:00:00           56
        kopi_laporan/rupiah.py                         2020-02-02 00:00:00          135
        kopi_laporan-0.1.0.dist-info/METADATA          2020-02-02 00:00:00          259
        kopi_laporan-0.1.0.dist-info/WHEEL             2020-02-02 00:00:00           87
        kopi_laporan-0.1.0.dist-info/RECORD            2020-02-02 00:00:00          377
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Wheel jauh lebih ringkas. Isinya hanya import package `kopi_laporan`, tanpa folder `src` di depannya, dan satu folder `dist-info`. `tests` tidak ada, karena pengguna yang memasang package tidak membutuhkannya. Spesifikasi wheel menyebut isi di akar arsip dipasang ke `site-packages`, sehingga `kopi_laporan/rupiah.py` di dalam wheel nantinya menjadi `site-packages/kopi_laporan/rupiah.py`.',
      ),
      p(
        'Kolom Modified menunjukkan tanggal 2020-02-02 untuk semua file, padahal wheel ini baru saja dibangun. Dokumentasi Hatch menyebut build-nya reproducible secara bawaan. Waktu yang dicatat diambil dari variabel environment `SOURCE_DATE_EPOCH`, dan bila tidak ada, Hatch memakai nilai tetap. Akibatnya, membangun ulang dari kode yang sama menghasilkan file yang identik sampai ke setiap byte-nya. Dua build berselang dua detik terbukti memberi hash SHA-256 yang sama untuk wheel dan sdist-nya.',
      ),

      h2('7. METADATA dan WHEEL'),
      code(
        'text',
        `
        (.venv) $ python -m zipfile -e dist/kopi_laporan-0.1.0-py3-none-any.whl ../isi-wheel
        (.venv) $ cat ../isi-wheel/kopi_laporan-0.1.0.dist-info/METADATA
        Metadata-Version: 2.5
        Name: kopi-laporan
        Version: 0.1.0
        Summary: Laporan harian Kopi Pagi dari ekspor mesin kasir
        Author: Dimas
        Requires-Python: >=3.14
        Description-Content-Type: text/markdown

        # kopi-laporan

        Laporan harian Kopi Pagi dari ekspor mesin kasir.
        (.venv) $ cat ../isi-wheel/kopi_laporan-0.1.0.dist-info/WHEEL
        Wheel-Version: 1.0
        Generator: hatchling 1.33.0
        Root-Is-Purelib: true
        Tag: py3-none-any
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Karena wheel adalah file ZIP, `python -m zipfile -e` bisa membongkarnya, di sini ke folder `isi-wheel` di luar project supaya tidak ikut terbawa build berikutnya. Isi `pyproject.toml` kini muncul dalam bentuk yang dibaca pip.',
      ),
      table(
        ['Di pyproject.toml', 'Menjadi baris METADATA'],
        [
          ['`name`', '`Name: kopi-laporan`'],
          ['`version`', '`Version: 0.1.0`'],
          ['`description`', '`Summary:`'],
          ['`authors`', '`Author: Dimas`'],
          ['`requires-python`', '`Requires-Python: >=3.14`'],
          ['`readme`', '`Description-Content-Type: text/markdown` dan isi README di bagian bawah'],
        ],
      ),
      p(
        'File `WHEEL` mencatat siapa yang membangunnya, hatchling 1.33.0, dan tag-nya. `Root-Is-Purelib: true` berarti isinya pure Python. Satu file lagi, `RECORD`, mendaftar setiap file beserta hash-nya, dan spesifikasi wheel menyebut installer seperti pip memeriksa semua hash itu saat membongkar wheel, sehingga file yang rusak atau diubah di tengah jalan ketahuan.',
      ),

      h2('Coba sendiri'),
      p(
        'Ubah nama dan versi di `pyproject.toml` seperti di bawah, lalu tebak nama file wheel yang muncul di `dist` sebelum melihat jawabannya.',
      ),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "Kopi.Laporan"
        version = "0.2.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]
        `,
        { filename: 'pyproject.toml' },
      ),
      code(
        'text',
        `
        (.venv) $ python -m build --wheel
        * Creating isolated environment: venv+pip...
        * Installing packages in isolated environment:
          - hatchling==1.33.0
        * Getting build dependencies for wheel...
        * Installed build dependency versions:
          - hatchling==1.33.0
        * Building wheel...
        Successfully built kopi_laporan-0.2.0-py3-none-any.whl
        (.venv) $ ls dist
        kopi_laporan-0.1.0-py3-none-any.whl  kopi_laporan-0.1.0.tar.gz  kopi_laporan-0.2.0-py3-none-any.whl
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        '`--wheel` membuat build langsung membangun wheel dari folder project tanpa sdist. Nama `Kopi.Laporan` tetap menjadi `kopi_laporan`, karena spesifikasi wheel meminta huruf kecil dan setiap deretan titik, tanda minus, atau garis bawah diganti satu garis bawah. File versi 0.1.0 masih ada di `dist`, karena build tidak pernah menghapus hasil lama. Kembalikan `pyproject.toml` sebelum lanjut.',
      ),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "0.1.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]
        `,
        { filename: 'pyproject.toml' },
      ),

      h2('Rangkuman'),
      ul(
        'build adalah build frontend, dipasang di venv project dengan `python -m pip install build==1.6.1`, sedangkan Hatchling dipasang build sendiri di venv sementara.',
        '`python -m build` membangun sdist lebih dulu, lalu wheel dari isi sdist, dan menaruh keduanya di `dist`.',
        'Nama wheel memuat nama yang dinormalkan, versi, dan compatibility tag, dan `py3-none-any` berarti pure Python untuk platform apa pun.',
        'sdist berisi hampir seluruh project termasuk `tests`, sedangkan wheel hanya berisi import package dan folder `dist-info`.',
        'METADATA di wheel adalah isi `[project]` dalam bentuk yang dibaca pip, dan Hatchling membangunnya secara reproducible.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebelum mengirim wheel ke Bu Rina, Dimas sempat mencoba membaca ekspor kasir dari laptopnya lewat file percobaan, dan file itu tertinggal di folder package.',
      ),
      code(
        'python',
        `
        """Percobaan Dimas, membaca ekspor dari laptopnya sendiri."""
        from pathlib import Path

        EKSPOR = Path("/home/dimas/kasir/transaksi-2026-11-20.csv")
        print(EKSPOR.read_text(encoding="utf-8")[:200])
        `,
        { filename: 'src/kopi_laporan/coba_coba.py' },
      ),
      code(
        'text',
        `
        (.venv) $ python -m build --wheel
        * Creating isolated environment: venv+pip...
        * Installing packages in isolated environment:
          - hatchling==1.33.0
        * Getting build dependencies for wheel...
        * Installed build dependency versions:
          - hatchling==1.33.0
        * Building wheel...
        Successfully built kopi_laporan-0.1.0-py3-none-any.whl
        (.venv) $ python -m zipfile -l dist/kopi_laporan-0.1.0-py3-none-any.whl
        File Name                                             Modified             Size
        kopi_laporan/__init__.py                       2020-02-02 00:00:00           56
        kopi_laporan/coba_coba.py                      2020-02-02 00:00:00          196
        kopi_laporan/rupiah.py                         2020-02-02 00:00:00          135
        kopi_laporan-0.1.0.dist-info/METADATA          2020-02-02 00:00:00          259
        kopi_laporan-0.1.0.dist-info/WHEEL             2020-02-02 00:00:00           87
        kopi_laporan-0.1.0.dist-info/RECORD            2020-02-02 00:00:00          458
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        '`coba_coba.py` ikut masuk wheel, padahal tidak ada modul lain yang meng-import-nya. Dokumentasi wheel builder Hatch menjelaskan sebabnya. Tanpa pengaturan pemilihan file, Hatchling mencari folder bernama sama dengan project, di sini `src/kopi_laporan`, lalu mengirim isi folder itu seluruhnya. Hatchling tidak tahu file mana yang penting. Siapa pun yang menerima wheel ini bisa membukanya dengan `zipfile` seperti tadi dan membaca path ke folder pribadi di laptop Dimas.',
      ),
      code(
        'text',
        `
        (.venv) $ mv src/kopi_laporan/coba_coba.py ../coba_coba.py
        (.venv) $ python -m build --wheel
        * Creating isolated environment: venv+pip...
        * Installing packages in isolated environment:
          - hatchling==1.33.0
        * Getting build dependencies for wheel...
        * Installed build dependency versions:
          - hatchling==1.33.0
        * Building wheel...
        Successfully built kopi_laporan-0.1.0-py3-none-any.whl
        (.venv) $ python -m zipfile -l dist/kopi_laporan-0.1.0-py3-none-any.whl
        File Name                                             Modified             Size
        kopi_laporan/__init__.py                       2020-02-02 00:00:00           56
        kopi_laporan/rupiah.py                         2020-02-02 00:00:00          135
        kopi_laporan-0.1.0.dist-info/METADATA          2020-02-02 00:00:00          259
        kopi_laporan-0.1.0.dist-info/WHEEL             2020-02-02 00:00:00           87
        kopi_laporan-0.1.0.dist-info/RECORD            2020-02-02 00:00:00          377
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Perbaikannya memindahkan file percobaan ke luar folder package, lalu membangun ulang. Wheel dengan nama yang sama ditimpa, dan isinya kembali hanya dua modul. Bila sebuah file memang harus tetap di folder package tetapi tidak boleh dikirim, dokumentasi Hatch menyediakan opsi `exclude` di tabel `[tool.hatch.build.targets.wheel]`. Pelajarannya lebih luas dari satu file percobaan. Semua yang berada di folder package akan dikirim, jadi jangan pernah menaruh password, token, atau data pelanggan di sana.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        (.venv) $ deactivate
        $ python3 -m build
        /usr/local/bin/python3: No module named build
        $ source .venv/bin/activate
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Di terminal baru, venv belum aktif, dan `python3` adalah Python sistem yang tidak punya build. Pesan No module named build ditulis oleh Python itu sendiri, lengkap dengan path interpreter-nya, `/usr/local/bin/python3`, petunjuk bahwa yang terpakai bukan `.venv`. Aktifkan venv lagi, lalu ulangi.',
      ),
      code(
        'text',
        `
        (.venv) $ cd ..
        (.venv) $ python -m build
        * Creating isolated environment: venv+pip...
        ERROR Source /home/dimas/belajar-python does not appear to be a Python project: no pyproject.toml or setup.py
        (.venv) $ cd kopi-laporan
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Dari folder `belajar-python`, build tidak menemukan `pyproject.toml`. Pesannya menyebut folder yang ia periksa, sehingga mudah melihat bahwa perintahnya dijalankan satu tingkat terlalu tinggi. Masuk ke folder project dengan `cd kopi-laporan`, atau sebut folder project-nya sebagai argumen, `python -m build kopi-laporan`.',
      ),
      code(
        'text',
        `
        (.venv) $ mv src/kopi_laporan src/laporan_kopi
        (.venv) $ python -m build --wheel
        * Creating isolated environment: venv+pip...
        * Installing packages in isolated environment:
          - hatchling==1.33.0
        * Getting build dependencies for wheel...
        * Installed build dependency versions:
          - hatchling==1.33.0
        * Building wheel...
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kopi-laporan/.venv/lib/python3.14/site-packages/pyproject_hooks/_in_process/_in_process.py", line 406, in <module>
            main()
            ~~~~^^
          File "/home/dimas/belajar-python/kopi-laporan/.venv/lib/python3.14/site-packages/pyproject_hooks/_in_process/_in_process.py", line 381, in main
            json_out["return_val"] = hook(**hook_input["kwargs"])
                                     ~~~~^^^^^^^^^^^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/kopi-laporan/.venv/lib/python3.14/site-packages/pyproject_hooks/_in_process/_in_process.py", line 286, in build_wheel
            return _build_backend().build_wheel(
                   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~^
                wheel_directory, config_settings, metadata_directory
                ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
            )
            ^
          File "/tmp/build-env-adr66svz/lib/python3.14/site-packages/hatchling/build.py", line 58, in build_wheel
            return os.path.basename(next(builder.build(directory=wheel_directory, versions=["standard"])))
                                    ~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/tmp/build-env-adr66svz/lib/python3.14/site-packages/hatchling/builders/plugin/interface.py", line 166, in build
            artifact = version_api[version](directory, **build_data)
          File "/tmp/build-env-adr66svz/lib/python3.14/site-packages/hatchling/builders/wheel.py", line 528, in build_standard
            for included_file in self.recurse_included_files():
                                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~^^
          File "/tmp/build-env-adr66svz/lib/python3.14/site-packages/hatchling/builders/plugin/interface.py", line 187, in recurse_included_files
            yield from self.recurse_selected_project_files()
          File "/tmp/build-env-adr66svz/lib/python3.14/site-packages/hatchling/builders/plugin/interface.py", line 191, in recurse_selected_project_files
            if self.config.only_include:
               ^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/functools.py", line 1126, in __get__
            val = self.func(instance)
          File "/tmp/build-env-adr66svz/lib/python3.14/site-packages/hatchling/builders/config.py", line 715, in only_include
            only_include = only_include_config.get("only-include", self.default_only_include()) or self.packages
                                                                   ~~~~~~~~~~~~~~~~~~~~~~~~~^^
          File "/tmp/build-env-adr66svz/lib/python3.14/site-packages/hatchling/builders/wheel.py", line 293, in default_only_include
            return self.default_file_selection_options.only_include
                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/functools.py", line 1126, in __get__
            val = self.func(instance)
          File "/tmp/build-env-adr66svz/lib/python3.14/site-packages/hatchling/builders/wheel.py", line 281, in default_file_selection_options
            raise ValueError(message)
        ValueError: Unable to determine which files to ship inside the wheel using the following heuristics: https://hatch.pypa.io/latest/plugins/builder/wheel/#default-file-selection

        The most likely cause of this is that there is no directory that matches the name of your project (kopi_laporan).

        At least one file selection option must be defined in the \`tool.hatch.build.targets.wheel\` table, see: https://hatch.pypa.io/latest/config/build/

        As an example, if you intend to ship a directory named \`foo\` that resides within a \`src\` directory located at the root of your project, you can define the following:

        [tool.hatch.build.targets.wheel]
        packages = ["src/foo"]

        TIP pass --env-dir and --sdist-extract-dir to keep the build environment and sources, then see https://build.pypa.io/en/stable/how-to/troubleshooting.html#debug-a-failed-build for help debugging a failed build
        ERROR Backend subprocess exited when trying to invoke build_wheel
        (.venv) $ mv src/laporan_kopi src/kopi_laporan
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Traceback ini panjang karena error-nya terjadi di dalam build backend, yang dijalankan build sebagai proses terpisah. Baca dari bawah, seperti setiap traceback. Baris paling bawah, ERROR Backend subprocess exited, hanya berkata backend gagal. Pesan yang berguna ada di atasnya, sesudah `ValueError`. Hatchling tidak menemukan folder yang cocok dengan nama project, `kopi_laporan`, karena foldernya baru saja diganti namanya menjadi `laporan_kopi`. Pesannya bahkan memberi contoh perbaikan, opsi `packages`, untuk package yang memang sengaja diberi nama berbeda. Di sini cukup kembalikan nama foldernya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`No module named build`',
            'Venv belum aktif, atau build belum dipasang di venv itu',
            '`source .venv/bin/activate`, lalu pasang build bila perlu',
          ],
          [
            '`does not appear to be a Python project`',
            'Perintah dijalankan di luar folder project',
            '`cd` ke folder yang berisi `pyproject.toml`',
          ],
          [
            '`Unable to determine which files to ship inside the wheel`',
            'Nama folder package tidak cocok dengan nama project',
            'Samakan namanya, atau atur `packages` untuk Hatch',
          ],
          [
            '`ERROR Backend subprocess exited`',
            'Build backend gagal, sebabnya ada di traceback di atasnya',
            'Baca pesan sesudah nama exception terakhir di traceback',
          ],
          [
            'File lama masih ada di `dist`',
            'build tidak menghapus hasil sebelumnya',
            'Pilih file dengan versi yang benar, atau kosongkan `dist` dulu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memasang Hatchling sendiri ke venv project',
            'build memakainya, jadi harus ada',
            'build memasangnya sendiri di venv sementara sesuai `requires`',
          ],
          [
            'Mengubah kode lalu memasang wheel lama dari `dist`',
            'Wheel-nya sudah ada',
            'Wheel adalah salinan saat dibangun, dan perubahan baru ikut setelah build ulang',
          ],
          [
            'Menaruh file percobaan di folder package',
            'Tidak ada yang meng-import-nya',
            'Hatchling mengirim seluruh isi folder package',
          ],
          [
            'Mengirim sdist ke pengguna biasa',
            'Isinya lebih lengkap',
            'sdist harus dibangun dulu di komputer pengguna, wheel langsung dipasang',
          ],
        ],
      ),
      p(
        'Ketiga baris pertama berasal dari salah paham yang sama tentang apa itu build. Build tidak menyalin kode yang sedang dikerjakan secara otomatis. Ia membuat potret project pada satu saat, dan potret itu berisi tepat apa yang ada di folder package ketika perintahnya dijalankan, tidak lebih dan tidak kurang.',
      ),
      callout(
        'tip',
        'Periksa isi wheel sebelum dikirim',
        'Satu perintah `python -m zipfile -l` pada file `.whl` memperlihatkan semua yang akan sampai ke komputer pengguna. Jadikan kebiasaan sebelum wheel dikirim ke siapa pun, karena file yang tidak sengaja ikut hanya terlihat dengan cara ini.',
      ),

      references(
        {
          label: 'build: How it works, Default Build Strategy',
          href: 'https://build.pypa.io/en/stable/explanation/how-it-works.html#default-build-strategy',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Python Packaging User Guide: Binary distribution format, File name convention',
          href: 'https://packaging.python.org/en/latest/specifications/binary-distribution-format/#file-name-convention',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Hatch: Wheel builder, Default file selection',
          href: 'https://hatch.pypa.io/latest/plugins/builder/wheel/#default-file-selection',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Hatch: Build configuration, Reproducible builds',
          href: 'https://hatch.pypa.io/latest/config/build/#reproducible-builds',
          source: 'Python Packaging Authority',
        },
        {
          label: 'zipfile — Work with ZIP archives, Command-line interface',
          href: 'https://docs.python.org/3.14/library/zipfile.html#command-line-interface',
          source: 'Python Software Foundation',
        },
      ),
    ],
  ),
  written(
    'install-dan-entry-point',
    'Install dan Entry Point',
    15,
    'Menambahkan perintah command line lewat tabel project.scripts, memasang wheel dengan pip, membaca script yang dibuat pip dan daftar file yang dipasang, menjalankan package dengan python -m lewat __main__.py, memakai editable install untuk pengembangan beserta file .pth di baliknya, dan tahu kapan editable install harus diulang.',
    [
      p(
        'Wheel `kopi-laporan` dari sub-bab 5.2 sudah bisa dikirim, tetapi isinya baru modul yang harus di-import. Bu Rina bukan programmer. Ia tidak akan menulis `import kopi_laporan`, dan Dimas tidak ingin lagi menjelaskan perintah `python laporan.py` beserta folder tempat menjalankannya. Yang ia inginkan sederhana, Bu Rina mengetik `laporan-kopi` di terminal, sama seperti mengetik `pytest`.',
      ),
      p(
        'pytest bisa dipanggil dengan namanya karena package-nya mendaftarkan sebuah entry point. Sub-bab ini mendaftarkan entry point yang sama untuk `kopi-laporan`, memasang wheel-nya, lalu membongkar apa saja yang ditaruh pip di venv. Bagian kedua membahas editable install, cara memasang yang dipakai Dimas sendiri selama program masih terus diubah.',
      ),

      terms(
        {
          term: 'entry point',
          meaning:
            'Nama yang didaftarkan sebuah package dan menunjuk satu objek Python di dalamnya. Spesifikasi Entry points menyebut entry point di grup `console_scripts` menjadi perintah yang bisa diketik di terminal.',
        },
        {
          term: '`[project.scripts]`',
          meaning:
            'Tabel di `pyproject.toml` tempat perintah command line didaftarkan, dengan bentuk `nama-perintah = "modul:fungsi"`.',
        },
        {
          term: 'editable install',
          meaning:
            'Pemasangan dengan `pip install -e` yang tidak menyalin file. Dokumentasi pip menyebut folder project ditambahkan ke daftar pencarian import, sehingga perubahan kode langsung terasa.',
        },
        {
          term: 'file `.pth`',
          meaning:
            'File di `site-packages` yang setiap barisnya berisi path. Dokumentasi modul `site` menyebut path itu ditambahkan ke `sys.path` setiap kali Python dimulai.',
        },
        {
          term: '`dist-info`',
          meaning:
            'Folder keterangan sebuah package yang terpasang, berisi METADATA, RECORD, dan daftar entry point. Dari folder inilah pip dan `importlib.metadata` tahu package apa saja yang terpasang.',
        },
      ),

      h2('1. Mendaftarkan perintah'),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "0.1.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]

        [project.scripts]
        laporan-kopi = "kopi_laporan.cli:main"
        `,
        { filename: 'kopi-laporan/pyproject.toml' },
      ),
      code(
        'text',
        `
        # kopi-laporan

        Laporan harian Kopi Pagi dari ekspor mesin kasir.
        `,
        { filename: 'kopi-laporan/README.md' },
      ),
      code(
        'python',
        `
        """Laporan harian Kopi Pagi dari ekspor mesin kasir."""
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/__init__.py' },
      ),
      code(
        'python',
        `
        def format_rupiah(nilai: int) -> str:
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/rupiah.py' },
      ),
      code(
        'python',
        `
        """Perintah laporan-kopi, kerangka sebelum program laporan dipindahkan ke sini."""
        import argparse
        from collections.abc import Sequence

        from kopi_laporan.rupiah import format_rupiah


        def main(argv: Sequence[str] | None = None) -> int:
            parser = argparse.ArgumentParser(description="Jumlahkan penjualan Kopi Pagi.")
            parser.add_argument("harga", type=int, nargs="+", help="harga setiap transaksi")
            args = parser.parse_args(argv)
            print("Total penjualan:", format_rupiah(sum(args.harga)))
            return 0
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/cli.py' },
      ),
      code(
        'python',
        `
        import sys

        from kopi_laporan.cli import main

        sys.exit(main())
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/__main__.py' },
      ),
      p(
        'Tabel `[project.scripts]` di akhir `pyproject.toml` berisi satu baris. Kuncinya, `laporan-kopi`, menjadi nama perintah. Nilainya, `kopi_laporan.cli:main`, dibaca seperti yang dijelaskan panduan Writing your pyproject.toml. Bagian sebelum titik dua adalah modul yang di-import, dan bagian sesudahnya adalah objek yang diambil dari modul itu.',
      ),
      p(
        'Panduan yang sama menyebut fungsi itu dipanggil tanpa argumen. Karena itu parameter `argv` di `main` punya nilai bawaan `None`, bentuk yang sudah dipakai sejak praktik 3.5. Dengan `None`, argparse membaca argumen dari `sys.argv`, yaitu kata yang diketik pengguna sesudah nama perintah. `__main__.py` memanggil `main` yang sama, supaya package juga bisa dijalankan dengan `python -m kopi_laporan`, cara yang dikenalkan sub-bab 1.2 Python Menengah.',
      ),

      h2('2. Membangun dan memasang wheel'),
      code(
        'text',
        `
        $ cd kopi-laporan
        $ python3 -m venv .venv
        $ source .venv/bin/activate
        (.venv) $ python -m pip install -q build==1.6.1

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        (.venv) $ python -m build --wheel
        * Creating isolated environment: venv+pip...
        * Installing packages in isolated environment:
          - hatchling==1.33.0
        * Getting build dependencies for wheel...
        * Installed build dependency versions:
          - hatchling==1.33.0
        * Building wheel...
        Successfully built kopi_laporan-0.1.0-py3-none-any.whl
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Langkahnya sama dengan sub-bab 5.2, hanya lebih ringkas. Opsi `-q` membuat pip tidak menampilkan keluaran unduhannya, sehingga yang tersisa hanya pemberitahuan versi pip. `--wheel` hanya membangun wheel, karena sdist tidak dibutuhkan untuk memasang di komputer sendiri.',
      ),
      code(
        'text',
        `
        (.venv) $ python -m pip install dist/kopi_laporan-0.1.0-py3-none-any.whl
        Processing ./dist/kopi_laporan-0.1.0-py3-none-any.whl
        Installing collected packages: kopi-laporan
        Successfully installed kopi-laporan-0.1.0

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Inilah perintah yang nantinya diketik Bu Rina, dengan file wheel yang dikirim Dimas. pip tidak mengunduh apa pun karena `kopi-laporan` belum punya dependency. Processing membaca file wheel, lalu Installing collected packages membongkarnya ke `site-packages` milik venv.',
      ),

      h2('3. Script yang dibuat pip'),
      code(
        'text',
        `
        (.venv) $ which laporan-kopi
        /home/dimas/belajar-python/kopi-laporan/.venv/bin/laporan-kopi
        (.venv) $ laporan-kopi 18000 15000 22000
        Total penjualan: 55.000
        (.venv) $ cat .venv/bin/laporan-kopi
        #!/home/dimas/belajar-python/kopi-laporan/.venv/bin/python
        import sys
        from kopi_laporan.cli import main
        if __name__ == '__main__':
            sys.argv[0] = sys.argv[0].removesuffix('.exe')
            sys.exit(main())
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        '`laporan-kopi` kini perintah sungguhan di folder `bin` milik venv, dan karena venv aktif, terminal menemukannya tanpa path. Isinya script Python pendek yang ditulis pip saat memasang. Baris pertama, shebang, menunjuk Python milik venv, sehingga perintah ini selalu memakai Python dan library dari venv tempat ia dipasang. Sisanya persis contoh di spesifikasi Entry points, import fungsi dari modulnya lalu memanggilnya di dalam `sys.exit`.',
      ),
      p(
        '`sys.exit(main())` membuat nilai kembali `main` menjadi status keluar program. Spesifikasi yang sama menyebut fungsi boleh mengembalikan bilangan bulat untuk status itu, dan mengembalikan `None` sama dengan 0. Baris yang memanggil `removesuffix` hanya berpengaruh di Windows, tempat perintah seperti ini berupa file berakhiran exe.',
      ),

      h2('4. Apa saja yang dipasang'),
      code(
        'text',
        `
        (.venv) $ python -m pip show -f kopi-laporan
        Name: kopi-laporan
        Version: 0.1.0
        Summary: Laporan harian Kopi Pagi dari ekspor mesin kasir
        Home-page:
        Author: Dimas
        Author-email:
        License:
        Location: /home/dimas/belajar-python/kopi-laporan/.venv/lib/python3.14/site-packages
        Requires:
        Required-by:
        Files:
          ../../../bin/laporan-kopi
          kopi_laporan-0.1.0.dist-info/INSTALLER
          kopi_laporan-0.1.0.dist-info/METADATA
          kopi_laporan-0.1.0.dist-info/RECORD
          kopi_laporan-0.1.0.dist-info/REQUESTED
          kopi_laporan-0.1.0.dist-info/WHEEL
          kopi_laporan-0.1.0.dist-info/direct_url.json
          kopi_laporan-0.1.0.dist-info/entry_points.txt
          kopi_laporan/__init__.py
          kopi_laporan/__main__.py
          kopi_laporan/__pycache__/__init__.cpython-314.pyc
          kopi_laporan/__pycache__/__main__.cpython-314.pyc
          kopi_laporan/__pycache__/cli.cpython-314.pyc
          kopi_laporan/__pycache__/rupiah.cpython-314.pyc
          kopi_laporan/cli.py
          kopi_laporan/rupiah.py
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Opsi `-f` membuat `pip show` mendaftar setiap file yang dipasang. Path-nya relatif terhadap Location, sehingga `../../../bin/laporan-kopi` berarti naik tiga folder dari `site-packages` ke `.venv`, lalu masuk `bin`. Folder `kopi_laporan` berisi keempat modul seperti di dalam wheel, ditambah folder `__pycache__` berisi bytecode yang dikompilasi pip saat memasang.',
      ),
      p(
        'Folder `dist-info` berisi METADATA, WHEEL, RECORD, dan `entry_points.txt` yang dibawa wheel, ditambah tiga file yang tidak ada di daftar isi wheel di sub-bab 5.2, yaitu INSTALLER, REQUESTED, dan `direct_url.json`. Ketiganya dicatat pip saat memasang. Spesifikasi Recording installed projects menyebut daftar file di RECORD itulah yang dipakai saat package dihapus, sehingga file yang tidak tercatat di sana akan tertinggal.',
      ),

      h2('5. Import dari salinan yang terpasang'),
      code(
        'text',
        `
        (.venv) $ python -c "import kopi_laporan; print(kopi_laporan.__file__)"
        /home/dimas/belajar-python/kopi-laporan/.venv/lib/python3.14/site-packages/kopi_laporan/__init__.py
        (.venv) $ python -m kopi_laporan 18000 15000 22000
        Total penjualan: 55.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Dari folder project yang sama, `import kopi_laporan` yang gagal di sub-bab 5.1 kini berhasil, dan `__file__` menunjuk ke `site-packages`, bukan ke `src`. Kode yang dijalankan adalah salinan di dalam venv, persis yang akan dijalankan Bu Rina. `python -m kopi_laporan` menjalankan `__main__.py` dari salinan itu juga, sehingga hasilnya sama dengan perintah `laporan-kopi`.',
      ),

      h2('6. Editable install untuk pengembangan'),
      p(
        'Salinan di `site-packages` punya kelemahan bagi Dimas. Setiap kali kode diubah, wheel harus dibangun dan dipasang ulang, atau yang berjalan tetap kode lama. Dokumentasi pip menyediakan cara kedua untuk project lokal, editable install.',
      ),
      code(
        'text',
        `
        (.venv) $ python -m pip uninstall -y kopi-laporan
        Found existing installation: kopi-laporan 0.1.0
        Uninstalling kopi-laporan-0.1.0:
          Successfully uninstalled kopi-laporan-0.1.0
        (.venv) $ python -m pip install -e .
        Obtaining file:///home/dimas/belajar-python/kopi-laporan
          Installing build dependencies ... done
          Checking if build backend supports build_editable ... done
          Getting requirements to build editable ... done
          Installing backend dependencies ... done
          Preparing editable metadata (pyproject.toml) ... done
        Building wheels for collected packages: kopi-laporan
          Building editable for kopi-laporan (pyproject.toml) ... done
          Created wheel for kopi-laporan: filename=kopi_laporan-0.1.0-py3-none-any.whl size=1374 sha256=b752e6a2f4adcc16073ed216962d3342d3ec876d8061c83b17757f51c451535c
          Stored in directory: /tmp/pip-ephem-wheel-cache-o299v0i_/wheels/5e/3b/df/41512b30a876341e4ba30e65fe1bdf8e835a62dc6be8aed6fe
        Successfully built kopi-laporan
        Installing collected packages: kopi-laporan
        Successfully installed kopi-laporan-0.1.0

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        (.venv) $ cat .venv/lib/python3.14/site-packages/_editable_impl_kopi_laporan.pth
        /home/dimas/belajar-python/kopi-laporan/src
        (.venv) $ python -c "import kopi_laporan; print(kopi_laporan.__file__)"
        /home/dimas/belajar-python/kopi-laporan/src/kopi_laporan/__init__.py
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        '`pip uninstall -y` menghapus pemasangan lama tanpa bertanya. Lalu `pip install -e .` memasang project di folder aktif, ditandai titik, dalam mode editable. Keluarannya memperlihatkan pip memanggil Hatchling untuk membangun wheel khusus editable, dan wheel itu hanya berisi satu file `.pth`. Isinya satu baris, path ke folder `src`. Dokumentasi modul `site` menyebut setiap baris file `.pth` ditambahkan ke `sys.path` saat Python dimulai, sehingga `import kopi_laporan` kini menemukan package langsung di `src`, terbukti dari `__file__`.',
      ),
      p('Akibatnya, perubahan kode langsung terasa. Dimas menambahkan Rp di depan total.'),
      code(
        'python',
        `
        """Perintah laporan-kopi, kerangka sebelum program laporan dipindahkan ke sini."""
        import argparse
        from collections.abc import Sequence

        from kopi_laporan.rupiah import format_rupiah


        def main(argv: Sequence[str] | None = None) -> int:
            parser = argparse.ArgumentParser(description="Jumlahkan penjualan Kopi Pagi.")
            parser.add_argument("harga", type=int, nargs="+", help="harga setiap transaksi")
            args = parser.parse_args(argv)
            print("Total penjualan: Rp", format_rupiah(sum(args.harga)))
            return 0
        `,
        { filename: 'src/kopi_laporan/cli.py' },
      ),
      code(
        'text',
        `
        (.venv) $ laporan-kopi 18000 15000 22000
        Total penjualan: Rp 55.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Perintah `laporan-kopi` langsung mencetak versi baru tanpa build dan tanpa pemasangan ulang. Diskusi src layout di sub-bab 5.1 menyebut pola ini, editable install untuk pengembangan dan pemasangan biasa untuk pengujian, dan tabel di bawah merangkum ketiga cara memasang project lokal.',
      ),
      table(
        ['Perintah', 'Dipakai untuk', 'Perubahan kode terasa'],
        [
          [
            '`pip install dist/kopi_laporan-0.1.0-py3-none-any.whl`',
            'Pengguna yang menerima wheel, seperti Bu Rina',
            'Setelah wheel baru dibangun dan dipasang',
          ],
          ['`pip install .`', 'Pengujian dan deploy dari folder project', 'Setelah dipasang ulang'],
          [
            '`pip install -e .`',
            'Pengembangan sehari-hari',
            'Langsung, kecuali perubahan metadata',
          ],
        ],
      ),
      p(
        'Baris kedua, pemasangan biasa dari folder, disebut dokumentasi pip sebagai cara yang sebaiknya dipakai di sistem CI dan deploy, karena pip membangun distribution package dulu lalu memasangnya, sama seperti yang dialami pengguna. Dokumentasi yang sama mengingatkan bahwa perilaku editable install bisa berbeda dari pemasangan biasa, dan yang dialami pengguna selalu pemasangan biasa.',
      ),

      h2('Coba sendiri'),
      p(
        'Bandingkan bantuan kedua cara menjalankan package. Tebak baris usage yang ditulis argparse untuk masing-masing sebelum melihat jawabannya.',
      ),
      code(
        'text',
        `
        (.venv) $ laporan-kopi --help
        usage: laporan-kopi [-h] harga [harga ...]

        Jumlahkan penjualan Kopi Pagi.

        positional arguments:
          harga       harga setiap transaksi

        options:
          -h, --help  show this help message and exit
        (.venv) $ python -m kopi_laporan --help
        usage: python -m kopi_laporan [-h] harga [harga ...]

        Jumlahkan penjualan Kopi Pagi.

        positional arguments:
          harga       harga setiap transaksi

        options:
          -h, --help  show this help message and exit
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Isi bantuannya sama, kecuali nama program di baris usage. Dokumentasi argparse menyebut nama itu dihitung dari cara Python dijalankan. Untuk perintah `laporan-kopi`, namanya diambil dari nama file script, dan untuk `-m`, namanya menjadi nama interpreter, `-m`, lalu nama package. Bantuan selalu cocok dengan apa yang diketik pengguna tanpa diatur sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        '`[project.scripts]` mendaftarkan perintah dengan bentuk `nama = "modul:fungsi"`, dan fungsinya dipanggil tanpa argumen.',
        'pip menulis script pendek di folder `bin` milik venv yang meng-import fungsi itu dan memanggilnya di dalam `sys.exit`.',
        '`pip show -f` mendaftar semua file yang dipasang, termasuk script, folder package, dan `dist-info`.',
        '`pip install -e .` memasang lewat file `.pth` yang menunjuk `src`, sehingga perubahan kode langsung terasa.',
        'Pengguna selalu mengalami pemasangan biasa, jadi uji juga dengan `pip install .` atau wheel sebelum mengirim.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Tambahan Rp tadi layak dirilis sebagai versi 0.2.0. Dimas menaikkan versi di `pyproject.toml`, lalu memeriksa versi yang terpasang di venv-nya.',
      ),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "0.2.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]

        [project.scripts]
        laporan-kopi = "kopi_laporan.cli:main"
        `,
        { filename: 'pyproject.toml' },
      ),
      code(
        'text',
        `
        (.venv) $ python -c "from importlib.metadata import version; print(version('kopi-laporan'))"
        0.1.0
        (.venv) $ python -m pip install -q -e .

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        (.venv) $ python -c "from importlib.metadata import version; print(version('kopi-laporan'))"
        0.2.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        '`importlib.metadata.version` membaca versi dari `dist-info` package yang terpasang, dan hasilnya masih 0.1.0. Editable install hanya menautkan kode, sedangkan metadata ditulis sekali saat pemasangan. Dokumentasi pip menyebutnya terang-terangan. Pemasangan ulang hanya diperlukan bila metadata project berubah, misalnya versi atau script yang harus dibuat. Setelah `pip install -e .` diulang, versinya menjadi 0.2.0. Praktik 5.5 memakai `importlib.metadata.version` untuk opsi `--version`, sehingga langkah ini menentukan apa yang dilihat Bu Rina.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "0.2.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]

        [project.scripts]
        laporan-kopi = "kopi_laporan.cli:mian"
        `,
        { filename: 'pyproject.toml' },
      ),
      code(
        'text',
        `
        (.venv) $ python -m pip install -q -e .

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        (.venv) $ laporan-kopi 18000 15000 22000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kopi-laporan/.venv/bin/laporan-kopi", line 3, in <module>
            from kopi_laporan.cli import mian
        ImportError: cannot import name 'mian' from 'kopi_laporan.cli' (/home/dimas/belajar-python/kopi-laporan/src/kopi_laporan/cli.py)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Nama fungsi tertukar hurufnya menjadi `mian`, dan pip tetap memasang tanpa keluhan. pip tidak memeriksa apakah fungsi itu ada, ia hanya menulis script. Kesalahannya baru muncul saat perintah dijalankan. Traceback-nya menunjuk baris 3 di script `.venv/bin/laporan-kopi`, baris import yang dibaca di bagian 3 tadi, dan `ImportError` menyebut nama yang dicari beserta file modulnya. Perbaiki `pyproject.toml`, lalu pasang ulang.',
      ),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "0.2.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]

        [project.scripts]
        laporan-kopi = "kopi_laporan.cli:main"
        `,
        { filename: 'pyproject.toml' },
      ),
      code(
        'python',
        `
        """Perintah laporan-kopi, kerangka sebelum program laporan dipindahkan ke sini."""
        import argparse
        from collections.abc import Sequence

        from kopi_laporan.rupiah import format_rupiah


        def main(argv: Sequence[str]) -> int:
            parser = argparse.ArgumentParser(description="Jumlahkan penjualan Kopi Pagi.")
            parser.add_argument("harga", type=int, nargs="+", help="harga setiap transaksi")
            args = parser.parse_args(argv)
            print("Total penjualan: Rp", format_rupiah(sum(args.harga)))
            return 0
        `,
        { filename: 'src/kopi_laporan/cli.py' },
      ),
      code(
        'text',
        `
        (.venv) $ python -m pip install -q -e .

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        (.venv) $ laporan-kopi 18000 15000 22000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kopi-laporan/.venv/bin/laporan-kopi", line 6, in <module>
            sys.exit(main())
                     ~~~~^^
        TypeError: main() missing 1 required positional argument: 'argv'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Kali ini parameter `argv` tidak punya nilai bawaan. Script memanggil `main()` tanpa argumen, sesuai spesifikasi Entry points, sehingga Python menolak dengan `TypeError` sebelum satu baris pun di dalam `main` berjalan. Perbaikannya mengembalikan `= None`. Bentuk itu juga yang membuat `main` tetap bisa diuji dengan daftar argumen buatan seperti di Bab 4.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ImportError: cannot import name 'mian'`",
            'Nama fungsi di `[project.scripts]` salah ketik',
            'Perbaiki nilainya, lalu pasang ulang',
          ],
          [
            '`TypeError: main() missing 1 required positional argument`',
            'Fungsi entry point mewajibkan argumen',
            '`argv: Sequence[str] | None = None`',
          ],
          [
            'Versi atau perintah baru tidak muncul',
            'Metadata berubah tanpa pemasangan ulang',
            '`python -m pip install -e .` lagi',
          ],
          [
            'Perubahan kode tidak terasa',
            'Package dipasang biasa, bukan editable',
            'Pasang dengan `-e`, atau build dan pasang ulang',
          ],
          [
            'Terminal tidak menemukan perintah `laporan-kopi`',
            'Venv tempat package dipasang belum aktif',
            '`source .venv/bin/activate`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyalin script di `.venv/bin` ke komputer lain',
            'Perintahnya ada di sana',
            'Shebang-nya menunjuk Python di venv Dimas, yang tidak ada di komputer lain',
          ],
          [
            'Menyunting kode di `site-packages`',
            'File-nya yang sedang dijalankan',
            'Pemasangan berikutnya menimpa suntingan itu tanpa jejak',
          ],
          [
            'Hanya menguji dengan editable install',
            'Programnya berjalan di laptop sendiri',
            'Pengguna memasang dari wheel, dan perilakunya bisa berbeda',
          ],
          [
            'Menulis `main` yang mewajibkan argumen',
            'Uji selalu memberi argumen',
            'Entry point memanggilnya tanpa argumen, dan perintahnya gagal',
          ],
        ],
      ),
      p(
        'Baris pertama dan kedua lahir dari anggapan bahwa yang terpasang adalah milik kita untuk disunting. Isi venv adalah hasil kerja pip, dan cara mengubahnya selalu lewat pip, dengan memasang wheel yang baru. Kode yang disunting tinggal di folder project, dan editable install sudah menyediakan jalan pintas yang sah untuk itu.',
      ),
      callout(
        'tip',
        'Sebelum mengirim, coba di venv kosong',
        'Buat venv baru di luar folder project, pasang wheel-nya, lalu jalankan perintahnya. Venv itu tidak punya `.pth` menuju `src`, sehingga ia menunjukkan persis apa yang akan dialami pengguna. Praktik 5.5 melakukannya untuk cabang Makassar.',
      ),

      references(
        {
          label:
            'Python Packaging User Guide: Writing your pyproject.toml, Creating executable scripts',
          href: 'https://packaging.python.org/en/latest/guides/writing-pyproject-toml/#creating-executable-scripts',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Python Packaging User Guide: Entry points specification, Use for scripts',
          href: 'https://packaging.python.org/en/latest/specifications/entry-points/#use-for-scripts',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Python Packaging User Guide: Recording installed projects',
          href: 'https://packaging.python.org/en/latest/specifications/recording-installed-packages/',
          source: 'Python Packaging Authority',
        },
        {
          label: 'pip: Local project installs',
          href: 'https://pip.pypa.io/en/stable/topics/local-project-installs/',
          source: 'Python Packaging Authority',
        },
        {
          label: 'site — Site-specific configuration hook',
          href: 'https://docs.python.org/3.14/library/site.html',
          source: 'Python Software Foundation',
        },
        {
          label: 'argparse — prog',
          href: 'https://docs.python.org/3.14/library/argparse.html#prog',
          source: 'Python Software Foundation',
        },
      ),
    ],
  ),
  written(
    'dependency-dan-versi',
    'Dependency dan Versi',
    16,
    'Menulis dependency di tabel project dengan environment marker, membuktikan kenapa zoneinfo butuh tzdata di Windows, memisahkan alat pengembang ke dependency group dan memasangnya dengan pip install --group, membaca version specifier termasuk compatible release dan aturan pre-release, membedakan dependency package dari daftar versi terkunci, serta membandingkan versi dengan packaging.version, bukan sebagai teks.',
    [
      p(
        'Laptop kasir di cabang Makassar memakai Windows. Program laporan menghitung jam tersibuk dengan `ZoneInfo("Asia/Jakarta")`, dan dokumentasi `zoneinfo` memberi peringatan yang langsung mengena. Beberapa sistem, terutama Windows, tidak punya database zona waktu IANA, sehingga project yang harus berjalan di banyak sistem dianjurkan mencantumkan dependency ke package tzdata dari PyPI.',
      ),
      p(
        'Di sisi lain, Dimas membutuhkan pytest dan mypy untuk menguji `kopi-laporan`, tetapi Bu Rina tidak. Sub-bab ini menuliskan kedua jenis kebutuhan itu di tempat yang berbeda di `pyproject.toml`, lalu membahas cara menulis syarat versi, cara pip memilih versi, dan kenapa versi tidak boleh dibandingkan sebagai teks.',
      ),

      terms(
        {
          term: 'dependency',
          meaning:
            'Package lain yang dibutuhkan sebuah package agar bisa berjalan. pip memasangnya otomatis bersama package itu.',
        },
        {
          term: 'version specifier',
          meaning:
            'Syarat versi seperti `==9.2.0`, `>=1.6`, atau `~=9.2`, ditulis sesudah nama package. Sub-bab 1.4 Python Menengah sudah memakai bentuk paling sederhananya.',
        },
        {
          term: 'environment marker',
          meaning:
            'Syarat sesudah titik koma di sebuah dependency, seperti `sys_platform == "win32"`, yang menentukan di komputer mana dependency itu dipasang.',
        },
        {
          term: 'dependency group',
          meaning:
            'Daftar package bernama di tabel `[dependency-groups]`, untuk kebutuhan pengembangan seperti pengujian. Spesifikasinya menyebut isinya tidak ikut masuk metadata package.',
        },
        {
          term: 'pre-release',
          meaning:
            'Versi percobaan sebelum rilis resmi, ditandai akhiran seperti `a1`, `b2`, atau `rc1`, misalnya `10.0rc1`.',
        },
        {
          term: 'compatible release',
          meaning:
            'Operator `~=` yang menerima versi lebih baru selama bagian depannya sama, misalnya `~=9.2` menerima 9.5 tetapi menolak 10.0.',
        },
      ),

      h2('1. Kerangka bertambah modul waktu'),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "0.1.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]
        dependencies = [
            "tzdata; sys_platform == 'win32'",
        ]

        [project.scripts]
        laporan-kopi = "kopi_laporan.cli:main"

        [dependency-groups]
        test = ["pytest==9.2.0"]
        dev = [{ include-group = "test" }, "mypy==2.4.1"]
        `,
        { filename: 'kopi-laporan/pyproject.toml' },
      ),
      code(
        'text',
        `
        # kopi-laporan

        Laporan harian Kopi Pagi dari ekspor mesin kasir.
        `,
        { filename: 'kopi-laporan/README.md' },
      ),
      code(
        'python',
        `
        """Laporan harian Kopi Pagi dari ekspor mesin kasir."""
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/__init__.py' },
      ),
      code(
        'python',
        `
        def format_rupiah(nilai: int) -> str:
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/rupiah.py' },
      ),
      code(
        'python',
        `
        """Perintah laporan-kopi, kerangka sebelum program laporan dipindahkan ke sini."""
        import argparse
        from collections.abc import Sequence

        from kopi_laporan.rupiah import format_rupiah


        def main(argv: Sequence[str] | None = None) -> int:
            parser = argparse.ArgumentParser(description="Jumlahkan penjualan Kopi Pagi.")
            parser.add_argument("harga", type=int, nargs="+", help="harga setiap transaksi")
            args = parser.parse_args(argv)
            print("Total penjualan:", format_rupiah(sum(args.harga)))
            return 0
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/cli.py' },
      ),
      code(
        'python',
        `
        import sys

        from kopi_laporan.cli import main

        sys.exit(main())
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/__main__.py' },
      ),
      code(
        'python',
        `
        """Waktu transaksi dalam WIB, zona waktu yang dipakai laporan Kopi Pagi."""
        from datetime import datetime
        from zoneinfo import ZoneInfo

        WIB = ZoneInfo("Asia/Jakarta")


        def ke_wib(teks: str) -> datetime:
            """Ubah waktu ISO dari mesin kasir menjadi waktu WIB."""
            return datetime.fromisoformat(teks).astimezone(WIB)
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/waktu.py' },
      ),
      code(
        'python',
        `
        """Periksa apakah zona waktu laporan bisa dimuat di komputer ini."""
        from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

        try:
            print("Zona waktu siap:", ZoneInfo("Asia/Jakarta"))
        except ZoneInfoNotFoundError as err:
            print("Gagal:", err)
            print("Sebelumnya:", repr(err.__context__))
        `,
        { filename: 'kopi-laporan/cek_zona.py' },
      ),
      p(
        '`waktu.py` berisi `WIB` dan pengubah waktu dari `Transaksi.dari_baris` di program laporan. `pyproject.toml` kini punya dua tambahan, kunci `dependencies` di tabel `[project]` dan tabel `[dependency-groups]` di bagian akhir. Keduanya dibahas berurutan di bawah. `cek_zona.py` adalah script bantu di folder project, di luar `src`, sehingga tidak ikut masuk wheel.',
      ),

      h2('2. Kenapa butuh tzdata'),
      code(
        'text',
        `
        $ cd kopi-laporan
        $ python3 -m venv .venv
        $ source .venv/bin/activate
        (.venv) $ python cek_zona.py
        Zona waktu siap: Asia/Jakarta
        (.venv) $ env PYTHONTZPATH= python cek_zona.py
        Gagal: 'No time zone found with key Asia/Jakarta'
        Sebelumnya: ModuleNotFoundError("No module named 'tzdata'")
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Di Linux milik Dimas, zona waktu langsung tersedia dari sistem. Untuk melihat apa yang terjadi di komputer tanpa data itu, dokumentasi `zoneinfo` menyediakan caranya sendiri. Variabel environment `PYTHONTZPATH` yang dikosongkan membuat Python mengabaikan data sistem dan hanya memakai package tzdata. `env` memasang variabel itu untuk satu perintah saja.',
      ),
      p(
        'Hasilnya `ZoneInfoNotFoundError`, persis yang akan dialami laptop Windows. Baris Sebelumnya membaca `__context__`, exception yang terjadi lebih dulu, seperti di sub-bab 2.2 Python Menengah. Ternyata `zoneinfo` mencoba meng-import package tzdata dan gagal, bukti bahwa tzdata memang tempat cadangan yang dicari `zoneinfo`, sesuai bagian Data sources di dokumentasinya.',
      ),

      h2('3. dependencies dengan environment marker'),
      p(
        'Satu baris di `dependencies` adalah dependency specifier. Isinya nama package, boleh diikuti syarat versi, lalu boleh diikuti titik koma dan environment marker. `"tzdata; sys_platform == \'win32\'"` berarti pasang tzdata, versi berapa pun, hanya bila `sys_platform` bernilai `win32`. Spesifikasi Dependency specifiers memberi contoh yang hampir sama, package yang hanya dibutuhkan di Windows, dan menyebut dependency diabaikan bila marker-nya bernilai salah.',
      ),
      code(
        'text',
        `
        (.venv) $ python -m pip install -q -e .

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        (.venv) $ python -m pip show kopi-laporan
        Name: kopi-laporan
        Version: 0.1.0
        Summary: Laporan harian Kopi Pagi dari ekspor mesin kasir
        Home-page:
        Author: Dimas
        Author-email:
        License:
        Location: /home/dimas/belajar-python/kopi-laporan/.venv/lib/python3.14/site-packages
        Editable project location: /home/dimas/belajar-python/kopi-laporan
        Requires:
        Required-by:
        (.venv) $ python -c "from importlib.metadata import requires; print(requires('kopi-laporan'))"
        ["tzdata; sys_platform == 'win32'"]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'pip memasang `kopi-laporan` tanpa mengunduh tzdata, dan baris Requires di `pip show` kosong. Itu bukan berarti dependency-nya hilang. `importlib.metadata.requires` membaca metadata package yang terpasang, dan dependency itu tercatat lengkap dengan marker-nya. pip memeriksa marker di setiap komputer tempat package dipasang. Di Linux hasilnya salah sehingga tzdata dilewati. Di laptop Windows Bu Rina hasilnya benar, sehingga menurut spesifikasi tadi tzdata ikut diunduh.',
      ),
      p(
        'Tidak ada syarat versi untuk tzdata. Diskusi install_requires vs requirements files di Python Packaging User Guide menyebut dependency sebuah package sebaiknya berisi kebutuhan minimal, ditambah batas bawah atau batas atas yang memang diketahui. Dimas tidak tahu satu pun versi tzdata yang tidak cocok, sehingga tidak ada batas yang ditulis. Mengunci tepat dengan `==` justru disebut diskusi yang sama sebagai praktik yang terlalu membatasi, karena pengguna jadi tidak mendapat pembaruan.',
      ),

      h2('4. Dependency group untuk alat pengembang'),
      p(
        'pytest dan mypy tidak boleh masuk `dependencies`, karena Bu Rina akan ikut mengunduhnya setiap kali memasang `kopi-laporan`. Tempatnya tabel `[dependency-groups]`. Setiap kunci adalah nama grup, isinya daftar dependency specifier, dan `{ include-group = "test" }` memasukkan seluruh isi grup lain. Grup `dev` di sini berisi isi grup `test` ditambah mypy.',
      ),
      code(
        'text',
        `
        (.venv) $ python -m pip install --group test
        Collecting pytest==9.2.0
          Downloading pytest-9.2.0-py3-none-any.whl.metadata (7.9 kB)
        Collecting iniconfig>=2 (from pytest==9.2.0)
          Downloading iniconfig-2.3.1-py3-none-any.whl.metadata (2.8 kB)
        Collecting packaging>=24 (from pytest==9.2.0)
          Using cached packaging-26.3-py3-none-any.whl.metadata (3.5 kB)
        Collecting pluggy<2,>=1.6 (from pytest==9.2.0)
          Using cached pluggy-1.7.0-py3-none-any.whl.metadata (5.0 kB)
        Collecting pygments>=2.15 (from pytest==9.2.0)
          Downloading pygments-2.21.0-py3-none-any.whl.metadata (2.5 kB)
        Downloading pytest-9.2.0-py3-none-any.whl (411 kB)
        Using cached pluggy-1.7.0-py3-none-any.whl (27 kB)
        Downloading iniconfig-2.3.1-py3-none-any.whl (7.6 kB)
        Using cached packaging-26.3-py3-none-any.whl (129 kB)
        Downloading pygments-2.21.0-py3-none-any.whl (1.3 MB)
           ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ 1.3/1.3 MB 1.3 MB/s  0:00:00
        Installing collected packages: pygments, pluggy, packaging, iniconfig, pytest
        Successfully installed iniconfig-2.3.1 packaging-26.3 pluggy-1.7.0 pygments-2.21.0 pytest-9.2.0

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        '`--group test` memasang isi grup `test` dari `pyproject.toml` di folder aktif, fitur yang menurut panduan pengguna pip tersedia sejak pip 25.1. Versinya dikunci tepat, sama seperti alat lain di materi ini. Di sini kunci tepat masuk akal, karena dependency group bukan bagian dari package yang dipasang orang lain. Spesifikasi Dependency Groups menyebut build backend dilarang memasukkannya ke metadata, dan itu terbukti di bagian 3. `requires` hanya mendaftar tzdata, padahal kedua grup sudah ditulis.',
      ),
      table(
        ['Tempat di pyproject.toml', 'Untuk apa', 'Ikut metadata', 'Dipasang dengan'],
        [
          ['`dependencies`', 'Kebutuhan package saat berjalan', 'Ya', 'Otomatis bersama package'],
          [
            '`[project.optional-dependencies]`',
            'Fitur tambahan yang dipilih pengguna, disebut extra',
            'Ya',
            '`pip install "nama[extra]"`',
          ],
          [
            '`[dependency-groups]`',
            'Alat pengembang seperti pytest dan mypy',
            'Tidak',
            '`pip install --group nama`',
          ],
        ],
      ),
      p(
        'Baris tengah tidak dipakai `kopi-laporan`. Panduan Writing your pyproject.toml memakainya untuk fitur yang hanya dibutuhkan sebagian pengguna, misalnya antarmuka grafis yang memerlukan library tambahan.',
      ),

      h2('5. Memeriksa marker'),
      code(
        'text',
        `
        (.venv) $ python -q
        >>> import sys
        >>> sys.platform
        'linux'
        >>> from packaging.markers import Marker
        >>> windows = Marker("sys_platform == 'win32'")
        >>> windows.evaluate()
        False
        >>> windows.evaluate({"sys_platform": "win32"})
        True
        >>> quit()
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Library packaging ikut terpasang sebagai dependency pytest, terlihat di keluaran bagian 4, dan ia bisa menilai marker yang sama dengan yang dinilai pip. `evaluate()` tanpa argumen memakai keadaan komputer ini, sehingga hasilnya salah di Linux. Dengan dict yang mengganti `sys_platform`, hasilnya benar. Cara ini berguna untuk memastikan marker yang ditulis memang benar sebelum package dikirim ke komputer lain.',
      ),

      h2('6. Membaca version specifier'),
      table(
        ['Operator', 'Contoh', 'Artinya'],
        [
          ['`==`', '`==9.2.0`', 'Tepat versi itu'],
          ['`==` dengan bintang', '`==9.2.*`', 'Semua versi yang diawali 9.2'],
          ['`!=`', '`!=1.0.1`', 'Semua kecuali versi itu'],
          ['`>=`, `<=`, `>`, `<`', '`>=1.6`', 'Perbandingan biasa'],
          ['`~=`', '`~=9.2`', 'Sama dengan `>=9.2` dan `==9.*`'],
          ['Koma', '`>=1.6,<2`', 'Semua syarat harus terpenuhi'],
        ],
      ),
      p(
        'Spesifikasi Version specifiers menyebut `~=` sebagai compatible release, versi yang diharapkan tetap cocok dengan versi yang disebut. Bagian terakhir dari versi yang disebut boleh naik, bagian sebelumnya tidak. Spesifikasi yang sama mendorong pola major.minor.micro dari semantic versioning, sehingga `~=9.2` berarti versi 9 mana pun, asal tidak lebih tua dari 9.2.',
      ),
      table(
        ['', 'dependencies sebuah package', 'Daftar versi terkunci'],
        [
          [
            'Contoh',
            '`"tzdata; sys_platform == \'win32\'"`',
            '`requirements.txt` hasil `pip freeze`, atau dependency group',
          ],
          [
            'Isinya',
            'Kebutuhan minimal dan batas yang diketahui',
            'Semua package dengan versi tepat',
          ],
          [
            'Tujuannya',
            'Package bisa dipasang bersama package lain',
            'Lingkungan yang sama persis bisa dibuat ulang',
          ],
        ],
      ),
      p(
        'Tabel kedua adalah inti diskusi install_requires vs requirements files tadi. Package yang dipasang bersama package lain butuh rentang yang longgar, supaya pip bisa menemukan versi yang cocok untuk semuanya. Daftar terkunci seperti `requirements.txt` dari sub-bab 1.4 Python Menengah dipakai untuk membuat ulang satu lingkungan tertentu, misalnya laptop kasir yang harus sama dengan laptop uji.',
      ),

      h2('Coba sendiri'),
      p('Tebak hasil keempat baris berikut. Dua baris terakhir menguji aturan pre-release.'),
      code(
        'text',
        `
        (.venv) $ python -q
        >>> from packaging.specifiers import SpecifierSet
        >>> kompatibel = SpecifierSet("~=9.2")
        >>> kompatibel.contains("9.5.1")
        True
        >>> kompatibel.contains("10.0")
        False
        >>> list(SpecifierSet(">=9").filter(["9.2.0", "10.0rc1"]))
        ['9.2.0']
        >>> list(SpecifierSet(">=9").filter(["10.0rc1"]))
        ['10.0rc1']
        >>> quit()
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '9.5.1 diterima `~=9.2` karena masih 9, dan 10.0 ditolak. Dua baris terakhir menjalankan aturan Handling of pre-releases di spesifikasi. Pre-release dikecualikan secara bawaan, kecuali bila ia satu-satunya versi yang memenuhi syarat. `filter` memilih dari beberapa kandidat seperti pip memilih dari versi yang ada di PyPI. Saat ada 9.2.0, `10.0rc1` dilewati, dan saat hanya ada `10.0rc1`, ia diterima.',
      ),

      h2('Rangkuman'),
      ul(
        'Dependency yang dibutuhkan package saat berjalan ditulis di `dependencies`, dengan batas versi hanya bila memang diketahui.',
        'Environment marker seperti `sys_platform == "win32"` membuat dependency hanya dipasang di komputer yang memenuhi syarat.',
        'Alat pengembang masuk `[dependency-groups]`, dipasang dengan `pip install --group`, dan tidak ikut metadata package.',
        '`~=9.2` berarti `>=9.2` dan `==9.*`, dan pre-release hanya dipilih bila tidak ada versi lain yang memenuhi syarat.',
        'Versi dibandingkan dengan `packaging.version.Version`, tidak pernah sebagai teks.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebelum setiap rilis, Dimas menjalankan script kecil yang memastikan versi di `pyproject.toml` sudah dinaikkan. Rilis terakhir adalah 0.9.0, dan versi berikutnya ia tulis 0.10.0.',
      ),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "0.10.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]
        dependencies = [
            "tzdata; sys_platform == 'win32'",
        ]

        [project.scripts]
        laporan-kopi = "kopi_laporan.cli:main"

        [dependency-groups]
        test = ["pytest==9.2.0"]
        dev = [{ include-group = "test" }, "mypy==2.4.1"]
        `,
        { filename: 'pyproject.toml' },
      ),
      code(
        'python',
        `
        """Pastikan versi di pyproject.toml lebih baru dari rilis terakhir sebelum build."""
        import tomllib

        RILIS_TERAKHIR = "0.9.0"

        with open("pyproject.toml", "rb") as f:
            versi = tomllib.load(f)["project"]["version"]

        if versi > RILIS_TERAKHIR:
            print(f"Siap dirilis, {versi} lebih baru dari {RILIS_TERAKHIR}")
        else:
            print(f"Naikkan dulu versinya, {versi} tidak lebih baru dari {RILIS_TERAKHIR}")
        `,
        { filename: 'cek_rilis.py' },
      ),
      code(
        'text',
        `
        (.venv) $ python cek_rilis.py
        Naikkan dulu versinya, 0.10.0 tidak lebih baru dari 0.9.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p('Script itu menolak versi yang jelas lebih baru. Sebabnya terlihat di REPL.'),
      code(
        'text',
        `
        (.venv) $ python -q
        >>> "0.10.0" > "0.9.0"
        False
        >>> from packaging.version import Version
        >>> Version("0.10.0") > Version("0.9.0")
        True
        >>> Version("0.10.0").release
        (0, 10, 0)
        >>> quit()
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Teks dibandingkan huruf demi huruf dari kiri. Huruf pertama dan kedua sama, lalu huruf ketiga `1` lebih kecil dari `9`, sehingga `"0.10.0"` dianggap lebih kecil, tanpa pernah melihat bahwa 10 lebih besar dari 9. `Version` mengurai teks itu menjadi bagian-bagiannya, terlihat dari `release` yang berisi tuple `(0, 10, 0)`, lalu membandingkannya sebagai angka.',
      ),
      code(
        'python',
        `
        """Pastikan versi di pyproject.toml lebih baru dari rilis terakhir sebelum build."""
        import tomllib

        from packaging.version import Version

        RILIS_TERAKHIR = "0.9.0"

        with open("pyproject.toml", "rb") as f:
            versi = tomllib.load(f)["project"]["version"]

        if Version(versi) > Version(RILIS_TERAKHIR):
            print(f"Siap dirilis, {versi} lebih baru dari {RILIS_TERAKHIR}")
        else:
            print(f"Naikkan dulu versinya, {versi} tidak lebih baru dari {RILIS_TERAKHIR}")
        `,
        { filename: 'cek_rilis.py' },
      ),
      code(
        'text',
        `
        (.venv) $ python cek_rilis.py
        Siap dirilis, 0.10.0 lebih baru dari 0.9.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'packaging tersedia di venv ini hanya karena pytest membutuhkannya. Script rilis memakainya sendiri, sehingga ia harus dicantumkan, bukan dititipkan pada dependency milik package lain. Karena script ini alat pengembang, tempatnya di dependency group, misalnya ditambahkan ke grup `dev`. Bila suatu hari pytest tidak lagi membutuhkan packaging, script rilis tidak ikut rusak diam-diam.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        (.venv) $ python -m pip install --group tes

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        ERROR: [dependency-groups] resolution failed for 'tes' from 'pyproject.toml': Dependency group 'tes' not found
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Nama grup salah ketik. pip membaca `pyproject.toml` di folder aktif, tidak menemukan grup `tes`, lalu menyebut nama yang dicarinya beserta file-nya. Periksa nama grup di tabel `[dependency-groups]`.',
      ),
      p(
        'Error berikutnya muncul saat Dimas memasang `requirements-lama.txt`, daftar terkunci yang dulu dibuat di laptop cabang lain.',
      ),
      code(
        'text',
        `
        pluggy==1.5.0
        pytest==9.2.0
        `,
        { filename: 'requirements-lama.txt' },
      ),
      code(
        'text',
        `
        (.venv) $ python -m pip install -r requirements-lama.txt
        Collecting pluggy==1.5.0 (from -r requirements-lama.txt (line 1))
          Downloading pluggy-1.5.0-py3-none-any.whl.metadata (4.8 kB)
        Requirement already satisfied: pytest==9.2.0 in ./.venv/lib/python3.14/site-packages (from -r requirements-lama.txt (line 2)) (9.2.0)
        Requirement already satisfied: iniconfig>=2 in ./.venv/lib/python3.14/site-packages (from pytest==9.2.0->-r requirements-lama.txt (line 2)) (2.3.1)
        Requirement already satisfied: packaging>=24 in ./.venv/lib/python3.14/site-packages (from pytest==9.2.0->-r requirements-lama.txt (line 2)) (26.3)
        INFO: pip is looking at multiple versions of pytest to determine which version is compatible with other requirements. This could take a while.
        ERROR: Cannot install pluggy==1.5.0 and pytest==9.2.0 because these package versions have conflicting dependencies.

        The conflict is caused by:
            The user requested pluggy==1.5.0
            pytest 9.2.0 depends on pluggy<2 and >=1.6

        Additionally, some packages in these conflicts have no matching distributions available for your environment:
            pluggy

        To fix this you could try to:
        1. loosen the range of package versions you've specified
        2. remove package versions to allow pip to attempt to solve the dependency conflict


        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        ERROR: ResolutionImpossible: for help visit https://pip.pypa.io/en/latest/topics/dependency-resolution/#dealing-with-dependency-conflicts
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Ini ResolutionImpossible, saat pip tidak menemukan satu kombinasi versi pun yang memenuhi semua syarat. Bagian The conflict is caused by menjelaskannya dalam dua baris. Daftar itu meminta pluggy tepat 1.5.0, sedangkan pytest 9.2.0 membutuhkan pluggy di rentang `>=1.6` dan `<2`. Keduanya tidak mungkin dipenuhi bersama. Daftar terkunci itu dibuat dengan pytest versi lama, lalu baris pytest-nya diganti tanpa membuat ulang seluruh daftar. Perbaikannya membuat ulang daftar dengan `pip freeze` dari venv yang sudah berjalan benar, atau melonggarkan versi pluggy seperti saran pip.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ZoneInfoNotFoundError: 'No time zone found with key Asia/Jakarta'`",
            'Komputer tanpa data zona waktu dan tanpa tzdata',
            'Cantumkan tzdata di `dependencies`',
          ],
          [
            '`Dependency group ... not found`',
            'Nama grup salah ketik',
            'Samakan dengan kunci di `[dependency-groups]`',
          ],
          [
            '`ResolutionImpossible`',
            'Dua syarat versi saling bertentangan',
            'Baca bagian The conflict is caused by, lalu longgarkan atau buat ulang daftarnya',
          ],
          [
            'Dependency tidak terpasang di Linux',
            'Marker-nya bernilai salah di komputer ini',
            'Tidak perlu diperbaiki bila memang disengaja, periksa dengan `Marker.evaluate`',
          ],
          [
            'Versi baru dianggap lebih lama',
            'Versi dibandingkan sebagai teks',
            '`Version(a) > Version(b)`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengunci setiap dependency package dengan `==`',
            'Hasilnya pasti sama di semua komputer',
            'Package lain yang butuh versi berbeda tidak bisa dipasang bersama',
          ],
          [
            'Menaruh pytest di `dependencies`',
            'Semua yang dibutuhkan project ada di satu tempat',
            'Setiap pengguna ikut mengunduh alat uji yang tidak pernah dipakainya',
          ],
          [
            'Memakai library yang kebetulan terpasang tanpa mencantumkannya',
            'Import-nya berhasil di venv sendiri',
            'Di venv yang bersih, `ModuleNotFoundError` muncul',
          ],
          [
            'Membandingkan versi dengan `<` atau `>` pada teks',
            'Terlihat seperti angka',
            '0.10.0 dianggap lebih kecil dari 0.9.0',
          ],
        ],
      ),
      p(
        'Baris pertama dan kedua adalah dua arah kesalahan yang sama, salah memilih tempat. Kebutuhan package saat berjalan masuk `dependencies` dengan rentang yang longgar, alat pengembang masuk dependency group, dan versi tepat untuk membuat ulang satu lingkungan masuk daftar terkunci. Setiap tempat punya pembacanya sendiri.',
      ),
      callout(
        'warning',
        'Uji di venv yang bersih',
        'Baris ketiga tabel hanya ketahuan di venv yang tidak punya apa-apa selain package-mu dan dependency yang ia cantumkan. Venv pengembangan selalu penuh alat lain, sehingga ia menyembunyikan dependency yang lupa ditulis. Praktik 5.5 memasang wheel ke venv baru untuk alasan ini.',
      ),

      references(
        {
          label: 'zoneinfo — Data sources',
          href: 'https://docs.python.org/3.14/library/zoneinfo.html#data-sources',
          source: 'Python Software Foundation',
        },
        {
          label: 'Python Packaging User Guide: Dependency specifiers, Environment Markers',
          href: 'https://packaging.python.org/en/latest/specifications/dependency-specifiers/#environment-markers',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Python Packaging User Guide: Version specifiers, Compatible release',
          href: 'https://packaging.python.org/en/latest/specifications/version-specifiers/#compatible-release',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Python Packaging User Guide: Version specifiers, Handling of pre-releases',
          href: 'https://packaging.python.org/en/latest/specifications/version-specifiers/#handling-of-pre-releases',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Python Packaging User Guide: Dependency Groups',
          href: 'https://packaging.python.org/en/latest/specifications/dependency-groups/',
          source: 'Python Packaging Authority',
        },
        {
          label: 'Python Packaging User Guide: install_requires vs requirements files',
          href: 'https://packaging.python.org/en/latest/discussions/install-requires-vs-requirements/',
          source: 'Python Packaging Authority',
        },
        {
          label: 'pip User Guide: Dependency Groups',
          href: 'https://pip.pypa.io/en/stable/user_guide/#dependency-groups',
          source: 'Python Packaging Authority',
        },
      ),
    ],
  ),
  written(
    'praktik-package-laporan',
    'Praktik: Package Program Laporan',
    20,
    'Menjadikan program laporan bertipe dan teruji dari 4.5 sebagai package kopi-laporan 1.0.0, dengan src layout, folder tests, entry point laporan-kopi, opsi --version dari importlib.metadata, data yang dibaca dari folder aktif, perbaikan bug kolom hilang yang membuat xfail strict berubah menjadi XPASS, lalu membangun wheel dan memasangnya di venv bersih cabang Makassar.',
    [
      p(
        'Semua bagian Bab 5 sudah dicoba satu per satu pada kerangka kecil. Kini giliran program yang sesungguhnya. Program laporan dari praktik 4.5 sudah bertipe, punya delapan belas uji, dan masih menyimpan satu janji, bug kolom hilang yang ditandai `xfail` strict dengan alasan diperbaiki saat program dijadikan package.',
      ),
      p(
        'Praktik ini menutup Bab 5 dengan memindahkan program itu ke package `kopi-laporan` versi 1.0.0, memperbaiki bug tadi, lalu mengirimnya ke cabang Makassar dalam bentuk satu file wheel. Ujian terakhirnya bukan di laptop Dimas, melainkan di venv kosong yang meniru laptop Bu Rina.',
      ),

      terms(
        {
          term: '`Path.cwd()`',
          meaning:
            'Folder aktif, tempat perintah dijalankan. Package yang terpasang membaca data pengguna dari sini, bukan dari folder tempat kodenya berada.',
        },
        {
          term: '`monkeypatch.chdir`',
          meaning:
            'Fixture pytest untuk mengganti folder aktif selama satu uji. Dokumentasi pytest menyebut perubahan itu dibatalkan setelah ujinya selesai.',
        },
        {
          term: '`action="version"`',
          meaning:
            'Jenis argumen argparse yang mencetak versi program lalu berhenti, dipakai untuk opsi `--version`.',
        },
        {
          term: 'venv bersih',
          meaning:
            'Venv baru yang hanya berisi package yang diuji dan dependency yang ia cantumkan, tanpa alat pengembang apa pun.',
        },
      ),

      h2('1. Rancangan package'),
      code(
        'text',
        `
        kopi-laporan/
        ├── pyproject.toml
        ├── README.md
        ├── src/
        │   └── kopi_laporan/
        │       ├── __init__.py
        │       ├── __main__.py
        │       └── laporan.py
        └── tests/
            ├── conftest.py
            ├── test_kolom.py
            ├── test_laporan.py
            └── test_main.py
        `,
      ),
      table(
        ['File', 'Asalnya', 'Yang berubah'],
        [
          ['`laporan.py`', 'Praktik 4.5', 'Folder data, perbaikan kolom hilang, opsi `--version`'],
          ['`__main__.py`', 'Sub-bab 5.3', 'Memanggil `main` dari `laporan.py`'],
          [
            '`conftest.py`',
            'Praktik 4.5',
            'Import dari package, folder aktif lewat `monkeypatch.chdir`',
          ],
          ['`test_laporan.py`', 'Praktik 4.5', 'Hanya baris import'],
          ['`test_main.py`', 'Praktik 4.5', 'Import dari package, ditambah uji `--version`'],
          ['`test_kolom.py`', 'Praktik 4.5', 'Masih bertanda `xfail` strict, dilepas di bagian 6'],
        ],
      ),
      p(
        'Uji berada di folder `tests`, di luar `src`. Dokumentasi Good Integration Practices milik pytest menyebut susunan ini membuat uji berjalan terhadap package yang terpasang, baik pemasangan biasa maupun editable install.',
      ),

      h2('2. pyproject.toml versi 1.0.0'),
      code(
        'toml',
        `
        [build-system]
        requires = ["hatchling==1.33.0"]
        build-backend = "hatchling.build"

        [project]
        name = "kopi-laporan"
        version = "1.0.0"
        description = "Laporan harian Kopi Pagi dari ekspor mesin kasir"
        readme = "README.md"
        requires-python = ">=3.14"
        authors = [{ name = "Dimas" }]
        dependencies = [
            "tzdata; sys_platform == 'win32'",
        ]

        [project.scripts]
        laporan-kopi = "kopi_laporan.laporan:main"

        [dependency-groups]
        test = ["pytest==9.2.0"]
        dev = [{ include-group = "test" }, "mypy==2.4.1", "build==1.6.1"]
        `,
        { filename: 'kopi-laporan/pyproject.toml' },
      ),
      code(
        'text',
        `
        # kopi-laporan

        Laporan harian Kopi Pagi dari ekspor mesin kasir.

        Jalankan dari folder yang berisi folder \`data\`:

            laporan-kopi 2026-11-21

        Hasilnya ditulis ke folder \`laporan\`.
        `,
        { filename: 'kopi-laporan/README.md' },
      ),
      p(
        'Semua bagiannya sudah dibahas di sub-bab 5.1 sampai 5.4. Versinya 1.0.0, tanda bahwa inilah rilis pertama yang dipakai cabang. Entry point kini menunjuk `kopi_laporan.laporan:main`. Grup `dev` mendapat build, karena membangun wheel adalah pekerjaan pengembang, sehingga satu perintah memasang semua alat Dimas sekaligus. `README.md` menjelaskan cara memakai perintahnya, dan isinya ikut masuk METADATA seperti di sub-bab 5.2.',
      ),

      h2('3. Program di dalam package'),
      code(
        'python',
        `
        """Laporan harian Kopi Pagi dari ekspor mesin kasir."""
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/__init__.py' },
      ),
      code(
        'python',
        `
        import sys

        from kopi_laporan.laporan import main

        sys.exit(main())
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/__main__.py' },
      ),
      code(
        'python',
        `
        """Laporan harian Kopi Pagi dari ekspor mesin kasir, sebagai perintah command line."""

        import argparse
        import csv
        import json
        import logging
        import re
        from collections import Counter
        from collections.abc import Mapping, Sequence
        from dataclasses import dataclass
        from datetime import date, datetime
        from importlib.metadata import version
        from pathlib import Path
        from typing import Literal, TypedDict
        from zoneinfo import ZoneInfo

        WIB = ZoneInfo("Asia/Jakarta")
        HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
        POLA_KODE = re.compile(r"[A-Z]{2}-\\d{2}")
        KOLOM = {"id", "waktu", "kode", "jumlah"}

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
                jumlah = int(baris["jumlah"])
                if jumlah <= 0:
                    raise ValueError(f"jumlah {jumlah} harus lebih dari 0")
                return cls(
                    id=baris["id"],
                    waktu=datetime.fromisoformat(baris["waktu"]).astimezone(WIB),
                    kode=baris["kode"],
                    jumlah=jumlah,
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
                hilang = KOLOM - set(pembaca.fieldnames or [])
                if hilang:
                    raise ValueError(f"kolom {', '.join(sorted(hilang))} tidak ada di {path.name}")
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
            parser.add_argument(
                "--version", action="version", version=f"%(prog)s {version('kopi-laporan')}"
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
            folder = Path.cwd()
            folder_data = folder / "data"
            nama = pilihan.tanggal.isoformat()
            try:
                menu = baca_menu(folder_data / "menu.json")
                transaksi = baca_transaksi(folder_data / f"transaksi-{nama}.csv", menu)
            except FileNotFoundError as err:
                logger.error("File tidak ditemukan, %s", Path(err.filename).name)
                return 1
            except ValueError as err:
                logger.error("Data tidak bisa dibaca, %s", err)
                return 1
            if not transaksi:
                logger.error("Tidak ada transaksi sah untuk %s", nama)
                return 1
            ringkasan = ringkas(transaksi, menu)
            folder_laporan = folder / "laporan"
            folder_laporan.mkdir(exist_ok=True)
            if pilihan.format in ("teks", "semua"):
                path = folder_laporan / f"{nama}.txt"
                teks = teks_laporan(pilihan.tanggal, ringkasan, menu, pilihan.top)
                path.write_text(teks, encoding="utf-8")
                print("Ditulis:", path.relative_to(folder))
            if pilihan.format in ("json", "semua"):
                path = folder_laporan / f"{nama}.json"
                data = data_json(pilihan.tanggal, ringkasan)
                teks = json.dumps(data, indent=2, ensure_ascii=False)
                path.write_text(teks + "\\n", encoding="utf-8")
                print("Ditulis:", path.relative_to(folder))
            return 0
        `,
        { filename: 'kopi-laporan/src/kopi_laporan/laporan.py' },
      ),
      p(
        'Program ini sama dengan praktik 4.5 kecuali tiga perubahan. Pertama, konstanta `FOLDER` dihapus. `main` kini memakai `Path.cwd()`, folder tempat perintah dijalankan, untuk membaca `data` dan menulis `laporan`. Alasannya dibuktikan di Studi kasus. Singkatnya, kode package tinggal di `site-packages`, sedangkan data milik pengguna.',
      ),
      p(
        'Kedua, `baca_transaksi` memeriksa judul kolom sebelum membaca baris pertama. `fieldnames` milik `DictReader` berisi judul kolom dari baris pertama file, dan `or []` menjaga file yang benar-benar kosong, saat `fieldnames` bernilai `None`. Kolom yang hilang dicari dengan selisih set, lalu dilaporkan sebagai `ValueError`. `main` menangkapnya dan berhenti dengan status 1. Pesannya ditulis Data tidak bisa dibaca, bukan Ekspor tidak bisa dibaca, karena `json.JSONDecodeError` dari `menu.json` yang rusak juga turunan `ValueError` menurut dokumentasi modul `json`, sehingga ikut tertangkap di sini.',
      ),
      p(
        'Ketiga, opsi `--version`. `action="version"` di dokumentasi argparse mencetak teks versi lalu menghentikan program, dan `%(prog)s` diganti nama program. Versinya dibaca dengan `importlib.metadata.version` dari metadata package yang terpasang, sehingga angka di `pyproject.toml` menjadi satu-satunya tempat versi ditulis. Blok `if __name__ == "__main__"` di akhir program lama ikut dihapus, karena kini program dijalankan lewat entry point atau `__main__.py`, dan `import sys` yang tidak lagi terpakai ikut hilang.',
      ),

      h2('4. Uji yang pindah ke folder tests'),
      code(
        'python',
        `
        import json
        from dataclasses import asdict
        from pathlib import Path

        import pytest

        from kopi_laporan.laporan import Menu

        MENU = [
            Menu("KP-01", "Kopi susu", 18000),
            Menu("MK-05", "Roti bakar, keju", 15000),
            Menu("KP-03", "Latte", 22000),
        ]
        EKSPOR = """id,waktu,kode,jumlah
        T001,2026-11-21T00:05:00+00:00,KP-01,2
        T002,2026-11-21T00:12:00+00:00,MK-05,1
        T003,2026-11-21T00:40:00+00:00,KP-03,1
        T003,2026-11-21T00:40:00+00:00,KP-03,1
        T004,2026-11-21T01:15:00+00:00,KP-09,1
        T005,2026-11-21T01:20:00+00:00,KP-01,0
        """


        @pytest.fixture
        def menu() -> dict[str, Menu]:
            return {m.kode: m for m in MENU}


        @pytest.fixture
        def folder_kerja(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Path:
            """Folder kerja sementara berisi data, menjadi folder aktif selama uji."""
            data = tmp_path / "data"
            data.mkdir()
            (data / "menu.json").write_text(json.dumps([asdict(m) for m in MENU]), encoding="utf-8")
            (data / "transaksi-2026-11-21.csv").write_text(EKSPOR, encoding="utf-8")
            monkeypatch.chdir(tmp_path)
            return tmp_path
        `,
        { filename: 'kopi-laporan/tests/conftest.py' },
      ),
      p(
        'Fixture `folder_kerja` dulu mengganti `laporan.FOLDER` dengan `monkeypatch.setattr`. Konstanta itu sudah tidak ada, sehingga fixture-nya kini memakai `monkeypatch.chdir(tmp_path)`, mengganti folder aktif selama satu uji. `Path.cwd()` di dalam `main` lalu menunjuk folder sementara itu, dan pytest mengembalikan folder aktif setelah ujinya selesai. Import-nya berubah menjadi `kopi_laporan.laporan`, nama modul di dalam package.',
      ),
      code(
        'python',
        `
        from collections import Counter
        from datetime import date, datetime

        import pytest

        from kopi_laporan.laporan import WIB, Menu, Ringkasan, Transaksi, data_json, format_rupiah, ringkas, teks_laporan

        WAKTU = "2026-11-21T00:05:00+00:00"


        def baris(**ubah: str) -> dict[str, str]:
            return {"id": "T1", "waktu": WAKTU, "kode": "KP-01", "jumlah": "2"} | ubah


        def test_baris_sah_menjadi_transaksi() -> None:
            t = Transaksi.dari_baris(baris())
            assert t.waktu == datetime(2026, 11, 21, 7, 5, tzinfo=WIB)
            assert (t.kode, t.jumlah) == ("KP-01", 2)


        @pytest.mark.parametrize(
            "ubah, pesan",
            [
                pytest.param({"kode": "kp-01"}, "tidak berbentuk XX-00", id="kode-kecil"),
                pytest.param({"jumlah": "dua"}, "invalid literal", id="jumlah-teks"),
                pytest.param({"jumlah": "0"}, "harus lebih dari 0", id="jumlah-nol"),
                pytest.param({"jumlah": "-1"}, "harus lebih dari 0", id="jumlah-minus"),
                pytest.param({"waktu": "21-11-2026"}, "Invalid isoformat", id="waktu-salah"),
            ],
        )
        def test_baris_rusak_ditolak(ubah: dict[str, str], pesan: str) -> None:
            with pytest.raises(ValueError, match=pesan):
                Transaksi.dari_baris(baris(**ubah))


        @pytest.fixture
        def ringkasan(menu: dict[str, Menu]) -> Ringkasan:
            transaksi = [
                Transaksi.dari_baris(baris(id="T1")),
                Transaksi.dari_baris(baris(id="T2", kode="MK-05", jumlah="1")),
            ]
            return ringkas(transaksi, menu)


        def test_ringkas(ringkasan: Ringkasan) -> None:
            assert ringkasan["total"] == 51000
            assert ringkasan["porsi"] == Counter({"KP-01": 2, "MK-05": 1})
            assert (ringkasan["jam"], ringkasan["banyak"]) == (7, 2)


        def test_teks_laporan(ringkasan: Ringkasan, menu: dict[str, Menu]) -> None:
            teks = teks_laporan(date(2026, 11, 21), ringkasan, menu, top=1)
            assert teks.splitlines()[:3] == [
                "Laporan Kopi Pagi, Sabtu 2026-11-21",
                "Transaksi sah   : 2",
                "Total penjualan : 51.000",
            ]
            assert "1 menu terlaris:" in teks


        def test_data_json(ringkasan: Ringkasan) -> None:
            assert data_json(date(2026, 11, 21), ringkasan) == {
                "tanggal": "2026-11-21",
                "transaksi": 2,
                "total": 51000,
                "porsi": {"KP-01": 2, "MK-05": 1},
                "jam_tersibuk": 7,
            }


        @pytest.mark.parametrize("nilai, teks", [(0, "0"), (999, "999"), (1_250_000, "1.250.000")])
        def test_format_rupiah(nilai: int, teks: str) -> None:
            assert format_rupiah(nilai) == teks
        `,
        { filename: 'kopi-laporan/tests/test_laporan.py' },
      ),
      code(
        'python',
        `
        import json
        from importlib.metadata import version
        from pathlib import Path

        import pytest

        from kopi_laporan.laporan import main


        def test_laporan_json_ditulis(folder_kerja: Path, capsys: pytest.CaptureFixture[str]) -> None:
            assert main(["2026-11-21", "--format", "json"]) == 0
            path = folder_kerja / "laporan" / "2026-11-21.json"
            assert json.loads(path.read_text(encoding="utf-8"))["total"] == 73000
            assert capsys.readouterr().out == "Ditulis: laporan/2026-11-21.json\\n"


        def test_baris_rusak_diperingatkan(folder_kerja: Path, caplog: pytest.LogCaptureFixture) -> None:
            assert main(["2026-11-21", "--format", "teks"]) == 0
            assert caplog.messages == [
                "Baris 5 dilewati, id T003 ganda",
                "Baris 6 dilewati, kode KP-09 asing",
                "Baris 7 dilewati, jumlah 0 harus lebih dari 0",
            ]


        def test_tanggal_tanpa_ekspor(folder_kerja: Path, caplog: pytest.LogCaptureFixture) -> None:
            assert main(["2026-11-22"]) == 1
            assert caplog.messages == ["File tidak ditemukan, transaksi-2026-11-22.csv"]


        def test_top_bukan_angka(capsys: pytest.CaptureFixture[str]) -> None:
            with pytest.raises(SystemExit) as info:
                main(["2026-11-21", "--top", "tiga"])
            assert info.value.code == 2
            assert "invalid int value: 'tiga'" in capsys.readouterr().err


        def test_versi(capsys: pytest.CaptureFixture[str]) -> None:
            with pytest.raises(SystemExit) as info:
                main(["--version"])
            assert info.value.code == 0
            assert capsys.readouterr().out.endswith(f" {version('kopi-laporan')}\\n")
        `,
        { filename: 'kopi-laporan/tests/test_main.py' },
      ),
      p(
        '`test_laporan.py` hanya berganti baris import. `test_main.py` mendapat satu uji baru untuk `--version`. argparse menghentikan program dengan `SystemExit` berstatus 0, dan keluarannya harus diakhiri versi yang tercatat di metadata. Membandingkan dengan `importlib.metadata.version` membuat uji ini tidak perlu diubah setiap kali versi naik.',
      ),
      code(
        'python',
        `
        from pathlib import Path

        import pytest

        from kopi_laporan.laporan import main


        @pytest.mark.xfail(
            raises=KeyError,
            strict=True,
            reason="kolom yang hilang belum ditangani, diperbaiki saat program dijadikan package",
        )
        def test_kolom_hilang_dilaporkan(folder_kerja: Path) -> None:
            ekspor = folder_kerja / "data" / "transaksi-2026-11-21.csv"
            ekspor.write_text("id,waktu,kode,qty\\nT001,2026-11-21T00:05:00+00:00,KP-01,2\\n", encoding="utf-8")
            assert main(["2026-11-21"]) == 1
        `,
        { filename: 'kopi-laporan/tests/test_kolom.py' },
      ),

      h2('5. Memasang untuk pengembangan'),
      code(
        'text',
        `
        $ cd kopi-laporan
        $ python3 -m venv .venv
        $ source .venv/bin/activate
        (.venv) $ python -m pip install -q -e . --group dev

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Satu perintah memasang tiga hal ke venv project. `-e .` memasang `kopi-laporan` dalam mode editable, dan `--group dev` memasang pytest, mypy, dan build dari dependency group. `-q` menyembunyikan keluaran unduhannya, yang sudah dibaca baris demi baris di sub-bab 5.4.',
      ),

      h2('6. Janji praktik 4.5 ditepati'),
      code(
        'text',
        `
        (.venv) $ pytest -q
        F.................                                                       [100%]
        =================================== FAILURES ===================================
        _________________________ test_kolom_hilang_dilaporkan _________________________
        [XPASS(strict)] kolom yang hilang belum ditangani, diperbaiki saat program dijadikan package
        ------------------------------ Captured log call -------------------------------
        ERROR    kopi_laporan.laporan:laporan.py:219 Data tidak bisa dibaca, kolom jumlah tidak ada di transaksi-2026-11-21.csv
        =========================== short test summary info ============================
        FAILED tests/test_kolom.py::test_kolom_hilang_dilaporkan - [XPASS(strict)] kolom yang hilang belum ditangani, diperbaiki saat program ...
        1 failed, 17 passed in 0.06s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu uji gagal, dan memang itulah yang diharapkan. Uji kolom hilang kini lulus karena bug-nya sudah diperbaiki, tetapi penanda `xfail` strict masih terpasang. pytest melaporkannya sebagai XPASS(strict), lulus padahal diharapkan gagal, lengkap dengan alasan yang ditulis Dimas di praktik 4.5. Bagian Captured log call memperlihatkan pesan baru dari `main`. Penanda itu bekerja persis seperti yang dijanjikan, mengingatkan bahwa ia harus dilepas setelah bug-nya diperbaiki.',
      ),
      code(
        'python',
        `
        from pathlib import Path

        import pytest

        from kopi_laporan.laporan import main


        def test_kolom_hilang_dilaporkan(folder_kerja: Path, caplog: pytest.LogCaptureFixture) -> None:
            ekspor = folder_kerja / "data" / "transaksi-2026-11-21.csv"
            ekspor.write_text("id,waktu,kode,qty\\nT001,2026-11-21T00:05:00+00:00,KP-01,2\\n", encoding="utf-8")
            assert main(["2026-11-21"]) == 1
            assert caplog.messages == ["Data tidak bisa dibaca, kolom jumlah tidak ada di transaksi-2026-11-21.csv"]
        `,
        { filename: 'tests/test_kolom.py' },
      ),
      code(
        'text',
        `
        (.venv) $ pytest -q
        ..................                                                       [100%]
        18 passed in 0.05s
        (.venv) $ mypy --strict src tests
        Success: no issues found in 7 source files
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Penandanya dilepas, dan uji itu kini memeriksa lebih banyak dari sebelumnya, yaitu status 1 dan pesan lengkapnya lewat `caplog`. Kedelapan belas uji lulus. mypy memeriksa folder `src` dan `tests` sekaligus dalam mode `--strict`, tujuh file tanpa satu masalah pun.',
      ),
      p(
        'Dokumentasi pytest yang sama menyarankan import mode importlib untuk project baru. Materi ini tetap memakai mode bawaan, prepend, yang menurut dokumentasi itu sangat disarankan dipasangkan dengan src layout, dan syarat itu sudah dipenuhi.',
      ),

      h2('7. Wheel untuk cabang Makassar'),
      code(
        'text',
        `
        (.venv) $ python -m build --wheel
        * Creating isolated environment: venv+pip...
        * Installing packages in isolated environment:
          - hatchling==1.33.0
        * Getting build dependencies for wheel...
        * Installed build dependency versions:
          - hatchling==1.33.0
        * Building wheel...
        Successfully built kopi_laporan-1.0.0-py3-none-any.whl
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10, terhubung ke PyPI.' },
      ),
      p(
        'Wheel `kopi_laporan-1.0.0-py3-none-any.whl` siap dikirim. Sebelum dikirim, Dimas mengujinya di tempat yang meniru laptop Bu Rina, folder `makassar` berisi data cabang dan venv baru yang belum pernah melihat `kopi-laporan`.',
      ),
      code(
        'text',
        `
        (.venv) $ deactivate
        $ cd ..
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      code(
        'json',
        `
        [
          {
            "kode": "KP-01",
            "nama": "Kopi susu",
            "harga": 18000
          },
          {
            "kode": "MK-05",
            "nama": "Roti bakar, keju",
            "harga": 15000
          },
          {
            "kode": "KP-03",
            "nama": "Latte",
            "harga": 22000
          }
        ]
        `,
        { filename: 'makassar/data/menu.json' },
      ),
      code(
        'text',
        `
        id,waktu,kode,jumlah
        M001,2026-11-21T00:05:00+00:00,KP-01,2
        M002,2026-11-21T00:12:00+00:00,MK-05,1
        M003,2026-11-21T00:40:00+00:00,KP-03,1
        M004,2026-11-21T01:15:00+00:00,KP-01,3
        M005,2026-11-21T01:20:00+00:00,KP-01,0
        `,
        { filename: 'makassar/data/transaksi-2026-11-21.csv' },
      ),
      code(
        'text',
        `
        $ python3 -m venv cabang-makassar
        $ source cabang-makassar/bin/activate
        (cabang-makassar) $ python -m pip install -q kopi-laporan/dist/kopi_laporan-1.0.0-py3-none-any.whl

        [notice] A new release of pip is available: 26.2.2 -> 26.3
        [notice] To update, run: pip install --upgrade pip
        (cabang-makassar) $ cd makassar
        (cabang-makassar) $ laporan-kopi 2026-11-21
        WARNING Baris 6 dilewati, jumlah 0 harus lebih dari 0
        Ditulis: laporan/2026-11-21.txt
        Ditulis: laporan/2026-11-21.json
        (cabang-makassar) $ cat laporan/2026-11-21.txt
        Laporan Kopi Pagi, Sabtu 2026-11-21
        Transaksi sah   : 4
        Total penjualan : 127.000

        3 menu terlaris:
          KP-01  Kopi susu           5 porsi
          MK-05  Roti bakar, keju    1 porsi
          KP-03  Latte               1 porsi

        Jam tersibuk: 07.00 WIB, 3 transaksi
        (cabang-makassar) $ laporan-kopi --version
        laporan-kopi 1.0.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Venv `cabang-makassar` hanya berisi pip dan wheel yang dipasang. Tidak ada `.pth` menuju `src`, tidak ada pytest, dan tidak ada packaging, sehingga setiap dependency yang lupa dicantumkan akan langsung gagal di sini. Pemasangannya tidak mengunduh apa pun. Marker tzdata bernilai salah di Linux, sesuai sub-bab 5.4, dan di laptop Windows Bu Rina pip akan mengunduhnya dari PyPI.',
      ),
      p(
        'Dari folder `makassar`, perintah `laporan-kopi` membaca `data` dan menulis `laporan` di folder itu. Peringatan untuk baris berjumlah nol muncul seperti di praktik 4.5, dan isi laporannya bisa diperiksa dengan tangan. Kopi susu 2 ditambah 3 porsi, total 5 kali 18.000 ditambah 15.000 dan 22.000, yaitu 127.000. `--version` mencetak versi dari metadata, 1.0.0.',
      ),

      h2('Coba sendiri'),
      p(
        'Masih di venv `cabang-makassar`, Bu Rina tidak sengaja menjalankan perintahnya dari folder `belajar-python`. Tebak keluarannya sebelum melihat jawabannya.',
      ),
      code(
        'text',
        `
        (cabang-makassar) $ cd ..
        (cabang-makassar) $ laporan-kopi 2026-11-21
        ERROR File tidak ditemukan, menu.json
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Folder `belajar-python` tidak punya folder `data`, sehingga `menu.json` tidak ditemukan dan `main` berhenti dengan status 1 seperti di praktik 5.4 Python Menengah. Pesannya cukup jelas untuk Bu Rina, dan README sudah menyebut perintah ini dijalankan dari folder yang berisi `data`.',
      ),

      h2('Rangkuman'),
      ul(
        'Program masuk ke `src/kopi_laporan`, uji ke `tests`, dan `pyproject.toml` menyatukan metadata, entry point, dependency, serta alat pengembang.',
        'Package yang terpasang membaca data pengguna dari `Path.cwd()`, dan uji menggantinya dengan `monkeypatch.chdir`.',
        'Versi ditulis sekali di `pyproject.toml` dan dibaca program dengan `importlib.metadata.version`.',
        'XPASS(strict) adalah tanda bahwa bug sudah diperbaiki dan penanda `xfail` harus dilepas.',
        'Wheel diuji di venv bersih sebelum dikirim, karena di sanalah dependency yang terlupa dan path yang keliru ketahuan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kenapa `FOLDER = Path(__file__).parent` dari praktik 4.5 tidak bisa dibawa ke package? Jawabannya terlihat dengan menanyakan letak modul `laporan` di venv cabang.',
      ),
      code(
        'text',
        `
        (cabang-makassar) $ python -c "import kopi_laporan.laporan as m; print(m.__file__)"
        /home/dimas/belajar-python/cabang-makassar/lib/python3.14/site-packages/kopi_laporan/laporan.py
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__file__` menunjuk ke `site-packages` milik venv `cabang-makassar`. Dengan cara lama, program akan mencari `menu.json` di `site-packages/kopi_laporan/data`, folder yang tidak pernah ada, lalu menulis laporan ke dalam `site-packages`, bercampur dengan kode library. Waktu masih berupa satu script di folder Dimas, folder kode dan folder data kebetulan sama. Setelah menjadi package, keduanya berpisah, dan setiap cabang punya folder data sendiri, sehingga folder aktif adalah satu-satunya pilihan yang masuk akal.',
      ),
      p(
        'Kesalahan ini tidak tertangkap oleh editable install. Di venv Dimas, `__file__` menunjuk ke `src`, sehingga program lama tampak baik-baik saja bila data kebetulan ditaruh di sana. Ini contoh nyata peringatan dokumentasi pip di sub-bab 5.3, editable install bisa berperilaku berbeda dari pemasangan biasa.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        (cabang-makassar) $ deactivate
        $ cd kopi-laporan
        $ source .venv/bin/activate
        (.venv) $ python -m pip uninstall -y kopi-laporan
        Found existing installation: kopi-laporan 1.0.0
        Uninstalling kopi-laporan-1.0.0:
          Successfully uninstalled kopi-laporan-1.0.0
        (.venv) $ pytest -q
        ImportError while loading conftest '/home/dimas/belajar-python/kopi-laporan/tests/conftest.py'.
        tests/conftest.py:7: in <module>
            from kopi_laporan.laporan import Menu
        E   ModuleNotFoundError: No module named 'kopi_laporan'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setelah `kopi-laporan` dihapus dari venv project, pytest bahkan tidak sempat menjalankan satu uji pun. `conftest.py` dimuat lebih dulu, dan import di baris 7 gagal dengan `ModuleNotFoundError`. Ini akibat src layout yang sama dengan sub-bab 5.1, package di `src` tidak bisa di-import sebelum dipasang. Pasang lagi dengan `python -m pip install -e .`, sesuai anjuran Good Integration Practices untuk uji di luar kode aplikasi.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ImportError while loading conftest` dengan `No module named 'kopi_laporan'`",
            'Package belum dipasang di venv project',
            '`python -m pip install -e .`',
          ],
          [
            '`[XPASS(strict)]` di daftar kegagalan',
            'Bug yang ditandai `xfail` sudah diperbaiki',
            'Lepas penanda `xfail`',
          ],
          [
            '`File tidak ditemukan, menu.json`',
            'Perintah dijalankan di luar folder data',
            '`cd` ke folder yang berisi `data`',
          ],
          [
            '`Data tidak bisa dibaca, kolom ... tidak ada`',
            'Ekspor memakai judul kolom lain',
            'Perbaiki judul kolom ekspornya',
          ],
          [
            '`--version` masih mencetak versi lama',
            'Metadata editable install belum diperbarui',
            'Pasang ulang dengan `-e`, seperti studi kasus 5.3',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membaca data dari folder tempat kode berada',
            'Selalu berhasil waktu masih berupa script',
            'Setelah dipasang, kodenya tinggal di `site-packages`',
          ],
          [
            'Menulis versi di dua tempat, `pyproject.toml` dan kode',
            'Kode butuh angkanya',
            'Cepat atau lambat keduanya berbeda, padahal metadata sudah menyimpannya',
          ],
          [
            'Membiarkan `xfail` setelah bug diperbaiki',
            'Ujinya tetap hijau tanpa `strict`',
            'Uji itu tidak lagi menjaga apa pun, dan `strict` yang mengingatkannya',
          ],
          [
            'Hanya menguji di venv pengembangan',
            'Semua uji lulus',
            'Dependency yang terlupa dan path yang keliru baru ketahuan di komputer pengguna',
          ],
        ],
      ),
      p(
        'Keempat baris tabel ini punya penangkal yang sama, yaitu menguji hal yang akan dialami pengguna, bukan hal yang kebetulan benar di laptop pengembang. Folder aktif, metadata yang terpasang, dan venv bersih adalah tiga cara melihat program dari sisi Bu Rina.',
      ),
      callout(
        'info',
        'Bab 5 selesai',
        'Program laporan kini package yang bertipe, teruji, dan bisa dipasang dengan satu perintah. Bab 6 membahas performa, cara mengukurnya, lalu cara menjalankan beberapa pekerjaan sekaligus dengan thread, proses, dan asyncio.',
      ),

      references(
        {
          label: 'pytest: Good Integration Practices, Tests outside application code',
          href: 'https://docs.pytest.org/en/stable/explanation/goodpractices.html#tests-outside-application-code',
          source: 'pytest',
        },
        {
          label: 'pytest: How to monkeypatch/mock modules and environments',
          href: 'https://docs.pytest.org/en/stable/how-to/monkeypatch.html',
          source: 'pytest',
        },
        {
          label: 'importlib.metadata — Distribution versions',
          href: 'https://docs.python.org/3.14/library/importlib.metadata.html#distribution-versions',
          source: 'Python Software Foundation',
        },
        {
          label: 'argparse — action',
          href: 'https://docs.python.org/3.14/library/argparse.html#action',
          source: 'Python Software Foundation',
        },
        {
          label: 'json — JSONDecodeError',
          href: 'https://docs.python.org/3.14/library/json.html#json.JSONDecodeError',
          source: 'Python Software Foundation',
        },
        {
          label: 'Python Packaging User Guide: Packaging Python Projects',
          href: 'https://packaging.python.org/en/latest/tutorials/packaging-projects/',
          source: 'Python Packaging Authority',
        },
      ),
    ],
  ),
];
