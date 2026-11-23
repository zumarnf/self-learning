import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsAlat } from './python-menengah/alat/lessons';
import { lessons as lessonsClassObjek } from './python-menengah/class-objek/lessons';
import { lessons as lessonsException } from './python-menengah/exception/lessons';
import { lessons as lessonsFileData } from './python-menengah/file-data/lessons';
import { lessons as lessonsModul } from './python-menengah/modul/lessons';

/**
 * Python Menengah — the second category of the Python track.
 *
 * For a reader who finished Python Dasar and now writes programs that no longer fit in one file
 * (plans/jalur-python/planning.md, K14). Chapters are registered one at a time as each is written
 * and verified (K8), starting with modules, packages, virtual environments, and pip.
 *
 * Every code block and transcript is replayed exactly as shown with Python 3.14.10 by
 * plans/jalur-python/alat/periksa.sh. Transcripts that talk to PyPI need `PYPI=1` and a container
 * with a network (K15), and the runner enforces the `(.venv) $` prompt while a venv is active (K16).
 */

const modulLingkungan = defineChapter({
  slug: 'modul-dan-lingkungan',
  number: 1,
  title: 'Modul, Package, dan Lingkungan',
  summary:
    'Cara Python menemukan dan menjalankan kode di luar satu file, dari import dan package dengan python -m, virtual environment, dan pip yang benar-benar terhubung ke PyPI, sampai berkeliling standard library sebelum memasang library dari luar.',
  objectives: [
    'Memakai tiga bentuk import, menjelaskan kapan isi modul dijalankan, dan menemukan file yang menutupi modul standard library lewat `__file__`',
    'Menyusun modul menjadi package dan subpackage, memilih absolute atau relative import, dan menjalankan modul dengan python -m dari folder yang benar',
    'Membuat, mengaktifkan, dan memeriksa venv, serta menjelaskan kenapa venv tidak dipindah dan tidak disimpan ke Git',
    'Memasang library dari PyPI dengan versi terkunci, membaca dependency-nya, dan menyiapkan ulang venv dari requirements.txt',
    'Memakai math, random, secrets, statistics, dan sys.argv, serta mencari modul di dokumentasi standard library sebelum memasang library dari luar',
  ],
  prerequisites: [{ category: 'python-dasar', chapter: 'fungsi' }],
  stackVersions: ['Python 3.14.10', 'pip 26.2.2', 'pytest 9.2.0'],
  // 2026-11-20: bab baru, bab pertama Python Menengah (plans/jalur-python/, K14 sampai K16).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 50 transkrip lewat PYPI=1 alat/periksa.sh, dua putaran. Transkrip
  //     pip menghubungi PyPI sungguhan pada 20 November 2026, cache pip dikosongkan per sub-bab,
  //     dan hanya kecepatan serta lama unduh di progress bar yang disamarkan
  //   - pesan venv tanpa ensurepip dan externally-managed-environment di ubuntu:24.04 dengan
  //     Python 3.12.3 (bukti/venv-pip-ubuntu-hasil.txt), dan sum serta math.sqrt di Python 3.11.18
  //     (bukti/python311-math-hasil.txt)
  //   - kelima kunci kuis dijalankan sendiri sebelum ditulis
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - sum([0.1] * 10) memberi 1.0 di Python 3.14, bukan 0.9999999999999999 seperti di 3.11
  //   - saran python -m untuk path kopi_pagi/cetak.py hanya membuang .py, dan sarannya tetap gagal
  //   - folder tanpa __init__.py tetap bisa di-import sebagai namespace package, tanpa error
  //   - venv Python 3.14 membuat symlink 𝜋thon ke python3, tidak dibahas dokumentasi resmi
  //
  // KESALAHAN YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - runner semula mengetik ke pip yang menunggu jaringan di ppoll, sehingga baris keluaran
  //     berikutnya ikut tergema. Diperbaiki, dikunci lulus/poll-bukan-keyboard di uji-runner.py
  //   - contoh fsum lawan sum direncanakan memperlihatkan selisih, padahal di 3.14 hasilnya sama
  //   - tutorial resmi memakai python -m pip, sehingga transkrip pip ditulis ulang dengan bentuk itu
  reviewedAt: '2026-11-20',
  lessons: lessonsModul,
  quiz: [
    q(
      'pym1-q1',
      'Folder project berisi `statistics.py` buatanmu dan `rata_rata.py` yang menjalankan `import statistics`. Modul mana yang di-import saat `python3 rata_rata.py` dijalankan?',
      [
        'Modul statistics milik standard library',
        'File `statistics.py` buatanmu, karena folder script diperiksa lebih dulu',
        'Python menolak dengan SyntaxError karena namanya bentrok',
        'Python memilih file yang lebih baru',
      ],
      1,
      'Isi pertama `sys.path` adalah folder script, sehingga file buatanmu ditemukan sebelum modul standard library. Sejak Python 3.13, pesan `AttributeError`-nya menyarankan mengganti nama file itu, dan `statistics.__file__` membuktikan file mana yang dimuat.',
    ),
    q(
      'pym1-q2',
      'Dari folder project, `kopi_pagi/cetak.py` berisi `from .menu import MENU`. Perintah mana yang berhasil?',
      [
        '`python3 kopi_pagi/cetak.py`',
        '`python3 -m kopi_pagi/cetak.py`',
        '`python3 -m kopi_pagi.cetak`',
        '`cd kopi_pagi`, lalu `python3 cetak.py`',
      ],
      2,
      'Relative import butuh package induk, dan `-m` dengan nama bertitik menjalankan `cetak` sebagai bagian dari package `kopi_pagi`. Dijalankan dengan path, dari folder mana pun, file itu tidak punya package dan gagal dengan `ImportError`. `-m` dengan garis miring ditolak karena bukan nama modul.',
    ),
    q(
      'pym1-q3',
      'Apa yang dilakukan `source .venv/bin/activate`?',
      [
        'Menaruh folder `.venv/bin` di depan PATH, sehingga `python` dan `pip` menunjuk ke venv',
        'Memasang library dari `requirements.txt` ke venv',
        'Membuat venv baru di folder `.venv`',
        'Menyalin Python sistem ke dalam folder project',
      ],
      0,
      'Dokumentasi resmi menyebut script aktivasi menaruh folder program venv di depan PATH, sehingga perintah `python` memanggil interpreter venv. Prompt berubah menjadi `(.venv) $`, dan `which python` membuktikannya.',
    ),
    q(
      'pym1-q4',
      'Kenapa iniconfig, packaging, pluggy, dan pygments ikut terpasang saat menjalankan `python -m pip install pytest==9.2.0`?',
      [
        'pip selalu memasang library yang populer',
        'Venv baru selalu sudah berisi library itu',
        'Karena `requirements.txt` memintanya',
        'Keempatnya dependency pytest, dan pip memasangnya dengan versi terbaru yang memenuhi syarat',
      ],
      3,
      'Keterangan pytest di PyPI menyebut dependency beserta syarat versinya, seperti `pluggy<2,>=1.6`. pip memilih versi terbaru yang memenuhi syarat pada hari itu, sehingga hanya pytest yang terkunci tepat. `pip freeze` mengunci semuanya.',
    ),
    q(
      'pym1-q5',
      'Kenapa kode voucher tidak boleh dibuat dengan modul `random`?',
      [
        '`random` terlalu lambat untuk banyak kode',
        'Dokumentasi `random` menyebut generatornya tidak boleh dipakai untuk keamanan, dan urutannya bisa diulang dari seed',
        '`random` hanya bisa menghasilkan angka',
        '`random` tidak termasuk standard library',
      ],
      1,
      'Seed membuat urutan `random` bisa diulang persis, sifat yang berguna untuk simulasi tetapi berbahaya untuk kode rahasia. Dokumentasi resmi menunjuk modul `secrets` untuk token, password, dan kode seperti voucher.',
    ),
  ],
  practice: {
    id: 'python-menengah/modul-dan-lingkungan',
    title: 'Praktik bab ini',
    items: [
      'Pecah satu script panjang milikmu menjadi dua modul, lalu buktikan dengan `print` bahwa isi modul hanya dijalankan sekali walau di-import dua kali',
      'Buat file `random.py` di folder percobaan, jalankan script yang meng-import random, baca pesannya, lalu perbaiki dengan mengganti nama file',
      'Susun modul Kopi Pagi menjadi package `kopi_pagi` dengan subpackage `laporan`, lalu jalankan setiap modulnya dengan `python3 -m` dari folder project',
      'Buat venv, aktifkan, lalu buktikan dengan `which python` dan `pip --version` bahwa keduanya menunjuk `.venv`',
      'Pasang pytest 9.2.0, simpan `pip freeze` ke `requirements.txt`, lalu bangun venv kedua di folder lain dari file itu dan bandingkan hasil freeze-nya',
      'Hitung rata-rata, median, dan target penjualan seminggu cabangmu hanya dengan modul standard library',
    ],
  },
});

