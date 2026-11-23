import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsMemulai } from './python-dasar/memulai/lessons';
import { lessons as lessonsAlur } from './python-dasar/alur/lessons';
import { lessons as lessonsNilaiTipe } from './python-dasar/nilai-tipe/lessons';
import { lessons as lessonsStrukturData } from './python-dasar/struktur-data/lessons';
import { lessons as lessonsFungsi } from './python-dasar/fungsi/lessons';

/**
 * Python Dasar — the first category of the Python track.
 *
 * Written for a reader who has never programmed (plans/jalur-python/planning.md, K1 and K6). The
 * track teaches Python as a general-purpose language from scripts in a terminal, which is why it
 * stands apart from the Data Science track's "Python untuk Data": that category teaches only the
 * Python needed before pandas, in Jupyter. Examples use the same Kopi Pagi world.
 *
 * Every code block and transcript is replayed exactly as shown with Python 3.14.10 by
 * plans/jalur-python/alat/periksa.sh, and every block of output is compared whole with what the
 * terminal printed (K4). Windows and macOS installers cannot run on the machine the material was
 * written on, so their steps come only from the official documentation, and the lessons say so.
 */

const memulai = defineChapter({
  slug: 'memulai-python',
  number: 1,
  title: 'Memulai Python',
  summary:
    'Apa itu Python dan bagaimana interpreter menjalankan kode, memasang Python 3.14 di Windows, macOS, dan Linux, mencoba kode di REPL, menulis script pertama dengan print, lalu membaca error dan traceback dari baris terakhir.',
  objectives: [
    'Menjelaskan arti program, interpreter, dan bytecode, serta membaca nomor versi Python dengan benar',
    'Memasang Python 3.14 sesuai sistem operasi dan memastikan terminal memanggil versi itu dengan --version dan which',
    'Memakai REPL untuk hitungan cepat, termasuk variabel garis bawah, baris lanjutan, dan cara keluar',
    'Menulis script .py, menjalankannya dari folder yang benar, dan mengatur keluaran print dengan sep dan end',
    'Membedakan syntax error dari exception, membaca traceback dari baris terakhir, dan menelusuri penyebab yang berada di baris lain',
  ],
  prerequisites: [],
  stackVersions: ['Python 3.14.10'],
  // 2026-11-20: bab baru, bab pertama jalur Python (plans/jalur-python/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini:
  //   - seluruh blok kode dan 54 transkrip lewat alat/periksa.sh, di image uji-python:3.14
  //     (python:3.14-slim, Python 3.14.10), dua putaran dengan hash seed acak, di folder
  //     /home/dimas/belajar-python. REPL dan input() dijalankan di pseudo-terminal lalu dirender
  //     pyte, sehingga yang dibandingkan adalah teks yang dilihat pembaca di layar
  //   - build Python 3.14.10 dari source di ubuntu:24.04 sampai selesai (bukti/build-ubuntu2404-*)
  //   - Python 3.12.3 bawaan ubuntu:24.04 untuk tabel perbandingan, Python 3.14.4 di ubuntu:26.04,
  //     dan pesan command-not-found Ubuntu (bukti/banding312-hasil.txt)
  //   - help(len) dengan less terpasang (bukti/help-pager-hasil.txt)
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - help() membuka penampil halaman bahkan untuk teks empat baris, bukan hanya teks panjang
  //   - Python 3.12 menaruh tanda topi salah ketik whille di bawah kata berikutnya, jumlah
  //   - Ctrl dan C saat input() menyambung traceback di baris yang sama dengan ^C
  //   - di REPL, total - _ menghasilkan 0 bila total ditampilkan tepat sebelumnya
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - kalimat "bila teksnya panjang" untuk pager help(), dibantah percobaan, diganti
  //   - tanda topi jawaban Coba sendiri 1.5 tersalin delapan spasi terlalu kiri, ditangkap runner
  reviewedAt: '2026-11-20',
  lessons: lessonsMemulai,
  quiz: [
    q(
      'pyd1-q1',
      'File `struk.py` berisi enam baris `print`, dan kurung di baris kelima lupa ditutup. Apa yang tampil saat `python3 struk.py` dijalankan?',
      [
        'Empat baris pertama tercetak, lalu muncul `SyntaxError`',
        'Tidak ada yang tercetak, hanya pesan `SyntaxError` yang menunjuk baris 5',
        'Semua baris tercetak kecuali baris kelima',
        'Python menambahkan kurung yang hilang lalu menjalankan semuanya',
      ],
      1,
      'Python mengubah seluruh file menjadi bytecode lebih dulu, dan syntax error di mana pun membuat langkah itu gagal. Karena itu tidak ada satu baris pun yang dijalankan, termasuk empat baris pertama yang benar. Ini yang membedakannya dari exception, yang terjadi di tengah jalan setelah sebagian baris selesai.',
    ),
    q(
      'pyd1-q2',
      'Traceback berakhir dengan `TypeError: can only concatenate str (not "int") to str` dan menunjuk baris 4, `total = subtotal + 2000`. Apa langkah berikutnya yang paling tepat?',
      [
        'Menghapus baris 4 supaya program bisa jalan',
        'Mengganti tanda tambah dengan tanda kali',
        'Membaca traceback dari baris pertamanya',
        'Memeriksa isi `subtotal`, misalnya dengan `print`, untuk menemukan dari mana teks itu berasal',
      ],
      3,
      'Pesannya berkata salah satu nilai adalah teks, dan tanda topi menunjuk operasi tambah. Baris 4 sendiri tidak salah tulis. Penyebabnya bisa berada di baris sebelumnya, misalnya harga yang ditulis `"18000"` di antara tanda kutip. Menghapus baris yang error hanya membuat hasil program salah tanpa peringatan.',
    ),
    q(
      'pyd1-q3',
      'Bu Rina baru memasang Python install manager di Windows dan belum memasang versi Python apa pun. Perintah apa yang sebaiknya ia ketik pertama kali untuk mengikuti jalur ini?',
      ['`py install 3.14`', '`python`', '`python3`', '`pip install python==3.14`'],
      0,
      'Dokumentasi Python menjelaskan bahwa bila belum ada versi terpasang, mengetik `python` otomatis memasang rilis terbaru, yang saat materi ini ditulis adalah 3.15. Perintah `python3` di Windows hanya menampung kebiasaan pengguna Linux dan tidak dianjurkan, sedangkan pip memasang package, bukan Python itu sendiri.',
    ),
    q(
      'pyd1-q4',
      'Di REPL, Dimas mengetik `total = 64000`, lalu `total * 5 / 100` yang menampilkan `3200.0`, lalu `total` yang menampilkan `64000`, lalu `total - _`. Apa hasil baris terakhir?',
      ['`60800.0`', '`0`', '`3200.0`', "`NameError: name '_' is not defined`"],
      1,
      '`_` selalu berisi hasil ekspresi terakhir yang ditampilkan. Setelah Dimas mengetik `total`, isinya 64000, sehingga `total - _` berarti 64000 dikurangi 64000. Tidak ada error yang memperingatkan. Untuk angka yang akan dipakai lagi, beri nama sendiri seperti `diskon`.',
    ),
    q(
      'pyd1-q5',
      'Apa yang dicetak oleh `print("Kopi", "susu", sep="-")`?',
      ['`Kopi susu`', '`Kopi - susu`', '`Kopi-susu`', '`Kopi-susu-`'],
      2,
      '`sep` menggantikan spasi bawaan di antara argumen, jadi kedua teks dipisah tanda hubung tanpa spasi. Tanda hubung tidak ditambahkan di akhir, karena yang dicetak setelah argumen terakhir adalah `end`, yang nilai bawaannya baris baru.',
    ),
  ],
  practice: {
    id: 'python-dasar/memulai-python',
    title: 'Praktik bab ini',
    items: [
      'Pasang Python 3.14 sesuai sistem operasimu, lalu pastikan `python3 --version`, atau `python --version` di Windows, menjawab 3.14',
      'Jalankan `which python3`, atau `where python` di Windows, dan catat alamat Python yang terpanggil',
      'Di REPL, hitung kembalian 100.000 untuk dua Latte dan satu Teh tarik, lalu pakai `_` untuk menghitung berapa lembar sepuluh ribu di dalamnya',
      'Buat folder `belajar-python`, lalu tulis `struk_saya.py` yang mencetak nama kedai, garis `"-" * 30`, dua baris pesanan dengan `sep`, dan baris total',
      'Sengaja buat empat error dari sub-bab 1.4 dan 1.5, yaitu tanda kutip melengkung, kurung tidak ditutup, nama salah ketik, dan teks ditambah angka. Untuk masing-masing, tulis jenis error, baris yang ditunjuk, dan perbaikannya',
      'Jalankan `python3 -m dis struk_saya.py` dan temukan instruksi `BINARY_OP` untuk setiap perkalian di file-mu',
    ],
  },
});

