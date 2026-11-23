import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Menengah — Chapter 3, six lessons.
 *
 * Data that outlives the program: plain text files and encodings, pathlib, CSV, JSON, dates and
 * time zones, and a practice lesson that turns a day of cashier transactions into a report.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python. Every file the lessons read is
 * created by an earlier block of the same lesson, never taken from the Data Science dataset, and
 * every date is a fixed value so that the output never changes between runs (planning.md, K17).
 */
export const lessons: LessonDraft[] = [
  written(
    'file-teks',
    'Membaca dan Menulis File Teks',
    14,
    'Membuka file dengan open dan with, mode w, a, dan x, membaca seluruh isi atau baris demi baris, kenapa encoding utf-8 selalu ditulis, folder kerja yang menentukan file mana yang dibuka, dan menyimpan setoran supaya tidak hilang saat program ditutup.',
    [
      p(
        'Setiap kali program kasir ditutup, semua catatan setoran shift ikut hilang. Bu Rina harus menyalin angka dari layar ke buku tulis sebelum Dimas mematikan laptop, dan sekali waktu ia lupa. Ia minta setiap setoran tersimpan di komputer, sehingga laporan bisa dibuat kapan saja, bahkan besok pagi.',
      ),
      p(
        'Sejauh ini semua data program Kopi Pagi hanya hidup di memori, dari variabel sampai dict menu, dan lenyap saat program berhenti. Bab 3 membahas cara menyimpannya ke file lalu membacanya kembali. Sub-bab ini dimulai dari file teks biasa, yaitu membuka file dengan `open` dan `with` yang sudah dikenalkan di sub-bab 2.4, mode menulis, cara membaca, encoding, dan folder kerja yang diam-diam menentukan file mana yang sebenarnya dibuka.',
      ),

      terms(
        {
          term: 'file teks',
          meaning:
            'File yang isinya karakter yang bisa dibaca manusia, seperti `.txt`, `.csv`, dan `.json`. Di mode teks, Python membaca dan menulis string, bukan bytes.',
        },
        {
          term: '`open()`',
          meaning:
            'Fungsi bawaan yang membuka file dan mengembalikan file object. Argumen pertamanya nama file, kedua mode, dan `encoding` menentukan cara karakter diubah menjadi bytes di disk.',
        },
        {
          term: 'file object',
          meaning:
            'Objek hasil `open()` yang punya method seperti `read`, `readline`, dan `write`. Setelah ditutup, method-nya tidak bisa dipakai lagi.',
        },
        {
          term: 'mode',
          meaning:
            'Huruf yang menentukan cara file dibuka. `"r"` untuk membaca, `"w"` untuk menulis dari kosong, `"a"` untuk menambah di akhir, dan `"x"` untuk membuat file yang belum ada.',
        },
        {
          term: 'encoding',
          meaning:
            'Aturan yang mengubah karakter menjadi bytes dan sebaliknya. UTF-8 adalah encoding yang disarankan tutorial resmi, karena sudah menjadi standar de facto.',
        },
        {
          term: 'karakter baris baru `\\n`',
          meaning:
            'Karakter yang menandai akhir sebuah baris. `write` tidak menambahkannya sendiri, dan setiap baris yang dibaca dari file masih membawanya di ujung.',
        },
        {
          term: 'folder kerja (current working directory)',
          meaning:
            'Folder tempat perintah dijalankan di terminal. Nama file tanpa folder, seperti `setoran.txt`, dicari di folder ini, bukan di folder tempat script berada.',
        },
      ),

      h2('1. Menulis file pertama'),
      code(
        'python',
        `
        with open("setoran.txt", "w", encoding="utf-8") as f:
            jumlah = f.write("pagi 1250000\\n")
        print("Karakter yang ditulis:", jumlah)
        `,
        { filename: 'tulis_setoran.py' },
      ),
      code(
        'text',
        `
        $ python tulis_setoran.py
        Karakter yang ditulis: 13
        $ cat setoran.txt
        pagi 1250000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`open("setoran.txt", "w", encoding="utf-8")` membuka file untuk ditulis, dan bila file belum ada, Python membuatnya. Blok `with` menjamin file ditutup di akhir blok, jaminan yang sama dengan sub-bab 2.4. Tutorial resmi memperingatkan bahwa tanpa `with` atau `close()`, isi yang ditulis bisa saja belum sepenuhnya tersimpan ke disk walaupun program selesai dengan normal. `write` mengembalikan jumlah karakter yang ditulis, di sini 13, yaitu dua belas karakter teks ditambah satu karakter baris baru di ujungnya.',
      ),
      p(
        '`write` tidak pindah baris sendiri seperti `print`. Tanpa `\\n` di ujung teks, tulisan berikutnya akan menyambung di baris yang sama. Perintah `cat` di Linux dan macOS menampilkan isi file di terminal, dan di Windows perintah yang setara adalah `type`.',
      ),

      h2('2. Mode w, a, dan x'),
      code(
        'python',
        `
        with open("setoran.txt", "a", encoding="utf-8") as f:
            f.write("siang 980000\\n")
            f.write("malam 1430000\\n")
        `,
        { filename: 'tambah_setoran.py' },
      ),
      code(
        'text',
        `
        $ python tambah_setoran.py
        $ cat setoran.txt
        pagi 1250000
        siang 980000
        malam 1430000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Mode `"a"` menambahkan tulisan di akhir file tanpa menyentuh isi lama, cocok untuk catatan yang terus bertambah seperti setoran per shift. Bedanya dengan `"w"` sangat penting. Dokumentasi `open()` menyebut mode `"w"` mengosongkan file lebih dulu, sehingga isi lama hilang tanpa peringatan apa pun. Bagian Coba sendiri memperlihatkannya.',
      ),
      code(
        'python',
        `
        with open("setoran.txt", "x", encoding="utf-8") as f:
            f.write("pagi 1250000\\n")
        `,
        { filename: 'buat_baru.py' },
      ),
      code(
        'text',
        `
        $ python buat_baru.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/buat_baru.py", line 1, in <module>
            with open("setoran.txt", "x", encoding="utf-8") as f:
                 ~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        FileExistsError: [Errno 17] File exists: 'setoran.txt'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Mode `"x"` hanya mau membuat file baru, dan menolak dengan `FileExistsError` bila file sudah ada. Mode ini berguna untuk file yang tidak boleh tertimpa, misalnya laporan tutup buku yang sudah dicetak. Karena ini exception biasa, ia bisa ditangkap dengan `try` seperti di Bab 2.',
      ),
      table(
        ['Mode', 'Artinya', 'Bila file sudah ada', 'Bila file belum ada'],
        [
          ['`"r"`', 'Membaca, mode bawaan', 'Dibaca dari awal', '`FileNotFoundError`'],
          ['`"w"`', 'Menulis dari kosong', 'Isinya dihapus lebih dulu', 'Dibuat'],
          ['`"a"`', 'Menambah di akhir', 'Tulisan baru masuk di akhir', 'Dibuat'],
          ['`"x"`', 'Membuat file baru', '`FileExistsError`', 'Dibuat'],
        ],
      ),

      h2('3. Membaca seluruh isi atau baris demi baris'),
      code(
        'python',
        `
        with open("setoran.txt", encoding="utf-8") as f:
            isi = f.read()
        print(repr(isi))
        print(isi.splitlines())
        `,
        { filename: 'baca_semua.py' },
      ),
      code(
        'text',
        `
        $ python baca_semua.py
        'pagi 1250000\\nsiang 980000\\nmalam 1430000\\n'
        ['pagi 1250000', 'siang 980000', 'malam 1430000']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanpa mode, `open` membuka file untuk dibaca. `read()` tanpa argumen mengembalikan seluruh isi file sebagai satu string, dan `repr` memperlihatkan karakter `\\n` yang biasanya tersembunyi. `splitlines()` memecahnya menjadi list baris tanpa karakter baris baru. Cara ini mudah, tetapi tutorial resmi mengingatkan bahwa seluruh isi file masuk ke memori sekaligus, masalah nyata bila file-nya lebih besar dari memori komputer.',
      ),
      code(
        'python',
        `
        with open("setoran.txt", encoding="utf-8") as f:
            for baris in f:
                print(repr(baris))
        `,
        { filename: 'baca_baris.py' },
      ),
      code(
        'text',
        `
        $ python baca_baris.py
        'pagi 1250000\\n'
        'siang 980000\\n'
        'malam 1430000\\n'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perulangan `for` langsung atas file object membaca satu baris setiap putaran. Tutorial resmi menyebut cara ini hemat memori, cepat, dan menghasilkan kode yang sederhana. Setiap baris masih membawa `\\n` di ujungnya, sehingga baris dari file hampir selalu perlu dibersihkan sebelum dipakai.',
      ),
      code(
        'python',
        `
        total = 0
        with open("setoran.txt", encoding="utf-8") as f:
            for baris in f:
                shift, angka = baris.split()
                total += int(angka)
        print("Total setoran:", total)
        `,
        { filename: 'hitung_setoran.py' },
      ),
      code(
        'text',
        `
        $ python hitung_setoran.py
        Total setoran: 3660000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`split()` tanpa argumen memecah teks di setiap spasi dan sekaligus membuang `\\n` di ujung, sehingga `angka` berisi `"1250000"` yang bersih. Isi file selalu dibaca sebagai string, sama seperti hasil `input()`, jadi angkanya diubah dengan `int()` sebelum dijumlahkan. Ketiga setoran berjumlah 3.660.000.',
      ),

      h2('4. Encoding utf-8 selalu ditulis'),
      p(
        'Semua contoh di atas menulis `encoding="utf-8"`, dan tutorial resmi menyarankannya karena UTF-8 sudah menjadi standar de facto. Bila encoding tidak ditulis, dokumentasi modul `io` menjelaskan bahwa Python memakai encoding locale sistem. Di kebanyakan sistem Unix encoding itu UTF-8, tetapi menurut dokumentasi yang sama, bagi kebanyakan pengguna Windows encoding locale-nya bukan UTF-8.',
      ),
      code(
        'python',
        `
        with open("setoran.txt") as f:
            print(f.readline().strip())
        `,
        { filename: 'tanpa_encoding.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_encoding.py
        pagi 1250000
        $ python -X warn_default_encoding tanpa_encoding.py
        /home/dimas/belajar-python/tanpa_encoding.py:1: EncodingWarning: 'encoding' argument not specified
          with open("setoran.txt") as f:
        pagi 1250000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanpa encoding, file tetap terbaca di laptop Dimas yang memakai Linux, sehingga kesalahannya tidak terasa sama sekali. Opsi `-X warn_default_encoding` membuat Python memunculkan `EncodingWarning` di setiap `open` yang tidak menyebut encoding, cara yang disarankan dokumentasi `io` untuk menemukan baris seperti ini. Peringatannya menunjuk file dan nomor barisnya.',
      ),
      code(
        'text',
        `
        >>> import locale
        >>> locale.getencoding()
        'UTF-8'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`locale.getencoding()` memperlihatkan encoding yang dipakai bila encoding tidak ditulis, di laptop ini UTF-8. Dokumentasi `io` menyebut Python 3.15 akan menjadikan UTF-8 sebagai bawaan lewat PEP 686, tetapi Python 3.14 belum. Selama itu, menulis `encoding="utf-8"` membuat program yang sama membaca file yang sama dengan hasil yang sama di Linux, macOS, maupun Windows.',
      ),

      h2('5. Folder kerja menentukan file mana yang dibuka'),
      code(
        'text',
        `
        $ cd ..
        $ python belajar-python/hitung_setoran.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/hitung_setoran.py", line 2, in <module>
            with open("setoran.txt", encoding="utf-8") as f:
                 ~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        FileNotFoundError: [Errno 2] No such file or directory: 'setoran.txt'
        $ cd belajar-python
        $ python hitung_setoran.py
        Total setoran: 3660000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perintah pertama pindah ke folder di atas `belajar-python`, lalu menjalankan script yang sama lewat path-nya. Script-nya ditemukan, tetapi `open("setoran.txt")` gagal. Dokumentasi `open()` menyebut nama file relatif dihitung dari folder kerja, yaitu folder tempat perintah dijalankan, bukan folder tempat script berada. Dari dalam `belajar-python`, script yang sama berhasil. Sub-bab 3.2 memperlihatkan cara membuat path yang selalu dihitung dari folder script dengan `pathlib`.',
      ),

      h2('Coba sendiri'),
      p(
        'Program berikut menulis ke `coba.txt` tiga kali dengan mode yang berbeda, lalu membacanya. Tebak isi file di akhir.',
      ),
      code(
        'python',
        `
        with open("coba.txt", "w", encoding="utf-8") as f:
            f.write("A\\n")
        with open("coba.txt", "a", encoding="utf-8") as f:
            f.write("B\\n")
        with open("coba.txt", "w", encoding="utf-8") as f:
            f.write("C\\n")
        with open("coba.txt", encoding="utf-8") as f:
            print(repr(f.read()))
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        'C\\n'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Hanya C yang tersisa. A ditulis, B ditambahkan di akhir, lalu mode `"w"` yang ketiga mengosongkan file sebelum menulis C. Kesalahan ini mudah terjadi saat menyalin blok `with` lalu lupa mengganti hurufnya, dan tidak ada pesan apa pun yang mengingatkan.',
      ),

      h2('Rangkuman'),
      ul(
        'Buka file dengan `with open(nama, mode, encoding="utf-8")` supaya file selalu tertutup dan isinya pasti tersimpan.',
        '`"w"` mengosongkan file lebih dulu, `"a"` menambah di akhir, dan `"x"` menolak bila file sudah ada.',
        '`write` tidak menambahkan baris baru, jadi tulis `\\n` sendiri. Baris yang dibaca masih membawa `\\n` di ujungnya.',
        'Untuk file besar, baca baris demi baris dengan `for baris in f` alih-alih `read()`.',
        'Nama file relatif dicari di folder kerja, bukan di folder script.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas membuat program kecil untuk permintaan Bu Rina. Setiap setoran ditambahkan sebagai satu baris di `setoran_harian.txt`, dan isi file bisa dibaca kapan saja untuk dijumlahkan.',
      ),
      code(
        'python',
        `
        NAMA_FILE = "setoran_harian.txt"


        def catat(shift, jumlah):
            """Tambahkan satu baris setoran di akhir file."""
            with open(NAMA_FILE, "a", encoding="utf-8") as f:
                f.write(f"{shift} {jumlah}\\n")


        def baca_semua():
            """Daftar setoran yang sudah tercatat, kosong bila file belum ada."""
            try:
                with open(NAMA_FILE, encoding="utf-8") as f:
                    baris_baris = f.read().splitlines()
            except FileNotFoundError:
                return []
            hasil = []
            for baris in baris_baris:
                shift, angka = baris.split()
                hasil.append((shift, int(angka)))
            return hasil


        print("Sebelum dicatat:", baca_semua())
        catat("pagi", 1250000)
        catat("siang", 980000)
        setoran = baca_semua()
        print("Sesudah dicatat:", setoran)
        print("Total:", sum(jumlah for _, jumlah in setoran))
        `,
        { filename: 'setoran_harian.py' },
      ),
      code(
        'text',
        `
        $ python setoran_harian.py
        Sebelum dicatat: []
        Sesudah dicatat: [('pagi', 1250000), ('siang', 980000)]
        Total: 2230000
        $ python setoran_harian.py
        Sebelum dicatat: [('pagi', 1250000), ('siang', 980000)]
        Sesudah dicatat: [('pagi', 1250000), ('siang', 980000), ('pagi', 1250000), ('siang', 980000)]
        Total: 4460000
        $ cat setoran_harian.txt
        pagi 1250000
        siang 980000
        pagi 1250000
        siang 980000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Run pertama dimulai tanpa file, sehingga `baca_semua` menangkap `FileNotFoundError` dan mengembalikan list kosong. Ini gaya EAFP dari sub-bab 2.1, karena file yang belum ada memang keadaan wajar di hari pertama, bukan kesalahan. Fungsi `catat` lalu membuat file lewat mode `"a"`. Run kedua membuktikan permintaan Bu Rina terpenuhi, karena setoran dari run pertama masih ada walaupun program sempat ditutup.',
      ),
      p(
        'Run kedua juga memperlihatkan bahaya baru. Script yang sama dijalankan dua kali, sehingga setoran pagi dan siang tercatat dua kali dan totalnya menjadi dua kali lipat. File menyimpan apa pun yang ditulis tanpa memeriksa apakah datanya masuk akal. Praktik di sub-bab 3.6 menyusun laporan yang menolak transaksi ganda seperti ini.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        with open("setor.txt", encoding="utf-8") as f:
            print(f.read())
        `,
        { filename: 'salah_nama.py' },
      ),
      code(
        'text',
        `
        $ python salah_nama.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/salah_nama.py", line 1, in <module>
            with open("setor.txt", encoding="utf-8") as f:
                 ~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        FileNotFoundError: [Errno 2] No such file or directory: 'setor.txt'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`FileNotFoundError` membawa nomor error sistem, `[Errno 2]`, dan nama file yang dicari persis seperti ditulis. Bandingkan nama itu dengan isi folder lewat `ls`. Bila namanya sudah benar, periksa folder kerja seperti di bagian 5.',
      ),
      code(
        'python',
        `
        with open("menu_lama.txt", "w", encoding="cp1252") as f:
            f.write("Café latte 24000\\n")

        with open("menu_lama.txt", encoding="utf-8") as f:
            print(f.read())
        `,
        { filename: 'menu_lama.py' },
      ),
      code(
        'text',
        `
        $ python menu_lama.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/menu_lama.py", line 5, in <module>
            print(f.read())
                  ~~~~~~^^
          File "<frozen codecs>", line 325, in decode
        UnicodeDecodeError: 'utf-8' codec can't decode byte 0xe9 in position 3: invalid continuation byte
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File `menu_lama.txt` sengaja ditulis dengan encoding cp1252, encoding lama dari Windows, lalu dibaca sebagai UTF-8. Huruf é disimpan sebagai satu byte `0xe9` di cp1252, sedangkan di UTF-8 byte itu adalah awal rangkaian beberapa byte, sehingga pembacaan gagal di posisi 3. Baris `File "<frozen codecs>"` berasal dari bagian dalam Python dan boleh diabaikan. Perbaikannya membaca dengan encoding yang sama dengan saat file ditulis.',
      ),
      code(
        'python',
        `
        with open("menu_lama.txt", encoding="cp1252") as f:
            print(f.read().strip())
        `,
        { filename: 'menu_lama_benar.py' },
      ),
      code(
        'text',
        `
        $ python menu_lama_benar.py
        Café latte 24000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kebanyakan file teks tidak mencatat encoding-nya di dalam isinya, sehingga Python tidak bisa menebaknya. Tanyakan ke pembuat file, atau lihat pengaturan program yang menyimpannya. Untuk file baru buatanmu sendiri, selalu pakai UTF-8 supaya masalah ini tidak pernah terjadi.',
      ),
      code(
        'python',
        `
        with open("setoran.txt", encoding="utf-8") as f:
            pertama = f.readline()
        print(pertama.strip())
        print(f.readline())
        `,
        { filename: 'sudah_tutup.py' },
      ),
      code(
        'text',
        `
        $ python sudah_tutup.py
        pagi 1250000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/sudah_tutup.py", line 4, in <module>
            print(f.readline())
                  ~~~~~~~~~~^^
        ValueError: I/O operation on closed file.
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama berhasil karena dibaca di dalam blok `with`. Baris kedua dibaca sesudah blok selesai, saat file sudah ditutup, dan tutorial resmi menyebut file object yang sudah ditutup akan gagal bila dipakai lagi. Pindahkan semua pembacaan ke dalam blok `with`, atau simpan isinya ke variabel lebih dulu.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`FileNotFoundError: [Errno 2] No such file or directory: 'setor.txt'`",
            'Nama file salah, atau script dijalankan dari folder lain',
            'Periksa nama file dengan `ls`, lalu periksa folder kerja',
          ],
          [
            "`FileExistsError: [Errno 17] File exists: 'setoran.txt'`",
            'Mode `"x"` untuk file yang sudah ada',
            'Pakai nama lain, atau mode `"a"` bila memang ingin menambah',
          ],
          [
            "`UnicodeDecodeError: 'utf-8' codec can't decode byte 0xe9`",
            'File ditulis dengan encoding lain',
            'Baca dengan encoding yang sama dengan saat file ditulis',
          ],
          [
            '`ValueError: I/O operation on closed file.`',
            'File dipakai sesudah blok `with` selesai',
            'Baca di dalam blok `with`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Tidak menulis `encoding="utf-8"`',
            'Programnya berjalan normal di laptop sendiri',
            'Di komputer dengan encoding locale lain, huruf seperti é rusak atau memunculkan `UnicodeDecodeError`',
          ],
          [
            'Memakai mode `"w"` untuk menambah catatan',
            'Sama-sama mode untuk menulis',
            'Isi lama terhapus setiap kali file dibuka',
          ],
          [
            'Lupa `\\n` di ujung `write`',
            '`print` selalu pindah baris sendiri',
            'Semua catatan menyambung di satu baris',
          ],
          [
            'Membaca file besar dengan `read()`',
            'Satu baris kode sudah cukup',
            'Seluruh isi masuk ke memori sekaligus. Baca baris demi baris',
          ],
        ],
      ),
      p(
        'Baris pertama tabel paling sulit ketahuan, karena programnya berjalan normal di komputer penulisnya. Masalah baru muncul saat file yang sama dibuka di komputer lain, kadang berbulan-bulan kemudian. Jalankan programmu sesekali dengan `python -X warn_default_encoding` untuk menemukan `open` yang lupa diberi encoding.',
      ),
      callout(
        'tip',
        'Pakai with untuk setiap file',
        'Tutorial resmi menyebut `with` lebih ringkas daripada `try` dan `finally` yang setara, dan menjamin file ditutup walaupun terjadi exception. Biasakan menulis setiap `open` di dalam `with`, sehingga kamu tidak perlu mengingat `close()` sama sekali.',
      ),

      references(
        {
          label: 'Input and Output: Reading and Writing Files',
          href: 'https://docs.python.org/3.14/tutorial/inputoutput.html#reading-and-writing-files',
          source: 'Python',
          note: '`with`, mode, dan encoding yang disarankan',
        },
        {
          label: 'Input and Output: Methods of File Objects',
          href: 'https://docs.python.org/3.14/tutorial/inputoutput.html#methods-of-file-objects',
          source: 'Python',
          note: '`read`, `readline`, perulangan atas file, dan `write`',
        },
        {
          label: 'open',
          href: 'https://docs.python.org/3.14/builtins/functions.html#open',
          source: 'Python',
          note: 'Tabel mode dan path relatif terhadap folder kerja',
        },
        {
          label: 'io: Text Encoding',
          href: 'https://docs.python.org/3.14/library/io.html#text-encoding',
          source: 'Python',
          note: 'Encoding bawaan yang bergantung platform dan PEP 686',
        },
        {
          label: 'io: Opt-in EncodingWarning',
          href: 'https://docs.python.org/3.14/library/io.html#opt-in-encodingwarning',
          source: 'Python',
        },
        {
          label: 'locale.getencoding',
          href: 'https://docs.python.org/3.14/library/locale.html#locale.getencoding',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'pathlib',
    'pathlib, Path untuk File dan Folder',
    12,
    'Merangkai path dengan Path dan operator garis miring, membaca bagian path seperti name, stem, dan suffix, membuat folder dan membaca file lewat Path, mencari file dengan iterdir dan glob, path yang dihitung dari folder script, serta copy dan move yang baru di Python 3.14.',
    [
      p(
        'Bu Rina ingin catatan setoran disimpan per hari, satu folder untuk setiap tanggal, seperti `data/2026-11-21/setoran.txt`, supaya catatan lama mudah dicari lalu diarsipkan. Dimas juga masih membawa masalah dari sub-bab 3.1. Script-nya gagal menemukan `setoran.txt` saat dijalankan dari folder lain.',
      ),
      p(
        'Path seperti itu bisa saja dirangkai dengan string biasa, tetapi Windows memakai garis miring terbalik sebagai pemisah folder, dan menggabungkan string dengan tangan mudah salah. Dokumentasi resmi menyarankan `Path` dari modul `pathlib` bagi yang belum yakin class mana yang dibutuhkan. Sub-bab ini membahas cara merangkai path, membaca bagian-bagiannya, membuat folder, mencari file, membuat path dari folder script, dan dua method baru Python 3.14 untuk menyalin serta memindahkan file.',
      ),

      terms(
        {
          term: 'path',
          meaning:
            'Alamat sebuah file atau folder, seperti `data/2026-11-21/setoran.txt`. Path relatif dihitung dari folder kerja, sedangkan path absolut dimulai dari akar sistem file, seperti `/home/dimas`.',
        },
        {
          term: '`Path`',
          meaning:
            'Class dari modul `pathlib` yang mewakili path sebagai objek, lengkap dengan method untuk memeriksa, membuat, membaca, dan memindahkan file. Di Linux dan macOS objeknya tampil sebagai `PosixPath`, dan di Windows sebagai `WindowsPath`.',
        },
        {
          term: 'operator `/` pada Path',
          meaning:
            'Garis miring di antara `Path` dan string merangkai path, seperti `Path("data") / "2026-11-21"`. Python memakai pemisah folder yang benar untuk sistem operasinya.',
        },
        {
          term: 'glob',
          meaning:
            'Pola nama file dengan tanda bintang, seperti `*.txt` untuk semua file berakhiran `.txt`. Pola `**` berarti folder ini beserta semua subfolder di dalamnya.',
        },
        {
          term: '`__file__`',
          meaning:
            'Atribut modul yang berisi path file modul itu sendiri. `Path(__file__).parent` adalah folder tempat script berada, apa pun folder kerjanya.',
        },
      ),

      h2('1. Path dan operator garis miring'),
      code(
        'text',
        `
        >>> from pathlib import Path, PureWindowsPath
        >>> laporan = Path("data") / "2026-11-21" / "setoran.txt"
        >>> laporan
        PosixPath('data/2026-11-21/setoran.txt')
        >>> str(laporan)
        'data/2026-11-21/setoran.txt'
        >>> laporan.name
        'setoran.txt'
        >>> laporan.stem
        'setoran'
        >>> laporan.suffix
        '.txt'
        >>> laporan.parent
        PosixPath('data/2026-11-21')
        >>> laporan.parts
        ('data', '2026-11-21', 'setoran.txt')
        >>> laporan.with_suffix(".csv")
        PosixPath('data/2026-11-21/setoran.csv')
        >>> str(PureWindowsPath("data") / "2026-11-21" / "setoran.txt")
        'data\\\\2026-11-21\\\\setoran.txt'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Operator `/` merangkai `Path` dengan string menjadi path baru. Di Linux, REPL menampilkannya sebagai `PosixPath`, dan `str()` memberi teks path biasa. Atribut `name` adalah nama bagian terakhir, `stem` nama tanpa akhiran, `suffix` akhirannya yang biasa disebut ekstensi file, `parent` folder induknya, dan `parts` semua bagiannya dalam tuple. `with_suffix` membuat path baru dengan akhiran lain, berguna untuk menamai laporan CSV dari nama file teks yang sama.',
      ),
      p(
        'Baris terakhir memakai `PureWindowsPath`, path ala Windows yang bisa dibuat di sistem apa pun karena tidak pernah menyentuh disk. Teksnya memakai garis miring terbalik, dan REPL menampilkannya ganda karena aturan repr string. Kode yang sama dengan `Path` otomatis memakai pemisah Windows bila dijalankan di Windows. Itulah alasan utama memakai `pathlib` alih-alih merangkai string dengan tangan.',
      ),

      h2('2. Membuat folder, menulis, dan membaca'),
      code(
        'python',
        `
        from pathlib import Path

        folder = Path("data") / "2026-11-21"
        folder.mkdir(parents=True, exist_ok=True)
        file_setoran = folder / "setoran.txt"
        file_setoran.write_text("pagi 1250000\\nsiang 980000\\n", encoding="utf-8")
        print(folder.is_dir(), file_setoran.is_file(), file_setoran.exists())
        print(file_setoran.read_text(encoding="utf-8").splitlines())
        `,
        { filename: 'buat_folder.py' },
      ),
      code(
        'text',
        `
        $ python buat_folder.py
        True True True
        ['pagi 1250000', 'siang 980000']
        $ python buat_folder.py
        True True True
        ['pagi 1250000', 'siang 980000']
        $ ls data
        2026-11-21
        $ ls data/2026-11-21
        setoran.txt
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`mkdir(parents=True, exist_ok=True)` membuat folder beserta folder induk yang belum ada, seperti `mkdir -p` di Linux, dan tidak protes bila foldernya sudah ada. Karena itu script yang sama aman dijalankan dua kali. `write_text` membuka file, menulis, lalu menutupnya sekaligus, dan dokumentasi menyebut file yang sudah ada akan ditimpa. `read_text` membaca seluruh isi dengan cara yang sama. Keduanya menerima `encoding` seperti `open`, sehingga aturan dari sub-bab 3.1 tetap berlaku.',
      ),
      p(
        '`is_dir`, `is_file`, dan `exists` memeriksa keadaan di disk tanpa membuka file. Untuk file kecil, `read_text` dan `write_text` lebih ringkas daripada `with open`. Untuk file besar yang dibaca baris demi baris, `with open` atau method `open` milik `Path` tetap lebih tepat.',
      ),

      h2('3. Mencari file dengan iterdir dan glob'),
      p(
        'Script pertama berikut mengisi folder `data` dengan catatan tiga hari, masing-masing berisi `setoran.txt` dan `catatan.md`. Script kedua mencari isinya.',
      ),
      code(
        'python',
        `
        from pathlib import Path

        SETORAN = {
            "2026-11-19": "pagi 1100000\\nsiang 870000\\n",
            "2026-11-20": "pagi 1310000\\nsiang 920000\\nmalam 1050000\\n",
            "2026-11-21": "pagi 1250000\\nsiang 980000\\n",
        }
        for hari, isi in SETORAN.items():
            folder = Path("data") / hari
            folder.mkdir(parents=True, exist_ok=True)
            (folder / "setoran.txt").write_text(isi, encoding="utf-8")
            (folder / "catatan.md").write_text(f"# Catatan {hari}\\n", encoding="utf-8")
        `,
        { filename: 'isi_data.py' },
      ),
      code(
        'python',
        `
        from pathlib import Path

        data = Path("data")
        for folder in sorted(data.iterdir()):
            print(folder.name, folder.is_dir())
        print(sorted(data.glob("*/setoran.txt")))
        print(sorted(p.name for p in data.glob("2026-11-21/*")))
        print(len(list(data.rglob("*.md"))), "file catatan")
        `,
        { filename: 'cari.py' },
      ),
      code(
        'text',
        `
        $ python isi_data.py
        $ python cari.py
        2026-11-19 True
        2026-11-20 True
        2026-11-21 True
        [PosixPath('data/2026-11-19/setoran.txt'), PosixPath('data/2026-11-20/setoran.txt'), PosixPath('data/2026-11-21/setoran.txt')]
        ['catatan.md', 'setoran.txt']
        3 file catatan
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`iterdir` menghasilkan isi satu folder, dan `glob` mencari path yang cocok dengan pola. `*/setoran.txt` berarti file bernama `setoran.txt` di setiap subfolder `data`, dan `2026-11-21/*` berarti semua isi satu folder. `rglob("*.md")` mencari di semua tingkat folder, sama dengan `glob` berpola `**/*.md`. Semua hasilnya dibungkus `sorted`, karena dokumentasi resmi menyebut urutan hasil `iterdir` dan `glob` tidak ditentukan. Di laptopmu urutannya bisa berbeda, dan program yang mengandalkan urutan itu bisa diam-diam salah.',
      ),

      h2('4. Path yang dihitung dari folder script'),
      code(
        'python',
        `
        from pathlib import Path

        FOLDER_SCRIPT = Path(__file__).parent
        print("Folder kerja :", Path.cwd())
        print("Folder script:", FOLDER_SCRIPT)
        file_setoran = FOLDER_SCRIPT / "data" / "2026-11-21" / "setoran.txt"
        print(file_setoran.read_text(encoding="utf-8").splitlines()[0])
        `,
        { filename: 'lokasi.py' },
      ),
      code(
        'text',
        `
        $ python lokasi.py
        Folder kerja : /home/dimas/belajar-python
        Folder script: /home/dimas/belajar-python
        pagi 1250000
        $ cd ..
        $ python belajar-python/lokasi.py
        Folder kerja : /home/dimas
        Folder script: /home/dimas/belajar-python
        pagi 1250000
        $ cd belajar-python
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Sub-bab 3.1 gagal di sini karena nama file relatif dicari di folder kerja. `Path.cwd()` memperlihatkan folder kerja, yang berubah menjadi `/home/dimas` saat script dijalankan dari folder di atasnya. `__file__` berisi path script itu sendiri, sehingga `Path(__file__).parent` selalu menunjuk folder `belajar-python`, dari mana pun script dijalankan. File data yang selalu berada di samping script cukup dirangkai dari folder itu, dan masalah sub-bab 3.1 selesai.',
      ),

      h2('5. copy dan move, baru di Python 3.14'),
      code(
        'python',
        `
        from pathlib import Path

        arsip = Path("arsip")
        arsip.mkdir(exist_ok=True)
        salinan = Path("data/2026-11-19/setoran.txt").copy(arsip / "setoran-2026-11-19.txt")
        print("Disalin ke", salinan)
        pindahan = Path("data/2026-11-20").move_into(arsip)
        print("Dipindah ke", pindahan)
        `,
        { filename: 'arsipkan.py' },
      ),
      code(
        'text',
        `
        $ python arsipkan.py
        Disalin ke arsip/setoran-2026-11-19.txt
        Dipindah ke arsip/2026-11-20
        $ ls arsip
        2026-11-20  setoran-2026-11-19.txt
        $ ls data
        2026-11-19  2026-11-21
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`copy` menyalin file ke path tujuan lalu mengembalikan path salinannya. `move_into` memindahkan folder `2026-11-20` beserta isinya ke dalam folder `arsip`, sehingga folder itu hilang dari `data`. Whatsnew Python 3.14 mencatat empat method baru ini, yaitu `copy`, `copy_into`, `move`, dan `move_into`, yang juga bekerja untuk folder beserta seluruh isinya.',
      ),
      p(
        'Python 3.11 tidak mengenal method ini dan menolak `Path.copy` dengan `AttributeError`, terbukti dengan menjalankannya. Di Python yang lebih lama, file disalin dan dipindahkan lewat modul `shutil` dari standard library, yaitu `shutil.copy` dan `shutil.move`. Bila programmu juga harus berjalan di Python lama, pakai `shutil`.',
      ),

      h2('Coba sendiri'),
      p('Tebak `stem`, `suffix`, dan `suffixes` dari nama file yang memuat dua titik.'),
      code(
        'text',
        `
        >>> from pathlib import Path
        >>> p = Path("laporan.harian.csv")
        >>> p.stem
        'laporan.harian'
        >>> p.suffix
        '.csv'
        >>> p.suffixes
        ['.harian', '.csv']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`suffix` hanya mengambil bagian sesudah titik terakhir, sehingga `stem` masih membawa `.harian`. `suffixes` memberi semua akhiran dalam list. Dokumentasi resmi memberi contoh serupa dengan `library.tar.gz`, yang `suffix`-nya `.gz`.',
      ),

      h2('Rangkuman'),
      ul(
        'Rangkai path dengan `Path("data") / "2026-11-21"`, bukan dengan menggabungkan string, supaya pemisah foldernya benar di setiap sistem operasi.',
        '`name`, `stem`, `suffix`, dan `parent` membaca bagian-bagian path tanpa perlu memotong string sendiri.',
        '`mkdir(parents=True, exist_ok=True)` membuat folder dengan aman, dan `read_text` serta `write_text` membaca dan menulis file kecil sekaligus.',
        'Hasil `iterdir`, `glob`, dan `rglob` tidak berurutan, jadi selalu bungkus dengan `sorted`.',
        '`Path(__file__).parent` adalah folder script, dan `copy` serta `move` baru ada sejak Python 3.14.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Akhir minggu, Bu Rina minta total setoran setiap hari, baik yang masih di `data` maupun yang sudah diarsipkan. Dimas mencari semua `setoran.txt` di bawah folder script dengan `rglob`.',
      ),
      code(
        'python',
        `
        from pathlib import Path

        FOLDER = Path(__file__).parent


        def total_setoran(file_setoran):
            """Jumlah semua setoran di satu file."""
            total = 0
            for baris in file_setoran.read_text(encoding="utf-8").splitlines():
                shift, angka = baris.split()
                total += int(angka)
            return total


        for file_setoran in sorted(FOLDER.rglob("setoran.txt")):
            print(file_setoran.relative_to(FOLDER), total_setoran(file_setoran))
        `,
        { filename: 'rekap.py' },
      ),
      code(
        'text',
        `
        $ python rekap.py
        arsip/2026-11-20/setoran.txt 3280000
        data/2026-11-19/setoran.txt 1970000
        data/2026-11-21/setoran.txt 2230000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`relative_to(FOLDER)` membuang bagian depan path supaya keluarannya ringkas. Semua file ditemukan dan totalnya benar, tetapi urutannya bukan urutan tanggal. `sorted` mengurutkan path huruf demi huruf, sehingga file di folder `arsip` muncul lebih dulu daripada yang di `data`. Yang ingin diurutkan Bu Rina adalah tanggalnya, yaitu nama folder induk setiap file.',
      ),
      code(
        'python',
        `
        from pathlib import Path

        FOLDER = Path(__file__).parent


        def total_setoran(file_setoran):
            """Jumlah semua setoran di satu file."""
            total = 0
            for baris in file_setoran.read_text(encoding="utf-8").splitlines():
                shift, angka = baris.split()
                total += int(angka)
            return total


        semua = FOLDER.rglob("setoran.txt")
        for file_setoran in sorted(semua, key=lambda p: p.parent.name):
            print(file_setoran.parent.name, total_setoran(file_setoran))
        `,
        { filename: 'rekap.py' },
      ),
      code(
        'text',
        `
        $ python rekap.py
        2026-11-19 1970000
        2026-11-20 3280000
        2026-11-21 2230000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Argumen `key` dari sub-bab 5.4 Python Dasar menentukan nilai yang dipakai untuk mengurutkan, di sini `p.parent.name`. Nama folder ditulis dengan urutan tahun, bulan, lalu tanggal, sehingga urutan hurufnya sama dengan urutan waktunya. Format penulisan tanggal ini punya nama, ISO 8601, dan sub-bab 3.5 membahasnya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        >>> from pathlib import Path
        >>> "data" / "2026-11-21"
        Traceback (most recent call last):
          File "<python-input-1>", line 1, in <module>
            "data" / "2026-11-21"
            ~~~~~~~^~~~~~~~~~~~~~
        TypeError: unsupported operand type(s) for /: 'str' and 'str'
        >>> Path("laporan/2026/11").mkdir()
        Traceback (most recent call last):
          File "<python-input-2>", line 1, in <module>
            Path("laporan/2026/11").mkdir()
            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^
          File "/usr/local/lib/python3.14/pathlib/__init__.py", line 1011, in mkdir
            os.mkdir(self, mode)
            ~~~~~~~~^^^^^^^^^^^^
        FileNotFoundError: [Errno 2] No such file or directory: 'laporan/2026/11'
        >>> Path("data").mkdir()
        Traceback (most recent call last):
          File "<python-input-3>", line 1, in <module>
            Path("data").mkdir()
            ~~~~~~~~~~~~~~~~~~^^
          File "/usr/local/lib/python3.14/pathlib/__init__.py", line 1011, in mkdir
            os.mkdir(self, mode)
            ~~~~~~~~^^^^^^^^^^^^
        FileExistsError: [Errno 17] File exists: 'data'
        >>> Path("data").read_text(encoding="utf-8")
        Traceback (most recent call last):
          File "<python-input-4>", line 1, in <module>
            Path("data").read_text(encoding="utf-8")
            ~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/pathlib/__init__.py", line 787, in read_text
            with self.open(mode='r', encoding=encoding, errors=errors, newline=newline) as f:
                 ~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/pathlib/__init__.py", line 771, in open
            return io.open(self, mode, buffering, encoding, errors, newline)
                   ~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        IsADirectoryError: [Errno 21] Is a directory: 'data'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Empat kesalahan ini paling sering muncul saat mulai memakai `pathlib`. Pertama, operator `/` hanya bekerja bila salah satu sisinya `Path`. Dua string biasa tidak bisa dibagi, sehingga yang muncul `TypeError`. Mulailah rangkaian dengan `Path(...)`.',
      ),
      p(
        'Kedua, `mkdir()` tanpa `parents=True` gagal bila folder induknya belum ada, dan dokumentasi menyebut `FileNotFoundError` untuk keadaan ini. Ketiga, `mkdir()` tanpa `exist_ok=True` gagal dengan `FileExistsError` bila folder sudah ada. Pasangan baris `File` di tengah traceback menunjuk kode `pathlib` di dalam Python sendiri, dan path-nya berbeda di laptopmu.',
      ),
      p(
        'Keempat, `read_text` pada folder gagal dengan `IsADirectoryError`, karena folder tidak punya isi teks. Kesalahan ini biasanya berasal dari pola `glob` yang terlalu luas sehingga ikut menangkap folder. Saring dengan `is_file()` sebelum membaca.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: unsupported operand type(s) for /: 'str' and 'str'`",
            'Dua string dirangkai dengan `/`',
            'Mulai rangkaian dengan `Path(...)`',
          ],
          [
            "`FileNotFoundError: [Errno 2] No such file or directory: 'laporan/2026/11'`",
            'Folder induk belum ada',
            'Tambahkan `parents=True`',
          ],
          [
            "`FileExistsError: [Errno 17] File exists: 'data'`",
            'Folder sudah ada',
            'Tambahkan `exist_ok=True`',
          ],
          [
            "`IsADirectoryError: [Errno 21] Is a directory: 'data'`",
            'Folder dibaca seperti file',
            'Saring dengan `is_file()` sebelum membaca',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Merangkai path dengan `+` dan teks garis miring',
            'Hasilnya terlihat benar di Linux',
            'Mudah menghasilkan garis miring ganda atau hilang, dan tidak mengikuti pemisah Windows',
          ],
          [
            'Mengandalkan urutan hasil `iterdir` atau `glob`',
            'Di laptop sendiri urutannya selalu sama',
            'Dokumentasi menyebut urutannya tidak ditentukan',
          ],
          [
            'Membuka file data dengan nama relatif',
            'Berhasil saat dijalankan dari folder project',
            'Gagal saat dijalankan dari folder lain, seperti di sub-bab 3.1',
          ],
          [
            'Memakai `Path.copy` di program untuk Python lama',
            'Method-nya ada di dokumentasi terbaru',
            'Baru ada sejak 3.14, dan Python lama menolaknya dengan `AttributeError`',
          ],
        ],
      ),
      p(
        'Baris ketiga sering baru ketahuan saat program dijalankan otomatis oleh sistem lain, misalnya scheduler yang membuat laporan setiap malam. Program seperti itu belum tentu dijalankan dari folder project. Path yang dirangkai dari `Path(__file__).parent` tidak terpengaruh oleh folder kerja.',
      ),
      callout(
        'tip',
        'Tulis tanggal di nama file sebagai tahun, bulan, tanggal',
        'Nama seperti `2026-11-21` terurut dengan benar sebagai teks, seperti terbukti di studi kasus. Nama seperti `21-11-2026` tidak, karena semua tanggal 21 dari bulan mana pun akan berkumpul berdekatan, dan tanggal di bulan Desember bisa muncul sebelum November.',
      ),

      references(
        {
          label: 'pathlib: Basic use',
          href: 'https://docs.python.org/3.14/library/pathlib.html#basic-use',
          source: 'Python',
          note: 'Saran memakai `Path` bila belum yakin class mana yang dibutuhkan',
        },
        {
          label: 'pathlib: Operators',
          href: 'https://docs.python.org/3.14/library/pathlib.html#operators',
          source: 'Python',
        },
        {
          label: 'PurePath.suffix',
          href: 'https://docs.python.org/3.14/library/pathlib.html#pathlib.PurePath.suffix',
          source: 'Python',
          note: '`name`, `stem`, `suffix`, dan `suffixes`',
        },
        {
          label: 'Path.mkdir',
          href: 'https://docs.python.org/3.14/library/pathlib.html#pathlib.Path.mkdir',
          source: 'Python',
        },
        {
          label: 'Path.glob',
          href: 'https://docs.python.org/3.14/library/pathlib.html#pathlib.Path.glob',
          source: 'Python',
          note: 'Hasil tanpa urutan tertentu',
        },
        {
          label: 'Path.copy',
          href: 'https://docs.python.org/3.14/library/pathlib.html#pathlib.Path.copy',
          source: 'Python',
        },
        {
          label: "What's New In Python 3.14: pathlib",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html#pathlib',
          source: 'Python',
        },
        {
          label: 'module.__file__',
          href: 'https://docs.python.org/3.14/reference/datamodel.html#module.__file__',
          source: 'Python',
        },
        {
          label: 'shutil.copy',
          href: 'https://docs.python.org/3.14/library/shutil.html#shutil.copy',
          source: 'Python',
          note: 'Cara menyalin file di Python sebelum 3.14',
        },
      ),
    ],
  ),
  written(
    'csv',
    'File CSV dengan Modul csv',
    14,
    'Membaca CSV dengan csv.reader alih-alih memecah koma sendiri, header dan konversi angka, DictReader untuk kolom bernama, menulis dengan writer dan DictWriter, alasan newline kosong, pemisah titik koma, dan file berawalan BOM.',
    [
      p(
        'Mesin kasir baru Kopi Pagi bisa mengekspor transaksi harian sebagai file CSV, dan Bu Rina biasa membukanya di spreadsheet. Dimas ingin menghitung penjualan per menu langsung dengan Python. Percobaan pertamanya memecah setiap baris di tanda koma, dan hasilnya kacau tepat di menu baru yang namanya memuat koma, Roti bakar, keju.',
      ),
      p(
        'Sub-bab 3.1 membaca file teks baris demi baris. CSV memang file teks, tetapi punya aturan sendiri untuk tanda kutip, koma di dalam nilai, dan akhir baris. Dokumentasi resmi menyebut format ini dipakai bertahun-tahun sebelum ada upaya membakukannya di RFC 4180, sehingga file dari program yang berbeda sering sedikit berbeda pula. Modul `csv` dari standard library menangani perbedaan itu. Sub-bab ini membahas cara membaca, menulis, dan mengatasi masalah yang paling sering ditemui.',
      ),

      terms(
        {
          term: 'CSV (comma-separated values)',
          meaning:
            'Format tabel dalam file teks, satu baris untuk setiap record dan koma di antara kolomnya. Dokumentasi resmi menyebutnya format impor dan ekspor yang paling umum untuk spreadsheet dan database.',
        },
        {
          term: 'header',
          meaning:
            'Baris pertama CSV yang berisi nama-nama kolom, seperti `id,kode,menu,jumlah,harga`.',
        },
        {
          term: 'delimiter',
          meaning:
            'Karakter pemisah kolom. Bawaannya koma, tetapi ada file yang memakai titik koma atau tab.',
        },
        {
          term: 'quoting',
          meaning:
            'Aturan membungkus nilai dengan tanda kutip ganda bila nilai itu memuat delimiter, kutip, atau baris baru, seperti `"Roti bakar, keju"`.',
        },
        {
          term: '`csv.reader` dan `csv.DictReader`',
          meaning:
            '`reader` menghasilkan setiap baris sebagai list string. `DictReader` menghasilkan dict dengan nama kolom dari header sebagai kunci.',
        },
        {
          term: 'BOM',
          meaning:
            'Tiga byte penanda di awal file yang ditambahkan sebagian program saat menyimpan UTF-8. Python menyebut encoding dengan penanda ini `utf-8-sig`.',
        },
      ),

      h2('1. Kenapa tidak memecah koma sendiri'),
      code(
        'text',
        `
        id,kode,menu,jumlah,harga
        T001,KP-01,Kopi susu,2,18000
        T002,MK-05,"Roti bakar, keju",1,15000
        T003,KP-03,Latte,1,22000
        T004,KP-01,Kopi susu,1,18000
        T005,MK-05,"Roti bakar, keju",2,15000
        `,
        { filename: 'transaksi.csv' },
      ),
      code(
        'python',
        `
        with open("transaksi.csv", encoding="utf-8") as f:
            for baris in f:
                print(baris.strip().split(","))
        `,
        { filename: 'baca_split.py' },
      ),
      code(
        'text',
        `
        $ python baca_split.py
        ['id', 'kode', 'menu', 'jumlah', 'harga']
        ['T001', 'KP-01', 'Kopi susu', '2', '18000']
        ['T002', 'MK-05', '"Roti bakar', ' keju"', '1', '15000']
        ['T003', 'KP-03', 'Latte', '1', '22000']
        ['T004', 'KP-01', 'Kopi susu', '1', '18000']
        ['T005', 'MK-05', '"Roti bakar', ' keju"', '2', '15000']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris T002 dan T005 terpecah menjadi enam bagian, bukan lima. Nama menu ditulis dengan kutip karena memuat koma, dan `split(",")` tidak mengenal aturan kutip itu, sehingga tanda kutipnya bahkan ikut masuk ke hasil. Pada program yang lebih panjang, kesalahan ini tidak menghentikan apa pun. Kolom jumlah tergeser ke posisi harga, dan angkanya diam-diam salah.',
      ),
      code(
        'python',
        `
        import csv

        with open("transaksi.csv", newline="", encoding="utf-8") as f:
            for baris in csv.reader(f):
                print(baris)
        `,
        { filename: 'baca_csv.py' },
      ),
      code(
        'text',
        `
        $ python baca_csv.py
        ['id', 'kode', 'menu', 'jumlah', 'harga']
        ['T001', 'KP-01', 'Kopi susu', '2', '18000']
        ['T002', 'MK-05', 'Roti bakar, keju', '1', '15000']
        ['T003', 'KP-03', 'Latte', '1', '22000']
        ['T004', 'KP-01', 'Kopi susu', '1', '18000']
        ['T005', 'MK-05', 'Roti bakar, keju', '2', '15000']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`csv.reader` membaca file yang sama dengan benar. Nilai berkutip menjadi satu kolom, dan kutipnya dibuang. Perhatikan `newline=""` di `open`. Dokumentasi `csv` meminta file CSV selalu dibuka dengan argumen ini, karena tanpanya baris baru di dalam nilai berkutip tidak terbaca dengan benar, dan modul `csv` sendiri yang mengurus akhir baris. Bagian 4 memperlihatkan alasannya dari sisi menulis.',
      ),

      h2('2. Header dan konversi angka'),
      code(
        'python',
        `
        import csv

        total = 0
        with open("transaksi.csv", newline="", encoding="utf-8") as f:
            pembaca = csv.reader(f)
            header = next(pembaca)
            print("Kolom:", header)
            for id_transaksi, kode, menu, jumlah, harga in pembaca:
                total += int(jumlah) * int(harga)
        print("Total penjualan:", total)
        `,
        { filename: 'total.py' },
      ),
      code(
        'text',
        `
        $ python total.py
        Kolom: ['id', 'kode', 'menu', 'jumlah', 'harga']
        Total penjualan: 121000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`next(pembaca)` mengambil satu baris berikutnya, di sini header, sehingga perulangan sesudahnya hanya menerima data. Dokumentasi menyebut setiap baris dari `reader` berupa list string, tanpa konversi tipe otomatis. Karena itu jumlah dan harga diubah dengan `int()` sebelum dikalikan. Unpacking lima nama di baris `for`, pola dari sub-bab 4.2 Python Dasar, membuat setiap kolom punya nama yang jelas.',
      ),

      h2('3. DictReader, kolom bernama'),
      code(
        'python',
        `
        import csv

        penjualan = {}
        with open("transaksi.csv", newline="", encoding="utf-8") as f:
            for baris in csv.DictReader(f):
                subtotal = int(baris["jumlah"]) * int(baris["harga"])
                penjualan[baris["menu"]] = penjualan.get(baris["menu"], 0) + subtotal
        print(baris)
        for menu, nilai in sorted(penjualan.items(), key=lambda item: item[1], reverse=True):
            print(f"{menu:<18}{nilai:>8}")
        `,
        { filename: 'per_menu.py' },
      ),
      code(
        'text',
        `
        $ python per_menu.py
        {'id': 'T005', 'kode': 'MK-05', 'menu': 'Roti bakar, keju', 'jumlah': '2', 'harga': '15000'}
        Kopi susu            54000
        Roti bakar, keju     45000
        Latte                22000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`DictReader` memakai baris pertama sebagai nama kolom, lalu menghasilkan setiap baris berikutnya sebagai dict. `baris["jumlah"]` lebih jelas daripada `baris[3]`, dan tetap benar walaupun urutan kolom di file berubah. Baris pertama keluaran adalah dict terakhir yang dibaca, sama seperti contoh di dokumentasi resmi, dan nilainya tetap string. Penjumlahan per menu memakai pola `get` dengan nilai awal 0 dari sub-bab 4.3 Python Dasar.',
      ),

      h2('4. Menulis CSV'),
      code(
        'python',
        `
        import csv

        rekap = [("Kopi susu", 54000), ("Roti bakar, keju", 45000), ("Latte", 22000)]
        with open("rekap.csv", "w", newline="", encoding="utf-8") as f:
            penulis = csv.writer(f)
            penulis.writerow(["menu", "penjualan"])
            penulis.writerows(rekap)
        `,
        { filename: 'tulis_rekap.py' },
      ),
      code(
        'text',
        `
        $ python tulis_rekap.py
        $ cat rekap.csv
        menu,penjualan
        Kopi susu,54000
        "Roti bakar, keju",45000
        Latte,22000
        $ cat -A rekap.csv
        menu,penjualan^M$
        Kopi susu,54000^M$
        "Roti bakar, keju",45000^M$
        Latte,22000^M$
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`writerow` menulis satu baris, dan `writerows` menulis banyak baris sekaligus dari list. Nama menu yang memuat koma otomatis dibungkus kutip, sehingga file ini terbaca benar oleh `csv.reader` maupun spreadsheet. Perintah `cat -A` menampilkan karakter tersembunyi, dan setiap baris berakhir dengan `^M$`. `^M` adalah karakter `\\r`, karena dokumentasi menyebut writer memakai `\\r\\n` sebagai akhir baris secara bawaan.',
      ),
      p(
        'Inilah alasan `newline=""` juga dipakai saat menulis. Dokumentasi `csv` menjelaskan bahwa tanpanya, di sistem yang memakai `\\r\\n` sebagai akhir baris seperti Windows, satu `\\r` tambahan ikut tertulis di setiap baris. Laptop Linux Dimas tidak akan memperlihatkan masalah ini, sehingga kebiasaan menulis `newline=""` di setiap file CSV adalah satu-satunya pengaman.',
      ),
      code(
        'python',
        `
        import csv

        with open("rekap_menu.csv", "w", newline="", encoding="utf-8") as f:
            penulis = csv.DictWriter(f, fieldnames=["kode", "menu", "terjual"])
            penulis.writeheader()
            penulis.writerow({"kode": "KP-01", "menu": "Kopi susu", "terjual": 3})
            penulis.writerow({"kode": "MK-05", "menu": "Roti bakar, keju", "terjual": 3})
        `,
        { filename: 'tulis_dict.py' },
      ),
      code(
        'text',
        `
        $ python tulis_dict.py
        $ cat rekap_menu.csv
        kode,menu,terjual
        KP-01,Kopi susu,3
        MK-05,"Roti bakar, keju",3
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`DictWriter` menulis dict, dengan `fieldnames` yang menentukan urutan kolom, dan `writeheader()` menulis baris nama kolom. Angka 3 ditulis tanpa diubah dulu, karena dokumentasi menyebut nilai yang bukan string diubah dengan `str()` sebelum ditulis. Dokumentasi juga menyebut `fieldnames` wajib untuk `DictWriter`, berbeda dengan `DictReader` yang bisa mengambilnya dari file.',
      ),

      h2('5. Pemisah titik koma'),
      p(
        'Bu Rina menyimpan daftar harga dari spreadsheet-nya, dan file yang dihasilkan memakai titik koma sebagai pemisah kolom.',
      ),
      code(
        'text',
        `
        kode;menu;harga
        KP-01;Kopi susu;18000
        KP-03;Latte;22000
        MK-05;Roti bakar, keju;15000
        `,
        { filename: 'harga.csv' },
      ),
      code(
        'python',
        `
        import csv

        with open("harga.csv", newline="", encoding="utf-8") as f:
            for baris in csv.reader(f):
                print(baris)
        `,
        { filename: 'baca_harga.py' },
      ),
      code(
        'text',
        `
        $ python baca_harga.py
        ['kode;menu;harga']
        ['KP-01;Kopi susu;18000']
        ['KP-03;Latte;22000']
        ['MK-05;Roti bakar', ' keju;15000']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dengan koma sebagai pemisah bawaan, setiap baris terbaca sebagai satu kolom panjang, dan baris roti bakar malah terpecah di koma yang seharusnya bagian dari nama. Tidak ada exception, hanya data yang salah bentuk.',
      ),
      code(
        'python',
        `
        import csv

        with open("harga.csv", newline="", encoding="utf-8") as f:
            for baris in csv.reader(f, delimiter=";"):
                print(baris)
        `,
        { filename: 'baca_harga.py' },
      ),
      code(
        'text',
        `
        $ python baca_harga.py
        ['kode', 'menu', 'harga']
        ['KP-01', 'Kopi susu', '18000']
        ['KP-03', 'Latte', '22000']
        ['MK-05', 'Roti bakar, keju', '15000']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`delimiter=";"` memberi tahu `reader` karakter pemisah yang dipakai file ini, dan koma di nama menu kini aman tanpa perlu kutip. `writer`, `DictReader`, dan `DictWriter` menerima argumen yang sama. Sebelum menulis program pembaca CSV, tampilkan dulu beberapa baris pertama file-nya dengan `cat` untuk melihat pemisahnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Satu nilai CSV bisa memuat tanda kutip. Tebak hasil pembacaan baris berikut. Dokumentasi menyebut `reader` juga menerima list string, tidak hanya file, sehingga contoh ini tidak butuh file sama sekali.',
      ),
      code(
        'python',
        `
        import csv

        baris = ['T006,MK-07,"Es kopi ""Spesial"" 1 liter",1,35000']
        print(next(csv.reader(baris)))
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        ['T006', 'MK-07', 'Es kopi "Spesial" 1 liter', '1', '35000']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Di dalam nilai berkutip, dua kutip ganda berturut-turut berarti satu karakter kutip, sehingga `""Spesial""` menjadi `"Spesial"`. Aturan seperti inilah yang membuat memecah koma dengan tangan hampir selalu salah begitu bertemu data sungguhan.',
      ),

      h2('Rangkuman'),
      ul(
        'Baca CSV dengan modul `csv`, bukan `split(",")`, karena nilai berkutip boleh memuat koma.',
        'Buka file CSV dengan `newline=""` dan `encoding="utf-8"`, baik untuk membaca maupun menulis.',
        'Semua nilai dari `reader` dan `DictReader` berupa string, jadi ubah angka dengan `int()` sendiri.',
        '`DictReader` dan `DictWriter` memakai nama kolom, sehingga kode tetap benar bila urutan kolom berubah.',
        'File dengan pemisah lain dibaca lewat `delimiter`, dan file berawalan BOM dengan `encoding="utf-8-sig"`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Ekspor mesin kasir hari ini memuat dua baris rusak, satu dengan jumlah kosong dan satu dengan jumlah yang diketik sebagai kata. Dimas tidak mau satu baris rusak menggagalkan seluruh rekap, tetapi juga tidak mau baris itu hilang tanpa jejak.',
      ),
      code(
        'text',
        `
        id,kode,menu,jumlah,harga
        T001,KP-01,Kopi susu,2,18000
        T002,MK-05,"Roti bakar, keju",1,15000
        T003,KP-03,Latte,,22000
        T004,KP-01,Kopi susu,dua,18000
        T005,MK-05,"Roti bakar, keju",2,15000
        `,
        { filename: 'transaksi_kasir.csv' },
      ),
      code(
        'python',
        `
        import csv
        import logging

        logging.basicConfig(format="%(levelname)s %(message)s")
        logger = logging.getLogger(__name__)

        terjual = {}
        with open("transaksi_kasir.csv", newline="", encoding="utf-8") as f:
            pembaca = csv.DictReader(f)
            for baris in pembaca:
                try:
                    jumlah = int(baris["jumlah"])
                except ValueError:
                    logger.warning("Baris %s dilewati, jumlah %r", pembaca.line_num, baris["jumlah"])
                    continue
                kunci = (baris["kode"], baris["menu"])
                terjual[kunci] = terjual.get(kunci, 0) + jumlah

        with open("rekap_harian.csv", "w", newline="", encoding="utf-8") as f:
            penulis = csv.DictWriter(f, fieldnames=["kode", "menu", "terjual"])
            penulis.writeheader()
            for (kode, menu), jumlah in sorted(terjual.items()):
                penulis.writerow({"kode": kode, "menu": menu, "terjual": jumlah})
        print("Rekap ditulis untuk", len(terjual), "menu")
        `,
        { filename: 'rekap_harian.py' },
      ),
      code(
        'text',
        `
        $ python rekap_harian.py
        WARNING Baris 4 dilewati, jumlah ''
        WARNING Baris 5 dilewati, jumlah 'dua'
        Rekap ditulis untuk 2 menu
        $ cat rekap_harian.csv
        kode,menu,terjual
        KP-01,Kopi susu,2
        MK-05,"Roti bakar, keju",3
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap baris yang jumlahnya tidak bisa diubah menjadi angka dilewati dengan `continue`, dan `logger.warning` dari sub-bab 2.5 mencatat nomor barisnya. `line_num` milik pembaca adalah jumlah baris yang sudah dibaca dari file, termasuk header, sehingga angkanya cocok dengan nomor baris saat file dibuka di editor teks. Dokumentasi mengingatkan bahwa angka ini bisa berbeda dari jumlah record bila ada nilai berkutip yang memuat baris baru.',
      ),
      p(
        'Rekap ditulis ke `rekap_harian.csv` dengan `DictWriter`, diurutkan berdasarkan kode menu. Dua baris rusak tercatat di peringatan, sehingga Bu Rina bisa membetulkannya di mesin kasir, sementara rekap untuk baris yang sah tetap jadi. Latte tidak muncul di rekap karena satu-satunya transaksi Latte adalah baris yang rusak.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        import csv

        with open("ekspor.csv", "w", newline="", encoding="utf-8-sig") as f:
            f.write("id,jumlah\\r\\nT001,2\\r\\n")

        with open("ekspor.csv", newline="", encoding="utf-8") as f:
            baris = next(csv.DictReader(f))
        print(baris)
        print(baris["id"])
        `,
        { filename: 'ekspor.py' },
      ),
      code(
        'text',
        `
        $ python ekspor.py
        {'\\ufeffid': 'T001', 'jumlah': '2'}
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/ekspor.py", line 9, in <module>
            print(baris["id"])
                  ~~~~~^^^^^^
        KeyError: 'id'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File `ekspor.csv` sengaja ditulis dengan encoding `utf-8-sig`, seperti file dari program yang menambahkan BOM. Dibaca sebagai UTF-8 biasa, tiga byte BOM menjadi karakter `\\ufeff` yang menempel di depan nama kolom pertama, sehingga kuncinya bukan `"id"` dan `KeyError` muncul. Dokumentasi `codecs` menyebut varian UTF-8 dengan BOM ini dibuat Microsoft untuk Notepad, dan menyarankan BOM dihindari di UTF-8.',
      ),
      code(
        'python',
        `
        import csv

        with open("ekspor.csv", newline="", encoding="utf-8-sig") as f:
            baris = next(csv.DictReader(f))
        print(baris)
        print(baris["id"])
        `,
        { filename: 'ekspor_benar.py' },
      ),
      code(
        'text',
        `
        $ python ekspor_benar.py
        {'id': 'T001', 'jumlah': '2'}
        T001
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`encoding="utf-8-sig"` membuang BOM di awal file, dan dokumentasi `codecs` menyebut BOM itu bersifat opsional saat membaca. File tanpa BOM juga terbaca normal dengan encoding ini, sehingga ia pilihan aman untuk CSV kiriman orang lain yang asal programnya tidak jelas.',
      ),
      code(
        'python',
        `
        import csv

        with open("rekap_menu.csv", "w", newline="", encoding="utf-8") as f:
            penulis = csv.DictWriter(f, fieldnames=["kode", "menu", "terjual"])
            penulis.writeheader()
            penulis.writerow({"kode": "KP-01", "menu": "Kopi susu", "terjual": 3, "catatan": "laris"})
        `,
        { filename: 'kolom_lebih.py' },
      ),
      code(
        'text',
        `
        $ python kolom_lebih.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kolom_lebih.py", line 6, in <module>
            penulis.writerow({"kode": "KP-01", "menu": "Kopi susu", "terjual": 3, "catatan": "laris"})
            ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/csv.py", line 225, in writerow
            return self.writer.writerow(self._dict_to_list(rowdict))
                                        ~~~~~~~~~~~~~~~~~~^^^^^^^^^
          File "/usr/local/lib/python3.14/csv.py", line 220, in _dict_to_list
            raise ValueError("dict contains fields not in fieldnames: "
                             + ", ".join([repr(x) for x in wrong_fields]))
        ValueError: dict contains fields not in fieldnames: 'catatan'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`DictWriter` menolak dict yang memuat kunci di luar `fieldnames`. Dokumentasi menyebut perilaku bawaan ini, `extrasaction="raise"`, beserta pilihan `extrasaction="ignore"` untuk mengabaikan kunci tambahan. Pilih `ignore` hanya bila kolom tambahan memang tidak penting, karena datanya hilang tanpa pesan apa pun.',
      ),
      code(
        'python',
        `
        import csv

        with open("transaksi.csv", "rb") as f:
            for baris in csv.reader(f):
                print(baris)
        `,
        { filename: 'mode_biner.py' },
      ),
      code(
        'text',
        `
        $ python mode_biner.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/mode_biner.py", line 4, in <module>
            for baris in csv.reader(f):
                         ~~~~~~~~~~^^^
        _csv.Error: iterator should return strings, not bytes (the file should be opened in text mode)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi `csv` untuk Python 2.7 dulu meminta file CSV dibuka dengan flag `b`, dan kebiasaan itu masih terbawa di banyak contoh lama. Di Python 3, `reader` butuh string, dan pesannya menyebut sendiri perbaikannya, buka file dalam mode teks. `_csv.Error` adalah objek yang sama dengan `csv.Error`, sehingga bisa ditangkap dengan `except csv.Error`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`KeyError: 'id'` padahal header memuat id",
            'File berawalan BOM dibaca sebagai UTF-8 biasa',
            'Buka dengan `encoding="utf-8-sig"`',
          ],
          [
            "`ValueError: dict contains fields not in fieldnames: 'catatan'`",
            'Dict memuat kunci di luar `fieldnames`',
            'Tambahkan kolomnya ke `fieldnames`, atau pakai `extrasaction="ignore"` dengan sadar',
          ],
          [
            '`_csv.Error: iterator should return strings, not bytes`',
            'File dibuka dengan mode `"rb"`',
            'Buka dalam mode teks dengan `newline=""`',
          ],
          [
            'Semua kolom menyatu dalam satu nilai',
            'File memakai pemisah selain koma',
            'Lihat isi file dengan `cat`, lalu atur `delimiter`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memecah baris dengan `split(",")`',
            'Data contoh pertama tidak memuat koma di dalam nilai',
            'Nilai berkutip terpecah dan kolom tergeser diam-diam',
          ],
          [
            'Membuka CSV tanpa `newline=""`',
            'Di Linux hasilnya terlihat normal',
            'Di Windows setiap baris mendapat `\\r` tambahan, dan nilai berisi baris baru terbaca salah',
          ],
          [
            'Menganggap kolom angka sudah berupa int',
            'Di spreadsheet kolomnya terlihat seperti angka',
            'Semua nilai dari `csv` adalah string, dan `"2" * 3` menjadi `"222"`',
          ],
          [
            'Menulis CSV dengan f-string',
            'Formatnya terlihat sederhana',
            'Koma dan kutip di dalam nilai tidak dibungkus, sehingga file rusak bagi pembacanya',
          ],
        ],
      ),
      p(
        'Baris ketiga tabel bisa lolos tanpa error sama sekali. Mengalikan string dengan angka sah di Python, sehingga jumlah yang lupa diubah dengan `int()` menghasilkan teks berulang, bukan hasil kali. Ubah kolom angka sedini mungkin, tepat setelah barisnya dibaca.',
      ),
      callout(
        'tip',
        'Lihat dulu isi file-nya',
        'Sebelum menulis pembaca CSV untuk file kiriman orang lain, tampilkan beberapa baris pertamanya dengan `cat`, dan bila perlu dengan `cat -A`. Pemisah kolom, header, kutip, dan akhir baris langsung terlihat, sehingga kamu tahu argumen apa yang dibutuhkan `reader`.',
      ),

      references(
        {
          label: 'csv: CSV File Reading and Writing',
          href: 'https://docs.python.org/3.14/library/csv.html',
          source: 'Python',
          note: 'Sejarah format dan RFC 4180',
        },
        {
          label: 'csv.reader',
          href: 'https://docs.python.org/3.14/library/csv.html#csv.reader',
          source: 'Python',
          note: 'Hasil berupa list string tanpa konversi tipe, dan `newline=""`',
        },
        {
          label: 'csv.DictReader',
          href: 'https://docs.python.org/3.14/library/csv.html#csv.DictReader',
          source: 'Python',
        },
        {
          label: 'csv.DictWriter',
          href: 'https://docs.python.org/3.14/library/csv.html#csv.DictWriter',
          source: 'Python',
          note: '`fieldnames` wajib dan `extrasaction`',
        },
        {
          label: 'Dialect.lineterminator',
          href: 'https://docs.python.org/3.14/library/csv.html#csv.Dialect.lineterminator',
          source: 'Python',
        },
        {
          label: 'csvreader.line_num',
          href: 'https://docs.python.org/3.14/library/csv.html#csv.csvreader.line_num',
          source: 'Python',
        },
        {
          label: 'codecs: Encodings and Unicode',
          href: 'https://docs.python.org/3.14/library/codecs.html#encodings-and-unicode',
          source: 'Python',
          note: 'Asal `utf-8-sig` dan saran menghindari BOM',
        },
      ),
    ],
  ),
  written(
    'json',
    'JSON untuk Data Bertingkat',
    15,
    'Mengubah data Python menjadi JSON dan sebaliknya dengan dumps dan loads, menyimpan ke file dengan dump, load, indent, dan ensure_ascii, membaca data bertingkat dari aplikasi pesan antar, menangkap JSONDecodeError, perintah python -m json yang baru di 3.14, dan tipe yang tidak bisa menjadi JSON.',
    [
      p(
        'Kopi Pagi mulai menerima pesanan dari aplikasi pesan antar. Aplikasinya dibuat tim lain dengan bahasa pemrograman lain, dan setiap pesanan dikirim sebagai file JSON berisi daftar pelanggan beserta item pesanannya. Di saat yang sama, Bu Rina ingin sisa stok tersimpan dari shift ke shift, bukan dihitung ulang dari nol setiap pagi.',
      ),
      p(
        'Teks biasa dan CSV cocok untuk data yang datar, satu baris satu record. Pesanan yang memuat daftar item di dalamnya butuh format yang bisa bertingkat. Tutorial resmi menyebut JSON format pertukaran data yang populer, dan sub-bab 4.5 Python Dasar sudah menjanjikan bahwa list berisi dict akan kamu temui saat membaca JSON. Sub-bab ini membahas modul `json`, dari mengubah data Python menjadi teks, menyimpan dan membaca file, sampai kesalahan yang muncul saat teksnya tidak sah.',
      ),

      terms(
        {
          term: 'JSON (JavaScript Object Notation)',
          meaning:
            'Format teks untuk data terstruktur yang dipakai banyak aplikasi untuk bertukar data, apa pun bahasa pemrogramannya. Bentuknya mirip dict dan list Python.',
        },
        {
          term: 'serialize dan deserialize',
          meaning:
            'Istilah tutorial resmi untuk mengubah data Python menjadi teks JSON, dan sebaliknya membangun ulang data dari teks itu.',
        },
        {
          term: 'object dan array',
          meaning:
            'Dua wadah di JSON. Object ditulis dengan kurung kurawal dan menjadi dict di Python, sedangkan array ditulis dengan kurung siku dan menjadi list.',
        },
        {
          term: '`dumps` dan `loads`',
          meaning:
            'Fungsi yang mengubah data menjadi string JSON dan sebaliknya. Huruf s di akhir namanya untuk string.',
        },
        {
          term: '`dump` dan `load`',
          meaning: 'Pasangan yang langsung menulis ke file object dan membaca dari file object.',
        },
        {
          term: '`JSONDecodeError`',
          meaning:
            'Exception saat teks bukan JSON yang sah, turunan `ValueError`. Atribut `lineno` dan `colno` menunjuk baris dan kolom tempat kesalahannya.',
        },
      ),

      h2('1. dumps dan loads'),
      code(
        'text',
        `
        >>> import json
        >>> menu = {"kode": "KP-01", "nama": "Kopi susu", "harga": 18000, "tersedia": True, "catatan": None}
        >>> teks = json.dumps(menu)
        >>> teks
        '{"kode": "KP-01", "nama": "Kopi susu", "harga": 18000, "tersedia": true, "catatan": null}'
        >>> type(teks)
        <class 'str'>
        >>> json.loads(teks) == menu
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`json.dumps` mengubah dict menjadi string berisi teks JSON. Perhatikan tiga perbedaan dengan cara Python menulis dict. Semua string memakai kutip ganda, `True` menjadi `true`, dan `None` menjadi `null`, karena JSON punya ejaannya sendiri. `json.loads` membangun ulang dict dari teks itu, dan hasilnya sama persis dengan aslinya.',
      ),
      table(
        ['Python', 'JSON'],
        [
          ['`dict`', 'object'],
          ['`list` dan `tuple`', 'array'],
          ['`str`', 'string'],
          ['`int` dan `float`', 'number'],
          ['`True` dan `False`', '`true` dan `false`'],
          ['`None`', '`null`'],
        ],
      ),
      p(
        'Tabel ini dari dokumentasi modul `json`. Tuple ikut menjadi array, dan saat dibaca kembali menjadi list, sehingga tidak semua data kembali dalam bentuk aslinya. Bagian Coba sendiri memperlihatkan contohnya.',
      ),

      h2('2. Menyimpan dan membaca file JSON'),
      code(
        'python',
        `
        import json

        MENU = [
            {"kode": "KP-01", "nama": "Kopi susu", "harga": 18000},
            {"kode": "KP-04", "nama": "Café latte", "harga": 24000},
            {"kode": "MK-05", "nama": "Roti bakar, keju", "harga": 15000},
        ]
        with open("menu.json", "w", encoding="utf-8") as f:
            json.dump(MENU, f)
        `,
        { filename: 'simpan_menu.py' },
      ),
      code(
        'text',
        `
        $ python simpan_menu.py
        $ cat menu.json
        [{"kode": "KP-01", "nama": "Kopi susu", "harga": 18000}, {"kode": "KP-04", "nama": "Caf\\u00e9 latte", "harga": 24000}, {"kode": "MK-05", "nama": "Roti bakar, keju", "harga": 15000}]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`json.dump` menulis teks JSON langsung ke file object. Hasilnya satu baris panjang, dan huruf é ditulis sebagai `\\u00e9`. Dokumentasi menjelaskan bahwa `ensure_ascii` bernilai True secara bawaan, sehingga setiap karakter di luar ASCII ditulis sebagai kode escape. Teksnya tetap JSON yang sah, hanya sulit dibaca manusia.',
      ),
      code(
        'python',
        `
        import json

        MENU = [
            {"kode": "KP-01", "nama": "Kopi susu", "harga": 18000},
            {"kode": "KP-04", "nama": "Café latte", "harga": 24000},
            {"kode": "MK-05", "nama": "Roti bakar, keju", "harga": 15000},
        ]
        with open("menu.json", "w", encoding="utf-8") as f:
            json.dump(MENU, f, indent=2, ensure_ascii=False)
        `,
        { filename: 'simpan_menu.py' },
      ),
      code(
        'text',
        `
        $ python simpan_menu.py
        $ cat menu.json
        [
          {
            "kode": "KP-01",
            "nama": "Kopi susu",
            "harga": 18000
          },
          {
            "kode": "KP-04",
            "nama": "Café latte",
            "harga": 24000
          },
          {
            "kode": "MK-05",
            "nama": "Roti bakar, keju",
            "harga": 15000
          }
        ]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`indent=2` menulis setiap item di barisnya sendiri dengan dua spasi per tingkat, dan `ensure_ascii=False` membiarkan é apa adanya. File seperti ini nyaman dibuka dan diperiksa Bu Rina. Tutorial resmi menyebut file JSON harus memakai encoding UTF-8, jadi `encoding="utf-8"` di `open` wajib, terlebih bila `ensure_ascii` dimatikan.',
      ),
      code(
        'python',
        `
        import json

        with open("menu.json", encoding="utf-8") as f:
            menu = json.load(f)
        print(type(menu), len(menu))
        for item in menu:
            print(f"{item['kode']}  {item['nama']:<18}{item['harga']:>6}")
        `,
        { filename: 'baca_menu.py' },
      ),
      code(
        'text',
        `
        $ python baca_menu.py
        <class 'list'> 3
        KP-01  Kopi susu          18000
        KP-04  Café latte         24000
        MK-05  Roti bakar, keju   15000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`json.load` membaca file object dan mengembalikan data Python, di sini list berisi tiga dict. Setelah itu data dipakai seperti list dan dict biasa dari Python Dasar. f-string di baris terakhir mengambil nilai dict dengan kutip tunggal di dalam kutip ganda, supaya keduanya tidak tertukar.',
      ),

      h2('3. Data bertingkat dari aplikasi pesan antar'),
      code(
        'json',
        `
        {
          "tanggal": "2026-11-21",
          "pesanan": [
            {
              "id": "PA-101",
              "pelanggan": "Sari",
              "item": [
                {"kode": "KP-01", "jumlah": 2},
                {"kode": "MK-05", "jumlah": 1}
              ]
            },
            {
              "id": "PA-102",
              "pelanggan": "Budi",
              "item": [{"kode": "KP-04", "jumlah": 1}]
            }
          ]
        }
        `,
        { filename: 'pesanan.json' },
      ),
      code(
        'python',
        `
        import json

        with open("menu.json", encoding="utf-8") as f:
            harga = {item["kode"]: item["harga"] for item in json.load(f)}
        with open("pesanan.json", encoding="utf-8") as f:
            data = json.load(f)

        print("Pesanan tanggal", data["tanggal"])
        for pesanan in data["pesanan"]:
            total = sum(harga[i["kode"]] * i["jumlah"] for i in pesanan["item"])
            print(pesanan["id"], pesanan["pelanggan"], total)
        `,
        { filename: 'hitung_pesanan.py' },
      ),
      code(
        'text',
        `
        $ python hitung_pesanan.py
        Pesanan tanggal 2026-11-21
        PA-101 Sari 51000
        PA-102 Budi 24000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File dari aplikasi pesan antar berupa object berisi tanggal dan list pesanan, dan setiap pesanan berisi list item. Inilah list berisi dict yang dijanjikan sub-bab 4.5 Python Dasar. Dict comprehension dari sub-bab yang sama membangun tabel harga dari `menu.json`, lalu setiap pesanan dijumlahkan dengan `sum` atas generator expression. Sari memesan dua Kopi susu dan satu Roti bakar, keju, sehingga totalnya 51.000.',
      ),

      h2('4. Teks yang bukan JSON sah'),
      code(
        'python',
        `
        import json

        teks = '{"kode": "KP-01", "harga": 18000,}'
        try:
            json.loads(teks)
        except json.JSONDecodeError as err:
            print("JSON tidak sah:", err.msg)
            print("Baris", err.lineno, "kolom", err.colno)
            print(isinstance(err, ValueError))
        `,
        { filename: 'rusak.py' },
      ),
      code(
        'text',
        `
        $ python rusak.py
        JSON tidak sah: Illegal trailing comma before end of object
        Baris 1 kolom 33
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Koma sesudah elemen terakhir sah di Python tetapi tidak di JSON. `json.loads` memunculkan `JSONDecodeError`, dengan pesan di `msg` dan posisinya di `lineno` serta `colno`. Dokumentasi menyebut exception ini turunan `ValueError`, terbukti di baris terakhir, sehingga `except ValueError` juga menangkapnya. Pesan Python 3.14 menyebut langsung koma yang bermasalah. Untuk teks yang sama, Python 3.11 menulis `Expecting property name enclosed in double quotes`, terbukti dengan menjalankannya, pesan yang menyesatkan karena tidak ada nama yang salah kutip.',
      ),
      code(
        'text',
        `
        $ python -m json pesanan.json
        {
            "tanggal": "2026-11-21",
            "pesanan": [
                {
                    "id": "PA-101",
                    "pelanggan": "Sari",
                    "item": [
                        {
                            "kode": "KP-01",
                            "jumlah": 2
                        },
                        {
                            "kode": "MK-05",
                            "jumlah": 1
                        }
                    ]
                },
                {
                    "id": "PA-102",
                    "pelanggan": "Budi",
                    "item": [
                        {
                            "kode": "KP-04",
                            "jumlah": 1
                        }
                    ]
                }
            ]
        }
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Sejak Python 3.14, modul `json` bisa dijalankan langsung sebagai perintah, `python -m json`. Whatsnew 3.14 menyebutnya pengganti `python -m json.tool` yang lama, dan di terminal keluarannya berwarna. Perintah ini memeriksa lalu merapikan file JSON tanpa perlu menulis program apa pun, dengan indentasi empat spasi.',
      ),
      code(
        'text',
        `
        {
          "kode": "KP-01",
          "harga": 18000,
        }
        `,
        { filename: 'rusak.json' },
      ),
      code(
        'text',
        `
        $ python -m json rusak.json
        Illegal trailing comma before end of object: line 3 column 17 (char 37)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Untuk file yang rusak, perintahnya mencetak satu baris pesan beserta baris, kolom, dan posisi karakternya, tanpa traceback. Ini cara cepat memeriksa file JSON kiriman orang lain sebelum programmu membacanya.',
      ),

      h2('5. Tipe yang tidak bisa menjadi JSON'),
      code(
        'python',
        `
        import json

        laporan = {"tanggal": "2026-11-21", "menu_habis": {"MK-05", "KP-04"}}
        print(json.dumps(laporan))
        `,
        { filename: 'set_json.py' },
      ),
      code(
        'text',
        `
        $ python set_json.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/set_json.py", line 4, in <module>
            print(json.dumps(laporan))
                  ~~~~~~~~~~^^^^^^^^^
          File "/usr/local/lib/python3.14/json/__init__.py", line 235, in dumps
            return _default_encoder.encode(obj)
                   ~~~~~~~~~~~~~~~~~~~~~~~^^^^^
          File "/usr/local/lib/python3.14/json/encoder.py", line 202, in encode
            chunks = self.iterencode(o, _one_shot=True)
          File "/usr/local/lib/python3.14/json/encoder.py", line 263, in iterencode
            return _iterencode(o, 0)
          File "/usr/local/lib/python3.14/json/encoder.py", line 182, in default
            raise TypeError(f'Object of type {o.__class__.__name__} '
                            f'is not JSON serializable')
        TypeError: Object of type set is not JSON serializable
        when serializing dict item 'menu_habis'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        "JSON tidak punya set, sehingga `dumps` menolaknya dengan `TypeError`. Baris terakhir traceback adalah catatan dari Python 3.14, `when serializing dict item 'menu_habis'`, yang menunjuk kunci tempat nilai bermasalah berada. Catatan ini memakai mekanisme `add_note` dari sub-bab 2.2, dan whatsnew 3.14 mencatatnya sebagai fitur baru. Python 3.11 hanya menulis baris `TypeError` tanpa catatan, terbukti dengan menjalankannya.",
      ),
      code(
        'python',
        `
        import json

        laporan = {"tanggal": "2026-11-21", "menu_habis": {"MK-05", "KP-04"}}
        laporan["menu_habis"] = sorted(laporan["menu_habis"])
        print(json.dumps(laporan))
        `,
        { filename: 'set_json.py' },
      ),
      code(
        'text',
        `
        $ python set_json.py
        {"tanggal": "2026-11-21", "menu_habis": ["KP-04", "MK-05"]}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perbaikannya mengubah nilai menjadi tipe yang dikenal JSON sebelum disimpan. Set diubah menjadi list yang diurutkan, supaya isinya sama di setiap run, karena urutan set tidak tetap seperti dibahas di sub-bab 4.4 Python Dasar. Tanggal juga tidak punya tipe di JSON, dan sub-bab 3.5 memperlihatkan cara menyimpannya sebagai teks berformat ISO 8601.',
      ),

      h2('Coba sendiri'),
      p('Tebak hasil dict ini setelah diubah menjadi JSON lalu dibaca kembali.'),
      code(
        'text',
        `
        >>> import json
        >>> json.loads(json.dumps({1: ("Kopi susu", 18000)}))
        {'1': ['Kopi susu', 18000]}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        "Kunci 1 kembali sebagai string `'1'`, dan tuple kembali sebagai list. Dokumentasi `json` menjelaskan bahwa kunci object JSON selalu string, sehingga dict dengan kunci bukan string tidak kembali sama setelah melewati JSON. Pakai kunci string sejak awal untuk data yang akan disimpan sebagai JSON.",
      ),

      h2('Rangkuman'),
      ul(
        '`dumps` dan `loads` mengubah data ke dan dari string JSON, sedangkan `dump` dan `load` langsung ke dan dari file.',
        'Buka file JSON dengan `encoding="utf-8"`, dan pakai `indent` serta `ensure_ascii=False` untuk file yang akan dibaca manusia.',
        'Kunci object selalu menjadi string dan tuple menjadi list, jadi tidak semua data kembali dalam bentuk aslinya.',
        '`JSONDecodeError` turunan `ValueError`, dengan `lineno` dan `colno` yang menunjuk letak kesalahan, dan `python -m json` memeriksa file langsung dari terminal.',
        'Set, tanggal, dan objek lain harus diubah ke tipe JSON lebih dulu, dan Python 3.14 menunjuk letaknya lewat catatan exception.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin sisa stok bertahan dari shift ke shift. Dimas menyimpan stok di `stok.json` di samping script, memakai `pathlib` dari sub-bab 3.2. Program membaca stok terakhir, mengurangi yang terjual, lalu menyimpannya kembali.',
      ),
      code(
        'python',
        `
        import json
        from pathlib import Path

        FILE_STOK = Path(__file__).parent / "stok.json"
        STOK_AWAL = {"KP-01": 40, "KP-04": 25, "MK-05": 12}


        def baca_stok():
            """Stok terakhir dari file, atau stok awal bila file belum ada."""
            try:
                return json.loads(FILE_STOK.read_text(encoding="utf-8"))
            except FileNotFoundError:
                return dict(STOK_AWAL)


        def simpan_stok(stok):
            """Tulis stok ke file supaya bertahan sampai program berikutnya."""
            FILE_STOK.write_text(json.dumps(stok, indent=2), encoding="utf-8")


        stok = baca_stok()
        print("Stok sebelum:", stok)
        for kode, jumlah in [("KP-01", 3), ("MK-05", 2)]:
            stok[kode] -= jumlah
        simpan_stok(stok)
        print("Stok sesudah:", stok)
        `,
        { filename: 'stok.py' },
      ),
      code(
        'text',
        `
        $ python stok.py
        Stok sebelum: {'KP-01': 40, 'KP-04': 25, 'MK-05': 12}
        Stok sesudah: {'KP-01': 37, 'KP-04': 25, 'MK-05': 10}
        $ python stok.py
        Stok sebelum: {'KP-01': 37, 'KP-04': 25, 'MK-05': 10}
        Stok sesudah: {'KP-01': 34, 'KP-04': 25, 'MK-05': 8}
        $ cat stok.json
        {
          "KP-01": 34,
          "KP-04": 25,
          "MK-05": 8
        }
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`baca_stok` memakai pola EAFP yang sama dengan sub-bab 3.1. File yang belum ada berarti hari pertama, sehingga stok awal yang dipakai. `dict(STOK_AWAL)` membuat salinan, supaya konstanta tidak ikut berubah saat stok dikurangi, pelajaran referensi dari sub-bab 4.6 Python Dasar. Run kedua dimulai dari sisa stok run pertama, dan `stok.json` bisa dibuka serta dibaca langsung oleh Bu Rina.',
      ),
      p(
        'JSON dipilih alih-alih teks biasa karena dict stok kembali sebagai dict tanpa perlu memecah baris sendiri. Bila kelak stok perlu menyimpan data bertingkat, misalnya batas minimum dan pemasok untuk setiap menu, formatnya tidak perlu diganti.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        import json
        from pathlib import Path

        Path("kosong.json").write_text("", encoding="utf-8")
        with open("kosong.json", encoding="utf-8") as f:
            stok = json.load(f)
        `,
        { filename: 'json_kosong.py' },
      ),
      code(
        'text',
        `
        $ python json_kosong.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/json_kosong.py", line 6, in <module>
            stok = json.load(f)
          File "/usr/local/lib/python3.14/json/__init__.py", line 298, in load
            return loads(fp.read(),
                cls=cls, object_hook=object_hook,
                parse_float=parse_float, parse_int=parse_int,
                parse_constant=parse_constant, object_pairs_hook=object_pairs_hook, **kw)
          File "/usr/local/lib/python3.14/json/__init__.py", line 352, in loads
            return _default_decoder.decode(s)
                   ~~~~~~~~~~~~~~~~~~~~~~~^^^
          File "/usr/local/lib/python3.14/json/decoder.py", line 345, in decode
            obj, end = self.raw_decode(s, idx=_w(s, 0).end())
                       ~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/json/decoder.py", line 363, in raw_decode
            raise JSONDecodeError("Expecting value", s, err.value) from None
        json.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'File kosong bukan JSON yang sah, dan pesannya `Expecting value: line 1 column 1 (char 0)` berarti Python tidak menemukan nilai apa pun sejak karakter pertama. File kosong biasanya berasal dari program yang berhenti di tengah menulis, atau dari file yang dibuat lebih dulu tanpa isi. Nama exception-nya tertulis `json.decoder.JSONDecodeError`, objek yang sama dengan `json.JSONDecodeError`, sehingga ditangkap dengan nama yang lebih pendek itu.',
      ),
      code(
        'python',
        `
        import json
        from pathlib import Path

        stok = {"KP-01": 37, "MK-05": 10}
        Path("stok_salah.json").write_text(str(stok), encoding="utf-8")
        print(Path("stok_salah.json").read_text(encoding="utf-8"))
        json.loads(Path("stok_salah.json").read_text(encoding="utf-8"))
        `,
        { filename: 'stok_salah.py' },
      ),
      code(
        'text',
        `
        $ python stok_salah.py
        {'KP-01': 37, 'MK-05': 10}
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/stok_salah.py", line 7, in <module>
            json.loads(Path("stok_salah.json").read_text(encoding="utf-8"))
            ~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/json/__init__.py", line 352, in loads
            return _default_decoder.decode(s)
                   ~~~~~~~~~~~~~~~~~~~~~~~^^^
          File "/usr/local/lib/python3.14/json/decoder.py", line 345, in decode
            obj, end = self.raw_decode(s, idx=_w(s, 0).end())
                       ~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/json/decoder.py", line 361, in raw_decode
            obj, end = self.scan_once(s, idx)
                       ~~~~~~~~~~~~~~^^^^^^^^
        json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`str(stok)` menghasilkan tulisan dict ala Python dengan kutip tunggal, dan itu bukan JSON. Pesannya meminta nama properti dikutip ganda, tepat di kolom 2 tempat kutip tunggal pertama berada. Simpan data dengan `json.dumps` atau `json.dump`, jangan dengan `str`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`JSONDecodeError: Expecting value: line 1 column 1 (char 0)`',
            'File kosong, atau isinya bukan JSON sama sekali',
            'Periksa isi file, lalu tangani file kosong sebagai keadaan khusus',
          ],
          [
            '`Expecting property name enclosed in double quotes`',
            'Teks ditulis dengan `str()` sehingga kutipnya tunggal',
            'Tulis dengan `json.dump` atau `json.dumps`',
          ],
          [
            '`Illegal trailing comma before end of object`',
            'Koma sesudah elemen terakhir',
            'Hapus koma itu, lalu periksa dengan `python -m json`',
          ],
          [
            '`TypeError: Object of type set is not JSON serializable`',
            'Tipe yang tidak dikenal JSON',
            'Ubah ke list, string, atau angka sebelum disimpan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan dict dengan `str()` atau f-string',
            'Tulisannya terlihat mirip JSON',
            'Kutip tunggal, `True`, dan `None` bukan JSON, sehingga file tidak bisa dibaca kembali',
          ],
          [
            'Memanggil `json.dump` beberapa kali ke file yang sama',
            'Setiap data seolah ditambahkan ke file',
            'Dokumentasi menyebut hasilnya file JSON yang tidak sah',
          ],
          [
            'Mengandalkan kunci angka di dict',
            'Python menerima kunci int',
            'Kunci kembali sebagai string setelah melewati JSON',
          ],
          [
            'Memakai `pickle` untuk data dari luar',
            'Bisa menyimpan objek Python apa pun',
            'Tutorial resmi memperingatkan data pickle dari sumber tak dipercaya bisa menjalankan kode sembarang',
          ],
        ],
      ),
      p(
        'Baris terakhir tabel adalah soal keamanan. Tutorial resmi menyebut modul `pickle` bisa menyimpan objek Python yang rumit sekalipun, tetapi membaca data pickle dari sumber yang tidak dipercaya bisa menjalankan kode sembarang bila datanya dirancang penyerang. Untuk data yang datang dari aplikasi lain, pakai JSON.',
      ),
      callout(
        'warning',
        'Batasi ukuran JSON dari luar',
        'Dokumentasi modul `json` mengingatkan bahwa teks JSON dari sumber yang tidak dipercaya bisa membuat program memakai CPU dan memori dalam jumlah besar, dan menyarankan membatasi ukuran data yang dibaca. Periksa ukuran file kiriman sebelum membacanya, terutama untuk program yang menerima data dari internet.',
      ),

      references(
        {
          label: 'Input and Output: Saving structured data with json',
          href: 'https://docs.python.org/3.14/tutorial/inputoutput.html#saving-structured-data-with-json',
          source: 'Python',
          note: 'File JSON wajib UTF-8, dan peringatan tentang `pickle`',
        },
        {
          label: 'json: JSON encoder and decoder',
          href: 'https://docs.python.org/3.14/library/json.html',
          source: 'Python',
          note: 'Peringatan JSON dari sumber yang tidak dipercaya',
        },
        {
          label: 'json.dump',
          href: 'https://docs.python.org/3.14/library/json.html#json.dump',
          source: 'Python',
          note: '`indent`, `ensure_ascii`, dan kunci yang selalu string',
        },
        {
          label: 'Tabel konversi Python ke JSON',
          href: 'https://docs.python.org/3.14/library/json.html#py-to-json-table',
          source: 'Python',
        },
        {
          label: 'json.JSONDecodeError',
          href: 'https://docs.python.org/3.14/library/json.html#json.JSONDecodeError',
          source: 'Python',
        },
        {
          label: 'json: Command-line interface',
          href: 'https://docs.python.org/3.14/library/json.html#json-commandline',
          source: 'Python',
        },
        {
          label: "What's New In Python 3.14: json",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html#json',
          source: 'Python',
          note: 'Catatan pada error serialisasi dan `python -m json`',
        },
      ),
    ],
  ),
  written(
    'datetime-dan-zoneinfo',
    'Tanggal dan Waktu dengan datetime dan zoneinfo',
    14,
    'Membuat date dan datetime, menghitung selisih dan durasi dengan timedelta, mengubah teks menjadi tanggal dan sebaliknya dengan strftime, strptime, dan ISO 8601, datetime naive dan aware, zona waktu WIB dan WITA lewat zoneinfo, serta cara yang benar mengambil waktu sekarang.',
    [
      p(
        'Kopi Pagi membuka cabang baru di Makassar, dan aplikasi pesan antar mencatat waktu setiap pesanan dalam UTC. Pesanan yang tercatat pukul 00.05 ternyata masuk pukul tujuh lewat lima pagi di Bogor dan pukul delapan lewat lima di Makassar. Bu Rina juga ingin laporan jam kerja kasir dan tanggal jatuh tempo tagihan pemasok, yang semuanya butuh hitungan tanggal dan waktu.',
      ),
      p(
        'Tanggal sudah muncul di nama folder sub-bab 3.2 dan di file JSON sub-bab 3.4, tetapi selalu sebagai teks. Sub-bab ini membahas modul `datetime` untuk tanggal, waktu, dan durasi, cara mengubahnya dari dan ke teks, lalu modul `zoneinfo` untuk zona waktu. Semua contoh memakai tanggal tetap, Sabtu 21 November 2026, supaya hasilnya sama setiap kali dijalankan.',
      ),

      terms(
        {
          term: '`date` dan `datetime`',
          meaning:
            '`date` menyimpan tanggal saja, sedangkan `datetime` menyimpan tanggal sekaligus jam. Keduanya class di modul `datetime`.',
        },
        {
          term: '`timedelta`',
          meaning:
            'Selisih atau durasi waktu, misalnya 8 jam 25 menit. Hasil pengurangan dua `datetime` adalah `timedelta`, dan `datetime` ditambah `timedelta` menghasilkan `datetime` baru.',
        },
        {
          term: 'naive dan aware',
          meaning:
            'Dua jenis `datetime` menurut dokumentasi resmi. Yang aware membawa informasi zona waktu dan menunjuk satu saat yang pasti. Yang naive tidak, sehingga artinya bergantung pada program yang memakainya.',
        },
        {
          term: 'zona waktu IANA',
          meaning:
            'Nama zona waktu baku dari database IANA, seperti `Asia/Jakarta` untuk WIB, `Asia/Makassar` untuk WITA, dan `Asia/Jayapura` untuk WIT.',
        },
        {
          term: '`ZoneInfo`',
          meaning:
            'Class dari modul `zoneinfo` yang memuat aturan satu zona waktu dari database IANA, untuk dipasang sebagai `tzinfo` sebuah `datetime`.',
        },
        {
          term: 'ISO 8601',
          meaning:
            'Format tanggal dan waktu baku yang ditulis dari satuan terbesar, seperti `2026-11-21T07:05:00`. Teks berformat ini terurut dengan benar sebagai string.',
        },
        {
          term: '`strftime` dan `strptime`',
          meaning:
            '`strftime` mengubah tanggal menjadi teks dengan format pilihan, dan `strptime` mengubah teks menjadi tanggal. Formatnya memakai kode seperti `%d` untuk tanggal dan `%m` untuk bulan.',
        },
      ),

      h2('1. date dan datetime'),
      code(
        'text',
        `
        >>> from datetime import date, datetime
        >>> hari_ini = date(2026, 11, 21)
        >>> hari_ini
        datetime.date(2026, 11, 21)
        >>> print(hari_ini)
        2026-11-21
        >>> hari_ini.year, hari_ini.month, hari_ini.day
        (2026, 11, 21)
        >>> hari_ini.weekday()
        5
        >>> HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
        >>> HARI[hari_ini.weekday()]
        'Sabtu'
        >>> hari_ini.strftime("%A")
        'Saturday'
        >>> buka = datetime(2026, 11, 21, 7, 0)
        >>> print(buka)
        2026-11-21 07:00:00
        >>> buka.date()
        datetime.date(2026, 11, 21)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`date(2026, 11, 21)` membuat tanggal dari tahun, bulan, dan tanggal. `print` menampilkannya dengan urutan tahun, bulan, tanggal, sedangkan REPL menampilkan bentuk lengkapnya. Dokumentasi menyebut `weekday()` memberi nomor hari dengan Senin sebagai 0 dan Minggu sebagai 6, sehingga 5 berarti Sabtu. `datetime` menambahkan jam dan menit, dan `date()` mengambil bagian tanggalnya saja.',
      ),
      p(
        'Nama hari dari `strftime("%A")` berbahasa Inggris. Kode itu memakai nama hari menurut locale, dan dokumentasi modul `locale` menyebut setiap program dimulai dengan locale C, apa pun pengaturan bahasa penggunanya. List nama hari sendiri yang diindeks dengan `weekday()` adalah cara paling sederhana untuk nama berbahasa Indonesia, dan hasilnya sama di komputer mana pun.',
      ),

      h2('2. timedelta, selisih dan durasi'),
      code(
        'python',
        `
        from datetime import datetime, timedelta

        masuk = datetime(2026, 11, 21, 6, 45)
        pulang = datetime(2026, 11, 21, 15, 10)
        durasi = pulang - masuk
        print(durasi, type(durasi).__name__)
        print("Jam kerja:", durasi.total_seconds() / 3600)
        print("Jatuh tempo:", (masuk + timedelta(days=30)).date())

        malam_masuk = datetime(2026, 11, 21, 21, 0)
        malam_pulang = datetime(2026, 11, 22, 2, 30)
        print("Shift malam:", malam_pulang - malam_masuk)
        `,
        { filename: 'durasi.py' },
      ),
      code(
        'text',
        `
        $ python durasi.py
        8:25:00 timedelta
        Jam kerja: 8.416666666666666
        Jatuh tempo: 2026-12-21
        Shift malam: 5:30:00
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pengurangan dua `datetime` menghasilkan `timedelta`, yang tercetak sebagai jam, menit, dan detik. `total_seconds()` memberi durasinya dalam detik, sehingga dibagi 3600 menjadi jam, sekitar 8,42 jam untuk shift ini. Menambahkan `timedelta(days=30)` ke tanggal masuk memberi jatuh tempo 30 hari kemudian, dan perpindahan dari November ke Desember diurus `datetime` sendiri. Shift malam yang melewati tengah malam juga terhitung benar, 5 jam 30 menit, karena tanggal pulangnya ikut dicatat.',
      ),

      h2('3. Teks ke tanggal dan sebaliknya'),
      code(
        'text',
        `
        >>> from datetime import date, datetime
        >>> buka = datetime(2026, 11, 21, 7, 0)
        >>> buka.strftime("%d-%m-%Y %H:%M")
        '21-11-2026 07:00'
        >>> buka.isoformat()
        '2026-11-21T07:00:00'
        >>> datetime.strptime("21/11/2026 07:05", "%d/%m/%Y %H:%M")
        datetime.datetime(2026, 11, 21, 7, 5)
        >>> datetime.fromisoformat("2026-11-21T07:05:00")
        datetime.datetime(2026, 11, 21, 7, 5)
        >>> date.strptime("21/11/2026", "%d/%m/%Y")
        datetime.date(2026, 11, 21)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`strftime` mengubah `datetime` menjadi teks dengan format pilihanmu, dan `strptime` melakukan kebalikannya, menerima teks beserta format yang cocok. `isoformat()` menulis bentuk ISO 8601 dengan huruf T di antara tanggal dan jam, dan `fromisoformat` membacanya kembali tanpa perlu menulis format apa pun. Untuk menyimpan tanggal di file CSV atau JSON, ISO 8601 adalah pilihan paling aman, karena bisa dibaca kembali tanpa tebakan dan terurut dengan benar sebagai teks, seperti nama folder di sub-bab 3.2.',
      ),
      table(
        ['Kode', 'Arti', 'Hasil untuk 21 November 2026 pukul 07.00'],
        [
          ['`%Y`', 'Tahun empat digit', '`2026`'],
          ['`%m`', 'Bulan dua digit', '`11`'],
          ['`%d`', 'Tanggal dua digit', '`21`'],
          ['`%H`', 'Jam 00 sampai 23', '`07`'],
          ['`%M`', 'Menit', '`00`'],
          ['`%A`', 'Nama hari menurut locale', '`Saturday`'],
        ],
      ),
      p(
        'Baris terakhir REPL memakai `date.strptime`, method baru di Python 3.14 untuk membaca teks yang hanya berisi tanggal langsung menjadi `date`. Whatsnew 3.14 mencatatnya, dan Python 3.11 menolaknya dengan `AttributeError`, terbukti dengan menjalankannya. Di Python lama, pakai `datetime.strptime(...).date()` untuk hasil yang sama.',
      ),

      h2('4. Naive, aware, dan zona waktu'),
      code(
        'python',
        `
        from datetime import datetime
        from zoneinfo import ZoneInfo

        WIB = ZoneInfo("Asia/Jakarta")
        WITA = ZoneInfo("Asia/Makassar")

        pesanan_utc = datetime.fromisoformat("2026-11-21T00:30:00+00:00")
        print(pesanan_utc, pesanan_utc.tzinfo)
        print(pesanan_utc.astimezone(WIB))
        print(pesanan_utc.astimezone(WITA))

        lokal = datetime(2026, 11, 21, 7, 30, tzinfo=WIB)
        print(lokal == pesanan_utc)
        print(lokal.tzname(), lokal.utcoffset())

        polos = datetime(2026, 11, 21, 7, 30)
        print(polos.tzinfo, lokal.tzinfo)
        `,
        { filename: 'zona.py' },
      ),
      code(
        'text',
        `
        $ python zona.py
        2026-11-21 00:30:00+00:00 UTC
        2026-11-21 07:30:00+07:00
        2026-11-21 08:30:00+08:00
        True
        WIB 7:00:00
        None Asia/Jakarta
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Teks dari aplikasi pesan antar diakhiri `+00:00`, sehingga `fromisoformat` menghasilkan `datetime` aware dengan zona UTC. `astimezone` mengubahnya ke zona lain tanpa mengubah saatnya. Pukul 00.30 UTC adalah 07.30 WIB dan 08.30 WITA, tiga tulisan untuk satu saat yang sama. Perbandingan `lokal == pesanan_utc` bernilai True karena keduanya aware dan menunjuk saat yang sama, walaupun jamnya tertulis berbeda.',
      ),
      p(
        '`ZoneInfo("Asia/Jakarta")` memuat aturan zona dari database IANA, dan `tzname()` memberi singkatannya, WIB. `polos` dibuat tanpa `tzinfo`, sehingga `tzinfo`-nya None, dan dokumentasi menyebut `datetime` seperti ini naive. Ia mudah dipakai, tetapi tidak cukup untuk menentukan saatnya secara pasti, karena 07.30 tanpa zona bisa berarti WIB, WITA, atau UTC, tergantung siapa yang membacanya.',
      ),
      p(
        'Dokumentasi `zoneinfo` menyebut modul ini memakai data zona waktu milik sistem operasi, dan di sistem yang tidak menyediakannya, terutama Windows, memakai paket `tzdata` dari PyPI. Pengguna Windows perlu memasang paket itu dengan cara di sub-bab 1.4. Langkah ini hanya diambil dari dokumentasi resmi dan tidak dicoba di Windows.',
      ),

      h2('5. Waktu sekarang'),
      code(
        'python',
        `
        from datetime import datetime, timezone
        from zoneinfo import ZoneInfo

        sekarang = datetime.now(ZoneInfo("Asia/Jakarta"))
        print(type(sekarang).__name__, sekarang.tzinfo)
        utc = datetime.now(timezone.utc)
        print(utc.tzinfo, utc.utcoffset())
        `,
        { filename: 'sekarang.py' },
      ),
      code(
        'text',
        `
        $ python sekarang.py
        datetime Asia/Jakarta
        UTC 0:00:00
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`datetime.now(zona)` mengambil waktu sekarang di zona yang diminta, dan hasilnya aware. Nilainya berubah setiap detik, sehingga contoh ini hanya mencetak bagian yang tetap, jenis dan zonanya. Untuk waktu UTC, dokumentasi menyarankan `datetime.now(timezone.utc)`. Method lama `utcnow()` sudah usang sejak Python 3.12, dan bagian Saat error-nya muncul memperlihatkan alasannya.',
      ),

      h2('Coba sendiri'),
      p('Tebak tanggal dan nomor hari dari Sabtu pukul 23.30 ditambah dua jam.'),
      code(
        'text',
        `
        >>> from datetime import datetime, timedelta
        >>> lewat = datetime(2026, 11, 21, 23, 30) + timedelta(hours=2)
        >>> lewat.date(), lewat.weekday()
        (datetime.date(2026, 11, 22), 6)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Hasilnya Minggu 22 November, nomor hari 6. `timedelta` yang melewati tengah malam ikut mengganti tanggal dan hari, sehingga kamu tidak perlu menghitung pergantian hari sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        '`date` untuk tanggal, `datetime` untuk tanggal dan jam, dan `timedelta` untuk selisih atau durasi.',
        '`strftime` dan `strptime` mengubah tanggal ke dan dari teks dengan kode format, sedangkan `isoformat` dan `fromisoformat` memakai ISO 8601.',
        'Simpan tanggal di file sebagai ISO 8601, karena bisa dibaca kembali tanpa tebakan dan terurut sebagai teks.',
        '`datetime` aware membawa zona dari `ZoneInfo`, seperti `Asia/Jakarta`, sedangkan yang naive tidak menunjuk saat yang pasti.',
        'Ambil waktu sekarang dengan `datetime.now(zona)`, bukan `utcnow()` yang sudah usang.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina minta daftar pesanan online yang masuk di luar jam buka cabang, yaitu sebelum pukul 07.00 atau mulai pukul 21.00 waktu setempat. Aplikasi mengirim waktu dalam UTC, dan setiap cabang punya zonanya sendiri.',
      ),
      code(
        'python',
        `
        from datetime import datetime, time
        from zoneinfo import ZoneInfo

        CABANG = {"Bogor": ZoneInfo("Asia/Jakarta"), "Makassar": ZoneInfo("Asia/Makassar")}
        BUKA, TUTUP = time(7, 0), time(21, 0)
        PESANAN = [
            ("PA-201", "Bogor", "2026-11-21T00:05:00+00:00"),
            ("PA-202", "Makassar", "2026-11-21T00:05:00+00:00"),
            ("PA-203", "Bogor", "2026-11-21T14:30:00+00:00"),
        ]

        for kode, cabang, waktu_utc in PESANAN:
            lokal = datetime.fromisoformat(waktu_utc).astimezone(CABANG[cabang])
            status = "buka" if BUKA <= lokal.time() < TUTUP else "TUTUP"
            print(kode, cabang, lokal.strftime("%Y-%m-%d %H:%M %Z"), status)
        `,
        { filename: 'pesanan_cabang.py' },
      ),
      code(
        'text',
        `
        $ python pesanan_cabang.py
        PA-201 Bogor 2026-11-21 07:05 WIB buka
        PA-202 Makassar 2026-11-21 08:05 WITA buka
        PA-203 Bogor 2026-11-21 21:30 WIB TUTUP
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'PA-201 dan PA-202 masuk pada saat yang sama, 00.05 UTC, tetapi tercatat 07.05 di Bogor dan 08.05 di Makassar, karena `astimezone` memakai zona cabang masing-masing. `time(7, 0)` adalah jam tanpa tanggal, dan `lokal.time()` mengambil jam dari `datetime` untuk dibandingkan dengan jam buka. `%Z` di format menulis singkatan zonanya. PA-203 masuk pukul 21.30 WIB, sesudah Bogor tutup, sehingga ditandai.',
      ),
      p(
        'Seandainya Dimas membandingkan jam UTC langsung dengan jam buka, PA-201 dan PA-202 akan ditandai masuk saat tutup karena 00.05 lebih awal dari 07.00, padahal keduanya masuk saat cabang buka. Kesalahan seperti ini tidak memunculkan error apa pun. Simpan dan hitung dengan `datetime` aware, lalu ubah ke zona setempat hanya saat menampilkan atau membandingkan dengan aturan setempat.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        >>> from datetime import datetime
        >>> from zoneinfo import ZoneInfo
        >>> datetime(2026, 11, 21, 7, 30) < datetime.fromisoformat("2026-11-21T00:30:00+00:00")
        Traceback (most recent call last):
          File "<python-input-2>", line 1, in <module>
            datetime(2026, 11, 21, 7, 30) < datetime.fromisoformat("2026-11-21T00:30:00+00:00")
        TypeError: can't compare offset-naive and offset-aware datetimes
        >>> datetime.strptime("21-11-2026", "%d/%m/%Y")
        Traceback (most recent call last):
          File "<python-input-3>", line 1, in <module>
            datetime.strptime("21-11-2026", "%d/%m/%Y")
            ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/_strptime.py", line 815, in _strptime_datetime_datetime
            tt, fraction, gmtoff_fraction = _strptime(data_string, format)
                                            ~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/_strptime.py", line 555, in _strptime
            raise ValueError("time data %r does not match format %r" %
                             (data_string, format))
        ValueError: time data '21-11-2026' does not match format '%d/%m/%Y'
        >>> ZoneInfo("WIB")
        Traceback (most recent call last):
          File "/usr/local/lib/python3.14/zoneinfo/_common.py", line 12, in load_tzdata
            path = resources.files(package_name).joinpath(resource_name)
                   ~~~~~~~~~~~~~~~^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/importlib/resources/_common.py", line 46, in wrapper
            return func(anchor)
          File "/usr/local/lib/python3.14/importlib/resources/_common.py", line 56, in files
            return from_package(resolve(anchor))
                                ~~~~~~~^^^^^^^^
          File "/usr/local/lib/python3.14/functools.py", line 982, in wrapper
            return dispatch(args[0].__class__)(*args, **kw)
                   ~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/importlib/resources/_common.py", line 82, in _
            return importlib.import_module(cand)
                   ~~~~~~~~~~~~~~~~~~~~~~~^^^^^^
          File "/usr/local/lib/python3.14/importlib/__init__.py", line 88, in import_module
            return _bootstrap._gcd_import(name[level:], package, level)
                   ~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          File "<frozen importlib._bootstrap>", line 1406, in _gcd_import
          File "<frozen importlib._bootstrap>", line 1371, in _find_and_load
          File "<frozen importlib._bootstrap>", line 1314, in _find_and_load_unlocked
          File "<frozen importlib._bootstrap>", line 491, in _call_with_frames_removed
          File "<frozen importlib._bootstrap>", line 1406, in _gcd_import
          File "<frozen importlib._bootstrap>", line 1371, in _find_and_load
          File "<frozen importlib._bootstrap>", line 1335, in _find_and_load_unlocked
        ModuleNotFoundError: No module named 'tzdata'

        During handling of the above exception, another exception occurred:

        Traceback (most recent call last):
          File "<python-input-4>", line 1, in <module>
            ZoneInfo("WIB")
            ~~~~~~~~^^^^^^^
          File "/usr/local/lib/python3.14/zoneinfo/_common.py", line 29, in load_tzdata
            raise ZoneInfoNotFoundError(f"No time zone found with key {key}")
        zoneinfo._common.ZoneInfoNotFoundError: 'No time zone found with key WIB'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pertama, `datetime` naive tidak bisa dibandingkan dengan yang aware, karena Python tidak tahu zona mana yang dimaksud yang naive. Pesannya menyebut keduanya offset-naive dan offset-aware. Perbaikannya memberi zona pada yang naive lewat `tzinfo`, atau membuat keduanya dari sumber yang sama-sama aware.',
      ),
      p(
        'Kedua, `strptime` menuntut teks yang cocok persis dengan formatnya. Teksnya memakai tanda hubung sedangkan formatnya garis miring, sehingga `ValueError` muncul, dan pesannya menampilkan teks serta format berdampingan. Pasangan baris `File` tentang `_strptime.py` berasal dari dalam Python sendiri.',
      ),
      p(
        'Ketiga, WIB adalah singkatan, bukan nama zona IANA. Traceback-nya panjang karena ada dua tahap. `ZoneInfo` lebih dulu mencari di data zona sistem, lalu mencoba paket `tzdata` seperti dijelaskan dokumentasi, dan gagal dengan `ModuleNotFoundError` karena paket itu tidak terpasang. Exception terakhir, `ZoneInfoNotFoundError`, yang menjelaskan masalah sebenarnya, dengan pola dua traceback berantai seperti di sub-bab 2.2. Pakai nama lengkap seperti `Asia/Jakarta`.',
      ),
      code(
        'python',
        `
        from datetime import datetime

        waktu = datetime.utcnow()
        print("tzinfo:", waktu.tzinfo)
        `,
        { filename: 'utc_lama.py' },
      ),
      code(
        'text',
        `
        $ python utc_lama.py
        /home/dimas/belajar-python/utc_lama.py:3: DeprecationWarning: datetime.datetime.utcnow() is deprecated and scheduled for removal in a future version. Use timezone-aware objects to represent datetimes in UTC: datetime.datetime.now(datetime.UTC).
          waktu = datetime.utcnow()
        tzinfo: None
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`utcnow()` masih berjalan, tetapi mencetak `DeprecationWarning` yang menyebutnya usang dan dijadwalkan untuk dihapus. Alasannya terlihat di baris terakhir. Hasilnya naive dengan `tzinfo` None, sehingga mudah tertukar dengan waktu setempat. Pesannya sendiri menyarankan `datetime.now(datetime.UTC)`, bentuk lain dari `datetime.now(timezone.utc)` yang menghasilkan waktu UTC yang aware.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: can't compare offset-naive and offset-aware datetimes`",
            'Satu `datetime` punya zona, yang lain tidak',
            'Beri zona lewat `tzinfo`, atau buat keduanya aware',
          ],
          [
            "`ValueError: time data '21-11-2026' does not match format '%d/%m/%Y'`",
            'Teks tidak cocok dengan format',
            'Samakan pemisah dan urutan di format dengan teksnya',
          ],
          [
            "`ZoneInfoNotFoundError: 'No time zone found with key WIB'`",
            'Singkatan dipakai sebagai nama zona, atau data zona tidak tersedia',
            'Pakai nama IANA seperti `Asia/Jakarta`, dan di Windows pasang `tzdata`',
          ],
          [
            '`DeprecationWarning` dari `utcnow()`',
            'Method usang yang menghasilkan `datetime` naive',
            'Pakai `datetime.now(timezone.utc)`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `%M` untuk bulan',
            'M terasa seperti singkatan month',
            '`%M` adalah menit, dan bulan ditulis `%m`',
          ],
          [
            'Menyimpan waktu tanpa zona untuk banyak cabang',
            'Dulu semua cabang ada di satu kota',
            'Jam yang sama berarti saat yang berbeda di WIB dan WITA',
          ],
          [
            'Menyimpan tanggal sebagai `21-11-2026` di file',
            'Begitulah tanggal biasa ditulis',
            'Tidak terurut sebagai teks dan rawan tertukar antara tanggal dan bulan',
          ],
          [
            'Mengandalkan `%A` untuk nama hari Indonesia',
            'Kode itu memang untuk nama hari',
            'Nama mengikuti locale, dan program dimulai dengan locale C yang berbahasa Inggris',
          ],
        ],
      ),
      code(
        'text',
        `
        >>> from datetime import datetime
        >>> buka = datetime(2026, 11, 21, 7, 0)
        >>> buka.strftime("%d-%M-%Y")
        '21-00-2026'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama tabel tidak memunculkan error apa pun. `%M` diganti angka menit, 00, sehingga tanggal tampil sebagai 21-00-2026. Kesalahan ini sering lolos sampai laporan dicetak, karena hasilnya tetap terlihat seperti tanggal. Simpan tabel kode format di dekatmu, atau pakai `isoformat` bila formatnya tidak harus khusus.',
      ),
      callout(
        'tip',
        'Aware di dalam, setempat saat tampil',
        'Simpan dan hitung waktu sebagai `datetime` aware, sebaiknya dalam UTC seperti saran dokumentasi, lalu ubah ke zona cabang hanya saat menampilkannya kepada orang atau membandingkan dengan jam buka. Dengan cara ini satu saat selalu punya satu nilai di dalam program, apa pun zona pembacanya.',
      ),

      references(
        {
          label: 'datetime: Aware and naive objects',
          href: 'https://docs.python.org/3.14/library/datetime.html#aware-and-naive-objects',
          source: 'Python',
        },
        {
          label: 'datetime.timedelta',
          href: 'https://docs.python.org/3.14/library/datetime.html#datetime.timedelta',
          source: 'Python',
        },
        {
          label: 'strftime() and strptime() format codes',
          href: 'https://docs.python.org/3.14/library/datetime.html#format-codes',
          source: 'Python',
        },
        {
          label: 'datetime.fromisoformat',
          href: 'https://docs.python.org/3.14/library/datetime.html#datetime.datetime.fromisoformat',
          source: 'Python',
        },
        {
          label: 'date.strptime',
          href: 'https://docs.python.org/3.14/library/datetime.html#datetime.date.strptime',
          source: 'Python',
          note: 'Baru di Python 3.14',
        },
        {
          label: 'datetime.utcnow',
          href: 'https://docs.python.org/3.14/library/datetime.html#datetime.datetime.utcnow',
          source: 'Python',
          note: 'Usang sejak 3.12, dan saran memakai `now(timezone.utc)`',
        },
        {
          label: 'zoneinfo: Using ZoneInfo',
          href: 'https://docs.python.org/3.14/library/zoneinfo.html#using-zoneinfo',
          source: 'Python',
        },
        {
          label: 'zoneinfo: Data sources',
          href: 'https://docs.python.org/3.14/library/zoneinfo.html#data-sources',
          source: 'Python',
          note: 'Data zona sistem, paket `tzdata`, dan Windows',
        },
        {
          label: 'locale: Background, details, hints, tips and caveats',
          href: 'https://docs.python.org/3.14/library/locale.html#background-details-hints-tips-and-caveats',
          source: 'Python',
          note: 'Program dimulai dengan locale C',
        },
      ),
    ],
  ),
  written(
    'praktik-laporan-harian',
    'Praktik: Laporan Harian',
    14,
    'Menggabungkan pathlib, csv, json, datetime, zoneinfo, exception, dan logging menjadi satu program yang membaca ekspor transaksi mesin kasir, menolak baris ganda dan rusak, lalu menulis laporan teks dan JSON yang perhitungannya bisa diuji tanpa file.',
    [
      p(
        'Setiap malam Bu Rina menyalin angka dari ekspor mesin kasir ke spreadsheet, menjumlahkan penjualan per menu, lalu mencari jam paling ramai untuk mengatur jadwal kasir. Pekerjaan itu makan setengah jam, dan minggu lalu ia menghitung satu transaksi dua kali karena baris ekspornya ganda. Dimas menawarkan program yang mengerjakannya dalam sekejap.',
      ),
      p(
        'Praktik ini menyatukan seluruh Bab 2 dan Bab 3. `pathlib` menemukan file dari folder script, `csv` dan `json` membaca masukan dan menulis keluaran, `datetime` dan `zoneinfo` mengubah waktu UTC dari mesin kasir ke WIB, exception menolak baris yang rusak, dan `logging` mencatat setiap baris yang dilewati. Janji sub-bab 3.1 juga ditepati di sini, karena transaksi ganda ditolak sebelum dihitung.',
      ),

      terms(
        {
          term: 'ekspor',
          meaning:
            'File yang dihasilkan sebuah aplikasi supaya datanya bisa dipakai program lain, di sini CSV transaksi dari mesin kasir.',
        },
        {
          term: 'validasi',
          meaning:
            'Pemeriksaan data sebelum dipakai, seperti id ganda, kode menu yang tidak dikenal, dan jumlah yang bukan angka.',
        },
        {
          term: 'idempoten',
          meaning:
            'Sifat program yang memberi hasil sama walaupun dijalankan berulang kali dengan masukan yang sama. Laporan yang ditulis ulang utuh bersifat idempoten, sedangkan catatan dengan mode `"a"` di sub-bab 3.1 tidak.',
        },
        {
          term: '`sys.argv`',
          meaning:
            'List kata dari command line yang dikenalkan di sub-bab 1.5. Di program ini isi keduanya adalah tanggal laporan.',
        },
      ),

      h2('1. Rancangan program'),
      table(
        ['Fungsi', 'Tugas', 'Menyentuh file'],
        [
          ['`baca_menu(path)`', 'Membaca `menu.json` menjadi dict kode ke nama dan harga', 'Ya'],
          [
            '`baca_transaksi(path, menu)`',
            'Membaca CSV, lalu menolak baris ganda, berkode asing, atau rusak',
            'Ya',
          ],
          [
            '`ringkas(transaksi, menu)`',
            'Menghitung total, penjualan per menu, dan jam tersibuk',
            'Tidak',
          ],
          [
            '`tulis_laporan(tanggal, ringkasan, menu, folder)`',
            'Menulis laporan teks dan JSON',
            'Ya',
          ],
          [
            '`main()`',
            'Membaca tanggal dari command line dan menyusun semuanya',
            'Ya, lewat fungsi lain',
          ],
        ],
      ),
      p(
        'Kolom terakhir meniru rancangan praktik sub-bab 5.6 Python Dasar. Perhitungan dipisahkan dari baca tulis file, sehingga `ringkas` bisa diuji dengan data buatan tanpa file apa pun, seperti di bagian 5.',
      ),

      h2('2. File masukan'),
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
        `,
        { filename: 'data/transaksi-2026-11-21.csv' },
      ),
      p(
        '`menu.json` berisi daftar menu, dan `transaksi-2026-11-21.csv` adalah ekspor mesin kasir untuk satu hari, dengan waktu dalam UTC seperti aplikasi pesan antar di sub-bab 3.5. Ekspor ini memuat tiga baris bermasalah, persis jenis masalah yang ditemui Bu Rina. T003 muncul dua kali, T004 memakai kode KP-09 yang tidak ada di menu, dan jumlah T005 ditulis sebagai kata.',
      ),

      h2('3. Program lengkap'),
      code(
        'python',
        `
        """Laporan harian Kopi Pagi dari ekspor transaksi mesin kasir."""

        import csv
        import json
        import logging
        import sys
        from datetime import date, datetime
        from pathlib import Path
        from zoneinfo import ZoneInfo

        FOLDER = Path(__file__).parent
        WIB = ZoneInfo("Asia/Jakarta")
        HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]

        logger = logging.getLogger(__name__)


        def format_rupiah(nilai):
            """Ubah angka menjadi teks dengan titik ribuan."""
            return f"{nilai:,}".replace(",", ".")


        def baca_menu(path):
            """Dict kode menu ke pasangan nama dan harga."""
            with open(path, encoding="utf-8") as f:
                return {item["kode"]: (item["nama"], item["harga"]) for item in json.load(f)}


        def baca_transaksi(path, menu):
            """Transaksi yang sah. Baris ganda, berkode asing, atau rusak dilewati."""
            sah = []
            sudah_ada = set()
            with open(path, newline="", encoding="utf-8") as f:
                pembaca = csv.DictReader(f)
                for baris in pembaca:
                    nomor = pembaca.line_num
                    if baris["id"] in sudah_ada:
                        logger.warning("Baris %s dilewati, id %s ganda", nomor, baris["id"])
                        continue
                    if baris["kode"] not in menu:
                        logger.warning("Baris %s dilewati, kode %s asing", nomor, baris["kode"])
                        continue
                    try:
                        jumlah = int(baris["jumlah"])
                        waktu = datetime.fromisoformat(baris["waktu"]).astimezone(WIB)
                    except ValueError as err:
                        logger.warning("Baris %s dilewati, %s", nomor, err)
                        continue
                    sudah_ada.add(baris["id"])
                    sah.append({"kode": baris["kode"], "jumlah": jumlah, "waktu": waktu})
            return sah


        def ringkas(transaksi, menu):
            """Total, penjualan per menu, dan jam tersibuk dari transaksi yang sah."""
            per_menu = {}
            per_jam = {}
            for t in transaksi:
                harga = menu[t["kode"]][1]
                terjual, penjualan = per_menu.get(t["kode"], (0, 0))
                per_menu[t["kode"]] = (terjual + t["jumlah"], penjualan + t["jumlah"] * harga)
                jam = t["waktu"].hour
                per_jam[jam] = per_jam.get(jam, 0) + 1
            jam_tersibuk = max(per_jam, key=per_jam.get)
            return {
                "transaksi": len(transaksi),
                "total": sum(penjualan for _, penjualan in per_menu.values()),
                "per_menu": per_menu,
                "jam_tersibuk": jam_tersibuk,
                "transaksi_jam_tersibuk": per_jam[jam_tersibuk],
            }


        def tulis_laporan(tanggal, ringkasan, menu, folder):
            """Tulis laporan teks untuk Bu Rina dan JSON untuk program lain."""
            folder.mkdir(parents=True, exist_ok=True)
            baris = [
                f"Laporan Kopi Pagi, {HARI[tanggal.weekday()]} {tanggal.isoformat()}",
                f"Transaksi sah   : {ringkasan['transaksi']}",
                f"Total penjualan : {format_rupiah(ringkasan['total'])}",
                "",
                f"{'Kode':<7}{'Menu':<18}{'Terjual':>8}{'Penjualan':>11}",
            ]
            for kode, (terjual, penjualan) in sorted(ringkasan["per_menu"].items()):
                nama = menu[kode][0]
                baris.append(f"{kode:<7}{nama:<18}{terjual:>8}{format_rupiah(penjualan):>11}")
            jam = ringkasan["jam_tersibuk"]
            jumlah_jam = ringkasan["transaksi_jam_tersibuk"]
            baris += ["", f"Jam tersibuk: {jam:02d}.00 WIB, {jumlah_jam} transaksi"]
            file_teks = folder / f"{tanggal.isoformat()}.txt"
            file_teks.write_text("\\n".join(baris) + "\\n", encoding="utf-8")

            data = {
                "tanggal": tanggal.isoformat(),
                "transaksi": ringkasan["transaksi"],
                "total": ringkasan["total"],
                "per_menu": {
                    kode: {"terjual": terjual, "penjualan": penjualan}
                    for kode, (terjual, penjualan) in sorted(ringkasan["per_menu"].items())
                },
                "jam_tersibuk": jam,
            }
            file_json = folder / f"{tanggal.isoformat()}.json"
            teks_json = json.dumps(data, indent=2, ensure_ascii=False)
            file_json.write_text(teks_json + "\\n", encoding="utf-8")
            return file_teks, file_json


        def main():
            logging.basicConfig(format="%(levelname)s %(message)s")
            if len(sys.argv) != 2:
                print("Cara pakai: python laporan_harian.py TAHUN-BULAN-TANGGAL")
                return
            try:
                tanggal = date.fromisoformat(sys.argv[1])
            except ValueError:
                print("Tanggal harus ditulis seperti 2026-11-21")
                return
            menu = baca_menu(FOLDER / "data" / "menu.json")
            file_csv = FOLDER / "data" / f"transaksi-{tanggal.isoformat()}.csv"
            try:
                transaksi = baca_transaksi(file_csv, menu)
            except FileNotFoundError:
                print("Belum ada ekspor transaksi untuk", tanggal.isoformat())
                return
            if not transaksi:
                print("Tidak ada transaksi sah untuk", tanggal.isoformat())
                return
            ringkasan = ringkas(transaksi, menu)
            for path in tulis_laporan(tanggal, ringkasan, menu, FOLDER / "laporan"):
                print("Ditulis:", path.relative_to(FOLDER))


        if __name__ == "__main__":
            main()
        `,
        { filename: 'laporan_harian.py' },
      ),
      p(
        'Bagian atas memuat semua import dan tiga konstanta. `FOLDER` dari `Path(__file__).parent` membuat program menemukan folder `data` dari mana pun ia dijalankan, pelajaran sub-bab 3.2. `logger` dibuat di tingkat modul, sedangkan `basicConfig` baru dipanggil di `main`, sesuai pembagian tugas di sub-bab 2.5.',
      ),
      p(
        '`baca_transaksi` memeriksa setiap baris dengan urutan tertentu. Id yang sudah pernah diterima ditolak sebagai ganda, kode yang tidak ada di menu ditolak sebagai asing, dan jumlah serta waktu yang tidak bisa diubah ditolak lewat `ValueError`. Hanya id dari baris yang sah yang masuk ke set `sudah_ada`. Setiap penolakan dicatat bersama nomor barisnya dari `line_num`, dan waktu UTC langsung diubah ke WIB dengan `astimezone`.',
      ),
      p(
        '`ringkas` hanya menghitung. Pola `get` dengan nilai awal dari sub-bab 4.3 Python Dasar menjumlahkan terjual dan penjualan per kode, juga banyaknya transaksi per jam. `max(per_jam, key=per_jam.get)` mencari jam dengan transaksi terbanyak, memakai argumen `key` dari sub-bab 5.4 Python Dasar dengan method `get` milik dict sebagai fungsinya.',
      ),
      p(
        '`tulis_laporan` menulis dua file yang namanya diambil dari tanggal berformat ISO 8601, satu teks rapi untuk Bu Rina dan satu JSON untuk program lain, misalnya dashboard penjualan yang kelak dibuat. Keduanya ditulis dengan `write_text`, sehingga file lama tertimpa utuh. `main` memeriksa argumen dan tanggal, lalu menangani tiga keadaan yang bukan bug, yaitu argumen yang kurang, tanggal yang salah tulis, dan ekspor yang belum ada, dengan pesan yang jelas alih-alih traceback.',
      ),

      h2('4. Menjalankan dan membaca hasilnya'),
      code(
        'text',
        `
        $ python laporan_harian.py 2026-11-21
        WARNING Baris 5 dilewati, id T003 ganda
        WARNING Baris 6 dilewati, kode KP-09 asing
        WARNING Baris 7 dilewati, invalid literal for int() with base 10: 'dua'
        Ditulis: laporan/2026-11-21.txt
        Ditulis: laporan/2026-11-21.json
        $ ls laporan
        2026-11-21.json  2026-11-21.txt
        $ cat laporan/2026-11-21.txt
        Laporan Kopi Pagi, Sabtu 2026-11-21
        Transaksi sah   : 6
        Total penjualan : 181.000

        Kode   Menu               Terjual  Penjualan
        KP-01  Kopi susu                5     90.000
        KP-03  Latte                    1     22.000
        KP-04  Café latte               1     24.000
        MK-05  Roti bakar, keju         3     45.000

        Jam tersibuk: 07.00 WIB, 3 transaksi
        $ cat laporan/2026-11-21.json
        {
          "tanggal": "2026-11-21",
          "transaksi": 6,
          "total": 181000,
          "per_menu": {
            "KP-01": {
              "terjual": 5,
              "penjualan": 90000
            },
            "KP-03": {
              "terjual": 1,
              "penjualan": 22000
            },
            "KP-04": {
              "terjual": 1,
              "penjualan": 24000
            },
            "MK-05": {
              "terjual": 3,
              "penjualan": 45000
            }
          },
          "jam_tersibuk": 7
        }
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tiga peringatan menunjuk baris 5, 6, dan 7 file CSV, dengan header terhitung sebagai baris 1, sehingga Bu Rina tahu persis baris mana yang harus diperiksa di mesin kasir. Peringatan T005 memakai pesan `ValueError` apa adanya, cukup jelas untuk menunjuk kata dua di kolom jumlah. Enam transaksi sah menghasilkan total 181.000. Jam tersibuk 07.00 WIB dengan tiga transaksi, yaitu T001, T002, dan T003 yang masuk antara pukul 00.05 dan 00.40 UTC.',
      ),
      code(
        'text',
        `
        $ python laporan_harian.py 2026-11-21 > /dev/null
        WARNING Baris 5 dilewati, id T003 ganda
        WARNING Baris 6 dilewati, kode KP-09 asing
        WARNING Baris 7 dilewati, invalid literal for int() with base 10: 'dua'
        $ cat laporan/2026-11-21.txt
        Laporan Kopi Pagi, Sabtu 2026-11-21
        Transaksi sah   : 6
        Total penjualan : 181.000

        Kode   Menu               Terjual  Penjualan
        KP-01  Kopi susu                5     90.000
        KP-03  Latte                    1     22.000
        KP-04  Café latte               1     24.000
        MK-05  Roti bakar, keju         3     45.000

        Jam tersibuk: 07.00 WIB, 3 transaksi
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Program dijalankan sekali lagi dengan keluaran `print` dibuang ke `/dev/null`, sehingga hanya peringatan dari stderr yang tampil. Laporannya sama persis dengan run pertama. Inilah bedanya dengan catatan setoran di sub-bab 3.1 yang menggandakan isinya setiap kali dijalankan. Laporan selalu ditulis ulang dari ekspor yang sama, sehingga hasilnya tidak berubah berapa kali pun program dijalankan, sifat yang disebut idempoten.',
      ),

      h2('5. Menguji tanpa file'),
      code(
        'python',
        `
        from datetime import datetime

        from laporan_harian import WIB, format_rupiah, ringkas

        MENU = {"KP-01": ("Kopi susu", 18000), "MK-05": ("Roti bakar, keju", 15000)}
        TRANSAKSI = [
            {"kode": "KP-01", "jumlah": 2, "waktu": datetime(2026, 11, 21, 7, 5, tzinfo=WIB)},
            {"kode": "MK-05", "jumlah": 1, "waktu": datetime(2026, 11, 21, 7, 40, tzinfo=WIB)},
            {"kode": "KP-01", "jumlah": 1, "waktu": datetime(2026, 11, 21, 12, 30, tzinfo=WIB)},
        ]

        hasil = ringkas(TRANSAKSI, MENU)
        assert hasil["total"] == 69000
        assert hasil["per_menu"]["KP-01"] == (3, 54000)
        assert hasil["jam_tersibuk"] == 7
        assert hasil["transaksi_jam_tersibuk"] == 2
        assert format_rupiah(181000) == "181.000"
        print("Semua uji lulus")
        `,
        { filename: 'uji_laporan.py' },
      ),
      code(
        'text',
        `
        $ python uji_laporan.py
        Semua uji lulus
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`ringkas` diuji dengan tiga transaksi buatan yang hasilnya sudah dihitung dengan tangan, tanpa membaca CSV atau menulis laporan. Pola `assert` ini sama dengan praktik sub-bab 5.6 Python Dasar. Import `from laporan_harian import ...` tidak menjalankan `main`, berkat blok `if __name__ == "__main__"` di akhir program. Kategori Python Mahir mengganti file uji seperti ini dengan pytest.',
      ),

      h2('Coba sendiri'),
      p('Tebak hasil `ringkas` untuk satu transaksi berisi dua Latte pada pukul 21.15 WIB.'),
      code(
        'text',
        `
        >>> from datetime import datetime
        >>> from laporan_harian import WIB, ringkas
        >>> menu = {"KP-03": ("Latte", 22000)}
        >>> data = [{"kode": "KP-03", "jumlah": 2, "waktu": datetime(2026, 11, 21, 21, 15, tzinfo=WIB)}]
        >>> ringkas(data, menu)
        {'transaksi': 1, 'total': 44000, 'per_menu': {'KP-03': (2, 44000)}, 'jam_tersibuk': 21, 'transaksi_jam_tersibuk': 1}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Jam tersibuk adalah 21, satu-satunya jam yang punya transaksi, dan total 44.000 adalah dua kali 22.000. `per_menu` menyimpan pasangan terjual dan penjualan sebagai tuple, yang di laporan JSON diubah menjadi object bernama supaya mudah dibaca program lain.',
      ),

      h2('Rangkuman'),
      ul(
        'Pisahkan baca tulis file dari perhitungan, supaya perhitungan bisa diuji dengan data buatan.',
        'Validasi setiap baris dari luar, tolak yang ganda, asing, atau rusak, lalu catat nomor barisnya dengan `logging`.',
        'Ubah waktu UTC dari mesin kasir ke zona setempat sebelum dihitung per jam.',
        'Beri nama file laporan dari tanggal ISO 8601, dan tulis ulang laporannya utuh supaya programnya idempoten.',
        'Tangani keadaan wajar seperti argumen kurang atau file yang belum ada dengan pesan yang jelas, bukan traceback.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina mulai menjalankan program sendiri, dan tidak selalu dengan cara yang dibayangkan Dimas. Dalam seminggu, keempat keadaan berikut benar-benar terjadi.',
      ),
      code(
        'text',
        `
        $ python laporan_harian.py
        Cara pakai: python laporan_harian.py TAHUN-BULAN-TANGGAL
        $ python laporan_harian.py 21-11-2026
        Tanggal harus ditulis seperti 2026-11-21
        $ python laporan_harian.py 2026-11-22
        Belum ada ekspor transaksi untuk 2026-11-22
        $ cd ..
        $ python belajar-python/laporan_harian.py 2026-11-21
        WARNING Baris 5 dilewati, id T003 ganda
        WARNING Baris 6 dilewati, kode KP-09 asing
        WARNING Baris 7 dilewati, invalid literal for int() with base 10: 'dua'
        Ditulis: laporan/2026-11-21.txt
        Ditulis: laporan/2026-11-21.json
        $ cd belajar-python
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tanpa argumen, program mencetak cara pakainya. Tanggal yang ditulis dengan urutan sehari-hari ditolak `date.fromisoformat` dengan `ValueError`, dan `main` mengubahnya menjadi pesan yang menunjukkan bentuk yang benar. Untuk tanggal yang ekspornya belum ada, `FileNotFoundError` ditangkap lalu dijelaskan. Terakhir, program dijalankan dari folder lain dan tetap menemukan file datanya, karena semua path dirangkai dari `FOLDER`.',
      ),
      p(
        'Tiga keadaan pertama bukan bug. Semuanya cara wajar seseorang memakai program, sehingga tanggapannya pesan yang bisa ditindaklanjuti, bukan traceback. Bab 5 memperlihatkan `argparse`, modul standard library yang membuat pesan cara pakai seperti ini secara otomatis.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        >>> from laporan_harian import ringkas
        >>> ringkas([], {})
        Traceback (most recent call last):
          File "<python-input-1>", line 1, in <module>
            ringkas([], {})
            ~~~~~~~^^^^^^^^
          File "/home/dimas/belajar-python/laporan_harian.py", line 64, in ringkas
            jam_tersibuk = max(per_jam, key=per_jam.get)
        ValueError: max() iterable argument is empty
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`ringkas` dengan list kosong gagal di `max`, karena tidak ada jam yang bisa dipilih. Inilah alasan `main` memeriksa `if not transaksi` sebelum memanggil `ringkas`, misalnya untuk ekspor yang semua barisnya rusak. Syarat seperti ini sebaiknya ditulis di docstring atau ditangani di dalam fungsinya, supaya pemanggil lain tidak tersandung hal yang sama.',
      ),
      code(
        'text',
        `
        ID,Waktu,Kode,Jumlah
        T001,2026-11-23T00:05:00+00:00,KP-01,1
        `,
        { filename: 'data/transaksi-2026-11-23.csv' },
      ),
      code(
        'text',
        `
        $ python laporan_harian.py 2026-11-23
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/laporan_harian.py", line 135, in <module>
            main()
            ~~~~^^
          File "/home/dimas/belajar-python/laporan_harian.py", line 122, in main
            transaksi = baca_transaksi(file_csv, menu)
          File "/home/dimas/belajar-python/laporan_harian.py", line 37, in baca_transaksi
            if baris["id"] in sudah_ada:
               ~~~~~^^^^^^
        KeyError: 'id'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ekspor tanggal 23 berasal dari mesin kasir yang baru diperbarui, dan nama kolomnya kini berhuruf besar. `DictReader` memakai header apa adanya, sehingga kunci `"id"` tidak ditemukan. Pemeriksaan yang lebih ramah adalah membandingkan `pembaca.fieldnames` dengan daftar kolom yang diharapkan di awal `baca_transaksi`, lalu memunculkan `ValueError` yang menyebut header yang diterima. Perbaikan ini menjadi latihan di akhir bab.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ValueError: max() iterable argument is empty`',
            '`ringkas` dipanggil tanpa transaksi sah',
            'Periksa list kosong sebelum memanggil, seperti di `main`',
          ],
          [
            "`KeyError: 'id'` di `baca_transaksi`",
            'Header CSV berbeda dari yang diharapkan',
            'Periksa `pembaca.fieldnames` di awal dan beri pesan yang jelas',
          ],
          [
            'Peringatan id ganda',
            'Ekspor memuat baris yang sama dua kali',
            'Periksa mesin kasir, karena baris kedua sudah dilewati',
          ],
          [
            'Jam tersibuk terasa tidak masuk akal',
            'Waktu UTC dihitung tanpa diubah ke WIB',
            'Pakai `astimezone(WIB)` sebelum mengambil `hour`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis semua langkah di tingkat atas script tanpa fungsi',
            'Program pendek terasa lebih cepat ditulis',
            'Tidak ada bagian yang bisa diuji tanpa menjalankan semuanya',
          ],
          [
            'Menjumlahkan sebelum memeriksa baris ganda',
            'Ekspor mesin kasir dianggap selalu benar',
            'Transaksi ganda menaikkan total, seperti kesalahan Bu Rina minggu lalu',
          ],
          [
            'Menulis laporan dengan mode `"a"`',
            'Laporan lama tidak hilang',
            'Setiap run menambah salinan, dan laporan tidak lagi idempoten',
          ],
          [
            'Menghentikan seluruh laporan karena satu baris rusak',
            'Data rusak terasa harus dibetulkan dulu',
            'Satu salah ketik menahan laporan untuk semua transaksi yang sah',
          ],
        ],
      ),
      p(
        'Baris terakhir tabel adalah keputusan rancangan, bukan aturan mutlak. Untuk laporan harian, melewati baris rusak dengan peringatan lebih berguna, karena Bu Rina tetap mendapat angka hari itu. Untuk program yang memindahkan uang, sebaliknya, satu baris rusak sebaiknya menghentikan semuanya. Pilih dengan sadar, lalu tulis alasannya di docstring.',
      ),
      callout(
        'info',
        'Program ini akan tumbuh',
        'Bab 4 mengubah transaksi menjadi `dataclass`, sehingga dict berisi kode, jumlah, dan waktu punya nama serta bentuk yang tetap. Bab 5 menambahkan `argparse` untuk argumen command line dan `Counter` untuk menghitung transaksi per jam dengan lebih ringkas.',
      ),

      references(
        {
          label: 'csv.DictReader',
          href: 'https://docs.python.org/3.14/library/csv.html#csv.DictReader',
          source: 'Python',
        },
        {
          label: 'json.dump',
          href: 'https://docs.python.org/3.14/library/json.html#json.dump',
          source: 'Python',
        },
        {
          label: 'date.fromisoformat',
          href: 'https://docs.python.org/3.14/library/datetime.html#datetime.date.fromisoformat',
          source: 'Python',
        },
        {
          label: 'datetime.astimezone',
          href: 'https://docs.python.org/3.14/library/datetime.html#datetime.datetime.astimezone',
          source: 'Python',
        },
        {
          label: 'max',
          href: 'https://docs.python.org/3.14/builtins/functions.html#max',
          source: 'Python',
          note: 'Argumen `key` dan error untuk data kosong',
        },
        {
          label: 'sys.argv',
          href: 'https://docs.python.org/3.14/library/sys.html#sys.argv',
          source: 'Python',
        },
        {
          label: 'Logging HOWTO: When to use logging',
          href: 'https://docs.python.org/3.14/howto/logging.html#when-to-use-logging',
          source: 'Python',
        },
      ),
    ],
  ),
];
