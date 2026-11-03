import { callout, code, h2, p, references, steps, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Spreadsheet Dasar — Chapter 4, six lessons.
 *
 * Working with text and dates: cutting, cleaning, and joining text, turning text back into numbers
 * and dates, and calculating with dates, times, and working days. The data is a small Kopi Pagi
 * customer list with deliberately messy names and phone numbers, receipt numbers, and staff shifts.
 *
 * Every result was computed in LibreOffice Calc 25.8.7 and 24.2.7 with the id-ID locale and the
 * Excel A1 reference syntax (plans/kategori-spreadsheet/kasus/buat-d4.py, then d4b to d4e for the
 * formulas added while writing, and alat/pecah-uji.py for the Text to Columns result). The only
 * difference between the two runs is TODAY() and NOW(), because the container runs on UTC and the
 * host on WIB, which lesson 4.5 uses on purpose.
 */

const tabelPelanggan = table(
  ['Baris', 'A Nama', 'B Telepon', 'C Nota', 'D Email'],
  [
    ['2', '`  ayu   lestari `', '0812-3456-7890', 'BDG-20260801-001', 'ayu.lestari@contoh.id'],
    ['3', 'BUDI SANTOSO', '`+62 857 0011 2233`', 'BGR-20260802-014', 'budi.s@contoh.id'],
    [
      '4',
      'citra dewi anggraini',
      '812345678901, tersimpan sebagai angka',
      'DPK-20260803-007',
      'citra@contoh.id',
    ],
    [
      '5',
      'Dimas Pratama, diawali spasi tak terputus',
      '0813 2222 3333',
      'BDG-20260815-120',
      'dimas.p@contoh.id',
    ],
  ],
  'Sheet Pelanggan Bab 4, sengaja berantakan seperti data yang dikumpulkan dari formulir dan chat',
);

export const lessons: LessonDraft[] = [
  written(
    'memotong-teks',
    'LEFT, RIGHT, MID, LEN, FIND, dan SEARCH',
    11,
    'Mengambil sebagian teks berdasarkan posisinya, mencari posisi sebuah karakter, dan menggabungkan keduanya untuk memecah nomor nota, email, dan nama.',
    [
      p(
        'Setiap nota Kopi Pagi bernomor seperti `BDG-20260801-001`. Tiga huruf pertama adalah kode cabang, delapan angka di tengah adalah tanggal, dan tiga angka terakhir adalah nomor urut hari itu. Bu Rina ingin kolom terpisah untuk kode cabang dan tanggal supaya bisa direkap, tetapi ada ribuan nota. Mengetik ulang jelas bukan pilihan.',
      ),
      p(
        'Fungsi teks bisa mengambil bagian tertentu dari sebuah teks, asalkan kamu tahu posisinya, atau bisa mencarinya. Sub-bab ini membahas enam fungsi dasar untuk itu, dari yang mengambil berdasarkan posisi tetap sampai yang mencari posisi sebuah karakter lebih dulu. Contohnya memakai daftar pelanggan berikut, yang juga dipakai di seluruh Bab 4.',
      ),
      tabelPelanggan,

      terms(
        {
          term: 'LEFT dan RIGHT',
          meaning:
            'Mengambil sejumlah karakter dari kiri atau dari kanan teks, dengan sintaks `LEFT(teks;jumlah)`. `=LEFT(C2;3)` mengambil tiga karakter pertama nota, yaitu BDG. Kalau jumlahnya tidak diisi, yang diambil satu karakter.',
        },
        {
          term: 'MID',
          meaning:
            'Mengambil karakter dari tengah teks, mulai posisi tertentu sebanyak jumlah tertentu, dengan sintaks `MID(teks;posisi_awal;jumlah)`. `=MID(C2;5;8)` mengambil delapan karakter mulai karakter kelima, yaitu 20260801.',
        },
        {
          term: 'LEN',
          meaning:
            'Menghitung banyaknya karakter dalam teks, termasuk spasi. Singkatan dari length, panjang. `=LEN(C2)` menghasilkan 16. Fungsi ini juga alat periksa yang kamu pakai di sub-bab 1.7 untuk menemukan spasi tersembunyi.',
        },
        {
          term: 'FIND',
          meaning:
            'Mencari posisi sebuah teks di dalam teks lain, dengan sintaks `FIND(yang_dicari;teks;posisi_awal)`. `=FIND("-";C2)` menghasilkan 4 karena tanda strip pertama ada di karakter keempat. Dokumentasi Microsoft menyebut `FIND` peka huruf besar kecil.',
        },
        {
          term: 'SEARCH',
          meaning:
            'Sama seperti `FIND`, tetapi tidak membedakan huruf besar kecil dan menerima wildcard `?` dan `*`. Dokumentasi Microsoft menyebut pakai `FIND` bila pencarian harus membedakan huruf besar kecil.',
        },
        {
          term: 'position (posisi karakter)',
          meaning:
            'Nomor urut sebuah karakter dalam teks, dimulai dari 1. Pada `BDG-20260801-001`, huruf B di posisi 1, tanda strip pertama di posisi 4, dan tanda strip kedua di posisi 13. Spasi juga dihitung sebagai karakter dan punya posisi.',
        },
      ),

      h2('1. Mengambil berdasarkan posisi tetap'),
      p(
        'Kalau bentuk teksnya selalu sama, seperti nomor nota yang panjang setiap bagiannya tetap, `LEFT`, `MID`, dan `RIGHT` sudah cukup.',
      ),
      table(
        ['Rumus', 'Hasil', 'Yang diambil'],
        [
          ['`=LEFT(C2;3)`', 'BDG', 'Tiga karakter pertama, kode cabang'],
          ['`=MID(C2;5;8)`', '20260801', 'Delapan karakter mulai posisi 5, tanggal'],
          ['`=RIGHT(C2;3)`', '001', 'Tiga karakter terakhir, nomor urut'],
          ['`=LEN(C2)`', '16', 'Panjang seluruh nota'],
          ['`=LEFT(C2)`', 'B', 'Tanpa jumlah, satu karakter'],
          [
            '`=LEFT(C2;20)`',
            'BDG-20260801-001',
            'Jumlah melebihi panjang teks, seluruh teks diambil',
          ],
          ['`=MID(C2;30;3)`', 'kosong', 'Posisi awal melewati ujung teks, hasilnya teks kosong'],
        ],
        'C2 berisi BDG-20260801-001. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dua baris terakhir memperlihatkan bahwa fungsi ini pemaaf. Meminta lebih banyak karakter daripada yang ada tidak menghasilkan error, hanya mengembalikan yang tersedia. Ini menyenangkan, tetapi juga berarti kesalahan posisi tidak langsung terlihat.',
      ),

      h2('2. Hasilnya selalu teks'),
      p('Satu sifat penting fungsi teks adalah hasilnya selalu teks, walau isinya angka.'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=RIGHT(12345;2)`', '45', 'Tampak seperti angka'],
          ['`=ISTEXT(RIGHT(12345;2))`', 'BENAR', 'Sebenarnya teks'],
          [
            '`=RIGHT(12345;2)*1`',
            '45',
            'Dikali 1 menjadi angka, seperti percobaan dikali 2 di sub-bab 1.2',
          ],
          [
            '`=MID(C2;5;8)*1`',
            '20260801',
            'Tanggal nota sebagai angka biasa, belum sebagai tanggal',
          ],
          [
            '`=DATE(MID(C2;5;4);MID(C2;9;2);MID(C2;11;2))`',
            '01/08/26',
            'Tahun, bulan, dan hari diambil terpisah lalu dirakit menjadi tanggal',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris terakhir adalah teknik yang sangat berguna. `MID(C2;5;4)` mengambil 2026, `MID(C2;9;2)` mengambil 08, dan `MID(C2;11;2)` mengambil 01. Ketiganya teks, tetapi `DATE` menerimanya dan merakit tanggal 1 Agustus 2026. Hasilnya tanggal sungguhan yang bisa dipakai di `COUNTIFS` dan `SUMIFS` dari Bab 3. Mengambil `MID(C2;5;8)` lalu dikali 1 hanya menghasilkan angka 20260801, yang bukan tanggal dan tidak bisa dihitung sebagai tanggal.',
      ),

      h2('3. Mencari posisi dengan FIND'),
      p(
        'Tidak semua teks punya bagian dengan panjang tetap. Email `ayu.lestari@contoh.id` dan `citra@contoh.id` punya nama pengguna dengan panjang berbeda. Yang tetap adalah tanda @ di antaranya. `FIND` menemukan posisinya, lalu posisi itu dipakai `LEFT` dan `MID`.',
      ),
      steps(
        {
          title: 'Cari posisi tanda @',
          body: '`=FIND("@";D2)` menghasilkan 12, karena @ ada di karakter kedua belas `ayu.lestari@contoh.id`.',
        },
        {
          title: 'Ambil semua karakter sebelum tanda @',
          body: 'Nama pengguna adalah 11 karakter pertama, yaitu posisi @ dikurangi 1. `=LEFT(D2;FIND("@";D2)-1)` menghasilkan ayu.lestari.',
        },
        {
          title: 'Ambil semua karakter sesudah tanda @',
          body: 'Domain dimulai satu karakter setelah @. `=MID(D2;FIND("@";D2)+1;99)` menghasilkan contoh.id. Angka 99 hanya jumlah yang cukup besar, dan karena `MID` pemaaf, kelebihannya tidak masalah.',
        },
      ),
      p(
        'Pola yang sama memisahkan nama depan dari nama lengkap. `=LEFT("Ayu Lestari";FIND(" ";"Ayu Lestari")-1)` menghasilkan Ayu, dan `=MID("Ayu Lestari";FIND(" ";"Ayu Lestari")+1;99)` menghasilkan Lestari. Spasi adalah pemisahnya.',
      ),
      p(
        'Untuk tanda yang muncul lebih dari sekali, argumen ketiga `FIND` menentukan dari posisi mana pencarian dimulai. Tanda strip kedua di nota dicari mulai satu posisi setelah tanda strip pertama.',
      ),
      code(
        'text',
        `
        =FIND("-";C2;FIND("-";C2)+1)
        =MID(C2;FIND("-";C2)+1;FIND("-";C2;FIND("-";C2)+1)-FIND("-";C2)-1)
        `,
        {
          caption:
            'Hasilnya 13 dan 20260801. Rumus kedua mengambil teks di antara dua tanda strip, berapa pun panjangnya',
        },
      ),
      p(
        'Rumus kedua terlihat menakutkan, tetapi bacalah dari dalam. Posisi awal adalah strip pertama ditambah 1. Panjangnya adalah posisi strip kedua dikurangi posisi strip pertama dikurangi 1. Rumus seperti ini lebih tahan perubahan daripada `MID(C2;5;8)`, karena tetap benar kalau suatu hari kode cabang berubah menjadi empat huruf.',
      ),

      h2('4. FIND dan SEARCH berbeda di huruf besar kecil'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=FIND("lestari";"Ayu Lestari")`',
            '`#VALUE!`',
            'FIND membedakan huruf besar kecil, dan lestari kecil tidak ada',
          ],
          ['`=SEARCH("lestari";"Ayu Lestari")`', '5', 'SEARCH tidak membedakannya'],
          ['`=SEARCH("l*ri";"Ayu Lestari")`', '5', 'SEARCH menerima wildcard'],
          ['`=FIND("#";C2)`', '`#VALUE!`', 'Karakter yang dicari tidak ada'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Halaman Microsoft tentang error `#VALUE!` pada FIND dan SEARCH memberi contoh yang sama, `FIND("gloves", "Gloves (Youth)")` yang gagal karena huruf besar kecilnya berbeda, sedangkan `SEARCH` berhasil. Pilih `SEARCH` untuk mencari kata dalam teks yang ditulis orang, karena huruf besarnya tidak bisa ditebak. Pilih `FIND` untuk kode yang huruf besarnya bermakna.',
      ),
      p(
        'Fungsi-fungsi ini bisa diibaratkan penggaris dan jari telunjuk. `LEFT`, `MID`, dan `RIGHT` adalah penggaris yang memotong pada ukuran tertentu. `FIND` dan `SEARCH` adalah jari telunjuk yang menunjuk di mana sebuah tanda berada, supaya kamu tahu di mana harus memotong. Analogi ini berhenti di satu hal. Penggaris sungguhan tidak peduli apa yang dipotongnya, sedangkan `MID` dan kawan-kawan menghitung karakter, sehingga spasi berlebih di depan teks menggeser semua posisi. Karena itu teks perlu dibersihkan dulu, yang dibahas di sub-bab 4.2.',
      ),

      h2('5. Memecah kolom tanpa rumus'),
      p(
        'Kalau kamu hanya perlu memecah sekali, misalnya kolom nota menjadi kode cabang, tanggal, dan nomor urut, ketiga aplikasi punya menu untuk itu. Hasilnya berupa nilai biasa, bukan rumus, sehingga tidak ikut berubah kalau data aslinya berubah.',
      ),
      table(
        ['Aplikasi', 'Menu', 'Langkah selanjutnya'],
        [
          [
            'Excel',
            '**Data**, lalu **Text to Columns**',
            'Pilih Delimited, Next, centang pemisahnya, Next, pilih Destination, lalu Finish',
          ],
          [
            'Google Sheets',
            '**Data**, lalu **Split text to columns**',
            'Pilih pemisah dari menu Separator, atau biarkan Detect automatically',
          ],
          [
            'LibreOffice Calc',
            '**Data**, lalu **Text to Columns**',
            'Dialog Text Import terbuka, pilih pemisahnya, lalu OK',
          ],
        ],
        'Sumbernya bantuan Convert Text to Columns Wizard Microsoft, Split text Google, dan Text Import LibreOffice',
      ),
      p(
        'Untuk nota Kopi Pagi, pemisahnya tanda strip. Percobaan di LibreOffice memakai dialog Text Import yang sama dengan menu Text to Columns, dengan tanda strip sebagai pemisah. Dengan tipe kolom bawaan, hasilnya BDG sebagai teks, 20260801 sebagai angka biasa yang bukan tanggal, dan 001 berubah menjadi angka 1. Setelah tipe ketiga kolom diubah menjadi Text di dialog itu, 001 tetap 001. Perilaku Excel dan Google Sheets untuk kasus ini tidak diuji di sini, jadi periksa hasilnya setiap kali memecah kolom yang punya nol di depan.',
      ),
      p(
        'Excel menyediakan pilihan Destination supaya hasilnya ditaruh di kolom lain dan data asli tetap utuh. Biasakan memakai pilihan seperti itu, atau salin dulu kolom aslinya sebelum dipecah, supaya selalu ada data asli untuk dibandingkan bila hasil pemecahannya keliru.',
      ),
      p(
        'Kapan memakai menu dan kapan memakai rumus? Menu cocok untuk data yang diimpor sekali lalu tidak berubah. Rumus cocok untuk data yang terus bertambah, seperti nota harian, karena baris baru langsung ikut terpecah begitu rumusnya disalin ke bawah.',
      ),

      h2('Rangkuman'),
      ul(
        '`LEFT`, `RIGHT`, dan `MID` mengambil karakter berdasarkan posisi. `LEN` menghitung panjang teks, termasuk spasi.',
        'Fungsi teks pemaaf. Jumlah yang melebihi panjang teks tidak menghasilkan error.',
        'Hasil fungsi teks selalu teks. Dikali 1 untuk angka, atau rakit dengan `DATE` untuk tanggal.',
        '`FIND` mencari posisi dan membedakan huruf besar kecil. `SEARCH` tidak membedakannya dan menerima wildcard.',
        'Gabungan `FIND` dengan `LEFT` atau `MID` memotong teks di sekitar sebuah tanda, berapa pun panjang bagiannya.',
        'Karakter yang tidak ditemukan membuat `FIND` dan `SEARCH` menghasilkan `#VALUE!`.',
        'Menu Text to Columns atau Split text to columns memecah kolom sekali jalan tanpa rumus. Di LibreOffice, 001 menjadi 1 kecuali tipe kolomnya diubah menjadi Text.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menambahkan tiga kolom bantu di sheet nota, yaitu Cabang, Tanggal, dan Urut, semuanya diambil dari nomor nota.',
      ),
      table(
        ['Kolom', 'Rumus', 'Hasil untuk BDG-20260801-001'],
        [
          ['Cabang', '`=LEFT(C2;FIND("-";C2)-1)`', 'BDG'],
          [
            'Tanggal',
            '`=DATE(MID(C2;5;4);MID(C2;9;2);MID(C2;11;2))`',
            '01/08/26, yaitu 1 Agustus 2026',
          ],
          ['Urut', '`=RIGHT(C2;3)*1`', '1'],
        ],
        'Hasil kolom Cabang sama dengan `LEFT(C2;3)` karena strip pertama ada di posisi 4. Dihitung di LibreOffice Calc',
      ),
      p(
        'Kolom Cabang sengaja memakai `FIND` alih-alih angka 3, supaya rumusnya tetap benar kalau kode cabang baru lebih panjang. Kolom Urut dikali 1 supaya menjadi angka, sehingga bisa dicari nilai terbesarnya untuk mengetahui berapa nota yang terbit sehari. Kolom Tanggal dirakit dengan `DATE`, sehingga rekap per tanggal dari Bab 3 bisa langsung dipakai.',
      ),
      p(
        'Satu hal yang Bu Rina periksa adalah apakah semua nota benar-benar berbentuk sama. Ia membandingkan `=LEN(C2)` di seluruh kolom. Semua nota yang benar punya panjang 16. Nota dengan panjang lain berarti diketik dengan bentuk berbeda, misalnya tanpa nol di nomor urut, dan perlu diperiksa sebelum rumusnya dipercaya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =FIND("lestari";"Ayu Lestari")   ->  #VALUE!
        =FIND("#";C2)                    ->  #VALUE!
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        '`#VALUE!` dari `FIND` atau `SEARCH` berarti yang dicari tidak ditemukan. Halaman Microsoft untuk error ini membahas tiga penyebab, yaitu huruf besar kecil yang tidak cocok pada `FIND`, argumen posisi awal yang diisi nol, dan posisi awal yang melebihi panjang teks. Periksa ejaan yang dicari, pakai `SEARCH` bila huruf besar kecil tidak penting, dan untuk teks yang mungkin tidak memuat tandanya, tangani dengan `IFERROR` dari sub-bab 3.3 karena penyebabnya diketahui.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#VALUE!` dari `FIND`',
            'Teks yang dicari tidak ada, atau huruf besar kecilnya berbeda',
            'Periksa ejaan, atau pakai `SEARCH`',
          ],
          [
            'Hasil bergeser satu atau dua karakter',
            'Ada spasi di depan teks',
            'Bersihkan dengan `TRIM` di sub-bab 4.2',
          ],
          [
            'Tanggal dari `MID` tidak bisa dihitung',
            '`MID` menghasilkan teks',
            'Rakit dengan `DATE`',
          ],
          ['Nomor urut tidak bisa dicari nilai terbesarnya', 'Hasil `RIGHT` adalah teks', 'Kali 1'],
          [
            'Sebagian baris hasilnya aneh',
            'Bentuk teks tidak seragam',
            'Bandingkan `LEN` di seluruh kolom',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai posisi tetap untuk teks yang panjangnya berbeda',
            'Baris pertama hasilnya benar',
            'Email atau nama yang lebih panjang terpotong di tempat yang salah',
          ],
          [
            'Menjumlah hasil `RIGHT` atau `MID`',
            'Hasilnya tampak seperti angka',
            'Hasilnya teks dan dilewati `SUM`',
          ],
          [
            'Memakai `FIND` untuk teks yang diketik orang',
            'Fungsinya bernama find, mencari',
            '`FIND` membedakan huruf besar kecil, sehingga Lestari dan lestari tidak sama',
          ],
          [
            'Lupa dikurangi 1 saat mengambil teks sebelum sebuah tanda',
            'Posisi tandanya sudah ditemukan',
            'Tanda itu sendiri ikut terambil, misalnya nama pengguna diakhiri @',
          ],
          [
            'Memotong teks sebelum dibersihkan',
            'Teksnya terlihat rapi',
            'Spasi tersembunyi menggeser semua posisi',
          ],
        ],
      ),
      p(
        'Baris pertama yang paling sering membuat data rusak diam-diam. Sebelum memakai posisi tetap, pastikan semua baris memang punya bentuk yang sama, misalnya dengan membandingkan `LEN`. Kalau tidak sama, cari tanda pemisah dengan `FIND` dan potong di sekitarnya.',
      ),
      callout(
        'tip',
        'Cari pemisahnya, bukan posisinya',
        'Hampir semua teks yang perlu dipotong punya tanda pemisah, seperti spasi, strip, atau tanda @. Rumus yang mencari pemisah dengan `FIND` tetap benar saat panjang bagiannya berubah.',
      ),

      references(
        {
          label: 'LEFT function',
          href: 'https://support.microsoft.com/en-us/excel/functions/left-function',
          source: 'Microsoft Support',
        },
        {
          label: 'MID function',
          href: 'https://support.microsoft.com/en-us/excel/functions/mid-function',
          source: 'Microsoft Support',
        },
        {
          label: 'LEN function',
          href: 'https://support.microsoft.com/en-us/excel/functions/len-function',
          source: 'Microsoft Support',
        },
        {
          label: 'SEARCH function',
          href: 'https://support.microsoft.com/en-us/excel/functions/search-function',
          source: 'Microsoft Support',
          note: 'SEARCH tidak membedakan huruf besar kecil dan menerima wildcard',
        },
        {
          label: 'How to correct a #VALUE! error in FIND/FINDB and SEARCH/SEARCHB functions',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-value-error-in-find-findb-and-search-searchb-functions',
          source: 'Microsoft Support',
        },
        {
          label: 'Split text into different columns with the Convert Text to Columns Wizard',
          href: 'https://support.microsoft.com/en-us/excel/get-started/split-text-into-different-columns-with-the-convert-text-to-columns-wizard',
          source: 'Microsoft Support',
        },
        {
          label: 'MID',
          href: 'https://support.google.com/docs/answer/3094129',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Split text, remove duplicates, or trim whitespace',
          href: 'https://support.google.com/docs/answer/6325535',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Text Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060110.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Text Import',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/00/00000208.html',
          source: 'LibreOffice Help',
          note: 'Dialog yang terbuka dari Data, lalu Text to Columns',
        },
      ),
    ],
  ),
  written(
    'membersihkan-teks',
    'TRIM, CLEAN, SUBSTITUTE, dan PROPER',
    12,
    'Membersihkan spasi berlebih, karakter tak terlihat, dan huruf besar kecil yang tidak seragam, merapikan nomor telepon, dan menangani spasi tak terputus yang tidak tersentuh TRIM.',
    [
      p(
        'Daftar pelanggan Kopi Pagi dikumpulkan dari formulir di kasir, dari chat WhatsApp, dan dari salinan halaman web. Hasilnya berantakan. Ada nama dengan spasi berlebih di depan dan di tengah, ada yang ditulis huruf besar semua, ada yang huruf kecil semua, dan nomor telepon ditulis dengan strip, dengan spasi, atau diawali `+62`. Bu Rina ingin daftar yang rapi sebelum mengirim pesan promo.',
      ),
      p(
        'Fungsi teks untuk membersihkan data mengerjakan ini tanpa mengetik ulang. Sub-bab ini membahas empat kelompoknya, yaitu penghapus spasi, penghapus karakter tak tercetak, pengganti teks, dan pengubah huruf besar kecil. Ada juga satu jebakan yang dibuktikan di ketiga aplikasi, yaitu spasi yang tidak bisa dihapus `TRIM`. Contohnya memakai daftar pelanggan dari sub-bab 4.1.',
      ),
      tabelPelanggan,

      terms(
        {
          term: 'TRIM',
          meaning:
            'Menghapus spasi di awal dan akhir teks, dan menyisakan satu spasi di antara kata. Bantuan LibreOffice menyebutnya menghapus spasi dan menyisakan satu spasi di antara kata. `=TRIM("  ayu   lestari ")` menghasilkan ayu lestari.',
        },
        {
          term: 'non-breaking space (spasi tak terputus)',
          meaning:
            'Karakter spasi khusus berkode 160 yang sering ikut tersalin dari halaman web. Tampak sama dengan spasi biasa berkode 32, tetapi bukan karakter yang sama. Dokumentasi Microsoft menyebut `TRIM` tidak menghapusnya, dan bantuan Google menyebut Trim whitespace juga tidak menghapusnya.',
        },
        {
          term: 'CLEAN',
          meaning:
            'Menghapus karakter tak tercetak seperti baris baru. Dokumentasi Microsoft menyebut `CLEAN` dirancang untuk menghapus 32 karakter tak tercetak pertama di kode ASCII, yaitu kode 0 sampai 31. Baris baru di dalam sel berkode 10 dan ikut terhapus.',
        },
        {
          term: 'SUBSTITUTE',
          meaning:
            'Mengganti teks tertentu dengan teks lain di mana pun ia berada, dengan sintaks `SUBSTITUTE(teks;lama;baru;ke_berapa)`. `=SUBSTITUTE("0812-3456-7890";"-";"")` membuang semua strip. Argumen keempat membatasi penggantian pada kemunculan ke berapa saja.',
        },
        {
          term: 'REPLACE',
          meaning:
            'Mengganti teks berdasarkan posisi, bukan berdasarkan isinya, dengan sintaks `REPLACE(teks;posisi;jumlah;baru)`. `=REPLACE("+6285700112233";1;3;"0")` mengganti tiga karakter pertama, `+62`, dengan 0.',
        },
        {
          term: 'UPPER, LOWER, PROPER',
          meaning:
            'Mengubah huruf menjadi besar semua, kecil semua, atau huruf awal setiap kata besar. `=PROPER("BUDI SANTOSO")` menghasilkan Budi Santoso. `PROPER` menganggap setiap huruf sesudah karakter bukan huruf sebagai awal kata, termasuk sesudah tanda petik dan strip.',
        },
      ),

      h2('1. Spasi berlebih'),
      table(
        ['Rumus', 'Hasil', 'Panjang'],
        [
          ['`=LEN(A2)`', 'A2 berisi `  ayu   lestari `', '16'],
          ['`=TRIM(A2)`', 'ayu lestari', '11'],
          ['`=PROPER(TRIM(A2))`', 'Ayu Lestari', '11'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        '`TRIM` membuang dua spasi di depan, satu di belakang, dan menyusutkan tiga spasi di tengah menjadi satu. Panjangnya turun dari 16 menjadi 11. Membungkus `TRIM` dengan `PROPER` sekaligus merapikan huruf besarnya. Urutan bungkusnya tidak penting di sini, tetapi kebiasaan yang baik adalah membersihkan spasi lebih dulu, karena hampir semua fungsi lain bergantung pada posisi karakter.',
      ),

      h2('2. Spasi tak terputus yang tidak tersentuh TRIM'),
      p(
        'Nama Dimas Pratama di baris 5 disalin dari halaman web. Tampilannya biasa saja, tetapi ada yang aneh saat diperiksa.',
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=LEN(A5)`', '14', 'Dimas Pratama hanya 13 karakter, ada satu karakter tambahan'],
          ['`=LEN(TRIM(A5))`', '14', '`TRIM` tidak menghapusnya'],
          ['`=UNICODE(LEFT(A5))`', '160', 'Karakter pertamanya spasi tak terputus berkode 160'],
          [
            '`=TRIM(A5)="Dimas Pratama"`',
            'SALAH',
            'Tetap tidak sama dengan nama yang diketik biasa',
          ],
          [
            '`=TRIM(SUBSTITUTE(A5;UNICHAR(160);" "))`',
            'Dimas Pratama',
            'Diganti spasi biasa dulu, baru di-TRIM',
          ],
          ['`=LEN(TRIM(SUBSTITUTE(A5;UNICHAR(160);" ")))`', '13', 'Panjangnya sudah benar'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Ini bukan keanehan LibreOffice. Dokumentasi `TRIM` Microsoft menjelaskan bahwa `TRIM` dirancang untuk spasi ASCII berkode 32, dan spasi tak terputus berkode 160 tidak ikut terhapus. Bantuan Google untuk Trim whitespace juga menulis bahwa spasi tak terputus tidak dihapus. Jadi di ketiga aplikasi, polanya sama. Ganti dulu karakter 160 menjadi spasi biasa dengan `SUBSTITUTE`, lalu `TRIM`. Fungsi `UNICHAR` menghasilkan karakter dari kodenya, dan `UNICODE` melakukan kebalikannya.',
      ),
      callout(
        'warning',
        'Data dari web hampir selalu membawa spasi tak terputus',
        'Data yang disalin dari halaman web, PDF, atau aplikasi chat sering membawa spasi berkode 160. Kalau `TRIM` tampak tidak bekerja dan `LEN` tetap terlalu panjang, periksa karakter pertama atau terakhir dengan `UNICODE`.',
      ),

      h2('3. Merapikan nomor telepon'),
      p(
        'Nomor telepon perlu bentuk yang seragam, misalnya 0812... tanpa spasi dan strip, supaya bisa dicocokkan dan dikirimi pesan. `SUBSTITUTE` dan `REPLACE` mengerjakannya bertahap.',
      ),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=SUBSTITUTE(B2;"-";"")`', '081234567890'],
          ['`=SUBSTITUTE(B3;" ";"")`', '`+6285700112233`'],
          ['`=REPLACE(SUBSTITUTE(B3;" ";"");1;3;"0")`', '085700112233'],
          ['`=SUBSTITUTE(SUBSTITUTE(B3;" ";"");"+62";"0")`', '085700112233'],
          ['`=REPLACE("081234567890";1;3;"0")`', '0234567890'],
        ],
        'B2 berisi 0812-3456-7890 dan B3 berisi `+62 857 0011 2233`. Dihitung di LibreOffice Calc',
      ),
      p(
        'Baris ketiga dan keempat sampai ke hasil yang sama dengan cara berbeda. `REPLACE` mengganti berdasarkan posisi, yaitu tiga karakter pertama. `SUBSTITUTE` mengganti berdasarkan isi, yaitu teks `+62` di mana pun ia muncul. Untuk nomor telepon, `SUBSTITUTE` lebih aman, karena tidak merusak nomor yang tidak diawali `+62`. Baris terakhir memperlihatkan bahayanya. Rumus `REPLACE` yang sama dijalankan pada nomor yang sudah diawali 0, dan tiga karakter pertamanya, yaitu 081, ditukar dengan 0. Nomornya kehilangan dua digit menjadi 0234567890, tanpa pesan error apa pun.',
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=SUBSTITUTE("KP-007-A";"-";"/";2)`', '`KP-007/A`', 'Hanya strip kedua yang diganti'],
          [
            '`=SUBSTITUTE("Kopi kopi KOPI";"kopi";"teh")`',
            'Kopi teh KOPI',
            'Hanya kopi dengan huruf kecil yang diganti',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris kedua menunjukkan bahwa `SUBSTITUTE` membedakan huruf besar kecil dalam percobaan di LibreOffice. Kalau yang ingin diganti bisa ditulis dengan huruf besar berbeda, seragamkan dulu hurufnya dengan `LOWER`, lalu ganti. `=SUBSTITUTE(LOWER("Kopi kopi KOPI");"kopi";"teh")` menghasilkan teh teh teh, karena ketiga kata sudah menjadi huruf kecil sebelum diganti.',
      ),

      h2('4. Baris baru dan karakter tak tercetak'),
      table(
        ['Rumus', 'Hasil', 'Panjang'],
        [
          ['`="Kopi"&CHAR(10)&"susu"`', 'Kopi, baris baru, susu', '9'],
          ['`=CLEAN(F5)` dengan F5 berisi rumus di atas', 'Kopisusu', '8'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Karakter berkode 10 adalah baris baru, yang muncul saat orang menekan `Alt+Enter` di Excel atau `Ctrl+Enter` di LibreOffice, seperti di sub-bab 1.5, atau saat data disalin dari chat. `CLEAN` menghapusnya, tetapi juga menyambung kata di kedua sisinya tanpa spasi, sehingga Kopi susu menjadi Kopisusu. Kalau kamu ingin baris baru diganti spasi, pakai `=SUBSTITUTE(F5;CHAR(10);" ")`.',
      ),

      h2('5. Huruf besar kecil'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=PROPER(A3)` dengan A3 berisi BUDI SANTOSO', 'Budi Santoso'],
          ['`=UPPER(A4)` dengan A4 berisi citra dewi anggraini', 'CITRA DEWI ANGGRAINI'],
          ['`=LOWER(A3)`', 'budi santoso'],
          ['`=PROPER(A4)`', 'Citra Dewi Anggraini'],
          ['`=PROPER("mc\'donald")`', "Mc'Donald"],
          ['`=PROPER("kopi-susu gula aren")`', 'Kopi-Susu Gula Aren'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dua baris terakhir memperlihatkan aturan `PROPER`. Setiap huruf sesudah karakter yang bukan huruf dianggap awal kata, sehingga huruf sesudah tanda petik dan strip ikut menjadi besar. Untuk nama orang Indonesia, `PROPER` hampir selalu memberi hasil yang benar. Untuk nama dengan pengecualian, misalnya gelar seperti S.T. atau nama merek dengan huruf besar di tengah, periksa hasilnya dan perbaiki yang perlu dengan tangan.',
      ),

      h2('6. Urutan membersihkan yang aman'),
      p(
        'Data sungguhan sering membawa beberapa masalah sekaligus. Teks berikut sengaja dibuat berantakan dengan semua masalah di sub-bab ini, yaitu spasi berlebih, baris baru, spasi tak terputus, dan huruf besar kecil yang campur aduk.',
      ),
      code('text', `="  kopi"&CHAR(10)&"susu"&UNICHAR(160)&" GULA   aren "`, {
        caption: 'Isi F1. Panjangnya 25 karakter menurut `LEN`',
      }),
      table(
        ['Rumus', 'Hasil', 'Catatan'],
        [
          [
            '`=PROPER(TRIM(SUBSTITUTE(SUBSTITUTE(F1;UNICHAR(160);" ");CHAR(10);" ")))`',
            'Kopi Susu Gula Aren',
            'Panjangnya 19 karakter',
          ],
          [
            '`=PROPER(TRIM(CLEAN(SUBSTITUTE(F1;UNICHAR(160);" "))))`',
            'Kopisusu Gula Aren',
            'Kata kopi dan susu menempel',
          ],
          ['`=LEN(TRIM("Kopi"&CHAR(10)&"susu"))`', '9', '`TRIM` tidak menghapus baris baru'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p('Baca rumus pertama dari dalam ke luar, karena begitulah spreadsheet mengerjakannya.'),
      steps(
        {
          title: 'Ganti spasi tak terputus',
          body: '`SUBSTITUTE(F1;UNICHAR(160);" ")` mengubah karakter 160 menjadi spasi biasa, supaya bisa dikenali `TRIM`.',
        },
        {
          title: 'Ganti baris baru',
          body: '`SUBSTITUTE(...;CHAR(10);" ")` mengubah baris baru menjadi spasi, supaya kopi dan susu tetap terpisah.',
        },
        {
          title: 'Rapikan spasi',
          body: '`TRIM` membuang spasi di awal dan akhir, lalu menyusutkan spasi ganda di tengah menjadi satu.',
        },
        {
          title: 'Seragamkan huruf',
          body: '`PROPER` membesarkan huruf awal setiap kata. Hasil akhirnya Kopi Susu Gula Aren, 19 karakter.',
        },
      ),
      p(
        'Baris ketiga tabel menjelaskan kenapa urutan ini penting. Dalam percobaan, `TRIM` tidak menyentuh baris baru, sehingga panjang Kopi, baris baru, susu tetap 9. Baris baru harus ditangani sendiri, dengan `SUBSTITUTE` bila kata di kedua sisinya perlu dipisah spasi, atau dengan `CLEAN` bila memang tidak ada kata yang terpisah olehnya. Rumus kedua memperlihatkan akibat memilih `CLEAN` di tempat yang salah.',
      ),

      h2('7. Akibat teks kotor pada rumus lain'),
      p(
        'Teks yang belum dibersihkan tidak hanya terlihat berantakan. Ia membuat rumus rekap dan perbandingan dari Bab 3 gagal tanpa pesan error.',
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=COUNTIF(A2:A5;"Dimas Pratama")`',
            '0',
            'Nama Dimas diawali spasi tak terputus, sehingga tidak cocok',
          ],
          [
            '`=COUNTIF(A2:A5;"*Dimas*")`',
            '1',
            'Wildcard dari sub-bab 3.4 menemukannya, tetapi hanya menutupi masalah',
          ],
          ['`=EXACT(TRIM(A5);"Dimas Pratama")`', 'SALAH', '`TRIM` saja tidak cukup'],
          [
            '`=EXACT(TRIM(SUBSTITUTE(A5;UNICHAR(160);" "));"Dimas Pratama")`',
            'BENAR',
            'Setelah dibersihkan dengan benar, teksnya persis sama',
          ],
          [
            '`=TRIM(A2)=TRIM("ayu lestari")`',
            'BENAR',
            'Spasi berlebih tidak lagi menghalangi perbandingan',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris pertama adalah kejadian yang paling membingungkan. Nama Dimas jelas terlihat di daftar, tetapi `COUNTIF` menghitung 0. `EXACT` dari sub-bab 3.1 adalah alat pemeriksa yang tepat, karena membandingkan dua teks yang harus persis sama, termasuk huruf besar kecilnya. Rumus pencarian yang dipelajari di Spreadsheet Mahir juga mencocokkan teks, jadi bersihkan data sebelum dipakai sebagai kunci pencarian.',
      ),
      p(
        'Google Sheets punya menu **Data**, lalu **Data cleanup**, lalu **Trim whitespace**, untuk membersihkan spasi tanpa rumus. Bantuannya menulis bahwa spasi tak terputus tidak ikut dibersihkan, sehingga data dari web tetap perlu `SUBSTITUTE` lebih dulu.',
      ),

      h2('Rangkuman'),
      ul(
        '`TRIM` menghapus spasi di awal dan akhir dan menyisakan satu spasi di antara kata.',
        'Spasi tak terputus berkode 160 tidak dihapus `TRIM` di ketiga aplikasi. Ganti dulu dengan `SUBSTITUTE(teks;UNICHAR(160);" ")`.',
        '`CLEAN` menghapus karakter tak tercetak berkode 0 sampai 31, termasuk baris baru.',
        '`SUBSTITUTE` mengganti berdasarkan isi dan membedakan huruf besar kecil. `REPLACE` mengganti berdasarkan posisi.',
        '`UPPER`, `LOWER`, dan `PROPER` menyeragamkan huruf. `PROPER` membesarkan huruf sesudah tanda petik dan strip.',
        'Periksa hasil pembersihan dengan `LEN` dan `UNICODE`, bukan dengan mata.',
        '`TRIM` tidak menghapus baris baru. Ganti baris baru dengan spasi lewat `SUBSTITUTE` bila kata di kedua sisinya perlu dipisah.',
        'Teks kotor membuat `COUNTIF` dan perbandingan gagal tanpa pesan error. Periksa dengan `EXACT`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina membuat sheet Pelanggan Bersih yang mengambil data dari sheet Pelanggan dengan rumus, sehingga data asli tidak diubah. Untuk nama dan telepon, ia memakai rumus berikut, yang menggabungkan semua pembersih dalam satu sel.',
      ),
      code(
        'text',
        `
        =PROPER(TRIM(SUBSTITUTE(A2;UNICHAR(160);" ")))
        =SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(B2;" ";"");"-";"");"+62";"0")
        `,
        { caption: 'Kolom Nama Bersih dan Telepon Bersih' },
      ),
      p(
        'Rumus nama dibaca dari dalam. Spasi tak terputus diganti spasi biasa, lalu spasi berlebih dibuang, lalu huruf awal kata dibesarkan. Rumus telepon membuang spasi, lalu strip, lalu mengganti `+62` dengan 0. Sesudah itu, ia menambah satu kolom pemeriksa berisi `=LEN(...)` untuk telepon bersih. Nomor seluler Indonesia di daftarnya punya 12 atau 13 digit, sehingga panjang di luar itu menandai nomor yang perlu dicek ulang.',
      ),
      p(
        'Satu nomor ternyata tetap bermasalah, yaitu milik Citra, yang tersimpan sebagai angka 812345678901 tanpa nol di depan. Pembersih teks tidak bisa mengembalikan nol yang sudah hilang, karena nol itu tidak ada di data. Masalah ini dibahas di sub-bab 4.4, dan pelajarannya sama dengan sub-bab 1.2, yaitu label harus disimpan sebagai teks sejak awal.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =LEN(TRIM(A5))              ->  14
        =TRIM(A5)="Dimas Pratama"   ->  SALAH
        `,
        { caption: 'TRIM yang tampak tidak bekerja, di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        'Bukan pesan error, tetapi tanda bahwa teksnya membawa karakter yang tidak dikenali `TRIM`. Periksa karakter di ujungnya dengan `=UNICODE(LEFT(A5))` dan `=UNICODE(RIGHT(A5))`. Hasil 160 berarti spasi tak terputus, dan perbaikannya adalah `SUBSTITUTE` dengan `UNICHAR(160)` sebelum `TRIM`.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`TRIM` tidak mengurangi panjang teks',
            'Spasi tak terputus berkode 160',
            'Ganti dengan `SUBSTITUTE(teks;UNICHAR(160);" ")` lalu `TRIM`',
          ],
          [
            'Kata menempel setelah `CLEAN`',
            'Baris baru dihapus tanpa diganti spasi',
            'Ganti `CHAR(10)` dengan spasi lewat `SUBSTITUTE`',
          ],
          [
            '`SUBSTITUTE` tidak mengganti semua yang dimaksud',
            'Huruf besar kecil berbeda',
            'Seragamkan dengan `LOWER` dulu',
          ],
          [
            'Nomor telepon kehilangan nol',
            'Tersimpan sebagai angka sejak awal',
            'Lihat sub-bab 4.4, dan simpan label sebagai teks',
          ],
          [
            'Gelar atau merek berubah huruf',
            '`PROPER` membesarkan huruf awal setiap bagian',
            'Periksa dan perbaiki pengecualiannya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membersihkan data dengan mengetik ulang',
            'Hasilnya pasti rapi',
            'Lambat untuk ratusan baris dan memunculkan salah ketik baru',
          ],
          [
            'Menimpa data asli dengan hasil pembersihan',
            'Tidak perlu kolom tambahan',
            'Data asli hilang dan kesalahan pembersihan tidak bisa diperiksa',
          ],
          [
            'Mengandalkan `TRIM` untuk data dari web',
            'Fungsinya untuk spasi',
            'Spasi tak terputus berkode 160 tidak tersentuh',
          ],
          [
            'Memakai `REPLACE` untuk mengganti `+62`',
            'Hasilnya benar untuk nomor yang diawali `+62`',
            'Nomor yang diawali 0 ikut kehilangan tiga karakter pertamanya',
          ],
          [
            'Menilai hasil pembersihan dengan mata',
            'Tampilannya sudah rapi',
            'Karakter tak terlihat hanya ketahuan lewat `LEN` dan `UNICODE`',
          ],
        ],
      ),
      p(
        'Baris kedua paling merugikan karena tidak bisa dibatalkan setelah file disimpan. Biasakan membersihkan di kolom atau sheet baru dengan rumus. Setelah yakin hasilnya benar, salin kolom hasil lalu tempel sebagai nilai bila memang perlu memutus hubungan dengan data aslinya.',
      ),
      callout(
        'tip',
        'Bersihkan di kolom baru',
        'Simpan data asli apa adanya, dan buat kolom bersih di sebelahnya dengan rumus. Kalau ada aturan pembersihan yang keliru, kamu cukup memperbaiki satu rumus, dan data aslinya masih ada untuk dibandingkan.',
      ),

      references(
        {
          label: 'TRIM function',
          href: 'https://support.microsoft.com/en-us/excel/functions/trim-function',
          source: 'Microsoft Support',
          note: 'TRIM tidak menghapus spasi tak terputus berkode 160',
        },
        {
          label: 'CLEAN function',
          href: 'https://support.microsoft.com/en-us/excel/functions/clean-function',
          source: 'Microsoft Support',
        },
        {
          label: 'SUBSTITUTE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/substitute-function',
          source: 'Microsoft Support',
        },
        {
          label: 'PROPER function',
          href: 'https://support.microsoft.com/en-us/excel/functions/proper-function',
          source: 'Microsoft Support',
        },
        {
          label: 'Split text, remove duplicates, or trim whitespace',
          href: 'https://support.google.com/docs/answer/6325535',
          source: 'Google Docs Editors Help',
          note: 'Trim whitespace tidak menghapus spasi tak terputus',
        },
        {
          label: 'TRIM function',
          href: 'https://support.google.com/docs/answer/3094140',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Text Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060110.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'menggabung-teks',
    'Menggabung Teks dan Fungsi TEXT',
    11,
    'Menyambung teks dengan &, CONCATENATE, CONCAT, dan TEXTJOIN, menampilkan angka dan tanggal di dalam teks dengan TEXT, dan membuat nomor nota otomatis.',
    [
      p(
        'Bu Rina ingin setiap pelanggan menerima pesan seperti "Halo, Ayu! Total belanjamu Rp54.000 pada 17 Agustus 2026." Ia mencoba `="Total Rp"&E2`, dan pesannya berbunyi Total Rp54000, tanpa titik ribuan. Ia mencoba menambahkan tanggal, dan tanggalnya muncul sebagai 46251.',
      ),
      p(
        'Menyambung teks mudah, tetapi menyambung angka dan tanggal butuh satu langkah tambahan, yaitu mengubahnya menjadi teks dengan format yang kamu pilih. Sub-bab ini membahas empat cara menyambung teks, perbedaan pentingnya di Google Sheets, dan fungsi `TEXT` yang mengubah angka dan tanggal menjadi teks berformat.',
      ),

      terms(
        {
          term: 'operator penyambung (ampersand)',
          meaning:
            'Tanda `&`, dibaca ampersand, adalah operator penyambung teks dari sub-bab 2.1. `=A2&" "&B2` menyambung isi A2, satu spasi, dan isi B2. Cara ini berlaku sama di ketiga aplikasi.',
        },
        {
          term: 'CONCATENATE',
          meaning:
            'Fungsi lama untuk menyambung beberapa teks, dengan sintaks `CONCATENATE(teks1;teks2;...)`. Dokumentasi Microsoft menyebut fungsi ini sudah digantikan `CONCAT`, masih tersedia demi kompatibilitas, tetapi mungkin tidak tersedia di versi Excel mendatang.',
        },
        {
          term: 'CONCAT',
          meaning:
            'Menyambung teks, termasuk seluruh isi sebuah range. `=CONCAT(A2:C2)` di Excel dan LibreOffice menyambung tiga sel sekaligus. Perhatikan perbedaan di Google Sheets. Bantuan Google menuliskan sintaksnya `CONCAT(value1, value2)` dan menyebutnya menggabungkan dua nilai, setara operator `&`.',
        },
        {
          term: 'TEXTJOIN',
          meaning:
            'Menyambung teks dengan pemisah di antaranya, dan bisa melewati sel kosong, dengan sintaks `TEXTJOIN(pemisah;abaikan_kosong;teks1;...)`. `=TEXTJOIN(", ";TRUE();A3:C3)` menghasilkan Budi, Bogor. Ada sejak Excel 2019 dan LibreOffice 5.2, dan tercantum di daftar fungsi Google Sheets.',
        },
        {
          term: 'TEXT',
          meaning:
            'Mengubah angka atau tanggal menjadi teks dengan kode format, dengan sintaks `TEXT(nilai;kode_format)`. `=TEXT(54000;"#.##0")` menghasilkan teks 54.000. Kode formatnya sama dengan kode format angka di sub-bab 1.4.',
        },
      ),

      h2('1. Empat cara menyambung teks'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=A2&" "&B2`', 'Ayu Lestari'],
          ['`=CONCATENATE(A2;" ";B2)`', 'Ayu Lestari'],
          ['`=CONCAT(A2:C2)`', 'AyuLestariBandung'],
          ['`=TEXTJOIN(" ";TRUE();A2:C2)`', 'Ayu Lestari Bandung'],
          ['`="Halo, "&A2&"!"`', 'Halo, Ayu!'],
        ],
        'A2 Ayu, B2 Lestari, C2 Bandung. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Operator `&` paling sering dipakai karena paling jelas dan berlaku di mana saja. `CONCAT` dengan range menyambung semua sel tanpa pemisah, sehingga hasilnya AyuLestariBandung. `TEXTJOIN` menambahkan pemisah di antara setiap bagian, sehingga cocok untuk menyambung banyak sel.',
      ),
      table(
        ['Aplikasi', '`CONCAT`', '`TEXTJOIN`'],
        [
          ['Excel', 'Menerima range, ada sejak Excel 2019', 'Ada sejak Excel 2019'],
          ['Google Sheets', 'Hanya dua nilai, setara `&`, menurut bantuan fungsinya', 'Tersedia'],
          ['LibreOffice Calc', 'Menerima range, ada sejak 5.2', 'Ada sejak 5.2'],
        ],
        'Sumbernya daftar fungsi Microsoft, bantuan fungsi CONCAT dan TEXTJOIN Google, serta bantuan fungsi CONCAT dan TEXTJOIN LibreOffice',
      ),

      h2('2. Sel kosong saat menyambung'),
      p(
        'Budi tidak punya nama belakang di data, sehingga B3 kosong. Perhatikan apa yang terjadi pada setiap cara menyambung.',
      ),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=A3&" "&B3&" "&C3`', 'Budi, dua spasi, Bogor'],
          ['`=TEXTJOIN(", ";FALSE();A3:C3)`', 'Budi, , Bogor'],
          ['`=TEXTJOIN(", ";TRUE();A3:C3)`', 'Budi, Bogor'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Operator `&` tidak tahu ada sel kosong, sehingga dua spasi menempel di tengah. `TEXTJOIN` dengan argumen kedua `FALSE()` juga menyertakan sel kosong, sehingga ada dua koma berturut-turut. Dengan `TRUE()`, sel kosong dilewati dan hasilnya rapi. Inilah alasan utama memakai `TEXTJOIN` untuk data yang tidak lengkap.',
      ),

      h2('3. Angka dan tanggal di dalam teks'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`="Total Rp"&E2`', 'Total Rp54000', 'Angka disambung tanpa format'],
          ['`="Total Rp"&TEXT(E2;"#.##0")`', 'Total Rp54.000', 'Diformat dulu dengan `TEXT`'],
          ['`="Tanggal "&D2`', 'Tanggal 46251', 'Tanggal disambung sebagai nomor serinya'],
          ['`=TEXT(D2;"DD MMMM YYYY")`', '17 Agustus 2026', 'Nama bulan mengikuti locale'],
          ['`=TEXT(D2;"DDDD")`', 'Senin', 'Nama hari'],
          ['`=TEXT(D2;"YYYYMMDD")`', '20260817', 'Tanggal ringkas untuk kode'],
          ['`=TEXT(E3;"#.##0,00")`', '1.234.567,89', 'Dua angka desimal'],
          ['`=TEXT(1/8;"0,0%")`', '12,5%', 'Persen dari seperdelapan'],
        ],
        'E2 54000, E3 1234567,891, D2 tanggal 17/08/2026. Dihitung di LibreOffice Calc locale id-ID',
      ),
      p(
        'Masalah di awal sub-bab terjawab di sini. Operator `&` mengubah angka dan tanggal menjadi teks apa adanya, tanpa format yang terpasang di selnya. `TEXT` memberi kesempatan memilih format itu. Kode formatnya sama dengan yang kamu pelajari di sub-bab 1.4, dan di LibreOffice berpengaturan Indonesia ditulis dengan titik ribuan dan koma desimal.',
      ),
      p(
        'Dalam percobaan, kode format dengan huruf kecil seperti `"dddd"` dan `"mmmm"` juga diterima LibreOffice, menghasilkan Senin dan Agustus, dan bentuk Amerika `"#,##0"` menghasilkan 54.000 di locale Indonesia. Dokumentasi Excel menulis kode formatnya dengan gaya Amerika, misalnya `mm/dd/yy`. Saat memakai `TEXT` di file yang dibuka di komputer berpengaturan lain, uji hasilnya di sana, karena kode format terikat pada pengaturan regional, seperti di sub-bab 1.4.',
      ),
      callout(
        'warning',
        'Hasil TEXT adalah teks',
        'Hasil `TEXT` selalu teks. Dalam percobaan, `=SUM(H1;I1)` atas dua sel hasil `TEXT` menghasilkan 0, sedangkan `=H1+I1` menghasilkan 1288567,89 karena operator `+` mengubah teks itu kembali menjadi angka. Dua cara menjumlah yang memberi hasil berbeda adalah tanda kamu sedang menghitung dengan teks.',
        'Pakai `TEXT` hanya untuk ditampilkan, misalnya di kalimat atau label, dan simpan angka aslinya di sel lain untuk dihitung.',
      ),

      h2('4. Nomor nota otomatis'),
      p(
        'Dengan `TEXT`, nomor nota seperti `BDG-20260801-001` bisa dibuat dari tiga kolom, yaitu kode cabang, tanggal, dan nomor urut. Nomor urut 7 ditampilkan dengan tiga digit memakai kode `"000"`.',
      ),
      code('text', `=LEFT(UPPER(C2);3)&"-"&TEXT(D2;"YYYYMMDD")&"-"&TEXT(F2;"000")`, {
        caption: 'C2 Bandung, D2 17/08/2026, F2 berisi 7',
      }),
      p(
        'Hasilnya `BAN-20260817-007`. Rumusnya bekerja, tetapi kode cabangnya BAN, bukan BDG seperti di nota sungguhan. Tiga huruf pertama nama cabang tidak sama dengan kode resminya. Pelajarannya, kode tidak sebaiknya diturunkan dari nama dengan memotong teks. Simpan kode cabang di tabel tersendiri, lalu ambil dengan lookup di Spreadsheet Mahir, atau dengan `SWITCH` dari sub-bab 3.2.',
      ),

      h2('5. Kode format TEXT yang sering dipakai'),
      p(
        'Kode format di dalam `TEXT` sama dengan kode format angka di sub-bab 1.4. Tabel berikut mengumpulkan kode yang paling sering dipakai untuk kalimat dan label, semuanya dihitung dengan locale Indonesia.',
      ),
      table(
        ['Rumus', 'Hasil', 'Kegunaan'],
        [
          ['`=TEXT(D2;"DD/MM/YYYY")`', '17/08/2026', 'Tanggal dengan dua digit hari dan bulan'],
          [
            '`=TEXT(D3;"D MMMM YYYY")`',
            '2 Agustus 2026',
            'Tanggal untuk kalimat, tanpa nol di depan hari',
          ],
          ['`=TEXT(D2;"D MMM YYYY")`', '17 Agu 2026', 'Nama bulan singkat'],
          ['`=TEXT(D2;"DDDD, D MMMM YYYY")`', 'Senin, 17 Agustus 2026', 'Lengkap dengan nama hari'],
          ['`=TEXT(D2;"DDD")`', 'Sen', 'Nama hari singkat'],
          ['`=TEXT(D2;"MMMM YYYY")`', 'Agustus 2026', 'Judul laporan bulanan'],
          ['`=TEXT(TIME(14;5;0);"HH:MM")`', '14:05', 'Jam'],
          ['`=TEXT(F2;"000")`', '007', 'Nomor urut tiga digit'],
          ['`=TEXT(E2;"#.##0")&" rupiah"`', '54.000 rupiah', 'Angka dengan satuan'],
          ['`=TEXT(E3;"#.##0")`', '1.234.568', 'Tanpa desimal, dibulatkan'],
          ['`=TEXT(E3;"0")`', '1234568', 'Tanpa pemisah ribuan, dibulatkan'],
        ],
        'D2 17/08/2026, D3 02/08/2026, E2 54000, E3 1234567,891, F2 berisi 7. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dua baris terakhir memperlihatkan bahwa `TEXT` membulatkan angka sesuai kode formatnya, sama seperti format angka di sub-bab 1.4. Bedanya, hasil `TEXT` adalah teks baru, sehingga angka yang sudah dibulatkan itulah yang tersimpan di sel hasil. Kalau teks itu dipakai lagi untuk menghitung, hasilnya bisa selisih. Ini satu alasan lagi untuk menghitung dari angka asli, bukan dari hasil `TEXT`.',
      ),
      p(
        'Nama hari dan bulan mengikuti bahasa locale. Di locale Indonesia, `DDDD` menghasilkan Senin dan `MMMM` menghasilkan Agustus. Dokumentasi `TEXT` Microsoft juga menyebut format khusus berbeda menurut locale, dan menyarankan dialog Format Cells bagian Custom untuk membuat format sendiri bila format bawaan tidak cocok.',
      ),

      h2('6. Baris baru dan range panjang'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`="Halo, "&A2&"!"&CHAR(10)&"Total belanjamu Rp"&TEXT(E2;"#.##0")`',
            'Halo, Ayu! di baris pertama, Total belanjamu Rp54.000 di baris kedua',
            '`CHAR(10)` adalah baris baru',
          ],
          ['`=LEN(H4)` dengan H4 berisi rumus di atas', '35', 'Baris baru dihitung satu karakter'],
          ['`=TEXTJOIN(", ";TRUE();A2:A3)`', 'Ayu, Budi', 'Satu kolom nama menjadi satu kalimat'],
          [
            '`=TEXTJOIN(" | ";TRUE();A2:C2)`',
            'Ayu | Lestari | Bandung',
            'Pemisah boleh lebih dari satu karakter',
          ],
          ['`=A2&E2`', 'Ayu54000', 'Angka ikut tersambung tanpa spasi'],
          ['`=E2&""`', '54000', 'Angka disambung dengan teks kosong'],
          ['`=ISTEXT(E2&"")`', 'BENAR', 'Hasilnya teks'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris baru di dalam teks gabungan berguna untuk label dua baris atau pesan yang lebih rapi. Dokumentasi `TEXT` Microsoft menyebut sel hasilnya perlu diberi pilihan Wrap Text lewat `Ctrl+1`, bagian Alignment, supaya baris barunya terlihat. `TEXTJOIN` dengan range satu kolom berguna untuk merangkum daftar, misalnya semua nama pelanggan yang belum membayar dalam satu sel.',
      ),
      p(
        'Dua baris terakhir adalah trik yang sering ditemui. Menyambung angka dengan teks kosong mengubahnya menjadi teks tanpa mengubah tampilannya. Trik ini kebalikan dari dikali 1 yang dibahas di sub-bab 4.4, dan berguna saat angka perlu dicocokkan dengan kode yang tersimpan sebagai teks.',
      ),

      h2('Rangkuman'),
      ul(
        'Operator `&` menyambung teks di ketiga aplikasi dan paling jelas dibaca.',
        '`CONCAT` dengan range berlaku di Excel dan LibreOffice. Di Google Sheets, `CONCAT` hanya menyambung dua nilai.',
        '`TEXTJOIN` menyambung dengan pemisah dan bisa melewati sel kosong.',
        'Angka dan tanggal yang disambung dengan `&` kehilangan formatnya. Pakai `TEXT` dengan kode format.',
        'Hasil `TEXT` adalah teks dan dilewati `SUM`.',
        'Kode format di `TEXT` mengikuti pengaturan regional, sama seperti format angka. `TEXT` juga membulatkan angka sesuai kodenya.',
        '`CHAR(10)` menyisipkan baris baru, dan menyambung angka dengan teks kosong mengubahnya menjadi teks.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menyiapkan kolom Pesan untuk dikirim lewat WhatsApp kepada setiap pelanggan anggota. Rumusnya menggabungkan nama bersih dari sub-bab 4.2, total belanja, dan tanggal.',
      ),
      code(
        'text',
        `="Halo, "&A2&"! Total belanjamu Rp"&TEXT(E2;"#.##0")&" pada "&TEXT(D2;"D MMMM YYYY")&"."`,
      ),
      p(
        'Untuk Ayu dengan total 54000 pada 17 Agustus 2026, hasilnya "Halo, Ayu! Total belanjamu Rp54.000 pada 17 Agustus 2026." Kalimat ini persis seperti yang diinginkan Bu Rina di awal sub-bab.',
      ),
      p(
        'Sebelum mengirim, Bu Rina memeriksa satu hal. Kolom Total yang dipakai di pesan tetap berisi angka, sedangkan kolom Pesan berisi teks. Laporan total belanja anggota tetap dihitung dari kolom Total, bukan dari kolom Pesan, sehingga `TEXT` hanya mengubah tampilan di kalimat dan tidak pernah ikut dihitung.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        ="Total Rp"&E2      ->  Total Rp54000
        ="Tanggal "&D2      ->  Tanggal 46251
        =SUM(H1;I1)         ->  0
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7. H1 dan I1 berisi hasil TEXT' },
      ),
      p(
        'Tidak ada pesan error di ketiganya, hanya hasil yang tidak sesuai harapan. Dua baris pertama berarti angka dan tanggal disambung tanpa `TEXT`. Baris ketiga berarti teks hasil `TEXT` dijumlah, dan `SUM` melewati teks seperti di Bab 2. Kalau kamu memang harus mengubah teks hasil `TEXT` kembali menjadi angka, kali 1, misalnya `=TEXT(E2;"#.##0")*1` menghasilkan 54000 di locale Indonesia.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Angka tanpa titik ribuan di kalimat',
            'Disambung dengan `&` tanpa `TEXT`',
            'Bungkus dengan `TEXT(nilai;"#.##0")`',
          ],
          [
            'Tanggal tampil sebagai angka seperti 46251',
            'Tanggal disambung sebagai nomor seri',
            'Bungkus dengan `TEXT(tanggal;"D MMMM YYYY")`',
          ],
          ['Total hasil TEXT bernilai 0', 'Hasil `TEXT` adalah teks', 'Jumlahkan angka aslinya'],
          [
            '`CONCAT` dengan range gagal di Google Sheets',
            '`CONCAT` Google hanya menerima dua nilai',
            'Pakai `TEXTJOIN` atau `&`',
          ],
          [
            'Dua spasi atau dua koma berturut-turut',
            'Ada sel kosong yang ikut disambung',
            'Pakai `TEXTJOIN` dengan `TRUE()`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyambung angka berformat langsung dengan `&`',
            'Di sel angkanya tampil rapi',
            'Format sel tidak ikut disambung',
          ],
          [
            'Menyimpan hasil `TEXT` sebagai angka laporan',
            'Tampilannya sudah sesuai',
            'Hasilnya teks dan dilewati `SUM`',
          ],
          [
            'Memakai `CONCAT` dengan range di Google Sheets',
            'Di Excel berjalan',
            '`CONCAT` Google hanya menyambung dua nilai',
          ],
          [
            'Memakai `CONCATENATE` di file baru',
            'Fungsinya terkenal',
            'Microsoft menyebutnya mungkin tidak tersedia di versi mendatang',
          ],
          [
            'Membuat kode dari tiga huruf pertama nama',
            'Terasa otomatis',
            'Bandung menjadi BAN, bukan BDG. Simpan kode di tabel tersendiri',
          ],
        ],
      ),
      p(
        'Baris kedua yang paling merugikan karena tampak benar di layar. Aturan praktisnya, `TEXT` hanya muncul di kolom yang dibaca manusia, seperti kalimat, label, atau nomor dokumen. Kolom yang dihitung rumus lain selalu berisi angka atau tanggal asli.',
      ),
      callout(
        'tip',
        'Angka asli di satu kolom, tampilan di kolom lain',
        'Kalau kamu butuh angka berformat di dalam kalimat, buat kolom kalimat dengan `TEXT`, dan biarkan kolom angka aslinya tetap ada untuk dihitung.',
      ),

      references(
        {
          label: 'CONCAT function',
          href: 'https://support.microsoft.com/en-us/excel/functions/concat-function',
          source: 'Microsoft Support',
        },
        {
          label: 'CONCATENATE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/concatenate-function',
          source: 'Microsoft Support',
          note: 'Digantikan CONCAT dan mungkin tidak tersedia di versi mendatang',
        },
        {
          label: 'TEXTJOIN function',
          href: 'https://support.microsoft.com/en-us/excel/functions/textjoin-function',
          source: 'Microsoft Support',
        },
        {
          label: 'TEXT function',
          href: 'https://support.microsoft.com/en-us/excel/functions/text-function',
          source: 'Microsoft Support',
        },
        {
          label: 'CONCAT',
          href: 'https://support.google.com/docs/answer/3093592',
          source: 'Google Docs Editors Help',
          note: 'CONCAT Google Sheets menyambung dua nilai',
        },
        {
          label: 'TEXTJOIN',
          href: 'https://support.google.com/docs/answer/7013992',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'TEXT',
          href: 'https://support.google.com/docs/answer/3094139',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'TEXTJOIN function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_textjoin.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'CONCAT function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_concat.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'teks-jadi-angka',
    'Teks yang Seharusnya Angka atau Tanggal',
    14,
    'Mengenali angka dan tanggal yang tersimpan sebagai teks, mengubahnya dengan VALUE, NUMBERVALUE, dan DATEVALUE, membaca format negara lain, dan mengembalikan nol di depan nomor telepon.',
    [
      p(
        'Bu Rina mengunduh laporan penjualan dari aplikasi pesan antar, lalu menempelkannya ke spreadsheet. Angkanya tampak normal, tetapi `SUM` di bawah kolom harga menghasilkan 0. Tanggalnya juga tidak bisa diurutkan dengan benar, dan sebagian tertulis aneh, seperti 08/17/2026. Tidak ada pesan error sama sekali, hanya hasil yang salah.',
      ),
      p(
        'Penyebabnya sama dengan yang kamu temui di sub-bab 1.2. Isi selnya tersimpan sebagai teks, bukan angka atau tanggal. Bedanya, kali ini datanya sudah telanjur masuk, sehingga yang dibutuhkan adalah cara mengubahnya kembali. Sub-bab ini memakai satu baris contoh yang mewakili masalah paling sering muncul dari data yang ditempel atau diimpor.',
      ),
      table(
        ['Sel', 'Yang tampil', 'Disimpan sebagai'],
        [
          ['A1', '18000', 'Teks, diketik dengan tanda petik di depan'],
          ['B1', '18.000', 'Teks'],
          ['C1', 'Rp18.000,00', 'Angka 18000, karena Rp18.000 diketik langsung'],
          ['D1', '2026-08-17', 'Teks bergaya ISO 8601'],
          ['E1', '17/08/2026', 'Teks bergaya Indonesia'],
          ['F1', '08/17/2026', 'Teks bergaya Amerika, bulan ditulis lebih dulu'],
          ['G1', '812345678901', 'Angka, nomor telepon yang kehilangan nol'],
          ['H1', '18,000.50', 'Teks bergaya Amerika, koma untuk ribuan dan titik untuk desimal'],
        ],
        'Sheet Ubah. Dibuat dan diperiksa di LibreOffice Calc 25.8.7 dan 24.2.7 dengan locale id-ID',
      ),

      terms(
        {
          term: 'number stored as text (angka yang tersimpan sebagai teks)',
          meaning:
            'Isi sel yang terlihat seperti angka tetapi disimpan sebagai teks. Biasanya berasal dari data yang ditempel, diimpor, atau diketik dengan tanda petik di depan. Dokumentasi Microsoft menyebut angka seperti ini bisa menimbulkan hasil yang tidak terduga, dan Excel biasanya menandainya dengan peringatan segitiga hijau di pojok sel.',
        },
        {
          term: 'VALUE',
          meaning:
            'Mengubah teks menjadi angka, dengan sintaks `VALUE(teks)`. Dokumentasi Microsoft menyebut teksnya harus berbentuk angka, tanggal, atau jam yang dikenali Excel, dan kalau tidak, hasilnya `#VALUE!`. Pengenalan itu mengikuti pengaturan regional, sehingga di locale Indonesia `=VALUE("18.000")` menghasilkan 18000.',
        },
        {
          term: 'NUMBERVALUE',
          meaning:
            'Mengubah teks menjadi angka dengan pemisah desimal dan pemisah ribuan yang kamu tentukan sendiri, dengan sintaks `NUMBERVALUE(teks;pemisah_desimal;pemisah_ribuan)`. Bantuan LibreOffice menyebut hasilnya tidak bergantung pada locale. Fungsi ini ada sejak Excel 2013 dan LibreOffice 4.1, dan tidak tercantum di daftar fungsi Google Sheets.',
        },
        {
          term: 'DATEVALUE',
          meaning:
            'Mengubah teks tanggal menjadi nomor seri tanggal, dengan sintaks `DATEVALUE(teks_tanggal)`. Bentuk tanggal yang dikenali bergantung pada pengaturan regional. Bantuan Google menulis bahwa bentuk yang dipahami bisa bergantung pada pengaturan wilayah dan bahasa.',
        },
        {
          term: 'double unary (minus ganda)',
          meaning:
            'Dua tanda minus di depan sebuah nilai, seperti `=--A1`. Minus pertama mengubah teks menjadi angka sekaligus membaliknya menjadi negatif, minus kedua membaliknya kembali menjadi positif. Hasilnya sama dengan dikali 1, dan sering ditemui di rumus buatan orang lain.',
        },
        {
          term: 'ISO 8601',
          meaning:
            'Standar internasional penulisan tanggal dengan urutan tahun, bulan, hari, seperti 2026-08-17. Bantuan LibreOffice menyarankan bentuk ini untuk tanggal yang ditulis sebagai teks di dalam rumus, dan menyarankan menghindari bentuk yang bergantung pada locale.',
        },
      ),

      h2('1. Mengenali angka yang sebenarnya teks'),
      p(
        'Langkah pertama adalah memastikan masalahnya. Tampilan tidak bisa dipercaya, karena teks 18000 dan angka 18000 terlihat sama persis. Pakai fungsi pemeriksa dari sub-bab 1.2, dan pasangan `COUNT` dan `COUNTA` dari sub-bab 2.2.',
      ),
      table(
        ['Rumus', 'Hasil', 'Artinya'],
        [
          ['`=ISNUMBER(A1)`', 'SALAH', 'A1 bukan angka'],
          ['`=ISTEXT(D1)`', 'BENAR', 'Tanggal di D1 sebenarnya teks'],
          ['`=ISNUMBER(C1)`', 'BENAR', 'Rp18.000 yang diketik langsung dikenali sebagai angka'],
          ['`=COUNT(A1:H1)`', '2', 'Hanya dua sel berisi angka, yaitu C1 dan G1'],
          ['`=COUNTA(A1:H1)`', '8', 'Delapan sel terisi'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Selisih `COUNT` dan `COUNTA` adalah cara tercepat memeriksa satu kolom panjang. Kalau kolom harga berisi 500 baris tetapi `COUNT` hanya 2, berarti 498 baris tersimpan sebagai teks. Bantu matamu juga dengan alat bawaan aplikasi. Excel menandai angka yang tersimpan sebagai teks dengan peringatan di pojok sel, dan dokumentasinya menyebut kamu bisa memilih sel itu lalu memilih Convert to Number. LibreOffice punya Value Highlighting dengan shortcut `Ctrl+F8` dari sub-bab 1.2, yang mewarnai teks hitam dan angka biru, apa pun format selnya.',
      ),
      p(
        'Satu hal yang tidak menolong adalah mengubah format sel. Dalam percobaan, sel berisi teks 18000 yang formatnya diganti menjadi angka tetap menghasilkan SALAH untuk `=ISNUMBER(A1)`, dan `SUM`-nya tetap 0. Ini prinsip sub-bab 1.4 yang sama, format mengubah tampilan, bukan isi.',
      ),

      h2('2. Kenapa SUM menghasilkan 0 tetapi tanda tambah tidak'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=SUM(A1:B1)`', '0', '`SUM` melewati teks di dalam range'],
          ['`=A1+B1`', '36000', 'Operator tambah mengubah teks menjadi angka lebih dulu'],
          ['`=A1*1`', '18000', 'Dikali 1'],
          ['`=--A1`', '18000', 'Minus ganda'],
          ['`=B1*1`', '18000', 'Teks 18.000 juga diubah'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7 dengan profil baru',
      ),
      p(
        'Hasil ini membingungkan banyak orang. `SUM` dan fungsi rekap lain melewati teks di dalam range, seperti yang kamu lihat di sub-bab 2.2. Operator hitung seperti `+` dan `*` justru mencoba mengubah teks menjadi angka lebih dulu. Dokumentasi Microsoft tentang operator menjelaskan hal yang sama untuk Excel, dengan contoh `="1"+"2"` yang menghasilkan 3. Saat operator tambah dipakai, Excel mengharapkan angka, sehingga teksnya diubah secara otomatis.',
      ),
      p(
        'Di LibreOffice, aturan ini bisa diatur. Bantuan LibreOffice menjelaskan pilihan Conversion from text to number di **Tools**, lalu **Options**, lalu **LibreOffice Calc**, lalu **Formula**, tombol Details. Pilihannya adalah Generate `#VALUE!` error, Treat as zero, Convert only if unambiguous, dan Convert also locale dependent. Bantuan itu menyebut pilihan unambiguous hanya mengubah bilangan bulat dan tanggal ISO 8601. Dalam percobaan dengan profil LibreOffice yang baru dibuat, teks 18.000 dan bahkan teks 17/08/2026 ikut diubah, yang lebih cocok dengan pilihan locale dependent. Artinya hasil `=A1+B1` bisa berbeda di komputer lain yang pengaturannya berbeda.',
      ),
      callout(
        'warning',
        'Jangan mengandalkan konversi otomatis',
        'Konversi otomatis oleh operator hitung bergantung pada aplikasi dan pengaturannya, dan `SUM` tidak melakukannya sama sekali. Ubah teks menjadi angka dengan sengaja, lewat `VALUE`, `NUMBERVALUE`, atau dikali 1 di kolom bantu, lalu pakai kolom hasil itu untuk semua perhitungan.',
      ),

      h2('3. VALUE untuk teks yang mengikuti pengaturan regional'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=VALUE(A1)`', '18000', 'Teks bilangan bulat'],
          ['`=VALUE(B1)`', '18000', 'Titik dibaca sebagai pemisah ribuan karena locale Indonesia'],
          ['`=VALUE(C1)`', '18000', 'Isinya sudah angka, dikembalikan apa adanya'],
          ['`=VALUE("1.234,5")`', '1234,5', 'Bentuk Indonesia dengan desimal'],
          ['`=SUM(VALUE(A1);VALUE(B1))`', '36000', 'Diubah dulu, baru dijumlah'],
          ['`=VALUE("18000 rupiah")`', '`Err:502`', 'Ada kata yang bukan bagian dari angka'],
          [
            '`=VALUE(H1)`',
            '`Err:502`',
            'Bentuk Amerika 18,000.50 tidak dikenali di locale Indonesia',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Kunci memahami `VALUE` adalah pengaturan regional dari sub-bab 1.3. `VALUE` membaca teks dengan aturan locale yang sedang berlaku. Di locale Indonesia, titik adalah pemisah ribuan dan koma adalah desimal, sehingga 18.000 dibaca delapan belas ribu, dan 18,000.50 tidak bisa dibaca sama sekali. Dokumentasi `TEXT` Microsoft juga mengingatkan bahwa pemisah ribuan bergantung pada pengaturan regional, koma di Amerika dan titik di negara lain. Karena itu hasil `VALUE` untuk teks yang sama bisa berbeda di komputer berpengaturan lain.',
      ),

      h2('4. NUMBERVALUE untuk angka dari negara lain'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=NUMBERVALUE(H1;".";",")`', '18000,5', 'Titik sebagai desimal, koma sebagai ribuan'],
          [
            '`=NUMBERVALUE("18.000,50";",";".")`',
            '18000,5',
            'Koma sebagai desimal, titik sebagai ribuan',
          ],
          [
            '`=NUMBERVALUE("18000")`',
            '18000',
            'Tanpa pemisah, argumen kedua dan ketiga boleh dikosongkan',
          ],
          ['`=NUMBERVALUE(" 3 000 ")`', '3000', 'Spasi di dalam teks diabaikan'],
          [
            '`=VALUE(SUBSTITUTE(SUBSTITUTE(H1;",";"");".";","))`',
            '18000,5',
            'Cara tanpa NUMBERVALUE, membuang koma lalu mengganti titik dengan koma',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        '`NUMBERVALUE` adalah jawaban untuk data dari sistem berpengaturan lain, karena kamu menyebut sendiri tanda mana yang desimal dan mana yang ribuan. Dokumentasi Microsoft menambahkan beberapa aturan. Kalau kedua pemisah tidak diisi, pemisah dari locale yang berlaku dipakai. Spasi di dalam teks diabaikan, seperti pada baris keempat. Pemisah desimal yang muncul lebih dari sekali menghasilkan `#VALUE!`.',
      ),
      p(
        'Baris terakhir adalah cara cadangan untuk aplikasi yang tidak punya `NUMBERVALUE`, seperti Google Sheets yang daftar fungsinya tidak mencantumkan fungsi ini. Rumusnya membuang koma ribuan, mengganti titik desimal dengan koma, lalu membacanya dengan `VALUE`. Karena akhirnya tetap memakai `VALUE`, hasilnya tetap bergantung pada locale, sehingga rumus ini hanya cocok untuk file yang selalu dibuka dengan pengaturan Indonesia. Rumus ini dihitung di LibreOffice.',
      ),

      h2('5. Teks tanggal'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=DATEVALUE(D1)`', '46251', 'Bentuk ISO 8601, 2026-08-17'],
          ['`=DATEVALUE(E1)`', '46251', 'Bentuk Indonesia, 17/08/2026'],
          [
            '`=DATEVALUE(F1)`',
            '`Err:502`',
            '08/17/2026 dibaca hari 8 bulan 17, dan bulan 17 tidak ada',
          ],
          ['`=DATEVALUE("17 Agustus 2026")`', '46251', 'Nama bulan Indonesia dikenali'],
          [
            '`=DATEVALUE("17 August 2026")`',
            '`Err:502`',
            'Nama bulan Inggris tidak dikenali di locale Indonesia',
          ],
          ['`=DATEVALUE("31/02/2026")`', '`Err:502`', 'Tanggal yang tidak ada'],
          [
            '`=DATEVALUE(A3)` dengan A3 berisi tanggal sungguhan',
            '`Err:502`',
            '`DATEVALUE` hanya menerima teks',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Hasil `DATEVALUE` adalah nomor seri, yaitu 46251 untuk 17 Agustus 2026, yang dibahas tuntas di sub-bab 4.5. Dokumentasi Microsoft mengingatkan bahwa untuk melihatnya sebagai tanggal, sel perlu diberi format tanggal. Perhatikan juga baris terakhir. Bantuan Google menulis bahwa `DATEVALUE` yang diberi angka atau sel berisi angka menghasilkan `#VALUE!`, dan percobaan di LibreOffice memberi `Err:502`. Tanggal sungguhan tidak perlu diubah lagi.',
      ),
      p(
        'Untuk teks tanggal Amerika seperti 08/17/2026, `DATEVALUE` di locale Indonesia tidak bisa menolong, karena urutannya terbaca salah. Rakit ulang dengan `DATE` seperti di sub-bab 4.1, dengan mengambil tahun, bulan, dan hari dari posisinya masing-masing.',
      ),
      code('text', `=DATE(RIGHT(F1;4);LEFT(F1;2);MID(F1;4;2))`, {
        caption:
          'Hasilnya 17/08/2026. Tahun diambil dari empat karakter terakhir, bulan dari dua karakter pertama, hari dari dua karakter mulai posisi 4',
      }),
      p(
        'Bantuan LibreOffice menyarankan bentuk ISO 8601, seperti `"2026-08-17"`, setiap kali tanggal harus ditulis sebagai teks di dalam rumus. Lebih aman lagi, pakai `DATE(2026;8;17)` seperti di seluruh materi ini, karena tidak ada teks yang perlu ditebak bentuknya.',
      ),

      h2('6. Mengembalikan nol di depan'),
      p(
        'Nomor telepon Citra tersimpan sebagai angka 812345678901, sehingga nol di depannya hilang. Seperti di sub-bab 4.2, pembersih teks tidak bisa mengembalikannya karena nol itu tidak ada di data. Yang bisa dilakukan adalah menambahkannya kembali dengan rumus.',
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`="0"&G1`', '0812345678901', 'Satu nol disambung di depan'],
          ['`=LEN(G3)` dengan G3 berisi rumus di atas', '13', 'Panjangnya sekarang 13 karakter'],
          [
            '`=TEXT(G1;"000000000000")`',
            '812345678901',
            'Dua belas nol sama dengan panjang angkanya, sehingga tidak ada nol yang ditambahkan',
          ],
          [
            '`=TEXT(G1;"0000000000000")`',
            '0812345678901',
            'Tiga belas nol, kekurangannya diisi nol',
          ],
          [
            '`=TEXT(81234567890;"0000000000000")`',
            '0081234567890',
            'Angka yang lebih pendek mendapat dua nol',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Cara pertama menambahkan tepat satu nol, sehingga cocok kalau semua nomor kehilangan satu nol. Cara kedua mengisi kekurangan sampai panjang tertentu, sehingga cocok untuk kode yang panjangnya tetap, misalnya kode pelanggan enam digit. Baris terakhir memperlihatkan kenapa cara kedua tidak cocok untuk nomor telepon. Nomor telepon Indonesia panjangnya berbeda-beda, dan nomor yang lebih pendek ikut diberi nol tambahan. Hasil kedua cara adalah teks, yang memang tepat untuk nomor telepon.',
      ),
      p(
        'Pencegahannya tetap sama dengan sub-bab 1.2. Kolom nomor telepon, NIK, dan kode pos diformat sebagai Text sebelum diisi, sehingga nolnya tidak pernah hilang.',
      ),

      h2('Rangkuman'),
      ul(
        'Angka yang tersimpan sebagai teks terlihat normal. Periksa dengan `ISNUMBER`, atau bandingkan `COUNT` dan `COUNTA`.',
        'Mengubah format sel tidak mengubah teks menjadi angka.',
        '`SUM` melewati teks, sedangkan operator hitung mencoba mengubahnya. Aturan konversi itu bergantung pada aplikasi dan pengaturannya.',
        '`VALUE` membaca teks dengan locale yang berlaku. `NUMBERVALUE` memakai pemisah yang kamu tentukan sendiri.',
        '`DATEVALUE` mengubah teks tanggal menjadi nomor seri. Teks tanggal dengan urutan bulan dan hari yang berbeda dirakit ulang dengan `DATE`.',
        'Nol di depan yang hilang dikembalikan dengan `"0"&` atau `TEXT` dengan kode nol, dan hasilnya teks.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Laporan dari aplikasi pesan antar memakai bentuk Amerika. Tanggal tertulis seperti 08/17/2026 dan nominal seperti 18,000.50. Bu Rina tidak mengubah data aslinya, tetapi menambah dua kolom bantu.',
      ),
      steps(
        {
          title: 'Kolom Tanggal Benar',
          body: '`=DATE(RIGHT(F2;4);LEFT(F2;2);MID(F2;4;2))`, lalu sel diberi format tanggal. Untuk 08/17/2026 hasilnya 17/08/2026.',
        },
        {
          title: 'Kolom Nominal Benar',
          body: '`=NUMBERVALUE(H2;".";",")`. Untuk 18,000.50 hasilnya 18000,5, dan hasil ini sama di komputer mana pun.',
        },
        {
          title: 'Periksa hasilnya',
          body: 'Di bawah kedua kolom bantu, `COUNT` harus sama dengan jumlah baris data. Kalau kurang, ada baris yang bentuknya lain dan menghasilkan error.',
        },
        {
          title: 'Rekap dari kolom bantu',
          body: 'Semua `SUMIFS` dan `COUNTIFS` dari Bab 3 memakai kolom Tanggal Benar dan Nominal Benar, bukan kolom aslinya.',
        },
      ),
      p(
        'Kalau kolom asli harus diganti, Bu Rina menyalin kolom bantu lalu menempelkannya sebagai nilai di atas kolom asli. Dokumentasi Microsoft menyebut langkah ini di Excel sebagai Paste Special, lalu Values, dengan shortcut `Ctrl+Shift+V`. Setelah itu, kolom bantu boleh dihapus karena isinya sudah menjadi nilai biasa.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =VALUE("18000 rupiah")   ->  Err:502
        =DATEVALUE(F1)           ->  Err:502
        =VALUE(H1)               ->  Err:502
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        '`Err:502` adalah kode LibreOffice untuk argumen yang tidak valid, menurut daftar kode error di bantuannya. Di Excel, dokumentasi `VALUE` dan `DATEVALUE` menyebut hasilnya `#VALUE!` untuk teks yang tidak dikenali. Bantuan Google untuk `VALUE` menulis bahwa teks yang tidak bisa diubah akan menampilkan error. Di contoh ini penyebabnya adalah kata yang bukan bagian dari angka, bentuk tanggal dengan bulan lebih dulu, dan bentuk angka gaya Amerika.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`SUM` kolom harga bernilai 0',
            'Angkanya tersimpan sebagai teks',
            'Ubah di kolom bantu dengan `VALUE` atau dikali 1',
          ],
          [
            '`Err:502` atau `#VALUE!` dari `VALUE`',
            'Ada kata seperti rupiah, atau bentuk negara lain',
            'Buang katanya dengan `SUBSTITUTE`, atau pakai `NUMBERVALUE`',
          ],
          [
            '`DATEVALUE` gagal untuk sebagian tanggal',
            'Urutan bulan dan hari berbeda dengan locale',
            'Rakit ulang dengan `DATE`, `LEFT`, `MID`, dan `RIGHT`',
          ],
          [
            '`DATEVALUE` gagal untuk tanggal sungguhan',
            '`DATEVALUE` hanya menerima teks',
            'Tidak perlu diubah',
          ],
          [
            'Hasil konversi tampil sebagai 46251',
            'Nomor seri belum diberi format tanggal',
            'Pasang format tanggal',
          ],
          [
            'Nol di depan nomor telepon hilang',
            'Tersimpan sebagai angka',
            'Tambahkan dengan `"0"&`, dan format kolomnya sebagai Text untuk data berikutnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengubah format sel menjadi angka untuk memperbaiki teks angka',
            'Format sel terasa seperti tempat mengatur jenis isi',
            'Format hanya mengubah tampilan, dan teksnya tetap teks',
          ],
          [
            'Memakai `VALUE` untuk data dari sistem luar negeri',
            'Fungsinya memang untuk mengubah teks',
            '`VALUE` membaca dengan locale komputer, sehingga 18,000.50 gagal dibaca',
          ],
          [
            'Puas karena `=A1+B1` hasilnya benar',
            'Hasilnya memang angka',
            'Konversi otomatis bergantung pada pengaturan, dan `SUM` atas range yang sama tetap 0',
          ],
          [
            'Memberi `DATEVALUE` sel yang sudah berisi tanggal',
            'Ingin memastikan isinya tanggal',
            'Hasilnya error, karena yang diterima hanya teks',
          ],
          [
            'Mengisi nol dengan `TEXT` untuk nomor yang panjangnya berbeda',
            'Satu rumus untuk semua baris',
            'Nomor yang lebih pendek ikut diberi nol tambahan',
          ],
        ],
      ),
      p(
        'Baris ketiga paling licin, karena pemeriksaan sekilas terlihat lolos. Kalau total dengan tanda tambah dan total dengan `SUM` berbeda, itu tanda pasti ada teks di dalam data. Jangan pilih salah satu totalnya, perbaiki datanya.',
      ),
      callout(
        'tip',
        'Ubah sekali di kolom bantu',
        'Buat satu kolom bantu yang mengubah teks menjadi angka atau tanggal dengan sengaja, periksa dengan `COUNT`, lalu pakai kolom itu untuk semua perhitungan. Rumus rekap tidak perlu tahu bahwa datanya pernah berantakan.',
      ),

      references(
        {
          label: 'Convert numbers stored as text to numbers in Excel',
          href: 'https://support.microsoft.com/en-us/excel/convert-numbers-stored-as-text-to-numbers-in-excel',
          source: 'Microsoft Support',
        },
        {
          label: 'Calculation operators and precedence in Excel',
          href: 'https://support.microsoft.com/en-us/excel/calculation-operators-and-precedence-in-excel',
          source: 'Microsoft Support',
          note: 'Bagian How Excel converts values in formulas',
        },
        {
          label: 'VALUE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/value-function',
          source: 'Microsoft Support',
        },
        {
          label: 'NUMBERVALUE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/numbervalue-function',
          source: 'Microsoft Support',
        },
        {
          label: 'DATEVALUE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/datevalue-function',
          source: 'Microsoft Support',
        },
        {
          label: 'VALUE',
          href: 'https://support.google.com/docs/answer/3094220',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'DATEVALUE',
          href: 'https://support.google.com/docs/answer/3093039',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Converting Text to Numbers',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/numbers_text.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Detailed Calculation',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/optionen/detailedcalculation.html',
          source: 'LibreOffice Help',
          note: 'Pilihan Conversion from text to number',
        },
        {
          label: 'NUMBERVALUE',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_numbervalue.html',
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
  written(
    'tanggal-sebagai-angka',
    'Tanggal dan Jam adalah Angka',
    14,
    'Memahami nomor seri tanggal dan jam sebagai pecahan hari, merakit dan memecah tanggal, menghitung durasi shift termasuk shift malam, menampilkan total jam lebih dari 24, serta memakai TODAY dan NOW.',
    [
      p(
        'Kopi Pagi membuka shift malam untuk melayani pesanan larut. Eka masuk pukul 22:00 dan pulang pukul 06:00. Di sheet jadwal, durasi kerjanya dihitung dengan `=C3-B3` dan tampil 08:00, tepat delapan jam. Tetapi saat Bu Rina mengubah durasi itu menjadi jumlah jam untuk menghitung upah, hasilnya minus 16. Tampilannya benar, nilainya salah.',
      ),
      p(
        'Untuk memahami kejadian ini, kamu perlu tahu bagaimana spreadsheet menyimpan tanggal dan jam. Sub-bab 1.2 sudah menyinggung bahwa tanggal sebenarnya angka. Sub-bab ini membongkarnya sampai tuntas, lalu memakainya untuk menghitung durasi kerja, termasuk shift yang melewati tengah malam.',
      ),

      terms(
        {
          term: 'serial number (nomor seri tanggal)',
          meaning:
            'Angka yang disimpan spreadsheet untuk sebuah tanggal, yaitu jumlah hari sejak titik nol tertentu. 17 Agustus 2026 disimpan sebagai 46251. Format tanggal hanya mengubah tampilannya, sama seperti format angka di sub-bab 1.4.',
        },
        {
          term: 'date system (sistem tanggal)',
          meaning:
            'Aturan titik nol nomor seri. Dokumentasi Microsoft menyebut Excel memakai sistem tanggal 1900 secara bawaan, dengan 1 Januari 1900 sebagai nomor 1, dan sistem 1904 di Excel untuk Mac versi lama. Bantuan Google menulis Google Sheets menghitung hari sejak 30 Desember 1899. Bantuan LibreOffice menyebut titik nol bawaannya 1899-12-30.',
        },
        {
          term: 'jam sebagai pecahan hari',
          meaning:
            'Jam disimpan sebagai bagian dari satu hari. Satu hari bernilai 1, sehingga 12 jam bernilai setengah dan pukul 08:30 bernilai sekitar 0,354. Dokumentasi Microsoft menyebut `TIME` menghasilkan angka dari 0 sampai 0,99988426, yaitu pukul 0:00:00 sampai 23:59:59.',
        },
        {
          term: 'DATE dan TIME',
          meaning:
            'Fungsi perakit. `DATE(tahun;bulan;hari)` menghasilkan tanggal, `TIME(jam;menit;detik)` menghasilkan jam. Keduanya menerima angka di luar batas dan menghitung kelebihannya, misalnya bulan ke-13 menjadi Januari tahun berikutnya.',
        },
        {
          term: 'YEAR, MONTH, DAY, HOUR, MINUTE',
          meaning:
            'Fungsi pemecah, kebalikan dari `DATE` dan `TIME`. `=YEAR(G1)` mengambil tahunnya dan `=HOUR(G3)` mengambil jamnya. `HOUR` hanya menghasilkan 0 sampai 23, sehingga tidak cocok untuk total jam yang lebih dari sehari.',
        },
        {
          term: 'TODAY dan NOW',
          meaning:
            'Tanggal hari ini, dan tanggal beserta jam saat ini, diambil dari jam komputer. Bantuan LibreOffice menyebut `TODAY` selalu dihitung ulang setiap kali terjadi penghitungan ulang, sehingga hasilnya berubah dari hari ke hari.',
        },
      ),

      h2('1. Tanggal adalah jumlah hari'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=DATE(2026;8;17)`', '17/08/2026', 'Tanggal yang dirakit'],
          ['`=DATE(2026;8;17)*1`', '46251', 'Nilai sebenarnya'],
          [
            '`=DATE(2011;7;5)*1`',
            '40729',
            'Sama dengan contoh di dokumentasi sistem tanggal Excel',
          ],
          ['`=DATE(2026;8;31)-DATE(2026;8;1)`', '30', 'Selisih dua tanggal adalah jumlah hari'],
          ['`=DATE(2026;8;17)+30`', '16/09/2026', 'Tanggal ditambah 30 hari'],
          [
            '`=DATE(2026;8;17)-DATE(2026;1;1)`',
            '228',
            '17 Agustus adalah hari ke-229 bila 1 Januari dihitung hari pertama',
          ],
          [
            '`="17/08/2026"+1`',
            '46252',
            'Teks tanggal ikut diubah oleh operator tambah, seperti di sub-bab 4.4',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Karena tanggal adalah angka, semua operasi hitung berlaku. Menambah 30 artinya maju 30 hari, dan mengurangi dua tanggal menghasilkan jumlah hari di antaranya. Angka 46251 bukan keanehan LibreOffice. Dokumentasi sistem tanggal Excel memberi contoh 5 Juli 2011 sebagai nomor seri 40729, dan percobaan `=DATE(2011;7;5)*1` di LibreOffice menghasilkan angka yang sama.',
      ),
      p(
        'Titik nolnya berbeda, tetapi untuk tanggal modern nomornya sama. Perbedaan baru terlihat di awal tahun 1900. Dokumentasi Excel menyebut 1 Januari 1900 bernomor 1, sedangkan `=DATE(1900;1;1)*1` di LibreOffice menghasilkan 2, karena titik nol LibreOffice adalah 30 Desember 1899. Data bisnis hampir tidak pernah menyentuh tahun 1900, jadi perbedaan ini jarang terasa.',
      ),
      p(
        'Yang lebih perlu diwaspadai adalah sistem tanggal 1904 di Excel. Dokumentasi Microsoft menyebut selisih kedua sistem adalah 1462 hari, sehingga tanggal yang dipindahkan antara dua workbook dengan sistem berbeda tanpa dikonversi bisa bergeser sekitar empat tahun. Kalau suatu hari tanggal hasil salinan tiba-tiba mundur empat tahun, periksa pilihan Use 1904 date system di **File**, lalu **Options**, lalu **Advanced**.',
      ),

      h2('2. Merakit dan memecah tanggal'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=YEAR(G1)`', '2026', 'Tahun'],
          ['`=MONTH(G1)`', '8', 'Bulan'],
          ['`=DAY(G1)`', '17', 'Hari'],
          ['`=DATE(2026;13;1)`', '01/01/2027', 'Bulan ke-13 menjadi Januari tahun berikutnya'],
          ['`=DATE(2026;2;30)`', '02/03/2026', '30 Februari menjadi 2 Maret'],
          ['`=DATE(2026;8;0)`', '31/07/2026', 'Hari ke-0 adalah hari terakhir bulan sebelumnya'],
          ['`=DATE(YEAR(G1);MONTH(G1)+1;1)`', '01/09/2026', 'Tanggal 1 bulan berikutnya'],
          [
            '`=DATE(YEAR(DATE(2026;12;15));MONTH(DATE(2026;12;15))+1;1)`',
            '01/01/2027',
            'Dari Desember tetap benar',
          ],
          ['`=DAY(DATE(2026;8;17)+20)`', '6', '20 hari setelah 17 Agustus jatuh pada tanggal 6'],
          ['`=MONTH(DATE(2026;8;17)+20)`', '9', 'di bulan September'],
        ],
        'G1 berisi `=DATE(2026;8;17)`. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris keempat sampai keenam memperlihatkan sifat `DATE` yang sangat berguna, yaitu menghitung kelebihan. Dokumentasi Microsoft menjelaskan aturan yang sama. Bulan lebih dari 12 ditambahkan ke tahun, dan hari yang melebihi jumlah hari dalam bulan itu ditambahkan dari awal bulan. Contoh di dokumentasinya, `DATE(2008,14,2)` menjadi 2 Februari 2009. Sifat ini membuat rumus tanggal 1 bulan berikutnya tetap benar saat melewati pergantian tahun, seperti dua baris berikutnya.',
      ),
      p(
        'Sifat yang sama juga punya sisi buruk. `DATE(2026;2;30)` tidak menghasilkan error, sehingga salah ketik hari tidak ketahuan. Bandingkan dengan `DATEVALUE("31/02/2026")` di sub-bab 4.4 yang menolak tanggal itu dengan `Err:502`. Kalau tanggal dirakit dari bagian yang diketik orang, periksa hasilnya, misalnya dengan membandingkan `DAY` hasil rakitan dengan angka hari yang diketik.',
      ),

      h2('3. Jam adalah pecahan hari'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=TIME(8;30;0)`', '08:30:00', 'Jam yang dirakit'],
          ['`=TIME(8;30;0)*1`', '0,354166666666667', 'Delapan setengah jam dibagi 24 jam'],
          ['`=TIME(8;30;0)*24`', '8,5', 'Dikali 24 menjadi jumlah jam'],
          ['`=HOUR(TIME(8;30;0))`', '8', 'Jam'],
          ['`=MINUTE(TIME(8;30;0))`', '30', 'Menit'],
          ['`=HOUR(TIME(8;90;0))`', '9', '90 menit menjadi satu jam 30 menit'],
          ['`=MINUTE(TIME(8;90;0))`', '30', 'Sisa menitnya'],
          ['`=TIME(25;0;0)`', '01:00:00', 'Jam lebih dari 23 dibagi 24, sisanya dipakai'],
          ['`=DATE(2026;8;17)+TIME(14;5;0)`', '17/08/2026 14:05', 'Tanggal dan jam dalam satu sel'],
          ['`=INT(G5)`', '46251', 'Bagian bulat adalah tanggalnya'],
          ['`=G5-INT(G5)`', '14:05', 'Bagian pecahan adalah jamnya'],
        ],
        'G5 berisi `=DATE(2026;8;17)+TIME(14;5;0)`. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Satu hari bernilai 1, sehingga satu jam bernilai satu per dua puluh empat. Inilah alasan angka 24 muncul di hampir setiap perhitungan jam. Untuk mengubah durasi menjadi jumlah jam yang bisa dikalikan dengan upah, kalikan dengan 24. Bantuan LibreOffice memberi contoh yang sama dari arah sebaliknya, yaitu 1 Januari 2000 pukul 12 siang tersimpan sebagai 36526,5. Bagian sebelum koma adalah tanggal, bagian sesudah koma adalah jam.',
      ),
      p(
        'Dokumentasi `TIME` Microsoft menjelaskan aturan kelebihannya. Jam lebih dari 23 dibagi 24 dan sisanya dipakai sebagai jam, sehingga `TIME(27,0,0)` sama dengan pukul 3:00. Menit lebih dari 59 diubah menjadi jam dan menit. Perhatikan bahwa kelebihan jam di `TIME` dibuang, tidak pindah ke hari berikutnya, sehingga `TIME(25;0;0)` hanya pukul 01:00 tanpa tambahan satu hari.',
      ),

      h2('4. Durasi kerja dan shift malam'),
      table(
        ['Baris', 'Nama', 'Masuk', 'Pulang', 'Rumus durasi', 'Durasi tampil', 'Dikali 24'],
        [
          ['2', 'Dimas', '08:00', '17:00', '`=C2-B2`', '09:00', '9'],
          ['3', 'Eka', '22:00', '06:00', '`=C3-B3`', '08:00', '-16'],
          ['4', 'Eka', '22:00', '06:00', '`=MOD(C4-B4;1)`', '08:00', '8'],
        ],
        'Sheet Shift. Kolom durasi berformat `HH:MM`. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris Dimas berjalan normal, pulang dikurangi masuk adalah 9 jam. Baris Eka adalah masalah di awal sub-bab. Pukul 06:00 lebih kecil daripada 22:00, sehingga hasil pengurangannya negatif, yaitu minus 16 jam. Di LibreOffice, nilai negatif itu tampil 08:00 dengan format `HH:MM`, terlihat benar padahal salah. Rumus `=D3<0` menghasilkan BENAR, dan dikali 24 hasilnya -16. Cara aplikasi lain menampilkan jam negatif tidak diuji di sini, jadi jangan pernah menilai durasi dari tampilannya saja.',
      ),
      p(
        'Perbaikannya adalah `MOD` dari sub-bab 2.6. `MOD` mengambil sisa pembagian, dan sisa pembagian minus 16 jam oleh satu hari adalah 8 jam. Percobaan `=MOD(-16/24;1)*24` menghasilkan 8. Untuk durasi yang sudah positif, `MOD` tidak mengubah apa pun, sehingga rumus yang sama aman dipakai di semua baris.',
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=MOD(C3-B3;1)*24`', '8', 'Shift malam dengan MOD'],
          [
            '`=IF(C3<B3;C3+1-B3;C3-B3)`',
            '08:00',
            'Satu hari ditambahkan ke jam pulang bila jam pulang lebih kecil',
          ],
          [
            '`=(DATE(2026;8;18)+TIME(6;0;0))-(DATE(2026;8;17)+TIME(22;0;0))`',
            '08:00',
            'Jam masuk dan pulang dicatat lengkap dengan tanggalnya',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Cara kedua lebih panjang tetapi lebih mudah dibaca orang yang belum mengenal `MOD`. Cara ketiga adalah cara paling kokoh. Kalau jam masuk dan pulang dicatat bersama tanggalnya, pengurangan biasa sudah benar, karena tanggal pulang memang lebih besar. Cara ini juga benar untuk shift yang lebih dari 24 jam, yang tidak bisa ditangani dua cara pertama.',
      ),

      h2('5. Total jam lebih dari 24 dan upah'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=D2+D2+D2+D2+D2` dengan format `HH:MM`', '21:00', 'Lima shift Dimas, tampil salah'],
          [
            'Sel yang sama dengan format `[HH]:MM`',
            '45:00',
            'Jam tidak diputar kembali setelah 24',
          ],
          ['`=D5*24`', '45', 'Jumlah jam sebagai angka'],
          ['`=HOUR(D5)`', '21', '`HOUR` hanya mengambil jam dalam sehari'],
          ['`=TIME(17;0;0)-TIME(8;45;0)`', '08:15:00', 'Delapan jam 15 menit'],
          ['`=(TIME(17;0;0)-TIME(8;45;0))*24`', '8,25', 'Delapan seperempat jam'],
          ['`=(TIME(17;0;0)-TIME(8;45;0))*1440`', '495', 'Dalam menit'],
          ['`=HOUR(TIME(17;0;0)-TIME(8;45;0))`', '8', 'Menitnya hilang'],
          ['`=(C2-B2)*24*25000`', '225000', 'Upah Dimas sehari dengan tarif Rp25.000 per jam'],
          ['`=MOD(C4-B4;1)*24*25000`', '200000', 'Upah Eka semalam'],
        ],
        'D5 berisi total lima shift Dimas. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Lima shift Dimas berjumlah 45 jam, tetapi format `HH:MM` menampilkan 21:00. Format itu hanya menampilkan jam dalam satu hari, sehingga 45 jam ditampilkan sebagai satu hari lebih 21 jam, dan satu harinya tidak terlihat. Bantuan LibreOffice menulis kode `HH` untuk jam 00 sampai 23, dan `[HH]` untuk jam 00 sampai lebih dari 23. Dokumentasi Microsoft menyarankan format seperti `[h]:mm:ss` untuk hasil yang jamnya melebihi 24.',
      ),
      p(
        'Untuk upah, ubah durasi menjadi angka jam dengan dikali 24, lalu kalikan tarif. Jangan pakai `HOUR` untuk ini. `HOUR` membuang menit, sehingga 8 jam 15 menit dihitung 8 jam, dan membuang hari, sehingga 45 jam dihitung 21 jam. Kedua kesalahan itu tidak memunculkan error dan baru ketahuan saat karyawan protes.',
      ),
      callout(
        'tip',
        'Kalikan 24 sebelum menghitung upah',
        'Durasi di spreadsheet adalah pecahan hari. Kalikan dengan 24 untuk mendapat jam, atau dengan 1440 untuk mendapat menit. Simpan hasilnya di kolom tersendiri dengan format angka biasa, lalu kalikan tarifnya dari kolom itu.',
      ),

      h2('6. TODAY dan NOW'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=TODAY()`',
            '18/10/2026 di container, 19/10/2026 di komputer lokal',
            'Diambil dari jam komputer',
          ],
          ['`=TODAY()*1`', '46313 di container, 46314 di komputer lokal', 'Tetap angka biasa'],
          [
            '`=NOW()`',
            '18/10/2026 22:44 di container, 19/10/2026 05:44 di komputer lokal',
            'Tanggal beserta jam',
          ],
          [
            '`=NOW()>TODAY()`',
            'BENAR',
            '`NOW` menyertakan jam, sehingga lebih besar kecuali tepat tengah malam',
          ],
        ],
        'Dihitung pada saat yang sama, 19 Oktober 2026 pukul 05:44 WIB. LibreOffice Calc 25.8.7 berjalan di container berzona waktu UTC, LibreOffice Calc 24.2.7 di komputer lokal berzona WIB',
      ),
      p(
        'Tabel itu memperlihatkan bahwa hasil `TODAY` dan `NOW` bergantung pada jam dan zona waktu komputer yang menghitung. Rumus yang sama dijalankan pada saat yang sama di dua tempat. Komputer lokal berzona WIB sudah memasuki pukul 05:44 tanggal 19 Oktober, sedangkan container berzona UTC, tujuh jam di belakang, masih pukul 22:44 tanggal 18 Oktober. Bantuan LibreOffice menyebut `TODAY` mengambil tanggal sistem komputer. Bantuan Google menyebut Google Sheets punya pengaturan Time zone per spreadsheet di **File**, lalu **Settings**.',
      ),
      p(
        'Bantuan Google juga menulis bahwa `TODAY` selalu menunjukkan tanggal saat spreadsheet terakhir dihitung ulang, bukan tanggal saat rumusnya pertama diketik. Dokumentasi Microsoft menambahkan, bila `TODAY` tidak berganti tanggal seperti yang diharapkan, periksa apakah Calculation options sudah Automatic. Akibatnya, `TODAY` tidak cocok untuk mencatat tanggal transaksi. Nota yang dicatat hari ini dengan `=TODAY()` akan berganti tanggal besok.',
      ),
      p(
        'Untuk tanggal yang tetap, ketik tanggalnya, atau pakai shortcut `Ctrl+;` dari sub-bab 1.5. Dokumentasi Microsoft menyebut hasil shortcut itu nilai statis yang tidak berubah saat worksheet dihitung ulang atau dibuka. `TODAY` cocok untuk hal yang memang harus bergerak, seperti umur, sisa hari menuju jatuh tempo, atau penanda nota yang sudah lewat 30 hari.',
      ),

      h2('Rangkuman'),
      ul(
        'Tanggal disimpan sebagai jumlah hari. 17 Agustus 2026 adalah 46251, dan untuk tanggal modern nomornya sama di Excel dan LibreOffice.',
        'Jam disimpan sebagai pecahan hari. Kalikan 24 untuk jam dan 1440 untuk menit.',
        '`DATE` dan `TIME` menghitung kelebihan, sehingga bulan ke-13 menjadi Januari berikutnya, tetapi salah ketik juga tidak ketahuan.',
        'Shift yang melewati tengah malam menghasilkan durasi negatif. Perbaiki dengan `MOD(pulang-masuk;1)`, atau catat tanggalnya juga.',
        'Total jam lebih dari 24 butuh format `[HH]:MM`. `HOUR` tidak cocok untuk menghitung upah.',
        '`TODAY` dan `NOW` berubah setiap kali dihitung ulang dan bergantung pada jam komputer. Untuk tanggal tetap, pakai `Ctrl+;`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menyusun ulang sheet absensi supaya upah dihitung otomatis dan tahan shift malam.',
      ),
      table(
        ['Kolom', 'Isi atau rumus', 'Catatan'],
        [
          ['Masuk dan Pulang', 'Jam yang diketik, seperti 22:00', 'Format `HH:MM`'],
          ['Durasi', '`=MOD(C2-B2;1)`', 'Benar untuk shift siang dan malam'],
          ['Jam Kerja', '`=D2*24`', 'Angka biasa, misalnya 9 atau 8'],
          ['Upah', '`=E2*25000`', 'Tarif dari kolom angka, bukan dari `HOUR`'],
          [
            'Total Durasi',
            '`=SUM(D2:D31)` dengan format `[HH]:MM`',
            'Lima shift Dimas tampil 45:00, bukan 21:00',
          ],
        ],
        'Hasil untuk Dimas sehari adalah 225000 dan untuk Eka semalam 200000, seperti tabel di bagian 5',
      ),
      p(
        'Dua keputusan kecil membuat sheet ini aman. Pertama, upah dihitung dari kolom Jam Kerja yang berisi angka biasa, sehingga mudah diperiksa dengan mata. Kedua, tanggal absensi diisi dengan `Ctrl+;` atau diketik, bukan dengan `TODAY`, sehingga absensi kemarin tidak berganti tanggal hari ini.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =C3-B3        ->  08:00   (nilai sebenarnya minus 16 jam)
        =D3*24        ->  -16
        =HOUR(D5)     ->  21      (D5 berisi 45 jam)
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        'Tidak ada pesan error di ketiganya, dan itulah bahayanya. Durasi negatif tampil seperti benar, dan `HOUR` diam-diam membuang hari. Satu-satunya cara mengetahuinya adalah memeriksa nilai sebenarnya, dengan dikali 24 atau dengan membandingkan `=D3<0`.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Jam kerja atau upah negatif',
            'Shift melewati tengah malam',
            'Pakai `MOD(pulang-masuk;1)`',
          ],
          [
            'Total jam seminggu terlalu kecil',
            'Format `HH:MM` memutar kembali setelah 24',
            'Pakai format `[HH]:MM`',
          ],
          [
            'Upah lebih kecil daripada seharusnya',
            'Jam dihitung dengan `HOUR`',
            'Kalikan durasi dengan 24',
          ],
          [
            'Sel menampilkan 46251 atau 0,354',
            'Nomor seri belum diberi format tanggal atau jam',
            'Pasang format tanggal atau jam',
          ],
          [
            'Tanggal nota berubah sendiri',
            'Diisi dengan `TODAY`',
            'Ketik tanggalnya atau pakai `Ctrl+;`',
          ],
          [
            'Tanggal hasil salinan mundur empat tahun',
            'Workbook memakai sistem tanggal 1904',
            'Periksa pilihan Use 1904 date system',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menilai durasi dari tampilannya',
            'Yang tampil 08:00, tepat delapan jam',
            'Nilainya bisa minus 16 jam',
          ],
          [
            'Mengalikan durasi langsung dengan tarif',
            'Durasi terlihat seperti jumlah jam',
            'Durasi adalah pecahan hari, sehingga upahnya 24 kali terlalu kecil',
          ],
          [
            'Menjumlah jam seminggu dengan format `HH:MM`',
            'Format jam terasa cocok untuk jam',
            'Total di atas 24 jam diputar kembali dan satu harinya hilang',
          ],
          [
            'Memakai `TODAY` untuk tanggal transaksi',
            'Otomatis terisi tanggal hari ini',
            'Tanggalnya ikut berganti setiap hari',
          ],
          [
            'Merakit tanggal tanpa memeriksa hasilnya',
            '`DATE` tidak pernah error untuk hari yang terlalu besar',
            '30 Februari diam-diam menjadi 2 Maret',
          ],
        ],
      ),
      p(
        'Baris kedua yang paling sering muncul di sheet upah pertama seseorang. Durasi 09:00 dikalikan Rp25.000 tidak menghasilkan Rp225.000, karena 09:00 sebenarnya 0,375 hari. Selalu kalikan 24 lebih dulu.',
      ),
      callout(
        'tip',
        'Periksa nilainya, bukan tampilannya',
        'Untuk setiap kolom tanggal atau jam yang penting, buat sementara satu kolom pemeriksa yang mengalikan nilainya dengan 24 atau menampilkannya sebagai angka biasa. Kesalahan durasi hampir selalu langsung terlihat di sana.',
      ),

      references(
        {
          label: 'Date systems in Excel',
          href: 'https://support.microsoft.com/en-us/excel/date-systems-in-excel',
          source: 'Microsoft Support',
        },
        {
          label: 'DATE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/date-function',
          source: 'Microsoft Support',
        },
        {
          label: 'TIME function',
          href: 'https://support.microsoft.com/en-us/excel/functions/time-function',
          source: 'Microsoft Support',
        },
        {
          label: 'TODAY function',
          href: 'https://support.microsoft.com/en-us/excel/functions/today-function',
          source: 'Microsoft Support',
        },
        {
          label: 'Insert the current date and time in a cell',
          href: 'https://support.microsoft.com/en-us/excel/insert-the-current-date-and-time-in-a-cell',
          source: 'Microsoft Support',
          note: '`Ctrl+;` menyisipkan tanggal statis',
        },
        {
          label: 'Review guidelines for customizing a number format',
          href: 'https://support.microsoft.com/en-us/excel/review-guidelines-for-customizing-a-number-format',
          source: 'Microsoft Support',
          note: 'Format jam yang melebihi 24',
        },
        {
          label: 'DATE',
          href: 'https://support.google.com/docs/answer/3092969',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'TODAY',
          href: 'https://support.google.com/docs/answer/3092984',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Date & Time Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060102.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'TODAY',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_today.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Number Format Codes',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/01/05020301.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'menghitung-tanggal',
    'EDATE, EOMONTH, DATEDIF, dan Hari Kerja',
    14,
    'Menambah bulan dengan EDATE, mencari akhir bulan dengan EOMONTH, menghitung masa kerja dengan DATEDIF, menentukan hari dan nomor minggu, serta menghitung hari kerja dengan daftar libur.',
    [
      p(
        'Bu Rina punya tiga pertanyaan tanggal yang terus berulang. Sewa mesin kopi diperpanjang tiap bulan sejak 31 Januari 2026, jadi kapan perpanjangan berikutnya? Dimas mulai bekerja 15 Maret 2023, jadi berapa masa kerjanya per 31 Agustus 2026? Berapa hari kerja di bulan Agustus 2026 untuk menghitung uang makan, kalau 17 Agustus libur?',
      ),
      p(
        'Menambah 30 hari tidak menjawab pertanyaan pertama, karena panjang bulan berbeda-beda. Membagi selisih hari dengan 365 tidak menjawab pertanyaan kedua dengan tepat. Sub-bab ini membahas fungsi yang dibuat khusus untuk pertanyaan seperti itu, memakai sheet berikut.',
      ),
      table(
        ['Sel', 'Isi', 'Dipakai untuk'],
        [
          ['A2', '31/01/2026', 'Awal sewa mesin kopi'],
          ['A3', '17/08/2026', 'Tanggal acuan, hari Senin'],
          ['A4', '15/03/2023', 'Dimas mulai bekerja'],
          ['A5', '31/08/2026', 'Akhir periode, hari Senin'],
          ['A6', '01/08/2026', 'Awal Agustus, hari Sabtu'],
          ['B2', '17/08/2026', 'Libur Hari Kemerdekaan'],
          ['B3', '25/12/2026', 'Libur Natal'],
        ],
        'Sheet Hitung. Semua isinya tanggal sungguhan, bukan teks',
      ),

      terms(
        {
          term: 'EDATE',
          meaning:
            'Tanggal yang sekian bulan sebelum atau sesudah tanggal awal, dengan sintaks `EDATE(tanggal_awal;jumlah_bulan)`. Dokumentasi Microsoft menyebut fungsi ini untuk jatuh tempo yang jatuh pada tanggal yang sama setiap bulan. Dalam percobaan, bila tanggal itu tidak ada di bulan tujuan, hasilnya hari terakhir bulan itu.',
        },
        {
          term: 'EOMONTH',
          meaning:
            'Hari terakhir bulan yang sekian bulan sebelum atau sesudah tanggal awal. Namanya singkatan dari end of month. `EOMONTH(tanggal;0)` adalah akhir bulan tanggal itu sendiri.',
        },
        {
          term: 'DATEDIF',
          meaning:
            'Selisih dua tanggal dalam tahun, bulan, atau hari penuh, dengan sintaks `DATEDIF(awal;akhir;satuan)`. Dokumentasi Microsoft menyebut fungsi ini disediakan untuk mendukung workbook lama dari Lotus 1-2-3, dan bisa memberi hasil keliru di kondisi tertentu.',
        },
        {
          term: 'WEEKDAY',
          meaning:
            'Nomor hari dalam minggu. Dokumentasi Microsoft menyebut hasil bawaannya 1 untuk Minggu sampai 7 untuk Sabtu. Argumen kedua mengubah urutannya, misalnya tipe 2 menjadikan Senin bernomor 1.',
        },
        {
          term: 'NETWORKDAYS dan WORKDAY',
          meaning:
            '`NETWORKDAYS` menghitung jumlah hari kerja di antara dua tanggal, `WORKDAY` mencari tanggal setelah sekian hari kerja. Akhir pekan bawaannya Sabtu dan Minggu, dan daftar libur bisa ditambahkan sebagai argumen terakhir.',
        },
        {
          term: 'NETWORKDAYS.INTL dan WORKDAY.INTL',
          meaning:
            'Versi yang akhir pekannya bisa diatur, dengan kode angka seperti 11 untuk Minggu saja, atau teks tujuh karakter seperti `"0000001"`. Setiap karakter mewakili satu hari mulai Senin, 1 berarti libur dan 0 berarti hari kerja.',
        },
      ),

      h2('1. Selisih hari'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=A5-A4`', '1265', 'Pengurangan biasa'],
          ['`=DAYS(A5;A4)`', '1265', 'Tanggal akhir ditulis lebih dulu'],
          ['`=DATEDIF(A4;A5;"D")`', '1265', 'Tanggal awal ditulis lebih dulu'],
          ['`=A5-A6`', '30', '1 sampai 31 Agustus, hari pertama tidak dihitung'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Tiga cara pertama sama hasilnya, tetapi urutan argumennya berbeda, dan ini sumber kesalahan yang sering terjadi. Dokumentasi Microsoft dan Google menulis sintaks `DAYS(end_date, start_date)`, yaitu tanggal akhir lebih dulu. `DATEDIF` justru tanggal awal lebih dulu. Baris terakhir juga perlu diperhatikan. Selisih 31 Agustus dan 1 Agustus adalah 30, bukan 31, karena pengurangan menghitung jarak, bukan banyaknya hari. Kalau kamu butuh banyaknya hari termasuk kedua ujungnya, tambahkan 1.',
      ),

      h2('2. Menambah bulan dengan EDATE dan EOMONTH'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=EDATE(A2;1)`',
            '28/02/2026',
            '31 Januari ditambah sebulan, Februari 2026 hanya punya 28 hari',
          ],
          ['`=EDATE(A2;2)`', '31/03/2026', 'Dua bulan dari 31 Januari, kembali ke tanggal 31'],
          [
            '`=EDATE(EDATE(A2;1);1)`',
            '28/03/2026',
            'Berantai dari hasil bulan lalu, tanggal 28 terbawa',
          ],
          ['`=EDATE(A3;-3)`', '17/05/2026', 'Tiga bulan sebelumnya'],
          ['`=EDATE(DATE(2024;2;29);12)`', '28/02/2025', '29 Februari 2024 ditambah setahun'],
          ['`=EOMONTH(A3;0)`', '31/08/2026', 'Akhir bulan Agustus'],
          [
            '`=EOMONTH(A3;-1)+1`',
            '01/08/2026',
            'Akhir bulan lalu ditambah sehari adalah awal bulan ini',
          ],
          ['`=EOMONTH(DATE(2026;2;10);0)`', '28/02/2026', 'Akhir Februari 2026'],
          ['`=DAY(EOMONTH(DATE(2028;2;1);0))`', '29', 'Februari 2028 punya 29 hari'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Perhatikan tiga baris pertama. `EDATE(A2;2)` dihitung dari 31 Januari, sehingga hasilnya kembali ke 31 Maret. Sebaliknya, rumus berantai yang menghitung dari hasil bulan lalu membawa tanggal 28 ke bulan-bulan berikutnya, sehingga perpanjangan Maret jatuh tanggal 28, bukan 31. Untuk jadwal bulanan, selalu hitung dari tanggal awal dengan jumlah bulan yang bertambah, misalnya `=EDATE($A$2;1)`, `=EDATE($A$2;2)`, dan seterusnya, memakai referensi absolut dari sub-bab 2.3.',
      ),
      p(
        'Bandingkan juga dengan `DATE(2026;2;30)` di sub-bab 4.5 yang menghasilkan 2 Maret. `DATE` meluapkan kelebihan hari ke bulan berikutnya, sedangkan `EDATE` berhenti di hari terakhir bulan tujuan. Untuk jatuh tempo bulanan, perilaku `EDATE` yang sesuai, karena tagihan Januari tidak sepatutnya melompat ke bulan Maret.',
      ),
      p(
        '`EOMONTH` punya tiga pola yang sering dipakai. `EOMONTH(tanggal;0)` adalah batas tutup buku bulan itu. `EOMONTH(tanggal;-1)+1` adalah tanggal 1 bulan itu, berguna sebagai batas awal di `SUMIFS` dari sub-bab 3.5. `DAY(EOMONTH(tanggal;0))` adalah banyaknya hari dalam bulan itu, termasuk 29 untuk Februari tahun kabisat. Dokumentasi Microsoft menyebut `EOMONTH` untuk jatuh tempo yang jatuh pada hari terakhir bulan.',
      ),

      h2('3. Masa kerja dengan DATEDIF'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=DATEDIF(A4;A5;"Y")`', '3', 'Tahun penuh'],
          ['`=DATEDIF(A4;A5;"M")`', '41', 'Bulan penuh'],
          ['`=DATEDIF(A4;A5;"D")`', '1265', 'Hari'],
          ['`=DATEDIF(A4;A5;"YM")`', '5', 'Sisa bulan setelah tahun penuh'],
          ['`=DATEDIF(A4;A5;"MD")`', '16', 'Sisa hari setelah bulan penuh'],
          ['`=DATEDIF(A4;A5;"YD")`', '169', 'Selisih hari dengan tahun diabaikan'],
          [
            '`=DATEDIF(A4;A5;"Y")&" tahun "&DATEDIF(A4;A5;"YM")&" bulan"`',
            '3 tahun 5 bulan',
            'Kalimat masa kerja',
          ],
          ['`=DATEDIF(DATE(2000;5;20);DATE(2026;10;19);"Y")`', '26', 'Pola yang sama untuk umur'],
        ],
        'A4 15/03/2023 dan A5 31/08/2026. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dimas sudah bekerja 3 tahun 5 bulan per 31 Agustus 2026, atau 41 bulan penuh. Satuan `YM` dan `MD` adalah sisa, sehingga cocok untuk kalimat seperti 3 tahun 5 bulan 16 hari. Satuannya ditulis dengan huruf besar seperti di dokumentasi Microsoft dan Google. Bantuan LibreOffice menulisnya dengan huruf kecil dan menyebut satuannya tidak bergantung pada pengaturan bahasa, dan dalam percobaan kedua bentuk memberi hasil yang sama. Untuk umur yang selalu terbaru, ganti tanggal akhir dengan `TODAY()` dari sub-bab 4.5.',
      ),
      p(
        'Dokumentasi Microsoft tidak menyarankan satuan `MD`, karena bisa menghasilkan angka negatif, nol, atau hasil yang tidak akurat. Percobaan di LibreOffice memperlihatkan masalah yang sama. `=DATEDIF(DATE(2026;1;31);DATE(2026;3;1);"MD")` menghasilkan -2. Cara yang lebih bisa dipercaya adalah menghitung sisa hari dari tanggal setelah bulan penuh terakhir, dengan bantuan `EDATE`.',
      ),
      code('text', `=A5-EDATE(A4;DATEDIF(A4;A5;"M"))`, {
        caption:
          'Hasilnya 16 untuk masa kerja Dimas, dan 1 untuk 31 Januari sampai 1 Maret 2026. Beri format angka pada selnya, karena hasil pengurangan tanggal bisa ikut berformat tanggal',
      }),
      p(
        'Rumus ini dibaca dari dalam. `DATEDIF(A4;A5;"M")` menghitung 41 bulan penuh. `EDATE(A4;41)` adalah 15 Agustus 2026, tanggal setelah 41 bulan penuh itu. 31 Agustus dikurangi 15 Agustus adalah 16 hari. Untuk 31 Januari sampai 1 Maret, bulan penuhnya 1, `EDATE` menghasilkan 28 Februari, dan sisanya 1 hari, bukan -2. Dalam percobaan, sel hasilnya sempat tampil sebagai tanggal 15/01/00 sebelum formatnya diubah menjadi angka.',
      ),

      h2('4. Hari dalam minggu dan nomor minggu'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=WEEKDAY(A3)`', '2', 'Bawaan, Minggu bernomor 1, sehingga Senin bernomor 2'],
          ['`=WEEKDAY(A3;2)`', '1', 'Senin bernomor 1 sampai Minggu bernomor 7'],
          ['`=WEEKDAY(A3;3)`', '0', 'Senin bernomor 0 sampai Minggu bernomor 6'],
          ['`=WEEKDAY(A3;11)`', '1', 'Sama dengan tipe 2'],
          ['`=WEEKDAY(A6;2)`', '6', '1 Agustus 2026 adalah Sabtu'],
          ['`=WEEKDAY(DATE(2026;8;1);2)>5`', 'BENAR', 'Penanda akhir pekan'],
          ['`=TEXT(A3;"DDDD")`', 'Senin', 'Nama hari, dari sub-bab 4.3'],
          ['`=WEEKNUM(A3)`', '34', 'Nomor minggu'],
          ['`=ISOWEEKNUM(A3)`', '34', 'Nomor minggu ISO 8601'],
          ['`=WEEKNUM(DATE(2027;1;1))`', '1', 'Minggu yang memuat 1 Januari adalah minggu pertama'],
          [
            '`=ISOWEEKNUM(DATE(2027;1;1))`',
            '53',
            'Jumat 1 Januari 2027 masih termasuk minggu terakhir 2026',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Tipe 2 paling cocok untuk kebiasaan Indonesia yang memulai minggu dari Senin, karena hari kerja menjadi 1 sampai 5 dan akhir pekan 6 dan 7. Dengan tipe ini, syarat `WEEKDAY(tanggal;2)>5` langsung menandai Sabtu dan Minggu, dan bisa dipakai sebagai syarat `IF` dari sub-bab 3.1. Tanpa argumen kedua, Senin bernomor 2, dan rumus yang mengira Senin bernomor 1 akan salah satu hari.',
      ),
      p(
        'Dokumentasi Microsoft menjelaskan dua sistem nomor minggu. Sistem 1 menjadikan minggu yang memuat 1 Januari sebagai minggu pertama. Sistem 2 menjadikan minggu yang memuat Kamis pertama sebagai minggu pertama, yaitu metode ISO 8601 yang juga dipakai `ISOWEEKNUM`. Untuk sebagian besar tanggal hasilnya sama, seperti 34 untuk 17 Agustus 2026, tetapi di awal tahun keduanya bisa berbeda, seperti 1 dan 53 untuk 1 Januari 2027. Pilih satu sistem dan pakai konsisten di seluruh laporan mingguan.',
      ),

      h2('5. Hari kerja dan daftar libur'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=NETWORKDAYS(A6;A5)`', '21', 'Senin sampai Jumat di Agustus 2026'],
          ['`=NETWORKDAYS(A6;A5;B2:B3)`', '20', 'Dikurangi libur 17 Agustus'],
          ['`=NETWORKDAYS.INTL(A6;A5;11)`', '26', 'Akhir pekan hanya Minggu'],
          [
            '`=NETWORKDAYS.INTL(A6;A5;"0000001")`',
            '26',
            'Sama, ditulis sebagai teks tujuh karakter',
          ],
          [
            '`=NETWORKDAYS.INTL(A6;A5;"0000001";B2:B3)`',
            '25',
            'Senin sampai Sabtu, dikurangi 17 Agustus',
          ],
          ['`=NETWORKDAYS.INTL(A6;A5;"0000011")`', '21', 'Sabtu dan Minggu, sama dengan bawaan'],
          ['`=NETWORKDAYS.INTL(A6;A5;"1111111")`', '0', 'Semua hari libur'],
          ['`=NETWORKDAYS(A3;A3)`', '1', 'Tanggal awal dan akhir ikut dihitung'],
          ['`=NETWORKDAYS(A5;A6)`', '-21', 'Urutan terbalik menghasilkan angka negatif'],
        ],
        'A6 01/08/2026, A5 31/08/2026, `B2:B3` daftar libur. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Agustus 2026 punya 31 hari dan dimulai hari Sabtu. Ada 21 hari Senin sampai Jumat, dan karena 17 Agustus jatuh pada hari Senin, daftar libur menguranginya menjadi 20. Libur 25 Desember ada di daftar tetapi tidak berpengaruh, karena di luar rentang tanggal. Kopi Pagi buka Senin sampai Sabtu, sehingga yang cocok adalah `NETWORKDAYS.INTL` dengan akhir pekan Minggu saja, yaitu 26 hari, atau 25 hari setelah dikurangi 17 Agustus.',
      ),
      p(
        'Dokumentasi Microsoft, Google, dan LibreOffice menjelaskan dua cara menulis akhir pekan. Kode angka 1 sampai 7 untuk akhir pekan dua hari, dan 11 sampai 17 untuk satu hari, dengan 11 berarti Minggu saja. Teks tujuh karakter dimulai dari Senin, 1 berarti libur dan 0 berarti hari kerja, sehingga `"0000011"` berarti Sabtu dan Minggu libur. Teks lebih mudah dibaca karena kamu melihat langsung hari mana yang libur. Untuk `"1111111"`, dokumentasi Microsoft menyebut hasilnya selalu 0, dan percobaan di LibreOffice juga menghasilkan 0, walaupun bantuan LibreOffice menyebut teks itu tidak valid dan sebaiknya tidak dipakai.',
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=WORKDAY(A3;5)`', '24/08/2026', 'Lima hari kerja setelah Senin 17 Agustus'],
          ['`=WORKDAY(A3;5;B2:B3)`', '24/08/2026', 'Sama, karena tanggal awal tidak ikut dihitung'],
          [
            '`=WORKDAY(DATE(2026;8;14);1;B2:B3)`',
            '18/08/2026',
            'Satu hari kerja setelah Jumat 14 Agustus melompati akhir pekan dan 17 Agustus',
          ],
          ['`=WORKDAY(A3;-1)`', '14/08/2026', 'Angka negatif mundur ke hari kerja sebelumnya'],
          ['`=WORKDAY.INTL(A3;5;"0000001")`', '22/08/2026', 'Sabtu dihitung sebagai hari kerja'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        '`WORKDAY` menjawab pertanyaan seperti kapan pesanan katering yang dijanjikan lima hari kerja akan siap. Perhatikan baris kedua. Libur 17 Agustus tidak mengubah hasil, karena 17 Agustus adalah tanggal awal, dan `WORKDAY` mulai menghitung dari hari setelahnya. Baris ketiga memperlihatkan daftar libur yang benar-benar berpengaruh, karena hari kerja pertama setelah Jumat 14 Agustus seharusnya Senin 17 Agustus, tetapi hari itu libur.',
      ),
      p(
        'Simpan daftar libur di sheet tersendiri, satu tanggal per baris, lalu rujuk dengan referensi absolut atau named range dari sub-bab 2.5. Libur nasional dan cuti bersama di Indonesia berubah dari tahun ke tahun, jadi daftar ini perlu diperbarui setiap awal tahun.',
      ),

      h2('Rangkuman'),
      ul(
        'Selisih hari cukup dengan pengurangan. `DAYS` menerima tanggal akhir lebih dulu, `DATEDIF` tanggal awal lebih dulu.',
        '`EDATE` menambah bulan dan berhenti di hari terakhir bulan tujuan. Hitung jadwal bulanan dari tanggal awal, bukan berantai.',
        '`EOMONTH` memberi akhir bulan, awal bulan dengan `-1` lalu tambah 1, dan banyaknya hari dengan `DAY`.',
        '`DATEDIF` menghitung tahun, bulan, dan hari penuh. Hindari satuan `MD`, dan pakai `EDATE` untuk sisa hari.',
        '`WEEKDAY` dengan tipe 2 menjadikan Senin bernomor 1. `WEEKNUM` dan `ISOWEEKNUM` bisa berbeda di awal tahun.',
        '`NETWORKDAYS` dan `WORKDAY` menghitung hari kerja. Versi INTL mengatur akhir pekan, dan daftar libur ditambahkan sebagai argumen terakhir.',
      ),

      h2('Studi kasus di project nyata'),
      p('Bu Rina menjawab ketiga pertanyaan di awal sub-bab dalam satu sheet.'),
      table(
        ['Pertanyaan', 'Rumus', 'Hasil'],
        [
          [
            'Perpanjangan sewa ke-1 dan ke-2',
            '`=EDATE($A$2;1)` dan `=EDATE($A$2;2)`',
            '28/02/2026 dan 31/03/2026',
          ],
          [
            'Masa kerja Dimas',
            '`=DATEDIF(A4;A5;"Y")&" tahun "&DATEDIF(A4;A5;"YM")&" bulan "&(A5-EDATE(A4;DATEDIF(A4;A5;"M")))&" hari"`',
            '3 tahun 5 bulan 16 hari',
          ],
          [
            'Hari kerja Agustus untuk uang makan',
            '`=NETWORKDAYS.INTL(A6;A5;"0000001";B2:B3)`',
            '25',
          ],
          [
            'Tanggal siap pesanan katering, lima hari kerja Senin sampai Sabtu',
            '`=WORKDAY.INTL(A3;5;"0000001")`',
            '22/08/2026',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Setelah rumusnya terbukti benar, daftar libur dipindahkan dari `B2:B3` ke sheet Libur tersendiri, supaya bisa dipakai bersama oleh semua rumus dan cukup diperbarui sekali setahun. Kalimat masa kerja memakai `EDATE` untuk sisa hari, bukan satuan `MD`, sehingga tidak pernah menghasilkan angka negatif. Uang makan dihitung dengan mengalikan hasil `NETWORKDAYS.INTL` dengan tarif harian di kolom lain, sehingga perubahan tarif tidak perlu menyentuh rumus tanggal.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =DATEDIF(A5;A4;"Y")                              ->  Err:502
        =DATEDIF(A5;A4;"D")                              ->  Err:502
        =DATEDIF(DATE(2026;1;31);DATE(2026;3;1);"MD")    ->  -2
        =NETWORKDAYS(A5;A6)                              ->  -21
        `,
        {
          caption:
            'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7. A5 31/08/2026 lebih besar daripada A4 dan A6',
        },
      ),
      p(
        'Dua baris pertama menukar urutan tanggal. Dokumentasi Microsoft menyebut hasilnya `#NUM!` bila tanggal awal lebih besar daripada tanggal akhir. Di LibreOffice hasilnya `Err:502`, dan bantuannya menulis tanggal akhir harus lebih besar daripada tanggal awal. Baris ketiga bukan error, tetapi hasil keliru dari satuan `MD` yang sudah dibahas. Baris keempat juga bukan error. `NETWORKDAYS` dengan urutan terbalik menghasilkan angka negatif, yang mudah lolos kalau tidak diperiksa.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Err:502` atau `#NUM!` dari `DATEDIF`',
            'Tanggal awal lebih besar daripada tanggal akhir',
            'Tukar urutannya',
          ],
          [
            'Sisa hari bernilai negatif',
            'Memakai satuan `MD`',
            'Pakai `akhir-EDATE(awal;DATEDIF(awal;akhir;"M"))`',
          ],
          ['Jumlah hari kerja negatif', 'Urutan tanggal terbalik', 'Tanggal awal lebih dulu'],
          [
            'Hari kerja terlalu banyak satu',
            'Daftar libur lupa dimasukkan',
            'Tambahkan range libur sebagai argumen terakhir',
          ],
          [
            'Jadwal bulanan bergeser ke tanggal 28',
            '`EDATE` berantai dari hasil bulan lalu',
            'Hitung dari tanggal awal dengan referensi absolut',
          ],
          [
            'Hasil tampil seperti 15/01/00',
            'Hasil pengurangan ikut berformat tanggal',
            'Ubah format sel menjadi angka',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menambah 30 hari untuk sebulan',
            'Sebulan kira-kira 30 hari',
            'Jatuh tempo bergeser karena bulan punya 28 sampai 31 hari',
          ],
          [
            'Menghitung umur dengan selisih hari dibagi 365',
            'Setahun 365 hari',
            'Tahun kabisat membuat hasilnya meleset di sekitar hari ulang tahun',
          ],
          [
            'Menulis `DAYS(awal;akhir)`',
            'Urutannya sama dengan `DATEDIF`',
            '`DAYS` menerima tanggal akhir lebih dulu, sehingga `=DAYS(A4;A5)` menghasilkan -1265',
          ],
          [
            'Memakai `NETWORKDAYS` untuk usaha yang buka hari Sabtu',
            'Namanya hari kerja',
            'Sabtu dianggap libur, pakai versi INTL',
          ],
          [
            'Memakai `WEEKDAY` tanpa argumen kedua',
            'Senin terasa sebagai hari pertama',
            'Bawaannya Minggu bernomor 1, sehingga Senin bernomor 2',
          ],
        ],
      ),
      p(
        'Baris kedua terlihat masuk akal, dan percobaan memperlihatkan kapan ia salah. Orang yang lahir 20 Mei 2000 belum berumur 26 tahun pada 15 Mei 2026. `=INT((DATE(2026;5;15)-DATE(2000;5;20))/365)` menghasilkan 26, sedangkan `=DATEDIF(DATE(2000;5;20);DATE(2026;5;15);"Y")` menghasilkan 25 yang benar. Selisihnya datang dari enam tanggal 29 Februari di antara kedua tanggal itu. Untuk umur dan masa kerja yang menentukan hak seseorang, pakai `DATEDIF`.',
      ),
      callout(
        'tip',
        'Uji di tanggal yang sulit',
        'Sebelum memakai rumus tanggal untuk ratusan baris, uji dengan tanggal yang sering membuat rumus salah, yaitu 31 Januari, 29 Februari, akhir tahun, dan tanggal libur. Kalau hasilnya benar di sana, hampir pasti benar di tanggal lain.',
      ),

      references(
        {
          label: 'EDATE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/edate-function',
          source: 'Microsoft Support',
        },
        {
          label: 'EOMONTH function',
          href: 'https://support.microsoft.com/en-us/excel/functions/eomonth-function',
          source: 'Microsoft Support',
        },
        {
          label: 'DATEDIF function',
          href: 'https://support.microsoft.com/en-us/excel/functions/datedif-function',
          source: 'Microsoft Support',
          note: 'Satuan MD tidak disarankan',
        },
        {
          label: 'DAYS function',
          href: 'https://support.microsoft.com/en-us/excel/functions/days-function',
          source: 'Microsoft Support',
        },
        {
          label: 'WEEKDAY function',
          href: 'https://support.microsoft.com/en-us/excel/functions/weekday-function',
          source: 'Microsoft Support',
        },
        {
          label: 'WEEKNUM function',
          href: 'https://support.microsoft.com/en-us/excel/functions/weeknum-function',
          source: 'Microsoft Support',
        },
        {
          label: 'NETWORKDAYS.INTL function',
          href: 'https://support.microsoft.com/en-us/excel/functions/networkdays-intl-function',
          source: 'Microsoft Support',
        },
        {
          label: 'WORKDAY function',
          href: 'https://support.microsoft.com/en-us/excel/functions/workday-function',
          source: 'Microsoft Support',
        },
        {
          label: 'DATEDIF',
          href: 'https://support.google.com/docs/answer/6055612',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'NETWORKDAYS.INTL',
          href: 'https://support.google.com/docs/answer/3295902',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'DATEDIF',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_datedif.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'NETWORKDAYS.INTL',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_networkdays.intl.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'EDATE',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_edate.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
];
