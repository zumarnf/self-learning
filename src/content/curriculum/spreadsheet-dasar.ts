import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsFondasi } from './spreadsheet-dasar/fondasi/lessons';
import { lessons as lessonsLogika } from './spreadsheet-dasar/logika-rekap/lessons';
import { lessons as lessonsRumus } from './spreadsheet-dasar/rumus-referensi/lessons';
import { lessons as lessonsTeks } from './spreadsheet-dasar/teks-tanggal/lessons';

/**
 * Spreadsheet Dasar — the first category of the Spreadsheet track.
 *
 * Written for a reader who has never opened a spreadsheet and may never program. Excel, Google
 * Sheets, and LibreOffice Calc are taught side by side: formulas are written once, and every place
 * the three applications differ is called out in a table rather than in a separate chapter.
 *
 * Formulas use English function names and `;` as the argument separator, the form all three
 * applications use with Indonesian regional settings. Lesson 1.3 teaches how to switch.
 *
 * Every cell result was computed in LibreOffice Calc 25.8.7 (container uji-lo:25.8) and 24.2.7
 * with the id-ID locale, by plans/kategori-spreadsheet/alat/hitung.py. Excel and Google Sheets are
 * not available on the machine the material was written on, so their behaviour is stated only
 * from their official documentation, and the lessons say so where it matters.
 */

