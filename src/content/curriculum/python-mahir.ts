import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsConcurrency } from './python-mahir/concurrency/lessons';
import { lessons as lessonsDecorator } from './python-mahir/decorator/lessons';
import { lessons as lessonsIterator } from './python-mahir/iterator/lessons';
import { lessons as lessonsPackage } from './python-mahir/package/lessons';
import { lessons as lessonsTesting } from './python-mahir/testing/lessons';
import { lessons as lessonsTypeHints } from './python-mahir/type-hints/lessons';

/**
 * Python Mahir — the third category of the Python track.
 *
 * For a reader who finished Python Menengah and now writes programs that other people run, test,
 * and install (plans/jalur-python/planning.md, K18). Chapters are registered one at a time as each
 * is written and verified (K8), starting with iterators and generators. The daily report program
 * from Python Menengah 5.4 is the thread through the category: annotated in Chapter 3, tested in
 * Chapter 4, and packaged in Chapter 5.
 *
 * Every code block and transcript is replayed exactly as shown with Python 3.14.10 by
 * plans/jalur-python/alat/periksa.sh. Transcripts that talk to PyPI need `PYPI=1` (K15).
 */

const iteratorGenerator = defineChapter({
  slug: 'iterator-dan-generator',
  number: 1,
  title: 'Iterator dan Generator',
  summary:
    'Protokol di balik setiap perulangan for, generator sebagai cara singkat membuat iterator, itertools untuk bentuk aliran data yang sering muncul, lalu laporan setahun sebagai pipeline generator yang membaca file satu kali jalan dan diukur memorinya.',
  objectives: [
    'Menjelaskan cara kerja `for` lewat `iter`, `next`, dan `StopIteration`, serta membedakan iterable yang bisa diulang dari iterator yang habis sekali jalan',
    'Membuat iterator sendiri dengan `__iter__` dan `__next__`, dan class wadah yang bisa diulang berkali-kali',
    'Menulis generator function dengan `yield` dan `yield from`, menelusuri kapan isinya dijalankan, dan menghindari file yang tertutup terlalu cepat',
    'Memakai `islice`, `chain`, `groupby` dengan data terurut, `accumulate`, `pairwise`, dan `batched` dari `itertools`',
    'Menyusun pipeline generator yang menghitung beberapa ringkasan dalam satu kali jalan, lalu mengukur puncak memorinya dengan `tracemalloc`',
  ],
  prerequisites: [{ category: 'python-menengah', chapter: 'alat-sehari-hari' }],
  stackVersions: ['Python 3.14.10'],
  // 2026-11-21: bab baru, bab pertama Python Mahir (plans/jalur-python/, K18).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 48 transkrip lewat alat/periksa.sh, dua putaran, tanpa jaringan.
  //     Puncak memori tracemalloc stabil di 48,6 MB dan 0,4 MB pada setiap run
  //   - klaim yang tidak tampil sebagai transkrip dijalankan terpisah, buktinya di
  //     plans/jalur-python/bukti/generator-klaim-hasil.txt, batched-versi-hasil.txt (Python 3.11.18
  //     dan 3.12.16), memori-200ribu-hasil.txt, dan nomor-baris-chain-hasil.txt
  //   - kelima kunci kuis, masing-masing sudah menjadi transkrip di sub-bab yang dirujuknya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - sejuta isi [18000 for _ in range(1_000_000)] menunjuk ke satu objek angka yang sama
  //   - groupby pada data yang belum diurutkan memunculkan kunci yang sama dua kali
  //   - dict comprehension di atas groupby membuat setiap kelompok kosong saat dibaca
  //   - StopIteration dari next di dalam generator menjadi RuntimeError dengan dua traceback
  //   - tracemalloc.get_traced_memory() sebelum start memberi (0, 0), bukan error
  //
  // KESALAHAN YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - paragraf memori 1.2 semula menyebut selisih sesungguhnya lebih besar, padahal di contoh
  //     itu semua isi list adalah satu objek yang sama
  //   - format rupiah dengan .replace pada seluruh kalimat ikut mengganti koma sesudah jam dan
  //     sesudah nama file di praktik 1.4, sehingga dipisah ke fungsi rupiah
  //   - nomor baris peringatan di praktik 1.4 semula dihitung sesudah chain, sehingga baris 4 file
  //     ketiga dilaporkan sebagai baris 8
  //   - klaim ekspor dua kali lebih besar semula hanya perkiraan, lalu dijalankan dengan 200.000
  //     baris dan diganti angka hasilnya
  reviewedAt: '2026-11-21',
  lessons: lessonsIterator,
  quiz: [
    q(
      'pyh1-q1',
      'Apa yang dicetak `print(dict(pasangan))` kedua bila `pasangan = zip(["KP-01", "MK-05"], [18000, 15000])` dan `print(dict(pasangan))` sudah dijalankan sekali?',
      [
        "`{'KP-01': 18000, 'MK-05': 15000}`, sama dengan yang pertama",
        '`{}`, karena `zip` adalah iterator yang sudah habis',
        '`TypeError`, karena `zip` tidak bisa diubah menjadi dict dua kali',
        '`StopIteration`',
      ],
      1,
      'Glosarium resmi menyebut iterator yang dipakai untuk kedua kalinya terlihat seperti wadah kosong. Simpan hasil `zip` sebagai dict atau list sekali saja bila akan dipakai berulang.',
    ),
    q(
      'pyh1-q2',
      'Generator function `harga_diskon` mencetak menghitung di baris pertamanya. Apa yang tercetak saat `hasil = harga_diskon([20000, 15000])` dijalankan?',
      [
        'menghitung',
        'menghitung, lalu kedua harga diskon',
        'Tidak ada, karena memanggil generator function hanya membuat generator',
        '`[18000, 13500]`',
      ],
      2,
      'Language reference menyebut eksekusi generator baru dimulai saat salah satu method-nya dipanggil, seperti lewat `next` atau `list`. Tulisan menghitung baru muncul saat isinya pertama kali diminta.',
    ),
    q(
      'pyh1-q3',
      'Fungsi `baca_baris` menulis `return (baris.strip() for baris in f)` di dalam `with open(...) as f`. Apa yang terjadi saat hasilnya diulang dengan `for`?',
      [
        'Setiap baris file tercetak seperti biasa',
        '`ValueError: I/O operation on closed file.`',
        'Tidak ada yang tercetak dan tidak ada error',
        '`RuntimeError: generator raised StopIteration`',
      ],
      1,
      '`return` keluar dari blok `with` dan menutup file sebelum generator expression sempat membacanya. Tulis `yield` di dalam blok `with` supaya file tetap terbuka selama barisnya dibaca.',
    ),
    q(
      'pyh1-q4',
      'Apa hasil `[k for k, _ in groupby(["KP", "KP", "MK", "KP", "KP", "KP"])]`?',
      [
        "`['KP', 'MK']`",
        "`['KP', 'MK', 'KP']`",
        "`['KP', 'KP', 'MK', 'KP', 'KP', 'KP']`",
        "`['MK', 'KP']`",
      ],
      1,
      'Dokumentasi `groupby` menyebut kelompok baru dibuat setiap kali kuncinya berubah, sehingga data yang belum diurutkan bisa memunculkan kunci yang sama dua kali. Urutkan dulu dengan kunci yang sama bila setiap kunci harus muncul sekali.',
    ),
    q(
      'pyh1-q5',
      '`tahap_b` dan `tahap_a` masing-masing mencetak huruf namanya untuk setiap isi, lalu `list(islice(tahap_b(tahap_a([1, 2, 3])), 2))` dijalankan. Bagaimana urutan cetaknya?',
      [
        'a 1, a 2, a 3, lalu b 1, b 2',
        'a 1, b 1, a 2, b 2, lalu `[10, 20]`',
        'b 1, b 2, lalu a 1, a 2',
        'a 1, b 1, a 2, b 2, a 3, b 3, lalu `[10, 20]`',
      ],
      1,
      'Data dalam pipeline generator mengalir satu isi demi satu isi melewati semua tahap. Setelah `islice` mendapat dua isi, ia berhenti meminta, sehingga angka 3 tidak pernah dibaca.',
    ),
  ],
  practice: {
    id: 'python-mahir/iterator-dan-generator',
    title: 'Praktik bab ini',
    items: [
      'Tulis `__iter__` untuk satu class wadah di programmu, lalu buktikan class itu bisa diulang dua kali',
      'Ubah satu fungsi yang mengembalikan list menjadi generator function, lalu cetak tulisan di dalamnya untuk melihat kapan isinya berjalan',
      'Ganti perulangan input berbentuk `while True` dengan `iter(fungsi, "selesai")`',
      'Kelompokkan datamu dengan `groupby` setelah `sorted` memakai fungsi kunci yang sama, lalu bandingkan dengan hasil tanpa `sorted`',
      'Bagi daftar pesanan menjadi struk berisi tiga item dengan `batched`',
      'Ukur puncak memori programmu dengan `tracemalloc` sebelum dan sesudah diubah menjadi pipeline generator',
    ],
  },
});