const exception = defineChapter({
  slug: 'exception',
  number: 2,
  title: 'Exception',
  summary:
    'Exception sebagai alat, bukan akhir program. Menangkapnya dengan try dan except, memunculkannya sendiri dengan raise dan chaining, membuat jenis exception sendiri, menjamin pembersihan dengan finally dan with, melaporkan banyak kesalahan sekaligus dengan ExceptionGroup, lalu meninggalkan jejak lewat logging.',
  objectives: [
    'Menangkap exception dengan `try`, beberapa `except`, `as`, dan `else`, serta memilih tingkat pemanggilan yang tepat untuk menanganinya',
    'Memunculkan `ValueError` atau `TypeError` dengan pesan yang menyebut nilainya, meneruskan exception dengan `raise`, dan membaca chaining `from` serta `from None` di traceback',
    'Membuat keluarga exception sendiri yang diturunkan dari `Exception`, dan menulis `except` dari jenis yang paling khusus',
    'Menjamin pembersihan dengan `finally` dan `with`, serta mengumpulkan kesalahan dengan `ExceptionGroup` lalu memilahnya dengan `except*`',
    'Mengganti `print` diagnosa dengan `logging` yang levelnya bisa diatur, mencatat ke file, dan memakai `logger.exception` di dalam handler',
  ],
  prerequisites: [{ category: 'python-menengah', chapter: 'modul-dan-lingkungan' }],
  stackVersions: ['Python 3.14.10'],
  // 2026-11-21: bab baru, bab kedua Python Menengah (plans/jalur-python/, K14).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 69 transkrip lewat alat/periksa.sh, dua putaran, tanpa jaringan
  //   - except tanpa kurung dan return di dalam finally di Python 3.11.18
  //     (bukti/except-tanpa-kurung-hasil.txt, bukti/return-finally-hasil.txt)
  //   - kelima kunci kuis, masing-masing sudah menjadi transkrip di sub-bab yang dirujuknya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - "²".isdigit() bernilai True tetapi int("²") gagal, sehingga minta_jumlah di praktik
  //     Python Dasar 5.6 bisa berhenti dengan ValueError. Dijadikan studi kasus 2.1
  //   - Logger.warn belum dihapus di 3.14, hanya mencetak DeprecationWarning, dan tanpa pengaturan
  //     pesannya keluar polos lewat handler of last resort
  //
  // KESALAHAN YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - NameError di dalam handler dan di baris except ternyata tidak memberi saran Did you mean,
  //     jadi materi tidak menjanjikannya
  //   - 156000 // 0 di 3.14 menulis division by zero, sedangkan 3.11 menulis integer division or
  //     modulo by zero (bukti/bagi-nol-hasil.txt). Materi memakai keluaran 3.14
  //   - studi kasus logging semula menghapus file log dengan rm, perintah yang sengaja tidak
  //     diizinkan runner, sehingga ditulis ulang memakai file log tersendiri
  reviewedAt: '2026-11-21',
  lessons: lessonsException,
  quiz: [
    q(
      'pym2-q1',
      'Di `patungan_else.py`, `int(teks)` dijaga `try` dan pembagiannya ditaruh di blok `else`. Apa yang terjadi saat kasir mengetik 0?',
      [
        'Tercetak bukan angka bulat dari `except ValueError`',
        '`ZeroDivisionError` muncul sebagai traceback, karena exception di blok `else` tidak ditangani `except` sebelumnya',
        'Program mencetak hasil bagi 0',
        'Blok `else` dilewati dan program selesai tanpa keluaran',
      ],
      1,
      'Ketikan 0 lolos dari `int()`, sehingga `except ValueError` tidak dijalankan dan blok `else` berjalan. Language reference menyebut exception di blok `else` tidak ditangani `except` sebelumnya, sehingga `ZeroDivisionError` tampil apa adanya, bukan disamarkan sebagai salah ketik.',
    ),
    q(
      'pym2-q2',
      'Kapan kalimat `The above exception was the direct cause of the following exception` muncul di traceback?',
      [
        'Saat exception kedua dimunculkan dengan `raise ... from err` di dalam `except`',
        'Saat handler berisi salah ketik sehingga muncul `NameError`',
        'Saat exception dimunculkan dengan `from None`',
        'Saat exception yang sama dimunculkan lagi dengan `raise` tanpa argumen',
      ],
      0,
      '`from err` menyimpan exception asal di `__cause__` dan menyatakannya sebagai penyebab langsung. Exception yang muncul tanpa sengaja di dalam `except` memakai kalimat During handling, `from None` menyembunyikan exception asal, dan `raise` tanpa argumen tidak membuat exception baru.',
    ),
    q(
      'pym2-q3',
      '`StokHabisError` turunan `KasirError`. Di sebuah `try`, `except KasirError` yang mencetak kasir ditulis di atas `except StokHabisError` yang mencetak stok. Apa yang dicetak saat `StokHabisError` dimunculkan?',
      [
        'stok',
        'stok, lalu kasir',
        'kasir',
        'Tidak ada, karena Python menolak urutan itu dengan `SyntaxError`',
      ],
      2,
      'Python memeriksa `except` dari atas dan berhenti di blok pertama yang cocok. `except KasirError` cocok untuk semua turunannya, sehingga handler `StokHabisError` di bawahnya tidak pernah dijalankan, dan Python tidak memberi peringatan apa pun.',
    ),
    q(
      'pym2-q4',
      'Fungsi `ada_stok` berisi `return STOK[nama] > 0` di blok `try` dan `return True` di blok `finally`. Apa hasil `ada_stok("Matcha")` di Python 3.14 bila Matcha tidak ada di `STOK`?',
      [
        'Traceback `KeyError` karena Matcha tidak ada',
        '`SyntaxError`, sehingga program tidak dijalankan sama sekali',
        'False, karena stoknya tidak ditemukan',
        '`SyntaxWarning` saat kode dibaca, lalu True karena `return` di `finally` membuang `KeyError`',
      ],
      3,
      '`return` di dalam `finally` membuang exception yang sedang disimpan dan menimpa nilai kembalian. Python 3.14 memperingatkannya dengan `SyntaxWarning` sesuai PEP 765, tetapi tetap menjalankan programnya.',
    ),
    q(
      'pym2-q5',
      'Sebuah script memanggil `logging.warning("Shift pagi dibuka")`, lalu `logging.basicConfig(level=logging.DEBUG)`, lalu `logging.debug("Menghitung diskon")`. Kenapa catatan DEBUG tidak tampil?',
      [
        'Catatan DEBUG memang tidak pernah ditampilkan ke layar',
        '`logging.warning` sudah memanggil `basicConfig` dengan pengaturan bawaan, sehingga panggilan berikutnya tidak melakukan apa pun',
        '`basicConfig` hanya bekerja bila diberi `filename`',
        'Level harus ditulis sebagai teks `"debug"`',
      ],
      1,
      'Fungsi logging tingkat modul memanggil `basicConfig` otomatis bila belum ada handler, dan `basicConfig` tidak melakukan apa pun bila root logger sudah punya handler. Panggil `basicConfig` sebelum catatan pertama, atau pakai `force=True`.',
    ),
  ],
  practice: {
    id: 'python-menengah/exception',
    title: 'Praktik bab ini',
    items: [
      'Tulis ulang fungsi input angka milikmu dengan gaya EAFP, lalu uji dengan ketikan ², dua, 0, dan angka yang diapit spasi',
      'Ubah satu fungsi yang mengembalikan `-1` saat gagal menjadi fungsi yang memunculkan `ValueError` dengan pesan yang menyebut nilainya',
      'Ganti `KeyError` dari pencarian dict dengan `ValueError` memakai `from err`, lalu bandingkan traceback-nya dengan versi `from None`',
      'Buat keluarga exception untuk programmu dengan satu induk dan dua turunan, lalu buktikan pentingnya urutan `except` dengan membaliknya',
      'Kumpulkan semua kesalahan dari satu daftar data dengan `add_note` dan `ExceptionGroup`, lalu pilah hasilnya dengan `except*`',
      'Ganti `print` diagnosa di programmu dengan `logging`, simpan catatannya ke file, lalu matikan catatan DEBUG hanya dengan mengubah level',
    ],
  },
});