const fondasi = defineChapter({
  slug: 'fondasi-spreadsheet',
  number: 1,
  title: 'Fondasi Spreadsheet',
  summary:
    'Apa yang sebenarnya tersimpan di sebuah sel sebelum rumus apa pun diajarkan, dari alamat sel dan jenis data, pengaturan regional yang menentukan koma atau titik koma, format angka, sampai format file dan bentuk tabel yang bisa dihitung.',
  objectives: [
    'Mengenali bagian layar dan menulis alamat sel serta range di Excel, Google Sheets, dan LibreOffice Calc',
    'Memastikan jenis isi sel, termasuk menyimpan nomor telepon dan NIK sebagai teks',
    'Menentukan pemisah argumen yang dipakai aplikasimu dan menulis angka serta tanggal yang aman di pengaturan apa pun',
    'Memakai dan menulis kode format tanpa membuat tampilan berbeda dari nilai yang dihitung',
    'Berpindah, memilih, dan mengisi data dengan shortcut serta fill handle, termasuk shortcut yang artinya berbeda antar aplikasi',
    'Memilih format file yang tepat dan membuka CSV tanpa kehilangan nol di depan',
    'Menyusun tabel data memanjang yang bisa dijumlah, diurutkan, dan diringkas',
  ],
  prerequisites: [],
  stackVersions: [
    'Excel untuk Microsoft 365',
    'Google Sheets',
    'LibreOffice Calc 25.8',
    'LibreOffice Calc 24.2',
  ],
  // 2026-10-19: bab baru, bab pertama jalur Spreadsheet (plans/kategori-spreadsheet/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini, dengan locale id-ID kecuali disebut lain:
  //   - semua hasil sel lewat hitung.py di LibreOffice 25.8.7 dan 24.2.7, hasil keduanya
  //     identik. Kasus di plans/kategori-spreadsheet/kasus/d1-*.json, keluaran di keluaran/
  //   - tanda ### dibuktikan lewat ekspor PDF dan pdftotext (render-uji.py), karena tanda itu
  //     hanya digambar di layar dan tidak tersimpan di sel
  //   - CSV disimpan dan dibuka ulang dua kali, dengan pilihan bawaan dan dengan kolom Telepon
  //     bertipe Text (csv-uji.py). Isi persis file CSV di materi adalah keluaran aslinya
  //   - rumus yang diketik di locale id-ID dibaca dari dalam XLSX dan ODS, lalu dibuka di locale
  //     en-US (simpan-uji.py)
  //   - file berisi XLOOKUP dibuat di 25.8.7 lalu dibuka di 24.2.7 (kompat-uji.py)
  //   - shortcut LibreOffice dibaca dari tabel shortcut bawaan main.xcd kedua versi dengan parser
  //     XML (shortcut-lo.py), selain dari halaman bantuannya
  //
  // EMPAT HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - Rp 15.000,- terbaca minus 15000, tampil (Rp15.000,00)
  //   - TRUE yang diketik menjadi teks di locale id-ID, sedangkan BENAR menjadi nilai logika
  //   - dokumen LibreOffice baru membedakan huruf besar kecil saat membandingkan teks
  //   - XLSX berisi XLOOKUP tampak benar di 24.2 sampai dihitung ulang, lalu #NAME?
  //
  // DUA KESALAHAN PENULIS YANG TERTANGKAP SAAT MENGHITUNG, sebelum sampai ke pembaca:
  //   - =ROUND(B1*1.1,0) di locale id-ID menghasilkan #NAME?, bukan Err:509 seperti dugaan
  //   - studi kasus 1.3 awalnya menyebut rumus rusak saat file dibuka di locale lain. Isi XLSX
  //     membuktikan rumus tersimpan tanpa bergantung locale, lalu studi kasusnya ditulis ulang
  reviewedAt: '2026-10-19',
  lessons: lessonsFondasi,
  quiz: [
    q(
      'ssd1-q1',
      'Di LibreOffice Calc berpengaturan Indonesia, Dimas menyalin rumus `=SUM(1,2)` dari tutorial berbahasa Inggris. Apa yang tampil di sel?',
      ['3', '`Err:508`', '1,2', '`#NAME?`'],
      2,
      'Dengan pengaturan Indonesia, koma adalah tanda desimal, sehingga `1,2` dibaca sebagai satu angka, yaitu satu koma dua. `SUM` dari satu angka adalah angka itu sendiri. Tidak ada pesan error sama sekali, dan itulah yang membuatnya berbahaya. Rumus yang benar untuk pengaturan Indonesia adalah `=SUM(1;2)`.',
    ),
    q(
      'ssd1-q2',
      'Kolom Harga berisi angka 18000, teks `15000 rupiah`, dan angka 22000. Apa hasil `SUM` untuk ketiga sel itu?',
      ['55000', '40000, karena teks dilewati', '`#VALUE!`', '0'],
      1,
      '`SUM` melewati sel berisi teks tanpa memunculkan pesan apa pun, sehingga yang dijumlahkan hanya 18000 dan 22000. Tanda yang bisa kamu periksa adalah selisih `COUNT` dan `COUNTA`, yang di sini menghasilkan 2 dan 3. Perbaikannya, tulis satuan di judul kolom dan isi sel dengan angka saja.',
    ),
    q(
      'ssd1-q3',
      'Sel A1 dan B1 masing-masing berisi 2,4 dan diberi format `0`, sehingga tampil 2. Sel C1 berisi `=A1+B1` dengan format yang sama. Apa yang tampil di C1?',
      ['4', '5', '4,8', '`###`'],
      1,
      'Rumus menghitung nilai sebenarnya, yaitu 2,4 ditambah 2,4 sama dengan 4,8. Format `0` lalu menampilkan 4,8 sebagai 5. Rumusnya benar, hanya tampilannya yang menyesatkan. Tampilkan desimalnya, atau bulatkan nilainya dengan `ROUND` bila aturannya memang membulatkan.',
    ),
    q(
      'ssd1-q4',
      'File XLSX berisi `XLOOKUP` dibuat di LibreOffice 25.8 lalu dibuka rekanmu di LibreOffice 24.2, yang belum mengenal fungsi itu. Apa yang terjadi?',
      [
        'File gagal dibuka',
        'Sel langsung menampilkan `#NAME?`',
        'Sel menampilkan hasil yang tersimpan dan tampak benar, lalu berubah menjadi `#NAME?` setelah dihitung ulang',
        'LibreOffice 24.2 menghitung XLOOKUP dengan benar',
      ],
      2,
      'File XLSX menyimpan hasil terakhir setiap rumus, dan perhitungan ulang file Excel saat dibuka bisa ditunda. Dalam percobaan, sel menampilkan 15000 saat dibuka, lalu `#NAME?` setelah dihitung ulang, dengan rumus terbaca `_xlfn.xlookup`. File ODS yang sama langsung menampilkan `#NAME?`.',
    ),
    q(
      'ssd1-q5',
      'Nomor telepon pelanggan sudah telanjur diketik sebagai angka sehingga nol di depannya hilang. Apa yang terjadi bila format kolomnya sekarang diubah menjadi Text?',
      [
        'Nol di depan kembali',
        'Isinya menjadi teks dan nolnya kembali setelah file disimpan',
        'Tidak ada yang berubah pada angka yang sudah ada, dan nol yang hilang tidak tersimpan di mana pun',
        'Isi sel menjadi kosong',
      ],
      2,
      'Bantuan LibreOffice menyebut angka yang sudah diketik tidak ikut berubah menjadi teks saat format diganti, hanya angka yang diketik sesudahnya. Nol di depan dibuang saat `Enter` ditekan pertama kali, jadi tidak bisa dikembalikan dengan format. Untuk data baru, format kolomnya sebagai Text sebelum mengetik.',
    ),
  ],
  practice: {
    id: 'spreadsheet-dasar/fondasi-spreadsheet',
    title: 'Praktik bab ini',
    items: [
      'Lakukan tes `=SUM(1;2)` di aplikasimu, lalu catat pemisah argumen yang dipakainya',
      'Ketik lima isi dari tabel sub-bab 1.2 dan periksa jenisnya dengan `ISNUMBER` dan `ISTEXT`',
      'Buat daftar lima pelanggan dengan kolom Telepon yang diformat Text sebelum diisi, lalu pastikan nol di depannya utuh',
      'Beri format `"Rp"#.##0` dan `"KP-"000` pada dua kolom angka, lalu periksa nilai aslinya di formula bar',
      'Simpan file latihanmu sebagai CSV, buka lagi lewat dialog impor dengan kolom Telepon bertipe Text, dan bandingkan dengan membukanya biasa',
      'Susun ulang satu tabel berantakan yang kamu punya menjadi tabel memanjang mengikuti tujuh aturan di sub-bab 1.7',
    ],
  },
});

