import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Menengah — Chapter 2, five lessons.
 *
 * Exceptions as a tool instead of an ending: catching them with try and except, raising and
 * chaining them, a program's own exception classes in their simplest form (class is taught fully
 * in Chapter 4), finally, with, ExceptionGroup and except*, and logging as the place where a
 * handled exception leaves its trace.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python. Claims about older versions,
 * such as `except A, B:` being rejected before 3.14, were run on python:3.11-slim and kept in
 * plans/jalur-python/bukti/.
 */
export const lessons: LessonDraft[] = [
  written(
    'try-except',
    'Menangkap Exception dengan try dan except',
    18,
    'Menangkap exception dengan try dan except supaya program tidak berhenti, beberapa except sekaligus termasuk bentuk tanpa kurung yang baru di Python 3.14, membaca objek exception lewat as, blok else, exception yang menjalar dari dalam fungsi, serta gaya EAFP dibanding LBYL.',
    [
      p(
        'Sabtu siang, rombongan empat mahasiswa di Kopi Pagi meminta tagihannya dibagi rata. Dimas membuat program kecil `patungan.py` yang menanyakan total tagihan dan jumlah orang, lalu mencetak bagian tiap orang. Kasir mengetik total dengan titik ribuan, 156.000, persis seperti angka di struk. Program langsung berhenti dengan traceback `ValueError`, dan kasir harus menjalankannya ulang dari awal sementara antrean memanjang.',
      ),
      p(
        'Python Dasar sudah mengajarkan cara membaca traceback di sub-bab 1.5, dan sub-bab 2.6 menyebut bahwa `ValueError` menghentikan program sampai kategori ini mengajarkan cara menangkapnya. Janji itu ditepati di sini. Sub-bab ini membahas `try` dan `except` untuk menangkap exception, beberapa `except` sekaligus, objek exception yang bisa dibaca isinya, blok `else`, dan exception yang menjalar dari dalam fungsi. Di studi kasus, fungsi `minta_jumlah` dari sub-bab 5.6 ternyata menyimpan bug yang baru terlihat lewat satu karakter.',
      ),

      terms(
        {
          term: 'exception',
          meaning:
            'Error yang terjadi saat program sedang berjalan, seperti `ValueError` dan `ZeroDivisionError`. Tutorial resmi menyebut exception tidak selalu fatal, karena program bisa menangkapnya lalu memutuskan sendiri apa yang dilakukan.',
        },
        {
          term: '`try` dan `except`',
          meaning:
            'Pasangan pernyataan untuk menangkap exception. Kode yang mungkin gagal ditulis di blok `try`, dan kode yang dijalankan saat exception tertentu muncul ditulis di blok `except`.',
        },
        {
          term: 'handler',
          meaning:
            'Sebutan untuk blok `except` beserta isinya, yaitu kode yang menangani satu jenis exception. Satu `try` boleh punya beberapa handler, tetapi untuk satu exception paling banyak satu yang dijalankan.',
        },
        {
          term: '`as`',
          meaning:
            'Kata di baris `except` yang memberi nama pada objek exception yang tertangkap, misalnya `except ValueError as err`, sehingga pesan dan isinya bisa dibaca di dalam handler.',
        },
        {
          term: 'blok `else` pada `try`',
          meaning:
            'Blok opsional sesudah semua `except` yang hanya dijalankan bila blok `try` selesai tanpa exception.',
        },
        {
          term: 'menjalar (propagate)',
          meaning:
            'Exception yang tidak ditangkap di sebuah fungsi naik ke pemanggil fungsi itu, lalu ke pemanggil berikutnya, sampai ada `try` yang menangkapnya atau program berhenti dengan traceback.',
        },
        {
          term: 'EAFP dan LBYL',
          meaning:
            'Dua gaya menulis kode menurut glosarium resmi. EAFP, easier to ask for forgiveness than permission, langsung mencoba lalu menangkap exception bila gagal. LBYL, look before you leap, memeriksa syaratnya dengan `if` lebih dulu.',
        },
      ),

      h2('1. Menangkap exception pertama'),
      code(
        'python',
        `
        total = int(input("Total tagihan: "))
        orang = int(input("Jumlah orang: "))
        print("Per orang:", total // orang)
        `,
        { filename: 'patungan.py' },
      ),
      code(
        'text',
        `
        $ python patungan.py
        Total tagihan: 156000
        Jumlah orang: 4
        Per orang: 39000
        $ python patungan.py
        Total tagihan: 156.000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/patungan.py", line 1, in <module>
            total = int(input("Total tagihan: "))
        ValueError: invalid literal for int() with base 10: '156.000'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Run pertama berjalan mulus karena kedua ketikan berupa angka bulat. Pada run kedua, `int("156.000")` gagal. Titik ribuan memang lazim di struk Indonesia, tetapi `int()` hanya mengenal tulisan bilangan bulat, seperti yang dibahas sub-bab 2.6 Python Dasar. Traceback menunjuk baris 1, dan program berhenti sebelum sempat menanyakan jumlah orang.',
      ),
      code(
        'python',
        `
        try:
            total = int(input("Total tagihan: "))
            orang = int(input("Jumlah orang: "))
            print("Per orang:", total // orang)
        except ValueError:
            print("Total dan jumlah orang harus angka bulat, tanpa titik")
        `,
        { filename: 'patungan.py' },
      ),
      code(
        'text',
        `
        $ python patungan.py
        Total tagihan: 156.000
        Total dan jumlah orang harus angka bulat, tanpa titik
        $ python patungan.py
        Total tagihan: 156000
        Jumlah orang: 4
        Per orang: 39000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tutorial resmi menjelaskan urutan kerjanya. Pertama, isi blok `try` dijalankan baris demi baris. Bila tidak ada exception, blok `except` dilewati begitu saja. Bila ada exception, sisa blok `try` langsung ditinggalkan, lalu Python memeriksa apakah jenis exception-nya cocok dengan nama sesudah `except`. Bila cocok, isi blok `except` dijalankan, dan program berlanjut ke baris sesudah seluruh pernyataan `try`. Itu sebabnya run pertama tidak pernah menanyakan jumlah orang. Baris yang menanyakannya berada di blok `try` sesudah baris yang gagal, sehingga ikut ditinggalkan.',
      ),
      p(
        'Program kini menampilkan pesan yang dimengerti kasir, bukan traceback. Perhatikan yang berubah dan yang tidak. `int("156.000")` tetap gagal persis seperti sebelumnya. Yang berubah adalah siapa yang memutuskan akibat kegagalan itu. Tanpa `try`, Python yang memutuskan, dan keputusannya selalu menghentikan program. Dengan `try`, programmu sendiri yang memutuskan.',
      ),

      h2('2. Beberapa except, satu yang dijalankan'),
      p(
        'Total sudah diketik benar, tetapi kasir salah mengetik jumlah orang menjadi 0. Pembagian dengan nol memunculkan exception lain, `ZeroDivisionError`, yang tidak cocok dengan `except ValueError`. Satu `try` boleh punya beberapa `except`, masing-masing untuk jenis exception yang berbeda.',
      ),
      code(
        'python',
        `
        try:
            total = int(input("Total tagihan: "))
            orang = int(input("Jumlah orang: "))
            print("Per orang:", total // orang)
        except ValueError:
            print("Total dan jumlah orang harus angka bulat, tanpa titik")
        except ZeroDivisionError:
            print("Jumlah orang tidak boleh nol")
        `,
        { filename: 'patungan.py' },
      ),
      code(
        'text',
        `
        $ python patungan.py
        Total tagihan: 156000
        Jumlah orang: 0
        Jumlah orang tidak boleh nol
        $ python patungan.py
        Total tagihan: 156000
        Jumlah orang: empat
        Total dan jumlah orang harus angka bulat, tanpa titik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ketikan 0 ditangkap blok `except ZeroDivisionError`, dan ketikan empat ditangkap blok `except ValueError`. Tutorial resmi menegaskan paling banyak satu handler yang dijalankan untuk satu exception. Python memeriksa blok `except` dari atas ke bawah dan berhenti di blok pertama yang cocok, sehingga urutan penulisannya bisa berpengaruh. Sub-bab 2.3 memperlihatkan kapan urutan itu menentukan hasil.',
      ),
      p(
        'Bila dua jenis exception ditangani dengan cara yang sama, keduanya boleh ditulis dalam satu `except`. Python 3.14 mengizinkan jenis-jenisnya dipisah koma tanpa kurung, perubahan yang dicatat whatsnew Python 3.14 sebagai PEP 758.',
      ),
      code(
        'python',
        `
        try:
            total = int(input("Total tagihan: "))
            orang = int(input("Jumlah orang: "))
            print("Per orang:", total // orang)
        except ValueError, ZeroDivisionError:
            print("Periksa lagi total dan jumlah orang")
        `,
        { filename: 'patungan.py' },
      ),
      code(
        'text',
        `
        $ python patungan.py
        Total tagihan: 156000
        Jumlah orang: 0
        Periksa lagi total dan jumlah orang
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bentuk tanpa kurung ini baru ada sejak Python 3.14. Python 3.11 menolak baris yang sama dengan `SyntaxError: multiple exception types must be parenthesized`, terbukti dengan menjalankannya. Bentuk dengan kurung, `except (ValueError, ZeroDivisionError):`, diterima Python 3.11 maupun 3.14, jadi pakai bentuk itu bila programmu juga akan dijalankan di Python yang lebih lama. Satu batas tetap berlaku di Python 3.14, yaitu kurung wajib bila baris itu memakai `as`. Bagian Saat error-nya muncul memperlihatkan pesannya.',
      ),
      p(
        'Gabungan seperti ini cocok bila tanggapannya memang sama. Untuk program patungan, pesan yang terpisah lebih membantu kasir, karena salah ketik angka dan jumlah orang nol butuh perbaikan yang berbeda. Dimas kembali ke versi dengan dua `except`.',
      ),

      h2('3. Membaca isi exception dengan as'),
      p(
        'Kadang handler perlu tahu persis apa yang salah, misalnya untuk menampilkan pesan aslinya. Kata `as` sesudah jenis exception memberi nama pada objek exception yang tertangkap.',
      ),
      code(
        'python',
        `
        try:
            orang = int("tiga")
        except ValueError as err:
            print("Jenis:", type(err).__name__)
            print("Pesan:", err)
            print("args:", err.args)
        `,
        { filename: 'isi_exception.py' },
      ),
      code(
        'text',
        `
        $ python isi_exception.py
        Jenis: ValueError
        Pesan: invalid literal for int() with base 10: 'tiga'
        args: ("invalid literal for int() with base 10: 'tiga'",)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Exception adalah objek, sama seperti angka dan string. `type(err).__name__` memberi nama jenisnya. Mencetak `err` langsung menampilkan pesannya, teks yang sama dengan bagian akhir baris terakhir traceback. Atribut `args` menyimpan tuple berisi argumen yang diberikan saat exception dibuat. Kebanyakan exception bawaan hanya membawa satu argumen berupa pesan, seperti di sini, sedangkan dokumentasi Built-in Exceptions menyebut beberapa jenis, misalnya `OSError`, memberi arti khusus pada setiap isi tuple-nya.',
      ),
      p(
        'Nama `err` hanya bisa dipakai di dalam blok `except` itu. Language reference menjelaskan bahwa Python menghapus nama tersebut di akhir blok, supaya objek exception beserta traceback-nya tidak tertahan di memori. Bagian Saat error-nya muncul memperlihatkan akibatnya bila nama itu dipakai sesudah bloknya selesai.',
      ),

      h2('4. Blok else dan try yang ramping'),
      p(
        'Pernyataan `try` boleh punya blok `else` sesudah semua `except`. Isinya hanya dijalankan bila blok `try` selesai tanpa exception. Sekilas hasilnya sama dengan menaruh kode itu di akhir blok `try`, tetapi bedanya penting.',
      ),
      code(
        'python',
        `
        teks = input("Jumlah orang: ")
        try:
            orang = int(teks)
        except ValueError:
            print("Bukan angka bulat:", teks)
        else:
            print("Per orang:", 156000 // orang)
        `,
        { filename: 'patungan_else.py' },
      ),
      code(
        'text',
        `
        $ python patungan_else.py
        Jumlah orang: 4
        Per orang: 39000
        $ python patungan_else.py
        Jumlah orang: empat
        Bukan angka bulat: empat
        $ python patungan_else.py
        Jumlah orang: 0
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/patungan_else.py", line 7, in <module>
            print("Per orang:", 156000 // orang)
                                ~~~~~~~^^~~~~~~
        ZeroDivisionError: division by zero
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Blok `try` di sini hanya menjaga satu baris, `int(teks)`, satu-satunya baris yang diharapkan gagal karena ketikan bukan angka. Run ketiga memperlihatkan gunanya. Ketikan 0 lolos dari `int()`, lalu pembagian di blok `else` memunculkan `ZeroDivisionError`. Language reference menyebut exception di blok `else` tidak ditangani oleh `except` sebelumnya, sehingga ia muncul apa adanya sebagai traceback.',
      ),
      p(
        'Bayangkan pembagian itu ditaruh di dalam blok `try`, dan handler-nya ditulis `except Exception`. Ketikan 0 akan dilaporkan sebagai bukan angka bulat, dan kasir bingung karena 0 jelas angka bulat. Tutorial resmi menyebut blok `else` lebih baik daripada menambah kode di blok `try`, karena mencegah tertangkapnya exception yang tidak berasal dari kode yang sedang dijaga. Pegangannya sederhana. Di blok `try`, taruh hanya baris yang memang kamu harapkan bisa gagal.',
      ),

      h2('5. Exception menjalar dari dalam fungsi'),
      p(
        'Exception tidak harus muncul langsung di blok `try` untuk bisa ditangkap. Bila sebuah fungsi tidak menangkapnya, exception itu naik ke pemanggil fungsi tersebut, lalu ke pemanggil berikutnya.',
      ),
      code(
        'python',
        `
        def bagi_rata(total, orang):
            return total // orang


        def cetak_patungan(total, orang):
            print("Per orang:", bagi_rata(total, orang))


        cetak_patungan(156000, 4)
        cetak_patungan(156000, 0)
        `,
        { filename: 'bagi.py' },
      ),
      code(
        'text',
        `
        $ python bagi.py
        Per orang: 39000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/bagi.py", line 10, in <module>
            cetak_patungan(156000, 0)
            ~~~~~~~~~~~~~~^^^^^^^^^^^
          File "/home/dimas/belajar-python/bagi.py", line 6, in cetak_patungan
            print("Per orang:", bagi_rata(total, orang))
                                ~~~~~~~~~^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/bagi.py", line 2, in bagi_rata
            return total // orang
                   ~~~~~~^^~~~~~~
        ZeroDivisionError: division by zero
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Traceback ini adalah jejak perjalanan exception, dibaca dari atas ke bawah. Baris 10 memanggil `cetak_patungan`, yang di baris 6 memanggil `bagi_rata`, dan di baris 2 pembagian dengan nol terjadi. Karena `bagi_rata` tidak menangkapnya, exception naik ke `cetak_patungan`. Fungsi itu juga tidak menangkapnya, sehingga exception naik lagi ke bagian utama script, dan karena tidak ada yang menangkap sama sekali, program berhenti. Ini cara membaca traceback dari sub-bab 1.5 Python Dasar, kini dengan tiga tingkat pemanggilan.',
      ),
      code(
        'python',
        `
        def bagi_rata(total, orang):
            return total // orang


        def cetak_patungan(total, orang):
            print("Per orang:", bagi_rata(total, orang))


        try:
            cetak_patungan(156000, 0)
        except ZeroDivisionError as err:
            print("Gagal membagi:", err)
        `,
        { filename: 'bagi.py' },
      ),
      code(
        'text',
        `
        $ python bagi.py
        Gagal membagi: division by zero
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kini `try` dipasang di tingkat paling atas, tempat program memanggil `cetak_patungan`. Tutorial resmi menyebut handler juga menangkap exception yang muncul di dalam fungsi yang dipanggil dari blok `try`, walaupun tidak langsung. Akibatnya kamu bebas memilih di tingkat mana sebuah exception ditangani. Tempat terbaik biasanya tingkat yang tahu harus berbuat apa. Untuk patungan, itu bagian yang berbicara dengan kasir, bukan fungsi pembagi yang tidak tahu siapa pemanggilnya.',
      ),

      h2('Coba sendiri'),
      p('Tebak tiga baris yang dicetak program berikut sebelum melihat hasilnya.'),
      code(
        'python',
        `
        for teks in ["4", "empat", "0"]:
            try:
                print(120000 // int(teks))
            except ValueError:
                print("bukan angka")
            except ZeroDivisionError:
                print("nol")
        `,
        { filename: 'tebak.py' },
      ),
      code(
        'text',
        `
        $ python tebak.py
        30000
        bukan angka
        nol
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Putaran pertama membagi 120.000 dengan 4. Putaran kedua gagal di `int("empat")`, dan putaran ketiga gagal di pembagian dengan nol. Setiap putaran punya `try` sendiri, sehingga kegagalan satu putaran tidak menghentikan putaran berikutnya. Bila `try` membungkus seluruh `for`, kegagalan di putaran kedua akan mengakhiri perulangan, dan putaran ketiga tidak pernah dijalankan.',
      ),

      h2('Rangkuman'),
      ul(
        'Kode yang mungkin gagal ditulis di blok `try`, dan tanggapannya di blok `except` yang menyebut jenis exception-nya.',
        'Beberapa `except` boleh ditulis berurutan, dan hanya blok pertama yang cocok yang dijalankan. Python 3.14 menerima `except A, B:` tanpa kurung, tetapi kurung tetap wajib bersama `as` dan di Python yang lebih lama.',
        '`except Jenis as err` memberi nama pada objek exception, dan nama itu dihapus di akhir blok `except`.',
        'Blok `else` menampung kode yang hanya jalan bila `try` berhasil, sehingga `try` cukup menjaga baris yang memang bisa gagal.',
        'Exception yang tidak ditangkap menjalar ke pemanggil, jadi tangkap di tingkat yang tahu harus berbuat apa.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas mengambil fungsi `minta_jumlah` dari praktik sub-bab 5.6 Python Dasar dan mengujinya dengan ketikan yang aneh-aneh. Fungsi itu memeriksa ketikan dengan `teks.isdigit()` sebelum memanggil `int()`, cara yang terasa paling aman. Ternyata satu karakter yang tersalin dari catatan pesanan, angka kecil ², menghentikan program.',
      ),
      code(
        'python',
        `
        def minta_jumlah(nama):
            """Tanyakan jumlah sampai kasir mengetik angka lebih dari nol."""
            while True:
                teks = input(f"Jumlah {nama}: ").strip()
                if teks.isdigit() and int(teks) > 0:
                    return int(teks)
                print("Jumlah harus angka lebih dari nol")


        print("Dicatat:", minta_jumlah("Croissant"))
        `,
        { filename: 'jumlah.py' },
      ),
      code(
        'text',
        `
        $ python jumlah.py
        Jumlah Croissant: ²
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/jumlah.py", line 10, in <module>
            print("Dicatat:", minta_jumlah("Croissant"))
                              ~~~~~~~~~~~~^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/jumlah.py", line 5, in minta_jumlah
            if teks.isdigit() and int(teks) > 0:
                                  ~~~^^^^^^
        ValueError: invalid literal for int() with base 10: '²'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      code(
        'text',
        `
        >>> "2".isdigit()
        True
        >>> "²".isdigit()
        True
        >>> int("²")
        Traceback (most recent call last):
          File "<python-input-2>", line 1, in <module>
            int("²")
            ~~~^^^^^
        ValueError: invalid literal for int() with base 10: '²'
        >>> int(" 2 ")
        2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi `str.isdigit` menjelaskan penyebabnya. Digit menurut method ini mencakup karakter yang butuh penanganan khusus, termasuk angka superscript seperti ², sehingga `"²".isdigit()` bernilai True. Tetapi `int()` tidak bisa mengubah ² menjadi bilangan. Pemeriksaan dan pemakaian ternyata memakai dua aturan yang berbeda, dan celah di antara keduanya menjadi bug. Baris terakhir REPL juga memperlihatkan bahwa `int()` sendiri menerima spasi di kiri dan kanan angka.',
      ),
      p(
        'Glosarium resmi menamai dua gaya ini. Versi lama memakai LBYL, look before you leap, yang memeriksa dulu dengan `if`. Versi baru di bawah memakai EAFP, easier to ask for forgiveness than permission, yang langsung mencoba `int()` lalu menangkap exception-nya. Glosarium menyebut EAFP gaya yang umum di Python. Keunggulannya di sini nyata, karena yang memutuskan sah atau tidaknya ketikan adalah `int()` sendiri, sehingga tidak ada lagi celah antara pemeriksaan dan pemakaian.',
      ),
      code(
        'python',
        `
        def minta_jumlah(nama):
            """Tanyakan jumlah sampai kasir mengetik angka lebih dari nol."""
            while True:
                teks = input(f"Jumlah {nama}: ")
                try:
                    jumlah = int(teks)
                except ValueError:
                    print("Jumlah harus angka bulat, misalnya 2")
                    continue
                if jumlah > 0:
                    return jumlah
                print("Jumlah harus lebih dari nol")


        print("Dicatat:", minta_jumlah("Croissant"))
        `,
        { filename: 'jumlah.py' },
      ),
      code(
        'text',
        `
        $ python jumlah.py
        Jumlah Croissant: ²
        Jumlah harus angka bulat, misalnya 2
        Jumlah Croissant: dua
        Jumlah harus angka bulat, misalnya 2
        Jumlah Croissant: 0
        Jumlah harus lebih dari nol
        Jumlah Croissant: 2
        Dicatat: 2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ketikan ² dan dua kini ditolak dengan pesan yang sama, sedangkan 0 ditolak dengan pesan berbeda, karena `int("0")` berhasil lalu syarat lebih dari nol yang menolaknya. `continue` membawa perulangan kembali ke pertanyaan, pola dari sub-bab 3.4 Python Dasar. `.strip()` tidak diperlukan lagi karena `int()` sudah menerima spasi. Dimas mengganti fungsi lama di program kasirnya dan menambahkan ² ke file ujinya, supaya bug ini tidak kembali tanpa ketahuan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        try:
            orang = int("tiga")
        except ValueError as err:
            print("Masukan salah:", err)

        print("Terakhir:", err)
        `,
        { filename: 'sesudah.py' },
      ),
      code(
        'text',
        `
        $ python sesudah.py
        Masukan salah: invalid literal for int() with base 10: 'tiga'
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/sesudah.py", line 6, in <module>
            print("Terakhir:", err)
                               ^^^
        NameError: name 'err' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Blok `except` berjalan, lalu baris terakhir gagal dengan `NameError`, padahal `err` jelas dibuat beberapa baris sebelumnya. Language reference menjelaskan bahwa nama sesudah `as` dihapus di akhir blok `except`, seolah ada `del err` tersembunyi. Bila nilainya dibutuhkan sesudah blok itu, simpan ke nama lain di dalam blok, misalnya `pesan = str(err)`.',
      ),
      code(
        'text',
        `
        try:
            orang = int(input("Jumlah orang: "))
        except ValueError, ZeroDivisionError as err:
            print("Masukan salah:", err)
        `,
        { filename: 'gabung_as.py' },
      ),
      code(
        'text',
        `
        $ python gabung_as.py
          File "/home/dimas/belajar-python/gabung_as.py", line 3
            except ValueError, ZeroDivisionError as err:
                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        SyntaxError: multiple exception types must be parenthesized when using 'as'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bentuk tanpa kurung dari bagian 2 tidak boleh digabung dengan `as`. Pesannya menyebut aturan ini terang-terangan, dan karena ini `SyntaxError`, program tidak dijalankan sama sekali, bahkan pertanyaan jumlah orang tidak muncul. Perbaikannya menambah kurung, `except (ValueError, ZeroDivisionError) as err:`.',
      ),
      code(
        'text',
        `
        try:
            orang = int(input("Jumlah orang: "))
        print("Per orang:", 156000 // orang)
        `,
        { filename: 'tanpa_except.py' },
      ),
      code(
        'text',
        `
        $ python tanpa_except.py
          File "/home/dimas/belajar-python/tanpa_except.py", line 3
            print("Per orang:", 156000 // orang)
            ^^^^^
        SyntaxError: expected 'except' or 'finally' block
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Blok `try` wajib diikuti paling sedikit satu `except` atau `finally`. Python baru menyadari kekurangannya di baris sesudah blok `try`, sehingga tanda `^` menunjuk `print`, bukan tempat yang perlu ditambah. Tutorial resmi mengingatkan hal ini sejak bagian syntax error, yaitu tempat error terdeteksi tidak selalu tempat yang harus diperbaiki. Blok `finally` dibahas di sub-bab 2.4.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`NameError: name 'err' is not defined` sesudah blok `except`",
            'Nama sesudah `as` dihapus di akhir blok',
            'Simpan nilainya ke nama lain di dalam blok',
          ],
          [
            "`SyntaxError: multiple exception types must be parenthesized when using 'as'`",
            'Bentuk tanpa kurung digabung dengan `as`',
            'Tambahkan kurung di sekitar jenis-jenis exception',
          ],
          [
            "`SyntaxError: expected 'except' or 'finally' block`",
            '`try` tanpa `except` atau `finally`',
            'Tambahkan blok `except` untuk exception yang ditangani',
          ],
          [
            'Traceback tetap muncul walau ada `try`',
            'Jenis exception-nya tidak disebut di `except` mana pun, atau ia muncul di blok `else`',
            'Baca nama exception di baris terakhir traceback, lalu tangani di tempat yang tepat',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `except:` tanpa jenis exception',
            'Semua kemungkinan error tertangani sekaligus',
            'Ikut menangkap `KeyboardInterrupt`, sehingga Ctrl-C tidak lagi menghentikan program',
          ],
          [
            'Membungkus seluruh program dengan satu `try`',
            'Tidak ada lagi traceback yang menakutkan',
            'Exception dari baris yang tidak terduga ikut tertangkap dan dilaporkan dengan pesan yang salah',
          ],
          [
            'Mengisi blok `except` hanya dengan `pass`',
            'Program terus berjalan',
            'Kesalahan hilang tanpa jejak, dan data yang salah ikut diproses',
          ],
          [
            'Memeriksa dengan `isdigit()` sebelum `int()`',
            'Memeriksa dulu terasa lebih hati-hati',
            'Aturan pemeriksaannya berbeda dengan aturan `int()`, seperti kasus ² di studi kasus',
          ],
        ],
      ),
      code(
        'python',
        `
        while True:
            try:
                orang = int(input("Jumlah orang: "))
                break
            except:
                print("Ketik angka bulat")

        print("Dibagi untuk", orang, "orang")
        `,
        { filename: 'tangkap_semua.py' },
      ),
      code(
        'text',
        `
        $ python tangkap_semua.py
        Jumlah orang: ^CKetik angka bulat
        Jumlah orang: 4
        Dibagi untuk 4 orang
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kasir menekan Ctrl-C untuk menghentikan program, tetapi yang muncul justru `Ketik angka bulat`, dan pertanyaannya diulang. `except:` tanpa jenis menangkap semua exception, termasuk `KeyboardInterrupt` yang dibuat Python saat Ctrl-C ditekan. Tutorial resmi menjelaskan bahwa exception seperti ini sengaja tidak diturunkan dari `Exception`, karena tugasnya menandai bahwa program memang harus berhenti, dan menyarankan handler yang sespesifik mungkin. Di program ini handler yang benar adalah `except ValueError`.',
      ),
      callout(
        'warning',
        'Jangan menelan exception',
        'Handler yang hanya berisi `pass` membuat kesalahan hilang tanpa jejak. Program tetap berjalan dengan data yang salah, dan saat masalahnya ketahuan, tidak ada petunjuk di mana awalnya. Bila sebuah exception memang boleh diabaikan, tulis alasannya di komentar, dan pertimbangkan mencatatnya dengan `logging` dari sub-bab 2.5.',
      ),

      references(
        {
          label: 'Errors and Exceptions: Handling Exceptions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#handling-exceptions',
          source: 'Python',
          note: 'Urutan kerja `try`, beberapa `except`, dan blok `else`',
        },
        {
          label: 'The try statement: except clause',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#except-clause',
          source: 'Python',
          note: 'Nama sesudah `as` dihapus di akhir blok',
        },
        {
          label: 'The try statement: else clause',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#else-clause',
          source: 'Python',
        },
        {
          label: "What's New In Python 3.14: PEP 758",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html#whatsnew314-bracketless-except',
          source: 'Python',
        },
        {
          label: 'Glossary: EAFP',
          href: 'https://docs.python.org/3.14/glossary.html#term-EAFP',
          source: 'Python',
        },
        {
          label: 'Glossary: LBYL',
          href: 'https://docs.python.org/3.14/glossary.html#term-LBYL',
          source: 'Python',
        },
        {
          label: 'str.isdigit',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#str.isdigit',
          source: 'Python',
          note: 'Digit termasuk angka superscript',
        },
        {
          label: 'Built-in Exceptions',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html',
          source: 'Python',
          note: 'Daftar exception bawaan dan artinya',
        },
      ),
    ],
  ),
  written(
    'raise-dan-chaining',
    'raise dan Exception Chaining',
    17,
    'Memunculkan exception dengan raise saat data tidak masuk akal, memilih antara ValueError dan TypeError, meneruskan exception dengan raise tanpa argumen, membaca chaining otomatis, from, dan from None di traceback, serta menambah keterangan dengan add_note.',
    [
      p(
        'Bu Rina memeriksa laporan shift dan menemukan baris yang aneh, kembalian minus 4.000 rupiah. Seorang pelanggan membayar 50.000 untuk belanja 54.000, kasir terlanjur memproses pembayarannya, dan fungsi `hitung_kembalian` milik Dimas dengan tenang menghitung 50.000 dikurangi 54.000. Tidak ada error, tidak ada traceback, dan angka yang salah masuk ke laporan.',
      ),
      p(
        'Sub-bab 2.1 membahas cara menangkap exception yang dibuat Python. Sub-bab ini membahas sisi sebaliknya, yaitu memunculkan exception sendiri dengan `raise` saat fungsimu menerima data yang tidak masuk akal. Setelah itu dibahas cara meneruskan exception yang sudah tertangkap, exception chaining yang menjelaskan kalimat `During handling of the above exception` di traceback, dan catatan tambahan dengan `add_note`.',
      ),

      terms(
        {
          term: '`raise`',
          meaning:
            'Pernyataan untuk memunculkan exception dengan sengaja, misalnya `raise ValueError("uang kurang 4000")`. Sesudah `raise`, sisa fungsi tidak dijalankan, dan exception menjalar ke pemanggil seperti exception buatan Python.',
        },
        {
          term: 're-raise',
          meaning:
            '`raise` tanpa apa pun di belakangnya, ditulis di dalam blok `except`. Exception yang sedang ditangani dimunculkan lagi apa adanya, sehingga pemanggil tetap mengetahuinya.',
        },
        {
          term: 'exception chaining',
          meaning:
            'Keadaan ketika satu exception muncul saat exception lain sedang ditangani. Traceback lalu memperlihatkan keduanya, yang lama di atas dan yang baru di bawah.',
        },
        {
          term: '`__context__` dan `__cause__`',
          meaning:
            'Atribut exception yang menyimpan exception sebelumnya. `__context__` diisi Python secara otomatis, sedangkan `__cause__` diisi lewat bentuk `raise ... from ...`.',
        },
        {
          term: '`from None`',
          meaning:
            'Bentuk `raise ... from None` yang menyembunyikan exception sebelumnya dari tampilan traceback, tanpa menghapusnya dari `__context__`.',
        },
        {
          term: 'note (`add_note`)',
          meaning:
            'Teks keterangan yang ditempelkan pada exception yang sudah ada lewat method `add_note`. Catatan muncul di bawah pesan exception di traceback. Tersedia sejak Python 3.11.',
        },
      ),

      h2('1. Diam-diam salah, atau berhenti dengan jelas'),
      code(
        'python',
        `
        def hitung_kembalian(total, dibayar):
            """Kembalian untuk pembayaran tunai."""
            return dibayar - total


        print("Kembalian:", hitung_kembalian(54000, 100000))
        print("Kembalian:", hitung_kembalian(54000, 50000))
        `,
        { filename: 'kembalian.py' },
      ),
      code(
        'text',
        `
        $ python kembalian.py
        Kembalian: 46000
        Kembalian: -4000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fungsi ini selalu mengembalikan angka, termasuk angka yang tidak masuk akal. Kembalian minus tidak pernah benar di kasir, tetapi Python tidak tahu itu. Yang tahu aturannya adalah Dimas, sehingga Dimas yang harus menuliskannya.',
      ),
      code(
        'python',
        `
        def hitung_kembalian(total, dibayar):
            """Kembalian untuk pembayaran tunai."""
            if dibayar < total:
                raise ValueError(f"uang kurang {total - dibayar}")
            return dibayar - total


        print("Kembalian:", hitung_kembalian(54000, 100000))
        print("Kembalian:", hitung_kembalian(54000, 50000))
        `,
        { filename: 'kembalian.py' },
      ),
      code(
        'text',
        `
        $ python kembalian.py
        Kembalian: 46000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kembalian.py", line 9, in <module>
            print("Kembalian:", hitung_kembalian(54000, 50000))
                                ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/kembalian.py", line 4, in hitung_kembalian
            raise ValueError(f"uang kurang {total - dibayar}")
        ValueError: uang kurang 4000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bila uang yang diterima kurang dari total, `raise` memunculkan `ValueError` dengan pesan yang menyebut kekurangannya. Baris `return` di bawahnya tidak dijalankan, sama seperti exception buatan Python yang membuat sisa blok ditinggalkan. Traceback-nya terasa akrab. Baris terakhir menyebut jenis dan pesan exception, dan pasangan baris `File` yang paling bawah menunjuk baris `raise` sebagai tempat exception lahir. Fungsi yang tadinya diam-diam salah kini berhenti dengan jelas.',
      ),
      code(
        'python',
        `
        def hitung_kembalian(total, dibayar):
            """Kembalian untuk pembayaran tunai."""
            if dibayar < total:
                raise ValueError(f"uang kurang {total - dibayar}")
            return dibayar - total


        try:
            print("Kembalian:", hitung_kembalian(54000, 50000))
        except ValueError as err:
            print("Pembayaran ditolak:", err)
        `,
        { filename: 'kembalian.py' },
      ),
      code(
        'text',
        `
        $ python kembalian.py
        Pembayaran ditolak: uang kurang 4000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Exception yang dimunculkan dengan `raise` ditangkap dengan `try` dan `except` biasa, persis seperti di sub-bab 2.1. Pembagian tugasnya jelas. Fungsi `hitung_kembalian` cukup mengatakan bahwa ada yang salah dan apa salahnya. Keputusan berikutnya, entah menolak pembayaran atau meminta kasir mengetik ulang, diambil oleh pemanggilnya.',
      ),

      h2('2. Memilih jenis exception'),
      code(
        'text',
        `
        >>> 54000 < "50000"
        Traceback (most recent call last):
          File "<python-input-0>", line 1, in <module>
            54000 < "50000"
        TypeError: '<' not supported between instances of 'int' and 'str'
        >>> raise ValueError
        Traceback (most recent call last):
          File "<python-input-1>", line 1, in <module>
            raise ValueError
        ValueError
        >>> raise ValueError("uang kurang 4000")
        Traceback (most recent call last):
          File "<python-input-2>", line 1, in <module>
            raise ValueError("uang kurang 4000")
        ValueError: uang kurang 4000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama memperlihatkan exception yang dibuat Python sendiri saat angka dibandingkan dengan teks, yaitu `TypeError`. Dua perintah berikutnya memperlihatkan dua bentuk `raise`. Language reference menjelaskan bahwa bila yang ditulis hanya nama class seperti `ValueError`, Python membuatkan objeknya tanpa argumen, sehingga traceback hanya menulis `ValueError` tanpa pesan. Bentuk dengan pesan hampir selalu lebih berguna, karena pembaca traceback langsung tahu apa yang salah.',
      ),
      p(
        'Dokumentasi `TypeError` memberi pedoman untuk memilih di antara dua jenis yang paling sering dipakai. Argumen yang jenisnya salah, misalnya list padahal yang diharapkan int, seharusnya menghasilkan `TypeError`. Argumen yang jenisnya benar tetapi nilainya tidak bisa dipakai, misalnya angka di luar batas, seharusnya menghasilkan `ValueError`. Uang yang kurang termasuk golongan kedua, karena 50000 memang angka, hanya nilainya tidak cukup.',
      ),
      table(
        ['Keadaan', 'Exception bawaan yang cocok'],
        [
          ['Jenis argumen salah, misalnya teks padahal yang diharapkan angka', '`TypeError`'],
          [
            'Jenisnya benar tetapi nilainya tidak bisa dipakai, misalnya uang kurang atau jumlah negatif',
            '`ValueError`',
          ],
          ['Kunci yang diminta tidak ada di dict', '`KeyError`'],
          ['Posisi di luar jangkauan list atau tuple', '`IndexError`'],
        ],
      ),
      p(
        'Untuk `TypeError` di contoh kembalian, Dimas tidak perlu menulis apa pun. Perbandingan `dibayar < total` sudah memunculkannya sendiri bila salah satunya teks, seperti baris pertama REPL di atas. Menulis `raise` untuk keadaan yang sudah ditangani Python hanya menambah baris tanpa menambah kejelasan.',
      ),

      h2('3. raise tanpa argumen, meneruskan exception'),
      p(
        'Kadang sebuah fungsi perlu tahu bahwa exception terjadi, misalnya untuk mencetak bahwa transaksi dibatalkan, tetapi tidak berhak memutuskan kelanjutannya. Tutorial resmi menyebut pola paling umum untuk keadaan ini, yaitu mencetak atau mencatat exception, lalu memunculkannya lagi supaya pemanggil juga bisa menanganinya.',
      ),
      code(
        'python',
        `
        def hitung_kembalian(total, dibayar):
            """Kembalian untuk pembayaran tunai."""
            if dibayar < total:
                raise ValueError(f"uang kurang {total - dibayar}")
            return dibayar - total


        def proses_tunai(total, dibayar):
            try:
                return hitung_kembalian(total, dibayar)
            except ValueError:
                print("Transaksi dibatalkan, laci kas tetap tertutup")
                raise


        proses_tunai(54000, 50000)
        `,
        { filename: 'tunai.py' },
      ),
      code(
        'text',
        `
        $ python tunai.py
        Transaksi dibatalkan, laci kas tetap tertutup
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tunai.py", line 16, in <module>
            proses_tunai(54000, 50000)
            ~~~~~~~~~~~~^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/tunai.py", line 10, in proses_tunai
            return hitung_kembalian(total, dibayar)
          File "/home/dimas/belajar-python/tunai.py", line 4, in hitung_kembalian
            raise ValueError(f"uang kurang {total - dibayar}")
        ValueError: uang kurang 4000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`raise` tanpa apa pun di belakangnya memunculkan lagi exception yang sedang ditangani, yang oleh language reference disebut active exception. Perhatikan traceback-nya. Asal exception tetap ditunjuk di baris 4, `raise ValueError` di dalam `hitung_kembalian`, bukan di baris `raise` milik `proses_tunai`, sehingga tempat kejadian aslinya tidak hilang. Pesan pembatalan dicetak lebih dulu karena handler berjalan sebelum exception diteruskan. Pola ini akan sering dipakai di sub-bab 2.5, dengan `logging` menggantikan `print`.',
      ),

      h2('4. Exception di dalam except, lalu from'),
      p(
        'Fungsi `harga_menu` mencari harga di dict `MENU`. Kode yang tidak dikenal membuat Python memunculkan `KeyError`, dan Dimas ingin menggantinya dengan `ValueError` yang pesannya lebih jelas bagi pemanggil. Pemanggil tidak perlu tahu bahwa menu kebetulan disimpan di dict.',
      ),
      code(
        'python',
        `
        MENU = {"KP-01": 18000, "KP-03": 22000}


        def harga_menu(kode):
            try:
                return MENU[kode]
            except KeyError:
                raise ValueError(f"kode menu {kode} tidak dikenal")


        print(harga_menu("KP-09"))
        `,
        { filename: 'harga.py' },
      ),
      code(
        'text',
        `
        $ python harga.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/harga.py", line 6, in harga_menu
            return MENU[kode]
                   ~~~~^^^^^^
        KeyError: 'KP-09'

        During handling of the above exception, another exception occurred:

        Traceback (most recent call last):
          File "/home/dimas/belajar-python/harga.py", line 11, in <module>
            print(harga_menu("KP-09"))
                  ~~~~~~~~~~^^^^^^^^^
          File "/home/dimas/belajar-python/harga.py", line 8, in harga_menu
            raise ValueError(f"kode menu {kode} tidak dikenal")
        ValueError: kode menu KP-09 tidak dikenal
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Traceback kini berisi dua bagian. Bagian atas adalah `KeyError` yang asli, dan bagian bawah adalah `ValueError` yang baru. Kalimat di antaranya, `During handling of the above exception, another exception occurred`, berarti exception kedua muncul saat exception pertama sedang ditangani. Dokumentasi Built-in Exceptions menyebut Python otomatis menyimpan exception pertama di atribut `__context__` milik exception kedua, dan inilah yang disebut exception chaining. Baris terakhir traceback selalu exception yang paling akhir dimunculkan, sehingga kebiasaan membaca dari baris terakhir tetap berlaku.',
      ),
      p(
        'Kalimat penghubung itu terdengar seperti kecelakaan, padahal penggantian ini disengaja. Tutorial resmi menyediakan cara untuk menyatakannya, yaitu `from`.',
      ),
      code(
        'python',
        `
        MENU = {"KP-01": 18000, "KP-03": 22000}


        def harga_menu(kode):
            try:
                return MENU[kode]
            except KeyError as err:
                raise ValueError(f"kode menu {kode} tidak dikenal") from err


        print(harga_menu("KP-09"))
        `,
        { filename: 'harga.py' },
      ),
      code(
        'text',
        `
        $ python harga.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/harga.py", line 6, in harga_menu
            return MENU[kode]
                   ~~~~^^^^^^
        KeyError: 'KP-09'

        The above exception was the direct cause of the following exception:

        Traceback (most recent call last):
          File "/home/dimas/belajar-python/harga.py", line 11, in <module>
            print(harga_menu("KP-09"))
                  ~~~~~~~~~~^^^^^^^^^
          File "/home/dimas/belajar-python/harga.py", line 8, in harga_menu
            raise ValueError(f"kode menu {kode} tidak dikenal") from err
        ValueError: kode menu KP-09 tidak dikenal
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dengan `from err`, kalimat penghubungnya berubah menjadi `The above exception was the direct cause of the following exception`. Pembaca kini tahu `KeyError` adalah penyebab langsung `ValueError`, bukan exception kedua yang muncul tanpa sengaja. Exception asal disimpan di atribut `__cause__`.',
      ),
      code(
        'python',
        `
        MENU = {"KP-01": 18000, "KP-03": 22000}


        def harga_menu(kode):
            try:
                return MENU[kode]
            except KeyError:
                raise ValueError(f"kode menu {kode} tidak dikenal") from None


        print(harga_menu("KP-09"))
        `,
        { filename: 'harga.py' },
      ),
      code(
        'text',
        `
        $ python harga.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/harga.py", line 11, in <module>
            print(harga_menu("KP-09"))
                  ~~~~~~~~~~^^^^^^^^^
          File "/home/dimas/belajar-python/harga.py", line 8, in harga_menu
            raise ValueError(f"kode menu {kode} tidak dikenal") from None
        ValueError: kode menu KP-09 tidak dikenal
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        "`from None` menyembunyikan exception sebelumnya dari tampilan, sehingga traceback hanya berisi `ValueError`. Dokumentasi menyebut idiom ini cocok untuk mengganti satu exception dengan exception lain demi tampilan, misalnya `KeyError` menjadi `AttributeError`. Pilihannya bergantung pada pembaca traceback. Bila exception asal membantu mencari masalah, pakai `from err`. Bila exception asal hanya mengulang informasi yang sama, seperti `KeyError: 'KP-09'` di sini, `from None` membuat traceback lebih ringkas.",
      ),

      h2('5. Menambah keterangan dengan add_note'),
      p(
        'Pesan `kode menu KP-09 tidak dikenal` belum menyebut di baris pesanan ke berapa kode itu berada, padahal Bu Rina memasukkan pesanan rombongan yang berisi banyak baris. Fungsi `harga_menu` tidak tahu nomor baris, tetapi perulangan yang memanggilnya tahu. Sejak Python 3.11, keterangan seperti ini bisa ditempelkan pada exception yang sudah ada dengan method `add_note`.',
      ),
      code(
        'python',
        `
        MENU = {"KP-01": 18000, "KP-03": 22000}


        def harga_menu(kode):
            try:
                return MENU[kode]
            except KeyError:
                raise ValueError(f"kode menu {kode} tidak dikenal") from None


        pesanan = ["KP-01", "KP-03", "KP-09"]
        total = 0
        for nomor, kode in enumerate(pesanan, start=1):
            try:
                total += harga_menu(kode)
            except ValueError as err:
                err.add_note(f"Terjadi di baris pesanan ke-{nomor}")
                raise
        print("Total:", total)
        `,
        { filename: 'catatan.py' },
      ),
      code(
        'text',
        `
        $ python catatan.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/catatan.py", line 15, in <module>
            total += harga_menu(kode)
                     ~~~~~~~~~~^^^^^^
          File "/home/dimas/belajar-python/catatan.py", line 8, in harga_menu
            raise ValueError(f"kode menu {kode} tidak dikenal") from None
        ValueError: kode menu KP-09 tidak dikenal
        Terjadi di baris pesanan ke-3
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perulangan menangkap `ValueError`, menempelkan catatan berisi nomor baris, lalu memunculkannya lagi dengan `raise` tanpa argumen. Tutorial resmi menjelaskan bahwa catatan ditampilkan di traceback sesudah pesan exception, sesuai urutan penambahannya. Exception-nya tetap sama, tetapi kini membawa keterangan dari dua tingkat, apa yang salah dari `harga_menu`, dan di mana dari perulangan. Catatan juga tersimpan di atribut `__notes__` berupa list, dan `add_note` hanya menerima string.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak tiga baris yang dicetak program berikut. Ingat bahwa `from None` hanya menyembunyikan exception sebelumnya dari tampilan.',
      ),
      code(
        'python',
        `
        MENU = {"KP-01": 18000, "KP-03": 22000}


        def harga_menu(kode):
            try:
                return MENU[kode]
            except KeyError:
                raise ValueError(f"kode menu {kode} tidak dikenal") from None


        try:
            harga_menu("KP-09")
        except ValueError as err:
            print(repr(err.__cause__))
            print(repr(err.__context__))
            print(err.__suppress_context__)
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        None
        KeyError('KP-09')
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`__cause__` bernilai None karena tidak ada exception yang disebut sesudah `from`. Tetapi `__context__` tetap berisi `KeyError` yang asli, dan `__suppress_context__` bernilai True. Dokumentasi Built-in Exceptions menjelaskan bahwa `from None` mengganti exception lama dengan yang baru hanya untuk keperluan tampilan, sementara exception lama tetap tersedia di `__context__` untuk diperiksa saat debugging.',
      ),

      h2('Rangkuman'),
      ul(
        '`raise` memunculkan exception dengan sengaja, sehingga data yang tidak masuk akal berhenti dengan jelas alih-alih diam-diam menghasilkan angka salah.',
        'Jenis argumen yang salah memakai `TypeError`, jenis benar dengan nilai yang tidak bisa dipakai memakai `ValueError`, dan pesannya sebaiknya menyebut nilainya.',
        '`raise` tanpa argumen di dalam `except` meneruskan exception yang sedang ditangani tanpa kehilangan tempat asalnya.',
        'Exception yang muncul di dalam `except` menyimpan exception sebelumnya di `__context__`. `from err` menyatakan penyebab langsung, dan `from None` menyembunyikannya dari tampilan.',
        '`add_note` menempelkan keterangan pada exception yang sudah ada, dan catatannya tampil di bawah pesan exception.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas memasang `hitung_kembalian` di kasir sungguhan. Fungsi `minta_bayar` menanyakan uang yang diterima sampai jumlahnya cukup, dan setiap `ValueError` dijawab dengan pesan penolakan.',
      ),
      code(
        'python',
        `
        def hitung_kembalian(total, dibayar):
            """Kembalian untuk pembayaran tunai."""
            if dibayar < total:
                raise ValueError(f"uang kurang {total - dibayar}")
            return dibayar - total


        def minta_bayar(total):
            """Tanya uang diterima sampai cukup, lalu kembalikan kembaliannya."""
            while True:
                teks = input("Uang diterima: ")
                try:
                    return hitung_kembalian(total, int(teks))
                except ValueError as err:
                    print("Ditolak:", err)


        print("Total: 54000")
        print("Kembalian:", minta_bayar(54000))
        `,
        { filename: 'bayar.py' },
      ),
      code(
        'text',
        `
        $ python bayar.py
        Total: 54000
        Uang diterima: 50000
        Ditolak: uang kurang 4000
        Uang diterima: seratus ribu
        Ditolak: invalid literal for int() with base 10: 'seratus ribu'
        Uang diterima: 100000
        Kembalian: 46000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Penolakan uang kurang terbaca jelas. Penolakan kedua tidak, karena kasir yang mengetik seratus ribu disodori pesan teknis berbahasa Inggris. Penyebabnya, dua `ValueError` yang berbeda asal masuk ke handler yang sama. Yang satu dari `raise` milik Dimas, yang lain dari `int()` milik Python, dan handler tidak bisa membedakan keduanya karena jenisnya sama.',
      ),
      p(
        'Perbaikannya memakai pelajaran sub-bab 2.1, yaitu `try` yang ramping. Konversi teks dan hitungan kembalian dijaga oleh dua `try` yang terpisah, masing-masing dengan pesan yang tepat.',
      ),
      code(
        'python',
        `
        def hitung_kembalian(total, dibayar):
            """Kembalian untuk pembayaran tunai."""
            if dibayar < total:
                raise ValueError(f"uang kurang {total - dibayar}")
            return dibayar - total


        def minta_bayar(total):
            """Tanya uang diterima sampai cukup, lalu kembalikan kembaliannya."""
            while True:
                teks = input("Uang diterima: ")
                try:
                    dibayar = int(teks)
                except ValueError:
                    print("Ditolak: ketik angka tanpa titik, misalnya 100000")
                    continue
                try:
                    return hitung_kembalian(total, dibayar)
                except ValueError as err:
                    print("Ditolak:", err)


        print("Total: 54000")
        print("Kembalian:", minta_bayar(54000))
        `,
        { filename: 'bayar.py' },
      ),
      code(
        'text',
        `
        $ python bayar.py
        Total: 54000
        Uang diterima: seratus ribu
        Ditolak: ketik angka tanpa titik, misalnya 100000
        Uang diterima: 50000
        Ditolak: uang kurang 4000
        Uang diterima: 100000
        Kembalian: 46000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kini setiap kesalahan mendapat pesan yang bisa ditindaklanjuti kasir. Masih ada yang mengganjal. Keduanya tetap `ValueError`, sehingga kode lain yang memanggil `hitung_kembalian` tidak bisa membedakan uang kurang dari kesalahan lain hanya dari jenis exception-nya. Sub-bab 2.3 menyelesaikannya dengan membuat jenis exception sendiri.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        def batalkan():
            print("Membatalkan transaksi")
            raise


        batalkan()
        `,
        { filename: 'raise_kosong.py' },
      ),
      code(
        'text',
        `
        $ python raise_kosong.py
        Membatalkan transaksi
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/raise_kosong.py", line 6, in <module>
            batalkan()
            ~~~~~~~~^^
          File "/home/dimas/belajar-python/raise_kosong.py", line 3, in batalkan
            raise
        RuntimeError: No active exception to reraise
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`raise` tanpa argumen hanya bermakna di dalam blok `except`, saat ada exception yang sedang ditangani. Language reference menyebut Python memunculkan `RuntimeError` bila tidak ada active exception, dan di sini `batalkan` dipanggil saat tidak ada exception apa pun. Tulis exception yang ingin dimunculkan secara lengkap, misalnya `raise ValueError("transaksi dibatalkan")`.',
      ),
      code(
        'python',
        `
        def hitung_kembalian(total, dibayar):
            if dibayar < total:
                raise "uang kurang"
            return dibayar - total


        hitung_kembalian(54000, 50000)
        `,
        { filename: 'raise_teks.py' },
      ),
      code(
        'text',
        `
        $ python raise_teks.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/raise_teks.py", line 7, in <module>
            hitung_kembalian(54000, 50000)
            ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/raise_teks.py", line 3, in hitung_kembalian
            raise "uang kurang"
        TypeError: exceptions must derive from BaseException
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Yang dimunculkan `raise` harus objek exception atau class turunan `BaseException`. String bukan exception, walaupun isinya terdengar seperti pesan error. Bungkus pesannya dengan jenis exception yang cocok, `raise ValueError("uang kurang")`. Arti kata turunan di pesan ini dibahas di sub-bab 2.3.',
      ),
      code(
        'python',
        `
        MENU = {"KP-01": 18000}


        def harga_menu(kode):
            try:
                return MENU[kode]
            except KeyError:
                raise ValueError(f"kode menu {kdoe} tidak dikenal")


        harga_menu("KP-09")
        `,
        { filename: 'salah_ketik.py' },
      ),
      code(
        'text',
        `
        $ python salah_ketik.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/salah_ketik.py", line 6, in harga_menu
            return MENU[kode]
                   ~~~~^^^^^^
        KeyError: 'KP-09'

        During handling of the above exception, another exception occurred:

        Traceback (most recent call last):
          File "/home/dimas/belajar-python/salah_ketik.py", line 11, in <module>
            harga_menu("KP-09")
            ~~~~~~~~~~^^^^^^^^^
          File "/home/dimas/belajar-python/salah_ketik.py", line 8, in harga_menu
            raise ValueError(f"kode menu {kdoe} tidak dikenal")
                                          ^^^^
        NameError: name 'kdoe' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua traceback yang dihubungkan `During handling of the above exception` tidak selalu disengaja. Di sini `KeyError` memang diharapkan, tetapi handler-nya sendiri berisi salah ketik, `kdoe` alih-alih `kode`, sehingga `NameError` muncul saat `KeyError` sedang ditangani. Bila kamu melihat kalimat itu padahal tidak sengaja memunculkan exception di dalam `except`, periksa exception terakhir lebih dulu. Hampir selalu itu bug di dalam handler.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`RuntimeError: No active exception to reraise`',
            '`raise` tanpa argumen di luar blok `except`',
            'Tulis exception lengkap, misalnya `raise ValueError(...)`',
          ],
          [
            '`TypeError: exceptions must derive from BaseException`',
            'Yang dimunculkan bukan exception, misalnya string',
            'Bungkus pesan dengan jenis exception yang cocok',
          ],
          [
            '`During handling of the above exception` padahal tidak ada `raise` di handler',
            'Handler sendiri gagal, misalnya karena salah ketik nama',
            'Perbaiki exception terakhir di traceback, yang berasal dari handler',
          ],
          [
            'Angka tidak masuk akal tanpa traceback apa pun',
            'Fungsi tidak memeriksa datanya dan tidak memunculkan exception',
            'Periksa aturan bisnisnya, lalu `raise ValueError` dengan pesan yang menyebut nilainya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengembalikan `-1` atau `None` sebagai tanda gagal',
            'Pemanggil tidak perlu menulis `try`',
            'Pemanggil yang lupa memeriksa ikut menghitung dengan nilai itu, seperti kembalian minus di laporan',
          ],
          [
            'Menulis pesan seperti `raise ValueError("salah")`',
            'Jenis exception sudah menjelaskan masalahnya',
            'Pembaca traceback tidak tahu nilai mana yang salah dan seharusnya berapa',
          ],
          [
            'Memvalidasi data dari kasir dengan `assert`',
            '`assert` juga memunculkan exception',
            'Sub-bab 5.6 Python Dasar membuktikan `assert` dilewati saat Python dijalankan dengan `-O`',
          ],
          [
            'Menulis `from None` di setiap penggantian exception',
            'Traceback jadi pendek dan rapi',
            'Exception asal yang menjelaskan penyebabnya hilang dari tampilan justru saat dibutuhkan',
          ],
        ],
      ),
      p(
        'Baris pertama tabel adalah inti sub-bab ini. Nilai khusus seperti `-1` hanya aman bila setiap pemanggil ingat memeriksanya, dan cukup satu pemanggil yang lupa untuk memasukkan angka salah ke laporan. Exception tidak bisa terlupakan dengan cara yang sama, karena exception yang tidak ditangkap menghentikan program di tempat yang terlihat.',
      ),
      callout(
        'tip',
        'Pesan exception yang baik',
        'Tulis pesan yang menyebut nilai yang diterima dan, bila mungkin, yang diharapkan, seperti `uang kurang 4000` atau `kode menu KP-09 tidak dikenal`. Pesan seperti ini bisa langsung ditampilkan ke kasir, dan saat muncul di traceback, langsung menunjuk data mana yang perlu diperiksa.',
      ),

      references(
        {
          label: 'Errors and Exceptions: Raising Exceptions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#raising-exceptions',
          source: 'Python',
        },
        {
          label: 'Errors and Exceptions: Exception Chaining',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#exception-chaining',
          source: 'Python',
        },
        {
          label: 'Errors and Exceptions: Enriching Exceptions with Notes',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#enriching-exceptions-with-notes',
          source: 'Python',
        },
        {
          label: 'The raise statement',
          href: 'https://docs.python.org/3.14/reference/simple_stmts.html#raise',
          source: 'Python',
          note: 'Bentuk class dibanding objek, re-raise, dan `from`',
        },
        {
          label: 'Built-in Exceptions: Exception context',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#exception-context',
          source: 'Python',
          note: '`__context__`, `__cause__`, dan `__suppress_context__`',
        },
        {
          label: 'TypeError',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#TypeError',
          source: 'Python',
          note: 'Pedoman memilih `TypeError` atau `ValueError`',
        },
        {
          label: 'BaseException.add_note',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#BaseException.add_note',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'exception-sendiri',
    'Membuat Exception Sendiri',
    15,
    'Membuat jenis exception sendiri dengan class satu baris, menyusun keluarga exception dengan satu induk, mengenali keluarga bawaan seperti LookupError, menulis except dari yang paling khusus, dan menurunkan exception dari ValueError supaya kode lama tetap menangkapnya.',
    [
      p(
        'Croissant Kopi Pagi selalu habis sebelum jam sepuluh. Kasir yang mengetik pesanan croissant sesudah itu seharusnya ditawari menu lain, sedangkan kasir yang salah mengetik kode menu seharusnya diminta mengetik ulang. Dimas ingin programnya menanggapi kedua keadaan itu dengan cara berbeda, tetapi exception bawaan yang tersedia tidak ada yang bernama stok habis.',
      ),
      p(
        'Studi kasus sub-bab 2.2 berakhir dengan masalah yang mirip, uang kurang dan ketikan yang bukan angka sama-sama `ValueError` sehingga sulit dibedakan. Sub-bab ini menjawab keduanya dengan membuat jenis exception sendiri. Untuk itu dibutuhkan `class`, yang baru dibahas tuntas di Bab 4. Di sini cukup bentuk paling sederhana, satu baris pembuka dan satu docstring, dan bentuk sesingkat itu memang lazim untuk exception.',
      ),

      terms(
        {
          term: 'exception buatan sendiri',
          meaning:
            'Jenis exception yang dibuat programmu dengan `class`, misalnya `StokHabisError`. Tutorial resmi menyebutnya user-defined exception, cara sebuah program menamai kesalahannya sendiri.',
        },
        {
          term: '`class`',
          meaning:
            'Kata kunci untuk membuat jenis objek baru. Di sub-bab ini `class` hanya dipakai dalam bentuk paling sederhana untuk exception, dan Bab 4 membahasnya secara utuh.',
        },
        {
          term: 'turunan (subclass)',
          meaning:
            'Class yang dibuat dari class lain, ditulis dengan nama induk di dalam kurung, seperti `class StokHabisError(Exception)`. Turunan mewarisi semua kemampuan induknya.',
        },
        {
          term: 'hierarki exception',
          meaning:
            'Susunan induk dan turunan di antara jenis-jenis exception. `except` dengan jenis induk ikut menangkap semua turunannya, tetapi tidak sebaliknya.',
        },
        {
          term: '`issubclass`',
          meaning:
            'Fungsi bawaan yang menjawab apakah sebuah class turunan dari class lain. `issubclass(KeyError, LookupError)` bernilai True.',
        },
        {
          term: '`Exception` dan `BaseException`',
          meaning:
            '`BaseException` adalah induk semua exception. `Exception` adalah turunannya yang menjadi induk semua exception yang bukan tanda berhenti, dan dokumentasi resmi meminta exception buatan sendiri diturunkan dari `Exception`.',
        },
      ),

      h2('1. Class satu baris sudah cukup'),
      code(
        'python',
        `
        class StokHabisError(Exception):
            """Menu yang diminta sudah habis hari ini."""


        STOK = {"Croissant": 0, "Kopi susu": 25}


        def ambil_stok(nama, jumlah):
            """Kurangi stok, atau tolak bila stoknya tidak cukup."""
            if STOK[nama] < jumlah:
                raise StokHabisError(f"{nama} tinggal {STOK[nama]}")
            STOK[nama] -= jumlah


        ambil_stok("Kopi susu", 2)
        print("Sisa kopi susu:", STOK["Kopi susu"])
        ambil_stok("Croissant", 1)
        `,
        { filename: 'stok.py' },
      ),
      code(
        'text',
        `
        $ python stok.py
        Sisa kopi susu: 23
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/stok.py", line 17, in <module>
            ambil_stok("Croissant", 1)
            ~~~~~~~~~~^^^^^^^^^^^^^^^^
          File "/home/dimas/belajar-python/stok.py", line 11, in ambil_stok
            raise StokHabisError(f"{nama} tinggal {STOK[nama]}")
        StokHabisError: Croissant tinggal 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua baris pertama membuat jenis exception baru bernama `StokHabisError`. Kata `class` membuat jenis objek baru, dan `(Exception)` sesudah namanya berarti jenis ini turunan dari `Exception`. Sebagai turunan, ia mewarisi semua kemampuan exception, yaitu bisa dimunculkan dengan `raise`, membawa pesan, tampil di traceback, dan ditangkap dengan `except`. Badan class cukup berisi docstring yang menjelaskan kapan exception ini dipakai. Tutorial resmi memakai `pass` untuk badan yang sama, dan keduanya sah karena blok tidak boleh kosong, seperti dibahas di sub-bab 3.1 Python Dasar.',
      ),
      p(
        'Baris terakhir traceback kini menulis `StokHabisError`, nama yang langsung menjelaskan masalahnya kepada siapa pun yang membacanya. Tutorial resmi menyebut kebanyakan exception diberi nama berakhiran Error, mengikuti nama exception bawaan, dan bahwa class exception biasanya dibuat sederhana. Dimas mengikuti keduanya.',
      ),
      code(
        'python',
        `
        class StokHabisError(Exception):
            """Menu yang diminta sudah habis hari ini."""


        STOK = {"Croissant": 0, "Kopi susu": 25}


        def ambil_stok(nama, jumlah):
            """Kurangi stok, atau tolak bila stoknya tidak cukup."""
            if STOK[nama] < jumlah:
                raise StokHabisError(f"{nama} tinggal {STOK[nama]}")
            STOK[nama] -= jumlah


        for nama in ["Kopi susu", "Croissant"]:
            try:
                ambil_stok(nama, 1)
                print(nama, "dicatat")
            except StokHabisError as err:
                print("Maaf,", err, "hari ini. Tawarkan menu lain.")
        `,
        { filename: 'stok.py' },
      ),
      code(
        'text',
        `
        $ python stok.py
        Kopi susu dicatat
        Maaf, Croissant tinggal 0 hari ini. Tawarkan menu lain.
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Handler `except StokHabisError` hanya menangkap stok yang habis. Kesalahan lain, misalnya nama menu yang salah ketik sehingga `STOK[nama]` memunculkan `KeyError`, tetap lolos dan terlihat sebagai traceback. Inilah keuntungan utama exception sendiri. Handler menangkap tepat satu keadaan yang ia tahu cara menanganinya, yaitu menawarkan menu lain, dan tidak menyembunyikan kesalahan yang lain.',
      ),

      h2('2. Keluarga exception dengan satu induk'),
      p(
        'Kasir Kopi Pagi punya lebih dari satu jenis kesalahan. Dimas mengumpulkan semuanya di satu modul, `kesalahan.py`, dengan satu induk bersama.',
      ),
      code(
        'python',
        `
        """Kesalahan yang bisa terjadi di kasir Kopi Pagi."""


        class KasirError(Exception):
            """Induk semua kesalahan kasir Kopi Pagi."""


        class StokHabisError(KasirError):
            """Menu yang diminta sudah habis hari ini."""


        class KodeMenuError(KasirError):
            """Kode menu tidak ada di daftar."""
        `,
        { filename: 'kesalahan.py' },
      ),
      code(
        'python',
        `
        from kesalahan import KasirError, KodeMenuError, StokHabisError

        print(issubclass(StokHabisError, KasirError))
        print(issubclass(StokHabisError, Exception))
        print(issubclass(KasirError, StokHabisError))

        for kesalahan in [StokHabisError("Croissant tinggal 0"), KodeMenuError("KP-09")]:
            try:
                raise kesalahan
            except KasirError as err:
                print(type(err).__name__, "tertangkap:", err)
        `,
        { filename: 'keluarga.py' },
      ),
      code(
        'text',
        `
        $ python keluarga.py
        True
        True
        False
        StokHabisError tertangkap: Croissant tinggal 0
        KodeMenuError tertangkap: KP-09
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ketiga class membentuk keluarga. `KasirError` turunan `Exception`, sedangkan `StokHabisError` dan `KodeMenuError` turunan `KasirError`. `issubclass` membuktikan hubungannya. `StokHabisError` turunan `KasirError` dan juga turunan `Exception`, karena turunan dari turunan tetap terhitung. Sebaliknya `KasirError` bukan turunan `StokHabisError`, karena hubungan ini hanya berlaku satu arah.',
      ),
      p(
        'Akibatnya terlihat di perulangan. Satu handler `except KasirError` menangkap kedua jenis, karena tutorial resmi menjelaskan bahwa `except` cocok dengan exception yang jenisnya class itu sendiri atau turunannya. Bagian program yang hanya perlu tahu bahwa ada kesalahan kasir cukup menangkap induknya, sedangkan bagian yang perlu bertindak berbeda menangkap turunannya satu per satu.',
      ),
      code(
        'python',
        `
        from kesalahan import StokHabisError

        raise StokHabisError("Croissant tinggal 0")
        `,
        { filename: 'lepas.py' },
      ),
      code(
        'text',
        `
        $ python lepas.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/lepas.py", line 3, in <module>
            raise StokHabisError("Croissant tinggal 0")
        kesalahan.StokHabisError: Croissant tinggal 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Exception dari modul lain yang tidak tertangkap tampil di baris terakhir traceback lengkap dengan nama modulnya, `kesalahan.StokHabisError`. Pola yang sama sudah kamu temui di sub-bab 1.5, `statistics.StatisticsError` milik modul `statistics`. Di `stok.py` tadi nama modul tidak ditulis, karena class-nya dibuat di script yang sedang dijalankan.',
      ),

      h2('3. Keluarga bawaan Python'),
      p(
        'Exception bawaan Python juga tersusun dalam keluarga. Halaman Built-in Exceptions memuat pohon lengkapnya di bagian Exception hierarchy, dan beberapa induk memang dibuat untuk ditangkap bersama turunannya.',
      ),
      code(
        'text',
        `
        >>> issubclass(KeyError, LookupError)
        True
        >>> issubclass(IndexError, LookupError)
        True
        >>> issubclass(ZeroDivisionError, ArithmeticError)
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`LookupError` adalah induk dua exception yang sering kamu temui, `KeyError` dari dict dan `IndexError` dari list. Dokumentasinya menyebut `LookupError` sebagai induk exception yang muncul saat kunci atau posisi yang dipakai tidak sah. `ArithmeticError` adalah induk `ZeroDivisionError` dan exception hitungan lainnya.',
      ),
      code(
        'python',
        `
        def cari(wadah, kunci):
            try:
                return wadah[kunci]
            except LookupError as err:
                return f"tidak ada, {type(err).__name__}"


        print(cari({"KP-01": 18000}, "KP-09"))
        print(cari(["Dimas", "Rina"], 5))
        `,
        { filename: 'cari.py' },
      ),
      code(
        'text',
        `
        $ python cari.py
        tidak ada, KeyError
        tidak ada, IndexError
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu `except LookupError` menangkap `KeyError` dari dict dan `IndexError` dari list, sehingga fungsi `cari` tidak perlu tahu wadah jenis apa yang diterimanya. Di puncak pohon ada `BaseException`, dengan `Exception` sebagai salah satu turunannya. `KeyboardInterrupt` dan `SystemExit` diturunkan langsung dari `BaseException`, bukan dari `Exception`. Itulah sebabnya `except Exception` tidak menangkap Ctrl-C, sedangkan `except:` kosong di sub-bab 2.1 menangkapnya.',
      ),

      h2('4. Urutan except, dari yang paling khusus'),
      code(
        'python',
        `
        from kesalahan import KasirError, KodeMenuError, StokHabisError

        for kesalahan in [KasirError(), StokHabisError(), KodeMenuError()]:
            try:
                raise kesalahan
            except StokHabisError:
                print("stok")
            except KodeMenuError:
                print("kode")
            except KasirError:
                print("kasir")
        `,
        { filename: 'urutan.py' },
      ),
      code(
        'text',
        `
        $ python urutan.py
        kasir
        stok
        kode
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ketiga exception dimunculkan bergantian, dan masing-masing ditangkap handler yang tepat. `KasirError` biasa tidak cocok dengan `except StokHabisError` maupun `except KodeMenuError`, karena induk bukan turunan anaknya, sehingga ia jatuh ke handler terakhir. Aturannya, tulis `except` dari jenis yang paling khusus di atas, lalu induknya di bawah sebagai penampung sisanya. Bagian Coba sendiri memperlihatkan akibatnya bila urutan ini dibalik.',
      ),

      h2('5. Turunan dari exception bawaan'),
      p(
        'Di studi kasus sub-bab 2.2, uang kurang dan ketikan yang bukan angka sama-sama `ValueError`. Dimas ingin uang kurang punya jenis sendiri, tetapi program lain yang sudah menulis `except ValueError` untuk `hitung_kembalian` tidak boleh rusak. Jawabannya, exception baru diturunkan dari `ValueError`, bukan dari `Exception`.',
      ),
      code(
        'python',
        `
        class UangKurangError(ValueError):
            """Uang yang diterima kurang dari total belanja."""


        def hitung_kembalian(total, dibayar):
            """Kembalian untuk pembayaran tunai."""
            if dibayar < total:
                raise UangKurangError(f"uang kurang {total - dibayar}")
            return dibayar - total


        try:
            hitung_kembalian(54000, 50000)
        except ValueError as err:
            print("Tertangkap except ValueError:", type(err).__name__, err)
        `,
        { filename: 'uang.py' },
      ),
      code(
        'text',
        `
        $ python uang.py
        Tertangkap except ValueError: UangKurangError uang kurang 4000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Handler lama `except ValueError` tetap menangkap `UangKurangError`, karena exception baru itu turunan `ValueError`. Kode baru bisa menulis `except UangKurangError` untuk menangkap tepat keadaan uang kurang, dan kode lama tidak perlu diubah sama sekali. Dokumentasi Built-in Exceptions mendorong exception baru diturunkan dari `Exception` atau salah satu turunannya, dan menyarankan hanya satu induk exception untuk setiap class, karena mewarisi dua exception bawaan sekaligus bisa menimbulkan konflik.',
      ),
      p(
        'Jadi ada dua pilihan induk yang sama-sama wajar. Turunkan dari exception bawaan yang maknanya sama, seperti `ValueError`, bila kode yang sudah ada menangkap jenis itu. Turunkan dari induk keluarga sendiri, seperti `KasirError`, bila semua kesalahan programmu perlu bisa ditangkap bersama.',
      ),

      h2('Coba sendiri'),
      p(
        'Program `urutan.py` di bagian 4 ditulis ulang dengan urutan `except` dibalik, induknya di atas. Tebak tiga baris yang dicetak.',
      ),
      code(
        'python',
        `
        from kesalahan import KasirError, KodeMenuError, StokHabisError

        for kesalahan in [KasirError(), StokHabisError(), KodeMenuError()]:
            try:
                raise kesalahan
            except KasirError:
                print("kasir")
            except StokHabisError:
                print("stok")
            except KodeMenuError:
                print("kode")
        `,
        { filename: 'urutan.py' },
      ),
      code(
        'text',
        `
        $ python urutan.py
        kasir
        kasir
        kasir
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ketiganya mencetak kasir. Python memeriksa `except` dari atas, dan `except KasirError` cocok untuk induk maupun kedua turunannya, sehingga dua handler di bawahnya tidak pernah dijalankan. Tutorial resmi memberi contoh yang sama dengan class B, C, dan D. Python tidak memberi peringatan apa pun untuk handler yang tidak pernah tercapai, jadi urutannya harus kamu jaga sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        'Exception sendiri cukup dibuat dengan class satu baris yang diturunkan dari `Exception`, dengan docstring atau `pass` sebagai badannya.',
        'Nama exception sebaiknya berakhiran Error, dan exception dari modul lain tampil di traceback lengkap dengan nama modulnya.',
        '`except` dengan jenis induk ikut menangkap semua turunannya, seperti `LookupError` untuk `KeyError` dan `IndexError`.',
        'Tulis `except` dari jenis paling khusus di atas, karena Python berhenti di handler pertama yang cocok tanpa peringatan.',
        'Menurunkan dari exception bawaan seperti `ValueError` membuat kode lama tetap menangkap exception yang baru.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menyatukan semuanya di program pesanan. Kode yang tidak ada di menu dan stok yang habis butuh tanggapan berbeda dari kasir. Yang pertama meminta kasir mengetik ulang, dan yang kedua menawarkan menu lain kepada pelanggan.',
      ),
      code(
        'python',
        `
        from kesalahan import KodeMenuError, StokHabisError

        MENU = {"KP-01": ("Kopi susu", 18000), "MK-02": ("Croissant", 20000)}
        STOK = {"KP-01": 25, "MK-02": 0}


        def pesan(kode, jumlah):
            """Kurangi stok dan kembalikan subtotal pesanan."""
            if kode not in MENU:
                raise KodeMenuError(f"kode {kode} tidak ada di menu")
            nama, harga = MENU[kode]
            if STOK[kode] < jumlah:
                raise StokHabisError(f"{nama} tinggal {STOK[kode]}")
            STOK[kode] -= jumlah
            return harga * jumlah


        total = 0
        while True:
            kode = input("Kode menu: ").strip().upper()
            if kode == "SELESAI":
                break
            try:
                total += pesan(kode, 1)
            except KodeMenuError as err:
                print("Ketik ulang,", err)
            except StokHabisError as err:
                print("Tawarkan menu lain,", err)
            else:
                print("Dicatat")
        print("Total:", total)
        `,
        { filename: 'pesan.py' },
      ),
      code(
        'text',
        `
        $ python pesan.py
        Kode menu: kp-01
        Dicatat
        Kode menu: KP-09
        Ketik ulang, kode KP-09 tidak ada di menu
        Kode menu: MK-02
        Tawarkan menu lain, Croissant tinggal 0
        Kode menu: selesai
        Total: 18000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Fungsi `pesan` tidak mencetak apa pun dan tidak tahu ada kasir. Ia hanya memunculkan exception yang namanya menjelaskan masalahnya, dan perulangan di bawahnya yang memutuskan tanggapan untuk setiap jenis. Blok `else` dari sub-bab 2.1 mencetak `Dicatat` hanya bila pesanan berhasil, dan `try` hanya menjaga panggilan `pesan`. Bila kelak Bu Rina menambah aturan baru, misalnya batas pembelian per pelanggan, Dimas cukup menambah satu turunan `KasirError` di `kesalahan.py` beserta satu `except` di sini.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        >>> class StokHabisError: pass
        ...
        >>> raise StokHabisError("Croissant tinggal 0")
        Traceback (most recent call last):
          File "<python-input-1>", line 1, in <module>
            raise StokHabisError("Croissant tinggal 0")
                  ~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^
        TypeError: StokHabisError() takes no arguments
        >>> raise StokHabisError
        Traceback (most recent call last):
          File "<python-input-2>", line 1, in <module>
            raise StokHabisError
        TypeError: exceptions must derive from BaseException
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Lupa menulis `(Exception)` membuat `StokHabisError` menjadi class biasa. Pesan pertama belum menyinggung exception sama sekali, karena class biasa yang belum dilengkapi apa pun tidak menerima argumen, sehingga `StokHabisError("Croissant tinggal 0")` sudah gagal sebelum `raise` sempat bekerja. Tanpa pesan, yang muncul adalah `TypeError` dari sub-bab 2.2, karena class itu bukan turunan `BaseException`. Kedua pesan diperbaiki dengan cara yang sama, menambahkan `(Exception)`.',
      ),
      code(
        'python',
        `
        from kesalahan import StokHabisError

        STOK = {"Croissant": 0, "Kopi susu": 25}


        def ambil_stok(nama, jumlah):
            """Kurangi stok, atau tolak bila stoknya tidak cukup."""
            if STOK[nama] < jumlah:
                raise StokHabisError(f"{nama} tinggal {STOK[nama]}")
            STOK[nama] -= jumlah


        for nama in ["Kopi susu", "Croissant"]:
            try:
                ambil_stok(nama, 1)
                print(nama, "dicatat")
            except StokHabis:
                print("Tawarkan menu lain")
        `,
        { filename: 'salah_nama.py' },
      ),
      code(
        'text',
        `
        $ python salah_nama.py
        Kopi susu dicatat
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/salah_nama.py", line 15, in <module>
            ambil_stok(nama, 1)
            ~~~~~~~~~~^^^^^^^^^
          File "/home/dimas/belajar-python/salah_nama.py", line 9, in ambil_stok
            raise StokHabisError(f"{nama} tinggal {STOK[nama]}")
        kesalahan.StokHabisError: Croissant tinggal 0

        During handling of the above exception, another exception occurred:

        Traceback (most recent call last):
          File "/home/dimas/belajar-python/salah_nama.py", line 17, in <module>
            except StokHabis:
                   ^^^^^^^^^
        NameError: name 'StokHabis' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Run ini membingungkan karena putaran pertama berhasil. Salah ketiknya ada di baris `except StokHabis:`, tetapi nama sesudah `except` baru dievaluasi saat ada exception yang sedang dicarikan handler-nya. Selama Kopi susu masih ada, baris itu tidak pernah dievaluasi. Saat Croissant habis, Python mengevaluasi nama `StokHabis` dan gagal. Language reference menjelaskan bahwa exception dari baris `except` membatalkan pencarian handler, sehingga hasilnya dua traceback berantai seperti di sub-bab 2.2. Bug seperti ini hanya ketahuan bila jalur exception-nya pernah dijalankan, alasan studi kasus sub-bab 2.1 sengaja menguji ketikan yang aneh-aneh.',
      ),
      code(
        'python',
        `
        class StokHabisError(BaseException):
            """Menu yang diminta sudah habis hari ini."""


        try:
            raise StokHabisError("Croissant tinggal 0")
        except Exception as err:
            print("Tertangkap:", err)
        `,
        { filename: 'turunan_base.py' },
      ),
      code(
        'text',
        `
        $ python turunan_base.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/turunan_base.py", line 6, in <module>
            raise StokHabisError("Croissant tinggal 0")
        StokHabisError: Croissant tinggal 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Exception yang diturunkan dari `BaseException` lolos dari `except Exception`, karena ia bukan turunan `Exception`. Dokumentasi resmi menyebut `BaseException` tidak dimaksudkan untuk diturunkan langsung oleh class buatan pengguna. Turunan langsungnya disediakan untuk keadaan yang memang harus menghentikan program, seperti `KeyboardInterrupt`. Ganti induknya menjadi `Exception`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`TypeError: StokHabisError() takes no arguments`',
            'Class lupa diturunkan dari `Exception`',
            'Tulis `class StokHabisError(Exception)`',
          ],
          [
            "`NameError: name 'StokHabis' is not defined` sesudah `During handling`",
            'Nama di baris `except` salah ketik, baru ketahuan saat exception terjadi',
            'Perbaiki namanya, lalu uji jalur exception-nya',
          ],
          [
            'Exception lolos dari `except Exception`',
            'Class diturunkan dari `BaseException`',
            'Turunkan dari `Exception`',
          ],
          [
            'Handler untuk turunan tidak pernah dijalankan',
            '`except` untuk induknya ditulis lebih dulu',
            'Pindahkan `except` yang paling khusus ke atas',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi nama exception tanpa akhiran Error, seperti `StokHabis`',
            'Namanya lebih pendek',
            'Tidak langsung terbaca sebagai exception, padahal tutorial resmi menyebut akhiran Error sebagai kebiasaan',
          ],
          [
            'Membuat satu class exception untuk setiap fungsi',
            'Semuanya jadi sangat spesifik',
            'Pemanggil harus menangkap belasan jenis yang tanggapannya sama',
          ],
          [
            'Menurunkan dari dua exception bawaan sekaligus',
            'Ingin tertangkap oleh dua jenis `except`',
            'Dokumentasi resmi memperingatkan konflik di antara keduanya',
          ],
          [
            'Menyimpan data penting hanya di teks pesan',
            'Pesannya sudah lengkap',
            'Pemanggil yang butuh angkanya terpaksa memotong-motong teks',
          ],
        ],
      ),
      p(
        'Baris kedua sering terjadi setelah seseorang baru mengenal exception sendiri. Ukurannya sederhana. Buat jenis baru hanya bila ada pemanggil yang perlu bertindak berbeda untuk keadaan itu. Uang kurang dan stok habis lolos ukuran ini karena kasir menanggapi keduanya dengan cara yang berbeda. Kode menu yang diketik dengan huruf kecil tidak, karena cukup diubah dengan `.upper()`.',
      ),
      callout(
        'info',
        'Class dibahas tuntas di Bab 4',
        'Sub-bab ini sengaja memakai class dalam bentuk paling sederhana. Bab 4 membahas class secara utuh, termasuk cara memberi exception atribut sendiri, misalnya nama menu dan sisa stok sebagai angka, sehingga pemanggil tidak perlu membaca keduanya dari teks pesan.',
      ),

      references(
        {
          label: 'Errors and Exceptions: User-defined Exceptions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#user-defined-exceptions',
          source: 'Python',
          note: 'Turunan `Exception` dan kebiasaan akhiran Error',
        },
        {
          label: 'Errors and Exceptions: Handling Exceptions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#handling-exceptions',
          source: 'Python',
          note: 'Contoh class B, C, dan D tentang urutan `except`',
        },
        {
          label: 'Built-in Exceptions: Exception hierarchy',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#exception-hierarchy',
          source: 'Python',
        },
        {
          label: 'Built-in Exceptions: Inheriting from built-in exceptions',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#inheriting-from-built-in-exceptions',
          source: 'Python',
          note: 'Satu induk exception untuk setiap class',
        },
        {
          label: 'LookupError',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#LookupError',
          source: 'Python',
        },
        {
          label: 'issubclass',
          href: 'https://docs.python.org/3.14/builtins/functions.html#issubclass',
          source: 'Python',
        },
        {
          label: 'The try statement: except clause',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#except-clause',
          source: 'Python',
          note: 'Exception dari baris `except` membatalkan pencarian handler',
        },
      ),
    ],
  ),
  written(
    'finally-dan-exceptiongroup',
    'finally, with, dan ExceptionGroup',
    16,
    'Blok finally yang selalu dijalankan termasuk saat return dan saat exception lolos, peringatan baru Python 3.14 untuk return di dalam finally, with sebagai pembersihan yang sudah disiapkan, lalu ExceptionGroup dan except* untuk melaporkan banyak kesalahan sekaligus.',
    [
      p(
        'Menjelang tutup, Dimas menjalankan program pembagian tip untuk kasir shift pagi. Apa pun yang terjadi, kotak tip harus dikunci di akhir, bahkan bila pembagiannya gagal karena data yang salah. Di hari yang sama, Bu Rina mengirim pesanan rombongan berisi banyak baris untuk diperiksa. Pemeriksa buatan Dimas berhenti di kesalahan pertama, sehingga Bu Rina harus memperbaiki, mengirim ulang, lalu menemukan kesalahan berikutnya, berulang kali.',
      ),
      p(
        'Sub-bab ini membahas dua jawaban. Blok `finally` dan pernyataan `with` menjamin pekerjaan penutup selalu dijalankan. `ExceptionGroup` dan `except*` mengumpulkan beberapa exception lalu melaporkannya sekaligus, kemampuan yang tersedia sejak Python 3.11. Python 3.14 juga menambah satu peringatan baru di wilayah ini, dan bagian 2 menjelaskan alasannya.',
      ),

      terms(
        {
          term: '`finally`',
          meaning:
            'Blok opsional di akhir pernyataan `try` yang selalu dijalankan sebagai tugas terakhir, baik `try` berhasil, gagal, maupun keluar lewat `return`.',
        },
        {
          term: 'pembersihan (clean-up action)',
          meaning:
            'Pekerjaan penutup yang harus terjadi apa pun hasilnya, seperti menutup file atau mengunci laci. Tutorial resmi menyebut `finally` berguna untuk melepaskan sumber daya luar seperti file dan koneksi jaringan.',
        },
        {
          term: '`with`',
          meaning:
            'Pernyataan untuk objek yang membawa pembersihannya sendiri, seperti file. Tutorial resmi menyebut file yang dibuka dengan `with` selalu ditutup, walaupun terjadi masalah di tengahnya.',
        },
        {
          term: '`SyntaxWarning`',
          meaning:
            'Peringatan yang dicetak Python saat membaca kode, sebelum program dijalankan. Program tetap berjalan, tetapi ada kode yang hampir pasti tidak bekerja seperti maksud penulisnya.',
        },
        {
          term: '`ExceptionGroup`',
          meaning:
            'Exception yang membungkus beberapa exception lain sekaligus, dibuat dengan `ExceptionGroup(pesan, daftar)`. Exception di dalamnya disebut sub-exception dan tersimpan di atribut `exceptions`.',
        },
        {
          term: '`except*`',
          meaning:
            'Bentuk `except` khusus untuk exception group. Setiap `except*` mengambil sub-exception yang jenisnya cocok, dan sisanya diteruskan ke `except*` berikutnya.',
        },
      ),

      h2('1. finally selalu dijalankan'),
      code(
        'python',
        `
        def bagi_tip(tip, jumlah_kasir):
            try:
                bagian = tip // jumlah_kasir
            except ZeroDivisionError:
                print("Belum ada kasir yang tercatat")
            else:
                print("Tip tiap kasir:", bagian)
            finally:
                print("Kotak tip dikunci")


        bagi_tip(90000, 3)
        bagi_tip(90000, 0)
        bagi_tip("90000", 3)
        `,
        { filename: 'tip.py' },
      ),
      code(
        'text',
        `
        $ python tip.py
        Tip tiap kasir: 30000
        Kotak tip dikunci
        Belum ada kasir yang tercatat
        Kotak tip dikunci
        Kotak tip dikunci
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tip.py", line 14, in <module>
            bagi_tip("90000", 3)
            ~~~~~~~~^^^^^^^^^^^^
          File "/home/dimas/belajar-python/tip.py", line 3, in bagi_tip
            bagian = tip // jumlah_kasir
                     ~~~~^^~~~~~~~~~~~~~
        TypeError: unsupported operand type(s) for //: 'str' and 'int'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tiga panggilan menempuh tiga jalan yang berbeda, dan satu baris selalu muncul. Panggilan pertama berhasil, sehingga blok `else` mencetak bagian tiap kasir, lalu `finally` mengunci kotak. Panggilan kedua gagal dengan `ZeroDivisionError` yang ditangkap, lalu `finally` tetap mengunci kotak. Panggilan ketiga paling penting. Teks `"90000"` tidak bisa dibagi, `TypeError` yang muncul tidak ditangkap `except` mana pun, dan `finally` tetap dijalankan sebelum exception itu menghentikan program.',
      ),
      p(
        'Tutorial resmi menjelaskan urutannya. Bila exception tidak ditangani `except`, exception itu disimpan dulu, blok `finally` dijalankan, lalu exception dimunculkan lagi di akhir `finally`. Itulah sebabnya `Kotak tip dikunci` tercetak sebelum traceback. Di program sungguhan, `finally` dipakai untuk melepaskan sumber daya luar seperti file dan koneksi jaringan, apa pun hasil pemakaiannya.',
      ),

      h2('2. finally, return, dan peringatan Python 3.14'),
      code(
        'python',
        `
        def cek_stok(nama):
            try:
                print("Membuka gudang")
                return nama != "Croissant"
            finally:
                print("Menutup gudang")


        print(cek_stok("Kopi susu"))
        `,
        { filename: 'gudang.py' },
      ),
      code(
        'text',
        `
        $ python gudang.py
        Membuka gudang
        Menutup gudang
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`finally` juga dijalankan saat fungsi keluar lewat `return`. Nilai True sudah dihitung di baris `return`, tetapi sebelum fungsi benar-benar selesai, blok `finally` mencetak `Menutup gudang`. Baru setelah itu nilainya dikembalikan dan dicetak.',
      ),
      code(
        'python',
        `
        STOK = {"Kopi susu": 25}


        def ada_stok(nama):
            try:
                return STOK[nama] > 0
            finally:
                return True


        print(ada_stok("Kopi susu"))
        print(ada_stok("Matcha"))
        `,
        { filename: 'telan.py' },
      ),
      code(
        'text',
        `
        $ python telan.py
        /home/dimas/belajar-python/telan.py:8: SyntaxWarning: 'return' in a 'finally' block
          return True
        True
        True
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ada dua masalah di sini. Pertama, Matcha tidak ada di `STOK`, sehingga `STOK[nama]` seharusnya memunculkan `KeyError`. Tetapi `return True` di blok `finally` membuang exception itu, dan fungsi menjawab bahwa Matcha tersedia. Language reference menjelaskan bahwa `return`, `break`, atau `continue` di dalam `finally` membuang exception yang sedang disimpan. Kedua, `return` di `finally` juga menimpa nilai `return` dari blok `try`, sehingga fungsi ini selalu menjawab True apa pun stoknya.',
      ),
      p(
        'Karena perilaku ini membingungkan, Python 3.14 mulai mencetak `SyntaxWarning` untuk `return`, `break`, dan `continue` yang keluar dari blok `finally`, aturan baru dari PEP 765. Peringatannya muncul saat Python membaca kode, sebelum baris pertama dijalankan, dan menunjuk file serta nomor barisnya. Python 3.11 menjalankan fungsi yang sama tanpa peringatan apa pun dan tetap menjawab True untuk Matcha, terbukti dengan menjalankannya. Perbaikannya, jangan menaruh `return` di `finally`, dan biarkan `finally` hanya berisi pekerjaan penutup.',
      ),

      h2('3. with, pembersihan yang sudah disiapkan'),
      p(
        'Menutup file adalah pekerjaan penutup yang paling sering dibutuhkan. Tutorial resmi menyebut beberapa objek sudah membawa pembersihannya sendiri, dan file salah satunya. Pernyataan `with` menjalankan pembersihan itu secara otomatis. Bab 3 membahas file secara tuntas, dan contoh di sini hanya memperlihatkan jaminannya.',
      ),
      code(
        'python',
        `
        try:
            with open("tip.txt", "w") as f:
                f.write("Tip shift pagi\\n")
                f.write(90000)
        except TypeError as err:
            print("Gagal menulis:", err)
        print("File sudah ditutup:", f.closed)
        `,
        { filename: 'tulis_tip.py' },
      ),
      code(
        'text',
        `
        $ python tulis_tip.py
        Gagal menulis: write() argument must be str, not int
        File sudah ditutup: True
        $ cat tip.txt
        Tip shift pagi
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`open("tip.txt", "w")` membuka file untuk ditulis, dan `as f` memberi nama objek file-nya. Baris kedua di dalam `with` gagal karena `write` hanya menerima string, bukan angka 90000. Exception itu keluar dari blok `with`, tetapi sebelumnya file sudah ditutup, terbukti dari `f.closed` yang bernilai True. Baris yang sempat ditulis juga tersimpan, seperti diperlihatkan `cat`. Tanpa `with`, Dimas harus menulis `f.close()` sendiri di blok `finally`, dan `with` adalah cara yang lebih ringkas untuk jaminan yang sama.',
      ),

      h2('4. ExceptionGroup, beberapa kesalahan sekaligus'),
      p(
        'Kembali ke pesanan rombongan Bu Rina. Pemeriksa yang berhenti di kesalahan pertama memaksa Bu Rina bolak-balik. Tutorial resmi menyebut keadaan seperti ini, yaitu saat lebih baik melanjutkan pemeriksaan dan mengumpulkan beberapa error daripada berhenti di exception pertama. Untuk itu Python menyediakan `ExceptionGroup`.',
      ),
      code(
        'python',
        `
        MENU = {"KP-01": 18000, "KP-03": 22000, "MK-02": 20000}


        def periksa_baris(kode, jumlah):
            """Tolak satu baris pesanan yang tidak sah."""
            if kode not in MENU:
                raise KeyError(kode)
            if jumlah < 1:
                raise ValueError(f"jumlah {kode} harus minimal 1, bukan {jumlah}")


        def periksa_pesanan(pesanan):
            """Periksa semua baris, lalu laporkan semua masalahnya sekaligus."""
            masalah = []
            for nomor, (kode, jumlah) in enumerate(pesanan, start=1):
                try:
                    periksa_baris(kode, jumlah)
                except (KeyError, ValueError) as err:
                    err.add_note(f"baris ke-{nomor}")
                    masalah.append(err)
            if masalah:
                raise ExceptionGroup("pesanan rombongan tidak sah", masalah)


        pesanan = [("KP-01", 2), ("KP-09", 1), ("MK-02", 0), ("KP-03", 3)]
        periksa_pesanan(pesanan)
        `,
        { filename: 'validasi.py' },
      ),
      code(
        'text',
        `
        $ python validasi.py
          + Exception Group Traceback (most recent call last):
          |   File "/home/dimas/belajar-python/validasi.py", line 26, in <module>
          |     periksa_pesanan(pesanan)
          |     ~~~~~~~~~~~~~~~^^^^^^^^^
          |   File "/home/dimas/belajar-python/validasi.py", line 22, in periksa_pesanan
          |     raise ExceptionGroup("pesanan rombongan tidak sah", masalah)
          | ExceptionGroup: pesanan rombongan tidak sah (2 sub-exceptions)
          +-+---------------- 1 ----------------
            | Traceback (most recent call last):
            |   File "/home/dimas/belajar-python/validasi.py", line 17, in periksa_pesanan
            |     periksa_baris(kode, jumlah)
            |     ~~~~~~~~~~~~~^^^^^^^^^^^^^^
            |   File "/home/dimas/belajar-python/validasi.py", line 7, in periksa_baris
            |     raise KeyError(kode)
            | KeyError: 'KP-09'
            | baris ke-2
            +---------------- 2 ----------------
            | Traceback (most recent call last):
            |   File "/home/dimas/belajar-python/validasi.py", line 17, in periksa_pesanan
            |     periksa_baris(kode, jumlah)
            |     ~~~~~~~~~~~~~^^^^^^^^^^^^^^
            |   File "/home/dimas/belajar-python/validasi.py", line 9, in periksa_baris
            |     raise ValueError(f"jumlah {kode} harus minimal 1, bukan {jumlah}")
            | ValueError: jumlah MK-02 harus minimal 1, bukan 0
            | baris ke-3
            +------------------------------------
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap baris diperiksa di `try`-nya sendiri. Exception yang tertangkap diberi catatan nomor baris dengan `add_note` dari sub-bab 2.2, lalu disimpan di list `masalah`, dan pemeriksaan berlanjut ke baris berikutnya. Setelah semua baris diperiksa, isi list dibungkus `ExceptionGroup` lalu dimunculkan sekali. Baris `if masalah` penting, karena pesanan yang bersih tidak boleh memunculkan apa pun. Pola mengumpulkan lalu memunculkan ini sama dengan contoh di tutorial resmi.',
      ),
      p(
        'Traceback exception group punya bentuk sendiri. Bagian paling atas adalah traceback group itu, diakhiri `ExceptionGroup: pesanan rombongan tidak sah (2 sub-exceptions)`. Di bawahnya, setiap sub-exception mendapat kotak bernomor berisi traceback-nya sendiri, jenis dan pesannya, lalu catatannya. Sekali baca, Bu Rina tahu baris ke-2 memakai kode yang tidak ada dan baris ke-3 berjumlah nol.',
      ),

      h2('5. except* memilah isi group'),
      code(
        'python',
        `
        MENU = {"KP-01": 18000, "KP-03": 22000, "MK-02": 20000}


        def periksa_baris(kode, jumlah):
            """Tolak satu baris pesanan yang tidak sah."""
            if kode not in MENU:
                raise KeyError(kode)
            if jumlah < 1:
                raise ValueError(f"jumlah {kode} harus minimal 1, bukan {jumlah}")


        def periksa_pesanan(pesanan):
            """Periksa semua baris, lalu laporkan semua masalahnya sekaligus."""
            masalah = []
            for nomor, (kode, jumlah) in enumerate(pesanan, start=1):
                try:
                    periksa_baris(kode, jumlah)
                except (KeyError, ValueError) as err:
                    err.add_note(f"baris ke-{nomor}")
                    masalah.append(err)
            if masalah:
                raise ExceptionGroup("pesanan rombongan tidak sah", masalah)


        pesanan = [("KP-01", 2), ("KP-09", 1), ("MK-02", 0), ("KP-03", 3)]
        try:
            periksa_pesanan(pesanan)
        except* KeyError as grup:
            for err in grup.exceptions:
                print("Kode tidak dikenal:", err, err.__notes__)
        except* ValueError as grup:
            for err in grup.exceptions:
                print("Jumlah salah:", err, err.__notes__)
        `,
        { filename: 'validasi.py' },
      ),
      code(
        'text',
        `
        $ python validasi.py
        Kode tidak dikenal: 'KP-09' ['baris ke-2']
        Jumlah salah: jumlah MK-02 harus minimal 1, bukan 0 ['baris ke-3']
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`except*` bekerja pada isi group, bukan pada group-nya. Language reference menjelaskan bahwa setiap `except*` memisahkan sub-exception yang jenisnya cocok, menjalankan bloknya dengan nama sesudah `as` menunjuk group kecil berisi sub-exception itu, lalu meneruskan sisanya ke `except*` berikutnya. Karena itu kedua blok dijalankan, satu untuk `KeyError` dan satu untuk `ValueError`, berbeda dengan `except` biasa yang paling banyak menjalankan satu handler.',
      ),
      p(
        "Dua detail di keluaran perlu diperhatikan. Pertama, `grup.exceptions` berisi tuple sub-exception, dan setiap sub-exception masih membawa catatannya di `__notes__`. Kedua, `KeyError` tercetak dengan tanda kutip, `'KP-09'`, sedangkan pesan `ValueError` tercetak tanpa kutip. Teks sebuah `KeyError` menampilkan kunci yang dicarinya lengkap dengan kutip, sama seperti baris terakhir traceback di bagian 4.",
      ),

      h2('Coba sendiri'),
      p(
        'Group berikut berisi `KeyError` dan `ValueError`, tetapi hanya ada `except*` untuk `KeyError`. Tebak apa yang terjadi pada `ValueError`.',
      ),
      code(
        'python',
        `
        try:
            raise ExceptionGroup("dua masalah", [KeyError("KP-09"), ValueError("jumlah 0")])
        except* KeyError:
            print("kode ditangani")
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        kode ditangani
          + Exception Group Traceback (most recent call last):
          |   File "/home/dimas/belajar-python/coba.py", line 2, in <module>
          |     raise ExceptionGroup("dua masalah", [KeyError("KP-09"), ValueError("jumlah 0")])
          | ExceptionGroup: dua masalah (1 sub-exception)
          +-+---------------- 1 ----------------
            | ValueError: jumlah 0
            +------------------------------------
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Blok `except* KeyError` mengambil `KeyError` dan mencetak kode ditangani. `ValueError` tidak cocok dengan `except*` mana pun, dan language reference menyebut sub-exception yang tidak tertangani dimunculkan lagi sebagai group. Perhatikan pesannya, kini `(1 sub-exception)`, karena hanya `ValueError` yang tersisa. Sub-exception yang tidak ditangani tidak pernah hilang diam-diam.',
      ),

      h2('Rangkuman'),
      ul(
        '`finally` selalu dijalankan sebagai tugas terakhir `try`, termasuk saat exception tidak tertangkap dan saat fungsi keluar lewat `return`.',
        'Jangan menulis `return`, `break`, atau `continue` di dalam `finally`, karena ketiganya membuang exception yang sedang terjadi. Python 3.14 memperingatkannya dengan `SyntaxWarning`.',
        '`with` menjamin file ditutup walaupun terjadi exception di tengah blok.',
        '`ExceptionGroup(pesan, daftar)` melaporkan beberapa exception sekaligus. Kumpulkan dulu, lalu munculkan hanya bila list-nya berisi.',
        '`except*` mengambil sub-exception yang jenisnya cocok, beberapa `except*` bisa dijalankan untuk satu group, dan sisanya dimunculkan lagi.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina mengirim daftar harga baru dalam bentuk teks, satu baris untuk setiap menu dengan format kode, koma, lalu harga. Aturannya, harga harus kelipatan 500 supaya kembalian mudah, dan daftar baru hanya boleh dipakai bila semua barisnya benar. Daftar yang setengah benar lebih berbahaya daripada tidak diganti sama sekali.',
      ),
      code(
        'python',
        `
        HARGA_BARU = ["KP-01,19000", "KP-03,22.500", "MK-02,21250", "KP-05"]


        def baca_harga(baris):
            """Ubah satu baris KODE,HARGA menjadi pasangan kode dan harga."""
            kode, teks = baris.split(",")
            harga = int(teks)
            if harga % 500 != 0:
                raise ValueError(f"harga {kode} {harga} bukan kelipatan 500")
            return kode, harga


        def baca_semua(daftar):
            """Baca semua baris. Bila ada yang salah, laporkan semuanya sekaligus."""
            hasil, masalah = {}, []
            for nomor, baris in enumerate(daftar, start=1):
                try:
                    kode, harga = baca_harga(baris)
                except ValueError as err:
                    err.add_note(f"baris ke-{nomor}, {baris}")
                    masalah.append(err)
                else:
                    hasil[kode] = harga
            if masalah:
                raise ExceptionGroup("daftar harga ditolak", masalah)
            return hasil


        try:
            harga = baca_semua(HARGA_BARU)
        except* ValueError as grup:
            print(len(grup.exceptions), "baris perlu diperbaiki:")
            for err in grup.exceptions:
                print(" ", err.__notes__[0], "|", err)
        else:
            print("Harga baru dipakai:", harga)
        `,
        { filename: 'harga_baru.py' },
      ),
      code(
        'text',
        `
        $ python harga_baru.py
        3 baris perlu diperbaiki:
          baris ke-2, KP-03,22.500 | invalid literal for int() with base 10: '22.500'
          baris ke-3, MK-02,21250 | harga MK-02 21250 bukan kelipatan 500
          baris ke-4, KP-05 | not enough values to unpack (expected 2, got 1)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ketiga kesalahan berasal dari tiga tempat berbeda. Baris ke-2 gagal di `int()` karena titik ribuan, baris ke-3 gagal di aturan kelipatan 500 milik Dimas, dan baris ke-4 gagal saat unpacking karena tidak ada koma. Ketiganya `ValueError`, jadi satu `except* ValueError` menangkap seluruh group. Bu Rina mendapat satu laporan berisi semua yang harus diperbaiki, lengkap dengan nomor dan isi barisnya dari catatan.',
      ),
      p(
        'Harga lama tetap dipakai, karena `baca_semua` tidak pernah mengembalikan hasil setengah jadi dan blok `else` hanya dijalankan bila tidak ada exception. Setelah Bu Rina memperbaiki ketiga barisnya, dengan menghapus titik, membulatkan harga, dan membuang baris yang belum lengkap, pemeriksaan yang sama meloloskannya.',
      ),
      code(
        'python',
        `
        HARGA_BARU = ["KP-01,19000", "KP-03,22500", "MK-02,21500"]


        def baca_harga(baris):
            """Ubah satu baris KODE,HARGA menjadi pasangan kode dan harga."""
            kode, teks = baris.split(",")
            harga = int(teks)
            if harga % 500 != 0:
                raise ValueError(f"harga {kode} {harga} bukan kelipatan 500")
            return kode, harga


        def baca_semua(daftar):
            """Baca semua baris. Bila ada yang salah, laporkan semuanya sekaligus."""
            hasil, masalah = {}, []
            for nomor, baris in enumerate(daftar, start=1):
                try:
                    kode, harga = baca_harga(baris)
                except ValueError as err:
                    err.add_note(f"baris ke-{nomor}, {baris}")
                    masalah.append(err)
                else:
                    hasil[kode] = harga
            if masalah:
                raise ExceptionGroup("daftar harga ditolak", masalah)
            return hasil


        try:
            harga = baca_semua(HARGA_BARU)
        except* ValueError as grup:
            print(len(grup.exceptions), "baris perlu diperbaiki:")
            for err in grup.exceptions:
                print(" ", err.__notes__[0], "|", err)
        else:
            print("Harga baru dipakai:", harga)
        `,
        { filename: 'harga_baru.py' },
      ),
      code(
        'text',
        `
        $ python harga_baru.py
        Harga baru dipakai: {'KP-01': 19000, 'KP-03': 22500, 'MK-02': 21500}
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        try:
            raise ExceptionGroup("pesanan", [KeyError("KP-09")])
        except* KeyError:
            print("kode salah")
        except ValueError:
            print("jumlah salah")
        `,
        { filename: 'campur.py' },
      ),
      code(
        'text',
        `
        $ python campur.py
          File "/home/dimas/belajar-python/campur.py", line 5
            except ValueError:
            ^^^^^^
        SyntaxError: cannot have both 'except' and 'except*' on the same 'try'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu pernyataan `try` hanya boleh memakai `except` atau `except*`, tidak keduanya, dan language reference menyatakannya terang-terangan. Pakai `except*` bila yang ditangani adalah exception group, dan `except` untuk exception biasa.',
      ),
      code(
        'python',
        `
        try:
            raise ExceptionGroup("pesanan rombongan tidak sah", [KeyError("KP-09")])
        except KeyError:
            print("kode salah")
        `,
        { filename: 'biasa.py' },
      ),
      code(
        'text',
        `
        $ python biasa.py
          + Exception Group Traceback (most recent call last):
          |   File "/home/dimas/belajar-python/biasa.py", line 2, in <module>
          |     raise ExceptionGroup("pesanan rombongan tidak sah", [KeyError("KP-09")])
          | ExceptionGroup: pesanan rombongan tidak sah (1 sub-exception)
          +-+---------------- 1 ----------------
            | KeyError: 'KP-09'
            +------------------------------------
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Handler `except KeyError` tidak menangkap group yang berisi `KeyError`, karena yang dimunculkan adalah `ExceptionGroup`, dan `ExceptionGroup` bukan turunan `KeyError`. Pakai `except* KeyError` untuk mengambil isinya. `except ExceptionGroup` atau `except Exception` juga menangkapnya, tetapi sebagai satu group utuh.',
      ),
      code(
        'python',
        `
        masalah = []
        raise ExceptionGroup("pesanan rombongan tidak sah", masalah)
        `,
        { filename: 'kosong.py' },
      ),
      code(
        'text',
        `
        $ python kosong.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kosong.py", line 2, in <module>
            raise ExceptionGroup("pesanan rombongan tidak sah", masalah)
                  ~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        ValueError: second argument (exceptions) must be a non-empty sequence
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`ExceptionGroup` menolak list kosong. Kesalahan ini muncul bila baris `if masalah` terlupa, dan justru terjadi pada data yang bersih, karena list kosong berarti tidak ada masalah. Jenisnya `ValueError`, bukan `ExceptionGroup`, sehingga mudah disangka kesalahan data. Munculkan group hanya bila list-nya berisi.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`SyntaxWarning: 'return' in a 'finally' block`",
            '`return` di `finally` membuang exception dan menimpa nilai kembalian',
            'Pindahkan `return` keluar dari `finally`',
          ],
          [
            "`SyntaxError: cannot have both 'except' and 'except*' on the same 'try'`",
            'Satu `try` mencampur dua bentuk handler',
            'Pakai salah satu bentuk saja',
          ],
          [
            'Group lolos dari `except KeyError`',
            '`ExceptionGroup` bukan turunan `KeyError`',
            'Pakai `except* KeyError`',
          ],
          [
            '`ValueError: second argument (exceptions) must be a non-empty sequence`',
            'Group dibuat dari list kosong',
            'Periksa `if masalah` sebelum `raise`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menaruh kode yang hanya boleh jalan bila berhasil di `finally`',
            '`finally` terasa seperti bagian penutup biasa',
            'Kode itu ikut jalan saat gagal. Tempatnya di blok `else`',
          ],
          [
            'Menutup file dengan `f.close()` di akhir blok',
            'File memang tertutup bila semuanya lancar',
            'Exception di tengah blok melewati baris itu, dan file tetap terbuka',
          ],
          [
            'Memakai `ExceptionGroup` untuk satu kesalahan',
            'Terlihat lebih modern',
            'Pemanggil terpaksa memakai `except*`, padahal exception biasa sudah cukup',
          ],
          [
            'Berhenti di kesalahan pertama saat memeriksa data kiriman orang lain',
            'Kodenya paling sederhana',
            'Pengirim harus memperbaiki dan mengirim ulang berkali-kali',
          ],
        ],
      ),
      p(
        'Baris kedua menjelaskan kenapa `with` lebih disukai. `f.close()` di akhir blok hanya dijalankan bila semua baris sebelumnya berhasil, padahal pembersihan paling dibutuhkan justru saat ada yang gagal. Bagian 3 membuktikan `with` tetap menutup file walaupun `write` gagal di tengah jalan.',
      ),
      callout(
        'info',
        'ExceptionGroup akan muncul lagi',
        'Tutorial resmi menyebut exception group sering ditemui di framework concurrency, saat beberapa tugas yang berjalan bersamaan gagal sekaligus. Kategori Python Mahir bertemu lagi dengan `ExceptionGroup` dan `except*` saat membahas asyncio.',
      ),

      references(
        {
          label: 'Errors and Exceptions: Defining Clean-up Actions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#defining-clean-up-actions',
          source: 'Python',
          note: 'Urutan `finally` saat exception dan saat `return`',
        },
        {
          label: 'Errors and Exceptions: Predefined Clean-up Actions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#predefined-clean-up-actions',
          source: 'Python',
          note: '`with` dan file yang selalu ditutup',
        },
        {
          label: 'The try statement: finally clause',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#finally-clause',
          source: 'Python',
        },
        {
          label: "What's New In Python 3.14: PEP 765",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html#whatsnew314-finally-syntaxwarning',
          source: 'Python',
          note: '`SyntaxWarning` untuk `return`, `break`, dan `continue` di `finally`',
        },
        {
          label: 'Errors and Exceptions: Raising and Handling Multiple Unrelated Exceptions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html#raising-and-handling-multiple-unrelated-exceptions',
          source: 'Python',
        },
        {
          label: 'Built-in Exceptions: Exception groups',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#exception-groups',
          source: 'Python',
        },
        {
          label: 'The try statement: except* clause',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#except-star',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'logging',
    'logging, Catatan Program yang Bisa Diatur',
    15,
    'Memakai logging alih-alih print untuk catatan program, lima level dengan WARNING sebagai bawaan, basicConfig untuk level dan format, satu logger untuk setiap modul lewat getLogger(__name__), mencatat ke file, dan logger.exception untuk exception yang ditangani tanpa menghentikan program.',
    [
      p(
        'Seminggu lalu Dimas memburu bug diskon dengan menaburkan `print` di mana-mana, misalnya `print("DEBUG total", total)`. Bug-nya beres, tetapi dua baris `print` terlupa, dan pagi ini struk pelanggan ikut memuat tulisan DEBUG total 120000. Di hari yang sama Bu Rina bertanya transaksi mana saja yang ditolak kemarin. Program kasir menangani exception dengan rapi sejak sub-bab 2.1, tetapi tidak ada jejak yang tertinggal sama sekali.',
      ),
      p(
        'Kedua masalah itu dijawab modul `logging` dari standard library. Sub-bab ini membahas perbedaan `logging` dengan `print`, lima level catatan, pengaturan lewat `basicConfig`, satu logger untuk setiap modul, mencatat ke file, dan `logger.exception` yang menjadi pasangan alami `try` dan `except`. Sesuai janji sub-bab 2.1, di sinilah exception yang sengaja tidak menghentikan program tetap meninggalkan jejak.',
      ),

      terms(
        {
          term: 'logging',
          meaning:
            'Pencatatan kejadian selama program berjalan, lewat modul `logging` dari standard library. Setiap catatan punya pesan dan tingkat kepentingan, dan programmu bisa mengatur catatan mana yang ditampilkan serta ke mana dikirim.',
        },
        {
          term: 'level',
          meaning:
            'Tingkat kepentingan sebuah catatan. Lima level baku dari yang paling ringan adalah DEBUG, INFO, WARNING, ERROR, dan CRITICAL, dan level bawaannya WARNING.',
        },
        {
          term: 'logger',
          meaning:
            'Objek yang dipakai kode untuk menulis catatan, dibuat dengan `logging.getLogger(nama)`. Logging HOWTO menyarankan satu logger untuk setiap modul dengan nama `__name__`.',
        },
        {
          term: 'root logger',
          meaning:
            'Logger induk semua logger, tertulis root di keluaran. Fungsi seperti `logging.warning()` yang dipanggil langsung dari modulnya menulis lewat logger ini.',
        },
        {
          term: '`basicConfig`',
          meaning:
            'Fungsi untuk mengatur logging sekali di awal program, seperti level, format baris, dan file tujuan.',
        },
        {
          term: 'handler',
          meaning:
            'Bagian logging yang mengirim catatan ke tujuannya, misalnya layar atau file. `basicConfig` membuatkan satu handler untukmu, jadi sub-bab ini tidak perlu membuatnya sendiri.',
        },
        {
          term: 'stderr',
          meaning:
            'Saluran keluaran khusus untuk pesan diagnosa, terpisah dari stdout yang dipakai `print`. Keduanya tampil di terminal, tetapi bisa dipisahkan, misalnya saat keluaran program dialihkan ke file.',
        },
      ),

      h2('1. Catatan pertama dan level bawaan'),
      code(
        'python',
        `
        import logging

        logging.warning("Stok croissant tinggal 2")
        logging.info("Pesanan KP-01 dicatat")
        print("Struk dicetak")
        `,
        { filename: 'log_awal.py' },
      ),
      code(
        'text',
        `
        $ python log_awal.py
        WARNING:root:Stok croissant tinggal 2
        Struk dicetak
        $ python log_awal.py > struk.txt
        WARNING:root:Stok croissant tinggal 2
        $ cat struk.txt
        Struk dicetak
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua hal terlihat dari run pertama. Catatan WARNING tampil dengan format bawaan, yaitu level, nama logger, lalu pesan, dipisah titik dua. Nama `root` berarti catatan ditulis lewat root logger, karena dipanggil langsung dari modul `logging`. Catatan INFO tidak tampil sama sekali. Logging HOWTO menjelaskan bahwa level bawaannya WARNING, sehingga tanpa pengaturan lain hanya catatan WARNING ke atas yang dicatat.',
      ),
      p(
        'Run kedua memperlihatkan perbedaan terpenting dengan `print`. Tanda `>` mengalihkan stdout ke file `struk.txt`, tempat `print` menulis. Catatan logging tetap muncul di layar karena `logging` menulis ke stderr, saluran terpisah untuk pesan diagnosa, dan struk di file bersih dari catatan apa pun. Bila Dimas memakai `logging` sejak awal, tulisan DEBUG tidak akan pernah masuk ke struk pelanggan.',
      ),
      table(
        ['Level', 'Nilai', 'Kapan dipakai menurut Logging HOWTO'],
        [
          [
            '`DEBUG`',
            '10',
            'Informasi rinci yang biasanya hanya dibutuhkan saat mencari penyebab masalah',
          ],
          ['`INFO`', '20', 'Konfirmasi bahwa semuanya berjalan seperti seharusnya'],
          [
            '`WARNING`',
            '30',
            'Sesuatu yang tidak terduga terjadi atau akan menjadi masalah, tetapi program masih bekerja',
          ],
          ['`ERROR`', '40', 'Masalah yang lebih serius membuat program gagal mengerjakan sesuatu'],
          [
            '`CRITICAL`',
            '50',
            'Kesalahan serius yang mungkin membuat program tidak bisa terus berjalan',
          ],
        ],
      ),

      h2('2. basicConfig, level dan format'),
      code(
        'python',
        `
        import logging

        logging.basicConfig(level=logging.DEBUG, format="%(levelname)s %(name)s: %(message)s")
        logger = logging.getLogger(__name__)

        logger.debug("Menghitung diskon untuk total %s", 120000)
        logger.info("Pesanan KP-01 dicatat")
        logger.warning("Stok croissant tinggal %s", 2)
        `,
        { filename: 'log_level.py' },
      ),
      code(
        'text',
        `
        $ python log_level.py
        DEBUG __main__: Menghitung diskon untuk total 120000
        INFO __main__: Pesanan KP-01 dicatat
        WARNING __main__: Stok croissant tinggal 2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`basicConfig` dipanggil sekali di awal program. `level=logging.DEBUG` menurunkan ambang batasnya, sehingga semua level ditampilkan. `format` menentukan susunan setiap baris, dengan `%(levelname)s` untuk level, `%(name)s` untuk nama logger, dan `%(message)s` untuk pesannya. Daftar lengkap kode seperti ini ada di dokumentasi LogRecord attributes, termasuk `%(asctime)s` untuk waktu kejadian, yang di Logging HOWTO tercetak seperti `2010-12-12 11:41:42,612`.',
      ),
      p(
        'Baris `logger = logging.getLogger(__name__)` membuat logger bernama sama dengan modulnya. Script yang dijalankan langsung bernama `__main__`, nama yang sama dengan pembahasan `if __name__` di praktik sub-bab 5.6 Python Dasar, sehingga keluarannya menulis `__main__`. Perhatikan juga cara memasukkan angka ke pesan. Alih-alih f-string, pesannya memakai `%s` dan nilainya ditulis sebagai argumen berikutnya. Logging HOWTO menyebut gaya ini dipertahankan demi kompatibilitas, dan menjelaskan bahwa penyusunan pesan ditunda sampai benar-benar dibutuhkan. Catatan DEBUG yang tidak ditampilkan tidak pernah disusun teksnya.',
      ),

      h2('3. Satu logger untuk setiap modul'),
      p(
        'Logging HOWTO menyarankan setiap modul yang mencatat memakai logger-nya sendiri, dibuat di tingkat modul dengan nama `__name__`. Nama logger lalu mengikuti nama modul, sehingga asal setiap catatan langsung terlihat. Dimas memindahkan catatan hitungan diskon ke modul `diskon.py`, dengan aturan diskon yang sama dengan sub-bab 5.6 Python Dasar.',
      ),
      code(
        'python',
        `
        """Aturan diskon member Kopi Pagi."""

        import logging

        logger = logging.getLogger(__name__)


        def persen_diskon(total, member):
            """Persen diskon member menurut tingkat total belanja."""
            if not member:
                return 0
            if total >= 200000:
                persen = 15
            elif total >= 100000:
                persen = 10
            elif total >= 50000:
                persen = 5
            else:
                persen = 0
            logger.debug("Total %s untuk member, diskon %s persen", total, persen)
            return persen
        `,
        { filename: 'diskon.py' },
      ),
      code(
        'python',
        `
        import logging

        from diskon import persen_diskon

        logging.basicConfig(level=logging.DEBUG, format="%(levelname)s %(name)s: %(message)s")
        logger = logging.getLogger(__name__)

        total = 120000
        persen = persen_diskon(total, True)
        logger.info("Struk total %s, diskon %s persen", total, persen)
        `,
        { filename: 'kasir_log.py' },
      ),
      code(
        'text',
        `
        $ python kasir_log.py
        DEBUG diskon: Total 120000 untuk member, diskon 10 persen
        INFO __main__: Struk total 120000, diskon 10 persen
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Catatan DEBUG kini bertanda `diskon`, nama modul tempat ia ditulis, dan catatan INFO bertanda `__main__`. Modul `diskon` sendiri tidak memanggil `basicConfig`. Ia hanya menulis catatan, dan program utama yang memutuskan catatan mana yang ditampilkan serta ke mana dikirim.',
      ),
      code(
        'python',
        `
        import logging

        from diskon import persen_diskon

        logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s: %(message)s")
        logger = logging.getLogger(__name__)

        total = 120000
        persen = persen_diskon(total, True)
        logger.info("Struk total %s, diskon %s persen", total, persen)
        `,
        { filename: 'kasir_log.py' },
      ),
      code(
        'text',
        `
        $ python kasir_log.py
        INFO __main__: Struk total 120000, diskon 10 persen
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu kata diganti, `DEBUG` menjadi `INFO`, dan catatan hitungan diskon hilang dari layar tanpa satu baris pun di `diskon.py` disentuh. Inilah jawaban untuk masalah Dimas di awal sub-bab. Catatan untuk mencari bug boleh tetap tinggal di kode sebagai DEBUG, lalu dimatikan lewat pengaturan, bukan dihapus satu per satu seperti `print`.',
      ),
      p(
        'Pembagian tugas ini juga yang diminta Logging HOWTO untuk library. Modul yang akan dipakai program lain sebaiknya tidak menulis ke root logger dan tidak memasang handler sendiri, karena pengaturan logging adalah hak program yang memakainya.',
      ),

      h2('4. Mencatat ke file'),
      code(
        'python',
        `
        import logging

        logging.basicConfig(
            filename="kasir.log",
            encoding="utf-8",
            level=logging.INFO,
            format="%(levelname)s %(name)s: %(message)s",
        )
        logger = logging.getLogger(__name__)

        logger.info("Shift pagi dibuka")
        logger.warning("Stok croissant tinggal 2")
        print("Kasir siap")
        `,
        { filename: 'log_file.py' },
      ),
      code(
        'text',
        `
        $ python log_file.py
        Kasir siap
        $ python log_file.py
        Kasir siap
        $ cat kasir.log
        INFO __main__: Shift pagi dibuka
        WARNING __main__: Stok croissant tinggal 2
        INFO __main__: Shift pagi dibuka
        WARNING __main__: Stok croissant tinggal 2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`filename` membuat `basicConfig` menulis ke file alih-alih ke layar, dan `encoding="utf-8"` memastikan huruf apa pun tersimpan dengan benar. Layar hanya menampilkan `Kasir siap` dari `print`. Program dijalankan dua kali, dan `kasir.log` berisi empat baris. Logging HOWTO menjelaskan bahwa catatan dari run berikutnya ditambahkan di akhir file. Bila setiap run harus mulai dari file kosong, tambahkan `filemode="w"`, dengan akibat catatan run sebelumnya hilang.',
      ),

      h2('5. logger.exception di dalam except'),
      p(
        'Sub-bab 2.1 memperingatkan handler yang hanya berisi `pass`, karena kesalahan hilang tanpa jejak. Kadang program memang harus jalan terus, misalnya kasir yang melewati satu baris pesanan yang rusak. Untuk keadaan itu Logging HOWTO menyarankan `error`, `exception`, atau `critical` milik logger, sedangkan kesalahan yang harus menghentikan pekerjaan tetap dilaporkan dengan memunculkan exception.',
      ),
      code(
        'python',
        `
        import logging

        logging.basicConfig(format="%(levelname)s %(name)s: %(message)s")
        logger = logging.getLogger(__name__)

        total = 0
        for teks in ["2", "dua", "1"]:
            try:
                total += int(teks) * 18000
            except ValueError:
                logger.exception("Jumlah %r dilewati", teks)
        print("Total:", total)
        `,
        { filename: 'log_exception.py' },
      ),
      code(
        'text',
        `
        $ python log_exception.py
        ERROR __main__: Jumlah 'dua' dilewati
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/log_exception.py", line 9, in <module>
            total += int(teks) * 18000
                     ~~~^^^^^^
        ValueError: invalid literal for int() with base 10: 'dua'
        Total: 54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        "`logger.exception` menulis catatan berlevel ERROR, lalu menambahkan traceback exception yang sedang ditangani di bawahnya. Program tidak berhenti, total tetap dihitung dari dua baris yang sah, dan jejak lengkap baris yang dilewati tersimpan. `%r` menampilkan nilainya lengkap dengan tanda kutip, seperti `'dua'` di keluaran. Dokumentasi resmi menyebut `exception` hanya boleh dipanggil dari dalam handler, dan bagian Saat error-nya muncul memperlihatkan alasannya.",
      ),

      h2('Coba sendiri'),
      p('Tebak baris yang tampil dari program berikut sebelum melihat hasilnya.'),
      code(
        'python',
        `
        import logging

        logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
        logger = logging.getLogger(__name__)

        logger.debug("satu")
        logger.info("dua")
        logger.warning("tiga")
        logger.error("empat")
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python coba.py
        INFO dua
        WARNING tiga
        ERROR empat
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Level INFO berarti INFO dan semua yang lebih tinggi ditampilkan. DEBUG bernilai 10, di bawah INFO yang bernilai 20, sehingga satu tidak tampil. Ambang batas level selalu berarti level itu sendiri beserta semua level di atasnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Pakai `print` untuk keluaran yang memang ditujukan kepada pemakai, dan `logging` untuk catatan tentang jalannya program. Catatan logging ditulis ke stderr, terpisah dari `print`.',
        'Ada lima level, dari DEBUG sampai CRITICAL, dan level bawaannya WARNING.',
        '`basicConfig` dipanggil sekali di awal program utama untuk mengatur level, format, dan file tujuan.',
        'Setiap modul memakai `logging.getLogger(__name__)` dan tidak mengatur logging sendiri.',
        'Di dalam `except`, `logger.exception` mencatat pesan beserta traceback tanpa menghentikan program.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin tahu transaksi mana yang ditolak tanpa harus berdiri di samping kasir. Dimas menggabungkan `UangKurangError` dari sub-bab 2.3 dengan catatan ke file `transaksi.log`. Layar kasir tetap ringkas, sedangkan rincian alasannya tersimpan di file untuk dibaca saat tutup toko.',
      ),
      code(
        'python',
        `
        import logging


        class UangKurangError(ValueError):
            """Uang yang diterima kurang dari total belanja."""


        logging.basicConfig(
            filename="transaksi.log",
            encoding="utf-8",
            level=logging.INFO,
            format="%(levelname)s %(name)s: %(message)s",
        )
        logger = logging.getLogger(__name__)


        def hitung_kembalian(total, dibayar):
            """Kembalian untuk pembayaran tunai."""
            if dibayar < total:
                raise UangKurangError(f"uang kurang {total - dibayar}")
            return dibayar - total


        TRANSAKSI = [(54000, 100000), (36000, 30000), (22000, 22000)]
        for nomor, (total, dibayar) in enumerate(TRANSAKSI, start=1):
            try:
                kembali = hitung_kembalian(total, dibayar)
            except UangKurangError as err:
                logger.warning("Transaksi %s ditolak, %s", nomor, err)
                print(f"Transaksi {nomor} ditolak")
            else:
                logger.info("Transaksi %s selesai, kembalian %s", nomor, kembali)
                print(f"Transaksi {nomor} kembalian {kembali}")
        `,
        { filename: 'transaksi.py' },
      ),
      code(
        'text',
        `
        $ python transaksi.py
        Transaksi 1 kembalian 46000
        Transaksi 2 ditolak
        Transaksi 3 kembalian 0
        $ cat transaksi.log
        INFO __main__: Transaksi 1 selesai, kembalian 46000
        WARNING __main__: Transaksi 2 ditolak, uang kurang 6000
        INFO __main__: Transaksi 3 selesai, kembalian 0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Layar kasir hanya menampilkan hasil singkat setiap transaksi, karena itu yang dibutuhkan kasir saat antrean panjang. File log menyimpan alasannya, termasuk kekurangan 6.000 di transaksi kedua yang tidak pernah tampil di layar. Penolakan dicatat sebagai WARNING dan transaksi biasa sebagai INFO, sehingga kelak Bu Rina cukup menyaring baris WARNING untuk melihat semua masalah hari itu. Exception ditangani dengan rapi, dan jejaknya tetap ada.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        import logging

        logging.basicConfig(format="%(levelname)s %(name)s: %(message)s")
        logger = logging.getLogger(__name__)

        logger.warning("Stok %s tinggal %d", "croissant", "dua")
        print("Program tetap berjalan")
        `,
        { filename: 'argumen_salah.py' },
      ),
      code(
        'text',
        `
        $ python argumen_salah.py
        --- Logging error ---
        Traceback (most recent call last):
          File "/usr/local/lib/python3.14/logging/__init__.py", line 1151, in emit
            msg = self.format(record)
          File "/usr/local/lib/python3.14/logging/__init__.py", line 999, in format
            return fmt.format(record)
                   ~~~~~~~~~~^^^^^^^^
          File "/usr/local/lib/python3.14/logging/__init__.py", line 712, in format
            record.message = record.getMessage()
                             ~~~~~~~~~~~~~~~~~^^
          File "/usr/local/lib/python3.14/logging/__init__.py", line 400, in getMessage
            msg = msg % self.args
                  ~~~~^~~~~~~~~~~
        TypeError: %d format: a real number is required, not str
        Call stack:
          File "/home/dimas/belajar-python/argumen_salah.py", line 6, in <module>
            logger.warning("Stok %s tinggal %d", "croissant", "dua")
        Message: 'Stok %s tinggal %d'
        Arguments: ('croissant', 'dua')
        Program tetap berjalan
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Format `%d` meminta angka, tetapi argumennya teks `"dua"`. Kesalahan ini baru ketahuan saat catatan disusun di dalam modul `logging`, dan hasilnya bukan exception yang menghentikan program. Logging HOWTO menjelaskan bahwa logging sengaja menelan exception yang terjadi saat mencatat, supaya kesalahan pencatatan tidak menghentikan aplikasi, lalu mencetak laporan `--- Logging error ---` ke stderr. Path di traceback bagian atas berbeda di laptopmu. Baca bagian `Call stack` untuk menemukan baris pemanggilnya, lalu bagian `Message` dan `Arguments` untuk melihat pasangan yang tidak cocok. Baris terakhir membuktikan programnya tidak berhenti.',
      ),
      code(
        'python',
        `
        import logging

        logging.basicConfig(level="debug")
        `,
        { filename: 'level_teks.py' },
      ),
      code(
        'text',
        `
        $ python level_teks.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/level_teks.py", line 3, in <module>
            logging.basicConfig(level="debug")
            ~~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^
          File "/usr/local/lib/python3.14/logging/__init__.py", line 2129, in basicConfig
            root.setLevel(level)
            ~~~~~~~~~~~~~^^^^^^^
          File "/usr/local/lib/python3.14/logging/__init__.py", line 1500, in setLevel
            self.level = _checkLevel(level)
                         ~~~~~~~~~~~^^^^^^^
          File "/usr/local/lib/python3.14/logging/__init__.py", line 210, in _checkLevel
            raise ValueError("Unknown level: %r" % level)
        ValueError: Unknown level: 'debug'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Level boleh ditulis sebagai teks, tetapi namanya harus huruf besar, sehingga `"debug"` tidak dikenal. Pakai konstanta `logging.DEBUG`, atau ubah teksnya dengan `.upper()` lebih dulu, seperti contoh Logging HOWTO untuk level yang dibaca dari command line.',
      ),
      code(
        'python',
        `
        import logging

        logging.warning("Shift pagi dibuka")
        logging.basicConfig(level=logging.DEBUG, format="%(levelname)s %(message)s")
        logging.debug("Menghitung diskon")
        `,
        { filename: 'telat.py' },
      ),
      code(
        'text',
        `
        $ python telat.py
        WARNING:root:Shift pagi dibuka
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Program ini tidak menampilkan error apa pun, dan justru itu masalahnya. Catatan DEBUG tidak muncul, dan format baru tidak dipakai. Fungsi `logging.warning` di baris 3 otomatis memanggil `basicConfig` dengan pengaturan bawaan karena belum ada handler, dan dokumentasi resmi menyebut `basicConfig` tidak melakukan apa pun bila root logger sudah punya handler. Panggil `basicConfig` sebelum catatan pertama, sesuai pesan Logging HOWTO, atau tambahkan `force=True` bila memang harus mengganti pengaturan yang sudah ada.',
      ),
      code(
        'python',
        `
        import logging

        logging.exception("Pembayaran gagal")
        `,
        { filename: 'luar.py' },
      ),
      code(
        'text',
        `
        $ python luar.py
        ERROR:root:Pembayaran gagal
        NoneType: None
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`logging.exception` di luar blok `except` tetap mencatat pesannya, tetapi tidak ada exception yang bisa ditampilkan, sehingga yang muncul `NoneType: None`. Baris aneh itu tanda bahwa `exception` dipanggil di tempat yang salah. Untuk kesalahan yang tidak berasal dari exception, pakai `error`.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`--- Logging error ---` lalu program tetap jalan',
            'Argumen tidak cocok dengan `%s` atau `%d` di pesan',
            'Cocokkan argumen dengan bagian `Message` dan `Arguments` di laporannya',
          ],
          [
            "`ValueError: Unknown level: 'debug'`",
            'Nama level ditulis huruf kecil',
            'Pakai `logging.DEBUG`, atau `.upper()` lebih dulu',
          ],
          [
            'Level dan format dari `basicConfig` diabaikan',
            'Sudah ada catatan sebelum `basicConfig` dipanggil',
            'Panggil `basicConfig` paling awal, atau pakai `force=True`',
          ],
          [
            '`NoneType: None` di bawah catatan ERROR',
            '`exception` dipanggil di luar blok `except`',
            'Pakai `error` di luar handler',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `print` untuk catatan diagnosa',
            'Paling cepat ditulis',
            'Catatan bercampur dengan keluaran untuk pemakai dan harus dihapus satu per satu',
          ],
          [
            'Memanggil `basicConfig` di modul yang di-import',
            'Modulnya jadi langsung siap pakai',
            'Pengaturan program utama diabaikan karena handler sudah terpasang lebih dulu',
          ],
          [
            'Menulis pesan dengan f-string, seperti `logger.debug(f"total {total}")`',
            'Gaya f-string lebih akrab',
            'Teksnya selalu disusun walaupun catatannya tidak ditampilkan',
          ],
          [
            'Memakai `logger.warn`',
            'Muncul di contoh lama di internet',
            'Dokumentasi resmi menyebutnya usang, dan Python 3.14 mencetak `DeprecationWarning`',
          ],
        ],
      ),
      code(
        'python',
        `
        import logging

        logger = logging.getLogger(__name__)
        logger.warn("Stok croissant tinggal 2")
        `,
        { filename: 'warn.py' },
      ),
      code(
        'text',
        `
        $ python warn.py
        /home/dimas/belajar-python/warn.py:4: DeprecationWarning: The 'warn' method is deprecated, use 'warning' instead
          logger.warn("Stok croissant tinggal 2")
        Stok croissant tinggal 2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dokumentasi resmi menyebut `warn` sebagai method lama yang fungsinya sama dengan `warning`, dan meminta agar tidak dipakai. Perhatikan juga baris terakhir. Pesannya tercetak polos, tanpa level dan nama logger, karena program ini tidak mengatur logging sama sekali. Logging HOWTO menjelaskan bahwa tanpa pengaturan apa pun, catatan WARNING ke atas dikirim ke handler of last resort yang hanya mencetak pesannya ke stderr.',
      ),
      callout(
        'warning',
        'Jangan mencatat data rahasia',
        'File log dibaca banyak orang dan sering disimpan lama, misalnya oleh pemilik toko, teknisi, atau layanan penyimpanan log. Jangan pernah mencatat password, PIN, nomor kartu lengkap, atau token. Catat secukupnya untuk menelusuri masalah, seperti nomor transaksi dan alasan penolakan di studi kasus.',
      ),

      references(
        {
          label: 'Logging HOWTO: When to use logging',
          href: 'https://docs.python.org/3.14/howto/logging.html#when-to-use-logging',
          source: 'Python',
          note: '`print` dibanding `logging`, dan arti setiap level',
        },
        {
          label: 'Logging HOWTO: Logging variable data',
          href: 'https://docs.python.org/3.14/howto/logging.html#logging-variable-data',
          source: 'Python',
        },
        {
          label: 'Logging HOWTO: Logging to a file',
          href: 'https://docs.python.org/3.14/howto/logging.html#logging-to-a-file',
          source: 'Python',
          note: '`basicConfig` sebelum catatan pertama, dan `filemode`',
        },
        {
          label: 'Logging HOWTO: Configuring Logging for a Library',
          href: 'https://docs.python.org/3.14/howto/logging.html#configuring-logging-for-a-library',
          source: 'Python',
        },
        {
          label: 'Logging HOWTO: Exceptions raised during logging',
          href: 'https://docs.python.org/3.14/howto/logging.html#exceptions-raised-during-logging',
          source: 'Python',
        },
        {
          label: 'Logging HOWTO: What happens if no configuration is provided',
          href: 'https://docs.python.org/3.14/howto/logging.html#what-happens-if-no-configuration-is-provided',
          source: 'Python',
        },
        {
          label: 'logging.basicConfig',
          href: 'https://docs.python.org/3.14/library/logging.html#logging.basicConfig',
          source: 'Python',
        },
        {
          label: 'Logger.exception',
          href: 'https://docs.python.org/3.14/library/logging.html#logging.Logger.exception',
          source: 'Python',
        },
        {
          label: 'LogRecord attributes',
          href: 'https://docs.python.org/3.14/library/logging.html#logrecord-attributes',
          source: 'Python',
          note: 'Daftar kode format seperti `%(levelname)s` dan `%(asctime)s`',
        },
      ),
    ],
  ),
];