const fileData = defineChapter({
  slug: 'file-dan-data',
  number: 3,
  title: 'File dan Format Data',
  summary:
    'Data yang bertahan sesudah program ditutup. File teks dengan encoding yang benar, pathlib untuk file dan folder, CSV dan JSON untuk data tabel dan bertingkat, tanggal dan zona waktu dengan datetime dan zoneinfo, lalu praktik laporan harian dari ekspor mesin kasir.',
  objectives: [
    'Membaca dan menulis file teks dengan `with open`, memilih mode `"w"`, `"a"`, atau `"x"`, dan selalu menulis `encoding="utf-8"`',
    'Merangkai path dengan `Path`, membuat folder, mencari file dengan `glob`, dan membuat path dari folder script',
    'Membaca dan menulis CSV dengan `csv.reader`, `DictReader`, dan `DictWriter`, termasuk pemisah lain dan BOM',
    'Menyimpan data bertingkat sebagai JSON, membaca data pesanan, dan menangani `JSONDecodeError`',
    'Menghitung durasi dan mengubah waktu UTC ke WIB atau WITA dengan `datetime` aware dan `zoneinfo`, lalu menyusunnya menjadi laporan harian yang bisa diuji',
  ],
  prerequisites: [{ category: 'python-menengah', chapter: 'exception' }],
  stackVersions: ['Python 3.14.10'],
  // 2026-11-21: bab baru, bab ketiga Python Menengah (plans/jalur-python/, K14 dan K17).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 69 transkrip lewat alat/periksa.sh, dua putaran, tanpa jaringan.
  //     Setiap file yang dibaca materi dibuat oleh blok sebelumnya di sub-bab yang sama
  //   - Path.copy, json tanpa catatan error, pesan koma berlebih, dan date.strptime di Python
  //     3.11.18 (bukti/path-copy-hasil.txt, json-catatan-hasil.txt, json-koma-hasil.txt,
  //     date-strptime-hasil.txt)
  //   - kelima kunci kuis, masing-masing sudah menjadi transkrip di sub-bab yang dirujuknya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - csv.writer menulis akhir baris \r\n bahkan di Linux, terlihat sebagai ^M di cat -A
  //   - koma berlebih di JSON dilaporkan Python 3.11 sebagai Expecting property name enclosed in
  //     double quotes, sedangkan 3.14 menyebut Illegal trailing comma before end of object
  //   - ZoneInfo("WIB") menghasilkan dua traceback berantai, karena paket tzdata dicoba dulu
  //
  // KESALAHAN YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - sepuluh rujukan Bab 2 ternyata dialihkan ke builtins/, tersembunyi oleh filter grep yang
  //     salah saat bab itu diperiksa. Diperbaiki, dan seluruh 64 URL jalur Python diperiksa ulang
  //   - program praktik semula memuat baris sampai 100 karakter dan JSON yang urutannya berbeda
  //     dengan laporan teks. Dirapikan sebelum direkam ulang
  reviewedAt: '2026-11-21',
  lessons: lessonsFileData,
  quiz: [
    q(
      'pym3-q1',
      'File `coba.txt` ditulis berisi A dengan mode `"w"`, ditambah B dengan mode `"a"`, lalu dibuka lagi dengan mode `"w"` dan ditulis C. Apa isinya di akhir?',
      ['A, B, lalu C', 'Hanya C', 'A dan C', 'B dan C'],
      1,
      'Mode `"w"` mengosongkan file lebih dulu setiap kali dibuka, sehingga A dan B hilang saat C ditulis. Tidak ada peringatan apa pun, jadi periksa huruf mode setiap kali menyalin blok `with`.',
    ),
    q(
      'pym3-q2',
      'Script berisi `open("setoran.txt", encoding="utf-8")` berhasil dari folder `belajar-python`, tetapi gagal dengan `FileNotFoundError` saat dijalankan dengan `python belajar-python/hitung_setoran.py` dari folder di atasnya. Kenapa?',
      [
        'Python tidak bisa menjalankan script dari folder lain',
        'File-nya terkunci oleh run sebelumnya',
        'Nama file relatif dicari di folder kerja, bukan di folder script',
        'Encoding-nya harus ditulis berbeda di folder lain',
      ],
      2,
      'Dokumentasi `open()` menyebut path relatif dihitung dari folder kerja. Rangkai path dari `Path(__file__).parent` supaya file data selalu dicari di samping script.',
    ),
    q(
      'pym3-q3',
      'Kenapa `baris.split(",")` salah untuk baris CSV `T002,MK-05,"Roti bakar, keju",1,15000`?',
      [
        'Koma di dalam nilai berkutip ikut memecah, sehingga kolomnya tergeser',
        '`split` tidak bisa dipakai untuk string yang memuat kutip',
        'Angka di baris itu harus diubah dengan `int()` lebih dulu',
        'Baris CSV harus dibaca dengan mode `"rb"`',
      ],
      0,
      '`split` tidak mengenal aturan kutip CSV, sehingga baris itu menjadi enam bagian dan kutipnya ikut masuk. `csv.reader` membaca nilai berkutip sebagai satu kolom.',
    ),
    q(
      'pym3-q4',
      'Apa hasil `json.loads(json.dumps({1: ("Kopi susu", 18000)}))`?',
      [
        "`{1: ('Kopi susu', 18000)}`",
        "`{1: ['Kopi susu', 18000]}`",
        "`{'1': ('Kopi susu', 18000)}`",
        "`{'1': ['Kopi susu', 18000]}`",
      ],
      3,
      'Kunci object JSON selalu string, dan tuple menjadi array yang dibaca kembali sebagai list. Data yang akan disimpan sebagai JSON sebaiknya memakai kunci string sejak awal.',
    ),
    q(
      'pym3-q5',
      'Aplikasi pesan antar mencatat pesanan pukul 00.05 UTC untuk cabang Makassar. Pukul berapa pesanan itu di zona `Asia/Makassar`?',
      ['07.05 WIB', '08.05 WITA', '00.05 WITA', '23.05 WITA hari sebelumnya'],
      1,
      'WITA delapan jam di depan UTC, sehingga `astimezone(ZoneInfo("Asia/Makassar"))` memberi 08.05. Saatnya sama dengan 07.05 WIB di Bogor, hanya tulisannya yang berbeda.',
    ),
  ],
  practice: {
    id: 'python-menengah/file-dan-data',
    title: 'Praktik bab ini',
    items: [
      'Tambahkan sepuluh setoran ke file teks dengan mode `"a"`, lalu jumlahkan dengan membaca baris demi baris memakai `encoding="utf-8"`',
      'Susun folder per tanggal dengan `pathlib`, lalu buat rekap yang diurutkan berdasarkan nama folder',
      'Baca satu ekspor CSV dari spreadsheet milikmu dengan `DictReader`, termasuk file yang memakai titik koma atau BOM',
      'Simpan dan muat ulang satu struktur data bertingkat dengan `json`, lalu periksa file-nya dengan `python -m json`',
      'Ubah tiga waktu UTC menjadi WIB, WITA, dan WIT dengan `zoneinfo`, lalu tulis hasilnya dalam ISO 8601',
      'Tambahkan pemeriksaan header ke `baca_transaksi` di praktik 3.6, sehingga ekspor dengan nama kolom lain ditolak dengan pesan yang jelas',
    ],
  },
});