const rumusReferensi = defineChapter({
  slug: 'rumus-dan-referensi',
  number: 2,
  title: 'Rumus dan Referensi',
  summary:
    'Menulis rumus yang benar sejak pertama kali, dari operator dan urutan pengerjaannya, fungsi rekap, referensi relatif dan absolut, referensi ke sheet dan file lain, nama dan tabel, pembulatan, sampai membaca setiap nilai error.',
  objectives: [
    'Menulis rumus dengan operator hitung, perbandingan, dan teks, dan memakai tanda kurung saat urutan pengerjaannya penting',
    'Memakai SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, dan COUNTBLANK, dan menjelaskan pengaruh sel kosong, nol, dan teks',
    'Memilih referensi relatif, absolut, atau campuran, dan memeriksa rumus hasil salinan',
    'Merujuk sheet lain dan file lain di ketiga aplikasi, termasuk dua sintaks referensi LibreOffice',
    'Memberi nama pada sel dan range, dan merujuk kolom tabel dengan NamaTabel[NamaKolom]',
    'Membulatkan dengan fungsi yang arahnya tepat, termasuk ke kelipatan 500 rupiah',
    'Membaca tujuh nilai error standar dan kode Err LibreOffice, lalu menelusurinya ke sel sumbernya',
  ],
  prerequisites: [{ category: 'spreadsheet-dasar', chapter: 'fondasi-spreadsheet' }],
  stackVersions: [
    'Excel untuk Microsoft 365',
    'Google Sheets',
    'LibreOffice Calc 25.8',
    'LibreOffice Calc 24.2',
  ],
  // 2026-10-19: bab baru (plans/kategori-spreadsheet/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini, locale id-ID, hasil 25.8.7 dan 24.2.7 identik:
  //   - semua hasil sel lewat hitung.py, kasus di kasus/d2-*.json, keluaran di keluaran/d2-*
  //   - rumus hasil fill handle dibaca ulang untuk membuktikan alamat yang bergeser
  //   - kedua sintaks referensi LibreOffice, Calc A1 (grammar 0) dan Excel A1 (grammar 1)
  //   - ganti nama sheet, hapus sheet, hapus kolom, sisip baris lewat operasi UNO
  //   - referensi ke file lain dengan file Harga Menu.ods sungguhan (eksternal-uji.py)
  //   - named range dan database range dengan structured reference
  //   - ERROR.TYPE untuk tujuh nilai error standar
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - =Data!A1 menghasilkan #NAME? di sintaks bawaan LibreOffice. Tanda seru adalah operator
  //     irisan di Calc A1. Seluruh kategori menulis bentuk Excel dan 2.4 mengajarkan keduanya
  //   - structured reference di LibreOffice butuh ; di dalam rujukan rinci, dan [@Kolom] #NAME?
  //   - database range LibreOffice TIDAK membesar saat diketik di bawahnya, hanya saat baris
  //     disisipkan di dalam range. Studi kasus 2.5 semula menulis sebaliknya, lalu diperbaiki
  //   - =SUM("5";1) menghasilkan #VALUE! di LibreOffice. Tidak dipakai di materi
  //
  // 2026-10-20: revisi kecil saat menyusun cheatsheet. Tabel 2.1 menulis =100+10% berhasil 100,1,
  // padahal keluaran d2-21 di kedua versi menampilkan 10010,00% karena format persen ikut
  // terpasang. Nilainya tetap 100,1, tampilannya kini ditulis apa adanya.
  //
  // 2026-10-20: pass pendalaman, bagian Coba sendiri di 2.2, 2.3, 2.5, 2.6 (kasus d2e, d2f).
  // Temuan baru: =SUM(B2:B5*C2:C5) yang diketik biasa di baris 4 memberi 60000, bukan 188000.
  reviewedAt: '2026-10-20',
  lessons: lessonsRumus,
  quiz: [
    q(
      'ssd2-q1',
      'Harga kopi susu 18000 ada di B2, diskon 10% di C2, dan biaya kemasan 2000 di D2. Rumus mana yang menghasilkan harga anggota 18200?',
      ['`=B2*1-C2+D2`', '`=B2-C2+D2`', '`=B2*(1-C2)+D2`', '`=B2*1-C2*D2`'],
      2,
      'Tanda kurung membuat `1-C2` dihitung dulu menjadi 0,9, lalu dikalikan harga menjadi 16200, lalu ditambah kemasan menjadi 18200. Rumus pertama mengurangkan angka 0,1, bukan 10 persen dari harga, sehingga hasilnya 19.999,9.',
    ),
    q(
      'ssd2-q2',
      'Kolom gelas terjual berisi 42, 38, sel kosong, 0, teks libur, 55, dan 61. Berapa hasil `=AVERAGE(B2:B8)`?',
      ['28', '32,67', '39,2', '49'],
      2,
      '`AVERAGE` hanya memakai sel berisi angka. Sel kosong dan teks dilewati, sedangkan 0 ikut dihitung. Jadi 196 dibagi 5, yaitu 39,2. Rata-rata per hari kalender butuh `=SUM(B2:B8)/7`, yaitu 28.',
    ),
    q(
      'ssd2-q3',
      'Rumus `=B2*(1-E2)` di C2 diseret sampai C5. E2 berisi 10% dan E3 sampai E5 kosong. Apa yang terjadi pada C3 sampai C5?',
      [
        'Muncul error `#REF!`',
        'Ketiganya mendapat diskon 10%',
        'Ketiganya sama dengan harga biasa karena membaca E3 sampai E5 yang kosong',
        'Ketiganya bernilai nol',
      ],
      2,
      'Referensi relatif ikut bergeser, sehingga C3 membaca E3 dan seterusnya. Sel kosong dianggap nol, sehingga `1-E3` bernilai 1 dan harga tidak berubah. Tidak ada error karena rumusnya sah. Perbaikannya `=B2*(1-$E$2)`.',
    ),
    q(
      'ssd2-q4',
      'Di LibreOffice dengan pengaturan bawaan, rumus `=Penjualan!F8` menghasilkan `#NAME?`. Apa penyebabnya?',
      [
        'Sheet Penjualan tidak ada',
        'Sintaks bawaan LibreOffice adalah Calc A1, yang menulis `$Penjualan.F8`',
        'Sel F8 kosong',
        'LibreOffice tidak bisa merujuk sheet lain',
      ],
      1,
      'Bantuan opsi Formula LibreOffice menyebut Calc A1 sebagai bawaan, dengan contoh `=$Sheet2.C4`. Di sintaks itu tanda seru adalah operator irisan. Tulis `=$Penjualan.F8`, atau ganti sintaks ke Excel A1 di Tools, Options, LibreOffice Calc, Formula.',
    ),
    q(
      'ssd2-q5',
      'Harga baru hasil kenaikan 7 persen adalah 19260, dan aturannya harga harus naik ke kelipatan 500. Fungsi mana yang tepat?',
      ['`=ROUND(19260;0)`', '`=ROUND(19260;-2)`', '`=FLOOR(19260;500)`', '`=CEILING(19260;500)`'],
      3,
      '`CEILING` selalu naik ke kelipatan berikutnya, sehingga 19260 menjadi 19500. `ROUND` dengan digit 0 hanya membuang desimal, `ROUND` dengan digit -2 membulatkan ke ratusan terdekat, dan `FLOOR` turun ke 19000.',
    ),
  ],
  practice: {
    id: 'spreadsheet-dasar/rumus-dan-referensi',
    title: 'Praktik bab ini',
    items: [
      'Tulis rumus harga anggota dengan diskon dan biaya kemasan, lalu uji dengan angka yang jawabannya kamu hitung di kepala',
      'Hitung SUM, AVERAGE, COUNT, COUNTA, dan COUNTBLANK untuk data seminggu yang berisi sel kosong, nol, dan teks',
      'Buat tabel harga katering dua arah dengan satu rumus berreferensi campuran, lalu periksa rumus di sel pojok kanan bawah',
      'Rujuk sel di sheet lain dengan mengklik, lalu bandingkan bentuk rumusnya di aplikasimu dengan bentuk di materi',
      'Beri nama sel diskon dan biaya kemasan, lalu tulis ulang rumus harga anggota memakai nama itu',
      'Buat sengaja tujuh nilai error standar, lalu periksa nomornya dengan ERROR.TYPE',
    ],
  },
});

