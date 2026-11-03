import { callout, code, h2, p, references, steps, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Spreadsheet Mahir — Chapter 2, six lessons.
 *
 * Managing and guarding data with the menu features of the three applications: sort and filter,
 * duplicates, data validation, conditional formatting, freeze, group and protect, and find and
 * replace for bulk clean-up. One Kopi Pagi transaction sheet, deliberately dirty (a total stored
 * as text, a leading space, a lowercase branch, an exact duplicate row), is used throughout.
 *
 * Menu features cannot be proven with formulas, so plans/kategori-spreadsheet/alat/kelola-uji.py
 * runs sort, filter, validation, and replace through the same UNO services the dialogs use, and
 * cf-uji.py proves which rows a conditional format colours by rendering the sheet to PDF and
 * reading pixels. Formula checks are in kasus/buat-m2.py. LibreOffice Calc 25.8.7 and 24.2.7
 * gave identical results. Protection is stated from the documentation only, because writes
 * through the API are not blocked by sheet protection and so prove nothing about the UI.
 */

const tabelTransaksi = table(
  ['Baris', 'A Tanggal', 'B Cabang', 'C Kode', 'D Menu', 'E Jumlah', 'F Total', 'G Kasir'],
  [
    ['2', '01/08/2026', 'Bandung', 'KP-1', 'Kopi susu', '3', '54000', 'Ayu'],
    ['3', '01/08/2026', 'Bogor', 'KP-10', 'Es kopi aren', '2', '44000', 'Budi'],
    ['4', '01/08/2026', 'Depok', 'KP-2', 'Americano', '1', '15000', 'Citra'],
    ['5', '02/08/2026', 'Bandung', 'KP-9', 'Mocha', '2', '46000', 'Ayu'],
    [
      '6',
      '02/08/2026',
      '`" Bogor"` dengan spasi di depan',
      'TH-1',
      'Teh tarik',
      '4',
      '48000',
      'Budi',
    ],
    ['7', '02/08/2026', 'bandung', 'KP-2', 'Americano', '2', '30000', 'Dimas'],
    ['8', '03/08/2026', 'Depok', 'KP-1', 'Kopi susu', '5', '90000', 'Citra'],
    [
      '9',
      '03/08/2026',
      'Bogor',
      'KP-10',
      'Es kopi aren',
      '1',
      '22000, tersimpan sebagai teks',
      'Budi',
    ],
    ['10', '03/08/2026', 'Depok', 'KP-1', 'Kopi susu', '5', '90000', 'Citra'],
    ['11', '04/08/2026', 'Bandung', 'KP-9', 'Mocha', '1', '23000', 'Eka'],
  ],
  'Sheet Transaksi. Baris 10 adalah salinan persis baris 8. Dipakai di seluruh Bab 2',
);

export const lessons: LessonDraft[] = [
  written(
    'sort-dan-filter',
    'Sort dan Filter tanpa Merusak Data',
    12,
    'Mengurutkan seluruh tabel dengan satu atau beberapa kunci, memahami urutan angka, teks, dan spasi, menyaring baris dengan filter, dan menjumlah hanya baris yang tampil dengan SUBTOTAL.',
    [
      p(
        'Bu Rina ingin melihat transaksi terbesar di atas. Ia memilih kolom Total saja, lalu mengurutkannya dari besar ke kecil. Angkanya rapi berurutan, tetapi sekarang Kopi susu yang dibeli Ayu tercatat 22000, padahal sebelumnya 54000. Kolom Total pindah tempat, sedangkan kolom lain diam di tempatnya, sehingga setiap angka menempel ke transaksi yang salah.',
      ),
      p(
        'Sort dan filter adalah dua fitur yang paling sering dipakai sekaligus paling sering merusak data. Sort menyusun ulang baris, sehingga kesalahan memilih range bisa memisahkan isi satu baris. Filter menyembunyikan baris, sehingga rumus yang tidak tahu ada baris tersembunyi bisa memberi total yang menyesatkan. Sub-bab ini membahas keduanya dengan sheet Transaksi yang sengaja dibuat kotor.',
      ),
      tabelTransaksi,

      terms(
        {
          term: 'sort (mengurutkan)',
          meaning:
            'Menyusun ulang baris berdasarkan isi satu kolom atau lebih. Ascending berarti naik, dari kecil ke besar atau dari A ke Z. Descending berarti turun. Seluruh isi baris harus ikut pindah bersama, supaya satu transaksi tetap utuh.',
        },
        {
          term: 'sort key (kunci urut)',
          meaning:
            'Kolom yang menentukan urutan. Sort bertingkat memakai lebih dari satu kunci. Kunci kedua hanya dipakai untuk baris yang kunci pertamanya sama, misalnya Total terbesar dulu di dalam setiap cabang.',
        },
        {
          term: 'header row (baris judul)',
          meaning:
            'Baris pertama berisi nama kolom. Saat mengurutkan, baris ini harus ditandai sebagai judul supaya tidak ikut diurutkan. Excel menyebut pilihannya My data has headers, Google Sheets menyebutnya Data has header row.',
        },
        {
          term: 'filter (AutoFilter)',
          meaning:
            'Menyembunyikan baris yang tidak memenuhi syarat tanpa menghapusnya. Dokumentasi Microsoft menyebut filter bersifat additive, artinya filter kedua bekerja di atas hasil filter pertama dan makin mempersempit data.',
        },
        {
          term: 'SUBTOTAL',
          meaning:
            'Fungsi rekap yang melewati baris yang tersaring, dengan sintaks `SUBTOTAL(kode_fungsi;range)`. Kode 9 berarti jumlah dan kode 3 berarti menghitung sel terisi. Kode 101 sampai 111 juga melewati baris yang disembunyikan dengan tangan. Dokumentasi Microsoft dan Google sama-sama menyebut baris yang tersaring tidak pernah ikut dihitung, berapa pun kodenya.',
        },
        {
          term: 'filter view',
          meaning:
            'Fitur Google Sheets untuk menyaring data hanya di tampilanmu sendiri. Bantuan Google menyebut filter biasa terlihat oleh semua orang yang membuka spreadsheet, sedangkan filter view di komputer hanya berlaku untuk tampilanmu.',
        },
      ),

      h2('1. Urutkan seluruh tabel, bukan satu kolom'),
      p(
        'Percobaan mengulang kejadian di awal sub-bab, yaitu mengurutkan hanya range `F1:F11` dari besar ke kecil.',
      ),
      table(
        ['Baris', 'Menu', 'Kasir', 'Total setelah sort satu kolom', 'Total sebenarnya'],
        [
          ['2', 'Kopi susu', 'Ayu', '22000', '54000'],
          ['3', 'Es kopi aren', 'Budi', '90000', '44000'],
          ['4', 'Americano', 'Citra', '90000', '15000'],
          ['5', 'Mocha', 'Ayu', '54000', '46000'],
        ],
        'Empat baris pertama hasil sort range `F1:F11` saja. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Kerusakannya tidak terlihat dari tampilan, karena kolom Total memang terlihat rapi. Yang rusak adalah hubungan antar kolom, dan itu tidak bisa diperbaiki dengan rumus, hanya dengan Undo. Dokumentasi Microsoft menyebut Excel memberi peringatan saat kamu memilih satu kolom dari tabel yang lebih lebar, dengan pilihan Expand the selection untuk ikut mengurutkan kolom lain. Bantuan LibreOffice menyebut Calc otomatis mengenali dan memilih database range. Kebiasaan paling aman tetap sama di ketiga aplikasi, yaitu pilih satu sel di dalam tabel, bukan satu kolom, lalu buka menu sort.',
      ),
      table(
        ['Aplikasi', 'Menu', 'Pilihan baris judul'],
        [
          ['Excel', '**Data**, lalu **Sort**', 'My data has headers'],
          [
            'Google Sheets',
            '**Data**, lalu **Sort range**, lalu **Advanced range sorting options**',
            'Data has header row',
          ],
          [
            'LibreOffice Calc',
            '**Data**, lalu **Sort**',
            'Tab Sort Criteria, Range contains columns labels',
          ],
        ],
        'Sumbernya dokumentasi sort Microsoft, bantuan Sort and filter Google, dan bantuan Sort Criteria LibreOffice',
      ),

      h2('2. Urutan angka, teks, dan spasi'),
      table(
        ['Yang diurutkan', 'Hasil di LibreOffice', 'Penjelasan'],
        [
          [
            'Total naik',
            '15000, 23000, 30000, sampai 90000, lalu teks 22000 paling bawah',
            'Angka diurutkan lebih dulu, teks sesudahnya',
          ],
          [
            'Kode naik',
            'KP-1, KP-1, KP-1, KP-10, KP-10, KP-2, KP-2, KP-9, KP-9, TH-1',
            'Teks dibandingkan huruf demi huruf, sehingga KP-10 sebelum KP-2',
          ],
          [
            'Cabang naik',
            '`" Bogor"` paling atas, lalu Bandung, Bogor, Depok',
            'Spasi di depan diurutkan sebelum huruf',
          ],
          [
            'Cabang naik, peka huruf besar kecil',
            'bandung sebelum Bandung',
            'Huruf kecil lebih dulu',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Setiap baris tabel di atas adalah masalah data yang muncul lewat sort. Baris pertama sesuai dengan dokumentasi Microsoft, yang menyebut angka yang tersimpan sebagai angka diurutkan sebelum angka yang tersimpan sebagai teks, dan menyarankan semuanya diseragamkan dulu. Baris ketiga juga disebut Microsoft, yang menyarankan membuang spasi di depan dengan `TRIM` sebelum mengurutkan. Teks 22000 dan `" Bogor"` adalah masalah yang sudah kamu kenal dari sub-bab 4.2 dan 4.4 Spreadsheet Dasar, dan sort hanya membuatnya terlihat.',
      ),
      p(
        'Baris kedua bukan kesalahan aplikasi. Teks dibandingkan dari kiri, dan karakter 1 di KP-10 lebih kecil daripada karakter 2 di KP-2. Bantuan LibreOffice menyebut pilihan Enable natural sort di tab Options untuk mengurutkan angka di dalam teks sesuai nilainya, dengan contoh A1, A2, sampai A21. Cara yang berlaku di semua aplikasi adalah memberi nol di depan, seperti KP-01 dan KP-02, yang dibahas di sub-bab 2.6.',
      ),
      p(
        'Untuk huruf besar kecil, bantuan LibreOffice menjelaskan bahwa sort peka huruf besar kecil mengikuti aturan bahasa dokumen, dan di sebagian besar bahasa Barat huruf kecil muncul lebih dulu. Tanpa pilihan itu, Bandung dan bandung dianggap sama dan tetap dalam urutan aslinya. Lebih baik seragamkan data dengan `PROPER` daripada mengandalkan pilihan sort.',
      ),

      h2('3. Sort bertingkat'),
      table(
        ['Baris setelah sort', 'Cabang', 'Total'],
        [
          ['2', '`" Bogor"`', '48000'],
          ['3 sampai 6', 'Bandung, Bandung, bandung, Bandung', '54000, 46000, 30000, 23000'],
          ['7 sampai 8', 'Bogor, Bogor', 'teks 22000, lalu 44000'],
          ['9 sampai 11', 'Depok, Depok, Depok', '90000, 90000, 15000'],
        ],
        'Kunci pertama Cabang naik, kunci kedua Total turun. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Sort bertingkat menjawab pertanyaan seperti transaksi terbesar di setiap cabang. Di dalam Bandung, Total turun dari 54000 sampai 23000. Perhatikan Bogor. Teks 22000 berada di atas 44000, karena dalam urutan turun, teks yang biasanya di bawah angka kini pindah ke atas. Excel menambah kunci dengan Add Level, Google Sheets dengan Add another sort column, dan LibreOffice dengan Sort Key 2 di dialog yang sama.',
      ),

      h2('4. Filter'),
      table(
        ['Filter', 'Baris yang tampil', 'Banyaknya'],
        [
          ['Cabang sama dengan Bandung', '2, 5, 7, 11, termasuk bandung huruf kecil', '4'],
          ['Cabang sama dengan Bandung, peka huruf besar kecil', '2, 5, 11', '3'],
          ['Total lebih dari 45000', '2, 5, 6, 8, 10', '5'],
          ['Bandung dan Total lebih dari 40000', '2, 5', '2'],
        ],
        'Standard filter dengan baris judul. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Filter bawaan tidak membedakan huruf besar kecil, sehingga bandung ikut tampil saat menyaring Bandung. Baris `" Bogor"` dengan spasi tidak akan pernah tampil saat menyaring Bogor, karena teksnya memang berbeda. Filter ketiga memperlihatkan bahwa teks 22000 di baris 9 tidak ikut, walau angkanya lebih kecil dari 45000 juga. Filter angka hanya membandingkan isi yang berupa angka. Dokumentasi Microsoft menyarankan tidak mencampur teks dan angka dalam satu kolom, karena hanya satu jenis perintah filter yang tersedia untuk setiap kolom.',
      ),
      table(
        ['Aplikasi', 'Menyalakan filter', 'Shortcut'],
        [
          ['Excel', '**Data**, lalu **Filter**', '`Ctrl+Shift+L`'],
          [
            'Google Sheets',
            '**Data**, lalu **Create a filter**',
            'Tidak dibahas di bantuan yang dirujuk',
          ],
          ['LibreOffice Calc', '**Data**, lalu **AutoFilter**', '`Ctrl+Shift+L`'],
        ],
        'Shortcut Excel dari daftar shortcut Microsoft. Shortcut LibreOffice dibaca dari konfigurasi 25.8.7 dan 24.2.7',
      ),
      p(
        'Google Sheets punya dua jenis filter. Bantuan Google menyebut filter biasa terlihat oleh semua orang yang membuka spreadsheet dan bisa diubah oleh siapa pun yang punya izin edit. Untuk spreadsheet yang dipakai bersama, pakai **Data**, lalu **Create filter view**, supaya saringanmu tidak mengganggu orang lain.',
      ),

      h2('5. SUM menghitung baris yang tersembunyi'),
      table(
        ['Rumus', 'Filter Bandung', 'Baris 3 dan 4 disembunyikan tangan'],
        [
          ['`=SUM(F2:F11)`', '440000', '440000'],
          ['`=SUBTOTAL(9;F2:F11)`', '153000', '440000'],
          ['`=SUBTOTAL(109;F2:F11)`', '153000', '381000'],
          ['`=SUBTOTAL(3;B2:B11)`', '4', '10'],
          ['`=COUNTA(B2:B11)`', '10', '10'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        '`SUM` tetap 440000 setelah difilter, karena ia menjumlah semua sel, terlihat atau tidak. Bantuan LibreOffice menulis hal yang sama, yaitu fungsi hitung tetap memperhitungkan sel yang tersembunyi oleh filter, dan menyarankan `SUBTOTAL`. Dengan filter Bandung, `SUBTOTAL(9;...)` menghasilkan 153000, yaitu 54000, 46000, 30000, dan 23000.',
      ),
      p(
        'Kolom ketiga memperlihatkan perbedaan kode 9 dan 109. Baris yang disembunyikan dengan tangan masih dihitung oleh kode 9, tetapi dilewati oleh kode 109. Dokumentasi Microsoft menjelaskan aturannya. Kode 1 sampai 11 ikut menghitung baris yang disembunyikan dengan tangan, kode 101 sampai 111 tidak, dan baris yang tersaring selalu dilewati. Bantuan Google menulis aturan yang sama dengan cara lain, yaitu menambahkan 10 di depan kode satu digit atau 1 di depan kode dua digit untuk melewati sel tersembunyi.',
      ),
      callout(
        'tip',
        'Taruh SUBTOTAL di atas tabel yang sering difilter',
        'Bantuan Google menyarankan `SUBTOTAL` di atas range yang difilter, sehingga rekapnya ikut berubah setiap kali syarat filter diganti. Pakai kode 109 bila kamu juga sering menyembunyikan baris dengan tangan.',
      ),

      h2('Rangkuman'),
      ul(
        'Sort selalu dari satu sel di dalam tabel, bukan dari satu kolom yang dipilih, supaya seluruh baris ikut pindah.',
        'Tandai baris judul supaya tidak ikut diurutkan.',
        'Angka diurutkan sebelum teks, spasi di depan sebelum huruf, dan KP-10 sebelum KP-2. Bersihkan data sebelum mengurutkan.',
        'Filter menyembunyikan baris tanpa menghapusnya, dan filter bawaan tidak membedakan huruf besar kecil.',
        '`SUM` menghitung baris tersembunyi. Pakai `SUBTOTAL(9;...)` untuk baris yang tampil, atau `SUBTOTAL(109;...)` bila ada baris yang disembunyikan dengan tangan.',
        'Di Google Sheets, pakai filter view untuk spreadsheet yang dipakai bersama.',
      ),

      h2('Studi kasus di project nyata'),
      p('Bu Rina menyusun ulang cara timnya membaca sheet Transaksi.'),
      steps(
        {
          title: 'Bersihkan dulu',
          body: 'Spasi di depan Bogor dibuang, bandung diseragamkan menjadi Bandung, dan teks 22000 diubah menjadi angka dengan cara di sub-bab 4.4 Spreadsheet Dasar. Tanpa langkah ini, sort dan filter memberi hasil yang membingungkan.',
        },
        {
          title: 'Pasang rekap di atas tabel',
          body: 'Tiga baris kosong disisipkan di atas judul tabel, berisi `=SUBTOTAL(109;F5:F14)` untuk total yang tampil dan `=SUBTOTAL(3;B5:B14)` untuk banyaknya transaksi yang tampil.',
        },
        {
          title: 'Filter, bukan salin',
          body: 'Untuk laporan per cabang, tim memakai filter lalu membaca rekap di atas, bukan menyalin baris ke sheet baru yang lama-lama tidak sama lagi dengan data aslinya.',
        },
      ),
      p(
        'Setelah dibersihkan, filter Bandung menampilkan empat transaksi, dan rekapnya menunjukkan total yang sama dengan `SUMIFS` Bandung dari Bab 3 Spreadsheet Dasar. Dua cara yang memberi angka sama adalah tanda bahwa filter dan datanya bisa dipercaya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        Sort range F1:F11 saja     ->  Kopi susu milik Ayu tercatat 22000
        Filter Total > 45000       ->  baris teks 22000 tidak ikut tampil
        =SUM(F2:F11) setelah filter Bandung   ->  440000
        `,
        {
          caption:
            'Tiga hasil yang salah tanpa pesan error. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
        },
      ),
      p(
        'Tidak satu pun dari ketiganya memunculkan error. Sort satu kolom memisahkan isi baris, filter angka melewati teks, dan `SUM` menjumlah baris yang tersembunyi. Ketiganya hanya ketahuan bila kamu membandingkan hasilnya dengan cara lain, misalnya total sebelum dan sesudah sort harus sama, dan jumlah baris tampil harus masuk akal.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Angka menempel ke baris yang salah',
            'Hanya satu kolom yang diurutkan',
            'Undo, lalu sort dari satu sel di dalam tabel',
          ],
          [
            'Judul kolom ikut terurut ke tengah',
            'Baris judul tidak ditandai',
            'Centang pilihan baris judul',
          ],
          [
            'Satu nilai selalu di ujung',
            'Angka tersimpan sebagai teks, atau ada spasi di depan',
            'Bersihkan data, lalu urutkan ulang',
          ],
          [
            'KP-10 sebelum KP-2',
            'Teks dibandingkan huruf demi huruf',
            'Beri nol di depan, atau natural sort di LibreOffice',
          ],
          ['Total tidak berubah setelah filter', 'Memakai `SUM`', 'Pakai `SUBTOTAL`'],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memilih satu kolom lalu sort',
            'Yang ingin diurutkan memang kolom itu',
            'Kolom lain tidak ikut, dan setiap baris rusak',
          ],
          [
            'Menyalin hasil filter ke sheet baru untuk laporan',
            'Laporan jadi bersih',
            'Salinan tidak ikut berubah saat data asli diperbaiki',
          ],
          [
            'Menghapus baris yang terlihat setelah filter tanpa memeriksa',
            'Yang terlihat memang yang ingin dihapus',
            'Bila range terpilih lebih luas, baris tersembunyi bisa ikut terhapus. Periksa dengan Undo bila ragu',
          ],
          [
            'Menjumlah hasil filter dengan `SUM`',
            '`SUM` adalah fungsi jumlah',
            'Baris tersembunyi ikut terjumlah',
          ],
          [
            'Memasang filter biasa di Google Sheets bersama',
            'Filter hanya tampilan',
            'Bantuan Google menyebut filter itu terlihat oleh semua orang',
          ],
        ],
      ),
      p(
        'Baris pertama adalah kerusakan data yang paling sulit dilacak bila tidak segera disadari, karena file bisa tersimpan dalam keadaan rusak. Sebelum sort pertama di file penting, simpan salinannya, dan setelah sort, cocokkan beberapa baris dengan nota aslinya.',
      ),
      callout(
        'warning',
        'Total sebelum dan sesudah harus sama',
        'Sebelum mengurutkan, catat `=SUM` kolom angka dan beberapa baris acak. Sesudahnya, totalnya harus sama dan baris acak tadi harus tetap utuh. Pemeriksaan sepuluh detik ini menangkap hampir semua kesalahan sort.',
      ),

      references(
        {
          label: 'Sort data in a range or table in Excel',
          href: 'https://support.microsoft.com/en-us/excel/sort-data-in-a-range-or-table-in-excel',
          source: 'Microsoft Support',
        },
        {
          label: 'Filter data in a range or table in Excel',
          href: 'https://support.microsoft.com/en-us/excel/get-started/filter-data-in-a-range-or-table-in-excel',
          source: 'Microsoft Support',
        },
        {
          label: 'SUBTOTAL function',
          href: 'https://support.microsoft.com/en-us/excel/functions/subtotal-function',
          source: 'Microsoft Support',
        },
        {
          label: 'Sort & filter your data',
          href: 'https://support.google.com/docs/answer/3540681',
          source: 'Google Docs Editors Help',
          note: 'Termasuk filter view',
        },
        {
          label: 'SUBTOTAL function',
          href: 'https://support.google.com/docs/answer/3093649',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Sort',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/12030000.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Sort Criteria',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/12030100.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Sort Options',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/12030200.html',
          source: 'LibreOffice Help',
          note: 'Case sensitive dan Enable natural sort',
        },
        {
          label: 'Applying AutoFilter',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/autofilter.html',
          source: 'LibreOffice Help',
          note: 'Fungsi hitung tetap memperhitungkan baris yang tersaring',
        },
      ),
    ],
  ),
  written(
    'duplikat',
    'Menemukan dan Membuang Duplikat',
    11,
    'Menentukan apa arti duplikat untuk sebuah tabel, menandainya dengan COUNTIF dan COUNTIFS sebelum menghapus, lalu membuangnya dengan menu Remove Duplicates, Data cleanup, Duplicates, atau Standard Filter.',
    [
      p(
        'Baris 8 dan baris 10 di sheet Transaksi isinya sama persis, tanggal, cabang, kode, jumlah, total, sampai kasirnya. Citra tidak menjual sepuluh Kopi susu hari itu, ia hanya memasukkan nota yang sama dua kali. Akibatnya omzet Depok tercatat 90000 terlalu besar.',
      ),
      p(
        'Membuang duplikat terdengar sederhana, tetapi pertanyaan pertamanya justru sulit, yaitu duplikat menurut kolom apa. Kode KP-1 muncul tiga kali, dan itu wajar, karena Kopi susu memang dijual berkali-kali. Yang salah adalah baris yang sama persis di semua kolom. Sub-bab ini membahas cara menandai dulu, memeriksa, baru menghapus.',
      ),
      tabelTransaksi,

      terms(
        {
          term: 'duplicate (duplikat)',
          meaning:
            'Baris yang sama dengan baris lain menurut kolom-kolom yang kamu pilih sebagai pembanding, dari bahasa Inggris duplicate yang dibaca "dyu-pli-ket". Pilihan kolom itu menentukan segalanya. Menurut kolom Kode saja, sheet Transaksi penuh duplikat. Menurut semua kolom, hanya baris 8 dan 10. Kolom pembanding yang paling baik adalah kolom yang memang harus unik, seperti nomor nota.',
        },
        {
          term: 'first occurrence (kemunculan pertama)',
          meaning:
            'Baris pertama dari sekelompok duplikat. Dokumentasi Microsoft menyebut Remove Duplicates menyimpan kemunculan pertama dan menghapus yang lain. Di sheet Transaksi, baris 8 adalah kemunculan pertama dan baris 10 kemunculan kedua, sehingga baris 10 yang dibuang. Urutan baris menentukan mana yang bertahan, jadi urutkan dulu bila kamu ingin menyimpan yang paling baru.',
        },
        {
          term: 'COUNTIFS sebagai penanda',
          meaning:
            'Rumus yang menghitung berapa kali kombinasi kolom sebuah baris muncul di seluruh tabel. Hasil lebih dari 1 berarti baris itu punya kembaran. Bila range-nya dimulai dari baris 2 sampai baris itu sendiri, hasilnya hanya menandai kemunculan kedua dan seterusnya.',
        },
        {
          term: 'Remove Duplicates dan Data cleanup',
          meaning:
            'Menu penghapus duplikat. Di Excel letaknya **Data**, lalu **Remove Duplicates**. Di Google Sheets letaknya **Data**, lalu **Data cleanup**, lalu **Remove duplicates**.',
        },
        {
          term: 'Duplicates dan No duplications',
          meaning:
            'Dua cara di LibreOffice. **Data**, lalu **Duplicates** membuka dialog Handle Duplicate Records, yang ada di menu 25.8.7 tetapi tidak di menu 24.2.7 yang dipakai materi ini. Cara yang ada di kedua versi adalah Standard Filter dengan pilihan No duplications.',
        },
      ),

      h2('1. Tandai dulu dengan rumus'),
      table(
        ['Baris', 'Kode', '`COUNTIF` Kode', '`COUNTIFS` semua kolom', 'Kemunculan kedua'],
        [
          ['2', 'KP-1', '3', '1', 'SALAH'],
          ['5', 'KP-9', '2', '1', 'SALAH'],
          ['6', 'TH-1', '1', '1', 'SALAH'],
          ['8', 'KP-1', '3', '2', 'SALAH'],
          ['10', 'KP-1', '3', '2', 'BENAR'],
        ],
        'Sebagian baris. Rumusnya ada di blok di bawah. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      code(
        'text',
        `
        H2   =COUNTIF($C$2:$C$11;C2)
        I2   =COUNTIFS($A$2:$A$11;A2;$B$2:$B$11;B2;$C$2:$C$11;C2;$E$2:$E$11;E2;$F$2:$F$11;F2)
        J2   =COUNTIFS($A$2:A2;A2;$B$2:B2;B2;$C$2:C2;C2;$E$2:E2;E2;$F$2:F2;F2)>1
        `,
        { caption: 'Diketik di baris 2, lalu disalin ke bawah sampai baris 11' },
      ),
      p(
        'Kolom H memperlihatkan bahwa kode yang berulang bukan masalah. Kolom I adalah penanda yang sebenarnya, karena membandingkan tanggal, cabang, kode, jumlah, dan total sekaligus, dan hanya baris 8 dan 10 yang bernilai 2. Kolom J lebih berguna lagi. Range-nya dimulai dari `$A$2` yang dikunci sampai `A2` yang ikut bergeser, seperti referensi campuran di sub-bab 2.3 Spreadsheet Dasar, sehingga setiap baris hanya dibandingkan dengan baris di atasnya. Hasilnya, baris 8 sebagai kemunculan pertama bernilai SALAH, dan hanya baris 10 yang bernilai BENAR.',
      ),
      p(
        'Dua penghitung di bawah tabel merangkum semuanya. `=SUMPRODUCT((I2:I11>1)*1)` menghasilkan 2, yaitu banyaknya baris yang punya kembaran. `=COUNTIF(J2:J11;TRUE())` menghasilkan 1, yaitu banyaknya baris yang akan dihapus. Angka kedua inilah yang harus sama dengan laporan menu penghapus duplikat.',
      ),

      h2('2. Menghapus dengan menu'),
      table(
        ['Aplikasi', 'Menu', 'Yang perlu diketahui'],
        [
          [
            'Excel',
            '**Data**, lalu **Remove Duplicates**',
            'Pilih kolom pembanding. Kemunculan pertama disimpan. Duplikat ditentukan dari nilai yang tampil di sel, bukan selalu nilai yang tersimpan',
          ],
          [
            'Google Sheets',
            '**Data**, lalu **Data cleanup**, lalu **Remove duplicates**',
            'Pilih kolom dan baris judul. Nilai yang sama dengan huruf besar kecil berbeda dianggap duplikat',
          ],
          [
            'LibreOffice Calc 25.8',
            '**Data**, lalu **Duplicates**',
            'Pilih bandingkan baris atau kolom, kolom pembanding, lalu pilih atau hapus',
          ],
          [
            'LibreOffice Calc 24.2 dan 25.8',
            '**Data**, lalu **More Filters**, lalu **Standard Filter**, Options, No duplications',
            'Menyembunyikan atau menyalin, tidak menghapus. Peka huruf besar kecil',
          ],
        ],
        'Sumbernya dokumentasi Microsoft, bantuan Google, dan bantuan LibreOffice. Ketersediaan menu Duplicates dibaca dari konfigurasi menu 25.8.7 dan 24.2.7',
      ),
      p(
        'Dokumentasi Microsoft memberi dua saran yang berlaku di semua aplikasi. Saring atau tandai duplikat lebih dulu untuk memastikan hasilnya sesuai harapan, dan salin data asli ke sheet atau file lain sebelum menghapus, karena data dihapus permanen. Bantuan LibreOffice untuk dialog Duplicates menambahkan bahwa menghapus duplikat menghapus seluruh baris di range itu dan menggeser sel di bawahnya ke atas.',
      ),

      h2('3. Standard Filter tanpa duplikat'),
      table(
        ['Pembanding', 'Baris yang disembunyikan', 'Total yang tampil'],
        [
          ['Semua kolom', 'Baris 10 saja', '`SUBTOTAL(9;F2:F11)` 350000'],
          [
            'Kolom Cabang saja',
            'Baris 5, 8, 9, 10, 11',
            'Tersisa Bandung, Bogor, Depok, `" Bogor"`, dan bandung',
          ],
        ],
        'Standard filter dengan No duplications. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dengan semua kolom sebagai pembanding, hanya baris 10 yang disembunyikan, dan total yang tampil turun dari 440000 menjadi 350000, persis 90000 yang tercatat dua kali. Baris kedua lebih mengejutkan. Daftar cabang unik ternyata berisi lima nilai, bukan tiga, karena `" Bogor"` dengan spasi dan bandung huruf kecil dianggap berbeda. Bantuan LibreOffice menyebut pilihan No duplications peka huruf besar kecil, sehingga A dan a dianggap dua nilai unik. Bantuan Google justru menyebut Remove duplicates menganggap huruf besar kecil yang berbeda sebagai duplikat. Hasil yang sama dari data yang sama bisa berbeda antaraplikasi, jadi bersihkan dulu datanya.',
      ),

      h2('4. Duplikat yang tidak terlihat'),
      p(
        'Banyak duplikat sungguhan lolos karena tampak berbeda bagi komputer. Bogor dengan spasi di depan, bandung huruf kecil, dan teks 22000 yang seharusnya angka adalah tiga contoh di sheet ini. Urutan kerja yang aman adalah bersihkan dengan `TRIM`, `PROPER`, dan konversi angka dari sub-bab 4.2 dan 4.4 Spreadsheet Dasar, baru cari duplikat. Kalau urutannya dibalik, duplikat yang hanya berbeda spasi tidak pernah ditemukan.',
      ),
      callout(
        'warning',
        'Kunci duplikat ditentukan oleh arti data',
        'Dua transaksi Kopi susu yang sama persis di hari yang sama bisa jadi duplikat salah input, tetapi bisa juga dua pelanggan yang memesan hal sama. Kalau ada kolom seperti nomor nota, jadikan itu pembanding utama. Bila tidak ada, tanyakan ke orang yang mencatat sebelum menghapus.',
      ),

      h2('5. Langkah demi langkah membuang duplikat dengan aman'),
      p(
        'Bagian sebelumnya menjelaskan alatnya satu per satu. Berikut urutan kerja lengkapnya untuk sheet Transaksi, dari data mentah sampai total yang benar. Urutan ini sengaja dibuat panjang, karena penghapusan duplikat adalah salah satu dari sedikit pekerjaan spreadsheet yang hasilnya sulit dibatalkan setelah file disimpan.',
      ),
      steps(
        {
          title: 'Salin data asli',
          body: 'Salin sheet Transaksi ke sheet baru atau file lain. Dokumentasi Microsoft menyarankan ini karena data yang dihapus hilang permanen.',
        },
        {
          title: 'Bersihkan dulu',
          body: 'Rapikan spasi, huruf, dan teks angka seperti di bagian 4. Duplikat yang hanya berbeda spasi baru bisa ditemukan setelah langkah ini.',
        },
        {
          title: 'Pasang penanda',
          body: 'Isi kolom I dan J dengan rumus di bagian 1. Ringkasannya harus 2 untuk baris yang punya kembaran dan 1 untuk baris yang akan dihapus.',
        },
        {
          title: 'Periksa baris yang ditandai',
          body: 'Saring kolom J dengan nilai BENAR. Hanya baris 10 yang tampil. Bandingkan isinya dengan baris 8 untuk memastikan keduanya memang nota yang sama.',
        },
        {
          title: 'Hapus atau sembunyikan',
          body: 'Di Excel pakai Remove Duplicates, di Google Sheets pakai Data cleanup. Di LibreOffice 24.2, pakai Standard Filter dengan No duplications, lalu salin hasilnya ke sheet baru karena filter hanya menyembunyikan.',
        },
        {
          title: 'Cocokkan totalnya',
          body: 'Total yang tersisa harus 350000, yaitu 440000 dikurangi 90000 dari nota ganda. Dalam percobaan Standard Filter, `SUBTOTAL(9;F2:F11)` memang menghasilkan 350000.',
        },
      ),
      p(
        'Langkah keempat dan keenam adalah dua pemeriksaan yang saling melengkapi. Langkah keempat memastikan baris yang benar yang akan dibuang, dan langkah keenam memastikan hasilnya sesuai hitungan. Kalau salah satunya meleset, berhenti dan kembali ke salinan data asli dari langkah pertama.',
      ),

      h2('Coba sendiri'),
      table(
        ['Soal', 'Jawaban dari percobaan'],
        [
          [
            'Dengan Kode sebagai satu-satunya pembanding, baris mana yang kodenya hanya muncul sekali',
            'Hanya baris 6, kode TH-1. Kolom H bernilai 1 hanya di baris itu',
          ],
          [
            'Dengan semua kolom sebagai pembanding, berapa baris yang punya kembaran',
            '2, yaitu baris 8 dan 10',
          ],
          ['Berapa baris yang akan dihapus', '1, yaitu baris 10 sebagai kemunculan kedua'],
          [
            'Standard Filter No duplications hanya pada kolom Cabang menyisakan nilai apa saja',
            'Bandung, Bogor, Depok, Bogor dengan spasi di depan, dan bandung huruf kecil',
          ],
        ],
        'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Soal pertama adalah pengingat terpenting sub-bab ini. Kalau pembandingnya hanya Kode, sembilan dari sepuluh baris tampak seperti duplikat, padahal hanya satu yang benar-benar salah input. Pilihan kolom pembanding menentukan apakah kamu membuang satu nota ganda atau setengah isi tabel.',
      ),

      h2('Rangkuman'),
      ul(
        'Tentukan dulu kolom pembanding. Kode yang berulang di tabel transaksi biasanya wajar.',
        '`COUNTIFS` semua kolom menandai baris yang punya kembaran. Range yang mulai dari baris 2 sampai baris itu sendiri menandai kemunculan kedua dan seterusnya.',
        'Tandai, periksa, salin data asli, baru hapus.',
        'Excel memakai Remove Duplicates, Google Sheets memakai Data cleanup, LibreOffice 25.8 memakai Duplicates, dan Standard Filter No duplications ada di kedua versi LibreOffice.',
        'LibreOffice menganggap huruf besar kecil berbeda saat mencari duplikat lewat filter, sedangkan Google menganggapnya sama.',
        'Bersihkan spasi, huruf, dan tipe data sebelum mencari duplikat.',
      ),

      h2('Studi kasus di project nyata'),
      steps(
        {
          title: 'Bersihkan',
          body: 'Bu Rina membersihkan kolom Cabang dan mengubah teks 22000 menjadi angka.',
        },
        {
          title: 'Tandai',
          body: 'Kolom J berisi rumus kemunculan kedua. `=COUNTIF(J2:J11;TRUE())` menunjukkan 1.',
        },
        {
          title: 'Periksa',
          body: 'Ia memfilter kolom J dengan BENAR, menemukan baris 10, lalu mencocokkannya dengan nota. Nota nomor itu memang dimasukkan dua kali.',
        },
        {
          title: 'Hapus dan bandingkan',
          body: 'Setelah menyimpan salinan, baris 10 dihapus. Total sheet turun 90000, sama dengan nilai baris yang dihapus.',
        },
      ),
      p(
        'Untuk mencegahnya terulang, ia menambahkan kolom Nomor Nota di sheet Transaksi dan aturan validasi yang menolak nomor nota yang sudah ada, yang dibahas di sub-bab 2.3.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        Standard filter tanpa duplikat, kolom Cabang  ->  5 cabang unik, bukan 3
        Remove duplicates tanpa memilih kolom yang benar  ->  baris yang sah ikut terhapus
        `,
        {
          caption:
            'Baris pertama dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. Baris kedua adalah risiko yang disebut dokumentasi Microsoft',
        },
      ),
      p(
        'Hasil yang terlalu banyak berarti data belum seragam. Hasil yang terlalu sedikit lebih berbahaya, karena berarti kolom pembandingnya terlalu sedikit dan baris sah dianggap duplikat. Selalu bandingkan banyaknya baris yang akan dihapus dengan penghitung `COUNTIF` kolom J sebelum menekan tombol hapus.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Nilai unik lebih banyak dari dugaan',
            'Spasi atau huruf besar kecil berbeda',
            'Bersihkan dengan `TRIM` dan `PROPER` dulu',
          ],
          [
            'Banyak baris sah terhapus',
            'Kolom pembanding terlalu sedikit',
            'Undo, lalu pilih semua kolom yang menentukan keunikan',
          ],
          [
            'Duplikat tidak ditemukan',
            'Angka tersimpan sebagai teks di salah satu baris',
            'Seragamkan tipe data',
          ],
          [
            'Menu Duplicates tidak ada',
            'LibreOffice 24.2',
            'Pakai Standard Filter dengan No duplications',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghapus duplikat berdasarkan kode saja',
            'Kode adalah kunci produk',
            'Semua transaksi kedua dan seterusnya untuk produk itu ikut terhapus',
          ],
          [
            'Menghapus tanpa salinan data asli',
            'Ada Undo',
            'Setelah file disimpan dan ditutup, Undo tidak bisa dipakai',
          ],
          [
            'Mencari duplikat sebelum membersihkan data',
            'Ingin cepat',
            'Duplikat yang berbeda spasi atau huruf lolos',
          ],
          [
            'Menganggap hasil sama di semua aplikasi',
            'Fiturnya bernama sama',
            'Google menganggap huruf besar kecil sama, filter LibreOffice tidak',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling merugikan. Sebelum memilih kolom di dialog penghapus duplikat, tanyakan apa yang membuat satu baris unik. Untuk transaksi, jawabannya hampir selalu nomor nota, atau gabungan beberapa kolom.',
      ),
      callout(
        'tip',
        'Hitung dulu, hapus kemudian',
        'Angka dari `COUNTIF` kolom penanda adalah janji. Laporan menu penghapus duplikat harus menghapus tepat sebanyak itu. Kalau berbeda, berhenti dan periksa lagi.',
      ),

      references(
        {
          label: 'Filter for unique values or remove duplicate values',
          href: 'https://support.microsoft.com/en-us/excel/get-started/filter-for-unique-values-or-remove-duplicate-values',
          source: 'Microsoft Support',
          note: 'Kemunculan pertama disimpan dan saran menyalin data asli',
        },
        {
          label: 'Find and remove duplicates',
          href: 'https://support.microsoft.com/en-us/excel/find-and-remove-duplicates',
          source: 'Microsoft Support',
        },
        {
          label: 'Split text, remove duplicates, or trim whitespace',
          href: 'https://support.google.com/docs/answer/6325535',
          source: 'Google Docs Editors Help',
          note: 'Bagian Remove rows with repeat data',
        },
        {
          label: 'Handle Duplicate Records',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/HandleDuplicateRecords.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Removing Duplicate Values',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/remove_duplicates.html',
          source: 'LibreOffice Help',
          note: 'No duplications peka huruf besar kecil',
        },
      ),
    ],
  ),
  written(
    'data-validation',
    'Data Validation untuk Mencegah Salah Ketik',
    11,
    'Membatasi isi sel dengan dropdown, batas angka, dan rumus kustom, memilih jenis peringatan, dan memahami bahwa validasi tidak memeriksa data yang ditempel atau sudah ada.',
    [
      p(
        'Sub-bab 2.1 dan 2.2 membersihkan data setelah telanjur kotor. Sub-bab ini mencegahnya sejak diketik. Kalau kolom Cabang hanya bisa diisi Bandung, Bogor, atau Depok dari daftar, tidak akan ada lagi `" Bogor"` dengan spasi. Kalau kolom Jumlah menolak angka di luar 1 sampai 50, salah ketik 500 langsung tertangkap.',
      ),
      p(
        'Data validation adalah aturan yang ditempel pada sel, yang memeriksa setiap isi baru yang diketik. Analoginya adalah penjaga pintu yang memeriksa tamu satu per satu. Analogi ini punya batas penting yang sering dilupakan, yaitu penjaga hanya memeriksa orang yang lewat pintu depan. Data yang ditempel, diisi dengan fill, atau sudah ada sebelum aturan dipasang tidak diperiksa sama sekali.',
      ),
      tabelTransaksi,

      terms(
        {
          term: 'data validation (validasi data)',
          meaning:
            'Aturan yang membatasi isi sel. Di Excel letaknya **Data**, lalu **Data Validation**. Di Google Sheets, **Data**, lalu **Data validation**, lalu **Add rule**. Di LibreOffice, **Data**, lalu **Validity**.',
        },
        {
          term: 'dropdown list',
          meaning:
            'Daftar pilihan yang muncul di sel, sehingga isinya dipilih, bukan diketik. Sumbernya bisa ditulis langsung atau diambil dari range. Bantuan LibreOffice menyebut daftar itu juga bisa dibuka dengan `Alt+Down`.',
        },
        {
          term: 'criteria (kriteria)',
          meaning:
            'Jenis aturan. Yang umum adalah bilangan bulat, desimal, tanggal, jam, panjang teks, daftar, dan rumus kustom. Bantuan LibreOffice menyebut aturan Whole Numbers menolak nilai seperti 12,5.',
        },
        {
          term: 'custom formula (rumus kustom)',
          meaning:
            'Aturan berupa rumus yang harus menghasilkan BENAR untuk isi yang boleh. Bantuan LibreOffice menyebut isi diterima bila rumus menghasilkan TRUE saat dihitung dengan nilai yang diketik.',
        },
        {
          term: 'error alert (peringatan)',
          meaning:
            'Pesan saat isi tidak valid. Dokumentasi Microsoft dan bantuan LibreOffice menyebut tiga jenis, yaitu Stop yang menolak isi, Warning yang bertanya apakah tetap ingin menyimpan, dan Information yang hanya memberi tahu. LibreOffice menambah pilihan Macro.',
        },
        {
          term: 'input message (pesan bantuan)',
          meaning:
            'Pesan yang muncul saat sel dipilih, sebelum diketik, untuk memberi tahu isi apa yang diharapkan. LibreOffice menyebutnya Input Help, dengan judul dan teks yang diisi di tab bernama sama. Pesan ini mencegah salah ketik lebih awal daripada peringatan, karena pengguna tahu aturannya sebelum mengetik.',
        },
      ),

      h2('1. Dropdown cabang'),
      table(
        ['Aplikasi', 'Langkah'],
        [
          [
            'Excel',
            '**Data**, lalu **Data Validation**, Allow pilih List, Source isi range daftar cabang, pastikan In-cell dropdown tercentang',
          ],
          [
            'Google Sheets',
            '**Data**, lalu **Data validation**, lalu **Add rule**, Criteria pilih Dropdown from a range',
          ],
          [
            'LibreOffice Calc',
            '**Data**, lalu **Validity**, Allow pilih Cell range atau List, centang Show selection list',
          ],
        ],
        'Sumbernya dokumentasi Microsoft, bantuan Google, dan bantuan LibreOffice',
      ),
      p(
        'Simpan daftar cabang di sheet tersendiri, misalnya sheet Daftar berisi Bandung, Bogor, dan Depok di `A2:A4`, lalu jadikan range itu sumber dropdown. Menambah cabang baru cukup dengan menambah satu baris di sheet Daftar dan melebarkan range sumbernya. Bantuan Google menyebut isi yang tidak cocok dengan daftar ditolak secara bawaan, dan pilihan Advanced options bisa mengubahnya menjadi peringatan saja.',
      ),

      h2('2. Apa yang ditangkap aturan daftar'),
      p(
        'Percobaan memasang aturan daftar Bandung, Bogor, dan Depok pada `B2:B11` yang sudah berisi data, lalu menjalankan Mark Invalid Data dari menu **Tools**, lalu **Detective**.',
      ),
      table(
        ['Isi sel', 'Ditandai tidak valid?'],
        [
          ['Bandung, Bogor, Depok', 'Tidak'],
          ['`" Bogor"` dengan spasi di depan', 'Ya'],
          ['bandung huruf kecil', 'Tidak'],
        ],
        'Satu lingkaran penanda muncul, di baris 6. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Spasi di depan tertangkap, tetapi huruf kecil lolos. Bantuan LibreOffice menyebut pilihan Case Sensitive di dialog Validity, yang memperhatikan huruf besar kecil untuk daftar, range, dan rumus kustom. Tanpa pilihan itu, bandung dianggap sama dengan Bandung. Kalau huruf yang seragam penting, centang Case Sensitive, atau pakai rumus kustom dengan `EXACT`, seperti di bagian 4.',
      ),

      h2('3. Batas angka dan tanggal'),
      p(
        'Untuk kolom Jumlah, aturan bilangan bulat antara 1 dan 50 menolak 0, 2,5, dan 80. Percobaan memasang aturan itu pada `E2:E11`. Mark Invalid Data awalnya tidak menemukan apa pun. Lalu nilai 0, 2,5, dan 80 dimasukkan langsung lewat API, tanpa diketik di sel, sehingga mirip dengan menempel data. Mark Invalid Data kemudian memberi tiga lingkaran.',
      ),
      p(
        'Percobaan itu sekaligus memperlihatkan batas validasi. Dokumentasi Microsoft menyebut validasi dirancang menampilkan pesan dan mencegah isi tidak valid hanya saat pengguna mengetik langsung, dan pesan tidak muncul saat data disalin atau diisi dengan fill. Bantuan LibreOffice menulis hal yang sama untuk drag and drop serta copy dan paste. Itulah alasan menu penanda ada, yaitu **Data**, lalu **Data Validation**, lalu **Circle Invalid Data** di Excel, dan **Tools**, lalu **Detective**, lalu **Mark Invalid Data** di LibreOffice.',
      ),

      h2('4. Rumus kustom'),
      table(
        ['Tujuan', 'Rumus aturan untuk baris 2', 'Hasil di data contoh'],
        [
          [
            'Jumlah bilangan bulat 1 sampai 50',
            '`=AND(ISNUMBER(E2);E2=INT(E2);E2>=1;E2<=50)`',
            'BENAR di semua baris',
          ],
          [
            'Cabang ada di daftar',
            '`=ISNUMBER(MATCH(B2;Daftar!$A$2:$A$4;0))`',
            'SALAH di baris 6, BENAR untuk bandung',
          ],
          [
            'Cabang rapi, tanpa spasi dan huruf awal besar',
            '`=EXACT(B2;PROPER(TRIM(B2)))`',
            'SALAH di baris 6 dan 7',
          ],
          ['Total berupa angka', '`=ISNUMBER(F2)`', 'SALAH di baris 9'],
          [
            'Kode belum dipakai',
            '`=COUNTIF($C$2:$C$11;C2)=1`',
            'Cocok untuk kolom nomor nota, bukan kode menu',
          ],
        ],
        'Rumus diuji sebagai rumus sel biasa di baris 2 sampai 11. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Rumus kustom membuka semua kemampuan Bab 3 dan 4 Spreadsheet Dasar. Tulis rumusnya untuk sel pertama range, dengan referensi relatif ke sel itu sendiri dan referensi absolut ke range lain, persis seperti rumus yang akan disalin ke bawah. Cara paling aman menguji aturan adalah menulisnya dulu sebagai rumus biasa di kolom kosong, seperti tabel di atas, lalu memindahkannya ke dialog validasi setelah hasilnya benar.',
      ),
      p(
        'Baris kedua dan ketiga memperlihatkan bedanya. `MATCH` tidak membedakan huruf besar kecil, sehingga bandung lolos. `EXACT` membedakannya, sehingga bandung tertolak dan hanya Bandung yang rapi yang diterima. Dokumentasi Microsoft memberi contoh rumus kustom untuk nilai unik, sejalan dengan baris terakhir. Untuk kolom nomor nota, aturan itu mencegah nota yang sama dimasukkan dua kali, masalah di sub-bab 2.2.',
      ),

      h2('5. Jenis peringatan'),
      table(
        ['Jenis', 'Yang terjadi pada isi tidak valid', 'Cocok untuk'],
        [
          [
            'Stop',
            'Ditolak, isi sebelumnya dipertahankan',
            'Data yang harus benar, seperti cabang dan nomor nota',
          ],
          [
            'Warning',
            'Pengguna ditanya apakah tetap ingin menyimpan',
            'Angka yang jarang tetapi mungkin, seperti jumlah di atas 50',
          ],
          [
            'Information',
            'Pengguna diberi tahu, lalu boleh menyimpan',
            'Pengingat yang tidak boleh menghalangi pekerjaan',
          ],
        ],
        'Sumbernya dokumentasi Microsoft More on data validation dan bantuan LibreOffice Validity of Cell Contents',
      ),
      p(
        'Tulis pesan peringatan yang menjelaskan apa yang benar, bukan sekadar menyebut salah. Pesan seperti Jumlah harus bilangan bulat 1 sampai 50 membuat kasir langsung tahu cara memperbaikinya. Pasangkan dengan input message yang muncul sebelum mengetik, supaya kesalahan tidak terjadi sejak awal.',
      ),

      h2('6. Langkah demi langkah di LibreOffice'),
      p(
        'Bantuan LibreOffice untuk Validity of Cell Contents menjelaskan dialognya per tab. Berikut urutannya untuk aturan Jumlah bilangan bulat 1 sampai 50 di kolom E.',
      ),
      steps(
        {
          title: 'Pilih range dan buka dialog',
          body: 'Pilih `E2:E11`, lalu **Data**, **Validity**.',
        },
        {
          title: 'Tab Criteria',
          body: 'Di Allow pilih Whole numbers, di Data pilih between, lalu isi Minimum 1 dan Maximum 50.',
        },
        {
          title: 'Tab Input Help',
          body: 'Isi judul dan teks bantuan, misalnya Jumlah gelas, isi angka 1 sampai 50. Bantuan LibreOffice menyebut teks ini tampil saat sel dipilih.',
        },
        {
          title: 'Tab Error Alert',
          body: 'Pilih tindakan saat isi tidak valid. Stop menolak isi dan mempertahankan isi sebelumnya. Centang Show error message when invalid values are entered supaya pesannya tampil.',
        },
        {
          title: 'Pilih sel lain dulu',
          body: 'Bantuan LibreOffice mencatat bahwa setelah tindakan di Error Alert diubah dan dialog ditutup dengan OK, kamu harus memilih sel lain dulu sebelum perubahannya berlaku.',
        },
      ),
      p(
        'Catatan di langkah kelima menjelaskan kejadian yang sering membingungkan saat menguji aturan baru. Kamu baru saja memasang Stop, mengetik 80 di sel yang sama, dan isinya diterima. Bukan aturannya yang salah. Pindahkan dulu pilihan ke sel lain, kembali, lalu ketik lagi.',
      ),

      h2('Coba sendiri'),
      table(
        ['Aturan yang diuji sebagai rumus biasa', 'Baris yang bernilai SALAH'],
        [
          [
            '`=ISNUMBER(MATCH(B2;Daftar!$A$2:$A$4;0))`',
            'Baris 6, Bogor dengan spasi. Bandung huruf kecil lolos',
          ],
          ['`=EXACT(B2;PROPER(TRIM(B2)))`', 'Baris 6 dan 7'],
          ['`=ISNUMBER(F2)`', 'Baris 9, total yang tersimpan sebagai teks'],
          [
            '`=AND(ISNUMBER(E2);E2=INT(E2);E2>=1;E2<=50)`',
            'Tidak ada, semua jumlah di data contoh sah',
          ],
        ],
        'Rumus ditulis di baris 2 lalu disalin sampai baris 11. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Tabel ini meniru cara aman menguji aturan yang disarankan di bagian 4. Setiap rumus menunjukkan baris mana yang akan ditolak bila aturannya dipasang. Bandingkan baris pertama dan kedua. Keduanya memeriksa cabang, tetapi hanya rumus `EXACT` yang menangkap bandung huruf kecil, persis seperti yang terlihat di percobaan Mark Invalid Data di bagian 2.',
      ),

      h2('Rangkuman'),
      ul(
        'Validasi memeriksa isi yang diketik dan menolak atau memperingatkan isi yang tidak sesuai aturan.',
        'Dropdown dari range daftar mencegah salah ketik nama cabang, produk, atau status.',
        'Validasi daftar di LibreOffice tidak membedakan huruf besar kecil kecuali Case Sensitive dicentang.',
        'Rumus kustom menerima rumus apa pun yang menghasilkan BENAR. Uji dulu sebagai rumus sel biasa.',
        'Data yang ditempel, diisi dengan fill, atau sudah ada sebelumnya tidak diperiksa. Pakai Circle Invalid Data atau Mark Invalid Data.',
        'Pilih Stop untuk data yang wajib benar, Warning atau Information untuk yang sekadar mengingatkan.',
      ),

      h2('Studi kasus di project nyata'),
      table(
        ['Kolom', 'Aturan', 'Peringatan'],
        [
          [
            'Cabang',
            'Dropdown dari `Daftar!$A$2:$A$4`, Case Sensitive dicentang di LibreOffice',
            'Stop',
          ],
          [
            'Jumlah',
            'Bilangan bulat 1 sampai 50',
            'Warning, karena pesanan katering bisa lebih dari 50',
          ],
          ['Total', 'Rumus kustom `=ISNUMBER(F2)`', 'Stop'],
          [
            'Nomor Nota',
            'Rumus kustom `=COUNTIF($H$2:$H$500;H2)=1`',
            'Stop dengan pesan Nomor nota ini sudah dipakai',
          ],
        ],
        'Aturan sheet Transaksi baru milik Bu Rina',
      ),
      p(
        'Seminggu kemudian, seorang kasir menempelkan dua puluh baris dari catatan di ponselnya. Validasi tidak memeriksa data yang ditempel, jadi Bu Rina menjalankan penanda data tidak valid setiap akhir hari. Malam itu dua sel ditandai, yaitu jumlah 0 dan cabang yang ditulis Bogr. Keduanya diperbaiki sebelum masuk laporan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        Aturan daftar Bandung, Bogor, Depok pada data lama       ->  1 lingkaran, baris " Bogor"
        Nilai 0, 2,5, dan 80 dimasukkan tanpa diketik            ->  tidak ditolak, lalu 3 lingkaran
        `,
        { caption: 'Hasil Mark Invalid Data di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        'Validasi tidak pernah mengubah data lama dan tidak menolak data yang ditempel. Kalau setelah memasang aturan kamu masih menemukan isi yang salah, itu bukan tanda aturannya rusak, melainkan isi itu masuk lewat jalan yang tidak diperiksa. Jalankan penanda, perbaiki yang ditandai, dan biasakan menempel dengan Paste Special Values ke kolom yang memang sudah divalidasi, lalu periksa ulang.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Isi salah tetap ada setelah aturan dipasang',
            'Data sudah ada sebelum aturan dibuat',
            'Circle Invalid Data atau Mark Invalid Data',
          ],
          [
            'Isi salah masuk tanpa peringatan',
            'Data ditempel atau diisi dengan fill',
            'Jalankan penanda setelah menempel',
          ],
          [
            'Huruf kecil diterima oleh dropdown',
            'Case Sensitive tidak dicentang',
            'Centang, atau pakai rumus dengan `EXACT`',
          ],
          [
            'Rumus kustom menolak semua isi',
            'Referensi rumus tidak relatif ke sel pertama',
            'Uji rumus sebagai rumus sel biasa dulu',
          ],
          [
            'Menu validasi tidak bisa dipilih di Excel',
            'Sheet terproteksi atau workbook dibagikan',
            'Dokumentasi Microsoft menyebut validasi tidak bisa diubah dalam keadaan itu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap kolom bersih karena sudah divalidasi',
            'Aturannya sudah dipasang',
            'Data lama dan data tempelan tidak diperiksa',
          ],
          [
            'Menulis daftar pilihan langsung di aturan',
            'Cepat',
            'Mengubah daftar berarti membuka aturan di setiap kolom',
          ],
          [
            'Memakai Stop untuk semua aturan',
            'Data jadi pasti benar',
            'Kasus sah yang jarang ikut tertolak dan orang mencari jalan pintas',
          ],
          ['Pesan peringatan berbunyi Data salah', 'Singkat', 'Pengguna tidak tahu isi yang benar'],
        ],
      ),
      p(
        'Kesalahan pertama paling berbahaya karena memberi rasa aman palsu. Validasi adalah pencegahan, bukan pemeriksaan. Untuk pemeriksaan, tetap pakai rumus pemeriksa dari sub-bab 2.1 dan 2.2, atau penanda data tidak valid.',
      ),
      callout(
        'tip',
        'Pasang validasi sebelum data pertama masuk',
        'Aturan yang dipasang di sheet kosong memeriksa setiap baris sejak awal. Aturan yang dipasang belakangan meninggalkan data lama yang harus diperiksa terpisah.',
      ),

      references(
        {
          label: 'Apply data validation to cells',
          href: 'https://support.microsoft.com/en-us/excel/get-started/apply-data-validation-to-cells',
          source: 'Microsoft Support',
        },
        {
          label: 'Create a drop-down list',
          href: 'https://support.microsoft.com/en-us/excel/get-started/create-a-drop-down-list',
          source: 'Microsoft Support',
        },
        {
          label: 'More on data validation',
          href: 'https://support.microsoft.com/en-us/excel/more-on-data-validation',
          source: 'Microsoft Support',
          note: 'Jenis peringatan, Circle Invalid Data, dan batas saat data disalin',
        },
        {
          label: 'Create an in-cell dropdown list',
          href: 'https://support.google.com/docs/answer/186103',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Validity of Cell Contents',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/validity.html',
          source: 'LibreOffice Help',
          note: 'Aturan tidak berlaku untuk data yang ditempel',
        },
        {
          label: 'Criteria',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/12120100.html',
          source: 'LibreOffice Help',
          note: 'Pilihan Case Sensitive dan Custom',
        },
      ),
    ],
  ),
  written(
    'conditional-formatting',
    'Conditional Formatting dengan Rumus',
    11,
    'Mewarnai sel atau seluruh baris berdasarkan aturan, menulis aturan berupa rumus dengan referensi yang benar, memahami urutan aturan, dan menghindari aturan yang ikut mewarnai data yang salah.',
    [
      p(
        'Bu Rina ingin transaksi 50.000 ke atas langsung terlihat saat sheet dibuka, tanpa harus mengurutkan atau memfilter. Ia memasang aturan warna kuning untuk seluruh baris yang Total-nya 50.000 ke atas. Empat baris menyala. Salah satunya baris 9, padahal Total di baris itu hanya 22000.',
      ),
      p(
        'Conditional formatting mengubah tampilan sel berdasarkan isinya, dan aturannya dihitung ulang setiap kali data berubah. Fitur ini sangat membantu membaca data, tetapi aturan berupa rumus punya jebakan yang sama dengan rumus biasa, ditambah satu lagi, yaitu kamu tidak melihat hasil rumusnya, hanya warnanya. Semua hasil warna di sub-bab ini dibuktikan dari gambar sheet, bukan dari dugaan.',
      ),
      tabelTransaksi,

      terms(
        {
          term: 'conditional formatting',
          meaning:
            'Format yang hanya berlaku bila syaratnya terpenuhi. Di Excel letaknya **Home**, lalu **Conditional Formatting**. Di Google Sheets, **Format**, lalu **Conditional formatting**. Di LibreOffice, **Format**, lalu **Conditional**, lalu **Condition**, dan formatnya berupa cell style.',
        },
        {
          term: 'formula rule (aturan rumus)',
          meaning:
            'Aturan berupa rumus yang menghasilkan BENAR atau SALAH. Excel menyebutnya Use a formula to determine which cells to format, Google menyebutnya Custom formula is, LibreOffice menyebutnya Formula is. Dokumentasi Microsoft menyebut rumusnya harus diawali tanda sama dengan dan menghasilkan TRUE atau FALSE.',
        },
        {
          term: 'applies to (range aturan)',
          meaning:
            'Range tempat aturan berlaku. Rumus aturan ditulis untuk sel kiri atas range itu, lalu aplikasi menggesernya ke setiap sel lain seperti rumus yang disalin.',
        },
        {
          term: 'referensi dalam aturan',
          meaning:
            'Aturan yang sama dengan referensi berbeda memberi warna yang sangat berbeda. `$F2` mengunci kolom dan membiarkan baris bergeser, sehingga setiap baris memeriksa Total-nya sendiri. `$F$2` mengunci keduanya, sehingga semua baris memeriksa sel F2 yang sama.',
        },
        {
          term: 'urutan aturan',
          meaning:
            'Bila beberapa aturan berlaku pada sel yang sama, urutannya menentukan hasil. Bantuan Google dan LibreOffice menyebut aturan pertama yang bernilai benar menentukan format sel. Di LibreOffice, urutan diubah dengan tombol Up dan Down di dialog Conditional Formatting.',
        },
        {
          term: 'data bar, color scale, icon set',
          meaning:
            'Format bawaan yang menggambar batang, gradasi warna, atau ikon sesuai besar nilai. Dokumentasi Microsoft menyebut data bar memperlihatkan nilai sebuah sel dibanding sel lain, batang lebih panjang untuk nilai lebih besar.',
        },
      ),

      h2('1. Memasang aturan rumus'),
      table(
        ['Aplikasi', 'Langkah'],
        [
          [
            'Excel',
            'Pilih range, **Home**, lalu **Conditional Formatting**, lalu **New Rule**, pilih Use a formula to determine which cells to format, tulis rumus, lalu Format',
          ],
          [
            'Google Sheets',
            'Pilih range, **Format**, lalu **Conditional formatting**, di Format cells if pilih Custom formula is, tulis rumus',
          ],
          [
            'LibreOffice Calc',
            'Pilih range, **Format**, lalu **Conditional**, lalu **Condition**, pilih Formula is, tulis rumus, pilih cell style',
          ],
        ],
        'Sumbernya dokumentasi conditional formatting Microsoft, bantuan Google, dan bantuan LibreOffice',
      ),
      p(
        'Bantuan Google memberi dua catatan yang berlaku umum. Rumus aturan hanya bisa merujuk sheet yang sama dengan notasi biasa, dan untuk sheet lain harus memakai `INDIRECT`. Lalu tanda dolar menentukan apakah aturan digeser per sel atau dikunci. Di LibreOffice, aturan menerapkan cell style, jadi buat dulu style bernama jelas seperti Sorot, supaya warnanya bisa diubah di satu tempat.',
      ),

      h2('2. Mewarnai seluruh baris'),
      table(
        ['Rumus aturan pada range `A2:H11`', 'Baris yang berwarna'],
        [
          ['`=$F2>=50000`', '2, 8, 9, 10'],
          ['`=$F$2>=50000`', 'Semua baris, 2 sampai 11'],
          ['`=AND(ISNUMBER($F2);$F2>=50000)`', '2, 8, 10'],
        ],
        'Dibuktikan dari piksel hasil ekspor PDF di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris pertama adalah aturan yang dipakai Bu Rina. Tanda dolar sebelum F mengunci kolom, tetapi angka 2 tidak dikunci, sehingga baris 3 memeriksa `$F3`, baris 4 memeriksa `$F4`, dan seterusnya. Karena kolomnya dikunci, sel A sampai H di baris yang sama memeriksa Total yang sama, sehingga seluruh baris ikut berwarna. Pola `$F2` inilah yang hampir selalu kamu butuhkan untuk mewarnai satu baris penuh.',
      ),
      p(
        'Baris kedua memperlihatkan kesalahan yang sering terjadi. Dengan `$F$2`, setiap sel memeriksa F2, yaitu 54000, sehingga semua baris menyala. Dokumentasi Microsoft memberi peringatan yang relevan, yaitu memilih sel langsung di sheet saat menulis rumus aturan akan menyisipkan referensi absolut. Setelah memilih sel dengan mouse, hapus tanda dolar di depan nomor baris.',
      ),
      p(
        'Lalu kenapa baris 9 ikut menyala? Total di baris 9 adalah teks 22000, dan dalam percobaan, `=$F9>=50000` yang ditulis sebagai rumus sel biasa menghasilkan BENAR. Saat teks dibandingkan dengan angka, LibreOffice menganggap teks lebih besar. Aturan baris ketiga menambahkan `ISNUMBER`, sehingga hanya angka sungguhan yang diperiksa, dan baris 9 tidak lagi menyala. Perbaikan yang lebih tuntas tentu mengubah teks itu menjadi angka seperti di sub-bab 4.4 Spreadsheet Dasar.',
      ),

      h2('3. Aturan yang berguna untuk data'),
      table(
        ['Tujuan', 'Rumus aturan', 'Baris yang berwarna'],
        [
          [
            'Kode yang muncul lebih dari sekali',
            '`=COUNTIF($C$2:$C$11;$C2)>1`',
            'Semua kecuali baris 6, karena TH-1 hanya sekali',
          ],
          ['Belang zebra', '`=MOD(ROW();2)=0`', '2, 4, 6, 8, 10'],
          [
            'Cabang yang belum rapi',
            '`=NOT(EXACT($B2;PROPER(TRIM($B2))))`',
            '6 dan 7, yaitu `" Bogor"` dan bandung',
          ],
        ],
        'Range aturan `A2:H11`. Dibuktikan dari piksel hasil ekspor PDF di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Aturan pertama sama dengan contoh di bantuan Google untuk menyorot duplikat, yaitu `COUNTIF` dengan range yang dikunci dan sel yang bergeser. Untuk duplikat seluruh baris, pakai `COUNTIFS` dari sub-bab 2.2. Aturan kedua memakai `MOD` dan `ROW`, seperti contoh di dokumentasi Microsoft untuk mewarnai baris berselang. Aturan ketiga adalah penanda kebersihan data. Ia menyala di setiap cabang yang tidak sama dengan versi rapinya, sehingga data kotor terlihat sejak diketik.',
      ),
      callout(
        'tip',
        'Uji rumus aturan sebagai rumus sel biasa',
        'Tulis rumus aturan di kolom kosong baris 2, salin ke bawah, dan lihat hasil BENAR dan SALAH-nya. Kalau hasilnya benar, pindahkan rumus itu ke dialog conditional formatting. Begitulah hasil baris 9 di bagian 2 ditemukan.',
      ),

      h2('4. Urutan dan error'),
      p(
        'Bila ada dua aturan, misalnya kuning untuk Total 50.000 ke atas dan merah untuk kode ganda, sebuah sel bisa memenuhi keduanya. Bantuan Google menyebut aturan dievaluasi sesuai urutan daftar, dan aturan pertama yang benar menentukan format. Bantuan LibreOffice menyebut hal yang sama, dengan tombol Up dan Down untuk mengubah prioritas. Di Excel, urutan diatur di **Conditional Formatting**, lalu **Manage Rules**. Taruh aturan yang paling penting di atas.',
      ),
      p(
        'Dokumentasi Microsoft juga menyebut bahwa bila rumus di sebuah sel menghasilkan error, conditional formatting tidak diterapkan pada sel itu, dan menyarankan fungsi IS atau `IFERROR` di dalam rumus aturan. Aturan yang diam pada sel tertentu sering berarti ada error di sel itu, bukan aturan yang rusak.',
      ),

      h2('5. Langkah demi langkah di LibreOffice'),
      p(
        'Bantuan LibreOffice untuk dialog Conditional Formatting menjelaskan bagaimana beberapa aturan bekerja bersama. Kondisi dievaluasi dari yang pertama sampai yang terakhir. Bila kondisi pertama benar untuk isi sel, style-nya dipakai. Bila tidak, kondisi kedua diperiksa, dan seterusnya.',
      ),
      steps(
        {
          title: 'Buat cell style lebih dulu',
          body: 'Buat style bernama Sorot dengan warna latar yang diinginkan. Di dialog Conditional Formatting, Apply Style juga punya pilihan New Style untuk membuatnya langsung.',
        },
        {
          title: 'Pilih range dan buka dialog',
          body: 'Pilih `A2:H11`, lalu **Format**, **Conditional**, **Condition**.',
        },
        {
          title: 'Tulis kondisi pertama',
          body: 'Pilih Formula is, ketik `AND(ISNUMBER($F2);$F2>=50000)`, lalu pilih style Sorot.',
        },
        {
          title: 'Tambah kondisi berikutnya bila perlu',
          body: 'Klik Add untuk menambah kondisi, misalnya penanda cabang kotor. Tombol Up dan Down mengubah urutannya.',
        },
        {
          title: 'Periksa hasilnya',
          body: 'Baris 2, 8, dan 10 harus menyala. Baris 9 dengan total teks tidak boleh ikut menyala.',
        },
      ),
      p(
        'Urutan kondisi penting saat dua aturan bisa benar di baris yang sama. Bila penanda cabang kotor ditaruh pertama dan sorotan transaksi besar kedua, baris yang cabangnya kotor akan memakai warna penanda walau totalnya besar. Taruh aturan yang paling penting untuk dilihat di urutan pertama.',
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus aturan pada `A2:H11`', 'Tebak baris yang menyala', 'Hasil percobaan'],
        [
          [
            '`=COUNTIF($C$2:$C$11;$C2)>1`',
            'Kode yang muncul lebih dari sekali',
            'Semua kecuali baris 6',
          ],
          ['`=MOD(ROW();2)=0`', 'Baris bernomor genap', 'Baris 2, 4, 6, 8, 10'],
          [
            '`=NOT(EXACT($B2;PROPER(TRIM($B2))))`',
            'Cabang yang ditulis tidak rapi',
            'Baris 6 dan 7',
          ],
          ['`=$F$2>=50000`', 'Kesalahan referensi', 'Semua baris'],
        ],
        'Dibuktikan dari piksel hasil ekspor PDF di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris kedua adalah aturan zebra, warna selang-seling yang membuat tabel panjang lebih mudah dibaca. Baris ketiga adalah penanda kebersihan yang dipakai lagi di sub-bab 4.1 sebelum membuat pivot. Kalau tebakanmu untuk baris pertama adalah baris 2, 8, dan 10 saja, ingat bahwa kode berulang itu wajar, seperti dibahas di sub-bab 2.2. Aturan ini menandai kode yang sering terjual, bukan nota ganda.',
      ),

      h2('Rangkuman'),
      ul(
        'Conditional formatting mengubah tampilan berdasarkan isi, dan dihitung ulang saat data berubah.',
        'Rumus aturan ditulis untuk sel kiri atas range, lalu digeser ke sel lain seperti rumus yang disalin.',
        'Untuk mewarnai seluruh baris, kunci kolom dan biarkan baris bergeser, seperti `$F2`.',
        'Teks dibandingkan dengan angka bisa bernilai benar. Tambahkan `ISNUMBER` atau bersihkan datanya.',
        'Aturan pertama yang benar menentukan format, jadi atur urutannya.',
        'Uji rumus aturan sebagai rumus sel biasa sebelum memasangnya.',
      ),

      h2('Studi kasus di project nyata'),
      table(
        ['Urutan', 'Aturan pada `A2:H500`', 'Format'],
        [
          ['1', '`=NOT(EXACT($B2;PROPER(TRIM($B2))))`', 'Merah, data cabang belum rapi'],
          [
            '2',
            '`=COUNTIFS($A$2:$A$500;$A2;$B$2:$B$500;$B2;$C$2:$C$500;$C2;$F$2:$F$500;$F2)>1`',
            'Oranye, kemungkinan input ganda',
          ],
          ['3', '`=AND(ISNUMBER($F2);$F2>=50000)`', 'Kuning, transaksi besar'],
        ],
        'Aturan sheet Transaksi baru milik Bu Rina',
      ),
      p(
        'Urutannya disengaja. Masalah data di atas, karena harus diperbaiki sebelum angkanya dipercaya. Transaksi besar di bawah, karena hanya informasi. Aturan nomor 2 adalah aturan duplikat seluruh baris dari sub-bab 2.2 yang dipindah menjadi warna, sehingga input ganda terlihat seketika, bukan baru ketahuan saat laporan akhir bulan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        Aturan =$F2>=50000      ->  baris 9 menyala, padahal Total-nya teks 22000
        Aturan =$F$2>=50000     ->  semua baris menyala
        `,
        {
          caption: 'Dibuktikan dari piksel hasil ekspor PDF di LibreOffice Calc 25.8.7 dan 24.2.7',
        },
      ),
      p(
        'Conditional formatting tidak pernah menampilkan pesan error. Kesalahan aturan hanya terlihat sebagai warna yang terlalu banyak, terlalu sedikit, atau di tempat yang aneh. Saat itu terjadi, salin rumus aturan ke kolom kosong dan bandingkan hasilnya baris per baris.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Semua baris menyala',
            'Nomor baris ikut dikunci, seperti `$F$2`',
            'Hapus tanda dolar di depan nomor baris',
          ],
          [
            'Hanya satu kolom yang menyala',
            'Kolom tidak dikunci, seperti `F2`',
            'Kunci kolom, seperti `$F2`',
          ],
          [
            'Baris yang tidak memenuhi syarat ikut menyala',
            'Ada teks yang dibandingkan dengan angka',
            'Tambahkan `ISNUMBER`, lalu bersihkan data',
          ],
          [
            'Sel tertentu tidak pernah menyala',
            'Rumus di sel itu menghasilkan error',
            'Tangani error dengan fungsi IS atau `IFERROR`',
          ],
          [
            'Warna tidak sesuai aturan yang diharapkan',
            'Aturan lain di atasnya lebih dulu benar',
            'Ubah urutan aturan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memilih sel dengan mouse saat menulis rumus aturan',
            'Cara yang sama dengan rumus biasa',
            'Dokumentasi Microsoft menyebut cara itu menyisipkan referensi absolut',
          ],
          [
            'Menulis rumus untuk sel di tengah range',
            'Itu sel yang sedang dilihat',
            'Rumus harus ditulis untuk sel kiri atas range',
          ],
          [
            'Menumpuk banyak warna',
            'Semua informasi ingin terlihat',
            'Sheet jadi sulit dibaca dan aturan saling menimpa',
          ],
          [
            'Menganggap warna sebagai pengganti pemeriksaan',
            'Yang salah sudah ditandai',
            'Warna tidak menghentikan data salah masuk ke laporan',
          ],
        ],
      ),
      p(
        'Kesalahan pertama adalah penyebab paling umum aturan yang mewarnai semua baris. Setelah menulis aturan, baca ulang rumusnya dan periksa setiap tanda dolar, sama seperti memeriksa referensi di sub-bab 2.3 Spreadsheet Dasar.',
      ),
      callout(
        'warning',
        'Warna tidak bisa dibaca semua orang',
        'Jangan hanya mengandalkan warna untuk informasi penting. Sebagian orang sulit membedakan merah dan hijau, dan warna hilang saat dicetak hitam putih. Pasangkan warna dengan kolom penanda berisi teks, seperti Perlu dicek.',
      ),

      references(
        {
          label: 'Use conditional formatting to highlight information in Excel',
          href: 'https://support.microsoft.com/en-us/excel/use-conditional-formatting-to-highlight-information-in-excel',
          source: 'Microsoft Support',
          note: 'Bagian Use a formula to determine which cells to format',
        },
        {
          label: 'Use conditional formatting rules in Google Sheets',
          href: 'https://support.google.com/docs/answer/78413',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Conditional Formatting',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/05120000.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Applying Conditional Formatting',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/cellstyle_conditional.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'freeze-group-protect',
    'Freeze, Group, dan Protect',
    11,
    'Membuat tabel panjang tetap terbaca dengan freeze, merapikan detail dengan group, dan mencegah rumus terhapus tanpa sengaja dengan proteksi sheet, beserta batas proteksi yang perlu dipahami.',
    [
      p(
        'Sheet Transaksi Kopi Pagi kini berisi ratusan baris. Setiap kali Bu Rina menggulir ke bawah, judul kolom hilang dan ia harus menebak kolom mana yang Total dan mana yang Jumlah. Kasir pernah tanpa sengaja mengetik angka di atas rumus Harga, dan kesalahan itu baru ketahuan seminggu kemudian.',
      ),
      p(
        'Tiga fitur di sub-bab ini tidak mengubah data, tetapi membuat data lebih mudah dibaca dan lebih sulit dirusak. Freeze menahan judul saat digulir, group melipat baris atau kolom detail, dan protect mengunci sel yang tidak boleh diubah. Ketiganya hanya mengubah cara sheet dipakai, sehingga hasilnya di materi ini berasal dari dokumentasi resmi dan dari konfigurasi shortcut yang terpasang, bukan dari perhitungan rumus.',
      ),

      terms(
        {
          term: 'freeze panes',
          meaning:
            'Menahan baris di atas dan kolom di kiri sebuah sel supaya tetap terlihat saat digulir. Dokumentasi Microsoft menyebut Freeze Panes membekukan baris di atas dan kolom di kiri sel yang dipilih.',
        },
        {
          term: 'split',
          meaning:
            'Membagi jendela menjadi beberapa bagian yang bisa digulir sendiri. Bantuan LibreOffice menyebut split dan freeze tidak bisa dipakai bersamaan.',
        },
        {
          term: 'group dan outline',
          meaning:
            'Mengelompokkan baris atau kolom supaya bisa dilipat dan dibuka dengan tombol plus dan minus. Dokumentasi Microsoft menyebut outline bisa sampai delapan tingkat.',
        },
        {
          term: 'locked cell (sel terkunci)',
          meaning:
            'Sel yang tidak bisa diubah saat sheet diproteksi. Bantuan LibreOffice menyebut setiap sel terkunci secara bawaan, dan kuncinya baru berlaku setelah sheet diproteksi, jadi sel yang boleh diisi harus dibuka kuncinya lebih dulu.',
        },
        {
          term: 'protect sheet (proteksi sheet)',
          meaning:
            'Mengaktifkan kunci sel, dengan atau tanpa password. Ketiga aplikasi menyebut terang-terangan bahwa ini bukan fitur keamanan, melainkan pencegah perubahan tidak sengaja.',
        },
      ),

      h2('1. Freeze judul tabel'),
      table(
        ['Aplikasi', 'Langkah', 'Membatalkan'],
        [
          [
            'Excel',
            'Pilih sel di bawah baris dan di kanan kolom yang ingin ditahan, lalu **View**, **Freeze Panes**, **Freeze Panes**',
            '**View**, **Freeze Panes**, **Unfreeze Panes**',
          ],
          [
            'Google Sheets',
            '**View**, lalu **Freeze**, pilih banyaknya baris atau kolom',
            '**View**, **Freeze**, No rows atau No columns',
          ],
          [
            'LibreOffice Calc',
            'Pilih sel di bawah baris dan di kanan kolom yang ingin ditahan, lalu **View**, **Freeze Rows and Columns**',
            'Pilih menu yang sama sekali lagi',
          ],
        ],
        'Sumbernya dokumentasi Freeze panes Microsoft, bantuan Google, dan bantuan Freezing Rows or Columns as Headers LibreOffice',
      ),
      p(
        'Untuk sheet Transaksi, judul ada di baris 1 dan tanggal di kolom A. Pilih sel `B2`, lalu freeze. Baris 1 dan kolom A tetap terlihat ke mana pun kamu menggulir. Aturan sel yang dipilih ini sama di Excel dan LibreOffice. Google Sheets memintamu memilih banyaknya baris dan kolom langsung dari menu.',
      ),
      p(
        'Freeze hanya berlaku di layar. Untuk mencetak judul di setiap halaman, bantuan LibreOffice menunjuk ke **Format**, lalu **Print Ranges**, lalu **Edit**. Cetak dibahas di Bab 4.',
      ),

      h2('2. Group untuk melipat detail'),
      table(
        ['Aplikasi', 'Mengelompokkan', 'Melepas'],
        [
          [
            'Excel',
            '**Data**, lalu **Outline**, lalu **Group**',
            '**Data**, lalu **Outline**, lalu **Ungroup**',
          ],
          [
            'Google Sheets',
            '**View**, lalu **Group**, pilih Group rows atau Group columns',
            'Menu yang sama, pilih Ungroup',
          ],
          [
            'LibreOffice Calc',
            '**Data**, lalu **Group and Outline**, lalu **Group**, atau `F12`',
            '**Data**, lalu **Group and Outline**, lalu **Ungroup**',
          ],
        ],
        'Sumbernya dokumentasi Outline Microsoft, bantuan Google, dan bantuan Group LibreOffice. Shortcut `F12` dibaca dari konfigurasi LibreOffice 25.8.7 dan 24.2.7',
      ),
      p(
        'Group cocok untuk laporan bertingkat. Misalnya, kelompokkan baris transaksi setiap tanggal di bawah baris total harian, lalu lipat detailnya untuk melihat total saja. Melipat group sama dengan menyembunyikan baris. Ingat hasil sub-bab 2.1, yaitu `SUBTOTAL(9;...)` masih menghitung baris yang disembunyikan dengan tangan, sedangkan `SUBTOTAL(109;...)` tidak. Dalam percobaan, menyembunyikan baris 3 dan 4 membuat kode 9 tetap 440000 dan kode 109 turun menjadi 381000.',
      ),

      h2('3. Protect, dua langkah'),
      steps(
        {
          title: 'Buka kunci sel yang boleh diisi',
          body: 'Pilih sel isian, misalnya kolom Tanggal sampai Jumlah. Di Excel, **Format Cells** atau `Ctrl+1`, tab Protection, hapus centang Locked. Di LibreOffice, **Format**, lalu **Cells**, tab Cell Protection, hapus centang Protected.',
        },
        {
          title: 'Proteksi sheet',
          body: 'Di Excel, **Review**, lalu **Protect Sheet**. Di LibreOffice, **Tools**, lalu **Protect Sheet**. Pilih tindakan yang tetap boleh, seperti memakai AutoFilter, lalu isi password bila perlu.',
        },
      ),
      p(
        'Dokumentasi Microsoft menyebut proteksi sheet sebagai proses dua langkah, persis seperti di atas. Bantuan LibreOffice menambahkan alasannya, yaitu setiap sel terkunci secara bawaan, sehingga tanpa langkah pertama seluruh sheet tidak bisa diisi. Kolom berisi rumus, seperti Harga dan Total, dibiarkan terkunci, sehingga kasir tidak bisa mengetik di atasnya tanpa sengaja.',
      ),
      p(
        'Google Sheets memakai cara berbeda, yaitu **Data**, lalu **Protect sheets and ranges**. Kamu bisa memproteksi range atau seluruh sheet, menentukan siapa yang boleh mengedit, atau memilih Show a warning when editing this range. Bantuan Google menyebut pilihan peringatan itu tidak menghalangi orang mengedit, hanya meminta konfirmasi.',
      ),

      h2('4. Proteksi bukan keamanan'),
      table(
        ['Aplikasi', 'Yang ditulis dokumentasinya'],
        [
          [
            'Excel',
            'Proteksi worksheet tidak dimaksudkan sebagai fitur keamanan dan tidak sama dengan memproteksi file dengan password',
          ],
          [
            'Google Sheets',
            'Proteksi sebaiknya tidak dipakai sebagai langkah keamanan, karena orang tetap bisa mencetak, menyalin, menempel, mengimpor, dan mengekspor salinannya',
          ],
          [
            'LibreOffice Calc',
            'Fitur proteksi hanya sakelar untuk mencegah tindakan tidak sengaja, dan bisa dilewati misalnya dengan mengekspor ke format lain. Satu-satunya proteksi yang aman adalah password saat menyimpan file',
          ],
        ],
        'Diringkas dari dokumentasi Protect a worksheet Microsoft, bantuan Protect, hide, and edit sheets Google, dan bantuan Protecting Cells from Changes LibreOffice',
      ),
      p(
        'Ketiganya sepakat. Proteksi sheet melindungi data dari jari yang salah tekan, bukan dari orang yang sengaja ingin melihat atau mengubah isinya. Jangan menyimpan data rahasia, seperti gaji atau password, di sheet yang hanya diproteksi. Bantuan LibreOffice juga memperingatkan bahwa bila password proteksi terlupa, proteksinya tidak bisa dimatikan. Untuk proteksi yang hanya mencegah salah ketik, pertimbangkan tanpa password sama sekali.',
      ),

      h2('5. Aturan memilih sel sebelum freeze'),
      table(
        ['Yang ingin ditahan', 'Yang dipilih sebelum freeze di LibreOffice'],
        [
          ['Baris 1 saja', 'Baris 2, baris di bawah yang ingin ditahan'],
          ['Kolom A saja', 'Kolom B, kolom di kanan yang ingin ditahan'],
          ['Baris 1 dan kolom A', 'Sel `B2`, di bawah baris dan di kanan kolom yang ditahan'],
        ],
        'Dari bantuan Freezing Rows or Columns as Headers LibreOffice',
      ),
      p(
        'Bantuan yang sama mencatat dua hal lagi. Semua baris di atas pilihan dan semua kolom di kirinya ikut ditahan, jadi memilih `C5` menahan empat baris dan dua kolom sekaligus. Lalu Split Window dan Freeze tidak bisa dipakai bersamaan. Split membagi layar menjadi bagian yang masing-masing bisa digulir, sedangkan freeze menahan satu bagian tetap diam.',
      ),

      h2('6. Syarat data sebelum group'),
      p(
        'Dokumentasi Outline Microsoft memberi tiga syarat sebelum membuat outline baris. Setiap kolom punya label di baris pertama, setiap kolom berisi jenis data yang sama, dan range yang dikelompokkan tidak punya baris atau kolom kosong. Syarat ini sama dengan tabel rapi di sub-bab 1.7 Spreadsheet Dasar. Dokumentasi yang sama menyebut perintah Subtotal menyisipkan fungsi `SUBTOTAL` di bawah atau di atas setiap kelompok, lalu membuat outline secara otomatis.',
      ),

      h2('7. Langkah demi langkah proteksi di LibreOffice'),
      steps(
        {
          title: 'Pahami keadaan bawaan',
          body: 'Bantuan LibreOffice menyebut setiap sel punya atribut Protected secara bawaan, tetapi atribut itu baru berlaku setelah seluruh sheet diproteksi.',
        },
        {
          title: 'Buka kunci sel isian',
          body: 'Pilih kolom Tanggal sampai Jumlah, **Format**, **Cells**, tab Cell Protection, lalu hapus centang Protected.',
        },
        {
          title: 'Atur yang lain bila perlu',
          body: 'Tab yang sama punya Hide formula untuk menyembunyikan rumus dan Hide when printing untuk menyembunyikan sel terlindung saat dicetak, walau sel itu tetap terlihat di layar.',
        },
        {
          title: 'Proteksi sheet',
          body: '**Tools**, **Protect Sheet**, isi password bila perlu, lalu simpan dokumennya.',
        },
      ),
      p(
        'Bantuan LibreOffice menutup penjelasannya dengan kalimat yang sama dengan Excel dan Google, yaitu fitur ini hanya sakelar untuk mencegah tindakan tidak sengaja, bukan pengaman. Percobaan di bagian 4 membuktikannya dari sisi lain. Dalam percobaan itu, isi sel yang terkunci tetap bisa ditulis lewat program, sehingga proteksi tidak boleh diandalkan untuk melindungi data dari orang yang memang ingin mengubahnya.',
      ),

      h2('Coba sendiri'),
      table(
        ['Soal', 'Jawaban'],
        [
          ['Sel apa yang dipilih untuk menahan baris 1 dan kolom A', '`B2`'],
          [
            'Baris 3 dan 4 disembunyikan. Berapa `SUBTOTAL(9;F2:F11)` dan `SUBTOTAL(109;F2:F11)`',
            '440000 dan 381000, dari percobaan sub-bab 2.1',
          ],
          [
            'Sheet diproteksi tanpa membuka kunci sel apa pun. Apa yang terjadi saat kasir mengetik',
            'Ditolak, karena semua sel terkunci secara bawaan',
          ],
          [
            'Bolehkah data gaji disimpan di sheet yang diproteksi supaya aman',
            'Tidak, proteksi sheet bukan fitur keamanan',
          ],
        ],
        'Sumbernya bantuan LibreOffice, dokumentasi Microsoft, dan percobaan di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),

      h2('Rangkuman'),
      ul(
        'Freeze menahan baris di atas dan kolom di kiri sel yang dipilih, sehingga judul tetap terlihat.',
        'Group melipat baris atau kolom detail. Melipat sama dengan menyembunyikan, jadi pakai `SUBTOTAL(109;...)` bila perlu.',
        'Proteksi dua langkah, buka kunci sel isian, lalu proteksi sheet.',
        'Setiap sel terkunci secara bawaan, tetapi kunci baru berlaku setelah sheet diproteksi.',
        'Proteksi sheet bukan keamanan. Untuk data rahasia, pakai password file atau jangan simpan di sheet bersama.',
      ),

      h2('Studi kasus di project nyata'),
      table(
        ['Fitur', 'Pengaturan di sheet Transaksi'],
        [
          ['Freeze', 'Sel `B2`, sehingga judul dan tanggal selalu terlihat'],
          [
            'Group',
            'Kolom bantu penanda duplikat dan kebersihan data dikelompokkan dan dilipat, dibuka hanya saat diperiksa',
          ],
          [
            'Kunci sel',
            'Kolom Tanggal sampai Jumlah dibuka kuncinya. Kolom Harga, Total, dan kolom bantu tetap terkunci',
          ],
          ['Protect', 'Tanpa password, dengan AutoFilter tetap diizinkan'],
        ],
        'Pengaturan pilihan Bu Rina',
      ),
      p(
        'Bu Rina sengaja tidak memakai password. Tujuannya mencegah kasir menimpa rumus tanpa sengaja, bukan merahasiakan isi sheet. Tanpa password, ia sendiri bisa membuka proteksi kapan saja untuk menambah kolom, dan tidak ada risiko proteksi terkunci selamanya karena password terlupa. AutoFilter diizinkan supaya kasir tetap bisa menyaring transaksi cabangnya sendiri.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        Sheet diproteksi tanpa membuka kunci sel isian  ->  tidak ada sel yang bisa diisi
        Password proteksi terlupa                        ->  proteksi tidak bisa dimatikan
        `,
        { caption: 'Dua akibat yang disebut bantuan LibreOffice dan dokumentasi Microsoft' },
      ),
      p(
        'Dialog yang muncul saat kamu mencoba mengetik di sel terkunci bukan tanda rusak, melainkan proteksi bekerja. Kalau sel yang seharusnya boleh diisi ikut terkunci, matikan proteksi, buka kunci sel itu, lalu proteksi lagi.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Semua sel menolak diisi',
            'Langkah membuka kunci sel isian terlewat',
            'Matikan proteksi, buka kunci sel isian, proteksi lagi',
          ],
          [
            'Judul hilang saat digulir',
            'Freeze dipasang dari sel yang salah',
            'Batalkan, pilih sel tepat di bawah dan kanan judul, freeze lagi',
          ],
          [
            'Freeze tidak bisa dipasang di LibreOffice',
            'Jendela sedang di-split',
            'Matikan split dulu',
          ],
          [
            'Total berubah saat group dilipat',
            'Memakai `SUBTOTAL` kode 9',
            'Pakai kode 109, atau `SUM` bila ingin semua baris',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan data gaji di sheet yang diproteksi',
            'Sheet sudah dikunci',
            'Ketiga aplikasi menyebut proteksi bukan keamanan',
          ],
          [
            'Memasang password yang tidak dicatat',
            'Lebih aman',
            'Proteksi tidak bisa dibuka bila password terlupa',
          ],
          [
            'Memproteksi tanpa membuka kunci sel isian',
            'Ingin mengunci rumus',
            'Seluruh sheet terkunci karena semua sel terkunci secara bawaan',
          ],
          [
            'Menyembunyikan baris rahasia dengan group',
            'Barisnya tidak terlihat',
            'Siapa pun bisa membuka group dengan satu klik',
          ],
        ],
      ),
      p(
        'Dua kesalahan pertama berasal dari salah paham yang sama, yaitu menganggap proteksi sheet sebagai keamanan. Pikirkan proteksi sheet seperti tutup pada tombol darurat. Ia mencegah tertekan tanpa sengaja, bukan mencegah orang yang memang ingin menekannya.',
      ),
      callout(
        'tip',
        'Kunci rumus, buka isian',
        'Pola paling berguna untuk sheet yang diisi orang lain adalah membuka kunci kolom isian dan mengunci kolom rumus. Kasir tetap bisa bekerja, dan rumus Harga serta Total tidak pernah tertimpa.',
      ),

      references(
        {
          label: 'Freeze panes to lock rows and columns',
          href: 'https://support.microsoft.com/en-us/excel/get-started/freeze-panes-to-lock-rows-and-columns',
          source: 'Microsoft Support',
        },
        {
          label: 'Outline (group) data in a worksheet',
          href: 'https://support.microsoft.com/en-us/excel/outline-group-data-in-a-worksheet',
          source: 'Microsoft Support',
        },
        {
          label: 'Protect a worksheet',
          href: 'https://support.microsoft.com/en-us/excel/protect-a-worksheet',
          source: 'Microsoft Support',
          note: 'Proteksi worksheet bukan fitur keamanan',
        },
        {
          label: 'Freeze, group, hide, or merge rows & columns',
          href: 'https://support.google.com/docs/answer/9060449',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Protect, hide & edit sheets',
          href: 'https://support.google.com/docs/answer/1218656',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Freezing Rows or Columns as Headers',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/line_fix.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Group',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/12080300.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Protecting Cells from Changes',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/cell_protect.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'find-replace-massal',
    'Find and Replace untuk Data Massal',
    11,
    'Membersihkan ratusan sel sekaligus dengan Find and Replace, memakai pilihan seluruh isi sel dan huruf besar kecil, wildcard di Excel, dan regular expression di Google Sheets dan LibreOffice.',
    [
      p(
        'Setelah semua aturan validasi dipasang, Bu Rina masih punya ratusan baris lama yang kotor. Kode menu tertulis KP-1, KP-2, dan KP-9 yang membuat urutan kacau seperti di sub-bab 2.1, nama cabang ada yang berspasi di depan, dan beberapa angka tersimpan sebagai teks bertitik seperti 18.000. Membersihkannya dengan rumus di kolom bantu bisa, tetapi untuk perbaikan sekali jalan, ada cara yang lebih cepat.',
      ),
      p(
        'Find and Replace mencari teks tertentu di seluruh sheet lalu menggantinya sekaligus. Fitur ini tampak sederhana, tetapi kekuatannya ada di pilihan-pilihannya, yaitu mencocokkan seluruh isi sel, membedakan huruf besar kecil, dan pola. Kekuatan yang sama membuatnya berbahaya, karena satu Replace All bisa mengubah ratusan sel yang tidak kamu maksud.',
      ),
      tabelTransaksi,

      terms(
        {
          term: 'Find and Replace',
          meaning:
            'Dialog untuk mencari dan mengganti isi sel. Di Excel, `Ctrl+H` atau **Home**, lalu **Find & Select**, lalu **Replace**. Di Google Sheets, **Edit**, lalu **Find and replace**. Di LibreOffice, **Edit**, lalu **Find & Replace**, atau `Ctrl+H`.',
        },
        {
          term: 'match entire cell contents (seluruh isi sel)',
          meaning:
            'Pilihan yang hanya mencocokkan sel yang isinya sama persis dengan yang dicari. Tanpa pilihan ini, Bandung juga cocok dengan Bandung Timur. LibreOffice menyebutnya Entire Cells.',
        },
        {
          term: 'match case (huruf besar kecil)',
          meaning:
            'Pilihan yang membedakan huruf besar dan kecil, dibaca "mech keis". Tanpa pilihan ini, Bandung cocok dengan bandung. Dalam percobaan, mengganti Bandung dengan pilihan ini mengubah 3 sel, dan tanpa pilihan ini 4 sel, karena bandung huruf kecil ikut terganti.',
        },
        {
          term: 'wildcard',
          meaning:
            'Karakter pengganti. Dokumentasi Microsoft menyebut `?` untuk satu karakter, `*` untuk sejumlah karakter, dan `~` di depannya untuk mencari tanda tanya atau bintang sungguhan. Contohnya `*east` menemukan Northeast dan Southeast.',
        },
        {
          term: 'regular expression (regex)',
          meaning:
            'Bahasa pola yang jauh lebih kuat dari wildcard. `^` berarti awal teks, `\\s` berarti spasi, `\\d` berarti satu digit, dan tanda kurung menangkap bagian yang bisa dipakai lagi di teks pengganti sebagai `$1`. Google Sheets dan LibreOffice mendukungnya di Find and Replace.',
        },
      ),

      h2('1. Seluruh isi sel dan huruf besar kecil'),
      table(
        ['Cari', 'Ganti', 'Pilihan', 'Banyaknya yang diganti'],
        [
          ['Bandung', 'BDG', 'Seluruh isi sel', '4, termasuk bandung'],
          ['Bandung', 'BDG', 'Seluruh isi sel dan peka huruf', '3, bandung tidak diganti'],
          [
            'kopi',
            'KOPI',
            'Tanpa keduanya',
            '5, Kopi susu menjadi KOPI susu dan Es kopi aren menjadi Es KOPI aren',
          ],
        ],
        'Diganti di seluruh sheet Transaksi. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris ketiga memperlihatkan bahayanya. Tanpa pilihan seluruh isi sel, kata kopi diganti di mana pun ia muncul, termasuk di tengah nama menu. Untuk mengganti nama cabang, kode, atau status, hampir selalu centang pilihan seluruh isi sel. Untuk memperbaiki ejaan kata di dalam teks, biarkan tidak tercentang, tetapi periksa dulu dengan Find All.',
      ),

      h2('2. Wildcard di Excel'),
      p(
        'Dokumentasi Microsoft menyebut Find and Replace Excel menerima wildcard `?`, `*`, dan `~`. Contohnya, mencari `KP-?` dengan pilihan seluruh isi sel menemukan kode KP dengan satu karakter setelah strip, seperti KP-1 dan KP-9, tetapi tidak KP-10. Wildcard berguna untuk menemukan, tetapi tidak bisa memakai ulang bagian yang ditemukan di teks pengganti. Untuk mengubah KP-1 menjadi KP-01, kamu butuh regular expression, atau rumus di kolom bantu seperti di sub-bab 4.1 Spreadsheet Dasar.',
      ),
      p(
        'Wildcard Excel juga berlaku di tempat lain. Dokumentasi Microsoft menyebut karakter yang sama bisa dipakai sebagai kriteria filter teks dan di aturan conditional formatting tertentu, dan tanda tilde dipakai untuk mencari tanda tanya atau bintang sungguhan, seperti `fy06~?` untuk menemukan fy06?.',
      ),

      h2('3. Regular expression di Google Sheets dan LibreOffice'),
      table(
        ['Cari', 'Ganti', 'Hasil', 'Banyaknya'],
        [
          ['`^\\s+`', 'kosong', '`" Bogor"` menjadi Bogor', '1'],
          [
            '`^KP-(\\d)$`',
            '`KP-0$1`',
            'KP-1 menjadi KP-01, KP-2 menjadi KP-02, KP-9 menjadi KP-09, KP-10 dan TH-1 tidak berubah',
            '7',
          ],
        ],
        'Pilihan Regular expressions dicentang. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      steps(
        {
          title: 'Membaca pola spasi',
          body: '`^` berarti awal teks, `\\s` berarti karakter spasi, dan `+` berarti satu atau lebih. Jadi pola ini menangkap semua spasi di awal sel, lalu menggantinya dengan kosong.',
        },
        {
          title: 'Membaca pola kode',
          body: '`^KP-` berarti teks diawali KP-, `(\\d)` menangkap tepat satu digit, dan `$` berarti teks berakhir di situ. KP-10 punya dua digit, sehingga tidak cocok.',
        },
        {
          title: 'Memakai tangkapan',
          body: 'Di teks pengganti, `$1` diganti dengan digit yang tertangkap. KP-1 menangkap 1, sehingga menjadi KP-0 diikuti 1, yaitu KP-01.',
        },
      ),
      p(
        'Bantuan LibreOffice menjelaskan aturan tangkapan ini, yaitu `\\N` dipakai di kotak Find dan `$N` di kotak Replace. Bantuan Google menyebut pengganti dengan capture group di format `$` hanya bekerja di Google Sheets, bukan Google Docs, dan bahwa produk Google memakai mesin regex RE2. Setelah kode menjadi KP-01 sampai KP-10, sort biasa langsung memberi urutan yang benar, tanpa natural sort.',
      ),
      callout(
        'warning',
        'Regex bisa mencocokkan lebih dari dugaan',
        'Pola tanpa `^` dan `$` bisa cocok di tengah teks. Pola `KP-(\\d)` tanpa `$` akan mengubah KP-10 menjadi KP-010. Selalu uji dengan Find All dulu dan baca daftar sel yang ditemukan sebelum menekan Replace All.',
      ),

      h2('4. Mengganti teks angka menjadi angka'),
      table(
        ['Isi sebelum', 'Tipe', 'Isi sesudah titik diganti kosong', 'Tipe'],
        [
          ['18.000', 'Teks', '18000', 'Angka'],
          ['15.000', 'Teks', '15000', 'Angka'],
          ['1.234.567', 'Teks', '1234567', 'Angka'],
        ],
        '`=SUM` atas ketiga sel berubah dari 0 menjadi 1267567. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dalam percobaan, mengganti titik dengan kosong pada teks angka di LibreOffice tidak hanya membuang titik, tetapi juga membuat isinya dibaca ulang sebagai angka. `SUM` yang tadinya 0, seperti di sub-bab 4.4 Spreadsheet Dasar, langsung menjadi 1267567. Perilaku Excel dan Google Sheets untuk kasus ini tidak diuji di sini. Yang pasti berlaku di semua aplikasi adalah risikonya. Mengganti titik di seluruh sheet juga mengenai setiap titik lain, seperti gelar S.T. di nama orang. Pilih dulu range kolom angkanya saja, lalu ganti di dalam range itu.',
      ),

      h2('5. Langkah demi langkah penggantian massal yang aman'),
      steps(
        {
          title: 'Salin data dulu',
          body: 'Seperti menghapus duplikat, penggantian massal yang salah sulit diperbaiki setelah file disimpan.',
        },
        {
          title: 'Cari semua sebelum mengganti',
          body: 'Bantuan LibreOffice menyebut Find All menemukan dan memilih semua kemunculan di dokumen. Lihat berapa sel yang terpilih dan di mana saja letaknya.',
        },
        {
          title: 'Atur pilihan',
          body: 'Tentukan seluruh isi sel, huruf besar kecil, dan regular expression sesuai tujuan. Batasi range dengan Current selection only bila hanya satu kolom yang ingin diganti.',
        },
        {
          title: 'Ganti semua',
          body: 'Tekan Replace All. Bantuan LibreOffice dan Google sama-sama menyebut tombol ini mengganti setiap kemunculan sekaligus.',
        },
        {
          title: 'Cocokkan jumlahnya',
          body: 'Bandingkan banyaknya yang diganti dengan hasil Find All. Lalu periksa dengan rumus, misalnya `=COUNTIF(B2:B11;"BDG")` setelah mengganti Bandung.',
        },
      ),
      p(
        'Pilihan Current selection only di langkah ketiga sering menjadi penyelamat. Mengganti kopi menjadi KOPI di seluruh sheet mengubah lima sel di kolom Menu, tetapi bila sheet juga punya kolom catatan berisi kata kopi, sel-sel itu ikut berubah. Memilih kolom yang dimaksud lebih dulu dan mencentang pilihan itu membatasi penggantian ke kolom tersebut saja.',
      ),

      h2('Coba sendiri'),
      table(
        ['Penggantian', 'Pilihan', 'Tebak banyaknya', 'Hasil percobaan'],
        [
          [
            'Bandung menjadi BDG',
            'Seluruh isi sel',
            'Berapa sel',
            '4, termasuk bandung huruf kecil',
          ],
          ['Bandung menjadi BDG', 'Seluruh isi sel dan peka huruf', 'Berapa sel', '3'],
          ['kopi menjadi KOPI', 'Tanpa pilihan', 'Berapa sel', '5'],
          ['`^\s+` menjadi kosong', 'Regular expressions', 'Berapa sel', '1'],
          ['`^KP-(\d)$` menjadi `KP-0$1`', 'Regular expressions', 'Berapa sel', '7'],
        ],
        'Diganti di seluruh sheet Transaksi. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Tebak dulu sebelum melihat kolom terakhir, lalu hitung sendiri dari tabel Transaksi. Baris terakhir paling mudah meleset. KP-1 muncul tiga kali, KP-2 dua kali, dan KP-9 dua kali, sehingga totalnya tujuh. KP-10 dan TH-1 tidak cocok dengan pola, karena KP-10 punya dua digit dan TH-1 tidak diawali KP.',
      ),

      h2('Rangkuman'),
      ul(
        'Find and Replace mengganti banyak sel sekaligus, dan pilihannya menentukan seberapa luas penggantiannya.',
        'Centang seluruh isi sel untuk mengganti nama, kode, atau status. Tanpa itu, kata di tengah teks ikut diganti.',
        'Excel memakai wildcard `?`, `*`, dan `~`. Google Sheets dan LibreOffice juga menerima regular expression.',
        'Regex dengan tangkapan `$1` bisa merapikan pola, seperti KP-1 menjadi KP-01.',
        'Di LibreOffice, membuang titik dari teks angka membuatnya menjadi angka. Pilih range dulu supaya titik lain tidak ikut.',
        'Selalu Find All dulu, baca hasilnya, baru Replace All, dan simpan salinan sebelumnya.',
      ),

      h2('Studi kasus di project nyata'),
      steps(
        {
          title: 'Spasi di depan',
          body: 'Kolom Cabang dipilih, regex `^\\s+` diganti kosong. Satu sel berubah.',
        },
        {
          title: 'Huruf cabang',
          body: 'bandung diganti Bandung dengan seluruh isi sel dan peka huruf, supaya Bandung yang sudah benar tidak disentuh.',
        },
        {
          title: 'Kode dua digit',
          body: 'Kolom Kode dipilih, regex `^KP-(\\d)$` diganti `KP-0$1`. Tujuh sel berubah, KP-10 dan TH-1 tetap.',
        },
        {
          title: 'Angka bertitik',
          body: 'Kolom Total dipilih, titik diganti kosong. Teks angka menjadi angka, dan `SUM` kolom itu tidak lagi melewatinya.',
        },
        {
          title: 'Bandingkan',
          body: 'Penanda kebersihan dari sub-bab 2.4 tidak lagi menyala di baris mana pun, dan sort Kode memberi KP-01, KP-02, KP-09, KP-10, lalu TH-1.',
        },
      ),
      p(
        'Setiap langkah dibatasi pada satu kolom yang dipilih, sehingga penggantian di satu kolom tidak pernah mengenai kolom lain. Bu Rina juga menyimpan salinan file sebelum mulai, karena Replace All pada ratusan baris lebih mudah dibatalkan dengan membuka salinan daripada dengan Undo berkali-kali.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        Cari kopi, ganti KOPI, tanpa seluruh isi sel   ->  Kopi susu menjadi KOPI susu
        Cari KP-(\\d) tanpa $, ganti KP-0$1             ->  KP-10 ikut berubah
        Ganti titik di seluruh sheet                   ->  titik di gelar dan singkatan ikut hilang
        `,
        {
          caption:
            'Baris pertama dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. Dua baris lainnya akibat yang bisa diturunkan dari aturan polanya',
        },
      ),
      p(
        'Find and Replace tidak pernah menampilkan error untuk penggantian yang terlalu luas, karena dari sudut pandangnya semua penggantian itu sah. Kesalahan hanya terlihat dari jumlah yang diganti. Kalau dialog melaporkan angka yang jauh lebih besar dari dugaan, langsung Undo dan periksa pilihan serta range-nya.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Kata di tengah teks ikut berubah',
            'Seluruh isi sel tidak dicentang',
            'Undo, centang seluruh isi sel',
          ],
          [
            'Huruf kecil tidak ikut diganti',
            'Peka huruf besar kecil dicentang',
            'Hapus centang, atau ganti terpisah',
          ],
          [
            'Pola tidak menemukan apa pun',
            'Pilihan regex tidak dicentang, atau Excel yang tidak mendukung regex di dialog ini',
            'Centang regex di Google atau LibreOffice, atau pakai rumus',
          ],
          [
            '`$1` tertulis apa adanya',
            'Regex tidak dicentang, atau dipakai di Google Docs',
            'Centang regex, dan pakai di Sheets',
          ],
          [
            'Terlalu banyak sel berubah',
            'Range tidak dipilih, seluruh sheet ikut',
            'Undo, pilih range kolom dulu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Langsung Replace All',
            'Hemat waktu',
            'Sel yang tidak dimaksud ikut berubah tanpa terlihat',
          ],
          [
            'Mengganti di seluruh sheet',
            'Data yang kotor ada di mana-mana',
            'Kolom lain yang kebetulan cocok ikut berubah',
          ],
          [
            'Menulis pola regex tanpa `^` dan `$`',
            'Polanya sudah benar untuk contoh yang dilihat',
            'Pola cocok juga di tengah teks yang lebih panjang',
          ],
          [
            'Memakai Find and Replace untuk data yang terus bertambah',
            'Datanya langsung bersih',
            'Data baru tetap kotor. Untuk data yang terus masuk, pakai validasi dan rumus',
          ],
        ],
      ),
      p(
        'Baris terakhir adalah pembagian kerja yang perlu diingat. Find and Replace untuk membersihkan data lama sekali jalan. Validasi di sub-bab 2.3 untuk mencegah data baru kotor. Rumus pembersih di Bab 4 Spreadsheet Dasar untuk data yang terus diimpor dari luar. Ketiganya saling melengkapi.',
      ),
      callout(
        'tip',
        'Find All dulu',
        'Sebelum Replace All, tekan Find All dan baca daftar sel yang ditemukan. Kalau ada satu saja yang tidak kamu maksud, perbaiki pilihan atau polanya dulu.',
      ),

      references(
        {
          label: 'Find or replace text and numbers on a worksheet',
          href: 'https://support.microsoft.com/en-us/excel/get-started/find-or-replace-text-and-numbers-on-a-worksheet',
          source: 'Microsoft Support',
        },
        {
          label: 'Using wildcard characters in searches',
          href: 'https://support.microsoft.com/en-us/excel/using-wildcard-characters-in-searches',
          source: 'Microsoft Support',
        },
        {
          label: 'Search and use find and replace',
          href: 'https://support.google.com/docs/answer/62754',
          source: 'Google Docs Editors Help',
          note: 'Regex dan capture group di Google Sheets',
        },
        {
          label: 'Find & Replace',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/01/02100000.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'List of Regular Expressions',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/01/02100001.html',
          source: 'LibreOffice Help',
          note: 'Tangkapan dipakai ulang di kotak Replace',
        },
      ),
    ],
  ),
];