const classObjek = defineChapter({
  slug: 'class-dan-objek',
  number: 4,
  title: 'Class dan Objek',
  summary:
    'Jenis objek buatan sendiri untuk program yang makin besar. Class dan instance, property untuk menjaga atribut, special method supaya objek bekerja dengan fungsi dan operator bawaan, inheritance dan komposisi, dataclass untuk class data, dan enum untuk pilihan yang tetap.',
  objectives: [
    'Membuat class dengan `__init__`, `self`, dan method, serta membedakan atribut instance dari class variable',
    'Menjaga atribut dengan `@property` dan setter yang memeriksa nilai, lalu memakai `@classmethod` dan `@staticmethod` di tempat yang tepat',
    'Menulis `__repr__`, `__str__`, `__eq__`, `__hash__`, `__lt__`, `__len__`, dan `__contains__` supaya objek bisa dicetak, dibandingkan, diurutkan, dan dimasukkan ke set',
    'Membuat class turunan dengan `super()`, exception yang membawa atribut sendiri, dan memilih komposisi untuk hubungan punya',
    'Menulis class data dengan `@dataclass` dan `__post_init__`, serta mengganti string penanda dengan `Enum` dan `StrEnum`',
  ],
  prerequisites: [{ category: 'python-menengah', chapter: 'file-dan-data' }],
  stackVersions: ['Python 3.14.10'],
  // 2026-11-21: bab baru, bab keempat Python Menengah (plans/jalur-python/, K14).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 62 transkrip lewat alat/periksa.sh, dua putaran, tanpa jaringan.
  //     Alamat memori di repr bawaan objek berubah setiap run dan disamarkan runner
  //   - kelima kunci kuis, masing-masing sudah menjadi transkrip di sub-bab yang dirujuknya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - NameError karena self. lupa ditulis di method menyarankan self.harga
  //   - pesan unhashable di 3.14 berbunyi cannot use 'Menu' as a set element
  //   - frozen=True hanya dangkal, isi list di dalam field tetap bisa diubah
  //   - field dataclass tanpa anotasi diam-diam menjadi class variable
  //
  // KESALAHAN YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - rujukan unpacking bintang semula menunjuk Dasar 4.2, padahal materinya di Dasar 5.2
  //   - struk studi kasus 4.4 semula mencetak harga normal untuk menu promo, sehingga MenuPromo
  //     diberi __str__ sendiri sebelum materi ditulis
  //   - rujukan PEP 8 semula memakai source PEP, berbeda dengan Python Dasar yang memakai Python
  reviewedAt: '2026-11-21',
  lessons: lessonsClassObjek,
  quiz: [
    q(
      'pym4-q1',
      'Class `Pesanan` menulis `item = []` di badan class, di luar method. `meja1` menambah Kopi susu dan `meja2` menambah Latte. Apa isi `meja2.item`?',
      [
        "`[('Latte', 1)]`",
        "`[('Kopi susu', 2), ('Latte', 1)]`",
        'List kosong',
        '`AttributeError`, karena `item` milik class',
      ],
      1,
      'List di badan class adalah class variable yang dibuat sekali dan dipakai bersama semua instance. Buat list di `__init__` dengan `self.item = []` supaya setiap pesanan punya list sendiri.',
    ),
    q(
      'pym4-q2',
      'Getter sebuah property ditulis `return self.harga`, padahal nilainya disimpan di `self._harga`. Apa yang terjadi saat `kopi.harga` dibaca?',
      [
        'Nilai 18000 dari `_harga`',
        'None, karena getter tidak menemukan apa pun',
        '`RecursionError`, karena getter memanggil dirinya sendiri',
        "`AttributeError: property 'harga' of 'Menu' object has no setter`",
      ],
      2,
      'Membaca `self.harga` di dalam getter menjalankan getter yang sama lagi tanpa henti. Getter harus membaca atribut penyimpannya, `self._harga`.',
    ),
    q(
      'pym4-q3',
      '`Menu` mendefinisikan `__eq__` tetapi tidak `__hash__`. Apa yang terjadi pada `{kopi}`?',
      [
        'Set berisi satu menu',
        'Set kosong',
        'Python memakai hash dari `__eq__`',
        "`TypeError: cannot use 'Menu' as a set element (unhashable type: 'Menu')`",
      ],
      3,
      'Language reference menyebut class yang mendefinisikan `__eq__` tanpa `__hash__` otomatis tidak bisa di-hash. Tulis `__hash__` dari atribut yang sama dengan `__eq__`.',
    ),
    q(
      'pym4-q4',
      'Sebuah dataclass menulis field `harga: int`. Apa yang terjadi pada `Menu("KP-09", "Teh tarik", "lima belas ribu")`?',
      [
        'Instance dibuat tanpa error, karena dataclass tidak memeriksa anotasi tipe',
        '`TypeError`, karena harga bukan int',
        '`ValueError`, karena teks tidak bisa diubah menjadi angka',
        'Harga diubah otomatis menjadi 0',
      ],
      0,
      'Dokumentasi dataclasses menyebut anotasi dipakai untuk menemukan field, bukan untuk memeriksa tipe. Taruh pemeriksaan di `__post_init__`.',
    ),
    q(
      'pym4-q5',
      'Apa hasil `StatusPesanan.BARU == 1` bila `StatusPesanan` turunan `Enum` dengan `BARU = 1`?',
      [
        'True',
        'False, karena member `Enum` biasa tidak sama dengan nilainya',
        '`TypeError`, karena member tidak bisa dibandingkan',
        '`ValueError`, karena 1 bukan member',
      ],
      1,
      'Enum HOWTO menyebut perbandingan dengan nilai yang bukan member selalu tidak sama. Bandingkan `StatusPesanan.BARU.value == 1`, atau pakai `StrEnum` bila member memang harus sama dengan teks.',
    ),
  ],
  practice: {
    id: 'python-menengah/class-dan-objek',
    title: 'Praktik bab ini',
    items: [
      'Ubah satu dict atau tuple di programmu menjadi class dengan `__init__` dan satu method, lalu cetak beberapa instance-nya',
      'Tambahkan property dengan setter yang menolak nilai tidak masuk akal, lalu buktikan `__init__` ikut memeriksanya',
      'Beri class-mu `__repr__`, `__eq__`, `__hash__`, dan `__lt__`, lalu masukkan instance-nya ke set dan urutkan dengan `sorted`',
      'Buat satu class turunan yang memanggil `super().__init__`, dan satu exception yang membawa atribut sendiri',
      'Tulis ulang class datamu sebagai dataclass dengan `__post_init__`, lalu ubah menjadi JSON dengan `asdict`',
      'Ganti status berbentuk string di programmu dengan `Enum`, lalu pakai member-nya di `match`',
    ],
  },
});

