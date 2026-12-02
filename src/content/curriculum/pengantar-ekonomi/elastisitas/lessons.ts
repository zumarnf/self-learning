import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Pengantar Ekonomi — Chapter 4, five lessons.
 *
 * Elasticity: price elasticity of demand with the midpoint method, its link to total revenue and
 * the harvest puzzle promised in 3.7, price elasticity of supply and the role of time, income and
 * cross-price elasticity, and tax incidence, which answers the question about cigarette excise left
 * open in 1.4 and 3.4. The kopi susu market from Chapter 3 (Qd = 1.120 - 40P, Qs = 40P - 320) runs
 * through every lesson, so each number can be recomputed.
 *
 * Definitions and the midpoint method follow OpenStax Principles of Economics 3e, sections 5.1 and
 * 5.2. Sections 5.3 and 5.4 are listed as further reading only. Real figures come from the World
 * Bank's April 2019 policy note on tobacco taxation (cigarette elasticities for Indonesia), BPS
 * tables of household expenditure by expenditure group for 2025, the BPS release on 2025 paddy
 * production with its monthly table, UU 39/2007 on excise, and PMK 191/PMK.010/2022. Diagrams are
 * drawn by plans/jalur-ekonomi/alat/grafik.py (ADR-0012), and every computed number is recomputed by
 * plans/jalur-ekonomi/hitung/bab4.py.
 */
