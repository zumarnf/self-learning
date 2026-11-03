import { callout, code, h2, p, references, steps, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Spreadsheet Mahir — Chapter 4, seven lessons.
 *
 * Turning data into reports: the idea of a pivot table, building one and choosing how values are
 * summarised, grouping and percentages, choosing a chart, building and tidying a chart, a report
 * that prints well, and working on a file together.
 *
 * Pivot tables were built through the DataPilot service the Insert Pivot Table dialog uses
 * (plans/kategori-spreadsheet/alat/pivot-uji.py), printing was proven by exporting to PDF and
 * counting pages (cetak-uji.py), and the chart's link to its cells was read from the chart's own
 * data (grafik-uji.py). LibreOffice Calc 25.8.7 and 24.2.7 gave identical results. Pivot labels
 * such as Sum - Total and Total Result come from the English user interface used in the test and
 * change with the UI language. Sharing and co-authoring are stated from the documentation only.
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
  'Sheet Jual dari Bab 3. Total seluruhnya 394000. Dipakai di seluruh Bab 4',
);

export const lessons: LessonDraft[] = [
  written(
    'konsep-pivottable',
    'Konsep PivotTable',
    12,
    'Memahami apa yang dikerjakan PivotTable, empat area Rows, Columns, Values, dan Filters, bentuk data yang dibutuhkannya, dan kenapa hasilnya harus selalu dicocokkan dengan rumus.',
    [
      p(
        'Di Bab 3 Spreadsheet Dasar dan Bab 3 Mahir, rekap omzet per cabang dibuat dengan `SUMIFS` dan `UNIQUE`. Pemilik kedai lalu bertanya, bagaimana kalau per cabang dan per kategori sekaligus, lalu per menu, lalu per hari. Setiap pertanyaan baru berarti tabel rumus baru. Bu Rina butuh cara yang bisa menjawab pertanyaan semacam itu dalam hitungan detik, dengan menyeret nama kolom.',
      ),
      p(
        'PivotTable, yang di LibreOffice dan Google Sheets disebut pivot table, adalah alat itu. Ia membaca tabel data, mengelompokkan baris berdasarkan kolom yang kamu pilih, lalu merangkum angkanya. Analoginya adalah meja sortir surat. Setiap amplop, yaitu baris transaksi, dimasukkan ke kotak sesuai cabangnya, lalu isi setiap kotak dijumlah. Batasnya, meja sortir ini tidak mengubah surat aslinya, dan di LibreOffice serta banyak versi Excel, hasil sortirnya tidak ikut berubah saat surat baru datang sampai disortir ulang.',
      ),
      tabelJual,

      terms(
        {
          term: 'PivotTable (pivot table)',
          meaning:
            'Tabel rekap yang dibuat dari tabel data dengan memilih kolom untuk baris, kolom, dan nilai. Data aslinya tidak berubah. Nama pivot berarti poros, dibaca "pi-vot", karena susunan rekap bisa diputar dengan menukar kolom antara baris dan kolom. Excel menulisnya satu kata, PivotTable, sedangkan Google Sheets dan LibreOffice menulis pivot table. Ketiganya menunjuk fitur yang sama.',
        },
        {
          term: 'Rows dan Columns',
          meaning:
            'Area tempat kolom data dipakai sebagai pengelompok. Cabang di Rows berarti setiap cabang menjadi satu baris rekap. Kategori di Columns berarti setiap kategori menjadi satu kolom rekap.',
        },
        {
          term: 'Values',
          meaning:
            'Area tempat angka dirangkum, misalnya jumlah Total. Dokumentasi Microsoft menyebut field di Values secara bawaan dijumlah, tetapi bila Excel membaca datanya sebagai teks, field itu dihitung banyaknya.',
        },
        {
          term: 'Filters',
          meaning:
            'Area untuk menyaring seluruh pivot berdasarkan satu kolom, misalnya hanya kategori Kopi. Bantuan LibreOffice menyebut kolom di area ini menjadi tombol dan daftar pilihan di atas pivot table. Dalam percobaan, tombol Filter muncul di sel pertama pivot walau area ini kosong, jadi jangan kaget melihatnya.',
        },
        {
          term: 'field (kolom sumber)',
          meaning:
            'Setiap kolom tabel data, yang di dialog pivot tampil sebagai tombol atau kotak centang dengan nama judul kolomnya, dibaca "fild". Karena itu judul kolom wajib ada dan unik. Dua kolom berjudul Total akan tampil sebagai dua tombol bernama sama, dan kamu tidak akan tahu mana yang sedang dirangkum.',
        },
      ),

      h2('1. Satu pertanyaan, satu susunan'),
      table(
        ['Pertanyaan', 'Rows', 'Columns', 'Values'],
        [
          ['Omzet setiap cabang', 'Cabang', '', 'Jumlah Total'],
          ['Omzet cabang per kategori', 'Cabang', 'Kategori', 'Jumlah Total'],
          ['Berapa kali setiap menu terjual', 'Menu', '', 'Hitung Total'],
          ['Rata-rata transaksi setiap cabang', 'Cabang', '', 'Rata-rata Total'],
        ],
        'Empat susunan yang dibuat di sub-bab 4.2',
      ),
      p(
        'Setiap pertanyaan rekap bisa diterjemahkan menjadi susunan empat area. Kata setiap atau per biasanya menunjuk Rows atau Columns, dan kata yang diukur, seperti omzet atau banyaknya, menunjuk Values. Menjawab pertanyaan baru tidak butuh rumus baru, cukup menyeret kolom ke area lain.',
      ),

      h2('2. Hasil pertama'),
      table(
        ['Cabang', 'Sum - Total'],
        [
          ['Bandung', '153000'],
          ['Bogor', '112000'],
          ['Depok', '129000'],
          ['Total Result', '394000'],
        ],
        'Pivot Cabang di Rows dan jumlah Total di Values, dibuat di LibreOffice Calc 25.8.7 dan 24.2.7. Label Sum - Total dan Total Result berasal dari bahasa antarmuka yang dipakai saat uji',
      ),
      p(
        'Angkanya sama dengan rekap `SUMIFS` di sub-bab 3.3 Mahir, yaitu 153000, 112000, dan 129000, dengan total 394000. Kesamaan ini bukan kebetulan, karena pivot dan `SUMIFS` menjawab pertanyaan yang sama. Bedanya, pivot menyusun daftar cabang dan baris totalnya sendiri, dan susunannya bisa diubah dengan menyeret.',
      ),

      h2('3. Bentuk data yang dibutuhkan'),
      table(
        ['Syarat', 'Sumber'],
        [
          ['Data tersusun dalam kolom dengan satu baris judul', 'Dokumentasi Microsoft'],
          ['Setiap kolom punya judul', 'Bantuan Google'],
          [
            'Kursor di dalam range yang berisi nilai dan judul baris serta kolom',
            'Bantuan LibreOffice',
          ],
          ['Satu jenis data per kolom, jangan mencampur teks dan angka', 'Dokumentasi Microsoft'],
        ],
        'Syarat bentuk data pivot menurut dokumentasi ketiga aplikasi',
      ),
      p(
        'Syarat ini sama dengan tabel data yang rapi di sub-bab 1.7 Spreadsheet Dasar. Satu baris satu transaksi, satu kolom satu jenis data, tanpa baris atau kolom kosong di tengah, dan tanpa sel yang digabung. Dokumentasi Microsoft menyebut alasan pentingnya jenis data. Bila satu sel di kolom Total tersimpan sebagai teks, seperti teks 22000 di Bab 2, Excel bisa membaca kolom itu sebagai teks dan menghitung banyaknya, bukan menjumlahnya.',
      ),

      h2('4. Pivot atau rumus'),
      table(
        ['Kebutuhan', 'Pivot', 'Rumus seperti `SUMIFS`'],
        [
          [
            'Menjawab banyak pertanyaan rekap dengan cepat',
            'Unggul',
            'Satu tabel rumus per pertanyaan',
          ],
          [
            'Hasil berubah sendiri saat data berubah',
            'Harus di-refresh di LibreOffice dan banyak versi Excel',
            'Selalu terbaru',
          ],
          [
            'Susunan laporan tetap dan rapi untuk dicetak',
            'Bisa, tetapi bentuknya diatur aplikasi',
            'Bebas diatur',
          ],
          ['Angka dipakai rumus lain', 'Lewat `GETPIVOTDATA`', 'Langsung'],
        ],
        'Perbandingan yang dibahas di sub-bab 4.2',
      ),
      p(
        'Pivot dan rumus saling melengkapi. Pakai pivot untuk menjelajah data dan menemukan pertanyaan yang tepat, lalu pakai rumus untuk laporan tetap yang harus selalu terbaru. Apa pun pilihannya, cocokkan satu angka pivot dengan satu rumus, seperti total Bandung 153000 di atas. Kalau keduanya berbeda, salah satunya keliru.',
      ),

      h2('5. Membaca hasil pivot bagian demi bagian'),
      p(
        'Pivot pertama yang kamu buat akan tampak seperti tabel biasa, tetapi setiap bagiannya punya arti tetap. Mengenali bagian-bagian itu membuatmu bisa membaca pivot siapa pun, termasuk pivot yang dibuat orang lain dan dikirim kepadamu tanpa penjelasan. Tabel berikut memetakan pivot Cabang dan jumlah Total yang dibuat di sel `H1` dalam percobaan.',
      ),
      table(
        ['Bagian', 'Letaknya di percobaan', 'Artinya'],
        [
          [
            'Tombol Filter',
            '`H1`',
            'Tempat field dari area Filters. Tetap muncul walau area itu kosong',
          ],
          ['Judul pengelompok', '`H3` berisi Cabang', 'Nama field yang ditaruh di Rows'],
          [
            'Judul nilai',
            '`I3` berisi Sum - Total',
            'Rumus rangkuman dan nama field di Values, dibaca jumlah dari kolom Total',
          ],
          [
            'Item',
            '`H4` sampai `H6`, Bandung, Bogor, Depok',
            'Satu baris untuk setiap nilai unik, diurutkan menurut abjad',
          ],
          ['Baris total', '`H7` berisi Total Result, `I7` berisi 394000', 'Rangkuman seluruh item'],
        ],
        'Pivot Cabang di Rows dan jumlah Total di Values. LibreOffice Calc 25.8.7 dan 24.2.7, antarmuka bahasa Inggris',
      ),
      p(
        'Perhatikan urutan item. Di sheet Jual, transaksi pertama milik Bandung, kedua Bogor, dan ketiga Depok, tetapi itu kebetulan. Pivot Menu di sub-bab 4.2 menampilkan Americano, Croissant, Es kopi aren, Kopi susu, Mocha, lalu Teh tarik, padahal transaksi pertama di sheet adalah Kopi susu. Pivot mengurutkan item menurut abjad, bukan menurut urutan kemunculan di data.',
      ),
      p(
        'Ukuran pivot juga berubah mengikuti susunannya. Pivot Cabang saja memakai dua kolom, dari `H` sampai `I`. Pivot Cabang dan Kategori memakai lima kolom, dari `H` sampai `L`, karena setiap kategori menjadi kolom sendiri ditambah kolom total. Karena itu, sisakan ruang kosong di kanan dan di bawah pivot. Data lain yang diletakkan tepat di sebelahnya akan menghalangi saat pivot melebar.',
      ),

      h2('6. Langkah demi langkah dari pertanyaan ke susunan'),
      p(
        'Cara paling andal menyusun pivot adalah menerjemahkan pertanyaan secara berurutan, bukan mencoba-coba menyeret field sampai hasilnya tampak benar. Ikuti langkah berikut untuk pertanyaan pemilik kedai, berapa omzet setiap cabang per kategori.',
      ),
      steps(
        {
          title: 'Tulis pertanyaannya dalam satu kalimat',
          body: 'Berapa omzet setiap cabang per kategori. Kalimat yang jelas sudah memuat semua bahan susunannya.',
        },
        {
          title: 'Tandai pengelompok',
          body: 'Kata setiap cabang menunjuk Rows, sehingga Cabang menjadi baris. Kata per kategori menunjuk Columns, sehingga Kategori menjadi kolom.',
        },
        {
          title: 'Tandai yang diukur',
          body: 'Omzet adalah jumlah uang, jadi kolom Total masuk Values dengan rangkuman Sum.',
        },
        {
          title: 'Tentukan saringan',
          body: 'Pertanyaan ini tidak membatasi apa pun, jadi Filters dibiarkan kosong. Pertanyaan omzet kopi saja akan menaruh Kategori di Filters dan memilih Kopi.',
        },
        {
          title: 'Perkirakan bentuk hasilnya',
          body: 'Tiga cabang dan tiga kategori, ditambah baris dan kolom total. Hasilnya tiga baris item dan tiga kolom kategori, ditambah satu baris dan satu kolom Total Result.',
        },
        {
          title: 'Cocokkan satu angka dengan rumus',
          body: 'Pivot percobaan menampilkan Bogor Teh 48000. Rumus `=SUMIFS(F2:F11;B2:B11;"Bogor";D2:D11;"Teh")` juga menghasilkan 48000, jadi susunannya benar.',
        },
      ),
      p(
        'Langkah kelima sering dilewati, padahal paling murah. Kalau kamu memperkirakan tiga baris item tetapi pivot menampilkan empat, ada nilai yang tidak kamu duga di data, misalnya cabang yang ditulis dengan spasi di depan seperti di studi kasus di bawah. Perkiraan yang meleset adalah tanda untuk memeriksa data sebelum membagikan angka apa pun.',
      ),

      h2('Coba sendiri'),
      p(
        'Kerjakan soal berikut dengan tabel Jual di awal sub-bab. Tulis dulu susunan empat areanya di kertas, lalu bandingkan dengan jawaban. Semua jawaban berasal dari pivot yang benar-benar dibuat di LibreOffice Calc 25.8.7 dan 24.2.7.',
      ),
      table(
        ['Pertanyaan', 'Susunan', 'Hasil yang benar'],
        [
          [
            'Berapa kali setiap menu terjual',
            'Menu di Rows, Total di Values dengan rangkuman Count',
            'Americano 2, Croissant 1, Es kopi aren 1, Kopi susu 2, Mocha 2, Teh tarik 2, total 10',
          ],
          [
            'Berapa omzet kopi di setiap cabang',
            'Cabang di Rows, jumlah Total di Values, Kategori di Filters dengan pilihan Kopi',
            'Bandung 153000, Bogor 44000, Depok 105000',
          ],
          [
            'Berapa rata-rata nilai satu transaksi di setiap cabang',
            'Cabang di Rows, Total di Values dengan rangkuman Average',
            'Bandung 38250, Bogor 37333,33 setelah dibulatkan dua desimal, Depok 43000',
          ],
        ],
        'Angka kopi diambil dari kolom Kopi pivot Cabang dan Kategori di sub-bab 4.2',
      ),
      p(
        'Soal kedua sengaja memakai Filters. Pertanyaan yang memuat kata khusus, saja, atau hanya biasanya menunjuk saringan, bukan pengelompok. Kalau kamu menaruh Kategori di Columns, angkanya tetap benar, tetapi tabelnya memuat kolom makanan dan teh yang tidak ditanyakan. Susunan yang paling tepat adalah susunan yang hanya menjawab pertanyaannya.',
      ),

      h2('Rangkuman'),
      ul(
        'Pivot table mengelompokkan baris berdasarkan kolom pilihan dan merangkum angkanya, tanpa mengubah data asli.',
        'Empat area menentukan susunan, yaitu Rows, Columns, Values, dan Filters.',
        'Pertanyaan dengan kata setiap atau per diterjemahkan menjadi Rows atau Columns, yang diukur menjadi Values.',
        'Data harus rapi, satu baris judul, satu jenis data per kolom, tanpa baris kosong dan sel gabungan.',
        'Values dijumlah secara bawaan, tetapi teks di kolom angka bisa membuatnya dihitung banyaknya.',
        'Cocokkan selalu satu angka pivot dengan satu rumus.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menerjemahkan pertanyaan pemilik kedai satu per satu sebelum membuka dialog pivot. Omzet per cabang per kategori berarti Cabang di Rows, Kategori di Columns, jumlah Total di Values. Menu paling laku berarti Menu di Rows dan banyaknya transaksi di Values. Omzet harian Bandung berarti Tanggal di Rows, jumlah Total di Values, dan Cabang di Filters dengan pilihan Bandung.',
      ),
      p(
        'Sebelum mulai, ia memeriksa dua hal. `COUNT` dan `COUNTA` pada kolom Total harus sama, karena kalau berbeda ada teks di kolom angka. Lalu penanda kebersihan dari sub-bab 2.4 tidak boleh menyala. Pivot hanya seakurat datanya, dan percobaan di bawah memperlihatkan alasannya.',
      ),
      table(
        ['Cabang', 'Sum - Total'],
        [
          [' Bogor', '15000'],
          ['Bandung', '201000'],
          ['Bogor', '64000'],
          ['Depok', '114000'],
          ['Total Result', '394000'],
        ],
        'Sel B4 diisi Bogor dengan spasi di depan dan sel B6 diisi bandung huruf kecil. Dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Bogor dengan spasi di depan menjadi item tersendiri berisi 15000, terpisah dari Bogor yang bersih. Sebaliknya, bandung huruf kecil digabung ke Bandung, sehingga Bandung menjadi 201000. Pivot LibreOffice tidak membedakan huruf besar kecil, tetapi spasi tetap membuat nilai berbeda. Total keseluruhan tetap 394000, jadi kesalahan ini tidak terlihat dari baris total. Perilaku Excel dan Google Sheets untuk kasus ini tidak diuji di sini.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        B4 berisi " Bogor"   ->  item " Bogor" 15000 terpisah dari Bogor 64000
        B6 berisi bandung    ->  digabung ke Bandung, menjadi 201000
        `,
        { caption: 'Dibuat di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Count, bukan Sum, di Values',
            'Ada teks di kolom angka, menurut dokumentasi Microsoft',
            'Ubah teks menjadi angka, lalu ganti rangkuman ke Sum',
          ],
          [
            'Nama yang sama muncul dua kali',
            'Spasi di depan atau di belakang nama',
            'Bersihkan dengan `TRIM`, lalu refresh',
          ],
          [
            'Judul kolom aneh seperti Column1',
            'Range sumber tanpa baris judul',
            'Tambahkan baris judul yang unik',
          ],
          [
            'Total pivot berbeda dengan rumus',
            'Range sumber tidak mencakup semua baris',
            'Perbarui range sumber, dibahas di sub-bab 4.2',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membuat pivot dari tabel laporan yang sudah berisi subtotal',
            'Datanya sudah ada di sana',
            'Subtotal ikut dijumlah dan angkanya ganda',
          ],
          [
            'Langsung membuat pivot dari data kotor',
            'Pivot akan merapikannya',
            'Pivot mengelompokkan persis seperti datanya, termasuk kesalahannya',
          ],
          [
            'Menganggap pivot selalu terbaru',
            'Rumus selalu terbaru',
            'Di LibreOffice dan Excel tanpa Auto Refresh, pivot harus di-refresh',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling sering. Sumber pivot harus data mentah, satu baris satu transaksi, bukan tabel yang sudah direkap. Kalau yang tersedia hanya laporan berisi subtotal, buang dulu baris subtotalnya.',
      ),
      callout(
        'tip',
        'Tulis pertanyaannya dulu',
        'Sebelum membuka dialog pivot, tulis pertanyaannya dalam satu kalimat, lalu tandai kata setiap dan yang diukur. Susunan empat area hampir selalu langsung terlihat dari kalimat itu.',
      ),

      references(
        {
          label: 'Create a PivotTable to analyze worksheet data',
          href: 'https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data',
          source: 'Microsoft Support',
          note: 'Bentuk data dan rangkuman bawaan Sum atau Count',
        },
        {
          label: 'Create & use pivot tables',
          href: 'https://support.google.com/docs/answer/1272900',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Creating Pivot Tables',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/datapilot_createtable.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'membuat-pivottable',
    'Membuat PivotTable dan Mengatur Nilainya',
    12,
    'Membuat pivot table di ketiga aplikasi, mengganti rangkuman dari jumlah ke hitung atau rata-rata, memperbarui pivot setelah data berubah, menjaga range sumber, dan mengambil angka pivot dengan GETPIVOTDATA.',
    [
      p(
        'Bu Rina sudah tahu susunan pivot yang ia butuhkan. Sekarang ia membuatnya, lalu mengubah data di sheet Jual karena satu nota ternyata salah catat. Pivot tidak berubah. Ia menambahkan dua transaksi September di bawah data, menekan refresh, dan total pivot tetap sama. Dua kejadian ini adalah jebakan paling umum pivot di LibreOffice dan banyak versi Excel.',
      ),
      p(
        'Sub-bab ini membahas langkah membuat pivot di ketiga aplikasi, cara memilih rangkuman angka, lalu dua jebakan tadi. Semua hasilnya dibuat lewat layanan pivot LibreOffice yang sama dengan dialog Insert Pivot Table.',
      ),
      tabelJual,

      terms(
        {
          term: 'Summarize Values By (rangkuman)',
          meaning:
            'Fungsi yang dipakai untuk merangkum Values, seperti Sum, Count, Average, Max, atau Min. Dokumentasi Microsoft menyebut letaknya di Summarize Values By, dan nama field otomatis berubah menjadi seperti Sum of Total.',
        },
        {
          term: 'refresh',
          meaning:
            'Menghitung ulang pivot dari data sumber. Dokumentasi Microsoft menyebut pivot harus di-refresh setelah data ditambah, dengan shortcut `Alt+F5`. Bantuan LibreOffice menyebut **Data**, lalu **Pivot Table**, lalu **Refresh**. Bantuan Google menyebut pivot Google Sheets ikut diperbarui setiap kali sel sumbernya berubah.',
        },
        {
          term: 'Auto Refresh',
          meaning:
            'Fitur Excel versi baru yang memperbarui pivot sendiri saat data di workbook yang sama berubah. Dokumentasi Microsoft menyebut fitur ini saat ini baru tersedia untuk peserta program Microsoft 365 Insider, dan menyala secara bawaan untuk pivot baru dari data lokal.',
        },
        {
          term: 'source range (range sumber)',
          meaning:
            'Range data yang dibaca pivot. Range ini disimpan saat pivot dibuat, sehingga baris yang ditambahkan di luar range itu tidak ikut, walau sudah di-refresh.',
        },
        {
          term: 'GETPIVOTDATA',
          meaning:
            'Fungsi yang mengambil satu angka dari pivot berdasarkan nama field dan itemnya, dengan sintaks `GETPIVOTDATA(field_nilai;sel_pivot;field1;item1;...)`. Dokumentasi Microsoft menyebut hasilnya `#REF!` bila argumennya tidak menunjuk field yang terlihat.',
        },
      ),

      h2('1. Membuat pivot'),
      table(
        ['Aplikasi', 'Langkah'],
        [
          [
            'Excel',
            'Pilih sel di dalam data, **Insert**, lalu **PivotTable**, pilih New Worksheet atau Existing Worksheet, lalu centang atau seret field di panel PivotTable Fields',
          ],
          [
            'Google Sheets',
            'Pilih data, **Insert**, lalu **Pivot table**, lalu di panel samping klik Add di sebelah Rows, Columns, dan Values',
          ],
          [
            'LibreOffice Calc',
            'Letakkan kursor di dalam data, **Insert**, lalu **Pivot Table**, Current selection, OK, lalu seret tombol field ke area Row Fields, Column Fields, Data Fields, atau Filters',
          ],
        ],
        'Sumbernya dokumentasi Microsoft, bantuan Google, dan bantuan Creating Pivot Tables LibreOffice',
      ),
      p(
        'Dokumentasi Microsoft menyebut bahwa saat field dicentang, Excel menaruhnya di area bawaan, yaitu field bukan angka ke Rows, tanggal dan waktu ke Columns, dan angka ke Values. Kamu tetap bisa menyeretnya ke area lain. Di LibreOffice, field yang dijatuhkan ke Data Fields diberi keterangan rumus rangkumannya, dan mengklik dua kali tombol itu membuka dialog Data Field untuk menggantinya.',
      ),

      h2('2. Jumlah, hitung, dan rata-rata'),
      table(
        ['Susunan', 'Hasil'],
        [
          [
            'Menu di Rows, hitung Total',
            'Americano 2, Croissant 1, Es kopi aren 1, Kopi susu 2, Mocha 2, Teh tarik 2, total 10',
          ],
          [
            'Cabang di Rows, rata-rata Total',
            'Bandung 38250, Bogor 37333,3333333333, Depok 43000, total 39400',
          ],
          [
            'Cabang di Rows, Kategori di Columns, jumlah Total',
            'Bandung Kopi 153000. Bogor Kopi 44000, Makanan 20000, Teh 48000. Depok Kopi 105000, Teh 24000. Total per kategori 302000, 20000, 72000',
          ],
        ],
        'Dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Rata-rata Bandung 38250 sama dengan hasil `LET` di sub-bab 3.5, dan total 39400 adalah 394000 dibagi 10 transaksi. Rata-rata Bogor tampil dengan banyak angka desimal, karena pivot tidak membulatkan. Atur format angka pada area nilai, seperti di sub-bab 1.4 Spreadsheet Dasar. Susunan ketiga memperlihatkan sel kosong untuk kombinasi yang tidak ada, misalnya Bandung tidak menjual Makanan dan Teh di data ini. Kosong berarti tidak ada transaksi, bukan nol yang tercatat.',
      ),

      h2('3. Pivot tidak berubah sendiri'),
      table(
        ['Keadaan', 'Total Bandung di pivot', 'Total keseluruhan'],
        [
          ['Pivot baru dibuat', '153000', '394000'],
          ['Sel F2 diubah dari 54000 menjadi 64000', '153000', '394000'],
          ['Setelah refresh', '163000', '404000'],
        ],
        'Dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Setelah data sumber diubah, pivot masih menampilkan angka lama, dan baru berubah setelah refresh. Di Excel, dokumentasi Microsoft menyebut caranya Refresh di tab PivotTable Analyze atau `Alt+F5`, Refresh All untuk semua pivot sekaligus, dan pilihan Refresh data when opening the file supaya pivot diperbarui saat file dibuka.',
      ),
      table(
        ['Aplikasi', 'Pivot ikut berubah saat data berubah?'],
        [
          ['LibreOffice Calc', 'Tidak, harus di-refresh. Dibuktikan di 25.8.7 dan 24.2.7'],
          ['Excel versi lama', 'Tidak, menurut dokumentasi Microsoft'],
          [
            'Excel dengan Auto Refresh',
            'Ya, untuk data di workbook yang sama. Saat ini baru untuk peserta Microsoft 365 Insider',
          ],
          ['Google Sheets', 'Ya, menurut bantuan Google'],
        ],
        'Sumbernya percobaan di atas, dokumentasi Refresh PivotTable data Microsoft, dan bantuan Create and use pivot tables Google',
      ),
      p(
        'Karena tim sering memakai aplikasi dan versi yang berbeda, anggap saja pivot tidak berubah sendiri. Kebiasaan refresh sebelum menyimpan tidak merugikan di aplikasi yang sudah otomatis, tetapi menyelamatkan laporan di aplikasi yang belum.',
      ),
      p(
        'Ini berbeda dengan grafik di sub-bab 4.5, yang dalam percobaan langsung mengikuti perubahan sel. Untuk laporan yang dibuka orang lain, refresh pivot sebelum menyimpan atau mengirimnya.',
      ),

      h2('4. Range sumber tidak ikut membesar'),
      p(
        'Percobaan berikutnya membuat pivot dari range `A1:F11`, lalu mengetik dua transaksi September di baris 12 dan 13, tepat di bawah data. Setelah refresh, total tetap 394000. Range sumber yang tersimpan di pivot masih `A1:F11`, sehingga dua baris baru tidak pernah terbaca.',
      ),
      p(
        'Dokumentasi Microsoft menyarankan memakai tabel sebagai sumber pivot, karena baris yang ditambahkan ke tabel ikut terbaca saat refresh. Di LibreOffice, ingat temuan sub-bab 2.5 Spreadsheet Dasar, yaitu database range juga tidak membesar saat diketik di bawahnya. Cara yang terbukti untuk LibreOffice adalah membuat pivot dari range yang menyisakan baris kosong.',
      ),
      table(
        ['Keadaan', 'Isi pivot'],
        [
          [
            'Pivot dari `A1:F500`, data sampai baris 11',
            'Bandung 153000, Bogor 112000, Depok 129000, item (empty) tanpa angka, total 394000',
          ],
          [
            'Baris 12 diisi Bandung 36000, lalu refresh',
            'Bandung 189000, Bogor 112000, Depok 129000, item (empty), total 430000',
          ],
        ],
        'Dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris baru di dalam range ikut terbaca setelah refresh. Harganya, baris kosong di dalam range muncul sebagai item (empty) tanpa angka di bawah daftar cabang. Item itu tidak mengubah total, dan bisa disembunyikan dengan memfilter item pivot.',
      ),

      h2('5. Mengambil angka dengan GETPIVOTDATA'),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=GETPIVOTDATA("Total";H1;"Cabang";"Bandung")`', '153000'],
          ['`=GETPIVOTDATA("Total";H1)`', '394000'],
          ['`=GETPIVOTDATA("Total";H1;"Cabang";"Cianjur")`', '`#REF!`'],
          ['`=SUMIFS(F2:F11;B2:B11;"Bandung")`', '153000'],
        ],
        'Pivot berada di `H1`. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        '`GETPIVOTDATA` mengambil angka berdasarkan nama, bukan posisi sel. Kalau susunan pivot berubah dan Bandung pindah baris, rumusnya tetap benar. Merujuk sel pivot langsung, seperti `=I4`, akan mengambil apa pun yang kebetulan ada di sel itu. Dokumentasi Microsoft menyebut `#REF!` bila item tidak terlihat atau tidak ada, seperti Cianjur di atas. Baris terakhir adalah pemeriksa yang sama dengan sub-bab 4.1.',
      ),

      h2('6. Langkah demi langkah di LibreOffice dan Excel'),
      p(
        'Bagian 1 merangkum langkahnya dalam satu baris per aplikasi. Berikut versi lengkapnya, langkah demi langkah, untuk pivot jumlah Total per cabang. Langkah LibreOffice diambil dari bantuan Creating Pivot Tables, dan langkah Excel dari dokumentasi Create a PivotTable Microsoft.',
      ),
      steps(
        {
          title: 'LibreOffice, pilih sumber',
          body: 'Klik salah satu sel di dalam tabel Jual, lalu pilih **Insert**, **Pivot Table**. Dialog Select Source muncul. Pilih Current selection lalu OK.',
        },
        {
          title: 'LibreOffice, susun field',
          body: 'Dialog Pivot Table menampilkan judul kolom sebagai tombol. Seret tombol Cabang ke Row Fields dan tombol Total ke Data Fields. Tombol di Data Fields langsung diberi keterangan rumus rangkumannya.',
        },
        {
          title: 'LibreOffice, ganti rangkuman',
          body: 'Klik dua kali tombol Total di Data Fields untuk membuka dialog Data Field, lalu pilih Sum, Count, atau Average. Tekan OK di dialog Pivot Table untuk membuat pivotnya.',
        },
        {
          title: 'Excel, pilih sumber',
          body: 'Pilih sel di dalam data, lalu **Insert**, **PivotTable**. Di bagian Choose where you want the PivotTable report to be placed, pilih New Worksheet atau Existing Worksheet, lalu OK.',
        },
        {
          title: 'Excel, susun field',
          body: 'Di panel PivotTable Fields, centang Cabang dan Total. Menurut dokumentasi Microsoft, Cabang yang bukan angka masuk Rows dan Total yang berupa angka masuk Values. Seret ke area lain bila perlu.',
        },
        {
          title: 'Excel, ganti rangkuman dan format',
          body: 'Klik panah di kanan nama field di Values, pilih Value Field Settings, lalu ubah di Summarize Values By. Tombol Number Format di dialog yang sama mengubah format angka untuk seluruh field.',
        },
      ),
      p(
        'Dokumentasi Microsoft memberi satu saran yang sering terlewat. Mengganti rangkuman otomatis mengganti nama field, misalnya menjadi Sum of Total, jadi jangan mengganti nama field sebelum selesai menyusun pivot. Bila nama awalan itu mengganggu, dokumentasi yang sama menyarankan Find and Replace dengan `Ctrl+H` untuk mengganti teks Sum of di seluruh pivot.',
      ),
      p(
        'Menurut dokumentasi Microsoft, Number Format di dialog field mengubah format angka untuk seluruh field sekaligus, sehingga kamu tidak perlu memformat sel pivot satu per satu. Itulah cara merapikan rata-rata Bogor 37333,3333333333 di bagian 2.',
      ),

      h2('Coba sendiri'),
      table(
        ['Percobaan', 'Yang perlu diamati', 'Hasil yang benar'],
        [
          [
            'Buat pivot jumlah Total per cabang, lalu ubah F2 dari 54000 menjadi 64000',
            'Angka Bandung sebelum refresh',
            'Tetap 153000 di LibreOffice',
          ],
          ['Lanjutkan dengan refresh', 'Angka Bandung dan total', 'Bandung 163000, total 404000'],
          [
            'Tulis `=GETPIVOTDATA("Total";H1)` di sel kosong',
            'Hasilnya dibanding baris Total Result',
            'Sama, 394000 sebelum F2 diubah',
          ],
          [
            'Ketik transaksi baru di baris 12, di bawah range sumber `A1:F11`, lalu refresh',
            'Total pivot',
            'Tetap 394000, karena baris 12 di luar range',
          ],
        ],
        'Hasil dari percobaan LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Percobaan keempat adalah yang paling berharga, karena ia meniru kejadian nyata di awal sub-bab. Setelah melihatnya sendiri, kamu tidak akan lagi menganggap refresh sebagai jaminan bahwa semua data sudah terbaca. Refresh hanya membaca ulang range yang tersimpan, dan range itu tidak tahu ada baris baru di bawahnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Excel dan LibreOffice membuat pivot dari menu **Insert**, Google Sheets dari **Insert**, lalu **Pivot table**.',
        'Ganti rangkuman Values antara Sum, Count, dan Average sesuai pertanyaan, dan atur format angkanya.',
        'Di LibreOffice dan Excel versi lama, pivot tidak berubah sampai di-refresh. Auto Refresh Excel saat ini baru untuk peserta Microsoft 365 Insider, dan Google Sheets memperbaruinya sendiri.',
        'Range sumber tersimpan saat pivot dibuat. Baris di luar range tidak ikut walau sudah di-refresh, jadi pakai tabel di Excel atau range yang menyisakan baris kosong di LibreOffice.',
        'Pakai `GETPIVOTDATA` untuk mengambil angka pivot berdasarkan nama, bukan posisi sel.',
      ),

      h2('Studi kasus di project nyata'),
      steps(
        {
          title: 'Sisakan ruang di range sumber',
          body: 'Di LibreOffice, Bu Rina membuat pivot dari `A1:F500`, walau data baru sampai baris 11, lalu menyembunyikan item (empty). Transaksi baru yang diketik sampai baris 500 ikut terbaca setelah refresh.',
        },
        {
          title: 'Refresh sebelum dibagikan',
          body: 'Setiap Jumat, sebelum laporan dikirim, ia memilih pivot lalu **Data**, **Pivot Table**, **Refresh**.',
        },
        {
          title: 'Cocokkan satu angka',
          body: 'Di sebelah pivot ada `=GETPIVOTDATA("Total";H1)` dan `=SUM(Jual!F2:F2000)`. Keduanya harus sama. Kalau tidak, ada baris di luar range atau pivot belum di-refresh.',
        },
      ),
      p(
        'Pemeriksa di langkah ketiga sengaja memakai range yang jauh lebih panjang dari pivot, sampai baris 2000. Kalau suatu hari transaksi melewati baris 500, `SUM` ikut menghitungnya sedangkan pivot tidak, dan selisihnya langsung menunjukkan transaksi yang tidak terbaca. Untuk file induk di Excel, Bu Rina memakai tabel sebagai sumber, sesuai saran dokumentasi Microsoft.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        F2 diubah, pivot tidak di-refresh            ->  Bandung tetap 153000
        Dua baris diketik di bawah A1:F11, refresh   ->  total tetap 394000
        =GETPIVOTDATA("Total";H1;"Cabang";"Cianjur") ->  #REF!
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Angka pivot tidak berubah',
            'Belum di-refresh',
            '`Alt+F5` di Excel, Data Pivot Table Refresh di LibreOffice',
          ],
          [
            'Data baru tidak ikut walau sudah refresh',
            'Range sumber tidak mencakup baris baru',
            'Pakai tabel di Excel, atau range yang menyisakan baris kosong di LibreOffice',
          ],
          [
            'Item (empty) di daftar cabang',
            'Range sumber berisi baris kosong',
            'Itu wajar. Sembunyikan lewat filter item pivot',
          ],
          [
            '`#REF!` dari `GETPIVOTDATA`',
            'Item tidak ada atau tersaring',
            'Periksa ejaan item dan filter pivot',
          ],
          [
            'Rata-rata dengan banyak desimal',
            'Pivot tidak membulatkan',
            'Atur format angka area nilai',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Merujuk sel pivot dengan alamat seperti `=I4`',
            'Angkanya ada di sel itu',
            'Saat susunan pivot berubah, sel itu berisi angka lain',
          ],
          [
            'Mengetik angka langsung di dalam pivot',
            'Ingin memperbaiki satu angka',
            'Perbaikan harus di data sumber, lalu refresh',
          ],
          [
            'Menganggap refresh membaca baris baru',
            'Namanya refresh',
            'Refresh hanya membaca range sumber yang tersimpan',
          ],
        ],
      ),
      p(
        'Kesalahan kedua sering terjadi saat tenggat dekat. Pivot adalah hasil hitungan, sama seperti sel rumus. Memperbaiki hasilnya tanpa memperbaiki data berarti angka yang sama akan salah lagi di refresh berikutnya.',
      ),
      callout(
        'warning',
        'Refresh adalah bagian dari laporan',
        'Selama tim memakai LibreOffice atau Excel tanpa Auto Refresh, laporan berbasis pivot belum selesai sebelum di-refresh. Jadikan refresh langkah terakhir sebelum menyimpan, dan pasang satu pemeriksa total di sebelah pivot.',
      ),

      references(
        {
          label: 'Create a PivotTable to analyze worksheet data',
          href: 'https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data',
          source: 'Microsoft Support',
        },
        {
          label: 'Refresh PivotTable data',
          href: 'https://support.microsoft.com/en-us/excel/refresh-pivottable-data',
          source: 'Microsoft Support',
          note: 'Shortcut refresh, Refresh All, refresh saat file dibuka, dan Auto Refresh',
        },
        {
          label: 'GETPIVOTDATA function',
          href: 'https://support.microsoft.com/en-us/excel/functions/getpivotdata-function',
          source: 'Microsoft Support',
        },
        {
          label: 'Create & use pivot tables',
          href: 'https://support.google.com/docs/answer/1272900',
          source: 'Google Docs Editors Help',
          note: 'Pivot diperbarui saat sel sumber berubah',
        },
        {
          label: 'GETPIVOTDATA',
          href: 'https://support.google.com/docs/answer/6167538',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Creating Pivot Tables',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/datapilot_createtable.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Updating Pivot Tables',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/datapilot_updatetable.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'mengelompokkan-dan-persen',
    'Mengelompokkan dan Menampilkan Persen',
    11,
    'Mengelompokkan tanggal menjadi bulan di pivot table, menampilkan nilai sebagai persen dari total keseluruhan atau total baris, dan menaruh angka dan persennya berdampingan.',
    [
      p(
        'Pivot dengan Tanggal di Rows menampilkan satu baris untuk setiap hari. Untuk data setahun, itu 365 baris, terlalu rinci untuk laporan bulanan. Pemilik kedai juga lebih tertarik pada porsi daripada angka mentah, misalnya berapa persen omzet datang dari Bandung, dan berapa persen omzet Bogor datang dari teh.',
      ),
      p(
        'Dua kemampuan pivot menjawab kebutuhan itu, yaitu mengelompokkan item seperti tanggal menjadi bulan, dan menampilkan nilai sebagai persen dari sebuah total. Untuk contoh pengelompokan, sheet Jual ditambah dua transaksi September, yaitu Bandung 36000 pada 1 September dan Bogor 23000 pada 2 September.',
      ),

      terms(
        {
          term: 'grouping (pengelompokan)',
          meaning:
            'Menggabungkan beberapa item pivot menjadi satu kelompok, misalnya tanggal menjadi bulan atau angka menjadi rentang. Dokumentasi Microsoft menyebut tanggal bisa dikelompokkan menjadi kuartal dan bulan, dan angka dikelompokkan dengan interval yang kamu tentukan. Data sumbernya tidak berubah, hanya cara pivot menampilkannya.',
        },
        {
          term: 'Show Values As (tampilkan sebagai)',
          meaning:
            'Cara menampilkan angka Values, bukan sebagai angka mentah tetapi sebagai persen atau selisih. Excel menyebutnya Show Values As, LibreOffice menyebutnya Displayed value di dialog Data Field. Pilihan ini hanya mengubah cara angka ditampilkan. Angka 48000 untuk teh Bogor tetap 48000 di dalam pivot, dan yang berubah hanya pembagi yang dipakai untuk menampilkannya.',
        },
        {
          term: '% of Grand Total',
          meaning:
            'Setiap angka sebagai persen dari total keseluruhan pivot, dibaca persen dari total keseluruhan. Jumlah seluruh sel menjadi 100 persen. LibreOffice menyebutnya % of total. Di data Agustus, Bandung bernilai 38,83 persen karena 153000 dibagi 394000.',
        },
        {
          term: '% of Row Total',
          meaning:
            'Setiap angka sebagai persen dari total barisnya. Setiap baris berjumlah 100 persen, sehingga cocok untuk melihat komposisi di dalam setiap cabang. LibreOffice menyebutnya % of row. Pasangannya adalah % of Column Total, atau % of column di LibreOffice, yang membagi dengan total kolom sehingga setiap kolom berjumlah 100 persen.',
        },
      ),

      h2('1. Tanggal menjadi bulan'),
      table(
        ['Tanggal di Rows', 'Jumlah Total'],
        [
          ['01/08/26', '113000'],
          ['02/08/26', '124000'],
          ['03/08/26', '110000'],
          ['04/08/26', '47000'],
          ['01/09/26', '36000'],
          ['02/09/26', '23000'],
          ['Total Result', '453000'],
        ],
        'Tanpa pengelompokan. Dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      table(
        ['Bulan', 'Jumlah Total'],
        [
          ['Agu', '394000'],
          ['Sep', '59000'],
          ['Total Result', '453000'],
        ],
        'Field Tanggal dikelompokkan per bulan. Nama bulan mengikuti locale id-ID. Dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Agustus berjumlah 394000, sama dengan total sheet Jual sebelum ditambah, dan September 59000, yaitu 36000 ditambah 23000. Pengelompokan tidak mengubah total, hanya cara angka dibagi. Di LibreOffice, bantuan Grouping Pivot Tables menyebut langkahnya memilih sel di pivot, lalu **Data**, **Group and Outline**, **Group**, dan dialog pengelompokan tanggal muncul bila selnya berisi tanggal. Di Excel, dokumentasi Microsoft menyebut klik kanan nilai, lalu Group, isi Starting at dan Ending at, lalu pilih periode di By.',
      ),
      p(
        'Pengelompokan hanya bekerja bila kolom tanggal benar-benar berisi tanggal. Teks seperti 08/17/2026 dari sub-bab 4.4 Spreadsheet Dasar tidak bisa dikelompokkan, karena bagi pivot itu hanya teks. Ini satu alasan lagi untuk mengubah teks tanggal sebelum membuat pivot.',
      ),

      h2('2. Persen dari total keseluruhan'),
      table(
        ['Cabang', 'Jumlah Total sebagai % of total'],
        [
          ['Bandung', '38,83%'],
          ['Bogor', '28,43%'],
          ['Depok', '32,74%'],
          ['Total Result', '100,00%'],
        ],
        'Data Agustus saja. Dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        '38,83 persen adalah 153000 dibagi 394000. Pivot menghitung persennya sendiri dari angka yang sama dengan sub-bab 4.2. Dokumentasi Microsoft menyebut langkahnya klik kanan value field, lalu Show Values As, lalu % of Grand Total. Di LibreOffice, klik dua kali field di Data Fields, tekan tombol More sampai bagian Displayed value muncul, lalu pilih Type % of total.',
      ),

      h2('3. Persen dari total baris'),
      table(
        ['Cabang', 'Kopi', 'Makanan', 'Teh', 'Total'],
        [
          ['Bandung', '100,00%', '', '', '100,00%'],
          ['Bogor', '39,29%', '17,86%', '42,86%', '100,00%'],
          ['Depok', '81,40%', '', '18,60%', '100,00%'],
          ['Total Result', '76,65%', '5,08%', '18,27%', '100,00%'],
        ],
        'Cabang di Rows, Kategori di Columns, jumlah Total sebagai % of row. Dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Setiap baris berjumlah 100 persen. Tabel ini menjawab pertanyaan pemilik kedai. Di Bogor, teh menyumbang 42,86 persen omzet, lebih besar dari kopi, sedangkan di Depok kopi menyumbang 81,40 persen. Angka mentah di sub-bab 4.2, yaitu teh Bogor 48000 dan kopi Bogor 44000, menunjukkan hal yang sama, tetapi persen membuat perbandingan antarcabang yang ukurannya berbeda menjadi adil.',
      ),

      h2('4. Angka dan persen berdampingan'),
      p(
        'Persen sering lebih berguna bila angkanya tetap terlihat. Dokumentasi Microsoft menjelaskan caranya, yaitu menambahkan field yang sama ke area Values untuk kedua kalinya, lalu mengubah hanya salinan kedua menjadi % of Grand Total. Hasilnya dua kolom, angka dan persennya. Cara ini tidak diuji di sini, tetapi kedua kolomnya masing-masing sama dengan tabel di sub-bab 4.2 dan bagian 2 di atas.',
      ),

      h2('5. Persen dari total kolom'),
      p(
        'Selain persen dari total keseluruhan dan dari total baris, ada jenis ketiga, yaitu persen dari total kolom. Bantuan LibreOffice menyebut % of column sama seperti % of row, tetapi memakai total kolom hasil tersebut. Dengan Kategori di Columns, setiap kolom kategori berjumlah 100 persen, sehingga tabel menjawab pertanyaan yang berbeda lagi.',
      ),
      table(
        ['Cabang', 'Kopi', 'Makanan', 'Teh', 'Total'],
        [
          ['Bandung', '50,66%', '', '', '38,83%'],
          ['Bogor', '14,57%', '100,00%', '66,67%', '28,43%'],
          ['Depok', '34,77%', '', '33,33%', '32,74%'],
          ['Total Result', '100,00%', '100,00%', '100,00%', '100,00%'],
        ],
        'Cabang di Rows, Kategori di Columns, jumlah Total sebagai % of column. Dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Tabel ini menjawab pertanyaan dari mana omzet setiap kategori datang. Separuh omzet kopi, tepatnya 50,66 persen, datang dari Bandung. Seluruh omzet makanan datang dari Bogor, karena hanya Bogor yang menjual Croissant di data ini. Kolom paling kanan sama persis dengan tabel % of total di bagian 2, karena total kolom terakhir adalah total keseluruhan.',
      ),

      h2('6. Menghitung ulang persen dengan tangan'),
      p(
        'Persen dari pivot kadang terasa seperti kotak hitam. Cara terbaik memercayainya adalah menghitung ulang satu angka dengan tangan, memakai angka mentah di sub-bab 4.2. Berikut tiga jenis persen untuk sel Bogor Teh, yang angka mentahnya 48000.',
      ),
      table(
        ['Jenis', 'Pembagi', 'Hitungan', 'Hasil'],
        [
          [
            '% of total',
            'Total keseluruhan 394000',
            '48000 dibagi 394000',
            '12,18%, dihitung dengan tangan karena pivot % of total di bagian 2 hanya per cabang',
          ],
          ['% of row', 'Total Bogor 112000', '48000 dibagi 112000', '42,86%'],
          ['% of column', 'Total Teh 72000', '48000 dibagi 72000', '66,67%'],
        ],
        'Pembagi dari pivot jumlah Total di sub-bab 4.2. Hasil pivot dari percobaan LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Angka mentahnya sama, tetapi ketiga persen berbeda karena pembaginya berbeda. Inilah alasan setiap tabel persen di laporan perlu keterangan jenisnya. Tulisan 66,67 persen tanpa keterangan bisa dibaca sebagai dua pertiga omzet Bogor, padahal artinya dua pertiga omzet teh.',
      ),

      h2('7. Langkah demi langkah mengelompokkan tanggal'),
      steps(
        {
          title: 'LibreOffice, kelompokkan tanggal',
          body: 'Pilih salah satu sel tanggal di pivot, lalu **Data**, **Group and Outline**, **Group**. Bantuan LibreOffice menyebut dialog pengelompokan tanggal muncul bila sel yang dipilih berisi tanggal.',
        },
        {
          title: 'LibreOffice, batalkan pengelompokan',
          body: 'Klik di dalam kelompok, lalu **Data**, **Group and Outline**, **Ungroup**.',
        },
        {
          title: 'Excel, kelompokkan tanggal',
          body: 'Klik kanan sebuah nilai tanggal di pivot, pilih Group, centang Starting at dan Ending at, lalu pilih periode di By, misalnya Months. Klik kanan item lalu Ungroup untuk membatalkan.',
        },
      ),

      h2('8. Mengelompokkan angka menjadi rentang'),
      p(
        'Pengelompokan tidak hanya untuk tanggal. Pemilik kedai ingin tahu berapa transaksi yang bernilai kecil, sedang, dan besar. Menaruh Total di Rows tanpa pengelompokan menghasilkan sepuluh baris, satu untuk setiap nilai yang berbeda, dari 15000 sampai 90000. Itu sama sekali tidak menjawab pertanyaan. Dengan pengelompokan angka per 25000, pivot menyusun rentang sendiri.',
      ),
      table(
        ['Rentang Total', 'Banyaknya transaksi'],
        [
          ['0-24999', '4'],
          ['25000-49999', '4'],
          ['50000-74999', '1'],
          ['75000-99999', '1'],
          ['Total Result', '10'],
        ],
        'Total di Rows dikelompokkan mulai 0 sampai 99999 dengan langkah 25000, Menu di Values dengan rangkuman Count. Dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Hasilnya bisa dicocokkan dengan tabel Jual. Empat transaksi di bawah 25000 adalah 15000, 20000, 23000, dan 24000. Empat berikutnya adalah 30000, 44000, 46000, dan 48000. Sisanya 54000 dan 90000, masing-masing di rentangnya sendiri. Bantuan LibreOffice menyebut dialog pengelompokan angka muncul bila sel yang dipilih berisi angka, dan dokumentasi Microsoft menyebut untuk field angka kamu mengisi angka yang menjadi interval setiap kelompok.',
      ),
      p(
        'Perhatikan bahwa Values di sini menghitung kolom Menu, bukan kolom Total. Kolom Total sudah dipakai sebagai pengelompok di Rows, dan yang ingin diketahui adalah banyaknya transaksi di setiap rentang. Menghitung kolom mana pun yang selalu terisi di setiap baris memberi jawaban yang sama, dan Menu dipilih karena tidak pernah kosong.',
      ),

      h2('Coba sendiri'),
      table(
        ['Soal', 'Jawaban'],
        [
          [
            'Berapa persen omzet Depok yang datang dari kopi',
            '81,40%, dari tabel % of row. Hitungannya 105000 dibagi 129000',
          ],
          [
            'Dari omzet teh, berapa persen datang dari Bogor',
            '66,67%, dari tabel % of column. Hitungannya 48000 dibagi 72000',
          ],
          [
            'Setelah dua transaksi September ditambahkan, berapa omzet September',
            '59000, dari pivot yang dikelompokkan per bulan',
          ],
          [
            'Kenapa kolom Total di tabel % of column sama dengan tabel % of total',
            'Karena total kolom terakhir adalah total keseluruhan 394000',
          ],
        ],
        'Semua angka dari pivot yang dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Soal pertama dan kedua memakai angka 48000 dan 105000 dari sub-bab 4.2, tetapi pembaginya berbeda. Kalau jawabanmu tertukar, kembali ke bagian 6 dan tanyakan pada dirimu, persen ini bagian dari apa. Omzet Depok atau omzet teh. Jawaban atas pertanyaan itu langsung menunjukkan jenis persen yang benar.',
      ),

      h2('Rangkuman'),
      ul(
        'Pengelompokan menggabungkan item pivot, misalnya tanggal menjadi bulan, tanpa mengubah total.',
        'Pengelompokan tanggal hanya bekerja untuk tanggal sungguhan, bukan teks tanggal.',
        '% of Grand Total memperlihatkan porsi setiap item dari total keseluruhan.',
        '% of Row Total memperlihatkan komposisi di dalam setiap baris, sehingga cabang besar dan kecil bisa dibandingkan.',
        'Tambahkan field yang sama dua kali ke Values untuk menampilkan angka dan persen berdampingan.',
      ),

      h2('Studi kasus di project nyata'),
      table(
        ['Pertanyaan pemilik', 'Susunan pivot', 'Jawaban dari data contoh'],
        [
          [
            'Omzet per bulan',
            'Tanggal dikelompokkan per bulan di Rows, jumlah Total',
            'Agustus 394000, September sementara 59000',
          ],
          [
            'Cabang mana yang paling besar porsinya',
            'Cabang di Rows, Total sebagai % of total',
            'Bandung 38,83 persen',
          ],
          [
            'Di cabang mana teh paling penting',
            'Cabang di Rows, Kategori di Columns, % of row',
            'Bogor, 42,86 persen',
          ],
        ],
        'Angka dari pivot yang dibuat di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Bu Rina menambahkan catatan di bawah tabel pertama bahwa September baru berisi dua hari. Persen dan perbandingan per bulan menyesatkan bila salah satu bulan belum lengkap, dan pivot tidak tahu itu. Pemeriksaan semacam ini adalah tugas orang yang membaca laporan, bukan tugas aplikasi.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Dialog pengelompokan tanggal tidak muncul',
            'Kolom tanggal berisi teks',
            'Ubah teks menjadi tanggal, lalu refresh',
          ],
          [
            'Persen tidak berjumlah 100',
            'Jenis persen yang dipilih bukan yang dimaksud',
            'Bedakan % of total, % of row, dan % of column',
          ],
          [
            'Sel kosong di tabel persen',
            'Kombinasi tidak punya transaksi',
            'Itu benar. Kosong bukan nol persen',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan persen bulan yang belum lengkap',
            'Persennya terlihat pasti',
            'Bulan berjalan selalu tampak kecil',
          ],
          [
            'Menghitung persen manual di samping pivot dengan alamat sel',
            'Rumusnya sederhana',
            'Saat susunan pivot berubah, alamatnya menunjuk sel lain',
          ],
          [
            'Memakai % of total untuk membandingkan komposisi antarcabang',
            'Semua persen terlihat',
            'Cabang besar mendominasi. Untuk komposisi, pakai % of row',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir adalah soal memilih pertanyaan yang tepat. % of total menjawab siapa yang paling besar. % of row menjawab dari apa saja setiap baris terdiri. Pertanyaannya berbeda, jadi pilihan persennya juga berbeda.',
      ),
      callout(
        'tip',
        'Persen di pivot, bukan di rumus samping',
        'Pakai Show Values As atau Displayed value untuk persen. Pivot menghitungnya ulang setiap kali susunan berubah, sedangkan rumus di samping pivot tidak tahu bahwa susunannya berubah.',
      ),

      references(
        {
          label: 'Group or ungroup data in a PivotTable',
          href: 'https://support.microsoft.com/en-us/excel/get-started/group-or-ungroup-data-in-a-pivottable',
          source: 'Microsoft Support',
        },
        {
          label: 'Show different calculations in PivotTable value fields',
          href: 'https://support.microsoft.com/en-us/excel/show-different-calculations-in-pivottable-value-fields',
          source: 'Microsoft Support',
          note: 'Termasuk menambahkan field yang sama dua kali',
        },
        {
          label: 'Create & use pivot tables',
          href: 'https://support.google.com/docs/answer/1272900',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Grouping Pivot Tables',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/datapilot_grouping.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Data field',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/12090105.html',
          source: 'LibreOffice Help',
          note: 'Bagian Displayed value',
        },
      ),
    ],
  ),
  written(
    'memilih-grafik',
    'Memilih Jenis Grafik',
    11,
    'Memilih grafik berdasarkan pertanyaan yang ingin dijawab, kolom dan batang untuk membandingkan, garis untuk perubahan dari waktu ke waktu, pai untuk porsi dengan syarat yang ketat, dan scatter untuk hubungan dua angka.',
    [
      p(
        'Bu Rina membuat grafik pai untuk omzet harian Agustus, dan pemilik kedai bingung membacanya. Empat irisan untuk empat hari tidak menjawab pertanyaan apakah penjualan naik atau turun. Grafiknya benar secara teknis, tetapi jenisnya salah untuk pertanyaannya.',
      ),
      p(
        'Memilih grafik bukan soal selera, tetapi soal pertanyaan. Dokumentasi Microsoft dan Google mengaitkan setiap jenis grafik dengan jenis pertanyaan tertentu. Sub-bab ini merangkum jenis yang paling sering dipakai, dengan data Kopi Pagi dari sub-bab sebelumnya. Sub-bab ini tidak memuat percobaan, karena tampilan grafik tidak bisa dibuktikan dengan angka, dan semua anjuran diambil dari dokumentasi resmi.',
      ),

      terms(
        {
          term: 'data series (seri data)',
          meaning:
            'Sekumpulan nilai yang digambar bersama, misalnya omzet per cabang. Grafik bisa punya satu seri atau beberapa seri, misalnya omzet Agustus dan September berdampingan. Nama seri biasanya diambil dari judul kolom angkanya, seperti Omzet di percobaan sub-bab 4.5, dan nama itulah yang tampil di legend.',
        },
        {
          term: 'category (kategori)',
          meaning:
            'Label di sumbu horizontal grafik kolom atau garis, seperti nama cabang atau tanggal. Dokumentasi Microsoft menyebut grafik kolom biasanya menaruh kategori di sumbu horizontal dan nilai di sumbu vertikal, sedangkan grafik batang membaliknya, kategori di sumbu vertikal dan nilai di sumbu horizontal. Kategori biasanya diambil dari kolom pertama range data, seperti Bandung, Bogor, dan Depok di percobaan sub-bab 4.5.',
        },
        {
          term: 'axis (sumbu)',
          meaning:
            'Garis acuan grafik, dari bahasa Inggris axis yang dibaca "ek-sis". Sumbu nilai menunjukkan besar angka dengan skala seperti 0, 50000, 100000, sedangkan sumbu kategori menunjukkan labelnya. Dokumentasi Microsoft menyebut grafik kolom tiga dimensi punya sumbu ketiga, yaitu sumbu kedalaman, yang jarang dibutuhkan laporan biasa.',
        },
        {
          term: 'legend (keterangan)',
          meaning:
            'Kotak yang menjelaskan warna setiap seri, dibaca "le-jen". Untuk grafik satu seri, legend sering tidak perlu, karena judul grafik sudah menyebut seri itu. Untuk grafik kolom berkelompok Agustus dan September, legend justru wajib, karena tanpa itu pembaca tidak tahu kolom mana bulan yang mana.',
        },
        {
          term: 'scatter chart (grafik sebar)',
          meaning:
            'Grafik berisi titik-titik, dibaca "ske-ter". Bantuan Google menyebutnya menampilkan koordinat angka di sumbu horizontal dan vertikal untuk mencari tren dan pola antara dua variabel. Berbeda dengan grafik garis, kedua sumbunya berisi angka, misalnya banyaknya transaksi di sumbu horizontal dan omzet di sumbu vertikal.',
        },
      ),

      h2('1. Pertanyaan menentukan grafik'),
      table(
        ['Pertanyaan', 'Grafik', 'Yang ditulis dokumentasi'],
        [
          [
            'Cabang mana yang omzetnya terbesar',
            'Kolom atau batang',
            'Microsoft menyebut grafik batang menggambarkan perbandingan antaritem. Google menyebut grafik kolom untuk satu atau beberapa kategori data',
          ],
          [
            'Apakah penjualan naik dari hari ke hari',
            'Garis',
            'Microsoft menyebut grafik garis bisa menunjukkan tren dari waktu ke waktu. Google menyebut grafik garis untuk tren selama suatu periode',
          ],
          [
            'Berapa porsi setiap cabang dari total',
            'Pai, dengan syarat',
            'Microsoft dan Google menyebut grafik pai untuk proporsi dari keseluruhan',
          ],
          [
            'Apakah jumlah gelas berhubungan dengan total',
            'Scatter',
            'Google menyebut scatter untuk melihat tren dan pola antara dua variabel',
          ],
          [
            'Bagaimana komposisi setiap cabang',
            'Kolom bertumpuk 100 persen',
            'Microsoft menyebut batang bertumpuk 100 persen membandingkan persen sumbangan setiap nilai',
          ],
        ],
        'Diringkas dari dokumentasi Available chart types Microsoft dan Types of charts Google',
      ),
      p(
        'Kesalahan di awal sub-bab langsung terjawab. Omzet harian adalah pertanyaan tren, jadi grafik garis atau kolom berurutan tanggal yang tepat, bukan pai. Pai menjawab pertanyaan porsi, yang tidak ditanyakan pemilik kedai.',
      ),

      h2('2. Syarat grafik pai'),
      table(
        ['Syarat menurut dokumentasi Microsoft', 'Rekap cabang Agustus memenuhi?'],
        [
          ['Hanya satu seri data', 'Ya, hanya omzet'],
          ['Tidak ada nilai negatif', 'Ya'],
          ['Hampir tidak ada nilai nol', 'Ya'],
          [
            'Tidak lebih dari tujuh kategori, dan semuanya bagian dari keseluruhan',
            'Ya, tiga cabang yang bersama membentuk 394000',
          ],
        ],
        'Syarat dari dokumentasi Available chart types Microsoft. Data dari sub-bab 4.3',
      ),
      p(
        'Rekap tiga cabang memenuhi keempat syarat, sehingga grafik pai untuk porsi 38,83, 28,43, dan 32,74 persen sah. Omzet harian tidak cocok, bukan karena melanggar syarat itu, tetapi karena pertanyaannya bukan porsi. Data per menu dengan banyak jenis juga mudah melewati batas tujuh kategori. Bila ragu, grafik batang yang diurutkan dari besar ke kecil hampir selalu lebih mudah dibaca daripada pai.',
      ),

      h2('3. Satu seri atau beberapa'),
      p(
        'Untuk membandingkan Agustus dan September per cabang, grafik kolom berkelompok menaruh dua kolom berdampingan untuk setiap cabang. Dokumentasi Microsoft menyebut grafik garis bekerja paling baik dengan beberapa seri, dan bila hanya ada satu seri, menyarankan mempertimbangkan scatter. Untuk komposisi kategori di setiap cabang seperti tabel % of row di sub-bab 4.3, kolom bertumpuk 100 persen memperlihatkan bahwa teh mendominasi Bogor.',
      ),

      h2('4. Kapan batang lebih baik dari kolom'),
      p(
        'Grafik kolom dan grafik batang menampilkan data yang sama, bedanya hanya arah. Kolom berdiri tegak, batang berbaring mendatar. Dokumentasi Microsoft menyebut dua keadaan saat grafik batang lebih tepat, yaitu saat label sumbunya panjang, dan saat nilai yang ditampilkan berupa durasi.',
      ),
      p(
        'Keadaan pertama sangat sering di data kedai. Nama menu seperti Es kopi aren atau nama cabang yang panjang akan miring atau terpotong di bawah grafik kolom, karena ruang di bawah setiap kolom sempit. Di grafik batang, label ditulis mendatar di kiri setiap batang dengan ruang yang lebih lega. Untuk rekap enam menu dari sub-bab 4.2, grafik batang yang diurutkan dari menu paling laku jauh lebih mudah dibaca daripada grafik kolom.',
      ),

      h2('5. Garis dan area untuk data berurutan'),
      p(
        'Dokumentasi Microsoft menyebut grafik garis menyebar data kategori secara merata di sumbu horizontal, sehingga cocok untuk data dengan jarak yang sama seperti bulan, kuartal, atau tahun buku. Dokumentasi yang sama menyebut grafik garis dengan atau tanpa penanda cocok bila datanya banyak dan urutannya penting, dan menyarankan garis tanpa penanda bila kategorinya banyak.',
      ),
      table(
        ['Jenis', 'Yang ditulis dokumentasi Microsoft', 'Artinya untuk laporan kedai'],
        [
          [
            'Garis bertumpuk',
            'Menjumlahkan data, yang mungkin bukan hasil yang kamu inginkan, dan tumpukannya sulit terlihat',
            'Hindari untuk omzet tiga cabang, pembaca mengira garis teratas adalah satu cabang',
          ],
          [
            'Area',
            'Sebaiknya pertimbangkan garis, karena seri satu bisa tersembunyi di belakang seri lain',
            'Pakai garis biasa untuk membandingkan cabang dari hari ke hari',
          ],
          [
            'Kolom bertumpuk',
            'Untuk beberapa seri saat kamu ingin menekankan totalnya',
            'Omzet harian dengan setiap cabang sebagai potongan kolom',
          ],
          [
            'Kolom bertumpuk 100 persen',
            'Untuk dua seri atau lebih saat ingin menekankan sumbangan ke keseluruhan, terutama bila totalnya sama untuk setiap kategori',
            'Komposisi kategori per cabang dari tabel % of row',
          ],
        ],
        'Diringkas dari dokumentasi Available chart types Microsoft',
      ),

      h2('6. Langkah demi langkah memilih grafik'),
      steps(
        {
          title: 'Tulis pertanyaannya',
          body: 'Misalnya, cabang mana yang paling besar omzetnya bulan ini. Seperti pivot, grafik dimulai dari pertanyaan.',
        },
        {
          title: 'Kenali jenis pertanyaannya',
          body: 'Membandingkan item, melihat perubahan dari waktu ke waktu, melihat porsi, atau melihat hubungan dua angka. Pertanyaan contoh adalah perbandingan item.',
        },
        {
          title: 'Pilih keluarga grafik',
          body: 'Perbandingan memakai kolom atau batang, perubahan waktu memakai garis, porsi memakai pai dengan syarat di bagian 2, hubungan dua angka memakai scatter.',
        },
        {
          title: 'Periksa labelnya',
          body: 'Label pendek seperti Bandung, Bogor, dan Depok cocok untuk kolom. Label panjang lebih baik memakai batang.',
        },
        {
          title: 'Periksa banyaknya seri',
          body: 'Satu seri cukup memakai kolom biasa. Beberapa seri yang dibandingkan memakai kolom berkelompok, dan komposisi memakai kolom bertumpuk 100 persen.',
        },
      ),
      p(
        'Bantuan Google memberi pilihan tambahan yang berguna untuk kasus khusus. Grafik histogram menunjukkan sebaran data ke dalam kelompok nilai, misalnya berapa transaksi yang bernilai antara 10000 dan 20000. Grafik combo menampilkan setiap seri dengan bentuk berbeda, misalnya omzet sebagai kolom dan jumlah transaksi sebagai garis. Keduanya jarang dibutuhkan laporan sederhana, tetapi baik untuk diketahui namanya.',
      ),

      h2('7. Satu data, tiga tampilan'),
      p(
        'Untuk melatih mata, bayangkan rekap omzet cabang Agustus, yaitu Bandung 153000, Depok 129000, dan Bogor 112000, digambar dengan tiga cara. Datanya sama persis, tetapi setiap grafik menonjolkan hal yang berbeda.',
      ),
      table(
        ['Grafik', 'Yang paling cepat terlihat', 'Yang sulit terlihat'],
        [
          [
            'Kolom diurutkan',
            'Urutan cabang dan selisih tinggi kolom',
            'Porsi dari total, kecuali angkanya ditulis',
          ],
          [
            'Batang diurutkan',
            'Sama dengan kolom, dengan label yang lebih lega',
            'Sama, porsi dari total',
          ],
          [
            'Pai',
            'Bahwa ketiga cabang membentuk satu keseluruhan',
            'Selisih Depok dan Bogor yang hanya 17000',
          ],
        ],
        'Perbandingan tampilan untuk rekap tiga cabang di sub-bab 4.3',
      ),
      p(
        'Baris terakhir adalah alasan grafik pai sering dihindari walau syaratnya terpenuhi. Irisan 32,74 persen untuk Depok dan 28,43 persen untuk Bogor tampak hampir sama besar, sehingga pembaca sulit menebak mana yang lebih besar tanpa label. Di grafik kolom, perbedaan tinggi yang sama langsung terlihat karena semua kolom berdiri di garis dasar yang sama. Kalau pesan utamanya adalah urutan, pakai kolom atau batang. Kalau pesan utamanya adalah bagian dari satu keseluruhan, pai boleh dipakai, dengan persen ditulis di setiap irisan.',
      ),

      h2('Coba sendiri'),
      table(
        ['Pertanyaan pemilik kedai', 'Grafik yang tepat', 'Alasannya'],
        [
          [
            'Menu mana yang paling sering terjual bulan ini',
            'Batang, diurutkan dari terbanyak',
            'Perbandingan item dengan label menu yang panjang',
          ],
          [
            'Bagaimana omzet bergerak dari hari ke hari selama Agustus',
            'Garis',
            'Perubahan dari waktu ke waktu dengan jarak hari yang sama',
          ],
          [
            'Berapa porsi setiap cabang dari omzet Agustus',
            'Pai atau kolom yang diurutkan',
            'Satu seri, tanpa negatif, tiga bagian dari keseluruhan',
          ],
          [
            'Apakah cabang dengan lebih banyak transaksi juga punya omzet lebih besar',
            'Scatter',
            'Hubungan dua angka, banyaknya transaksi dan omzet',
          ],
          [
            'Dari apa saja omzet setiap cabang terdiri',
            'Kolom bertumpuk 100 persen',
            'Komposisi, sama dengan tabel % of row di sub-bab 4.3',
          ],
        ],
        'Alasan mengikuti dokumentasi Available chart types Microsoft dan Types of charts Google',
      ),
      p(
        'Pertanyaan ketiga punya dua jawaban yang sama-sama sah. Pai memenuhi semua syarat dokumentasi Microsoft untuk data ini, tetapi kolom yang diurutkan juga menjawabnya dan lebih mudah dibandingkan. Ketika dua pilihan sama-sama benar, pilih yang paling mudah dibaca oleh orang yang akan menerima laporannya.',
      ),

      h2('Rangkuman'),
      ul(
        'Pilih grafik dari pertanyaannya, bukan dari tampilannya.',
        'Kolom dan batang untuk membandingkan item, garis untuk tren waktu, pai untuk porsi, scatter untuk hubungan dua angka.',
        'Pai hanya untuk satu seri, tanpa nilai negatif, hampir tanpa nol, dan paling banyak tujuh bagian.',
        'Kolom bertumpuk 100 persen untuk komposisi setiap kategori.',
        'Bila ragu, grafik batang yang diurutkan dari besar ke kecil biasanya paling mudah dibaca.',
      ),

      h2('Studi kasus di project nyata'),
      table(
        ['Bagian laporan', 'Grafik', 'Data'],
        [
          [
            'Omzet per cabang',
            'Kolom, diurutkan dari terbesar',
            'Rekap cabang 153000, 129000, 112000',
          ],
          ['Tren omzet harian', 'Garis', 'Pivot Tanggal tanpa dikelompokkan'],
          ['Komposisi kategori per cabang', 'Kolom bertumpuk 100 persen', 'Pivot % of row'],
        ],
        'Rencana grafik laporan bulanan Bu Rina',
      ),
      p(
        'Ia sengaja tidak memakai pai sama sekali. Porsi cabang sudah tampak jelas dari grafik kolom yang diurutkan, dan angka persen ditulis di tabel di bawahnya. Satu jenis pertanyaan, satu grafik, dan pembaca tidak perlu menebak maksudnya.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Pembaca bingung membaca grafik',
            'Jenis grafik tidak cocok dengan pertanyaan',
            'Pilih ulang dari tabel di bagian 1',
          ],
          [
            'Pai dengan banyak irisan tipis',
            'Terlalu banyak kategori',
            'Pakai batang, atau gabungkan item kecil menjadi Lainnya',
          ],
          [
            'Garis naik turun tanpa arti',
            'Kategori bukan urutan waktu',
            'Pakai kolom untuk kategori yang tidak berurutan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai pai untuk data per waktu',
            'Pai terlihat menarik',
            'Tren tidak terbaca dari irisan',
          ],
          [
            'Memakai garis untuk nama cabang',
            'Garis menghubungkan titik',
            'Garis menyiratkan urutan yang tidak ada',
          ],
          [
            'Memakai efek tiga dimensi',
            'Terlihat lebih menarik',
            'Perspektif membuat ukuran sulit dibandingkan',
          ],
        ],
      ),
      p(
        'Efek tiga dimensi tersedia di ketiga aplikasi, tetapi dokumentasi Microsoft sendiri menjelaskan bahwa grafik kolom tiga dimensi memakai tiga sumbu. Sumbu tambahan itu jarang membawa informasi untuk data dua dimensi seperti omzet per cabang, dan membuat tinggi kolom sulit dibandingkan.',
      ),
      callout(
        'tip',
        'Mulai dari grafik kolom',
        'Bila tidak yakin, mulai dari grafik kolom. Ia paling sedikit syaratnya dan paling mudah dibaca, lalu ganti hanya bila pertanyaannya jelas butuh garis, pai, atau scatter.',
      ),

      references(
        {
          label: 'Available chart types in Office',
          href: 'https://support.microsoft.com/en-us/excel/available-chart-types-in-office',
          source: 'Microsoft Support',
          note: 'Termasuk syarat grafik pai',
        },
        {
          label: 'Types of charts & graphs in Google Sheets',
          href: 'https://support.google.com/docs/answer/190718',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Choosing a Chart Type',
          href: 'https://help.libreoffice.org/latest/en-US/text/schart/01/choose_chart_type.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'membuat-grafik',
    'Membuat dan Merapikan Grafik',
    11,
    'Membuat grafik dari range data di ketiga aplikasi, memberi judul dan label yang menjelaskan, mengubah jenis dan range data, dan memahami bahwa grafik ikut berubah saat selnya berubah.',
    [
      p(
        'Grafik pertama Bu Rina berjudul Chart 1, sumbu nilainya tanpa keterangan, dan legend-nya hanya berisi kata Omzet. Pemilik kedai harus bertanya grafik itu tentang apa, bulan apa, dan dalam satuan apa. Grafik yang perlu dijelaskan dengan lisan belum selesai dibuat.',
      ),
      p(
        'Sub-bab ini membahas langkah membuat grafik di ketiga aplikasi, merapikannya supaya bisa dibaca tanpa penjelasan, dan satu sifat penting yang dibuktikan dengan percobaan, yaitu grafik terhubung dengan sel datanya.',
      ),

      terms(
        {
          term: 'chart wizard dan chart editor',
          meaning:
            'Alat pembuat grafik. Wizard berarti penuntun langkah demi langkah, dibaca "wi-zerd", dan editor berarti penyunting. Bantuan LibreOffice menyebut Chart Wizard dengan halaman pertama untuk memilih jenis grafik. Bantuan Google menyebut panel Chart editor di sisi kanan, dengan tab Setup untuk jenis dan data, yang terbuka saat grafik diklik dua kali.',
        },
        {
          term: 'Recommended Charts',
          meaning:
            'Fitur Excel yang menyarankan grafik berdasarkan data yang dipilih. Dokumentasi Microsoft menyebut letaknya **Insert**, lalu **Recommended Charts**, dan setiap saran bisa dilihat pratinjaunya sebelum dipilih. Saran itu titik awal, bukan keputusan. Tetap periksa jenisnya dengan pertanyaan di sub-bab 4.4.',
        },
        {
          term: 'chart title (judul grafik)',
          meaning:
            'Judul yang tampil di atas grafik. Judul yang baik menyebut apa, di mana, dan kapan, seperti Omzet per Cabang Agustus 2026. Judul bawaan seperti Chart 1 atau nama seri saja tidak menjelaskan apa pun kepada pembaca yang tidak ikut membuat grafiknya.',
        },
        {
          term: 'data range (range data)',
          meaning:
            'Range sel yang digambar grafik. Bantuan Google menyebutnya kumpulan sel yang ingin dimasukkan ke grafik, dan bisa diubah setelah grafik dibuat. Di percobaan sub-bab ini, range datanya `A1:B4`, yaitu baris judul ditambah tiga cabang.',
        },
        {
          term: 'mode edit grafik',
          meaning:
            'Keadaan saat isi grafik bisa diubah di LibreOffice. Bantuan LibreOffice menyebut klik satu kali grafik mengatur ukuran dan posisinya sebagai objek, sedangkan klik dua kali masuk mode edit untuk mengubah jenis grafik, sumbu, judul, dan garis bantu. Di Excel dan Google Sheets, memilih grafik langsung memunculkan menu dan panel untuk mengubahnya.',
        },
      ),

      h2('1. Membuat grafik'),
      table(
        ['Aplikasi', 'Langkah'],
        [
          [
            'Excel',
            'Pilih data, **Insert**, lalu **Recommended Charts**, pilih salah satu, atau tab All Charts. Dokumentasi Microsoft menyebut `Alt+F1` langsung membuat grafik, walau belum tentu jenis terbaik',
          ],
          [
            'Google Sheets',
            'Pilih sel, **Insert**, lalu **Chart**. Klik dua kali grafik, tab Setup, lalu Chart type untuk mengganti jenis',
          ],
          [
            'LibreOffice Calc',
            'Pilih data, **Insert**, lalu **Chart**. Halaman pertama Chart Wizard untuk memilih jenis, lalu ikuti halaman berikutnya',
          ],
        ],
        'Sumbernya dokumentasi Create a chart from start to finish Microsoft, bantuan Add and edit a chart Google, dan bantuan Charts LibreOffice',
      ),
      p(
        'Pilih data lengkap dengan baris judulnya, seperti range `A1:B4` berisi Cabang dan Omzet. Judul kolom pertama menjadi kategori, dan judul kolom angka menjadi nama seri. Bantuan LibreOffice menyebut grafik di Calc dibuat dari range sel, dan klik dua kali grafik membuka mode edit untuk mengubah jenis, sumbu, judul, dan lainnya.',
      ),

      h2('2. Grafik terhubung dengan selnya'),
      table(
        ['Keadaan', 'Nilai yang dibaca dari grafik'],
        [
          ['Grafik baru dari rekap cabang', 'Bandung 153000, Bogor 112000, Depok 129000'],
          ['Sel omzet Bandung diubah menjadi 163000', 'Bandung 163000, Bogor 112000, Depok 129000'],
        ],
        'Kategori yang terbaca Bandung, Bogor, Depok, seri Omzet. Dibaca dari data grafik di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Percobaan membuat grafik kolom dari rekap tiga cabang, membaca nilai yang dipegang grafik, lalu mengubah satu sel. Nilai grafik langsung ikut berubah, tanpa refresh. Ini kebalikan dari pivot di sub-bab 4.2, yang harus di-refresh. Karena itu grafik yang dibuat dari rekap rumus selalu terbaru, sedangkan grafik dari pivot baru berubah setelah pivotnya di-refresh.',
      ),
      p(
        'Konsekuensinya, jangan membuat grafik dari salinan angka yang ditempel sebagai nilai. Grafik itu terhubung ke salinan, bukan ke data aslinya, dan tidak akan pernah berubah lagi.',
      ),

      h2('3. Merapikan grafik'),
      table(
        ['Bagian', 'Yang sebaiknya', 'Alasan'],
        [
          [
            'Judul',
            'Apa, di mana, kapan, seperti Omzet per Cabang Agustus 2026',
            'Grafik bisa dibaca tanpa penjelasan',
          ],
          [
            'Sumbu nilai',
            'Satuan jelas, misalnya rupiah, dan dimulai dari nol untuk kolom',
            'Kolom yang tidak dimulai dari nol membesar-besarkan selisih',
          ],
          [
            'Urutan kategori',
            'Dari terbesar ke terkecil untuk perbandingan',
            'Peringkat langsung terlihat',
          ],
          ['Legend', 'Dihapus bila hanya ada satu seri', 'Judul sudah menyebut seri itu'],
          [
            'Label data',
            'Ditambahkan bila angka persis penting',
            'Pembaca tidak perlu menebak dari sumbu',
          ],
        ],
        'Anjuran umum penulisan grafik di materi ini',
      ),
      p(
        'Dalam percobaan, judul Omzet per Cabang Agustus 2026 dan ketiga nama cabang muncul di PDF hasil ekspor sheet, sehingga judul dan kategori ikut tercetak. Untuk mengurutkan kategori dari terbesar, urutkan data sumbernya, atau buat grafik dari hasil `SORT` di sub-bab 3.3. Di LibreOffice 25.8, ingat bahwa `SORT` perlu dimasukkan sebagai array formula, dan LibreOffice 24.2 belum punya fungsi itu.',
      ),

      h2('4. Mengubah range data'),
      p(
        'Saat cabang Cianjur dibuka, rekap bertambah satu baris, dan grafik perlu ikut melebar. Bantuan Google menyebut range data bisa diubah lewat klik dua kali grafik, tab Setup, lalu Data range, dan range tambahan bisa dimasukkan lewat Add another range. Apa pun aplikasinya, setiap kali rekap bertambah baris, periksa apakah kategori barunya muncul di grafik. Kalau tidak, range data grafik belum mencakupnya.',
      ),

      h2('5. Langkah demi langkah di ketiga aplikasi'),
      p(
        'Langkah di bagian 1 cukup untuk membuat grafik pertama. Setelah grafik ada, pekerjaan sebenarnya adalah merapikannya, dan setiap aplikasi menyediakan pintu yang berbeda. Langkah berikut diambil dari dokumentasi resmi masing-masing.',
      ),
      steps(
        {
          title: 'Excel, pilih dari rekomendasi',
          body: 'Pilih data rekap, lalu **Insert**, **Recommended Charts**. Pilih grafik di tab Recommended Charts untuk melihat pratinjaunya. Bila tidak ada yang cocok, buka tab All Charts, pilih, lalu OK.',
        },
        {
          title: 'Excel, tambah elemen',
          body: 'Pilih grafik, lalu **Chart Design**, **Add Chart Element**. Dokumentasi Microsoft memakai menu ini untuk menambah trendline, misalnya Linear, yang memperlihatkan arah naik atau turunnya data.',
        },
        {
          title: 'Google Sheets, atur judul seri',
          body: 'Bantuan Google menyarankan teks yang ingin tampil di legend berada di baris atau kolom pertama data. Di tab Setup, pilih Use row 1 as headers bila judulnya di baris, atau Switch rows or columns bila arahnya tertukar.',
        },
        {
          title: 'Google Sheets, ubah range',
          body: 'Klik dua kali grafik, buka tab Setup, klik Grid di bawah Data range, pilih sel yang baru, lalu OK. Add another range menambah range kedua.',
        },
        {
          title: 'LibreOffice, ubah ukuran dan posisi',
          body: 'Klik grafik satu kali untuk mengatur ukuran, posisi, dan garis tepinya sebagai objek di sheet.',
        },
        {
          title: 'LibreOffice, ubah isi grafik',
          body: 'Klik dua kali grafik untuk masuk mode edit, tempat mengubah jenis grafik, sumbu, judul, dan garis bantu. Di mode itu, klik dua kali sumbu untuk mengatur skalanya, dan klik dua kali satu titik data untuk memilih seluruh serinya.',
        },
      ),
      p(
        'Perbedaan klik satu kali dan klik dua kali di LibreOffice sering membingungkan pemula. Klik satu kali memperlakukan grafik sebagai gambar yang ditempel di sheet, sehingga yang bisa diubah hanya ukuran dan letaknya. Klik dua kali membuka isi grafik itu sendiri. Kalau menu yang kamu cari tidak ada, periksa dulu apakah kamu sudah berada di mode edit.',
      ),

      h2('6. Memeriksa grafik sebelum dibagikan'),
      table(
        ['Pemeriksaan', 'Cara', 'Contoh dari percobaan'],
        [
          [
            'Nilai grafik sama dengan sel',
            'Ubah satu sel, lihat apakah grafik ikut berubah',
            'Bandung 153000 menjadi 163000, grafik ikut berubah',
          ],
          [
            'Kategori lengkap',
            'Hitung kategori di grafik dan di rekap',
            'Tiga cabang di grafik, tiga baris di rekap',
          ],
          [
            'Judul ikut tercetak',
            'Ekspor ke PDF lalu cari judulnya',
            'Omzet per Cabang Agustus 2026 ada di PDF',
          ],
          [
            'Sumbu nilai dimulai dari nol',
            'Lihat angka terbawah sumbu',
            'Diatur lewat klik dua kali sumbu di mode edit LibreOffice',
          ],
        ],
        'Tiga baris pertama dari percobaan grafik di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Pemeriksaan pertama paling penting untuk grafik yang dibuat dari salinan nilai. Kalau grafik tidak berubah saat sel sumbernya diubah, grafik itu tidak terhubung ke data yang kamu kira, dan akan menampilkan angka lama selamanya.',
      ),

      h2('7. Grafik dengan dua seri'),
      p(
        'Untuk membandingkan Agustus dan September per cabang, rekapnya dibuat dengan dua kolom angka, lalu grafik dibuat dari seluruh range. Percobaan berikut membaca bagaimana LibreOffice membagi range itu menjadi kategori dan seri.',
      ),
      table(
        ['Bagian grafik', 'Yang terbaca dari grafik'],
        [
          ['Kategori', 'Bandung, Bogor, Depok'],
          ['Nama seri', 'Agustus, September'],
          ['Nilai Bandung', '153000 dan 36000'],
          ['Nilai Bogor', '112000 dan 23000'],
          ['Nilai Depok', '129000 dan 0'],
        ],
        'Grafik kolom dari range berisi Cabang, Agustus, dan September. Dibaca dari data grafik di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Kolom pertama menjadi kategori dan setiap kolom angka menjadi satu seri, dengan judul kolomnya sebagai nama seri. Itulah alasan baris judul harus ikut dipilih. Tanpa judul Agustus dan September, legend akan menampilkan nama bawaan yang tidak menjelaskan apa pun. Grafik dua seri ini juga contoh grafik yang wajib punya legend, seperti dibahas di istilah sub-bab 4.4.',
      ),
      p(
        'Nilai Depok di September adalah 0 karena belum ada transaksi Depok di bulan itu. Grafik menggambarnya sebagai kolom setinggi nol, yang tampak seperti kolom hilang. Untuk bulan yang belum lengkap, tulis keterangannya di judul, misalnya September sampai tanggal 2, supaya pembaca tidak mengira Depok tidak berjualan sama sekali.',
      ),

      h2('Coba sendiri'),
      steps(
        {
          title: 'Buat rekap',
          body: 'Tulis Cabang dan Omzet di `A1:B1`, lalu Bandung 153000, Bogor 112000, dan Depok 129000 di bawahnya.',
        },
        {
          title: 'Buat grafik kolom',
          body: 'Pilih `A1:B4`, lalu buat grafik kolom dengan langkah di bagian 1. Periksa bahwa kategorinya Bandung, Bogor, Depok dan nama serinya Omzet.',
        },
        {
          title: 'Beri judul',
          body: 'Ganti judul menjadi Omzet per Cabang Agustus 2026.',
        },
        {
          title: 'Ubah satu sel',
          body: 'Ganti omzet Bandung menjadi 163000. Kolom Bandung harus langsung meninggi tanpa langkah tambahan.',
        },
        {
          title: 'Ekspor ke PDF',
          body: 'Ekspor sheet ke PDF dan pastikan judul serta ketiga nama cabang tercetak.',
        },
      ),
      p(
        'Kelima langkah ini adalah ulangan percobaan di sub-bab ini, dan hasil yang benar sudah tertulis di setiap langkah. Kalau kolom Bandung tidak berubah di langkah keempat, grafikmu tidak terhubung ke sel yang kamu ubah. Periksa range data grafiknya, atau buat ulang dari rekap yang benar.',
      ),

      h2('Rangkuman'),
      ul(
        'Excel memakai Insert Recommended Charts, Google Sheets Insert Chart, LibreOffice Insert Chart.',
        'Pilih data lengkap dengan judul kolomnya, supaya kategori dan nama seri terbaca.',
        'Grafik terhubung dengan selnya dan langsung berubah saat sel berubah, berbeda dengan pivot.',
        'Judul yang baik menyebut apa, di mana, dan kapan. Sumbu kolom dimulai dari nol.',
        'Jangan membuat grafik dari salinan nilai yang ditempel, karena tidak akan ikut berubah.',
      ),

      h2('Studi kasus di project nyata'),
      steps(
        {
          title: 'Sumber grafik dari rumus',
          body: 'Rekap cabang dibuat dengan `SUMIFS` per cabang, bukan disalin dari pivot, sehingga grafik selalu terbaru.',
        },
        {
          title: 'Judul lengkap',
          body: 'Judul grafik Omzet per Cabang Agustus 2026, dalam rupiah. Bulannya ditulis di judul karena grafik sering dipotong dan ditempel ke pesan.',
        },
        {
          title: 'Urutkan dan rapikan',
          body: 'Kategori diurutkan dari terbesar, legend dihapus karena hanya satu seri, dan label data ditambahkan.',
        },
      ),
      p(
        'Setelah sebulan, Bu Rina menyadari satu manfaat lagi dari judul lengkap. Grafik bulan lalu yang tersimpan di folder masih bisa dipahami tanpa membuka file sumbernya, karena judulnya menyebut bulan dan cabangnya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        Sel omzet Bandung diubah   ->  grafik langsung menampilkan 163000
        Grafik dibuat dari pivot   ->  baru berubah setelah pivot di-refresh
        `,
        {
          caption:
            'Baris pertama dibaca dari data grafik di LibreOffice Calc 25.8.7 dan 24.2.7. Baris kedua mengikuti perilaku pivot di sub-bab 4.2',
        },
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Grafik tidak berubah saat data berubah',
            'Sumbernya salinan nilai, atau pivot belum di-refresh',
            'Buat dari sel rumus, atau refresh pivot',
          ],
          [
            'Kategori bernama 1, 2, 3',
            'Kolom label tidak ikut dipilih',
            'Sertakan kolom label dan baris judul',
          ],
          [
            'Cabang baru tidak muncul',
            'Range data tidak mencakup baris baru',
            'Ubah range data grafik',
          ],
          [
            'Selisih kecil terlihat besar',
            'Sumbu tidak dimulai dari nol',
            'Atur sumbu nilai mulai dari nol',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membiarkan judul Chart 1',
            'Grafiknya sudah terlihat',
            'Pembaca tidak tahu grafik itu tentang apa',
          ],
          [
            'Menyalin grafik ke dokumen sebagai gambar lalu mengubah data',
            'Gambar tampil rapi',
            'Gambar tidak ikut berubah',
          ],
          [
            'Memotong sumbu kolom supaya perbedaan terlihat',
            'Perbedaan jadi jelas',
            'Perbedaan tampak jauh lebih besar dari sebenarnya',
          ],
        ],
      ),
      p(
        'Kesalahan kedua sering terjadi saat grafik ditempel ke laporan atau presentasi. Kalau datanya mungkin berubah, buat ulang atau salin ulang grafiknya setelah data final, dan tulis tanggal datanya di judul.',
      ),
      callout(
        'tip',
        'Uji grafik dengan orang lain',
        'Tunjukkan grafikmu kepada rekan tanpa penjelasan, lalu tanyakan apa yang ia baca. Kalau jawabannya berbeda dari maksudmu, perbaiki judul, urutan, atau jenis grafiknya.',
      ),

      references(
        {
          label: 'Create a chart from start to finish',
          href: 'https://support.microsoft.com/en-us/excel/get-started/create-a-chart-from-start-to-finish',
          source: 'Microsoft Support',
        },
        {
          label: 'Add & edit a chart or graph',
          href: 'https://support.google.com/docs/answer/63824',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Charts in LibreOffice',
          href: 'https://help.libreoffice.org/latest/en-US/text/schart/main0000.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Choosing a Chart Type',
          href: 'https://help.libreoffice.org/latest/en-US/text/schart/01/choose_chart_type.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'laporan-siap-cetak',
    'Laporan Siap Cetak dan PDF',
    12,
    'Menyiapkan laporan yang tercetak rapi, memilih print area, mengulang baris judul di setiap halaman, menambah header dan footer, dan mengekspor ke PDF.',
    [
      p(
        'Laporan transaksi Agustus Bu Rina dicetak tiga halaman. Halaman pertama rapi. Halaman kedua dan ketiga hanya berisi deretan angka tanpa judul kolom, sehingga pembaca harus membalik ke halaman pertama untuk tahu kolom mana yang Total. Di bagian bawah lembar terakhir juga ikut tercetak kolom bantu yang seharusnya tidak dilihat siapa pun.',
      ),
      p(
        'Dua pengaturan menyelesaikan kedua masalah itu, yaitu baris judul yang diulang di setiap halaman, dan print area yang membatasi apa yang dicetak. Keduanya dibuktikan di sub-bab ini dengan mengekspor sheet 120 baris ke PDF, lalu menghitung halaman yang memuat judul kolom.',
      ),

      terms(
        {
          term: 'print area (print range)',
          meaning:
            'Range yang dicetak, sehingga sel di luarnya tidak ikut. Dokumentasi Microsoft menyebut satu worksheet bisa punya beberapa print area, dan setiap print area dicetak di halaman terpisah. LibreOffice menyebutnya print range, dan Google Sheets memakai pilihan Selected cells saat mencetak.',
        },
        {
          term: 'print titles (rows to repeat)',
          meaning:
            'Baris atau kolom yang dicetak ulang di setiap halaman, biasanya baris judul. Excel menyebutnya Print Titles dengan isian Rows to repeat at top, LibreOffice menyebutnya Rows to repeat, dan Google Sheets memakai Repeat frozen rows. Isiannya berupa alamat baris absolut, seperti `$1:$1` untuk satu baris judul atau `$1:$2` untuk dua baris.',
        },
        {
          term: 'header dan footer',
          meaning:
            'Teks di atas dan bawah setiap halaman cetak, misalnya judul laporan dan nomor halaman. Bantuan LibreOffice menyebut header dan footer diatur terpisah dari baris yang diulang, lewat **Format**, lalu **Page Style**.',
        },
        {
          term: 'PDF',
          meaning:
            'Singkatan dari Portable Document Format, dibaca "pe-de-ef", format dokumen yang tampil sama di perangkat mana pun. Bantuan LibreOffice menyebut PDF bisa dilihat dan dicetak di platform apa pun dengan format asli yang utuh, selama aplikasi pembacanya terpasang. PDF tidak menyimpan rumus, jadi cocok untuk laporan yang hanya dibaca.',
        },
        {
          term: 'Page Break Preview',
          meaning:
            'Tampilan LibreOffice yang memperlihatkan batas halaman cetak langsung di sheet. Bantuan LibreOffice menyebut print range dan batas halaman diberi garis tepi biru dengan nomor halaman abu-abu di tengahnya, dan garis tepinya bisa diseret untuk mengubah range. Pilih **View**, lalu **Normal** untuk kembali ke tampilan biasa.',
        },
      ),

      h2('1. Baris judul di setiap halaman'),
      table(
        ['Pengaturan', 'Banyaknya halaman', 'Halaman yang memuat judul kolom'],
        [
          ['Tanpa pengaturan', '3', '1'],
          ['Baris 1 di-freeze, tanpa baris yang diulang', '3', '1'],
          ['Baris 1 diulang di setiap halaman', '3', '3'],
        ],
        'Sheet 120 baris diekspor ke PDF, lalu judul kolom Cabang dicari di setiap halaman PDF. LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      table(
        ['Aplikasi', 'Langkah'],
        [
          [
            'Excel',
            '**Page Layout**, lalu **Print Titles**, tab Sheet, isi Rows to repeat at top dengan `$1:$1`',
          ],
          [
            'Google Sheets',
            'Freeze baris judul dulu, lalu **File**, **Print**, Headers and footers, dan pilih Repeat frozen rows',
          ],
          [
            'LibreOffice Calc',
            '**Format**, lalu **Print Ranges**, lalu **Edit**, isi Rows to repeat, misalnya `$1:$1`',
          ],
        ],
        'Sumbernya dokumentasi Print rows with column headers Microsoft, bantuan Print from Google Sheets, dan bantuan Printing Rows or Columns on Every Page LibreOffice',
      ),
      p(
        'Dokumentasi Microsoft mencatat dua batas. Perintah Print Titles tampak redup saat sedang mengedit sel, saat grafik dipilih, atau saat tidak ada printer terpasang. Lalu di Excel untuk web, judul kolom belum bisa diulang saat mencetak, hanya di aplikasi desktop.',
      ),
      p(
        'Baris kedua tabel percobaan penting. Freeze dari sub-bab 2.5 sudah aktif, tetapi judul kolom tetap hanya tercetak di halaman pertama. Di LibreOffice, freeze hanya mengatur tampilan di layar, dan baris yang diulang saat mencetak harus diatur tersendiri. Google Sheets justru memakai freeze sebagai dasarnya, karena pilihan Repeat frozen rows hanya mengulang baris yang di-freeze. Untuk Excel, dokumentasi Microsoft memakai Print Titles untuk keperluan ini.',
      ),

      h2('2. Print area'),
      table(
        ['Pengaturan', 'Banyaknya halaman', 'Halaman yang memuat judul kolom'],
        [['Print area baris 1 sampai 31, baris 1 diulang', '1', '1']],
        'Sheet 120 baris yang sama. LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      table(
        ['Aplikasi', 'Mengatur', 'Menghapus'],
        [
          [
            'Excel',
            'Pilih sel, **Page Layout**, **Print Area**, **Set Print Area**',
            '**Page Layout**, **Print Area**, **Clear Print Area**',
          ],
          [
            'Google Sheets',
            '**File**, **Print**, pilih Selected cells',
            'Pilih Current sheet atau Workbook',
          ],
          [
            'LibreOffice Calc',
            'Pilih sel, **Format**, **Print Ranges**, **Define**',
            '**Format**, **Print Ranges**, **Clear**',
          ],
        ],
        'Sumbernya dokumentasi Set or clear a print area Microsoft, bantuan Print from Google Sheets, dan bantuan Using Print Ranges LibreOffice',
      ),
      p(
        'Dengan print area 30 baris data, hasilnya satu halaman, dan kolom bantu di luar range tidak ikut. Dokumentasi Microsoft menyebut menghapus print area menghapus semua print area di sheet itu. Bantuan LibreOffice menambahkan perilaku yang perlu diperhatikan untuk file ODS. Sel di luar print range tidak dicetak atau diekspor, dan sheet yang tidak punya print range tidak dicetak dan tidak diekspor ke PDF, kecuali file berformat Excel. Dalam percobaan, file tanpa print range sama sekali tetap terekspor tiga halaman. Jadi bila kamu memasang print range di satu sheet, periksa apakah sheet lain masih ikut tercetak.',
      ),

      h2('3. Ekspor ke PDF'),
      table(
        ['Aplikasi', 'Langkah'],
        [
          [
            'Google Sheets',
            'Bantuan Google menyebut di browser Firefox atau Safari, setelah **File**, **Print**, lalu Next, file PDF langsung terunduh. Di Chrome, jendela cetak muncul',
          ],
          ['LibreOffice Calc', '**File**, lalu **Export As**, lalu **Export as PDF**'],
        ],
        'Langkah dari bantuan Print from Google Sheets dan Export as PDF LibreOffice',
      ),
      p(
        'Langkah ekspor PDF di Excel tidak dibahas di dokumentasi yang dirujuk sub-bab ini, jadi tidak ditulis di sini. Semua percobaan di sub-bab ini memakai ekspor PDF LibreOffice, dan hasilnya mengikuti print range dan baris yang diulang. Ini cara termudah memeriksa hasil cetak tanpa membuang kertas. Ekspor dulu ke PDF, buka, lalu periksa setiap halaman sebelum mencetak sungguhan.',
      ),

      h2('4. Langkah demi langkah di LibreOffice'),
      p(
        'Bantuan LibreOffice menjelaskan langkah mengulang baris judul dengan sangat rinci, termasuk tombol kecil yang sering terlewat. Berikut urutannya untuk laporan Jual dengan judul di baris 1, ditambah langkah print range dari bantuan Using Print Ranges.',
      ),
      steps(
        {
          title: 'Buka dialog Edit Print Ranges',
          body: 'Pilih **Format**, **Print Ranges**, **Edit**.',
        },
        {
          title: 'Pilih baris yang diulang',
          body: 'Klik ikon di ujung kanan isian Rows to repeat. Dialog mengecil supaya sheet terlihat. Klik baris 1, dan isian menampilkan `$1:$1`. Klik ikon yang sama untuk mengembalikan dialog.',
        },
        {
          title: 'Ulangi kolom bila perlu',
          body: 'Untuk tabel yang lebar, isi Columns to repeat dengan cara yang sama, misalnya kolom A berisi tanggal.',
        },
        {
          title: 'Tentukan print range',
          body: 'Pilih range dari judul sampai kolom Total, lalu **Format**, **Print Ranges**, **Define**. Untuk menambah range lain tanpa menghapus yang lama, pakai **Format**, **Print Ranges**, **Add**.',
        },
        {
          title: 'Periksa di Page Break Preview',
          body: 'Bantuan LibreOffice menyebut print range di Page Break Preview diberi garis tepi biru dengan nomor halaman abu-abu di tengahnya. Seret garis tepinya untuk mengubah range, lalu **View**, **Normal** untuk kembali.',
        },
      ),
      p(
        'Langkah kedua adalah tempat pemula paling sering tersangkut, karena ikonnya kecil dan dialognya mengecil tiba-tiba. Memilih baris lewat ikon itu memastikan alamatnya ditulis dalam bentuk yang benar. Contoh di bantuan LibreOffice memilih dua baris judul, dan isiannya menampilkan `$1:$2`.',
      ),

      h2('5. Batas dan pilihan cetak lainnya'),
      table(
        ['Aplikasi', 'Yang perlu diketahui'],
        [
          [
            'Excel',
            'Dokumentasi Microsoft menyebut sel yang tidak bersebelahan dengan print area lama membuat print area tambahan, dan setiap print area dicetak di halaman terpisah. Print area ikut tersimpan saat workbook disimpan',
          ],
          [
            'Google Sheets',
            'Di **File**, **Print**, pilih Set custom page breaks, seret garis ke tempat halaman harus dipotong, lalu Confirm breaks. Orientasi Landscape atau Portrait dan ukuran kertas diatur di jendela yang sama',
          ],
          [
            'LibreOffice Calc',
            'Header dan footer diatur terpisah dari baris yang diulang, lewat **Format**, **Page Style**',
          ],
        ],
        'Sumbernya dokumentasi Set or clear a print area Microsoft, bantuan Print from Google Sheets, dan bantuan Printing Rows or Columns on Every Page LibreOffice',
      ),
      p(
        'Batas Excel tentang print area tambahan penting untuk laporan yang terdiri dari dua tabel, misalnya rekap cabang di atas dan transaksi di bawah dengan kolom bantu di antaranya. Dua print area berarti dua halaman, walau keduanya muat di satu halaman. Bila ingin satu halaman, buat satu print area yang mencakup keduanya, lalu sembunyikan kolom bantunya.',
      ),

      h2('6. Daftar periksa sebelum mencetak'),
      table(
        ['Periksa', 'Cara cepat'],
        [
          [
            'Kolom yang tercetak hanya yang perlu',
            'Atur print area, lalu lihat Page Break Preview',
          ],
          ['Judul kolom ada di setiap halaman', 'Ekspor PDF dan buka halaman terakhir'],
          [
            'Tidak ada halaman berisi satu baris saja',
            'Lihat banyaknya halaman di PDF, lalu geser batas halaman bila perlu',
          ],
          ['Header berisi judul laporan dan periode', 'Lihat bagian atas halaman kedua PDF'],
          ['Nomor halaman ada di footer', 'Lihat bagian bawah setiap halaman PDF'],
        ],
        'Daftar periksa laporan cetak Kopi Pagi',
      ),
      p(
        'Hampir semua pemeriksaan ini dilakukan pada PDF, bukan pada sheet. Sheet menampilkan apa yang kamu kerjakan, sedangkan PDF menampilkan apa yang akan diterima pembaca, dan hanya yang kedua yang penting saat laporan dikirim.',
      ),

      h2('Coba sendiri'),
      table(
        ['Pengaturan', 'Tebak dulu banyaknya halaman dan halaman berjudul', 'Hasil percobaan'],
        [
          [
            'Sheet 120 baris tanpa pengaturan',
            'Berapa halaman, judul di berapa halaman',
            '3 halaman, judul di 1 halaman',
          ],
          [
            'Baris 1 di-freeze',
            'Apakah judul ikut di halaman 2 dan 3',
            'Tidak, tetap 3 halaman dengan judul di 1 halaman',
          ],
          [
            'Rows to repeat diisi `$1:$1`',
            'Judul di berapa halaman',
            '3 halaman, judul di 3 halaman',
          ],
          [
            'Print range baris 1 sampai 31 ditambah baris yang diulang',
            'Berapa halaman',
            '1 halaman',
          ],
        ],
        'Sheet 120 baris yang diekspor ke PDF di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Tebak dulu sebelum melihat kolom terakhir. Baris kedua adalah tempat tebakan paling sering salah, karena di layar baris yang di-freeze selalu terlihat. Setelah melihat hasilnya sendiri, kebiasaan mengatur Rows to repeat untuk setiap laporan panjang akan terasa wajar, bukan langkah tambahan.',
      ),

      h2('Rangkuman'),
      ul(
        'Ulangi baris judul di setiap halaman dengan Print Titles di Excel atau Rows to repeat di LibreOffice.',
        'Di LibreOffice, freeze tidak ikut tercetak. Google Sheets justru mengulang baris yang di-freeze lewat Repeat frozen rows.',
        'Print area membatasi yang dicetak, sehingga kolom bantu tidak ikut.',
        'Di LibreOffice, setelah print range dipakai, periksa sheet lain yang tidak punya print range.',
        'Ekspor ke PDF untuk memeriksa hasil cetak sebelum mencetak sungguhan.',
      ),

      h2('Studi kasus di project nyata'),
      steps(
        {
          title: 'Batasi yang dicetak',
          body: 'Print range diatur dari kolom Tanggal sampai Total, sehingga kolom bantu penanda duplikat dan kebersihan data di sebelah kanan tidak ikut.',
        },
        {
          title: 'Ulangi judul',
          body: 'Rows to repeat diisi `$1:$1`, sehingga setiap halaman diawali judul kolom.',
        },
        {
          title: 'Tambah header dan footer',
          body: 'Header berisi Laporan Transaksi Kopi Pagi Agustus 2026, footer berisi nomor halaman, lewat **Format**, **Page Style** di LibreOffice.',
        },
        {
          title: 'Periksa lewat PDF',
          body: 'Laporan diekspor ke PDF dan dibuka. Setiap halaman diperiksa, baru dikirim ke pemilik kedai.',
        },
      ),
      p(
        'PDF yang dikirim punya keuntungan tambahan. Pemilik kedai tidak perlu aplikasi spreadsheet untuk membacanya, dan tidak ada risiko ia tanpa sengaja mengubah rumus. File spreadsheet aslinya tetap disimpan Bu Rina untuk bulan berikutnya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        120 baris tanpa pengaturan           ->  3 halaman, judul kolom hanya di halaman 1
        Baris 1 di-freeze                    ->  3 halaman, judul kolom hanya di halaman 1
        Baris 1 diulang                      ->  3 halaman, judul kolom di 3 halaman
        Print range baris 1 sampai 31        ->  1 halaman
        `,
        { caption: 'Dihitung dari PDF hasil ekspor LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Halaman tanpa judul kolom',
            'Baris judul tidak diulang',
            'Atur Print Titles atau Rows to repeat',
          ],
          [
            'Kolom bantu ikut tercetak',
            'Print area tidak diatur',
            'Atur print area sampai kolom terakhir yang perlu',
          ],
          [
            'Sheet lain hilang dari PDF di LibreOffice',
            'Sheet itu tidak punya print range di file ODS',
            'Beri print range, atau hapus semua print range',
          ],
          [
            'Print Titles redup di Excel',
            'Sedang mengedit sel, grafik dipilih, atau tidak ada printer',
            'Keluar dari mode edit dan pilih sel biasa',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengandalkan freeze untuk judul cetak di LibreOffice',
            'Di layar judulnya selalu terlihat',
            'Judul kolom hanya tercetak di halaman pertama',
          ],
          [
            'Mencetak langsung tanpa melihat PDF',
            'Hemat waktu',
            'Kertas terbuang untuk halaman yang salah',
          ],
          [
            'Menyalin judul kolom ke tengah data supaya tercetak di setiap halaman',
            'Judul terlihat di setiap halaman',
            'Data berisi baris judul palsu yang merusak sort, filter, dan pivot',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir sering ditemukan di file lama. Baris judul yang diketik ulang di tengah data akan dihitung sebagai transaksi oleh `COUNTA`, muncul sebagai item di pivot, dan ikut terurut. Hapus baris itu dan pakai baris yang diulang.',
      ),
      callout(
        'tip',
        'PDF dulu, kertas kemudian',
        'Ekspor ke PDF dan periksa setiap halaman. Kalau di PDF sudah benar, hasil cetaknya hampir pasti benar juga.',
      ),

      references(
        {
          label: 'Print rows with column headers on top of every page',
          href: 'https://support.microsoft.com/en-us/excel/print-rows-with-column-headers-on-top-of-every-page',
          source: 'Microsoft Support',
        },
        {
          label: 'Set or clear a print area on a worksheet',
          href: 'https://support.microsoft.com/en-us/excel/set-or-clear-a-print-area-on-a-worksheet',
          source: 'Microsoft Support',
        },
        {
          label: 'Print from Google Sheets',
          href: 'https://support.google.com/docs/answer/7663148',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Printing Rows or Columns on Every Page',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/print_title_row.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Using Print Ranges on a Spreadsheet',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/printranges.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Export as PDF',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/01/ref_pdf_export.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'bekerja-bersama',
    'Bekerja Bersama di Satu File',
    12,
    'Membagikan spreadsheet dengan hak akses yang tepat, memakai komentar, melihat riwayat versi, merekam perubahan di LibreOffice, dan memilih format file yang aman untuk dipakai bersama.',
    [
      p(
        'Tiga kasir, Bu Rina, dan pemilik kedai kini bekerja di file yang sama. Suatu pagi, rumus Total di sheet Jual hilang, dan tidak ada yang tahu siapa yang menghapusnya atau kapan. Di minggu yang sama, satu kasir menyimpan file dalam format lama sehingga `XLOOKUP` di laporan menjadi `#NAME?` di laptop lain.',
      ),
      p(
        'Bekerja bersama di spreadsheet butuh tiga hal, yaitu hak akses yang tepat untuk setiap orang, cara bertanya dan memberi catatan tanpa mengubah data, dan cara melihat atau mengembalikan perubahan. Setiap aplikasi menyediakannya dengan cara berbeda. Sub-bab ini disusun dari dokumentasi resmi, karena fitur kerja bersama tidak bisa diuji di mesin ini tanpa akun dan layanan daring.',
      ),

      terms(
        {
          term: 'share (membagikan)',
          meaning:
            'Memberi orang lain akses ke file. Bantuan Google membedakan tiga peran, yaitu Viewer yang hanya bisa melihat, Commenter yang bisa melihat dan berkomentar, dan Editor yang bisa mengubah. Peran ditentukan per orang, sehingga satu file bisa punya pemilik, beberapa Editor, dan beberapa Viewer sekaligus.',
        },
        {
          term: 'co-authoring',
          meaning:
            'Beberapa orang mengedit file yang sama pada saat yang sama, dibaca "ko-o-tor-ing". Dokumentasi Microsoft menyebut di Excel fitur ini butuh langganan Microsoft 365, file berformat xlsx, xlsm, atau xlsb, dan file yang disimpan di OneDrive atau SharePoint. Saat berjalan, pilihan sel orang lain tampil dengan warna berbeda, sedangkan pilihanmu sendiri selalu hijau.',
        },
        {
          term: 'comment (komentar)',
          meaning:
            'Catatan yang ditempel di sel tanpa mengubah isinya. Bantuan LibreOffice menyebut komentar disisipkan lewat **Insert**, lalu **Comment**, dan ditandai kotak merah kecil di sel. Bantuan Google menyebut nama orang bisa disebut dengan tanda at di dalam komentar.',
        },
        {
          term: 'version history (riwayat versi)',
          meaning:
            'Daftar versi file sebelumnya yang bisa dilihat dan dikembalikan. Bantuan Google menyebut membuka versi lama butuh izin edit, dan Last edit di kanan atas menunjukkan siapa yang terakhir mengubah file dan kapan. Di Excel untuk Microsoft 365, dokumentasi Microsoft menyebut letaknya **File**, **Info**, **Version History**.',
        },
        {
          term: 'track changes (rekam perubahan)',
          meaning:
            'Fitur LibreOffice yang mencatat siapa mengubah apa. Bantuan LibreOffice menyebut langkahnya **Edit**, lalu **Track Changes**, lalu **Record**, dan perubahan di spreadsheet ditandai dengan garis di sekitar sel.',
        },
        {
          term: 'General access (akses umum)',
          meaning:
            'Pengaturan Google yang menentukan siapa saja yang bisa membuka file selain orang yang diundang. Pilihannya membatasi ke orang yang punya akses, atau Anyone with the link, yaitu siapa pun yang memegang link-nya. Bantuan Google menyebut perannya tetap dipilih, Viewer, Commenter, atau Editor, jadi link publik berperan Editor berarti siapa pun bisa mengubah file.',
        },
      ),

      h2('1. Hak akses sesuai peran'),
      table(
        ['Orang', 'Peran yang tepat di Google Sheets', 'Alasan'],
        [
          [
            'Kasir',
            'Editor, dengan sheet rumus diproteksi seperti sub-bab 2.5',
            'Kasir harus mengisi transaksi',
          ],
          ['Pemilik kedai', 'Commenter', 'Membaca dan bertanya tanpa risiko mengubah'],
          ['Akuntan luar', 'Viewer', 'Hanya perlu membaca angka'],
        ],
        'Peran dari bantuan Share files from Google Drive',
      ),
      p(
        'Prinsipnya sama dengan sub-bab 2.5. Beri hak paling kecil yang masih cukup untuk tugas setiap orang. Bantuan Google menyebut Viewer secara bawaan masih bisa mengunduh file, dan pemilik bisa mengatur itu. Ingat juga bahwa proteksi range di Google Sheets bukan langkah keamanan, seperti disebut bantuan Google di sub-bab 2.5.',
      ),

      h2('2. Mengedit bersamaan'),
      table(
        ['Aplikasi', 'Mengedit bersamaan', 'Yang perlu diketahui'],
        [
          [
            'Google Sheets',
            'Ya, untuk setiap orang berperan Editor',
            'Peran Viewer dan Commenter tidak bisa mengedit',
          ],
          [
            'Excel',
            'Co-authoring',
            'Butuh Microsoft 365, format xlsx, xlsm, atau xlsb, dan file di OneDrive atau SharePoint, menurut dokumentasi Microsoft',
          ],
          [
            'LibreOffice Calc',
            'Tidak dibahas di bantuan yang dirujuk',
            'Pakai satu orang mengedit pada satu waktu, dan rekam perubahan',
          ],
        ],
        'Sumbernya dokumentasi co-authoring Microsoft dan bantuan Google',
      ),
      p(
        'Untuk tim yang memakai aplikasi campuran seperti Kopi Pagi, aturan paling aman adalah satu file induk yang hanya diedit di satu tempat. Bila file induknya xlsx di OneDrive, pemakai LibreOffice membuka salinan untuk dibaca. Bila file induknya di Google Sheets, semua orang mengedit di sana. Mengedit file yang sama dari aplikasi berbeda secara bergantian adalah sumber kejadian `#NAME?` di awal sub-bab.',
      ),

      h2('3. Komentar, riwayat, dan rekam perubahan'),
      table(
        ['Kebutuhan', 'Excel', 'Google Sheets', 'LibreOffice Calc'],
        [
          [
            'Bertanya tentang satu sel',
            'Tidak dibahas di dokumentasi yang dirujuk',
            'Komentar, dengan menyebut nama memakai tanda at',
            '**Insert**, lalu **Comment**',
          ],
          [
            'Melihat versi lama',
            '**File**, **Info**, **Version History** di Excel untuk Microsoft 365',
            'Last edit di kanan atas, lalu pilih versi',
            'Simpan salinan bertanggal, karena riwayat versi tidak dibahas di bantuan yang dirujuk',
          ],
          [
            'Mencatat siapa mengubah apa',
            'Saat co-authoring, perubahan orang lain tampil saat ia bekerja',
            'Riwayat versi menampilkan siapa yang mengubah dan perubahannya',
            '**Edit**, **Track Changes**, **Record**',
          ],
        ],
        'Sumbernya dokumentasi co-authoring Microsoft, bantuan Find what has changed dan komentar Google, serta bantuan komentar dan Recording Changes LibreOffice',
      ),
      p(
        'Kalau saja Kopi Pagi memakai salah satu fitur ini, kejadian rumus Total yang hilang langsung terjawab. Di Google Sheets, riwayat versi menunjukkan siapa yang terakhir mengubah dan perubahannya. Dokumentasi Microsoft menyebut versi lama di Excel bisa dibuka lewat **File**, **Info**, **Version History**. Di LibreOffice, rekam perubahan yang dinyalakan sejak awal menandai sel yang berubah dengan garis, dan menunjukkan jenis perubahan, penulis, tanggal, serta jamnya saat mouse diarahkan ke sel itu.',
      ),

      h2('4. Format file untuk dipakai bersama'),
      p(
        'Sub-bab 1.6 Spreadsheet Dasar sudah membahas XLSX, ODS, dan CSV. Untuk kerja bersama, aturannya menjadi lebih ketat. Pilih satu format induk dan jangan berganti-ganti. Fungsi yang dipakai harus tersedia di versi tertua yang dipakai tim, seperti dibahas di sub-bab 1.4 dan 3.1. Dan jangan pernah memakai CSV sebagai file induk, karena CSV tidak menyimpan rumus, format, maupun lebih dari satu sheet.',
      ),

      h2('5. Langkah demi langkah menyiapkan file bersama'),
      p(
        'Bagian sebelumnya menjelaskan apa yang tersedia. Bagian ini menyusunnya menjadi urutan kerja untuk tim Kopi Pagi yang memakai Google Sheets sebagai file induk. Langkah berbagi diambil dari bantuan Share files from Google Drive, dan langkah riwayat versi dari bantuan Find what has changed in a file.',
      ),
      steps(
        {
          title: 'Bagikan ke orang tertentu',
          body: 'Di Google Drive, pilih file, klik Share, lalu masukkan alamat email. Pilih Viewer, Commenter, atau Editor. Setiap alamat menerima email pemberitahuan, dan kamu bisa menambahkan pesan atau mematikan pemberitahuan itu. Klik Send atau Share.',
        },
        {
          title: 'Periksa akses umum',
          body: 'Di bagian General access, pastikan pilihannya bukan Anyone with the link bila file berisi data yang tidak boleh dibaca orang luar.',
        },
        {
          title: 'Beri tugas lewat komentar',
          body: 'Bantuan Google menyebut komentar bisa dijadikan action item dengan akun kerja atau sekolah. Tulis alamat email orangnya dengan tanda at, centang Assign to, lalu Assign. Orang itu menerima email.',
        },
        {
          title: 'Beri nama versi penting',
          body: 'Setelah laporan bulanan final, buka Last edit, pilih versi terbaru, lalu Name this version. Bantuan Google menyebut satu spreadsheet bisa punya sampai 15 versi bernama.',
        },
        {
          title: 'Telusuri perubahan bila ada masalah',
          body: 'Buka Last edit dan pilih versi. Bantuan Google menyebut Google Sheets menyembunyikan baris yang tidak berubah supaya perubahan mudah ditemukan, dan Show unmodified rows menampilkan semuanya.',
        },
      ),
      p(
        'Langkah keempat terdengar sepele, tetapi ia menyelamatkan saat sesuatu rusak berminggu-minggu kemudian. Riwayat versi yang panjang tanpa nama sulit ditelusuri, sedangkan versi bernama Laporan Agustus final langsung menunjukkan keadaan file yang sudah disetujui.',
      ),

      h2('6. Batas yang perlu diketahui sebelum memilih'),
      table(
        ['Aplikasi', 'Batas menurut dokumentasi resminya'],
        [
          [
            'Excel',
            'Co-authoring tidak mendukung format Strict Open XML Spreadsheet, dan situs SharePoint On-Premises yang tidak di-host Microsoft tidak mendukung co-authoring. Versi lama sebaiknya dipulihkan setelah semua orang berhenti co-authoring',
          ],
          [
            'Google Sheets',
            'Akun kerja atau sekolah mungkin tidak bisa membagikan file ke luar organisasinya. Membuka versi lama butuh izin edit',
          ],
          [
            'LibreOffice Calc',
            'Tidak semua perubahan direkam. Komentar untuk setiap perubahan yang direkam bisa ditambahkan lewat **Edit**, **Track Changes**, **Comment**',
          ],
        ],
        'Sumbernya dokumentasi co-authoring Microsoft, bantuan Share files dan Find what has changed Google, dan bantuan Recording Changes LibreOffice',
      ),
      p(
        'Batas-batas ini jarang terasa di tim kecil, tetapi satu di antaranya sering menjebak. File Excel yang tidak memenuhi syarat co-authoring tidak bisa diedit bersamaan. Dokumentasi Microsoft menyebut orang yang sedang mengedit bersama tampil sebagai gambar, nama, atau inisial saat Share di kanan atas dipilih. Bila tidak ada siapa pun di sana, anggap kalian tidak sedang mengedit bersama, dan sepakati siapa yang menyimpan.',
      ),

      h2('7. Sebelum file induk dibagikan'),
      p(
        'Semua bagian sub-bab ini bisa dirangkum menjadi satu pemeriksaan singkat yang dijalankan sekali, sebelum file induk dibagikan untuk pertama kali. Periksa siapa saja yang diundang dan perannya masing-masing. Periksa akses umum. Periksa bahwa sheet rumus diproteksi, setidaknya dengan peringatan. Periksa bahwa fungsi yang dipakai tersedia di aplikasi dan versi semua anggota tim. Lalu beri nama versi pertama, misalnya Awal pemakaian bersama, supaya selalu ada titik kembali yang jelas.',
      ),

      h2('Coba sendiri'),
      table(
        ['Keadaan', 'Pilihan yang tepat', 'Alasannya'],
        [
          [
            'Akuntan luar hanya perlu membaca laporan bulanan',
            'Viewer, atau kirim PDF',
            'Hak paling kecil yang cukup',
          ],
          [
            'Pemilik kedai ingin bertanya tentang angka tanpa mengubahnya',
            'Commenter',
            'Bisa berkomentar, tidak bisa mengedit',
          ],
          [
            'Commenter ingin melihat versi kemarin',
            'Minta pemilik atau Editor membukanya',
            'Bantuan Google menyebut membuka versi lama butuh izin edit',
          ],
          [
            'Kasir memakai LibreOffice 24.2 dan file induk memakai `XLOOKUP`',
            'Ganti dengan `INDEX` dan `MATCH`',
            '`XLOOKUP` menghasilkan `#NAME?` di LibreOffice 24.2',
          ],
          [
            'Dua orang ingin mengedit file Excel bersamaan',
            'Simpan sebagai xlsx di OneDrive atau SharePoint, dengan Microsoft 365',
            'Syarat co-authoring menurut dokumentasi Microsoft',
          ],
        ],
        'Sumbernya bantuan Google, dokumentasi co-authoring Microsoft, dan percobaan sub-bab 1.4',
      ),
      p(
        'Keadaan keempat menghubungkan sub-bab ini dengan seluruh kategori. Hampir setiap masalah kerja bersama di spreadsheet berakar pada satu dari dua hal, yaitu hak akses yang terlalu luas, atau fungsi yang tidak dikenal aplikasi salah satu anggota tim. Keduanya bisa dicegah sebelum file dibagikan, bukan diperbaiki setelah ada yang rusak.',
      ),

      h2('Rangkuman'),
      ul(
        'Beri setiap orang hak akses paling kecil yang cukup, Viewer, Commenter, atau Editor di Google Sheets.',
        'Co-authoring Excel butuh Microsoft 365, format xlsx, xlsm, atau xlsb, dan file di OneDrive atau SharePoint.',
        'Pakai komentar untuk bertanya, bukan mengetik catatan di sel data.',
        'Riwayat versi di Google Sheets dan Excel, serta rekam perubahan di LibreOffice, menjawab siapa mengubah apa.',
        'Untuk tim dengan aplikasi campuran, tetapkan satu file induk, satu format, dan fungsi yang tersedia di versi tertua.',
      ),

      h2('Studi kasus di project nyata'),
      table(
        ['Keputusan', 'Alasan'],
        [
          [
            'File induk di Google Sheets',
            'Kasir mengisi dari ponsel dan laptop yang berbeda-beda, dan riwayat versi tersedia tanpa pengaturan',
          ],
          [
            'Pemilik sebagai Commenter',
            'Ia membaca dan bertanya lewat komentar, tanpa risiko menghapus rumus',
          ],
          [
            'Sheet rumus diproteksi dengan peringatan',
            'Mencegah kasir menimpa rumus tanpa sengaja',
          ],
          [
            'Laporan bulanan dikirim sebagai PDF',
            'Seperti sub-bab 4.6, tidak bisa diubah dan terbaca di mana saja',
          ],
          [
            'Hanya fungsi yang ada di Google Sheets',
            'Misalnya tanpa `SORTBY` dan `TAKE`, yang tidak tercantum di daftar fungsi Google',
          ],
        ],
        'Aturan kerja bersama Kopi Pagi',
      ),
      p(
        'Keputusan terakhir menghubungkan seluruh kategori. Rumus terbaik bukan yang paling modern, tetapi yang berjalan di tempat semua orang bekerja. Bu Rina tetap memakai LibreOffice untuk analisis pribadinya, dengan fungsi apa pun yang ia suka, tetapi file induk bersama hanya berisi fungsi yang aman di Google Sheets.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#NAME?` di laptop rekan',
            'Fungsi tidak ada di aplikasi atau versinya',
            'Pakai fungsi yang tersedia di versi tertua tim',
          ],
          [
            'Rumus hilang tanpa jejak',
            'Tidak ada riwayat atau rekam perubahan',
            'Pakai riwayat versi, atau nyalakan rekam perubahan',
          ],
          [
            'Tidak bisa mengedit bersamaan di Excel',
            'Syarat co-authoring tidak terpenuhi',
            'Periksa langganan, format file, dan lokasi penyimpanan',
          ],
          [
            'Tidak bisa membuka versi lama di Google',
            'Hanya punya izin lihat atau komentar',
            'Minta pemilik membukanya, karena butuh izin edit',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi semua orang hak Editor',
            'Supaya tidak repot',
            'Siapa pun bisa menghapus rumus tanpa sengaja',
          ],
          [
            'Mengirim file lewat chat lalu mengedit salinan masing-masing',
            'Cepat',
            'Ada banyak versi dan tidak ada yang tahu mana yang benar',
          ],
          [
            'Menulis pertanyaan di sel data',
            'Langsung terlihat',
            'Teks di kolom angka merusak `SUM`, sort, dan pivot',
          ],
        ],
      ),
      p(
        'Kesalahan kedua adalah sumber kekacauan paling umum di tim kecil. Satu file induk di satu tempat, dengan hak akses yang jelas, menyelesaikan masalah yang tidak bisa diselesaikan rumus apa pun.',
      ),
      callout(
        'tip',
        'Satu file induk',
        'Tentukan satu file induk, satu tempat penyimpanan, dan satu format. Semua salinan lain, termasuk PDF dan file analisis pribadi, adalah turunan yang boleh dibuang kapan saja.',
      ),

      references(
        {
          label: 'Collaborate on Excel workbooks at the same time with co-authoring',
          href: 'https://support.microsoft.com/en-us/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring',
          source: 'Microsoft Support',
        },
        {
          label: 'Share files from Google Drive',
          href: 'https://support.google.com/docs/answer/2494822',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Use comments, action items, & emoji reactions',
          href: 'https://support.google.com/docs/answer/65129',
          source: 'Google Docs Editors Help',
        },
        {
          label: "Find what's changed in a file",
          href: 'https://support.google.com/docs/answer/190843',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Inserting and Editing Comments',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/note_insert.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Recording Changes',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/guide/redlining_enter.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
];