const decoratorContext = defineChapter({
  slug: 'decorator-dan-context-manager',
  number: 2,
  title: 'Decorator dan Context Manager',
  summary:
    'Fungsi yang membungkus fungsi lain dan objek yang mengatur keadaan sebelum dan sesudah sebuah blok. Decorator dari nol dan yang menerima argumen, decorator siap pakai dari functools, lalu pernyataan with dari dalam, sebagai class dengan __enter__ dan __exit__ maupun sebagai generator lewat contextlib.',
  objectives: [
    'Menulis decorator dengan wrapper, `*args`, `**kwargs`, dan `functools.wraps`, serta menjelaskan kapan isi decorator dan isi wrapper dijalankan',
    'Membuat decorator yang menerima argumen untuk retry dan pendaftaran fungsi, termasuk yang bisa dipakai dengan atau tanpa kurung',
    'Memakai `cache`, `lru_cache`, `partial` dengan `Placeholder`, `total_ordering`, dan `cached_property`, serta mengenali kapan cache memberi hasil basi',
    'Membuat context manager dengan `__enter__` dan `__exit__`, memahami tiga argumen exception, dan meredam hanya exception tertentu',
    'Menulis context manager dari generator dengan `contextmanager` yang aman terhadap exception, dan memakai `suppress`, `redirect_stdout`, `chdir`, serta `ExitStack`',
  ],
  prerequisites: [{ category: 'python-mahir', chapter: 'iterator-dan-generator' }],
  stackVersions: ['Python 3.14.10'],
  // 2026-11-21: bab baru, bab kedua Python Mahir (plans/jalur-python/, K18).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 57 transkrip lewat alat/periksa.sh, dua putaran, tanpa jaringan.
  //     Durasi dari time.sleep dibulatkan ke 0,1 detik dan stabil di kedua putaran
  //   - klaim functools.wraps yang tidak tampil sebagai transkrip dijalankan terpisah, buktinya di
  //     plans/jalur-python/bukti/wraps-klaim-hasil.txt
  //   - kelima kunci kuis, masing-masing sudah menjadi transkrip di sub-bab yang dirujuknya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - traceback tetap menyebut in wrapper walaupun functools.wraps dipakai
  //   - ekspresi decorator bertumpuk dihitung dari atas tetapi diterapkan dari bawah
  //   - with LaciKasir tanpa kurung ditolak dengan missed __exit__ method padahal class itu punya
  //   - kelas dengan __lt__ saja mendukung > lewat kebalikannya, tetapi tidak >=
  //   - partial dengan keyword gagal untuk str.replace, alasan Placeholder di Python 3.14
  //   - cached_property tetap memberi nilai lama setelah datanya berubah sampai atributnya dihapus
  //
  // KESALAHAN YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - naskah 2.1 semula menyebut wraps memperbaiki nama di traceback, dibantah percobaan
  //   - contoh decorator bertumpuk 2.1 semula memakai decorator berargumen sebelum 2.2
  //   - coba_lagi di studi kasus 2.2 semula selalu memunculkan ConnectionError walau dipakai untuk
  //     TimeoutError, kini memunculkan lagi exception terakhir
  //   - klaim tentang Flask dan tenacity dihapus karena host-nya tidak ada di allow-list rujukan,
  //     diganti functools.singledispatch dari standard library
  //   - laci.py di 2.4 semula menjalankan contohnya saat di-import, kini di bawah __name__
  reviewedAt: '2026-11-21',
  lessons: lessonsDecorator,
  quiz: [
    q(
      'pyh2-q1',
      'Decorator `tandai` mencetak mendekorasi lalu mengembalikan fungsinya. Program memakai `@tandai` di atas `def total`, lalu mencetak sebelum memanggil, lalu memanggil `total()`. Apa yang tercetak lebih dulu?',
      [
        'sebelum memanggil',
        'mendekorasi total',
        'Keduanya tercetak bersamaan saat `total()` dipanggil',
        'mendekorasi total tidak pernah tercetak',
      ],
      1,
      'Language reference menyebut decorator dijalankan saat fungsi didefinisikan. Isi decorator di luar wrapper berjalan sekali ketika `def` dibaca, sebelum baris-baris sesudahnya.',
    ),
    q(
      'pyh2-q2',
      '`coba_lagi(kali)` adalah decorator yang menerima argumen, tetapi dipakai sebagai `@coba_lagi` tanpa kurung di atas `cetak_struk`. Apa hasil `cetak_struk(3)`?',
      [
        'Struk meja 3 dicetak seperti biasa',
        '`TypeError` karena `kali` tidak diisi',
        'Sebuah fungsi wrapper, bukan struk',
        "`RuntimeError: generator didn't yield`",
      ],
      2,
      'Tanpa kurung, `coba_lagi(cetak_struk)` mengembalikan decorator, sehingga `cetak_struk(3)` sebenarnya memanggil decorator itu dan mendapat wrapper. Decorator factory selalu ditulis dengan kurung.',
    ),
    q(
      'pyh2-q3',
      'Fungsi `total_pesanan(daftar_harga)` diberi `@cache`. Apa yang terjadi pada `total_pesanan([18000, 15000])`?',
      [
        '33000',
        '33000, dan pemanggilan kedua diambil dari cache',
        "`TypeError: unhashable type: 'list'`",
        'None, karena list tidak bisa disimpan di cache',
      ],
      2,
      'Dokumentasi `lru_cache` menyebut argumen fungsi yang di-cache harus hashable, karena cache berupa dict. Ubah list menjadi tuple sebelum memanggil.',
    ),
    q(
      'pyh2-q4',
      '`__exit__` milik sebuah context manager diakhiri `return self`. Apa yang terjadi saat isi blok `with` memunculkan `ValueError`?',
      [
        '`ValueError` diteruskan ke luar seperti biasa',
        '`ValueError` diredam, dan program berlanjut seolah tidak terjadi apa-apa',
        '`TypeError` karena `__exit__` harus mengembalikan bool',
        '`__exit__` tidak dipanggil karena ada exception',
      ],
      1,
      'Language reference menyebut nilai benar dari `__exit__` meredam exception, dan objek seperti `self` bernilai benar. Kembalikan `False` kecuali exception tertentu memang ingin diredam.',
    ),
    q(
      'pyh2-q5',
      'Context manager dari `@contextmanager` mencetak laci dikunci lagi di baris sesudah `yield`, tanpa `try` dan `finally`. Apa yang terjadi saat isi blok `with` memunculkan exception?',
      [
        'laci dikunci lagi tetap tercetak, lalu exception diteruskan',
        'Exception diredam',
        'laci dikunci lagi tidak tercetak, karena exception dimunculkan di baris yield',
        "`RuntimeError: generator didn't stop`",
      ],
      2,
      'Dokumentasi `contextmanager` menyebut exception dari blok dimunculkan lagi di titik `yield`. Tanpa `finally`, baris sesudahnya tidak pernah dijalankan, sehingga setiap `yield` perlu dibungkus `try` dan `finally`.',
    ),
  ],
  practice: {
    id: 'python-mahir/decorator-dan-context-manager',
    title: 'Praktik bab ini',
    items: [
      'Tulis decorator pengukur waktu dengan `@wraps`, lalu pasang di dua fungsi programmu yang terasa lambat',
      'Ubah decorator itu menjadi decorator factory yang menerima batas detik dan mencatat peringatan bila batasnya terlewati',
      'Daftarkan beberapa fungsi ke dict dengan decorator pendaftar, lalu pilih fungsinya dari ketikan pengguna',
      'Pasang `@lru_cache` pada fungsi yang dipanggil berulang dengan argumen sama, lalu periksa `cache_info()`',
      'Tulis context manager sebagai class yang memulihkan sebuah dict bila blok `with` gagal, lalu buktikan dengan exception',
      'Tulis ulang context manager itu dengan `@contextmanager`, lengkap dengan `try`, `except`, dan `raise`',
    ],
  },
});

