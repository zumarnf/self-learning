import { defineCategory, defineChapter, q } from '@/lib/curriculum/authoring';
import { lessons as lessonsPilihanKonsumen } from './mikroekonomi/pilihan-konsumen/lessons';
import { lessons as lessonsProduksiBiaya } from './mikroekonomi/produksi-biaya/lessons';
import { lessons as lessonsPersainganSempurna } from './mikroekonomi/persaingan-sempurna/lessons';
import { lessons as lessonsMonopoli } from './mikroekonomi/monopoli/lessons';
import { lessons as lessonsOligopoli } from './mikroekonomi/oligopoli/lessons';
import { lessons as lessonsTenagaKerja } from './mikroekonomi/tenaga-kerja/lessons';
import { lessons as lessonsKegagalanPasar } from './mikroekonomi/kegagalan-pasar/lessons';
import { lessons as lessonsKemiskinan } from './mikroekonomi/kemiskinan/lessons';

/**
 * Mikroekonomi — the second category of the Economics track.
 *
 * Follows Pengantar Ekonomi from the individual decision upward: consumers, firms, market structures,
 * the labour market, market failure, and poverty and inequality (plans/jalur-ekonomi/planning.md,
 * the Mikroekonomi table). OpenStax is cited by section title only, never read (K18), so the
 * explanations are written from general economics and every fact is backed by an official source.
 *
 * Illustrations continue the Kopi Pagi world and are labelled as such. Every computed number, and
 * every "best choice" claimed for goods bought in whole units, is recomputed by
 * plans/jalur-ekonomi/hitung/mikro*.py by trying every affordable combination.
 */

