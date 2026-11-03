import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsArray } from './spreadsheet-mahir/dynamic-array/lessons';
import { lessons as lessonsLookup } from './spreadsheet-mahir/lookup/lessons';
import { lessons as lessonsKelola } from './spreadsheet-mahir/mengelola-data/lessons';
import { lessons as lessonsPivot } from './spreadsheet-mahir/pivot-grafik-laporan/lessons';

/**
 * Spreadsheet Mahir — the second category of the Spreadsheet track.
 *
 * Picks up where Spreadsheet Dasar ends: the reader writes formulas, references, conditional
 * summaries, and text and date functions without help. Excel, Google Sheets, and LibreOffice Calc
 * stay side by side, with the same notation as Spreadsheet Dasar (English function names, `;` as
 * the separator, `Sheet!A1` references, `TRUE()` and `FALSE()` in the function form).
 *
 * Every cell result was computed in LibreOffice Calc 25.8.7 (container uji-lo:25.8) and 24.2.7
 * with the id-ID locale, by plans/kategori-spreadsheet/alat/hitung.py. Functions that 24.2.7 lacks
 * are said to be missing there instead of being silently dropped. Excel and Google Sheets are
 * stated only from their official documentation.
 */

const lookup = defineChapter({
  slug: 'lookup',
  number: 1,
  title: 'Lookup',
  summary:
    'Mengambil data dari tabel lain berdasarkan kunci, dari VLOOKUP dengan exact dan approximate match, HLOOKUP, INDEX dan MATCH, sampai XLOOKUP dan XMATCH, lalu lookup dengan dua kunci, memilih fungsi yang tepat untuk versi pemakai, dan melacak setiap hasil yang tidak ketemu.',
  objectives: [
    'Menulis VLOOKUP dengan exact match dan menjelaskan kenapa argumen keempat tidak boleh dikosongkan',
    'Memakai approximate match untuk tabel batas dan tarif berdasarkan tanggal, dan menjaga tabelnya tetap urut',
    'Menggabungkan INDEX dan MATCH untuk mencari ke kiri dan mencari baris serta kolom sekaligus',
    'Memakai XLOOKUP dengan pesan tidak ketemu, match_mode, dan search_mode, serta memeriksa ketersediaannya',
    'Mencari dengan dua kunci memakai kolom bantu, perkalian syarat, atau SUMIFS, dan memeriksa keunikannya',
    'Melacak penyebab lookup yang tidak ketemu, dari spasi, tipe data, sampai kunci ganda, dengan COUNTIF, LEN, ISNUMBER, dan ISTEXT',
  ],
  prerequisites: [{ category: 'spreadsheet-dasar', chapter: 'teks-dan-tanggal' }],
  stackVersions: [
    'Excel untuk Microsoft 365',
    'Google Sheets',
    'LibreOffice Calc 25.8',
    'LibreOffice Calc 24.2',
  ],
  // 2026-10-19: bab baru (plans/kategori-spreadsheet/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini, locale id-ID, sintaks Excel A1. Kasus di
  // kasus/buat-m1.py, buat-m1b.py, m1c.json sampai m1e.json:
  //   - setiap rumus yang dikutip di materi, termasuk studi kasus, blok error, dan kuis
  //   - VLOOKUP, INDEX dan MATCH, dan XLOOKUP setelah satu kolom disisipkan di tabel Produk
  //   - XLOOKUP yang mengambil tiga kolom, diketik biasa dan sebagai array formula
  //   - rumus yang sama di locale en-US untuk membandingkan FALSE dan SALAH
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - FALSE tanpa kurung menghasilkan #NAME? di locale id-ID, SALAH menghasilkan #NAME? di
  //     en-US. FALSE() dan 0 berjalan di keduanya, jadi seluruh bab memakai FALSE()
  //   - VLOOKUP tanpa argumen keempat pada kolom kode yang tidak urut memberi harga Latte untuk
  //     KP-09 dan MK-01 tanpa error
  //   - XLOOKUP dan XMATCH menghasilkan #NAME? di 24.2.7, berjalan di 25.8.7 (tersedia sejak 24.8)
  //   - XLOOKUP dengan range ambil tiga kolom yang diketik biasa hanya menampilkan kolom pertama
  //   - teks "102" ketemu di kolom kode angka, tetapi angka 101 tidak ketemu di kolom kode teks
  //   - perkalian syarat dengan "bogor" menghasilkan #N/A, SUMIFS dengan "bogor" tetap 8
  //   - Err:502 untuk nomor kolom di luar tabel, dokumentasi Excel menulis #REF!
  //
  // 2026-10-20: pass pendalaman memakai keluaran m1 dan m1b yang sudah ada. Temuan yang dipakai:
  // MATCH dari $A$1 dipasangkan INDEX dari $D$2 memberi 12000 (Teh tarik) tanpa error, dan di 24.2.7
  // XLOOKUP dengan perkalian syarat memberi #VALUE!, bukan #NAME?
  reviewedAt: '2026-10-20',
  lessons: lessonsLookup,
  quiz: [
    q(
      'ssm1-q1',
      'Kolom Kode di sheet Produk tidak urut. Rumus `=VLOOKUP("MK-01";Produk!$A$2:$E$8;4)` menghasilkan 22000, padahal harga Roti bakar 16000. Apa penyebabnya?',
      [
        'Argumen keempat kosong, sehingga approximate match dipakai pada kolom yang tidak urut',
        'Nomor kolom 4 salah, harga ada di kolom 5',
        'MK-01 harus ditulis dengan huruf kecil',
        'Range tabel harus dimulai dari baris 1',
      ],
      0,
      'Dokumentasi Microsoft dan Google menyebut approximate match adalah bawaan bila argumen keempat tidak diisi, dan approximate match menganggap kolom pertama urut. Dengan `FALSE()` di argumen keempat, hasilnya 16000 yang benar.',
    ),
    q(
      'ssm1-q2',
      'Di LibreOffice berbahasa Indonesia, `=VLOOKUP("KP-03";Produk!$A$2:$E$8;4;FALSE)` menghasilkan `#NAME?`. Apa perbaikannya?',
      [
        'Ganti `FALSE` dengan `FALSE()` atau `0`',
        'Ganti `VLOOKUP` dengan `HLOOKUP`',
        'Hapus tanda dolar pada range',
        'Ubah nomor kolom menjadi 5',
      ],
      0,
      'LibreOffice memakai kata nilai logika dari pengaturan bahasa, sehingga di locale Indonesia `FALSE` tanpa kurung tidak dikenal. Dalam percobaan, `FALSE()` dan `0` sama-sama menghasilkan 22000 di locale Indonesia maupun Inggris.',
    ),
    q(
      'ssm1-q3',
      'Kode ada di kolom A dan nama menu di kolom B sheet Produk. Rumus mana yang menghasilkan KP-03 dari nama menu Latte dan berjalan di semua versi?',
      [
        '`=VLOOKUP("Latte";Produk!$A$2:$E$8;1;FALSE())`',
        '`=INDEX(Produk!$A$2:$A$8;MATCH("Latte";Produk!$B$2:$B$8;0))`',
        '`=MATCH("Latte";Produk!$A$2:$A$8;0)`',
        '`=HLOOKUP("Latte";Produk!$A$2:$E$8;1;FALSE())`',
      ],
      1,
      '`MATCH` mencari Latte di kolom Menu dan menghasilkan 3, lalu `INDEX` mengambil isi ketiga kolom Kode. `VLOOKUP` hanya mencari di kolom pertama tabel, sehingga menghasilkan `#N/A` karena Latte ada di kolom B.',
    ),
    q(
      'ssm1-q4',
      'Rumus `=INDEX(Produk!$D$2:$D$8;MATCH("KP-03";Produk!$A$1:$A$8;0))` menghasilkan 12000, padahal harga KP-03 adalah 22000. Apa yang salah?',
      [
        'KP-03 tidak ada di tabel',
        'Range cari dimulai dari baris 1 sedangkan range ambil dari baris 2, sehingga posisinya bergeser satu',
        'MATCH harus memakai argumen ketiga 1',
        'INDEX tidak bisa mengambil angka',
      ],
      1,
      'Dengan judul ikut di range cari, `MATCH` menghasilkan 4. Isi keempat kolom Harga adalah 12000, harga Teh tarik. Range cari dan range ambil harus dimulai dari baris yang sama.',
    ),
    q(
      'ssm1-q5',
      'Sheet Stok2 mencatat pasangan Bogor dan KP-01 dua kali, dengan stok 8 lalu 3. Berapa hasil `SUMIFS` untuk pasangan itu, dan berapa hasil `INDEX` dengan `MATCH` perkalian syarat?',
      ['8 dan 8', '11 dan 8', '11 dan 11', '3 dan 8'],
      1,
      '`SUMIFS` menjumlah kedua baris menjadi 11, sedangkan `MATCH` berhenti di yang pertama sehingga `INDEX` mengambil 8. `COUNTIFS` menghasilkan 2, tanda pasangannya tidak unik dan arti datanya harus diputuskan lebih dulu.',
    ),
  ],
  practice: {
    id: 'spreadsheet-mahir/lookup',
    title: 'Praktik bab ini',
    items: [
      'Buat sheet master produk dan sheet transaksi, lalu isi harga dengan VLOOKUP dan FALSE() di argumen keempat, dan hitung jumlah kode tidak ketemu di bawahnya',
      'Buat tabel batas diskon atau golongan, isi kelasnya dengan approximate match, lalu uji satu di bawah, tepat di, dan satu di atas setiap batas',
      'Tulis ulang satu VLOOKUP-mu dengan INDEX dan MATCH, sisipkan kolom di tengah tabel, dan bandingkan kedua hasilnya',
      'Buat lookup dua arah harga per cabang dengan INDEX dan dua MATCH, lalu tukar urutan kolom cabangnya',
      'Bila aplikasimu punya XLOOKUP, ambil data terbaru dari sheet riwayat dengan search_mode -1',
      'Ambil satu lookup yang tidak ketemu di file-mu dan lacak penyebabnya dengan COUNTIF, LEN, ISNUMBER, dan ISTEXT sebelum mengubah rumusnya',
    ],
  },
});