const typeHints = defineChapter({
  slug: 'type-hints',
  number: 3,
  title: 'Type Hints dan mypy',
  summary:
    'Anotasi tipe dan type checker mypy 2.4.1. Apa yang Python lakukan dengan anotasi saat program berjalan, termasuk anotasi tertunda di Python 3.14, memeriksa kode dengan mypy, memilih tipe koleksi, Callable, dan Literal, generic, Protocol, dan TypedDict, lalu menganotasi program laporan Python Menengah sampai mypy --strict bersih.',
  objectives: [
    'Menulis anotasi untuk parameter, nilai kembali, variabel, dan koleksi, serta menjelaskan bahwa Python tidak memeriksanya saat program berjalan',
    'Memasang dan menjalankan mypy, membaca pesan dan kode errornya, dan memakai `--strict` serta `--check-untyped-defs` dengan tepat',
    'Memilih tipe abstrak untuk parameter dan tipe konkret untuk nilai kembali, serta memakai `Callable`, alias `type`, `Iterator`, dan `Literal`',
    'Membuat fungsi dan class generic, Protocol untuk duck typing, dan TypedDict untuk dict berkunci tetap',
    'Menganotasi program yang sudah ada secara bertahap dan memindahkan nilai Any ke struktur bertipe sedini mungkin',
  ],
  prerequisites: [{ category: 'python-mahir', chapter: 'decorator-dan-context-manager' }],
  stackVersions: ['Python 3.14.10', 'mypy 2.4.1'],
  // 2026-11-21: bab baru, bab ketiga Python Mahir (plans/jalur-python/, K18 dan K19).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 56 transkrip lewat alat/periksa.sh, dua putaran, dengan PYPI=1 karena
  //     sub-bab 3.2 memasang mypy 2.4.1 dari PyPI ke venv. Sub-bab lain memakai mypy dari venv
  //     /opt/mahir di image (K19), dan cache mypy dimatikan lewat MYPY_CACHE_DIR=/dev/null
  //   - klaim di luar transkrip dibuktikan di plans/jalur-python/bukti/forward-ref-hasil.txt dan
  //     annotations-modul-hasil.txt (Python 3.12.16 dibanding 3.14.10), protocol-default-hasil.txt,
  //     dan strict-klaim-hasil.txt
  //   - kelima kunci kuis, masing-masing sudah menjadi transkrip di sub-bab yang dirujuknya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - nama __annotations__ tidak tersedia di tingkat modul di Python 3.14, sedangkan 3.12 mencetaknya
  //   - anotasi salah ketik baru gagal saat anotasinya dibaca, dengan traceback di __annotate__
  //   - --check-untyped-defs tidak menangkap argumen yang salah untuk fungsi tanpa anotasi
  //   - str diterima mypy sebagai Sequence[str], sehingga pertama("Teh tarik") memberi T
  //   - generic dengan tuple berisi teks dan angka ditebak sebagai object
  //   - mypy 2.4.1 menulis Revealed type is "int", contoh di dokumentasi typing menulis builtins.int
  //
  // KESALAHAN YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - rujukan perkalian teks semula ke Python Dasar 2.3, padahal materinya di 2.6
  //   - callout 3.1 semula menyebut TypeScript menolak kompilasi bila tipenya salah, padahal tsc
  //     tetap menghasilkan JavaScript secara bawaan
  //   - anchor any-and-object di panduan typing ternyata using-any-and-object
  //   - contoh salah ketik semula memakai inspect.signature dengan traceback puluhan baris
  //   - cache mypy memberi hasil lama untuk perbaikan yang sama panjang di 3.3 dan 3.4, sehingga
  //     runner mematikan cache dan uji-runner.py mendapat kasusnya sendiri
  reviewedAt: '2026-11-21',
  lessons: lessonsTypeHints,
  quiz: [
    q(
      'pyh3-q1',
      'Fungsi `kali_dua(teks: int) -> int` mengembalikan `teks * 2`. Apa yang terjadi pada `print(kali_dua("KP"))`?',
      [
        '`TypeError`, karena anotasi menyebut int',
        'KPKP tercetak tanpa error',
        'Python mengubah KP menjadi angka lebih dulu',
        '`ValueError`, karena KP bukan angka',
      ],
      1,
      'Dokumentasi `typing` menyebut Python tidak menegakkan anotasi saat program berjalan. Teks dikali 2 diulang dua kali, dan hanya type checker seperti mypy yang akan menolak pemanggilan ini.',
    ),
    q(
      'pyh3-q2',
      '`def subtotal(harga, jumlah)` tanpa anotasi dipanggil dengan dua teks. Apa hasil `mypy` biasa untuk file itu?',
      [
        'Error `arg-type` di baris pemanggilan',
        'Success, karena fungsi tanpa anotasi tidak diperiksa secara bawaan',
        'Error `no-untyped-def`',
        'mypy menolak menjalankan file tanpa anotasi',
      ],
      1,
      'Dokumentasi mypy menyebut fungsi tanpa anotasi dianggap dynamically typed dan tidak diperiksa secara bawaan. `--strict` melaporkan fungsi seperti itu dengan `no-untyped-def`.',
    ),
    q(
      'pyh3-q3',
      'Kenapa mypy menolak `sum(harga) / len(harga)` bila parameternya `harga: Iterable[int]`?',
      [
        '`sum` tidak menerima Iterable',
        '`Iterable` tidak menjanjikan panjang, sehingga `len` butuh tipe seperti `Sequence`',
        'Pembagian harus memakai `//` untuk int',
        'Iterable harus diimpor dari `typing`',
      ],
      1,
      'mypy menyebut `len` butuh `Sized`. Iterator tidak punya panjang dan habis sekali jalan, sedangkan `Sequence` punya panjang dan bisa diulang berkali-kali.',
    ),
    q(
      'pyh3-q4',
      '`Menu` dan `Ongkir` tidak mewarisi Protocol `BisaMasukStruk`, tetapi mypy menerima keduanya di `cetak_struk`. Kenapa?',
      [
        'mypy tidak memeriksa list',
        'Keduanya punya method `baris_struk` yang cocok, dan Protocol hanya menuntut bentuknya',
        'Protocol otomatis menjadi induk semua class',
        'Karena keduanya dataclass',
      ],
      1,
      'Dokumentasi `typing.Protocol` menyebutnya structural subtyping atau static duck typing. Class yang tidak punya method itu, seperti `Catatan`, ditolak dengan kode `list-item`.',
    ),
    q(
      'pyh3-q5',
      '`teks_laporan(..., args.format)` memberikan teks ke parameter `top: int`, tetapi `mypy --strict` tidak melaporkannya. Kenapa?',
      [
        'Karena `--strict` tidak memeriksa argumen',
        'Atribut `Namespace` dari argparse bertipe Any, dan Any diterima di mana saja',
        'Karena format berisi teks angka',
        'Karena `teks_laporan` belum dianotasi',
      ],
      1,
      '`reveal_type(args.top)` memberi Any, karena atribut Namespace dibuat saat program berjalan. Pindahkan nilainya ke dataclass bertipe seperti `Pilihan`, dan mypy pun menolak `pilihan.format` di tempat itu.',
    ),
  ],
  practice: {
    id: 'python-mahir/type-hints',
    title: 'Praktik bab ini',
    items: [
      'Anotasi tiga fungsi di programmu, jalankan mypy, lalu perbaiki setiap error yang ditemukan',
      'Jalankan `mypy --check-untyped-defs` pada satu program lama yang belum dianotasi',
      'Ganti parameter `list` di fungsimu dengan `Iterable` atau `Sequence` sesuai kebutuhannya',
      'Beri tipe pada fungsi yang menerima fungsi lain dengan `Callable` dan alias `type`',
      'Buat TypedDict untuk satu data JSON yang dibaca programmu, lalu salah ketik satu kuncinya dan lihat pesan mypy',
      'Pindahkan hasil `parse_args` ke dataclass bertipe, lalu jalankan `mypy --strict`',
    ],
  },
});

