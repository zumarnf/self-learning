import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Pengantar Ekonomi — Chapter 1, six lessons.
 *
 * The habits of thought every later chapter leans on: scarcity, opportunity cost, thinking at the
 * margin, incentives, models with ceteris paribus, and the two pairs of words (positive and
 * normative, micro and macro) a reader needs before reading any economic news.
 *
 * Definitions follow OpenStax Principles of Economics 3e, sections 1.1 to 1.4, 2.1, 2.3, and 3.2,
 * saved with their fetch date under plans/jalur-ekonomi/sumber/. Kopi Pagi figures are
 * illustrations and every lesson says so. Indonesian figures come from the BPS releases of
 * 2 and 5 November 2026, the Bank Indonesia release of 2 March 2026, and the PDFs of the laws and
 * regulations served by JDIH BPK. Every computed number is recomputed by
 * plans/jalur-ekonomi/hitung/bab1.py, which also checks that it appears in the text as written.
 */
export const lessons: LessonDraft[] = [
  written(
    'kelangkaan',
    'Kelangkaan, Titik Awal Ilmu Ekonomi',
    16,
    'Kenapa seluruh ilmu ekonomi berangkat dari kelangkaan, sumber daya apa saja yang langka, kenapa waktu adalah sumber daya yang sama bagi semua orang, dan kenapa kelangkaan berbeda dari barang yang sulit dicari di pasar.',
    [
      p(
        'Awal tahun, Bu Rina duduk di belakang meja kasir Kopi Pagi cabang Bogor dengan buku catatan terbuka. Tabungan usahanya Rp150.000.000. Di halaman sebelahnya ada daftar keinginan yang ia kumpulkan sepanjang tahun lalu. Renovasi cabang Bogor yang atapnya mulai bocor, Rp90.000.000. Mesin espresso kedua untuk cabang Bandung yang antreannya selalu panjang, Rp65.000.000. Kenaikan gaji Rp500.000 per bulan untuk enam karyawan selama setahun, Rp36.000.000. Gerai kecil di stasiun yang sudah lama ia impikan, Rp120.000.000.',
      ),
      p(
        'Jumlah semuanya Rp311.000.000, lebih dari dua kali lipat tabungannya. Bu Rina tidak sedang boros dan tidak sedang salah hitung. Semua keinginan itu masuk akal, dan semuanya akan membuat usahanya lebih baik. Masalahnya sederhana dan tidak bisa ditawar. Uangnya tidak cukup untuk semuanya, jadi ia harus memilih.',
      ),
      p(
        'Di sudut lain kedai, Dimas, kasir yang juga kuliah malam, punya masalah yang mirip tetapi bukan soal uang. Minggu ini ia ingin belajar untuk ujian, ikut futsal, menemani adiknya les, dan menonton serial yang sedang ramai dibicarakan teman-temannya. Jam di minggunya tidak cukup untuk semuanya. Dua masalah yang tampak berbeda ini sebenarnya satu masalah yang sama, dan masalah itulah titik awal seluruh ilmu ekonomi.',
      ),
      callout(
        'info',
        'Dua jenis angka di jalur ini',
        'Angka tentang Kopi Pagi, seperti tabungan Bu Rina dan harga Latte, adalah ilustrasi rekaan untuk menjelaskan konsep. Angka tentang Indonesia dan negara lain selalu diambil dari sumber resmi, dan materi menyebut sumber serta periodenya. Kalau sebuah angka tidak disebut sumbernya, anggap angka itu ilustrasi.',
      ),

      terms(
        {
          term: 'kelangkaan (scarcity)',
          meaning:
            'Keadaan ketika keinginan manusia akan barang, jasa, dan sumber daya lebih besar daripada yang tersedia. Kata Inggrisnya scarcity, dibaca "skersiti". Dalam ilmu ekonomi kelangkaan tidak berarti barangnya hilang dari pasar. Rak minimarket yang penuh pun tetap berada dalam kelangkaan, karena uang dan waktu setiap pembeli terbatas sehingga tidak ada yang bisa membawa pulang semuanya. Contohnya tabungan Bu Rina Rp150.000.000 yang harus dibagi ke keinginan senilai Rp311.000.000.',
        },
        {
          term: 'ilmu ekonomi (economics)',
          meaning:
            'Ilmu tentang cara manusia membuat keputusan saat menghadapi kelangkaan, menurut definisi buku teks OpenStax yang menjadi rujukan utama jalur ini. Keputusan itu bisa milik satu orang, satu keluarga, satu usaha, atau seluruh masyarakat. Perhatikan bahwa definisinya tidak menyebut uang. Dimas yang membagi jam belajarnya sedang melakukan hal yang dipelajari ilmu ekonomi, walaupun tidak ada rupiah yang berpindah tangan.',
        },
        {
          term: 'sumber daya (resources)',
          meaning:
            'Segala sesuatu yang dipakai untuk menghasilkan barang dan jasa yang diinginkan orang. Contohnya tenaga Dimas di balik kasir, ruko tempat kedai berdiri, mesin espresso, dan biji kopi. Semua sumber daya ini ada jumlahnya, dan karena itulah jumlah barang dan jasa yang bisa dihasilkan juga ada batasnya.',
        },
        {
          term: 'faktor produksi (factors of production)',
          meaning:
            'Sebutan lain untuk sumber daya yang masuk ke proses produksi, istilah yang juga dipakai OpenStax. Dalam jalur ini faktor produksi dikelompokkan menjadi tenaga kerja, tanah dan sumber daya alam, modal, dan bahan baku. Kamu akan bertemu istilah ini lagi di Mikroekonomi saat membahas pasar tenaga kerja, karena di sana tenaga kerja dijual oleh rumah tangga dan dibeli oleh perusahaan.',
        },
        {
          term: 'modal (capital)',
          meaning:
            'Dalam ilmu ekonomi, modal berarti barang buatan manusia yang dipakai untuk menghasilkan barang lain, seperti mesin espresso, gerinda kopi, kulkas, meja, dan gedung. Nama ini menyesatkan karena dalam percakapan sehari-hari modal berarti uang. Uang Rp65.000.000 milik Bu Rina baru menjadi modal dalam arti ekonomi setelah dibelikan mesin espresso yang ikut menghasilkan Latte setiap hari.',
        },
        {
          term: 'angkatan kerja',
          meaning:
            'Istilah resmi Badan Pusat Statistik (BPS) untuk penduduk yang bekerja ditambah penduduk yang sedang menganggur. Menurut Survei Angkatan Kerja Nasional (Sakernas), angkatan kerja Indonesia pada Agustus 2026 sebanyak 155,37 juta orang. Angka ini dipakai di studi kasus sub-bab ini untuk memperlihatkan bahwa sumber daya sebesar apa pun tetap terbatas.',
        },
        {
          term: 'Tingkat Pengangguran Terbuka (TPT)',
          meaning:
            'Persentase penganggur terhadap seluruh angkatan kerja, dihitung BPS dari Survei Angkatan Kerja Nasional. TPT Agustus 2026 sebesar 4,75 persen, artinya dari setiap 100 orang angkatan kerja, kurang dari lima orang sedang tidak bekerja. Singkatannya dibaca huruf per huruf, "te pe te".',
        },
      ),

      h2('1. Ilmu tentang memilih'),
      p(
        'Buku teks OpenStax Principles of Economics, rujukan utama jalur ini, membuka bab pertamanya dengan kalimat yang bisa kamu pegang sampai akhir. Ilmu ekonomi adalah ilmu tentang cara manusia membuat keputusan saat menghadapi kelangkaan. Definisi itu tidak menyebut uang, bank, atau saham. Yang disebut adalah keputusan.',
      ),
      p(
        'Keputusan itu bisa diambil di banyak tingkat. Dimas memutuskan bagaimana memakai jam luangnya. Sebuah keluarga memutuskan apakah tabungannya dipakai untuk biaya sekolah atau untuk merenovasi dapur. Bu Rina memutuskan ke mana Rp150.000.000 itu pergi. Pemerintah daerah memutuskan apakah anggaran tahun depan lebih banyak dipakai untuk memperbaiki jalan atau untuk membangun puskesmas. Ukurannya berbeda jauh, tetapi semuanya pertanyaan ekonomi karena semuanya lahir dari hal yang sama.',
      ),
      p(
        'Karena itu, belajar ekonomi tidak dimulai dari menghafal istilah bursa atau rumus bunga bank. Belajar ekonomi dimulai dari kebiasaan melihat setiap keadaan sebagai pertanyaan "apa yang harus dipilih, dan apa yang harus dilepas". Sub-bab ini membahas akar pertanyaan itu, dan lima sub-bab berikutnya membahas alat untuk menjawabnya.',
      ),

      h2('2. Keinginan tanpa batas, sumber daya yang terbatas'),
      p(
        'OpenStax menjelaskan kelangkaan sebagai keadaan ketika keinginan manusia akan barang, jasa, dan sumber daya melebihi yang tersedia. Jadi kelangkaan muncul dari dua sisi yang bertemu. Di satu sisi, keinginan manusia nyaris tidak ada habisnya. Begitu renovasi selesai, Bu Rina akan ingin mengganti kursi. Begitu kursi diganti, ia ingin menambah menu makanan. Di sisi lain, sumber daya untuk memenuhi keinginan itu terbatas. Tabungan ada batasnya, karyawan ada jumlahnya, dan luas ruko tidak bertambah hanya karena kedainya ramai.',
      ),
      p(
        'Kelangkaan juga tidak hilang ketika seseorang menjadi kaya. Pengusaha yang penghasilannya sepuluh kali lipat Bu Rina punya daftar keinginan yang juga lebih panjang, misalnya membuka sepuluh cabang sekaligus atau membeli kebun kopi sendiri. Ia tetap harus memilih, hanya pilihannya berada di tingkat yang berbeda. Negara pun begitu. Negara dengan anggaran triliunan rupiah tetap harus memutuskan berapa yang dipakai untuk sekolah, rumah sakit, jalan, dan pertahanan, karena uangnya tidak cukup untuk memberi semuanya sebanyak yang diinginkan.',
      ),
      p(
        'Kelangkaan mirip meja prasmanan di acara pernikahan. Hidangannya banyak, tetapi piringmu satu dan perutmu terbatas, jadi setiap sendok nasi yang kamu ambil berarti tempat untuk lauk lain berkurang. Analogi ini berhenti di satu titik. Di prasmanan kamu masih boleh kembali untuk piring kedua, sedangkan jam yang sudah lewat tidak pernah bisa diambil lagi.',
      ),

      h2('3. Sumber daya apa saja yang langka'),
      p(
        'Untuk menghasilkan secangkir Latte, Kopi Pagi butuh lebih dari sekadar biji kopi. OpenStax menyebut sumber daya yang dibutuhkan untuk produksi sebagai tenaga kerja, tanah, modal, dan bahan baku. Tabel di bawah menuliskannya ulang dengan contoh dari kedai Bu Rina.',
      ),
      table(
        ['Sumber daya', 'Artinya', 'Contoh di Kopi Pagi'],
        [
          [
            'Tenaga kerja',
            'Waktu, tenaga, dan keterampilan manusia yang dipakai untuk bekerja',
            'Dimas yang melayani kasir, barista yang meracik Latte, Bu Rina yang mengatur jadwal',
          ],
          [
            'Tanah dan sumber daya alam',
            'Lahan beserta isi alamnya, seperti air dan hasil tambang',
            'Ruko tempat kedai berdiri, air untuk menyeduh, lahan kebun pemasok biji kopi',
          ],
          [
            'Modal',
            'Barang buatan manusia yang dipakai untuk menghasilkan barang lain',
            'Mesin espresso, gerinda, kulkas, meja, dan bangunan kedai',
          ],
          [
            'Bahan baku',
            'Bahan yang habis terpakai saat diolah menjadi produk',
            'Biji kopi, susu, gula aren, dan gelas plastik',
          ],
        ],
        'Pengelompokan mengikuti OpenStax 1.1 dan 1.3. Contoh di kolom kanan adalah ilustrasi Kopi Pagi.',
      ),
      p(
        'Baris modal perlu diperhatikan baik-baik, karena kata ini paling sering disalahpahami. Dalam percakapan sehari-hari, "modal usaha" berarti uang. Dalam ilmu ekonomi, uang belum menjadi modal sebelum diubah menjadi alat produksi. Rp65.000.000 di rekening Bu Rina tidak menghasilkan satu gelas kopi pun. Mesin espresso seharga Rp65.000.000 di cabang Bandung menghasilkan ratusan gelas setiap hari. Yang kedua itulah modal dalam arti ekonomi.',
      ),
      p(
        'Keempat sumber daya ini saling membutuhkan. Mesin espresso tidak berguna tanpa barista, barista tidak bisa bekerja tanpa biji kopi, dan semuanya butuh tempat. Karena itu, kekurangan satu sumber daya bisa menahan pemakaian sumber daya lain. Mesin kedua di Bandung tidak akan menambah penjualan kalau tidak ada barista kedua yang menjalankannya.',
      ),

      h2('4. Waktu, sumber daya yang sama bagi semua orang'),
      p(
        'OpenStax menyebut waktu sebagai sumber daya langka yang paling mendasar. Kaya atau miskin, setiap orang hanya punya 24 jam sehari untuk bekerja mencari penghasilan, beristirahat, dan tidur. Uang bisa dipinjam dan tabungan bisa bertambah, tetapi tidak ada orang yang bisa membeli jam ke-25.',
      ),
      p(
        'Masalah Dimas di pembuka adalah contoh murni kelangkaan waktu. Ia tidak sedang kekurangan uang untuk futsal atau untuk berlangganan serial. Ia kekurangan jam. Bahkan kalau Bu Rina memberinya bonus besar, jam di minggunya tetap sama. Uang memang bisa membantu sedikit, misalnya membayar ojek supaya tidak menghabiskan satu jam di angkot, tetapi itu sebenarnya membeli waktu milik orang lain, yaitu waktu pengemudi ojek. Cara masyarakat saling membeli waktu dan keterampilan seperti ini dibahas di Bab 2, saat membahas spesialisasi.',
      ),
      p(
        'Karena waktu terbatas, setiap keputusan memakai waktu juga sebuah keputusan ekonomi. Satu jam menonton serial adalah satu jam yang tidak dipakai belajar atau bekerja. Sub-bab berikutnya memberi nama dan cara menghitung untuk hal yang dilepas itu.',
      ),

      h2('5. Sebesar apa pun, tetap terbatas'),
      p(
        'Kelangkaan sering terasa seperti masalah orang kecil atau usaha kecil. Padahal kelangkaan berlaku sampai tingkat negara. OpenStax memberi contoh Amerika Serikat, yang pada 2015 memiliki angkatan kerja lebih dari 158 juta orang dan luas daratan 3.794.101 mil persegi menurut lembaga statistik negara itu. Angka itu sangat besar, tetapi tidak tak terhingga.',
      ),
      p(
        'Indonesia pun sama. Menurut rilis BPS 5 November 2026, angkatan kerja Indonesia pada Agustus 2026 sebanyak 155,37 juta orang. Kalau semua orang itu bekerja sepanjang tahun, jumlah barang dan jasa yang bisa mereka hasilkan tetap ada batasnya, sedangkan keinginan seluruh penduduk tidak. Inilah alasan negara besar pun tetap harus memilih apa yang diproduksi lebih dulu.',
      ),

      h2('6. Karena langka, masyarakat harus memutuskan'),
      p(
        'Kalau sumber daya langka, harus ada cara untuk memutuskan ke mana sumber daya itu pergi. OpenStax membuka pembahasan sistem ekonomi dengan tiga pertanyaan. Siapa yang memastikan jumlah barang yang dibuat sesuai dengan yang dibutuhkan dan diinginkan masyarakat? Siapa yang memastikan jumlah pekerja di setiap bidang pas? Siapa yang memastikan barang dibuat dengan cara terbaik?',
      ),
      p(
        'Di Kopi Pagi, jawabannya mudah karena Bu Rina yang memutuskan. Di tingkat negara, tidak ada satu orang yang bisa memutuskan semuanya untuk jutaan orang. Setiap masyarakat menjawab tiga pertanyaan itu dengan cara yang berbeda, ada yang lebih banyak menyerahkannya pada pasar, ada yang lebih banyak menyerahkannya pada pemerintah. Pilihan cara itu disebut sistem ekonomi, dan dibahas di Bab 2 bersama sistem ekonomi Indonesia menurut Pasal 33 UUD 1945.',
      ),

      h2('Coba sendiri'),
      p(
        'Dimas punya 20 jam luang minggu ini, di luar jam kerja, kuliah, dan tidur. Rencananya belajar untuk ujian 12 jam, futsal 4 jam, menemani adiknya les 3 jam, dan menonton serial 10 jam. Hitung berapa jam yang kurang. Setelah itu jawab satu pertanyaan lagi. Kalau minggu itu Dimas mendapat bonus Rp1.000.000, apakah kekurangannya hilang?',
      ),
      code(
        'text',
        `
        Rencana Dimas
          belajar untuk ujian   12 jam
          futsal                 4 jam
          menemani adik les      3 jam
          menonton serial       10 jam
          jumlah                29 jam

        Waktu luang yang ada    20 jam
        Kekurangan               9 jam
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Rencananya butuh 29 jam, sedangkan waktunya 20 jam, jadi kurang 9 jam. Bonus Rp1.000.000 tidak menghapus kekurangan itu, karena yang langka di sini adalah waktu, bukan uang. Dimas tetap harus memangkas sesuatu. Mana yang dipangkas bergantung pada apa yang paling berharga baginya, dan cara menimbangnya adalah isi sub-bab 1.2.',
      ),

      h2('Rangkuman'),
      ul(
        'Ilmu ekonomi adalah ilmu tentang cara manusia membuat keputusan saat menghadapi kelangkaan, di tingkat orang, keluarga, usaha, sampai negara.',
        'Kelangkaan muncul karena keinginan nyaris tidak terbatas, sedangkan sumber daya untuk memenuhinya terbatas.',
        'Sumber daya produksi dikelompokkan menjadi tenaga kerja, tanah dan sumber daya alam, modal, dan bahan baku. Modal dalam ilmu ekonomi berarti alat produksi, bukan uang.',
        'Waktu adalah sumber daya langka yang sama bagi semua orang, kaya atau miskin.',
        'Kelangkaan berlaku sampai tingkat negara. Angkatan kerja Indonesia 155,37 juta orang pada Agustus 2026 sangat besar, tetapi tetap terbatas.',
        'Karena langka, setiap masyarakat harus memutuskan apa yang dibuat, siapa bekerja di mana, dan dengan cara apa. Cara memutuskannya disebut sistem ekonomi.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Rilis BPS 5 November 2026 tentang keadaan ketenagakerjaan Agustus 2026 memuat dua angka yang bisa kamu bandingkan sendiri. Angkatan kerja sebanyak 155,37 juta orang, dan penduduk yang bekerja sebanyak 147,99 juta orang.',
      ),
      table(
        ['Ukuran', 'Agustus 2026'],
        [
          ['Angkatan kerja', '155,37 juta orang'],
          ['Penduduk bekerja', '147,99 juta orang'],
          ['Selisih, yaitu angkatan kerja yang tidak bekerja', '7,38 juta orang'],
          ['Selisih dibagi angkatan kerja', '4,75 persen'],
          ['Tingkat Pengangguran Terbuka menurut rilis', '4,75 persen'],
        ],
        'Dua baris pertama dan baris terakhir dari BPS, Berita Resmi Statistik 5 November 2026. Dua baris tengah dihitung dari keduanya.',
      ),
      p(
        'Selisih keduanya, 7,38 juta orang, adalah angkatan kerja yang sedang tidak bekerja. Kalau selisih itu dibagi angkatan kerja, hasilnya 4,75 persen, persis angka Tingkat Pengangguran Terbuka dalam rilis yang sama. Jadi kamu baru saja menghitung ulang salah satu angka resmi terpenting di Indonesia hanya dengan pengurangan dan pembagian.',
      ),
      p(
        'Angka ini menimbulkan teka-teki yang sering ditanyakan pemula. Kalau sumber daya langka, kenapa ada jutaan orang yang mau bekerja tetapi tidak bekerja? Bukankah itu berarti tenaga kerja berlebih? Jawabannya, kelangkaan berbicara tentang batas dari semua sumber daya yang ada, termasuk yang sedang menganggur. Kalau 7,38 juta orang itu ikut bekerja, masyarakat akan menghasilkan lebih banyak barang dan jasa, tetapi tetap tidak cukup untuk memenuhi semua keinginan. Pengangguran tidak menghapus kelangkaan. Pengangguran justru membuat masyarakat menghasilkan lebih sedikit daripada yang sebenarnya mungkin, padahal sumber dayanya sudah terbatas sejak awal.',
      ),
      p(
        'Kenapa sumber daya bisa menganggur di tengah kelangkaan adalah salah satu pertanyaan terbesar ekonomi. Kamu akan menggambarnya sebagai titik di dalam kurva kemungkinan produksi di Bab 2, lalu membedah penyebabnya di kategori Makroekonomi.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Kata langka dipakai berbeda di berita dan di ilmu ekonomi, dan perbedaan itu melahirkan beberapa salah kaprah yang sering terdengar.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Sekarang tidak ada kelangkaan, rak di toko penuh semua"',
            'Di berita, langka berarti barang sulit dicari',
            'Kelangkaan dalam ilmu ekonomi tetap ada saat rak penuh, karena uang dan waktu setiap pembeli terbatas. Barang yang sulit dicari di pasar adalah keadaan lain yang disebut kekurangan, dan penyebabnya dibahas di Bab 3 dan Bab 5',
          ],
          [
            '"Orang kaya tidak menghadapi kelangkaan"',
            'Orang kaya bisa membeli hampir semua barang yang ia mau',
            'Waktunya tetap 24 jam sehari, dan keinginannya ikut membesar. Ia tetap harus memilih, hanya di tingkat yang berbeda',
          ],
          [
            '"Kalau negara mencetak uang lebih banyak, kelangkaan selesai"',
            'Kekurangan sering terasa sebagai kekurangan uang',
            'Uang bukan sumber daya produksi. Mencetak uang tidak menambah barista, mesin, atau biji kopi. Akibatnya pada harga dibahas di Makroekonomi saat membahas inflasi',
          ],
        ],
      ),
      p(
        'Baris pertama paling penting untuk dibereskan sekarang, karena kamu akan terus membaca kata langka di berita. Saat berita menulis "minyak goreng langka", yang dimaksud adalah pembeli datang tetapi barangnya tidak ada di rak. Dalam bahasa ekonomi, keadaan itu disebut kekurangan, dan biasanya punya sebab yang bisa dicari, misalnya harga yang ditahan di bawah harga keseimbangan. Kelangkaan dalam arti ekonomi tidak punya sebab yang bisa diperbaiki, karena ia adalah keadaan dasar hidup manusia.',
      ),
      callout(
        'tip',
        'Uji cepat saat membaca berita',
        'Tanyakan, apakah barangnya benar-benar tidak ada di pasar, atau barangnya ada tetapi orang harus memilih karena uang dan waktunya terbatas? Yang pertama kekurangan, yang kedua kelangkaan.',
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan di sub-bab ini kebanyakan berasal dari membawa arti kata sehari-hari ke dalam ilmu ekonomi.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyamakan modal dengan uang',
            'Di percakapan sehari-hari "modal usaha" memang berarti uang',
            'Dalam ilmu ekonomi modal adalah alat produksi seperti mesin dan gedung. Uang di rekening belum menghasilkan apa pun',
          ],
          [
            'Hanya menghitung uang saat merencanakan',
            'Uang paling mudah dihitung',
            'Rencana bisa gagal karena waktu atau tenaga yang kurang, seperti rencana 29 jam Dimas untuk 20 jam luang',
          ],
          [
            'Menganggap barang yang tidak dibeli tidak langka',
            'Udara untuk bernapas tidak perlu dibayar',
            'Udara bersih di kota yang padat menuntut pilihan, misalnya membatasi kendaraan atau memasang penyaring udara. Pilihan berarti ada kelangkaan',
          ],
          [
            'Menganggap angkatan kerja sama dengan seluruh penduduk',
            'Kata angkatan kerja terdengar seperti semua orang dewasa',
            'Angkatan kerja hanya orang yang bekerja dan penganggur. Pelajar, ibu rumah tangga, dan pensiunan yang tidak mencari kerja tidak termasuk',
          ],
        ],
      ),
      p(
        'Baris kedua yang paling sering merugikan dalam kehidupan nyata. Orang membuat rencana keuangan dengan teliti, lalu rencananya gagal karena tidak ada waktu untuk menjalankannya. Rencana Bu Rina membuka gerai di stasiun, misalnya, tidak hanya butuh Rp120.000.000. Gerai itu juga butuh jam kerja Bu Rina untuk mengawasinya, padahal jam itu sudah terpakai untuk tiga cabang lain.',
      ),
      callout(
        'tip',
        'Daftar sumber daya sebelum memutuskan',
        'Sebelum membuat rencana besar, tulis keempat sumber daya ditambah waktu, lalu tanya mana yang paling sedikit. Sumber daya yang paling sedikit itulah yang akan menentukan seberapa jauh rencanamu bisa berjalan.',
      ),

      references(
        {
          label: '1.1 What Is Economics, and Why Is It Important?',
          href: 'https://openstax.org/books/principles-economics-3e/pages/1-1-what-is-economics-and-why-is-it-important',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Definisi ilmu ekonomi dan kelangkaan, sumber daya, dan waktu sebagai sumber daya paling langka',
        },
        {
          label: '1.4 How To Organize Economies: An Overview of Economic Systems',
          href: 'https://openstax.org/books/principles-economics-3e/pages/1-4-how-to-organize-economies-an-overview-of-economic-systems',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Tiga pertanyaan yang harus dijawab setiap sistem ekonomi',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Angkatan kerja, penduduk bekerja, dan TPT Agustus 2026, dirilis 5 November 2026',
        },
      ),
    ],
  ),
  written(
    'biaya-peluang',
    'Biaya Peluang dan Trade-off',
    15,
    'Setiap pilihan punya harga yang tidak tertulis di struk, yaitu nilai pilihan terbaik berikutnya yang dilepas. Cara menghitungnya dengan garis anggaran, biaya yang tidak tercatat, dan harga dari waktu.',
    [
      p(
        'Jumat sore, Bu Rina menawari Dimas shift tambahan hari Sabtu, enam jam di cabang Bogor, dengan upah Rp150.000. Satu jam kemudian Sari, teman kuliahnya, mengirim pesan. Ia memenangkan dua tiket konser dari undian radio untuk Sabtu malam dan mengajak Dimas. "Gratis, kamu tinggal datang," tulisnya.',
      ),
      p(
        'Dimas hampir langsung membalas ya. Saat ia bercerita sambil merapikan gelas, Bu Rina tertawa kecil. "Gratis? Kalau kamu ke konser, kamu melepas Rp150.000 dari shift itu." Dimas bingung. Tiketnya memang tidak dibayar, tetapi kata Bu Rina ia tetap kehilangan sesuatu. Keduanya benar, dan perbedaan cara mereka menghitung itulah isi sub-bab ini.',
      ),

      terms(
        {
          term: 'biaya peluang (opportunity cost)',
          meaning:
            'Nilai pilihan terbaik berikutnya yang harus dilepas saat kita memilih sesuatu. Istilah Inggrisnya opportunity cost, dibaca "oportyuniti kost", dan buku ekonomi berbahasa Indonesia memakai keduanya. Kata biaya di sini menyesatkan, karena yang dilepas tidak selalu uang. Contohnya konser yang tiketnya gratis bagi Dimas tetap punya biaya peluang Rp150.000, yaitu upah shift yang tidak ia ambil.',
        },
        {
          term: 'trade-off',
          meaning:
            'Keadaan ketika kita harus melepas sebagian dari satu hal untuk mendapat lebih banyak hal lain, dibaca "treid of". Ekonom memakai kata ini apa adanya karena padanannya dalam bahasa Indonesia, seperti tukar-menukar atau imbal balik, tidak menangkap rasa "harus melepas" di dalamnya. Contohnya setiap gelas kopi yang Dimas beli berarti empat tiket bus yang tidak bisa ia beli.',
        },
        {
          term: 'garis anggaran (budget constraint)',
          meaning:
            'Gambaran semua kombinasi dua barang yang bisa dibeli dengan jumlah uang tertentu pada harga tertentu. OpenStax menyebutnya budget constraint, dibaca "bajet konstrein". Titik di atas garis menghabiskan seluruh uang, titik di bawahnya masih menyisakan uang, dan titik di luarnya tidak terjangkau. Contohnya uang jajan Dimas Rp90.000 seminggu yang dibagi antara Kopi susu dan tiket bus.',
        },
        {
          term: 'biaya eksplisit',
          meaning:
            'Biaya yang benar-benar dibayarkan dan tercatat, seperti harga tiket, ongkos hotel, atau uang kuliah. OpenStax menyebutnya out-of-pocket cost, biaya yang keluar dari saku. Biaya eksplisit hanya sebagian dari biaya sebenarnya, karena biaya peluang dari waktu yang terpakai tidak tercatat di struk mana pun.',
        },
        {
          term: 'kemiringan (slope)',
          meaning:
            'Seberapa banyak barang di sumbu tegak yang turun untuk setiap tambahan satu barang di sumbu datar. Pada garis anggaran, kemiringan sama dengan harga barang di sumbu datar dibagi harga barang di sumbu tegak, dan nilainya adalah biaya peluang barang di sumbu datar. Contohnya Rp4.500 dibagi Rp18.000 menghasilkan 0,25, jadi satu tiket bus berharga seperempat gelas kopi.',
        },
      ),

      h2('1. Harga yang tidak tertulis di struk'),
      p(
        'OpenStax mendefinisikan biaya peluang sebagai nilai dari pilihan terbaik berikutnya yang dilepas. Gagasan di baliknya sederhana. Biaya sebuah barang atau kegiatan adalah kesempatan yang hilang untuk memakai sumber daya yang sama untuk hal lain. Karena sumber daya langka, seperti dibahas di sub-bab 1.1, setiap pilihan pasti berarti melepas sesuatu, dan OpenStax menyebutnya prinsip dasar ilmu ekonomi. Setiap pilihan punya biaya peluang.',
      ),
      p(
        'Dengan cara pandang ini, cerita Dimas menjadi jelas. Bagi Sari, tiket konser gratis karena tidak ada uang yang keluar. Bagi Dimas, enam jam Sabtu malam bisa dipakai untuk dua hal, dan memilih konser berarti melepas Rp150.000. Itulah biaya peluang konser bagi Dimas. Konser itu tetap bisa menjadi pilihan yang tepat, kalau baginya menonton bersama Sari lebih berharga daripada Rp150.000. Biaya peluang tidak melarang sebuah pilihan. Biaya peluang membuat harga sebenarnya terlihat.',
      ),

      h2('2. Hanya pilihan terbaik berikutnya'),
      p(
        'Misalkan Sabtu malam itu Dimas punya tiga pilihan lain selain konser. Ia bisa mengambil shift tambahan senilai Rp150.000, membantu kakaknya pindahan rumah, atau tidur seharian. Biaya peluang konser bukan jumlah ketiganya. Dimas tidak mungkin melakukan ketiganya sekaligus pada malam yang sama, jadi yang benar-benar ia lepas hanya satu, yaitu pilihan terbaik di antara ketiganya.',
      ),
      p(
        'Pilihan terbaik itu bergantung pada penilaian Dimas sendiri. Kalau baginya membantu kakaknya lebih berharga daripada Rp150.000, maka biaya peluang konser adalah tidak membantu kakaknya. Nilai seperti ini subjektif dan tidak tertulis di mana pun. Ekonom sering mengubahnya ke rupiah supaya bisa dibandingkan, tetapi angka itu tetap perkiraan, bukan harga yang tercetak.',
      ),

      h2('3. Menghitung dengan garis anggaran'),
      p(
        'Biaya peluang paling mudah dilihat saat pilihannya hanya dua. OpenStax memakai contoh mahasiswa yang membagi uangnya antara burger dan tiket bus. Contoh yang sama bisa ditulis ulang untuk Dimas. Uang jajannya Rp90.000 seminggu, dan ia membaginya antara Kopi susu seharga Rp18.000 per gelas dan tiket bus seharga Rp4.500 per perjalanan. Kalau seluruh uangnya untuk kopi, ia mendapat 5 gelas. Kalau seluruhnya untuk bus, ia mendapat 20 tiket.',
      ),
      table(
        ['Titik', 'Kopi susu', 'Tiket bus', 'Uang yang terpakai'],
        [
          ['A', '5', '0', 'Rp90.000'],
          ['B', '4', '4', 'Rp90.000'],
          ['C', '3', '8', 'Rp90.000'],
          ['D', '2', '12', 'Rp90.000'],
          ['E', '1', '16', 'Rp90.000'],
          ['F', '0', '20', 'Rp90.000'],
        ],
        'Garis anggaran Dimas. Harga dan uang jajan adalah ilustrasi Kopi Pagi.',
      ),
      p(
        'Setiap baris menghabiskan tepat Rp90.000. Kalau semua titik itu dihubungkan, hasilnya garis anggaran Dimas. Garis ini juga bisa ditulis sebagai persamaan, mengikuti langkah yang dipakai OpenStax.',
      ),
      code(
        'text',
        `
        Anggaran  = harga kopi × jumlah kopi + harga tiket × jumlah tiket
        90.000    = 18.000 × K + 4.500 × T

        bagi kedua sisi dengan 18.000
        5         = K + 0,25 × T

        pindahkan 0,25 × T ke kiri
        K         = 5 - 0,25 × T
        `,
        { caption: 'K adalah jumlah Kopi susu, T adalah jumlah tiket bus.' },
      ),
      p(
        'Angka 0,25 di persamaan itu adalah kemiringan garis anggaran, dan isinya adalah biaya peluang. Setiap satu tiket bus tambahan membuat jumlah kopi turun seperempat gelas. Dibalik, setiap satu gelas kopi tambahan berarti melepas 4 tiket bus. OpenStax memberi jalan pintasnya. Bagi harga barang di sumbu datar dengan harga barang di sumbu tegak, yaitu Rp4.500 dibagi Rp18.000, dan hasilnya 0,25.',
      ),
      p(
        'Perhatikan cara ekonom menjawab pertanyaan "berapa harga satu gelas kopi lagi bagi Dimas". Jawaban yang wajar adalah Rp18.000. Jawaban ekonom adalah 4 tiket bus, karena itulah yang benar-benar hilang dari minggu Dimas. Rupiah hanyalah perantara. Yang dipertukarkan sebenarnya adalah kopi dengan perjalanan.',
      ),
      callout(
        'info',
        'Titik di bawah dan di luar garis',
        'Kombinasi 2 kopi dan 5 tiket bisa dibeli, tetapi menyisakan Rp31.500 yang tidak terpakai. Kombinasi 4 kopi dan 10 tiket butuh Rp117.000, jadi tidak terjangkau dengan Rp90.000. Garis anggaran memisahkan yang mungkin dari yang tidak mungkin.',
      ),

      h2('4. Biaya yang tidak tercatat'),
      p(
        'Dalam banyak keputusan, harga yang dibayar sudah cukup mewakili biaya peluang. OpenStax memberi contoh sepeda seharga 300 dolar. Uang 300 dolar itu mengukur berapa banyak barang lain yang dilepas, dan tidak perlu disebut satu per satu barang apa saja. Masalah muncul saat ada waktu yang ikut terpakai, karena waktu tidak tercatat di struk.',
      ),
      p(
        'Bu Rina berencana ikut pameran usaha kopi selama dua hari di Jakarta. Tiket kereta dan penginapan Rp1.200.000. Itulah biaya eksplisitnya. Tetapi selama dua hari itu ia tidak bisa mengawasi cabang Bogor, jadi ia harus membayar pengawas pengganti Rp300.000 per hari. Biaya sebenarnya pameran itu bagi Bu Rina adalah Rp1.200.000 ditambah dua hari pengawas pengganti Rp600.000, jumlahnya Rp1.800.000. Kalau ia hanya melihat struk kereta dan hotel, biayanya tampak sepertiga lebih murah daripada kenyataannya.',
      ),
      p(
        'OpenStax memakai kuliah sebagai contoh terkenal. Biaya kuliah yang tercatat adalah uang kuliah, buku, dan tempat tinggal. Tetapi selama jam kuliah dan belajar, mahasiswa tidak bisa bekerja untuk mendapat upah. Karena itu OpenStax menyebut kuliah sebagai contoh ketika biaya peluang melebihi biaya yang dibayarkan. Studi kasus di akhir sub-bab ini menaksir besarnya dengan data Indonesia.',
      ),

      h2('5. Waktu juga punya harga'),
      p(
        'Karena waktu tidak punya label harga, ekonom biasanya memberinya nilai supaya bisa dibandingkan dengan uang. OpenStax memberi contoh internasional dari Amerika Serikat setelah peristiwa pembajakan pesawat 11 September 2001. Pemeriksaan keamanan bandara menjadi lebih lama. Biaya terbesarnya ternyata bukan petugas dan alat pemindai, melainkan waktu tunggu penumpang.',
      ),
      code(
        'text',
        `
        penumpang per tahun     800 juta
        tambahan waktu tunggu   0,5 jam per perjalanan
        nilai waktu             20 dolar per jam

        800 juta × 0,5 × 20     8 miliar dolar per tahun
        `,
        { caption: 'Perhitungan kasar biaya peluang waktu tunggu bandara, dari OpenStax 2.1.' },
      ),
      p(
        'OpenStax memakai angka bulat 800 juta, sedikit di bawah 895,5 juta penumpang yang tercatat pada 2015, sehingga hasilnya perkiraan yang berhati-hati. Sebagai pembanding, OpenStax menyebut biaya menempatkan petugas keamanan di setiap penerbangan sekitar 3 miliar dolar per tahun. Biaya waktu yang tidak pernah ditagihkan ke siapa pun ternyata lebih besar.',
      ),
      p(
        'Contoh yang sama berlaku untuk keputusan kecil. OpenStax menghitung makan siang di restoran dibandingkan bekal dari rumah. Kalau ditulis ulang dengan rupiah, misalkan Dimas membeli makan siang Rp35.000 padahal bekal dari rumah hanya Rp15.000. Selisih Rp20.000 sehari terasa kecil. Dikalikan 250 hari kerja setahun, angka yang dipakai OpenStax, selisihnya menjadi Rp5.000.000. Menyebut biaya peluangnya "liburan akhir tahun" alih-alih "Rp20.000 sehari" bisa mengubah keputusan orang, dan OpenStax menyebut efek itu secara langsung.',
      ),

      h2('6. Trade-off sampai tingkat negara'),
      p(
        'Trade-off tidak hanya urusan orang per orang. OpenStax menyebut keluarga yang memilih antara mobil baru dan liburan, kota yang memilih antara anggaran polisi dan pemadam kebakaran atau anggaran sekolah, dan negara yang memilih antara pertahanan dan perlindungan lingkungan. Di Indonesia, pilihan seperti itu diambil setiap tahun saat anggaran negara disusun. Setiap rupiah yang ditetapkan untuk satu keperluan adalah rupiah yang tidak bisa dipakai untuk keperluan lain.',
      ),
      p(
        'Siapa yang menyusun anggaran negara dan kenapa perdebatannya sering panas dibahas di sub-bab 1.6. Yang perlu kamu pegang sekarang, perdebatan anggaran pada dasarnya adalah perdebatan biaya peluang. Saat dua orang berdebat tentang sebuah program, yang mereka perdebatkan sering kali bukan hanya manfaat program itu, tetapi juga apa yang harus dilepas untuk membiayainya.',
      ),

      h2('Coba sendiri'),
      p(
        'Uang jajan Dimas tetap Rp90.000 dan Kopi susu tetap Rp18.000, tetapi tiket bus naik menjadi Rp6.000. Jawab tiga pertanyaan. Berapa tiket paling banyak yang bisa ia beli? Berapa biaya peluang satu gelas kopi, dihitung dalam tiket? Kalau Dimas tetap membeli 2 gelas kopi, berapa tiket yang masih bisa ia beli?',
      ),
      code(
        'text',
        `
        Tiket paling banyak      90.000 / 6.000            = 15 tiket
        Biaya peluang 1 kopi     18.000 / 6.000            = 3 tiket
        Tiket bila 2 kopi        (90.000 - 36.000) / 6.000 = 9 tiket
        `,
        { caption: 'Jawaban Coba sendiri.' },
      ),
      p(
        'Kenaikan harga tiket mengubah biaya peluang kopi dari 4 tiket menjadi 3 tiket. Kopi menjadi relatif lebih murah dibanding perjalanan, walaupun harga kopinya sendiri tidak berubah sedikit pun. Inilah alasan ekonom selalu melihat harga relatif, yaitu harga satu barang dibandingkan harga barang lain, bukan hanya harga satu barang.',
      ),

      h2('Rangkuman'),
      ul(
        'Biaya peluang adalah nilai pilihan terbaik berikutnya yang dilepas, dan setiap pilihan pasti punya biaya peluang.',
        'Yang dihitung hanya pilihan terbaik berikutnya, bukan jumlah semua pilihan yang tidak diambil.',
        'Garis anggaran menunjukkan semua kombinasi yang bisa dibeli. Kemiringannya, yaitu harga barang di sumbu datar dibagi harga barang di sumbu tegak, adalah biaya peluang.',
        'Biaya sebenarnya adalah biaya eksplisit ditambah biaya peluang dari waktu dan kesempatan yang hilang.',
        'Waktu diberi nilai supaya bisa dibandingkan, dan biaya waktu sering lebih besar daripada biaya yang ditagihkan.',
        'Perdebatan anggaran keluarga sampai anggaran negara pada dasarnya adalah perdebatan tentang apa yang harus dilepas.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Setiap tahun lulusan SMA di Indonesia memutuskan antara kuliah atau langsung bekerja. Biaya kuliah yang paling sering dibicarakan adalah uang kuliah. OpenStax mengingatkan bahwa biaya peluang kuliah melebihi uang yang dibayarkan, karena ada penghasilan yang dilepas selama kuliah. Data BPS memungkinkan kita menaksir besarnya.',
      ),
      p(
        'Menurut rilis BPS 5 November 2026, rata-rata upah buruh pada Agustus 2026 sebesar 3,42 juta rupiah per bulan. Kalau seseorang memilih kuliah empat tahun alih-alih bekerja dengan upah sebesar rata-rata itu, penghasilan yang ia lepas bisa ditaksir seperti ini.',
      ),
      code(
        'text',
        `
        rata-rata upah buruh          3,42 juta rupiah per bulan
        bulan dalam setahun           12
        lama kuliah                   4 tahun

        3,42 juta × 12 × 4            164,16 juta rupiah
        `,
        {
          caption:
            'Upah dari BPS, Berita Resmi Statistik 5 November 2026. Perkalian dihitung sendiri.',
        },
      ),
      p(
        'Hasilnya 164,16 juta rupiah, sebelum menghitung uang kuliah satu rupiah pun. Taksiran ini punya tiga batas yang harus kamu sebut setiap kali memakainya. Pertama, angka BPS adalah rata-rata seluruh buruh dari semua tingkat pendidikan, usia, dan daerah, padahal lulusan SMA yang baru mulai bekerja belum tentu langsung mendapat upah sebesar itu. Kedua, upah dianggap tetap selama empat tahun, tanpa kenaikan. Ketiga, taksiran ini hanya menghitung sisi biaya. Kuliah juga bisa menaikkan penghasilan di masa depan, dan menimbang keduanya adalah bahasan pasar tenaga kerja di kategori Mikroekonomi.',
      ),
      p(
        'Pelajaran pentingnya bukan angka 164,16 juta itu sendiri. Pelajarannya adalah bahwa keputusan kuliah tidak bisa dinilai hanya dari uang kuliahnya. OpenStax memakai alasan ini untuk menjelaskan kenapa sebagian orang tidak melanjutkan kuliah. Menurutnya, penghalangnya bukan hanya uang kuliah, tetapi juga biaya peluang penuh dari bertahun-tahun tidak bekerja dan tidak mendapat penghasilan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Biaya peluang mudah diucapkan tetapi sering dipakai keliru dalam percakapan sehari-hari.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Gratis, jadi tidak ada ruginya"',
            'Tidak ada uang yang keluar dari dompet',
            'Waktu dan kesempatan tetap terpakai. Konser gratis bagi Dimas berbiaya peluang Rp150.000',
          ],
          [
            '"Biaya peluang adalah semua hal yang kita lepas"',
            'Memang ada banyak hal yang tidak jadi dilakukan',
            'Hanya pilihan terbaik berikutnya yang dihitung, karena semua pilihan lain tidak mungkin dilakukan bersamaan',
          ],
          [
            '"Biaya peluang selalu bisa dihitung dengan uang"',
            'Contoh di buku sering memakai rupiah atau dolar',
            'Ekonom mengubahnya ke uang supaya bisa dibandingkan, tetapi nilai seperti waktu bersama keluarga tetap penilaian pribadi',
          ],
          [
            '"Harganya Rp18.000, jadi biayanya Rp18.000"',
            'Harga di struk adalah angka yang paling terlihat',
            'Sering memang cukup, tetapi tidak bila ada waktu yang ikut terpakai, seperti dua hari pameran Bu Rina',
          ],
        ],
      ),
      p(
        'Baris pertama yang paling sering membuat orang salah memilih. Promo "gratis" sering meminta sesuatu yang tidak tertulis, misalnya antre dua jam atau datang jauh-jauh ke lokasi tertentu. Bagi orang yang waktunya sedang longgar, biaya peluangnya kecil dan promonya memang menguntungkan. Bagi orang yang sedang dikejar pekerjaan, promo yang sama bisa menjadi pilihan paling mahal minggu itu.',
      ),
      callout(
        'tip',
        'Pertanyaan yang memunculkan biaya peluang',
        'Setiap kali menimbang pilihan, tanyakan "kalau tidak melakukan ini, apa hal terbaik yang akan kulakukan dengan uang dan waktu yang sama?" Jawabannya adalah biaya peluangmu.',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung biaya peluang biasanya terjadi saat mengubah cerita menjadi angka.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjumlahkan semua pilihan yang tidak diambil',
            'Semuanya memang tidak jadi dilakukan',
            'Biaya peluang menjadi terlalu besar dan setiap pilihan tampak merugi',
          ],
          [
            'Melupakan waktu yang terpakai',
            'Yang dicatat hanya uang yang keluar',
            'Biaya tampak lebih murah, seperti pameran Bu Rina yang tampak Rp1.200.000 padahal Rp1.800.000',
          ],
          [
            'Membaca kemiringan garis anggaran terbalik',
            'Angka 0,25 dan 4 sama-sama muncul di perhitungan',
            '0,25 adalah biaya peluang satu tiket dalam kopi, sedangkan 4 adalah biaya peluang satu kopi dalam tiket',
          ],
          [
            'Memakai biaya peluang lama setelah harga berubah',
            'Hasil hitungan sebelumnya sudah ada',
            'Saat tiket naik ke Rp6.000, biaya peluang satu kopi turun dari 4 tiket menjadi 3 tiket',
          ],
          [
            'Menganggap titik di bawah garis anggaran tidak boleh dipilih',
            'Garis anggaran tampak seperti satu-satunya pilihan',
            'Titik di bawah garis boleh dipilih dan menyisakan uang. Yang tidak mungkin adalah titik di luar garis',
          ],
        ],
      ),
      p(
        'Baris ketiga perlu latihan, karena dua angka itu benar-benar muncul di persamaan yang sama. Cara mengingatnya, kemiringan selalu menjawab pertanyaan tentang barang di sumbu datar. Di contoh Dimas, sumbu datar adalah tiket, jadi 0,25 menjawab "berapa kopi yang dilepas untuk satu tiket". Untuk menjawab pertanyaan sebaliknya, balik pembagiannya, yaitu Rp18.000 dibagi Rp4.500, dan hasilnya 4.',
      ),
      callout(
        'warning',
        'Biaya peluang bukan alasan untuk tidak pernah bersenang-senang',
        'Menghitung biaya peluang tidak berarti selalu memilih yang menghasilkan uang paling banyak. Dimas boleh memilih konser. Yang dihindari adalah memilih tanpa tahu apa yang dilepas.',
      ),

      references(
        {
          label: '2.1 How Individuals Make Choices Based on Their Budget Constraint',
          href: 'https://openstax.org/books/principles-economics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Garis anggaran, biaya peluang, contoh kuliah, bandara, dan makan siang',
        },
        {
          label: '2.3 Confronting Objections to the Economic Approach',
          href: 'https://openstax.org/books/principles-economics-3e/pages/2-3-confronting-objections-to-the-economic-approach',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bagian Bring It Home membahas biaya peluang gelar sarjana',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Rata-rata upah buruh Agustus 2026 yang dipakai di studi kasus',
        },
      ),
    ],
  ),
  written(
    'berpikir-di-margin',
    'Berpikir di Margin',
    15,
    'Keputusan nyata hampir selalu soal sedikit lebih banyak atau sedikit lebih sedikit. Cara membandingkan manfaat dan biaya tambahan, kenapa rata-rata menyesatkan, kepuasan yang menurun, sunk cost, dan tarif marginal pajak penghasilan.',
    [
      p(
        'Kopi Pagi cabang Bogor buka dari pukul 08.00 sampai 21.00. Bulan lalu Bu Rina menghitung bahwa keuntungan bersih kedai itu rata-rata Rp1.950.000 sehari. Dimas, yang suka berhitung, langsung membagi angka itu dengan 13 jam buka. "Rata-rata kita untung Rp150.000 setiap jam, Bu. Kalau buka sampai jam sebelas malam, kita dapat Rp300.000 lagi setiap hari."',
      ),
      p(
        'Hitungannya rapi, tetapi Bu Rina ragu. Ia tahu malam hari pengunjung tinggal sedikit, padahal dua karyawan yang berjaga tetap harus dibayar lembur dan lampu tetap menyala. Pertanyaan yang sebenarnya bukan "berapa rata-rata keuntungan per jam", melainkan "berapa keuntungan dari satu jam tambahan itu sendiri". Cara berpikir yang memisahkan dua pertanyaan ini disebut berpikir di margin.',
      ),

      terms(
        {
          term: 'marginal',
          meaning:
            'Dalam ilmu ekonomi, marginal berarti tambahan satu unit, misalnya satu jam buka tambahan, satu gelas tambahan, atau satu rupiah penghasilan tambahan. Kata ini menyesatkan karena punya dua arti lain di luar ekonomi. Dalam percakapan, marginal berarti pinggiran atau terpinggirkan. Dalam akuntansi, margin keuntungan berarti selisih harga jual dan biaya. Keduanya tidak dimaksud di sub-bab ini.',
        },
        {
          term: 'analisis marginal (marginal analysis)',
          meaning:
            'Cara memutuskan dengan membandingkan manfaat dan biaya dari sedikit lebih banyak atau sedikit lebih sedikit, bukan dari semua atau tidak sama sekali. OpenStax menyebutnya juga analisis perubahan. Contohnya Bu Rina menimbang jam 21.00 sampai 22.00 secara terpisah dari 13 jam lainnya.',
        },
        {
          term: 'manfaat marginal dan biaya marginal',
          meaning:
            'Manfaat marginal adalah tambahan manfaat dari satu unit tambahan, dan biaya marginal adalah tambahan biaya untuk satu unit tambahan itu. Contohnya jam buka tambahan pertama memberi pendapatan tambahan Rp200.000 dengan biaya tambahan Rp185.000. Biaya yang tetap sama berapa pun jam bukanya, seperti sewa ruko bulanan, tidak ikut dihitung.',
        },
        {
          term: 'utilitas (utility)',
          meaning:
            'Kepuasan atau manfaat yang dirasakan seseorang dari memakai barang atau jasa, dibaca "yutiliti". OpenStax menyebut utilitas subjektif, tetapi tidak berarti tidak nyata. Contohnya kepuasan Dimas dari gelas kopi pertama pagi hari jauh lebih besar daripada dari gelas ketiganya.',
        },
        {
          term: 'hukum utilitas marginal yang menurun',
          meaning:
            'Pola umum bahwa semakin banyak seseorang memakai satu barang, semakin kecil tambahan kepuasan dari setiap unit berikutnya. Nama Inggrisnya law of diminishing marginal utility. OpenStax memberi contoh potongan pizza pertama yang lebih memuaskan daripada potongan keenam. Pola ini menjelaskan kenapa orang jarang memilih semua atau tidak sama sekali.',
        },
        {
          term: 'sunk cost',
          meaning:
            'Biaya yang sudah dikeluarkan di masa lalu dan tidak bisa diambil kembali, apa pun keputusan selanjutnya. Dibaca "sangk kost". Buku berbahasa Indonesia kadang menerjemahkannya biaya tertanam, tetapi sebutan Inggrisnya lebih sering dipakai. Contohnya Rp8.000.000 yang sudah dipakai untuk mengembangkan menu baru. Uang itu tidak kembali, baik menunya dilanjutkan maupun dihentikan.',
        },
        {
          term: 'Penghasilan Kena Pajak (PKP)',
          meaning:
            'Dasar penghitungan pajak penghasilan, yaitu penghasilan setahun setelah dikurangi pengurang yang diizinkan undang-undang, misalnya penghasilan tidak kena pajak. Tarifnya diatur di Pasal 17 Undang-Undang Pajak Penghasilan sebagaimana diubah UU Nomor 7 Tahun 2021. Singkatan PKP di sini jangan tertukar dengan Pengusaha Kena Pajak, istilah lain dalam aturan pajak pertambahan nilai.',
        },
        {
          term: 'tarif marginal dan tarif rata-rata',
          meaning:
            'Tarif marginal adalah tarif yang dikenakan pada rupiah terakhir atau rupiah tambahan dari penghasilan. Tarif rata-rata adalah seluruh pajak dibagi seluruh penghasilan kena pajak. Contohnya PKP Rp70.000.000 punya tarif marginal 15 persen, tetapi tarif rata-ratanya hanya 6,43 persen.',
        },
      ),

      h2('1. Arti margin dalam ilmu ekonomi'),
      p(
        'Kata margin dalam ilmu ekonomi berarti batas atau tepi dari apa yang sedang dilakukan, yaitu langkah tambahan berikutnya. Satu gelas lagi, satu jam lagi, satu karyawan lagi. OpenStax menjelaskan analisis marginal sebagai cara memeriksa manfaat dan biaya dari memilih sedikit lebih banyak atau sedikit lebih sedikit, dan menyebutnya boleh dibayangkan sebagai analisis perubahan.',
      ),
      p(
        'OpenStax juga mencatat kebiasaan yang membuat orang salah memilih. Orang memang terbiasa membandingkan biaya dan manfaat, tetapi sering yang dibandingkan adalah total biaya dan total manfaat. Padahal pilihan terbaik menuntut kita membandingkan bagaimana biaya dan manfaat berubah dari satu pilihan ke pilihan berikutnya. Hitungan Dimas di pembuka adalah contoh kebiasaan itu.',
      ),

      h2('2. Rata-rata menyesatkan, tambahan yang menentukan'),
      p(
        'Bu Rina mencatat penjualan malam selama sebulan, lalu menghitung pendapatan dan biaya yang hanya muncul kalau kedai buka lebih lama. Rata-rata ada 10 gelas terjual antara pukul 21.00 dan 22.00, dan hanya 4 gelas antara pukul 22.00 dan 23.00. Rata-rata harga per gelas Rp20.000. Bahan baku per gelas Rp6.000, dua karyawan yang berjaga dibayar lembur Rp50.000 per orang per jam, dan listrik tambahan Rp25.000 per jam.',
      ),
      table(
        ['Jam tambahan', 'Pendapatan tambahan', 'Biaya tambahan', 'Keuntungan tambahan'],
        [
          ['21.00 sampai 22.00', 'Rp200.000', 'Rp185.000', 'Rp15.000'],
          ['22.00 sampai 23.00', 'Rp80.000', 'Rp149.000', 'rugi Rp69.000'],
        ],
        'Ilustrasi Kopi Pagi. Biaya tambahan terdiri dari bahan baku, lembur dua orang, dan listrik.',
      ),
      code(
        'text',
        `
        Jam 21.00 sampai 22.00
          pendapatan   10 gelas × 20.000            = 200.000
          bahan baku   10 gelas × 6.000             =  60.000
          lembur       2 orang × 50.000             = 100.000
          listrik                                   =  25.000
          biaya tambahan                            = 185.000
          keuntungan tambahan  200.000 - 185.000    =  15.000

        Jam 22.00 sampai 23.00
          pendapatan   4 gelas × 20.000             =  80.000
          bahan baku   4 gelas × 6.000              =  24.000
          lembur       2 orang × 50.000             = 100.000
          listrik                                   =  25.000
          biaya tambahan                            = 149.000
          keuntungan tambahan  80.000 - 149.000     = -69.000
        `,
        { caption: 'Rincian tabel di atas. Angkanya ilustrasi.' },
      ),
      p(
        'Jam pertama setelah pukul 21.00 masih memberi keuntungan, walaupun hanya Rp15.000, jauh dari Rp150.000 yang dibayangkan Dimas. Jam kedua justru merugi Rp69.000. Kalau Bu Rina mengikuti hitungan rata-rata, kedai akan buka sampai pukul 23.00 dan setiap hari kehilangan uang di jam terakhir. Kalau ia berpikir di margin, kedai buka sampai pukul 22.00 dan berhenti di sana.',
      ),
      p(
        'Kenapa rata-rata menipu? Karena Rp150.000 per jam itu berasal dari jam-jam ramai, seperti jam berangkat kerja dan jam makan siang. Rata-rata mencampur jam ramai dan jam sepi menjadi satu angka, lalu angka itu dipakai untuk menebak jam yang paling sepi. Perhatikan juga apa yang tidak masuk ke tabel. Sewa ruko dibayar sama besar berapa pun jam bukanya, jadi sewa tidak ikut menentukan apakah satu jam tambahan layak.',
      ),

      h2('3. Aturan memutuskan di margin'),
      p(
        'Dari tabel itu lahir aturan yang dipakai di seluruh ilmu ekonomi. Lanjutkan sebuah kegiatan selama manfaat dari unit tambahannya lebih besar daripada biaya tambahannya, dan berhenti ketika biaya tambahannya mulai lebih besar. OpenStax menuliskannya untuk konsumen. Konsumen yang rasional hanya membeli unit tambahan selama tambahan kepuasannya melebihi biaya peluangnya.',
      ),
      p(
        'Aturan ini juga menjelaskan kenapa keputusan nyata jarang berupa semua atau tidak sama sekali. OpenStax mencatat bahwa kebanyakan pilihan tidak berada di ujung garis anggaran, misalnya seluruh uang untuk kopi atau seluruhnya untuk tiket bus. Orang memilih titik di tengah, dan titik itu ditemukan dengan bertanya berulang kali "satu lagi, layak atau tidak". Pertanyaan Bu Rina bukan "buka malam atau tidak", melainkan "sampai jam berapa".',
      ),

      h2('4. Kepuasan yang semakin kecil'),
      p(
        'Manfaat tambahan tidak hanya turun karena pembeli berkurang, seperti jam malam di Kopi Pagi. Manfaat tambahan juga turun di dalam diri satu orang. OpenStax menyebut pola ini hukum utilitas marginal yang menurun. Semakin banyak seseorang memakai satu barang, semakin kecil tambahan kepuasan dari setiap unit berikutnya.',
      ),
      p(
        'Dimas merasakannya setiap pagi. Gelas kopi pertama sebelum shift membuatnya bangun dan siap bekerja. Gelas kedua masih enak, tetapi tidak semenyenangkan yang pertama. Gelas ketiga membuat jantungnya berdebar dan ia mulai menyesal. Misalkan Dimas menilai gelas pertama setara Rp30.000, gelas kedua Rp15.000, dan gelas ketiga Rp5.000, sedangkan harga Kopi susu Rp18.000. Aturan margin memberi jawaban yang jelas. Gelas pertama layak dibeli karena nilainya di atas harga, sedangkan gelas kedua tidak, karena Rp15.000 lebih kecil daripada Rp18.000.',
      ),
      p(
        'Angka nilai itu rekaan, dan dalam kehidupan nyata tidak ada yang menuliskannya. Tetapi polanya nyata. OpenStax memakai pola ini untuk menjelaskan kenapa orang yang paling menyukai es krim pun tidak memutuskan hanya makan es krim selamanya, dan kenapa orang yang menikmati waktu luang tetap memilih bekerja sebagian waktunya.',
      ),

      h2('5. Sunk cost, biaya yang harus dilupakan'),
      p(
        'Tiga bulan lalu Bu Rina meluncurkan menu Kopi Pandan. Ia sudah menghabiskan Rp8.000.000 untuk melatih barista, menguji resep, dan mencetak menu baru. Ternyata peminatnya sedikit. Setiap bulan menu itu menghasilkan pendapatan Rp1.500.000, sedangkan bahan dan tenaga khusus untuknya menghabiskan Rp2.100.000. Setiap bulan menu itu merugi Rp600.000.',
      ),
      p(
        'Godaannya adalah berkata "sayang, sudah keluar delapan juta". Tetapi delapan juta itu tidak akan kembali, baik menunya dilanjutkan maupun dihentikan. Itulah sunk cost. OpenStax menjelaskan bahwa kerangka biaya peluang hanya melihat ke depan, sehingga sunk cost tidak boleh memengaruhi keputusan sekarang. Pertanyaan yang benar hanya satu. Mulai bulan depan, apakah manfaat tambahan dari mempertahankan menu itu lebih besar daripada biaya tambahannya? Dengan angka sekarang jawabannya tidak, kecuali Bu Rina punya alasan kuat bahwa peminatnya akan bertambah.',
      ),
      p(
        'OpenStax memberi contoh Selena yang membayar tiket bioskop 8 dolar, lalu setelah 30 menit sadar filmnya buruk sekali. Uang tiketnya sudah hilang. Pilihannya tinggal dua, menghabiskan 90 menit berikutnya menderita di kursi bioskop atau melakukan hal lain. OpenStax juga mencatat bahwa melupakan sunk cost terasa berat, karena sering berarti mengakui keputusan lama yang keliru. Banyak perusahaan sulit menghentikan produk yang gagal justru karena sudah menghabiskan banyak uang untuknya.',
      ),

      h2('6. Margin di pajak penghasilanmu'),
      p(
        'Contoh margin yang paling dekat dengan kehidupan pekerja di Indonesia ada di pajak penghasilan orang pribadi. Pasal 17 Undang-Undang Pajak Penghasilan, sebagaimana diubah UU Nomor 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan, membagi Penghasilan Kena Pajak ke dalam lapisan dengan tarif yang berbeda.',
      ),
      table(
        ['Lapisan Penghasilan Kena Pajak setahun', 'Tarif'],
        [
          ['sampai dengan Rp60.000.000', '5 persen'],
          ['di atas Rp60.000.000 sampai dengan Rp250.000.000', '15 persen'],
          ['di atas Rp250.000.000 sampai dengan Rp500.000.000', '25 persen'],
          ['di atas Rp500.000.000 sampai dengan Rp5.000.000.000', '30 persen'],
          ['di atas Rp5.000.000.000', '35 persen'],
        ],
        'Pasal 17 ayat (1) huruf a UU Pajak Penghasilan sebagaimana diubah UU Nomor 7 Tahun 2021.',
      ),
      p(
        'Setiap tarif hanya berlaku untuk bagian penghasilan yang jatuh di lapisannya. Misalkan Penghasilan Kena Pajak kakak Dimas naik dari Rp60.000.000 menjadi Rp70.000.000 setahun. Seluruh Rp60.000.000 pertama tetap dikenai 5 persen. Hanya Rp10.000.000 tambahannya yang masuk lapisan kedua dan dikenai 15 persen.',
      ),
      code(
        'text',
        `
        PKP Rp60.000.000
          5%  × 60.000.000                         = 3.000.000

        PKP Rp70.000.000
          5%  × 60.000.000                         = 3.000.000
          15% × 10.000.000                         = 1.500.000
          jumlah pajak                             = 4.500.000

        tarif rata-rata   4.500.000 / 70.000.000   = 6,43%
        tarif marginal                             = 15%
        `,
        { caption: 'Tarif dari Pasal 17 UU Pajak Penghasilan. Penghasilannya ilustrasi.' },
      ),
      p(
        'Tambahan penghasilan Rp10.000.000 itu menambah pajak Rp1.500.000, jadi tambahan yang dibawa pulang Rp8.500.000. Inilah yang dimaksud tarif marginal 15 persen. Tarif rata-ratanya hanya 6,43 persen, karena sebagian besar penghasilannya masih dikenai 5 persen. Untuk keputusan tambahan, misalnya menerima pekerjaan sampingan, yang perlu dilihat adalah tarif marginal, karena tarif itulah yang dikenakan pada rupiah tambahan.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung pajak penghasilan untuk Penghasilan Kena Pajak Rp300.000.000 setahun dengan tabel Pasal 17 di atas. Setelah itu tentukan tarif marginal dan tarif rata-ratanya.',
      ),
      code(
        'text',
        `
        5%  × 60.000.000                          =  3.000.000
        15% × 190.000.000                         = 28.500.000
        25% × 50.000.000                          = 12.500.000
        jumlah pajak                              = 44.000.000

        tarif marginal                            = 25%
        tarif rata-rata  44.000.000 / 300.000.000 = 14,67%
        `,
        { caption: 'Jawaban Coba sendiri.' },
      ),
      p(
        'Lapisan kedua berisi Rp190.000.000, yaitu selisih Rp250.000.000 dan Rp60.000.000. Sisa penghasilan di atas Rp250.000.000 adalah Rp50.000.000, dan hanya bagian itu yang dikenai 25 persen. Tarif marginalnya 25 persen, tetapi pajak keseluruhannya hanya 14,67 persen dari penghasilan kena pajak.',
      ),

      h2('Rangkuman'),
      ul(
        'Marginal berarti tambahan satu unit. Analisis marginal membandingkan manfaat dan biaya dari sedikit lebih banyak atau sedikit lebih sedikit.',
        'Rata-rata bisa menyesatkan untuk keputusan tambahan, karena mencampur unit yang ramai dan unit yang sepi menjadi satu angka.',
        'Lanjutkan selama manfaat tambahan lebih besar daripada biaya tambahan, dan berhenti saat biaya tambahan mulai lebih besar.',
        'Kepuasan dari setiap unit tambahan biasanya semakin kecil, dan pola ini membuat orang jarang memilih semua atau tidak sama sekali.',
        'Sunk cost sudah hilang apa pun keputusannya, jadi tidak boleh ikut menentukan keputusan sekarang.',
        'Pajak penghasilan orang pribadi berlapis. Tarif marginal berlaku untuk rupiah tambahan, dan tarif rata-rata tidak pernah melebihi tarif marginal.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Penjelasan Pasal 17 dalam UU Nomor 7 Tahun 2021 sendiri memuat contoh penghitungan untuk wajib pajak orang pribadi dengan Penghasilan Kena Pajak Rp6.000.000.000. Contoh resmi ini memperlihatkan cara kerja lapisan sampai lapisan tertinggi.',
      ),
      code(
        'text',
        `
        5%  × Rp60.000.000          = Rp3.000.000
        15% × Rp190.000.000         = Rp28.500.000
        25% × Rp250.000.000         = Rp62.500.000
        30% × Rp4.500.000.000       = Rp1.350.000.000
        35% × Rp1.000.000.000       = Rp350.000.000
                                      Rp1.794.000.000
        `,
        {
          caption:
            'Disalin dari penjelasan Pasal 17 ayat (1) huruf a, UU Nomor 7 Tahun 2021. Jumlahnya dihitung ulang dan cocok.',
        },
      ),
      p(
        'Pajak terutangnya Rp1.794.000.000. Kalau dibagi penghasilan kena pajaknya, tarif rata-ratanya 29,9 persen, padahal tarif tertinggi yang tertulis 35 persen. Hanya Rp1.000.000.000 terakhir, yaitu bagian di atas Rp5.000.000.000, yang dikenai 35 persen.',
      ),
      p(
        'Contoh resmi ini memperlihatkan bahwa pembuat undang-undang sendiri menghitung secara marginal. Setiap lapisan dihitung terpisah, lalu dijumlahkan. Tidak ada satu pun lapisan yang dikalikan dengan seluruh penghasilan. Kalau kamu membaca berita "orang berpenghasilan di atas lima miliar dikenai pajak 35 persen", sekarang kamu tahu bahwa kalimat itu hanya benar untuk bagian penghasilan di atas lima miliar.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Cara berpikir rata-rata dan cara berpikir total melahirkan beberapa salah kaprah yang sangat umum.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Jangan naik gaji sedikit, nanti masuk lapisan pajak lebih tinggi dan bersihnya malah turun"',
            'Kata "masuk lapisan 15 persen" terdengar seperti seluruh gaji dikenai 15 persen',
            'Hanya bagian di atas batas lapisan yang dikenai tarif lebih tinggi. Dengan tarif berlapis Pasal 17, penghasilan setelah pajak penghasilan selalu ikut naik',
          ],
          [
            '"Sudah keluar banyak uang, sayang kalau berhenti sekarang"',
            'Berhenti terasa seperti membuang uang yang sudah keluar',
            'Uang itu sudah hilang apa pun keputusannya. Yang bisa dihemat hanya biaya mulai sekarang',
          ],
          [
            '"Rata-rata per jam untung, jadi tambah jam pasti untung"',
            'Angka rata-rata terlihat seperti angka setiap jam',
            'Jam tambahan biasanya jam paling sepi. Keuntungannya harus dihitung sendiri',
          ],
        ],
      ),
      p(
        'Baris pertama layak dibuktikan dengan angka, karena salah kaprah ini bisa membuat orang menolak kenaikan penghasilan. Misalkan Penghasilan Kena Pajak naik sedikit, dari Rp60.000.000 menjadi Rp61.000.000. Kalau seluruh Rp61.000.000 dikalikan 15 persen, pajaknya Rp9.150.000 dan yang dibawa pulang Rp51.850.000, lebih kecil daripada Rp57.000.000 sebelum naik. Kelihatannya rugi. Tetapi itu cara hitung yang salah. Cara yang benar memberi pajak Rp3.000.000 ditambah 15 persen dari Rp1.000.000, yaitu Rp3.150.000, dan yang dibawa pulang Rp57.850.000. Penghasilan bersihnya naik Rp850.000.',
      ),
      callout(
        'warning',
        'Periksa cara hitungnya, bukan hanya hasilnya',
        'Setiap kali ada yang berkata "naik sedikit malah rugi karena pajak", minta ia menunjukkan hitungannya per lapisan. Hampir selalu ia mengalikan seluruh penghasilan dengan tarif lapisan tertinggi.',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan berpikir di margin biasanya terjadi saat memilih angka mana yang dipakai.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai rata-rata untuk keputusan tambahan',
            'Rata-rata sudah dihitung dan terlihat meyakinkan',
            'Jam ke-15 Kopi Pagi tampak untung Rp150.000 padahal rugi Rp69.000',
          ],
          [
            'Memasukkan biaya tetap ke hitungan tambahan',
            'Semua biaya terasa harus dihitung',
            'Sewa ruko tidak berubah karena satu jam tambahan, jadi tidak ikut menentukan keputusan itu',
          ],
          [
            'Mengalikan seluruh penghasilan dengan tarif lapisan tertinggi',
            'Tabel tarif dibaca seperti tabel harga',
            'PKP Rp70.000.000 dikira berpajak Rp10.500.000 padahal Rp4.500.000',
          ],
          [
            'Memasukkan sunk cost ke perhitungan',
            'Uang yang sudah keluar terasa harus "dikembalikan"',
            'Keputusan melanjutkan yang rugi terus diambil demi uang yang tidak akan kembali',
          ],
          [
            'Mengartikan marginal sebagai margin keuntungan',
            'Kata margin di toko berarti selisih harga jual dan modal',
            'Penjelasan tentang unit tambahan disalahpahami sebagai pembahasan laba per barang',
          ],
        ],
      ),
      p(
        'Baris kedua sering luput karena terasa teliti. Orang yang memasukkan sewa ke perhitungan jam tambahan merasa sedang menghitung lebih lengkap. Padahal ia sedang membebankan biaya yang tetap dibayar walaupun kedai tidak buka malam. Biaya tetap memang menentukan apakah kedai layak dipertahankan secara keseluruhan, tetapi tidak menentukan apakah satu jam tambahan layak. Mikroekonomi membahas perbedaan biaya tetap dan biaya variabel secara tuntas.',
      ),
      callout(
        'tip',
        'Satu pertanyaan untuk setiap keputusan tambahan',
        'Tanyakan "apa yang berubah kalau aku melakukan satu lagi?" Hanya pendapatan dan biaya yang berubah yang masuk hitungan.',
      ),

      references(
        {
          label: '2.1 How Individuals Make Choices Based on Their Budget Constraint',
          href: 'https://openstax.org/books/principles-economics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bagian Marginal Decision-Making and Diminishing Marginal Utility serta Sunk Costs',
        },
        {
          label: 'UU No. 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan',
          href: 'https://peraturan.bpk.go.id/Details/185162/uu-no-7-tahun-2021',
          source: 'JDIH BPK',
          note: 'Pasal 17 ayat (1) huruf a dan penjelasannya, berisi tarif dan contoh penghitungan',
        },
      ),
    ],
  ),
  written(
    'insentif',
    'Insentif, Alasan Orang Mengubah Perilaku',
    15,
    'Orang menanggapi insentif, baik berupa uang maupun bukan. Insentif positif dan negatif, cukai sebagai insentif dari negara, dan cara insentif yang dirancang tergesa-gesa justru membelokkan perilaku.',
    [
      p(
        'Tiga bulan lalu Bu Rina mencetak kartu stempel. Setiap pembelian satu gelas mendapat satu stempel, dan sepuluh stempel bisa ditukar dengan satu gelas gratis. Hasilnya cepat terlihat. Pelanggan yang tadinya datang seminggu sekali kini datang hampir setiap hari, dan beberapa mahasiswa sengaja memilih Kopi Pagi daripada kedai di seberang jalan karena kartunya hampir penuh.',
      ),
      p(
        'Tetapi Dimas melihat hal lain. Sekelompok empat orang yang biasanya membayar satu kali untuk empat gelas kini meminta empat struk terpisah, supaya masing-masing dapat stempel. Antrean di jam ramai menjadi lebih lambat, dan satu pelanggan bahkan bertanya apakah membeli air mineral juga mendapat stempel. Tidak ada yang curang. Semua orang hanya menanggapi aturan baru dengan cara yang paling menguntungkan dirinya, dan sebagian tanggapan itu tidak pernah dibayangkan Bu Rina.',
      ),

      terms(
        {
          term: 'insentif',
          meaning:
            'Imbalan atau beban yang membuat sebuah pilihan menjadi lebih menarik atau kurang menarik, sehingga orang cenderung mengubah perilakunya. Kata ini diserap dari bahasa Inggris incentive. Insentif tidak sama dengan bonus. Bonus hanya salah satu bentuknya, sedangkan harga, denda, antrean, pujian, dan rasa malu juga insentif. Contohnya kartu stempel Kopi Pagi membuat datang lagi menjadi lebih menarik.',
        },
        {
          term: 'disinsentif (insentif negatif)',
          meaning:
            'Insentif yang membuat sebuah pilihan kurang menarik, misalnya denda keterlambatan, pajak tambahan, atau antrean panjang. Contohnya cukai rokok membuat harga sebatang rokok lebih mahal, sehingga membeli rokok menjadi kurang menarik bagi sebagian orang.',
        },
        {
          term: 'cukai',
          meaning:
            'Pungutan negara atas barang tertentu yang sifatnya diatur Undang-Undang Cukai, misalnya hasil tembakau. Menurut Pasal 2 UU Nomor 39 Tahun 2007, barang kena cukai adalah barang yang konsumsinya perlu dikendalikan, peredarannya perlu diawasi, pemakaiannya dapat menimbulkan dampak negatif, atau pemakaiannya perlu pembebanan pungutan negara demi keadilan dan keseimbangan. Undang-undang itu mengenal pelunasan cukai dengan pelekatan pita cukai, dan pita itulah yang terlihat di bungkus rokok.',
        },
        {
          term: 'harga jual eceran (HJE)',
          meaning:
            'Menurut PMK 192/PMK.010/2021, harga jual eceran adalah harga yang ditetapkan sebagai dasar penghitungan besarnya cukai, dan angkanya tercantum di pita cukai. Batasan harga jual eceran adalah rentang yang ditetapkan Menteri Keuangan untuk setiap jenis dan golongan hasil tembakau. Contohnya harga jual eceran sigaret kretek mesin golongan I pada 2024 paling rendah Rp2.260 per batang. Harga ini tidak sama dengan harga yang dibayar pembeli di warung. Peraturan yang sama menyebut harga di tingkat konsumen akhir sebagai harga transaksi pasar, dan harga itu dipantau terpisah.',
        },
        {
          term: 'moral hazard',
          meaning:
            'Kecenderungan seseorang menjadi kurang berhati-hati setelah risikonya ditanggung pihak lain, dibaca "morel hezerd". Kata moral di sini tidak menuduh orangnya jahat. Penjelasan Hadiah Nobel Ekonomi 2016 memberi contoh asuransi kendaraan. Kalau seluruh kerugian diganti, pemilik kendaraan bisa menjadi lebih ceroboh, dan karena itu polis asuransi biasanya memuat bagian kerugian yang tetap ditanggung sendiri.',
        },
        {
          term: 'akibat yang tidak diinginkan (unintended consequences)',
          meaning:
            'Tanggapan terhadap sebuah aturan yang tidak dibayangkan pembuatnya, dan sering bertentangan dengan tujuan aturan itu. Contohnya pelanggan yang meminta struk terpisah demi stempel, sehingga antrean menjadi lebih lambat. Istilah Inggrisnya sering dipakai apa adanya dalam diskusi kebijakan.',
        },
      ),

      h2('1. Orang menanggapi insentif'),
      p(
        'Insentif adalah imbalan atau beban yang mengubah seberapa menarik sebuah pilihan. Begitu ada insentif baru, sebagian orang mengubah pilihannya. Gagasan ini bukan hal baru bagimu. Di sub-bab 1.2, kenaikan harga tiket bus mengubah biaya peluang Dimas. Kopi menjadi relatif lebih murah dibanding perjalanan, dan wajar bila Dimas lalu sedikit mengurangi perjalanan. Harga adalah insentif yang paling sering kita temui setiap hari.',
      ),
      p(
        'Ilmu ekonomi memakai gagasan ini sebagai dasar hampir semua analisisnya. Kalau ingin menebak apa yang terjadi setelah sebuah aturan berubah, pertanyaan pertama yang diajukan ekonom adalah "insentif siapa yang berubah, dan ke arah mana". Jawabannya tidak selalu menebak dengan tepat apa yang akan dilakukan setiap orang, tetapi biasanya menunjukkan ke mana kebanyakan orang akan bergerak.',
      ),

      h2('2. Insentif positif dan negatif'),
      p(
        'Insentif bisa mendorong atau menahan. Insentif positif membuat sebuah pilihan lebih menarik, sedangkan insentif negatif atau disinsentif membuatnya kurang menarik. Tabel berikut memperlihatkan bahwa keduanya ada di sekitar kita setiap hari.',
      ),
      table(
        ['Insentif', 'Jenisnya', 'Perilaku yang didorong atau ditahan'],
        [
          ['Kartu stempel Kopi Pagi', 'Positif', 'Mendorong pelanggan datang lagi'],
          ['Bonus penjualan untuk karyawan', 'Positif', 'Mendorong karyawan menjual lebih banyak'],
          ['Denda keterlambatan membayar tagihan', 'Negatif', 'Menahan orang menunda pembayaran'],
          ['Cukai hasil tembakau', 'Negatif', 'Menahan konsumsi rokok'],
          ['Antrean panjang di jam ramai', 'Negatif', 'Menahan sebagian orang datang di jam itu'],
        ],
        'Contoh baris pertama, kedua, dan kelima adalah ilustrasi.',
      ),
      p(
        'Perhatikan baris terakhir. Tidak ada yang memasang antrean panjang dengan sengaja, tetapi antrean tetap bekerja sebagai insentif. Waktu tunggu adalah biaya, seperti dibahas di sub-bab 1.2, jadi sebagian pelanggan memilih datang pukul 10.00 saat kedai sepi. Insentif tidak harus dirancang seseorang untuk bisa mengubah perilaku.',
      ),

      h2('3. Insentif tidak selalu berupa uang'),
      p(
        'Uang adalah insentif yang paling mudah dihitung, tetapi bukan satu-satunya. Orang juga menanggapi reputasi, rasa malu, kebanggaan, kenyamanan, dan waktu. Pemilik kedai menjaga kebersihan karena takut mendapat ulasan buruk di aplikasi peta. Pelajar belajar lebih keras karena ingin dipuji guru atau tidak ingin malu di depan teman. Karyawan bertahan di tempat kerja yang gajinya biasa saja karena jam kerjanya cocok dengan jadwal kuliahnya, seperti Dimas.',
      ),
      p(
        'Insentif bukan uang sering sama kuatnya dengan uang, dan kadang keduanya saling bertabrakan. Kalau Bu Rina memasang papan "Barista Terbaik Bulan Ini", ia memakai insentif kebanggaan tanpa mengeluarkan uang. Tetapi kalau papan itu hanya menilai jumlah gelas, ia bisa membuat barista saling berebut pelanggan dan berhenti saling membantu. Bagian 5 membahas kenapa hal seperti itu terjadi.',
      ),

      h2('4. Pajak sebagai insentif, contoh cukai rokok'),
      p(
        'Negara juga memakai insentif. Salah satu yang paling jelas di Indonesia adalah cukai. Pasal 2 Undang-Undang Nomor 39 Tahun 2007 tentang perubahan Undang-Undang Cukai menyebut empat sifat barang yang dikenai cukai. Konsumsinya perlu dikendalikan, peredarannya perlu diawasi, pemakaiannya dapat menimbulkan dampak negatif bagi masyarakat atau lingkungan hidup, atau pemakaiannya perlu pembebanan pungutan negara demi keadilan dan keseimbangan. Sifat pertama adalah bahasa hukum untuk disinsentif.',
      ),
      p(
        'Besarnya cukai hasil tembakau ditetapkan Peraturan Menteri Keuangan, per batang dan per golongan pabrik. Tabel berikut mengambil satu jenis saja, sigaret kretek mesin golongan I, dari empat peraturan yang berurutan.',
      ),
      table(
        ['Tahun', 'Tarif cukai per batang', 'Batasan harga jual eceran per batang', 'Peraturan'],
        [
          ['2022', 'Rp985', 'paling rendah Rp1.905', 'PMK 192/PMK.010/2021'],
          ['2023', 'Rp1.101', 'paling rendah Rp2.055', 'PMK 191/PMK.010/2022'],
          ['2024', 'Rp1.231', 'paling rendah Rp2.260', 'PMK 191/PMK.010/2022'],
          ['2025', 'Rp1.231', 'paling rendah Rp2.375', 'PMK 97 Tahun 2024'],
        ],
        'Sigaret kretek mesin (SKM) golongan I buatan dalam negeri. Angka dari lampiran setiap PMK, diunduh dari JDIH BPK.',
      ),
      p(
        'Dari 2022 ke 2023 tarifnya naik dari Rp985 ke Rp1.101 per batang, kenaikan 11,78 persen. Dari 2023 ke 2024 naik lagi ke Rp1.231, kenaikan 11,81 persen. Dalam dua tahun, tarifnya naik 24,97 persen. Pada 2024, untuk rokok jenis ini dengan harga jual eceran di batas terendah Rp2.260 per batang, cukainya saja sudah lebih dari separuh harga jual eceran itu. Bagi pembeli, cukai ini muncul sebagai harga yang lebih mahal, dan harga yang lebih mahal adalah insentif untuk membeli lebih sedikit.',
      ),
      p(
        'Tabel ini hanya menunjukkan insentifnya, bukan hasilnya. Seberapa banyak orang benar-benar mengurangi rokok setelah harganya naik adalah pertanyaan lain, dan jawabannya bergantung pada seberapa peka pembeli terhadap harga. Kepekaan itu punya nama dan cara menghitungnya sendiri, yaitu elastisitas, yang dibahas di Bab 4.',
      ),

      h2('5. Saat insentif membelokkan perilaku'),
      p(
        'Kelompok yang meminta empat struk di pembuka bukan kejadian aneh. Hadiah Nobel Ekonomi 2016 diberikan kepada Oliver Hart dan Bengt Holmström untuk teori kontrak, yaitu ilmu tentang cara merancang perjanjian seperti kontrak kerja dan polis asuransi. Penjelasan resmi Nobel memuat beberapa temuan yang menjelaskan kenapa insentif sering membelokkan perilaku.',
      ),
      p(
        'Temuan pertama tentang pekerjaan yang terdiri dari banyak tugas. Pada 1991, Holmström dan Paul Milgrom menganalisis pekerja yang tugasnya ada yang mudah diukur dan ada yang sulit diukur. Penjelasan Nobel memberi contoh guru. Kalau gaji guru bergantung pada nilai ujian siswa, yang mudah diukur, guru bisa menghabiskan terlalu sedikit waktu untuk mengajarkan hal yang sama pentingnya tetapi sulit diukur, seperti kreativitas dan berpikir mandiri. Hasil analisisnya, untuk pekerjaan seperti itu insentif yang lemah atau gaji tetap justru bisa menghasilkan pembagian usaha yang lebih seimbang.',
      ),
      p(
        'Temuan kedua tentang asuransi. Penjelasan Nobel menyebut bahwa asuransi yang menanggung seluruh kerugian mengundang moral hazard, karena orang yang seluruh risikonya ditanggung bisa menjadi lebih ceroboh. Itulah alasan polis asuransi kendaraan biasanya tidak mengganti seluruh kerugian. Bagian yang tetap ditanggung pemilik adalah insentif untuk tetap berhati-hati.',
      ),
      p(
        'Kalau diterapkan ke Kopi Pagi, temuan pertama menjelaskan masalah papan "Barista Terbaik Bulan Ini". Jumlah gelas mudah dihitung. Menjaga kebersihan, membantu rekan yang kewalahan, dan ramah kepada pelanggan sulit dihitung. Insentif yang hanya menilai jumlah gelas akan menarik usaha barista ke satu hal itu saja.',
      ),

      h2('6. Merancang insentif dengan hati-hati'),
      p(
        'Dari contoh-contoh di atas, ada tiga pertanyaan yang sebaiknya diajukan sebelum memasang insentif baru. Pertama, apa saja yang ingin didorong, termasuk yang sulit diukur? Kedua, bagaimana orang bisa mendapat imbalan tanpa melakukan hal yang dimaksud, misalnya memecah struk? Ketiga, siapa saja yang ikut terkena aturan itu selain sasarannya, misalnya pelanggan lain yang antreannya menjadi lambat?',
      ),
      p(
        'Bu Rina akhirnya mengubah aturan kartunya. Stempel diberikan per kunjungan, bukan per gelas, dan maksimal satu stempel per orang per hari. Pelanggan tetap terdorong datang lagi, dan alasan memecah struk hilang. Aturan baru ini pun bisa saja memunculkan akal-akalan lain, dan Bu Rina harus terus mengamatinya. Merancang insentif bukan pekerjaan sekali jadi.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan aturan lama, pelanggan yang membeli 10 gelas Kopi susu seharga Rp18.000 mendapat gelas ke-11 gratis. Berapa sebenarnya potongan harga yang ia terima, dihitung sebagai persen dari harga 11 gelas? Setelah itu, sebutkan dua perilaku yang mungkin muncul kalau Bu Rina memberi kasir bonus Rp1.000 untuk setiap gelas yang terjual. Satu perilaku yang diharapkan, satu yang tidak.',
      ),
      code(
        'text',
        `
        dibayar        10 gelas × 18.000         = 180.000
        didapat        11 gelas
        harga 11 gelas 11 × 18.000               = 198.000
        potongan       18.000 / 198.000          = 9,09%
        `,
        { caption: 'Jawaban bagian pertama. Angkanya ilustrasi.' },
      ),
      p(
        'Potongannya 9,09 persen, bukan 10 persen, karena gelas gratis itu dibandingkan dengan harga 11 gelas, bukan 10 gelas. Untuk bagian kedua, jawabanmu bisa berbeda. Perilaku yang diharapkan misalnya kasir lebih rajin menawarkan ukuran besar atau kue pendamping. Perilaku yang tidak diharapkan misalnya kasir berebut melayani pelanggan, enggan mengerjakan tugas yang tidak menghasilkan penjualan seperti mencuci peralatan, atau mendesak pelanggan sampai mereka tidak nyaman.',
      ),

      h2('Rangkuman'),
      ul(
        'Insentif adalah imbalan atau beban yang membuat sebuah pilihan lebih atau kurang menarik, dan orang mengubah perilakunya karena insentif.',
        'Insentif positif mendorong, insentif negatif atau disinsentif menahan. Harga adalah insentif yang paling sering kita temui.',
        'Insentif tidak selalu uang. Reputasi, rasa malu, kebanggaan, kenyamanan, dan waktu juga insentif.',
        'Negara memakai cukai sebagai disinsentif. Undang-Undang Cukai menyebut barang yang konsumsinya perlu dikendalikan sebagai salah satu sifat barang kena cukai.',
        'Insentif yang hanya mengukur hal yang mudah diukur bisa menarik usaha menjauh dari hal penting yang sulit diukur, sesuai temuan Holmström dan Milgrom.',
        'Sebelum memasang insentif, tanyakan apa yang ingin didorong, bagaimana orang bisa mengakalinya, dan siapa lagi yang terkena.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Cukai hasil tembakau di Indonesia memperlihatkan satu hal yang jarang disadari, yaitu sebuah insentif bisa membawa lebih dari satu tujuan sekaligus. Pasal 2 Undang-Undang Cukai menyebut pengendalian konsumsi sebagai salah satu sifat barang kena cukai. Tetapi bagian pertimbangan PMK 191/PMK.010/2022, yang menetapkan tarif 2023 dan 2024, menyebut bahwa pemerintah dan DPR telah menyepakati target penerimaan cukai tahun 2023 dan alternatif kebijakan untuk mencapai target penerimaan 2023 dan 2024.',
      ),
      p(
        'Jadi tarif yang sama diharapkan bekerja ke dua arah. Sebagai disinsentif, tarif yang lebih tinggi diharapkan membuat orang membeli lebih sedikit rokok. Sebagai sumber penerimaan, tarif yang lebih tinggi diharapkan menambah uang yang masuk ke negara. Kedua tujuan itu bisa saling menarik. Kalau tarifnya sangat berhasil membuat orang berhenti merokok, jumlah batang yang terjual turun dan penerimaan dari setiap tarif ikut tertekan. Kalau orang tetap membeli dalam jumlah yang hampir sama, penerimaan naik tetapi konsumsi tidak banyak terkendali.',
      ),
      p(
        'PMK 97 Tahun 2024 untuk tahun 2025 memperlihatkan alat yang berbeda. Tarif cukai sigaret kretek mesin golongan I tidak berubah, tetap Rp1.231 per batang, tetapi batasan harga jual eceran terendahnya naik dari Rp2.260 menjadi Rp2.375. Dengan kata lain, tahun itu yang disesuaikan adalah batas terendah harga jual eceran, bukan tarifnya. Materi ini tidak menilai kebijakan mana yang lebih tepat. Yang perlu kamu tangkap adalah cara membacanya. Setiap kali melihat pajak atau subsidi baru, tanyakan insentif siapa yang berubah, ke arah mana, dan tujuan apa saja yang dibawanya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kata insentif sering dipakai dalam arti yang terlalu sempit.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Insentif itu bonus atau tunjangan"',
            'Di kantor, kata insentif memang sering dipakai untuk tambahan gaji',
            'Bonus hanya satu bentuk insentif. Harga, denda, pajak, antrean, dan reputasi juga insentif',
          ],
          [
            '"Kalau cukai dinaikkan, penerimaan negara pasti naik"',
            'Tarif yang lebih tinggi dikalikan jumlah yang sama memang lebih besar',
            'Jumlah yang dibeli ikut berubah. Hasilnya bergantung pada seberapa kuat pembeli menanggapi harga, dibahas di Bab 4',
          ],
          [
            '"Kalau aturannya diakali, salahnya orang yang mengakali, aturannya sudah benar"',
            'Aturannya ditulis dengan niat baik',
            'Orang menanggapi insentif yang benar-benar ada, bukan niat pembuatnya. Aturan yang mudah diakali perlu dirancang ulang',
          ],
        ],
      ),
      p(
        'Baris kedua penting karena sering muncul dalam perdebatan pajak. Perhitungan "tarif naik berarti penerimaan naik" diam-diam menganggap jumlah yang dibeli tidak berubah, padahal insentif justru dimaksudkan untuk mengubah jumlah yang dibeli. Kalau jumlahnya turun sedikit, penerimaan bisa naik. Kalau jumlahnya turun banyak, penerimaan bisa turun. Tanpa mengetahui seberapa kuat tanggapan pembeli, kedua kemungkinan itu sama-sama terbuka.',
      ),
      callout(
        'tip',
        'Tanyakan siapa yang menanggapi',
        'Setiap kali mendengar janji bahwa sebuah aturan akan menghasilkan angka tertentu, tanyakan apakah perhitungannya sudah memasukkan perubahan perilaku orang yang terkena aturan itu.',
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan tentang insentif biasanya terjadi karena hanya melihat satu pihak atau satu ukuran.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi imbalan hanya untuk hal yang mudah diukur',
            'Ukuran yang jelas terasa adil dan mudah diperiksa',
            'Usaha berpindah dari hal penting yang sulit diukur, seperti contoh guru dan nilai ujian',
          ],
          [
            'Hanya memperhatikan sasaran aturan',
            'Aturannya memang ditujukan untuk sasaran itu',
            'Pihak lain ikut menanggapi, seperti pelanggan yang antreannya menjadi lambat',
          ],
          [
            'Menghitung persen kenaikan dengan angka baru sebagai pembagi',
            'Angka baru adalah angka yang sedang dibicarakan',
            'Kenaikan Rp1.101 ke Rp1.231 dihitung 10,56 persen, padahal yang benar 11,81 persen karena pembaginya angka lama',
          ],
          [
            'Menganggap tanggapan terjadi seketika dan sama besar bagi semua orang',
            'Contoh di buku sering hanya punya satu tokoh',
            'Sebagian orang langsung berubah, sebagian lambat, sebagian tidak berubah sama sekali',
          ],
        ],
      ),
      p(
        'Baris ketiga adalah kesalahan hitung yang paling sering di seluruh ilmu ekonomi, bukan hanya di sub-bab ini. Persen kenaikan selalu dihitung dari angka awal. Rumusnya ditulis sebagai `(nilai baru - nilai lama) / nilai lama`. Kenaikan Rp130 dari Rp1.101 adalah 11,81 persen. Kalau Rp130 itu dibagi Rp1.231, hasilnya 10,56 persen, angka yang terdengar wajar tetapi salah. Kesalahan kecil seperti ini akan terasa besar saat kamu menghitung inflasi dan pertumbuhan ekonomi di kategori Makroekonomi.',
      ),
      callout(
        'tip',
        'Tiga pertanyaan sebelum memasang insentif',
        'Apa saja yang ingin didorong? Bagaimana orang bisa mendapat imbalannya tanpa melakukan yang dimaksud? Siapa lagi yang ikut terkena? Kalau tiga pertanyaan ini sudah dijawab, sebagian besar akibat yang tidak diinginkan bisa dilihat sebelum terjadi.',
      ),

      references(
        {
          label: 'The Prize in Economic Sciences 2016, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2016/popular-information/',
          source: 'The Nobel Prize',
          note: 'Teori kontrak Hart dan Holmström, model banyak tugas, dan moral hazard pada asuransi',
        },
        {
          label:
            'UU No. 39 Tahun 2007 tentang Perubahan atas Undang-Undang Nomor 11 Tahun 1995 tentang Cukai',
          href: 'https://peraturan.bpk.go.id/Details/39962/uu-no-39-tahun-2007',
          source: 'JDIH BPK',
          note: 'Pasal 2 tentang sifat barang kena cukai',
        },
        {
          label: 'PMK No. 192/PMK.010/2021 tentang Tarif Cukai Hasil Tembakau',
          href: 'https://peraturan.bpk.go.id/Details/197499/pmk-no-192pmk0102021',
          source: 'JDIH BPK',
          note: 'Tarif dan batasan harga jual eceran 2022',
        },
        {
          label: 'PMK No. 191/PMK.010/2022',
          href: 'https://peraturan.bpk.go.id/Details/234018/pmk-no-191pmk0102022',
          source: 'JDIH BPK',
          note: 'Tarif 2023 dan 2024, serta pertimbangan target penerimaan',
        },
        {
          label: 'PMK No. 97 Tahun 2024',
          href: 'https://peraturan.bpk.go.id/Details/311469/pmk-no-97-tahun-2024',
          source: 'JDIH BPK',
          note: 'Batasan harga jual eceran 2025, tarif tidak berubah',
        },
      ),
    ],
  ),
  written(
    'model-dan-ceteris-paribus',
    'Model Ekonomi dan Ceteris Paribus',
    16,
    'Ekonom memahami dunia lewat model yang sengaja disederhanakan. Arti teori dan model, diagram aliran melingkar, asumsi ceteris paribus untuk memisahkan satu penyebab dari penyebab lain, dan kenapa dua hal yang bergerak bersama belum tentu saling menyebabkan.',
    [
      p(
        'Di dinding stasiun ada peta jalur kereta. Garisnya lurus dan berwarna-warni, jarak antarstasiun dibuat hampir sama, dan tidak ada satu pun gedung, sungai, atau belokan rel yang digambar. Kalau dibandingkan dengan foto udara, peta itu sangat tidak akurat. Tetapi Dimas tidak pernah tersesat karenanya. Untuk pertanyaan "turun di mana dan pindah jalur di mana", peta yang sederhana justru lebih berguna daripada foto udara yang lengkap.',
      ),
      p(
        'Minggu lalu Bu Rina menaikkan harga Latte di cabang Bogor dari Rp22.000 menjadi Rp24.000. Pada minggu yang sama hujan deras turun hampir setiap sore. Penjualan Latte di Bogor turun dari 140 menjadi 95 gelas sehari. Dimas langsung menyimpulkan bahwa kenaikan harga itu salah. Bu Rina tidak seyakin itu, karena ada dua hal yang berubah bersamaan. Untuk memisahkan keduanya, ekonom memakai dua alat yang menjadi isi sub-bab ini, yaitu model dan asumsi ceteris paribus.',
      ),

      terms(
        {
          term: 'teori dan model',
          meaning:
            'Menurut OpenStax, teori adalah gambaran yang disederhanakan tentang cara dua variabel atau lebih saling memengaruhi. Model kadang dipakai untuk gambaran yang lebih terapan, tetapi OpenStax memakai kedua kata itu bergantian, dan jalur ini mengikutinya. Kata model menyesatkan karena di luar ekonomi berarti tiruan yang persis atau peragawati. Model ekonomi justru sengaja tidak persis, seperti peta jalur kereta.',
        },
        {
          term: 'asumsi',
          meaning:
            'Hal yang dianggap benar supaya sebuah model bisa bekerja, walaupun di dunia nyata tidak selalu tepat. Contohnya garis anggaran Dimas di sub-bab 1.2 menganggap ia hanya membeli dua barang. Asumsi bukan kebohongan. Asumsi adalah pernyataan terbuka tentang apa yang sengaja ditinggalkan, dan model yang baik menyebut asumsinya.',
        },
        {
          term: 'ceteris paribus',
          meaning:
            'Frasa Latin yang berarti "hal lain tetap sama", dibaca "keteris paribus". Ekonom memakainya apa adanya, termasuk dalam buku berbahasa Indonesia. OpenStax menjelaskan bahwa setiap kurva permintaan dan penawaran dibangun di atas asumsi ceteris paribus, yaitu tidak ada faktor lain selain harga yang berubah. Contohnya pertanyaan "berapa Latte terjual kalau harganya naik, ceteris paribus" berarti cuaca, libur sekolah, dan harga kedai sebelah dianggap tidak berubah.',
        },
        {
          term: 'diagram aliran melingkar (circular flow diagram)',
          meaning:
            'Model pertama yang dipakai OpenStax untuk menggambarkan perekonomian. Isinya dua kelompok, yaitu rumah tangga dan perusahaan, yang bertemu di dua pasar, yaitu pasar barang dan jasa serta pasar faktor produksi. Barang dan tenaga kerja mengalir ke satu arah, sedangkan uang mengalir ke arah sebaliknya. Contohnya Dimas menjual tenaganya ke Kopi Pagi lalu membelanjakan upahnya di warung.',
        },
        {
          term: 'rumah tangga dan perusahaan',
          meaning:
            'Dua pelaku dalam diagram aliran melingkar. Rumah tangga adalah orang atau keluarga yang memiliki tenaga kerja dan sumber daya lain, lalu membeli barang dan jasa. Perusahaan adalah pihak yang memakai sumber daya itu untuk menghasilkan barang dan jasa. Satu orang bisa berperan sebagai keduanya. Bu Rina adalah rumah tangga saat berbelanja sayur, dan Kopi Pagi miliknya adalah perusahaan.',
        },
        {
          term: 'korelasi dan kausalitas',
          meaning:
            'Korelasi berarti dua hal cenderung bergerak bersama. Kausalitas berarti satu hal benar-benar menyebabkan hal lain. Korelasi tidak membuktikan kausalitas, karena keduanya bisa sama-sama disebabkan hal ketiga. Contohnya penjualan es kopi dan penjualan kipas angin sama-sama naik di musim panas, padahal es kopi tidak menyebabkan orang membeli kipas.',
        },
        {
          term: 'volatile food',
          meaning:
            'Sebutan Bank Indonesia untuk kelompok bahan pangan yang harganya mudah bergejolak, seperti cabai, bawang, dan daging ayam. Dibaca "volatail fud". Kelompok ini dipisahkan dalam laporan inflasi karena harganya sering naik turun tajam akibat panen, cuaca, dan musim perayaan. Istilah ini dipakai di studi kasus sub-bab ini.',
        },
      ),

      h2('1. Ekonomi sebagai cara berpikir'),
      p(
        'OpenStax membuka pembahasan teori dengan kutipan John Maynard Keynes, salah satu ekonom paling berpengaruh abad ke-20. Dalam pengantar untuk buku seorang ekonom lain, Keynes menulis bahwa ekonomi bukan sekadar kumpulan kesimpulan.',
      ),
      code(
        'text',
        `
        "[Economics] is a method rather than a doctrine, an apparatus of the mind,
        a technique of thinking, which helps its possessor to draw correct conclusions."

        Terjemahan penulis:
        "[Ilmu ekonomi] adalah sebuah metode, bukan doktrin, sebuah perangkat pikiran,
        sebuah teknik berpikir, yang membantu pemiliknya menarik kesimpulan yang benar."
        `,
        {
          caption:
            'Kutipan Keynes seperti dimuat OpenStax 1.3. Terjemahan ditulis penulis materi ini.',
        },
      ),
      p(
        'OpenStax merangkumnya dalam satu kalimat. Ilmu ekonomi mengajarkan cara berpikir, bukan apa yang harus dipikirkan. Empat sub-bab sebelumnya sebenarnya sudah memberimu alatnya, yaitu kelangkaan, biaya peluang, berpikir di margin, dan insentif. Sub-bab ini membahas wadah tempat alat-alat itu dirangkai, yaitu model.',
      ),

      h2('2. Teori dan model, peta yang sengaja disederhanakan'),
      p(
        'OpenStax mendefinisikan teori sebagai gambaran yang disederhanakan tentang cara dua variabel atau lebih saling memengaruhi. Tujuannya mengambil masalah dunia nyata yang rumit lalu menyederhanakannya sampai tinggal yang paling penting. Teori yang baik cukup sederhana untuk dipahami, tetapi cukup lengkap untuk menangkap ciri utama dari hal yang dipelajari. OpenStax memakai kata teori dan model bergantian, dan jalur ini mengikutinya.',
      ),
      p(
        'OpenStax memberi contoh maket arsitek. Maket gedung di atas meja tidak punya pipa air dan kabel listrik, tetapi bisa memperlihatkan bagaimana gedung baru akan tampak di antara gedung lain. Peta jalur kereta di pembuka bekerja dengan cara yang sama. Analogi peta ini berhenti di satu titik. Peta kereta dibuat untuk satu pertanyaan saja, sedangkan model ekonomi sering dipakai untuk menjawab pertanyaan yang belum terpikirkan saat model itu dibuat. Karena itu model ekonomi harus selalu dibaca bersama asumsinya.',
      ),
      p(
        'OpenStax juga menekankan cara ekonom memakai model. Ekonom tidak menemukan jawabannya lebih dulu lalu menggambar grafik untuk menghiasnya. Mereka memakai grafik dari teori untuk menemukan jawabannya. Ekonom membawa sekumpulan teori di kepala seperti tukang kayu membawa kotak perkakas, lalu memilih teori yang cocok dengan masalah yang sedang dihadapi.',
      ),

      h2('3. Model pertama, diagram aliran melingkar'),
      p(
        'Model pertama yang dipakai OpenStax adalah diagram aliran melingkar. Perekonomian digambarkan berisi dua kelompok, rumah tangga dan perusahaan, yang bertemu di dua pasar. Di pasar barang dan jasa, perusahaan menjual dan rumah tangga membeli. Di pasar faktor produksi, rumah tangga menjual tenaga kerja dan sumber daya lain, sedangkan perusahaan membelinya. OpenStax memberi huruf A sampai D untuk empat arusnya.',
      ),
      table(
        ['Arus', 'Dari', 'Ke', 'Isinya', 'Contoh Kopi Pagi'],
        [
          ['A', 'Perusahaan', 'Rumah tangga', 'Barang dan jasa', 'Segelas Latte untuk pelanggan'],
          [
            'B',
            'Rumah tangga',
            'Perusahaan',
            'Pembayaran untuk barang dan jasa',
            'Rp22.000 yang dibayar pelanggan',
          ],
          [
            'C',
            'Rumah tangga',
            'Perusahaan',
            'Tenaga kerja, tanah, modal, bahan baku',
            'Tenaga Dimas di balik kasir',
          ],
          [
            'D',
            'Perusahaan',
            'Rumah tangga',
            'Upah dan pembayaran faktor produksi lain',
            'Upah bulanan Dimas',
          ],
        ],
        'Arus mengikuti OpenStax 1.3. Arus A dan B membentuk pasar barang dan jasa, arus C dan D membentuk pasar faktor produksi.',
      ),
      p(
        'Perhatikan bahwa setiap pasar punya dua arus yang berlawanan arah. Latte bergerak dari kedai ke pelanggan, uang bergerak dari pelanggan ke kedai. Tenaga Dimas bergerak dari rumah tangganya ke kedai, upah bergerak dari kedai ke rumah tangganya. Lingkarannya tertutup. Uang yang diterima rumah tangga sebagai upah dibelanjakan lagi di pasar barang dan jasa, lalu kembali ke perusahaan.',
      ),
      p(
        'Model ini sengaja dipangkas. OpenStax menyebut bahwa pemerintah, pasar keuangan, dan hubungan dengan negara lain seperti ekspor dan impor tidak digambarkan, walaupun bisa ditambahkan kalau dibutuhkan. Model juga tidak menggambarkan perusahaan yang membeli dari perusahaan lain, seperti Kopi Pagi yang membeli susu dari pemasok. Itu bukan kesalahan model. Itu batas yang harus kamu ingat saat memakainya.',
      ),

      h2('4. Ceteris paribus, memisahkan satu penyebab'),
      p(
        'Kembali ke Latte di Bogor. Harga naik dan hujan turun pada minggu yang sama, dan penjualan turun. Kenaikan harga bisa membuat pelanggan membeli lebih sedikit. Hujan juga bisa membuat orang malas keluar rumah. Data penjualan Bogor saja tidak bisa memisahkan keduanya, karena keduanya terjadi bersamaan.',
      ),
      p(
        'Di sinilah ceteris paribus dipakai. Frasa Latin ini berarti "hal lain tetap sama". OpenStax menjelaskan bahwa kurva permintaan dan kurva penawaran adalah hubungan antara dua variabel saja, yaitu harga dan jumlah, dengan anggapan tidak ada faktor ekonomi lain yang berubah. Ceteris paribus adalah cara berpikir untuk mengajukan satu pertanyaan pada satu waktu. Kalau hanya harga yang berubah dan cuaca tetap sama, berapa Latte yang terjual?',
      ),
      p(
        'Dunia nyata jarang memberi keadaan ceteris paribus, jadi Bu Rina mencari pembanding. Pada minggu yang sama, cabang Bandung juga diguyur hujan setiap sore, tetapi harga Latte di sana tidak berubah, tetap Rp22.000.',
      ),
      table(
        ['Cabang', 'Harga Latte', 'Penjualan sebelum', 'Penjualan sesudah', 'Penurunan'],
        [
          [
            'Bogor',
            'naik dari Rp22.000 ke Rp24.000',
            '140 gelas',
            '95 gelas',
            '45 gelas, 32,14 persen',
          ],
          ['Bandung', 'tetap Rp22.000', '130 gelas', '100 gelas', '30 gelas, 23,08 persen'],
        ],
        'Penjualan rata-rata per hari. Angkanya ilustrasi Kopi Pagi.',
      ),
      p(
        'Bandung turun 23,08 persen tanpa kenaikan harga sama sekali. Jadi sebagian besar penurunan di Bogor kemungkinan besar juga terjadi karena hujan, dan tidak adil menyalahkan seluruh penurunan 32,14 persen pada harga. Pembanding ini belum sempurna, karena pelanggan Bogor dan Bandung tidak persis sama. Tetapi kesimpulan Bu Rina jauh lebih masuk akal daripada kesimpulan Dimas, dan cara berpikirnya adalah ceteris paribus. Pisahkan satu penyebab, lalu tanya apa yang terjadi kalau hanya penyebab itu yang berubah.',
      ),
      callout(
        'info',
        'Kenapa ceteris paribus sangat penting di Bab 3',
        'Di Bab 3 kamu akan membedakan "bergerak di sepanjang kurva permintaan" dari "kurva permintaan bergeser". Perbedaan itu seluruhnya bergantung pada ceteris paribus. Kalau hanya harga yang berubah, kita bergerak di sepanjang kurva. Kalau ada hal lain yang berubah, kurvanya bergeser.',
      ),

      h2('5. Asumsi dan batas sebuah model'),
      p(
        'Setiap model berdiri di atas asumsi. Garis anggaran menganggap hanya ada dua barang. Diagram aliran melingkar menganggap tidak ada pemerintah. Analisis margin di sub-bab 1.3 menganggap Bu Rina tahu berapa gelas yang akan terjual di jam tambahan. Asumsi seperti ini membuat model bisa dipakai, tetapi juga menentukan di mana model itu berhenti berguna.',
      ),
      p(
        'Cara memakai model dengan jujur ada dua. Pertama, sebut asumsinya. Kalau kamu menyimpulkan sesuatu dari garis anggaran, katakan bahwa kesimpulan itu berlaku selama pilihannya memang hanya dua barang. Kedua, periksa apakah asumsinya masuk akal untuk pertanyaan yang sedang dijawab. Diagram aliran melingkar tanpa pemerintah cukup untuk menjelaskan dari mana upah Dimas berasal, tetapi tidak cukup untuk menjelaskan pajak penghasilan di sub-bab 1.3.',
      ),
      p(
        'OpenStax juga mengakui bahwa model dengan dua barang tidak realistis, karena orang di perekonomian modern memilih di antara ribuan barang. Tetapi pelajaran utamanya tetap terbawa ke dunia nyata, yaitu setiap pilihan punya biaya peluang. Model dinilai dari apakah ia membantu menjawab pertanyaan, bukan dari apakah ia mirip kenyataan dalam segala hal.',
      ),

      h2('6. Bergerak bersama belum tentu saling menyebabkan'),
      p(
        'Kesalahan berpikir yang paling sering terjadi saat membaca data ekonomi adalah menganggap dua hal yang bergerak bersama pasti saling menyebabkan. Penjualan es kopi dan penjualan kipas angin naik bersamaan di musim panas. Tidak ada yang percaya es kopi membuat orang membeli kipas. Keduanya naik karena hal ketiga, yaitu cuaca panas.',
      ),
      p(
        'Dalam contoh semudah itu, kesalahannya terlihat. Dalam data ekonomi, kesalahannya sering tidak terlihat. Kalau sebuah daerah yang menerima bantuan usaha ternyata tumbuh lebih cepat, apakah bantuannya yang membuat tumbuh, atau bantuan memang sengaja diberikan ke daerah yang sejak awal paling siap tumbuh? Pertanyaan seperti ini tidak bisa dijawab hanya dengan melihat dua angka yang bergerak bersama. Ekonom memakai pembanding yang dipilih dengan hati-hati, seperti Bu Rina memakai cabang Bandung, atau percobaan yang dirancang khusus. Hadiah Nobel Ekonomi 2019 diberikan antara lain untuk cara percobaan seperti itu, yang akan kamu temui lagi di kategori Mikroekonomi.',
      ),

      h2('Coba sendiri'),
      p(
        'Tentukan di pasar mana setiap kejadian berikut terjadi dalam diagram aliran melingkar, dan arus mana yang terlihat. Ada satu kejadian yang tidak punya tempat di model sederhana ini. Temukan yang mana dan jelaskan kenapa.',
      ),
      ul(
        'Bu Rina membayar sewa bulanan ruko cabang Bogor kepada pemiliknya.',
        'Dimas membeli nasi bungkus di warung dekat kampus.',
        'Kopi Pagi membeli susu dari pemasok di Bandung.',
        'Dimas menerima upah bulanan dari Kopi Pagi.',
      ),
      table(
        ['Kejadian', 'Pasar', 'Arus'],
        [
          [
            'Sewa ruko dibayar kepada pemiliknya',
            'Pasar faktor produksi, untuk tanah dan bangunan',
            'D, pembayaran dari perusahaan ke rumah tangga pemilik ruko',
          ],
          [
            'Dimas membeli nasi bungkus',
            'Pasar barang dan jasa',
            'A untuk nasinya, B untuk uangnya',
          ],
          [
            'Kopi Pagi membeli susu dari pemasok',
            'Tidak ada di model sederhana',
            'Jual beli antarperusahaan sengaja ditinggalkan model ini',
          ],
          ['Dimas menerima upah', 'Pasar faktor produksi', 'D, setelah C berupa tenaganya'],
        ],
        'Jawaban Coba sendiri.',
      ),
      p(
        'Kejadian ketiga tidak punya tempat karena diagram aliran melingkar hanya menggambarkan hubungan antara rumah tangga dan perusahaan. Itu bukan berarti jual beli antarperusahaan tidak penting. Model ini memang tidak dibuat untuk menjawab pertanyaan tentang rantai pasok, dan menyadari batas seperti ini adalah bagian dari memakai model dengan benar.',
      ),

      h2('Rangkuman'),
      ul(
        'Ilmu ekonomi adalah cara berpikir. Keynes menyebutnya metode, bukan doktrin.',
        'Teori atau model adalah gambaran yang sengaja disederhanakan, seperti peta jalur kereta, dan dinilai dari kegunaannya untuk menjawab pertanyaan.',
        'Diagram aliran melingkar menggambarkan rumah tangga dan perusahaan di pasar barang dan jasa serta pasar faktor produksi, dengan barang dan uang mengalir berlawanan arah.',
        'Ceteris paribus berarti hal lain tetap sama. Asumsi ini dipakai untuk memisahkan satu penyebab dari penyebab lain yang berubah bersamaan.',
        'Setiap model berdiri di atas asumsi. Sebut asumsinya, lalu periksa apakah masuk akal untuk pertanyaan yang sedang dijawab.',
        'Dua hal yang bergerak bersama belum tentu saling menyebabkan, karena bisa sama-sama disebabkan hal ketiga.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Setiap bulan Bank Indonesia menjelaskan perkembangan inflasi berdasarkan data BPS. Siaran pers Bank Indonesia tanggal 2 Maret 2026 menyebut bahwa kelompok volatile food pada Februari 2026 mengalami inflasi 2,50 persen dibanding bulan sebelumnya, setelah bulan sebelumnya mengalami deflasi 1,96 persen. Penyebabnya ditulis dalam satu kalimat.',
      ),
      code(
        'text',
        `
        "Inflasi kelompok volatile food disumbang antara lain oleh komoditas daging
        ayam ras, cabai rawit, dan cabai merah seiring dengan peningkatan permintaan
        pada periode Ramadan dan penurunan pasokan akibat gangguan cuaca."
        `,
        { caption: 'Siaran Pers Bank Indonesia No.28/53/DKom, 2 Maret 2026.' },
      ),
      p(
        'Kalimat itu menyebut dua penyebab yang terjadi bersamaan, persis seperti harga dan hujan di cabang Bogor. Pada bulan Ramadan, lebih banyak orang ingin membeli daging ayam dan cabai. Pada bulan yang sama, cuaca buruk mengurangi pasokan yang sampai ke pasar. Data harga bulan itu hanya memperlihatkan hasil gabungan keduanya.',
      ),
      p(
        'Ceteris paribus membantu memikirkan setiap penyebab secara terpisah. Kalau hanya permintaan yang naik dan pasokan tetap sama, harga cenderung naik. Kalau hanya pasokan yang turun dan permintaan tetap sama, harga juga cenderung naik. Karena keduanya mendorong harga ke arah yang sama, wajar bila kenaikan harganya terasa. Tetapi seberapa besar bagian yang disebabkan Ramadan dan seberapa besar yang disebabkan cuaca tidak bisa dibaca dari angka 2,50 persen itu saja. Di Bab 3 kamu akan menggambar kedua perubahan ini sebagai pergeseran kurva, dan melihat bahwa jumlah yang dibeli justru bisa naik atau turun tergantung perubahan mana yang lebih kuat.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Model ekonomi sering dikritik dengan alasan yang keliru, dan ceteris paribus sering disalahpahami.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Model ekonomi tidak berguna, dunia nyata jauh lebih rumit"',
            'Model memang jauh lebih sederhana daripada kenyataan',
            'Model sengaja disederhanakan supaya bisa dipakai, seperti peta jalur kereta. Yang dinilai adalah kegunaannya untuk pertanyaan tertentu',
          ],
          [
            '"Ceteris paribus berarti ekonom mengira hal lain tidak pernah berubah"',
            'Frasa itu memang berbunyi hal lain tetap sama',
            'Ceteris paribus adalah cara mengajukan satu pertanyaan pada satu waktu, bukan keyakinan tentang dunia',
          ],
          [
            '"Kalau dua hal naik bersama, yang satu pasti menyebabkan yang lain"',
            'Pola yang berulang terasa seperti bukti',
            'Keduanya bisa disebabkan hal ketiga, seperti es kopi dan kipas angin yang sama-sama didorong cuaca panas',
          ],
        ],
      ),
      p(
        'Baris pertama dijawab OpenStax dengan contoh pemain basket. Ahli fisika bisa menghitung kecepatan dan arah lemparan yang tepat untuk sebuah operan. Pemain basket yang baik tidak pernah menghitungnya, tetapi lemparannya tetap akurat karena latihan. Kenyataan bahwa pemain tidak menghitung tidak berarti perhitungan fisikanya salah. Begitu juga, kenyataan bahwa pembeli di pasar tidak menggambar garis anggaran tidak berarti garis anggaran salah menggambarkan pilihannya.',
      ),
      callout(
        'tip',
        'Kritik model yang berguna',
        'Kritik yang berguna bukan "model ini terlalu sederhana", karena semua model sederhana. Kritik yang berguna menyebut asumsi mana yang tidak cocok untuk pertanyaan yang sedang dijawab.',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan memakai model biasanya terjadi saat model dipakai tanpa melihat asumsinya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpulkan penyebab dari satu perubahan saat banyak hal berubah bersamaan',
            'Perubahan yang paling diingat terasa sebagai penyebab',
            'Penurunan 32,14 persen di Bogor disalahkan seluruhnya pada harga, padahal Bandung tanpa kenaikan harga pun turun 23,08 persen',
          ],
          [
            'Memakai model tanpa menyebut asumsinya',
            'Asumsinya terasa sudah jelas',
            'Pembaca menganggap kesimpulan berlaku di keadaan yang tidak cocok dengan asumsi itu',
          ],
          [
            'Memakai model di luar batasnya',
            'Model sudah terbukti berguna untuk pertanyaan lain',
            'Diagram aliran melingkar tanpa pemerintah dipakai untuk menjelaskan pajak, padahal pemerintah tidak ada di dalamnya',
          ],
          [
            'Menggambar arus barang dan arus uang searah',
            'Keduanya terasa sama-sama mengalir ke kedai',
            'Barang dan uang selalu bergerak berlawanan arah dalam setiap pasar',
          ],
        ],
      ),
      p(
        'Baris pertama adalah kesalahan Dimas di pembuka, dan kesalahan ini sering muncul di berita ekonomi. Saat sebuah angka naik atau turun, penjelasan yang paling cepat diterima adalah perubahan yang paling diingat orang, misalnya kebijakan terbaru. Kebiasaan bertanya "apa lagi yang berubah pada waktu yang sama?" adalah perlindungan paling sederhana terhadap kesimpulan yang tergesa-gesa.',
      ),
      callout(
        'tip',
        'Cari pembanding',
        'Kalau ingin tahu akibat satu perubahan, cari keadaan yang mirip tetapi tanpa perubahan itu, seperti cabang Bandung bagi cabang Bogor. Tanpa pembanding, dua penyebab yang terjadi bersamaan hampir tidak mungkin dipisahkan.',
      ),

      references(
        {
          label: '1.3 How Economists Use Theories and Models to Understand Economic Issues',
          href: 'https://openstax.org/books/principles-economics-3e/pages/1-3-how-economists-use-theories-and-models-to-understand-economic-issues',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Kutipan Keynes, arti teori dan model, dan diagram aliran melingkar',
        },
        {
          label: '3.2 Shifts in Demand and Supply for Goods and Services',
          href: 'https://openstax.org/books/principles-economics-3e/pages/3-2-shifts-in-demand-and-supply-for-goods-and-services',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bagian The Ceteris Paribus Assumption',
        },
        {
          label: '2.3 Confronting Objections to the Economic Approach',
          href: 'https://openstax.org/books/principles-economics-3e/pages/2-3-confronting-objections-to-the-economic-approach',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Contoh pemain basket untuk keberatan bahwa model tidak realistis',
        },
        {
          label: 'Inflasi IHK Februari 2026 Tetap Terkendali',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_285326.aspx',
          source: 'Bank Indonesia',
          note: 'Siaran pers 2 Maret 2026 tentang inflasi volatile food saat Ramadan',
        },
      ),
    ],
  ),
  written(
    'positif-normatif-mikro-makro',
    'Positif dan Normatif, Mikro dan Makro',
    16,
    'Dua pasang kata yang membuat berita ekonomi bisa dibaca dengan jernih. Pernyataan positif dan normatif, mikroekonomi dan makroekonomi, kebijakan moneter Bank Indonesia dan kebijakan fiskal lewat APBN, serta beda persen dengan poin persentase.',
    [
      p(
        'Awal Desember 2024, grup percakapan keluarga Dimas ramai. Om Hendra mengirim kabar bahwa upah minimum provinsi tahun 2025 naik 6,5 persen. Tante Sari membalas, "Kenaikan segitu terlalu kecil, harga-harga naik terus." Sepupunya yang baru membuka usaha laundry menulis, "Kalau upah naik, ongkos usaha naik, nanti harga laundry juga harus naik." Lalu Om Hendra menutup dengan, "Pemerintah seharusnya memikirkan pengusaha kecil juga."',
      ),
      p(
        'Empat pesan itu terdengar seperti satu perdebatan, padahal isinya empat jenis kalimat yang berbeda. Ada yang bisa diperiksa benar atau salahnya dengan membuka peraturan. Ada yang tentang sebab akibat dan bisa diuji dengan data. Ada yang tentang pendapat pribadi soal apa yang adil. Ada yang tentang satu usaha kecil, dan ada yang tentang seluruh negeri. Sub-bab ini memberi dua pasang kata untuk memilah kalimat-kalimat seperti itu.',
      ),

      terms(
        {
          term: 'pernyataan positif (positive statement)',
          meaning:
            'Pernyataan yang menggambarkan dunia apa adanya, dan setidaknya pada prinsipnya bisa diuji benar atau salahnya. Kata positif di sini menyesatkan, karena tidak berarti baik atau benar. Pernyataan "TPT Agustus 2026 sebesar 6 persen" adalah pernyataan positif yang salah, karena rilis BPS menyebut 4,75 persen. Tetap positif, karena bisa diperiksa.',
        },
        {
          term: 'pernyataan normatif (normative statement)',
          meaning:
            'Pernyataan tentang bagaimana dunia seharusnya, berdasarkan nilai atau pendapat. OpenStax menyebut pernyataan normatif tidak bisa dibuktikan benar atau salah, karena isinya pendapat yang didasarkan pada nilai seseorang. Kata normatif juga menyesatkan, karena tidak berarti sesuai norma hukum. Contohnya "kenaikan upah segitu terlalu kecil" adalah pernyataan normatif.',
        },
        {
          term: 'mikroekonomi',
          meaning:
            'Cabang ilmu ekonomi yang memusatkan perhatian pada tindakan pelaku ekonomi secara satu per satu, seperti rumah tangga, pekerja, dan perusahaan, menurut OpenStax. Awalan mikro berarti kecil, tetapi yang kecil adalah sudut pandangnya, bukan pentingnya. Contohnya pertanyaan "berapa harga Latte yang membuat keuntungan Kopi Pagi paling besar" adalah pertanyaan mikroekonomi.',
        },
        {
          term: 'makroekonomi',
          meaning:
            'Cabang ilmu ekonomi yang melihat perekonomian secara keseluruhan, seperti pertumbuhan produksi, jumlah penganggur, kenaikan harga secara umum, defisit anggaran negara, serta ekspor dan impor, menurut OpenStax. Awalan makro berarti besar. Contohnya pertanyaan "kenapa inflasi Oktober 2026 sebesar 3,23 persen" adalah pertanyaan makroekonomi.',
        },
        {
          term: 'kebijakan moneter',
          meaning:
            'Kebijakan bank sentral yang memengaruhi pinjaman bank, suku bunga, dan pasar keuangan, menurut OpenStax. Di Indonesia kebijakan ini dijalankan Bank Indonesia, dengan BI-Rate sebagai suku bunga kebijakannya. Contohnya keputusan Rapat Dewan Gubernur Bank Indonesia 17 dan 18 November 2026 menaikkan BI-Rate menjadi 6,00 persen.',
        },
        {
          term: 'kebijakan fiskal',
          meaning:
            'Kebijakan pemerintah tentang belanja negara dan pajak, menurut OpenStax. Di Indonesia wujud utamanya adalah Anggaran Pendapatan dan Belanja Negara (APBN), yang menurut Pasal 23 UUD 1945 ditetapkan setiap tahun dengan undang-undang. Contohnya keputusan menambah subsidi atau mengubah tarif pajak adalah kebijakan fiskal.',
        },
        {
          term: 'poin persentase (percentage point)',
          meaning:
            'Satuan untuk selisih antara dua angka yang sama-sama berbentuk persen. BPS menulisnya persen poin, misalnya "TPT turun 0,09 persen poin". Poin persentase berbeda dari persen perubahan. Suku bunga yang naik dari 6 persen ke 6,5 persen naik 0,5 poin persentase, tetapi naik 8,33 persen dari angka awalnya.',
        },
        {
          term: 'basis poin (bps)',
          meaning:
            'Seperseratus poin persentase, disingkat bps dari basis points dan dibaca "bi pi es" atau "basis poin". Bank Indonesia memakai satuan ini untuk mengumumkan perubahan BI-Rate. Contohnya "naik 25 bps" berarti naik 0,25 poin persentase.',
        },
      ),

      h2('1. Pernyataan positif, tentang dunia apa adanya'),
      p(
        'OpenStax meminjam pembedaan yang dibuat para filsuf. Pernyataan positif menggambarkan dunia apa adanya. Isinya fakta, dan fakta bisa benar atau salah, tetapi setidaknya pada prinsipnya bisa diuji. "Upah minimum provinsi 2025 naik 6,5 persen" adalah pernyataan positif. Kamu bisa memeriksanya dengan membuka Peraturan Menteri Ketenagakerjaan Nomor 16 Tahun 2024.',
      ),
      p(
        'Pernyataan positif tidak hanya berupa angka. Pernyataan sebab akibat juga positif. "Kalau upah naik, ongkos usaha laundry naik" adalah pernyataan positif, karena bisa diuji dengan data biaya usaha laundry sebelum dan sesudah kenaikan. Menguji pernyataan sebab akibat memang jauh lebih sulit daripada memeriksa angka di peraturan, dan sub-bab 1.5 menjelaskan sebabnya. Tetapi kesulitan menguji tidak mengubah jenis pernyataannya.',
      ),

      h2('2. Pernyataan normatif, tentang dunia yang seharusnya'),
      p(
        'Pernyataan normatif berbicara tentang bagaimana dunia seharusnya. OpenStax menyebutnya pertanyaan pendapat yang subjektif. Kita tidak bisa mengujinya, karena pendapat tidak bisa dibuktikan benar atau salah. Pendapat didasarkan pada nilai yang dipegang seseorang. "Kenaikan segitu terlalu kecil" dan "pemerintah seharusnya memikirkan pengusaha kecil" adalah pernyataan normatif. Tidak ada data yang bisa membuktikan berapa kenaikan yang pas, karena jawabannya bergantung pada seberapa besar seseorang mementingkan pekerja dibanding pemberi kerja.',
      ),
      p(
        'Pernyataan normatif sering bisa dikenali dari kata-katanya, misalnya seharusnya, sebaiknya, terlalu, adil, layak, atau pantas. Tetapi kata-kata itu bukan aturan mutlak. Kalimat "harga Latte terlalu mahal untuk mahasiswa" terdengar normatif, tetapi kalau artinya "kebanyakan mahasiswa tidak membelinya", itu bisa diuji dengan data penjualan. Yang menentukan jenis pernyataan adalah apakah ia bisa diuji, bukan kata yang dipakainya.',
      ),
      p(
        'OpenStax menegaskan bahwa ilmu ekonomi bukan pelajaran moral. Ilmu ekonomi berusaha menggambarkan perilaku ekonomi sebagaimana adanya. Ekonom tentu boleh punya pendapat normatif, tetapi pembaca yang baik memisahkan bagian analisisnya dari bagian pendapatnya. OpenStax juga mengakui bahwa batas keduanya tidak selalu jelas sekali.',
      ),

      h2('3. Kenapa para ekonom bisa berbeda pendapat'),
      p(
        'Orang sering heran kenapa dua ekonom yang sama-sama ahli bisa memberi saran yang bertolak belakang. Pembedaan positif dan normatif menjelaskan salah satu alasannya. Dua ekonom bisa sepakat bahwa sebuah kebijakan menaikkan pendapatan satu kelompok dan menurunkan pendapatan kelompok lain, lalu berbeda pendapat soal apakah pertukaran itu layak. Perbedaan itu normatif, dan tidak akan selesai dengan menambah data.',
      ),
      p(
        'Alasan kedua adalah pertanyaan positif yang buktinya belum lengkap. Seberapa besar kenaikan upah memengaruhi harga laundry di seluruh Indonesia adalah pertanyaan yang bisa diuji, tetapi jawabannya bergantung pada data yang tidak selalu tersedia, dan banyak hal berubah bersamaan, seperti dibahas di sub-bab 1.5. Saat buktinya belum tuntas, ahli yang jujur pun bisa membaca data yang sama dengan kesimpulan berbeda.',
      ),

      h2('4. Mikroekonomi dan makroekonomi'),
      p(
        'OpenStax membagi ilmu ekonomi menjadi dua sudut pandang. Mikroekonomi memusatkan perhatian pada tindakan pelaku ekonomi satu per satu, seperti rumah tangga, pekerja, dan perusahaan. Makroekonomi melihat perekonomian secara keseluruhan, seperti pertumbuhan produksi, jumlah penganggur, kenaikan harga secara umum, defisit anggaran negara, serta ekspor dan impor. OpenStax menegaskan bahwa keduanya bukan pelajaran yang terpisah, melainkan dua sudut pandang yang saling melengkapi terhadap perekonomian yang sama.',
      ),
      table(
        ['Pertanyaan mikroekonomi', 'Pertanyaan makroekonomi'],
        [
          [
            'Berapa harga Latte yang membuat keuntungan Kopi Pagi paling besar?',
            'Kenapa harga barang dan jasa di Indonesia naik 3,23 persen dalam setahun?',
          ],
          [
            'Apakah Bu Rina perlu menambah satu barista di cabang Bandung?',
            'Kenapa 7,38 juta orang di Indonesia tidak bekerja pada Agustus 2026?',
          ],
          [
            'Bagaimana Dimas membagi uang jajannya antara kopi dan tiket bus?',
            'Apa akibat kenaikan BI-Rate pada pinjaman di seluruh perbankan?',
          ],
        ],
        'Contoh pertanyaan untuk dua sudut pandang. Angka makro dari BPS dan Bank Indonesia.',
      ),
      p(
        'Bayangkan sawah di sebuah desa. Petani yang berdiri di pematang melihat setiap rumpun padi, hama di daunnya, dan air di petaknya sendiri. Foto satelit melihat hamparan sawah satu kabupaten, warna hijau yang mulai menguning, dan wilayah yang kekeringan. Keduanya melihat sawah yang sama, dan keduanya berguna. Analogi ini berhenti di satu titik. Foto satelit hanya melihat dari jauh, sedangkan makroekonomi juga harus memahami keputusan para petani satu per satu, karena keadaan seluruh kabupaten tersusun dari keputusan-keputusan itu.',
      ),
      p(
        'OpenStax memberi contoh hubungan dua arah ini. Perusahaan lebih mungkin menambah pekerja saat perekonomian sedang tumbuh, jadi keadaan makro memengaruhi keputusan mikro. Sebaliknya, kinerja perekonomian secara keseluruhan pada akhirnya bergantung pada keputusan mikro jutaan rumah tangga dan perusahaan.',
      ),

      h2('5. Kebijakan moneter dan kebijakan fiskal'),
      p(
        'Makroekonomi menilai kesehatan perekonomian dari beberapa tujuan. OpenStax menyebut yang terpenting adalah taraf hidup yang meningkat, pengangguran yang rendah, dan inflasi yang rendah. Pemerintah punya dua alat utama untuk mengejar tujuan itu, dan di Indonesia keduanya dipegang lembaga yang berbeda.',
      ),
      table(
        ['Aspek', 'Kebijakan moneter', 'Kebijakan fiskal'],
        [
          ['Isinya', 'Suku bunga, pinjaman bank, dan pasar keuangan', 'Belanja negara dan pajak'],
          ['Di Indonesia', 'Bank Indonesia', 'Pemerintah bersama DPR, lewat APBN'],
          ['Dasarnya', 'Undang-Undang Bank Indonesia', 'Pasal 23 UUD 1945'],
          ['Di Amerika Serikat', 'Federal Reserve', 'Kongres dan lembaga eksekutif'],
        ],
        'Isi baris pertama dan keempat dari OpenStax 1.2. Baris kedua dan ketiga dari Bank Indonesia dan UUD 1945.',
      ),
      p(
        'Menurut halaman resmi Bank Indonesia, tujuan utama kebijakan moneternya adalah mencapai stabilitas nilai rupiah, memelihara stabilitas sistem pembayaran, dan turut menjaga stabilitas sistem keuangan, guna mendukung pertumbuhan ekonomi yang berkelanjutan. Stabilitas nilai rupiah di sini berarti kestabilan harga barang dan jasa serta kestabilan nilai tukar rupiah. Sejak 1 Juli 2005 Bank Indonesia memakai kerangka yang disebut Inflation Targeting Framework, dengan inflasi sebagai sasaran yang diutamakan.',
      ),
      p(
        'Kebijakan fiskal bekerja lewat anggaran negara. Pasal 23 ayat (1) UUD 1945 menyebut bahwa APBN ditetapkan setiap tahun dengan undang-undang dan dilaksanakan secara terbuka dan bertanggung jawab untuk sebesar-besarnya kemakmuran rakyat. Ayat (2) menyebut rancangannya diajukan Presiden untuk dibahas bersama DPR dengan memperhatikan pertimbangan DPD. Jadi saat ada berita tentang subsidi atau pajak baru, itu urusan fiskal. Saat ada berita tentang BI-Rate, itu urusan moneter. Kategori Makroekonomi membahas keduanya secara tuntas.',
      ),

      h2('6. Persen dan poin persentase'),
      p(
        'Berita makroekonomi penuh angka persen, dan satu pembedaan kecil menentukan apakah kamu membacanya dengan benar. Rilis BPS 5 November 2026 menulis bahwa Tingkat Pengangguran Terbuka Agustus 2026 sebesar 4,75 persen, turun 0,09 persen poin dibanding Agustus 2025. BPS sengaja menulis persen poin, bukan persen.',
      ),
      p(
        'Persen poin, atau poin persentase, adalah selisih biasa antara dua angka persen. Persen perubahan adalah selisih itu dibagi angka awalnya. Keduanya bisa sangat berbeda. Contoh yang paling jelas datang dari Bank Indonesia. Siaran persnya 18 November 2026 menyebut BI-Rate naik 25 bps menjadi 6,00 persen. Satu basis poin adalah seperseratus poin persentase, jadi 25 bps sama dengan 0,25 poin persentase.',
      ),
      code(
        'text',
        `
        BI-Rate sesudah           6,00%
        kenaikan                  25 bps = 0,25 poin persentase
        BI-Rate sebelum           6,00 - 0,25 = 5,75%

        persen perubahan          0,25 / 5,75 = 4,35%
        `,
        {
          caption:
            'Angka 6,00 persen dan 25 bps dari Siaran Pers Bank Indonesia 18 November 2026. Sisanya dihitung sendiri.',
        },
      ),
      p(
        'BI-Rate naik 0,25 poin persentase, dan kalau dihitung sebagai persen perubahan, naik 4,35 persen dari angka awalnya. Kalau sebuah berita menulis "BI-Rate naik 0,25 persen", pembaca bisa salah paham bahwa kenaikannya jauh lebih kecil daripada kenyataannya, karena 0,25 persen dari 5,75 hanya sekitar 0,01 poin. Penulisan "25 bps" atau "0,25 poin persentase" menghindari salah paham itu.',
      ),

      h2('Coba sendiri'),
      p(
        'Tentukan apakah setiap kalimat berikut pernyataan positif atau normatif, lalu apakah termasuk mikroekonomi atau makroekonomi.',
      ),
      ul(
        'Inflasi tahunan Indonesia pada Oktober 2026 sebesar 3,23 persen.',
        'Kopi Pagi seharusnya tidak menaikkan harga Latte di cabang Bogor.',
        'Kalau harga tiket bus naik, Dimas akan membeli lebih sedikit tiket.',
        'Bank Indonesia sebaiknya tidak menaikkan BI-Rate tahun ini.',
        'Setiap kenaikan BI-Rate 25 bps membuat bunga kredit di seluruh perbankan naik dengan besar yang sama.',
      ),
      table(
        ['Kalimat', 'Positif atau normatif', 'Mikro atau makro'],
        [
          [
            'Inflasi Oktober 2026 sebesar 3,23 persen',
            'Positif, bisa diperiksa di rilis BPS',
            'Makro',
          ],
          ['Kopi Pagi seharusnya tidak menaikkan harga', 'Normatif, ada kata seharusnya', 'Mikro'],
          [
            'Dimas akan membeli lebih sedikit tiket',
            'Positif, bisa diuji dengan melihat belanjanya',
            'Mikro',
          ],
          ['BI sebaiknya tidak menaikkan BI-Rate', 'Normatif, ada kata sebaiknya', 'Makro'],
          [
            'Bunga kredit naik dengan besar yang sama',
            'Positif, dan bisa diuji. Belum tentu benar',
            'Makro',
          ],
        ],
        'Jawaban Coba sendiri.',
      ),
      p(
        'Kalimat terakhir sengaja dipasang untuk menguji salah kaprah di bagian berikut. Kalimat itu positif, karena bisa diuji dengan membandingkan bunga kredit sebelum dan sesudah kenaikan. Tetapi positif tidak berarti benar. Menurut halaman Bank Indonesia, perubahan BI-Rate diteruskan ke suku bunga lain lewat proses yang butuh waktu, dan kategori Makroekonomi membahas proses itu.',
      ),

      h2('Rangkuman'),
      ul(
        'Pernyataan positif menggambarkan dunia apa adanya dan bisa diuji. Pernyataan normatif menyatakan bagaimana dunia seharusnya dan didasarkan pada nilai.',
        'Positif tidak berarti benar, dan normatif tidak berarti sesuai norma hukum.',
        'Para ekonom berbeda pendapat antara lain karena nilai yang berbeda, dan karena pertanyaan positif yang buktinya belum lengkap.',
        'Mikroekonomi melihat pelaku ekonomi satu per satu, makroekonomi melihat perekonomian secara keseluruhan. Keduanya saling melengkapi.',
        'Kebijakan moneter dijalankan Bank Indonesia lewat suku bunga. Kebijakan fiskal dijalankan pemerintah bersama DPR lewat APBN yang ditetapkan setiap tahun dengan undang-undang.',
        'Poin persentase adalah selisih dua angka persen, berbeda dari persen perubahan. Satu basis poin sama dengan 0,01 poin persentase.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Kembali ke grup percakapan keluarga Dimas. Kenaikan upah minimum 2025 diatur Peraturan Menteri Ketenagakerjaan Nomor 16 Tahun 2024, dan isinya bisa dibaca sendiri di JDIH BPK. Beberapa pernyataan positif bisa diambil langsung dari peraturan itu.',
      ),
      ul(
        'Gubernur wajib menetapkan upah minimum provinsi.',
        'Nilai kenaikan upah minimum provinsi tahun 2025 sebesar 6,5 persen dari upah minimum provinsi tahun 2024.',
        'Nilai kenaikan itu mempertimbangkan pertumbuhan ekonomi, inflasi, dan indeks tertentu.',
        'Upah minimum provinsi 2025 diumumkan paling lambat 11 Desember 2024 dan berlaku mulai 1 Januari 2025.',
      ),
      p(
        'Dengan aturan itu, kamu bisa menghitung sendiri akibatnya untuk satu provinsi. Misalkan upah minimum sebuah provinsi pada 2024 sebesar Rp3.000.000. Kenaikannya 6,5 persen, yaitu Rp195.000, sehingga upah minimum 2025 menjadi Rp3.195.000. Kalau Kopi Pagi membayar enam karyawan sebesar upah minimum, tambahan biayanya Rp1.170.000 sebulan, atau Rp14.040.000 setahun.',
      ),
      code(
        'text',
        `
        upah minimum 2024 (ilustrasi)      3.000.000
        kenaikan 6,5%                        195.000
        upah minimum 2025                  3.195.000

        tambahan biaya 6 karyawan
          sebulan   6 × 195.000           1.170.000
          setahun   1.170.000 × 12       14.040.000
        `,
        {
          caption:
            'Persentase dari Permenaker 16 Tahun 2024. Upah 2024 dan jumlah karyawan adalah ilustrasi.',
        },
      ),
      p(
        'Hitungan Rp14.040.000 setahun untuk Kopi Pagi adalah analisis mikro, satu usaha yang menghitung biayanya sendiri. Pertanyaan "apa akibat kenaikan upah minimum terhadap harga dan lapangan kerja di seluruh Indonesia" adalah pertanyaan makro, dan jauh lebih sulit dijawab karena jutaan usaha menanggapinya dengan cara yang berbeda-beda. Sedangkan pertanyaan "apakah 6,5 persen itu adil" tetap pertanyaan normatif, dan tidak ada satu pun hitungan di atas yang bisa menjawabnya. Hitungan hanya bisa memperjelas apa yang dipertaruhkan, supaya perdebatan normatifnya berdiri di atas fakta yang sama.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Dua pasang kata di sub-bab ini sering dipakai dalam arti sehari-harinya, dan hasilnya membingungkan.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Itu pernyataan positif, jadi pasti benar"',
            'Dalam bahasa sehari-hari positif berarti baik atau meyakinkan',
            'Positif hanya berarti bisa diuji. "TPT Agustus 2026 sebesar 6 persen" positif tetapi salah',
          ],
          [
            '"Inflasi turun, berarti harga-harga turun"',
            'Kata turun terdengar seperti harga yang turun',
            'Inflasi yang turun berarti harga naik lebih lambat. Harga baru benar-benar turun kalau terjadi deflasi',
          ],
          [
            '"Ekonom tidak pernah sepakat, jadi ilmunya tidak bisa dipercaya"',
            'Perdebatan ekonom paling sering terdengar di berita',
            'Sebagian perbedaan berasal dari nilai yang berbeda, yaitu soal normatif. Sebagian lagi berasal dari bukti yang belum lengkap. Keduanya wajar di ilmu mana pun',
          ],
        ],
      ),
      p(
        'Baris kedua layak dibuktikan dengan rilis BPS. Inflasi tahunan Oktober 2026 sebesar 3,23 persen, dengan Indeks Harga Konsumen 112,56. Artinya harga barang dan jasa yang dibeli rumah tangga, secara keseluruhan, 3,23 persen lebih mahal daripada Oktober 2025. Kalau bulan depan inflasi tahunan turun menjadi, misalnya, 2 persen, harga tidak menjadi lebih murah. Harga tetap naik, hanya lebih lambat. Kategori Makroekonomi membahas cara BPS menghitung angka ini dari ratusan barang.',
      ),
      callout(
        'tip',
        'Pisahkan sebelum menanggapi',
        'Sebelum menanggapi sebuah pendapat ekonomi, pisahkan dulu bagian yang bisa diuji dari bagian yang berupa nilai. Bagian pertama dijawab dengan data. Bagian kedua hanya bisa didiskusikan.',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca angka makro paling sering terjadi pada satuan dan periode.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis "naik 0,25 persen" untuk kenaikan 25 bps',
            'Angka 0,25 dan kata persen sama-sama ada di berita',
            'Yang benar naik 0,25 poin persentase, atau 4,35 persen dari 5,75 persen',
          ],
          [
            'Menyebut angka inflasi tanpa periodenya',
            'Satu bulan terasa hanya punya satu angka inflasi',
            'Rilis BPS untuk Oktober 2026 memuat tiga angka, yaitu 3,23 persen tahunan, 0,22 persen bulanan, dan 2,40 persen sejak awal tahun',
          ],
          [
            'Mencampur pendapat ke dalam laporan fakta',
            'Pendapat terasa sebagai kesimpulan yang wajar',
            'Pembaca tidak bisa membedakan mana yang bisa diperiksa dan mana yang penilaian penulis',
          ],
          [
            'Mengira Bank Indonesia menyusun APBN',
            'Keduanya sama-sama lembaga ekonomi negara',
            'APBN disusun pemerintah dan dibahas bersama DPR. Bank Indonesia menjalankan kebijakan moneter',
          ],
        ],
      ),
      p(
        'Baris kedua menjebak bahkan pembaca berita yang berpengalaman. Rilis inflasi BPS Oktober 2026 menyebut inflasi year-on-year 3,23 persen, month-to-month 0,22 persen, dan year-to-date 2,40 persen. Year-on-year membandingkan dengan bulan yang sama tahun lalu. Month-to-month membandingkan dengan bulan sebelumnya. Year-to-date membandingkan dengan Desember tahun sebelumnya. Ketiganya benar untuk bulan yang sama, dan ketiganya menjawab pertanyaan yang berbeda. Saat mengutip angka inflasi, selalu sebut mana yang kamu pakai.',
      ),
      callout(
        'tip',
        'Tiga pertanyaan untuk setiap angka persen',
        'Persen dari apa? Dibandingkan dengan kapan? Selisih atau perubahan? Kalau ketiganya terjawab, hampir semua salah baca angka makro bisa dihindari.',
      ),

      references(
        {
          label: '2.3 Confronting Objections to the Economic Approach',
          href: 'https://openstax.org/books/principles-economics-3e/pages/2-3-confronting-objections-to-the-economic-approach',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Pernyataan positif dan normatif',
        },
        {
          label: '1.2 Microeconomics and Macroeconomics',
          href: 'https://openstax.org/books/principles-economics-3e/pages/1-2-microeconomics-and-macroeconomics',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Mikro, makro, kebijakan moneter, dan kebijakan fiskal',
        },
        {
          label: 'Moneter',
          href: 'https://www.bi.go.id/id/fungsi-utama/moneter/default.aspx',
          source: 'Bank Indonesia',
          note: 'Tujuan kebijakan moneter dan Inflation Targeting Framework',
        },
        {
          label:
            'BI-Rate Naik 25 bps menjadi 6,00%: Memperkuat Stabilitas, Mendorong Pertumbuhan Ekonomi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825426.aspx',
          source: 'Bank Indonesia',
          note: 'Siaran pers 18 November 2026',
        },
        {
          label: 'Inflasi year-on-year (y-on-y) pada Oktober 2026 sebesar 3,23 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/02/170347/inflasi-year-on-year--y-on-y--pada-oktober-2026-sebesar-3-23-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Inflasi tahunan, bulanan, dan sejak awal tahun untuk Oktober 2026',
        },
        {
          label: 'UUD 1945 dan Amandemen',
          href: 'https://peraturan.bpk.go.id/Details/101646/uud-no--',
          source: 'JDIH BPK',
          note: 'Pasal 23 tentang APBN',
        },
        {
          label: 'Permenaker No. 16 Tahun 2024 tentang Penetapan Upah Minimum Tahun 2025',
          href: 'https://peraturan.bpk.go.id/Details/309918/permenaker-no-16-tahun-2024',
          source: 'JDIH BPK',
          note: 'Kenaikan 6,5 persen dan batas waktu penetapan',
        },
      ),
    ],
  ),
];