const mengelolaData = defineChapter({
  slug: 'mengelola-data',
  number: 2,
  title: 'Mengelola dan Menjaga Data',
  summary:
    'Memakai fitur menu untuk mengelola dan menjaga data, yaitu sort dan filter yang tidak merusak baris, menemukan dan membuang duplikat, data validation, conditional formatting dengan rumus, freeze, group, dan protect, serta find and replace untuk membersihkan data massal.',
  objectives: [
    'Mengurutkan seluruh tabel dengan satu atau beberapa kunci tanpa memisahkan isi baris, dan membaca urutan angka, teks, dan spasi',
    'Menyaring data dan menjumlah hanya baris yang tampil dengan SUBTOTAL',
    'Menandai duplikat dengan COUNTIFS sebelum menghapusnya dengan menu masing-masing aplikasi',
    'Memasang dropdown, batas angka, dan rumus kustom sebagai data validation, dan memahami bahwa data tempelan tidak diperiksa',
    'Menulis aturan conditional formatting berupa rumus dengan referensi yang mewarnai seluruh baris dengan benar',
    'Memakai freeze, group, protect, dan find and replace dengan wildcard atau regular expression secara aman',
  ],
  prerequisites: [{ category: 'spreadsheet-mahir', chapter: 'lookup' }],
  stackVersions: [
    'Excel untuk Microsoft 365',
    'Google Sheets',
    'LibreOffice Calc 25.8',
    'LibreOffice Calc 24.2',
  ],
  // 2026-10-20: bab baru (plans/kategori-spreadsheet/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini, locale id-ID, hasil 25.8.7 dan 24.2.7 identik:
  //   - alat/kelola-uji.py menjalankan sort, filter, standard filter tanpa duplikat, validasi
  //     dengan Mark Invalid Data, dan find and replace lewat layanan UNO yang dipakai dialognya
  //   - alat/cf-uji.py mengekspor sheet berformat bersyarat ke PDF lalu membaca piksel per baris
  //   - kasus/buat-m2.py menghitung rumus penanda duplikat, validasi kustom, dan aturan warna
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - aturan =$F2>=50000 ikut mewarnai baris yang Total-nya teks 22000, karena teks dianggap
  //     lebih besar dari angka. AND(ISNUMBER($F2);...) memperbaikinya
  //   - validasi daftar menandai " Bogor" tetapi menerima bandung, karena Case Sensitive mati
  //   - standard filter No duplications menganggap bandung dan Bandung berbeda
  //   - mengganti titik pada teks angka 18.000 dengan kosong menjadikannya angka 18000
  //   - menu Data Duplicates ada di 25.8.7, tidak ada di 24.2.7 (dibaca dari menubar.xml)
  //   - proteksi sheet tidak menghalangi tulisan lewat API, jadi perilaku proteksi di antarmuka
  //     hanya dinyatakan dari dokumentasi ketiga aplikasi
  //
  // 2026-10-20: pass pendalaman memakai keluaran m2, m2-kelola, dan cf yang sudah ada, ditambah
  // langkah dari bantuan LibreOffice Validity, Conditional Formatting, Freeze, dan Protect
  reviewedAt: '2026-10-20',
  lessons: lessonsKelola,
  quiz: [
    q(
      'ssm2-q1',
      'Bu Rina memilih kolom Total saja lalu mengurutkannya dari besar ke kecil. Apa akibatnya?',
      [
        'Seluruh tabel ikut terurut dengan benar',
        'Hanya kolom Total yang pindah, sehingga setiap angka menempel ke transaksi yang salah',
        'Spreadsheet menolak mengurutkan satu kolom',
        'Kolom Total berubah menjadi teks',
      ],
      1,
      'Dalam percobaan, Kopi susu milik Ayu tercatat 22000 setelah sort range `F1:F11` saja, padahal aslinya 54000. Undo, lalu sort dari satu sel di dalam tabel supaya seluruh baris ikut pindah.',
    ),
    q(
      'ssm2-q2',
      'Setelah filter Cabang Bandung, `=SUM(F2:F11)` tetap 440000. Rumus mana yang menjumlah hanya baris yang tampil?',
      ['`=SUMIF(F2:F11;">0")`', '`=SUBTOTAL(9;F2:F11)`', '`=COUNTA(F2:F11)`', '`=SUM(F2:F11)/2`'],
      1,
      'Dokumentasi Microsoft dan Google menyebut `SUBTOTAL` selalu melewati baris yang tersaring. Hasilnya 153000. Bila ada baris yang disembunyikan dengan tangan, pakai kode 109.',
    ),
    q(
      'ssm2-q3',
      'Validasi daftar Bandung, Bogor, Depok dipasang pada kolom yang sudah berisi data. Kenapa sel yang salah tidak langsung ditandai?',
      [
        'Validasi rusak dan harus dipasang ulang',
        'Validasi hanya memeriksa isi yang diketik setelah aturan dipasang, jadi jalankan Circle Invalid Data atau Mark Invalid Data',
        'Validasi hanya berlaku di Google Sheets',
        'Data harus diurutkan dulu',
      ],
      1,
      'Dokumentasi Microsoft dan bantuan LibreOffice sama-sama menyebut data yang sudah ada, ditempel, atau diisi dengan fill tidak diperiksa. Penanda data tidak valid menemukannya. Dalam percobaan, satu lingkaran muncul di baris `" Bogor"`.',
    ),
    q(
      'ssm2-q4',
      'Aturan conditional formatting `=$F$2>=50000` dipasang pada `A2:H11` dan semua baris berwarna. Apa perbaikannya?',
      [
        'Ganti menjadi `=$F2>=50000`',
        'Ganti menjadi `=F$2>=50000`',
        'Ganti menjadi `=SUM(F2:F11)>=50000`',
        'Pindahkan aturan ke kolom F saja',
      ],
      0,
      'Dengan `$F$2`, setiap sel memeriksa F2 yang sama. Dengan `$F2`, kolom dikunci dan baris bergeser, sehingga setiap baris memeriksa Total-nya sendiri. Tambahkan `ISNUMBER` supaya teks angka tidak ikut menyala.',
    ),
    q(
      'ssm2-q5',
      'Kode KP-1 sampai KP-9 ingin diubah menjadi KP-01 sampai KP-09 dengan regular expression di LibreOffice atau Google Sheets, tanpa mengubah KP-10. Pola mana yang benar?',
      [
        'Cari `KP-(\\d)`, ganti `KP-0$1`',
        'Cari `^KP-(\\d)$`, ganti `KP-0$1`',
        'Cari `KP-*`, ganti `KP-0*`',
        'Cari `KP-?`, ganti `KP-0?`',
      ],
      1,
      '`^` dan `$` memastikan seluruh isi sel hanya berisi KP- dan satu digit. Tanpa `$`, KP-10 ikut cocok dan menjadi KP-010. Dalam percobaan, pola yang benar mengganti tujuh sel dan tidak menyentuh KP-10.',
    ),
  ],
  practice: {
    id: 'spreadsheet-mahir/mengelola-data',
    title: 'Praktik bab ini',
    items: [
      'Urutkan tabelmu dengan dua kunci, lalu pastikan total kolom angka sama sebelum dan sesudah sort',
      'Pasang filter, lalu bandingkan SUM dan SUBTOTAL dengan kode 9 dan 109 setelah satu baris disembunyikan dengan tangan',
      'Tandai baris duplikat dengan COUNTIFS kemunculan kedua, periksa, lalu hapus dengan menu aplikasimu',
      'Pasang dropdown dari range daftar, lalu jalankan penanda data tidak valid untuk data lama',
      'Buat tiga aturan conditional formatting berupa rumus, uji dulu sebagai rumus sel biasa, lalu atur urutannya',
      'Rapikan satu kolom kode dengan find and replace, Find All dulu, baru Replace All di range yang dipilih',
    ],
  },
});