const nilaiTipe = defineChapter({
  slug: 'nilai-dan-tipe',
  number: 2,
  title: 'Nilai dan Tipe Data',
  summary:
    'Nama dan objek, bilangan bulat dan pecahan beserta jebakan pembulatannya, string dan method-nya, f-string untuk struk yang rata, boolean dan None, lalu input dan konversi tipe untuk kasir interaktif pertama.',
  objectives: [
    'Memberi nama pada nilai dengan gaya PEP 8, menjelaskan bahwa nama menunjuk ke objek, dan menghindari keyword serta nama fungsi bawaan',
    'Menghitung dengan int dan float, memilih antara /, //, %, dan divmod, serta menjelaskan pembulatan ke genap dan kapan memakai Decimal',
    'Mengambil, memotong, dan merapikan teks dengan indeks, slicing, dan method seperti strip, split, join, dan replace',
    'Mencetak struk berkolom rata dengan lebar, perataan, pemisah ribuan, dan persen di f-string',
    'Menyusun syarat dengan operator perbandingan, and, or, dan not beserta kurungnya, serta membedakan nilai kosong, nol, dan None',
    'Menerima ketikan dengan input lalu mengubahnya dengan int, float, dan str, dan mengenali ValueError dari ketikan yang tidak sesuai',
  ],
  prerequisites: [{ category: 'python-dasar', chapter: 'memulai-python' }],
  stackVersions: ['Python 3.14.10'],
  // 2026-11-20: bab baru (plans/jalur-python/).
  //
  // Yang BENAR-BENAR dieksekusi: seluruh blok kode dan 73 transkrip lewat alat/periksa.sh, dua
  // putaran, termasuk ketikan input() lewat pseudo-terminal. Klaim di luar transkrip dijalankan
  // terpisah (bukti/klaim-24-hasil.txt), termasuk PEP 701 yang ditolak Python 3.11.18.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - 86000 % 0 di 3.14 berpesan division by zero, sama dengan pembagian biasa
  //   - print(total = 50000) berpesan print() got an unexpected keyword argument 'total'
  //   - nama.trim() disarankan menjadi strip, dan path Windows berawalan C:\Users ditolak sebagai unicode error
  //   - traceback ValueError dari int(input(...)) tampil tanpa tanda topi
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - contoh prioritas and dan or semula memberi hasil sama di kedua versi, nilainya diganti
  //   - asal nama bool dari George Boole tidak ada di dokumentasi Python, dihapus (sama dengan
  //     keputusan jalur Data Science)
  //   - transkrip i_gelas.py semula tanpa blok kode file-nya
  reviewedAt: '2026-11-20',
  lessons: lessonsNilaiTipe,
  quiz: [
    q(
      'pyd2-q1',
      'Program berisi `jumlah = input("Jumlah gelas: ")` lalu `print(jumlah * 2)`. Pengguna mengetik 3. Apa yang tercetak?',
      ['`6`', '`33`', '`TypeError`', '`3 3`'],
      1,
      '`input` selalu mengembalikan string, jadi `jumlah` berisi teks `"3"`. Teks dikali bilangan bulat berarti diulang, sehingga hasilnya `33` tanpa error sama sekali. Ubah dulu dengan `int(input(...))` supaya perkaliannya menjadi hitungan.',
    ),
    q(
      'pyd2-q2',
      'Tagihan 86.000 dibagi rata untuk tiga orang. Berapa hasil `86000 // 3` dan `86000 % 3`?',
      ['`28666.67` dan `0`', '`28666` dan `0`', '`28667` dan `2`', '`28666` dan `2`'],
      3,
      '`//` membulatkan hasil bagi ke bawah menjadi 28666, dan `%` memberi sisanya, 2, karena 28666 kali 3 sama dengan 85998. Keduanya bilangan bulat, sehingga cocok untuk rupiah. `divmod(86000, 3)` memberi pasangan yang sama sekaligus.',
    ),
    q(
      'pyd2-q3',
      'Dengan `member = True`, `promo_jumat = False`, dan `total = 30000`, apa hasil `member or promo_jumat and total >= 50000`?',
      [
        '`True`, karena `and` dikerjakan sebelum `or`',
        '`False`, karena total di bawah 50000',
        '`False`, karena `promo_jumat` salah',
        '`SyntaxError`, karena `and` dan `or` wajib diberi kurung',
      ],
      0,
      'Tanpa kurung, Python membacanya sebagai `member or (promo_jumat and total >= 50000)`. Bagian dalam kurung salah, tetapi `member` benar, dan `or` cukup butuh satu sisi benar. Bila maksudnya syarat 50000 berlaku untuk keduanya, tulis `(member or promo_jumat) and total >= 50000`.',
    ),
    q(
      'pyd2-q4',
      'Apa hasil `bool("0")`?',
      ['`False`', '`0`', '`True`', '`ValueError`'],
      2,
      'Dokumentasi Truth Value Testing menyebut teks kosong yang dianggap salah, bukan teks yang isinya terlihat seperti nol. `"0"` berisi satu karakter, sehingga dianggap benar. Hanya angka 0 yang dianggap salah.',
    ),
    q(
      'pyd2-q5',
      'Ekspresi mana yang menghasilkan teks `54.000` dengan titik ribuan ala Indonesia?',
      ['`f"{54000:.3f}"`', '`f"{54000:,}"`', '`f"{54000:_}"`', '`f"{54000:,}".replace(",", ".")`'],
      3,
      'Format `,` memberi pemisah ribuan koma, `54,000`, lalu `replace` menggantinya dengan titik. `.3f` justru menambah tiga angka di belakang titik desimal, menjadi `54000.000`, dan `_` memakai garis bawah. Ganti pemisah hanya pada teks angkanya, supaya koma lain di kalimat tidak ikut berubah.',
    ),
  ],
  practice: {
    id: 'python-dasar/nilai-dan-tipe',
    title: 'Praktik bab ini',
    items: [
      'Tulis `harga.py` berisi konstanta harga tujuh menu Kopi Pagi dengan nama berhuruf besar, lalu hitung total tiga pesanan memakai nama-nama itu',
      'Bagi tagihan 125.000 untuk empat orang dengan `divmod`, lalu tulis baris cek yang membuktikan tidak ada rupiah yang hilang',
      'Rapikan lima nama member yang diketik berantakan dengan `" ".join(nama.split()).title()`, lalu bandingkan hasilnya dengan `==`',
      'Cetak struk tiga menu dengan f-string, kolom nama 14, jumlah 3, subtotal 11 dengan titik ribuan, dan total yang rata di bawah subtotal',
      'Tulis syarat diskon untuk member atau hari Jumat dengan belanja minimal 50.000, coba empat kombinasi nilai, dan pastikan member yang belanja 30.000 tidak mendapat diskon',
      'Buat kasir interaktif yang menerima harga dengan atau tanpa titik ribuan, lalu catat pesan error yang muncul saat jumlah diketik dengan huruf',
    ],
  },
});

