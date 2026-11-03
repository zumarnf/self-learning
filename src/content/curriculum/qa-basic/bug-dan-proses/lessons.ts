import {
  callout,
  checklist,
  code,
  compare,
  h2,
  p,
  references,
  steps,
  table,
  terms,
  ul,
} from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * QA Basic — Chapter 4, seven lessons.
 *
 * Everything a tester produces for other people: defect reports, severity and priority, the
 * defect lifecycle, a test plan, a regression run on a fixed version, honest metrics, and the
 * completion report that closes the category. The bugs reported here are the ones the reader found
 * in chapters 2 and 3, so every report describes a failure that was actually observed.
 *
 * Outputs come from plans/jalur-qa-engineer/keluaran/bab4-*.txt. Versions 1.4.4 and 1.5.0 of
 * Kedai Buku used in lessons 4.3 and 4.5 are patched copies whose diffs are printed in full in the
 * lessons themselves and stored under plans/jalur-qa-engineer/keluaran/.
 */
export const lessons: LessonDraft[] = [
  written(
    'laporan-bug',
    'Laporan Bug yang Bisa Direproduksi',
    10,
    'Isi sebuah laporan bug yang langsung bisa dikerjakan developer, dan kenapa laporan yang tidak bisa direproduksi hampir sama dengan tidak melapor.',
    [
      p(
        'Rina menemukan bahwa potongan HEMAT10 tidak dibatasi Rp25.000, lalu menulis laporan singkat. "Diskon HEMAT10 kebesaran. Coba pesan 3 buku SQL pakai HEMAT10." Sore harinya developer membalas, "tidak bisa direproduksi, yang muncul malah stok tinggal 2." Laporan itu ditutup. Bug-nya tetap ada, dan baru ditemukan lagi tiga minggu kemudian oleh pemilik toko yang heran kenapa laporan keuangannya selalu kurang beberapa ratus rupiah.',
      ),
      p(
        'Developer itu tidak berbohong. Di komputernya, stok Belajar SQL dari Nol memang tinggal dua karena terpakai pengujian lain, sehingga pesanan tiga buku ditolak sebelum diskonnya sempat dihitung. Laporan Rina tidak menyebut keadaan data yang dibutuhkan, tidak menyebut akun yang dipakai, dan tidak menyebut berapa potongan yang seharusnya. Bug yang ditemukan dengan susah payah hilang karena laporannya.',
      ),
      p(
        'Laporan bug adalah hasil kerja tester yang paling sering dibaca orang lain. Sub-bab ini membahas isinya satu per satu, dengan bug batas potongan sebagai contoh dari awal sampai akhir.',
      ),

      terms(
        {
          term: 'defect report (laporan bug)',
          meaning:
            'Dokumen yang mencatat kemunculan, sifat, dan status sebuah defect, sesuai glosarium ISTQB. Di tim sehari-hari sering disebut laporan bug, tiket bug, atau issue. Silabus ISTQB menyebut tiga tujuannya, yaitu memberi informasi yang cukup untuk memperbaiki, menjadi alat memantau mutu, dan memberi bahan perbaikan proses.',
        },
        {
          term: 'reproducible (bisa direproduksi)',
          meaning:
            'Sifat bug yang selalu muncul lagi kalau langkah yang sama diulang dalam keadaan yang sama, dibaca "riprodyusibel". Laporan yang baik membuat bug-nya bisa direproduksi orang lain dalam beberapa menit. Bug yang tidak bisa direproduksi sangat sulit diperbaiki, karena developer tidak bisa memastikan perbaikannya berhasil.',
        },
        {
          term: 'steps to reproduce',
          meaning:
            'Bagian laporan berisi langkah bernomor untuk memicu failure-nya, dibaca "steps tu riprodyus". Langkah yang baik dimulai dari keadaan yang jelas, misalnya "database baru direset", dan tidak melompati langkah yang terasa sepele bagi penulisnya, seperti login.',
        },
        {
          term: 'environment (dalam laporan)',
          meaning:
            'Keterangan tentang tempat bug ditemukan, yaitu versi aplikasi, browser beserta versinya, sistem operasi, dan environment-nya seperti staging atau lokal. Contohnya "Kedai Buku 1.4.2, lokal, Node 26.5.0". Tanpa keterangan ini, developer bisa mencari di versi yang salah.',
        },
        {
          term: 'evidence (bukti)',
          meaning:
            'Lampiran yang membuktikan failure-nya, dibaca "evidens". Bisa berupa keluaran `curl`, hasil query SQL, pesan Console, tangkapan layar, atau rekaman layar. Bukti berupa teks lebih berguna daripada gambar karena bisa disalin dan dicari, tetapi selalu periksa dulu bahwa bukti tidak memuat password atau token.',
        },
        {
          term: 'issue tracker',
          meaning:
            'Aplikasi tempat tim mencatat dan mengikuti laporan bug, dibaca "isyu treker". Contohnya GitHub Issues, Jira, atau GitLab Issues. Bentuk kolomnya berbeda-beda, tetapi isi laporan yang baik sama di mana pun. Banyak tim menyediakan template supaya setiap laporan memuat bagian yang sama.',
        },
      ),

      h2('Isi laporan bug menurut ISTQB'),
      p(
        'Silabus ISTQB menyebut isi laporan bug yang biasanya dicatat saat dynamic testing. Tabel berikut menuliskannya ulang dengan contoh untuk bug batas potongan.',
      ),
      table(
        ['Bagian', 'Contoh untuk bug batas potongan'],
        [
          ['ID unik', '`KB-014`, biasanya diberikan issue tracker'],
          [
            'Judul berisi ringkasan',
            'Potongan HEMAT10 tidak dibatasi Rp25.000 untuk subtotal di atas Rp250.000',
          ],
          ['Tanggal, pelapor, dan perannya', '9 Oktober 2026, Rina, QA Engineer'],
          ['Objek dan environment uji', 'Kedai Buku 1.4.2, lokal, Node 26.5.0, diuji lewat API'],
          ['Konteks', 'Ditemukan dengan decision table untuk R3.3, aturan A6, test case TC-DT-A6'],
          [
            'Langkah reproduksi beserta bukti',
            'Langkah bernomor, keluaran `curl`, dan hasil query SQL',
          ],
          [
            'Expected dan actual result',
            'Potongan Rp25.000 dan total Rp230.000, bukan potongan Rp25.500 dan total Rp229.500',
          ],
          ['Severity', 'Dibahas di sub-bab 4.2'],
          ['Priority', 'Dibahas di sub-bab 4.2'],
          ['Status', 'Baru, lalu berpindah seperti dibahas di sub-bab 4.3'],
          ['Rujukan', 'R3.3 versi 1.3 dan TC-DT-A6'],
        ],
        'Diringkas dari bagian 5.5 silabus ISTQB Foundation Level v4.0.1.',
      ),

      h2('Judul yang bekerja'),
      p(
        'Judul adalah bagian yang paling sering dibaca, karena ia tampil di daftar bug dan di notifikasi. Judul yang baik menyebut apa yang salah, di mana, dan dalam keadaan apa, tanpa harus membuka isinya.',
      ),
      compare(
        {
          title: 'Judul yang kabur',
          lang: 'text',
          code: `
            Diskon error
            HEMAT10 tidak jalan
            Bug di checkout!!!
          `,
          notes: [
            'Tidak menyebut apa yang salah dari diskonnya',
            'Kata "tidak jalan" menyesatkan, karena potongannya justru diberikan',
            'Tanda seru tidak menambah informasi apa pun',
          ],
        },
        {
          title: 'Judul yang bekerja',
          lang: 'text',
          code: `
            Potongan HEMAT10 tidak dibatasi Rp25.000
            untuk subtotal di atas Rp250.000
          `,
          notes: [
            'Menyebut aturan yang dilanggar dan keadaan pemicunya',
            'Developer sudah bisa menebak lokasi kodenya hanya dari judul',
          ],
        },
      ),

      h2('Langkah reproduksi'),
      p(
        'Langkah yang baik dimulai dari keadaan yang bisa dibuat siapa saja, lalu menyebut setiap tindakan, termasuk yang terasa sepele. Untuk bug batas potongan, langkahnya seperti ini.',
      ),
      steps(
        {
          title: 'Kembalikan data ke keadaan awal',
          body: 'Jalankan `node kedai.mjs --ulang`. Stok Belajar SQL dari Nol menjadi 5.',
        },
        {
          title: 'Login sebagai ayu@contoh.id',
          body: 'Lewat API `POST /api/masuk` dengan password `rahasia123`, lalu simpan token-nya.',
        },
        {
          title: 'Pesan tiga Belajar SQL dari Nol dengan kode HEMAT10',
          body: 'Lewat API `POST /api/pesanan` dengan body `{"item":[{"bukuId":1,"jumlah":3}],"kodeDiskon":"HEMAT10"}`. Subtotalnya Rp255.000.',
        },
        {
          title: 'Bandingkan potongan dengan R3.3',
          body: 'Sepuluh persen dari Rp255.000 adalah Rp25.500, sedangkan R3.3 membatasi potongan paling banyak Rp25.000.',
        },
      ),
      p(
        'Perhatikan langkah pertama. Itulah yang tidak ada di laporan Rina di awal sub-bab, dan ketiadaannya yang membuat developer gagal mereproduksi.',
      ),

      h2('Expected, actual, dan bukti'),
      p(
        'Expected result ditulis sebagai angka persis beserta sumbernya, dan actual result ditulis sebagai apa yang benar-benar terjadi, sebaiknya dengan bukti yang bisa disalin.',
      ),
      code(
        'text',
        `
        Expected (R3.3 versi 1.3):
          potongan 25000, total 230000

        Actual:
          {"id":2,"subtotal":255000,"potongan":25500,"ongkir":0,"total":229500,"status":"dibuat"}

        Bukti di database:
          id | subtotal | potongan | total
          ---+----------+----------+-------
          2  | 255000   | 25500    | 229500
        `,
      ),
      callout(
        'warning',
        'Periksa bukti sebelum dilampirkan',
        'Keluaran login berisi token, dan tangkapan tab Network bisa berisi password. Ganti bagian rahasia dengan keterangan seperti "(32 karakter acak)", sama seperti yang dilakukan materi ini. Laporan bug sering dibaca lebih banyak orang daripada yang kamu kira.',
      ),

      h2('Satu laporan untuk satu bug'),
      p(
        'Kalau satu sesi menemukan beberapa masalah, tulis satu laporan untuk setiap akar masalah. Laporan "beberapa masalah di checkout" yang memuat batas potongan, ongkir, dan stok sekaligus tidak bisa ditutup sampai ketiganya beres, tidak bisa dibagi ke tiga developer, dan prioritasnya tidak bisa ditentukan. Sebaliknya, beberapa gejala dari satu akar masalah cukup satu laporan, seperti total minus dan stok bertambah dari pesanan berjumlah negatif di sub-bab 3.3.',
      ),

      h2('Rangkuman'),
      ul(
        'Laporan bug yang tidak bisa direproduksi hampir sama dengan tidak melapor, karena developer tidak bisa memastikan perbaikannya.',
        'Isi minimumnya adalah judul yang informatif, environment, langkah dari keadaan yang jelas, expected beserta sumbernya, actual, dan bukti.',
        'Judul menyebut apa yang salah, di mana, dan dalam keadaan apa.',
        'Langkah pertama hampir selalu keadaan awal data dan akun yang dipakai, karena itulah yang paling sering terlupa.',
        'Bukti berupa teks lebih berguna daripada gambar, dan harus dibersihkan dari password serta token.',
        'Satu laporan untuk satu akar masalah.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Developer mencoba laporan pertama Rina, yang hanya berbunyi "coba pesan 3 buku SQL pakai HEMAT10", di Kedai Buku miliknya yang datanya sudah terpakai pengujian lain.',
      ),
      code(
        'bash',
        `
        $ curl -s -X POST http://localhost:3000/api/pesanan ... -d '{"item":[{"bukuId":1,"jumlah":3}],"kodeDiskon":"HEMAT10"}'
        {"error":"Stok \\"Belajar SQL dari Nol\\" tinggal 2"}
        `,
        { caption: 'Stok Belajar SQL dari Nol di komputer developer tinggal dua.' },
      ),
      p(
        'Pesanan ditolak sebelum diskonnya dihitung. Developer juga mencoba tanpa login karena laporannya tidak menyebutnya, dan mendapat `Perlu masuk dulu`. Dari sudut pandangnya, bug itu memang tidak ada. Rina lalu menulis ulang laporannya dengan empat langkah di atas. Developer mengikutinya persis.',
      ),
      code(
        'bash',
        `
        $ node kedai.mjs --ulang
        Kedai Buku 1.4.2 jalan di http://localhost:3000
        $ curl -s -X POST http://localhost:3000/api/masuk -H 'Content-Type: application/json' -d '{"email":"ayu@contoh.id","password":"rahasia123"}'
        {"token":"(32 karakter acak)","nama":"Ayu"}
        $ curl -s -X POST http://localhost:3000/api/pesanan -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"item":[{"bukuId":1,"jumlah":3}],"kodeDiskon":"HEMAT10"}'
        {"id":2,"subtotal":255000,"potongan":25500,"ongkir":0,"total":229500,"status":"dibuat"}
        `,
      ),
      p(
        'Bug-nya muncul dalam satu menit. Perbedaan kedua laporan bukan pada bug-nya, karena bug-nya sama persis, melainkan pada apakah orang lain bisa melihat apa yang dilihat Rina.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Pesan yang diterima developer saat mencoba laporan yang buruk patut dibaca dengan teliti, karena keduanya menjelaskan kenapa reproduksi gagal.',
      ),
      code(
        'text',
        `
        {"error":"Stok \\"Belajar SQL dari Nol\\" tinggal 2"}
        {"error":"Perlu masuk dulu"}
        `,
      ),
      p(
        'Keduanya bukan bug. Pesan pertama adalah pemeriksaan stok yang bekerja dengan benar pada data yang berbeda. Pesan kedua adalah penolakan karena belum login. Tetapi keduanya menutupi bug yang sebenarnya, karena aplikasi berhenti sebelum sampai ke perhitungan diskon. Ini bentuk lain dari defect masking yang dibahas di sub-bab 2.1, kali ini disebabkan laporan yang tidak lengkap, bukan oleh test case.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Stok "Belajar SQL dari Nol" tinggal 2` saat mereproduksi',
            'Data di komputer developer berbeda dari data saat bug ditemukan',
            'Tambahkan langkah reset data di laporan',
          ],
          [
            '`Perlu masuk dulu` saat mereproduksi',
            'Laporan tidak menyebut perlunya login dan akun yang dipakai',
            'Tambahkan langkah login lengkap dengan akunnya',
          ],
          [
            '"Tidak bisa direproduksi" dari developer',
            'Langkah atau keadaan awal di laporan tidak lengkap',
            'Jangan langsung menutup. Minta developer menyebut apa yang ia lihat, lalu lengkapi laporannya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Hampir semua kesalahan menulis laporan berasal dari menulis untuk diri sendiri, bukan untuk orang yang akan memperbaiki.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Tidak menyebut keadaan awal data',
            'Datanya sudah ada di komputerku',
            'Data developer berbeda, dan bug tertutup oleh perilaku lain',
          ],
          [
            'Melompati langkah yang terasa sepele',
            'Semua orang tahu harus login dulu',
            'Developer mencoba tanpa login dan mendapat pesan yang berbeda',
          ],
          [
            'Menulis expected result tanpa angka dan tanpa sumber',
            'Bug-nya sudah jelas',
            'Developer dan tester bisa berbeda pendapat tentang apa yang benar',
          ],
          [
            'Menggabungkan beberapa masalah dalam satu laporan',
            'Lebih sedikit laporan yang ditulis',
            'Laporan tidak bisa ditutup, dibagi, atau diprioritaskan dengan jelas',
          ],
          [
            'Hanya melampirkan tangkapan layar',
            'Gambar lebih meyakinkan',
            'Isinya tidak bisa disalin, dan sering memuat data rahasia yang tidak disadari',
          ],
          [
            'Menulis dengan nada menyalahkan',
            'Bug-nya memang dari kode orang itu',
            'Laporan dibaca sebagai serangan dan perbaikannya tertunda',
          ],
        ],
      ),
      p(
        'Baris pertama adalah inti studi kasus. Keadaan awal adalah bagian laporan yang paling sering terlupa justru karena bagi penulisnya keadaan itu tidak terlihat. Ia sudah ada di komputernya, dan ia tidak menyadari bahwa komputer orang lain berbeda. Kebiasaan menguji dari keadaan yang direset, seperti di sub-bab 3.1, sekaligus membuat langkah pertama laporan selalu jelas.',
      ),
      callout(
        'tip',
        'Uji laporanmu sebelum dikirim',
        'Sebelum mengirim, ikuti langkah di laporanmu sendiri dari awal, dimulai dengan mereset data. Kalau ada langkah yang kamu lakukan tetapi tidak tertulis, laporannya belum lengkap.',
      ),

      references(
        {
          label: 'defect report',
          href: 'https://glossary.istqb.org/en_US/term/defect-report',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 5.5 silabusnya memuat tujuan dan isi laporan bug',
        },
        {
          label: 'Configuring issue templates for your repository',
          href: 'https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository',
          source: 'GitHub Docs',
          note: 'Cara tim menyediakan template supaya setiap laporan bug memuat bagian yang sama',
        },
      ),
    ],
  ),
  written(
    'severity-dan-priority',
    'Severity dan Priority',
    8,
    'Dua ukuran yang sering tertukar, yaitu seberapa parah akibat sebuah bug dan seberapa cepat ia harus diperbaiki.',
    [
      p(
        'Sampai akhir Bab 3, daftar temuan Kedai Buku sudah lebih dari lima belas. Developernya dua orang, dan toko dibuka hari Senin. Tidak semuanya bisa diperbaiki sebelum itu. Pemilik toko bertanya, "yang mana dulu?" Kalau semua laporan ditandai "penting", pertanyaan itu tidak terjawab, dan developer akan mengerjakan yang paling mudah lebih dulu, bukan yang paling merugikan.',
      ),
      p(
        'Dua ukuran membantu menjawabnya. Severity mengukur seberapa parah akibat sebuah bug kalau terjadi. Priority mengukur seberapa cepat bug itu harus diperbaiki. Keduanya sering dianggap sama, padahal sebuah bug bisa sangat parah tetapi boleh ditunda, atau sangat ringan tetapi harus diperbaiki hari ini juga. Sub-bab ini membahas bedanya, lalu memakainya untuk mengurutkan seluruh temuan Kedai Buku.',
      ),

      terms(
        {
          term: 'severity',
          meaning:
            'Tingkat dampak sebuah defect terhadap pengembangan, pengujian, atau pemakaian sistem, sesuai glosarium ISTQB, dibaca "siveriti". Severity bertanya "kalau bug ini terjadi, seberapa buruk akibatnya?" Contohnya, pembeli bisa membaca pesanan orang lain punya severity lebih tinggi daripada ikon tab yang hilang.',
        },
        {
          term: 'priority',
          meaning:
            'Tingkat kepentingan sebuah pekerjaan menurut kriteria tertentu, sesuai glosarium ISTQB, dibaca "praioriti". Untuk bug, priority bertanya "seberapa cepat ini harus diperbaiki?" Jawabannya dipengaruhi severity, tetapi juga oleh seberapa sering bug itu terjadi, siapa yang terdampak, tenggat rilis, dan biaya perbaikannya.',
        },
        {
          term: 'skala severity',
          meaning:
            'Tingkatan yang dipakai tim untuk menulis severity. Tidak ada skala yang baku untuk semua tim. Kategori ini memakai empat tingkat, yaitu kritis, tinggi, sedang, dan rendah. Yang penting, setiap tingkat punya arti yang disepakati, misalnya kritis berarti kehilangan uang, data bocor, atau aplikasi tidak bisa dipakai sama sekali.',
        },
        {
          term: 'likelihood (kemungkinan terjadi)',
          meaning:
            'Seberapa mungkin pengguna mengalami sebuah bug, dibaca "laiklihud". Bug yang hanya muncul kalau server dijalankan dari folder yang salah jauh lebih jarang dialami daripada bug di tombol yang ditekan setiap pembeli. Likelihood adalah salah satu alasan utama priority bisa berbeda dari severity.',
        },
        {
          term: 'workaround',
          meaning:
            'Cara sementara menghindari bug sampai diperbaiki, dibaca "werk araund". Contohnya, selama kode `hemat10` dengan huruf kecil ditolak, pembeli bisa mengetiknya dengan huruf besar. Adanya workaround yang mudah sering menurunkan priority, walau severity-nya tetap.',
        },
      ),

      h2('Dua pertanyaan yang berbeda'),
      table(
        ['', 'Severity', 'Priority'],
        [
          ['Pertanyaannya', 'Seberapa parah akibatnya?', 'Seberapa cepat harus diperbaiki?'],
          [
            'Ditentukan terutama oleh',
            'Dampak pada pengguna, data, uang, atau keamanan',
            'Severity ditambah kemungkinan terjadi, tenggat, workaround, dan biaya',
          ],
          [
            'Yang biasanya mengisi',
            'Tester, karena ia yang melihat dampaknya',
            'Product owner atau pemilik produk, karena ia yang memutuskan urutan kerja',
          ],
          [
            'Apakah bisa berubah',
            'Jarang, kecuali dampaknya ternyata keliru dinilai',
            'Sering, misalnya mendekati hari rilis',
          ],
        ],
      ),
      p(
        'Siapa yang mengisi kedua kolom itu berbeda antar tim, dan silabus ISTQB tidak menetapkannya. Pembagian di tabel di atas adalah kebiasaan yang umum. Yang tidak berubah di tim mana pun adalah bahwa keduanya ditulis terpisah, karena keduanya menjawab pertanyaan yang berbeda.',
      ),

      h2('Empat kombinasi'),
      p(
        'Karena severity dan priority terpisah, ada empat kombinasi, dan Kedai Buku punya contoh nyata untuk hampir semuanya.',
      ),
      table(
        ['Kombinasi', 'Contoh', 'Kenapa'],
        [
          [
            'Severity tinggi, priority tinggi',
            'Pembeli bisa membaca pesanan pembeli lain',
            'Data pelanggan bocor dan bisa dialami siapa saja yang punya akun',
          ],
          [
            'Severity tinggi, priority rendah',
            'Server mati total kalau dijalankan dari folder yang salah',
            'Akibatnya parah, tetapi hanya terjadi saat salah setup dan mudah dihindari',
          ],
          [
            'Severity rendah, priority tinggi',
            'Contoh rekaan, nama toko di judul halaman salah ketik sehari sebelum peluncuran',
            'Tidak ada fungsi yang rusak, tetapi semua pengunjung melihatnya di hari terpenting',
          ],
          [
            'Severity rendah, priority rendah',
            'Ikon tab browser tidak ada karena favicon membalas 404',
            'Tidak ada yang dirugikan, dan tidak ada tenggat yang mendesak',
          ],
        ],
      ),
      p(
        'Baris ketiga sengaja ditandai rekaan, karena Kedai Buku tidak punya bug seperti itu. Baris kedua menarik justru karena berlawanan dengan intuisi. Bug yang mematikan seluruh server terdengar harus diperbaiki saat ini juga, tetapi kalau satu-satunya pemicunya adalah salah folder saat menyalakan, pemilik toko bisa memutuskan bug lain lebih mendesak.',
      ),

      h2('Menilai severity dengan alasan'),
      p(
        'Severity tanpa alasan mudah diperdebatkan. Tuliskan dampaknya dalam bahasa yang dipahami pemilik produk, yaitu siapa yang terdampak, apa yang hilang, dan berapa besar. Pertanyaan berikut membantu.',
      ),
      ul(
        'Apakah ada uang yang hilang, barang yang tercatat keliru, atau data yang bocor?',
        'Apakah alur utama, misalnya memesan, tidak bisa diselesaikan oleh sebagian pengguna?',
        'Berapa banyak pengguna yang bisa mengalaminya, dan seberapa mudah memicunya?',
        'Apakah ada workaround yang mudah?',
        'Apakah akibatnya bisa diperbaiki belakangan, atau tidak bisa dibatalkan?',
      ),

      h2('Rangkuman'),
      ul(
        'Severity mengukur parahnya akibat, priority mengukur cepatnya perbaikan. Keduanya ditulis terpisah.',
        'Priority dipengaruhi severity, kemungkinan terjadi, tenggat, workaround, dan biaya perbaikan.',
        'Keempat kombinasi tinggi dan rendah benar-benar terjadi, termasuk severity tinggi dengan priority rendah.',
        'Severity ditulis dengan alasan dalam bahasa dampak, bukan sekadar label.',
        'Skala dan pembagian peran berbeda antar tim. Sepakati artinya sebelum dipakai.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina mengusulkan severity untuk seluruh temuan Kedai Buku 1.4.2, lalu pemilik toko menentukan priority-nya dalam satu rapat setengah jam. Kolom terakhir adalah alasan pemilik toko.',
      ),
      table(
        ['Temuan', 'Sub-bab', 'Severity', 'Priority', 'Alasan priority'],
        [
          [
            'Pesanan orang lain bisa dibaca',
            '3.5',
            'Kritis',
            'Kritis',
            'Data pelanggan bocor ke siapa saja',
          ],
          [
            'Jumlah nol dan minus diterima server',
            '3.3',
            'Kritis',
            'Tinggi',
            'Stok dan uang tercatat keliru, walau hanya lewat API',
          ],
          [
            'Buku yang dihapus tetap terpesan',
            '3.2',
            'Tinggi',
            'Kritis',
            'Dialami setiap pembeli yang menghapus isi keranjang',
          ],
          [
            'Tombol pesan tidak terjangkau keyboard',
            '3.7',
            'Tinggi',
            'Tinggi',
            'Sebagian pembeli tidak bisa memesan sama sekali',
          ],
          [
            'Pembatalan setelah dikirim diterima',
            '2.5',
            'Tinggi',
            'Tinggi',
            'Uang kembali padahal buku sudah dikirim',
          ],
          [
            'Potongan tidak dibatasi Rp25.000',
            '2.4',
            'Tinggi',
            'Tinggi',
            'Kerugian di setiap pesanan besar',
          ],
          [
            'Stok minus dari buku di dua baris',
            '2.6',
            'Tinggi',
            'Sedang',
            'Hanya bisa dipicu lewat API',
          ],
          [
            'Pesan login membedakan email dan password',
            '2.1',
            'Tinggi',
            'Tinggi',
            'Daftar pelanggan bisa dikumpulkan orang lain',
          ],
          [
            'Server mati kalau dijalankan dari folder salah',
            '3.1',
            'Kritis',
            'Rendah',
            'Hanya terjadi saat salah setup',
          ],
          [
            'Respons 500 membocorkan stack trace',
            '3.4',
            'Sedang',
            'Sedang',
            'Informasi dalam server terbuka, tanpa data pelanggan',
          ],
          [
            'Ongkir dihitung sebelum potongan',
            '2.4',
            'Sedang',
            'Sedang',
            'Kerugian Rp15.000 pada sebagian pesanan',
          ],
          [
            'Umur 17 ditolak',
            '2.3',
            'Sedang',
            'Sedang',
            'Sekelompok kecil calon pembeli gagal mendaftar',
          ],
          [
            'Email beda huruf membuat akun ganda',
            '2.2',
            'Sedang',
            'Sedang',
            'Pesanan tersebar di dua akun',
          ],
          [
            'Halaman melebar di ponsel',
            '3.7',
            'Sedang',
            'Tinggi',
            'Pemilik memperkirakan banyak pembeli memakai ponsel',
          ],
          [
            'Kolom jumlah tanpa nama aksesibel',
            '3.7',
            'Sedang',
            'Sedang',
            'Pembaca layar tidak menyebut buku mana',
          ],
          [
            'HEMAT10 di bawah batas diam tanpa pesan',
            '2.4',
            'Rendah',
            'Sedang',
            'Membingungkan, memicu keluhan',
          ],
          [
            'hemat10 huruf kecil ditolak',
            '2.2',
            'Rendah',
            'Rendah',
            'Workaround mudah, ketik huruf besar',
          ],
          [
            'Kontras teks Stok habis rendah',
            '3.7',
            'Rendah',
            'Sedang',
            'Mudah diperbaiki, berdampak pada banyak orang',
          ],
          [
            'Password 65 karakter diterima',
            '2.3',
            'Rendah',
            'Rendah',
            'Tidak merugikan siapa pun saat ini',
          ],
          ['Favicon tidak ada', '3.2', 'Rendah', 'Rendah', 'Hanya ikon tab kosong'],
        ],
      ),
      p(
        'Perhatikan tiga baris yang severity dan priority-nya berbeda. Buku yang dihapus tetap terpesan dinaikkan priority-nya ke kritis karena dialami begitu banyak pembeli. Halaman yang melebar di ponsel dinaikkan karena pemilik toko memperkirakan banyak pelanggannya akan berbelanja dari ponsel. Server yang mati dari folder salah diturunkan karena pemicunya hanya kesalahan setup. Ketiganya keputusan pemilik toko yang sah, dan semuanya bisa dijelaskan karena severity dan priority ditulis terpisah.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Menilai severity paling sulit ketika pesan error-nya terlihat menakutkan atau justru terlihat sepele. Dua pesan berikut dari Kedai Buku menguji penilaian itu.',
      ),
      code(
        'text',
        `
        Error [ERR_HTTP_HEADERS_SENT]: Cannot write headers after they are sent to the client
        Failed to load resource: the server responded with a status of 404 (Not Found)
        `,
      ),
      p(
        'Pesan pertama terlihat menakutkan, dan memang akibatnya parah karena seluruh server mati. Tetapi pemicunya hanya salah folder saat menyalakan server, sehingga priority-nya rendah. Pesan kedua tampil merah di Console, tetapi akibatnya hanya ikon tab yang kosong. Pelajarannya, nilailah dari akibat dan kemungkinan terjadinya, bukan dari tampilan pesannya.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`ERR_HTTP_HEADERS_SENT`',
            'Server membalas dua kali saat `halaman.html` tidak ditemukan, lalu mati',
            'Severity kritis karena seluruh layanan berhenti, priority rendah karena hanya terjadi saat salah setup',
          ],
          [
            '`Failed to load resource` untuk favicon',
            'Kedai Buku tidak menyediakan ikon',
            'Severity dan priority rendah',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan di sub-bab ini biasanya berupa mencampur kedua ukuran, atau menilai tanpa alasan.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menandai semua bug sebagai kritis',
            'Supaya cepat diperbaiki',
            'Label kritis kehilangan arti, dan developer memilih sendiri yang mana dulu',
          ],
          [
            'Menyamakan severity dengan priority',
            'Bug parah pasti harus cepat',
            'Server yang mati karena salah setup bisa ditunda, sementara buku yang dihapus tetap terpesan tidak bisa',
          ],
          [
            'Menilai dari tampilan pesan error',
            'Pesannya terlihat serius',
            'Favicon 404 tampil merah tetapi tidak merugikan siapa pun',
          ],
          [
            'Menulis severity tanpa alasan',
            'Labelnya sudah jelas',
            'Pemilik produk tidak bisa menimbang, dan perdebatan berulang di setiap rapat',
          ],
          [
            'Mengubah severity karena tidak setuju dengan priority',
            'Supaya bug-nya dikerjakan',
            'Penilaian dampak menjadi tidak jujur. Sampaikan keberatan tentang priority secara terbuka',
          ],
        ],
      ),
      p(
        'Baris terakhir menyangkut integritas tester. Kalau pemilik produk menurunkan priority bug yang menurutmu berbahaya, jangan menaikkan severity-nya supaya terlihat lebih mendesak. Tulis dampaknya sejelas mungkin, sampaikan keberatanmu, lalu hormati keputusannya. Severity yang jujur adalah alasan pemilik produk mau mempercayai penilaianmu berikutnya.',
      ),
      callout(
        'tip',
        'Tulis dampaknya, bukan labelnya',
        'Daripada hanya menulis "severity tinggi", tulis "setiap pesanan di atas Rp250.000 dengan HEMAT10 memberi potongan lebih dari batas, selisihnya bertambah seiring besar belanja". Kalimat seperti itu membuat label severity hampir tidak perlu diperdebatkan.',
      ),

      references(
        {
          label: 'severity',
          href: 'https://glossary.istqb.org/en_US/term/severity',
          source: 'ISTQB Glossary',
        },
        {
          label: 'priority',
          href: 'https://glossary.istqb.org/en_US/term/priority',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 5.5 menyebut severity dan priority sebagai bagian terpisah dari laporan bug',
        },
      ),
    ],
  ),
  written(
    'siklus-hidup-bug',
    'Siklus Hidup Bug dan Bekerja Bersama Developer',
    10,
    'Status yang dilalui sebuah laporan bug dari ditemukan sampai ditutup, dan cara bertindak di setiap perpindahannya.',
    [
      p(
        'Developer Kedai Buku membalas laporan bug jumlah barang dengan satu kalimat. "Sudah diperbaiki di 1.4.4, silakan dicek." Status laporannya berubah menjadi menunggu pengujian ulang. Rina mencoba lagi langkah di laporannya, yaitu memesan dengan jumlah minus dua, dan pesanan itu kini ditolak. Godaan terbesar saat itu adalah langsung menekan tombol tutup.',
      ),
      p(
        'Rina tidak menekannya. Ia mencoba satu angka lagi, yaitu nol, dan pesanan berjumlah nol masih diterima. Laporan itu ia buka kembali. Satu keputusan kecil di satu perpindahan status mencegah bug yang setengah diperbaiki lolos ke pembeli.',
      ),
      p(
        'Setiap laporan bug melewati serangkaian status dari ditemukan sampai ditutup. Sub-bab ini membahas status-status itu, apa yang dilakukan tester di setiap perpindahannya, dan cara bekerja bersama developer supaya perjalanan itu secepat mungkin tanpa ada bug yang hilang di tengah jalan.',
      ),

      terms(
        {
          term: 'defect management',
          meaning:
            'Proses mengenali, mencatat, mengelompokkan, menyelidiki, memperbaiki, dan menuntaskan defect, sesuai glosarium ISTQB. Silabus ISTQB menyebut proses ini minimal berisi alur kerja untuk setiap laporan dari ditemukan sampai ditutup, beserta aturan pengelompokannya, dan harus diikuti semua pihak yang terlibat.',
        },
        {
          term: 'status bug',
          meaning:
            'Keadaan sebuah laporan bug pada satu waktu. Silabus ISTQB memberi contoh status seperti open, deferred, duplicate, waiting to be fixed, awaiting confirmation testing, re-opened, closed, dan rejected. Nama persisnya berbeda di setiap issue tracker, tetapi maknanya mirip.',
        },
        {
          term: 'reopened (dibuka kembali)',
          meaning:
            'Status laporan yang tadinya dianggap sudah diperbaiki, tetapi confirmation testing membuktikan bug-nya masih ada atau hanya sebagian yang hilang. Membuka kembali laporan lebih baik daripada membuat laporan baru, karena seluruh riwayat dan diskusinya tetap di satu tempat.',
        },
        {
          term: 'rejected (ditolak)',
          meaning:
            'Status laporan yang diputuskan bukan defect, misalnya karena perilakunya memang sesuai requirement, sering ditulis "works as designed", atau karena laporannya keliru. Penolakan seharusnya disertai alasan. Kalau alasannya requirement yang kabur, yang perlu diperbaiki adalah requirement-nya.',
        },
        {
          term: 'duplicate (duplikat)',
          meaning:
            'Status laporan yang menggambarkan bug yang sama dengan laporan lain yang sudah ada. Contohnya laporan total pesanan minus dan laporan stok bertambah dari pesanan berjumlah negatif, yang akar masalahnya satu. Laporan duplikat ditutup dengan menunjuk laporan aslinya.',
        },
        {
          term: 'deferred (ditunda)',
          meaning:
            'Status laporan yang diakui sebagai bug tetapi sengaja tidak diperbaiki di rilis ini, misalnya karena priority-nya rendah. Ditunda bukan berarti dilupakan. Laporan seperti ini tetap terbuka dan muncul di laporan penutup sebagai bug yang belum diperbaiki.',
        },
        {
          term: 'cannot reproduce',
          meaning:
            'Balasan developer yang berarti langkah di laporan tidak menghasilkan failure yang sama di tempatnya. Ini bukan status akhir yang wajar untuk bug yang benar-benar terjadi. Biasanya artinya laporan kurang lengkap, seperti di sub-bab 4.1, atau environment-nya berbeda.',
        },
      ),

      h2('Status-status sebuah laporan'),
      p(
        'Alur yang dipakai tim berbeda-beda. Berikut bentuk sederhana yang mencakup status dari silabus ISTQB. Kalau digambar sebagai state diagram seperti di sub-bab 2.5, bentuknya begini.',
      ),
      code(
        'text',
        `
        [Baru] ---dianalisis---> [Menunggu diperbaiki] ---diperbaiki---> [Menunggu retest] ---lulus---> [Ditutup]
          |                            |                                      |
          |                            +---ditunda---> [Ditunda]              +---gagal---> [Dibuka kembali]
          |                                                                                       |
          +---bukan bug---> [Ditolak]                                                             v
          |                                                                          kembali ke [Menunggu diperbaiki]
          +---sama dengan laporan lain---> [Duplikat]
        `,
        {
          caption:
            'Satu bentuk umum. Issue tracker di timmu mungkin memakai nama dan jumlah status yang berbeda.',
        },
      ),
      table(
        ['Status', 'Siapa yang biasanya bertindak', 'Yang dilakukan'],
        [
          ['Baru', 'Tester', 'Menulis laporan lengkap seperti di sub-bab 4.1'],
          [
            'Menunggu diperbaiki',
            'Product owner lalu developer',
            'Menentukan priority, lalu developer mengerjakannya',
          ],
          [
            'Menunggu retest',
            'Tester',
            'Confirmation testing, lalu regression testing di sekitarnya',
          ],
          ['Dibuka kembali', 'Tester', 'Menulis apa yang masih gagal beserta buktinya'],
          [
            'Ditolak',
            'Product owner atau developer',
            'Menyertakan alasan dan rujukan requirement-nya',
          ],
          [
            'Duplikat',
            'Siapa saja yang menyadarinya',
            'Menunjuk laporan asli, lalu menutup yang baru',
          ],
          ['Ditunda', 'Product owner', 'Mencatat alasan, dan kapan akan ditinjau lagi'],
          ['Ditutup', 'Tester', 'Menutup hanya setelah confirmation testing lulus'],
        ],
      ),

      h2('Saat laporan menunggu retest'),
      p(
        'Perpindahan dari menunggu retest ke ditutup adalah tanggung jawab tester, dan di sinilah bug paling sering lolos. Silabus ISTQB menyebut confirmation testing sebaiknya mengulang semua test yang tadinya gagal karena defect itu, atau menambah test baru untuk perubahan yang dibuat. Dalam praktik, tiga hal perlu dilakukan.',
      ),
      steps(
        {
          title: 'Pastikan versinya benar',
          body: 'Periksa nomor versi sebelum menguji. Menguji versi lama lalu menyimpulkan "masih gagal" membuang waktu semua orang.',
        },
        {
          title: 'Ulangi langkah di laporan',
          body: 'Ini confirmation testing dalam bentuk paling dasar. Failure yang dilaporkan seharusnya tidak muncul lagi.',
        },
        {
          title: 'Uji nilai di sekitar perbaikan',
          body: 'Perbaikan sering hanya menutup nilai yang disebut di laporan. Pakai teknik dari Bab 2, terutama BVA, untuk mencoba nilai di sekitarnya.',
        },
      ),

      h2('Bekerja bersama developer'),
      p(
        'Tester dan developer punya tujuan yang sama, yaitu aplikasi yang bekerja. Silabus ISTQB mengingatkan bahwa tester sering dianggap pembawa kabar buruk, sehingga cara berkomunikasi menentukan seberapa cepat bug diperbaiki.',
      ),
      ul(
        '**Bicarakan perilaku, bukan orang.** "Jumlah nol masih diterima di 1.4.4" lebih mudah diterima daripada "perbaikanmu salah".',
        '**Tanggapi "cannot reproduce" dengan bertanya.** Minta developer menyebut apa yang ia lihat, lalu lengkapi laporanmu. Biasanya yang kurang adalah keadaan data atau langkah login.',
        '**Tanggapi "works as designed" dengan requirement.** Kalau requirement-nya mendukungmu, tunjuk nomornya. Kalau requirement-nya kabur, bawa ke product owner, karena perdebatan itu bukan milik tester maupun developer.',
        '**Akui kesalahanmu sendiri dengan cepat.** Kalau ternyata laporanmu keliru, tutup sebagai ditolak dan sebutkan alasannya. Kepercayaan developer pada laporanmu berikutnya bergantung pada ini.',
      ),

      h2('Rangkuman'),
      ul(
        'Setiap laporan bug melewati status dari baru sampai ditutup, dengan cabang ditolak, duplikat, ditunda, dan dibuka kembali.',
        'Menutup laporan adalah tanggung jawab tester, dan hanya dilakukan setelah confirmation testing lulus.',
        'Confirmation testing mengulang langkah di laporan dan menguji nilai di sekitar perbaikan.',
        'Membuka kembali laporan lebih baik daripada membuat laporan baru, karena riwayatnya tetap utuh.',
        'Penolakan dan penundaan harus disertai alasan, dan bug yang ditunda tetap muncul di laporan penutup.',
        'Komunikasi membahas perilaku aplikasi, bukan orangnya.',
      ),

      h2('Studi kasus di project nyata'),
      p('Perbaikan yang dikirim developer untuk bug jumlah barang terlihat seperti ini.'),
      code(
        'diff',
        `
        --- 1.4.2/kedai.mjs
        +++ 1.4.4/kedai.mjs
        @@ -6,7 +6,7 @@
         import { createServer } from 'node:http';
         import { DatabaseSync } from 'node:sqlite';

        -const VERSI = '1.4.2';
        +const VERSI = '1.4.4';
         const PORT = Number(process.env.PORT ?? 3000);
         const FILE_DB = 'kedai.db';

        @@ -127,7 +127,7 @@
           for (const { bukuId, jumlah } of item) {
             const buku = db.prepare('SELECT * FROM buku WHERE id = ?').get(bukuId);
             if (!buku) return kirim(res, 404, { error: \`Buku dengan id \${bukuId} tidak ditemukan\` });
        -    if (!Number.isInteger(jumlah) || jumlah > 10) {
        +    if (!Number.isInteger(jumlah) || jumlah < 0 || jumlah > 10) {
               return kirim(res, 422, { error: 'Jumlah tiap buku harus 1 sampai 10' });
             }
             if (jumlah > buku.stok) {
        `,
        {
          caption:
            'Baris berawalan tanda minus dihapus, baris berawalan tanda tambah ditambahkan. Kamu tidak perlu membaca kodenya untuk mengikuti cerita ini.',
        },
      ),
      p(
        'Rina tidak perlu membaca kodenya untuk menguji. Ia menjalankan confirmation testing dengan nilai dari laporan, lalu dua nilai di sekitarnya dengan BVA. Batas bawah R3.1 adalah 1, sehingga nilai yang dicoba adalah 0 dan 1.',
      ),
      code(
        'bash',
        `
        $ curl -s http://localhost:3000/api/versi
        {"versi":"1.4.4"}
        $ curl -s -X POST http://localhost:3000/api/pesanan ... -d '{"item":[{"bukuId":3,"jumlah":-2}]}'
        {"error":"Jumlah tiap buku harus 1 sampai 10"}
        $ curl -s -X POST http://localhost:3000/api/pesanan ... -d '{"item":[{"bukuId":3,"jumlah":0}]}'
        {"id":2,"subtotal":0,"potongan":0,"ongkir":15000,"total":15000,"status":"dibuat"}
        $ curl -s -X POST http://localhost:3000/api/pesanan ... -d '{"item":[{"bukuId":3,"jumlah":1}]}'
        {"id":3,"subtotal":45000,"potongan":0,"ongkir":15000,"total":60000,"status":"dibuat"}
        `,
      ),
      p(
        'Minus dua kini ditolak, dan satu tetap diterima. Tetapi nol masih diterima, dengan pembeli ditagih ongkir Rp15.000 untuk nol buku. Perbaikannya menolak angka di bawah nol, padahal requirement berkata minimal satu. Ini kesalahan meleset satu angka yang sama persis dengan bug umur 17 di sub-bab 2.3. Rina membuka kembali laporannya dengan komentar singkat.',
      ),
      code(
        'text',
        `
        Dibuka kembali, Kedai Buku 1.4.4.
        Jumlah -2 sekarang ditolak, terima kasih.
        Jumlah 0 masih diterima: {"id":2,"subtotal":0,...,"total":15000}
        R3.1 menyebut jumlah 1 sampai 10, jadi 0 juga harus ditolak.
        Jumlah 1 diterima seperti seharusnya.
        `,
      ),
      p(
        'Komentar itu menyebut versi, mengakui bagian yang sudah benar, menunjukkan bukti yang masih gagal, dan menyebut requirement-nya. Developer bisa memperbaikinya tanpa bertanya apa pun.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Hasil confirmation testing di studi kasus memuat pesan error yang benar dan balasan sukses yang salah.',
      ),
      code(
        'text',
        `
        {"error":"Jumlah tiap buku harus 1 sampai 10"}
        {"id":2,"subtotal":0,"potongan":0,"ongkir":15000,"total":15000,"status":"dibuat"}
        `,
      ),
      p(
        'Pesan pertama membuktikan perbaikan bekerja untuk nilai yang dilaporkan. Pesan itu sendiri sudah memberi petunjuk penting. Ia berkata "harus 1 sampai 10", artinya pesan error dan pemeriksaan di kodenya tidak sepakat soal batas bawah. Pesan yang menyebut batas berbeda dari perilaku sebenarnya adalah tanda klasik kesalahan meleset satu angka.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Jumlah tiap buku harus 1 sampai 10` untuk jumlah -2',
            'Perbaikan menolak angka negatif',
            'Bagian perbaikan ini benar',
          ],
          [
            'Pesanan jumlah 0 diterima di 1.4.4',
            'Pemeriksaan memakai `jumlah < 0`, bukan `jumlah < 1`',
            'Buka kembali laporan yang sama dengan bukti dan rujukan R3.1',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan di siklus hidup bug paling sering terjadi di dua titik, yaitu saat menutup dan saat berselisih.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menutup laporan setelah langkah aslinya lulus',
            'Bug yang dilaporkan sudah tidak muncul',
            'Jumlah nol masih diterima di 1.4.4. Uji juga nilai di sekitar perbaikan',
          ],
          [
            'Membuat laporan baru untuk bug yang setengah diperbaiki',
            'Ini kan versi baru',
            'Riwayat diskusi terpecah, dan statistik bug menjadi menyesatkan',
          ],
          [
            'Menerima "cannot reproduce" lalu menutup laporan',
            'Developer sudah mencoba',
            'Bug potongan di sub-bab 4.1 hampir hilang dengan cara ini',
          ],
          [
            'Berdebat panjang dengan developer soal requirement yang kabur',
            'Tester yang paling paham requirement',
            'Keputusan arti requirement milik product owner. Bawa ke sana',
          ],
          [
            'Menunda bug tanpa alasan dan tanpa tanggal tinjau',
            'Nanti juga diingat',
            'Bug yang ditunda tanpa catatan biasanya baru diingat saat pelanggan mengeluh',
          ],
        ],
      ),
      p(
        'Baris pertama adalah alasan studi kasus ini dipilih. Developer memperbaiki tepat nilai yang disebut di laporan, karena itulah yang ia baca. Confirmation testing yang hanya mengulang langkah laporan akan selalu lulus untuk perbaikan seperti ini. Kebiasaan menambahkan nilai batas saat retest menangkapnya dalam satu menit.',
      ),
      callout(
        'tip',
        'Retest dengan tiga nilai',
        'Setiap kali menguji ulang perbaikan sebuah aturan berangka, coba nilai dari laporan, lalu nilai tepat di batas requirement dan satu nilai di luar batas itu. Tiga test kecil ini menangkap sebagian besar perbaikan yang meleset satu angka.',
      ),

      references(
        {
          label: 'defect management',
          href: 'https://glossary.istqb.org/en_US/term/defect-management',
          source: 'ISTQB Glossary',
        },
        {
          label: 'confirmation testing',
          href: 'https://glossary.istqb.org/en_US/term/confirmation-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 5.5 tentang alur pengelolaan defect dan contoh status laporan',
        },
        {
          label: 'About issues',
          href: 'https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues',
          source: 'GitHub Docs',
          note: 'Contoh issue tracker yang mencatat laporan beserta riwayat diskusinya',
        },
      ),
    ],
  ),
  written(
    'test-plan-dan-strategi',
    'Test Plan dan Strategi Berbasis Risiko',
    10,
    'Merencanakan pengujian sebuah rilis, yaitu apa yang diuji, seberapa dalam, kapan boleh mulai, kapan boleh berhenti, dan berapa lama.',
    [
      p(
        'Developer Kedai Buku akan menyerahkan versi 1.5.0 berisi perbaikan untuk delapan bug di sisi server. Pemilik toko bertanya tiga hal sekaligus. "Berapa lama pengujiannya? Apa saja yang akan diuji? Kapan saya bisa tahu versi ini boleh dirilis?" Kalau jawabannya "nanti dilihat", ketiga pertanyaan itu akan ditanyakan lagi setiap hari, dan rilis akan diputuskan dengan perasaan.',
      ),
      p(
        'Jawaban tertulis untuk pertanyaan seperti itu disebut test plan. Silabus ISTQB menyebut menyusun test plan sebagai cara memaksa tester menghadapi tantangan yang akan datang, seperti risiko, jadwal, orang, alat, dan biaya, sebelum tantangan itu datang. Sub-bab ini menyusun test plan untuk Kedai Buku 1.5.0, termasuk cara menentukan apa yang diuji lebih dalam berdasarkan risiko dan cara memperkirakan lamanya tanpa menebak satu angka.',
      ),

      terms(
        {
          term: 'test plan',
          meaning:
            'Dokumen yang menjelaskan tujuan, cara, dan jadwal pengujian, sesuai glosarium ISTQB. Bentuknya bisa satu halaman untuk satu rilis kecil, atau dokumen panjang untuk project besar. Yang menentukan bukan panjangnya, melainkan apakah pertanyaan pemilik produk terjawab di dalamnya.',
        },
        {
          term: 'test strategy',
          meaning:
            'Gambaran umum cara pengujian dilakukan untuk mencapai tujuannya dalam keadaan tertentu, sesuai glosarium ISTQB. Strategi biasanya berlaku untuk banyak rilis, misalnya "uang dan data pelanggan selalu diuji paling dalam", sedangkan test plan berlaku untuk satu rilis atau satu project.',
        },
        {
          term: 'entry criteria',
          meaning:
            'Syarat yang harus terpenuhi sebelum sebuah kegiatan boleh dimulai, dibaca "entri kraiteria". Contohnya "smoke test lulus" sebelum pengujian penuh dimulai. Silabus ISTQB menyebut kegiatan yang dimulai tanpa memenuhi syaratnya cenderung lebih sulit, lama, mahal, dan berisiko.',
        },
        {
          term: 'exit criteria',
          meaning:
            'Syarat yang harus tercapai untuk menyatakan sebuah kegiatan selesai, dibaca "eksit kraiteria". Contohnya "tidak ada bug kritis yang masih terbuka". Di tim Agile, exit criteria sering disebut Definition of Done.',
        },
        {
          term: 'product risk dan project risk',
          meaning:
            'Dua jenis risiko menurut silabus ISTQB. Product risk menyangkut mutu produk, misalnya perhitungan uang yang salah atau data pelanggan yang bocor. Project risk menyangkut jalannya project, misalnya developer yang hanya dua orang atau browser yang tidak bisa diuji. Testing terutama mengurangi product risk.',
        },
        {
          term: 'risk level',
          meaning:
            'Ukuran sebuah risiko yang ditentukan dari kemungkinan terjadinya dan besar dampaknya. Silabus ISTQB menyebut dua cara menentukannya. Cara kuantitatif mengalikan angka kemungkinan dengan angka dampak, sedangkan cara kualitatif memakai matriks risiko seperti di sub-bab ini.',
        },
        {
          term: 'three-point estimation',
          meaning:
            'Teknik estimasi yang memakai tiga perkiraan, yaitu paling optimis, paling mungkin, dan paling pesimis, dibaca "tri poin estimeisyen". Hasilnya rata-rata berbobot beserta ukuran kemelesetannya, sehingga perkiraan disampaikan sebagai rentang, bukan satu angka yang terdengar pasti.',
        },
      ),

      h2('Isi sebuah test plan'),
      p(
        'Silabus ISTQB menyebut isi yang biasanya ada di test plan. Untuk rilis kecil seperti Kedai Buku 1.5.0, setiap bagian cukup satu sampai tiga kalimat.',
      ),
      table(
        ['Bagian', 'Pertanyaan yang dijawab'],
        [
          ['Konteks', 'Apa yang diuji, untuk tujuan apa, dan apa dasar expected result-nya'],
          ['Asumsi dan batasan', 'Apa yang dianggap benar, dan apa yang membatasi pengujian'],
          ['Stakeholder', 'Siapa yang terlibat, perannya apa, dan siapa yang memutuskan'],
          ['Komunikasi', 'Bagaimana dan seberapa sering hasil disampaikan'],
          ['Daftar risiko', 'Product risk dan project risk beserta tingkatnya'],
          [
            'Pendekatan',
            'Level, jenis, dan teknik testing, entry dan exit criteria, data dan environment uji',
          ],
          ['Anggaran dan jadwal', 'Berapa lama, dan kapan'],
        ],
        'Diringkas dari bagian 5.1.1 silabus ISTQB Foundation Level v4.0.1.',
      ),

      h2('Menilai risiko'),
      p(
        'Daftar risiko adalah jantung test plan, karena ia menentukan apa yang diuji lebih dulu dan lebih dalam. Untuk setiap risiko, nilai kemungkinan terjadinya dan besar dampaknya, lalu gabungkan dengan matriks berikut.',
      ),
      table(
        ['Kemungkinan dan dampak', 'Dampak rendah', 'Dampak sedang', 'Dampak tinggi'],
        [
          ['Kemungkinan tinggi', 'Sedang', 'Tinggi', 'Tinggi'],
          ['Kemungkinan sedang', 'Rendah', 'Sedang', 'Tinggi'],
          ['Kemungkinan rendah', 'Rendah', 'Rendah', 'Sedang'],
        ],
        'Matriks risiko kualitatif. Isi selnya adalah risk level.',
      ),
      p(
        'Untuk Kedai Buku 1.5.0, kemungkinannya dinilai dari dua hal, yaitu seberapa banyak kode yang berubah di bagian itu, dan prinsip keempat di sub-bab 1.3 bahwa bug cenderung berkumpul. Bagian yang sudah banyak bug-nya di 1.4.2 dan banyak diubah di 1.5.0 punya kemungkinan tinggi.',
      ),
      table(
        ['Risiko', 'Jenis', 'Kemungkinan', 'Dampak', 'Risk level'],
        [
          [
            'Perhitungan potongan dan ongkir masih salah atau rusak karena perbaikan',
            'Product',
            'Tinggi',
            'Tinggi',
            'Tinggi',
          ],
          ['Pesanan orang lain masih bisa dibaca', 'Product', 'Sedang', 'Tinggi', 'Tinggi'],
          [
            'Perbaikan pendaftaran merusak batas umur lain',
            'Product',
            'Sedang',
            'Sedang',
            'Sedang',
          ],
          ['Tampilan di ponsel masih melebar', 'Product', 'Tinggi', 'Sedang', 'Tinggi'],
          [
            'Perilaku di Safari tidak bisa diuji karena WebKit tidak jalan di mesin uji',
            'Project',
            'Tinggi',
            'Sedang',
            'Tinggi',
          ],
          ['Versi 1.5.0 terlambat diserahkan', 'Project', 'Sedang', 'Tinggi', 'Tinggi'],
        ],
      ),
      p(
        'Silabus ISTQB menyebut beberapa cara menanggapi risiko, yaitu mengurangi lewat testing, menerima, memindahkan ke pihak lain, atau menyiapkan rencana cadangan. Risiko Safari, misalnya, tidak bisa dikurangi lewat testing di mesin ini. Tanggapannya bisa meminjam perangkat Apple, atau pemilik toko menerima risikonya dengan sadar dan tertulis.',
      ),

      h2('Entry dan exit criteria'),
      p(
        'Entry criteria mencegah tester menghabiskan waktu pada build yang belum siap. Exit criteria mencegah pengujian berhenti hanya karena semua orang lelah. Silabus ISTQB memberi contoh keduanya, dan juga mengakui satu hal yang jujur. Waktu atau anggaran yang habis bisa menjadi alasan sah berhenti, asalkan stakeholder sudah melihat dan menerima risikonya.',
      ),
      table(
        ['Entry criteria untuk 1.5.0', 'Exit criteria untuk 1.5.0'],
        [
          [
            'Endpoint versi membalas 1.5.0',
            'Seluruh test case untuk risiko tinggi sudah dijalankan',
          ],
          [
            'Smoke test lulus dengan exit code 0',
            'Tidak ada bug kritis atau tinggi yang masih terbuka',
          ],
          [
            'Daftar perbaikan dari developer tersedia',
            'Query pemeriksa kesehatan data tidak menghasilkan baris',
          ],
          [
            'Requirement versi 1.3 tidak berubah sejak rencana dibuat',
            'Setiap requirement punya minimal satu test case',
          ],
        ],
      ),

      h2('Memperkirakan lamanya'),
      p(
        'Silabus ISTQB menyebut empat teknik estimasi, yaitu berdasarkan rasio dari project sebelumnya, ekstrapolasi dari data project berjalan, Wideband Delphi termasuk variasinya Planning Poker, dan three-point estimation. Three-point paling mudah dipakai sendiri. Rumusnya, E sama dengan a ditambah empat kali m ditambah b, lalu dibagi enam. Ukuran kemelesetannya, SD, sama dengan b dikurangi a, dibagi enam.',
      ),
      code(
        'text',
        `
        contoh silabus: a=6 m=9 b=18 -> E=10.00 jam, SD=2.00, rentang 8.00 sampai 12.00 jam
        regression pesanan Kedai Buku: a=3 m=5 b=10 -> E=5.50 jam, SD=1.17, rentang 4.33 sampai 6.67 jam
        `,
        {
          caption:
            'Dihitung dengan Node. Baris pertama adalah contoh dari silabus ISTQB, satuannya jam kerja orang. a paling optimis, m paling mungkin, b paling pesimis.',
        },
      ),
      p(
        'Untuk regression testing fitur pesanan Kedai Buku, Rina memperkirakan paling cepat 3 jam kalau semua lancar, paling mungkin 5 jam, dan paling lama 10 jam kalau banyak bug baru ditemukan. Hasilnya sekitar 5,5 jam, dengan rentang kira-kira 4,3 sampai 6,7 jam. Yang ia sampaikan ke pemilik toko adalah rentang itu beserta asumsinya, bukan angka 5,5 saja. Silabus menegaskan estimasi selalu bergantung pada asumsi dan selalu bisa meleset, sehingga keduanya harus disampaikan.',
      ),

      h2('Rangkuman'),
      ul(
        'Test plan menjawab apa yang diuji, seberapa dalam, kapan mulai, kapan berhenti, dan berapa lama.',
        'Daftar risiko menentukan apa yang diuji lebih dulu dan lebih dalam. Risk level dari kemungkinan dan dampak.',
        'Product risk menyangkut mutu produk, project risk menyangkut jalannya project.',
        'Entry criteria mencegah menguji build yang belum siap, exit criteria menentukan kapan boleh berhenti.',
        'Estimasi disampaikan sebagai rentang beserta asumsinya. Three-point estimation memberi keduanya.',
        'Test plan untuk rilis kecil cukup satu halaman, asalkan pertanyaan pemilik produk terjawab.',
      ),

      h2('Studi kasus di project nyata'),
      p('Test plan yang dikirim Rina untuk Kedai Buku 1.5.0 muat dalam satu halaman.'),
      code(
        'text',
        `
        TEST PLAN Kedai Buku 1.5.0

        Konteks     : Rilis perbaikan bug dari pengujian 1.4.2. Dasar expected result
                      adalah requirement versi 1.3.
        Asumsi      : Versi 1.5.0 diserahkan Kamis pagi. Data uji direset sebelum mulai.
        Batasan     : Safari tidak bisa diuji di mesin uji. Pemilik toko menerima risiko ini.
        Stakeholder : Pemilik toko memutuskan rilis. Developer memperbaiki. Rina menguji.
        Komunikasi  : Ringkasan singkat tiap sore, laporan penutup Jumat sore.

        Pendekatan
          Mulai jika  : versi 1.5.0, smoke test lulus, daftar perbaikan tersedia
          Urutan      : 1. confirmation testing setiap bug yang diperbaiki
                        2. regression pesanan, decision table dan state transition
                        3. regression pendaftaran, EP dan BVA
                        4. hak akses dua akun, tampilan ponsel dan keyboard
                        5. query pemeriksa kesehatan data
          Selesai jika: semua test risiko tinggi dijalankan, tidak ada bug kritis
                        atau tinggi terbuka, query pemeriksa bersih

        Estimasi    : regression pesanan sekitar 4,3 sampai 6,7 jam, seluruhnya
                      sekitar dua hari kerja dengan asumsi tidak lebih dari tiga
                      bug baru yang perlu diuji ulang
        `,
      ),
      p(
        'Perhatikan bagian batasan. Risiko Safari tidak disembunyikan dan tidak diselesaikan diam-diam, melainkan ditulis beserta keputusan pemilik toko yang menerimanya. Perhatikan juga estimasinya, yang menyebut rentang dan asumsi pembatasnya. Kalau bug baru ternyata lebih dari tiga, semua orang tahu sejak awal bahwa estimasinya akan bergeser.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Entry criteria baru terasa gunanya ketika ia menolak sebuah build. Kamis pagi, sebelum mulai menguji, Rina memeriksa dua entry criteria pertama.',
      ),
      code(
        'text',
        `
        $ curl -s http://localhost:3000/api/versi
        {"versi":"1.4.4"}
        `,
      ),
      p(
        'Versi yang berjalan di environment uji ternyata masih 1.4.4, bukan 1.5.0. Seandainya Rina langsung menguji, ia akan menghabiskan setengah hari menemukan ulang bug yang sudah diperbaiki di 1.5.0, lalu melaporkannya, dan developer akan bingung. Entry criteria pertama gagal, sehingga pengujian belum dimulai. Rina mengabari developer, dan baru mulai setelah versi yang benar terpasang. Pemeriksaan ini memakan sepuluh detik.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`{"versi":"1.4.4"}` saat yang diharapkan 1.5.0',
            'Versi baru belum dipasang di environment uji',
            'Entry criteria gagal. Jangan mulai menguji, kabari developer',
          ],
          [
            'Smoke test keluar dengan exit code 1',
            'Build belum sehat, misalnya server belum menyala',
            'Entry criteria gagal. Perbaiki environment-nya dulu, seperti di sub-bab 1.6',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan merencanakan biasanya berupa tidak merencanakan sama sekali, atau merencanakan dengan kepastian yang palsu.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi satu angka estimasi',
            'Pemilik produk ingin jawaban pasti',
            'Satu angka terdengar seperti janji. Saat meleset, kepercayaan ikut turun',
          ],
          [
            'Menguji semua bagian sama dalamnya',
            'Biar adil',
            'Waktu habis sebelum bagian berisiko tinggi teruji tuntas',
          ],
          [
            'Tidak menulis exit criteria',
            'Nanti juga ketahuan kapan selesai',
            'Pengujian berhenti karena lelah atau tenggat, tanpa ada yang tahu sisa risikonya',
          ],
          [
            'Menyembunyikan risiko yang tidak bisa diuji',
            'Takut terlihat tidak lengkap',
            'Pemilik produk mengira Safari sudah diuji dan merilis dengan asumsi keliru',
          ],
          [
            'Mulai menguji tanpa memeriksa versi',
            'Developer bilang sudah dipasang',
            'Setengah hari habis untuk versi yang salah',
          ],
        ],
      ),
      p(
        'Baris pertama paling sering terjadi karena tekanan. Pemilik produk bertanya "berapa lama", dan satu angka terasa lebih membantu daripada rentang. Padahal rentang beserta asumsinya justru memberi pemilik produk yang ia butuhkan, yaitu bahan untuk merencanakan rilis dengan sadar akan kemungkinan meleset.',
      ),
      callout(
        'tip',
        'Mulai dari tiga pertanyaan',
        'Kalau test plan terasa menakutkan, mulai dari tiga pertanyaan pemilik Kedai Buku tadi, yaitu berapa lama, apa saja yang diuji, dan kapan bisa tahu boleh rilis. Jawab ketiganya dengan jujur dalam satu halaman, dan kamu sudah punya test plan yang berguna.',
      ),

      references(
        {
          label: 'test plan',
          href: 'https://glossary.istqb.org/en_US/term/test-plan',
          source: 'ISTQB Glossary',
        },
        {
          label: 'entry criteria',
          href: 'https://glossary.istqb.org/en_US/term/entry-criteria',
          source: 'ISTQB Glossary',
        },
        {
          label: 'exit criteria',
          href: 'https://glossary.istqb.org/en_US/term/exit-criteria',
          source: 'ISTQB Glossary',
        },
        {
          label: 'product risk',
          href: 'https://glossary.istqb.org/en_US/term/product-risk',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 5.1 dan 5.2 tentang test plan, entry dan exit criteria, estimasi, dan risiko',
        },
      ),
    ],
  ),
  written(
    'regression-dan-smoke-suite',
    'Regression Suite dan Smoke Suite',
    11,
    'Menguji versi perbaikan dengan dua kumpulan test, satu untuk memastikan bug hilang dan satu untuk memastikan tidak ada yang ikut rusak.',
    [
      p(
        'Kedai Buku 1.5.0 akhirnya diserahkan. Developer menulis, "delapan bug yang dilaporkan sudah diperbaiki semua." Rina percaya kalimat itu jujur. Ia juga tahu kalimat itu hanya menjawab separuh pertanyaan yang penting. Separuh lainnya adalah apakah delapan perubahan itu merusak sesuatu yang tadinya bekerja, dan tidak ada developer yang bisa menjawabnya dengan yakin tanpa menguji.',
      ),
      p(
        'Sub-bab 1.6 memperkenalkan confirmation testing dan regression testing. Sub-bab ini mempraktikkannya pada versi perbaikan sungguhan. Kamu akan melihat bagaimana kedua jenis test disusun menjadi suite, bagaimana suite yang sama dijalankan pada versi lama dan versi baru, dan bagaimana satu regression yang kecil ditemukan sebelum sampai ke pembeli. Kamu juga akan melihat suite buatan Rina sendiri gagal dua kali karena kesalahan rancangannya, karena testware pun bisa salah.',
      ),

      terms(
        {
          term: 'regression',
          meaning:
            'Bagian yang tadinya bekerja menjadi rusak setelah sebuah perubahan, dibaca "rigresyen". Ciri pastinya, sebuah test lulus di versi lama dan gagal di versi baru. Regression paling sering muncul justru dari perbaikan bug, karena perbaikan menyentuh kode di sekitar bagian yang sedang bermasalah.',
        },
        {
          term: 'regression suite',
          meaning:
            'Kumpulan test yang dijalankan ulang setiap ada perubahan untuk menangkap regression. Isinya dipilih berdasarkan analisis dampak, dan biasanya bertambah besar di setiap rilis. Silabus ISTQB menyebut regression suite kandidat kuat untuk diotomasi karena dijalankan berkali-kali.',
        },
        {
          term: 'smoke suite',
          meaning:
            'Kumpulan kecil test yang dijalankan pertama kali untuk memutuskan apakah sebuah build layak diuji lebih lanjut. Untuk Kedai Buku, isinya tiga alamat dari `smoke-baik.sh` di sub-bab 1.6. Kalau smoke suite gagal, regression suite tidak dijalankan.',
        },
        {
          term: 'impact analysis',
          meaning:
            'Mengenali semua bagian yang terdampak sebuah perubahan, sesuai glosarium ISTQB, dibaca "impek analisis". Dengan traceability dari sub-bab 2.7, impact analysis berarti mencari test yang menunjuk requirement yang berubah, lalu menambahkan test untuk bagian di sekitarnya.',
        },
        {
          term: 'test clean-up',
          meaning:
            'Langkah di akhir sebuah test yang mengembalikan keadaan yang ia ubah, dibaca "tes klin ap". Contohnya membatalkan pesanan uji supaya stoknya kembali. Tanpa clean-up, satu test bisa mengubah hasil test lain tanpa terlihat, seperti yang terjadi pada suite di sub-bab ini.',
        },
        {
          term: 'diff',
          meaning:
            'Tampilan perbedaan antara dua versi file, dibaca "dif". Baris berawalan tanda minus adalah baris yang dihapus, baris berawalan tanda tambah adalah baris yang ditambahkan. Tester tidak wajib membaca diff, tetapi diff membantu impact analysis karena memperlihatkan bagian mana saja yang benar-benar diubah.',
        },
      ),

      h2('Dua pertanyaan untuk setiap rilis perbaikan'),
      table(
        ['', 'Confirmation test', 'Regression test'],
        [
          [
            'Pertanyaan',
            'Apakah bug yang diperbaiki benar-benar hilang?',
            'Apakah ada yang tadinya bekerja menjadi rusak?',
          ],
          [
            'Hasil yang diharapkan di 1.4.2',
            'Gagal, karena bug-nya masih ada',
            'Lulus, karena bagian itu tadinya bekerja',
          ],
          ['Hasil yang diharapkan di 1.5.0', 'Lulus', 'Tetap lulus'],
          [
            'Kalau hasilnya berbeda',
            'Bug belum hilang, buka kembali laporannya',
            'Ada regression, tulis laporan baru',
          ],
        ],
      ),
      p(
        'Baris kedua dan ketiga adalah alasan suite yang sama dijalankan di dua versi. Hasil di versi lama memastikan test-nya sendiri benar. Confirmation test yang lulus di versi lama berarti test itu tidak bisa menangkap bug-nya, dan regression test yang gagal di versi lama berarti ada masalah lain yang perlu diselidiki dulu.',
      ),

      h2('Menyusun regression suite'),
      p(
        'Perubahan di 1.5.0 menyentuh R1.3, R3.1, R3.3, R3.4, R3.5, dan R4.3. Dari traceability matrix di sub-bab 2.7, Rina mengambil test yang menunjuk requirement-requirement itu, lalu menambahkan test untuk nilai di sekitar setiap perbaikan.',
      ),
      table(
        ['Kelompok', 'Isi', 'Asalnya'],
        [
          [
            'K-01 sampai K-09',
            'Satu confirmation test untuk setiap bug yang diperbaiki',
            'Laporan bug di bab 2 dan 3',
          ],
          [
            'R-01 sampai R-04',
            'Aturan diskon dan ongkir yang tadinya lulus',
            'Decision table sub-bab 2.4',
          ],
          ['R-05 sampai R-07', 'Batas umur di sekitar perbaikan umur 17', 'BVA sub-bab 2.3'],
          ['R-08 dan R-09', 'Batas atas jumlah barang di sekitar perbaikan jumlah', 'BVA dan R3.1'],
          [
            'R-10',
            'Jalur status maju penuh di sekitar perbaikan pembatalan',
            'State transition sub-bab 2.5',
          ],
          ['R-11', 'Pemilik tetap bisa membaca pesanannya sendiri', 'Positive test sub-bab 3.5'],
        ],
      ),
      p(
        'Perhatikan R-11. Perbaikan hak akses menambah penolakan, dan risiko paling umum dari menambah penolakan adalah menolak terlalu banyak, termasuk pemiliknya sendiri. Regression test yang baik selalu menyertakan kebalikan dari perbaikannya.',
      ),

      h2('Smoke suite lebih dulu'),
      code(
        'bash',
        `
        $ curl -s http://localhost:3000/api/versi
        {"versi":"1.5.0"}
        $ bash smoke-baik.sh
        / -> 200
        /api/versi -> 200
        /api/buku -> 200
        `,
        { caption: 'Exit code-nya 0. Versinya benar dan build ini layak diuji lebih lanjut.' },
      ),
      p(
        'Versinya benar dan ketiga alamat sehat, sehingga entry criteria dari test plan di sub-bab 4.4 terpenuhi. Baru sekarang regression suite dijalankan.',
      ),

      h2('Hasil di dua versi'),
      p(
        'Suite yang sama dijalankan dua kali dengan database segar, sekali pada 1.4.2 dan sekali pada 1.5.0. Ringkasannya seperti berikut. Keluaran lengkap untuk 1.5.0 ada di studi kasus.',
      ),
      table(
        ['Test', 'Di 1.4.2', 'Di 1.5.0', 'Artinya'],
        [
          [
            'K-01 sampai K-09',
            'Semua gagal',
            'Semua lulus',
            'Kedelapan bug benar-benar diperbaiki',
          ],
          ['R-01, R-03 sampai R-11', 'Lulus', 'Lulus', 'Tidak ada yang rusak di bagian ini'],
          ['R-02, Rp150.000 tanpa kode', 'Lulus', 'Gagal', 'Regression'],
        ],
      ),
      p(
        'R-02 lulus di versi lama dan gagal di versi baru. Itu definisi regression. Pesanan satu Atlas Nusantara seharga tepat Rp150.000 tanpa kode diskon tadinya gratis ongkir, dan di 1.5.0 kena ongkir Rp15.000.',
      ),

      h2('Mencari penyebab regression'),
      p(
        'Diff 1.5.0 memperlihatkan baris yang mengubah perhitungan ongkir. Ini perbaikan untuk bug ongkir sebelum potongan, yang memang diminta.',
      ),
      code(
        'diff',
        `
        -  const ongkir = subtotal >= 150000 ? 0 : 15000;
        +  const ongkir = subtotal - potongan > 150000 ? 0 : 15000;
        `,
        { caption: 'Potongan dari diff lengkap perbaikan 1.5.0.' },
      ),
      p(
        'Perbaikannya benar soal apa yang dibandingkan, yaitu belanja sesudah potongan. Tetapi tanda pembandingnya berubah dari `>=` menjadi `>`, sehingga belanja tepat Rp150.000 tidak lagi gratis ongkir, padahal R3.4 berkata minimal Rp150.000. Ini kesalahan meleset satu angka ketiga yang ditemui di kategori ini, setelah umur 17 dan jumlah nol.',
      ),
      p(
        'Ada satu hal yang patut diingat dari temuan ini. Pesanan Atlas Nusantara Rp150.000 untuk aturan A2 dipilih di sub-bab 2.4 justru karena sekaligus menguji batas. Pilihan data yang teliti di bab sebelumnya yang membuat regression ini tertangkap sekarang.',
      ),

      h2('Rangkuman'),
      ul(
        'Setiap rilis perbaikan butuh confirmation test untuk bug yang diperbaiki dan regression test untuk bagian di sekitarnya.',
        'Regression suite disusun dari traceability dan impact analysis, ditambah test untuk kebalikan setiap perbaikan.',
        'Smoke suite dijalankan lebih dulu, dan regression suite hanya dijalankan kalau smoke suite lulus.',
        'Menjalankan suite yang sama di versi lama dan baru membuktikan test-nya sendiri benar dan memperlihatkan regression dengan jelas.',
        'Regression paling sering lahir dari perbaikan bug, termasuk perbaikan yang benar maksudnya tetapi meleset satu angka.',
        'Test yang mengubah data wajib membereskan perubahannya, supaya tidak mengubah hasil test lain.',
      ),

      h2('Studi kasus di project nyata'),
      p('Keluaran lengkap regression suite pada Kedai Buku 1.5.0.'),
      code(
        'text',
        `
        LULUS  R-08  jumlah 10 diterima
        LULUS  K-01  umur 17 diterima
        LULUS  K-02  jumlah 0 ditolak
        LULUS  K-03  jumlah -2 ditolak
        LULUS  K-04  potongan Rp255.000 dibatasi
        LULUS  K-05  ongkir sesudah potongan
        LULUS  K-06  HEMAT10 di bawah Rp100.000 ditolak
        LULUS  K-07  hemat10 huruf kecil diterima
        LULUS  K-08  batal setelah dikirim ditolak
        LULUS  K-09  pesanan Budi tidak terbaca Ayu
        LULUS  R-01  A1 Rp45.000 tanpa kode
        GAGAL  R-02  A2 Rp150.000 tanpa kode               harapan ongkir 0, potongan 0, total 150000, dapat ongkir 15000, potongan 0, total 165000
        LULUS  R-03  A5 Rp170.000 dengan HEMAT10
        LULUS  R-04  A4 Rp120.000 dengan HEMAT10
        LULUS  R-05  umur 16 ditolak
        LULUS  R-06  umur 100 diterima
        LULUS  R-07  umur 101 ditolak
        LULUS  R-09  jumlah 11 ditolak
        LULUS  R-10  jalur status maju penuh
        LULUS  R-11  Ayu membaca pesanannya sendiri

        Kedai Buku 1.5.0: 20 test, 19 lulus, 1 gagal
        `,
      ),
      p(
        'Laporan Rina ke developer dan pemilik toko dibuka dengan kabar baik, lalu satu temuan. Kedelapan perbaikan terkonfirmasi. Satu regression baru di aturan ongkir, yaitu belanja tepat Rp150.000 tanpa kode kini dikenai ongkir, disertai baris diff penyebabnya dan rujukan R3.4. Perbaikannya satu tanda, dari `>` kembali ke `>=`, dan setelah itu seluruh suite dijalankan lagi.',
      ),
      p(
        'Kedai Buku 1.5.0 juga masih membawa beberapa bug yang sengaja ditunda pemilik toko, misalnya pesan login yang membedakan email dan password, password lebih dari 64 karakter, stok minus dari buku di dua baris, dan bug tampilan di sub-bab 3.7. Bug-bug itu tidak masuk regression suite ini karena tidak diubah di 1.5.0, dan akan muncul di laporan penutup sebagai bug yang belum diperbaiki.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Sebelum menghasilkan keluaran di atas, suite buatan Rina sendiri gagal dua kali, dan kedua kegagalan itu bukan bug Kedai Buku. Pada putaran pertama, R-08 berada di tengah suite.',
      ),
      code(
        'text',
        `
        GAGAL  R-08  jumlah 10 diterima                    harapan 201, dapat 409
        `,
        { caption: 'Hasil yang sama persis muncul di 1.4.2 dan di 1.5.0.' },
      ),
      p(
        'Kode 409 untuk pesanan sepuluh Kumpulan Cerpen Senja berarti stoknya tidak cukup. Test-test sebelumnya sudah memesan buku yang sama, sehingga stoknya tinggal kurang dari sepuluh. Tanda bahwa ini masalah testware, bukan aplikasi, adalah hasilnya identik di kedua versi. Rina lalu memindahkan R-08 ke paling awal. Pada putaran kedua R-08 lulus, tetapi kini sepuluh buku itu habis terpesan, dan test-test sesudahnya yang memesan buku yang sama gagal beruntun.',
      ),
      code(
        'text',
        `
        GAGAL  R-01  A1 Rp45.000 tanpa kode                harapan ongkir 15000, potongan 0, total 60000, dapat status 409
        `,
      ),
      p(
        'Memindahkan urutan hanya memindahkan masalahnya. Akar masalahnya adalah R-08 mengubah stok dan tidak mengembalikannya. Perbaikan yang benar adalah clean-up, yaitu R-08 membatalkan pesanannya sendiri setelah memeriksa hasilnya, sehingga stok kembali sepuluh. Setelah itu suite memberi hasil yang bersih di kedua versi.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'R-08 `dapat 409` di dua versi sekaligus',
            'Test sebelumnya sudah menghabiskan sebagian stok yang dibutuhkan R-08',
            'Curigai testware kalau hasilnya identik di versi lama dan baru',
          ],
          [
            'R-01 `dapat status 409` setelah R-08 dipindah ke awal',
            'R-08 menghabiskan stok dan tidak mengembalikannya',
            'Tambahkan clean-up, jangan hanya memindah urutan',
          ],
          [
            'R-02 di 1.5.0 `dapat ongkir 15000`',
            'Tanda pembanding ongkir berubah dari `>=` menjadi `>`',
            'Laporkan sebagai regression terhadap R3.4',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan di sub-bab ini terbagi dua, yaitu kesalahan memilih apa yang diuji ulang dan kesalahan merancang suite-nya.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menjalankan confirmation test',
            'Bug yang dilaporkan sudah hilang semua',
            'Regression ongkir Rp150.000 lolos ke pembeli',
          ],
          [
            'Hanya menjalankan suite di versi baru',
            'Versi lama kan sudah tidak dipakai',
            'Tidak ketahuan apakah sebuah kegagalan baru muncul, atau test-nya sendiri yang keliru',
          ],
          [
            'Menulis test yang mengubah data tanpa clean-up',
            'Setiap test lulus kalau dijalankan sendiri',
            'Urutan test mengubah hasil, dan kegagalannya terlihat seperti bug aplikasi',
          ],
          [
            'Memindah urutan test untuk mengatasi ketergantungan',
            'Testnya jadi lulus',
            'Masalahnya hanya pindah ke test lain',
          ],
          [
            'Melewatkan smoke suite karena terburu-buru',
            'Regression suite toh akan menemukan masalahnya',
            'Setengah hari habis menguji build yang ternyata belum terpasang dengan benar',
          ],
        ],
      ),
      p(
        'Baris ketiga dan keempat adalah kesalahan Rina sendiri di sub-bab ini, dan sengaja ditampilkan. Testware ditulis manusia, sehingga bisa salah dengan cara yang sama seperti aplikasi. Sikap yang dibutuhkan juga sama, yaitu cari akar masalahnya, jangan sekadar mengubah sesuatu sampai hasilnya hijau.',
      ),
      callout(
        'tip',
        'Jalankan di versi lama dulu',
        'Sebelum memakai sebuah regression suite untuk versi baru, jalankan sekali di versi lama. Confirmation test seharusnya gagal dan regression test seharusnya lulus. Kalau polanya berbeda, perbaiki suite-nya dulu sebelum menyimpulkan apa pun tentang versi baru.',
      ),

      references(
        {
          label: 'regression testing',
          href: 'https://glossary.istqb.org/en_US/term/regression-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'impact analysis',
          href: 'https://glossary.istqb.org/en_US/term/impact-analysis',
          source: 'ISTQB Glossary',
        },
        {
          label: 'smoke testing',
          href: 'https://glossary.istqb.org/en_US/term/smoke-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 2.2.3 tentang confirmation dan regression testing, termasuk analisis dampak',
        },
      ),
    ],
  ),
  written(
    'metrik-qa-yang-jujur',
    'Metrik QA yang Jujur',
    14,
    'Menghitung angka pengujian dari data yang sebenarnya, lalu menyampaikannya beserta konteks supaya tidak berubah menjadi kesimpulan yang keliru.',
    [
      p(
        'Kamis sore, setelah regression suite untuk 1.5.0 selesai, pemilik toko mengirim pesan singkat. "Jadi kualitasnya sekarang berapa persen?" Rina bisa menjawab dengan satu angka yang benar, yaitu 95 persen test lulus. Angka itu tidak bohong, dan justru di situ bahayanya. Satu test yang gagal menyangkut uang pembeli, dan dua belas bug lain yang masih terbuka tidak diuji oleh suite itu sama sekali, sehingga tidak bisa mengurangi angka 95 persen tadi.',
      ),
      p(
        'Angka seperti ini disebut metrik. Metrik mirip termometer. Angka 37 derajat memberi tahu suhu tubuh dengan cepat, tetapi tidak memberi tahu apakah orangnya sehat, dan dokter selalu membacanya bersama gejala lain. Batas analoginya, termometer mengukur satu hal dengan cara yang baku di mana pun, sedangkan metrik testing sangat bergantung pada apa yang dihitung dan apa yang dipakai sebagai penyebutnya. Sub-bab ini membahas metrik yang umum dipakai, menghitungnya dari data Kedai Buku yang sebenarnya, lalu memperlihatkan cara menyampaikannya dengan jujur.',
      ),

      terms(
        {
          term: 'metric (metrik)',
          meaning:
            'Skala ukur beserta cara mengukurnya, sesuai glosarium ISTQB, dibaca "metrik". Contohnya "jumlah test yang lulus dibagi jumlah test yang dijalankan". Bagian "cara mengukurnya" sama penting dengan angkanya, karena dua orang yang memakai cara berbeda akan mendapat angka berbeda dari data yang sama.',
        },
        {
          term: 'pass rate',
          meaning:
            'Persentase test yang lulus dari test yang dijalankan, dibaca "pas reit". Untuk Kedai Buku 1.5.0 nilainya 19 dari 20, atau 95 persen. Pass rate mengukur hasil sebuah suite, bukan mutu seluruh aplikasi, karena bagian yang tidak diuji suite itu tidak ikut terhitung.',
        },
        {
          term: 'coverage',
          meaning:
            'Sejauh mana coverage item tertentu sudah dijalankan oleh sebuah test suite, dinyatakan dalam persen, sesuai glosarium ISTQB, dibaca "kaverej". Coverage item bisa berupa requirement, baris kode, atau transisi state. Requirement coverage Kedai Buku di sub-bab 2.7 adalah 14 dari 15 requirement.',
        },
        {
          term: 'defect density',
          meaning:
            'Jumlah defect per satuan ukuran sebuah work product, sesuai glosarium ISTQB, dibaca "difek densiti". Satuannya bisa per seribu baris kode, per halaman requirement, atau per fitur. Angka ini berguna untuk membandingkan bagian yang ukurannya berbeda, tetapi hasilnya sangat bergantung pada satuan yang dipilih.',
        },
        {
          term: 'defect detection percentage (DDP)',
          meaning:
            'Jumlah defect yang ditemukan sebuah test level, dibagi jumlah yang ditemukan test level itu ditambah yang ditemukan dengan cara lain sesudahnya, sesuai glosarium ISTQB, dibaca "difek ditekshen persentej". Dalam bahasa sehari-hari, dari semua bug yang akhirnya diketahui, berapa bagian yang tertangkap sebelum sampai ke pengguna.',
        },
        {
          term: 'test progress report',
          meaning:
            'Laporan berkala tentang kemajuan kegiatan testing dibandingkan rencana, beserta risiko dan pilihan yang membutuhkan keputusan, sesuai glosarium ISTQB, dibaca "tes progres riport". Di test plan sub-bab 4.4, laporan ini dikirim Rina setiap sore dalam bentuk ringkasan singkat.',
        },
      ),

      h2('Tujuh kelompok metrik'),
      p(
        'Silabus ISTQB menyebut metrik dikumpulkan untuk memperlihatkan tiga hal, yaitu kemajuan terhadap jadwal dan anggaran, mutu produk saat ini, dan efektivitas pengujian terhadap tujuannya. Silabus lalu memberi tujuh kelompok contoh. Kolom terakhir di tabel berikut adalah padanannya di Kedai Buku.',
      ),
      table(
        ['Kelompok', 'Contoh dari silabus', 'Di Kedai Buku'],
        [
          [
            'Kemajuan project',
            'Tugas yang selesai, pemakaian sumber daya, upaya testing',
            'Regression pesanan diperkirakan 4,3 sampai 6,7 jam',
          ],
          [
            'Kemajuan test',
            'Test yang dijalankan dan belum, lulus dan gagal, waktu eksekusi',
            '19 dari 20 test regression lulus di 1.5.0',
          ],
          [
            'Mutu produk',
            'Ketersediaan, waktu respons, rata-rata waktu sampai gagal',
            'Belum diukur di kategori ini',
          ],
          [
            'Defect',
            'Jumlah dan priority defect yang ditemukan dan diperbaiki, defect density, DDP',
            '21 temuan, 8 diperbaiki dan terkonfirmasi',
          ],
          [
            'Risiko',
            'Tingkat risiko yang tersisa',
            'Lima bug dengan severity kritis atau tinggi masih terbuka',
          ],
          [
            'Coverage',
            'Requirement coverage, code coverage',
            '15 dari 15 requirement punya test case',
          ],
          [
            'Biaya',
            'Biaya testing, biaya mutu bagi organisasi',
            'Tidak dihitung untuk toko sekecil ini',
          ],
        ],
      ),
      p(
        'Tidak ada tim yang wajib memakai ketujuhnya. Pilih metrik yang menjawab pertanyaan orang yang membaca laporanmu. Pemilik Kedai Buku bertanya "boleh rilis atau tidak", sehingga yang paling berguna baginya adalah metrik defect, risiko, dan coverage, bukan waktu eksekusi test.',
      ),

      h2('Menghitung dari data Kedai Buku'),
      p(
        'Rina menyalin tabel temuan dari sub-bab 4.2 ke satu file, menambah regression ongkir dari sub-bab 4.5, lalu menambah tiga kolom, yaitu area, versi tempat bug ditemukan, dan versi tempat bug diperbaiki. Area dikelompokkan mengikuti kelompok requirement, ditambah halaman toko dan server untuk temuan di luar requirement. Setelah itu semua angka dihitung dari file tersebut, tidak ada yang ditaksir.',
      ),
      code(
        'text',
        `
        Keadaan saat 1.5.0 diuji
          temuan 21, diperbaiki dan terkonfirmasi 8, masih terbuka 13

        Semua temuan per severity
          Kritis   3  14.3%
          Tinggi   6  28.6%
          Sedang   7  33.3%
          Rendah   5  23.8%

        Semua temuan per area
          Pesanan dan harga       8  38.1%
          Halaman toko            6  28.6%
          Pendaftaran dan login   4  19.0%
          Server                  2  9.5%
          Status pesanan          1  4.8%

        Yang masih terbuka per severity
          Kritis  1
          Tinggi  4
          Sedang  5
          Rendah  3

        Pass rate regression suite
          1.4.2  11 dari 20 lulus  55.0%
          1.5.0  19 dari 20 lulus  95.0%

        Requirement coverage
          sub-bab 2.7        14 dari 15  93.3%
          sesudah suite 1.5  15 dari 15  100.0%
        `,
        {
          caption:
            'Dihitung dengan Node dari tabel temuan. Pass rate 1.4.2 rendah karena confirmation test memang seharusnya gagal di versi lama, seperti dibahas di sub-bab 4.5.',
        },
      ),

      h2('Bug memang berkumpul'),
      p(
        'Area pesanan dan harga menyumbang 8 dari 21 temuan, atau 38,1 persen. Ini cocok dengan prinsip keempat di sub-bab 1.3, yaitu bug cenderung berkumpul di sebagian kecil bagian aplikasi. Regression satu-satunya di 1.5.0 juga lahir di area yang sama.',
      ),
      p(
        'Tetapi jumlah bug per area juga dipengaruhi di mana kamu mencari. Area yang diuji lebih dalam tentu menghasilkan lebih banyak temuan. Untuk Kedai Buku, pengaruh itu bisa diperiksa. Di traceability sub-bab 2.7, requirement pendaftaran R1.1 sampai R1.4 ditunjuk test case sebanyak 38 kali, sedangkan requirement pesanan R3.1 sampai R3.5 hanya 21 kali. Pendaftaran diuji lebih banyak tetapi bug-nya lebih sedikit, sehingga pengelompokan di area pesanan bukan sekadar akibat lebih sering dicari. Karena itu test plan sub-bab 4.4 menilai area pesanan sebagai risiko tinggi.',
      ),

      h2('Angka yang benar tetapi menyesatkan'),
      p(
        'Semua angka di bawah ini benar menurut datanya. Masalahnya ada pada kesimpulan yang biasanya ditarik orang yang membacanya tanpa konteks.',
      ),
      table(
        ['Angka', 'Yang terdengar', 'Yang tidak diceritakan'],
        [
          [
            '19 dari 20 test lulus, 95 persen',
            'Hampir siap rilis',
            'Satu kegagalan menyangkut uang pembeli. Suite hanya menguji bagian yang diubah, sehingga dua belas bug terbuka lainnya tidak ada di dalamnya',
          ],
          [
            '14 dari 15 requirement punya test case, 93,3 persen',
            'Hampir semua sudah diuji',
            'Satu satunya requirement yang kosong, R3.5, ternyata menyimpan bug paling parah, yaitu pesanan orang lain bisa dibaca',
          ],
          [
            '15 dari 15 requirement, 100 persen',
            'Semua sudah diuji tuntas',
            'R2.1 dan R4.1 masing-masing hanya punya satu test case. Coverage menghitung ada atau tidaknya test, bukan kedalamannya',
          ],
          [
            '86 test case',
            'Pengujiannya banyak dan teliti',
            'Jumlah test tidak berkata apa pun tentang risiko mana yang tersentuh',
          ],
          [
            'DDP 100 persen',
            'Testing menemukan semua bug',
            'Belum ada pembeli, jadi belum ada bug yang ditemukan sesudah rilis. Hasilnya pasti 100 persen',
          ],
        ],
      ),
      compare(
        {
          title: 'Angka tanpa konteks',
          lang: 'text',
          code: `
            95% test lulus.
            8 bug beres.
            Aman untuk rilis.
          `,
          notes: [
            'Tidak menyebut 95 persen dari berapa test',
            'Satu kegagalan yang menyangkut uang tidak terlihat',
            'Kesimpulan rilis diambil tester, padahal itu keputusan pemilik toko',
          ],
        },
        {
          title: 'Angka dengan konteks',
          lang: 'text',
          code: `
            Regression suite 19 dari 20 lulus.
            Yang gagal: belanja tepat Rp150.000
            kena ongkir, melanggar R3.4.
            8 dari 8 perbaikan terkonfirmasi.
            13 bug masih terbuka, 5 di antaranya
            severity kritis atau tinggi.
          `,
          notes: [
            'Pembilang dan penyebut ditulis',
            'Kegagalan disebut beserta akibatnya',
            'Bug di luar suite tetap terlihat',
          ],
        },
      ),

      h2('DDP baru bisa dihitung belakangan'),
      p(
        'DDP adalah salah satu ukuran paling jujur untuk efektivitas testing, karena ia membandingkan bug yang tertangkap dengan bug yang lolos. Rumusnya dalam kata-kata, jumlah bug yang ditemukan sebelum rilis dibagi jumlah bug sebelum rilis ditambah jumlah bug yang ditemukan pembeli sesudah rilis.',
      ),
      p(
        'Masalahnya, bagian "sesudah rilis" belum ada datanya sebelum aplikasinya dipakai. Kalau DDP dihitung sekarang, penyebutnya hanya berisi bug yang ditemukan Rina, sehingga hasilnya pasti 100 persen. Andaikan sebulan setelah toko dibuka pembeli melaporkan empat bug yang seharusnya bisa ditemukan saat pengujian. DDP-nya menjadi 21 dibagi 25, yaitu 84 persen. Angka itu baru bermakna, dan keempat bug itu sekaligus menjadi bahan perbaikan cara menguji di rilis berikutnya.',
      ),

      h2('Aturan metrik yang jujur'),
      ul(
        'Tulis pembilang dan penyebutnya, misalnya "19 dari 20", bukan hanya "95 persen".',
        'Sebut apa yang diukur dan apa yang ada di luar ukuran, misalnya "suite ini hanya menguji bagian yang diubah di 1.5.0".',
        'Pisahkan kegagalan karena testware dari kegagalan aplikasi sebelum menghitung apa pun.',
        'Sandingkan jumlah bug dengan severity-nya. Satu bug kritis lebih berat daripada sepuluh bug rendah.',
        'Perlihatkan perubahan dari beberapa versi, bukan satu angka dari satu waktu.',
        'Jangan jadikan metrik target penilaian orang. Kalau jumlah bug per tester dinilai, laporan akan dipecah-pecah. Kalau jumlah test case dinilai, test yang dangkal akan bertambah.',
      ),

      h2('Rangkuman'),
      ul(
        'Metrik adalah angka beserta cara mengukurnya. Cara mengukur menentukan arti angkanya.',
        'Silabus ISTQB menyebut tujuh kelompok metrik. Pilih yang menjawab pertanyaan pembaca laporanmu.',
        'Pass rate mengukur suite, bukan aplikasi. Bug yang tidak diuji tidak mengurangi angkanya.',
        'Coverage mengukur ada atau tidaknya test, bukan kedalaman dan bobot risikonya.',
        'Bug cenderung berkumpul, tetapi periksa juga apakah pengelompokan itu hanya akibat lebih sering dicari.',
        'DDP baru bermakna setelah ada data bug sesudah rilis.',
        'Angka yang jujur ditulis dengan pembilang, penyebut, dan apa yang tidak diukurnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Laporan kemajuan yang Rina kirim Kamis sore, menjawab pertanyaan "berapa persen" dari pemilik toko.',
      ),
      code(
        'text',
        `
        LAPORAN KEMAJUAN TESTING Kedai Buku, Kamis sore

        Periode     : Kamis, pengujian versi 1.5.0
        Kemajuan    : Terlambat sekitar setengah hari. Pagi tadi environment uji
                      masih berisi 1.4.4, sehingga pengujian baru dimulai siang.
        Hambatan    : Safari tetap tidak bisa diuji. Risiko ini sudah diterima.
        Hasil       : Smoke test lulus. Regression suite 19 dari 20 lulus.
                      8 dari 8 perbaikan terkonfirmasi.
                      1 regression baru, belanja tepat Rp150.000 tanpa kode
                      dikenai ongkir Rp15.000, melanggar R3.4.
        Temuan      : 21 sejak 1.4.2. Diperbaiki 8, terbuka 13.
                      Terbuka per severity: kritis 1, tinggi 4, sedang 5, rendah 3.
                      Dari 13 itu, hanya regression ongkir yang diuji suite ini.
        Coverage    : 15 dari 15 requirement punya test case. R2.1 dan R4.1
                      masing-masing baru satu.
        Risiko baru : Sudah tiga bug meleset satu angka di batas aturan, dua di
                      antaranya lahir dari perbaikan. Setiap perbaikan berikutnya
                      diuji dengan BVA tiga nilai.
        Besok       : Confirmation test perbaikan ongkir, suite penuh sekali lagi,
                      cek ulang bug yang ditunda, lalu laporan penutup sore hari.
        `,
      ),
      p(
        'Bandingkan isinya dengan daftar silabus ISTQB untuk laporan kemajuan, yaitu periode testing, kemajuan termasuk penyimpangan dari jadwal, hambatan beserta cara mengatasinya, metrik, risiko yang baru atau berubah, dan rencana periode berikutnya. Semuanya ada, dan laporannya tetap pendek.',
      ),
      p(
        'Perhatikan juga apa yang tidak ada. Rina tidak menulis kesimpulan "boleh rilis" atau "jangan rilis". Ia menyediakan angka beserta konteksnya, dan keputusan tetap di tangan pemilik toko. Baris "Dari 13 itu, hanya regression ongkir yang diuji suite ini" adalah kalimat yang paling penting di laporan ini, karena kalimat itulah yang mencegah angka 19 dari 20 dibaca sebagai "hampir sempurna".',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Metrik yang salah jarang memunculkan pesan error. Biasanya ia hanya menghasilkan angka yang terlihat wajar. Tiga keluaran berikut berasal dari minggu yang sama, dan ketiganya akan menyesatkan kalau dilaporkan apa adanya.',
      ),
      code(
        'text',
        `
        Kedai Buku 1.5.0: 20 test, 13 lulus, 7 gagal
        pass rate hari ini NaN%
          21 / (21 + 0) = 100.0%
        `,
      ),
      p(
        'Baris pertama berasal dari putaran kedua regression suite di sub-bab 4.5, saat suite-nya belum punya clean-up. Tujuh kegagalan itu kesalahan testware, bukan bug aplikasi. Kalau Rina melaporkan pass rate 65 persen dari putaran itu, developer akan mencari tujuh bug yang tidak pernah ada.',
      ),
      p(
        'Baris kedua muncul kalau pass rate dihitung Kamis pagi, saat belum ada satu test pun yang dijalankan karena entry criteria gagal. Nol dibagi nol tidak menghasilkan angka, dan program menuliskannya sebagai `NaN`, singkatan dari not a number. Baris ketiga adalah DDP yang dipaksa dihitung sebelum rilis, yang hasilnya pasti 100 persen.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`20 test, 13 lulus, 7 gagal` di putaran kedua',
            'Suite tanpa clean-up, sehingga test saling mengubah stok',
            'Perbaiki testware dulu, lalu laporkan angka dari putaran yang sudah bersih',
          ],
          [
            '`NaN%`',
            'Pass rate dihitung saat jumlah test yang dijalankan masih nol',
            'Tulis "belum ada test yang dijalankan" beserta alasannya',
          ],
          [
            '`21 / (21 + 0) = 100.0%`',
            'DDP dihitung sebelum ada data bug sesudah rilis',
            'Tunda DDP sampai aplikasi sudah dipakai beberapa waktu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan memakai metrik hampir selalu berupa angka yang benar dengan kesimpulan yang salah.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Melaporkan persentase tanpa penyebut',
            'Persen terlihat ringkas dan profesional',
            'Pembaca tidak tahu 95 persen itu dari 20 test atau dari 2.000 test',
          ],
          [
            'Menganggap pass rate tinggi berarti siap rilis',
            'Hampir semua test hijau',
            'Bug yang tidak diuji suite tidak mengurangi pass rate sedikit pun',
          ],
          [
            'Menghitung metrik dari putaran yang testware-nya masih rusak',
            'Semua hasil terlihat sah',
            'Kegagalan palsu dilaporkan sebagai bug, dan kepercayaan developer turun',
          ],
          [
            'Menilai tester dari jumlah bug yang ditemukan',
            'Lebih banyak bug terdengar lebih rajin',
            'Satu bug dipecah menjadi beberapa laporan, dan area yang sulit tetapi penting ditinggalkan',
          ],
          [
            'Menyebut coverage 100 persen sebagai bukti pengujian tuntas',
            'Tidak ada requirement yang terlewat',
            'Satu test case sudah cukup untuk menghitung sebuah requirement tertutup',
          ],
        ],
      ),
      p(
        'Kelima kesalahan itu punya akar yang sama, yaitu angka dipisahkan dari cara menghitungnya. Obatnya juga sama, yaitu setiap angka ditemani satu kalimat yang menjelaskan apa yang dihitung dan apa yang tidak.',
      ),
      callout(
        'tip',
        'Satu angka, satu kalimat konteks',
        'Sebelum mengirim laporan, baca setiap angka di dalamnya dan tanyakan, kesimpulan apa yang akan ditarik orang yang tidak ikut menguji? Kalau kesimpulan itu keliru, tambahkan satu kalimat konteks tepat di sebelah angkanya.',
      ),

      references(
        {
          label: 'metric',
          href: 'https://glossary.istqb.org/en_US/term/metric',
          source: 'ISTQB Glossary',
        },
        {
          label: 'coverage',
          href: 'https://glossary.istqb.org/en_US/term/coverage',
          source: 'ISTQB Glossary',
        },
        {
          label: 'defect density',
          href: 'https://glossary.istqb.org/en_US/term/defect-density',
          source: 'ISTQB Glossary',
        },
        {
          label: 'defect detection percentage',
          href: 'https://glossary.istqb.org/en_US/term/defect-detection-percentage',
          source: 'ISTQB Glossary',
        },
        {
          label: 'test progress report',
          href: 'https://glossary.istqb.org/en_US/term/test-progress-report',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 5.3.1 tentang metrik testing dan 5.3.2 tentang isi laporan kemajuan',
        },
      ),
    ],
  ),
  written(
    'praktik-laporan-penutup',
    'Praktik: Laporan Penutup Pengujian Kedai Buku',
    17,
    'Menutup pengujian sebuah rilis dengan memeriksa keadaan akhirnya, menilai exit criteria satu per satu, lalu menulis test completion report untuk pemilik toko.',
    [
      p(
        'Jumat pagi, developer mengirim Kedai Buku 1.5.1 dengan satu perubahan saja, yaitu tanda pembanding ongkir dikembalikan dari `>` menjadi `>=`. Sore ini Rina harus mengirim laporan penutup seperti yang dijanjikan di test plan. Pemilik toko akan membacanya malam ini, lalu memutuskan apakah toko dibuka hari Senin dengan versi ini. Dari semua dokumen pengujian minggu ini, laporan inilah yang dibaca dari awal sampai akhir oleh orang yang memutuskan.',
      ),
      p(
        'Sub-bab ini adalah latihan penutup Bab 4 sekaligus penutup kategori QA Basic. Kamu akan mengikuti Rina memeriksa keadaan akhir versi 1.5.1, menilai exit criteria dari sub-bab 4.4 satu per satu, lalu menulis test completion report. Bahan yang dibutuhkan ada di sub-bab ini dan sub-bab sebelumnya. Bug yang ditunda tidak disentuh perbaikan 1.5.0 maupun 1.5.1, sehingga pengecekan ulangnya bisa kamu ulangi sendiri di Kedai Buku 1.4.2 milikmu dengan pola hasil yang sama.',
      ),

      terms(
        {
          term: 'test completion report',
          meaning:
            'Laporan yang dibuat di titik penyelesaian, misalnya akhir sebuah rilis, berisi penilaian hasil pengujian terhadap exit criteria, sesuai glosarium ISTQB, dibaca "tes komplisyen riport". Berbeda dari test progress report yang dikirim berkala, laporan ini biasanya hanya dibuat sekali dan mengikuti format yang tetap.',
        },
        {
          term: 'test completion',
          meaning:
            'Kegiatan penutup pengujian, yaitu menyiapkan testware supaya bisa dipakai lagi, merapikan environment uji, dan menyampaikan hasil pengujian ke stakeholder, sesuai glosarium ISTQB. Menulis laporan penutup adalah bagian dari kegiatan ini, bukan seluruhnya.',
        },
        {
          term: 'residual risk (risiko yang tersisa)',
          meaning:
            'Risiko yang masih ada setelah pengujian selesai, dibaca "residual risk". Contohnya, selama bug buku yang dihapus tetap terpesan belum diperbaiki, pembeli bisa ditagih buku yang tidak ia inginkan. Laporan penutup menuliskan risiko seperti ini dalam bahasa akibat, supaya pemilik produk tahu apa yang ia terima kalau tetap merilis.',
        },
        {
          term: 'lessons learned',
          meaning:
            'Pelajaran dari pengujian yang berguna untuk pengujian berikutnya, dibaca "lesens lernd". Silabus ISTQB memasukkannya ke isi laporan penutup. Contohnya, kalau tiga bug meleset satu angka di batas aturan, rilis berikutnya menguji setiap perbaikan di sekitar batas dengan BVA.',
        },
      ),

      h2('Langkah 1, pastikan versi dan jalankan smoke suite'),
      p(
        'Entry criteria berlaku juga untuk putaran tambahan. Sebelum menguji apa pun, Rina memastikan environment uji benar-benar menjalankan 1.5.1.',
      ),
      code(
        'bash',
        `
        $ curl -s http://localhost:3000/api/versi
        {"versi":"1.5.1"}
        $ bash smoke-baik.sh
        / -> 200
        /api/versi -> 200
        /api/buku -> 200
        `,
        { caption: 'Exit code-nya 0. Database sudah direset sebelum mulai.' },
      ),

      h2('Langkah 2, confirmation test dan regression suite penuh'),
      p(
        'Perubahan 1.5.1 hanya satu tanda, tetapi Rina tetap menjalankan seluruh regression suite, bukan hanya R-02. Baris yang diubah dipakai setiap pesanan, termasuk R-03 yang belanjanya Rp153.000 setelah potongan dan harus tetap gratis ongkir.',
      ),
      code(
        'text',
        `
        LULUS  R-02  A2 Rp150.000 tanpa kode

        Kedai Buku 1.5.1: 20 test, 20 lulus, 0 gagal
        `,
        {
          caption:
            'Potongan dari keluaran suite. Kesembilan belas baris lainnya juga LULUS, dengan urutan yang sama seperti di sub-bab 4.5.',
        },
      ),
      p(
        'R-02 kini lulus, sehingga laporan regression ongkir bisa ditutup. Laporan itu ditutup oleh Rina setelah confirmation test-nya lulus, bukan oleh developer saat mengirim perbaikan, sama seperti alur di sub-bab 4.3.',
      ),

      h2('Langkah 3, query pemeriksa kesehatan data'),
      p(
        'Setelah suite selesai, Rina menjalankan kelima query pemeriksa kesehatan data dari sub-bab 3.6 ditambah query oracle ongkir. Langkah ini sengaja dikerjakan sebelum langkah 4, karena langkah 4 akan mengubah data dengan sengaja.',
      ),
      code(
        'bash',
        `
        $ node periksa.mjs "SELECT id, judul, stok FROM buku WHERE stok < 0"
        (tidak ada baris)
        $ node periksa.mjs "SELECT pesanan_id, buku_id, jumlah FROM item_pesanan WHERE jumlah <= 0"
        (tidak ada baris)
        $ node periksa.mjs "SELECT id, potongan FROM pesanan WHERE potongan > 25000"
        (tidak ada baris)
        `,
        {
          caption:
            'Tiga dari enam query. Ketiga query lainnya, yaitu email ganda, total minus, dan oracle ongkir, juga tidak menghasilkan baris.',
        },
      ),
      p(
        'Data bersih, tetapi baca hasil ini dengan jujur. Data bersih karena tidak ada test di suite yang memicu bug stok dari buku di dua baris, bukan karena bug itu sudah hilang. Query pemeriksa hanya bisa menemukan bekas dari bug yang benar-benar terjadi selama sesi.',
      ),

      h2('Langkah 4, cek ulang bug yang ditunda'),
      p(
        'Bug yang ditunda tidak ikut diperbaiki, tetapi tetap dicek ulang di versi yang akan dirilis. Perubahan di bagian lain kadang ikut menghilangkan sebuah bug atau mengubah bentuknya, dan laporan penutup harus menyebut keadaan terbaru, bukan keadaan minggu lalu. Rina mengulang langkah reproduksi dari laporan aslinya.',
      ),
      table(
        ['Bug yang ditunda', 'Cara mengecek ulang', 'Hasil di 1.5.1'],
        [
          [
            'Buku yang dihapus tetap terpesan',
            'Klik Hapus di keranjang, lihat Console',
            "Baris tetap ada, Console mencatat `Cannot read properties of undefined (reading 'id')`",
          ],
          [
            'Tombol pesan tidak terjangkau keyboard',
            'Tekan Tab dari kolom cari sampai akhir halaman',
            'Fokus tidak pernah sampai ke Pesan sekarang',
          ],
          [
            'Halaman melebar di ponsel',
            'Device mode lebar 375 piksel',
            'Halaman tetap selebar 673 piksel',
          ],
          [
            'Kolom jumlah tanpa nama aksesibel',
            'Panel Accessibility di DevTools',
            'Nama aksesibelnya masih kosong',
          ],
          [
            'Kontras teks Stok habis rendah',
            'Warna teks di panel Styles',
            'Masih abu-abu muda yang sama, kontras 1,74 banding 1',
          ],
          [
            'Pesan login membedakan email dan password',
            'Masuk dengan email yang tidak ada, lalu dengan password salah',
            'Dua pesan berbeda',
          ],
          [
            'Stok minus dari buku di dua baris',
            'Pesan buku yang sama di dua baris lewat API',
            'Diterima, stok menjadi minus 1',
          ],
          ['Lima bug lain', 'Langkah dari laporan masing-masing', 'Semuanya masih terjadi'],
        ],
      ),
      code(
        'bash',
        `
        $ curl -s -X POST http://localhost:3000/api/masuk ... -d '{"email":"tidakada@contoh.id","password":"rahasia123"}'
        {"error":"Email tidak terdaftar"}
        $ curl -s -X POST http://localhost:3000/api/masuk ... -d '{"email":"ayu@contoh.id","password":"salah12345"}'
        {"error":"Password salah"}
        $ curl -s -X POST http://localhost:3000/api/pesanan ... -d '{"item":[{"bukuId":3,"jumlah":3},{"bukuId":3,"jumlah":3}]}'
        {"id":13,"subtotal":270000,"potongan":0,"ongkir":0,"total":270000,"status":"dibuat"}
        $ node periksa.mjs "SELECT id, judul, stok FROM buku WHERE stok < 0"
        id | judul                 | stok
        ---+-----------------------+-----
        3  | Kumpulan Cerpen Senja | -1
        (1 baris)
        `,
        {
          caption:
            'Dua dari pengecekan ulang lewat API. Stok Kumpulan Cerpen Senja tinggal 5 saat itu, dan pesanan dua baris masing-masing 3 tetap diterima.',
        },
      ),

      h2('Langkah 5, nilai exit criteria satu per satu'),
      p(
        'Buka kembali exit criteria di test plan sub-bab 4.4, lalu nilai masing-masing dengan bukti. Jangan menilai dari perasaan secara keseluruhan.',
      ),
      table(
        ['Exit criteria', 'Hasil', 'Bukti'],
        [
          [
            'Seluruh test case untuk risiko tinggi sudah dijalankan',
            'Tercapai, kecuali Safari',
            'Suite pesanan dan hak akses dijalankan, tampilan ponsel dicek ulang. Safari tidak bisa diuji dan risikonya sudah diterima pemilik toko',
          ],
          [
            'Tidak ada bug kritis atau tinggi yang masih terbuka',
            'Tidak tercapai',
            'Menurut severity masih ada 5, menurut priority masih ada 4',
          ],
          [
            'Query pemeriksa kesehatan data tidak menghasilkan baris',
            'Tercapai, dengan catatan',
            'Bersih setelah suite. Bug stok dari buku di dua baris masih bisa membuat stok minus',
          ],
          [
            'Setiap requirement punya minimal satu test case',
            'Tercapai',
            '15 dari 15. R2.1 dan R4.1 masing-masing baru punya satu',
          ],
        ],
      ),
      p(
        'Baris kedua memperlihatkan sesuatu yang baru disadari saat menilai. Exit criteria itu menulis "kritis atau tinggi" tanpa menyebut severity atau priority. Untuk 1.5.1 hasilnya sama-sama tidak tercapai, sehingga tidak ada yang perlu diperdebatkan. Tetapi di rilis lain, kekaburan seperti ini bisa membuat satu orang menyebutnya tercapai dan orang lain tidak. Temuan seperti ini masuk ke bagian lessons learned.',
      ),
      p(
        'Silabus ISTQB menyebut laporan penutup dibuat ketika pengujian selesai dan, idealnya, exit criteria sudah tercapai. Kata idealnya penting. Laporan tetap ditulis walau exit criteria tidak tercapai, dan justru saat itulah laporan paling dibutuhkan.',
      ),

      h2('Langkah 6, tulis laporannya'),
      p(
        'Silabus ISTQB menyebut isi laporan penutup yang umum. Urutan berikut mengikutinya, dengan satu tambahan di awal, yaitu ringkasan untuk pembaca yang hanya punya waktu satu menit.',
      ),
      steps(
        {
          title: 'Ringkasan',
          body: 'Tiga sampai lima kalimat yang bisa dibaca pemilik toko tanpa membaca bagian lain. Sebut apa yang membaik, apa yang belum, dan exit criteria mana yang tidak tercapai.',
        },
        {
          title: 'Penilaian terhadap test plan',
          body: 'Setiap exit criteria beserta hasilnya, seperti di langkah 5.',
        },
        {
          title: 'Penyimpangan dari rencana',
          body: 'Perbedaan jadwal, putaran tambahan, dan perubahan cara kerja, beserta sebabnya.',
        },
        {
          title: 'Hambatan dan cara mengatasinya',
          body: 'Misalnya Safari yang tidak bisa diuji, dan keputusan apa yang diambil tentangnya.',
        },
        {
          title: 'Metrik',
          body: 'Diambil dari laporan kemajuan, ditulis dengan pembilang, penyebut, dan konteksnya seperti di sub-bab 4.6.',
        },
        {
          title: 'Risiko dan bug yang belum diperbaiki',
          body: 'Daftar bug terbuka diurutkan menurut priority, lalu risiko yang tersisa dalam bahasa akibat bagi pembeli dan toko.',
        },
        {
          title: 'Lessons learned',
          body: 'Apa yang akan dilakukan berbeda di rilis berikutnya, baik oleh tester maupun oleh tim.',
        },
      ),
      p(
        'Laporan diakhiri dengan saran, bukan keputusan. Keputusan rilis menimbang hal di luar pengujian, seperti janji kepada pelanggan, biaya menunda, dan rencana promosi, dan itu wewenang pemilik toko. Tugas laporan adalah memastikan keputusan itu diambil dengan melihat semua risikonya.',
      ),
      checklist(
        'qa-basic/daftar-periksa-laporan-penutup',
        'Daftar periksa laporan penutup',
        'Versi yang diuji dicatat dan sudah dipastikan lewat endpoint versi',
        'Seluruh regression suite dijalankan di versi akhir, bukan hanya test untuk perubahan terakhir',
        'Query pemeriksa kesehatan data dijalankan sebelum pengecekan yang sengaja mengubah data',
        'Setiap bug yang ditunda dicek ulang di versi akhir',
        'Setiap exit criteria dinilai satu per satu dengan buktinya',
        'Exit criteria yang tidak tercapai ditulis terang di ringkasan',
        'Setiap angka ditulis dengan pembilang dan penyebutnya',
        'Risiko yang tersisa ditulis dalam bahasa akibat',
        'Laporan diakhiri saran, dan keputusan rilis diserahkan ke pemilik produk',
        'Testware disimpan supaya bisa dipakai di rilis berikutnya',
      ),

      h2('Rangkuman'),
      ul(
        'Test completion report menilai hasil pengujian terhadap exit criteria, dan dibuat sekali di titik penyelesaian.',
        'Sebelum menulis, pastikan versi, jalankan seluruh regression suite, periksa kesehatan data, dan cek ulang bug yang ditunda.',
        'Data yang bersih hanya membuktikan tidak ada bekas bug dari apa yang dijalankan selama sesi.',
        'Exit criteria dinilai satu per satu dengan bukti. Yang tidak tercapai ditulis terang, bukan disembunyikan.',
        'Ringkasan di awal untuk pembaca yang sibuk, rincian di bawahnya untuk yang membutuhkan.',
        'Laporan memberi saran. Keputusan rilis adalah wewenang pemilik produk.',
        'Lessons learned mengubah pengalaman satu rilis menjadi cara kerja yang lebih baik di rilis berikutnya.',
      ),

      h2('Studi kasus di project nyata'),
      p('Laporan penutup yang Rina kirim Jumat sore.'),
      code(
        'text',
        `
        LAPORAN PENUTUP PENGUJIAN Kedai Buku 1.5.1
        Dikirim Jumat sore oleh Rina

        RINGKASAN
        Delapan perbaikan di 1.5.0 terkonfirmasi, dan regression ongkir yang
        muncul di 1.5.0 sudah diperbaiki di 1.5.1. Regression suite 20 dari 20
        lulus. Dua belas bug yang ditunda masih ada, termasuk satu dengan
        priority kritis, yaitu buku yang dihapus dari keranjang tetap ikut
        terpesan. Exit criteria "tidak ada bug kritis atau tinggi yang masih
        terbuka" tidak tercapai.

        PENILAIAN TERHADAP TEST PLAN
          Test risiko tinggi dijalankan : ya, kecuali Safari, risiko diterima
          Tanpa bug kritis atau tinggi  : TIDAK TERCAPAI. Terbuka 5 menurut
                                          severity, 4 menurut priority
          Query kesehatan data bersih   : ya, setelah suite
          Requirement punya test case   : 15 dari 15

        PENYIMPANGAN DARI RENCANA
          Mulai setengah hari terlambat, Kamis pagi environment masih 1.4.4.
          Satu putaran tambahan untuk 1.5.1 karena regression ongkir.
          Regression suite diperbaiki dua kali, test R-08 belum punya clean-up.
          Estimasi berasumsi paling banyak tiga bug baru, yang terjadi satu.
          Laporan ini tetap dikirim Jumat sore sesuai rencana.

        HAMBATAN
          Safari tidak bisa diuji di mesin uji. Risiko diterima pemilik toko.

        METRIK
          Temuan sejak 1.4.2            : 21
          Diperbaiki dan terkonfirmasi  : 9
          Masih terbuka                 : 12, menurut severity kritis 1,
                                          tinggi 4, sedang 4, rendah 3
          Regression suite              : 1.4.2 11 dari 20, 1.5.0 19 dari 20,
                                          1.5.1 20 dari 20
          Suite hanya menguji bagian yang diubah. Bug terbuka tidak ada di
          dalamnya, sehingga tidak mengurangi angka 20 dari 20.

        BUG YANG BELUM DIPERBAIKI, urut priority
          Kritis  Buku yang dihapus tetap terpesan
          Tinggi  Tombol pesan tidak terjangkau keyboard
          Tinggi  Pesan login membedakan email dan password
          Tinggi  Halaman melebar di ponsel
          Sedang  Stok minus dari buku di dua baris
          Sedang  Respons 500 membocorkan stack trace
          Sedang  Email beda huruf membuat akun ganda
          Sedang  Kolom jumlah tanpa nama aksesibel
          Sedang  Kontras teks Stok habis rendah
          Rendah  Server mati kalau dijalankan dari folder salah
          Rendah  Password 65 karakter diterima
          Rendah  Favicon tidak ada
          Semuanya dicek ulang di 1.5.1 hari ini dan masih terjadi.

        RISIKO YANG TERSISA
          Pembeli yang menghapus buku dari keranjang tetap ditagih buku itu.
          Pembeli yang hanya memakai keyboard tidak bisa memesan sama sekali.
          Daftar email pelanggan bisa dikumpulkan lewat pesan login.
          Tampilan dan perilaku di Safari belum diketahui.

        SARAN
          Perbaiki dua bug teratas sebelum toko dibuka. Kalau toko tetap
          dibuka Senin dengan 1.5.1, risiko di atas diterima dengan sadar.
          Keputusan ada di pemilik toko.

        PELAJARAN UNTUK RILIS BERIKUTNYA
          Tiga bug meleset satu angka di batas aturan, dua lahir dari
          perbaikan. Setiap perbaikan di sekitar batas diuji dengan BVA.
          Exit criteria "kritis atau tinggi" tidak menyebut severity atau
          priority. Test plan berikutnya menyebutnya dengan jelas.
          Coverage 14 dari 15 di awal pengujian menyembunyikan R3.5 yang
          kosong. Traceability diperiksa sebelum pengujian dimulai.
          Test yang mengubah data wajib punya clean-up.

        TESTWARE
          Regression suite 20 test, traceability 86 test case, dan tabel
          temuan disimpan untuk rilis berikutnya.
        `,
      ),
      p(
        'Perhatikan paragraf ringkasan. Pemilik toko yang hanya membaca empat kalimat ringkasan itu sudah tahu kabar baiknya, kabar buruknya, dan exit criteria mana yang tidak tercapai. Angka 20 dari 20 muncul, tetapi tidak sendirian. Di bagian metrik, ia diikuti kalimat yang menjelaskan apa yang tidak diukurnya, seperti dibahas di sub-bab 4.6.',
      ),
      p(
        'Perhatikan juga bagian saran. Rina tidak menulis "jangan rilis". Ia menyebut dua perbaikan yang ia sarankan, lalu menuliskan apa yang diterima pemilik toko kalau memilih jalan lain. Dengan laporan seperti ini, apa pun keputusan pemilik toko, keputusan itu diambil dengan mata terbuka.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Dua kejadian saat mengecek ulang bug yang ditunda bisa merusak sesi kalau urutannya salah. Yang pertama terjadi pada query pemeriksa kesehatan data.',
      ),
      code(
        'text',
        `
        id | judul                 | stok
        ---+-----------------------+-----
        3  | Kumpulan Cerpen Senja | -1
        (1 baris)
        `,
      ),
      p(
        'Kalau query stok minus dijalankan sesudah langkah 4, hasilnya satu baris ini. Stok minus itu dibuat oleh pengecekan ulang bug stok dua baris, yang memang sengaja memicu bug-nya. Ini bukan bug baru, tetapi kalau tidak dicatat, ia akan terlihat seperti bug baru, dan exit criteria ketiga akan dinilai tidak tercapai karena alasan yang keliru. Karena itulah langkah 3 dikerjakan sebelum langkah 4.',
      ),
      p(
        'Yang kedua terjadi saat mengecek ulang bug server mati dari folder salah. Rina menjalankannya di salinan terpisah dengan port 3001, bukan di environment uji utama.',
      ),
      code(
        'bash',
        `
        $ curl -sS http://localhost:3001/api/versi
        {"versi":"1.5.1"}
        $ curl -sS http://localhost:3001/
        curl: (52) Empty reply from server
        $ curl -sS http://localhost:3001/api/versi
        curl: (7) Failed to connect to localhost port 3001 after 0 ms: Couldn't connect to server
        `,
      ),
      p(
        'Bug-nya masih ada, dan server mati seperti di sub-bab 3.1. Seandainya pengecekan ini dilakukan di port 3000, environment uji utama ikut mati, dan setiap pengecekan sesudahnya gagal dengan pesan yang sama. Kegagalan beruntun seperti itu mudah disangka banyak bug baru.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Kumpulan Cerpen Senja | -1` di query stok minus',
            'Pengecekan ulang bug stok dua baris sengaja membuat stok minus',
            'Jalankan query pemeriksa sebelum pengecekan yang mengubah data, lalu catat urutannya',
          ],
          [
            '`curl: (52) Empty reply from server`',
            'Bug server mati dari folder salah masih ada',
            'Bug terkonfirmasi masih ada. Catat di daftar bug yang belum diperbaiki',
          ],
          [
            '`curl: (7) Failed to connect`',
            'Server sudah mati karena permintaan sebelumnya',
            'Uji bug yang mematikan server di salinan terpisah dengan port lain',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan di laporan penutup biasanya bukan soal format, melainkan soal apa yang ditonjolkan dan apa yang disembunyikan.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya melaporkan angka lulus suite',
            'Angkanya bagus dan mudah dimengerti',
            'Pemilik toko tidak tahu dua belas bug masih terbuka',
          ],
          [
            'Menyembunyikan exit criteria yang tidak tercapai',
            'Takut pengujiannya dianggap gagal',
            'Keputusan rilis diambil tanpa melihat risikonya, padahal laporan ini justru dibuat untuk itu',
          ],
          [
            'Menulis keputusan rilis di laporan',
            'Tester paling tahu keadaan aplikasinya',
            'Keputusan rilis menimbang hal di luar pengujian, dan itu wewenang pemilik produk',
          ],
          [
            'Tidak mengecek ulang bug yang ditunda',
            'Bagian kodenya tidak diubah',
            'Laporan menyebut keadaan minggu lalu. Kalau ternyata berubah, laporannya keliru',
          ],
          [
            'Melewatkan lessons learned',
            'Pengujiannya sudah selesai',
            'Kesalahan meleset satu angka yang sama terulang di rilis berikutnya',
          ],
        ],
      ),
      p(
        'Kesalahan kedua paling sering terjadi dan paling mahal. Tester yang menyembunyikan kabar buruk tidak melindungi siapa pun. Ia hanya memindahkan kabar buruk itu ke pembeli, yang akan menemukannya sendiri setelah toko dibuka.',
      ),
      callout(
        'tip',
        'Ringkasan ditulis terakhir',
        'Tulis seluruh bagian laporan lebih dulu, baru tulis ringkasannya. Ringkasan yang ditulis pertama cenderung berisi kesan, sedangkan ringkasan yang ditulis terakhir berisi kesimpulan dari bukti yang sudah tersusun di bawahnya.',
      ),

      references(
        {
          label: 'test completion report',
          href: 'https://glossary.istqb.org/en_US/term/test-completion-report',
          source: 'ISTQB Glossary',
        },
        {
          label: 'test completion',
          href: 'https://glossary.istqb.org/en_US/term/test-completion',
          source: 'ISTQB Glossary',
        },
        {
          label: 'exit criteria',
          href: 'https://glossary.istqb.org/en_US/term/exit-criteria',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 5.3.2 tentang isi laporan penutup dan 5.3.3 tentang cara menyampaikan status pengujian',
        },
      ),
    ],
  ),
];