const dynamicArray = defineChapter({
  slug: 'dynamic-array',
  number: 3,
  title: 'Dynamic Array dan Rumus Modern',
  summary:
    'Rumus yang menghasilkan banyak nilai sekaligus dan perbedaan besar cara ketiga aplikasi menampilkannya, lalu FILTER, SORT, SORTBY, UNIQUE, SEQUENCE dan fungsi penyusun array, LET, sampai LAMBDA, masing-masing dengan tabel ketersediaan per versi.',
  objectives: [
    'Menjelaskan perbedaan spill di Excel, pelebaran di Google Sheets, dan array formula di LibreOffice, dan memasukkan array formula di LibreOffice',
    'Mengambil baris dengan FILTER memakai syarat dan atau, dan menangani hasil kosong',
    'Mengurutkan dan mengambil daftar unik dengan SORT, SORTBY, dan UNIQUE, lalu membuat rekap yang menyusun dirinya sendiri',
    'Membentuk array dengan SEQUENCE, CHOOSECOLS, TAKE, DROP, VSTACK, HSTACK, TOCOL, dan TEXTSPLIT',
    'Menulis rumus panjang yang mudah dibaca dengan LET',
    'Memahami LAMBDA dan fungsi bernama di Excel dan Google Sheets, serta penggantinya di LibreOffice',
  ],
  prerequisites: [{ category: 'spreadsheet-mahir', chapter: 'mengelola-data' }],
  stackVersions: [
    'Excel untuk Microsoft 365',
    'Google Sheets',
    'LibreOffice Calc 25.8',
    'LibreOffice Calc 24.2',
  ],
  // 2026-10-20: bab baru (plans/kategori-spreadsheet/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini, locale id-ID, sintaks Excel A1. Kasus di
  // kasus/buat-m3.py, m3a.json sampai m3d.json. Hasil array dimasukkan sebagai array formula supaya
  // setiap elemen tercetak, dan rumus yang sama diketik biasa sebagai pembanding.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - 24.2.7 tidak mengenal satu pun fungsi di bab ini (#NAME?, FILTER #VALUE!). 25.8.7 mengenal
  //     FILTER sampai TEXTAFTER, sesuai catatan available since 24.8 dan 25.8 di bantuannya
  //   - LAMBDA Err:509 di kedua versi, MAP, BYROW, REDUCE #NAME? di 25.8.7. Sub-bab 3.6 memakai
  //     contoh dari dokumentasi Microsoft dan Google
  //   - rumus array yang diketik biasa hanya menampilkan nilai pertama. =F2:F11*2 dan
  //     =SUM(F2:F11*2) di luar baris data #VALUE!, SUMPRODUCT 788000
  //   - IFERROR di luar array formula tidak menghilangkan #N/A di sel kelebihan. Pola INDEX per
  //     sel dengan ROW()-1 berhasil. Materi semula menyarankan IFERROR, diperbaiki
  //   - FILTER tanpa hasil Err:533, FILTER dengan "bandung" tidak menemukan Bandung, FILTER dengan
  //     AND sebagai syarat Err:504
  //   - pass pendalaman 2026-10-20 (kasus m3e sampai m3g): =MAX(IF(B2:B11="Bandung";F2:F11)) yang
  //     diketik biasa memberi 90000 di baris Bandung dan 0 di baris lain, array formula 54000,
  //     identik di kedua versi. =COUNTA(UNIQUE(C2:C11)) di 24.2.7 memberi 1, bukan error.
  //     CHOOSEROWS 1;2;3 memberi hasil yang sama dengan TAKE 3
  reviewedAt: '2026-10-20',
  lessons: lessonsArray,
  quiz: [
    q(
      'ssm3-q1',
      'Di LibreOffice 25.8, `=SORT(C2:C11)` diketik di satu sel lalu Enter, dan yang muncul hanya Americano. Apa yang harus dilakukan?',
      [
        'Ganti SORT dengan SORTBY',
        'Pilih range hasil, ketik rumusnya, lalu tekan `Ctrl+Shift+Enter`',
        'Tambahkan `IFERROR` di luar rumus',
        'Tidak ada, LibreOffice memang hanya mengurutkan satu nilai',
      ],
      1,
      'LibreOffice menampilkan array lewat array formula. Tanpa itu, hanya nilai pertama yang tampil. Excel untuk Microsoft 365 menumpahkan hasilnya sendiri dengan Enter biasa.',
    ),
    q(
      'ssm3-q2',
      'Rumus mana yang mengambil menu transaksi Bogor atau Depok?',
      [
        '`=FILTER(C2:C11;(B2:B11="Bogor")*(B2:B11="Depok"))`',
        '`=FILTER(C2:C11;(B2:B11="Bogor")+(B2:B11="Depok"))`',
        '`=FILTER(C2:C11;AND(B2:B11="Bogor";B2:B11="Depok"))`',
        '`=FILTER(C2:C11;B2:B11="Bogor";B2:B11="Depok")`',
      ],
      1,
      'Menjumlahkan syarat berarti atau, dan hasilnya enam menu. Mengalikan berarti dan, yang tidak mungkin untuk dua cabang sekaligus. `AND` merangkum semuanya menjadi satu nilai, dan percobaan memberi `Err:504`. Argumen ketiga di Excel dan LibreOffice adalah nilai jika kosong, bukan syarat kedua.',
    ),
    q(
      'ssm3-q3',
      'Array formula `{=IFERROR(SORT(UNIQUE(B2:B11));"")}` dimasukkan di lima sel, padahal hanya ada tiga cabang. Apa yang tampil di dua sel terakhir?',
      ['Teks kosong', '`#N/A`', '0', 'Nama cabang terakhir diulang'],
      1,
      'Dalam percobaan, dua sel terakhir tetap `#N/A`, karena error itu berasal dari range yang lebih besar dari hasil, bukan dari rumus di dalam `IFERROR`. Untuk daftar yang panjangnya berubah, pakai rumus biasa per sel dengan `INDEX` dan `ROW()-1`.',
    ),
    q(
      'ssm3-q4',
      'Apa keuntungan utama `=LET(data;FILTER(F2:F11;B2:B11="Bandung");SUM(data)/ROWS(data))` dibanding menulis `FILTER` dua kali?',
      [
        'Hasilnya berbeda dan lebih akurat',
        'FILTER hanya ditulis dan dihitung sekali, dan rumusnya lebih mudah dibaca',
        'Rumusnya berjalan di LibreOffice 24.2',
        'LET otomatis menangani hasil kosong',
      ],
      1,
      'Hasilnya tetap 38250, sama dengan versi tanpa LET. Dokumentasi Microsoft dan bantuan Google menyebut nilai yang diberi nama dihitung sekali. LET belum ada di LibreOffice 24.2, dan tidak menangani hasil kosong dengan sendirinya.',
    ),
    q(
      'ssm3-q5',
      'Pemilik kedai ingin fungsi HARGAANGGOTA yang bisa dipakai juga oleh kasir yang memakai LibreOffice. Pilihan mana yang berjalan di ketiga aplikasi?',
      [
        'LAMBDA yang disimpan di Name Manager',
        'Named function di Google Sheets',
        'Sel bernama berisi persen diskon dan rumus biasa yang merujuknya',
        'MAP dengan LAMBDA',
      ],
      2,
      'LAMBDA, MAP, dan named function belum didukung LibreOffice. Dalam percobaan, LAMBDA menghasilkan `Err:509` dan MAP `#NAME?`. Sel bernama dan rumus biasa berjalan di semua versi ketiga aplikasi.',
    ),
  ],
  practice: {
    id: 'spreadsheet-mahir/dynamic-array',
    title: 'Praktik bab ini',
    items: [
      'Periksa versi aplikasimu dan catat fungsi mana dari bab ini yang tersedia di sana',
      'Masukkan SORT sebagai array formula di LibreOffice, atau ketik biasa di Excel 365, lalu bandingkan hasilnya dengan sort menu',
      'Buat sheet yang menampilkan semua transaksi satu cabang dengan FILTER dan sel isian nama cabang',
      'Buat rekap omzet per cabang dengan SUMIFS dan SORT UNIQUE, lalu pasang sel pemeriksa yang membandingkan totalnya',
      'Buat jadwal tujuh hari dengan SEQUENCE dan daftar tiga transaksi terbesar dengan TAKE dan SORT',
      'Tulis ulang satu rumus panjangmu dengan LET dan nama yang jelas, lalu pastikan hasilnya sama',
    ],
  },
});

