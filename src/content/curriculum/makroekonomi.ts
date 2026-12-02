import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsPdb } from './makroekonomi/pdb/lessons';
import { lessons as lessonsPertumbuhan } from './makroekonomi/pertumbuhan/lessons';
import { lessons as lessonsPengangguran } from './makroekonomi/pengangguran/lessons';
import { lessons as lessonsInflasi } from './makroekonomi/inflasi/lessons';
import { lessons as lessonsAdAs } from './makroekonomi/ad-as/lessons';
import { lessons as lessonsUangBank } from './makroekonomi/uang-bank/lessons';
import { lessons as lessonsMoneter } from './makroekonomi/moneter/lessons';
import { lessons as lessonsFiskal } from './makroekonomi/fiskal/lessons';
import { lessons as lessonsInternasional } from './makroekonomi/internasional/lessons';
import { lessons as lessonsKrisis } from './makroekonomi/krisis/lessons';

/**
 * Makroekonomi — the third category of the Economics track.
 *
 * Looks at the economy as a whole: output, growth, unemployment, inflation, money and banking, Bank
 * Indonesia and the state budget, the rest of the world, and the great crises (plans/jalur-ekonomi/
 * planning.md, the Makroekonomi table). Unlike Mikroekonomi, the examples use real data (K7), taken from
 * the official release and saved with its date under plans/jalur-ekonomi/sumber/. OpenStax is cited by
 * section title only, never read (K18), with addresses from sumber/openstax-daftar-makro.txt.
 *
 * Every computed number is recomputed by plans/jalur-ekonomi/hitung/makro*.py, and every official
 * figure is looked up in the dated copy it was taken from.
 */