const testingPytest = defineChapter({
  slug: 'testing-pytest',
  number: 4,
  title: 'Testing dengan pytest',
  summary:
    'Menguji program dengan pytest 9.2.0. Fungsi uji dan laporan kegagalannya, fixture termasuk tmp_path dan fixture dengan yield, parametrize, pytest.raises, dan approx, monkeypatch bersama capsys dan caplog, lalu suite uji lengkap untuk program laporan bertipe dari Bab 3.',
  objectives: [
    'Menulis fungsi uji dengan `assert`, membaca laporan kegagalan pytest, dan memilih uji dengan `-v`, node id, dan `-k`',
    'Menyiapkan uji dengan fixture, `tmp_path`, fixture dengan `yield`, dan `conftest.py`, tanpa membuat uji saling memengaruhi',
    'Menguji banyak data dengan `parametrize`, memeriksa exception dengan `pytest.raises` dan `match`, dan membandingkan float dengan `approx`',
    'Mengganti bagian yang tidak bisa dijalankan saat uji dengan monkeypatch, serta memeriksa keluaran dengan `capsys` dan logging dengan `caplog`',
    'Menyusun suite uji unit dan integrasi untuk program command line, lalu menandai bug yang ditunda dengan `xfail` strict',
  ],
  prerequisites: [{ category: 'python-mahir', chapter: 'type-hints' }],
  stackVersions: ['Python 3.14.10', 'pytest 9.2.0', 'mypy 2.4.1'],
  // 2026-11-21: bab baru, bab keempat Python Mahir (plans/jalur-python/, K18 dan K19).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 45 transkrip lewat alat/periksa.sh, dua putaran, tanpa jaringan.
  //     pytest 9.2.0 dari venv /opt/mahir di image (K19), diberi COLUMNS=80 seperti terminal
  //     pembaca, dan lama eksekusi di ringkasannya disamarkan seperti alamat memori
  //   - klaim di luar transkrip dibuktikan di plans/jalur-python/bukti/env-urutan-hasil.txt dan
  //     xpass-strict-hasil.txt
  //   - kelima kunci kuis, masing-masing sudah menjadi transkrip di sub-bab yang dirujuknya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - Transaksi.dari_baris dari program laporan Python Menengah menerima jumlah nol dan minus,
  //     ditemukan parametrize di 4.3 dan diperbaiki di program 4.5
  //   - file uji di subfolder gagal meng-import modul di folder atasnya, karena pytest memasukkan
  //     folder file uji ke sys.path, bukan folder kerja
  //   - kolom yang hilang di ekspor memunculkan KeyError yang lolos dari baca_transaksi, ditandai
  //     xfail strict dan diperbaiki di Bab 5
  //   - monkeypatch di modul asal tidak berpengaruh pada modul yang memakai from ... import
  //
  // KESALAHAN YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - pytest -v mencetak lokasi /opt/mahir/bin/python milik image, sehingga contoh -v memakai
  //     --no-header dan prosanya menyebut baris yang dibuang
  //   - garis pemisah pytest semula selebar pty runner 1000 kolom, kini COLUMNS=80
  //   - traceback dengan nilai fixture mencetak folder tmp_path yang nomornya berubah setiap run,
  //     diganti --tb=short, dan rantai SystemExit argparse diringkas dengan --tb=line
  //   - klaim urutan uji os.environ yang dibalik semula belum dijalankan, kini terbukti
  reviewedAt: '2026-11-21',
  lessons: lessonsTesting,
  quiz: [
    q(
      'pyh4-q1',
      'Isi sebuah fungsi uji hanya `subtotal(18000, 2) == 3600`, tanpa kata `assert`. Apa hasilnya saat dijalankan pytest?',
      [
        'Gagal, karena 36000 bukan 3600',
        'Lulus, karena perbandingannya dibuang dan tidak ada exception',
        'Error, karena uji wajib berisi assert',
        'Dilewati sebagai skipped',
      ],
      1,
      'Fungsi uji yang selesai tanpa exception dianggap lulus. Uji tanpa `assert` tidak pernah bisa gagal, jadi pastikan setiap uji pernah gagal dengan nilai yang sengaja salah.',
    ),
    q(
      'pyh4-q2',
      'Folder `latihan` hanya berisi `uji_kasir.py` dengan fungsi `test_subtotal`. Apa hasil `pytest latihan`?',
      [
        '1 passed',
        'no tests ran, karena nama file tidak cocok dengan `test_*.py` atau `*_test.py`',
        'Error, karena folder tidak boleh diberikan ke pytest',
        'pytest menjalankan semua file `.py` di folder itu',
      ],
      1,
      'Konvensi penemuan test di Good Integration Practices pytest hanya mencari file `test_*.py` atau `*_test.py`. Dokumentasi exit code menyebut keadaan ini dengan status 5.',
    ),
    q(
      'pyh4-q3',
      'Dua uji sudah menambah item ke fixture `pesanan_meja3` yang ber-scope bawaan. Apa isi `item` yang diterima uji ketiga?',
      [
        'Item dari kedua uji sebelumnya',
        'Item dari uji terakhir saja',
        'Kosong, karena setiap uji mendapat hasil fixture yang baru',
        'Error, karena fixture sudah dipakai',
      ],
      2,
      'Dokumentasi pytest menyebut setiap uji yang meminta fixture mendapat hasilnya sendiri. Hanya `scope="module"` atau lebih luas yang membuat uji berbagi objek yang sama.',
    ),
    q(
      'pyh4-q4',
      'Sebuah uji parametrize memakai `with pytest.raises(ValueError):` untuk jumlah 0, tetapi kode menerima jumlah itu. Apa yang dilaporkan pytest?',
      [
        'Uji lulus, karena tidak ada exception',
        '`Failed: DID NOT RAISE ValueError`',
        '`ValueError: jumlah 0`',
        '`Regex pattern did not match.`',
      ],
      1,
      '`pytest.raises` gagal bila exception yang disebut tidak muncul. Di sub-bab 4.3 pesan ini menemukan bug sungguhan di `Transaksi.dari_baris` program laporan.',
    ),
    q(
      'pyh4-q5',
      '`kasir.py` menulis `from struk import harga_dari_server`. Uji memakai `monkeypatch.setattr(struk, "harga_dari_server", palsu)`. Fungsi mana yang dipanggil `kasir.subtotal_kode`?',
      [
        'Fungsi palsu, karena struk sudah di-patch',
        'Fungsi asli, karena kasir punya nama sendiri yang menunjuk fungsi asli',
        'Keduanya bergantian',
        'Error, karena modul tidak bisa di-patch',
      ],
      1,
      '`from struk import harga_dari_server` membuat nama milik modul `kasir` saat di-import. Ganti nama di modul yang memakainya, `monkeypatch.setattr(kasir, "harga_dari_server", palsu)`.',
    ),
  ],
  practice: {
    id: 'python-mahir/testing-pytest',
    title: 'Praktik bab ini',
    items: [
      'Tulis empat uji untuk fungsi di programmu, termasuk satu yang sengaja salah untuk membaca laporan kegagalannya',
      'Pindahkan persiapan yang berulang ke fixture, lalu ke `conftest.py` bila dipakai lebih dari satu file uji',
      'Uji setiap batas aturan di programmu dengan `parametrize` dan id yang menyebut alasannya',
      'Uji pesan error programmu dengan `pytest.raises` dan `match`',
      'Ganti fungsi yang memanggil layanan luar dengan fungsi palsu lewat monkeypatch, lalu uji keluarannya dengan `capsys`',
      'Uji `main(argv)` programmu dengan `tmp_path`, lalu jalankan `mypy --strict` pada program dan ujinya',
    ],
  },
});

