import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Python Dasar — Chapter 3, six lessons.
 *
 * Making a program choose and repeat: if, elif, and else with the member discount tiers, while
 * for input that must be re-asked, for and range over menus, break, continue, and else on loops,
 * match for menu codes and commands, and a practice lesson that joins them into a cashier.
 *
 * Every Python block and every transcript was run exactly as shown with Python 3.14.10 through
 * plans/jalur-python/alat/periksa.sh, in /home/dimas/belajar-python. Transcripts with several
 * `$ python3` lines run the same script again with different typed input.
 */
export const lessons: LessonDraft[] = [
  written(
    'if-elif-else',
    'Percabangan if, elif, dan else',
    14,
    'Menjalankan baris hanya bila sebuah syarat benar, blok dan indentasi, dua jalan dengan else, banyak tingkat dengan elif dan urutan syaratnya, if bersarang, pilihan satu baris, dan pass sebagai penanda tempat.',
    [
      p(
        'Kasir interaktif di sub-bab 2.6 selalu menghitung dengan cara yang sama untuk semua pelanggan. Padahal aturan Kopi Pagi tidak sama untuk semua orang. Member yang belanja minimal 50.000 mendapat potongan 5 persen, minimal 100.000 mendapat 10 persen, dan minimal 200.000 mendapat 15 persen. Croissant yang stoknya habis tidak boleh dijual. Program yang baik harus bisa memilih jalan berdasarkan keadaan.',
      ),
      p(
        'Di Python, memilih jalan dilakukan dengan pernyataan `if`. Sub-bab ini membahasnya bersama dua pasangannya, `elif` dan `else`, serta satu aturan Python yang paling khas dan paling sering membuat pemula tersandung, yaitu spasi di awal baris yang menentukan baris mana ikut ke jalan mana.',
      ),

      terms(
        {
          term: '`if`',
          meaning:
            'Pernyataan yang menjalankan sekelompok baris hanya bila syaratnya benar. Bentuknya `if syarat:` diikuti baris-baris yang menjorok ke dalam. Syaratnya biasanya perbandingan dari sub-bab 2.5, misalnya `total >= 50000`.',
        },
        {
          term: 'block (blok)',
          meaning:
            'Sekelompok baris yang menjorok sama dalam di bawah baris yang diakhiri titik dua. Blok berakhir di baris pertama yang jorokannya kembali seperti semula. FAQ desain Python menyebut pengelompokan dengan indentasi ini sengaja dipilih supaya bentuk kode selalu sama dengan cara ia dibaca.',
        },
        {
          term: 'indentation (indentasi)',
          meaning:
            'Spasi di awal baris. Di Python indentasi bukan hiasan, melainkan bagian dari tata bahasa yang menentukan isi sebuah blok. PEP 8 menetapkan empat spasi untuk setiap tingkat, dan editor kode biasanya menyisipkannya saat kamu menekan Tab.',
        },
        {
          term: '`else`',
          meaning:
            'Bagian opsional setelah `if` yang dijalankan bila tidak ada syarat yang benar. Ia tidak punya syarat sendiri, sehingga ditulis `else:` saja. Satu `if` paling banyak punya satu `else`, dan `else` selalu berada paling akhir.',
        },
        {
          term: '`elif`',
          meaning:
            'Singkatan else if, menurut tutorial resmi, dibaca "el-if". Dipakai untuk memeriksa syarat berikutnya bila syarat sebelumnya salah. Boleh ada sebanyak yang dibutuhkan, dan hanya blok dari syarat benar pertama yang dijalankan.',
        },
        {
          term: 'conditional expression',
          meaning:
            'Bentuk satu baris untuk memilih antara dua nilai, `nilai_a if syarat else nilai_b`. Contohnya `"member" if member else "umum"`. Cocok untuk pilihan sederhana, tidak untuk menggantikan `if` yang berisi beberapa langkah.',
        },
        {
          term: '`pass`',
          meaning:
            'Pernyataan yang tidak melakukan apa pun. Tutorial resmi menyebutnya dipakai bila tata bahasa mewajibkan ada pernyataan tetapi program tidak perlu berbuat apa-apa, misalnya sebagai penanda tempat untuk aturan yang belum diputuskan.',
        },
      ),

      h2('1. Satu syarat dengan if'),
      code(
        'python',
        `
        total = int(input("Total belanja: "))
        if total >= 50000:
            print("Dapat diskon member")
            print("Selamat menikmati")
        print("Terima kasih")
        `,
        { filename: 'c_if.py' },
      ),
      code(
        'text',
        `
        $ python3 c_if.py
        Total belanja: 75000
        Dapat diskon member
        Selamat menikmati
        Terima kasih
        $ python3 c_if.py
        Total belanja: 30000
        Terima kasih
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Program yang sama dijalankan dua kali dengan ketikan berbeda. Baris `if total >= 50000:` diakhiri titik dua, dan dua baris di bawahnya menjorok empat spasi. Keduanya adalah blok milik `if`, sehingga hanya dijalankan bila syaratnya benar. Baris `print("Terima kasih")` kembali ke kolom paling kiri, sehingga berada di luar blok dan selalu dijalankan. Pada percobaan kedua, 30.000 tidak memenuhi syarat, jadi dua baris di dalam blok dilewati.',
      ),
      p(
        'Indentasi inilah yang membedakan Python dari banyak bahasa lain yang memakai kurung kurawal untuk menandai blok. FAQ desain Python menjelaskan alasannya, yaitu tidak ada perbedaan antara bentuk yang dilihat manusia dan struktur yang dibaca Python. Konsekuensinya, indentasi wajib konsisten. PEP 8 memakai empat spasi untuk setiap tingkat, dan materi ini mengikutinya.',
      ),

      h2('2. Dua jalan dengan else'),
      code(
        'python',
        `
        stok = int(input("Stok croissant: "))
        if stok > 0:
            print(f"Croissant tersedia, sisa {stok}")
        else:
            print("Croissant habis, tawarkan roti bakar")
        `,
        { filename: 'c_else.py' },
      ),
      code(
        'text',
        `
        $ python3 c_else.py
        Stok croissant: 3
        Croissant tersedia, sisa 3
        $ python3 c_else.py
        Stok croissant: 0
        Croissant habis, tawarkan roti bakar
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`else` menangkap semua keadaan yang tidak memenuhi syarat `if`. Tepat satu dari dua blok selalu dijalankan, tidak pernah keduanya dan tidak pernah tidak satu pun. `else` sejajar dengan `if` pasangannya, sama-sama di kolom paling kiri, dan isinya menjorok seperti isi `if`.',
      ),

      h2('3. Banyak tingkat dengan elif'),
      code(
        'python',
        `
        total = int(input("Total belanja: "))
        if total >= 200000:
            persen = 15
        elif total >= 100000:
            persen = 10
        elif total >= 50000:
            persen = 5
        else:
            persen = 0
        potongan = total * persen // 100
        print(f"Diskon {persen}%, potongan {potongan}, bayar {total - potongan}")
        `,
        { filename: 'c_diskon.py' },
      ),
      code(
        'text',
        `
        $ python3 c_diskon.py
        Total belanja: 30000
        Diskon 0%, potongan 0, bayar 30000
        $ python3 c_diskon.py
        Total belanja: 50000
        Diskon 5%, potongan 2500, bayar 47500
        $ python3 c_diskon.py
        Total belanja: 150000
        Diskon 10%, potongan 15000, bayar 135000
        $ python3 c_diskon.py
        Total belanja: 250000
        Diskon 15%, potongan 37500, bayar 212500
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Python memeriksa syarat dari atas ke bawah dan berhenti di syarat benar pertama. Untuk 150.000, syarat pertama salah, syarat kedua benar, sehingga `persen` menjadi 10 dan sisa syarat tidak diperiksa lagi. Tutorial resmi menyebut rangkaian `if`, `elif`, dan `elif` ini pengganti pernyataan switch atau case yang ada di bahasa lain. Perhatikan juga batasnya. Tepat 50.000 sudah mendapat 5 persen, karena syaratnya `>=`, lebih besar atau sama dengan.',
      ),
      p(
        'Urutan syaratnya disengaja dari tingkat tertinggi ke terendah. Karena hanya syarat benar pertama yang dijalankan, total 250.000 harus bertemu syarat 200.000 lebih dulu. Studi kasus di bawah memperlihatkan apa yang terjadi bila urutannya terbalik. Uji setiap tingkat tepat di batasnya, seperti 50.000 di atas, karena di batas itulah kesalahan `>` dan `>=` biasanya bersembunyi.',
      ),

      h2('4. If di dalam if'),
      code(
        'python',
        `
        member = True
        total = 45000
        if member:
            if total >= 50000:
                print("Diskon member berlaku")
            else:
                print(f"Belanja {50000 - total} lagi untuk dapat diskon")
        else:
            print("Daftar member untuk dapat diskon")
        `,
        { filename: 'c_nested.py' },
      ),
      code(
        'text',
        `
        $ python3 c_nested.py
        Belanja 5000 lagi untuk dapat diskon
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Sebuah blok boleh berisi `if` lain, dan setiap tingkat menambah empat spasi. `if member:` cukup ditulis begitu, tanpa `== True`, karena nilainya sudah bool. Di dalamnya, pemeriksaan kedua memilih pesan untuk member. Bentuk bersarang cocok di sini karena setiap kemungkinan punya pesannya sendiri. Bila yang dibutuhkan hanya satu keputusan, `if member and total >= 50000:` dari sub-bab 2.5 lebih ringkas dan lebih mudah dibaca. Zen of Python berkata flat is better than nested, yang datar lebih baik daripada yang bersarang.',
      ),

      h2('5. Pilihan satu baris dan pass'),
      code(
        'python',
        `
        member = True
        status = "member" if member else "umum"
        print(status)
        member = False
        print("member" if member else "umum")
        `,
        { filename: 'c_ternary.py' },
      ),
      code(
        'text',
        `
        $ python3 c_ternary.py
        member
        umum
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Conditional expression memilih salah satu dari dua nilai dalam satu baris. Bacanya seperti kalimat, "member" bila member benar, selain itu "umum". Karena hasilnya nilai, ia bisa langsung disimpan atau dicetak. Pakai bentuk ini hanya untuk pilihan sederhana di antara dua nilai.',
      ),
      code(
        'python',
        `
        total = 75000
        if total >= 1000000:
            pass  # aturan pesanan besar belum diputuskan
        print("Lanjut")
        `,
        { filename: 'c_pass.py' },
      ),
      code(
        'text',
        `
        $ python3 c_pass.py
        Lanjut
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Bu Rina belum memutuskan aturan untuk pesanan di atas satu juta, tetapi Dimas ingin menandai tempatnya. Blok `if` tidak boleh kosong, jadi `pass` mengisinya dengan pernyataan yang tidak berbuat apa-apa. Tutorial resmi menyebut kegunaan ini sebagai penanda tempat saat menulis kode baru. Komentar di sebelahnya menjelaskan kenapa tempat itu masih kosong.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis program yang memberi label stok. Stok 0 berlabel Habis, stok 1 sampai 5 berlabel Hampir habis, dan selebihnya Aman. Jalankan dengan 0, 3, dan 12, dan tebak labelnya sebelum menjalankan.',
      ),
      code(
        'python',
        `
        stok = int(input("Stok: "))
        if stok == 0:
            label = "Habis"
        elif stok <= 5:
            label = "Hampir habis"
        else:
            label = "Aman"
        print(label)
        `,
        { filename: 'c_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 c_coba.py
        Stok: 0
        Habis
        $ python3 c_coba.py
        Stok: 3
        Hampir habis
        $ python3 c_coba.py
        Stok: 12
        Aman
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Syarat `elif stok <= 5` tidak perlu menulis `stok >= 1`, karena ia hanya diperiksa bila syarat pertama salah, artinya stok pasti bukan 0. Inilah keuntungan urutan `elif`. Setiap syarat boleh menganggap syarat di atasnya sudah gagal. Pertanyaan untuk kamu pikirkan, bagaimana bila stok negatif karena salah ketik? Program ini memberinya label Hampir habis.',
      ),

      h2('Rangkuman'),
      ul(
        '`if syarat:` menjalankan blok di bawahnya hanya bila syaratnya benar. Blok ditandai indentasi empat spasi menurut PEP 8.',
        '`else:` dijalankan bila tidak ada syarat yang benar, sehingga tepat satu jalan selalu dipilih.',
        '`elif` memeriksa syarat berikutnya, dan hanya blok dari syarat benar pertama yang dijalankan. Urutkan tingkat dari yang paling ketat.',
        'If boleh bersarang, tetapi syarat gabungan dengan `and` sering lebih datar dan lebih mudah dibaca.',
        '`a if syarat else b` memilih satu dari dua nilai dalam satu baris, dan `pass` mengisi blok yang sengaja dibiarkan kosong.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebelum menulis versi di bagian 3, Dimas sempat menulis aturan diskon sesuai urutan di kertas Bu Rina, dari tingkat terendah. Seorang pelanggan yang belanja 250.000 protes karena hanya mendapat 5 persen.',
      ),
      code(
        'python',
        `
        total = int(input("Total belanja: "))
        if total >= 50000:
            persen = 5
        elif total >= 100000:
            persen = 10
        elif total >= 200000:
            persen = 15
        else:
            persen = 0
        print(f"Diskon {persen}%")
        `,
        { filename: 'c_terbalik.py' },
      ),
      code(
        'text',
        `
        $ python3 c_terbalik.py
        Total belanja: 250000
        Diskon 5%
        $ python3 c_terbalik.py
        Total belanja: 120000
        Diskon 5%
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap syarat di program ini benar secara terpisah. 250.000 memang minimal 50.000. Masalahnya, syarat itulah yang diperiksa pertama, langsung benar, dan pemeriksaan berhenti. Dua tingkat yang lebih tinggi tidak pernah tercapai oleh total berapa pun, karena setiap total yang memenuhi syarat 100.000 atau 200.000 pasti sudah memenuhi syarat 50.000 lebih dulu. Tidak ada error, dan percobaan dengan 60.000 pun memberi hasil yang benar, sehingga kesalahan ini mudah lolos.',
      ),
      p(
        'Ada dua perbaikan yang sama-sama benar. Urutkan dari tingkat tertinggi seperti di bagian 3, atau tulis setiap tingkat sebagai rentang lengkap seperti `elif 100000 <= total < 200000:`. Dimas memilih yang pertama karena lebih pendek, lalu menambah kebiasaan baru, yaitu mencoba satu angka di setiap tingkat. Empat percobaan di bagian 3 adalah hasil kebiasaan itu.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        total = 75000
        if total >= 50000:
        print("Dapat diskon")
        `,
        { filename: 'e_indent.py' },
      ),
      code(
        'text',
        `
        $ python3 e_indent.py
          File "/home/dimas/belajar-python/e_indent.py", line 3
            print("Dapat diskon")
            ^^^^^
        IndentationError: expected an indented block after 'if' statement on line 2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setelah baris berakhiran titik dua, Python mengharapkan baris yang menjorok. Pesannya sangat jelas, sebuah blok yang menjorok diharapkan setelah pernyataan `if` di baris 2. Tambahkan empat spasi di depan `print`.',
      ),
      code(
        'text',
        `
        total = 75000
        if total >= 50000
            print("Dapat diskon")
        `,
        { filename: 'e_colon.py' },
      ),
      code(
        'text',
        `
        $ python3 e_colon.py
          File "/home/dimas/belajar-python/e_colon.py", line 2
            if total >= 50000
                             ^
        SyntaxError: expected ':'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Titik dua di akhir baris `if` terlupa. Tanda topi menunjuk tepat ke tempat titik dua seharusnya berada. Kesalahan yang sama terjadi untuk `elif`, `else`, dan semua pernyataan lain yang membuka blok.',
      ),
      code(
        'text',
        `
        total = 75000
        if total = 50000:
            print("Pas 50 ribu")
        `,
        { filename: 'e_assign.py' },
      ),
      code(
        'text',
        `
        $ python3 e_assign.py
          File "/home/dimas/belajar-python/e_assign.py", line 2
            if total = 50000:
               ^^^^^^^^^^^^^
        SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu tanda sama dengan berarti simpan, dan menyimpan tidak sah di tempat syarat. Pesannya menyarankan `==` untuk membandingkan. Saran kedua, `:=`, adalah operator lain yang menyimpan sekaligus menghasilkan nilai, dan pemula hampir selalu membutuhkan yang pertama.',
      ),
      code(
        'text',
        `
        total = 75000
        if total >= 50000:
            print("Dapat diskon")
          print("Selamat menikmati")
        `,
        { filename: 'e_unindent.py' },
      ),
      code(
        'text',
        `
        $ python3 e_unindent.py
          File "/home/dimas/belajar-python/e_unindent.py", line 4
            print("Selamat menikmati")
                                      ^
        IndentationError: unindent does not match any outer indentation level
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris 4 menjorok dua spasi, tidak sama dengan blok di atasnya yang empat spasi, dan tidak sama dengan kolom paling kiri. Unindent berarti jorokan yang mundur, dan pesannya berkata jorokan itu tidak cocok dengan tingkat mana pun. Kerabat dekatnya muncul saat sebuah blok mencampur karakter tab dan spasi, misalnya dari kode yang disalin. Dalam percobaan terpisah, Python menolaknya dengan `TabError: inconsistent use of tabs and spaces in indentation`, dan PEP 8 memang menyebut Python melarang campuran itu. Atur editormu supaya tombol Tab menyisipkan empat spasi.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`IndentationError: expected an indented block after 'if' statement`",
            'Isi blok tidak menjorok',
            'Tambahkan empat spasi di depan isi blok',
          ],
          [
            "`SyntaxError: expected ':'`",
            'Titik dua di akhir baris terlupa',
            'Tambahkan titik dua',
          ],
          [
            "`SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?`",
            'Satu tanda sama dengan di dalam syarat',
            'Ganti dengan `==`',
          ],
          [
            '`IndentationError: unindent does not match any outer indentation level`',
            'Jorokan tidak sama dengan tingkat mana pun',
            'Samakan jorokan, pakai empat spasi untuk setiap tingkat',
          ],
          [
            "`SyntaxError: expected ':'` pada `else if`",
            'Menulis `else if` seperti di bahasa lain',
            'Pakai `elif`',
          ],
          [
            "`SyntaxError: 'elif' block follows an 'else' block`",
            '`elif` diletakkan setelah `else`',
            'Pindahkan `else` ke paling akhir',
          ],
        ],
        'Semua pesan keluar sungguhan dari Python 3.14.10, dua baris terakhir dari percobaan terpisah',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengurutkan tingkat dari yang paling longgar',
            'Urutan itu sama dengan tabel aturan di kertas',
            'Syarat longgar selalu benar lebih dulu, dan tingkat di bawahnya tidak pernah tercapai',
          ],
          [
            'Menulis beberapa `if` terpisah alih-alih `elif`',
            'Setiap aturan berdiri sendiri',
            'Semua `if` yang benar dijalankan, dan yang terakhir menimpa hasil sebelumnya',
          ],
          [
            'Menulis `if member == True:`',
            'Kalimatnya terasa lebih lengkap',
            'Tidak perlu, karena `member` sudah bool. PEP 8 menyarankan cukup `if member:`',
          ],
          [
            'Mencampur tab dan spasi',
            'Di layar keduanya tampak sama',
            'Python membedakannya dan menolak file dengan `TabError: inconsistent use of tabs and spaces in indentation`',
          ],
        ],
      ),
      p(
        'Baris pertama dan kedua tabel berasal dari akar yang sama, yaitu lupa bahwa urutan pemeriksaan adalah bagian dari logika. Dengan `elif`, hanya satu jalan yang dipilih, dan urutan menentukan jalan mana. Dengan beberapa `if` terpisah, setiap `if` diperiksa sendiri-sendiri, dan nilai `persen` bisa diisi tiga kali berturut-turut sehingga hanya yang terakhir bertahan. Cara paling andal untuk menangkap keduanya adalah menguji satu angka di setiap tingkat dan tepat di setiap batas, sebelum program dipakai pelanggan sungguhan.',
      ),
      callout(
        'tip',
        'Uji batasnya, bukan hanya tengahnya',
        'Untuk setiap aturan berambang, siapkan angka tepat di ambang, satu di bawahnya, dan satu di atasnya, misalnya 49999, 50000, dan 50001. Kesalahan `>` lawan `>=` hanya terlihat di angka tepat di ambang, dan angka tengah seperti 75000 tidak pernah menangkapnya.',
      ),

      references(
        {
          label: 'More Control Flow Tools: if Statements',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#if-statements',
          source: 'Python',
          note: 'elif sebagai singkatan else if dan pengganti switch',
        },
        {
          label: 'More Control Flow Tools: pass Statements',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#pass-statements',
          source: 'Python',
        },
        {
          label: 'Compound statements: The if statement',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#the-if-statement',
          source: 'Python',
        },
        {
          label: 'Conditional expressions',
          href: 'https://docs.python.org/3.14/reference/expressions.html#conditional-expressions',
          source: 'Python',
        },
        {
          label:
            'Design and History FAQ: Why does Python use indentation for grouping of statements?',
          href: 'https://docs.python.org/3.14/faq/design.html#why-does-python-use-indentation-for-grouping-of-statements',
          source: 'Python',
        },
        {
          label: 'PEP 8 – Style Guide for Python Code',
          href: 'https://peps.python.org/pep-0008/',
          source: 'Python',
          note: 'Bagian Indentation, empat spasi per tingkat',
        },
      ),
    ],
  ),
  written(
    'while',
    'Perulangan while',
    11,
    'Mengulang blok selama syaratnya benar, menelusuri setiap putaran, menanyakan ulang sampai jawaban sah, menjumlah sampai pengguna berhenti, while True dengan break, dan perulangan yang tidak pernah berhenti.',
    [
      p(
        'Kasir interaktif Dimas hanya bisa mencatat satu menu per pesanan. Begitu pelanggan memesan tiga menu, program harus dijalankan tiga kali dan totalnya dijumlah dengan tangan. Kasir juga kadang salah ketik, dan program langsung berhenti dengan `ValueError` padahal cukup ditanyakan ulang. Kedua masalah ini butuh hal yang sama, yaitu kemampuan mengulang langkah.',
      ),
      p(
        'Mengulang disebut perulangan, atau loop dalam bahasa Inggris yang dipakai hampir semua programmer. Python punya dua jenis, `while` dan `for`. Sub-bab ini membahas `while`, perulangan yang berjalan selama sebuah syarat benar, cocok untuk keadaan ketika kamu belum tahu berapa kali harus mengulang, misalnya sampai pelanggan selesai memesan.',
      ),

      terms(
        {
          term: 'loop (perulangan)',
          meaning:
            'Bagian program yang menjalankan blok yang sama berkali-kali. Setiap satu kali blok dijalankan disebut satu putaran, atau iteration. Kopi Pagi punya contoh nyatanya, yaitu kasir yang terus menanyakan menu berikutnya sampai pesanan ditutup.',
        },
        {
          term: '`while`',
          meaning:
            'Pernyataan yang mengulang bloknya selama syaratnya benar. Bentuknya `while syarat:` diikuti blok yang menjorok. Tutorial resmi menulis bahwa perulangan while berjalan selama syaratnya tetap benar. Syarat diperiksa sebelum setiap putaran, termasuk putaran pertama.',
        },
        {
          term: 'iteration (iterasi)',
          meaning:
            'Satu kali putaran sebuah perulangan, dibaca "i-te-ra-si". Perulangan yang menjual tiga croissant satu per satu berjalan tiga iterasi.',
        },
        {
          term: 'counter (penghitung)',
          meaning:
            'Variabel yang nilainya berubah di setiap putaran supaya syarat perulangan suatu saat menjadi salah, misalnya `stok -= 1`. Tanpa perubahan itu, syaratnya tidak pernah berubah dan perulangan tidak pernah berhenti.',
        },
        {
          term: 'sentinel (nilai penanda berhenti)',
          meaning:
            'Ketikan khusus yang disepakati sebagai tanda selesai, misalnya Enter tanpa isi atau kata selesai. Perulangan terus meminta masukan sampai nilai itu muncul. Namanya dari penjaga yang berjaga di gerbang.',
        },
        {
          term: '`break`',
          meaning:
            'Pernyataan yang langsung menghentikan perulangan terdalam yang sedang berjalan, lalu melanjutkan ke baris setelah perulangan. Tutorial resmi menyebutnya keluar dari perulangan for atau while terdalam. Sub-bab ini memakainya bersama `while True`, dan sub-bab 3.4 membahasnya lebih jauh.',
        },
        {
          term: 'infinite loop',
          meaning:
            'Perulangan yang tidak pernah berhenti karena syaratnya tidak pernah menjadi salah. Programnya tampak macet atau terus bertanya. Hentikan dengan menekan Ctrl dan C, yang memunculkan `KeyboardInterrupt` seperti di sub-bab 1.5.',
        },
      ),

      h2('1. Mengulang selama syarat benar'),
      code(
        'python',
        `
        stok = 3
        while stok > 0:
            print(f"Jual 1 croissant, sisa {stok - 1}")
            stok -= 1
        print("Croissant habis")
        `,
        { filename: 'w_stok.py' },
      ),
      code(
        'text',
        `
        $ python3 w_stok.py
        Jual 1 croissant, sisa 2
        Jual 1 croissant, sisa 1
        Jual 1 croissant, sisa 0
        Croissant habis
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      table(
        ['Putaran', '`stok` sebelum', 'Syarat `stok > 0`', 'Yang tercetak', '`stok` sesudah'],
        [
          ['1', '3', '`True`', 'Jual 1 croissant, sisa 2', '2'],
          ['2', '2', '`True`', 'Jual 1 croissant, sisa 1', '1'],
          ['3', '1', '`True`', 'Jual 1 croissant, sisa 0', '0'],
          ['tidak ada', '0', '`False`', 'perulangan selesai', ''],
        ],
      ),
      p(
        'Tabel ini menelusuri apa yang dikerjakan Python. Sebelum setiap putaran, syarat `stok > 0` diperiksa. Selama benar, blok dijalankan, dan baris `stok -= 1` membuat stok berkurang satu. Setelah putaran ketiga stok menjadi 0, syarat menjadi salah, dan Python melompat ke baris pertama setelah blok, yaitu Croissant habis. Menelusuri perulangan dengan tabel seperti ini adalah cara terbaik memahami perulangan yang hasilnya mengejutkan.',
      ),

      h2('2. Menanyakan ulang sampai jawabannya sah'),
      code(
        'python',
        `
        teks = input("Jumlah gelas: ").strip()
        while not teks.isdigit():
            print("Ketik angka saja, misalnya 3")
            teks = input("Jumlah gelas: ").strip()
        jumlah = int(teks)
        print(f"Total: {jumlah * 18000}")
        `,
        { filename: 'w_valid.py' },
      ),
      code(
        'text',
        `
        $ python3 w_valid.py
        Jumlah gelas: tiga
        Ketik angka saja, misalnya 3
        Jumlah gelas: 3 gelas
        Ketik angka saja, misalnya 3
        Jumlah gelas: 3
        Total: 54000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Ini jawaban untuk `ValueError` di sub-bab 2.6. Program bertanya sekali sebelum perulangan. Selama ketikannya bukan angka, ia menjelaskan kesalahannya lalu bertanya lagi. Baris `teks = input(...)` di dalam blok adalah kuncinya. Tanpa baris itu, `teks` tidak pernah berubah dan program akan mencetak pesan yang sama tanpa henti. Begitu ketikannya angka, syarat menjadi salah, dan baru saat itulah `int(teks)` dijalankan, sehingga tidak mungkin gagal.',
      ),

      h2('3. Menjumlah sampai pengguna berhenti'),
      code(
        'python',
        `
        total = 0
        jumlah_item = 0
        harga = input("Harga (Enter kosong untuk selesai): ")
        while harga != "":
            total += int(harga)
            jumlah_item += 1
            harga = input("Harga (Enter kosong untuk selesai): ")
        print(f"{jumlah_item} item, total {total}")
        `,
        { filename: 'w_total.py' },
      ),
      code(
        'text',
        `
        $ python3 w_total.py
        Harga (Enter kosong untuk selesai): 18000
        Harga (Enter kosong untuk selesai): 22000
        Harga (Enter kosong untuk selesai): 20000
        Harga (Enter kosong untuk selesai):
        3 item, total 60000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua variabel dimulai dari nol sebelum perulangan, `total` untuk jumlah rupiah dan `jumlah_item` untuk banyaknya menu. Polanya disebut akumulasi, menumpuk sedikit demi sedikit di setiap putaran. Pengguna menekan Enter tanpa isi sebagai tanda selesai, sehingga `input` mengembalikan teks kosong dan syarat `harga != ""` menjadi salah. Nilai penanda seperti ini disebut sentinel. Ia dipilih karena tidak mungkin menjadi harga yang sah.',
      ),

      h2('4. while True dengan break'),
      code(
        'python',
        `
        while True:
            kode = input("Kode menu (selesai untuk berhenti): ").strip()
            if kode == "selesai":
                break
            print(f"Dicatat: {kode}")
        print("Pesanan ditutup")
        `,
        { filename: 'w_break.py' },
      ),
      code(
        'text',
        `
        $ python3 w_break.py
        Kode menu (selesai untuk berhenti): KP-01
        Dicatat: KP-01
        Kode menu (selesai untuk berhenti): MK-02
        Dicatat: MK-02
        Kode menu (selesai untuk berhenti): selesai
        Pesanan ditutup
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`while True` adalah perulangan yang syaratnya selalu benar, jadi ia hanya berhenti karena `break`. Bentuk ini menghindari pertanyaan yang ditulis dua kali seperti di bagian 2 dan 3, karena pertanyaannya cukup ditulis sekali di awal blok. Saat kode yang diketik adalah selesai, `break` langsung keluar dari perulangan, dan baris `print(f"Dicatat: ...")` tidak dijalankan untuk putaran itu. Dengan `while True`, pastikan selalu ada jalan keluar yang pasti tercapai.',
      ),

      h2('5. Perulangan yang tidak pernah berhenti'),
      code(
        'python',
        `
        selesai = False
        while not selesai:
            kode = input("Kode menu: ").strip()
            if kode == "selesai":
                print("Menutup pesanan")
        `,
        { filename: 'w_lupa.py' },
      ),
      code(
        'text',
        `
        $ python3 w_lupa.py
        Kode menu: KP-01
        Kode menu: selesai
        Menutup pesanan
        Kode menu: ^CTraceback (most recent call last):
          File "/home/dimas/belajar-python/w_lupa.py", line 3, in <module>
            kode = input("Kode menu: ").strip()
                   ~~~~~^^^^^^^^^^^^^^^
        KeyboardInterrupt
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Program ini bermaksud berhenti saat pengguna mengetik selesai. Ia memang mencetak Menutup pesanan, tetapi lalu bertanya lagi. Penyebabnya, tidak ada baris yang mengubah `selesai` menjadi `True`, jadi syarat `not selesai` selalu benar. Inilah infinite loop. Dimas menghentikannya dengan Ctrl dan C, dan Python mencetak traceback `KeyboardInterrupt` yang menunjuk baris tempat program sedang menunggu. Perbaikannya satu baris, `selesai = True`, di dalam blok `if`.',
      ),
      p(
        'Infinite loop yang tidak bertanya lebih membingungkan, karena program terlihat diam saja tanpa tanda apa pun. Bila programmu tidak selesai-selesai, tekan Ctrl dan C, lalu baca baris `File` di traceback untuk tahu perulangan mana yang sedang berjalan. Penyebabnya hampir selalu sama, yaitu variabel di syarat yang tidak pernah diubah di dalam blok.',
      ),

      h2('Coba sendiri'),
      p(
        'Berapa gelas kopi susu seharga 18.000 yang pertama kali membuat total melewati 100.000? Tulis dengan `while`, dan tebak dulu jawabannya.',
      ),
      code(
        'python',
        `
        jumlah = 0
        while jumlah * 18000 <= 100000:
            jumlah += 1
        print(f"{jumlah} gelas melewati 100.000, yaitu {jumlah * 18000}")
        `,
        { filename: 'w_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 w_coba.py
        6 gelas melewati 100.000, yaitu 108000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Lima gelas berjumlah 90.000, masih di bawah 100.000, sehingga perulangan berjalan sekali lagi. Enam gelas berjumlah 108.000 dan syaratnya menjadi salah. Coba ganti `<=` dengan `<` dan pikirkan apakah hasilnya berubah. Untuk angka ini tidak, tetapi untuk harga 20.000 hasilnya berbeda, karena lima gelas tepat 100.000.',
      ),

      h2('Rangkuman'),
      ul(
        '`while syarat:` mengulang bloknya selama syarat benar, dan syaratnya diperiksa sebelum setiap putaran.',
        'Setiap perulangan butuh sesuatu di dalam blok yang suatu saat membuat syaratnya salah, misalnya `stok -= 1` atau `input` yang baru.',
        'Pola akumulasi memulai total dari nol sebelum perulangan, lalu menambahnya di setiap putaran.',
        'Nilai penanda seperti Enter kosong atau kata selesai memberi pengguna cara menghentikan perulangan.',
        '`while True` berhenti hanya lewat `break`. Infinite loop dihentikan dengan Ctrl dan C.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menggabungkan dua pola, menjumlah sampai pengguna berhenti dan menolak ketikan yang bukan angka, menjadi kasir penjumlah yang tidak pernah berhenti karena salah ketik.',
      ),
      code(
        'python',
        `
        total = 0
        while True:
            teks = input("Harga (Enter kosong untuk selesai): ").strip()
            if teks == "":
                break
            if not teks.isdigit():
                print("Bukan angka, ulangi")
                continue
            total += int(teks)
        print(f"Total: {total}")
        `,
        { filename: 'w_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 w_studi.py
        Harga (Enter kosong untuk selesai): 18000
        Harga (Enter kosong untuk selesai): 22.000
        Bukan angka, ulangi
        Harga (Enter kosong untuk selesai): 22000
        Harga (Enter kosong untuk selesai): abc
        Bukan angka, ulangi
        Harga (Enter kosong untuk selesai):
        Total: 40000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Satu pernyataan baru muncul di sini, `continue`, yang langsung melompat ke putaran berikutnya tanpa menjalankan sisa blok. Ketikan yang bukan angka tidak pernah sampai ke baris `total += int(teks)`, sehingga `int` tidak mungkin gagal. Sub-bab 3.4 membahas `continue` bersama `break`. Hasilnya 40.000, yaitu 18.000 ditambah 22.000. Dua ketikan yang salah ditolak tanpa merusak total.',
      ),
      p(
        'Ada satu pilihan desain yang patut dicatat. Ketikan 22.000 ditolak, padahal sub-bab 2.6 sudah menunjukkan cara menerimanya dengan `replace(".", "")`. Dimas sengaja memilih menolak dulu supaya aturannya sederhana, lalu mencatatnya sebagai perbaikan berikutnya. Program kasir di sub-bab 3.6 menerima kedua bentuk. Memutuskan apa yang diterima dan apa yang ditolak adalah bagian pekerjaan, bukan sekadar urusan kode.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        while harga != "":
            harga = input("Harga: ")
        `,
        { filename: 'w_nama.py' },
      ),
      code(
        'text',
        `
        $ python3 w_nama.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/w_nama.py", line 1, in <module>
            while harga != "":
                  ^^^^^
        NameError: name 'harga' is not defined
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Syarat `while` diperiksa sebelum putaran pertama, saat `harga` belum pernah dibuat. Python tidak menunggu sampai baris di dalam blok. Siapkan nilai awalnya sebelum perulangan, seperti `harga = input(...)` di bagian 3, atau pakai pola `while True` di bagian 4 yang tidak membutuhkan nilai awal.',
      ),
      p(
        'Gejala kedua bukan pesan error, melainkan program yang tidak pernah selesai, seperti di bagian 5. Tekan Ctrl dan C, lalu baca traceback `KeyboardInterrupt`. Baris `File` paling bawah menunjukkan di mana program sedang berputar. Periksa apakah variabel di syarat perulangan itu benar-benar diubah di dalam bloknya.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`NameError: name 'harga' is not defined` di baris `while`",
            'Variabel di syarat belum punya nilai awal',
            'Beri nilai awal sebelum perulangan, atau pakai `while True`',
          ],
          [
            'Program terus bertanya atau diam tidak selesai',
            'Variabel di syarat tidak pernah diubah di dalam blok',
            'Tekan Ctrl dan C, lalu ubah variabelnya di dalam blok',
          ],
          [
            '`KeyboardInterrupt` di akhir traceback',
            'Program dihentikan dengan Ctrl dan C',
            'Tidak ada, ini cara normal menghentikan program',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Lupa memanggil `input` lagi di dalam blok',
            'Pertanyaannya sudah ditulis di atas perulangan',
            'Jawaban lama dipakai terus, dan perulangan tidak pernah berhenti',
          ],
          [
            'Memakai `<` padahal maksudnya `<=`, atau sebaliknya',
            'Keduanya terlihat mirip',
            'Perulangan berjalan satu kali terlalu banyak atau terlalu sedikit',
          ],
          [
            'Memakai `while` dengan penghitung untuk jumlah putaran yang sudah pasti',
            '`while` bisa melakukan semuanya',
            'Bisa, tetapi `for` dengan `range` di sub-bab 3.3 lebih singkat dan tidak bisa lupa menambah penghitung',
          ],
          [
            'Memakai `while True` tanpa memastikan `break` tercapai',
            'Ada `break` di suatu tempat di dalam blok',
            'Bila syarat `break` tidak pernah benar, program berputar selamanya',
          ],
        ],
      ),
      p(
        'Baris pertama tabel adalah penyebab paling sering di balik program yang macet, dan bagian 2 sengaja menunjuk baris kuncinya. Biasakan bertanya satu hal setiap kali menulis `while`, yaitu apa yang berubah di setiap putaran sehingga syarat ini suatu saat salah. Bila jawabannya tidak ada, perulangannya tidak akan berhenti.',
      ),
      callout(
        'tip',
        'Tanya diri sendiri sebelum menulis while',
        'Sebelum mengetik `while`, jawab tiga pertanyaan. Apa syarat berhentinya? Baris mana yang membuat syarat itu suatu saat terpenuhi? Apa yang dilihat pengguna bila ia ingin berhenti lebih awal? Perulangan yang ketiga jawabannya jelas hampir tidak pernah macet.',
      ),

      references(
        {
          label: 'An Informal Introduction to Python: First Steps Towards Programming',
          href: 'https://docs.python.org/3.14/tutorial/introduction.html#first-steps-towards-programming',
          source: 'Python',
          note: 'Perulangan while pertama di tutorial resmi',
        },
        {
          label: 'More Control Flow Tools: break and continue Statements',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#break-and-continue-statements',
          source: 'Python',
        },
        {
          label: 'Compound statements: The while statement',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#the-while-statement',
          source: 'Python',
        },
        {
          label: 'Built-in Exceptions: KeyboardInterrupt',
          href: 'https://docs.python.org/3.14/builtins/exceptions.html#KeyboardInterrupt',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'for-dan-range',
    'Perulangan for dan range',
    12,
    'Mengulang untuk setiap isi sebuah deretan, mengulang karakter teks, deretan angka dengan range beserta batas akhirnya, nomor urut dengan enumerate, dua deretan sekaligus dengan zip, dan menjumlah dengan for.',
    [
      p(
        'Bu Rina ingin mencetak daftar menu bernomor lengkap dengan harganya untuk ditempel di meja kasir. Dengan `while`, Dimas harus membuat penghitung, memeriksanya di setiap putaran, dan tidak boleh lupa menambahnya. Padahal yang ia inginkan sederhana, lakukan sesuatu untuk setiap menu, satu per satu, dari yang pertama sampai yang terakhir.',
      ),
      p(
        'Untuk keperluan itu Python punya perulangan `for`. Tutorial resmi menjelaskan bahwa `for` di Python mengulang setiap isi sebuah deretan, seperti list atau string, sesuai urutannya. Kamu tidak perlu mengurus penghitung sama sekali. Sub-bab ini membahas `for` bersama tiga fungsi bawaan yang hampir selalu menemaninya, yaitu `range`, `enumerate`, dan `zip`.',
      ),

      terms(
        {
          term: '`for`',
          meaning:
            'Perulangan yang menjalankan bloknya satu kali untuk setiap isi sebuah deretan. Bentuknya `for nama in deretan:`. Pada setiap putaran, `nama` ditempelkan ke isi berikutnya. Perulangan berhenti sendiri saat isinya habis.',
        },
        {
          term: 'list (pratinjau)',
          meaning:
            'Deretan nilai di dalam kurung siku dipisah koma, misalnya `["Kopi susu", "Latte"]`. Sub-bab ini hanya memakainya sebagai bahan perulangan. Cara membuat, mengubah, dan mengambil isinya dibahas tuntas di sub-bab 4.1.',
        },
        {
          term: 'iterable',
          meaning:
            'Sebutan dokumentasi untuk apa pun yang bisa diulang isinya satu per satu, dibaca "i-te-re-bel". List, string, dan hasil `range` adalah iterable. Bilangan bulat bukan, sehingga `for i in 5` ditolak dengan `TypeError`.',
        },
        {
          term: '`range()`',
          meaning:
            'Fungsi bawaan yang menghasilkan deretan bilangan bulat. `range(5)` memberi 0 sampai 4, `range(1, 6)` memberi 1 sampai 5, dan argumen ketiga adalah langkahnya. Tutorial resmi menegaskan batas akhirnya tidak pernah ikut.',
        },
        {
          term: '`enumerate()`',
          meaning:
            'Fungsi bawaan yang memberi nomor urut bersama setiap isi deretan. `enumerate(menus, start=1)` menghasilkan pasangan 1 dan menu pertama, 2 dan menu kedua, dan seterusnya. Tanpa `start`, penomoran dimulai dari 0.',
        },
        {
          term: '`zip()`',
          meaning:
            'Fungsi bawaan yang memasangkan isi dua deretan atau lebih menurut posisinya, seperti ritsleting yang mengunci gigi kiri dan kanan. `zip(menus, hargas)` memasangkan menu pertama dengan harga pertama. Dokumentasi menyebut ia berhenti di deretan terpendek.',
        },
        {
          term: '`sum()`',
          meaning:
            'Fungsi bawaan yang menjumlah semua isi deretan angka. `sum([18000, 22000, 12000])` menghasilkan 52000. Ia mengerjakan pola akumulasi dari sub-bab 3.2 dalam satu pemanggilan.',
        },
      ),

      h2('1. Mengulang untuk setiap isi deretan'),
      code(
        'python',
        `
        for menu in ["Kopi susu", "Latte", "Teh tarik"]:
            print(f"- {menu}")
        print("Menu selesai dicetak")
        `,
        { filename: 'f_menu.py' },
      ),
      code(
        'text',
        `
        $ python3 f_menu.py
        - Kopi susu
        - Latte
        - Teh tarik
        Menu selesai dicetak
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baca baris `for` seperti kalimat, untuk setiap menu di dalam deretan ini, jalankan blok di bawahnya. Pada putaran pertama `menu` berisi Kopi susu, kedua Latte, ketiga Teh tarik. Setelah isinya habis, perulangan selesai dengan sendirinya dan Python lanjut ke baris setelah blok. Tidak ada penghitung yang harus ditambah dan tidak ada syarat berhenti yang bisa terlupa, sehingga `for` tidak bisa menjadi infinite loop karena lupa mengubah variabel.',
      ),
      code(
        'python',
        `
        for huruf in "KP-01":
            print(huruf)
        `,
        { filename: 'f_huruf.py' },
      ),
      code(
        'text',
        `
        $ python3 f_huruf.py
        K
        P
        -
        0
        1
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'String juga deretan, yaitu deretan karakter, sehingga `for` mengulang karakternya satu per satu, termasuk tanda hubung. Ini cara memeriksa setiap karakter sebuah kode, misalnya menghitung berapa digit di dalamnya.',
      ),

      h2('2. Deretan angka dengan range'),
      code(
        'python',
        `
        for i in range(3):
            print(i, end=" ")
        print()
        for i in range(1, 6):
            print(i, end=" ")
        print()
        for i in range(0, 101, 25):
            print(i, end=" ")
        print()
        for i in range(5, 0, -1):
            print(i, end=" ")
        print()
        print(range(5))
        print(list(range(5)))
        `,
        { filename: 'f_range.py' },
      ),
      code(
        'text',
        `
        $ python3 f_range.py
        0 1 2
        1 2 3 4 5
        0 25 50 75 100
        5 4 3 2 1
        range(0, 5)
        [0, 1, 2, 3, 4]
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      table(
        ['Bentuk', 'Menghasilkan', 'Catatan'],
        [
          ['`range(3)`', '0 1 2', 'Mulai dari 0, berhenti sebelum 3'],
          ['`range(1, 6)`', '1 2 3 4 5', 'Mulai dari 1, berhenti sebelum 6'],
          ['`range(0, 101, 25)`', '0 25 50 75 100', 'Argumen ketiga adalah langkah'],
          ['`range(5, 0, -1)`', '5 4 3 2 1', 'Langkah negatif menghitung mundur'],
        ],
      ),
      p(
        'Aturan terpenting ditegaskan tutorial resmi, batas akhir tidak pernah ikut. `range(1, 6)` berhenti di 5, sehingga untuk satu sampai lima kamu menulis 6. Aturan ini sejalan dengan slicing di sub-bab 2.3, yang juga tidak menyertakan posisi akhir. Baris `print(range(5))` memperlihatkan bahwa range bukan list. Tutorial menyebutnya objek yang memberi isinya satu per satu saat diulang, sehingga tidak perlu membuat seluruh deretan di memori. `list(range(5))` mengubahnya menjadi list bila kamu memang ingin melihat isinya.',
      ),

      h2('3. Nomor urut dengan enumerate'),
      code(
        'python',
        `
        menus = ["Kopi susu", "Latte", "Teh tarik"]
        for nomor, menu in enumerate(menus, start=1):
            print(f"{nomor}. {menu}")
        `,
        { filename: 'f_enumerate.py' },
      ),
      code(
        'text',
        `
        $ python3 f_enumerate.py
        1. Kopi susu
        2. Latte
        3. Teh tarik
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tutorial resmi menyarankan `enumerate` bila kamu butuh nomor posisi bersama isinya. Setiap putaran memberi dua nilai, nomor dan menu, yang ditangkap dua nama sekaligus seperti `menu, harga = "Latte", 22000` di sub-bab 2.1. `start=1` membuat penomoran dimulai dari satu, karena daftar menu untuk manusia tidak dimulai dari nol.',
      ),

      h2('4. Dua deretan sekaligus dengan zip'),
      code(
        'python',
        `
        menus = ["Kopi susu", "Latte", "Teh tarik"]
        hargas = [18000, 22000, 12000]
        for menu, harga in zip(menus, hargas):
            print(f"{menu:<10}{harga:>7,}".replace(",", "."))
        `,
        { filename: 'f_zip.py' },
      ),
      code(
        'text',
        `
        $ python3 f_zip.py
        Kopi susu  18.000
        Latte      22.000
        Teh tarik  12.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Menu dan harga disimpan di dua deretan terpisah yang urutannya sama. `zip` memasangkan isi pertama dengan isi pertama, kedua dengan kedua, dan seterusnya. Nama `hargas` hanya kebiasaan penulis untuk menandai deretan berisi banyak harga, bukan aturan Python. Bentuk dua deretan sejajar ini rapuh, karena menambah menu di satu deretan tanpa menambah harga di deretan lain langsung merusak pasangannya. Bab 4 memperkenalkan dict yang menyimpan menu dan harganya bersama.',
      ),

      h2('5. Menjumlah dan nama setelah perulangan'),
      code(
        'python',
        `
        hargas = [18000, 22000, 12000]
        total = 0
        for harga in hargas:
            total += harga
        print(total)
        print(sum(hargas))
        `,
        { filename: 'f_jumlah.py' },
      ),
      code(
        'text',
        `
        $ python3 f_jumlah.py
        52000
        52000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pola akumulasi dari sub-bab 3.2 terasa lebih ringan dengan `for`, karena tidak ada penghitung. Python bahkan menyediakan `sum` yang mengerjakan hal yang sama dalam satu baris. Pakai `sum` untuk penjumlahan biasa, dan tulis perulangan sendiri bila setiap isi perlu diperiksa atau diubah sebelum dijumlah.',
      ),
      code(
        'python',
        `
        for gelas in range(3):
            pass
        print(gelas)
        `,
        { filename: 'f_setelah.py' },
      ),
      code(
        'text',
        `
        $ python3 f_setelah.py
        2
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Nama yang dipakai `for` tetap ada setelah perulangan selesai, dan isinya nilai terakhir, 2. Ini kadang berguna, tetapi lebih sering menjadi sumber kebingungan bila nama yang sama dipakai lagi di bawahnya. Bila deretannya kosong, perulangan tidak berjalan sama sekali dan nama itu tidak pernah dibuat.',
      ),

      h2('Coba sendiri'),
      p(
        'Cetak harga Latte untuk satu sampai lima gelas dengan titik ribuan. Tebak dulu angka di baris terakhir, lalu periksa bahwa range-mu benar-benar sampai lima.',
      ),
      code(
        'python',
        `
        for gelas in range(1, 6):
            print(f"{gelas} Latte = {gelas * 22000:,}".replace(",", "."))
        `,
        { filename: 'f_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 f_coba.py
        1 Latte = 22.000
        2 Latte = 44.000
        3 Latte = 66.000
        4 Latte = 88.000
        5 Latte = 110.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Lima gelas Latte berjumlah 110.000, sama dengan Coba sendiri di sub-bab 1.1. Kunci soal ini adalah `range(1, 6)`, bukan `range(1, 5)`, karena angka akhir tidak ikut.',
      ),

      h2('Rangkuman'),
      ul(
        '`for nama in deretan:` menjalankan blok satu kali untuk setiap isi, dan berhenti sendiri saat isinya habis.',
        'List dan string bisa diulang. Bilangan bulat tidak, sehingga deretan angka dibuat dengan `range`.',
        '`range(awal, akhir, langkah)` tidak pernah menyertakan akhir. Untuk satu sampai lima, tulis `range(1, 6)`.',
        '`enumerate(deretan, start=1)` memberi nomor urut, dan `zip(a, b)` memasangkan dua deretan menurut posisi.',
        '`sum` menjumlah deretan angka, dan nama yang dipakai `for` tetap berisi nilai terakhir setelah perulangan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas membuat daftar menu bernomor untuk meja kasir, lengkap dengan harga promo pembukaan cabang baru, yaitu potongan 10 persen.',
      ),
      code(
        'python',
        `
        menus = ["Kopi susu", "Americano", "Latte", "Teh tarik"]
        hargas = [18000, 15000, 22000, 12000]
        print(f"{'No':<4}{'Menu':<11}{'Harga':>8}{'Promo':>8}")
        for nomor, menu in enumerate(menus, start=1):
            harga = hargas[nomor - 1]
            promo = harga * 90 // 100
            print(f"{nomor:<4}{menu:<11}{harga:>8}{promo:>8}")
        `,
        { filename: 'f_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 f_studi.py
        No  Menu          Harga   Promo
        1   Kopi susu     18000   16200
        2   Americano     15000   13500
        3   Latte         22000   19800
        4   Teh tarik     12000   10800
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Harga diambil dengan `hargas[nomor - 1]`, cara mengambil isi list menurut posisinya yang mirip indeks string di sub-bab 2.3. Dikurangi satu karena nomor dimulai dari 1 sedangkan posisi dimulai dari 0. Harga promo dihitung `harga * 90 // 100`, yaitu 90 persen dengan pembagian bulat, sehingga tetap rupiah utuh. Kolom header memakai lebar yang sama dengan isinya, sehingga semuanya rata.',
      ),
      p(
        'Program ini benar, tetapi Dimas menyadari kelemahannya. Pengurangan `nomor - 1` adalah jenis hitungan yang mudah salah, dan dua deretan sejajar mudah tidak sinkron. Bila suatu saat Bu Rina menambah Teh lemon di `menus` tetapi lupa menambah harganya di `hargas`, baris kelima gagal dengan `IndexError`. Versi dengan `zip` dari bagian 4 tidak gagal, melainkan diam-diam tidak mencetak Teh lemon sama sekali, dan bagian kesalahan umum membahas kenapa itu lebih berbahaya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'python',
        `
        jumlah = 5
        for gelas in jumlah:
            print(gelas)
        `,
        { filename: 'f_int.py' },
      ),
      code(
        'text',
        `
        $ python3 f_int.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/f_int.py", line 2, in <module>
            for gelas in jumlah:
                         ^^^^^^
        TypeError: 'int' object is not iterable
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Maksudnya mengulang lima kali, tetapi yang ditulis adalah mengulang isi angka 5, dan angka tidak punya isi untuk diulang. Not iterable berarti tidak bisa diulang. Perbaikannya `for gelas in range(jumlah):`.',
      ),
      code(
        'python',
        `
        for gelas in range(2.5):
            print(gelas)
        `,
        { filename: 'f_float.py' },
      ),
      code(
        'text',
        `
        $ python3 f_float.py
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/f_float.py", line 1, in <module>
            for gelas in range(2.5):
                         ~~~~~^^^^^
        TypeError: 'float' object cannot be interpreted as an integer
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`range` hanya menerima bilangan bulat. Float sering datang tanpa disadari dari pembagian dengan garis miring, misalnya `range(total / 18000)`. Pakai `//` supaya hasilnya int, atau ubah dengan `int()` bila memang pecahannya boleh dibuang.',
      ),
      code(
        'python',
        `
        menus = ["Kopi susu", "Latte", "Teh tarik"]
        hargas = [18000, 22000]
        for menu, harga in zip(menus, hargas, strict=True):
            print(menu, harga)
        `,
        { filename: 'f_strict.py' },
      ),
      code(
        'text',
        `
        $ python3 f_strict.py
        Kopi susu 18000
        Latte 22000
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/f_strict.py", line 3, in <module>
            for menu, harga in zip(menus, hargas, strict=True):
                               ~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
        ValueError: zip() argument 2 is shorter than argument 1
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Harga Teh tarik terlupa. Dengan `strict=True`, `zip` memeriksa bahwa semua deretan sama panjang, dan menolak dengan `ValueError` begitu salah satunya habis lebih dulu. Dua baris pertama sempat tercetak karena pemeriksaannya terjadi saat deretan kedua ternyata habis. Pesannya jelas, argumen kedua lebih pendek dari argumen pertama.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`TypeError: 'int' object is not iterable`",
            'Mengulang sebuah angka, bukan deretan',
            'Pakai `range(angka)`',
          ],
          [
            "`TypeError: 'float' object cannot be interpreted as an integer`",
            'Float diberikan ke `range`, sering dari pembagian `/`',
            'Pakai `//` atau `int()`',
          ],
          [
            '`ValueError: zip() argument 2 is shorter than argument 1`',
            'Deretan yang dipasangkan tidak sama panjang, dengan `strict=True`',
            'Lengkapi deretan yang kurang',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `range(1, 5)` untuk satu sampai lima',
            'Angka lima tertulis di sana',
            'Batas akhir tidak ikut, sehingga perulangan berhenti di 4',
          ],
          [
            'Memakai `zip` tanpa `strict=True` untuk deretan yang harus sama panjang',
            '`zip` tidak pernah error',
            'Dokumentasi menyebut `zip` berhenti di deretan terpendek, sehingga isi yang tidak punya pasangan hilang diam-diam',
          ],
          [
            'Menulis `for i in range(len(menus)):` lalu `menus[i]`',
            'Cara ini umum di bahasa lain',
            'Bisa, tetapi `for menu in menus` atau `enumerate` lebih singkat dan tidak bisa salah indeks',
          ],
          [
            'Memakai nama variabel perulangan lagi di bawah perulangan',
            'Namanya sudah ada',
            'Isinya nilai terakhir, atau tidak pernah dibuat bila deretannya kosong',
          ],
        ],
      ),
      code(
        'python',
        `
        for gelas in range(1, 5):
            print(f"{gelas} gelas = {gelas * 22000}")
        `,
        { filename: 'f_offbyone.py' },
      ),
      code(
        'text',
        `
        $ python3 f_offbyone.py
        1 gelas = 22000
        2 gelas = 44000
        3 gelas = 66000
        4 gelas = 88000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris kedua tabel lebih berbahaya daripada yang pertama, karena kesalahan pertama masih terlihat di keluaran, empat baris padahal harusnya lima. `zip` tanpa `strict` yang kehilangan satu menu tidak meninggalkan jejak apa pun. Daftar menu tercetak rapi, hanya kurang satu, dan tidak ada yang sadar sampai pelanggan menanyakan menu yang hilang. Tambahkan `strict=True` setiap kali deretan yang dipasangkan memang seharusnya sama panjang.',
      ),
      callout(
        'tip',
        'Pilih for atau while',
        'Pakai `for` bila kamu tahu deretan yang diulang, entah list, string, atau range dengan jumlah tertentu. Pakai `while` bila perulangan bergantung pada sesuatu yang belum diketahui, seperti ketikan pengguna atau stok yang berubah. Bila ragu, `for` hampir selalu lebih aman karena tidak bisa lupa menambah penghitung.',
      ),

      references(
        {
          label: 'More Control Flow Tools: for Statements',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#for-statements',
          source: 'Python',
        },
        {
          label: 'More Control Flow Tools: The range() Function',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#the-range-function',
          source: 'Python',
          note: 'Batas akhir yang tidak ikut dan range sebagai iterable',
        },
        {
          label: 'Data Structures: Looping Techniques',
          href: 'https://docs.python.org/3.14/tutorial/datastructures.html#looping-techniques',
          source: 'Python',
          note: 'enumerate dan zip',
        },
        {
          label: 'Built-in Functions: zip',
          href: 'https://docs.python.org/3.14/builtins/functions.html#zip',
          source: 'Python',
          note: 'Berhenti di deretan terpendek, dan pilihan strict',
        },
        {
          label: 'Compound statements: The for statement',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#the-for-statement',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'pola-perulangan',
    'break, continue, dan Pola Perulangan',
    11,
    'Berhenti lebih awal dengan break, melewati satu putaran dengan continue, else pada perulangan untuk pencarian yang gagal, pola menghitung dan mencari nilai terbesar, serta perulangan bersarang dan batas kerja break.',
    [
      p(
        'Di akhir hari, Bu Rina punya daftar nilai transaksi dan beberapa pertanyaan. Ada berapa transaksi yang minimal 100.000? Berapa transaksi terbesar? Transaksi ke berapa yang pertama kali melewati 200.000, dan bagaimana bila tidak ada sama sekali? Setiap pertanyaan ini dijawab dengan perulangan, tetapi dengan cara yang sedikit berbeda.',
      ),
      p(
        'Sub-bab ini mengumpulkan pola-pola perulangan yang paling sering dipakai, beserta tiga alat pengendalinya. `break` menghentikan perulangan lebih awal, `continue` melewati sisa satu putaran, dan `else` pada perulangan menjalankan sesuatu bila perulangan selesai tanpa pernah dihentikan. Yang terakhir jarang ada di bahasa lain, dan tutorial resmi sendiri memberinya penjelasan khusus.',
      ),

      terms(
        {
          term: '`break`',
          meaning:
            'Menghentikan perulangan terdalam yang sedang berjalan, lalu melanjutkan ke baris setelahnya. Dipakai saat jawaban sudah ditemukan dan sisa deretan tidak perlu diperiksa, misalnya kode menu yang dicari sudah ketemu.',
        },
        {
          term: '`continue`',
          meaning:
            'Melewati sisa blok di putaran ini dan langsung lanjut ke putaran berikutnya. Tutorial resmi menyebutnya melanjutkan ke iterasi berikutnya. Cocok untuk menyaring, misalnya melewati menu yang stoknya nol.',
        },
        {
          term: '`else` pada perulangan',
          meaning:
            'Blok setelah `for` atau `while` yang dijalankan bila perulangan selesai tanpa `break`. Tutorial resmi menyarankan membayangkannya berpasangan dengan `if` di dalam perulangan. Gunanya menangani pencarian yang tidak menemukan apa pun.',
        },
        {
          term: 'nested loop (perulangan bersarang)',
          meaning:
            'Perulangan di dalam blok perulangan lain. Perulangan dalam berjalan penuh untuk setiap putaran perulangan luar, misalnya setiap menu dikali satu, dua, dan tiga gelas. `break` di dalamnya hanya menghentikan perulangan terdalam.',
        },
        {
          term: '`max()` dan `min()`',
          meaning:
            'Fungsi bawaan yang mencari nilai terbesar dan terkecil dari sebuah deretan, misalnya `max([54000, 210000])` menghasilkan 210000. Keduanya mengerjakan pola mencari terbesar dalam satu pemanggilan.',
        },
      ),

      h2('1. Berhenti lebih awal dengan break'),
      code(
        'python',
        `
        kode_dicari = "TH-01"
        for kode in ["KP-01", "KP-02", "TH-01", "MK-01"]:
            print(f"Memeriksa {kode}")
            if kode == kode_dicari:
                print("Ketemu")
                break
        `,
        { filename: 'p_break.py' },
      ),
      code(
        'text',
        `
        $ python3 p_break.py
        Memeriksa KP-01
        Memeriksa KP-02
        Memeriksa TH-01
        Ketemu
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'MK-01 tidak pernah diperiksa. Begitu TH-01 ditemukan, `break` menghentikan perulangan, karena tidak ada gunanya memeriksa sisa daftar. Baris Memeriksa di setiap putaran sengaja ditambahkan supaya kamu bisa melihat di putaran mana perulangan berhenti. Untuk daftar empat menu, penghematannya kecil. Untuk daftar ribuan transaksi, berhenti di saat yang tepat membuat program jauh lebih cepat.',
      ),

      h2('2. Melewati satu putaran dengan continue'),
      code(
        'python',
        `
        menus = ["Kopi susu", "Latte", "Croissant", "Teh tarik"]
        stoks = [12, 0, 5, 0]
        for menu, stok in zip(menus, stoks):
            if stok == 0:
                continue
            print(f"{menu}: {stok}")
        `,
        { filename: 'p_continue.py' },
      ),
      code(
        'text',
        `
        $ python3 p_continue.py
        Kopi susu: 12
        Croissant: 5
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Menu yang stoknya nol dilewati. Saat syarat `stok == 0` benar, `continue` langsung membawa Python ke putaran berikutnya tanpa menjalankan `print`. Hasil yang sama bisa dicapai dengan `if stok > 0:` yang membungkus `print`. `continue` menjadi lebih berguna ketika ada beberapa syarat penolakan, karena setiap penolakan bisa ditulis di baris sendiri di awal blok, dan sisa blok tidak perlu menjorok semakin dalam.',
      ),

      h2('3. else pada perulangan'),
      code(
        'python',
        `
        kode_dicari = "TH-09"
        for kode in ["KP-01", "KP-02", "TH-01", "MK-01"]:
            if kode == kode_dicari:
                print("Ketemu")
                break
        else:
            print(f"{kode_dicari} tidak ada di menu")
        `,
        { filename: 'p_else.py' },
      ),
      code(
        'text',
        `
        $ python3 p_else.py
        TH-09 tidak ada di menu
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perhatikan letak `else`. Ia sejajar dengan `for`, bukan dengan `if`, sehingga ia milik perulangan. Tutorial resmi menjelaskan bahwa `else` pada perulangan dijalankan bila perulangan selesai tanpa `break`. Karena TH-09 tidak pernah ditemukan, `break` tidak pernah terjadi, perulangan habis dengan sendirinya, dan blok `else` dijalankan. Bila kodenya ditemukan, `break` melompati `else` sama sekali.',
      ),
      p(
        'Tutorial menyarankan cara mengingatnya. Bayangkan `else` berpasangan dengan `if` di dalam perulangan. Selama perulangan berjalan, `if` itu diperiksa berulang kali. Bila suatu saat benar, terjadi `break`. Bila tidak pernah benar sampai akhir, `else` di luar perulangan yang dijalankan. Tanpa `else`, pola yang sama butuh variabel tambahan, misalnya `ketemu = False` yang diubah menjadi `True` saat ditemukan dan diperiksa setelah perulangan.',
      ),

      h2('4. Pola menghitung dan mencari yang terbesar'),
      code(
        'python',
        `
        penjualan = [54000, 125000, 38000, 210000, 76000]
        jumlah_besar = 0
        terbesar = penjualan[0]
        for nilai in penjualan:
            if nilai >= 100000:
                jumlah_besar += 1
            if nilai > terbesar:
                terbesar = nilai
        print(f"Transaksi minimal 100.000: {jumlah_besar}")
        print(f"Transaksi terbesar: {terbesar}")
        print(f"Pakai fungsi bawaan: {max(penjualan)}")
        `,
        { filename: 'p_akumulasi.py' },
      ),
      code(
        'text',
        `
        $ python3 p_akumulasi.py
        Transaksi minimal 100.000: 2
        Transaksi terbesar: 210000
        Pakai fungsi bawaan: 210000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua pola berjalan dalam satu perulangan. Pola menghitung memulai dari nol dan menambah satu setiap kali syaratnya benar, sehingga dua transaksi, 125.000 dan 210.000, terhitung. Pola mencari terbesar memulai dari isi pertama, `penjualan[0]`, lalu mengganti nilainya setiap kali menemukan yang lebih besar. Dimulai dari isi pertama, bukan dari nol, supaya pola ini tetap benar walau semua nilainya negatif. Dua `if` di sini sengaja terpisah, bukan `elif`, karena keduanya harus diperiksa untuk setiap nilai.',
      ),
      p(
        'Fungsi `max` memberi jawaban yang sama dalam satu baris, dan `min` untuk yang terkecil. Pakai fungsi bawaan bila hanya butuh satu jawaban itu. Tulis perulangan sendiri bila, seperti di sini, beberapa jawaban dihitung sekaligus atau syaratnya lebih rumit.',
      ),

      h2('5. Perulangan bersarang'),
      code(
        'python',
        `
        menus = ["Kopi susu", "Latte"]
        hargas = [18000, 22000]
        print(f"{'':<10}{'1 gelas':>8}{'2 gelas':>8}{'3 gelas':>8}")
        for menu, harga in zip(menus, hargas):
            baris = f"{menu:<10}"
            for jumlah in range(1, 4):
                baris += f"{harga * jumlah:>8}"
            print(baris)
        `,
        { filename: 'p_nested.py' },
      ),
      code(
        'text',
        `
        $ python3 p_nested.py
                   1 gelas 2 gelas 3 gelas
        Kopi susu    18000   36000   54000
        Latte        22000   44000   66000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Perulangan luar berjalan dua kali, sekali untuk setiap menu. Untuk setiap putarannya, perulangan dalam berjalan tiga kali, sehingga totalnya enam hitungan. Baris dibangun sedikit demi sedikit dengan `+=` pada teks, lalu dicetak setelah perulangan dalam selesai. Header memakai teks kosong selebar 10 karakter supaya judul kolom berada di atas angkanya.',
      ),
      code(
        'python',
        `
        for cabang in ["Bogor", "Bandung"]:
            for jam in [7, 8, 9]:
                if jam == 8:
                    break
                print(cabang, jam)
        `,
        { filename: 'p_break_dalam.py' },
      ),
      code(
        'text',
        `
        $ python3 p_break_dalam.py
        Bogor 7
        Bandung 7
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Contoh ini membuktikan batas `break`. Saat jam bernilai 8, `break` menghentikan perulangan jam, perulangan terdalam, tetapi perulangan cabang tetap lanjut ke Bandung. Tutorial resmi menyebut `break` keluar dari perulangan terdalam yang melingkupinya. Untuk menghentikan keduanya sekaligus, cara paling jelas adalah memindahkan perulangan ke dalam fungsi dan memakai `return`, yang dibahas di Bab 5.',
      ),

      h2('Coba sendiri'),
      p(
        'Dari daftar penjualan yang sama, cetak nomor dan nilai setiap transaksi kecuali yang di bawah 50.000. Pakai `enumerate` dan `continue`, dan tebak dulu nomor mana yang hilang.',
      ),
      code(
        'python',
        `
        penjualan = [54000, 125000, 38000, 210000, 76000]
        for nomor, nilai in enumerate(penjualan, start=1):
            if nilai < 50000:
                continue
            print(f"Transaksi {nomor}: {nilai}")
        `,
        { filename: 'p_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 p_coba.py
        Transaksi 1: 54000
        Transaksi 2: 125000
        Transaksi 4: 210000
        Transaksi 5: 76000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Transaksi 3, senilai 38.000, dilewati. Nomornya tetap mengikuti posisi aslinya, sehingga lompatan dari 2 ke 4 memperlihatkan dengan jujur bahwa ada transaksi yang disaring. Itu lebih baik daripada menomori ulang hasil saringan, yang akan menyembunyikan informasi itu.',
      ),

      h2('Rangkuman'),
      ul(
        '`break` menghentikan perulangan terdalam, dan `continue` melewati sisa putaran ini lalu lanjut ke putaran berikutnya.',
        '`else` pada perulangan sejajar dengan `for` atau `while`, dan dijalankan hanya bila perulangan selesai tanpa `break`.',
        'Pola menghitung dimulai dari nol, pola mencari terbesar dimulai dari isi pertama, dan keduanya boleh berjalan dalam satu perulangan.',
        '`max`, `min`, dan `sum` menggantikan pola sederhana dalam satu pemanggilan.',
        'Perulangan dalam berjalan penuh untuk setiap putaran perulangan luar, dan `break` di dalamnya tidak menghentikan perulangan luar.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin tahu transaksi ke berapa yang pertama kali melewati 200.000 hari ini, karena transaksi sebesar itu biasanya pesanan kantor yang perlu dicatat terpisah. Bila tidak ada, ia ingin diberi tahu dengan jelas, bukan dibiarkan bertanya-tanya.',
      ),
      code(
        'python',
        `
        penjualan = [54000, 125000, 38000, 210000, 76000]
        for nomor, nilai in enumerate(penjualan, start=1):
            if nilai > 200000:
                print(f"Transaksi besar pertama: nomor {nomor}, {nilai}")
                break
        else:
            print("Tidak ada transaksi di atas 200.000")
        `,
        { filename: 'p_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 p_studi.py
        Transaksi besar pertama: nomor 4, 210000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tiga alat bekerja bersama. `enumerate` memberi nomor transaksi, `break` berhenti di transaksi besar pertama sehingga transaksi besar berikutnya tidak ikut tercetak, dan `else` menangani hari tanpa transaksi besar. Dimas menguji jalan kedua itu dengan data hari Senin yang lebih sepi.',
      ),
      code(
        'python',
        `
        penjualan = [54000, 125000, 38000, 76000]
        for nomor, nilai in enumerate(penjualan, start=1):
            if nilai > 200000:
                print(f"Transaksi besar pertama: nomor {nomor}, {nilai}")
                break
        else:
            print("Tidak ada transaksi di atas 200.000")
        `,
        { filename: 'p_studi.py' },
      ),
      code(
        'text',
        `
        $ python3 p_studi.py
        Tidak ada transaksi di atas 200.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Menguji kedua jalan, saat yang dicari ada dan saat tidak ada, adalah kebiasaan yang sama dengan menguji setiap tingkat diskon di sub-bab 3.1. Program pencarian yang hanya diuji dengan data yang berisi jawaban belum benar-benar diuji, karena jalan `else` bisa saja salah ketik atau salah letak tanpa pernah ketahuan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        total = 75000
        if total >= 50000:
            break
        `,
        { filename: 'p_break_luar.py' },
      ),
      code(
        'text',
        `
        $ python3 p_break_luar.py
          File "/home/dimas/belajar-python/p_break_luar.py", line 3
            break
            ^^^^^
        SyntaxError: 'break' outside loop
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`break` hanya bermakna di dalam perulangan. Di dalam `if` yang tidak berada di perulangan mana pun, tidak ada yang bisa dihentikan, sehingga seluruh file ditolak. Kesalahan ini sering muncul setelah memindahkan potongan kode dari dalam perulangan ke luar tanpa menyesuaikannya.',
      ),
      code(
        'text',
        `
        for kode in ["KP-01", "KP-02"]:
            print(kode)
        continue
        `,
        { filename: 'p_continue_luar.py' },
      ),
      code(
        'text',
        `
        $ python3 p_continue_luar.py
          File "/home/dimas/belajar-python/p_continue_luar.py", line 3
            continue
            ^^^^^^^^
        SyntaxError: 'continue' not properly in loop
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Hal yang sama berlaku untuk `continue`, dengan pesan yang sedikit berbeda. Baris 3 tidak menjorok, sehingga berada di luar perulangan `for`. Bila maksudnya di dalam perulangan, tambahkan jorokan. Bila tidak, `continue` itu memang tidak perlu ada.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`SyntaxError: 'break' outside loop`",
            '`break` ditulis di luar perulangan',
            'Pindahkan ke dalam blok perulangan, atau hapus',
          ],
          [
            "`SyntaxError: 'continue' not properly in loop`",
            '`continue` ditulis di luar perulangan',
            'Periksa jorokannya, atau hapus',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjorokkan `else` sejajar dengan `if` di dalam perulangan',
            'Biasanya `else` memang pasangan `if`',
            '`else` menjadi milik `if` dan dijalankan di setiap putaran yang syaratnya salah',
          ],
          [
            'Mengira `break` di perulangan dalam menghentikan semua perulangan',
            'Kata break terdengar menghentikan segalanya',
            'Hanya perulangan terdalam yang berhenti, perulangan luar tetap lanjut',
          ],
          [
            'Memakai `continue` di `while` sebelum baris yang menambah penghitung',
            '`continue` hanya melewati satu putaran',
            'Baris penambah ikut terlewat, penghitung tidak pernah berubah, dan perulangan tidak berhenti',
          ],
          [
            'Memulai pencarian nilai terbesar dari 0',
            'Nol terasa seperti titik awal yang netral',
            'Bila semua nilai negatif, hasilnya 0 yang bahkan tidak ada di deretan',
          ],
        ],
      ),
      code(
        'python',
        `
        for kode in ["KP-01", "KP-02", "TH-01"]:
            if kode == "TH-01":
                print("Ketemu")
                break
            else:
                print("TH-01 tidak ada di menu")
        `,
        { filename: 'p_else_salah.py' },
      ),
      code(
        'text',
        `
        $ python3 p_else_salah.py
        TH-01 tidak ada di menu
        TH-01 tidak ada di menu
        Ketemu
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Baris pertama tabel menghasilkan keluaran yang saling bertentangan, TH-01 tidak ada di menu dua kali lalu Ketemu. Jorokan `else` di sini empat spasi, sejajar dengan `if`, sehingga ia milik `if` dan dijalankan setiap kali kode yang diperiksa bukan TH-01. Tutorial resmi sengaja menegaskan hal ini di contohnya, bahwa `else` itu milik perulangan, bukan milik `if`. Satu tingkat jorokan mengubah seluruh arti program, dan tidak ada error yang memperingatkan.',
      ),
      callout(
        'warning',
        'continue di while bisa membuat infinite loop',
        'Di perulangan `while`, `continue` melompati semua baris setelahnya, termasuk baris yang menambah penghitung atau membaca ketikan baru. Letakkan baris yang mengubah syarat perulangan sebelum `continue`, atau pakai `for` yang mengurus perubahannya sendiri.',
      ),

      references(
        {
          label: 'More Control Flow Tools: break and continue Statements',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#break-and-continue-statements',
          source: 'Python',
        },
        {
          label: 'More Control Flow Tools: else Clauses on Loops',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#else-clauses-on-loops',
          source: 'Python',
          note: 'else dijalankan bila tidak ada break, dan saran memasangkannya dengan if',
        },
        {
          label: 'Simple statements: The break statement',
          href: 'https://docs.python.org/3.14/reference/simple_stmts.html#the-break-statement',
          source: 'Python',
        },
        {
          label: 'Built-in Functions: max',
          href: 'https://docs.python.org/3.14/builtins/functions.html#max',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'match-case',
    'Pola dengan match dan case',
    12,
    'Mencocokkan satu nilai dengan beberapa pola memakai match dan case, pola teks dan angka, wildcard garis bawah, beberapa pilihan dengan garis tegak, pola penangkap dan guard, serta jebakan nama konstanta di dalam pola.',
    [
      p(
        'Kasir Kopi Pagi kini menerima perintah ketikan, total untuk melihat jumlah sementara, selesai untuk menutup pesanan, dan beberapa kode menu. Dimas menulisnya dengan rangkaian `if` dan `elif` yang terus memanjang, `if perintah == "total"`, `elif perintah == "selesai"`, `elif perintah == "keluar"`, dan seterusnya. Setiap baris mengulang `perintah ==`, dan setiap tambahan perintah membuat rangkaiannya makin sulit dibaca.',
      ),
      p(
        'Untuk keadaan ketika satu nilai dibandingkan dengan banyak kemungkinan, Python sejak versi 3.10 punya pernyataan `match`. Tutorial resmi menyebutnya mirip switch di bahasa lain, tetapi lebih dekat ke pattern matching di bahasa seperti Rust dan Haskell. Sub-bab ini membahas bentuk-bentuk yang paling berguna bagi pemula, dan satu jebakan yang membuat program salah tanpa error.',
      ),

      terms(
        {
          term: '`match`',
          meaning:
            'Pernyataan yang mengambil satu nilai, disebut subject, lalu membandingkannya dengan pola di setiap `case` dari atas ke bawah. Bentuknya `match nilai:` diikuti beberapa blok `case`. Tutorial resmi menyebut hanya pola cocok pertama yang dijalankan.',
        },
        {
          term: '`case`',
          meaning:
            'Satu cabang di dalam `match`, berisi sebuah pola dan blok yang dijalankan bila pola itu cocok. Ditulis `case pola:` dengan jorokan satu tingkat di dalam `match`, dan bloknya satu tingkat lagi di dalam `case`.',
        },
        {
          term: 'pattern (pola)',
          meaning:
            'Bentuk yang dicocokkan dengan subject. Pola paling sederhana adalah nilai langsung seperti `"total"` atau `0`, disebut literal pattern. Pola juga bisa berupa nama yang menangkap nilai, atau gabungan beberapa pilihan.',
        },
        {
          term: '`_` (wildcard)',
          meaning:
            'Pola garis bawah yang menurut tutorial resmi tidak pernah gagal cocok. Diletakkan di `case` terakhir untuk menangkap semua nilai yang tidak cocok dengan pola di atasnya, mirip `else` pada `if`.',
        },
        {
          term: '`|` (or pattern)',
          meaning:
            'Garis tegak yang menggabungkan beberapa pola dalam satu `case`, dibaca atau. `case "keluar" | "selesai":` cocok dengan salah satunya. Di dalam pola, `|` dipakai sebagai pengganti `or`.',
        },
        {
          term: 'capture pattern (pola penangkap)',
          meaning:
            'Pola berupa nama biasa, misalnya `case n:`, yang selalu cocok dan menempelkan nama itu pada nilai subject. Karena itulah nama konstanta seperti `HARGA_LATTE` tidak bisa dipakai langsung sebagai pola, dan studi kasus di bawah memperlihatkan akibatnya.',
        },
        {
          term: 'guard',
          meaning:
            'Syarat `if` tambahan setelah pola, misalnya `case n if n >= 10:`. Tutorial resmi menjelaskan bila guard-nya salah, `match` lanjut mencoba `case` berikutnya. Nilai sudah ditangkap sebelum guard diperiksa, sehingga guard boleh memakai nama yang ditangkap.',
        },
      ),

      h2('1. Mencocokkan satu nilai dengan beberapa pola'),
      code(
        'python',
        `
        perintah = input("Perintah: ").strip().lower()
        match perintah:
            case "total":
                print("Menampilkan total hari ini")
            case "keluar" | "selesai":
                print("Sampai jumpa")
            case _:
                print(f"Perintah {perintah!r} tidak dikenal")
        `,
        { filename: 'm_dasar.py' },
      ),
      code(
        'text',
        `
        $ python3 m_dasar.py
        Perintah: total
        Menampilkan total hari ini
        $ python3 m_dasar.py
        Perintah: SELESAI
        Sampai jumpa
        $ python3 m_dasar.py
        Perintah: hapus
        Perintah 'hapus' tidak dikenal
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        '`match perintah:` menyiapkan nilai yang akan dicocokkan, lalu setiap `case` mencoba polanya dari atas. Ketikan SELESAI dengan huruf besar tetap cocok karena sudah diubah dengan `lower()` sebelum dicocokkan. Pola `"keluar" | "selesai"` menerima dua ketikan untuk perintah yang sama. Ketikan hapus tidak cocok dengan pola mana pun di atasnya, sehingga jatuh ke `case _`, yang menurut tutorial tidak pernah gagal cocok. `!r` di f-string dari sub-bab 2.4 menampilkan ketikannya lengkap dengan tanda kutip, supaya spasi tersembunyi pun terlihat.',
      ),

      h2('2. Menentukan harga dari kode menu'),
      code(
        'python',
        `
        kode = "TH-01"
        match kode:
            case "KP-01":
                harga = 18000
            case "KP-02":
                harga = 15000
            case "KP-03":
                harga = 22000
            case "TH-01":
                harga = 12000
            case _:
                harga = None
        print(kode, harga)
        `,
        { filename: 'm_harga.py' },
      ),
      code(
        'text',
        `
        $ python3 m_harga.py
        TH-01 12000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap `case` menulis satu kode menu, dan nilai yang dibandingkan cukup ditulis sekali di baris `match`. Bandingkan dengan rangkaian `if kode == "KP-01":`, `elif kode == "KP-02":`, dan seterusnya, yang mengulang `kode ==` di setiap baris. Untuk kode yang tidak dikenal, `harga` diisi `None` dari sub-bab 2.5, penanda bahwa nilainya belum ada. Tidak seperti switch di bahasa C atau JavaScript, Python tidak meneruskan ke `case` berikutnya setelah satu cocok, jadi tidak ada `break` yang perlu ditulis.',
      ),

      h2('3. Pola penangkap dan guard'),
      code(
        'python',
        `
        jumlah = int(input("Jumlah gelas: "))
        match jumlah:
            case 0:
                print("Tidak ada pesanan")
            case 1:
                print("Satu gelas")
            case n if n >= 10:
                print(f"Pesanan besar, {n} gelas, beri tahu dapur")
            case n:
                print(f"{n} gelas")
        `,
        { filename: 'm_guard.py' },
      ),
      code(
        'text',
        `
        $ python3 m_guard.py
        Jumlah gelas: 0
        Tidak ada pesanan
        $ python3 m_guard.py
        Jumlah gelas: 1
        Satu gelas
        $ python3 m_guard.py
        Jumlah gelas: 12
        Pesanan besar, 12 gelas, beri tahu dapur
        $ python3 m_guard.py
        Jumlah gelas: 4
        4 gelas
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua `case` terakhir memakai pola penangkap `n`. Pola berupa nama biasa selalu cocok, dan nilai subject ditempelkan ke nama itu, sehingga `n` berisi jumlah gelas dan bisa dipakai di bloknya. `case n if n >= 10:` menambahkan guard. Untuk 12, pola `n` cocok dan guard-nya benar, sehingga blok pesanan besar dijalankan. Untuk 4, guard-nya salah, dan tutorial menjelaskan `match` lalu mencoba `case` berikutnya, yaitu `case n` tanpa guard yang menangkap semuanya.',
      ),
      p(
        'Urutan di sini penting seperti urutan `elif` di sub-bab 3.1. Bila `case n:` tanpa guard ditulis di atas `case n if n >= 10:`, pesanan besar tidak pernah terdeteksi, karena pola penangkap tanpa syarat sudah cocok lebih dulu. Python bahkan menolak susunan seperti itu, dan bagian error memperlihatkan pesannya.',
      ),

      h2('4. Bila tidak ada yang cocok'),
      code(
        'python',
        `
        kode = "XX-99"
        match kode:
            case "KP-01":
                print("Kopi susu")
            case "KP-02":
                print("Americano")
        print("Selesai")
        `,
        { filename: 'm_tanpa.py' },
      ),
      code(
        'text',
        `
        $ python3 m_tanpa.py
        Selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Tidak ada `case` yang cocok dengan XX-99, dan tidak ada `case _`. Tutorial resmi menyatakan bila tidak ada yang cocok, tidak satu cabang pun dijalankan. Tidak ada error dan tidak ada peringatan, program langsung lanjut ke baris setelah `match`. Untuk kode menu, diam seperti ini hampir selalu salah, karena kasir tidak tahu ketikannya diabaikan. Biasakan menutup setiap `match` dengan `case _` yang setidaknya mencetak pesan.',
      ),

      h2('5. match atau if?'),
      table(
        ['Keadaan', 'Pilihan yang lebih jelas', 'Alasannya'],
        [
          [
            'Satu nilai dibandingkan dengan banyak nilai tetap',
            '`match`',
            'Nilainya ditulis sekali, setiap pilihan satu `case`',
          ],
          [
            'Rentang seperti tingkat diskon',
            '`if` dan `elif`',
            'Perbandingan `>=` lebih langsung daripada guard',
          ],
          [
            'Syarat yang memeriksa beberapa variabel berbeda',
            '`if` dan `elif`',
            '`match` hanya punya satu subject',
          ],
          [
            'Perbandingan dengan nilai yang disimpan di variabel',
            '`if`, atau guard',
            'Nama di pola menjadi penangkap, bukan pembanding',
          ],
        ],
      ),
      p(
        '`match` adalah alat untuk satu nilai dan banyak kemungkinan tetap, seperti perintah dan kode menu. Untuk rentang dan syarat gabungan, `if` tetap lebih tepat. Tutorial resmi menyebut `match` juga bisa mengurai list, tuple, dan objek, kemampuan yang baru terasa gunanya setelah Bab 4 dan kategori Python Menengah.',
      ),

      h2('Coba sendiri'),
      p(
        'Kasir menanyakan metode bayar. Tunai berarti siapkan kembalian, QRIS atau transfer berarti tunggu notifikasi, debit atau kredit berarti pakai mesin kartu, dan selain itu belum diterima. Tulis dengan `match`, lalu jalankan dengan QRIS, kredit, dan cek. Tebak ketiga jawabannya.',
      ),
      code(
        'python',
        `
        metode = input("Metode bayar: ").strip().lower()
        match metode:
            case "tunai":
                print("Siapkan kembalian")
            case "qris" | "transfer":
                print("Tunggu notifikasi masuk")
            case "debit" | "kredit":
                print("Pakai mesin kartu")
            case _:
                print(f"Metode {metode} belum diterima")
        `,
        { filename: 'm_coba.py' },
      ),
      code(
        'text',
        `
        $ python3 m_coba.py
        Metode bayar: QRIS
        Tunggu notifikasi masuk
        $ python3 m_coba.py
        Metode bayar: kredit
        Pakai mesin kartu
        $ python3 m_coba.py
        Metode bayar: cek
        Metode cek belum diterima
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'QRIS diketik dengan huruf besar, tetapi `lower()` menyeragamkannya sebelum dicocokkan, sehingga pola `"qris"` cocok. Cek tidak cocok dengan pola mana pun dan jatuh ke `case _`.',
      ),

      h2('Rangkuman'),
      ul(
        '`match nilai:` mencoba pola di setiap `case` dari atas, dan hanya blok dari pola cocok pertama yang dijalankan.',
        '`|` menggabungkan beberapa pola dalam satu `case`, dan `case _` menangkap semua yang tidak cocok.',
        'Tanpa `case _`, nilai yang tidak cocok dilewati diam-diam tanpa error.',
        'Nama biasa di pola adalah pola penangkap yang selalu cocok, dan guard `if` menambahkan syarat.',
        'Pakai `match` untuk satu nilai dengan banyak kemungkinan tetap, dan `if` untuk rentang atau syarat beberapa variabel.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas ingin mengenali harga Latte dari mesin kasir dan menulis konstanta dari sub-bab 2.1 langsung di pola. Versi pertamanya ditolak Python.',
      ),
      code(
        'text',
        `
        HARGA_LATTE = 22000
        harga = 18000
        match harga:
            case HARGA_LATTE:
                print("Latte")
            case _:
                print("Bukan Latte")
        `,
        { filename: 'm_capture.py' },
      ),
      code(
        'text',
        `
        $ python3 m_capture.py
          File "/home/dimas/belajar-python/m_capture.py", line 4
            case HARGA_LATTE:
                 ^^^^^^^^^^^
        SyntaxError: name capture 'HARGA_LATTE' makes remaining patterns unreachable
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Pesannya terdengar asing, tetapi tepat. `HARGA_LATTE` di dalam pola bukan dibaca sebagai nilai 22000, melainkan sebagai pola penangkap, nama yang selalu cocok. Karena selalu cocok, `case _` di bawahnya tidak mungkin tercapai, dan Python menolak susunan yang pasti salah itu. Dimas lalu menghapus `case _`, dan file-nya diterima. Hasilnya lebih buruk.',
      ),
      code(
        'python',
        `
        HARGA_LATTE = 22000
        harga = 18000
        match harga:
            case HARGA_LATTE:
                print("Latte")
        print(HARGA_LATTE)
        `,
        { filename: 'm_capture2.py' },
      ),
      code(
        'text',
        `
        $ python3 m_capture2.py
        Latte
        18000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Harga 18.000 dikenali sebagai Latte, dan yang lebih parah, konstanta `HARGA_LATTE` kini berisi 18000. Pola penangkap menempelkan nama `HARGA_LATTE` pada nilai subject, sehingga konstanta itu tertimpa diam-diam. Tutorial resmi menyebut hanya nama berdiri sendiri yang diisi oleh `match`, sedangkan nama bertitik seperti `menu.LATTE` tidak, dan karena itulah konstanta di pola harus berupa nama bertitik. Cara itu membutuhkan modul atau class dari kategori Python Menengah. Untuk sekarang, perbaikan yang tersedia adalah guard.',
      ),
      code(
        'python',
        `
        HARGA_LATTE = 22000
        harga = 18000
        match harga:
            case h if h == HARGA_LATTE:
                print("Latte")
            case _:
                print("Bukan Latte")
        print(HARGA_LATTE)
        `,
        { filename: 'm_guard_fix.py' },
      ),
      code(
        'text',
        `
        $ python3 m_guard_fix.py
        Bukan Latte
        22000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kini nilai ditangkap dengan nama `h` yang memang dimaksudkan sebagai penangkap, lalu dibandingkan dengan konstanta lewat guard. Konstantanya tidak tersentuh. Untuk satu perbandingan seperti ini, `if harga == HARGA_LATTE:` sebenarnya lebih sederhana, dan itu sesuai baris terakhir tabel di bagian 5. Pelajaran besarnya, nama di dalam pola tidak pernah berarti nilai yang tersimpan di nama itu.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        kode = "KP-01"
        match kode:
            case "KP-01"
                print("Kopi susu")
        `,
        { filename: 'm_kolon.py' },
      ),
      code(
        'text',
        `
        $ python3 m_kolon.py
          File "/home/dimas/belajar-python/m_kolon.py", line 3
            case "KP-01"
                        ^
        SyntaxError: expected ':'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Setiap `case`, seperti `match` dan `if`, diakhiri titik dua karena membuka blok. Tanda topi menunjuk tempat titik dua seharusnya berada.',
      ),
      code(
        'text',
        `
        kode = "KP-02"
        match kode:
            case "KP-01" or "KP-02":
                print("Kopi")
        `,
        { filename: 'm_or.py' },
      ),
      code(
        'text',
        `
        $ python3 m_or.py
          File "/home/dimas/belajar-python/m_or.py", line 3
            case "KP-01" or "KP-02":
                         ^^
        SyntaxError: invalid syntax
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Di dalam pola, gabungan pilihan ditulis dengan garis tegak, bukan dengan `or`. Pola bukan ekspresi biasa, sehingga operator dari sub-bab 2.5 tidak berlaku di sana. Tulis `case "KP-01" | "KP-02":`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`SyntaxError: expected ':'`",
            'Titik dua di akhir `case` terlupa',
            'Tambahkan titik dua',
          ],
          [
            "`SyntaxError: name capture 'HARGA_LATTE' makes remaining patterns unreachable`",
            'Nama biasa di pola menjadi penangkap yang selalu cocok',
            'Pakai guard `case h if h == HARGA_LATTE:` atau `if`',
          ],
          [
            '`SyntaxError: invalid syntax` pada `case "KP-01" or "KP-02":`',
            '`or` dipakai di dalam pola',
            'Ganti dengan `|`',
          ],
          [
            'Tidak ada yang tercetak untuk kode tertentu',
            'Tidak ada pola yang cocok dan tidak ada `case _`',
            'Tambahkan `case _` yang mencetak pesan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis nama konstanta atau variabel di pola',
            'Di `if`, nama memang berarti nilainya',
            'Di pola, nama menjadi penangkap yang selalu cocok dan menimpa nama itu',
          ],
          [
            'Lupa menulis `case _`',
            'Semua kode yang benar sudah tertulis',
            'Ketikan yang salah dilewati diam-diam tanpa pesan apa pun',
          ],
          [
            'Menambahkan `break` di akhir setiap `case`',
            'Kebiasaan dari switch di bahasa lain',
            'Tidak perlu, dan di luar perulangan justru ditolak sebagai `SyntaxError`',
          ],
          [
            'Memakai `match` untuk rentang seperti tingkat diskon',
            '`match` terlihat lebih rapi',
            'Setiap rentang butuh guard, sehingga hasilnya lebih panjang dari `if` dan `elif`',
          ],
        ],
      ),
      p(
        'Baris pertama tabel paling berbahaya karena dua alasan sekaligus, hasilnya salah dan nilai konstanta ikut rusak, seperti studi kasus Dimas. Bila nama konstanta itu dipakai lagi di bawahnya, kesalahannya menjalar ke tempat lain tanpa jejak yang jelas. Python menyelamatkanmu bila ada `case` lain di bawahnya, karena susunan itu ditolak dengan `SyntaxError`. Satu-satunya keadaan yang tidak terlindungi adalah ketika nama itu ditulis di `case` terakhir.',
      ),
      callout(
        'tip',
        'Satu kalimat untuk diingat',
        'Di dalam `case`, nilai yang ditulis langsung seperti `"KP-01"` atau `0` adalah pembanding, sedangkan nama biasa seperti `n` atau `HARGA_LATTE` adalah penangkap. Bila kamu ingin membandingkan dengan isi sebuah nama, pakai guard atau `if`.',
      ),

      references(
        {
          label: 'More Control Flow Tools: match Statements',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html#match-statements',
          source: 'Python',
          note: 'Wildcard, pola atau, guard, dan konstanta bertitik',
        },
        {
          label: 'Compound statements: The match statement',
          href: 'https://docs.python.org/3.14/reference/compound_stmts.html#the-match-statement',
          source: 'Python',
        },
        {
          label: 'PEP 636 – Structural Pattern Matching: Tutorial',
          href: 'https://peps.python.org/pep-0636/',
          source: 'Python',
        },
      ),
    ],
  ),
  written(
    'praktik-kasir',
    'Praktik: Kasir Sederhana',
    12,
    'Menerjemahkan permintaan Bu Rina menjadi daftar kebutuhan, membangun kasir bertahap dari perulangan pesanan sampai struk berdiskon, menolak ketikan yang salah tanpa berhenti, dan menguji setiap jalan program.',
    [
      p(
        'Cabang Bandung akan membuka meja kasir kedua minggu depan, dan Bu Rina meminta program kasir yang bisa dipakai di sana. Permintaannya ia tulis di secarik kertas. Kasir mengetik kode menu satu per satu, program menanyakan jumlahnya, salah ketik tidak boleh membuat program berhenti, pesanan ditutup dengan mengetik selesai, lalu program menanyakan apakah pelanggannya member dan mencetak struk dengan diskon yang benar.',
      ),
      p(
        'Semua alat untuk membangunnya sudah kamu pelajari di bab ini dan bab sebelumnya. Sub-bab praktik ini tidak memperkenalkan sintaks baru. Yang dilatih adalah cara kerja seorang programmer, yaitu memecah permintaan menjadi kebutuhan, membangun sedikit demi sedikit sambil menjalankannya, dan menguji setiap jalan yang mungkin dilalui program, bukan hanya jalan yang lancar.',
      ),

      terms(
        {
          term: 'requirement (kebutuhan)',
          meaning:
            'Satu hal yang wajib bisa dilakukan program, ditulis cukup jelas untuk diuji. Salah ketik tidak boleh membuat program berhenti adalah requirement dari kertas Bu Rina. Requirement yang tidak bisa diuji, seperti programnya harus bagus, perlu dipertajam dulu.',
        },
        {
          term: 'pembangunan bertahap',
          meaning:
            'Membangun program sedikit demi sedikit, menjalankannya setelah setiap tambahan, dan baru lanjut bila bagian itu sudah benar. Dengan cara ini, error yang muncul pasti berasal dari tambahan terakhir, sehingga mudah dicari.',
        },
        {
          term: 'happy path',
          meaning:
            'Jalan program ketika semua ketikan benar dan semuanya lancar, misalnya kode menu sah, jumlah angka, lalu selesai. Programmer memakai istilah ini untuk mengingatkan bahwa jalan itu hanya satu dari banyak jalan yang harus diuji.',
        },
        {
          term: 'edge case',
          meaning:
            'Keadaan di pinggir aturan yang jarang terjadi tetapi mungkin, misalnya jumlah nol, kode huruf kecil, total tepat 100.000, atau pesanan tanpa menu sama sekali. Sebagian besar bug bersembunyi di sini, bukan di happy path.',
        },
        {
          term: 'normalisasi masukan',
          meaning:
            'Merapikan ketikan ke bentuk baku sebelum dipakai, seperti `strip()` untuk membuang spasi dan `upper()` untuk menyeragamkan huruf. Setelah dinormalisasi, kp-01, KP-01, dan  KP-01  dengan spasi sama-sama dikenali.',
        },
      ),

      h2('1. Dari kertas menjadi daftar kebutuhan'),
      table(
        ['Kebutuhan dari Bu Rina', 'Alat yang dipakai', 'Dipelajari di'],
        [
          [
            'Kode menu diketik satu per satu sampai selesai',
            '`while True` dengan `break`',
            'Sub-bab 3.2',
          ],
          ['Kode diterima dengan huruf besar atau kecil', '`strip()` dan `upper()`', 'Sub-bab 2.3'],
          ['Setiap kode punya nama dan harga', '`match` dan `case`', 'Sub-bab 3.5'],
          [
            'Kode atau jumlah yang salah ditolak tanpa berhenti',
            '`case _`, `isdigit`, dan `continue`',
            'Sub-bab 3.4 dan 2.6',
          ],
          ['Diskon member bertingkat', '`if`, `elif`, dan `else`', 'Sub-bab 3.1'],
          ['Struk dengan kolom rata dan titik ribuan', 'f-string', 'Sub-bab 2.4'],
        ],
      ),
      p(
        'Menulis tabel seperti ini sebelum menulis kode terasa memperlambat, padahal justru mempercepat. Setiap baris adalah potongan kecil yang bisa dibangun dan diuji sendiri. Kolom kanan juga memberi tahu ke mana harus membaca ulang bila ada bagian yang lupa caranya.',
      ),

      h2('2. Versi pertama, perulangan pesanan'),
      p(
        'Dimas memulai dari baris pertama dan ketiga tabel saja, dengan dua menu, tanpa jumlah dan tanpa diskon. Tujuannya membuktikan bahwa kerangka perulangannya benar sebelum menambahkan apa pun.',
      ),
      code(
        'python',
        `
        total = 0
        while True:
            kode = input("Kode menu: ").strip().upper()
            if kode == "SELESAI":
                break
            match kode:
                case "KP-01":
                    harga = 18000
                case "KP-03":
                    harga = 22000
                case _:
                    print(f"Kode {kode} tidak dikenal")
                    continue
            total += harga
            print(f"Total sementara: {total}")
        print(f"Total akhir: {total}")
        `,
        { filename: 'kasir_v1.py' },
      ),
      code(
        'text',
        `
        $ python3 kasir_v1.py
        Kode menu: KP-01
        Total sementara: 18000
        Kode menu: kp-03
        Total sementara: 40000
        Kode menu: XX
        Kode XX tidak dikenal
        Kode menu: selesai
        Total akhir: 40000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Empat ketikan menguji empat hal. KP-01 menguji happy path. kp-03 dengan huruf kecil menguji normalisasi, dan diterima karena `upper()` mengubahnya menjadi KP-03. XX menguji kode yang tidak dikenal, yang ditolak tanpa mengubah total karena `continue` melompati baris `total += harga`. selesai dengan huruf kecil menguji jalan keluar, yang cocok dengan `"SELESAI"` setelah `upper()`. Kerangkanya terbukti benar, dan baru sekarang Dimas melanjutkan.',
      ),

      h2('3. Program lengkap'),
      code(
        'python',
        `
        print("KASIR KOPI PAGI")
        print("Ketik kode menu, atau selesai untuk menutup pesanan")
        total = 0
        while True:
            kode = input("Kode menu: ").strip().upper()
            if kode == "SELESAI":
                break
            match kode:
                case "KP-01":
                    nama, harga = "Kopi susu", 18000
                case "KP-02":
                    nama, harga = "Americano", 15000
                case "KP-03":
                    nama, harga = "Latte", 22000
                case "TH-01":
                    nama, harga = "Teh tarik", 12000
                case "TH-02":
                    nama, harga = "Teh lemon", 13000
                case "MK-01":
                    nama, harga = "Roti bakar", 16000
                case "MK-02":
                    nama, harga = "Croissant", 20000
                case _:
                    print(f"Kode {kode} tidak dikenal")
                    continue
            teks = input(f"Jumlah {nama}: ").strip()
            if not teks.isdigit() or int(teks) == 0:
                print("Jumlah harus angka lebih dari nol")
                continue
            jumlah = int(teks)
            subtotal = harga * jumlah
            total += subtotal
            print(f"  {jumlah} x {nama} = {subtotal:,}".replace(",", "."))

        member = input("Member? (y/n): ").strip().lower() == "y"
        if not member:
            persen = 0
        elif total >= 200000:
            persen = 15
        elif total >= 100000:
            persen = 10
        elif total >= 50000:
            persen = 5
        else:
            persen = 0
        potongan = total * persen // 100
        print("-" * 30)
        print(f"{'Total':<18}{total:>12,}".replace(",", "."))
        print(f"{'Diskon ' + str(persen) + '%':<18}{potongan:>12,}".replace(",", "."))
        print(f"{'Bayar':<18}{total - potongan:>12,}".replace(",", "."))
        `,
        { filename: 'kasir.py' },
      ),
      p(
        'Program dibaca dalam tiga bagian. Bagian pertama, sampai baris `match`, adalah kerangka dari versi pertama. Bagian kedua menambahkan tujuh menu Kopi Pagi, dan setiap `case` mengisi dua nama sekaligus, `nama` dan `harga`, dengan cara dari sub-bab 2.1. Lalu jumlah ditanyakan dengan nama menunya, sehingga kasir tahu jumlah apa yang sedang ditanyakan.',
      ),
      p(
        'Baris `if not teks.isdigit() or int(teks) == 0:` menolak dua jenis ketikan sekaligus, yang bukan angka dan angka nol. Urutannya penting dan memakai sifat short-circuit dari sub-bab 2.5. Bila `teks` bukan angka, bagian kiri sudah benar, sehingga `int(teks)` di kanan tidak pernah dijalankan dan tidak bisa gagal. Bagian error memperlihatkan apa yang terjadi bila urutannya dibalik. Bagian ketiga, setelah perulangan, menanyakan status member, memilih persen dengan tingkat dari sub-bab 3.1, lalu mencetak struk dengan lebar kolom 18 dan 12 dari sub-bab 2.4.',
      ),

      h2('4. Menguji setiap jalan program'),
      code(
        'text',
        `
        $ python3 kasir.py
        KASIR KOPI PAGI
        Ketik kode menu, atau selesai untuk menutup pesanan
        Kode menu: KP-03
        Jumlah Latte: 2
          2 x Latte = 44.000
        Kode menu: mk-02
        Jumlah Croissant: 1
          1 x Croissant = 20.000
        Kode menu: XX-99
        Kode XX-99 tidak dikenal
        Kode menu: KP-01
        Jumlah Kopi susu: dua
        Jumlah harus angka lebih dari nol
        Kode menu: KP-01
        Jumlah Kopi susu: 3
          3 x Kopi susu = 54.000
        Kode menu: selesai
        Member? (y/n): y
        ------------------------------
        Total                  118.000
        Diskon 10%              11.800
        Bayar                  106.200
        $ python3 kasir.py
        KASIR KOPI PAGI
        Ketik kode menu, atau selesai untuk menutup pesanan
        Kode menu: KP-02
        Jumlah Americano: 2
          2 x Americano = 30.000
        Kode menu: selesai
        Member? (y/n): n
        ------------------------------
        Total                   30.000
        Diskon 0%                    0
        Bayar                   30.000
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      table(
        ['Yang diuji', 'Ketikan', 'Hasil yang diharapkan', 'Terbukti di transkrip'],
        [
          ['Happy path', 'KP-03 dengan jumlah 2', 'Dicatat 44.000', 'Ya'],
          ['Normalisasi huruf kecil', 'mk-02', 'Dikenali sebagai Croissant', 'Ya'],
          ['Kode tidak dikenal', 'XX-99', 'Ditolak, program lanjut', 'Ya'],
          ['Jumlah bukan angka', 'dua', 'Ditolak, total tidak berubah', 'Ya'],
          ['Tingkat diskon member', 'Total 118.000, member', '10 persen, potongan 11.800', 'Ya'],
          ['Bukan member', 'Total 30.000, bukan member', 'Diskon 0', 'Ya'],
        ],
      ),
      p(
        'Satu sesi pertama menguji lima jalan sekaligus, dan sesi kedua menguji jalan bukan member. Periksa angkanya dengan hitungan tangan. 44.000 ditambah 20.000 ditambah 54.000 sama dengan 118.000, termasuk tingkat 100.000, sehingga diskonnya 10 persen atau 11.800, dan bayarnya 106.200. Kopi susu dengan jumlah dua yang ditolak tidak ikut terhitung, terbukti dari totalnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Sebelum menjalankan, hitung dengan tangan struk untuk pesanan lima Teh tarik dan satu Roti bakar oleh seorang member. Berapa total, persen diskon, potongan, dan bayarnya? Lalu jalankan dan cocokkan.',
      ),
      code(
        'text',
        `
        $ python3 kasir.py
        KASIR KOPI PAGI
        Ketik kode menu, atau selesai untuk menutup pesanan
        Kode menu: TH-01
        Jumlah Teh tarik: 5
          5 x Teh tarik = 60.000
        Kode menu: MK-01
        Jumlah Roti bakar: 1
          1 x Roti bakar = 16.000
        Kode menu: selesai
        Member? (y/n): y
        ------------------------------
        Total                   76.000
        Diskon 5%                3.800
        Bayar                   72.200
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Totalnya 76.000, berada di tingkat 50.000 sampai di bawah 100.000, sehingga diskonnya 5 persen, yaitu 3.800, dan bayarnya 72.200. Bila tebakanmu cocok, kamu sudah bisa membaca program ini seperti Python membacanya. Bila tidak, telusuri barisnya satu per satu dengan tabel seperti di sub-bab 3.2.',
      ),

      h2('Rangkuman'),
      ul(
        'Ubah permintaan menjadi daftar kebutuhan yang bisa diuji, lalu pasangkan setiap kebutuhan dengan alat Python yang dipakai.',
        'Bangun bertahap. Versi pertama yang kecil membuktikan kerangka sebelum detail ditambahkan.',
        'Normalisasi ketikan dengan `strip`, `upper`, dan `lower` sebelum dicocokkan.',
        'Tolak ketikan yang salah dengan `continue`, dan manfaatkan short-circuit supaya `int` tidak pernah menerima teks yang bukan angka.',
        'Uji setiap jalan, bukan hanya happy path, dan cocokkan angkanya dengan hitungan tangan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seminggu setelah dipakai, Bu Rina menambah menu baru, Matcha latte seharga 24.000 dengan kode KP-04. Dimas cukup menambahkan satu `case` di dalam `match`, tepat di bawah KP-03.',
      ),
      code(
        'diff',
        `
                 case "KP-03":
                     nama, harga = "Latte", 22000
        +        case "KP-04":
        +            nama, harga = "Matcha latte", 24000
                 case "TH-01":
                     nama, harga = "Teh tarik", 12000
        `,
      ),
      p(
        'Perubahannya kecil, tetapi Dimas mencatat dua hal untuk diperbaiki di bab berikutnya. Pertama, daftar menu dan harga tertanam di tengah logika program, sehingga Bu Rina tidak bisa mengubah harga tanpa menyentuh kode yang juga mengatur perulangan dan diskon. Kedua, kode menu, nama, dan harga ditulis tersebar di tujuh `case` yang hampir sama. Sub-bab 4.3 memperkenalkan dict yang menyimpan semua menu di satu tempat, dan Bab 5 memecah program ini menjadi fungsi-fungsi kecil yang masing-masing bisa diuji sendiri. Program yang bekerja hari ini dan program yang mudah diubah besok adalah dua tujuan yang berbeda, dan keduanya penting.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Saat membangun versi pertama, Dimas sempat lupa menulis `continue` di `case _`. Ini potongan yang memperlihatkan akibatnya.',
      ),
      code(
        'python',
        `
        while True:
            kode = input("Kode menu: ").strip().upper()
            if kode == "SELESAI":
                break
            match kode:
                case "KP-01":
                    nama, harga = "Kopi susu", 18000
                case _:
                    print(f"Kode {kode} tidak dikenal")
            print(f"Dicatat {nama} seharga {harga}")
        `,
        { filename: 'kasir_bug.py' },
      ),
      code(
        'text',
        `
        $ python3 kasir_bug.py
        Kode menu: XX
        Kode XX tidak dikenal
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/kasir_bug.py", line 10, in <module>
            print(f"Dicatat {nama} seharga {harga}")
                             ^^^^
        NameError: name 'nama' is not defined
        $ python3 kasir_bug.py
        Kode menu: KP-01
        Dicatat Kopi susu seharga 18000
        Kode menu: XX
        Kode XX tidak dikenal
        Dicatat Kopi susu seharga 18000
        Kode menu: selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Dua percobaan, dua gejala dari satu bug. Pada percobaan pertama, kode salah diketik paling awal, `nama` belum pernah dibuat, dan program berhenti dengan `NameError`. Pada percobaan kedua, kode yang benar diketik lebih dulu, sehingga `nama` dan `harga` masih menyimpan nilai Kopi susu. Kode XX ditolak, tetapi program tetap mencatat Kopi susu lagi, tanpa error sama sekali. Gejala kedua jauh lebih berbahaya, karena pelanggan membayar menu yang tidak dipesannya. Perbaikannya `continue` di dalam `case _`.',
      ),
      code(
        'python',
        `
        teks = input("Jumlah: ").strip()
        if int(teks) == 0 or not teks.isdigit():
            print("Jumlah harus angka lebih dari nol")
        `,
        { filename: 'urutan_bug.py' },
      ),
      code(
        'text',
        `
        $ python3 urutan_bug.py
        Jumlah: dua
        Traceback (most recent call last):
          File "/home/dimas/belajar-python/urutan_bug.py", line 2, in <module>
            if int(teks) == 0 or not teks.isdigit():
               ~~~^^^^^^
        ValueError: invalid literal for int() with base 10: 'dua'
        `,
        { caption: 'Dijalankan sungguhan dengan Python 3.14.10.' },
      ),
      p(
        'Kedua syarat sama dengan program lengkap, hanya urutannya terbalik. Python mengerjakan `or` dari kiri, sehingga `int("dua")` dijalankan lebih dulu dan gagal sebelum `isdigit` sempat menolak teksnya. Dengan urutan yang benar, pemeriksaan yang aman diletakkan di kiri, dan short-circuit melindungi operasi yang bisa gagal di kanan.',
      ),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`NameError: name 'nama' is not defined` setelah kode salah",
            '`case _` tanpa `continue`, dan belum ada kode benar sebelumnya',
            'Tambahkan `continue` di `case _`',
          ],
          [
            'Menu sebelumnya tercatat ulang untuk kode yang salah',
            '`case _` tanpa `continue`, nilai lama masih tersimpan',
            'Tambahkan `continue` di `case _`',
          ],
          [
            '`ValueError: invalid literal for int()` meski ada `isdigit`',
            '`int()` diletakkan di kiri `or`, sebelum `isdigit`',
            'Letakkan `not teks.isdigit()` di kiri',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis seluruh program sekaligus lalu menjalankannya',
            'Semua bagiannya sudah jelas di kepala',
            'Saat error muncul, sumbernya bisa di mana saja di puluhan baris',
          ],
          [
            'Menguji hanya dengan ketikan yang benar',
            'Programnya memang dibuat untuk ketikan yang benar',
            'Bug di jalan penolakan, seperti `continue` yang terlupa, tidak pernah terlihat',
          ],
          [
            'Tidak mencocokkan total dengan hitungan tangan',
            'Komputer tidak salah hitung',
            'Komputer menghitung persis yang ditulis, termasuk aturan yang keliru',
          ],
          [
            'Mencampur daftar menu dengan logika program',
            'Semuanya ada di satu file dan langsung bekerja',
            'Setiap perubahan harga menyentuh kode yang juga mengatur perulangan dan diskon',
          ],
        ],
      ),
      p(
        'Baris kedua tabel adalah alasan bug `continue` di bagian error bisa lolos. Bila Dimas hanya mencoba kode yang benar, kedua gejalanya tidak pernah muncul. Bug itu baru terlihat saat seseorang sengaja mengetik kode yang salah. Biasakan menyusun daftar uji seperti tabel di bagian 4 sebelum menyerahkan program ke orang lain, dan pastikan setiap baris di daftar itu pernah benar-benar dijalankan.',
      ),
      callout(
        'tip',
        'Ketik yang salah dengan sengaja',
        'Setiap kali program menerima ketikan, coba sendiri ketikan kosong, huruf, angka nol, angka negatif, huruf kecil, dan spasi berlebih sebelum orang lain memakainya. Pengguna sungguhan akan mengetik semua itu, dan lebih baik kamu yang menemukan akibatnya lebih dulu.',
      ),

      references(
        {
          label: 'More Control Flow Tools',
          href: 'https://docs.python.org/3.14/tutorial/controlflow.html',
          source: 'Python',
          note: 'Seluruh alat di bab ini dalam satu halaman tutorial',
        },
        {
          label: 'Boolean Operations — and, or, not',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#boolean-operations-and-or-not',
          source: 'Python',
          note: 'Short-circuit yang melindungi int() di program kasir',
        },
        {
          label: 'String Methods',
          href: 'https://docs.python.org/3.14/builtins/stdtypes.html#string-methods',
          source: 'Python',
          note: 'strip, upper, lower, dan isdigit untuk normalisasi',
        },
      ),
    ],
  ),
];