const alur = defineChapter({
  slug: 'alur-program',
  number: 3,
  title: 'Mengatur Alur Program',
  summary:
    'Membuat program memilih jalan dengan if, elif, dan else, mengulang dengan while dan for, mengendalikan perulangan dengan break, continue, dan else, mencocokkan pola dengan match, lalu merangkai semuanya menjadi kasir yang menolak ketikan salah.',
  objectives: [
    'Menulis aturan bertingkat dengan if, elif, dan else dalam urutan yang benar dan mengujinya tepat di setiap batas',
    'Mengulang dengan while sampai syarat terpenuhi, termasuk menanyakan ulang ketikan dan menghentikan infinite loop',
    'Mengulang isi deretan dengan for, range, enumerate, dan zip, serta menghindari batas akhir range yang terlewat',
    'Memakai break, continue, dan else pada perulangan untuk pencarian, penyaringan, dan pola menghitung',
    'Mencocokkan perintah dan kode dengan match, case, wildcard, dan guard, serta menghindari nama di dalam pola',
    'Membangun program kasir bertahap dan menguji setiap jalannya, bukan hanya happy path',
  ],
  prerequisites: [{ category: 'python-dasar', chapter: 'nilai-dan-tipe' }],
  stackVersions: ['Python 3.14.10'],
  // 2026-11-20: bab baru (plans/jalur-python/).
  //
  // Yang BENAR-BENAR dieksekusi: seluruh blok kode dan 60 transkrip lewat alat/periksa.sh, dua
  // putaran, termasuk program yang dijalankan ulang dengan ketikan berbeda. Klaim di luar transkrip
  // ada di bukti/tab-error-hasil.txt dan bukti/klaim-33-hasil.txt.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - case HARGA_LATTE di case terakhir diterima tanpa error dan menimpa konstantanya
  //   - else if ditolak dengan expected ':', dan if total = 50000 disarankan == atau :=
  //   - campuran tab dan spasi berpesan TabError, bukan pesan unindent
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - kalimat campuran tab dan spasi semula menyebut IndentationError biasa, dibantah percobaan
  reviewedAt: '2026-11-20',
  lessons: lessonsAlur,
  quiz: [
    q(
      'pyd3-q1',
      'Aturan diskon ditulis `if total >= 50000: persen = 5`, lalu `elif total >= 100000: persen = 10`, lalu `elif total >= 200000: persen = 15`. Berapa `persen` untuk total 250.000?',
      ['`15`', '`10`', '`5`', '`0`'],
      2,
      'Python berhenti di syarat benar pertama. 250.000 memang minimal 50.000, sehingga syarat pertama langsung benar dan dua tingkat di bawahnya tidak pernah diperiksa. Urutkan tingkat dari yang paling ketat, `>= 200000` lebih dulu.',
    ),
    q(
      'pyd3-q2',
      'Apa yang dicetak `for i in range(1, 5): print(i, end=" ")`?',
      ['`1 2 3 4`', '`1 2 3 4 5`', '`0 1 2 3 4`', '`2 3 4 5`'],
      0,
      'Batas akhir `range` tidak pernah ikut, seperti ditegaskan tutorial resmi. Deretan dimulai dari 1 dan berhenti sebelum 5. Untuk satu sampai lima, tulis `range(1, 6)`.',
    ),
    q(
      'pyd3-q3',
      'Perulangan `for` mencari TH-01 di daftar `["KP-01", "TH-01", "MK-01"]`, mencetak Ketemu lalu `break` saat ditemukan, dan punya `else:` sejajar dengan `for` yang mencetak Tidak ada. Apa yang tercetak?',
      ['Ketemu, lalu Tidak ada', 'Ketemu', 'Tidak ada', 'Tidak ada, lalu Ketemu'],
      1,
      '`else` pada perulangan hanya dijalankan bila perulangan selesai tanpa `break`. Karena TH-01 ditemukan dan `break` terjadi, blok `else` dilewati. Bila `else` dijorokkan sejajar dengan `if`, artinya berubah menjadi milik `if` dan dijalankan di setiap putaran yang tidak cocok.',
    ),
    q(
      'pyd3-q4',
      'Dengan `HARGA_LATTE = 22000` dan `harga = 18000`, sebuah `match harga:` hanya punya satu cabang, `case HARGA_LATTE: print("Latte")`. Apa yang terjadi?',
      [
        'Tidak ada yang tercetak, karena 18000 bukan 22000',
        '`SyntaxError`, karena nama tidak boleh dipakai di pola',
        '`NameError`, karena pola tidak mengenal konstanta',
        'Latte tercetak, dan `HARGA_LATTE` kini berisi 18000',
      ],
      3,
      'Nama biasa di dalam pola adalah pola penangkap yang selalu cocok dan menempelkan nama itu pada nilai subject. Tidak ada error karena tidak ada `case` lain yang menjadi tak tercapai. Bandingkan dengan nilai sebuah nama memakai guard, `case h if h == HARGA_LATTE:`, atau cukup `if`.',
    ),
    q(
      'pyd3-q5',
      'Program berisi `selesai = False` dan `while not selesai:` yang menanyakan kode menu dan mencetak Menutup pesanan saat kode selesai diketik, tanpa pernah mengubah `selesai`. Apa yang terjadi setelah pengguna mengetik selesai?',
      [
        'Program berhenti setelah mencetak Menutup pesanan',
        'Program mencetak Menutup pesanan lalu bertanya lagi tanpa henti',
        'Program berhenti dengan `NameError`',
        'Program tidak mencetak apa pun dan berhenti',
      ],
      1,
      'Syarat `not selesai` tetap benar karena `selesai` tidak pernah diubah menjadi `True`, sehingga perulangan terus berjalan. Ini infinite loop, dihentikan dengan Ctrl dan C yang memunculkan `KeyboardInterrupt`. Perbaikannya `selesai = True` di dalam blok `if`.',
    ),
  ],
  practice: {
    id: 'python-dasar/alur-program',
    title: 'Praktik bab ini',
    items: [
      'Tulis program tingkat diskon dan uji tepat di setiap batas, yaitu 49999, 50000, 99999, 100000, 199999, dan 200000',
      'Buat validasi jumlah gelas dengan `while` yang menolak teks, angka nol, dan angka negatif, lalu simpan transkrip percobaannya',
      'Cetak tabel harga tiga menu untuk satu sampai lima gelas dengan perulangan bersarang dan kolom yang rata',
      'Cari transaksi pertama di atas 150.000 dengan `enumerate`, `break`, dan `else`, lalu uji dengan daftar yang berisi dan yang tidak berisi transaksi itu',
      'Tulis `match` untuk perintah kasir total, batal, dan selesai dengan beberapa sinonim memakai `|`, dan `case _` yang mencetak perintah yang tidak dikenal',
      'Tambahkan menu KP-04 Matcha latte seharga 24.000 ke `kasir.py`, lalu jalankan daftar uji di sub-bab 3.6 ditambah satu pesanan Matcha latte',
    ],
  },
});