const membuatPackage = defineChapter({
  slug: 'membuat-package',
  number: 5,
  title: 'Membuat Package',
  summary:
    'Menjadikan program bisa dipasang dengan pip. pyproject.toml dan src layout, sdist dan wheel yang dibangun build 1.6.1 dengan Hatchling 1.33.0, entry point dan editable install, dependency dengan environment marker serta dependency group, lalu program laporan teruji dari Bab 4 dikemas menjadi package kopi-laporan dan diuji di venv bersih.',
  objectives: [
    'Menyusun project dengan src layout, mengisi `[build-system]` dan `[project]` di `pyproject.toml`, lalu memeriksanya dengan `tomllib`',
    'Membangun sdist dan wheel dengan `python -m build`, membaca nama file wheel, dan memeriksa isinya sebelum dikirim',
    'Mendaftarkan perintah lewat `[project.scripts]`, memasang wheel, dan memakai editable install untuk pengembangan',
    'Menulis dependency dengan environment marker, alat pengembang di dependency group, dan syarat versi yang tidak terlalu ketat',
    'Mengemas program teruji menjadi package dengan versi dari metadata, lalu mengujinya di venv bersih sebelum dikirim',
  ],
  prerequisites: [{ category: 'python-mahir', chapter: 'testing-pytest' }],
  stackVersions: [
    'Python 3.14.10',
    'build 1.6.1',
    'Hatchling 1.33.0',
    'pytest 9.2.0',
    'mypy 2.4.1',
  ],
  // 2026-11-21: bab baru, bab kelima Python Mahir (plans/jalur-python/, K18 dan K20).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 48 transkrip lewat alat/periksa.sh dengan PYPI=1, dua putaran. build,
  //     hatchling, pytest, mypy, dan pluggy diunduh sungguhan dari PyPI, dan cache pip dikosongkan
  //     setiap sub-bab. Runner kini menyamarkan akhiran acak folder sementara pip dan build, dan
  //     mengizinkan perintah yang dipasang pip ke folder bin milik venv yang aktif
  //   - klaim di luar transkrip dibuktikan di plans/jalur-python/bukti/versi-float-hasil.txt dan
  //     build-ulang-hasil.txt
  //   - kelima kunci kuis, masing-masing sudah menjadi transkrip di sub-bab yang dirujuknya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - version = 0.10 tanpa tanda kutip dibaca tomllib sebagai float 0.1, lalu ditolak Hatchling
  //   - Hatchling mengirim seluruh isi folder package, termasuk file percobaan yang tidak di-import
  //   - wheel dan sdist identik byte demi byte saat dibangun ulang, waktu file selalu 2020-02-02
  //   - editable install tidak memperbarui metadata, versi lama tetap terbaca sampai dipasang ulang
  //   - zoneinfo mencoba package tzdata sebelum menyerah, terlihat dari __context__ ZoneInfoNotFoundError
  //   - argparse 3.14 menulis python -m kopi_laporan sebagai nama program di baris usage
  //
  // KESALAHAN YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - contoh pre-release semula memakai SpecifierSet.contains, yang sejak packaging 26.0 menerima
  //     satu pre-release karena tidak ada versi pembanding. Diganti filter, yang menjalankan aturan
  //     Handling of pre-releases di spesifikasi
  //   - klaim RECORD dipakai saat uninstall semula tanpa rujukan, kini dari spesifikasi Recording
  //     installed projects
  //   - cek-anchor menolak id tanpa tanda kutip di halaman Hatch yang diminifikasi, padahal sah
  //   - inline code dengan backtick di dalamnya tidak didukung parse-inline, pesan Hatchling ditulis
  //     sebagai teks biasa
  reviewedAt: '2026-11-21',
  lessons: lessonsPackage,
  quiz: [
    q(
      'pyh5-q1',
      'Di `pyproject.toml` tertulis `version = 0.10` tanpa tanda kutip. Apa yang dibaca `tomllib` untuk kunci itu?',
      ['Teks `"0.10"`', 'Bilangan pecahan 0.1', 'Bilangan bulat 10', '`TOMLDecodeError`'],
      1,
      'Tanpa tanda kutip, TOML membaca bilangan pecahan, dan nol di belakang hilang. Studi kasus sub-bab 5.1 memperlihatkannya, dan Hatchling menolaknya karena versi wajib berupa teks.',
    ),
    q(
      'pyh5-q2',
      'Project memakai src layout dengan folder `tests` di luar `src`. Di mana file uji berada setelah `python -m build`?',
      ['Di sdist dan wheel', 'Di sdist saja, tidak di wheel', 'Di wheel saja', 'Tidak di keduanya'],
      1,
      'sdist berisi hampir seluruh project untuk membangun wheel di tempat lain, sedangkan wheel hanya berisi import package dan `dist-info`. Daftar isi keduanya dibuka di sub-bab 5.2.',
    ),
    q(
      'pyh5-q3',
      'Entry point `laporan-kopi` menunjuk `main(argv: Sequence[str])` tanpa nilai bawaan. Apa yang terjadi saat `laporan-kopi 18000` dijalankan?',
      [
        'Kata 18000 diteruskan ke `argv`',
        '`TypeError: main() missing 1 required positional argument`',
        'pip sudah menolaknya saat memasang',
        '`ImportError`',
      ],
      1,
      'Spesifikasi Entry points menyebut fungsinya dipanggil tanpa argumen. Beri `argv` nilai bawaan `None` supaya argparse membaca `sys.argv`, seperti di sub-bab 5.3.',
    ),
    q(
      'pyh5-q4',
      'Package dipasang dengan `pip install -e .`, lalu versi di `pyproject.toml` dinaikkan dari 0.1.0 ke 0.2.0 tanpa memasang ulang. Apa hasil `importlib.metadata.version("kopi-laporan")`?',
      [
        '0.2.0, karena editable install selalu mengikuti folder project',
        '0.1.0, karena metadata baru ditulis ulang saat dipasang ulang',
        '`PackageNotFoundError`',
        '`None`',
      ],
      1,
      'Editable install hanya menautkan kode. Dokumentasi pip menyebut pemasangan ulang diperlukan bila metadata seperti versi atau script berubah, terbukti di studi kasus sub-bab 5.3.',
    ),
    q(
      'pyh5-q5',
      'Apa hasil `"0.10.0" > "0.9.0"` di Python?',
      [
        '`True`, karena 10 lebih besar dari 9',
        '`False`, karena teks dibandingkan huruf demi huruf dan `1` lebih kecil dari `9`',
        '`TypeError`',
        '`None`',
      ],
      1,
      'Perbandingan teks tidak mengenal angka. `packaging.version.Version` mengurai versi menjadi bagian-bagiannya, sehingga `Version("0.10.0") > Version("0.9.0")` bernilai `True`, seperti di studi kasus sub-bab 5.4.',
    ),
  ],
  practice: {
    id: 'python-mahir/membuat-package',
    title: 'Praktik bab ini',
    items: [
      'Susun salah satu programmu dengan src layout dan tulis `pyproject.toml`-nya, lalu periksa dengan `tomllib`',
      'Bangun sdist dan wheel, lalu periksa isi wheel dengan `python -m zipfile -l` sebelum dikirim',
      'Daftarkan perintah command line lewat `[project.scripts]` dan jalankan dari venv tempat wheel dipasang',
      'Pasang project dengan `pip install -e .`, ubah kodenya, lalu naikkan versinya dan amati kapan perlu dipasang ulang',
      'Pindahkan alat ujimu ke dependency group dan pasang dengan `pip install --group`',
      'Pasang wheel-mu di venv bersih dan jalankan perintahnya dari folder data, seperti laptop pengguna',
    ],
  },
});

