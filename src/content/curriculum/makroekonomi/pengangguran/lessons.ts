import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Makroekonomi — Chapter 3, four lessons.
 *
 * Unemployment as BPS measures it, its kinds, the natural rate, and the underemployment and informal work
 * that the headline rate does not show. Official figures come from the BPS labour force release for
 * August 2026 (BRS No. 113/11/Th. XXIX), the BPS release list on unemployment with the August 2020 and
 * August 2021 releases, the Nobel explanations for 2006 and 2010, UU 27/2026 on labour protection, and
 * the unemployment insurance articles that UU 6/2023 inserted into UU 40/2004 (checked against the later
 * amendment by UU 4/2023, which changed only Pasal 36 to 38). Two illustrations are labelled: the twelve
 * residents of one alley, and the steady-state rate from monthly job loss and job finding.
 *
 * OpenStax is cited by section title only (planning.md, K18). plans/jalur-ekonomi/hitung/makro3.py
 * recomputes every result and checks every official figure against the dated copies in sumber/.
 */
export const lessons: LessonDraft[] = [
  written(
    'mengukur-pengangguran',
    'Mengukur Pengangguran',
    9,
    'Cara BPS menggolongkan penduduk menjadi bekerja, pengangguran, dan bukan angkatan kerja, definisi pengangguran yang termasuk orang yang putus asa, rumus tingkat pengangguran terbuka dan tingkat partisipasi angkatan kerja, serta keadaan ketenagakerjaan Indonesia Agustus 2026.',
    [
      p(
        'Sari baru lulus kuliah dan sudah dua bulan melamar ke berbagai kantor. Adiknya masih sekolah, ibunya mengurus rumah tangga, dan ayahnya bertani. Di ujung gang tinggal Pak Darto yang sudah pensiun dan Wati yang sudah berhenti melamar karena merasa tidak mungkin diterima. Siapa di antara mereka yang disebut penganggur?',
      ),
      p(
        'Jawabannya tidak sejelas kelihatannya. Berita sering menyebut angka pengangguran dalam satu kalimat, tetapi angka itu dibangun dari definisi yang sangat teliti. Sub-bab ini membahas definisi BPS dan cara menghitung dua ukuran utamanya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Dua belas warga satu gang adalah ilustrasi. Definisi dan angka Indonesia berasal dari Berita Resmi Statistik BPS No. 113/11/Th. XXIX tanggal 5 November 2026 tentang keadaan ketenagakerjaan Agustus 2026, hasil Survei Angkatan Kerja Nasional atau Sakernas.',
      ),

      terms(
        {
          term: 'penduduk usia kerja (working-age population)',
          meaning:
            'Menurut BPS, penduduk berumur 15 tahun ke atas. Contohnya 220,91 juta orang pada Agustus 2026.',
        },
        {
          term: 'angkatan kerja (labor force)',
          meaning:
            'Penduduk usia kerja yang bekerja ditambah yang menganggur. Contohnya 147,99 juta yang bekerja ditambah 7,38 juta penganggur, yaitu 155,37 juta orang pada Agustus 2026.',
        },
        {
          term: 'bukan angkatan kerja (outside the labor force)',
          meaning:
            'Penduduk usia kerja yang tidak bekerja dan tidak termasuk penganggur, misalnya karena bersekolah, mengurus rumah tangga, atau sudah pensiun. Contohnya 65,54 juta orang pada Agustus 2026.',
        },
        {
          term: 'bekerja (employed)',
          meaning:
            'Menurut BPS, melakukan pekerjaan untuk memperoleh atau membantu memperoleh penghasilan atau keuntungan paling sedikit satu jam dalam seminggu terakhir. Contohnya mahasiswa yang menjadi kasir 12 jam seminggu.',
        },
        {
          term: 'pengangguran (unemployment)',
          meaning:
            'Menurut BPS, penduduk usia 15 tahun ke atas yang dalam seminggu terakhir tidak bekerja tetapi sedang mencari pekerjaan, mempersiapkan usaha baru, sudah diterima bekerja tetapi belum mulai, atau merasa tidak mungkin mendapatkan pekerjaan. Contohnya lulusan baru yang sedang melamar kerja.',
        },
        {
          term: 'tingkat pengangguran terbuka (open unemployment rate, TPT)',
          meaning:
            'Jumlah penganggur dibagi angkatan kerja, dikali 100. Contohnya 4,75 persen pada Agustus 2026, artinya sekitar lima penganggur dari setiap 100 orang angkatan kerja.',
        },
        {
          term: 'tingkat partisipasi angkatan kerja (labor force participation rate, TPAK)',
          meaning:
            'Angkatan kerja dibagi penduduk usia kerja, dikali 100. Contohnya 70,33 persen pada Agustus 2026.',
        },
      ),

      h2('1. Tiga golongan'),
      p(
        'BPS memulai dari penduduk usia kerja, lalu menggolongkan setiap orang menurut kegiatannya dalam seminggu terakhir. Ada tiga golongan. Yang bekerja, yang menganggur, dan yang bukan angkatan kerja. Dua golongan pertama bersama-sama disebut angkatan kerja, yaitu orang yang bekerja atau siap bekerja.',
      ),
      p(
        'Dua hal dalam definisi BPS sering mengejutkan. Pertama, bekerja cukup satu jam dalam seminggu terakhir, termasuk membantu usaha keluarga tanpa dibayar. Kedua, pengangguran tidak hanya orang yang sedang mencari kerja. Orang yang mempersiapkan usaha baru, yang sudah diterima tetapi belum mulai, dan yang merasa tidak mungkin mendapat pekerjaan karena putus asa juga dihitung sebagai penganggur.',
      ),

      h2('2. Dua belas warga satu gang'),
      p(
        'Gunakan definisi itu untuk menggolongkan dua belas warga yang berumur 15 tahun ke atas di satu gang.',
      ),
      table(
        ['Warga', 'Kegiatan seminggu terakhir', 'Golongan'],
        [
          ['Sari, 22 tahun', 'Melamar ke beberapa kantor', 'Pengangguran'],
          ['Adik Sari, 16 tahun', 'Bersekolah', 'Bukan angkatan kerja'],
          ['Ibu Sari', 'Mengurus rumah tangga, tidak mencari kerja', 'Bukan angkatan kerja'],
          ['Ayah Sari', 'Bertani 20 jam', 'Bekerja'],
          ['Dimas, 20 tahun', 'Kuliah dan menjadi kasir 12 jam', 'Bekerja'],
          ['Bu Rina', 'Mengelola Kopi Pagi', 'Bekerja'],
          ['Rudi, 30 tahun', 'Sudah diterima kerja, mulai bulan depan', 'Pengangguran'],
          [
            'Wati, 45 tahun',
            'Berhenti melamar karena merasa tidak mungkin diterima',
            'Pengangguran',
          ],
          ['Pak Darto, 70 tahun', 'Pensiun', 'Bukan angkatan kerja'],
          ['Nina, 25 tahun', 'Membantu warung keluarga 15 jam tanpa dibayar', 'Bekerja'],
          ['Andi, 28 tahun', 'Menyiapkan usaha laundry', 'Pengangguran'],
          ['Lina, 35 tahun', 'Karyawan pabrik yang sedang cuti melahirkan', 'Bekerja'],
        ],
        'Penggolongan dua belas warga menurut definisi BPS. Contohnya ilustrasi.',
      ),
      p(
        'Hasilnya lima orang bekerja, empat penganggur, dan tiga bukan angkatan kerja. Lina tetap dihitung bekerja karena ia punya pekerjaan dan hanya sementara tidak bekerja. Nina dihitung bekerja walaupun tidak dibayar, karena ia membantu memperoleh penghasilan keluarga.',
      ),

      h2('3. Dua rumus'),
      code(
        'text',
        `
        angkatan kerja = bekerja + pengangguran = 5 + 4 = 9 orang
        TPT  = pengangguran ÷ angkatan kerja × 100 = 4 ÷ 9 × 100 = 44,44 persen
        TPAK = angkatan kerja ÷ penduduk usia kerja × 100 = 9 ÷ 12 × 100 = 75,00 persen
        `,
        {
          caption:
            'Tingkat pengangguran terbuka dan tingkat partisipasi angkatan kerja satu gang. Angkanya ilustrasi.',
        },
      ),
      p(
        'TPT gang ini jauh lebih tinggi daripada angka nasional karena contohnya sengaja memuat semua jenis penganggur. Yang penting adalah penyebutnya. TPT dibagi angkatan kerja, bukan seluruh penduduk, sehingga ibu rumah tangga, pelajar, dan pensiunan tidak ikut menurunkan atau menaikkan angkanya.',
      ),

      h2('4. Indonesia Agustus 2026'),
      p(
        'BPS menghitung angka yang sama untuk seluruh Indonesia dari Sakernas. Rilisnya menyajikan jumlah dalam juta orang.',
      ),
      image(
        '/images/ekonomi/penduduk-usia-kerja-2026.png',
        'Diagram batang bertumpuk mendatar penduduk usia kerja Indonesia Agustus 2026 dalam juta orang. Segmen biru bekerja 147,99, segmen oranye kecil pengangguran 7,38, dan segmen abu-abu bukan angkatan kerja 65,54. Panah di bawah menandai angkatan kerja 155,37, yaitu segmen biru dan oranye.',
        640,
        440,
        'Penganggur hanya bagian kecil dari penduduk usia kerja, tetapi TPT membandingkannya dengan angkatan kerja. Diagram digambar dengan matplotlib dari Tabel 1 BRS BPS No. 113/11/Th. XXIX.',
      ),
      code(
        'text',
        `
        angkatan kerja = 147,99 + 7,38 = 155,37 juta orang
        TPT  = 7,38 ÷ 155,37 × 100 = 4,75 persen
        TPAK = 155,37 ÷ 220,91 × 100 = 70,33 persen
        `,
        {
          caption: 'TPT dan TPAK Indonesia Agustus 2026, dari Tabel 1 BRS BPS No. 113/11/Th. XXIX.',
        },
      ),
      p(
        'BPS mengadakan Sakernas dua kali setahun, pada Februari dan Agustus. Rilis Agustus 2026 membandingkan angkanya dengan Agustus 2025, bulan yang sama setahun sebelumnya. Sebagai pembanding, TPT Februari 2026 tercatat 4,68 persen.',
      ),

      h2('5. Kenapa batasnya satu jam'),
      p(
        'Batas satu jam sering terdengar terlalu longgar. Alasannya, TPT dirancang untuk memisahkan orang yang sama sekali tidak bekerja dari orang yang bekerja, sekecil apa pun kegiatannya. Orang yang bekerja beberapa jam tetap menghasilkan sesuatu dan tetap punya penghasilan, walaupun mungkin kurang. Kekurangan jam kerja itu tidak diabaikan, tetapi diukur dengan ukuran tersendiri, yaitu setengah pengangguran, yang dibahas di sub-bab 3.4.',
      ),
      p(
        'Penggolongan ini juga menjelaskan kenapa TPAK laki-laki dan perempuan sangat berbeda. Menurut Tabel 1 rilis yang sama, TPAK laki-laki pada Agustus 2026 sebesar 84,16 persen, sedangkan perempuan 56,37 persen. Rilis itu tidak memecah alasannya, tetapi salah satu kemungkinannya terlihat dari definisi. Orang yang mengurus rumah tangga tanpa mencari kerja digolongkan bukan angkatan kerja, dan seperti dibahas di sub-bab 1.5, kerja rumah tangga yang tidak dibayar juga tidak masuk PDB.',
      ),

      h2('Coba sendiri'),
      p(
        'Beberapa negara tidak menghitung orang yang putus asa sebagai penganggur, tetapi sebagai bukan angkatan kerja. Bila Wati digolongkan begitu, berapa TPT dan TPAK gang tadi?',
      ),
      code(
        'text',
        `
        angkatan kerja = 5 + 3 = 8 orang
        TPT  = 3 ÷ 8 × 100 = 37,50 persen
        TPAK = 8 ÷ 12 × 100 = 66,67 persen
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Tidak ada yang berubah dalam hidup Wati, tetapi TPT turun dari 44,44 menjadi 37,50 persen. Karena itu angka pengangguran dua negara hanya bisa dibandingkan bila definisinya sama, dan definisinya perlu diperiksa setiap kali angka dibandingkan.',
      ),

      h2('Rangkuman'),
      ul(
        'BPS menggolongkan penduduk usia kerja menjadi bekerja, pengangguran, dan bukan angkatan kerja.',
        'Bekerja cukup satu jam dalam seminggu terakhir, termasuk membantu usaha keluarga tanpa dibayar.',
        'Pengangguran menurut BPS mencakup yang mencari kerja, mempersiapkan usaha, sudah diterima tetapi belum mulai, dan yang putus asa.',
        'TPT adalah penganggur dibagi angkatan kerja, dan TPAK adalah angkatan kerja dibagi penduduk usia kerja.',
        'Angka pengangguran hanya bisa dibandingkan bila definisi dan bulan survei sama.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Menurut BRS BPS tentang keadaan ketenagakerjaan Agustus 2026, TPT sebesar 4,75 persen, turun 0,09 persen poin dibanding Agustus 2025. Penduduk usia kerja berjumlah 220,91 juta orang, angkatan kerja 155,37 juta, penduduk bekerja 147,99 juta, dan penganggur 7,38 juta. TPAK sebesar 70,33 persen, turun 0,26 persen poin.',
      ),
      table(
        ['Kelompok, Agustus 2026', 'TPT'],
        [
          ['Laki-laki', '4,64 persen'],
          ['Perempuan', '4,93 persen'],
          ['Perkotaan', '5,53 persen'],
          ['Perdesaan', '3,45 persen'],
        ],
        'TPT menurut jenis kelamin dan daerah, dari Tabel 3 BRS BPS No. 113/11/Th. XXIX.',
      ),
      p(
        'TPT perkotaan jauh lebih tinggi daripada perdesaan. Sub-bab 3.4 membahas salah satu kemungkinan penyebabnya. Orang yang tidak mendapat pekerjaan tetap bisa membantu usaha keluarga atau bertani beberapa jam, kesempatan yang lebih banyak tersedia di desa, dan menurut definisi BPS mereka dihitung bekerja.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Angka pengangguran sering dibaca dengan penyebut yang salah.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Ibu rumah tangga dan mahasiswa termasuk penganggur"',
            'Mereka tidak bekerja dan tidak bergaji',
            'Selama tidak mencari kerja, mereka bukan angkatan kerja dan tidak masuk hitungan TPT',
          ],
          [
            '"TPT 4,75 persen berarti 4,75 persen penduduk menganggur"',
            'Persen terdengar seperti bagian dari seluruh penduduk',
            'TPT dibagi angkatan kerja. Penganggur 7,38 juta hanya sekitar 3,34 persen dari 220,91 juta penduduk usia kerja',
          ],
          [
            '"Orang yang putus asa sudah tidak dihitung lagi"',
            'Mereka sudah tidak melamar kerja',
            'Definisi BPS justru memasukkan orang yang merasa tidak mungkin mendapat pekerjaan sebagai penganggur',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung TPT biasanya terjadi pada penyebut dan pembulatan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membagi penganggur dengan penduduk usia kerja',
            'Penduduk usia kerja adalah angka terbesar di tabel',
            'TPT dibagi angkatan kerja. 7,38 dibagi 220,91 memberi 3,34 persen, bukan 4,75 persen',
          ],
          [
            'Menghitung ulang perubahan TPT dari angka yang sudah dibulatkan',
            'Selisih 4,85 dan 4,75 terlihat jelas 0,10',
            'BPS menulis turun 0,09 persen poin karena menghitung dari angka yang belum dibulatkan. Rilisnya sendiri mencatat bahwa perbedaan angka di belakang koma disebabkan pembulatan',
          ],
          [
            'Membandingkan TPT Februari dengan TPT Agustus',
            'Keduanya angka terbaru yang tersedia',
            'BPS membandingkan Agustus dengan Agustus. Februari 2026 sebesar 4,68 persen dan Agustus 2026 sebesar 4,75 persen berasal dari bulan survei yang berbeda',
          ],
        ],
      ),

      references(
        {
          label: '21.1 How Economists Define and Compute Unemployment Rate',
          href: 'https://openstax.org/books/principles-economics-3e/pages/21-1-how-economists-define-and-compute-unemployment-rate',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang cara menghitung tingkat pengangguran',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Definisi bekerja dan pengangguran, Tabel 1, dan Tabel 3, Agustus 2026',
        },
      ),
    ],
  ),

  written(
    'jenis-pengangguran',
    'Jenis Pengangguran',
    9,
    'Pengangguran friksional, struktural, siklikal, dan musiman, contoh setiap jenis, lonjakan pengangguran saat pandemi 2020 dan pemulihannya, siapa yang paling banyak menganggur menurut BPS, dan alat kebijakan dalam UU 27/2026 dan jaminan kehilangan pekerjaan.',
    [
      p(
        'Sari dan Rudi dari sub-bab 3.1 sama-sama dihitung penganggur, tetapi alasannya sangat berbeda. Sari masih mencari kantor yang cocok dengan jurusannya, sedangkan Rudi tinggal menunggu bulan depan. Bayangkan pula seorang operator mesin cetak yang kehilangan pekerjaan karena pabriknya beralih ke mesin digital, dan seorang pelayan restoran yang dirumahkan karena restorannya sepi saat pandemi.',
      ),
      p(
        'Keempat orang itu sama-sama menganggur, tetapi obatnya berbeda. Ekonom membagi pengangguran menjadi beberapa jenis menurut penyebabnya, supaya kebijakan yang dipilih cocok dengan masalahnya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Angka TPT berasal dari daftar rilis Sakernas BPS. Angka Agustus 2019 tidak dirilis ulang di daftar itu, tetapi dihitung dari rilis Agustus 2020 yang menyebut TPT naik 1,84 persen poin dibanding Agustus 2019. Pasal yang dikutip berasal dari Undang-Undang Nomor 27 Tahun 2026 dan Undang-Undang Nomor 40 Tahun 2004 sebagaimana diubah Undang-Undang Nomor 6 Tahun 2023.',
      ),

      terms(
        {
          term: 'pengangguran friksional (frictional unemployment)',
          meaning:
            'Pengangguran sementara selama orang mencari pekerjaan yang cocok, atau berpindah dari satu pekerjaan ke pekerjaan lain. Contohnya lulusan baru yang sedang membandingkan beberapa tawaran kerja.',
        },
        {
          term: 'pengangguran struktural (structural unemployment)',
          meaning:
            'Pengangguran karena keterampilan atau tempat tinggal pencari kerja tidak cocok dengan lowongan yang ada, biasanya karena struktur ekonomi berubah. Contohnya operator mesin cetak yang pekerjaannya digantikan mesin digital.',
        },
        {
          term: 'pengangguran siklikal (cyclical unemployment)',
          meaning:
            'Pengangguran karena permintaan barang dan jasa di seluruh perekonomian turun, sehingga perusahaan mengurangi pekerja. Contohnya pelayan restoran yang dirumahkan saat pandemi 2020.',
        },
        {
          term: 'pengangguran musiman (seasonal unemployment)',
          meaning:
            'Pengangguran yang datang dan pergi mengikuti musim. Contohnya buruh panen yang tidak punya pekerjaan di antara dua musim panen.',
        },
        {
          term: 'jaminan kehilangan pekerjaan (unemployment insurance)',
          meaning:
            'Menurut Undang-Undang Nomor 40 Tahun 2004 sebagaimana diubah Undang-Undang Nomor 6 Tahun 2023, jaminan bagi pekerja yang mengalami pemutusan hubungan kerja, dengan manfaat uang tunai, akses informasi pasar kerja, dan pelatihan kerja. Contohnya manfaat yang diterima pekerja yang terkena PHK.',
        },
      ),

      h2('1. Pengangguran friksional'),
      p(
        'Pasar kerja tidak bekerja seketika. Pencari kerja perlu waktu untuk menemukan lowongan, melamar, dan menunggu jawaban, sedangkan perusahaan perlu waktu untuk menyaring pelamar. Selama proses itu sebagian orang menganggur. Inilah pengangguran friksional.',
      ),
      p(
        'Pengangguran friksional tidak selalu buruk. Sari yang menolak tawaran pertama karena tidak cocok dengan keahliannya, lalu menunggu sebulan untuk pekerjaan yang lebih cocok, mungkin akan bekerja lebih produktif dan lebih lama di sana. Yang bisa dikurangi adalah waktu mencarinya, misalnya dengan informasi lowongan yang lebih mudah diakses.',
      ),

      h2('2. Pengangguran struktural'),
      p(
        'Pengangguran struktural terjadi ketika lowongan ada, tetapi tidak cocok dengan pencari kerjanya. Ketidakcocokan itu bisa berupa keterampilan, misalnya pabrik membutuhkan teknisi mesin otomatis sedangkan pencari kerja terlatih untuk mesin lama, atau berupa tempat, misalnya lowongan ada di kota lain yang biaya pindahnya mahal.',
      ),
      p(
        'Sub-bab 2.3 menunjukkan bahwa pertumbuhan jangka panjang berjalan lewat creative destruction, ketika produk dan cara produksi baru menggantikan yang lama. Proses yang sama melahirkan pengangguran struktural bagi pekerja yang keterampilannya tidak lagi dibutuhkan. Pengangguran jenis ini cenderung berlangsung lebih lama, karena mempelajari keterampilan baru atau pindah kota butuh waktu dan biaya.',
      ),

      h2('3. Pengangguran siklikal'),
      p(
        'Pengangguran siklikal naik ketika perekonomian melemah. Bila belanja rumah tangga dan perusahaan turun, perusahaan memproduksi lebih sedikit dan membutuhkan lebih sedikit pekerja. Contoh paling jelas di Indonesia adalah pandemi 2020.',
      ),
      image(
        '/images/ekonomi/tpt-agustus.png',
        'Diagram batang tingkat pengangguran terbuka Indonesia setiap Agustus dari 2019 sampai 2026, dalam persen. 2019 sebesar 5,23, lalu melonjak menjadi 7,07 pada 2020 yang diberi warna oranye, kemudian turun bertahap menjadi 6,49, 5,86, 5,32, 4,91, 4,85, dan 4,75 pada 2026.',
        640,
        440,
        'TPT melonjak saat pandemi lalu turun bertahap selama enam tahun. Diagram digambar dengan matplotlib dari daftar rilis Sakernas BPS.',
      ),
      p(
        'Menurut rilis BPS, TPT Agustus 2020 sebesar 7,07 persen, naik 1,84 persen poin dibanding Agustus 2019. Penduduk bekerja turun 0,31 juta orang, padahal angkatan kerja bertambah 2,36 juta orang. Sesudahnya TPT turun bertahap, tetapi baru pada Agustus 2024 angkanya, 4,91 persen, kembali di bawah tingkat sebelum pandemi.',
      ),

      h2('4. Pengangguran musiman'),
      p(
        'Sebagian pekerjaan mengikuti musim, seperti buruh panen, pekerja proyek saat cuaca kering, atau pedagang yang ramai menjelang hari raya. Di antara musim, sebagian dari mereka menganggur. Pengangguran musiman berulang dan bisa diperkirakan, sehingga tidak dianggap tanda perekonomian memburuk. Karena itu angka dari bulan yang sama, seperti Agustus dengan Agustus, lebih tepat dibandingkan daripada Agustus dengan Februari.',
      ),

      h2('5. Siapa yang paling banyak menganggur'),
      table(
        ['Kelompok, Agustus 2026', 'TPT'],
        [
          ['Umur 15 sampai 24 tahun', '17,50 persen'],
          ['Umur 25 sampai 59 tahun', '2,78 persen'],
          ['Umur 60 tahun ke atas', '1,44 persen'],
          ['Tamatan SD ke bawah', '2,24 persen'],
          ['Tamatan SMA', '6,87 persen'],
          ['Tamatan SMK', '8,20 persen'],
          ['Tamatan Diploma IV, S1, S2, dan S3', '5,09 persen'],
        ],
        'TPT menurut umur dan pendidikan, dari Tabel 3 BRS BPS No. 113/11/Th. XXIX.',
      ),
      p(
        'TPT kelompok muda, 17,50 persen, lebih dari enam kali kelompok umur 25 sampai 59 tahun. Banyak di antara mereka baru lulus dan sedang mencari pekerjaan pertama, ciri khas pengangguran friksional. TPT tamatan SD ke bawah justru paling rendah. Itu tidak berarti pendidikan rendah lebih mudah mendapat pekerjaan yang baik. Sub-bab 3.4 menunjukkan bahwa orang yang tidak punya tabungan biasanya tidak bisa lama menganggur, sehingga menerima pekerjaan apa pun, termasuk yang informal dan berjam kerja pendek.',
      ),

      h2('Coba sendiri'),
      p(
        'Pada Agustus 2020 angkatan kerja berjumlah 138,22 juta orang dan penduduk bekerja 128,45 juta. Berapa jumlah penganggur saat itu, berapa TPT-nya, dan berapa selisihnya dengan penganggur Agustus 2026, 7,38 juta?',
      ),
      code(
        'text',
        `
        penganggur Agustus 2020 = 138,22 - 128,45 = 9,77 juta orang
        TPT = 9,77 ÷ 138,22 × 100 ≈ 7,07 persen
        selisih dengan Agustus 2026 = 9,77 - 7,38 = 2,39 juta orang
        `,
        { caption: 'Jawaban Coba sendiri, dari rilis Sakernas Agustus 2020 dan Agustus 2026.' },
      ),
      p(
        'Hasilnya sama dengan TPT yang dirilis BPS, 7,07 persen. Selama enam tahun, jumlah penganggur berkurang sekitar 2,39 juta orang, terutama karena pengangguran siklikal akibat pandemi menyusut seiring pulihnya perekonomian.',
      ),

      h2('Rangkuman'),
      ul(
        'Pengangguran friksional muncul selama orang mencari pekerjaan yang cocok.',
        'Pengangguran struktural muncul karena keterampilan atau tempat pencari kerja tidak cocok dengan lowongan.',
        'Pengangguran siklikal naik saat perekonomian melemah, seperti pada pandemi 2020.',
        'Pengangguran musiman berulang mengikuti musim dan bisa diperkirakan.',
        'Setiap jenis butuh obat berbeda, seperti informasi lowongan, pelatihan, atau kebijakan yang mendorong permintaan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Undang-Undang Nomor 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan memuat alat untuk dua jenis pengangguran yang pertama. Pasal 1 mendefinisikan penempatan tenaga kerja sebagai serangkaian kegiatan penyediaan dan pemberian informasi, penyuluhan dan bimbingan jabatan, serta fasilitasi perantaraan kerja kepada pencari kerja dan pemberi kerja. Itu alat untuk mempersingkat pengangguran friksional. Pasal yang sama mendefinisikan pelatihan kerja sebagai kegiatan untuk memberi, memperoleh, meningkatkan, serta mengembangkan kompetensi kerja, yang menjadi alat untuk pengangguran struktural. Pasal 9 mewajibkan Pemerintah Pusat dan Pemerintah Daerah memublikasikan informasi ketenagakerjaan melalui media yang mudah diakses setiap orang.',
      ),
      p(
        'Untuk pekerja yang terkena pemutusan hubungan kerja, Undang-Undang Nomor 40 Tahun 2004 tentang Sistem Jaminan Sosial Nasional, sebagaimana diubah Undang-Undang Nomor 6 Tahun 2023, mengatur jaminan kehilangan pekerjaan. Menurut Pasal 46D, manfaatnya berupa uang tunai, akses informasi pasar kerja, dan pelatihan kerja, dan uang tunainya diberikan paling banyak enam bulan upah. Jaminan ini menggabungkan penyangga penghasilan saat menganggur dengan alat untuk mempersingkat masa mencari kerja.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pengangguran sering dibicarakan seolah hanya punya satu penyebab.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Pengangguran harus bisa ditekan sampai nol"',
            'Setiap penganggur adalah orang yang kehilangan penghasilan',
            'Pengangguran friksional selalu ada selama orang berpindah dan mencari kerja yang cocok. Sub-bab 3.3 membahas kenapa angkanya tidak pernah nol',
          ],
          [
            '"Semua pengangguran bisa diatasi dengan membuka lapangan kerja baru"',
            'Lowongan yang lebih banyak terdengar seperti jawaban untuk semua',
            'Lowongan baru membantu pengangguran siklikal, tetapi pengangguran struktural tetap ada bila keterampilan pencari kerja tidak cocok dengan lowongannya',
          ],
          [
            '"Pendidikan rendah lebih mudah mendapat kerja karena TPT-nya paling kecil"',
            'TPT tamatan SD ke bawah hanya 2,24 persen',
            'TPT rendah bisa berarti orang tidak mampu lama menganggur lalu menerima pekerjaan apa pun. Ukuran mutu pekerjaan dibahas di sub-bab 3.4',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca pengangguran menurut kelompok biasanya soal arti persennya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membaca TPT tamatan SMK 8,20 persen sebagai bagian penganggur yang tamatan SMK',
            'Angkanya tertulis di samping kata SMK',
            'Itu bagian penganggur di antara angkatan kerja tamatan SMK, bukan bagian tamatan SMK di antara seluruh penganggur',
          ],
          [
            'Menyebut kenaikan pengangguran saat pandemi sebagai pengangguran struktural',
            'Banyak pekerjaan yang hilang',
            'Kenaikan karena permintaan yang turun disebut siklikal, dan sebagian besar menyusut saat ekonomi pulih',
          ],
          [
            'Menganggap TPT sudah kembali normal tepat setelah ekonomi kembali tumbuh',
            'Ekonomi sudah tumbuh lagi sejak 2021',
            'TPT baru kembali di bawah tingkat Agustus 2019 pada Agustus 2024, tiga tahun setelah ekonomi tumbuh lagi',
          ],
        ],
      ),

      references(
        {
          label: '21.2 Patterns of Unemployment',
          href: 'https://openstax.org/books/principles-economics-3e/pages/21-2-patterns-of-unemployment',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pola pengangguran',
        },
        {
          label: '21.3 What Causes Changes in Unemployment over the Short Run',
          href: 'https://openstax.org/books/principles-economics-3e/pages/21-3-what-causes-changes-in-unemployment-over-the-short-run',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pengangguran siklikal',
        },
        {
          label: 'Agustus 2020: Tingkat Pengangguran Terbuka (TPT) sebesar 7,07 persen',
          href: 'https://www.bps.go.id/id/pressrelease/2020/11/05/910/-revisi-per-18-02-2021--agustus-2020--tingkat-pengangguran-terbuka--tpt--sebesar-7-07-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'TPT, angkatan kerja, dan penduduk bekerja Agustus 2020 dibanding Agustus 2019',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Tabel 3, TPT menurut umur dan pendidikan, Agustus 2026',
        },
        {
          label: 'UU No. 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan',
          href: 'https://peraturan.bpk.go.id/Details/359755/uu-no-27-tahun-2026-pelindungan-ketenagakerjaan',
          source: 'JDIH BPK',
          note: 'Pasal 1 tentang penempatan tenaga kerja dan pelatihan kerja, dan Pasal 9 tentang informasi ketenagakerjaan',
        },
        {
          label: 'UU No. 40 Tahun 2004 tentang Sistem Jaminan Sosial Nasional',
          href: 'https://peraturan.bpk.go.id/Details/40787/uu-no-40-tahun-2004',
          source: 'JDIH BPK',
          note: 'Pasal 46A sampai 46E tentang jaminan kehilangan pekerjaan, yang disisipkan Undang-Undang Nomor 6 Tahun 2023',
        },
      ),
    ],
  ),

  written(
    'pengangguran-alamiah',
    'Pengangguran Alamiah',
    10,
    'Kenapa pengangguran tidak pernah nol, tingkat pengangguran alamiah, cara menghitung tingkat pengangguran yang stabil dari arus kehilangan dan mendapat pekerjaan, teori pencarian dan pencocokan peraih Nobel 2010, kurva Beveridge, pengangguran keseimbangan menurut Phelps, dan pengaruh jaminan kehilangan pekerjaan.',
    [
      p(
        'TPT Indonesia turun dari 7,07 persen pada Agustus 2020 menjadi 4,75 persen pada Agustus 2026. Apakah angka itu akan terus turun sampai mendekati nol bila ekonomi terus tumbuh? Pengalaman banyak negara menunjukkan tidak. Bahkan di tahun-tahun terbaik, selalu ada orang yang sedang mencari kerja.',
      ),
      p(
        'Tingkat pengangguran yang tetap ada ketika perekonomian berjalan normal disebut tingkat pengangguran alamiah. Sub-bab ini membahas dari mana angka itu datang, kenapa peraih Nobel Ekonomi 2010 dan 2006 menaruh perhatian besar padanya, dan apa yang bisa menggesernya.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Laju kehilangan dan mendapat pekerjaan setiap bulan adalah ilustrasi. Penjelasan teori berasal dari penjelasan Komite Nobel untuk Hadiah Ekonomi 2010 dan 2006. Pasal tentang jaminan kehilangan pekerjaan berasal dari Undang-Undang Nomor 40 Tahun 2004 sebagaimana diubah Undang-Undang Nomor 6 Tahun 2023.',
      ),

      terms(
        {
          term: 'tingkat pengangguran alamiah (natural rate of unemployment)',
          meaning:
            'Tingkat pengangguran ketika tidak ada pengangguran siklikal, yaitu pengangguran friksional ditambah struktural. Contohnya pengangguran yang tetap ada walaupun perekonomian sedang berjalan normal.',
        },
        {
          term: 'pencarian dan pencocokan (search and matching)',
          meaning:
            'Pandangan bahwa pencari kerja dan pemberi kerja perlu waktu dan biaya untuk saling menemukan dan mencocokkan diri. Contohnya teori yang membuat Peter Diamond, Dale Mortensen, dan Christopher Pissarides menerima Nobel Ekonomi 2010.',
        },
        {
          term: 'lowongan (vacancy)',
          meaning:
            'Pekerjaan yang tersedia tetapi belum terisi. Contohnya posisi barista yang dipasang Kopi Pagi selama dua minggu sebelum ada yang cocok.',
        },
        {
          term: 'kurva Beveridge (Beveridge curve)',
          meaning:
            'Pola bahwa pasar kerja bergerak di antara keadaan pengangguran tinggi dengan lowongan sedikit dan keadaan pengangguran rendah dengan lowongan banyak. Namanya dari ekonom Inggris William Beveridge. Contohnya pola yang dijelaskan model peraih Nobel 2010.',
        },
        {
          term: 'pengangguran keseimbangan (equilibrium unemployment)',
          meaning:
            'Istilah Edmund Phelps, peraih Nobel Ekonomi 2006, untuk tingkat pengangguran yang dituju perekonomian dalam jangka panjang, saat inflasi yang terjadi sama dengan inflasi yang diharapkan. Contohnya tingkat yang menurut Phelps hanya ditentukan oleh cara kerja pasar tenaga kerja.',
        },
      ),

      h2('1. Kenapa tidak pernah nol'),
      p(
        'Sub-bab 3.2 membagi pengangguran menjadi friksional, struktural, siklikal, dan musiman. Pengangguran siklikal bisa hilang ketika perekonomian pulih. Pengangguran friksional dan struktural tidak bisa hilang sepenuhnya, karena orang selalu ada yang baru lulus, pindah kota, berganti pekerjaan, atau keterampilannya tidak lagi dibutuhkan. Jumlah keduanya inilah tingkat pengangguran alamiah.',
      ),
      p(
        'Kata alamiah tidak berarti angka itu baik atau harus dibiarkan. Artinya hanya bahwa angka itu tidak disebabkan naik turunnya perekonomian. Kebijakan yang tepat, seperti informasi lowongan dan pelatihan, bisa menurunkannya.',
      ),

      h2('2. Arus masuk dan arus keluar'),
      p(
        'Pengangguran seperti air di bak mandi. Setiap bulan sebagian pekerja kehilangan pekerjaan dan masuk ke bak, dan sebagian penganggur mendapat kerja dan keluar dari bak. Bila kedua arus sama besar, tinggi airnya stabil. Misalkan setiap bulan 1 persen pekerja kehilangan pekerjaan dan 20 persen penganggur mendapat pekerjaan.',
      ),
      code(
        'text',
        `
        tingkat pengangguran stabil = s ÷ (s + f)
        s laju kehilangan pekerjaan per bulan, f laju mendapat pekerjaan per bulan

        s = 1 persen, f = 20 persen: 1 ÷ (1 + 20) × 100 ≈ 4,76 persen
        s = 1 persen, f = 25 persen: 1 ÷ (1 + 25) × 100 ≈ 3,85 persen
        `,
        { caption: 'Tingkat pengangguran yang stabil dari dua arus. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/pengangguran-alamiah.png',
        'Diagram garis tingkat pengangguran yang stabil terhadap peluang penganggur mendapat kerja dalam sebulan, dari 5 sampai 40 persen. Garis biru untuk 1 persen pekerja kehilangan kerja setiap bulan turun dari sekitar 16,7 persen ke sekitar 2,4 persen, dengan titik 4,76 pada peluang 20 persen dan 3,85 pada peluang 25 persen. Garis oranye untuk 2 persen kehilangan kerja selalu lebih tinggi, dari sekitar 28,6 ke 4,8 persen.',
        640,
        440,
        'Makin cepat penganggur mendapat kerja, makin rendah pengangguran yang stabil. Diagram digambar dengan matplotlib dari rumus s dibagi s ditambah f.',
      ),
      p(
        'Rumus ini menunjukkan dua cara menurunkan pengangguran alamiah. Mempercepat penganggur mendapat kerja, misalnya dari 20 menjadi 25 persen sebulan, menurunkannya dari 4,76 menjadi 3,85 persen. Mengurangi pekerja yang kehilangan pekerjaan juga menurunkannya.',
      ),

      h2('3. Pencarian dan pencocokan'),
      p(
        'Penjelasan Komite Nobel untuk Hadiah Ekonomi 2010 dibuka dengan pertanyaan kenapa begitu banyak orang menganggur pada saat lowongan kerja juga banyak. Jawaban Peter Diamond, Dale Mortensen, dan Christopher Pissarides adalah bahwa mencari dan menemukan butuh waktu dan biaya. Di pasar kerja, pencari kerja dan pemberi kerja harus saling menemukan, dan setelah bertemu pun belum tentu cocok.',
      ),
      p(
        'Model mereka, yang disebut model Diamond, Mortensen, dan Pissarides, menurut penjelasan itu kini menjadi alat yang paling sering dipakai untuk menganalisis pengangguran, pembentukan upah, dan lowongan. Model ini juga menjelaskan kurva Beveridge. Bila pengangguran dan lowongan bergerak berlawanan arah, perubahan itu mencerminkan naik turunnya permintaan tenaga kerja dalam siklus bisnis. Bila keduanya naik bersamaan, yang memburuk adalah proses pencocokannya, misalnya karena keterampilan pencari kerja makin tidak cocok dengan lowongan.',
      ),

      h2('4. Pengangguran keseimbangan menurut Phelps'),
      p(
        'Pada 1960-an, banyak ekonom percaya ada pilihan tetap antara inflasi dan pengangguran, sehingga pengangguran bisa ditekan terus bila inflasi yang lebih tinggi diterima. Edmund Phelps, peraih Nobel Ekonomi 2006, menentang pandangan itu. Menurut penjelasan Komite Nobel, Phelps menyimpulkan bahwa dalam jangka panjang tidak ada pilihan seperti itu, karena harapan orang tentang inflasi akan menyesuaikan diri dengan inflasi yang terjadi.',
      ),
      p(
        'Dalam jangka panjang perekonomian akan mendekati tingkat pengangguran keseimbangan, yang menurut penjelasan itu hanya ditentukan oleh cara kerja pasar tenaga kerja. Usaha menekan pengangguran secara permanen di bawah tingkat itu hanya menghasilkan inflasi yang terus naik. Kebijakan stabilisasi tetap berguna untuk meredam naik turun pengangguran dalam jangka pendek di sekitar tingkat keseimbangannya. Bab 5 membahas hubungan inflasi dan pengangguran ini lebih lengkap lewat kurva Phillips.',
      ),

      h2('5. Tunjangan pengangguran dan lamanya mencari'),
      p(
        'Penjelasan Nobel 2010 juga menyebut bahwa teori pencarian dan pencocokan banyak dipakai untuk menilai tunjangan pengangguran. Menurut teori itu, tunjangan yang lebih besar membuat pengangguran lebih tinggi dan masa mencari kerja lebih lama, hubungan yang menurut penjelasan itu juga didukung kuat oleh bukti. Itu tidak berarti tunjangan harus dihapus. Menurut penjelasan yang sama, teori ini juga berguna untuk menilai rancangan tunjangan yang berbeda. Tunjangan memberi penganggur penghasilan dan waktu untuk mencari pekerjaan yang lebih cocok, sehingga yang dicari adalah rancangan yang menyeimbangkan perlindungan dan lamanya mencari.',
      ),
      p(
        'Rancangan jaminan kehilangan pekerjaan di Indonesia mencerminkan pertimbangan itu. Uang tunainya dibatasi paling banyak enam bulan upah, dan manfaatnya tidak hanya uang tunai, tetapi juga akses informasi pasar kerja dan pelatihan kerja, dua hal yang mempercepat pencocokan.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan resesi membuat 2 persen pekerja kehilangan pekerjaan setiap bulan, sementara 20 persen penganggur mendapat kerja setiap bulan. Berapa tingkat pengangguran yang stabil? Lalu bandingkan dengan keadaan ketika laju kehilangan pekerjaan kembali 1 persen.',
      ),
      code(
        'text',
        `
        s = 2 persen, f = 20 persen: 2 ÷ (2 + 20) × 100 ≈ 9,09 persen
        s = 1 persen, f = 20 persen: 1 ÷ (1 + 20) × 100 ≈ 4,76 persen
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Laju kehilangan pekerjaan yang berlipat dua hampir melipatgandakan pengangguran yang stabil. Kenaikan seperti ini bersifat siklikal, karena laju kehilangan pekerjaan kembali normal ketika permintaan pulih.',
      ),

      h2('Rangkuman'),
      ul(
        'Tingkat pengangguran alamiah adalah pengangguran friksional ditambah struktural, saat tidak ada pengangguran siklikal.',
        'Tingkat pengangguran yang stabil sama dengan laju kehilangan pekerjaan dibagi jumlah laju kehilangan dan laju mendapat pekerjaan.',
        'Peraih Nobel 2010 menjelaskan pengangguran lewat proses pencarian dan pencocokan yang butuh waktu dan biaya.',
        'Menurut Phelps, dalam jangka panjang pengangguran mendekati tingkat keseimbangan yang ditentukan cara kerja pasar tenaga kerja.',
        'Tunjangan pengangguran memperpanjang masa mencari, sehingga rancangannya perlu menimbang perlindungan dan pencocokan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Rilis Sakernas BPS tidak memuat perkiraan tingkat pengangguran alamiah. Perkiraan seperti itu butuh model, karena angka alamiah tidak bisa diamati langsung. Yang bisa diamati adalah TPT setiap Agustus, yang turun dari 7,07 persen pada 2020 menjadi 4,91 persen pada 2024, lalu 4,85 persen pada 2025 dan 4,75 persen pada 2026. Dari 2021 sampai 2023 TPT turun antara 0,54 dan 0,63 poin per tahun, pada 2024 turun 0,41 poin, lalu pada dua tahun terakhir hanya 0,06 dan 0,10 poin. Pola itu sejalan dengan dugaan bahwa pengangguran siklikal akibat pandemi sudah hampir habis dan yang tersisa terutama pengangguran friksional dan struktural, tetapi data TPT saja tidak bisa membuktikan dugaan itu.',
      ),
      p(
        'Undang-Undang Nomor 40 Tahun 2004, sebagaimana diubah Undang-Undang Nomor 6 Tahun 2023, menyebut jaminan kehilangan pekerjaan diselenggarakan secara nasional berdasarkan prinsip asuransi sosial, untuk mempertahankan derajat kehidupan yang layak pada saat pekerja kehilangan pekerjaan. Menurut Pasal 46C, iurannya dibayar oleh Pemerintah Pusat. Perubahan berikutnya atas undang-undang itu, lewat Undang-Undang Nomor 4 Tahun 2023, hanya mengubah Pasal 36 sampai 38 tentang jaminan hari tua, sehingga pasal-pasal jaminan kehilangan pekerjaan tetap seperti yang disisipkan tahun 2023.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kata alamiah sering disalahpahami.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Pengangguran alamiah berarti tidak perlu diatasi"',
            'Sesuatu yang alamiah terdengar wajar',
            'Alamiah hanya berarti tidak disebabkan siklus ekonomi. Informasi lowongan dan pelatihan bisa menurunkannya, misalnya dari 4,76 menjadi 3,85 persen di contoh arus',
          ],
          [
            '"Pemerintah bisa menekan pengangguran serendah apa pun asal mau menerima inflasi"',
            'Pada 1960-an banyak ekonom berpikir begitu',
            'Menurut penjelasan Nobel 2006, Phelps menunjukkan bahwa dalam jangka panjang usaha itu hanya menghasilkan inflasi yang terus naik',
          ],
          [
            '"Tunjangan pengangguran hanya membuat orang malas mencari kerja"',
            'Tunjangan memang memperpanjang masa mencari',
            'Teori yang sama menimbang manfaat dan biayanya. Rancangan Indonesia membatasi uang tunai paling banyak enam bulan upah dan menambahkan informasi pasar kerja serta pelatihan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan memakai rumus arus biasanya soal satuan waktu.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mencampur laju per bulan dengan laju per tahun',
            'Keduanya ditulis dalam persen',
            'Rumus s dibagi s ditambah f hanya benar bila kedua laju dalam satuan waktu yang sama',
          ],
          [
            'Menganggap TPT hari ini sama dengan tingkat alamiahnya',
            'Keduanya sama-sama tingkat pengangguran',
            'TPT hari ini mencakup pengangguran siklikal. Tingkat alamiah hanya bisa diperkirakan dengan model',
          ],
          [
            'Membaca pengangguran dan lowongan yang naik bersamaan sebagai resesi biasa',
            'Pengangguran naik terdengar seperti resesi',
            'Menurut model peraih Nobel 2010, keduanya naik bersamaan menunjukkan pencocokan yang memburuk, bukan sekadar permintaan yang turun',
          ],
        ],
      ),

      references(
        {
          label: '21.4 What Causes Changes in Unemployment over the Long Run',
          href: 'https://openstax.org/books/principles-economics-3e/pages/21-4-what-causes-changes-in-unemployment-over-the-long-run',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang tingkat pengangguran alamiah',
        },
        {
          label: 'The Prize in Economic Sciences 2010, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2010/popular-information/',
          source: 'NobelPrize.org',
          note: 'Pencarian dan pencocokan, kurva Beveridge, dan tunjangan pengangguran',
        },
        {
          label: 'The Prize in Economic Sciences 2006, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2006/popular-information/',
          source: 'NobelPrize.org',
          note: 'Pengangguran keseimbangan dan harapan inflasi menurut Edmund Phelps',
        },
        {
          label: 'UU No. 40 Tahun 2004 tentang Sistem Jaminan Sosial Nasional',
          href: 'https://peraturan.bpk.go.id/Details/40787/uu-no-40-tahun-2004',
          source: 'JDIH BPK',
          note: 'Pasal 46A sampai 46E tentang jaminan kehilangan pekerjaan dan daftar perubahannya',
        },
        {
          label:
            'UU No. 6 Tahun 2023 tentang Penetapan Peraturan Pemerintah Pengganti Undang-Undang Nomor 2 Tahun 2022 tentang Cipta Kerja menjadi Undang-Undang',
          href: 'https://peraturan.bpk.go.id/Details/246523/uu-no-6-tahun-2023',
          source: 'JDIH BPK',
          note: 'Pasal 82 yang menyisipkan jaminan kehilangan pekerjaan ke dalam Undang-Undang Nomor 40 Tahun 2004',
        },
      ),
    ],
  ),

  written(
    'setengah-pengangguran-dan-pekerja-informal',
    'Setengah Pengangguran dan Pekerja Informal',
    9,
    'Kenapa TPT yang rendah tidak berarti semua orang cukup bekerja, pekerja penuh dan tidak penuh, setengah penganggur dan pekerja paruh waktu, kegiatan formal dan informal menurut BPS, dan pergeseran ke pekerjaan informal serta pengurangan jam kerja saat pandemi.',
    [
      p(
        'Ayah Sari dari sub-bab 3.1 bertani 20 jam seminggu. Ia ingin bekerja lebih lama, tetapi lahannya kecil dan tidak ada pekerjaan tambahan di desanya. Nina membantu warung keluarga 15 jam tanpa dibayar. Menurut definisi BPS, keduanya bekerja, sehingga tidak ikut menaikkan TPT.',
      ),
      p(
        'TPT Indonesia 4,75 persen pada Agustus 2026 terlihat rendah. Tetapi TPT hanya menghitung orang yang sama sekali tidak bekerja. Sub-bab ini membahas dua ukuran yang melengkapinya, yaitu jam kerja dan sifat formal atau informal pekerjaan.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Semua angka berasal dari BRS BPS No. 113/11/Th. XXIX tentang keadaan ketenagakerjaan Agustus 2026, serta rilis Sakernas Agustus 2020 dan Agustus 2021. Gabungan penganggur dan setengah penganggur di Coba sendiri adalah hitungan penulis, bukan ukuran resmi BPS.',
      ),

      terms(
        {
          term: 'pekerja penuh dan pekerja tidak penuh (full-time and part-time workers)',
          meaning:
            'Menurut BPS, pekerja penuh bekerja paling sedikit 35 jam per minggu, termasuk yang sementara tidak bekerja, sedangkan pekerja tidak penuh bekerja kurang dari 35 jam per minggu. Contohnya 67,47 persen pekerja penuh pada Agustus 2026.',
        },
        {
          term: 'setengah penganggur (underemployed)',
          meaning:
            'Menurut BPS, penduduk bekerja dengan jam kerja di bawah jam kerja normal, kurang dari 35 jam per minggu, dan masih mencari pekerjaan atau bersedia menerima pekerjaan lain. Contohnya petani yang bekerja 20 jam dan ingin bekerja lebih lama.',
        },
        {
          term: 'pekerja paruh waktu (voluntary part-time worker)',
          meaning:
            'Menurut BPS, penduduk yang bekerja kurang dari 35 jam per minggu tetapi tidak mencari pekerjaan dan tidak bersedia menerima pekerjaan lain. Contohnya mahasiswa yang memang hanya ingin bekerja di akhir pekan.',
        },
        {
          term: 'kegiatan formal dan informal (formal and informal employment)',
          meaning:
            'Menurut BPS, kegiatan formal mencakup berusaha dibantu buruh tetap dan dibayar serta buruh, karyawan, atau pegawai. Kegiatan informal mencakup berusaha sendiri, berusaha dibantu buruh tidak tetap atau pekerja keluarga, pekerja bebas, dan pekerja keluarga atau tidak dibayar. Contohnya karyawan pabrik yang formal dan pedagang kaki lima yang berusaha sendiri.',
        },
      ),

      h2('1. Bekerja tetapi kurang jam'),
      p(
        'Menurut jam kerjanya, penduduk bekerja dibagi menjadi pekerja penuh dan pekerja tidak penuh. Pekerja tidak penuh dibagi lagi menjadi dua. Setengah penganggur adalah yang bekerja kurang dari 35 jam tetapi masih mencari atau mau menerima pekerjaan lain. Pekerja paruh waktu adalah yang bekerja kurang dari 35 jam tetapi memang tidak menginginkan pekerjaan tambahan.',
      ),
      p(
        'Pembedaan ini penting. Mahasiswa yang memilih bekerja di akhir pekan tidak sedang kekurangan pekerjaan, sedangkan petani yang ingin bekerja lebih lama tetapi tidak menemukan pekerjaan tambahan sedang kekurangan pekerjaan, walaupun ia tidak dihitung penganggur.',
      ),
      image(
        '/images/ekonomi/komposisi-pekerja-2026.png',
        'Diagram dua batang bertumpuk mendatar penduduk bekerja Indonesia Agustus 2026 dalam persen. Batang atas menurut jam kerja, pekerja penuh 67,47, setengah pengangguran 8,68, dan paruh waktu 23,85. Batang bawah menurut kegiatan, formal 42,07 dan informal 57,93.',
        640,
        440,
        'Sepertiga pekerja bekerja kurang dari 35 jam seminggu, dan lebih dari separuh bekerja di kegiatan informal. Diagram digambar dengan matplotlib dari Gambar 3 dan Gambar 5 BRS BPS No. 113/11/Th. XXIX.',
      ),
      code(
        'text',
        `
        pekerja tidak penuh = setengah pengangguran + paruh waktu = 8,68 + 23,85 = 32,53 persen
        pekerja penuh = 100 - 32,53 = 67,47 persen
        `,
        {
          caption:
            'Pembagian penduduk bekerja menurut jam kerja, Agustus 2026, dari BRS BPS No. 113/11/Th. XXIX.',
        },
      ),

      h2('2. Formal dan informal'),
      p(
        'BPS menggolongkan pekerjaan formal dan informal menurut status pekerjaan. Buruh, karyawan, dan pegawai, serta orang yang berusaha dengan dibantu buruh tetap dan dibayar, digolongkan formal. Orang yang berusaha sendiri, yang dibantu buruh tidak tetap atau anggota keluarga, pekerja bebas, dan pekerja keluarga yang tidak dibayar digolongkan informal. Informal di sini tidak berarti ilegal, tetapi biasanya berarti tanpa kontrak tetap dan penghasilan yang tidak pasti.',
      ),
      p(
        'Pada Agustus 2026, penduduk bekerja di kegiatan informal berjumlah 85,73 juta orang atau 57,93 persen, sedangkan di kegiatan formal 62,25 juta orang atau 42,07 persen. Bagiannya hampir tidak berubah dalam tiga tahun, 42,05 persen formal pada Agustus 2024 dan 42,20 persen pada Agustus 2025.',
      ),

      h2('3. Kenapa TPT rendah dan informal tinggi'),
      p(
        'Di negara yang tunjangan pengangguran dan tabungannya terbatas, banyak orang tidak sanggup lama menganggur. Ketika kehilangan pekerjaan formal, mereka berdagang kecil, menjadi pekerja bebas, membantu usaha keluarga, atau bertani beberapa jam. Menurut definisi BPS, mereka semua dihitung bekerja. Akibatnya guncangan ekonomi tidak hanya menaikkan TPT, tetapi juga mendorong orang ke pekerjaan informal dan ke jam kerja yang lebih pendek.',
      ),
      p(
        'Pola itu terlihat jelas saat pandemi. Menurut rilis BPS, pada Agustus 2020 sebanyak 77,68 juta orang atau 60,47 persen bekerja di kegiatan informal, naik 4,59 persen poin dibanding Agustus 2019. Bagian pekerja di pertanian naik 2,23 persen poin, sedangkan di industri pengolahan turun 1,30 persen poin.',
      ),

      h2('4. Arah yang berbeda'),
      p(
        'Ukuran-ukuran ini tidak selalu bergerak searah. Menurut rilis BPS, dibanding Agustus 2025, TPT Agustus 2026 turun 0,09 persen poin, tetapi tingkat setengah pengangguran justru naik 0,76 persen poin, sedangkan tingkat pekerja paruh waktu turun 0,92 persen poin. Membaca TPT saja akan memberi kesan pasar kerja membaik, padahal lebih banyak pekerja yang ingin bekerja lebih lama tetapi tidak mendapat pekerjaan tambahan.',
      ),
      p(
        'Polanya juga berbeda menurut jenis kelamin. Tingkat setengah pengangguran laki-laki 8,89 persen dan perempuan 8,36 persen, hampir sama. Tetapi tingkat pekerja paruh waktu perempuan 32,80 persen, jauh di atas laki-laki yang 17,93 persen. Rilis itu tidak menyebut alasannya. Karena paruh waktu menurut BPS berarti tidak mencari pekerjaan tambahan, angka ini tidak menunjukkan kekurangan lowongan, dan alasannya perlu dicari dari data lain.',
      ),

      h2('Coba sendiri'),
      p(
        'Pada Agustus 2026 ada 147,99 juta penduduk bekerja, 7,38 juta penganggur, dan 155,37 juta angkatan kerja. Tingkat setengah pengangguran 8,68 persen dan tingkat pekerja paruh waktu 23,85 persen, keduanya dari penduduk bekerja. Berapa jumlah setengah penganggur dan pekerja paruh waktu? Bila penganggur dan setengah penganggur dijumlahkan, berapa persen angkatan kerja yang kekurangan pekerjaan?',
      ),
      code(
        'text',
        `
        setengah penganggur = 8,68 ÷ 100 × 147,99 ≈ 12,85 juta orang
        pekerja paruh waktu = 23,85 ÷ 100 × 147,99 ≈ 35,30 juta orang
        penganggur + setengah penganggur ≈ 7,38 + 12,85 = 20,23 juta orang
        bagian dari angkatan kerja ≈ 20,23 ÷ 155,37 × 100 ≈ 13,02 persen
        `,
        {
          caption:
            'Jawaban Coba sendiri, hitungan penulis dari BRS BPS No. 113/11/Th. XXIX, bukan ukuran resmi BPS.',
        },
      ),
      p(
        'Jumlah setengah penganggur sekitar 1,74 kali jumlah penganggur. Bila keduanya dihitung, sekitar 13,02 persen angkatan kerja kekurangan pekerjaan, hampir tiga kali TPT. Pekerja paruh waktu tidak dimasukkan, karena mereka memang tidak menginginkan pekerjaan tambahan.',
      ),

      h2('Rangkuman'),
      ul(
        'TPT hanya menghitung orang yang sama sekali tidak bekerja.',
        'Pekerja yang bekerja kurang dari 35 jam dibagi menjadi setengah penganggur, yang masih mau bekerja lebih, dan pekerja paruh waktu.',
        'BPS menggolongkan pekerjaan formal dan informal menurut status pekerjaan, dan lebih dari separuh pekerja Indonesia berada di kegiatan informal.',
        'Guncangan ekonomi di Indonesia juga terlihat dari pergeseran ke pekerjaan informal dan jam kerja yang lebih pendek.',
        'Gambaran pasar kerja yang utuh butuh TPT, setengah pengangguran, dan bagian pekerja informal sekaligus.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Rilis Sakernas Agustus 2021 mencatat dampak pandemi yang tidak terlihat dari TPT saja. Menurut rilis itu, terdapat 21,32 juta orang, atau 10,32 persen penduduk usia kerja, yang terdampak COVID-19.',
      ),
      table(
        ['Dampak COVID-19, Agustus 2021', 'Juta orang'],
        [
          ['Pengangguran karena COVID-19', '1,82'],
          ['Bukan angkatan kerja karena COVID-19', '0,70'],
          ['Sementara tidak bekerja karena COVID-19', '1,39'],
          ['Penduduk bekerja yang jam kerjanya berkurang karena COVID-19', '17,41'],
          ['Jumlah', '21,32'],
        ],
        'Penduduk usia kerja yang terdampak COVID-19, dari rilis Sakernas BPS Agustus 2021.',
      ),
      p(
        'Dari 21,32 juta orang itu, hanya 1,82 juta yang menjadi penganggur. Sebagian besar, 17,41 juta, tetap bekerja tetapi dengan jam kerja yang berkurang. Dampak terbesar pandemi pada pasar kerja Indonesia justru muncul dalam bentuk jam kerja yang berkurang, bukan dalam bentuk pengangguran.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Angka pasar kerja sering dibaca hanya dari TPT.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"TPT rendah berarti pasar kerja sehat"',
            'Sedikit penganggur terdengar seperti kabar baik',
            'Pada Agustus 2026 TPT 4,75 persen, tetapi 8,68 persen pekerja masih setengah penganggur dan 57,93 persen bekerja di kegiatan informal',
          ],
          [
            '"Pekerja paruh waktu sama dengan setengah penganggur"',
            'Keduanya bekerja kurang dari 35 jam',
            'Setengah penganggur masih mencari atau mau menerima pekerjaan lain, sedangkan pekerja paruh waktu tidak',
          ],
          [
            '"Pekerjaan informal berarti pekerjaan ilegal"',
            'Kata informal terdengar seperti tidak resmi',
            'BPS menggolongkannya menurut status pekerjaan, seperti berusaha sendiri atau pekerja keluarga. Pedagang kecil yang sah tetap dihitung informal',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca ukuran jam kerja biasanya terjadi pada penyebutnya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menjumlahkan tingkat setengah pengangguran dengan TPT secara langsung',
            'Keduanya dalam persen',
            'Tingkat setengah pengangguran dibagi penduduk bekerja, TPT dibagi angkatan kerja. Ubah ke jumlah orang dulu, seperti di Coba sendiri',
          ],
          [
            'Mengharapkan formal ditambah informal sama persis dengan jumlah pekerja',
            'Keduanya membagi habis penduduk bekerja',
            '62,25 ditambah 85,73 memberi 147,98 juta, sedangkan penduduk bekerja 147,99 juta. Selisihnya karena pembulatan, seperti dicatat rilis BPS',
          ],
          [
            'Menganggap pandemi hanya menambah penganggur',
            'Berita paling sering menyebut kenaikan TPT',
            'Pada Agustus 2021, 17,41 juta pekerja mengalami pengurangan jam kerja, jauh lebih banyak daripada 1,82 juta yang menganggur karena COVID-19',
          ],
        ],
      ),

      references(
        {
          label: '21.2 Patterns of Unemployment',
          href: 'https://openstax.org/books/principles-economics-3e/pages/21-2-patterns-of-unemployment',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pola pengangguran',
        },
        {
          label:
            'Tingkat Pengangguran Terbuka (TPT) sebesar 4,75 persen : Rata-rata upah buruh sebesar 3,42 juta rupiah',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/05/169961/tingkat-pengangguran-terbuka--tpt--sebesar-4-75-persen---rata-rata-upah-buruh-sebesar-3-42-juta-rupiah.html',
          source: 'Badan Pusat Statistik',
          note: 'Jam kerja, setengah pengangguran, pekerja paruh waktu, dan kegiatan formal dan informal, Agustus 2026',
        },
        {
          label: 'Agustus 2020: Tingkat Pengangguran Terbuka (TPT) sebesar 7,07 persen',
          href: 'https://www.bps.go.id/id/pressrelease/2020/11/05/910/-revisi-per-18-02-2021--agustus-2020--tingkat-pengangguran-terbuka--tpt--sebesar-7-07-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Pekerja informal dan pergeseran lapangan usaha saat pandemi',
        },
        {
          label: 'Agustus 2021: Tingkat Pengangguran Terbuka (TPT) sebesar 6,49 persen',
          href: 'https://www.bps.go.id/id/pressrelease/2021/11/05/34/-revisi-per-09-11-2021--agustus-2021--tingkat-pengangguran-terbuka--tpt--sebesar-6-49-persen.html',
          source: 'Badan Pusat Statistik',
          note: 'Penduduk usia kerja yang terdampak COVID-19',
        },
      ),
    ],
  ),
];
