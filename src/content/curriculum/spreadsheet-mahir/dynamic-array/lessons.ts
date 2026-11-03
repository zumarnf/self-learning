import { callout, code, h2, p, references, steps, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Spreadsheet Mahir — Chapter 3, six lessons.
 *
 * Dynamic arrays and modern formulas: spill and array formulas, FILTER, SORT, SORTBY and UNIQUE,
 * SEQUENCE and the array-shaping functions, LET, and LAMBDA. This is the chapter where the three
 * applications differ the most, so every lesson carries an availability table.
 *
 * Every result was computed in LibreOffice Calc 25.8.7 and 24.2.7 (kasus/buat-m3.py, m3a.json),
 * with array results entered as array formulas so each element is printed. 24.2.7 knows none of
 * these functions (#NAME?, and #VALUE! for FILTER), which matches the "available since" notes in
 * the LibreOffice help (24.8 for FILTER to LET, 25.8 for CHOOSECOLS to TEXTAFTER). LAMBDA is
 * Err:509 in both versions, so lesson 3.6 states Excel and Google Sheets from their documentation.
 */

const tabelJual = table(
  ['Baris', 'A Tanggal', 'B Cabang', 'C Menu', 'D Kategori', 'E Jumlah', 'F Total'],
  [
    ['2', '01/08/2026', 'Bandung', 'Kopi susu', 'Kopi', '3', '54000'],
    ['3', '01/08/2026', 'Bogor', 'Es kopi aren', 'Kopi', '2', '44000'],
    ['4', '01/08/2026', 'Depok', 'Americano', 'Kopi', '1', '15000'],
    ['5', '02/08/2026', 'Bandung', 'Mocha', 'Kopi', '2', '46000'],
    ['6', '02/08/2026', 'Bogor', 'Teh tarik', 'Teh', '4', '48000'],
    ['7', '02/08/2026', 'Bandung', 'Americano', 'Kopi', '2', '30000'],
    ['8', '03/08/2026', 'Depok', 'Kopi susu', 'Kopi', '5', '90000'],
    ['9', '03/08/2026', 'Bogor', 'Croissant', 'Makanan', '1', '20000'],
    ['10', '04/08/2026', 'Bandung', 'Mocha', 'Kopi', '1', '23000'],
    ['11', '04/08/2026', 'Depok', 'Teh tarik', 'Teh', '2', '24000'],
  ],
  'Sheet Jual, data yang sudah bersih dari Bab 2. Total seluruhnya 394000. Dipakai di seluruh Bab 3',
);

const tabelKetersediaan = table(
  ['Fungsi', 'Excel', 'Google Sheets', 'LibreOffice Calc'],
  [
    [
      '`FILTER`, `SORT`, `UNIQUE`, `SEQUENCE`, `LET`',
      '2021 ke atas',
      'Ada, dengan sintaks `FILTER` dan `SORT` yang berbeda',
      '24.8 ke atas',
    ],
    [
      '`SORTBY`',
      '2021 ke atas',
      'Tidak tercantum, `SORT` Google menerima range sebagai kunci',
      '24.8 ke atas',
    ],
    ['`CHOOSECOLS`, `VSTACK`, `HSTACK`, `TOCOL`', '2024 ke atas', 'Ada', '25.8 ke atas'],
    [
      '`TAKE`, `DROP`, `TEXTSPLIT`, `TEXTBEFORE`',
      '2024 ke atas',
      'Tidak tercantum',
      '25.8 ke atas',
    ],
    ['`LAMBDA`, `MAP`, `BYROW`, `REDUCE`', '2024 ke atas', 'Ada', 'Tidak ada'],
  ],
  'Kolom versi daftar fungsi Microsoft, daftar fungsi Google, dan catatan available since di bantuan LibreOffice. Percobaan di LibreOffice 24.2.7 menghasilkan `#NAME?` untuk semuanya, dan di 25.8.7 hanya kelompok LAMBDA yang tidak dikenal',
);

export const lessons: LessonDraft[] = [
  written(
    'spill-dan-array',
    'Spill, Array, dan Array Formula',
    12,
    'Memahami rumus yang menghasilkan banyak nilai sekaligus, bagaimana Excel menumpahkannya ke sel tetangga, bagaimana Google Sheets melebarkannya, dan bagaimana LibreOffice memintanya dimasukkan sebagai array formula.',
    [
      p(
        'Selama ini satu rumus menghasilkan satu nilai di satu sel. `=SUM(F2:F11)` menghasilkan 394000, selesai. Rumus di Bab 3 berbeda. `=SORT(C2:C11)` menghasilkan sepuluh nama menu yang terurut sekaligus, dan `=UNIQUE(B2:B11)` menghasilkan tiga nama cabang. Pertanyaannya, sepuluh nilai itu ditaruh di mana, padahal rumusnya hanya diketik di satu sel?',
      ),
      p(
        'Jawabannya berbeda di ketiga aplikasi, dan inilah sumber kebingungan terbesar saat orang berpindah aplikasi. Excel modern menumpahkan hasilnya ke sel di bawah dan di kanan. Google Sheets melebarkannya dengan cara serupa. LibreOffice memintamu memilih range hasil lebih dulu, lalu memasukkan rumus sebagai array formula. Sub-bab ini membongkar ketiganya sebelum masuk ke fungsi-fungsinya.',
      ),
      tabelJual,

      terms(
        {
          term: 'array',
          meaning:
            'Sekumpulan nilai yang diperlakukan sebagai satu kesatuan, dibaca "e-rei", misalnya sepuluh angka Total atau tiga nama cabang. Range seperti `F2:F11` adalah array yang tersimpan di sheet, dan rumus seperti `=F2:F11*2` menghasilkan array baru yang belum tersimpan di mana pun. Array juga bisa ditulis langsung di dalam rumus dengan kurung kurawal, seperti contoh di bantuan LibreOffice, tetapi tanda pemisahnya mengikuti pengaturan aplikasi dan materi ini tidak membutuhkannya.',
        },
        {
          term: 'dynamic array dan spill',
          meaning:
            'Cara Excel modern menampilkan array, yaitu menumpahkan hasilnya ke sel tetangga secara otomatis. Dokumentasi Microsoft untuk `FILTER` dan `SORT` menyebut hasilnya akan spill bila menjadi hasil akhir rumus, dan Excel membuat range seukuran hasilnya saat kamu menekan Enter.',
        },
        {
          term: '#SPILL!',
          meaning:
            'Error di Excel saat hasil tidak bisa ditumpahkan, dibaca "spil". Dokumentasi Microsoft menyebut penyebab seperti range tumpahan yang tidak kosong, melewati tepi worksheet, dan sel yang digabung. Error ini tidak ada di LibreOffice, karena LibreOffice tidak menumpahkan hasil. Range hasil array formula di sana sudah kamu pilih sendiri sebelum menekan `Ctrl+Shift+Enter`.',
        },
        {
          term: 'array formula',
          meaning:
            'Rumus yang dimasukkan ke sebuah range sekaligus. Di LibreOffice caranya memilih range hasil, mengetik rumus, lalu menekan `Ctrl+Shift+Enter`, dan rumusnya tampil di antara kurung kurawal. Bantuan `SORT` dan `UNIQUE` LibreOffice menulis bahwa rumusnya harus dimasukkan sebagai array formula.',
        },
        {
          term: 'ARRAYFORMULA',
          meaning:
            'Fungsi Google Sheets yang membuat rumus menghitung seluruh range. Bantuan Google menyebut banyak rumus array kini otomatis melebar ke sel tetangga tanpa `ARRAYFORMULA`, dan menekan `Ctrl+Shift+Enter` saat mengedit rumus otomatis menambahkan `ARRAYFORMULA(` di depannya.',
        },
      ),

      h2('1. Apa yang terjadi bila diketik biasa'),
      table(
        ['Rumus yang diketik di `P1` lalu Enter', 'Hasil di LibreOffice 25.8.7'],
        [
          ['`=SORT(C2:C11)`', 'Americano saja, nilai pertama dari sepuluh'],
          ['`=SEQUENCE(2;3)`', '1 saja, nilai pertama dari enam'],
          ['`=F2:F11*2`', '`#VALUE!`'],
          ['`=SUM(F2:F11*2)`', '`#VALUE!`'],
          ['`=ROWS(SORT(C2:C11))`', '10'],
          ['`=SUM(FILTER(F2:F11;B2:B11="Bandung"))`', '153000'],
          ['`=SUMPRODUCT(F2:F11*2)`', '788000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. Di 24.2.7 semua fungsi baru di tabel ini menghasilkan `#NAME?`',
      ),
      p(
        'Tabel ini adalah peta yang perlu kamu pegang di LibreOffice. Fungsi array yang diketik biasa di satu sel hanya menampilkan nilai pertamanya. Bantuan LibreOffice tentang array formula menyebut hal yang sama, yaitu tanpa memasukkannya sebagai array, hanya nilai di sel kiri atas yang dikembalikan. Operasi pada range seperti `=F2:F11*2` di sel yang tidak sebaris dengan range itu menghasilkan `#VALUE!`, dan `SUM` atas operasi seperti itu juga.',
      ),
      p(
        'Sebaliknya, bila array hanya dipakai di dalam fungsi yang merangkumnya menjadi satu nilai, rumus biasa sudah cukup. `ROWS(SORT(...))` menghitung 10, `SUM(FILTER(...))` menjumlah 153000, dan `SUMPRODUCT` dari Bab 3 Spreadsheet Dasar selalu bekerja dengan array. Jadi pertanyaannya bukan apakah rumusnya memakai array, tetapi apakah hasil akhirnya satu nilai atau banyak nilai.',
      ),

      h2('2. Memasukkan array formula di LibreOffice'),
      steps(
        {
          title: 'Pilih range hasil',
          body: 'Untuk `=SORT(C2:C11)`, hasilnya sepuluh nilai satu kolom, jadi pilih misalnya `H2:H11`.',
        },
        {
          title: 'Ketik rumusnya',
          body: 'Ketik `=SORT(C2:C11)` seperti biasa. Rumus masuk ke sel aktif.',
        },
        {
          title: 'Akhiri dengan kombinasi array',
          body: 'Bukan Enter. Rumus terisi ke seluruh range dan tampil sebagai `{=SORT(C2:C11)}` di setiap selnya.',
        },
      ),
      table(
        ['Range yang dipilih', 'Hasil'],
        [
          [
            '`H2:H11` untuk `=SORT(C2:C11)`',
            'Americano, Americano, Croissant, Es kopi aren, Kopi susu, Kopi susu, Mocha, Mocha, Teh tarik, Teh tarik',
          ],
          ['`H2:H11` untuk `=F2:F11*2`', '108000, 88000, 30000, 92000, sampai 48000'],
          [
            '`H2:H6` untuk `=FILTER(C2:C11;B2:B11="Bandung")`',
            'Kopi susu, Mocha, Americano, Mocha, lalu `#N/A` di `H6`',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Baris terakhir memperlihatkan kelemahan array formula. Ukurannya ditentukan saat kamu memilih range, bukan oleh hasilnya. Filter Bandung menghasilkan empat menu, jadi sel kelima diisi `#N/A`. Kalau besok ada transaksi Bandung kelima, range empat sel tidak akan ikut membesar. Bantuan `SEQUENCE` LibreOffice menulis hal serupa, yaitu ukuran array tidak berubah saat isi sel acuannya berubah, dan array formula harus dihapus lalu dimasukkan ulang. Karena itu, di LibreOffice, pilih range sedikit lebih besar dari hasil terbesar yang mungkin.',
      ),
      p(
        'Sel `#N/A` di ujung range tidak bisa dihilangkan dengan membungkus rumus memakai `IFERROR`. Dalam percobaan, `{=IFERROR(SORT(UNIQUE(B2:B11));"")}` di lima sel tetap menampilkan `#N/A` di dua sel terakhir, karena error itu berasal dari range yang lebih besar dari hasil, bukan dari rumusnya. Untuk daftar yang panjangnya berubah-ubah, pola yang berhasil di LibreOffice adalah rumus biasa per sel yang mengambil isi ke sekian dengan `INDEX`, seperti di bawah.',
      ),
      code(
        'text',
        `
        H2   =IFERROR(INDEX(SORT(UNIQUE($B$2:$B$11));ROW()-1);"")
        I2   =IF(H2="";"";SUMIFS($F$2:$F$11;$B$2:$B$11;H2))
        `,
        {
          caption:
            'Diketik biasa di baris 2 lalu disalin sampai baris 6. Hasilnya Bandung, Bogor, Depok, lalu dua sel kosong, dengan total 394000. Dihitung di LibreOffice Calc 25.8.7',
        },
      ),
      p(
        '`ROW()-1` bernilai 1 di baris 2, 2 di baris 3, dan seterusnya, sehingga setiap sel mengambil isi daftar ke sekian. Saat isinya habis, `INDEX` memberi error yang ditangkap `IFERROR` menjadi teks kosong. Karena setiap sel adalah rumus biasa, kamu bisa menyalinnya sejauh yang dibutuhkan tanpa memilih ulang range.',
      ),

      h2('3. Spill di Excel dan pelebaran di Google Sheets'),
      p(
        'Di Excel untuk Microsoft 365 dan Excel 2021 ke atas, `=SORT(C2:C11)` cukup diketik di satu sel lalu Enter. Dokumentasi Microsoft menyebut hasilnya spill, dan Excel membuat range seukuran hasil secara dinamis. Bila datanya bertambah, range tumpahan ikut membesar. Dokumentasi `FILTER` Microsoft juga mencatat bahwa rumus seperti ini tidak butuh referensi absolut, karena hanya ada di satu sel dan menumpahkan hasilnya ke tetangganya.',
      ),
      p(
        'Spill butuh ruang. Bila sel tujuan tidak kosong, Excel menampilkan `#SPILL!`. Dokumentasi Microsoft menyarankan memilih sel error itu untuk melihat garis putus-putus range yang dituju, lalu memilih Select Obstructing Cells untuk menemukan sel yang menghalangi. Spill juga tidak bisa masuk ke sel yang digabung atau melewati tepi worksheet.',
      ),
      p(
        'Google Sheets bekerja mirip. Bantuan Google untuk `ARRAYFORMULA` menyebut banyak rumus array otomatis melebar ke sel tetangga. Bantuan `FILTER` Google menyebut bila tidak ada nilai yang memenuhi syarat, hasilnya `#N/A`.',
      ),
      tabelKetersediaan,

      h2('4. Rumus array lama yang diam-diam salah'),
      p(
        'Sebelum ada `FILTER` dan kawan-kawannya, orang menulis rumus bersyarat seperti `=MAX(IF(B2:B11="Bandung";F2:F11))` untuk mencari transaksi Bandung terbesar. Rumus ini membandingkan seluruh range di dalam `IF`, jadi ia rumus array walau tidak memakai fungsi modern. Percobaan berikut mengetik rumus yang sama di beberapa sel.',
      ),
      table(
        ['Cara memasukkan', 'Letak rumus', 'Hasil'],
        [
          ['Array formula dengan `Ctrl+Shift+Enter`', 'Satu sel', '54000, jawaban yang benar'],
          ['Diketik biasa', 'Baris 2, baris transaksi Bandung', '90000'],
          ['Diketik biasa', 'Baris 3, baris transaksi Bogor', '0'],
          ['Diketik biasa', 'Baris 8, baris transaksi Depok', '0'],
          ['`=MAXIFS(F2:F11;B2:B11;"Bandung")` diketik biasa', 'Satu sel', '54000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. Hasil keduanya identik',
      ),
      p(
        'Tidak ada satu pun pesan error, dan hasilnya berubah menurut baris tempat rumus diketik. Di baris Bandung hasilnya 90000, transaksi terbesar seluruh cabang. Di baris cabang lain hasilnya 0. Keduanya salah, dan keduanya tampak seperti angka yang masuk akal bagi orang yang tidak tahu jawabannya. Inilah bentuk kesalahan paling berbahaya di spreadsheet, karena tidak ada yang memberi tanda.',
      ),
      p(
        'Ada dua jalan keluar. Pertama, masukkan rumus seperti ini sebagai array formula di LibreOffice. Kedua, dan lebih aman, pakai fungsi yang memang menerima syarat, seperti `MAXIFS` dari sub-bab 3.5 Spreadsheet Dasar, yang memberi 54000 dengan Enter biasa. Fungsi berakhiran IFS dan `SUMPRODUCT` dirancang untuk menghitung range dengan syarat, sehingga tidak bergantung pada cara rumus dimasukkan.',
      ),

      h2('5. Mengubah dan menghapus array formula di LibreOffice'),
      p(
        'Bantuan LibreOffice menyebut sel di dalam hasil array formula otomatis terlindung dari perubahan. Kamu tidak bisa mengubah atau menghapus satu sel di tengahnya, karena array formula adalah satu rumus untuk seluruh range. Langkah berikut diambil dari bantuan Array Functions.',
      ),
      steps(
        {
          title: 'Pilih seluruh array',
          body: 'Letakkan kursor di salah satu sel hasil, lalu tekan `Ctrl` dan garis miring di numeric keypad. Seluruh range hasil terpilih.',
        },
        {
          title: 'Ubah rumusnya',
          body: 'Tekan `F2` atau klik input line, ubah rumusnya, lalu akhiri lagi dengan `Ctrl+Shift+Enter`, bukan Enter biasa.',
        },
        {
          title: 'Hapus rumusnya',
          body: 'Setelah seluruh array terpilih, tekan Delete untuk menghapus isi dan rumusnya. Backspace membuka dialog Delete Contents, tempat kamu memilih Formula atau Delete All lalu OK.',
        },
      ),
      p(
        'Bantuan yang sama menulis dua hal yang sering mengejutkan. Kurung kurawal di sekitar rumus tidak bisa diketik sendiri untuk membuat array formula, karena kurung itu hanya tanda yang dipasang LibreOffice. Lalu, bagian-bagian array tetap bisa diformat terpisah, misalnya mewarnai satu sel hasil, walau isinya tidak bisa diubah satu per satu.',
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus', 'Cara memasukkan', 'Hasil yang benar'],
        [
          ['`=SORT(C2:C11)`', 'Enter biasa di LibreOffice 25.8', 'Hanya Americano'],
          [
            '`=SORT(C2:C11)`',
            'Array formula di sepuluh sel',
            'Americano, Americano, Croissant, Es kopi aren, Kopi susu, Kopi susu, Mocha, Mocha, Teh tarik, Teh tarik',
          ],
          ['`=SUM(F2:F11*2)`', 'Enter biasa di baris di luar data', '`#VALUE!`'],
          ['`=SUM(F2:F11*2)`', 'Array formula di satu sel', '788000'],
          ['`=SUMPRODUCT(F2:F11*2)`', 'Enter biasa', '788000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. `SORT` belum ada di 24.2.7, sedangkan tiga baris terakhir sama di kedua versi',
      ),
      p(
        'Baris ketiga sampai kelima memperlihatkan pola yang sama dengan bagian 4. Rumus yang menghitung seluruh range butuh array formula, kecuali fungsinya memang dirancang untuk itu seperti `SUMPRODUCT`. Bila ragu, bandingkan hasilnya dengan jawaban yang kamu hitung sendiri dari data kecil.',
      ),

      h2('Rangkuman'),
      ul(
        'Fungsi di Bab 3 menghasilkan banyak nilai sekaligus, yang disebut array.',
        'Excel modern menumpahkan hasil ke sel tetangga, Google Sheets melebarkannya, LibreOffice memintanya dimasukkan sebagai array formula.',
        'Di LibreOffice, pilih range hasil, ketik rumus, lalu `Ctrl+Shift+Enter`. Tanpa itu, hanya nilai pertama yang tampil.',
        'Ukuran array formula LibreOffice tetap. Sel berlebih berisi `#N/A` yang tidak hilang dengan `IFERROR`. Untuk daftar yang berubah panjang, pakai `INDEX` per sel.',
        'Array yang dirangkum menjadi satu nilai, seperti `ROWS(SORT(...))` atau `SUM(FILTER(...))`, cukup diketik biasa.',
        'LibreOffice 24.2 belum punya fungsi-fungsi ini. Periksa versi semua pemakai file sebelum memakainya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina membuat sheet Laporan yang menampilkan daftar menu terurut dan rekap per cabang. Ia memakai LibreOffice 25.8, sedangkan pemilik kedai memakai Excel untuk Microsoft 365.',
      ),
      table(
        ['Yang ditulis Bu Rina di LibreOffice', 'Yang terlihat pemilik di Excel'],
        [
          [
            '`A2` berisi `=IFERROR(INDEX(SORT(UNIQUE(Jual!$C$2:$C$500));ROW()-1);"")`, disalin sampai `A21`',
            'Rumus biasa di setiap sel',
          ],
          [
            '`=SUM(FILTER(Jual!F2:F500;Jual!B2:B500="Bandung"))` diketik biasa',
            'Satu nilai, sama di kedua aplikasi',
          ],
        ],
        'Perilaku di Excel dinyatakan dari dokumentasi Microsoft, tidak diuji di sini',
      ),
      p(
        'Ia menyalin rumus sampai 20 baris karena kedai punya 12 menu, dan sisa delapan sel tampil kosong sampai ada menu baru. Ia sengaja tidak memakai array formula untuk daftar ini, karena sel kelebihannya akan berisi `#N/A` yang tidak bisa disamarkan dengan `IFERROR`. Rekap cabang ditulis sebagai satu nilai per sel, sehingga perilakunya sama di aplikasi mana pun. Pola ini, yaitu array untuk daftar dan satu nilai untuk angka penting, membuat laporan aman dibuka di LibreOffice maupun Excel.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =SORT(C2:C11) diketik biasa di LibreOffice     ->  Americano saja
        =SUM(F2:F11*2) diketik biasa di LibreOffice    ->  #VALUE!
        =SORT(C2:C11) di LibreOffice 24.2              ->  #NAME?
        `,
        { caption: 'Dua baris pertama di LibreOffice Calc 25.8.7, baris ketiga di 24.2.7' },
      ),
      p(
        'Hasil yang hanya satu nilai bukan error, tetapi tanda rumus perlu dimasukkan sebagai array formula. `#VALUE!` dari operasi pada range berarti hal yang sama, atau ganti `SUM` dengan `SUMPRODUCT`. `#NAME?` untuk fungsi yang ejaannya benar berarti versi aplikasimu belum mengenalnya.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Hanya nilai pertama',
            'Diketik dengan Enter di LibreOffice',
            'Pilih range hasil, lalu `Ctrl+Shift+Enter`',
          ],
          [
            '`#VALUE!` dari `=F2:F11*2` atau `SUM` di atasnya',
            'Operasi range tanpa array formula',
            'Array formula, atau `SUMPRODUCT`',
          ],
          [
            '`#N/A` di ujung range',
            'Range array formula lebih besar dari hasil',
            'Perkecil range, atau pakai `INDEX` per sel. `IFERROR` di luar tidak menolong',
          ],
          [
            '`#SPILL!` di Excel',
            'Sel tujuan tidak kosong, digabung, atau di luar tepi sheet',
            'Kosongkan sel penghalang',
          ],
          [
            '`#NAME?`',
            'Excel 2019 atau lebih lama, atau LibreOffice sebelum 24.8',
            'Perbarui aplikasi, atau pakai cara lama',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengikuti tutorial Excel apa adanya di LibreOffice',
            'Rumusnya sama persis',
            'Hanya nilai pertama yang tampil',
          ],
          [
            'Mengetik di dalam range tumpahan Excel',
            'Selnya terlihat kosong sebelum rumus dibuat',
            'Rumus sumber berubah menjadi `#SPILL!`',
          ],
          [
            'Memilih range array formula pas dengan hasil hari ini',
            'Ukurannya cocok',
            'Data baru tidak tertampung',
          ],
          [
            'Menyalin array formula satu sel ke sel lain di LibreOffice',
            'Biasanya rumus disalin seperti itu',
            'Array formula diedit dan dipindah sebagai satu kesatuan',
          ],
        ],
      ),
      p(
        'Baris pertama adalah alasan seluruh bab ini menuliskan cara LibreOffice di setiap contoh. Tutorial di internet hampir selalu menulis untuk Excel 365, dan langkah Enter yang di sana benar menjadi salah di LibreOffice.',
      ),
      callout(
        'tip',
        'Tanya dulu, satu nilai atau banyak nilai',
        'Sebelum menekan Enter, tanyakan apakah hasil akhir rumusmu satu nilai atau banyak nilai. Satu nilai, Enter di semua aplikasi. Banyak nilai, Enter di Excel 365 dan Google Sheets, `Ctrl+Shift+Enter` dengan range terpilih di LibreOffice.',
      ),

      references(
        {
          label: 'How to correct a #SPILL! error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-spill-error',
          source: 'Microsoft Support',
        },
        {
          label: 'FILTER function',
          href: 'https://support.microsoft.com/en-us/excel/functions/filter-function',
          source: 'Microsoft Support',
          note: 'Hasil yang spill dan tanpa referensi absolut',
        },
        {
          label: 'ARRAYFORMULA',
          href: 'https://support.google.com/docs/answer/3093275',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Array Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060107.html',
          source: 'LibreOffice Help',
          note: 'Cara memasukkan array formula',
        },
        {
          label: 'SEQUENCE function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_sequence.html',
          source: 'LibreOffice Help',
          note: 'Ukuran array tidak berubah saat sel acuan berubah',
        },
      ),
    ],
  ),
  written(
    'filter',
    'FILTER, Mengambil Baris yang Memenuhi Syarat',
    11,
    'Mengambil semua baris yang memenuhi satu atau beberapa syarat dengan FILTER, menggabungkan syarat dan atau dengan perkalian dan penjumlahan, menangani hasil kosong, dan memahami perbedaan FILTER di Google Sheets.',
    [
      p(
        'Di sub-bab 1.5, lookup mengambil satu baris yang cocok. Bu Rina sekarang ingin semua transaksi Bandung, lengkap dengan seluruh kolomnya, di sheet terpisah yang selalu terbaru. Filter di Bab 2 bisa menampilkannya, tetapi hanya dengan menyembunyikan baris lain di sheet yang sama, dan ia tidak bisa menaruh dua filter berbeda berdampingan.',
      ),
      p(
        '`FILTER` adalah filter dalam bentuk rumus. Hasilnya salinan baris yang memenuhi syarat, di tempat mana pun kamu menaruh rumusnya, dan berubah sendiri saat data berubah. Sub-bab ini memakai sheet Jual dari sub-bab 3.1.',
      ),
      tabelJual,

      terms(
        {
          term: 'FILTER',
          meaning:
            'Mengambil baris atau kolom dari sebuah range yang syaratnya bernilai benar. Di Excel dan LibreOffice sintaksnya `FILTER(range;syarat;jika_kosong)`. Dokumentasi Microsoft menyebut syaratnya array BENAR dan SALAH yang tinggi atau lebarnya sama dengan range.',
        },
        {
          term: 'include (syarat)',
          meaning:
            'Argumen kedua, perbandingan yang menghasilkan BENAR atau SALAH untuk setiap baris, seperti `B2:B11="Bandung"`. Panjangnya harus sama dengan range yang difilter. Syarat boleh merujuk sel isian, seperti `B2:B11=K1`, sehingga cabang yang ditampilkan cukup diganti di `K1`.',
        },
        {
          term: 'if_empty (jika kosong)',
          meaning:
            'Argumen ketiga, nilai yang dikembalikan bila tidak ada baris yang memenuhi syarat. Dokumentasi Microsoft menyebut tanpa argumen ini Excel memberi `#CALC!`. Dalam percobaan, LibreOffice memberi `Err:533`.',
        },
        {
          term: 'syarat dan, syarat atau',
          meaning:
            'Teknik perkalian dan penjumlahan dari sub-bab 3.6 Spreadsheet Dasar. Mengalikan dua syarat berarti keduanya harus benar. Menjumlahkan dua syarat berarti salah satu cukup.',
        },
        {
          term: 'FILTER di Google Sheets',
          meaning:
            'Bantuan Google menulis sintaks `FILTER(range, condition1, [condition2, ...])`. Syarat tambahan ditulis sebagai argumen berikutnya, dan bila tidak ada yang lolos, hasilnya `#N/A`. Tidak ada argumen jika kosong. Inilah perbedaan terpenting saat memindahkan rumus, karena argumen ketiga di Excel dan LibreOffice berarti pesan kosong, sedangkan di Google berarti syarat kedua.',
        },
      ),

      h2('1. Semua transaksi Bandung'),
      code('text', `=FILTER(A2:F11;B2:B11="Bandung")`, {
        caption: 'Dimasukkan sebagai array formula di `H2:M5` di LibreOffice Calc 25.8.7',
      }),
      table(
        ['H Tanggal', 'I Cabang', 'J Menu', 'K Kategori', 'L Jumlah', 'M Total'],
        [
          ['46235', 'Bandung', 'Kopi susu', 'Kopi', '3', '54000'],
          ['46236', 'Bandung', 'Mocha', 'Kopi', '2', '46000'],
          ['46236', 'Bandung', 'Americano', 'Kopi', '2', '30000'],
          ['46238', 'Bandung', 'Mocha', 'Kopi', '1', '23000'],
        ],
        'Hasil array formula. Kolom tanggal tampil sebagai nomor seri sampai diberi format tanggal',
      ),
      p(
        'Seluruh enam kolom ikut terambil, empat baris, persis transaksi Bandung. Perhatikan kolom H. Tanggal tampil sebagai 46235 karena `FILTER` mengambil nilainya, bukan formatnya. Beri format tanggal pada kolom hasil, seperti di sub-bab 4.5 Spreadsheet Dasar.',
      ),

      h2('2. Dua syarat atau lebih'),
      table(
        ['Rumus', 'Hasil', 'Arti syaratnya'],
        [
          [
            '`=FILTER(C2:C11;(B2:B11="Bandung")*(F2:F11>40000))`',
            'Kopi susu, Mocha',
            'Bandung dan Total di atas 40000',
          ],
          [
            '`=FILTER(C2:C11;(B2:B11="Bogor")+(B2:B11="Depok"))`',
            'Es kopi aren, Americano, Teh tarik, Kopi susu, Croissant, Teh tarik',
            'Bogor atau Depok',
          ],
          [
            '`=ROWS(FILTER(C2:C11;(B2:B11="Bogor")+(B2:B11="Depok")))`',
            '6',
            'Banyaknya baris, diketik biasa',
          ],
        ],
        'Dua baris pertama dimasukkan sebagai array formula. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Setiap syarat dibungkus tanda kurung, lalu dikalikan untuk dan, dijumlahkan untuk atau. Ini teknik yang sama dengan `SUMPRODUCT` di sub-bab 3.6 Spreadsheet Dasar, dengan alasan yang sama. Tanda kurung itu wajib, karena tanpa kurung, perkalian dikerjakan sebelum perbandingan, seperti urutan operasi di sub-bab 2.1 Spreadsheet Dasar.',
      ),
      p(
        'Di Google Sheets, syarat dan bisa ditulis sebagai argumen terpisah, `FILTER(C2:C11, B2:B11="Bandung", F2:F11>40000)`, sesuai sintaks di bantuannya. Cara perkalian juga menghasilkan array BENAR dan SALAH yang sah, jadi bentuk perkalian bisa dipakai di ketiga aplikasi.',
      ),

      h2('3. Hasil kosong dan huruf besar kecil'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=FILTER(C2:C11;B2:B11="Cianjur")`', '`Err:533`'],
          ['`=FILTER(C2:C11;B2:B11="Cianjur";"tidak ada")`', 'tidak ada'],
          ['`=FILTER(C2:C11;B2:B11="bandung";"tidak ada")`', 'tidak ada'],
          ['`=COUNTIF(B2:B11;"bandung")`', '4'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Cabang yang tidak ada menghasilkan error, dan argumen ketiga menggantinya dengan pesan. Dokumentasi Microsoft menyarankan argumen ketiga selalu diisi bila data bisa menghasilkan kosong, karena Excel tidak mendukung array kosong dan memberi `#CALC!`. Di Google Sheets tidak ada argumen ketiga, jadi bungkus dengan `IFNA` bila perlu, karena hasil kosongnya `#N/A`.',
      ),
      p(
        'Dua baris terakhir adalah jebakan yang sudah kamu kenal dari sub-bab 1.5. Syarat `FILTER` adalah perbandingan dengan tanda sama dengan, dan di dokumen LibreOffice baru perbandingan itu membedakan huruf besar kecil, sehingga bandung tidak menemukan Bandung. `COUNTIF` dengan kata yang sama justru menghitung 4. Kalau syaratnya diketik orang, seragamkan dengan `PROPER` atau pakai `EXACT` dengan sadar.',
      ),

      h2('4. FILTER di dalam rumus lain'),
      table(
        ['Rumus diketik biasa', 'Hasil', 'Arti'],
        [
          ['`=SUM(FILTER(F2:F11;B2:B11="Bandung"))`', '153000', 'Total Bandung'],
          [
            '`=ROWS(FILTER(C2:C11;(B2:B11="Bandung")*(F2:F11>40000)))`',
            '2',
            'Banyaknya transaksi besar Bandung',
          ],
          [
            '`=LET(data;FILTER(F2:F11;B2:B11="Bandung");SUM(data)/ROWS(data))`',
            '38250',
            'Rata-rata Bandung, dibahas di sub-bab 3.5',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Hasil `FILTER` bisa langsung diberikan ke fungsi lain, dan karena hasil akhirnya satu nilai, rumusnya cukup diketik biasa di semua aplikasi. Untuk angka seperti ini, `SUMIFS` dari Bab 3 Spreadsheet Dasar menghasilkan 153000 yang sama dan berjalan di versi lama. `FILTER` unggul saat syaratnya rumit, misalnya atau yang dicampur dan, atau saat kamu butuh baris-barisnya sendiri, bukan hanya jumlahnya.',
      ),

      h2('5. Sel isian sebagai pengganti teks di rumus'),
      p(
        'Menulis Bandung langsung di dalam rumus berarti rumus harus disunting setiap kali ingin melihat cabang lain. Cara yang lebih rapi adalah menaruh nama cabang di satu sel, lalu merujuk sel itu. Percobaan berikut mengisi `K1` dengan Bogor.',
      ),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=FILTER(C2:C11;B2:B11=K1)`', 'Es kopi aren, Teh tarik, Croissant'],
          [
            '`=CHOOSECOLS(FILTER(A2:F11;B2:B11=K1);3;6)`',
            'Es kopi aren 44000, Teh tarik 48000, Croissant 20000',
          ],
          ['`=SUMIFS(F2:F11;B2:B11;K1)`', '112000'],
        ],
        '`K1` berisi Bogor. Dihitung di LibreOffice Calc 25.8.7 sebagai array formula, kecuali `SUMIFS` yang diketik biasa',
      ),
      p(
        'Baris kedua menggabungkan dua fungsi dari bab ini. `FILTER` mengambil seluruh baris Bogor, lalu `CHOOSECOLS` dari sub-bab 3.4 hanya menyisakan kolom Menu dan Total. Baris ketiga adalah pemeriksa. 44000 ditambah 48000 ditambah 20000 sama dengan 112000, sehingga isi tabel hasil `FILTER` pasti lengkap.',
      ),
      steps(
        {
          title: 'Siapkan sel isian',
          body: 'Tulis Cabang di `J1` sebagai label dan Bogor di `K1`. Bila ingin mencegah salah ketik, pasang data validation daftar cabang di `K1`, seperti sub-bab 2.3.',
        },
        {
          title: 'Tulis FILTER yang merujuk sel isian',
          body: 'Di LibreOffice 25.8, pilih range hasil yang cukup besar, ketik `=FILTER(C2:C11;B2:B11=K1;"tidak ada")`, lalu `Ctrl+Shift+Enter`. Di Excel untuk Microsoft 365, ketik di satu sel lalu Enter.',
        },
        {
          title: 'Pasang pemeriksa',
          body: 'Di bawah hasil, tulis `=SUMIFS(F2:F11;B2:B11;K1)` dan bandingkan dengan jumlah kolom Total hasil `FILTER`.',
        },
        {
          title: 'Ganti isi sel isian',
          body: 'Ganti `K1` menjadi Depok. Hasil `FILTER` dan pemeriksanya ikut berubah tanpa menyunting rumus apa pun.',
        },
      ),

      h2('6. Syarat berupa angka'),
      table(
        ['Rumus', 'Hasil'],
        [
          [
            '`=FILTER(C2:C11;F2:F11>=50000)`',
            'Kopi susu, Kopi susu, yaitu transaksi 54000 dan 90000',
          ],
          ['`=SUM(FILTER(F2:F11;D2:D11="Teh"))`', '72000'],
          ['`=ROWS(FILTER(C2:C11;D2:D11="Kopi"))`', '7'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Syarat tidak harus berupa teks. Perbandingan angka seperti `F2:F11>=50000` juga menghasilkan BENAR atau SALAH untuk setiap baris. Dua baris terakhir memperlihatkan `FILTER` yang dibungkus fungsi lain, sehingga hasil akhirnya satu angka dan cukup diketik biasa. Omzet teh 72000 sama dengan total kategori Teh di pivot sub-bab 4.2, dan tujuh transaksi kopi bisa dihitung sendiri dari tabel Jual.',
      ),

      h2('7. FILTER di ketiga aplikasi'),
      table(
        ['Kebutuhan', 'Excel dan LibreOffice 25.8', 'Google Sheets'],
        [
          [
            'Satu syarat',
            '`=FILTER(C2:C11;B2:B11="Bandung")`',
            'Sama, dengan koma sebagai pemisah bila locale-nya Amerika',
          ],
          [
            'Dua syarat dan',
            'Dikalikan di argumen kedua',
            'Syarat kedua ditulis sebagai argumen berikutnya',
          ],
          ['Hasil kosong', 'Excel `#CALC!`, LibreOffice `Err:533`', '`#N/A`'],
          ['Pesan bila kosong', 'Argumen ketiga', 'Tidak ada argumennya, bungkus dengan `IFNA`'],
          [
            'Cara hasil tampil',
            'Excel menumpahkan, LibreOffice lewat array formula',
            'Melebar ke sel tetangga',
          ],
        ],
        'Sumbernya dokumentasi FILTER Microsoft, bantuan FILTER Google, dan percobaan LibreOffice Calc 25.8.7',
      ),
      p(
        'Perbedaan baris kedua dan keempat paling sering membuat rumus gagal saat dipindah. Rumus Excel `=FILTER(C2:C11;B2:B11="Bandung";"tidak ada")` di Google Sheets akan membaca teks tidak ada sebagai syarat kedua, bukan sebagai pesan. Sebaliknya, rumus Google dengan dua syarat terpisah akan dibaca Excel dan LibreOffice sebagai syarat ditambah pesan kosong. Saat memindahkan file antaraplikasi, periksa setiap `FILTER` dengan dua argumen atau lebih.',
      ),
      p(
        'Bila file harus berjalan di ketiga aplikasi sekaligus, pilih bentuk yang aman di semuanya. Satu syarat saja, atau beberapa syarat yang dikalikan di dalam satu argumen, ditambah `IFNA` atau `IFERROR` di luar untuk pesan kosong. Bentuk itu dibaca sama oleh ketiganya, walau di Excel dan LibreOffice argumen ketiga sebenarnya lebih rapi.',
      ),

      h2('Coba sendiri'),
      table(
        ['Soal', 'Rumus yang benar', 'Hasil'],
        [
          [
            'Menu transaksi Bandung yang nilainya di atas 40000',
            '`=FILTER(C2:C11;(B2:B11="Bandung")*(F2:F11>40000))`',
            'Kopi susu, Mocha',
          ],
          [
            'Menu transaksi Bogor atau Depok',
            '`=FILTER(C2:C11;(B2:B11="Bogor")+(B2:B11="Depok"))`',
            'Enam menu',
          ],
          [
            'Menu cabang Cianjur, dengan pesan bila tidak ada',
            '`=FILTER(C2:C11;B2:B11="Cianjur";"tidak ada")`',
            'tidak ada',
          ],
          [
            'Jumlah omzet Bandung lewat FILTER',
            '`=SUM(FILTER(F2:F11;B2:B11="Bandung"))`',
            '153000',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Soal pertama memakai `F2:F11>40000`, sehingga Mocha 46000 lolos tetapi Americano 30000 dan Mocha 23000 tidak. Kalau jawabanmu memuat empat menu, syarat kedua terlewat, karena Bandung punya empat transaksi dan hanya dua yang nilainya di atas 40000.',
      ),

      h2('Rangkuman'),
      ul(
        '`FILTER` mengambil semua baris yang syaratnya benar, dan hasilnya ikut berubah saat data berubah.',
        'Kalikan syarat untuk dan, jumlahkan untuk atau, dan bungkus setiap syarat dengan tanda kurung.',
        'Isi argumen ketiga untuk hasil kosong. Tanpa itu, Excel memberi `#CALC!` dan LibreOffice `Err:533`.',
        'Google Sheets menulis syarat dan sebagai argumen terpisah, tidak punya argumen jika kosong, dan memberi `#N/A`.',
        'Syarat dengan tanda sama dengan membedakan huruf besar kecil di LibreOffice.',
        '`FILTER` di dalam `SUM` atau `ROWS` cukup diketik biasa.',
      ),

      h2('Studi kasus di project nyata'),
      p('Bu Rina membuat sheet Cabang dengan satu sel isian dan satu tabel hasil.'),
      code(
        'text',
        `
        B1        Bandung
        A4:F33    =FILTER(Jual!A2:F500;Jual!B2:B500=B1;"belum ada transaksi")
        B2        =SUM(FILTER(Jual!F2:F500;Jual!B2:B500=B1))
        `,
        {
          caption:
            'Di LibreOffice, `A4:F33` dipilih lalu rumusnya dimasukkan dengan `Ctrl+Shift+Enter`',
        },
      ),
      p(
        'Mengganti `B1` menjadi Bogor langsung mengganti seluruh tabel dan totalnya. Kolom tanggal di hasil diberi format tanggal sekali, dan tetap benar saat isinya berganti. Ia memilih 30 baris untuk hasil karena cabang terbesar mencatat sekitar 25 transaksi seminggu, dan sheet ini dipakai untuk laporan mingguan. Baris yang tidak terpakai berisi `#N/A`, seperti di sub-bab 3.1, dan ia membiarkannya karena tabel ini hanya dibaca, tidak dihitung lagi.',
      ),
      p(
        'Total di `B2` sengaja dihitung dengan `FILTER` yang sama, bukan dengan menjumlah tabel hasil. Kalau tabel hasil terpotong karena range 30 baris tidak cukup, totalnya tetap benar, dan perbedaan antara total dan jumlah tabel menjadi tanda bahwa range perlu diperbesar.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =FILTER(C2:C11;B2:B11="Cianjur")          ->  Err:533
        =FILTER(C2:C11;B2:B11="bandung";"x")      ->  x
        =FILTER(C2:C11;B2:B11="Bandung") di 24.2  ->  #VALUE!
        `,
        { caption: 'Dua baris pertama di LibreOffice Calc 25.8.7, baris ketiga di 24.2.7' },
      ),
      p(
        '`Err:533` di LibreOffice dan `#CALC!` di Excel berarti tidak ada baris yang lolos dan argumen ketiga kosong. Pesan pengganti yang muncul padahal datanya ada biasanya berarti syaratnya terlalu ketat, termasuk huruf besar kecil. Di LibreOffice 24.2, `FILTER` belum dikenal sebagai fungsi array, dan percobaan memberi `#VALUE!`, bukan `#NAME?`.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          ['`Err:533` atau `#CALC!`', 'Tidak ada baris yang lolos', 'Isi argumen ketiga'],
          ['`#N/A` di Google Sheets', 'Tidak ada baris yang lolos', 'Bungkus dengan `IFNA`'],
          [
            'Pesan kosong padahal datanya ada',
            'Huruf besar kecil atau spasi berbeda',
            'Seragamkan data dan syarat',
          ],
          [
            'Error ukuran',
            'Range syarat beda panjang dengan range data',
            'Samakan baris awal dan akhir',
          ],
          [
            'Tanggal tampil sebagai angka',
            'Format tidak ikut terambil',
            'Format kolom hasil sebagai tanggal',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis syarat tanpa tanda kurung',
            'Rumusnya pendek',
            'Perkalian dikerjakan sebelum perbandingan',
          ],
          [
            'Memakai `AND` untuk menggabung syarat',
            '`AND` artinya dan',
            '`AND` merangkum seluruh array menjadi satu nilai, bukan per baris',
          ],
          [
            'Menjumlah tabel hasil `FILTER` untuk total',
            'Datanya ada di situ',
            'Bila range hasil terpotong, totalnya ikut kurang',
          ],
          [
            'Menulis rumus Google untuk Excel',
            'Fungsinya bernama sama',
            'Syarat sebagai argumen terpisah tidak sama dengan argumen jika kosong Excel',
          ],
        ],
      ),
      p(
        'Baris kedua sering membingungkan. `AND` merangkum semua argumennya menjadi satu nilai, bukan satu nilai per baris, sehingga tidak bisa dipakai sebagai syarat `FILTER`. Dalam percobaan, `FILTER` dengan `AND(B2:B11="Bandung";F2:F11>40000)` sebagai syarat menghasilkan `Err:504` di seluruh range hasil. Untuk syarat per baris, pakai perkalian.',
      ),
      callout(
        'tip',
        'Uji syaratnya sendirian',
        'Masukkan syaratnya saja, misalnya `=(B2:B11="Bandung")*(F2:F11>40000)`, sebagai array formula di satu kolom. Kalau angka 1 muncul di baris yang benar, syaratmu benar.',
      ),

      references(
        {
          label: 'FILTER function',
          href: 'https://support.microsoft.com/en-us/excel/functions/filter-function',
          source: 'Microsoft Support',
          note: 'Argumen if_empty dan error #CALC!',
        },
        {
          label: 'FILTER function',
          href: 'https://support.google.com/docs/answer/3093197',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'FILTER function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_filter.html',
          source: 'LibreOffice Help',
          note: 'Tersedia sejak LibreOffice 24.8',
        },
      ),
    ],
  ),
  written(
    'sort-sortby-unique',
    'SORT, SORTBY, dan UNIQUE',
    11,
    'Mengurutkan dengan rumus tanpa mengubah data asli, mengurutkan berdasarkan kolom lain dengan SORTBY, mengambil daftar unik dengan UNIQUE, dan menggabungkan keduanya untuk rekap yang menyusun dirinya sendiri.',
    [
      p(
        'Sort di sub-bab 2.1 mengubah urutan data asli. Kadang itu tidak boleh terjadi, misalnya karena sheet Jual diurutkan berdasarkan waktu input dan orang lain bergantung pada urutan itu. Bu Rina ingin daftar transaksi terurut dari Total terbesar, dan daftar cabang tanpa duplikat untuk rekap, tanpa menyentuh sheet Jual sama sekali.',
      ),
      p(
        '`SORT`, `SORTBY`, dan `UNIQUE` adalah versi rumus dari fitur menu di Bab 2. Hasilnya salinan di tempat lain, data asli tidak berubah, dan hasilnya ikut berubah saat data berubah. Digabung dengan `SUMIFS`, ketiganya membuat rekap yang menambah barisnya sendiri saat cabang atau menu baru muncul.',
      ),
      tabelJual,

      terms(
        {
          term: 'SORT',
          meaning:
            'Mengurutkan range. Di Excel dan LibreOffice sintaksnya `SORT(range;nomor_kolom;urutan;per_kolom)`, dengan urutan 1 untuk naik dan -1 untuk turun. Dokumentasi Microsoft menyebut bila nomor kolom tidak diisi, kolom pertama yang dipakai, dan bila urutan tidak diisi, urutannya naik.',
        },
        {
          term: 'SORT di Google Sheets',
          meaning:
            'Sintaksnya berbeda. Bantuan Google menulis `SORT(range, sort_column, is_ascending, ...)`, dengan `TRUE` untuk naik dan `FALSE` untuk turun, dan argumen urutannya wajib. Kolom kunci boleh berupa nomor kolom atau range di luar data.',
        },
        {
          term: 'SORTBY',
          meaning:
            'Mengurutkan sebuah range berdasarkan range lain, dengan sintaks `SORTBY(range;kunci1;urutan1;kunci2;urutan2)`. Dokumentasi Microsoft menyarankan `SORTBY` untuk data di grid karena lebih fleksibel dan tetap benar saat kolom ditambah atau dihapus. `SORTBY` tidak tercantum di daftar fungsi Google.',
        },
        {
          term: 'UNIQUE',
          meaning:
            'Mengambil nilai tanpa duplikat, dengan sintaks `UNIQUE(range;per_kolom;sekali_saja)`, dibaca "yu-nik". Bantuan Google menyebut baris dikembalikan sesuai urutan kemunculan pertamanya, sehingga `=UNIQUE(C2:C11)` dimulai dari Kopi susu, menu di transaksi pertama. Bungkus dengan `SORT` bila daftar perlu diurutkan menurut abjad.',
        },
        {
          term: 'exactly_once (sekali saja)',
          meaning:
            'Argumen ketiga `UNIQUE`. Bila diisi `TRUE()`, hanya nilai yang muncul tepat sekali yang diambil. Dokumentasi Microsoft menyebutnya konsep unik dalam database, misalnya pelanggan yang baru sekali dilayani.',
        },
      ),

      h2('1. SORT tanpa menyentuh data asli'),
      table(
        ['Rumus', 'Hasil'],
        [
          [
            '`=SORT(C2:C11)`',
            'Americano, Americano, Croissant, Es kopi aren, Kopi susu, Kopi susu, Mocha, Mocha, Teh tarik, Teh tarik',
          ],
          [
            '`=SORT(A2:F11;6;-1)`, kolom menu dan total',
            'Kopi susu 90000, Kopi susu 54000, Teh tarik 48000, Mocha 46000, Es kopi aren 44000, Americano 30000, Teh tarik 24000, Mocha 23000, Croissant 20000, Americano 15000',
          ],
          [
            '`=TAKE(SORT(A2:F11;6;-1);3)`, kolom menu dan total',
            'Kopi susu 90000, Kopi susu 54000, Teh tarik 48000',
          ],
        ],
        'Dimasukkan sebagai array formula. `TAKE` dibahas di sub-bab 3.4. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Baris kedua mengurutkan seluruh tabel enam kolom berdasarkan kolom keenam, yaitu Total, dari besar ke kecil. Seluruh baris ikut pindah bersama, sehingga kesalahan sort satu kolom di sub-bab 2.1 tidak mungkin terjadi. Angka 6 adalah nomor kolom di dalam range, bukan kolom F sheet, sama seperti nomor kolom `VLOOKUP` di sub-bab 1.1.',
      ),

      h2('2. SORTBY dengan kolom lain sebagai kunci'),
      table(
        ['Rumus', 'Hasil'],
        [
          [
            '`=SORTBY(C2:C11;F2:F11;-1)`',
            'Kopi susu, Kopi susu, Teh tarik, Mocha, Es kopi aren, Americano, Teh tarik, Mocha, Croissant, Americano',
          ],
          [
            '`=SORTBY(B2:C11;B2:B11;1;F2:F11;-1)`',
            'Bandung dengan Kopi susu, Mocha, Americano, Mocha, lalu Bogor dengan Teh tarik, Es kopi aren, Croissant, lalu Depok dengan Kopi susu, Teh tarik, Americano',
          ],
        ],
        'Dimasukkan sebagai array formula. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Baris pertama mengambil kolom Menu saja, tetapi urutannya ditentukan kolom Total yang tidak ikut ditampilkan. `SORT` tidak bisa melakukan ini, karena kuncinya harus berada di dalam range yang diurutkan. Baris kedua adalah sort bertingkat dari sub-bab 2.1 dalam bentuk rumus, yaitu cabang naik, lalu Total turun di dalam setiap cabang. Hasilnya sama dengan sort menu di sub-bab itu, tanpa mengubah sheet Jual.',
      ),
      p(
        'Di Google Sheets, yang tidak punya `SORTBY`, bantuan Google menyebut `SORT` menerima range di luar data sebagai kolom kunci, sehingga `SORT(C2:C11, F2:F11, FALSE)` adalah padanannya menurut sintaks itu.',
      ),

      h2('3. UNIQUE'),
      table(
        ['Rumus', 'Hasil', 'Banyaknya'],
        [
          ['`=UNIQUE(B2:B11)`', 'Bandung, Bogor, Depok', '3'],
          [
            '`=UNIQUE(C2:C11)`',
            'Kopi susu, Es kopi aren, Americano, Mocha, Teh tarik, Croissant',
            '6',
          ],
          ['`=UNIQUE(C2:C11;FALSE();TRUE())`', 'Es kopi aren, Croissant', '2'],
          [
            '`=SORT(UNIQUE(C2:C11))`',
            'Americano, Croissant, Es kopi aren, Kopi susu, Mocha, Teh tarik',
            '6',
          ],
        ],
        'Dimasukkan sebagai array formula. Kolom banyaknya dari `ROWS` atas rumus yang sama, diketik biasa. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Daftar unik tampil dalam urutan kemunculan pertama, sehingga Kopi susu di atas karena ia transaksi pertama. Bungkus dengan `SORT` untuk urutan abjad. Baris ketiga memakai argumen sekali saja, dan hanya Es kopi aren dan Croissant yang terjual tepat sekali di data ini. Daftar seperti ini berguna untuk menemukan menu yang jarang laku.',
      ),
      p(
        'Bantuan Google mengingatkan hal yang sama dengan sub-bab 2.2. Bila hasilnya tampak berisi duplikat, periksa spasi di belakang dan format angka yang berbeda. `UNIQUE` hanya seakurat kebersihan datanya.',
      ),

      h2('4. Rekap yang menyusun dirinya sendiri'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=SORT(UNIQUE(B2:B11))` di kolom H', 'Bandung, Bogor, Depok'],
          ['`=SUMIFS(F2:F11;B2:B11;SORT(UNIQUE(B2:B11)))` di kolom I', '153000, 112000, 129000'],
          ['`=SUM(SUMIFS(F2:F11;B2:B11;SORT(UNIQUE(B2:B11))))` diketik biasa', '394000'],
        ],
        'Dua baris pertama dimasukkan sebagai array formula. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Kolom H berisi daftar cabang yang disusun rumus, dan kolom I memberikan seluruh daftar itu sebagai kriteria `SUMIFS`, sehingga `SUMIFS` menghasilkan satu total untuk setiap cabang. Baris ketiga adalah pemeriksa. Jumlah ketiga total, 394000, sama dengan total seluruh sheet Jual, artinya tidak ada transaksi yang terlewat. Kalau cabang Cianjur dibuka dan mulai mencatat transaksi, baris keempat muncul sendiri, asalkan range array formula di LibreOffice cukup besar.',
      ),

      h2('5. Menggabungkan SORT, UNIQUE, dan FILTER'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=SORT(UNIQUE(D2:D11))`', 'Kopi, Makanan, Teh'],
          ['`=SORT(FILTER(C2:C11;B2:B11="Bandung"))`', 'Americano, Kopi susu, Mocha, Mocha'],
          ['`=UNIQUE(FILTER(C2:C11;B2:B11="Bandung"))`', 'Kopi susu, Mocha, Americano'],
          ['`=COUNTA(UNIQUE(C2:C11))`', '6'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7, tiga baris pertama sebagai array formula',
      ),
      p(
        'Rumus gabungan dibaca dari dalam ke luar. Pada baris kedua, `FILTER` mengambil empat menu Bandung lebih dulu, lalu `SORT` mengurutkannya. Mocha muncul dua kali karena Bandung menjual Mocha di dua transaksi. Baris ketiga memakai `UNIQUE` sebagai pengganti `SORT`, sehingga Mocha hanya sekali, dan urutannya mengikuti kemunculan pertama di data.',
      ),
      p(
        'Baris keempat menghitung banyaknya menu berbeda, yaitu 6. Rumus ini punya jebakan yang perlu diingat. Di LibreOffice 24.2.7, yang belum mengenal `UNIQUE`, rumus yang sama tidak menampilkan error, melainkan 1. `COUNTA` menghitung sel error sebagai satu isi. Angka 1 yang tampak wajar itu bisa lolos ke laporan tanpa ada yang curiga. Uji rumus seperti ini di versi tertua yang dipakai tim, dengan jawaban yang sudah kamu ketahui.',
      ),

      h2('6. Urutan untuk nilai yang sama'),
      table(
        ['Urutan hasil', 'Menu', 'Jumlah'],
        [
          ['1', 'Kopi susu', '5'],
          ['2', 'Teh tarik', '4'],
          ['3', 'Kopi susu', '3'],
          ['4 sampai 7', 'Es kopi aren, Mocha, Americano, Teh tarik', '2'],
          ['8 sampai 10', 'Americano, Croissant, Mocha', '1'],
        ],
        '`=SORTBY(C2:C11;E2:E11;-1)` sebagai array formula. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Empat menu sama-sama bernilai 2. Dalam percobaan, keempatnya tampil sesuai urutan barisnya di tabel Jual, yaitu baris 3, 5, 7, dan 11. Hal yang sama terjadi untuk tiga menu bernilai 1. Jangan mengandalkan urutan ini untuk laporan. Bila urutan nilai yang sama penting, tambahkan kunci kedua seperti di bagian 2, misalnya Total dari besar ke kecil.',
      ),

      h2('7. Tiga cara membuat rekap yang menyusun dirinya'),
      table(
        ['Cara', 'Di mana berjalan', 'Hasil dalam percobaan'],
        [
          [
            'Satu rumus yang menumpahkan hasilnya',
            'Excel untuk Microsoft 365 dan Google Sheets',
            'Tidak diuji di sini, perilakunya dari dokumentasi',
          ],
          [
            'Array formula di range tetap, `{=IFERROR(SORT(UNIQUE(B2:B11));"")}` di lima sel',
            'LibreOffice 25.8',
            'Bandung, Bogor, Depok, lalu `#N/A` di dua sel kelebihan walau sudah dibungkus `IFERROR`',
          ],
          [
            'Rumus biasa per sel, `=IFERROR(INDEX(SORT(UNIQUE($B$2:$B$11));ROW()-1);"")` disalin ke bawah',
            'LibreOffice 25.8',
            'Bandung, Bogor, Depok, lalu sel kosong. `SUMIFS` di sebelahnya berjumlah 394000',
          ],
        ],
        'Dua baris terakhir dihitung di LibreOffice Calc 25.8.7. Ketiga cara butuh `SORT` dan `UNIQUE`, sehingga tidak berjalan di LibreOffice 24.2',
      ),
      p(
        'Baris kedua adalah jebakan yang dibahas di sub-bab 3.1. `IFERROR` hanya menangkap error yang terjadi di dalam perhitungan, sedangkan `#N/A` di sel kelebihan muncul karena range yang dipilih lebih besar dari hasilnya. Baris ketiga menghindari masalah itu, karena setiap sel adalah rumus biasa yang mengambil isi daftar ke sekian. Saat isinya habis, `INDEX` memberi error yang benar-benar terjadi di dalam rumus, sehingga `IFERROR` bisa menangkapnya.',
      ),
      p(
        'Untuk LibreOffice 24.2 dan Excel versi lama, ketiga cara itu tidak tersedia. Jalan keluarnya adalah daftar cabang yang diketik sekali dengan tangan, ditambah `SUMIFS` per baris dari sub-bab 3.5 Spreadsheet Dasar. Daftar itu harus diperbarui saat ada cabang baru, tetapi rumusnya berjalan di semua versi.',
      ),

      h2('Coba sendiri'),
      table(
        ['Soal', 'Rumus yang benar', 'Hasil'],
        [
          ['Daftar kategori terurut', '`=SORT(UNIQUE(D2:D11))`', 'Kopi, Makanan, Teh'],
          [
            'Menu yang hanya terjual sekali',
            '`=UNIQUE(C2:C11;FALSE();TRUE())`',
            'Es kopi aren, Croissant',
          ],
          [
            'Tabel diurutkan menurut Total dari besar',
            '`=SORT(A2:F11;6;-1)`',
            'Baris pertama Depok Kopi susu 90000',
          ],
          [
            'Cabang terurut, lalu Total terbesar di setiap cabang',
            '`=SORTBY(B2:C11;B2:B11;1;F2:F11;-1)`',
            'Empat baris Bandung, tiga Bogor, tiga Depok',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 sebagai array formula',
      ),

      h2('Rangkuman'),
      ul(
        '`SORT` mengurutkan salinan data, dan data asli tidak berubah. Nomor kolomnya dihitung dari range, bukan dari sheet.',
        'Excel dan LibreOffice memakai 1 dan -1 untuk urutan, Google Sheets memakai `TRUE` dan `FALSE` yang wajib ditulis.',
        '`SORTBY` mengurutkan berdasarkan kolom lain, termasuk kolom yang tidak ditampilkan. Google Sheets memakai `SORT` dengan range kunci.',
        '`UNIQUE` mengambil daftar tanpa duplikat sesuai urutan kemunculan pertama. Argumen ketiga mengambil yang muncul sekali saja.',
        '`SUMIFS` dengan `SORT(UNIQUE(...))` sebagai kriteria membuat rekap yang menambah barisnya sendiri.',
        'Bersihkan data sebelum `UNIQUE`, karena spasi dan format membuat duplikat palsu.',
      ),

      h2('Studi kasus di project nyata'),
      table(
        ['Sel atau range', 'Isi', 'Kegunaan'],
        [
          ['`A2:A11`', '`=SORT(UNIQUE(Jual!B2:B500))`', 'Daftar cabang'],
          ['`B2:B11`', '`=SUMIFS(Jual!F2:F500;Jual!B2:B500;A2:A11)`', 'Omzet per cabang'],
          ['`B13`', '`=SUM(B2:B11)-SUM(Jual!F2:F500)`', 'Harus 0'],
          [
            '`D2:D21`',
            '`=SORT(UNIQUE(Jual!C2:C500;FALSE();TRUE()))`',
            'Menu yang baru sekali terjual',
          ],
        ],
        'Sheet Rekap milik Bu Rina di LibreOffice. Range array dipilih sedikit lebih besar dari kebutuhan',
      ),
      p(
        'Sel `B13` adalah pengaman. Selisih antara jumlah rekap dan jumlah seluruh data harus 0. Kalau suatu hari range `A2:A11` tidak cukup untuk semua cabang, selisihnya menjadi angka negatif, dan Bu Rina tahu range-nya perlu diperbesar. Sel kelebihan di kolom A berisi `#N/A`, dan dalam percobaan, `SUMIFS` dengan kriteria `#N/A` ikut menghasilkan `#N/A`. Kolom B dibungkus `IFERROR` dengan teks kosong, yang berhasil karena errornya berasal dari dalam rumus `SUMIFS`, bukan dari ukuran range. Untuk kolom A sendiri, pola `INDEX` per sel dari sub-bab 3.1 adalah pilihan bila `#N/A` harus hilang.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =SORT(UNIQUE(C2:C11)) diketik biasa    ->  Americano saja
        =SORT(C2:C11) di LibreOffice 24.2      ->  #NAME?
        `,
        { caption: 'Baris pertama di LibreOffice Calc 25.8.7, baris kedua di 24.2.7' },
      ),
      p(
        'Seperti di sub-bab 3.1, nilai tunggal berarti rumus perlu dimasukkan sebagai array formula, dan `#NAME?` berarti versinya belum mengenal fungsi itu. Error yang khas sub-bab ini adalah rumus dari Google yang ditempel ke Excel atau LibreOffice, atau sebaliknya, karena argumen urutan `SORT` berbeda jenisnya.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Urutan terbalik atau tidak terurut',
            'Argumen urutan gaya Google dipakai di Excel atau LibreOffice',
            'Pakai 1 atau -1',
          ],
          [
            'Error di Google Sheets',
            '`SORT` tanpa argumen urutan, atau memakai `SORTBY`',
            'Tulis `TRUE` atau `FALSE`, dan pakai range sebagai kunci',
          ],
          [
            'Daftar unik berisi nama yang tampak sama',
            'Spasi atau huruf berbeda',
            'Bersihkan data',
          ],
          [
            'Rekap kurang dari total',
            'Range array formula terlalu kecil',
            'Perbesar range dan pasang sel pemeriksa',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis nomor kolom sesuai huruf sheet',
            'Total ada di kolom F, jadi 6',
            'Kebetulan benar hanya bila range dimulai dari kolom A',
          ],
          [
            'Menyalin rumus `SORT` dari tutorial Google',
            'Fungsinya sama',
            'Argumen `TRUE` dan `FALSE` berbeda arti dengan 1 dan -1',
          ],
          [
            'Mengurutkan dengan menu padahal butuh laporan yang terus berubah',
            'Hasilnya langsung terlihat',
            'Urutan rusak lagi saat data baru masuk',
          ],
          [
            'Tidak memeriksa jumlah rekap',
            'Rumusnya terlihat benar',
            'Cabang yang terpotong tidak pernah ketahuan',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir mudah dicegah dengan satu sel pemeriksa, seperti `B13` di studi kasus. Biasakan setiap rekap punya pemeriksa yang membandingkannya dengan total data asli.',
      ),
      callout(
        'tip',
        'SORTBY untuk tampilan, SORT untuk tabel utuh',
        'Pakai `SORT` bila seluruh tabel ikut diurutkan dan kuncinya ada di dalamnya. Pakai `SORTBY` bila yang ditampilkan hanya sebagian kolom, atau kuncinya kolom lain. Dokumentasi Microsoft sendiri menyarankan `SORTBY` untuk data di grid.',
      ),

      references(
        {
          label: 'SORT function',
          href: 'https://support.microsoft.com/en-us/excel/functions/sort-function',
          source: 'Microsoft Support',
        },
        {
          label: 'SORTBY function',
          href: 'https://support.microsoft.com/en-us/excel/functions/sortby-function',
          source: 'Microsoft Support',
        },
        {
          label: 'UNIQUE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/unique-function',
          source: 'Microsoft Support',
        },
        {
          label: 'SORT function',
          href: 'https://support.google.com/docs/answer/3093150',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'UNIQUE function',
          href: 'https://support.google.com/docs/answer/10522653',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'SORT function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_sort.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'SORTBY function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_sortby.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'UNIQUE function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_unique.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'sequence-dan-penyusun-array',
    'SEQUENCE dan Fungsi Penyusun Array',
    11,
    'Membuat deret angka dan tanggal dengan SEQUENCE, lalu memilih, mengambil, membuang, menumpuk, dan memecah array dengan CHOOSECOLS, TAKE, DROP, VSTACK, HSTACK, TOCOL, dan TEXTSPLIT.',
    [
      p(
        'Bu Rina membuat jadwal piket mingguan. Kolom tanggalnya berisi tujuh hari mulai 1 Agustus, dan ia biasa mengisinya dengan fill handle dari Bab 1. Untuk laporan, ia juga ingin tiga transaksi terbesar saja, hanya kolom menu dan total, dan nomor nota yang dipecah menjadi kode cabang, tanggal, dan nomor urut, seperti di sub-bab 4.1 Spreadsheet Dasar tetapi dengan satu rumus.',
      ),
      p(
        'Fungsi di sub-bab ini tidak menghitung apa pun. Mereka membentuk array, yaitu membuat deret baru, memilih sebagian kolom atau baris, menumpuk dua range, atau memecah teks. Hampir semuanya baru tersedia di Excel 2024, LibreOffice 25.8, dan sebagian di Google Sheets, jadi tabel ketersediaan di sub-bab 3.1 sangat relevan di sini.',
      ),
      tabelJual,

      terms(
        {
          term: 'SEQUENCE',
          meaning:
            'Membuat deret angka, dengan sintaks `SEQUENCE(baris;kolom;mulai;langkah)`, dibaca "si-kuens" yang berarti urutan. `=SEQUENCE(4;1;10;5)` menghasilkan 10, 15, 20, 25. Bantuan LibreOffice menyebut deret diisi dari baris pertama ke kanan, lalu turun, sehingga `=SEQUENCE(2;3)` berisi 1, 2, 3 di baris pertama dan 4, 5, 6 di baris kedua. Kolom, mulai, dan langkah boleh dikosongkan, dengan nilai bawaan 1.',
        },
        {
          term: 'CHOOSECOLS dan CHOOSEROWS',
          meaning:
            'Memilih kolom atau baris tertentu dari sebuah array berdasarkan nomornya. `CHOOSECOLS(A2:F11;3;6)` mengambil kolom ketiga dan keenam, yaitu Menu dan Total. Nomor dihitung dari kolom pertama array, bukan dari kolom A sheet, sehingga untuk array yang dimulai di kolom C, nomor 1 berarti kolom C.',
        },
        {
          term: 'TAKE dan DROP',
          meaning:
            '`TAKE` mengambil sejumlah baris atau kolom dari awal array, dan `DROP` membuang sejumlah baris atau kolom dari awal. Bantuan LibreOffice menyebut angka negatif di `TAKE` mengambil dari akhir array. Keduanya berpasangan, seperti mengambil tiga kartu teratas dari tumpukan atau membuang dua kartu teratas lalu memakai sisanya.',
        },
        {
          term: 'VSTACK dan HSTACK',
          meaning:
            'Menumpuk beberapa array. Huruf V berasal dari vertical dan H dari horizontal. `VSTACK` menumpuk ke bawah, `HSTACK` menyambung ke samping. Berguna untuk menggabungkan data dari dua sheet atau dua bulan, seperti `VSTACK(Agustus!A2:F200;September!A2:F200)` di studi kasus. Data yang ditumpuk sebaiknya punya kolom yang sama urutannya.',
        },
        {
          term: 'TOCOL dan TEXTSPLIT',
          meaning:
            '`TOCOL` meratakan array menjadi satu kolom. `TEXTSPLIT` memecah teks menjadi beberapa sel berdasarkan pemisah. Google Sheets tidak mencantumkan `TEXTSPLIT`, dan punya `SPLIT` untuk tugas yang sama.',
        },
      ),

      h2('1. SEQUENCE untuk deret'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=SEQUENCE(5)`', '1, 2, 3, 4, 5 dalam satu kolom'],
          ['`=SEQUENCE(2;3)`', '1, 2, 3 di baris pertama, 4, 5, 6 di baris kedua'],
          ['`=SEQUENCE(4;1;10;5)`', '10, 15, 20, 25'],
          ['`=DATE(2026;8;1)+SEQUENCE(7)-1`', '01/08/2026 sampai 07/08/2026'],
          ['`=SUM(SEQUENCE(5))` diketik biasa', '15'],
        ],
        'Empat baris pertama dimasukkan sebagai array formula. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Baris keempat adalah pola yang paling sering dipakai. Tanggal adalah angka, seperti di sub-bab 4.5 Spreadsheet Dasar, sehingga menambahkan deret 1 sampai 7 lalu dikurangi 1 ke tanggal awal menghasilkan tujuh tanggal berurutan. Mengganti tanggal awal mengganti seluruh jadwal. Bantuan LibreOffice menyebut `SEQUENCE` harus dimasukkan sebagai array formula bila baris dan kolomnya lebih dari 1, dan ukuran array tidak berubah bila sel acuannya berubah, sehingga untuk jadwal yang panjangnya berganti, kamu harus memasukkannya ulang.',
      ),

      h2('2. Memilih, mengambil, dan membuang'),
      table(
        ['Rumus', 'Hasil'],
        [
          [
            '`=CHOOSECOLS(A2:F11;3;6)`',
            'Dua kolom, Menu dan Total, sepuluh baris, mulai Kopi susu 54000',
          ],
          [
            '`=TAKE(SORT(A2:F11;6;-1);3)`',
            'Tiga baris teratas setelah diurutkan Total turun, yaitu Kopi susu 90000, Kopi susu 54000, Teh tarik 48000',
          ],
          ['`=TAKE(SORT(F2:F11;1;-1);1)` diketik biasa', '90000, Total terbesar'],
          ['`=DROP(C2:C11;2)`', 'Delapan menu, mulai Americano, dua baris pertama dibuang'],
        ],
        'Dimasukkan sebagai array formula kecuali yang ditandai. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Gabungan `TAKE` dan `SORT` adalah cara modern membuat daftar teratas, yang di Excel lama butuh `LARGE` dan lookup. Untuk laporan tiga transaksi terbesar hanya dengan menu dan total, gabungkan ketiganya, yaitu `CHOOSECOLS(TAKE(SORT(A2:F11;6;-1);3);3;6)`, yang dibaca dari dalam, urutkan, ambil tiga, lalu pilih dua kolom. Dalam percobaan hasilnya Kopi susu 90000, Kopi susu 54000, dan Teh tarik 48000.',
      ),

      h2('3. Menumpuk dan meratakan'),
      table(
        ['Rumus', 'Hasil'],
        [
          [
            '`=VSTACK(C2:C3;C10:C11)`',
            'Kopi susu, Es kopi aren, Mocha, Teh tarik dalam satu kolom',
          ],
          ['`=HSTACK(C2:C3;F2:F3)`', 'Kopi susu 54000, lalu Es kopi aren 44000, dua kolom'],
          ['`=TOCOL(B2:C3)`', 'Bandung, Kopi susu, Bogor, Es kopi aren, dibaca baris demi baris'],
        ],
        'Dimasukkan sebagai array formula. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        '`VSTACK` berguna saat transaksi Agustus dan September ada di dua sheet, karena `=VSTACK(Agustus!A2:F200;September!A2:F200)` menghasilkan satu tabel gabungan yang bisa langsung diberikan ke `FILTER` atau `SORT`. `TOCOL` membaca array baris demi baris secara bawaan, sehingga kolom B dan C saling berselang. Untuk tabel Google Sheets, bantuan Google mencantumkan `VSTACK`, `HSTACK`, dan `TOCOL` di daftar fungsinya.',
      ),

      h2('4. TEXTSPLIT untuk memecah teks'),
      code('text', `=TEXTSPLIT("BDG-20260801-001";"-")`, {
        caption:
          'Hasilnya BDG, 20260801, dan 001 di tiga sel sebaris. Dimasukkan sebagai array formula di LibreOffice Calc 25.8.7. Di 24.2.7 hasilnya `#NAME?`',
      }),
      p(
        'Di sub-bab 4.1 Spreadsheet Dasar, memecah nota butuh `LEFT`, `MID`, `FIND`, dan perhitungan posisi. `TEXTSPLIT` mengerjakannya dalam satu rumus, dan tetap benar bila panjang bagiannya berubah. Hasilnya teks, sehingga 001 tetap 001, tidak menjadi 1 seperti saat dipecah dengan menu Text to Columns di sub-bab yang sama. Di Google Sheets, yang tidak mencantumkan `TEXTSPLIT`, bantuan Google menulis `SPLIT(text, delimiter)` untuk tugas ini. Perilaku `SPLIT` pada angka seperti 001 tidak diuji di sini.',
      ),

      h2('5. Langkah demi langkah membuat jadwal tujuh hari'),
      steps(
        {
          title: 'Tentukan tanggal awal',
          body: 'Jadwal dimulai 1 Agustus 2026, yang dibuat dengan `DATE(2026;8;1)`.',
        },
        {
          title: 'Buat deret tujuh angka',
          body: '`SEQUENCE(7)` menghasilkan 1 sampai 7. Dikurangi 1, deretnya menjadi 0 sampai 6, yaitu jarak hari dari tanggal awal.',
        },
        {
          title: 'Tambahkan ke tanggal awal',
          body: 'Pilih tujuh sel ke bawah, ketik `=DATE(2026;8;1)+SEQUENCE(7)-1`, lalu `Ctrl+Shift+Enter` di LibreOffice 25.8.',
        },
        {
          title: 'Atur formatnya',
          body: 'Hasilnya berupa nomor seri tanggal, seperti 46235. Format sebagai tanggal supaya tampil 01/08/2026 sampai 07/08/2026.',
        },
      ),
      p(
        'Langkah keempat penting karena tanggal adalah angka, seperti dibahas di sub-bab 4.5 Spreadsheet Dasar. Dalam percobaan, rumus yang sama diketik biasa hanya menampilkan 46235, nomor seri 1 Agustus 2026, tanpa format tanggal. Begitu formatnya diatur, ketujuh sel tampil sebagai tanggal berurutan.',
      ),

      h2('6. Mengambil dari awal dan dari akhir'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=TAKE(SORT(F2:F11);2)`', '15000, 20000, dua total terkecil'],
          ['`=TAKE(SORT(F2:F11);-1)`', '90000, satu total dari akhir'],
          ['`=DROP(C2:C11;2)`', 'Delapan menu, tanpa dua baris pertama'],
          ['`=SEQUENCE(3;1;0;25000)`', '0, 25000, 50000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 sebagai array formula',
      ),
      p(
        'Angka negatif di `TAKE` mengambil dari akhir, sesuai bantuan LibreOffice. Karena `SORT` mengurutkan naik, satu nilai terakhir adalah yang terbesar. Baris terakhir membuat batas bawah rentang yang sama dengan pengelompokan pivot di sub-bab 4.3, yaitu 0, 25000, dan 50000. Deret seperti ini berguna sebagai kolom bantu saat kamu ingin membuat rekap per rentang dengan rumus, bukan dengan pivot.',
      ),

      h2('7. Membaca rumus gabungan dari dalam'),
      p(
        'Fungsi penyusun array paling berguna saat digabung. Rumus `=CHOOSECOLS(TAKE(SORT(A2:F11;6;-1);3);3;6)` tampak rumit, tetapi bisa dibaca dalam tiga langkah dari dalam ke luar.',
      ),
      steps(
        {
          title: 'SORT',
          body: '`SORT(A2:F11;6;-1)` mengurutkan seluruh tabel menurut kolom keenam, Total, dari besar ke kecil.',
        },
        {
          title: 'TAKE',
          body: '`TAKE(...;3)` mengambil tiga baris teratas dari hasil itu, yaitu tiga transaksi terbesar.',
        },
        {
          title: 'CHOOSECOLS',
          body: '`CHOOSECOLS(...;3;6)` hanya menyisakan kolom Menu dan Total. Hasilnya Kopi susu 90000, Kopi susu 54000, dan Teh tarik 48000.',
        },
      ),
      p(
        'Hasil itu dihitung di LibreOffice Calc 25.8.7 sebagai array formula tiga baris dan dua kolom. Cara membaca dari dalam ke luar berlaku untuk setiap rumus bertingkat. Bila hasil akhirnya salah, uji setiap lapisan di sel terpisah, dimulai dari yang paling dalam, sampai kamu menemukan lapisan yang pertama kali memberi hasil yang tidak terduga.',
      ),

      h2('8. Di mana fungsi ini tersedia'),
      table(
        ['Fungsi', 'Google Sheets', 'LibreOffice 25.8', 'LibreOffice 24.2'],
        [
          ['`SEQUENCE`', 'Ada', 'Ada', 'Tidak ada'],
          ['`CHOOSECOLS` dan `CHOOSEROWS`', 'Ada', 'Ada', 'Tidak ada'],
          ['`TAKE` dan `DROP`', 'Tidak tercantum', 'Ada', 'Tidak ada'],
          ['`VSTACK` dan `HSTACK`', 'Ada', 'Ada', 'Tidak ada'],
          ['`TOCOL` dan `TOROW`', 'Ada', 'Ada', 'Tidak ada'],
          ['`TEXTSPLIT`', 'Tidak tercantum, pakai `SPLIT`', 'Ada', 'Tidak ada'],
        ],
        'Kolom Google dari daftar fungsi Google Sheets. Kolom LibreOffice dari percobaan ketersediaan di sub-bab 3.1 dan catatan available since di bantuannya',
      ),
      p(
        'Tabel ini menjelaskan kenapa studi kasus di bawah memisahkan laporan modern ke file sendiri. Dari enam baris, `TAKE`, `DROP`, dan `TEXTSPLIT` tidak tercantum di Google Sheets, dan tidak satu pun tersedia di LibreOffice 24.2. Rumus `CHOOSECOLS(TAKE(...))` di bagian 7, misalnya, tidak berjalan di Google Sheets karena `TAKE` tidak tercantum di daftar fungsinya.',
      ),
      p(
        'Untuk file yang dibuka di Google Sheets, `TAKE` bisa diganti `CHOOSEROWS` dengan nomor baris yang diinginkan, karena keduanya mengambil baris dari array. `CHOOSEROWS` dengan nomor 1, 2, dan 3 mengambil tiga baris pertama, sama seperti `TAKE` dengan angka 3. Di LibreOffice 25.8, `=CHOOSEROWS(SORT(F2:F11;1;-1);1;2;3)` dan `=TAKE(SORT(F2:F11;1;-1);3)` sama-sama memberi 90000, 54000, dan 48000. Hasil di Google Sheets tidak diuji di sini, tetapi kedua fungsi tercantum di daftar fungsinya dengan arti yang sama.',
      ),

      h2('Coba sendiri'),
      table(
        ['Soal', 'Rumus yang benar', 'Hasil'],
        [
          ['Deret 10, 15, 20, 25', '`=SEQUENCE(4;1;10;5)`', '10, 15, 20, 25'],
          [
            'Tabel angka dua baris tiga kolom',
            '`=SEQUENCE(2;3)`',
            'Baris pertama 1, 2, 3, baris kedua 4, 5, 6',
          ],
          [
            'Dua menu pertama dan dua menu terakhir dalam satu kolom',
            '`=VSTACK(C2:C3;C10:C11)`',
            'Kopi susu, Es kopi aren, Mocha, Teh tarik',
          ],
          [
            'Pecah kode BDG-20260801-001',
            '`=TEXTSPLIT("BDG-20260801-001";"-")`',
            'BDG, 20260801, 001',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 sebagai array formula',
      ),

      h2('Rangkuman'),
      ul(
        '`SEQUENCE` membuat deret angka, dan ditambah ke tanggal untuk membuat deret tanggal.',
        '`CHOOSECOLS` memilih kolom, `TAKE` mengambil dari awal atau akhir, `DROP` membuang dari awal.',
        '`TAKE(SORT(...);n)` adalah cara singkat membuat daftar n teratas.',
        '`VSTACK` menumpuk ke bawah, `HSTACK` ke samping, `TOCOL` meratakan menjadi satu kolom.',
        '`TEXTSPLIT` memecah teks dengan pemisah. Google Sheets memakai `SPLIT`.',
        'Fungsi-fungsi ini baru ada di Excel 2024 dan LibreOffice 25.8, dan sebagian di Google Sheets.',
      ),

      h2('Studi kasus di project nyata'),
      table(
        ['Bagian laporan', 'Rumus'],
        [
          ['Tanggal minggu ini', '`=B1+SEQUENCE(7)-1` dengan `B1` berisi tanggal Senin'],
          [
            'Tiga transaksi terbesar, menu dan total',
            '`=CHOOSECOLS(TAKE(SORT(Jual!A2:F500;6;-1);3);3;6)`',
          ],
          ['Transaksi dua bulan sekaligus', '`=VSTACK(Agustus!A2:F200;September!A2:F200)`'],
        ],
        'Sheet Mingguan Bu Rina di LibreOffice 25.8. Rumus di baris kedua dan ketiga adalah gabungan fungsi yang masing-masing diuji di atas',
      ),
      p(
        'Untuk file yang juga dibuka di laptop kasir dengan LibreOffice 24.2, semua rumus ini menghasilkan `#NAME?`. Bu Rina memisahkan laporan modern ini ke file sendiri yang hanya ia buka, dan file kasir tetap memakai fungsi dari Spreadsheet Dasar dan Bab 1. Memisahkan file berdasarkan versi pemakainya lebih aman daripada berharap semua orang memperbarui aplikasi di hari yang sama.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =TEXTSPLIT("a-b";"-") di LibreOffice 24.2    ->  #NAME?
        =SEQUENCE(2;3) diketik biasa di 25.8         ->  1 saja
        `,
        { caption: 'Dihitung di LibreOffice Calc 24.2.7 dan 25.8.7' },
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#NAME?`',
            'Fungsi belum ada di versi itu',
            'Excel 2024, LibreOffice 25.8, atau cara lama',
          ],
          [
            'Hanya nilai pertama',
            'Array formula belum dipakai di LibreOffice',
            '`Ctrl+Shift+Enter` dengan range terpilih',
          ],
          [
            'Jadwal tidak memanjang',
            'Ukuran array formula tetap',
            'Masukkan ulang dengan range yang lebih besar',
          ],
          [
            'Kolom yang salah terambil',
            'Nomor kolom `CHOOSECOLS` dihitung dari sheet',
            'Hitung dari kolom pertama range',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `TEXTSPLIT` di file bersama',
            'Rumusnya pendek',
            'Pemakai versi lama melihat `#NAME?`',
          ],
          [
            'Mengharap `TOCOL` membaca kolom demi kolom',
            'Namanya to column',
            'Bawaannya baris demi baris',
          ],
          [
            'Menumpuk range dengan jumlah kolom berbeda',
            'Datanya mirip',
            'Hasilnya tidak rapi dan butuh pemeriksaan',
          ],
          [
            'Mengganti fill handle dengan `SEQUENCE` di semua tempat',
            'Terlihat modern',
            'Untuk data yang diketik sekali, fill handle sudah cukup',
          ],
        ],
      ),
      p(
        'Fungsi baru bukan pengganti wajib untuk cara lama. Pakai bila ia membuat rumus lebih pendek dan lebih tahan perubahan, seperti `TEXTSPLIT` dibanding `MID` dan `FIND`, dan tinggalkan bila pemakai filemu belum bisa membukanya.',
      ),
      callout(
        'tip',
        'Bangun dari dalam',
        'Rumus seperti `CHOOSECOLS(TAKE(SORT(...)))` dibuat selangkah demi selangkah. Tulis `SORT` dulu dan lihat hasilnya, lalu bungkus dengan `TAKE`, lalu `CHOOSECOLS`. Setiap langkah bisa diperiksa sendiri.',
      ),

      references(
        {
          label: 'SEQUENCE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/sequence-function',
          source: 'Microsoft Support',
        },
        {
          label: 'TAKE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/take-function',
          source: 'Microsoft Support',
        },
        {
          label: 'TEXTSPLIT function',
          href: 'https://support.microsoft.com/en-us/excel/functions/textsplit-function',
          source: 'Microsoft Support',
        },
        {
          label: 'SEQUENCE function',
          href: 'https://support.google.com/docs/answer/9368244',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'SPLIT function',
          href: 'https://support.google.com/docs/answer/3094136',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'SEQUENCE function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_sequence.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'TAKE function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_take.html',
          source: 'LibreOffice Help',
          note: 'Tersedia sejak LibreOffice 25.8',
        },
        {
          label: 'TEXTSPLIT function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_textsplit.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'let',
    'LET, Memberi Nama di Dalam Rumus',
    11,
    'Memberi nama pada bagian rumus dengan LET supaya rumus panjang mudah dibaca, tidak menghitung bagian yang sama berulang kali, dan mudah diubah.',
    [
      p(
        'Rumus rata-rata transaksi Bandung yang ditulis Bu Rina berbunyi `=SUMIFS(F2:F11;B2:B11;"Bandung")/COUNTIFS(B2:B11;"Bandung")`. Rumus itu benar, tetapi kata Bandung ditulis dua kali, dan setiap kali cabangnya diganti, dua tempat harus diubah. Rumus laporannya yang lain lebih buruk, dengan `FILTER` yang sama ditulis tiga kali di satu rumus.',
      ),
      p(
        '`LET` memberi nama pada nilai atau perhitungan di dalam satu rumus, lalu nama itu dipakai seperti variabel. Analoginya adalah catatan kecil di pinggir kertas hitungan, misalnya total sama dengan sekian, yang kemudian kamu pakai berkali-kali tanpa menghitung ulang. Batasnya, catatan itu hanya berlaku di dalam rumus itu sendiri, tidak terlihat dari sel lain.',
      ),

      terms(
        {
          term: 'LET',
          meaning:
            'Fungsi yang memberi nama pada hasil perhitungan, dengan sintaks `LET(nama1;nilai1;nama2;nilai2;...;perhitungan)`. Kata let dalam bahasa Inggris berarti biarkan, seperti dalam kalimat matematika misalkan x sama dengan 5. Argumen terakhir selalu perhitungan yang memakai nama-nama itu. Dokumentasi Microsoft menyebut LET mendukung sampai 126 pasangan nama dan nilai.',
        },
        {
          term: 'name (nama)',
          meaning:
            'Pengenal di dalam `LET`. Dokumentasi Microsoft dan bantuan LibreOffice menyebut nama harus diawali huruf dan tidak boleh bentrok dengan sintaks range, sehingga A1 atau B2 tidak bisa dipakai sebagai nama. Bantuan Google menyebut penggunaannya tidak membedakan huruf besar kecil. Pilih kata yang menjelaskan isinya, seperti total atau bandung, bukan huruf tunggal, supaya rumusnya terbaca seperti kalimat.',
        },
        {
          term: 'scope (cakupan)',
          meaning:
            'Wilayah tempat sebuah nama berlaku. Bantuan LibreOffice menyebut nama di `LET` hanya berlaku di dalam fungsi `LET` itu, berbeda dengan named range dari sub-bab 2.5 Spreadsheet Dasar yang berlaku di seluruh file.',
        },
        {
          term: 'evaluasi sekali',
          meaning:
            'Bagian yang diberi nama dihitung satu kali, lalu hasilnya dipakai ulang. Dokumentasi Microsoft menyebut ini meningkatkan performa, dan bantuan Google menyebut nilai di `LET` dievaluasi hanya sekali walau dipakai berkali-kali. Untuk data kecil seperti tabel Jual, bedanya tidak terasa. Untuk `FILTER` di ribuan baris yang dipakai tiga kali, menghitungnya sekali berarti sheet terasa lebih cepat.',
        },
      ),

      h2('1. Rumus yang sama, lebih mudah dibaca'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=SUMIFS(F2:F11;B2:B11;"Bandung")/COUNTIFS(B2:B11;"Bandung")`', '38250'],
          [
            '`=LET(total;SUMIFS(F2:F11;B2:B11;"Bandung");jumlah;COUNTIFS(B2:B11;"Bandung");total/jumlah)`',
            '38250',
          ],
          ['`=LET(data;FILTER(F2:F11;B2:B11="Bandung");SUM(data)/ROWS(data))`', '38250'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. Di 24.2.7 dua baris terakhir menghasilkan `#NAME?`',
      ),
      steps(
        {
          title: 'Beri nama total',
          body: '`total;SUMIFS(F2:F11;B2:B11;"Bandung")` berarti nama total berisi hasil `SUMIFS`, yaitu 153000.',
        },
        {
          title: 'Beri nama jumlah',
          body: '`jumlah;COUNTIFS(B2:B11;"Bandung")` berarti nama jumlah berisi 4.',
        },
        {
          title: 'Tulis perhitungannya',
          body: 'Argumen terakhir, `total/jumlah`, dibaca seperti kalimat. Hasilnya 153000 dibagi 4, yaitu 38250.',
        },
      ),
      p(
        'Ketiga rumus memberi hasil yang sama, tetapi yang kedua dan ketiga bisa dibaca seperti kalimat. Rumus ketiga memperlihatkan kekuatan `LET` sebenarnya. `FILTER` hanya ditulis sekali, lalu hasilnya dipakai oleh `SUM` dan `ROWS`. Tanpa `LET`, `FILTER` yang sama harus ditulis dua kali.',
      ),

      h2('2. Nama yang memakai nama sebelumnya'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=LET(x;5;y;x*2;x+y)`', '15'],
          ['`=LET(harga;18000;diskon;10%;harga*(1-diskon))`', '16200'],
          ['`=LET(A1;5;A1*2)`', '`#VALUE!`'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Baris pertama memperlihatkan bahwa nama boleh dipakai di nilai nama berikutnya. y dihitung dari x, lalu perhitungan akhir memakai keduanya. Baris kedua adalah pola yang sangat praktis. Angka penting seperti harga dan persen diskon diletakkan di awal rumus dengan nama yang jelas, sehingga siapa pun yang membaca langsung tahu angka mana yang bisa diubah. Baris ketiga adalah nama yang tidak sah, karena A1 bentrok dengan alamat sel.',
      ),

      h2('3. Kapan LET membantu'),
      table(
        ['Situasi', 'Pakai LET?'],
        [
          ['Bagian rumus yang sama ditulis dua kali atau lebih', 'Ya, tulis sekali dan beri nama'],
          ['Rumus panjang dengan angka penting di tengahnya', 'Ya, beri nama angkanya di awal'],
          ['Rumus pendek satu fungsi', 'Tidak perlu'],
          ['File dibuka di Excel 2019 atau LibreOffice 24.2', 'Tidak, `LET` belum ada di sana'],
          [
            'Nilai yang dipakai di banyak sel berbeda',
            'Tidak, pakai sel tersendiri atau named range',
          ],
        ],
        'Ketersediaan dari daftar fungsi Microsoft dan catatan available since LibreOffice',
      ),
      p(
        'Baris terakhir adalah batas yang penting. `LET` hanya berlaku di satu rumus. Kalau tarif diskon 10 persen dipakai di seratus sel, menyimpannya di satu sel bernama, seperti sub-bab 2.5 Spreadsheet Dasar, lebih baik daripada menulis `LET` dengan 10 persen di seratus rumus.',
      ),

      h2('4. Langkah demi langkah menulis ulang rumus panjang'),
      p(
        'Cara termudah memakai `LET` adalah tidak menulisnya dari nol, tetapi mengubah rumus yang sudah benar. Mulai dari rumus rata-rata Bandung tanpa `LET`, `=SUMIFS(F2:F11;B2:B11;"Bandung")/COUNTIFS(B2:B11;"Bandung")`, yang menghasilkan 38250.',
      ),
      steps(
        {
          title: 'Kenali bagian yang punya arti',
          body: 'Rumus itu terdiri dari dua bagian, total omzet Bandung dan banyaknya transaksi Bandung, lalu satu pembagian.',
        },
        {
          title: 'Beri nama setiap bagian',
          body: 'Bagian pertama diberi nama total, bagian kedua diberi nama jumlah. Nama sebaiknya kata biasa yang menjelaskan isinya.',
        },
        {
          title: 'Susun pasangan nama dan nilai',
          body: 'Tulis `LET(total;SUMIFS(F2:F11;B2:B11;"Bandung");jumlah;COUNTIFS(B2:B11;"Bandung");` lalu sisakan argumen terakhir.',
        },
        {
          title: 'Tulis perhitungan akhir',
          body: 'Argumen terakhir adalah `total/jumlah`, lalu tutup kurungnya.',
        },
        {
          title: 'Bandingkan hasilnya',
          body: 'Rumus `LET` harus memberi hasil yang sama dengan rumus lama, yaitu 38250. Bila berbeda, ada bagian yang salah salin.',
        },
      ),
      p(
        'Langkah kelima adalah kebiasaan paling penting. `LET` tidak membuat rumus lebih benar, hanya lebih mudah dibaca. Membandingkan dengan rumus lama membuktikan bahwa penulisan ulang tidak mengubah artinya.',
      ),

      h2('5. Nama yang dihitung dari nama lain'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=LET(x;5;y;x*2;x+y)`', '15'],
          [
            '`=LET(bandung;FILTER(F2:F11;B2:B11="Bandung");terbesar;MAX(bandung);terkecil;MIN(bandung);terbesar-terkecil)`',
            '31000',
          ],
          [
            '`=LET(omzet;SUM(F2:F11);bandung;SUMIFS(F2:F11;B2:B11;"Bandung");ROUND(bandung/omzet*100;2))`',
            '38,83',
          ],
          ['`=LET(harga;18000;diskon;10%;harga*(1-diskon))`', '16200'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. `LET` belum ada di 24.2.7',
      ),
      p(
        'Baris kedua memperlihatkan kekuatan `LET` yang sebenarnya. `FILTER` ditulis sekali dan diberi nama bandung, lalu dipakai dua kali, oleh `MAX` dan `MIN`. Transaksi Bandung terbesar 54000 dan terkecil 23000, sehingga selisihnya 31000. Tanpa `LET`, `FILTER` yang sama harus ditulis dua kali. Baris ketiga menghitung porsi omzet Bandung, 38,83 persen, angka yang sama dengan pivot % of total di sub-bab 4.3.',
      ),

      h2('6. Urutan nama menentukan'),
      table(
        ['Rumus', 'Hasil', 'Kenapa'],
        [
          ['`=LET(a;b*2;b;5;a)`', '`#NAME?`', 'Nama b dipakai sebelum didefinisikan'],
          ['`=LET(A1;5;A1*2)`', '`#VALUE!`', 'A1 adalah alamat sel, bukan nama yang sah'],
          ['`=LET(x;5;y;x*2;x+y)`', '15', 'Nama x sudah ada saat y dihitung'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. Baris kedua dimasukkan sebagai array formula',
      ),
      p(
        '`LET` dibaca dari kiri ke kanan. Sebuah nama hanya bisa memakai nama yang ditulis sebelumnya, seperti y yang memakai x. Bila urutannya terbalik, LibreOffice tidak mengenal nama itu dan memberi `#NAME?`, error yang sama dengan nama fungsi yang salah ketik. Aturan nama di istilah di atas juga terbukti, karena A1 ditolak sebagai nama.',
      ),

      h2('7. Saat LET dibuka di versi yang belum mengenalnya'),
      p(
        'LibreOffice 24.2 belum mengenal `LET`. Rumus `LET` apa pun di file yang dibuka di sana menghasilkan `#NAME?`, termasuk rumus rata-rata Bandung yang di 25.8 memberi 38250. Karena `LET` hanya mengubah cara menulis, bukan hasilnya, setiap rumus `LET` selalu bisa ditulis ulang tanpa `LET`.',
      ),
      table(
        ['Bentuk', 'LibreOffice 25.8', 'LibreOffice 24.2'],
        [
          [
            '`=LET(total;SUMIFS(F2:F11;B2:B11;"Bandung");jumlah;COUNTIFS(B2:B11;"Bandung");total/jumlah)`',
            '38250',
            '`#NAME?`',
          ],
          ['`=SUMIFS(F2:F11;B2:B11;"Bandung")/COUNTIFS(B2:B11;"Bandung")`', '38250', '38250'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      steps(
        {
          title: 'Cari argumen terakhir',
          body: 'Argumen terakhir `LET` adalah perhitungan akhirnya, misalnya `total/jumlah`.',
        },
        {
          title: 'Ganti setiap nama dengan nilainya',
          body: 'Ganti total dengan `SUMIFS(F2:F11;B2:B11;"Bandung")` dan jumlah dengan `COUNTIFS(B2:B11;"Bandung")`.',
        },
        {
          title: 'Bandingkan hasilnya',
          body: 'Rumus tanpa `LET` harus memberi angka yang sama, yaitu 38250.',
        },
      ),
      p(
        'Langkah kedua menjelaskan kenapa `LET` disebut alat keterbacaan. Nama di `LET` hanyalah singkatan untuk rumus yang lebih panjang, sehingga mengganti nama dengan isinya selalu mengembalikan rumus aslinya. Yang hilang hanya kemudahan membaca, dan untuk nilai yang dipakai berkali-kali, perhitungan ulang yang dihemat oleh `LET`.',
      ),

      h2('8. Kapan LET tidak perlu'),
      p(
        'Tidak setiap rumus membutuhkan `LET`. Rumus pendek seperti `=SUMIFS(F2:F11;B2:B11;"Bogor")` justru lebih sulit dibaca bila dibungkus `LET`, karena pembaca harus melompat dari nama ke isinya untuk memahami satu fungsi saja. Pakai `LET` saat ada bagian yang dipakai dua kali atau lebih, seperti `FILTER` di bagian 5, atau saat rumus terdiri dari beberapa langkah yang masing-masing punya arti, seperti total dan jumlah di bagian 4. Di luar itu, rumus biasa sudah cukup.',
      ),

      h2('9. Memeriksa LET bagian demi bagian'),
      p(
        'Rumus `LET` yang panjang kadang memberi hasil yang tidak terduga, dan sulit melihat bagian mana yang salah karena semuanya ada di satu sel. Ada teknik sederhana untuk memeriksanya. Ganti argumen terakhir dengan salah satu nama, sehingga `LET` menampilkan isi nama itu, bukan hasil akhirnya.',
      ),
      table(
        ['Argumen terakhir diganti menjadi', 'Hasil', 'Yang dibuktikan'],
        [
          ['terbesar', '54000', 'MAX membaca transaksi Bandung terbesar'],
          ['terkecil', '23000', 'MIN membaca transaksi Bandung terkecil'],
          ['`ROWS(bandung)`', '4', 'FILTER mengambil empat transaksi Bandung'],
          ['`SUM(bandung)`', '153000', 'Isi FILTER sama dengan omzet Bandung'],
          ['terbesar-terkecil', '31000', 'Perhitungan akhir yang sebenarnya'],
        ],
        'Rumus dasarnya `=LET(bandung;FILTER(F2:F11;B2:B11="Bandung");terbesar;MAX(bandung);terkecil;MIN(bandung);...)`. Dihitung di LibreOffice Calc 25.8.7',
      ),
      p(
        'Setiap baris memeriksa satu langkah. Kalau `ROWS(bandung)` memberi 3, bukan 4, kesalahannya ada di syarat `FILTER`, misalnya salah ketik nama cabang. Kalau `SUM(bandung)` tidak sama dengan 153000, range yang difilter tidak lengkap. Setelah semua langkah benar, kembalikan argumen terakhir ke perhitungan akhirnya. Teknik ini hanya bisa dilakukan karena setiap langkah punya nama, dan itulah keuntungan `LET` yang paling terasa saat ada yang salah.',
      ),

      h2('Coba sendiri'),
      table(
        ['Soal', 'Jawaban'],
        [
          [
            'Tulis ulang `=SUM(FILTER(F2:F11;D2:D11="Teh"))/ROWS(FILTER(F2:F11;D2:D11="Teh"))` dengan LET',
            '`=LET(teh;FILTER(F2:F11;D2:D11="Teh");SUM(teh)/ROWS(teh))`, yang menghitung rata-rata transaksi teh',
          ],
          [
            'Kenapa `=LET(total;jumlah*2;jumlah;5;total)` gagal',
            'Nama jumlah dipakai sebelum didefinisikan',
          ],
          ['Bolehkah nama `LET` berupa B2', 'Tidak, karena bentrok dengan alamat sel'],
        ],
        'Aturan dari percobaan di bagian 6 dan dokumentasi resmi di istilah',
      ),
      p(
        'Soal pertama tidak memberi angka sengaja. Hitung sendiri dari tabel Jual, yaitu dua transaksi teh senilai 48000 dan 24000, lalu bandingkan dengan hasil rumusmu. Kalau keduanya 36000, kamu sudah menulis `LET` dengan benar.',
      ),

      h2('Rangkuman'),
      ul(
        '`LET` memberi nama pada nilai di dalam satu rumus. Argumen terakhirnya selalu perhitungan.',
        'Bagian yang diberi nama dihitung sekali, sehingga rumus lebih cepat dan lebih mudah diubah.',
        'Nama diawali huruf dan tidak boleh berbentuk alamat sel seperti A1.',
        'Nama boleh dipakai di nilai nama berikutnya.',
        'Untuk nilai yang dipakai di banyak sel, sel bernama lebih tepat daripada `LET`.',
        '`LET` ada di Excel 2021 ke atas, Google Sheets, dan LibreOffice 24.8 ke atas.',
      ),

      h2('Studi kasus di project nyata'),
      code(
        'text',
        `
        =LET(
          cabang; A13;
          jumlah; COUNTIF(B2:B11; cabang);
          IF(jumlah=0; "belum ada"; SUMIFS(F2:F11; B2:B11; cabang)/jumlah)
        )
        `,
        {
          caption:
            'Untuk Bandung di A13 hasilnya 38250, untuk Cianjur belum ada. Versi berbaris baru dan versi satu baris sama hasilnya. Dihitung di LibreOffice Calc 25.8.7',
        },
      ),
      p(
        'Cabang diambil dari satu sel, banyaknya transaksi dihitung sekali dengan `COUNTIF` lalu dipakai dua kali, untuk memeriksa apakah kosong dan untuk membagi. Bu Rina sengaja tidak memakai `FILTER` di sini. Versi pertamanya memakai `FILTER` lalu memeriksa `ROWS`, tetapi `FILTER` tanpa argumen ketiga sudah error sebelum `ROWS` sempat memeriksa, sehingga pesan belum ada tidak pernah muncul. `COUNTIF` selalu menghasilkan angka, termasuk 0.',
      ),
      p(
        'Baris baru dan spasi di dalam rumus dibuat dengan `Alt+Enter` di Excel atau `Ctrl+Enter` di LibreOffice, seperti di sub-bab 1.5 Spreadsheet Dasar. Dalam percobaan, rumus yang ditulis berbaris-baris memberi 38250 yang sama dengan versi satu baris.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =LET(A1;5;A1*2)            ->  #VALUE!
        =LET(x;2;x*3) di 24.2      ->  #NAME?
        `,
        { caption: 'Baris pertama di LibreOffice Calc 25.8.7, baris kedua di 24.2.7' },
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#VALUE!`',
            'Nama berbentuk alamat sel atau tidak diawali huruf',
            'Ganti dengan nama seperti total atau harga',
          ],
          [
            '`#NAME?` pada nama di dalam LET',
            'Salah ketik nama, atau nama dipakai sebelum didefinisikan',
            'Periksa ejaan dan urutannya',
          ],
          [
            '`#NAME?` pada LET',
            'Versi belum punya `LET`',
            'Excel 2021, LibreOffice 24.8, atau rumus tanpa LET',
          ],
          [
            'Hasil tidak sesuai',
            'Argumen terakhir bukan perhitungan',
            'Pastikan argumen terakhir adalah rumus akhirnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi nama satu huruf seperti x di rumus laporan',
            'Pendek',
            'Pembaca berikutnya tidak tahu x berarti apa',
          ],
          [
            'Memakai nama yang sama dengan named range',
            'Supaya mudah diingat',
            'Membingungkan, karena satu nama punya dua arti di dua tempat',
          ],
          [
            'Menaruh LET di file untuk semua orang',
            'Rumusnya lebih rapi',
            'Pemakai versi lama melihat `#NAME?`',
          ],
        ],
      ),
      p(
        'Nama di dalam `LET` adalah dokumentasi. Total, jumlah, dan harga menjelaskan dirinya sendiri, sedangkan x dan y hanya cocok untuk contoh pelajaran seperti di atas.',
      ),
      callout(
        'tip',
        'Tulis LET dengan baris baru',
        'Satu pasangan nama dan nilai per baris membuat `LET` terbaca seperti daftar. Dokumentasi Microsoft menyebut `LET` membuat rumus lebih mudah dibaca, dan baris baru membuatnya lebih mudah lagi.',
      ),

      references(
        {
          label: 'LET function',
          href: 'https://support.microsoft.com/en-us/excel/functions/let-function',
          source: 'Microsoft Support',
        },
        {
          label: 'LET function',
          href: 'https://support.google.com/docs/answer/13190535',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'LET function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_let.html',
          source: 'LibreOffice Help',
          note: 'Tersedia sejak LibreOffice 24.8',
        },
      ),
    ],
  ),
  written(
    'lambda',
    'LAMBDA dan Fungsi Buatan Sendiri',
    11,
    'Membuat fungsi sendiri dengan LAMBDA di Excel dan Google Sheets, memberinya nama lewat Name Manager atau Named functions, mengenal MAP dan BYROW, dan menyiapkan cara pengganti untuk LibreOffice yang belum mendukungnya.',
    [
      p(
        'Kopi Pagi menghitung harga anggota dengan rumus yang sama di banyak sheet, yaitu harga dikali satu dikurangi diskon, lalu dibulatkan ke ratusan. Setiap kali aturan pembulatan berubah, Bu Rina harus mencari dan mengubah rumus itu di semua sheet. Ia ingin satu fungsi bernama HARGAANGGOTA yang bisa dipakai di mana saja, seperti `SUM`.',
      ),
      p(
        '`LAMBDA` memungkinkan itu di Excel 2024 dan Microsoft 365, dan di Google Sheets. Di LibreOffice, `LAMBDA` belum ada, dan percobaan di 25.8.7 maupun 24.2.7 menghasilkan `Err:509`. Karena itu, sub-bab ini berbeda dari sub-bab lain. Contoh `LAMBDA` diambil dari dokumentasi resmi Microsoft dan Google, bukan dari perhitungan di mesin ini, dan bagian akhirnya membahas pengganti untuk LibreOffice.',
      ),

      terms(
        {
          term: 'LAMBDA',
          meaning:
            'Fungsi yang membuat fungsi baru dari parameter dan perhitungan, dengan sintaks `LAMBDA(parameter1;parameter2;...;perhitungan)`. Dokumentasi Microsoft menyebut LAMBDA untuk membuat fungsi kustom yang bisa dipakai ulang dan dipanggil dengan nama, dan mendukung sampai 253 parameter.',
        },
        {
          term: 'parameter',
          meaning:
            'Nama untuk nilai yang diberikan saat fungsi dipanggil, seperti harga dan diskon, dibaca "pa-ra-me-ter". Mirip nama di `LET`, tetapi isinya ditentukan oleh pemanggil. Pada `=LAMBDA(x;x*2)(5)`, x adalah parameter dan 5 adalah nilai yang diberikan saat dipanggil, sehingga hasilnya seharusnya 10 di aplikasi yang mendukung `LAMBDA`.',
        },
        {
          term: 'Name Manager',
          meaning:
            'Tempat Excel menyimpan nama, termasuk fungsi `LAMBDA`. Dokumentasi Microsoft menyebut langkahnya **Formulas**, lalu **Name Manager**, lalu New, dengan Refers to berisi rumus `LAMBDA`. Di Excel untuk Mac, menunya **Formulas**, lalu **Define Name**. Name Manager yang sama juga menyimpan named range dari sub-bab 2.5 Spreadsheet Dasar.',
        },
        {
          term: 'Named functions',
          meaning:
            'Padanan Google Sheets. Bantuan Google menyebut letaknya di **Data**, lalu **Named functions**, dan nama fungsinya tidak boleh berisi spasi.',
        },
        {
          term: 'MAP, BYROW, REDUCE',
          meaning:
            'Fungsi yang menjalankan `LAMBDA` pada setiap nilai atau baris sebuah array. Bantuan Google memberi contoh `MAP(C5:C10, LAMBDA(salary, salary*0.3))`. Di LibreOffice 25.8.7, ketiganya menghasilkan `#NAME?`.',
        },
      ),

      h2('1. Membuat dan menguji LAMBDA'),
      code('text', `=LAMBDA(Salary, Salary*0.3)(1000)`, {
        caption:
          'Contoh dari bantuan LAMBDA Google, ditulis dengan pemisah koma seperti di sumbernya',
      }),
      p(
        'Rumus ini punya dua bagian. `LAMBDA(Salary, Salary*0.3)` membuat fungsi dengan satu parameter, dan `(1000)` di belakangnya langsung memanggil fungsi itu dengan nilai 1000. Hasilnya 300, yaitu 30 persen dari 1000. Dokumentasi Microsoft menyarankan cara ini untuk menguji, yaitu membuat dan langsung memanggil `LAMBDA` di sebuah sel. Dokumentasi yang sama menyebut `LAMBDA` yang dibuat di sel tanpa dipanggil menghasilkan `#CALC!`, dan jumlah argumen yang salah menghasilkan `#VALUE!`.',
      ),
      p(
        'Untuk Kopi Pagi, fungsi harga anggota dengan pemisah titik koma ditulis `=LAMBDA(harga;diskon;harga*(1-diskon))(18000;10%)`. Menurut aturan dokumentasi itu hasilnya 16200, sama dengan `=LET(harga;18000;diskon;10%;harga*(1-diskon))` yang dihitung di LibreOffice pada sub-bab 3.5. Perbedaannya, `LET` hanya menghitung sekali di satu rumus, sedangkan `LAMBDA` bisa diberi nama dan dipanggil berkali-kali dengan nilai berbeda.',
      ),

      h2('2. Memberi nama'),
      table(
        ['Aplikasi', 'Langkah'],
        [
          [
            'Excel untuk Windows',
            '**Formulas**, lalu **Name Manager**, lalu New. Isi Name, misalnya HARGAANGGOTA, Comment untuk penjelasan, dan Refers to dengan rumus `LAMBDA` tanpa bagian pemanggil',
          ],
          ['Excel untuk Mac', '**Formulas**, lalu **Define Name**'],
          [
            'Google Sheets',
            '**Data**, lalu **Named functions**, isi nama fungsi, placeholder argumen, dan definisi rumusnya',
          ],
          ['LibreOffice Calc', 'Belum ada. `LAMBDA` menghasilkan `Err:509` di 25.8.7 dan 24.2.7'],
        ],
        'Sumbernya dokumentasi LAMBDA Microsoft dan bantuan Create and use named functions Google',
      ),
      p(
        'Setelah diberi nama, fungsi dipanggil seperti fungsi bawaan, misalnya `=HARGAANGGOTA(18000;10%)`. Dokumentasi Microsoft menyebut Comment yang diisi akan tampil di dialog Insert Function dan sebagai tooltip saat mengetik rumus, jadi tulis penjelasan singkat tentang urutan argumennya. Contoh di dokumentasi Microsoft adalah ToCelsius, dengan Refers to `=LAMBDA(temp, (5/9) * (Temp-32))`, yang mengubah suhu Fahrenheit menjadi Celsius. Bantuan Google menyebut named function bisa diimpor ke spreadsheet lain lewat menu yang sama.',
      ),

      h2('3. MAP dan BYROW'),
      p(
        '`MAP` menjalankan sebuah `LAMBDA` pada setiap nilai array, dan `BYROW` menjalankannya pada setiap baris. Bantuan Google memberi contoh `MAP(C5:C10, LAMBDA(salary, salary*0.3))` yang menghitung 30 persen untuk setiap gaji di range itu. Untuk perhitungan sederhana seperti ini, rumus biasa yang disalin ke bawah memberi hasil yang sama dan berjalan di semua aplikasi. `MAP` dan `BYROW` menjadi berguna saat `LAMBDA` yang dijalankan cukup rumit dan sudah diberi nama.',
      ),

      h2('4. Pengganti di LibreOffice'),
      table(
        ['Kebutuhan', 'Pengganti di LibreOffice'],
        [
          [
            'Rumus yang sama dipakai di banyak sel',
            'Kolom bantu dengan rumus yang disalin, seperti sejak Spreadsheet Dasar',
          ],
          [
            'Angka aturan yang sering berubah',
            'Sel bernama dari sub-bab 2.5 Spreadsheet Dasar, misalnya Diskon_Anggota',
          ],
          ['Rumus panjang yang perlu dibaca', '`LET` dari sub-bab 3.5'],
          ['Fungsi kustom sungguhan', 'Macro Basic, di luar cakupan materi ini'],
        ],
        'Pengganti yang dipakai di materi ini. LibreOffice 25.8.7 menghasilkan `Err:509` untuk LAMBDA',
      ),
      p(
        'Untuk harga anggota, pengganti paling sederhana adalah satu sel bernama berisi persen diskon, lalu rumus biasa `=harga*(1-Diskon_Anggota)` di kolom bantu. Saat aturan berubah, cukup ubah satu sel. Ini tidak seanggun fungsi bernama, tetapi berjalan di semua versi ketiga aplikasi, dan rekan yang belum mengenal `LAMBDA` tetap bisa membacanya.',
      ),

      h2('5. Langkah membuat LAMBDA menurut Microsoft'),
      p(
        'Dokumentasi Microsoft memberi urutan kerja yang hati-hati untuk membuat `LAMBDA`, supaya fungsi buatanmu berperilaku seperti fungsi bawaan Excel. Urutannya berguna walau kamu tidak memakai Excel, karena polanya sama dengan cara memeriksa rumus apa pun.',
      ),
      steps(
        {
          title: 'Uji rumusnya dulu',
          body: 'Pastikan perhitungan yang akan dijadikan fungsi sudah benar sebagai rumus biasa, misalnya `=18000*(1-10%)` yang menghasilkan 16200.',
        },
        {
          title: 'Buat LAMBDA di sebuah sel',
          body: 'Tulis `LAMBDA` lalu langsung panggil dengan nilai di tanda kurung kedua. Dokumentasi Microsoft memberi contoh `=LAMBDA(number, number + 1)(1)` yang menghasilkan 2, dan menyebut pemanggilan langsung ini mencegah error `#CALC!`.',
        },
        {
          title: 'Pindahkan ke Name Manager',
          body: 'Pilih **Formulas**, **Name Manager**, lalu New. Isi Name dengan nama fungsi, biarkan Scope di Workbook, dan isi Comment dengan penjelasan singkat.',
        },
      ),
      p(
        'Langkah kedua adalah kebiasaan yang patut ditiru. `LAMBDA` yang ditulis tanpa dipanggil hanya berisi definisi fungsi, bukan hasil. Memanggilnya langsung di sel yang sama memperlihatkan apakah parameternya terbaca dengan benar sebelum fungsi itu dipakai di seluruh workbook.',
      ),

      h2('6. Aturan nama di Google Sheets'),
      table(
        ['Aturan nama fungsi', 'Contoh yang ditolak'],
        [
          ['Tidak boleh sama dengan fungsi bawaan', 'SUM'],
          ['Tidak boleh TRUE atau FALSE', 'TRUE'],
          ['Tidak boleh berbentuk alamat sel', 'A1 atau AA11'],
          ['Tidak boleh diawali angka', '2DISKON'],
          ['Tanpa spasi dan tanpa karakter khusus kecuali garis bawah', 'HARGA ANGGOTA'],
        ],
        'Dari bantuan Create and use named functions Google',
      ),
      p(
        'Bantuan Google juga menyebut nama fungsi ditulis dengan huruf besar dan harus lebih pendek dari 255 karakter. Argumennya ditulis sebagai placeholder, yaitu nama pengganti seperti harga dan diskon, yang baru diisi nilai saat fungsi dipanggil. Nama seperti HARGA_ANGGOTA dengan garis bawah memenuhi semua aturan itu.',
      ),

      h2('7. Langkah demi langkah pengganti di LibreOffice'),
      steps(
        {
          title: 'Siapkan sel pengaturan',
          body: 'Tulis persen diskon anggota, misalnya 10%, di sel `V1`.',
        },
        {
          title: 'Beri nama sel itu',
          body: 'Pilih `V1`, ketik DiskonAnggota di Name Box, lalu Enter. Cara lain adalah **Sheet**, **Named Ranges and Expressions**, **Define**, atau `Ctrl+F3`, seperti sub-bab 2.5 Spreadsheet Dasar.',
        },
        {
          title: 'Pakai nama itu di rumus',
          body: 'Tulis `=F2*(1-DiskonAnggota)`. Dalam percobaan, hasilnya 48600, yaitu 54000 dikurangi 10 persen.',
        },
        {
          title: 'Ubah aturannya di satu tempat',
          body: 'Bila diskon berubah, cukup ganti isi `V1`. Semua rumus yang memakai DiskonAnggota ikut berubah.',
        },
      ),
      p(
        'Rumus `=F2*(1-DiskonAnggota)` memberi 48600 di LibreOffice Calc 25.8.7 dan 24.2.7, dan sel bernama dikenal oleh Excel dan Google Sheets juga. Pengganti ini tidak sefleksibel `LAMBDA`, karena rumusnya tetap ditulis ulang di setiap sel. Tetapi ia berjalan di semua aplikasi dan versi yang dipakai tim, dan untuk file bersama itulah yang terpenting.',
      ),

      h2('8. MAP dan LAMBDA di Google Sheets'),
      p(
        'Bantuan LAMBDA Google memberi tiga cara memakai `LAMBDA`, dan ketiganya menjelaskan untuk apa fungsi ini ada. Contohnya menghitung pajak gaji 30 persen.',
      ),
      table(
        ['Cara', 'Contoh dari bantuan Google', 'Artinya'],
        [
          [
            'Berdiri sendiri',
            '`=LAMBDA(salary, salary*0.3)(C5)`',
            'Menghitung pajak untuk satu gaji di `C5`',
          ],
          [
            'Di dalam fungsi pembantu',
            '`=MAP(C5:C10, LAMBDA(salary, salary*0.3))`',
            'Menjalankan perhitungan yang sama untuk setiap sel di `C5:C10`',
          ],
          [
            'Di dalam named function',
            'Dipakai sebagai argumen named function',
            'Fungsi buatan sendiri yang menerima fungsi lain sebagai masukan',
          ],
        ],
        'Dari bantuan LAMBDA function Google. Contoh ditulis dengan koma dan titik desimal, sesuai locale Amerika di halaman itu',
      ),
      p(
        'Bantuan Google menyebut `MAP` dan fungsi sejenisnya sebagai LAMBDA helper functions, fungsi pembantu yang menjalankan `LAMBDA` di setiap nilai sebuah array. Di LibreOffice, pekerjaan `MAP` dikerjakan dengan cara lama yang tetap ampuh, yaitu menulis rumusnya di satu sel lalu menyalinnya ke bawah dengan fill handle. Hasilnya sama, hanya rumusnya ada di banyak sel, bukan satu.',
      ),

      h2('Rangkuman'),
      ul(
        '`LAMBDA` membuat fungsi dari parameter dan perhitungan, dan bisa diuji dengan langsung dipanggil di sel.',
        'Excel menyimpannya lewat Name Manager, Google Sheets lewat Named functions.',
        '`LAMBDA` tanpa dipanggil menghasilkan `#CALC!` di Excel, dan jumlah argumen yang salah menghasilkan `#VALUE!`.',
        '`MAP` dan `BYROW` menjalankan `LAMBDA` pada setiap nilai atau baris.',
        'LibreOffice belum punya `LAMBDA`, `MAP`, `BYROW`, maupun `REDUCE`. Pakai kolom bantu, sel bernama, dan `LET`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Pemilik kedai memakai Excel untuk Microsoft 365, sedangkan Bu Rina dan kasir memakai LibreOffice. Mereka sepakat pada aturan sederhana.',
      ),
      steps(
        {
          title: 'Aturan disimpan di sel',
          body: 'Persen diskon anggota dan aturan pembulatan disimpan di sheet Pengaturan, dengan sel bernama.',
        },
        {
          title: 'Rumus memakai sel bernama',
          body: 'Semua sheet menghitung harga anggota dengan rumus biasa yang merujuk sel bernama itu, sehingga berjalan di LibreOffice maupun Excel.',
        },
        {
          title: 'LAMBDA hanya di file pribadi',
          body: 'Pemilik boleh membuat fungsi HARGAANGGOTA di file analisisnya sendiri, tetapi tidak di file yang dibuka kasir.',
        },
      ),
      p(
        'Keputusan ini mengorbankan sedikit kerapian demi file yang bisa dibuka semua orang. Ini pola yang sama dengan `XLOOKUP` di sub-bab 1.4 dan fungsi array di sub-bab 3.4, yaitu pilih fitur berdasarkan versi pemakai yang paling lama.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =LAMBDA(x;x*2)(5) di LibreOffice 25.8.7 dan 24.2.7   ->  Err:509
        =MAP(A2:A3;LAMBDA(v;v)) di LibreOffice 25.8.7         ->  #NAME?
        `,
        { caption: 'Dihitung di LibreOffice Calc' },
      ),
      p(
        '`Err:509` di LibreOffice berarti operator hilang, menurut daftar kode error di bantuannya, dengan contoh `=2(3+4)` yang tidak punya operator di antara 2 dan tanda kurung. Bentuk pemanggil `LAMBDA(...)(5)` mirip contoh itu bagi aplikasi yang belum mengenal `LAMBDA`. Di Excel, error yang khas adalah `#CALC!` untuk `LAMBDA` yang dibuat tanpa dipanggil dan `#VALUE!` untuk jumlah argumen yang salah, menurut dokumentasi Microsoft.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Err:509` di LibreOffice',
            '`LAMBDA` belum didukung',
            'Pakai kolom bantu, sel bernama, atau `LET`',
          ],
          [
            '`#CALC!` di Excel',
            '`LAMBDA` dibuat di sel tanpa dipanggil',
            'Tambahkan pemanggil di belakangnya, atau simpan di Name Manager',
          ],
          [
            '`#VALUE!` di Excel',
            'Jumlah argumen saat memanggil tidak sesuai parameter',
            'Samakan banyaknya argumen',
          ],
          [
            '`#NAME?` pada fungsi bernama',
            'File dibuka di aplikasi atau versi yang tidak mengenal nama itu',
            'Sediakan versi rumus biasa',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai fungsi bernama di file bersama',
            'Rumus jadi pendek',
            'Pemakai LibreOffice dan versi lama tidak bisa menghitungnya',
          ],
          [
            'Membuat LAMBDA tanpa Comment',
            'Fungsinya jelas bagi pembuatnya',
            'Orang lain tidak tahu urutan argumennya',
          ],
          [
            'Menyalin rumus Google ke Excel apa adanya',
            'Keduanya punya LAMBDA',
            'Pemisah argumen dan cara memberi nama berbeda',
          ],
        ],
      ),
      p(
        'Fungsi buatan sendiri adalah alat yang kuat untuk pemakai yang sudah mahir, tetapi kekuatan file bersama ada pada rumus yang bisa dibaca dan dihitung semua orang. Gunakan `LAMBDA` di tempat yang memang kamu kendalikan sendiri.',
      ),
      callout(
        'warning',
        'Uji sebelum memberi nama',
        'Selalu uji `LAMBDA` dengan memanggilnya langsung di sel, seperti saran dokumentasi Microsoft, sebelum memindahkannya ke Name Manager atau Named functions. Kesalahan di fungsi bernama lebih sulit dilacak karena rumusnya tidak terlihat di sel.',
      ),

      references(
        {
          label: 'LAMBDA function',
          href: 'https://support.microsoft.com/en-us/excel/functions/lambda-function',
          source: 'Microsoft Support',
          note: 'Name Manager, #CALC!, dan contoh ToCelsius',
        },
        {
          label: 'MAP function',
          href: 'https://support.microsoft.com/en-us/excel/functions/map-function',
          source: 'Microsoft Support',
        },
        {
          label: 'LAMBDA function',
          href: 'https://support.google.com/docs/answer/12508718',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Create & use named functions',
          href: 'https://support.google.com/docs/answer/12504534',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Error Codes in LibreOffice Calc',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/05/02140000.html',
          source: 'LibreOffice Help',
          note: 'Kode 509 berarti operator hilang',
        },
      ),
    ],
  ),
];