const strukturData = defineChapter({
  slug: 'struktur-data',
  number: 4,
  title: 'Struktur Data',
  summary:
    'Empat wadah bawaan Python dan satu gagasan yang menyatukannya, list untuk pesanan yang berubah, tuple untuk catatan tetap dan unpacking, dict untuk kode menu dan harga, set untuk keunikan, comprehension untuk membangunnya dalam satu baris, dan nama yang berbagi satu objek mutable.',
  objectives: [
    'Membuat, mengubah, mengurutkan, dan menyusun list bersarang, serta membedakan sorted dari sort yang mengembalikan None',
    'Memakai tuple untuk catatan tetap dan membongkarnya dengan unpacking, termasuk nama berbintang dan menukar dua nilai',
    'Mencari, menambah, dan menghitung dengan dict, serta memilih antara indeks dan get untuk kunci yang mungkin tidak ada',
    'Menjawab pertanyaan keunikan dan tumpang tindih dengan operasi set tanpa bergantung pada urutannya',
    'Membangun list, dict, dan set dengan comprehension, dan mengenali kapan perulangan biasa lebih mudah dibaca',
    'Menjelaskan aliasing, memilih shallow copy atau deep copy, dan menghindari mengubah wadah sambil mengulangnya',
  ],
  prerequisites: [{ category: 'python-dasar', chapter: 'alur-program' }],
  stackVersions: ['Python 3.14.10'],
  // 2026-11-20: bab baru (plans/jalur-python/).
  //
  // Yang BENAR-BENAR dieksekusi: seluruh blok kode dan 67 transkrip lewat alat/periksa.sh, dua
  // putaran. Urutan set ditampilkan lewat sorted, kecuali sub-bab 4.4 bagian 2 yang sengaja
  // memperlihatkan urutan per PYTHONHASHSEED lewat env, dan hasilnya tetap untuk setiap seed.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - pesan 3.14 untuk list sebagai kunci, cannot use 'list' as a dict key (unhashable type: 'list'),
  //     dan versi set element-nya
  //   - menghapus isi list di dalam perulangan list itu melewatkan 15000 tanpa error
  //   - copy() pada dict cetakan berisi list mencemari cetakannya sendiri
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - klaim append lebih cepat dari tanda tambah belum diukur, diganti fakta yang terbukti
  //   - asal nama comprehension dari istilah matematika tidak bersumber, dihapus
  //   - penjelasan nama cabang yang benar di studi kasus 4.6 semula menyebut sebab yang keliru
  reviewedAt: '2026-11-20',
  lessons: lessonsStrukturData,
  quiz: [
    q(
      'pyd4-q1',
      'Apa yang dicetak `hargas = [22000, 15000]`, lalu `urut = hargas.sort()`, lalu `print(urut)`?',
      ['`[15000, 22000]`', '`None`', '`[22000, 15000]`', '`AttributeError`'],
      1,
      '`.sort()` mengurutkan list itu sendiri dan mengembalikan `None`, prinsip yang menurut tutorial resmi berlaku untuk semua method pengubah struktur data mutable. `hargas` memang terurut, tetapi `urut` berisi `None`. Pakai `urut = sorted(hargas)` bila butuh list baru.',
    ),
    q(
      'pyd4-q2',
      'Apa hasil `kode, nama = ("KP-01", "Kopi susu", 18000)`?',
      [
        '`kode` berisi KP-01 dan `nama` berisi Kopi susu, 18000 dibuang',
        '`nama` berisi tuple `("Kopi susu", 18000)`',
        '`kode` berisi seluruh tuple',
        '`ValueError: too many values to unpack (expected 2, got 3)`',
      ],
      3,
      'Unpacking menuntut jumlah nama sama dengan jumlah isi. Tiga isi untuk dua nama ditolak, dan Python 3.14 menyebut kedua angkanya. Tambahkan nama ketiga, atau tampung sisanya dengan bintang, `kode, *sisanya = menu`.',
    ),
    q(
      'pyd4-q3',
      'Dengan `harga = {"KP-01": 18000}`, apa hasil `18000 in harga`?',
      ['`False`', '`True`', '`KeyError`', '`18000`'],
      0,
      'Pada dict, `in` memeriksa kunci, bukan nilai. 18000 adalah nilai, bukan kunci, sehingga jawabannya `False`. Untuk memeriksa nilai, pakai `18000 in harga.values()`.',
    ),
    q(
      'pyd4-q4',
      'Apa yang dicetak `meja = [[]] * 3`, lalu `meja[0].append("Latte")`, lalu `print(meja)`?',
      [
        "`[['Latte'], [], []]`",
        "`['Latte', [], []]`",
        "`[['Latte'], ['Latte'], ['Latte']]`",
        '`TypeError`',
      ],
      2,
      'Perkalian list mengulang rujukan ke satu list kosong yang sama sebanyak tiga kali, sehingga menambah ke salah satunya terlihat di ketiganya. FAQ pemrograman Python membahas jebakan ini. Pakai `[[] for _ in range(3)]` untuk tiga list kosong yang terpisah.',
    ),
    q(
      'pyd4-q5',
      'Apa jenis nilai `{}`?',
      ['`set`', '`dict`', '`list`', '`tuple`'],
      1,
      'Kurung kurawal kosong adalah dict kosong. Tutorial resmi menegaskan set kosong harus dibuat dengan `set()`. Akibatnya, `{}.add("KP-01")` gagal dengan `AttributeError`, karena dict tidak punya method `add`.',
    ),
  ],
  practice: {
    id: 'python-dasar/struktur-data',
    title: 'Praktik bab ini',
    items: [
      'Simpan pesanan satu meja sebagai list berisi tuple nama, jumlah, dan harga, lalu tambah satu menu, batalkan satu menu, dan cetak rinciannya dengan total',
      'Ubah `kasir.py` dari sub-bab 3.6 supaya memakai dict `MENU` alih-alih `match`, lalu jalankan ulang seluruh daftar ujinya',
      'Hitung berapa kali setiap kode menu terjual dari list berisi 20 kode dengan pola `d[k] = d.get(k, 0) + 1`',
      'Dari dua list kunjungan pagi dan sore, hitung pelanggan unik, yang datang pagi dan sore, dan yang hanya datang sore dengan operasi set',
      'Tulis ulang tiga perulangan `append` milikmu menjadi comprehension, lalu kembalikan yang tidak lolos uji satu tarikan napas menjadi perulangan',
      'Buktikan sendiri jebakan `[[]] * 3` dan shallow copy dict berisi list, lalu perbaiki keduanya',
    ],
  },
});

