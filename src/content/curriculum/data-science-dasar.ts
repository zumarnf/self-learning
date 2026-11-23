import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsDasarPython } from './data-science-dasar/dasar-python/lessons';
import { lessons as lessonsMemulai } from './data-science-dasar/memulai/lessons';
import { lessons as lessonsNumpy } from './data-science-dasar/numpy/lessons';
import { lessons as lessonsPandas } from './data-science-dasar/pandas-dasar/lessons';

/**
 * Python untuk Data — the first category of the Data Science track.
 *
 * Written for a reader who has never programmed. The category teaches Python itself, then NumPy
 * and pandas, on the same Kopi Pagi data the Spreadsheet track uses, so a reader arriving from
 * there recognises every table (plans/jalur-data-science/planning.md, K5 and K8).
 *
 * Every Python output was produced by a real Jupyter kernel in the uji-py:3.14 image (Python
 * 3.14.10, pandas 3.1.0, NumPy 2.5.4, JupyterLab 4.6.5) through
 * plans/jalur-data-science/alat/jalankan.py. Windows and macOS installers cannot run on the
 * machine the material was written on, so their steps come only from the official Python
 * documentation, and the lessons say so.
 */

const memulai = defineChapter({
  slug: 'memulai-data-science',
  number: 1,
  title: 'Memulai Data Science',
  summary:
    'Apa yang dikerjakan data science dan alur kerjanya, memasang Python dan virtual environment, menjalankan JupyterLab dengan aman, memahami kernel dan urutan sel, lalu membaca traceback dari bawah.',
  objectives: [
    'Membedakan pertanyaan yang menggambarkan, menjelaskan, dan menebak, lalu memilih spreadsheet atau Python untuk masing-masing',
    'Memasang Python 3.14, membuat dan mengaktifkan virtual environment, lalu memasang library dengan versi terkunci dan requirements.txt',
    'Menjalankan JupyterLab dari folder project, menjaga token-nya, dan membersihkan hasil sel sebelum membagikan notebook',
    'Menjelaskan hidden state di kernel dan memakai Restart Kernel and Run All Cells sebelum mempercayai hasil',
    'Membaca traceback dari baris terakhir, menemukan baris milik sendiri di antara baris library, dan mengenali hasil salah yang tidak memunculkan error',
  ],
  prerequisites: [],
  stackVersions: [
    'Python 3.14.10',
    'JupyterLab 4.6.5',
    'IPython 9.18.1',
    'pandas 3.1.0',
    'pip 26.2.2',
  ],
  // 2026-11-03: bab baru, bab pertama jalur Data Science (plans/jalur-data-science/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - semua sel Python lewat alat/jalankan.py di kernel Jupyter sungguhan (image uji-py:3.14).
  //     Kasus di plans/jalur-data-science/kasus/d1-*.py, keluaran di keluaran/d1-*.txt
  //   - alur venv dan pip install di container python:3.14-slim yang bersih, termasuk isi .venv,
  //     ukuran 482 MB, 99 library, dan file .gitignore otomatis
  //   - error Ubuntu di container ubuntu:24.04: python tidak ada, ensurepip, dan
  //     externally-managed-environment
  //   - pip install numpy==2.5.4 di python:3.11-slim, dan pip install panda yang salah ketik di
  //     container sekali pakai tanpa folder project
  //   - log jupyter lab, pindah ke port 8889, dan token yang ditolak (302, 403, 200)
  //   - shortcut JupyterLab dibaca dari schema bawaan 4.6.5 (alat/shortcut-jlab.py)
  //   - interrupt dan restart kernel lewat jupyter_client (alat/uji-interrupt.py)
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - pip install panda SUKSES memasang library lain, lengkap dengan langkah build
  //   - di kernel Jupyter tidak ada saran Did you mean, dan kurung yang belum ditutup menjadi
  //     _IncompleteInputError. Di terminal keduanya lebih membantu
  //   - float("18.000") * 3 menghasilkan 54.0 tanpa error
  //   - penjualan["total"].sum() tampil np.int64(205000) sejak NumPy 2
  //   - head(3) membuang Teh tarik yang seri dengan Latte
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - asal nama pandas dari panel data dan logo dua ular Python ditulis dari ingatan, tidak
  //     ditemukan di sumber resmi, dihapus. Asal nama Python dan Jupyter dibuktikan dari FAQ dan
  //     dokumentasi resminya
  //   - traceback KeyError semula ditulis 66 baris dari sel yang salah. Dihitung ulang, 52 baris
  //   - pemotongan baris help(round) semula ditulis dari ingatan, disalin ulang dari keluaran asli
  //   - URL library/exceptions.html dan library/functions.html Python 3.14 ternyata 301 ke
  //     builtins/, dipakai alamat finalnya
  //
  // TERTANGKAP REVIEW 2026-11-03, SESUDAH MATERI DITULIS:
  //   - daftar .venv disebut keluaran ls -a padahal direkam dengan ls biasa dan .gitignore
  //     ditambah tangan. Direkam ulang (keluaran/d1-2-venv-ls-a.txt): ada . dan .., dan
  //     .gitignore berisi baris komentar sebelum *
  //   - Python 3.12 Ubuntu 24.04 cukup semula hanya disimpulkan dari PyPI. Kini dijalankan di
  //     container ubuntu:24.04 (keluaran/d1-2-ubuntu2404-py312.txt)
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Diperbaiki: kapsi 1.2 menyebut 99 library lain, padahal 99 adalah seluruh paket (4 diminta, 95
  // dependency). Kapsi pemisahan sel di 1.5 dipindah ke blok kode. Untuk pemula, sort_values di 1.1
  // dan kata argumen di 1.4 kini dijelaskan di tempat pertama dipakai.
  reviewedAt: '2026-11-20',
  lessons: lessonsMemulai,
  quiz: [
    q(
      'dsd1-q1',
      "Notebook Dimas memberi total 59400 di laptopnya, tetapi di laptop Bu Rina sel yang sama gagal dengan `NameError: name 'diskon' is not defined`. Apa penyebab paling mungkin?",
      [
        'Versi Python di laptop Bu Rina terlalu lama',
        'Sel pembuat `diskon` sudah dihapus dari notebook, tetapi kernel di laptop Dimas masih mengingatnya',
        'File notebook rusak saat dikirim',
        'pandas belum terpasang di laptop Bu Rina',
      ],
      1,
      'Menghapus sel tidak menghapus nilainya dari kernel yang sedang menyala. Notebook yang dikirim hanya membawa sel yang tersisa, sehingga di kernel baru nama `diskon` tidak pernah dibuat. Restart Kernel and Run All Cells di laptop Dimas akan memunculkan error yang sama, dan itulah cara menangkapnya sebelum dibagikan.',
    ),
    q(
      'dsd1-q2',
      'Harga dari cabang Depok berupa teks `18.000`. Apa hasil `float("18.000") * 3` di Python?',
      ['54000.0', '54.0', '`ValueError`', '18000.0'],
      1,
      '`float` membaca titik sebagai tanda desimal, jadi teks itu menjadi 18.0, dan dikali 3 menjadi 54.0. Tidak ada error sama sekali, sehingga kesalahan ini hanya tertangkap bila hasilnya dicocokkan dengan hitungan tangan. Buang titik ribuan dulu dengan `replace(".", "")`, lalu ubah dengan `int`.',
    ),
    q(
      'dsd1-q3',
      'Seseorang salah ketik dan menjalankan `pip install panda` tanpa huruf s. Apa yang terjadi dalam percobaan untuk materi ini?',
      [
        'pip menolak karena library itu tidak ada',
        'pip memasang pandas karena namanya mirip',
        'pip berhasil memasang library lain bernama panda yang tidak berhubungan dengan data',
        'pip meminta konfirmasi lebih dulu',
      ],
      2,
      'PyPI berisi library bernama panda versi 0.3.1, yang ternyata sebuah implementasi REST interface. pip memasangnya tanpa peringatan dan bahkan menjalankan langkah build-nya. Biasakan menyalin nama library dari dokumentasi resmi dan memeriksa halamannya di pypi.org.',
    ),
    q(
      'dsd1-q4',
      'Sel pertama berisi `harga = 18000`. Sel kedua berisi `harga = harga + 2000` lalu `harga`, dan dijalankan dua kali. Apa hasil `harga * 3` sesudahnya?',
      ['54000', '60000', '66000', '`NameError`'],
      2,
      'Setiap kali sel kedua dijalankan, `harga` bertambah 2000 dari nilai yang sedang diingat kernel. Dua kali menjalankan berarti 22000, dan dikali 3 menjadi 66000. Setelah Restart Kernel and Run All Cells, sel kedua hanya berjalan sekali dan hasilnya 60000.',
    ),
    q(
      'dsd1-q5',
      'Traceback `KeyError` dari pandas berisi 52 baris. Bagian mana yang dibaca lebih dulu?',
      [
        'Baris pertama, karena traceback dibaca dari atas',
        'Baris berawalan `File /usr/local/lib/...` karena di sanalah error dilempar',
        'Baris terakhir, lalu baris `Cell In[...]` yang menunjuk ke kodemu sendiri',
        'Kalimat The above exception was the direct cause',
      ],
      2,
      "Baris terakhir menyebut jenis error dan pesannya, yaitu `KeyError: 'Cabang'`. Baris `Cell In[...]` dengan panah menunjuk ke baris kodemu. Baris `File` menunjuk ke dalam pandas, dan hampir tidak pernah menjadi tempat kesalahanmu.",
    ),
  ],
  practice: {
    id: 'data-science-dasar/memulai-data-science',
    title: 'Praktik bab ini',
    items: [
      'Buat folder belajar-data, virtual environment di dalamnya, lalu pasang pandas 3.1.0, NumPy 2.5.4, matplotlib 3.11.2, dan JupyterLab 4.6.5',
      'Simpan daftar library ke requirements.txt, lalu buat venv kedua di folder lain dan pasang ulang dari file itu',
      'Jalankan JupyterLab, buat notebook rekap-kopi-pagi dengan satu sel Markdown berisi pertanyaan dan dua sel kode dari cicipan sub-bab 1.1',
      'Jalankan satu sel yang mengubah nilai dua kali, catat hasilnya, lalu bandingkan dengan hasil setelah Restart Kernel and Run All Cells',
      'Sengaja buat lima error dari tabel sub-bab 1.5, lalu untuk masing-masing tulis jenis error dan baris kodemu yang ditunjuk traceback',
      'Bersihkan hasil semua sel dengan Restart Kernel and Clear Outputs of All Cells, lalu buka file ipynb-nya dan pastikan tidak ada tabel yang tersimpan',
    ],
  },
});

const dasarPython = defineChapter({
  slug: 'dasar-python',
  number: 2,
  title: 'Dasar Python untuk Data',
  summary:
    'Bahasa Python yang benar-benar dibutuhkan sebelum pandas, dari angka dan jebakan pecahan untuk uang, teks dan f-string, list dan dict, kondisi dan perulangan, sampai fungsi sendiri dan modul dari standard library.',
  objectives: [
    'Menyimpan nilai ke variabel, memilih int atau float, dan menjelaskan kenapa 0.1 ditambah 0.2 tidak sama dengan 0.3 serta kenapa round(2.5) menghasilkan 2',
    'Mengambil, membersihkan, dan membandingkan teks dengan slicing dan method, lalu merangkainya dengan f-string berpemisah ribuan',
    'Mengolah deretan nilai dengan list dan mencari nilai lewat kunci dengan dict, termasuk jebakan dua nama untuk satu list dan get yang menutupi data hilang',
    'Menulis aturan bertingkat dengan if, elif, dan else yang diuji di setiap batasnya',
    'Mengulang langkah dengan for dan list comprehension, lalu membungkus aturan bisnis menjadi fungsi yang mengembalikan hasil dengan return',
    'Memakai modul math, statistics, dan datetime, serta menghindari file yang menutupi library',
  ],
  prerequisites: [{ category: 'data-science-dasar', chapter: 'memulai-data-science' }],
  stackVersions: ['Python 3.14.10', 'IPython 9.18.1', 'pandas 3.1.0', 'NumPy 2.5.4'],
  // 2026-11-03: bab baru (plans/jalur-data-science/).
  //
  // Yang BENAR-BENAR dieksekusi: seluruh sel lewat alat/jalankan.py di kernel Jupyter
  // (kasus/d2-*.py, keluaran/d2-*.txt), termasuk kasus cek yang membuktikan klaim tambahan.
  // File pandas.py palsu dan alat_kopi_pagi.py hanya dibuat sementara di folder data lalu dihapus.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - round(4.5) menghasilkan 4, dan list.index yang gagal di Python 3.14 menulis
  //     `list.index(x): x not in list` tanpa nama yang dicari
  //   - kernel Jupyter memberi saran untuk = yang seharusnya ==, walau saran nama tidak muncul
  //   - pd.Series(...) * 1.1 tampil 24200.0 padahal tersimpan 24200.000000000004
  //   - format_rupiah(19980.5) menghasilkan 'Rp19.980.5'
  //   - file pandas.py di folder kerja menutupi pandas, dan Python 3.14.10 tidak menyebut file
  //     itu di pesan error, baik di kernel maupun di terminal
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - asal nama bool dari George Boole tidak ada di dokumentasi Python, dihapus
  //   - klaim JupyterLab menambah indentasi otomatis dan pandas lebih cepat belum dibuktikan, dihapus
  //   - perumpamaan indeks di antara huruf sempat diatasnamakan tutorial resmi, tidak ditemukan,
  //     ditulis sebagai perumpamaan sendiri
  //   - library/stdtypes.html Python 3.14 ternyata 301 ke builtins/, dipakai alamat finalnya
  //
  // PASS PENDALAMAN (hari yang sama): sub-bab 2.2 sampai 2.8 semula 1.490 sampai 1.660 kata, di
  // bawah target. Ditambah satu bagian bernomor per sub-bab, semua angkanya dari kasus/d2-dalam.py,
  // termasuk modul csv yang membaca angka sebagai teks dan assert yang menangkap batas 50000.
  // Hasil akhir sekitar 1.750 sampai 1.930 kata.
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Untuk pemula: teks[:10] di 2.1 dan argumen open serta f.write di 2.8 kini dijelaskan, dan kalimat
  // titik sebagai tanda desimal dipersempit ke angka.
  reviewedAt: '2026-11-20',
  lessons: lessonsDasarPython,
  quiz: [
    q(
      'dsd2-q1',
      'Apa hasil `round(2.5), round(3.5), round(4.5)` di Python 3.14?',
      ['`(3, 4, 5)`', '`(2, 4, 4)`', '`(2, 3, 4)`', '`(3, 3, 5)`'],
      1,
      'Dokumentasi `round` menyebut nilai yang tepat di tengah dua bilangan bulat dibulatkan ke bilangan genap. 2,5 menjadi 2, sedangkan 3,5 dan 4,5 sama-sama menjadi 4. Bila aturan bisnismu menyebut setengah dibulatkan ke atas, jangan memakai `round` begitu saja.',
    ),
    q(
      'dsd2-q2',
      'Jumlah gelas dibaca dari file sebagai teks, `jumlah = "3"`. Apa yang terjadi saat menjalankan `jumlah * 18000`?',
      [
        '`TypeError`, karena teks tidak bisa dikali',
        'Hasilnya 54000',
        'Hasilnya teks berisi angka 3 sebanyak 18000 kali, tanpa error',
        'Hasilnya `"318000"`',
      ],
      2,
      'Teks dikali bilangan bulat sah di Python, artinya teks itu diulang. Dalam percobaan, panjang hasilnya 18000 karakter dan tidak ada pesan error. Periksa jenis datanya dengan `type()` dan ubah dengan `int()` sebelum menghitung.',
    ),
    q(
      'dsd2-q3',
      'Setelah `a = [18000, 15000]`, `b = a`, lalu `b.append(22000)`, apa isi `a`?',
      ['`[18000, 15000]`', '`[18000, 15000, 22000]`', '`[22000]`', '`None`'],
      1,
      '`b = a` tidak menyalin list, melainkan memberi nama kedua pada list yang sama. Perubahan lewat `b` terlihat lewat `a`. Untuk salinan terpisah, pakai `a.copy()`.',
    ),
    q(
      'dsd2-q4',
      'Dengan `cabang = "Depok"`, apakah blok di bawah `if cabang == "Bogor" or "Bandung":` dijalankan?',
      [
        'Tidak, karena Depok bukan Bogor maupun Bandung',
        'Ya, karena ekspresi itu menghasilkan teks `"Bandung"` yang dianggap benar',
        'Muncul `SyntaxError`',
        'Muncul `TypeError`',
      ],
      1,
      'Python membacanya sebagai `(cabang == "Bogor") or "Bandung"`. Bagian kiri salah, sehingga `or` mengembalikan `"Bandung"`, dan teks yang tidak kosong dianggap benar. Tulis `cabang in ["Bogor", "Bandung"]`.',
    ),
    q(
      'dsd2-q5',
      'Sebuah fungsi menghitung total lalu menampilkannya dengan `print`, tanpa `return`. Apa isi `hasil = fungsi(18000, 3)`?',
      ['54000', '`"54000"`', '`None`', 'Error saat fungsi dipanggil'],
      2,
      'Fungsi tanpa `return` mengembalikan `None`, walau angkanya tercetak di layar. Error baru muncul belakangan, saat `hasil` dipakai, dengan pesan yang menyebut `NoneType`.',
    ),
    q(
      'dsd2-q6',
      'Kasir mencatat kode `KP-09` yang tidak ada di `harga_kode`. Kenapa `2 * harga_kode.get("KP-09", 0)` berbahaya?',
      [
        'Karena selalu memunculkan `KeyError`',
        'Karena barang dengan kode tak dikenal dihitung gratis tanpa peringatan',
        'Karena `get` mengubah isi dict',
        'Karena hasilnya selalu `None`',
      ],
      1,
      "Nilai cadangan 0 membuat total terlihat wajar, padahal dua barang tidak dihitung. Kurung siku justru menghentikan pekerjaan dengan `KeyError: 'KP-09'` yang menyebut kode bermasalah. Pakai `get` dengan cadangan hanya bila cadangan itu benar secara bisnis.",
    ),
  ],
  practice: {
    id: 'data-science-dasar/dasar-python',
    title: 'Praktik bab ini',
    items: [
      'Hitung bagi rata bonus 205000 untuk tiga orang dengan pembagian bulat dan sisa bagi, lalu periksa jumlahnya kembali menjadi 205000',
      'Tulis aturan pembersihan kode menu dari kasir, yaitu buang spasi lalu jadikan huruf besar, dan uji dengan tiga ejaan berbeda',
      'Simpan harga ketujuh menu Kopi Pagi dalam dict berkode, lalu hitung total satu struk dengan kurung siku',
      'Tulis fungsi diskon member dan uji di setiap batas, yaitu 49999, 50000, 99999, 100000, dan 200000',
      'Tulis program struk dengan for yang mencetak setiap baris rapi dengan f-string beserta total dan diskonnya',
      'Pindahkan fungsi diskon dan format rupiah ke file alat_kopi_pagi.py, lalu import keduanya dari notebook baru',
    ],
  },
});

const numpy = defineChapter({
  slug: 'numpy',
  number: 3,
  title: 'NumPy',
  summary:
    'Array sebagai fondasi semua library data science, dari perbedaannya dengan list, dtype dan overflow yang diam-diam, boolean mask dan view, broadcasting pada penjualan seminggu tiga cabang, agregasi dengan axis, sampai NaN dan angka acak yang bisa diulang.',
  objectives: [
    'Menjelaskan kenapa tanda hitung pada list dan array berbeda arti, dan mengukur selisih kecepatannya dengan %timeit',
    'Memeriksa dan mengubah dtype, lalu menghindari overflow int8 dan int16 yang membuat angka menjadi negatif tanpa error',
    'Menyaring array dengan boolean mask gabungan, memberi label dengan np.where, dan mengenali view yang ikut mengubah array asli',
    'Menghitung dengan dua array berbeda shape lewat broadcasting, termasuk memperbaiki arah per baris dengan reshape',
    'Merangkum array dua dimensi per baris atau per kolom dengan axis, argmax, dan keepdims, lalu memilih rata-rata atau median',
    'Menangani data hilang dengan NaN dan fungsi berawalan nan, dan membuat angka acak yang bisa diulang dengan default_rng',
  ],
  prerequisites: [{ category: 'data-science-dasar', chapter: 'dasar-python' }],
  stackVersions: ['Python 3.14.10', 'NumPy 2.5.4', 'pandas 3.1.0'],
  // 2026-11-03: bab baru (plans/jalur-data-science/).
  //
  // Yang BENAR-BENAR dieksekusi: seluruh sel lewat alat/jalankan.py di kernel Jupyter
  // (kasus/d3-*.py, keluaran/d3-*.txt), termasuk empat kasus cek. Angka %timeit adalah satu kali
  // pengukuran di mesin uji dan ditandai begitu di materi.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - teks * 2 di NumPy 2.5.4 memberi pesan tentang argumen 'out' dan numpy.strings.multiply
  //   - int8 [100, 120] + 50 menjadi [-106, -86], int16 18000 * 3 menjadi -11536, tanpa error
  //   - broadcasting pada data uji persegi diam-diam menerapkan faktor per hari ke kolom Depok
  //   - default_rng(2026) dan np.random.seed(2026) memberi angka yang berbeda total
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - kenaikan 16 gelas Bandung semula ditulis Kamis ke Jumat, np.diff membuktikan Jumat ke Sabtu
  //   - akhir pekan semula ditulis hampir 6 juta, ternyata 6.004.000
  //   - matplotlib dibangun di atas NumPy, istilah fancy indexing, dan elemen tersusun rapat di
  //     memori tidak ditemukan di sumber yang dirujuk, diganti kalimat dari dokumentasi NumPy,
  //     pandas, dan scikit-learn
  //
  // TERTANGKAP REVIEW 2026-11-03, SESUDAH MATERI DITULIS:
  //   - keluaran broadcasting di studi kasus 3.4 menyalin baris [38, 31, 30] dari sel reshape.
  //     Rekaman keluaran/d3-cek-2.txt menulis [38, 31, 27], dan prosanya sendiri menyebut 27
  //   - "sama cepat" untuk tujuh menu tidak pernah diukur, dan 265 gelas disebut omzet
  // 2026-11-05: sapuan istilah K27 (plans/jalur-data-science), hanya prosa. Kode dan keluaran kernel
  // tetap, dan dijaga test istilah praktisi data science. data uji di contoh broadcasting jadi data
  // percobaan, simpangan baku jadi standard deviation.
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Diperbaiki: 3.2, 3.3, dan 3.6 memakai np tanpa import numpy as np, sehingga notebook baru langsung
  // NameError. Untuk pemula: np.arange di 3.1 dan np.nanmedian di 3.6 kini dijelaskan.
  reviewedAt: '2026-11-20',
  lessons: lessonsNumpy,
  quiz: [
    q(
      'dsd3-q1',
      'Dengan `harga_list = [18000, 15000]` dan `harga = np.array(harga_list)`, apa hasil `harga_list * 2` dan `harga * 2`?',
      [
        'Keduanya `[36000, 30000]`',
        'List menjadi `[18000, 15000, 18000, 15000]`, array menjadi `array([36000, 30000])`',
        'List menjadi `[36000, 30000]`, array diulang',
        'Keduanya error',
      ],
      1,
      'Pada list, tanda kali mengulang isinya. Pada array, tanda kali mengalikan setiap elemen. Kode yang sama memberi hasil berbeda menurut jenis wadahnya, jadi ubah data angka menjadi array sebelum dihitung.',
    ),
    q(
      'dsd3-q2',
      'Apa hasil `np.array([100, 120], dtype=np.int8) + 50`?',
      [
        '`array([150, 170])`',
        '`OverflowError`',
        '`array([-106,  -86], dtype=int8)`',
        '`array([127, 127])`',
      ],
      2,
      'int8 hanya menampung minus 128 sampai 127. Hasil yang tidak muat berputar menjadi negatif tanpa error, sesuai peringatan overflow di dokumentasi NumPy. Tetap pakai int64 kecuali ada alasan kuat.',
    ),
    q(
      'dsd3-q3',
      'Mana cara yang benar untuk memilih menu berharga 13.000 sampai 18.000?',
      [
        '`menu[harga >= 13000 and harga <= 18000]`',
        '`menu[harga >= 13000 & harga <= 18000]`',
        '`menu[(harga >= 13000) & (harga <= 18000)]`',
        '`menu[harga in range(13000, 18000)]`',
      ],
      2,
      '`and` tidak bisa dipakai pada mask, dan `&` tanpa tanda kurung dikerjakan sebelum perbandingan. Keduanya berakhir di `ValueError` ambiguous. Setiap perbandingan dibungkus kurung lalu digabung dengan `&`.',
    ),
    q(
      'dsd3-q4',
      '`omzet` berbentuk `(7, 3)`, tujuh hari dan tiga cabang. Apa shape hasil `omzet.sum(axis=0)`?',
      ['`(7,)`, satu angka per hari', '`(3,)`, satu angka per cabang', '`(7, 3)`', 'Satu angka'],
      1,
      'Axis yang disebut adalah dimensi yang dilalui lalu hilang. Axis 0 adalah ketujuh baris, sehingga yang tersisa tiga angka, satu per cabang. Untuk total per hari, pakai `axis=1`.',
    ),
    q(
      'dsd3-q5',
      'Array `gelas_bogor` berisi satu `np.nan` untuk hari yang tidak tercatat. Berapa hasil `(gelas_bogor == np.nan).sum()`?',
      ['1', '0', 'NaN', 'Error'],
      1,
      'NaN tidak sama dengan apa pun, termasuk dirinya sendiri, sehingga perbandingan `==` selalu salah dan hasilnya 0 seolah tidak ada data hilang. Pakai `np.isnan(gelas_bogor).sum()`, yang memberi 1.',
    ),
    q(
      'dsd3-q6',
      'Data percobaan 3 hari kali 3 cabang dikalikan faktor diskon per hari `np.array([1, 1, 0.9])` tanpa reshape. Apa yang terjadi?',
      [
        'Error broadcasting',
        'Diskon jatuh ke hari ketiga, sesuai maksudnya',
        'Diskon jatuh ke kolom cabang ketiga, tanpa error',
        'Semua sel dikali 0.9',
      ],
      2,
      'Broadcasting mencocokkan shape dari kanan. Karena datanya persegi, 3 dan 3 cocok, dan faktor direntangkan per kolom. Untuk nilai per baris, tulis selalu sebagai kolom dengan `reshape(3, 1)`.',
    ),
  ],
  practice: {
    id: 'data-science-dasar/numpy',
    title: 'Praktik bab ini',
    items: [
      'Ukur sendiri dengan timeit selisih kecepatan list comprehension dan array untuk sejuta angka di komputermu',
      'Buat array harga ketujuh menu, periksa dtype dan shape-nya, lalu coba simpan sebagai int16 dan kalikan tiga',
      'Tulis mask untuk menu di bawah 13.000 atau di atas 20.000, lalu beri label premium dan reguler dengan np.where',
      'Susun tabel gelas seminggu tiga cabang, hitung omzet dengan harga per cabang, lalu terapkan diskon akhir pekan dengan reshape',
      'Buat laporan lima angka dari sub-bab 3.5 dan tambahkan assert yang mencocokkan total per cabang dengan total seluruhnya',
      'Sisipkan satu NaN ke data latihan buatan default_rng(2026), lalu bandingkan sum, nansum, dan jumlah data yang hilang',
    ],
  },
});

const pandasDasar = defineChapter({
  slug: 'pandas-dasar',
  number: 4,
  title: 'pandas Dasar',
  summary:
    'pandas 3 pada dataset Kopi Pagi yang sungguhan, dari Series dan DataFrame, membaca dan mengenali CSV, memilih dengan loc dan iloc di bawah Copy-on-Write, menyaring baris, mengurutkan dan membuat kolom baru, sampai menyimpan hasil tanpa kehilangan informasi.',
  objectives: [
    'Membuat Series dan DataFrame, membedakan label dan posisi, dan menjelaskan kenapa nilai kosong mengubah kolom bilangan bulat menjadi float',
    'Membaca transaksi.csv lalu mengenalinya dengan head, shape, info, describe, value_counts, dan nunique sebelum menghitung apa pun',
    'Memilih data dengan loc dan iloc, dan mengubah data asli dengan satu langkah loc sesuai aturan Copy-on-Write pandas 3',
    'Menyaring baris dengan mask gabungan, isin, between, str.contains, notna, dan query, lalu memeriksa ukuran dan isi hasil saringan',
    'Membuat kolom total, hari, dan label waktu, mengurutkan dengan beberapa kunci, dan melaporkan peringkat tanpa membuang nilai yang seri',
    'Menyimpan hasil ke CSV tanpa kolom index, memeriksanya dengan membaca ulang, dan mengenali library tambahan untuk Excel dan Parquet',
  ],
  prerequisites: [{ category: 'data-science-dasar', chapter: 'numpy' }],
  stackVersions: ['Python 3.14.10', 'pandas 3.1.0', 'NumPy 2.5.4'],
  // 2026-11-03: bab baru, penutup kategori Python untuk Data (plans/jalur-data-science/).
  //
  // DATASET: public/data/kopi-pagi/ berisi transaksi.csv (27108 baris, 18121 struk), produk.csv,
  // pelanggan.csv, dan cuaca.csv, fiktif, Januari sampai Juni 2026, dibuat sekali oleh
  // alat/buat-data.py dengan seed terpisah per komponen dan dikunci SHA-256 oleh
  // src/test/dataset-kopi-pagi.test.ts. Pola tersembunyi untuk kategori berikutnya tercatat di
  // docstring generator.
  //
  // Yang BENAR-BENAR dieksekusi: seluruh sel lewat alat/jalankan.py di kernel Jupyter yang membaca
  // file terkunci itu (kasus/d4-*.py, keluaran/d4-*.txt), termasuk empat kasus cek. openpyxl
  // dipasang hanya di container sekali pakai untuk membuktikan perbaikan to_excel.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - harga[0] pada Series berlabel teks adalah KeyError: 0 di pandas 3
  //   - parse_dates menghasilkan <M8[us]>, mikrodetik, bukan nanodetik
  //   - chained assignment memunculkan ChainedAssignmentError dan df tidak berubah
  //   - sort_values bawaan memberi baris seri dalam urutan 13433, 86, 15063
  //   - ~str.contains("Kopi") tetap meloloskan kategori Kopi lewat Americano dan Latte
  //   - kolom Int64 berisi nilai kosong kembali menjadi float64 setelah CSV dibaca ulang
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - struk 1 sampai 5 semula ditulis masing-masing satu baris, ternyata struk 5 dua baris
  //   - URL copy_on_write.html dan migration-3-strings.html membalas 200 tetapi hanya meta refresh
  //     ke migration.html. Dipakai migration.html, dan alat/cek-url.py kini memeriksa meta refresh
  //   - alasan loc menyertakan ujung tidak ditemukan di dokumentasi, dihapus
  //
  // TERTANGKAP REVIEW 2026-11-03, SESUDAH MATERI DITULIS:
  //   - caption sort di 4.5 menyebut sesudah to_datetime, padahal kasusnya mengurutkan
  //     sebelumnya. Dijalankan ulang dengan urutan materi (kasus/d4-5-urut-ulang.py), hasil sama
  //   - Copy-on-Write disebut menutup masalah dua nama untuk satu objek. Kernel membuktikan
  //     sebaliknya, b = a lalu b.loc diubah tetap mengubah a (kasus/d4-cek-cow.py, d4-cek-dt.py)
  //   - macOS disebut membedakan huruf besar kecil nama file. Bawaannya tidak
  //   - pesan AttributeError .dt di tabel error belum pernah dijalankan. Kini dari kernel
  //   - dua bagian bernomor 5 di sub-bab 4.5, kini dijaga test penomoran bagian
  // 2026-11-05: sapuan istilah K27 (plans/jalur-data-science), hanya prosa. Kode dan keluaran kernel
  // tetap, dan dijaga test istilah praktisi data science. simpangan baku jadi standard deviation.
  // 2026-11-20, REVIEW MENYELURUH (plans/review-data-science-menyeluruh): seluruh sel Python bab ini
  // dijalankan ulang persis seperti tampil, berurutan dalam satu folder kerja yang dimulai dari lima
  // CSV publik, lalu setiap blok keluaran, gambar, baris tabel, dan angka di kalimat dicocokkan
  // dengan hasilnya. Tautan dan versi diperiksa ulang.
  // Diperbaiki: member di 4.4 hanya didefinisikan di sel tabel lalu dipakai di blok kode, kini
  // didefinisikan di blok itu. Keluaran per cabang di 4.6 menampilkan 11 kolom dari sebelum kolom
  // total ditambahkan, padahal urutan sub-bab memberi 12.
  reviewedAt: '2026-11-20',
  lessons: lessonsPandas,
  quiz: [
    q(
      'dsd4-q1',
      'Di pandas 3, apa hasil `harga[0]` bila `harga` adalah Series berlabel `["Kopi susu", "Americano", "Latte"]`?',
      ['18000, elemen pertama', '`KeyError: 0`', '`IndexError`', '`None`'],
      1,
      'Catatan rilis pandas 3.0 menyebut kunci bilangan bulat di kurung siku Series selalu diperlakukan sebagai label, tidak pernah sebagai posisi. Karena tidak ada label 0, hasilnya `KeyError`. Untuk posisi, pakai `harga.iloc[0]`.',
    ),
    q(
      'dsd4-q2',
      '`df.info()` pada transaksi.csv menampilkan `id_member  6081 non-null`. Apa artinya?',
      [
        'Ada 6081 member terdaftar',
        'Dari 27108 baris, 6081 baris punya nomor member dan sisanya kosong',
        'Kolom itu rusak dan harus dihapus',
        'Ada 6081 struk',
      ],
      1,
      'Non-Null Count adalah banyaknya nilai yang tidak kosong. Kosong di kolom ini berarti pelanggan bukan member. Banyaknya member berbeda dihitung terpisah dengan `nunique`, yaitu 285.',
    ),
    q(
      'dsd4-q3',
      'Apa yang terjadi saat menjalankan `df[df["cabang"] == "Bogor"]["jumlah"] = 0` di pandas 3?',
      [
        'Semua jumlah Bogor di `df` menjadi 0',
        'Muncul `ChainedAssignmentError` dan `df` tidak berubah',
        'Muncul `KeyError`',
        'Semua jumlah di `df` menjadi 0',
      ],
      1,
      'Dengan Copy-on-Write, kurung siku pertama menghasilkan potongan yang berperilaku seperti salinan, dan kurung siku kedua mengubah salinan itu. Panduan migrasi pandas menyebut chained assignment tidak pernah berhasil. Tulis dalam satu langkah, `df.loc[df["cabang"] == "Bogor", "jumlah"] = 0`.',
    ),
    q(
      'dsd4-q4',
      'Dimas menulis `df[~df["menu"].str.contains("Kopi")]` untuk mengambil menu bukan kopi. Kenapa hasilnya keliru?',
      [
        'Karena `~` tidak bisa dipakai pada kolom teks',
        'Karena Americano dan Latte juga kopi tetapi namanya tidak mengandung kata Kopi',
        'Karena `str.contains` tidak membedakan huruf besar kecil',
        'Karena hasilnya selalu kosong',
      ],
      1,
      'Saringan berjalan tanpa error, tetapi kategori Kopi tetap lolos. Saring dari kolom yang menyimpan artinya, `df[df["kategori"] != "Kopi"]`, lalu periksa `unique()` kolom kategori di hasilnya.',
    ),
    q(
      'dsd4-q5',
      'Ada 120 baris transaksi bernilai 66000, nilai tertinggi. Berapa baris yang dikembalikan `df.nlargest(3, "total", keep="all")`?',
      ['3', '1', '120', '66000'],
      2,
      '`keep="all"` menyertakan semua baris yang seri dengan nilai terakhir yang masuk, walau hasilnya lebih dari n. Laporan yang jujur menyebut nilai tertinggi 66.000 dicapai 120 transaksi, bukan tiga transaksi yang dipilih sembarang.',
    ),
    q(
      'dsd4-q6',
      'Kolom `tanggal` sudah diubah menjadi datetime, lalu DataFrame disimpan dengan `to_csv(..., index=False)` dan dibaca ulang dengan `pd.read_csv`. Apa dtype kolom tanggal hasil baca ulang?',
      [
        'datetime, karena sudah diubah',
        'Teks `str`, karena CSV tidak menyimpan dtype',
        '`int64`',
        '`float64`',
      ],
      1,
      'CSV hanya berisi teks, sehingga jenis kolom tidak ikut tersimpan dan `read_csv` menebak ulang. Tanggal butuh `parse_dates=["tanggal"]` lagi saat membaca.',
    ),
  ],
  practice: {
    id: 'data-science-dasar/pandas-dasar',
    title: 'Praktik bab ini',
    items: [
      'Unduh transaksi.csv, baca dengan parse_dates, lalu jalankan enam perintah perkenalan dan tulis tiga hal yang kamu pelajari tentang datanya',
      'Hitung banyaknya baris, struk, dan member berbeda, lalu jelaskan kenapa ketiganya berbeda',
      'Saring transaksi Bandung sebelum pukul 09.00 dan transaksi sore, lalu bandingkan tiga menu teratas keduanya',
      'Buat kolom total, hari, dan waktu, lalu laporkan transaksi terbesar dengan nlargest dan keep all',
      'Buat salinan untuk simulasi dengan copy, ubah jumlah cabang Bogor menjadi nol lewat loc, dan pastikan data asli tidak berubah',
      'Simpan transaksi Depok ke CSV tanpa index, baca ulang, lalu periksa shape dan dtype dengan assert',
    ],
  },
});

export const dataScienceDasar = defineCategory({
  slug: 'data-science-dasar',
  track: 'data-science',
  order: 1,
  title: 'Python untuk Data',
  tagline: 'Dari Python pertama sampai tabel pandas',
  description:
    'Fondasi jalur Data Science untuk pembaca yang belum pernah memprogram. Dimulai dari memasang Python, JupyterLab, dan virtual environment dengan aman, lalu dasar bahasa Python, array dengan NumPy, dan tabel dengan pandas, semuanya memakai data Kopi Pagi yang sama dengan jalur Spreadsheet.',
  chapters: [memulai, dasarPython, numpy, pandasDasar],
});