const logikaRekap = defineChapter({
  slug: 'logika-dan-rekap',
  number: 3,
  title: 'Logika dan Rekap Bersyarat',
  summary:
    'Membuat spreadsheet mengambil keputusan dan merangkum data menurut syarat, dari IF, AND, OR, IFS, dan SWITCH, penanganan error yang disengaja, sampai COUNTIFS, SUMIFS, dan SUMPRODUCT untuk laporan per cabang dan per kategori.',
  objectives: [
    'Menulis IF dan IF bertingkat dengan urutan syarat yang benar, dan mengujinya tepat di batas',
    'Menggabungkan syarat dengan AND, OR, NOT, dan XOR, lalu memilih banyak kemungkinan dengan IFS dan SWITCH',
    'Menangani error dengan IFERROR dan IFNA hanya untuk penyebab yang diketahui, dan memeriksa isi sel dengan fungsi IS',
    'Menghitung baris bersyarat dengan COUNTIF dan COUNTIFS, termasuk kriteria dari sel, wildcard, dan tanggal',
    'Menjumlah, merata-rata, dan mencari nilai terbesar atau terkecil bersyarat dengan urutan argumen yang benar',
    'Memakai SUMPRODUCT untuk syarat atau dan rata-rata tertimbang, dan memeriksanya dengan cara kedua',
  ],
  prerequisites: [{ category: 'spreadsheet-dasar', chapter: 'rumus-dan-referensi' }],
  stackVersions: [
    'Excel untuk Microsoft 365',
    'Google Sheets',
    'LibreOffice Calc 25.8',
    'LibreOffice Calc 24.2',
  ],
  // 2026-10-19: bab baru (plans/kategori-spreadsheet/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini, locale id-ID, sintaks Excel A1, hasil 25.8.7 dan
  // 24.2.7 identik. Lima belas transaksi di kasus/data-bab3.json, kasus di kasus/d3*.json:
  //   - setiap rumus yang dikutip di materi, termasuk studi kasus dan blok error
  //   - laporan dua arah cabang kali kategori dengan satu SUMIFS dan referensi campuran
  //   - pemeriksa total: jumlah per cabang dan per kategori sama dengan 667000
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - COUNTIF dengan "bogor" tetap menghitung Bogor, tetapi perbandingan = di SUMPRODUCT dan IF
  //     membedakan huruf besar kecil di dokumen LibreOffice baru
  //   - COUNTIFS, SUMIFS, AVERAGEIFS, MAXIFS dengan range beda ukuran menghasilkan Err:502 di
  //     LibreOffice. Materi semula menulis #VALUE! untuk COUNTIFS, diperbaiki setelah dihitung
  //   - SUMIF dengan range jumlah lebih pendek tetap 261000, sesuai dokumentasi Microsoft
  //   - SUMIFS dengan urutan argumen gaya SUMIF menghasilkan Err:504
  //
  // 2026-10-20: pass pendalaman, langkah demi langkah dan Coba sendiri di keenam sub-bab, 50 rumus
  // baru di kasus d3e, identik di kedua versi. =IF(B2="bandung";...) memberi tidak, sesuai opsi
  // Case sensitive yang sudah dibahas di 3.1
  reviewedAt: '2026-10-20',
  lessons: lessonsLogika,
  quiz: [
    q(
      'ssd3-q1',
      'Aturan kelas transaksi adalah Emas untuk 60.000 ke atas, Perak untuk 40.000 ke atas, dan Perunggu untuk sisanya. Apa hasil `=IF(G7>=40000;"Perak";IF(G7>=60000;"Emas";"Perunggu"))` untuk total 90.000?',
      ['Emas', 'Perak', 'Perunggu', '`#N/A`'],
      1,
      'Syarat pertama, 40.000 ke atas, sudah benar untuk 90.000, sehingga IF berhenti dan menulis Perak. Syarat Emas tidak pernah diperiksa. Untuk batas angka, urutkan syarat dari batas tertinggi ke bawah, atau dari terendah ke atas.',
    ),
    q(
      'ssd3-q2',
      'Rumus `=IFS(G5>=60000;"Emas";G5>=40000;"Perak")` dipakai untuk total 18.000. Apa hasilnya, dan bagaimana memperbaikinya?',
      [
        'Perunggu, karena IFS otomatis memilih sisanya',
        '`#N/A`, tambahkan `TRUE();"Perunggu"` di akhir',
        'Kosong, tambahkan argumen `""`',
        '`#VALUE!`, ganti dengan SWITCH',
      ],
      1,
      'IFS tidak punya argumen untuk selain itu. Bila tidak ada syarat yang benar, dokumentasi Microsoft dan Google menyebut hasilnya `#N/A`. `TRUE()` sebagai syarat terakhir selalu benar, sehingga menjadi hasil untuk semua sisanya.',
    ),
    q(
      'ssd3-q3',
      'Sebuah laporan membungkus semua rumus dengan `IFERROR(...;0)`. Total cabang Bogor tampil 0 padahal cabang itu ramai. Apa yang paling mungkin terjadi?',
      [
        'Cabang Bogor memang tidak berjualan',
        'Ada error sungguhan, misalnya salah ketik nama fungsi, yang ikut tertelan menjadi 0',
        'IFERROR selalu menghasilkan 0',
        'Data Bogor tersimpan di sheet lain',
      ],
      1,
      'IFERROR menangkap ketujuh jenis error, termasuk `#NAME?` dari salah ketik. Microsoft menegaskan `#NAME?` harus diperbaiki, bukan disembunyikan. Lepas pembungkusnya untuk melihat error aslinya, dan pakai penangan error hanya untuk penyebab yang sudah diketahui.',
    ),
    q(
      'ssd3-q4',
      'Mana rumus yang benar untuk menjumlah kolom Total `G2:G16` dari transaksi anggota di cabang Bogor?',
      [
        '`=SUMIFS(B2:B16;"Bogor";H2:H16;"Ya";G2:G16)`',
        '`=SUMIF(B2:B16;"Bogor";H2:H16;"Ya")`',
        '`=SUMIFS(G2:G16;B2:B16;"Bogor";H2:H16;"Ya")`',
        '`=SUMIFS(G2:G16;"Bogor";B2:B16;"Ya";H2:H16)`',
      ],
      2,
      'SUMIFS menaruh range yang dijumlah di depan, lalu pasangan range kriteria dan kriteria. Microsoft menyebut perbedaan urutan ini dengan SUMIF sebagai sumber masalah yang umum. Hasilnya 177000.',
    ),
    q(
      'ssd3-q5',
      'Kenapa `=SUMIFS(G2:G16;B2:B16;"Bogor";B2:B16;"Depok")` menghasilkan 0, dan apa penggantinya untuk omzet Bogor atau Depok?',
      [
        'Karena kriteria tidak boleh berulang. Ganti dengan COUNTIFS',
        'Karena semua kriteria SUMIFS harus benar bersamaan. Pakai `=SUMPRODUCT(((B2:B16="Bogor")+(B2:B16="Depok"))*G2:G16)`',
        'Karena huruf besar kecil. Tulis bogor dan depok',
        'Karena range jumlahnya salah. Pindahkan `G2:G16` ke akhir',
      ],
      1,
      'Satu transaksi tidak mungkin di Bogor dan Depok sekaligus, sehingga tidak ada baris yang memenuhi kedua kriteria. Di SUMPRODUCT, menjumlahkan perbandingan berarti atau, sehingga hasilnya 386000, sama dengan dua SUMIF yang dijumlahkan.',
    ),
  ],
  practice: {
    id: 'spreadsheet-dasar/logika-dan-rekap',
    title: 'Praktik bab ini',
    items: [
      'Beri label Emas, Perak, dan Perunggu pada transaksimu dengan IF bertingkat dan dengan IFS, lalu uji tepat di setiap batas',
      'Tulis aturan promo dengan AND dan OR, lalu bacakan rumusnya sebagai kalimat dan cocokkan dengan aturannya',
      'Ganti satu IFERROR di file-mu dengan IF yang memeriksa penyebabnya, dan beri pesan yang menyebut penyebab itu',
      'Hitung transaksi per cabang dengan COUNTIF yang kriterianya dari sel, lalu pastikan totalnya sama dengan banyaknya baris',
      'Buat laporan omzet cabang kali kategori dengan satu SUMIFS berreferensi campuran',
      'Hitung rata-rata harga tertimbang dengan SUMPRODUCT, lalu bandingkan dengan AVERAGE biasa',
    ],
  },
});