const fungsi = defineChapter({
  slug: 'fungsi',
  number: 5,
  title: 'Fungsi',
  summary:
    'Membungkus langkah yang berulang menjadi fungsi, dari def dan return pertama, parameter dengan nilai default dan jebakan default yang mutable, scope dan UnboundLocalError, fungsi sebagai nilai dengan key, lambda, dan closure, rekursi untuk data bersarang, sampai kasir yang dipecah menjadi fungsi kecil dan diuji dengan assert.',
  objectives: [
    'Mendefinisikan fungsi dengan def, mengirim argumen, dan mengembalikan hasil dengan return, serta membedakan return dari print yang membuat fungsi mengembalikan None',
    'Memanggil dengan keyword argument, memberi nilai default, dan menghindari default list atau dict yang dipakai bersama oleh semua pemanggilan',
    'Menerima argumen sebanyak apa pun dengan args dan kwargs, serta membatasi cara pemanggilan dengan tanda bintang dan garis miring',
    'Menjelaskan scope dan urutan pencarian nama, termasuk penyebab UnboundLocalError, dan memilih parameter dengan return daripada global',
    'Mengirim fungsi sebagai nilai lewat key, lambda, dan closure, serta memilih comprehension daripada map dan filter bila lebih jelas',
    'Menulis fungsi rekursif dengan base case yang pasti tercapai, lalu memecah program menjadi fungsi kecil yang diuji dengan assert dan dipakai ulang lewat import',
  ],
  prerequisites: [{ category: 'python-dasar', chapter: 'struktur-data' }],
  stackVersions: ['Python 3.14.10'],
  // 2026-11-20: bab baru (plans/jalur-python/).
  //
  // Yang BENAR-BENAR dieksekusi: seluruh blok kode dan 73 transkrip lewat alat/periksa.sh, dua
  // putaran. Alamat memori di repr fungsi dan objek map disamarkan runner sebelum dibandingkan.
  // Kelima kunci kuis dijalankan sendiri di uji-python:3.14 sebelum ditulis.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - python3 -O meloloskan assert yang salah, dibuktikan dengan uji_gagal.py di sub-bab 5.6
  //   - tiga lambda yang dibuat di dalam perulangan sama-sama memberi 17000
  //   - ImportError dari from-import memberi saran Did you mean, ModuleNotFoundError tidak
  //   - global yang ditulis sesudah nama dipakai ditolak sebagai SyntaxError sebelum apa pun jalan
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - saran nama keyword argument semula hendak disebut fitur 3.14, padahal whatsnew 3.13
  //   - jawaban Coba sendiri 5.4 semula menyebut dua menu sembilan karakter, padahal ada tiga
  //   - contoh scope semula memakai tarif PPN, diganti persen layanan supaya tidak memuat klaim pajak
  reviewedAt: '2026-11-20',
  lessons: lessonsFungsi,
  quiz: [
    q(
      'pyd5-q1',
      'Apa yang dicetak program `def total(h, j): print(h * j)`, lalu `hasil = total(18000, 2)`, lalu `print(hasil)`?',
      ['`36000` lalu `36000`', '`36000` lalu `None`', '`None` saja', '`TypeError`'],
      1,
      '`print` di dalam fungsi mencetak 36000, tetapi fungsinya tidak punya `return`. Tutorial resmi menyebut fungsi tanpa `return` tetap mengembalikan `None`, sehingga `hasil` berisi `None`. Fungsi yang menghitung sebaiknya memakai `return`.',
    ),
    q(
      'pyd5-q2',
      'Fungsi `def tambah(menu, pesanan=[])` menambahkan `menu` ke `pesanan` lalu mengembalikannya. Apa hasil `tambah("Teh")` bila sebelumnya sudah dipanggil `tambah("Latte")`?',
      ["`['Teh']`", "`['Teh', 'Latte']`", "`['Latte', 'Teh']`", '`TypeError`'],
      2,
      'Nilai default dihitung hanya sekali, saat `def` dijalankan, sehingga kedua pemanggilan memakai satu list yang sama. Pakai default `None`, lalu buat list baru di dalam fungsi.',
    ),
    q(
      'pyd5-q3',
      'Kenapa `total = 0`, lalu `def tambah(h): total = total + h`, lalu `tambah(5)` berhenti dengan `UnboundLocalError`?',
      [
        'Assignment di dalam fungsi membuat `total` lokal untuk seluruh fungsi, sehingga dibaca sebelum diberi nilai',
        '`total` di tingkat file belum dibuat saat fungsi dipanggil',
        'Fungsi tidak boleh membaca variabel global sama sekali',
        'Parameter `h` harus diberi nilai default',
      ],
      0,
      'FAQ resmi menjelaskan bahwa variabel yang diberi nilai di mana pun di dalam isi fungsi dianggap lokal, kecuali dinyatakan global. Ruas kanan membaca `total` lokal yang belum punya nilai. Kirim `total` lewat parameter dan kembalikan hasilnya dengan `return`.',
    ),
    q(
      'pyd5-q4',
      'Apa yang terjadi pada `sorted(["Latte", "Teh"], key=len())`?',
      [
        'Diurutkan menurut panjang',
        'Diurutkan menurut abjad',
        'Error karena `key` hanya menerima lambda',
        '`TypeError`, karena `len()` dipanggil tanpa argumen sebelum `sorted` bekerja',
      ],
      3,
      'Kurung membuat `len` dipanggil saat itu juga, dan pesannya `len() takes exactly one argument (0 given)`. Argumen `key` membutuhkan fungsinya, bukan hasil pemanggilannya, sehingga yang benar `key=len` tanpa kurung.',
    ),
    q(
      'pyd5-q5',
      'File `rupiah.py` berisi `print(__name__)`. Apa yang dicetak saat `python3 main.py` dijalankan, bila `main.py` hanya berisi `import rupiah`?',
      [
        '`__main__`',
        '`main`',
        '`rupiah`',
        'Tidak ada, karena isi modul tidak dijalankan saat di-import',
      ],
      2,
      'Isi modul dijalankan saat pertama kali di-import, dan `__name__` modul yang di-import berisi nama modulnya. `__main__` hanya untuk file yang dijalankan langsung. Inilah dasar `if __name__ == "__main__":` di kasir sub-bab 5.6.',
    ),
  ],
  practice: {
    id: 'python-dasar/fungsi',
    title: 'Praktik bab ini',
    items: [
      'Tulis `format_rupiah` dan `baris_struk` sendiri, lalu cetak struk tiga menu dengan total yang dihitung dari nilai kembalian, bukan dari `print`',
      'Buktikan jebakan default list kosong dengan dua pemanggilan, lalu perbaiki dengan default `None`',
      'Tulis ulang satu fungsi yang memakai `global` menjadi fungsi dengan parameter dan `return`, lalu pastikan hasilnya sama',
      'Urutkan daftar transaksi menurut nilai dengan `key`, sekali dengan fungsi bernama dan sekali dengan lambda, lalu cari yang terkecil dengan `min`',
      'Hitung total harga paket bersarang tiga tingkat dengan fungsi rekursif, lalu cocokkan dengan hitungan tangan',
      'Tambahkan Matcha latte ke `MENU` di `kasir_fungsi.py`, tulis `assert` untuk batas diskon yang belum diuji, dan jalankan `uji_kasir.py` sampai lulus',
    ],
  },
});

export const pythonDasar = defineCategory({
  slug: 'python-dasar',
  track: 'python',
  order: 1,
  title: 'Python Dasar',
  tagline: 'Dari baris pertama sampai fungsi sendiri',
  description:
    'Fondasi bahasa Python untuk pembaca yang belum pernah memprogram. Dimulai dari memasang Python 3.14, menulis dan menjalankan script, dan membaca pesan error, lalu nilai dan tipe data, alur program dengan percabangan dan perulangan, struktur data, sampai menulis fungsi sendiri, semuanya dengan contoh dari kasir Kopi Pagi.',
  chapters: [memulai, nilaiTipe, alur, strukturData, fungsi],
});
