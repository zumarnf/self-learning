import {
  callout,
  code,
  compare,
  h2,
  h3,
  p,
  references,
  table,
  terms,
  ul,
} from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Dasar — Chapter 1, five lessons.
 *
 * What Python is and how CPython runs a file, installing 3.14 on each operating system, the
 * interactive interpreter, the first script with print(), and reading a traceback. The reader has
 * never programmed, so every example is a tiny Kopi Pagi calculation that can be checked by hand.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 in the
 * uji-python:3.14 image through plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python,
 * which is why that path appears in the tracebacks. Windows and macOS installers cannot run on the
 * machine the material was written on, so their steps come only from the official documentation.
 */
export const lessons: LessonDraft[] = [
  written(
    'apa-itu-python',
    'Apa Itu Python dan Cara Kerjanya',
    18,
    'Apa yang dimaksud dengan program, apa itu Python menurut dokumentasi resminya, bagaimana interpreter mengubah kode menjadi bytecode lalu menjalankannya, cara membaca nomor versi, dan alasan materi ini memakai Python 3.14.',
    [
      p(
        'Setiap malam setelah Kopi Pagi tutup, Dimas menghitung ulang pesanan member hari itu. Ia menjumlah harga dengan kalkulator, menghitung potongan member, lalu menyalin hasilnya ke buku. Pekerjaan itu memakan setengah jam, dan minggu lalu satu angka yang salah ketik membuat seorang pelanggan menerima potongan 3.200 rupiah lebih sedikit dari haknya. Bu Rina, pemilik kedai sekaligus tante Dimas, bertanya satu hal sederhana. Kalau langkahnya selalu sama, kenapa bukan komputer yang mengerjakannya?',
      ),
      p(
        'Jawabannya adalah menulis program, yaitu daftar instruksi yang dijalankan komputer persis seperti ditulis. Jalur ini mengajarkan cara menulisnya dengan Python, dari baris pertama sampai program yang tersusun rapi, teruji, dan bisa dipasang orang lain. Sub-bab pertama ini belum memintamu memasang apa pun. Tujuannya membuatmu paham apa itu Python, apa yang terjadi saat sebuah program Python dijalankan, dan kenapa materi ini memakai Python versi 3.14.',
      ),

      terms(
        {
          term: 'program',
          meaning:
            'Daftar instruksi yang dijalankan komputer satu per satu, dari atas ke bawah. Contohnya file `struk.py` di sub-bab ini, berisi empat baris yang menghitung total pesanan tiga gelas kopi susu. Komputer tidak menebak maksud program. Ia mengerjakan persis yang tertulis, termasuk kesalahan yang tertulis.',
        },
        {
          term: 'Python',
          meaning:
            'Nama bahasa pemrograman yang diajarkan jalur ini, dibaca "pai-ton". Menurut FAQ resminya, namanya diambil dari acara komedi BBC tahun 1970-an berjudul Monty Python\'s Flying Circus, bukan dari nama ular. Kata yang sama juga dipakai untuk program yang menjalankan kode Python, sehingga "memasang Python" berarti memasang program itu.',
        },
        {
          term: 'source code (kode sumber)',
          meaning:
            'Teks program yang ditulis manusia, misalnya isi file `struk.py`. Disebut source karena dari teks inilah semua langkah berikutnya bermula. File source code Python berakhiran `.py`, dan isinya bisa dibuka dengan editor teks apa pun.',
        },
        {
          term: 'interpreter',
          meaning:
            'Program yang membaca source code Python lalu menjalankannya, dibaca "in-ter-pre-ter". Perintah `python3` di terminal memanggil interpreter ini. Saat kamu mengetik `python3 struk.py`, kamu meminta interpreter menjalankan isi file `struk.py`.',
        },
        {
          term: 'bytecode',
          meaning:
            'Bentuk antara yang dibuat interpreter dari source code sebelum dijalankan, dibaca "bait-kod". Isinya instruksi kecil seperti `LOAD_NAME` dan `BINARY_OP` yang bisa kamu intip dengan perintah `python3 -m dis`. Kamu tidak perlu membacanya untuk menulis program, tetapi mengetahui keberadaannya menjelaskan kenapa satu salah tulis di baris terakhir menggagalkan seluruh file.',
        },
        {
          term: 'CPython',
          meaning:
            'Implementasi Python resmi yang diunduh dari python.org. Huruf C di depannya menandakan interpreter ini ditulis dalam bahasa pemrograman C. Glosarium Python memakai nama ini bila perlu membedakannya dari implementasi lain. Yang kamu pasang di sub-bab 1.2 dan yang menjalankan semua contoh di jalur ini adalah CPython.',
        },
        {
          term: 'terminal',
          meaning:
            'Jendela tempat kamu mengetik perintah teks ke komputer lalu menekan Enter. Di Windows namanya Terminal atau PowerShell, di macOS aplikasi Terminal, dan di Linux biasanya juga Terminal. Semua program di jalur ini dijalankan dari terminal, dan cara membukanya dibahas di sub-bab 1.2.',
        },
        {
          term: '`$` (prompt)',
          meaning:
            'Tanda di awal baris yang menunjukkan terminal siap menerima perintah. Di contoh jalur ini, baris `$ python3 struk.py` berarti kamu mengetik `python3 struk.py` lalu menekan Enter. Tanda `$` itu sendiri tidak ikut diketik, dan di Windows tandanya biasanya berupa alamat folder yang diakhiri `>`.',
        },
      ),

      h2('1. Program pertama yang menghitung pesanan'),
      p(
        'Begini rupa program Python kecil yang menghitung harga tiga gelas kopi susu. Simpan saja dulu di kepala, karena memasang Python baru dibahas di sub-bab berikutnya.',
      ),
      code(
        'python',
        `
        harga_kopi_susu = 18000
        jumlah = 3
        total = harga_kopi_susu * jumlah
        print("Total:", total)
        `,
        { filename: 'struk.py' },
      ),
      code(
        'text',
        `
        $ python3 struk.py
        Total: 54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baca programnya seperti membaca catatan. Baris pertama menyimpan angka 18000 dengan nama `harga_kopi_susu`. Baris kedua menyimpan angka 3 dengan nama `jumlah`. Baris ketiga mengalikan keduanya, karena tanda bintang `*` di Python berarti kali, lalu menyimpan hasilnya dengan nama `total`. Baris keempat menampilkan tulisan `Total:` diikuti isi `total` ke layar. Kamu belum perlu memahami setiap tanda di sini. Bab 2 membahas nama, angka, dan teks satu per satu.',
      ),
      p(
        'Kotak kedua adalah tampilan terminal. Baris berawalan `$` adalah perintah yang diketik, yaitu meminta Python menjalankan file `struk.py`. Baris di bawahnya adalah keluaran program, yaitu apa pun yang ditampilkan program ke layar. Pola dua kotak ini dipakai di seluruh jalur, jadi biasakan membacanya dari sekarang.',
      ),
      callout(
        'info',
        'Cara membaca contoh di jalur ini',
        'Setiap kode dan setiap keluaran di jalur ini dijalankan sungguhan dengan Python 3.14.10 di Linux, di folder `/home/dimas/belajar-python`. Keluarannya disalin apa adanya dari terminal, bukan diketik ulang dari ingatan. Di Windows kamu mengetik `python` alih-alih `python3`, dan sub-bab 1.2 menjelaskan sebabnya. Alamat folder yang muncul di pesan error akan berbeda di komputermu, karena folder kerjamu sendiri berbeda.',
      ),

      h2('2. Apa itu Python'),
      p(
        'FAQ resmi Python menggambarkannya sebagai bahasa pemrograman yang interpreted, interactive, dan object-oriented. Tiga kata itu akan sering kamu temui. Interpreted berarti source code dijalankan oleh interpreter tanpa kamu perlu membuat file program terpisah lebih dulu. Interactive berarti kamu bisa mengetik satu baris dan langsung melihat hasilnya, yang dibahas di sub-bab 1.3. Object-oriented berarti setiap nilai di Python, dari angka sampai teks, adalah objek yang membawa kemampuannya sendiri, dan itu dibahas tuntas di kategori Python Menengah.',
      ),
      p(
        'FAQ yang sama menyebut Python bahasa tingkat tinggi yang serba guna. Tingkat tinggi artinya kamu menulis dengan kata dan simbol yang dekat dengan bahasa manusia, bukan dengan urutan angka yang dipahami prosesor. Serba guna artinya Python tidak dibuat untuk satu bidang saja. Ia datang bersama standard library yang besar, yaitu kumpulan modul siap pakai untuk mengolah teks, berbicara lewat protokol internet seperti HTTP, menguji dan mencatat jalannya program, sampai mengakses file dan folder. Di luar itu ada ribuan package buatan orang lain di Python Package Index. Di situs ini sendiri, Python juga menjadi bahasa jalur Data Science.',
      ),
      p(
        "Sejarahnya juga tercatat di FAQ. Guido van Rossum mulai menulis Python saat libur Natal tahun 1989, ketika bekerja di lembaga riset CWI di Belanda. Ia membutuhkan bahasa yang lebih nyaman untuk pekerjaan administrasi sistem daripada C atau skrip shell. Pada Februari 1991 ia membagikannya ke publik. Namanya dipilih karena ia sedang membaca naskah Monty Python's Flying Circus dan ingin nama yang pendek, unik, dan sedikit misterius.",
      ),
      p(
        'Supaya gambarannya lebih nyata, bayangkan program sebagai resep dan interpreter sebagai koki yang membaca resep itu lalu memasaknya langkah demi langkah. Perumpamaan ini punya batas yang penting. Koki manusia bisa menebak maksud resep yang kurang jelas, misalnya garam secukupnya. Interpreter tidak pernah menebak. Bila satu kalimat dalam resep tidak sesuai tata bahasanya, ia menolak seluruh resep sebelum menyalakan kompor. Bila semua kalimat benar tetapi isinya keliru, ia tetap memasak persis seperti tertulis.',
      ),

      h2('3. Bagaimana Python menjalankan kodemu'),
      p(
        'Saat kamu mengetik `python3 struk.py`, interpreter bekerja dalam dua langkah. Pertama, seluruh isi file diubah menjadi bytecode. Kedua, bytecode itu dijalankan instruksi demi instruksi oleh bagian interpreter yang disebut virtual machine. Glosarium Python menjelaskan kedua langkah ini. Kamu bisa melihat sendiri hasil langkah pertama dengan modul `dis` dari standard library.',
      ),
      code(
        'text',
        `
        $ python3 -m dis struk.py
          0           RESUME                   0

          1           LOAD_CONST               0 (18000)
                      STORE_NAME               0 (harga_kopi_susu)

          2           LOAD_SMALL_INT           3
                      STORE_NAME               1 (jumlah)

          3           LOAD_NAME                0 (harga_kopi_susu)
                      LOAD_NAME                1 (jumlah)
                      BINARY_OP                5 (*)
                      STORE_NAME               2 (total)

          4           LOAD_NAME                3 (print)
                      PUSH_NULL
                      LOAD_CONST               1 ('Total:')
                      LOAD_NAME                2 (total)
                      CALL                     2
                      POP_TOP
                      LOAD_CONST               2 (None)
                      RETURN_VALUE
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pilihan `-m dis` berarti jalankan modul bernama `dis`, singkatan dari disassembler, yang tugasnya menampilkan bytecode. Angka di kolom kiri adalah nomor baris di `struk.py`. Baris ketiga, `total = harga_kopi_susu * jumlah`, ternyata menjadi empat instruksi kecil. Ambil nilai `harga_kopi_susu`, ambil nilai `jumlah`, kalikan keduanya, lalu simpan hasilnya dengan nama `total`. Kamu tidak akan pernah perlu menulis bytecode, dan isinya berubah antarversi Python, jadi daftar di komputermu bisa berbeda bila versinya bukan 3.14.',
      ),
      p(
        'Glosarium Python juga menyebut perbedaan antara bahasa interpreted dan compiled sebenarnya kabur, justru karena ada langkah pembuatan bytecode ini. Yang penting bagimu adalah akibatnya. Kamu bisa menjalankan file `.py` secara langsung tanpa membuat file program terpisah, sehingga siklus ubah lalu coba menjadi sangat cepat. Harganya, program Python umumnya berjalan lebih lambat daripada program dari bahasa compiled seperti C. Akibat kedua sering mengejutkan pemula. Karena seluruh file diubah menjadi bytecode lebih dulu, satu kesalahan tulis di baris terakhir membuat baris pertama pun tidak pernah dijalankan. Sub-bab 1.5 memperlihatkannya.',
      ),
      p(
        'Glosarium Python memberi nama CPython untuk interpreter resmi dari python.org, dan menyebut implementasi lain seperti Jython dan IronPython. Bytecode yang dibuat CPython juga disimpan di file berakhiran `.pyc` supaya file yang sama lebih cepat dijalankan kali berikutnya. Kamu akan melihat file seperti itu di folder bernama `__pycache__` saat membuat modul sendiri di kategori Python Menengah.',
      ),

      h2('4. Versi Python dan cara membacanya'),
      code(
        'text',
        `
        $ python3 --version
        Python 3.14.10
        $ python3 -VV
        Python 3.14.10 (main, Oct 28 2026, 01:59:47) [GCC 14.2.0]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perintah `python3 --version` menampilkan versi interpreter yang terpasang. Dengan dua huruf V besar, `-VV`, Python juga menampilkan tanggal build dan compiler yang dipakai untuk membuatnya. Bagian dalam kurung itu akan berbeda di komputermu, sedangkan nomor versinya yang penting.',
      ),
      p(
        'FAQ Python menjelaskan nomor versi berbentuk A.B.C. Angka pertama, 3, adalah versi mayor yang hanya naik untuk perubahan sangat besar. Angka kedua, 14, adalah versi minor yang membawa fitur baru. Sejak Python 3.9, versi minor baru terbit setiap 12 bulan. Angka ketiga, 10, adalah versi micro untuk perbaikan bug, dan FAQ menjamin antarmuka tidak berubah di sepanjang satu seri perbaikan. Jadi 3.14.4 dan 3.14.10 sama-sama Python 3.14, hanya berbeda jumlah perbaikannya.',
      ),
      p(
        'Satu jebakan kecil perlu diluruskan sejak awal. Nomor versi bukan angka pecahan. 3.14 dibaca tiga titik empat belas, dan ia lebih baru daripada 3.9, karena setiap bagian dibandingkan sebagai bilangan utuh dan 14 lebih besar dari 9.',
      ),
      table(
        ['Seri', 'Status', 'Rilis pertama', 'Akhir dukungan'],
        [
          ['3.15', 'bugfix', '9 Oktober 2026', 'Oktober 2031'],
          ['3.14', 'bugfix', '7 Oktober 2025', 'Oktober 2030'],
          ['3.13', 'security', '7 Oktober 2024', 'Oktober 2029'],
          ['3.10', 'end-of-life', '4 Oktober 2021', '1 Oktober 2026'],
        ],
        'Dari halaman Status of Python versions di devguide Python, diperiksa 20 November 2026',
      ),
      p(
        'Status bugfix berarti seri itu masih menerima perbaikan bug biasa. Status security berarti hanya perbaikan keamanan. End-of-life berarti tidak diperbaiki sama sekali. Materi ini memakai Python 3.14, bukan 3.15 yang paling baru, karena dua alasan. Seri 3.15 baru berumur beberapa minggu saat materi ditulis, dan jalur Data Science di situs ini juga memakai 3.14, sehingga kamu cukup memasang satu Python untuk kedua jalur. Contoh di jalur ini belum diuji di 3.15, jadi bila kamu memakainya, sebagian pesan error mungkin tampil sedikit berbeda.',
      ),
      p(
        'Masih ada satu nama versi yang akan kamu temui di tutorial lama, yaitu Python 2. Halaman resmi Sunsetting Python 2 menyebut Python 2 tidak diperbaiki lagi sejak 1 Januari 2020, bahkan untuk masalah keamanan. Kode Python 2 sering tidak bisa dijalankan Python 3, dan bagian error di bawah memperlihatkan contohnya.',
      ),

      h2('5. Prinsip di balik Python'),
      code(
        'text',
        `
        $ python3 -c "import this"
        The Zen of Python, by Tim Peters

        Beautiful is better than ugly.
        Explicit is better than implicit.
        Simple is better than complex.
        Complex is better than complicated.
        Flat is better than nested.
        Sparse is better than dense.
        Readability counts.
        Special cases aren't special enough to break the rules.
        Although practicality beats purity.
        Errors should never pass silently.
        Unless explicitly silenced.
        In the face of ambiguity, refuse the temptation to guess.
        There should be one-- and preferably only one --obvious way to do it.
        Although that way may not be obvious at first unless you're Dutch.
        Now is better than never.
        Although never is often better than *right* now.
        If the implementation is hard to explain, it's a bad idea.
        If the implementation is easy to explain, it may be a good idea.
        Namespaces are one honking great idea -- let's do more of those!
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pilihan `-c` meminta Python menjalankan kode yang ditulis langsung di dalam tanda kutip, tanpa file. Kode `import this` memanggil modul kecil berisi The Zen of Python, kumpulan prinsip desain yang ditulis Tim Peters dan dicatat sebagai PEP 20. PEP singkatan dari Python Enhancement Proposal, dokumen resmi tempat perubahan dan prinsip Python diusulkan. PEP 20 sendiri bercanda bahwa prinsipnya ada 20, tetapi hanya 19 yang ditulis.',
      ),
      p(
        'Tiga baris akan terasa di sepanjang jalur ini. Readability counts, kode yang mudah dibaca itu penting, karena program dibaca jauh lebih sering daripada ditulis, termasuk oleh dirimu sendiri tiga bulan lagi. Errors should never pass silently, error tidak boleh lewat diam-diam, sehingga Python lebih memilih berhenti dengan pesan yang jelas daripada melanjutkan dengan hasil yang salah. In the face of ambiguity, refuse the temptation to guess, saat sesuatu ambigu, tolak godaan untuk menebak. Itu sebabnya Python menolak menjumlahkan teks `"18000"` dengan angka 2000, seperti yang akan kamu lihat di sub-bab 1.5.',
      ),

      h2('Coba sendiri'),
      p(
        'Ubah program `struk.py` supaya menghitung lima gelas Latte seharga 22.000. Tebak dulu tulisan yang muncul sebelum membaca jawabannya. Kamu baru bisa menjalankannya setelah sub-bab 1.2, jadi untuk sekarang cukup tebak di kepala.',
      ),
      code(
        'python',
        `
        harga_latte = 22000
        jumlah = 5
        total = harga_latte * jumlah
        print("Total:", total)
        `,
        { filename: 'struk.py' },
      ),
      code(
        'text',
        `
        $ python3 struk.py
        Total: 110000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Lima kali 22.000 sama dengan 110.000. Perhatikan bahwa nama `harga_kopi_susu` diganti `harga_latte`, dan nama itu harus diganti di dua tempat sekaligus, di baris pertama dan di baris ketiga. Bila hanya satu yang diganti, Python berhenti dengan error karena tidak mengenal nama yang lama. Itulah error pertama yang dibedah di bagian error di bawah.',
      ),

      h2('Rangkuman'),
      ul(
        'Program adalah daftar instruksi yang dijalankan komputer persis seperti ditulis, dan file source code Python berakhiran `.py`.',
        'Python adalah bahasa serba guna yang interpreted, interactive, dan object-oriented, dibuat Guido van Rossum mulai 1989 dan dinamai dari Monty Python.',
        'Interpreter CPython mengubah seluruh file menjadi bytecode lebih dulu, lalu menjalankannya. Satu salah tulis membuat seluruh file ditolak.',
        'Nomor versi berbentuk A.B.C, yaitu mayor, minor, dan micro. Versi 3.14 lebih baru dari 3.9, dan Python 2 tidak diperbaiki lagi sejak 2020.',
        'Jalur ini memakai Python 3.14.10. Setiap contoh dijalankan sungguhan, baris berawalan `$` adalah perintah yang kamu ketik, dan sisanya keluaran.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis program untuk pesanan member yang minggu lalu salah dihitung, yaitu dua Latte dan satu Croissant dengan potongan member 5 persen. Ia sengaja menulis setiap langkah dengan nama yang jelas, supaya Bu Rina bisa ikut membacanya.',
      ),
      code(
        'python',
        `
        # Pesanan member: 2 Latte dan 1 Croissant
        latte = 22000
        croissant = 20000
        total = 2 * latte + croissant
        diskon = total * 5 // 100
        print("Total sebelum diskon:", total)
        print("Diskon member 5 persen:", diskon)
        print("Yang dibayar:", total - diskon)
        `,
        { filename: 'pesanan.py' },
      ),
      code(
        'text',
        `
        $ python3 pesanan.py
        Total sebelum diskon: 64000
        Diskon member 5 persen: 3200
        Yang dibayar: 60800
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama yang diawali tanda pagar `#` adalah komentar, catatan untuk manusia yang diabaikan Python. Baris `diskon = total * 5 // 100` menghitung lima persen dari total. Tanda `//` adalah pembagian yang membuang pecahan, sehingga hasilnya tetap rupiah bulat, dan sub-bab 2.2 membahasnya. Hasilnya 3.200, persis jumlah yang minggu lalu terlewat saat dihitung dengan tangan.',
      ),
      p(
        'Keuntungan terbesarnya bukan kecepatan, melainkan konsistensi. Program ini akan menghitung dengan langkah yang sama setiap kali dijalankan, tanpa lelah dan tanpa salah pencet. Batasnya juga jelas. Program hanya tahu yang ditulis di dalamnya. Ia belum bisa menerima pesanan lain tanpa diubah, belum tahu bahwa potongan member bertingkat menurut total belanja, dan belum bisa dipakai kasir tanpa membuka file-nya. Bab demi bab di kategori ini menambahkan kemampuan itu satu per satu, mulai dari menerima ketikan kasir di sub-bab 2.6 sampai aturan potongan bertingkat di sub-bab 3.1.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Banyak tutorial Python di internet ditulis bertahun-tahun lalu dengan Python 2. Kode dari tutorial seperti itu sering terlihat wajar, tetapi ditolak Python 3.',
      ),
      code('text', `print "Total:", total`, { filename: 'lama.py' }),
      code(
        'text',
        `
        $ python3 lama.py
          File "/home/dimas/belajar-python/lama.py", line 1
            print "Total:", total
            ^^^^^^^^^^^^^^^^^^^^^
        SyntaxError: Missing parentheses in call to 'print'. Did you mean print(...)?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Di Python 2, `print` ditulis tanpa tanda kurung. Di Python 3, `print` adalah fungsi dan wajib diberi kurung. Pesannya sangat membantu. `SyntaxError` berarti tulisan kodenya tidak sesuai tata bahasa Python, dan bagian Did you mean print(...) menebak perbaikannya dengan benar. Barisan tanda topi `^` menunjuk bagian yang dipersoalkan. Perbaikannya `print("Total:", total)`, tetapi pelajaran yang lebih penting adalah mencari tutorial yang memakai Python 3.',
      ),
      code('python', `Print("Total:", 54000)`, { filename: 'besar.py' }),
      code(
        'text',
        `
        $ python3 besar.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/besar.py", line 1, in <module>
            Print("Total:", 54000)
            ^^^^^
        NameError: name 'Print' is not defined. Did you mean: 'print'?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Python membedakan huruf besar dan kecil di mana pun. `Print` dengan P besar adalah nama yang berbeda dari `print`, dan Python tidak mengenal nama itu. `NameError` berarti sebuah nama dipakai sebelum pernah dibuat. Python 3.14 mencari nama yang mirip dan menyarankannya. Kesalahan yang sama terjadi bila kamu mengganti `harga_kopi_susu` menjadi `harga_latte` hanya di satu tempat, seperti peringatan di bagian Coba sendiri. Cara membaca pesan sepanjang ini, termasuk baris Traceback di atasnya, dibahas tuntas di sub-bab 1.5.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`SyntaxError: Missing parentheses in call to 'print'`",
            'Kode Python 2 dari tutorial lama',
            'Tambahkan kurung, `print("Total:", total)`, lalu cari tutorial Python 3',
          ],
          [
            "`NameError: name 'Print' is not defined`",
            'Huruf besar dan kecil berbeda dari nama aslinya',
            'Tulis persis `print` dengan huruf kecil',
          ],
          [
            '`NameError` dengan nama variabel lama',
            'Nama diganti di satu baris saja',
            'Ganti nama di setiap baris yang memakainya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Belajar dari tutorial atau video lama tanpa memeriksa versinya',
            'Isinya tampak sama saja',
            'Kode Python 2 ditolak Python 3, dan fitur baru seperti saran Did you mean tidak ada di versi lama',
          ],
          [
            'Mengira 3.14 lebih lama daripada 3.9',
            'Sebagai pecahan, 3,14 memang lebih kecil dari 3,9',
            'Nomor versi dibandingkan per bagian, dan 14 lebih besar dari 9',
          ],
          [
            'Mengira Python hanya untuk data science atau AI',
            'Itu bidang Python yang paling sering dibicarakan',
            'FAQ resminya menyebut Python bahasa serba guna, dari mengolah teks dan protokol internet sampai menguji program',
          ],
          [
            'Mengira interpreter membaca dan menjalankan baris satu per satu tanpa memeriksa',
            'Namanya interpreter, dan hasilnya memang muncul baris demi baris',
            'Seluruh file diubah menjadi bytecode lebih dulu, sehingga satu salah tulis menggagalkan seluruh file',
          ],
        ],
      ),
      p(
        'Baris pertama paling merugikan, karena akibatnya tidak selalu berupa error yang jelas. Kode Python 2 yang ditolak masih mudah dikenali. Yang lebih licin adalah tutorial Python 3 versi lama yang mengajarkan cara yang kini sudah ditinggalkan, sehingga kamu belajar kebiasaan yang harus dibuang lagi. Biasakan melihat versi Python yang dipakai sebuah tutorial, dan bila ragu, cocokkan dengan dokumentasi resmi di docs.python.org yang selalu menyebut versinya di bagian atas halaman.',
      ),
      callout(
        'tip',
        'Mulai setiap sesi dengan memeriksa versi',
        'Sebelum mengikuti materi atau tutorial apa pun, jalankan `python3 --version`, atau `python --version` di Windows. Satu baris ini menjawab separuh pertanyaan kenapa kodeku berbeda dengan contohnya, dan sub-bab berikutnya memastikan jawabannya Python 3.14.',
      ),

      references(
        {
          label: 'General Python FAQ',
          href: 'https://docs.python.org/3.14/faq/general.html',
          source: 'Python',
          note: 'Apa itu Python, sejarahnya, asal namanya, dan cara membaca nomor versi',
        },
        {
          label: 'Whetting Your Appetite',
          href: 'https://docs.python.org/3.14/tutorial/appetite.html',
          source: 'Python',
          note: 'Bab pembuka tutorial resmi, alasan memakai Python',
        },
        {
          label: 'Glossary',
          href: 'https://docs.python.org/3.14/glossary.html',
          source: 'Python',
          note: 'Arti bytecode, CPython, dan interpreted',
        },
        {
          label: 'dis — Disassembler for Python bytecode',
          href: 'https://docs.python.org/3.14/library/dis.html',
          source: 'Python',
        },
        {
          label: 'PEP 20 – The Zen of Python',
          href: 'https://peps.python.org/pep-0020/',
          source: 'Python',
        },
        {
          label: 'Status of Python versions',
          href: 'https://devguide.python.org/versions/',
          source: "Python Developer's Guide",
          note: 'Status dukungan setiap seri Python',
        },
        {
          label: 'Sunsetting Python 2',
          href: 'https://www.python.org/doc/sunset-python-2/',
          source: 'python.org',
        },
      ),
    ],
  ),
  written(
    'memasang-python',
    'Memasang Python 3.14',
    15,
    'Memeriksa Python yang sudah ada, memasang Python 3.14 di Windows lewat Python install manager, di macOS lewat installer python.org, dan di Linux lewat package manager atau build dari source, lalu memastikan terminal memanggil versi yang benar.',
    [
      p(
        'Ada tiga komputer di Kopi Pagi yang akan dipakai Dimas untuk belajar. Laptop Bu Rina memakai Windows 11, laptop Dimas memakai Ubuntu 24.04, dan komputer di meja kasir cabang Bandung adalah MacBook. Dimas mengira memasang Python di ketiganya sama saja. Ternyata setiap sistem operasi punya cara sendiri, dan satu langkah yang terlewat di laptop Bu Rina diam-diam memasang versi yang berbeda dari materi ini.',
      ),
      p(
        'Sub-bab ini membahas ketiganya secara berurutan. Mulai dari memeriksa Python yang mungkin sudah terpasang, lalu memasang Python 3.14 dengan cara yang dianjurkan dokumentasi resmi untuk tiap sistem operasi, dan terakhir memastikan perintah di terminal benar-benar memanggil versi itu. Kamu cukup membaca bagian untuk sistem operasimu, tetapi bagian pertama dan terakhir berlaku untuk semua.',
      ),
      callout(
        'info',
        'Apa yang benar-benar dijalankan untuk sub-bab ini',
        'Semua langkah Linux dijalankan sungguhan di container `python:3.14-slim`, `ubuntu:24.04`, dan `ubuntu:26.04`, termasuk build Python 3.14.10 dari source di Ubuntu 24.04 sampai selesai. Pemasang untuk Windows dan macOS tidak bisa dijalankan di komputer tempat materi ini ditulis, jadi langkah keduanya hanya diambil dari dokumentasi resmi Python 3.14 dan tidak disertai keluaran.',
      ),

      terms(
        {
          term: 'PATH',
          meaning:
            'Daftar folder yang diperiksa terminal saat kamu mengetik sebuah perintah. Ketika kamu mengetik `python3`, terminal mencari program bernama python3 di folder-folder itu secara berurutan dan menjalankan yang pertama ketemu. Bila komputer punya dua Python, urutan di PATH yang menentukan mana yang terpanggil.',
        },
        {
          term: 'Python install manager',
          meaning:
            'Alat resmi untuk memasang dan mengelola Python di Windows, dianjurkan dokumentasi Python 3.14. Bisa dipasang dari aplikasi Microsoft Store atau dari halaman unduhan python.org, dan dokumentasinya menyebut keduanya identik. Setelah terpasang, ia menyediakan perintah `python`, `py`, dan `pymanager`.',
        },
        {
          term: '`py`',
          meaning:
            'Perintah dari Python install manager untuk mengelola beberapa versi Python di Windows. `py install 3.14` memasang Python 3.14, `py list` menampilkan versi yang sudah terpasang, dan `py -V:3.14 struk.py` menjalankan file dengan versi 3.14 secara khusus.',
        },
        {
          term: 'package manager',
          meaning:
            'Program yang memasang software dari gudang resmi sebuah sistem operasi Linux. Di Ubuntu namanya `apt`, misalnya `sudo apt install python3`. Versi yang disediakannya dipilih pembuat distribusi, sehingga Ubuntu 24.04 dan Ubuntu 26.04 memberi versi Python yang berbeda.',
        },
        {
          term: '`sudo`',
          meaning:
            'Singkatan dari superuser do, dibaca "su-du". Ditulis di depan perintah Linux atau macOS supaya perintah itu dijalankan dengan hak administrator, lalu terminal menanyakan password-mu. Ia hanya dibutuhkan untuk memasang software ke sistem, tidak pernah untuk menjalankan program Python milikmu sendiri.',
        },
        {
          term: 'build dari source',
          meaning:
            'Membuat interpreter Python sendiri dari source code-nya, dengan tiga langkah yang disebut dokumentasi resmi, yaitu `./configure`, `make`, dan `make altinstall`. Hasilnya program `python3.14` yang siap dipakai. Prosesnya memakan beberapa menit dan butuh sejumlah paket pendukung lebih dulu.',
        },
        {
          term: '`which` (Linux, macOS) dan `where` (Windows)',
          meaning:
            'Perintah yang menunjukkan alamat lengkap program yang akan dijalankan untuk sebuah nama. `which python3` di container uji materi ini menjawab `/usr/local/bin/python3`. Inilah cara tercepat memastikan terminal memanggil Python yang kamu pasang, bukan Python lain.',
        },
      ),

      h2('1. Buka terminal dan periksa yang sudah ada'),
      p(
        'Di Windows 11, buka menu Start lalu ketik Terminal. Di macOS, tekan Command dan spasi lalu ketik Terminal. Di Ubuntu, tekan Ctrl, Alt, dan T bersamaan. Setelah jendela terminal terbuka, ketik perintah di bawah sesuai sistem operasimu lalu tekan Enter.',
      ),
      code(
        'bash',
        `
        python3 --version     # macOS dan Linux
        python --version      # Windows
        `,
      ),
      table(
        ['Lingkungan', 'Hasil `python3 --version`'],
        [
          ['Container `python:3.14-slim`', '`Python 3.14.10`'],
          ['Container `ubuntu:24.04` setelah `apt install python3`', '`Python 3.12.3`'],
          ['Container `ubuntu:26.04` setelah `apt install python3`', '`Python 3.14.4`'],
        ],
        'Dijalankan sungguhan. Container dibuat seminimal mungkin sehingga Python harus dipasang dulu, sedangkan Ubuntu versi desktop biasanya sudah membawanya',
      ),
      p(
        'Hasilnya menentukan langkahmu. Bila terminal menjawab Python 3.14 dengan angka micro berapa pun, Python-mu sudah siap dan kamu bisa langsung ke bagian 5. Bila jawabannya 3.12 atau 3.13, baca bagian untuk sistem operasimu. Bila terminal menjawab perintahnya tidak ditemukan, Python memang belum terpasang, atau terpasang dengan nama perintah lain.',
      ),

      h2('2. Windows dengan Python install manager'),
      p(
        'Dokumentasi Python 3.14 menganjurkan Python install manager sebagai cara utama memasang Python di Windows. Pasang dari aplikasi Microsoft Store dengan menekan Install, atau unduh dari halaman unduhan python.org lalu klik dua kali file-nya. Setelah selesai, tutup terminal yang sedang terbuka lalu buka terminal baru, karena terminal membaca daftar PATH saat dibuka.',
      ),
      p(
        'Langkah berikutnya mudah terlewat. Dokumentasi menjelaskan bahwa bila belum ada satu pun versi Python terpasang dan kamu mengetik `python`, install manager otomatis memasang rilis terbaru. Saat materi ini ditulis, rilis terbaru adalah 3.15, bukan 3.14. Karena itu, perintah pertama yang kamu ketik sebaiknya meminta versi 3.14 secara khusus.',
      ),
      code(
        'bash',
        `
        py install 3.14
        py list
        python --version
        `,
      ),
      p(
        '`py install 3.14` memasang Python 3.14, `py list` menampilkan semua versi yang terpasang, dan `python --version` memastikan perintah `python` memanggil versi itu. Bila sebelumnya Python 3.15 sudah telanjur terpasang, perintah `python` akan memanggil versi terbaru yang terpasang. Kamu tetap bisa memilih 3.14 dengan `py -V:3.14`, misalnya `py -V:3.14 struk.py`.',
      ),
      p(
        'Satu hal lagi khusus Windows. Dokumentasi menyebut install manager juga menyediakan perintah `python3`, tetapi hanya untuk menampung kebiasaan pengguna Linux dan tidak dianjurkan untuk dipakai. Jadi setiap kali materi ini menulis `python3`, pengguna Windows mengetik `python`.',
      ),
      p(
        'Bila mengetik `python` justru membuka Microsoft Store atau terminal menjawab perintahnya tidak dikenal, bagian Troubleshooting di dokumentasi memberi langkahnya. Buka Start, cari Manage app execution aliases, lalu pastikan alias untuk Python (default) menyala. Bila sudah menyala, matikan lalu nyalakan lagi supaya perintahnya disegarkan.',
      ),

      h2('3. macOS dengan installer dari python.org'),
      p(
        'Untuk macOS, dokumentasi Python menganjurkan installer resmi dari halaman unduhan python.org. File-nya berakhiran `.pkg` dan berjenis universal2, artinya berjalan di Mac berprosesor Apple Silicon maupun Intel. Klik dua kali file itu, tekan Continue untuk membaca Read Me, setujui lisensinya, lalu tekan Install. macOS akan meminta password akun administrator, karena Python dipasang untuk semua pengguna Mac itu.',
      ),
      p(
        'Setelah ringkasan pemasangan muncul, ada satu langkah penutup. Buka folder Applications, masuk ke folder Python 3.14, lalu klik dua kali `Install Certificates.command`. Langkah ini memasang sertifikat root SSL, yaitu daftar penerbit sertifikat yang dipakai Python untuk memastikan ia benar-benar berbicara dengan situs yang asli saat memakai alamat https. Kamu akan membutuhkannya saat memasang package di kategori Python Menengah. Dokumentasi menyebut pemasangan selesai bila jendela terminal menampilkan Successfully installed certifi and update complete.',
      ),
      p(
        'macOS sendiri sudah membawa perintah `python3` di `/usr/bin/python3`. Dokumentasi menjelaskan versi itu biasanya lebih lama, tidak lengkap, dan disediakan untuk alat pengembang milik Apple. Jangan pernah mengubah atau menghapusnya. Kedua Python bisa hidup berdampingan, dan pilihan bawaan installer python.org memastikan perintah `python3` memanggil versi barumu. Installer itu juga memasang IDLE, editor sekaligus shell Python sederhana, di folder yang sama.',
      ),

      h2('4. Linux dengan package manager atau build dari source'),
      p(
        'Dokumentasi Python menyebut Python sudah terpasang di sebagian besar distribusi Linux dan tersedia sebagai paket di distribusi lainnya. Masalahnya, versinya ditentukan pembuat distribusi. Ubuntu 26.04 LTS sudah membawa Python 3.14, sehingga kamu cukup memastikan paketnya terpasang.',
      ),
      code(
        'bash',
        `
        sudo apt update
        sudo apt install python3
        `,
      ),
      p(
        'Ubuntu 24.04 LTS membawa Python 3.12.3. Ada dua pilihan bagi pengguna versi ini, dan keduanya sudah dicoba sungguhan.',
      ),
      h3('Pilihan pertama, belajar dengan Python 3.12'),
      p(
        'Sebagian besar kode di kategori Python Dasar berjalan sama di Python 3.12. Yang berbeda terutama pesan error dan REPL, karena keduanya banyak diperbaiki di 3.13 dan 3.14. Perbedaannya terasa justru saat kamu sedang bingung membaca error, jadi ketahui dulu seperti apa.',
      ),
      table(
        ['Yang dicoba', 'Python 3.12.3 di Ubuntu 24.04', 'Python 3.14.10'],
        [
          [
            'Salah ketik `whille jumlah > 0:`',
            '`SyntaxError: invalid syntax`, tanda topi di bawah `jumlah`',
            "`SyntaxError: invalid syntax. Did you mean 'while'?`, tanda topi di bawah `whille`",
          ],
          [
            'Mengetik `exit` di REPL',
            'Muncul pesan `Use exit() or Ctrl-D (i.e. EOF) to exit`, REPL tetap terbuka',
            'REPL langsung tertutup',
          ],
          [
            'Error di REPL',
            'Baris `File "<stdin>", line 1` tanpa potongan kodenya',
            'Baris `File "<python-input-1>", line 1` disertai baris kode dan tanda topi',
          ],
        ],
        'Dijalankan sungguhan di container `ubuntu:24.04` dan `python:3.14-slim`',
      ),
      h3('Pilihan kedua, build Python 3.14 dari source'),
      p(
        "Dokumentasi Python untuk platform Unix menyebut cara mendapatkan versi terbaru yang belum disediakan distribusimu, yaitu build dari source. Paket pendukung yang dibutuhkan diambil dari daftar di Python Developer's Guide, dan untuk Ubuntu 24.04 satu paket di daftar itu, `libmpdec-dev`, memang dicatat tidak tersedia sehingga dilewati. Urutan di bawah ini persis yang dijalankan untuk materi ini, ditambah `curl` untuk mengunduh.",
      ),
      code(
        'bash',
        `
        sudo apt update
        sudo apt install curl build-essential gdb lcov pkg-config \\
            libbz2-dev libffi-dev libgdbm-dev libgdbm-compat-dev liblzma-dev \\
            libncurses5-dev libreadline6-dev libsqlite3-dev libssl-dev \\
            lzma lzma-dev tk-dev uuid-dev zlib1g-dev libzstd-dev inetutils-inetd
        curl -O https://www.python.org/ftp/python/3.14.10/Python-3.14.10.tgz
        tar xzf Python-3.14.10.tgz
        cd Python-3.14.10
        ./configure
        make -j4
        sudo make altinstall
        `,
      ),
      p(
        'Garis miring terbalik di ujung baris berarti perintahnya berlanjut ke baris berikutnya. `tar xzf` membuka file arsip source code, `./configure` memeriksa komputermu, `make` membangun interpreter dengan `-j4` yang artinya empat pekerjaan sekaligus, dan `make altinstall` memasangnya. Di container uji, prosesnya selesai sekitar lima menit dengan tiga inti prosesor.',
      ),
      table(
        ['Pemeriksaan sesudah build', 'Hasil'],
        [
          [
            'Baris terakhir keluaran `make`',
            '`Checked 114 modules (36 built-in, 77 shared, 1 n/a on linux-x86_64, 0 disabled, 0 missing, 0 failed on import)`',
          ],
          ['`python3.14 --version`', '`Python 3.14.10`'],
          ['`python3 --version`', '`Python 3.12.3`, tidak berubah'],
          ['`which python3.14`', '`/usr/local/bin/python3.14`'],
        ],
        'Dijalankan sungguhan di container `ubuntu:24.04`, 20 November 2026',
      ),
      p(
        'Kenapa `make altinstall` dan bukan `make install`? Dokumentasi memperingatkan bahwa `make install` bisa menimpa program `python3`, sedangkan `altinstall` hanya memasang `python3.14`. Hasil di tabel membuktikannya, karena `python3` milik Ubuntu tetap 3.12.3. Konsekuensinya, setiap kali materi menulis `python3`, kamu mengetik `python3.14`. Di kategori Python Menengah kamu akan membuat virtual environment dari Python ini, dan sejak itu perintah `python` biasa sudah cukup.',
      ),

      h2('5. Pastikan terminal memanggil Python yang benar'),
      code(
        'text',
        `
        $ python3 --version
        Python 3.14.10
        $ which python3
        /usr/local/bin/python3
        $ python3 -c "print(18000 * 3)"
        54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tiga perintah ini adalah pemeriksaan akhir. Yang pertama memastikan versinya. Yang kedua menunjukkan alamat program yang terpanggil, dan di container uji alamatnya `/usr/local/bin/python3`. Di Windows, perintah padanannya `where python`. Yang ketiga menjalankan satu baris Python lewat pilihan `-c` dan membuktikan interpreter-nya bekerja. Bila ketiganya cocok dengan harapanmu, kamu siap lanjut ke sub-bab berikutnya.',
      ),
      p(
        'Bila versinya tidak sesuai harapan, hampir selalu penyebabnya PATH. Terminal menemukan Python lain lebih dulu, misalnya Python milik Apple di `/usr/bin/python3` atau Python 3.15 yang telanjur terpasang di Windows. Tutup terminal, buka yang baru, lalu ulangi pemeriksaan. Bila masih berbeda, kembali ke bagian untuk sistem operasimu.',
      ),

      h2('Coba sendiri'),
      p(
        'Jalankan ketiga perintah pemeriksaan di bagian 5 di komputermu, lalu jalankan juga perintah di bawah. Tebak dulu hasilnya, karena program ini sama dengan jawaban Coba sendiri di sub-bab 1.1.',
      ),
      code(
        'text',
        `
        $ python3 -c "print(22000 * 5)"
        110000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Lima gelas Latte seharga 22.000 berjumlah 110.000. Perhatikan tanda kutip ganda yang membungkus kode setelah `-c`. Tanda itu memberi tahu terminal bahwa seluruh tulisan di dalamnya adalah satu kesatuan yang diteruskan ke Python. Tanpa tanda kutip, terminal memecahnya di setiap spasi dan Python hanya menerima potongannya.',
      ),

      h2('Rangkuman'),
      ul(
        'Periksa dulu dengan `python3 --version`, atau `python --version` di Windows, sebelum memasang apa pun.',
        'Di Windows, pasang Python install manager lalu ketik `py install 3.14` lebih dulu, karena `python` tanpa versi terpasang otomatis memasang rilis terbaru.',
        'Di macOS, pakai installer `.pkg` dari python.org, jalankan `Install Certificates.command`, dan biarkan `python3` milik Apple apa adanya.',
        'Ubuntu 26.04 sudah membawa Python 3.14. Di Ubuntu 24.04 pilih belajar dengan 3.12 sambil menyadari perbedaan pesannya, atau build 3.14 dari source dengan `make altinstall`.',
        'Pastikan hasil akhirnya dengan `python3 --version`, `which python3`, dan `python3 -c "print(18000 * 3)"`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dua hari kemudian, Bu Rina dan Dimas membandingkan hasil di laptop masing-masing. Bu Rina mengikuti petunjuk Microsoft Store lalu langsung mengetik `python`. Dimas memakai Python 3.12 bawaan Ubuntu 24.04. Keduanya menjalankan file `ulang.py` yang sama, berisi salah ketik `whille`, dan mendapat pesan yang berbeda dengan materi.',
      ),
      compare(
        {
          title: 'Laptop Dimas, Python 3.12.3',
          lang: 'text',
          code: `
            $ python3 ulang.py
              File "/home/dimas/belajar-python/ulang.py", line 2
                whille jumlah > 0:
                       ^^^^^^
            SyntaxError: invalid syntax
          `,
        },
        {
          title: 'Materi ini, Python 3.14.10',
          lang: 'text',
          code: `
            $ python3 ulang.py
              File "/home/dimas/belajar-python/ulang.py", line 2
                whille jumlah > 0:
                ^^^^^^
            SyntaxError: invalid syntax. Did you mean 'while'?
          `,
        },
      ),
      p(
        "Di laptop Dimas, tanda topi menunjuk `jumlah`, kata yang sebenarnya tidak salah, dan tidak ada saran apa pun. Python 3.12 membaca `whille` sebagai nama biasa, lalu bingung saat bertemu nama kedua. Python 3.14 mengenali bahwa `whille` mirip kata kunci `while` dan menunjuk kata yang benar-benar salah. Perbaikan seperti ini dicatat di halaman What's New Python 3.14. Kode yang sama, pesan yang berbeda, dan bagi pemula perbedaan itu bisa berarti lima detik atau setengah jam.",
      ),
      p(
        'Laptop Bu Rina punya masalah sebaliknya. Perintah `python --version` menjawab 3.15, karena ia mengetik `python` sebelum ada versi yang terpasang. Perbaikannya dua perintah, `py install 3.14` lalu menjalankan file dengan `py -V:3.14 ulang.py`, atau menghapus 3.15 dengan `py uninstall 3.15` bila memang tidak dibutuhkan. Dimas memilih build dari source dan sejak itu mengetik `python3.14`. Pelajarannya sama untuk keduanya. Versi Python adalah bagian dari program, sama pentingnya dengan isi file-nya.',
      ),

      h2('Saat error-nya muncul'),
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
        'Di Ubuntu, perintah `python` tanpa angka memang tidak ada. Pesan ini dibuat program command-not-found milik Ubuntu, yang menyarankan dua paket. Paket pertama, `python3`, sudah kamu punya, jadi cukup ketik `python3`. Paket kedua, `python-is-python3`, membuat perintah `python` menunjuk ke `python3`. Keduanya sah, dan materi ini memakai `python3`.',
      ),
      p(
        'Di Windows, gejala yang paling sering adalah mengetik `python` lalu Microsoft Store terbuka, atau terminal menjawab perintahnya tidak dikenal. Penyebabnya biasanya alias aplikasi yang mati atau PATH yang pernah diubah. Langkah Manage app execution aliases di bagian 2 adalah perbaikan pertama yang disarankan dokumentasi. Di macOS, gejala yang perlu diwaspadai justru tanpa pesan error, yaitu `python3 --version` menjawab versi lama. Periksa dengan `which python3`, karena alamat `/usr/bin/python3` berarti terminal memanggil Python milik Apple.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`Command 'python' not found` di Ubuntu",
            'Ubuntu hanya menyediakan perintah `python3`',
            'Ketik `python3`, atau pasang `python-is-python3`',
          ],
          [
            'Mengetik `python` membuka Microsoft Store',
            'Alias aplikasi Python mati',
            'Nyalakan Python (default) di Manage app execution aliases',
          ],
          [
            '`python --version` di Windows menjawab 3.15',
            '`python` diketik sebelum ada versi terpasang',
            '`py install 3.14`, lalu `py -V:3.14` atau hapus 3.15',
          ],
          [
            '`python3 --version` di macOS menjawab versi lama',
            'Terminal memanggil `/usr/bin/python3` milik Apple',
            'Buka terminal baru, periksa dengan `which python3`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengetik `python` sebelum `py install 3.14` di Windows',
            'Dokumentasi memang menganjurkan perintah `python`',
            'Bila belum ada versi terpasang, install manager otomatis memasang rilis terbaru, yaitu 3.15',
          ],
          [
            'Menghapus Python bawaan Linux atau macOS',
            'Supaya hanya ada satu Python dan tidak bingung',
            'Sistem operasi memakainya. Di Ubuntu, program command-not-found sendiri berawalan `#!/usr/bin/python3`',
          ],
          [
            'Memakai `sudo make install` saat build dari source',
            'Itu urutan yang biasa dipakai untuk program lain',
            'Dokumentasi memperingatkan `make install` bisa menimpa `python3` milik sistem. Pakai `make altinstall`',
          ],
          [
            'Mengunduh installer Python dari situs sembarangan',
            'Hasil pencarian pertama terlihat resmi',
            'Installer palsu bisa berisi program berbahaya. Sumber yang disebut dokumentasi hanya python.org dan Microsoft Store',
          ],
        ],
      ),
      p(
        'Baris kedua paling merugikan, karena kerusakannya muncul di tempat yang tidak terduga. Baris `#!/usr/bin/python3` di awal program command-not-found berarti program itu dijalankan oleh Python milik sistem. Menghapus Python itu tidak hanya merusak program milikmu, tetapi juga alat-alat sistem yang ditulis dengan Python, termasuk alat yang justru menyarankan cara memperbaiki perintah yang hilang. Python baru selalu ditambahkan di samping Python sistem, tidak pernah menggantikannya.',
      ),
      callout(
        'warning',
        'Ambil installer hanya dari sumber resmi',
        'Dokumentasi Python hanya menyebut halaman unduhan python.org dan aplikasi Microsoft Store sebagai sumber pemasang untuk Windows dan macOS. Dokumentasi macOS juga menyebut setiap file di halaman unduhan disertai informasi integritas seperti checksum dan tanda tangan sigstore. Situs lain yang menawarkan installer Python, setinggi apa pun peringkat pencariannya, tidak perlu dipakai.',
      ),

      references(
        {
          label: 'Download Python',
          href: 'https://www.python.org/downloads/',
          source: 'python.org',
        },
        {
          label: 'Using Python on Windows',
          href: 'https://docs.python.org/3.14/using/windows.html',
          source: 'Python',
          note: 'Python install manager, perintah py, dan langkah troubleshooting',
        },
        {
          label: 'Using Python on macOS',
          href: 'https://docs.python.org/3.14/using/mac.html',
          source: 'Python',
          note: 'Installer .pkg, Install Certificates.command, dan python3 milik Apple',
        },
        {
          label: 'Using Python on Unix platforms',
          href: 'https://docs.python.org/3.14/using/unix.html',
          source: 'Python',
          note: 'Package manager dan build dari source, termasuk peringatan make install',
        },
        {
          label: 'Setup and building',
          href: 'https://devguide.python.org/getting-started/setup-building/',
          source: "Python Developer's Guide",
          note: 'Daftar paket pendukung untuk build di Ubuntu',
        },
        {
          label: 'Command line and environment',
          href: 'https://docs.python.org/3.14/using/cmdline.html',
          source: 'Python',
          note: 'Pilihan --version, -VV, dan -c',
        },
        {
          label: "What's New In Python 3.14",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html',
          source: 'Python',
          note: 'Bagian Improved error messages, termasuk saran untuk salah ketik kata kunci',
        },
      ),
    ],
  ),
  written(
    'mode-interaktif',
    'Mode Interaktif (REPL)',
    14,
    'Membuka dan menutup REPL, kenapa ekspresi langsung dijawab sedangkan pernyataan tidak, nama yang bertahan selama sesi, variabel garis bawah, baris lanjutan, dan fitur REPL baru di Python 3.13 dan 3.14.',
    [
      p(
        'Seorang pelanggan di kasir bertanya, berapa yang harus ia bayar untuk dua Latte dan satu Croissant setelah potongan member 5 persen. Dimas bisa membuat file baru, mengetik programnya, menyimpan, lalu menjalankannya. Untuk satu pertanyaan yang jawabannya hanya dibutuhkan sekali, langkah itu terlalu panjang. Kalkulator di ponsel lebih cepat, tetapi tidak bisa menyimpan angka dengan nama dan tidak menunjukkan langkahnya.',
      ),
      p(
        'Python punya mode untuk kebutuhan seperti ini. Kamu mengetik satu baris kode, Python langsung menjawab, lalu menunggu baris berikutnya. Dokumentasi menyebutnya interactive mode atau REPL. Sub-bab ini mengajarkan cara memakainya, kapan ia cocok, dan kapan justru menjebak.',
      ),

      terms(
        {
          term: 'REPL',
          meaning:
            'Singkatan dari read, eval, print, loop, dibaca "re-pel". Python membaca satu masukan, mengevaluasinya, menampilkan hasilnya, lalu mengulang dari awal. Glosarium Python menyebutnya nama lain untuk interactive interpreter shell. Kamu membukanya dengan mengetik `python3` tanpa nama file.',
        },
        {
          term: '`>>>` (primary prompt)',
          meaning:
            'Tiga tanda lebih besar yang muncul saat REPL siap menerima baris baru. Tanda ini bukan bagian dari kode. Saat menyalin contoh dari dokumentasi ke file, tanda `>>>` harus ikut dibuang, dan bagian error memperlihatkan akibatnya bila tidak.',
        },
        {
          term: '`...` (secondary prompt)',
          meaning:
            'Tiga titik yang muncul bila baris yang kamu ketik belum selesai, misalnya kurung yang belum ditutup atau baris yang diakhiri titik dua. Artinya Python masih menunggu lanjutannya. Baris kosong mengakhiri blok yang sedang diketik.',
        },
        {
          term: 'expression (ekspresi)',
          meaning:
            'Potongan kode yang menghasilkan sebuah nilai, misalnya `18000 * 3` atau `harga`. Glosarium Python menyebutnya sesuatu yang bisa dievaluasi menjadi nilai. Di REPL, setiap ekspresi yang kamu ketik langsung ditampilkan nilainya.',
        },
        {
          term: 'statement (pernyataan)',
          meaning:
            'Satu langkah dalam program. Sebagian pernyataan berupa ekspresi, sebagian lagi tidak menghasilkan nilai sama sekali, misalnya `harga = 18000`. Glosarium Python menyebut pemberian nilai seperti itu sebagai statement, bukan expression, dan karena itu REPL tidak menampilkan apa pun sesudahnya.',
        },
        {
          term: '`_` (garis bawah)',
          meaning:
            'Nama khusus di REPL yang selalu berisi hasil ekspresi terakhir yang ditampilkan. Tutorial resmi menyebutnya cara memakai Python sebagai kalkulator meja, karena hitungan bisa dilanjutkan tanpa mengetik ulang angkanya. Nama ini berubah setiap kali ekspresi baru ditampilkan.',
        },
        {
          term: 'EOF (end of file)',
          meaning:
            'Sinyal bahwa masukan sudah habis. Di REPL, mengirim EOF berarti keluar. Di Linux dan macOS caranya menekan Ctrl dan D, di Windows menekan Ctrl dan Z lalu Enter, sesuai tutorial resmi.',
        },
      ),

      h2('1. Membuka dan menutup REPL'),
      code(
        'text',
        `
        $ python3
        Python 3.14.10 (main, Oct 28 2026, 01:59:47) [GCC 14.2.0] on linux
        Type "help", "copyright", "credits" or "license" for more information.
        >>> 18000 * 3
        54000
        >>> exit
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Mengetik `python3` tanpa nama file membuka REPL. Dua baris pertama adalah salam pembuka. Isinya versi Python, tanggal build, compiler yang dipakai, dan sistem operasi, mirip hasil `python3 -VV` di sub-bab 1.1. Baris ketiga menawarkan beberapa perintah bantuan. Lalu muncul `>>>`, tanda bahwa Python menunggu ketikanmu.',
      ),
      p(
        'Untuk keluar, ketik `exit` lalu Enter. Lampiran tutorial resmi menjelaskan bahwa sejak Python 3.13, REPL bawaan menerima `exit` dan `quit` tanpa tanda kurung. Kamu juga bisa mengirim EOF, yaitu Ctrl dan D di Linux dan macOS, atau Ctrl dan Z lalu Enter di Windows. Bila salam pembuka terasa mengganggu, pilihan `-q` dari dokumentasi command line menyembunyikannya.',
      ),
      code(
        'text',
        `
        $ python3 -q
        >>> 18000 * 3
        54000
        >>> quit
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),

      h2('2. Ekspresi langsung dijawab, pernyataan tidak'),
      code(
        'text',
        `
        >>> 230000 * 15 / 100
        34500.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Lima belas persen dari 230.000 adalah 34.500. Angka di belakang titik muncul karena pembagian dengan garis miring selalu menghasilkan angka pecahan, dan sub-bab 2.2 menjelaskannya. Yang penting di sini, kamu tidak perlu menulis `print` di REPL. Setiap ekspresi yang diketik langsung ditampilkan hasilnya.',
      ),
      code(
        'text',
        `
        >>> "Kopi" + " susu"
        'Kopi susu'
        >>> print("Kopi" + " susu")
        Kopi susu
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Teks di Python ditulis di antara tanda kutip, dan tanda tambah menyambung dua teks. Perhatikan bedanya. Saat REPL menampilkan ekspresi berupa teks, tanda kutipnya ikut tampil, karena REPL menunjukkan bentuk nilai itu di dalam Python. Saat `print` yang menampilkan, tanda kutipnya hilang, karena `print` menampilkan isi teksnya untuk dibaca manusia. Tutorial resmi menyebut `print` menghasilkan keluaran yang lebih mudah dibaca. Di dalam file `.py`, hanya `print` yang menampilkan sesuatu, dan sub-bab 1.4 membahasnya.',
      ),

      h2('3. Nama bertahan selama sesi, lalu hilang'),
      code(
        'text',
        `
        >>> total = 2 * 22000 + 20000
        >>> diskon = total * 5 // 100
        >>> total - diskon
        60800
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua baris pertama adalah pernyataan yang menyimpan nilai dengan nama, sehingga REPL tidak menampilkan apa pun. Baris ketiga adalah ekspresi, dan hasilnya tampil. Nama `total` dan `diskon` tetap diingat selama REPL ini terbuka, jadi kamu bisa memakainya berkali-kali. Begitu REPL ditutup, semuanya hilang.',
      ),
      code(
        'text',
        `
        $ python3
        Python 3.14.10 (main, Oct 28 2026, 01:59:47) [GCC 14.2.0] on linux
        Type "help", "copyright", "credits" or "license" for more information.
        >>> harga = 18000
        >>> exit
        $ python3
        Python 3.14.10 (main, Oct 28 2026, 01:59:47) [GCC 14.2.0] on linux
        Type "help", "copyright", "credits" or "license" for more information.
        >>> harga
        Traceback (most recent call last):
          File "<python-input-0>", line 1, in <module>
            harga
        NameError: name 'harga' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'REPL kedua adalah sesi baru yang tidak tahu apa pun tentang sesi pertama, sehingga nama `harga` tidak dikenal. Pesan `NameError` ini sama dengan yang kamu lihat di sub-bab 1.1. Nama file di traceback-nya, `<python-input-0>`, adalah cara REPL baru menamai baris yang kamu ketik. Angka 0 berarti baris pertama di sesi itu.',
      ),
      p(
        'Untuk hitungan yang bersambung, REPL punya satu bantuan kecil. Tutorial resmi menjelaskan bahwa hasil ekspresi terakhir yang ditampilkan selalu disimpan dengan nama `_`, yaitu satu garis bawah.',
      ),
      code(
        'text',
        `
        >>> 100000 - 3 * 18000
        46000
        >>> _ // 20000
        2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pelanggan membayar 100.000 untuk tiga kopi susu, kembaliannya 46.000. Baris kedua memakai `_` yang berisi 46000 untuk menghitung berapa lembar uang dua puluh ribu yang bisa diberikan, yaitu dua lembar. Tanda `//` membagi lalu membuang pecahannya, dan sub-bab 2.2 membahasnya bersama operator hitung lain.',
      ),

      h2('4. Baris lanjutan dengan tiga titik'),
      code(
        'text',
        `
        >>> (18000 +
        ... 15000) * 2
        66000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama berakhir dengan kurung yang belum ditutup, jadi Python tahu kodenya belum selesai dan menampilkan `...` sebagai tanda menunggu lanjutan. Setelah kurung ditutup di baris kedua, ekspresinya lengkap dan dihitung. Dua gelas kopi susu ditambah dua gelas Americano berjumlah 66.000.',
      ),
      code(
        'text',
        `
        >>> for gelas in range(3):
        ...     print(gelas)
        ...
        0
        1
        2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Contoh kedua adalah perulangan, yang baru diajarkan di Bab 3. Lihat saja bentuknya. Baris yang diakhiri titik dua membuka sebuah blok, sehingga Python menunggu isi blok itu. REPL baru menambahkan empat spasi secara otomatis di awal baris isi, jadi kamu cukup mengetik `print(gelas)`. Untuk menutup blok, tekan Enter di baris kosong, dan baru setelah itu seluruh blok dijalankan. Tutorial resmi memakai pola yang sama dengan contoh pernyataan `if`.',
      ),

      h2('5. Fitur REPL di Python 3.13 dan 3.14'),
      p(
        "REPL yang kamu pakai sekarang adalah REPL baru yang menjadi bawaan sejak Python 3.13. Halaman What's New Python 3.13 dan 3.14 serta lampiran tutorial resmi mencatat kemampuannya. Kode dan keluarannya diwarnai, dan Python 3.14 menambah pewarnaan sintaks saat kamu mengetik. Kamu bisa menyunting blok beberapa baris sekaligus, dan tombol panah atas memanggil kembali baris yang pernah diketik.",
      ),
      table(
        ['Tombol atau perintah', 'Fungsinya'],
        [
          ['Panah atas dan bawah', 'Memanggil kembali baris atau blok yang pernah diketik'],
          ['Tab', 'Melengkapi nama. Sejak 3.14 juga melengkapi nama modul setelah `import`'],
          ['F1', 'Membuka penjelajah bantuan pydoc'],
          ['F2', 'Melihat riwayat ketikan tanpa keluaran dan tanpa tanda prompt'],
          ['F3', 'Paste mode untuk menempel blok kode panjang, tekan F3 lagi untuk kembali'],
          ['`exit` atau `quit`', 'Keluar tanpa perlu tanda kurung'],
        ],
        "Dari lampiran Interactive Mode tutorial resmi dan halaman What's New 3.13 dan 3.14",
      ),
      p(
        'Fitur-fitur itu hanya ada di REPL baru. Dokumentasi menyebut REPL lama tetap tersedia lewat environment variable `PYTHON_BASIC_REPL`, dan REPL lama itulah yang kamu temui di Python 3.12 atau lebih tua, seperti terlihat di tabel perbandingan sub-bab 1.2. Satu lagi, perintah `help` di REPL menampilkan dokumentasi sebuah nama, misalnya `help(len)`. Saat dicoba di Linux yang punya program penampil halaman less, teks bantuan itu dibuka di penampil, sependek apa pun isinya. Baris paling bawah layar menulis press h for help or q to quit, dan kamu kembali ke REPL dengan menekan huruf q.',
      ),

      h2('Coba sendiri'),
      p(
        'Seorang pelanggan membayar 50.000 untuk satu Latte dan satu Teh tarik seharga 12.000. Hitung kembaliannya di REPL, lalu pakai `_` untuk menghitung berapa lembar uang sepuluh ribu di dalam kembalian itu. Tebak dulu sebelum menjalankan.',
      ),
      code(
        'text',
        `
        >>> 50000 - 22000 - 12000
        16000
        >>> _ // 10000
        1
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kembaliannya 16.000, berisi satu lembar sepuluh ribu dan sisa 6.000. Ingat bahwa `_` di baris kedua berisi 16000 karena baris pertama adalah ekspresi terakhir yang ditampilkan. Bila di antaranya kamu mengetik ekspresi lain, isi `_` ikut berubah, dan studi kasus di bawah memperlihatkan akibatnya.',
      ),

      h2('Rangkuman'),
      ul(
        'REPL dibuka dengan `python3` tanpa nama file dan ditutup dengan `exit`, `quit`, atau EOF.',
        'Ekspresi langsung ditampilkan hasilnya, sedangkan pernyataan seperti `harga = 18000` tidak menampilkan apa pun.',
        'REPL menampilkan teks lengkap dengan tanda kutip, sedangkan `print` menampilkan isinya saja.',
        'Nama bertahan selama sesi dan hilang saat REPL ditutup. `_` berisi hasil ekspresi terakhir yang ditampilkan.',
        'Tanda `...` berarti Python menunggu lanjutan, dan baris kosong menutup blok yang sedang diketik.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke pertanyaan pelanggan di kasir. Dimas membuka REPL dan menghitung langkah demi langkah, memakai `_` supaya tidak perlu mengetik ulang angka potongannya.',
      ),
      code(
        'text',
        `
        >>> total = 2 * 22000 + 20000
        >>> total
        64000
        >>> total * 5 / 100
        3200.0
        >>> total - _
        60800.0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Jawabannya 60.800, sama dengan hasil program `pesanan.py` di sub-bab 1.1. Angka di belakang titik muncul karena potongannya dihitung dengan garis miring. Esok harinya Dimas mengulang hitungan yang sama untuk pelanggan lain, tetapi kali ini ia memeriksa `total` sekali lagi tepat sebelum baris terakhir.',
      ),
      code(
        'text',
        `
        >>> total = 2 * 22000 + 20000
        >>> total * 5 / 100
        3200.0
        >>> total
        64000
        >>> total - _
        0
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Hasilnya nol, dan tidak ada pesan error sama sekali. Baris `total` adalah ekspresi yang ditampilkan, sehingga `_` kini berisi 64000, bukan 3200.0. Akibatnya `total - _` berarti 64000 dikurangi 64000. Pelajarannya, `_` cocok untuk menyambung satu langkah ke langkah berikutnya secara langsung, tetapi untuk angka yang akan dipakai lagi, beri nama sendiri seperti `diskon` di bagian 3. Nama buatanmu tidak berubah kecuali kamu sendiri yang mengubahnya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        >>> harga = 18000
        >>> hraga * 3
        Traceback (most recent call last):
          File "<python-input-1>", line 1, in <module>
            hraga * 3
            ^^^^^
        NameError: name 'hraga' is not defined. Did you mean: 'harga'?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Salah ketik nama di REPL memberi pesan yang sama dengan di file, lengkap dengan saran nama yang mirip. Angka di `<python-input-1>` menunjukkan ini baris kedua sesi itu, karena penghitungannya dimulai dari 0. Setelah error, REPL tidak tertutup. Lampiran tutorial resmi menjelaskan bahwa di mode interaktif Python kembali ke prompt utama, jadi kamu cukup mengetik ulang baris yang benar.',
      ),
      code(
        'text',
        `
        >>>  18000 * 3
          File "<python-input-0>", line 1
            18000 * 3
        IndentationError: unexpected indent
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ada satu spasi sebelum angka 18000. Di Python, spasi di awal baris punya arti, yaitu menandai isi sebuah blok. Baris yang tiba-tiba menjorok tanpa ada blok yang dibuka ditolak dengan `IndentationError: unexpected indent`, artinya ada indentasi yang tidak diharapkan. Hapus spasinya.',
      ),
      code(
        'text',
        `
        >>> python3 halo.py
          File "<python-input-0>", line 1
            python3 halo.py
                    ^^^^
        SyntaxError: invalid syntax
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini kebingungan yang dialami hampir semua pemula. Perintah `python3 halo.py` adalah perintah untuk terminal, tetapi diketik di dalam REPL yang hanya mengerti kode Python. Bagi Python, `python3` dan `halo` adalah dua nama yang ditulis berdampingan tanpa tanda apa pun di antaranya, dan itu tidak sah. Ketik `exit` dulu untuk kembali ke terminal, lalu jalankan perintahnya di sana.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`NameError: name 'hraga' is not defined`",
            'Salah ketik nama, atau nama dari sesi yang sudah ditutup',
            'Ikuti saran Did you mean, atau buat ulang namanya di sesi ini',
          ],
          [
            '`IndentationError: unexpected indent`',
            'Ada spasi di awal baris',
            'Hapus spasi di depan kode',
          ],
          [
            '`SyntaxError: invalid syntax` pada `python3 halo.py`',
            'Perintah terminal diketik di dalam REPL',
            'Keluar dengan `exit`, lalu ketik perintahnya di terminal',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyalin contoh berikut tanda `>>>` ke dalam file',
            'Dokumentasi resmi menulis contohnya seperti itu',
            'File-nya ditolak dengan `SyntaxError: invalid syntax` yang menunjuk tanda `>>>`',
          ],
          [
            'Mengandalkan `_` setelah mengetik baris lain',
            '`_` berisi hasil terakhir',
            'Isinya berubah setiap kali ekspresi baru ditampilkan, dan hasil yang salah muncul tanpa error',
          ],
          [
            'Menulis program panjang di REPL',
            'Hasilnya langsung terlihat',
            'Semuanya hilang begitu REPL ditutup',
          ],
          [
            'Menulis `print` untuk setiap baris di REPL',
            'Di file memang begitu',
            'Tidak salah, tetapi tidak perlu, karena REPL sudah menampilkan setiap ekspresi',
          ],
        ],
      ),
      code('text', `>>> print("halo")`, { filename: 'salin.py' }),
      code(
        'text',
        `
        $ python3 salin.py
          File "/home/dimas/belajar-python/salin.py", line 1
            >>> print("halo")
            ^^
        SyntaxError: invalid syntax
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama tabel paling sering terjadi, karena contoh di tutorial resmi dan di banyak situs memang ditulis lengkap dengan tanda `>>>` dan `...`. Tanda itu adalah bagian dari tampilan REPL, bukan bagian dari kode. Saat menyalin ke file, buang tanda prompt-nya dan buang juga baris keluaran yang tidak diawali tanda prompt. Python menolak seluruh file karena tanda itu, sehingga baris benar di bawahnya pun tidak dijalankan.',
      ),
      callout(
        'tip',
        'REPL untuk memeriksa, file untuk menyimpan',
        'Pakai REPL untuk menjawab pertanyaan sekali pakai dan untuk mencoba bagaimana sebuah kode berperilaku sebelum menulisnya ke file. Begitu sebuah hitungan perlu diulang besok, pindahkan ke file `.py`, seperti yang dilakukan di sub-bab berikutnya.',
      ),

      references(
        {
          label: 'Using the Python Interpreter',
          href: 'https://docs.python.org/3.14/tutorial/interpreter.html',
          source: 'Python',
          note: 'Bagian Interactive Mode, prompt utama dan prompt lanjutan',
        },
        {
          label: 'An Informal Introduction to Python',
          href: 'https://docs.python.org/3.14/tutorial/introduction.html',
          source: 'Python',
          note: 'Python sebagai kalkulator, variabel garis bawah, dan beda tampilan teks dengan print',
        },
        {
          label: 'Interactive Mode',
          href: 'https://docs.python.org/3.14/tutorial/appendix.html',
          source: 'Python',
          note: 'Tombol F1, F2, F3, keluar tanpa kurung, dan PYTHON_BASIC_REPL',
        },
        {
          label: "What's New In Python 3.13",
          href: 'https://docs.python.org/3.14/whatsnew/3.13.html',
          source: 'Python',
          note: 'Bagian A better interactive interpreter',
        },
        {
          label: "What's New In Python 3.14",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html',
          source: 'Python',
          note: 'Pewarnaan sintaks dan pelengkapan nama modul di REPL',
        },
        {
          label: 'Glossary',
          href: 'https://docs.python.org/3.14/glossary.html',
          source: 'Python',
          note: 'Arti REPL, expression, dan statement',
        },
      ),
    ],
  ),
  written(
    'script-pertama',
    'Script Pertama dan print()',
    13,
    'Membuat folder kerja dan file .py pertama, menjalankannya dari terminal, urutan baris dari atas ke bawah, print dengan beberapa nilai serta sep dan end, komentar, memilih editor, dan encoding UTF-8.',
    [
      p(
        'REPL di sub-bab sebelumnya menjawab pertanyaan pelanggan dengan cepat, tetapi semua hitungannya hilang begitu jendelanya ditutup. Dimas ingin sesuatu yang bisa dipakai lagi besok dan minggu depan, yaitu program yang mencetak struk setiap kali dijalankan, tanpa harus mengetik ulang apa pun.',
      ),
      p(
        'Caranya menulis kode ke dalam file, lalu meminta Python menjalankan file itu. File seperti ini disebut script. Sub-bab ini membuat script pertamamu, mulai dari menyiapkan folder kerja sampai mencetak struk sederhana, sekaligus memperkenalkan `print` lebih dalam karena di dalam file hanya `print` yang menampilkan sesuatu ke layar.',
      ),

      terms(
        {
          term: 'script',
          meaning:
            'File berisi kode Python yang dijalankan dari baris pertama sampai terakhir dengan perintah `python3 nama_file.py`. Kata script dipinjam dari naskah, yaitu urutan langkah yang diikuti dari awal sampai akhir. Contohnya `halo.py` di sub-bab ini.',
        },
        {
          term: '`.py` (ekstensi file)',
          meaning:
            'Akhiran nama file yang menandai source code Python. Editor memakainya untuk mewarnai kode, dan kamu harus menulisnya lengkap saat menjalankan file. `python3 halo` tanpa `.py` gagal karena Python mencari file yang benar-benar bernama `halo`.',
        },
        {
          term: 'folder kerja (working directory)',
          meaning:
            'Folder tempat terminal sedang berada. Saat kamu mengetik `python3 halo.py`, Python mencari `halo.py` di folder ini. Perintah `pwd`, singkatan dari print working directory, menampilkannya, dan `cd` memindahkannya.',
        },
        {
          term: '`print()`',
          meaning:
            "Fungsi bawaan Python untuk menampilkan nilai ke layar. Tanda kurung setelah namanya berarti fungsi itu dipanggil. Dokumentasi menuliskan bentuk lengkapnya `print(*objects, sep=' ', end='\\n', file=None, flush=False)`, dan sub-bab ini membahas `objects`, `sep`, dan `end`.",
        },
        {
          term: 'argument (argumen)',
          meaning:
            'Nilai yang diberikan ke sebuah fungsi di antara tanda kurungnya, dipisah koma. Pada `print("Kopi susu", 18000)` ada dua argumen, yaitu teks `"Kopi susu"` dan angka 18000. Fungsi lalu bekerja dengan nilai-nilai itu.',
        },
        {
          term: 'keyword argument',
          meaning:
            'Argumen yang ditulis bersama namanya, dengan bentuk nama sama dengan nilai, misalnya `sep=" - "`. Dokumentasi `print` mewajibkan `sep` dan `end` ditulis dengan cara ini, karena tanpa nama Python akan menganggapnya nilai biasa yang ikut dicetak.',
        },
        {
          term: '`#` (komentar)',
          meaning:
            'Tanda pagar yang memulai komentar, yaitu catatan untuk manusia yang diabaikan Python sampai akhir baris. Dokumentasi Lexical analysis menyebut komentar dimulai dengan pagar yang tidak berada di dalam teks berkutip. Contohnya `# Struk pesanan meja 4`.',
        },
        {
          term: 'IDLE',
          meaning:
            'Singkatan Integrated Development and Learning Environment, dibaca "ai-del". Editor sekaligus REPL sederhana yang menurut dokumentasi Python umumnya ikut terpasang bersama Python di Windows dan macOS. Di Linux ia dipasang terpisah, misalnya dengan `sudo apt install idle` di Ubuntu.',
        },
        {
          term: 'UTF-8',
          meaning:
            'Cara menyimpan huruf dari hampir semua bahasa di dunia ke dalam file, dibaca "yu-ti-ef delapan". Tutorial resmi menyebut file source code Python dibaca sebagai UTF-8 secara bawaan, sehingga huruf seperti é atau simbol seperti ☕ boleh dipakai di dalam teks berkutip.',
        },
      ),

      h2('1. Menyiapkan folder kerja'),
      p(
        'Buat satu folder khusus untuk semua latihan di jalur ini, supaya file-file latihan tidak tercampur dengan dokumen lain. Buka terminal, lalu ketik dua perintah ini. Perintah `mkdir` dan `cd` dipakai dengan cara yang sama di PowerShell Windows.',
      ),
      code(
        'bash',
        `
        mkdir belajar-python
        cd belajar-python
        `,
      ),
      code(
        'text',
        `
        $ pwd
        /home/dimas/belajar-python
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`mkdir`, singkatan dari make directory, membuat folder baru. `cd`, singkatan dari change directory, memindahkan terminal ke dalamnya. `pwd` memastikan terminal sudah berada di folder yang benar. Alamat yang tampil di sini milik Dimas, sedangkan alamat di komputermu akan memuat nama penggunamu sendiri. Mulai sekarang, setiap file latihan disimpan di folder ini, dan setiap perintah `python3` diketik dari folder ini.',
      ),

      h2('2. File pertama'),
      p(
        'Buka editor teks, ketik satu baris di bawah, lalu simpan dengan nama `halo.py` di dalam folder `belajar-python`. Pilihan editor dibahas di bagian 6, dan untuk sekarang editor teks apa pun boleh dipakai selama bukan pengolah kata seperti Word.',
      ),
      code('python', `print("Selamat datang di Kopi Pagi")`, { filename: 'halo.py' }),
      code(
        'text',
        `
        $ python3 halo.py
        Selamat datang di Kopi Pagi
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Itulah program pertamamu. `print` adalah nama fungsinya, tanda kurung berarti fungsi itu dipanggil, dan teks di antara tanda kutip adalah argumen yang dicetak. Tanda kutipnya sendiri tidak ikut tercetak, sama seperti yang kamu lihat saat memakai `print` di REPL. Bedanya dengan REPL, file ini bisa dijalankan lagi kapan pun dengan perintah yang sama dan hasilnya selalu sama.',
      ),

      h2('3. Python membaca dari atas ke bawah'),
      code(
        'python',
        `
        print("KOPI PAGI")
        print("Cabang Bogor")
        print("Terima kasih sudah mampir")
        `,
        { filename: 'urutan.py' },
      ),
      code(
        'text',
        `
        $ python3 urutan.py
        KOPI PAGI
        Cabang Bogor
        Terima kasih sudah mampir
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Python menjalankan baris pertama, lalu baris kedua, lalu baris ketiga, persis sesuai urutan di file. Setiap `print` mencetak satu baris, karena setelah selesai mencetak ia otomatis pindah ke baris baru. Urutan ini terdengar sepele, tetapi seluruh cara berpikir pemrograman dimulai dari sini. Bila sebuah nilai dipakai di baris 3, nilai itu harus sudah dibuat di baris 1 atau 2, bukan di baris 4.',
      ),

      h2('4. print dengan beberapa nilai, sep, dan end'),
      code(
        'python',
        `
        print("Kopi Pagi", "Bogor")
        print("Kopi Pagi", "Bogor", sep=" - ")
        print("Total:", end=" ")
        print(18000 * 3)
        print()
        print("Terima kasih")
        `,
        { filename: 'cetak.py' },
      ),
      code(
        'text',
        `
        $ python3 cetak.py
        Kopi Pagi Bogor
        Kopi Pagi - Bogor
        Total: 54000

        Terima kasih
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama memberi `print` dua argumen, dan keduanya dicetak dengan satu spasi di antaranya. Spasi itu bukan kebetulan. Dokumentasi menyebut nilai bawaan `sep` adalah satu spasi, singkatan dari separator atau pemisah. Baris kedua menggantinya dengan `" - "`, sehingga kedua nilai dipisah tanda hubung.',
      ),
      p(
        'Baris ketiga memakai `end`, yaitu apa yang dicetak setelah nilai terakhir. Nilai bawaannya karakter baris baru, ditulis `\\n` di dalam kode, yang membuat setiap `print` pindah baris. Dengan `end=" "`, `print` hanya menambah spasi tanpa pindah baris, sehingga hasil `print` berikutnya, 54000, melanjutkan baris yang sama. Baris kelima, `print()` tanpa argumen, hanya mencetak `end`, sehingga hasilnya satu baris kosong. Perhatikan juga bahwa `print` bisa mencetak hasil hitungan, `18000 * 3`, yang dihitung lebih dulu sebelum dicetak.',
      ),

      h2('5. Komentar untuk manusia'),
      code(
        'python',
        `
        # Struk sederhana untuk satu pesanan
        print("Kopi susu", 18000)  # harga satu gelas
        # print("Latte", 22000)
        print("Total", 18000)
        `,
        { filename: 'komentar.py' },
      ),
      code(
        'text',
        `
        $ python3 komentar.py
        Kopi susu 18000
        Total 18000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Semua yang ditulis setelah tanda `#` diabaikan Python sampai akhir baris. Baris pertama adalah komentar penuh yang menjelaskan isi file. Baris kedua punya komentar di belakang kode, dan kodenya tetap dijalankan. Baris ketiga adalah kode yang dimatikan sementara dengan menaruh `#` di depannya, sehingga Latte tidak tercetak. Programmer menyebutnya comment out.',
      ),
      p(
        'Komentar yang baik menjelaskan kenapa, bukan mengulang apa. Komentar `# harga satu gelas` menolong pembaca yang belum tahu arti angka 18000. Komentar seperti `# cetak kopi susu` di atas `print("Kopi susu")` tidak menolong siapa pun, karena kodenya sudah berkata hal yang sama.',
      ),

      h2('6. Memilih editor dan soal encoding'),
      p(
        'Dokumentasi Python menyebut IDLE sebagai editor sekaligus shell yang umumnya ikut terpasang bersama Python, dan menunjuk wiki komunitas Python untuk daftar editor lain. Editor kode mana pun boleh, asalkan menyimpan teks polos. Yang tidak boleh adalah pengolah kata seperti Word atau Google Docs. Program semacam itu diam-diam mengganti tanda kutip lurus menjadi tanda kutip melengkung yang tampak lebih rapi, dan Python menolak tanda kutip melengkung, seperti terlihat di bagian error.',
      ),
      p(
        'Soal huruf, tutorial resmi menyebut file Python dibaca sebagai UTF-8 secara bawaan. Artinya teks berkutip boleh berisi huruf dan simbol dari bahasa apa pun.',
      ),
      code('python', `print("Kopi susu ☕ 18000")`, { filename: 'emoji.py' }),
      code(
        'text',
        `
        $ python3 emoji.py
        Kopi susu ☕ 18000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu syarat kecil menyertainya. Editormu harus menyimpan file dalam UTF-8 juga, dan hampir semua editor kode modern melakukannya secara bawaan. Untuk nama variabel dan nama file, tetap pakai huruf Latin biasa, angka, dan garis bawah, karena tutorial yang sama menyarankan identifier ASCII supaya kode bisa dibaca di mana pun.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis `coba.py` yang mencetak dua baris pesanan dengan pemisah garis tegak, lalu baris total yang angkanya menyambung di baris yang sama. Tebak hasilnya sebelum menjalankan.',
      ),
      code(
        'python',
        `
        print("Kopi susu", "2 gelas", 36000, sep=" | ")
        print("Latte", "1 gelas", 22000, sep=" | ")
        print("Total:", end=" ")
        print(36000 + 22000)
        `,
        { filename: 'coba.py' },
      ),
      code(
        'text',
        `
        $ python3 coba.py
        Kopi susu | 2 gelas | 36000
        Latte | 1 gelas | 22000
        Total: 58000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`sep=" | "` menaruh garis tegak dengan spasi di kedua sisinya di antara setiap argumen, termasuk di antara teks dan angka. `end=" "` membuat baris ketiga tidak pindah baris, sehingga 58000 dari `print` keempat melanjutkannya. Bila hasilmu berbeda, periksa apakah `sep` dan `end` ditulis lengkap dengan nama dan tanda sama dengan.',
      ),

      h2('Rangkuman'),
      ul(
        'Script adalah file `.py` yang dijalankan dari atas ke bawah dengan `python3 nama_file.py`, dari folder tempat file itu berada.',
        'Di dalam script hanya `print` yang menampilkan sesuatu. Ia mencetak semua argumennya dipisah `sep` dan diakhiri `end`.',
        'Nilai bawaan `sep` adalah satu spasi dan nilai bawaan `end` adalah baris baru, dan keduanya wajib ditulis sebagai keyword argument.',
        'Teks setelah `#` adalah komentar yang diabaikan Python. Komentar yang baik menjelaskan kenapa.',
        'Pakai editor kode yang menyimpan teks polos dalam UTF-8, jangan pengolah kata.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas membuat script struk untuk meja 4, berisi dua Kopi susu dan satu Croissant. Ia ingin kolomnya rapi seperti struk mesin kasir.',
      ),
      code(
        'python',
        `
        # Struk pesanan meja 4
        print("KOPI PAGI - Cabang Bogor")
        print("-" * 30)
        print("Kopi susu", "x2", 36000, sep="   ")
        print("Croissant", "x1", 20000, sep="   ")
        print("-" * 30)
        print("Total", 56000, sep="   ")
        `,
        { filename: 'struk_meja.py' },
      ),
      code(
        'text',
        `
        $ python3 struk_meja.py
        KOPI PAGI - Cabang Bogor
        ------------------------------
        Kopi susu   x2   36000
        Croissant   x1   20000
        ------------------------------
        Total   56000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tulisan `"-" * 30` adalah teks satu tanda hubung yang diulang 30 kali, cara singkat membuat garis pemisah. Sub-bab 2.3 membahasnya bersama operasi teks lain. Dua baris pesanan terlihat rapi karena kebetulan `Kopi susu` dan `Croissant` sama-sama sembilan huruf. Baris total tidak rata, karena `Total` hanya lima huruf sehingga angkanya bergeser ke kiri.',
      ),
      p(
        'Masalah ini tidak bisa diselesaikan `sep` saja, karena `sep` hanya menaruh pemisah yang sama di antara nilai tanpa peduli panjang nilainya. Struk yang rapi butuh lebar kolom yang tetap, misalnya nama menu selalu menempati 12 karakter. Sub-bab 2.4 mengajarkan f-string yang bisa melakukannya. Untuk sekarang, struk Dimas sudah bisa dicetak ulang kapan pun dengan satu perintah, dan itu kemajuan besar dibanding menulisnya dengan tangan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        $ python3 hallo.py
        python3: can't open file '/home/dimas/belajar-python/hallo.py': [Errno 2] No such file or directory
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Python tidak menemukan file yang diminta. Pesannya menyebut alamat lengkap yang dicari, dan di sinilah petunjuknya. Mungkin nama file salah ketik, seperti `hallo` dengan dua huruf l, atau terminal berada di folder yang salah. Bandingkan alamat di pesan dengan hasil `pwd`. `Errno 2` adalah nomor kode dari sistem operasi untuk file atau folder yang tidak ada.',
      ),
      code('text', `print(“Selamat datang”)`, { filename: 'word.py' }),
      code(
        'text',
        `
        $ python3 word.py
          File "/home/dimas/belajar-python/word.py", line 1
            print(“Selamat datang”)
                  ^
        SyntaxError: invalid character '“' (U+201C)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kode ini disalin dari dokumen pengolah kata. Tanda kutipnya melengkung, dan Python hanya mengenal tanda kutip lurus, yaitu `"` dan `\'`. Pesannya menyebut karakter yang ditolak beserta kode Unicode-nya, `U+201C`, yaitu tanda kutip pembuka melengkung. Ganti semua tanda kutip melengkung dengan tanda kutip lurus, dan mulai sekarang tulis kode di editor kode.',
      ),
      code('text', `print("Selamat datang)`, { filename: 'kutip.py' }),
      code(
        'text',
        `
        $ python3 kutip.py
          File "/home/dimas/belajar-python/kutip.py", line 1
            print("Selamat datang)
                  ^
        SyntaxError: unterminated string literal (detected at line 1)
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'String literal adalah teks berkutip yang ditulis langsung di kode. Unterminated artinya tidak ditutup. Tanda kutip pembuka ada, penutupnya tidak, sehingga Python menganggap teks itu berlanjut sampai akhir baris dan menelan tanda kurung penutupnya juga. Tanda topi menunjuk tempat teks itu dibuka.',
      ),
      code(
        'text',
        `
        print("Kopi susu"
        print("Latte")
        `,
        { filename: 'kurung.py' },
      ),
      code(
        'text',
        `
        $ python3 kurung.py
          File "/home/dimas/belajar-python/kurung.py", line 1
            print("Kopi susu"
                 ^
        SyntaxError: '(' was never closed
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kurung buka di baris 1 tidak pernah ditutup. Python 3.14 menunjuk tepat ke kurung yang terbuka itu, walau sebenarnya Python baru menyadari masalahnya setelah membaca baris berikutnya. Tambahkan kurung tutup di akhir baris 1.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`can't open file ... [Errno 2] No such file or directory`",
            'Nama file salah, atau terminal di folder yang salah',
            'Bandingkan alamat di pesan dengan `pwd`, lalu `cd` ke folder yang benar',
          ],
          [
            "`SyntaxError: invalid character '“' (U+201C)`",
            'Tanda kutip melengkung dari pengolah kata',
            'Ganti dengan tanda kutip lurus, tulis kode di editor kode',
          ],
          [
            '`SyntaxError: unterminated string literal`',
            'Tanda kutip penutup hilang',
            'Tutup teks dengan tanda kutip yang sama dengan pembukanya',
          ],
          [
            "`SyntaxError: '(' was never closed`",
            'Kurung buka tanpa kurung tutup',
            'Tambahkan kurung tutup di baris yang ditunjuk',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjalankan `python3 halo` tanpa `.py`',
            'Nama programnya memang halo',
            'Python mencari file yang benar-benar bernama `halo` dan gagal dengan `Errno 2`',
          ],
          [
            'Mengubah file lalu langsung menjalankannya tanpa menyimpan',
            'Perubahannya sudah terlihat di editor',
            'Python membaca isi file yang tersimpan di disk, sehingga hasilnya masih dari versi lama',
          ],
          [
            'Menulis kode di Word atau Google Docs',
            'Programnya sudah biasa dipakai untuk menulis',
            'Tanda kutip berubah melengkung dan Python menolaknya',
          ],
          [
            'Memberi spasi di awal baris supaya terlihat rapi',
            'Di dokumen biasa, menjorok terlihat lebih teratur',
            'Python menolaknya dengan `IndentationError: unexpected indent`, karena spasi di awal baris punya arti',
          ],
        ],
      ),
      code(
        'text',
        `
        $ python3 halo
        python3: can't open file '/home/dimas/belajar-python/halo': [Errno 2] No such file or directory
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris kedua tabel paling membingungkan, karena tidak ada pesan error sama sekali. Kamu memperbaiki kode, menjalankannya, dan hasilnya tetap salah, lalu mulai meragukan perbaikanmu sendiri padahal perbaikannya benar. Python tidak membaca layar editormu. Ia membaca file di disk, dan file itu baru berubah setelah kamu menyimpannya. Biasakan menyimpan setiap kali selesai mengetik, sebelum berpindah ke terminal.',
      ),
      callout(
        'tip',
        'Pola kerja yang dipakai sampai akhir jalur',
        'Tulis kode di editor, simpan, pindah ke terminal yang berada di folder `belajar-python`, jalankan `python3 nama_file.py`, baca keluarannya, lalu kembali ke editor. Pola lima langkah ini akan kamu ulangi ribuan kali, jadi biasakan dari sekarang. Bila hasilnya mengejutkan, periksa dulu apakah file sudah disimpan dan apakah terminal berada di folder yang benar.',
      ),

      references(
        {
          label: 'Using the Python Interpreter',
          href: 'https://docs.python.org/3.14/tutorial/interpreter.html',
          source: 'Python',
          note: 'Menjalankan script dan bagian Source Code Encoding',
        },
        {
          label: 'Built-in Functions: print',
          href: 'https://docs.python.org/3.14/builtins/functions.html#print',
          source: 'Python',
          note: 'Arti objects, sep, end, file, dan flush',
        },
        {
          label: 'Lexical analysis',
          href: 'https://docs.python.org/3.14/reference/lexical_analysis.html',
          source: 'Python',
          note: 'Bagian Comments',
        },
        {
          label: 'Editors and IDEs',
          href: 'https://docs.python.org/3.14/using/editors.html',
          source: 'Python',
        },
        {
          label: 'IDLE — Python editor and shell',
          href: 'https://docs.python.org/3.14/library/idle.html',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'membaca-traceback',
    'Membaca Error dan Traceback',
    15,
    'Beda syntax error dan exception, bagian-bagian traceback, kebiasaan membaca dari baris terakhir, arti penanda topi dan tilde, exception yang paling sering ditemui pemula, dan saat penyebab sebenarnya ada di baris lain.',
    [
      p(
        'Program struk Dimas berhenti dengan beberapa baris teks berwarna merah. Ia membacanya dari atas, bertemu tulisan Traceback (most recent call last), tidak paham artinya, lalu menutup terminal dan mencoba mengubah kode secara acak. Setengah jam kemudian programnya malah punya dua error.',
      ),
      p(
        'Pesan error Python sebenarnya sangat membantu, asalkan dibaca dengan urutan yang benar. Sub-bab ini mengajarkan urutan itu. Kamu akan membedakan dua jenis kesalahan, membedah setiap baris traceback, mengenali exception yang paling sering muncul, dan menyadari kapan baris yang ditunjuk Python bukan tempat kesalahan yang sebenarnya.',
      ),

      terms(
        {
          term: 'error',
          meaning:
            'Kata umum untuk sesuatu yang membuat program berhenti atau gagal. Di Python ada dua jenis yang perlu dibedakan, syntax error dan exception, dan sub-bab ini membahas keduanya.',
        },
        {
          term: 'syntax error',
          meaning:
            'Kesalahan tata bahasa kode, misalnya kurung yang tidak ditutup. Tutorial resmi menyebutnya juga parsing error, karena ditemukan saat Python membaca dan mengurai kode, sebelum satu baris pun dijalankan. Pesannya berawalan `SyntaxError` atau `IndentationError`.',
        },
        {
          term: 'exception',
          meaning:
            'Error yang terjadi saat program sedang berjalan, walau tata bahasa kodenya benar. Tutorial resmi mendefinisikannya sebagai error yang terdeteksi selama eksekusi. Setiap exception punya jenis yang namanya hampir selalu berakhiran Error, misalnya `NameError` dan `TypeError`. Kategori Python Menengah mengajarkan cara menangkapnya.',
        },
        {
          term: 'traceback',
          meaning:
            'Laporan yang dicetak Python saat sebuah exception membuat program berhenti, dibaca "tres-bek". Isinya jejak tempat-tempat yang sedang dijalankan saat error terjadi, diakhiri jenis dan pesan exception-nya. Kata ini berasal dari trace back, menelusuri balik.',
        },
        {
          term: 'most recent call last',
          meaning:
            'Keterangan di baris pertama traceback yang berarti langkah paling baru ada di paling bawah. Karena itu bagian terpenting sebuah traceback selalu berada di akhirnya, bukan di awalnya.',
        },
        {
          term: '`<module>`',
          meaning:
            'Label di baris `File` yang berarti error terjadi di tingkat teratas file, bukan di dalam fungsi buatanmu. Setelah kamu menulis fungsi di Bab 5, label ini akan berganti nama fungsinya.',
        },
        {
          term: '`^` dan `~` (penanda lokasi)',
          meaning:
            "Tanda topi dan tilde di bawah baris kode dalam traceback. Halaman What's New Python 3.11 menjelaskan sejak versi itu traceback menunjuk ekspresi persis penyebab error, bukan hanya barisnya. Tanda topi menunjuk bagian yang gagal, dan tilde menandai bagian di sekitarnya yang ikut terlibat.",
        },
      ),

      h2('1. Dua keluarga kesalahan'),
      p(
        'Bandingkan dua file yang masing-masing punya satu kesalahan di baris ketiga. File pertama salah tata bahasa, karena kurung di baris ketiga tidak ditutup.',
      ),
      code(
        'text',
        `
        print("Kopi susu")
        print("Americano")
        print("Latte"
        print("Teh tarik")
        `,
        { filename: 'sintaks.py' },
      ),
      code(
        'text',
        `
        $ python3 sintaks.py
          File "/home/dimas/belajar-python/sintaks.py", line 3
            print("Latte"
                 ^
        SyntaxError: '(' was never closed
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tidak ada satu pun menu yang tercetak, termasuk Kopi susu di baris pertama yang sama sekali tidak salah. Ingat sub-bab 1.1, Python mengubah seluruh file menjadi bytecode lebih dulu. Satu kesalahan tata bahasa di mana pun membuat langkah itu gagal, sehingga tidak ada baris yang dijalankan. Perhatikan juga bahwa pesan syntax error tidak diawali tulisan Traceback.',
      ),
      p('File kedua tata bahasanya benar, tetapi memakai nama yang tidak pernah dibuat.'),
      code(
        'python',
        `
        print("Kopi susu")
        print("Americano")
        print(hargaa)
        print("Teh tarik")
        `,
        { filename: 'runtime.py' },
      ),
      code(
        'text',
        `
        $ python3 runtime.py
        Kopi susu
        Americano
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/runtime.py", line 3, in <module>
            print(hargaa)
                  ^^^^^^
        NameError: name 'hargaa' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kali ini dua baris pertama sudah dijalankan dan hasilnya tercetak. Baru di baris ketiga, saat Python benar-benar mencari nama `hargaa`, exception terjadi dan program berhenti. Baris keempat tidak pernah dijalankan. Inilah ciri exception, yaitu ia terjadi di tengah jalan, sehingga sebagian pekerjaan sudah telanjur selesai.',
      ),

      h2('2. Bagian-bagian sebuah traceback'),
      table(
        ['Baris', 'Artinya'],
        [
          [
            '`Traceback (most recent call last):`',
            'Pembuka laporan. Langkah paling baru ada di paling bawah',
          ],
          [
            '`File "/home/dimas/belajar-python/runtime.py", line 3, in <module>`',
            'File mana, baris ke berapa, dan di bagian mana. `<module>` berarti tingkat teratas file',
          ],
          ['`print(hargaa)`', 'Salinan baris kode yang sedang dijalankan'],
          ['`^^^^^^`', 'Penanda bagian yang menyebabkan error, di sini nama `hargaa`'],
          [
            "`NameError: name 'hargaa' is not defined`",
            'Jenis exception, lalu titik dua, lalu pesan yang menjelaskannya',
          ],
        ],
      ),
      p(
        'Traceback di contoh ini pendek karena kodenya hanya satu tingkat. Saat program memakai fungsi, yang dibahas di Bab 5, traceback akan berisi beberapa pasang baris `File` yang bertumpuk, satu untuk setiap tingkat pemanggilan. Urutan bacanya tetap sama.',
      ),

      h2('3. Baca dari baris terakhir'),
      p(
        'Tutorial resmi menyebut baris terakhir pesan error menunjukkan apa yang terjadi. Jadikan itu kebiasaan dengan urutan empat langkah. Pertama, baca baris terakhir untuk tahu jenis dan pesannya. Kedua, naik ke baris `File` terdekat untuk tahu file dan nomor barisnya. Ketiga, lihat baris kode dan penandanya untuk tahu bagian mana yang dipersoalkan. Keempat, baru pikirkan penyebabnya, yang kadang berada di baris lain, seperti dibahas di bagian 6.',
      ),
      code('python', `print(int("18.000"))`, { filename: 'nilai.py' }),
      code(
        'text',
        `
        $ python3 nilai.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/nilai.py", line 1, in <module>
            print(int("18.000"))
                  ~~~^^^^^^^^^^
        ValueError: invalid literal for int() with base 10: '18.000'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Latih urutan tadi. Baris terakhir berkata `ValueError`, yaitu nilainya tidak cocok, dengan pesan teks `\'18.000\'` bukan tulisan bilangan bulat yang sah. Baris `File` menunjuk baris 1. Penandanya ada di bagian `int("18.000")`. Fungsi `int` mengubah teks menjadi bilangan bulat, dan titik ribuan ala Indonesia membuatnya gagal. Kamu belum belajar `int`, tetapi pesannya sudah cukup untuk menebak masalahnya, dan sub-bab 2.6 membahasnya tuntas.',
      ),

      h2('4. Arti tanda topi dan tilde'),
      code(
        'python',
        `
        harga = "18000"
        print(harga + 2000)
        `,
        { filename: 'tipe.py' },
      ),
      code(
        'text',
        `
        $ python3 tipe.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/tipe.py", line 2, in <module>
            print(harga + 2000)
                  ~~~~~~^~~~~~
        TypeError: can only concatenate str (not "int") to str
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu tanda topi berada tepat di bawah tanda tambah, dan tilde berada di bawah kedua nilai di kiri dan kanannya. Artinya, operasi tambah itulah yang gagal, dan dua nilai itu yang terlibat. Pesannya menjelaskan sebabnya. `str` adalah nama Python untuk teks, dan `int` untuk bilangan bulat. Teks hanya bisa disambung dengan teks, sehingga menambahkan bilangan 2000 ke teks `"18000"` ditolak. Contoh di tutorial resmi, `\'2\' + 2`, memberi pesan yang sama.',
      ),
      code(
        'python',
        `
        total = 54000
        orang = 0
        print(total / orang)
        `,
        { filename: 'bagi.py' },
      ),
      code(
        'text',
        `
        $ python3 bagi.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/bagi.py", line 3, in <module>
            print(total / orang)
                  ~~~~~~^~~~~~~
        ZeroDivisionError: division by zero
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Polanya sama. Tanda topi di bawah garis miring menunjuk pembagian yang gagal, karena tidak ada bilangan yang bisa dibagi nol. Dalam program sungguhan, nilai nol seperti ini jarang ditulis langsung. Biasanya ia datang dari data, misalnya jumlah karyawan yang belum diisi, dan karena itulah penandanya membantu menemukan nilai mana yang perlu diperiksa.',
      ),

      h2('5. Exception yang paling sering ditemui pemula'),
      table(
        ['Jenis', 'Contoh pesan asli', 'Artinya'],
        [
          [
            '`NameError`',
            "`name 'hraga' is not defined. Did you mean: 'harga'?`",
            'Nama dipakai sebelum dibuat, sering karena salah ketik',
          ],
          [
            '`TypeError`',
            '`can only concatenate str (not "int") to str`',
            'Operasi tidak cocok untuk jenis nilainya',
          ],
          [
            '`ValueError`',
            "`invalid literal for int() with base 10: '18.000'`",
            'Jenisnya benar, tetapi isi nilainya tidak bisa dipakai',
          ],
          ['`ZeroDivisionError`', '`division by zero`', 'Pembagian dengan nol'],
          [
            '`SyntaxError`',
            "`invalid syntax. Did you mean 'while'?`",
            'Tata bahasa kode salah, file tidak dijalankan sama sekali',
          ],
          [
            '`IndentationError`',
            '`unexpected indent`',
            'Spasi di awal baris tidak sesuai aturan blok',
          ],
        ],
        'Semua pesan di kolom tengah keluar sungguhan dari Python 3.14.10 di bab ini',
      ),
      code(
        'text',
        `
        jumlah = 3
        whille jumlah > 0:
            jumlah = jumlah - 1
        `,
        { filename: 'ulang.py' },
      ),
      code(
        'text',
        `
        $ python3 ulang.py
          File "/home/dimas/belajar-python/ulang.py", line 2
            whille jumlah > 0:
            ^^^^^^
        SyntaxError: invalid syntax. Did you mean 'while'?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Saran untuk kata kunci yang salah ketik seperti `whille` baru ada sejak Python 3.14, dan sub-bab 1.2 memperlihatkan bahwa Python 3.12 hanya menulis invalid syntax tanpa saran. Daftar lengkap semua jenis exception bawaan beserta artinya ada di halaman Built-in Exceptions dokumentasi Python. Kamu tidak perlu menghafalnya, cukup tahu ke mana mencarinya.',
      ),

      h2('6. Saat baris yang ditunjuk bukan sumber masalahnya'),
      code(
        'python',
        `
        harga = "18000"
        jumlah = 3
        subtotal = harga * jumlah
        total = subtotal + 2000
        print(total)
        `,
        { filename: 'sebab.py' },
      ),
      code(
        'text',
        `
        $ python3 sebab.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/sebab.py", line 4, in <module>
            total = subtotal + 2000
                    ~~~~~~~~~^~~~~~
        TypeError: can only concatenate str (not "int") to str
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Python menunjuk baris 4, tetapi tidak ada yang salah dengan cara menulis baris 4. Masalahnya, `subtotal` ternyata berisi teks, bukan angka. Pertanyaan berikutnya, kenapa? Cara paling sederhana untuk menjawabnya adalah mencetak nilai yang dicurigai tepat sebelum baris yang error.',
      ),
      code(
        'python',
        `
        harga = "18000"
        jumlah = 3
        subtotal = harga * jumlah
        print(subtotal)
        total = subtotal + 2000
        print(total)
        `,
        { filename: 'sebab.py' },
      ),
      code(
        'text',
        `
        $ python3 sebab.py
        180001800018000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/sebab.py", line 5, in <module>
            total = subtotal + 2000
                    ~~~~~~~~~^~~~~~
        TypeError: can only concatenate str (not "int") to str
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Isi `subtotal` adalah teks `180001800018000`, yaitu teks `"18000"` yang diulang tiga kali. Teks dikali bilangan bulat ternyata sah di Python dan berarti pengulangan, sehingga baris 3 tidak memunculkan error. Sumber masalahnya ada di baris 1, tempat harga ditulis di antara tanda kutip. Tutorial resmi mengingatkan hal serupa untuk syntax error, yaitu tempat error terdeteksi tidak selalu tempat yang perlu diperbaiki. Setelah penyebabnya ketemu, `print` untuk memeriksa tadi dihapus lagi.',
      ),

      h2('Coba sendiri'),
      p(
        'Sebelum menjalankan file di bawah, tebak baris mana yang tercetak, jenis exception-nya, dan nomor baris yang ditunjuk traceback.',
      ),
      code(
        'python',
        `
        print("Struk dibuka")
        print("Total:", 18000 * jumlah)
        print("Struk ditutup")
        `,
        { filename: 'coba_error.py' },
      ),
      code(
        'text',
        `
        $ python3 coba_error.py
        Struk dibuka
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/coba_error.py", line 2, in <module>
            print("Total:", 18000 * jumlah)
                                    ^^^^^^
        NameError: name 'jumlah' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tata bahasanya benar, jadi ini exception, bukan syntax error. Baris 1 tercetak, baris 2 gagal karena `jumlah` belum pernah dibuat, dan baris 3 tidak pernah dijalankan. Tidak ada saran Did you mean karena di file itu tidak ada nama lain yang mirip dengan `jumlah`.',
      ),

      h2('Rangkuman'),
      ul(
        'Syntax error ditemukan sebelum program berjalan, sehingga tidak ada satu baris pun yang dijalankan. Exception terjadi di tengah jalan, setelah sebagian baris selesai.',
        'Traceback dibaca dari baris terakhir, yaitu jenis exception dan pesannya, lalu naik ke baris `File` untuk nomor barisnya.',
        'Tanda topi menunjuk bagian yang gagal, dan tilde menandai bagian di sekitarnya yang ikut terlibat.',
        '`NameError`, `TypeError`, `ValueError`, `ZeroDivisionError`, `SyntaxError`, dan `IndentationError` adalah yang paling sering ditemui pemula.',
        'Baris yang ditunjuk belum tentu baris penyebabnya. Cetak nilai yang dicurigai untuk menelusuri asalnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menerima script struk dari temannya yang ternyata berisi lebih dari satu kesalahan. Ia memperbaikinya satu per satu dengan urutan baca yang baru dipelajari.',
      ),
      code(
        'text',
        `
        menu = "Kopi susu"
        harga = "18000"
        jumlah = 3
        print("Pesanan:", menu
        print("Total:", harga * jumlah + 2000)
        `,
        { filename: 'struk_rusak.py' },
      ),
      code(
        'text',
        `
        $ python3 struk_rusak.py
          File "/home/dimas/belajar-python/struk_rusak.py", line 4
            print("Pesanan:", menu
                 ^
        SyntaxError: '(' was never closed
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Percobaan pertama tidak mencetak apa pun, dan pesannya bukan traceback, jadi ini syntax error. Kurung di baris 4 belum ditutup. Dimas menambahkan kurung tutupnya lalu menjalankan lagi.',
      ),
      code(
        'python',
        `
        menu = "Kopi susu"
        harga = "18000"
        jumlah = 3
        print("Pesanan:", menu)
        print("Total:", harga * jumlah + 2000)
        `,
        { filename: 'struk_rusak.py' },
      ),
      code(
        'text',
        `
        $ python3 struk_rusak.py
        Pesanan: Kopi susu
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/struk_rusak.py", line 5, in <module>
            print("Total:", harga * jumlah + 2000)
                            ~~~~~~~~~~~~~~~^~~~~~
        TypeError: can only concatenate str (not "int") to str
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Error kedua ini sudah ada sejak awal, tetapi baru terlihat setelah error pertama hilang, karena syntax error menghentikan semuanya sebelum baris 5 sempat dijalankan. Tilde membentang di bawah `harga * jumlah`, artinya hasil perkalian itulah yang terlibat. Dari bagian 6, Dimas tahu perkalian teks dengan bilangan menghasilkan teks, dan sumbernya baris 2. Ia membuang tanda kutip di sekitar 18000.',
      ),
      code(
        'python',
        `
        menu = "Kopi susu"
        harga = 18000
        jumlah = 3
        print("Pesanan:", menu)
        print("Total:", harga * jumlah + 2000)
        `,
        { filename: 'struk_rusak.py' },
      ),
      code(
        'text',
        `
        $ python3 struk_rusak.py
        Pesanan: Kopi susu
        Total: 56000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tiga kopi susu ditambah ongkos kirim 2.000 berjumlah 56.000, dan Dimas memeriksanya dengan hitungan tangan. Dua pelajaran dari kasus ini. Error sering datang bergantian, sehingga berhasil memperbaiki satu error lalu bertemu error baru adalah tanda kemajuan, bukan kemunduran. Dan setiap perbaikan harus didasari pemahaman pesannya, bukan coba-coba, karena coba-coba yang membuat program Dimas punya dua error di awal sub-bab.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Dua situasi berikut membingungkan justru karena tidak sesuai bayangan tentang error. Yang pertama, hasil yang salah tanpa pesan error sama sekali.',
      ),
      code(
        'python',
        `
        harga = "18000"
        jumlah = 3
        print("Subtotal:", harga * jumlah)
        `,
        { filename: 'diam.py' },
      ),
      code(
        'text',
        `
        $ python3 diam.py
        Subtotal: 180001800018000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Program selesai dengan normal dan mencetak angka yang terlihat seperti angka. Tidak ada traceback yang memperingatkan. Kesalahan jenis ini lebih berbahaya daripada error apa pun, karena hanya tertangkap bila kamu mencocokkan hasilnya dengan perkiraan. Tiga kopi susu tidak mungkin berharga ratusan triliun rupiah. Biasakan selalu menebak kira-kira hasilnya sebelum menjalankan program.',
      ),
      p('Yang kedua, traceback yang muncul padahal kodemu tidak salah.'),
      code(
        'python',
        `
        jumlah = input("Jumlah gelas: ")
        print("Total:", int(jumlah) * 18000)
        `,
        { filename: 'kasir.py' },
      ),
      code(
        'text',
        `
        $ python3 kasir.py
        Jumlah gelas: ^CTraceback (most recent call last):
          File "/home/dimas/belajar-python/kasir.py", line 1, in <module>
            jumlah = input("Jumlah gelas: ")
        KeyboardInterrupt
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Program ini menunggu ketikan jumlah gelas, dan fungsi `input` yang dipakainya dibahas di sub-bab 2.6. Saat menunggu, Dimas menekan Ctrl dan C untuk membatalkan. Terminal menampilkan `^C`, lalu Python mencetak traceback dengan jenis `KeyboardInterrupt`, artinya program dihentikan dari keyboard. Lampiran tutorial resmi menjelaskan bahwa menekan Ctrl dan C saat sebuah perintah berjalan memunculkan exception ini. Tidak ada yang perlu diperbaiki di kodenya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Hasil angka yang tidak masuk akal tanpa error',
            'Nilai bertipe teks ikut dihitung, misalnya teks dikali bilangan',
            'Cocokkan hasil dengan perkiraan, lalu cetak nilai di setiap langkah',
          ],
          [
            '`KeyboardInterrupt` di akhir traceback',
            'Program dihentikan dengan Ctrl dan C',
            'Tidak ada, ini memang cara menghentikan program',
          ],
          [
            'Error baru muncul setelah satu error diperbaiki',
            'Error kedua sudah ada, tertutup error pertama',
            'Lanjutkan membaca dan memperbaiki satu per satu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membaca traceback dari baris pertama',
            'Teks biasa memang dibaca dari atas',
            'Informasi terpenting, yaitu jenis dan pesan exception, ada di baris terakhir',
          ],
          [
            'Mengubah baris yang ditunjuk tanpa memeriksa nilai yang dipakainya',
            'Python sendiri yang menunjuk baris itu',
            'Penyebabnya bisa berada di baris lain, seperti teks `"18000"` di baris 1',
          ],
          [
            'Menghapus atau menjadikan komentar baris yang error supaya program jalan',
            'Errornya memang hilang',
            'Program selesai tanpa pekerjaan baris itu, dan hasilnya salah tanpa peringatan',
          ],
          [
            'Menempel traceback lengkap ke forum umum tanpa memeriksanya',
            'Penolong butuh pesan yang lengkap',
            'Alamat folder memuat nama pengguna, dan pesan error bisa ikut memuat data pelanggan atau password yang sedang diproses',
          ],
        ],
      ),
      p(
        'Baris ketiga paling merugikan dalam jangka panjang, karena terlihat seperti solusi. Salah satu prinsip The Zen of Python di sub-bab 1.1 berbunyi errors should never pass silently, error tidak boleh lewat diam-diam. Error adalah Python yang berkata ada sesuatu yang belum benar. Mematikannya tanpa memahaminya hanya memindahkan masalah dari pesan yang jelas menjadi hasil yang salah, seperti `Subtotal: 180001800018000` di bagian error.',
      ),
      callout(
        'warning',
        'Periksa dulu sebelum membagikan pesan error',
        'Traceback mencetak salinan baris kode dan kadang nilai yang sedang diproses. Sebelum menempelnya ke grup chat atau forum, ganti nama pengguna di alamat folder, dan hapus apa pun yang berupa data pelanggan, password, atau kunci akses. Penolong hanya butuh jenis exception, pesannya, dan baris kode yang ditunjuk.',
      ),

      references(
        {
          label: 'Errors and Exceptions',
          href: 'https://docs.python.org/3.14/tutorial/errors.html',
          source: 'Python',
          note: 'Syntax error, exception, dan cara membaca pesannya',
        },
        {
          label: 'Built-in Exceptions',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html',
          source: 'Python',
          note: 'Daftar semua jenis exception bawaan beserta artinya',
        },
        {
          label: "What's New In Python 3.11",
          href: 'https://docs.python.org/3.14/whatsnew/3.11.html',
          source: 'Python',
          note: 'PEP 657, traceback yang menunjuk ekspresi persis',
        },
        {
          label: "What's New In Python 3.14",
          href: 'https://docs.python.org/3.14/whatsnew/3.14.html',
          source: 'Python',
          note: 'Saran untuk kata kunci yang salah ketik',
        },
        {
          label: 'Interactive Mode: Error Handling',
          href: 'https://docs.python.org/3.14/tutorial/appendix.html',
          source: 'Python',
          note: 'Ctrl dan C memunculkan KeyboardInterrupt',
        },
      ),
    ],
  ),
];
