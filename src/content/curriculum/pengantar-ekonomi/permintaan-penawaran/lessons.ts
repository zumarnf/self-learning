import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Pengantar Ekonomi — Chapter 3, seven lessons.
 *
 * The demand and supply model: demand and its shifters, supply and its shifters, equilibrium with
 * surplus and shortage, the four-step process for a changed equilibrium, and a closing practice on
 * the rice market. One illustrative market runs through the chapter, kopi susu around a campus in
 * Bogor, with Qd = 1.120 - 40P and Qs = 40P - 320 (P in thousands of rupiah), so every diagram and
 * every exercise can be recomputed.
 *
 * Definitions follow OpenStax Principles of Economics 3e, sections 3.1 to 3.3. Indonesian cases come
 * from Bank Indonesia's monthly inflation releases for January, February, and March 2026 and BPS
 * releases on paddy production and farmers' terms of trade. Diagrams are drawn by
 * plans/jalur-ekonomi/alat/grafik.py from the same coefficients (ADR-0012), and every computed number
 * is recomputed by plans/jalur-ekonomi/hitung/bab3.py.
 */
export const lessons: LessonDraft[] = [
  written(
    'permintaan',
    'Permintaan dan Hukum Permintaan',
    12,
    'Arti permintaan dalam ilmu ekonomi, kenapa jumlah yang dibeli turun saat harga naik, cara membaca skedul dan kurva permintaan, dan beda antara permintaan dengan jumlah yang diminta.',
    [
      p(
        'Di sekitar kampus tempat Dimas kuliah ada belasan kedai yang menjual kopi susu, termasuk Kopi Pagi cabang Bogor. Suatu minggu beberapa kedai serentak memasang promo, dan harga kopi susu di kawasan itu turun ke sekitar Rp15.000. Antrean langsung mengular. Bulan berikutnya promo selesai dan harga naik ke sekitar Rp21.000, dan meja-meja kedai mendadak lengang.',
      ),
      p(
        'Tidak ada yang aneh dengan pola itu. Hampir semua orang tahu bahwa barang yang lebih murah dibeli lebih banyak. Tetapi ilmu ekonomi memberi pola sehari-hari ini nama, satuan, dan gambar, sehingga ia bisa dipakai untuk menjawab pertanyaan yang lebih sulit, misalnya berapa gelas yang akan terjual kalau harganya Rp19.000, atau apa yang terjadi kalau mahasiswa baru berdatangan. Sub-bab ini membangun separuh pertama dari alat itu, yaitu permintaan.',
      ),
      callout(
        'info',
        'Satu pasar untuk seluruh bab',
        'Bab ini memakai satu pasar ilustrasi dari awal sampai akhir, yaitu kopi susu di sekitar kampus Bogor. Harga ditulis dalam ribu rupiah per gelas, dan jumlah dalam gelas per hari untuk seluruh kedai di kawasan itu. Angkanya rekaan, tetapi semua hitungan dan grafiknya dibuat dari persamaan yang sama, jadi kamu bisa menghitung ulang setiap angka.',
      ),

      terms(
        {
          term: 'permintaan (demand)',
          meaning:
            'Jumlah sebuah barang atau jasa yang mau dan mampu dibeli konsumen pada setiap tingkat harga, menurut OpenStax. Permintaan bukan satu angka, melainkan hubungan antara banyak harga dan banyak jumlah. Contohnya pada Rp15.000 mahasiswa di sekitar kampus membeli 520 gelas sehari, pada Rp18.000 membeli 400 gelas, dan pada Rp21.000 membeli 280 gelas. Seluruh hubungan itulah permintaan.',
        },
        {
          term: 'jumlah yang diminta (quantity demanded)',
          meaning:
            'Jumlah yang akan dibeli pada satu harga tertentu, yaitu satu titik di kurva permintaan. Contohnya 400 gelas pada harga Rp18.000. Membedakan jumlah yang diminta dari permintaan terasa remeh, tetapi di sub-bab 3.2 perbedaan ini menentukan apakah kita bergerak di sepanjang kurva atau kurvanya bergeser.',
        },
        {
          term: 'hukum permintaan (law of demand)',
          meaning:
            'Pola bahwa kenaikan harga hampir selalu menurunkan jumlah yang diminta, dan penurunan harga menaikkannya, dengan anggapan hal lain tetap sama. OpenStax menyebutnya hubungan terbalik antara harga dan jumlah yang diminta. Contohnya kenaikan harga kopi susu dari Rp15.000 ke Rp21.000 menurunkan jumlah yang dibeli dari 520 menjadi 280 gelas sehari.',
        },
        {
          term: 'skedul permintaan (demand schedule)',
          meaning:
            'Tabel yang menunjukkan jumlah yang diminta pada setiap harga. Kata skedul diserap dari schedule, yang di sini berarti daftar, bukan jadwal. Contohnya tabel harga Rp14.000 sampai Rp22.000 di sub-bab ini beserta jumlah gelas pada setiap harga.',
        },
        {
          term: 'kurva permintaan (demand curve)',
          meaning:
            'Grafik hubungan antara harga dan jumlah yang diminta, dengan jumlah di sumbu datar dan harga di sumbu tegak. Sering diberi huruf D dari demand. Kurvanya menurun dari kiri atas ke kanan bawah, karena harga yang lebih tinggi berpasangan dengan jumlah yang lebih kecil. Walaupun namanya kurva, bentuknya boleh berupa garis lurus.',
        },
        {
          term: 'permintaan efektif (effective demand)',
          meaning:
            'Permintaan yang disertai kemampuan membayar. OpenStax menegaskan bahwa permintaan didasarkan pada kebutuhan dan keinginan sekaligus kemampuan membayar. Kalau seseorang tidak mampu membayar, ia tidak punya permintaan efektif. Contohnya mahasiswa yang ingin sekali minum kopi susu tetapi uang jajannya habis tidak ikut dihitung dalam 400 gelas itu.',
        },
      ),

      h2('1. Permintaan berarti mau dan mampu'),
      p(
        'OpenStax mendefinisikan permintaan sebagai jumlah sebuah barang atau jasa yang mau dan mampu dibeli konsumen pada setiap tingkat harga. Dua kata itu sama pentingnya. Mau berarti ada kebutuhan atau keinginan. Mampu berarti ada uang untuk membayarnya. OpenStax mencatat bahwa dari sudut pandang ekonom, kebutuhan dan keinginan diperlakukan sama, karena keduanya sama-sama mendorong orang membeli.',
      ),
      p(
        'Kata mampu membuat permintaan berbeda dari sekadar ingin. Kalau seseorang tidak bisa membayar, OpenStax menyebutnya tidak punya permintaan efektif. Contoh OpenStax adalah orang yang tidak punya surat izin mengemudi, yang tidak punya permintaan efektif terhadap mobil walaupun mungkin ingin memilikinya. Karena itu permintaan selalu terkait dengan pendapatan, dan hubungan itu dibahas di sub-bab 3.2.',
      ),

      h2('2. Hukum permintaan'),
      p(
        'OpenStax mencatat bahwa kenaikan harga hampir selalu menurunkan jumlah yang diminta, dan penurunan harga hampir selalu menaikkannya. Hubungan terbalik ini disebut hukum permintaan. Kata hampir selalu penting, karena hukum ekonomi menggambarkan pola yang sangat umum, bukan hukum alam yang tidak pernah meleset.',
      ),
      p(
        'Kenapa jumlah yang diminta turun saat harga naik? Alat dari Bab 1 sudah memberi jawabannya. Saat harga kopi susu naik, biaya peluang setiap gelas bertambah, karena uang yang sama kini bisa dipakai untuk lebih banyak hal lain. Sebagian mahasiswa beralih ke teh di kantin, sebagian membawa kopi dari rumah, sebagian hanya membeli dua kali seminggu alih-alih setiap hari. Tidak semua orang berubah, tetapi cukup banyak yang berubah sehingga jumlah totalnya turun.',
      ),
      p(
        'OpenStax menambahkan satu syarat yang menghubungkan hukum ini ke sub-bab 1.5. Hukum permintaan menganggap semua hal lain yang memengaruhi permintaan tetap sama. Kalau harga naik bersamaan dengan datangnya ribuan mahasiswa baru, jumlah yang dibeli bisa saja naik, tetapi itu bukan bantahan terhadap hukum permintaan. Itu dua perubahan yang terjadi bersamaan.',
      ),

      h2('3. Skedul dan kurva permintaan'),
      p(
        'OpenStax menyebut dua cara menulis permintaan. Cara pertama adalah tabel yang disebut skedul permintaan. Untuk pasar kopi susu di sekitar kampus, skedulnya seperti ini.',
      ),
      table(
        ['Harga per gelas', 'Jumlah yang diminta per hari'],
        [
          ['Rp14.000', '560 gelas'],
          ['Rp15.000', '520 gelas'],
          ['Rp16.000', '480 gelas'],
          ['Rp17.000', '440 gelas'],
          ['Rp18.000', '400 gelas'],
          ['Rp19.000', '360 gelas'],
          ['Rp20.000', '320 gelas'],
          ['Rp21.000', '280 gelas'],
          ['Rp22.000', '240 gelas'],
        ],
        'Skedul permintaan kopi susu di sekitar kampus. Angkanya ilustrasi.',
      ),
      p(
        'Setiap kenaikan harga Rp1.000 menurunkan jumlah yang diminta sebanyak 40 gelas. Pola yang rapi seperti ini bisa ditulis sebagai persamaan `Qd = 1.120 - 40P`, dengan `Qd` jumlah yang diminta dan `P` harga dalam ribu rupiah. Coba masukkan `P = 18`, hasilnya 1.120 dikurangi 720, yaitu 400 gelas. Permintaan di dunia nyata jarang serapi ini, tetapi bentuk lurus memudahkan hitungan, seperti garis kemungkinan produksi lurus di sub-bab 2.3.',
      ),
      p(
        'Cara kedua adalah gambar yang disebut kurva permintaan. Titik-titik dari tabel digambar lalu dihubungkan.',
      ),
      image(
        '/images/ekonomi/permintaan-kopi-susu.png',
        'Garis biru menurun dari kiri atas ke kanan bawah, dengan jumlah gelas per hari di sumbu datar dan harga dalam ribu rupiah di sumbu tegak. Tiga titik ditandai, yaitu 21 ribu dengan 280 gelas, 18 ribu dengan 400 gelas, dan 15 ribu dengan 520 gelas.',
        640,
        440,
        'Diagram digambar dengan matplotlib dari persamaan permintaan di atas.',
      ),
      p(
        'Perhatikan letak sumbunya. OpenStax mencatat bahwa ekonom menaruh harga di sumbu tegak dan jumlah di sumbu datar, berlawanan dengan kebiasaan matematika yang menaruh variabel penyebab di sumbu datar. Ini hanya kebiasaan bidang ilmu, dan seluruh jalur ini mengikutinya. Kalau kamu membaca grafik dari sumber lain, periksa sumbunya lebih dulu.',
      ),

      h2('4. Permintaan berbeda dari jumlah yang diminta'),
      p(
        'OpenStax menegaskan satu pembedaan yang akan terus dipakai. Permintaan adalah hubungan antara serangkaian harga dan jumlah yang diminta pada harga-harga itu, yaitu seluruh kurva atau seluruh tabel. Jumlah yang diminta hanyalah satu titik di kurva, misalnya 400 gelas pada Rp18.000.',
      ),
      p(
        'Karena itu kalimat yang tepat adalah "kenaikan harga menurunkan jumlah yang diminta", bukan "kenaikan harga menurunkan permintaan". Saat harga berubah, kita hanya berpindah dari satu titik ke titik lain di kurva yang sama. Permintaan sendiri, yaitu kurvanya, berubah hanya kalau ada hal lain selain harga yang berubah. Sub-bab 3.2 membahas hal-hal lain itu.',
      ),

      h2('5. Permintaan pasar adalah jumlah semua pembeli'),
      p(
        'Angka 400 gelas pada Rp18.000 bukan milik satu orang. Angka itu adalah jumlah dari ratusan mahasiswa, dosen, dan pegawai di sekitar kampus, masing-masing dengan keputusan sendiri. Dimas mungkin membeli satu gelas sehari pada Rp18.000 dan dua gelas pada Rp15.000. Temannya mungkin tidak membeli sama sekali pada Rp18.000 tetapi mulai membeli pada Rp15.000.',
      ),
      p(
        'OpenStax menyebut faktor-faktor permintaan berlaku untuk permintaan seorang pembeli maupun permintaan pasar secara keseluruhan. Permintaan pasar didapat dengan menjumlahkan jumlah yang diminta semua pembeli pada setiap harga. Hukum permintaan untuk pasar tetap berlaku walaupun ada satu dua orang yang tidak berubah sama sekali, karena yang dilihat adalah jumlah totalnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan persamaan `Qd = 1.120 - 40P`, hitung jumlah yang diminta pada harga Rp16.000 dan Rp20.000. Lalu jawab, kalau harga naik dari Rp16.000 ke Rp20.000, berapa gelas yang tidak jadi dibeli setiap hari? Apakah yang berubah permintaan atau jumlah yang diminta?',
      ),
      code(
        'text',
        `
        P = 16     Qd = 1.120 - 40 × 16 = 1.120 - 640 = 480 gelas
        P = 20     Qd = 1.120 - 40 × 20 = 1.120 - 800 = 320 gelas
        selisih    480 - 320                          = 160 gelas
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Setiap hari 160 gelas tidak jadi dibeli. Yang berubah adalah jumlah yang diminta, bukan permintaan, karena hanya harga yang berubah dan kita bergerak di sepanjang kurva yang sama, dari titik 480 gelas ke titik 320 gelas.',
      ),

      h2('Rangkuman'),
      ul(
        'Permintaan adalah jumlah yang mau dan mampu dibeli pada setiap tingkat harga. Tanpa kemampuan membayar, tidak ada permintaan efektif.',
        'Hukum permintaan menyatakan bahwa kenaikan harga hampir selalu menurunkan jumlah yang diminta, dengan anggapan hal lain tetap sama.',
        'Permintaan bisa ditulis sebagai skedul, kurva, atau persamaan seperti `Qd = 1.120 - 40P`.',
        'Ekonom menaruh harga di sumbu tegak dan jumlah di sumbu datar.',
        'Permintaan adalah seluruh kurva, sedangkan jumlah yang diminta adalah satu titik di kurva.',
        'Permintaan pasar adalah jumlah dari semua pembeli pada setiap harga.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'OpenStax memakai bensin sebagai contoh pertama hukum permintaan, karena hampir semua orang pernah merasakan kenaikan harganya. Menurut OpenStax, saat harga bensin per galon naik, orang mencari cara mengurangi pemakaiannya. Mereka menggabungkan beberapa urusan dalam satu perjalanan, berangkat kerja dengan menumpang bersama atau naik angkutan umum, dan memilih tempat liburan akhir pekan yang lebih dekat.',
      ),
      p(
        'Tidak ada satu pun dari tindakan itu yang berarti orang berhenti membutuhkan bensin. Kebutuhan berpindah tempat tetap ada. Yang berubah adalah cara memenuhinya, karena setiap liter bensin kini punya biaya peluang yang lebih besar. Inilah inti hukum permintaan. Jumlah yang diminta turun bukan karena orang berhenti ingin, melainkan karena pada harga yang lebih tinggi sebagian keinginan tidak lagi sepadan dengan apa yang harus dilepas.',
      ),
      p(
        'Kamu sudah bertemu pola yang sama di sub-bab 1.4. Cukai rokok dinaikkan dengan harapan harga yang lebih tinggi menurunkan jumlah rokok yang dibeli. Itu adalah hukum permintaan yang dipakai sebagai alat kebijakan. Seberapa besar jumlahnya turun untuk setiap kenaikan harga adalah pertanyaan tentang kepekaan pembeli, dan Bab 4 tentang elastisitas membahas cara mengukurnya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Kata permintaan dipakai sangat longgar dalam percakapan, dan kelonggaran itu menimbulkan salah paham.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Harga naik, jadi permintaan turun"',
            'Dalam percakapan, permintaan berarti berapa banyak yang dibeli',
            'Yang turun adalah jumlah yang diminta, yaitu titik di kurva. Permintaan, yaitu kurvanya, tidak berubah karena harganya sendiri',
          ],
          [
            '"Permintaan sama dengan keinginan"',
            'Orang yang ingin sesuatu terdengar seperti punya permintaan',
            'Permintaan efektif butuh kemampuan membayar. Keinginan tanpa uang tidak ikut dihitung',
          ],
          [
            '"Kebutuhan pokok tidak tunduk pada hukum permintaan"',
            'Orang tetap butuh makan dan bepergian berapa pun harganya',
            'Kebutuhannya tetap, tetapi jumlah dan caranya berubah, seperti contoh bensin. Seberapa besar perubahannya dibahas di Bab 4',
          ],
        ],
      ),
      p(
        'Baris pertama terlihat seperti perdebatan soal kata, tetapi akibatnya nyata. Kalau setiap perubahan harga disebut "permintaan turun", kita tidak bisa lagi membedakan dua kejadian yang sangat berbeda. Yang pertama, harga naik lalu orang membeli lebih sedikit. Yang kedua, orang membeli lebih sedikit pada setiap harga karena hal lain berubah, misalnya kampus libur. Sub-bab 3.2 dan 3.6 memperlihatkan bahwa kedua kejadian itu berakibat sangat berbeda pada harga.',
      ),
      callout(
        'tip',
        'Kalimat penguji',
        'Kalau kamu ingin mengatakan "permintaan naik", tanyakan dulu, apakah orang membeli lebih banyak pada harga yang sama? Kalau ya, permintaan memang naik. Kalau orang membeli lebih banyak hanya karena harganya turun, yang naik adalah jumlah yang diminta.',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca permintaan biasanya terjadi pada sumbu dan satuan.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menaruh harga di sumbu datar',
            'Di pelajaran matematika, variabel penyebab ada di sumbu datar',
            'Ekonom menaruh harga di sumbu tegak, sehingga grafik terbaca terbalik',
          ],
          [
            'Lupa menyebut satuan waktu jumlah yang diminta',
            'Angka 400 gelas terasa sudah jelas',
            '400 gelas per hari dan 400 gelas per bulan adalah permintaan yang sangat berbeda',
          ],
          [
            'Memasukkan harga dalam rupiah penuh ke persamaan',
            'Harga sebenarnya memang Rp18.000',
            'Persamaan memakai harga dalam ribu rupiah. Memasukkan 18.000 menghasilkan angka negatif yang tidak masuk akal',
          ],
          [
            'Menganggap kurva permintaan berlaku untuk harga berapa pun',
            'Persamaannya bisa diisi angka apa saja',
            'Pada harga Rp28.000 atau lebih, persamaan ini memberi nol atau negatif. Model hanya berlaku di rentang yang masuk akal',
          ],
        ],
      ),
      p(
        'Baris kedua sering terlupa saat membandingkan data. OpenStax mengukur permintaan bensin dalam juta galon untuk periode dan wilayah tertentu, misalnya per hari atau per tahun, untuk satu negara bagian atau satu negara. Jumlah tanpa periode dan wilayah tidak bisa dibandingkan dengan apa pun. Saat kamu membaca data konsumsi dari BPS di bab-bab berikutnya, cari selalu keterangan periode dan wilayahnya.',
      ),
      callout(
        'tip',
        'Tulis lengkap satuannya',
        'Tulis jumlah yang diminta lengkap dengan satuan barang, satuan waktu, dan wilayah, misalnya "400 gelas per hari di sekitar kampus Bogor". Kebiasaan ini mencegah hampir semua salah banding.',
      ),

      references({
        label: '3.1 Demand, Supply, and Equilibrium in Markets for Goods and Services',
        href: 'https://openstax.org/books/principles-economics-3e/pages/3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services',
        source: 'OpenStax, Principles of Economics 3e',
        note: 'Definisi permintaan, hukum permintaan, skedul dan kurva, serta contoh bensin',
      }),
    ],
  ),
  written(
    'penggeser-permintaan',
    'Hal-hal yang Menggeser Permintaan',
    13,
    'Selain harga, banyak hal yang mengubah berapa banyak orang mau membeli. Pendapatan, barang normal dan inferior, substitusi dan komplemen, selera, penduduk, dan harapan, serta beda bergerak di sepanjang kurva dengan kurva yang bergeser.',
    [
      p(
        'Awal September, semester baru dimulai. Ribuan mahasiswa kembali ke kampus, ditambah mahasiswa baru yang baru pertama kali tinggal di Bogor. Harga kopi susu di kawasan kampus tetap Rp18.000, tidak ada promo apa pun. Tetapi Bu Rina melihat Kopi Pagi Bogor kehabisan susu sebelum sore, dan kedai-kedai lain bercerita hal yang sama.',
      ),
      p(
        'Harga tidak berubah, tetapi jumlah yang dibeli berubah. Hukum permintaan di sub-bab 3.1 tidak bisa menjelaskan kejadian ini, karena hukum itu hanya bicara tentang perubahan harga. Yang terjadi adalah sesuatu selain harga berubah, dan akibatnya seluruh kurva permintaan berpindah. Sub-bab ini membahas apa saja yang bisa memindahkan kurva itu.',
      ),

      terms(
        {
          term: 'pergeseran permintaan (shift in demand)',
          meaning:
            'Perubahan jumlah yang diminta pada setiap tingkat harga, yang terlihat sebagai kurva permintaan berpindah ke kanan atau ke kiri. OpenStax menyebutnya terjadi saat faktor ekonomi selain harga berubah. Contohnya pada awal semester, jumlah kopi susu yang diminta pada Rp18.000 naik dari 400 menjadi 480 gelas, dan kenaikan yang sama terjadi pada setiap harga.',
        },
        {
          term: 'barang normal (normal good)',
          meaning:
            'Barang yang permintaannya naik saat pendapatan naik, dan turun saat pendapatan turun. OpenStax menyebut kebanyakan barang dan jasa termasuk barang normal. Contohnya makan di restoran, yang lebih sering dilakukan keluarga setelah penghasilannya bertambah.',
        },
        {
          term: 'barang inferior (inferior good)',
          meaning:
            'Barang yang permintaannya turun saat pendapatan naik, dan naik saat pendapatan turun. Kata inferior menyesatkan karena terdengar seperti barang jelek, padahal artinya hanya arah reaksinya terhadap pendapatan. Contoh OpenStax adalah barang merek generik di toko kelontong dan mobil bekas, yang dibeli lebih sedikit saat orang menjadi lebih mampu.',
        },
        {
          term: 'barang substitusi (substitute)',
          meaning:
            'Barang atau jasa yang bisa dipakai sebagai pengganti barang lain, menurut OpenStax. Kenaikan harga substitusi menaikkan permintaan barang yang digantikannya. Contohnya teh manis di kantin adalah substitusi kopi susu. Kalau harga teh naik, sebagian peminum teh beralih ke kopi susu.',
        },
        {
          term: 'barang komplemen (complement)',
          meaning:
            'Barang yang sering dipakai bersama barang lain, sehingga memakai yang satu menambah nilai yang lain, menurut OpenStax. Kenaikan harga komplemen menurunkan permintaan barang pasangannya. Contohnya roti bakar dan kopi susu yang sering dipesan bersama. Kalau harga roti bakar naik tajam, sebagian orang yang biasa memesan keduanya juga mengurangi kopi susunya.',
        },
        {
          term: 'harapan (expectations)',
          meaning:
            'Perkiraan orang tentang harga, pendapatan, atau keadaan di masa depan, yang ikut memengaruhi apa yang mereka beli hari ini. OpenStax memberi contoh orang yang memborong baterai senter dan air minum kemasan saat mendengar badai akan datang. Contoh lainnya orang yang membeli kopi lebih banyak sekarang karena mendengar harganya akan naik.',
        },
      ),

      h2('1. Bergerak di sepanjang kurva atau kurvanya bergeser'),
      p(
        'OpenStax menjelaskan bahwa setiap kurva permintaan dibangun di atas asumsi ceteris paribus dari sub-bab 1.5. Kurva itu hanya menggambarkan hubungan antara harga dan jumlah, dengan anggapan tidak ada faktor lain yang berubah. Karena itu ada dua jenis perubahan yang harus selalu dibedakan.',
      ),
      table(
        ['Yang berubah', 'Yang terjadi pada grafik', 'Sebutannya'],
        [
          [
            'Harga barang itu sendiri',
            'Pindah dari satu titik ke titik lain di kurva yang sama',
            'Perubahan jumlah yang diminta',
          ],
          [
            'Faktor lain selain harga barang itu',
            'Seluruh kurva berpindah ke kanan atau ke kiri',
            'Perubahan permintaan',
          ],
        ],
        'Diringkas dari OpenStax 3.2.',
      ),
      p(
        'OpenStax menegaskan bahwa harga barang itu sendiri tidak pernah masuk daftar penggeser permintaan. Perubahan harganya hanya membuat kita bergerak di sepanjang kurva. Kalau ada pertanyaan "apa yang terjadi pada permintaan kopi susu kalau harga kopi susu naik", jawaban yang tepat adalah permintaan tidak berubah, yang berubah jumlah yang diminta.',
      ),

      h2('2. Menggambar pergeseran'),
      p(
        'Kembali ke awal semester. Misalkan kedatangan mahasiswa membuat jumlah yang diminta bertambah 80 gelas pada setiap harga. Persamaan permintaan berubah dari `Qd = 1.120 - 40P` menjadi `Qd = 1.200 - 40P`.',
      ),
      table(
        ['Harga per gelas', 'Permintaan semula D0', 'Permintaan baru D1'],
        [
          ['Rp15.000', '520 gelas', '600 gelas'],
          ['Rp18.000', '400 gelas', '480 gelas'],
          ['Rp21.000', '280 gelas', '360 gelas'],
        ],
        'Pergeseran permintaan karena awal semester. Angkanya ilustrasi.',
      ),
      image(
        '/images/ekonomi/geser-permintaan.png',
        'Dua garis permintaan biru yang sejajar. Garis utuh D0 adalah permintaan semula, garis putus-putus D1 adalah permintaan baru yang berada di sebelah kanannya. Pada harga 18 ribu, panah menunjukkan jumlah bertambah dari 400 menjadi 480 gelas.',
        640,
        440,
        'Diagram digambar dengan matplotlib dari kedua persamaan permintaan.',
      ),
      p(
        'Pada setiap harga, kurva baru berada 80 gelas di sebelah kanan kurva lama. OpenStax menyebut kenaikan permintaan sebagai pergeseran ke kanan, dan penurunan permintaan sebagai pergeseran ke kiri. Perhatikan bahwa kenaikan ini tidak berarti setiap pembeli menambah jumlah yang sama. OpenStax mengingatkan bahwa pergeseran kurva menggambarkan pola pasar secara keseluruhan. Sebagian orang membeli jauh lebih banyak, sebagian tidak berubah sama sekali.',
      ),

      h2('3. Pendapatan, barang normal dan inferior'),
      p(
        'Pendapatan adalah contoh pertama yang dipakai OpenStax. Kalau perekonomian tumbuh dan pendapatan banyak orang naik, mobil menjadi lebih terjangkau dan permintaan mobil bergeser ke kanan. Kalau perekonomian melambat dan banyak orang kehilangan pekerjaan, permintaan mobil bergeser ke kiri. Barang yang permintaannya bergerak searah dengan pendapatan disebut barang normal, dan menurut OpenStax kebanyakan barang termasuk jenis ini.',
      ),
      p(
        'Ada pengecualian. OpenStax mencatat bahwa saat pendapatan naik, banyak orang membeli lebih sedikit barang merek generik dan lebih banyak barang bermerek, lebih jarang membeli mobil bekas dan lebih sering membeli mobil baru, dan lebih jarang menyewa tempat tinggal dan lebih sering memiliki rumah. Barang yang permintaannya turun saat pendapatan naik disebut barang inferior. Kata inferior di sini tidak menilai mutu barangnya. Mobil bekas yang terawat tetap barang yang baik, hanya saja orang yang pendapatannya naik cenderung beralih darinya.',
      ),

      h2('4. Harga barang lain, substitusi dan komplemen'),
      p(
        'OpenStax membedakan dua jenis barang yang terkait. Substitusi adalah barang yang bisa menggantikan barang lain. Komplemen adalah barang yang sering dipakai bersama. Arah pengaruhnya berlawanan.',
      ),
      table(
        ['Perubahan', 'Akibat pada permintaan kopi susu', 'Alasannya'],
        [
          [
            'Harga teh manis naik',
            'Bergeser ke kanan',
            'Teh adalah substitusi, jadi sebagian peminum teh beralih ke kopi susu',
          ],
          [
            'Harga teh manis turun',
            'Bergeser ke kiri',
            'Sebagian peminum kopi susu beralih ke teh yang kini lebih murah',
          ],
          [
            'Harga roti bakar naik',
            'Bergeser ke kiri',
            'Roti bakar adalah komplemen, jadi paket keduanya menjadi lebih mahal',
          ],
          [
            'Harga roti bakar turun',
            'Bergeser ke kanan',
            'Paket kopi dan roti menjadi lebih murah',
          ],
        ],
        'Arah pengaruh mengikuti OpenStax 3.2. Contoh barangnya ilustrasi.',
      ),
      p(
        'OpenStax memberi contoh dari dunia teknologi. Saat harga komputer tablet turun, jumlah tablet yang dibeli naik, dan karena tablet bisa menggantikan laptop, permintaan laptop bergeser ke kiri. Untuk komplemen, OpenStax menyebut sereal dan susu, buku tulis dan pulpen, serta stik golf dan bola golf. Kalau harga stik golf naik, permintaan bola golf ikut turun.',
      ),

      h2('5. Selera, penduduk, dan harapan'),
      p(
        'Tiga faktor lain melengkapi daftar OpenStax. Pertama, selera dan preferensi. OpenStax mengutip data Departemen Pertanian Amerika Serikat bahwa dari 1980 sampai 2021, konsumsi daging ayam per orang di Amerika Serikat naik dari 47 pon menjadi 97 pon setahun, sedangkan konsumsi daging sapi turun dari 76 pon menjadi 59 pon. Menurut OpenStax, perubahan seperti ini sebagian besar karena pergeseran selera, yang menggeser kurva permintaan ayam ke kanan dan kurva permintaan sapi ke kiri.',
      ),
      p(
        'Kedua, ukuran dan komposisi penduduk. OpenStax mencatat bahwa bagian penduduk lanjut usia di Amerika Serikat naik dari 9,8 persen pada 1970 menjadi 12,6 persen pada 2000, dan diproyeksikan mencapai 20 persen pada 2030. Masyarakat dengan lebih banyak anak membutuhkan lebih banyak sepeda roda tiga dan tempat penitipan anak, sedangkan masyarakat dengan lebih banyak orang tua membutuhkan lebih banyak panti werdha dan alat bantu dengar. Awal semester di kampus adalah contoh kecil dari faktor ini, karena jumlah pembeli di kawasan itu mendadak bertambah.',
      ),
      p(
        'Ketiga, harapan tentang masa depan. Orang yang mendengar harga kopi akan naik bulan depan cenderung membeli lebih banyak sekarang. Orang yang mendengar badai akan datang memborong baterai dan air minum, seperti contoh OpenStax. Harapan menggeser permintaan hari ini walaupun belum ada yang benar-benar berubah.',
      ),
      table(
        ['Faktor', 'Contoh yang menggeser permintaan kopi susu ke kanan'],
        [
          ['Pendapatan', 'Uang saku mahasiswa naik, karena kopi susu barang normal bagi mereka'],
          ['Harga substitusi', 'Harga teh di kantin naik'],
          ['Harga komplemen', 'Harga roti bakar turun'],
          ['Selera', 'Minum kopi susu sambil belajar menjadi kebiasaan yang populer'],
          ['Penduduk', 'Semester baru dimulai dan mahasiswa kembali'],
          ['Harapan', 'Kabar bahwa harga kopi susu akan naik bulan depan'],
        ],
        'Enam faktor penggeser permintaan dari OpenStax 3.2, dengan contoh ilustrasi.',
      ),

      h2('Coba sendiri'),
      p(
        'Tentukan apakah setiap kejadian berikut menggeser permintaan kopi susu ke kanan, ke kiri, atau hanya menggerakkan titik di sepanjang kurva.',
      ),
      ul(
        'Kampus libur panjang dan sebagian besar mahasiswa pulang kampung.',
        'Harga teh botol di minimarket naik.',
        'Harga kopi susu sendiri turun karena promo.',
        'Beredar kabar bahwa harga susu segar akan naik sehingga kopi susu bulan depan lebih mahal.',
      ),
      table(
        ['Kejadian', 'Jawaban', 'Faktor'],
        [
          [
            'Libur panjang',
            'Permintaan bergeser ke kiri',
            'Jumlah penduduk di kawasan itu berkurang',
          ],
          ['Teh botol naik', 'Permintaan bergeser ke kanan', 'Harga substitusi naik'],
          [
            'Kopi susu sendiri turun',
            'Bergerak di sepanjang kurva',
            'Harga barang itu sendiri, bukan penggeser',
          ],
          [
            'Kabar harga akan naik',
            'Permintaan hari ini bergeser ke kanan',
            'Harapan tentang harga di masa depan',
          ],
        ],
        'Jawaban Coba sendiri.',
      ),
      p(
        'Kejadian ketiga adalah jebakan yang paling sering. Harga kopi susu yang turun memang membuat orang membeli lebih banyak, tetapi itu hukum permintaan dari sub-bab 3.1, bukan pergeseran. Kurvanya tetap di tempatnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Perubahan harga barang itu sendiri menggerakkan titik di sepanjang kurva. Perubahan faktor lain menggeser seluruh kurva.',
        'Kenaikan permintaan berarti jumlah yang diminta lebih besar pada setiap harga, yaitu kurva bergeser ke kanan.',
        'Pendapatan menaikkan permintaan barang normal dan menurunkan permintaan barang inferior.',
        'Kenaikan harga substitusi menaikkan permintaan, kenaikan harga komplemen menurunkannya.',
        'Selera, ukuran dan komposisi penduduk, serta harapan tentang masa depan juga menggeser permintaan.',
        'Pergeseran kurva menggambarkan pola pasar, bukan perubahan yang sama pada setiap pembeli.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Setiap tahun, permintaan beberapa bahan pangan di Indonesia bergeser ke kanan menjelang hari raya. Siaran pers Bank Indonesia tanggal 1 April 2026 tentang inflasi Maret 2026 memuat contohnya.',
      ),
      code(
        'text',
        `
        "Kelompok volatile food pada Maret 2026 mengalami inflasi sebesar 1,58% (mtm),
        menurun dibandingkan dengan realisasi inflasi bulan sebelumnya sebesar 2,50% (mtm).
        Inflasi kelompok volatile food disumbang terutama oleh komoditas daging ayam ras,
        beras, dan telur ayam ras seiring dengan peningkatan permintaan selama periode
        HBKN Idulfitri."
        `,
        { caption: 'Siaran Pers Bank Indonesia tentang Inflasi IHK Maret 2026, 1 April 2026.' },
      ),
      p(
        'HBKN adalah singkatan dari hari besar keagamaan nasional. Dengan bahasa sub-bab ini, menjelang Idulfitri lebih banyak orang ingin membeli daging ayam, beras, dan telur pada setiap tingkat harga. Harga ketiga barang itu sebelumnya tidak harus turun untuk membuat orang membeli lebih banyak. Yang berubah adalah faktor selain harga, yaitu kebutuhan dan kebiasaan musiman, yang paling dekat dengan faktor selera dan preferensi dalam daftar OpenStax. Akibatnya kurva permintaan ketiga barang itu bergeser ke kanan.',
      ),
      p(
        'Siaran pers yang sama juga mencatat bahwa kelompok administered prices mengalami inflasi, terutama karena bensin dan tarif angkutan antarkota, seiring penyesuaian harga BBM nonsubsidi dan peningkatan mobilitas selama Idulfitri. Kalimat itu menyebut dua hal yang berbeda jenis. Penyesuaian harga BBM adalah perubahan harga barang itu sendiri. Peningkatan mobilitas adalah pergeseran permintaan perjalanan. Membaca siaran pers dengan alat sub-bab ini membuat kamu bisa memisahkan keduanya. Apa yang terjadi pada harga setelah permintaan bergeser dibahas di sub-bab 3.6.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Pergeseran permintaan sering tertukar dengan perubahan harga, atau dibaca sebagai perubahan yang dialami semua orang.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Permintaan kopi susu turun karena harga kopi susu naik"',
            'Orang memang membeli lebih sedikit',
            'Harga barang itu sendiri hanya menggerakkan titik di kurva. Permintaannya tidak berubah',
          ],
          [
            '"Barang inferior berarti barang bermutu rendah"',
            'Kata inferior dalam bahasa sehari-hari berarti lebih rendah',
            'Inferior hanya menjelaskan bahwa permintaannya turun saat pendapatan naik, bukan menilai mutunya',
          ],
          [
            '"Kalau permintaan naik, semua orang membeli lebih banyak"',
            'Kurva bergeser utuh ke kanan',
            'Pergeseran kurva adalah pola pasar. Sebagian orang membeli jauh lebih banyak, sebagian tidak berubah',
          ],
        ],
      ),
      p(
        'Baris kedua penting saat membaca data konsumsi. Kalau sebuah barang ternyata termasuk barang inferior bagi kebanyakan keluarga, kenaikan pendapatan nasional akan menurunkan permintaannya. Itu bukan tanda barangnya gagal, melainkan tanda pembelinya punya pilihan lain yang lebih mereka sukai. Barang yang sama bisa normal bagi satu kelompok dan inferior bagi kelompok lain, tergantung pendapatan dan selera mereka.',
      ),
      callout(
        'tip',
        'Dua pertanyaan urut',
        'Saat sesuatu berubah, tanyakan lebih dulu, apakah yang berubah harga barang itu sendiri? Kalau ya, bergerak di sepanjang kurva. Kalau tidak, tanyakan faktor mana dari enam faktor yang berubah, lalu tentukan arah pergeserannya.',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menggeser kurva biasanya terjadi pada arah dan pada asal perubahannya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menggeser kurva permintaan saat harga barang itu sendiri berubah',
            'Jumlah yang dibeli memang berubah',
            'Itu gerak di sepanjang kurva. Menggeser kurvanya membuat perubahan dihitung dua kali',
          ],
          [
            'Menggeser kurva ke atas untuk penurunan permintaan',
            'Kata turun dibayangkan sebagai bergerak ke bawah',
            'Penurunan permintaan menggeser kurva ke kiri, yaitu jumlah lebih kecil pada setiap harga',
          ],
          [
            'Membalik arah pengaruh substitusi dan komplemen',
            'Keduanya sama-sama barang yang terkait',
            'Harga substitusi naik menggeser ke kanan, harga komplemen naik menggeser ke kiri',
          ],
          [
            'Menganggap pergeseran hanya terjadi di satu harga',
            'Contoh sering hanya menyebut satu harga',
            'Pergeseran berarti jumlah berubah pada setiap harga, seperti 80 gelas di semua baris tabel',
          ],
        ],
      ),
      p(
        'Baris pertama adalah kesalahan paling mahal di seluruh bab ini. Kalau harga naik lalu kamu menggeser kurva permintaan ke kiri, kamu menghitung akibat harga dua kali, sekali sebagai gerak di kurva dan sekali sebagai pergeseran. Hasilnya tebakan harga dan jumlah yang terlalu jauh. Di sub-bab 3.6 kamu akan memakai empat langkah yang memaksa pertanyaan "faktor mana yang berubah" diajukan lebih dulu, justru untuk mencegah kesalahan ini.',
      ),
      callout(
        'tip',
        'Periksa satu baris tabel',
        'Setelah menggeser kurva, ambil satu harga dan periksa jumlahnya di kurva lama dan kurva baru. Kalau jumlahnya sama, kurvanya sebenarnya tidak bergeser.',
      ),

      references(
        {
          label: '3.2 Shifts in Demand and Supply for Goods and Services',
          href: 'https://openstax.org/books/principles-economics-3e/pages/3-2-shifts-in-demand-and-supply-for-goods-and-services',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Enam faktor penggeser permintaan, barang normal dan inferior, substitusi dan komplemen',
        },
        {
          label: 'Inflasi IHK Maret 2026 Tetap Terjaga',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_286926.aspx',
          source: 'Bank Indonesia',
          note: 'Permintaan daging ayam ras, beras, dan telur selama periode HBKN Idulfitri',
        },
      ),
    ],
  ),
  written(
    'penawaran',
    'Penawaran dan Hukum Penawaran',
    12,
    'Sisi penjual dari pasar. Arti penawaran, kenapa jumlah yang ditawarkan naik saat harga naik, cara membaca skedul dan kurva penawaran, dan beda antara penawaran dengan jumlah yang ditawarkan.',
    [
      p(
        'Saat harga kopi susu di kawasan kampus sedang tinggi, sekitar Rp21.000, Bu Rina memperpanjang jam buka Kopi Pagi Bogor sampai larut malam dan meminta barista kedua masuk di akhir pekan. Kedai sebelah menambah satu meja peracik, dan dua penjual kopi keliling mulai mangkal di gerbang kampus. Saat harga turun ke sekitar Rp15.000, semua itu berhenti. Jam buka kembali normal, penjual keliling pindah ke tempat lain, dan satu kedai kecil memilih menutup sementara.',
      ),
      p(
        'Penjual bereaksi terhadap harga, sama seperti pembeli, hanya arahnya berlawanan. Pembeli membeli lebih sedikit saat harga naik, sedangkan penjual menawarkan lebih banyak. Sub-bab ini membangun separuh kedua dari model, yaitu penawaran, dengan cara yang sama seperti permintaan di sub-bab 3.1.',
      ),

      terms(
        {
          term: 'penawaran (supply)',
          meaning:
            'Jumlah sebuah barang atau jasa yang mau diproduksi atau dibawa ke pasar oleh penjual pada setiap tingkat harga, menurut OpenStax. Seperti permintaan, penawaran adalah hubungan antara banyak harga dan banyak jumlah, bukan satu angka. Contohnya kedai-kedai di sekitar kampus mau menjual 280 gelas sehari pada Rp15.000, 400 gelas pada Rp18.000, dan 520 gelas pada Rp21.000.',
        },
        {
          term: 'jumlah yang ditawarkan (quantity supplied)',
          meaning:
            'Jumlah yang mau dijual pada satu harga tertentu, yaitu satu titik di kurva penawaran. Contohnya 400 gelas pada harga Rp18.000. Pembedaannya sama persis dengan permintaan dan jumlah yang diminta di sub-bab 3.1.',
        },
        {
          term: 'hukum penawaran (law of supply)',
          meaning:
            'Pola bahwa kenaikan harga hampir selalu menaikkan jumlah yang ditawarkan, dan penurunan harga menurunkannya, dengan anggapan hal lain tetap sama. OpenStax menyebutnya hubungan searah atau positif antara harga dan jumlah yang ditawarkan. Contohnya kenaikan harga kopi susu dari Rp15.000 ke Rp21.000 menaikkan jumlah yang ditawarkan dari 280 menjadi 520 gelas sehari.',
        },
        {
          term: 'kurva penawaran (supply curve)',
          meaning:
            'Grafik hubungan antara harga dan jumlah yang ditawarkan, dengan sumbu yang sama seperti kurva permintaan. Sering diberi huruf S dari supply. Kurvanya naik dari kiri bawah ke kanan atas. OpenStax juga membacanya dari arah lain, yaitu sebagai harga terendah yang mau diterima penjual untuk menghasilkan jumlah tertentu.',
        },
        {
          term: 'laba (profit)',
          meaning:
            'Selisih antara pendapatan penjualan dan biaya. OpenStax menyebut laba sebagai hal yang mendorong usaha memproduksi. Contohnya kalau Kopi Pagi menjual segelas kopi susu Rp18.000 dan biaya membuatnya Rp12.000, labanya Rp6.000 per gelas. Konsep biaya dibahas lebih rinci di kategori Mikroekonomi.',
        },
      ),

      h2('1. Penawaran berarti mau dan mampu menjual'),
      p(
        'OpenStax mendefinisikan penawaran sebagai jumlah sebuah barang atau jasa yang mau diproduksi atau dibawa ke pasar oleh produsen pada setiap tingkat harga. Seperti permintaan yang butuh kemampuan membayar, penawaran butuh kemampuan menghasilkan. Kedai yang ingin menjual 1.000 gelas sehari tetapi hanya punya satu mesin espresso tidak bisa menawarkan 1.000 gelas, seberapa pun tinggi harganya.',
      ),
      p(
        'Bagi penjual, harga adalah apa yang diterimanya untuk setiap unit yang terjual. Jadi kalau permintaan dibaca dari sisi dompet pembeli, penawaran dibaca dari sisi kas penjual. Harga yang sama, misalnya Rp18.000, adalah biaya bagi Dimas dan pendapatan bagi Bu Rina.',
      ),

      h2('2. Hukum penawaran'),
      p(
        'OpenStax mencatat bahwa kenaikan harga hampir selalu menaikkan jumlah yang ditawarkan, sedangkan penurunan harga menurunkannya. Hubungan searah ini disebut hukum penawaran, dan seperti hukum permintaan, ia menganggap hal lain yang memengaruhi penawaran tetap sama.',
      ),
      p(
        'Contoh OpenStax lagi-lagi bensin. Saat harga bensin naik, perusahaan yang mencari laba terdorong melakukan banyak hal. Mereka memperluas pencarian cadangan minyak, mengebor lebih banyak sumur, menambah pipa dan kapal tanker, membangun kilang baru, menambah truk pengangkut, dan membuka lebih banyak pom bensin atau membuat pom bensin yang ada buka lebih lama. Semua tindakan itu menambah jumlah bensin yang ditawarkan.',
      ),
      p(
        'Kenapa harga yang lebih tinggi diperlukan untuk menarik jumlah yang lebih besar? OpenStax memberi petunjuk dengan membaca kurva penawaran sebagai harga terendah yang mau diterima penjual untuk menghasilkan jumlah tertentu, yaitu biaya membuat satu unit tambahan ditambah laba yang diharapkan. Alat dari Bab 2 menambah penjelasannya. Gelas-gelas pertama dibuat dengan cara termurah, oleh barista yang sudah ada di jam ramai. Gelas-gelas berikutnya butuh lembur, barista tambahan, atau kedai yang buka sampai larut malam, dan semua itu lebih mahal. Ini mirip hukum biaya peluang yang meningkat di sub-bab 2.1. Hanya harga yang lebih tinggi yang membuat gelas-gelas mahal itu layak dibuat.',
      ),

      h2('3. Skedul dan kurva penawaran'),
      p(
        'Skedul penawaran kopi susu di sekitar kampus, untuk seluruh kedai di kawasan itu, seperti ini.',
      ),
      table(
        ['Harga per gelas', 'Jumlah yang ditawarkan per hari'],
        [
          ['Rp14.000', '240 gelas'],
          ['Rp15.000', '280 gelas'],
          ['Rp16.000', '320 gelas'],
          ['Rp17.000', '360 gelas'],
          ['Rp18.000', '400 gelas'],
          ['Rp19.000', '440 gelas'],
          ['Rp20.000', '480 gelas'],
          ['Rp21.000', '520 gelas'],
          ['Rp22.000', '560 gelas'],
        ],
        'Skedul penawaran kopi susu di sekitar kampus. Angkanya ilustrasi.',
      ),
      p(
        'Setiap kenaikan harga Rp1.000 menaikkan jumlah yang ditawarkan sebanyak 40 gelas. Persamaannya `Qs = 40P - 320`, dengan `Qs` jumlah yang ditawarkan dan `P` harga dalam ribu rupiah. Masukkan `P = 18`, hasilnya 720 dikurangi 320, yaitu 400 gelas. Persamaan ini hanya berlaku untuk harga di atas Rp8.000, karena pada Rp8.000 hasilnya nol. Di bawah harga itu, tidak ada kedai yang mau menjual sama sekali.',
      ),
      image(
        '/images/ekonomi/penawaran-kopi-susu.png',
        'Garis oranye naik dari kiri bawah ke kanan atas, dengan jumlah gelas per hari di sumbu datar dan harga dalam ribu rupiah di sumbu tegak. Tiga titik ditandai, yaitu 15 ribu dengan 280 gelas, 18 ribu dengan 400 gelas, dan 21 ribu dengan 520 gelas.',
        640,
        440,
        'Diagram digambar dengan matplotlib dari persamaan penawaran di atas.',
      ),
      p(
        'OpenStax mencatat bahwa bentuk kurva penawaran berbeda-beda untuk setiap barang, ada yang curam, landai, lurus, atau melengkung. Tetapi hampir semuanya naik dari kiri ke kanan. Sumbunya sengaja sama dengan kurva permintaan, harga di sumbu tegak dan jumlah di sumbu datar, karena di sub-bab 3.5 kedua kurva akan digambar dalam satu grafik.',
      ),

      h2('4. Penawaran berbeda dari jumlah yang ditawarkan'),
      p(
        'Pembedaannya sama dengan sisi permintaan. OpenStax menyebut penawaran sebagai hubungan antara serangkaian harga dan jumlah yang ditawarkan pada harga-harga itu, yaitu seluruh kurva. Jumlah yang ditawarkan hanya satu titik, misalnya 400 gelas pada Rp18.000.',
      ),
      p(
        'Saat harga kopi susu naik dari Rp18.000 ke Rp21.000, kedai-kedai menawarkan lebih banyak, dari 400 menjadi 520 gelas. Kalimat yang tepat adalah "jumlah yang ditawarkan naik", karena kita hanya bergerak di sepanjang kurva yang sama. Penawaran sendiri baru berubah kalau ada hal selain harga kopi susu yang berubah, misalnya harga susu segar. Hal-hal itu dibahas di sub-bab 3.4.',
      ),

      h2('5. Penawaran pasar adalah jumlah semua penjual'),
      p(
        'Angka 400 gelas pada Rp18.000 adalah jumlah dari belasan kedai di sekitar kampus. Kopi Pagi Bogor mungkin menjual 90 gelas, kedai di seberangnya 60 gelas, dan sisanya terbagi ke kedai-kedai lain. Saat harga naik, sebagian tambahan datang dari kedai yang sudah ada dan bekerja lebih lama, sebagian lagi dari penjual baru yang ikut masuk, seperti dua penjual keliling di gerbang kampus.',
      ),
      p(
        'Penjual baru yang masuk saat harga tinggi dan keluar saat harga rendah adalah bagian penting dari hukum penawaran di tingkat pasar. Pertanyaan kapan sebuah usaha memutuskan masuk atau keluar dari pasar dibahas tuntas di kategori Mikroekonomi, saat membahas persaingan sempurna.',
      ),

      h2('Coba sendiri'),
      p(
        'Dengan persamaan `Qs = 40P - 320`, hitung jumlah yang ditawarkan pada harga Rp16.000 dan Rp20.000. Berapa gelas tambahan yang ditawarkan kalau harga naik dari Rp16.000 ke Rp20.000? Lalu, berapa jumlah yang ditawarkan pada harga Rp7.000, dan apa artinya?',
      ),
      code(
        'text',
        `
        P = 16     Qs = 40 × 16 - 320 = 640 - 320 = 320 gelas
        P = 20     Qs = 40 × 20 - 320 = 800 - 320 = 480 gelas
        selisih    480 - 320                    = 160 gelas
        P = 7      Qs = 40 × 7 - 320  = 280 - 320 = -40, berarti 0 gelas
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Kenaikan harga Rp4.000 menambah 160 gelas yang ditawarkan setiap hari. Pada Rp7.000 persamaannya memberi angka negatif, padahal tidak ada kedai yang bisa menjual gelas negatif. Artinya pada harga itu tidak ada yang mau menjual, dan persamaan lurus sudah keluar dari rentang tempat ia berlaku.',
      ),

      h2('Rangkuman'),
      ul(
        'Penawaran adalah jumlah yang mau diproduksi atau dibawa ke pasar oleh penjual pada setiap tingkat harga.',
        'Hukum penawaran menyatakan bahwa kenaikan harga hampir selalu menaikkan jumlah yang ditawarkan, dengan anggapan hal lain tetap sama.',
        'Kurva penawaran naik dari kiri ke kanan, dan bisa dibaca sebagai harga terendah yang mau diterima penjual untuk jumlah tertentu.',
        'Penawaran bisa ditulis sebagai skedul, kurva, atau persamaan seperti `Qs = 40P - 320`, yang berlaku dalam rentang tertentu.',
        'Penawaran adalah seluruh kurva, jumlah yang ditawarkan adalah satu titik di kurva.',
        'Penawaran pasar adalah jumlah dari semua penjual, termasuk penjual baru yang masuk saat harga tinggi.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'BPS setiap bulan menerbitkan Nilai Tukar Petani, sebuah indeks yang membandingkan perkembangan harga yang diterima petani dengan perkembangan harga yang dibayar petani. Rilis BPS 2 November 2026 mencatat angka berikut untuk Oktober 2026.',
      ),
      table(
        ['Ukuran Oktober 2026', 'Angka'],
        [
          ['Nilai Tukar Petani nasional', '132,60, naik 1,13 persen dari bulan sebelumnya'],
          ['Indeks harga yang diterima petani', 'naik 1,55 persen'],
          ['Indeks harga yang dibayar petani', 'naik 0,41 persen'],
          ['Rata-rata harga beras premium di penggilingan', 'Rp15.186 per kg, naik 0,01 persen'],
          ['Rata-rata harga beras medium di penggilingan', 'Rp14.067 per kg, naik 0,35 persen'],
        ],
        'BPS, rilis Nilai Tukar Petani Oktober 2026, 2 November 2026.',
      ),
      p(
        'Menurut BPS, Nilai Tukar Petani naik karena indeks harga yang diterima petani naik lebih cepat daripada indeks harga yang dibayar petani. Dengan bahasa sub-bab ini, harga jual hasil panen naik lebih cepat daripada biaya yang dihadapi petani. Hukum penawaran mengatakan bahwa keadaan seperti itu adalah insentif untuk menawarkan lebih banyak, ceteris paribus, karena setiap unit tambahan kini lebih menguntungkan.',
      ),
      p(
        'Batas cara membaca ini perlu disebut. Rilis itu hanya memuat harga, bukan jumlah yang ditawarkan. Apakah petani benar-benar menanam lebih banyak setelah harga membaik baru terlihat pada data produksi musim berikutnya, dan keputusan menanam juga dipengaruhi cuaca, harga pupuk, dan musim. Hukum penawaran memberi arah dugaannya. Data produksi yang akan membuktikan atau membantahnya, seperti data produksi padi 2025 yang dibahas di sub-bab 3.4.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Sisi penawaran sering dibicarakan dengan kata yang sama longgarnya dengan sisi permintaan.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Harga naik, jadi penawaran naik"',
            'Penjual memang menawarkan lebih banyak',
            'Yang naik adalah jumlah yang ditawarkan, yaitu titik di kurva. Penawaran, yaitu kurvanya, tidak berubah karena harganya sendiri',
          ],
          [
            '"Penjual selalu ingin menjual sebanyak mungkin berapa pun harganya"',
            'Penjual terlihat selalu ingin laku',
            'Gelas tambahan butuh biaya tambahan. Pada harga yang terlalu rendah, menjual lebih banyak justru merugi',
          ],
          [
            '"Penjual menaikkan harga karena serakah"',
            'Harga yang naik terlihat seperti keputusan penjual saja',
            'Harga di pasar terbentuk dari permintaan dan penawaran bersama. Biaya yang naik juga menggeser penawaran, dibahas di sub-bab 3.4',
          ],
        ],
      ),
      p(
        'Baris kedua menjelaskan kenapa kedai kecil menutup sementara saat harga kopi susu turun ke Rp15.000. Pemiliknya bukan malas. Pada harga itu, setiap gelas tambahan yang ia buat mungkin tidak menutup biaya susu, gula, dan tenaga untuk membuatnya. Menjual lebih sedikit atau tidak menjual sama sekali adalah keputusan yang masuk akal, persis seperti jam ke-15 Kopi Pagi di sub-bab 1.3 yang tidak layak dibuka.',
      ),
      callout(
        'tip',
        'Baca kurva penawaran dari dua arah',
        'Dari harga ke jumlah, kurva menjawab "berapa yang mau dijual pada harga ini". Dari jumlah ke harga, kurva menjawab "berapa harga terendah supaya sebanyak ini mau dijual". Keduanya membaca garis yang sama.',
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca penawaran mirip dengan kesalahan membaca permintaan, ditambah satu kesalahan arah.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menggambar kurva penawaran menurun',
            'Terbiasa dengan kurva permintaan yang menurun',
            'Kurva penawaran naik. Kurva yang menurun memberi tebakan yang terbalik',
          ],
          [
            'Memakai persamaan di luar rentangnya',
            'Persamaan bisa diisi angka berapa saja',
            'Di bawah Rp8.000, `Qs = 40P - 320` memberi angka negatif. Jumlah yang ditawarkan sebenarnya nol',
          ],
          [
            'Menyamakan harga di kurva dengan biaya',
            'Kurva dibaca sebagai harga terendah yang mau diterima',
            'Harga terendah itu mencakup biaya ditambah laba yang diharapkan, menurut OpenStax',
          ],
          [
            'Lupa bahwa penawaran pasar juga bisa berubah karena penjual masuk dan keluar',
            'Contoh sering hanya membicarakan satu usaha',
            'Sebagian tambahan jumlah datang dari penjual baru, seperti penjual keliling di gerbang kampus',
          ],
        ],
      ),
      p(
        'Baris ketiga penting supaya kamu tidak salah menafsirkan harga. Kalau kurva penawaran menunjukkan Rp18.000 untuk gelas ke-400, itu tidak berarti gelas ke-400 berbiaya Rp18.000. OpenStax menjelaskan harga itu terdiri dari dua bagian, biaya membuat unit tambahan dan laba yang diinginkan penjual. Pembedaan biaya dan laba yang lebih rinci, termasuk arti laba ekonomi, dibahas di kategori Mikroekonomi.',
      ),
      callout(
        'tip',
        'Periksa arah kurva',
        'Setiap kali menggambar, periksa satu hal sederhana. Kurva permintaan turun ke kanan, kurva penawaran naik ke kanan. Kalau keduanya searah, salah satunya keliru.',
      ),

      references(
        {
          label: '3.1 Demand, Supply, and Equilibrium in Markets for Goods and Services',
          href: 'https://openstax.org/books/principles-economics-3e/pages/3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Definisi penawaran, hukum penawaran, dan contoh bensin',
        },
        {
          label: '3.2 Shifts in Demand and Supply for Goods and Services',
          href: 'https://openstax.org/books/principles-economics-3e/pages/3-2-shifts-in-demand-and-supply-for-goods-and-services',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bagian Work It Out tentang kurva penawaran sebagai harga terendah yang mau diterima',
        },
        {
          label: 'Nilai Tukar Petani (NTP) Oktober 2026 sebesar 132,60 atau naik 1,13 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/02/171130/nilai-tukar-petani--ntp--oktober-2026-sebesar-132-60-atau-naik-1-13-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Indeks harga yang diterima dan dibayar petani serta harga beras di penggilingan',
        },
      ),
    ],
  ),
  written(
    'penggeser-penawaran',
    'Hal-hal yang Menggeser Penawaran',
    12,
    'Selain harga, biaya produksi menentukan berapa banyak yang mau dijual. Harga input, cuaca dan kondisi alam, teknologi, serta pajak, subsidi, dan aturan pemerintah, dan cara membaca data produksi padi 2025 dengan model ini.',
    [
      p(
        'Suatu bulan, harga susu segar dari peternak naik tajam karena banyak sapi sakit. Harga kopi susu di sekitar kampus belum berubah, tetapi Bu Rina mulai menghitung ulang. Dengan susu yang lebih mahal, segelas kopi susu yang dijual Rp18.000 tidak lagi semenguntungkan dulu. Ia memutuskan tidak lagi membuka kedai sampai larut malam. Kedai-kedai lain mengambil keputusan serupa.',
      ),
      p(
        'Harga kopi susu tidak berubah, tetapi jumlah yang mau dijual pada harga itu berkurang. Ini kebalikan dari kejadian awal semester di sub-bab 3.2, kali ini di sisi penjual. Sesuatu selain harga berubah, dan seluruh kurva penawaran berpindah. Sub-bab ini membahas apa saja yang bisa memindahkannya.',
      ),

      terms(
        {
          term: 'pergeseran penawaran (shift in supply)',
          meaning:
            'Perubahan jumlah yang ditawarkan pada setiap tingkat harga, terlihat sebagai kurva penawaran berpindah ke kanan atau ke kiri. Contohnya setelah harga susu naik, jumlah kopi susu yang ditawarkan pada Rp18.000 turun dari 400 menjadi 320 gelas, dan penurunan yang sama terjadi pada setiap harga.',
        },
        {
          term: 'input',
          meaning:
            'Segala yang dipakai untuk menghasilkan barang atau jasa, yaitu faktor produksi di sub-bab 1.1. OpenStax menyebutnya kombinasi tenaga kerja, bahan, dan mesin. Contohnya susu segar, biji kopi, gelas plastik, listrik, dan upah barista adalah input kopi susu. Harga input menentukan biaya produksi.',
        },
        {
          term: 'subsidi',
          meaning:
            'Bantuan pemerintah kepada usaha, berupa pembayaran langsung atau pengurangan pajak, kalau usaha itu melakukan kegiatan tertentu. OpenStax menyebut subsidi sebagai kebalikan pajak, karena menurunkan biaya produksi dan menggeser penawaran ke kanan. Subsidi yang dikenal luas di Indonesia, seperti subsidi BBM, dibahas di Bab 5.',
        },
        {
          term: 'Revolusi Hijau (Green Revolution)',
          meaning:
            'Upaya ilmiah besar pada 1960-an untuk mengembangkan benih unggul tanaman pokok seperti gandum dan padi, menurut OpenStax. Dipakai OpenStax sebagai contoh teknologi yang menurunkan biaya produksi dan menggeser penawaran ke kanan.',
        },
        {
          term: 'gabah kering giling (GKG)',
          meaning:
            'Gabah yang sudah dikeringkan sampai siap digiling menjadi beras, satuan yang dipakai BPS untuk mengukur produksi padi, disingkat GKG. BPS juga melaporkan gabah kering panen (GKP), yaitu gabah yang baru dipanen, dan beras untuk konsumsi. Ketiganya mengukur panen yang sama dalam bentuk berbeda, sehingga angkanya berbeda.',
        },
      ),

      h2('1. Biaya produksi adalah kuncinya'),
      p(
        'OpenStax mengingatkan apa yang mendorong usaha memproduksi, yaitu laba, selisih antara pendapatan dan biaya. Kalau biaya produksi turun sementara harga jual tetap, laba naik, dan usaha terdorong menawarkan lebih banyak pada setiap harga. Kurva penawaran bergeser ke kanan. Kalau biaya produksi naik, labanya turun dan usaha menawarkan lebih sedikit pada setiap harga. Kurva penawaran bergeser ke kiri.',
      ),
      p(
        'Contoh OpenStax adalah perusahaan kurir di sebuah kota yang biaya terbesarnya bensin. Kalau harga bensin turun, perusahaan itu bisa mengantar paket lebih murah, melayani wilayah yang lebih luas, dan menawarkan lebih banyak jasa pada setiap harga. OpenStax juga memberi contoh mobil. Kalau harga baja naik, membuat mobil menjadi lebih mahal, dan pada harga 20.000 dolar per mobil jumlah yang ditawarkan turun dari 18 juta menjadi 16,5 juta mobil. Kalau harga baja turun, jumlahnya pada harga yang sama naik menjadi 19,8 juta mobil.',
      ),

      h2('2. Menggambar pergeseran penawaran'),
      p(
        'Kembali ke susu segar yang mahal. Misalkan kenaikan biaya itu membuat jumlah kopi susu yang ditawarkan berkurang 80 gelas pada setiap harga. Persamaan penawaran berubah dari `Qs = 40P - 320` menjadi `Qs = 40P - 400`.',
      ),
      table(
        ['Harga per gelas', 'Penawaran semula S0', 'Penawaran baru S1'],
        [
          ['Rp15.000', '280 gelas', '200 gelas'],
          ['Rp18.000', '400 gelas', '320 gelas'],
          ['Rp21.000', '520 gelas', '440 gelas'],
        ],
        'Pergeseran penawaran karena harga susu naik. Angkanya ilustrasi.',
      ),
      image(
        '/images/ekonomi/geser-penawaran.png',
        'Dua garis penawaran oranye yang sejajar. Garis utuh S0 adalah penawaran semula, garis putus-putus S1 adalah penawaran baru yang berada di sebelah kirinya. Pada harga 18 ribu, panah menunjukkan jumlah berkurang dari 400 menjadi 320 gelas.',
        640,
        440,
        'Diagram digambar dengan matplotlib dari kedua persamaan penawaran.',
      ),
      p(
        'Pergeseran ke kiri berarti jumlah yang ditawarkan lebih sedikit pada setiap harga. Ada cara lain melihat garis yang sama. Untuk menawarkan 400 gelas, kedai-kedai kini membutuhkan harga Rp20.000, bukan Rp18.000, karena `40 × 20 - 400 = 400`. Jadi kurva yang bergeser ke kiri juga bisa dilihat sebagai kurva yang bergeser ke atas, yaitu penjual membutuhkan harga lebih tinggi untuk jumlah yang sama.',
      ),

      h2('3. Cuaca dan kondisi alam'),
      p(
        'Untuk hasil pertanian, cuaca adalah salah satu penggeser terbesar. OpenStax memberi contoh Dataran Manchuria di timur laut Tiongkok, yang menghasilkan sebagian besar gandum, jagung, dan kedelai negara itu. Pada 2014, wilayah itu mengalami kekeringan terparah dalam 50 tahun. Kekeringan menurunkan penawaran hasil pertanian, yaitu jumlah yang lebih kecil pada setiap harga. Sebaliknya, menurut OpenStax, cuaca yang sangat baik menggeser penawaran ke kanan.',
      ),

      h2('4. Teknologi'),
      p(
        'Teknologi yang memungkinkan produksi dengan biaya lebih rendah menggeser penawaran ke kanan. Contoh OpenStax adalah Revolusi Hijau, upaya ilmiah pada 1960-an untuk mengembangkan benih unggul tanaman pokok seperti gandum dan padi. Menurut OpenStax, pada awal 1990-an lebih dari dua pertiga gandum dan padi di negara berpenghasilan rendah memakai benih Revolusi Hijau, dan hasil panen per luas lahan menjadi dua kali lebih tinggi.',
      ),
      p(
        'Di Kopi Pagi, contoh kecilnya mesin espresso yang lebih cepat. Mesin baru bisa membuat lebih banyak gelas dengan barista yang sama, sehingga biaya per gelas turun dan kedai mau menawarkan lebih banyak pada setiap harga. Ini juga yang terjadi pada kurva kemungkinan produksi di sub-bab 2.1, yang bergeser keluar saat teknologi membaik.',
      ),

      h2('5. Pajak, subsidi, dan aturan pemerintah'),
      p(
        'OpenStax menyebut tiga cara kebijakan pemerintah memengaruhi biaya produksi. Pajak dianggap usaha sebagai biaya, sehingga menggeser penawaran ke kiri. Contoh OpenStax adalah pajak atas minuman beralkohol di Amerika Serikat, yang mengumpulkan sekitar 8 miliar dolar setahun dari produsen. Aturan yang mewajibkan usaha menjaga lingkungan atau keselamatan kerja juga menambah biaya dan menggeser penawaran ke kiri. Subsidi bekerja sebaliknya, menurunkan biaya dan menggeser penawaran ke kanan.',
      ),
      p(
        'Cukai rokok di sub-bab 1.4 adalah contohnya di Indonesia. Dari sisi pabrik, cukai adalah biaya yang harus dibayar untuk setiap batang, sehingga penawaran rokok pada setiap harga jual bergeser ke kiri. Siapa yang akhirnya menanggung cukai itu, pembeli atau penjual, bukan pertanyaan yang sederhana, dan Bab 4 menjawabnya dengan elastisitas.',
      ),
      table(
        [
          'Faktor',
          'Contoh yang menggeser penawaran kopi susu ke kanan',
          'Contoh yang menggeser ke kiri',
        ],
        [
          ['Harga input', 'Harga biji kopi turun', 'Harga susu segar naik'],
          ['Kondisi alam', 'Panen kopi melimpah di daerah pemasok', 'Banjir memutus pasokan susu'],
          ['Teknologi', 'Mesin espresso yang lebih cepat', 'Mesin rusak dan suku cadangnya langka'],
          [
            'Kebijakan pemerintah',
            'Subsidi untuk usaha kecil',
            'Pajak atau retribusi baru per gelas',
          ],
        ],
        'Faktor penggeser penawaran dari OpenStax 3.2, dengan contoh ilustrasi.',
      ),

      h2('Coba sendiri'),
      p(
        'Tentukan apakah setiap kejadian berikut menggeser penawaran kopi susu ke kanan, ke kiri, atau hanya menggerakkan titik di sepanjang kurva.',
      ),
      ul(
        'Harga biji kopi dari pemasok turun.',
        'Pemerintah daerah memungut retribusi baru untuk setiap gelas minuman yang dijual.',
        'Harga kopi susu naik karena permintaan awal semester.',
        'Kopi Pagi dan kedai lain beralih ke mesin espresso yang lebih cepat.',
      ),
      table(
        ['Kejadian', 'Jawaban', 'Faktor'],
        [
          ['Biji kopi lebih murah', 'Penawaran bergeser ke kanan', 'Harga input turun'],
          [
            'Retribusi per gelas',
            'Penawaran bergeser ke kiri',
            'Kebijakan pemerintah menambah biaya',
          ],
          [
            'Harga kopi susu naik',
            'Bergerak di sepanjang kurva penawaran',
            'Harga barang itu sendiri, bukan penggeser',
          ],
          [
            'Mesin lebih cepat',
            'Penawaran bergeser ke kanan',
            'Teknologi menurunkan biaya per gelas',
          ],
        ],
        'Jawaban Coba sendiri.',
      ),
      p(
        'Kejadian ketiga menarik karena sumbernya ada di sisi permintaan. Permintaan bergeser ke kanan, harga naik, lalu penjual menanggapi harga yang lebih tinggi dengan menawarkan lebih banyak. Kurva penawarannya sendiri tidak bergeser. Yang terjadi adalah gerak di sepanjang kurva penawaran, dan sub-bab 3.6 memperlihatkan seluruh rangkaian ini dalam satu grafik.',
      ),

      h2('Rangkuman'),
      ul(
        'Faktor selain harga barang itu sendiri menggeser seluruh kurva penawaran.',
        'Biaya produksi adalah kuncinya. Biaya turun menggeser penawaran ke kanan, biaya naik menggeser ke kiri.',
        'Harga input, cuaca dan kondisi alam, teknologi, serta pajak, subsidi, dan aturan pemerintah memengaruhi biaya produksi.',
        'Pergeseran penawaran ke kiri juga bisa dilihat sebagai pergeseran ke atas, yaitu penjual membutuhkan harga lebih tinggi untuk jumlah yang sama.',
        'Pajak dan aturan biasanya menggeser penawaran ke kiri, subsidi menggesernya ke kanan.',
        'Perubahan harga barang itu sendiri hanya menggerakkan titik di sepanjang kurva penawaran.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Dua rilis resmi tahun 2026 memperlihatkan penawaran pangan Indonesia bergeser ke dua arah. Yang pertama datang dari BPS pada 2 Februari 2026, tentang padi sepanjang 2025.',
      ),
      table(
        ['Ukuran', '2024', '2025', 'Perubahan menurut BPS'],
        [
          [
            'Luas panen padi',
            '10,05 juta hektare',
            '11,32 juta hektare',
            'naik 1,27 juta hektare atau 12,69 persen',
          ],
          [
            'Produksi padi dalam GKG',
            '53,14 juta ton',
            '60,21 juta ton',
            'naik 7,06 juta ton atau 13,29 persen',
          ],
          [
            'Produksi beras untuk konsumsi',
            '30,62 juta ton',
            '34,69 juta ton',
            'naik 4,07 juta ton atau 13,29 persen',
          ],
        ],
        'BPS, rilis luas panen dan produksi padi 2025, 2 Februari 2026.',
      ),
      p(
        'Luas panen yang naik 12,69 persen dalam setahun adalah tanda penawaran padi bergeser ke kanan, karena lebih banyak lahan menghasilkan padi pada setiap tingkat harga. Tetapi perhatikan cara membaca angka produksinya. Produksi yang tercatat BPS adalah jumlah yang akhirnya dipanen dan dijual, yaitu titik keseimbangan, hasil gabungan penawaran dan permintaan. Angka itu bukan kurva penawaran itu sendiri. Rilis tersebut juga tidak menjelaskan penyebab kenaikan luas panen, jadi materi ini tidak menebaknya.',
      ),
      p(
        'Arah yang berlawanan muncul dalam siaran pers Bank Indonesia 2 Maret 2026, yang dibahas di sub-bab 1.5. Inflasi kelompok volatile food Februari 2026 disumbang antara lain oleh cabai rawit dan cabai merah seiring dengan penurunan pasokan akibat gangguan cuaca. Cuaca buruk adalah faktor kondisi alam yang menggeser penawaran cabai ke kiri. Dua kejadian ini, panen padi yang meluas dan cabai yang terganggu cuaca, adalah faktor penggeser penawaran yang sama dari daftar OpenStax, hanya arahnya berlawanan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Pergeseran penawaran sering dibaca terlalu langsung, seolah-olah setiap perubahan biaya pasti berpindah utuh ke harga.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Pajak dibayar penjual, jadi pembeli tidak terpengaruh"',
            'Yang menyetor pajak ke negara memang penjual',
            'Pajak menggeser penawaran ke kiri dan biasanya menaikkan harga yang dibayar pembeli. Pembagian bebannya dibahas di Bab 4',
          ],
          [
            '"Harga susu naik Rp2.000, jadi harga kopi susu pasti naik Rp2.000"',
            'Biaya tambahan terasa harus diteruskan seluruhnya',
            'Seberapa besar harga naik bergantung pada permintaan dan penawaran bersama, dibahas di sub-bab 3.6',
          ],
          [
            '"Produksi padi naik berarti penawaran padi naik sebesar itu"',
            'Produksi adalah jumlah yang dijual petani',
            'Produksi adalah titik keseimbangan. Kenaikannya dipengaruhi pergeseran penawaran dan permintaan sekaligus',
          ],
        ],
      ),
      p(
        'Baris ketiga adalah jebakan saat membaca statistik. Data resmi hampir tidak pernah memuat kurva penawaran atau kurva permintaan. Data resmi memuat harga dan jumlah yang benar-benar terjadi, yaitu titik-titik keseimbangan dari waktu ke waktu. Membaca titik-titik itu sebagai pergeseran kurva butuh empat langkah di sub-bab 3.6, dan sering juga butuh informasi tambahan tentang apa yang berubah.',
      ),
      callout(
        'tip',
        'Cari sumber perubahan biaya',
        'Saat mendengar penawaran sebuah barang berubah, tanyakan biaya apa yang berubah. Harga input, cuaca, teknologi, atau kebijakan? Kalau tidak ada biaya yang berubah, kemungkinan besar yang bergeser bukan penawaran.',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menggeser kurva penawaran paling sering terjadi pada arahnya.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menggeser penawaran ke kanan saat biaya naik',
            'Biaya naik dibayangkan sebagai sesuatu yang bertambah',
            'Biaya naik mengurangi jumlah yang mau dijual pada setiap harga, jadi kurva bergeser ke kiri',
          ],
          [
            'Bingung antara geser ke kiri dan geser ke atas',
            'Keduanya terdengar seperti arah yang berbeda',
            'Untuk kurva penawaran, ke kiri dan ke atas adalah pergeseran yang sama dilihat dari dua sumbu',
          ],
          [
            'Menggeser penawaran saat harga barang itu sendiri berubah',
            'Jumlah yang dijual memang berubah',
            'Itu gerak di sepanjang kurva penawaran',
          ],
          [
            'Menjumlahkan GKP, GKG, dan beras sebagai produksi',
            'Ketiganya sama-sama angka produksi padi',
            'Ketiganya mengukur panen yang sama dalam bentuk berbeda. Menjumlahkannya menghitung panen tiga kali',
          ],
        ],
      ),
      p(
        'Baris kedua membingungkan banyak pemula, padahal sederhana. Saat penawaran bergeser ke kiri, pada harga yang sama jumlahnya lebih sedikit. Itu dilihat dari sumbu datar. Pada jumlah yang sama, harga yang dibutuhkan lebih tinggi, misalnya Rp20.000 untuk 400 gelas. Itu dilihat dari sumbu tegak. Kedua kalimat menggambarkan pergeseran yang sama. Jalur ini memakai sebutan kanan dan kiri seperti OpenStax, supaya tidak tertukar.',
      ),
      callout(
        'tip',
        'Cek satuan statistik produksi',
        'Saat mengutip produksi padi dari BPS, sebut satuannya lengkap, misalnya "60,21 juta ton GKG" atau "34,69 juta ton beras". Angka tanpa bentuknya tidak bisa dibandingkan dengan angka lain.',
      ),

      references(
        {
          label: '3.2 Shifts in Demand and Supply for Goods and Services',
          href: 'https://openstax.org/books/principles-economics-3e/pages/3-2-shifts-in-demand-and-supply-for-goods-and-services',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Biaya produksi, cuaca, teknologi, pajak, aturan, dan subsidi sebagai penggeser penawaran',
        },
        {
          label:
            'Luas panen padi pada tahun 2025 mencapai sekitar 11,32 juta hektare dengan produksi padi sebanyak 60,21 juta ton gabah kering giling (GKG)',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/02/2545/luas-panen-padi-pada-tahun-2025-mencapai-sekitar-11-32-juta-hektare-dengan-produksi-padi-sebanyak-60-21-juta-ton-gabah-kering-giling--gkg-.html',
          source: 'Badan Pusat Statistik',
          note: 'Luas panen, produksi padi, dan produksi beras 2024 dan 2025',
        },
        {
          label: 'Inflasi IHK Februari 2026 Tetap Terkendali',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_285326.aspx',
          source: 'Bank Indonesia',
          note: 'Penurunan pasokan cabai akibat gangguan cuaca pada Februari 2026',
        },
      ),
    ],
  ),
  written(
    'keseimbangan',
    'Keseimbangan Pasar',
    11,
    'Saat permintaan dan penawaran bertemu. Cara menemukan harga dan jumlah keseimbangan dari tabel, grafik, dan persamaan, apa yang terjadi saat harga terlalu tinggi atau terlalu rendah, dan beda kekurangan dengan kelangkaan.',
    [
      p(
        'Selama beberapa minggu, harga kopi susu di sekitar kampus berbeda-beda. Satu kedai memasang Rp21.000 dan setiap malam membuang susu yang tidak terpakai karena pembelinya sedikit. Kedai lain memasang Rp15.000 dan habis sebelum jam makan siang, dengan antrean pembeli yang kecewa. Lama-lama kedai yang mahal menurunkan harganya, kedai yang murah menaikkan harganya, dan hampir semua kedai berakhir di sekitar Rp18.000.',
      ),
      p(
        'Tidak ada rapat antarpemilik kedai dan tidak ada aturan pemerintah yang menetapkan Rp18.000. Harga itu muncul sendiri dari pertemuan dua kurva yang sudah kamu bangun di sub-bab sebelumnya. Sub-bab ini membahas titik pertemuan itu, dan kenapa pasar cenderung bergerak ke sana.',
      ),

      terms(
        {
          term: 'keseimbangan (equilibrium)',
          meaning:
            'Titik ketika jumlah yang diminta sama dengan jumlah yang ditawarkan. OpenStax menyebutnya satu-satunya harga ketika rencana pembeli dan rencana penjual cocok. Kata equilibrium berarti seimbang, dibaca "ekuilibrium". Contohnya pasar kopi susu di sekitar kampus seimbang pada Rp18.000 dengan 400 gelas sehari.',
        },
        {
          term: 'harga keseimbangan dan jumlah keseimbangan',
          meaning:
            'Harga keseimbangan adalah harga di titik keseimbangan, dan jumlah keseimbangan adalah jumlah yang dibeli sekaligus dijual pada harga itu. Contohnya Rp18.000 dan 400 gelas. Pada harga lain, jumlah yang diminta dan yang ditawarkan tidak sama, sehingga pasar belum seimbang.',
        },
        {
          term: 'surplus (excess supply)',
          meaning:
            'Keadaan ketika jumlah yang ditawarkan lebih besar daripada jumlah yang diminta, yang terjadi saat harga berada di atas harga keseimbangan. Disebut juga kelebihan penawaran. Contohnya pada Rp21.000 kedai-kedai menawarkan 520 gelas tetapi pembeli hanya mau 280 gelas, jadi surplusnya 240 gelas.',
        },
        {
          term: 'kekurangan (shortage)',
          meaning:
            'Keadaan ketika jumlah yang diminta lebih besar daripada jumlah yang ditawarkan, yang terjadi saat harga berada di bawah harga keseimbangan. Disebut juga kelebihan permintaan atau excess demand. Contohnya pada Rp15.000 pembeli mau 520 gelas tetapi kedai hanya menawarkan 280 gelas, jadi kekurangannya 240 gelas. Inilah keadaan yang di berita sering disebut "barang langka".',
        },
      ),

      h2('1. Dua kurva dalam satu grafik'),
      p(
        'Karena kurva permintaan dan kurva penawaran memakai sumbu yang sama, OpenStax menggambarnya dalam satu grafik. Tabel berikut menggabungkan skedul dari sub-bab 3.1 dan 3.3.',
      ),
      table(
        ['Harga per gelas', 'Jumlah yang diminta', 'Jumlah yang ditawarkan', 'Keadaan'],
        [
          ['Rp15.000', '520 gelas', '280 gelas', 'Kekurangan 240 gelas'],
          ['Rp16.000', '480 gelas', '320 gelas', 'Kekurangan 160 gelas'],
          ['Rp17.000', '440 gelas', '360 gelas', 'Kekurangan 80 gelas'],
          ['Rp18.000', '400 gelas', '400 gelas', 'Seimbang'],
          ['Rp19.000', '360 gelas', '440 gelas', 'Surplus 80 gelas'],
          ['Rp20.000', '320 gelas', '480 gelas', 'Surplus 160 gelas'],
          ['Rp21.000', '280 gelas', '520 gelas', 'Surplus 240 gelas'],
        ],
        'Permintaan dan penawaran kopi susu di sekitar kampus. Angkanya ilustrasi.',
      ),
      image(
        '/images/ekonomi/keseimbangan-kopi-susu.png',
        'Garis permintaan biru menurun dan garis penawaran oranye naik, berpotongan di titik E pada 18 ribu dan 400 gelas. Garis putus-putus mendatar pada harga 21 ribu menandai surplus 240 gelas di atas titik E, dan garis putus-putus pada harga 15 ribu menandai kekurangan 240 gelas di bawahnya.',
        640,
        440,
        'Diagram digambar dengan matplotlib dari persamaan permintaan dan penawaran.',
      ),

      h2('2. Titik keseimbangan'),
      p(
        'OpenStax mengingatkan satu kebiasaan membaca grafik. Saat dua garis berpotongan, perpotongan itu biasanya berarti sesuatu. Titik E tempat kedua kurva bertemu disebut keseimbangan. Menurut OpenStax, harga keseimbangan adalah satu-satunya harga ketika rencana konsumen dan rencana produsen cocok, yaitu jumlah yang ingin dibeli sama dengan jumlah yang ingin dijual.',
      ),
      p(
        'OpenStax juga mencatat arti katanya. Equilibrium berarti seimbang. Kalau pasar sudah berada di harga dan jumlah keseimbangan, tidak ada alasan baginya untuk bergeser. Kalau belum, muncul tekanan ekonomi yang mendorongnya ke sana. Bagian 4 dan 5 membahas tekanan itu.',
      ),

      h2('3. Menghitung keseimbangan dengan persamaan'),
      p(
        'Kalau permintaan dan penawaran ditulis sebagai persamaan, keseimbangan bisa dihitung tanpa menggambar. Syaratnya satu, yaitu jumlah yang diminta sama dengan jumlah yang ditawarkan.',
      ),
      code(
        'text',
        `
        syarat keseimbangan      Qd = Qs
                                 1.120 - 40P = 40P - 320

        pindahkan suku P         1.120 + 320 = 40P + 40P
                                 1.440       = 80P
                                 P           = 18

        masukkan P = 18          Qd = 1.120 - 40 × 18 = 400
                                 Qs = 40 × 18 - 320   = 400
        `,
        { caption: 'Harga keseimbangan Rp18.000 dan jumlah keseimbangan 400 gelas per hari.' },
      ),
      p(
        'Langkah terakhir penting. Setelah harga ditemukan, masukkan ke kedua persamaan. Kalau keduanya memberi angka yang sama, hitunganmu benar. Kalau berbeda, ada yang salah saat memindahkan suku. Cara ini sama dengan mencari titik potong dua garis di pelajaran matematika SMP, hanya saja sumbunya dibalik.',
      ),

      h2('4. Surplus mendorong harga turun'),
      p(
        'Misalkan harga berada di Rp21.000, di atas keseimbangan. Jumlah yang diminta turun ke 280 gelas, sementara jumlah yang ditawarkan naik ke 520 gelas. Selisihnya, 240 gelas, adalah surplus atau kelebihan penawaran.',
      ),
      p(
        'OpenStax menjelaskan apa yang terjadi berikutnya dengan contoh bensin. Saat ada surplus, barang menumpuk dan penjual tidak mendapat cukup uang untuk membayar pekerja dan biayanya. Sebagian penjual mulai memotong harga, karena lebih baik menjual dengan harga lebih rendah daripada tidak menjual sama sekali. Penjual lain mengikuti supaya tidak kehilangan pembeli. Harga yang turun lalu menaikkan jumlah yang diminta. Begitulah kedai yang memasang Rp21.000 di pembuka akhirnya menurunkan harganya.',
      ),

      h2('5. Kekurangan mendorong harga naik'),
      p(
        'Sekarang misalkan harga berada di Rp15.000, di bawah keseimbangan. Jumlah yang diminta naik ke 520 gelas, sementara jumlah yang ditawarkan turun ke 280 gelas. Selisihnya, 240 gelas, adalah kekurangan atau kelebihan permintaan.',
      ),
      p(
        'Menurut OpenStax, dalam keadaan ini pembeli yang ingin membeli berdesakan di tempat penjual, hanya untuk mendapati barangnya habis. Penjual melihat kesempatan mendapat laba lebih besar dengan menjual barang yang tersisa pada harga lebih tinggi, sehingga harga naik ke arah keseimbangan. Antrean panjang dan kopi susu yang habis sebelum siang di pembuka adalah tanda kekurangan.',
      ),
      callout(
        'info',
        'Janji sub-bab 1.1 ditepati',
        'Di sub-bab 1.1, barang yang sulit dicari di pasar disebut kekurangan, berbeda dari kelangkaan. Sekarang penyebabnya terlihat jelas. Kekurangan terjadi saat harga berada di bawah harga keseimbangan, sehingga jumlah yang diminta melebihi jumlah yang ditawarkan. Kelangkaan tetap ada bahkan di harga keseimbangan, karena pada harga itu pun tidak semua keinginan terpenuhi.',
      ),

      h2('6. Keseimbangan bukan berarti adil'),
      p(
        'Harga keseimbangan sering disalahpahami sebagai harga yang benar atau harga yang adil. Kata keseimbangan hanya menggambarkan keadaan, yaitu jumlah yang diminta sama dengan jumlah yang ditawarkan. Itu pernyataan positif dalam bahasa sub-bab 1.6. Apakah harga itu terjangkau bagi semua orang, atau apakah pedagangnya mendapat penghasilan yang layak, adalah pertanyaan normatif yang tidak dijawab oleh titik perpotongan dua garis.',
      ),
      p(
        'Pada Rp18.000, sebagian mahasiswa yang menginginkan kopi susu tetap tidak membelinya karena menilai uangnya lebih berharga untuk hal lain, atau memang tidak mampu. Pasar yang seimbang tidak berarti semua keinginan terpenuhi. Kapan pemerintah memutuskan ikut campur dalam harga, dan apa akibatnya, dibahas di Bab 5.',
      ),

      h2('Coba sendiri'),
      p(
        'Di awal semester, permintaan bergeser menjadi `Qd = 1.200 - 40P`, sedangkan penawaran tetap `Qs = 40P - 320`. Hitung harga dan jumlah keseimbangan yang baru. Lalu, kalau harga masih Rp18.000 tepat setelah permintaan bergeser, apakah terjadi surplus atau kekurangan, dan berapa gelas?',
      ),
      code(
        'text',
        `
        1.200 - 40P = 40P - 320
        1.520       = 80P
        P           = 19          Q = 1.200 - 40 × 19 = 440 gelas

        pada P = 18
          Qd = 1.200 - 40 × 18 = 480
          Qs = 40 × 18 - 320   = 400
          kekurangan 480 - 400 = 80 gelas
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Keseimbangan baru berada di Rp19.000 dengan 440 gelas. Tepat setelah permintaan bergeser, harga lama Rp18.000 kini berada di bawah keseimbangan, sehingga terjadi kekurangan 80 gelas. Kekurangan itulah yang mendorong harga naik ke Rp19.000, seperti mekanisme di bagian 5.',
      ),

      h2('Rangkuman'),
      ul(
        'Keseimbangan adalah titik ketika jumlah yang diminta sama dengan jumlah yang ditawarkan, yaitu perpotongan kedua kurva.',
        'Keseimbangan bisa dicari dari tabel, dari grafik, atau dari persamaan dengan syarat `Qd = Qs`.',
        'Di atas harga keseimbangan terjadi surplus, yang mendorong penjual menurunkan harga.',
        'Di bawah harga keseimbangan terjadi kekurangan, yang mendorong harga naik.',
        'Kekurangan adalah penyebab barang sulit dicari, berbeda dari kelangkaan yang tetap ada di harga keseimbangan.',
        'Keseimbangan menggambarkan keadaan, bukan menilai apakah harganya adil.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Siaran pers Bank Indonesia tanggal 2 Februari 2026 tentang inflasi Januari 2026 memperlihatkan mekanisme bagian 4 pada komoditas yang sangat dikenal, yaitu cabai dan bawang merah.',
      ),
      code(
        'text',
        `
        "Kelompok volatile food pada Januari 2026 mengalami deflasi sebesar 1,96% (mtm),
        lebih rendah dari realisasi bulan sebelumnya yang mengalami inflasi sebesar 2,74% (mtm).
        Deflasi kelompok volatile food disumbang terutama oleh komoditas cabai merah,
        cabai rawit, dan bawang merah seiring dengan peningkatan pasokan pada masa panen."
        `,
        { caption: 'Siaran Pers Bank Indonesia No. 28/26/DKom, 2 Februari 2026.' },
      ),
      p(
        'Dengan bahasa bab ini, masa panen menggeser penawaran cabai dan bawang merah ke kanan. Tepat setelah panen, pada harga bulan sebelumnya, jumlah yang ditawarkan pedagang lebih banyak daripada jumlah yang diminta pembeli. Terjadi surplus. Seperti dijelaskan OpenStax, penjual lebih suka menjual dengan harga lebih rendah daripada tidak menjual sama sekali, apalagi untuk cabai yang cepat layu, sehingga harga bergerak turun ke keseimbangan baru. Hasilnya tercatat sebagai deflasi 1,96 persen dibanding bulan sebelumnya.',
      ),
      p(
        'Siaran pers yang sama mencatat bahwa secara tahunan, inflasi kelompok volatile food turun dari 6,21 persen pada Desember 2025 menjadi 1,14 persen pada Januari 2026. Satu bulan kemudian, seperti dibahas di sub-bab 1.5, harga cabai naik lagi karena permintaan Ramadan dan cuaca buruk. Pasar cabai tidak pernah diam di satu keseimbangan, karena penggeser permintaan dan penawarannya terus berubah dari musim ke musim. Sub-bab 3.6 membahas cara membaca perubahan seperti itu.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Keseimbangan sering dibayangkan sebagai keadaan yang ideal atau keadaan yang langsung tercapai.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Harga keseimbangan adalah harga yang adil"',
            'Kata seimbang terdengar seperti adil',
            'Keseimbangan hanya berarti jumlah yang diminta sama dengan jumlah yang ditawarkan. Adil atau tidak adalah penilaian normatif',
          ],
          [
            '"Pasar selalu langsung berada di keseimbangan"',
            'Grafik menunjukkan titik potong yang jelas',
            'Harga butuh waktu untuk menyesuaikan, dan sementara itu bisa terjadi surplus atau kekurangan',
          ],
          [
            '"Barang sulit dicari berarti barangnya memang langka di alam"',
            'Rak kosong terlihat seperti barangnya tidak ada',
            'Rak kosong biasanya tanda kekurangan, yaitu harga di bawah keseimbangan, bukan tanda barangnya tidak ada',
          ],
        ],
      ),
      p(
        'Baris ketiga punya akibat kebijakan yang penting. Kalau rak kosong dibaca sebagai barang yang tidak ada, penyelesaiannya tampak hanya satu, yaitu menambah pasokan. Kalau rak kosong dibaca sebagai kekurangan karena harga ditahan di bawah keseimbangan, ada pertanyaan lain yang harus diajukan, yaitu kenapa harganya tidak bisa naik. Bab 5 membahas keadaan ketika harga sengaja ditahan oleh aturan, beserta akibatnya.',
      ),
      callout(
        'tip',
        'Tiga pertanyaan saat melihat rak kosong',
        'Berapa harganya sekarang? Apakah harga itu dibiarkan naik? Kalau harga ditahan, apakah ada antrean atau pembatasan pembelian? Ketiga pertanyaan ini membedakan kekurangan dari kelangkaan.',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung keseimbangan hampir selalu terjadi di aljabar.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Salah tanda saat memindahkan suku',
            'Memindahkan suku terasa sudah dihafal',
            '`1.120 - 40P = 40P - 320` kadang ditulis menjadi `800 = 80P`, sehingga harganya Rp10.000, jauh dari yang benar',
          ],
          [
            'Berhenti setelah menemukan harga',
            'Pertanyaannya sering tentang harga',
            'Jumlah keseimbangan juga harus dihitung, dan hasilnya dipakai untuk memeriksa kedua persamaan',
          ],
          [
            'Menyebut keadaan di atas harga keseimbangan sebagai kekurangan',
            'Harga yang mahal terasa seperti barang yang kurang',
            'Di atas keseimbangan yang terjadi surplus, karena penjual menawarkan lebih banyak daripada yang dibeli',
          ],
          [
            'Menulis surplus sebagai angka negatif',
            'Rumusnya dihafal sebagai jumlah yang diminta dikurangi jumlah yang ditawarkan',
            'Surplus dan kekurangan ditulis sebagai selisih positif beserta jenisnya, misalnya surplus 240 gelas',
          ],
        ],
      ),
      p(
        'Baris pertama paling sering terjadi, dan pemeriksaan di bagian 3 dibuat justru untuk menangkapnya. Kalau kamu mendapat harga Rp10.000, masukkan ke kedua persamaan. Permintaan memberi 720 gelas, penawaran memberi 80 gelas. Kedua angka itu jauh berbeda, jadi jelas bukan keseimbangan, dan kamu tahu harus mengulang aljabarnya.',
      ),
      callout(
        'tip',
        'Selalu periksa dengan dua persamaan',
        'Harga keseimbangan yang benar menghasilkan jumlah yang sama di persamaan permintaan dan persamaan penawaran. Pemeriksaan ini hanya butuh dua perkalian.',
      ),

      references(
        {
          label: '3.1 Demand, Supply, and Equilibrium in Markets for Goods and Services',
          href: 'https://openstax.org/books/principles-economics-3e/pages/3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bagian Equilibrium, surplus, dan shortage dengan contoh bensin',
        },
        {
          label: 'IHK Januari 2026 Mengalami Deflasi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_282626.aspx',
          source: 'Bank Indonesia',
          note: 'Deflasi volatile food karena peningkatan pasokan cabai dan bawang merah pada masa panen',
        },
      ),
    ],
  ),
  written(
    'perubahan-keseimbangan',
    'Saat Keseimbangan Berubah',
    12,
    'Proses empat langkah untuk menebak arah harga dan jumlah setelah sebuah kejadian, empat jenis pergeseran tunggal, dan kenapa dua pergeseran sekaligus membuat salah satu arahnya tidak pasti.',
    [
      p(
        'Awal Februari, Dimas memperhatikan sesuatu yang membingungkan. Harga kopi susu di sekitar kampus naik dari Rp18.000 menjadi Rp20.000, tetapi kedai-kedai tetap menjual sekitar 400 gelas sehari, sama seperti sebelumnya. "Bukankah kalau harga naik orang membeli lebih sedikit?" tanyanya kepada Bu Rina.',
      ),
      p(
        'Bu Rina menyebut dua hal yang terjadi bersamaan. Semester baru dimulai sehingga pembeli bertambah, dan harga susu segar naik sehingga kedai-kedai menawarkan lebih sedikit pada setiap harga. Dua pergeseran sekaligus bisa menghasilkan harga yang naik dengan jumlah yang tetap. Sub-bab ini memberi cara bertahap untuk menguraikan kejadian seperti itu, dan menepati janji di sub-bab 1.5 untuk menggambar kasus Ramadan dan cuaca sebagai pergeseran kurva.',
      ),

      terms(
        {
          term: 'proses empat langkah (four-step process)',
          meaning:
            'Cara OpenStax menganalisis akibat sebuah kejadian pada harga dan jumlah keseimbangan. Gambar model sebelum kejadian, tentukan kurva mana yang terkena, tentukan arah pergeserannya, lalu bandingkan keseimbangan lama dengan yang baru. Contohnya dipakai untuk menganalisis awal semester dan harga susu di sub-bab ini.',
        },
        {
          term: 'keseimbangan baru',
          meaning:
            'Titik potong kurva setelah satu atau dua kurva bergeser, biasanya diberi tanda E1 untuk membedakannya dari keseimbangan awal E0. Contohnya setelah permintaan naik dan penawaran turun bersamaan, keseimbangan pasar kopi susu berpindah dari Rp18.000 dan 400 gelas menjadi Rp20.000 dan 400 gelas.',
        },
        {
          term: 'pergeseran ganda',
          meaning:
            'Keadaan ketika permintaan dan penawaran bergeser pada waktu yang sama. Dalam pergeseran ganda, arah salah satu dari harga atau jumlah selalu bisa ditebak, sedangkan arah yang lain bergantung pada pergeseran mana yang lebih besar. Contohnya Ramadan yang menaikkan permintaan cabai bersamaan dengan cuaca yang menurunkan pasokannya.',
        },
      ),

      h2('1. Empat langkah'),
      p(
        'OpenStax memberi prosedur untuk menganalisis setiap kejadian ekonomi, baik yang memengaruhi permintaan maupun penawaran.',
      ),
      table(
        ['Langkah', 'Yang dilakukan', 'Pertanyaan yang dijawab'],
        [
          [
            '1',
            'Gambar model permintaan dan penawaran sebelum kejadian',
            'Di mana keseimbangan awal?',
          ],
          [
            '2',
            'Tentukan apakah kejadian itu memengaruhi permintaan atau penawaran',
            'Faktor penggeser mana yang berubah?',
          ],
          ['3', 'Tentukan arah pergeseran dan gambar kurva barunya', 'Ke kanan atau ke kiri?'],
          [
            '4',
            'Temukan keseimbangan baru dan bandingkan dengan yang lama',
            'Harga dan jumlah naik atau turun?',
          ],
        ],
        'Diringkas dari OpenStax 3.3.',
      ),
      p(
        'Langkah kedua adalah tempat daftar penggeser dari sub-bab 3.2 dan 3.4 dipakai. Pendapatan, harga barang lain, selera, penduduk, dan harapan menggeser permintaan. Harga input, kondisi alam, teknologi, dan kebijakan pemerintah menggeser penawaran. Kalau yang berubah adalah harga barang itu sendiri, tidak ada kurva yang bergeser di langkah ini.',
      ),

      h2('2. Permintaan saja yang bergeser'),
      p(
        'Langkah 1, keseimbangan awal adalah Rp18.000 dan 400 gelas. Langkah 2, awal semester menambah jumlah pembeli, yaitu faktor penduduk, jadi yang terkena permintaan. Langkah 3, permintaan bergeser ke kanan menjadi `Qd = 1.200 - 40P`. Langkah 4, keseimbangan baru sudah dihitung di Coba sendiri sub-bab 3.5, yaitu Rp19.000 dan 440 gelas.',
      ),
      p(
        'Harga dan jumlah sama-sama naik. Perhatikan bahwa kurva penawaran tidak bergeser sama sekali. Jumlah yang ditawarkan naik dari 400 ke 440 gelas karena harga yang lebih tinggi, yaitu gerak di sepanjang kurva penawaran. Ini persis contoh yang dicatat OpenStax pada kasus salmon di studi kasus nanti, bahwa jumlah keseimbangan bisa naik walaupun salah satu kurvanya tidak bergerak.',
      ),

      h2('3. Penawaran saja yang bergeser'),
      p(
        'Sekarang kejadian yang lain, harga susu segar naik sementara mahasiswa belum kembali. Langkah 2, susu adalah input, jadi yang terkena penawaran. Langkah 3, penawaran bergeser ke kiri menjadi `Qs = 40P - 400`. Langkah 4, keseimbangan baru dihitung dari `1.120 - 40P = 40P - 400`, yaitu `1.520 = 80P`, sehingga `P = 19` dan jumlahnya 1.120 dikurangi 760, yaitu 360 gelas.',
      ),
      p(
        'Harga naik ke Rp19.000, tetapi kali ini jumlahnya turun ke 360 gelas. Dua kejadian yang sama-sama menaikkan harga ke Rp19.000 ternyata punya akibat yang berlawanan pada jumlah. Itulah alasan langkah kedua tidak boleh dilewati. Mengetahui bahwa harga naik saja tidak cukup untuk menebak apa yang terjadi pada jumlah.',
      ),
      table(
        ['Kejadian', 'Pergeseran', 'Harga', 'Jumlah'],
        [
          ['Permintaan naik', 'Kurva permintaan ke kanan', 'Naik', 'Naik'],
          ['Permintaan turun', 'Kurva permintaan ke kiri', 'Turun', 'Turun'],
          ['Penawaran naik', 'Kurva penawaran ke kanan', 'Turun', 'Naik'],
          ['Penawaran turun', 'Kurva penawaran ke kiri', 'Naik', 'Turun'],
        ],
        'Empat pergeseran tunggal dan akibatnya pada keseimbangan.',
      ),

      h2('4. Dua pergeseran sekaligus'),
      p(
        'Kembali ke kebingungan Dimas. Awal semester menggeser permintaan ke kanan, dan harga susu menggeser penawaran ke kiri, pada waktu yang sama. OpenStax menjelaskan cara menanganinya dengan ceteris paribus dari sub-bab 1.5. Lihat akibat setiap kejadian satu per satu, dengan anggapan yang lain tetap, lalu gabungkan hasilnya.',
      ),
      image(
        '/images/ekonomi/dua-pergeseran.png',
        'Empat garis. Permintaan semula D0 dan penawaran semula S0 berpotongan di E0 pada 18 ribu dan 400 gelas. Permintaan baru D1 bergeser ke kanan dan penawaran baru S1 bergeser ke kiri, keduanya digambar putus-putus, dan berpotongan di E1 pada 20 ribu dan 400 gelas, tepat di atas E0.',
        640,
        440,
        'Diagram digambar dengan matplotlib dari keempat persamaan.',
      ),
      code(
        'text',
        `
        permintaan baru    Qd = 1.200 - 40P
        penawaran baru     Qs = 40P - 400

        1.200 - 40P = 40P - 400
        1.600       = 80P
        P           = 20          Q = 1.200 - 40 × 20 = 400 gelas
        `,
        { caption: 'Keseimbangan setelah dua pergeseran. Angkanya ilustrasi.' },
      ),
      p(
        'Kenaikan permintaan sendirian menaikkan harga dan jumlah. Penurunan penawaran sendirian menaikkan harga tetapi menurunkan jumlah. Untuk harga, kedua kejadian mendorong ke arah yang sama, jadi harga pasti naik. Untuk jumlah, keduanya mendorong ke arah berlawanan, jadi hasilnya bergantung pada mana yang lebih kuat. Di contoh ini keduanya sama besar, 80 gelas, sehingga jumlahnya tepat kembali ke 400. Inilah jawaban untuk Dimas.',
      ),
      table(
        ['Pergeseran ganda', 'Harga', 'Jumlah'],
        [
          ['Permintaan naik, penawaran naik', 'Tidak pasti', 'Naik'],
          ['Permintaan naik, penawaran turun', 'Naik', 'Tidak pasti'],
          ['Permintaan turun, penawaran naik', 'Turun', 'Tidak pasti'],
          ['Permintaan turun, penawaran turun', 'Tidak pasti', 'Turun'],
        ],
        'Tidak pasti berarti bergantung pada pergeseran mana yang lebih besar.',
      ),

      h2('5. Pasar nyata bergerak terus'),
      p(
        'OpenStax mengingatkan bahwa di dunia nyata banyak faktor berubah sekaligus. Permintaan mobil bisa naik karena pendapatan dan penduduk bertambah, sekaligus turun karena harga bensin sebagai komplemennya naik. Penawaran mobil bisa naik karena teknologi baru, sekaligus turun karena aturan baru yang mewajibkan alat pengendali polusi yang mahal. Jawaban OpenStax tetap sama, yaitu analisis satu kejadian pada satu waktu, lalu gabungkan.',
      ),
      p(
        'Karena itu, saat membaca berita bahwa harga sebuah barang naik, jangan berhenti di satu penjelasan. Tanyakan apa yang terjadi pada jumlahnya. Kalau harga dan jumlah sama-sama naik, permintaan yang bergeser kemungkinan lebih berperan. Kalau harga naik sementara jumlah turun, penawaran yang bergeser kemungkinan lebih berperan. Pola harga dan jumlah bersama-sama adalah petunjuk tentang kurva mana yang bergerak.',
      ),

      h2('Coba sendiri'),
      p(
        'Saat semester dimulai, panen kopi di daerah pemasok juga sedang melimpah, sehingga penawaran bergeser ke kanan menjadi `Qs = 40P - 240`, sementara permintaan menjadi `Qd = 1.200 - 40P`. Tebak dulu arah harga dan jumlah dengan tabel pergeseran ganda, lalu hitung keseimbangan barunya.',
      ),
      code(
        'text',
        `
        tebakan dari tabel     permintaan naik, penawaran naik
                               harga tidak pasti, jumlah naik

        1.200 - 40P = 40P - 240
        1.440       = 80P
        P           = 18          Q = 1.200 - 40 × 18 = 480 gelas
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Jumlah naik dari 400 ke 480 gelas, sesuai tebakan. Harga tetap Rp18.000, karena kedua pergeseran sama besar dan saling meniadakan pengaruhnya pada harga. Seseorang yang hanya melihat harga akan mengira pasar ini tidak berubah sama sekali, padahal kedua kurvanya bergeser.',
      ),

      h2('Rangkuman'),
      ul(
        'Proses empat langkah adalah gambar keseimbangan awal, tentukan kurva yang terkena, tentukan arah pergeseran, lalu bandingkan keseimbangan lama dan baru.',
        'Permintaan naik menaikkan harga dan jumlah. Penawaran turun menaikkan harga tetapi menurunkan jumlah.',
        'Saat satu kurva bergeser, jumlah di kurva yang lain berubah karena gerak di sepanjang kurva itu, bukan karena kurvanya bergeser.',
        'Dalam pergeseran ganda, arah salah satu dari harga atau jumlah pasti, sedangkan yang lain bergantung pada pergeseran mana yang lebih besar.',
        'Pasar nyata dianalisis satu kejadian pada satu waktu, lalu hasilnya digabungkan.',
        'Pola harga dan jumlah bersama-sama memberi petunjuk tentang kurva mana yang bergerak.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'OpenStax memakai sebuah skenario internasional untuk memperlihatkan satu pergeseran yang bersih. Misalkan pada musim panas 2015, cuaca di lepas pantai California sangat baik untuk menangkap salmon. Hujan lebat membuat air sungai tinggi sehingga salmon berkembang biak, suhu laut yang sedikit lebih dingin menyuburkan plankton, dan laut tenang selama musim tangkap. Cuaca yang baik adalah faktor kondisi alam yang menggeser penawaran salmon ke kanan. Dalam tabel skenario OpenStax, harga keseimbangan turun dari 3,25 dolar menjadi 2,50 dolar per pon, dan jumlahnya naik dari 250.000 menjadi 550.000 ekor. OpenStax mencatat bahwa jumlah yang diminta naik walaupun kurva permintaan tidak bergerak. Angka-angka itu bagian dari skenario latihan, bukan data penangkapan sungguhan.',
      ),
      p(
        'Kasus Indonesia memperlihatkan pergeseran ganda, dan inilah janji sub-bab 1.5. Siaran pers Bank Indonesia 2 Maret 2026 menyebut bahwa inflasi kelompok volatile food Februari 2026, sebesar 2,50 persen dibanding bulan sebelumnya, disumbang antara lain oleh daging ayam ras, cabai rawit, dan cabai merah seiring dengan peningkatan permintaan pada periode Ramadan dan penurunan pasokan akibat gangguan cuaca.',
      ),
      table(
        ['Langkah', 'Untuk cabai pada Februari 2026'],
        [
          [
            '1',
            'Mulai dari keseimbangan Januari, sesudah panen menurunkan harga seperti di studi kasus sub-bab 3.5',
          ],
          ['2', 'Ramadan memengaruhi permintaan. Gangguan cuaca memengaruhi penawaran'],
          ['3', 'Permintaan bergeser ke kanan, penawaran bergeser ke kiri'],
          [
            '4',
            'Harga pasti naik. Jumlah tidak pasti, bergantung pada pergeseran mana yang lebih besar',
          ],
        ],
        'Empat langkah OpenStax diterapkan pada siaran pers Bank Indonesia 2 Maret 2026.',
      ),
      p(
        'Kesimpulan langkah 4 cocok dengan yang tercatat, yaitu harga naik. Siaran pers itu tidak memuat data jumlah cabai yang dibeli, dan tabel pergeseran ganda menjelaskan kenapa data jumlah itu diperlukan untuk mengetahui pergeseran mana yang lebih kuat. Tanpa data jumlah, ekonom hanya bisa menyimpulkan arah harga dengan yakin. Ini contoh nyata batas yang dibahas di sub-bab 1.5, bahwa dua penyebab yang terjadi bersamaan tidak bisa dipisahkan hanya dari satu angka.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Perubahan harga sering dibaca seolah-olah hanya punya satu penyebab dan satu akibat.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Harga naik, jadi pasti orang membeli lebih sedikit"',
            'Itu yang dikatakan hukum permintaan',
            'Kalau harga naik karena permintaan bergeser ke kanan, jumlah yang dibeli justru naik',
          ],
          [
            '"Harga tidak berubah, berarti pasarnya tidak berubah"',
            'Harga adalah angka yang paling terlihat',
            'Dua pergeseran bisa saling meniadakan pengaruhnya pada harga, seperti jumlah yang naik ke 480 gelas dengan harga tetap',
          ],
          [
            '"Kenaikan harga pangan pasti karena pasokan kurang"',
            'Pasokan yang terganggu sering diberitakan',
            'Permintaan musiman seperti Ramadan dan Idulfitri juga menaikkan harga, kadang bersamaan dengan pasokan',
          ],
        ],
      ),
      p(
        'Baris pertama adalah kebingungan Dimas di pembuka. Hukum permintaan berbicara tentang gerak di sepanjang satu kurva permintaan, dengan anggapan hal lain tetap. Saat permintaan sendiri bergeser, harga dan jumlah bisa naik bersama tanpa melanggar hukum itu sama sekali. Membedakan gerak di sepanjang kurva dari pergeseran kurva, yang dilatih sejak sub-bab 3.2, adalah kunci untuk tidak tertipu pola ini.',
      ),
      callout(
        'tip',
        'Lihat harga dan jumlah bersamaan',
        'Satu angka harga hampir tidak pernah cukup untuk menjelaskan apa yang terjadi di pasar. Cari juga data jumlahnya, lalu cocokkan polanya dengan tabel pergeseran tunggal dan ganda.',
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan dalam empat langkah biasanya terjadi di langkah kedua.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menggeser kedua kurva untuk satu kejadian',
            'Kejadiannya terasa memengaruhi pembeli dan penjual sekaligus',
            'Satu kejadian biasanya menggeser satu kurva. Kurva lainnya hanya dilalui, dan menggesernya membuat akibat dihitung dua kali',
          ],
          [
            'Menggeser kurva penawaran karena harga naik setelah permintaan bergeser',
            'Penjual memang menawarkan lebih banyak',
            'Itu gerak di sepanjang kurva penawaran, bukan pergeseran',
          ],
          [
            'Menyimpulkan arah jumlah dalam pergeseran ganda tanpa tahu besarnya',
            'Tabel tunggal terasa bisa dijumlahkan',
            'Untuk satu dari harga atau jumlah, arahnya tidak pasti sampai besar kedua pergeseran diketahui',
          ],
          [
            'Melewati langkah 1',
            'Keseimbangan awal terasa tidak penting',
            'Tanpa titik awal, tidak ada yang bisa dibandingkan di langkah 4',
          ],
        ],
      ),
      p(
        'Baris kedua adalah kesalahan yang paling halus. Setelah permintaan kopi susu naik, kedai-kedai memang menjual lebih banyak, dan godaannya adalah menggambar kurva penawaran bergeser ke kanan. Padahal biaya kedai tidak berubah. Mereka menawarkan lebih banyak karena harga naik, dan itu sudah tergambar sebagai titik yang lebih tinggi di kurva penawaran yang sama. Pertanyaan di langkah 2, "faktor penggeser mana yang berubah", melindungimu dari kesalahan ini.',
      ),
      callout(
        'tip',
        'Satu kejadian, satu kurva',
        'Sebelum menggeser kurva, sebutkan faktor penggesernya dengan namanya. Kalau tidak ada faktor penggeser yang bisa disebut, kurva itu tidak bergeser.',
      ),

      references(
        {
          label: '3.3 Changes in Equilibrium Price and Quantity: The Four-Step Process',
          href: 'https://openstax.org/books/principles-economics-3e/pages/3-3-changes-in-equilibrium-price-and-quantity-the-four-step-process',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Proses empat langkah, contoh salmon, dan pergeseran yang terjadi bersamaan',
        },
        {
          label: 'Inflasi IHK Februari 2026 Tetap Terkendali',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_285326.aspx',
          source: 'Bank Indonesia',
          note: 'Permintaan Ramadan dan pasokan yang turun karena cuaca pada Februari 2026',
        },
      ),
    ],
  ),
  written(
    'praktik-pasar-beras',
    'Praktik: Membaca Pasar Beras',
    12,
    'Latihan menyeluruh Bab 3. Memakai data resmi produksi dan harga beras, membangun model pasar beras ilustrasi, lalu menerapkan empat langkah pada panen raya, Idulfitri, dan keduanya sekaligus, beserta batas modelnya.',
    [
      p(
        'Bu Rina berencana menambah menu nasi di cabang Bandung, dan beras akan menjadi salah satu bahan terbesarnya. Ia ingin tahu apa yang mungkin terjadi pada harga beras dalam setahun ke depan. Di berita ia membaca bahwa produksi beras naik, di siaran pers lain ia membaca bahwa beras ikut mendorong inflasi saat Idulfitri. Dua kabar itu tampak bertentangan.',
      ),
      p(
        'Sub-bab ini adalah latihan memakai seluruh isi Bab 3 sekaligus. Kamu akan mengumpulkan data resmi, membangun model sederhana, menerapkan empat langkah pada beberapa kejadian, lalu menimbang apa yang tidak bisa dijawab model itu. Hitungannya memakai pasar beras rekaan, tetapi kejadiannya diambil dari rilis resmi.',
      ),

      terms(
        {
          term: 'panen raya',
          meaning:
            'Masa ketika sebagian besar petani di sebuah wilayah memanen padi pada waktu yang hampir bersamaan, sehingga pasokan gabah dan beras melonjak. Dalam model bab ini, panen raya adalah faktor kondisi alam dan musim yang menggeser penawaran ke kanan.',
        },
        {
          term: 'harga di penggilingan',
          meaning:
            'Harga beras di tingkat penggilingan padi, yaitu sebelum sampai ke pedagang besar dan pengecer. BPS melaporkannya dalam rilis Nilai Tukar Petani, dipisah untuk beras premium dan medium. Harga ini berbeda dari harga yang dibayar pembeli di warung, sehingga keduanya tidak boleh dibandingkan langsung.',
        },
        {
          term: 'model ilustrasi',
          meaning:
            'Persamaan permintaan dan penawaran rekaan yang dibuat untuk latihan, bukan hasil perkiraan dari data. Contohnya `Qd = 2.400 - 100P` untuk pasar beras sebuah kabupaten di sub-bab ini. Model ilustrasi berguna untuk melatih arah dan cara berpikir, tetapi angkanya tidak boleh dikutip sebagai fakta.',
        },
      ),

      h2('1. Kumpulkan data resmi lebih dulu'),
      p(
        'Sebelum membangun model, kumpulkan apa yang diketahui dari sumber resmi. Tiga rilis memberi gambaran awal.',
      ),
      table(
        ['Sumber', 'Yang dicatat'],
        [
          [
            'BPS, 2 Februari 2026',
            'Produksi beras untuk konsumsi pada 2025 sebanyak 34,69 juta ton, naik 4,07 juta ton atau 13,29 persen dari 30,62 juta ton pada 2024',
          ],
          [
            'Bank Indonesia, 1 April 2026',
            'Inflasi volatile food Maret 2026 disumbang terutama oleh daging ayam ras, beras, dan telur ayam ras seiring peningkatan permintaan selama periode HBKN Idulfitri',
          ],
          [
            'BPS, 2 November 2026',
            'Rata-rata harga beras medium di penggilingan Oktober 2026 sebesar Rp14.067 per kg, naik 0,35 persen dari bulan sebelumnya',
          ],
        ],
        'Data resmi yang dipakai di praktik ini.',
      ),
      p(
        'Dua kabar yang membingungkan Bu Rina ternyata tidak bertentangan. Yang pertama tentang penawaran, yaitu produksi setahun penuh. Yang kedua tentang permintaan di satu bulan tertentu. Keduanya bisa benar bersamaan, karena penawaran dan permintaan bergeser oleh faktor yang berbeda dan pada waktu yang berbeda.',
      ),

      h2('2. Bangun model ilustrasi'),
      p(
        'Untuk berlatih, bayangkan pasar beras di sebuah kabupaten, dengan harga dalam ribu rupiah per kg dan jumlah dalam ton per bulan. Permintaannya `Qd = 2.400 - 100P` dan penawarannya `Qs = 100P - 400`. Angkanya dipilih supaya harga keseimbangannya dekat dengan harga beras medium di penggilingan Oktober 2026, tetapi kedua kurvanya rekaan.',
      ),
      code(
        'text',
        `
        langkah 1, keseimbangan awal
          2.400 - 100P = 100P - 400
          2.800        = 200P
          P            = 14          Q = 2.400 - 100 × 14 = 1.000 ton per bulan
        `,
        { caption: 'Keseimbangan awal model pasar beras. Angkanya ilustrasi.' },
      ),

      h2('3. Kejadian pertama, panen raya'),
      p(
        'Langkah 2, panen raya adalah faktor kondisi alam dan musim, jadi yang terkena penawaran. Langkah 3, penawaran bergeser ke kanan. Misalkan pada setiap harga ada tambahan 200 ton, sehingga penawaran menjadi `Qs = 100P - 200`. Langkah 4, hitung keseimbangan baru.',
      ),
      code(
        'text',
        `
        2.400 - 100P = 100P - 200
        2.600        = 200P
        P            = 13          Q = 2.400 - 100 × 13 = 1.100 ton

        perubahan harga     14 menjadi 13       turun 1 ribu    = turun 7,14%
        perubahan jumlah    1.000 menjadi 1.100 naik 100 ton    = naik 10%
        `,
        { caption: 'Keseimbangan setelah panen raya. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/pasar-beras.png',
        'Garis permintaan biru menurun, garis penawaran oranye sebelum panen raya, dan garis penawaran oranye putus-putus saat panen raya yang bergeser ke kanan. Keseimbangan berpindah dari E0 pada 14 ribu dan 1.000 ton ke E1 pada 13 ribu dan 1.100 ton.',
        640,
        440,
        'Diagram digambar dengan matplotlib dari persamaan model pasar beras.',
      ),
      p(
        'Hasilnya sesuai tabel pergeseran tunggal di sub-bab 3.6. Penawaran naik membuat harga turun dan jumlah naik. Perhatikan bahwa harga turun 7,14 persen sedangkan jumlah naik 10 persen. Perbandingan kedua persentase itu bergantung pada kemiringan kurva, dan Bab 4 tentang elastisitas membahas kenapa hal itu sangat penting bagi pendapatan petani.',
      ),

      h2('4. Kejadian kedua, permintaan Idulfitri'),
      p(
        'Sekarang kembali ke penawaran awal, lalu tambahkan permintaan Idulfitri seperti yang dicatat Bank Indonesia. Langkah 2, kebutuhan musiman menggeser permintaan. Langkah 3, misalkan pada setiap harga ada tambahan 100 ton yang diminta, sehingga permintaan menjadi `Qd = 2.500 - 100P`.',
      ),
      code(
        'text',
        `
        2.500 - 100P = 100P - 400
        2.900        = 200P
        P            = 14,5        Q = 2.500 - 100 × 14,5 = 1.050 ton

        perubahan harga     14 menjadi 14,5     naik 0,5 ribu   = naik 3,57%
        perubahan jumlah    1.000 menjadi 1.050 naik 50 ton     = naik 5%
        `,
        { caption: 'Keseimbangan setelah permintaan Idulfitri. Angkanya ilustrasi.' },
      ),
      p(
        'Harga dan jumlah sama-sama naik, sesuai tabel untuk permintaan yang naik. Inilah mekanisme di balik kalimat Bank Indonesia bahwa beras ikut menyumbang inflasi seiring peningkatan permintaan selama Idulfitri.',
      ),

      h2('5. Kejadian ketiga, keduanya sekaligus'),
      p(
        'Di dunia nyata, Idulfitri bisa jatuh dekat dengan masa panen. Gabungkan kedua pergeseran, permintaan `Qd = 2.500 - 100P` dan penawaran `Qs = 100P - 200`.',
      ),
      code(
        'text',
        `
        2.500 - 100P = 100P - 200
        2.700        = 200P
        P            = 13,5        Q = 2.500 - 100 × 13,5 = 1.150 ton
        `,
        { caption: 'Keseimbangan setelah dua pergeseran. Angkanya ilustrasi.' },
      ),
      p(
        'Menurut tabel pergeseran ganda, permintaan naik dan penawaran naik membuat jumlah pasti naik, sedangkan harga tidak pasti. Di model ini harga turun ke Rp13.500, karena pergeseran penawaran, 200 ton, lebih besar daripada pergeseran permintaan, 100 ton. Kalau Idulfitri menambah permintaan lebih besar daripada tambahan panen, harganya bisa naik. Dengan kata lain, kabar "produksi naik" dan kabar "beras ikut mendorong inflasi" bisa sama-sama benar, tergantung waktu dan besarnya masing-masing pergeseran.',
      ),

      h2('6. Yang tidak ada di model'),
      p(
        'Model sederhana ini sengaja meninggalkan banyak hal, dan sub-bab 1.5 mengajarkan untuk menyebut batasnya secara terbuka.',
      ),
      table(
        ['Yang ditinggalkan', 'Kenapa penting', 'Dibahas di'],
        [
          [
            'Kebijakan harga beras dari pemerintah',
            'Harga bisa dijaga agar tidak terlalu rendah bagi petani atau terlalu tinggi bagi pembeli',
            'Bab 5',
          ],
          [
            'Penyimpanan dan cadangan',
            'Beras dari masa panen bisa disimpan untuk bulan-bulan sepi',
            'Kategori Mikroekonomi',
          ],
          [
            'Impor dan ekspor',
            'Pasokan tidak hanya datang dari panen dalam negeri',
            'Sub-bab 2.4 dan kategori Makroekonomi',
          ],
          [
            'Perbedaan mutu',
            'BPS memisahkan beras premium dan medium dengan harga berbeda',
            'Kategori Mikroekonomi',
          ],
          [
            'Kepekaan pembeli dan penjual',
            'Menentukan seberapa besar harga dan jumlah berubah',
            'Bab 4',
          ],
        ],
        'Batas model pasar beras ilustrasi.',
      ),
      p(
        'Daftar ini tidak membuat modelnya tidak berguna. Model ini tetap memberi arah yang benar untuk setiap kejadian. Yang tidak bisa diberikannya adalah angka pasti untuk Indonesia, dan angka itu memang tidak boleh dikutip dari model rekaan.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan sebuah kabupaten mengalami gagal panen karena kekeringan, sehingga penawaran bergeser ke kiri menjadi `Qs = 100P - 600`, sementara permintaan tetap `Qd = 2.400 - 100P`. Tebak arah harga dan jumlah dengan tabel pergeseran tunggal, lalu hitung keseimbangan barunya.',
      ),
      code(
        'text',
        `
        tebakan     penawaran turun, harga naik, jumlah turun

        2.400 - 100P = 100P - 600
        3.000        = 200P
        P            = 15          Q = 2.400 - 100 × 15 = 900 ton
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Harga naik dari Rp14.000 ke Rp15.000 dan jumlah turun dari 1.000 ke 900 ton, sesuai tebakan. Kekeringan adalah faktor kondisi alam, persis seperti kekeringan di Dataran Manchuria pada 2014 yang menjadi contoh OpenStax di sub-bab 3.4.',
      ),

      h2('Rangkuman'),
      ul(
        'Mulai dari data resmi, lalu pisahkan kabar tentang penawaran dari kabar tentang permintaan.',
        'Model ilustrasi berguna untuk melatih arah, tetapi angkanya tidak boleh dikutip sebagai fakta.',
        'Panen raya menggeser penawaran ke kanan, sehingga harga turun dan jumlah naik.',
        'Permintaan musiman seperti Idulfitri menggeser permintaan ke kanan, sehingga harga dan jumlah naik.',
        'Saat keduanya terjadi bersamaan, jumlah pasti naik sedangkan arah harga bergantung pada pergeseran yang lebih besar.',
        'Sebut batas model secara terbuka, termasuk kebijakan pemerintah, penyimpanan, impor, mutu, dan kepekaan pembeli.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Data BPS memperlihatkan bahwa produksi padi tidak selalu naik. Daftar rilis yang menyertai rilis 2 Februari 2026 mencatat produksi padi 2023 sebesar 53,98 juta ton GKG, 2024 sebesar 53,14 juta ton GKG, dan 2025 sebesar 60,21 juta ton GKG. Produksi sempat sedikit turun dari 2023 ke 2024, lalu naik 13,29 persen dari 2024 ke 2025.',
      ),
      table(
        ['Tahun', 'Produksi padi', 'Luas panen'],
        [
          ['2023', '53,98 juta ton GKG', '10,21 juta hektare'],
          ['2024', '53,14 juta ton GKG', '10,05 juta hektare'],
          ['2025', '60,21 juta ton GKG', '11,32 juta hektare'],
        ],
        'BPS, rilis luas panen dan produksi padi 2023, 2024, dan 2025.',
      ),
      p(
        'Dengan empat langkah, kenaikan luas panen 2025 dibaca sebagai pergeseran penawaran ke kanan, yang ceteris paribus menekan harga dan menaikkan jumlah. Tetapi kata ceteris paribus di sini penting. Pada tahun yang sama, permintaan juga bisa berubah, misalnya karena musim hari raya seperti yang dicatat Bank Indonesia, dan pemerintah juga punya kebijakan harga beras yang dibahas di Bab 5. Karena itu kenaikan produksi 13,29 persen tidak bisa langsung diterjemahkan menjadi penurunan harga sekian persen.',
      ),
      p(
        'Data harga di penggilingan Oktober 2026 memperlihatkan beras medium Rp14.067 per kg, hanya naik 0,35 persen dari bulan sebelumnya. Satu angka bulanan ini tidak cukup untuk menilai pengaruh panen setahun penuh. Untuk menilainya dengan jujur, kamu butuh deret harga beberapa tahun, data jumlah yang dibeli, dan catatan tentang kebijakan yang berlaku. Mengumpulkan data seperti itu dan menghitung hubungannya adalah pekerjaan yang diajarkan jalur Data Science, sedangkan bab ini memberi kerangka berpikirnya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pasar beras sering dibicarakan dengan kesimpulan yang terlalu cepat.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Produksi beras naik, jadi harga beras pasti turun"',
            'Itu yang diramalkan pergeseran penawaran ke kanan',
            'Ramalan itu berlaku ceteris paribus. Permintaan dan kebijakan bisa berubah pada waktu yang sama',
          ],
          [
            '"Harga beras naik berarti petani pasti untung"',
            'Petani menjual beras atau gabah',
            'Untung tidaknya bergantung juga pada biaya yang dibayar petani, yang diukur BPS lewat Nilai Tukar Petani',
          ],
          [
            '"Panen raya selalu kabar baik bagi petani"',
            'Panen yang banyak terdengar seperti penghasilan yang banyak',
            'Panen raya menurunkan harga. Apakah penghasilan petani naik atau turun bergantung pada kepekaan pembeli, dibahas di Bab 4',
          ],
        ],
      ),
      p(
        'Baris ketiga adalah salah satu teka-teki tertua dalam ekonomi pertanian, dan model di bagian 3 sudah memberi petunjuknya. Saat panen raya, jumlah yang terjual naik 10 persen tetapi harga turun 7,14 persen. Penghasilan petani di model itu adalah harga dikalikan jumlah, yaitu Rp14.000 kali 1.000 ton sebelum panen raya dan Rp13.000 kali 1.100 ton sesudahnya. Kamu akan menghitung dan menjelaskan teka-teki ini secara tuntas di Bab 4.',
      ),
      callout(
        'tip',
        'Kalimat yang lebih aman',
        'Daripada "produksi naik sehingga harga pasti turun", tulis "produksi naik mendorong harga turun, ceteris paribus". Kalimat kedua tetap benar walaupun harga akhirnya naik karena faktor lain.',
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan saat membaca data beras biasanya terjadi pada satuan dan pada harga yang dibandingkan.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan produksi GKG dengan konsumsi beras',
            'Keduanya sama-sama angka padi dalam juta ton',
            'GKG adalah gabah, bukan beras. BPS melaporkan 60,21 juta ton GKG dan 34,69 juta ton beras untuk panen 2025 yang sama',
          ],
          [
            'Membandingkan harga di penggilingan dengan harga di warung',
            'Keduanya sama-sama harga beras per kg',
            'Harga di penggilingan belum termasuk biaya angkut dan keuntungan pedagang, jadi biasanya lebih rendah daripada harga eceran',
          ],
          [
            'Mengutip angka model ilustrasi sebagai fakta',
            'Angkanya terlihat masuk akal dan dekat dengan data',
            'Model ilustrasi hanya untuk latihan arah. Rp13.500 di bagian 5 bukan ramalan harga beras',
          ],
          [
            'Mencampur inflasi bulanan dan tahunan',
            'Keduanya sama-sama persen',
            'Kenaikan 0,35 persen harga beras medium adalah perubahan dari bulan sebelumnya, bukan dari setahun sebelumnya',
          ],
        ],
      ),
      p(
        'Baris pertama paling sering menimbulkan kesimpulan keliru tentang cukup tidaknya beras. Kalau 60,21 juta ton GKG dibandingkan dengan kebutuhan beras penduduk, hasilnya tampak jauh berlebih, padahal sebagian berat gabah hilang saat digiling. BPS sendiri menghitung angka beras untuk konsumsi secara terpisah. Saat membandingkan, pastikan kedua angka memakai bentuk yang sama.',
      ),
      callout(
        'tip',
        'Satu bentuk, satu tingkat, satu periode',
        'Sebelum membandingkan dua angka beras, pastikan keduanya memakai bentuk yang sama (gabah atau beras), tingkat pasar yang sama (penggilingan atau eceran), dan periode yang sama (bulanan atau tahunan).',
      ),

      references(
        {
          label: '3.3 Changes in Equilibrium Price and Quantity: The Four-Step Process',
          href: 'https://openstax.org/books/principles-economics-3e/pages/3-3-changes-in-equilibrium-price-and-quantity-the-four-step-process',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Empat langkah yang dipakai di seluruh praktik ini',
        },
        {
          label:
            'Luas panen padi pada tahun 2025 mencapai sekitar 11,32 juta hektare dengan produksi padi sebanyak 60,21 juta ton gabah kering giling (GKG)',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/02/2545/luas-panen-padi-pada-tahun-2025-mencapai-sekitar-11-32-juta-hektare-dengan-produksi-padi-sebanyak-60-21-juta-ton-gabah-kering-giling--gkg-.html',
          source: 'Badan Pusat Statistik',
          note: 'Produksi padi dan beras 2023 sampai 2025',
        },
        {
          label: 'Nilai Tukar Petani (NTP) Oktober 2026 sebesar 132,60 atau naik 1,13 persen.',
          href: 'https://www.bps.go.id/id/pressrelease/2026/11/02/171130/nilai-tukar-petani--ntp--oktober-2026-sebesar-132-60-atau-naik-1-13-persen-.html',
          source: 'Badan Pusat Statistik',
          note: 'Harga beras premium dan medium di penggilingan Oktober 2026',
        },
        {
          label: 'Inflasi IHK Maret 2026 Tetap Terjaga',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_286926.aspx',
          source: 'Bank Indonesia',
          note: 'Beras ikut menyumbang inflasi volatile food selama periode HBKN Idulfitri',
        },
      ),
    ],
  ),
];
