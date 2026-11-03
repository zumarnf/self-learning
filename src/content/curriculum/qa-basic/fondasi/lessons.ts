import {
  callout,
  checklist,
  code,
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
 * QA Basic — Chapter 1, eight lessons.
 *
 * The chapter teaches how a tester thinks before any technique is introduced. Every concept is
 * anchored on Kedai Buku, the small bookshop app the whole category tests. Its source lives in
 * plans/jalur-qa-engineer/aplikasi-uji/ and is printed in full in chapter 3, where the reader runs
 * it. Here the reader only reads its output.
 *
 * Every output shown was produced by running Kedai Buku 1.4.2 on Node 26.5.0, not written from
 * memory. Paths under the machine's scratch folder are shown as `/home/ayu/kedai-buku`; the rest
 * of each output is unchanged. Definitions follow the ISTQB Foundation Level syllabus v4.0.1 and
 * the ISTQB glossary, checked against the documents themselves.
 */
export const lessons: LessonDraft[] = [
  written(
    'pekerjaan-qa-engineer',
    'Pekerjaan QA Engineer Sehari-hari',
    16,
    'Apa yang sebenarnya dikerjakan seorang QA Engineer, dan kenapa tugasnya jauh lebih luas daripada mencari bug.',
    [
      p(
        'Bayangkan sebuah toko buku online baru saja merilis fitur pendaftaran akun. Developernya sudah mencoba mendaftar dengan datanya sendiri, umur 25 tahun, dan berhasil. Seminggu kemudian datang keluhan dari seorang pelajar yang umurnya tepat 17 tahun. Halaman pendaftaran menolaknya dengan pesan "umur harus 17 sampai 100 tahun". Pesannya sendiri mengatakan ia boleh mendaftar, tetapi aplikasinya menolak.',
      ),
      p(
        'Tidak ada yang berbohong di cerita itu. Developernya memang sudah mencoba, dan percobaannya memang berhasil. Masalahnya, ia mencoba satu nilai yang paling nyaman, yaitu umurnya sendiri. Orang yang tugasnya bertanya "di nilai mana aplikasi ini bisa salah" akan mencoba angka 17 lebih dulu, karena angka di batas aturan adalah tempat kesalahan paling sering bersembunyi. Orang itulah yang disebut QA Engineer.',
      ),
      p(
        'Kategori ini memakai satu aplikasi contoh dari awal sampai akhir, yaitu **Kedai Buku**. Isinya toko buku kecil dengan fitur pendaftaran, login, keranjang, kode diskon, dan status pesanan. Bug di cerita tadi benar-benar ada di dalamnya, bersama beberapa bug lain yang sengaja ditanam supaya kamu temukan sendiri. Kamu akan menjalankannya sendiri di Bab 3. Di bab ini kamu cukup membaca keluarannya, dan setiap keluaran yang ditampilkan adalah hasil menjalankan aplikasinya sungguhan.',
      ),

      terms(
        {
          term: 'QA (Quality Assurance)',
          meaning:
            'Singkatan dari *Quality Assurance*, artinya penjaminan mutu, dibaca "kyu-ei". Menurut glosarium ISTQB, QA adalah kegiatan yang membangun keyakinan bahwa mutu yang disepakati akan tercapai. Fokusnya proses, misalnya memastikan setiap fitur punya kriteria penerimaan yang jelas sebelum mulai dikerjakan. Di lowongan kerja, kata QA sering dipakai lebih longgar untuk menyebut seluruh pekerjaan pengujian, dan kategori ini akan selalu menyebut arti mana yang sedang dipakai.',
        },
        {
          term: 'QA Engineer',
          meaning:
            'Nama jabatan untuk orang yang tugas utamanya memastikan software bekerja sebelum sampai ke pengguna. Di lowongan kerja kamu juga akan menemui nama lain untuk pekerjaan yang mirip, seperti *Software Tester*, *Test Engineer*, atau *SDET* (dibaca huruf per huruf, singkatan dari *Software Development Engineer in Test*). Nama terakhir biasanya dipakai untuk peran yang banyak menulis test otomatis, yang dibahas di kategori QA Automation.',
        },
        {
          term: 'testing',
          meaning:
            'Kumpulan kegiatan untuk menemukan defect dan menilai mutu sebuah produk kerja. Kata kuncinya kumpulan kegiatan, bukan hanya menjalankan aplikasi lalu melihat hasilnya. Membaca dokumen requirement Kedai Buku lalu menemukan kalimat yang bisa diartikan dua cara juga termasuk testing, padahal belum ada satu baris kode pun yang dijalankan.',
        },
        {
          term: 'QC (Quality Control)',
          meaning:
            'Singkatan dari *Quality Control*, artinya pengendalian mutu, dibaca "kyu-si". Kalau QA berfokus mencegah lewat proses, QC berfokus memeriksa produknya. Silabus ISTQB menyebut testing sebagai bentuk utama QC. Contohnya, mencoba mendaftar di Kedai Buku dengan umur 17 adalah kegiatan QC, karena yang diperiksa adalah produknya yang sudah jadi.',
        },
        {
          term: 'bug',
          meaning:
            'Sebutan sehari-hari untuk defect, yaitu cacat di dalam produk kerja yang bisa membuat software tidak berperilaku sebagaimana mestinya. Silabus ISTQB menyebut *defect*, *fault*, dan *bug* sebagai sebutan untuk hal yang sama. Kategori ini memakai kata bug dalam percakapan dan defect saat membahas istilah resminya, terutama di sub-bab 1.2.',
        },
        {
          term: 'test case',
          meaning:
            'Satu skenario uji yang lengkap, berisi kondisi awal, data masukan, langkah, dan hasil yang diharapkan. Dibaca "tes keis". Contohnya di Kedai Buku. Kondisi awalnya belum punya akun, masukannya umur 17, langkahnya mengirim form pendaftaran, dan hasil yang diharapkan adalah akun berhasil dibuat. Cara menulisnya dengan rapi dibahas di Bab 2.',
        },
        {
          term: 'expected result dan actual result',
          meaning:
            'Dua hasil yang selalu dibandingkan seorang tester. *Expected result* adalah hasil yang diharapkan, diambil dari requirement atau dari sumber lain yang disepakati. *Actual result* adalah hasil yang benar-benar muncul ketika aplikasinya dijalankan. Pada contoh umur 17, expected result-nya akun berhasil dibuat, sedangkan actual result-nya pesan `umur harus 17 sampai 100 tahun`. Begitu keduanya berbeda, ada sesuatu yang perlu dilaporkan.',
        },
        {
          term: 'requirement',
          meaning:
            'Pernyataan tentang apa yang harus dilakukan atau dipenuhi software. Dibaca "rikwairmen". Contohnya kalimat "Umur pengguna minimal 17 tahun dan maksimal 100 tahun" dari dokumen Kedai Buku yang akan kamu baca di sub-bab 1.7. Requirement adalah sumber utama expected result, sehingga requirement yang kabur menghasilkan test yang kabur juga.',
        },
        {
          term: 'stakeholder',
          meaning:
            'Siapa saja yang punya kepentingan pada hasil sebuah software, dibaca "steikholder". Contohnya pemilik toko yang ingin penjualan naik, pengguna yang ingin belanja tanpa hambatan, developer yang menulis kodenya, dan tim layanan pelanggan yang menerima keluhan. Hasil testing ditujukan untuk membantu mereka mengambil keputusan, misalnya boleh atau tidaknya sebuah versi dirilis.',
        },
        {
          term: 'debugging',
          meaning:
            'Kegiatan mencari penyebab sebuah kegagalan di dalam kode lalu memperbaikinya, dibaca "dibaging". Debugging berbeda dari testing. Testing menemukan bahwa umur 17 ditolak, sedangkan debugging menemukan bahwa penyebabnya tanda `<=` yang seharusnya `<` di baris 94 file `kedai.mjs`. Di kebanyakan tim, debugging adalah pekerjaan developer.',
        },
      ),

      h2('Bukan sekadar mencari bug'),
      p(
        'Gambaran yang paling sering dibawa pemula adalah QA Engineer sebagai orang yang mengeklik aplikasi sampai menemukan sesuatu yang rusak. Gambaran itu tidak salah, tetapi hanya satu bagian kecil. Silabus ISTQB, badan internasional yang menyusun standar sertifikasi tester, menyebut testing sebagai kumpulan kegiatan untuk menemukan defect **dan** menilai mutu produk. Kata menilai itu yang sering terlupa.',
      ),
      p(
        'Dari silabus yang sama, tujuan testing bisa diringkas menjadi beberapa butir. Tabel di bawah menuliskannya ulang dengan bahasa sehari-hari, lalu memberi contoh dari Kedai Buku untuk tiap butir.',
      ),
      table(
        ['Tujuan testing', 'Contohnya di Kedai Buku'],
        [
          [
            'Memeriksa produk kerja, termasuk dokumen requirement, sebelum kodenya ditulis',
            'Menemukan bahwa aturan gratis ongkir tidak menyebut apakah dihitung sebelum atau sesudah potongan diskon',
          ],
          [
            'Memancing kegagalan dan menemukan defect',
            'Mendaftar dengan umur 17 lalu melihat pendaftaran ditolak',
          ],
          [
            'Memastikan requirement benar-benar terpenuhi',
            'Mencoba kode diskon HEMAT10 dan menghitung apakah potongannya sesuai aturan',
          ],
          [
            'Menurunkan risiko mutu yang buruk sampai ke pengguna',
            'Menguji alur pesanan lebih teliti daripada halaman "tentang kami", karena salah hitung uang lebih merugikan',
          ],
          [
            'Memberi informasi supaya stakeholder bisa mengambil keputusan',
            'Melaporkan bahwa tiga bug masih terbuka di fitur pesanan, sehingga pemilik toko bisa memutuskan menunda rilis',
          ],
          [
            'Membangun keyakinan pada mutu produk',
            'Menunjukkan bahwa seluruh alur pendaftaran, login, dan pesanan sudah dicoba dengan data yang beragam',
          ],
        ],
        'Diringkas dari daftar tujuan testing di silabus ISTQB Foundation Level v4.0.1 bagian 1.1.1.',
      ),
      p(
        'Perhatikan baris kelima. Hasil akhir pekerjaan QA Engineer bukan daftar bug, melainkan **informasi yang bisa dipakai untuk memutuskan**. Daftar sepuluh bug tanpa keterangan mana yang membuat uang pengguna hilang dan mana yang hanya salah ketik tidak membantu siapa pun memutuskan apa-apa.',
      ),

      h2('Testing dan debugging adalah dua pekerjaan berbeda'),
      p(
        'Pemula sering bingung di mana pekerjaan tester berhenti dan pekerjaan developer dimulai. Silabus ISTQB memisahkannya dengan jelas. Testing memancing kegagalan atau menemukan defect. Debugging mencari penyebab kegagalan itu di dalam kode lalu menghilangkannya. Untuk bug umur 17, urutannya seperti ini.',
      ),
      steps(
        {
          title: 'Tester memancing kegagalan',
          body: 'Mengirim pendaftaran dengan umur 17, lalu mencatat bahwa aplikasi menolaknya padahal requirement membolehkan. Ini pekerjaan testing.',
        },
        {
          title: 'Developer mereproduksi kegagalan',
          body: 'Menjalankan langkah yang sama di komputernya sendiri sampai melihat penolakan yang sama. Laporan bug yang baik membuat langkah ini selesai dalam satu menit.',
        },
        {
          title: 'Developer mendiagnosis',
          body: 'Menelusuri kode sampai menemukan baris `umur <= 17` yang seharusnya `umur < 17`. Ini bagian inti debugging.',
        },
        {
          title: 'Developer memperbaiki',
          body: 'Mengganti tanda pembandingnya, lalu menyerahkan versi baru.',
        },
        {
          title: 'Tester melakukan confirmation testing',
          body: 'Mengulang langkah yang tadi gagal pada versi baru untuk memastikan bug-nya benar-benar hilang. Silabus menyarankan langkah ini dikerjakan orang yang sama dengan yang menemukannya.',
        },
        {
          title: 'Tester melakukan regression testing',
          body: 'Memeriksa bagian lain yang mungkin ikut terdampak perbaikan itu, misalnya apakah umur 100 masih diterima dan umur 101 masih ditolak.',
        },
      ),
      p(
        'Pembagian ini bukan aturan mati. Di tim kecil, tester yang bisa membaca kode sering ikut menunjuk baris yang dicurigai, dan itu mempercepat semua orang. Yang penting dipahami adalah **siapa yang bertanggung jawab atas apa**. Tester bertanggung jawab memastikan kegagalan itu dilihat dan dipahami. Developer bertanggung jawab memperbaikinya.',
      ),

      h2('QA dan testing ternyata tidak sama'),
      p(
        'Kata QA dan testing sering dipakai bergantian, termasuk di lowongan kerja. Silabus ISTQB membedakannya dengan tegas, dan pembedaan ini berguna untuk memahami kenapa pekerjaan QA Engineer tidak berhenti di menjalankan test.',
      ),
      table(
        ['', 'Testing', 'Quality Assurance'],
        [
          ['Yang diperhatikan', 'Produknya', 'Proses pembuatannya'],
          [
            'Sifatnya',
            'Memperbaiki, karena mencari yang sudah salah',
            'Mencegah, karena memperbaiki cara kerja',
          ],
          [
            'Contoh di Kedai Buku',
            'Mencoba umur 17 dan menemukan penolakan',
            'Mengusulkan agar setiap aturan batas angka di requirement selalu ditulis dengan kata "minimal" atau "lebih dari" yang tidak bisa diartikan dua cara',
          ],
          ['Siapa yang bertanggung jawab', 'Terutama tester', 'Seluruh anggota tim'],
        ],
      ),
      p(
        'Analogi yang membantu adalah dapur restoran. Testing itu seperti mencicipi masakan sebelum diantar ke meja. Kalau keasinan, masakan itu dikembalikan ke dapur. Quality assurance itu seperti memastikan resepnya tertulis jelas, takaran garamnya disepakati, dan juru masak baru dilatih memakai resep itu, sehingga masakan yang keasinan makin jarang terjadi.',
      ),
      p(
        'Analogi ini punya batas. Masakan yang sudah dimakan tidak bisa ditarik kembali, sedangkan software bisa diperbaiki lalu dirilis ulang dalam hitungan jam. Akibatnya, di dunia software, mencicipi lebih sering dan lebih awal hampir selalu lebih murah daripada menunggu sampai semuanya jadi. Itulah inti prinsip testing lebih awal yang dibahas di sub-bab 1.3.',
      ),

      h2('Sehari dalam pekerjaan QA Engineer'),
      p(
        'Isi pekerjaan harian berbeda di tiap perusahaan, tetapi polanya mirip. Tabel di bawah menggambarkan satu hari seorang QA Engineer di tim yang merilis versi baru setiap dua minggu.',
      ),
      table(
        ['Waktu', 'Kegiatan', 'Hasilnya'],
        [
          [
            'Pagi',
            'Membaca tiket fitur baru beserta acceptance criteria-nya, lalu menuliskan pertanyaan untuk bagian yang kabur',
            'Daftar pertanyaan untuk product owner',
          ],
          [
            'Pagi',
            'Ikut rapat singkat tim, menyampaikan bug mana yang menghambat dan mana yang sudah diperbaiki',
            'Semua orang tahu keadaan mutu hari ini',
          ],
          [
            'Siang',
            'Merancang test case untuk fitur kode diskon yang sedang dikerjakan developer',
            'Kumpulan test case yang siap dijalankan begitu fiturnya jadi',
          ],
          [
            'Siang',
            'Menguji build terbaru di environment staging, mengulang test untuk bug yang katanya sudah diperbaiki',
            'Bug yang benar-benar tertutup, dan bug yang dibuka kembali',
          ],
          [
            'Sore',
            'Menulis laporan bug untuk temuan baru, lengkap dengan langkah, data, dan bukti',
            'Laporan yang bisa langsung dikerjakan developer',
          ],
          [
            'Sore',
            'Menjalankan regression test singkat untuk bagian yang paling sering rusak',
            'Keyakinan bahwa perbaikan hari ini tidak merusak bagian lain',
          ],
        ],
      ),
      p(
        'Perhatikan bahwa kegiatan pertama terjadi sebelum ada kode yang bisa dicoba. Tester yang baik sudah bekerja sejak requirement masih berupa tulisan, karena kesalahan yang ditemukan di tulisan jauh lebih murah diperbaiki daripada kesalahan yang sudah menjadi kode.',
      ),

      h2('Keterampilan yang dibutuhkan'),
      p(
        'Kabar baiknya, kamu tidak perlu bisa memprogram untuk memulai kategori ini. Silabus ISTQB menyebut beberapa keterampilan umum yang paling berpengaruh pada pekerjaan tester, dan sebagian besar justru bukan keterampilan teknis.',
      ),
      ul(
        '**Pengetahuan testing**, misalnya teknik merancang test case yang dibahas di Bab 2, supaya testing lebih efektif.',
        '**Teliti dan rasa ingin tahu**, karena bug yang paling mahal biasanya bersembunyi di tempat yang tidak dicoba siapa pun.',
        '**Komunikasi yang baik**, karena tester sering menjadi pembawa kabar buruk, dan cara menyampaikannya menentukan apakah kabar itu didengar.',
        '**Berpikir analitis dan kritis**, untuk menebak di mana aplikasi paling mungkin salah.',
        '**Pengetahuan teknis**, misalnya membaca HTTP dan menjalankan perintah di terminal, supaya testing lebih cepat. Bab 3 mengajarkannya dari nol.',
        '**Pengetahuan bidang usaha**, misalnya memahami cara kerja diskon di toko, supaya bisa bicara dengan bahasa pemilik usaha.',
      ),
      callout(
        'info',
        'Tester sering menjadi pembawa kabar buruk',
        'Silabus ISTQB menyebutnya terang-terangan. Hasil testing mudah dianggap kritik terhadap produk dan terhadap orang yang membuatnya. Karena itu laporan disampaikan sebagai fakta tentang perilaku aplikasi, bukan penilaian tentang developernya. "Pendaftaran dengan umur 17 ditolak" jauh lebih mudah diterima daripada "kamu lupa mengecek batas umur".',
      ),

      h2('Rangkuman'),
      ul(
        'QA Engineer memastikan software bekerja sebelum sampai ke pengguna, dan hasil akhirnya adalah informasi untuk mengambil keputusan, bukan sekadar daftar bug.',
        'Testing mencakup memeriksa dokumen requirement, bukan hanya menjalankan aplikasi.',
        'Testing menemukan kegagalan, debugging mencari penyebabnya di kode. Tester kemudian memastikan perbaikannya berhasil dan tidak merusak bagian lain.',
        'QA berfokus mencegah lewat proses, testing berfokus memeriksa produk. Jabatan QA Engineer biasanya mengerjakan keduanya.',
        'Keterampilan terpenting di awal adalah ketelitian, rasa ingin tahu, dan komunikasi. Pengetahuan teknis diajarkan sambil jalan di kategori ini.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Berikut sepuluh menit pertama seorang QA Engineer bernama Rina saat menerima Kedai Buku versi baru untuk diuji. Aplikasinya berjalan di komputernya sendiri di alamat `localhost:3000`. Rina memakai `curl`, program kecil yang mengirim permintaan ke server lalu mencetak balasannya. Kamu akan belajar memakainya di Bab 3, jadi untuk sekarang cukup baca hasilnya.',
      ),
      p(
        'Langkah pertama Rina bukan mencari bug, melainkan memastikan ia menguji versi yang benar. Laporan bug tanpa nomor versi sering membuat developer mencari di kode yang salah.',
      ),
      code(
        'bash',
        `
        $ curl -s http://localhost:3000/api/versi
        {"versi":"1.4.2"}
        `,
      ),
      p(
        'Langkah kedua, ia memeriksa bahwa fungsi paling dasar hidup, yaitu daftar buku. Kalau bagian sesederhana ini saja gagal, tidak ada gunanya menguji fitur lain dulu.',
      ),
      code(
        'bash',
        `
        $ curl -s http://localhost:3000/api/buku
        [{"id":1,"judul":"Belajar SQL dari Nol","harga":85000,"stok":5},{"id":2,"judul":"Dasar Pengujian Perangkat Lunak","harga":120000,"stok":3},{"id":3,"judul":"Kumpulan Cerpen Senja","harga":45000,"stok":10},{"id":4,"judul":"Atlas Nusantara","harga":150000,"stok":2},{"id":5,"judul":"Resep Masakan Rumahan","harga":60000,"stok":0}]
        `,
        {
          caption:
            'Balasannya satu baris panjang dalam format JSON. Lima buku, dan satu di antaranya stoknya nol.',
        },
      ),
      p(
        'Langkah ketiga, Rina membaca requirement pendaftaran yang berbunyi "umur pengguna minimal 17 tahun". Ia langsung mencoba angka tepat di batas itu, lalu satu angka di atasnya sebagai pembanding.',
      ),
      code(
        'bash',
        `
        $ curl -s -X POST http://localhost:3000/api/daftar -H 'Content-Type: application/json' -d '{"nama":"Citra","email":"citra@contoh.id","umur":17,"password":"rahasia123"}'
        {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}

        $ curl -s -X POST http://localhost:3000/api/daftar -H 'Content-Type: application/json' -d '{"nama":"Citra","email":"citra@contoh.id","umur":18,"password":"rahasia123"}'
        {"id":3,"nama":"Citra","email":"citra@contoh.id"}
        `,
      ),
      p(
        'Dalam sepuluh menit, Rina sudah melakukan tiga hal yang berbeda tujuannya. Memeriksa versi memastikan informasinya nanti bisa dipercaya. Memeriksa daftar buku membangun keyakinan bahwa build ini layak diuji lebih jauh. Mencoba umur 17 memancing kegagalan dan menemukan bug pertama. Perhatikan juga bahwa ia tidak mencoba umur 25 seperti developer di awal sub-bab. Pilihan angka 17 dan 18 bukan kebetulan, dan alasannya dibahas tuntas di Bab 2.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Di hari pertama, kamu akan melihat banyak pesan error. Keterampilan pertama yang perlu dilatih adalah membedakan pesan yang **memang seharusnya muncul** dari pesan yang menandakan bug. Keempat pesan di bawah didapat dari Kedai Buku yang sama, dan hanya satu di antaranya bug.',
      ),
      code(
        'text',
        `
        {"error":"Perlu masuk dulu"}
        {"error":"Rute tidak ditemukan"}
        curl: (7) Failed to connect to localhost port 3001 after 0 ms: Couldn't connect to server
        {"error":"Data tidak valid","masalah":["umur harus 17 sampai 100 tahun"]}
        `,
      ),
      p(
        'Pesan pertama muncul saat Rina meminta data pesanan tanpa login lebih dulu. Itu perilaku yang benar, karena data pesanan memang tidak boleh dilihat orang yang belum masuk. Pesan kedua muncul karena ia salah ketik alamat menjadi `/api/bukuu` dengan dua huruf u. Itu kesalahan Rina sendiri, bukan bug aplikasi. Pesan ketiga datang dari `curl`, bukan dari Kedai Buku, karena Rina menulis port 3001 sedangkan aplikasinya berjalan di port 3000. Tidak ada server yang menunggu di sana.',
      ),
      p(
        'Hanya pesan keempat yang bug. Ia muncul untuk data yang menurut requirement sah, dan isinya bahkan bertentangan dengan tindakannya sendiri. Pesannya bilang 17 boleh, tetapi aplikasinya menolak 17. Tester yang melaporkan keempat pesan itu sebagai bug akan cepat kehilangan kepercayaan developer, sedangkan tester yang tahu mana yang benar-benar bug akan didengarkan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Perlu masuk dulu`',
            'Meminta data pesanan tanpa login. Ini perilaku yang benar',
            'Bukan bug. Login dulu, lalu ulangi permintaannya',
          ],
          [
            '`Rute tidak ditemukan`',
            'Alamat yang diketik salah, misalnya `/api/bukuu`',
            'Bukan bug aplikasi. Periksa ejaan alamatnya',
          ],
          [
            '`curl: (7) Failed to connect`',
            'Tidak ada server di port itu, karena port-nya salah atau server belum dinyalakan',
            'Bukan bug aplikasi. Pastikan server menyala dan port-nya sama',
          ],
          [
            '`umur harus 17 sampai 100 tahun` untuk umur 17',
            'Aplikasi menolak data yang sah menurut requirement',
            'Ini bug. Catat langkah dan datanya, lalu laporkan ke developer',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kebanyakan kesalahan tester pemula bukan soal teknik, melainkan soal cara memandang pekerjaannya sendiri.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menguji dengan data yang paling nyaman, misalnya umur sendiri',
            'Data itu kan juga data yang sah',
            'Data yang nyaman hampir selalu berhasil. Bug bersembunyi di batas aturan dan di data yang aneh',
          ],
          [
            'Melaporkan setiap pesan error sebagai bug',
            'Ada tulisan error, berarti ada yang salah',
            'Banyak pesan error adalah perilaku yang benar. Bandingkan dulu dengan requirement',
          ],
          [
            'Mulai menguji tanpa mencatat versi aplikasinya',
            'Aplikasinya kan cuma satu',
            'Developer bisa mencari bug di versi yang salah, dan perbaikannya tidak bisa dipastikan',
          ],
          [
            'Menunggu aplikasi selesai dibuat baru mulai bekerja',
            'Belum ada yang bisa dites',
            'Requirement sudah bisa diperiksa. Kesalahan di tulisan jauh lebih murah diperbaiki',
          ],
          [
            'Menulis laporan yang menyalahkan developer',
            'Bug-nya memang dari kode dia',
            'Laporan dibaca sebagai serangan dan perbaikannya tertunda. Tulis perilakunya, bukan orangnya',
          ],
          [
            'Menganggap tugas selesai begitu bug dilaporkan',
            'Laporannya sudah terkirim',
            'Bug baru selesai setelah perbaikannya dicoba ulang dan bagian sekitarnya tidak ikut rusak',
          ],
        ],
      ),
      p(
        'Baris pertama paling merugikan, karena kesalahannya tidak terlihat sama sekali. Tester yang selalu memakai data nyaman akan melaporkan "semua lulus" dengan jujur, dan aplikasinya tetap rusak untuk pelajar berumur 17 tahun. Biasakan bertanya "nilai apa yang paling mungkin membuat aturan ini salah" sebelum memilih data uji.',
      ),
      callout(
        'tip',
        'Satu pertanyaan untuk setiap aturan',
        'Setiap kali membaca aturan yang memuat angka, seperti minimal, maksimal, atau paling sedikit, tuliskan angka tepat di batasnya dan satu angka di luar batasnya. Dua angka itu saja sudah cukup untuk menemukan bug umur 17 di Kedai Buku.',
      ),

      references(
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Halaman resmi silabus yang menjadi dasar istilah di kategori ini, termasuk tujuan testing dan keterampilan tester',
        },
        {
          label: 'quality assurance',
          href: 'https://glossary.istqb.org/en_US/term/quality-assurance',
          source: 'ISTQB Glossary',
          note: 'Definisi resmi QA',
        },
        {
          label: 'quality control',
          href: 'https://glossary.istqb.org/en_US/term/quality-control',
          source: 'ISTQB Glossary',
          note: 'Definisi resmi QC, pasangan dari QA',
        },
        {
          label: 'test case',
          href: 'https://glossary.istqb.org/en_US/term/test-case',
          source: 'ISTQB Glossary',
        },
      ),
    ],
  ),
  written(
    'error-defect-failure',
    'Error, Defect, dan Failure',
    12,
    'Tiga kata yang terdengar sama tetapi menunjuk tiga hal berbeda, dan kenapa tester harus memakainya dengan tepat.',
    [
      p(
        'Kembali ke bug umur 17 di Kedai Buku. Kalau kamu bertanya ke tiga orang di tim apa masalahnya, kamu akan mendapat tiga jawaban yang semuanya benar. Developer akan bilang "saya salah baca aturannya". Orang yang membuka kodenya akan bilang "tanda pembandingnya salah di baris 94". Pelajar yang mendaftar akan bilang "saya ditolak padahal umur saya cukup".',
      ),
      p(
        'Ketiganya membicarakan bug yang sama, tetapi menunjuk tiga hal yang berbeda, yaitu sebuah tindakan manusia, sebuah cacat di dalam kode, dan sebuah kejadian yang dialami pengguna. Silabus ISTQB memberi nama berbeda untuk masing-masing. Membedakannya terdengar seperti urusan istilah saja, tetapi pembedaan inilah yang menentukan apa yang ditulis tester di laporannya, apa yang dicari developer, dan apa yang diperbaiki tim supaya bug serupa tidak terulang.',
      ),

      terms(
        {
          term: 'error (mistake)',
          meaning:
            'Tindakan manusia yang menghasilkan cacat, dibaca "eror". Glosarium ISTQB mendefinisikannya sebagai tindakan manusia yang menghasilkan defect. Contohnya developer Kedai Buku membaca "minimal 17" lalu menuliskannya sebagai "harus lebih dari 17". Perhatikan bahwa dalam istilah ISTQB, error adalah perbuatan orang, bukan pesan merah di layar. Pesan merah di layar adalah tanda sebuah failure.',
        },
        {
          term: 'defect (fault, bug)',
          meaning:
            'Cacat di dalam sebuah produk kerja yang membuatnya tidak memenuhi requirement, dibaca "difek". Produk kerja di sini bisa berupa kode, dokumen requirement, atau test script. Contohnya baris `umur <= 17` di file `kedai.mjs`. Silabus ISTQB menyebut fault dan bug sebagai nama lain untuk hal yang sama.',
        },
        {
          term: 'failure',
          meaning:
            'Kejadian ketika sebuah sistem tidak melakukan apa yang seharusnya, atau melakukan sesuatu yang seharusnya tidak, dibaca "feilyur". Contohnya Citra yang berumur 17 ditolak saat mendaftar. Failure adalah satu-satunya dari ketiganya yang bisa dilihat langsung tanpa membaca kode, sehingga failure yang paling sering diamati tester.',
        },
        {
          term: 'root cause',
          meaning:
            'Alasan paling dasar kenapa sebuah masalah terjadi, dibaca "rut koz". Kalau root cause-nya dihilangkan, masalah sejenis berkurang atau tidak muncul lagi. Contohnya, kalau developer salah membaca aturan karena dokumen requirement lama masih beredar dan menulis "di atas 17 tahun", maka root cause-nya adalah dokumen lama yang tidak ditarik, bukan sekadar developer yang kurang teliti.',
        },
        {
          term: 'root cause analysis',
          meaning:
            'Kegiatan menelusuri sebuah failure atau defect sampai ke root cause-nya, biasanya dengan bertanya "kenapa" berulang kali. Hasilnya bukan perbaikan satu bug, melainkan perubahan cara kerja yang mencegah bug sejenis. Ini wilayah quality assurance yang dibahas di sub-bab 1.1.',
        },
        {
          term: 'work product (produk kerja)',
          meaning:
            'Apa saja yang dihasilkan selama membuat software, bukan hanya kodenya. Dokumen requirement, desain tampilan, test case, dan file konfigurasi build semuanya produk kerja. Istilah ini penting karena defect bisa berada di produk kerja mana pun, termasuk di dokumen requirement yang belum pernah dijalankan.',
        },
        {
          term: 'anomaly',
          meaning:
            'Kondisi apa pun yang menyimpang dari yang diharapkan, sebelum dipastikan penyebabnya, dibaca "anomali". Saat tester melihat sesuatu yang aneh, ia belum tahu apakah itu bug aplikasi, kesalahan data uji, atau masalah environment. Menyebutnya anomali dulu membuat tester tetap jujur sampai penyebabnya diperiksa.',
        },
      ),

      h2('Satu bug, empat lapis'),
      p(
        'Silabus ISTQB menggambarkan rantainya begini. Manusia melakukan error, error itu menghasilkan defect, dan defect yang dijalankan bisa menyebabkan failure. Di belakang error masih ada root cause, yaitu keadaan yang membuat error itu terjadi. Tabel di bawah memetakan keempatnya pada bug umur 17.',
      ),
      table(
        ['Lapis', 'Artinya', 'Pada bug umur 17', 'Siapa yang biasanya menemukannya'],
        [
          [
            'Root cause',
            'Keadaan yang memicu kesalahan manusia',
            'Draf requirement lama berbunyi "di atas 17 tahun" masih tersimpan di folder tim',
            'Tim, lewat root cause analysis',
          ],
          [
            'Error',
            'Tindakan manusia yang keliru',
            'Developer menulis validasi berdasarkan draf lama',
            'Developer sendiri, sering baru disadari belakangan',
          ],
          [
            'Defect',
            'Cacat yang tertinggal di produk kerja',
            'Baris `umur <= 17` di `kedai.mjs`',
            'Developer saat debugging, atau reviewer saat membaca kode',
          ],
          [
            'Failure',
            'Kejadian yang dialami pengguna',
            'Citra berumur 17 ditolak dengan pesan "umur harus 17 sampai 100 tahun"',
            'Tester, atau pengguna kalau tester tidak menemukannya lebih dulu',
          ],
        ],
      ),
      p(
        'Cerita root cause di baris pertama adalah contoh yang dibuat untuk materi ini, karena Kedai Buku adalah aplikasi latihan. Polanya sendiri sangat umum di tim sungguhan. Yang perlu diingat, memperbaiki baris 94 hanya menutup satu defect. Selama draf lama itu masih beredar, developer lain bisa melakukan error yang sama di fitur lain.',
      ),

      h2('Defect tidak selalu menjadi failure'),
      p(
        'Ini bagian yang paling sering mengejutkan pemula. Silabus ISTQB menyebut ada defect yang selalu menimbulkan failure begitu dijalankan, ada yang hanya menimbulkan failure dalam keadaan tertentu, dan ada yang tidak pernah menimbulkan failure sama sekali.',
      ),
      p(
        'Kedai Buku punya contoh yang bagus untuk jenis kedua. Server memeriksa stok untuk setiap baris pesanan secara terpisah. Kalau satu pesanan memuat buku yang sama di dua baris, misalnya dua baris Atlas Nusantara masing-masing berjumlah 2, setiap baris lolos pemeriksaan karena 2 tidak melebihi stok 2. Totalnya 4 buku keluar dari gudang yang hanya berisi 2.',
      ),
      p(
        'Masalahnya, halaman web Kedai Buku tidak pernah membuat pesanan seperti itu. Tombol Tambah yang diklik dua kali pada buku yang sama tidak membuat baris baru, melainkan menaikkan jumlah di baris yang sudah ada menjadi 2. Diuji lewat browser dengan cara apa pun, defect ini tidak akan pernah menjadi failure. Ia baru muncul kalau seseorang mengirim permintaan langsung ke server, dan itu bisa dilakukan siapa saja dengan `curl`, seperti yang terlihat di studi kasus sub-bab ini.',
      ),
      callout(
        'warning',
        'Tidak terlihat bukan berarti tidak ada',
        'Defect yang belum pernah menimbulkan failure tetap defect. Ia menunggu keadaan yang tepat, misalnya aplikasi mobile baru yang mengirim pesanan dengan bentuk berbeda dari halaman web. Itulah salah satu alasan tester tidak cukup menguji lewat tampilan saja.',
      ),

      h2('Defect juga bisa ada di dokumen'),
      p(
        'Karena defect didefinisikan sebagai cacat di produk kerja, ia bisa ada sebelum satu baris kode pun ditulis. Dokumen requirement Kedai Buku punya aturan "ongkos kirim gratis untuk belanja minimal Rp150.000". Kalimat itu tidak menyebut apakah yang dihitung belanja sebelum atau sesudah potongan diskon.',
      ),
      p(
        'Pembeli dengan belanja Rp160.000 yang memakai kode diskon 10 persen akan membayar Rp144.000 sesudah potongan. Menurut satu tafsiran ia mendapat gratis ongkir, menurut tafsiran lain tidak. Dua developer bisa menulis dua kode berbeda, keduanya merasa benar, dan keduanya bisa dibela dengan kalimat yang sama. Kekaburan seperti ini adalah defect di dokumen. Menemukannya saat masih berupa tulisan jauh lebih murah daripada menemukannya lewat keluhan pembeli, dan caranya dibahas di sub-bab 1.7.',
      ),

      h2('Failure yang bukan karena defect'),
      p(
        'Kebalikannya juga terjadi. Silabus ISTQB menyebut failure bisa disebabkan keadaan lingkungan, bukan hanya oleh defect. Contoh yang ditulis di silabus cukup ekstrem, yaitu radiasi yang merusak perangkat. Di pekerjaan sehari-hari contohnya jauh lebih biasa, seperti server yang kehabisan ruang disk, koneksi database yang terputus, atau aplikasi yang belum dinyalakan saat diuji.',
      ),
      p(
        'Bagi tester, pelajaran pentingnya adalah tidak buru-buru menyimpulkan. Pesan `curl: (7) Failed to connect` yang kamu lihat di sub-bab 1.1 adalah sebuah kegagalan, tetapi tidak ada defect di kode Kedai Buku yang menyebabkannya. Sebelum menulis laporan bug, pastikan dulu bahwa environment-nya sehat. Itulah kenapa kata anomali berguna. Sebut dulu yang kamu lihat sebagai anomali, lalu periksa penyebabnya.',
      ),

      h2('Kenapa pembedaan ini penting bagi tester'),
      p(
        'Tester hampir selalu mengamati failure, bukan defect. Ia melihat Citra ditolak, bukan melihat baris 94. Karena itu laporan yang baik ditulis dalam bahasa failure, yaitu apa yang dilakukan, apa yang diharapkan, dan apa yang terjadi. Menebak lokasi defect di laporan boleh saja kalau kamu yakin, tetapi tebakan yang salah justru menyesatkan developer ke tempat yang keliru.',
      ),
      table(
        ['Kalimat di laporan', 'Masalahnya'],
        [
          ['"Validasi umur salah"', 'Terlalu umum. Salah bagaimana, untuk nilai berapa?'],
          [
            '"Bug di baris 94 kedai.mjs"',
            'Menebak defect. Kalau tebakannya keliru, developer membuang waktu di baris yang salah',
          ],
          [
            '"Pendaftaran dengan umur 17 ditolak dengan pesan umur harus 17 sampai 100 tahun. Requirement R1.3 menyebut minimal 17, sehingga 17 seharusnya diterima"',
            'Tidak ada. Ini menggambarkan failure lengkap dengan expected result dan sumbernya',
          ],
        ],
      ),

      h2('Rangkuman'),
      ul(
        'Error adalah tindakan manusia yang keliru, defect adalah cacat yang tertinggal di produk kerja, dan failure adalah kejadian yang dialami pengguna.',
        'Root cause adalah keadaan di belakang error. Memperbaikinya mencegah bug sejenis, bukan hanya satu bug.',
        'Tidak setiap defect menjadi failure. Ada yang hanya muncul dalam keadaan tertentu, seperti bug stok Kedai Buku yang tidak bisa dipicu lewat halaman web.',
        'Defect bisa ada di dokumen requirement sebelum ada kode.',
        'Tidak setiap failure berasal dari defect. Periksa environment sebelum melaporkan.',
        'Laporan tester ditulis dalam bahasa failure, karena failure itulah yang benar-benar diamati.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina mencurigai pemeriksaan stok di Kedai Buku setelah membaca requirement "jumlah buku yang dipesan tidak boleh melebihi stok". Ia mencobanya dulu dengan cara yang paling wajar, yaitu memesan 3 Atlas Nusantara padahal stoknya 2. Variabel `$TOKEN` berisi kode login Ayu yang didapat dari langkah login. Cara mendapatkannya dibahas di Bab 3.',
      ),
      code(
        'bash',
        `
        $ curl -s -X POST http://localhost:3000/api/pesanan -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"item":[{"bukuId":4,"jumlah":3}]}'
        {"error":"Stok \\"Atlas Nusantara\\" tinggal 2"}
        `,
      ),
      p(
        'Pemeriksaan stok ternyata ada dan bekerja untuk kasus wajar. Banyak tester berhenti di sini. Rina tidak, karena ia bertanya bagaimana kalau buku yang sama dikirim dalam dua baris terpisah.',
      ),
      code(
        'bash',
        `
        $ curl -s -X POST http://localhost:3000/api/pesanan -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"item":[{"bukuId":4,"jumlah":2},{"bukuId":4,"jumlah":2}]}'
        {"id":2,"subtotal":600000,"potongan":0,"ongkir":0,"total":600000,"status":"dibuat"}

        $ node periksa.mjs "SELECT id, judul, stok FROM buku WHERE id = 4"
        id | judul           | stok
        ---+-----------------+-----
        4  | Atlas Nusantara | -2
        (1 baris)
        `,
        {
          caption:
            'periksa.mjs adalah skrip kecil yang membaca isi database Kedai Buku. Kamu akan memakainya di Bab 3.',
        },
      ),
      p(
        'Pesanan berisi 4 buku diterima, dan stok di database menjadi minus 2. Inilah failure-nya. Lalu Rina mencoba hal yang sama lewat halaman web, mengeklik Tambah dua kali pada Atlas Nusantara. Keranjangnya hanya berisi satu baris dengan jumlah 2, sehingga lewat halaman web failure ini tidak bisa dipicu.',
      ),
      p(
        'Di laporannya, Rina menulis failure yang ia lihat, langkah persisnya, dan catatan bahwa failure ini hanya bisa dipicu lewat API. Catatan terakhir itu penting. Tanpanya, developer yang mencoba lewat browser akan menyimpulkan "tidak bisa direproduksi" lalu menutup laporannya.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kata error di judul bagian ini dipakai dalam arti sehari-hari, yaitu pesan yang muncul di layar. Dalam istilah ISTQB, pesan seperti ini adalah tanda sebuah failure atau perilaku yang benar. Dua pesan berikut dari Kedai Buku memperlihatkan bedanya.',
      ),
      code(
        'text',
        `
        {"error":"Stok \\"Atlas Nusantara\\" tinggal 2"}
        {"error":"Terjadi kesalahan di server","detail":"SyntaxError: Expected double-quoted property name in JSON at position 16 (line 1 column 17)\\n    at JSON.parse (<anonymous>)\\n    at bacaJson (file:///home/ayu/kedai-buku/kedai.mjs:77:34)\\n    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)\\n    at async Server.<anonymous> (file:///home/ayu/kedai-buku/kedai.mjs:205:57)"}
        `,
      ),
      p(
        'Pesan pertama adalah perilaku yang benar. Aplikasi menolak pesanan yang melebihi stok, dan memberi tahu alasannya dengan bahasa yang bisa dipahami pembeli. Tanda garis miring terbalik sebelum tanda kutip hanyalah cara JSON menulis tanda kutip di dalam teks.',
      ),
      p(
        'Pesan kedua muncul karena Rina sengaja mengirim data yang terpotong, yaitu `{"nama":"Rusak",` tanpa penutup. Data rusak itu sendiri bukan defect, karena pengguna atau program lain memang bisa mengirim apa saja. Defect-nya ada pada cara server menanganinya. Server menjawab dengan kode 500, artinya "kesalahan di server", padahal kesalahannya ada pada data kiriman. Server juga membocorkan stack trace beserta lokasi file di komputernya kepada siapa pun yang mengirim data rusak. Satu pesan, dua temuan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Stok "Atlas Nusantara" tinggal 2`',
            'Pesanan melebihi stok dalam satu baris. Ini perilaku yang benar',
            'Bukan bug. Kurangi jumlahnya',
          ],
          [
            '`Terjadi kesalahan di server` dengan `detail` berisi `SyntaxError`',
            'Data kiriman bukan JSON yang utuh, dan server tidak menanganinya',
            'Laporkan dua hal. Server seharusnya menolak dengan kode 400, dan tidak pernah mengirim stack trace ke klien',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Tiga istilah ini sering tertukar, dan akibatnya terasa langsung di laporan bug.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyebut setiap pesan merah sebagai error dalam arti kesalahan aplikasi',
            'Tulisannya memang error',
            'Banyak pesan error adalah perilaku yang benar, seperti penolakan stok yang tidak cukup',
          ],
          [
            'Menulis lokasi defect di laporan tanpa yakin',
            'Kelihatan lebih membantu developer',
            'Tebakan yang keliru menyesatkan developer ke tempat yang salah. Tulis failure-nya',
          ],
          [
            'Menganggap defect yang tidak muncul di browser bukan masalah',
            'Pengguna kan pakai browser',
            'API bisa dipanggil langsung oleh siapa saja. Bug stok Kedai Buku hanya muncul lewat API',
          ],
          [
            'Langsung melaporkan bug saat aplikasi tidak bisa dihubungi',
            'Aplikasinya gagal merespons',
            'Bisa jadi server belum menyala. Pastikan environment sehat sebelum menulis laporan',
          ],
          [
            'Berhenti setelah satu skenario wajar berhasil',
            'Pemeriksaan stoknya terbukti ada',
            'Pemeriksaan yang ada belum tentu lengkap. Bug stok baru muncul pada skenario kedua',
          ],
        ],
      ),
      p(
        'Baris kelima adalah kebiasaan yang paling membedakan tester berpengalaman. Begitu sebuah pemeriksaan terbukti ada, pertanyaan berikutnya adalah keadaan apa yang mungkin terlewat oleh pemeriksaan itu. Bab 2 mengajarkan cara mencari keadaan seperti itu dengan sistematis, bukan dengan firasat.',
      ),
      callout(
        'tip',
        'Tulis yang kamu lihat, bukan yang kamu duga',
        'Saat menulis laporan, mulai dari tiga hal yang pasti, yaitu langkah yang dilakukan, hasil yang diharapkan beserta sumbernya, dan hasil yang benar-benar muncul. Dugaan penyebab boleh ditambahkan di akhir dengan kata "kemungkinan", supaya jelas mana fakta dan mana tebakan.',
      ),

      references(
        {
          label: 'error',
          href: 'https://glossary.istqb.org/en_US/term/error',
          source: 'ISTQB Glossary',
          note: 'Definisi resmi error sebagai tindakan manusia',
        },
        {
          label: 'defect',
          href: 'https://glossary.istqb.org/en_US/term/defect',
          source: 'ISTQB Glossary',
        },
        {
          label: 'failure',
          href: 'https://glossary.istqb.org/en_US/term/failure',
          source: 'ISTQB Glossary',
        },
        {
          label: 'root cause',
          href: 'https://glossary.istqb.org/en_US/term/root-cause',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 1.2.3 silabusnya membahas hubungan error, defect, failure, dan root cause',
        },
      ),
    ],
  ),
  written(
    'tujuh-prinsip-testing',
    'Tujuh Prinsip Testing',
    14,
    'Tujuh aturan umum yang berlaku untuk testing apa pun, masing-masing diperagakan pada Kedai Buku.',
    [
      p(
        'Seorang developer berkata dengan bangga, "Fitur pendaftaran sudah saya tes tiga kali, semuanya lulus, jadi aman." Ia tidak berbohong. Ia benar-benar menjalankan tiga percobaan dan ketiganya berhasil. Tetapi kalimat "jadi aman" di ujungnya adalah kesimpulan yang tidak bisa ditarik dari tiga percobaan itu, dan di Kedai Buku kesimpulan itu terbukti salah.',
      ),
      p(
        'Kesalahan berpikir seperti ini sangat umum, sampai-sampai para ahli testing merumuskan sejumlah prinsip untuk mencegahnya. Silabus ISTQB memilih tujuh prinsip yang berlaku untuk testing apa pun, entah yang diuji aplikasi toko buku, aplikasi bank, atau game. Sub-bab ini membahas ketujuhnya satu per satu, dan sebisa mungkin memperagakannya dengan menjalankan Kedai Buku sungguhan, bukan hanya menjelaskannya.',
      ),

      terms(
        {
          term: 'exhaustive testing',
          meaning:
            'Menguji seluruh kemungkinan masukan dan keadaan tanpa terkecuali, dibaca "egzostif testing". Untuk aplikasi nyata hal ini mustahil, karena jumlah kemungkinannya bisa ratusan ribu bahkan tak terhingga. Formulir pesanan Kedai Buku saja sudah punya 483.153 kombinasi masukan, seperti yang dihitung di sub-bab ini.',
        },
        {
          term: 'risk-based testing',
          meaning:
            'Cara memilih apa yang diuji lebih dulu dan lebih dalam berdasarkan risiko, yaitu seberapa mungkin sesuatu rusak dan seberapa parah akibatnya kalau rusak. Contohnya, perhitungan total harga di Kedai Buku diuji lebih teliti daripada teks di kaki halaman, karena salah hitung uang jauh lebih merugikan. Dibahas tuntas di Bab 4.',
        },
        {
          term: 'Pareto principle',
          meaning:
            'Pola yang sering ditemui bahwa sebagian kecil penyebab menghasilkan sebagian besar akibat, dibaca "pareto". Dalam testing, sebagian kecil bagian aplikasi biasanya memuat sebagian besar defect. Angka yang sering dikutip adalah 80 dan 20, tetapi angka itu hanya gambaran polanya, bukan hukum yang pasti.',
        },
        {
          term: 'regression test',
          meaning:
            'Test yang dijalankan ulang setelah ada perubahan, untuk memastikan bagian yang tadinya bekerja tidak ikut rusak. Dibaca "rigresyen tes". Karena dijalankan berulang kali dengan cara yang sama, test jenis inilah yang paling terkena prinsip kelima, test yang diulang terus kehilangan dayanya untuk menemukan bug baru.',
        },
        {
          term: 'verification',
          meaning:
            'Memeriksa apakah produk sesuai dengan spesifikasinya, dibaca "verifikeisyen". Pertanyaannya, apakah kita membangun produk dengan benar. Contohnya memeriksa bahwa umur 17 diterima karena requirement berkata minimal 17.',
        },
        {
          term: 'validation',
          meaning:
            'Memeriksa apakah produk benar-benar memenuhi kebutuhan pengguna di dunia nyata, dibaca "validasyen". Pertanyaannya, apakah kita membangun produk yang benar. Sebuah aplikasi bisa lulus seluruh verifikasi tetapi gagal validasi, misalnya semua requirement terpenuhi tetapi pembeli tetap kebingungan menemukan tombol pesan.',
        },
        {
          term: 'fallacy',
          meaning:
            'Kekeliruan dalam menarik kesimpulan, dibaca "felasi". Prinsip ketujuh memakai kata ini, *absence-of-defects fallacy*, untuk menyebut anggapan keliru bahwa software tanpa defect pasti berhasil.',
        },
      ),

      h2('1. Testing menunjukkan adanya defect, bukan ketiadaannya'),
      p(
        'Testing bisa membuktikan bahwa sebuah defect ada, tetapi tidak bisa membuktikan bahwa tidak ada defect sama sekali. Kalau satu test gagal, kamu tahu pasti ada masalah. Kalau seratus test lulus, kamu hanya tahu seratus keadaan itu bekerja. Keadaan ke seratus satu tetap belum diketahui.',
      ),
      p(
        'Developer di awal sub-bab ini menguji tiga umur, yaitu 18, 30, dan 60, lewat skrip kecil bernama `uji-umur.sh`. Kode `201` adalah cara server berkata "berhasil dibuat".',
      ),
      code(
        'bash',
        `
        $ bash uji-umur.sh
        umur 18 -> 201
        umur 30 -> 201
        umur 60 -> 201
        `,
      ),
      p(
        'Tiga dari tiga lulus. Hasil ini benar, tetapi yang dibuktikannya hanya bahwa umur 18, 30, dan 60 bekerja. Ia tidak membuktikan apa pun tentang umur 17. Kalimat yang jujur adalah "tiga umur yang saya coba diterima", bukan "pendaftaran sudah aman".',
      ),

      h2('2. Exhaustive testing mustahil'),
      p(
        'Menguji semua kemungkinan hanya bisa dilakukan untuk hal yang sangat sederhana. Ambil formulir pesanan Kedai Buku sebagai contoh. Ada lima judul buku. Tiap judul bisa dipesan 0 sampai 10, artinya 11 kemungkinan per judul, dan angka 0 berarti judul itu tidak dibeli. Kode diskon punya tiga keadaan, yaitu kosong, HEMAT10, atau kode lain yang tidak dikenal.',
      ),
      code(
        'bash',
        `
        $ node -e "console.log(11 ** 5 * 3)"
        483153
        $ node -e "console.log(Math.round(11 ** 5 * 3 / 60 / 24))"
        336
        `,
        {
          caption:
            'Tanda ** di JavaScript berarti pangkat. Perintah kedua menghitung lamanya kalau satu kombinasi diuji dalam satu menit.',
        },
      ),
      p(
        'Hasilnya 483.153 kombinasi. Kalau setiap kombinasi diuji dalam satu menit tanpa istirahat, butuh 336 hari. Itu pun belum menghitung jumlah negatif, jumlah pecahan, status login, urutan klik, jenis browser, dan seterusnya. Karena itu tester tidak berusaha menguji semuanya. Ia memakai teknik untuk memilih sedikit kombinasi yang paling mungkin menemukan bug, dan Bab 2 seluruhnya membahas teknik itu.',
      ),

      h2('3. Testing lebih awal menghemat waktu dan biaya'),
      p(
        'Defect yang ditemukan lebih awal tidak sempat melahirkan defect lain di produk kerja berikutnya. Aturan gratis ongkir Kedai Buku yang kabur, yang kamu kenal di sub-bab 1.2, adalah contohnya. Kalau ditemukan saat requirement masih berupa tulisan, biayanya satu pertanyaan ke pemilik toko dan satu kalimat yang diperjelas.',
      ),
      p(
        'Kalau baru ditemukan setelah rilis, biayanya jauh berlipat. Developer harus mengubah kode, tester harus menguji ulang, layanan pelanggan harus menjawab pembeli yang merasa dirugikan, dan pemilik toko harus memutuskan apakah pesanan yang terlanjur dibuat dengan aturan lama perlu diganti rugi. Silabus ISTQB menyarankan static testing, yaitu memeriksa dokumen dan kode tanpa menjalankannya, dan dynamic testing dimulai sedini mungkin. Sub-bab 1.4 membahas bentuk nyatanya.',
      ),

      h2('4. Defect cenderung berkumpul'),
      p(
        'Sebagian kecil bagian aplikasi biasanya memuat sebagian besar defect yang ditemukan. Ini salah satu bentuk Pareto principle. Bagian yang paling rumit, paling sering diubah, atau ditulis paling terburu-buru cenderung menjadi sarang bug.',
      ),
      p(
        'Prinsip ini punya akibat praktis yang penting. Begitu kamu menemukan satu bug di sebuah fitur, kemungkinan ada bug lain di dekatnya justru naik, bukan turun. Kalau kamu menemukan bug perhitungan diskon di Kedai Buku, jangan langsung pindah ke fitur lain. Perhitungan ongkir dan pemeriksaan stok yang ditulis di fungsi yang sama layak diperiksa lebih dalam. Setelah menyelesaikan Bab 2 dan Bab 3, coba hitung sendiri di fitur mana bug Kedai Buku paling banyak berkumpul.',
      ),

      h2('5. Test yang diulang terus kehilangan dayanya'),
      p(
        'Dulu prinsip ini dikenal dengan nama *pesticide paradox*, dibaca "pestisaid paradoks", diambil dari pestisida yang makin lama makin tidak mempan karena hama yang tersisa sudah kebal. Silabus ISTQB versi 4 menamainya *tests wear out*, artinya test menjadi aus.',
      ),
      p('Skrip `uji-umur.sh` tadi bisa dijalankan seratus kali dan hasilnya akan selalu sama.'),
      code(
        'bash',
        `
        $ bash uji-umur.sh
        umur 18 -> 201
        umur 30 -> 201
        umur 60 -> 201
        $ bash uji-umur.sh
        umur 18 -> 201
        umur 30 -> 201
        umur 60 -> 201
        `,
      ),
      p(
        'Menjalankannya ulang tidak akan pernah menemukan bug umur 17, karena angka 17 memang tidak ada di dalamnya. Yang menemukan bug adalah test dengan data baru. Ganti daftar umurnya menjadi angka di sekitar batas aturan, dan hasilnya langsung berbeda.',
      ),
      code(
        'bash',
        `
        $ bash uji-umur-batas.sh
        umur 16 -> 422
        umur 17 -> 422
        umur 18 -> 201
        umur 100 -> 201
        umur 101 -> 422
        `,
        {
          caption: 'Kode 422 adalah cara server berkata "data ditolak". Umur 17 seharusnya 201.',
        },
      ),
      p(
        'Silabus juga mengingatkan sisi lainnya. Mengulang test yang sama tetap berguna untuk satu tujuan, yaitu regression test, memastikan bagian yang tadinya bekerja tidak ikut rusak. Jadi test lama tidak dibuang. Ia ditambah, diganti datanya, dan disandingkan dengan test baru.',
      ),

      h2('6. Testing bergantung pada konteks'),
      p(
        'Tidak ada satu cara testing yang cocok untuk semua software. Cara menguji ditentukan oleh apa yang dipertaruhkan.',
      ),
      table(
        ['Software', 'Yang paling dipertaruhkan', 'Akibatnya pada testing'],
        [
          [
            'Kedai Buku, toko kecil',
            'Uang pembeli dan stok barang',
            'Perhitungan harga dan stok diuji paling teliti, tampilan cukup diperiksa secara umum',
          ],
          [
            'Aplikasi perbankan',
            'Uang dalam jumlah besar dan aturan hukum',
            'Dokumentasi test yang rinci, pemeriksaan keamanan yang dalam, dan bukti untuk audit',
          ],
          [
            'Game ponsel',
            'Kesenangan pemain dan kelancaran tampilan',
            'Banyak sesi bermain langsung dan uji di berbagai jenis ponsel',
          ],
          [
            'Prototipe untuk presentasi besok pagi',
            'Kesan pertama calon investor',
            'Cukup jalur utama yang akan diperagakan, dicoba beberapa kali',
          ],
        ],
      ),
      p(
        'Prinsip ini juga yang membuat materi testing tidak bisa dihafal sebagai resep. Kategori ini mengajarkan teknik dan cara berpikir, lalu kamu yang memutuskan seberapa dalam memakainya sesuai software yang sedang diuji.',
      ),

      h2('7. Software tanpa defect belum tentu berhasil'),
      p(
        'Menguji seluruh requirement dan memperbaiki seluruh defect yang ditemukan tetap bisa menghasilkan software yang tidak dipakai orang. Requirement-nya sendiri bisa keliru, atau tidak lengkap, atau tidak menjawab kebutuhan pengguna yang sebenarnya.',
      ),
      p(
        'Bayangkan seluruh requirement Kedai Buku sudah terpenuhi tanpa satu bug pun. Tetapi untuk memesan satu buku, pembeli harus membuat akun, login, mencari buku, menambahkannya ke keranjang, lalu mengisi kode diskon walau tidak punya. Banyak pembeli menyerah di tengah jalan. Secara verification aplikasinya benar, tetapi secara validation ia gagal. Karena itulah silabus ISTQB menegaskan bahwa selain verification, validation juga harus dilakukan, dan sebaik-baiknya melibatkan calon pengguna sungguhan.',
      ),
      callout(
        'info',
        'Tujuh prinsip, bukan tujuh aturan hafalan',
        'Ketujuh prinsip ini berguna sebagai pengingat saat kamu tergoda menarik kesimpulan terlalu cepat. Setiap kali menulis kata "aman", "sudah dites semua", atau "tidak ada bug", periksa lagi prinsip mana yang sedang kamu langgar.',
      ),

      h2('Rangkuman'),
      ul(
        'Test yang lulus hanya membuktikan keadaan yang dicoba bekerja, bukan bahwa tidak ada defect.',
        'Menguji semua kemungkinan mustahil. Formulir pesanan Kedai Buku saja punya 483.153 kombinasi.',
        'Defect yang ditemukan di dokumen jauh lebih murah daripada yang ditemukan setelah rilis.',
        'Defect cenderung berkumpul, sehingga satu bug di sebuah fitur adalah tanda untuk menggali lebih dalam di sana.',
        'Test yang diulang dengan data sama tidak menemukan bug baru, tetapi tetap berguna sebagai regression test.',
        'Cara testing ditentukan oleh apa yang dipertaruhkan software itu.',
        'Lulus verification belum berarti lulus validation. Software tanpa defect tetap bisa gagal memenuhi kebutuhan pengguna.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina diminta memeriksa skrip `uji-umur.sh` milik developer sebelum skrip itu dijadikan pemeriksaan rutin. Isi skripnya seperti ini.',
      ),
      code(
        'bash',
        `
        for umur in 18 30 60; do
          kode=$(curl -s -o /dev/null -w '%{http_code}' -X POST http://localhost:3000/api/daftar \\
            -H 'Content-Type: application/json' \\
            -d "{\\"nama\\":\\"Uji\\",\\"email\\":\\"uji$umur-$RANDOM@contoh.id\\",\\"umur\\":$umur,\\"password\\":\\"rahasia123\\"}")
          echo "umur $umur -> $kode"
        done
        `,
        { filename: 'uji-umur.sh' },
      ),
      p(
        'Kamu belum perlu memahami seluruh baris skrip ini. Yang penting, baris pertama menentukan umur mana saja yang dicoba, dan sisanya mengirim pendaftaran untuk tiap umur lalu mencetak kode balasan server. Bagian `$RANDOM` membuat alamat email yang berbeda di setiap percobaan, supaya pendaftaran tidak ditolak karena email yang sama sudah terdaftar.',
      ),
      p(
        'Rina memeriksa skrip itu dengan kacamata tujuh prinsip. Prinsip pertama mengingatkannya bahwa tiga hasil lulus tidak menjamin apa-apa tentang umur lain. Prinsip kedua mengingatkannya bahwa menguji 1 sampai 100 satu per satu bukan jawabannya. Prinsip kelima mengingatkannya bahwa skrip ini akan terus hijau selamanya tanpa pernah menemukan apa pun. Ia lalu mengusulkan satu perubahan saja, yaitu mengganti daftar umurnya menjadi `16 17 18 100 101`. Lima angka yang dipilih dengan alasan, dan hasilnya langsung menemukan bug yang tidak pernah ditemukan tiga angka acak tadi.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Pada sub-bab ini, pesan yang perlu dibaca dengan teliti justru pesan yang **tidak** muncul. Bandingkan dua keluaran berikut.',
      ),
      code(
        'text',
        `
        umur 18 -> 201
        umur 30 -> 201
        umur 60 -> 201

        umur 16 -> 422
        umur 17 -> 422
        umur 18 -> 201
        umur 100 -> 201
        umur 101 -> 422
        `,
      ),
      p(
        'Keluaran pertama tidak memuat satu pun tanda masalah, dan itulah bahayanya. Ketiadaan pesan error sering dibaca sebagai bukti tidak ada bug, padahal yang terjadi hanyalah tidak ada keadaan bermasalah yang dicoba. Keluaran kedua memuat tiga kode `422`. Dua di antaranya, untuk umur 16 dan 101, adalah penolakan yang benar. Hanya satu, untuk umur 17, yang bug. Kode yang sama bisa berarti benar atau salah, tergantung dibandingkan dengan expected result yang mana.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Semua `201`, tanpa satu pun penolakan',
            'Data uji hanya berisi nilai yang nyaman, tidak ada yang menguji batas',
            'Tambahkan nilai di batas aturan dan di luar batas',
          ],
          [
            '`422` untuk umur 16 dan 101',
            'Umur di luar batas ditolak. Ini perilaku yang benar',
            'Bukan bug',
          ],
          [
            '`422` untuk umur 17',
            'Umur tepat di batas bawah ditolak, padahal requirement berkata minimal 17',
            'Laporkan sebagai bug',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Hampir semua kesalahan di bawah adalah satu prinsip yang terlupa pada saat yang salah.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpulkan "aman" karena semua test lulus',
            'Tidak ada yang gagal',
            'Prinsip 1. Yang terbukti hanya keadaan yang dicoba',
          ],
          [
            'Berusaha mencoba semua angka satu per satu',
            'Biar benar-benar lengkap',
            'Prinsip 2. Waktunya habis sebelum selesai. Pilih angka dengan teknik',
          ],
          [
            'Menunggu aplikasi jadi untuk mulai menguji',
            'Belum ada yang bisa dicoba',
            'Prinsip 3. Dokumen requirement sudah bisa diperiksa sejak hari pertama',
          ],
          [
            'Pindah fitur begitu menemukan satu bug',
            'Bug di fitur ini sudah ketemu',
            'Prinsip 4. Bug cenderung berkumpul. Gali lebih dalam di fitur yang sama',
          ],
          [
            'Menjalankan skrip test yang sama setiap hari tanpa pernah mengubahnya',
            'Skripnya selalu hijau',
            'Prinsip 5. Skrip itu sudah tidak menemukan apa pun yang baru',
          ],
          [
            'Memakai cara testing yang sama untuk semua project',
            'Sudah terbukti di project sebelumnya',
            'Prinsip 6. Yang dipertaruhkan berbeda, cara mengujinya juga harus berbeda',
          ],
          [
            'Menganggap tugas selesai begitu semua requirement terpenuhi',
            'Semua yang diminta sudah dikerjakan',
            'Prinsip 7. Requirement-nya sendiri bisa tidak menjawab kebutuhan pengguna',
          ],
        ],
      ),
      p(
        'Baris kelima adalah jebakan yang paling halus, karena ia terlihat seperti disiplin. Skrip yang dijalankan tiap hari memberi rasa aman yang terus diperbarui. Rasa aman itu bernilai hanya kalau skripnya sesekali ditinjau dan diperkaya data baru.',
      ),
      callout(
        'tip',
        'Ganti kata "aman" dengan kalimat yang bisa diperiksa',
        'Daripada menulis "fitur pendaftaran aman", tulis "pendaftaran diuji dengan umur 16, 17, 18, 100, dan 101, dan umur 17 ditolak padahal seharusnya diterima". Kalimat kedua lebih panjang, tetapi setiap orang bisa memeriksanya, dan ia tidak menjanjikan lebih dari yang benar-benar dicoba.',
      ),

      references(
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 1.3 silabusnya memuat ketujuh prinsip beserta sumber aslinya',
        },
        {
          label: 'exhaustive testing',
          href: 'https://glossary.istqb.org/en_US/term/exhaustive-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'risk-based testing',
          href: 'https://glossary.istqb.org/en_US/term/risk-based-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'verification',
          href: 'https://glossary.istqb.org/en_US/term/verification',
          source: 'ISTQB Glossary',
        },
        {
          label: 'validation',
          href: 'https://glossary.istqb.org/en_US/term/validation',
          source: 'ISTQB Glossary',
        },
      ),
    ],
  ),
  written(
    'testing-dalam-sdlc',
    'Testing di Dalam Siklus Pengembangan',
    15,
    'Di mana testing berada di sepanjang pembuatan software, dan kenapa memulainya lebih awal mengubah hasilnya.',
    [
      p(
        'Dua tim membangun fitur kode diskon yang sama untuk Kedai Buku. Tim pertama bekerja dengan urutan yang terasa wajar. Requirement ditulis, developer membangun fiturnya selama dua minggu, lalu fitur yang sudah jadi diserahkan ke tester. Di hari terakhir tester menemukan bahwa aturan gratis ongkir bisa dibaca dua cara. Developer harus membongkar kodenya, dan rilis mundur seminggu.',
      ),
      p(
        'Tim kedua melibatkan tester sejak requirement masih berupa draf. Di rapat pertama tester bertanya, "gratis ongkir dihitung dari belanja sebelum atau sesudah diskon?" Pemilik toko menjawab, kalimatnya diperjelas, dan developer menulis kode yang benar sejak awal. Pertanyaan yang sama, ditanyakan di waktu yang berbeda, harganya berbeda jauh.',
      ),
      p(
        'Sub-bab ini membahas di mana saja testing berada di sepanjang pembuatan software, kenapa memulainya lebih awal mengubah hasilnya, dan bagaimana testing bisa dilakukan bahkan sebelum ada satu baris kode pun yang bisa dijalankan.',
      ),

      terms(
        {
          term: 'SDLC (Software Development Lifecycle)',
          meaning:
            'Singkatan dari *Software Development Lifecycle*, artinya siklus hidup pengembangan software, dibaca huruf per huruf "es-di-el-si". SDLC adalah gambaran tahap-tahap membuat software dan bagaimana tahap-tahap itu berhubungan, mulai dari menulis requirement, merancang, membangun, menguji, sampai merilis dan merawat. Setiap perusahaan punya bentuk SDLC-nya sendiri, dan cara testing harus menyesuaikan diri dengannya.',
        },
        {
          term: 'model sequential (waterfall dan V-model)',
          meaning:
            'Model SDLC yang mengerjakan tahapnya berurutan, satu tahap selesai baru tahap berikutnya dimulai. Waterfall, dibaca "woterfol", artinya air terjun, karena alurnya mengalir ke bawah tanpa kembali. V-model adalah variasinya yang memasangkan setiap tahap pembangunan dengan satu tahap pengujian. Di model ini kode yang bisa dijalankan baru ada di tahap akhir, sehingga dynamic testing baru bisa dimulai belakangan.',
        },
        {
          term: 'Agile dan sprint',
          meaning:
            'Agile, dibaca "ejail", adalah cara kerja yang membangun software sedikit demi sedikit dalam putaran pendek dan menerima bahwa requirement bisa berubah di tengah jalan. Satu putaran itu di metode Scrum disebut sprint, biasanya satu sampai empat minggu. Di setiap sprint ada fitur kecil yang selesai dan diuji, sehingga testing terjadi terus-menerus, bukan sekali di akhir.',
        },
        {
          term: 'static testing',
          meaning:
            'Testing tanpa menjalankan software, misalnya membaca dokumen requirement, me-review kode, atau memakai alat yang menganalisis kode. Static testing menemukan defect secara langsung, bukan lewat failure. Contohnya membaca kode Kedai Buku lalu melihat `umur <= 17` padahal requirement berkata minimal 17.',
        },
        {
          term: 'dynamic testing',
          meaning:
            'Testing dengan menjalankan software lalu mengamati perilakunya. Mengirim pendaftaran umur 17 ke Kedai Buku yang sedang berjalan adalah dynamic testing. Ia menemukan failure, lalu debugging yang menemukan defect di baliknya.',
        },
        {
          term: 'shift left',
          meaning:
            'Gagasan memindahkan kegiatan testing ke waktu yang lebih awal, dibaca "syift left". Namanya berasal dari gambar alur pengembangan yang digambar dari kiri ke kanan, sehingga lebih awal berarti bergeser ke kiri. Silabus ISTQB menegaskan bahwa shift left bukan berarti testing di akhir boleh ditinggalkan.',
        },
        {
          term: 'test process (STLC)',
          meaning:
            'Rangkaian kegiatan testing, mulai dari perencanaan sampai penutupan. Silabus ISTQB menyebutnya test process. Di industri kamu akan sering mendengar nama STLC, singkatan dari *Software Testing Lifecycle*, untuk hal yang sama. Kegiatan-kegiatannya dibahas di sub-bab ini.',
        },
        {
          term: 'TDD, ATDD, dan BDD',
          meaning:
            'Tiga cara kerja yang menulis test lebih dulu sebelum kodenya. TDD (*Test-Driven Development*) dikerjakan developer pada potongan kode kecil. ATDD (*Acceptance Test-Driven Development*) menurunkan test dari acceptance criteria sebelum fiturnya dibangun. BDD (*Behavior-Driven Development*) menulis perilaku yang diinginkan dalam kalimat biasa berpola Given, When, Then supaya bisa dibaca semua orang di tim.',
        },
        {
          term: 'DevOps',
          meaning:
            'Cara kerja yang menyatukan tim pengembangan, termasuk testing, dengan tim operasional yang menjalankan software di server, dibaca "dev-ops". Salah satu wujudnya adalah pipeline CI/CD, yaitu rangkaian otomatis yang menjalankan test setiap kali ada perubahan kode. Bentuk pipeline itu dibahas di [bab CI/CD](/kelas/deployment/ci-cd) pada jalur Fullstack.',
        },
      ),

      h2('Model pengembangan menentukan bentuk testing'),
      p(
        'Silabus ISTQB menyebut bahwa testing harus menyesuaikan diri dengan SDLC yang dipakai. Model yang dipilih menentukan kapan testing bisa dimulai, seberapa rinci dokumentasinya, dan seberapa banyak test yang perlu diotomasi.',
      ),
      table(
        ['Model', 'Cara kerjanya', 'Bentuk testing di dalamnya'],
        [
          [
            'Sequential, misalnya waterfall',
            'Tahap dikerjakan berurutan, kode jadi di akhir',
            'Tester terlibat di awal lewat review requirement dan merancang test, tetapi menjalankan test baru bisa di tahap akhir',
          ],
          [
            'Iterative dan incremental',
            'Software dibangun bertahap, setiap putaran menghasilkan versi yang bisa dicoba',
            'Static testing dan dynamic testing terjadi di setiap putaran, dan regression testing makin penting',
          ],
          [
            'Agile',
            'Putaran pendek, requirement boleh berubah',
            'Dokumentasi test ringan, banyak test otomatis untuk regression, dan testing manual sering memakai teknik berbasis pengalaman',
          ],
        ],
        'Diringkas dari bagian 2.1.1 silabus ISTQB Foundation Level v4.0.1.',
      ),
      p(
        'Kebanyakan tim yang akan kamu temui hari ini memakai bentuk Agile dengan sprint dua minggu. Itu sebabnya contoh hari kerja di sub-bab 1.1 memuat membaca tiket, merancang test untuk fitur yang sedang dibangun, dan menguji ulang perbaikan dalam satu hari yang sama.',
      ),

      h2('Proses testing punya tahapnya sendiri'),
      p(
        'Di dalam SDLC, testing sendiri punya rangkaian kegiatan. Silabus ISTQB menyebut tujuh kelompok kegiatan. Walau terlihat berurutan, dalam praktik kegiatan-kegiatan ini sering berjalan bersamaan dan berulang.',
      ),
      table(
        ['Kegiatan', 'Pertanyaan yang dijawab', 'Contohnya untuk fitur pendaftaran Kedai Buku'],
        [
          [
            'Test planning',
            'Apa tujuannya dan bagaimana pendekatannya',
            'Menetapkan bahwa pendaftaran diuji lewat halaman web dan lewat API, selesai sebelum hari Jumat',
          ],
          [
            'Test monitoring dan test control',
            'Apakah pekerjaan berjalan sesuai rencana',
            'Melihat bahwa baru separuh test case selesai di hari Kamis, lalu memutuskan menunda fitur yang kurang berisiko',
          ],
          [
            'Test analysis',
            'Apa yang diuji',
            'Membaca requirement dan menuliskan kondisi yang harus diuji, seperti batas umur, format email, dan email ganda',
          ],
          [
            'Test design',
            'Bagaimana mengujinya',
            'Mengubah kondisi tadi menjadi test case konkret, misalnya umur 16, 17, 18, 100, dan 101',
          ],
          [
            'Test implementation',
            'Apa yang perlu disiapkan',
            'Menyiapkan data akun uji dan memastikan environment uji berjalan',
          ],
          [
            'Test execution',
            'Apa hasilnya',
            'Menjalankan test case, membandingkan hasilnya dengan expected result, dan mencatat failure',
          ],
          [
            'Test completion',
            'Apa yang dipelajari',
            'Menulis laporan penutup, mencatat bug yang masih terbuka, dan pelajaran untuk fitur berikutnya',
          ],
        ],
      ),
      p(
        'Perhatikan bahwa empat kegiatan pertama bisa dikerjakan sebelum kode pendaftarannya selesai. Itulah yang dimanfaatkan tim kedua di awal sub-bab ini.',
      ),

      h2('Kebiasaan baik di model apa pun'),
      p(
        'Apa pun model yang dipakai, silabus ISTQB menyebut beberapa kebiasaan baik yang selalu berlaku. Kebiasaan ini yang membedakan tim yang menemukan bug di awal dari tim yang menemukannya lewat keluhan pengguna.',
      ),
      ul(
        'Setiap kegiatan pengembangan punya pasangan kegiatan testing, sehingga tidak ada bagian yang lolos tanpa diperiksa.',
        'Setiap level testing punya tujuan berbeda, sehingga pengujian lengkap tanpa pengulangan yang sia-sia. Level testing dibahas di sub-bab 1.5.',
        'Analisis dan desain test untuk sebuah level dimulai bersamaan dengan tahap pengembangannya, bukan sesudahnya.',
        'Tester ikut me-review produk kerja begitu drafnya tersedia, tanpa menunggu versi final.',
      ),

      h2('Shift left'),
      p(
        'Prinsip ketiga di sub-bab 1.3 berkata testing lebih awal menghemat waktu dan biaya. Cara menjalankan prinsip itu disebut shift left. Silabus ISTQB memberi beberapa contoh bentuknya.',
      ),
      ul(
        'Me-review requirement dari sudut pandang tester, yang sering menemukan bagian yang kabur, tidak lengkap, atau saling bertentangan.',
        'Menulis test case sebelum kodenya ditulis.',
        'Memakai CI supaya setiap perubahan kode langsung diuji secara otomatis.',
        'Menjalankan static analysis pada kode sebelum dynamic testing.',
        'Memulai pengujian non-fungsional, misalnya kecepatan, sejak level komponen bila memungkinkan.',
      ),
      callout(
        'warning',
        'Shift left bukan berarti meninggalkan testing di akhir',
        'Silabus ISTQB menegaskannya. Menguji lebih awal tidak menggantikan pengujian sistem yang sudah utuh. Ada bug yang baru muncul saat semua bagian bertemu, misalnya halaman yang lambat karena tiga fitur memanggil database bersamaan. Shift left menambah pemeriksaan di awal, tidak mengurangi pemeriksaan di akhir.',
      ),

      h2('Static testing, menemukan defect tanpa menjalankan apa pun'),
      p(
        'Static testing adalah bentuk shift left yang paling mudah dimulai, karena tidak butuh aplikasi yang berjalan. Ada dua bentuk yang paling sering dipakai. Yang pertama review, yaitu membaca produk kerja dengan teliti, entah dokumen requirement, desain, atau kode. Yang kedua static analysis, yaitu memakai alat yang memeriksa kode tanpa menjalankannya.',
      ),
      p(
        'Contoh static analysis yang paling sederhana ada di Node sendiri. Perintah `node --check` memeriksa apakah tata bahasa sebuah file JavaScript benar, tanpa menjalankan isinya. File `rusak.mjs` di bawah lupa menutup kurung kurawal fungsinya.',
      ),
      code(
        'js',
        `
        function hitungOngkir(subtotal) {
          return subtotal >= 150000 ? 0 : 15000;

        console.log(hitungOngkir(100000));
        `,
        { filename: 'rusak.mjs' },
      ),
      code(
        'bash',
        `
        $ node --check rusak.mjs
        /home/ayu/kedai-buku/rusak.mjs:5



        SyntaxError: Unexpected end of input
            at checkSyntax (node:internal/main/check_syntax:72:5)

        Node.js v26.5.0
        `,
      ),
      p(
        'Defect-nya ditemukan tanpa satu pun baris yang dijalankan, sehingga tidak ada failure yang terjadi. Inilah beda penting yang ditegaskan silabus ISTQB. Static testing menemukan defect secara langsung, sedangkan dynamic testing menemukan failure yang lalu harus dilacak ke defect-nya.',
      ),

      h2('Test lebih dulu, kode menyusul'),
      p(
        'TDD, ATDD, dan BDD adalah tiga cara kerja yang menjadikan test sebagai penuntun pengembangan. Ketiganya menerapkan shift left, karena test ditentukan sebelum kodenya ditulis. Bagi tester, yang paling sering terlibat adalah ATDD dan BDD, karena keduanya berangkat dari acceptance criteria yang ditulis bersama.',
      ),
      p(
        'Contohnya, sebelum fitur pendaftaran dibangun, tim menulis perilaku yang diinginkan dengan pola Given, When, Then. Given berarti keadaan awal, When berarti tindakan, Then berarti hasil yang diharapkan.',
      ),
      code(
        'text',
        `
        Skenario: pendaftar tepat berumur batas bawah
          Given seorang calon pembeli belum punya akun
          When ia mendaftar dengan umur 17 tahun dan data lain yang sah
          Then akunnya berhasil dibuat

        Skenario: pendaftar di bawah batas umur
          Given seorang calon pembeli belum punya akun
          When ia mendaftar dengan umur 16 tahun
          Then pendaftaran ditolak dengan pesan tentang batas umur
        `,
      ),
      p(
        'Kalau dua skenario ini sudah ditulis sebelum developer mulai bekerja, bug umur 17 hampir mustahil lolos, karena expected result-nya tertulis jelas dan dibaca developer sejak awal. Cara menulis acceptance criteria seperti ini dibahas lebih lanjut di sub-bab 1.7.',
      ),

      h2('DevOps dan testing otomatis'),
      p(
        'Di tim yang memakai DevOps, setiap perubahan kode masuk ke pipeline yang otomatis menjalankan build dan test. Silabus ISTQB menyebut beberapa keuntungannya bagi testing, seperti umpan balik yang cepat dan risiko regression yang mengecil karena banyak test regression berjalan otomatis.',
      ),
      p(
        'Silabus yang sama juga menegaskan satu hal yang penting untuk kategori ini. Walau DevOps membawa banyak test otomatis, testing manual, terutama dari sudut pandang pengguna, tetap dibutuhkan. Test otomatis memeriksa apa yang sudah terpikir untuk diperiksa. Tester manual menemukan hal yang belum terpikir oleh siapa pun.',
      ),

      h2('Rangkuman'),
      ul(
        'SDLC adalah tahap-tahap membuat software, dan cara testing harus menyesuaikan dengan model yang dipakai.',
        'Testing punya rangkaian kegiatannya sendiri, dari planning sampai completion. Empat kegiatan pertama bisa dikerjakan sebelum kodenya jadi.',
        'Shift left berarti memulai testing lebih awal, tanpa meninggalkan testing di akhir.',
        'Static testing menemukan defect tanpa menjalankan software. Dynamic testing menemukan failure yang lalu dilacak ke defect-nya.',
        'TDD, ATDD, dan BDD menulis test lebih dulu. Pola Given, When, Then membuat expected result terbaca semua orang sejak awal.',
        'Test otomatis di pipeline tidak menghapus kebutuhan akan testing manual dari sudut pandang pengguna.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Developer Kedai Buku mengirim kode pendaftaran untuk di-review sebelum digabungkan. Rina belum menjalankan aplikasinya sama sekali. Ia membuka kodenya dan mencari semua baris yang menyebut umur dengan `grep`, perintah yang mencari teks di dalam file.',
      ),
      code(
        'bash',
        `
        $ grep -n 'umur' kedai.mjs
        20:    umur INTEGER NOT NULL, password_hash TEXT NOT NULL);
        51:    'INSERT INTO pengguna (nama, email, umur, password_hash) VALUES (?, ?, ?, ?)',
        86:function daftar(res, { nama, email, umur, password }) {
        94:  if (!Number.isInteger(umur) || umur <= 17 || umur > 100) {
        95:    masalah.push('umur harus 17 sampai 100 tahun');
        106:    .prepare('INSERT INTO pengguna (nama, email, umur, password_hash) VALUES (?, ?, ?, ?)')
        107:    .run(nama.trim(), email, umur, hashPassword(password));
        `,
        {
          caption: 'Opsi -n membuat grep mencetak nomor baris di depan setiap hasil.',
        },
      ),
      p(
        'Baris 94 dan 95 bersebelahan tetapi saling bertentangan. Baris 95 berjanji umur 17 sampai 100 diterima. Baris 94 menolak umur yang sama dengan atau kurang dari 17, artinya 17 ikut ditolak. Rina tidak perlu menyalakan server untuk melihatnya. Ia menulis komentar di review, "baris 94 menolak umur 17, sedangkan requirement R1.3 berkata minimal 17", dan developer memperbaikinya sebelum kode itu pernah dijalankan siapa pun.',
      ),
      p(
        'Membaca kode memang membutuhkan sedikit pengetahuan teknis. Kamu tidak perlu bisa menulis kodenya. Cukup bisa membaca tanda pembanding seperti `<=` yang berarti "kurang dari atau sama dengan". Semakin sering kamu membaca kode di review, semakin cepat kemampuan ini tumbuh.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Static analysis juga punya pesan error-nya sendiri, dan membaca angkanya sama pentingnya dengan membaca tulisannya.',
      ),
      code(
        'text',
        `
        /home/ayu/kedai-buku/rusak.mjs:5
        SyntaxError: Unexpected end of input
        `,
      ),
      p(
        'Baris pertama menunjuk file dan nomor barisnya. Anehnya, `rusak.mjs` hanya punya empat baris, tetapi pesannya menunjuk baris 5. Itu karena Node membaca sampai ujung file sambil menunggu kurung kurawal penutup, dan baru menyerah setelah melewati baris terakhir. Pesan `Unexpected end of input` artinya "file sudah habis padahal masih ada yang belum ditutup". Jadi letak defect-nya bukan di baris 5, melainkan di tempat kurung kurawal penutup itu seharusnya berada, yaitu sesudah baris `return`.',
      ),
      p(
        'Hal kedua yang perlu diperhatikan adalah exit code. `node --check` keluar dengan kode 1 untuk `rusak.mjs` dan 0 untuk `kedai.mjs` yang tata bahasanya benar. Perintah `grep` juga punya aturan yang sering mengejutkan. Ia keluar dengan kode 1 saat tidak menemukan apa-apa, misalnya saat mencari `umur < 17` di `kedai.mjs`. Kode 1 dari `grep` artinya "tidak ketemu", bukan "grep rusak".',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`SyntaxError: Unexpected end of input` di baris sesudah baris terakhir',
            'Ada kurung yang dibuka tetapi tidak ditutup',
            'Cari kurung pembuka yang belum berpasangan, biasanya di fungsi terakhir yang disunting',
          ],
          [
            '`node --check` tidak mencetak apa pun',
            'Tata bahasa file benar. Ini bukan berarti logikanya benar',
            'Lanjutkan ke review isi dan dynamic testing',
          ],
          [
            '`grep` tidak mencetak apa pun dan exit code-nya 1',
            'Teks yang dicari memang tidak ada di file itu',
            'Bukan error. Periksa ejaan pola pencariannya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan di sub-bab ini kebanyakan soal waktu, yaitu memulai terlalu lambat atau berhenti terlalu cepat.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menunggu fitur selesai dibangun baru mulai bekerja',
            'Tidak ada yang bisa dijalankan',
            'Analisis dan desain test bisa dikerjakan dari requirement, jauh sebelum kode jadi',
          ],
          [
            'Menganggap review dokumen bukan pekerjaan tester',
            'Tester kan menguji aplikasi',
            'Silabus ISTQB menghitung review sebagai static testing. Defect di dokumen termasuk yang paling murah ditemukan',
          ],
          [
            'Menganggap `node --check` yang diam berarti kodenya benar',
            'Tidak ada error',
            'Ia hanya memeriksa tata bahasa. Baris `umur <= 17` lolos pemeriksaan ini',
          ],
          [
            'Mengurangi testing di akhir karena sudah shift left',
            'Bug kan sudah ditangkap di awal',
            'Bug yang muncul saat semua bagian bertemu hanya bisa ditemukan di akhir',
          ],
          [
            'Menganggap test otomatis di pipeline sudah cukup',
            'Semuanya hijau di CI',
            'Test otomatis hanya memeriksa yang sudah terpikir. Pengujian dari sudut pandang pengguna tetap dibutuhkan',
          ],
        ],
      ),
      p(
        'Baris ketiga patut diingat karena memperlihatkan batas setiap alat. Static analysis sederhana seperti `node --check` hanya tahu tata bahasa JavaScript, tidak tahu requirement Kedai Buku. Bug umur 17 adalah kode yang tata bahasanya sempurna tetapi maknanya keliru, dan hanya manusia yang membandingkannya dengan requirement yang bisa melihatnya.',
      ),
      callout(
        'tip',
        'Tanyakan satu hal di setiap rapat requirement',
        'Untuk setiap aturan yang dibacakan, tanyakan "bagaimana saya tahu aturan ini sudah benar?" Kalau tidak ada yang bisa menjawab dengan contoh konkret, aturannya belum cukup jelas untuk dibangun, dan itu temuan static testing pertamamu.',
      ),

      references(
        {
          label: 'shift left',
          href: 'https://glossary.istqb.org/en_US/term/shift-left',
          source: 'ISTQB Glossary',
        },
        {
          label: 'static testing',
          href: 'https://glossary.istqb.org/en_US/term/static-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bab 2 silabusnya membahas testing di dalam SDLC, test-first, DevOps, dan shift left',
        },
        {
          label: 'Command-line API, --check',
          href: 'https://nodejs.org/api/cli.html',
          source: 'Node.js Docs',
          note: 'Penjelasan resmi opsi `--check` yang memeriksa tata bahasa tanpa menjalankan file',
        },
      ),
    ],
  ),
  written(
    'level-testing',
    'Level Testing, dari Komponen sampai Acceptance',
    17,
    'Lima tingkat pengujian, siapa yang mengerjakannya, dan bug macam apa yang hanya bisa ditemukan di tiap tingkat.',
    [
      p(
        'Ayu memesan dua buku di Kedai Buku, memakai kode diskon, lalu melihat pesan "total Rp148.500". Supaya angka itu benar, banyak bagian harus bekerja bersama. Ada fungsi kecil yang menghitung ongkos kirim. Ada kode server yang menyimpan pesanan ke database dan mengurangi stok. Ada halaman web yang mengirim isi keranjang dan menampilkan hasilnya. Dan pada akhirnya ada pemilik toko yang harus setuju bahwa cara menghitung seperti itu memang yang ia inginkan.',
      ),
      p(
        'Masing-masing bagian itu bisa salah dengan caranya sendiri, dan tidak ada satu jenis pengujian yang bisa menangkap semuanya. Fungsi ongkir yang benar bisa dipanggil dengan angka yang salah oleh kode server. Server yang benar bisa ditampilkan dengan keliru oleh halaman web. Seluruh aplikasi bisa bekerja persis sesuai dokumen, padahal dokumennya tidak sesuai keinginan pemilik toko. Karena itu pengujian dibagi menjadi beberapa tingkat yang disebut **test level**, dan tiap tingkat menjawab pertanyaan yang berbeda.',
      ),

      terms(
        {
          term: 'test level',
          meaning:
            'Sekelompok kegiatan testing yang diatur dan dikerjakan bersama pada satu tingkat ukuran software, dari potongan terkecil sampai sistem utuh. Silabus ISTQB menyebut lima level, yang dibahas satu per satu di sub-bab ini. Setiap level punya objek yang diuji, tujuan, dan pelaku yang berbeda.',
        },
        {
          term: 'component testing (unit testing)',
          meaning:
            'Menguji satu potongan kode secara terpisah dari bagian lain, misalnya satu fungsi `hitungOngkir`. Nama lainnya unit testing, dibaca "yunit testing". Biasanya dikerjakan developer di komputernya sendiri dengan bantuan test runner seperti `node --test` atau Vitest.',
        },
        {
          term: 'component integration testing',
          meaning:
            'Menguji sambungan antar komponen, yaitu apakah dua bagian yang masing-masing sudah benar juga benar saat bekerja bersama. Contohnya memeriksa bahwa kode server yang menerima pesanan benar-benar mengurangi stok di database. Nama lainnya unit integration testing.',
        },
        {
          term: 'system testing',
          meaning:
            'Menguji perilaku seluruh aplikasi sebagai satu kesatuan, biasanya dari ujung ke ujung seperti yang dilakukan pengguna. Contohnya membuka halaman Kedai Buku, login, menambah buku ke keranjang, memakai kode diskon, lalu memesan. Di level inilah tester manual paling banyak bekerja, dan level inilah fokus utama kategori QA Basic.',
        },
        {
          term: 'system integration testing',
          meaning:
            'Menguji sambungan antara sistem yang diuji dengan sistem lain di luarnya, misalnya layanan pembayaran, layanan pengiriman email, atau layanan cek ongkir milik perusahaan ekspedisi. Kedai Buku belum punya sambungan seperti itu, tetapi hampir semua toko online sungguhan punya.',
        },
        {
          term: 'acceptance testing',
          meaning:
            'Pengujian untuk memutuskan apakah sistem layak diterima dan siap dipakai, dibaca "akseptans testing". Fokusnya validation, yaitu apakah sistem menjawab kebutuhan pengguna. Idealnya dikerjakan oleh calon pengguna sungguhan, misalnya pemilik Kedai Buku mencoba sendiri alur pesanan sebelum toko dibuka.',
        },
        {
          term: 'UAT, alpha testing, dan beta testing',
          meaning:
            'Tiga bentuk acceptance testing yang paling sering disebut. UAT, singkatan dari *User Acceptance Testing* dan dibaca huruf per huruf, dikerjakan pengguna yang dituju. Alpha testing dikerjakan pengguna atau penguji independen di tempat pembuat software. Beta testing dikerjakan pengguna di tempat dan perangkat mereka sendiri sebelum rilis penuh, misalnya membuka Kedai Buku untuk dua puluh pelanggan setia lebih dulu.',
        },
        {
          term: 'test runner',
          meaning:
            'Program yang menjalankan kumpulan test lalu melaporkan mana yang lulus dan mana yang gagal. Node punya test runner bawaan yang dijalankan dengan `node --test`. Kategori jalur Fullstack memakai Vitest untuk tugas yang sama.',
        },
        {
          term: 'assertion',
          meaning:
            'Pernyataan di dalam test yang memeriksa apakah hasil sebenarnya sama dengan yang diharapkan, dibaca "asersyen". Contohnya `assert.equal(hitungOngkir(150000), 0)` yang artinya "pastikan ongkir untuk belanja Rp150.000 sama dengan nol". Kalau tidak sama, test-nya gagal dan test runner mencetak kedua nilainya.',
        },
      ),

      h2('Lima level menurut ISTQB'),
      p(
        'Silabus ISTQB menyebut lima test level. Tabel di bawah memetakannya pada Kedai Buku, beserta siapa yang biasanya mengerjakannya.',
      ),
      table(
        ['Level', 'Yang diuji', 'Contoh di Kedai Buku', 'Biasanya dikerjakan'],
        [
          [
            'Component testing',
            'Satu potongan kode secara terpisah',
            'Fungsi yang menghitung ongkos kirim dari subtotal',
            'Developer',
          ],
          [
            'Component integration testing',
            'Sambungan antar komponen',
            'Pesanan yang disimpan benar-benar mengurangi stok di database',
            'Developer, kadang tester',
          ],
          [
            'System testing',
            'Perilaku seluruh aplikasi',
            'Login, menambah ke keranjang, memakai kode diskon, lalu memesan lewat halaman web',
            'Tester',
          ],
          [
            'System integration testing',
            'Sambungan dengan sistem di luar',
            'Pembayaran lewat layanan pihak ketiga, kalau nanti ditambahkan',
            'Tester, bersama pemilik sistem lain',
          ],
          [
            'Acceptance testing',
            'Kesesuaian dengan kebutuhan pengguna',
            'Pemilik toko mencoba alur pesanan dan memutuskan toko siap dibuka',
            'Pengguna atau perwakilannya',
          ],
        ],
        'Disusun dari bagian 2.2.1 silabus ISTQB Foundation Level v4.0.1.',
      ),

      h2('Component testing, potongan terkecil'),
      p(
        'Di level ini satu fungsi diuji sendirian. Supaya bisa diuji terpisah, perhitungan ongkir dipindahkan ke file kecilnya sendiri.',
      ),
      code(
        'js',
        `
        export function hitungOngkir(subtotal) {
          return subtotal >= 150000 ? 0 : 15000;
        }
        `,
        { filename: 'ongkir.mjs' },
      ),
      p(
        'Fungsi ini menerima subtotal belanja, lalu mengembalikan 0 kalau subtotalnya Rp150.000 atau lebih, dan 15000 kalau kurang. Test-nya ditulis di file terpisah yang namanya berakhiran `.test.mjs`, supaya test runner Node menemukannya sendiri.',
      ),
      code(
        'js',
        `
        import { test } from 'node:test';
        import assert from 'node:assert/strict';
        import { hitungOngkir } from './ongkir.mjs';

        test('gratis ongkir mulai Rp150.000', () => {
          assert.equal(hitungOngkir(150000), 0);
        });

        test('ongkir Rp15.000 di bawah Rp150.000', () => {
          assert.equal(hitungOngkir(149999), 15000);
        });
        `,
        { filename: 'ongkir.test.mjs' },
      ),
      code(
        'bash',
        `
        $ node --test
        ✔ gratis ongkir mulai Rp150.000 (0.580546ms)
        ✔ ongkir Rp15.000 di bawah Rp150.000 (0.11197ms)
        ℹ tests 2
        ℹ suites 0
        ℹ pass 2
        ℹ fail 0
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 57.939253
        `,
      ),
      p(
        'Dua test, dua lulus, dalam waktu kurang dari satu milidetik per test. Itulah kekuatan level ini. Cepat, tepat menunjuk lokasi, dan bisa dijalankan ribuan kali sehari. Kelemahannya juga jelas. Test ini hanya tahu fungsi `hitungOngkir`. Ia tidak tahu apakah kode server memanggil fungsi itu dengan subtotal sebelum atau sesudah diskon.',
      ),
      callout(
        'info',
        'Kamu belum perlu bisa menulis test seperti ini',
        'Component testing biasanya pekerjaan developer, dan cara menulisnya diajarkan di kategori QA Automation. Di sini tujuannya hanya supaya kamu tahu bentuknya, bisa membaca hasilnya, dan tahu bug macam apa yang sudah atau belum tertangkap di level ini.',
      ),

      h2('Component integration testing, sambungannya'),
      p(
        'Di level ini yang diuji adalah sambungan, misalnya antara kode server yang menerima pesanan dan database tempat stok disimpan. Kedua bagian bisa benar masing-masing tetapi salah saat bertemu. Pemeriksaannya sederhana, yaitu lihat stok sebelum, buat pesanan, lalu lihat stok sesudahnya.',
      ),
      code(
        'bash',
        `
        $ node periksa.mjs "SELECT id, judul, stok FROM buku WHERE id = 1"
        id | judul                | stok
        ---+----------------------+-----
        1  | Belajar SQL dari Nol | 5
        (1 baris)

        $ curl -s -X POST http://localhost:3000/api/pesanan -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"item":[{"bukuId":1,"jumlah":2}]}'
        {"id":2,"subtotal":170000,"potongan":0,"ongkir":0,"total":170000,"status":"dibuat"}

        $ node periksa.mjs "SELECT id, judul, stok FROM buku WHERE id = 1"
        id | judul                | stok
        ---+----------------------+-----
        1  | Belajar SQL dari Nol | 3
        (1 baris)
        `,
      ),
      p(
        'Stok turun dari 5 ke 3, sesuai jumlah yang dipesan. Balasan server saja tidak cukup untuk menyimpulkan ini. Server bisa membalas "pesanan dibuat" padahal lupa mengurangi stok, dan kesalahan seperti itu baru terlihat kalau datanya ikut diperiksa. Cara memeriksa database seperti ini dibahas lengkap di Bab 3.',
      ),

      h2('System testing, seluruh aplikasi'),
      p(
        'Di level ini aplikasi diuji sebagai satu kesatuan, sebisa mungkin dengan cara yang sama seperti pengguna memakainya. Rina membuka halaman Kedai Buku di browser, login sebagai Ayu, menambahkan Kumpulan Cerpen Senja dan Dasar Pengujian Perangkat Lunak ke keranjang, mengisi kode HEMAT10, lalu mengeklik Pesan sekarang. Halaman menampilkan pesan berikut.',
      ),
      code(
        'text',
        `
        Masuk sebagai Ayu
        Pesanan #3 dibuat. Subtotal Rp165.000, potongan Rp16.500, ongkir Rp0, total Rp148.500
        `,
      ),
      p(
        'Satu klik di level ini melewati semua bagian sekaligus, yaitu halaman web, pengiriman data ke server, perhitungan diskon dan ongkir, penyimpanan ke database, dan penampilan hasil. Kalau ada yang salah di mana pun, hasil akhirnya ikut salah. Kelemahannya, kalau angka akhirnya salah, system testing tidak langsung memberi tahu bagian mana yang salah. Itu tugas debugging.',
      ),

      h2('System integration testing, sambungan ke luar'),
      p(
        'Toko online sungguhan hampir selalu bergantung pada sistem milik pihak lain, misalnya layanan pembayaran, layanan email, dan layanan cek ongkir ekspedisi. Level ini menguji sambungan itu, misalnya apa yang terjadi kalau layanan pembayaran sedang lambat, menolak kartu, atau membalas dengan format yang tidak terduga.',
      ),
      p(
        'Silabus ISTQB menyebut level ini membutuhkan environment uji yang semirip mungkin dengan environment sungguhan. Dalam praktik, penyedia layanan pembayaran biasanya menyediakan mode uji khusus dengan nomor kartu palsu yang hasilnya bisa diatur, sehingga tester bisa memancing penolakan tanpa uang sungguhan berpindah. Kedai Buku belum punya sambungan semacam ini, jadi level ini tidak dipraktikkan di kategori QA Basic.',
      ),

      h2('Acceptance testing, apakah ini yang diinginkan'),
      p(
        'Empat level sebelumnya kebanyakan bertanya "apakah sistem bekerja sesuai spesifikasi". Acceptance testing bertanya hal yang berbeda, yaitu "apakah ini yang dibutuhkan pengguna". Ini wilayah validation dari prinsip ketujuh di sub-bab 1.3.',
      ),
      table(
        ['Bentuk', 'Siapa yang menguji', 'Contohnya'],
        [
          [
            'User acceptance testing',
            'Pengguna yang dituju',
            'Pemilik toko dan dua karyawannya mencoba memproses pesanan seperti hari biasa',
          ],
          [
            'Operational acceptance testing',
            'Tim yang akan menjalankan sistem',
            'Memastikan data bisa dicadangkan dan dipulihkan sebelum toko dibuka',
          ],
          [
            'Contractual dan regulatory acceptance testing',
            'Pihak yang terikat kontrak atau aturan',
            'Memeriksa bahwa struk pesanan memuat informasi yang diwajibkan aturan perdagangan',
          ],
          [
            'Alpha testing',
            'Pengguna atau penguji independen di tempat pembuat',
            'Lima pelanggan diundang mencoba Kedai Buku di kantor tim',
          ],
          [
            'Beta testing',
            'Pengguna di perangkat dan tempat mereka sendiri',
            'Kedai Buku dibuka untuk dua puluh pelanggan setia seminggu sebelum diumumkan',
          ],
        ],
      ),

      h2('Membedakan level satu dengan yang lain'),
      p(
        'Silabus ISTQB memberi lima hal untuk membedakan level, supaya tidak ada pengujian yang dikerjakan dua kali tanpa sengaja. Lima hal itu adalah objek yang diuji, tujuan pengujiannya, dokumen yang menjadi dasar expected result, jenis defect dan failure yang dicari, serta pendekatan dan penanggung jawabnya.',
      ),
      p(
        'Dalam praktik, pertanyaan paling berguna adalah "bug macam apa yang hanya bisa tertangkap di level ini?" Salah hitung di dalam satu fungsi paling murah ditangkap di component testing. Stok yang tidak berkurang hanya terlihat di integration testing. Tombol yang tidak bisa dijangkau keyboard hanya terlihat di system testing. Aturan diskon yang tidak disukai pembeli hanya terlihat di acceptance testing.',
      ),
      p(
        'Kalau kamu sudah membaca jalur Fullstack, kamu mungkin ingat gambaran piramida test di [sub-bab testing Express](/kelas/backend-intermediate/express-intermediate/testing-express), yaitu banyak test kecil di bawah dan sedikit test besar di atas. Piramida itu berbicara tentang proporsi test otomatis, dan dibahas lagi di kategori QA Automation. Di kategori ini fokusnya level system dan acceptance, tempat tester manual paling banyak memberi nilai.',
      ),

      h2('Rangkuman'),
      ul(
        'Test level membagi pengujian menurut ukuran yang diuji, dari satu fungsi sampai seluruh sistem dan kebutuhan pengguna.',
        'Component testing cepat dan tepat menunjuk lokasi, tetapi buta terhadap cara komponen itu dipakai.',
        'Component integration testing menangkap sambungan yang keliru, misalnya stok yang tidak berkurang.',
        'System testing menguji aplikasi utuh seperti pengguna memakainya, dan menjadi fokus utama tester manual.',
        'System integration testing menguji sambungan ke sistem milik pihak lain.',
        'Acceptance testing bertanya apakah sistem menjawab kebutuhan pengguna, bukan hanya apakah sesuai dokumen.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Pesanan Ayu tadi memberi pelajaran yang menarik tentang level. Subtotalnya Rp165.000, potongan diskonnya Rp16.500, sehingga belanja sesudah diskon menjadi Rp148.500. Ongkirnya Rp0.',
      ),
      p(
        'Di level komponen, semuanya terlihat benar. Test `hitungOngkir` lulus, dan memang benar bahwa `hitungOngkir(165000)` mengembalikan 0. Di level integrasi juga benar, karena pesanan tersimpan dan stok berkurang. Di level sistem, angka yang tampil di layar konsisten dengan angka di database.',
      ),
      p(
        'Tetapi ketika pemilik toko mencobanya di acceptance testing, ia bertanya, "Kenapa gratis ongkir? Yang dibayar pembeli kan cuma Rp148.500, di bawah Rp150.000." Ternyata yang ia maksud dengan "belanja minimal Rp150.000" adalah belanja sesudah diskon. Tidak ada satu pun test di level bawah yang salah. Semuanya menguji tafsiran yang sama atas requirement yang kabur. Masalah seperti ini hanya bisa muncul di level paling atas, atau jauh lebih murah lagi, ditemukan lewat static testing pada dokumen requirement-nya, yang dibahas di sub-bab 1.7.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Bayangkan seorang developer mengubah tanda `>=` menjadi `>` di `ongkir.mjs` karena mengira itu perbaikan kecil. Test komponen langsung menangkapnya. Keluaran test runner yang gagal memuat banyak informasi, dan pemula sering hanya melihat warna merahnya.',
      ),
      code(
        'bash',
        `
        $ node --test
        ✖ gratis ongkir mulai Rp150.000 (1.311412ms)
        ✔ ongkir Rp15.000 di bawah Rp150.000 (0.180057ms)
        ℹ tests 2
        ℹ suites 0
        ℹ pass 1
        ℹ fail 1
        ℹ cancelled 0
        ℹ skipped 0
        ℹ todo 0
        ℹ duration_ms 59.24728

        ✖ failing tests:

        test at ongkir.test.mjs:5:1
        ✖ gratis ongkir mulai Rp150.000 (1.311412ms)
          AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

          15000 !== 0

              at TestContext.<anonymous> (file:///home/ayu/kedai-buku/ongkir.test.mjs:6:10)
              at Test.runInAsyncScope (node:async_hooks:226:14)
              at Test.run (node:internal/test_runner/test:1382:25)
              at Test.start (node:internal/test_runner/test:1242:17)
              at startSubtestAfterBootstrap (node:internal/test_runner/harness:387:17) {
            generatedMessage: true,
            code: 'ERR_ASSERTION',
            actual: 15000,
            expected: 0,
            operator: 'strictEqual',
            diff: 'simple'
          }
        `,
      ),
      p(
        'Baca dari atas. Baris dengan tanda silang menyebut nama test yang gagal, yaitu "gratis ongkir mulai Rp150.000". Nama test yang ditulis dengan baik sudah menjelaskan aturan apa yang dilanggar. Baris `15000 !== 0` adalah inti pesannya. Tanda `!==` artinya "tidak sama dengan", jadi hasil sebenarnya 15000 sedangkan yang diharapkan 0. Bagian `actual` dan `expected` di bawahnya menyebut hal yang sama dengan lebih jelas. Baris `ongkir.test.mjs:6:10` menunjuk lokasi assertion yang gagal, yaitu baris 6 kolom 10. Baris-baris lain yang diawali `at` dengan `node:internal` adalah bagian dalam Node sendiri dan bisa diabaikan.',
      ),
      p(
        'Terakhir, test runner keluar dengan exit code 1. Angka itulah yang dibaca pipeline CI untuk menghentikan rilis, bukan warna merahnya.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`15000 !== 0` pada test "gratis ongkir mulai Rp150.000"',
            'Batas gratis ongkir berubah dari "minimal" menjadi "lebih dari"',
            'Kembalikan tanda `>=`, atau kalau aturannya memang berubah, perbarui requirement dan test-nya bersamaan',
          ],
          [
            '`ℹ fail 1` dengan exit code 1',
            'Satu test gagal, dan test runner memberi tahu lewat exit code',
            'Jangan rilis sampai penyebabnya jelas',
          ],
          [
            'Baris `at` yang menunjuk `node:internal`',
            'Jejak panggilan di dalam Node sendiri',
            'Bukan bagian kodemu. Cari baris yang menunjuk file milikmu',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan tentang level biasanya muncul sebagai rasa aman yang salah alamat.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menganggap semua aman karena unit test developer lulus',
            'Testnya banyak dan hijau semua',
            'Unit test tidak tahu cara komponen dipakai. Bug ongkir di studi kasus lolos semua unit test',
          ],
          [
            'Menguji semuanya lewat halaman web',
            'Itu yang dipakai pengguna',
            'Failure yang hanya muncul lewat API, seperti bug stok di sub-bab 1.2, tidak akan pernah tertangkap',
          ],
          [
            'Hanya membaca balasan server tanpa memeriksa data',
            'Servernya bilang berhasil',
            'Balasan bisa benar sementara stok di database tidak berubah. Periksa keduanya',
          ],
          [
            'Menganggap acceptance testing tugas tester',
            'Tester yang paling paham aplikasinya',
            'Acceptance testing bertanya kebutuhan pengguna, dan yang paling tahu jawabannya adalah pengguna',
          ],
          [
            'Mengulang di level atas apa yang sudah teruji di level bawah',
            'Biar lebih yakin',
            'Waktu habis untuk hal yang sudah pasti, sementara bug khas level atas tidak dicari',
          ],
        ],
      ),
      p(
        'Baris pertama adalah yang paling sering terjadi di tim sungguhan. Jumlah unit test yang besar memberi kesan semuanya sudah teruji, padahal setiap level hanya bisa menangkap jenis bug tertentu. Tanyakan selalu bug macam apa yang belum mungkin tertangkap oleh test yang sudah ada.',
      ),
      callout(
        'tip',
        'Satu pertanyaan sebelum menguji',
        'Sebelum mulai, tuliskan bug yang paling kamu takutkan untuk fitur ini, lalu tentukan di level mana bug itu bisa terlihat. Kalau jawabannya level sistem atau acceptance, test komponen sebanyak apa pun tidak akan menenangkanmu.',
      ),

      references(
        {
          label: 'component testing',
          href: 'https://glossary.istqb.org/en_US/term/component-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'system testing',
          href: 'https://glossary.istqb.org/en_US/term/system-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'acceptance testing',
          href: 'https://glossary.istqb.org/en_US/term/acceptance-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'user acceptance testing',
          href: 'https://glossary.istqb.org/en_US/term/user-acceptance-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Test runner',
          href: 'https://nodejs.org/api/test.html',
          source: 'Node.js Docs',
          note: 'Dokumentasi resmi `node --test` dan modul `node:test` yang dipakai di contoh komponen',
        },
      ),
    ],
  ),
  written(
    'jenis-testing',
    'Jenis Testing yang Paling Sering Disebut',
    15,
    'Fungsional dan non-fungsional, black-box dan white-box, smoke, confirmation, dan regression, beserta kapan masing-masing dipakai.',
    [
      p(
        'Developer Kedai Buku baru saja memperbaiki bug umur 17 dan merilis versi 1.4.3. Ketua tim menulis di grup, "tolong smoke test dulu, lalu retest bug-nya, lalu regression di fitur pendaftaran." Tiga istilah dalam satu kalimat, dan tester baru di tim itu hanya mengangguk karena malu bertanya. Ia lalu mengeklik ke sana kemari tanpa urutan, dan setengah jam kemudian masih belum yakin apa yang sebenarnya diminta.',
      ),
      p(
        'Nama-nama jenis testing akan muncul di setiap rapat, tiket, dan lowongan kerja. Masing-masing menjawab pertanyaan yang berbeda, dan begitu kamu tahu pertanyaannya, urutan kerja di pesan ketua tim tadi menjadi sangat masuk akal. Sub-bab ini membahas jenis testing yang paling sering disebut, termasuk satu istilah yang ternyata tidak punya definisi resmi.',
      ),

      terms(
        {
          term: 'test type',
          meaning:
            'Pengelompokan testing menurut tujuannya, yaitu karakteristik mutu apa yang ingin diperiksa. Berbeda dari test level di sub-bab 1.5 yang mengelompokkan menurut ukuran yang diuji. Satu jenis testing bisa dikerjakan di level mana pun. Pengujian kecepatan, misalnya, bisa dilakukan pada satu fungsi maupun pada seluruh aplikasi.',
        },
        {
          term: 'functional testing',
          meaning:
            'Menguji apa yang dilakukan sistem, yaitu fungsinya. Contohnya memeriksa bahwa kode HEMAT10 memberi potongan 10 persen. Silabus ISTQB menyebut tujuannya memeriksa kelengkapan, kebenaran, dan kecocokan fungsi.',
        },
        {
          term: 'non-functional testing',
          meaning:
            'Menguji seberapa baik sistem berperilaku, bukan apa yang dilakukannya. Contohnya seberapa cepat daftar buku tampil, apakah halaman bisa dipakai lewat keyboard, atau apakah data pengguna aman. Silabus ISTQB memakai pembagian dari standar ISO/IEC 25010, yang dibahas di sub-bab ini.',
        },
        {
          term: 'black-box testing',
          meaning:
            'Merancang test dari spesifikasi tanpa melihat isi kodenya, seperti menguji kotak hitam yang isinya tidak terlihat. Dibaca "blek boks". Hampir seluruh teknik di Bab 2 adalah teknik black-box, karena dasarnya requirement Kedai Buku, bukan file `kedai.mjs`.',
        },
        {
          term: 'white-box testing',
          meaning:
            'Merancang test dari struktur di dalam software, misalnya kode, alur, atau arsitekturnya. Dibaca "wait boks". Contohnya membaca kode lalu sengaja menguji setiap cabang `if`. Silabus ISTQB menyebut tujuannya menutup struktur di dalam dengan test sampai tingkat yang dapat diterima.',
        },
        {
          term: 'confirmation testing (retest)',
          meaning:
            'Pengujian ulang untuk memastikan sebuah defect yang sudah diperbaiki benar-benar hilang. Di percakapan sehari-hari sering disebut retest. Contohnya mencoba lagi umur 17 di versi 1.4.3 setelah bug-nya diperbaiki.',
        },
        {
          term: 'regression testing',
          meaning:
            'Pengujian untuk memastikan sebuah perubahan, termasuk perbaikan bug, tidak merusak bagian yang tadinya bekerja. Regression artinya kemunduran. Contohnya memeriksa bahwa umur 101 tetap ditolak setelah aturan umur 17 diperbaiki.',
        },
        {
          term: 'smoke testing',
          meaning:
            'Pengujian singkat untuk memastikan software cukup sehat untuk diuji lebih lanjut. Glosarium ISTQB mendefinisikannya sebagai jenis test untuk mendapat keyakinan bahwa objek uji siap untuk pengujian yang direncanakan. Konon namanya berasal dari pengujian perangkat keras, yaitu menyalakan alat lalu melihat apakah ada asap keluar.',
        },
        {
          term: 'sanity testing',
          meaning:
            'Istilah industri untuk pemeriksaan cepat dan sempit setelah perubahan kecil, dibaca "seniti testing". Hati-hati, istilah ini **tidak** didefinisikan di glosarium ISTQB, dan tim yang berbeda memakainya untuk hal yang berbeda. Ada yang memakainya sebagai nama lain smoke testing, ada yang memakainya untuk pemeriksaan sempit di sekitar perbaikan.',
        },
        {
          term: 'maintenance testing',
          meaning:
            'Pengujian terhadap sistem yang sudah dipakai pengguna ketika ada perubahan, misalnya perbaikan mendadak, pembaruan versi Node di server, atau perpindahan ke server baru. Cakupannya ditentukan seberapa berisiko perubahannya.',
        },
      ),

      h2('Level dan jenis adalah dua hal yang berbeda'),
      p(
        'Pemula sering mencampur level dan jenis testing karena keduanya sama-sama berupa daftar nama. Cara termudah membedakannya adalah melihat pertanyaan yang dijawab. Level menjawab "seberapa besar bagian yang diuji". Jenis menjawab "karakteristik apa yang diperiksa". Karena keduanya berbeda arah, keduanya bisa digabung. Silabus ISTQB menegaskan bahwa keempat jenis testing utama bisa diterapkan di semua level.',
      ),
      table(
        ['', 'Functional', 'Non-functional'],
        [
          [
            'Component testing',
            '`hitungOngkir(150000)` menghasilkan 0',
            '`hitungOngkir` selesai dalam hitungan mikrodetik',
          ],
          [
            'System testing',
            'Pesanan lewat halaman web menghasilkan total yang benar',
            'Halaman pesanan bisa dipakai sepenuhnya lewat keyboard',
          ],
          [
            'Acceptance testing',
            'Pemilik toko setuju cara menghitung diskonnya',
            'Karyawan toko merasa alur memproses pesanan tidak membingungkan',
          ],
        ],
      ),

      h2('Fungsional dan non-fungsional'),
      p(
        'Functional testing bertanya apa yang dilakukan sistem. Non-functional testing bertanya seberapa baik sistem melakukannya. Untuk karakteristik non-fungsional, silabus ISTQB memakai pembagian dari standar ISO/IEC 25010. Tabel di bawah memberi contoh dari Kedai Buku untuk tiap karakteristik.',
      ),
      table(
        ['Karakteristik', 'Artinya', 'Contoh pertanyaan di Kedai Buku'],
        [
          [
            'Performance efficiency',
            'Kecepatan dan pemakaian sumber daya',
            'Berapa lama daftar buku tampil saat seratus orang membuka bersamaan?',
          ],
          [
            'Compatibility',
            'Bisa hidup berdampingan dan bertukar data dengan sistem lain',
            'Apakah halaman tampil benar di Chrome, Firefox, dan Safari?',
          ],
          [
            'Usability (interaction capability)',
            'Mudah dipahami dan dipakai',
            'Apakah pembeli baru tahu langkah memesan tanpa bertanya?',
          ],
          [
            'Reliability',
            'Tetap bekerja dalam jangka panjang dan saat ada gangguan',
            'Apa yang terjadi pada pesanan kalau server mati di tengah penyimpanan?',
          ],
          [
            'Security',
            'Melindungi data dari pihak yang tidak berhak',
            'Bisakah Ayu melihat pesanan milik Budi?',
          ],
          [
            'Maintainability',
            'Mudah diubah dan diperbaiki',
            'Kalau aturan diskon berubah, berapa banyak bagian kode yang ikut diubah?',
          ],
          [
            'Portability (flexibility)',
            'Mudah dipindah ke lingkungan lain',
            'Apakah aplikasinya tetap jalan saat dipindah ke server dengan versi Node yang lebih baru?',
          ],
          [
            'Safety',
            'Tidak membahayakan manusia atau lingkungan',
            'Hampir tidak relevan untuk toko buku, sangat relevan untuk software alat medis',
          ],
        ],
        'Delapan karakteristik non-fungsional dari ISO/IEC 25010 seperti dikutip silabus ISTQB Foundation Level v4.0.1 bagian 2.2.2.',
      ),
      p(
        'Contoh kecil pengujian non-fungsional bisa dilakukan dengan `curl`. Opsi `-w` menyuruh `curl` mencetak informasi tambahan, dan `%{time_total}` adalah lama seluruh permintaan dalam detik.',
      ),
      code(
        'bash',
        `
        $ for i in 1 2 3; do curl -s -o /dev/null -w "%{time_total}\\n" http://localhost:3000/api/buku; done
        0.000549
        0.000627
        0.000496
        `,
      ),
      p(
        'Hasilnya sekitar setengah milidetik. Angka ini **tidak** boleh dibaca sebagai "Kedai Buku cepat". Permintaannya tidak melewati jaringan sungguhan, hanya ada satu pengguna, dan databasenya berisi lima buku. Pengujian kecepatan yang berarti butuh kondisi yang mendekati kenyataan, dan dibahas di kategori QA Automation. Yang penting di sini adalah bentuk pertanyaannya. Functional bertanya "apakah daftar bukunya benar", non-functional bertanya "seberapa cepat daftar itu sampai".',
      ),
      callout(
        'warning',
        'Bug non-fungsional sering ditemukan paling akhir',
        'Silabus ISTQB mengingatkan bahwa penemuan defect non-fungsional yang terlambat bisa mengancam keberhasilan project. Aplikasi yang semua fungsinya benar tetapi butuh sepuluh detik untuk memuat halaman tetap akan ditinggalkan pembeli. Masukkan pertanyaan non-fungsional sejak membaca requirement.',
      ),

      h2('Black-box dan white-box'),
      p(
        'Black-box testing merancang test dari spesifikasi. Tester membaca requirement "kode diskon HEMAT10 memberi potongan 10 persen", lalu menurunkan test darinya tanpa membuka kode. White-box testing merancang test dari struktur di dalam. Tester membaca kodenya, lalu memastikan setiap cabang di dalamnya pernah dijalankan.',
      ),
      p(
        'Keduanya saling melengkapi. Ketika Rina membaca kode perhitungan diskon, ia menemukan baris berikut.',
      ),
      code(
        'js',
        `
        if (kodeDiskon !== 'HEMAT10') return kirim(res, 422, { error: 'Kode diskon tidak dikenal' });
        `,
        { caption: 'Baris 141 file kedai.mjs.' },
      ),
      p(
        'Tanda `!==` membandingkan teks secara persis, termasuk huruf besar dan kecilnya. Artinya pembeli yang mengetik `hemat10` dengan huruf kecil akan ditolak. Requirement tidak menyebut apa pun soal huruf besar dan kecil, sehingga dari sudut pandang black-box Rina tidak akan berpikir mencobanya. Sudut pandang white-box memberinya pertanyaan baru, dan ia langsung membuktikannya.',
      ),
      code(
        'bash',
        `
        $ curl -s -X POST http://localhost:3000/api/pesanan -H 'Content-Type: application/json' -H "Authorization: Bearer $TOKEN" -d '{"item":[{"bukuId":2,"jumlah":1}],"kodeDiskon":"hemat10"}'
        {"error":"Kode diskon tidak dikenal"}
        `,
      ),
      p(
        'Apakah ini bug? Belum tentu. Itu tergantung keinginan pemilik toko, dan requirement-nya tidak menjawab. Temuan ini menjadi pertanyaan untuk sub-bab 1.7, tentang requirement yang belum lengkap.',
      ),

      h2('Confirmation testing dan regression testing'),
      p(
        'Setiap kali ada perubahan, baik fitur baru maupun perbaikan bug, dua jenis testing ini wajib dikerjakan. Silabus ISTQB membedakannya dengan jelas.',
      ),
      table(
        ['', 'Confirmation testing', 'Regression testing'],
        [
          [
            'Pertanyaannya',
            'Apakah defect yang diperbaiki benar-benar hilang?',
            'Apakah perubahan ini merusak bagian lain?',
          ],
          ['Yang diuji', 'Langkah yang tadinya gagal', 'Bagian di sekitar dan di luar perubahan'],
          [
            'Contoh di versi 1.4.3',
            'Umur 17 sekarang diterima',
            'Umur 16 dan 101 tetap ditolak, umur 18 dan 100 tetap diterima, email ganda tetap ditolak',
          ],
          [
            'Cocok diotomasi?',
            'Kadang, kalau langkahnya akan dipakai lagi',
            'Sangat cocok, karena dijalankan berulang di setiap rilis',
          ],
        ],
      ),
      p(
        'Silabus menyarankan analisis dampak sebelum regression testing, yaitu memperkirakan bagian mana saja yang bisa terdampak perubahan itu. Perubahan di aturan umur kemungkinan besar hanya memengaruhi pendaftaran, sehingga regression-nya cukup di fitur pendaftaran. Perubahan di fungsi `kirim` yang dipakai semua rute memengaruhi seluruh aplikasi, sehingga regression-nya harus jauh lebih luas.',
      ),

      h2('Smoke testing, dan istilah sanity yang membingungkan'),
      p(
        'Smoke testing adalah pemeriksaan pertama begitu sebuah build diterima. Tujuannya bukan mencari bug, melainkan memutuskan apakah build ini layak diuji lebih jauh. Kalau halaman utama saja tidak terbuka, tidak ada gunanya menghabiskan satu jam merancang pengujian diskon. Smoke test Kedai Buku cukup memeriksa tiga alamat.',
      ),
      code(
        'bash',
        `
        for alamat in / /api/versi /api/buku; do
          kode=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:3000$alamat")
          echo "$alamat -> $kode"
        done
        `,
        { filename: 'smoke.sh' },
      ),
      code(
        'bash',
        `
        $ bash smoke.sh
        / -> 200
        /api/versi -> 200
        /api/buku -> 200
        `,
        { caption: 'Kode 200 adalah cara server berkata "berhasil".' },
      ),
      p(
        'Istilah sanity testing perlu ditangani hati-hati. Ia sering terdengar di tim dan lowongan kerja, tetapi tidak didefinisikan di glosarium ISTQB, dan artinya berbeda dari satu tim ke tim lain. Kalau ketua timmu meminta sanity test, cara paling aman adalah bertanya balik, "yang dimaksud pemeriksaan cepat seluruh aplikasi, atau pemeriksaan sempit di sekitar perbaikan tadi?" Pertanyaan seperti itu bukan tanda kurang pengalaman, melainkan tanda tester yang tidak mau menebak.',
      ),

      h2('Maintenance testing'),
      p(
        'Software yang sudah dipakai pengguna tetap terus berubah. Ada perbaikan mendadak, pembaruan versi Node di server, atau perpindahan database ke server baru. Pengujian terhadap perubahan seperti ini disebut maintenance testing. Silabus ISTQB menyebut cakupannya bergantung pada seberapa berisiko perubahannya dan seberapa besar sistemnya. Isinya selalu dua hal, yaitu memeriksa bahwa perubahannya berhasil, dan memeriksa bahwa bagian yang tidak berubah, yang biasanya sebagian besar sistem, tidak ikut rusak.',
      ),

      h2('Rangkuman'),
      ul(
        'Level menjawab seberapa besar yang diuji, jenis menjawab karakteristik apa yang diperiksa. Keduanya bisa digabung.',
        'Functional testing memeriksa apa yang dilakukan sistem, non-functional testing memeriksa seberapa baik sistem melakukannya.',
        'Black-box merancang test dari spesifikasi, white-box dari struktur di dalam. White-box bisa memunculkan pertanyaan yang tidak terpikir dari requirement.',
        'Confirmation testing memastikan bug yang diperbaiki hilang, regression testing memastikan bagian lain tidak ikut rusak.',
        'Smoke testing memutuskan apakah build layak diuji lebih jauh.',
        'Sanity testing tidak punya definisi resmi. Tanyakan maksudnya sebelum mengerjakannya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kembali ke pesan ketua tim di awal sub-bab. Dengan istilah yang sudah jelas, Rina mengerjakan permintaan itu dalam urutan yang benar pada Kedai Buku versi 1.4.3.',
      ),
      p(
        'Pertama smoke test. Ketiga alamat membalas 200, dan alamat versi membalas `{"versi":"1.4.3"}`, sehingga Rina yakin ia menguji build yang benar dan build itu layak diuji. Kedua confirmation testing pada bug yang dilaporkan.',
      ),
      code(
        'text',
        `
        umur 17 -> 201
        `,
      ),
      p(
        'Bug-nya hilang. Ketiga regression testing di sekitar perbaikan. Rina mencoba nilai-nilai yang tadinya sudah benar, karena perbaikan tanda pembanding sangat mudah menggeser batas yang lain tanpa sengaja.',
      ),
      code(
        'text',
        `
        umur 16 -> 422
        umur 18 -> 201
        umur 100 -> 201
        umur 101 -> 422
        {"error":"Email sudah terdaftar"}
        `,
        {
          caption:
            'Baris terakhir adalah pendaftaran ulang dengan email ayu@contoh.id yang sudah ada.',
        },
      ),
      p(
        'Semua berperilaku sama seperti sebelum perbaikan. Perhatikan perubahan di kode versi 1.4.3 hanya satu tanda, dari `<=` menjadi `<`. Karena perubahannya sekecil itu dan hanya menyentuh fungsi pendaftaran, analisis dampaknya sempit, dan regression di fitur pendaftaran sudah cukup. Seluruh pekerjaan ini selesai dalam beberapa menit karena urutannya jelas.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Smoke test punya jebakan yang berbahaya. Skrip `smoke.sh` di atas dijalankan saat server Kedai Buku sedang mati.',
      ),
      code(
        'bash',
        `
        $ bash smoke.sh
        / -> 000
        /api/versi -> 000
        /api/buku -> 000
        $ echo $?
        0
        `,
      ),
      p(
        'Kode `000` adalah cara `curl` berkata tidak ada balasan sama sekali, karena tidak ada server yang bisa dihubungi. Manusia yang membacanya akan langsung tahu ada masalah. Tetapi exit code skripnya 0, artinya berhasil. Kalau skrip ini dijalankan otomatis di pipeline CI, pipeline akan menganggap smoke test lulus dan melanjutkan rilis ke server yang mati. Skrip test yang tidak bisa gagal adalah defect di dalam testware itu sendiri.',
      ),
      p(
        'Perbaikannya adalah membuat skrip memeriksa setiap kode balasan dan keluar dengan kode 1 kalau ada yang bukan 200.',
      ),
      code(
        'bash',
        `
        gagal=0
        for alamat in / /api/versi /api/buku; do
          kode=$(curl -s -o /dev/null -w '%{http_code}' "http://localhost:3000$alamat")
          echo "$alamat -> $kode"
          if [ "$kode" != "200" ]; then gagal=1; fi
        done
        exit $gagal
        `,
        { filename: 'smoke-baik.sh' },
      ),
      code(
        'bash',
        `
        $ bash smoke-baik.sh
        / -> 000
        /api/versi -> 000
        /api/buku -> 000
        $ echo $?
        1
        `,
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Kode `000` dari `curl -w`',
            'Tidak ada balasan sama sekali, biasanya server mati atau alamatnya salah',
            'Nyalakan server atau periksa alamat dan port-nya',
          ],
          [
            'Semua `000` tetapi exit code 0',
            'Skrip hanya mencetak hasil, tidak pernah memutuskan gagal',
            'Bandingkan setiap hasil dengan yang diharapkan dan keluar dengan kode 1 bila ada yang berbeda',
          ],
          [
            '`Kode diskon tidak dikenal` untuk `hemat10`',
            'Perbandingan teks yang membedakan huruf besar dan kecil',
            'Belum tentu bug. Tanyakan ke pemilik toko, lalu tuliskan jawabannya di requirement',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Hampir semua kesalahan di bawah berasal dari memakai nama jenis testing tanpa memikirkan pertanyaan yang dijawabnya.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya mencoba ulang bug-nya setelah perbaikan',
            'Bug-nya sudah tidak muncul',
            'Itu baru confirmation testing. Tanpa regression, kerusakan di bagian lain tidak terlihat',
          ],
          [
            'Menguji ulang seluruh aplikasi untuk setiap perbaikan kecil',
            'Biar benar-benar aman',
            'Waktu habis. Analisis dampak menentukan seberapa luas regression yang dibutuhkan',
          ],
          [
            'Menganggap smoke test sebagai pengujian lengkap',
            'Semua alamat membalas 200',
            'Smoke test hanya memutuskan build layak diuji, bukan bahwa fiturnya benar',
          ],
          [
            'Menulis skrip pemeriksaan yang hanya mencetak hasil',
            'Hasilnya bisa dibaca',
            'Pipeline tidak membaca layar. Skrip yang exit code-nya selalu 0 tidak pernah gagal',
          ],
          [
            'Mengabaikan pertanyaan non-fungsional karena tidak ada di requirement',
            'Yang diminta kan fungsinya',
            'Aplikasi yang lambat atau tidak bisa dipakai lewat keyboard tetap gagal di tangan pengguna',
          ],
          [
            'Memakai istilah sanity tanpa menyepakati artinya',
            'Semua orang di tim memakainya',
            'Setiap orang bisa membayangkan pekerjaan yang berbeda. Sepakati maksudnya dulu',
          ],
        ],
      ),
      p(
        'Baris keempat adalah kesalahan yang paling mahal, karena ia baru terasa di saat yang paling buruk, yaitu ketika server produksi mati dan pipeline tetap melaporkan semuanya lulus. Setiap kali menulis skrip pemeriksaan, uji juga skripnya sendiri dalam keadaan gagal, persis seperti yang dilakukan di bagian sebelumnya.',
      ),
      callout(
        'tip',
        'Urutan kerja setelah menerima build baru',
        'Smoke test dulu untuk memastikan build layak diuji. Lalu confirmation testing untuk setiap bug yang katanya sudah diperbaiki. Lalu regression testing seluas hasil analisis dampaknya. Baru sesudah itu mulai menguji fitur baru. Urutan ini mencegah kamu menghabiskan waktu pada build yang ternyata rusak sejak awal.',
      ),

      references(
        {
          label: 'functional testing',
          href: 'https://glossary.istqb.org/en_US/term/functional-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'non-functional testing',
          href: 'https://glossary.istqb.org/en_US/term/non-functional-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'regression testing',
          href: 'https://glossary.istqb.org/en_US/term/regression-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'confirmation testing',
          href: 'https://glossary.istqb.org/en_US/term/confirmation-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'smoke testing',
          href: 'https://glossary.istqb.org/en_US/term/smoke-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'curl man page, opsi --write-out',
          href: 'https://curl.se/docs/manpage.html',
          source: 'curl',
          note: 'Daftar variabel seperti `%{http_code}` dan `%{time_total}` yang dipakai di sub-bab ini',
        },
      ),
    ],
  ),
  written(
    'membaca-requirement',
    'Membaca Requirement dan Acceptance Criteria',
    14,
    'Cara membaca dokumen requirement dengan kacamata tester, menemukan bagian yang kabur sebelum menjadi kode, dan menulis acceptance criteria yang bisa diuji.',
    [
      p(
        'Seorang pembeli Kedai Buku memesan dua buku senilai Rp165.000 dan memakai kode HEMAT10. Ia mendapat potongan Rp16.500, sehingga belanjanya menjadi Rp148.500, dan ongkos kirimnya gratis. Pembeli lain memesan satu buku senilai Rp45.000 dengan kode yang sama. Pesanannya diterima, potongannya Rp0, dan tidak ada pesan apa pun yang menjelaskan kenapa. Ia mengira kode diskonnya rusak lalu menulis keluhan.',
      ),
      p(
        'Kedua kejadian itu bukan karena developer ceroboh. Developer menulis kode persis sesuai dokumen requirement. Masalahnya, dokumen itu sendiri tidak menjawab dua pertanyaan, yaitu gratis ongkir dihitung dari belanja sebelum atau sesudah diskon, dan apa yang terjadi kalau kode diskon dipakai di bawah batas belanja. Developer terpaksa menebak, dan tebakannya tidak sama dengan keinginan pemilik toko.',
      ),
      p(
        'Sub-bab ini mengajarkan cara membaca requirement dengan kacamata tester, yaitu mencari pertanyaan yang belum terjawab sebelum pertanyaan itu berubah menjadi kode, lalu menuliskan jawabannya sebagai acceptance criteria yang bisa diuji. Di akhir sub-bab, dokumen requirement Kedai Buku akan naik versi, dan versi baru itulah yang dipakai sepanjang Bab 2.',
      ),

      terms(
        {
          term: 'requirement specification',
          meaning:
            'Dokumen yang mengumpulkan requirement sebuah software, dibaca "rikwairmen spesifikeisyen". Bentuknya bisa dokumen panjang bernomor, kumpulan tiket di papan tugas, atau halaman wiki tim. Dokumen requirement Kedai Buku di sub-bab ini memakai bentuk daftar bernomor seperti R1.3 dan R3.4, supaya setiap aturan bisa dirujuk dengan tepat di laporan bug.',
        },
        {
          term: 'test basis',
          meaning:
            'Segala sumber yang dipakai sebagai dasar menentukan apa yang diuji dan apa hasil yang diharapkan, dibaca "tes beisis". Requirement adalah test basis yang paling umum, tetapi desain tampilan, dokumentasi API, dan kesepakatan di rapat juga bisa menjadi test basis. Test basis yang kabur menghasilkan expected result yang kabur.',
        },
        {
          term: 'user story',
          meaning:
            'Cara menulis kebutuhan dari sudut pandang pengguna, dibaca "yuser stori". Bentuk yang paling umum adalah "Sebagai [peran], saya ingin [tujuan], supaya [manfaat]". Contohnya, "Sebagai pembeli, saya ingin memakai kode diskon, supaya belanja saya lebih murah." User story biasanya dilengkapi acceptance criteria.',
        },
        {
          term: 'acceptance criteria',
          meaning:
            'Syarat-syarat yang harus dipenuhi sebuah fitur supaya diterima oleh stakeholder, dibaca "akseptans kraiteria". Silabus ISTQB menyebutnya bisa dipandang sebagai kondisi yang harus diperiksa oleh test. Contohnya, "kode HEMAT10 di bawah belanja Rp100.000 ditolak dengan pesan yang menjelaskan batas belanjanya".',
        },
        {
          term: 'Given, When, Then',
          meaning:
            'Pola menulis acceptance criteria berbentuk skenario. Given menyebut keadaan awal, When menyebut tindakan, Then menyebut hasil yang diharapkan. Pola ini berasal dari BDD dan disukai karena bisa dibaca pemilik toko, developer, dan tester dengan pemahaman yang sama.',
        },
        {
          term: 'review',
          meaning:
            'Bentuk static testing berupa membaca dan memeriksa produk kerja dengan teliti, dibaca "riviu". Review bisa santai, misalnya rekan kerja membaca dokumen lalu memberi komentar, atau formal dengan peran dan langkah yang ditetapkan. Temuan review disebut anomali dulu, karena belum tentu semuanya defect.',
        },
        {
          term: 'testability',
          meaning:
            'Seberapa mudah sesuatu diuji, dibaca "testabiliti". Requirement yang testable bisa diubah menjadi pemeriksaan dengan hasil ya atau tidak. "Halaman harus cepat" tidak testable karena tidak ada yang bisa memutuskan kapan ia lulus. "Daftar buku tampil dalam dua detik pada koneksi 4G" testable.',
        },
        {
          term: 'product owner',
          meaning:
            'Orang yang memutuskan apa yang dibangun dan urutannya, terutama di tim yang memakai Scrum, dibaca "prodak oner". Di Kedai Buku perannya dipegang pemilik toko sendiri. Dialah yang menjawab pertanyaan tester tentang requirement yang kabur.',
        },
      ),

      h2('Dokumen requirement Kedai Buku'),
      p(
        'Berikut dokumen requirement Kedai Buku versi 1.2, versi yang dipakai developer saat membangun aplikasi versi 1.4.2. Bacalah pelan-pelan. Di bagian berikutnya kamu akan diajak mencari apa yang kurang darinya.',
      ),
      table(
        ['Nomor', 'Bunyi requirement'],
        [
          ['R1.1', 'Nama wajib diisi, 2 sampai 50 karakter.'],
          [
            'R1.2',
            'Email wajib diisi dengan format yang valid dan belum pernah dipakai akun lain.',
          ],
          ['R1.3', 'Umur pengguna minimal 17 tahun dan maksimal 100 tahun.'],
          ['R1.4', 'Password 8 sampai 64 karakter dan memuat minimal satu angka.'],
          ['R2.1', 'Pengguna masuk dengan email dan password.'],
          [
            'R2.2',
            'Bila gagal masuk, tampilkan pesan yang sama tanpa memberi tahu bagian mana yang salah.',
          ],
          ['R3.1', 'Satu pesanan berisi satu buku atau lebih. Jumlah tiap buku 1 sampai 10.'],
          ['R3.2', 'Jumlah buku yang dipesan tidak boleh melebihi stok.'],
          [
            'R3.3',
            'Kode diskon HEMAT10 memberi potongan 10 persen untuk belanja minimal Rp100.000, dengan potongan paling banyak Rp25.000.',
          ],
          ['R3.4', 'Ongkos kirim Rp15.000, gratis untuk belanja minimal Rp150.000.'],
          ['R3.5', 'Pengguna hanya bisa melihat pesanannya sendiri.'],
          ['R4.1', 'Pesanan baru berstatus dibuat.'],
          [
            'R4.2',
            'Status berpindah dari dibuat ke dibayar, dari dibayar ke dikirim, dan dari dikirim ke selesai.',
          ],
          ['R4.3', 'Pesanan bisa dibatalkan selama belum dikirim.'],
          ['R4.4', 'Pesanan yang sudah selesai atau dibatalkan tidak bisa diubah lagi.'],
        ],
        'Requirement Kedai Buku versi 1.2. Dokumen ini dirujuk sepanjang kategori QA Basic.',
      ),

      h2('Defect yang bisa bersembunyi di dokumen'),
      p(
        'Silabus ISTQB menyebut jenis defect requirement yang lebih mudah dan lebih murah ditemukan lewat static testing, yaitu ketidakkonsistenan, kekaburan, pertentangan, bagian yang terlewat, ketidaktepatan, dan pengulangan. Dokumen Kedai Buku memuat beberapa di antaranya.',
      ),
      table(
        ['Jenis', 'Artinya', 'Contoh di dokumen Kedai Buku'],
        [
          [
            'Kekaburan',
            'Kalimat bisa diartikan lebih dari satu cara',
            'R3.4 tidak menyebut "belanja" dihitung sebelum atau sesudah potongan diskon',
          ],
          [
            'Bagian yang terlewat',
            'Ada keadaan yang tidak dijawab sama sekali',
            'R3.3 tidak menyebut apa yang terjadi kalau HEMAT10 dipakai di bawah Rp100.000, dan apakah `hemat10` dengan huruf kecil diterima',
          ],
          [
            'Bagian yang terlewat',
            'Ada keadaan yang tidak dijawab sama sekali',
            'R4.3 tidak menyebut apakah stok buku dikembalikan ketika pesanan dibatalkan',
          ],
          [
            'Bagian yang terlewat',
            'Ada keadaan yang tidak dijawab sama sekali',
            'R1.2 tidak menyebut apakah `Ayu@contoh.id` dan `ayu@contoh.id` dianggap email yang sama',
          ],
          [
            'Bagian yang terlewat',
            'Seluruh kelompok kebutuhan tidak disebut',
            'Tidak ada satu pun requirement non-fungsional, misalnya kecepatan halaman atau bisa dipakai lewat keyboard',
          ],
          [
            'Ketidaktepatan',
            'Kata yang dipakai tidak cukup tepat untuk diuji',
            'R1.3 tidak menyebut apakah umur boleh berupa pecahan seperti 17,5, atau harus bilangan bulat',
          ],
        ],
      ),
      p(
        'Perhatikan bahwa tidak satu pun temuan di atas membutuhkan aplikasi yang berjalan. Semuanya ditemukan dengan membaca, dan setiap temuan bisa dijawab pemilik toko dalam satu kalimat. Bandingkan dengan biaya menemukannya lewat keluhan pembeli seperti di awal sub-bab.',
      ),

      h2('Membaca requirement seperti tester'),
      p(
        'Developer membaca requirement untuk tahu apa yang harus dibangun. Tester membaca requirement yang sama untuk tahu di mana ia bisa salah dipahami. Pertanyaan-pertanyaan berikut bisa dipakai pada hampir setiap requirement.',
      ),
      ul(
        '**Bagaimana saya tahu ini sudah benar?** Kalau tidak bisa dijawab dengan contoh konkret, requirement-nya belum testable.',
        '**Apa yang terjadi tepat di batasnya?** Untuk setiap angka minimal atau maksimal, apakah nilai batas itu sendiri termasuk.',
        '**Apa yang terjadi kalau masukannya tidak sah?** Kosong, terlalu panjang, huruf di tempat angka, atau angka negatif.',
        '**Apa yang terjadi kalau dua aturan bertemu?** Diskon dan gratis ongkir, misalnya, saling memengaruhi.',
        '**Siapa yang melakukannya?** R4.2 menyebut status berpindah, tetapi tidak menyebut siapa yang memindahkannya.',
        '**Apa yang sama sekali tidak disebut?** Bagian yang terlewat paling sulit ditemukan karena tidak ada kalimat yang bisa dicurigai.',
      ),
      callout(
        'info',
        'Temuan review adalah pertanyaan, bukan tuduhan',
        'Silabus ISTQB menyebut temuan review sebagai anomali, karena belum tentu semuanya defect. Bisa jadi pemilik toko punya jawaban yang jelas, hanya lupa menuliskannya. Sampaikan temuanmu sebagai pertanyaan, misalnya "untuk R3.4, belanja dihitung sebelum atau sesudah diskon?", bukan "R3.4 salah".',
      ),

      h2('User story dan acceptance criteria'),
      p(
        'Banyak tim tidak menulis dokumen requirement panjang, melainkan user story yang dilengkapi acceptance criteria. Silabus ISTQB menyebut tiga unsur penting user story, yang sering disebut 3C, yaitu Card sebagai tempat menuliskannya, Conversation sebagai diskusi tentang cara pemakaiannya, dan Confirmation sebagai acceptance criteria-nya. Silabus juga menyebut ciri user story yang baik dengan singkatan INVEST, salah satunya *Testable*. Kalau tidak ada yang tahu cara mengujinya, user story itu belum cukup jelas.',
      ),
      p(
        'Menurut silabus yang sama, acceptance criteria dipakai untuk menetapkan cakupan fitur, menyamakan pemahaman stakeholder, menggambarkan skenario yang berhasil maupun yang gagal, menjadi dasar acceptance testing, dan membantu perencanaan. Ada dua bentuk penulisan yang paling umum.',
      ),
      table(
        ['Bentuk', 'Ciri', 'Cocok untuk'],
        [
          [
            'Berbentuk skenario',
            'Memakai pola Given, When, Then',
            'Alur dengan urutan langkah, misalnya memesan lalu membayar',
          ],
          [
            'Berbentuk aturan',
            'Daftar poin yang bisa dicentang, atau tabel masukan dan hasilnya',
            'Aturan dengan banyak kombinasi, misalnya perhitungan diskon dan ongkir',
          ],
        ],
      ),
      p(
        'Kedua bentuk boleh dipakai, bahkan bentuk lain buatan tim sendiri, asalkan acceptance criteria-nya jelas dan tidak bisa diartikan dua cara. Contoh lengkap keduanya ada di studi kasus di bawah.',
      ),

      h2('Review, cara tim memeriksa dokumen bersama'),
      p(
        'Membaca sendiri adalah awal yang baik, tetapi review yang melibatkan beberapa orang menemukan lebih banyak, karena setiap orang membawa sudut pandang berbeda. Silabus ISTQB menyebut lima kegiatan dalam proses review.',
      ),
      steps(
        {
          title: 'Perencanaan',
          body: 'Menentukan dokumen apa yang di-review, bagian mana yang difokuskan, siapa yang terlibat, dan kapan selesai.',
        },
        {
          title: 'Memulai review',
          body: 'Memastikan setiap peserta punya akses ke dokumennya dan paham perannya.',
        },
        {
          title: 'Review individu',
          body: 'Setiap peserta membaca sendiri dan mencatat anomali, saran, dan pertanyaan.',
        },
        {
          title: 'Komunikasi dan analisis',
          body: 'Seluruh anomali dibahas bersama. Untuk setiap anomali diputuskan apakah ia defect, siapa yang menindaklanjuti, dan apa tindakannya.',
        },
        {
          title: 'Perbaikan dan pelaporan',
          body: 'Dokumen diperbaiki, dan setiap defect dicatat supaya tindak lanjutnya bisa dipantau.',
        },
      ),
      p(
        'Untuk tim kecil seperti Kedai Buku, kelima kegiatan ini bisa selesai dalam satu jam. Tester membaca dokumen pagi hari, mencatat pertanyaan, lalu membahasnya dengan pemilik toko dan developer di siang hari.',
      ),

      h2('Rangkuman'),
      ul(
        'Requirement adalah test basis utama. Requirement yang kabur menghasilkan expected result yang kabur, dan developer terpaksa menebak.',
        'Defect di dokumen meliputi kekaburan, bagian yang terlewat, pertentangan, ketidaktepatan, dan pengulangan. Semuanya bisa ditemukan tanpa menjalankan aplikasi.',
        'Tester membaca requirement dengan bertanya di mana ia bisa salah dipahami, terutama di batas angka, masukan tidak sah, dan pertemuan dua aturan.',
        'Acceptance criteria adalah syarat penerimaan fitur, ditulis berbentuk skenario Given, When, Then atau berbentuk aturan.',
        'Temuan review disampaikan sebagai pertanyaan, karena belum tentu semuanya defect.',
      ),

      h2('Studi kasus di project nyata'),
      p('Rina membawa tiga pertanyaan tentang kode diskon ke pemilik Kedai Buku. Ini jawabannya.'),
      table(
        ['Pertanyaan Rina', 'Jawaban pemilik toko'],
        [
          [
            'Gratis ongkir dihitung dari belanja sebelum atau sesudah potongan diskon?',
            'Sesudah potongan. Yang penting uang yang benar-benar dibayar pembeli untuk bukunya.',
          ],
          [
            'Kalau HEMAT10 dipakai di bawah Rp100.000, apa yang terjadi?',
            'Tolak pesanannya dan beri tahu pembeli bahwa kode itu hanya berlaku untuk belanja minimal Rp100.000.',
          ],
          [
            'Apakah `hemat10` dengan huruf kecil diterima?',
            'Ya. Huruf besar atau kecil tidak boleh jadi alasan pembeli gagal dapat diskon.',
          ],
        ],
      ),
      p(
        'Jawaban itu dituliskan kembali sebagai requirement versi 1.3. Dua aturan yang berubah ditulis ulang dalam bentuk aturan, supaya bisa langsung diuji.',
      ),
      code(
        'text',
        `
        R3.3 (versi 1.3) Kode diskon HEMAT10
          - Huruf besar dan kecil tidak dibedakan. HEMAT10, hemat10, dan Hemat10 sama.
          - Potongan 10 persen dari subtotal, untuk subtotal minimal Rp100.000.
          - Potongan paling banyak Rp25.000.
          - Subtotal di bawah Rp100.000 dengan kode HEMAT10 ditolak dengan pesan
            bahwa kode hanya berlaku untuk belanja minimal Rp100.000.

        R3.4 (versi 1.3) Ongkos kirim
          - Rp15.000 bila subtotal dikurangi potongan di bawah Rp150.000.
          - Gratis bila subtotal dikurangi potongan minimal Rp150.000.
        `,
      ),
      p(
        'Satu skenario penting juga ditulis dalam bentuk Given, When, Then, karena pemilik toko ingin bisa membacanya sendiri.',
      ),
      code(
        'text',
        `
        Skenario: kode diskon di bawah batas belanja
          Given pembeli sudah login
            And keranjangnya berisi 1 Kumpulan Cerpen Senja seharga Rp45.000
          When ia memesan dengan kode HEMAT10
          Then pesanan ditolak
            And pembeli melihat pesan bahwa HEMAT10 hanya berlaku untuk belanja minimal Rp100.000
        `,
      ),
      p(
        'Sekarang ada expected result yang jelas, dan Rina bisa membandingkannya dengan Kedai Buku versi 1.4.2 yang sedang berjalan. Dua pesanan di awal sub-bab ini adalah hasil sungguhannya.',
      ),
      code(
        'text',
        `
        {"id":3,"subtotal":45000,"potongan":0,"ongkir":15000,"total":60000,"status":"dibuat"}
        {"id":4,"subtotal":165000,"potongan":16500,"ongkir":0,"total":148500,"status":"dibuat"}
        `,
        {
          caption:
            'Baris pertama memakai HEMAT10 untuk satu buku Rp45.000. Baris kedua memakai HEMAT10 untuk dua buku senilai Rp165.000.',
        },
      ),
      p(
        'Baris pertama seharusnya ditolak menurut versi 1.3, tetapi diterima tanpa pesan. Baris kedua seharusnya dikenai ongkir Rp15.000 karena belanja sesudah potongan hanya Rp148.500, tetapi ongkirnya Rp0. Ditambah kode `hemat10` huruf kecil yang ditolak, ada tiga perbedaan antara aplikasi dan requirement baru. Ketiganya kini menjadi bug yang sah untuk dilaporkan, dan Bab 2 akan memperlihatkan teknik yang menemukannya secara sistematis, termasuk satu bug lain di aturan yang sama.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Requirement yang kabur sering terlihat di aplikasi bukan sebagai pesan error, melainkan sebagai tidak adanya pesan.',
      ),
      code(
        'text',
        `
        {"error":"Kode diskon tidak dikenal"}
        {"id":3,"subtotal":45000,"potongan":0,"ongkir":15000,"total":60000,"status":"dibuat"}
        `,
      ),
      p(
        'Pesan pertama muncul untuk kode `hemat10` dengan huruf kecil. Bagi pembeli, pesan ini menyesatkan, karena kodenya dikenal, hanya ditulis dengan huruf yang berbeda. Pesannya benar menurut kode, tetapi salah menurut keinginan pemilik toko.',
      ),
      p(
        'Baris kedua lebih berbahaya justru karena tidak ada pesan error sama sekali. Pembeli mengetik kode diskon, pesanan berhasil, tetapi potongannya nol tanpa penjelasan. Failure yang diam seperti ini tidak pernah muncul di laporan error mana pun. Ia hanya muncul sebagai keluhan pembeli atau pembeli yang tidak kembali lagi. Tester yang hanya mencari tulisan merah tidak akan pernah menemukannya.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Kode diskon tidak dikenal` untuk `hemat10`',
            'Kode membandingkan teks persis, sedangkan requirement versi 1.3 tidak membedakan huruf besar dan kecil',
            'Laporkan sebagai bug terhadap R3.3 versi 1.3',
          ],
          [
            'Pesanan diterima dengan `potongan` 0 padahal memakai kode diskon',
            'Requirement versi 1.2 tidak menyebut perilaku di bawah batas belanja, dan developer memilih diam',
            'Laporkan sebagai bug terhadap R3.3 versi 1.3, yang mewajibkan penolakan dengan pesan',
          ],
          [
            '`ongkir` 0 untuk belanja sesudah potongan Rp148.500',
            'Aplikasi menghitung gratis ongkir dari subtotal sebelum potongan',
            'Laporkan sebagai bug terhadap R3.4 versi 1.3',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan saat membaca requirement biasanya berasal dari rasa sungkan bertanya atau terlalu cepat menebak.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menebak sendiri maksud requirement yang kabur',
            'Tidak enak terus bertanya',
            'Tebakanmu dan tebakan developer bisa berbeda, dan keduanya bisa berbeda dari keinginan pemilik',
          ],
          [
            'Hanya membaca kalimat yang ada',
            'Itu yang ditulis',
            'Bagian yang terlewat justru tidak punya kalimat. Tanyakan keadaan yang tidak disebut',
          ],
          [
            'Menyampaikan temuan review sebagai kesalahan penulisnya',
            'Dokumennya memang kurang',
            'Penulisnya defensif dan diskusi melenceng. Sampaikan sebagai pertanyaan',
          ],
          [
            'Menyimpan jawaban pemilik toko hanya di kepala',
            'Sudah dengar sendiri jawabannya',
            'Developer dan tester lain tidak tahu. Tulis jawabannya kembali ke dokumen sebagai versi baru',
          ],
          [
            'Menganggap tidak ada bug karena tidak ada pesan error',
            'Semua permintaan berhasil',
            'Failure yang diam, seperti potongan nol tanpa penjelasan, tidak pernah memunculkan pesan',
          ],
        ],
      ),
      p(
        'Baris keempat sering terlupa, padahal akibatnya panjang. Jawaban yang hanya hidup di percakapan akan hilang begitu orangnya pindah tim, dan pertanyaan yang sama akan ditanyakan lagi enam bulan kemudian. Requirement versi 1.3 di studi kasus tadi adalah bentuk yang benar, karena jawabannya kini bisa dibaca dan diuji siapa saja.',
      ),
      callout(
        'tip',
        'Ubah setiap jawaban menjadi contoh',
        'Begitu pemilik toko menjawab, minta satu contoh angka. "Sesudah potongan" menjadi jelas begitu ditulis sebagai "belanja Rp165.000 dengan potongan Rp16.500 dikenai ongkir Rp15.000". Contoh angka tidak bisa diartikan dua cara, dan langsung bisa menjadi test case.',
      ),

      references(
        {
          label: 'acceptance criteria',
          href: 'https://glossary.istqb.org/en_US/term/acceptance-criteria',
          source: 'ISTQB Glossary',
        },
        {
          label: 'test basis',
          href: 'https://glossary.istqb.org/en_US/term/test-basis',
          source: 'ISTQB Glossary',
        },
        {
          label: 'static testing',
          href: 'https://glossary.istqb.org/en_US/term/static-testing',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bab 3 silabusnya membahas static testing dan review, bagian 4.5 membahas user story dan acceptance criteria',
        },
      ),
    ],
  ),
  written(
    'praktik-membedah-requirement',
    'Praktik: Membedah Requirement Kedai Buku',
    13,
    'Latihan lengkap dari dokumen requirement mentah sampai daftar kondisi uji, pertanyaan, risiko, dan acceptance criteria yang siap dipakai.',
    [
      p(
        'Pemilik Kedai Buku mengirim pesan pagi ini. "Fitur status pesanan akan mulai dikerjakan minggu depan. Tolong dicek dulu requirement-nya, dan sekalian fitur pendaftaran yang sering dikeluhkan." Belum ada kode baru yang bisa dijalankan. Yang ada hanya dokumen requirement versi 1.3 dan aplikasi versi 1.4.2 yang sedang berjalan.',
      ),
      p(
        'Sub-bab ini adalah latihan menyeluruh untuk seluruh Bab 1. Kamu akan membedah dua kelompok requirement, yaitu R1 tentang pendaftaran dan R4 tentang status pesanan, dalam enam langkah. Hasil akhirnya adalah bahan kerja yang nyata, yaitu daftar kondisi uji, daftar pertanyaan untuk pemilik toko, penilaian risiko, dan acceptance criteria. Bahan inilah yang akan dipakai untuk merancang test case di Bab 2.',
      ),
      p(
        'Kerjakan setiap langkah sendiri lebih dulu di kertas atau di catatan, baru bandingkan dengan contoh jawaban di bawahnya. Contoh jawaban bukan satu-satunya jawaban benar. Kalau kamu menemukan pertanyaan yang tidak ada di contoh, itu justru tanda kamu membaca dengan teliti.',
      ),

      terms(
        {
          term: 'test condition',
          meaning:
            'Satu hal yang bisa diuji dari sebuah requirement, dibaca "tes kondisyen". Satu requirement biasanya melahirkan beberapa test condition. R1.3 tentang umur, misalnya, melahirkan test condition "umur di bawah 17 ditolak", "umur 17 sampai 100 diterima", dan "umur di atas 100 ditolak". Test condition menjawab apa yang diuji, sedangkan test case di Bab 2 menjawab bagaimana mengujinya.',
        },
        {
          term: 'risk (risiko)',
          meaning:
            'Kemungkinan terjadinya sesuatu yang merugikan, dinilai dari dua sisi, yaitu seberapa mungkin terjadi dan seberapa besar akibatnya. Silabus ISTQB menyebut kedua sisi itu *likelihood* dan *impact*. Salah hitung total harga di Kedai Buku punya akibat besar karena menyangkut uang, sehingga risikonya tinggi meskipun kodenya pendek.',
        },
        {
          term: 'traceability',
          meaning:
            'Kemampuan menghubungkan setiap test dengan requirement asalnya, dan sebaliknya, dibaca "treisabiliti". Dengan menulis nomor requirement seperti R4.3 di setiap test condition, kamu bisa menjawab pertanyaan "requirement mana yang belum diuji sama sekali?" Dibahas lebih lanjut di sub-bab 2.7.',
        },
        {
          term: 'Definition of Ready',
          meaning:
            'Kesepakatan tim tentang syarat sebuah tugas boleh mulai dikerjakan, dibaca "definisyen of redi". Contohnya, "setiap user story punya acceptance criteria yang testable dan semua pertanyaan tester sudah terjawab". Latihan di sub-bab ini pada dasarnya membantu requirement Kedai Buku memenuhi syarat seperti itu sebelum developer mulai bekerja.',
        },
        {
          term: 'actor (pelaku)',
          meaning:
            'Siapa atau apa yang melakukan sebuah tindakan di dalam sistem, misalnya pembeli, admin toko, atau sistem pembayaran otomatis. Requirement yang tidak menyebut pelakunya, seperti "status berpindah dari dibuat ke dibayar", menyisakan pertanyaan siapa yang boleh memindahkannya, dan pertanyaan itu sering berujung pada celah keamanan.',
        },
      ),

      h2('Langkah 1, tandai kata kunci'),
      p(
        'Baca R1 dan R4 sekali lagi di sub-bab 1.7, lalu tandai setiap angka, setiap kata pembatas seperti minimal, maksimal, sampai, selama, dan hanya, serta setiap kata kerja yang menggambarkan perubahan keadaan. Kata-kata inilah yang paling sering menyembunyikan masalah.',
      ),
      table(
        ['Requirement', 'Kata kunci yang ditandai', 'Kenapa penting'],
        [
          [
            'R1.1',
            '2 sampai 50, karakter',
            'Batas angka, dan arti karakter belum jelas untuk spasi',
          ],
          [
            'R1.2',
            'format yang valid, belum pernah dipakai',
            'Valid menurut aturan siapa, dan apakah huruf besar dibedakan',
          ],
          ['R1.3', 'minimal 17, maksimal 100', 'Dua batas, dan jenis angkanya belum jelas'],
          ['R1.4', '8 sampai 64, minimal satu angka', 'Dua batas panjang dan satu aturan isi'],
          ['R4.2', 'berpindah dari, ke', 'Perubahan keadaan tanpa pelaku'],
          [
            'R4.3',
            'dibatalkan, selama belum dikirim',
            'Pembatas waktu, dan akibat pada stok belum disebut',
          ],
          [
            'R4.4',
            'selesai atau dibatalkan, tidak bisa diubah lagi',
            'Keadaan akhir, dan arti "diubah" belum jelas',
          ],
        ],
      ),

      h2('Langkah 2, turunkan test condition'),
      p(
        'Untuk setiap requirement, tuliskan hal-hal yang bisa diperiksa dengan jawaban ya atau tidak. Jangan pikirkan dulu data persisnya. Itu pekerjaan Bab 2.',
      ),
      table(
        ['Nomor', 'Test condition', 'Berasal dari'],
        [
          ['TC-R1.1-a', 'Nama 2 sampai 50 karakter diterima', 'R1.1'],
          ['TC-R1.1-b', 'Nama kosong, 1 karakter, atau lebih dari 50 karakter ditolak', 'R1.1'],
          ['TC-R1.2-a', 'Email dengan format tidak valid ditolak', 'R1.2'],
          ['TC-R1.2-b', 'Email yang sudah terdaftar ditolak', 'R1.2'],
          ['TC-R1.3-a', 'Umur 17 sampai 100 diterima', 'R1.3'],
          ['TC-R1.3-b', 'Umur di bawah 17 atau di atas 100 ditolak', 'R1.3'],
          ['TC-R1.4-a', 'Password 8 sampai 64 karakter yang memuat angka diterima', 'R1.4'],
          [
            'TC-R1.4-b',
            'Password terlalu pendek, terlalu panjang, atau tanpa angka ditolak',
            'R1.4',
          ],
          ['TC-R4.1', 'Pesanan baru berstatus dibuat', 'R4.1'],
          ['TC-R4.2', 'Ketiga perpindahan maju diterima berurutan', 'R4.2'],
          ['TC-R4.3-a', 'Pesanan berstatus dibuat atau dibayar bisa dibatalkan', 'R4.3'],
          ['TC-R4.3-b', 'Pesanan berstatus dikirim tidak bisa dibatalkan', 'R4.3'],
          ['TC-R4.4', 'Pesanan selesai atau dibatalkan menolak perubahan status apa pun', 'R4.4'],
        ],
      ),
      p(
        'Perhatikan kolom terakhir. Menulis asal setiap test condition sejak awal adalah bentuk paling sederhana dari traceability. Begitu dokumen requirement berubah, kamu langsung tahu test condition mana yang ikut berubah.',
      ),

      h2('Langkah 3, tulis pertanyaan'),
      p(
        'Untuk setiap kata kunci yang belum jelas di langkah 1, tulis satu pertanyaan konkret. Pertanyaan yang baik bisa dijawab pemilik toko dalam satu kalimat, dan sebaiknya disertai contoh angka.',
      ),
      table(
        ['Nomor', 'Pertanyaan untuk pemilik toko'],
        [
          [
            'Q1 untuk R1.1',
            'Nama "  A  " dengan spasi di depan dan belakang dihitung 1 karakter atau 5 karakter?',
          ],
          ['Q2 untuk R1.2', 'Apakah Ayu@contoh.id dan ayu@contoh.id dianggap email yang sama?'],
          [
            'Q3 untuk R1.3',
            'Apakah umur boleh pecahan seperti 17,5? Umur diisi sebagai angka, atau dihitung dari tanggal lahir?',
          ],
          ['Q4 untuk R1.4', 'Apakah tepat 64 karakter masih diterima?'],
          [
            'Q5 untuk R4.2',
            'Siapa yang memindahkan status? Pembeli, admin toko, atau sistem pembayaran?',
          ],
          ['Q6 untuk R4.3', 'Kalau pesanan dibatalkan, apakah stok bukunya dikembalikan?'],
          ['Q7 untuk R4.4', 'Selain status, apakah isi pesanan juga dikunci setelah selesai?'],
          [
            'Q8 untuk semua',
            'Adakah syarat kecepatan, aksesibilitas, atau tampilan di ponsel yang harus dipenuhi?',
          ],
        ],
      ),
      callout(
        'warning',
        'Perilaku aplikasi bukan jawaban requirement',
        'Untuk Q6, kamu bisa saja mencobanya di aplikasi dan melihat stok dikembalikan. Itu bukan jawaban, melainkan tebakan developer yang kebetulan sudah menjadi kode. Pertanyaannya tetap diajukan ke pemilik toko, karena bisa jadi ia ingin stok baru dikembalikan setelah barang benar-benar diterima kembali di gudang.',
      ),

      h2('Langkah 4, nilai risikonya'),
      p(
        'Tidak semua test condition sama pentingnya. Untuk setiap kelompok, nilai seberapa mungkin ia salah dan seberapa besar akibatnya kalau salah. Cara menilai yang lebih rinci dibahas di Bab 4. Untuk sekarang, tinggi, sedang, dan rendah sudah cukup.',
      ),
      table(
        ['Kelompok', 'Seberapa mungkin salah', 'Seberapa besar akibatnya', 'Prioritas'],
        [
          [
            'Batas umur dan panjang (R1.1, R1.3, R1.4)',
            'Tinggi, karena batas angka sering salah tulis',
            'Sedang, calon pembeli gagal mendaftar',
            'Tinggi',
          ],
          ['Email ganda (R1.2)', 'Sedang', 'Sedang, satu orang bisa punya dua akun', 'Sedang'],
          [
            'Perpindahan status maju (R4.2)',
            'Rendah, alurnya lurus',
            'Tinggi, pesanan bisa macet',
            'Sedang',
          ],
          [
            'Pembatalan (R4.3)',
            'Tinggi, aturannya bergantung waktu',
            'Tinggi, buku dikirim padahal uang dikembalikan',
            'Tinggi',
          ],
          [
            'Keadaan akhir (R4.4)',
            'Sedang',
            'Tinggi, laporan keuangan bisa berubah diam-diam',
            'Tinggi',
          ],
        ],
      ),

      h2('Langkah 5, tulis acceptance criteria'),
      p(
        'Untuk status pesanan, bentuk aturan berupa tabel paling cocok, karena isinya kombinasi keadaan asal dan keadaan tujuan. Tabel di bawah ditulis setelah pemilik toko menjawab Q5, yaitu bahwa untuk tahap ini pembeli sendiri yang memindahkan status lewat aplikasi, sebagai penyederhanaan sebelum sistem pembayaran tersedia.',
      ),
      table(
        ['Dari', 'Ke dibayar', 'Ke dikirim', 'Ke selesai', 'Ke dibatalkan'],
        [
          ['dibuat', 'Boleh', 'Tidak', 'Tidak', 'Boleh'],
          ['dibayar', 'Tidak', 'Boleh', 'Tidak', 'Boleh'],
          ['dikirim', 'Tidak', 'Tidak', 'Boleh', 'Tidak'],
          ['selesai', 'Tidak', 'Tidak', 'Tidak', 'Tidak'],
          ['dibatalkan', 'Tidak', 'Tidak', 'Tidak', 'Tidak'],
        ],
        'Acceptance criteria R4 dalam bentuk tabel. Setiap sel adalah satu hal yang bisa diuji.',
      ),
      p(
        'Satu skenario yang paling berisiko ditulis juga dalam bentuk Given, When, Then, supaya pemilik toko bisa membacanya tanpa harus memahami tabel.',
      ),
      code(
        'text',
        `
        Skenario: pesanan yang sudah dikirim tidak bisa dibatalkan
          Given pembeli punya pesanan berstatus dikirim
          When ia mencoba membatalkan pesanan itu
          Then pembatalan ditolak
            And status pesanan tetap dikirim
            And stok buku tidak berubah
        `,
      ),

      h2('Langkah 6, cek cepat ke aplikasi'),
      p(
        'Langkah terakhir bukan menguji secara menyeluruh, karena itu pekerjaan Bab 2 dan Bab 3. Tujuannya memastikan pemahamanmu tentang aplikasi cocok dengan kenyataan, sebelum kamu merancang puluhan test case di atas pemahaman yang keliru. Rina memeriksa tiga hal saja.',
      ),
      code(
        'text',
        `
        {"id":2,"subtotal":90000,"potongan":0,"ongkir":15000,"total":105000,"status":"dibuat"}
        {"id":2,"status":"dibayar"}
        {"id":2,"status":"dikirim"}
        {"id":2,"status":"selesai"}
        {"error":"Status tidak bisa berpindah dari \\"selesai\\" ke \\"dibayar\\""}
        `,
        {
          caption:
            'Membuat pesanan, memindahkan statusnya maju tiga kali, lalu mencoba mengembalikan pesanan selesai ke dibayar.',
        },
      ),
      p(
        'TC-R4.1, TC-R4.2, dan sebagian TC-R4.4 berperilaku sesuai acceptance criteria. Pemahaman Rina tentang alur status cocok dengan aplikasinya. Sel-sel lain di tabel acceptance criteria, termasuk pembatalan pesanan yang sudah dikirim, sengaja belum diperiksa di sini. Sel-sel itu akan diuji dengan teknik state transition di sub-bab 2.5.',
      ),
      h2('Daftar periksa'),
      checklist(
        'qa-basic/daftar-periksa-requirement',
        'Daftar periksa membedah requirement',
        'Setiap angka dan kata pembatas sudah ditandai',
        'Setiap requirement sudah diturunkan menjadi test condition yang bisa dijawab ya atau tidak',
        'Setiap test condition mencatat nomor requirement asalnya',
        'Setiap bagian yang kabur sudah menjadi pertanyaan konkret dengan contoh angka',
        'Pelaku setiap perubahan keadaan sudah jelas',
        'Requirement non-fungsional sudah ditanyakan, walau dokumennya tidak menyebutnya',
        'Setiap kelompok test condition sudah dinilai risikonya',
        'Jawaban pemilik toko sudah dituliskan kembali ke dokumen requirement',
      ),

      h2('Rangkuman'),
      ul(
        'Membedah requirement dimulai dari menandai angka, kata pembatas, dan kata kerja perubahan keadaan.',
        'Setiap requirement diturunkan menjadi beberapa test condition, masing-masing mencatat requirement asalnya.',
        'Bagian yang kabur diubah menjadi pertanyaan konkret, dan perilaku aplikasi bukan pengganti jawaban pemilik toko.',
        'Penilaian risiko sederhana menentukan test condition mana yang dikerjakan lebih dulu dan lebih dalam.',
        'Acceptance criteria untuk kombinasi keadaan paling jelas ditulis sebagai tabel, dan skenario paling berisiko ditulis juga sebagai Given, When, Then.',
        'Cek cepat ke aplikasi memastikan pemahaman cocok dengan kenyataan, bukan untuk menguji secara menyeluruh.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina mengirim hasil latihan ini kepada pemilik toko dan developer dalam satu pesan pendek. Perhatikan bentuknya. Setiap butir bisa dijawab atau dikerjakan tanpa membuka dokumen lain.',
      ),
      code(
        'text',
        `
        Review requirement R1 dan R4 (versi 1.3)

        Pertanyaan yang butuh jawaban sebelum pengembangan dimulai:
        - Q5 (R4.2) Siapa yang memindahkan status? Sementara saya asumsikan pembeli sendiri.
        - Q6 (R4.3) Stok dikembalikan saat batal? Aplikasi sekarang mengembalikannya,
          tetapi itu belum pernah diputuskan.
        - Q2 (R1.2) Ayu@contoh.id dan ayu@contoh.id dianggap sama?
        - Q8 (umum) Belum ada requirement non-fungsional sama sekali.

        Prioritas pengujian minggu ini:
        1. Pembatalan dan keadaan akhir status (R4.3, R4.4), risiko tinggi
        2. Batas umur, nama, dan password (R1.1, R1.3, R1.4), risiko tinggi
        3. Email ganda (R1.2), menunggu jawaban Q2

        Cek cepat ke versi 1.4.2: alur status maju dan penolakan dari selesai
        sesuai acceptance criteria.
        `,
      ),
      p(
        'Pemilik toko menjawab Q2 di hari yang sama, yaitu email dengan huruf besar dan kecil yang berbeda dianggap sama, karena sebenarnya mengarah ke kotak masuk yang sama. Jawaban itu ditambahkan ke R1.2, dan akan menjadi dasar salah satu temuan di sub-bab 2.2. Pertanyaan Q6 dijawab "ya, stok dikembalikan", sehingga perilaku aplikasi yang sekarang kini resmi menjadi perilaku yang benar.',
      ),
      p(
        'Hal paling berharga dari pesan Rina adalah bagian pertama. Empat pertanyaan yang dijawab sebelum developer mulai bekerja mencegah empat kemungkinan salah tebak. Itulah inti shift left yang dibahas di sub-bab 1.4.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Cek cepat di langkah 6 juga memperlihatkan dua pesan yang patut dibaca dengan teliti, karena keduanya benar secara teknis tetapi menyimpan pertanyaan.',
      ),
      code(
        'text',
        `
        {"error":"Status tidak bisa berpindah dari \\"dibuat\\" ke \\"dikemas\\""}
        {"error":"Pesanan tidak ditemukan"}
        `,
      ),
      p(
        'Pesan pertama muncul saat Rina mengirim status `dikemas`, status yang tidak ada di requirement sama sekali. Aplikasi menolaknya, dan itu benar. Tetapi pesannya berkata "tidak bisa berpindah", seolah-olah dikemas adalah status yang sah hanya belum waktunya. Pesan yang lebih jujur adalah "status dikemas tidak dikenal". Ini bukan pelanggaran requirement, sehingga dilaporkan sebagai saran perbaikan, bukan bug.',
      ),
      p(
        'Pesan kedua muncul saat Budi mencoba mengubah status pesanan nomor 3 milik Ayu. Pesannya sama persis dengan saat Budi mencoba pesanan nomor 99 yang memang tidak ada. Ini justru disengaja dan baik. Kalau pesannya berbeda, misalnya "ini bukan pesananmu", Budi jadi tahu bahwa pesanan nomor 3 ada, dan bisa menebak berapa banyak pesanan yang dimiliki toko. Membedakan pesan yang sengaja sama dari pesan yang sembarangan adalah bagian dari kemampuan membaca error.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Status tidak bisa berpindah` untuk status yang tidak ada',
            'Status asing diperlakukan sama dengan perpindahan yang dilarang',
            'Bukan pelanggaran requirement. Ajukan sebagai saran supaya pesannya menyebut status tidak dikenal',
          ],
          [
            '`Pesanan tidak ditemukan` untuk pesanan milik orang lain',
            'Aplikasi sengaja tidak membedakan pesanan milik orang lain dari pesanan yang tidak ada',
            'Bukan bug. Perilaku ini melindungi informasi pesanan pengguna lain',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Latihan membedah requirement paling sering gagal karena dikerjakan terlalu cepat atau terlalu jauh.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Langsung menulis test case dengan data persis',
            'Lebih cepat sampai ke pengujian',
            'Test condition yang terlewat tidak pernah ditanyakan. Turunkan test condition dulu',
          ],
          [
            'Memakai perilaku aplikasi sebagai jawaban requirement',
            'Aplikasinya kan sudah jalan',
            'Perilaku itu tebakan developer. Bisa jadi berbeda dari keinginan pemilik toko',
          ],
          [
            'Menilai semua test condition sama pentingnya',
            'Semuanya kan requirement',
            'Waktu habis di hal kecil, sementara pembatalan yang berisiko tinggi kurang teruji',
          ],
          [
            'Mengirim daftar pertanyaan tanpa contoh angka',
            'Pertanyaannya sudah jelas bagi penulisnya',
            'Jawabannya bisa sama kaburnya. Contoh angka memaksa jawaban yang tepat',
          ],
          [
            'Menguji menyeluruh di langkah cek cepat',
            'Sekalian saja',
            'Pengujian tanpa rancangan berakhir acak. Cek cepat hanya memastikan pemahaman',
          ],
        ],
      ),
      p(
        'Baris kedua adalah jebakan yang paling halus. Begitu aplikasi sudah berjalan, sangat menggoda untuk menganggap apa pun yang dilakukannya sebagai benar. Padahal tugas tester justru membandingkan perilaku itu dengan keinginan yang tertulis. Kalau keinginannya belum tertulis, tugas pertama adalah menuliskannya.',
      ),
      callout(
        'tip',
        'Simpan hasil latihan ini',
        'Tabel test condition, daftar pertanyaan, dan tabel acceptance criteria di sub-bab ini adalah bahan baku Bab 2. Di sana setiap test condition akan diubah menjadi test case konkret dengan teknik yang sesuai, dan beberapa di antaranya akan menemukan bug yang sudah lama bersembunyi di Kedai Buku.',
      ),

      references(
        {
          label: 'test condition',
          href: 'https://glossary.istqb.org/en_US/term/test-condition',
          source: 'ISTQB Glossary',
        },
        {
          label: 'traceability',
          href: 'https://glossary.istqb.org/en_US/term/traceability',
          source: 'ISTQB Glossary',
        },
        {
          label: 'acceptance criteria',
          href: 'https://glossary.istqb.org/en_US/term/acceptance-criteria',
          source: 'ISTQB Glossary',
        },
        {
          label: 'Certified Tester Foundation Level (CTFL) v4.0',
          href: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/',
          source: 'ISTQB',
          note: 'Bagian 1.4 tentang test analysis dan traceability, bagian 5.2 tentang risiko',
        },
      ),
    ],
  ),
];
