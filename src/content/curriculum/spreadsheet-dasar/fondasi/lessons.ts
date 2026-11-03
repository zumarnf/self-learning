import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Spreadsheet Dasar — Chapter 1, seven lessons.
 *
 * The chapter teaches what a spreadsheet stores before any function is introduced: cells and
 * addresses, the type each typed value becomes, the regional settings that decide whether a
 * formula takes `;` or `,`, number formats that change the display but not the value, filling
 * series, file formats, and how a tidy table looks.
 *
 * Every cell result shown was computed by LibreOffice Calc 25.8.7 and 24.2.7 with the id-ID locale
 * through plans/kategori-spreadsheet/alat/hitung.py, never written from memory. Excel and Google
 * Sheets are not available on the machine the material was written on, so their behaviour is
 * stated only where their official documentation states it, and the lessons say so.
 */
export const lessons: LessonDraft[] = [
  written(
    'mengenal-spreadsheet',
    'Mengenal Spreadsheet dan Tiga Aplikasinya',
    17,
    'Apa yang membuat spreadsheet berbeda dari tabel biasa, bagian-bagian layarnya, cara menulis alamat sel, dan perbedaan Excel, Google Sheets, serta LibreOffice Calc.',
    [
      p(
        'Bu Rina membuka kedai kopi kecil bernama Kopi Pagi. Setiap malam ia mencatat berapa gelas tiap menu terjual di sebuah buku tulis, lalu menjumlahkannya dengan kalkulator. Suatu hari ia sadar angka Americano hari Senin salah tulis, seharusnya 21 tetapi tertulis 18. Masalahnya bukan hanya satu angka itu. Total hari Senin, total minggu itu, dan total bulan itu semuanya ikut salah, sehingga ia harus menjumlah ulang tiga halaman dengan kalkulator.',
      ),
      p(
        'Spreadsheet menyelesaikan masalah itu dengan satu gagasan sederhana. Angka ditulis sekali, cara menghitungnya juga ditulis sekali, lalu setiap kali sebuah angka diubah, semua hasil yang bergantung padanya dihitung ulang sendiri. Bu Rina cukup memperbaiki 18 menjadi 21, dan semua total langsung benar. Seluruh kategori ini dibangun di atas gagasan itu, dari rumus pertama sampai laporan yang merangkum ribuan transaksi.',
      ),
      p(
        'Materi ini membahas tiga aplikasi sekaligus, yaitu Microsoft Excel, Google Sheets, dan LibreOffice Calc. Pakai saja yang kamu punya. Hampir semua rumus di kategori ini ditulis sama persis di ketiganya, dan bagian yang berbeda selalu ditandai. Semua hasil sel yang kamu lihat di materi ini dihitung sungguhan dengan LibreOffice Calc 25.8.7 dan 24.2.7. Perilaku Excel dan Google Sheets hanya disebut bila dokumentasi resminya menyebutnya, karena kedua aplikasi itu tidak tersedia di komputer tempat materi ini ditulis.',
      ),

      terms(
        {
          term: 'spreadsheet',
          meaning:
            'Aplikasi yang menyusun data dalam kotak-kotak berbaris dan berkolom lalu bisa menghitung isinya, dibaca "spred-syit". Kata yang sama juga dipakai untuk file yang dibuat dengan aplikasi itu, misalnya file `Penjualan Kopi Pagi.xlsx`. Google memakai kata ini sebagai nama resmi file-nya, sehingga di Google Sheets kamu membuat "spreadsheet baru".',
        },
        {
          term: 'workbook',
          meaning:
            'Nama yang dipakai Excel untuk satu file spreadsheet, dibaca "werk-buk". Satu workbook bisa berisi banyak lembar, seperti buku yang berisi banyak halaman. LibreOffice menyebutnya spreadsheet document dan Google menyebutnya spreadsheet. Ketiganya menunjuk hal yang sama, yaitu satu file.',
        },
        {
          term: 'sheet (worksheet)',
          meaning:
            'Satu lembar kerja di dalam file, dibaca "syit". Setiap sheet punya tab bernama di bagian bawah layar, misalnya `Sheet1`. File Kopi Pagi nanti punya sheet `Penjualan` untuk transaksi dan sheet `Produk` untuk daftar menu. Glosarium Excel menyebut sheet yang sedang kamu kerjakan sebagai active sheet, dan namanya tampil tebal di tab.',
        },
        {
          term: 'cell (sel)',
          meaning:
            'Kotak tempat pertemuan satu baris dan satu kolom, tempat kamu mengetik isi. Glosarium Excel mendefinisikannya persis begitu. Satu sel menyimpan satu isi saja, misalnya angka `42`, teks `Kopi susu`, atau rumus `=B2+B3`. Di materi ini kata sel dan cell dipakai bergantian.',
        },
        {
          term: 'cell reference (alamat sel)',
          meaning:
            'Nama sebuah sel, yaitu huruf kolom diikuti nomor baris. Sel di kolom B baris 3 bernama `B3`. Huruf selalu di depan, sehingga `3B` bukan alamat. Alamat inilah yang ditulis di dalam rumus untuk mengambil isi sel lain.',
        },
        {
          term: 'range',
          meaning:
            'Sekelompok sel berbentuk persegi panjang, ditulis dengan alamat sel kiri atas dan kanan bawah yang dipisah titik dua, misalnya `A1:C5`, dibaca "A1 sampai C5". Range `A1:C5` berisi 3 kolom kali 5 baris, yaitu 15 sel. Range dipakai hampir di setiap fungsi, misalnya untuk menjumlahkan satu kolom angka.',
        },
        {
          term: 'active cell (sel aktif)',
          meaning:
            'Sel yang sedang dipilih, ditandai garis tepi tebal. Apa pun yang kamu ketik masuk ke sel ini. Alamatnya selalu tampil di Name Box, jadi kalau kamu bingung sedang berada di mana, lihat kotak di kiri atas itu.',
        },
        {
          term: 'Name Box',
          meaning:
            'Kotak kecil di kiri atas, di atas huruf kolom A, yang menampilkan alamat sel aktif atau range yang sedang dipilih. Excel dan LibreOffice menyebutnya Name Box, sedangkan bantuan Google Sheets menyebutnya range box. Kamu juga bisa mengetik alamat di kotak ini, misalnya `XFD1`, lalu menekan `Enter` untuk melompat ke sana.',
        },
        {
          term: 'formula bar',
          meaning:
            'Kolom isian panjang di atas lembar kerja yang memperlihatkan isi asli sel aktif. Kalau sel berisi rumus, sel menampilkan hasilnya, sedangkan formula bar menampilkan rumusnya. LibreOffice menyebut bagian tempat mengetiknya Input line.',
        },
      ),

      h2('1. Tabel yang menghitung sendiri'),
      p(
        'Cara paling cepat memahami spreadsheet adalah melihatnya bekerja. Bu Rina mengetik tiga menu dan jumlah gelas yang terjual di kolom A dan B. Di sel `B5` ia tidak mengetik angka total, melainkan sebuah rumus.',
      ),
      code('text', `=B2+B3+B4`, { caption: 'Diketik di sel B5' }),
      p(
        'Tanda sama dengan di depan memberi tahu aplikasi bahwa isi sel ini adalah perintah menghitung, bukan teks biasa. Perintahnya berbunyi "ambil isi B2, tambah isi B3, tambah isi B4". Begitu `Enter` ditekan, sel `B5` menampilkan hasilnya.',
      ),
      table(
        ['Baris', 'A', 'B'],
        [
          ['1', 'Menu', 'Terjual'],
          ['2', 'Kopi susu', '42'],
          ['3', 'Americano', '18'],
          ['4', 'Teh tarik', '25'],
          ['5', 'Total', '85'],
        ],
        'Sheet Penjualan. Sel B5 berisi rumus `=B2+B3+B4` dan menampilkan 85.',
      ),
      p(
        'Sekarang Bu Rina memperbaiki angka Americano dari 18 menjadi 21. Ia hanya mengubah sel `B3`. Ia tidak menyentuh `B5` sama sekali, tetapi `B5` langsung berubah.',
      ),
      table(
        ['Baris', 'A', 'B'],
        [
          ['1', 'Menu', 'Terjual'],
          ['2', 'Kopi susu', '42'],
          ['3', 'Americano', '21'],
          ['4', 'Teh tarik', '25'],
          ['5', 'Total', '88'],
        ],
        'Sheet yang sama sesudah B3 diganti 21. B5 menjadi 88 tanpa diketik ulang.',
      ),
      p(
        'Inilah perbedaan spreadsheet dengan tabel di dokumen Word atau buku tulis. Tabel biasa hanya menyimpan tulisan. Spreadsheet menyimpan hubungan antar angka, sehingga satu perubahan merambat ke semua yang bergantung padanya. Bayangkan deretan kartu domino yang tersambung. Menjatuhkan satu kartu membuat kartu berikutnya ikut bergerak tanpa kamu sentuh. Analogi ini berhenti di satu titik. Domino hanya bergerak ke satu arah dan tidak bisa berdiri lagi, sedangkan rumus selalu menghitung ulang dari keadaan terbaru, berapa kali pun angkanya kamu ubah bolak-balik.',
      ),

      h2('2. Tiga aplikasi, satu cara berpikir'),
      p(
        'Ketiga aplikasi yang dibahas di kategori ini berasal dari pembuat yang berbeda, tetapi bentuk dasarnya sama. Ada lembar berkotak, ada huruf kolom dan nomor baris, ada formula bar, dan rumus diawali tanda sama dengan. Yang berbeda adalah cara memakainya, tempat file disimpan, dan sebagian kecil fungsi.',
      ),
      table(
        ['Hal', 'Microsoft Excel', 'Google Sheets', 'LibreOffice Calc'],
        [
          [
            'Cara memakai',
            'Aplikasi yang dipasang di Windows atau Mac, juga tersedia di web',
            'Dibuka di browser dengan akun Google',
            'Aplikasi yang dipasang di Windows, macOS, atau Linux',
          ],
          [
            'Yang dibutuhkan',
            'Lisensi berbayar, lewat langganan Microsoft 365 atau versi seperti Excel 2021 dan 2024',
            'Akun Google dan browser',
            'Tidak perlu akun. LibreOffice gratis dan open source',
          ],
          [
            'Format file bawaan',
            '`.xlsx`',
            'Tersimpan di Google Drive, dan bisa mengimpor `.xlsx`, `.ods`, serta `.csv`',
            '`.ods`, dan bisa membuka serta menyimpan `.xlsx`',
          ],
          [
            'Menyimpan',
            'Lewat perintah Save. AutoSave aktif bawaan untuk pelanggan Microsoft 365 bila file berada di OneDrive atau SharePoint',
            'Setiap perubahan tersimpan otomatis di Google Drive',
            'Lewat perintah Save',
          ],
          [
            'Yang perlu diingat',
            'Fungsi modern tidak selalu ada di versi lama, dan materi menyebutnya per fungsi',
            'Satu spreadsheet bisa dibuka dan diubah beberapa orang, dan pengaturannya berlaku untuk semuanya',
            'Fungsi modern seperti XLOOKUP dan FILTER baru ada sejak versi 24.8',
          ],
        ],
      ),
      p(
        'Jangan khawatir memilih yang salah. Yang kamu pelajari di sini adalah cara berpikirnya, yaitu menyusun data dengan rapi lalu membiarkan rumus yang menghitung. Cara berpikir itu terbawa ke aplikasi mana pun. Saat ada perbedaan yang penting, misalnya fungsi yang belum ada di versi lama atau shortcut yang artinya lain, materi akan menyebutnya dalam tabel seperti di atas.',
      ),
      callout(
        'info',
        'Versi yang dipakai materi ini',
        'Excel yang dimaksud adalah Excel untuk Microsoft 365, dan bila sebuah fungsi tidak ada di Excel 2021 atau 2024, materi akan menyebutnya. Google Sheets selalu versi web terbaru. Untuk LibreOffice Calc, fungsi dasar di Spreadsheet Dasar ada di semua versi yang masih dipakai, sedangkan fungsi modern di Spreadsheet Mahir butuh versi 25.8 atau lebih baru. Versi terbaru saat materi ini ditulis adalah 26.8.1.',
      ),

      h2('3. Bagian-bagian layar'),
      p(
        'Begitu file baru dibuka, kamu melihat lembar berkotak yang sangat besar. Beberapa bagian di sekelilingnya akan dipakai di hampir setiap sub-bab, jadi kenali namanya sekarang.',
      ),
      table(
        ['Bagian', 'Letaknya', 'Gunanya'],
        [
          [
            'Huruf kolom',
            'Baris abu-abu paling atas, berisi A, B, C, dan seterusnya',
            'Menamai kolom. Klik satu huruf untuk memilih satu kolom penuh',
          ],
          [
            'Nomor baris',
            'Kolom abu-abu paling kiri, berisi 1, 2, 3, dan seterusnya',
            'Menamai baris. Klik satu nomor untuk memilih satu baris penuh',
          ],
          [
            'Name Box',
            'Kiri atas, di atas huruf kolom A',
            'Menampilkan alamat sel aktif. Ketik alamat di sini untuk melompat',
          ],
          [
            'Formula bar',
            'Di sebelah kanan Name Box',
            'Menampilkan isi asli sel aktif, termasuk rumusnya',
          ],
          [
            'Tab sheet',
            'Di bagian bawah, berisi nama seperti Sheet1',
            'Berpindah sheet, menambah, mengganti nama, atau menghapus sheet',
          ],
          [
            'Status bar',
            'Paling bawah',
            'Menampilkan keterangan. LibreOffice menampilkan jumlah sel yang dipilih secara bawaan',
          ],
        ],
      ),
      p(
        'Coba sekarang di aplikasimu. Klik sebuah sel kosong, ketik `42`, tekan `Enter`, lalu klik sel itu lagi. Angka 42 tampil di sel dan juga di formula bar. Lalu ketik `=40+2` di sel lain. Sel menampilkan 42, tetapi formula bar menampilkan `=40+2`. Dua sel itu terlihat sama, padahal isinya berbeda. Satu menyimpan angka mati, satu lagi menyimpan perintah menghitung. Formula bar adalah satu-satunya tempat kamu bisa melihat perbedaan itu.',
      ),

      h2('4. Alamat sel dan range'),
      p(
        'Kolom dinamai huruf. Setelah Z, penamaan berlanjut ke AA, AB, sampai AZ, lalu BA dan seterusnya, mirip cara angka berlanjut dari 9 ke 10. Baris dinamai angka mulai dari 1. Gabungan keduanya menjadi alamat, misalnya `C7` untuk kolom C baris 7.',
      ),
      p(
        'Lembar kerja jauh lebih besar daripada yang terlihat di layar. Untuk membuktikannya tanpa menggulir berjam-jam, kita bisa meminta spreadsheet menghitung ukurannya sendiri dengan fungsi `COLUMNS` dan `ROWS`, yang masing-masing menghitung jumlah kolom dan jumlah baris sebuah range. Fungsi akan dibahas lengkap di Bab 2. Untuk sekarang cukup lihat hasilnya.',
      ),
      code(
        'text',
        `
        =COLUMNS(A1:XFD1)
        =ROWS(A:A)
        `,
        { caption: 'Dua rumus di dua sel terpisah. `A:A` berarti seluruh kolom A' },
      ),
      table(
        ['Rumus', 'Hasil di LibreOffice Calc', 'Artinya'],
        [
          [
            '`=COLUMNS(A1:XFD1)`',
            '16384',
            'Kolom terakhir bernama XFD dan merupakan kolom ke-16.384',
          ],
          ['`=ROWS(A:A)`', '1048576', 'Satu kolom berisi 1.048.576 baris'],
        ],
      ),
      p(
        'Angka itu cocok dengan dokumentasi resmi. Microsoft menyebut ukuran satu worksheet Excel adalah 1.048.576 baris kali 16.384 kolom. FAQ resmi LibreOffice menyebut angka yang sama, dan menambahkan bahwa versi 7.3 ke bawah hanya punya 1.024 kolom sampai kolom AMJ. Google Sheets membatasi dengan cara lain, yaitu jumlah sel di seluruh spreadsheet.',
      ),
      table(
        ['Batas', 'Excel', 'Google Sheets', 'LibreOffice Calc'],
        [
          ['Baris per sheet', '1.048.576', 'Dibatasi total sel', '1.048.576'],
          [
            'Kolom per sheet',
            '16.384, sampai XFD',
            'Dibatasi total sel',
            '16.384, sampai XFD sejak versi 7.4',
          ],
          [
            'Batas keseluruhan',
            'Bergantung memori komputer',
            'Sampai 20 juta sel atau 100 MB per spreadsheet',
            'Sampai 10.000 sheet per file',
          ],
        ],
        'Sumbernya halaman Excel specifications and limits, Files you can store in Google Drive, dan FAQ LibreOffice Calc',
      ),
      p(
        'Range ditulis dengan titik dua di antara sel kiri atas dan kanan bawah. `B2:B4` adalah tiga sel dalam satu kolom, `A1:D1` adalah empat sel dalam satu baris, dan `A1:C5` adalah kotak berisi 15 sel. Ada juga bentuk singkat untuk satu kolom atau satu baris penuh, yaitu `A:A` untuk seluruh kolom A dan `1:1` untuk seluruh baris 1. Bentuk ini berguna saat data terus bertambah ke bawah, tetapi juga berarti menunjuk lebih dari sejuta sel, jadi pakai dengan sadar.',
      ),

      h2('5. Yang terlihat belum tentu yang tersimpan'),
      p(
        'Pelajaran terpenting sub-bab ini adalah bahwa tampilan sel dan isi sel adalah dua hal yang berbeda. Kamu sudah melihatnya dengan `=40+2`. Ada dua cara lain kesalahan ini muncul pada pemula, dan keduanya diperiksa langsung di LibreOffice Calc.',
      ),
      table(
        ['Yang diketik di sel', 'Yang tampil', 'Yang tersimpan'],
        [
          ['`=B2+B3+B4`', '85', 'Rumus'],
          ['`B2+B3+B4` tanpa tanda sama dengan', '`B2+B3+B4`', 'Teks biasa'],
          ['` =B2+B3+B4` diawali spasi', '` =B2+B3+B4`', 'Teks biasa'],
        ],
      ),
      p(
        'Dua baris terakhir tidak menghasilkan error apa pun. Aplikasi hanya menganggapnya tulisan, sama seperti kalau kamu mengetik "Kopi susu". Karena tidak ada peringatan, kesalahan seperti ini mudah lolos. Kebiasaan yang menolong adalah selalu melirik formula bar setelah mengetik rumus. Kalau yang kamu lihat di sel adalah tulisan rumusnya, bukan hasilnya, berarti tanda sama dengannya hilang atau ada karakter lain di depannya.',
      ),
      p(
        'Hal yang sama berlaku untuk angka yang diformat. Sel bisa menampilkan `Rp18.000` padahal yang tersimpan adalah angka 18000, atau menampilkan 2 padahal yang tersimpan 2,4. Sub-bab 1.4 membahasnya, dan di sana kamu akan melihat contoh dua tambah dua yang hasilnya lima.',
      ),

      h2('Rangkuman'),
      ul(
        'Spreadsheet menyimpan angka sekaligus hubungan antar angka, sehingga mengubah satu sel membuat semua rumus yang bergantung padanya dihitung ulang.',
        'Rumus selalu diawali tanda sama dengan. Tanpa itu, isinya dianggap teks biasa.',
        'Excel, Google Sheets, dan LibreOffice Calc punya bentuk dasar yang sama. Perbedaannya ada pada cara memakai, tempat menyimpan, dan sebagian kecil fungsi.',
        'Alamat sel ditulis huruf kolom lalu nomor baris, seperti `B3`. Range ditulis dengan titik dua, seperti `A1:C5`.',
        'Satu sheet Excel dan LibreOffice Calc 7.4 ke atas punya 1.048.576 baris dan 16.384 kolom. Google Sheets membatasi total sel per spreadsheet.',
        'Sel menampilkan hasil, formula bar menampilkan isi asli. Biasakan memeriksa formula bar.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina meminta pegawainya, Dimas, memindahkan catatan tiga hari pertama minggu ini ke spreadsheet. Dimas rajin. Ia mengetik semua angka, lalu menjumlah tiap kolom dengan kalkulator di ponselnya dan mengetik hasilnya di baris Total. Bu Rina menambahkan satu baris lagi berisi rumus, karena ingin membandingkan.',
      ),
      table(
        ['Baris', 'A', 'B', 'C', 'D'],
        [
          ['1', 'Hari', 'Kopi susu', 'Americano', 'Teh tarik'],
          ['2', 'Senin', '42', '18', '25'],
          ['3', 'Selasa', '38', '17', '30'],
          ['4', 'Rabu', '45', '19', '22'],
          ['5', 'Total diketik', '125', '54', '77'],
          ['6', 'Total rumus', '125', '54', '77'],
        ],
        'Baris 5 diketik Dimas. Baris 6 berisi `=B2+B3+B4`, `=C2+C3+C4`, dan `=D2+D3+D4`',
      ),
      p(
        'Kedua baris total sama persis, jadi Dimas berpendapat baris rumus tidak perlu. Malamnya Bu Rina menemukan angka Americano hari Senin salah tulis dan mengubah `C2` dari 18 menjadi 21.',
      ),
      table(
        ['Baris', 'A', 'B', 'C', 'D'],
        [
          ['1', 'Hari', 'Kopi susu', 'Americano', 'Teh tarik'],
          ['2', 'Senin', '42', '21', '25'],
          ['3', 'Selasa', '38', '17', '30'],
          ['4', 'Rabu', '45', '19', '22'],
          ['5', 'Total diketik', '125', '54', '77'],
          ['6', 'Total rumus', '125', '57', '77'],
        ],
        'Sesudah C2 diperbaiki. Total diketik tetap 54, total rumus menjadi 57',
      ),
      p(
        'Total yang diketik tetap 54 karena ia hanya angka mati. Tidak ada yang memberi tahu bahwa angka itu sekarang salah, dan kalau baris rumus tidak ada, laporan mingguan akan memakai angka yang keliru. Pelajaran dari kasus ini bukan soal ketelitian Dimas. Ia menjumlah dengan benar pada saat itu. Masalahnya, angka yang diketik tangan benar hanya pada saat diketik, sedangkan rumus benar setiap saat. Sejak hari itu, Bu Rina membuat satu aturan untuk file Kopi Pagi, yaitu semua angka hasil hitungan harus berupa rumus.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Di sub-bab pertama ini kamu belum menulis rumus yang rumit, tetapi tiga tampilan berikut sudah sering membuat pemula mengira ada yang rusak. Tampilan pertama diambil dengan mengekspor sheet ke PDF dari LibreOffice Calc, karena tanda pagar hanya digambar di layar dan tidak tersimpan di sel.',
      ),
      code(
        'text',
        `
        Omzet Agustu   ### Kopi susu gula aren
        Tanggal        ### Teh
        `,
        {
          caption:
            'Kolom B dan C dibuat selebar 1 cm. B1 berisi 1234567890, B2 berisi tanggal 17/08/2026',
        },
      ),
      p(
        'Tanda `###` di kolom B muncul karena angka 1234567890 dan tanggal 17/08/2026 tidak muat di kolom yang sempit. Datanya tidak rusak. Halaman error resmi LibreOffice menyebut arti tanda ini adalah sel tidak cukup lebar untuk menampilkan isinya, dan Microsoft menyebut hal yang sama untuk Excel. Lebarkan kolomnya dengan menyeret garis batas di antara dua huruf kolom, atau klik dua kali garis itu supaya lebarnya menyesuaikan isi.',
      ),
      p(
        'Perhatikan juga perilaku teks yang berbeda. Teks "Kopi susu gula aren" di kolom C tampil utuh karena meluber ke sel kosong di sebelahnya. Teks "Omzet Agustus" di kolom A terpotong menjadi "Omzet Agustu" karena sel di sebelahnya, B1, sudah berisi. Angka dan tanggal tidak pernah meluber seperti teks. Mereka memilih menampilkan pagar supaya kamu tidak salah membaca angka yang terpotong separuh.',
      ),
      code(
        'text',
        `
        B2+B3+B4
         =B2+B3+B4
        `,
        { caption: 'Isi sel yang tampil apa adanya, bukan hasil hitungan' },
      ),
      p(
        'Dua tampilan ini sudah kamu lihat di bagian 5. Yang pertama tidak punya tanda sama dengan. Yang kedua punya, tetapi didahului spasi, sehingga karakter pertama sel adalah spasi dan seluruh isinya dibaca sebagai teks. Hapus isi sel lalu ketik ulang rumusnya mulai dari tanda sama dengan.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`###` di sel berisi angka atau tanggal',
            'Kolom terlalu sempit untuk menampilkan angka itu',
            'Lebarkan kolom. Isi selnya tidak berubah',
          ],
          [
            'Teks terpotong',
            'Sel di sebelah kanan sudah berisi, sehingga teks tidak bisa meluber',
            'Lebarkan kolom atau aktifkan wrap text',
          ],
          [
            'Tulisan rumus seperti `B2+B3+B4` tampil di sel',
            'Tanda sama dengan tidak diketik',
            'Ketik ulang dengan `=` di depan',
          ],
          [
            'Tulisan ` =B2+B3+B4` tampil di sel',
            'Ada spasi atau karakter lain sebelum tanda sama dengan',
            'Hapus karakter di depan tanda sama dengan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung total dengan kalkulator lalu mengetik hasilnya',
            'Angkanya memang benar saat diketik',
            'Angka itu tidak ikut berubah saat data diperbaiki, seperti total Americano di studi kasus',
          ],
          [
            'Menganggap sel yang menampilkan 42 pasti berisi angka 42',
            'Yang terlihat di layar memang 42',
            'Sel itu bisa berisi rumus, angka berformat, atau teks. Hanya formula bar yang memperlihatkan isinya',
          ],
          [
            'Menyamakan sheet dengan file',
            'Keduanya sama-sama disebut lembar',
            'Satu file berisi banyak sheet. Menyimpan ke format tertentu, seperti CSV di sub-bab 1.6, hanya membawa satu sheet',
          ],
          [
            'Mengira tanda pagar berarti datanya rusak',
            'Tampilannya mirip pesan kesalahan',
            'Itu hanya tanda kolom kurang lebar. Isi sel tetap utuh',
          ],
          [
            'Mengira semua shortcut dan menu sama di ketiga aplikasi',
            'Bentuk layarnya sangat mirip',
            'Beberapa shortcut punya arti berbeda, dan sub-bab 1.5 membandingkannya satu per satu',
          ],
        ],
      ),
      p(
        'Baris pertama adalah kebiasaan yang paling mahal. Total yang diketik tangan terlihat rapi dan benar, sampai datanya berubah. Begitu ada satu koreksi, total itu diam-diam salah dan tidak ada yang tahu. Aturan Bu Rina layak kamu pakai sejak sekarang, yaitu angka yang berasal dari hitungan harus ditulis sebagai rumus.',
      ),
      callout(
        'tip',
        'Lirik formula bar',
        'Setiap kali menyelesaikan sebuah rumus, klik selnya sekali lagi dan baca formula bar. Kebiasaan lima detik ini menangkap tanda sama dengan yang hilang, spasi di depan rumus, dan sel yang ternyata berisi angka mati.',
      ),

      references(
        {
          label: 'Excel specifications and limits',
          href: 'https://support.microsoft.com/en-us/excel/excel-specifications-and-limits',
          source: 'Microsoft Support',
          note: 'Ukuran worksheet 1.048.576 baris kali 16.384 kolom',
        },
        {
          label: 'Overview of formulas in Excel',
          href: 'https://support.microsoft.com/en-us/excel/get-started/overview-of-formulas-in-excel',
          source: 'Microsoft Support',
          note: 'Rumus diawali tanda sama dengan dan tampil di formula bar',
        },
        {
          label: 'Excel Glossary',
          href: 'https://support.microsoft.com/en-us/excel/excel-glossary',
          source: 'Microsoft Support',
          note: 'Definisi resmi cell, cell reference, dan active sheet',
        },
        {
          label: 'What is AutoSave?',
          href: 'https://support.microsoft.com/en-us/office/collab-files/what-is-autosave',
          source: 'Microsoft Support',
        },
        {
          label: 'Files you can store in Google Drive',
          href: 'https://support.google.com/drive/answer/37603',
          source: 'Google Drive Help',
          note: 'Batas 20 juta sel atau 100 MB untuk Google Sheets',
        },
        {
          label: 'Import data sets & spreadsheets',
          href: 'https://support.google.com/docs/answer/40608',
          source: 'Google Docs Editors Help',
          note: 'Daftar format file yang bisa diimpor Google Sheets',
        },
        {
          label: 'Formula Bar',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/main0206.html',
          source: 'LibreOffice Help',
          note: 'Name Box dan Input line di LibreOffice Calc',
        },
        {
          label:
            'What is the maximum number of cells, rows, columns and sheets in a LibreOffice spreadsheet?',
          href: 'https://wiki.documentfoundation.org/Faq/Calc/022',
          source: 'The Document Foundation Wiki',
        },
        {
          label: 'Error Codes in LibreOffice Calc',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/05/02140000.html',
          source: 'LibreOffice Help',
          note: 'Arti tanda ### dan kode Err',
        },
      ),
    ],
  ),
  written(
    'jenis-data-di-sel',
    'Angka, Teks, Tanggal, dan Nilai Logika di Dalam Sel',
    16,
    'Bagaimana spreadsheet menebak jenis isi sel saat kamu menekan Enter, kenapa nol di depan nomor telepon hilang, dan kenapa tanggal sebenarnya adalah angka.',
    [
      p(
        'Dimas sedang mengetik daftar pelanggan anggota Kopi Pagi. Ia mengetik nomor telepon `081234567890`, menekan `Enter`, dan sel menampilkan `81234567890`. Nol di depannya hilang. Di kolom harga ia mengetik `15000 rupiah`, dan nanti total kolom itu tidak pernah benar. Di kolom berat biji kopi ia mengetik `1/2` untuk setengah kilogram, dan sel menampilkan `01/02/26`, sebuah tanggal di bulan Februari.',
      ),
      p(
        'Keyboard yang sama, jari yang sama, tetapi tiga hal aneh terjadi. Penyebabnya satu. Setiap kali kamu menekan `Enter`, spreadsheet menebak jenis isi yang baru saja kamu ketik, lalu menyimpannya sesuai tebakan itu. Kadang tebakannya pas, kadang tidak. Sub-bab ini mengajarkan cara spreadsheet menebak, supaya kamu bisa memastikan tebakannya selalu sesuai maksudmu.',
      ),

      terms(
        {
          term: 'data type (jenis data)',
          meaning:
            'Golongan isi sebuah sel yang menentukan apa yang bisa dilakukan terhadapnya. Angka bisa dijumlahkan, teks bisa disambung, nilai logika bisa dipakai untuk memilih. Angka `15000` dan teks `15000 rupiah` terlihat mirip, tetapi jenisnya berbeda, sehingga yang pertama bisa dikali 2 dan yang kedua tidak.',
        },
        {
          term: 'number (angka)',
          meaning:
            'Jenis data yang bisa dihitung. Yang mengejutkan pemula, tanggal, jam, persen, dan nilai uang juga disimpan sebagai angka. Tanggal 17/08/2026 tersimpan sebagai `46251`, jam 08:30 tersimpan sebagai `0,354166`, dan 10% tersimpan sebagai `0,1`. Yang membuatnya tampil sebagai tanggal atau persen hanyalah format.',
        },
        {
          term: 'text (teks, string)',
          meaning:
            'Jenis data berupa tulisan yang tidak dihitung. Programmer menyebutnya string, dibaca "string". Nama menu `Kopi susu`, kode `KP-001`, dan nomor telepon yang harus tetap diawali nol sebaiknya disimpan sebagai teks.',
        },
        {
          term: 'logical value (nilai logika)',
          meaning:
            'Jenis data yang hanya punya dua kemungkinan, benar atau salah. Excel dan Google Sheets berbahasa Inggris menampilkannya `TRUE` dan `FALSE`. LibreOffice Calc dengan pengaturan bahasa Indonesia menampilkannya `BENAR` dan `SALAH`. Nilai ini dihasilkan perbandingan seperti `=B2>20` dan dipakai oleh fungsi `IF` di Bab 3.',
        },
        {
          term: 'apostrophe prefix (tanda petik di depan)',
          meaning:
            "Tanda petik tunggal `'` yang diketik di awal isi sel untuk memaksa isinya disimpan sebagai teks. Mengetik `'0812345678` menghasilkan teks `0812345678` dengan nol yang utuh. Tanda petiknya sendiri tidak tampil di sel, hanya terlihat di formula bar saat sel diedit.",
        },
        {
          term: 'leading zero (nol di depan)',
          meaning:
            'Angka nol yang berada paling depan, seperti pada nomor telepon `0812...` atau kode pos tertentu. Untuk angka, nol di depan tidak punya arti, karena 0812 sama dengan 812. Karena itu spreadsheet membuangnya, kecuali isinya disimpan sebagai teks.',
        },
        {
          term: 'serial number (nomor seri tanggal)',
          meaning:
            'Angka yang dipakai spreadsheet untuk menyimpan tanggal, yaitu jumlah hari sejak tanggal awal tertentu. Di Excel, Google Sheets, dan LibreOffice, tanggal 5 Juli 2011 bernilai `40729`. Karena tanggal adalah angka, kamu bisa menghitung selisih dua tanggal dengan pengurangan biasa.',
        },
        {
          term: 'precision (presisi)',
          meaning:
            'Banyaknya digit angka yang bisa disimpan dengan tepat. Dokumen batas resmi Excel menyebut presisinya 15 digit. Angka yang lebih panjang, seperti NIK 16 digit atau nomor kartu 16 digit, akan diubah digit terakhirnya. Itulah alasan nomor identitas selalu disimpan sebagai teks.',
        },
        {
          term: 'ISNUMBER, ISTEXT, ISLOGICAL',
          meaning:
            'Tiga fungsi pemeriksa yang menjawab apakah isi sebuah sel berupa angka, teks, atau nilai logika. Nama fungsinya bisa dibaca sebagai pertanyaan bahasa Inggris, misalnya `ISNUMBER` berarti "is number?", yaitu "apakah ini angka?". Hasilnya selalu nilai logika. Fungsi dibahas lengkap di Bab 2, di sini ketiganya dipakai sebagai alat periksa.',
        },
      ),

      h2('1. Empat hal yang bisa disimpan sebuah sel'),
      p(
        'Setiap sel menyimpan salah satu dari empat hal. Mengetahui yang mana jauh lebih penting daripada mengetahui tampilannya.',
      ),
      table(
        ['Isi', 'Contoh', 'Bisa dihitung?', 'Ciri saat dipilih'],
        [
          [
            'Angka',
            '`15000`, `17/08/2026`, `10%`, `08:30`',
            'Ya',
            'Formula bar menampilkan angka atau tanggal',
          ],
          [
            'Teks',
            '`Kopi susu`, `KP-001`, `15000 rupiah`',
            'Tidak',
            'Formula bar menampilkan tulisan apa adanya',
          ],
          [
            'Nilai logika',
            '`BENAR` atau `TRUE`',
            'Ya, benar bernilai 1 dan salah bernilai 0',
            'Tampil sebagai kata benar atau salah',
          ],
          [
            'Rumus',
            '`=B2*C2`',
            'Hasilnya bisa angka, teks, atau nilai logika',
            'Formula bar menampilkan rumus diawali `=`',
          ],
        ],
      ),
      p(
        'Ada satu hal kelima yang bukan isi ketikan, yaitu nilai error seperti `#VALUE!`. Nilai error muncul sebagai hasil rumus yang gagal, dan kamu akan sering bertemu dengannya. Bab 2 punya satu sub-bab khusus untuk membacanya.',
      ),

      h2('2. Spreadsheet menebak saat kamu menekan Enter'),
      p(
        'Cara terbaik melihat tebakan spreadsheet adalah mengetik beberapa isi lalu memeriksanya dengan tiga fungsi pemeriksa. Di kolom A diketik isi yang berbeda-beda. Kolom B sampai D berisi `=ISNUMBER(A2)`, `=ISTEXT(A2)`, dan `=ISLOGICAL(A2)` untuk baris masing-masing. Kolom E berisi `=A2*2`, yaitu percobaan mengalikan isinya dengan 2.',
      ),
      table(
        ['Yang diketik di A', 'Yang tampil di A', 'Angka?', 'Teks?', 'Logika?', 'Dikali 2'],
        [
          ['`15000`', '15000', 'BENAR', 'SALAH', 'SALAH', '30000'],
          ['`15.000`', '15000', 'BENAR', 'SALAH', 'SALAH', '30000'],
          ['`Rp15.000`', 'Rp15.000,00', 'BENAR', 'SALAH', 'SALAH', 'Rp30.000,00'],
          ['`15000 rupiah`', '15000 rupiah', 'SALAH', 'BENAR', 'SALAH', '#VALUE!'],
          ['`0812345678`', '812345678', 'BENAR', 'SALAH', 'SALAH', '1624691356'],
          ["`'0812345678`", '0812345678', 'SALAH', 'BENAR', 'SALAH', '1624691356'],
          ['`17/08/2026`', '17/08/26', 'BENAR', 'SALAH', 'SALAH', '92502'],
          ['`10%`', '10,00%', 'BENAR', 'SALAH', 'SALAH', '0,2'],
          ['`08:30`', '08:30:00', 'BENAR', 'SALAH', 'SALAH', '0,708333333333333'],
          ['`1/2`', '01/02/26', 'BENAR', 'SALAH', 'SALAH', '92108'],
          ['`2,5`', '2,5', 'BENAR', 'SALAH', 'SALAH', '5'],
          ['`12 kg`', '12 kg', 'SALAH', 'BENAR', 'SALAH', '#VALUE!'],
          ['`TRUE`', 'TRUE', 'SALAH', 'BENAR', 'SALAH', '#VALUE!'],
          ['`BENAR`', 'BENAR', 'BENAR', 'SALAH', 'BENAR', '2'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7 dengan pengaturan Indonesia. Hasil keduanya identik',
      ),
      p(
        'Tabel itu padat, jadi kita bedah per kelompok. Baris pertama sampai ketiga adalah angka yang sama, ditulis tiga cara. Dengan pengaturan Indonesia, titik dibaca sebagai pemisah ribuan, sehingga `15.000` menjadi angka 15000. Penulisan `Rp15.000` bahkan dikenali sebagai nilai uang dan langsung diberi format mata uang. Ketiganya bisa dikali 2.',
      ),
      p(
        'Baris `15000 rupiah` dan `12 kg` berbeda. Begitu ada kata di belakang angka, seluruh isinya menjadi teks. Teks tidak bisa dikali, sehingga hasilnya nilai error `#VALUE!`. Inilah sumber masalah kolom harga Dimas. Satuan seperti rupiah atau kg sebaiknya ditulis di judul kolom, misalnya "Harga (Rp)" atau "Berat (kg)", sedangkan selnya cukup berisi angka.',
      ),
      p(
        'Baris nomor telepon memperlihatkan dua hal. Tanpa tanda petik, `0812345678` menjadi angka dan nol di depannya dibuang. Dengan tanda petik, isinya menjadi teks dan nolnya utuh. Perhatikan hasil dikali 2 pada baris bertanda petik. LibreOffice tetap menghitungnya menjadi 1624691356, karena operator kali mencoba mengubah teks yang mirip angka menjadi angka. Dokumentasi Microsoft menjelaskan perilaku yang sama di Excel, misalnya `="1"+"2"` menghasilkan 3. Jadi menyimpan nomor telepon sebagai teks tidak menghalangi rumus yang memang ingin menghitungnya, tetapi kamu memang tidak pernah perlu menjumlahkan nomor telepon.',
      ),
      p(
        'Baris `1/2` adalah jebakan yang paling sering dialami. Dengan pengaturan Indonesia, pola angka garis miring angka dibaca sebagai tanggal hari dan bulan, sehingga `1/2` menjadi tanggal 1 Februari tahun berjalan. Kalau yang kamu maksud adalah setengah, ketik `0,5`, atau `50%` bila itu persentase.',
      ),
      p(
        'Dua baris terakhir khusus untuk nilai logika di LibreOffice Calc berbahasa Indonesia. Kata `TRUE` yang diketik justru menjadi teks, sedangkan kata `BENAR` dikenali sebagai nilai logika. Ini karena LibreOffice memakai kata dari pengaturan bahasa yang dipilih. Cara yang berlaku di ketiga aplikasi adalah memakai fungsi `=TRUE()` atau sebuah perbandingan seperti `=1=1`. Keduanya menghasilkan nilai logika benar di LibreOffice, dan dokumentasi Excel serta Google Sheets mendefinisikan fungsi `TRUE` dengan arti yang sama.',
      ),
      callout(
        'warning',
        'Tebakan bergantung pada pengaturan regional',
        'Semua tebakan di tabel ini memakai pengaturan Indonesia, yaitu koma desimal, titik ribuan, dan tanggal berurutan hari, bulan, tahun. Dengan pengaturan Amerika, `15.000` menjadi 15 koma nol, dan `05/01/2026` menjadi 1 Mei, bukan 5 Januari. Sub-bab 1.3 membahas pengaturan ini, karena ia juga menentukan cara menulis rumus.',
      ),

      h2('3. Nol di depan dan angka yang terlalu panjang'),
      p(
        'Nomor telepon, NIK, nomor rekening, dan kode pos terlihat seperti angka, tetapi sebenarnya label. Kamu tidak akan pernah menjumlahkan dua nomor telepon. Label seperti ini harus disimpan sebagai teks, dan ada dua alasan kuat.',
      ),
      p(
        'Alasan pertama adalah nol di depan, yang sudah kamu lihat. Alasan kedua adalah panjangnya. Dokumen batas resmi Excel menyebut presisi angka di Excel adalah 15 digit, dan halaman Microsoft tentang nol di depan menjelaskan bahwa Excel memotong data angka menjadi 15 digit lalu menampilkannya dalam notasi ilmiah. NIK punya 16 digit, sehingga di Excel digit terakhirnya akan berubah menjadi nol. NIK siapa pun yang diketik sebagai angka akan rusak tanpa pesan.',
      ),
      p(
        'LibreOffice Calc berperilaku sedikit berbeda. Dalam percobaan, NIK 16 digit yang diketik sebagai angka masih tampil utuh, tetapi angka 19 digit `1234567890123456789` berubah menjadi `1,23456789012346E+018`. Jangan bergantung pada perbedaan ini. File yang kamu buat di LibreOffice bisa dibuka orang lain di Excel, dan aturan yang aman di ketiga aplikasi tetap sama, yaitu simpan label sebagai teks.',
      ),
      table(
        [
          'Nama',
          'Telepon diketik biasa',
          'Telepon di kolom Text',
          'NIK diketik biasa',
          'NIK di kolom Text',
        ],
        [
          ['Ayu', '81234567890', '081234567890', '3273015708990001', '3273015708990001'],
          ['Budi', '85700112233', '085700112233', '3201011203880002', '3201011203880002'],
        ],
        'Kolom C dan E diformat Text sebelum diketik. Dihitung di LibreOffice Calc, NIK di contoh ini fiktif',
      ),
      p(
        'Ada dua cara resmi menyimpan label sebagai teks, dan keduanya disebut di bantuan LibreOffice maupun Microsoft.',
      ),
      ul(
        '**Format kolomnya sebagai Text sebelum mengetik.** Pilih kolomnya, buka Format Cells, lalu pilih kategori Text. Bantuan LibreOffice menegaskan bahwa angka yang sudah diketik sebelumnya tidak ikut berubah menjadi teks, hanya angka yang diketik sesudahnya. Jadi lakukan ini sebelum mengisi data.',
        "**Ketik tanda petik di depan.** Mengetik `'081234567890` menyimpannya sebagai teks. Tanda petiknya tidak tampil di sel. Cara ini cocok untuk satu dua sel, bukan untuk ratusan baris.",
      ),

      h2('4. Tanggal dan jam adalah angka'),
      p(
        'Ini mungkin fakta paling berguna di seluruh bab. Tanggal di spreadsheet disimpan sebagai angka, yaitu jumlah hari sejak sebuah tanggal awal. Jam disimpan sebagai pecahan dari satu hari.',
      ),
      table(
        ['Yang diketik', 'Yang tersimpan', 'Kenapa'],
        [
          ['`17/08/2026`', '46251', 'Hari ke-46.251 sejak tanggal awal'],
          [
            '`05/07/2011`',
            '40729',
            'Sama dengan contoh di dokumentasi resmi Microsoft untuk sistem tanggal 1900',
          ],
          ['`08:30`', '0,354166...', 'Delapan setengah jam dari 24 jam'],
          [
            '`17/08/2026` lalu ditambah 1',
            '46252, tampil 18/08/26',
            'Menambah 1 berarti maju satu hari',
          ],
        ],
        'Dihitung di LibreOffice Calc. Nilai seri 40729 cocok dengan halaman Date systems in Excel',
      ),
      p(
        'Karena tanggal adalah angka, banyak hitungan menjadi sederhana. Tanggal jatuh tempo adalah tanggal faktur ditambah 30. Umur pesanan adalah hari ini dikurangi tanggal pesan. Bab 4 membahas semua ini dengan fungsi tanggal. Untuk sekarang, cukup pegang satu hal. Tanggal yang benar adalah tanggal yang dikenali sebagai angka. Tanggal yang tersimpan sebagai teks, misalnya karena diketik dengan format yang tidak dikenali, tidak bisa dihitung.',
      ),
      p(
        'Satu catatan untuk pembaca yang ingin tahu detailnya. Dokumentasi Microsoft menyebut sistem tanggal 1900 menghitung dari 1 Januari 1900. LibreOffice memakai 30 Desember 1899 sebagai hari ke-0. Dalam percobaan, `31/12/1899` bernilai 1 dan `30/12/1899` bernilai 0. Untuk tanggal sejak Maret 1900, nilai seri di keduanya sama, seperti yang dibuktikan contoh 40729 tadi. Kamu tidak akan bertemu tanggal setua itu di data penjualan, jadi perbedaan ini cukup diketahui saja.',
      ),

      h2('5. Cara memeriksa jenis isi sel'),
      p(
        'Kamu tidak perlu menebak-nebak. Ada beberapa cara memeriksa jenis isi sel, dari yang paling cepat sampai yang paling pasti.',
      ),
      table(
        ['Cara', 'Excel', 'Google Sheets', 'LibreOffice Calc'],
        [
          [
            'Lihat perataan bawaan',
            'Angka rata kanan, teks rata kiri, selama perataan tidak diubah',
            'Sama',
            'Sama. Bantuan LibreOffice menyebut angka berformat teks tampil rata kiri seperti teks lain',
          ],
          [
            'Tanda peringatan',
            'Segitiga hijau di pojok sel untuk angka yang tersimpan sebagai teks',
            'Tidak dijelaskan di bantuan yang dirujuk materi ini',
            'Tidak ada segitiga, gunakan Value Highlighting',
          ],
          [
            'Pewarnaan jenis isi',
            'Tidak ada padanan langsung',
            'Tidak ada padanan langsung',
            'Menu View, lalu Value Highlighting, atau `Ctrl+F8`. Teks hitam, angka biru, rumus hijau',
          ],
          ['Fungsi pemeriksa', '`=ISNUMBER(A2)` dan `=ISTEXT(A2)`', 'Sama', 'Sama'],
        ],
      ),
      p(
        'Perataan adalah petunjuk cepat, tetapi bisa menipu, karena siapa pun bisa mengubah perataan sel. Fungsi pemeriksa selalu jujur. Kalau kamu mewarisi file dari orang lain dan total sebuah kolom terasa janggal, tambahkan satu kolom berisi `=ISNUMBER(...)` di sebelahnya. Baris yang menjawab `SALAH` atau `FALSE` adalah tersangkanya.',
      ),

      h2('Rangkuman'),
      ul(
        'Setiap sel menyimpan angka, teks, nilai logika, atau rumus. Jenis inilah yang menentukan apakah isinya bisa dihitung.',
        'Spreadsheet menebak jenis isi saat `Enter` ditekan, dan tebakannya mengikuti pengaturan regional.',
        'Angka yang diikuti kata, seperti `15000 rupiah`, menjadi teks dan menghasilkan `#VALUE!` bila dikali. Tulis satuan di judul kolom.',
        'Label seperti nomor telepon, NIK, dan nomor rekening disimpan sebagai teks, lewat format Text sebelum mengetik atau tanda petik di depan.',
        'Excel hanya menyimpan 15 digit angka dengan tepat, sehingga NIK 16 digit yang disimpan sebagai angka akan rusak.',
        'Tanggal dan jam disimpan sebagai angka. 17/08/2026 bernilai 46251, dan menambah 1 berarti maju sehari.',
        'Ketik `1/2` maka yang tersimpan adalah tanggal. Untuk setengah, ketik `0,5` atau `50%`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin mengirim pesan promo ke anggota Kopi Pagi lewat WhatsApp. Dimas menyerahkan daftar pelanggan yang ia ketik kemarin. Saat Bu Rina menyalin nomor di kolom Telepon, semua nomor diawali angka 8, bukan 0, sehingga sebagian aplikasi pengirim pesan menolaknya.',
      ),
      p(
        'Bu Rina memeriksa dengan `=ISNUMBER(B2)` dan mendapat `BENAR` di semua baris. Artinya nomor itu tersimpan sebagai angka, dan nol di depannya sudah hilang sejak Dimas menekan `Enter`. Mengubah format kolom menjadi Text sekarang tidak menolong, karena bantuan LibreOffice menyebut angka yang sudah diketik tidak ikut berubah, dan lagi pula nol yang hilang tidak tersimpan di mana pun.',
      ),
      p(
        'Untuk data yang sudah telanjur rusak, ada perbaikan dengan rumus yang akan kamu pelajari di Bab 4, yaitu menambahkan nol di depan lalu menyimpannya sebagai teks. Untuk data baru, Bu Rina membuat aturan kedua untuk file Kopi Pagi. Sebelum mengisi daftar baru, format dulu kolom Telepon dan NIK sebagai Text. Dalam percobaan dengan kolom yang sudah diformat Text, nomor `081234567890` tersimpan utuh beserta nolnya, seperti di tabel bagian 3.',
      ),
      p(
        'Satu pelajaran yang lebih umum muncul dari kasus ini. Kerusakan data paling sering terjadi saat data pertama kali masuk, bukan saat dihitung. Lima detik memformat kolom sebelum mengetik menyelamatkan satu jam memperbaiki di kemudian hari.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        #VALUE!
        `,
        { caption: 'Hasil `=A5*2` bila A5 berisi teks 15000 rupiah, di LibreOffice Calc 25.8.7' },
      ),
      p(
        'Nilai error `#VALUE!` berarti sebuah rumus menerima jenis data yang salah. Tabel kode error LibreOffice menyebutnya kode 519, dan menjelaskan bahwa sel yang dirujuk berisi teks padahal yang dibutuhkan angka. Dokumentasi Microsoft untuk Excel menjelaskan hal serupa, yaitu `#VALUE!` muncul karena format yang salah atau jenis data yang tidak didukung. Perbaikannya ada di isi selnya, bukan di rumusnya. Hapus kata rupiah, kg, atau satuan lain dari sel, lalu pindahkan satuannya ke judul kolom.',
      ),
      code(
        'text',
        `
        01/02/26
        `,
        { caption: 'Yang tampil setelah mengetik 1/2 dengan pengaturan Indonesia' },
      ),
      p(
        'Ini bukan pesan error, dan justru karena itu berbahaya. Tidak ada peringatan sama sekali, isinya hanya berubah menjadi tanggal 1 Februari. Kalau sel itu ikut dijumlahkan, yang ikut dijumlahkan adalah angka seri tanggalnya, yaitu 46054. Ketik ulang sebagai `0,5`. Kalau kamu memang perlu menampilkan pecahan, gunakan format pecahan, yang dibahas di sub-bab 1.4.',
      ),
      code(
        'text',
        `
        1,23456789012346E+018
        `,
        {
          caption:
            'Yang tampil setelah mengetik angka 19 digit 1234567890123456789 di LibreOffice Calc',
        },
      ),
      p(
        'Huruf E berarti notasi ilmiah, yaitu cara menulis angka sangat besar dengan pangkat sepuluh. `1,23E+018` berarti 1,23 dikali 10 pangkat 18. Bagi label seperti nomor kartu, tampilan ini tanda bahwa isinya sudah disimpan sebagai angka dan digit belakangnya mungkin sudah hilang. Hapus, format kolomnya sebagai Text, lalu ketik ulang dari sumber aslinya.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`#VALUE!`',
            'Rumus menghitung sel berisi teks, misalnya angka dengan kata satuan',
            'Simpan angka saja di sel, pindahkan satuan ke judul kolom',
          ],
          [
            'Tanggal muncul padahal mengetik pecahan',
            'Pola angka garis miring angka dibaca sebagai tanggal',
            'Ketik `0,5` atau gunakan format pecahan',
          ],
          [
            'Nol di depan nomor hilang',
            'Nomor tersimpan sebagai angka',
            'Format kolom sebagai Text sebelum mengetik, atau pakai tanda petik',
          ],
          [
            'Angka panjang menjadi notasi E',
            'Angka melebihi presisi atau lebar tampilan',
            'Simpan label panjang sebagai teks dan ketik ulang dari sumbernya',
          ],
          [
            'Kata `TRUE` tidak dianggap nilai logika di LibreOffice berbahasa Indonesia',
            'LibreOffice memakai kata dari pengaturan bahasa, yaitu `BENAR` dan `SALAH`',
            'Pakai `=TRUE()` atau sebuah perbandingan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengetik satuan di dalam sel, seperti `15000 rupiah`',
            'Lebih jelas dibaca orang',
            'Isinya menjadi teks, tidak ikut dijumlahkan, dan menghasilkan `#VALUE!` bila dikali',
          ],
          [
            'Mengetik nomor telepon atau NIK sebagai angka',
            'Isinya memang hanya digit',
            'Nol di depan hilang, dan di Excel digit ke-16 dari NIK berubah menjadi nol',
          ],
          [
            'Mengubah format kolom menjadi Text setelah data diketik',
            'Formatnya sudah benar sekarang',
            'Angka yang sudah ada tidak ikut menjadi teks, dan nol yang hilang tidak kembali',
          ],
          [
            'Mengetik `1/2` untuk setengah',
            'Di kertas, itu memang cara menulis setengah',
            'Spreadsheet menyimpannya sebagai tanggal 1 Februari',
          ],
          [
            'Menyimpulkan jenis isi dari tampilannya',
            'Biasanya angka memang terlihat seperti angka',
            'Tampilan bisa diatur. Hanya fungsi pemeriksa atau formula bar yang memastikan jenisnya',
          ],
        ],
      ),
      p(
        'Baris kedua yang paling merugikan, karena kerusakannya tidak bisa dibalik. Nol yang dibuang dan digit yang dipotong tidak tersimpan di mana pun, sehingga satu-satunya perbaikan adalah mengetik ulang dari sumber aslinya. Jadikan kebiasaan bertanya sebelum mengetik satu kolom baru, apakah kolom ini akan dihitung atau hanya dibaca. Kalau hanya dibaca, simpan sebagai teks.',
      ),
      callout(
        'tip',
        'Tanya dulu, lalu ketik',
        'Untuk setiap kolom baru, tanyakan apakah nilainya akan dijumlahkan, dirata-rata, atau dibandingkan besar kecilnya. Kalau ya, simpan sebagai angka tanpa satuan. Kalau tidak, misalnya nomor telepon, kode pos, atau nomor pesanan, format kolomnya sebagai Text lebih dulu.',
      ),

      references(
        {
          label: 'Keeping leading zeros and large numbers',
          href: 'https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers',
          source: 'Microsoft Support',
          note: 'Excel membuang nol di depan dan memotong angka menjadi 15 digit',
        },
        {
          label: 'Convert numbers stored as text to numbers in Excel',
          href: 'https://support.microsoft.com/en-us/excel/convert-numbers-stored-as-text-to-numbers-in-excel',
          source: 'Microsoft Support',
          note: 'Tanda peringatan untuk angka yang tersimpan sebagai teks',
        },
        {
          label: 'Calculation operators and precedence in Excel',
          href: 'https://support.microsoft.com/en-us/excel/calculation-operators-and-precedence-in-excel',
          source: 'Microsoft Support',
          note: 'Bagian How Excel converts values in formulas',
        },
        {
          label: 'Date systems in Excel',
          href: 'https://support.microsoft.com/en-us/excel/date-systems-in-excel',
          source: 'Microsoft Support',
          note: 'Contoh nilai seri 40729 untuk 5 Juli 2011',
        },
        {
          label: 'How to correct a #VALUE! error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-value-error',
          source: 'Microsoft Support',
        },
        {
          label: 'TRUE',
          href: 'https://support.google.com/docs/answer/3093307',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Formatting Numbers as Text',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/text_numbers.html',
          source: 'LibreOffice Help',
          note: 'Angka yang sudah diketik tidak ikut berubah menjadi teks',
        },
        {
          label: 'Entering a Number with Leading Zeros',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/integer_leading_zero.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'Value Highlighting',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/03080000.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'pengaturan-regional',
    'Pengaturan Regional, Koma, dan Titik Koma',
    16,
    'Kenapa rumus yang sama ditulis dengan koma di satu komputer dan titik koma di komputer lain, cara mengetahui mana yang dipakai aplikasimu, dan cara menulis angka serta tanggal yang aman di pengaturan apa pun.',
    [
      p(
        'Dimas menemukan tutorial berbahasa Inggris tentang membulatkan harga. Tutorial itu menulis `=ROUND(B2*1.1,0)` untuk menaikkan harga 10 persen lalu membulatkannya. Dimas menyalinnya ke spreadsheet Kopi Pagi di laptopnya. Hasilnya bukan harga baru, melainkan pesan kesalahan. Ia memeriksa ejaannya berkali-kali dan semuanya sama persis dengan tutorial.',
      ),
      p(
        'Rumusnya tidak salah. Yang berbeda adalah pengaturan regional laptopnya. Tutorial itu ditulis di komputer berpengaturan Amerika, yang memakai titik untuk desimal dan koma untuk memisahkan argumen. Laptop Dimas berpengaturan Indonesia, yang memakai koma untuk desimal, sehingga koma tidak bisa lagi dipakai untuk memisahkan argumen. Sub-bab ini menjelaskan tiga tanda yang diatur oleh pengaturan regional, dan cara menulis rumus yang bekerja di mana pun.',
      ),
      callout(
        'info',
        'Notasi yang dipakai di seluruh kategori ini',
        'Semua rumus di kategori ini ditulis dengan pemisah argumen titik koma, misalnya `=ROUND(A2;2)`, karena itulah yang dipakai pengaturan Indonesia di ketiga aplikasi. Kalau aplikasimu memakai pengaturan Amerika, ganti setiap titik koma pemisah argumen dengan koma. Bagian 4 sub-bab ini menunjukkan cara mengetahui mana yang dipakai aplikasimu dalam sepuluh detik.',
      ),

      terms(
        {
          term: 'regional settings (pengaturan regional)',
          meaning:
            'Kumpulan aturan penulisan angka, tanggal, dan mata uang yang mengikuti sebuah negara. Di Windows disebut Region, di LibreOffice disebut Locale setting, dan di Google Sheets disebut Locale. Pengaturan Indonesia menulis satu juta dua ratus ribu koma lima sebagai `1.200.000,5`, sedangkan pengaturan Amerika menulisnya `1,200,000.5`.',
        },
        {
          term: 'locale',
          meaning:
            'Istilah teknis untuk pengaturan regional, dibaca "lo-kal". Biasanya ditulis dengan kode bahasa dan negara, misalnya `id-ID` untuk bahasa Indonesia di Indonesia dan `en-US` untuk bahasa Inggris di Amerika Serikat. Semua hasil di materi ini dihitung dengan locale `id-ID`.',
        },
        {
          term: 'decimal separator (pemisah desimal)',
          meaning:
            'Tanda yang memisahkan bilangan bulat dari pecahannya. Pengaturan Indonesia memakai koma, sehingga dua setengah ditulis `2,5`. Pengaturan Amerika memakai titik, sehingga ditulis `2.5`.',
        },
        {
          term: 'thousands separator (pemisah ribuan)',
          meaning:
            'Tanda pengelompok tiga digit supaya angka besar mudah dibaca. Pengaturan Indonesia memakai titik, seperti pada `15.000`. Pengaturan Amerika memakai koma, seperti pada `15,000`. Tanda ini hanya untuk dibaca. Angka yang tersimpan tetap 15000.',
        },
        {
          term: 'list separator (pemisah daftar)',
          meaning:
            'Tanda yang memisahkan beberapa nilai dalam satu daftar. Di Excel, tanda inilah yang dipakai untuk memisahkan argumen fungsi, misalnya pemisah antara `B2` dan `2` di `=ROUND(B2;2)`. Microsoft menyebut koma sebagai bawaan untuk locale Inggris Amerika, dan menyebut bahwa pemisah desimal koma memaksa Excel memakai titik koma.',
        },
        {
          term: 'argument (argumen)',
          meaning:
            'Nilai yang diberikan kepada sebuah fungsi di dalam tanda kurung. Fungsi `ROUND` butuh dua argumen, yaitu angka yang dibulatkan dan jumlah angka di belakang koma. Pada `=ROUND(B2;2)`, argumen pertamanya `B2` dan argumen keduanya `2`. Bab 2 membahas argumen lebih dalam.',
        },
        {
          term: 'ISO 8601',
          meaning:
            'Standar internasional penulisan tanggal dengan urutan tahun, bulan, hari, misalnya `2026-01-05` untuk 5 Januari 2026. Dibaca "i-es-o delapan enam nol satu". Urutan ini tidak pernah tertukar antar negara, sehingga paling aman untuk data yang dipakai bersama. Bantuan LibreOffice menyebut pola tahun-bulan-hari selalu dikenali sebagai tanggal.',
        },
      ),

      h2('1. Tiga tanda yang diatur pengaturan regional'),
      p(
        'Pengaturan regional mengatur banyak hal, tetapi ada tiga tanda yang paling memengaruhi pekerjaanmu di spreadsheet, ditambah urutan tanggal.',
      ),
      table(
        ['Yang diatur', 'Pengaturan Indonesia', 'Pengaturan Amerika'],
        [
          ['Pemisah desimal', 'Koma, `2,5`', 'Titik, `2.5`'],
          ['Pemisah ribuan', 'Titik, `1.234.567`', 'Koma, `1,234,567`'],
          ['Pemisah argumen rumus', 'Titik koma, `=ROUND(A2;2)`', 'Koma, `=ROUND(A2,2)`'],
          [
            'Urutan tanggal',
            'Hari, bulan, tahun, `05/01/2026` berarti 5 Januari',
            'Bulan, hari, tahun, `05/01/2026` berarti 1 Mei',
          ],
        ],
      ),
      p(
        'Angka yang sama tampil berbeda menurut pengaturannya. Nilai 1234567,5 yang diberi format ribuan dengan satu angka desimal tampil `1.234.567,5` di LibreOffice berpengaturan Indonesia, dan `1,234,567.5` di LibreOffice berpengaturan Amerika. Nilai yang tersimpan sama persis. Yang berubah hanya cara menampilkannya.',
      ),

      h2('2. Kenapa rumus ikut terpengaruh'),
      p(
        'Sebuah tanda tidak bisa punya dua arti sekaligus di tempat yang sama. Kalau koma sudah dipakai sebagai tanda desimal, aplikasi tidak bisa membedakan apakah `1,2` di dalam rumus berarti satu koma dua atau dua argumen terpisah, yaitu 1 dan 2. Karena itu pengaturan yang memakai koma desimal memakai titik koma sebagai pemisah argumen. Dokumentasi Microsoft untuk Excel menyatakannya langsung, yaitu mengganti pemisah desimal menjadi koma memaksa Excel memakai titik koma sebagai pemisah daftar.',
      ),
      p(
        'Akibatnya bisa sangat halus. Berikut empat rumus yang diketik di LibreOffice Calc berpengaturan Indonesia dengan pemisah argumen titik koma.',
      ),
      table(
        ['Rumus yang diketik', 'Hasil', 'Yang terjadi'],
        [
          ['`=SUM(1;2)`', '3', 'Benar. Satu ditambah dua'],
          [
            '`=SUM(1,2)`',
            '1,2',
            'Tidak ada error. Koma dibaca sebagai desimal, sehingga yang dijumlahkan hanya satu angka, yaitu 1,2',
          ],
          ['`=ROUND(2,567;2)`', '2,57', 'Benar. 2,567 dibulatkan dua angka di belakang koma'],
          [
            '`=ROUND(2.567;2)`',
            '2567',
            'Tidak ada error. Titik dibaca sebagai pemisah ribuan, sehingga angkanya dua ribu lima ratus enam puluh tujuh',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7 dengan locale id-ID. Hasil keduanya identik',
      ),
      p(
        'Baris kedua dan keempat adalah yang paling berbahaya. Tidak ada pesan apa pun, hanya angka yang salah. Bayangkan rumus seperti itu menghitung total belanja bahan baku. Kesalahannya baru ketahuan saat uang di kas tidak cocok dengan laporan.',
      ),
      p(
        'Pemisah argumen bisa diibaratkan koma dan titik koma di kalimat bahasa Indonesia. Kalimat "beli gula, kopi, susu" jelas berisi tiga barang. Tetapi kalau koma juga dipakai untuk menulis "1,5 kg", daftar "beli 1,5 kg gula, 2 kg kopi" mulai membingungkan. Orang memakai titik koma untuk memisahkan butir daftar yang di dalamnya sudah ada koma. Spreadsheet melakukan hal yang sama. Analogi ini hanya untuk memahami alasannya. Di kalimat biasa, pembaca manusia masih bisa menebak maksudmu dari konteks, sedangkan spreadsheet tidak pernah menebak dan langsung memakai aturannya.',
      ),

      h2('3. Di mana pengaturannya di tiap aplikasi'),
      p(
        'Ketiga aplikasi mengambil pengaturan regional dari tempat yang berbeda, dan perbedaan ini penting saat kamu bekerja dengan orang lain.',
      ),
      table(
        ['Aplikasi', 'Asal pengaturannya', 'Tempat mengubahnya', 'Berlaku untuk'],
        [
          [
            'Excel di Windows',
            'Pengaturan Region di Windows. Microsoft menyebut Excel memakai pemisah sistem secara bawaan',
            'Pemisah daftar ada di pengaturan Region Windows, bagian Additional settings. Pemisah desimal dan ribuan bisa juga diganti khusus Excel di **File**, lalu **Options**, lalu **Advanced**, dengan mematikan Use system separators',
            'Komputer itu. Pengaturan Windows berlaku untuk semua aplikasi',
          ],
          [
            'Google Sheets',
            'Pengaturan Locale milik spreadsheet itu sendiri',
            '**File**, lalu **Settings**, lalu pilih Locale',
            'Seluruh spreadsheet dan semua orang yang membukanya, menurut bantuan Google',
          ],
          [
            'LibreOffice Calc',
            'Locale setting di LibreOffice, yang bawaannya mengikuti sistem operasi',
            'Locale di **Tools**, lalu **Options**, lalu **Language Settings**, lalu **Languages**. Pemisah rumus di **Tools**, lalu **Options**, lalu **LibreOffice Calc**, lalu **Formula**',
            'LibreOffice di komputer itu',
          ],
        ],
      ),
      p(
        'Perhatikan kolom terakhir. Di Excel dan LibreOffice, pengaturannya milik komputer. File yang sama bisa menampilkan `1.234.567,5` di laptop Bu Rina dan `1,234,567.5` di laptop pemasok dari luar negeri, dan keduanya benar. Di Google Sheets, pengaturannya milik file. Siapa pun yang membuka spreadsheet itu melihat format yang sama, dan mengubah Locale mengubahnya untuk semua orang.',
      ),
      p(
        'LibreOffice punya satu kelonggaran yang ditemukan saat menyiapkan materi ini. Dengan pemisah argumen diatur ke koma, rumus `=SUM(1;2)` masih diterima dan menghasilkan 3. Titik koma adalah pemisah asli LibreOffice, dan halaman opsi Formula di bantuannya memang menyebut titik koma sebagai bentuk awal yang bisa diganti koma. Excel tidak selonggar itu. Dokumentasi Microsoft menyebut Excel menolak rumus yang memakai pemisah selain pemisah daftar yang berlaku.',
      ),

      h2('4. Tes sepuluh detik'),
      p('Cara paling pasti mengetahui pemisah yang dipakai aplikasimu adalah mencobanya langsung.'),
      code('text', `=SUM(1;2)`, { caption: 'Ketik di sel kosong mana pun, lalu tekan Enter' }),
      ul(
        '**Hasilnya 3.** Aplikasimu menerima titik koma. Semua rumus di kategori ini bisa kamu ketik persis seperti tertulis.',
        '**Muncul pesan bahwa rumusnya bermasalah.** Aplikasimu memakai koma. Ganti setiap titik koma pemisah argumen di materi ini dengan koma.',
      ),
      p(
        'Kalau kamu memakai Google Sheets, lakukan tes ini juga. Bantuan Google menyebut bahwa Locale mengubah format bawaan mata uang, tanggal, dan angka, tetapi tidak menuliskan aturan pemisah argumen secara terang. Tes langsung lebih bisa dipercaya daripada tebakan. Saat kamu mengetik rumus, bantuan Google menyebut Sheets menampilkan kotak bantuan fungsi berisi definisi, sintaks, dan contoh, dan kotak itu bisa dibuka atau ditutup dengan `Shift+F1`.',
      ),

      h2('5. Menulis angka dan tanggal yang aman di mana pun'),
      p(
        'Kalau file kamu dipakai di komputer dengan pengaturan berbeda, atau kamu menyalin rumus dari internet, tiga kebiasaan berikut mencegah hampir semua masalah. Semuanya diuji di LibreOffice Calc dengan locale Indonesia dan Amerika.',
      ),
      table(
        ['Kebiasaan', 'Contoh', 'Hasil di locale Indonesia', 'Hasil di locale Amerika'],
        [
          ['Tulis persentase, bukan angka desimal', '`=B1*110%`', '19800', '19800'],
          [
            'Tulis desimal mengikuti pengaturanmu',
            '`=B1*1,1` di Indonesia, `=B1*1.1` di Amerika',
            '19800',
            '19800',
          ],
          ['Tulis desimal gaya Amerika di locale Indonesia', '`=B1*1.1`', '`#NAME?`', '19800'],
          [
            'Buat tanggal dengan fungsi DATE',
            '`=DATE(2026;1;5)` atau `=DATE(2026,1,5)`',
            '5 Januari',
            '5 Januari',
          ],
          [
            'Ketik tanggal dengan urutan tahun, bulan, hari',
            '`2026-01-05`',
            '5 Januari',
            '5 Januari',
          ],
          ['Ketik tanggal dengan garis miring', '`05/01/2026`', '5 Januari', '1 Mei'],
        ],
        'B1 berisi 18000. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Persentase bekerja sama di kedua pengaturan karena tanda persen tidak bergantung pada tanda desimal. Menaikkan harga 10 persen cukup ditulis `110%`, dan potongan 15 persen cukup ditulis `85%`. Kalau angka desimalnya tidak bisa diubah menjadi persen, tulis angka itu di sebuah sel, lalu rujuk selnya dari rumus. Angka di dalam sel ditampilkan mengikuti pengaturan masing-masing komputer, jadi tidak pernah salah dibaca.',
      ),
      p(
        'Untuk tanggal, fungsi `DATE` menerima tahun, bulan, dan hari sebagai angka terpisah, sehingga tidak mungkin tertukar. Ketiga aplikasi punya fungsi ini dengan urutan argumen yang sama. Mengetik tanggal dengan urutan tahun, bulan, hari juga aman di LibreOffice, karena bantuannya menyebut pola itu selalu dikenali. Hindari mengetik tanggal dengan garis miring di file yang dipakai lintas negara, karena `05/01/2026` dibaca 5 Januari oleh satu komputer dan 1 Mei oleh komputer lain.',
      ),
      callout(
        'tip',
        'Menyalin rumus dari tutorial berbahasa Inggris',
        'Sebelum menempelkan rumus, ubah dulu tiga hal bila pengaturanmu Indonesia. Koma pemisah argumen menjadi titik koma, titik desimal menjadi koma, dan angka desimal sebaiknya diganti persen atau dipindah ke sel. `=ROUND(B2*1.1,0)` menjadi `=ROUND(B2*110%;0)`.',
      ),

      h2('6. Nama fungsi yang diterjemahkan'),
      p(
        'Selain tanda, nama fungsi pun bisa berbeda. Bantuan LibreOffice menyebut nama fungsi di LibreOffice bisa dilokalkan, dan menyediakan pilihan Use English function names di **Tools**, lalu **Options**, lalu **LibreOffice Calc**, lalu **Formula**. Bantuan Google Sheets menyebut fungsi bisa ditampilkan dalam bahasa Inggris dan 21 bahasa lain, dengan pilihan Always use English function names di **File**, lalu **Settings**.',
      ),
      p(
        'Materi ini selalu memakai nama fungsi bahasa Inggris, seperti `SUM`, `IF`, dan `VLOOKUP`. Nama inilah yang dipakai di dokumentasi resmi ketiga aplikasi, di hampir semua tutorial, dan di forum tanya jawab. Kalau aplikasimu menampilkan nama fungsi dalam bahasa lain, aktifkan pilihan nama fungsi bahasa Inggris tadi supaya rumus di materi ini bisa kamu ketik apa adanya.',
      ),

      h2('Rangkuman'),
      ul(
        'Pengaturan regional menentukan pemisah desimal, pemisah ribuan, pemisah argumen rumus, dan urutan tanggal.',
        'Pengaturan Indonesia memakai koma desimal, sehingga pemisah argumen rumusnya titik koma. Pengaturan Amerika memakai titik desimal dan koma sebagai pemisah argumen.',
        'Rumus dengan pemisah keliru tidak selalu menghasilkan error. Di locale Indonesia, `=SUM(1,2)` diam-diam menghasilkan 1,2.',
        'Excel mengambil pengaturan dari Windows, LibreOffice dari Locale setting-nya, dan Google Sheets dari pengaturan Locale milik spreadsheet itu.',
        'Tes cepat dengan `=SUM(1;2)` memberi tahu pemisah yang dipakai aplikasimu.',
        'Persentase dan fungsi `DATE` bekerja sama di semua pengaturan. Tanggal dengan garis miring tidak.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kopi Pagi berencana menaikkan semua harga 10 persen bulan depan. Dimas menyiapkan kolom Harga Baru dengan rumus dari tutorial yang ia temukan, lalu memeriksanya di LibreOffice berpengaturan Indonesia. Harga kopi susu 18000 ada di sel `B1`.',
      ),
      table(
        ['Versi rumus', 'Yang diketik', 'Hasil'],
        [
          ['Disalin apa adanya dari tutorial', '`=ROUND(B1*1.1,0)`', '`#NAME?`'],
          [
            'Koma sudah diganti titik koma',
            '`=ROUND(B1*1.1;0)`',
            '`#NAME?`, karena `1.1` masih tidak dikenali sebagai angka',
          ],
          ['Desimal sudah diganti koma', '`=ROUND(B1*1,1;0)`', '19800'],
          ['Memakai persen', '`=ROUND(B1*110%;0)`', '19800'],
        ],
        'Dihitung di LibreOffice Calc dengan locale id-ID',
      ),
      p(
        'Dimas sempat bingung karena versi kedua tetap menampilkan `#NAME?` padahal komanya sudah diganti. Rumus itu punya dua masalah sekaligus, yaitu pemisah argumen dan tanda desimal, dan memperbaiki satu masalah belum cukup selama masalah lainnya masih ada. Versi ketiga dan keempat sama-sama benar di laptopnya.',
      ),
      p(
        'Bu Rina lalu khawatir soal akuntannya, yang memakai pengaturan Amerika. Apakah rumus itu akan rusak saat file dibuka di sana? Untuk menjawabnya, file disimpan sebagai XLSX dan ODS di LibreOffice berpengaturan Indonesia, isi kedua file itu dibuka, lalu file XLSX-nya dibuka lagi di LibreOffice berpengaturan Amerika.',
      ),
      code(
        'text',
        `
        Rumus di dalam harga.xlsx:
           ROUND(B1*110%,0)
           ROUND(B1*1.1,0)
        Rumus di dalam harga.ods:
           of:=ROUND([.B1]*110%;0)
           of:=ROUND([.B1]*1.1;0)
        harga.xlsx dibuka dengan locale en-US dan pemisah koma:
           A2: =ROUND(B1*110%,0)  ->  19800
           A3: =ROUND(B1*1.1,0)  ->  19800
        `,
        {
          caption:
            'Keluaran skrip pemeriksa di LibreOffice Calc 25.8.7 dan 24.2.7, identik di keduanya',
        },
      ),
      p(
        'Hasilnya menenangkan. Di dalam file, rumus tidak disimpan seperti yang kamu ketik. File XLSX menyimpannya dengan koma pemisah dan titik desimal, file ODS menyimpannya dengan titik koma pemisah dan titik desimal, apa pun pengaturan komputer pembuatnya. Saat file dibuka, aplikasi menerjemahkan rumus itu ke pemisah milik komputer pembacanya. Kedua versi rumus tampil benar di pengaturan Amerika.',
      ),
      p(
        'Jadi yang perlu diwaspadai bukan file yang dikirim, melainkan rumus yang dikirim sebagai tulisan, misalnya lewat chat, email, atau dokumen panduan, lalu diketik ulang oleh orang lain. Untuk keperluan itu Bu Rina memilih versi keempat. Akuntannya cukup mengganti titik koma dengan koma, sedangkan versi ketiga juga menuntut koma desimal diganti titik, dan langkah kedua itulah yang paling sering terlupa.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        We found a problem with this formula. Try clicking Insert Function on the Formulas tab to fix it, or click Help for more info on common formula problems.
        `,
        { caption: 'Pesan Excel saat pemisah argumen tidak cocok, dikutip dari Microsoft Learn' },
      ),
      p(
        'Pesan ini tidak bisa dijalankan di komputer tempat materi ditulis, jadi teksnya dikutip dari artikel resmi Microsoft Learn tentang error rumus akibat pemisah daftar. Penyebab menurut artikel itu adalah pemisah daftar di pengaturan Region Windows tidak sama dengan tanda yang kamu ketik. Perbaikannya, pakai tanda yang sama dengan pemisah daftar yang berlaku, yaitu titik koma untuk pengaturan Indonesia.',
      ),
      code(
        'text',
        `
        Err:508
        Err:509
        #NAME?
        `,
        {
          caption:
            'Yang tampil di LibreOffice Calc locale id-ID untuk rumus dengan tanda gaya Amerika',
        },
      ),
      p(
        'LibreOffice tidak memunculkan jendela pesan seperti Excel, melainkan menampilkan kode di sel. `Err:508` muncul pada `=SUM(A1,A2)`, dan tabel kode error resminya menyebut artinya kesalahan tanda kurung. `Err:509` muncul pada `=IF(A1>0,"ya","tidak")` dan `=ROUND(2,567,2)`, artinya ada operator yang hilang. Keduanya muncul karena koma tidak dikenali sebagai pemisah, sehingga isi di dalam kurung tidak lagi masuk akal. `#NAME?` muncul pada `=B1*1.1`, karena `1.1` bukan angka yang sah di pengaturan Indonesia.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Pesan We found a problem with this formula di Excel',
            'Pemisah argumen tidak sama dengan pemisah daftar Windows',
            'Ganti koma dengan titik koma, atau sebaliknya',
          ],
          [
            '`Err:508` atau `Err:509` di LibreOffice',
            'Koma dipakai sebagai pemisah argumen di locale berkoma desimal',
            'Pakai titik koma',
          ],
          [
            '`#NAME?` pada rumus berisi angka seperti `1.1`',
            'Titik desimal tidak dikenali di locale Indonesia',
            'Tulis `1,1`, atau lebih aman `110%`',
          ],
          [
            'Angka salah tanpa pesan apa pun',
            'Koma atau titik dibaca sebagai desimal atau ribuan',
            'Periksa setiap angka di dalam rumus, atau pindahkan angkanya ke sel',
          ],
          [
            'Tanggal bergeser bulan',
            'Urutan tanggal berbeda antar pengaturan',
            'Pakai `DATE` atau urutan tahun, bulan, hari',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyalin rumus dari tutorial apa adanya',
            'Tutorialnya resmi dan rumusnya sudah dicoba penulisnya',
            'Penulisnya memakai pengaturan lain. Pemisah argumen dan tanda desimal harus disesuaikan',
          ],
          [
            'Mengira rumus benar karena tidak ada pesan error',
            'Biasanya rumus yang salah memang memunculkan error',
            '`=SUM(1,2)` dan `=ROUND(2.567;2)` menghasilkan angka salah tanpa pesan apa pun',
          ],
          [
            'Menulis angka desimal langsung di dalam rumus',
            'Lebih cepat daripada membuat sel baru',
            'Angka itu bergantung pada tanda desimal. Persen atau sel terpisah tidak',
          ],
          [
            'Mengetik tanggal dengan garis miring di file yang dipakai bersama',
            'Begitulah tanggal biasa ditulis',
            'Komputer berpengaturan Amerika membaca 05/01/2026 sebagai 1 Mei',
          ],
          [
            'Mengubah Locale Google Sheets tanpa memberi tahu tim',
            'Hanya ingin tampilannya sesuai selera sendiri',
            'Locale Google Sheets berlaku untuk seluruh spreadsheet dan semua orang yang membukanya',
          ],
        ],
      ),
      p(
        'Baris kedua yang paling merugikan. Pesan error justru teman, karena ia menghentikanmu. Angka salah yang tampil tenang tidak menghentikan siapa pun. Setiap kali menulis rumus berisi angka, tanyakan apakah angka itu akan dibaca sama oleh komputer lain. Kalau ragu, pindahkan angkanya ke sel sendiri dan beri judul, misalnya "Kenaikan harga" berisi `10%`.',
      ),
      callout(
        'warning',
        'Uji dengan angka yang jawabannya kamu tahu',
        'Sebelum memakai rumus baru untuk data sungguhan, coba dulu dengan angka yang jawabannya bisa kamu hitung di kepala. Kalau `=ROUND(B1*110%;0)` dengan B1 berisi 18000 tidak menghasilkan 19800, ada yang salah, dan kamu menemukannya sebelum angka itu masuk laporan.',
      ),

      references(
        {
          label: "Formula errors when list separator isn't set correctly",
          href: 'https://learn.microsoft.com/en-us/troubleshoot/microsoft-365-apps/excel/formula-errors',
          source: 'Microsoft Learn',
          note: 'Asal pesan error dan hubungan pemisah argumen dengan pengaturan Region Windows',
        },
        {
          label: 'Change the character used to separate thousands or decimals',
          href: 'https://support.microsoft.com/en-us/excel/change-the-character-used-to-separate-thousands-or-decimals',
          source: 'Microsoft Support',
          note: 'Pilihan Use system separators di Excel',
        },
        {
          label: 'Import or export text (.txt or .csv) files',
          href: 'https://support.microsoft.com/en-us/excel/get-started/import-or-export-text-txt-or-csv-files',
          source: 'Microsoft Support',
          note: 'Pemisah desimal koma memaksa Excel memakai titik koma sebagai pemisah daftar',
        },
        {
          label: 'Set a spreadsheet’s location & calculation settings',
          href: 'https://support.google.com/docs/answer/58515',
          source: 'Google Docs Editors Help',
          note: 'Locale berlaku untuk seluruh spreadsheet, dan pilihan nama fungsi bahasa Inggris',
        },
        {
          label: 'Languages (Options)',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/optionen/01140000.html',
          source: 'LibreOffice Help',
          note: 'Locale setting dan pola tanggal yang dikenali',
        },
        {
          label: 'Formula',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/optionen/01060900.html',
          source: 'LibreOffice Help',
          note: 'Pemisah argumen dan nama fungsi bahasa Inggris',
        },
        {
          label: 'Add formulas & functions',
          href: 'https://support.google.com/docs/answer/46977',
          source: 'Google Docs Editors Help',
          note: 'Kotak bantuan fungsi yang menampilkan sintaks dan contoh',
        },
        {
          label: 'DATE function',
          href: 'https://support.microsoft.com/en-us/excel/functions/date-function',
          source: 'Microsoft Support',
        },
      ),
    ],
  ),
  written(
    'format-angka',
    'Format Angka Mengubah Tampilan, Bukan Nilai',
    13,
    'Cara menampilkan rupiah, persen, tanggal, dan kode berawalan nol dengan format angka, cara membaca kode format, dan kenapa dua tambah dua bisa tampil lima.',
    [
      p(
        'Bu Rina mencetak laporan penjualan minggu ini. Di laporan itu tertulis berat biji kopi yang dipakai cabang Bandung 2 kg dan cabang Bogor 2 kg, lalu baris totalnya menulis 5 kg. Akuntannya langsung bertanya bagaimana dua tambah dua bisa lima. Bu Rina memeriksa rumusnya dan rumusnya benar.',
      ),
      p(
        'Yang terjadi, berat sebenarnya adalah 2,4 kg di tiap cabang, totalnya 4,8 kg. Kolom itu diberi format tanpa angka di belakang koma, sehingga 2,4 tampil sebagai 2 dan 4,8 tampil sebagai 5. Format hanya mengubah cara angka ditampilkan. Angka yang disimpan dan dihitung tetap 2,4. Sub-bab ini mengajarkan cara memakai format dengan benar, sekaligus cara supaya tampilan tidak menipu pembaca laporanmu.',
      ),

      terms(
        {
          term: 'number format (format angka)',
          meaning:
            'Aturan cara sebuah angka ditampilkan, tanpa mengubah angkanya. Angka 18000 bisa tampil sebagai `18000`, `18.000`, `Rp18.000`, atau `1,80E+04`, semuanya dengan nilai yang sama. Format dipasang per sel, lewat menu Format Cells di Excel dan LibreOffice atau menu Format, lalu Number di Google Sheets.',
        },
        {
          term: 'format code (kode format)',
          meaning:
            'Tulisan pendek yang mendefinisikan sebuah format, misalnya `#.##0,00` untuk ribuan dengan dua angka desimal. Setiap format bawaan sebenarnya punya kode, dan kamu bisa menulis kode sendiri. Di LibreOffice, kode format ditulis mengikuti locale, sehingga di pengaturan Indonesia pemisah ribuannya titik dan desimalnya koma.',
        },
        {
          term: 'digit placeholder (penampung digit)',
          meaning:
            'Simbol di kode format yang mewakili posisi satu digit. Angka `0` menampilkan digit dan menambahkan nol bila digitnya tidak ada, sehingga kode `000000` menampilkan 42 sebagai `000042`. Tanda `#` menampilkan digit tanpa menambahkan nol yang tidak perlu. Penjelasan resminya ada di panduan kode format Microsoft dan LibreOffice.',
        },
        {
          term: 'General (Standard)',
          meaning:
            'Format bawaan setiap sel baru. Excel menyebutnya General, LibreOffice menyebutnya Standard. Format ini menampilkan angka apa adanya, tanpa pemisah ribuan, sehingga 1234567,891 tampil `1234567,891`.',
        },
        {
          term: 'section (bagian kode format)',
          meaning:
            'Satu kode format bisa punya sampai empat bagian yang dipisah titik koma, berurutan untuk angka positif, angka negatif, nol, dan teks. Kode `#.##0;[RED]-#.##0;"-"` menampilkan angka positif biasa, angka negatif berwarna merah, dan nol sebagai tanda strip. Ketiga aplikasi memakai aturan empat bagian yang sama.',
        },
        {
          term: 'scientific notation (notasi ilmiah)',
          meaning:
            'Cara menulis angka sebagai angka kecil dikali pangkat sepuluh, ditandai huruf E. Tampilan `1,23E+06` berarti 1,23 dikali 10 pangkat 6, yaitu sekitar 1,23 juta. Spreadsheet memakainya untuk angka yang terlalu panjang bagi kolomnya, atau saat format Scientific dipilih.',
        },
      ),

      h2('1. Satu nilai, banyak tampilan'),
      p(
        'Cara paling jelas memahami format adalah melihat nilai yang sama diberi format berbeda. Tabel berikut berisi empat nilai yang diketik sekali, lalu setiap baris diberi kode format lain. Kolom pertama menunjukkan kode formatnya.',
      ),
      table(
        ['Kode format', '1234567,891', '-2500', '0', '0,125'],
        [
          ['Standard atau General', '1234567,891', '-2500', '0', '0,125'],
          ['`0`', '1234568', '-2500', '0', '0'],
          ['`#.##0`', '1.234.568', '-2.500', '0', '0'],
          ['`#.##0,00`', '1.234.567,89', '-2.500,00', '0,00', '0,13'],
          ['`[$Rp-421]#.##0`', 'Rp1.234.568', '-Rp2.500', 'Rp0', 'Rp0'],
          ['`0%`', '123456789%', '-250000%', '0%', '13%'],
          ['`0,0%`', '123456789,1%', '-250000,0%', '0,0%', '12,5%'],
          ['`0,00E+00`', '`1,23E+06`', '`-2,50E+03`', '`0,00E+00`', '`1,25E-01`'],
          ['`#.##0;[RED]-#.##0;"-"`', '1.234.568', '-2.500', '-', '0'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7 dengan locale id-ID. Kode format ditulis dengan pemisah Indonesia',
      ),
      p(
        'Beberapa hal penting terlihat dari tabel ini. Pertama, format membulatkan tampilan, bukan nilai. Kode `0` menampilkan 0,125 sebagai 0, padahal nilainya tetap 0,125. Kedua, format persen mengalikan nilai dengan 100 saat ditampilkan. Nilai 0,125 tampil `12,5%`. Itulah sebabnya mengetik `10%` menyimpan 0,1, seperti yang kamu lihat di sub-bab 1.2. Ketiga, baris terakhir memakai tiga bagian. Angka negatif berwarna merah di layar, dan nol tampil sebagai tanda strip, yang sering dipakai di laporan keuangan.',
      ),
      callout(
        'info',
        'Kode format mengikuti pengaturan regional',
        'Contoh di dokumentasi Microsoft dan Google memakai pengaturan Amerika, sehingga kodenya ditulis `#,##0.00`. Di LibreOffice berpengaturan Indonesia, kode yang sama ditulis `#.##0,00`. Bantuan LibreOffice menyebut pemisah ribuan di kode format bergantung pada pengaturan bahasa, bahkan huruf kode tanggal pun bisa berbeda, misalnya tahun ditulis `YYYY` di locale Inggris dan `JJJJ` di locale Jerman. Saat menyalin kode format dari tutorial, sesuaikan tandanya seperti saat menyalin rumus.',
      ),

      h2('2. Format bawaan yang paling sering dipakai'),
      p(
        'Kamu tidak harus menulis kode untuk keperluan sehari-hari. Ketiga aplikasi menyediakan format siap pakai, dan kodenya tetap bisa dilihat bila kamu ingin menyesuaikannya.',
      ),
      table(
        ['Keperluan', 'Excel', 'Google Sheets', 'LibreOffice Calc'],
        [
          [
            'Membuka pengaturan format',
            'Dialog Format Cells, atau `Ctrl+1`',
            'Menu **Format**, lalu **Number**',
            'Dialog Format Cells, atau `Ctrl+1`',
          ],
          [
            'Memilih format siap pakai',
            'Kategori seperti Number, Currency, Percentage, Date, dan Text',
            'Pilihan di menu **Format**, lalu **Number**',
            'Daftar Category di tab Numbers',
          ],
          [
            'Rupiah',
            'Kategori Currency',
            'Custom currency, lalu cari Rp',
            'Category Currency, lalu pilih mata uangnya',
          ],
          [
            'Tanggal dengan bentuk sendiri',
            'Kategori Custom',
            'Custom date and time',
            'Kotak Format code',
          ],
          ['Menulis kode sendiri', 'Kategori Custom', 'Custom number format', 'Kotak Format code'],
        ],
      ),
      p(
        'Shortcut `Ctrl+1` untuk membuka Format Cells tercantum di halaman shortcut resmi Excel. Di LibreOffice, `Ctrl+1` juga membuka dialog Format Cells, sesuai tabel shortcut bawaan yang dikirim bersama LibreOffice 24.2 dan 25.8. Google Sheets tidak punya dialog yang sama dan memakai menu Format. Di ketiga aplikasi, memilih format siap pakai lalu melihat kodenya adalah cara tercepat belajar menulis kode sendiri.',
      ),

      h2('3. Membaca dan menulis kode format'),
      p(
        'Kode format terlihat seperti kode rahasia, tetapi hanya ada sedikit simbol yang perlu kamu kenal. Simbol-simbol berikut berlaku di ketiga aplikasi, dengan pemisah ribuan dan desimal mengikuti pengaturanmu.',
      ),
      table(
        ['Simbol', 'Artinya', 'Contoh kode', 'Nilai', 'Tampil'],
        [
          ['`0`', 'Satu digit, ditambah nol bila kosong', '`000000`', '42', '000042'],
          ['`#`', 'Satu digit, tanpa nol tambahan', '`#.##0`', '1234567,891', '1.234.568'],
          ['`,` desimal Indonesia', 'Posisi tanda desimal', '`0,00`', '2,345', '2,35'],
          ['`.` ribuan Indonesia', 'Pemisah ribuan', '`#.##0,00`', '1234567,891', '1.234.567,89'],
          ['`"teks"`', 'Teks yang ditampilkan apa adanya', '`"KP-"000`', '7', 'KP-007'],
          ['`@`', 'Tempat isi sel teks', '`@" (menu)"`', 'Kopi susu', 'Kopi susu (menu)'],
          ['`%`', 'Kalikan 100 lalu tampilkan tanda persen', '`0,0%`', '0,125', '12,5%'],
          [
            '`[RED]`',
            'Warnai bagian ini merah',
            '`#.##0;[RED]-#.##0`',
            '-2500',
            '-2.500 berwarna merah',
          ],
          ['`?/?`', 'Tampilkan sebagai pecahan', '`# ?/?`', '0,5', '1/2'],
        ],
        'Kolom Tampil dihitung di LibreOffice Calc dengan locale id-ID',
      ),
      p(
        'Dua baris di tengah tabel itu sangat berguna untuk Kopi Pagi. Kode `"KP-"000` membuat sel yang berisi angka 7 tampil sebagai KP-007. Nilainya tetap angka 7, sehingga bisa diurutkan dan dihitung, sementara tampilannya sudah seperti kode menu. Kode `"Rp"#.##0` menampilkan 18000 sebagai Rp18.000. Bentuk teks berkutip seperti ini dijelaskan di panduan kode format ketiga aplikasi, sehingga lebih mudah dipindahkan daripada kode mata uang khusus seperti `[$Rp-421]`, yang merupakan bentuk penulisan mata uang LibreOffice.',
      ),
      table(
        ['Kode format', 'Nilai', 'Tampil'],
        [
          ['`"Rp"#.##0`', '18000', 'Rp18.000'],
          ['`"Rp "#.##0;-"Rp "#.##0`', '18000', 'Rp 18.000'],
          ['`"Rp "#.##0;[RED]-"Rp "#.##0`', '-2500', '-Rp 2.500 berwarna merah'],
        ],
        'Dihitung di LibreOffice Calc dengan locale id-ID',
      ),

      h2('4. Format tanggal'),
      p(
        'Karena tanggal adalah angka, format tanggal bekerja dengan cara yang sama. Nilai 46251 bisa ditampilkan dalam banyak bentuk. Dengan locale Indonesia, nama hari dan bulan otomatis tampil dalam bahasa Indonesia.',
      ),
      table(
        ['Kode format LibreOffice', 'Tampil untuk nilai 46251'],
        [
          ['`DD/MM/YYYY`', '17/08/2026'],
          ['`D MMMM YYYY`', '17 Agustus 2026'],
          ['`DDDD, D MMMM YYYY`', 'Senin, 17 Agustus 2026'],
          ['`DDD`', 'Sen'],
          ['`MMM YY`', 'Agu 26'],
          ['`YYYY-MM-DD`', '2026-08-17'],
          ['`DD/MM/YYYY HH:MM` untuk 17/08/2026 14:05', '17/08/2026 14:05'],
        ],
        'Dihitung di LibreOffice Calc dengan locale id-ID',
      ),
      p(
        'Dokumentasi Excel memakai huruf yang sama dalam huruf kecil, misalnya `dddd` untuk nama hari lengkap dan `mmmm` untuk nama bulan lengkap. Google Sheets menyediakan pembuat format tanggal di menu Custom date and time, dan bantuannya menyebut pilihan yang muncul mengikuti locale spreadsheet. Di LibreOffice, tab Numbers punya pilihan Language untuk setiap format, dan bantuannya menyebut pilihan itu menjaga format tanggal, mata uang, serta pemisah angka tetap sama walau file dibuka di komputer berpengaturan lain.',
      ),

      h2('5. Tampilan yang menipu dan cara mencegahnya'),
      p(
        'Sekarang kembali ke masalah laporan Bu Rina. Kolom berat diberi format `0`, yang berarti tanpa angka di belakang koma.',
      ),
      table(
        ['Sel', 'Isi', 'Nilai sebenarnya', 'Tampil dengan format 0'],
        [
          ['A1', '`2,4`', '2,4', '2'],
          ['B1', '`2,4`', '2,4', '2'],
          ['C1', '`=A1+B1`', '4,8', '5'],
          ['D1', '`=ROUND(A1;0)+ROUND(B1;0)`', '4', '4'],
        ],
        'Dihitung di LibreOffice Calc. Keempat sel berformat 0',
      ),
      p(
        'Sel `C1` menghitung dengan nilai sebenarnya, yaitu 2,4 ditambah 2,4, lalu menampilkan hasilnya yang 4,8 sebagai 5. Rumusnya benar, angkanya benar, hanya tampilannya yang menyesatkan. Ada dua cara memperbaikinya, tergantung apa yang kamu mau.',
      ),
      ul(
        '**Kalau yang benar adalah 4,8**, tampilkan cukup angka desimal supaya pembaca melihat nilai sebenarnya, misalnya format `0,0`. Ini pilihan yang hampir selalu tepat untuk laporan.',
        '**Kalau aturannya memang harus dibulatkan dulu**, misalnya harga yang harus bulat ke rupiah, bulatkan nilainya dengan fungsi `ROUND` sebelum dijumlahkan, seperti di sel `D1`. Fungsi `ROUND` dibahas lengkap di Bab 2.',
      ),
      p(
        'Format bisa diibaratkan kacamata. Kacamata berlensa buram membuat tulisan terlihat kabur, tetapi tulisannya sendiri tidak berubah. Melepas kacamata, atau mengganti format, langsung memperlihatkan aslinya. Analogi ini tidak berlaku untuk satu hal. Mengganti kacamata tidak pernah mengubah tulisan, sedangkan mengganti format sel menjadi Text lalu mengetik ulang isinya, seperti di sub-bab 1.2, benar-benar mengubah jenis data yang tersimpan.',
      ),

      h2('Rangkuman'),
      ul(
        'Format angka mengubah tampilan, bukan nilai yang disimpan dan dihitung.',
        'Kode format terdiri dari penampung digit seperti `0` dan `#`, tanda ribuan dan desimal, teks berkutip, dan sampai empat bagian dipisah titik koma.',
        'Format persen menampilkan nilai dikali 100. Mengetik `10%` menyimpan 0,1.',
        'Kode format di LibreOffice mengikuti locale, sehingga di pengaturan Indonesia ditulis `#.##0,00`, sedangkan dokumentasi Excel dan Google memakai bentuk Amerika `#,##0.00`.',
        'Kode seperti `"KP-"000` dan `"Rp"#.##0` membuat angka tampil seperti kode atau rupiah tanpa berhenti menjadi angka.',
        'Format yang membuang desimal bisa membuat 2 tambah 2 tampil 5. Tampilkan desimalnya, atau bulatkan nilainya dengan `ROUND` bila aturannya memang membulatkan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin daftar menu Kopi Pagi punya kode yang rapi, seperti KP-001, KP-002, dan seterusnya. Dimas mengusulkan mengetik kodenya sebagai teks. Bu Rina mengusulkan cara lain, yaitu mengetik angka 1, 2, 3 di kolom Kode, lalu memberi format `"KP-"000`.',
      ),
      table(
        ['Cara', 'Yang diketik', 'Tampil', 'Tersimpan', 'Bisa diurutkan sebagai angka?'],
        [
          ['Teks', '`KP-007`', 'KP-007', 'Teks KP-007', 'Diurutkan sebagai tulisan'],
          ['Angka berformat', '`7` dengan format `"KP-"000`', 'KP-007', 'Angka 7', 'Ya'],
        ],
      ),
      p(
        'Keduanya tampil sama. Bedanya terasa saat kode diketik tanpa nol tambahan, yang hampir pasti terjadi begitu ada lebih dari satu orang yang mengisi daftar. Untuk membuktikannya, empat kode diurutkan dengan fungsi `SORT`, yang akan kamu pelajari di Spreadsheet Mahir.',
      ),
      table(
        [
          'Kode teks',
          'Kode teks setelah diurutkan',
          'Kode angka berformat',
          'Kode angka setelah diurutkan',
        ],
        [
          ['KP-1', 'KP-1', 'KP-001', 'KP-001'],
          ['KP-2', 'KP-10', 'KP-002', 'KP-002'],
          ['KP-10', 'KP-2', 'KP-010', 'KP-009'],
          ['KP-9', 'KP-9', 'KP-009', 'KP-010'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. Kode angka diketik 1, 2, 10, 9 dengan format `"KP-"000`',
      ),
      p(
        'Teks diurutkan karakter demi karakter dari kiri. KP-10 dan KP-2 sama sampai tanda strip, lalu karakter berikutnya adalah 1 dan 2, sehingga KP-10 diletakkan sebelum KP-2. Angka berformat diurutkan menurut nilainya, yaitu 1, 2, 9, 10, dan tetap tampil rapi dengan tiga digit.',
      ),
      p(
        'Ada satu catatan yang membuat Bu Rina akhirnya memilih cara teks untuk kode pemasok. Kode pemasok berasal dari pemasoknya sendiri, ada yang KP-007 dan ada yang KP-7A. Format hanya bisa menghias angka, tidak bisa menampung huruf A. Pelajarannya, angka berformat cocok untuk kode yang kamu buat sendiri dan selalu berpola, sedangkan teks cocok untuk kode yang datang dari luar dan tidak bisa kamu atur polanya.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        ###
        `,
        { caption: 'Tampilan sel berisi angka yang tidak muat setelah diberi format panjang' },
      ),
      p(
        'Format yang menambah karakter, seperti `#.##0,00` atau `"Rp "#.##0`, membuat tampilan angka lebih panjang. Kolom yang tadinya cukup lebar bisa tiba-tiba menampilkan `###`. Ini tanda yang sama dengan di sub-bab 1.1, yaitu kolom kurang lebar, dan tidak ada data yang rusak.',
      ),
      code(
        'text',
        `
        123456789%
        `,
        { caption: 'Nilai 1234567,891 yang diberi format 0%' },
      ),
      p(
        'Ini bukan pesan error, tetapi hampir selalu kesalahan. Angka biasa yang diberi format persen dikali 100 saat ditampilkan. Kalau kolom itu berisi angka yang memang persen, misalnya 12,5 untuk dua belas setengah persen, isinya seharusnya `0,125` atau diketik `12,5%`. Periksa apakah yang salah format atau isinya.',
      ),
      code(
        'text',
        `
        1,23E+06
        `,
        { caption: 'Nilai 1234567,891 dengan format scientific `0,00E+00`' },
      ),
      p(
        'Tampilan notasi ilmiah muncul karena format Scientific dipilih, atau karena angka terlalu panjang untuk format General di kolom yang sempit. Ganti formatnya ke Number dengan pemisah ribuan bila yang kamu inginkan angka biasa. Untuk nomor identitas, ingat aturan sub-bab 1.2, yaitu simpan sebagai teks.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`###` setelah format diganti',
            'Tampilan baru lebih panjang dari lebar kolom',
            'Lebarkan kolom',
          ],
          [
            'Persen yang terlalu besar, seperti 123456789%',
            'Angka biasa diberi format persen',
            'Isi sel dengan nilai persen yang benar, atau ganti formatnya',
          ],
          [
            'Notasi E seperti `1,23E+06`',
            'Format Scientific, atau angka terlalu panjang untuk General',
            'Ganti format ke Number',
          ],
          [
            'Total tidak cocok dengan jumlah angka yang terlihat',
            'Format menyembunyikan desimal',
            'Tampilkan desimal, atau bulatkan nilai dengan `ROUND`',
          ],
          [
            'Kode format dari tutorial tampil aneh',
            'Tutorial memakai pemisah Amerika',
            'Tukar titik dan koma sesuai pengaturanmu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengetik Rp dan titik ribuan sebagai bagian dari isi sel, misalnya `Rp 18.000,-`',
            'Tampilannya langsung seperti di nota',
            'Sub-bab 1.7 memperlihatkan isi seperti itu bisa terbaca sebagai angka negatif. Ketik 18000 lalu beri format rupiah',
          ],
          [
            'Memakai format tanpa desimal untuk menyembunyikan angka yang "terlalu detail"',
            'Laporan terlihat lebih bersih',
            'Total yang tampil bisa tidak cocok dengan jumlah angka di atasnya',
          ],
          [
            'Memberi format persen pada angka 12,5',
            'Maksudnya dua belas setengah persen',
            'Yang tampil 1250%. Nilai dua belas setengah persen adalah 0,125',
          ],
          [
            'Mengira mengganti format menjadi Text mengubah angka yang sudah ada',
            'Formatnya sudah Text',
            'Angka yang sudah diketik tetap angka sampai diketik ulang',
          ],
          [
            'Menyalin kode format dari tutorial apa adanya',
            'Kodenya dari dokumentasi resmi',
            'Pemisah ribuan dan desimal di kode format mengikuti locale',
          ],
        ],
      ),
      p(
        'Baris kedua paling sering lolos ke laporan sungguhan. Menyembunyikan desimal terasa seperti merapikan, padahal yang terjadi adalah menampilkan angka yang berbeda dari yang dihitung. Bila laporan memang harus bulat, bulatkan nilainya, jangan hanya tampilannya, supaya angka yang dibaca dan angka yang dijumlahkan selalu sama.',
      ),
      callout(
        'tip',
        'Periksa nilai asli lewat formula bar',
        'Saat ragu apakah sebuah angka sudah dibulatkan atau hanya tampil bulat, klik selnya dan baca formula bar. Formula bar selalu menampilkan nilai yang tersimpan, tanpa format apa pun.',
      ),

      references(
        {
          label: 'Available number formats in Excel',
          href: 'https://support.microsoft.com/en-us/excel/get-started/available-number-formats-in-excel',
          source: 'Microsoft Support',
        },
        {
          label: 'Review guidelines for customizing a number format',
          href: 'https://support.microsoft.com/en-us/excel/review-guidelines-for-customizing-a-number-format',
          source: 'Microsoft Support',
          note: 'Empat bagian kode format dan arti penampung digit 0 dan #',
        },
        {
          label: 'Format numbers in a spreadsheet',
          href: 'https://support.google.com/docs/answer/56470',
          source: 'Google Docs Editors Help',
          note: 'Custom number format dan aturan empat bagian di Google Sheets',
        },
        {
          label: 'Number Format Codes',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/01/05020301.html',
          source: 'LibreOffice Help',
          note: 'Kode format yang mengikuti locale, teks berkutip, warna, dan kode mata uang',
        },
        {
          label: 'Numbers / Format',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/01/05020300.html',
          source: 'LibreOffice Help',
          note: 'Tab Numbers di Format Cells, termasuk pilihan Language',
        },
        {
          label: 'Keyboard shortcuts in Excel',
          href: 'https://support.microsoft.com/en-us/accessibility/excel/keyboard-shortcuts-in-excel',
          source: 'Microsoft Support',
          note: 'Shortcut `Ctrl+1` membuka Format Cells',
        },
      ),
    ],
  ),
  written(
    'navigasi-dan-isi-cepat',
    'Navigasi, Seleksi, dan Mengisi Data dengan Cepat',
    14,
    'Shortcut untuk berpindah dan memilih sel di data yang panjang, cara fill handle meneruskan pola, dan shortcut yang artinya berbeda di Excel, Google Sheets, dan LibreOffice Calc.',
    [
      p(
        'Dimas perlu memeriksa transaksi terakhir di sheet Penjualan yang sudah berisi tiga ribu baris. Ia menggulir dengan roda mouse selama hampir satu menit. Lalu ia perlu memilih seluruh kolom Total untuk melihat jumlahnya, dan ia menyeret mouse dari atas ke bawah sambil menunggu layar bergulir. Bu Rina menunjukkan caranya, `Ctrl+Panah Bawah` untuk melompat ke baris terakhir dan `Ctrl+Shift+Panah Bawah` untuk memilih sampai baris terakhir. Dua tekanan tombol menggantikan dua menit.',
      ),
      p(
        'Sub-bab ini mengajarkan dua kelompok keterampilan yang membuat pekerjaan spreadsheet jauh lebih cepat. Kelompok pertama adalah berpindah dan memilih sel dengan keyboard. Kelompok kedua adalah mengisi banyak sel sekaligus, terutama dengan fill handle yang bisa meneruskan pola. Karena shortcut adalah bagian yang paling berbeda antar aplikasi, setiap shortcut di sini diambil dari halaman shortcut resmi masing-masing aplikasi, dan untuk LibreOffice juga dari tabel shortcut bawaan yang terpasang bersama aplikasinya.',
      ),

      terms(
        {
          term: 'shortcut (pintasan keyboard)',
          meaning:
            'Kombinasi tombol yang menjalankan perintah tanpa membuka menu. Ditulis dengan tanda tambah di antara tombol, misalnya `Ctrl+D`, yang artinya tahan `Ctrl` lalu tekan `D`. Shortcut di materi ini untuk Windows. Di Mac, `Ctrl` umumnya diganti tombol Command.',
        },
        {
          term: 'data region (blok data)',
          meaning:
            'Sekumpulan sel berisi yang bersambung tanpa baris atau kolom kosong di tengahnya. Glosarium Excel menyebutnya range yang dibatasi sel kosong atau tepi sheet. Shortcut `Ctrl+Panah` melompat ke tepi blok ini, sehingga satu baris kosong di tengah data akan menghentikan lompatannya.',
        },
        {
          term: 'fill handle',
          meaning:
            'Kotak kecil di pojok kanan bawah sel atau range yang dipilih. Menyeretnya ke bawah atau ke samping menyalin isi sel atau meneruskan polanya, misalnya 1 dan 2 menjadi 3, 4, 5. Google menyebutnya kotak biru kecil di pojok kanan bawah.',
        },
        {
          term: 'AutoFill',
          meaning:
            'Nama fitur yang bekerja lewat fill handle. Ia mengenali pola angka, tanggal, nama hari, nama bulan, dan teks yang diakhiri angka seperti `Pesanan 1`. Di LibreOffice, nama hari dan bulan yang dikenali mengikuti locale dan daftar di Sort Lists, sehingga dengan pengaturan Indonesia `Senin` diteruskan menjadi `Selasa`.',
        },
        {
          term: 'Flash Fill dan Smart Fill',
          meaning:
            'Fitur yang mengisi kolom dengan meniru contoh yang kamu ketik, misalnya mengambil nama depan dari nama lengkap. Excel menyebutnya Flash Fill dengan shortcut `Ctrl+E`, Google Sheets menyebutnya Smart Fill dengan shortcut `Ctrl+Shift+Y`. LibreOffice tidak punya fitur ini, dan pekerjaan yang sama dilakukan dengan rumus teks di Bab 4.',
        },
        {
          term: 'selection (seleksi)',
          meaning:
            'Sel atau range yang sedang dipilih, ditandai warna latar. Perintah seperti format, fill, dan hapus berlaku untuk seluruh seleksi. Name Box menampilkan alamat seleksi, misalnya `D2:D3001` setelah kamu memilih kolom Total.',
        },
      ),

      h2('1. Berpindah dan memilih tanpa mouse'),
      p(
        'Shortcut berikut paling sering dipakai saat bekerja dengan data panjang. Banyak di antaranya sama di ketiga aplikasi, tetapi ada beberapa yang berbeda, dan sel bertulisan "tidak tercantum" berarti halaman shortcut resmi aplikasi itu tidak mencantumkannya untuk Windows.',
      ),
      table(
        ['Tujuan', 'Excel', 'Google Sheets', 'LibreOffice Calc'],
        [
          ['Lompat ke tepi blok data', '`Ctrl+Panah`', 'Tidak tercantum', '`Ctrl+Panah`'],
          [
            'Pilih sampai tepi blok data',
            '`Ctrl+Shift+Panah`',
            'Tidak tercantum',
            '`Ctrl+Shift+Panah`',
          ],
          ['Ke sel A1', '`Ctrl+Home`', '`Ctrl+Home`', '`Ctrl+Home`'],
          ['Ke sel terakhir yang berisi data', '`Ctrl+End`', '`Ctrl+End`', '`Ctrl+End`'],
          ['Pilih satu kolom penuh', '`Ctrl+Space`', '`Ctrl+Space`', '`Ctrl+Space`'],
          ['Pilih satu baris penuh', '`Shift+Space`', '`Shift+Space`', '`Shift+Space`'],
          ['Pilih seluruh sheet', '`Ctrl+A`', '`Ctrl+A`', '`Ctrl+Shift+Space`'],
          ['Ke sheet berikutnya', '`Ctrl+PageDown`', '`Alt+Panah Bawah`', '`Ctrl+PageDown`'],
          ['Ke sheet sebelumnya', '`Ctrl+PageUp`', '`Alt+Panah Atas`', '`Ctrl+PageUp`'],
          ['Edit isi sel aktif', '`F2`', 'Tidak tercantum', '`F2`'],
        ],
        'Sumbernya halaman shortcut resmi Excel, Google Sheets, dan LibreOffice Calc, ditambah tabel shortcut bawaan LibreOffice 24.2 dan 25.8',
      ),
      p(
        'Shortcut `Ctrl+Panah` adalah yang paling mengubah cara kerja. Bantuan LibreOffice menjelaskan aturannya dengan tepat. Kalau sel di sebelah kursor berisi, kursor melompat ke ujung blok data. Kalau sel di sebelahnya kosong, kursor melompat ke sel berisi berikutnya. Akibatnya, satu baris kosong di tengah tabel membuat lompatan berhenti di sana. Itulah salah satu alasan sub-bab 1.7 meminta tabel tanpa baris kosong.',
      ),
      p(
        'Menambahkan `Shift` pada shortcut lompat mengubahnya menjadi shortcut memilih. `Ctrl+Panah Bawah` melompat ke baris terakhir, sedangkan `Ctrl+Shift+Panah Bawah` memilih semua sel dari posisi sekarang sampai baris terakhir. Pola ini berlaku juga untuk `Home` dan `End`.',
      ),

      h2('2. Shortcut yang artinya berbeda'),
      p(
        'Bagian ini yang paling sering membuat bingung orang yang berpindah aplikasi. Tombol yang sama bisa menjalankan perintah yang berbeda. Untuk LibreOffice, arti setiap tombol di tabel ini diperiksa langsung di tabel shortcut bawaan versi 24.2 dan 25.8, dan hasilnya sama di keduanya.',
      ),
      table(
        ['Tombol', 'Excel', 'Google Sheets', 'LibreOffice Calc'],
        [
          [
            '`Ctrl+Enter`',
            'Isi semua sel terpilih dengan isi yang sama',
            'Isi semua sel terpilih',
            'Baris baru di dalam sel',
          ],
          [
            '`Alt+Enter`',
            'Baris baru di dalam sel',
            'Buka hyperlink',
            'Isi semua sel terpilih dengan isi yang sama',
          ],
          ['`Ctrl+D`', 'Fill down', 'Fill down', 'Fill down'],
          ['`Ctrl+R`', 'Tidak dibahas di materi ini', 'Fill right', 'Rata kanan'],
          ['`Ctrl+E`', 'Flash Fill', 'Lihat catatan di bawah', 'Rata tengah'],
          [
            '`Ctrl+Shift+Y`',
            'Tidak dibahas di materi ini',
            'Smart Fill',
            'Tidak dibahas di materi ini',
          ],
          ['`Ctrl+;`', 'Isi tanggal hari ini', 'Isi tanggal hari ini', 'Isi tanggal hari ini'],
          [
            '`Ctrl+Shift+;`',
            'Isi jam sekarang, ditulis `Ctrl+Shift+Colon` di halaman Excel',
            'Isi jam sekarang',
            'Isi jam sekarang',
          ],
          ['`Ctrl+1`', 'Buka Format Cells', 'Tidak tercantum', 'Buka Format Cells'],
          ['`Ctrl+Z` dan `Ctrl+Y`', 'Undo dan redo', 'Undo dan redo', 'Undo dan redo'],
          [
            '`F4` saat menulis rumus',
            'Ganti jenis referensi',
            'Ganti jenis referensi',
            'Ganti jenis referensi',
          ],
        ],
        'Arti `Ctrl+E` di Google Sheets menurut halaman shortcut-nya bergantung konteks, misalnya menciutkan array formula, sehingga tidak dipakai di materi ini',
      ),
      p(
        'Dua baris pertama perlu diingat baik-baik karena saling bertukar. Di Excel, `Alt+Enter` membuat baris baru di dalam sel dan `Ctrl+Enter` mengisi semua sel terpilih. Di LibreOffice kebalikannya, `Ctrl+Enter` membuat baris baru dan `Alt+Enter` mengisi semua sel terpilih. Bantuan LibreOffice menuliskan keduanya di bagian atas halaman shortcut spreadsheet-nya.',
      ),
      p(
        'Mengisi banyak sel sekaligus sangat berguna. Misalnya kamu ingin menulis Bandung di sel `D2` sampai `D50`. Pilih range `D2:D50`, ketik `Bandung`, lalu tekan `Ctrl+Enter` di Excel atau Google Sheets, atau `Alt+Enter` di LibreOffice. Ke-49 sel terisi sekaligus.',
      ),
      callout(
        'warning',
        'Dua shortcut LibreOffice yang bukan pengisian',
        'Kalau kamu terbiasa memakai Excel, `Ctrl+E` di LibreOffice tidak menjalankan Flash Fill, melainkan meratakan isi sel ke tengah. `Ctrl+R` meratakan ke kanan. Tidak ada yang rusak, dan `Ctrl+Z` mengembalikannya.',
      ),

      h2('3. Fill handle meneruskan pola'),
      p(
        'Fill handle adalah kotak kecil di pojok kanan bawah sel yang dipilih. Pilih sel yang berisi contoh pola, lalu seret kotak itu ke bawah atau ke samping. Aplikasi akan menebak lanjutannya. Tabel berikut adalah hasil fill handle sungguhan di LibreOffice Calc berpengaturan Indonesia. Baris 1 berisi contoh yang diketik, baris 2 sampai 5 adalah hasil seret.',
      ),
      table(
        [
          'Baris',
          'Satu angka',
          'Dua angka',
          'Bulan',
          'Hari Inggris',
          'Hari Indonesia',
          'Tanggal',
          'Teks berangka',
          'Kode',
          'Teks biasa',
        ],
        [
          [
            '1',
            '1',
            '2 lalu 4',
            'Jan',
            'Monday',
            'Senin',
            '17/08/26',
            'Pesanan 1',
            'KP-001',
            'Kopi',
          ],
          ['2', '2', '4', 'Feb', 'Monday', 'Selasa', '18/08/26', 'Pesanan 2', 'KP-002', 'Kopi'],
          ['3', '3', '6', 'Mar', 'Monday', 'Rabu', '19/08/26', 'Pesanan 3', 'KP-003', 'Kopi'],
          ['4', '4', '8', 'Apr', 'Monday', 'Kamis', '20/08/26', 'Pesanan 4', 'KP-004', 'Kopi'],
          ['5', '5', '10', 'Mei', 'Monday', 'Jumat', '21/08/26', 'Pesanan 5', 'KP-005', 'Kopi'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7 dengan locale id-ID. Kolom Dua angka diseret dari dua sel berisi 2 dan 4',
      ),
      p(
        'Perhatikan kolom Bulan dan Hari. Dengan pengaturan Indonesia, LibreOffice meneruskan Jan menjadi Feb, Mar, Apr, lalu Mei, dan Senin menjadi Selasa sampai Jumat. Tetapi Monday hanya disalin, karena nama hari bahasa Inggris tidak ada di daftar yang dikenali untuk pengaturan Indonesia. Bantuan LibreOffice menyebut AutoFill mengenali daftar yang didefinisikan di **Tools**, lalu **Options**, lalu **LibreOffice Calc**, lalu **Sort Lists**, sehingga daftar seperti nama cabang Kopi Pagi bisa ditambahkan sendiri.',
      ),
      p(
        'Kolom pertama memperlihatkan perbedaan yang penting antar aplikasi. Di LibreOffice, satu angka yang diseret menjadi angka naik, dan bantuannya menyebut tahan `Ctrl` saat menyeret bila kamu ingin menyalin angkanya saja. Halaman Microsoft untuk Excel menyebut kebalikannya. Untuk deret 1, 2, 3, ketik 1 dan 2 di dua sel pertama, sedangkan untuk deret 2, 2, 2, cukup ketik 2 di sel pertama. Bantuan Google Sheets meminta isi minimal dua sel bersebelahan untuk membentuk deret. Kebiasaan yang aman di ketiga aplikasi adalah selalu memberi dua contoh, seperti kolom Dua angka.',
      ),
      table(
        [
          'Yang dipilih lalu diseret',
          'Excel menurut dokumentasinya',
          'Google Sheets menurut dokumentasinya',
          'LibreOffice Calc',
        ],
        [
          [
            'Satu sel berisi angka',
            'Angkanya disalin',
            'Tidak dijelaskan untuk satu sel',
            'Angka naik satu per satu. Tahan `Ctrl` untuk menyalin',
          ],
          ['Dua sel berisi 1 dan 2', 'Deret 3, 4, 5', 'Deret berlanjut', 'Deret 3, 4, 5'],
          [
            'Dua sel yang tidak membentuk deret',
            'Tidak dibahas di materi ini',
            'Isinya diulang',
            'Tidak dibahas di materi ini',
          ],
        ],
      ),
      p(
        'Fill handle juga bisa diklik dua kali. Bantuan LibreOffice menjelaskan bahwa klik dua kali pada fill handle mengisi ke bawah sepanjang blok data di sebelahnya. Ini cara cepat mengisi rumus untuk tiga ribu baris tanpa menyeret sama sekali.',
      ),

      h2('4. Flash Fill dan Smart Fill'),
      p(
        'Excel dan Google Sheets punya fitur yang lebih pintar daripada meneruskan deret, yaitu meniru contoh. Bayangkan kolom A berisi nama lengkap pelanggan seperti Ayu Lestari, dan kamu ingin kolom B berisi nama depannya saja. Kamu cukup mengetik Ayu di sel B2, lalu menjalankan fiturnya.',
      ),
      table(
        ['', 'Excel', 'Google Sheets', 'LibreOffice Calc'],
        [
          ['Nama fitur', 'Flash Fill', 'Smart Fill', 'Tidak tersedia'],
          [
            'Cara menjalankan',
            'Menu **Data**, lalu **Flash Fill**, atau `Ctrl+E`',
            '`Ctrl+Shift+Y`',
            'Pakai rumus teks, dibahas di Bab 4',
          ],
          [
            'Hasil di sel',
            'Diisi mengikuti pola contoh',
            'Bantuan Google menyebut kamu bisa mengklik selnya untuk melihat rumus yang dipakai',
            'Hasil rumus',
          ],
        ],
        'Sumbernya halaman Using Flash Fill in Excel dan Use Smart Fill in Sheets to automate data entry',
      ),
      p(
        'Fitur ini sangat menghemat waktu, tetapi tebakannya tetap tebakan. Periksa beberapa baris hasilnya, terutama baris yang polanya berbeda, misalnya nama dengan gelar seperti Budi Santoso, S.T. Kalau ada yang salah, perbaiki contohnya atau pakai rumus yang aturannya bisa kamu baca sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        '`Ctrl+Panah` melompat ke tepi blok data, dan menambahkan `Shift` mengubahnya menjadi memilih.',
        'Satu baris kosong di tengah data menghentikan lompatan `Ctrl+Panah`.',
        '`Ctrl+Enter` dan `Alt+Enter` bertukar arti antara Excel dan LibreOffice. `Ctrl+E` dan `Ctrl+R` di LibreOffice adalah perataan, bukan pengisian.',
        'Fill handle meneruskan pola angka, tanggal, nama hari, nama bulan, dan teks berakhiran angka. Di LibreOffice, nama hari dan bulan mengikuti locale.',
        'Satu angka yang diseret naik di LibreOffice tetapi disalin di Excel. Memberi dua contoh berlaku sama di semua aplikasi.',
        'Flash Fill di Excel dan Smart Fill di Google Sheets meniru contoh. LibreOffice memakai rumus teks.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina membuat jadwal piket bulan Agustus 2026 untuk cabang Bandung. Ia hanya mengetik satu baris contoh, yaitu nomor 1, tanggal 01/08/2026, hari Sabtu, dan cabang Bandung, lalu memilih keempat sel itu dan menyeret fill handle ke bawah.',
      ),
      table(
        ['Baris', 'No', 'Tanggal', 'Hari', 'Cabang'],
        [
          ['2', '1', '01/08/2026', 'Sabtu', 'Bandung'],
          ['3', '2', '02/08/2026', 'Minggu', 'Bandung'],
          ['4', '3', '03/08/2026', 'Senin', 'Bandung'],
          ['5', '4', '04/08/2026', 'Selasa', 'Bandung'],
          ['6', '5', '05/08/2026', 'Rabu', 'Bandung'],
          ['7', '6', '06/08/2026', 'Kamis', 'Bandung'],
          ['8', '7', '07/08/2026', 'Jumat', 'Bandung'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7. Fungsi `WEEKDAY` memastikan 01/08/2026 memang hari Sabtu',
      ),
      p(
        'Sekali seret, empat kolom terisi dengan empat perilaku berbeda. Nomor naik, tanggal maju sehari, nama hari mengikuti urutan minggu, dan Bandung disalin. Sebelum membagikannya, Bu Rina memeriksa satu hal yang sering terlupa, yaitu apakah nama hari benar-benar cocok dengan tanggalnya. Kolom Hari hanya meneruskan daftar nama, ia tidak membaca tanggal di sebelahnya. Kalau contoh hari di baris pertama salah ketik, seluruh kolom akan salah dengan rapi.',
      ),
      p(
        'Karena itu Bu Rina akhirnya mengganti kolom Hari dengan rumus `=B2` yang diberi format `DDDD`, sehingga nama hari selalu dihitung dari tanggalnya. Dimas yang membuka file itu di Excel juga tidak perlu khawatir soal nomor. Ia tahu di Excel satu angka yang diseret akan disalin, jadi ia memberi dua contoh, 1 dan 2, sebelum menyeret.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Masalah di sub-bab ini bukan pesan error, melainkan hasil yang berbeda dari harapan. Berikut yang paling sering terjadi, beserta yang sebenarnya dikerjakan aplikasi.',
      ),
      code(
        'text',
        `
        Monday
        Monday
        Monday
        `,
        { caption: 'Hasil menyeret sel berisi Monday di LibreOffice Calc dengan locale id-ID' },
      ),
      p(
        'Nama hari bahasa Inggris tidak dikenali sebagai daftar oleh LibreOffice berpengaturan Indonesia, sehingga isinya disalin. Ketik nama hari dalam bahasa yang sesuai dengan locale, tambahkan daftarnya di Sort Lists, atau lebih aman, hitung nama hari dari tanggal dengan format `DDDD`.',
      ),
      code(
        'text',
        `
        Kopi susu
        gula aren
        `,
        { caption: 'Satu sel berisi dua baris setelah menekan `Ctrl+Enter` di LibreOffice' },
      ),
      p(
        'Kamu bermaksud mengisi banyak sel dengan kebiasaan dari Excel, tetapi di LibreOffice `Ctrl+Enter` menyisipkan baris baru di dalam sel. Tekan `Ctrl+Z`, lalu ulangi dengan `Alt+Enter`.',
      ),
      table(
        ['Yang terjadi', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Nama hari atau bulan disalin, bukan diteruskan',
            'Nama itu tidak ada di daftar yang dikenali locale',
            'Pakai nama sesuai locale, tambahkan di Sort Lists, atau hitung dari tanggal',
          ],
          [
            'Satu angka disalin di Excel',
            'Excel menyalin satu angka, sesuai dokumentasinya',
            'Beri dua contoh, misalnya 1 dan 2',
          ],
          [
            'Satu angka malah naik di LibreOffice',
            'LibreOffice meneruskan satu angka sebagai deret',
            'Tahan `Ctrl` saat menyeret untuk menyalin',
          ],
          [
            'Sel berisi dua baris setelah `Ctrl+Enter`',
            'Di LibreOffice tombol itu menyisipkan baris baru',
            'Undo, lalu pakai `Alt+Enter`',
          ],
          [
            'Teks tiba-tiba rata tengah setelah `Ctrl+E`',
            'Di LibreOffice tombol itu meratakan ke tengah',
            'Undo. Pakai rumus teks sebagai ganti Flash Fill',
          ],
          [
            '`Ctrl+Panah Bawah` berhenti di tengah data',
            'Ada baris kosong di dalam tabel',
            'Hapus baris kosong, sesuai aturan sub-bab 1.7',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menggulir dan menyeret mouse untuk data ribuan baris',
            'Itu cara yang pertama kali dipelajari',
            '`Ctrl+Panah` dan `Ctrl+Shift+Panah` melakukannya dalam satu tekanan',
          ],
          [
            'Memberi satu contoh angka sebelum menyeret',
            'Di aplikasi yang biasa dipakai, hasilnya sudah benar',
            'Excel menyalin, LibreOffice menaikkan. Dua contoh berlaku sama di mana pun',
          ],
          [
            'Membawa kebiasaan shortcut Excel ke LibreOffice atau sebaliknya',
            'Tombolnya sama dan tampilannya mirip',
            '`Ctrl+Enter`, `Alt+Enter`, `Ctrl+E`, dan `Ctrl+R` punya arti berbeda',
          ],
          [
            'Mengetik nama hari dengan fill lalu menganggapnya pasti cocok dengan tanggal',
            'Urutannya terlihat benar',
            'Kolom hari hanya meneruskan daftar dan tidak membaca tanggal',
          ],
          [
            'Menerima hasil Flash Fill atau Smart Fill tanpa diperiksa',
            'Beberapa baris pertama sudah benar',
            'Baris dengan pola berbeda, seperti nama bergelar, bisa ditebak keliru',
          ],
        ],
      ),
      p(
        'Baris keempat paling licin karena hasilnya tampak rapi. Data yang diturunkan dari data lain sebaiknya dihitung dengan rumus, bukan diisi dengan pola. Pola tidak tahu hubungan antar kolom, sedangkan rumus dibangun dari hubungan itu.',
      ),
      callout(
        'tip',
        'Hafalkan lima dulu',
        'Kamu tidak perlu menghafal seluruh tabel. Mulailah dengan lima shortcut yang sama di Excel dan LibreOffice, yaitu `Ctrl+Panah`, `Ctrl+Shift+Panah`, `Ctrl+Home`, `Ctrl+D`, dan `Ctrl+;`. Lima ini sudah menghemat sebagian besar waktu menggulir dan menyeret.',
      ),

      references(
        {
          label: 'Keyboard shortcuts in Excel',
          href: 'https://support.microsoft.com/en-us/accessibility/excel/keyboard-shortcuts-in-excel',
          source: 'Microsoft Support',
        },
        {
          label: 'Keyboard shortcuts for Google Sheets',
          href: 'https://support.google.com/docs/answer/181110',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Shortcut Keys for Spreadsheets',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/04/01020000.html',
          source: 'LibreOffice Help',
          note: 'Termasuk `Alt+Enter` untuk mengisi range dan `Ctrl+Enter` untuk baris baru',
        },
        {
          label: 'Fill data automatically in worksheet cells',
          href: 'https://support.microsoft.com/en-us/excel/get-started/fill-data-automatically-in-worksheet-cells',
          source: 'Microsoft Support',
        },
        {
          label: 'Automatically create a series or list',
          href: 'https://support.google.com/docs/answer/75509',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Automatically Calculating Series',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/calc_series.html',
          source: 'LibreOffice Help',
          note: 'Satu angka diteruskan naik, Ctrl untuk menyalin, dan klik dua kali fill handle',
        },
        {
          label: 'Using Flash Fill in Excel',
          href: 'https://support.microsoft.com/en-us/excel/using-flash-fill-in-excel',
          source: 'Microsoft Support',
        },
        {
          label: 'Use Smart Fill in Sheets to automate data entry',
          href: 'https://support.google.com/docs/answer/9914525',
          source: 'Google Docs Editors Help',
        },
      ),
    ],
  ),
  written(
    'file-dan-format',
    'File XLSX, ODS, CSV, dan Kompatibilitas',
    14,
    'Format file yang dipakai ketiga aplikasi, apa saja yang hilang saat disimpan sebagai CSV, cara membuka CSV tanpa merusak data, dan kenapa file berisi fungsi baru bisa tampak benar di aplikasi lama.',
    [
      p(
        'Pemasok biji kopi meminta data pembelian bulan ini dalam bentuk CSV untuk sistem mereka. Dimas membuka file Kopi Pagi, memilih Save As, memilih CSV, dan mengirimnya. Keesokan harinya ia membuka file CSV itu untuk melanjutkan pekerjaan. Sheet Produk hilang. Kolom Total tidak lagi berisi rumus, hanya angka. Nomor telepon kehilangan nol di depan. Ia sudah bekerja setengah hari di file itu sebelum menyadarinya.',
      ),
      p(
        'Tidak ada yang rusak secara misterius. CSV memang tidak bisa menyimpan semua itu. Setiap format file punya kemampuan berbeda, dan memilih format berarti memilih apa yang ikut tersimpan. Sub-bab ini membahas format yang dipakai ketiga aplikasi, membuktikan apa yang hilang saat menyimpan ke CSV dengan percobaan sungguhan, dan menunjukkan masalah kompatibilitas yang lebih licin, yaitu file yang tampak benar padahal rumusnya tidak dikenali.',
      ),

      terms(
        {
          term: 'file format (format file)',
          meaning:
            'Cara isi sebuah file disusun supaya aplikasi tahu cara membacanya. Format biasanya terlihat dari ekstensi, yaitu bagian nama file sesudah titik terakhir, misalnya `.xlsx` pada `Penjualan.xlsx`. Mengganti ekstensi saja tidak mengubah format isinya.',
        },
        {
          term: 'XLSX',
          meaning:
            'Format bawaan Excel sejak Excel 2007, berbasis XML menurut dokumentasi Microsoft. Bisa menyimpan banyak sheet, rumus, format, dan grafik, tetapi tidak bisa menyimpan makro VBA. LibreOffice dan Google Sheets bisa membuka dan menyimpannya.',
        },
        {
          term: 'XLSM dan XLS',
          meaning:
            '`.xlsm` adalah XLSX yang boleh berisi makro. `.xls` adalah format lama Excel 97 sampai 2003. Dokumentasi Microsoft menyebut file `.xls` dibuka dalam Compatibility Mode, yang mempertahankan format lama dan membatasi fitur baru.',
        },
        {
          term: 'ODS (OpenDocument Spreadsheet)',
          meaning:
            'Format spreadsheet terbuka yang menjadi bawaan LibreOffice Calc. Dibaca "o-de-es". Microsoft menyebut Excel bisa membuka dan menyimpan ODS, dengan catatan sebagian format bisa hilang. Google Sheets bisa mengimpornya.',
        },
        {
          term: 'CSV (comma-separated values)',
          meaning:
            'File teks biasa yang menyimpan tabel, dibaca "se-es-ve". Setiap baris file adalah satu baris tabel, dan nilai antar kolom dipisah koma. Karena hanya teks, CSV bisa dibaca hampir semua program, tetapi tidak menyimpan rumus, format, maupun lebih dari satu sheet.',
        },
        {
          term: 'delimiter (pemisah kolom)',
          meaning:
            'Karakter yang memisahkan kolom di file teks. Di CSV biasanya koma, tetapi file dari komputer berpengaturan Eropa atau Indonesia sering memakai titik koma. Microsoft menyebut Excel memakai pemisah daftar Windows sebagai pemisah saat membuka dan menyimpan CSV, sehingga pengaturan regional dari sub-bab 1.3 berpengaruh di sini juga.',
        },
        {
          term: 'text delimiter (pengapit teks)',
          meaning:
            'Tanda yang mengapit sebuah nilai di CSV supaya karakter di dalamnya tidak dibaca sebagai pemisah, biasanya tanda kutip ganda. Nama `Budi, S.T.` ditulis `"Budi, S.T."` supaya komanya tidak membelah nama itu menjadi dua kolom.',
        },
        {
          term: 'character set (encoding)',
          meaning:
            'Aturan yang memetakan huruf ke kode angka di dalam file teks. UTF-8 adalah pilihan yang bisa menyimpan huruf dari hampir semua bahasa. File CSV yang dibuka dengan encoding yang salah menampilkan huruf aneh pada karakter seperti é atau tanda kutip miring.',
        },
      ),

      h2('1. Format file yang akan kamu temui'),
      table(
        ['Format', 'Ekstensi', 'Bawaan di', 'Banyak sheet', 'Rumus', 'Format dan grafik'],
        [
          ['Excel Workbook', '`.xlsx`', 'Excel', 'Ya', 'Ya', 'Ya'],
          ['Excel Macro-Enabled Workbook', '`.xlsm`', 'Excel, bila ada makro', 'Ya', 'Ya', 'Ya'],
          [
            'Excel 97 sampai 2003',
            '`.xls`',
            'Excel versi lama',
            'Ya',
            'Ya',
            'Ya, dengan batasan format lama',
          ],
          ['OpenDocument Spreadsheet', '`.ods`', 'LibreOffice Calc', 'Ya', 'Ya', 'Ya'],
          [
            'CSV',
            '`.csv`',
            'Tidak ada, ini format pertukaran',
            'Tidak, hanya satu sheet',
            'Tidak, hanya hasilnya',
            'Tidak',
          ],
        ],
        'Deskripsi format bersumber dari halaman File formats that are supported in Excel. Kolom CSV dibuktikan dengan percobaan di bagian 2',
      ),
      p(
        'Google Sheets tidak punya format file sendiri yang kamu simpan di komputer. Spreadsheet-nya tersimpan di Google Drive, dan bantuan Google mendaftar format yang bisa diimpor, termasuk `.xlsx`, `.xls`, `.ods`, `.csv`, `.tsv`, dan `.txt`. Jadi saat bertukar file dengan pengguna Google Sheets, XLSX dan ODS sama-sama aman untuk isi utama.',
      ),
      p(
        'Untuk pekerjaan sehari-hari, aturannya sederhana. Simpan file kerja utama sebagai XLSX bila kamu atau rekan kerjamu memakai Excel, atau ODS bila semua orang memakai LibreOffice. CSV dipakai hanya untuk mengirim data ke sistem atau program lain, dan selalu sebagai salinan.',
      ),

      h2('2. Yang hilang saat disimpan sebagai CSV'),
      p(
        'Untuk membuktikannya, sebuah file dengan dua sheet dibuat di LibreOffice Calc. Sheet Penjualan berisi tanggal, nama pelanggan, nomor telepon yang disimpan sebagai teks, nama menu, berat dengan desimal, harga, dan kolom Total berisi rumus `=E2*F2`. Sheet kedua bernama Produk. File itu lalu disimpan sebagai XLSX, ODS, dan CSV.',
      ),
      table(
        [
          'Baris',
          'A Tanggal',
          'B Pelanggan',
          'C Telepon',
          'D Menu',
          'E Berat (kg)',
          'F Harga',
          'G Total',
        ],
        [
          [
            '2',
            '17/08/2026',
            'Ayu',
            '081234567890',
            'Kopi susu',
            '2,5',
            '18000',
            '`=E2*F2` tampil 45000',
          ],
          [
            '3',
            '18/08/2026',
            'Budi, S.T.',
            '085700112233',
            'Americano',
            '1',
            '15000',
            '`=E3*F3` tampil 15000',
          ],
        ],
        'Sheet Penjualan sebelum disimpan. Kolom C berisi teks dengan nol di depan',
      ),
      code(
        'text',
        `
        Tanggal,Pelanggan,Telepon,Menu,Berat (kg),Harga,Total
        17/08/26,Ayu,081234567890,Kopi susu,"2,5",18000,45000
        18/08/26,"Budi, S.T.",085700112233,Americano,1,15000,15000
        `,
        {
          filename: 'penjualan.csv',
          caption:
            'Isi persis file CSV yang dihasilkan LibreOffice Calc 25.8.7 dan 24.2.7, dengan pemisah koma dan UTF-8',
        },
      ),
      p('Bandingkan isi file itu dengan tabel di atasnya. Ada enam hal yang perlu diperhatikan.'),
      ul(
        '**Sheet Produk tidak ada.** CSV hanya berisi satu sheet. Dokumentasi Microsoft untuk format CSV juga menyebutnya, yaitu hanya sheet yang aktif yang disimpan.',
        '**Rumus menjadi angka.** Kolom Total berisi 45000 dan 15000, bukan `=E2*F2`. Siapa pun yang membuka file ini tidak bisa lagi tahu angka itu berasal dari mana.',
        '**Tanggal ditulis seperti yang tampil.** Format tampilan bawaan menulis tahun dua digit, sehingga yang tersimpan adalah `17/08/26`, bukan tanggal lengkap.',
        '**Nilai berkoma diapit tanda kutip.** Berat `2,5` dan nama `Budi, S.T.` diapit tanda kutip ganda, karena keduanya berisi koma yang juga dipakai sebagai pemisah kolom.',
        '**Nol di depan masih ada di file.** Nomor telepon tertulis `081234567890`. Masalahnya baru muncul saat file dibuka lagi, seperti di bagian 3.',
        '**Ukurannya jauh lebih kecil.** File CSV ini hanya 167 byte, sedangkan XLSX-nya sekitar 6,8 KB dan ODS-nya sekitar 11,7 KB. CSV kecil karena tidak menyimpan apa pun selain teks.',
      ),
      p(
        'Excel memberi peringatan untuk hal ini. Halaman Microsoft tentang impor dan ekspor teks menyebut Excel menampilkan dialog yang mengingatkan bahwa worksheet mungkin berisi fitur yang tidak didukung format teks, dan bisa juga menampilkan peringatan di bawah ribbon bahwa sebagian fitur bisa hilang bila disimpan dalam format CSV. Bacalah peringatan itu, jangan langsung ditutup.',
      ),

      h2('3. Membuka CSV tanpa merusak data'),
      p(
        'Masalah terbesar CSV justru terjadi saat file dibuka. Aplikasi membaca setiap nilai teks lalu menebak jenisnya, persis seperti saat kamu mengetik di sub-bab 1.2. File `penjualan.csv` di atas dibuka kembali di LibreOffice Calc dua kali, sekali dengan pilihan bawaan dan sekali dengan kolom Telepon diatur sebagai Text.',
      ),
      table(
        ['Kolom', 'Dibuka dengan pilihan bawaan', 'Dibuka dengan kolom Telepon bertipe Text'],
        [
          ['Telepon Ayu', '81234567890, sebagai angka', '081234567890, sebagai teks'],
          ['Telepon Budi', '85700112233, sebagai angka', '085700112233, sebagai teks'],
          ['Tanggal', '17/08/26, dikenali sebagai tanggal', '17/08/26, dikenali sebagai tanggal'],
          ['Berat', '2,5, sebagai angka', '2,5, sebagai angka'],
          ['Total', '45000, sebagai angka, bukan rumus', '45000, sebagai angka, bukan rumus'],
        ],
        'Dibuka di LibreOffice Calc 25.8.7 dan 24.2.7 dengan bahasa impor Indonesia. Hasil keduanya identik',
      ),
      p(
        'Nol di depan hilang saat CSV dibuka dengan pilihan bawaan, padahal file-nya menyimpan nol itu dengan benar. Perbaikannya ada di dialog impor. LibreOffice menampilkan dialog Text Import saat membuka CSV, dan bantuannya menjelaskan pilihan Column type. Klik kolom di pratinjau, lalu pilih Text, dan kolom itu diimpor apa adanya.',
      ),
      table(
        ['Aplikasi', 'Cara membuka CSV dengan kendali penuh'],
        [
          [
            'Excel',
            'Dokumentasi Microsoft menyebut dua cara, yaitu membukanya langsung, atau mengimpornya lewat tab **Data**, grup Get & Transform Data, lalu `From Text/CSV`. Cara kedua memperlihatkan pratinjau dan pilihan Delimiter sebelum data dimasukkan',
          ],
          [
            'Google Sheets',
            'Menu **File**, lalu **Import**. Bantuan Google menyebut kamu bisa memilih separator character, termasuk deteksi otomatis yang bisa mengenali titik koma',
          ],
          [
            'LibreOffice Calc',
            'Dialog Text Import muncul saat membuka CSV. Atur pemisah, Character Set, dan Column type per kolom',
          ],
        ],
      ),
      p(
        'Satu pilihan di dialog LibreOffice layak diperhatikan, yaitu Language. Bantuannya menyebut pilihan ini menentukan cara string angka diimpor. File dari pemasok luar negeri yang menulis `2.5` untuk dua setengah harus dibuka dengan bahasa yang memakai titik desimal, atau angka itu akan terbaca keliru seperti di sub-bab 1.3.',
      ),

      h2('4. File yang tampak benar di aplikasi lama'),
      p(
        'Masalah kompatibilitas berikutnya lebih licin daripada CSV. Fungsi baru tidak dikenal oleh aplikasi versi lama. Daftar fungsi resmi Excel menandai `XLOOKUP` sebagai fungsi yang ada sejak Excel 2021, dan release notes LibreOffice menyebut `XLOOKUP` baru ditambahkan di LibreOffice 24.8. Untuk melihat akibatnya, sebuah file berisi `=XLOOKUP(B4;A2:A3;B2:B3)` dibuat di LibreOffice 25.8.7, disimpan sebagai XLSX dan ODS, lalu dibuka di LibreOffice 24.2.7.',
      ),
      code(
        'text',
        `
        Di 25.8, B5 = 15000
        harga-xlookup.xlsx: saat dibuka '15000', sesudah dihitung ulang '#NAME?', rumus '=_xlfn.xlookup(B4;A2:A3;B2:B3)'
        harga-xlookup.ods: saat dibuka '#NAME?', sesudah dihitung ulang '#NAME?', rumus '=com.microsoft.xlookup(B4;A2:A3;B2:B3)'
        `,
        {
          caption:
            'Keluaran skrip pemeriksa. File dibuat di LibreOffice 25.8.7 lalu dibuka di 24.2.7',
        },
      ),
      p(
        'Baris kedua yang perlu kamu cermati. File XLSX menyimpan hasil terakhir setiap rumus. Saat dibuka di 24.2, sel menampilkan 15000, yaitu hasil yang tersimpan, sehingga file tampak sehat. Bantuan LibreOffice tentang opsi Formula menjelaskan bahwa perhitungan ulang file Excel saat dibuka bisa ditunda. Begitu dihitung ulang, misalnya karena harga di `B3` diubah, sel berubah menjadi `#NAME?`, karena 24.2 tidak mengenal fungsi itu. Nama fungsinya pun terbaca aneh, `_xlfn.xlookup`. Di dalam file XLSX itu, rumusnya memang tertulis `_xlfn.XLOOKUP(B4,A2:A3,B2:B3)`, yaitu nama fungsi baru beserta awalan penandanya.',
      ),
      p(
        'File ODS berperilaku lain dan justru lebih jujur. Ia langsung menampilkan `#NAME?`. Kedua perilaku itu mengajarkan hal yang sama. Kalau file-mu akan dibuka orang lain, tanyakan versi aplikasinya sebelum memakai fungsi modern. Spreadsheet Mahir selalu menyebut sejak versi berapa sebuah fungsi tersedia di ketiga aplikasi.',
      ),
      callout(
        'warning',
        'Angka yang tampil belum tentu angka yang dihitung',
        'File XLSX berisi hasil yang tersimpan dari komputer pembuatnya. Di aplikasi yang tidak mengenal fungsinya, angka itu tetap tampil sampai sesuatu memicu perhitungan ulang. Uji file penting dengan mengubah satu angka sumber lalu memastikan hasilnya ikut berubah dengan benar.',
      ),

      h2('Rangkuman'),
      ul(
        'XLSX adalah format bawaan Excel, ODS adalah format bawaan LibreOffice, dan keduanya menyimpan banyak sheet, rumus, dan format. Google Sheets menyimpan di Drive dan bisa mengimpor keduanya.',
        'CSV hanya menyimpan teks dari satu sheet. Rumus menjadi hasilnya, format hilang, dan tanggal ditulis seperti yang tampil.',
        'Nilai yang berisi koma diapit tanda kutip ganda di CSV.',
        'Nol di depan hilang saat CSV dibuka dengan pilihan bawaan. Atur kolomnya sebagai Text di dialog impor.',
        'Pemisah kolom CSV di Excel mengikuti pemisah daftar Windows, sehingga pengaturan regional ikut berpengaruh.',
        'File berisi fungsi baru bisa tampak benar di aplikasi lama sampai dihitung ulang, lalu menampilkan `#NAME?`.',
        'Simpan file kerja sebagai XLSX atau ODS, dan buat CSV hanya sebagai salinan untuk dikirim.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke Dimas yang kehilangan sheet Produk. Bu Rina membantunya memulihkan pekerjaan. Untungnya file asli `Kopi Pagi.xlsx` masih ada, karena Save As membuat file baru dan tidak menimpa file aslinya. Yang hilang adalah setengah hari pekerjaan yang Dimas lakukan di file CSV.',
      ),
      p(
        'Bu Rina lalu menyusun alur kerja baru yang dicatat di sheet pertama file Kopi Pagi sebagai catatan untuk semua pegawai.',
      ),
      ul(
        'File kerja utama selalu `Kopi Pagi.xlsx`. Semua perubahan dilakukan di file ini.',
        'Saat pemasok meminta CSV, buat salinan dengan Save As, beri nama yang menandakan salinan, misalnya `kirim-pemasok-2026-08.csv`, kirim, lalu tutup file CSV itu.',
        'Saat menerima CSV dari luar, buka lewat dialog impor, atur kolom kode dan nomor sebagai Text, lalu salin datanya ke file kerja.',
        'Sebelum memakai fungsi baru seperti `XLOOKUP`, pastikan semua orang yang membuka file memakai versi yang mendukungnya.',
      ),
      p(
        'Penamaan dengan tanggal berformat tahun, bulan seperti `2026-08` dipilih karena dua alasan yang sudah kamu pelajari. Urutan itu tidak tertukar antar pengaturan regional, dan bila file diurutkan menurut nama, urutannya otomatis sesuai urutan waktu.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        81234567890
        `,
        { caption: 'Nomor telepon 081234567890 setelah CSV dibuka dengan pilihan bawaan' },
      ),
      p(
        'Bukan pesan error, tetapi data yang rusak tanpa suara. Tutup file tanpa menyimpan, buka ulang lewat dialog impor, dan atur kolom Telepon sebagai Text. Jangan mencoba memperbaikinya dengan menambah nol secara manual bila file aslinya masih ada, karena membuka ulang dengan benar lebih cepat dan tidak mungkin salah ketik.',
      ),
      code(
        'text',
        `
        =_xlfn.xlookup(B4;A2:A3;B2:B3)
        #NAME?
        `,
        {
          caption:
            'Rumus dan hasilnya di LibreOffice 24.2.7 untuk file XLSX berisi XLOOKUP, setelah dihitung ulang',
        },
      ),
      p(
        'Awalan `_xlfn.` di depan nama fungsi adalah tanda bahwa file menyimpan fungsi yang lebih baru daripada aplikasi yang membukanya. `#NAME?` berarti nama fungsi itu tidak dikenal. Perbaikannya ada dua. Buka file di versi yang mendukung fungsinya, yaitu LibreOffice 24.8 ke atas atau Excel 2021 ke atas untuk `XLOOKUP`, atau ganti rumusnya dengan fungsi lama yang setara, misalnya `INDEX` dan `MATCH`, yang dibahas di Spreadsheet Mahir.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Sheet lain hilang setelah membuka CSV',
            'CSV hanya menyimpan satu sheet',
            'Bekerja di file XLSX atau ODS. CSV hanya salinan untuk dikirim',
          ],
          [
            'Kolom berisi angka, bukan rumus',
            'CSV menyimpan hasil rumus',
            'Ambil rumusnya dari file kerja asli',
          ],
          [
            'Nol di depan hilang',
            'CSV dibuka dengan pilihan bawaan sehingga kolom ditebak sebagai angka',
            'Buka ulang dengan Column type Text',
          ],
          [
            'Semua isi baris masuk ke satu kolom',
            'Pemisah kolom di file berbeda dengan yang dipakai aplikasi, misalnya titik koma',
            'Pilih pemisah yang benar di dialog impor',
          ],
          [
            'Huruf aneh pada karakter khusus',
            'Character set salah saat membuka',
            'Pilih UTF-8 di dialog impor',
          ],
          [
            '`_xlfn.` di depan nama fungsi, lalu `#NAME?`',
            'Fungsi lebih baru daripada aplikasi yang membuka',
            'Pakai versi yang mendukung, atau ganti dengan fungsi yang setara',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Melanjutkan pekerjaan di file CSV yang baru disimpan',
            'Isinya masih terlihat sama di layar',
            'Sheet lain, rumus, dan format sudah tidak ada di file itu',
          ],
          [
            'Membuka CSV dengan klik dua kali lalu langsung bekerja',
            'File-nya terbuka tanpa masalah',
            'Kolom kode dan nomor ditebak sebagai angka dan nolnya hilang',
          ],
          [
            'Mengganti ekstensi `.csv` menjadi `.xlsx` supaya menjadi file Excel',
            'Namanya sudah sesuai',
            'Isinya tetap teks. Format diubah lewat Save As, bukan lewat nama',
          ],
          [
            'Memakai fungsi terbaru di file yang dibagikan',
            'Di komputer sendiri hasilnya benar',
            'Aplikasi lama bisa menampilkan hasil tersimpan lalu `#NAME?` saat dihitung ulang',
          ],
          [
            'Menganggap XLSX dan ODS pasti identik di semua aplikasi',
            'Keduanya bisa dibuka di mana-mana',
            'Microsoft sendiri menyebut sebagian format bisa hilang saat menyimpan dan membuka ODS di Excel',
          ],
        ],
      ),
      p(
        'Baris pertama yang paling sering memakan korban, karena tidak ada tanda apa pun di layar. Judul jendela menampilkan nama file berekstensi `.csv`, dan itu satu-satunya petunjuk. Biasakan melirik judul jendela sebelum bekerja. Kalau tertulis `.csv`, kamu sedang bekerja di salinan yang tidak bisa menyimpan pekerjaanmu dengan utuh.',
      ),
      callout(
        'tip',
        'Satu file kerja, banyak salinan kiriman',
        'Tetapkan satu file kerja dalam format XLSX atau ODS. Semua CSV, PDF, atau file kiriman lain dibuat dari file itu sebagai salinan, diberi nama yang jelas, lalu ditutup. Dengan begitu tidak ada pekerjaan yang tersimpan di format yang tidak sanggup menampungnya.',
      ),

      references(
        {
          label: 'File formats that are supported in Excel',
          href: 'https://support.microsoft.com/en-us/excel/file-formats-that-are-supported-in-excel',
          source: 'Microsoft Support',
          note: 'XLSX, XLSM, XLS, ODS, dan CSV yang hanya menyimpan sheet aktif',
        },
        {
          label: 'Import or export text (.txt or .csv) files',
          href: 'https://support.microsoft.com/en-us/excel/get-started/import-or-export-text-txt-or-csv-files',
          source: 'Microsoft Support',
          note: 'Peringatan fitur yang hilang dan pemisah daftar untuk CSV',
        },
        {
          label: 'Import data sets & spreadsheets',
          href: 'https://support.google.com/docs/answer/40608',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Text Import',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/00/00000208.html',
          source: 'LibreOffice Help',
          note: 'Pilihan Character Set, Language, dan Column type',
        },
        {
          label: 'Importing and Exporting CSV Files',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/csv_files.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'XLOOKUP function',
          href: 'https://support.microsoft.com/en-us/excel/functions/xlookup-function',
          source: 'Microsoft Support',
        },
        {
          label: 'Release Notes 24.8',
          href: 'https://wiki.documentfoundation.org/ReleaseNotes/24.8',
          source: 'The Document Foundation Wiki',
          note: 'XLOOKUP dan fungsi baru lain ditambahkan di versi ini',
        },
      ),
    ],
  ),
  written(
    'tabel-data-yang-rapi',
    'Menyusun Tabel Data yang Rapi',
    15,
    'Aturan menyusun data supaya bisa dijumlah, diurutkan, difilter, dan diringkas tanpa kejutan, beserta jebakan yang membuat total salah tanpa pesan apa pun.',
    [
      p(
        'Cabang Bogor mengirim rekap penjualan Agustus ke Bu Rina. Tampilannya rapi untuk dibaca. Ada judul besar di baris pertama, harga ditulis lengkap dengan Rp dan tanda strip di belakang seperti di nota, dan ada baris subtotal per cabang. Bu Rina menjumlah kolom harga dengan rumus, lalu membandingkannya dengan uang di kas. Selisihnya puluhan ribu rupiah, dan tidak ada satu pun pesan error di layar.',
      ),
      p(
        'Tabel yang enak dibaca manusia belum tentu enak dihitung spreadsheet. Spreadsheet bekerja paling baik dengan tabel berpola tetap, yaitu satu baris judul kolom, satu baris untuk satu kejadian, dan satu jenis data per kolom. Sub-bab ini adalah penutup Bab 1 sekaligus fondasi untuk bab-bab berikutnya, karena fungsi rekap di Bab 3, lookup, sort, filter, dan PivotTable di Spreadsheet Mahir semuanya mengandalkan tabel yang tersusun seperti ini.',
      ),

      terms(
        {
          term: 'record (baris data)',
          meaning:
            'Satu baris yang mewakili satu kejadian atau satu benda, misalnya satu transaksi penjualan atau satu pelanggan. Di tabel penjualan Kopi Pagi, satu record berisi tanggal, cabang, menu, harga, jumlah, dan total untuk satu transaksi. Satu kejadian tidak boleh dipecah ke beberapa baris, dan satu baris tidak boleh berisi beberapa kejadian.',
        },
        {
          term: 'field (kolom data)',
          meaning:
            'Satu kolom yang menyimpan satu jenis keterangan untuk semua record, misalnya kolom Cabang. Setiap field punya judul di baris pertama, dan semua isinya berjenis sama. Kolom Harga berisi angka saja, tanpa Rp dan tanpa kata.',
        },
        {
          term: 'header row (baris judul)',
          meaning:
            'Baris pertama tabel yang berisi nama setiap field. Panduan Microsoft menyebut judul kolom dipakai Excel untuk membuat laporan dan mencari serta mengatur data. Satu tabel cukup punya satu baris judul, tanpa judul besar yang digabung di atasnya.',
        },
        {
          term: 'merged cells (sel gabungan)',
          meaning:
            'Beberapa sel yang digabung menjadi satu kotak besar, biasanya lewat tombol Merge. Dokumentasi Microsoft menyebut saat sel digabung, hanya isi sel kiri atas yang dipertahankan dan isi sel lain dihapus. Sel gabungan enak dilihat di judul, tetapi mengganggu sort, filter, dan rumus di dalam tabel data.',
        },
        {
          term: 'trailing space (spasi di belakang)',
          meaning:
            'Spasi tidak terlihat di akhir isi sel, misalnya `bogor ` dengan spasi setelah huruf r. Mata manusia tidak melihatnya, tetapi spreadsheet melihatnya sebagai karakter. Akibatnya `bogor ` dan `Bogor` dianggap teks berbeda saat dibandingkan, dicari, atau dikelompokkan.',
        },
        {
          term: 'case sensitive (peka huruf besar kecil)',
          meaning:
            'Sifat perbandingan yang membedakan huruf besar dan huruf kecil. Bantuan LibreOffice menyebut opsi Case sensitive di pengaturan Calculate menentukan apakah `Test` dan `test` dianggap sama, dan menyarankan mematikannya untuk file yang harus cocok dengan Excel. Dalam percobaan, dokumen LibreOffice baru membedakan keduanya.',
        },
        {
          term: 'COUNT dan COUNTA',
          meaning:
            'Dua fungsi penghitung. `COUNT` menghitung sel yang berisi angka, `COUNTA` menghitung sel yang tidak kosong, apa pun isinya. Huruf A di belakang bisa diingat sebagai all. Kalau keduanya memberi hasil berbeda pada kolom yang seharusnya berisi angka semua, ada sel yang ternyata teks. Bab 2 membahas keduanya lebih lengkap.',
        },
      ),

      h2('1. Tujuh aturan tabel data'),
      p(
        'Aturan berikut disusun dari panduan Microsoft tentang mengatur dan memformat data di worksheet, ditambah pelajaran dari sub-bab sebelumnya. Hampir semuanya berlaku sama di ketiga aplikasi karena alasannya sama, yaitu supaya aplikasi bisa mengenali di mana tabel dimulai dan berakhir, dan apa isi tiap kolomnya.',
      ),
      table(
        ['Aturan', 'Contoh yang benar', 'Alasannya'],
        [
          [
            'Satu baris judul di baris pertama tabel',
            'Tanggal, Cabang, Menu, Harga (Rp), Jumlah, Total (Rp)',
            'Judul dipakai untuk sort, filter, dan laporan',
          ],
          [
            'Satu baris untuk satu kejadian',
            'Satu transaksi satu baris',
            'Rekap dan PivotTable menghitung per baris',
          ],
          [
            'Satu jenis data per kolom',
            'Kolom Harga hanya berisi angka',
            'Teks di kolom angka diabaikan `SUM` tanpa pesan',
          ],
          [
            'Satuan di judul, bukan di sel',
            'Judul Harga (Rp), isi 18000',
            'Sel dengan kata menjadi teks',
          ],
          [
            'Tanpa baris atau kolom kosong di dalam tabel',
            'Baris data bersambung dari atas ke bawah',
            'Panduan Microsoft menyebut aplikasi lebih mudah mengenali range data',
          ],
          [
            'Tanpa subtotal dan total di tengah data',
            'Total ditaruh terpisah, atau dihitung dengan rekap',
            'Subtotal ikut terjumlah dua kali',
          ],
          [
            'Tanpa sel gabungan dan tanpa spasi tambahan',
            'Setiap sel berdiri sendiri, isi tanpa spasi di depan atau belakang',
            'Panduan Microsoft menyebut spasi tambahan memengaruhi sort dan pencarian',
          ],
        ],
      ),
      p(
        'Panduan Microsoft juga menyarankan menyisakan setidaknya satu kolom kosong dan satu baris kosong di antara tabel data dan isi lain di sheet yang sama. Jadi kosong di sekeliling tabel justru baik, yang buruk adalah kosong di dalam tabel. Bayangkan tabel data seperti satu blok rumah di peta. Jalan di sekeliling blok membuat batasnya jelas, tetapi jalan yang membelah blok membuatnya terbaca sebagai dua blok. Analogi ini berhenti di sini. Di peta, dua blok tetap bisa dianggap satu kompleks oleh manusia, sedangkan spreadsheet benar-benar menganggapnya dua tabel terpisah saat kamu memakai `Ctrl+Panah`, sort, atau filter.',
      ),

      h2('2. Tabel yang terlihat rapi tetapi menghitung salah'),
      p(
        'Berikut catatan seperti yang dikirim cabang Bogor, diketik apa adanya di LibreOffice Calc berpengaturan Indonesia. Di bawahnya ada tiga rumus pemeriksa, yaitu total dengan `SUM`, jumlah sel angka dengan `COUNT`, dan jumlah sel berisi dengan `COUNTA`.',
      ),
      table(
        ['Baris', 'A', 'Yang diketik di B', 'Yang tampil di B', 'C'],
        [
          ['1', 'Penjualan Kopi Pagi Agustus', '', '', ''],
          ['2', 'Menu', '`Harga`', 'Harga', 'Cabang'],
          ['3', 'Kopi susu', '`18000`', '18000', 'Bandung'],
          ['4', 'Americano', '`Rp 15.000,-`', '(Rp15.000,00)', 'Bandung'],
          ['5', 'Teh tarik', '`15000 rupiah`', '15000 rupiah', 'Bogor'],
          ['6', 'Kopi susu', '` 18000` diawali spasi', '18000', '`bogor ` diakhiri spasi'],
          ['7', 'Croissant', '`22.000`', '22000', 'Depok'],
          ['8', 'Total', '`=SUM(B3:B7)`', '43000', ''],
          ['9', 'Jumlah angka', '`=COUNT(B3:B7)`', '4', ''],
          ['10', 'Jumlah isi', '`=COUNTA(B3:B7)`', '5', ''],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7 dengan locale id-ID. Hasil keduanya identik',
      ),
      p(
        'Harga yang seharusnya dijumlah adalah 18000, 15000, 15000, 18000, dan 22000, totalnya 88000. Yang keluar 43000. Ada dua penyebab, dan keduanya tidak memunculkan pesan apa pun.',
      ),
      p(
        'Penyebab pertama ada di baris 5. Isi `15000 rupiah` adalah teks, dan `SUM` melewati teks tanpa protes. Penyebab kedua jauh lebih mengejutkan dan ada di baris 4. Penulisan `Rp 15.000,-` yang lazim di nota Indonesia dibaca LibreOffice sebagai angka **minus** 15000, karena tanda strip di belakang dianggap tanda negatif. Tampilannya `(Rp15.000,00)` dengan tanda kurung, cara akuntansi menulis angka negatif. Jadi totalnya adalah 18000 dikurangi 15000, ditambah 18000 dan 22000, yaitu 43000. Perilaku ini dibuktikan di LibreOffice. Excel dan Google Sheets tidak bisa diuji di komputer tempat materi ditulis, jadi jangan mengandalkan aplikasi mana pun untuk membaca penulisan seperti ini dengan benar.',
      ),
      p(
        'Pasangan `COUNT` dan `COUNTA` adalah alat periksa cepat yang berguna. `COUNTA` menghasilkan 5 karena ada lima sel berisi. `COUNT` menghasilkan 4 karena hanya empat yang berupa angka. Selisih satu itu langsung memberi tahu ada satu sel teks di kolom yang seharusnya angka semua. Selisih ini tidak menangkap baris 4, karena minus 15000 tetap angka. Untuk itu kamu perlu melihat tampilannya, yang untungnya cukup mencolok dengan tanda kurungnya.',
      ),
      callout(
        'danger',
        'Harga gaya nota bisa menjadi angka negatif',
        'Jangan pernah mengetik harga dengan tanda strip di belakang, seperti `Rp 15.000,-`. Di LibreOffice Calc berpengaturan Indonesia, isi itu tersimpan sebagai minus 15000. Ketik angkanya saja, misalnya `15000`, lalu beri format rupiah seperti di sub-bab 1.4.',
      ),

      h2('3. Spasi yang tidak terlihat dan huruf besar kecil'),
      p(
        'Baris 6 menyimpan masalah lain di kolom Cabang, yaitu `bogor ` dengan huruf kecil dan spasi di belakang. Untuk melihat akibatnya, dua isi itu dibandingkan dan dihitung panjangnya dengan fungsi `LEN`, yang menghitung jumlah karakter.',
      ),
      table(
        ['Rumus', 'Hasil', 'Artinya'],
        [
          [
            '`=A1=B1`, A1 berisi Bogor dan B1 berisi bogor diakhiri spasi',
            'SALAH',
            'Keduanya dianggap berbeda',
          ],
          ['`=A1="bogor"`', 'SALAH', 'Huruf besar kecil ikut dibedakan di dokumen LibreOffice ini'],
          ['`=LEN(A1)`', '5', 'Bogor punya lima karakter'],
          ['`=LEN(B1)`', '6', 'Spasi di belakang terhitung sebagai karakter keenam'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7 dengan pengaturan bawaan dokumen baru',
      ),
      p(
        'Spasi di belakang membuat dua nama cabang yang tampak sama dianggap berbeda. Nanti, saat kamu menghitung penjualan per cabang di Bab 3 atau membuat PivotTable, Bogor dan bogor dengan spasi akan muncul sebagai dua cabang terpisah. Fungsi `TRIM` di Bab 4 membersihkannya, tetapi lebih baik mencegahnya sejak mengetik.',
      ),
      p(
        'Baris kedua tabel menunjukkan perbedaan antar aplikasi. Di dokumen LibreOffice baru, perbandingan dengan tanda sama dengan membedakan huruf besar dan kecil. Bantuan LibreOffice menjelaskan opsi ini di **Tools**, lalu **Options**, lalu **LibreOffice Calc**, lalu **Calculate**, dengan nama Case sensitive, dan menyarankan mematikannya untuk file yang harus cocok dengan Excel. Dokumentasi Excel menyebut fungsi `EXACT` yang membedakan huruf besar kecil, sebagai pembeda dari perbandingan biasa. Cara paling aman di semua aplikasi adalah menulis setiap nama dengan ejaan yang sama persis, termasuk huruf besarnya.',
      ),

      h2('4. Subtotal di tengah data'),
      p(
        'Kebiasaan lain dari catatan manual adalah menulis subtotal di bawah setiap kelompok. Berikut rekap sederhana dengan dua subtotal, lalu total semua yang menjumlah seluruh kolom.',
      ),
      table(
        ['Baris', 'A', 'B', 'C Total (Rp)'],
        [
          ['2', 'Bandung', 'Kopi susu', '54.000'],
          ['3', 'Bandung', 'Americano', '30.000'],
          ['4', 'Subtotal Bandung', '', '`=SUM(C2:C3)` tampil 84.000'],
          ['5', 'Bogor', 'Teh tarik', '60.000'],
          ['6', 'Bogor', 'Kopi susu', '18.000'],
          ['7', 'Subtotal Bogor', '', '`=SUM(C5:C6)` tampil 78.000'],
          ['8', 'Total semua', '', '`=SUM(C2:C7)` tampil 324.000'],
          ['9', 'Total yang benar', '', '`=C2+C3+C5+C6` tampil 162.000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Total semua menghasilkan 324.000, tepat dua kali lipat yang benar, karena range `C2:C7` ikut berisi kedua subtotal. Setiap transaksi terhitung dua kali, sekali sebagai dirinya sendiri dan sekali di dalam subtotal. Rumus di baris 9 benar, tetapi rapuh, karena harus ditulis ulang setiap kali ada transaksi baru.',
      ),
      p(
        'Solusi yang bersih adalah memisahkan data dari ringkasan. Tabel data hanya berisi transaksi. Total per cabang dihitung di tempat lain, dengan fungsi rekap bersyarat seperti `SUMIF` di Bab 3 atau dengan PivotTable di Spreadsheet Mahir. Dengan begitu, menambah transaksi baru tidak pernah merusak total.',
      ),

      h2('5. Bentuk tabel yang benar'),
      p(
        'Berikut bentuk tabel penjualan Kopi Pagi yang dipakai di bab-bab berikutnya. Semua aturan di bagian 1 diterapkan. Kolom Total berisi rumus Harga kali Jumlah, dan baris jumlah ditaruh terpisah dengan satu baris kosong di atasnya.',
      ),
      table(
        ['Baris', 'A Tanggal', 'B Cabang', 'C Menu', 'D Harga (Rp)', 'E Jumlah', 'F Total (Rp)'],
        [
          ['1', 'Tanggal', 'Cabang', 'Menu', 'Harga (Rp)', 'Jumlah', 'Total (Rp)'],
          ['2', '01/08/2026', 'Bandung', 'Kopi susu', '18.000', '3', '`=D2*E2` tampil 54.000'],
          ['3', '01/08/2026', 'Bandung', 'Americano', '15.000', '2', '`=D3*E3` tampil 30.000'],
          ['4', '01/08/2026', 'Bogor', 'Teh tarik', '15.000', '4', '`=D4*E4` tampil 60.000'],
          ['5', '02/08/2026', 'Bogor', 'Kopi susu', '18.000', '1', '`=D5*E5` tampil 18.000'],
          ['6', '02/08/2026', 'Depok', 'Croissant', '22.000', '2', '`=D6*E6` tampil 44.000'],
          ['7', '', '', '', '', '', ''],
          ['8', 'Total', '', '', '', '`=SUM(E2:E6)` tampil 12', '`=SUM(F2:F6)` tampil 206.000'],
        ],
        'Dihitung di LibreOffice Calc. Kolom D dan F berformat `#.##0`, kolom A berformat `DD/MM/YYYY`',
      ),
      p(
        'Perhatikan bahwa setiap kolom bisa dijawab dengan satu pertanyaan sederhana. Kapan, di cabang mana, menu apa, harga berapa, berapa banyak, total berapa. Tabel dengan bentuk seperti ini disebut tabel memanjang, karena data baru selalu ditambahkan sebagai baris baru di bawah. Bentuk sebaliknya, misalnya satu kolom untuk tiap tanggal atau tiap cabang, disebut tabel melebar. Tabel melebar enak dibaca sebagai laporan akhir, tetapi sulit dihitung, karena setiap hari baru berarti kolom baru dan setiap rumus harus diubah. Simpan data dalam bentuk memanjang, lalu buat bentuk melebar sebagai laporan bila diperlukan.',
      ),
      p(
        'Panduan Microsoft menyebut Excel memperluas format dan rumus yang konsisten saat baris baru ditambahkan di ujung range data, dan menyarankan fitur Table untuk data yang saling berkaitan. Google Sheets juga punya perintah Convert range to table, yang tercantum di halaman shortcut-nya. Fitur Table dibahas di Bab 2 bersama named range.',
      ),

      h2('Rangkuman'),
      ul(
        'Tabel data yang baik punya satu baris judul, satu baris per kejadian, dan satu jenis data per kolom.',
        'Satuan ditulis di judul kolom, bukan di dalam sel. Teks di kolom angka dilewati `SUM` tanpa pesan.',
        'Penulisan harga gaya nota seperti `Rp 15.000,-` dibaca LibreOffice berpengaturan Indonesia sebagai angka negatif.',
        'Bandingkan hasil `COUNT` dan `COUNTA` untuk menemukan sel teks di kolom angka.',
        'Spasi di belakang membuat nama yang tampak sama dianggap berbeda. Di dokumen LibreOffice baru, huruf besar kecil juga dibedakan.',
        'Subtotal di tengah data membuat total terhitung dua kali. Pisahkan data dari ringkasan.',
        'Simpan data dalam bentuk memanjang dan sisakan baris serta kolom kosong di sekeliling tabel, bukan di dalamnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina memutuskan semua cabang mengirim data dalam satu bentuk yang sama. Ia membuat satu sheet bernama Penjualan dengan judul kolom seperti di bagian 5, mengirimkannya ke ketiga cabang sebagai template, dan menulis empat aturan di sheet pertama.',
      ),
      ul(
        'Harga diketik angka saja, tanpa Rp, titik, maupun tanda strip.',
        'Nama cabang ditulis persis Bandung, Bogor, atau Depok.',
        'Tidak ada baris subtotal dan tidak ada baris kosong.',
        'Kolom Total tidak diketik, sudah berisi rumus.',
      ),
      p(
        'Untuk data Agustus yang telanjur masuk dengan bentuk lama, Bu Rina memakai pasangan pemeriksa dari sub-bab ini. Di kolom harga, `COUNT` dan `COUNTA` memberi hasil berbeda, yang menunjuk ke sel `15000 rupiah`. Sel bertanda kurung `(Rp15.000,00)` ia temukan dengan melihat tampilannya, lalu ia ketik ulang menjadi 15000. Di kolom cabang, ia memakai `LEN` untuk menemukan nama yang panjangnya tidak wajar. Setelah tiga perbaikan itu, total kolom harga menjadi 88000, sama dengan hitungan tangannya.',
      ),
      p(
        'Yang paling berharga dari kasus ini bukan perbaikannya, melainkan template-nya. Memperbaiki data yang salah bentuk memakan waktu setiap bulan, sedangkan template yang benar hanya perlu dibuat sekali. Pekerjaan memeriksa data akan dibahas lebih jauh di Spreadsheet Mahir, termasuk data validation yang membuat sel menolak isi yang salah sejak diketik.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Hampir semua masalah di sub-bab ini tidak memunculkan pesan error. Karena itu bagian ini berisi tanda-tanda yang perlu kamu kenali, bukan pesan.',
      ),
      code(
        'text',
        `
        (Rp15.000,00)
        `,
        { caption: 'Tampilan sel setelah mengetik Rp 15.000,- di LibreOffice Calc locale id-ID' },
      ),
      p(
        'Tanda kurung di sekeliling angka adalah cara format akuntansi menampilkan angka negatif. Kalau kamu tidak sengaja mengetik angka negatif, periksa apakah ada tanda strip di depan atau di belakang angka yang kamu ketik. Ketik ulang angkanya saja.',
      ),
      code(
        'text',
        `
        =COUNT(B3:B7)   ->  4
        =COUNTA(B3:B7)  ->  5
        `,
        { caption: 'Selisih hasil COUNT dan COUNTA pada kolom harga catatan Bogor' },
      ),
      p(
        'Selisih ini adalah tanda ada sel yang bukan angka. Cari selnya dengan `=ISNUMBER()` dari sub-bab 1.2, atau dengan Value Highlighting di LibreOffice, yang mewarnai angka biru dan teks hitam.',
      ),
      table(
        ['Tanda yang terlihat', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Total lebih kecil dari seharusnya',
            'Ada sel teks yang dilewati `SUM`, atau ada angka negatif tak sengaja',
            'Bandingkan `COUNT` dengan `COUNTA`, lalu periksa sel bertanda kurung',
          ],
          [
            'Total tepat dua kali lipat',
            'Subtotal ikut terjumlah',
            'Pindahkan subtotal keluar dari tabel data',
          ],
          [
            'Satu nama muncul dua kali di rekap',
            'Ada spasi tambahan atau huruf besar kecil berbeda',
            'Samakan ejaannya, atau bersihkan dengan `TRIM` di Bab 4',
          ],
          [
            '`Ctrl+Panah` atau filter berhenti di tengah',
            'Ada baris kosong di dalam tabel',
            'Hapus baris kosongnya',
          ],
          [
            'Isi sel hilang setelah digabung',
            'Merge hanya mempertahankan isi sel kiri atas',
            'Jangan gabungkan sel di dalam tabel data',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis judul besar dan menggabung sel di atas tabel data',
            'Tampilannya seperti laporan resmi',
            'Aplikasi sulit menentukan baris judul yang sebenarnya, dan sort serta filter bisa salah sasaran',
          ],
          [
            'Menulis harga seperti di nota, `Rp 15.000,-`',
            'Begitulah harga biasa ditulis',
            'LibreOffice membacanya sebagai minus 15000',
          ],
          [
            'Menyisipkan baris subtotal di bawah setiap kelompok',
            'Memudahkan membaca per kelompok',
            'Total keseluruhan menghitung transaksi dua kali',
          ],
          [
            'Memberi baris kosong supaya tabel terlihat lega',
            'Lebih enak dilihat',
            'Tabel terbaca sebagai dua tabel terpisah oleh `Ctrl+Panah`, sort, dan filter',
          ],
          [
            'Membuat satu kolom untuk setiap tanggal',
            'Mirip kalender yang biasa dilihat',
            'Setiap hari baru berarti kolom baru dan rumus yang harus diubah',
          ],
        ],
      ),
      p(
        'Baris kedua paling merugikan karena hasilnya bukan sekadar teks yang dilewati, melainkan angka yang salah tanda. Teks yang dilewati membuat total kurang, sedangkan angka negatif membuat total kurang dua kali lipat dari nilai itu. Di kasus cabang Bogor, satu harga 15000 yang terbaca negatif membuat total berkurang 30000.',
      ),
      callout(
        'tip',
        'Pisahkan tiga hal',
        'Biasakan memisahkan data, perhitungan, dan tampilan. Data mentah ada di tabel memanjang. Perhitungan ada di kolom rumus atau di sheet ringkasan. Tampilan diatur dengan format angka. Ketiganya akan kamu pakai berulang kali di seluruh kategori ini.',
      ),

      references(
        {
          label: 'Guidelines for organizing and formatting data on a worksheet',
          href: 'https://support.microsoft.com/en-us/excel/guidelines-for-organizing-and-formatting-data-on-a-worksheet',
          source: 'Microsoft Support',
          note: 'Satu jenis data per kolom, tanpa baris kosong, dan tanpa spasi tambahan',
        },
        {
          label: 'Merge and unmerge cells in Excel',
          href: 'https://support.microsoft.com/en-us/excel/get-started/merge-and-unmerge-cells-in-excel',
          source: 'Microsoft Support',
          note: 'Hanya isi sel kiri atas yang dipertahankan',
        },
        {
          label: 'Overview of Excel tables',
          href: 'https://support.microsoft.com/en-us/excel/overview-of-excel-tables',
          source: 'Microsoft Support',
        },
        {
          label: 'Calculate',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/optionen/01060500.html',
          source: 'LibreOffice Help',
          note: 'Opsi Case sensitive dan sarannya untuk file yang dipakai bersama Excel',
        },
        {
          label: 'EXACT function',
          href: 'https://support.microsoft.com/en-us/excel/functions/exact-function',
          source: 'Microsoft Support',
        },
        {
          label: 'COUNTA',
          href: 'https://support.google.com/docs/answer/3093991',
          source: 'Google Docs Editors Help',
        },
      ),
    ],
  ),
];