const pivotGrafikLaporan = defineChapter({
  slug: 'pivot-grafik-laporan',
  number: 4,
  title: 'PivotTable, Grafik, dan Laporan',
  summary:
    'Mengubah tabel transaksi menjadi laporan. Konsep dan pembuatan PivotTable, rangkuman, refresh, GETPIVOTDATA, pengelompokan dan persen, memilih dan merapikan grafik, laporan yang tercetak rapi dan PDF, sampai bekerja bersama di satu file.',
  objectives: [
    'Menerjemahkan pertanyaan rekap menjadi susunan Rows, Columns, Values, dan Filters',
    'Membuat PivotTable, mengganti rangkumannya, memperbaruinya, dan mengambil angkanya dengan GETPIVOTDATA',
    'Mengelompokkan tanggal menjadi bulan dan menampilkan nilai sebagai persen dari total keseluruhan atau total baris',
    'Memilih jenis grafik berdasarkan pertanyaan dan syarat setiap jenis',
    'Membuat grafik yang terhubung dengan selnya dan bisa dibaca tanpa penjelasan',
    'Menyiapkan laporan cetak dengan print area, baris yang diulang, dan ekspor PDF',
    'Membagikan file dengan hak akses yang tepat dan melacak perubahan',
  ],
  prerequisites: [{ category: 'spreadsheet-mahir', chapter: 'dynamic-array' }],
  stackVersions: [
    'Excel untuk Microsoft 365',
    'Google Sheets',
    'LibreOffice Calc 25.8',
    'LibreOffice Calc 24.2',
  ],
  // 2026-10-20: bab baru (plans/kategori-spreadsheet/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini, locale id-ID, antarmuka Inggris. Pivot dibuat lewat
  // layanan DataPilot (alat/pivot-uji.py dan pivot-uji-b.py), cetak dibuktikan dari PDF
  // (cetak-uji.py dan cetak-uji-freeze.py), grafik dari data grafik itu sendiri (grafik-uji.py).
  // 25.8.7 dan 24.2.7 memberi hasil yang sama persis. Fitur berbagi dan co-authoring hanya dari
  // dokumentasi, karena butuh akun dan layanan daring.
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - pivot tidak berubah saat F2 diubah sampai refresh. Baris yang diketik di bawah range
  //     sumber A1:F11 tidak ikut walau sudah refresh. Range A1:F500 memunculkan item (empty)
  //   - pivot menggabung bandung ke Bandung, tetapi " Bogor" dengan spasi menjadi item sendiri
  //   - grafik langsung mengikuti perubahan sel tanpa refresh
  //   - freeze baris 1 tidak membuat judul kolom tercetak di halaman 2 dan 3
  //   - dokumentasi Microsoft menyebut Auto Refresh pivot untuk peserta Microsoft 365 Insider,
  //     jadi materi tidak menulis bahwa Excel selalu harus di-refresh
  //   - pass pendalaman 2026-10-20 menambah % of column, pengelompokan Total per 25000 (4, 4, 1, 1),
  //     dan grafik dua seri Agustus dan September, semuanya dijalankan di kedua versi
  reviewedAt: '2026-10-20',
  lessons: lessonsPivot,
  quiz: [
    q(
      'ssm4-q1',
      'Pemilik kedai bertanya omzet setiap cabang dipecah per kategori. Susunan pivot mana yang tepat?',
      [
        'Kategori di Values, Cabang di Filters',
        'Cabang di Rows, Kategori di Columns, jumlah Total di Values',
        'Total di Rows, Cabang di Columns',
        'Cabang dan Kategori di Values',
      ],
      1,
      'Kata setiap dan per menunjuk pengelompok, yaitu Rows dan Columns. Yang diukur, omzet, masuk Values sebagai jumlah Total. Hasilnya Bandung Kopi 153000, Bogor Kopi 44000, Makanan 20000, Teh 48000, dan seterusnya.',
    ),
    q(
      'ssm4-q2',
      'Di LibreOffice, sel F2 diubah dari 54000 menjadi 64000, tetapi total Bandung di pivot tetap 153000. Kenapa?',
      [
        'Pivot salah menghitung',
        'Pivot belum di-refresh, dan setelah Data, Pivot Table, Refresh angkanya menjadi 163000',
        'F2 berada di luar range sumber',
        'Pivot hanya membaca angka saat file dibuka',
      ],
      1,
      'Dalam percobaan, pivot baru berubah setelah refresh, menjadi Bandung 163000 dan total 404000. Google Sheets memperbarui pivot sendiri, dan Excel punya Auto Refresh yang saat ini baru untuk peserta Microsoft 365 Insider.',
    ),
    q(
      'ssm4-q3',
      'Di Bogor, kopi 44000, makanan 20000, dan teh 48000. Tampilan persen mana yang memperlihatkan bahwa teh menyumbang 42,86 persen omzet Bogor?',
      ['% of total', '% of row', '% of column', 'Normal'],
      1,
      '% of row membagi setiap angka dengan total barisnya, 48000 dibagi 112000. % of total membaginya dengan total keseluruhan 394000, sehingga menjawab pertanyaan yang berbeda.',
    ),
    q(
      'ssm4-q4',
      'Grafik mana yang paling tepat untuk menunjukkan apakah omzet naik atau turun dari hari ke hari?',
      ['Pai', 'Garis', 'Scatter', 'Kolom bertumpuk 100 persen'],
      1,
      'Dokumentasi Microsoft dan Google sama-sama menyebut grafik garis untuk tren dari waktu ke waktu. Pai untuk porsi dari keseluruhan, dan tren tidak terbaca dari irisannya.',
    ),
    q(
      'ssm4-q5',
      'Laporan 120 baris di LibreOffice dicetak tiga halaman, dan baris judul sudah di-freeze. Di halaman berapa saja judul kolom tercetak?',
      [
        'Di ketiga halaman',
        'Hanya di halaman pertama',
        'Tidak di halaman mana pun',
        'Di halaman pertama dan terakhir',
      ],
      1,
      'Dalam percobaan, freeze tidak ikut tercetak, dan judul kolom hanya muncul di halaman pertama. Supaya muncul di ketiga halaman, isi Rows to repeat lewat Format, Print Ranges, Edit.',
    ),
  ],
  practice: {
    id: 'spreadsheet-mahir/pivot-grafik-laporan',
    title: 'Praktik bab ini',
    items: [
      'Buat pivot omzet per cabang dari data transaksimu, lalu cocokkan totalnya dengan SUMIFS',
      'Ganti rangkuman pivot ke hitung dan rata-rata, lalu atur format angkanya',
      'Ubah satu angka di data sumber, amati pivotnya, lalu refresh',
      'Kelompokkan tanggal per bulan dan tampilkan porsi setiap cabang sebagai persen',
      'Buat grafik kolom dengan judul lengkap dari rekap rumus, lalu ubah satu sel dan amati grafiknya',
      'Atur print area dan baris yang diulang, ekspor ke PDF, lalu periksa setiap halaman',
      'Tulis aturan hak akses untuk setiap orang di timmu dan pilih satu file induk',
    ],
  },
});

export const spreadsheetMahir = defineCategory({
  slug: 'spreadsheet-mahir',
  track: 'spreadsheet',
  order: 2,
  title: 'Spreadsheet Mahir',
  tagline: 'Dari lookup sampai laporan yang siap dibagikan',
  description:
    'Lanjutan Spreadsheet Dasar untuk pembaca yang sudah lancar menulis rumus dan rekap bersyarat. Lookup dari VLOOKUP sampai XLOOKUP, menjaga data dengan validasi dan conditional formatting, dynamic array dan rumus modern, sampai PivotTable, grafik, dan laporan. Setiap perbedaan Excel, Google Sheets, dan LibreOffice Calc ditulis terang-terangan, termasuk fungsi yang belum ada di versi lama, dan setiap hasil sel dihitung sungguhan.',
  chapters: [lookup, mengelolaData, dynamicArray, pivotGrafikLaporan],
});