const alatSehariHari = defineChapter({
  slug: 'alat-sehari-hari',
  number: 5,
  title: 'Alat Kerja Sehari-hari',
  summary:
    'Alat dari standard library yang dipakai hampir di setiap program. `Counter`, `defaultdict`, dan `deque` untuk menghitung dan mengelompokkan, regular expression untuk teks berpola, dan argparse untuk program command line, lalu semuanya dirangkai menjadi CLI laporan harian.',
  objectives: [
    'Menghitung dengan `Counter` termasuk `most_common` dan `total`, mengelompokkan dengan `defaultdict`, dan menyimpan antrean dengan `deque`',
    'Memeriksa dan mengambil teks berpola dengan `re.fullmatch`, `re.search`, group, `findall`, dan `sub`, memakai raw string untuk polanya',
    'Membaca argumen command line dengan `argparse`, termasuk `type`, `default`, `choices`, `store_true`, dan pesan help',
    'Menyusun program command line yang mengembalikan status keluar dan menulis error ke stderr lewat logging',
  ],
  prerequisites: [{ category: 'python-menengah', chapter: 'class-dan-objek' }],
  stackVersions: ['Python 3.14.10'],
  // 2026-11-21: bab baru, bab kelima dan terakhir Python Menengah (plans/jalur-python/, K14).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 37 transkrip lewat alat/periksa.sh, dua putaran, tanpa jaringan
  //   - status keluar laporan.py di 5.4 (1 saat file hilang, 2 untuk salah pakai, 0 saat berhasil)
  //     dijalankan terpisah karena runner tidak menampilkan status, bukti di
  //     plans/jalur-python/bukti/status-keluar-laporan-hasil.txt
  //   - kelima kunci kuis, masing-masing sudah menjadi transkrip di sub-bab yang dirujuknya
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - re.match pada KP-012 tetap cocok dengan KP-01, alasan fullmatch dipakai untuk validasi
  //   - most_common dengan hitungan sama mengikuti urutan pertama kali muncul
  //   - deque menolak slice dengan TypeError sequence index must be integer
  //   - args.batas-stok dibaca sebagai pengurangan, sehingga error-nya menyebut atribut batas
  //   - Python 3.14 menebak pilihan argparse yang salah ketik lewat suggest_on_error
  //
  // KESALAHAN YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - contoh len("\d") di 5.2 memunculkan SyntaxWarning, diganti len("\b")
  //   - diskon.py di 5.3 semula ikut mengganti koma di teks "persen, bayar" saat memformat rupiah
  //   - baris usage di 5.3 dan 5.4 semula melebihi 80 kolom, dipendekkan dengan metavar
  reviewedAt: '2026-11-21',
  lessons: lessonsAlat,
  quiz: [
    q(
      'pym5-q1',
      'Bila `terjual = Counter(["KP-01", "MK-05", "KP-01"])`, apa hasil `terjual["KP-09"]`?',
      ['0', 'None', "`KeyError: 'KP-09'`", '`TypeError`, karena KP-09 tidak ada di list'],
      0,
      'Dokumentasi `Counter` menyebut kunci yang tidak ada memberi hitungan nol, bukan `KeyError`. Hitungan bisa langsung dibaca tanpa memeriksa `in` lebih dulu.',
    ),
    q(
      'pym5-q2',
      'Kenapa `defaultdict(list())` gagal dengan `TypeError: first argument must be callable or None`?',
      [
        '`list()` sudah menjadi list kosong, padahal defaultdict butuh fungsi pembuat nilai seperti `list`',
        'defaultdict tidak bisa menyimpan list sebagai nilai',
        'defaultdict harus diimpor dari `builtins`, bukan dari `collections`',
        'Argumen pertama defaultdict harus berupa kunci awal',
      ],
      0,
      'defaultdict memanggil argumen pertamanya setiap kali kunci baru dibaca, sehingga yang diberikan harus fungsinya, `defaultdict(list)`, bukan hasil pemanggilannya.',
    ),
    q(
      'pym5-q3',
      'Apa hasil `re.match(r"[A-Z]{2}-\\d{2}", "KP-012")`?',
      [
        'None, karena teksnya kelebihan satu angka',
        "Match object dengan `match='KP-01'`, karena match hanya memeriksa awal teks",
        "Match object dengan `match='KP-012'`",
        '`re.PatternError`, karena polanya tidak lengkap',
      ],
      1,
      '`re.match` hanya mengharuskan pola cocok di awal teks, dan sisa teks dibiarkan. Untuk memastikan seluruh teks berbentuk kode menu, pakai `re.fullmatch`.',
    ),
    q(
      'pym5-q4',
      'Option `--batas-stok` dibaca dengan `print(args.batas-stok)`. Apa yang terjadi?',
      [
        'Angka batas stok tercetak',
        "`AttributeError: 'Namespace' object has no attribute 'batas'`",
        'argparse menolak nama option yang memakai tanda hubung',
        '`NameError`, karena `stok` belum didefinisikan',
      ],
      1,
      'Python membaca tanda hubung sebagai pengurangan, sehingga yang dicari lebih dulu adalah atribut `batas`. argparse menyimpan option itu sebagai `args.batas_stok`, dengan garis bawah.',
    ),
    q(
      'pym5-q5',
      'Program dijalankan dengan `python laporan.py > hasil.txt`, tetapi tanggalnya lupa ditulis. Apa isi `hasil.txt`?',
      [
        'Pesan usage dan error dari argparse',
        'Kosong, karena usage dan error ditulis ke stderr, bukan stdout',
        'Namespace dengan tanggal None',
        'File tidak dibuat sama sekali',
      ],
      1,
      'argparse menulis pesan kesalahan ke stderr, sedangkan pengalihan ke file hanya menangkap stdout. Pesannya tetap tampil di terminal, dan file yang dibuat shell tetap kosong.',
    ),
  ],
  practice: {
    id: 'python-menengah/alat-sehari-hari',
    title: 'Praktik bab ini',
    items: [
      'Hitung kode atau kata yang paling sering muncul di salah satu file datamu dengan `Counter.most_common`',
      'Kelompokkan baris datamu dengan `defaultdict(list)`, lalu simpan lima baris terakhir dengan `deque(maxlen=5)`',
      'Tulis satu pola `re.fullmatch` untuk bentuk kode atau nomor di datamu, lengkap dengan tiga contoh yang harus ditolak',
      'Ganti `sys.argv` di salah satu script-mu dengan `argparse`, dan beri setiap argumen `help` yang jelas',
      'Tambahkan `choices` dan satu `type` buatan sendiri yang menolak nilai salah dengan `ArgumentTypeError`',
      'Tambahkan field `kategori` ke `Menu` di praktik 5.4, lalu tampilkan porsi per kategori dengan `Counter`',
    ],
  },
});

export const pythonMenengah = defineCategory({
  slug: 'python-menengah',
  track: 'python',
  order: 2,
  title: 'Python Menengah',
  tagline: 'Dari satu file sampai program yang tersusun',
  description:
    'Lanjutan Python Dasar untuk menyusun program yang lebih besar. Kategori ini membahas modul, package, virtual environment, dan pip, lalu exception, file dan format data, class dan objek, sampai alat kerja sehari-hari dari standard library, dengan contoh dari program kasir Kopi Pagi yang ditutup dengan program command line laporan harian.',
  chapters: [modulLingkungan, exception, fileData, classObjek, alatSehariHari],
});