const pilihanKonsumen = defineChapter({
  slug: 'pilihan-konsumen',
  number: 1,
  title: 'Pilihan Konsumen',
  summary:
    'Cara satu orang memilih apa yang dibeli dengan uang yang terbatas. Utilitas total dan marginal, aturan utilitas marginal per rupiah, efek substitusi dan efek pendapatan, kurva permintaan yang dibangun dari pilihan, dan ekonomi perilaku dari penjelasan Nobel 2017. Contoh nyata dari aturan tarif air minum, data belanja rumah tangga BPS, dan harga BBM 2022.',
  objectives: [
    'Membedakan utilitas total dan utilitas marginal, lalu menghitung satu dari yang lain',
    'Menemukan pilihan optimal dengan utilitas marginal per rupiah dan memeriksanya dengan membandingkan kombinasi',
    'Menjelaskan efek substitusi dan efek pendapatan dari sebuah perubahan harga, beserta batasnya pada barang utuh',
    'Membangun kurva permintaan individu dari pilihan optimal dan menjumlahkannya menjadi permintaan pasar',
    'Menjelaskan rasionalitas terbatas, mental accounting, endowment effect, rasa keadilan, dan nudge',
    'Membaca aturan tarif air minum dan data belanja BPS dengan konsep pilihan konsumen',
  ],
  prerequisites: [{ category: 'pengantar-ekonomi', chapter: 'campur-tangan-pemerintah' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'Permendagri 71 Tahun 2016 dan 21 Tahun 2020',
    'Penjelasan Nobel Ekonomi 2017',
  ],
  // 2026-11-25: bab baru dan kategori baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/mikro1.py, termasuk setiap pilihan optimal yang dicari ulang
  //     dengan mencoba semua kombinasi yang terjangkau, bukan hanya dengan aturan rasio
  //   - ketiga diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dua di antaranya
  //     digambar ulang karena label bertumpuk atau menabrak batang
  //   - PDF Permendagri 71/2016 dan 21/2020 dari peraturan.go.id, tabel BPS pengeluaran perkotaan
  //     2025 yang sudah tersimpan, siaran pers ESDM 2022, catatan Bank Dunia 2019, dan penjelasan
  //     populer Nobel 2017
  //   - OpenStax 6.1 sampai 6.3 hanya dirujuk lewat judul (K18)
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - pada barang utuh, uang kompensasi Rp13.500 membuat Dimas kembali ke paket lama, sehingga
  //     efek substitusi tidak terlihat pada angka, dan materi mengatakannya terus terang
  //   - rata-rata penduduk perkotaan 2025 membelanjakan lebih banyak untuk tembakau dan sirih
  //     daripada untuk padi-padian, pendidikan, atau kesehatan
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - rancangan awal memakai uji kompensasi untuk memperlihatkan efek substitusi, padahal pencarian
  //     semua kombinasi menunjukkan efek itu nol pada tabel ini
  //   - teka-teki air dan berlian tidak dikaitkan ke Adam Smith karena teks aslinya belum bisa
  //     diperiksa (Gutenberg 503)
  reviewedAt: '2026-11-25',
  lessons: lessonsPilihanKonsumen,
  quiz: [
    q(
      'mikro1-q1',
      'Utilitas total tiga gelas kopi susu 378 util dan dua gelas 306 util. Berapa utilitas marginal gelas ketiga?',
      ['378 util', '306 util', '72 util', '126 util'],
      2,
      'Utilitas marginal adalah tambahan dari satu unit, yaitu 378 dikurangi 306, 72 util. Angka 378 adalah utilitas total, dan 126 adalah utilitas marginal gelas kedua.',
    ),
    q(
      'mikro1-q2',
      'Gelas berikutnya memberi 72 util seharga Rp18.000, tiket berikutnya memberi 24 util seharga Rp4.500. Mana yang sebaiknya dibeli lebih dulu?',
      [
        'Kopi susu, karena utilitas marginalnya lebih besar',
        'Tiket bus, karena memberi 5,33 util per ribu rupiah, lebih besar dari 4',
        'Sama saja, karena keduanya menambah utilitas',
        'Tidak bisa ditentukan tanpa harga barang lain',
      ],
      1,
      'Pembanding yang adil adalah utilitas marginal per rupiah. Kopi memberi 72 dibagi 18, yaitu 4 util per ribu rupiah, sedangkan tiket memberi 24 dibagi 4,5, yaitu 5,33. Tiket memberi kepuasan lebih besar untuk setiap rupiah.',
    ),
    q(
      'mikro1-q3',
      'Harga kopi naik dari Rp18.000 ke Rp22.500 sementara uang jajan tetap. Mana pernyataan yang tepat?',
      [
        'Hanya harga relatif yang berubah',
        'Hanya daya beli yang berubah',
        'Harga relatif dan daya beli berubah sekaligus',
        'Tidak ada yang berubah karena uang jajan tetap',
      ],
      2,
      'Segelas kopi kini setara 5 tiket, bukan 4, dan paket lama 3 gelas dan 8 tiket kini Rp103.500, Rp13.500 lebih mahal dari uang jajan. Kedua perubahan itulah sumber efek substitusi dan efek pendapatan.',
    ),
    q(
      'mikro1-q4',
      'Pada harga Rp18.000, Dimas membeli 3 gelas, Sari 3 gelas, dan Raka 1 gelas. Berapa permintaan pasar ketiganya pada harga itu?',
      ['3 gelas', '7 gelas', '18 gelas', '54 gelas'],
      1,
      'Permintaan pasar adalah penjumlahan mendatar, yaitu jumlah gelas semua pembeli pada harga yang sama, 3 ditambah 3 ditambah 1.',
    ),
    q(
      'mikro1-q5',
      'Peserta yang kebetulan mendapat mug menilai mugnya lebih tinggi daripada peserta yang tidak mendapat mug. Gejala apa ini menurut penjelasan Nobel 2017?',
      [
        'Mental accounting',
        'Endowment effect',
        'Efek pendapatan',
        'Utilitas marginal yang menurun',
      ],
      1,
      'Endowment effect adalah kecenderungan menilai barang yang dimiliki lebih tinggi daripada barang yang sama yang belum dimiliki. Thaler menjelaskannya dengan loss aversion, karena melepas barang terasa sebagai rugi.',
    ),
  ],
  practice: {
    id: 'mikroekonomi/pilihan-konsumen',
    title: 'Praktik bab ini',
    items: [
      'Buat tabel utilitas rekaanmu sendiri untuk dua barang yang sering kamu beli, lalu hitung utilitas marginalnya',
      'Dengan anggaran dan harga sungguhan, cari pilihan optimalmu dengan utilitas marginal per rupiah, lalu cek dua kombinasi di sekitarnya',
      'Tulis apa yang berubah pada harga relatif dan daya belimu saat harga satu barang langgananmu naik',
      'Bangun skedul permintaan pribadimu untuk satu barang pada lima tingkat harga, lalu jumlahkan dengan skedul dua temanmu',
      'Cari tarif air minum di daerahmu dan catat apakah pemakaian di atas kebutuhan pokok dikenai tarif lebih tinggi',
      'Catat satu kebiasaan keuanganmu yang mirip mental accounting, lalu tulis untung dan ruginya',
    ],
  },
});

const produksiDanBiaya = defineChapter({
  slug: 'produksi-dan-biaya',
  number: 2,
  title: 'Produksi dan Biaya',
  summary:
    'Pasar dari sisi penjual. Biaya eksplisit dan implisit serta laba ekonomi, produksi jangka pendek dan hukum hasil yang semakin berkurang, kurva biaya jangka pendek, biaya jangka panjang dan skala ekonomi, lalu latihan menghitung biaya satu gerai. Contoh nyata dari data penduduk bekerja dan PDB BPS, aturan tarif air minum, dan penjelasan Nobel 2008.',
  objectives: [
    'Membedakan biaya eksplisit dan biaya implisit, lalu menghitung laba akuntansi dan laba ekonomi',
    'Menghitung produk total, produk marginal, dan produk rata-rata, serta menjelaskan hukum hasil yang semakin berkurang',
    'Menyusun biaya tetap, biaya variabel, biaya rata-rata, dan biaya marginal dari jadwal produksi',
    'Menjelaskan kenapa biaya marginal memotong biaya rata-rata di titik terendahnya',
    'Membaca kurva biaya rata-rata jangka panjang dan membedakan skala ekonomi, skala hasil tetap, dan disekonomi skala',
    'Menentukan kurva biaya mana yang berubah saat sewa, harga bahan, atau upah berubah',
  ],
  prerequisites: [{ category: 'mikroekonomi', chapter: 'pilihan-konsumen' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'BRS BPS 5 November 2026 tentang PDB dan ketenagakerjaan',
    'Permendagri 71 Tahun 2016 dan 21 Tahun 2020',
    'Penjelasan Nobel Ekonomi 2008',
  ],
  // 2026-11-26: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/mikro2.py, yang menurunkan setiap biaya dari jadwal produksi,
  //     upah, bahan, dan biaya tetap di alat/grafik.py, dan memastikan setiap titik terendah tunggal
  //     kecuali biaya variabel rata-rata yang memang sama pada 100 dan 150 gelas
  //   - ketiga diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dua di antaranya
  //     digambar ulang karena label menabrak legenda atau keluar dari bidang gambar
  //   - Berita Resmi Statistik BPS No. 111 dan No. 113 tanggal 5 November 2026 yang tersimpan sebagai
  //     PDF, Permendagri 71/2016 beserta perubahannya 21/2020, dan penjelasan populer Nobel 2008
  //   - OpenStax 7.1 sampai 7.5 hanya dirujuk lewat judul (K18)
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - Permendagri 21/2020 menghapus keuntungan yang wajar dari biaya usaha air minum dan mengganti
  //     kehilangan air standar dengan rata-rata hasil audit, jadi materi menyebut versi 2016 sebagai
  //     riwayat, bukan aturan yang berlaku
  //   - lapangan usaha akomodasi dan makan minum tumbuh paling cepat pada triwulan III 2026, tetapi
  //     nilai tambah per pekerja dan rata-rata upah buruhnya di bawah rata-rata nasional
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - rancangan awal mengutip keuntungan yang wajar 10 persen sebagai aturan yang berlaku, padahal
  //     sudah dihapus pada 2020
  //   - rancangan awal memakai upah barista Rp108.000 sehari, lebih rendah daripada upah shift Dimas
  //     di Pengantar sub-bab 1.3 (Rp150.000 untuk enam jam), jadi upah ilustrasi dinaikkan ke
  //     Rp180.000 dan studi kasus 2.5 menjelaskan kenapa angka itu berbeda dari rata-rata BPS
  reviewedAt: '2026-11-26',
  lessons: lessonsProduksiBiaya,
  quiz: [
    q(
      'mikro2-q1',
      'Pendapatan gerai sebulan Rp54.000.000, biaya eksplisit Rp48.300.000, dan biaya implisit Rp10.500.000. Berapa laba ekonominya?',
      ['Rp5.700.000', 'Minus Rp4.800.000', 'Rp10.500.000', 'Rp15.300.000'],
      1,
      'Laba akuntansi adalah Rp54.000.000 dikurangi Rp48.300.000, yaitu Rp5.700.000. Laba ekonomi mengurangkan juga biaya implisit, sehingga Rp5.700.000 dikurangi Rp10.500.000, yaitu minus Rp4.800.000. Gerai untung di pembukuan tetapi rugi secara ekonomi.',
    ),
    q(
      'mikro2-q2',
      'Dengan dua barista gerai membuat 100 gelas, dan dengan tiga barista 150 gelas. Berapa produk marginal barista ketiga?',
      ['150 gelas', '50 gelas', '100 gelas', '75 gelas'],
      1,
      'Produk marginal adalah selisih produk total, 150 dikurangi 100, yaitu 50 gelas. Angka 150 adalah produk total, dan 150 dibagi 3, yaitu 50 gelas, adalah produk rata-rata yang kebetulan sama besarnya.',
    ),
    q(
      'mikro2-q3',
      'Biaya mana yang tidak ikut menentukan biaya marginal gerai dalam jangka pendek?',
      ['Bahan per gelas', 'Upah barista tambahan', 'Sewa kios', 'Susu untuk gelas tambahan'],
      2,
      'Sewa kios adalah biaya tetap. Ia tidak berubah saat barista atau gelas bertambah, jadi tidak termasuk tambahan biaya. Bahan, susu, dan upah barista tambahan semuanya ikut bertambah.',
    ),
    q(
      'mikro2-q4',
      'Barista kelima dibayar Rp180.000 sehari, menambah 20 gelas, dan setiap gelas butuh bahan Rp8.000. Berapa biaya marginal per gelasnya?',
      ['Rp9.000', 'Rp14.750', 'Rp17.000', 'Rp26.000'],
      2,
      'Tambahan biayanya Rp180.000 ditambah 20 kali Rp8.000, yaitu Rp340.000. Dibagi 20 gelas tambahan hasilnya Rp17.000 per gelas. Angka Rp9.000 hanya bagian upahnya, dan Rp14.750 adalah biaya total rata-rata pada 200 gelas.',
    ),
    q(
      'mikro2-q5',
      'Biaya per gelas terendah turun dari Rp14.500 di kios satu mesin ke Rp13.100 di kedai dua mesin, lalu naik ke Rp14.000 di kedai empat mesin. Bagian yang turun menunjukkan apa?',
      [
        'Hukum hasil yang semakin berkurang',
        'Skala ekonomi',
        'Disekonomi skala',
        'Skala hasil tetap',
      ],
      1,
      'Biaya rata-rata jangka panjang yang turun saat ukuran usaha membesar disebut skala ekonomi. Kenaikan ke Rp14.000 adalah disekonomi skala. Hukum hasil yang semakin berkurang berlaku di jangka pendek, ketika ada input tetap.',
    ),
  ],
  practice: {
    id: 'mikroekonomi/produksi-dan-biaya',
    title: 'Praktik bab ini',
    items: [
      'Pilih satu usaha kecil di dekatmu dan daftar biaya eksplisitnya, lalu tebak biaya implisit terbesar pemiliknya',
      'Hitung laba akuntansi dan laba ekonomi dari sebuah rencana usaha sampingan, dengan pilihan terbaik yang kamu lepas sebagai biaya implisit',
      'Amati satu tempat kerja yang punya input tetap, seperti mesin fotokopi atau kasir, dan catat kapan tambahan orang mulai saling menunggu',
      'Susun tabel biaya tetap, biaya variabel, biaya rata-rata, dan biaya marginal dari jadwal produksi rekaanmu sendiri',
      'Untuk satu kenaikan harga yang sedang ramai dibicarakan, tentukan apakah ia biaya tetap atau variabel bagi pedagang, dan kurva mana yang berubah',
      'Cari satu contoh usaha yang menjadi lebih murah per unit karena membesar, lalu sebutkan sumber skala ekonominya',
    ],
  },
});

const persainganSempurna = defineChapter({
  slug: 'persaingan-sempurna',
  number: 3,
  title: 'Persaingan Sempurna',
  summary:
    'Pasar dengan banyak penjual kecil yang menerima harga. Ciri persaingan sempurna, laba maksimum saat harga sama dengan biaya marginal, titik impas dan titik tutup usaha, masuk dan keluar pasar dalam jangka panjang, serta dua arti efisiensi. Contoh nyata dari harga beras di penggilingan, harga TBS kelapa sawit pekebun, survei harga minyak Federal Reserve Bank of Dallas, data produksi minyak EIA, dan penjelasan Nobel 2002.',
  objectives: [
    'Menyebut empat ciri persaingan sempurna dan menjelaskan kenapa setiap penjual menjadi penerima harga',
    'Menentukan jumlah produksi dengan laba terbesar dengan membandingkan harga dan biaya marginal',
    'Menghitung titik impas dan titik tutup usaha, lalu memutuskan kapan usaha yang rugi tetap buka',
    'Menyusun kurva penawaran satu penjual dari biaya marginalnya',
    'Menjelaskan bagaimana masuk dan keluarnya penjual mendorong harga ke biaya total rata-rata terendah',
    'Membedakan efisiensi produktif dan efisiensi alokatif beserta batasnya',
  ],
  prerequisites: [{ category: 'mikroekonomi', chapter: 'produksi-dan-biaya' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'BRS BPS 2 November 2026 tentang NTP dan harga beras di penggilingan',
    'Permentan 13 Tahun 2024',
    'Dallas Fed Energy Survey triwulan pertama 2026 dan data produksi minyak EIA',
    'Penjelasan Nobel Ekonomi 2002',
  ],
  // 2026-11-26: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/mikro3.py, yang mencari pilihan setiap kios dengan mencoba semua
  //     jumlah barista termasuk tutup, dan mencari harga pasar untuk 30, 35, 37, 39, 40, 41, dan 43 kios
  //     dengan mencocokkan permintaan dengan pilihan itu
  //   - ketiga diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, satu di antaranya
  //     digambar ulang dua kali karena legenda dan label menabrak garis penawaran
  //   - BRS BPS No. 104/11/Th. XXIX yang tersimpan sebagai PDF, Permentan 13/2024 dari JDIH BPK, survei
  //     Dallas Fed triwulan pertama 2026, dua artikel EIA, dan penjelasan populer Nobel 2002
  //   - OpenStax 8.1 sampai 8.4 hanya dirujuk lewat judul (K18)
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - pegangan biaya per gelas terendah memberi laba lebih kecil (Rp360.000) daripada lima barista
  //     (Rp380.000), karena gelas dari barista kelima masih lebih murah daripada harganya
  //   - pada harga Rp17.000 kios sama untungnya dengan 180 atau 200 gelas, sehingga keseimbangan 35 kios
  //     memakai campuran 15 kios 200 gelas dan 20 kios 180 gelas
  //   - Survei Dampak COVID-19 BPS 2020 ternyata hampir seluruhnya berupa infografis tanpa teks yang bisa
  //     dicocokkan, jadi tidak dipakai, dan studi kasus titik tutup memakai survei Dallas Fed dan EIA
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - kedua artikel EIA menyebut angka 2019 yang berbeda (12,2 dan 12,3 juta barel per hari), jadi
  //     materi tidak memakai angka 2019 sama sekali
  //   - rancangan awal menyebut produsen minyak Amerika Serikat sebagai penerima harga tanpa catatan,
  //     padahal artikel EIA yang sama menyebut pemangkasan OPEC plus, jadi materi menambahkan batasnya
  reviewedAt: '2026-11-26',
  lessons: lessonsPersainganSempurna,
  quiz: [
    q(
      'mikro3-q1',
      'Pak Hendra menaikkan harga kopi susunya dari Rp18.000 ke Rp19.000, dan semua pembeli pindah ke kios sebelah yang menjual kopi yang sama. Disebut apakah penjual seperti Pak Hendra?',
      ['penentu harga', 'penerima harga', 'monopolis', 'pembeli tunggal'],
      1,
      'Di pasar persaingan sempurna setiap penjual terlalu kecil untuk memengaruhi harga, dan barangnya sama dengan penjual lain. Penjual seperti itu disebut penerima harga, yang hanya bisa memilih jumlah produksi.',
    ),
    q(
      'mikro3-q2',
      'Pada harga Rp18.000, biaya marginal barista keempat Rp14.000, barista kelima Rp17.000, dan barista keenam Rp26.000. Berapa barista yang memberi laba terbesar?',
      ['Empat', 'Lima', 'Enam', 'Tiga'],
      1,
      'Penerima harga menambah barista selama biaya marginalnya tidak melebihi harga. Barista kelima, Rp17.000, masih di bawah Rp18.000 dan menambah laba Rp20.000. Barista keenam, Rp26.000, menurunkan laba Rp80.000.',
    ),
    q(
      'mikro3-q3',
      'Biaya variabel rata-rata terendah sebuah kios Rp11.600 dan biaya total rata-rata terendahnya Rp16.000. Harga pasar turun ke Rp15.000. Apa keputusan terbaik dalam jangka pendek?',
      [
        'Tutup sementara karena harganya di bawah titik impas',
        'Tetap buka, karena rugi saat buka lebih kecil daripada biaya tetap',
        'Menaikkan harga ke Rp16.000',
        'Menambah barista sampai biaya marginal Rp26.000',
      ],
      1,
      'Harga Rp15.000 di antara titik tutup Rp11.600 dan titik impas Rp16.000. Pendapatan masih menutup biaya variabel dan sebagian biaya tetap, sehingga kios rugi Rp180.000, jauh lebih kecil daripada Rp720.000 kalau tutup.',
    ),
    q(
      'mikro3-q4',
      'Di pasar persaingan sempurna berbiaya tetap, ke mana harga bergerak dalam jangka panjang?',
      [
        'Ke biaya marginal tertinggi',
        'Ke biaya variabel rata-rata terendah',
        'Ke biaya total rata-rata terendah',
        'Tetap di harga semula',
      ],
      2,
      'Laba ekonomi menarik pendatang dan rugi mendorong penjual keluar, sampai laba ekonomi nol. Itu terjadi ketika harga sama dengan biaya total rata-rata terendah, Rp16.000 di pujasera.',
    ),
    q(
      'mikro3-q5',
      'Membuat 7.200 gelas dengan 40 kios yang masing-masing 180 gelas berbiaya Rp115.200.000, lebih murah daripada 36 kios atau 48 kios. Ini menunjukkan efisiensi apa?',
      ['Efisiensi alokatif', 'Efisiensi produktif', 'Skala ekonomi', 'Surplus konsumen'],
      1,
      'Efisiensi produktif berarti barang dibuat dengan biaya serendah mungkin, yaitu setiap penjual berproduksi di titik terendah biaya total rata-ratanya. Efisiensi alokatif membahas jumlah yang dibuat dibandingkan nilainya bagi pembeli.',
    ),
  ],
  practice: {
    id: 'mikroekonomi/persaingan-sempurna',
    title: 'Praktik bab ini',
    items: [
      'Pilih satu pasar di sekitarmu dan periksa keempat ciri persaingan sempurna satu per satu',
      'Dengan tabel biaya rekaanmu sendiri, cari jumlah produksi dengan laba terbesar pada dua harga yang berbeda',
      'Hitung titik impas dan titik tutup usaha dari tabel yang sama, lalu tentukan keputusan pada tiga harga',
      'Gambar kurva penawaran satu penjual dari biaya marginalnya, lalu jumlahkan untuk sepuluh penjual yang sama',
      'Cari berita tentang usaha yang ramai dibuka lalu banyak yang tutup, dan jelaskan dengan masuk dan keluar pasar',
      'Tulis satu contoh biaya yang tidak ditanggung penjual sehingga pasar yang terlihat efisien sebenarnya tidak efisien',
    ],
  },
});

const monopoli = defineChapter({
  slug: 'monopoli',
  number: 4,
  title: 'Monopoli dan Persaingan Usaha',
  summary:
    'Pasar yang dikuasai satu penjual. Sumber kekuatan monopoli, laba maksimum saat pendapatan marginal sama dengan biaya marginal, deadweight loss monopoli, monopoli alamiah dan cara mengatur harganya, serta Undang-Undang Persaingan Usaha dan KPPU. Contoh nyata dari Undang-Undang Paten, studi harga obat generik FDA, Pasal 33 UUD 1945, penjelasan Nobel 2014, dan putusan KPPU tentang penjualan semen.',
  objectives: [
    'Menjelaskan sumber hambatan masuk dan kenapa kekuatan monopoli bergantung pada pasar bersangkutan',
    'Menghitung pendapatan marginal monopolis dan menentukan jumlah serta harga dengan laba terbesar',
    'Menghitung perpindahan surplus dan deadweight loss akibat monopoli, serta akibat batas harga',
    'Membandingkan tiga cara mengatur harga monopoli alamiah beserta masalah informasinya',
    'Menghitung pangsa pasar terhadap batas posisi dominan di Undang-Undang Nomor 5 Tahun 1999',
    'Menjelaskan jual rugi dan ujinya dengan biaya variabel rata-rata',
  ],
  prerequisites: [{ category: 'mikroekonomi', chapter: 'persaingan-sempurna' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'UU 13 Tahun 2016 tentang Paten dan perubahan UU 65 Tahun 2024',
    'UU 5 Tahun 1999 dan putusan KPPU 03/KPPU-L/2020',
    'Studi FDA Desember 2019 dan penjelasan Nobel Ekonomi 2014',
  ],
  // 2026-11-26: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/mikro4.py, termasuk tabel harga Kopi Tunggal, pembagian surplus,
  //     batas harga, tiga aturan harga jaringan air, dan pangsa pasar
  //   - ketiga diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dua di antaranya
  //     digambar ulang karena label menabrak garis atau keluar dari bidang gambar
  //   - salinan putusan KPPU 03/KPPU-L/2020, UU 13/2016 dan teks UU 65/2024 dari JDIH BPK, studi FDA
  //     Desember 2019, dan penjelasan populer Nobel 2014
  //   - OpenStax 9.1, 9.2, 11.2, dan 11.3 hanya dirujuk lewat judul (K18)
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - UU 65/2024 mengubah definisi paten, Pasal 19, Pasal 109, dan Pasal 111, jadi materi mengutip
  //     versi setelah perubahan, sedangkan Pasal 22, Pasal 23, dan Pasal 115 tetap dari UU 13/2016
  //   - putusan KPPU tentang semen memuat ujian biaya variabel rata-rata yang sama dengan titik tutup
  //     di Bab 3, sehingga studi kasusnya menyambung langsung dengan bab sebelumnya
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - salinan UU 5/1999 di JDIH BPK dan peraturan.go.id berupa hasil pindai dengan teks yang rusak,
  //     dan situs utama KPPU menolak pembacaan otomatis, jadi isi Pasal 20 dan Pasal 25 dikutip dari
  //     salinan putusan KPPU, dan batas pangsa pasar Pasal 17 tidak dipakai
  //   - halaman ringkasan FDA yang semula dituju sudah dihapus, jadi angka diambil dari laporan PDF-nya
  //   - rujukan titik tengah permintaan sempat menunjuk Pengantar 4.2, padahal pembahasannya di 4.1
  reviewedAt: '2026-11-26',
  lessons: lessonsMonopoli,
  quiz: [
    q(
      'mikro4-q1',
      'Kopi Tunggal menurunkan harga dari Rp22.000 ke Rp20.000 dan menjual 1.200 gelas tambahan, tetapi 3.600 gelas yang tadinya laku Rp22.000 kini juga dijual Rp20.000. Berapa pendapatan marginal per gelas tambahan?',
      ['Rp20.000', 'Rp14.000', 'Rp22.000', 'Rp2.000'],
      1,
      'Tambahan dari gelas baru 1.200 kali Rp20.000, yaitu Rp24.000.000, dikurangi kehilangan Rp2.000 atas 3.600 gelas lama, yaitu Rp7.200.000. Hasilnya Rp16.800.000 dibagi 1.200 gelas, yaitu Rp14.000, lebih kecil daripada harga.',
    ),
    q(
      'mikro4-q2',
      'Pendapatan marginal Kopi Tunggal sama dengan biaya marginal Rp16.000 pada 3.600 gelas. Pada jumlah itu, permintaan memberi harga Rp22.000. Harga berapa yang dipasang Kopi Tunggal?',
      ['Rp16.000', 'Rp22.000', 'Rp28.000', 'Rp19.000'],
      1,
      'Jumlah ditemukan di titik pendapatan marginal sama dengan biaya marginal, lalu harga dibaca dari kurva permintaan pada jumlah itu, yaitu Rp22.000. Rp16.000 adalah pendapatan marginal dan biaya, bukan harga.',
    ),
    q(
      'mikro4-q3',
      'Setelah pasar dikuasai Kopi Tunggal, surplus konsumen turun dari Rp43.200.000 menjadi Rp10.800.000 dan laba ekonomi Rp21.600.000. Berapa deadweight loss-nya?',
      ['Rp32.400.000', 'Rp21.600.000', 'Rp10.800.000', 'Nol'],
      2,
      'Rp43.200.000 dikurangi Rp10.800.000 dikurangi Rp21.600.000 menyisakan Rp10.800.000. Laba adalah perpindahan dari pembeli ke penjual, sedangkan deadweight loss adalah bagian yang hilang dan tidak dinikmati siapa pun.',
    ),
    q(
      'mikro4-q4',
      'Jaringan air minum punya biaya tetap besar dan biaya marginal kecil. Jika harga ditetapkan sama dengan biaya marginal, apa akibatnya?',
      [
        'Perusahaan mendapat laba ekonomi yang besar',
        'Tidak ada deadweight loss, tetapi perusahaan rugi sebesar biaya tetapnya',
        'Deadweight loss menjadi paling besar',
        'Harga sama dengan biaya rata-rata',
      ],
      1,
      'Harga sama dengan biaya marginal membuat setiap meter kubik yang lebih bernilai daripada biayanya dialirkan, tetapi pendapatan tidak menutup biaya tetap. Dalam ilustrasi, perusahaan rugi Rp40.000.000 sehari dan butuh subsidi.',
    ),
    q(
      'mikro4-q5',
      'Menurut pendapat ahli dalam putusan KPPU tentang penjualan semen, harga yang mana yang dapat dikatakan sudah tidak wajar?',
      [
        'Harga di bawah biaya total rata-rata tetapi di atas biaya variabel rata-rata',
        'Harga di bawah biaya variabel rata-rata',
        'Harga di atas biaya total rata-rata',
        'Harga yang sama dengan harga pesaing',
      ],
      1,
      'Harga di bawah biaya total rata-rata masih dapat dikatakan wajar bila di atas biaya variabel rata-rata. Harga di bawah biaya variabel rata-rata dapat dikatakan tidak wajar dan dicurigai mempunyai maksud tertentu, penalaran yang sama dengan titik tutup di Bab 3.',
    ),
  ],
  practice: {
    id: 'mikroekonomi/monopoli',
    title: 'Praktik bab ini',
    items: [
      'Pilih satu perusahaan yang sering disebut monopoli, lalu tentukan pasar bersangkutan dan sumber hambatan masuknya',
      'Dengan permintaan garis lurus rekaanmu, susun tabel pendapatan marginal dan cari harga monopolinya',
      'Hitung surplus konsumen, laba, dan deadweight loss sebelum dan sesudah pasar rekaanmu dikuasai satu penjual',
      'Cari tarif air minum di daerahmu dan tebak apakah aturannya lebih dekat ke harga biaya rata-rata atau biaya marginal',
      'Hitung pangsa pasar tiga penjual terbesar dari data rekaan dan bandingkan dengan batas posisi dominan',
      'Tulis satu contoh harga sangat murah yang wajar dan satu yang patut dicurigai sebagai jual rugi, beserta alasannya',
    ],
  },
});

const oligopoliDanGameTheory = defineChapter({
  slug: 'oligopoli-dan-game-theory',
  number: 5,
  title: 'Oligopoli dan Game Theory',
  summary:
    'Pasar di antara persaingan sempurna dan monopoli. Persaingan monopolistik dengan kapasitas berlebihnya, oligopoli dan kartel yang rapuh, dilema tahanan dan permainan berulang, keseimbangan Nash beserta ancaman yang tidak bisa dipercaya, serta dua putusan KPPU tentang kartel. Contoh nyata dari Undang-Undang Merek, data OPEC plus dari EIA, penjelasan Nobel 1994 dan 2005, serta putusan KPPU tentang bibit ayam pedaging dan tiket pesawat.',
  objectives: [
    'Menjelaskan kenapa penjual di persaingan monopolistik menghadapi permintaan yang menurun dan berakhir dengan kapasitas berlebih',
    'Menghitung laba kartel, laba anggota yang curang, dan hasil dua penjual yang memilih jumlah sendiri',
    'Membaca matriks payoff dan menemukan strategi dominan serta dilema tahanan',
    'Menjelaskan kenapa permainan berulang dan ancaman balasan bisa menjaga kerja sama',
    'Menghitung respons terbaik dan menemukan keseimbangan Nash dari kurva reaksi',
    'Membedakan Pasal 5 dan Pasal 11 Undang-Undang Nomor 5 Tahun 1999 dalam putusan KPPU tentang kartel',
  ],
  prerequisites: [{ category: 'mikroekonomi', chapter: 'monopoli' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'UU 20 Tahun 2016 tentang Merek, UU 5 Tahun 1999, dan perubahan UU 6 Tahun 2023',
    'Putusan KPPU 02/KPPU-I/2016 dan 15/KPPU-I/2019',
    'Data OPEC dari EIA dan penjelasan Nobel Ekonomi 1994 dan 2005',
  ],
  // 2026-11-26: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/mikro5.py, termasuk tabel laba kedai, kartel, kecurangan,
  //     keseimbangan Cournot, matriks payoff, laba kumulatif permainan berulang, respons terbaik,
  //     perang harga, denda KPPU, dan persentase di Coba sendiri
  //   - keempat diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, ketiganya digambar
  //     ulang karena label menabrak legenda atau garis
  //   - salinan putusan KPPU 02/KPPU-I/2016 dan 15/KPPU-I/2019, teks UU 20/2016 dan UU 6/2023 dari
  //     JDIH BPK, halaman EIA tentang OPEC dan produksi 2023, serta penjelasan Nobel 1994 dan 2005
  //   - OpenStax 10.1, 10.2, dan 11.2 hanya dirujuk lewat judul (K18)
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - Pasal 118 UU 6/2023 hanya mengubah Pasal 44 sampai 48 dan menghapus Pasal 49 UU 5/1999, jadi
  //     Pasal 5 dan Pasal 11 masih dikutip apa adanya, sedangkan batas denda Rp25 miliar di putusan
  //     2016 sudah tidak berlaku dan materi menyebutnya
  //   - penjelasan Pasal 20 UU Merek setelah Cipta Kerja masih memakai contoh merek "warung kopi"
  //     untuk kafe, sehingga studi kasus 5.1 menyambung langsung dengan kedai Pak Hendra
  //   - Majelis Komisi perkara tiket pesawat menyebut ciri pasar yang memudahkan tindakan bersama,
  //     dan daftarnya hampir sama dengan syarat permainan berulang di 5.3
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - jumlah baris tabel tambahan penerimaan di putusan bibit ayam Rp224.179.103.208, satu rupiah
  //     berbeda dari total yang dicetak, jadi materi memakai angka bulat yang ditulis Majelis sendiri
  //   - pangsa pasar maskapai di bagian duduk perkara berasal dari laporan investigator, jadi materi
  //     memakai Tabel 14 di pertimbangan Majelis yang jumlahnya tepat 100 persen
  reviewedAt: '2026-11-26',
  lessons: lessonsOligopoli,
  quiz: [
    q(
      'mikro5-q1',
      'Setelah pesaing baru masuk, kedai Pak Hendra menjual 300 gelas pada Rp14.000 dengan biaya rata-rata Rp14.000. Biaya marginalnya Rp8.000, dan biaya rata-rata pada kapasitas penuh 600 gelas Rp11.000. Pernyataan mana yang benar?',
      [
        'Kedai mendapat laba ekonomi Rp6.000 per gelas',
        'Laba ekonomi nol, harga di atas biaya marginal, dan ada kapasitas berlebih',
        'Harga sama dengan biaya rata-rata terendah seperti persaingan sempurna',
        'Kedai sebaiknya menurunkan harga ke Rp8.000 supaya kursinya penuh',
      ],
      1,
      'Harga sama dengan biaya rata-rata, jadi laba ekonomi nol. Rp6.000 adalah markup di atas biaya marginal, bukan laba. Kedai hanya memakai separuh kapasitasnya, dan menurunkan harga ke Rp8.000 membuatnya rugi karena biaya rata-rata pada 600 gelas Rp11.000.',
    ),
    q(
      'mikro5-q2',
      'Dua operator bersepakat masing-masing menjual 1.800 gelas pada Rp22.000 dengan biaya Rp16.000 per gelas. Kopi Tunggal diam-diam menjual 2.400 gelas, dan harga turun ke Rp21.000. Berapa laba Kopi Tunggal?',
      ['Rp10.800.000', 'Rp12.000.000', 'Rp14.400.000', 'Rp9.000.000'],
      1,
      'Rp5.000 dikali 2.400 gelas sama dengan Rp12.000.000, naik dari Rp10.800.000 walaupun harga turun. Rp14.400.000 adalah hasil bila harga dianggap tetap Rp22.000, padahal tambahan 600 gelas menurunkan harga Rp1.000.',
    ),
    q(
      'mikro5-q3',
      'Menjual 2.400 gelas memberi Kopi Tunggal Rp12.000.000 bila Kopi Peron menjual 1.800 gelas, dan Rp9.600.000 bila Kopi Peron menjual 2.400 gelas. Menjual 1.800 gelas memberi Rp10.800.000 dan Rp9.000.000. Pernyataan mana yang benar?',
      [
        'Menjual 1.800 gelas adalah strategi dominan karena hasil bersamanya tertinggi',
        'Menjual 2.400 gelas adalah strategi dominan karena lebih baik apa pun pilihan Kopi Peron',
        'Tidak ada strategi dominan dalam permainan ini',
        'Pilihan terbaik Kopi Tunggal bergantung pada pilihan Kopi Peron',
      ],
      1,
      'Rp12.000.000 lebih besar dari Rp10.800.000, dan Rp9.600.000 lebih besar dari Rp9.000.000. Menjual 2.400 gelas lebih baik di kedua kemungkinan, sehingga dominan, walaupun bila keduanya memakainya, keduanya berakhir lebih buruk daripada di kartel.',
    ),
    q(
      'mikro5-q4',
      'Respons terbaik setiap operator kopi sama dengan 7.200 dikurangi gelas pesaingnya, lalu dibagi dua. Pasangan jumlah mana yang merupakan keseimbangan Nash?',
      ['1.800 dan 1.800', '2.700 dan 1.800', '2.400 dan 2.400', '3.600 dan 0'],
      2,
      'Respons terbaik terhadap 2.400 adalah 2.400, bagi kedua operator, jadi tidak ada yang mau pindah. Pada 1.800 dan 1.800 keduanya mau pindah ke 2.700. Pada 2.700 dan 1.800, Kopi Peron mau pindah ke 2.250. Pada 3.600 dan 0, Kopi Peron mau pindah ke 1.800.',
    ),
    q(
      'mikro5-q5',
      'Dalam perkara tiket pesawat Nomor 15/KPPU-I/2019, Majelis Komisi tidak menemukan perjanjian tertulis. Atas dasar apa Majelis menyimpulkan adanya kesepakatan?',
      [
        'Harga tiket semua maskapai sama persis',
        'Tindakan bersama mengurangi subclass promo yang didukung plus factors',
        'Pengakuan tertulis dari para direktur maskapai',
        'Pangsa pasar satu kelompok maskapai di atas 50 persen',
      ],
      1,
      'Majelis menilai pengurangan subclass promo pada waktu yang hampir bersamaan, didukung plus factors, bukan tindakan yang berdiri sendiri melainkan kesepakatan. Pasal 1 angka 7 memang mencakup perjanjian tidak tertulis, sedangkan keseragaman harga saja bukan bukti kartel.',
    ),
  ],
  practice: {
    id: 'mikroekonomi/oligopoli-dan-game-theory',
    title: 'Praktik bab ini',
    items: [
      'Pilih satu jalan dengan banyak kedai, warung, atau salon di dekatmu, lalu catat apa saja pembeda setiap penjualnya',
      'Dengan permintaan garis lurus rekaanmu, hitung laba sebuah kedai sebelum dan sesudah pesaing baru masuk',
      'Untuk pasar rekaan dengan dua atau tiga penjual, hitung laba kartel, laba si curang, dan laba saat setiap penjual jalan sendiri',
      'Susun matriks payoff untuk satu keputusan nyata, misalnya beriklan atau tidak, lalu cari strategi dominannya',
      'Gambar kurva reaksi dua penjual dari soal rekaanmu dan tandai keseimbangan Nash-nya',
      'Baca ringkasan satu putusan KPPU tentang kartel, lalu tentukan pasal yang dipakai dan bukti yang dipertimbangkan Majelis Komisi',
    ],
  },
});

const pasarTenagaKerja = defineChapter({
  slug: 'pasar-tenaga-kerja',
  number: 6,
  title: 'Pasar Tenaga Kerja',
  summary:
    'Pasar tempat upah ditentukan. Permintaan tenaga kerja sebagai permintaan turunan, penawaran tenaga kerja dari pilihan antara bekerja dan waktu luang, upah keseimbangan dan sebab perbedaan upah, serta monopsoni dan upah minimum. Contoh nyata dari Sakernas Agustus 2026 dan PDB triwulan III 2026 BPS, penjelasan Nobel 2021 dan 2023, Undang-Undang Nomor 27 Tahun 2026, dan PP 49 Tahun 2025.',
  objectives: [
    'Menghitung nilai produk marginal pekerja dan menentukan jumlah pekerja yang dipekerjakan pada suatu upah',
    'Menjelaskan apa yang menggeser permintaan tenaga kerja, termasuk harga barang yang dihasilkan',
    'Menentukan jam kerja seseorang dari nilai waktu luangnya dan menghitung surplus pekerja',
    'Membedakan efek substitusi dan efek pendapatan dari kenaikan upah serta menghitung TPAK',
    'Menghitung upah keseimbangan dan menjelaskan perbedaan upah menurut pendidikan, pengalaman, dan jenis kelamin',
    'Menjelaskan kenapa upah minimum di pasar monopsoni bisa menambah lapangan kerja dan menghitung formula penyesuaian upah minimum',
  ],
  prerequisites: [{ category: 'mikroekonomi', chapter: 'oligopoli-dan-game-theory' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'Sakernas Agustus 2026 dan PDB triwulan III 2026 dari BPS',
    'UU 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan dan PP 49 Tahun 2025',
    'Penjelasan Nobel Ekonomi 2021 dan 2023',
  ],
  // 2026-11-26: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/mikro6.py, termasuk nilai produk marginal barista, jumlah barista
  //     pada setiap upah yang juga dicari dengan mencoba semua jumlah, jam kerja dan surplus Dimas,
  //     keseimbangan pasar barista, monopsoni dan upah minimum yang dicari menyeluruh, formula PP
  //     49/2025, serta setiap angka dan selisih dari BRS BPS
  //   - keempat diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, tiga di antaranya
  //     digambar ulang karena label menabrak batang, garis, atau legenda
  //   - angka Gambar 12 dan Gambar 13 BRS Sakernas dibaca dari gambar halaman PDF, bukan dari teks
  //     hasil ekstraksi, karena label batangnya bertumpuk di teks
  //   - teks UU 27/2026 dan PP 49/2025 dari JDIH BPK, penjelasan Nobel 2021 dan 2023
  //   - OpenStax 14.1, 14.2, dan 14.5 hanya dirujuk lewat judul (K18)
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - UU 27/2026 tentang Pelindungan Ketenagakerjaan berlaku 28 Oktober 2026 dan mencabut UU 13/2003
  //     serta Pasal 81 Lampiran UU 6/2023, jadi materi upah minimum berpijak pada Pasal 137 sampai 140
  //     undang-undang baru, bukan pada Cipta Kerja seperti yang direncanakan
  //   - kalimat ringkasan BRS Sakernas menyebut selisih upah gender terbesar di Diploma I, II, dan III
  //     sebesar 1,82 juta rupiah, padahal angka Gambar 13 memberi 1,51 juta di jenjang itu dan 1,82 juta
  //     di Diploma IV sampai S3, dan materi memakainya sebagai pelajaran membaca data
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - aturan nilai produk marginal sama dengan upah memberi dua barista pada upah Rp450.000 dan harga
  //     Rp16.000, padahal kios lebih baik tutup, jadi tabel upah hanya memakai harga Rp18.000 dan upah
  //     yang membuat kios tetap menutup biaya variabelnya
  reviewedAt: '2026-11-26',
  lessons: lessonsTenagaKerja,
  quiz: [
    q(
      'mikro6-q1',
      'Kopi laku Rp18.000 per gelas dengan bahan Rp8.000. Barista keenam menambah 10 gelas sehari dan upahnya Rp180.000. Apakah kios sebaiknya mempekerjakannya?',
      [
        'Ya, karena 10 gelas dikali Rp18.000 sama dengan upahnya',
        'Tidak, karena nilai produk marginalnya Rp100.000, lebih kecil dari upah',
        'Ya, karena setiap barista tambahan menambah hasil',
        'Tidak, karena barista keenam membuat hasil berkurang',
      ],
      1,
      'Nilai bersih segelas Rp18.000 dikurangi Rp8.000, yaitu Rp10.000, jadi barista keenam bernilai Rp100.000. Kios rugi Rp80.000 sehari bila mempekerjakannya. Lupa mengurangkan bahan membuatnya terlihat bernilai Rp180.000.',
    ),
    q(
      'mikro6-q2',
      'Dimas menilai jam bebas ke-11 sampai ke-15 Rp16.000 per jam dan jam ke-16 sampai ke-20 Rp22.000 per jam. Pada upah Rp20.000 per jam, berapa jam ia bekerja seminggu?',
      ['10 jam', '15 jam', '20 jam', '30 jam'],
      1,
      'Ia bekerja selama upah lebih besar dari nilai jam bebas yang dilepas. Jam ke-15 bernilai Rp16.000, masih di bawah upah, sedangkan jam ke-16 bernilai Rp22.000, di atas upah. Jadi ia bekerja 15 jam.',
    ),
    q(
      'mikro6-q3',
      'Menurut BPS, pada Agustus 2026 angkatan kerja 155,37 juta orang dan penduduk usia kerja 220,91 juta orang. Berapa TPAK?',
      ['66,99 persen', '70,33 persen', '95,25 persen', '29,67 persen'],
      1,
      'TPAK adalah angkatan kerja dibagi penduduk usia kerja, yaitu 70,33 persen. Angka 66,99 persen muncul bila hanya penduduk bekerja 147,99 juta yang dibagi, padahal angkatan kerja juga mencakup penganggur.',
    ),
    q(
      'mikro6-q4',
      'Rata-rata upah buruh laki-laki 3,67 juta rupiah dan perempuan 2,97 juta rupiah. Pernyataan mana yang paling tepat?',
      [
        'Seluruh selisih 0,70 juta rupiah adalah diskriminasi',
        'Upah rata-rata perempuan 80,93 persen upah laki-laki, dan sebagian selisihnya bisa dijelaskan perbedaan lapangan usaha, jam kerja, dan pengalaman',
        'Tidak ada kesenjangan karena rata-rata nasional 3,42 juta rupiah',
        'Selisihnya hilang bila pendidikannya sama',
      ],
      1,
      'Selisih mentah belum tentu seluruhnya diskriminasi, karena diskriminasi adalah bagian yang tidak bisa dijelaskan perbedaan yang teramati. Selisihnya juga tidak hilang pada pendidikan yang sama, karena di setiap jenjang upah perempuan masih lebih rendah.',
    ),
    q(
      'mikro6-q5',
      'Sebuah perkebunan monopsonis mempekerjakan 400 orang dengan upah Rp90.000 sehari. Bila upah minimum ditetapkan Rp110.000, yaitu upah di titik temu penawaran dan nilai produk marginal, apa yang terjadi?',
      [
        'Pekerja berkurang karena upah naik',
        'Pekerja bertambah menjadi 600 orang dan upah naik',
        'Tidak ada perubahan karena perkebunan tetap monopsonis',
        'Perkebunan pasti tutup',
      ],
      1,
      'Sampai 600 pekerja, setiap pekerja tambahan hanya menambah biaya Rp110.000, karena upah orang lain tidak perlu dinaikkan. Perkebunan menambah pekerja sampai nilai produk marginalnya Rp110.000, yaitu 600 orang. Upah minimum yang jauh lebih tinggi, misalnya Rp140.000, justru mengurangi pekerja menjadi 300 orang.',
    ),
  ],
  practice: {
    id: 'mikroekonomi/pasar-tenaga-kerja',
    title: 'Praktik bab ini',
    items: [
      'Pilih satu usaha di dekatmu dan tebak bagaimana nilai pekerja tambahannya berubah bila harga barangnya naik',
      'Susun tabel nilai jam bebasmu sendiri, lalu tentukan berapa jam kamu mau bekerja pada beberapa tingkat upah',
      'Hitung TPAK dan selisih TPAK laki-laki dan perempuan dari BRS Sakernas terbaru',
      'Dari BRS Sakernas terbaru, hitung sendiri selisih upah laki-laki dan perempuan di setiap jenjang pendidikan dan cocokkan dengan kalimat ringkasannya',
      'Dengan garis penawaran dan nilai produk marginal rekaanmu, bandingkan hasil monopsoni dengan beberapa tingkat upah minimum',
      'Hitung upah minimum tahun depan untuk daerahmu dengan formula PP 49 Tahun 2025 memakai beberapa nilai alfa, lalu bandingkan dengan pengumuman resminya',
    ],
  },
});

const kegagalanPasar = defineChapter({
  slug: 'kegagalan-pasar',
  number: 7,
  title: 'Kegagalan Pasar',
  summary:
    'Saat pasar bebas tidak memberi hasil terbaik bagi masyarakat. Eksternalitas negatif dan positif, pajak Pigou, perundingan Coase, dan pajak karbon, barang publik dan free rider, serta informasi asimetris. Contoh nyata dari catatan Bank Dunia tentang pajak tembakau, penjelasan Nobel 1991, 2001, 2009, dan 2018, Undang-Undang Harmonisasi Peraturan Perpajakan, dan Undang-Undang Perlindungan Konsumen.',
  objectives: [
    'Membedakan biaya pribadi dan biaya sosial serta menghitung jumlah terbaik dan deadweight loss dari eksternalitas negatif',
    'Menghitung jumlah yang kurang disediakan pasar karena eksternalitas positif dan biaya subsidi untuk memperbaikinya',
    'Menjelaskan cara kerja pajak Pigou, perundingan menurut Coase, dan perdagangan emisi, serta membaca ketentuan pajak karbon',
    'Menggolongkan barang menurut rival dan bisa dikecualikan serta menjelaskan masalah free rider',
    'Menjelaskan seleksi merugikan, sinyal, penyaringan, dan moral hazard dengan contoh pasar motor bekas',
    'Menghubungkan kewajiban penjual dalam Undang-Undang Perlindungan Konsumen dengan masalah informasi asimetris',
  ],
  prerequisites: [{ category: 'mikroekonomi', chapter: 'pasar-tenaga-kerja' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'UU 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan dan UU 8 Tahun 1999 tentang Perlindungan Konsumen',
    'Catatan Bank Dunia April 2019 tentang pajak tembakau',
    'Penjelasan Nobel Ekonomi 1991, 2001, 2009, dan 2018',
  ],
  // 2026-11-27: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/mikro7.py, termasuk jumlah terbaik yang juga dicari dengan mencoba
  //     semua jumlah, tabel nilai dan biaya, deadweight loss, subsidi, pungutan Pigou, perundingan Coase,
  //     lampu lorong, dan pasar motor bekas dengan batas dua pertiga
  //   - ketiga diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri, dua di antaranya
  //     digambar ulang karena label menabrak legenda atau garis
  //   - teks UU 7/2021 dan UU 8/1999 dari JDIH BPK, teks UU 6/2023 untuk memastikan bab pajak karbon dan
  //     UU 8/1999 tidak ikut diubah, catatan Bank Dunia, dan penjelasan Nobel 1991, 2001, 2009, dan 2018
  //   - OpenStax 12.1, 12.3, 13.1, 13.3, dan 16.1 hanya dirujuk lewat judul (K18), dan alamat 13.1 sempat salah
  //     tebak sehingga dicari ulang dari daftar link halaman buku
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - Pasal 13 UU HPP menggabungkan pajak dan perdagangan emisi, karena tarifnya mengikuti harga di pasar
  //     karbon dan peserta perdagangan emisi bisa mendapat pengurangan, sehingga studi kasus 7.3 memakai
  //     keduanya
  //   - penelusuran JDIH BPK tidak menampilkan PMK tarif pajak karbon di hasil teratas, tetapi itu bukan
  //     bukti peraturannya tidak ada, jadi materi hanya memuat isi undang-undang tanpa klaim pelaksanaan
  //
  // KESALAHAN PENULIS YANG TERTANGKAP SEBELUM SAMPAI KE PEMBACA:
  //   - status JDIH BPK untuk UU 8/1999 tertulis Belum Tersedia, yang sempat dibaca sebagai belum diubah,
  //     jadi materi hanya menyebut apa yang dicek, yaitu halaman itu tidak mencantumkan perubahan dan teks
  //     UU 6/2023 tidak menyebutnya
  //   - harga kopi kampus Rp18.000 membuat Rp150.000 cukup untuk delapan gelas, bukan sembilan
  reviewedAt: '2026-11-27',
  lessons: lessonsKegagalanPasar,
  quiz: [
    q(
      'mikro7-q1',
      'Di pujasera Bab 3, kios menanggung Rp16.000 per gelas dan sampah gelas plastiknya membebani orang lain Rp2.000 per gelas. Pada harga Rp16.000 terjual 7.200 gelas dan pada Rp18.000 terjual 6.000 gelas. Berapa jumlah terbaik bagi masyarakat?',
      ['7.200 gelas', '6.000 gelas', '1.200 gelas', 'Nol gelas'],
      1,
      'Jumlah terbaik dicari dari biaya sosial, Rp16.000 ditambah Rp2.000, yaitu Rp18.000, sehingga hasilnya 6.000 gelas. Pasar menjual 7.200 karena hanya melihat biaya kios, dan jumlah terbaik bukan nol karena 6.000 gelas pertama dinilai pembeli lebih tinggi daripada seluruh biayanya.',
    ),
    q(
      'mikro7-q2',
      'Setiap mahasiswa yang divaksin flu memberi manfaat Rp50.000 bagi orang lain. Tanpa campur tangan, 3.000 mahasiswa divaksin, padahal jumlah terbaik 4.000. Subsidi Pigou berapa yang membuat pasar mencapai jumlah terbaik?',
      [
        'Rp150.000 per mahasiswa',
        'Rp50.000 per mahasiswa',
        'Rp25.000.000 sekaligus',
        'Tidak perlu subsidi',
      ],
      1,
      'Subsidi Pigou sebesar manfaat bagi orang lain, Rp50.000, membuat harga yang dibayar mahasiswa turun ke Rp100.000, dan pada harga itu 4.000 mahasiswa divaksin. Rp25.000.000 adalah deadweight loss, bukan besar subsidi.',
    ),
    q(
      'mikro7-q3',
      'Pungutan Rp2.000 per gelas plastik sama dengan biaya luarnya. Pernyataan mana yang benar?',
      [
        'Pungutan itu menambah deadweight loss seperti pajak biasa',
        'Pungutan itu menghapus deadweight loss Rp1.200.000, dan penerimaannya Rp12.000.000 berpindah, bukan hilang',
        'Pungutan itu sebaiknya dibuat setinggi mungkin',
        'Pungutan itu membuat jumlah gelas menjadi nol',
      ],
      1,
      'Pasar tanpa pungutan sudah membuat terlalu banyak, jadi pungutan sebesar biaya luar mengembalikan jumlah ke 6.000 gelas dan menghapus deadweight loss. Pungutan Rp3.000 justru menimbulkan deadweight loss baru Rp300.000 sehari.',
    ),
    q(
      'mikro7-q4',
      'Lampu lorong pujasera tidak rival dan tidak bisa dikecualikan. Setiap kios menilainya Rp15.000 semalam, biayanya Rp400.000, dan ada 40 kios. Pernyataan mana yang benar?',
      [
        'Lampu tidak layak dipasang karena Rp15.000 lebih kecil dari Rp400.000',
        'Lampu layak dipasang karena nilainya bagi seluruh kios Rp600.000, tetapi iuran sukarela terancam free rider',
        'Lampu adalah sumber daya bersama yang akan dipakai berlebihan',
        'Setiap kios pasti mau membayar iuran karena semuanya diuntungkan',
      ],
      1,
      'Nilai barang publik adalah jumlah nilai bagi semua yang menikmatinya, 40 kali Rp15.000, yaitu Rp600.000. Tetapi karena kios yang tidak membayar tetap menikmati cahaya, iuran sukarela cenderung kurang terkumpul.',
    ),
    q(
      'mikro7-q5',
      'Separuh motor bekas bagus, bernilai Rp12.000.000 bagi pembeli dan baru dilepas pemiliknya pada Rp10.000.000. Separuh lagi jelek, bernilai Rp6.000.000. Pembeli tidak bisa membedakannya. Apa yang terjadi?',
      [
        'Semua motor terjual pada Rp12.000.000',
        'Pembeli hanya mau membayar Rp9.000.000, pemilik motor bagus mundur, dan yang tersisa motor jelek',
        'Motor jelek tidak laku karena pembeli menghindarinya',
        'Harga motor bagus naik karena langka',
      ],
      1,
      'Pembeli yang tidak bisa membedakan membayar nilai rata-rata, setengah dari Rp12.000.000 ditambah setengah dari Rp6.000.000, yaitu Rp9.000.000. Angka itu di bawah Rp10.000.000, jadi pemilik motor bagus tidak menjual, dan inilah seleksi merugikan.',
    ),
  ],
  practice: {
    id: 'mikroekonomi/kegagalan-pasar',
    title: 'Praktik bab ini',
    items: [
      'Catat tiga eksternalitas di sekitar rumah atau kampusmu, lalu tentukan siapa yang menanggung biaya atau menikmati manfaatnya',
      'Dengan permintaan dan biaya luar rekaanmu, hitung jumlah pasar, jumlah terbaik, dan deadweight loss',
      'Hitung pungutan Pigou yang tepat untuk soal rekaanmu dan bandingkan dengan pungutan yang terlalu tinggi',
      'Golongkan sepuluh barang di sekitarmu ke dalam barang pribadi, sumber daya bersama, barang klub, dan barang publik',
      'Cari satu iklan barang bekas dan tulis informasi apa saja yang perlu kamu periksa sendiri sebelum membeli',
      'Baca Pasal 13 Undang-Undang Harmonisasi Peraturan Perpajakan dan tulis siapa subjek pajak karbon dan berapa tarif terendahnya',
    ],
  },
});

const kemiskinanDanKetimpangan = defineChapter({
  slug: 'kemiskinan-dan-ketimpangan',
  number: 8,
  title: 'Kemiskinan dan Ketimpangan',
  summary:
    'Mengukur kemiskinan dan ketimpangan seperti BPS, lalu melihat cara menguranginya. Garis kemiskinan dan tiga ukurannya, kurva Lorenz dan rasio Gini, cara membagi bantuan sosial beserta kesalahan penargetan dan welfare cliff, serta latihan membaca rilis BPS. Contoh nyata dari rilis kemiskinan dan ketimpangan BPS Maret 2026, penjelasan Nobel 2019, Instruksi Presiden tentang Data Tunggal Sosial dan Ekonomi Nasional, dan Peraturan Menteri Sosial tentang penggunaannya.',
  objectives: [
    'Menjelaskan pendekatan kebutuhan dasar BPS dan menghitung persentase penduduk miskin, indeks kedalaman, dan indeks keparahan kemiskinan',
    'Menerjemahkan indeks kedalaman kemiskinan menjadi dana paling kecil untuk menutup kesenjangan',
    'Menyusun kurva Lorenz, menghitung rasio Gini dan bagian 40 persen terbawah, dan menjelaskan kenapa Gini dari data berkelompok terlalu rendah',
    'Membandingkan beberapa cara membagi bantuan dan mengenali kesalahan inklusi, kesalahan eksklusi, dan welfare cliff',
    'Menjelaskan temuan eksperimen lapangan peraih Nobel Ekonomi 2019 dan dasar hukum Data Tunggal Sosial dan Ekonomi Nasional',
    'Membaca rilis kemiskinan dan ketimpangan BPS dengan memeriksa jumlah, satuan, cakupan, dan waktu pendataan',
  ],
  prerequisites: [{ category: 'mikroekonomi', chapter: 'kegagalan-pasar' }],
  stackVersions: [
    'OpenStax Principles of Economics 3e',
    'BRS BPS No. 80/08/Th. XXIX dan No. 81/08/Th. XXIX, 5 Agustus 2026',
    'Inpres 4 Tahun 2025 tentang Data Tunggal Sosial dan Ekonomi Nasional dan Permensos 3 Tahun 2025',
    'Penjelasan Nobel Ekonomi 2019',
  ],
  // 2026-11-27: bab baru (plans/jalur-ekonomi/).
  //
  // Yang BENAR-BENAR diperiksa untuk bab ini:
  //   - seluruh hitungan oleh hitung/mikro8.py dengan pecahan eksak, termasuk P0, P1, P2, rasio Gini dengan
  //     dua rumus, empat cara membagi bantuan, welfare cliff, pengurangan bertahap, dan hitungan nasional
  //   - kedua diagram digambar alat/grafik.py di uji-py:3.14 dan dilihat sendiri
  //   - BRS BPS No. 80 dan No. 81 diunduh sebagai PDF lalu dibaca dengan pdftotext, penjelasan Nobel 2019,
  //     teks Inpres 4/2025 dan Permensos 3/2025 dari JDIH BPK beserta status keduanya
  //   - OpenStax 15.1 sampai 15.5 hanya dirujuk lewat judul (K18), dan alamatnya diambil dari daftar link
  //     halaman buku, bukan ditebak
  //
  // HASIL YANG MELAWAN DUGAAN AWAL DAN SENGAJA DIPAKAI DI MATERI:
  //   - garis kemiskinan per kapita naik 4,33 persen tetapi garis per rumah tangga hanya 1,26 persen, karena
  //     rata-rata anggota rumah tangga miskin turun dari 4,76 ke 4,62, jadi 8.4 membahasnya
  //   - Gini dari tiga kelompok distribusi BPS hanya 0,318, jauh di bawah Gini resmi 0,368, sama seperti
  //     dusun ilustrasi 0,282 dibanding 0,315
  //   - pendataan Susenas Maret 2026 dilakukan pada Februari 2026 karena Ramadhan, jadi 8.4 membahas waktu data
  reviewedAt: '2026-11-27',
  lessons: lessonsKemiskinan,
  quiz: [
    q(
      'mikro8-q1',
      'Garis kemiskinan Rp600.000 per kapita sebulan. Pengeluaran per kapita empat warga Rp360.000, Rp450.000, Rp600.000, dan Rp900.000. Berapa persentase penduduk miskin?',
      ['25 persen', '50 persen', '75 persen', '0 persen'],
      1,
      'BPS menyebut miskin penduduk yang pengeluaran per kapitanya di bawah garis kemiskinan. Hanya Rp360.000 dan Rp450.000 yang di bawah garis, sedangkan warga dengan tepat Rp600.000 tidak termasuk, jadi 2 dari 4, yaitu 50 persen.',
    ),
    q(
      'mikro8-q2',
      'Bantuan Rp30.000 diberikan kepada satu warga miskin. Kepada siapa bantuan itu menurunkan indeks keparahan kemiskinan paling banyak?',
      [
        'Warga yang paling dekat dengan garis',
        'Warga yang paling jauh di bawah garis',
        'Warga yang sedikit di atas garis',
        'Sama saja ke mana pun bantuan diberikan',
      ],
      1,
      'Indeks keparahan mengkuadratkan jarak ke garis, sehingga warga yang paling jauh paling menentukan. Di dusun, bantuan kepada warga pertama menurunkan indeks keparahan dari 2,475 ke 2,100, sedangkan kepada warga keempat hanya ke 2,450, walaupun yang terakhir menurunkan persentase penduduk miskin.',
    ),
    q(
      'mikro8-q3',
      'Pada Maret 2026 rasio Gini perdesaan 0,296 dan perkotaan 0,387, sedangkan persentase penduduk miskin perdesaan 10,67 persen dan perkotaan 6,34 persen. Kesimpulan mana yang benar?',
      [
        'Perdesaan lebih sejahtera karena pengeluarannya lebih merata',
        'Perdesaan lebih merata tetapi persentase penduduk miskinnya lebih tinggi, karena ketimpangan dan kemiskinan mengukur hal yang berbeda',
        'Gini perkotaan 0,387 berarti 38,7 persen penduduk kota hidup timpang',
        'Angkanya pasti keliru karena daerah yang lebih merata harus lebih sedikit penduduk miskinnya',
      ],
      1,
      'Ketimpangan mengukur bagaimana seluruh pengeluaran terbagi, sedangkan kemiskinan mengukur siapa yang berada di bawah garis. Daerah bisa merata tetapi banyak penduduk miskinnya, dan Gini adalah perbandingan luas di diagram Lorenz, bukan persentase penduduk.',
    ),
    q(
      'mikro8-q4',
      'Bantuan Rp127.500 hanya diberikan kepada warga yang pengeluaran sebelum bantuannya di bawah Rp600.000. Warga dengan pengeluaran Rp570.000 mendapat tambahan penghasilan Rp40.000 dan membelanjakan seluruhnya. Apa yang terjadi?',
      [
        'Pengeluarannya naik dari Rp697.500 menjadi Rp737.500',
        'Pengeluarannya turun dari Rp697.500 menjadi Rp610.000 karena bantuannya hilang',
        'Pengeluarannya tetap Rp697.500',
        'Ia tetap menerima bantuan karena masih dekat dengan garis',
      ],
      1,
      'Pengeluaran sebelum bantuan naik ke Rp610.000, di atas batas, sehingga seluruh bantuan hilang dan ia rugi Rp87.500. Inilah welfare cliff. Dengan pengurangan bertahap Rp50 untuk setiap Rp100 di atas batas, ia justru menjadi Rp732.500.',
    ),
    q(
      'mikro8-q5',
      'Persentase penduduk miskin turun dari 8,25 persen pada September 2025 menjadi 8,07 persen pada Maret 2026. Cara menulis yang benar adalah',
      [
        'Turun 0,18 persen',
        'Turun 0,18 persen poin, atau sekitar 2,18 persen',
        'Turun 2,18 persen poin',
        'Turun 18 persen',
      ],
      1,
      'Selisih langsung dua angka persen disebut persen poin, 8,25 dikurangi 8,07, yaitu 0,18. Perubahan relatifnya 0,18 dibagi 8,25, sekitar 2,18 persen. Menulis turun 0,18 persen mengecilkan perubahan sekitar dua belas kali.',
    ),
  ],
  practice: {
    id: 'mikroekonomi/kemiskinan-dan-ketimpangan',
    title: 'Praktik bab ini',
    items: [
      'Hitung P0, P1, dan P2 untuk sepuluh pengeluaran per kapita rekaanmu dengan garis kemiskinan yang kamu tentukan',
      'Susun kurva Lorenz dari data yang sama, hitung rasio Gini dengan cara trapesium, dan hitung bagian 40 persen terbawah',
      'Bagi dana sebesar kesenjangan totalmu dengan tiga cara dan bandingkan akibatnya pada P0, P1, P2, dan rasio Gini',
      'Rancang aturan pengurangan bertahap untuk bantuanmu dan hitung berapa dana tambahan yang dibutuhkannya',
      'Buka rilis kemiskinan BPS terbaru, cocokkan jumlah perkotaan dan perdesaan, dan tulis perubahannya dalam persen poin dan persen',
      'Cari garis kemiskinan per kapita provinsimu di rilis BPS dan bandingkan dengan garis nasional',
    ],
  },
});

export const mikroekonomi = defineCategory({
  slug: 'mikroekonomi',
  track: 'ekonomi',
  order: 2,
  title: 'Mikroekonomi',
  tagline: 'Keputusan konsumen, perusahaan, dan pasar dari dekat',
  description:
    'Kategori kedua jalur Ekonomi, untuk pembaca yang sudah menyelesaikan Pengantar Ekonomi. Melihat dari dekat bagaimana konsumen memilih, bagaimana perusahaan berproduksi dan menetapkan harga, bagaimana berbagai bentuk pasar bekerja, serta kapan pasar gagal. Contoh memakai dunia Kopi Pagi yang sama dan data resmi Indonesia serta negara lain.',
  chapters: [
    pilihanKonsumen,
    produksiDanBiaya,
    persainganSempurna,
    monopoli,
    oligopoliDanGameTheory,
    pasarTenagaKerja,
    kegagalanPasar,
    kemiskinanDanKetimpangan,
  ],
});
