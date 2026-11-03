import { callout, code, h2, p, references, steps, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Spreadsheet Mahir — Chapter 1, six lessons.
 *
 * Looking values up in another table: VLOOKUP with exact and approximate match, HLOOKUP, INDEX
 * with MATCH, XLOOKUP and XMATCH, lookups on more than one condition, and how to choose between
 * them and trace a lookup that finds nothing. The data is the Kopi Pagi menu (sheet Produk) and a
 * sales sheet whose last three rows are deliberately broken.
 *
 * Every result was computed in LibreOffice Calc 25.8.7 and 24.2.7 with the id-ID locale and the
 * Excel A1 reference syntax (plans/kategori-spreadsheet/kasus/buat-m1.py and buat-m1b.py). The
 * runs are identical except XLOOKUP and XMATCH, which 24.2.7 does not have and answers with
 * #NAME?. Lesson 1.4 states that difference on purpose.
 */

const tabelProduk = table(
  ['Baris', 'A Kode', 'B Menu', 'C Kategori', 'D Harga', 'E Stok'],
  [
    ['2', 'KP-01', 'Kopi susu', 'Kopi', '18000', '40'],
    ['3', 'KP-02', 'Americano', 'Kopi', '15000', '25'],
    ['4', 'KP-03', 'Latte', 'Kopi', '22000', '30'],
    ['5', 'TH-01', 'Teh tarik', 'Teh', '12000', '50'],
    ['6', 'TH-02', 'Teh lemon', 'Teh', '13000', '0'],
    ['7', 'MK-01', 'Roti bakar', 'Makanan', '16000', '20'],
    ['8', 'MK-02', 'Croissant', 'Makanan', '20000', '12'],
  ],
  'Sheet Produk, tabel induk menu Kopi Pagi. Baris 1 berisi judul kolom. Dipakai di seluruh Bab 1',
);

const tabelPenjualan = table(
  ['Baris', 'A Tanggal', 'B Cabang', 'C Kode', 'D Jumlah'],
  [
    ['2', '01/08/2026', 'Bandung', 'KP-01', '3'],
    ['3', '01/08/2026', 'Bogor', 'TH-01', '2'],
    ['4', '02/08/2026', 'Depok', 'MK-02', '1'],
    ['5', '02/08/2026', 'Bandung', 'KP-03', '2'],
    ['6', '03/08/2026', 'Bogor', 'KP-09', '1'],
    ['7', '03/08/2026', 'Depok', 'kp-02', '2'],
    ['8', '04/08/2026', 'Bandung', '`KP-01 ` dengan spasi di belakang', '1'],
  ],
  'Sheet Penjualan. Baris 6 sampai 8 sengaja bermasalah, yaitu kode yang tidak ada, huruf kecil, dan spasi di belakang',
);

const tabelDiskon = table(
  ['Baris', 'A Minimal', 'B Diskon', 'C Kelas'],
  [
    ['2', '0', '0%', 'Tanpa diskon'],
    ['3', '50000', '5%', 'Perunggu'],
    ['4', '100000', '10%', 'Perak'],
    ['5', '200000', '15%', 'Emas'],
  ],
  'Sheet Diskon. Kolom A adalah batas bawah belanja untuk setiap kelas, diurutkan dari kecil ke besar',
);

export const lessons: LessonDraft[] = [
  written(
    'vlookup-exact-match',
    'VLOOKUP untuk Data yang Persis Sama',
    12,
    'Mengambil harga, nama menu, atau stok dari tabel lain berdasarkan kode, memahami keempat argumen VLOOKUP, dan kenapa argumen terakhir harus selalu ditulis.',
    [
      p(
        'Bu Rina punya sheet Produk berisi kode, nama menu, kategori, harga, dan stok. Kasir mencatat penjualan di sheet lain hanya dengan kode menu, karena lebih cepat diketik. Untuk menghitung omzet, setiap baris penjualan butuh harganya. Mencari dengan mata satu per satu masih mungkin untuk sepuluh baris, tetapi tidak untuk ratusan baris setiap hari, dan harga yang salah salin tidak akan ketahuan.',
      ),
      p(
        'Pekerjaan ini disebut lookup, yaitu mencari sebuah baris berdasarkan satu nilai kunci, lalu mengambil nilai lain dari baris yang sama. Bayangkan daftar harga di dinding kedai. Kamu mencari nama menu di kolom paling kiri, lalu menggeser jari ke kanan sampai kolom harga. `VLOOKUP` melakukan persis itu. Analogi ini punya dua batas yang penting. `VLOOKUP` hanya bisa menggeser jari ke kanan, tidak ke kiri, dan ia tidak membaca judul kolom, sehingga kamu harus memberi tahu kolom ke berapa yang diambil.',
      ),
      tabelProduk,
      tabelPenjualan,

      terms(
        {
          term: 'lookup',
          meaning:
            'Mencari baris berdasarkan nilai kunci, lalu mengambil nilai lain dari baris itu. Kunci yang baik bersifat unik, seperti kode menu atau nomor pegawai. Nama orang adalah kunci yang buruk, karena dua pelanggan bisa bernama sama.',
        },
        {
          term: 'VLOOKUP',
          meaning:
            'Vertical lookup, mencari dari atas ke bawah di kolom pertama sebuah tabel. Sintaksnya `VLOOKUP(yang_dicari;tabel;nomor_kolom;FALSE())`. Dokumentasi Microsoft menegaskan bahwa nilai yang dicari harus berada di kolom pertama range tabel.',
        },
        {
          term: 'lookup value (nilai yang dicari)',
          meaning:
            'Argumen pertama, nilai kunci yang dicari, misalnya `"KP-03"` atau sel `Penjualan!C2`. Teks ditulis di dalam tanda kutip, sedangkan referensi sel tidak.',
        },
        {
          term: 'table array (tabel)',
          meaning:
            'Argumen kedua, range tempat mencari dan mengambil, misalnya `Produk!$A$2:$E$8`. Kolom pertamanya harus berisi kunci, dan range-nya harus mencakup kolom yang akan diambil. Dokumentasi Microsoft menyarankan referensi absolut supaya range ini tidak bergeser saat rumus disalin ke bawah.',
        },
        {
          term: 'col_index_num (nomor kolom)',
          meaning:
            'Argumen ketiga, kolom ke berapa yang diambil, dihitung dari kolom pertama tabel sebagai 1. Untuk tabel `A2:E8`, kolom A bernomor 1 dan kolom D bernomor 4, bukan huruf kolomnya.',
        },
        {
          term: 'exact match dan approximate match',
          meaning:
            'Argumen keempat. Exact match, ditulis `FALSE()` atau `0`, mencari nilai yang persis sama. Approximate match, ditulis `TRUE()` atau `1`, mencari nilai terdekat dan dibahas di sub-bab 1.2. Dokumentasi Microsoft dan Google menyebut approximate match adalah bawaan bila argumen ini tidak diisi.',
        },
      ),

      h2('1. Membaca rumus VLOOKUP'),
      p('Rumus berikut mengambil harga Latte dari sheet Produk. Baca argumennya satu per satu.'),
      code('text', `=VLOOKUP("KP-03";Produk!$A$2:$E$8;4;FALSE())`, {
        caption: 'Hasilnya 22000. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      }),
      steps(
        {
          title: 'Cari KP-03',
          body: 'Argumen pertama adalah kunci yang dicari, yaitu teks `"KP-03"`.',
        },
        {
          title: 'Di kolom pertama tabel Produk',
          body: 'Argumen kedua adalah `Produk!$A$2:$E$8`. `VLOOKUP` hanya mencari di kolom pertamanya, yaitu kolom A, dan menemukan KP-03 di baris keempat tabel, baris 4 sheet.',
        },
        {
          title: 'Ambil kolom keempat',
          body: 'Argumen ketiga adalah 4. Dihitung dari kolom A sebagai 1, kolom keempat adalah kolom D, yaitu Harga.',
        },
        {
          title: 'Harus persis sama',
          body: 'Argumen keempat `FALSE()` berarti exact match. Kalau KP-03 tidak ada, hasilnya `#N/A`, bukan baris lain yang mirip.',
        },
      ),
      table(
        ['Rumus', 'Hasil', 'Yang diambil'],
        [
          ['`=VLOOKUP("KP-03";Produk!$A$2:$E$8;2;FALSE())`', 'Latte', 'Kolom 2, Menu'],
          ['`=VLOOKUP("KP-03";Produk!$A$2:$E$8;5;FALSE())`', '30', 'Kolom 5, Stok'],
          ['`=VLOOKUP("TH-02";Produk!$A$2:$E$8;5;FALSE())`', '0', 'Stok Teh lemon memang 0'],
          [
            '`=VLOOKUP(Penjualan!C2;Produk!$A$2:$E$8;4;FALSE())`',
            '18000',
            'Kunci diambil dari sel, yaitu KP-01',
          ],
          [
            '`=VLOOKUP(Penjualan!C2;Produk!$A$2:$E$8;4;FALSE())*Penjualan!D2`',
            '54000',
            'Harga dikali jumlah, total baris itu',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Perhatikan baris ketiga. Hasil 0 adalah nilai sungguhan dari tabel, bukan tanda bahwa kodenya tidak ketemu. Kode yang tidak ketemu menghasilkan `#N/A`, dan bedanya penting saat kamu memeriksa laporan. Referensi `Produk!$A$2:$E$8` ditulis dengan gaya Excel seperti di seluruh materi ini. Di LibreOffice dengan sintaks bawaan, bentuknya `$Produk.$A$2:$E$8`, seperti yang dibahas di sub-bab 2.4 Spreadsheet Dasar.',
      ),

      h2('2. Kenapa ditulis FALSE() dengan tanda kurung'),
      p(
        'Hampir semua tutorial berbahasa Inggris menulis argumen keempat sebagai `FALSE` tanpa tanda kurung. Di LibreOffice berbahasa Indonesia, cara itu gagal. Percobaan berikut mengetik rumus yang sama dengan berbagai bentuk argumen keempat, di dua pengaturan bahasa.',
      ),
      table(
        ['Argumen keempat', 'Locale id-ID', 'Locale en-US'],
        [
          ['`FALSE`', '`#NAME?`', '22000'],
          ['`FALSE()`', '22000', '22000'],
          ['`0`', '22000', '22000'],
          ['`SALAH`', '22000', '`#NAME?`'],
        ],
        'Rumus `=VLOOKUP("KP-03";Produk!$A$2:$E$8;4;...)` diketik di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Ini sama dengan temuan di sub-bab 1.2 Spreadsheet Dasar. LibreOffice memakai kata nilai logika dari pengaturan bahasa, sehingga di locale Indonesia kata yang dikenali adalah `SALAH`, dan `FALSE` dianggap nama yang tidak dikenal. Bentuk fungsi `FALSE()` dan angka `0` berlaku di kedua pengaturan. Dokumentasi Microsoft menulis exact match sebagai 0 atau FALSE, sehingga keduanya sah di Excel. Materi ini memakai `FALSE()` karena lebih mudah dibaca daripada angka 0, dan `TRUE()` untuk approximate match.',
      ),
      callout(
        'tip',
        'Salin rumus dari internet dengan curiga',
        'Rumus dari tutorial berbahasa Inggris biasanya memakai koma sebagai pemisah dan `FALSE` tanpa kurung. Ganti koma dengan titik koma seperti di sub-bab 1.3 Spreadsheet Dasar, dan ganti `FALSE` dengan `FALSE()` atau `0`.',
      ),

      h2('3. Jangan pernah lupa argumen keempat'),
      p(
        'Argumen keempat boleh dikosongkan, dan di situlah jebakan paling berbahaya dari `VLOOKUP`. Bawaannya adalah approximate match, yang menganggap kolom pertama tabel sudah urut dari kecil ke besar. Kolom Kode di sheet Produk tidak urut, karena MK-01 berada di bawah TH-02.',
      ),
      table(
        ['Rumus', 'Hasil', 'Seharusnya'],
        [
          ['`=VLOOKUP("KP-09";Produk!$A$2:$E$8;4)`', '22000', '`#N/A`, karena KP-09 tidak ada'],
          ['`=VLOOKUP("MK-01";Produk!$A$2:$E$8;4)`', '22000', '16000, harga Roti bakar'],
          ['`=VLOOKUP("KP-09";Produk!$A$2:$E$8;4;FALSE())`', '`#N/A`', 'Benar'],
          ['`=VLOOKUP("MK-01";Produk!$A$2:$E$8;4;FALSE())`', '16000', 'Benar'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dua baris pertama adalah kesalahan yang tidak memunculkan error. Kode yang tidak ada mendapat harga Latte, dan Roti bakar juga mendapat harga Latte. Laporan yang dibangun dari rumus ini tampak lengkap tetapi angkanya salah. Bantuan Google sangat menyarankan exact match karena perilakunya konsisten, entah kolom kuncinya urut atau tidak, dan menyarankan argumen ini selalu diisi supaya rumus lebih mudah dibaca. Ikuti saran itu tanpa pengecualian, kecuali untuk tabel batas seperti di sub-bab 1.2.',
      ),

      h2('4. Huruf besar kecil, spasi, dan wildcard'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=VLOOKUP("kp-02";Produk!$A$2:$E$8;4;FALSE())`', '15000', 'Huruf kecil tetap ketemu'],
          [
            '`=VLOOKUP("KP-01 ";Produk!$A$2:$E$8;4;FALSE())`',
            '`#N/A`',
            'Spasi di belakang membuat kodenya berbeda',
          ],
          [
            '`=VLOOKUP(TRIM(Penjualan!C8);Produk!$A$2:$E$8;4;FALSE())`',
            '18000',
            'Dibersihkan dulu dengan `TRIM`',
          ],
          [
            '`=VLOOKUP("Kopi*";Produk!$B$2:$D$8;3;FALSE())`',
            '18000',
            'Wildcard, menu pertama yang diawali Kopi',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dalam percobaan di LibreOffice, `VLOOKUP` tidak membedakan huruf besar kecil, sehingga kp-02 menemukan KP-02. Spasi berbeda ceritanya. `KP-01 ` dengan spasi di belakang adalah teks enam karakter yang tidak sama dengan KP-01. Dokumentasi Microsoft menyebut spasi di depan atau di belakang, tanda kutip yang tidak seragam, dan karakter tak tercetak sebagai penyebab hasil yang tidak terduga, dan menyarankan `TRIM` atau `CLEAN` dari sub-bab 4.2 Spreadsheet Dasar.',
      ),
      p(
        'Baris terakhir memakai wildcard. Dokumentasi Microsoft menyebut wildcard `?` dan `*` bisa dipakai bila argumen keempat `FALSE` dan yang dicari berupa teks. Bantuan LibreOffice menyebut pencariannya mendukung wildcard atau regular expression, tergantung pengaturan. Perhatikan bahwa range-nya dimulai dari kolom B, karena yang dicari adalah nama menu, sehingga kolom Harga menjadi kolom ketiga. Wildcard mengembalikan yang pertama cocok, jadi pakai hanya bila kamu yakin polanya tidak cocok ke banyak baris.',
      ),

      h2('5. Batas VLOOKUP'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=VLOOKUP("Latte";Produk!$A$2:$E$8;1;FALSE())`',
            '`#N/A`',
            'Latte ada di kolom B, bukan di kolom pertama tabel',
          ],
          [
            '`=VLOOKUP("KP-03";Produk!$A$2:$E$8;6;FALSE())`',
            '`Err:502`',
            'Tabel hanya punya 5 kolom',
          ],
          [
            '`=VLOOKUP("KP-03";Produk!$A$2:$E$8;0;FALSE())`',
            '`Err:502`',
            'Nomor kolom dimulai dari 1',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris pertama adalah batas terbesar. `VLOOKUP` hanya mencari di kolom pertama dan hanya mengambil ke kanan. Untuk mencari kode berdasarkan nama menu, dengan kode yang berada di sebelah kiri, `VLOOKUP` tidak bisa menolong. Dokumentasi Microsoft menyebut rahasia `VLOOKUP` adalah menyusun data supaya nilai yang dicari berada di kiri nilai yang diambil. Di sub-bab 1.3 dan 1.4 kamu akan melihat dua fungsi yang tidak punya batas ini.',
      ),
      p(
        'Dua baris lainnya adalah nomor kolom yang tidak masuk akal. LibreOffice memberi `Err:502`, kode untuk argumen yang tidak valid. Dokumentasi Microsoft menyebut Excel memberi `#REF!` bila nomor kolom melebihi jumlah kolom tabel.',
      ),
      p(
        'Ada satu batas lagi yang tidak terlihat sampai tabelnya berubah. Percobaan menyisipkan satu kolom baru bernama Ukuran di antara Menu dan Kategori. Range tabel di rumus ikut melebar menjadi `$A$2:$F$8`, tetapi angka 4 tetap 4.',
      ),
      table(
        ['Rumus setelah kolom disisipkan', 'Hasil'],
        [
          ['`=VLOOKUP("KP-03";$Produk.$A$2:$F$8;4;FALSE())`', 'Kopi'],
          ['`=INDEX($Produk.$E$2:$E$8;MATCH("KP-03";$Produk.$A$2:$A$8;0))`', '22000'],
          ['`=XLOOKUP("KP-03";$Produk.$A$2:$A$8;$Produk.$E$2:$E$8)`', '22000'],
        ],
        'Rumus ditampilkan dengan sintaks Calc karena dibaca ulang oleh LibreOffice setelah kolom disisipkan. Dihitung di LibreOffice Calc 25.8.7. Di 24.2.7 dua baris pertama sama, dan XLOOKUP menghasilkan `#NAME?` karena belum ada di versi itu',
      ),
      p(
        'Kolom keempat sekarang adalah Kategori, sehingga harga Latte berubah menjadi teks Kopi tanpa pesan error. Dua rumus di bawahnya menyebut kolom harga dengan range-nya sendiri, bukan dengan nomor, sehingga ikut bergeser ke kolom E dan tetap benar. Inilah alasan banyak orang beralih ke `INDEX` dan `MATCH` atau `XLOOKUP`, yang dibahas di sub-bab 1.3 dan 1.4.',
      ),

      h2('Rangkuman'),
      ul(
        '`VLOOKUP` mencari kunci di kolom pertama tabel, lalu mengambil kolom ke sekian di baris yang sama.',
        'Nomor kolom dihitung dari kolom pertama tabel sebagai 1, bukan dari kolom A sheet.',
        'Selalu isi argumen keempat. Tanpa itu, `VLOOKUP` memakai approximate match dan bisa memberi harga yang salah tanpa error.',
        'Di LibreOffice berbahasa Indonesia, tulis `FALSE()` atau `0`, bukan `FALSE`.',
        'Pakai referensi absolut untuk tabel. Bersihkan kunci dengan `TRIM` bila ada spasi.',
        '`VLOOKUP` tidak bisa mengambil ke kiri, dan nomor kolomnya tidak ikut bergeser saat kolom disisipkan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menambahkan kolom Harga dan Total di sheet Penjualan. Kolom Harga memakai `IFNA` dari sub-bab 3.3 Spreadsheet Dasar, supaya kode yang tidak ketemu tertulis jelas.',
      ),
      code(
        'text',
        `
        E2   =IFNA(VLOOKUP(C2;Produk!$A$2:$E$8;4;FALSE());"Kode tidak ada")
        F2   =IF(ISNUMBER(E2);E2*D2;0)
        `,
        { caption: 'Diketik di baris 2, lalu disalin ke bawah sampai baris 8' },
      ),
      table(
        ['Baris', 'Kode', 'E Harga', 'F Total'],
        [
          ['2', 'KP-01', '18000', '54000'],
          ['3', 'TH-01', '12000', '24000'],
          ['4', 'MK-02', '20000', '20000'],
          ['5', 'KP-03', '22000', '44000'],
          ['6', 'KP-09', 'Kode tidak ada', '0'],
          ['7', 'kp-02', '15000', '30000'],
          ['8', '`KP-01 ` dengan spasi', 'Kode tidak ada', '0'],
          [
            '9',
            '',
            '`=COUNTIF(E2:E8;"Kode tidak ada")` menghasilkan 2',
            '`=SUM(F2:F8)` menghasilkan 172000',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Penghitung di baris 9 adalah bagian terpenting. Total 172000 hanya bisa dipercaya bila jumlah kode tidak ada adalah 0. Di sini ada dua. KP-09 memang salah ketik kasir dan harus ditanyakan. Baris 8 sebenarnya KP-01 dengan spasi di belakang. Setelah rumus Harga diganti menjadi `=IFNA(VLOOKUP(TRIM(C2);Produk!$A$2:$E$8;4;FALSE());"Kode tidak ada")`, baris 8 mendapat 18000 dan penghitungnya turun menjadi 1, yaitu KP-09 saja.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =VLOOKUP("KP-09";Produk!$A$2:$E$8;4;FALSE())   ->  #N/A
        =VLOOKUP("KP-03";Produk!$A$2:$E$8;6;FALSE())   ->  Err:502
        =VLOOKUP("KP-03";Produk!$A$2:$E$8;4;FALSE)     ->  #NAME?
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7, locale id-ID' },
      ),
      p(
        '`#N/A` berarti kuncinya tidak ditemukan. Halaman Microsoft tentang error ini menyebut penyebab paling umum adalah nilai yang dicari memang tidak ada di data sumber. Daftar periksanya juga memuat tipe data yang berbeda, spasi berlebih, dan approximate match yang tidak sengaja dipakai. `Err:502` berarti nomor kolom tidak masuk akal. `#NAME?` di baris ketiga bukan masalah lookup sama sekali, melainkan kata `FALSE` yang tidak dikenali di locale Indonesia.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#N/A`',
            'Kunci tidak ada di kolom pertama tabel',
            'Periksa ejaan dan spasi, atau tampilkan pesan dengan `IFNA`',
          ],
          [
            '`#N/A` padahal kodenya terlihat ada',
            'Ada spasi di depan atau belakang',
            'Bungkus kunci dengan `TRIM`',
          ],
          [
            '`Err:502` atau `#REF!`',
            'Nomor kolom lebih besar dari jumlah kolom tabel',
            'Perbaiki nomor kolom atau lebarkan range tabel',
          ],
          ['`#NAME?`', '`FALSE` tanpa kurung di locale Indonesia', 'Tulis `FALSE()` atau `0`'],
          ['Harga yang salah tanpa error', 'Argumen keempat dikosongkan', 'Isi `FALSE()`'],
          [
            'Hasil berubah jadi teks setelah tabel diubah',
            'Kolom disisipkan, nomor kolom tidak ikut bergeser',
            'Perbaiki nomornya, atau pakai `INDEX` dan `MATCH`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengosongkan argumen keempat',
            'Rumusnya tetap berjalan',
            'Approximate match dipakai dan kode yang tidak ada mendapat harga baris lain',
          ],
          [
            'Menulis nomor kolom sesuai huruf kolom sheet',
            'Harga ada di kolom D, jadi 4',
            'Nomor dihitung dari kolom pertama tabel, sehingga untuk tabel mulai kolom B harga adalah kolom 3',
          ],
          [
            'Menulis tabel tanpa tanda dolar',
            'Baris pertama hasilnya benar',
            'Saat disalin ke bawah, tabelnya ikut bergeser dan baris akhir tidak ketemu',
          ],
          [
            'Mencari ke kiri dengan `VLOOKUP`',
            'Datanya ada di tabel yang sama',
            'Hasilnya `#N/A`, karena hanya kolom pertama yang dicari',
          ],
          [
            'Membungkus semua lookup dengan `IFERROR(...;0)`',
            'Laporannya bersih tanpa error',
            'Kode salah ketik menjadi 0 dan omzet hilang tanpa jejak',
          ],
        ],
      ),
      p(
        'Baris terakhir menyambung pelajaran sub-bab 3.3 Spreadsheet Dasar. Untuk lookup, `IFNA` lebih tepat daripada `IFERROR`, karena hanya menangani kunci yang tidak ketemu. Lebih baik lagi, tulis pesan seperti Kode tidak ada lalu hitung jumlahnya, seperti di studi kasus, sehingga masalahnya terlihat dan bisa diperbaiki.',
      ),
      callout(
        'warning',
        'Tanpa FALSE() hasilnya bisa salah tanpa error',
        'Approximate match tidak pernah memberi tahu bahwa ia menebak. Biasakan menulis `FALSE()` setiap kali mengetik `VLOOKUP`, sampai jarimu melakukannya tanpa berpikir.',
      ),

      references(
        {
          label: 'VLOOKUP function',
          href: 'https://support.microsoft.com/en-us/excel/functions/vlookup-function',
          source: 'Microsoft Support',
          note: 'Bagian Common Problems dan Best practices',
        },
        {
          label: 'How to correct a #N/A error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-n-a-error',
          source: 'Microsoft Support',
        },
        {
          label: 'VLOOKUP',
          href: 'https://support.google.com/docs/answer/3093318',
          source: 'Google Docs Editors Help',
          note: 'Exact match disarankan dan argumen terakhir sebaiknya selalu diisi',
        },
        {
          label: 'Spreadsheet Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060109.html',
          source: 'LibreOffice Help',
          note: 'Bagian VLOOKUP',
        },
      ),
    ],
  ),
  written(
    'approximate-match-hlookup',
    'Approximate Match dan HLOOKUP',
    11,
    'Memakai approximate match untuk tabel batas seperti kelas diskon dan tarif berdasarkan tanggal, memahami kenapa tabelnya wajib urut, dan mencari ke samping dengan HLOOKUP.',
    [
      p(
        'Kopi Pagi punya program anggota. Belanja sebulan di atas 50.000 mendapat diskon 5 persen, di atas 100.000 mendapat 10 persen, dan di atas 200.000 mendapat 15 persen. Bu Rina mencoba `IF` bertingkat dari Bab 3 Spreadsheet Dasar, dan rumusnya panjang. Setiap kali kelas baru ditambahkan, rumus di seluruh kolom harus diubah.',
      ),
      p(
        'Untuk pertanyaan seperti ini, approximate match yang di sub-bab 1.1 menjadi jebakan justru menjadi alat yang tepat. Tabel batas disimpan terpisah, dan `VLOOKUP` mencari baris yang batasnya paling dekat di bawah nilai yang dicari. Mengubah aturan cukup dengan mengubah tabelnya.',
      ),
      tabelDiskon,

      terms(
        {
          term: 'approximate match',
          meaning:
            'Pencarian yang tidak menuntut nilai persis sama. Bantuan LibreOffice menjelaskan bahwa bila nilai yang persis sama tidak ada, yang dikembalikan adalah nilai terakhir yang lebih kecil daripada nilai yang dicari. Ditulis `TRUE()` atau `1` di argumen keempat.',
        },
        {
          term: 'tabel batas',
          meaning:
            'Tabel yang kolom pertamanya berisi batas bawah setiap kelompok, seperti 0, 50000, 100000, dan 200000. Setiap baris berlaku dari batasnya sampai tepat sebelum batas baris berikutnya. Bantuan LibreOffice menyebutnya kolom yang berisi range boundaries.',
        },
        {
          term: 'sorted ascending (urut naik)',
          meaning:
            'Urutan dari kecil ke besar. Dokumentasi Microsoft dan Google sama-sama menyebut approximate match menganggap kolom pertama sudah urut naik, dan hasilnya bisa salah bila tidak.',
        },
        {
          term: 'HLOOKUP',
          meaning:
            'Horizontal lookup, versi `VLOOKUP` untuk tabel yang memanjang ke samping. Ia mencari di baris pertama tabel, lalu mengambil baris ke sekian di kolom yang sama. Sintaksnya `HLOOKUP(yang_dicari;tabel;nomor_baris;FALSE())`. Huruf H berarti horizontal dan V di `VLOOKUP` berarti vertical, sesuai arah pencariannya.',
        },
        {
          term: 'row_index_num (nomor baris)',
          meaning:
            'Argumen ketiga `HLOOKUP`, baris ke berapa yang diambil, dihitung dari baris pertama tabel sebagai 1. Logikanya sama dengan nomor kolom di `VLOOKUP`.',
        },
      ),

      h2('1. Kelas diskon dengan approximate match'),
      table(
        ['Rumus', 'Hasil', 'Baris yang dipakai'],
        [
          [
            '`=VLOOKUP(30000;Diskon!$A$2:$C$5;2;TRUE())`',
            '0%',
            'Batas 0, karena 30000 belum mencapai 50000',
          ],
          ['`=VLOOKUP(54000;Diskon!$A$2:$C$5;2;TRUE())`', '5%', 'Batas 50000'],
          [
            '`=VLOOKUP(99999;Diskon!$A$2:$C$5;3;TRUE())`',
            'Perunggu',
            'Masih batas 50000, belum 100000',
          ],
          ['`=VLOOKUP(100000;Diskon!$A$2:$C$5;2;TRUE())`', '10%', 'Tepat di batas 100000'],
          [
            '`=VLOOKUP(250000;Diskon!$A$2:$C$5;2;TRUE())`',
            '15%',
            'Batas terakhir, berlaku sampai berapa pun',
          ],
          ['`=VLOOKUP(54000;Diskon!$A$2:$C$5;3;TRUE())`', 'Perunggu', 'Nama kelasnya'],
          [
            '`=VLOOKUP(-1000;Diskon!$A$2:$C$5;2;TRUE())`',
            '`#N/A`',
            'Lebih kecil dari batas pertama',
          ],
          [
            '`=54000*(1-VLOOKUP(54000;Diskon!$A$2:$C$5;2;TRUE()))`',
            '51300',
            'Harga setelah diskon',
          ],
        ],
        'Kolom hasil persen berformat `0%`. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Cara kerjanya bisa dibayangkan sebagai turun tangga. Untuk 54000, `VLOOKUP` menuruni kolom batas. 0 masih di bawah 54000, lanjut. 50000 masih di bawah 54000, lanjut. 100000 sudah melewati 54000, jadi berhenti dan mundur satu anak tangga ke 50000. Hasilnya baris Perunggu. Batas yang persis sama, seperti 100000, langsung dipakai.',
      ),
      p(
        'Dua hal perlu diperhatikan. Baris pertama tabel harus berisi batas terkecil yang mungkin, biasanya 0, karena nilai yang lebih kecil dari batas pertama menghasilkan `#N/A`. Dokumentasi Microsoft menyebut hal yang sama, yaitu approximate match menghasilkan `#N/A` bila nilai yang dicari lebih kecil daripada nilai terkecil di kolom pertama. Lalu baris terakhir berlaku untuk semua nilai di atasnya, jadi tidak perlu batas atas.',
      ),

      h2('2. Tabel yang tidak urut memberi hasil yang salah'),
      table(
        ['Baris', 'A Minimal', 'B Diskon'],
        [
          ['2', '100000', '10%'],
          ['3', '0', '0%'],
          ['4', '200000', '15%'],
          ['5', '50000', '5%'],
        ],
        'Sheet DiskonAcak, isinya sama dengan sheet Diskon tetapi urutannya diacak',
      ),
      table(
        ['Rumus', 'Hasil', 'Seharusnya'],
        [
          ['`=VLOOKUP(54000;DiskonAcak!$A$2:$B$5;2;TRUE())`', '`#N/A`', '5%'],
          ['`=VLOOKUP(150000;DiskonAcak!$A$2:$B$5;2;TRUE())`', '0%', '10%'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Tabel yang isinya benar tetapi urutannya acak menghasilkan satu error dan satu jawaban salah. Jawaban salah lebih berbahaya, karena pelanggan berbelanja 150000 tidak mendapat diskon sama sekali dan tidak ada yang tahu. Dokumentasi Microsoft menyebut bila kolom pertama tidak urut, hasilnya bisa sesuatu yang tidak kamu harapkan, dan menyarankan mengurutkan kolom pertama atau memakai exact match. Untuk tabel batas, exact match tidak mungkin, sehingga satu-satunya pilihan adalah menjaga tabelnya tetap urut. Di sub-bab 1.4 kamu akan melihat `XLOOKUP` yang tidak bergantung pada urutan.',
      ),
      callout(
        'warning',
        'Mengurutkan tabel batas adalah bagian dari rumusnya',
        'Siapa pun yang menambah kelas baru ke tabel batas harus menaruhnya di urutan yang benar. Tulis catatan di atas tabel, dan periksa ulang hasil untuk nilai tepat di setiap batas setelah tabel diubah.',
      ),

      h2('3. Tarif yang berlaku sejak tanggal tertentu'),
      p(
        'Bantuan LibreOffice memberi contoh penggunaan yang sangat praktis untuk approximate match, yaitu tarif yang berubah pada tanggal tertentu. Harga Kopi susu naik dua kali pada tahun 2026, dan nota lama harus tetap memakai harga yang berlaku saat itu.',
      ),
      table(
        ['Baris', 'A Berlaku sejak', 'B Harga KP-01'],
        [
          ['2', '01/01/2026', '17000'],
          ['3', '01/04/2026', '18000'],
          ['4', '01/07/2026', '19000'],
        ],
        'Sheet Tarif',
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=VLOOKUP(DATE(2026;5;10);Tarif!$A$2:$B$4;2;TRUE())`',
            '18.000',
            '10 Mei masuk periode sejak 1 April',
          ],
          [
            '`=VLOOKUP(DATE(2026;7;1);Tarif!$A$2:$B$4;2;TRUE())`',
            '19.000',
            'Tepat di hari harga baru berlaku',
          ],
          [
            '`=VLOOKUP(DATE(2025;12;31);Tarif!$A$2:$B$4;2;TRUE())`',
            '`#N/A`',
            'Sebelum tabel dimulai',
          ],
        ],
        'Kolom hasil berformat `#.##0`. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Karena tanggal adalah angka seperti di sub-bab 4.5 Spreadsheet Dasar, tabel tanggal bekerja persis seperti tabel batas belanja. Pola ini berguna untuk tarif pajak, harga sewa, gaji pokok per golongan, atau apa pun yang berlaku sejak tanggal tertentu sampai ada perubahan berikutnya.',
      ),

      h2('4. HLOOKUP untuk tabel yang memanjang ke samping'),
      table(
        ['Baris', 'A Kode', 'B Bandung', 'C Bogor', 'D Depok'],
        [
          ['1', 'Kode', 'Bandung', 'Bogor', 'Depok'],
          ['2', 'KP-01', '18000', '17000', '18000'],
          ['3', 'KP-02', '15000', '15000', '14000'],
          ['4', 'TH-01', '12000', '11000', '12000'],
        ],
        'Sheet HargaCabang, harga yang sedikit berbeda di tiap cabang',
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=HLOOKUP("Bogor";HargaCabang!$B$1:$D$4;2;FALSE())`',
            '17000',
            'Kolom Bogor, baris kedua tabel, yaitu KP-01',
          ],
          [
            '`=HLOOKUP("Bogor";HargaCabang!$B$1:$D$4;4;FALSE())`',
            '11000',
            'Baris keempat tabel, yaitu TH-01',
          ],
          ['`=HLOOKUP("Cianjur";HargaCabang!$B$1:$D$4;2;FALSE())`', '`#N/A`', 'Cabang tidak ada'],
          [
            '`=HLOOKUP("Mar";Target!$B$1:$G$2;2;FALSE())`',
            '4500000',
            'Target bulan Maret dari tabel target',
          ],
          [
            '`=HLOOKUP("Mar";Target!$B$1:$G$2;3;FALSE())`',
            '`Err:502`',
            'Tabel target hanya punya dua baris',
          ],
        ],
        'Sheet Target berisi nama bulan Jan sampai Jun di baris 1 dan target omzet di baris 2. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        '`HLOOKUP` adalah `VLOOKUP` yang diputar. Ia mencari di baris pertama, lalu turun ke baris ke sekian. Semua aturan `VLOOKUP` berlaku, termasuk wajib menulis `FALSE()` untuk exact match. Perhatikan baris kedua tabel rumus. Untuk mengambil harga TH-01, kamu harus tahu bahwa TH-01 ada di baris keempat tabel. Kalau urutan kodenya berubah, angkanya harus diubah juga. Untuk tabel dua arah seperti ini, sub-bab 1.3 menunjukkan cara yang mencari baris dan kolom sekaligus.',
      ),

      h2('5. Langkah demi langkah membaca approximate match'),
      p(
        'Approximate match terasa seperti sulap sampai kamu mengikuti langkahnya sendiri. Bayangkan `VLOOKUP` berjalan turun di kolom Minimal sheet Diskon, membandingkan setiap batas dengan nilai belanja, dan berhenti tepat sebelum batas yang terlalu besar. Berikut langkahnya untuk belanja 54000.',
      ),
      steps(
        {
          title: 'Baris 2, batas 0',
          body: '0 tidak lebih besar dari 54000, jadi lanjut turun.',
        },
        {
          title: 'Baris 3, batas 50000',
          body: '50000 juga tidak lebih besar dari 54000, jadi lanjut turun.',
        },
        {
          title: 'Baris 4, batas 100000',
          body: '100000 sudah lebih besar dari 54000. Berhenti, lalu kembali ke baris terakhir yang masih memenuhi, yaitu baris 3.',
        },
        {
          title: 'Ambil kolomnya',
          body: 'Kolom kedua baris 3 berisi 5%, kolom ketiga berisi Perunggu. Itulah hasil percobaan untuk 54000.',
        },
      ),
      table(
        ['Belanja', 'Hasil kelas', 'Kenapa'],
        [
          ['99999', 'Perunggu', 'Masih di bawah batas 100000'],
          [
            '100000',
            'Perak, diskon 10%',
            'Sama persis dengan batas, sehingga batas itu ikut berlaku',
          ],
          ['49999', 'Tanpa diskon', 'Satu rupiah di bawah batas 50000'],
          ['-1000', '`#N/A`', 'Lebih kecil dari batas pertama, tidak ada baris yang berlaku'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris kedua dan ketiga menjawab pertanyaan yang paling sering muncul, yaitu apakah batasnya ikut atau tidak. Batas bawah selalu ikut. Belanja tepat 100000 sudah masuk kelas Perak, dan 99999 masih Perunggu. Baris terakhir memperlihatkan kenapa tabel batas sebaiknya selalu dimulai dari 0. Tanpa baris itu, setiap nilai di bawah batas pertama menjadi `#N/A`.',
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus', 'Hasil yang benar'],
        [
          ['`=VLOOKUP(30000;Diskon!$A$2:$C$5;2;TRUE())`', '0%'],
          ['`=VLOOKUP(250000;Diskon!$A$2:$C$5;2;TRUE())`', '15%'],
          [
            '`=VLOOKUP(54000;Diskon!$A$2:$C$5;2;FALSE())`',
            '`#N/A`, karena 54000 tidak ada persis di kolom Minimal',
          ],
          [
            '`=VLOOKUP(DATE(2026;7;1);Tarif!$A$2:$B$4;2;TRUE())`',
            '19.000, tarif yang berlaku sejak 1 Juli',
          ],
          [
            '`=VLOOKUP(DATE(2025;12;31);Tarif!$A$2:$B$4;2;TRUE())`',
            '`#N/A`, sebelum tarif pertama berlaku',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris ketiga adalah kesalahan yang paling mahal. Tabel batas dengan `FALSE()` hanya cocok untuk nilai yang kebetulan sama persis dengan batas, sehingga hampir semua transaksi menjadi `#N/A`. Kalau hasilmu penuh `#N/A` padahal tabelnya benar, periksa argumen keempat lebih dulu.',
      ),

      h2('Rangkuman'),
      ul(
        'Approximate match cocok untuk tabel batas, yaitu kelas diskon, golongan, atau tarif sejak tanggal tertentu.',
        'Approximate match mengambil baris dengan batas terbesar yang tidak melebihi nilai yang dicari.',
        'Kolom batas wajib urut dari kecil ke besar. Tabel yang tidak urut bisa memberi jawaban salah tanpa error.',
        'Baris pertama tabel batas sebaiknya 0 atau tanggal paling awal, karena nilai di bawahnya menghasilkan `#N/A`.',
        '`HLOOKUP` mencari di baris pertama dan mengambil baris ke sekian, dengan aturan yang sama seperti `VLOOKUP`.',
      ),

      h2('Studi kasus di project nyata'),
      p('Bu Rina menghitung kelas dan harga bersih untuk lima anggota dengan satu tabel batas.'),
      table(
        ['Nama', 'Belanja', 'Kelas', 'Diskon', 'Setelah diskon'],
        [
          ['Ayu', '54000', 'Perunggu', '5%', '51300'],
          ['Budi', '150000', 'Perak', '10%', '135000'],
          ['Citra', '230000', 'Emas', '15%', '195500'],
          ['Dimas', '49999', 'Tanpa diskon', '0%', '49999'],
          ['Eka', '100000', 'Perak', '10%', '90000'],
        ],
        'Kelas `=VLOOKUP(B2;Diskon!$A$2:$C$5;3;TRUE())`, diskon kolom 2, harga bersih `=B2*(1-D2)`. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Bu Rina sengaja memasukkan Dimas dengan belanja 49999 dan Eka dengan tepat 100000. Dua angka itu menguji perilaku di sekitar batas, yaitu satu rupiah di bawah batas dan tepat di batas. Kalau aturan kedai berbunyi di atas 100.000, bukan mulai 100.000, Eka seharusnya masih Perunggu, dan batas di tabel harus ditulis 100001. Approximate match selalu memperlakukan angka di tabel sebagai batas yang ikut dihitung, jadi sesuaikan isi tabel dengan bunyi aturannya.',
      ),
      p(
        'Ketika tahun depan kedai menambah kelas Platinum untuk belanja 500.000 ke atas, Bu Rina cukup menambah satu baris di bawah Emas. Tidak ada rumus yang perlu diubah, asalkan range tabel di rumus ikut dilebarkan atau tabelnya memakai named range dari sub-bab 2.5 Spreadsheet Dasar.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =VLOOKUP(-1000;Diskon!$A$2:$C$5;2;TRUE())          ->  #N/A
        =VLOOKUP(54000;DiskonAcak!$A$2:$B$5;2;TRUE())      ->  #N/A
        =HLOOKUP("Mar";Target!$B$1:$G$2;3;FALSE())         ->  Err:502
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        '`#N/A` pada approximate match punya dua penyebab yang berbeda jauh. Yang pertama aman, yaitu nilai yang dicari lebih kecil dari batas pertama. Yang kedua berbahaya, yaitu tabel yang tidak urut. Kalau `#N/A` muncul untuk nilai yang jelas berada di tengah tabel, periksa urutan kolom pertama lebih dulu. `Err:502` dari `HLOOKUP` berarti nomor baris melebihi jumlah baris tabel.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#N/A` untuk nilai kecil',
            'Nilai di bawah batas pertama',
            'Tambahkan baris batas 0 di awal tabel',
          ],
          [
            '`#N/A` untuk nilai di tengah tabel',
            'Kolom batas tidak urut',
            'Urutkan kolom batas dari kecil ke besar',
          ],
          [
            'Kelas yang salah tanpa error',
            'Kolom batas tidak urut',
            'Urutkan, lalu uji nilai tepat di setiap batas',
          ],
          [
            'Kelas bergeser satu di batas',
            'Bunyi aturan di atas, bukan mulai dari',
            'Sesuaikan angka batas di tabel',
          ],
          [
            '`Err:502` atau `#REF!` dari `HLOOKUP`',
            'Nomor baris melebihi tabel',
            'Perbaiki nomor baris atau lebarkan tabel',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menambah kelas baru di bawah tabel tanpa mengurutkan',
            'Isi tabelnya sudah lengkap',
            'Approximate match membaca tabel yang tidak urut dan memberi kelas yang salah',
          ],
          [
            'Memulai tabel batas dari 50000',
            'Belanja di bawah 50000 tidak dapat diskon, jadi tidak perlu ditulis',
            'Belanja kecil menghasilkan `#N/A`, bukan 0%',
          ],
          [
            'Memakai approximate match untuk kode menu',
            'Kode menu juga bisa diurutkan',
            'Kode yang tidak ada mendapat data kode lain, bukan `#N/A`',
          ],
          [
            'Menguji rumus dengan angka di tengah kelas saja',
            'Hasilnya benar',
            'Kesalahan paling sering terjadi tepat di batas',
          ],
          [
            'Menulis `IF` bertingkat untuk kelas yang sering berubah',
            'Semua aturan terlihat di satu rumus',
            'Setiap perubahan aturan berarti mengubah rumus di seluruh kolom',
          ],
        ],
      ),
      p(
        'Baris ketiga adalah garis pemisah yang perlu diingat. Approximate match hanya untuk nilai yang berupa rentang, seperti uang, nilai ujian, atau tanggal. Untuk kunci yang harus persis, seperti kode, nama, atau nomor, selalu exact match.',
      ),
      callout(
        'tip',
        'Uji tepat di batas',
        'Untuk setiap batas di tabel, uji tiga nilai, yaitu satu di bawah batas, tepat di batas, dan satu di atasnya. Bila ketiganya masuk kelas yang benar, tabel batasmu bisa dipercaya.',
      ),

      references(
        {
          label: 'VLOOKUP function',
          href: 'https://support.microsoft.com/en-us/excel/functions/vlookup-function',
          source: 'Microsoft Support',
          note: 'Approximate match dan tabel yang harus urut',
        },
        {
          label: 'HLOOKUP function',
          href: 'https://support.microsoft.com/en-us/excel/functions/hlookup-function',
          source: 'Microsoft Support',
        },
        {
          label: 'VLOOKUP',
          href: 'https://support.google.com/docs/answer/3093318',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'HLOOKUP',
          href: 'https://support.google.com/docs/answer/3093375',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Spreadsheet Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060109.html',
          source: 'LibreOffice Help',
          note: 'Bagian VLOOKUP dan HLOOKUP, termasuk SortedRangeLookup',
        },
      ),
    ],
  ),
  written(
    'index-dan-match',
    'INDEX dan MATCH',
    10,
    'Memisahkan lookup menjadi dua langkah, mencari posisi dengan MATCH lalu mengambil nilai dengan INDEX, sehingga bisa mencari ke kiri, mencari baris dan kolom sekaligus, dan tahan terhadap kolom yang disisipkan.',
    [
      p(
        'Bu Rina ingin mengetik nama menu dan mendapatkan kodenya, untuk mengecek nota yang ditulis tangan. Kode ada di kolom A dan nama menu di kolom B, sehingga `VLOOKUP` tidak bisa dipakai. Ia juga ingin satu rumus untuk tabel harga per cabang, yang mencari kode di baris dan cabang di kolom sekaligus.',
      ),
      p(
        'Pasangan `INDEX` dan `MATCH` menjawab keduanya. Idenya adalah memecah lookup menjadi dua pertanyaan. `MATCH` menjawab di urutan ke berapa kunci itu berada. `INDEX` menjawab apa isi urutan ke sekian dari sebuah kolom. Karena kolom tempat mencari dan kolom tempat mengambil ditulis terpisah, keduanya boleh berada di mana saja. Bayangkan nomor antrean di bank. `MATCH` memberi tahu bahwa namamu nomor 3, dan `INDEX` memanggil loket untuk nomor 3. Analogi ini berhenti di satu hal, karena nomor antrean `MATCH` selalu dihitung dari awal range yang kamu berikan, bukan dari baris 1 sheet.',
      ),
      tabelProduk,

      terms(
        {
          term: 'MATCH',
          meaning:
            'Mencari sebuah nilai di satu kolom atau satu baris, lalu menghasilkan posisinya, bukan isinya. Sintaksnya `MATCH(yang_dicari;range;0)`. Dokumentasi Microsoft memberi contoh range berisi 5, 25, dan 38, sehingga `MATCH(25,A1:A3,0)` menghasilkan 2.',
        },
        {
          term: 'match_type (jenis pencocokan)',
          meaning:
            'Argumen ketiga `MATCH`. 0 berarti persis sama. 1 berarti nilai terbesar yang kurang dari atau sama dengan, untuk range urut naik. -1 berarti nilai terkecil yang lebih dari atau sama dengan, untuk range urut turun. Dokumentasi Microsoft dan Google menyebut bawaannya 1, sehingga angka 0 harus selalu ditulis untuk exact match.',
        },
        {
          term: 'INDEX',
          meaning:
            'Mengambil isi sel pada posisi tertentu di sebuah range. `INDEX(range;nomor_baris)` untuk satu kolom, atau `INDEX(range;nomor_baris;nomor_kolom)` untuk tabel. `=INDEX(Produk!$D$2:$D$8;3)` mengambil isi ketiga kolom harga, yaitu 22000.',
        },
        {
          term: 'relative position (posisi relatif)',
          meaning:
            'Posisi dihitung dari sel pertama range, bukan dari baris 1 sheet. KP-03 ada di baris 4 sheet, tetapi posisinya di range `A2:A8` adalah 3. Dokumentasi Microsoft menyebut `MATCH` menghasilkan posisi relatif di dalam range. Karena itu range `MATCH` dan range `INDEX` harus dimulai di baris yang sama, seperti dibahas di bagian 6.',
        },
        {
          term: 'two-way lookup (lookup dua arah)',
          meaning:
            'Lookup yang mencari baris dan kolom sekaligus, misalnya harga sebuah kode di sebuah cabang. Satu `MATCH` mencari baris, satu `MATCH` lagi mencari kolom, dan `INDEX` mengambil sel di persimpangannya.',
        },
      ),

      h2('1. Dua langkah yang digabung'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=MATCH("KP-03";Produk!$A$2:$A$8;0)`', '3', 'KP-03 adalah isi ketiga range kolom Kode'],
          ['`=INDEX(Produk!$D$2:$D$8;3)`', '22000', 'Isi ketiga range kolom Harga'],
          [
            '`=INDEX(Produk!$D$2:$D$8;MATCH("KP-03";Produk!$A$2:$A$8;0))`',
            '22000',
            'Kedua langkah digabung',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Rumus gabungan dibaca dari dalam. `MATCH` mencari KP-03 di kolom Kode dan menghasilkan 3. `INDEX` menerima angka 3 itu dan mengambil isi ketiga kolom Harga. Syaratnya satu, yaitu range tempat mencari dan range tempat mengambil harus dimulai dari baris yang sama dan sama panjangnya. Di sini keduanya baris 2 sampai 8.',
      ),
      p(
        'Dokumentasi Microsoft menjelaskan bahwa `MATCH` dipakai saat kamu membutuhkan posisi sebuah item, bukan item itu sendiri, misalnya untuk memberi nilai argumen baris pada `INDEX`. Halaman Microsoft tentang lookup juga memakai pasangan ini untuk mencari nilai yang tidak berada di kolom paling kiri.',
      ),

      h2('2. Mencari ke kiri'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=INDEX(Produk!$A$2:$A$8;MATCH("Latte";Produk!$B$2:$B$8;0))`',
            'KP-03',
            'Cari di kolom Menu, ambil dari kolom Kode di kirinya',
          ],
          [
            '`=INDEX(Produk!$B$2:$B$8;MATCH(MAX(Produk!$D$2:$D$8);Produk!$D$2:$D$8;0))`',
            'Latte',
            'Menu dengan harga tertinggi',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris pertama adalah hal yang tidak bisa dilakukan `VLOOKUP` di sub-bab 1.1. Kolom tempat mencari adalah kolom B, dan kolom tempat mengambil adalah kolom A di kirinya. `INDEX` tidak peduli, karena ia hanya menerima nomor urut. Baris kedua menggabungkan tiga fungsi. `MAX` mencari harga tertinggi, yaitu 22000, `MATCH` mencari posisinya di kolom Harga, dan `INDEX` mengambil nama menu di posisi yang sama.',
      ),

      h2('3. Lookup dua arah'),
      table(
        ['Baris', 'A Kode', 'B Bandung', 'C Bogor', 'D Depok'],
        [
          ['1', 'Kode', 'Bandung', 'Bogor', 'Depok'],
          ['2', 'KP-01', '18000', '17000', '18000'],
          ['3', 'KP-02', '15000', '15000', '14000'],
          ['4', 'TH-01', '12000', '11000', '12000'],
        ],
        'Sheet HargaCabang dari sub-bab 1.2',
      ),
      code(
        'text',
        `=INDEX(HargaCabang!$B$2:$D$4;MATCH("KP-02";HargaCabang!$A$2:$A$4;0);MATCH("Depok";HargaCabang!$B$1:$D$1;0))`,
        { caption: 'Hasilnya 14000. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      steps(
        {
          title: 'Cari barisnya',
          body: '`MATCH("KP-02";HargaCabang!$A$2:$A$4;0)` menghasilkan 2, karena KP-02 adalah isi kedua kolom Kode.',
        },
        {
          title: 'Cari kolomnya',
          body: '`MATCH("Depok";HargaCabang!$B$1:$D$1;0)` menghasilkan 3, karena Depok adalah isi ketiga baris judul. `MATCH` bekerja di baris sama baiknya dengan di kolom.',
        },
        {
          title: 'Ambil persimpangannya',
          body: '`INDEX(HargaCabang!$B$2:$D$4;2;3)` mengambil baris kedua, kolom ketiga dari tabel harga, yaitu 14000.',
        },
      ),
      p(
        'Bandingkan dengan `HLOOKUP` di sub-bab 1.2 yang mengharuskanmu tahu TH-01 ada di baris keempat. Di sini baris dan kolom sama-sama dicari, sehingga rumus tetap benar kalau urutan kode atau urutan cabang diubah. Ganti `"KP-02"` dan `"Depok"` dengan referensi sel, dan kamu mendapat kalkulator harga untuk kode dan cabang apa pun.',
      ),

      h2('4. Jenis pencocokan MATCH'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=MATCH("kp-03";Produk!$A$2:$A$8;0)`', '3', 'Tidak membedakan huruf besar kecil'],
          ['`=MATCH("KP-09";Produk!$A$2:$A$8;0)`', '`#N/A`', 'Tidak ditemukan'],
          [
            '`=MATCH("Te*";Produk!$B$2:$B$8;0)`',
            '4',
            'Wildcard, Teh tarik adalah yang pertama cocok',
          ],
          [
            '`=MATCH(54000;Diskon!$A$2:$A$5;1)`',
            '2',
            'Batas terbesar yang tidak melebihi 54000, yaitu 50000',
          ],
          ['`=MATCH(54000;Diskon!$A$2:$A$5)`', '2', 'Argumen ketiga kosong sama dengan 1'],
          [
            '`=MATCH(54000;DiskonTurun!$A$2:$A$5;-1)`',
            '2',
            'Tabel urut turun, nilai terkecil yang tidak kurang dari 54000, yaitu 100000',
          ],
          [
            '`=INDEX(Diskon!$C$2:$C$5;MATCH(54000;Diskon!$A$2:$A$5;1))`',
            'Perunggu',
            'Kelas diskon dengan INDEX dan MATCH',
          ],
        ],
        'Sheet DiskonTurun berisi batas 200000, 100000, 50000, dan 0. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dokumentasi Microsoft menyebut `MATCH` tidak membedakan huruf besar kecil, dan menerima wildcard bila jenis pencocokannya 0 dan yang dicari berupa teks. Baris kelima adalah jebakan yang sama dengan `VLOOKUP`. Tanpa argumen ketiga, `MATCH` memakai 1, yaitu pencocokan untuk range urut naik. Untuk kunci seperti kode menu, selalu tulis 0. Baris terakhir memperlihatkan bahwa `INDEX` dan `MATCH` juga bisa menggantikan approximate match di sub-bab 1.2.',
      ),

      h2('5. Tahan terhadap kolom yang disisipkan'),
      p(
        'Di sub-bab 1.1, menyisipkan kolom Ukuran di sheet Produk membuat `VLOOKUP` dengan nomor kolom 4 mengambil Kategori. Rumus `INDEX` dan `MATCH` yang sama tetap menghasilkan 22000, karena range kolom Harga ikut bergeser dari `$D$2:$D$8` menjadi `$E$2:$E$8`. Tidak ada angka kolom yang perlu diperbarui. Untuk tabel yang sering diubah oleh orang lain, ini alasan paling kuat memilih `INDEX` dan `MATCH`.',
      ),

      h2('6. Langkah demi langkah menyusun INDEX dan MATCH'),
      steps(
        {
          title: 'Tulis MATCH sendirian',
          body: 'Di sel kosong, tulis `=MATCH("KP-03";Produk!$A$2:$A$8;0)`. Hasilnya 3, posisi KP-03 di kolom Kode.',
        },
        {
          title: 'Tulis INDEX sendirian',
          body: 'Di sel lain, tulis `=INDEX(Produk!$D$2:$D$8;3)`. Hasilnya 22000, isi ketiga kolom Harga.',
        },
        {
          title: 'Gabungkan',
          body: 'Ganti angka 3 di `INDEX` dengan rumus `MATCH`, menjadi `=INDEX(Produk!$D$2:$D$8;MATCH("KP-03";Produk!$A$2:$A$8;0))`. Hasilnya tetap 22000.',
        },
        {
          title: 'Periksa awal kedua range',
          body: 'Range di `MATCH` dan range di `INDEX` harus dimulai di baris yang sama, di sini sama-sama baris 2.',
        },
      ),
      p(
        'Langkah keempat mencegah kesalahan yang tidak memberi error sama sekali. Dalam percobaan, `MATCH` yang ditulis dari `$A$1` menghasilkan 4, karena posisi dihitung dari baris judul. Lalu `INDEX` dari `$D$2` mengambil isi keempat, yaitu 12000, harga Teh tarik, bukan harga Latte. Rumusnya tampak benar dan hasilnya angka yang wajar, tetapi menunjuk menu yang salah. Menulis kedua bagian terpisah dulu, seperti langkah pertama dan kedua, membuat pergeseran semacam ini langsung terlihat.',
      ),

      h2('Coba sendiri'),
      table(
        ['Soal', 'Rumus yang benar', 'Hasil'],
        [
          [
            'Kode menu Latte',
            '`=INDEX(Produk!$A$2:$A$8;MATCH("Latte";Produk!$B$2:$B$8;0))`',
            'KP-03',
          ],
          [
            'Menu dengan harga tertinggi',
            '`=INDEX(Produk!$B$2:$B$8;MATCH(MAX(Produk!$D$2:$D$8);Produk!$D$2:$D$8;0))`',
            'Latte',
          ],
          [
            'Harga KP-02 di cabang Depok',
            'Dua `MATCH` untuk baris dan kolom, seperti di bagian 3',
            '14000',
          ],
          [
            'Posisi menu pertama yang diawali Te',
            '`=MATCH("Te*";Produk!$B$2:$B$8;0)`',
            '4, yaitu Teh tarik',
          ],
          ['Isi kesepuluh dari range tujuh baris', '`=INDEX(Produk!$D$2:$D$8;10)`', '`#REF!`'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Soal kedua menggabungkan tiga fungsi. `MAX` mencari harga tertinggi, `MATCH` mencari posisinya, dan `INDEX` mengambil nama menu di posisi itu. Pola ini menjawab pertanyaan apa yang paling sesuatu, seperti menu termahal atau cabang dengan omzet terbesar, dengan mengganti `MAX` menjadi `MIN` bila yang dicari yang terkecil.',
      ),

      h2('Rangkuman'),
      ul(
        '`MATCH` menghasilkan posisi sebuah nilai di range, dihitung dari sel pertama range.',
        '`INDEX` mengambil isi pada posisi tertentu. Gabungannya `INDEX(kolom_ambil;MATCH(kunci;kolom_cari;0))`.',
        'Kolom cari dan kolom ambil boleh di mana saja, termasuk di kiri, asalkan dimulai dari baris yang sama dan sama panjang.',
        'Dua `MATCH` di dalam satu `INDEX` mencari baris dan kolom sekaligus.',
        'Selalu tulis 0 sebagai argumen ketiga `MATCH` untuk exact match. Bawaannya 1.',
        'Range kolom ambil ikut bergeser saat kolom disisipkan, sehingga rumus tetap benar.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina membuat sheet Cek Harga berisi dua sel isian, kode menu di `B1` dan nama cabang di `B2`, lalu satu rumus jawaban.',
      ),
      code(
        'text',
        `=INDEX(HargaCabang!$B$2:$D$4;MATCH(B1;HargaCabang!$A$2:$A$4;0);MATCH(B2;HargaCabang!$B$1:$D$1;0))`,
        { caption: 'Untuk KP-02 di Depok hasilnya 14000, seperti contoh di bagian 3' },
      ),
      p(
        'Seorang rekan menukar urutan kolom Bogor dan Depok di sheet HargaCabang. Dalam percobaan dengan tabel yang kolomnya sudah ditukar, rumus Cek Harga tetap menjawab 14000, karena kolom Depok dicari dengan `MATCH`, bukan dengan nomor tetap. Bu Rina juga menambah kolom Cianjur di ujung tabel. Yang perlu ia lakukan hanya melebarkan range dari `$B$1:$D$1` dan `$B$2:$D$4` menjadi sampai kolom E.',
      ),
      p(
        'Untuk mengecek nota tulisan tangan, ia memakai rumus pencarian ke kiri, `=INDEX(Produk!$A$2:$A$8;MATCH(B4;Produk!$B$2:$B$8;0))`, dengan nama menu diketik di `B4`. Ketik Latte, keluar KP-03.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =MATCH("KP-09";Produk!$A$2:$A$8;0)                              ->  #N/A
        =INDEX(Produk!$D$2:$D$8;10)                                     ->  #REF!
        =INDEX(Produk!$D$2:$D$8;MATCH("KP-03";Produk!$A$1:$A$8;0))      ->  12000
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        '`#N/A` dari `MATCH` berarti kuncinya tidak ditemukan, dengan penyebab yang sama seperti `VLOOKUP`. `#REF!` dari `INDEX` berarti posisi yang diminta melewati ujung range, karena kolom harga hanya punya 7 isi.',
      ),
      p(
        'Baris ketiga paling berbahaya karena tidak memunculkan error. Range kolom Kode ditulis mulai baris 1, termasuk judul, sedangkan range kolom Harga mulai baris 2. `=MATCH("KP-03";Produk!$A$1:$A$8;0)` menghasilkan 4, dan isi keempat kolom Harga adalah harga Teh tarik, 12000. Kedua range harus selalu dimulai dari baris yang sama.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#N/A` dari `MATCH`',
            'Kunci tidak ada, atau ada spasi',
            'Periksa ejaan, bungkus dengan `TRIM`',
          ],
          [
            '`#REF!` dari `INDEX`',
            'Posisi melebihi panjang range',
            'Pastikan range ambil sama panjang dengan range cari',
          ],
          [
            'Nilai dari baris sebelah',
            'Range cari dan range ambil mulai dari baris berbeda',
            'Mulai keduanya dari baris yang sama',
          ],
          [
            'Hasil salah untuk kode',
            '`MATCH` tanpa argumen ketiga memakai pencocokan urut',
            'Tulis 0',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Range cari mulai dari judul, range ambil mulai dari data',
            'Keduanya mencakup kolom yang benar',
            'Posisi bergeser satu dan nilai yang diambil milik baris lain',
          ],
          [
            'Mengosongkan argumen ketiga `MATCH`',
            'Rumusnya tetap berjalan',
            'Bawaannya 1, pencocokan untuk range urut naik',
          ],
          [
            'Memberi `MATCH` range dua dimensi',
            'Tabelnya memang dua dimensi',
            'Bantuan Google menyebut `MATCH` dengan range yang tinggi dan lebarnya lebih dari 1 menghasilkan `#N/A`',
          ],
          [
            'Menganggap hasil `MATCH` adalah nomor baris sheet',
            'Angkanya mirip',
            'Hasilnya posisi di dalam range, bukan nomor baris sheet',
          ],
          [
            'Menulis range tanpa tanda dolar',
            'Rumus pertama benar',
            'Saat disalin, range cari dan ambil bergeser dan saling tidak cocok',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling sering terjadi saat orang menyeret range dengan mouse dan tanpa sadar ikut memilih judul kolom. Sebelum menekan Enter, baca kedua range di rumus, dan pastikan angka baris awalnya sama.',
      ),
      callout(
        'tip',
        'Uji MATCH sendirian dulu',
        'Saat rumus `INDEX` dan `MATCH` memberi hasil aneh, tulis `MATCH` saja di sel kosong. Kalau posisinya sudah benar, masalahnya ada di range `INDEX`. Kalau posisinya salah, masalahnya ada di kunci atau range cari.',
      ),

      references(
        {
          label: 'MATCH function',
          href: 'https://support.microsoft.com/en-us/excel/functions/match-function',
          source: 'Microsoft Support',
        },
        {
          label: 'INDEX function',
          href: 'https://support.microsoft.com/en-us/excel/functions/index-function',
          source: 'Microsoft Support',
        },
        {
          label: 'Look up values with VLOOKUP, INDEX, or MATCH',
          href: 'https://support.microsoft.com/en-us/excel/look-up-values-with-vlookup-index-or-match',
          source: 'Microsoft Support',
          note: 'Bagian Using INDEX and MATCH instead of VLOOKUP',
        },
        {
          label: 'MATCH function',
          href: 'https://support.google.com/docs/answer/3093378',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'INDEX',
          href: 'https://support.google.com/docs/answer/3098242',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Spreadsheet Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060109.html',
          source: 'LibreOffice Help',
          note: 'Bagian INDEX dan MATCH',
        },
      ),
    ],
  ),
  written(
    'xlookup-dan-xmatch',
    'XLOOKUP dan XMATCH',
    12,
    'Memakai fungsi lookup modern yang mencari ke segala arah, exact match secara bawaan, punya pesan bila tidak ketemu, bisa mencari dari bawah, dan memeriksa di aplikasi dan versi mana fungsi ini tersedia.',
    [
      p(
        'Rekan Bu Rina di kantor pusat memakai Excel untuk Microsoft 365 dan mengirim file laporan yang penuh `XLOOKUP`. Di laptop kasir yang masih memakai LibreOffice 24.2, semua sel itu menampilkan `#NAME?`. Di laptop Bu Rina yang memakai LibreOffice 25.8, laporan yang sama tampil normal. File-nya sama, rumusnya sama, hasilnya berbeda.',
      ),
      p(
        '`XLOOKUP` adalah fungsi lookup modern yang menggabungkan kelebihan `VLOOKUP`, `HLOOKUP`, dan `INDEX` dengan `MATCH`. Dokumentasi Microsoft menyebutnya versi yang lebih baik dari `VLOOKUP`, yang bekerja ke segala arah dan memakai exact match secara bawaan. Sub-bab ini membahas cara memakainya, lalu di mana saja ia tersedia, karena kejadian di atas adalah masalah ketersediaan, bukan kesalahan rumus.',
      ),
      tabelProduk,

      terms(
        {
          term: 'XLOOKUP',
          meaning:
            'Fungsi lookup dengan range cari dan range ambil yang terpisah, dengan sintaks `XLOOKUP(yang_dicari;range_cari;range_ambil;jika_tidak_ada;match_mode;search_mode)`. Hanya tiga argumen pertama yang wajib. `=XLOOKUP("KP-03";Produk!$A$2:$A$8;Produk!$D$2:$D$8)` menghasilkan 22000.',
        },
        {
          term: 'if_not_found (jika tidak ada)',
          meaning:
            'Argumen keempat, nilai yang dikembalikan bila tidak ada yang cocok. Dokumentasi Microsoft menyebut tanpa argumen ini hasilnya `#N/A`. Dengan argumen ini, `IFNA` tidak perlu lagi.',
        },
        {
          term: 'match_mode',
          meaning:
            'Argumen kelima, cara mencocokkan. 0 berarti persis sama dan merupakan bawaan. -1 berarti persis, atau bila tidak ada, nilai berikutnya yang lebih kecil. 1 berarti persis, atau nilai berikutnya yang lebih besar. 2 berarti wildcard. LibreOffice menambah 3 untuk regular expression.',
        },
        {
          term: 'search_mode',
          meaning:
            'Argumen keenam, arah pencarian. 1 berarti dari atas dan merupakan bawaan, -1 berarti dari bawah. 2 dan -2 adalah binary search yang menuntut range urut, dan dokumentasi Microsoft menyebut hasilnya tidak valid bila range tidak urut.',
        },
        {
          term: 'XMATCH',
          meaning:
            'Versi modern `MATCH` dengan match_mode dan search_mode yang sama seperti `XLOOKUP`, dan exact match secara bawaan. Sintaksnya `XMATCH(yang_dicari;range;match_mode;search_mode)`.',
        },
        {
          term: 'availability (ketersediaan fungsi)',
          meaning:
            'Versi aplikasi yang sudah mengenal sebuah fungsi. File yang memakai fungsi baru bisa dibuka di versi lama, tetapi fungsi itu menjadi `#NAME?`. Kolom versi di daftar fungsi Microsoft dan catatan available since di bantuan LibreOffice adalah tempat memeriksanya.',
        },
      ),

      h2('1. Tiga argumen wajib'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=XLOOKUP("KP-03";Produk!$A$2:$A$8;Produk!$D$2:$D$8)`',
            '22000',
            'Cari di kolom Kode, ambil dari kolom Harga',
          ],
          [
            '`=XLOOKUP("Latte";Produk!$B$2:$B$8;Produk!$A$2:$A$8)`',
            'KP-03',
            'Mencari ke kiri tanpa masalah',
          ],
          [
            '`=XLOOKUP("kp-03";Produk!$A$2:$A$8;Produk!$D$2:$D$8)`',
            '22000',
            'Tidak membedakan huruf besar kecil',
          ],
          [
            '`=XLOOKUP(MAX(Produk!$D$2:$D$8);Produk!$D$2:$D$8;Produk!$B$2:$B$8)`',
            'Latte',
            'Menu dengan harga tertinggi',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. Di 24.2.7 semua baris menghasilkan `#NAME?`',
      ),
      p(
        'Struktur `XLOOKUP` mirip `INDEX` dan `MATCH` yang digabung menjadi satu. Range cari dan range ambil ditulis terpisah, sehingga range ambil boleh berada di kiri, dan menyisipkan kolom tidak merusak rumus, seperti yang dibuktikan di sub-bab 1.1. Bedanya dengan `VLOOKUP` dan `MATCH`, kamu tidak perlu menulis apa pun untuk exact match. Dokumentasi Microsoft menyebut `XLOOKUP` menghasilkan exact match secara bawaan, sehingga jebakan argumen yang terlupa di sub-bab 1.1 tidak ada lagi.',
      ),
      p(
        'Dokumentasi Microsoft juga menuliskan padanannya dengan `VLOOKUP`. Rumus `XLOOKUP` dengan range cari `B2:B11` dan range ambil `D2:D11` setara dengan `VLOOKUP` dengan tabel `B2:D11`, nomor kolom 3, dan `FALSE`. Bantuan Google memberi contoh yang sama untuk menggantikan `VLOOKUP` dan `HLOOKUP`.',
      ),

      h2('2. Pesan bila tidak ketemu'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=XLOOKUP("KP-09";Produk!$A$2:$A$8;Produk!$D$2:$D$8)`', '`#N/A`'],
          [
            '`=XLOOKUP("KP-09";Produk!$A$2:$A$8;Produk!$D$2:$D$8;"Kode tidak ada")`',
            'Kode tidak ada',
          ],
          [
            '`=XLOOKUP(TRIM(Penjualan!C8);Produk!$A$2:$A$8;Produk!$D$2:$D$8;"Kode tidak ada")`',
            '18000',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Argumen keempat menggantikan `IFNA` di studi kasus sub-bab 1.1, dan hanya bekerja untuk kasus tidak ketemu. Error lain, misalnya range yang salah, tetap terlihat. Untuk sheet Penjualan, rumus di baris terakhir menghasilkan kolom Harga yang sama persis dengan versi `VLOOKUP`, `TRIM`, dan `IFNA`, yaitu 18000, 12000, 20000, 22000, Kode tidak ada, 15000, dan 18000 untuk baris 2 sampai 8.',
      ),

      h2('3. match_mode, pengganti approximate match'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=XLOOKUP(54000;Diskon!$A$2:$A$5;Diskon!$B$2:$B$5;0;-1)`',
            '5%',
            'Persis, atau berikutnya yang lebih kecil',
          ],
          [
            '`=XLOOKUP(54000;Diskon!$A$2:$A$5;Diskon!$B$2:$B$5;0;1)`',
            '10%',
            'Persis, atau berikutnya yang lebih besar',
          ],
          [
            '`=XLOOKUP(54000;DiskonAcak!$A$2:$A$5;DiskonAcak!$B$2:$B$5;0;-1)`',
            '5%',
            'Tetap benar walau tabel tidak urut',
          ],
          [
            '`=XLOOKUP(-1000;Diskon!$A$2:$A$5;Diskon!$B$2:$B$5;"di bawah tabel";-1)`',
            'di bawah tabel',
            'Tidak ada yang lebih kecil, pesan dipakai',
          ],
          [
            '`=XLOOKUP("Te*";Produk!$B$2:$B$8;Produk!$D$2:$D$8;"";2)`',
            '12000',
            'Wildcard, Teh tarik',
          ],
        ],
        'Kolom hasil persen berformat `0%`. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Baris ketiga adalah perbedaan terbesar dengan sub-bab 1.2. `VLOOKUP` dengan approximate match pada tabel DiskonAcak menghasilkan `#N/A` untuk 54000, sedangkan `XLOOKUP` dengan match_mode -1 tetap menemukan 5%. Dengan search_mode bawaan, dokumentasi Microsoft menyebut pencarian dimulai dari item pertama, bukan binary search yang menuntut urutan, dan percobaan ini memperlihatkan hasilnya tidak terpengaruh urutan tabel. Tetap urutkan tabel batas supaya mudah dibaca manusia, tetapi hasil rumusnya tidak lagi bergantung pada urutan itu.',
      ),
      p(
        'Wildcard ditulis dengan match_mode 2. Ini berbeda dengan `VLOOKUP` dan `MATCH`, yang langsung menerima wildcard bila exact match. Dalam percobaan, `=XLOOKUP("Te*";Produk!$B$2:$B$8;Produk!$D$2:$D$8;"tidak ada";0)` dengan match_mode 0 menghasilkan tidak ada, karena tanda bintang tidak diperlakukan sebagai wildcard. Dokumentasi Microsoft dan bantuan LibreOffice sama-sama menyebut wildcard hanya pada match_mode 2.',
      ),

      h2('4. Mencari dari bawah dengan search_mode'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=XLOOKUP("Bandung";Penjualan!$B$2:$B$8;Penjualan!$C$2:$C$8)`',
            'KP-01',
            'Transaksi Bandung pertama, baris 2',
          ],
          [
            '`=XLOOKUP("Bandung";Penjualan!$B$2:$B$8;Penjualan!$C$2:$C$8;"";0;-1)`',
            '`KP-01 ` dengan spasi',
            'Transaksi Bandung terakhir, baris 8',
          ],
          [
            '`=XMATCH("Bandung";Penjualan!$B$2:$B$8;0;-1)`',
            '7',
            'Posisi transaksi Bandung terakhir di range',
          ],
          [
            '`=XLOOKUP("KP-01";Ganda!$A$2:$A$4;Ganda!$B$2:$B$4)`',
            '17000',
            'Harga lama, yang pertama tercatat',
          ],
          [
            '`=XLOOKUP("KP-01";Ganda!$A$2:$A$4;Ganda!$B$2:$B$4;;0;-1)`',
            '18000',
            'Harga baru, yang terakhir tercatat',
          ],
        ],
        'Sheet Ganda mencatat KP-01 dua kali, harga lama 17000 di atas dan harga baru 18000 di bawah. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Mencari dari bawah berguna untuk data yang dicatat berurutan waktu, seperti riwayat harga atau transaksi. Yang paling baru selalu di bawah, sehingga search_mode -1 mengambil data terbaru tanpa perlu mengurutkan apa pun. Perhatikan baris kelima. Argumen keempat dibiarkan kosong dengan dua titik koma berturut-turut. Bantuan LibreOffice menyebut argumen opsional boleh dikosongkan asalkan semua pemisah sebelumnya tetap ditulis.',
      ),

      h2('5. Mengambil beberapa kolom dan lookup dua arah'),
      p(
        'Dokumentasi Microsoft memberi contoh `XLOOKUP` yang mengambil beberapa kolom sekaligus, misalnya nama dan departemen pegawai, dengan satu rumus. Di LibreOffice, percobaan memperlihatkan perilaku yang berbeda bila rumusnya diketik biasa.',
      ),
      table(
        ['Cara mengetik', 'Hasil'],
        [
          [
            '`=XLOOKUP("KP-03";Produk!$A$2:$A$8;Produk!$B$2:$D$8)` diketik biasa di satu sel',
            'Latte saja',
          ],
          [
            'Rumus yang sama dipilih di tiga sel sebaris lalu diakhiri `Ctrl+Shift+Enter`',
            'Latte, Kopi, dan 22000 di tiga sel',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Bantuan LibreOffice menulis bahwa bila range ambil berupa range sel, `XLOOKUP` harus dimasukkan sebagai array formula. Bantuan array formula LibreOffice menyebut caranya, yaitu memilih range hasil, mengetik rumus, lalu menekan `Ctrl+Shift+Enter`. Bantuan yang sama menulis bahwa array formula yang dibuat tanpa tanda Array hanya mengembalikan nilai di sel kiri atas, cocok dengan hasil Latte saja di atas. Di Excel untuk Microsoft 365, hasil seperti ini tumpah ke sel di sebelahnya secara otomatis, yang disebut spill dan dibahas tuntas di Bab 3.',
      ),
      code(
        'text',
        `=XLOOKUP("KP-02";HargaCabang!$A$2:$A$4;XLOOKUP("Depok";HargaCabang!$B$1:$D$1;HargaCabang!$B$2:$D$4))`,
        { caption: 'Hasilnya 14000, diketik biasa. Dihitung di LibreOffice Calc 25.8.7' },
      ),
      p(
        'Rumus ini adalah lookup dua arah dengan dua `XLOOKUP`, seperti contoh kelima di dokumentasi Microsoft. `XLOOKUP` dalam mencari Depok di baris judul dan mengembalikan seluruh kolom Depok. `XLOOKUP` luar mencari KP-02 di kolom Kode dan mengambil isi yang sejajar dari kolom Depok itu. Hasilnya sama dengan `INDEX` dan dua `MATCH` di sub-bab 1.3.',
      ),

      h2('6. Di mana XLOOKUP dan XMATCH tersedia'),
      table(
        ['Aplikasi', '`XLOOKUP`', '`XMATCH`'],
        [
          ['Excel untuk Microsoft 365, 2021, 2024', 'Ada', 'Ada'],
          ['Excel 2016 dan 2019', 'Tidak ada', 'Tidak ada'],
          ['Google Sheets', 'Ada', 'Tidak tercantum di daftar fungsi'],
          ['LibreOffice Calc 24.8 ke atas', 'Ada', 'Ada'],
          ['LibreOffice Calc 24.2', 'Tidak ada, percobaan menghasilkan `#NAME?`', 'Tidak ada'],
        ],
        'Sumbernya catatan di dokumentasi XLOOKUP Microsoft, kolom versi di daftar fungsi Microsoft, daftar fungsi Google, dan catatan available since di bantuan LibreOffice',
      ),
      p(
        'Dokumentasi Microsoft menulis terang-terangan bahwa `XLOOKUP` tidak tersedia di Excel 2016 dan 2019, dan bahwa kamu bisa saja menerima workbook berisi `XLOOKUP` dari orang lain yang memakai versi lebih baru. Bantuan LibreOffice menyebut `XLOOKUP` dan `XMATCH` tersedia sejak LibreOffice 24.8. Itulah yang terjadi di awal sub-bab. Laptop kasir dengan LibreOffice 24.2 belum mengenal fungsi itu.',
      ),
      callout(
        'warning',
        'Periksa versi semua orang yang akan membuka file-mu',
        'Sebelum memakai `XLOOKUP` di file yang dipakai bersama, pastikan semua pemakainya memakai Excel 2021 atau lebih baru, Google Sheets, atau LibreOffice 24.8 atau lebih baru. Kalau tidak bisa dipastikan, `INDEX` dan `MATCH` berjalan di semua versi.',
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus', 'Hasil yang benar'],
        [
          [
            '`=XLOOKUP("Latte";Produk!$B$2:$B$8;Produk!$A$2:$A$8)`',
            'KP-03, lookup ke kiri tanpa `INDEX`',
          ],
          [
            '`=XLOOKUP(54000;Diskon!$A$2:$A$5;Diskon!$B$2:$B$5;0;-1)`',
            '5%, nilai berikutnya yang lebih kecil',
          ],
          [
            '`=XLOOKUP(54000;Diskon!$A$2:$A$5;Diskon!$B$2:$B$5;0;1)`',
            '10%, nilai berikutnya yang lebih besar',
          ],
          [
            '`=XLOOKUP("Bandung";Penjualan!$B$2:$B$8;Penjualan!$C$2:$C$8;"";0;-1)`',
            'Kode transaksi Bandung terakhir, yaitu KP-01 dengan spasi di belakang',
          ],
          [
            '`=XLOOKUP("KP-01";Ganda!$A$2:$A$4;Ganda!$B$2:$B$4;;0;-1)`',
            '18000, kemunculan terakhir dari kode ganda',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. Di 24.2.7 semuanya `#NAME?`',
      ),
      p(
        'Baris keempat memperlihatkan bahwa search_mode -1 tidak memperbaiki data. Transaksi Bandung terakhir di sheet Penjualan memang tercatat dengan spasi di belakang kodenya, sehingga hasil itu benar menurut data, tetapi akan gagal bila dipakai untuk lookup harga berikutnya tanpa `TRIM`. Baris kelima adalah alasan search_mode berguna untuk tabel riwayat harga, karena harga terbaru biasanya ditulis paling bawah.',
      ),

      h2('Rangkuman'),
      ul(
        '`XLOOKUP` memakai range cari dan range ambil terpisah, sehingga bisa mencari ke kiri dan tahan terhadap kolom yang disisipkan.',
        'Exact match adalah bawaan. Argumen keempat memberi pesan bila tidak ketemu, pengganti `IFNA`.',
        'match_mode -1 dan 1 menggantikan approximate match, dan tidak bergantung pada urutan tabel. match_mode 2 untuk wildcard.',
        'search_mode -1 mencari dari bawah, cocok untuk mengambil data terbaru.',
        'Di LibreOffice, `XLOOKUP` yang mengambil beberapa kolom harus dimasukkan sebagai array formula dengan `Ctrl+Shift+Enter`.',
        '`XLOOKUP` tidak ada di Excel 2016 dan 2019 serta LibreOffice sebelum 24.8. Periksa versi sebelum memakainya di file bersama.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina memutuskan memakai `XLOOKUP` di file internal yang hanya dibuka dirinya, dan `INDEX` dengan `MATCH` di file yang dibuka kasir. Untuk file internal, kolom Harga sheet Penjualan ditulis ulang.',
      ),
      code('text', `=XLOOKUP(TRIM(C2);Produk!$A$2:$A$8;Produk!$D$2:$D$8;"Kode tidak ada")`, {
        caption: 'Satu rumus menggantikan VLOOKUP, TRIM, dan IFNA',
      }),
      p(
        'Ia juga memindahkan catatan perubahan harga ke sheet Riwayat Harga yang dicatat dari atas ke bawah, setiap baris berisi kode dan harga baru. Untuk mengambil harga terbaru sebuah kode, ia memakai search_mode -1, seperti contoh sheet Ganda yang menghasilkan 18000 untuk KP-01. Riwayat lama tetap tersimpan, dan tidak ada yang perlu dihapus atau diurutkan.',
      ),
      p(
        'Untuk laptop kasir, Bu Rina menguji file-nya di LibreOffice 24.2 sebelum membagikannya. Semua `XLOOKUP` di sheet yang dibuka kasir diganti `INDEX` dan `MATCH`, dan sel uji yang tadinya `#NAME?` kembali menampilkan angka.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =XLOOKUP("KP-03";Produk!$A$2:$A$8;Produk!$D$2:$D$8)   ->  #NAME?   (LibreOffice 24.2.7)
        =XLOOKUP("KP-09";Produk!$A$2:$A$8;Produk!$D$2:$D$8)   ->  #N/A     (LibreOffice 25.8.7)
        `,
        { caption: 'Rumus yang sama, dua versi LibreOffice' },
      ),
      p(
        '`#NAME?` pada `XLOOKUP` yang ejaannya benar hampir pasti berarti versi aplikasinya belum mengenal fungsi itu. Periksa versi di menu About. `#N/A` berarti tidak ketemu dan argumen keempat tidak diisi. Hasil yang hanya berisi kolom pertama dari beberapa kolom yang diminta bukan error, tetapi tanda rumus perlu dimasukkan sebagai array formula di LibreOffice.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#NAME?` padahal ejaan benar',
            'Versi aplikasi belum punya `XLOOKUP`',
            'Perbarui aplikasi, atau pakai `INDEX` dan `MATCH`',
          ],
          ['`#N/A`', 'Tidak ketemu, argumen keempat kosong', 'Isi argumen keempat dengan pesan'],
          [
            'Hanya satu kolom dari beberapa yang diminta',
            'Diketik biasa di LibreOffice',
            'Pilih range hasil, lalu `Ctrl+Shift+Enter`',
          ],
          ['Wildcard tidak bekerja', 'match_mode bukan 2', 'Isi match_mode dengan 2'],
          [
            'Hasil binary search salah',
            'search_mode 2 atau -2 pada range tidak urut',
            'Pakai search_mode 1 atau -1',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `XLOOKUP` di file untuk semua orang',
            'Di komputer sendiri berjalan',
            'Pemakai Excel 2019 atau LibreOffice 24.2 melihat `#NAME?`',
          ],
          [
            'Menulis wildcard tanpa match_mode 2',
            'Di `VLOOKUP` wildcard langsung bekerja',
            'Tanda bintang tidak diperlakukan sebagai wildcard',
          ],
          [
            'Range cari dan range ambil beda panjang',
            'Keduanya mencakup data',
            'Bantuan Google menyebut ukuran range ambil sebaiknya sama dengan range cari',
          ],
          [
            'Memakai search_mode 2 supaya cepat',
            'Namanya binary search, terdengar lebih cepat',
            'Hasilnya tidak valid bila range tidak urut',
          ],
          [
            'Menulis argumen kelima tanpa titik koma pengganti argumen keempat',
            'Argumen keempat tidak dibutuhkan',
            'Angka match_mode terbaca sebagai pesan jika tidak ada',
          ],
        ],
      ),
      p(
        'Baris terakhir sering terjadi saat orang ingin match_mode -1 tetapi tidak butuh pesan. Tulis dua titik koma berturut-turut, seperti `;;-1`, atau isi argumen keempat dengan pesan sungguhan seperti contoh di bagian 3.',
      ),
      callout(
        'tip',
        'Mulai dari tiga argumen',
        'Untuk sebagian besar lookup, tiga argumen sudah cukup, yaitu yang dicari, range cari, dan range ambil. Tambahkan pesan tidak ketemu bila hasilnya dibaca orang, dan baru sentuh match_mode atau search_mode bila memang dibutuhkan.',
      ),

      references(
        {
          label: 'XLOOKUP function',
          href: 'https://support.microsoft.com/en-us/excel/functions/xlookup-function',
          source: 'Microsoft Support',
          note: 'Termasuk catatan bahwa XLOOKUP tidak ada di Excel 2016 dan 2019',
        },
        {
          label: 'XMATCH function',
          href: 'https://support.microsoft.com/en-us/excel/functions/xmatch-function',
          source: 'Microsoft Support',
        },
        {
          label: 'How to correct a #SPILL! error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-spill-error',
          source: 'Microsoft Support',
          note: 'Rumus yang menghasilkan beberapa nilai di Excel',
        },
        {
          label: 'XLOOKUP function',
          href: 'https://support.google.com/docs/answer/12405947',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'XLOOKUP Function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_xlookup.html',
          source: 'LibreOffice Help',
          note: 'Tersedia sejak LibreOffice 24.8',
        },
        {
          label: 'XMATCH Function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_xmatch.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Array Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060107.html',
          source: 'LibreOffice Help',
          note: 'Cara memasukkan array formula',
        },
      ),
    ],
  ),
  written(
    'lookup-banyak-syarat',
    'Lookup dengan Banyak Syarat',
    11,
    'Mencari data berdasarkan dua kunci sekaligus, seperti cabang dan kode menu, dengan kolom bantu, dengan perkalian syarat, atau dengan SUMIFS, dan memastikan kombinasinya benar-benar unik.',
    [
      p(
        'Kopi Pagi mencatat stok per cabang dalam satu tabel panjang. Setiap baris berisi cabang, kode menu, dan jumlah stok. Bu Rina ingin tahu stok KP-01 di Bogor. Kode KP-01 muncul tiga kali, sekali per cabang, dan Bogor juga muncul dua kali. Tidak ada satu kolom pun yang bisa dijadikan kunci, karena yang unik adalah pasangan cabang dan kode.',
      ),
      p(
        'Semua fungsi lookup di sub-bab sebelumnya mencari satu kunci di satu kolom. Untuk dua kunci, ada tiga cara. Gabungkan kedua kunci menjadi satu kolom bantu, ubah kedua syarat menjadi deretan angka 1 dan 0 lalu cari angka 1, atau pakai `SUMIFS` bila yang dicari berupa angka. Ketiganya dibahas di sini, beserta pemeriksaan yang sering terlupa, yaitu memastikan pasangannya memang hanya muncul sekali.',
      ),
      table(
        ['Baris', 'A Cabang', 'B Kode', 'C Stok', 'D Kunci'],
        [
          ['2', 'Bandung', 'KP-01', '12', 'Bandung|KP-01'],
          ['3', 'Bogor', 'KP-01', '8', 'Bogor|KP-01'],
          ['4', 'Depok', 'KP-01', '20', 'Depok|KP-01'],
          ['5', 'Bandung', 'TH-01', '5', 'Bandung|TH-01'],
          ['6', 'Bogor', 'TH-01', '15', 'Bogor|TH-01'],
        ],
        'Sheet Stok. Kolom D berisi rumus `=A2&"|"&B2` yang disalin ke bawah',
      ),

      terms(
        {
          term: 'composite key (kunci gabungan)',
          meaning:
            'Kunci yang terdiri dari beberapa kolom sekaligus, karena tidak ada satu kolom yang unik sendirian. Di sheet Stok, pasangan cabang dan kode adalah kunci gabungan.',
        },
        {
          term: 'helper column (kolom bantu)',
          meaning:
            'Kolom tambahan yang isinya dihitung dengan rumus untuk memudahkan rumus lain. Kolom Kunci di sheet Stok menyambung cabang dan kode dengan `&` dari sub-bab 4.3 Spreadsheet Dasar, sehingga dua kunci menjadi satu. Isinya terlihat langsung di sheet, seperti Bogor|KP-01, sehingga orang lain bisa memeriksa kuncinya tanpa membongkar rumus.',
        },
        {
          term: 'pemisah di kunci gabungan',
          meaning:
            'Karakter di antara bagian kunci gabungan, seperti tanda garis tegak `|`. Tanpa pemisah, dua pasangan berbeda bisa menghasilkan teks yang sama, misalnya `A1` dan `23` dengan `A12` dan `3`, yang sama-sama menjadi `A123`.',
        },
        {
          term: 'perkalian syarat',
          meaning:
            'Teknik dari sub-bab 3.6 Spreadsheet Dasar. Setiap perbandingan menghasilkan deretan BENAR dan SALAH, dan mengalikan dua deretan menghasilkan 1 hanya di baris yang memenuhi keduanya. Lookup lalu mencari angka 1 di deretan itu.',
        },
        {
          term: 'SUMIFS sebagai lookup',
          meaning:
            'Bila kombinasi kunci dijamin unik dan yang dicari berupa angka, menjumlah baris yang memenuhi semua syarat sama dengan mengambil satu-satunya angka itu. Kelemahannya, kombinasi yang tidak ada menghasilkan 0, bukan pesan error.',
        },
      ),

      h2('1. Kolom bantu kunci gabungan'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=Stok!D3`', 'Bogor|KP-01', 'Isi kolom bantu baris 3'],
          [
            '`=INDEX(Stok!$C$2:$C$6;MATCH("Bogor|KP-01";Stok!$D$2:$D$6;0))`',
            '8',
            'Cari kunci gabungan di kolom bantu',
          ],
          [
            '`=INDEX(Stok!$C$2:$C$6;MATCH("Bogor"&"|"&"KP-01";Stok!$D$2:$D$6;0))`',
            '8',
            'Kunci dirakit di dalam rumus, cara yang dipakai bila cabang dan kode ada di dua sel',
          ],
          ['`=XLOOKUP("Bogor|KP-01";Stok!$D$2:$D$6;Stok!$C$2:$C$6)`', '8', 'Sama dengan XLOOKUP'],
          [
            '`=XLOOKUP("Depok|TH-01";Stok!$D$2:$D$6;Stok!$C$2:$C$6;"belum ada")`',
            'belum ada',
            'Depok belum punya baris TH-01',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. Di 24.2.7 baris XLOOKUP menghasilkan `#NAME?`, baris lainnya sama',
      ),
      p(
        'Kolom bantu adalah cara paling mudah dipahami dan berjalan di semua aplikasi dan versi. Setelah kunci gabungan ada, masalahnya kembali menjadi lookup satu kunci biasa. Untuk mencari dari dua sel isian, misalnya cabang di `G1` dan kode di `G2`, rakit kuncinya dengan cara yang sama persis seperti kolom bantu, yaitu `G1&"|"&G2`. Pemisah di rumus dan di kolom bantu harus sama. Kalau kolom bantu memakai garis tegak, rumus pencari juga memakai garis tegak.',
      ),
      p(
        'Kekurangannya, kolom bantu menambah satu kolom yang harus ikut disalin setiap kali baris baru ditambahkan. Banyak orang meletakkannya di ujung kanan tabel dan memberi judul yang jelas, supaya tidak terhapus karena dikira kolom sisa.',
      ),

      h2('2. Tanpa kolom bantu, dengan perkalian syarat'),
      code(
        'text',
        `=INDEX(Stok!$C$2:$C$6;MATCH(1;(Stok!$A$2:$A$6="Bogor")*(Stok!$B$2:$B$6="KP-01");0))`,
        {
          caption:
            'Hasilnya 8. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7, diketik sebagai rumus biasa',
        },
      ),
      steps(
        {
          title: 'Syarat cabang',
          body: '`Stok!$A$2:$A$6="Bogor"` menghasilkan deretan SALAH, BENAR, SALAH, SALAH, BENAR untuk baris 2 sampai 6.',
        },
        {
          title: 'Syarat kode',
          body: '`Stok!$B$2:$B$6="KP-01"` menghasilkan BENAR, BENAR, BENAR, SALAH, SALAH.',
        },
        {
          title: 'Kalikan',
          body: 'Mengalikan keduanya mengubah BENAR menjadi 1 dan SALAH menjadi 0, lalu mengalikan per baris. Hasilnya 0, 1, 0, 0, 0. Hanya baris 3 yang memenuhi kedua syarat.',
        },
        {
          title: 'Cari angka 1',
          body: '`MATCH(1;...;0)` menemukan angka 1 di posisi 2, dan `INDEX` mengambil isi kedua kolom Stok, yaitu 8.',
        },
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=XLOOKUP(1;(Stok!$A$2:$A$6="Bogor")*(Stok!$B$2:$B$6="KP-01");Stok!$C$2:$C$6)`',
            '8',
            'Teknik yang sama dengan XLOOKUP',
          ],
          [
            '`=SUMPRODUCT((Stok!$A$2:$A$6="Bogor")*(Stok!$B$2:$B$6="KP-01")*Stok!$C$2:$C$6)`',
            '8',
            'SUMPRODUCT dari sub-bab 3.6 Spreadsheet Dasar',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. `SUMPRODUCT` juga di 24.2.7',
      ),
      p(
        'Dalam percobaan di LibreOffice, rumus `INDEX` dan `MATCH` dengan perkalian syarat berjalan sebagai rumus biasa, dan memberi hasil yang sama bila dimasukkan sebagai array formula. Di Excel, halaman Microsoft tentang `#N/A` menyebut rumus array di versi yang belum mendukung dynamic array harus dimasukkan sebagai legacy array formula dengan `Ctrl+Shift+Enter`. Kalau file-mu dibuka di Excel lama dan hasilnya aneh, itulah yang pertama diperiksa.',
      ),

      h2('3. SUMIFS sebagai lookup angka'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=SUMIFS(Stok!$C$2:$C$6;Stok!$A$2:$A$6;"Bogor";Stok!$B$2:$B$6;"KP-01")`',
            '8',
            'Satu-satunya baris yang cocok',
          ],
          [
            '`=SUMIFS(Stok!$C$2:$C$6;Stok!$A$2:$A$6;"Depok";Stok!$B$2:$B$6;"TH-01")`',
            '0',
            'Tidak ada baris yang cocok, tetapi hasilnya 0',
          ],
          [
            '`=COUNTIFS(Stok!$A$2:$A$6;"Bogor";Stok!$B$2:$B$6;"KP-01")`',
            '1',
            'Pemeriksa, pasangan ini muncul tepat sekali',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        '`SUMIFS` dari sub-bab 3.5 Spreadsheet Dasar adalah cara paling pendek dan berjalan di semua versi, tetapi punya dua batas. Ia hanya untuk angka, karena menjumlah teks tidak bermakna. Lalu kombinasi yang tidak ada menghasilkan 0, sehingga Depok terlihat punya stok TH-01 sebanyak 0, padahal belum pernah dicatat. Untuk stok, perbedaan antara nol dan belum dicatat bisa penting. Pasangkan dengan `COUNTIFS` bila perbedaan itu perlu terlihat.',
      ),

      h2('4. Huruf besar kecil membedakan hasil'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=SUMIFS(Stok!$C$2:$C$6;Stok!$A$2:$A$6;"bogor";Stok!$B$2:$B$6;"KP-01")`', '8'],
          [
            '`=INDEX(Stok!$C$2:$C$6;MATCH(1;(Stok!$A$2:$A$6="bogor")*(Stok!$B$2:$B$6="KP-01");0))`',
            '`#N/A`',
          ],
          [
            '`=XLOOKUP(1;(Stok!$A$2:$A$6="bogor")*(Stok!$B$2:$B$6="KP-01");Stok!$C$2:$C$6;"tidak ada")`',
            'tidak ada',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. Dua baris pertama juga di 24.2.7',
      ),
      p(
        'Ini temuan yang sama dengan sub-bab 3.4 dan 3.6 Spreadsheet Dasar. `SUMIFS` dan `COUNTIFS` tidak membedakan huruf besar kecil, sedangkan perbandingan dengan tanda sama dengan di dokumen LibreOffice baru membedakannya. Kalau kunci diketik orang dengan huruf yang tidak seragam, cara perkalian syarat bisa gagal untuk data yang sebenarnya ada. Seragamkan dulu datanya dengan `TRIM` dan `PROPER` dari sub-bab 4.2 Spreadsheet Dasar, atau pakai kolom bantu dengan `MATCH` yang tidak membedakan huruf besar kecil.',
      ),

      h2('5. Memastikan kombinasinya unik'),
      table(
        ['Baris', 'A Cabang', 'B Kode', 'C Stok'],
        [
          ['2', 'Bandung', 'KP-01', '12'],
          ['3', 'Bogor', 'KP-01', '8'],
          ['4', 'Depok', 'KP-01', '20'],
          ['5', 'Bogor', 'KP-01', '3'],
        ],
        'Sheet Stok2, dengan Bogor KP-01 tercatat dua kali karena stok masuk dicatat sebagai baris baru',
      ),
      table(
        ['Rumus', 'Hasil', 'Yang terjadi'],
        [
          [
            '`=COUNTIFS(Stok2!$A$2:$A$5;"Bogor";Stok2!$B$2:$B$5;"KP-01")`',
            '2',
            'Pasangan ini tidak unik',
          ],
          [
            '`=INDEX(Stok2!$C$2:$C$5;MATCH(1;(Stok2!$A$2:$A$5="Bogor")*(Stok2!$B$2:$B$5="KP-01");0))`',
            '8',
            'Yang pertama saja',
          ],
          [
            '`=XLOOKUP(1;(Stok2!$A$2:$A$5="Bogor")*(Stok2!$B$2:$B$5="KP-01");Stok2!$C$2:$C$5;"";0;-1)`',
            '3',
            'Yang terakhir saja',
          ],
          [
            '`=SUMIFS(Stok2!$C$2:$C$5;Stok2!$A$2:$A$5;"Bogor";Stok2!$B$2:$B$5;"KP-01")`',
            '11',
            'Keduanya dijumlah',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. Di 24.2.7 baris XLOOKUP menghasilkan `#NAME?`',
      ),
      p(
        'Tiga rumus memberi tiga jawaban, 8, 3, dan 11, dan ketiganya benar menurut caranya sendiri. Mana yang dimaksud tergantung arti datanya. Kalau setiap baris adalah stok masuk, jawabannya 11. Kalau setiap baris adalah hasil hitung stok dan yang terbaru di bawah, jawabannya 3. Tidak ada rumus yang bisa memutuskan arti data untukmu. Karena itu, sebelum memakai lookup banyak syarat, hitung dulu dengan `COUNTIFS` apakah pasangannya memang muncul sekali.',
      ),

      h2('6. Langkah demi langkah memilih teknik'),
      table(
        ['Teknik', 'LibreOffice 25.8', 'LibreOffice 24.2', 'Kombinasi yang tidak ada'],
        [
          ['Kolom bantu dengan `INDEX` dan `MATCH`', '8', '8', '`#N/A`'],
          ['Perkalian syarat dengan `INDEX` dan `MATCH`', '8', '8', '`#N/A`'],
          ['`SUMIFS`', '8', '8', '0, tanpa tanda apa pun'],
          ['Perkalian syarat dengan `XLOOKUP`', '8', '`#VALUE!`', 'Pesan dari argumen keempat'],
          ['Kolom bantu dengan `XLOOKUP`', '8', '`#NAME?`', 'Pesan dari argumen keempat'],
        ],
        'Mencari stok Bogor KP-01. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      steps(
        {
          title: 'Periksa versi pemakai file',
          body: 'Bila ada yang memakai LibreOffice 24.2 atau Excel lama, coret dua baris `XLOOKUP`. Di 24.2, `XLOOKUP` dengan perkalian syarat bahkan memberi `#VALUE!`, bukan `#NAME?`, sehingga penyebabnya lebih sulit ditebak.',
        },
        {
          title: 'Periksa jenis hasil',
          body: 'Bila yang diambil berupa teks, seperti nama pemasok, `SUMIFS` tidak bisa dipakai karena hanya menjumlah angka.',
        },
        {
          title: 'Periksa arti kombinasi kosong',
          body: 'Bila kombinasi yang tidak ada harus terlihat sebagai masalah, hindari `SUMIFS`, karena 0 tidak bisa dibedakan dari stok yang memang habis.',
        },
        {
          title: 'Pilih yang paling mudah dibaca',
          body: 'Di antara teknik yang lolos, kolom bantu paling mudah diperiksa orang lain, karena kuncinya terlihat langsung di sheet.',
        },
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus', 'Hasil yang benar'],
        [
          [
            '`=SUMIFS(Stok!$C$2:$C$6;Stok!$A$2:$A$6;"Depok";Stok!$B$2:$B$6;"TH-01")`',
            '0, walau kombinasi ini tidak ada di sheet Stok',
          ],
          [
            '`=SUMIFS(Stok!$C$2:$C$6;Stok!$A$2:$A$6;"bogor";Stok!$B$2:$B$6;"KP-01")`',
            '8, karena `SUMIFS` tidak membedakan huruf besar kecil',
          ],
          ['`=COUNTIFS(Stok!$A$2:$A$6;"Bogor";Stok!$B$2:$B$6;"KP-01")`', '1, kombinasinya unik'],
          ['`=SUMPRODUCT((Stok!$A$2:$A$6="Bogor")*(Stok!$B$2:$B$6="KP-01")*Stok!$C$2:$C$6)`', '8'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris pertama dan kedua menjelaskan kenapa `SUMIFS` nyaman tetapi berisiko. Kombinasi yang tidak ada diam-diam menjadi 0, dan bogor huruf kecil diam-diam dianggap Bogor. Keduanya bisa jadi yang kamu inginkan, tetapi pastikan itu keputusan, bukan kebetulan. Baris ketiga adalah pemeriksaan yang perlu dijalankan sebelum memakai teknik apa pun, karena semua teknik di sub-bab ini menganggap kombinasinya unik.',
      ),

      h2('Rangkuman'),
      ul(
        'Bila tidak ada satu kolom yang unik, pakai kunci gabungan dari beberapa kolom.',
        'Kolom bantu dengan pemisah adalah cara paling mudah dan berjalan di semua versi.',
        'Perkalian syarat menghasilkan 1 hanya di baris yang memenuhi semua syarat, lalu cari angka 1 dengan `MATCH` atau `XLOOKUP`.',
        '`SUMIFS` cocok untuk angka bila kombinasinya unik, tetapi menghasilkan 0 untuk kombinasi yang tidak ada.',
        'Perbandingan `=` di LibreOffice membedakan huruf besar kecil, sedangkan `SUMIFS` dan `MATCH` tidak.',
        'Periksa keunikan pasangan dengan `COUNTIFS` sebelum memercayai hasil lookup.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina membuat sheet Restok berisi tiga kolom isian, yaitu cabang, kode, dan jumlah yang ingin dipesan, lalu dua kolom rumus.',
      ),
      code(
        'text',
        `
        D2   =IFNA(INDEX(Stok!$C$2:$C$6;MATCH(A2&"|"&B2;Stok!$D$2:$D$6;0));"belum dicatat")
        E2   =COUNTIFS(Stok!$A$2:$A$6;A2;Stok!$B$2:$B$6;B2)
        `,
        {
          caption: 'D2 mengambil stok saat ini, E2 memeriksa bahwa pasangannya muncul tepat sekali',
        },
      ),
      p(
        'Ia sengaja memakai kolom bantu dan `INDEX` dengan `MATCH`, karena file ini dibuka di laptop kasir dengan LibreOffice 24.2 yang belum punya `XLOOKUP`. Kolom E adalah pemeriksa. Angka 1 berarti aman. Angka 0 berarti stoknya belum pernah dicatat, cocok dengan pesan belum dicatat di kolom D. Angka 2 atau lebih berarti ada catatan ganda yang harus dibereskan di sheet Stok sebelum angka di kolom D boleh dipercaya. Ia menambahkan aturan sederhana untuk tim, yaitu satu cabang dan satu kode hanya boleh punya satu baris di sheet Stok, dan stok masuk diubah di baris itu.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =INDEX(Stok!$C$2:$C$6;MATCH(1;(Stok!$A$2:$A$6="bogor")*(Stok!$B$2:$B$6="KP-01");0))   ->  #N/A
        =SUMIFS(Stok!$C$2:$C$6;Stok!$A$2:$A$6;"Depok";Stok!$B$2:$B$6;"TH-01")                   ->  0
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        'Baris pertama terlihat seperti data yang tidak ada, padahal penyebabnya huruf kecil pada kata bogor. Baris kedua tidak terlihat seperti error sama sekali. Keduanya hanya ketahuan bila kamu membandingkan dengan cara kedua, misalnya `COUNTIFS`, yang tidak membedakan huruf besar kecil dan menghitung berapa kali pasangan itu muncul.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#N/A` dari perkalian syarat',
            'Huruf besar kecil berbeda, atau ada spasi',
            'Seragamkan data, atau pakai kolom bantu dengan `MATCH`',
          ],
          [
            '`#N/A` dari kolom bantu',
            'Pemisah di rumus berbeda dengan di kolom bantu',
            'Pakai pemisah yang sama',
          ],
          ['0 dari `SUMIFS`', 'Kombinasi belum dicatat', 'Periksa dengan `COUNTIFS`'],
          [
            'Angka yang lebih besar dari seharusnya',
            'Pasangan muncul lebih dari sekali dan dijumlah',
            'Periksa dengan `COUNTIFS`, rapikan data',
          ],
          [
            'Hasil aneh di Excel lama',
            'Rumus array tidak dimasukkan dengan `Ctrl+Shift+Enter`',
            'Masukkan sebagai array formula, atau pakai kolom bantu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyambung kunci tanpa pemisah',
            'Hasilnya terlihat unik',
            'Dua pasangan berbeda bisa menghasilkan teks yang sama',
          ],
          [
            'Memakai `SUMIFS` untuk mengambil teks',
            'Rumusnya sudah dipakai untuk angka',
            '`SUMIFS` hanya menjumlah angka',
          ],
          [
            'Menganggap 0 dari `SUMIFS` sebagai stok kosong',
            'Angkanya masuk akal',
            'Bisa berarti kombinasinya belum pernah dicatat',
          ],
          [
            'Tidak memeriksa keunikan pasangan',
            'Lookup memberi satu jawaban',
            'Bila ada dua baris, jawabannya hanya salah satu',
          ],
          [
            'Lupa menyalin kolom bantu untuk baris baru',
            'Baris baru sudah berisi cabang dan kode',
            'Kunci gabungannya kosong, dan baris baru tidak pernah ketemu',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir sering terjadi karena baris baru diketik di bawah data tanpa menyalin rumus kolom bantu. Biasakan menyalin seluruh baris terakhir, termasuk kolom bantunya, lalu mengganti isinya. Di LibreOffice, ingat juga temuan sub-bab 2.5 Spreadsheet Dasar bahwa database range tidak membesar sendiri saat diketik di bawahnya, jadi periksa range rumus lookup setiap kali menambah baris.',
      ),
      callout(
        'tip',
        'Satu pemeriksa untuk setiap lookup banyak syarat',
        'Letakkan `COUNTIFS` dengan syarat yang sama di sebelah setiap lookup banyak syarat. Selama hasilnya 1, lookup-mu bisa dipercaya.',
      ),

      references(
        {
          label: 'Look up values with VLOOKUP, INDEX, or MATCH',
          href: 'https://support.microsoft.com/en-us/excel/look-up-values-with-vlookup-index-or-match',
          source: 'Microsoft Support',
        },
        {
          label: 'SUMIFS function',
          href: 'https://support.microsoft.com/en-us/excel/functions/sumifs-function',
          source: 'Microsoft Support',
        },
        {
          label: 'How to correct a #N/A error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-n-a-error',
          source: 'Microsoft Support',
          note: 'Catatan tentang legacy array formula',
        },
        {
          label: 'XLOOKUP function',
          href: 'https://support.google.com/docs/answer/12405947',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Array Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060107.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'memilih-lookup',
    'Memilih Fungsi Lookup dan Melacak Hasil yang Tidak Ketemu',
    11,
    'Memilih antara VLOOKUP, INDEX dan MATCH, XLOOKUP, dan SUMIFS berdasarkan kebutuhan dan versi aplikasi, lalu melacak penyebab hasil yang tidak ketemu satu per satu, dari tipe data sampai kunci ganda.',
    [
      p(
        'Laporan bulanan Bu Rina sudah memakai lookup di mana-mana, dan setiap awal bulan selalu ada beberapa sel `#N/A`. Kadang karena kasir salah ketik kode, kadang karena data dari aplikasi lain, kadang karena hal yang sampai sekarang belum ia pahami. Ia ingin dua hal, yaitu aturan sederhana untuk memilih fungsi lookup, dan prosedur tetap untuk melacak setiap `#N/A`.',
      ),
      p(
        'Sub-bab penutup ini merangkum Bab 1 dari dua arah. Bagian pertama membandingkan fungsi lookup berdasarkan apa yang kamu butuhkan dan siapa yang akan membuka file-nya. Bagian kedua membedah penyebab `#N/A` yang belum dibahas, terutama kunci angka yang tersimpan sebagai teks dan kunci yang muncul dua kali.',
      ),

      terms(
        {
          term: '#N/A',
          meaning:
            'Nilai error yang berarti tidak tersedia. Halaman Microsoft menyebut `#N/A` umumnya berarti rumus tidak bisa menemukan yang diminta. Pada lookup, artinya kunci tidak ditemukan.',
        },
        {
          term: 'ISNA dan IFNA',
          meaning:
            '`ISNA` menghasilkan BENAR bila nilainya `#N/A`. `IFNA` mengganti `#N/A` dengan nilai lain. Keduanya hanya bereaksi pada `#N/A`, sehingga error lain tetap terlihat, seperti dibahas di sub-bab 3.3 Spreadsheet Dasar.',
        },
        {
          term: 'tipe data kunci',
          meaning:
            'Angka 102 dan teks 102 terlihat sama tetapi berbeda jenis, seperti di sub-bab 1.2 Spreadsheet Dasar. Halaman Microsoft tentang `#N/A` menyebut nilai yang dicari dan data sumber yang berbeda tipe sebagai salah satu penyebab.',
        },
        {
          term: 'duplicate key (kunci ganda)',
          meaning:
            'Kunci yang muncul lebih dari sekali di kolom cari. Bantuan Google menulis bahwa bila ada beberapa yang cocok, `VLOOKUP` mengembalikan nilai dari yang pertama ditemukan.',
        },
        {
          term: 'fungsi cadangan',
          meaning:
            'Fungsi yang dipakai karena berjalan di versi lama, walau ada fungsi yang lebih baru. `INDEX` dengan `MATCH` adalah cadangan untuk `XLOOKUP`. Dalam percobaan sub-bab 1.5, `INDEX` dan `MATCH` memberi hasil yang sama di LibreOffice 25.8 dan 24.2, sedangkan `XLOOKUP` gagal di 24.2.',
        },
      ),

      h2('1. Memilih fungsi lookup'),
      table(
        ['Kebutuhan', '`VLOOKUP`', '`INDEX` dan `MATCH`', '`XLOOKUP`', '`SUMIFS`'],
        [
          [
            'Berjalan di semua versi',
            'Ya',
            'Ya',
            'Excel 2021, Google Sheets, LibreOffice 24.8 ke atas',
            'Ya',
          ],
          [
            'Exact match tanpa ditulis',
            'Tidak, wajib `FALSE()`',
            'Tidak, wajib 0',
            'Ya',
            'Tidak relevan',
          ],
          ['Mengambil ke kiri', 'Tidak', 'Ya', 'Ya', 'Tidak relevan'],
          ['Tahan kolom disisipkan', 'Tidak', 'Ya', 'Ya', 'Ya'],
          ['Pesan bila tidak ketemu', 'Lewat `IFNA`', 'Lewat `IFNA`', 'Argumen keempat', 'Hasil 0'],
          ['Mencari dari bawah', 'Tidak', 'Tidak', 'search_mode -1', 'Tidak'],
          [
            'Dua kunci sekaligus',
            'Dengan kolom bantu',
            'Kolom bantu atau perkalian syarat',
            'Kolom bantu atau perkalian syarat',
            'Ya, untuk angka',
          ],
          ['Mengambil teks', 'Ya', 'Ya', 'Ya', 'Tidak'],
        ],
        'Rangkuman sub-bab 1.1 sampai 1.5. Ketersediaan XLOOKUP dari dokumentasi resmi masing-masing aplikasi',
      ),
      p('Dari tabel itu, aturan praktisnya bisa diringkas menjadi tiga pertanyaan.'),
      steps(
        {
          title: 'Siapa yang membuka file ini?',
          body: 'Kalau ada yang memakai Excel 2019 atau lebih lama, atau LibreOffice sebelum 24.8, jangan pakai `XLOOKUP`. Pakai `INDEX` dan `MATCH`.',
        },
        {
          title: 'Apakah kolom yang diambil ada di kiri, atau tabelnya sering diubah?',
          body: 'Kalau ya, hindari `VLOOKUP`. Pakai `XLOOKUP` bila versi mengizinkan, atau `INDEX` dan `MATCH`.',
        },
        {
          title: 'Apakah yang dicari angka dengan beberapa syarat?',
          body: '`SUMIFS` adalah yang paling pendek, asalkan kombinasinya unik dan hasil 0 untuk data yang belum ada bisa diterima.',
        },
      ),
      p(
        '`VLOOKUP` tetap layak dipakai untuk tabel kecil yang stabil dengan kunci di kolom paling kiri, dan karena ia yang paling dikenal, rumusnya paling mudah dibaca rekan kerja. Yang penting bukan fungsi mana yang paling modern, tetapi apakah rumusnya benar di semua komputer yang membukanya.',
      ),

      h2('2. Membedakan tidak ketemu dari error lain'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=ISNA(VLOOKUP("KP-09";Produk!$A$2:$E$8;4;FALSE()))`',
            'BENAR',
            'Errornya memang `#N/A`',
          ],
          [
            '`=ERROR.TYPE(VLOOKUP("KP-09";Produk!$A$2:$E$8;4;FALSE()))`',
            '7',
            'Nomor 7 untuk `#N/A`',
          ],
          [
            '`=IFNA(VLOOKUP("KP-09";Produk!$A$2:$E$8;4;FALSE());"Kode tidak ada")`',
            'Kode tidak ada',
            'Hanya `#N/A` yang diganti',
          ],
          [
            '`=IFNA(VLOOKUP("KP-03";Produk!$A$2:$E$8;6;FALSE());"Kode tidak ada")`',
            '`Err:502`',
            'Nomor kolom salah tetap terlihat',
          ],
          [
            '`=IFERROR(VLOOKUP("KP-03";Produk!$A$2:$E$8;6;FALSE());"Kode tidak ada")`',
            'Kode tidak ada',
            'Pesan yang menyesatkan, kodenya ada',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dua baris terakhir adalah alasan memakai `IFNA` untuk lookup. Dengan `IFERROR`, nomor kolom yang salah menghasilkan pesan Kode tidak ada untuk KP-03 yang jelas ada di tabel, dan kamu akan mencari masalah di tempat yang salah. Dengan `IFNA`, error lain tetap muncul dan langsung menunjuk ke rumusnya. `ERROR.TYPE` dari sub-bab 2.7 Spreadsheet Dasar memberi nomor 7 untuk `#N/A`, sama di ketiga aplikasi.',
      ),

      h2('3. Kunci angka dan kunci teks'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=ISNUMBER(KodeAngka!A3)`',
            'BENAR',
            'Sheet KodeAngka menyimpan kode 101 sampai 103 sebagai angka',
          ],
          [
            '`=ISTEXT(KodeTeks!A3)`',
            'BENAR',
            'Sheet KodeTeks menyimpan kode yang sama sebagai teks',
          ],
          [
            '`=VLOOKUP(102;KodeAngka!$A$2:$B$4;2;FALSE())`',
            'Americano',
            'Angka dicari di kolom angka',
          ],
          [
            '`=VLOOKUP("102";KodeAngka!$A$2:$B$4;2;FALSE())`',
            'Americano',
            'Teks dicari di kolom angka, tetap ketemu di LibreOffice',
          ],
          [
            '`=VLOOKUP(101;KodeTeks!$A$2:$B$4;2;FALSE())`',
            '`#N/A`',
            'Angka dicari di kolom teks, tidak ketemu',
          ],
          [
            '`=VLOOKUP(101&"";KodeTeks!$A$2:$B$4;2;FALSE())`',
            'Kopi susu',
            'Angka diubah menjadi teks dulu',
          ],
          [
            '`=VLOOKUP(VALUE("102");KodeAngka!$A$2:$B$4;2;FALSE())`',
            'Americano',
            'Teks diubah menjadi angka dulu',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Hasilnya tidak simetris. Di LibreOffice, teks 102 yang dicari di kolom angka tetap ketemu, tetapi angka 101 yang dicari di kolom teks tidak. Bantuan LibreOffice untuk `VLOOKUP` menyebut teks kriteria pencarian lebih dulu dicoba diubah menjadi angka, dan bila berhasil, pencocokannya menjadi pencocokan angka, yang cocok dengan hasil percobaan ini. Untuk Excel, halaman Microsoft tentang `#N/A` menyebut nilai yang dicari dan data sumber yang berbeda tipe sebagai penyebab, dan dokumentasi `VLOOKUP` menyarankan agar angka dan tanggal di kolom pertama tidak disimpan sebagai teks.',
      ),
      p(
        'Jangan mengandalkan perilaku khusus satu aplikasi. Samakan tipenya dengan sengaja, memakai `&""` untuk mengubah angka menjadi teks atau `VALUE` untuk sebaliknya, seperti di sub-bab 4.3 dan 4.4 Spreadsheet Dasar. Lebih baik lagi, perbaiki kolom sumbernya supaya semua kode bertipe sama.',
      ),

      h2('4. Kunci ganda'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=COUNTIF(Ganda!$A$2:$A$4;"KP-01")`', '2', 'KP-01 tercatat dua kali'],
          ['`=VLOOKUP("KP-01";Ganda!$A$2:$C$4;2;FALSE())`', '17000', 'Yang pertama, harga lama'],
          ['`=MATCH("KP-01";Ganda!$A$2:$A$4;0)`', '1', 'Posisi yang pertama'],
          [
            '`=XLOOKUP("KP-01";Ganda!$A$2:$A$4;Ganda!$B$2:$B$4;;0;-1)`',
            '18000',
            'Yang terakhir, harga baru',
          ],
          ['`=COUNTIF(Produk!$A$2:$A$8;"KP-09")`', '0', 'KP-09 memang tidak ada sama sekali'],
        ],
        'Sheet Ganda berisi KP-01 harga 17000, KP-02 harga 15000, dan KP-01 harga 18000. Dihitung di LibreOffice Calc 25.8.7. Baris XLOOKUP tidak ada di 24.2.7',
      ),
      p(
        'Kunci ganda tidak pernah menghasilkan error. Lookup diam-diam mengambil salah satunya, dan harga lama 17000 dipakai untuk semua nota. `COUNTIF` adalah alat pertama untuk dua masalah yang berlawanan. Hasil 0 membuktikan kunci memang tidak ada, sehingga `#N/A` disebabkan salah ketik di nota. Hasil lebih dari 1 membuktikan kunci ganda, sehingga hasil lookup tidak bisa dipercaya sampai datanya dirapikan.',
      ),

      h2('5. Langkah demi langkah menelusuri hasil tidak ketemu'),
      p(
        'Saat lookup memberi `#N/A`, jangan langsung membungkusnya dengan `IFNA`. Telusuri dulu penyebabnya, karena pesan Kode tidak ada untuk kode yang sebenarnya ada adalah kesalahan yang lebih buruk daripada error. Berikut urutan pemeriksaan untuk transaksi baris 8 sheet Penjualan, yang kodenya tampak KP-01.',
      ),
      steps(
        {
          title: 'Apakah kuncinya memang ada',
          body: '`=COUNTIF(Produk!$A$2:$A$8;"KP-01")` di sel bantu. Hasil lebih dari 0 berarti kodenya ada di tabel, dan masalahnya di sisi yang dicari.',
        },
        {
          title: 'Apakah panjangnya wajar',
          body: '`=LEN(Penjualan!C8)` menghasilkan 6, padahal KP-01 hanya 5 karakter. Ada karakter tambahan yang tidak terlihat.',
        },
        {
          title: 'Bandingkan langsung',
          body: '`=Penjualan!C8="KP-01"` menghasilkan SALAH, bukti bahwa isi sel itu bukan KP-01 yang sama.',
        },
        {
          title: 'Coba dengan TRIM',
          body: '`=IFNA(VLOOKUP(TRIM(Penjualan!C8);Produk!$A$2:$E$8;4;FALSE());"Kode tidak ada")` menghasilkan 18000. Penyebabnya spasi di belakang kode.',
        },
      ),
      p(
        'Untuk kunci berupa angka, langkah kedua diganti `ISNUMBER` dan `ISTEXT`. Dalam percobaan, `=ISNUMBER(KodeAngka!A3)` menghasilkan BENAR dan `=ISTEXT(KodeTeks!A3)` juga BENAR, sehingga dua tabel yang tampak sama ternyata menyimpan jenis data yang berbeda, seperti dibahas di bagian 3.',
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus', 'Hasil yang benar'],
        [
          [
            '`=IFERROR(VLOOKUP("KP-03";Produk!$A$2:$E$8;6;FALSE());"Kode tidak ada")`',
            'Kode tidak ada, padahal kodenya ada dan yang salah nomor kolomnya',
          ],
          [
            '`=IFNA(VLOOKUP("KP-03";Produk!$A$2:$E$8;6;FALSE());"Kode tidak ada")`',
            '`Err:502`, kesalahan nomor kolom tetap terlihat',
          ],
          [
            '`=VLOOKUP(101;KodeTeks!$A$2:$B$4;2;FALSE())`',
            '`#N/A`, angka dicari di kolom berisi teks',
          ],
          [
            '`=VLOOKUP(101&"";KodeTeks!$A$2:$B$4;2;FALSE())`',
            'Kopi susu, angka diubah menjadi teks lebih dulu',
          ],
          ['`=ERROR.TYPE(VLOOKUP("KP-09";Produk!$A$2:$E$8;4;FALSE()))`', '7, nomor untuk `#N/A`'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dua baris pertama adalah inti sub-bab ini dalam bentuk paling singkat. Rumus yang sama, dengan pembungkus yang berbeda, memberi pesan yang menyesatkan atau error yang jujur. Pilih `IFNA` untuk lookup, dan biarkan error lain tetap tampil supaya kesalahan rumus tidak tersembunyi di balik pesan yang terdengar wajar.',
      ),

      h2('Rangkuman'),
      ul(
        'Pilih fungsi berdasarkan versi aplikasi pemakai, arah pengambilan, dan seberapa sering tabel berubah.',
        '`INDEX` dan `MATCH` adalah pilihan yang aman untuk file yang dibuka di banyak versi.',
        'Pakai `IFNA`, bukan `IFERROR`, supaya error selain tidak ketemu tetap terlihat.',
        'Kunci angka dan kunci teks bisa tidak cocok. Samakan tipenya dengan `&""` atau `VALUE`.',
        'Kunci ganda tidak memunculkan error. Periksa dengan `COUNTIF` sebelum memercayai lookup.',
        '`COUNTIF` bernilai 0 membuktikan kunci memang tidak ada.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menempelkan prosedur berikut di sheet pertama laporan bulanannya. Setiap `#N/A` diperiksa dengan urutan yang sama.',
      ),
      steps(
        {
          title: 'Apakah kuncinya ada?',
          body: '`=COUNTIF(kolom_kunci;kunci)`. Hasil 0 berarti kunci memang tidak ada. Lanjut ke langkah 2. Hasil 1 berarti kunci ada, dan masalahnya di rumus. Lanjut ke langkah 4. Hasil lebih dari 1 berarti kunci ganda yang harus dirapikan.',
        },
        {
          title: 'Apakah ada spasi?',
          body: 'Bandingkan `=LEN(kunci)` dengan panjang yang seharusnya. Untuk KP-01, panjangnya 5. Baris 8 sheet Penjualan berpanjang 6, tanda ada spasi. Perbaiki dengan `TRIM`.',
        },
        {
          title: 'Apakah tipenya sama?',
          body: 'Periksa `ISNUMBER` dan `ISTEXT` untuk kunci dan untuk kolom sumber. Kalau berbeda, samakan dengan `&""` atau `VALUE`.',
        },
        {
          title: 'Apakah rumusnya benar?',
          body: 'Periksa argumen exact match, tanda dolar pada range, dan apakah range cari dan range ambil dimulai dari baris yang sama.',
        },
        {
          title: 'Kalau semua benar',
          body: 'Kode itu memang salah ketik. Tanyakan ke kasir, lalu perbaiki di data sumber, bukan dengan menyembunyikan errornya.',
        },
      ),
      p(
        'Dengan prosedur ini, dua `#N/A` di sheet Penjualan dari sub-bab 1.1 langsung terjawab. KP-09 menghasilkan `COUNTIF` 0 dan panjang 5, sehingga memang salah ketik. `KP-01 ` menghasilkan `COUNTIF` 0 tetapi panjang 6, sehingga masalahnya spasi.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =VLOOKUP(101;KodeTeks!$A$2:$B$4;2;FALSE())                        ->  #N/A
        =IFERROR(VLOOKUP("KP-03";Produk!$A$2:$E$8;6;FALSE());"Kode tidak ada")   ->  Kode tidak ada
        =VLOOKUP("KP-01";Ganda!$A$2:$C$4;2;FALSE())                      ->  17000
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        'Hanya baris pertama yang berupa error. Baris kedua adalah error yang disamarkan menjadi pesan yang salah, dan baris ketiga adalah hasil yang tampak benar dari data yang ganda. Dua jenis terakhir lebih berbahaya daripada `#N/A` biasa, karena tidak ada yang tampak salah di layar.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#N/A` padahal kode terlihat ada',
            'Tipe data berbeda, atau ada spasi',
            'Periksa `ISNUMBER`, `ISTEXT`, dan `LEN`',
          ],
          [
            'Pesan Kode tidak ada untuk kode yang ada',
            '`IFERROR` menelan error lain',
            'Ganti dengan `IFNA`',
          ],
          [
            'Harga lama terus dipakai',
            'Kunci ganda, lookup mengambil yang pertama',
            'Rapikan data, atau cari dari bawah dengan `XLOOKUP`',
          ],
          ['`#NAME?` di laptop lain', 'Versi belum punya `XLOOKUP`', 'Pakai `INDEX` dan `MATCH`'],
          [
            'Hasil berubah setelah tabel diubah',
            '`VLOOKUP` dengan nomor kolom tetap',
            'Pakai `INDEX` dan `MATCH` atau `XLOOKUP`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memilih `XLOOKUP` karena paling baru',
            'Fungsi baru pasti lebih baik',
            'Pemakai versi lama melihat `#NAME?`',
          ],
          [
            'Menyembunyikan `#N/A` dengan `IFERROR`',
            'Laporan terlihat bersih',
            'Error lain ikut tersembunyi dan pesan menjadi menyesatkan',
          ],
          [
            'Mengandalkan teks yang otomatis cocok dengan angka',
            'Di LibreOffice ketemu',
            'Arah sebaliknya gagal, dan aplikasi lain bisa berbeda',
          ],
          [
            'Tidak memeriksa kunci ganda',
            'Lookup selalu memberi jawaban',
            'Jawabannya hanya salah satu dari beberapa baris',
          ],
          [
            'Memperbaiki `#N/A` dengan mengetik angka manual di sel itu',
            'Sel itu langsung benar',
            'Rumusnya hilang, dan bulan depan masalah yang sama muncul lagi',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir paling sering dilakukan saat tenggat dekat. Setiap `#N/A` adalah informasi tentang data, entah kode yang salah ketik, spasi, atau tipe yang berbeda. Perbaiki di sumbernya, dan rumus akan tetap benar bulan depan.',
      ),
      callout(
        'tip',
        'COUNTIF dulu, baru curiga pada rumus',
        'Sebagian besar `#N/A` bukan kesalahan rumus, tetapi kesalahan data. Satu `COUNTIF` biasanya sudah cukup untuk tahu ke arah mana harus mencari.',
      ),

      references(
        {
          label: 'How to correct a #N/A error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-n-a-error',
          source: 'Microsoft Support',
          note: 'Daftar periksa tipe data, spasi, dan approximate match',
        },
        {
          label: 'IFNA function',
          href: 'https://support.microsoft.com/en-us/excel/functions/ifna-function',
          source: 'Microsoft Support',
        },
        {
          label: 'VLOOKUP function',
          href: 'https://support.microsoft.com/en-us/excel/functions/vlookup-function',
          source: 'Microsoft Support',
          note: 'Bagian Best practices tentang angka yang disimpan sebagai teks',
        },
        {
          label: 'VLOOKUP',
          href: 'https://support.google.com/docs/answer/3093318',
          source: 'Google Docs Editors Help',
          note: 'Bila ada beberapa yang cocok, yang pertama dikembalikan',
        },
        {
          label: 'IFNA function',
          href: 'https://support.google.com/docs/answer/9365944',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Spreadsheet Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060109.html',
          source: 'LibreOffice Help',
          note: 'Teks kriteria lebih dulu dicoba diubah menjadi angka',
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