const concurrencyPerforma = defineChapter({
  slug: 'concurrency-dan-performa',
  number: 6,
  title: 'Concurrency dan Performa',
  summary:
    'Mengukur sebelum mempercepat dengan perf_counter, timeit, dan cProfile, lalu memilih alat yang tepat. Thread dan threading.Lock untuk pekerjaan menunggu, proses dan InterpreterPoolExecutor Python 3.14 untuk pekerjaan menghitung, asyncio dengan gather dan timeout, serta TaskGroup dengan ExceptionGroup, except*, dan pytest.RaisesGroup.',
  objectives: [
    'Mengukur waktu dengan `time.perf_counter`, `timeit`, dan `cProfile`, lalu membaca kolom `tottime` dan `cumtime` untuk menemukan bottleneck',
    'Menjalankan pekerjaan menunggu dengan `ThreadPoolExecutor` dan mencegah race condition dengan `threading.Lock` sebagai context manager',
    'Membedakan pekerjaan menunggu dari pekerjaan menghitung, lalu memakai `ProcessPoolExecutor` atau `InterpreterPoolExecutor` untuk yang kedua',
    'Menulis coroutine dengan `async def` dan `await`, menjalankannya dengan `asyncio.gather`, dan menghindari pemanggilan yang memblokir event loop',
    'Menangani kegagalan sekelompok task dengan `asyncio.TaskGroup`, `except*`, dan mengujinya dengan `pytest.RaisesGroup`',
  ],
  prerequisites: [{ category: 'python-mahir', chapter: 'membuat-package' }],
  stackVersions: ['Python 3.14.10', 'pytest 9.2.0'],
  // 2026-11-21: bab baru, bab keenam dan terakhir Python Mahir (plans/jalur-python/, K18).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 44 transkrip lewat alat/periksa.sh, dua putaran, tanpa jaringan.
  //     Waktu tunggu time.sleep dan asyncio.sleep dicetak satu desimal dan diperiksa penuh. Waktu
  //     kerja CPU, angka timeit, dan angka cProfile disamarkan runner, sedangkan setiap kesimpulan
  //     yang ditarik prosa dari angka itu dicetak program sebagai boolean yang diperiksa
  //   - angka di prosa adalah hasil komputer perekaman, Intel i3-1115G4 dengan dua inti fisik
  //   - kelima kunci kuis, masing-masing sudah menjadi transkrip di sub-bab yang dirujuknya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - pstats dari file mencetak tanggal di baris pertama, sehingga materi memakai
  //     cProfile.Profile sebagai context manager
  //   - empat pekerja proses hanya sekitar 1,6 kali lebih cepat, karena komputernya dua inti fisik
  //   - pekerja InterpreterPoolExecutor berada di proses utama, terbukti dari os.getpid
  //   - urutan pembatalan di dalam TaskGroup tidak dijamin, sehingga keadaan task dibaca sesudahnya
  //
  // KESALAHAN YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - traceback Executor.map semula menunjuk baris 447 atau 454 di Future.result tergantung
  //     apakah future Medan sudah selesai, kini server Medan menolak sambungan seketika
  //   - urutan baris cProfile dengan waktu hampir sama bisa bertukar, kini hanya dua baris teratas
  //     dengan cumtime yang pasti berbeda
  //   - halaman exceptions Python 3.14 pindah ke builtins/exceptions.html
  //   - klaim CancelledError yang ditelan membuat grup menunggu tanpa akhir semula tanpa rujukan,
  //     diganti kalimat dokumentasi Task Cancellation
  reviewedAt: '2026-11-21',
  lessons: lessonsConcurrency,
  quiz: [
    q(
      'pyh6-q1',
      'Empat pengiriman masing-masing menunggu `time.sleep(0.3)` dijalankan dengan `ThreadPoolExecutor(max_workers=2)`. Berapa lama totalnya?',
      ['0,3 detik', '0,6 detik', '1,2 detik', '0,15 detik'],
      1,
      'Dua thread mengerjakan empat pengiriman dalam dua putaran, masing-masing 0,3 detik. Coba sendiri di sub-bab 6.2 mencetak 0,6 detik.',
    ),
    q(
      'pyh6-q2',
      'Sepuluh thread masing-masing membaca `stok`, menunggu 0,1 detik, lalu menulis nilai yang dibacanya ditambah satu, tanpa kunci. Berapa `stok` akhirnya bila awalnya 0?',
      ['10', '1', '0', 'Error karena thread tidak boleh mengubah variabel global'],
      1,
      'Semua thread membaca 0 sebelum satu pun menulis, lalu saling menimpa dengan 1. Ini race condition di sub-bab 6.2, dan `with kunci:` membuat hasilnya 10.',
    ),
    q(
      'pyh6-q3',
      'Di build bawaan CPython 3.14, mana yang mempercepat hitungan murni yang dibagi ke empat pekerja?',
      [
        '`ThreadPoolExecutor`, karena thread berjalan bersamaan',
        '`ProcessPoolExecutor` atau `InterpreterPoolExecutor`',
        '`asyncio.gather`',
        'Tidak satu pun',
      ],
      1,
      'GIL hanya mengizinkan satu thread menjalankan bytecode Python pada satu waktu. Proses dan interpreter punya GIL sendiri-sendiri, terbukti di sub-bab 6.3.',
    ),
    q(
      'pyh6-q4',
      'Empat coroutine dijalankan dengan `asyncio.gather`, tetapi setiap coroutine memanggil `time.sleep(0.3)`, bukan `await asyncio.sleep(0.3)`. Berapa lama totalnya?',
      ['0,3 detik', '1,2 detik', '0 detik', 'Error, time.sleep tidak boleh di coroutine'],
      1,
      '`time.sleep` tidak menyerahkan giliran dan menahan satu-satunya thread event loop, sehingga keempatnya berurutan. Sub-bab 6.4 mencetak 1,2 detik.',
    ),
    q(
      'pyh6-q5',
      'Dalam `asyncio.TaskGroup`, satu task memunculkan `ConnectionError`. Bentuk apa yang menangkapnya di luar blok `async with`?',
      [
        '`except ConnectionError`',
        '`except* ConnectionError`, karena yang dimunculkan adalah `ExceptionGroup`',
        '`except asyncio.CancelledError`',
        'Tidak bisa ditangkap',
      ],
      1,
      'Dokumentasi `TaskGroup` menyebut kegagalan task digabung menjadi `ExceptionGroup`. Sub-bab 6.5 menangkapnya dengan `except*` dan mengujinya dengan `pytest.RaisesGroup`.',
    ),
  ],
  practice: {
    id: 'python-mahir/concurrency-dan-performa',
    title: 'Praktik bab ini',
    items: [
      'Ukur bagian paling lambat programmu dengan `cProfile`, lalu bandingkan perbaikannya dengan `timeit.repeat`',
      'Ukur pekerjaanmu dengan beberapa ukuran data untuk melihat bagaimana waktunya tumbuh',
      'Jalankan beberapa pekerjaan menunggu dengan `ThreadPoolExecutor`, dan kunci setiap data bersama dengan `with kunci:`',
      'Bandingkan thread dan proses untuk satu hitungan berat di komputermu',
      'Tulis ulang pekerjaan menunggu dengan asyncio dan beri setiap pekerjaan batas waktu dengan `asyncio.timeout`',
      'Jalankan sekelompok task dengan `TaskGroup`, tangani kegagalannya dengan `except*`, dan uji dengan `pytest.RaisesGroup`',
    ],
  },
});

export const pythonMahir = defineCategory({
  slug: 'python-mahir',
  track: 'python',
  order: 3,
  title: 'Python Mahir',
  tagline: 'Program yang bisa diuji, dipasang, dan dipercaya',
  description:
    'Lanjutan Python Menengah untuk program yang dijalankan, diuji, dan dipasang orang lain. Kategori ini membahas iterator dan generator, decorator dan context manager, type hints dengan mypy, testing dengan pytest, membuat package yang bisa dipasang dengan pip, sampai concurrency dan pengukuran performa, dengan program laporan Kopi Pagi sebagai benang merahnya, dari script bertipe sampai package yang dikirim ke semua cabang.',
  chapters: [
    iteratorGenerator,
    decoratorContext,
    typeHints,
    testingPytest,
    membuatPackage,
    concurrencyPerforma,
  ],
});