const mengukurPerekonomian = defineChapter({
  slug: 'mengukur-perekonomian',
  number: 1,
  title: 'Mengukur Perekonomian',
  summary:
    'Produk Domestik Bruto sebagai ukuran seluruh perekonomian. Barang akhir dan nilai tambah, PDB menurut pengeluaran, PDB nominal dan riil beserta deflatornya, tiga cara BPS membandingkan pertumbuhan, PDB per kapita dan perbandingan antarnegara, serta keterbatasan PDB dan Indeks Pembangunan Manusia. Contoh nyata dari rilis PDB dan IPM BPS serta kelompok pendapatan Bank Dunia.',
  objectives: [
    'Menjelaskan definisi PDB dan menghitung PDB sebuah rantai produksi lewat nilai tambah tanpa menghitung barang antara dua kali',
    'Menghitung PDB menurut pengeluaran dan menjelaskan kenapa impor dikurangi dan apa arti investasi dalam PDB',
    'Membedakan PDB harga berlaku dan harga konstan serta menghitung pertumbuhan riil dan deflator PDB',
    'Membaca angka pertumbuhan q-to-q, y-on-y, dan c-to-c dalam rilis BPS beserta pengaruh pola musiman',
    'Menghitung PDB per kapita, menjelaskan pengaruh kurs dan paritas daya beli, serta membaca kelompok pendapatan Bank Dunia',
    'Menjelaskan apa yang tidak tertangkap PDB dan bagaimana IPM melengkapinya',
  ],
  prerequisites: [{ category: 'mikroekonomi', chapter: 'kemiskinan-dan-ketimpangan' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'BRS BPS No. 18/02/Th. XXIX, No. 111/11/Th. XXIX, dan No. 114/11/Th. XXIX',
    'World Bank Country and Lending Groups, tahun fiskal 2027',
  ],
  // 2026-11-27: bab baru, sekaligus pendaftaran kategori Makroekonomi (plans/jalur-ekonomi/, K13).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/makro1.py dengan pecahan eksak, termasuk nilai tambah rantai kopi,
  //     jumlah komponen PDB pengeluaran 2024 dan 2025, deflator, pertumbuhan nominal dan riil, q-to-q dan
  //     y-on-y triwulan III 2026, PDB per kapita dalam rupiah dan dolar, serta kurs paritas daya beli
  //   - ketiga diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, satu digambar ulang
  //     karena judulnya mepet tepi dan label impor menempel pada nama kategori
  //   - BRS PDB 2025 dan IPM 2026 diunduh sebagai PDF lalu dibaca dengan pdftotext, angka triwulanan dari
  //     daftar rilis BPS, dan batas kelompok pendapatan dari halaman Bank Dunia
  //   - OpenStax 19.1 sampai 19.5 hanya dirujuk lewat judul (K18), alamatnya dari daftar isi buku
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - PDB triwulan I terkontraksi q-to-q pada 2025 dan 2026 padahal y-on-y tumbuh, jadi 1.3 membahas pola
  //     musiman dengan diagramnya
  //   - PDB per kapita naik 6,49 persen dalam rupiah tetapi 2,48 persen dalam dolar pada 2025, dan 4,80
  //     dibanding 0,83 persen pada 2024, jadi 1.4 membahas pengaruh kurs
  //   - menghitung y-on-y triwulan II 2026 dari angka PDB yang sudah dibulatkan memberi 5,30, bukan 5,29
  //     seperti rilis BPS, jadi Coba sendiri 1.3 memakai triwulan III yang hasilnya cocok
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - draf pembuka 1.4 membandingkan PDB Indonesia dengan Singapura tanpa sumber, diganti kalimat umum
  //   - draf 1.2 menyebut diagram aliran melingkar ada di Pengantar 1.6, padahal di 1.5
  reviewedAt: '2026-11-27',
  lessons: lessonsPdb,
  quiz: [
    q(
      'makro1-q1',
      'Petani menjual biji kopi Rp600.000 kepada penyangrai, penyangrai menjual kopi sangrai Rp1.400.000 kepada Kopi Pagi, dan Kopi Pagi menjual kopi hitam seharga Rp3.200.000 kepada pembeli. Berapa sumbangan rantai ini terhadap PDB?',
      ['Rp5.200.000', 'Rp3.200.000', 'Rp2.000.000', 'Rp1.800.000'],
      1,
      'PDB hanya menghitung barang akhir, yaitu kopi hitam Rp3.200.000. Hasilnya sama dengan jumlah nilai tambah, Rp600.000 ditambah Rp800.000 ditambah Rp1.800.000. Menjumlahkan semua penjualan menghitung barang antara berulang kali.',
    ),
    q(
      'makro1-q2',
      'Kopi Pagi membeli mesin espresso buatan Italia seharga Rp60.000.000. Bagaimana pengaruhnya terhadap PDB Indonesia?',
      [
        'Naik Rp60.000.000 karena investasi naik',
        'Tidak berubah, karena investasi dan impor naik sama besar',
        'Turun Rp60.000.000 karena impor naik',
        'Naik Rp120.000.000',
      ],
      1,
      'Mesin itu tercatat di investasi dan di impor sekaligus, sehingga sumbangan bersihnya nol. Impor dikurangi karena barang itu tidak diproduksi di Indonesia, bukan karena impor merugikan.',
    ),
    q(
      'makro1-q3',
      'Pada tahun 2025 PDB harga berlaku naik 7,60 persen dan PDB harga konstan naik 5,11 persen. Pernyataan mana yang benar?',
      [
        'Produksi barang dan jasa naik 7,60 persen',
        'Produksi naik 5,11 persen, dan sisanya kenaikan harga dengan deflator naik 2,37 persen',
        'Harga barang dan jasa naik 7,60 persen',
        'Deflator PDB turun karena pertumbuhan riil lebih kecil',
      ],
      1,
      'Pertumbuhan ekonomi dihitung dari PDB harga konstan, yaitu 5,11 persen. Deflator naik dari 171,35 ke 175,41, sekitar 2,37 persen, dan 1,0511 dikali 1,0237 kurang lebih sama dengan 1,0760.',
    ),
    q(
      'makro1-q4',
      'Pada triwulan I 2026 ekonomi Indonesia terkontraksi 0,77 persen q-to-q tetapi tumbuh 5,61 persen y-on-y. Apa artinya?',
      [
        'Ekonomi Indonesia sedang memburuk',
        'Penurunan dibanding triwulan IV mengikuti pola musiman, sedangkan dibanding triwulan I 2025 ekonomi tumbuh 5,61 persen',
        'Salah satu angka pasti keliru karena arahnya berlawanan',
        'Pertumbuhan tahun 2026 pasti negatif',
      ],
      1,
      'q-to-q membandingkan dengan triwulan IV 2025, sedangkan y-on-y dengan triwulan I 2025. Kontraksi q-to-q triwulan I juga terjadi pada 2025, sebesar 0,98 persen, jadi itu pola musiman yang berulang.',
    ),
    q(
      'makro1-q5',
      'PDB per kapita Indonesia tahun 2025 naik 6,49 persen dalam rupiah tetapi hanya 2,48 persen dalam dolar. Apa penyebab utamanya?',
      [
        'Produksi dalam dolar turun',
        'Rupiah melemah terhadap dolar, sehingga kenaikan dalam rupiah tidak terbawa penuh ke angka dolar',
        'Jumlah penduduk turun',
        'Paritas daya beli Indonesia naik',
      ],
      1,
      'Produksinya sama. Angka dolar didapat dengan menukar rupiah memakai kurs, jadi ketika rupiah melemah, setiap rupiah menjadi lebih sedikit dolar dan kenaikannya dalam dolar lebih kecil.',
    ),
  ],
  practice: {
    id: 'makroekonomi/mengukur-perekonomian',
    title: 'Praktik bab ini',
    items: [
      'Pilih satu barang di sekitarmu, susun rantai produksinya dari bahan mentah sampai pembeli terakhir, lalu hitung nilai tambah setiap tahap dengan angka rekaan',
      'Buka rilis PDB BPS terbaru dan cocokkan jumlah komponen pengeluaran dengan PDB yang diumumkan',
      'Hitung deflator PDB dan pertumbuhan riil dari PDB harga berlaku dan harga konstan di rilis terbaru',
      'Tulis angka q-to-q, y-on-y, dan c-to-c rilis terbaru, lalu jelaskan dengan kalimatmu sendiri apa yang dibandingkan masing-masing',
      'Cari kelompok pendapatan Indonesia dan tiga negara lain di halaman Bank Dunia, lalu jelaskan kenapa batasnya memakai GNI',
      'Catat lima kegiatan keluargamu dalam seminggu, lalu tentukan mana yang masuk PDB dan mana yang tidak',
    ],
  },
});

const pertumbuhanEkonomi = defineChapter({
  slug: 'pertumbuhan-ekonomi',
  number: 2,
  title: 'Pertumbuhan Ekonomi',
  summary:
    'Pertumbuhan jangka panjang dan sumbernya. Pertumbuhan majemuk dan aturan 70, produktivitas tenaga kerja, modal, teknologi, dan creative destruction, konvergensi dan peran institusi, serta perjalanan Indonesia dalam kelompok pendapatan Bank Dunia dan sasaran RPJPN 2045. Contoh nyata dari rilis BPS, file klasifikasi historis Bank Dunia, penjelasan Nobel 1987, 2024, dan 2025, dan Undang-Undang Nomor 59 Tahun 2024.',
  objectives: [
    'Menghitung pertumbuhan majemuk dan menaksir waktu berlipat dua dengan aturan 70',
    'Menghitung produktivitas tenaga kerja dan memecah pertumbuhan PDB menjadi pertumbuhan pekerja dan produktivitas',
    'Membandingkan produktivitas antarlapangan usaha dan menjelaskan transformasi struktural',
    'Menjelaskan hasil yang semakin berkurang dari modal dan peran teknologi menurut model Solow dan creative destruction',
    'Menjelaskan konvergensi, kenapa jarak dalam dolar bisa melebar, dan peran institusi',
    'Membaca perjalanan Indonesia dalam kelompok pendapatan Bank Dunia dan sasaran pertumbuhan dalam RPJPN 2025 sampai 2045',
  ],
  prerequisites: [{ category: 'makroekonomi', chapter: 'mengukur-perekonomian' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'BRS BPS No. 18/02/Th. XXIX dan No. 113/11/Th. XXIX, serta daftar rilis pertumbuhan ekonomi BPS',
    'UU 59 Tahun 2024 tentang RPJPN 2025-2045',
    'File klasifikasi historis Bank Dunia dan penjelasan Nobel Ekonomi 1987, 2024, dan 2025',
  ],
  // 2026-11-27: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/makro2.py dengan pecahan eksak, termasuk pertumbuhan majemuk, aturan
  //     70 dibanding hitungan tepat, produktivitas per pekerja, produktivitas relatif empat lapangan usaha,
  //     hasil mesin Kopi Pagi, waktu menyusul dua negara, dan kenaikan majemuk 2020 sampai 2025
  //   - keempat diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dua digambar ulang karena
  //     judul terpotong dan label negara bertumpuk
  //   - bagian pekerja per lapangan usaha Agustus 2025 dibaca dari gambar halaman 4 BRS Sakernas, karena teks
  //     pdftotext mencampur dua kolom grafiknya
  //   - kelompok pendapatan dibaca dari file XLSX historis Bank Dunia dengan pustaka standar Python, karena
  //     image Docker tidak punya openpyxl, dan hasilnya disimpan di sumber/wb-klasifikasi-historis.txt
  //   - teks UU 59/2024 dan lampirannya dari JDIH BPK, PDF 68,8 MB tidak disimpan, teksnya hasil OCR yang
  //     menulis sebagian angka nol sebagai huruf O
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - Indonesia dua kali turun kelas Bank Dunia, pada tahun data 1998 dan 2020, jadi 2.5 membahasnya
  //   - Vietnam dan Filipina baru naik ke menengah atas pada tahun data 2025, sedangkan Malaysia sudah di sana
  //     sejak 1992 dan belum naik ke kelompok tinggi
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - tabel Tiongkok menyebut menengah bawah sejak 1999, padahal sejak tahun data 1997 dengan satu tahun
  //     turun pada 1998
  //   - prosa sasaran 2045 menyebut 4,6 kali dan 7,9 persen dari angka bulat 5.000 dolar, berbeda dengan blok
  //     hitungannya yang memakai 5.083,4 dolar, sehingga prosanya disamakan menjadi 4,52 kali dan 7,8 persen
  //   - penjelasan Nobel 2025 menyebut perusahaan baru sama banyaknya dengan yang tutup, bukan hampir sebanyak
  reviewedAt: '2026-11-27',
  lessons: lessonsPertumbuhan,
  quiz: [
    q(
      'makro2-q1',
      'Sebuah perekonomian tumbuh 5 persen setiap tahun selama 20 tahun. Berapa kenaikannya?',
      ['100 persen', 'Sekitar 165 persen, karena pertumbuhannya majemuk', '20 persen', '5 persen'],
      1,
      'Pertumbuhan dihitung dari nilai tahun sebelumnya. Indeks 100 dikali 1,05 pangkat 20 menjadi 265,3, sehingga naik 165,3 persen, bukan 5 dikali 20 persen.',
    ),
    q(
      'makro2-q2',
      'Dengan pertumbuhan 7 persen per tahun, kira-kira berapa lama PDB riil berlipat dua?',
      ['7 tahun', '10 tahun', '14 tahun', '70 tahun'],
      1,
      'Aturan 70 memberi 70 dibagi 7, yaitu 10 tahun. Hitungan tepatnya 10,24 tahun, sangat dekat dengan taksiran itu.',
    ),
    q(
      'makro2-q3',
      'Pada tahun 2025 PDB riil Indonesia tumbuh 5,11 persen, sedangkan penduduk bekerja bertambah 1,31 persen. Dari mana sebagian besar pertumbuhan itu datang?',
      [
        'Dari pekerja yang bertambah',
        'Dari produktivitas per pekerja yang naik sekitar 3,75 persen',
        'Dari kenaikan harga',
        'Tidak bisa diketahui dari data itu',
      ],
      1,
      'PDB riil sama dengan jumlah pekerja dikali produktivitas. Bila pekerja naik 1,31 persen, produktivitas harus naik sekitar 3,75 persen, karena 1,0131 dikali 1,0375 sekitar 1,0511.',
    ),
    q(
      'makro2-q4',
      'Menurut model pertumbuhan Solow, apa yang menentukan pertumbuhan pendapatan riil dalam jangka panjang?',
      [
        'Menambah modal terus-menerus',
        'Kemajuan teknologi',
        'Pertambahan penduduk',
        'Harga ekspor',
      ],
      1,
      'Karena hasil yang semakin berkurang, tambahan modal memberi sumbangan yang makin kecil. Menurut siaran pers Nobel 1987, dalam jangka panjang pertumbuhan pendapatan riil ditentukan oleh kemajuan teknologi.',
    ),
    q(
      'makro2-q5',
      'Negara A berpendapatan per kapita 5.000 dolar dan tumbuh 5 persen, negara B 50.000 dolar dan tumbuh 2 persen. Apa yang terjadi setelah 20 tahun?',
      [
        'Jarak keduanya dalam dolar menyempit',
        'Rasionya menyempit dari 10 kali menjadi 5,60 kali, tetapi jaraknya dalam dolar melebar dari 45.000 menjadi 61.031 dolar',
        'Negara A sudah menyamai negara B',
        'Tidak ada yang berubah',
      ],
      1,
      'Negara A menjadi 13.266 dolar dan negara B 74.297 dolar. Dua persen dari angka besar bisa lebih besar daripada lima persen dari angka kecil, sehingga jarak dalam dolar melebar walaupun rasionya menyempit.',
    ),
  ],
  practice: {
    id: 'makroekonomi/pertumbuhan-ekonomi',
    title: 'Praktik bab ini',
    items: [
      'Hitung dengan aturan 70 berapa lama tabungan yang berbunga tetap 4 persen setahun berlipat dua, lalu periksa dengan menghitung 1,04 pangkat 18',
      'Ambil PDB harga konstan dan jumlah penduduk bekerja terbaru dari BPS, lalu hitung produktivitas per pekerja dan pertumbuhannya',
      'Bandingkan bagian pekerja dan bagian PDB satu lapangan usaha yang kamu kenal, lalu jelaskan kenapa produktivitasnya tinggi atau rendah',
      'Buat tabel produksi rekaan sebuah usaha yang menambah satu jenis alat, lalu tunjukkan hasil yang semakin berkurang',
      'Pilih dua negara dengan laju pertumbuhan rekaan dan hitung berapa tahun yang dibutuhkan negara yang lebih miskin untuk menyamai yang lebih kaya',
      'Baca Pasal 5 Undang-Undang Nomor 59 Tahun 2024 dan tulis kelima sasaran visinya dengan kalimatmu sendiri',
    ],
  },
});

const pengangguran = defineChapter({
  slug: 'pengangguran',
  number: 3,
  title: 'Pengangguran',
  summary:
    'Pengangguran sebagaimana diukur BPS dan apa yang tidak tertangkap angkanya. Definisi bekerja dan pengangguran, TPT dan TPAK, pengangguran friksional, struktural, siklikal, dan musiman, tingkat pengangguran alamiah, setengah pengangguran, dan pekerja informal. Contoh nyata dari rilis Sakernas BPS Agustus 2020, 2021, dan 2026, penjelasan Nobel 2006 dan 2010, UU 27/2026, dan jaminan kehilangan pekerjaan dalam UU 40/2004.',
  objectives: [
    'Menggolongkan penduduk usia kerja menjadi bekerja, pengangguran, dan bukan angkatan kerja menurut definisi BPS',
    'Menghitung TPT dan TPAK serta membaca rilis Sakernas dengan penyebut dan bulan survei yang tepat',
    'Membedakan pengangguran friksional, struktural, siklikal, dan musiman beserta kebijakan yang cocok untuk masing-masing',
    'Menghitung tingkat pengangguran yang stabil dari laju kehilangan dan mendapat pekerjaan',
    'Menjelaskan pencarian dan pencocokan, kurva Beveridge, dan pengangguran keseimbangan menurut peraih Nobel 2010 dan 2006',
    'Membaca setengah pengangguran, pekerja paruh waktu, dan pekerja informal untuk melengkapi TPT',
  ],
  prerequisites: [{ category: 'makroekonomi', chapter: 'pertumbuhan-ekonomi' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'BRS BPS No. 113/11/Th. XXIX dan rilis Sakernas Agustus 2020 dan Agustus 2021',
    'UU 27 Tahun 2026 dan UU 40 Tahun 2004 sebagaimana diubah UU 6 Tahun 2023',
    'Penjelasan Nobel Ekonomi 2006 dan 2010',
  ],
  // 2026-11-27: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/makro3.py dengan pecahan eksak, termasuk TPT dan TPAK gang ilustrasi,
  //     TPT dan TPAK Indonesia dari Tabel 1, penganggur Agustus 2020, tingkat pengangguran stabil, dan
  //     jumlah setengah penganggur
  //   - keempat diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, satu digambar ulang
  //     karena teks putih di atas biru kontrasnya di bawah 4,5:1
  //   - teks UU 27/2026, Pasal 82 UU 6/2023 yang menyisipkan jaminan kehilangan pekerjaan ke UU 40/2004,
  //     status JDIH BPK UU 40/2004, dan potongan UU 4/2023 yang hanya mengubah Pasal 36 sampai 38 UU 40/2004
  //   - rilis Sakernas Agustus 2020 dan 2021 dari daftar rilis BPS, penjelasan Nobel 2006 dan 2010
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - BPS menghitung orang yang putus asa sebagai penganggur, jadi 3.1 membahasnya lewat Coba sendiri
  //   - TPT turun 0,09 poin menurut BPS padahal angka bulatnya memberi 0,10, karena BPS menghitung dari
  //     angka yang belum dibulatkan
  //   - dampak terbesar pandemi pada pasar kerja adalah 17,41 juta pekerja yang jam kerjanya berkurang,
  //     bukan 1,82 juta penganggur karena COVID-19, jadi 3.4 memakainya sebagai studi kasus
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - draf menyebut perubahan definisi selalu dicatat rilis, alasan BPS membandingkan Agustus dengan
  //     Agustus, dan sebagian besar pengangguran muda friksional, padahal tidak ada di sumber
  //   - draf menyebut setengah penganggur hampir dua kali penganggur, padahal 1,74 kali
  reviewedAt: '2026-11-27',
  lessons: lessonsPengangguran,
  quiz: [
    q(
      'makro3-q1',
      'Di sebuah kecamatan ada 200 orang berusia 15 tahun ke atas. Sebanyak 120 orang bekerja, 10 orang menganggur, dan sisanya bukan angkatan kerja. Berapa TPT-nya?',
      ['5,00 persen', '7,69 persen', '8,33 persen', '65,00 persen'],
      1,
      'TPT adalah penganggur dibagi angkatan kerja. Angkatan kerja 120 ditambah 10, yaitu 130 orang, sehingga TPT sama dengan 10 dibagi 130, sekitar 7,69 persen. Membagi dengan 200 orang memberi 5,00 persen, angka yang salah.',
    ),
    q(
      'makro3-q2',
      'Wati berhenti melamar kerja karena merasa tidak mungkin diterima. Menurut definisi BPS, Wati termasuk golongan apa?',
      ['Bukan angkatan kerja', 'Pengangguran', 'Bekerja', 'Setengah penganggur'],
      1,
      'Definisi BPS memasukkan penduduk yang merasa tidak mungkin mendapatkan pekerjaan, atau putus asa, sebagai penganggur. Beberapa definisi lain menggolongkannya bukan angkatan kerja, sehingga angka antarnegara perlu diperiksa definisinya.',
    ),
    q(
      'makro3-q3',
      'Seorang operator mesin cetak kehilangan pekerjaan karena pabriknya beralih ke mesin digital, sementara lowongan teknisi mesin digital tidak terisi. Ini contoh pengangguran jenis apa?',
      ['Friksional', 'Struktural', 'Siklikal', 'Musiman'],
      1,
      'Lowongannya ada, tetapi keterampilan pencari kerja tidak cocok dengan lowongan itu. Ketidakcocokan seperti ini disebut pengangguran struktural, dan obatnya pelatihan kerja, bukan sekadar menambah lowongan.',
    ),
    q(
      'makro3-q4',
      'Setiap bulan 1 persen pekerja kehilangan pekerjaan dan 25 persen penganggur mendapat pekerjaan. Berapa tingkat pengangguran yang stabil?',
      ['1,00 persen', 'Sekitar 3,85 persen', '24,00 persen', '26,00 persen'],
      1,
      'Tingkat pengangguran yang stabil sama dengan laju kehilangan pekerjaan dibagi jumlah kedua laju, yaitu 1 dibagi 26, sekitar 3,85 persen. Dengan laju mendapat pekerjaan 20 persen, hasilnya sekitar 4,76 persen.',
    ),
    q(
      'makro3-q5',
      'Pada Agustus 2026 TPT sebesar 4,75 persen dan tingkat setengah pengangguran 8,68 persen. Pernyataan mana yang benar?',
      [
        'Pengangguran sebenarnya 13,43 persen angkatan kerja',
        'Keduanya tidak bisa dijumlahkan langsung, karena TPT dibagi angkatan kerja sedangkan setengah pengangguran dibagi penduduk bekerja',
        'Setengah penganggur sudah termasuk dalam TPT',
        'Pekerja paruh waktu termasuk setengah penganggur',
      ],
      1,
      'Penyebut keduanya berbeda. Ubah ke jumlah orang dulu, 7,38 juta penganggur dan sekitar 12,85 juta setengah penganggur, lalu bagi dengan angkatan kerja 155,37 juta, hasilnya sekitar 13,02 persen.',
    ),
  ],
  practice: {
    id: 'makroekonomi/pengangguran',
    title: 'Praktik bab ini',
    items: [
      'Golongkan sepuluh orang berusia 15 tahun ke atas yang kamu kenal menjadi bekerja, pengangguran, dan bukan angkatan kerja menurut definisi BPS, lalu hitung TPT dan TPAK-nya',
      'Buka rilis Sakernas BPS terbaru dan periksa apakah penganggur dibagi angkatan kerja memberi TPT yang diumumkan',
      'Untuk tiga orang yang kamu kenal pernah menganggur, tentukan jenis pengangguran yang mereka alami dan alasannya',
      'Dengan laju kehilangan dan mendapat pekerjaan rekaan, hitung tingkat pengangguran yang stabil, lalu ubah salah satu laju dan bandingkan',
      'Hitung jumlah setengah penganggur dari tingkat setengah pengangguran dan jumlah penduduk bekerja di rilis terbaru',
      'Baca Pasal 46A sampai 46E Undang-Undang Nomor 40 Tahun 2004 sebagaimana diubah, lalu tulis tiga manfaat jaminan kehilangan pekerjaan',
    ],
  },
});

const inflasi = defineChapter({
  slug: 'inflasi',
  number: 4,
  title: 'Inflasi',
  summary:
    'Inflasi sebagaimana diukur BPS dan akibatnya bagi rumah tangga. Keranjang belanja dan IHK, inflasi month-to-month, year-to-date, dan year-on-year, andil dan komponen inti, harga yang diatur pemerintah, dan bergejolak, siapa yang dirugikan inflasi, suku bunga nominal dan riil, serta hiperinflasi dan deflasi. Contoh nyata dari BRS IHK BPS Oktober 2026, rilis deflasi 2024 dan 2025, halaman inflasi dan buku Seri Kebanksentralan Bank Indonesia, Deutsche Bundesbank, dan Kementerian ESDM.',
  objectives: [
    'Menghitung IHK dan inflasi dari keranjang belanja tetap dan menjelaskan kelemahan keranjang tetap',
    'Membedakan inflasi month-to-month, year-to-date, dan year-on-year serta menghitungnya dari IHK',
    'Menghitung andil dan membaca inflasi menurut kelompok pengeluaran dan menurut komponen inti, harga yang diatur pemerintah, dan bergejolak',
    'Menjelaskan siapa yang dirugikan dan diuntungkan inflasi, termasuk lewat inflasi yang tidak terduga',
    'Menghitung bunga riil dengan rumus pasti dan perkiraan cepat, termasuk pengaruh pajak bunga',
    'Menjelaskan hiperinflasi Indonesia 1960an dan Jerman 1923 serta membedakan deflasi yang meluas dari penurunan harga beberapa barang',
  ],
  prerequisites: [{ category: 'makroekonomi', chapter: 'pengangguran' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'BRS BPS No. 102/11/Th. XXIX dan rilis IHK BPS Mei 2024 sampai Februari 2025',
    'Halaman Inflasi dan Target Inflasi serta Seri Kebanksentralan No. 13, 22, dan 23 Bank Indonesia',
    'Deutsche Bundesbank, Inflation lessons learnt from history',
    'PP 36 Tahun 2021 sebagaimana diubah terakhir dengan PP 49 Tahun 2025',
  ],
  // 2026-11-27: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/makro4.py dengan pecahan eksak, termasuk IHK dan andil keranjang
  //     ilustrasi, tiga cara menghitung inflasi Oktober 2026, jumlah andil kelompok dan komponen, nilai
  //     riil, upah riil, bunga riil, utang perang Jerman, dan kenaikan indeks harga pangan 1953 sampai 1965
  //   - keempat diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, tiga digambar ulang
  //     karena tanda sumbu tidak berjarak sama, judul terpotong, dan label menempel ke garis
  //   - BRS IHK Oktober 2026, Desember 2024, dan Februari 2025, abstrak empat belas rilis bulanan
  //     Desember 2023 sampai Februari 2025, halaman Inflasi dan Target Inflasi Bank Indonesia, buku Seri
  //     Kebanksentralan No. 13, 22, dan 23, halaman sejarah inflasi Bundesbank, dan dua siaran ESDM
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - deflasi Februari 2025 berasal dari diskon tarif listrik, sementara inflasi inti tetap 2,48 persen
  //   - inflasi 2024 sebesar 1,57 persen ternyata masih di dalam rentang sasaran 1,5 sampai 3,5 persen
  //   - dua buku Bank Indonesia mencatat inflasi 1998 berbeda, 77,6 dan 60 persen, jadi 4.5 menyebut
  //     keduanya dan hanya menarik kesimpulan yang benar untuk keduanya
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - alamat JDIH BPK PP 49/2025 sempat ditulis dari ingatan dengan nomor yang salah
  //   - contoh pinjaman di buku Seri Kebanksentralan No. 22 menulis bunga riil 3 persen yang seharusnya
  //     negatif, jadi 4.3 menghitung ulang menjadi minus 2,80 persen
  //   - angka Zimbabwe di buku yang sama tidak sejalan dengan sumber lain dan tidak dipakai
  reviewedAt: '2026-11-27',
  lessons: lessonsInflasi,
  quiz: [
    q(
      'makro4-q1',
      'IHK naik dari 109,04 pada Oktober 2025 menjadi 112,56 pada Oktober 2026. Berapa inflasi year-on-year-nya?',
      ['3,52 persen', '3,23 persen', '12,56 persen', '2,40 persen'],
      1,
      'Inflasi sama dengan 112,56 dibagi 109,04 dikurangi satu, dikali 100, yaitu sekitar 3,23 persen. Selisih 3,52 adalah poin indeks, bukan persen, dan 12,56 persen adalah kenaikan dibanding rata-rata tahun dasar 2022.',
    ),
    q(
      'makro4-q2',
      'Sebuah keranjang hanya berisi dua barang. Barang A berbobot 40 persen dan harganya naik 10 persen, barang B berbobot 60 persen dan harganya tetap. Berapa inflasinya?',
      ['10 persen', '5 persen', '4 persen', '6 persen'],
      2,
      'Andil A sama dengan 0,40 dikali 10, yaitu 4 poin, dan andil B nol. Jumlah andil 4 poin sama dengan inflasi 4 persen. Rata-rata biasa memberi 5 persen karena mengabaikan bobot.',
    ),
    q(
      'makro4-q3',
      'Harga cabai melonjak karena hujan berkepanjangan merusak panen. Kenaikan ini terutama masuk komponen inflasi yang mana?',
      ['Inti', 'Harga yang diatur pemerintah', 'Bergejolak', 'Energi'],
      2,
      'Menurut Bank Indonesia, komponen bergejolak terutama dipengaruhi kejutan pada bahan makanan seperti panen dan gangguan alam. Kebijakan moneter tidak ditujukan untuk kejutan sementara seperti ini.',
    ),
    q(
      'makro4-q4',
      'Deposito memberi bunga 6 persen setahun dan inflasi tahun itu 4 persen. Berapa bunga riilnya menurut rumus pasti?',
      ['10,00 persen', 'Sekitar 1,92 persen', 'Tepat 2,00 persen', 'Minus 2,00 persen'],
      1,
      'Bunga riil sama dengan 1,06 dibagi 1,04 dikurangi satu, sekitar 1,92 persen. Perkiraan cepat 6 dikurangi 4 memberi 2 persen, dekat karena angkanya kecil.',
    ),
    q(
      'makro4-q5',
      'Inflasi Indonesia pada 1966 tercatat 635,3 persen. Harga barang di akhir tahun menjadi berapa kali harga awal tahun?',
      ['6,353 kali', '7,353 kali', '63,53 kali', '635,3 kali'],
      1,
      'Harga akhir sama dengan harga awal dikali 1 ditambah 6,353, yaitu 7,353 kali. Menurut batas Bank Indonesia, inflasi di atas 100 persen sudah tergolong hiperinflasi.',
    ),
  ],
  practice: {
    id: 'makroekonomi/inflasi',
    title: 'Praktik bab ini',
    items: [
      'Catat harga lima barang yang rutin kamu beli beserta jumlahnya sebulan, catat lagi harganya bulan depan, lalu hitung inflasi keranjangmu sendiri',
      'Buka BRS IHK BPS terbaru dan periksa apakah IHK bulan itu dibagi IHK bulan yang sama tahun lalu memberi inflasi year-on-year yang diumumkan',
      'Dari tabel andil kelompok di BRS terbaru, hitung berapa persen inflasi yang berasal dari kelompok makanan, minuman, dan tembakau',
      'Bandingkan kenaikan uang saku atau gajimu setahun terakhir dengan inflasi year-on-year, lalu hitung perubahan riilnya dengan rumus pasti',
      'Cari bunga deposito di satu bank, lalu hitung bunga riilnya terhadap inflasi year-on-year terbaru dan terhadap sasaran inflasi Bank Indonesia',
      'Cari bulan terakhir ketika BPS mencatat deflasi month-to-month, lalu periksa apakah inflasi inti bulan itu ikut negatif',
    ],
  },
});

const permintaanPenawaranAgregat = defineChapter({
  slug: 'permintaan-penawaran-agregat',
  number: 5,
  title: 'Permintaan dan Penawaran Agregat',
  summary:
    'Model permintaan dan penawaran agregat untuk membaca naik turunnya seluruh perekonomian. Kurva AD, SRAS, dan LRAS, kejutan penawaran dan stagflasi, pergeseran permintaan dan kesenjangan resesi, pandangan Keynesian dengan pengganda belanja, serta pandangan neoklasik dengan kurva Phillips dan ekspektasi. Contoh nyata dari pandemi 2020, kenaikan harga BBM September 2022, krisis minyak 1970an, data pengangguran dan inflasi Indonesia, dan penjelasan Nobel 1976, 1995, 2004, dan 2006.',
  objectives: [
    'Menjelaskan alasan kurva AD menurun, SRAS menanjak, dan LRAS tegak di PDB potensial',
    'Menghitung keseimbangan AD AS dan menentukan kesenjangan resesi atau kesenjangan inflasi',
    'Membedakan pergeseran AD dan pergeseran SRAS dari arah PDB riil dan tingkat harga',
    'Menjelaskan stagflasi dan peran ekspektasi serta upah dalam kejutan penawaran',
    'Menghitung pengganda belanja dengan dan tanpa kebocoran pajak dan impor',
    'Menjelaskan kurva Phillips, kritik Friedman, Phelps, dan Lucas, dan perpaduan pandangan Keynesian dan neoklasik',
  ],
  prerequisites: [{ category: 'makroekonomi', chapter: 'inflasi' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'Rilis PDB BPS 2019 sampai 2022, BRS No. 13/02/Th. XXIV, dan BRS No. 68/10/Th. XXV',
    'Siaran pers Kementerian ESDM 3 September 2022 dan halaman Moneter Bank Indonesia',
    'Penjelasan Nobel Ekonomi 1976, 1995, 2004, dan 2006 serta halaman sejarah inflasi Bundesbank',
  ],
  // 2026-11-27: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/makro5.py, termasuk keseimbangan dari garis AD dan SRAS di grafik.py,
  //     pengganda dengan dan tanpa kebocoran, kenaikan harga BBM, dan penyesuaian jangka panjang
  //   - kelima diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, tiga digambar ulang karena
  //     label titik tertimpa garis dan satu label garis hilang di luar bidang
  //   - rilis PDB 2019, 2020, triwulan II 2020, 2021, triwulan III 2022, dan 2022, BRS pertumbuhan 2020, rilis
  //     deflasi Juli sampai September 2020, BRS IHK September 2022, siaran ESDM, halaman Moneter BI, Bundesbank,
  //     dan penjelasan Nobel 1976, 1995, 2004, dan 2006
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - pertumbuhan 2021 ditulis 3,69 persen di rilis 2022 dan 3,70 persen di rilis 2023, jadi 5.1 memakai
  //     angka revisi dan menjadikannya kesalahan umum
  //   - data pengangguran dan inflasi Indonesia 2019 sampai 2025 tidak membentuk kurva Phillips yang rapi
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - fungsi diagram baru sempat bernama sama dengan fungsi lama di grafik.py
  //   - draf menulis landasan kebijakan di banyak negara, padahal Nobel 1995 menulis a number of countries
  reviewedAt: '2026-11-27',
  lessons: lessonsAdAs,
  quiz: [
    q(
      'makro5-q1',
      'Dalam satu tahun PDB riil turun dan inflasi melambat. Pergeseran apa yang paling cocok dengan pola itu?',
      [
        'AD bergeser ke kiri',
        'SRAS bergeser ke kiri',
        'AD bergeser ke kanan',
        'LRAS bergeser ke kanan',
      ],
      0,
      'PDB riil dan harga yang bergerak searah menandakan pergeseran AD. Keduanya turun, jadi AD bergeser ke kiri, seperti pada 2020 ketika ekonomi Indonesia menyusut 2,07 persen dan inflasi hanya 1,68 persen.',
    ),
    q(
      'makro5-q2',
      'Harga minyak dunia melonjak sehingga ongkos produksi semua perusahaan naik. Menurut model AD AS, apa yang terjadi dalam jangka pendek?',
      [
        'PDB riil naik dan harga naik',
        'PDB riil turun dan harga naik',
        'PDB riil turun dan harga turun',
        'Tidak ada yang berubah',
      ],
      1,
      'Ongkos yang naik menggeser SRAS ke kiri. PDB riil turun sementara harga naik, keadaan yang disebut stagflasi.',
    ),
    q(
      'makro5-q3',
      'MPC sebuah perekonomian 0,8 dan tidak ada pajak maupun impor. Belanja pemerintah naik Rp100 miliar. Berapa kenaikan total belanja menurut pengganda sederhana?',
      ['Rp80 miliar', 'Rp125 miliar', 'Rp500 miliar', 'Rp800 miliar'],
      2,
      'Pengganda sama dengan 1 dibagi 1 dikurangi 0,8, yaitu 5, sehingga totalnya Rp500 miliar. Membagi 1 dengan MPC memberi 1,25 dan Rp125 miliar, angka yang salah.',
    ),
    q(
      'makro5-q4',
      'Menurut penjelasan Nobel 2006 tentang karya Phelps, bila inflasi yang diharapkan naik 1 persen poin sementara pengangguran tetap, apa yang terjadi pada inflasi?',
      ['Tidak berubah', 'Naik 1 persen poin', 'Turun 1 persen poin', 'Naik 2 persen poin'],
      1,
      'Kurva Phillips dengan ekspektasi menyatakan kenaikan inflasi yang diharapkan sebesar satu poin menaikkan inflasi sebesar satu poin pada tingkat pengangguran yang sama.',
    ),
    q(
      'makro5-q5',
      'Pada September 2022 inflasi bulanan Indonesia 1,17 persen dengan andil bensin 0,89 poin, sementara inflasi inti bulanan hanya 0,30 persen. Pergeseran apa yang paling menjelaskan lonjakan itu?',
      [
        'AD ke kanan karena belanja masyarakat melonjak',
        'SRAS ke kiri karena harga BBM dinaikkan',
        'LRAS ke kanan karena produktivitas naik',
        'AD ke kiri karena ekspor turun',
      ],
      1,
      'Kenaikan harga BBM pada 3 September 2022 menaikkan ongkos banyak usaha sekaligus. Komponen harga yang diatur pemerintah memberi andil 1,11 poin dari 1,17 persen, jejak kejutan penawaran.',
    ),
  ],
  practice: {
    id: 'makroekonomi/permintaan-penawaran-agregat',
    title: 'Praktik bab ini',
    items: [
      'Gambar kurva AD, SRAS, dan LRAS dengan garis rekaanmu sendiri, lalu hitung keseimbangan dan kesenjangannya',
      'Pilih satu tahun dari rilis PDB BPS dan tabel target inflasi Bank Indonesia, lalu tentukan apakah pola pertumbuhan dan inflasinya lebih cocok dengan pergeseran AD atau SRAS',
      'Tulis tiga peristiwa berita terbaru dan tentukan apakah masing-masing menggeser AD, SRAS, atau LRAS, beserta arahnya',
      'Hitung pengganda untuk MPC, tarif pajak, dan MPM pilihanmu, lalu bandingkan dengan pengganda tanpa kebocoran',
      'Buat tabel TPT Agustus dan inflasi setahun Indonesia untuk tahun-tahun terbaru, lalu periksa apakah polanya mirip kurva Phillips',
      'Baca halaman Moneter Bank Indonesia dan cari kalimat yang menunjukkan peran ekspektasi inflasi dalam kebijakannya',
    ],
  },
});

const uangDanPerbankan = defineChapter({
  slug: 'uang-dan-perbankan',
  number: 6,
  title: 'Uang dan Perbankan',
  summary:
    'Uang dan bank sebagai jantung perekonomian. Fungsi uang dan Rupiah termasuk Rupiah digital, ukuran uang beredar M0, M1, dan M2, neraca bank dan risikonya, penciptaan uang oleh kredit bank, serta pengawasan bank oleh OJK dan penjaminan simpanan oleh LPS. Contoh nyata dari laporan uang beredar Bank Indonesia Oktober 2026, penurunan giro wajib minimum akhir 2026, artikel Bank of England tentang penciptaan uang, dan krisis perbankan 1998.',
  objectives: [
    'Menjelaskan masalah barter dan empat fungsi uang serta ketentuan Rupiah dalam Undang-Undang Mata Uang',
    'Membedakan uang primer, M1, uang kuasi, dan M2 serta menghitung porsinya dari data Bank Indonesia',
    'Membaca neraca bank dan menghitung dampak kredit macet dan penarikan besar terhadap modal dan cadangan',
    'Menjelaskan penciptaan uang menurut buku teks dan menurut Bank of England beserta batasnya',
    'Menghitung simpanan yang dijamin LPS dengan batas nilai dan tingkat bunga penjaminan',
    'Menjelaskan pelajaran krisis perbankan 1998 dan alasan penjaminan simpanan dibatasi',
  ],
  prerequisites: [{ category: 'makroekonomi', chapter: 'permintaan-penawaran-agregat' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'Laporan Uang Beredar Oktober 2026 dan Laporan Kebijakan Moneter Triwulan III 2026 Bank Indonesia',
    'UU 7 Tahun 2011 sebagaimana diubah UU 4 Tahun 2023, dan UU OJK sebagaimana diubah terakhir UU 4 Tahun 2026',
    'Bank of England Quarterly Bulletin 2014 Q1 dan halaman Lembaga Penjamin Simpanan',
  ],
  // 2026-11-27: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/makro6.py, termasuk komponen M2, porsi uang kartal, rasio M2 terhadap
  //     M0, neraca bank ilustrasi, penciptaan simpanan, dan simpanan yang dijamin LPS
  //   - ketiga diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, satu digambar ulang karena
  //     label cadangan meluap dari segmennya
  //   - teks UU 7/2011, perubahan Pasal 2 dan Pasal 14A oleh UU 4/2023, dan Pasal 6 UU OJK menurut UU 4/2026,
  //     termasuk bukti bahwa UU 4/2026 tidak menyentuh UU Mata Uang
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - uang tunai hanya sekitar 11,67 persen dari M2 Oktober 2026
  //   - rasio M2 terhadap M0 adjusted sekitar 4,72, jauh dari pengganda buku teks dengan GWM 7 persen
  //   - bunga simpanan berjangka Oktober 2026 berada di atas TBP bank umum
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - alamat JDIH UU 7/2011 sempat ditebak dan membuka sebuah Peraturan Bupati
  //   - draf mengaitkan penurunan GWM dengan kenaikan BI-Rate, padahal siaran BI-Rate tidak menyebut GWM
  //   - hasil pencarian menyebut siaran pers September untuk TBP, padahal isinya keputusan Mei
  reviewedAt: '2026-11-27',
  lessons: lessonsUangBank,
  quiz: [
    q(
      'makro6-q1',
      'Sistem barter membutuhkan kebetulan ganda. Fungsi uang mana yang paling langsung menghapus masalah itu?',
      ['Satuan hitung', 'Alat tukar', 'Penyimpan nilai', 'Ukuran pembayaran tertunda'],
      1,
      'Uang sebagai alat tukar diterima semua orang, sehingga penjual tidak perlu menemukan pembeli yang kebetulan punya barang yang ia butuhkan.',
    ),
    q(
      'makro6-q2',
      'Pada Oktober 2026 M1 sebesar Rp6.102,4 triliun dan M2 sebesar Rp10.698,0 triliun. Berapa porsi M1 dalam M2?',
      ['Sekitar 11,7 persen', 'Sekitar 42,2 persen', 'Sekitar 57,0 persen', 'Sekitar 175,3 persen'],
      2,
      'Porsi M1 sama dengan 6.102,4 dibagi 10.698,0, dikali 100, sekitar 57,0 persen, sama dengan yang ditulis Bank Indonesia.',
    ),
    q(
      'makro6-q3',
      'Sebuah bank punya kredit Rp700 miliar dan modal Rp100 miliar. Kira-kira berapa persen kredit yang boleh macet sebelum modalnya habis?',
      [
        'Sekitar 10,00 persen',
        'Sekitar 14,29 persen',
        'Sekitar 70,00 persen',
        'Sekitar 100,00 persen',
      ],
      1,
      'Kerugian kredit dikurangkan dari modal. Modal Rp100 miliar habis bila kredit macet Rp100 miliar, yaitu 100 dibagi 700, sekitar 14,29 persen kredit.',
    ),
    q(
      'makro6-q4',
      'Menurut artikel Bank of England tahun 2014, bagaimana sebagian besar uang dalam perekonomian modern diciptakan?',
      [
        'Bank sentral mencetak uang kertas baru',
        'Bank umum memberi pinjaman, yang sekaligus menciptakan simpanan',
        'Penabung menyetor uang ke bank',
        'Pemerintah menerbitkan obligasi',
      ],
      1,
      'Artikel itu menjelaskan bahwa setiap kali bank memberi pinjaman, bank sekaligus menciptakan simpanan yang sama besar di rekening peminjam, sehingga tercipta uang baru.',
    ),
    q(
      'makro6-q5',
      'Seorang nasabah menyimpan Rp1,5 miliar di Bank A dan Rp1,5 miliar di Bank B, semuanya dengan bunga di bawah TBP. Berapa simpanan yang dijamin LPS?',
      ['Rp1,5 miliar', 'Rp2 miliar', 'Rp3 miliar', 'Rp4 miliar'],
      2,
      'Batas Rp2 miliar berlaku per nasabah per bank. Simpanan di masing-masing bank berada di bawah batas, sehingga keduanya dijamin penuh, Rp3 miliar.',
    ),
  ],
  practice: {
    id: 'makroekonomi/uang-dan-perbankan',
    title: 'Praktik bab ini',
    items: [
      'Catat semua cara kamu membayar selama seminggu, lalu kelompokkan menjadi uang kartal, uang giral, dan uang elektronik',
      'Buka laporan uang beredar Bank Indonesia terbaru, lalu hitung porsi uang kartal dan porsi M1 dalam M2',
      'Susun neraca sebuah bank rekaan, lalu hitung modal yang tersisa bila 3 persen dan 8 persen kreditnya macet',
      'Jelaskan dengan kata-katamu sendiri perbedaan cerita buku teks dan penjelasan Bank of England tentang penciptaan uang',
      'Periksa bunga tabunganmu dan bandingkan dengan tingkat bunga penjaminan LPS yang sedang berlaku',
      'Hitung simpanan yang dijamin LPS untuk sebuah keluarga rekaan yang menyimpan uang di beberapa rekening dan beberapa bank',
    ],
  },
});

const kebijakanMoneter = defineChapter({
  slug: 'kebijakan-moneter',
  number: 7,
  title: 'Kebijakan Moneter',
  summary:
    'Bank sentral dan kebijakan moneter. Mandat dan independensi Bank Indonesia menurut Undang-Undang Bank Indonesia yang terakhir diubah Undang-Undang Nomor 4 Tahun 2026, BI-Rate dan koridor suku bunga, operasi moneter, empat jalur transmisi dan efek tundanya, Federal Reserve dan mandat gandanya, serta kerangka target inflasi. Contoh nyata dari kenaikan BI-Rate November 2026, pernyataan FOMC September dan Oktober 2026, dan pencapaian sasaran inflasi 2016 sampai 2025.',
  objectives: [
    'Menjelaskan tujuan, tugas, dan independensi Bank Indonesia menurut undang-undang yang berlaku terakhir',
    'Menghitung koridor suku bunga dan perubahan BI-Rate dalam basis poin',
    'Menjelaskan empat jalur transmisi kebijakan moneter dan efek tundanya',
    'Membandingkan susunan, mandat, dan sasaran inflasi Federal Reserve dengan Bank Indonesia',
    'Menghitung selisih inflasi dari titik tengah sasaran dan menilai pencapaian sasaran',
    'Menjelaskan alasan sasaran inflasi diumumkan dan peran kredibilitas',
  ],
  prerequisites: [{ category: 'makroekonomi', chapter: 'uang-dan-perbankan' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'UU 23 Tahun 1999 sebagaimana diubah UU 4 Tahun 2023 dan terakhir UU 4 Tahun 2026',
    'Siaran pers BI-Rate November 2026, halaman Moneter, dan Laporan Kebijakan Moneter Triwulan III 2026 Bank Indonesia',
    'Halaman FOMC dan pernyataan FOMC September dan Oktober 2026, serta halaman kebijakan moneter Bank of England',
  ],
  // 2026-11-28: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/makro7.py, termasuk koridor suku bunga, total kenaikan BI-Rate, total
  //     kenaikan dan penurunan kisaran target Fed per periode, dan selisih inflasi dari titik tengah sasaran
  //   - keempat diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, diagram Fed digambar ulang
  //     karena garis batas bawah pita tidak terlihat
  //   - Pasal 4, 8, 9, dan 10 UU BI menurut UU 4/2023, dan Pasal 7 dan 43 menurut UU 4/2026, dibaca dari teks
  //     kedua undang-undang itu
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - inflasi 2016 sampai 2025 berada di bawah titik tengah sasaran pada delapan dari sepuluh tahun
  //   - halaman JDIH UU 23/1999 belum mencatat UU 4/2026, dan halaman Moneter Bank Indonesia menyebut UU 4/2026 di
  //     bagian tujuan tetapi masih UU 4/2023 di bagian transparansi
  //   - BI-Rate dinaikkan November 2026 ketika inflasi masih di dalam rentang sasaran
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - alamat pernyataan FOMC sempat ditebak dan berbalas 404, lalu diambil dari kalender FOMC
  //   - draf menyebut keputusan 17 Maret 2026 sebagai tetap, padahal keputusan sebelumnya tidak tampil di halaman
  //   - draf menyebut jumlah penduduk tanpa sumber dan menempatkan FOMC di Washington tanpa sumber
  //   - draf menyebut halaman Moneter BI hanya mengutip UU 4/2023, padahal bagian tujuannya sudah mengutip UU 4/2026
  reviewedAt: '2026-11-28',
  lessons: lessonsMoneter,
  quiz: [
    q(
      'makro7-q1',
      'Menurut Pasal 43 Undang-Undang Bank Indonesia yang terakhir diubah Undang-Undang Nomor 4 Tahun 2026, apa hak menteri yang hadir di RDG untuk kebijakan moneter?',
      [
        'Hak bicara dan hak suara',
        'Hak bicara tanpa hak suara',
        'Hak membatalkan keputusan',
        'Menteri tidak boleh hadir',
      ],
      1,
      'Pasal 43 menyebut RDG kebijakan moneter dihadiri satu orang menteri atau lebih yang mewakili pemerintah dengan hak bicara tanpa hak suara, sehingga keputusan tetap di tangan Bank Indonesia.',
    ),
    q(
      'makro7-q2',
      'Setelah RDG November 2026, BI-Rate 6,00 persen, Deposit Facility 5,25 persen, dan Lending Facility 6,75 persen. Berapa lebar koridor suku bunganya?',
      ['75 basis poin', '125 basis poin', '150 basis poin', '600 basis poin'],
      2,
      'Lebar koridor sama dengan Lending Facility dikurangi Deposit Facility, yaitu 6,75 dikurangi 5,25, sebesar 1,50 poin atau 150 basis poin.',
    ),
    q(
      'makro7-q3',
      'Jalur transmisi mana yang bekerja lewat selisih suku bunga dengan luar negeri dan aliran modal asing?',
      ['Jalur suku bunga', 'Jalur nilai tukar', 'Jalur harga aset', 'Jalur ekspektasi'],
      1,
      'Menurut Bank Indonesia, kenaikan BI-Rate memperlebar selisih suku bunga dengan luar negeri, mendorong modal asing masuk, dan membuat rupiah menguat sehingga tekanan inflasi turun.',
    ),
    q(
      'makro7-q4',
      'Apa yang disebut mandat ganda Federal Reserve?',
      [
        'Inflasi rendah dan nilai tukar dolar yang stabil',
        'Lapangan kerja maksimum dan harga yang stabil',
        'Pertumbuhan tinggi dan surplus perdagangan',
        'Stabilitas sistem pembayaran dan sistem keuangan',
      ],
      1,
      'Menurut Federal Reserve, Kongres menugaskannya menjalankan kebijakan moneter untuk mendukung lapangan kerja maksimum dan harga yang stabil, yang disebut mandat ganda.',
    ),
    q(
      'makro7-q5',
      'Inflasi 2022 sebesar 5,51 persen, sedangkan sasarannya 3 persen dengan rentang 1 persen ke atas dan ke bawah. Berapa selisihnya dari titik tengah sasaran?',
      [
        '0,51 poin, di dalam rentang',
        '1,51 poin, di atas rentang',
        '2,51 poin, di atas rentang',
        '2,51 poin, di dalam rentang',
      ],
      2,
      'Selisihnya 5,51 dikurangi 3, yaitu 2,51 poin. Batas atas rentang 4 persen, sehingga inflasi 2022 berada di atas rentang sasaran.',
    ),
  ],
  practice: {
    id: 'makroekonomi/kebijakan-moneter',
    title: 'Praktik bab ini',
    items: [
      'Baca siaran pers RDG Bank Indonesia terbaru, lalu catat BI-Rate, Deposit Facility, Lending Facility, dan alasan keputusannya',
      'Hitung lebar koridor suku bunga dan perubahan BI-Rate dalam basis poin dari siaran pers itu',
      'Pilih satu langkah kebijakan dari siaran pers itu dan golongkan ke dalam kebijakan moneter, makroprudensial, atau sistem pembayaran',
      'Bandingkan bunga deposito di bankmu sebelum dan sesudah sebuah perubahan BI-Rate, lalu catat berapa bulan bank itu menyesuaikannya',
      'Baca pernyataan FOMC terbaru, lalu catat kisaran target, hasil pemungutan suara, dan alasan keputusannya',
      'Hitung selisih inflasi tahun lalu dari titik tengah sasaran Bank Indonesia dan tentukan apakah berada di dalam rentangnya',
    ],
  },
});

const kebijakanFiskal = defineChapter({
  slug: 'kebijakan-fiskal',
  number: 8,
  title: 'Kebijakan Fiskal dan APBN',
  summary:
    'APBN sebagai alat kebijakan fiskal. Susunan dan fungsi APBN menurut Undang-Undang Keuangan Negara, postur APBN 2026, defisit dan keseimbangan primer, batas 3 persen dan 60 persen PDB beserta pelonggarannya pada 2020 sampai 2022, kebijakan diskresioner dan stabilisator otomatis, crowding out, serta cara membaca laporan realisasi APBN. Contoh nyata dari Undang-Undang APBN 2026, paparan APBN KiTa Januari dan November 2026, Nota Keuangan RAPBN 2023 dan 2026, dan putusan Mahkamah Konstitusi tentang anggaran pendidikan.',
  objectives: [
    'Menjelaskan susunan dan tiga fungsi ekonomi APBN serta membaca postur APBN 2026',
    'Membedakan defisit dan keseimbangan primer dan menurunkan pembayaran bunga utang dari keduanya',
    'Menjelaskan batas defisit dan utang dalam Undang-Undang Keuangan Negara dan pelonggarannya lewat Perppu Nomor 1 Tahun 2020',
    'Membedakan kebijakan diskresioner dan stabilisator otomatis serta menghitung pajak penghasilan progresif',
    'Menjelaskan crowding out dengan model pasar dana pinjaman dan versi perekonomian terbuka menurut Mundell',
    'Membaca laporan realisasi APBN dengan pembanding waktu dan jenis angka yang tepat',
  ],
  prerequisites: [{ category: 'makroekonomi', chapter: 'kebijakan-moneter' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'UU 17 Tahun 2003, UU 17 Tahun 2025 tentang APBN 2026, dan Perppu 1 Tahun 2020 yang ditetapkan UU 2 Tahun 2020',
    'Paparan APBN KiTa 8 Januari dan 13 November 2026 serta Nota Keuangan RAPBN 2023 dan 2026 Kementerian Keuangan',
    'Halaman Komisi Eropa tentang prosedur defisit berlebihan dan siaran pers Nobel Ekonomi 1976 dan 1999',
  ],
  // 2026-11-28: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/makro8.py, termasuk postur dan porsi APBN 2026, bunga utang dari keseimbangan
  //     primer, rincian pembiayaan, pajak penghasilan progresif, pasar dana pinjaman, dan persen realisasi
  //   - kelima diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dua digambar ulang karena label
  //     ditimpa garis dan judul bertabrakan dengan keterangan
  //   - Pasal 3, 11, dan 12 UU 17/2003, Pasal 1, 3 sampai 9, 22, 23, dan 29 UU 17/2025, Pasal 2 Perppu 1/2020,
  //     termasuk bukti bahwa UU 7/2021 hanya mencabut Pasal 5 ayat (1) huruf b Perppu dan UU 6/2023 hanya
  //     mengubah Pasal 2 dan 26 UU PPh
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - defisit sementara 2025 sebesar 2,92 persen PDB, hanya 0,08 poin di bawah batas, karena pendapatan 91,72 persen
  //   - RAPBN 2026 mengusulkan defisit 2,48 persen, undang-undangnya menetapkan 2,68 persen
  //   - satu Nota Keuangan menulis defisit 2024 sebesar 2,30 persen di Tabel 5.1 dan 2,29 persen di Bab 6
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - CBO dipilih untuk crowding out, tetapi cbo.gov memasang DataDome, jadi diganti Nota Keuangan RAPBN 2023
  //   - EUR-Lex sempat dipakai untuk ambang 3 dan 60 persen Uni Eropa, tetapi kini memasang tantangan AWS WAF,
  //     jadi diganti halaman Komisi Eropa dan salinan EUR-Lex dihapus
  //   - draf menyebut subsidi dan bunga utang sebagai belanja non K/L, padahal Pasal 8 tidak menyebutnya
  //   - draf menyebut keseimbangan primer 2023 Rp92,2 triliun sebagai angka sementara tanpa sumber yang menyebutnya
  //   - draf menyatakan crowding out biasanya tidak penuh dalam praktik tanpa sumber
  reviewedAt: '2026-11-28',
  lessons: lessonsFiskal,
  quiz: [
    q(
      'makro8-q1',
      'Menurut Pasal 11 Undang-Undang Keuangan Negara, APBN terdiri atas apa?',
      [
        'Anggaran pendapatan, anggaran belanja, dan pembiayaan',
        'Penerimaan pajak, penerimaan bukan pajak, dan hibah',
        'Belanja pusat, transfer ke daerah, dan subsidi',
        'Defisit, utang, dan bunga utang',
      ],
      0,
      'Pasal 11 ayat (2) menyebut APBN terdiri atas anggaran pendapatan, anggaran belanja, dan pembiayaan. Pajak, penerimaan bukan pajak, dan hibah adalah rincian pendapatan.',
    ),
    q(
      'makro8-q2',
      'Dalam APBN 2026 keseimbangan primer minus Rp89,7 triliun dan defisit Rp689,1 triliun. Berapa pembayaran bunga utang yang direncanakan?',
      ['Rp89,7 triliun', 'Rp599,4 triliun', 'Rp689,1 triliun', 'Rp778,8 triliun'],
      1,
      'Keseimbangan primer tidak menghitung bunga utang, sedangkan defisit menghitungnya. Selisih minus 89,7 dan minus 689,1 adalah bunga utang, yaitu Rp599,4 triliun.',
    ),
    q(
      'makro8-q3',
      'Mana yang termasuk stabilisator otomatis?',
      [
        'Pelebaran defisit lewat Perppu Nomor 1 Tahun 2020',
        'Pajak penghasilan bertarif progresif',
        'Program baru yang disahkan dalam APBN perubahan',
        'Langkah darurat menurut Pasal 29 Undang-Undang APBN 2026',
      ],
      1,
      'Pajak penghasilan bertarif progresif turun dengan sendirinya ketika penghasilan turun, tanpa keputusan baru. Tiga pilihan lain perlu diputuskan lebih dulu, jadi termasuk kebijakan diskresioner.',
    ),
    q(
      'makro8-q4',
      'Dalam ilustrasi pasar dana pinjaman, pemerintah meminjam 100 triliun rupiah, suku bunga naik dari 6 menjadi 7 persen, dan investasi swasta turun dari 400 menjadi 350 triliun rupiah. Berapa investasi swasta yang terdesak?',
      ['0 triliun rupiah', '50 triliun rupiah', '100 triliun rupiah', '450 triliun rupiah'],
      1,
      'Investasi swasta turun dari 400 menjadi 350, jadi 50 triliun rupiah terdesak. Separuh lainnya dari pinjaman pemerintah dipenuhi tabungan yang bertambah karena suku bunga naik.',
    ),
    q(
      'makro8-q5',
      'Laporan realisasi APBN sampai 31 Oktober sebaiknya dibandingkan dengan berapa persen tahun anggaran yang sudah berjalan?',
      ['Sekitar 50,00 persen', 'Sekitar 78,00 persen', 'Sekitar 83,33 persen', '100 persen'],
      2,
      'Sampai 31 Oktober sudah berjalan 10 dari 12 bulan, yaitu sekitar 83,33 persen tahun anggaran.',
    ),
  ],
  practice: {
    id: 'makroekonomi/kebijakan-fiskal',
    title: 'Praktik bab ini',
    items: [
      'Buka paparan APBN KiTa terbaru, lalu catat pendapatan, belanja, keseimbangan primer, dan defisit beserta persen dari targetnya',
      'Hitung pembayaran bunga utang dari selisih keseimbangan primer dan defisit dalam paparan itu',
      'Bandingkan persen realisasi belanja dengan bagian tahun anggaran yang sudah berjalan',
      'Hitung pajak penghasilan sebuah penghasilan kena pajak rekaan dengan tarif Pasal 17, lalu hitung ulang bila penghasilannya turun',
      'Cari satu berita tentang APBN, lalu tentukan apakah angkanya rancangan, undang-undang, realisasi sementara, atau angka audit',
      'Gambar ulang pasar dana pinjaman dengan garis tabunganmu sendiri dan hitung investasi swasta yang terdesak',
    ],
  },
});

const ekonomiInternasional = defineChapter({
  slug: 'ekonomi-internasional',
  number: 9,
  title: 'Ekonomi Internasional',
  summary:
    'Hubungan perekonomian Indonesia dengan dunia. Proteksi perdagangan dan siapa yang menanggung bea masuk, neraca pembayaran dan cara membaca tabelnya, kurs dan pasar valuta asing termasuk kurs riil dan paritas daya beli, serta pilihan sistem kurs, trilema Mundell, dan aliran modal. Contoh nyata dari bea masuk tindakan pengamanan benang 2026, Neraca Pembayaran Indonesia triwulan III 2026, JISDOR November 2026, sejarah sistem kurs Indonesia sampai 14 Agustus 1997, dan sistem kurs terkait Hong Kong.',
  objectives: [
    'Menghitung siapa yang untung dan rugi dari bea masuk dan kuota dalam pasar barang impor',
    'Menjelaskan tindakan pengamanan, antidumping, dan imbalan menurut Undang-Undang Perdagangan dan aturan WTO',
    'Membaca neraca pembayaran dari transaksi berjalan sampai cadangan devisa, termasuk aturan tanda dan revisi angka',
    'Menghitung apresiasi dan depresiasi dari dua sisi serta menjelaskan kurs riil dan paritas daya beli',
    'Membedakan sistem kurs tetap, mengambang terkendali, dan mengambang beserta sejarahnya di Indonesia',
    'Menjelaskan trilema Mundell dan perbedaan investasi langsung dengan investasi portofolio',
  ],
  prerequisites: [{ category: 'makroekonomi', chapter: 'kebijakan-fiskal' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'UU 7 Tahun 2014 sebagaimana diubah UU 6 Tahun 2023, PMK 37 Tahun 2026, UU 24 Tahun 1999, dan PP 36 Tahun 2023 sebagaimana diubah terakhir PP 21 Tahun 2026',
    'Laporan NPI Triwulan III 2026, JISDOR November 2026, dan Seri Kebanksentralan No. 24 Bank Indonesia',
    'World Bank API v2 diperbarui 11 November 2026, halaman WTO dan HKMA, dan siaran pers Nobel Ekonomi 1999',
  ],
  // 2026-11-28: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/makro9.py, termasuk luas daerah bea masuk dan kuota, komponen NPI triwulan III
  //     dan II 2026, persen kurs dari dua sisi, kurs riil, rasio tingkat harga, tiga devaluasi, dan rentang Hong Kong
  //   - kelima diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, tiga digambar ulang karena label
  //     ditimpa garis atau legenda
  //   - Pasal 54 dan 67 sampai 72 UU 7/2014 beserta bukti bahwa Pasal 46 UU 6/2023 tidak menyentuhnya, Pasal 1 sampai 5
  //     UU 24/1999 dan penjelasannya, Pasal 7 PP 36/2023 hasil PP 8/2025 beserta daftar pasal yang diubah PP 2/2026
  //     dan PP 21/2026, dan Pasal 10A UU BI hasil UU 4/2023
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - NPI triwulan III 2026 surplus walaupun transaksi berjalan defisit, karena transaksi modal dan finansial
  //     lebih besar
  //   - transaksi berjalan triwulan II 2026 direvisi dari defisit 12.487 menjadi 12.592 juta dolar AS
  //   - penjelasan UU 24/1999 menyebut devisa bebas sejak 1970, Seri Kebanksentralan No. 24 menyebut PP 1/1982
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - draf menyebut lonjakan impor triwulan II 2026 terutama dari migas, padahal impor nonmigas naik 10.063 dan
  //     migas 5.097 juta dolar AS
  //   - draf menyebut Rp17.500 di APBN KiTa sebagai perkiraan rata-rata setahun, padahal kolomnya outlook laporan semester
  //   - ringkasan hasil pencarian menyebut prakiraan defisit transaksi berjalan 2026 dalam rentang persen PDB yang
  //     tidak ditemukan di laporan NPI, jadi tidak dipakai
  //   - data.worldbank.org menjawab 403 untuk klien otomatis dan tidak diakali, jadi seri Bank Dunia dirujuk lewat
  //     api.worldbank.org
  reviewedAt: '2026-11-28',
  lessons: lessonsInternasional,
  quiz: [
    q(
      'makro9-q1',
      'Dalam ilustrasi, bea masuk 5 ribu rupiah per unit menaikkan harga dari 50 menjadi 55 dan menurunkan impor dari 200 menjadi 100 ribu unit. Berapa penerimaan bea masuk?',
      ['250 juta rupiah', '500 juta rupiah', '1.000 juta rupiah', '1.625 juta rupiah'],
      1,
      'Bea masuk dipungut dari impor sesudah bea masuk berlaku, yaitu 100 ribu unit dikali 5 ribu rupiah, sama dengan 500 juta rupiah. Angka 1.000 muncul bila keliru memakai impor sebelum bea masuk.',
    ),
    q(
      'makro9-q2',
      'Pada triwulan III 2026 transaksi berjalan defisit 2.022 juta dolar AS, transaksi modal dan finansial surplus 2.079, dan selisih perhitungan bersih 23. Berapa neraca keseluruhan?',
      [
        'Defisit 2.022 juta dolar AS',
        'Surplus 57 juta dolar AS',
        'Surplus 80 juta dolar AS',
        'Surplus 2.102 juta dolar AS',
      ],
      2,
      'Minus 2.022 ditambah 2.079 menghasilkan total 57, lalu ditambah selisih perhitungan bersih 23 menjadi neraca keseluruhan 80 juta dolar AS, yang dibulatkan siaran pers menjadi surplus 0,1 miliar dolar AS.',
    ),
    q(
      'makro9-q3',
      'Kurs rata-rata naik dari Rp2.909 per dolar AS pada 1997 menjadi Rp10.014 pada 1998. Kira-kira berapa persen nilai rupiah dalam dolar turun?',
      ['Sekitar 71 persen', 'Sekitar 100 persen', 'Sekitar 244 persen', 'Sekitar 344 persen'],
      0,
      'Nilai rupiah dalam dolar turun 1 dikurangi 2.909 dibagi 10.014, sekitar 71 persen. Angka 244 persen adalah kenaikan harga dolar dalam rupiah, dan sebuah mata uang tidak bisa kehilangan lebih dari 100 persen nilainya.',
    ),
    q(
      'makro9-q4',
      'Menurut Pasal 5 Undang-Undang Nomor 24 Tahun 1999, bagaimana sistem nilai tukar ditetapkan?',
      [
        'Bank Indonesia menetapkannya sendiri',
        'Bank Indonesia mengajukan, Pemerintah menetapkan',
        'DPR menetapkannya dalam undang-undang APBN',
        'Ditentukan pasar valuta asing tanpa keputusan siapa pun',
      ],
      1,
      'Pasal 5 menyebut Bank Indonesia mengajukan sistem nilai tukar untuk ditetapkan Pemerintah, dan penjelasannya menyebut penetapan itu dengan Keputusan Presiden. Bank Indonesia lalu melaksanakan kebijakan nilai tukar berdasarkan sistem itu.',
    ),
    q(
      'makro9-q5',
      'Menurut hasil Mundell dalam siaran pers Nobel Ekonomi 1999, apa yang terjadi pada kebijakan moneter bila modal bebas berpindah?',
      [
        'Bisa mengejar kurs dan tingkat harga sekaligus',
        'Hanya bisa diarahkan ke kurs atau ke tingkat harga, tidak keduanya',
        'Tidak berpengaruh pada perekonomian sama sekali',
        'Hanya bisa dijalankan bila kurs dipatok',
      ],
      1,
      'Siaran pers itu menyebut kebijakan moneter dengan mobilitas modal yang bebas bisa diarahkan ke sasaran luar negeri seperti kurs atau ke sasaran dalam negeri seperti tingkat harga, tetapi tidak keduanya sekaligus.',
    ),
  ],
  practice: {
    id: 'makroekonomi/ekonomi-internasional',
    title: 'Praktik bab ini',
    items: [
      'Hitung ulang dampak bea masuk dengan garis permintaan dan penawaranmu sendiri, termasuk kedua segitiga deadweight loss',
      'Cari satu peraturan menteri keuangan tentang bea masuk tindakan pengamanan atau antidumping di JDIH BPK, lalu catat barang, besaran, dan lamanya',
      'Buka siaran pers neraca pembayaran terbaru Bank Indonesia, lalu susun transaksi berjalan sampai neraca keseluruhan dari tabel lampirannya',
      'Catat JISDOR sepuluh hari kerja terakhir dan hitung perubahannya dari dua sisi',
      'Hitung kurs riil untuk satu barang yang kamu tahu harganya di Indonesia dan di negara lain',
      'Tandai di diagram kurs rupiah tahunan kapan setiap sistem kurs berlaku, lalu jelaskan kenapa lonjakan 1997 baru terlihat penuh pada 1998',
    ],
  },
});

const krisisEkonomi = defineChapter({
  slug: 'krisis-ekonomi',
  number: 10,
  title: 'Krisis Ekonomi',
  summary:
    'Tiga krisis besar dibaca dengan alat dari sembilan bab sebelumnya. Krisis 1997 dan 1998 dari serangan terhadap baht sampai likuidasi 16 bank, krisis keuangan global 2008 dengan teori bank run dari Nobel Ekonomi 2022 dan respons Federal Reserve, serta pandemi 2020 dengan pembelian SBN oleh Bank Indonesia di pasar perdana. Contoh nyata dari data pertumbuhan dua belas perekonomian, Undang-Undang Nomor 9 Tahun 2016 tentang krisis sistem keuangan, Perppu jaring pengaman 2008 yang dicabut, dan Laporan Keuangan Tahunan Bank Indonesia 2020.',
  objectives: [
    'Menjelaskan definisi krisis sistem keuangan dan bank sistemik menurut Undang-Undang Nomor 9 Tahun 2016',
    'Menelusuri jalannya krisis 1997 dan 1998 dari krisis mata uang ke krisis perbankan beserta dampaknya',
    'Menjelaskan kenapa bank rapuh terhadap bank run dan peran penjaminan simpanan menurut Nobel Ekonomi 2022',
    'Membandingkan pertumbuhan 1998, 2009, dan 2020 di beberapa perekonomian',
    'Menjelaskan susunan dan tugas KSSK serta nasib Perppu jaring pengaman sistem keuangan 2008',
    'Menjelaskan pembelian SBN oleh Bank Indonesia di pasar perdana pada 2020 dan pembagian bebannya',
  ],
  prerequisites: [{ category: 'makroekonomi', chapter: 'ekonomi-internasional' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'UU 9 Tahun 2016 sebagaimana diubah Perppu 1 Tahun 2020, UU 4 Tahun 2023, dan UU 4 Tahun 2026, serta UU 11 Tahun 2015',
    'Seri Kebanksentralan No. 24 dan Laporan Keuangan Tahunan Bank Indonesia Tahun 2020',
    'World Bank API v2 diperbarui 11 November 2026, pernyataan FOMC 16 Desember 2008, dan Nobel Ekonomi 2022',
  ],
  // 2026-11-28: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/makro10.py, termasuk indeks PDB riil 1997 sampai 2003, perubahan kurs dari dua
  //     sisi, neraca bank ilustrasi, pembagian beban SBN, dan perbandingan tiga krisis
  //   - keempat diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, satu digambar ulang karena label
  //     1998 menimpa sumbu
  //   - Pasal 1 sampai 6 UU 9/2016 beserta bukti bahwa Perppu 1/2020, Pasal 276 UU 4/2023, dan UU 4/2026 tidak
  //     mengubahnya, Pasal 16 dan 28 Perppu 1/2020, dan Menimbang UU 11/2015
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - Bank Dunia mencatat inflasi 1998 sebesar 58,45 persen, angka ketiga selain 77,6 dan 60 persen dari Bab 4
  //   - perekonomian dunia hanya menyusut pada 2009 dan 2020 dalam seri 1990 sampai 2025
  //   - UU 4/2026 mengubah Pasal 16C dan 20B UU 9/2016 lewat Pasal 276 UU 4/2023, tetapi halaman JDIH UU 9/2016
  //     belum mencantumkannya
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - draf menyebut negara maju tetap tumbuh pada 1998, padahal Jepang menyusut 1,77 persen
  //   - draf menyebut BI dilarang membeli SBN di pasar perdana sebelum 2020 tanpa sumber yang memuat larangan itu
  //   - draf menyebut inflasi Bank Dunia sebagai rata-rata tahunan, padahal keterangan indikatornya tidak
  //   - draf menyebut prinsip keempat Keputusan Bersama sebagai pembeli siaga, padahal teksnya last resort
  //   - ringkasan hasil pencarian menyebut tanggal 30 September 2009 di UU 11/2015 sebagai salah ketik tanpa dasar
  reviewedAt: '2026-11-28',
  lessons: lessonsKrisis,
  quiz: [
    q(
      'makro10-q1',
      'Bila PDB riil 1997 sama dengan 100 dan PDB riil 1998 menyusut 13,13 persen, berapa indeks PDB riil 1998?',
      ['13,13', '86,87', '100,00', '113,13'],
      1,
      'Indeksnya 100 dikali 1 dikurangi 0,1313, yaitu 86,87. Karena pertumbuhan dihitung berantai, butuh sampai 2003 untuk kembali melampaui 100.',
    ),
    q(
      'makro10-q2',
      'Menurut Diamond dan Dybvig dalam bahan Nobel Ekonomi 2022, kenapa bank rapuh terhadap bank run?',
      [
        'Karena bank selalu dikelola dengan buruk',
        'Karena simpanan bisa ditarik kapan saja sedangkan asetnya berupa pinjaman jangka panjang',
        'Karena bank tidak boleh memberi pinjaman jangka panjang',
        'Karena penjaminan simpanan membuat nasabah panik',
      ],
      1,
      'Bank menerima simpanan yang bisa ditarik kapan saja dan meminjamkannya untuk proyek jangka panjang. Bila banyak penyimpan menarik bersamaan, bank terpaksa menjual asetnya terburu-buru dengan rugi.',
    ),
    q(
      'makro10-q3',
      'Menurut Bank Dunia, berapa pertumbuhan PDB riil Indonesia pada 2009?',
      ['Minus 13,13 persen', 'Minus 1,33 persen', '4,63 persen', '9,41 persen'],
      2,
      'Indonesia tetap tumbuh 4,63 persen pada 2009, sedangkan perekonomian dunia menyusut 1,33 persen.',
    ),
    q(
      'makro10-q4',
      'Siapa koordinator Komite Stabilitas Sistem Keuangan menurut Pasal 4 Undang-Undang Nomor 9 Tahun 2016?',
      [
        'Gubernur Bank Indonesia',
        'Menteri Keuangan',
        'Ketua Dewan Komisioner OJK',
        'Ketua Dewan Komisioner LPS',
      ],
      1,
      'Menteri Keuangan adalah koordinator merangkap anggota dengan hak suara. Ketua Dewan Komisioner LPS adalah satu-satunya anggota tanpa hak suara.',
    ),
    q(
      'makro10-q5',
      'Dalam pembagian beban SBN non-public goods 2020, berapa bunga yang ditanggung Bank Indonesia bila BI7DRR tiga bulan hasil lelang terakhir 3,75 persen?',
      ['1 persen', '3,75 persen', '4,75 persen', 'Seluruh bunga SBN'],
      2,
      'Bank Indonesia menanggung BI7DRR tiga bulan hasil lelang terakhir ditambah 1 persen, yaitu 4,75 persen, dan sisanya ditanggung pemerintah. Untuk public goods, seluruh pembiayaan ditanggung Bank Indonesia.',
    ),
  ],
  practice: {
    id: 'makroekonomi/krisis-ekonomi',
    title: 'Praktik bab ini',
    items: [
      'Hitung indeks PDB riil sebuah negara dari data pertumbuhan Bank Dunia sejak tahun sebelum krisis sampai kembali ke tingkat semula',
      'Bandingkan pertumbuhan 1998, 2009, dan 2020 untuk satu negara pilihanmu, lalu tulis apa yang berbeda dari ketiga krisis itu',
      'Gambar neraca bank ilustrasimu sendiri dan hitung berapa penarikan yang membuat asetnya lebih kecil daripada simpanannya',
      'Baca Pasal 4 sampai 6 Undang-Undang Nomor 9 Tahun 2016 di JDIH BPK, lalu catat tugas dan wewenang KSSK',
      'Cari Laporan Keuangan Tahunan Bank Indonesia terbaru dan catat langkah kebijakan yang berdampak pada keuangan Bank Indonesia',
      'Hitung pembagian beban bunga SBN untuk BI7DRR yang berbeda dengan aturan tahun 2020',
    ],
  },
});

export const makroekonomi = defineCategory({
  slug: 'makroekonomi',
  track: 'ekonomi',
  order: 3,
  title: 'Makroekonomi',
  tagline: 'Perekonomian sebagai satu kesatuan, dari PDB sampai krisis',
  description:
    'Kategori ketiga jalur Ekonomi. Melihat perekonomian secara keseluruhan, yaitu produksi nasional, pertumbuhan, pengangguran, inflasi, uang dan bank, kebijakan Bank Indonesia dan APBN, hubungan dengan dunia, serta krisis besar. Angka Indonesia diambil dari rilis resmi seperti BPS dan Bank Indonesia, dan setiap hitungan dihitung ulang script.',
  chapters: [
    mengukurPerekonomian,
    pertumbuhanEkonomi,
    pengangguran,
    inflasi,
    permintaanPenawaranAgregat,
    uangDanPerbankan,
    kebijakanMoneter,
    kebijakanFiskal,
    ekonomiInternasional,
    krisisEkonomi,
  ],
});
