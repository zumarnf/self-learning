import { callout, code, h2, p, references, steps, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Spreadsheet Dasar — Chapter 2, seven lessons.
 *
 * Formulas and references: operators and their order, functions and arguments, relative and
 * absolute references, references to other sheets and files, named ranges and tables, rounding,
 * and reading error values. The running example is the Kopi Pagi sales table from chapter 1.
 *
 * Every cell result was computed in LibreOffice Calc 25.8.7 and 24.2.7 with the id-ID locale
 * (plans/kategori-spreadsheet/kasus/d2-*.json). Sheet references are written in the Excel form
 * `Data!A1`, which Excel and Google Sheets use and which LibreOffice accepts only after switching
 * its formula syntax to Excel A1. Lesson 2.4 proves that and shows the LibreOffice default form.
 */
export const lessons: LessonDraft[] = [
  written(
    'rumus-pertama',
    'Rumus Pertama dan Urutan Operasi',
    11,
    'Bagian-bagian sebuah rumus, operator hitung, operator perbandingan, operator teks, dan urutan pengerjaannya yang membuat rumus tanpa tanda kurung bisa salah tanpa pesan apa pun.',
    [
      p(
        'Bu Rina memutuskan pelanggan anggota mendapat diskon 10 persen, lalu setiap pesanan bungkus dikenai biaya kemasan Rp2.000. Dimas menulis rumus harga anggota untuk kopi susu yang harganya 18000, dengan diskon di sel `C2` dan biaya kemasan di sel `D2`. Ia menulis `=B2*1-C2+D2`, membaca rumusnya dari kiri ke kanan sebagai "harga, dikurangi diskon, ditambah kemasan", lalu menekan `Enter`. Hasilnya 19.999,9.',
      ),
      p(
        'Harga anggota lebih mahal daripada harga biasa. Rumusnya tidak error, tidak ada peringatan, dan setiap bagiannya terlihat masuk akal. Yang salah adalah urutan pengerjaannya. Spreadsheet tidak membaca rumus dari kiri ke kanan seperti kalimat, melainkan mengikuti urutan operasi yang tetap. Sub-bab ini membedah bagian-bagian rumus, semua operator yang akan kamu pakai, dan urutan pengerjaannya, sehingga kamu bisa menulis rumus yang benar sejak pertama kali.',
      ),

      terms(
        {
          term: 'formula (rumus)',
          meaning:
            'Isi sel yang diawali tanda sama dengan dan menghasilkan nilai. Contohnya `=B2*C2`, yang mengalikan isi B2 dengan isi C2. Hasilnya tampil di sel, sedangkan rumusnya terlihat di formula bar.',
        },
        {
          term: 'operator',
          meaning:
            'Tanda yang menyatakan perhitungan, misalnya `+` untuk tambah, `*` untuk kali, dan `&` untuk menyambung teks. Microsoft membaginya menjadi empat kelompok, yaitu operator aritmetika, perbandingan, penyambung teks, dan referensi. LibreOffice memakai pembagian yang sama.',
        },
        {
          term: 'operand',
          meaning:
            'Nilai yang dikerjakan oleh operator, dibaca "o-pe-ran". Pada `=B2*C2`, operand-nya adalah B2 dan C2. Operand bisa berupa angka seperti `2000`, alamat sel seperti `B2`, teks di antara tanda kutip seperti `"Kopi"`, atau hasil fungsi.',
        },
        {
          term: 'precedence (urutan operasi)',
          meaning:
            'Aturan operator mana yang dikerjakan lebih dulu saat ada beberapa operator dalam satu rumus. Kali dan bagi dikerjakan sebelum tambah dan kurang, sehingga `=2+3*4` bernilai 14, bukan 20. Tanda kurung mengubah urutan itu.',
        },
        {
          term: 'concatenation (penyambungan teks)',
          meaning:
            'Menggabungkan beberapa teks menjadi satu, dengan operator `&`. Rumus `="Kopi"&" "&"susu"` menghasilkan teks Kopi susu. Tanda kutip menandai teks di dalam rumus, sedangkan `" "` adalah satu spasi.',
        },
        {
          term: 'comparison operator (operator perbandingan)',
          meaning:
            'Operator yang membandingkan dua nilai dan menghasilkan nilai logika benar atau salah, yaitu `=`, `>`, `<`, `>=`, `<=`, dan `<>`. Tanda `<>` berarti tidak sama dengan. Rumus `=B2>20000` menjawab apakah harga di B2 lebih dari 20000. Operator ini menjadi dasar fungsi `IF` di Bab 3.',
        },
      ),

      h2('1. Bagian-bagian sebuah rumus'),
      p(
        'Setiap rumus terdiri dari tanda sama dengan di depan, lalu susunan operand dan operator. Operand bisa angka yang diketik langsung, alamat sel, teks berkutip, atau fungsi. Rumus `=B2*(1-C2)+D2` dibaca begini. Ambil isi B2, kalikan dengan hasil 1 dikurangi isi C2, lalu tambahkan isi D2.',
      ),
      p(
        'Kamu tidak harus mengetik alamat sel. Saat menulis rumus, klik sel yang ingin dirujuk, dan alamatnya masuk ke rumus. Bantuan Google Sheets menyebut kamu bisa mengklik sheet untuk memilih range saat mengedit rumus, dan sel yang dirujuk disorot dengan warna berbeda supaya rumus lebih mudah disusun. Mengklik sel mengurangi salah ketik alamat, yang termasuk penyebab error paling sering.',
      ),
      p(
        'Untuk memperbaiki rumus yang sudah ada, pilih selnya lalu tekan `F2`, atau klik formula bar. Shortcut `F2` untuk mengedit sel aktif tercantum di halaman shortcut Excel dan LibreOffice.',
      ),

      h2('2. Operator hitung'),
      table(
        ['Operator', 'Artinya', 'Rumus', 'Hasil'],
        [
          ['`+`', 'Tambah', '`=7+3`', '10'],
          ['`-`', 'Kurang, atau tanda negatif', '`=7-3`', '4'],
          ['`*`', 'Kali', '`=7*3`', '21'],
          ['`/`', 'Bagi', '`=7/2`', '3,5'],
          ['`^`', 'Pangkat', '`=7^2`', '49'],
          ['`%`', 'Persen, berarti dibagi 100', '`=50%*18000`', '9000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7 dengan locale id-ID',
      ),
      p(
        'Tanda kali adalah bintang, bukan huruf x, dan tanda bagi adalah garis miring, bukan titik dua. Ini kesalahan pertama yang biasa dibuat orang yang terbiasa menulis hitungan di kertas. Tanda persen di belakang angka berarti angka itu dibagi 100, sehingga `50%` adalah 0,5 dan `=50%*18000` adalah setengah dari 18000.',
      ),

      h2('3. Operator perbandingan dan teks'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=7>3`', 'BENAR', 'Tujuh lebih besar dari tiga'],
          ['`=7=7`', 'BENAR', 'Tanda sama dengan kedua adalah operator perbandingan'],
          ['`=7<>3`', 'BENAR', 'Tujuh tidak sama dengan tiga'],
          ['`=7<=3`', 'SALAH', 'Tujuh tidak kurang dari atau sama dengan tiga'],
          ['`="Kopi"&" "&"susu"`', 'Kopi susu', 'Tiga teks disambung'],
          ['`="Total "&18000`', 'Total 18000', 'Angka ikut disambung, tetapi tanpa format ribuan'],
          ['`=2+3&4`', '54', 'Penjumlahan dikerjakan dulu, baru disambung dengan 4'],
        ],
        'Dihitung di LibreOffice Calc. Nilai logika tampil BENAR dan SALAH karena locale id-ID',
      ),
      p(
        'Baris `="Total "&18000` memperlihatkan hal yang sering mengejutkan. Angka 18000 disambung apa adanya, tanpa titik ribuan dan tanpa Rp, karena operator `&` mengubah angka menjadi teks tanpa membawa formatnya. Untuk menampilkan angka dengan format di dalam teks, kamu butuh fungsi `TEXT`, yang dibahas di Bab 4.',
      ),

      h2('4. Urutan operasi'),
      p(
        'Kalau satu rumus berisi beberapa operator, spreadsheet tidak mengerjakannya dari kiri ke kanan begitu saja. Halaman resmi Microsoft tentang operator Excel menuliskan urutannya, dan bantuan LibreOffice menyatakan aturan yang sama untuk bagian yang sering membingungkan. Operator dengan tingkat yang sama dikerjakan dari kiri ke kanan.',
      ),
      table(
        ['Urutan', 'Operator', 'Artinya'],
        [
          ['1', '`:` dan spasi', 'Operator referensi, seperti `A1:A3`'],
          ['2', '`-` di depan angka', 'Tanda negatif'],
          ['3', '`%`', 'Persen'],
          ['4', '`^`', 'Pangkat'],
          ['5', '`*` dan `/`', 'Kali dan bagi'],
          ['6', '`+` dan `-`', 'Tambah dan kurang'],
          ['7', '`&`', 'Penyambung teks'],
          ['8', '`=`, `<`, `>`, `<=`, `>=`, `<>`', 'Perbandingan'],
        ],
        'Disusun dari halaman Calculation operators and precedence in Excel',
      ),
      table(
        ['Rumus', 'Hasil', 'Kenapa'],
        [
          ['`=2+3*4`', '14', 'Kali dikerjakan sebelum tambah'],
          ['`=(2+3)*4`', '20', 'Tanda kurung dikerjakan lebih dulu'],
          ['`=10-2-3`', '5', 'Tingkat sama, dari kiri ke kanan'],
          ['`=10/2*5`', '25', 'Bagi dulu, lalu kali, dari kiri ke kanan'],
          ['`=10/(2*5)`', '1', 'Kurung membuat kali dikerjakan dulu'],
          ['`=-3^2`', '9', 'Tanda negatif dikerjakan sebelum pangkat'],
          ['`=0-3^2`', '-9', 'Di sini minus adalah pengurangan, yang dikerjakan setelah pangkat'],
          ['`=2^3^2`', '64', 'Pangkat dari kiri ke kanan, yaitu 8 lalu dipangkatkan 2'],
          [
            '`=100+10%`',
            '100,1, tampil `10010,00%`',
            '10% adalah 0,1, bukan sepuluh persen dari 100. LibreOffice ikut memasang format persen pada hasilnya',
          ],
          ['`=100*(1+10%)`', '110', 'Cara benar menaikkan 10 persen'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. Hasil keduanya identik',
      ),
      p(
        'Sebagian besar aturan ini sudah kamu kenal dari sekolah, yaitu kali dan bagi didahulukan dari tambah dan kurang. Bayangkan urutan operasi seperti antrean di loket dengan beberapa jalur prioritas. Operator di jalur prioritas tinggi dilayani lebih dulu, tanda kurung memberi tiket prioritas tertinggi, dan yang satu jalur dilayani urut kedatangan dari kiri. Analogi ini punya batas penting. Spreadsheet punya jalur yang tidak diajarkan di sekolah. Tanda negatif di depan angka dilayani sebelum pangkat, sehingga `=-3^2` bernilai 9, padahal di buku matematika minus tiga kuadrat biasanya ditulis untuk minus sembilan. Bantuan LibreOffice menyebut contoh ini secara langsung, dan tabel Microsoft menempatkan negasi di atas pangkat.',
      ),
      p(
        'Untuk Google Sheets, halaman bantuan yang dirujuk materi ini tidak menuliskan urutan operator. Bantuan Google hanya menyebut fungsi di dalam fungsi lain dikerjakan dari yang paling dalam. Kalau kamu memakai Google Sheets, uji sendiri `=-3^2` dan `=2^3^2`, atau lebih aman, pakai tanda kurung setiap kali urutannya penting.',
      ),

      h2('5. Tanda kurung adalah teman'),
      p(
        'Aturan praktis yang menyelamatkan hampir semua rumus adalah ini. Kalau kamu harus berpikir dua kali tentang urutan pengerjaannya, tambahkan tanda kurung. Tanda kurung yang tidak perlu tidak mengubah hasil, sedangkan tanda kurung yang lupa bisa mengubahnya diam-diam. `=(B2*C2)+D2` sama hasilnya dengan `=B2*C2+D2`, tetapi bentuk pertama langsung terbaca oleh orang lain.',
      ),
      p(
        'Setiap kurung buka harus punya kurung tutup. Halaman Microsoft tentang rumus yang rusak memberi contoh `=IF(B5<0),"Not valid",B5*1.05)` yang tidak berjalan karena ada dua kurung tutup tetapi hanya satu kurung buka. Saat rumus mulai panjang, hitung kurung buka dan kurung tutupnya sebelum menekan `Enter`.',
      ),

      h2('Rangkuman'),
      ul(
        'Rumus diawali tanda sama dengan, lalu operand seperti angka, alamat sel, teks berkutip, dan fungsi, yang dihubungkan operator.',
        'Operator hitung adalah `+`, `-`, `*`, `/`, `^`, dan `%`. Tanda kali adalah bintang dan tanda bagi adalah garis miring.',
        'Operator perbandingan menghasilkan nilai logika benar atau salah. Operator `&` menyambung teks dan tidak membawa format angka.',
        'Urutan operasi menempatkan negasi, persen, dan pangkat sebelum kali dan bagi, lalu tambah dan kurang, lalu `&`, lalu perbandingan.',
        'Tanda negatif dikerjakan sebelum pangkat, sehingga `=-3^2` bernilai 9 di Excel dan LibreOffice.',
        'Tambahkan tanda kurung setiap kali urutannya penting. Kurung yang tidak perlu tidak merugikan, kurung yang lupa bisa salah tanpa pesan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke harga anggota Kopi Pagi. Harga di kolom B, diskon 10% di kolom C, dan biaya kemasan 2000 di kolom D. Dimas membandingkan tiga cara menulis rumusnya.',
      ),
      table(
        ['Menu', 'Harga', '`=B2*1-C2+D2`', '`=B2*(1-C2)+D2`', '`=B2-B2*C2+D2`'],
        [
          ['Kopi susu', '18000', '19.999,9', '18.200', '18.200'],
          ['Americano', '15000', '16.999,9', '15.500', '15.500'],
        ],
        'Nilai yang tersimpan, dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Rumus pertama dikerjakan begini. `B2*1` adalah 18000, dikurangi `C2` yang bernilai 0,1, menjadi 17999,9, lalu ditambah 2000 menjadi 19999,9. Diskonnya tidak pernah mengurangi harga, karena yang dikurangkan adalah angka 0,1, bukan 10 persen dari harga. Rumus kedua memakai kurung supaya `1-C2` dihitung dulu menjadi 0,9, lalu dikalikan harga menjadi 16200, lalu ditambah kemasan menjadi 18200. Rumus ketiga menulis ulang hal yang sama tanpa kurung, yaitu harga dikurangi harga kali diskon, dan hasilnya sama.',
      ),
      p(
        'Bu Rina memilih rumus kedua karena paling mirip dengan kalimat aturannya, yaitu harga setelah diskon, ditambah kemasan. Ia juga meminta Dimas selalu menguji rumus baru dengan satu angka yang jawabannya bisa dihitung di kepala. 18000 dipotong 10 persen adalah 16200, ditambah 2000 menjadi 18200. Kalau rumus tidak menghasilkan angka itu, ada yang salah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =7/0           ->  #DIV/0!
        ="Kopi"+1      ->  #VALUE!
        =2*(3+4))      ->  Err:508
        =2(3+4)        ->  Err:509
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        '`#DIV/0!` berarti pembagian dengan nol, termasuk dengan sel kosong yang dianggap nol. Halaman Microsoft untuk error ini menyebut penyebab yang sama untuk Excel, dan Bab 3 mengajarkan cara mencegahnya dengan `IF`. `#VALUE!` berarti operator menerima jenis data yang salah, di sini teks Kopi yang mau ditambah angka.',
      ),
      p(
        'Dua baris terakhir adalah kode khas LibreOffice untuk kesalahan penulisan. Tabel kode error resminya menyebut `Err:508` sebagai kesalahan tanda kurung, misalnya kurung tutup tanpa kurung buka, dan `Err:509` sebagai operator yang hilang, dengan contoh persis `=2(3+4)`. Di kertas, angka yang menempel pada kurung berarti kali, tetapi spreadsheet butuh tanda `*` yang ditulis jelas, yaitu `=2*(3+4)`.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#DIV/0!`',
            'Pembagi bernilai nol atau sel kosong',
            'Isi pembaginya, atau tangani dengan `IF` di Bab 3',
          ],
          ['`#VALUE!`', 'Operator hitung menerima teks', 'Pastikan semua operand berupa angka'],
          [
            '`Err:508` di LibreOffice',
            'Tanda kurung tidak berpasangan',
            'Hitung kurung buka dan kurung tutup',
          ],
          [
            '`Err:509` di LibreOffice',
            'Operator hilang, misalnya `2(3+4)`',
            'Tulis tanda kalinya, `2*(3+4)`',
          ],
          [
            'Hasil salah tanpa pesan',
            'Urutan operasi berbeda dari yang dimaksud',
            'Tambahkan tanda kurung lalu uji dengan angka yang jawabannya kamu tahu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis huruf x untuk kali atau titik dua untuk bagi',
            'Begitulah menulis di kertas',
            'Spreadsheet memakai `*` dan `/`. Huruf x dibaca sebagai nama dan menghasilkan error',
          ],
          [
            'Membaca rumus dari kiri ke kanan seperti kalimat',
            'Kalimat memang dibaca begitu',
            'Kali dan bagi dikerjakan sebelum tambah dan kurang, seperti di rumus harga anggota',
          ],
          [
            'Menulis `=Harga-10%` untuk memotong 10 persen',
            'Bunyinya seperti harga dikurangi sepuluh persen',
            'Yang dikurangkan adalah 0,1. Tulis `=Harga*(1-10%)`',
          ],
          [
            'Menulis angka menempel pada kurung, seperti `2(3+4)`',
            'Di matematika itu berarti kali',
            'LibreOffice menampilkan `Err:509`, operator hilang',
          ],
          [
            'Menganggap rumus tanpa error pasti benar',
            'Tidak ada pesan apa pun',
            'Urutan operasi yang salah tidak pernah memunculkan pesan',
          ],
        ],
      ),
      p(
        'Baris ketiga yang paling sering muncul di laporan harga. Persen di spreadsheet hanyalah cara menulis angka desimal, sehingga 10% sama dengan 0,1 di mana pun ia ditulis. Supaya bermakna "sepuluh persen dari", persen harus dikalikan dengan sesuatu. Menaikkan berarti dikali `(1+10%)`, menurunkan berarti dikali `(1-10%)`.',
      ),
      callout(
        'tip',
        'Uji setiap rumus dengan angka yang mudah',
        'Sebelum menyalin rumus ke ratusan baris, uji dulu di satu baris dengan angka yang jawabannya bisa kamu hitung di kepala. Lima detik ini menangkap hampir semua kesalahan urutan operasi.',
      ),

      references(
        {
          label: 'Calculation operators and precedence in Excel',
          href: 'https://support.microsoft.com/en-us/excel/calculation-operators-and-precedence-in-excel',
          source: 'Microsoft Support',
          note: 'Daftar operator dan urutan pengerjaannya',
        },
        {
          label: 'Operators in LibreOffice Calc',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060199.html',
          source: 'LibreOffice Help',
          note: 'Termasuk contoh -3^2 bernilai 9',
        },
        {
          label: 'Add formulas & functions',
          href: 'https://support.google.com/docs/answer/46977',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'How to avoid broken formulas in Excel',
          href: 'https://support.microsoft.com/en-us/excel/how-to-avoid-broken-formulas-in-excel',
          source: 'Microsoft Support',
          note: 'Kurung yang tidak berpasangan dan rumus tanpa tanda sama dengan',
        },
        {
          label: 'Error Codes in LibreOffice Calc',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/05/02140000.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'How to correct a #DIV/0! error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-div-0-error',
          source: 'Microsoft Support',
        },
      ),
    ],
  ),
  written(
    'fungsi-dasar',
    'Fungsi dan Argumen, dari SUM sampai COUNTBLANK',
    12,
    'Cara menulis fungsi beserta argumennya, tujuh fungsi rekap yang paling sering dipakai, dan perbedaan sel kosong, nol, dan teks yang menentukan hasilnya.',
    [
      p(
        'Bu Rina ingin tahu rata-rata gelas kopi susu yang terjual per hari dalam seminggu. Dimas menulis `=AVERAGE(B2:B8)` dan mendapat 39,2. Bu Rina menjumlah dengan tangan, 196 gelas dibagi tujuh hari, dan mendapat 28. Dua angka itu berbeda jauh, padahal datanya sama.',
      ),
      p(
        'Keduanya benar, tetapi menjawab pertanyaan yang berbeda. Hari Rabu selnya kosong karena lupa dicatat, dan hari Jumat berisi tulisan libur. `AVERAGE` tidak menghitung sel kosong dan teks, sehingga ia membagi dengan lima hari, bukan tujuh. Sub-bab ini mengajarkan cara menulis fungsi, tujuh fungsi rekap yang akan kamu pakai setiap hari, dan aturan tiap fungsi tentang sel kosong, nol, dan teks.',
      ),

      terms(
        {
          term: 'function (fungsi)',
          meaning:
            'Rumus siap pakai yang punya nama, misalnya `SUM` untuk menjumlah dan `AVERAGE` untuk rata-rata. Fungsi ditulis dengan nama, kurung buka, isian, dan kurung tutup, seperti `=SUM(B2:B8)`. Excel punya ratusan fungsi, dan daftar resmi Google Sheets berisi lebih dari 500 fungsi.',
        },
        {
          term: 'argument (argumen)',
          meaning:
            'Isian yang diberikan kepada fungsi di dalam kurung. Fungsi `ROUND(A2;2)` punya dua argumen, yaitu angka yang dibulatkan dan jumlah angka di belakang koma. Argumen dipisah titik koma dengan pengaturan Indonesia. Glosarium Excel menyebut argumen bisa berupa angka, teks, referensi sel, atau nama.',
        },
        {
          term: 'syntax (sintaks)',
          meaning:
            'Aturan penulisan sebuah fungsi, yaitu nama, urutan argumen, dan argumen mana yang wajib. Dokumentasi menulis sintaks seperti `SUM(value1, [value2, ...])`. Argumen dalam kurung siku boleh tidak diisi. Dokumentasi Microsoft dan Google memakai koma di sintaksnya, sedangkan kamu menulis titik koma bila pengaturanmu Indonesia.',
        },
        {
          term: 'AutoSum',
          meaning:
            'Tombol yang menuliskan fungsi `SUM` untuk kamu. Di Excel ada di tab Home dan tab Formulas, dengan shortcut `Alt+=`. Pilih sel di bawah kolom angka, tekan AutoSum, dan Excel menebak range yang dijumlahkan.',
        },
        {
          term: 'blank cell (sel kosong)',
          meaning:
            'Sel yang tidak berisi apa pun, berbeda dengan sel berisi angka 0 atau teks. Perbedaannya penting. Dokumentasi Microsoft untuk `AVERAGE` menyebut sel kosong dan teks diabaikan, sedangkan sel bernilai nol ikut dihitung.',
        },
        {
          term: 'Function Wizard dan Insert Function',
          meaning:
            'Jendela yang membantu memilih fungsi dan mengisi argumennya satu per satu. Excel menyebutnya Insert Function dengan shortcut `Shift+F3`. LibreOffice menyebutnya Function Wizard dengan shortcut `Ctrl+F2`. Google Sheets menampilkan kotak bantuan fungsi saat kamu mengetik.',
        },
      ),

      h2('1. Cara menulis fungsi'),
      p(
        'Fungsi selalu ditulis dengan pola yang sama, yaitu tanda sama dengan, nama fungsi, kurung buka, argumen yang dipisah titik koma, dan kurung tutup.',
      ),
      code(
        'text',
        `
        =SUM(B2:B8)
        =SUM(B2:B8;D2;100)
        =ROUND(B2;0)
        `,
        {
          caption:
            'Satu argumen berupa range, beberapa argumen campuran, dan dua argumen bermakna berbeda',
        },
      ),
      p(
        'Argumen bisa berupa range, alamat satu sel, angka yang diketik langsung, teks berkutip, atau fungsi lain. Untuk fungsi seperti `SUM`, semua argumen diperlakukan sama, sehingga `=SUM(B2:B8;D2;100)` menjumlahkan isi B2 sampai B8, ditambah D2, ditambah 100. Untuk fungsi seperti `ROUND`, setiap argumen punya arti sendiri menurut urutannya, dan menukar urutannya mengubah hasil.',
      ),
      p(
        'Kamu tidak perlu menghafal sintaks setiap fungsi. Saat mengetik nama fungsi, ketiga aplikasi menampilkan bantuan. Bantuan Google menyebut kotak bantuan fungsi menampilkan definisi, sintaks, dan contoh selama kamu mengedit. Halaman Microsoft tentang error `#NAME?` menyebut Excel menampilkan daftar fungsi yang cocok saat kamu mulai mengetik, lalu sintaksnya setelah kurung buka. Memilih nama dari daftar itu juga mencegah salah ketik nama fungsi.',
      ),

      h2('2. Tujuh fungsi rekap'),
      p(
        'Berikut data penjualan kopi susu satu minggu di cabang Bandung. Perhatikan tiga baris yang tidak biasa. Rabu kosong karena lupa dicatat, Kamis bernilai 0 karena mesin rusak, dan Jumat berisi teks libur.',
      ),
      table(
        ['Baris', 'A Hari', 'B Gelas'],
        [
          ['2', 'Senin', '42'],
          ['3', 'Selasa', '38'],
          ['4', 'Rabu', 'kosong'],
          ['5', 'Kamis', '0'],
          ['6', 'Jumat', 'libur'],
          ['7', 'Sabtu', '55'],
          ['8', 'Minggu', '61'],
        ],
      ),
      table(
        ['Rumus', 'Hasil', 'Yang dihitung'],
        [
          ['`=SUM(B2:B8)`', '196', 'Jumlah semua angka'],
          ['`=AVERAGE(B2:B8)`', '39,2', 'Jumlah angka dibagi banyaknya angka, yaitu 196 dibagi 5'],
          ['`=MIN(B2:B8)`', '0', 'Angka terkecil, termasuk nol'],
          ['`=MAX(B2:B8)`', '61', 'Angka terbesar'],
          ['`=COUNT(B2:B8)`', '5', 'Banyaknya sel berisi angka, termasuk 0'],
          ['`=COUNTA(B2:B8)`', '6', 'Banyaknya sel tidak kosong, termasuk teks libur'],
          ['`=COUNTBLANK(B2:B8)`', '1', 'Banyaknya sel kosong'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Tabel ini menjawab teka-teki di awal sub-bab. `AVERAGE` membagi 196 dengan 5, yaitu banyaknya sel berisi angka menurut `COUNT`. Rabu yang kosong dan Jumat yang berisi teks tidak dihitung. Kamis yang bernilai 0 ikut dihitung, dan inilah yang membuat `MIN` menghasilkan 0. Dokumentasi Microsoft untuk `AVERAGE` menyatakan aturan yang sama, yaitu teks, nilai logika, dan sel kosong di dalam range diabaikan, sedangkan sel bernilai nol ikut dihitung.',
      ),
      p(
        'Jadi rata-rata mana yang benar, 39,2 atau 28? Itu bergantung pertanyaannya. Kalau pertanyaannya rata-rata penjualan di hari kedai buka dan tercatat, 39,2 lebih tepat, walau hari Kamis dengan nol tetap ikut menurunkannya. Kalau pertanyaannya rata-rata per hari kalender, yang dibutuhkan adalah `=SUM(B2:B8)/7`, yaitu 28. Spreadsheet menghitung persis yang kamu minta. Tugasmu memastikan yang kamu minta sama dengan yang kamu maksud.',
      ),
      callout(
        'warning',
        'Kosong dan nol tidak sama',
        'Sel kosong dilewati `AVERAGE`, `MIN`, dan `COUNT`, sedangkan nol ikut dihitung. Kalau sebuah hari memang tidak ada penjualan, isi 0. Kalau datanya belum tercatat, biarkan kosong dan beri tanda di kolom lain. Mencampur keduanya membuat rata-rata berubah arti tanpa kamu sadari.',
      ),

      h2('3. Argumen yang beragam'),
      p(
        'Fungsi seperti `SUM` menerima banyak argumen sekaligus, dan argumen itu bisa campuran. Baris 1 di contoh berikut berisi 10, 20, 30, sel kosong, dan 5.',
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=SUM(A1:C1)`', '60', 'Satu range berisi tiga sel'],
          ['`=SUM(A1;B1;C1)`', '60', 'Tiga alamat terpisah, hasilnya sama'],
          ['`=SUM(A1:C1;E1)`', '65', 'Range ditambah satu sel'],
          ['`=SUM(A1:C1;100)`', '160', 'Range ditambah angka yang diketik langsung'],
          ['`=AVERAGE(A1:E1)`', '16,25', 'Sel kosong D1 dilewati, 65 dibagi 4'],
          [
            '`=SUM(A1:C1 B1:B1)`',
            '20',
            'Spasi adalah operator irisan, hanya B1 yang ada di kedua range',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris terakhir jarang dipakai sengaja, tetapi berguna diketahui karena bisa terjadi tidak sengaja. Halaman operator Microsoft menyebut spasi sebagai operator referensi, dan menjadi irisan dua range. Kalau kamu tidak sengaja menulis spasi di antara dua range alih-alih titik koma, hasilnya bisa berubah drastis atau menjadi `#NULL!` bila kedua range tidak beririsan, seperti di sub-bab 2.7.',
      ),

      h2('4. AutoSum, status bar, dan wizard'),
      table(
        ['Cara', 'Excel', 'Google Sheets', 'LibreOffice Calc'],
        [
          [
            'Tombol jumlah otomatis',
            'AutoSum di tab Home atau Formulas, atau `Alt+=`',
            'Tidak dibahas di bantuan yang dirujuk',
            'Ikon Select Function di formula bar, yang menyisipkan fungsi untuk range',
          ],
          [
            'Melihat jumlah tanpa rumus',
            'Status bar menampilkan average, count, dan sum sel terpilih, menurut halaman Microsoft untuk Excel for the web',
            'Ringkasan cepat saat range dipilih, disebut quicksum di halaman shortcut',
            'Status bar menampilkan SUM sel terpilih secara bawaan',
          ],
          [
            'Jendela bantu fungsi',
            'Insert Function, `Shift+F3`',
            'Kotak bantuan fungsi saat mengetik',
            'Function Wizard, `Ctrl+F2`',
          ],
        ],
        'Sumbernya halaman AutoSum dan shortcut Excel, bantuan rumus dan shortcut Google Sheets, serta bantuan Formula Bar dan Status Bar LibreOffice',
      ),
      p(
        'Jumlah di status bar sangat berguna untuk memeriksa cepat tanpa menulis rumus. Pilih beberapa sel, lirik bagian bawah layar, dan bandingkan dengan total di laporan. Bantuan LibreOffice menyebut status bar menampilkan SUM dari sel yang dipilih secara bawaan.',
      ),

      h2('Coba sendiri'),
      p(
        'Kerjakan dengan tabel gelas terjual di bagian 2, yang berisi 42, 38, sel kosong, 0, teks libur, 55, dan 61. Tebak hasilnya sebelum melihat kolom terakhir.',
      ),
      table(
        ['Rumus', 'Yang dihitung', 'Hasil'],
        [
          ['`=SUM(B7:B8)`', 'Gelas di akhir pekan', '116'],
          ['`=AVERAGE(B2:B3)`', 'Rata-rata Senin dan Selasa', '40'],
          ['`=COUNTIF(B2:B8;">40")`', 'Hari dengan lebih dari 40 gelas', '3, yaitu 42, 55, dan 61'],
          ['`=COUNTIF(B2:B8;0)`', 'Hari dengan nol gelas', '1, sel kosong dan teks tidak ikut'],
          ['`=ROUND(AVERAGE(B2:B8);0)`', 'Rata-rata yang dibulatkan', '39, dari 39,2'],
          ['`=LARGE(B2:B8;2)`', 'Angka terbesar kedua', '55'],
          ['`=SMALL(B2:B8;1)`', 'Angka terkecil', '0, sama dengan `MIN`'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dua baris terakhir memperkenalkan `LARGE` dan `SMALL`, saudara `MAX` dan `MIN` yang mengambil angka ke sekian. Argumen keduanya adalah urutan, sehingga `LARGE` dengan 1 sama dengan `MAX`. Keduanya juga melewati sel kosong dan teks, sama seperti fungsi rekap lain di bagian 2. Baris keempat menunjukkan bedanya nol dan kosong sekali lagi. Kamis yang bernilai 0 dihitung, sedangkan Rabu yang kosong tidak.',
      ),
      p(
        'Satu jebakan untuk diingat sampai Spreadsheet Mahir. Rumus seperti `=SUM(B2:B5*C2:C5)` untuk menjumlah harga kali jumlah tampak masuk akal, tetapi di LibreOffice rumus itu hanya membaca satu baris bila diketik biasa. Dalam percobaan pada tabel harga dan jumlah di sub-bab 2.3, rumus itu di baris 4 menghasilkan 60000, hanya Teh tarik, padahal totalnya 188000. Pakai `SUMPRODUCT` dari sub-bab 3.6, atau kolom bantu harga kali jumlah lalu `SUM`.',
      ),

      h2('Rangkuman'),
      ul(
        'Fungsi ditulis dengan nama, kurung buka, argumen dipisah titik koma, dan kurung tutup.',
        'Dokumentasi menulis sintaks dengan koma. Argumen dalam kurung siku boleh dikosongkan.',
        '`SUM`, `AVERAGE`, `MIN`, `MAX`, dan `COUNT` hanya memakai sel berisi angka. Sel kosong dan teks dilewati, nol ikut dihitung.',
        '`COUNTA` menghitung sel tidak kosong, `COUNTBLANK` menghitung sel kosong.',
        'Rata-rata yang benar bergantung pertanyaannya. `AVERAGE` membagi dengan banyaknya angka, bukan banyaknya baris.',
        'Spasi di antara dua range adalah operator irisan, bukan pemisah argumen.',
        'AutoSum, status bar, dan Function Wizard mempercepat pekerjaan dan mengurangi salah ketik.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin laporan mingguan per cabang yang jujur. Ia menambahkan baris rekap di bawah data penjualan kopi susu cabang Bandung, dengan rumus yang menjawab pertanyaan berbeda.',
      ),
      table(
        ['Pertanyaan', 'Rumus', 'Hasil'],
        [
          ['Berapa gelas terjual minggu ini?', '`=SUM(B2:B8)`', '196'],
          ['Berapa hari tercatat sebagai angka?', '`=COUNT(B2:B8)`', '5'],
          ['Berapa hari belum tercatat?', '`=COUNTBLANK(B2:B8)`', '1'],
          ['Rata-rata per hari tercatat', '`=SUM(B2:B8)/COUNT(B2:B8)`', '39,2'],
          ['Rata-rata per hari kalender', '`=SUM(B2:B8)/7`', '28'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Rumus `=SUM(B2:B8)/COUNT(B2:B8)` menghasilkan angka yang sama dengan `AVERAGE`, dan Bu Rina sengaja menuliskannya begitu supaya siapa pun yang membaca laporan tahu pembaginya. Baris `COUNTBLANK` menjadi alarm. Kalau angkanya bukan nol, laporan minggu itu belum lengkap dan Dimas perlu menanyakan catatan yang hilang sebelum laporan dikirim.',
      ),
      p(
        'Untuk hari Jumat yang berisi teks libur, Bu Rina memindahkan keterangannya ke kolom C dan membiarkan kolom B kosong. Dengan begitu kolom angka hanya berisi angka, sesuai aturan tabel di sub-bab 1.7, dan `COUNTA` di kolom B tidak lagi tertukar artinya dengan `COUNT`.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =SUMM(B2:B8)    ->  #NAME?
        =SUM(A1:A3 C1:C3)  ->  #NULL!
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        '`#NAME?` muncul karena tidak ada fungsi bernama SUMM. Halaman Microsoft untuk error ini menyebut salah ketik nama fungsi sebagai penyebab utama, dan menegaskan agar error ini diperbaiki, bukan disembunyikan dengan fungsi penangan error. `#NULL!` muncul karena spasi di antara dua range yang tidak beririsan. Ganti spasinya dengan titik koma bila maksudmu menjumlah kedua range.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          ['`#NAME?`', 'Nama fungsi salah ketik', 'Pilih nama dari daftar saran saat mengetik'],
          [
            '`#NULL!`',
            'Spasi di antara dua range yang tidak beririsan',
            'Ganti spasi dengan titik koma',
          ],
          [
            'Rata-rata terlalu besar',
            'Sel kosong dan teks tidak ikut dibagi',
            'Tentukan pembagi yang kamu maksud, dan isi 0 untuk hari tanpa penjualan',
          ],
          [
            'Total lebih kecil dari seharusnya',
            'Ada angka yang tersimpan sebagai teks',
            'Bandingkan `COUNT` dengan `COUNTA`, seperti di sub-bab 1.7',
          ],
          [
            'Hasil AutoSum salah range',
            'Ada sel kosong atau judul di tengah data',
            'Periksa range yang disorot sebelum menekan Enter',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `AVERAGE` tanpa memeriksa sel kosong',
            'Fungsinya bernama rata-rata',
            'Pembaginya hanya sel berisi angka, bukan semua baris',
          ],
          [
            'Mengisi hari tanpa penjualan dengan kosong atau tanda strip',
            'Terlihat lebih bersih daripada nol',
            'Hari itu tidak dihitung sebagai hari, sehingga rata-rata naik',
          ],
          [
            'Mengetik nama fungsi dari ingatan',
            'Namanya pendek dan mudah',
            'Satu huruf salah memunculkan `#NAME?`. Pilih dari daftar saran',
          ],
          [
            'Menulis spasi untuk memisahkan dua range',
            'Spasi terlihat seperti pemisah',
            'Spasi adalah operator irisan, hasilnya bisa `#NULL!`',
          ],
          [
            'Menyalin sintaks dari dokumentasi apa adanya',
            'Dokumentasinya resmi',
            'Dokumentasi memakai koma. Dengan pengaturan Indonesia, pemisahnya titik koma',
          ],
        ],
      ),
      p(
        'Baris pertama dan kedua saling berkaitan dan paling sering mengubah keputusan. Rata-rata penjualan yang terlalu tinggi membuat stok bahan dipesan terlalu banyak. Sebelum memakai `AVERAGE` untuk keputusan apa pun, tanyakan apa pembaginya, lalu periksa dengan `COUNT`.',
      ),
      callout(
        'tip',
        'Tulis pembaginya bila penting',
        'Saat rata-rata dipakai untuk keputusan, tulis `=SUM(...)/COUNT(...)` atau `=SUM(...)/7` alih-alih `AVERAGE`. Hasilnya sama atau sengaja berbeda, tetapi pembacanya langsung tahu angka itu dibagi dengan apa.',
      ),

      references(
        {
          label: 'SUM function',
          href: 'https://support.microsoft.com/en-us/excel/functions/sum-function',
          source: 'Microsoft Support',
        },
        {
          label: 'AVERAGE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/average-function',
          source: 'Microsoft Support',
          note: 'Sel kosong dan teks diabaikan, nol ikut dihitung',
        },
        {
          label: 'COUNT function',
          href: 'https://support.microsoft.com/en-us/excel/functions/count-function',
          source: 'Microsoft Support',
        },
        {
          label: 'Use AutoSum to sum numbers in Excel',
          href: 'https://support.microsoft.com/en-us/excel/use-autosum-to-sum-numbers-in-excel',
          source: 'Microsoft Support',
        },
        {
          label: 'Google Sheets function list',
          href: 'https://support.google.com/docs/table/25273',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'AVERAGE',
          href: 'https://support.google.com/docs/answer/3093615',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Statistical Functions Part One',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060181.html',
          source: 'LibreOffice Help',
          note: 'AVERAGE, COUNT, COUNTA, dan COUNTBLANK di LibreOffice',
        },
        {
          label: 'View summary data on the status bar',
          href: 'https://support.microsoft.com/en-us/excel/view-summary-data-on-the-status-bar',
          source: 'Microsoft Support',
        },
        {
          label: 'Status Bar',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/main0208.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'referensi-relatif-absolut',
    'Referensi Relatif, Absolut, dan Campuran',
    12,
    'Kenapa rumus yang disalin ikut bergeser, cara mengunci sel dengan tanda dolar, dan referensi campuran untuk tabel dua arah.',
    [
      p(
        'Dimas menaruh besar diskon anggota, 10%, di satu sel, yaitu `E2`, supaya mudah diubah. Di kolom Harga anggota ia menulis `=B2*(1-E2)` untuk kopi susu, mendapat 16200, lalu menyeret fill handle ke bawah untuk menu lain. Americano, teh tarik, dan croissant ternyata tidak mendapat diskon sama sekali. Harganya sama persis dengan harga biasa, dan tidak ada error di mana pun.',
      ),
      p(
        'Rumusnya benar untuk baris pertama. Yang terjadi saat diseret ke bawah adalah semua alamat di dalam rumus ikut bergeser, termasuk `E2` yang seharusnya tetap. Baris kedua membaca `E3`, yang kosong, sehingga diskonnya nol. Perilaku menggeser ini justru yang membuat spreadsheet efisien, tetapi kamu harus tahu cara menghentikannya untuk sel tertentu. Sub-bab ini membahas referensi relatif yang bergeser, referensi absolut yang terkunci, dan referensi campuran yang terkunci separuh.',
      ),

      terms(
        {
          term: 'relative reference (referensi relatif)',
          meaning:
            'Alamat sel tanpa tanda dolar, seperti `B2`. Dokumentasi Microsoft menjelaskan bahwa referensi ini relatif terhadap letak sel rumusnya. Rumus di D2 yang menunjuk B2 sebenarnya berarti dua kolom ke kiri di baris yang sama, sehingga saat disalin ke D3 ia menunjuk B3.',
        },
        {
          term: 'absolute reference (referensi absolut)',
          meaning:
            'Alamat sel dengan tanda dolar di depan huruf kolom dan nomor baris, seperti `$E$2`. Alamat ini tidak berubah ke mana pun rumusnya disalin. Dipakai untuk sel yang dirujuk semua baris, misalnya besar diskon atau tarif.',
        },
        {
          term: 'mixed reference (referensi campuran)',
          meaning:
            'Alamat yang hanya mengunci salah satu bagian. `$A2` mengunci kolom A tetapi barisnya bergeser, sedangkan `B$1` mengunci baris 1 tetapi kolomnya bergeser. Dipakai untuk tabel dua arah, seperti daftar harga untuk berbagai jumlah pesanan.',
        },
        {
          term: 'tanda dolar',
          meaning:
            'Tanda `$` sebagai penanda kunci di alamat sel. Tidak ada hubungannya dengan mata uang dolar. Bacalah `$E$2` sebagai "kolom E terkunci, baris 2 terkunci". Tanda ini diketik langsung atau ditambahkan dengan `F4`.',
        },
        {
          term: 'F4',
          meaning:
            'Tombol untuk mengganti jenis referensi saat menulis atau mengedit rumus. Letakkan kursor pada sebuah alamat lalu tekan `F4` berulang, dan alamatnya berganti di antara `A1`, `$A$1`, `A$1`, dan `$A1`. Halaman shortcut Excel, Google Sheets, dan LibreOffice sama-sama mencantumkan tombol ini.',
        },
      ),

      h2('1. Rumus yang ikut bergeser'),
      p(
        'Di tabel penjualan, total setiap baris adalah harga kali jumlah. Rumus ditulis sekali di D2, lalu diseret ke bawah.',
      ),
      table(
        ['Baris', 'A Menu', 'B Harga', 'C Jumlah', 'Rumus di D', 'Hasil'],
        [
          ['2', 'Kopi susu', '18000', '3', '`=B2*C2`', '54000'],
          ['3', 'Americano', '15000', '2', '`=B3*C3`', '30000'],
          ['4', 'Teh tarik', '15000', '4', '`=B4*C4`', '60000'],
          ['5', 'Croissant', '22000', '2', '`=B5*C5`', '44000'],
        ],
        'D2 diketik, D3 sampai D5 hasil fill handle. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Kamu hanya menulis satu rumus, tetapi setiap baris mendapat rumus yang benar untuk dirinya. Ini karena spreadsheet menyimpan referensi relatif sebagai arah, bukan sebagai alamat tetap. `B2` di rumus D2 artinya "sel dua kolom ke kiri di baris ini". Saat rumus disalin ke D3, arah yang sama menunjuk B3.',
      ),
      p(
        'Bayangkan memberi petunjuk jalan. "Rumah kedua di sebelah kiri rumahmu" adalah petunjuk relatif. Siapa pun yang menerimanya akan sampai di rumah yang berbeda, tergantung dari rumah mana ia berangkat. "Jalan Melati nomor 2" adalah petunjuk absolut. Siapa pun yang menerimanya sampai di rumah yang sama. Analogi ini berhenti di satu hal. Di jalan sungguhan, kamu bisa bertanya ulang kalau petunjuknya membingungkan, sedangkan spreadsheet langsung memakai petunjuk itu tanpa bertanya, dan hasilnya bisa salah dengan tenang.',
      ),

      h2('2. Saat satu sel dipakai semua baris'),
      p(
        'Kembali ke masalah Dimas. Besar diskon ada di satu sel, `E2`, dan semua baris harus memakai sel yang sama. Dengan referensi relatif, alamat itu ikut bergeser.',
      ),
      table(
        ['Baris', 'Menu', 'Harga', 'Rumus relatif', 'Hasil', 'Rumus absolut', 'Hasil'],
        [
          ['2', 'Kopi susu', '18000', '`=B2*(1-E2)`', '16200', '`=B2*(1-$E$2)`', '16200'],
          ['3', 'Americano', '15000', '`=B3*(1-E3)`', '15000', '`=B3*(1-$E$2)`', '13500'],
          ['4', 'Teh tarik', '15000', '`=B4*(1-E4)`', '15000', '`=B4*(1-$E$2)`', '13500'],
          ['5', 'Croissant', '22000', '`=B5*(1-E5)`', '22000', '`=B5*(1-$E$2)`', '19800'],
        ],
        'E2 berisi 10%, E3 sampai E5 kosong. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Di kolom relatif, baris 3 sampai 5 membaca sel kosong `E3`, `E4`, dan `E5`. Sel kosong dianggap nol, sehingga `1-E3` bernilai 1 dan harga tidak berubah. Tidak ada error karena rumusnya sah. Di kolom absolut, `$E$2` tetap menunjuk sel diskon di semua baris, dan setiap menu mendapat potongan 10 persen.',
      ),
      callout(
        'warning',
        'Kesalahan referensi jarang memunculkan error',
        'Referensi yang bergeser ke sel kosong menghasilkan angka, bukan pesan error. Setelah menyalin rumus, klik satu dua sel di bawah dan baca rumusnya di formula bar. Pastikan alamat yang seharusnya tetap memang tetap.',
      ),

      h2('3. Empat bentuk alamat'),
      p(
        'Tanda dolar bisa ditaruh di depan huruf kolom, di depan nomor baris, atau keduanya. Halaman Microsoft tentang referensi relatif, absolut, dan campuran merangkum akibatnya bila rumus disalin dua sel ke bawah dan dua sel ke kanan.',
      ),
      table(
        ['Bentuk', 'Yang dikunci', 'Menjadi apa setelah disalin dua ke bawah dan dua ke kanan'],
        [
          ['`$A$1`', 'Kolom dan baris', '`$A$1`, tidak berubah'],
          ['`A$1`', 'Baris saja', '`C$1`, kolomnya bergeser'],
          ['`$A1`', 'Kolom saja', '`$A3`, barisnya bergeser'],
          ['`A1`', 'Tidak ada', '`C3`, keduanya bergeser'],
        ],
        'Disusun dari halaman Switch between relative, absolute, and mixed references',
      ),
      p(
        'Cara membaca yang memudahkan adalah melihat tanda dolar sebagai gembok tepat di depan bagian yang dikunci. `$A` berarti kolom A digembok. `$1` berarti baris 1 digembok. Bagian tanpa gembok bebas bergeser.',
      ),

      h2('4. Referensi campuran untuk tabel dua arah'),
      p(
        'Referensi campuran paling berguna untuk tabel yang setiap selnya dihitung dari judul baris dan judul kolom. Kopi Pagi menerima pesanan katering, dan Bu Rina ingin tabel harga untuk 1 sampai 4 gelas dari setiap menu. Harga per gelas ada di kolom A, jumlah gelas ada di baris 1. Cukup satu rumus di B2, lalu diseret ke kanan dan ke bawah.',
      ),
      code('text', `=$A2*B$1`, { caption: 'Diketik di B2, lalu diseret sampai E4' }),
      table(
        ['Baris', 'A Harga per gelas', 'B 1 gelas', 'C 2 gelas', 'D 3 gelas', 'E 4 gelas'],
        [
          ['2', '15000', '15.000', '30.000', '45.000', '60.000'],
          ['3', '18000', '18.000', '36.000', '54.000', '72.000'],
          ['4', '22000', '22.000', '44.000', '66.000', '88.000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. Rumus di E4 menjadi `=$A4*E$1`',
      ),
      p(
        '`$A2` selalu mengambil harga dari kolom A di baris rumus itu berada, dan `B$1` selalu mengambil jumlah gelas dari baris 1 di kolom rumus itu berada. Rumus di E4 menjadi `=$A4*E$1`, yaitu harga 22000 kali 4 gelas.',
      ),
      p(
        'Untuk melihat kenapa tanda dolarnya penting, rumus yang sama ditulis tanpa tanda dolar, `=A2*B1`, lalu diseret dengan cara yang sama.',
      ),
      table(
        ['Baris', 'B', 'C', 'D', 'E'],
        [
          ['2', '15.000', '30.000', '90.000', '360.000'],
          ['3', '270.000.000', '8.100.000.000.000', 'angka 21 digit', 'angka 24 digit'],
        ],
        'Rumus di C2 menjadi `=B2*C1`, di B3 menjadi `=A3*B2`. Dihitung di LibreOffice Calc',
      ),
      p(
        'Tanpa gembok, setiap sel mengalikan sel di sebelah kiri dengan sel di atasnya, sehingga angka berlipat ganda dan menjadi ratusan juta dalam satu baris. Kesalahan ini mudah terlihat karena angkanya tidak masuk akal. Kesalahan referensi yang lebih berbahaya adalah yang menghasilkan angka wajar, seperti diskon yang hilang di bagian 2.',
      ),

      h2('5. Menambah tanda dolar dengan F4'),
      p(
        'Mengetik tanda dolar satu per satu lambat dan mudah salah. Saat menulis atau mengedit rumus, letakkan kursor di sebuah alamat, lalu tekan `F4`. Setiap tekanan mengganti bentuk alamatnya, dan halaman Microsoft menyebut `F4` untuk berpindah di antara jenis referensi. Bantuan LibreOffice menyebut `F4` menyusun ulang referensi relatif atau absolut dengan contoh `A1`, `$A$1`, `$A1`, dan `A$1`, dan halaman shortcut Google Sheets mencantumkan `F4` untuk referensi absolut dan relatif saat memasukkan rumus.',
      ),

      h2('Coba sendiri'),
      table(
        ['Soal', 'Jawaban'],
        [
          ['`=B2*C2` di D2 disalin sampai D5. Apa rumus di D5', '`=B5*C5`, hasilnya 44000'],
          ['`=B2*(1-$E$2)` disalin ke baris 3. Apa rumusnya', '`=B3*(1-$E$2)`, hasilnya 13500'],
          ['Di tabel dua arah, rumus apa yang ada di E3', '`=$A3*E$1`, hasilnya 72.000'],
          [
            '`A$1` disalin dua sel ke bawah dan dua ke kanan. Menjadi apa',
            '`C$1`, hanya kolomnya yang bergeser',
          ],
          [
            'Tombol apa yang mengganti bentuk alamat saat mengedit rumus',
            '`F4`, di ketiga aplikasi',
          ],
        ],
        'Hasil angka dari percobaan di LibreOffice Calc 25.8.7 dan 24.2.7 di bagian 1, 2, dan 4',
      ),
      p(
        'Cara menjawab soal ketiga tanpa menghafal adalah membaca tanda dolarnya. `$A3` berarti kolom A dikunci karena harga per gelas selalu di kolom A, tetapi barisnya ikut ke baris 3. `E$1` berarti baris 1 dikunci karena jumlah gelas selalu di baris judul, tetapi kolomnya ikut ke kolom E. Hasilnya harga 18000 dikali 4 gelas, yaitu 72.000.',
      ),

      h2('Rangkuman'),
      ul(
        'Referensi relatif seperti `B2` disimpan sebagai arah dari sel rumusnya, sehingga ikut bergeser saat rumus disalin.',
        'Referensi absolut seperti `$E$2` tidak berubah ke mana pun rumus disalin. Pakai untuk sel yang dirujuk semua baris.',
        'Referensi campuran mengunci kolom saja, seperti `$A2`, atau baris saja, seperti `B$1`. Pakai untuk tabel dua arah.',
        'Tanda dolar adalah gembok di depan bagian yang dikunci, bukan simbol mata uang.',
        '`F4` mengganti jenis referensi di ketiga aplikasi.',
        'Referensi yang salah sering menghasilkan angka wajar tanpa error. Periksa rumus hasil salinan di formula bar.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menyusun sheet Pengaturan di file Kopi Pagi, berisi semua angka yang bisa berubah, seperti diskon anggota, biaya kemasan, dan target penjualan harian. Semua rumus di sheet lain merujuk sel di sheet itu dengan referensi absolut. Saat diskon anggota naik menjadi 15 persen, ia cukup mengubah satu sel, dan semua harga anggota ikut berubah.',
      ),
      p(
        'Untuk memastikan semuanya benar, Bu Rina memakai cara periksa yang ia pelajari dari kasus Dimas. Ia mengubah sementara diskon menjadi 50 persen, angka yang hasilnya mudah dilihat, lalu memeriksa baris terakhir tabel. Kalau croissant seharga 22000 tidak berubah menjadi 11000, ada rumus yang masih memakai referensi relatif. Setelah semua baris lolos, ia mengembalikan diskonnya ke angka sebenarnya.',
      ),
      p(
        'Cara ini bisa dipakai untuk rumus apa pun. Ubah satu sel sumber menjadi angka ekstrem yang hasilnya mudah ditebak, lalu periksa apakah semua sel yang seharusnya berubah memang berubah. Sel yang tidak ikut berubah adalah sel yang referensinya salah. Sub-bab 2.5 memperlihatkan cara yang lebih rapi untuk sel pengaturan seperti ini, yaitu memberinya nama.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        C3: =B3*(1-E3)  ->  15000
        `,
        { caption: 'Rumus hasil salinan yang tidak error, tetapi membaca sel yang salah' },
      ),
      p(
        'Kesalahan referensi hampir tidak pernah memunculkan pesan. Tandanya adalah angka yang tidak berubah padahal seharusnya berubah, atau berubah padahal seharusnya tetap. Saat menemukan angka mencurigakan, pilih selnya dan baca rumusnya. Alamat yang seharusnya tetap tetapi ternyata bergeser adalah penyebabnya.',
      ),
      p(
        'Ada satu kasus yang memunculkan error. Kalau referensi relatif bergeser keluar dari sheet, misalnya rumus yang merujuk satu baris ke atas disalin ke baris 1, spreadsheet tidak punya sel untuk ditunjuk dan menghasilkan `#REF!`. Sub-bab 2.7 membahas error itu lebih lengkap.',
      ),
      table(
        ['Yang terlihat', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Baris pertama benar, baris lain tidak terpengaruh diskon atau tarif',
            'Alamat sel pengaturan ikut bergeser ke sel kosong',
            'Kunci dengan `$`, misalnya `$E$2`',
          ],
          [
            'Angka membengkak menjadi sangat besar',
            'Tabel dua arah tanpa referensi campuran',
            'Pakai `$A2` dan `B$1`',
          ],
          [
            'Semua baris berisi hasil yang sama',
            'Alamat yang seharusnya bergeser malah dikunci',
            'Hapus tanda dolar dari bagian yang harus bergeser',
          ],
          [
            '`#REF!` setelah menyalin rumus',
            'Referensi bergeser keluar dari batas sheet',
            'Periksa arah salinan, atau kunci alamatnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyeret rumus yang merujuk sel pengaturan tanpa tanda dolar',
            'Baris pertama hasilnya benar',
            'Baris lain membaca sel kosong dan hasilnya salah tanpa error',
          ],
          [
            'Memberi tanda dolar pada semua alamat supaya aman',
            'Terasa lebih terkendali',
            'Rumus tidak lagi bergeser, sehingga semua baris menghitung baris pertama',
          ],
          [
            'Mengetik angka diskon langsung di setiap rumus',
            'Tidak perlu memikirkan referensi',
            'Saat diskon berubah, setiap rumus harus diedit satu per satu',
          ],
          [
            'Menganggap tanda dolar berarti mata uang',
            'Simbolnya sama',
            'Tanda dolar di alamat sel adalah kunci, dan tidak memengaruhi format angka',
          ],
          [
            'Hanya memeriksa sel rumus yang pertama',
            'Rumus lain hasil salinan',
            'Kesalahan referensi baru terlihat di sel hasil salinan',
          ],
        ],
      ),
      p(
        'Baris pertama yang paling sering terjadi, dan baris terakhir adalah alasannya tidak ketahuan. Periksa setidaknya sel terakhir hasil salinan, karena di sanalah alamat paling jauh bergeser. Kalau rumus di sel terakhir benar, kemungkinan besar sel di tengahnya juga benar.',
      ),
      callout(
        'tip',
        'Taruh angka yang bisa berubah di satu tempat',
        'Diskon, tarif, target, dan biaya tetap sebaiknya ditulis sekali di sheet Pengaturan, lalu dirujuk dengan referensi absolut atau nama. Rumus tidak pernah berisi angka yang suatu hari harus diganti.',
      ),

      references(
        {
          label: 'Switch between relative, absolute, and mixed references',
          href: 'https://support.microsoft.com/en-us/excel/switch-between-relative-absolute-and-mixed-references',
          source: 'Microsoft Support',
          note: 'Tabel akibat menyalin keempat bentuk referensi dan tombol F4',
        },
        {
          label: 'Addresses and References, Absolute and Relative',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/relativ_absolut_ref.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Shortcut Keys for Spreadsheets',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/04/01020000.html',
          source: 'LibreOffice Help',
          note: 'F4 untuk menyusun ulang referensi relatif atau absolut',
        },
        {
          label: 'Keyboard shortcuts for Google Sheets',
          href: 'https://support.google.com/docs/answer/181110',
          source: 'Google Docs Editors Help',
        },
      ),
    ],
  ),
  written(
    'referensi-antar-sheet',
    'Referensi ke Sheet dan File Lain',
    11,
    'Cara menulis alamat sel di sheet lain, dua sintaks referensi di LibreOffice, menjumlah beberapa sheet sekaligus, dan merujuk file lain di ketiga aplikasi.',
    [
      p(
        'File Kopi Pagi kini punya beberapa sheet, yaitu Penjualan, Produk, Pengaturan, dan satu sheet Ringkas untuk laporan. Bu Rina ingin sel di sheet Ringkas menampilkan total penjualan yang ada di sheet Penjualan. Ia menemukan contoh di bantuan Google, yaitu `=Sheet1!A1`, lalu menulis `=Penjualan!F8` di laptopnya yang memakai LibreOffice. Hasilnya `#NAME?`.',
      ),
      p(
        'Penulisannya benar untuk Excel dan Google Sheets, tetapi LibreOffice dengan pengaturan bawaan memakai cara menulis alamat yang berbeda. Sub-bab ini membahas cara merujuk sel di sheet lain di ketiga aplikasi, termasuk dua sintaks LibreOffice dan cara memilih salah satunya, lalu menjumlah beberapa sheet sekaligus dan merujuk file lain.',
      ),

      terms(
        {
          term: 'sheet reference (referensi sheet)',
          meaning:
            'Alamat sel yang menyebut nama sheet-nya, seperti `Penjualan!F8` di Excel dan Google Sheets. Tanda seru memisahkan nama sheet dari alamat sel. Tanpa nama sheet, alamat selalu menunjuk sheet tempat rumus itu berada.',
        },
        {
          term: 'tanda kutip tunggal di nama sheet',
          meaning:
            "Nama sheet yang berisi spasi atau karakter khusus harus diapit tanda kutip tunggal, seperti `'Data Jual'!A1`. Bantuan Google menyebut aturan ini dengan contoh `='Sheet number two'!B4`. LibreOffice menulisnya `$'Data Jual'.A1` di sintaks bawaannya.",
        },
        {
          term: 'Calc A1 dan Excel A1',
          meaning:
            'Dua sintaks referensi di LibreOffice. Calc A1 adalah bawaan LibreOffice dan menulis `$Penjualan.F8`, dengan titik sebagai pemisah. Excel A1 menulis `Penjualan!F8` seperti Excel. Pilihannya ada di **Tools**, lalu **Options**, lalu **LibreOffice Calc**, lalu **Formula**.',
        },
        {
          term: '3-D reference (referensi 3D)',
          meaning:
            'Referensi ke sel yang sama di beberapa sheet berurutan, seperti `=SUM(Jul:Sep!B2)` yang menjumlahkan B2 di sheet Jul, Agu, dan Sep. Microsoft menyebutnya cara yang praktis untuk sheet yang polanya sama, misalnya satu sheet per bulan.',
        },
        {
          term: 'workbook link (referensi ke file lain)',
          meaning:
            'Rumus yang membaca sel di file lain, dulu disebut external reference oleh Microsoft. Di Excel ditulis dengan nama file di kurung siku, misalnya `[Budget.xlsx]Annual!C10`. LibreOffice menulis alamat file lengkap, dan Google Sheets memakai fungsi `IMPORTRANGE`.',
        },
        {
          term: 'IMPORTRANGE',
          meaning:
            'Fungsi Google Sheets untuk mengambil data dari spreadsheet lain, dengan sintaks `IMPORTRANGE(spreadsheet_url, range_string)`. Argumen pertama adalah URL spreadsheet sumber, argumen kedua adalah range berbentuk teks seperti `"Sheet1!A2:B6"`. Bantuan Google menyebut cara inilah satu-satunya untuk merujuk spreadsheet lain.',
        },
      ),

      h2('1. Menunjuk sel di sheet lain'),
      p(
        "Di Excel dan Google Sheets, alamat sel di sheet lain ditulis dengan nama sheet, tanda seru, lalu alamat selnya. Bantuan Google menuliskannya dengan contoh `=Sheet1!A1` dan `='Sheet number two'!B4`, dan dokumentasi Microsoft tentang link antar file memakai pola yang sama, seperti `Annual!C10`.",
      ),
      code(
        'text',
        `
        =Penjualan!F8
        ='Data Jual'!A1
        =SUM(Penjualan!F2:F6)
        `,
        { caption: 'Bentuk Excel dan Google Sheets. Nama berspasi diapit tanda kutip tunggal' },
      ),
      p(
        'Cara paling aman adalah tidak mengetiknya sama sekali. Mulailah rumus dengan tanda sama dengan, klik tab sheet tujuan, klik selnya, lalu tekan `Enter`. Aplikasi menuliskan referensinya dengan bentuk yang benar, termasuk tanda kutip bila nama sheet-nya berspasi.',
      ),

      h2('2. Dua sintaks di LibreOffice'),
      p(
        'LibreOffice punya dua cara menulis referensi sheet. Bantuan opsi Formula-nya menjelaskan bahwa Calc A1 adalah bawaan LibreOffice, dengan contoh `=$Sheet2.C4`, sedangkan Excel A1 adalah bawaan Excel, dengan contoh `=Sheet2!C4`. Kedua sintaks itu diuji dengan rumus yang sama.',
      ),
      table(
        ['Rumus', 'Sintaks Calc A1, bawaan LibreOffice', 'Sintaks Excel A1'],
        [
          ['`=Data!A1`', '`#NAME?`', '18000'],
          ['`=$Data.A1`', '18000', '`#NAME?`'],
          ['`=Data.A1`', '18000', '`#NAME?`'],
          ["`='Data Jual'!A1`", '`#NAME?`', '100'],
          ["`=$'Data Jual'.A1`", '100', '`#NAME?`'],
          ['`=SUM(Data!A1:C1)`', '`#NAME?`', '55000'],
          ['`=SUM($Data.A1:C1)`', '55000', 'tidak diuji'],
        ],
        'Sheet Data berisi 18000, 15000, 22000 di `A1:C1`, sheet Data Jual berisi 100 di A1. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Kedua sintaks tidak bisa dicampur. Rumus yang ditulis untuk satu sintaks menghasilkan `#NAME?` di sintaks lainnya. Ada alasan yang lebih dalam kenapa `Data!A1` tidak bisa dibaca di Calc A1. Bantuan LibreOffice tentang referensi menyebut tanda seru di sintaks bawaannya adalah operator irisan, dengan contoh `SUM(A1:B6!B5:C12)`. Tanda yang sama punya arti yang sama sekali berbeda di dua sintaks.',
      ),
      callout(
        'info',
        'Pilihan untuk pengguna LibreOffice di kategori ini',
        'Materi ini menulis referensi sheet dengan bentuk Excel, `Penjualan!F8`, karena bentuk itulah yang dipakai Excel, Google Sheets, dan sebagian besar dokumentasi. Kalau kamu memakai LibreOffice, ada dua pilihan. Ganti sintaksnya ke Excel A1 di **Tools**, lalu **Options**, lalu **LibreOffice Calc**, lalu **Formula**, sehingga rumus di materi bisa diketik apa adanya. Atau biarkan sintaks bawaan, lalu terjemahkan `Penjualan!F8` menjadi `$Penjualan.F8` setiap kali.',
      ),
      p(
        'Pilihan sintaks hanya mengubah cara menulis dan menampilkan rumus, bukan isi file. Sub-bab 1.3 sudah membuktikan bahwa rumus tersimpan di file XLSX dan ODS dalam bentuk yang tidak bergantung pada pengaturan pembuatnya, jadi file yang kamu buat tetap terbaca benar di komputer dengan sintaks apa pun.',
      ),

      h2('3. Menjumlah beberapa sheet sekaligus'),
      p(
        'Banyak orang membuat satu sheet per bulan dengan bentuk yang sama. Kopi Pagi punya sheet Jul, Agu, dan Sep, masing-masing berisi omzet bulan itu di sel B2. Untuk menjumlahkan sel yang sama di beberapa sheet berurutan, Excel punya referensi 3D.',
      ),
      table(
        ['Rumus', 'Sintaks', 'Hasil'],
        [
          ['`=SUM(Jul:Sep!B2)`', 'Excel, dan Excel A1 di LibreOffice', '13230000'],
          ['`=SUM($Jul.B2:$Sep.B2)`', 'Calc A1 di LibreOffice', '13230000'],
          [
            '`=Jul!B2+Agu!B2+Sep!B2`',
            'Excel, Google Sheets, dan Excel A1 di LibreOffice',
            '13230000',
          ],
        ],
        'Omzet 4.200.000, 4.650.000, dan 4.380.000. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Halaman Microsoft tentang referensi 3D menjelaskan perilaku yang perlu diwaspadai. Sheet yang disisipkan di antara sheet ujung ikut terjumlah, dan sheet yang dipindah ke luar rentang berhenti dijumlah. Jadi kalau sheet Okt ditaruh di antara Agu dan Sep, totalnya ikut berubah. Bantuan Google yang dirujuk materi ini hanya menyebut referensi ke satu sheet, sehingga untuk Google Sheets bentuk yang pasti berjalan adalah menjumlah satu per satu seperti baris ketiga tabel.',
      ),

      h2('4. Mengganti nama dan menghapus sheet'),
      p(
        'Rumus yang merujuk sheet lain ikut terpengaruh saat sheet itu diubah. Dua percobaan dilakukan di LibreOffice. Sheet Ringkas berisi `=Data!A1*2`, lalu sheet Data diganti namanya, dan di percobaan kedua dihapus.',
      ),
      table(
        ['Tindakan', 'Rumus sesudahnya di LibreOffice', 'Hasil'],
        [
          [
            'Sheet Data diganti nama menjadi Harga Menu',
            "`=$'Harga Menu'.A1*2` dalam sintaks Calc A1",
            '36000',
          ],
          ['Sheet Data dihapus', '`=$#REF!.A1*2`', '`#REF!`'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Mengganti nama aman, karena rumus ikut diperbarui dan bahkan diberi tanda kutip karena nama barunya berspasi. Menghapus sheet tidak aman. Rumus kehilangan tujuannya, dan nama sheet di dalam rumus diganti `#REF!`. Halaman Microsoft untuk error `#REF!` menyebut penyebab yang sama di Excel, yaitu sel yang dirujuk rumus dihapus. Kalau terjadi tidak sengaja, `Ctrl+Z` segera mengembalikannya.',
      ),

      h2('5. Merujuk file lain'),
      p(
        'Kadang data ada di file terpisah, misalnya daftar harga yang dikelola pemasok. Ketiga aplikasi bisa membacanya, dengan cara yang berbeda.',
      ),
      table(
        ['Aplikasi', 'Bentuk rumus', 'Catatan dari dokumentasinya'],
        [
          [
            'Excel',
            '`=[Harga Menu.xlsx]Produk!B2`',
            "Saat file sumber ditutup, Excel menulis path lengkapnya, misalnya `'C:\\Reports\\[Budget.xlsx]Annual'!C10`",
          ],
          [
            'Google Sheets',
            '`=IMPORTRANGE("URL spreadsheet"; "Produk!B2")`',
            'Bantuan Google menyebut ini satu-satunya cara merujuk spreadsheet lain, dan izin akses diminta saat pertama kali',
          ],
          [
            'LibreOffice, sintaks Calc A1',
            "`='file:///home/rina/Harga Menu.ods'#$Produk.B2`",
            'Alamat file diapit tanda kutip, lalu tanda pagar, lalu sheet dan sel',
          ],
          [
            'LibreOffice, sintaks Excel A1',
            "`='file:///home/rina/[Harga Menu.ods]Produk'!B2`",
            'Ditemukan lewat percobaan, nama file di dalam kurung siku seperti Excel',
          ],
        ],
      ),
      p(
        "Dua baris LibreOffice diuji dengan file sungguhan bernama Harga Menu.ods yang berisi 18000 di sel B2 sheet Produk. Rumus `='file:///.../Harga Menu.ods'#$Produk.B2*2` di sintaks Calc A1 dan rumus `='file:///.../[Harga Menu.ods]Produk'!B2*2` di sintaks Excel A1 sama-sama menghasilkan 36000 di LibreOffice 25.8.7 dan 24.2.7.",
      ),
      p(
        'Referensi ke file lain rapuh. Kalau file sumber dipindah atau diganti nama, rumusnya kehilangan sumber. Halaman Microsoft tentang rumus yang rusak menyebut Excel menanyakan apakah link ingin diperbarui setiap kali file berisi link dibuka. Untuk data yang jarang berubah, menyalin datanya ke file kerja sering lebih aman daripada merujuknya.',
      ),

      h2('Rangkuman'),
      ul(
        'Di Excel dan Google Sheets, referensi sheet ditulis `Nama!A1`, dan nama berspasi diapit tanda kutip tunggal.',
        'LibreOffice bawaan memakai sintaks Calc A1, yaitu `$Nama.A1`. Rumus `Nama!A1` menghasilkan `#NAME?` sampai sintaksnya diganti ke Excel A1.',
        'Di sintaks Calc A1, tanda seru adalah operator irisan, bukan pemisah sheet.',
        'Referensi 3D seperti `=SUM(Jul:Sep!B2)` menjumlah sel yang sama di sheet berurutan. Untuk Google Sheets, jumlahkan satu per satu.',
        'Mengganti nama sheet memperbarui rumus. Menghapus sheet mengubah rumus menjadi `#REF!`.',
        'File lain dirujuk dengan kurung siku di Excel, alamat file lengkap di LibreOffice, dan `IMPORTRANGE` di Google Sheets.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina membuat laporan kuartal ketiga. File-nya punya sheet Jul, Agu, dan Sep yang bentuknya sama, dan sheet Ringkas di depan. Di sheet Ringkas ia menulis `=SUM(Jul:Sep!B2)` dan mendapat 13.230.000.',
      ),
      p(
        'Bulan berikutnya ia menambahkan sheet Okt dan meletakkannya di akhir, setelah Sep. Total kuartal tetap 13.230.000, sesuai harapan, karena Okt berada di luar rentang Jul sampai Sep. Lalu Dimas tidak sengaja menyeret tab Okt ke antara Agu dan Sep. Menurut halaman Microsoft tentang referensi 3D, sheet yang disisipkan di antara ujung rentang ikut terjumlah, sehingga total kuartal ketiga diam-diam ikut memuat omzet Oktober.',
      ),
      p(
        'Bu Rina memutuskan dua aturan. Pertama, sheet ringkasan kuartal menulis ketiga sheet satu per satu, `=Jul!B2+Agu!B2+Sep!B2`, sehingga memindah tab tidak pernah mengubah totalnya. Kedua, setiap kuartal punya file sendiri, sehingga laporan yang sudah dikirim tidak bisa berubah karena sheet bulan berikutnya. Referensi 3D tetap berguna, tetapi hanya untuk rentang yang tidak akan disisipi sheet baru.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =Data!A1    ->  #NAME?
        `,
        { caption: 'Di LibreOffice dengan sintaks bawaan Calc A1' },
      ),
      p(
        'Bukan salah ketik, melainkan sintaks yang tidak cocok. Tabel kode error LibreOffice menyebut `#NAME?` muncul saat sebuah pengenal tidak bisa dievaluasi, termasuk referensi yang tidak sah. Ganti menjadi `=$Data.A1`, atau ubah sintaks ke Excel A1 di opsi Formula.',
      ),
      code(
        'text',
        `
        =$#REF!.A1*2  ->  #REF!
        `,
        { caption: 'Rumus setelah sheet yang dirujuk dihapus, di LibreOffice' },
      ),
      p(
        'Tulisan `#REF!` di dalam rumus menandai bagian yang tujuannya hilang. Kalau sheet-nya baru saja terhapus, tekan `Ctrl+Z`. Kalau sudah terlambat, tulis ulang referensinya ke sheet yang benar.',
      ),
      code(
        'text',
        `
        #REF!  You need to connect these sheets. Allow Access.
        `,
        { caption: 'Pesan IMPORTRANGE pertama kali di Google Sheets, dikutip dari bantuan Google' },
      ),
      p(
        'Bantuan Google menyebut pesan ini muncul saat `IMPORTRANGE` pertama kali mengambil data dari spreadsheet milikmu sendiri. Ini bukan kerusakan, melainkan permintaan izin. Klik Allow Access. Untuk spreadsheet milik orang lain, kamu perlu meminta akses dari pemiliknya.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#NAME?` pada `Nama!A1` di LibreOffice',
            'Sintaks Calc A1 tidak mengenal tanda seru sebagai pemisah sheet',
            'Tulis `$Nama.A1` atau ganti sintaks ke Excel A1',
          ],
          [
            '`#REF!` di dalam rumus',
            'Sheet atau sel yang dirujuk dihapus',
            'Undo, atau tulis ulang referensinya',
          ],
          [
            '`#REF!` pada `IMPORTRANGE`',
            'Izin akses belum diberikan',
            'Klik Allow Access atau minta akses ke pemilik',
          ],
          [
            'Total kuartal berubah sendiri',
            'Sheet lain masuk ke rentang referensi 3D',
            'Jumlahkan sheet satu per satu',
          ],
          [
            'Rumus ke file lain kehilangan sumber',
            'File sumber dipindah atau diganti nama',
            'Perbarui link, atau salin datanya ke file kerja',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyalin rumus `Nama!A1` dari tutorial ke LibreOffice bawaan',
            'Rumusnya dari sumber resmi',
            'Sintaks bawaan LibreOffice menulis `$Nama.A1`',
          ],
          [
            'Mengetik nama sheet berspasi tanpa tanda kutip',
            'Namanya sudah benar',
            'Nama berspasi wajib diapit tanda kutip tunggal',
          ],
          [
            'Menghapus sheet yang dikira tidak terpakai',
            'Sheet itu tidak pernah dibuka',
            'Rumus di sheet lain bisa bergantung padanya dan berubah menjadi `#REF!`',
          ],
          [
            'Menyisipkan sheet baru di tengah rangkaian sheet bulanan',
            'Urutannya jadi rapi',
            'Sheet itu ikut terjumlah oleh referensi 3D',
          ],
          [
            'Merujuk file lain yang sering dipindah',
            'Data selalu terbaru',
            'Link putus saat file dipindah atau diganti nama',
          ],
        ],
      ),
      p(
        'Baris ketiga paling merusak, karena sheet yang tampak tidak penting sering justru sumber angka di sheet laporan. Sebelum menghapus sheet, cari dulu apakah namanya dipakai di rumus lain dengan fitur Find, lalu cari nama sheet itu. Kalau ada, pindahkan dulu rujukannya.',
      ),
      callout(
        'tip',
        'Klik, jangan ketik',
        'Saat membuat referensi ke sheet atau file lain, mulai rumus dengan tanda sama dengan lalu klik sel tujuannya. Aplikasi menulis referensi dengan sintaks yang benar untuk pengaturanmu, termasuk tanda kutip, tanda dolar, dan alamat file.',
      ),

      references(
        {
          label: 'Reference data from other sheets',
          href: 'https://support.google.com/docs/answer/75943',
          source: 'Google Docs Editors Help',
          note: 'Bentuk Sheet1!A1 dan tanda kutip untuk nama berspasi',
        },
        {
          label: 'IMPORTRANGE',
          href: 'https://support.google.com/docs/answer/3093340',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Formula',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/optionen/01060900.html',
          source: 'LibreOffice Help',
          note: 'Sintaks Calc A1, Excel A1, dan Excel R1C1',
        },
        {
          label: 'Referencing a Cell in Another Sheet',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/cellreferences.html',
          source: 'LibreOffice Help',
          note: 'Termasuk referensi ke dokumen lain',
        },
        {
          label: 'Create a reference to the same cell range on multiple worksheets',
          href: 'https://support.microsoft.com/en-us/excel/create-a-reference-to-the-same-cell-range-on-multiple-worksheets',
          source: 'Microsoft Support',
          note: 'Referensi 3D dan akibat menyisipkan atau memindah sheet',
        },
        {
          label: 'Create workbook links',
          href: 'https://support.microsoft.com/en-us/excel/create-workbook-links',
          source: 'Microsoft Support',
        },
        {
          label: 'How to correct a #REF! error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-ref-error',
          source: 'Microsoft Support',
        },
      ),
    ],
  ),
  written(
    'named-range-dan-tabel',
    'Named Range dan Tabel',
    12,
    'Memberi nama pada sel dan range supaya rumus terbaca seperti kalimat, aturan penamaan di ketiga aplikasi, dan tabel yang bisa dirujuk dengan nama kolomnya.',
    [
      p(
        'Tiga bulan setelah membuat file Kopi Pagi, Bu Rina membuka lagi rumus harga anggota dan membaca `=B2*(1-$Pengaturan.$B$1)+$Pengaturan.$B$2`. Ia harus membuka sheet Pengaturan untuk mengingat apa isi B1 dan B2. Akuntannya, yang baru pertama kali melihat file itu, bertanya apa arti angka-angka itu.',
      ),
      p(
        'Rumus yang sama bisa ditulis `=B2*(1-Diskon)+Kemasan`. Hasilnya identik, tetapi siapa pun langsung paham tanpa membuka sheet lain. Sub-bab ini mengajarkan cara memberi nama pada sel dan range, aturan nama yang sah di ketiga aplikasi, dan fitur tabel yang membuat kolom bisa dirujuk dengan judulnya.',
      ),

      terms(
        {
          term: 'named range (range bernama)',
          meaning:
            'Sel atau range yang diberi nama, sehingga rumus bisa menulis `Diskon` alih-alih `Pengaturan!$B$1`. Bantuan Google memberi contoh range bernama budget_total yang membuat `=SUM(A1:B2, D4:E6)` bisa ditulis `=SUM(budget_total, quarter2)`.',
        },
        {
          term: 'Name Box sebagai pembuat nama',
          meaning:
            'Selain menampilkan alamat, Name Box bisa dipakai memberi nama. Pilih sel, ketik nama di Name Box, lalu tekan `Enter`. Microsoft dan LibreOffice sama-sama mendokumentasikan cara ini.',
        },
        {
          term: 'Name Manager dan Define Names',
          meaning:
            'Jendela untuk membuat, mengubah, dan menghapus semua nama di sebuah file. Excel menyebutnya Name Manager di tab Formulas. LibreOffice menyebutnya Define Names di menu **Sheet**, lalu **Named Ranges and Expressions**, dengan shortcut `Ctrl+F3`. Google Sheets memakai menu **Data**, lalu **Named ranges**.',
        },
        {
          term: 'table (tabel)',
          meaning:
            'Range data berjudul yang diberi nama sebagai satu kesatuan, sehingga kolomnya bisa dirujuk dengan judulnya. Di Excel, tabel dibuat dengan `Ctrl+T` atau `Ctrl+L`. Di Google Sheets, lewat **Format**, lalu **Convert to table**, atau `Ctrl+Alt+T`. LibreOffice punya database range di **Data**, lalu **Define Range**.',
        },
        {
          term: 'structured reference (referensi terstruktur)',
          meaning:
            'Cara merujuk kolom tabel dengan nama tabel dan judul kolom, seperti `TabelJual[Total]`. Microsoft memberi contoh `DeptSales[Sales Amount]`, dan Google memakai contoh yang sama. Rujukan ini ikut menyesuaikan saat baris ditambah atau dihapus dari tabel.',
        },
      ),

      h2('1. Memberi nama pada sel'),
      p(
        'Sheet Pengaturan Kopi Pagi berisi diskon anggota 10% di B1 dan biaya kemasan 2000 di B2. Keduanya diberi nama, lalu dipakai di rumus.',
      ),
      table(
        ['Aplikasi', 'Cara cepat', 'Cara lengkap'],
        [
          [
            'Excel',
            'Pilih sel, ketik nama di Name Box, tekan `Enter`',
            'Tab **Formulas**, lalu **Name Manager**, atau **Create from Selection** untuk membuat nama dari judul',
          ],
          [
            'Google Sheets',
            'Dari kotak range di kiri atas, buka menu Manage named ranges',
            'Menu **Data**, lalu **Named ranges**',
          ],
          [
            'LibreOffice Calc',
            'Pilih sel, ketik nama di Name Box, tekan `Enter`',
            'Menu **Sheet**, lalu **Named Ranges and Expressions**, lalu **Define**, atau `Ctrl+F3`',
          ],
        ],
        'Sumbernya halaman Define and use names in formulas, Name a range of cells, dan Define Names',
      ),
      table(
        ['Rumus', 'Hasil untuk kopi susu seharga 18000'],
        [
          ['`=B2*(1-Pengaturan!$B$1)+Pengaturan!$B$2`', '18200'],
          ['`=B2*(1-Diskon)+Kemasan`', '18200'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7 dengan nama Diskon dan Kemasan',
      ),
      p(
        'Nama selalu menunjuk alamat yang sama, persis seperti referensi absolut. Jadi rumus `=B2*(1-Diskon)+Kemasan` bisa diseret ke bawah tanpa tanda dolar, dan setiap baris tetap membaca diskon yang sama. Inilah cara yang lebih rapi untuk sel pengaturan yang dibahas di akhir sub-bab 2.3.',
      ),

      h2('2. Memberi nama pada range'),
      p(
        'Nama juga bisa diberikan pada range. Kolom Total di sheet Penjualan, `D2:D5`, diberi nama TotalPenjualan.',
      ),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=SUM(TotalPenjualan)`', '188000'],
          ['`=AVERAGE(TotalPenjualan)`', '47000'],
        ],
        'TotalPenjualan menunjuk 54000, 30000, 60000, dan 44000. Dihitung di LibreOffice Calc',
      ),
      p(
        'Bantuan LibreOffice menyebut nama tetap menunjuk range yang benar walau baris atau kolom disisipkan atau dihapus. Kelemahannya, range bernama tidak tumbuh saat kamu mengetik di baris tepat di bawah range-nya. Dalam percobaan, transaksi Latte senilai 20000 yang ditulis di baris 6 tidak ikut terjumlah, dan `=SUM(TotalPenjualan)` tetap 188000. Bagian 4 membahas cara mengatasinya.',
      ),

      h2('3. Aturan nama yang sah'),
      p(
        'Bantuan Google dan LibreOffice menuliskan aturan nama secara rinci. Aturannya mirip, dan bila kamu mengikuti versi paling ketatnya, nama itu sah di ketiga aplikasi.',
      ),
      table(
        ['Aturan', 'Contoh sah', 'Contoh tidak sah'],
        [
          [
            'Hanya huruf, angka, dan garis bawah',
            '`Diskon_Anggota`',
            '`Diskon Anggota` karena berspasi',
          ],
          ['Diawali huruf atau garis bawah, bukan angka', '`Target2026`', '`2026Target`'],
          [
            'Tidak boleh sama dengan alamat sel',
            '`TarifA`',
            '`A1` atau `KP1`, karena KP1 adalah alamat kolom KP baris 1',
          ],
          ['Tidak boleh berbentuk R1C1', '`Ringkasan`', '`R1C1` atau `C2`'],
          ['Tidak boleh TRUE atau FALSE di Google Sheets', '`Benar_Salah`', '`TRUE`'],
        ],
        'Disusun dari bantuan Name a range of cells di Google Sheets dan Naming Cells di LibreOffice',
      ),
      p(
        'Baris ketiga sering mengejutkan. Kolom spreadsheet sampai XFD, sehingga banyak kombinasi huruf dan angka pendek sebenarnya adalah alamat sel. `KP1`, `ABC12`, dan `PPN11` semuanya alamat sah. Bantuan LibreOffice juga melarang nama yang diawali huruf C atau R diikuti angka. Pilih nama yang berupa kata, seperti Diskon, Kemasan, atau TargetHarian.',
      ),

      h2('4. Tabel dan referensi terstruktur'),
      p(
        'Tabel memberi dua kemampuan. Kolomnya bisa dirujuk dengan judul, dan range-nya bisa ikut membesar saat data bertambah, dengan cara yang berbeda di tiap aplikasi.',
      ),
      code(
        'text',
        `
        =SUM(TabelJual[Total])
        =SUM(TabelJual[Jumlah])
        =ROWS(TabelJual[Menu])
        `,
        { caption: 'Tabel bernama TabelJual berisi kolom Menu, Harga, Jumlah, dan Total' },
      ),
      table(
        ['Rumus', 'Hasil di LibreOffice Calc'],
        [
          ['`=SUM(TabelJual[Total])`', '188000'],
          ['`=SUM(TabelJual[Jumlah])`', '11'],
          ['`=ROWS(TabelJual[Menu])`', '4, baris judul tidak ikut terhitung'],
        ],
        'TabelJual adalah database range berjudul di `A1:D5`. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Bentuk `NamaTabel[NamaKolom]` dipakai di dokumentasi Excel dan Google Sheets, dan dalam percobaan juga berjalan di LibreOffice pada database range yang punya baris judul. Bentuk yang lebih rinci berbeda di tiap aplikasi, sehingga materi ini hanya memakai bentuk sederhana itu.',
      ),
      table(
        ['Aplikasi', 'Saat baris baru ditambahkan'],
        [
          [
            'Excel',
            'Halaman Microsoft tentang mengubah ukuran tabel menyebut tabel ikut membesar saat kamu mulai mengetik di sel tepat di bawah baris terakhirnya',
          ],
          [
            'Google Sheets',
            'Bantuan Google menyebut referensi tabel ikut menyesuaikan saat data ditambah atau dihapus dari tabel',
          ],
          [
            'LibreOffice Calc',
            'Dalam percobaan, baris yang diketik di bawah database range tidak ikut, dan `=SUM(TabelJual[Total])` tetap 188000. Baris yang disisipkan di dalam range, misalnya sebelum baris terakhir, ikut terhitung dan totalnya menjadi 208000',
          ],
        ],
        'Baris LibreOffice dibuktikan di versi 25.8.7 dan 24.2.7. Range bernama berperilaku sama dengan database range di kedua percobaan',
      ),
      p(
        'Jadi di LibreOffice, tambahkan transaksi baru dengan menyisipkan baris di dalam range, misalnya lewat menu sisip baris di atas baris terakhir, atau perbarui rentangnya lewat **Data**, lalu **Define Range**. Di Excel dan Google Sheets, mengetik tepat di bawah tabel sudah cukup menurut dokumentasinya.',
      ),
      table(
        ['Bentuk lanjutan', 'Excel', 'Google Sheets', 'LibreOffice Calc'],
        [
          [
            'Kolom pada baris yang sama dengan rumus',
            '`[@Harga]` atau `TabelJual[[#This Row],[Harga]]`',
            'Bantuan Google menyebut #This Row belum didukung',
            '`TabelJual[[#This Row];[Harga]]` berjalan. `[@Harga]` menghasilkan `#NAME?`',
          ],
          [
            'Pemisah di dalam rujukan',
            'Koma di dokumentasi',
            'Koma di dokumentasi',
            'Titik koma, mengikuti pemisah argumen. Bentuk dengan koma menghasilkan `Err:507`',
          ],
        ],
        'Kolom LibreOffice dari percobaan di versi 25.8.7 dan 24.2.7',
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus', 'Hasil yang benar'],
        [
          ['`=B2*(1-Diskon)+Kemasan` untuk Kopi susu 18000', '18200'],
          [
            '`=B3*(1-Diskon)+Kemasan` untuk Americano 15000',
            '15500, yaitu 13500 ditambah kemasan 2000',
          ],
          [
            '`=SUMPRODUCT(B2:B5;C2:C5)` pada tabel harga dan jumlah',
            '188000, sama dengan `=SUM(TotalPenjualan)`',
          ],
        ],
        'Diskon menunjuk sel berisi 10% dan Kemasan menunjuk sel berisi 2000. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      steps(
        {
          title: 'Ubah isi sel bernama',
          body: 'Ganti Diskon menjadi 20% di sheet Pengaturan. Semua rumus yang memakai nama Diskon ikut berubah tanpa disunting.',
        },
        {
          title: 'Tebak hasil baru',
          body: 'Untuk Kopi susu, 18000 dikurangi 20 persen adalah 14400, ditambah kemasan 2000 menjadi 16400. Percobaan di LibreOffice Calc 25.8.7 memberi angka yang sama.',
        },
        {
          title: 'Kembalikan nilainya',
          body: 'Setelah mencoba, kembalikan Diskon ke 10% supaya hasil lain di materi ini tetap cocok.',
        },
      ),
      p(
        'Latihan ini memperlihatkan keuntungan nama yang paling terasa di pekerjaan nyata. Aturan bisnis seperti diskon dan biaya kemasan hidup di satu sel, dan setiap rumus yang memakainya selalu ikut aturan terbaru. Tanpa nama, aturan yang sama sering tersalin sebagai angka di banyak rumus, dan satu rumus yang terlupa diubah membuat laporan tidak konsisten.',
      ),

      h2('Rangkuman'),
      ul(
        'Nama membuat rumus terbaca, misalnya `=B2*(1-Diskon)+Kemasan`.',
        'Nama selalu menunjuk alamat yang sama, sehingga rumus bisa diseret tanpa tanda dolar.',
        'Buat nama lewat Name Box, Name Manager di Excel, Data lalu Named ranges di Google Sheets, atau Define Names dengan `Ctrl+F3` di LibreOffice.',
        'Nama hanya berisi huruf, angka, dan garis bawah, diawali huruf, dan tidak boleh berbentuk alamat sel.',
        'Kolom tabel bisa dirujuk dengan `NamaTabel[NamaKolom]`. Tabel Excel membesar saat diketik di bawahnya, sedangkan di LibreOffice baris harus disisipkan di dalam range.',
        'Bentuk rujukan tabel yang lebih rinci berbeda antar aplikasi. Bentuk sederhana berlaku di ketiganya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina merapikan file Kopi Pagi dengan tiga langkah. Pertama, semua sel di sheet Pengaturan diberi nama, yaitu Diskon, Kemasan, dan TargetHarian. Kedua, semua rumus yang merujuk sheet Pengaturan ditulis ulang memakai nama itu. Ketiga, tabel penjualan diubah menjadi tabel bernama TabelJual.',
      ),
      p(
        'Hasilnya terasa saat akuntan memeriksa laporan. Rumus total penjualan bulanan berbunyi `=SUM(TabelJual[Total])`, dan rumus harga anggota berbunyi `=B2*(1-Diskon)+Kemasan`. Akuntannya tidak perlu bertanya apa pun. Minggu berikutnya muncul masalah baru. Dimas mengetik transaksi baru di baris tepat di bawah tabel, dan total di LibreOffice tidak berubah, persis seperti percobaan di bagian 4. Bu Rina lalu menulis aturan di sheet Pengaturan, yaitu transaksi baru ditambahkan dengan menyisipkan baris di atas baris terakhir tabel, sehingga range-nya ikut membesar.',
      ),
      p(
        'Satu hal yang Bu Rina tulis di sheet Pengaturan sebagai catatan adalah daftar nama beserta artinya. Nama yang bagus menjelaskan dirinya sendiri, tetapi daftar tertulis mencegah dua orang membuat dua nama berbeda untuk hal yang sama, misalnya Diskon dan PotonganAnggota.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =Diskn*2    ->  #NAME?
        `,
        { caption: 'Nama yang salah ketik, di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        'Nama yang tidak ada diperlakukan seperti nama fungsi yang salah ketik, sehingga hasilnya `#NAME?`. Tabel kode error LibreOffice menyebut `#NAME?` muncul saat sebuah pengenal tidak bisa dievaluasi. Periksa ejaan nama di Name Manager atau Define Names, atau pilih nama dari daftar saran saat mengetik rumus.',
      ),
      code(
        'text',
        `
        =SUM(TabelJual[[#Data],[Total]])    ->  Err:507
        =SUM(TabelJual[[#Data];[Total]])    ->  188000
        `,
        { caption: 'Bentuk rujukan tabel lanjutan di LibreOffice Calc' },
      ),
      p(
        'Di LibreOffice, pemisah di dalam rujukan tabel yang rinci mengikuti pemisah argumen, yaitu titik koma untuk pengaturan Indonesia. Bentuk dengan koma dari dokumentasi Excel menghasilkan `Err:507`, yang menurut tabel kode error LibreOffice termasuk kesalahan tanda kurung. Pakai bentuk sederhana `TabelJual[Total]` bila tidak perlu yang rinci.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#NAME?` pada rumus bernama',
            'Nama salah ketik atau belum dibuat',
            'Periksa daftar nama, pilih dari saran saat mengetik',
          ],
          [
            'Nama ditolak saat dibuat',
            'Nama berspasi, diawali angka, atau berbentuk alamat sel',
            'Pakai huruf, angka, dan garis bawah, diawali huruf',
          ],
          [
            'Baris baru tidak ikut terjumlah',
            'Baris diketik di bawah range, dan di LibreOffice range tidak membesar sendiri',
            'Sisipkan baris di dalam range, atau perbarui rentangnya',
          ],
          [
            '`Err:507` pada rujukan tabel di LibreOffice',
            'Pemisah koma di dalam rujukan rinci',
            'Pakai titik koma, atau bentuk sederhana',
          ],
          [
            '`#NAME?` pada `[@Kolom]` di LibreOffice',
            'Bentuk singkat Excel tidak dikenali',
            'Tulis `NamaTabel[[#This Row];[Kolom]]`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi nama berspasi seperti Diskon Anggota',
            'Lebih mudah dibaca',
            'Nama range tidak boleh berspasi. Pakai garis bawah, Diskon_Anggota',
          ],
          [
            'Memberi nama pendek seperti PPN11 atau KP1',
            'Singkat dan jelas',
            'Keduanya alamat sel yang sah, sehingga ditolak sebagai nama',
          ],
          [
            'Mengandalkan range bernama untuk data yang terus bertambah',
            'Namanya sudah menunjuk kolom yang benar',
            'Baris di bawah rentang tidak ikut. Di LibreOffice ini berlaku juga untuk database range',
          ],
          [
            'Menyalin rujukan tabel rinci dari dokumentasi Excel ke LibreOffice',
            'Dokumentasinya resmi',
            'LibreOffice butuh titik koma di dalam rujukan, dan tidak mengenal `[@Kolom]`',
          ],
          [
            'Membuat dua nama untuk hal yang sama',
            'Masing-masing orang membuat sendiri',
            'Satu diperbarui, satu tidak, dan rumus berbeda memakai angka berbeda',
          ],
        ],
      ),
      p(
        'Baris ketiga yang paling sering menyebabkan laporan kurang, karena tidak ada error sama sekali. Total tampak wajar, hanya kurang beberapa transaksi terakhir. Untuk data yang terus bertambah, pakai tabel di Excel atau Google Sheets, sisipkan baris di dalam range di LibreOffice, dan periksa total dengan status bar setelah memilih seluruh kolom.',
      ),
      callout(
        'tip',
        'Nama untuk angka, tabel untuk data',
        'Gunakan nama untuk sel pengaturan yang isinya satu angka, seperti Diskon atau TargetHarian. Gunakan tabel untuk data yang terus bertambah barisnya, seperti transaksi penjualan.',
      ),

      references(
        {
          label: 'Define and use names in formulas',
          href: 'https://support.microsoft.com/en-us/excel/get-started/define-and-use-names-in-formulas',
          source: 'Microsoft Support',
        },
        {
          label: 'Name a range of cells',
          href: 'https://support.google.com/docs/answer/63175',
          source: 'Google Docs Editors Help',
          note: 'Aturan nama range di Google Sheets',
        },
        {
          label: 'Naming Cells',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/value_with_name.html',
          source: 'LibreOffice Help',
          note: 'Aturan nama yang sah di LibreOffice',
        },
        {
          label: 'Define Names',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04070100.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Using structured references with Excel tables',
          href: 'https://support.microsoft.com/en-us/excel/using-structured-references-with-excel-tables',
          source: 'Microsoft Support',
        },
        {
          label: 'Use table references in Google Sheets',
          href: 'https://support.google.com/docs/answer/15637642',
          source: 'Google Docs Editors Help',
          note: 'Bentuk Table1[Column 1] dan catatan bahwa #This Row belum didukung',
        },
        {
          label: 'Define Database Range',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/12010000.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Resize a table by adding or removing rows and columns in Excel',
          href: 'https://support.microsoft.com/en-us/excel/resize-a-table-by-adding-or-removing-rows-and-columns-in-excel',
          source: 'Microsoft Support',
          note: 'Tabel ikut membesar saat diketik tepat di bawah baris terakhir',
        },
      ),
    ],
  ),
  written(
    'pembulatan-dan-angka',
    'Pembulatan dan Fungsi Angka',
    11,
    'ROUND, ROUNDUP, ROUNDDOWN, INT, TRUNC, pembulatan ke kelipatan seperti 500 rupiah, MOD untuk sisa bagi, dan kenapa 0,1 ditambah 0,2 tidak persis 0,3.',
    [
      p(
        'Kopi Pagi menaikkan harga 7 persen. Harga kopi susu yang 18000 menjadi 19260, angka yang merepotkan di kasir karena butuh uang kembalian pecahan kecil. Bu Rina ingin harga baru dibulatkan ke atas ke kelipatan 500 rupiah, sehingga menjadi 19500. Dimas mencoba `=ROUND(B2*107%;0)` dan mendapat 19260, karena `ROUND` dengan argumen 0 hanya membuang angka di belakang koma.',
      ),
      p(
        'Membulatkan terdengar sederhana, tetapi ada banyak arah pembulatan. Ke angka terdekat, selalu ke atas, selalu ke bawah, ke ribuan terdekat, atau ke kelipatan tertentu seperti 500. Setiap arah punya fungsinya sendiri. Sub-bab ini membahas fungsi pembulatan beserta perbedaannya pada angka negatif, fungsi angka lain yang sering dipakai, dan batas ketelitian angka di spreadsheet.',
      ),

      terms(
        {
          term: 'ROUND',
          meaning:
            'Membulatkan ke angka terdekat dengan jumlah digit tertentu, dengan sintaks `ROUND(angka;digit)`. `=ROUND(16234,567;1)` menghasilkan 16234,6. Digit negatif membulatkan ke kiri koma. Dokumentasi Microsoft menyebut bila argumen digit kurang dari 0, angka dibulatkan ke kiri tanda desimal, sehingga `=ROUND(16234,567;-3)` menghasilkan 16000.',
        },
        {
          term: 'ROUNDUP dan ROUNDDOWN',
          meaning:
            'Membulatkan selalu menjauhi nol atau selalu mendekati nol. Dokumentasi Microsoft menyebut ROUNDUP membulatkan menjauhi nol dan ROUNDDOWN membulatkan mendekati nol. `=ROUNDUP(16234,567;0)` menghasilkan 16235, `=ROUNDDOWN(16234,567;0)` menghasilkan 16234.',
        },
        {
          term: 'INT dan TRUNC',
          meaning:
            'Dua cara membuang pecahan. `TRUNC` memotong bagian desimal begitu saja, sedangkan `INT` mengambil bilangan bulat terdekat yang lebih kecil. Keduanya sama untuk angka positif tetapi berbeda untuk angka negatif. Microsoft memberi contoh `TRUNC(-4.3)` menghasilkan -4 dan `INT(-4.3)` menghasilkan -5.',
        },
        {
          term: 'MROUND, CEILING, FLOOR',
          meaning:
            'Membulatkan ke kelipatan tertentu. `MROUND` ke kelipatan terdekat, `CEILING` ke kelipatan di atasnya, dan `FLOOR` ke kelipatan di bawahnya. `=CEILING(19260;500)` menghasilkan 19500, harga yang enak untuk kasir. Excel juga punya versi baru bernama `CEILING.MATH` dan `FLOOR.MATH`.',
        },
        {
          term: 'MOD',
          meaning:
            'Sisa hasil bagi, dari kata modulo. `=MOD(250;24)` menghasilkan 10, artinya 250 dibagi 24 bersisa 10. Microsoft menuliskan rumusnya sebagai `MOD(n, d) = n - d*INT(n/d)`. Berguna untuk menghitung sisa barang setelah dikemas per lusin atau per karton.',
        },
        {
          term: 'floating point (angka pecahan biner)',
          meaning:
            'Cara komputer menyimpan angka pecahan dalam bentuk biner. Artikel Microsoft menjelaskan bahwa angka seperti 0,1 tidak bisa disimpan persis dalam biner, mirip 1/3 yang tidak bisa ditulis persis sebagai desimal. Akibatnya 0,1 ditambah 0,2 tersimpan sebagai 0,30000000000000004.',
        },
      ),

      h2('1. Arah pembulatan'),
      table(
        [
          'Nilai',
          '`ROUND` 0',
          '`ROUND` 1',
          '`ROUND` -2',
          '`ROUND` -3',
          '`ROUNDUP` 0',
          '`ROUNDDOWN` 0',
          '`INT`',
          '`TRUNC`',
        ],
        [
          ['16234,567', '16235', '16234,6', '16200', '16000', '16235', '16234', '16234', '16234'],
          ['2,5', '3', '2,5', '0', '0', '3', '2', '2', '2'],
          ['-2,5', '-3', '-2,5', '0', '0', '-3', '-2', '-3', '-2'],
          ['-7,8', '-8', '-7,8', '0', '0', '-8', '-7', '-8', '-7'],
        ],
        'Angka di judul kolom adalah argumen digit. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris pertama memperlihatkan arti argumen digit. Angka 0 berarti tanpa desimal, 1 berarti satu angka di belakang koma, -2 berarti dibulatkan ke ratusan, dan -3 berarti ke ribuan. Pembulatan ke ribuan berguna untuk laporan ringkas, misalnya omzet 4.653.200 ditampilkan 4.653.000.',
      ),
      p(
        'Dua baris negatif memperlihatkan perbedaan yang sering terlupakan. `ROUND` membulatkan -2,5 menjadi -3, yaitu menjauhi nol. `INT` membulatkan -2,5 menjadi -3 karena -3 lebih kecil dari -2,5, sedangkan `TRUNC` memotong desimalnya menjadi -2. Untuk data penjualan yang selalu positif, perbedaan ini tidak terasa. Untuk data selisih kas atau retur yang bisa negatif, pilih fungsinya dengan sengaja.',
      ),

      h2('2. Pembulatan ke kelipatan'),
      p(
        'Harga di kasir biasanya kelipatan 500 atau 1000. Tiga fungsi menangani ini dengan arah yang berbeda.',
      ),
      table(
        [
          'Nilai',
          '`MROUND` 500',
          '`CEILING` 500',
          '`FLOOR` 500',
          '`CEILING.MATH` 1000',
          '`FLOOR.MATH` 1000',
        ],
        [
          ['16200', '16000', '16500', '16000', '17000', '16000'],
          ['16250', '16500', '16500', '16000', '17000', '16000'],
          ['16251', '16500', '16500', '16000', '17000', '16000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris 16250 tepat di tengah antara 16000 dan 16500, dan `MROUND` memilih 16500. Dokumentasi Microsoft menyebut `MROUND` membulatkan ke atas, menjauhi nol, bila sisa pembagian dengan kelipatannya sama dengan atau lebih dari setengah kelipatan. `CEILING` selalu naik ke kelipatan berikutnya, sehingga 16200 menjadi 16500. `FLOOR` selalu turun.',
      ),
      p(
        'Untuk harga jual, `CEILING` biasanya pilihan yang tepat, karena kedai tidak mau rugi pecahan. Untuk perkiraan biaya yang ingin dibuat konservatif, `CEILING` juga cocok. Untuk diskon yang ingin dibulatkan supaya tidak terlalu murah hati, `FLOOR` lebih tepat. Pembulatan bisa diibaratkan memilih ukuran kemasan gula. Kalau kemasan hanya tersedia per 500 gram dan kamu butuh 1.620 gram, `CEILING` membeli dua kilogram supaya cukup, `FLOOR` membeli satu setengah kilogram dan kekurangan, dan `MROUND` memilih yang paling dekat. Analogi ini berhenti di angka negatif, karena tidak ada kemasan gula negatif, dan arah fungsi-fungsi ini pada angka negatif punya aturan tambahan di dokumentasi masing-masing.',
      ),

      h2('3. Fungsi angka lain yang sering dipakai'),
      table(
        ['Rumus', 'Hasil', 'Kegunaan di kedai'],
        [
          ['`=MOD(250;24)`', '10', '250 gelas kertas dikemas per 24, sisa 10 gelas lepas'],
          ['`=QUOTIENT(250;24)`', '10', 'Banyaknya kemasan penuh, yaitu bagian bulat hasil bagi'],
          ['`=INT(250/24)`', '10', 'Cara lain menghitung kemasan penuh'],
          ['`=ABS(-15000)`', '15000', 'Besar selisih kas tanpa melihat tandanya'],
          ['`=PRODUCT(2;3;4)`', '24', 'Mengalikan banyak angka sekaligus'],
          ['`=POWER(2;10)`', '1024', 'Pangkat, sama dengan `=2^10`'],
          ['`=SQRT(144)`', '12', 'Akar kuadrat'],
          ['`=MOD(-7;3)`', '2', 'Sisa bagi angka negatif mengikuti tanda pembaginya'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris terakhir sering mengejutkan. Menurut rumus Microsoft `MOD(n, d) = n - d*INT(n/d)`, -7 dibagi 3 adalah -2,33, `INT`-nya -3, sehingga sisanya -7 dikurangi 3 kali -3, yaitu 2. Untuk data stok yang selalu positif, kamu tidak perlu memikirkan ini.',
      ),

      h2('4. Ketelitian angka'),
      p(
        'Komputer menyimpan angka dalam bentuk biner. Artikel Microsoft tentang floating point menjelaskan bahwa Excel mengikuti standar IEEE 754 dan menyimpan angka dengan ketelitian 15 digit, dan menyebut ketelitian yang sama ditemukan di program spreadsheet lain. Percobaan berikut memperlihatkannya di LibreOffice.',
      ),
      table(
        ['Rumus', 'Tampil', 'Nilai yang tersimpan'],
        [
          ['`=0,1+0,2`', '0,3', '0,30000000000000004'],
          ['`=0,1+0,2=0,3`', 'BENAR', 'Perbandingan dianggap sama'],
          ['`=0,1+0,2-0,3`', '0', '0'],
          [
            '`=1,2E+200+1E+100`',
            '`1,2E+200`',
            'Angka kecil hilang karena di luar 15 digit, sama dengan contoh di artikel Microsoft',
          ],
          [
            '`=0,000123456789012345+1`',
            '1,000123456789010000 dengan format 18 desimal',
            'Hanya 15 digit bermakna yang ditampilkan, sama dengan contoh Microsoft 1.00012345678901',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris pertama yang penting dipahami. Nilai yang tersimpan sedikit lebih besar dari 0,3, tetapi tampil 0,3 dan dibandingkan sama dengan 0,3. LibreOffice menangani selisih sekecil ini saat membandingkan dan mengurangi, sehingga kamu jarang melihatnya. Artikel Microsoft menyebut hasil yang mendekati nol akibat angka pecahan biner sebagai sumber kebingungan yang umum, dan menyebut 0,1 yang tersimpan dalam biner punya selisih sekitar -2,8E-17. Jadi jangan heran bila suatu saat melihat angka sekecil itu di tempat yang seharusnya nol.',
      ),
      p(
        'Artikel itu menyarankan dua cara. Cara pertama, bulatkan hasil dengan `ROUND` pada titik yang masuk akal, misalnya ke rupiah penuh untuk uang. Cara kedua, opsi Precision as displayed di Excel, yang di LibreOffice bernama Precision as shown. Microsoft memperingatkan bahwa opsi ini membuat ketelitian di luar angka yang tampil hilang permanen saat file disimpan, dan tidak bisa dibatalkan. Untuk pemula, cara pertama jauh lebih aman.',
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus', 'Yang diminta', 'Hasil'],
        [
          ['`=ROUND(19260;-3)`', 'Ke ribuan terdekat', '19000'],
          ['`=MROUND(19260;500)`', 'Ke kelipatan 500 terdekat', '19500'],
          ['`=FLOOR(19260;500)`', 'Ke kelipatan 500 di bawahnya', '19000'],
          ['`=ROUNDUP(16050;-2)`', 'Ke ratusan, selalu ke atas', '16100'],
          ['`=ROUNDDOWN(23540;-3)`', 'Ke ribuan, selalu ke bawah', '23000'],
          ['`=CEILING(16050;1000)`', 'Ke kelipatan 1000 di atasnya', '17000'],
          [
            '`=QUOTIENT(100;24)` dan `=MOD(100;24)`',
            '100 gelas dikemas per 24',
            '4 kemasan penuh, sisa 4 gelas',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris kedua dan ketiga memakai angka yang sama dengan hasil berbeda. 19260 lebih dekat ke 19500 daripada ke 19000, sehingga `MROUND` memilih 19500, sedangkan `FLOOR` selalu turun ke kelipatan di bawahnya. Untuk harga jual, pemilik kedai biasanya ingin pembulatan ke atas seperti `CEILING`, supaya kenaikan biaya tidak menggerus untung. Untuk laporan, pembulatan terdekat seperti `ROUND` lebih jujur.',
      ),

      h2('Rangkuman'),
      ul(
        '`ROUND` membulatkan ke terdekat, `ROUNDUP` menjauhi nol, `ROUNDDOWN` mendekati nol. Digit negatif membulatkan ke puluhan, ratusan, atau ribuan.',
        '`INT` dan `TRUNC` sama untuk angka positif. Untuk angka negatif, `INT` turun ke bilangan yang lebih kecil, `TRUNC` memotong.',
        '`CEILING`, `FLOOR`, dan `MROUND` membulatkan ke kelipatan, misalnya 500 rupiah.',
        '`MOD` memberi sisa bagi, `QUOTIENT` memberi bagian bulatnya.',
        'Spreadsheet menyimpan angka dengan ketelitian sekitar 15 digit. 0,1 ditambah 0,2 tersimpan sedikit lebih dari 0,3.',
        'Bulatkan dengan `ROUND` pada titik yang masuk akal. Hindari opsi presisi sesuai tampilan karena menghapus data permanen.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke kenaikan harga 7 persen. Bu Rina menyusun tiga kolom untuk membandingkan, lalu memilih aturan yang dipakai.',
      ),
      table(
        ['Menu', 'Harga lama', '`=B2*107%`', '`=ROUND(B2*107%;-2)`', '`=CEILING(B2*107%;500)`'],
        [
          ['Kopi susu', '18000', '19260', '19300', '19500'],
          ['Americano', '15000', '16050', '16100', '16500'],
          ['Croissant', '22000', '23540', '23500', '24000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Kolom ketiga menghasilkan angka yang sulit untuk kasir. Kolom keempat membulatkan ke ratusan, lebih rapi, tetapi croissant justru turun ke 23500, di bawah kenaikan 7 persen yang ditetapkan. Kolom kelima selalu naik ke kelipatan 500, sehingga tidak ada menu yang kenaikannya kurang dari 7 persen. Bu Rina memilih kolom kelima.',
      ),
      p(
        'Ia juga memutuskan di mana pembulatan dilakukan. Harga dibulatkan sekali, di kolom harga jual. Total transaksi dihitung dari harga yang sudah bulat dan tidak dibulatkan lagi. Kalau setiap langkah dibulatkan sendiri-sendiri, total laporan bisa selisih beberapa rupiah dari jumlah uang di kasir, seperti masalah dua tambah dua sama dengan lima di sub-bab 1.4.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =SQRT(-1)    ->  Err:502
        =10^400      ->  #NUM!
        =MOD(5;0)    ->  #DIV/0!
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        'Akar kuadrat dari angka negatif tidak terdefinisi untuk bilangan biasa. LibreOffice menampilkan `Err:502`, dan tabel kode error-nya menyebut kode ini untuk argumen yang tidak sah, dengan contoh angka negatif pada `SQRT`. Excel dan Google Sheets menampilkan `#NUM!` untuk kasus yang sama, menurut dokumentasi `SQRT` masing-masing. Ini contoh bahwa kode error bisa berbeda antar aplikasi walau penyebabnya sama.',
      ),
      p(
        '`#NUM!` pada `=10^400` muncul karena hasilnya melebihi angka terbesar yang bisa disimpan. Artikel Microsoft menyebut Excel bisa menyimpan angka sampai sekitar 1,8 kali 10 pangkat 308. `#DIV/0!` pada `MOD` muncul karena pembagi nol, sama dengan operator bagi.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Err:502` di LibreOffice, `#NUM!` di Excel dan Google Sheets',
            'Argumen tidak sah, misalnya akar dari angka negatif',
            'Periksa angka masukannya, atau pakai `ABS` bila tandanya tidak penting',
          ],
          [
            '`#NUM!` pada hitungan besar',
            'Hasil melebihi batas angka',
            'Periksa apakah rumusnya memang benar, karena hasil sebesar itu jarang masuk akal',
          ],
          [
            'Total selisih beberapa rupiah',
            'Pembulatan dilakukan di banyak langkah',
            'Bulatkan sekali di titik yang ditentukan',
          ],
          [
            'Angka sangat kecil seperti -2,8E-17 di tempat yang seharusnya nol',
            'Sisa ketelitian angka pecahan biner',
            'Bulatkan dengan `ROUND`',
          ],
          [
            'Harga hasil pembulatan turun di bawah target',
            'Memakai `ROUND` padahal aturannya harus naik',
            'Pakai `CEILING` atau `ROUNDUP`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membulatkan dengan format angka, bukan dengan fungsi',
            'Tampilannya sudah bulat',
            'Nilai yang dihitung tetap berdesimal, sehingga total bisa tidak cocok',
          ],
          [
            'Memakai `ROUND` untuk harga yang harus naik ke kelipatan 500',
            'Namanya membulatkan',
            '`ROUND` dengan digit 0 hanya membuang desimal. Kelipatan butuh `CEILING` atau `MROUND`',
          ],
          [
            'Memakai `INT` untuk memotong angka negatif',
            'Untuk angka positif hasilnya sama dengan `TRUNC`',
            '`INT(-2,5)` menghasilkan -3, bukan -2',
          ],
          [
            'Membulatkan di setiap langkah perhitungan',
            'Setiap angka terlihat rapi',
            'Selisih kecil menumpuk dan total tidak cocok dengan kasir',
          ],
          [
            'Mengaktifkan presisi sesuai tampilan untuk merapikan angka',
            'Semua angka langsung bulat',
            'Microsoft memperingatkan ketelitian yang hilang tidak bisa dikembalikan',
          ],
        ],
      ),
      p(
        'Baris pertama berasal dari sub-bab 1.4 dan tetap yang paling sering terjadi. Format hanya mengubah tampilan. Kalau aturannya memang membulatkan, misalnya harga harus kelipatan 500, bulatkan nilainya dengan fungsi, supaya angka yang dibaca dan angka yang dihitung selalu sama.',
      ),
      callout(
        'tip',
        'Tentukan aturan pembulatan sekali',
        'Tulis aturan pembulatan di sheet Pengaturan, misalnya harga dibulatkan naik ke kelipatan 500 dan total tidak dibulatkan. Rumus mengikuti aturan itu, dan siapa pun yang membaca file tahu dari mana angka bulatnya berasal.',
      ),

      references(
        {
          label: 'ROUND function',
          href: 'https://support.microsoft.com/en-us/excel/functions/round-function',
          source: 'Microsoft Support',
          note: 'Argumen digit negatif membulatkan ke kiri tanda desimal',
        },
        {
          label: 'TRUNC function',
          href: 'https://support.microsoft.com/en-us/excel/functions/trunc-function',
          source: 'Microsoft Support',
          note: 'Perbedaan TRUNC dan INT pada angka negatif',
        },
        {
          label: 'MROUND function',
          href: 'https://support.microsoft.com/en-us/excel/functions/mround-function',
          source: 'Microsoft Support',
        },
        {
          label: 'MOD function',
          href: 'https://support.microsoft.com/en-us/excel/functions/mod-function',
          source: 'Microsoft Support',
        },
        {
          label: 'ROUND',
          href: 'https://support.google.com/docs/answer/3093440',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Mathematical Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060106.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Floating-point arithmetic may give inaccurate result in Excel',
          href: 'https://learn.microsoft.com/en-us/troubleshoot/microsoft-365-apps/excel/floating-point-arithmetic-inaccurate-result',
          source: 'Microsoft Learn',
          note: 'Ketelitian 15 digit dan peringatan opsi Precision as displayed',
        },
      ),
    ],
  ),
  written(
    'membaca-nilai-error',
    'Membaca Nilai Error dan Menelusuri Rumus',
    11,
    'Arti setiap nilai error di ketiga aplikasi, kode Err khas LibreOffice, referensi sirkular, dan alat untuk menelusuri rumus sampai ke sumber masalahnya.',
    [
      p(
        'Laporan bulanan Kopi Pagi tiba-tiba penuh tanda pagar dan tulisan aneh. Sel total menampilkan `#REF!`, rata-rata menampilkan `#DIV/0!`, dan satu sel di sheet Ringkas menampilkan `Err:522`. Dimas panik dan hendak menghapus semua rumus lalu menulis ulang dari awal.',
      ),
      p(
        'Nilai error bukan tanda file rusak. Ia adalah pesan dari spreadsheet yang memberi tahu jenis masalahnya, dan setiap jenis punya penyebab yang khas. Sekali kamu bisa membacanya, memperbaiki error biasanya hanya butuh beberapa detik. Sub-bab ini membahas arti setiap nilai error, cara menelusuri rumus sampai ke sel penyebabnya, dan referensi sirkular, yaitu rumus yang tanpa sengaja bergantung pada dirinya sendiri.',
      ),

      terms(
        {
          term: 'error value (nilai error)',
          meaning:
            'Hasil rumus yang diawali tanda pagar, seperti `#DIV/0!` atau `#N/A`, yang menandakan rumus tidak bisa menghitung. Halaman Microsoft tentang rumus yang rusak menyebut Excel memakai berbagai nilai error seperti ini untuk menunjukkan ada yang tidak berjalan di rumus.',
        },
        {
          term: 'Err:5xx',
          meaning:
            'Kode error khas LibreOffice untuk masalah yang tidak punya nilai error standar, misalnya `Err:502` untuk argumen tidak sah dan `Err:522` untuk referensi sirkular. Bantuan LibreOffice punya tabel lengkap kode-kode ini, dan pesannya tampil di status bar saat sel error dipilih.',
        },
        {
          term: 'error propagation (error yang menular)',
          meaning:
            'Sifat nilai error yang ikut terbawa ke setiap rumus yang memakainya. Kalau A5 berisi `#DIV/0!`, rumus `=A5*2` juga menghasilkan `#DIV/0!`. Karena itu satu error di sheet data bisa membuat seluruh laporan penuh error, padahal penyebabnya hanya satu sel.',
        },
        {
          term: 'precedent dan dependent',
          meaning:
            'Precedent adalah sel yang dipakai sebuah rumus, dependent adalah rumus yang memakai sebuah sel. Microsoft memberi contoh, bila D10 berisi `=B5`, maka B5 adalah precedent dari D10, dan D10 adalah dependent dari B5. Menelusuri precedent berarti mencari dari mana sebuah angka berasal.',
        },
        {
          term: 'circular reference (referensi sirkular)',
          meaning:
            'Rumus yang bergantung pada dirinya sendiri, langsung atau lewat sel lain. Microsoft memberi contoh `=D1+D2+D3` di sel D3, dan `=SUM(A3:F3)` di sel F3 yang ikut menjumlahkan dirinya. LibreOffice menampilkan `Err:522`.',
        },
        {
          term: 'ERROR.TYPE',
          meaning:
            'Fungsi yang mengubah nilai error menjadi nomor, misalnya 2 untuk `#DIV/0!` dan 7 untuk `#N/A`. Excel, Google Sheets, dan LibreOffice memakai nomor yang sama untuk tujuh nilai error standar, sehingga fungsi ini berguna untuk memastikan jenis error di aplikasi mana pun.',
        },
      ),

      h2('1. Tujuh nilai error standar'),
      p(
        'Semua nilai error di tabel ini dibuat sungguhan di LibreOffice. Kolom nomor adalah hasil `ERROR.TYPE`, dan nomornya sama dengan yang tercantum di dokumentasi Excel dan Google Sheets.',
      ),
      table(
        ['Nilai error', 'Nomor', 'Contoh yang memicunya', 'Artinya'],
        [
          [
            '`#NULL!`',
            '1',
            '`=SUM(A2:A3 C2:C3)`',
            'Spasi di antara dua range yang tidak beririsan',
          ],
          [
            '`#DIV/0!`',
            '2',
            '`=B2/C2` dengan C2 bernilai 0',
            'Pembagian dengan nol atau sel kosong',
          ],
          [
            '`#VALUE!`',
            '3',
            '`=B3*2` dengan B3 berisi teks',
            'Jenis data salah, misalnya teks dihitung',
          ],
          [
            '`#REF!`',
            '4',
            '`=INDEX(B2:B3;5)`',
            'Referensi tidak sah, misalnya baris kelima dari range dua baris, atau sel yang dihapus',
          ],
          ['`#NAME?`', '5', '`=SUMM(B2:B3)`', 'Nama fungsi atau nama range tidak dikenal'],
          ['`#NUM!`', '6', '`=10^400`', 'Angka tidak sah atau terlalu besar'],
          ['`#N/A`', '7', '`=VLOOKUP("Latte";A2:B3;2;0)`', 'Nilai yang dicari tidak ditemukan'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. Nomor ERROR.TYPE sama dengan dokumentasi Excel dan Google Sheets',
      ),
      p(
        'Dua yang paling sering kamu temui adalah `#DIV/0!` dan `#N/A`. Halaman Microsoft menyebut `#DIV/0!` muncul saat angka dibagi nol, termasuk saat rumus merujuk sel yang berisi 0 atau kosong. `#N/A` umumnya berarti rumus tidak menemukan yang dicarinya, dan penyebab paling umumnya adalah fungsi lookup seperti `VLOOKUP` yang tidak menemukan nilai yang dicari. Keduanya sering bukan kesalahan rumus, melainkan data yang belum lengkap.',
      ),
      p(
        '`#NAME?` berbeda. Halaman Microsoft untuk error ini menyebutnya tanda ada yang harus diperbaiki di penulisan rumus, dan menegaskan agar tidak memakai fungsi penangan error seperti `IFERROR` untuk menyembunyikannya. Bab 3 membahas kapan menyembunyikan error itu sah dan kapan berbahaya.',
      ),

      h2('2. Kode Err khas LibreOffice'),
      p(
        'Untuk masalah yang tidak punya nilai error standar, LibreOffice menampilkan kode bernomor. `ERROR.TYPE` tidak punya nomor untuk kode-kode ini dan menghasilkan `#N/A` saat diberi kode Err.',
      ),
      table(
        [
          'Kode',
          'Contoh yang memicunya',
          'Arti menurut tabel kode error LibreOffice',
          'Yang tampil di Excel dan Google Sheets',
        ],
        [
          [
            '`Err:502`',
            '`=SQRT(-1)`',
            'Argumen tidak sah',
            '`#NUM!` menurut dokumentasi `SQRT` keduanya',
          ],
          [
            '`Err:508`',
            '`=2*(3+4))`',
            'Kesalahan tanda kurung',
            'Tidak diuji. Microsoft menyebut rumus dengan kurung tidak berpasangan tidak akan berjalan',
          ],
          ['`Err:509`', '`=2(3+4)`', 'Operator hilang', 'Tidak diuji'],
          [
            '`Err:511`',
            '`=AND()`',
            'Fungsi butuh lebih banyak argumen',
            'Tidak diuji. Microsoft menyebut argumen wajib harus diisi',
          ],
          [
            '`Err:522`',
            '`=A1+B1` di sel B1',
            'Referensi sirkular',
            'Status bar Excel menampilkan Circular References, menurut halaman Microsoft',
          ],
        ],
        'Kolom pertama dan kedua dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Sel bertulisan tidak diuji berarti perilaku persis Excel dan Google Sheets untuk kesalahan itu tidak bisa diperiksa di komputer tempat materi ditulis, dan dokumentasi yang dirujuk tidak menyebut nilai error yang tampil. Yang pasti dari dokumentasi Microsoft adalah setiap kurung buka harus punya kurung tutup, dan setiap argumen wajib harus diisi.',
      ),
      p(
        'Tabel kode error LibreOffice juga menyebut `###` bukan error, melainkan tanda kolom kurang lebar, seperti di sub-bab 1.1. Dan saat sel berisi error dipilih, pesan error-nya tampil di status bar.',
      ),

      h2('3. Error yang menular dan cara menemukan sumbernya'),
      p(
        'Satu error bisa menyebar ke banyak sel. Rumus `=A5*2`, dengan A5 berisi `#DIV/0!`, juga menghasilkan `#DIV/0!`. Kalau sel itu dipakai rumus lain lagi, error-nya terus terbawa. Karena itu jangan memperbaiki error di sel laporan lebih dulu. Telusuri mundur sampai ke sel pertama yang error, perbaiki di sana, dan semua sel di belakangnya ikut sembuh.',
      ),
      table(
        ['Alat', 'Excel', 'Google Sheets', 'LibreOffice Calc'],
        [
          [
            'Menampilkan semua rumus alih-alih hasilnya',
            '`Ctrl+` diikuti tanda backtick',
            '`Ctrl+~`',
            '`Ctrl+` diikuti tanda backtick',
          ],
          [
            'Panah ke sel yang dipakai rumus',
            'Tab **Formulas**, grup Formula Auditing, **Trace Precedents**',
            'Sel yang dirujuk disorot saat rumus diklik',
            '**Tools**, lalu **Detective**, lalu **Trace Precedents**, atau `Shift+F9`',
          ],
          [
            'Panah ke rumus yang memakai sel',
            '**Trace Dependents** di grup yang sama',
            'Tidak dibahas di bantuan yang dirujuk',
            '**Trace Dependents**, atau `Shift+F5`',
          ],
          [
            'Panah ke penyebab error',
            'Trace Precedents menggambar panah merah ke sel yang menyebabkan error',
            'Tidak dibahas di bantuan yang dirujuk',
            '**Trace Error** di menu Detective',
          ],
          [
            'Daftar referensi sirkular',
            '**Formulas**, lalu **Error Checking**, lalu **Circular References**',
            'Tidak dibahas di bantuan yang dirujuk',
            'Sel menampilkan `Err:522`',
          ],
        ],
        'Sumbernya halaman Display the relationships between formulas and cells, Remove or allow a circular reference, shortcut ketiga aplikasi, dan bantuan Detective LibreOffice',
      ),
      p(
        'Halaman Microsoft tentang menelusuri rumus menyebut panah biru menunjuk sel tanpa error dan panah merah menunjuk sel yang menyebabkan error. Bantuan LibreOffice menyebut Trace Error menggambar panah ke semua sel precedent yang menyebabkan nilai error di sel terpilih. Kedua alat ini menjawab pertanyaan yang sama, yaitu angka ini berasal dari mana.',
      ),

      h2('4. Referensi sirkular'),
      p(
        'Referensi sirkular terjadi saat rumus bergantung pada dirinya sendiri. Microsoft memberi beberapa pola yang umum, dan dua di antaranya diuji di LibreOffice.',
      ),
      table(
        ['Pola', 'Contoh', 'Hasil di LibreOffice'],
        [
          ['Merujuk dirinya sendiri', 'Di B1, `=A1+B1`', '`Err:522`'],
          ['Lingkaran lewat dua sel', 'Di B2 `=B3+1`, di B3 `=B2*2`', '`Err:522` di keduanya'],
          ['Range yang memuat sel rumusnya', 'Di F3, `=SUM(A3:F3)`', 'Pola dari halaman Microsoft'],
        ],
        'Dua baris pertama dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Pola ketiga paling sering terjadi tanpa sengaja. Kamu menaruh total di ujung baris, lalu menulis range yang terlalu lebar sehingga sel total ikut terjumlah. Tabel kode error LibreOffice menyebut `Err:522` muncul bila opsi iterasi tidak diaktifkan di pengaturan Calculate. Ada kasus lanjut yang sengaja memakai perhitungan berulang, tetapi untuk pekerjaan sehari-hari, referensi sirkular hampir selalu kesalahan yang harus diperbaiki.',
      ),

      h2('Rangkuman'),
      ul(
        'Nilai error adalah pesan, bukan kerusakan. Setiap jenis punya penyebab khas.',
        'Tujuh nilai error standar adalah `#NULL!`, `#DIV/0!`, `#VALUE!`, `#REF!`, `#NAME?`, `#NUM!`, dan `#N/A`, dengan nomor `ERROR.TYPE` yang sama di ketiga aplikasi.',
        'LibreOffice punya kode tambahan seperti `Err:502`, `Err:508`, `Err:509`, `Err:511`, dan `Err:522`.',
        'Error menular ke setiap rumus yang memakainya. Perbaiki di sel pertama yang error.',
        'Trace Precedents dan Trace Dependents menunjukkan asal dan pemakai sebuah angka.',
        'Referensi sirkular membuat rumus bergantung pada dirinya sendiri. Periksa range yang terlalu lebar.',
        '`#NAME?` harus diperbaiki, bukan disembunyikan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina membantu Dimas membereskan laporan yang penuh error. Ia tidak memulai dari sheet Ringkas, melainkan menelusuri mundur dengan Trace Precedents di LibreOffice.',
      ),
      ul(
        '`#REF!` di sel total berasal dari kolom Diskon yang terhapus. Rumusnya berbunyi `=A2*(1-#REF!2)`, persis seperti percobaan menghapus kolom di bawah. Bu Rina menekan `Ctrl+Z` untuk mengembalikan kolomnya.',
        '`#DIV/0!` di rata-rata berasal dari cabang Depok yang belum mengirim data, sehingga jumlah hari tercatatnya nol. Ini bukan kesalahan rumus, melainkan data yang belum ada. Bab 3 membahas cara menampilkannya dengan sopan.',
        '`Err:522` di sheet Ringkas berasal dari rumus `=SUM(B2:B10)` yang ditaruh di B10 sendiri. Bu Rina mengganti range-nya menjadi `B2:B9`.',
      ),
      table(
        ['Baris', 'A Harga', 'B Harga akhir setelah kolom Diskon dihapus'],
        [['2', '18000', '`=A2*(1-#REF!2)` tampil `#REF!`']],
        'Percobaan menghapus kolom yang dirujuk, di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Tiga error, tiga penyebab, dan tidak satu pun perlu menulis ulang laporan. Bu Rina menekankan kebiasaan yang membuat ini cepat. Baca dulu jenis error-nya, lalu telusuri mundur, lalu perbaiki di sumbernya. Error di sel laporan hampir selalu hanya gema dari satu masalah di tempat lain.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =A5*2   ->  #DIV/0!
        `,
        { caption: 'A5 berisi `=B2/C2` yang bernilai `#DIV/0!`, di LibreOffice Calc' },
      ),
      p(
        'Rumus ini sendiri tidak salah. Ia hanya mewarisi error dari A5. Kalau kamu melihat error yang sama di banyak sel, kemungkinan besar penyebabnya satu. Pilih salah satu sel dan telusuri precedent-nya sampai ketemu sel yang rumusnya benar-benar bermasalah.',
      ),
      code(
        'text',
        `
        =ERROR.TYPE(A9)  ->  #N/A
        `,
        { caption: 'A9 berisi `=SQRT(-1)` yang bernilai `Err:502`, di LibreOffice Calc' },
      ),
      p(
        '`ERROR.TYPE` hanya mengenal tujuh nilai error standar. Untuk kode khas LibreOffice, hasilnya `#N/A`. Kalau kamu memakai `ERROR.TYPE` untuk memeriksa jenis error, ingat bahwa `#N/A` di sini berarti error jenis lain, bukan nilai yang tidak ditemukan.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Error yang sama di banyak sel',
            'Satu sel sumber error, lalu menular',
            'Telusuri precedent sampai ke sumbernya',
          ],
          [
            '`#REF!` di dalam rumus',
            'Sel, kolom, atau sheet yang dirujuk dihapus',
            'Undo, atau tulis ulang referensinya',
          ],
          [
            '`#DIV/0!` pada rata-rata',
            'Belum ada data yang dihitung',
            'Lengkapi data, atau tangani dengan `IF` di Bab 3',
          ],
          [
            '`#N/A` pada lookup',
            'Nilai yang dicari tidak ada di tabel',
            'Periksa ejaan dan spasi, dibahas di Spreadsheet Mahir',
          ],
          ['`Err:522`', 'Referensi sirkular', 'Keluarkan sel rumus dari range-nya sendiri'],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghapus dan menulis ulang semua rumus saat melihat banyak error',
            'Mulai dari awal terasa paling bersih',
            'Biasanya hanya ada satu sumber error. Menulis ulang membuang waktu dan bisa memunculkan kesalahan baru',
          ],
          [
            'Memperbaiki error di sel laporan lebih dulu',
            'Di situlah error terlihat',
            'Sel laporan hanya mewarisi error. Perbaiki di sumbernya',
          ],
          [
            'Menyembunyikan semua error dengan `IFERROR`',
            'Laporan jadi bersih',
            'Microsoft menegaskan `#NAME?` jangan disembunyikan, karena itu tanda penulisan rumus yang salah',
          ],
          [
            'Menaruh total di dalam range yang dijumlahkannya',
            'Total memang bagian dari kolom itu',
            'Rumus menjumlah dirinya sendiri dan menjadi referensi sirkular',
          ],
          [
            'Menganggap kode Err di LibreOffice sama dengan error di Excel',
            'Keduanya tanda kesalahan',
            'Kode Err tidak punya nomor `ERROR.TYPE` dan aplikasi lain bisa menampilkan error lain untuk penyebab yang sama',
          ],
        ],
      ),
      p(
        'Baris ketiga adalah jebakan yang paling sering menyesatkan laporan. Error yang disembunyikan tidak hilang. Ia hanya berhenti memberi tahu kamu. Sembunyikan error hanya bila kamu tahu persis penyebabnya dan yakin itu keadaan yang wajar, misalnya data yang memang belum masuk.',
      ),
      callout(
        'tip',
        'Baca, telusuri, perbaiki di sumber',
        'Setiap kali melihat error, baca jenisnya, telusuri mundur dengan Trace Precedents atau dengan mengklik sel-sel yang dirujuk, lalu perbaiki di sel pertama yang bermasalah. Urutan ini hampir selalu lebih cepat daripada menebak.',
      ),

      references(
        {
          label: 'How to avoid broken formulas in Excel',
          href: 'https://support.microsoft.com/en-us/excel/how-to-avoid-broken-formulas-in-excel',
          source: 'Microsoft Support',
        },
        {
          label: 'How to correct a #N/A error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-n-a-error',
          source: 'Microsoft Support',
        },
        {
          label: 'How to correct a #NAME? error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-name-error',
          source: 'Microsoft Support',
          note: 'Jangan sembunyikan error ini dengan IFERROR',
        },
        {
          label: 'How to correct a #NUM! error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-num-error',
          source: 'Microsoft Support',
        },
        {
          label: 'ERROR.TYPE',
          href: 'https://support.google.com/docs/answer/3238305',
          source: 'Google Docs Editors Help',
          note: 'Nomor tujuh nilai error standar',
        },
        {
          label: 'Display the relationships between formulas and cells',
          href: 'https://support.microsoft.com/en-us/excel/display-the-relationships-between-formulas-and-cells',
          source: 'Microsoft Support',
        },
        {
          label: 'Remove or allow a circular reference in Excel',
          href: 'https://support.microsoft.com/en-us/excel/remove-or-allow-a-circular-reference-in-excel',
          source: 'Microsoft Support',
        },
        {
          label: 'Detective',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/06030000.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Error Codes in LibreOffice Calc',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/05/02140000.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
];
