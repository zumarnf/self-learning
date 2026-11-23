import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Mahir — Chapter 4, five lessons.
 *
 * Testing with pytest 9.2.0: test functions and the failure report, fixtures including tmp_path and
 * yield fixtures, parametrize and pytest.raises, monkeypatch with the capture fixtures, and a
 * practice lesson that writes the test suite for the typed daily report program from 3.5.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python. pytest comes from the image's
 * /opt/mahir venv (K19) and is given an 80-column terminal, the width the reader's terminal has.
 */
export const lessons: LessonDraft[] = [
  written(
    'pytest-pertama',
    'Uji Pertama dengan pytest',
    14,
    'Menulis fungsi uji dengan assert biasa, menjalankan pytest dan membaca laporannya, termasuk nilai antara yang ditampilkan saat assert gagal, aturan penemuan test lewat nama file dan fungsi, memilih test dengan -v, nama test, dan -k, membandingkan pytest dengan skrip assert lama, dan error yang muncul saat file uji tidak ditemukan atau gagal di-import.',
    [
      p(
        'Praktik 5.4 Python Menengah ditutup dengan `uji_laporan.py`, skrip berisi deretan `assert` yang dijalankan dengan `python`. Skrip seperti itu berhenti di `assert` pertama yang gagal, tanpa memberi tahu nilai apa yang sebenarnya keluar, dan tanpa menjalankan uji sesudahnya. Setiap kali program bertambah, skrip itu makin panjang dan makin sulit dibaca hasilnya.',
      ),
      p(
        'pytest, yang dipasang di sub-bab 1.4 Python Menengah, menjalankan uji yang ditulis sebagai fungsi biasa dengan `assert` biasa, lalu melaporkan setiap uji yang lulus dan gagal. Dokumentasinya menyebut pytest menampilkan nilai antara dari ekspresi `assert` yang gagal. Sub-bab ini memakai fungsi kasir dari Bab 3 untuk menulis uji pertama, membaca laporannya, dan memilih uji mana yang dijalankan.',
      ),

      terms(
        {
          term: 'fungsi uji (test function)',
          meaning:
            'Fungsi biasa yang namanya diawali `test`, berisi pemanggilan kode yang diuji dan `assert` untuk hasil yang diharapkan.',
        },
        {
          term: 'penemuan test (test discovery)',
          meaning:
            'Cara pytest mencari uji tanpa perlu didaftarkan, yaitu file bernama `test_*.py` atau `*_test.py`, lalu fungsi yang namanya diawali `test`.',
        },
        {
          term: 'introspeksi assert (assertion introspection)',
          meaning:
            'Kemampuan pytest menampilkan nilai setiap bagian ekspresi `assert` yang gagal, misalnya hasil pemanggilan fungsi di dalamnya.',
        },
        {
          term: 'exit code',
          meaning:
            'Status keluar pytest. Dokumentasinya menyebut 0 berarti semua uji lulus, 1 berarti ada yang gagal, dan 5 berarti tidak ada uji yang ditemukan.',
        },
        {
          term: 'node id',
          meaning:
            'Alamat satu uji, berupa nama file lalu dua titik dua dan nama fungsinya, seperti `test_kasir.py::test_subtotal`.',
        },
      ),

      h2('1. Uji pertama'),
      code(
        'python',
        `
        """Fungsi hitungan kasir Kopi Pagi."""


        def subtotal(harga: int, jumlah: int) -> int:
            """Harga satu menu dikali jumlahnya."""
            return harga * jumlah


        def diskon_member(total: int) -> int:
            """Diskon 10 persen untuk belanja member mulai 50.000."""
            if total < 50_000:
                return 0
            return total * 10 // 100


        def format_rupiah(nilai: int) -> str:
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")
        `,
        { filename: 'kasir.py' },
      ),
      code(
        'python',
        `
        from kasir import diskon_member, format_rupiah, subtotal


        def test_subtotal():
            assert subtotal(18000, 2) == 36000


        def test_diskon_di_bawah_batas():
            assert diskon_member(49_999) == 0


        def test_diskon_tepat_di_batas():
            assert diskon_member(50_000) == 5000


        def test_format_rupiah():
            assert format_rupiah(1_250_000) == "1.250.000"
        `,
        { filename: 'test_kasir.py' },
      ),
      code(
        'text',
        `
        $ pytest
        ============================= test session starts ==============================
        platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0
        rootdir: /home/dimas/belajar-python
        collected 4 items

        test_kasir.py ....                                                       [100%]

        ============================== 4 passed in 0.02s ===============================
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File uji diberi nama `test_kasir.py` dan setiap fungsinya diawali `test`, sehingga pytest menemukannya sendiri tanpa didaftarkan. Setiap fungsi uji memanggil satu fungsi kasir lalu memeriksa hasilnya dengan `assert` biasa, tanpa method khusus. Dua uji diskon sengaja mengapit batas 50.000, satu angka di bawahnya dan satu tepat di batasnya, kebiasaan dari praktik 5.6 Python Dasar.',
      ),
      p(
        'Laporan pytest dibaca dari atas. Baris platform menyebut versi Python, pytest, dan pluggy, library pendukung pytest. Rootdir adalah folder tempat pytest bekerja, dan collected 4 items berarti ditemukan empat uji. Setiap titik sesudah nama file mewakili satu uji yang lulus, lalu baris terakhir merangkum hasilnya beserta lama eksekusinya.',
      ),

      h2('2. Saat uji gagal'),
      p(
        'Seorang rekan mengubah syarat diskon menjadi `total <= 50_000`, mengira itu sama saja. Program tidak memunculkan error apa pun, tetapi ujinya langsung menangkap perubahan itu.',
      ),
      code(
        'python',
        `
        """Fungsi hitungan kasir Kopi Pagi."""


        def subtotal(harga: int, jumlah: int) -> int:
            """Harga satu menu dikali jumlahnya."""
            return harga * jumlah


        def diskon_member(total: int) -> int:
            """Diskon 10 persen untuk belanja member mulai 50.000."""
            if total <= 50_000:
                return 0
            return total * 10 // 100


        def format_rupiah(nilai: int) -> str:
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")
        `,
        { filename: 'kasir.py' },
      ),
      code(
        'text',
        `
        $ pytest
        ============================= test session starts ==============================
        platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0
        rootdir: /home/dimas/belajar-python
        collected 4 items

        test_kasir.py ..F.                                                       [100%]

        =================================== FAILURES ===================================
        __________________________ test_diskon_tepat_di_batas __________________________

            def test_diskon_tepat_di_batas():
        >       assert diskon_member(50_000) == 5000
        E       assert 0 == 5000
        E        +  where 0 = diskon_member(50000)

        test_kasir.py:13: AssertionError
        =========================== short test summary info ============================
        FAILED test_kasir.py::test_diskon_tepat_di_batas - assert 0 == 5000
        ========================= 1 failed, 3 passed in 0.05s ==========================
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Huruf F di baris progres menandai uji ketiga yang gagal. Bagian FAILURES memperlihatkan kode uji itu, dengan tanda lebih besar di baris yang gagal. Baris berawalan E adalah introspeksi assert. pytest tidak hanya menyebut assert gagal, tetapi juga bahwa ruas kirinya 0, dan bahwa 0 itu berasal dari `diskon_member(50000)`. Pesan seperti ini langsung menunjuk letak bug, belanja tepat 50.000 yang kini tidak mendapat diskon.',
      ),
      p(
        'Bagian short test summary info merangkum setiap uji yang gagal dalam satu baris, berguna saat ujinya banyak. Dokumentasi exit code pytest menyebut status keluar 1 untuk keadaan seperti ini, sehingga program lain, misalnya pemeriksa otomatis sebelum program dikirim, tahu bahwa ada uji yang gagal.',
      ),

      h2('3. Memilih uji yang dijalankan'),
      code(
        'python',
        `
        """Fungsi hitungan kasir Kopi Pagi."""


        def subtotal(harga: int, jumlah: int) -> int:
            """Harga satu menu dikali jumlahnya."""
            return harga * jumlah


        def diskon_member(total: int) -> int:
            """Diskon 10 persen untuk belanja member mulai 50.000."""
            if total < 50_000:
                return 0
            return total * 10 // 100


        def format_rupiah(nilai: int) -> str:
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")
        `,
        { filename: 'kasir.py' },
      ),
      code(
        'text',
        `
        $ pytest -v --no-header
        ============================= test session starts ==============================
        collected 4 items

        test_kasir.py::test_subtotal PASSED                                      [ 25%]
        test_kasir.py::test_diskon_di_bawah_batas PASSED                         [ 50%]
        test_kasir.py::test_diskon_tepat_di_batas PASSED                         [ 75%]
        test_kasir.py::test_format_rupiah PASSED                                 [100%]

        ============================== 4 passed in 0.01s ===============================
        $ pytest test_kasir.py::test_subtotal
        ============================= test session starts ==============================
        platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0
        rootdir: /home/dimas/belajar-python
        collected 1 item

        test_kasir.py .                                                          [100%]

        ============================== 1 passed in 0.01s ===============================
        $ pytest -q -k diskon
        ..                                                                       [100%]
        2 passed, 2 deselected in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setelah syarat diskon dikembalikan, `-v` menulis nama setiap uji beserta hasilnya, alih-alih titik. Pilihan `--no-header` membuang dua baris kepala yang ikut tercetak bersama `-v`, termasuk lokasi Python yang menjalankan pytest, yang di komputermu menunjuk ke venv. Menulis node id seperti `test_kasir.py::test_subtotal` menjalankan satu uji saja, berguna saat sedang memperbaiki satu bug.',
      ),
      p(
        '`-k diskon` memilih uji yang namanya mengandung kata diskon. Dokumentasi pytest menyebut pencocokannya tidak membedakan huruf besar dan kecil, dan menerima ekspresi seperti `"diskon and not batas"`. Uji lain ditulis sebagai deselected, tidak dijalankan. `-q` membuat laporan lebih ringkas, tanpa baris kepala.',
      ),

      h2('4. Aturan penemuan test'),
      table(
        ['Yang dicari', 'Aturannya', 'Contoh'],
        [
          [
            'Folder',
            'Dimulai dari folder kerja, lalu menelusuri subfolder',
            '`pytest` atau `pytest latihan`',
          ],
          ['File', 'Bernama `test_*.py` atau `*_test.py`', '`test_kasir.py`, `kasir_test.py`'],
          ['Fungsi', 'Nama diawali `test`, di luar class', '`test_subtotal`'],
          [
            'Method',
            'Nama diawali `test`, di dalam class berawalan `Test` tanpa `__init__`',
            '`TestDiskon.test_batas`',
          ],
        ],
      ),
      p(
        'Tabel di atas meringkas konvensi penemuan test dari panduan Good Integration Practices pytest. Fungsi pembantu tanpa awalan `test` tidak dijalankan sebagai uji, sehingga boleh ditaruh di file uji yang sama. Aturan nama ini juga alasan nama Indonesia seperti `uji_kasir.py` tidak ditemukan, seperti yang diperlihatkan bagian Saat error-nya muncul.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak apakah uji berikut lulus atau gagal. Perhatikan baris di dalam fungsinya baik-baik.',
      ),
      code(
        'python',
        `
        from kasir import subtotal


        def test_lupa_assert():
            subtotal(18000, 2) == 3600
        `,
        { filename: 'test_coba.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_coba.py
        .                                                                        [100%]
        1 passed in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Uji itu lulus, padahal 18000 kali 2 jelas bukan 3600. Baris di dalamnya hanya membandingkan lalu membuang hasilnya, karena tidak ada kata `assert`. Fungsi uji yang selesai tanpa exception dianggap lulus. Uji tanpa `assert` adalah uji yang tidak pernah bisa gagal, jadi biasakan memastikan setiap uji gagal sekali dengan nilai yang sengaja salah sebelum mempercayainya.',
      ),

      h2('Rangkuman'),
      ul(
        'Tulis uji sebagai fungsi berawalan `test` di file `test_*.py`, dengan `assert` biasa.',
        'Laporan pytest menampilkan nilai antara dari assert yang gagal, sehingga letak bug langsung terlihat.',
        '`-v` menulis nama setiap uji, node id menjalankan satu uji, dan `-k` memilih uji dari namanya.',
        'pytest menjalankan semua uji walaupun ada yang gagal, berbeda dengan skrip assert yang berhenti di kegagalan pertama.',
        'Uji tanpa `assert` selalu lulus, jadi pastikan setiap uji pernah gagal dengan nilai yang salah.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas masih menyimpan skrip uji lama bergaya `uji_laporan.py`. Suatu hari dua harapannya keliru sekaligus, dan ia membandingkan apa yang dikatakan skrip lama dengan apa yang dikatakan pytest.',
      ),
      code(
        'python',
        `
        from kasir import diskon_member, format_rupiah

        assert diskon_member(50_000) == 5000
        assert format_rupiah(54000) == "54,000"
        print("Semua uji lulus")
        `,
        { filename: 'uji_lama.py' },
      ),
      code(
        'text',
        `
        $ python uji_lama.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/uji_lama.py", line 4, in <module>
            assert format_rupiah(54000) == "54,000"
                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        AssertionError
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Skrip lama berhenti dengan `AssertionError` polos. Ia tidak menyebut nilai yang sebenarnya keluar, dan karena `assert` pertama lulus, ia tidak memberi tahu apa pun soal uji lain sesudahnya. Dimas harus menambahkan `print` sendiri untuk tahu apa yang salah.',
      ),
      code(
        'python',
        `
        from kasir import diskon_member, format_rupiah


        def test_diskon_tepat_di_batas():
            assert diskon_member(50_000) == 5000


        def test_format_rupiah_kecil():
            assert format_rupiah(54000) == "54,000"
        `,
        { filename: 'test_dua.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_dua.py
        .F                                                                       [100%]
        =================================== FAILURES ===================================
        ___________________________ test_format_rupiah_kecil ___________________________

            def test_format_rupiah_kecil():
        >       assert format_rupiah(54000) == "54,000"
        E       AssertionError: assert '54.000' == '54,000'
        E
        E         - 54,000
        E         ?   ^
        E         + 54.000
        E         ?   ^

        test_dua.py:9: AssertionError
        =========================== short test summary info ============================
        FAILED test_dua.py::test_format_rupiah_kecil - AssertionError: assert '54.000' == '54,000'
        1 failed, 1 passed in 0.04s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'pytest menjalankan kedua uji secara terpisah, sehingga uji diskon tetap dilaporkan lulus walaupun uji format gagal. Untuk perbandingan teks, ia memperlihatkan selisih karakter demi karakter, dengan tanda topi di bawah koma dan titik yang berbeda. Kesalahannya ada di harapan uji, bukan di fungsinya, karena format rupiah Kopi Pagi memang memakai titik. Sub-bab 4.5 menulis ulang seluruh `uji_laporan.py` sebagai uji pytest.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from kasir import subtotal


        def test_subtotal():
            assert subtotal(18000, 2) == 36000
        `,
        { filename: 'latihan/uji_kasir.py' },
      ),
      code(
        'text',
        `
        $ pytest latihan
        ============================= test session starts ==============================
        platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0
        rootdir: /home/dimas/belajar-python
        collected 0 items

        ============================ no tests ran in 0.01s =============================
        $ pytest latihan/uji_kasir.py
        ============================= test session starts ==============================
        platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0
        rootdir: /home/dimas/belajar-python
        collected 0 items / 1 error

        ==================================== ERRORS ====================================
        ____________________ ERROR collecting latihan/uji_kasir.py _____________________
        ImportError while importing test module '/home/dimas/belajar-python/latihan/uji_kasir.py'.
        Hint: make sure your test modules/packages have valid Python names.
        Traceback:
        /usr/local/lib/python3.14/importlib/__init__.py:88: in import_module
            return _bootstrap._gcd_import(name[level:], package, level)
                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        latihan/uji_kasir.py:1: in <module>
            from kasir import subtotal
        E   ModuleNotFoundError: No module named 'kasir'
        =========================== short test summary info ============================
        ERROR latihan/uji_kasir.py
        !!!!!!!!!!!!!!!!!!!! Interrupted: 1 error during collection !!!!!!!!!!!!!!!!!!!!
        =============================== 1 error in 0.09s ===============================
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua masalah sekaligus. Pertama, `pytest latihan` menemukan nol uji, karena `uji_kasir.py` tidak cocok dengan pola `test_*.py`, dan dokumentasi exit code menyebut keadaan no tests ran ini dengan status 5. Kedua, saat nama file disebut langsung, pytest menjalankannya, tetapi gagal meng-import `kasir`. Dokumentasi pytest tentang `sys.path` menjelaskan bahwa secara bawaan pytest memasukkan folder tempat file uji berada, di sini `latihan`, ke awal `sys.path`, bukan folder kerja. Modul `kasir` ada di folder di atasnya.',
      ),
      p(
        'Perbaikan paling sederhana menamai file uji `test_kasir.py` dan menaruhnya di samping `kasir.py`, seperti di bagian 1. Dokumentasi yang sama menyebut `python -m pytest` juga menambahkan folder kerja ke `sys.path`. Bab 5 memakai cara yang lebih rapi untuk program yang lebih besar, memasang program sebagai package sehingga uji di folder mana pun bisa meng-import-nya.',
      ),
      code(
        'python',
        `
        from kasir import subtotal


        def test_subtotal_dua_gelas(harga):
            assert subtotal(harga, 2) == 36000
        `,
        { filename: 'test_aneh.py' },
      ),
      code(
        'text',
        `
        $ pytest test_aneh.py
        ============================= test session starts ==============================
        platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0
        rootdir: /home/dimas/belajar-python
        collected 1 item

        test_aneh.py E                                                           [100%]

        ==================================== ERRORS ====================================
        __________________ ERROR at setup of test_subtotal_dua_gelas ___________________
        file /home/dimas/belajar-python/test_aneh.py, line 4
          def test_subtotal_dua_gelas(harga):
        E       fixture 'harga' not found
        >       available fixtures: cache, capfd, capfdbinary, caplog, capsys, capsysbinary, capteesys, doctest_namespace, monkeypatch, pytestconfig, record_property, record_testsuite_property, record_xml_attribute, recwarn, subtests, tmp_path, tmp_path_factory, tmpdir, tmpdir_factory
        >       use 'pytest --fixtures [testpath]' for help on them.

        /home/dimas/belajar-python/test_aneh.py:4
        =========================== short test summary info ============================
        ERROR test_aneh.py::test_subtotal_dua_gelas
        =============================== 1 error in 0.01s ===============================
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Parameter di fungsi uji punya arti khusus bagi pytest. Ia mencari fixture bernama `harga`, tidak menemukannya, lalu melaporkan uji itu sebagai ERROR, bukan FAILED, karena kesalahannya terjadi saat menyiapkan uji, sebelum isinya dijalankan. Daftar available fixtures memperlihatkan fixture bawaan pytest, dan sub-bab 4.2 membahas cara membuat fixture sendiri.',
      ),
      code(
        'python',
        `
        from kasir import hitung_total


        def test_total():
            assert hitung_total([18000, 15000]) == 33000
        `,
        { filename: 'test_impor.py' },
      ),
      code(
        'text',
        `
        $ pytest test_impor.py
        ============================= test session starts ==============================
        platform linux -- Python 3.14.10, pytest-9.2.0, pluggy-1.7.0
        rootdir: /home/dimas/belajar-python
        collected 0 items / 1 error

        ==================================== ERRORS ====================================
        ________________________ ERROR collecting test_impor.py ________________________
        ImportError while importing test module '/home/dimas/belajar-python/test_impor.py'.
        Hint: make sure your test modules/packages have valid Python names.
        Traceback:
        /usr/local/lib/python3.14/importlib/__init__.py:88: in import_module
            return _bootstrap._gcd_import(name[level:], package, level)
                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        test_impor.py:1: in <module>
            from kasir import hitung_total
        E   ImportError: cannot import name 'hitung_total' from 'kasir' (/home/dimas/belajar-python/kasir.py)
        =========================== short test summary info ============================
        ERROR test_impor.py
        !!!!!!!!!!!!!!!!!!!! Interrupted: 1 error during collection !!!!!!!!!!!!!!!!!!!!
        =============================== 1 error in 0.09s ===============================
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File uji yang gagal di-import, di sini karena fungsi `hitung_total` belum ada di `kasir`, dilaporkan sebagai error saat collecting. pytest menghentikan seluruh run dengan Interrupted, dan dokumentasinya menyediakan pilihan `--continue-on-collection-errors` bila uji lain tetap ingin dijalankan. Baris berawalan E menyebut penyebabnya, dan nama file di atasnya menunjuk letaknya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`no tests ran`',
            'Nama file atau fungsi tidak cocok dengan aturan penemuan',
            'Namai `test_*.py` dan fungsi `test_*`',
          ],
          [
            "`ModuleNotFoundError: No module named 'kasir'` saat collecting",
            'File uji di subfolder, folder modul tidak ada di `sys.path`',
            'Taruh uji di samping modul, atau pasang sebagai package di Bab 5',
          ],
          [
            "`fixture 'harga' not found`",
            'Parameter fungsi uji dianggap fixture',
            'Hapus parameternya, atau buat fixture di 4.2',
          ],
          [
            '`Interrupted: 1 error during collection`',
            'File uji gagal di-import',
            'Baca baris E di bagian ERRORS',
          ],
          [
            'Uji lulus padahal hasilnya salah',
            'Tidak ada `assert`',
            'Tambahkan `assert`, lalu pastikan uji bisa gagal',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menamai file uji dengan bahasa Indonesia, seperti `uji_kasir.py`',
            'Nama lain di program juga berbahasa Indonesia',
            'pytest tidak menemukannya, aturan nama `test_` tetap berlaku',
          ],
          [
            'Menulis banyak `assert` dalam satu fungsi uji untuk hal berbeda',
            'Lebih sedikit fungsi yang ditulis',
            'Uji berhenti di assert pertama yang gagal, sisanya tidak diperiksa',
          ],
          [
            'Tidak pernah melihat uji gagal',
            'Semua titik hijau terasa memuaskan',
            'Uji tanpa assert atau dengan assert keliru selalu lulus',
          ],
          [
            'Memperbaiki uji supaya lulus tanpa memeriksa fungsinya',
            'Ujinya yang gagal, jadi ujinya yang diubah',
            'Bug sungguhan bisa ikut diterima sebagai harapan baru',
          ],
        ],
      ),
      p(
        'Baris terakhir tabel adalah keputusan yang muncul setiap kali uji gagal, dan studi kasus di atas memperlihatkan kedua kemungkinannya. Di sana harapan ujinya yang salah, karena format rupiah memang memakai titik. Di bagian 2, fungsinya yang salah, karena aturan diskon tidak berubah. Sebelum mengubah apa pun, tanyakan aturan mana yang benar, lalu ubah sisi yang keliru.',
      ),
      callout(
        'tip',
        'Satu uji, satu perilaku',
        'Beri setiap fungsi uji nama yang menyebut perilaku yang diuji, seperti `test_diskon_tepat_di_batas`. Saat uji gagal, namanya di short test summary info sudah menjelaskan aturan mana yang dilanggar.',
      ),

      references(
        {
          label: 'pytest: Get Started',
          href: 'https://docs.pytest.org/en/stable/getting-started.html',
          source: 'pytest',
        },
        {
          label: 'pytest: How to write and report assertions in tests',
          href: 'https://docs.pytest.org/en/stable/how-to/assert.html',
          source: 'pytest',
        },
        {
          label: 'pytest: Conventions for Python test discovery',
          href: 'https://docs.pytest.org/en/stable/explanation/goodpractices.html#conventions-for-python-test-discovery',
          source: 'pytest',
        },
        {
          label: 'pytest: Specifying which tests to run',
          href: 'https://docs.pytest.org/en/stable/how-to/usage.html#specifying-which-tests-to-run',
          source: 'pytest',
        },
        {
          label: 'pytest: Exit codes',
          href: 'https://docs.pytest.org/en/stable/reference/exit-codes.html',
          source: 'pytest',
        },
        {
          label: 'pytest: pytest import mechanisms and sys.path',
          href: 'https://docs.pytest.org/en/stable/explanation/pythonpath.html',
          source: 'pytest',
          note: 'Folder file uji dimasukkan ke sys.path',
        },
        {
          label: 'pytest: --continue-on-collection-errors',
          href: 'https://docs.pytest.org/en/stable/reference/reference.html#cmdoption-continue-on-collection-errors',
          source: 'pytest',
        },
        {
          label: 'pytest: --no-header',
          href: 'https://docs.pytest.org/en/stable/reference/reference.html#cmdoption-no-header',
          source: 'pytest',
        },
      ),
    ],
  ),
  written(
    'fixture',
    'Fixture untuk Menyiapkan Uji',
    14,
    'Memindahkan persiapan yang berulang ke fixture dengan pytest.fixture, setiap uji mendapat fixture baru, fixture yang memakai fixture lain, tmp_path untuk file sementara, fixture dengan yield yang membereskan sesudah uji termasuk saat uji gagal, berbagi fixture lewat conftest.py, dan bahaya scope module untuk data yang bisa diubah.',
    [
      p(
        'Uji untuk pesanan Kopi Pagi selalu dimulai dengan hal yang sama, menyusun dict menu dan membuat pesanan baru untuk meja 3. Dimas menyalin tiga baris persiapan itu ke setiap fungsi uji. Saat harga Roti bakar berubah, ia harus mengubahnya di semua uji, dan satu yang terlewat membuat uji gagal karena alasan yang tidak ada hubungannya dengan yang diuji.',
      ),
      p(
        'pytest menyelesaikannya dengan fixture. Dokumentasinya menyebut fixture menyediakan konteks yang jelas dan konsisten untuk uji, berupa fungsi yang ditandai `@pytest.fixture` lalu diminta oleh uji lewat nama parameternya, alasan parameter `harga` di sub-bab 4.1 dicari sebagai fixture. Sub-bab ini juga menepati janji sub-bab 2.5, fixture yang ditulis sebagai generator dengan `yield`, mirip `contextlib.contextmanager`.',
      ),

      terms(
        {
          term: 'fixture',
          meaning:
            'Fungsi bertanda `@pytest.fixture` yang menyiapkan sesuatu untuk uji, seperti data, objek, atau file. Uji memintanya dengan menulis nama fixture sebagai parameter.',
        },
        {
          term: 'arrange, act, assert',
          meaning:
            'Tiga langkah uji yang disebut dokumentasi pytest, yaitu menyiapkan keadaan, menjalankan yang diuji, lalu memeriksa hasilnya. Fixture biasanya mengerjakan langkah menyiapkan.',
        },
        {
          term: 'teardown',
          meaning:
            'Langkah membereskan setelah uji, seperti menghapus file atau menutup koneksi. Di fixture dengan `yield`, teardown ditulis sesudah `yield`.',
        },
        {
          term: '`tmp_path`',
          meaning:
            'Fixture bawaan pytest yang dokumentasinya sebut memberi folder sementara yang unik untuk setiap fungsi uji, berupa objek `pathlib.Path`.',
        },
        {
          term: '`conftest.py`',
          meaning:
            'File khusus tempat fixture ditaruh supaya bisa dipakai uji di beberapa file dalam folder yang sama tanpa di-import.',
        },
      ),

      h2('1. Persiapan yang berulang'),
      code(
        'python',
        `
        """Pesanan dan stok kasir Kopi Pagi."""
        import json
        from dataclasses import dataclass, field
        from pathlib import Path


        @dataclass(frozen=True)
        class Menu:
            kode: str
            nama: str
            harga: int


        @dataclass
        class Pesanan:
            meja: int
            item: dict[str, int] = field(default_factory=dict)

            def tambah(self, kode: str, jumlah: int = 1) -> None:
                self.item[kode] = self.item.get(kode, 0) + jumlah

            def total(self, menu: dict[str, Menu]) -> int:
                return sum(menu[kode].harga * jumlah for kode, jumlah in self.item.items())


        def kurangi_stok(path: Path, kode: str, jumlah: int) -> int:
            """Kurangi stok di file JSON, lalu kembalikan sisanya."""
            stok = json.loads(path.read_text(encoding="utf-8"))
            if stok[kode] < jumlah:
                raise ValueError(f"stok {kode} tinggal {stok[kode]}")
            stok[kode] -= jumlah
            path.write_text(json.dumps(stok), encoding="utf-8")
            return stok[kode]
        `,
        { filename: 'pesanan.py' },
      ),
      code(
        'python',
        `
        from pesanan import Menu, Pesanan


        def test_total_satu_menu():
            menu = {"KP-01": Menu("KP-01", "Kopi susu", 18000), "MK-05": Menu("MK-05", "Roti bakar", 15000)}
            pesanan = Pesanan(3)
            pesanan.tambah("KP-01", 2)
            assert pesanan.total(menu) == 36000


        def test_total_dua_menu():
            menu = {"KP-01": Menu("KP-01", "Kopi susu", 18000), "MK-05": Menu("MK-05", "Roti bakar", 15000)}
            pesanan = Pesanan(3)
            pesanan.tambah("KP-01")
            pesanan.tambah("MK-05")
            assert pesanan.total(menu) == 33000
        `,
        { filename: 'test_berulang.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_berulang.py
        ..                                                                       [100%]
        2 passed in 0.01s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`pesanan.py` berisi `Menu` dan `Pesanan` sebagai dataclass dari sub-bab 4.5 Python Menengah, ditambah `kurangi_stok` yang dipakai di bagian 4. Kedua uji di atas lulus, tetapi dict menu yang sama ditulis dua kali. Bila uji bertambah menjadi dua puluh, dict yang sama ditulis dua puluh kali.',
      ),

      h2('2. Fixture pertama'),
      code(
        'python',
        `
        import pytest

        from pesanan import Menu, Pesanan


        @pytest.fixture
        def menu() -> dict[str, Menu]:
            return {
                "KP-01": Menu("KP-01", "Kopi susu", 18000),
                "MK-05": Menu("MK-05", "Roti bakar", 15000),
            }


        @pytest.fixture
        def pesanan_meja3() -> Pesanan:
            return Pesanan(3)


        def test_total_satu_menu(menu: dict[str, Menu], pesanan_meja3: Pesanan) -> None:
            pesanan_meja3.tambah("KP-01", 2)
            assert pesanan_meja3.total(menu) == 36000


        def test_total_dua_menu(menu: dict[str, Menu], pesanan_meja3: Pesanan) -> None:
            pesanan_meja3.tambah("KP-01")
            pesanan_meja3.tambah("MK-05")
            assert pesanan_meja3.total(menu) == 33000


        def test_pesanan_baru_kosong(pesanan_meja3: Pesanan) -> None:
            assert pesanan_meja3.item == {}
        `,
        { filename: 'test_pesanan.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_pesanan.py
        ...                                                                      [100%]
        3 passed in 0.02s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`menu` dan `pesanan_meja3` adalah fixture. Dokumentasi pytest menjelaskan cara kerjanya. Saat akan menjalankan uji, pytest membaca nama parameter uji itu, mencari fixture dengan nama yang sama, menjalankannya, lalu memberikan hasilnya sebagai argumen. Uji tidak pernah memanggil fixture sendiri. Anotasi tipe di parameter, seperti di Bab 3, membuat mypy tetap bisa memeriksa isi uji.',
      ),
      p(
        'Uji ketiga, `test_pesanan_baru_kosong`, membuktikan satu sifat penting. Dua uji sebelumnya sudah menambah item ke `pesanan_meja3`, tetapi uji ketiga tetap menerima pesanan kosong. Dokumentasinya menyebut setiap uji yang meminta fixture yang sama mendapat hasilnya sendiri, sehingga uji tidak saling memengaruhi.',
      ),

      h2('3. File sementara dengan tmp_path'),
      code(
        'python',
        `
        import json
        from pathlib import Path

        import pytest

        from pesanan import kurangi_stok


        @pytest.fixture
        def file_stok(tmp_path: Path) -> Path:
            path = tmp_path / "stok.json"
            path.write_text(json.dumps({"croissant": 5, "donat": 1}), encoding="utf-8")
            return path


        def test_kurangi_stok(file_stok: Path) -> None:
            assert kurangi_stok(file_stok, "croissant", 2) == 3
            assert json.loads(file_stok.read_text(encoding="utf-8"))["croissant"] == 3


        def test_stok_kurang_ditolak(file_stok: Path) -> None:
            with pytest.raises(ValueError):
                kurangi_stok(file_stok, "donat", 2)
            assert json.loads(file_stok.read_text(encoding="utf-8"))["donat"] == 1
        `,
        { filename: 'test_stok.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_stok.py
        ..                                                                       [100%]
        2 passed in 0.01s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fixture boleh meminta fixture lain. `file_stok` meminta `tmp_path`, fixture bawaan pytest, lalu menulis file stok berisi lima croissant dan satu donat di folder sementara itu. Setiap uji mendapat folder sementara yang berbeda, sehingga uji pertama yang mengurangi croissant tidak mengubah file yang dibaca uji kedua.',
      ),
      p(
        'Uji kedua memakai `pytest.raises`, yang memeriksa bahwa sebuah exception benar-benar muncul, dibahas lengkap di sub-bab 4.3. Sesudahnya uji memastikan stok donat tetap 1, karena pengurangan yang ditolak tidak boleh menulis apa pun ke file.',
      ),

      h2('4. Fixture dengan yield'),
      code(
        'python',
        `
        from collections.abc import Iterator

        import pytest


        class LaciKasir:
            def __init__(self) -> None:
                self.isi = 500_000

            def ambil(self, jumlah: int) -> int:
                self.isi -= jumlah
                return jumlah


        @pytest.fixture
        def laci() -> Iterator[LaciKasir]:
            print("\\n  laci dibuka")
            laci = LaciKasir()
            yield laci
            print(f"  laci dikunci, isi {laci.isi}")


        def test_kembalian(laci: LaciKasir) -> None:
            assert laci.ambil(14_000) == 14_000


        def test_laci_baru(laci: LaciKasir) -> None:
            assert laci.isi == 500_000


        def test_isi_laci_sengaja_salah(laci: LaciKasir) -> None:
            assert laci.isi == 400_000
        `,
        { filename: 'test_laci.py' },
      ),
      code(
        'text',
        `
        $ pytest -q -s test_laci.py

          laci dibuka
        .  laci dikunci, isi 486000

          laci dibuka
        .  laci dikunci, isi 500000

          laci dibuka
        F  laci dikunci, isi 500000

        =================================== FAILURES ===================================
        _________________________ test_isi_laci_sengaja_salah __________________________

        laci = <test_laci.LaciKasir object at 0x7dc9c0ee6d50>

            def test_isi_laci_sengaja_salah(laci: LaciKasir) -> None:
        >       assert laci.isi == 400_000
        E       assert 500000 == 400000
        E        +  where 500000 = <test_laci.LaciKasir object at 0x7dc9c0ee6d50>.isi

        test_laci.py:32: AssertionError
        =========================== short test summary info ============================
        FAILED test_laci.py::test_isi_laci_sengaja_salah - assert 500000 == 400000
        1 failed, 2 passed in 0.05s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi pytest menyebut fixture dengan `yield` sebagai cara yang dianjurkan untuk teardown. Kode sebelum `yield` berjalan sebelum uji, nilai sesudah `yield` diberikan kepada uji, dan kode sesudah `yield` berjalan setelah uji selesai. Bentuknya sama dengan `laci_terbuka` buatan `contextlib.contextmanager` di sub-bab 2.5, janji yang ditepati di sini. Pilihan `-s` membuat tulisan dari `print` ikut tampil, karena secara bawaan pytest menangkapnya, dibahas di sub-bab 4.4.',
      ),
      p(
        'Uji ketiga sengaja salah, untuk melihat apa yang terjadi pada teardown. Laci tetap dikunci walaupun ujinya gagal, berbeda dengan generator tanpa `finally` di sub-bab 2.5 yang melewatkan pembersihannya. Uji kedua juga memperlihatkan bahwa setiap uji mendapat laci baru berisi 500.000, bukan laci bekas uji pertama.',
      ),

      h2('5. Berbagi fixture lewat conftest.py'),
      code(
        'python',
        `
        import pytest

        from pesanan import Menu


        @pytest.fixture
        def menu() -> dict[str, Menu]:
            return {
                "KP-01": Menu("KP-01", "Kopi susu", 18000),
                "MK-05": Menu("MK-05", "Roti bakar", 15000),
            }
        `,
        { filename: 'conftest.py' },
      ),
      code(
        'python',
        `
        from pesanan import Menu


        def test_harga_kopi(menu: dict[str, Menu]) -> None:
            assert menu["KP-01"].harga == 18000
        `,
        { filename: 'test_harga.py' },
      ),
      code(
        'python',
        `
        from pesanan import Menu, Pesanan


        def test_meja_lima(menu: dict[str, Menu]) -> None:
            pesanan = Pesanan(5)
            pesanan.tambah("MK-05", 3)
            assert pesanan.total(menu) == 45000
        `,
        { filename: 'test_meja.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_harga.py test_meja.py
        ..                                                                       [100%]
        2 passed in 0.01s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fixture `menu` kini ditulis sekali di `conftest.py`, dan kedua file uji memakainya tanpa meng-import apa pun. pytest membaca `conftest.py` sendiri dan menyediakan fixture di dalamnya untuk semua uji di folder itu. Dokumentasinya memakai pola ini untuk fixture yang dibutuhkan beberapa file uji sekaligus.',
      ),

      h2('Coba sendiri'),
      p('Tebak urutan baris yang dicetak saat dua uji berikut dijalankan dengan `-s`.'),
      code(
        'python',
        `
        from collections.abc import Iterator

        import pytest


        @pytest.fixture
        def bingkai() -> Iterator[str]:
            print("\\n  sebelum yield")
            yield "isi"
            print("  sesudah yield")


        def test_pertama(bingkai: str) -> None:
            print("  uji pertama memakai", bingkai)


        def test_kedua(bingkai: str) -> None:
            print("  uji kedua memakai", bingkai)
        `,
        { filename: 'test_coba.py' },
      ),
      code(
        'text',
        `
        $ pytest -q -s test_coba.py

          sebelum yield
          uji pertama memakai isi
        .  sesudah yield

          sebelum yield
          uji kedua memakai isi
        .  sesudah yield

        2 passed in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fixture dijalankan ulang untuk setiap uji. Untuk uji pertama, bagian sebelum `yield`, isi uji, lalu bagian sesudah `yield`, dan urutan yang sama terulang untuk uji kedua. Titik setiap uji tercetak tepat sebelum teardown-nya, sehingga tampak menempel di depan tulisan sesudah yield.',
      ),

      h2('Rangkuman'),
      ul(
        'Fixture adalah fungsi bertanda `@pytest.fixture`, diminta uji lewat nama parameter, dan tidak pernah dipanggil langsung.',
        'Setiap uji mendapat hasil fixture yang baru, sehingga uji tidak saling memengaruhi.',
        'Fixture boleh meminta fixture lain, termasuk `tmp_path` untuk folder sementara yang unik per uji.',
        'Fixture dengan `yield` menaruh teardown sesudah `yield`, dan teardown tetap berjalan walau uji gagal.',
        'Fixture yang dipakai beberapa file uji ditaruh di `conftest.py`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebelum mengenal `tmp_path`, Dimas menulis uji yang langsung memakai file stok sungguhan, `data/stok.json`. Ujinya lulus saat pertama kali dijalankan.',
      ),
      code(
        'text',
        `
        {"croissant": 5, "donat": 1}
        `,
        { filename: 'data/stok.json' },
      ),
      code(
        'python',
        `
        import json
        from pathlib import Path

        from pesanan import kurangi_stok

        STOK = Path("data/stok.json")


        def test_kurangi_croissant() -> None:
            assert kurangi_stok(STOK, "croissant", 2) == 3
        `,
        { filename: 'test_stok_asli.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_stok_asli.py
        .                                                                        [100%]
        1 passed in 0.00s
        $ pytest -q test_stok_asli.py
        F                                                                        [100%]
        =================================== FAILURES ===================================
        ____________________________ test_kurangi_croissant ____________________________

            def test_kurangi_croissant() -> None:
        >       assert kurangi_stok(STOK, "croissant", 2) == 3
        E       AssertionError: assert 1 == 3
        E        +  where 1 = kurangi_stok(PosixPath('data/stok.json'), 'croissant', 2)

        test_stok_asli.py:10: AssertionError
        =========================== short test summary info ============================
        FAILED test_stok_asli.py::test_kurangi_croissant - AssertionError: assert 1 == 3
        1 failed in 0.04s
        $ cat data/stok.json
        {"croissant": 1, "donat": 1}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Run kedua gagal, padahal tidak ada kode yang berubah. Uji pertama mengurangi croissant dari 5 menjadi 3 di file sungguhan, dan uji kedua mengurangi lagi menjadi 1, sehingga harapan 3 tidak terpenuhi. Lebih buruk lagi, file stok yang dipakai kasir kini berisi 1 croissant, angka yang tidak pernah terjadi di etalase. Uji yang mengubah data sungguhan tidak bisa diulang, dan merusak data yang dijaganya.',
      ),
      code(
        'text',
        `
        {"croissant": 5, "donat": 1}
        `,
        { filename: 'data/stok.json' },
      ),
      code(
        'python',
        `
        import json
        from pathlib import Path

        import pytest

        from pesanan import Menu


        @pytest.fixture
        def menu() -> dict[str, Menu]:
            return {
                "KP-01": Menu("KP-01", "Kopi susu", 18000),
                "MK-05": Menu("MK-05", "Roti bakar", 15000),
            }


        @pytest.fixture
        def file_stok(tmp_path: Path) -> Path:
            path = tmp_path / "stok.json"
            path.write_text(json.dumps({"croissant": 5, "donat": 1}), encoding="utf-8")
            return path
        `,
        { filename: 'conftest.py' },
      ),
      code(
        'python',
        `
        from pathlib import Path

        from pesanan import kurangi_stok


        def test_kurangi_croissant(file_stok: Path) -> None:
            assert kurangi_stok(file_stok, "croissant", 2) == 3
        `,
        { filename: 'test_stok_asli.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_stok_asli.py
        .                                                                        [100%]
        1 passed in 0.01s
        $ pytest -q test_stok_asli.py
        .                                                                        [100%]
        1 passed in 0.01s
        $ cat data/stok.json
        {"croissant": 5, "donat": 1}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setelah isi file stok dikembalikan, fixture `file_stok` dipindah ke `conftest.py` dan uji memakainya. Uji kini lulus berapa kali pun dijalankan, dan `data/stok.json` tetap berisi lima croissant. Setiap run bekerja di folder sementaranya sendiri. Aturan praktisnya sederhana, uji tidak pernah menulis ke file atau data yang dipakai program sungguhan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        import pytest

        from pesanan import Menu


        @pytest.fixture
        def menu() -> dict[str, Menu]:
            return {"KP-01": Menu("KP-01", "Kopi susu", 18000)}


        def test_harga() -> None:
            assert menu()["KP-01"].harga == 18000
        `,
        { filename: 'test_langsung.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_langsung.py
        F                                                                        [100%]
        =================================== FAILURES ===================================
        __________________________________ test_harga __________________________________
        Fixture "menu" called directly. Fixtures are not meant to be called directly,
        but are created automatically when test functions request them as parameters.
        See https://docs.pytest.org/en/stable/explanation/fixtures.html for more information about fixtures, and
        https://docs.pytest.org/en/stable/deprecations.html#calling-fixtures-directly
        =========================== short test summary info ============================
        FAILED test_langsung.py::test_harga - Failed: Fixture "menu" called directly. Fixtures are not meant to be called...
        1 failed in 0.01s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fixture dipanggil seperti fungsi biasa, `menu()`, dan pytest menolaknya dengan pesan bahwa fixture tidak dimaksudkan untuk dipanggil langsung, melainkan diminta sebagai parameter. Perbaikannya menambah `menu` sebagai parameter uji, lalu memakai `menu["KP-01"]` tanpa tanda kurung.',
      ),
      code(
        'python',
        `
        import pytest

        from pesanan import Pesanan


        @pytest.fixture(scope="module")
        def pesanan_bersama() -> Pesanan:
            return Pesanan(3)


        def test_tambah_kopi(pesanan_bersama: Pesanan) -> None:
            pesanan_bersama.tambah("KP-01")
            assert pesanan_bersama.item == {"KP-01": 1}


        def test_pesanan_masih_kosong(pesanan_bersama: Pesanan) -> None:
            assert pesanan_bersama.item == {}
        `,
        { filename: 'test_modul.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_modul.py
        .F                                                                       [100%]
        =================================== FAILURES ===================================
        __________________________ test_pesanan_masih_kosong ___________________________

        pesanan_bersama = Pesanan(meja=3, item={'KP-01': 1})

            def test_pesanan_masih_kosong(pesanan_bersama: Pesanan) -> None:
        >       assert pesanan_bersama.item == {}
        E       AssertionError: assert {'KP-01': 1} == {}
        E
        E         Left contains 1 more item:
        E         {'KP-01': 1}
        E         Use -v to get more diff

        test_modul.py:17: AssertionError
        =========================== short test summary info ============================
        FAILED test_modul.py::test_pesanan_masih_kosong - AssertionError: assert {'KP-01': 1} == {}
        1 failed, 1 passed in 0.04s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`scope="module"` membuat fixture dibuat sekali untuk seluruh file uji, bukan sekali per uji. Dokumentasi pytest menyebut pilihan ini untuk persiapan yang mahal, seperti koneksi jaringan. Untuk data yang bisa diubah, akibatnya uji saling memengaruhi. Uji pertama menambah kopi, dan uji kedua menerima pesanan yang sama, yang tidak lagi kosong. Uji yang lulus atau gagal tergantung urutannya adalah uji yang tidak bisa dipercaya, jadi pakai scope bawaan untuk data yang bisa diubah.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Fixture "menu" called directly`',
            'Fixture dipanggil seperti fungsi',
            'Minta fixture sebagai parameter uji',
          ],
          [
            "`fixture '...' not found`",
            'Nama parameter salah ketik, atau fixture ada di file lain',
            'Samakan nama, atau pindahkan fixture ke `conftest.py`',
          ],
          [
            'Uji lulus sekali lalu gagal di run berikutnya',
            'Uji mengubah file atau data sungguhan',
            'Pakai `tmp_path` untuk setiap file',
          ],
          [
            'Uji gagal hanya bila dijalankan bersama uji lain',
            'Fixture ber-scope luas dipakai untuk data yang diubah',
            'Pakai scope bawaan, yaitu function',
          ],
          [
            'Tulisan `print` di fixture tidak tampil',
            'pytest menangkap keluaran secara bawaan',
            'Jalankan dengan `-s`, atau baca di 4.4',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyalin persiapan yang sama ke setiap uji',
            'Setiap uji jadi berdiri sendiri',
            'Perubahan data harus diulang di banyak tempat, dan satu yang terlewat membuat uji gagal',
          ],
          [
            'Memakai file data sungguhan di uji',
            'Itu data yang dipakai program',
            'Uji tidak bisa diulang dan merusak data yang dijaganya',
          ],
          [
            'Memberi `scope="session"` supaya uji cepat',
            'Fixture dibuat sekali saja',
            'Uji saling memengaruhi bila datanya diubah',
          ],
          [
            'Menaruh teardown di akhir fungsi uji',
            'Urutannya terlihat sama',
            'Teardown dilewati saat uji gagal, sedangkan teardown sesudah `yield` tetap berjalan',
          ],
        ],
      ),
      p(
        'Baris kedua tabel adalah pelajaran studi kasus. Uji yang baik bisa dijalankan berapa kali pun dengan hasil yang sama, dalam urutan apa pun, dan tidak meninggalkan jejak. `tmp_path` dan fixture dengan scope bawaan adalah dua alat utama untuk memenuhi syarat itu.',
      ),
      callout(
        'info',
        'Fixture bawaan lain',
        'Daftar available fixtures di sub-bab 4.1 memperlihatkan fixture bawaan pytest. Selain `tmp_path`, sub-bab 4.4 memakai `monkeypatch`, `capsys`, dan `caplog`.',
      ),

      references(
        {
          label: 'pytest: How to use fixtures',
          href: 'https://docs.pytest.org/en/stable/how-to/fixtures.html',
          source: 'pytest',
        },
        {
          label: 'pytest: About fixtures',
          href: 'https://docs.pytest.org/en/stable/explanation/fixtures.html',
          source: 'pytest',
        },
        {
          label: 'pytest: Yield fixtures',
          href: 'https://docs.pytest.org/en/stable/how-to/fixtures.html#yield-fixtures-recommended',
          source: 'pytest',
        },
        {
          label: 'pytest: Fixture scopes',
          href: 'https://docs.pytest.org/en/stable/how-to/fixtures.html#fixture-scopes',
          source: 'pytest',
        },
        {
          label: 'pytest: The tmp_path fixture',
          href: 'https://docs.pytest.org/en/stable/how-to/tmp_path.html#the-tmp-path-fixture',
          source: 'pytest',
        },
      ),
    ],
  ),
  written(
    'parametrize-dan-raises',
    'Parametrize, pytest.raises, dan approx',
    13,
    'Menjalankan satu uji dengan banyak data lewat pytest.mark.parametrize beserta id yang mudah dibaca, memeriksa exception dan pesannya dengan pytest.raises dan match, membandingkan float dengan pytest.approx, menumpuk parametrize, lalu menemukan bug jumlah nol dan minus di Transaksi.dari_baris dari program laporan Python Menengah.',
    [
      p(
        'Aturan diskon member punya beberapa titik yang perlu diuji, di bawah batas, tepat di batas, dan di atasnya. Menulis satu fungsi uji untuk setiap angka membuat file uji penuh fungsi yang hampir kembar. Menaruh semua angka dalam satu perulangan di satu uji terasa lebih ringkas, tetapi Dimas segera menemukan masalahnya.',
      ),
      p(
        'pytest menyediakan `parametrize` untuk menjalankan satu fungsi uji dengan banyak data, `pytest.raises` untuk memeriksa bahwa sebuah exception memang muncul, dan `pytest.approx` untuk membandingkan float. Ketiganya melengkapi alat dari sub-bab 4.1 dan 4.2, dan studi kasus sub-bab ini memakainya untuk menemukan bug di program laporan yang sudah dipakai berminggu-minggu.',
      ),

      terms(
        {
          term: '`pytest.mark.parametrize`',
          meaning:
            'Decorator pytest yang menjalankan satu fungsi uji beberapa kali, sekali untuk setiap kumpulan data. Setiap kumpulan dilaporkan sebagai uji tersendiri.',
        },
        {
          term: 'id uji',
          meaning:
            'Label di kurung siku sesudah nama uji, seperti `[50000-5000]`. pytest membuatnya dari datanya, dan `pytest.param(..., id=...)` menggantinya dengan nama yang lebih jelas.',
        },
        {
          term: '`pytest.raises`',
          meaning:
            'Context manager yang dokumentasinya sebut untuk memeriksa exception. Uji gagal bila exception yang disebut tidak muncul di dalam blok `with`.',
        },
        {
          term: '`pytest.approx`',
          meaning:
            'Pembanding angka dengan toleransi, untuk float yang tidak bisa dibandingkan persis karena cara komputer menyimpannya.',
        },
      ),

      h2('1. Banyak angka dalam satu uji'),
      code(
        'python',
        `
        """Fungsi hitungan kasir Kopi Pagi."""


        def diskon_member(total: int) -> int:
            """Diskon 10 persen untuk belanja member mulai 50.000."""
            if total < 50_000:
                return 0
            return total * 10 // 100


        def rata_rata(harga: list[int]) -> float:
            return sum(harga) / len(harga)
        `,
        { filename: 'kasir.py' },
      ),
      code(
        'python',
        `
        from kasir import diskon_member


        def test_diskon_semua_batas() -> None:
            for total, diskon in [(49_999, 0), (50_000, 5000), (60_000, 6100), (75_000, 7500)]:
                assert diskon_member(total) == diskon
        `,
        { filename: 'test_loop.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_loop.py
        F                                                                        [100%]
        =================================== FAILURES ===================================
        ___________________________ test_diskon_semua_batas ____________________________

            def test_diskon_semua_batas() -> None:
                for total, diskon in [(49_999, 0), (50_000, 5000), (60_000, 6100), (75_000, 7500)]:
        >           assert diskon_member(total) == diskon
        E           assert 6000 == 6100
        E            +  where 6000 = diskon_member(60000)

        test_loop.py:6: AssertionError
        =========================== short test summary info ============================
        FAILED test_loop.py::test_diskon_semua_batas - assert 6000 == 6100
        1 failed in 0.06s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Harapan 6100 untuk belanja 60.000 sengaja salah, karena diskon 10 persen dari 60.000 adalah 6000, untuk melihat apa yang terjadi saat satu data gagal. Uji berhenti di data itu, sehingga data 75.000 sesudahnya tidak pernah diperiksa. Laporannya juga hanya menyebut nama fungsi uji, sehingga di uji dengan puluhan data, kamu harus menebak data mana yang gagal dari nilainya saja.',
      ),

      h2('2. parametrize'),
      code(
        'python',
        `
        import pytest

        from kasir import diskon_member


        @pytest.mark.parametrize(
            "total, diskon",
            [(49_999, 0), (50_000, 5000), (60_000, 6100), (75_000, 7500)],
        )
        def test_diskon_member(total: int, diskon: int) -> None:
            assert diskon_member(total) == diskon
        `,
        { filename: 'test_diskon.py' },
      ),
      code(
        'text',
        `
        $ pytest -v --no-header test_diskon.py
        ============================= test session starts ==============================
        collected 4 items

        test_diskon.py::test_diskon_member[49999-0] PASSED                       [ 25%]
        test_diskon.py::test_diskon_member[50000-5000] PASSED                    [ 50%]
        test_diskon.py::test_diskon_member[60000-6100] FAILED                    [ 75%]
        test_diskon.py::test_diskon_member[75000-7500] PASSED                    [100%]

        =================================== FAILURES ===================================
        ________________________ test_diskon_member[60000-6100] ________________________

        total = 60000, diskon = 6100

            @pytest.mark.parametrize(
                "total, diskon",
                [(49_999, 0), (50_000, 5000), (60_000, 6100), (75_000, 7500)],
            )
            def test_diskon_member(total: int, diskon: int) -> None:
        >       assert diskon_member(total) == diskon
        E       assert 6000 == 6100
        E        +  where 6000 = diskon_member(60000)

        test_diskon.py:11: AssertionError
        =========================== short test summary info ============================
        FAILED test_diskon.py::test_diskon_member[60000-6100] - assert 6000 == 6100
        ========================= 1 failed, 3 passed in 0.04s ==========================
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi pytest menjelaskan `parametrize` dengan dua argumen, nama-nama parameter dalam satu teks yang dipisah koma, dan list berisi tuple data. Fungsi uji dijalankan sekali untuk setiap tuple, dengan isi tuple diberikan ke parameter bernama sama. Kini setiap data menjadi uji tersendiri. Data yang salah gagal sendiri, dan data 75.000 tetap diperiksa dan lulus. Id di kurung siku, seperti `[60000-6100]`, menunjuk langsung data yang gagal, dan bagian FAILURES juga mencetak nilai parameternya.',
      ),

      h2('3. Id yang mudah dibaca'),
      code(
        'python',
        `
        import pytest

        from kasir import diskon_member


        @pytest.mark.parametrize(
            "total, diskon",
            [
                pytest.param(49_999, 0, id="di-bawah-batas"),
                pytest.param(50_000, 5000, id="tepat-di-batas"),
                pytest.param(60_000, 6000, id="di-atas-batas"),
            ],
        )
        def test_diskon_member(total: int, diskon: int) -> None:
            assert diskon_member(total) == diskon
        `,
        { filename: 'test_diskon.py' },
      ),
      code(
        'text',
        `
        $ pytest -v --no-header test_diskon.py
        ============================= test session starts ==============================
        collected 3 items

        test_diskon.py::test_diskon_member[di-bawah-batas] PASSED                [ 33%]
        test_diskon.py::test_diskon_member[tepat-di-batas] PASSED                [ 66%]
        test_diskon.py::test_diskon_member[di-atas-batas] PASSED                 [100%]

        ============================== 3 passed in 0.01s ===============================
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`pytest.param` membungkus satu kumpulan data dan memberinya id. Nama seperti `tepat-di-batas` menjelaskan alasan data itu ada, sesuatu yang tidak terlihat dari angka 50000. Saat uji ini gagal kelak, laporannya langsung menyebut aturan mana yang dilanggar. Harapan yang salah tadi juga sudah dibetulkan menjadi 6000.',
      ),

      h2('4. Memeriksa exception dengan pytest.raises'),
      code(
        'python',
        `
        """Satu baris ekspor kasir, sama dengan program laporan Python Menengah."""
        import re
        from collections.abc import Mapping
        from dataclasses import dataclass
        from datetime import datetime
        from zoneinfo import ZoneInfo

        WIB = ZoneInfo("Asia/Jakarta")
        POLA_KODE = re.compile(r"[A-Z]{2}-\\d{2}")


        @dataclass(frozen=True)
        class Transaksi:
            id: str
            waktu: datetime
            kode: str
            jumlah: int

            @classmethod
            def dari_baris(cls, baris: Mapping[str, str]) -> Transaksi:
                if not POLA_KODE.fullmatch(baris["kode"]):
                    raise ValueError(f"kode {baris['kode']!r} tidak berbentuk XX-00")
                return cls(
                    id=baris["id"],
                    waktu=datetime.fromisoformat(baris["waktu"]).astimezone(WIB),
                    kode=baris["kode"],
                    jumlah=int(baris["jumlah"]),
                )
        `,
        { filename: 'transaksi.py' },
      ),
      code(
        'python',
        `
        import pytest

        from transaksi import Transaksi

        WAKTU = "2026-11-21T00:05:00+00:00"


        def test_kode_kecil_ditolak() -> None:
            with pytest.raises(ValueError, match="tidak berbentuk XX-00"):
                Transaksi.dari_baris({"id": "T1", "waktu": WAKTU, "kode": "kp-01", "jumlah": "2"})


        def test_pesan_menyebut_kodenya() -> None:
            with pytest.raises(ValueError) as info:
                Transaksi.dari_baris({"id": "T1", "waktu": WAKTU, "kode": "KP-1", "jumlah": "2"})
            assert "'KP-1'" in str(info.value)
        `,
        { filename: 'test_transaksi.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_transaksi.py
        ..                                                                       [100%]
        2 passed in 0.02s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`transaksi.py` berisi `Transaksi` yang sama dengan program laporan Python Menengah. `pytest.raises(ValueError)` dipakai sebagai context manager, dan uji gagal bila blok di dalamnya tidak memunculkan `ValueError`. Dokumentasinya menyebut argumen `match` dicocokkan dengan `re.search` pada teks exception, regular expression dari sub-bab 5.2 Python Menengah, sehingga cukup potongan pesannya.',
      ),
      p(
        'Uji kedua memakai bentuk `as info` untuk membaca exception yang tertangkap. Dokumentasinya menyebut `info` adalah `ExceptionInfo`, dengan atribut `value` berisi objek exception itu sendiri. Dokumentasi yang sama juga mengingatkan bahwa `pytest.raises` ikut menangkap turunan jenis yang disebut, sama seperti `except`.',
      ),

      h2('5. Membandingkan float dengan approx'),
      code(
        'python',
        `
        import pytest

        from kasir import rata_rata


        def test_rata_rata_tepat() -> None:
            assert rata_rata([18000, 15000, 22000]) == 18333.33


        def test_rata_rata_mendekati() -> None:
            assert rata_rata([18000, 15000, 22000]) == pytest.approx(18333.33, abs=0.01)
        `,
        { filename: 'test_rata.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_rata.py
        F.                                                                       [100%]
        =================================== FAILURES ===================================
        _____________________________ test_rata_rata_tepat _____________________________

            def test_rata_rata_tepat() -> None:
        >       assert rata_rata([18000, 15000, 22000]) == 18333.33
        E       assert 18333.333333333332 == 18333.33
        E        +  where 18333.333333333332 = rata_rata([18000, 15000, 22000])

        test_rata.py:7: AssertionError
        =========================== short test summary info ============================
        FAILED test_rata.py::test_rata_rata_tepat - assert 18333.333333333332 == 18333.33
        1 failed, 1 passed in 0.04s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Rata-rata tiga harga adalah 18333,333 dan seterusnya, sehingga tidak pernah sama persis dengan 18333,33. Dokumentasi `pytest.approx` mencontohkan masalah yang sama dengan `0.1 + 0.2 == 0.3` yang bernilai False, akibat cara float disimpan. `approx(18333.33, abs=0.01)` menerima selisih sampai 0,01, toleransi yang masuk akal untuk rupiah. Tanpa `abs`, `approx` memakai toleransi relatif bawaannya.',
      ),

      h2('Coba sendiri'),
      p('Tebak berapa uji yang dijalankan dari satu fungsi berikut.'),
      code(
        'python',
        `
        import pytest


        @pytest.mark.parametrize("jumlah", [1, 2])
        @pytest.mark.parametrize("harga", [18000, 15000, 22000])
        def test_subtotal_positif(harga: int, jumlah: int) -> None:
            assert harga * jumlah > 0
        `,
        { filename: 'test_coba.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_coba.py
        ......                                                                   [100%]
        6 passed in 0.01s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi pytest menyebut `parametrize` yang ditumpuk menghasilkan semua kombinasi. Tiga harga kali dua jumlah memberi enam uji. Kombinasi tumbuh cepat, sehingga tumpukan parametrize cocok untuk beberapa nilai di setiap parameter, bukan puluhan.',
      ),

      h2('Rangkuman'),
      ul(
        '`@pytest.mark.parametrize("a, b", [...])` menjalankan satu fungsi uji untuk setiap tuple data, masing-masing sebagai uji tersendiri.',
        '`pytest.param(..., id="nama")` memberi setiap data nama yang menjelaskan alasannya.',
        '`with pytest.raises(Jenis, match="pesan"):` memeriksa exception beserta pesannya, dan gagal bila exception tidak muncul.',
        '`pytest.approx` membandingkan float dengan toleransi.',
        'Parametrize yang ditumpuk menjalankan semua kombinasi datanya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas memakai parametrize untuk menguji semua jumlah yang seharusnya ditolak `Transaksi.dari_baris`, bukan hanya teks dua yang sudah ada di ekspor contoh Python Menengah.',
      ),
      code(
        'python',
        `
        import pytest

        from transaksi import Transaksi

        WAKTU = "2026-11-21T00:05:00+00:00"


        @pytest.mark.parametrize("jumlah", ["dua", "0", "-1", "2.5"])
        def test_jumlah_tidak_sah_ditolak(jumlah: str) -> None:
            with pytest.raises(ValueError):
                Transaksi.dari_baris({"id": "T1", "waktu": WAKTU, "kode": "KP-01", "jumlah": jumlah})
        `,
        { filename: 'test_jumlah.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_jumlah.py
        .FF.                                                                     [100%]
        =================================== FAILURES ===================================
        _______________________ test_jumlah_tidak_sah_ditolak[0] _______________________

        jumlah = '0'

            @pytest.mark.parametrize("jumlah", ["dua", "0", "-1", "2.5"])
            def test_jumlah_tidak_sah_ditolak(jumlah: str) -> None:
        >       with pytest.raises(ValueError):
                     ^^^^^^^^^^^^^^^^^^^^^^^^^
        E       Failed: DID NOT RAISE ValueError

        test_jumlah.py:10: Failed
        ______________________ test_jumlah_tidak_sah_ditolak[-1] _______________________

        jumlah = '-1'

            @pytest.mark.parametrize("jumlah", ["dua", "0", "-1", "2.5"])
            def test_jumlah_tidak_sah_ditolak(jumlah: str) -> None:
        >       with pytest.raises(ValueError):
                     ^^^^^^^^^^^^^^^^^^^^^^^^^
        E       Failed: DID NOT RAISE ValueError

        test_jumlah.py:10: Failed
        =========================== short test summary info ============================
        FAILED test_jumlah.py::test_jumlah_tidak_sah_ditolak[0] - Failed: DID NOT RAISE ValueError
        FAILED test_jumlah.py::test_jumlah_tidak_sah_ditolak[-1] - Failed: DID NOT RAISE ValueError
        2 failed, 2 passed in 0.05s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua data gagal dengan DID NOT RAISE ValueError. Jumlah nol dan minus satu diterima begitu saja, karena `int` mengubah keduanya menjadi angka tanpa protes, dan program laporan tidak pernah memeriksa bahwa jumlahnya positif. Satu transaksi dengan jumlah minus dari mesin kasir yang rusak akan diam-diam mengurangi total penjualan harian. Bug ini lolos berminggu-minggu karena tidak ada contoh data yang memancingnya.',
      ),
      code(
        'python',
        `
        """Satu baris ekspor kasir, sama dengan program laporan Python Menengah."""
        import re
        from collections.abc import Mapping
        from dataclasses import dataclass
        from datetime import datetime
        from zoneinfo import ZoneInfo

        WIB = ZoneInfo("Asia/Jakarta")
        POLA_KODE = re.compile(r"[A-Z]{2}-\\d{2}")


        @dataclass(frozen=True)
        class Transaksi:
            id: str
            waktu: datetime
            kode: str
            jumlah: int

            @classmethod
            def dari_baris(cls, baris: Mapping[str, str]) -> Transaksi:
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
        `,
        { filename: 'transaksi.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_jumlah.py test_transaksi.py
        ......                                                                   [100%]
        6 passed in 0.01s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perbaikannya memeriksa jumlah setelah diubah menjadi angka, dan memunculkan `ValueError` dengan pesan yang menyebut jumlahnya. Karena jenisnya tetap `ValueError`, baris rusak seperti ini otomatis dilewati dengan peringatan oleh `baca_transaksi`, tanpa mengubah kode lain. Kedua file uji kini lulus. Sub-bab 4.5 menerapkan perbaikan yang sama ke program laporan lengkap.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        import pytest

        from kasir import diskon_member


        @pytest.mark.parametrize("total, diskon", [(49_999, 0), (50_000, 5000)])
        def test_diskon_member(total: int, potongan: int) -> None:
            assert diskon_member(total) == potongan
        `,
        { filename: 'test_nama.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_nama.py

        ==================================== ERRORS ====================================
        ________________________ ERROR collecting test_nama.py _________________________
        In test_nama.py::test_diskon_member: function uses no argument 'diskon'
        =========================== short test summary info ============================
        ERROR test_nama.py - Failed: In test_nama.py::test_diskon_member: function uses no argument 'dis...
        !!!!!!!!!!!!!!!!!!!! Interrupted: 1 error during collection !!!!!!!!!!!!!!!!!!!!
        1 error in 0.08s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Nama di `parametrize` adalah total dan diskon, sedangkan parameter fungsi ujinya total dan potongan. pytest menolaknya saat mengumpulkan uji, dengan pesan bahwa fungsi tidak memakai argumen diskon. Nama di teks parametrize harus sama persis dengan nama parameter fungsi.',
      ),
      code(
        'python',
        `
        import pytest

        from transaksi import Transaksi


        def test_kode_kecil_ditolak() -> None:
            with pytest.raises(ValueError, match="kode tidak sah"):
                Transaksi.dari_baris(
                    {"id": "T1", "waktu": "2026-11-21T00:05:00+00:00", "kode": "kp-01", "jumlah": "2"}
                )
        `,
        { filename: 'test_match.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_match.py
        F                                                                        [100%]
        =================================== FAILURES ===================================
        ___________________________ test_kode_kecil_ditolak ____________________________

            def test_kode_kecil_ditolak() -> None:
        >       with pytest.raises(ValueError, match="kode tidak sah"):
                     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        E       AssertionError: Regex pattern did not match.
        E         Expected regex: 'kode tidak sah'
        E         Actual message: "kode 'kp-01' tidak berbentuk XX-00"

        test_match.py:7: AssertionError
        =========================== short test summary info ============================
        FAILED test_match.py::test_kode_kecil_ditolak - AssertionError: Regex pattern did not match.
        1 failed in 0.04s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`ValueError` memang muncul, tetapi pesannya tidak mengandung teks kode tidak sah, sehingga uji gagal dengan Regex pattern did not match. pytest memperlihatkan pola yang dicari dan pesan yang sebenarnya, sehingga perbaikannya tinggal memilih potongan pesan yang benar. Ingat juga bahwa `match` adalah regular expression, sehingga tanda seperti titik dan kurung punya arti khusus.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Failed: DID NOT RAISE ValueError`',
            'Kode tidak memunculkan exception yang diharapkan',
            'Periksa kodenya, sering ini bug sungguhan',
          ],
          [
            '`Regex pattern did not match.`',
            'Pesan exception tidak mengandung teks di `match`',
            'Pakai potongan pesan yang benar',
          ],
          [
            "`function uses no argument '...'`",
            'Nama di parametrize beda dengan nama parameter',
            'Samakan kedua nama',
          ],
          [
            '`assert 18333.333333333332 == 18333.33`',
            'Float dibandingkan persis',
            '`pytest.approx(..., abs=0.01)`',
          ],
          [
            'Hanya data pertama yang gagal dilaporkan',
            'Banyak data diperiksa dalam satu perulangan',
            'Pakai `parametrize`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menguji exception dengan `try` dan `except` di dalam uji',
            'Begitulah exception ditangkap di program',
            'Bila exception tidak muncul, uji tetap lulus diam-diam',
          ],
          [
            'Hanya menguji data yang seharusnya diterima',
            'Itu data yang dipakai sehari-hari',
            'Data rusak seperti jumlah minus tidak pernah diuji, seperti studi kasus',
          ],
          [
            'Memakai `pytest.raises(Exception)`',
            'Pasti tertangkap',
            'Bug lain seperti `TypeError` ikut dianggap lulus',
          ],
          [
            'Menulis `match` dengan pesan lengkap termasuk tanda kurung',
            'Pesannya disalin persis',
            'Tanda kurung dibaca sebagai bagian regular expression',
          ],
        ],
      ),
      p(
        'Baris kedua tabel adalah pelajaran terbesar studi kasus. Uji yang hanya memakai data baik membuktikan program bekerja saat semuanya wajar. Bug sungguhan bersembunyi di data yang tidak wajar, seperti nol, minus, kosong, dan teks di tempat angka. Parametrize membuat menambah data seperti itu cukup satu baris.',
      ),
      callout(
        'tip',
        'Mulai dari batas',
        'Untuk setiap aturan, uji tepat di batasnya, satu langkah di bawah, dan satu langkah di atas. Lalu tambahkan nilai yang tidak wajar. Lima atau enam data seperti itu biasanya menemukan lebih banyak bug daripada puluhan data acak.',
      ),

      references(
        {
          label: 'pytest: How to parametrize fixtures and test functions',
          href: 'https://docs.pytest.org/en/stable/how-to/parametrize.html',
          source: 'pytest',
        },
        {
          label: 'pytest.param',
          href: 'https://docs.pytest.org/en/stable/reference/reference.html#pytest.param',
          source: 'pytest',
        },
        {
          label: 'pytest: Assertions about expected exceptions',
          href: 'https://docs.pytest.org/en/stable/how-to/assert.html#assertions-about-expected-exceptions',
          source: 'pytest',
        },
        {
          label: 'pytest: Matching exception messages',
          href: 'https://docs.pytest.org/en/stable/how-to/assert.html#matching-exception-messages',
          source: 'pytest',
          note: 'match memakai re.search',
        },
        {
          label: 'pytest.approx',
          href: 'https://docs.pytest.org/en/stable/reference/reference.html#pytest-approx',
          source: 'pytest',
        },
        {
          label: 'Floating-Point Arithmetic: Issues and Limitations',
          href: 'https://docs.python.org/3.14/tutorial/floatingpoint.html',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'monkeypatch-dan-capture',
    'monkeypatch, capsys, dan caplog',
    12,
    'Mengganti fungsi yang memanggil server dengan versi palsu lewat monkeypatch.setattr, mengatur variabel environment dengan setenv dan delenv yang dibatalkan otomatis, membaca keluaran print dengan capsys dan catatan logging dengan caplog, lalu memperbaiki uji yang saling memengaruhi lewat os.environ dan patch yang dipasang di tempat yang salah.',
    [
      p(
        'Fungsi struk Kopi Pagi kini meminta harga ke server pusat. Di komputer Dimas, server itu tidak terjangkau, sehingga setiap uji yang mencetak struk gagal dengan `ConnectionError`, padahal yang ingin diuji hanya penjumlahan dan bentuk struknya. Fungsi lain membaca nama cabang dari variabel environment, dan ada juga yang hanya mencatat peringatan ke logging tanpa mengembalikan apa pun yang bisa diperiksa.',
      ),
      p(
        'Dokumentasi pytest menyebut fixture `monkeypatch` membantu mengubah atribut, item dict, atau variabel environment dengan aman, dan semua perubahannya dibatalkan setelah uji selesai. Dua fixture bawaan lain, `capsys` dan `caplog`, menangkap keluaran `print` dan catatan logging supaya bisa diperiksa. Ketiganya ada di daftar fixture bawaan yang muncul di sub-bab 4.1.',
      ),

      terms(
        {
          term: 'monkeypatch',
          meaning:
            'Mengganti sesuatu untuk sementara selama uji, misalnya fungsi yang memanggil server diganti fungsi palsu. Fixture `monkeypatch` membatalkan setiap penggantian setelah uji selesai.',
        },
        {
          term: 'fungsi palsu (fake)',
          meaning:
            'Fungsi pengganti yang memberi hasil tetap tanpa pekerjaan sungguhan, seperti mengambil harga dari dict alih-alih dari server.',
        },
        {
          term: '`capsys`',
          meaning:
            'Fixture yang menangkap stdout dan stderr. `capsys.readouterr()` memberi semua keluaran sejauh ini dalam atribut `out` dan `err`.',
        },
        {
          term: '`caplog`',
          meaning:
            'Fixture yang menangkap catatan logging selama uji, tersedia sebagai teks gabungan, daftar pesan, maupun objek `LogRecord`.',
        },
        {
          term: 'kebocoran antar-uji',
          meaning:
            'Perubahan keadaan oleh satu uji, seperti variabel environment, yang terbawa ke uji berikutnya sehingga hasil uji bergantung pada urutannya.',
        },
      ),

      h2('1. Mengganti fungsi dengan monkeypatch.setattr'),
      code(
        'python',
        `
        """Struk dan pengaturan kasir Kopi Pagi."""
        import logging
        import os

        logger = logging.getLogger(__name__)


        def harga_dari_server(kode: str) -> int:
            """Minta harga ke server pusat, yang tidak terjangkau dari komputer uji."""
            raise ConnectionError("server pusat tidak terjangkau")


        def cetak_struk(item: dict[str, int]) -> int:
            total = 0
            for kode, jumlah in item.items():
                harga = harga_dari_server(kode)
                total += harga * jumlah
                print(f"{kode}  {jumlah} x {harga}")
            print(f"Total {total}")
            return total


        def nama_cabang() -> str:
            return os.environ.get("KOPI_CABANG", "Bogor")


        def baca_jumlah(teks: str) -> int | None:
            try:
                jumlah = int(teks)
            except ValueError:
                logger.warning("jumlah %r bukan angka", teks)
                return None
            logger.info("jumlah %d diterima", jumlah)
            return jumlah
        `,
        { filename: 'struk.py' },
      ),
      code(
        'python',
        `
        import pytest

        import struk

        HARGA = {"KP-01": 18000, "MK-05": 15000}


        def harga_palsu(kode: str) -> int:
            return HARGA[kode]


        def test_struk_tanpa_server() -> None:
            assert struk.cetak_struk({"KP-01": 2}) == 36000


        def test_struk_dengan_harga_palsu(
            monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]
        ) -> None:
            monkeypatch.setattr(struk, "harga_dari_server", harga_palsu)
            assert struk.cetak_struk({"KP-01": 2, "MK-05": 1}) == 51000
            keluaran = capsys.readouterr().out
            assert keluaran == "KP-01  2 x 18000\\nMK-05  1 x 15000\\nTotal 51000\\n"


        def test_server_kembali_asli() -> None:
            with pytest.raises(ConnectionError):
                struk.harga_dari_server("KP-01")
        `,
        { filename: 'test_struk.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_struk.py
        F..                                                                      [100%]
        =================================== FAILURES ===================================
        ___________________________ test_struk_tanpa_server ____________________________

            def test_struk_tanpa_server() -> None:
        >       assert struk.cetak_struk({"KP-01": 2}) == 36000
                       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

        test_struk.py:13:
        _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _
        struk.py:16: in cetak_struk
            harga = harga_dari_server(kode)
                    ^^^^^^^^^^^^^^^^^^^^^^^
        _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _

        kode = 'KP-01'

            def harga_dari_server(kode: str) -> int:
                """Minta harga ke server pusat, yang tidak terjangkau dari komputer uji."""
        >       raise ConnectionError("server pusat tidak terjangkau")
        E       ConnectionError: server pusat tidak terjangkau

        struk.py:10: ConnectionError
        =========================== short test summary info ============================
        FAILED test_struk.py::test_struk_tanpa_server - ConnectionError: server pusat tidak terjangkau
        1 failed, 2 passed in 0.05s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Uji pertama gagal karena memanggil server sungguhan, dan traceback-nya memperlihatkan jalur dari uji ke `cetak_struk` lalu ke `harga_dari_server`. Uji kedua memakai `monkeypatch.setattr(struk, "harga_dari_server", harga_palsu)`, yang mengganti atribut `harga_dari_server` milik modul `struk` dengan `harga_palsu` selama uji berjalan. `cetak_struk` memanggil `harga_dari_server` lewat modulnya, sehingga ia mendapat fungsi palsu dan struknya bisa diuji tanpa server.',
      ),
      p(
        'Uji ketiga membuktikan penggantiannya sudah dibatalkan. Fungsi asli yang memunculkan `ConnectionError` kembali, sesuai dokumentasi monkeypatch yang menyebut semua perubahan dibatalkan setelah uji selesai. Inilah bedanya dengan menulis `struk.harga_dari_server = harga_palsu` langsung, yang tetap berlaku untuk semua uji sesudahnya.',
      ),

      h2('2. Membaca keluaran print dengan capsys'),
      p(
        'Uji kedua di atas juga meminta `capsys`. Dokumentasinya menyebut `readouterr()` mengambil keluaran sejauh ini sebagai namedtuple dengan atribut `out` dan `err`, sementara penangkapan terus berjalan. Struk lengkap tiga baris dibandingkan sebagai satu teks, termasuk karakter baris baru di akhir setiap baris. Tanpa `capsys`, satu-satunya cara memeriksa struk adalah membacanya sendiri di layar.',
      ),

      h2('3. Variabel environment dengan setenv dan delenv'),
      code(
        'python',
        `
        import pytest

        from struk import nama_cabang


        def test_cabang_bawaan(monkeypatch: pytest.MonkeyPatch) -> None:
            monkeypatch.delenv("KOPI_CABANG", raising=False)
            assert nama_cabang() == "Bogor"


        def test_cabang_dari_env(monkeypatch: pytest.MonkeyPatch) -> None:
            monkeypatch.setenv("KOPI_CABANG", "Makassar")
            assert nama_cabang() == "Makassar"
        `,
        { filename: 'test_cabang.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_cabang.py
        ..                                                                       [100%]
        2 passed in 0.02s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`monkeypatch.setenv` mengisi variabel environment, dan `monkeypatch.delenv` menghapusnya, keduanya hanya selama uji. `raising=False` di `delenv` membuat pytest tidak protes bila variabelnya memang belum ada. Dengan begitu kedua uji bisa memeriksa kedua jalur `nama_cabang`, nilai dari environment dan nilai bawaan, tanpa bergantung pada environment komputer yang menjalankannya.',
      ),

      h2('4. Memeriksa logging dengan caplog'),
      code(
        'python',
        `
        import logging

        import pytest

        from struk import baca_jumlah


        def test_jumlah_bukan_angka_dicatat(caplog: pytest.LogCaptureFixture) -> None:
            assert baca_jumlah("dua") is None
            assert "bukan angka" in caplog.text
            assert caplog.records[0].levelname == "WARNING"


        def test_jumlah_diterima_dicatat(caplog: pytest.LogCaptureFixture) -> None:
            caplog.set_level(logging.INFO)
            assert baca_jumlah("3") == 3
            assert caplog.messages == ["jumlah 3 diterima"]
        `,
        { filename: 'test_log.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_log.py
        ..                                                                       [100%]
        2 passed in 0.02s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`caplog.text` berisi semua catatan sebagai satu teks, `caplog.records` berisi objek `LogRecord` lengkap dengan levelnya, dan `caplog.messages` berisi pesan yang sudah diisi argumennya. Peringatan WARNING tertangkap tanpa pengaturan apa pun. Catatan INFO baru tertangkap setelah `caplog.set_level(logging.INFO)`, karena level bawaan logging adalah WARNING, seperti di sub-bab 2.5 Python Menengah. Dokumentasi pytest menyebut level yang diubah ini dikembalikan otomatis setelah uji.',
      ),

      h2('Coba sendiri'),
      p('Tebak isi `pertama` dan `kedua` yang dicetak uji berikut.'),
      code(
        'python',
        `
        import pytest


        def test_dua_kali_baca(capsys: pytest.CaptureFixture[str]) -> None:
            print("Kopi susu")
            print("Latte")
            pertama = capsys.readouterr().out
            kedua = capsys.readouterr().out
            print(repr(pertama), repr(kedua))
        `,
        { filename: 'test_coba.py' },
      ),
      code(
        'text',
        `
        $ pytest -q -s test_coba.py
        'Kopi susu\\nLatte\\n' ''
        .
        1 passed in 0.01s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`readouterr` pertama mengambil kedua baris. Pembacaan kedua kosong, karena keluaran yang sudah dibaca tidak dikembalikan lagi, hanya keluaran baru sejak pembacaan sebelumnya. Contoh di dokumentasi `capsys` memakai sifat ini untuk memeriksa keluaran bertahap. Baris terakhir sendiri tampil di layar karena pilihan `-s`.',
      ),

      h2('Rangkuman'),
      ul(
        '`monkeypatch.setattr(modul, "nama", pengganti)` mengganti fungsi atau atribut selama satu uji.',
        '`monkeypatch.setenv` dan `delenv` mengatur variabel environment tanpa memengaruhi uji lain.',
        'Semua perubahan monkeypatch dibatalkan otomatis setelah uji selesai.',
        '`capsys.readouterr().out` memberi keluaran `print` sejak pembacaan terakhir.',
        '`caplog` menangkap catatan logging, dan `caplog.set_level` diperlukan untuk level di bawah WARNING.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebelum mengenal monkeypatch, Dimas mengatur variabel environment langsung lewat `os.environ` di dalam uji.',
      ),
      code(
        'python',
        `
        import os

        from struk import nama_cabang


        def test_cabang_makassar() -> None:
            os.environ["KOPI_CABANG"] = "Makassar"
            assert nama_cabang() == "Makassar"


        def test_cabang_bawaan_bogor() -> None:
            assert nama_cabang() == "Bogor"
        `,
        { filename: 'test_env_bocor.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_env_bocor.py
        .F                                                                       [100%]
        =================================== FAILURES ===================================
        ___________________________ test_cabang_bawaan_bogor ___________________________

            def test_cabang_bawaan_bogor() -> None:
        >       assert nama_cabang() == "Bogor"
        E       AssertionError: assert 'Makassar' == 'Bogor'
        E
        E         - Bogor
        E         + Makassar

        test_env_bocor.py:12: AssertionError
        =========================== short test summary info ============================
        FAILED test_env_bocor.py::test_cabang_bawaan_bogor - AssertionError: assert 'Makassar' == 'Bogor'
        1 failed, 1 passed in 0.04s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Uji kedua tidak menyentuh environment sama sekali, tetapi gagal karena uji pertama mengisi `KOPI_CABANG` dan tidak pernah mengembalikannya. Bila urutannya dibalik, keduanya lulus. Uji yang hasilnya bergantung pada urutan seperti ini sangat sulit dilacak, karena setiap uji terlihat benar bila dibaca sendiri.',
      ),
      p(
        'Perbaikannya sudah ada di bagian 3. Ganti `os.environ[...] = ...` dengan `monkeypatch.setenv`, dan pembatalan otomatisnya menjamin uji sesudahnya melihat environment seperti semula. Aturan yang sama berlaku untuk setiap keadaan bersama, seperti variabel global, atribut modul, dan isi dict konfigurasi, yang semuanya punya method pasangannya di monkeypatch.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from struk import harga_dari_server


        def subtotal_kode(kode: str, jumlah: int) -> int:
            return harga_dari_server(kode) * jumlah
        `,
        { filename: 'kasir.py' },
      ),
      code(
        'python',
        `
        import pytest

        import kasir
        import struk


        def test_subtotal_kode(monkeypatch: pytest.MonkeyPatch) -> None:
            monkeypatch.setattr(struk, "harga_dari_server", lambda kode: 18000)
            assert kasir.subtotal_kode("KP-01", 2) == 36000
        `,
        { filename: 'test_kasir.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_kasir.py
        F                                                                        [100%]
        =================================== FAILURES ===================================
        ______________________________ test_subtotal_kode ______________________________

        monkeypatch = <_pytest.monkeypatch.MonkeyPatch object at 0x738add6dde00>

            def test_subtotal_kode(monkeypatch: pytest.MonkeyPatch) -> None:
                monkeypatch.setattr(struk, "harga_dari_server", lambda kode: 18000)
        >       assert kasir.subtotal_kode("KP-01", 2) == 36000
                       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

        test_kasir.py:9:
        _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _
        kasir.py:5: in subtotal_kode
            return harga_dari_server(kode) * jumlah
                   ^^^^^^^^^^^^^^^^^^^^^^^
        _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _

        kode = 'KP-01'

            def harga_dari_server(kode: str) -> int:
                """Minta harga ke server pusat, yang tidak terjangkau dari komputer uji."""
        >       raise ConnectionError("server pusat tidak terjangkau")
        E       ConnectionError: server pusat tidak terjangkau

        struk.py:10: ConnectionError
        =========================== short test summary info ============================
        FAILED test_kasir.py::test_subtotal_kode - ConnectionError: server pusat tidak terjangkau
        1 failed in 0.04s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Uji ini mengganti `struk.harga_dari_server`, tetapi `kasir` tetap memanggil server sungguhan. Sebabnya ada di baris `from struk import harga_dari_server`. Baris itu membuat nama `harga_dari_server` milik modul `kasir` sendiri, menunjuk ke fungsi asli saat `kasir` di-import. Mengganti atribut di modul `struk` sesudahnya tidak mengubah nama milik `kasir`. Ganti nama di modul yang memakainya.',
      ),
      code(
        'python',
        `
        import pytest

        import kasir


        def test_subtotal_kode(monkeypatch: pytest.MonkeyPatch) -> None:
            monkeypatch.setattr(kasir, "harga_dari_server", lambda kode: 18000)
            assert kasir.subtotal_kode("KP-01", 2) == 36000
        `,
        { filename: 'test_kasir.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_kasir.py
        .                                                                        [100%]
        1 passed in 0.02s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      code(
        'python',
        `
        import pytest

        import struk


        def test_harga(monkeypatch: pytest.MonkeyPatch) -> None:
            monkeypatch.setattr(struk, "harga_server", lambda kode: 18000)
            assert struk.cetak_struk({"KP-01": 1}) == 18000
        `,
        { filename: 'test_nama.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_nama.py
        F                                                                        [100%]
        =================================== FAILURES ===================================
        __________________________________ test_harga __________________________________

        monkeypatch = <_pytest.monkeypatch.MonkeyPatch object at 0x78c0f0db9cd0>

            def test_harga(monkeypatch: pytest.MonkeyPatch) -> None:
        >       monkeypatch.setattr(struk, "harga_server", lambda kode: 18000)
        E       AttributeError: <module 'struk' from '/home/dimas/belajar-python/struk.py'> has no attribute 'harga_server'

        test_nama.py:7: AttributeError
        =========================== short test summary info ============================
        FAILED test_nama.py::test_harga - AttributeError: <module 'struk' from '/home/dimas/belajar-python/struk.py'>...
        1 failed in 0.04s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi monkeypatch menyebut parameter `raising` bernilai True secara bawaan, sehingga mengganti atribut yang tidak ada memunculkan `AttributeError`. Ini pengaman yang berguna. Tanpanya, salah ketik nama fungsi akan membuat atribut baru yang tidak dipakai siapa pun, dan fungsi aslinya tetap dipanggil.',
      ),
      code(
        'python',
        `
        from struk import baca_jumlah


        def test_jumlah_diterima_dicatat(caplog) -> None:
            assert baca_jumlah("3") == 3
            assert caplog.messages == ["jumlah 3 diterima"]
        `,
        { filename: 'test_level.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_level.py
        F                                                                        [100%]
        =================================== FAILURES ===================================
        _________________________ test_jumlah_diterima_dicatat _________________________

        caplog = <_pytest.logging.LogCaptureFixture object at 0x7b9f8f514980>

            def test_jumlah_diterima_dicatat(caplog) -> None:
                assert baca_jumlah("3") == 3
        >       assert caplog.messages == ["jumlah 3 diterima"]
        E       AssertionError: assert [] == ['jumlah 3 diterima']
        E
        E         Right contains one more item: 'jumlah 3 diterima'
        E         Use -v to get more diff

        test_level.py:6: AssertionError
        =========================== short test summary info ============================
        FAILED test_level.py::test_jumlah_diterima_dicatat - AssertionError: assert [] == ['jumlah 3 diterima']
        1 failed in 0.04s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`caplog.messages` kosong, karena catatan INFO tidak tertangkap di level bawaan WARNING. Tambahkan `caplog.set_level(logging.INFO)` di awal uji, seperti uji kedua di bagian 4.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Fungsi asli tetap dipanggil walau sudah di-patch',
            'Modul lain mengambil nama itu lewat `from ... import`',
            'Patch nama di modul yang memakainya',
          ],
          [
            "`AttributeError: <module 'struk' ...> has no attribute ...`",
            'Nama atribut yang di-patch salah ketik',
            'Samakan dengan nama di modulnya',
          ],
          [
            'Uji gagal hanya bila dijalankan sesudah uji lain',
            'Uji mengubah environment atau global tanpa mengembalikannya',
            '`monkeypatch.setenv`, `setattr`, `setitem`',
          ],
          [
            '`caplog.messages` kosong untuk catatan INFO',
            'Level bawaan logging adalah WARNING',
            '`caplog.set_level(logging.INFO)`',
          ],
          [
            '`readouterr()` kedua kosong',
            'Keluaran yang sudah dibaca tidak dikembalikan lagi',
            'Simpan hasil pembacaan pertama',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menugaskan fungsi palsu langsung, `struk.harga_dari_server = palsu`',
            'Hasilnya sama di uji itu',
            'Penggantian tidak pernah dibatalkan dan bocor ke uji lain',
          ],
          [
            'Mem-patch fungsi yang justru sedang diuji',
            'Ujinya jadi mudah lulus',
            'Yang diuji tinggal fungsi palsu, bukan kode sungguhan',
          ],
          [
            'Mengubah `os.environ` di dalam uji',
            'Itu cara biasa mengatur environment',
            'Nilainya tertinggal untuk uji berikutnya',
          ],
          [
            'Memeriksa keluaran dengan membacanya sendiri di layar',
            'Keluarannya terlihat benar',
            'Perubahan bentuk struk tidak pernah ketahuan secara otomatis',
          ],
        ],
      ),
      p(
        'Baris kedua tabel adalah batas penting monkeypatch. Ganti hanya bagian yang tidak bisa atau tidak boleh dijalankan saat uji, seperti server, waktu, dan environment. Bila yang diganti adalah logika yang sedang diuji, uji itu hanya membuktikan bahwa fungsi palsunya bekerja.',
      ),
      callout(
        'info',
        'unittest.mock',
        'Standard library juga punya `unittest.mock` untuk mengganti objek dan memeriksa bagaimana objek itu dipanggil. Untuk kebutuhan sehari-hari, monkeypatch dengan fungsi palsu sederhana biasanya cukup dan lebih mudah dibaca.',
      ),

      references(
        {
          label: 'pytest: How to monkeypatch/mock modules and environments',
          href: 'https://docs.pytest.org/en/stable/how-to/monkeypatch.html',
          source: 'pytest',
          note: 'Semua perubahan dibatalkan setelah uji',
        },
        {
          label: 'pytest: Monkeypatching environment variables',
          href: 'https://docs.pytest.org/en/stable/how-to/monkeypatch.html#monkeypatching-environment-variables',
          source: 'pytest',
        },
        {
          label: 'pytest: How to capture stdout/stderr output',
          href: 'https://docs.pytest.org/en/stable/how-to/capture-stdout-stderr.html',
          source: 'pytest',
        },
        {
          label: 'pytest: caplog fixture',
          href: 'https://docs.pytest.org/en/stable/how-to/logging.html#caplog-fixture',
          source: 'pytest',
        },
        {
          label: 'unittest.mock',
          href: 'https://docs.python.org/3.14/library/unittest.mock.html',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'praktik-uji-laporan',
    'Praktik: Suite Uji Program Laporan',
    17,
    'Menulis suite uji pytest untuk program laporan bertipe dari sub-bab 3.5, dengan perbaikan jumlah nol dan minus dari 4.3, fixture yang mengarahkan folder data ke tmp_path lewat monkeypatch, uji unit untuk setiap fungsi dan uji integrasi untuk main(argv) beserta capsys dan caplog, mypy --strict untuk program dan ujinya, lalu menandai bug kolom hilang dengan xfail strict.',
    [
      p(
        'Program laporan Kopi Pagi sudah bertipe sejak praktik 3.5, dan sub-bab 4.3 menemukan bahwa ia menerima jumlah nol dan minus. Uji yang dimilikinya masih `uji_laporan.py` dari praktik 5.4 Python Menengah, deretan `assert` yang berhenti di kegagalan pertama dan hanya menyentuh dua fungsi. Sebelum program itu dijadikan package di Bab 5, Dimas ingin setiap bagiannya punya uji yang bisa dijalankan dengan satu perintah.',
      ),
      p(
        'Praktik ini menutup Bab 4 dengan menulis suite uji lengkap, menepati janji praktik 5.4 Python Menengah bahwa pytest menggantikan `uji_laporan.py`. Semua alat dari sub-bab 4.1 sampai 4.4 terpakai, dan `main` yang menerima `argv` sejak praktik 3.5 membuat program itu bisa diuji dari ujung ke ujung tanpa mengetik di command line.',
      ),

      terms(
        {
          term: 'uji unit (unit test)',
          meaning:
            'Uji untuk satu fungsi secara terpisah, dengan masukan buatan dan hasil yang dihitung dengan tangan, seperti uji untuk `ringkas` dan `format_rupiah`.',
        },
        {
          term: 'uji integrasi (integration test)',
          meaning:
            'Uji untuk beberapa bagian yang bekerja bersama, di sini `main` yang membaca file, meringkas, lalu menulis laporan.',
        },
        {
          term: 'suite uji (test suite)',
          meaning:
            'Kumpulan semua uji sebuah program, yang dijalankan bersama dengan satu perintah `pytest`.',
        },
        {
          term: '`xfail`',
          meaning:
            'Penanda pytest untuk uji yang diketahui akan gagal, misalnya karena bug yang belum diperbaiki. Dokumentasinya menyebut uji itu tetap dijalankan tetapi tidak dilaporkan sebagai kegagalan.',
        },
      ),

      h2('1. Rancangan suite'),
      table(
        ['File', 'Isinya', 'Alat dari sub-bab'],
        [
          ['`conftest.py`', 'Fixture `menu` dan `folder_kerja`, folder data sementara', '4.2, 4.4'],
          ['`test_laporan.py`', 'Uji unit untuk setiap fungsi, termasuk baris rusak', '4.1, 4.3'],
          ['`test_main.py`', 'Uji integrasi `main(argv)`, keluaran, catatan, dan exit', '4.4'],
        ],
      ),
      p(
        'Uji unit dipisah dari uji integrasi. Uji unit cepat dan menunjuk letak kesalahan dengan tepat, sedangkan uji integrasi membuktikan semua bagian benar-benar tersambung, termasuk membaca file dan menulis laporan. Keduanya saling melengkapi, dan file yang terpisah membuat keduanya bisa dijalankan sendiri.',
      ),

      h2('2. Program yang diuji'),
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
      p(
        'Program ini sama dengan hasil praktik 3.5, ditambah satu perbaikan dari studi kasus 4.3 di `Transaksi.dari_baris`. Jumlah diubah menjadi angka lebih dulu, lalu jumlah nol atau minus ditolak dengan `ValueError`. Karena jenis exception-nya sama dengan baris rusak lain, `baca_transaksi` otomatis melewatinya dengan peringatan tanpa perubahan apa pun.',
      ),

      h2('3. Fixture bersama'),
      code(
        'python',
        `
        import json
        from dataclasses import asdict
        from pathlib import Path

        import pytest

        import laporan
        from laporan import Menu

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
            """Folder data sementara, dipakai laporan sebagai pengganti folder program."""
            data = tmp_path / "data"
            data.mkdir()
            (data / "menu.json").write_text(json.dumps([asdict(m) for m in MENU]), encoding="utf-8")
            (data / "transaksi-2026-11-21.csv").write_text(EKSPOR, encoding="utf-8")
            monkeypatch.setattr(laporan, "FOLDER", tmp_path)
            return tmp_path
        `,
        { filename: 'conftest.py' },
      ),
      p(
        '`folder_kerja` menyiapkan folder data lengkap di `tmp_path`, menu dalam JSON dan ekspor transaksi berisi tiga baris sah dan tiga baris yang seharusnya ditolak, termasuk jumlah nol. Lalu `monkeypatch.setattr(laporan, "FOLDER", tmp_path)` mengarahkan program ke folder itu. `main` membaca `FOLDER` dari modul `laporan` setiap kali dipanggil, sehingga penggantian ini benar-benar dipakai, pelajaran dari bagian Saat error-nya muncul di sub-bab 4.4.',
      ),
      p(
        'Menu ditulis sekali sebagai daftar `Menu`, lalu diubah menjadi JSON dengan `asdict` dari sub-bab 4.5 Python Menengah, sehingga isi file dan fixture `menu` tidak mungkin berbeda.',
      ),

      h2('4. Uji unit'),
      code(
        'python',
        `
        from collections import Counter
        from datetime import date, datetime

        import pytest

        from laporan import WIB, Menu, Ringkasan, Transaksi, data_json, format_rupiah, ringkas, teks_laporan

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
        { filename: 'test_laporan.py' },
      ),
      p(
        '`baris` membuat satu baris CSV yang sah, dan argumen keyword-nya mengganti kolom tertentu lewat operator gabung dict. Uji baris rusak memakai parametrize dengan id yang menyebut alasannya, termasuk `jumlah-nol` dan `jumlah-minus` yang menjaga perbaikan dari 4.3 supaya tidak hilang diam-diam. `match` memeriksa bahwa setiap penolakan memberi pesan yang tepat, bukan sekadar `ValueError` apa saja.',
      ),
      p(
        'Fixture `ringkasan` ditulis di file uji ini sendiri, karena hanya dipakai di sini, dan ia memakai fixture `menu` dari `conftest.py`. Ringkasannya dihitung dengan tangan seperti di praktik 5.4 Python Menengah, dua kopi susu dan satu roti bakar, 51000, semuanya di jam 07.',
      ),

      h2('5. Uji integrasi untuk main'),
      code(
        'python',
        `
        import json
        from pathlib import Path

        import pytest

        from laporan import main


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
        `,
        { filename: 'test_main.py' },
      ),
      code(
        'text',
        `
        $ pytest -v --no-header
        ============================= test session starts ==============================
        collected 16 items

        test_laporan.py::test_baris_sah_menjadi_transaksi PASSED                 [  6%]
        test_laporan.py::test_baris_rusak_ditolak[kode-kecil] PASSED             [ 12%]
        test_laporan.py::test_baris_rusak_ditolak[jumlah-teks] PASSED            [ 18%]
        test_laporan.py::test_baris_rusak_ditolak[jumlah-nol] PASSED             [ 25%]
        test_laporan.py::test_baris_rusak_ditolak[jumlah-minus] PASSED           [ 31%]
        test_laporan.py::test_baris_rusak_ditolak[waktu-salah] PASSED            [ 37%]
        test_laporan.py::test_ringkas PASSED                                     [ 43%]
        test_laporan.py::test_teks_laporan PASSED                                [ 50%]
        test_laporan.py::test_data_json PASSED                                   [ 56%]
        test_laporan.py::test_format_rupiah[0-0] PASSED                          [ 62%]
        test_laporan.py::test_format_rupiah[999-999] PASSED                      [ 68%]
        test_laporan.py::test_format_rupiah[1250000-1.250.000] PASSED            [ 75%]
        test_main.py::test_laporan_json_ditulis PASSED                           [ 81%]
        test_main.py::test_baris_rusak_diperingatkan PASSED                      [ 87%]
        test_main.py::test_tanggal_tanpa_ekspor PASSED                           [ 93%]
        test_main.py::test_top_bukan_angka PASSED                                [100%]

        ============================== 16 passed in 0.04s ==============================
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Keenam belas uji lulus. Uji integrasi memanggil `main` dengan daftar argumen, seperti mengetik di command line, lalu memeriksa tiga hal yang dilihat pengguna sungguhan, file laporan yang ditulis, keluaran di layar lewat `capsys`, dan catatan peringatan lewat `caplog`. Catatan ketiga membuktikan baris jumlah nol kini dilewati dengan pesan dari perbaikan 4.3.',
      ),
      p(
        'Uji terakhir memeriksa salah pakai command line. argparse memanggil `sys.exit(2)`, sehingga `main` tidak pernah mengembalikan nilai, dan `pytest.raises(SystemExit)` menangkapnya. `info.value.code` berisi status keluarnya, 2, sama dengan yang dibuktikan di praktik 5.4 Python Menengah, dan pesan argparse dibaca dari stderr lewat `capsys`.',
      ),
      code(
        'text',
        `
        $ mypy --strict laporan.py conftest.py test_laporan.py test_main.py
        Success: no issues found in 4 source files
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'mypy memeriksa program dan ketiga file ujinya sekaligus, dan semuanya bersih di mode `--strict`. Anotasi fixture seperti `pytest.CaptureFixture[str]` dan `pytest.LogCaptureFixture` membuat isi uji ikut diperiksa, sehingga salah ketik nama atribut di uji pun ketahuan sebelum dijalankan.',
      ),

      h2('Coba sendiri'),
      p('Tebak berapa uji yang dijalankan dan berapa yang dilewati oleh perintah berikut.'),
      code(
        'text',
        `
        $ pytest -q -k "main and not json"
        ...                                                                      [100%]
        3 passed, 13 deselected in 0.01s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`-k "main and not json"` memilih uji yang namanya atau nama file-nya mengandung main tetapi tidak mengandung json. Keempat uji di `test_main.py` cocok dengan main, lalu `test_laporan_json_ditulis` dibuang karena mengandung json. Tiga dijalankan dan tiga belas dilewati.',
      ),

      h2('Rangkuman'),
      ul(
        'Pisahkan uji unit untuk setiap fungsi dari uji integrasi untuk alur lengkap seperti `main(argv)`.',
        'Fixture di `conftest.py` menyiapkan data di `tmp_path`, dan monkeypatch mengarahkan program ke sana.',
        'Uji integrasi memeriksa file yang ditulis, keluaran dengan `capsys`, catatan dengan `caplog`, dan exit dengan `pytest.raises(SystemExit)`.',
        'Setiap bug yang pernah ditemukan mendapat uji tersendiri supaya tidak kembali diam-diam.',
        'Jalankan mypy pada program dan ujinya bersama, dan tandai bug yang belum diperbaiki dengan `xfail` strict.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sub-bab 1.4 memperlihatkan mesin kasir versi baru yang menamai kolom jumlah sebagai qty. Dimas menulis uji untuk keadaan itu, dengan harapan program berhenti dengan pesan yang jelas dan status 1, seperti saat file tidak ditemukan.',
      ),
      code(
        'python',
        `
        from pathlib import Path

        from laporan import main


        def test_kolom_hilang_dilaporkan(folder_kerja: Path) -> None:
            ekspor = folder_kerja / "data" / "transaksi-2026-11-21.csv"
            ekspor.write_text("id,waktu,kode,qty\\nT001,2026-11-21T00:05:00+00:00,KP-01,2\\n", encoding="utf-8")
            assert main(["2026-11-21"]) == 1
        `,
        { filename: 'test_kolom.py' },
      ),
      code(
        'text',
        `
        $ pytest -q --tb=short test_kolom.py
        F                                                                        [100%]
        =================================== FAILURES ===================================
        _________________________ test_kolom_hilang_dilaporkan _________________________
        test_kolom.py:9: in test_kolom_hilang_dilaporkan
            assert main(["2026-11-21"]) == 1
                   ^^^^^^^^^^^^^^^^^^^^
        laporan.py:207: in main
            transaksi = baca_transaksi(folder_data / f"transaksi-{nama}.csv", menu)
                        ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        laporan.py:101: in baca_transaksi
            t = Transaksi.dari_baris(baris)
                ^^^^^^^^^^^^^^^^^^^^^^^^^^^
        laporan.py:50: in dari_baris
            jumlah = int(baris["jumlah"])
                         ^^^^^^^^^^^^^^^
        E   KeyError: 'jumlah'
        =========================== short test summary info ============================
        FAILED test_kolom.py::test_kolom_hilang_dilaporkan - KeyError: 'jumlah'
        1 failed in 0.04s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ujinya gagal, dan `--tb=short` meringkas traceback menjadi satu baris per langkah, dari uji ke `main`, `baca_transaksi`, lalu `dari_baris`. Kolom yang hilang memunculkan `KeyError`, bukan `ValueError`, sehingga tidak ditangkap `baca_transaksi` dan program berhenti dengan traceback. Ini bug sungguhan, tetapi memperbaikinya butuh keputusan desain, apakah seluruh file ditolak atau baris demi baris dilewati.',
      ),
      code(
        'python',
        `
        from pathlib import Path

        import pytest

        from laporan import main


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
        { filename: 'test_kolom.py' },
      ),
      code(
        'text',
        `
        $ pytest -q
        x................                                                        [100%]
        16 passed, 1 xfailed in 0.05s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Daripada membiarkan suite merah atau menghapus ujinya, Dimas menandainya dengan `xfail`. Dokumentasi pytest menyebut uji itu tetap dijalankan, tetapi kegagalannya dilaporkan sebagai x, expected to fail. `raises=KeyError` membuatnya hanya dianggap wajar bila gagalnya karena `KeyError`, sehingga kegagalan jenis lain tetap dilaporkan. `strict=True` membuat suite gagal bila uji ini tiba-tiba lulus, pengingat supaya penandanya dihapus setelah bug diperbaiki. Perbaikannya dikerjakan di Bab 5, saat program ini menjadi package.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        from laporan import main


        def test_laporan_teks() -> None:
            assert main(["2026-11-21", "--format", "teks"]) == 0
        `,
        { filename: 'test_lupa_folder.py' },
      ),
      code(
        'text',
        `
        $ pytest -q test_lupa_folder.py
        F                                                                        [100%]
        =================================== FAILURES ===================================
        ______________________________ test_laporan_teks _______________________________

            def test_laporan_teks() -> None:
        >       assert main(["2026-11-21", "--format", "teks"]) == 0
        E       AssertionError: assert 1 == 0
        E        +  where 1 = main(['2026-11-21', '--format', 'teks'])

        test_lupa_folder.py:5: AssertionError
        ------------------------------ Captured log call -------------------------------
        ERROR    laporan:laporan.py:209 File tidak ditemukan, menu.json
        =========================== short test summary info ============================
        FAILED test_lupa_folder.py::test_laporan_teks - AssertionError: assert 1 == 0
        1 failed in 0.04s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Uji ini lupa meminta `folder_kerja`, sehingga `main` mencari data di folder program sungguhan dan tidak menemukan `menu.json`. pytest menampilkan bagian Captured log call berisi catatan ERROR dari program, petunjuk yang langsung menjelaskan kenapa `main` memberi 1. Bila folder program sungguhan punya data, uji seperti ini malah menulis laporan ke sana, kesalahan studi kasus 4.2.',
      ),
      code(
        'python',
        `
        from laporan import main


        def test_top_bukan_angka() -> None:
            assert main(["2026-11-21", "--top", "tiga"]) == 2
        `,
        { filename: 'test_lupa_raises.py' },
      ),
      code(
        'text',
        `
        $ pytest -q --tb=line test_lupa_raises.py
        F                                                                        [100%]
        =================================== FAILURES ===================================
        E   ValueError: invalid literal for int() with base 10: 'tiga'

        During handling of the above exception, another exception occurred:
        E   argparse.ArgumentError: argument --top: invalid int value: 'tiga'

        During handling of the above exception, another exception occurred:
        E   SystemExit: 2
        ----------------------------- Captured stderr call -----------------------------
        usage: pytest [-h] [--format JENIS] [--top N] [-v] tanggal
        pytest: error: argument --top: invalid int value: 'tiga'
        /usr/local/lib/python3.14/argparse.py:2772: SystemExit: 2
        =========================== short test summary info ============================
        FAILED test_lupa_raises.py::test_top_bukan_angka - SystemExit: 2
        1 failed in 0.01s
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`main` tidak pernah mengembalikan 2, karena argparse menghentikan program dengan `SystemExit`. `--tb=line` meringkas setiap exception dalam rantainya menjadi satu baris, dari `ValueError` milik `int`, lalu `ArgumentError`, sampai `SystemExit`. Bagian Captured stderr call memperlihatkan pesan argparse, dengan nama program pytest, karena argparse memakai nama perintah yang sedang berjalan. Perbaikannya ada di uji terakhir `test_main.py`, `pytest.raises(SystemExit)`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`File tidak ditemukan` di Captured log call',
            'Uji tidak memakai fixture folder sementara',
            'Minta `folder_kerja` di parameter uji',
          ],
          [
            '`SystemExit: 2` sebagai kegagalan',
            'argparse menghentikan program saat argumen salah',
            '`with pytest.raises(SystemExit) as info:`',
          ],
          [
            "`KeyError: 'jumlah'` dari `dari_baris`",
            'Ekspor memakai nama kolom lain',
            'Tangani di program, sementara tandai `xfail`',
          ],
          [
            '`XPASS(strict)`',
            'Uji ber-`xfail` strict tiba-tiba lulus',
            'Bug sudah diperbaiki, hapus penandanya',
          ],
          [
            'Traceback terlalu panjang untuk dibaca',
            'Gaya traceback bawaan menampilkan semuanya',
            '`--tb=short` atau `--tb=line`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menulis uji integrasi untuk `main`',
            'Satu uji menyentuh semua fungsi',
            'Saat gagal, letak kesalahannya harus dicari sendiri di seluruh program',
          ],
          [
            'Menghapus uji yang menemukan bug yang belum bisa diperbaiki',
            'Suite kembali hijau',
            'Bug itu terlupakan, padahal `xfail` menyimpannya dengan alasannya',
          ],
          [
            'Memakai `xfail` tanpa `strict`',
            'Uji tidak mengganggu',
            'Saat bug diperbaiki, penandanya terlupa dan uji kehilangan artinya',
          ],
          [
            'Tidak menjalankan mypy pada file uji',
            'Yang penting programnya bertipe',
            'Salah ketik di uji membuat uji memeriksa hal yang salah',
          ],
        ],
      ),
      p(
        'Baris kedua dan ketiga tabel adalah dua sisi `xfail`. Ia dibuat untuk bug yang sudah diketahui dan sengaja ditunda, bukan untuk menyembunyikan uji yang mengganggu. `reason` mencatat kenapa ditunda, `raises` membatasi kegagalan yang diterima, dan `strict` memastikan penundaan itu tidak bertahan lebih lama dari bug-nya.',
      ),
      callout(
        'info',
        'Bab 4 selesai',
        'Program laporan kini bertipe dan teruji. Bab 5 menjadikannya package yang bisa dipasang dengan pip, lengkap dengan perintah command line sendiri, dan memperbaiki bug kolom hilang yang ditandai `xfail` di sini.',
      ),

      references(
        {
          label: 'pytest: How to use skip and xfail',
          href: 'https://docs.pytest.org/en/stable/how-to/skipping.html#xfail-mark-test-functions-as-expected-to-fail',
          source: 'pytest',
        },
        {
          label: 'pytest: xfail strict parameter',
          href: 'https://docs.pytest.org/en/stable/how-to/skipping.html#strict-parameter',
          source: 'pytest',
        },
        {
          label: 'pytest: Modifying Python traceback printing',
          href: 'https://docs.pytest.org/en/stable/how-to/output.html#modifying-python-traceback-printing',
          source: 'pytest',
        },
        {
          label: 'pytest: Good Integration Practices',
          href: 'https://docs.pytest.org/en/stable/explanation/goodpractices.html',
          source: 'pytest',
        },
        {
          label: 'pytest: caplog fixture',
          href: 'https://docs.pytest.org/en/stable/how-to/logging.html#caplog-fixture',
          source: 'pytest',
        },
      ),
    ],
  ),
];