const teksTanggal = defineChapter({
  slug: 'teks-dan-tanggal',
  number: 4,
  title: 'Teks dan Tanggal',
  summary:
    'Mengolah dua jenis data yang paling sering berantakan, yaitu teks dan tanggal. Memotong, membersihkan, dan menggabung teks, mengubah teks kembali menjadi angka dan tanggal, memahami tanggal dan jam sebagai angka, sampai menghitung bulan, masa kerja, dan hari kerja.',
  objectives: [
    'Memotong teks dengan LEFT, MID, dan RIGHT, dan mencari posisi pemisah dengan FIND dan SEARCH',
    'Membersihkan spasi, karakter tak terlihat, dan huruf besar kecil, termasuk spasi tak terputus yang tidak tersentuh TRIM',
    'Menyambung teks dengan &, CONCAT, dan TEXTJOIN, dan menampilkan angka serta tanggal di dalam kalimat dengan TEXT',
    'Mengenali angka dan tanggal yang tersimpan sebagai teks, lalu mengubahnya dengan VALUE, NUMBERVALUE, dan DATEVALUE',
    'Menghitung durasi kerja yang benar, termasuk shift malam dan total jam lebih dari 24',
    'Menghitung jatuh tempo bulanan, masa kerja, dan hari kerja dengan EDATE, EOMONTH, DATEDIF, dan NETWORKDAYS.INTL',
  ],
  prerequisites: [{ category: 'spreadsheet-dasar', chapter: 'logika-dan-rekap' }],
  stackVersions: [
    'Excel untuk Microsoft 365',
    'Google Sheets',
    'LibreOffice Calc 25.8',
    'LibreOffice Calc 24.2',
  ],
  // 2026-10-19: bab baru (plans/kategori-spreadsheet/).
  //
  // Yang BENAR-BENAR dieksekusi untuk bab ini, locale id-ID, sintaks Excel A1, hasil 25.8.7 dan
  // 24.2.7 identik kecuali TODAY dan NOW. Kasus di kasus/d4.json sampai d4e.json:
  //   - setiap rumus yang dikutip di materi, termasuk studi kasus, blok error, dan kuis
  //   - memecah BDG-20260801-001 lewat filter Text Import, yang sama dengan menu Text to Columns
  //     (alat/pecah-uji.py)
  //   - TODAY dan NOW di container UTC dan di komputer WIB pada saat yang sama
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - TRIM tidak menghapus spasi tak terputus berkode 160, sama seperti yang ditulis
  //     dokumentasi Microsoft dan bantuan Google
  //   - =H1+I1 atas dua hasil TEXT menghasilkan 1288567,89 sedangkan SUM menghasilkan 0. Profil
  //     LibreOffice baru juga mengubah teks 18.000 dan 17/08/2026 lewat operator hitung, lebih
  //     longgar daripada pilihan unambiguous yang ditulis bantuannya
  //   - shift 22:00 sampai 06:00 bernilai minus 16 jam tetapi tampil 08:00 dengan format HH:MM
  //   - DATEDIF satuan MD menghasilkan -2 untuk 31 Januari sampai 1 Maret 2026
  //   - Text Import mengubah 001 menjadi angka 1 kecuali tipe kolomnya Text
  //   - TEXTSPLIT ada di 25.8.7 tetapi #NAME? di 24.2.7, dicatat untuk Spreadsheet Mahir
  reviewedAt: '2026-10-19',
  lessons: lessonsTeks,
  quiz: [
    q(
      'ssd4-q1',
      'Nota di `C2` berbentuk `BDG-20260801-001`. Rumus mana yang mengambil kode cabang dan tetap benar bila suatu hari kode cabang menjadi empat huruf?',
      ['`=LEFT(C2;3)`', '`=LEFT(C2;FIND("-";C2)-1)`', '`=MID(C2;5;8)`', '`=RIGHT(C2;3)`'],
      1,
      '`FIND` mencari posisi strip pertama, yaitu 4, lalu `LEFT` mengambil semua karakter sebelumnya. Hasilnya BDG, dan tetap benar berapa pun panjang kodenya. `LEFT(C2;3)` juga menghasilkan BDG hari ini, tetapi akan memotong kode empat huruf.',
    ),
    q(
      'ssd4-q2',
      'Nama Dimas Pratama disalin dari halaman web. `=LEN(A5)` dan `=LEN(TRIM(A5))` sama-sama 14, padahal namanya 13 karakter. Apa penyebab dan perbaikannya?',
      [
        'TRIM rusak, jadi namanya harus diketik ulang',
        'Ada spasi tak terputus berkode 160. Ganti dulu dengan `SUBSTITUTE(A5;UNICHAR(160);" ")`, lalu `TRIM`',
        'Ada baris baru di dalam sel, jadi pakai `CLEAN`',
        'Huruf besar kecilnya berbeda, jadi pakai `PROPER`',
      ],
      1,
      '`=UNICODE(LEFT(A5))` menghasilkan 160. Dokumentasi Microsoft dan bantuan Google sama-sama menyebut spasi tak terputus tidak dihapus `TRIM`. Setelah diganti spasi biasa, `TRIM` membuangnya dan panjangnya menjadi 13.',
    ),
    q(
      'ssd4-q3',
      'Laporan dari aplikasi luar negeri berisi teks `18,000.50` di `H1`. Rumus mana yang menghasilkan 18000,5 dan hasilnya tidak bergantung pada pengaturan regional komputer?',
      ['`=VALUE(H1)`', '`=H1*1`', '`=NUMBERVALUE(H1;".";",")`', '`=DATEVALUE(H1)`'],
      2,
      '`NUMBERVALUE` memakai pemisah yang kamu tentukan, titik untuk desimal dan koma untuk ribuan. `VALUE` membaca dengan locale komputer, dan di locale Indonesia menghasilkan `Err:502`. Konversi lewat operator hitung bergantung pada aplikasi dan pengaturannya, sehingga tidak bisa diandalkan.',
    ),
    q(
      'ssd4-q4',
      'Eka masuk pukul 22:00 dan pulang pukul 06:00. `=C3-B3` tampil 08:00, tetapi dikali 24 menghasilkan -16. Rumus durasi mana yang benar untuk shift siang maupun malam?',
      ['`=ABS(C3-B3)`', '`=MOD(C3-B3;1)`', '`=HOUR(C3-B3)`', '`=C3-B3+24`'],
      1,
      '`MOD` dengan pembagi 1 mengambil sisa pembagian oleh satu hari, sehingga minus 16 jam menjadi 8 jam, dan durasi positif tidak berubah. `ABS` hanya membuang tanda minus sehingga hasilnya 16 jam. Menambah 24 berarti menambah 24 hari, karena satu hari bernilai 1.',
    ),
    q(
      'ssd4-q5',
      'Kopi Pagi buka Senin sampai Sabtu. Berapa hari kerja di Agustus 2026 menurut `=NETWORKDAYS.INTL(A6;A5;"0000001";B2:B3)`, dengan `A6` 1 Agustus, `A5` 31 Agustus, dan 17 Agustus di daftar libur?',
      ['21', '20', '26', '25'],
      3,
      'Teks `"0000001"` menjadikan Minggu satu-satunya hari libur mingguan, sehingga ada 26 hari Senin sampai Sabtu. 17 Agustus jatuh pada hari Senin dan ada di daftar libur, sehingga hasilnya 25. Angka 21 dan 20 adalah hasil `NETWORKDAYS` biasa yang menganggap Sabtu libur.',
    ),
  ],
  practice: {
    id: 'spreadsheet-dasar/teks-dan-tanggal',
    title: 'Praktik bab ini',
    items: [
      'Pecah nomor nota atau kode barangmu dengan FIND dan MID, lalu bandingkan LEN di seluruh kolom untuk menemukan baris yang bentuknya lain',
      'Bersihkan daftar nama dan nomor telepon di kolom baru dengan TRIM, SUBSTITUTE, dan PROPER, termasuk spasi tak terputus dari data web',
      'Susun kalimat pesan untuk pelanggan dengan & dan TEXT, lalu pastikan total laporan tetap dihitung dari kolom angka aslinya',
      'Tempel data dari aplikasi lain, periksa dengan COUNT dan COUNTA, lalu ubah teks angka dan teks tanggalnya di kolom bantu',
      'Buat sheet absensi dengan shift malam, hitung durasi dengan MOD, total dengan format jam yang bisa melewati 24, dan upah dari durasi dikali 24',
      'Buat jadwal jatuh tempo bulanan dengan EDATE dari tanggal awal, lalu hitung hari kerja bulan ini dengan NETWORKDAYS.INTL dan daftar libur',
    ],
  },
});

export const spreadsheetDasar = defineCategory({
  slug: 'spreadsheet-dasar',
  track: 'spreadsheet',
  order: 1,
  title: 'Spreadsheet Dasar',
  tagline: 'Dari sel kosong sampai rekap yang menghitung sendiri',
  description:
    'Fondasi memakai Excel, Google Sheets, dan LibreOffice Calc untuk pemula yang belum pernah membuka spreadsheet. Dimulai dari apa yang tersimpan di sebuah sel, pengaturan regional yang menentukan cara menulis rumus, dan bentuk tabel yang bisa dihitung, lalu rumus dan referensi, logika serta rekap bersyarat, sampai mengolah teks dan tanggal. Seluruh contoh memakai data kedai kopi kecil bernama Kopi Pagi, dan setiap hasil sel dihitung sungguhan.',
  chapters: [fondasi, rumusReferensi, logikaRekap, teksTanggal],
});