export const lessons: LessonDraft[] = [
  written(
    'elastisitas-harga-permintaan',
    'Elastisitas Harga Permintaan',
    17,
    'Cara mengukur seberapa peka pembeli terhadap harga dengan metode titik tengah, arti elastis, inelastis, dan uniter, kenapa elastisitas berubah di sepanjang garis lurus, dan angka elastisitas rokok di Indonesia menurut catatan Bank Dunia.',
    [
      p(
        'Harga susu segar naik lagi, dan para pemilik kedai di sekitar kampus Bogor mulai berhitung. Bu Rina mendengar kabar bahwa hampir semua kedai akan menaikkan harga kopi susu dari Rp18.000 ke Rp20.000. Dimas, yang masih ingat persamaan permintaan dari Bab 3, langsung menghitung. Pada Rp18.000 mahasiswa membeli 400 gelas sehari, pada Rp20.000 hanya 320 gelas. Jumlah yang diminta turun 80 gelas.',
      ),
      p(
        '"Delapan puluh gelas itu banyak atau sedikit?" tanya Bu Rina. Dimas terdiam, karena persamaan yang sama juga memberi angka 80 di tempat lain. Seandainya kopi susu jauh lebih murah dan harganya naik dari Rp8.000 ke Rp10.000, jumlah yang diminta turun dari 800 ke 720 gelas, juga 80 gelas. Selisihnya sama, tetapi rasanya tidak sama. Kehilangan 80 dari 400 pembeli jauh lebih terasa daripada kehilangan 80 dari 800 pembeli. Sub-bab ini memberi alat untuk mengukur perbedaan itu, yaitu elastisitas.',
      ),
      callout(
        'info',
        'Pasar yang sama dengan Bab 3',
        'Seluruh bab ini memakai pasar ilustrasi kopi susu dari Bab 3, dengan permintaan `Qd = 1.120 - 40P` dan penawaran `Qs = 40P - 320`. Harga ditulis dalam ribu rupiah per gelas dan jumlah dalam gelas per hari. Angkanya rekaan. Angka rokok, beras, dan belanja rumah tangga di bab ini berasal dari Bank Dunia dan BPS.',
      ),

      terms(
        {
          term: 'elastisitas (elasticity)',
          meaning:
            'Ukuran seberapa besar satu hal berubah, dalam persen, saat hal lain berubah satu persen. Bayangkan dua karet gelang. Karet yang lentur mulur jauh walaupun ditarik pelan, karet yang kaku hampir tidak berubah. Pembeli yang peka harga mirip karet yang lentur. Contohnya elastisitas 2 berarti setiap kenaikan harga 1 persen diikuti penurunan jumlah sekitar 2 persen.',
        },
        {
          term: 'elastisitas harga permintaan (price elasticity of demand)',
          meaning:
            'Persen perubahan jumlah yang diminta dibagi persen perubahan harga, menurut OpenStax 5.1. Contohnya saat harga kopi susu naik dari Rp18.000 ke Rp20.000, jumlah yang diminta turun 22,22 persen sedangkan harga naik 10,53 persen, sehingga elastisitasnya 2,11.',
        },
        {
          term: 'metode titik tengah (midpoint method)',
          meaning:
            'Cara menghitung persen perubahan dengan rata-rata nilai awal dan nilai akhir sebagai pembagi, bukan nilai awalnya saja. OpenStax 5.1 memakai cara ini karena hasilnya sama, entah harga naik atau turun. Contohnya rata-rata 400 dan 320 gelas adalah 360 gelas, jadi perubahan 80 gelas dihitung sebagai 80 dibagi 360.',
        },
        {
          term: 'elastis (elastic)',
          meaning:
            'Elastisitas lebih dari 1. Jumlah berubah dalam persen yang lebih besar daripada persen perubahan harga. Contohnya ruas Rp18.000 ke Rp20.000 dengan elastisitas 2,11.',
        },
        {
          term: 'inelastis (inelastic)',
          meaning:
            'Elastisitas kurang dari 1. Jumlah tetap berubah, tetapi dalam persen yang lebih kecil daripada persen perubahan harga. Contohnya ruas Rp8.000 ke Rp10.000 dengan elastisitas 0,47, atau rokok kretek di Indonesia dengan elastisitas sekitar 0,52 menurut catatan Bank Dunia.',
        },
        {
          term: 'elastis uniter (unitary elasticity)',
          meaning:
            'Elastisitas tepat 1, sehingga persen perubahan jumlah sama dengan persen perubahan harga. Contohnya ruas Rp13.000 ke Rp15.000, saat harga dan jumlah sama-sama berubah 14,29 persen.',
        },
        {
          term: 'nilai mutlak (absolute value)',
          meaning:
            'Angka tanpa tanda minusnya. Elastisitas harga permintaan selalu negatif, karena harga dan jumlah bergerak berlawanan arah, sehingga OpenStax melaporkannya sebagai nilai mutlak. Contohnya hasil hitungan minus 2,11 ditulis 2,11.',
        },
      ),

      h2('1. Kenapa selisih gelas belum cukup'),
      p(
        'Masalah Dimas punya dua lapis. Lapis pertama sudah terlihat di pembuka. Perubahan 80 gelas dari 400 gelas adalah seperlima, sedangkan 80 gelas dari 800 gelas hanya sepersepuluh. Angka mentah tidak menceritakan seberapa besar perubahan itu dibanding keadaan semula.',
      ),
      p(
        'Lapis kedua lebih halus. Harga diukur dalam rupiah, jumlah diukur dalam gelas. Membagi gelas dengan rupiah menghasilkan satuan aneh, gelas per ribu rupiah, yang tidak bisa dibandingkan dengan angka serupa untuk beras atau bensin karena satuannya berbeda. Persen menyelesaikan kedua lapis sekaligus. Persen perubahan tidak bersatuan, sehingga perbandingan dua persen juga tidak bersatuan, dan elastisitas kopi susu, beras, serta rokok bisa dibandingkan langsung.',
      ),
      p(
        'OpenStax 5.1 mendefinisikan elastisitas harga permintaan sebagai persen perubahan jumlah yang diminta dibagi persen perubahan harga. Karena tidak bersatuan, angkanya juga tidak berubah kalau harga ditulis dalam rupiah penuh. Kenaikan dari 18 ke 20 ribu dan kenaikan dari Rp18.000 ke Rp20.000 adalah kenaikan yang sama dalam persen.',
      ),

      h2('2. Rumus dan metode titik tengah'),
      p(
        'Cara paling sederhana menghitung persen perubahan adalah membagi selisih dengan nilai awal. Masalahnya, nilai awal bergantung pada arah perubahan. Lihat apa yang terjadi kalau ruas yang sama dihitung dua kali, sekali saat harga naik dan sekali saat harga turun.',
      ),
      code(
        'text',
        `
        harga naik dari 18 ke 20, pembagi nilai awal
          perubahan jumlah   (320 - 400) / 400 × 100 = -20,00 persen
          perubahan harga    (20 - 18) / 18 × 100    =  11,11 persen
          elastisitas        20,00 / 11,11           =   1,80

        harga turun dari 20 ke 18, pembagi nilai awal
          perubahan jumlah   (400 - 320) / 320 × 100 =  25,00 persen
          perubahan harga    (18 - 20) / 20 × 100    = -10,00 persen
          elastisitas        25,00 / 10,00           =   2,50
        `,
        {
          caption:
            'Ruas yang sama memberi dua jawaban bila pembaginya nilai awal. Angkanya ilustrasi.',
        },
      ),
      p(
        'Ruas yang sama, Rp18.000 dan Rp20.000, menghasilkan 1,80 atau 2,50 bergantung arahnya. Itu tidak masuk akal, karena kepekaan pembeli di antara dua harga itu seharusnya satu angka. Metode titik tengah menyelesaikannya dengan memakai rata-rata kedua nilai sebagai pembagi. Rumusnya, seperti di OpenStax 5.1, adalah berikut.',
      ),
      code(
        'text',
        `
        persen perubahan jumlah = (Q2 - Q1) / ((Q2 + Q1) / 2) × 100
        persen perubahan harga  = (P2 - P1) / ((P2 + P1) / 2) × 100
        elastisitas             = persen perubahan jumlah / persen perubahan harga
        `,
        {
          caption:
            'Metode titik tengah. Q adalah jumlah, P adalah harga, angka 1 untuk keadaan awal dan angka 2 untuk keadaan akhir.',
        },
      ),
      p('Untuk kenaikan dari Rp18.000 ke Rp20.000 hitungannya seperti ini.'),
      code(
        'text',
        `
        rata-rata jumlah   (400 + 320) / 2 = 360 gelas
        rata-rata harga    (18 + 20) / 2   = 19 ribu rupiah

        perubahan jumlah   (320 - 400) / 360 × 100 = -22,22 persen
        perubahan harga    (20 - 18) / 19 × 100    =  10,53 persen
        elastisitas        -22,22 / 10,53          =  -2,11, ditulis 2,11
        `,
        {
          caption:
            'Elastisitas harga permintaan kopi susu antara Rp18.000 dan Rp20.000. Angkanya ilustrasi.',
        },
      ),
      p(
        'Kalau harga turun dari Rp20.000 ke Rp18.000, kedua selisih berganti tanda tetapi pembaginya tetap 360 dan 19, sehingga hasilnya tetap 2,11. Itulah keunggulan yang disebut OpenStax, yaitu elastisitas yang sama di antara dua titik harga, entah harga naik atau turun.',
      ),
      p(
        'Hasilnya selalu negatif, karena harga dan jumlah yang diminta bergerak berlawanan arah. OpenStax menyebut kebiasaan para ekonom untuk menulisnya sebagai nilai mutlak, jadi minus 2,11 dibaca 2,11. Artinya, di ruas ini setiap kenaikan harga 1 persen diikuti penurunan jumlah yang diminta sekitar 2,11 persen.',
      ),

      h2('3. Elastis, inelastis, dan uniter'),
      p(
        'Angka 1 menjadi garis batasnya. OpenStax 5.1 membagi elastisitas ke tiga golongan, dan permintaan kopi susu yang sama memberi contoh untuk ketiganya.',
      ),
      table(
        ['Ruas harga', 'Perubahan jumlah', 'Perubahan harga', 'Elastisitas', 'Golongan'],
        [
          ['Rp18.000 ke Rp20.000', '22,22 persen', '10,53 persen', '2,11', 'Elastis, lebih dari 1'],
          ['Rp13.000 ke Rp15.000', '14,29 persen', '14,29 persen', '1,00', 'Uniter, tepat 1'],
          [
            'Rp8.000 ke Rp10.000',
            '10,53 persen',
            '22,22 persen',
            '0,47',
            'Inelastis, kurang dari 1',
          ],
        ],
        'Tiga ruas pada permintaan `Qd = 1.120 - 40P`, dihitung dengan metode titik tengah dan ditulis sebagai nilai mutlak. Angkanya ilustrasi.',
      ),
      p(
        'Elastis berarti pembeli sangat peka. Kenaikan harga 10,53 persen membuat mereka mengurangi pembelian 22,22 persen, lebih dari dua kali lipat. Inelastis berarti pembeli kurang peka. Kenaikan harga 22,22 persen hanya mengurangi pembelian 10,53 persen. Inelastis tidak berarti pembeli tidak bereaksi sama sekali. Jumlahnya tetap turun, hanya saja persennya lebih kecil daripada persen kenaikan harga.',
      ),
      p(
        'OpenStax 5.2 juga menyebut dua kasus ekstrem. Elastisitas nol, atau inelastis sempurna, berarti jumlah tidak berubah sedikit pun berapa pun harganya, dan kurvanya tegak lurus. Elastisitas tak hingga, atau elastis sempurna, berarti sedikit saja perubahan harga membuat jumlah berubah tanpa batas, dan kurvanya mendatar. OpenStax menegaskan keduanya adalah contoh ekstrem. Yang ditemui di dunia nyata adalah barang yang sangat inelastis, misalnya obat penyelamat nyawa dan bensin, dan barang yang sangat elastis, misalnya pelayaran pesiar di Karibia dan kendaraan sport.',
      ),

      h2('4. Elastisitas berubah di sepanjang garis lurus'),
      p(
        'Tabel di atas menyimpan sesuatu yang mengejutkan. Ketiga ruas berasal dari satu garis lurus yang kemiringannya sama di mana pun, yaitu 40 gelas untuk setiap Rp1.000. Tetapi elastisitasnya berbeda jauh, dari 2,11 di bagian atas sampai 0,47 di bagian bawah.',
      ),
      image(
        '/images/ekonomi/elastisitas-sepanjang-garis.png',
        'Garis biru menurun lurus dari kiri atas ke kanan bawah, dengan jumlah gelas per hari di sumbu datar dan harga dalam ribu rupiah di sumbu tegak. Dua ruas yang sama panjang ditebalkan. Ruas atas antara 18 dan 20 ribu berlabel elastisitas 2,11, elastis. Ruas bawah antara 8 dan 10 ribu berlabel elastisitas 0,47, inelastis. Titik di tengah garis, 14 ribu dan 560 gelas, berlabel elastisitas 1.',
        640,
        440,
        'Elastisitas di tiga tempat pada satu permintaan lurus. Diagram digambar dengan matplotlib dari persamaan permintaan Bab 3.',
      ),
      p(
        'Penjelasannya ada di pembagi persen. Di bagian atas garis, harga tinggi dan jumlah kecil. Perubahan 80 gelas dari rata-rata sekecil 360 gelas adalah persen yang besar, sedangkan perubahan Rp2.000 dari rata-rata setinggi Rp19.000 adalah persen yang kecil. Persen besar dibagi persen kecil menghasilkan elastisitas besar. Di bagian bawah garis keadaannya terbalik. Jumlahnya besar sehingga 80 gelas hanya persen kecil, dan harganya rendah sehingga Rp2.000 adalah persen besar.',
      ),
      p(
        'Di antara keduanya ada satu titik dengan elastisitas tepat 1. Pada garis permintaan lurus, titik itu selalu berada di tengah garis, separuh jalan antara harga yang membuat jumlah nol dan jumlah yang terjadi saat harga nol. Untuk `Qd = 1.120 - 40P`, jumlah menjadi nol pada Rp28.000, jadi titik tengahnya Rp14.000 dengan 560 gelas. Di atas titik itu permintaan elastis, di bawahnya inelastis. Sub-bab 4.2 memperlihatkan kenapa titik ini penting bagi pendapatan penjual.',
      ),
      p(
        'OpenStax 5.1 punya kotak khusus untuk salah paham ini, berjudul Is the elasticity the slope? Jawabannya tidak. Kemiringan adalah perubahan dalam satuan, sedangkan elastisitas adalah perubahan dalam persen. Kurva yang kemiringannya tetap tetap bisa punya elastisitas yang berbeda di setiap ruasnya.',
      ),

      h2('5. Apa yang membuat pembeli peka'),
      p(
        'Kalau elastisitas bisa berbeda di sepanjang satu garis, apalagi antara dua barang yang berbeda. Beberapa ciri barang membuat pembelinya lebih peka atau kurang peka terhadap harga.',
      ),
      table(
        ['Ciri', 'Permintaan lebih elastis bila', 'Contoh'],
        [
          [
            'Pengganti',
            'Banyak pengganti yang dekat',
            'Kopi susu satu kedai punya banyak pengganti di kedai sebelah',
          ],
          [
            'Porsi dari anggaran',
            'Barangnya menghabiskan bagian besar pendapatan',
            'Kenaikan harga laptop terasa, kenaikan harga garam hampir tidak',
          ],
          [
            'Kebutuhan atau kemewahan',
            'Barangnya bisa ditunda atau dilewatkan',
            'OpenStax 5.2 menyebut barang mewah sebagai contoh permintaan yang sangat elastis',
          ],
          [
            'Waktu',
            'Pembeli punya waktu mencari jalan lain',
            'Kebiasaan sarapan baru berubah setelah beberapa minggu',
          ],
          [
            'Kecanduan',
            'Barangnya tidak membuat ketagihan',
            'Bank Dunia menduga rokok lebih inelastis karena sifatnya yang sangat adiktif',
          ],
        ],
        'Ciri yang memengaruhi elastisitas harga permintaan.',
      ),
      p(
        'Baris pertama paling sering terlupa. Permintaan kopi susu di seluruh kawasan kampus berbeda dengan permintaan kopi susu Kopi Pagi saja. Kalau semua kedai menaikkan harga bersama karena susu mahal, mahasiswa hanya bisa memilih antara membayar lebih atau minum kopi lebih jarang. Kalau hanya Kopi Pagi yang menaikkan harga, mahasiswa cukup berjalan ke kedai sebelah. Permintaan satu kedai jauh lebih elastis daripada permintaan seluruh pasar, karena pengganti terdekatnya hanya beberapa langkah.',
      ),
      p(
        'OpenStax 5.2 merangkum dua ujungnya. Barang mewah, barang yang menghabiskan bagian besar pendapatan, dan barang dengan banyak pengganti cenderung punya permintaan yang sangat elastis. Kebutuhan yang tidak punya pengganti dekat cenderung punya permintaan yang sangat inelastis. Ciri waktu tidak disebut di bagian itu, tetapi alasannya mudah dilihat. Dalam seminggu, orang yang terbiasa membeli kopi susu setiap pagi sulit berubah. Dalam setahun, ia punya waktu membeli alat seduh kopi sendiri atau membiasakan diri dengan teh.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung elastisitas harga permintaan kopi susu kalau harga naik dari Rp16.000 ke Rp18.000 dengan metode titik tengah. Termasuk golongan mana? Lalu tanpa menghitung, tebak apakah ruas Rp10.000 ke Rp12.000 lebih elastis atau kurang elastis, dan periksa tebakanmu.',
      ),
      code(
        'text',
        `
        P = 16   Qd = 1.120 - 40 × 16 = 480 gelas
        P = 18   Qd = 1.120 - 40 × 18 = 400 gelas
        perubahan jumlah   (400 - 480) / 440 × 100 = -18,18 persen
        perubahan harga    (18 - 16) / 17 × 100    =  11,76 persen
        elastisitas        18,18 / 11,76           =   1,55

        P = 10   Qd = 720 gelas
        P = 12   Qd = 640 gelas
        perubahan jumlah   (640 - 720) / 680 × 100 = -11,76 persen
        perubahan harga    (12 - 10) / 11 × 100    =  18,18 persen
        elastisitas        11,76 / 18,18           =   0,65
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Ruas Rp16.000 ke Rp18.000 elastis dengan elastisitas 1,55, karena berada di atas titik tengah Rp14.000. Ruas Rp10.000 ke Rp12.000 berada di bawah titik tengah, jadi tebakan yang benar adalah kurang elastis, dan hitungannya memberi 0,65, inelastis. Perhatikan pola angkanya. Kedua ruas berjarak sama dari titik tengah, dan kedua persennya bertukar tempat.',
      ),

      h2('Rangkuman'),
      ul(
        'Elastisitas harga permintaan adalah persen perubahan jumlah yang diminta dibagi persen perubahan harga, dan angkanya tidak bersatuan.',
        'Metode titik tengah memakai rata-rata nilai awal dan akhir sebagai pembagi, sehingga hasilnya sama untuk kenaikan maupun penurunan harga.',
        'Elastisitas lebih dari 1 disebut elastis, kurang dari 1 inelastis, tepat 1 uniter. Hasil hitungan yang negatif ditulis sebagai nilai mutlak.',
        'Inelastis tidak berarti jumlahnya tetap. Jumlahnya tetap berubah, hanya dalam persen yang lebih kecil.',
        'Pada permintaan lurus, kemiringan tetap tetapi elastisitas berubah. Di atas titik tengah garis permintaan elastis, di bawahnya inelastis.',
        'Pengganti, porsi anggaran, sifat kebutuhan, waktu, dan kecanduan menentukan seberapa peka pembeli.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Rokok adalah barang yang elastisitasnya paling sering diperdebatkan, karena angka itulah yang menentukan apakah cukai di sub-bab 1.4 benar-benar mengurangi konsumsi. Bank Dunia menerbitkan catatan kebijakan berjudul Is Tobacco Taxation Regressive? pada April 2019 yang merangkum bukti dari banyak negara.',
      ),
      p(
        'Catatan itu berangkat dari dugaan yang sama dengan tabel ciri di atas. Karena sifatnya yang sangat adiktif, produk tembakau bisa diduga lebih inelastis daripada barang lain yang tidak adiktif. Lalu catatan itu menyebut angka. Di negara berpendapatan tinggi, kenaikan harga rokok 10 persen diperkirakan menurunkan permintaan 4 persen, mengutip Bank Dunia 1999. Di negara berpendapatan rendah dan menengah, kenaikan yang sama kemungkinan menurunkan permintaan rata-rata 6 persen, mengutip IARC 2011.',
      ),
      code(
        'text',
        `
        negara berpendapatan tinggi                 4 persen / 10 persen = 0,4
        negara berpendapatan rendah dan menengah    6 persen / 10 persen = 0,6
        `,
        { caption: 'Elastisitas yang tersirat dari angka catatan Bank Dunia 2019.' },
      ),
      p(
        'Kedua angka itu kurang dari 1, jadi permintaan rokok inelastis. Tetapi tidak nol. Perokok tetap mengurangi rokok saat harganya naik, hanya dalam persen yang lebih kecil daripada kenaikan harganya.',
      ),
      p(
        'Untuk Indonesia, catatan yang sama mengutip penelitian Fuchs dan Del Carmen tahun 2018 dengan data Susenas 2015 sampai 2016. Rokok putih dan rokok kretek dihitung terpisah, karena keduanya sama-sama banyak dikonsumsi di Indonesia. Hasilnya, rokok kretek yang lebih murah punya elastisitas rata-rata lebih rendah daripada rokok putih, minus 0,52 lawan minus 0,63, atau 0,52 dan 0,63 sebagai nilai mutlak. Kenaikan harga kretek 10 persen kira-kira menurunkan konsumsinya 5,2 persen. Catatan itu juga menyebut rumah tangga berpendapatan lebih rendah lebih peka terhadap perubahan harga, sesuai dengan literatur dari negara lain.',
      ),
      callout(
        'tip',
        'Membaca angka elastisitas',
        'Kalikan elastisitas dengan persen perubahan harga untuk memperkirakan persen perubahan jumlah. Elastisitas 0,52 dan kenaikan harga 10 persen berarti jumlahnya turun sekitar 5,2 persen. Perkiraan ini hanya berlaku untuk perubahan harga yang tidak terlalu besar.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kata inelastis sering dipahami terlalu jauh, terutama dalam perdebatan tentang rokok.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Rokok inelastis, jadi menaikkan harganya percuma"',
            'Perokok terlihat tetap merokok walaupun harga naik',
            'Inelastis berarti berubah lebih kecil, bukan tidak berubah. Dengan elastisitas 0,52, kenaikan harga 10 persen tetap menurunkan konsumsi sekitar 5,2 persen',
          ],
          [
            '"Kurva yang curam pasti inelastis di mana-mana"',
            'Kurva curam terlihat tidak peka',
            'Elastisitas bukan kemiringan. Permintaan kopi susu yang lurus elastis di bagian atas dan inelastis di bagian bawah',
          ],
          [
            '"Kebutuhan pokok sama sekali tidak peka harga"',
            'Orang tetap butuh makan dan berobat',
            'OpenStax 5.2 menyebut elastisitas nol sebagai kasus ekstrem. Kebutuhan tanpa pengganti cenderung sangat inelastis, tetapi jumlahnya tetap bisa berubah',
          ],
        ],
      ),
      p(
        'Baris pertama paling sering muncul dalam perdebatan cukai. Argumen bahwa perokok toh tetap merokok mencampur dua hal. Sebagian perokok memang tidak berubah, tetapi elastisitas mengukur seluruh pasar. Kalau seperlima perokok mengurangi separuh rokoknya sementara sisanya tidak berubah sama sekali, konsumsi total tetap turun sepersepuluh.',
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung elastisitas biasanya terjadi pada pembagi, tanda, dan cara membaca hasilnya.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membagi dengan nilai awal saja',
            'Begitulah persen biasa diajarkan',
            'Ruas yang sama memberi 1,80 saat harga naik dan 2,50 saat harga turun. Metode titik tengah memberi 2,11 untuk keduanya',
          ],
          [
            'Bingung dengan tanda minus',
            'Hasil hitungan memang negatif',
            'Ekonom menulis elastisitas harga permintaan sebagai nilai mutlak. Minus 2,11 dibaca 2,11, elastis',
          ],
          [
            'Membaca elastisitas langsung sebagai persen',
            'Angka 0,3 terlihat seperti persen',
            'Elastisitas 0,3 berarti kenaikan harga 10 persen menurunkan jumlah 3 persen, bukan 0,3 persen',
          ],
          [
            'Mencampur satuan saat menghitung persen',
            'Harga ditulis Rp18.000 di satu tempat dan 18 di tempat lain',
            'Persen tidak peduli satuan selama pembilang dan pembaginya bersatuan sama. Yang salah adalah mencampur 18 dengan 20.000 dalam satu hitungan',
          ],
        ],
      ),
      p(
        'Baris ketiga bisa menjebak siapa saja, termasuk penulis dokumen resmi. Catatan Bank Dunia yang dikutip di atas menulis bahwa elastisitas antara minus 0,3 dan minus 0,8 berarti "a 10 percent increase in cigarette prices will lead to a 0.3 percent to 0.8 percent decline in consumption". Dengan elastisitas itu, hitungan yang konsisten adalah penurunan 3 sampai 8 persen. Beberapa kalimat sesudahnya, catatan yang sama memakai cara yang benar, yaitu kenaikan harga 10 persen yang menurunkan permintaan 4 persen.',
      ),
      callout(
        'tip',
        'Mulai dari satu persen',
        'Sebelum mengubah elastisitas ke persen, ucapkan dulu kalimat dasarnya. Elastisitas 0,3 berarti kenaikan harga 1 persen menurunkan jumlah 0,3 persen. Baru kemudian kalikan untuk kenaikan 10 persen.',
      ),

      references(
        {
          label: '5.1 Price Elasticity of Demand and Price Elasticity of Supply',
          href: 'https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Definisi, metode titik tengah, tiga golongan elastisitas, dan kotak tentang elastisitas dan kemiringan',
        },
        {
          label: '5.2 Polar Cases of Elasticity and Constant Elasticity',
          href: 'https://openstax.org/books/principles-economics-3e/pages/5-2-polar-cases-of-elasticity-and-constant-elasticity',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Elastisitas nol dan tak hingga beserta contoh barangnya',
        },
        {
          label:
            'Is Tobacco Taxation Regressive? Evidence on Public Health, Domestic Resource Mobilization, and Equity Improvements',
          href: 'https://documents1.worldbank.org/curated/en/893811554737147697/pdf/Is-Tobacco-Taxation-Regressive-Evidence-on-Public-Health-Domestic-Resource-Mobilization-and-Equity-Improvements.pdf',
          source: 'World Bank, April 2019',
          note: 'Bagian The Price Elasticity of Tobacco Consumption dan bagian Indonesia, termasuk elastisitas kretek dan rokok putih',
        },
      ),
    ],
  ),

  written(
    'elastisitas-dan-pendapatan-total',
    'Elastisitas dan Pendapatan Total',
    14,
    'Hubungan antara elastisitas dan uang yang diterima penjual, dua kekuatan yang saling tarik saat harga berubah, jawaban teka-teki pendapatan petani saat panen raya, dan kenapa cukai rokok bisa menaikkan penerimaan sekaligus menurunkan konsumsi.',
    [
      p(
        'Setelah mendengar hitungan Dimas, Bu Rina bertanya hal yang lebih penting bagi pemilik kedai. "Kalau semua kedai menaikkan harga ke Rp20.000, apakah uang yang masuk ke laci kasir seluruh kawasan ini bertambah?" Jawaban spontan kebanyakan orang adalah ya, karena setiap gelas lebih mahal. Tetapi gelas yang terjual lebih sedikit, jadi jawabannya tidak bisa ditebak dari satu sisi saja.',
      ),
      p(
        'Pertanyaan yang sama muncul di sawah. Di sub-bab 3.7 kamu melihat panen raya menurunkan harga beras di sebuah kabupaten dari Rp14.000 ke Rp13.000 per kg sambil menaikkan jumlah yang terjual dari 1.000 ke 1.100 ton. Bab itu menjanjikan jawaban atas pertanyaan apakah penghasilan petani naik atau turun. Jawabannya ternyata bergantung pada satu angka dari sub-bab 4.1.',
      ),

      terms(
        {
          term: 'pendapatan total (total revenue)',
          meaning:
            'Seluruh uang yang diterima penjual dari penjualan, yaitu harga dikali jumlah yang terjual. Contohnya 400 gelas kopi susu seharga Rp18.000 menghasilkan pendapatan total Rp7.200.000 sehari untuk seluruh kedai di kawasan kampus.',
        },
        {
          term: 'efek harga (price effect)',
          meaning:
            'Tambahan pendapatan karena setiap barang yang masih terjual kini lebih mahal. Contohnya saat harga kopi susu naik Rp2.000, ke-320 gelas yang masih terjual menambah Rp640.000.',
        },
        {
          term: 'efek jumlah (quantity effect)',
          meaning:
            'Pendapatan yang hilang karena sebagian pembeli berhenti membeli. Contohnya 80 gelas yang tidak jadi dibeli pada harga Rp18.000 berarti kehilangan Rp1.440.000.',
        },
        {
          term: 'laba (profit)',
          meaning:
            'Pendapatan total dikurangi seluruh biaya. Pendapatan yang naik belum tentu berarti laba naik, karena biaya juga bisa berubah. Contohnya kedai yang menjual lebih banyak gelas juga membeli lebih banyak susu.',
        },
        {
          term: 'panen raya',
          meaning:
            'Masa ketika sebagian besar sawah dipanen dalam waktu berdekatan sehingga produksi melonjak. Contohnya menurut BPS, produksi padi Indonesia tertinggi pada 2025 terjadi pada April, sebanyak 9,09 juta ton gabah kering giling.',
        },
      ),

      h2('1. Pendapatan total adalah harga kali jumlah'),
      p(
        'Pendapatan total adalah seluruh uang yang diterima penjual, yaitu harga dikali jumlah yang terjual. Untuk pasar kopi susu di sekitar kampus, permintaan `Qd = 1.120 - 40P` memberi jumlah pada setiap harga, sehingga pendapatan total bisa dihitung untuk setiap harga.',
      ),
      table(
        ['Harga per gelas', 'Jumlah per hari', 'Pendapatan total per hari'],
        [
          ['Rp6.000', '880 gelas', 'Rp5.280.000'],
          ['Rp8.000', '800 gelas', 'Rp6.400.000'],
          ['Rp10.000', '720 gelas', 'Rp7.200.000'],
          ['Rp12.000', '640 gelas', 'Rp7.680.000'],
          ['Rp14.000', '560 gelas', 'Rp7.840.000'],
          ['Rp16.000', '480 gelas', 'Rp7.680.000'],
          ['Rp18.000', '400 gelas', 'Rp7.200.000'],
          ['Rp20.000', '320 gelas', 'Rp6.400.000'],
          ['Rp22.000', '240 gelas', 'Rp5.280.000'],
        ],
        'Pendapatan total seluruh kedai di sekitar kampus pada setiap harga. Angkanya ilustrasi.',
      ),
      p(
        'Pola angkanya naik lalu turun. Dari Rp6.000 sampai Rp14.000 setiap kenaikan harga menambah pendapatan, dan dari Rp14.000 sampai Rp22.000 setiap kenaikan harga mengurangi pendapatan. Puncaknya Rp7.840.000 pada Rp14.000, harga yang di sub-bab 4.1 ditemukan sebagai titik dengan elastisitas tepat 1.',
      ),
      image(
        '/images/ekonomi/pendapatan-total.png',
        'Diagram batang biru. Sumbu datar berisi harga 6 sampai 22 ribu rupiah per gelas, sumbu tegak berisi pendapatan total dalam ribu rupiah per hari. Batang naik dari 5.280 pada harga 6 ribu sampai puncak 7.840 pada harga 14 ribu, lalu turun lagi sampai 5.280 pada harga 22 ribu. Sisi kiri diberi catatan inelastis, harga naik dan pendapatan naik. Sisi kanan diberi catatan elastis, harga naik dan pendapatan turun.',
        640,
        440,
        'Pendapatan total naik selama permintaan inelastis dan turun setelah permintaan elastis. Diagram digambar dengan matplotlib dari persamaan permintaan Bab 3.',
      ),

      h2('2. Dua kekuatan yang saling tarik'),
      p(
        'Kenapa pendapatan kadang naik dan kadang turun saat harga naik? Karena setiap kenaikan harga menggerakkan dua kekuatan yang arahnya berlawanan. Efek harga menambah pendapatan, karena setiap gelas yang masih terjual kini lebih mahal. Efek jumlah mengurangi pendapatan, karena sebagian gelas tidak lagi terjual. Hasil akhirnya bergantung pada kekuatan mana yang lebih besar.',
      ),
      code(
        'text',
        `
        harga naik dari 18 ke 20 ribu, jumlah turun dari 400 ke 320 gelas
          efek harga     2 ribu × 320 gelas  =   +640 ribu
          efek jumlah   18 ribu × 80 gelas   = -1.440 ribu
          perubahan pendapatan               =   -800 ribu, dari 7.200 ke 6.400 ribu

        harga naik dari 8 ke 10 ribu, jumlah turun dari 800 ke 720 gelas
          efek harga     2 ribu × 720 gelas  = +1.440 ribu
          efek jumlah    8 ribu × 80 gelas   =   -640 ribu
          perubahan pendapatan               =   +800 ribu, dari 6.400 ke 7.200 ribu
        `,
        { caption: 'Dua kekuatan di dua ruas permintaan yang sama. Angkanya ilustrasi.' },
      ),
      p(
        'Di ruas atas, 80 gelas yang hilang masing-masing bernilai Rp18.000, sedangkan kenaikan Rp2.000 hanya berlaku untuk 320 gelas yang tersisa. Efek jumlah menang. Di ruas bawah, 80 gelas yang hilang hanya bernilai Rp8.000 masing-masing, sedangkan kenaikan Rp2.000 berlaku untuk 720 gelas. Efek harga menang. Ini cara lain melihat hasil sub-bab 4.1, karena ruas atas elastis dan ruas bawah inelastis.',
      ),

      h2('3. Aturan elastisitas dan pendapatan'),
      p('Hubungan itu bisa diringkas menjadi satu tabel yang berlaku untuk barang apa pun.'),
      table(
        ['Permintaan', 'Harga naik', 'Harga turun', 'Kekuatan yang menang'],
        [
          ['Elastis, lebih dari 1', 'Pendapatan turun', 'Pendapatan naik', 'Efek jumlah'],
          [
            'Uniter, tepat 1',
            'Pendapatan hampir tidak berubah',
            'Pendapatan hampir tidak berubah',
            'Seimbang',
          ],
          ['Inelastis, kurang dari 1', 'Pendapatan naik', 'Pendapatan turun', 'Efek harga'],
        ],
        'Arah perubahan pendapatan total menurut elastisitas harga permintaan.',
      ),
      p(
        'Aturan ini punya akibat praktis. Penjual yang menghadapi permintaan elastis menambah pendapatan dengan menurunkan harga, misalnya lewat promo. Penjual yang menghadapi permintaan inelastis menambah pendapatan dengan menaikkan harga. Ingat dari sub-bab 4.1 bahwa satu kedai menghadapi permintaan yang jauh lebih elastis daripada seluruh pasar. Kalau hanya Kopi Pagi yang menaikkan harga, pendapatannya hampir pasti turun, walaupun permintaan seluruh pasar kopi susu di ruas itu inelastis.',
      ),
      callout(
        'warning',
        'Pendapatan bukan laba',
        'Aturan ini berbicara tentang pendapatan, bukan laba. Kedai yang menurunkan harga dan menjual lebih banyak gelas juga membeli lebih banyak susu dan kopi. Pendapatan yang naik bisa tetap berarti laba yang turun. Hubungan pendapatan dan biaya dibahas di kategori Mikroekonomi.',
      ),

      h2('4. Jawaban teka-teki panen raya'),
      p(
        'Sekarang kembali ke sawah. Model pasar beras di sub-bab 3.7 memakai permintaan `Qd = 2.400 - 100P` dan penawaran `Qs = 100P - 400`, dengan harga dalam ribu rupiah per kg dan jumlah dalam ton per bulan. Panen raya menggeser penawaran menjadi `Qs = 100P - 200`. Pendapatan petani di kabupaten itu adalah harga dikali jumlah.',
      ),
      code(
        'text',
        `
        sebelum panen raya   14 ribu per kg × 1.000 ton = Rp14.000 juta
        saat panen raya      13 ribu per kg × 1.100 ton = Rp14.300 juta
        perubahan                                       = +Rp300 juta, naik 2,14 persen

        elastisitas permintaan antara kedua titik
          perubahan jumlah   (1.100 - 1.000) / 1.050 × 100 =  9,52 persen
          perubahan harga    (13 - 14) / 13,5 × 100        = -7,41 persen
          elastisitas        9,52 / 7,41                   =  1,29
        `,
        { caption: 'Pendapatan petani di model sub-bab 3.7. Angkanya ilustrasi.' },
      ),
      p(
        'Hasilnya mungkin tidak sesuai dugaan. Di model itu pendapatan petani justru naik, karena permintaan beras di antara kedua titik elastis dengan elastisitas 1,29. Penurunan harga 7,41 persen kalah besar dibanding kenaikan jumlah 9,52 persen. Model sub-bab 3.7 tidak salah, hanya saja koefisiennya dipilih agar angkanya mudah dihitung, bukan agar elastisitasnya mirip pasar beras sungguhan.',
      ),
      p(
        'Teka-teki yang terkenal muncul kalau pembeli beras kurang peka. Beras adalah makanan pokok yang sulit digantikan, ciri yang menurut OpenStax 5.2 cenderung membuat permintaan sangat inelastis. Coba ganti permintaannya dengan `Qd = 1.350 - 25P`. Garis ini melewati titik yang sama, Rp14.000 dan 1.000 ton, tetapi setiap kenaikan harga Rp1.000 hanya mengurangi 25 ton, bukan 100 ton. Penawaran dan pergeserannya tetap sama.',
      ),
      code(
        'text',
        `
        keseimbangan baru saat panen raya
          1.350 - 25P = 100P - 200
                1.550 = 125P
                    P = 12,4 ribu per kg
                    Q = 100 × 12,4 - 200 = 1.040 ton

        pendapatan   12,4 ribu per kg × 1.040 ton = Rp12.896 juta
        perubahan    12.896 - 14.000              = -Rp1.104 juta, turun 7,89 persen

        elastisitas permintaan antara kedua titik
          perubahan jumlah   (1.040 - 1.000) / 1.020 × 100 =   3,92 persen
          perubahan harga    (12,4 - 14) / 13,2 × 100      = -12,12 persen
          elastisitas        3,92 / 12,12                  =   0,32
        `,
        {
          caption:
            'Panen raya yang sama dengan permintaan beras yang kurang peka. Angkanya ilustrasi.',
        },
      ),
      image(
        '/images/ekonomi/panen-dua-permintaan.png',
        'Dua garis permintaan biru melewati titik E0, 14 ribu per kg dan 1.000 ton. Garis utuh lebih landai dan berlabel permintaan peka, model Bab 3. Garis putus-putus lebih curam dan berlabel permintaan kurang peka. Dua garis penawaran oranye menanjak, yang utuh sebelum panen raya dan yang putus-putus saat panen raya. Penawaran saat panen raya memotong permintaan peka di E1, 13 ribu dan 1.100 ton, dan memotong permintaan kurang peka di E2, 12,4 ribu dan 1.040 ton.',
        640,
        440,
        'Pergeseran penawaran yang sama memberi dua hasil yang berbeda. Diagram digambar dengan matplotlib dari persamaan di atas.',
      ),
      p(
        'Dengan pembeli yang kurang peka, panen raya menurunkan harga jauh lebih dalam, ke Rp12.400, sementara jumlah yang terjual hanya naik 40 ton. Orang tidak makan nasi jauh lebih banyak hanya karena berasnya lebih murah, jadi untuk menjual tambahan panen, harga harus jatuh lebih jauh. Pendapatan petani turun Rp1.104 juta, padahal mereka memanen lebih banyak. Itulah teka-tekinya. Panen yang lebih baik bisa membuat petani sebagai kelompok berpendapatan lebih kecil, dan penyebabnya adalah permintaan yang inelastis.',
      ),
      p(
        'Kata sebagai kelompok penting. Satu petani yang panennya bagus sementara panen petani lain biasa saja tetap menerima lebih banyak uang, karena harga pasar tidak ditentukan oleh panennya sendiri. Yang menekan pendapatan adalah panen yang melimpah bersamaan di banyak sawah. Bab 5 membahas bagaimana pemerintah mencoba melindungi harga yang diterima petani, termasuk lewat harga pembelian gabah.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung pendapatan total pasar kopi susu pada harga Rp12.000 dan Rp14.000. Apakah kenaikan harga di ruas itu menaikkan pendapatan? Lalu hitung elastisitasnya dengan metode titik tengah dan periksa apakah hasilnya sesuai aturan di bagian 3.',
      ),
      code(
        'text',
        `
        P = 12   Qd = 640 gelas   pendapatan 12 × 640 = 7.680 ribu
        P = 14   Qd = 560 gelas   pendapatan 14 × 560 = 7.840 ribu
        perubahan pendapatan                          = +160 ribu

        perubahan jumlah   (560 - 640) / 600 × 100 = -13,33 persen
        perubahan harga    (14 - 12) / 13 × 100    =  15,38 persen
        elastisitas        13,33 / 15,38           =   0,87
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Pendapatan naik Rp160.000, dan elastisitasnya 0,87, inelastis. Hasilnya sesuai aturan, karena harga yang naik di ruas inelastis menaikkan pendapatan. Karena 0,87 sudah dekat dengan 1, kenaikannya juga kecil, hanya sekitar 2 persen dari pendapatan semula.',
      ),

      h2('Rangkuman'),
      ul(
        'Pendapatan total adalah harga dikali jumlah yang terjual.',
        'Kenaikan harga menggerakkan efek harga yang menambah pendapatan dan efek jumlah yang menguranginya.',
        'Permintaan elastis membuat pendapatan turun saat harga naik, permintaan inelastis membuat pendapatan naik saat harga naik.',
        'Pada permintaan lurus, pendapatan total mencapai puncak di titik dengan elastisitas 1.',
        'Panen raya menurunkan pendapatan petani sebagai kelompok bila permintaan inelastis. Di model sub-bab 3.7 permintaannya elastis, sehingga pendapatan naik.',
        'Pendapatan bukan laba. Biaya ikut menentukan apakah penjual untung.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Panen raya bukan rekaan. Berita Resmi Statistik BPS tanggal 2 Februari 2026 tentang luas panen dan produksi padi 2025 angka tetap mencatat produksi padi tertinggi pada April 2025 sebesar 9,09 juta ton gabah kering giling, dan terendah pada Januari 2025 sebesar 2,20 juta ton. Produksi April lebih dari empat kali produksi Januari. BPS juga mencatat puncak panen 2025 bergeser ke Maret dan April, dari April pada tahun sebelumnya.',
      ),
      p(
        'Lonjakan sebesar itu adalah pergeseran penawaran seperti di bagian 4, dan terjadi setiap tahun. Apakah pendapatan petani padi Indonesia turun saat panen raya bergantung pada elastisitas permintaan beras, dan angka elastisitas beras tidak ada di sumber resmi yang dipakai bab ini. Yang bisa dikatakan dengan yakin hanyalah syaratnya. Kalau permintaan beras inelastis seperti dugaan untuk makanan pokok, lonjakan panen menekan pendapatan petani sebagai kelompok.',
      ),
      p(
        'Kasus kedua datang dari sub-bab 1.4, yang meninggalkan sebuah ketegangan. Cukai dikenakan pada barang yang konsumsinya perlu dikendalikan, tetapi PMK 191/PMK.010/2022 menyebut dalam pertimbangannya bahwa pemerintah bersama DPR telah menyepakati target penerimaan cukai tahun 2023. Bagaimana satu kebijakan bisa mengurangi rokok yang terjual sambil menambah uang yang masuk?',
      ),
      p(
        'Jawabannya ada di bagian 3. Menurut catatan Bank Dunia di sub-bab 4.1, elastisitas harga rokok di Indonesia sekitar 0,52 untuk kretek dan 0,63 untuk rokok putih, keduanya inelastis. Saat harga naik, jumlah yang dibeli turun dalam persen yang lebih kecil daripada kenaikan harga, sehingga total uang yang dibelanjakan untuk rokok naik. Dari belanja itulah cukai dibayar. Konsumsi memang turun, tetapi tidak sebanyak kenaikan harganya, dan penerimaan cukai bisa tetap naik.',
      ),
      p(
        'Ketegangannya tidak hilang, hanya berpindah tempat. Semakin inelastis permintaan rokok, semakin mudah penerimaan naik, tetapi semakin sedikit konsumsi yang turun. Kedua tujuan cukai bisa bergerak searah selama permintaannya inelastis, tetapi tidak ada tarif yang sekaligus memberi penerimaan terbesar dan penurunan konsumsi terbesar.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Hubungan harga dan pendapatan sering disederhanakan menjadi satu arah saja.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Naikkan harga, pendapatan pasti naik"',
            'Setiap barang yang terjual memang lebih mahal',
            'Hanya benar bila permintaan inelastis. Di ruas elastis, efek jumlah lebih besar dan pendapatan turun',
          ],
          [
            '"Panen melimpah selalu menguntungkan petani"',
            'Lebih banyak hasil terdengar seperti lebih banyak uang',
            'Bila permintaan inelastis, harga turun lebih dalam daripada kenaikan jumlah, dan pendapatan petani sebagai kelompok turun',
          ],
          [
            '"Kalau penerimaan cukai naik, berarti cukai gagal mengurangi rokok"',
            'Penerimaan naik terdengar seperti rokok yang terjual tidak berkurang',
            'Dengan permintaan inelastis, jumlah turun dan penerimaan naik bisa terjadi bersamaan',
          ],
        ],
      ),
      p(
        'Baris ketiga sering muncul dalam berita tentang cukai. Penerimaan yang naik bukan bukti bahwa konsumsi tidak turun. Untuk mengetahui konsumsinya, yang harus dilihat adalah jumlah batang rokok yang terjual atau diisap, bukan rupiah yang masuk ke kas negara.',
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung pendapatan biasanya terjadi pada jumlah yang dipakai dan pada satuan.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung pendapatan dengan jumlah lama',
            'Jumlah lama yang paling mudah diingat',
            'Setelah harga berubah, jumlah yang terjual ikut berubah. Rp20.000 dikali 400 gelas memberi Rp8.000.000, padahal yang terjual hanya 320 gelas',
          ],
          [
            'Lupa mengubah ribu rupiah dan ton ke rupiah dan kg',
            'Angka 14 dikali 1.000 terlihat sudah selesai',
            '14 ribu rupiah per kg dikali 1.000 ton adalah Rp14.000 juta, bukan Rp14.000',
          ],
          [
            'Menyimpulkan elastisitas dari besar pendapatan',
            'Pendapatan besar terdengar seperti tanda permintaan elastis',
            'Elastisitas dilihat dari arah perubahan pendapatan saat harga berubah, bukan dari besarnya pendapatan',
          ],
          [
            'Menyamakan pendapatan pasar dengan pendapatan satu kedai',
            'Keduanya sama-sama pendapatan dari kopi susu',
            'Satu kedai menghadapi permintaan yang jauh lebih elastis karena pembeli bisa pindah ke kedai lain',
          ],
        ],
      ),
      p(
        'Baris kedua adalah kesalahan satuan yang paling sering terjadi di soal beras. Satu ton sama dengan 1.000 kg, dan harga ditulis dalam ribu rupiah, jadi hasil perkalian 14 dengan 1.000 masih harus dikali sejuta. Hasilnya Rp14.000.000.000, atau Rp14.000 juta.',
      ),

      references(
        {
          label: '5.3 Elasticity and Pricing',
          href: 'https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang elastisitas dan harga',
        },
        {
          label: '5.2 Polar Cases of Elasticity and Constant Elasticity',
          href: 'https://openstax.org/books/principles-economics-3e/pages/5-2-polar-cases-of-elasticity-and-constant-elasticity',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Kebutuhan tanpa pengganti dekat cenderung punya permintaan yang sangat inelastis',
        },
        {
          label:
            'Luas panen padi pada tahun 2025 mencapai sekitar 11,32 juta hektare dengan produksi padi sebanyak 60,21 juta ton gabah kering giling (GKG)',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/02/2545/luas-panen-padi-pada-tahun-2025-mencapai-sekitar-11-32-juta-hektare-dengan-produksi-padi-sebanyak-60-21-juta-ton-gabah-kering-giling--gkg-.html',
          source: 'Badan Pusat Statistik',
          note: 'Produksi tertinggi April dan terendah Januari 2025, serta pergeseran puncak panen',
        },
        {
          label: 'PMK No. 191/PMK.010/2022',
          href: 'https://peraturan.bpk.go.id/Details/234018/pmk-no-191pmk0102022',
          source: 'JDIH BPK',
          note: 'Pertimbangan huruf c tentang target penerimaan cukai',
        },
      ),
    ],
  ),

  written(
    'elastisitas-penawaran',
    'Elastisitas Penawaran',
    12,
    'Seberapa peka penjual terhadap harga, cara menghitungnya, kenapa waktu adalah penentu terpenting, dan kenapa produksi padi Indonesia tidak bisa langsung naik saat harga beras naik.',
    [
      p(
        'Suatu Sabtu, kampus di Bogor menggelar wisuda dan ribuan keluarga datang. Antrean di setiap kedai mengular, dan beberapa kedai menaikkan harga kopi susu. Bu Rina ingin ikut menjual lebih banyak, tetapi di cabang Bogor hanya ada satu mesin espresso dan dua barista. Berapa pun harganya hari itu, ia tidak bisa membuat jauh lebih banyak gelas daripada biasanya.',
      ),
      p(
        'Sebulan kemudian ceritanya lain. Kalau harga kopi susu bertahan tinggi, Bu Rina bisa menyewa mesin kedua, merekrut barista, dan memperpanjang jam buka. Kedai baru juga bisa dibuka. Pertanyaan yang sama, seberapa banyak jumlah yang ditawarkan bertambah saat harga naik, punya jawaban yang berbeda untuk sehari dan untuk sebulan. Sub-bab ini mengukur kepekaan penjual dengan alat yang sama seperti kepekaan pembeli.',
      ),

      terms(
        {
          term: 'elastisitas harga penawaran (price elasticity of supply)',
          meaning:
            'Persen perubahan jumlah yang ditawarkan dibagi persen perubahan harga, menurut OpenStax 5.1. Hasilnya positif, karena harga dan jumlah yang ditawarkan bergerak searah. Contohnya saat harga kopi susu naik dari Rp18.000 ke Rp20.000, jumlah yang ditawarkan naik dari 400 ke 480 gelas, dan elastisitasnya 1,73.',
        },
        {
          term: 'penawaran elastis dan inelastis',
          meaning:
            'Sama seperti permintaan, penawaran disebut elastis bila elastisitasnya lebih dari 1 dan inelastis bila kurang dari 1. Contohnya penawaran kopi susu dalam sehari saat wisuda yang inelastis, dengan elastisitas 0,46.',
        },
        {
          term: 'jangka pendek (short run)',
          meaning:
            'Rentang waktu yang terlalu singkat untuk mengubah semua hal, sehingga sebagian sarana produksi tetap, misalnya jumlah mesin, luas kedai, atau sawah yang sudah ditanami. Contohnya hari wisuda bagi Kopi Pagi, saat jumlah mesin espresso tidak bisa ditambah.',
        },
        {
          term: 'jangka panjang (long run)',
          meaning:
            'Rentang waktu yang cukup panjang untuk mengubah semua hal, termasuk membeli mesin, membuka kedai baru, atau menanam lebih banyak padi. Panjangnya bergantung pada jenis usaha, bukan pada jumlah hari tertentu. Contohnya beberapa bulan bagi kedai kopi.',
        },
        {
          term: 'inelastis sempurna (perfectly inelastic)',
          meaning:
            'Elastisitas nol. Jumlah yang ditawarkan tidak berubah berapa pun harganya, dan kurvanya tegak lurus. Contohnya kursi di sebuah stadion untuk satu pertandingan.',
        },
        {
          term: 'gabah kering giling (GKG)',
          meaning:
            'Gabah yang sudah dikeringkan sampai siap digiling menjadi beras, satuan yang dipakai BPS untuk mengukur produksi padi. Contohnya produksi padi Indonesia 2025 sebanyak 60,21 juta ton GKG, yang setara 34,69 juta ton beras untuk konsumsi pangan menurut BPS.',
        },
      ),

      h2('1. Mengukur kepekaan penjual'),
      p(
        'OpenStax 5.1 menghitung elastisitas harga penawaran dengan cara yang sama seperti permintaan, yaitu persen perubahan jumlah yang ditawarkan dibagi persen perubahan harga, dengan metode titik tengah. Penawaran kopi susu dari Bab 3 adalah `Qs = 40P - 320`.',
      ),
      code(
        'text',
        `
        P = 18   Qs = 40 × 18 - 320 = 400 gelas
        P = 20   Qs = 40 × 20 - 320 = 480 gelas

        perubahan jumlah   (480 - 400) / 440 × 100 = 18,18 persen
        perubahan harga    (20 - 18) / 19 × 100    = 10,53 persen
        elastisitas        18,18 / 10,53           =  1,73
        `,
        {
          caption:
            'Elastisitas penawaran kopi susu antara Rp18.000 dan Rp20.000. Angkanya ilustrasi.',
        },
      ),
      p(
        'Hasilnya positif tanpa perlu nilai mutlak, karena penjual menawarkan lebih banyak saat harga naik. Angka 1,73 berarti setiap kenaikan harga 1 persen diikuti kenaikan jumlah yang ditawarkan sekitar 1,73 persen. Penawaran kopi susu di ruas ini elastis.',
      ),
      p(
        'Contoh OpenStax di bagian yang sama memakai apartemen sewaan. Dalam skenario itu, sewa naik dari 650 ke 700 dolar AS sebulan dan unit yang ditawarkan naik dari 10.000 ke 13.000. OpenStax menegaskan bahwa elastisitas tidak punya satuan, karena hanya perbandingan dua persen. Angka elastisitas yang ditulis OpenStax untuk contoh itu dibahas lagi di bagian Kesalahan umum pemula.',
      ),

      h2('2. Waktu adalah penentu terpenting'),
      p(
        'Kembali ke hari wisuda. Dalam sehari, kedai-kedai hanya bisa menambah gelas dengan bekerja lebih cepat dan memakai stok susu yang ada. Misalkan penawaran seluruh kawasan pada hari itu adalah `Qs = 10P + 220`. Garis ini melewati titik yang sama, Rp18.000 dan 400 gelas, tetapi kenaikan harga Rp1.000 hanya menambah 10 gelas.',
      ),
      code(
        'text',
        `
        penawaran dalam sehari, Qs = 10P + 220
        P = 18   Qs = 400 gelas
        P = 20   Qs = 420 gelas

        perubahan jumlah   (420 - 400) / 410 × 100 =  4,88 persen
        perubahan harga    (20 - 18) / 19 × 100    = 10,53 persen
        elastisitas        4,88 / 10,53            =  0,46
        `,
        { caption: 'Penawaran kopi susu dalam sehari. Angkanya ilustrasi.' },
      ),
      p(
        'Kenaikan harga yang sama, Rp18.000 ke Rp20.000, menambah 80 gelas bila penjual punya waktu menyesuaikan, tetapi hanya 20 gelas dalam sehari. Elastisitasnya 1,73 lawan 0,46. Penawaran dalam jangka pendek biasanya kurang elastis daripada dalam jangka panjang, karena sebagian sarana produksi belum bisa ditambah.',
      ),
      p(
        'Perbedaan itu menentukan apa yang terjadi saat permintaan naik. Gunakan kenaikan permintaan dari Bab 3, `Qd = 1.200 - 40P`, lalu cari keseimbangannya dengan kedua penawaran.',
      ),
      code(
        'text',
        `
        permintaan naik menjadi Qd = 1.200 - 40P

        penawaran sebulan, Qs = 40P - 320
          1.200 - 40P = 40P - 320     P = 19      Q = 440 gelas

        penawaran sehari, Qs = 10P + 220
          1.200 - 40P = 10P + 220     P = 19,6    Q = 416 gelas
        `,
        { caption: 'Kenaikan permintaan yang sama dengan dua penawaran. Angkanya ilustrasi.' },
      ),
      p(
        'Bila penjual punya waktu, kenaikan permintaan menaikkan harga Rp1.000 dan jumlah 40 gelas. Dalam sehari, kenaikan permintaan yang sama menaikkan harga Rp1.600 dan jumlah hanya 16 gelas. Penawaran yang inelastis membuat kenaikan permintaan lebih banyak berubah menjadi harga yang lebih tinggi daripada menjadi barang yang lebih banyak.',
      ),
      p(
        'OpenStax 5.2 menyebut alasan yang sama dari sisi bahan baku. Barang yang bahan bakunya mudah didapat dan produksinya mudah ditambah cenderung punya penawaran yang sangat elastis, misalnya pizza, roti, buku, dan pensil. Barang yang bahan bakunya terbatas cenderung punya penawaran yang sangat inelastis, misalnya cincin berlian dan hunian di lokasi istimewa seperti apartemen yang menghadap Central Park di New York.',
      ),
      callout(
        'info',
        'Jangka pendek bukan satuan hari',
        'Jangka pendek dan jangka panjang tidak diukur dengan kalender. Bagi kedai kopi, jangka panjang bisa berarti beberapa bulan. Bagi usaha yang butuh bangunan dan mesin besar, jangka panjang bisa berarti bertahun-tahun.',
      ),

      h2('3. Dua ujung yang ekstrem'),
      p(
        'Penawaran juga punya dua kasus ekstrem, sama seperti permintaan. Penawaran inelastis sempurna berarti jumlahnya tetap berapa pun harganya, dan kurvanya tegak lurus. Kursi stadion untuk satu pertandingan adalah contoh yang paling dekat. Begitu jadwal dan stadionnya pasti, jumlah kursi tidak bisa ditambah, sehingga harga tiket yang naik tidak menambah satu kursi pun. Yang berubah hanya harga.',
      ),
      p(
        'Penawaran elastis sempurna berarti penjual mau menyediakan berapa pun pada satu harga, dan tidak menyediakan apa pun di bawah harga itu, sehingga kurvanya mendatar. OpenStax menyebut kurva penawaran elastis sempurna sebagian besar tidak realistis, tetapi barang seperti roti dan pensil mendekatinya karena bahan bakunya mudah didapat dan produksinya mudah diperbanyak.',
      ),

      h2('Coba sendiri'),
      p(
        'Menjelang Lebaran, penawaran kursi bus antarkota dari sebuah terminal adalah `Qs = 5P + 400`, dengan P dalam ribu rupiah dan Q dalam kursi per hari. Angka ini ilustrasi. Hitung elastisitas penawaran saat harga tiket naik dari Rp200.000 ke Rp250.000. Elastis atau inelastis?',
      ),
      code(
        'text',
        `
        P = 200   Qs = 5 × 200 + 400 = 1.400 kursi
        P = 250   Qs = 5 × 250 + 400 = 1.650 kursi

        perubahan jumlah   (1.650 - 1.400) / 1.525 × 100 = 16,39 persen
        perubahan harga    (250 - 200) / 225 × 100       = 22,22 persen
        elastisitas        16,39 / 22,22                 =  0,74
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Elastisitasnya 0,74, inelastis. Masuk akal, karena dalam beberapa hari menjelang Lebaran jumlah bus dan sopir sulit ditambah banyak. Kenaikan harga 22,22 persen hanya menambah kursi 16,39 persen.',
      ),

      h2('Rangkuman'),
      ul(
        'Elastisitas harga penawaran adalah persen perubahan jumlah yang ditawarkan dibagi persen perubahan harga. Hasilnya positif.',
        'Penawaran kopi susu Bab 3 di ruas Rp18.000 ke Rp20.000 elastis dengan elastisitas 1,73.',
        'Waktu adalah penentu terpenting. Dalam jangka pendek sebagian sarana produksi tetap, sehingga penawaran kurang elastis.',
        'Bahan baku yang mudah didapat membuat penawaran elastis, bahan baku yang terbatas membuatnya inelastis.',
        'Penawaran yang inelastis membuat kenaikan permintaan lebih banyak berubah menjadi kenaikan harga daripada kenaikan jumlah.',
        'Produksi padi bulanan ditentukan oleh penanaman berbulan-bulan sebelumnya, sehingga penawaran gabah dalam sebulan sangat inelastis.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Padi adalah contoh penawaran jangka pendek yang sangat inelastis di Indonesia. Tabel produksi bulanan dalam Berita Resmi Statistik BPS tentang luas panen dan produksi padi 2025 angka tetap memperlihatkan seberapa jauh produksi berbeda dari bulan ke bulan.',
      ),
      table(
        ['Bulan 2025', 'Produksi padi'],
        [
          ['Januari', '2.195.026 ton GKG'],
          ['Februari', '3.961.133 ton GKG'],
          ['Maret', '9.082.728 ton GKG'],
          ['April', '9.089.488 ton GKG'],
          ['Mei', '5.091.187 ton GKG'],
          ['Juni', '4.013.065 ton GKG'],
          ['Juli', '4.802.216 ton GKG'],
          ['Agustus', '5.625.860 ton GKG'],
          ['September', '5.969.147 ton GKG'],
          ['Oktober', '4.738.398 ton GKG'],
          ['November', '3.195.694 ton GKG'],
          ['Desember', '2.443.158 ton GKG'],
          ['Januari sampai Desember', '60.207.101 ton GKG'],
        ],
        'Produksi padi Indonesia per bulan 2025, angka tetap. Sumber Berita Resmi Statistik BPS tanggal 2 Februari 2026, Tabel 3.',
      ),
      p(
        'Produksi April sebanyak 9.089.488 ton, lebih dari empat kali produksi Januari sebanyak 2.195.026 ton. Perbedaan sebesar itu tidak terjadi karena harga gabah pada April jauh lebih menarik daripada Januari. Padi yang dipanen pada April sudah ditanam berbulan-bulan sebelumnya. Kalau harga beras naik tajam pada Januari, petani tidak bisa memanen sawah yang padinya belum menguning. Dalam sebulan, penawaran gabah sangat inelastis.',
      ),
      p(
        'Dalam setahun ceritanya berbeda. BPS mencatat luas panen padi 2025 sebesar 11,32 juta hektare, naik 12,69 persen dari 10,05 juta hektare pada 2024, dan produksi naik 13,29 persen menjadi 60,21 juta ton GKG. Dalam rentang setahun, luas tanam dan luas panen bisa berubah, sehingga produksi bisa naik jauh lebih banyak daripada dalam sebulan. BPS tidak menyebut harga sebagai penyebab kenaikan itu, jadi angka ini menunjukkan bahwa produksi bisa menyesuaikan dalam setahun, bukan bukti bahwa harga yang menggerakkannya.',
      ),
      p(
        'Ini juga menjelaskan siaran pers Bank Indonesia tentang inflasi Januari 2026 yang dipakai di Bab 3, yang menyebut peningkatan pasokan pada masa panen sebagai penyebab turunnya harga cabai dan bawang merah. Pasokan hasil panen datang mengikuti kalender tanam, bukan mengikuti harga hari itu, sehingga hargalah yang harus menyesuaikan.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Penawaran sering dibayangkan bisa menyesuaikan seketika.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kalau harga naik, petani tinggal menanam lebih banyak"',
            'Penawaran memang naik saat harga naik',
            'Butuh waktu berbulan-bulan sebelum tanaman baru bisa dipanen. Dalam jangka pendek, kenaikan permintaan lebih banyak berubah menjadi kenaikan harga',
          ],
          [
            '"Harga tiket melonjak karena penjualnya serakah"',
            'Lonjakan harga terlihat seperti ulah penjual',
            'Kursi yang jumlahnya tetap membuat penawaran inelastis sempurna, sehingga kenaikan permintaan seluruhnya berubah menjadi harga. Kekuatan pasar penjual adalah soal lain yang dibahas di kategori Mikroekonomi',
          ],
          [
            '"Elastisitas penawaran sebuah barang selalu sama"',
            'Barangnya sama, jadi kepekaannya terasa sama',
            'Penawaran kopi susu elastis bila penjual punya waktu dan inelastis dalam sehari. Waktu mengubah elastisitas',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung elastisitas penawaran mirip dengan permintaan, ditambah soal waktu.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengambil nilai mutlak dari hasil yang negatif',
            'Kebiasaan dari elastisitas permintaan',
            'Elastisitas penawaran sudah positif. Hasil negatif berarti ada salah hitung',
          ],
          [
            'Membulatkan persen di tengah hitungan',
            'Angka yang dibulatkan terlihat lebih rapi',
            'Pembulatan di tengah bisa menggeser hasil akhir, seperti contoh apartemen OpenStax di bawah',
          ],
          [
            'Membaca perbedaan produksi antarbulan sebagai tanggapan atas harga',
            'Produksi naik terlihat seperti jawaban atas harga',
            'Produksi padi bulanan mengikuti musim panen. April dan Januari berbeda karena kalender tanam',
          ],
          [
            'Menganggap jangka pendek sama untuk semua usaha',
            'Kata jangka pendek terdengar seperti satuan waktu',
            'Sehari bagi kedai kopi dan satu musim tanam bagi sawah bisa sama-sama disebut jangka pendek',
          ],
        ],
      ),
      p(
        'Baris kedua terlihat sepele, tetapi terjadi di buku teks. Untuk contoh apartemen, OpenStax membulatkan kedua persen ke satu angka di belakang koma, yaitu 26,1 dan 7,4, lalu membaginya dan menulis elastisitas 3,53. Tanpa pembulatan di tengah, hasilnya 3,52.',
      ),
      code(
        'text',
        `
        dibulatkan di tengah   26,1 / 7,4                      = 3,53
        tanpa pembulatan       (3.000 / 11.500) / (50 / 675)   = 3,52
        `,
        {
          caption: 'Elastisitas penawaran apartemen dari skenario OpenStax 5.1, dihitung dua cara.',
        },
      ),
      p(
        'Selisihnya kecil, tetapi kebiasaannya penting. Simpan angka lengkap sampai langkah terakhir, baru bulatkan hasil akhirnya. Seluruh hitungan di bab ini mengikuti aturan itu.',
      ),

      references(
        {
          label: '5.1 Price Elasticity of Demand and Price Elasticity of Supply',
          href: 'https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Elastisitas harga penawaran dan contoh apartemen sewaan',
        },
        {
          label: '5.2 Polar Cases of Elasticity and Constant Elasticity',
          href: 'https://openstax.org/books/principles-economics-3e/pages/5-2-polar-cases-of-elasticity-and-constant-elasticity',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Penawaran yang sangat elastis dan sangat inelastis beserta contohnya',
        },
        {
          label:
            'Luas panen padi pada tahun 2025 mencapai sekitar 11,32 juta hektare dengan produksi padi sebanyak 60,21 juta ton gabah kering giling (GKG)',
          href: 'https://www.bps.go.id/id/pressrelease/2026/02/02/2545/luas-panen-padi-pada-tahun-2025-mencapai-sekitar-11-32-juta-hektare-dengan-produksi-padi-sebanyak-60-21-juta-ton-gabah-kering-giling--gkg-.html',
          source: 'Badan Pusat Statistik',
          note: 'Berita Resmi Statistik yang bisa diunduh dari halaman ini memuat Tabel 3, produksi padi per bulan',
        },
        {
          label: 'IHK Januari 2026 Mengalami Deflasi',
          href: 'https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_282626.aspx',
          source: 'Bank Indonesia',
          note: 'Deflasi volatile food karena peningkatan pasokan pada masa panen',
        },
      ),
    ],
  ),

  written(
    'elastisitas-pendapatan-dan-silang',
    'Elastisitas Pendapatan dan Elastisitas Silang',
    13,
    'Dua elastisitas selain harga sendiri. Elastisitas pendapatan membedakan barang inferior, kebutuhan, dan mewah, dibuktikan dengan data belanja rumah tangga BPS 2025. Elastisitas silang membedakan barang pengganti dan pelengkap.',
    [
      p(
        'Awal bulan, uang saku banyak mahasiswa di sekitar kampus Bogor naik. Dimas memperhatikan perubahan kecil dari balik kasir Kopi Pagi. Kopi susu biasa terjual sedikit lebih banyak, es kopi premium yang mahal terjual jauh lebih banyak, sedangkan warung mi instan di sebelah malah lebih sepi. Pendapatan pembeli yang sama naik, tetapi tiga barang bereaksi dengan tiga cara.',
      ),
      p(
        'Di Bab 3 kamu sudah tahu bahwa pendapatan menggeser permintaan, dan bahwa arahnya bergantung pada jenis barang. Sub-bab ini mengukur seberapa jauh pergeserannya dengan elastisitas, lalu memakai alat yang sama untuk harga barang lain.',
      ),

      terms(
        {
          term: 'elastisitas pendapatan permintaan (income elasticity of demand)',
          meaning:
            'Persen perubahan jumlah yang diminta dibagi persen perubahan pendapatan, dengan harga barang itu tetap. Contohnya uang saku naik 10 persen dan kopi susu yang terjual naik 9,52 persen, sehingga elastisitas pendapatannya 0,95.',
        },
        {
          term: 'barang normal (normal good)',
          meaning:
            'Barang yang jumlah dimintanya naik saat pendapatan naik, sehingga elastisitas pendapatannya positif. Contohnya kopi susu dan es kopi premium dalam ilustrasi ini.',
        },
        {
          term: 'barang inferior (inferior good)',
          meaning:
            'Barang yang jumlah dimintanya turun saat pendapatan naik, sehingga elastisitas pendapatannya negatif. Kata inferior tidak menilai mutunya. Contohnya mi instan di warung sebelah dalam ilustrasi ini.',
        },
        {
          term: 'barang kebutuhan dan barang mewah (necessity and luxury)',
          meaning:
            'Pembagian barang normal menurut besar elastisitas pendapatannya. Barang kebutuhan punya elastisitas antara 0 dan 1, barang mewah lebih dari 1. Contohnya belanja padi-padian di perkotaan yang naik pelan saat seluruh belanja naik, dan es kopi premium dengan elastisitas 3,33.',
        },
        {
          term: "hukum Engel (Engel's law)",
          meaning:
            'Pola bahwa porsi belanja makanan dari seluruh pengeluaran turun saat pendapatan naik, walaupun jumlah rupiah untuk makanan tetap bertambah. Contohnya di perkotaan Indonesia pada 2025, porsi makanan turun dari 66,83 persen di golongan pengeluaran terbawah yang terisi ke 40,57 persen di golongan teratas.',
        },
        {
          term: 'elastisitas silang (cross-price elasticity of demand)',
          meaning:
            'Persen perubahan jumlah yang diminta sebuah barang dibagi persen perubahan harga barang lain. Positif untuk barang pengganti, negatif untuk barang pelengkap. Contohnya kopi susu dan teh manis dengan elastisitas silang 0,33.',
        },
      ),

      h2('1. Elastisitas pendapatan'),
      p(
        'Rumusnya sama dengan elastisitas harga, hanya pembaginya diganti. Yang dibagi adalah persen perubahan jumlah yang diminta, pembaginya persen perubahan pendapatan, dan harga barang itu dianggap tetap. Metode titik tengah tetap dipakai. Dalam ilustrasi pembuka, rata-rata uang saku naik dari Rp1,9 juta ke Rp2,1 juta sebulan, dan harga ketiga barang tidak berubah.',
      ),
      code(
        'text',
        `
        perubahan pendapatan   (2,1 - 1,9) / 2,0 × 100 = 10,00 persen

        kopi susu         400 ke 440 gelas   (440 - 400) / 420 × 100 =   9,52 persen   elastisitas  0,95
        es kopi premium    50 ke 70 gelas    (70 - 50) / 60 × 100    =  33,33 persen   elastisitas  3,33
        mi instan         300 ke 270 porsi   (270 - 300) / 285 × 100 = -10,53 persen   elastisitas -1,05
        `,
        { caption: 'Elastisitas pendapatan tiga barang saat uang saku naik. Angkanya ilustrasi.' },
      ),
      p(
        'Untuk elastisitas pendapatan, tanda minus tidak dibuang, karena tanda itulah informasinya. Elastisitas negatif berarti barang inferior, karena pembeli membeli lebih sedikit saat pendapatannya naik. Elastisitas positif berarti barang normal.',
      ),
      table(
        ['Elastisitas pendapatan', 'Golongan', 'Contoh dari ilustrasi'],
        [
          ['Kurang dari 0', 'Barang inferior', 'Mi instan, minus 1,05'],
          ['Antara 0 dan 1', 'Barang normal, kebutuhan', 'Kopi susu, 0,95'],
          ['Lebih dari 1', 'Barang normal, mewah', 'Es kopi premium, 3,33'],
        ],
        'Golongan barang menurut elastisitas pendapatan.',
      ),
      p(
        'Barang kebutuhan dan barang mewah sama-sama barang normal. Bedanya ada pada kecepatan. Belanja barang kebutuhan naik lebih lambat daripada pendapatan, sehingga porsinya dari anggaran menyusut saat pembelinya makin berada. Belanja barang mewah naik lebih cepat daripada pendapatan, sehingga porsinya membesar. Kata mewah di sini istilah teknis. Es kopi premium dalam ilustrasi ini disebut mewah hanya karena pembeliannya melonjak lebih cepat daripada uang saku.',
      ),

      h2('2. Hukum Engel dalam data BPS'),
      p(
        'Pola barang kebutuhan bisa dilihat langsung di data resmi. BPS menerbitkan tabel rata-rata pengeluaran per kapita sebulan menurut kelompok barang dan golongan pengeluaran, diolah dari Survei Sosial Ekonomi Nasional atau Susenas. Tabel untuk daerah perkotaan tahun 2025 memberi angka berikut.',
      ),
      table(
        [
          'Golongan pengeluaran per kapita sebulan',
          'Seluruh pengeluaran',
          'Pengeluaran makanan',
          'Porsi makanan',
        ],
        [
          ['Rp200.000 sampai Rp299.999', 'Rp274.328', 'Rp183.328', '66,83 persen'],
          ['Rp300.000 sampai Rp499.999', 'Rp438.392', 'Rp279.592', '63,78 persen'],
          ['Rp500.000 sampai Rp749.999', 'Rp640.282', 'Rp403.764', '63,06 persen'],
          ['Rp750.000 sampai Rp999.999', 'Rp874.246', 'Rp522.433', '59,76 persen'],
          ['Rp1.000.000 sampai Rp1.499.999', 'Rp1.231.240', 'Rp688.787', '55,94 persen'],
          ['Lebih dari Rp1.500.000', 'Rp3.027.725', 'Rp1.228.375', '40,57 persen'],
          ['Rata-rata perkotaan', 'Rp1.811.698', 'Rp834.093', '46,04 persen'],
        ],
        'Rata-rata pengeluaran per kapita sebulan di perkotaan, 2025. Diolah dari tabel statistik BPS yang diambil 25 November 2026. Dua golongan terbawah di tabel itu kosong pada 2025.',
      ),
      image(
        '/images/ekonomi/engel-kota-2025.png',
        'Diagram batang mendatar berwarna biru. Enam batang mewakili enam golongan pengeluaran per kapita sebulan di perkotaan pada 2025, dari golongan Rp200 ribu sampai di bawah 300 ribu di paling atas hingga golongan lebih dari Rp1,5 juta di paling bawah. Panjang batang adalah porsi makanan dari seluruh pengeluaran, menurun dari 66,83 persen di golongan terbawah ke 40,57 persen di golongan teratas.',
        640,
        400,
        'Porsi belanja makanan menyusut saat golongan pengeluaran naik. Diagram digambar dengan matplotlib dari tabel BPS di atas.',
      ),
      p(
        'Penduduk di golongan teratas membelanjakan Rp1.228.375 per orang sebulan untuk makanan, lebih dari enam kali golongan terbawah. Jadi makanan adalah barang normal. Tetapi seluruh pengeluarannya lebih dari sebelas kali golongan terbawah. Belanja makanan tumbuh lebih lambat daripada seluruh belanja, sehingga porsinya turun dari 66,83 persen ke 40,57 persen. Pola ini dikenal sebagai hukum Engel, dan ia menandakan bahwa makanan secara keseluruhan adalah barang kebutuhan.',
      ),
      p(
        'Metode titik tengah bisa dipakai pada data ini, dengan seluruh pengeluaran sebagai pengganti pendapatan. Hasilnya untuk beberapa kelompok barang, dari golongan terbawah ke golongan teratas, adalah sebagai berikut.',
      ),
      code(
        'text',
        `
        seluruh pengeluaran          274.328 ke 3.027.725    perubahan 166,77 persen

        kelompok barang              bawah ke atas           perubahan          elastisitas
        padi-padian                  68.424 ke 95.453         32,99 persen      0,20
        makanan seluruhnya           183.328 ke 1.228.375    148,05 persen      0,89
        makanan dan minuman jadi     42.971 ke 461.308       165,91 persen      0,99
        bukan makanan                91.000 ke 1.799.350     180,74 persen      1,08
        `,
        {
          caption:
            'Elastisitas belanja terhadap seluruh pengeluaran, perkotaan 2025, dihitung dengan metode titik tengah dari tabel BPS.',
        },
      ),
      p(
        'Padi-padian, kelompok yang memuat beras, punya angka paling kecil, 0,20. Golongan teratas memang membelanjakan lebih banyak untuk padi-padian, Rp95.453 lawan Rp68.424, tetapi hanya sekitar 40 persen lebih banyak walaupun seluruh pengeluarannya sebelas kali lipat. Makanan dan minuman jadi, yaitu makanan yang dibeli dalam keadaan siap santap, hampir menyamai laju seluruh pengeluaran dengan 0,99. Bukan makanan, yang di tabel BPS mencakup perumahan, pendidikan, kesehatan, dan barang tahan lama, tumbuh lebih cepat daripada seluruh pengeluaran dengan 1,08.',
      ),
      p(
        'Angka padi-padian juga tidak naik rapi di setiap golongan. Golongan Rp300.000 sampai Rp499.999 membelanjakan Rp63.737 untuk padi-padian, lebih kecil daripada golongan di bawahnya yang Rp68.424. Data survei tidak selalu serapi model, dan itu wajar.',
      ),
      callout(
        'warning',
        'Tiga batas data ini',
        'Pertama, BPS mengelompokkan penduduk menurut pengeluaran, bukan pendapatan, sehingga pengeluaran di sini hanya petunjuk kasar tingkat pendapatan. Kedua, tabel ini membandingkan rumah tangga yang berbeda pada tahun yang sama, bukan rumah tangga yang sama ketika pendapatannya naik. Ketiga, angkanya rupiah, bukan jumlah barang, sehingga rumah tangga yang membeli beras lebih mahal ikut menaikkan angkanya. Karena itu angka 0,20 tadi lebih tepat disebut elastisitas belanja daripada elastisitas pendapatan dalam arti sempit.',
      ),
      p(
        'Di perdesaan polanya serupa, tetapi tidak sejak golongan terbawah. Tabel BPS untuk perdesaan 2025 memperlihatkan porsi makanan bertahan sekitar 65 sampai 66 persen dari golongan Rp150.000 sampai golongan Rp500.000 hingga Rp749.999, lalu turun ke 62,36 persen, 59,66 persen, dan 50,63 persen di tiga golongan teratas.',
      ),

      h2('3. Elastisitas silang'),
      p(
        'Elastisitas silang mengukur kepekaan jumlah yang diminta sebuah barang terhadap harga barang lain. Rumusnya persen perubahan jumlah barang pertama dibagi persen perubahan harga barang kedua. Di Bab 3 kamu mengenal dua hubungan antarbarang, yaitu substitusi atau pengganti, dan komplemen atau pelengkap. Elastisitas silang memberi angka pada keduanya, dan tandanya menunjukkan jenis hubungannya.',
      ),
      code(
        'text',
        `
        teh manis naik dari 6 ke 8 ribu, kopi susu naik dari 400 ke 440 gelas
          perubahan jumlah kopi susu    (440 - 400) / 420 × 100 =  9,52 persen
          perubahan harga teh           (8 - 6) / 7 × 100       = 28,57 persen
          elastisitas silang            9,52 / 28,57            =  0,33

        kopi susu naik dari 18 ke 20 ribu, roti bakar turun dari 150 ke 138 porsi
          perubahan jumlah roti bakar   (138 - 150) / 144 × 100 = -8,33 persen
          perubahan harga kopi susu     (20 - 18) / 19 × 100    = 10,53 persen
          elastisitas silang            -8,33 / 10,53           = -0,79
        `,
        { caption: 'Elastisitas silang untuk pengganti dan pelengkap. Angkanya ilustrasi.' },
      ),
      table(
        ['Elastisitas silang', 'Hubungan', 'Contoh'],
        [
          ['Positif', 'Pengganti atau substitusi', 'Teh manis dan kopi susu, 0,33'],
          ['Negatif', 'Pelengkap atau komplemen', 'Kopi susu dan roti bakar, minus 0,79'],
          ['Mendekati nol', 'Tidak berhubungan', 'Kopi susu dan jasa fotokopi'],
        ],
        'Arti tanda elastisitas silang.',
      ),
      p(
        'Besarnya angka juga bermakna. Elastisitas silang yang besar dan positif berarti kedua barang hampir saling menggantikan, sehingga penjual satu barang harus memperhatikan harga barang lainnya. Dua kedai kopi yang bersebelahan adalah contohnya. Elastisitas silang kopi susu Kopi Pagi terhadap harga kopi susu di kedai sebelah hampir pasti jauh lebih besar daripada 0,33.',
      ),

      h2('Coba sendiri'),
      p(
        'Gaji para pegawai kantor di sekitar cabang Bandung naik dari Rp5 juta ke Rp5,5 juta sebulan. Pembelian paket makan siang hemat Kopi Pagi turun dari 120 ke 108 porsi sehari, sedangkan pesanan kue ulang tahun naik dari 10 ke 15 per minggu. Angka ini ilustrasi. Hitung elastisitas pendapatan keduanya dan tentukan golongannya.',
      ),
      code(
        'text',
        `
        perubahan gaji      (5,5 - 5) / 5,25 × 100  =   9,52 persen

        paket makan hemat   (108 - 120) / 114 × 100 = -10,53 persen   elastisitas -1,11
        kue ulang tahun     (15 - 10) / 12,5 × 100  =  40,00 persen   elastisitas  4,20
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Paket makan siang hemat adalah barang inferior bagi para pegawai ini, dengan elastisitas minus 1,11. Begitu gaji naik, sebagian dari mereka beralih ke makan siang yang lebih mahal. Kue ulang tahun adalah barang mewah dengan elastisitas 4,20. Golongan ini milik sekelompok pembeli pada satu waktu, bukan sifat abadi barangnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Elastisitas pendapatan adalah persen perubahan jumlah yang diminta dibagi persen perubahan pendapatan, dengan harga tetap. Tandanya tidak dibuang.',
        'Elastisitas pendapatan negatif berarti barang inferior, antara 0 dan 1 barang kebutuhan, lebih dari 1 barang mewah.',
        'Hukum Engel menyatakan porsi belanja makanan turun saat pendapatan naik. Data BPS perkotaan 2025 memperlihatkan porsinya turun dari 66,83 persen ke 40,57 persen.',
        'Belanja padi-padian di perkotaan hanya sekitar 40 persen lebih besar di golongan teratas, walaupun seluruh pengeluarannya sebelas kali lipat.',
        'Elastisitas silang adalah persen perubahan jumlah sebuah barang dibagi persen perubahan harga barang lain. Positif untuk pengganti, negatif untuk pelengkap.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Elastisitas silang menjelaskan kenapa tarif cukai rokok tidak cukup dilihat satu per satu. Catatan Bank Dunia 2019 yang dipakai di sub-bab 4.1 menyebut bahwa rokok putih dan kretek sama-sama banyak dikonsumsi di Indonesia, sehingga elastisitas keduanya dihitung terpisah. Bagian tentang Indonesia ditutup dengan catatan bahwa penelitian lebih lanjut tentang efek substitusi dibutuhkan, agar kebijakan bisa menekan konsumsi tembakau secara keseluruhan dan menghindari peralihan ke produk tembakau yang lebih murah.',
      ),
      p(
        'Dalam bahasa sub-bab ini, kekhawatiran itu adalah tentang elastisitas silang yang positif. Kalau harga satu jenis rokok naik jauh lebih cepat daripada jenis lain yang lebih murah, sebagian perokok tidak berhenti, tetapi pindah ke jenis yang lebih murah. Penjualan jenis yang mahal turun, tetapi jumlah batang yang diisap bisa turun jauh lebih sedikit. Tabel tarif di sub-bab 1.4 hanya memuat sigaret kretek mesin golongan I, tetapi lampiran PMK yang sama memuat tarif yang berbeda untuk sigaret kretek mesin, sigaret putih mesin, sigaret kretek tangan, dan jenis lain, masing-masing dengan beberapa golongan. Selisih harga antarjenis itu ikut menentukan hasil kebijakannya.',
      ),
      p(
        'Hukum Engel juga punya arti praktis. Kalau pendapatan penduduk Indonesia naik, porsi belanja makanan cenderung turun dan porsi belanja bukan makanan cenderung naik. Kesimpulan itu datang dari perbandingan antargolongan dalam satu tahun. Untuk melihat apakah pola itu benar-benar terjadi dari waktu ke waktu dibutuhkan data beberapa tahun, dan tabel BPS yang sama tersedia sejak 2013.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p(
        'Nama-nama golongan barang mudah disalahartikan karena dipakai juga dalam bahasa sehari-hari.',
      ),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Barang inferior berarti barang bermutu rendah"',
            'Kata inferior dalam bahasa sehari-hari berarti rendah',
            'Inferior hanya berarti jumlah dimintanya turun saat pendapatan naik. Paket makan hemat yang lezat tetap bisa inferior',
          ],
          [
            '"Orang yang lebih berada makan lebih sedikit"',
            'Porsi belanja makanannya memang lebih kecil',
            'Golongan teratas di perkotaan membelanjakan lebih dari enam kali lipat untuk makanan. Yang lebih kecil adalah porsinya, bukan rupiahnya',
          ],
          [
            '"Barang mewah hanya untuk orang kaya"',
            'Kata mewah terdengar seperti barang mahal',
            'Mewah adalah istilah teknis untuk elastisitas pendapatan lebih dari 1. Kue ulang tahun dalam latihan tadi termasuk barang mewah',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan pada dua elastisitas ini biasanya soal tanda dan soal apa yang dianggap tetap.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membuang tanda minus elastisitas pendapatan atau silang',
            'Kebiasaan dari elastisitas harga permintaan',
            'Pada kedua elastisitas ini tandanya adalah informasi. Minus berarti inferior atau pelengkap',
          ],
          [
            'Membiarkan harga ikut berubah',
            'Pendapatan dan harga sering berubah bersamaan',
            'Elastisitas pendapatan dihitung dengan harga barang itu tetap. Kalau harga juga berubah, ceteris paribus dilanggar',
          ],
          [
            'Menukar pembilang dan pembagi pada elastisitas silang',
            'Ada dua barang dan dua angka',
            'Yang dibagi adalah persen perubahan jumlah barang pertama, pembaginya persen perubahan harga barang kedua',
          ],
          [
            'Menyebut porsi belanja sebagai elastisitas',
            'Porsi makanan 66,83 persen terlihat seperti ukuran kepekaan',
            'Porsi adalah bagian dari anggaran pada satu titik. Elastisitas membandingkan dua perubahan',
          ],
        ],
      ),

      references(
        {
          label: '5.4 Elasticity in Areas Other Than Price',
          href: 'https://openstax.org/books/principles-economics-3e/pages/5-4-elasticity-in-areas-other-than-price',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang elastisitas selain harga',
        },
        {
          label:
            'Rata-Rata Pengeluaran per Kapita Sebulan di Daerah Perkotaan Menurut Kelompok Barang dan Golongan Pengeluaran, 2013-2025',
          href: 'https://www.bps.go.id/id/statistics-table/1/OTQyIzE=/rata-rata-pengeluaran-per-kapita-sebulan-di-daerah-perkotaan-menurut-kelompok-barang-dan-golongan-pengeluaran-2013-2025.html',
          source: 'Badan Pusat Statistik',
          note: 'Kolom 2025, dasar tabel porsi makanan dan elastisitas belanja',
        },
        {
          label:
            'Rata-Rata Pengeluaran per Kapita Sebulan di Daerah Perdesaan Menurut Kelompok Barang dan Golongan Pengeluaran, 2013-2025',
          href: 'https://www.bps.go.id/id/statistics-table/1/OTYyIzE=/rata-rata-pengeluaran-per-kapita-sebulan-di-daerah-perdesaan-menurut-kelompok-barang-dan-golongan-pengeluaran-2013-2025.html',
          source: 'Badan Pusat Statistik',
          note: 'Kolom 2025 untuk perbandingan dengan perkotaan',
        },
        {
          label:
            'Is Tobacco Taxation Regressive? Evidence on Public Health, Domestic Resource Mobilization, and Equity Improvements',
          href: 'https://documents1.worldbank.org/curated/en/893811554737147697/pdf/Is-Tobacco-Taxation-Regressive-Evidence-on-Public-Health-Domestic-Resource-Mobilization-and-Equity-Improvements.pdf',
          source: 'World Bank, April 2019',
          note: 'Bagian Indonesia tentang kretek, rokok putih, dan efek substitusi',
        },
        {
          label: 'PMK No. 191/PMK.010/2022',
          href: 'https://peraturan.bpk.go.id/Details/234018/pmk-no-191pmk0102022',
          source: 'JDIH BPK',
          note: 'Lampiran tarif per jenis dan golongan hasil tembakau',
        },
      ),
    ],
  ),

  written(
    'siapa-yang-menanggung-pajak',
    'Siapa yang Menanggung Pajak',
    13,
    'Pajak per unit menggeser penawaran dan membuat harga yang dibayar pembeli berbeda dari harga yang diterima penjual. Pembagian bebannya ditentukan elastisitas, bukan oleh siapa yang menyetor ke negara, dan aturan itu diterapkan pada cukai rokok di Indonesia.',
    [
      p(
        'Bayangkan pemerintah kota memutuskan mengenakan pungutan Rp2.000 untuk setiap gelas kopi susu yang terjual, dan setiap kedai wajib menyetorkannya. Para pemilik kedai mengeluh bahwa merekalah yang menanggung pungutan itu. Para mahasiswa mengeluh bahwa harga kopi susu pasti naik Rp2.000 dan merekalah yang menanggungnya. Keduanya tidak sepenuhnya benar, dan keduanya tidak sepenuhnya salah.',
      ),
      p(
        'Bab 1 dan Bab 3 sudah menunda pertanyaan ini untuk cukai rokok. Siapa yang sebenarnya menanggung cukai, pabrik atau perokok? Sub-bab ini menjawabnya dengan model kopi susu, lalu menerapkannya pada rokok.',
      ),
      callout(
        'info',
        'Pungutan dalam sub-bab ini rekaan',
        'Pungutan Rp2.000 per gelas kopi susu tidak ada di dunia nyata. Ia dipakai karena pasar kopi susu dari Bab 3 bisa dihitung ulang sampai angka terakhir. Cukai rokok di bagian studi kasus adalah pungutan sungguhan.',
      ),

      terms(
        {
          term: 'pajak per unit (per-unit tax)',
          meaning:
            'Pajak dengan jumlah rupiah tetap untuk setiap unit yang terjual, bukan persen dari harga. Contohnya pungutan Rp2.000 per gelas dalam ilustrasi ini, atau cukai sigaret kretek mesin golongan I sebesar Rp1.231 per batang pada 2024 dan 2025.',
        },
        {
          term: 'beban pajak (tax incidence)',
          meaning:
            'Pembagian beban pajak yang sebenarnya antara pembeli dan penjual, dilihat dari perubahan harga yang dibayar pembeli dan harga yang diterima penjual. Contohnya di model kopi susu, pembeli menanggung Rp1.000 dan kedai menanggung Rp1.000 dari pajak Rp2.000.',
        },
        {
          term: 'beban menurut hukum (statutory incidence)',
          meaning:
            'Pihak yang menurut aturan wajib menyetor pajak ke negara. Penyetor belum tentu penanggung. Contohnya cukai rokok buatan dalam negeri dilunasi saat rokok keluar dari pabrik atau tempat penyimpanan, menurut Pasal 7 UU Cukai.',
        },
        {
          term: 'harga pembeli dan harga penjual',
          meaning:
            'Dua harga yang muncul setelah pajak per unit. Harga pembeli adalah yang dibayar di kasir, harga penjual adalah yang tersisa bagi penjual setelah pajak disetor. Selisih keduanya selalu sama dengan pajak. Contohnya pembeli membayar Rp19.000 sedangkan kedai menerima Rp17.000.',
        },
        {
          term: 'penerimaan pajak (tax revenue)',
          meaning:
            'Pajak per unit dikali jumlah yang terjual setelah pajak. Contohnya Rp2.000 dikali 360 gelas, yaitu Rp720.000 sehari.',
        },
      ),

      h2('1. Pajak menggeser penawaran'),
      p(
        'Bagi kedai, pungutan Rp2.000 per gelas terasa seperti kenaikan biaya Rp2.000 per gelas. Kalau sebelumnya sebuah kedai mau menjual sejumlah gelas pada Rp18.000, kini ia hanya mau menjual jumlah yang sama bila pembeli membayar Rp20.000, karena Rp2.000 harus disetor. Seluruh kurva penawaran bergeser ke atas sebesar pajaknya.',
      ),
      p(
        'Dalam persamaan, harga yang diterima kedai adalah harga yang dibayar pembeli dikurangi pajak. Penawaran `Qs = 40P - 320` menjadi berikut, dengan P sebagai harga yang dibayar pembeli.',
      ),
      code(
        'text',
        `
        Qs = 40 × (P - 2) - 320
           = 40P - 80 - 320
           = 40P - 400
        `,
        { caption: 'Penawaran kopi susu setelah pungutan Rp2.000 per gelas. Angkanya ilustrasi.' },
      ),
      p(
        'Hasilnya sama persis dengan penawaran S1 di sub-bab 3.4, saat harga susu segar naik. Bagi pasar, pajak per unit dan kenaikan biaya per unit adalah pergeseran yang sama. Bedanya hanya ke mana uangnya mengalir, ke pemasok susu atau ke kas pemerintah.',
      ),

      h2('2. Dua harga dan satu selisih'),
      p(
        'Keseimbangan baru dicari dengan cara Bab 3, yaitu menyamakan permintaan dengan penawaran yang baru.',
      ),
      code(
        'text',
        `
        1.120 - 40P = 40P - 400
              1.520 = 80P
                  P = 19 ribu, harga yang dibayar pembeli
              P - 2 = 17 ribu, harga yang diterima kedai
                  Q = 1.120 - 40 × 19 = 360 gelas

        penerimaan pajak   2 ribu × 360 gelas = 720 ribu rupiah per hari
        `,
        { caption: 'Keseimbangan setelah pungutan Rp2.000 per gelas. Angkanya ilustrasi.' },
      ),
      p(
        'Sebelum pajak, pembeli membayar dan kedai menerima harga yang sama, Rp18.000. Setelah pajak muncul dua harga. Pembeli membayar Rp19.000, naik Rp1.000. Kedai menerima Rp17.000 setelah menyetor pajak, turun Rp1.000. Selisih kedua harga itu Rp2.000, persis sebesar pajaknya. Dalam kasus ini beban pajak terbagi rata, separuh untuk pembeli dan separuh untuk kedai.',
      ),
      p(
        'Perhatikan juga jumlahnya. Penjualan turun dari 400 ke 360 gelas. Penerimaan pajak dihitung dari 360 gelas yang masih terjual, yaitu Rp720.000 sehari, bukan dari 400 gelas sebelum pajak. Transaksi 40 gelas yang hilang tidak menghasilkan penerimaan bagi siapa pun, dan kerugian dari transaksi yang hilang itu dibahas di Bab 5 dengan nama deadweight loss.',
      ),

      h2('3. Pihak yang kurang peka menanggung lebih banyak'),
      p(
        'Pembagian rata di bagian 2 bukan aturan umum. Ia terjadi karena permintaan dan penawaran kopi susu kebetulan sama curamnya, 40 gelas untuk setiap Rp1.000. Coba ganti permintaannya dengan dua garis lain yang sama-sama melewati keseimbangan semula, Rp18.000 dan 400 gelas, sedangkan penawaran dan pajaknya tetap.',
      ),
      code(
        'text',
        `
        permintaan kurang peka, Qd = 580 - 10P
          580 - 10P = 40P - 400
                980 = 50P
                  P = 19,6 dan Q = 384 gelas

        permintaan peka, Qd = 2.560 - 120P
          2.560 - 120P = 40P - 400
                 2.960 = 160P
                     P = 18,5 dan Q = 340 gelas
        `,
        { caption: 'Keseimbangan setelah pajak dengan dua permintaan lain. Angkanya ilustrasi.' },
      ),
      table(
        ['Permintaan', 'Pembeli membayar', 'Kedai menerima', 'Bagian pembeli', 'Jumlah terjual'],
        [
          ['`Qd = 580 - 10P`, kurang peka', 'Rp19.600', 'Rp17.600', '80 persen', '384 gelas'],
          ['`Qd = 1.120 - 40P`, model Bab 3', 'Rp19.000', 'Rp17.000', '50 persen', '360 gelas'],
          ['`Qd = 2.560 - 120P`, peka', 'Rp18.500', 'Rp16.500', '25 persen', '340 gelas'],
        ],
        'Pajak Rp2.000 per gelas dengan tiga permintaan dan penawaran `Qs = 40P - 320`. Angkanya ilustrasi.',
      ),
      image(
        '/images/ekonomi/beban-pajak.png',
        'Dua panel berdampingan dengan harga dalam ribu rupiah di sumbu tegak dan jumlah gelas per hari di sumbu datar. Di setiap panel, garis biru adalah permintaan, garis oranye utuh penawaran tanpa pajak, dan garis oranye putus-putus penawaran dengan pajak. Panel kiri berjudul pembeli kurang peka dengan permintaan yang sangat curam, harga pembeli naik dari 18 ke 19,6 sedangkan harga penjual turun ke 17,6. Panel kanan berjudul pembeli peka dengan permintaan yang landai, harga pembeli hanya naik ke 18,5 sedangkan harga penjual turun ke 16,5.',
        640,
        440,
        'Garis tegak hitam di setiap panel adalah pajak Rp2.000. Letaknya terhadap harga semula menunjukkan siapa yang menanggung lebih banyak. Diagram digambar dengan matplotlib dari persamaan di atas.',
      ),
      p(
        'Polanya jelas. Saat pembeli kurang peka, mereka menanggung Rp1.600 dari Rp2.000, yaitu 80 persen. Pembeli tidak banyak berkurang walaupun harga naik, jadi kedai bisa meneruskan sebagian besar pajak ke harga. Saat pembeli peka, mereka hanya menanggung Rp500, yaitu 25 persen. Kedai yang mencoba menaikkan harga akan kehilangan banyak pembeli, jadi kedailah yang menanggung Rp1.500 lewat harga yang diterimanya turun ke Rp16.500. Dengan metode titik tengah antara Rp18.000 dan harga pembeli yang baru, elastisitas ketiga permintaan itu 0,48, 1,95, dan 5,92.',
      ),
      p(
        'Aturannya bisa ditulis dengan aljabar ringan. Sebut kemiringan permintaan dan penawaran sebagai berapa gelas berubah untuk setiap Rp1.000, tanpa tanda minus. Untuk garis lurus yang melewati keseimbangan semula, bagian pajak yang ditanggung pembeli adalah berikut.',
      ),
      code(
        'text',
        `
        bagian pembeli = kemiringan penawaran / (kemiringan penawaran + kemiringan permintaan)

        kurang peka   40 / (40 + 10)  = 0,80, atau 80 persen
        model Bab 3   40 / (40 + 40)  = 0,50, atau 50 persen
        peka          40 / (40 + 120) = 0,25, atau 25 persen
        `,
        { caption: 'Bagian pajak yang ditanggung pembeli dari kemiringan kedua kurva.' },
      ),
      p(
        'Karena ketiga permintaan dan penawarannya melewati titik yang sama, Rp18.000 dan 400 gelas, membandingkan kemiringan di titik itu sama dengan membandingkan elastisitasnya. Jadi aturannya bisa dibaca dalam bahasa elastisitas. Pihak yang kurang elastis menanggung bagian pajak yang lebih besar. Pihak yang lebih elastis bisa menghindar, pembeli dengan berhenti membeli, penjual dengan berhenti menjual.',
      ),

      h2('4. Siapa yang menyetor tidak menentukan siapa yang menanggung'),
      p(
        'Seandainya aturannya diubah sehingga mahasiswa yang wajib menyetor Rp2.000 untuk setiap gelas, misalnya lewat aplikasi kampus. Apakah kedai lalu bebas dari beban? Kali ini yang bergeser adalah permintaan. Mahasiswa yang dulu mau membayar Rp18.000 kepada kedai kini hanya mau membayar Rp16.000 kepada kedai, karena Rp2.000 harus disetor sendiri. Dengan P sebagai harga yang diterima kedai, permintaannya menjadi `Qd = 1.120 - 40 × (P + 2)`, yaitu `Qd = 1.040 - 40P`.',
      ),
      code(
        'text',
        `
        1.040 - 40P = 40P - 320
              1.360 = 80P
                  P = 17 ribu, harga yang diterima kedai
              P + 2 = 19 ribu, yang dibayar mahasiswa termasuk setoran
                  Q = 40 × 17 - 320 = 360 gelas
        `,
        { caption: 'Pungutan yang sama bila disetor pembeli. Angkanya ilustrasi.' },
      ),
      p(
        'Hasilnya sama persis dengan bagian 2. Kedai menerima Rp17.000, mahasiswa membayar Rp19.000 seluruhnya, dan 360 gelas terjual. Siapa yang menyetor ke negara mengubah siapa yang berurusan dengan petugas pajak, tetapi tidak mengubah siapa yang menanggung. Yang menentukan pembagian beban hanyalah elastisitas permintaan dan penawaran.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan pungutannya dinaikkan menjadi Rp4.000 per gelas di pasar kopi susu Bab 3. Hitung harga yang dibayar pembeli, harga yang diterima kedai, jumlah yang terjual, dan penerimaan pajak. Apakah penerimaan pajak naik dua kali lipat?',
      ),
      code(
        'text',
        `
        Qs = 40 × (P - 4) - 320 = 40P - 480
        1.120 - 40P = 40P - 480
              1.600 = 80P
                  P = 20 ribu untuk pembeli, 16 ribu untuk kedai
                  Q = 1.120 - 40 × 20 = 320 gelas

        penerimaan pajak   4 ribu × 320 gelas = 1.280 ribu rupiah per hari
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Pungutannya dua kali lipat, tetapi penerimaannya naik dari Rp720.000 ke Rp1.280.000, tidak sampai dua kali lipat. Penyebabnya, jumlah yang terjual ikut turun dari 360 ke 320 gelas. Semakin tinggi pajak per unit, semakin banyak transaksi yang hilang, dan semakin kecil tambahan penerimaan dari setiap kenaikan.',
      ),

      h2('Rangkuman'),
      ul(
        'Pajak per unit yang disetor penjual menggeser penawaran ke atas sebesar pajaknya, sama seperti kenaikan biaya per unit.',
        'Setelah pajak ada dua harga, yang dibayar pembeli dan yang diterima penjual. Selisihnya selalu sama dengan pajak.',
        'Pihak yang kurang elastis menanggung bagian pajak yang lebih besar.',
        'Untuk garis lurus yang melewati keseimbangan semula, bagian pembeli sama dengan kemiringan penawaran dibagi jumlah kedua kemiringan.',
        'Siapa yang wajib menyetor tidak menentukan siapa yang menanggung.',
        'Penerimaan pajak dihitung dari jumlah setelah pajak, sehingga menggandakan pajak tidak menggandakan penerimaan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Cukai rokok adalah pajak per unit sungguhan. Tarifnya ditulis dalam rupiah per batang, misalnya Rp1.231 per batang untuk sigaret kretek mesin golongan I pada 2024 dan 2025, seperti tabel di sub-bab 1.4. Pasal 7 UU Cukai, sebagaimana diubah UU 39 Tahun 2007, menetapkan bahwa cukai atas barang kena cukai yang dibuat di Indonesia dilunasi pada saat pengeluaran barang kena cukai dari pabrik atau tempat penyimpanan, dengan cara pembayaran, pelekatan pita cukai, atau pembubuhan tanda pelunasan cukai lainnya. Uangnya sampai ke negara sebelum rokok sampai ke tangan perokok.',
      ),
      p(
        'Bagian 4 sudah menunjukkan bahwa penyetor tidak menentukan penanggung. Pembagian bebannya ditentukan elastisitas. Dari sisi permintaan, catatan Bank Dunia di sub-bab 4.1 memberi elastisitas harga sekitar 0,52 untuk kretek dan 0,63 untuk rokok putih di Indonesia, keduanya inelastis. Kalau penawaran rokok lebih elastis daripada itu, aturan di bagian 3 berarti perokoklah yang menanggung bagian terbesar cukai lewat harga yang lebih tinggi, walaupun pabrik yang melunasinya.',
      ),
      p(
        'Ada batas yang perlu dikatakan terus terang. Elastisitas penawaran rokok Indonesia tidak ada di dokumen yang dirujuk bab ini, jadi kesimpulannya berhenti pada syarat tadi. Pasar rokok juga punya hal yang tidak ada di model kopi susu, misalnya tarif yang berbeda untuk setiap jenis dan golongan, dan perokok yang bisa pindah ke jenis yang lebih murah seperti dibahas di sub-bab 4.4. Model ini menjelaskan arah dan logikanya, bukan angka pasti pembagian cukai di Indonesia.',
      ),
      p(
        'Ketegangan dari sub-bab 1.4 kini lengkap. Permintaan rokok yang inelastis membuat kenaikan cukai menambah penerimaan, seperti di sub-bab 4.2, dan membuat beban cukai cenderung jatuh pada perokok, seperti di sub-bab ini. Permintaan yang sama juga berarti konsumsi turun dalam persen yang lebih kecil daripada kenaikan harganya. Tidak ada tarif yang sekaligus memberi penerimaan terbesar dan penurunan konsumsi terbesar.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Perdebatan tentang pajak sering berhenti pada siapa yang membayar ke kas negara.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Cukai dilunasi pabrik, jadi perokok tidak menanggungnya"',
            'Menurut Pasal 7 UU Cukai, cukai memang dilunasi saat rokok keluar dari pabrik',
            'Penyetor tidak menentukan penanggung. Dengan permintaan rokok yang inelastis, sebagian besar beban cenderung jatuh pada perokok',
          ],
          [
            '"Pajak selalu diteruskan seluruhnya ke pembeli"',
            'Harga sering naik setelah pajak naik',
            'Pembeli menanggung seluruhnya hanya bila permintaan inelastis sempurna atau penawaran elastis sempurna. Di model kopi susu, pembeli menanggung 25 sampai 80 persen',
          ],
          [
            '"Harga naik persis sebesar pajaknya"',
            'Pajak Rp2.000 terdengar seperti harga naik Rp2.000',
            'Harga pembeli naik kurang dari pajaknya selama penjual ikut menanggung. Di model Bab 3 harga hanya naik Rp1.000',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung beban pajak biasanya terjadi pada kurva yang digeser dan jumlah yang dipakai.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Bingung kurva mana yang digeser',
            'Pajak terasa sebagai urusan pembeli',
            'Pajak yang disetor penjual menggeser penawaran, pajak yang disetor pembeli menggeser permintaan. Hasil akhirnya tetap sama',
          ],
          [
            'Menghitung penerimaan pajak dengan jumlah sebelum pajak',
            'Jumlah semula yang paling mudah diingat',
            'Rp2.000 dikali 400 gelas memberi Rp800.000, padahal yang terjual setelah pajak hanya 360 gelas, sehingga penerimaannya Rp720.000',
          ],
          [
            'Mengira harga yang diterima penjual sama dengan harga di menu',
            'Hanya ada satu harga di papan menu',
            'Harga di menu adalah harga pembeli. Yang diterima kedai adalah harga itu dikurangi pajak',
          ],
          [
            'Memakai rumus kemiringan untuk kurva yang tidak bertemu di titik yang sama',
            'Rumus bagian pembeli terlihat berlaku di mana saja',
            'Rumus kemiringan itu setara dengan elastisitas hanya bila kedua kurva melewati titik keseimbangan semula yang sama',
          ],
        ],
      ),

      references(
        {
          label: '5.3 Elasticity and Pricing',
          href: 'https://openstax.org/books/principles-economics-3e/pages/5-3-elasticity-and-pricing',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang elastisitas dan harga',
        },
        {
          label:
            'UU No. 39 Tahun 2007 tentang Perubahan atas Undang-Undang Nomor 11 Tahun 1995 tentang Cukai',
          href: 'https://peraturan.bpk.go.id/Details/39962/uu-no-39-tahun-2007',
          source: 'JDIH BPK',
          note: 'Pasal 7 tentang pelunasan cukai saat barang keluar dari pabrik',
        },
        {
          label: 'PMK No. 97 Tahun 2024',
          href: 'https://peraturan.bpk.go.id/Details/311469/pmk-no-97-tahun-2024',
          source: 'JDIH BPK',
          note: 'Tarif sigaret kretek mesin golongan I tidak berubah pada 2025',
        },
        {
          label:
            'Is Tobacco Taxation Regressive? Evidence on Public Health, Domestic Resource Mobilization, and Equity Improvements',
          href: 'https://documents1.worldbank.org/curated/en/893811554737147697/pdf/Is-Tobacco-Taxation-Regressive-Evidence-on-Public-Health-Domestic-Resource-Mobilization-and-Equity-Improvements.pdf',
          source: 'World Bank, April 2019',
          note: 'Elastisitas harga kretek dan rokok putih di Indonesia',
        },
      ),
    ],
  ),
];
