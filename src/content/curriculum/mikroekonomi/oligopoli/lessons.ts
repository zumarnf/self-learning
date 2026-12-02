import { callout, code, h2, image, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Mikroekonomi — Chapter 5, five lessons.
 *
 * The markets between perfect competition and monopoly. 5.1 follows Pak Hendra, pushed out of the
 * station by the auction of Bab 4, to a kedai near the campus, where many sellers offer slightly
 * different coffee: monopolistic competition, its short-run profit, entry down to a tangency, excess
 * capacity, and the trademark law that protects a product's difference. 5.2 to 5.4 return to the
 * station market of Bab 3 and Bab 4 with two operators instead of one: the cartel and the temptation
 * to cheat, the prisoner's dilemma and repeated play, and the Nash equilibrium with best responses,
 * several equilibria, and threats that are not credible. 5.5 reads two KPPU cartel rulings with the
 * same tools. Every constant is in plans/jalur-ekonomi/alat/grafik.py, and
 * plans/jalur-ekonomi/hitung/mikro5.py recomputes every result.
 *
 * OpenStax is cited by section title only (planning.md, K18). Real cases come from UU 20/2016 on
 * trademarks as amended by UU 6/2023, two EIA pages on OPEC and on 2023 oil output, the Nobel
 * explanations for 1994 and 2005, UU 5/1999 with the amendments of UU 6/2023, and KPPU's rulings in
 * cases 02/KPPU-I/2016 on broiler parent stock and 15/KPPU-I/2019 on domestic air fares.
 */
export const lessons: LessonDraft[] = [
  written(
    'persaingan-monopolistik',
    'Persaingan Monopolistik',
    16,
    'Bentuk pasar dengan banyak penjual yang barangnya sejenis tetapi sedikit berbeda, kenapa setiap penjual menghadapi permintaan yang menurun tetapi landai, laba jangka pendek yang dihapus pendatang baru sampai permintaan hanya menyentuh biaya rata-rata, kapasitas berlebih dan markup di atas biaya marginal, serta Undang-Undang Merek yang melindungi pembeda sebuah produk.',
    [
      p(
        'Setelah hak menjual kopi di stasiun jatuh ke tangan Kopi Tunggal, Pak Hendra harus mencari tempat baru. Ia menyewa ruko kecil di dekat kampus dan membuka kedai dengan dua belas kursi, satu mesin espresso, dan menu andalan kopi susu gula aren racikannya sendiri. Di jalan yang sama sudah ada tujuh kedai lain. Ada yang terkenal karena latte-nya, ada yang murah tetapi sempit, dan ada yang buka sampai tengah malam.',
      ),
      p(
        'Dimas, yang kuliah malam di kampus itu, heran. "Di stasiun dulu Bapak tidak bisa menaikkan harga sedikit pun. Sekarang Bapak memasang Rp17.000 dan pembeli tetap datang, padahal kedai sebelah cuma Rp15.000." Pak Hendra tertawa. "Kopi saya kan beda." Sub-bab ini menjelaskan kenapa kalimat sederhana itu mengubah cara sebuah penjual menentukan harga, dan kenapa labanya tetap tidak bertahan lama.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Kedai Pak Hendra dan semua angkanya adalah ilustrasi. Setiap gelas tambahan berbiaya Rp8.000 untuk bahan, sama dengan bahan kios di Bab 2. Biaya tetapnya Rp1.800.000 sehari untuk sewa ruko, gaji barista, mesin, dan laba normal Pak Hendra, dan kursi serta mesinnya cukup untuk 600 gelas sehari. Undang-Undang Merek yang dibahas di studi kasus adalah peraturan resmi.',
      ),

      terms(
        {
          term: 'persaingan monopolistik (monopolistic competition)',
          meaning:
            'Bentuk pasar dengan banyak penjual yang menjual barang sejenis tetapi sedikit berbeda satu sama lain, dan siapa pun bebas masuk atau keluar. Contohnya kedai kopi di sekitar kampus, yang semuanya menjual kopi tetapi berbeda rasa, suasana, dan letaknya.',
        },
        {
          term: 'diferensiasi produk (product differentiation)',
          meaning:
            'Usaha membuat barang terasa berbeda dari barang pesaing di mata pembeli, lewat rasa, mutu, letak, layanan, atau merek. Contohnya kopi susu gula aren racikan Pak Hendra yang tidak dijual kedai lain di jalan itu.',
        },
        {
          term: 'markup',
          meaning:
            'Selisih antara harga jual dan biaya marginal, yaitu berapa rupiah harga berada di atas biaya membuat satu unit tambahan. Contohnya kedai yang menjual kopi Rp14.000 dengan bahan Rp8.000 punya markup Rp6.000 per gelas.',
        },
        {
          term: 'kapasitas berlebih (excess capacity)',
          meaning:
            'Keadaan ketika penjual memproduksi lebih sedikit daripada jumlah yang memberi biaya rata-rata terendah, sehingga sebagian kursi dan mesinnya menganggur. Contohnya kedai yang sanggup membuat 600 gelas tetapi hanya menjual 300 gelas sehari.',
        },
        {
          term: 'titik singgung (tangency)',
          meaning:
            'Titik ketika garis permintaan hanya menyentuh kurva biaya rata-rata tanpa memotongnya. Di titik itu harga sama dengan biaya rata-rata, dan pada harga lain mana pun penjual rugi. Contohnya Rp14.000 dan 300 gelas pada kedai Pak Hendra setelah pesaing baru masuk.',
        },
        {
          term: 'merek (trademark)',
          meaning:
            'Menurut Undang-Undang Merek, tanda yang dapat ditampilkan secara grafis seperti gambar, logo, nama, kata, huruf, angka, atau susunan warna, untuk membedakan barang atau jasa seseorang atau badan hukum dalam kegiatan perdagangan. Contohnya nama dan logo sebuah jaringan kedai kopi.',
        },
      ),

      h2('1. Banyak penjual, barang yang berbeda'),
      p(
        'Bab 3 membahas pasar dengan banyak penjual yang menjual barang sama persis, sehingga tidak ada yang bisa memilih harga. Bab 4 membahas kebalikannya, satu penjual tanpa pengganti dekat. Kebanyakan pasar yang kita temui sehari-hari berada di antara keduanya. Kedai kopi, warung makan, salon, toko pakaian, dan bimbingan belajar semuanya punya banyak penjual, tetapi barang atau jasa setiap penjual tidak benar-benar sama.',
      ),
      p(
        'Bentuk pasar seperti ini disebut persaingan monopolistik. Namanya menggabungkan dua hal yang tampak bertentangan. Ada unsur persaingan, karena penjualnya banyak dan siapa pun boleh membuka usaha baru. Ada unsur monopoli, karena setiap penjual adalah satu-satunya penjual untuk versi barangnya sendiri. Hanya Pak Hendra yang menjual kopi susu gula aren racikannya, walaupun tujuh kedai lain juga menjual kopi.',
      ),
      p(
        'Pembedanya bisa berupa rasa, letak yang paling dekat dengan gerbang kampus, layanan seperti wifi dan colokan listrik, jam buka, atau sekadar nama yang sudah dikenal. Pembeli yang peduli pada pembeda itu bersedia membayar sedikit lebih mahal. Pembeli yang tidak peduli akan pindah ke kedai yang lebih murah.',
      ),
      table(
        ['Bentuk pasar', 'Jumlah penjual', 'Barang', 'Hambatan masuk', 'Kekuatan atas harga'],
        [
          ['Persaingan sempurna', 'Sangat banyak', 'Sama persis', 'Tidak ada', 'Tidak ada'],
          [
            'Persaingan monopolistik',
            'Banyak',
            'Sejenis tetapi berbeda',
            'Rendah',
            'Kecil, karena ada pengganti dekat',
          ],
          [
            'Oligopoli',
            'Sedikit',
            'Sama atau berbeda',
            'Tinggi',
            'Besar, tetapi bergantung pada langkah pesaing',
          ],
          ['Monopoli', 'Satu', 'Tanpa pengganti dekat', 'Sangat tinggi', 'Paling besar'],
        ],
        'Empat bentuk pasar. Oligopoli dibahas mulai sub-bab 5.2.',
      ),

      h2('2. Permintaan yang menurun tetapi landai'),
      p(
        'Karena kopinya berbeda, Pak Hendra tidak kehilangan semua pembeli ketika menaikkan harga. Penggemar gula aren tetap datang. Inilah perbedaannya dengan kios di Bab 3, yang permintaannya mendatar sehingga kenaikan harga sedikit saja membuat semua pembeli pindah.',
      ),
      p(
        'Tetapi Pak Hendra juga bukan Kopi Tunggal. Tujuh kedai lain adalah pengganti yang dekat, sehingga setiap kenaikan harga membuat cukup banyak pembeli pindah. Permintaannya menurun, tetapi jauh lebih landai daripada permintaan yang dihadapi monopolis. Dalam ilustrasi ini, permintaan kedai Pak Hendra adalah `Qd = 1.300 - 50P`, dengan `P` dalam ribu rupiah. Setiap kenaikan Rp1.000 membuat 50 pembeli sehari pindah ke kedai lain.',
      ),
      code(
        'text',
        `
        Qd pada Rp17.000 = 1.300 - 50 × 17 = 450 gelas
        Qd pada Rp18.000 = 1.300 - 50 × 18 = 400 gelas
        `,
        { caption: 'Permintaan kedai Pak Hendra sebelum ada pesaing baru. Angkanya ilustrasi.' },
      ),
      p(
        'Permintaan ini juga bergantung pada kedai-kedai lain. Kalau kedai sebelah menurunkan harga atau membuka cabang di seberang jalan, sebagian pembeli Pak Hendra pindah, dan seluruh garis permintaannya bergeser ke kiri. Pergeseran inilah yang menjadi inti bagian 4.',
      ),

      h2('3. Laba di jangka pendek'),
      p(
        'Karena menghadapi permintaan yang menurun, Pak Hendra memakai aturan yang sama dengan monopolis di sub-bab 4.2. Setiap kali ingin menjual lebih banyak, ia harus menurunkan harga untuk semua pembelinya, jadi pendapatan marginalnya lebih kecil daripada harga. Jumlah terbaik ada di tempat pendapatan marginal sama dengan biaya marginal Rp8.000. Tabel berikut menghitung laba pada beberapa harga.',
      ),
      table(
        ['Harga', 'Gelas per hari', 'Pendapatan total', 'Biaya total', 'Laba ekonomi'],
        [
          ['Rp20.000', '300', 'Rp6.000.000', 'Rp4.200.000', 'Rp1.800.000'],
          ['Rp19.000', '350', 'Rp6.650.000', 'Rp4.600.000', 'Rp2.050.000'],
          ['Rp18.000', '400', 'Rp7.200.000', 'Rp5.000.000', 'Rp2.200.000'],
          ['Rp17.000', '450', 'Rp7.650.000', 'Rp5.400.000', 'Rp2.250.000'],
          ['Rp16.000', '500', 'Rp8.000.000', 'Rp5.800.000', 'Rp2.200.000'],
          ['Rp15.000', '550', 'Rp8.250.000', 'Rp6.200.000', 'Rp2.050.000'],
          ['Rp14.000', '600', 'Rp8.400.000', 'Rp6.600.000', 'Rp1.800.000'],
        ],
        'Laba kedai Pak Hendra sebelum pesaing baru masuk. Biaya total adalah Rp1.800.000 ditambah Rp8.000 untuk setiap gelas. Angkanya ilustrasi.',
      ),
      p(
        'Laba terbesar ada pada Rp17.000 dengan 450 gelas. Pendapatan marginal menjelaskan kenapa. Turun dari Rp18.000 ke Rp17.000 menambah 50 gelas dan menambah pendapatan Rp450.000, atau Rp9.000 per gelas, lebih besar daripada biaya Rp8.000. Turun lagi ke Rp16.000 juga menambah 50 gelas tetapi hanya menambah pendapatan Rp350.000, atau Rp7.000 per gelas, lebih kecil daripada biayanya.',
      ),
      code(
        'text',
        `
        Rp18.000 ke Rp17.000 : tambahan pendapatan Rp450.000 untuk 50 gelas = Rp9.000 per gelas
        Rp17.000 ke Rp16.000 : tambahan pendapatan Rp350.000 untuk 50 gelas = Rp7.000 per gelas

        biaya total rata-rata pada 450 gelas = Rp8.000 + Rp1.800.000 ÷ 450 = Rp12.000
        laba ekonomi = (Rp17.000 - Rp12.000) × 450 = Rp2.250.000 sehari
        `,
        { caption: 'Pendapatan marginal dan laba kedai Pak Hendra. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/kedai-jangka-pendek.png',
        'Diagram dengan jumlah gelas per hari di sumbu datar dan rupiah per gelas dalam ribu di sumbu tegak. Garis biru permintaan kedai turun dari 26 ke 8 pada 900 gelas. Garis oranye pendapatan marginal turun dua kali lebih cepat. Kurva hijau biaya total rata-rata turun tajam lalu melandai sampai 11 pada kapasitas 600 gelas. Garis putus hitam pada 8 adalah biaya marginal. Pada 450 gelas, harga Rp17.000 dibaca di garis permintaan dan biaya rata-rata Rp12.000 di kurva hijau, dan persegi panjang biru muda di antara keduanya adalah laba ekonomi Rp2.250.000.',
        640,
        440,
        'Kedai Pak Hendra memakai aturan yang sama dengan monopolis, tetapi permintaannya jauh lebih landai. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),

      h2('4. Pendatang baru menghapus laba'),
      p(
        'Laba ekonomi Rp2.250.000 sehari tidak luput dari perhatian orang lain. Membuka kedai kopi tidak butuh izin khusus atau modal raksasa, cukup menyewa ruko dan membeli mesin. Maka kedai-kedai baru bermunculan di jalan itu, persis seperti kios baru yang masuk ke pujasera di sub-bab 3.4.',
      ),
      p(
        'Setiap kedai baru mengambil sebagian pembeli Pak Hendra, sehingga garis permintaannya bergeser ke kiri. Pendatang baru terus masuk selama masih ada laba ekonomi yang bisa direbut. Misalkan setelah beberapa kedai baru buka, permintaan kedai Pak Hendra tinggal `Qd = 1.000 - 50P`. Tabel berikut menghitung labanya lagi.',
      ),
      table(
        ['Harga', 'Gelas per hari', 'Pendapatan total', 'Biaya total', 'Laba ekonomi'],
        [
          ['Rp17.000', '150', 'Rp2.550.000', 'Rp3.000.000', 'rugi Rp450.000'],
          ['Rp16.000', '200', 'Rp3.200.000', 'Rp3.400.000', 'rugi Rp200.000'],
          ['Rp15.000', '250', 'Rp3.750.000', 'Rp3.800.000', 'rugi Rp50.000'],
          ['Rp14.000', '300', 'Rp4.200.000', 'Rp4.200.000', 'nol'],
          ['Rp13.000', '350', 'Rp4.550.000', 'Rp4.600.000', 'rugi Rp50.000'],
          ['Rp12.000', '400', 'Rp4.800.000', 'Rp5.000.000', 'rugi Rp200.000'],
          ['Rp11.000', '450', 'Rp4.950.000', 'Rp5.400.000', 'rugi Rp450.000'],
        ],
        'Laba kedai Pak Hendra setelah pesaing baru masuk. Angkanya ilustrasi.',
      ),
      p(
        'Kini harga terbaik Rp14.000 dengan 300 gelas, dan labanya nol. Ingat dari Bab 2 bahwa laba ekonomi nol berarti Pak Hendra tetap mendapat laba normal yang sudah dihitung di biaya tetapnya, jadi ia tidak rugi dalam arti sehari-hari. Pada harga lain mana pun, ia rugi. Pendapatan marginal tetap memberi jawaban yang sama, karena turun dari Rp15.000 ke Rp14.000 menambah Rp9.000 per gelas dan turun lagi ke Rp13.000 hanya menambah Rp7.000 per gelas.',
      ),
      code(
        'text',
        `
        biaya total rata-rata pada 300 gelas = Rp8.000 + Rp1.800.000 ÷ 300 = Rp14.000
        harga Rp14.000 sama dengan biaya rata-rata, sehingga laba ekonomi = nol
        `,
        { caption: 'Keseimbangan jangka panjang kedai Pak Hendra. Angkanya ilustrasi.' },
      ),
      p(
        'Di titik ini garis permintaan hanya menyentuh kurva biaya rata-rata, tidak memotongnya. Keadaan ini disebut titik singgung, dan ia adalah keseimbangan jangka panjang persaingan monopolistik. Tidak ada pendatang baru yang tertarik karena laba ekonominya habis, dan tidak ada kedai yang keluar karena tidak ada yang rugi.',
      ),
      image(
        '/images/ekonomi/kedai-jangka-panjang.png',
        'Diagram dengan jumlah gelas per hari di sumbu datar dan rupiah per gelas dalam ribu di sumbu tegak. Garis biru permintaan kedai kini turun dari 20. Garis oranye pendapatan marginal memotong garis putus biaya marginal pada 8 tepat di 300 gelas. Kurva hijau biaya total rata-rata menyentuh garis permintaan di satu titik, Rp14.000 dan 300 gelas. Titik hijau pada kapasitas 600 gelas menunjukkan biaya rata-rata Rp11.000, dan panah di antara 300 dan 600 gelas bertuliskan kapasitas berlebih.',
        640,
        440,
        'Setelah pesaing masuk, permintaan hanya menyentuh kurva biaya rata-rata, sehingga laba ekonomi habis. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),

      h2('5. Kapasitas berlebih dan markup'),
      p(
        'Bandingkan hasil ini dengan keseimbangan jangka panjang persaingan sempurna di sub-bab 3.5, ketika harga sama dengan biaya marginal dan sama dengan biaya rata-rata terendah. Ada dua perbedaan penting.',
      ),
      p(
        'Pertama, harga Rp14.000 lebih tinggi daripada biaya marginal Rp8.000. Selisihnya, Rp6.000 per gelas, disebut markup. Akibatnya ada pembeli yang menghargai segelas kopi lebih dari Rp8.000 tetapi kurang dari Rp14.000, yang tidak jadi membeli walaupun membuatkan kopi untuknya hanya butuh bahan Rp8.000. Persis seperti monopoli, ada sedikit deadweight loss, walaupun jauh lebih kecil karena permintaannya landai.',
      ),
      p(
        'Kedua, kedai Pak Hendra hanya menjual 300 gelas padahal kursi dan mesinnya cukup untuk 600 gelas. Kalau kapasitasnya terpakai penuh, biaya rata-ratanya hanya Rp11.000. Separuh kursinya menganggur hampir sepanjang hari. Keadaan ini disebut kapasitas berlebih.',
      ),
      code(
        'text',
        `
        markup = Rp14.000 - Rp8.000 = Rp6.000 per gelas
        biaya rata-rata pada 600 gelas = Rp8.000 + Rp1.800.000 ÷ 600 = Rp11.000
        harga yang membuat 600 gelas laku: 600 = 1.000 - 50P, sehingga P = 8, yaitu Rp8.000
        `,
        { caption: 'Markup dan biaya pada kapasitas penuh. Angkanya ilustrasi.' },
      ),
      p(
        'Kenapa Pak Hendra tidak menurunkan harga saja supaya kursinya penuh? Karena untuk menjual 600 gelas, permintaannya menuntut harga Rp8.000, jauh di bawah biaya rata-rata Rp11.000 pada jumlah itu. Setiap kedai di jalan itu terjebak dalam keadaan yang sama. Permintaan untuk kedainya sendiri terlalu kecil untuk mengisi kapasitasnya pada harga yang menutup biaya.',
      ),

      h2('6. Harga dari keragaman'),
      p(
        'Apakah persaingan monopolistik boros? Ada alasan untuk menjawab ya. Delapan kedai yang masing-masing setengah kosong bisa digantikan empat kedai yang penuh, dengan biaya per gelas yang lebih rendah. Tetapi pembeli akan kehilangan sesuatu, yaitu pilihan. Penggemar gula aren, mahasiswa yang butuh tempat buka sampai tengah malam, dan orang yang hanya ingin kedai paling dekat dengan gerbang tidak lagi mendapat yang mereka sukai.',
      ),
      p(
        'Jadi sebagian harga yang lebih tinggi adalah harga untuk keragaman. Ekonom tidak punya satu jawaban untuk berapa banyak keragaman yang paling baik. Yang jelas, ada pertukaran antara biaya rendah dari skala besar dan pilihan yang disukai pembeli, dan pertukaran yang sama menjadi dasar teori Paul Krugman tentang perdagangan yang dibahas di sub-bab 2.4.',
      ),
      p(
        'Karena kekuatan atas harga datang dari pembeda, penjual di pasar seperti ini berusaha keras memperkuat pembedanya. Mereka beriklan, menghias tempat, membuat menu musiman, dan menjaga nama baik mereknya. Sebagian usaha itu memberi informasi yang berguna bagi pembeli, seperti harga, letak, dan menu. Sebagian lain hanya membangun citra. Studi kasus sub-bab ini membahas aturan yang melindungi pembeda paling penting, yaitu merek.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan dua kedai di jalan itu tutup, dan permintaan kedai Pak Hendra naik menjadi `Qd = 1.200 - 50P`. Biayanya tidak berubah. Berapa harga, jumlah gelas, biaya rata-rata, dan laba ekonominya? Apakah keadaan ini akan bertahan?',
      ),
      table(
        ['Harga', 'Gelas per hari', 'Pendapatan total', 'Biaya total', 'Laba ekonomi'],
        [
          ['Rp17.000', '350', 'Rp5.950.000', 'Rp4.600.000', 'Rp1.350.000'],
          ['Rp16.000', '400', 'Rp6.400.000', 'Rp5.000.000', 'Rp1.400.000'],
          ['Rp15.000', '450', 'Rp6.750.000', 'Rp5.400.000', 'Rp1.350.000'],
        ],
        'Jawaban Coba sendiri. Angkanya ilustrasi.',
      ),
      p(
        'Harga terbaik Rp16.000 dengan 400 gelas. Biaya rata-ratanya Rp8.000 ditambah Rp1.800.000 dibagi 400, yaitu Rp12.500, sehingga laba ekonominya Rp3.500 per gelas dikali 400 gelas, yaitu Rp1.400.000 sehari. Keadaan ini tidak bertahan. Laba itu akan menarik kedai baru sampai permintaan Pak Hendra kembali hanya menyentuh kurva biaya rata-ratanya.',
      ),

      h2('Rangkuman'),
      ul(
        'Persaingan monopolistik punya banyak penjual, barang yang sejenis tetapi berbeda, dan pasar yang bebas dimasuki.',
        'Karena barangnya berbeda, setiap penjual menghadapi permintaan sendiri yang menurun tetapi landai, lalu memilih jumlah saat pendapatan marginal sama dengan biaya marginal.',
        'Laba ekonomi di jangka pendek menarik pendatang baru, yang menggeser permintaan setiap penjual ke kiri sampai permintaan hanya menyentuh kurva biaya rata-rata.',
        'Di keseimbangan jangka panjang, harga di atas biaya marginal dan penjual punya kapasitas berlebih, berbeda dengan persaingan sempurna.',
        'Biaya yang lebih tinggi itu sebagian adalah harga untuk keragaman pilihan yang dihargai pembeli.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Pembeda yang paling mudah dikenali adalah merek, dan Indonesia mengaturnya dalam Undang-Undang Nomor 20 Tahun 2016 tentang Merek dan Indikasi Geografis, yang beberapa pasalnya diubah dengan Undang-Undang Nomor 6 Tahun 2023 tentang Cipta Kerja. Pasal 1 mengartikan merek sebagai tanda yang dapat ditampilkan secara grafis, misalnya gambar, logo, nama, kata, huruf, angka, atau susunan warna, untuk membedakan barang atau jasa yang diproduksi oleh orang atau badan hukum dalam kegiatan perdagangan.',
      ),
      p(
        'Kata kuncinya adalah membedakan. Pasal 20 setelah perubahan Cipta Kerja menyatakan merek tidak dapat didaftar antara lain jika tidak memiliki daya pembeda, atau jika merupakan nama umum. Penjelasan pasal itu memberi contoh yang sangat dekat dengan sub-bab ini, yaitu merek "warung kopi" untuk kafe dan "rumah makan" untuk restoran. Siapa pun boleh menjual kopi dan menyebut tempatnya warung kopi. Yang dilindungi hanyalah tanda yang membuat satu penjual berbeda dari penjual lain.',
      ),
      p(
        'Pasal 21 menolak permohonan merek yang mempunyai persamaan pada pokoknya atau keseluruhannya dengan merek terdaftar milik pihak lain untuk barang atau jasa sejenis. Dengan kata lain, undang-undang menjaga agar pembeda itu tidak bisa ditiru. Pembeli yang menyukai sebuah kedai bisa menemukannya lagi, dan penjual punya alasan untuk menjaga mutu di balik namanya.',
      ),
      p(
        'Bandingkan dengan paten di sub-bab 4.1. Menurut Pasal 35, merek terdaftar mendapat perlindungan hukum 10 tahun sejak tanggal penerimaan, dan jangka waktu itu dapat diperpanjang untuk jangka waktu yang sama. Paten justru dibatasi 20 tahun dan tidak dapat diperpanjang. Perbedaannya masuk akal dalam bahasa bab ini. Paten melarang orang lain membuat barang yang sama, sehingga menciptakan monopoli. Merek hanya melarang orang lain memakai tanda yang sama, sementara siapa pun tetap boleh membuat kopi susu gula aren dengan nama lain. Merek melindungi diferensiasi, bukan menutup pasar.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Pasar yang ramai penjual sering dikira sama dengan persaingan sempurna.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kalau penjualnya banyak, tidak ada yang bisa mengatur harga"',
            'Persaingan sempurna juga punya banyak penjual',
            'Karena barangnya berbeda, setiap kedai punya permintaan sendiri yang menurun. Pak Hendra bisa memasang Rp17.000 walaupun kedai sebelah Rp15.000',
          ],
          [
            '"Kedai yang ramai pasti untung besar"',
            'Antrean terlihat seperti laba',
            'Di jangka panjang pendatang baru menghapus laba ekonomi. Pada Rp14.000 dan 300 gelas, kedai Pak Hendra hanya menutup biayanya termasuk laba normal',
          ],
          [
            '"Kursi kosong berarti pengelolaannya buruk"',
            'Kapasitas yang menganggur terlihat boros',
            'Kapasitas berlebih adalah ciri keseimbangan persaingan monopolistik. Mengisi 600 kursi butuh harga Rp8.000, jauh di bawah biaya rata-rata Rp11.000',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan di sub-bab ini biasanya datang dari mencampur aturan persaingan sempurna dan monopoli.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyamakan persaingan monopolistik dengan monopoli',
            'Namanya mengandung kata monopoli',
            'Penjualnya banyak dan siapa pun bebas masuk. Kekuatan atas harga hanya berlaku untuk versi barangnya sendiri, dan laba ekonominya habis di jangka panjang',
          ],
          [
            'Mengira keseimbangan jangka panjang terjadi di biaya rata-rata terendah',
            'Begitulah hasil persaingan sempurna di Bab 3',
            'Di persaingan monopolistik, harga sama dengan biaya rata-rata di titik singgung, yang masih di bagian kurva yang menurun. Rp14.000 lebih tinggi daripada Rp11.000 pada kapasitas penuh',
          ],
          [
            'Memasang harga sama dengan biaya marginal',
            'Aturan itu dipelajari di Bab 3',
            'Penjual yang menghadapi permintaan menurun memakai pendapatan marginal sama dengan biaya marginal. Harga Rp8.000 tidak menutup biaya tetap Rp1.800.000',
          ],
        ],
      ),

      references(
        {
          label: '10.1 Monopolistic Competition',
          href: 'https://openstax.org/books/principles-economics-3e/pages/10-1-monopolistic-competition',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang persaingan monopolistik',
        },
        {
          label: 'UU No. 20 Tahun 2016 tentang Merek dan Indikasi Geografis',
          href: 'https://peraturan.bpk.go.id/Details/37595/uu-no-20-tahun-2016',
          source: 'JDIH BPK',
          note: 'Pasal 1, Pasal 21, dan Pasal 35 tentang pengertian merek, penolakan merek yang mirip, dan jangka waktu perlindungan',
        },
        {
          label:
            'UU No. 6 Tahun 2023 tentang Penetapan Peraturan Pemerintah Pengganti Undang-Undang Nomor 2 Tahun 2022 tentang Cipta Kerja menjadi Undang-Undang',
          href: 'https://peraturan.bpk.go.id/Details/246523/uu-no-6-tahun-2023',
          source: 'JDIH BPK',
          note: 'Pasal 108 yang mengubah Pasal 20 Undang-Undang Merek, beserta penjelasannya',
        },
      ),
    ],
  ),

  written(
    'oligopoli-dan-kartel',
    'Oligopoli dan Kartel',
    13,
    'Pasar dengan sedikit penjual yang saling memperhatikan, kartel yang membuat beberapa penjual bertindak seperti satu monopolis, godaan setiap anggota untuk diam-diam menjual lebih banyak, perbandingan hasil kartel, dua penjual yang jalan sendiri, dan persaingan sempurna, serta OPEC plus di pasar minyak dunia.',
    [
      p(
        'Lima tahun berlalu dan hak eksklusif Kopi Tunggal di stasiun berakhir. Kali ini pengelola stasiun memutuskan memberi hak menjual kopi kepada dua perusahaan, Kopi Tunggal dan pendatang baru bernama Kopi Peron. Keduanya menjual kopi susu yang sama, dengan biaya yang sama, Rp16.000 per gelas, kepada penumpang yang sama dengan permintaan `Qd = 16.800 - 600P`.',
      ),
      p(
        'Dimas kini bekerja paruh waktu di Kopi Peron. Pada hari pertama, manajernya bertanya, "Berapa gelas yang harus kita siapkan setiap pagi?" Dimas sadar pertanyaan itu tidak bisa dijawab seperti di Bab 4. Kopi Tunggal dulu cukup melihat permintaan. Kopi Peron harus menebak juga apa yang akan dilakukan Kopi Tunggal, sementara Kopi Tunggal sedang menebak Kopi Peron.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab 5.2 sampai 5.4',
        'Kopi Peron, pembagian hak menjual kepada dua perusahaan, dan semua angkanya adalah ilustrasi. Permintaan dan biaya per gelas sama dengan Bab 4, sehingga hasilnya bisa dibandingkan langsung dengan monopoli Kopi Tunggal. Data OPEC plus di studi kasus berasal dari U.S. Energy Information Administration.',
      ),

      terms(
        {
          term: 'oligopoli (oligopoly)',
          meaning:
            'Bentuk pasar dengan sedikit penjual yang masing-masing cukup besar, sehingga keputusan satu penjual mengubah keadaan penjual lain. Contohnya dua operator kopi di stasiun, atau beberapa kelompok maskapai yang menguasai penerbangan dalam negeri.',
        },
        {
          term: 'duopoli (duopoly)',
          meaning:
            'Oligopoli dengan tepat dua penjual. Contohnya Kopi Tunggal dan Kopi Peron di stasiun.',
        },
        {
          term: 'saling ketergantungan (interdependence)',
          meaning:
            'Keadaan ketika laba sebuah penjual bergantung bukan hanya pada keputusannya sendiri tetapi juga pada keputusan pesaingnya. Contohnya laba Kopi Peron yang turun ketika Kopi Tunggal menambah gelas yang dijualnya.',
        },
        {
          term: 'kartel (cartel)',
          meaning:
            'Kelompok penjual yang bersepakat mengatur harga, jumlah produksi, atau pembagian pasar supaya bersama-sama bertindak seperti satu monopolis. Contohnya kesepakatan dua operator kopi untuk masing-masing menjual 1.800 gelas sehari. Di Indonesia perjanjian seperti ini dilarang undang-undang.',
        },
        {
          term: 'kolusi (collusion)',
          meaning:
            'Kerja sama antarpesaing untuk menghindari persaingan, baik lewat perjanjian tertulis, lisan, maupun tanpa kata-kata. Contohnya dua penjual yang sama-sama menahan diskon setelah saling memantau harga.',
        },
        {
          term: 'target produksi (production target)',
          meaning:
            'Batas jumlah yang boleh diproduksi setiap anggota dalam sebuah kesepakatan pembatasan produksi. Contohnya batas berapa banyak minyak yang boleh diproduksi setiap negara anggota OPEC.',
        },
      ),

      h2('1. Sedikit penjual yang saling memperhatikan'),
      p(
        'Di Bab 3, Pak Hendra tidak perlu memikirkan kios lain. Penjualannya terlalu kecil untuk menggerakkan harga pasar. Di Bab 4, Kopi Tunggal tidak punya pesaing untuk dipikirkan. Di pasar dengan dua operator, keadaannya berbeda dari keduanya. Setiap operator cukup besar sehingga jumlah yang dijualnya menggerakkan harga, dan harga itu berlaku juga bagi pesaingnya.',
      ),
      code(
        'text',
        `
        harga dalam ribu = 28 - (gelas Kopi Tunggal + gelas Kopi Peron) ÷ 600
        setiap tambahan 600 gelas di pasar menurunkan harga Rp1.000 bagi kedua operator
        `,
        { caption: 'Permintaan stasiun ditulis sebagai harga. Angkanya ilustrasi.' },
      ),
      p(
        'Kalau Kopi Peron menambah 600 gelas sehari, harga turun Rp1.000, dan Kopi Tunggal ikut menanggung harga yang lebih rendah itu untuk semua gelasnya. Saling ketergantungan inilah ciri utama oligopoli. Setiap keputusan harus memperhitungkan tanggapan pesaing, dan pesaing pun memperhitungkan tanggapan kita.',
      ),
      p(
        'Oligopoli biasanya muncul ketika hambatan masuk tinggi. Hambatannya bisa berupa izin yang dibatasi seperti hak menjual di stasiun, atau skala ekonomi yang besar seperti pada penerbangan, semen, dan jaringan telekomunikasi. Barangnya bisa sama persis seperti semen dan minyak mentah, atau berbeda seperti mobil dan telepon genggam.',
      ),

      h2('2. Godaan untuk bekerja sama'),
      p(
        'Kedua manajer segera menyadari satu hal. Kalau mereka bertindak seperti satu monopolis, laba gabungan mereka sebesar mungkin. Dari sub-bab 4.2, monopolis di pasar ini menjual 3.600 gelas pada Rp22.000 dengan laba Rp21.600.000 sehari. Kalau jumlah itu dibagi rata, setiap operator menjual 1.800 gelas.',
      ),
      code(
        'text',
        `
        kartel: Kopi Tunggal 1.800 gelas, Kopi Peron 1.800 gelas, seluruh pasar 3.600 gelas
        harga = 28 - 3.600 ÷ 600 = 22, yaitu Rp22.000
        laba setiap operator = (Rp22.000 - Rp16.000) × 1.800 = Rp10.800.000 sehari
        `,
        { caption: 'Kartel dua operator kopi di stasiun. Angkanya ilustrasi.' },
      ),
      p(
        'Kesepakatan seperti ini disebut kartel. Di Indonesia, perjanjian antarpesaing untuk menetapkan harga atau mengatur produksi dilarang Undang-Undang Nomor 5 Tahun 1999, yang dibahas di sub-bab 5.5. Ilustrasi ini dipakai untuk memahami kenapa kartel terbentuk dan, yang lebih penting, kenapa ia rapuh.',
      ),

      h2('3. Godaan untuk curang'),
      p(
        'Misalkan kedua operator sudah bersepakat menjual 1.800 gelas. Suatu malam, manajer Kopi Tunggal berhitung. Bagaimana kalau besok ia diam-diam menyiapkan 2.400 gelas sementara Kopi Peron tetap 1.800?',
      ),
      code(
        'text',
        `
        Kopi Tunggal 2.400 gelas, Kopi Peron 1.800 gelas, seluruh pasar 4.200 gelas
        harga = 28 - 4.200 ÷ 600 = 21, yaitu Rp21.000
        laba Kopi Tunggal = (Rp21.000 - Rp16.000) × 2.400 = Rp12.000.000
        laba Kopi Peron   = (Rp21.000 - Rp16.000) × 1.800 = Rp9.000.000
        `,
        { caption: 'Kopi Tunggal curang dari kesepakatan kartel. Angkanya ilustrasi.' },
      ),
      p(
        'Walaupun harga turun Rp1.000, laba Kopi Tunggal naik dari Rp10.800.000 menjadi Rp12.000.000. Rahasianya ada pada siapa yang menanggung turunnya harga. Monopolis menanggung seluruh penurunan harga atas semua gelas di pasar. Anggota kartel yang curang hanya menanggung penurunan atas gelasnya sendiri, sedangkan penurunan atas 1.800 gelas Kopi Peron ditanggung Kopi Peron.',
      ),
      p(
        'Kopi Peron menghadapi godaan yang sama persis. Karena itu setiap anggota kartel selalu ingin menjual sedikit lebih banyak daripada bagiannya, dan kalau semua anggota melakukannya, harga turun dan kartel runtuh.',
      ),

      h2('4. Kalau masing-masing jalan sendiri'),
      p(
        'Bagaimana kalau kedua operator tidak bersepakat apa pun, dan masing-masing memilih jumlah terbaik sambil menebak jumlah pesaingnya? Sub-bab 5.4 menunjukkan langkah demi langkah bahwa keduanya akan berakhir di 2.400 gelas. Pada titik itu, tidak ada yang mau mengubah jumlahnya selama pesaing tetap pada pilihannya.',
      ),
      code(
        'text',
        `
        Kopi Tunggal 2.400 gelas, Kopi Peron 2.400 gelas, seluruh pasar 4.800 gelas
        harga = 28 - 4.800 ÷ 600 = 20, yaitu Rp20.000
        laba setiap operator = (Rp20.000 - Rp16.000) × 2.400 = Rp9.600.000 sehari
        `,
        { caption: 'Dua operator yang jalan sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Setiap operator mendapat Rp9.600.000, lebih kecil daripada Rp10.800.000 di kartel, tetapi jauh lebih besar daripada nol di persaingan sempurna. Model penjual yang memilih jumlah secara terpisah seperti ini dikenal sebagai model Cournot. Siaran pers Nobel Ekonomi 1994 mencatat bahwa para ekonom sudah mengembangkan cara mempelajari interaksi strategis seperti ini sejak Cournot pada 1838.',
      ),

      h2('5. Tiga hasil dibandingkan'),
      p(
        'Tabel berikut membandingkan ketiga hasil dengan cara yang sama seperti sub-bab 4.3. Surplus konsumen, laba, dan deadweight loss di setiap baris berjumlah Rp43.200.000, yaitu seluruh surplus saat persaingan sempurna.',
      ),
      table(
        ['Hasil', 'Gelas', 'Harga', 'Laba total', 'Surplus konsumen', 'Deadweight loss'],
        [
          ['Kartel', '3.600', 'Rp22.000', 'Rp21.600.000', 'Rp10.800.000', 'Rp10.800.000'],
          ['Jalan sendiri', '4.800', 'Rp20.000', 'Rp19.200.000', 'Rp19.200.000', 'Rp4.800.000'],
          ['Persaingan sempurna', '7.200', 'Rp16.000', 'nol', 'Rp43.200.000', 'nol'],
        ],
        'Pembagian surplus di pasar kopi susu stasiun untuk tiga hasil. Angkanya ilustrasi.',
      ),
      code(
        'text',
        `
        surplus konsumen jalan sendiri = 1/2 × 4.800 × (Rp28.000 - Rp20.000) = Rp19.200.000
        laba total jalan sendiri       = (Rp20.000 - Rp16.000) × 4.800 = Rp19.200.000
        deadweight loss jalan sendiri  = 1/2 × (7.200 - 4.800) × (Rp20.000 - Rp16.000) = Rp4.800.000
        `,
        { caption: 'Menghitung baris tengah tabel. Angkanya ilustrasi.' },
      ),
      image(
        '/images/ekonomi/hasil-oligopoli.png',
        'Diagram dengan jumlah gelas seluruh pasar per hari di sumbu datar dan harga dalam ribu rupiah per gelas di sumbu tegak. Garis biru permintaan pasar turun dari 28. Garis putus hitam pada 16 adalah biaya per gelas. Tiga titik hitam di sepanjang garis permintaan menandai kartel pada Rp22.000 dan 3.600 gelas, dua operator yang jalan sendiri pada Rp20.000 dan 4.800 gelas, serta persaingan sempurna pada Rp16.000 dan 7.200 gelas.',
        640,
        440,
        'Hasil dua operator yang jalan sendiri berada di antara monopoli dan persaingan sempurna. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),
      p(
        'Dua operator yang jalan sendiri menjual lebih banyak dan lebih murah daripada kartel, tetapi masih jauh dari persaingan sempurna. Deadweight loss-nya Rp4.800.000, kurang dari separuh deadweight loss monopoli. Coba sendiri di bawah menunjukkan arah umumnya. Makin banyak penjual, makin sulit kartel dijaga, dan hasilnya makin dekat ke persaingan sempurna.',
      ),

      h2('6. Kenapa kartel rapuh'),
      p(
        'Ada beberapa alasan kartel sulit bertahan. Pertama, godaan curang seperti di bagian 3 selalu ada. Kedua, kecurangan sulit dilihat. Kopi Peron tidak bisa menghitung gelas Kopi Tunggal setiap pagi, ia hanya melihat harga yang turun, dan harga bisa turun karena hujan atau libur sekolah. Ketiga, laba kartel menarik pendatang baru bila hambatan masuknya tidak cukup tinggi.',
      ),
      p(
        'Alasan keempat paling mendasar. Siaran pers Nobel Ekonomi 1994 menulis bahwa pada umumnya perusahaan tidak bisa membuat kontrak yang mengikat tentang praktik perdagangan yang membatasi persaingan, karena perjanjian seperti itu bertentangan dengan hukum perdagangan. Kalau satu anggota curang, anggota lain tidak bisa menuntutnya ke pengadilan. Karena itulah oligopoli dipelajari sebagai permainan tanpa perjanjian yang mengikat, dan alatnya dibahas di sub-bab 5.3 dan 5.4.',
      ),

      h2('Coba sendiri'),
      p(
        'Misalkan pengelola stasiun memberi hak kepada tiga operator dengan biaya Rp16.000 per gelas, dan ketiganya bersepakat membagi 3.600 gelas secara rata. Berapa laba setiap operator? Lalu kalau satu operator diam-diam menjual 2.400 gelas sementara dua lainnya tetap pada kesepakatan, berapa laba si curang dan laba dua lainnya?',
      ),
      code(
        'text',
        `
        kartel tiga operator: 1.200 gelas setiap operator, harga Rp22.000
        laba setiap operator = (Rp22.000 - Rp16.000) × 1.200 = Rp7.200.000

        satu curang: 2.400 + 1.200 + 1.200 = 4.800 gelas, harga = 28 - 4.800 ÷ 600 = 20
        laba si curang      = (Rp20.000 - Rp16.000) × 2.400 = Rp9.600.000
        laba setiap lainnya = (Rp20.000 - Rp16.000) × 1.200 = Rp4.800.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Dengan tiga anggota, kecurangan menaikkan laba si curang dari Rp7.200.000 menjadi Rp9.600.000, naik 33,33 persen. Dengan dua anggota di bagian 3, laba Kopi Tunggal hanya naik dari Rp10.800.000 menjadi Rp12.000.000, atau 11,11 persen. Makin banyak anggota, makin kecil bagian penurunan harga yang ditanggung si curang, sehingga makin besar godaannya dan makin sulit kartel dijaga.',
      ),

      h2('Rangkuman'),
      ul(
        'Oligopoli adalah pasar dengan sedikit penjual yang saling bergantung, karena jumlah yang dijual satu penjual menggerakkan harga bagi semua.',
        'Kartel membuat para penjual bertindak seperti satu monopolis dan membagi laba monopoli, tetapi di Indonesia perjanjian seperti itu dilarang.',
        'Setiap anggota kartel tergoda menjual lebih banyak, karena ia hanya menanggung penurunan harga atas gelasnya sendiri.',
        'Penjual yang memilih jumlah sendiri menghasilkan harga dan jumlah di antara monopoli dan persaingan sempurna.',
        'Kartel rapuh karena godaan curang, kecurangan yang sulit dilihat, pendatang baru, dan perjanjian yang tidak bisa dituntut di pengadilan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Pasar minyak dunia adalah contoh oligopoli yang paling sering dibahas. Menurut U.S. Energy Information Administration, lembaga statistik energi pemerintah Amerika Serikat, negara-negara anggota OPEC bersama-sama memproduksi sekitar 35 persen minyak mentah dunia. Menurut data Vortexa Analytics yang dikutip EIA, ekspor minyak OPEC sekitar 50 persen dari seluruh minyak yang diperdagangkan antarnegara. OPEC plus adalah gabungan negara anggota OPEC dengan sejumlah negara pengekspor minyak besar di luar OPEC, yang terbesar adalah Rusia.',
      ),
      p(
        'EIA menjelaskan bahwa OPEC berusaha mengatur produksi negara anggotanya dengan menetapkan target produksi, yaitu batas berapa banyak minyak yang boleh diproduksi setiap negara, dan bahwa harga minyak secara historis cenderung naik ketika OPEC menurunkan target itu. Dalam bahasa sub-bab ini, target produksi adalah pembagian jumlah seperti 1.800 gelas untuk setiap operator kopi.',
      ),
      p(
        'Godaan dan kesulitan yang sama juga terlihat. Halaman EIA yang sama mencatat bahwa negara anggota OPEC tidak selalu mematuhi target produksi yang telah disepakati. Artikel EIA tentang produksi minyak 2023 memberi gambaran yang lebih rinci. Rusia termasuk negara OPEC plus yang mengumumkan pemangkasan produksi pada November 2022, dan pada Februari 2023 secara terpisah mengumumkan pemangkasan sukarela tambahan 500.000 barel per hari. EIA memperkirakan produksi Rusia sepanjang 2023 hanya turun 200.000 barel per hari, dan menilai penyebab utamanya adalah sanksi serta tindakan perusahaan sebagai tanggapan atas invasi ke Ukraina. Arab Saudi menurunkan produksinya sekitar 900.000 barel per hari pada 2023 karena pemangkasan OPEC plus dan pemangkasan sukarela tambahan.',
      ),
      p(
        'Kasus ini memperlihatkan bentuk umum oligopoli. Sedikit produsen besar menguasai bagian besar pasar, keputusan satu produsen menggerakkan harga bagi semua, kesepakatan membatasi jumlah bisa menaikkan harga, dan setiap anggota tetap punya alasan untuk menyimpang dari bagiannya. Sub-bab 3.4 menyebut pemangkasan OPEC plus sebagai contoh perilaku oligopoli, dan sub-bab inilah penjelasannya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kartel sering dibayangkan lebih kuat daripada kenyataannya.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kartel selalu berhasil menaikkan harga"',
            'Anggotanya menguasai sebagian besar pasar',
            'Setiap anggota tergoda menjual lebih banyak daripada bagiannya. EIA mencatat negara anggota OPEC tidak selalu mematuhi target produksinya',
          ],
          [
            '"Dua penjual sudah cukup untuk persaingan"',
            'Keduanya terlihat saling bersaing',
            'Dua operator yang jalan sendiri menjual 4.800 gelas pada Rp20.000, masih jauh dari 7.200 gelas pada Rp16.000 di persaingan sempurna',
          ],
          [
            '"Pasar oligopoli pasti berisi kerja sama diam-diam"',
            'Penjualnya sedikit dan saling kenal',
            'Oligopoli adalah soal jumlah penjual. Kartel dan kolusi adalah perilaku yang harus dibuktikan, seperti dalam perkara KPPU di sub-bab 5.5',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan menghitung oligopoli biasanya terjadi saat harga dianggap tidak ikut berubah.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung laba si curang dengan harga kartel Rp22.000',
            'Tambahan 600 gelas terasa terlalu kecil untuk menggerakkan harga',
            'Setiap tambahan 600 gelas di pasar menurunkan harga Rp1.000. Saat Kopi Tunggal menjual 2.400 gelas, harga menjadi Rp21.000',
          ],
          [
            'Mengira anggota kartel puas karena laba bersamanya paling besar',
            'Laba gabungan kartel memang yang tertinggi',
            'Laba pribadi si curang lebih besar lagi, Rp12.000.000 dibanding Rp10.800.000, dan itulah yang menggoda setiap anggota',
          ],
          [
            'Membandingkan hasil hanya dari harganya',
            'Harga paling mudah dilihat pembeli',
            'Harga yang lebih tinggi selalu datang bersama jumlah yang lebih sedikit, dan selisih jumlah itulah sumber deadweight loss',
          ],
        ],
      ),

      references(
        {
          label: '10.2 Oligopoly',
          href: 'https://openstax.org/books/principles-economics-3e/pages/10-2-oligopoly',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang oligopoli dan kartel',
        },
        {
          label: 'What drives crude oil prices: Supply OPEC',
          href: 'https://www.eia.gov/finance/markets/crudeoil/supply-opec.php',
          source: 'U.S. Energy Information Administration',
          note: 'Target produksi OPEC, pangsa produksi dan ekspor, kapasitas cadangan, dan kepatuhan anggota',
        },
        {
          label: 'United States produces more crude oil than any country, ever',
          href: 'https://www.eia.gov/todayinenergy/detail.php?id=61545',
          source: 'U.S. Energy Information Administration',
          note: 'Pemangkasan produksi OPEC plus, Rusia, dan Arab Saudi pada 2023',
        },
        {
          label: 'The Prize in Economics 1994, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1994/press-release/',
          source: 'NobelPrize.org',
          note: 'Cournot pada 1838 dan perjanjian pembatasan perdagangan yang tidak mengikat',
        },
      ),
    ],
  ),

  written(
    'dilema-tahanan',
    'Dilema Tahanan',
    12,
    'Dasar game theory yaitu pemain, strategi, dan payoff, cara membaca matriks payoff, strategi dominan, kenapa dua pihak yang sama-sama rasional bisa berakhir lebih buruk daripada bila bekerja sama, permainan yang diulang setiap hari beserta ancaman hukumannya, dan penjelasan Nobel 2005 tentang kerja sama jangka panjang.',
    [
      p(
        'Sore itu Dimas membawa pulang satu pertanyaan dari sub-bab 5.2. Kalau kedua operator tahu kartel memberi mereka laba lebih besar, kenapa mereka tidak bertahan di 1.800 gelas? Bu Rina mengambil selembar kertas, menggambar kotak dua kali dua, lalu berkata, "Mari kita lihat dari kursi masing-masing manajer."',
      ),
      p(
        'Kotak sederhana itu adalah alat utama game theory, cabang ilmu yang mempelajari keputusan ketika hasil yang diterima seseorang bergantung pada keputusan orang lain. Sub-bab ini memakainya untuk menjawab pertanyaan Dimas, lalu menunjukkan kenapa jawabannya berubah ketika permainan yang sama dimainkan setiap hari.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Laba setiap pilihan dihitung dari permintaan dan biaya kopi susu stasiun di sub-bab 5.2, dan semuanya ilustrasi. Kesepakatan kartel dalam ilustrasi ini dilarang di Indonesia dan dipakai hanya untuk memahami kenapa kartel terbentuk dan kenapa ia rapuh. Pembahasan permainan berulang di studi kasus berasal dari penjelasan populer Nobel Ekonomi 2005.',
      ),

      terms(
        {
          term: 'game theory',
          meaning:
            'Cabang ilmu yang mempelajari keputusan strategis, yaitu keputusan yang hasilnya bergantung pada keputusan pihak lain. Kata game dipakai karena alat ini berawal dari studi permainan seperti catur dan poker. Contohnya pilihan jumlah gelas Kopi Tunggal yang labanya bergantung pada jumlah gelas Kopi Peron.',
        },
        {
          term: 'pemain (player)',
          meaning:
            'Pihak yang mengambil keputusan dalam sebuah permainan, bisa orang, perusahaan, atau negara. Contohnya manajer Kopi Tunggal dan manajer Kopi Peron.',
        },
        {
          term: 'strategi (strategy)',
          meaning:
            'Pilihan tindakan yang tersedia bagi seorang pemain. Contohnya menjual 1.800 gelas sesuai kesepakatan, atau menjual 2.400 gelas.',
        },
        {
          term: 'payoff',
          meaning:
            'Hasil yang diterima seorang pemain dari setiap gabungan pilihan semua pemain, misalnya laba, uang, atau kepuasan. Contohnya laba Rp12.000.000 yang diterima Kopi Tunggal bila ia menjual 2.400 gelas sementara Kopi Peron menjual 1.800 gelas.',
        },
        {
          term: 'matriks payoff (payoff matrix)',
          meaning:
            'Tabel yang menuliskan payoff semua pemain untuk setiap gabungan strategi. Baris untuk strategi satu pemain, kolom untuk strategi pemain lain. Contohnya kotak dua kali dua yang digambar Bu Rina.',
        },
        {
          term: 'strategi dominan (dominant strategy)',
          meaning:
            'Strategi yang memberi payoff lebih baik bagi seorang pemain apa pun pilihan pemain lain. Contohnya menjual 2.400 gelas bagi setiap operator kopi di stasiun.',
        },
        {
          term: "dilema tahanan (prisoner's dilemma)",
          meaning:
            'Permainan ketika setiap pemain punya strategi dominan, tetapi bila semua memakainya, semua mendapat hasil lebih buruk daripada bila semua bekerja sama. Contohnya dua operator yang sama-sama menjual 2.400 gelas dan masing-masing mendapat Rp9.600.000, padahal kartel memberi Rp10.800.000.',
        },
        {
          term: 'permainan berulang (repeated game)',
          meaning:
            'Permainan yang sama dimainkan berkali-kali oleh pemain yang sama, sehingga pilihan hari ini bisa dibalas esok hari. Contohnya dua operator kopi yang setiap pagi memutuskan berapa gelas yang disiapkan.',
        },
      ),

      h2('1. Pemain, strategi, dan payoff'),
      p(
        'Setiap permainan dalam game theory punya tiga unsur. Ada pemain yang mengambil keputusan, ada strategi yang bisa dipilih setiap pemain, dan ada payoff yang diterima setiap pemain untuk setiap gabungan pilihan. Penjelasan populer Nobel Ekonomi 2005 memberi contoh sederhana. Bila satu pihak bisa memilih di antara dua tindakan dan pihak lain di antara tiga tindakan, ada dua dikali tiga, yaitu enam kemungkinan hasil. Kedua pihak biasanya menilai keenam hasil itu secara berbeda, dan bertindak berdasarkan tebakan tentang pilihan pihak lain.',
      ),
      p(
        'Di stasiun, permainannya lebih kecil. Pemainnya dua manajer. Strategi setiap manajer ada dua, yaitu menjual 1.800 gelas sesuai kesepakatan atau menjual 2.400 gelas. Jadi ada dua dikali dua, yaitu empat kemungkinan hasil, dan payoff-nya adalah laba sehari yang dihitung di sub-bab 5.2.',
      ),

      h2('2. Matriks payoff'),
      p(
        'Keempat hasil itu ditulis dalam satu tabel. Baris adalah pilihan Kopi Tunggal, kolom adalah pilihan Kopi Peron, dan setiap kotak berisi laba kedua operator.',
      ),
      table(
        ['Pilihan Kopi Tunggal', 'Kopi Peron menjual 1.800', 'Kopi Peron menjual 2.400'],
        [
          [
            'Menjual 1.800',
            'Tunggal Rp10.800.000, Peron Rp10.800.000',
            'Tunggal Rp9.000.000, Peron Rp12.000.000',
          ],
          [
            'Menjual 2.400',
            'Tunggal Rp12.000.000, Peron Rp9.000.000',
            'Tunggal Rp9.600.000, Peron Rp9.600.000',
          ],
        ],
        'Matriks payoff laba sehari dua operator kopi di stasiun. Angkanya ilustrasi.',
      ),
      p(
        'Kotak kiri atas adalah kartel. Kotak kanan bawah adalah keadaan ketika keduanya menjual 2.400 gelas, dengan harga Rp20.000. Dua kotak lainnya adalah keadaan ketika satu operator curang dan yang lain setia, dengan harga Rp21.000.',
      ),

      h2('3. Mencari strategi dominan'),
      p(
        'Duduklah di kursi manajer Kopi Tunggal. Ia tidak tahu apa yang akan dipilih Kopi Peron, jadi ia memeriksa kedua kemungkinan satu per satu, dan hanya membandingkan laba miliknya sendiri.',
      ),
      code(
        'text',
        `
        bila Kopi Peron menjual 1.800:
          menjual 1.800 memberi Rp10.800.000, menjual 2.400 memberi Rp12.000.000, pilih 2.400
        bila Kopi Peron menjual 2.400:
          menjual 1.800 memberi Rp9.000.000,  menjual 2.400 memberi Rp9.600.000,  pilih 2.400
        `,
        {
          caption:
            'Pilihan terbaik Kopi Tunggal untuk setiap pilihan Kopi Peron. Angkanya ilustrasi.',
        },
      ),
      p(
        'Apa pun yang dilakukan Kopi Peron, menjual 2.400 gelas selalu lebih menguntungkan bagi Kopi Tunggal. Strategi seperti ini disebut strategi dominan. Manajer Kopi Tunggal tidak perlu menebak pesaingnya sama sekali, karena jawabannya sama untuk kedua kemungkinan.',
      ),
      p(
        'Karena permainannya simetris, Kopi Peron menghadapi perhitungan yang sama persis dan juga punya strategi dominan menjual 2.400 gelas.',
      ),

      h2('4. Dilema'),
      p(
        'Kedua manajer memakai strategi dominannya, dan hasilnya kotak kanan bawah. Masing-masing mendapat Rp9.600.000, lebih rendah daripada Rp10.800.000 bila keduanya bertahan di kartel. Setiap manajer berpikir masuk akal untuk dirinya sendiri, tetapi bersama-sama mereka berakhir lebih buruk. Inilah dilema tahanan.',
      ),
      p(
        'Namanya berasal dari cerita klasik tentang dua tersangka yang diperiksa di ruang terpisah. Masing-masing ditawari hukuman lebih ringan bila mengaku dan bersaksi melawan rekannya. Apa pun yang dilakukan rekannya, mengaku selalu memberi hukuman lebih ringan bagi dirinya, sehingga keduanya mengaku. Akibatnya keduanya mendapat hukuman lebih berat daripada bila keduanya sama-sama diam.',
      ),
      p(
        'Pelajaran pentingnya, hasil yang buruk itu tidak datang dari pemain yang bodoh atau berniat jahat. Ia datang dari susunan payoff-nya. Selama setiap pemain lebih untung menyimpang apa pun pilihan pemain lain, janji untuk bekerja sama tidak bisa dipercaya. Dari sisi penumpang, dilema ini justru kabar baik, karena harga turun dari Rp22.000 ke Rp20.000 dan 1.200 gelas lebih banyak terjual setiap hari.',
      ),

      h2('5. Permainan yang diulang setiap hari'),
      p(
        'Tetapi kedua operator tidak bermain hanya sekali. Mereka bertemu lagi setiap pagi. Misalkan manajer Kopi Peron memegang satu aturan. Ia menjual 1.800 gelas selama Kopi Tunggal juga menjual 1.800 gelas, tetapi begitu Kopi Tunggal curang, ia menjual 2.400 gelas untuk seterusnya. Sekarang kecurangan hanya menguntungkan satu kali.',
      ),
      code(
        'text',
        `
        untung sekali curang        = Rp12.000.000 - Rp10.800.000 = Rp1.200.000 pada hari pertama
        rugi setiap hari sesudahnya = Rp10.800.000 - Rp9.600.000  = Rp1.200.000 per hari
        `,
        { caption: 'Untung dan rugi Kopi Tunggal bila Kopi Peron membalas. Angkanya ilustrasi.' },
      ),
      table(
        ['Hari', 'Laba kumulatif bila tetap 1.800', 'Laba kumulatif bila curang di hari pertama'],
        [
          ['1', 'Rp10.800.000', 'Rp12.000.000'],
          ['2', 'Rp21.600.000', 'Rp21.600.000'],
          ['3', 'Rp32.400.000', 'Rp31.200.000'],
          ['4', 'Rp43.200.000', 'Rp40.800.000'],
          ['5', 'Rp54.000.000', 'Rp50.400.000'],
        ],
        'Laba kumulatif Kopi Tunggal bila Kopi Peron membalas kecurangan dengan menjual 2.400 gelas untuk seterusnya. Angkanya ilustrasi.',
      ),
      p(
        'Pada hari kedua, kedua pilihan sudah memberi laba kumulatif yang sama. Mulai hari ketiga, tetap setia selalu lebih menguntungkan, dan selisihnya makin lebar setiap hari. Selama kedua operator yakin akan terus bertemu dalam waktu lama, kerja sama bisa bertahan tanpa kontrak tertulis, cukup dengan ancaman balasan. Ingat, dalam kenyataan kerja sama seperti ini tetap melanggar hukum, dan sub-bab 5.5 menunjukkan bagaimana hukum menghadapinya.',
      ),
      p(
        'Ada empat syarat agar ancaman seperti ini bekerja. Pertama, kecurangan harus cepat ketahuan. Kalau Kopi Peron baru sadar sebulan kemudian, si curang sudah menikmati untungnya selama sebulan. Kedua, ancaman balasan harus bisa dipercaya, artinya Kopi Peron memang mau dan mampu menjual 2.400 gelas. Ketiga, masa depan harus cukup penting. Kalau stasiun akan ditutup minggu depan, ancaman balasan kehilangan kekuatannya. Keempat, pemainnya sedikit, karena makin banyak pemain makin sulit saling mengawasi dan makin besar godaan curangnya, seperti terlihat di Coba sendiri sub-bab 5.2.',
      ),

      h2('Coba sendiri'),
      p(
        'Dua kedai di sebuah kompleks perkantoran sedang memutuskan apakah akan beriklan. Laba sehari untuk setiap pilihan, setelah biaya iklan, ada di tabel berikut. Angkanya rekaan. Apakah ada strategi dominan? Hasil apa yang akan terjadi, dan apakah permainan ini dilema tahanan?',
      ),
      table(
        ['Pilihan Kedai A', 'Kedai B tidak beriklan', 'Kedai B beriklan'],
        [
          ['Tidak beriklan', 'A Rp2.000.000, B Rp2.000.000', 'A Rp1.200.000, B Rp2.600.000'],
          ['Beriklan', 'A Rp2.600.000, B Rp1.200.000', 'A Rp1.500.000, B Rp1.500.000'],
        ],
        'Matriks payoff dua kedai yang memilih beriklan atau tidak. Angkanya rekaan.',
      ),
      code(
        'text',
        `
        bila B tidak beriklan: A beriklan, karena Rp2.600.000 lebih besar dari Rp2.000.000
        bila B beriklan:       A beriklan, karena Rp1.500.000 lebih besar dari Rp1.200.000
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya rekaan.' },
      ),
      p(
        'Beriklan adalah strategi dominan bagi Kedai A, dan karena tabelnya simetris, juga bagi Kedai B. Keduanya beriklan dan masing-masing mendapat Rp1.500.000, lebih rendah daripada Rp2.000.000 bila keduanya sama-sama tidak beriklan. Jadi permainan ini memang dilema tahanan. Iklan kedua kedai sebagian besar hanya saling menetralkan, sementara biayanya tetap dibayar.',
      ),

      h2('Rangkuman'),
      ul(
        'Game theory mempelajari keputusan yang hasilnya bergantung pada keputusan pihak lain, dengan unsur pemain, strategi, dan payoff.',
        'Matriks payoff menuliskan payoff semua pemain untuk setiap gabungan strategi.',
        'Strategi dominan memberi payoff lebih baik apa pun pilihan pemain lain, dan untuk menemukannya pemain hanya membandingkan payoff miliknya sendiri.',
        'Dalam dilema tahanan, setiap pemain memakai strategi dominannya dan semua berakhir lebih buruk daripada bila bekerja sama.',
        'Dalam permainan berulang, ancaman balasan bisa menjaga kerja sama, asalkan kecurangan cepat ketahuan, ancamannya bisa dipercaya, masa depan cukup penting, dan pemainnya sedikit.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Hadiah Nobel Ekonomi 2005 diberikan kepada Robert Aumann dan Thomas Schelling karena memperdalam pemahaman tentang konflik dan kerja sama melalui game theory. Penjelasan populernya menyebut analisis interaksi strategis sebagai inti game theory, dan menyebut bahwa penerapan terpentingnya ada pada persoalan seperti kebijakan keamanan dan perlucutan senjata, pembentukan harga di pasar, serta negosiasi ekonomi dan politik.',
      ),
      p(
        'Aumann meneliti interaksi ketika para pihak berhubungan berkali-kali dalam waktu lama, yang disebut permainan berulang. Menurut penjelasan Nobel itu, ia menunjukkan bahwa kerja sama damai sering kali merupakan keseimbangan dalam permainan berulang, bahkan di antara pihak-pihak yang kepentingan jangka pendeknya sangat bertentangan. Aumann dan peneliti lain kemudian memperluas hasilnya, antara lain soal kapan ancaman hukuman terhadap pihak yang menyimpang dari kerja sama bisa dipercaya, persis syarat kedua di bagian 5.',
      ),
      p(
        'Penjelasan yang sama menyebut teori permainan berulang kini menjadi kerangka umum untuk menganalisis kerja sama jangka panjang dalam ilmu sosial. Contoh penerapannya mulai dari perusahaan-perusahaan pesaing yang berkolusi menjaga harga tetap tinggi, petani yang berbagi padang rumput atau saluran irigasi, sampai negara-negara yang membuat perjanjian lingkungan. Contoh pertama adalah kartel dalam sub-bab ini. Contoh lainnya menunjukkan bahwa logika yang sama juga menjelaskan kerja sama yang bermanfaat bagi masyarakat, seperti petani yang bergiliran mengairi sawah tanpa ada yang mengambil air lebih dari bagiannya.',
      ),
      p(
        'Schelling, pemenang lainnya, menjelaskan kenapa membatasi pilihan sendiri bisa justru menguntungkan dalam negosiasi, dan memperkenalkan gagasan tentang ancaman yang bisa dipercaya. Menurut penjelasan Nobel itu, gagasan tersebut kemudian dirumuskan secara formal oleh Reinhard Selten, pemenang Nobel Ekonomi 1994. Sub-bab 5.4 membahas ancaman seperti ini dengan contoh di stasiun.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Dilema tahanan sering disalahpahami sebagai cerita tentang orang yang bodoh atau curang.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Kalau semua pihak berpikir rasional, hasilnya pasti terbaik bagi semua"',
            'Rasional terdengar sama dengan cerdas',
            'Di dilema tahanan, pilihan rasional setiap operator menghasilkan Rp9.600.000 masing-masing, lebih rendah daripada Rp10.800.000 bila keduanya bekerja sama',
          ],
          [
            '"Kerja sama hanya bisa dijaga dengan kontrak tertulis"',
            'Janji lisan mudah diingkari',
            'Dalam permainan berulang, ancaman membalas esok hari bisa menjaga kerja sama. Karena itu hukum persaingan juga mempersoalkan kesepakatan tanpa dokumen, seperti di sub-bab 5.5',
          ],
          [
            '"Dilema tahanan selalu merugikan masyarakat"',
            'Hasilnya buruk bagi para pemain',
            'Bagi penumpang, dilema antaroperator kopi menguntungkan karena harga turun ke Rp20.000. Yang dirugikan adalah para penjual yang gagal menjaga kartelnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan membaca matriks payoff biasanya terjadi karena terlalu banyak angka dalam satu kotak.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membandingkan payoff sendiri dengan payoff lawan saat mencari strategi terbaik',
            'Kedua angka ada di kotak yang sama',
            'Bandingkan payoff milikmu sendiri antarbaris di kolom yang sama. Kopi Tunggal membandingkan Rp12.000.000 dengan Rp10.800.000, bukan dengan laba Kopi Peron',
          ],
          [
            'Mengira strategi dominan adalah strategi yang memberi payoff tertinggi di seluruh matriks',
            'Kata dominan terdengar seperti juara',
            'Strategi dominan lebih baik di setiap kemungkinan pilihan lawan. Menjual 2.400 gelas dominan walaupun hasil akhirnya hanya Rp9.600.000',
          ],
          [
            'Menghitung untung curang hanya untuk hari pertama',
            'Untung Rp1.200.000 langsung terlihat',
            'Dalam permainan berulang, rugi Rp1.200.000 setiap hari sesudahnya ikut dihitung. Mulai hari ketiga, tetap setia lebih menguntungkan',
          ],
        ],
      ),

      references(
        {
          label: '10.2 Oligopoly',
          href: 'https://openstax.org/books/principles-economics-3e/pages/10-2-oligopoly',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama, termasuk dilema tahanan',
        },
        {
          label: 'The Prize in Economic Sciences 2005, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2005/popular-information/',
          source: 'NobelPrize.org',
          note: 'Permainan berulang, kerja sama jangka panjang, dan contoh penerapannya',
        },
      ),
    ],
  ),

  written(
    'keseimbangan-nash',
    'Keseimbangan Nash',
    14,
    'Respons terbaik dan cara menemukannya dengan memperlakukan sisa permintaan seperti monopolis, kurva reaksi dan titik temunya, pengertian keseimbangan Nash, permainan dengan lebih dari satu keseimbangan dan titik fokus, ancaman perang harga yang tidak bisa dipercaya, serta siaran pers Nobel 1994 untuk Nash, Selten, dan Harsanyi.',
    [
      p(
        'Di sub-bab 5.2, Dimas mendengar bahwa bila kedua operator jalan sendiri, masing-masing akan menjual 2.400 gelas. Ia penasaran dari mana angka itu datang. Kalau Kopi Tunggal menjual 1.800, berapa yang terbaik bagi Kopi Peron? Lalu kalau Kopi Peron menjual sebanyak itu, berapa yang terbaik bagi Kopi Tunggal? Pertanyaannya bisa berputar terus tanpa ujung.',
      ),
      p(
        'Sub-bab ini menunjukkan cara memotong putaran itu. Kuncinya adalah mencari keadaan ketika setiap pemain sudah memilih yang terbaik bagi dirinya, mengingat pilihan pemain lain, sehingga tidak ada yang mau pindah. Keadaan itu disebut keseimbangan Nash, dan ia menjadi alat standar di hampir semua cabang ilmu ekonomi.',
      ),
      callout(
        'info',
        'Angka dalam sub-bab ini',
        'Respons terbaik dan semua laba dihitung dari permintaan dan biaya kopi susu stasiun di sub-bab 5.2, dan semuanya ilustrasi, termasuk janjian Dimas di stasiun. Pengertian keseimbangan Nash dan contoh ancaman perang harga berasal dari siaran pers Nobel Ekonomi 1994, sedangkan titik fokus berasal dari penjelasan populer Nobel 2005.',
      ),

      terms(
        {
          term: 'respons terbaik (best response)',
          meaning:
            'Pilihan yang memberi payoff tertinggi bagi seorang pemain untuk satu pilihan tertentu pemain lain. Contohnya 2.700 gelas adalah respons terbaik Kopi Tunggal bila Kopi Peron menjual 1.800 gelas.',
        },
        {
          term: 'sisa permintaan (residual demand)',
          meaning:
            'Bagian permintaan pasar yang tersisa bagi satu penjual setelah jumlah yang dijual pesaingnya dikurangkan. Contohnya bila Kopi Peron menjual 1.800 gelas, harga untuk gelas pertama Kopi Tunggal sudah turun dari Rp28.000 ke Rp25.000.',
        },
        {
          term: 'kurva reaksi (reaction curve)',
          meaning:
            'Garis yang menunjukkan respons terbaik seorang pemain untuk setiap pilihan pemain lain. Contohnya garis yang menghubungkan 3.600 gelas Kopi Tunggal saat Kopi Peron tidak menjual apa pun dengan nol gelas saat Kopi Peron menjual 7.200 gelas.',
        },
        {
          term: 'keseimbangan Nash (Nash equilibrium)',
          meaning:
            'Keadaan ketika setiap pemain sudah memilih respons terbaik terhadap pilihan pemain lain, sehingga tidak ada yang bisa menaikkan payoff dengan mengubah pilihannya sendiri. Contohnya kedua operator kopi masing-masing menjual 2.400 gelas.',
        },
        {
          term: 'titik fokus (focal point)',
          meaning:
            'Pilihan yang menonjol bagi semua pihak sehingga mereka bisa mencocokkan pilihan tanpa berunding. Gagasan ini berasal dari Thomas Schelling. Contohnya dua teman yang lupa menyebut tempat janjian lalu sama-sama menunggu di pintu utama stasiun.',
        },
        {
          term: 'ancaman yang dapat dipercaya (credible threat)',
          meaning:
            'Ancaman yang memang menguntungkan untuk dilaksanakan bila saatnya tiba. Ancaman yang merugikan pihak pengancam sendiri tidak dapat dipercaya. Contohnya ancaman perang harga Rp15.000 yang justru membuat Kopi Tunggal rugi.',
        },
      ),

      h2('1. Respons terbaik'),
      p(
        'Misalkan manajer Kopi Tunggal yakin Kopi Peron akan menjual 1.800 gelas. Ia tidak bisa menjual kepada penumpang yang sudah membeli di Kopi Peron, jadi yang tersisa baginya adalah sisa permintaan. Gelas pertamanya hanya laku Rp25.000, karena 1.800 gelas Kopi Peron sudah menurunkan harga Rp3.000 dari Rp28.000.',
      ),
      p(
        'Terhadap sisa permintaan itu, Kopi Tunggal bertindak persis seperti monopolis di sub-bab 4.2. Pendapatan marginalnya turun dua kali lebih cepat daripada harga, dan ia memilih jumlah ketika pendapatan marginal sama dengan biaya Rp16.000.',
      ),
      code(
        'text',
        `
        sisa permintaan bila Kopi Peron menjual 1.800 gelas, harga dalam ribu:
          harga = 28 - (1.800 + gelas Kopi Tunggal) ÷ 600 = 25 - gelas Kopi Tunggal ÷ 600
          pendapatan marginal = 25 - gelas Kopi Tunggal ÷ 300
          25 - gelas Kopi Tunggal ÷ 300 = 16, sehingga gelas Kopi Tunggal = 2.700
        `,
        {
          caption:
            'Respons terbaik Kopi Tunggal terhadap 1.800 gelas Kopi Peron. Angkanya ilustrasi.',
        },
      ),
      code(
        'text',
        `
        seluruh pasar = 2.700 + 1.800 = 4.500 gelas, harga = 28 - 4.500 ÷ 600 = 20,5, yaitu Rp20.500
        laba Kopi Tunggal = (Rp20.500 - Rp16.000) × 2.700 = Rp12.150.000
        laba Kopi Peron   = (Rp20.500 - Rp16.000) × 1.800 = Rp8.100.000
        `,
        { caption: 'Laba kedua operator pada respons terbaik itu. Angkanya ilustrasi.' },
      ),
      p(
        'Rp12.150.000 lebih besar daripada Rp12.000.000 yang didapat Kopi Tunggal dengan 2.400 gelas di sub-bab 5.3. Jadi bila Kopi Peron setia pada 1.800 gelas, curang yang paling menguntungkan bagi Kopi Tunggal adalah menjual 2.700 gelas.',
      ),
      p(
        'Langkah yang sama bisa diulang untuk setiap jumlah Kopi Peron, dan hasilnya selalu mengikuti satu aturan. Respons terbaik Kopi Tunggal sama dengan 7.200 dikurangi gelas Kopi Peron, lalu dibagi dua. Angka 7.200 adalah jumlah yang terjual di persaingan sempurna, ketika harga sama dengan biaya.',
      ),
      table(
        ['Gelas Kopi Peron', 'Respons terbaik Kopi Tunggal'],
        [
          ['0', '3.600'],
          ['1.200', '3.000'],
          ['1.800', '2.700'],
          ['2.400', '2.400'],
          ['3.600', '1.800'],
          ['7.200', '0'],
        ],
        'Respons terbaik Kopi Tunggal untuk beberapa jumlah Kopi Peron. Angkanya ilustrasi.',
      ),
      p(
        'Dua baris di ujung tabel masuk akal. Bila Kopi Peron tidak menjual apa pun, Kopi Tunggal kembali menjadi monopolis dengan 3.600 gelas seperti di Bab 4. Bila Kopi Peron menjual 7.200 gelas, harga sudah turun ke Rp16.000, dan tidak ada lagi gelas yang bisa dijual Kopi Tunggal di atas biayanya.',
      ),

      h2('2. Kurva reaksi'),
      p(
        'Aturan respons terbaik bisa digambar sebagai garis, yang disebut kurva reaksi. Kopi Peron punya aturan yang sama dengan peran terbalik, jadi kurva reaksinya adalah bayangan cermin kurva reaksi Kopi Tunggal. Kedua garis digambar dalam satu diagram, dengan gelas Kopi Tunggal di sumbu datar dan gelas Kopi Peron di sumbu tegak.',
      ),
      image(
        '/images/ekonomi/kurva-reaksi.png',
        'Diagram dengan gelas Kopi Tunggal per hari di sumbu datar dan gelas Kopi Peron per hari di sumbu tegak. Garis biru respons terbaik Kopi Tunggal menghubungkan 7.200 gelas di sumbu tegak dengan 3.600 gelas di sumbu datar. Garis oranye respons terbaik Kopi Peron menghubungkan 3.600 gelas di sumbu tegak dengan 7.200 gelas di sumbu datar. Kedua garis berpotongan di keseimbangan Nash 2.400 dan 2.400. Titik kartel 1.800 dan 1.800 berada di kiri bawah potongan itu, dan titik Kopi Tunggal curang 2.700 dan 1.800 berada tepat di garis biru.',
        640,
        440,
        'Keseimbangan Nash berada di titik temu kedua kurva reaksi. Diagram digambar dengan matplotlib dari tabel di atas.',
      ),
      p(
        'Hanya ada satu titik yang berada di kedua garis sekaligus, yaitu 2.400 gelas untuk masing-masing. Di titik itu, setiap operator sedang memilih respons terbaik terhadap pilihan pesaingnya.',
      ),
      code(
        'text',
        `
        respons terbaik Kopi Tunggal terhadap 2.400 = (7.200 - 2.400) ÷ 2 = 2.400
        respons terbaik Kopi Peron terhadap 2.400   = (7.200 - 2.400) ÷ 2 = 2.400
        `,
        { caption: 'Memeriksa titik temu kedua kurva reaksi. Angkanya ilustrasi.' },
      ),

      h2('3. Keseimbangan Nash'),
      p(
        'Siaran pers Nobel Ekonomi 1994 menjelaskan bahwa dalam keseimbangan Nash, harapan semua pemain terpenuhi dan strategi yang mereka pilih sudah optimal. Pada 2.400 dan 2.400, Kopi Tunggal mengharapkan Kopi Peron menjual 2.400 gelas, dan memang itulah yang terjadi. Mengingat pilihan itu, 2.400 gelas adalah pilihan terbaik Kopi Tunggal. Hal yang sama berlaku bagi Kopi Peron. Tidak ada yang menyesal dan tidak ada yang mau pindah.',
      ),
      p(
        'Kartel 1.800 dan 1.800 bukan keseimbangan Nash, karena respons terbaik terhadap 1.800 gelas adalah 2.700 gelas. Setiap operator mau pindah, dan itulah godaan curang di sub-bab 5.2 dalam bahasa yang lebih umum. Sebaliknya, kotak kanan bawah di matriks payoff sub-bab 5.3 adalah keseimbangan Nash, karena setiap strategi dominan otomatis merupakan respons terbaik terhadap apa pun pilihan lawan.',
      ),
      p(
        'Siaran pers yang sama mencatat bahwa John Nash membedakan permainan kooperatif, ketika perjanjian yang mengikat bisa dibuat, dan permainan nonkooperatif, ketika perjanjian seperti itu tidak bisa dibuat. Oligopoli dipelajari sebagai permainan nonkooperatif, karena perjanjian antarpesaing untuk membatasi persaingan bertentangan dengan hukum dan tidak bisa dipaksakan.',
      ),

      h2('4. Lebih dari satu keseimbangan'),
      p(
        'Tidak setiap permainan punya tepat satu keseimbangan Nash. Misalkan Dimas dan temannya, Sari, berjanji bertemu di stasiun hari Sabtu, tetapi lupa menyebut pintu mana. Stasiun itu punya pintu utara dan pintu selatan, dan keduanya tidak bisa saling menghubungi.',
      ),
      table(
        ['Pilihan Dimas', 'Sari ke pintu utara', 'Sari ke pintu selatan'],
        [
          ['Ke pintu utara', 'Bertemu', 'Tidak bertemu'],
          ['Ke pintu selatan', 'Tidak bertemu', 'Bertemu'],
        ],
        'Permainan janjian dengan dua keseimbangan Nash. Ceritanya ilustrasi.',
      ),
      p(
        'Ada dua keseimbangan Nash, yaitu sama-sama ke pintu utara dan sama-sama ke pintu selatan. Di keduanya, tidak ada yang mau pindah selama yang lain tetap di tempatnya. Siaran pers Nobel 1994 menyebut bahwa bila sebuah permainan punya beberapa keseimbangan Nash, kriteria keseimbangan saja tidak bisa langsung dipakai untuk menebak hasilnya.',
      ),
      p(
        'Di sinilah gagasan Schelling dari penjelasan Nobel 2005 berguna. Dalam percobaan di kelas bersama mahasiswanya, Schelling menemukan bahwa orang lebih sering berhasil mencocokkan pilihan daripada yang diperkirakan teori, lewat pilihan yang menonjol yang ia sebut titik fokus. Kemampuan itu berkaitan dengan kerangka acuan yang sama, termasuk kebiasaan dan norma sosial. Kalau pintu utara adalah pintu utama yang dikenal semua orang, Dimas dan Sari kemungkinan besar sama-sama menuju ke sana.',
      ),

      h2('5. Ancaman yang tidak bisa dipercaya'),
      p(
        'Mundurlah ke masa ketika Kopi Tunggal masih sendirian dan Kopi Peron baru mempertimbangkan untuk masuk. Manajer Kopi Tunggal mengumumkan, "Kalau kalian masuk, kami akan menjual kopi Rp15.000 sampai kalian pergi." Haruskah Kopi Peron percaya?',
      ),
      code(
        'text',
        `
        perang harga Rp15.000: Qd = 16.800 - 600 × 15 = 7.800 gelas, masing-masing 3.900 gelas
        laba masing-masing = (Rp15.000 - Rp16.000) × 3.900 = rugi Rp3.900.000 sehari
        `,
        { caption: 'Laba kedua operator saat perang harga. Angkanya ilustrasi.' },
      ),
      table(
        ['Kejadian', 'Laba Kopi Tunggal sehari', 'Laba Kopi Peron sehari'],
        [
          ['Kopi Peron tidak masuk', 'Rp21.600.000', 'nol'],
          ['Kopi Peron masuk, Kopi Tunggal menerima', 'Rp9.600.000', 'Rp9.600.000'],
          ['Kopi Peron masuk, Kopi Tunggal perang harga', 'rugi Rp3.900.000', 'rugi Rp3.900.000'],
        ],
        'Tiga kemungkinan hasil ketika Kopi Peron mempertimbangkan masuk. Angkanya ilustrasi.',
      ),
      p(
        'Kalau Kopi Peron percaya dan tidak masuk, Kopi Tunggal menikmati Rp21.600.000 tanpa pernah perlu melaksanakan ancamannya. Keadaan ini memenuhi syarat keseimbangan Nash, karena dengan ancaman itu tidak masuk adalah pilihan terbaik Kopi Peron. Tetapi bayangkan Kopi Peron sudah terlanjur masuk. Kopi Tunggal kini membandingkan Rp9.600.000 bila menerima dengan rugi Rp3.900.000 bila berperang. Tidak ada manajer waras yang memilih berperang. Ancaman itu tidak bisa dipercaya, dan Kopi Peron yang berpikir ke depan akan masuk.',
      ),
      p(
        'Siaran pers Nobel 1994 memakai contoh yang sama untuk menjelaskan sumbangan Reinhard Selten. Monopolis bisa mengancam pesaing potensial dengan perang harga, dan itu bisa menjadi keseimbangan Nash. Tetapi ancaman itu tidak bisa dipercaya bila perang harga mahal bagi monopolis sendiri. Konsep subgame perfection dari Selten merumuskan syarat bahwa hanya ancaman yang dapat dipercaya yang boleh diperhitungkan. Perhatikan juga hubungannya dengan jual rugi di sub-bab 4.5. Menjual di bawah biaya hanya masuk akal bila pesaing benar-benar pergi dan tidak bisa kembali.',
      ),

      h2('Coba sendiri'),
      p(
        'Bila Kopi Peron menjual 1.200 gelas, berapa respons terbaik Kopi Tunggal, berapa harganya, dan berapa laba Kopi Tunggal? Apakah pasangan jumlah itu keseimbangan Nash?',
      ),
      code(
        'text',
        `
        respons terbaik Kopi Tunggal = (7.200 - 1.200) ÷ 2 = 3.000 gelas
        seluruh pasar = 4.200 gelas, harga = 28 - 4.200 ÷ 600 = 21, yaitu Rp21.000
        laba Kopi Tunggal = (Rp21.000 - Rp16.000) × 3.000 = Rp15.000.000
        respons terbaik Kopi Peron terhadap 3.000 = (7.200 - 3.000) ÷ 2 = 2.100 gelas
        `,
        { caption: 'Jawaban Coba sendiri. Angkanya ilustrasi.' },
      ),
      p(
        'Kopi Tunggal menjual 3.000 gelas dengan laba Rp15.000.000. Tetapi pasangan 3.000 dan 1.200 bukan keseimbangan Nash. Kopi Tunggal memang sudah memilih respons terbaiknya, sedangkan Kopi Peron belum, karena respons terbaiknya terhadap 3.000 gelas adalah 2.100 gelas. Keseimbangan Nash menuntut semua pemain sudah tidak mau pindah.',
      ),

      h2('Rangkuman'),
      ul(
        'Respons terbaik adalah pilihan terbaik seorang pemain untuk satu pilihan tertentu pemain lain.',
        'Dalam oligopoli jumlah, respons terbaik ditemukan dengan memperlakukan sisa permintaan seperti monopolis, lalu memilih jumlah saat pendapatan marginal sama dengan biaya marginal.',
        'Keseimbangan Nash adalah keadaan ketika semua pemain memilih respons terbaik terhadap pilihan yang lain, sehingga tidak ada yang mau pindah sendirian.',
        'Sebuah permainan bisa punya lebih dari satu keseimbangan Nash, dan titik fokus membantu menjelaskan keseimbangan mana yang terjadi.',
        'Ancaman yang merugikan pengancamnya sendiri bila dilaksanakan tidak dapat dipercaya, sehingga tidak perlu diperhitungkan.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Hadiah Nobel Ekonomi 1994 diberikan kepada John Nash, Reinhard Selten, dan John Harsanyi atas sumbangan mereka pada analisis keseimbangan dalam game theory nonkooperatif. Siaran persnya mencatat bahwa dasar pemakaian game theory dalam ekonomi diperkenalkan oleh John von Neumann dan Oskar Morgenstern lewat buku Theory of Games and Economic Behavior pada 1944, dan bahwa lima puluh tahun kemudian game theory sudah menjadi alat utama untuk menganalisis persoalan ekonomi.',
      ),
      p(
        'Nash menulis disertasi berjudul Non-cooperative Games pada 1950. Menurut siaran pers itu, sumbangan terpentingnya adalah konsep penyelesaian yang berlaku umum untuk berapa pun jumlah pemain dan apa pun preferensinya, yang kemudian disebut keseimbangan Nash. Siaran pers itu menyebut analisis oligopoli sebagai salah satu persoalan ekonomi yang berasal dari permainan nonkooperatif, dan menyebut keseimbangan Nash sebagai alat standar di hampir semua bidang teori ekonomi, terutama dalam studi persaingan antarperusahaan.',
      ),
      p(
        'Selten menyempurnakan konsep Nash untuk interaksi yang berlangsung bertahap, lewat syarat subgame perfection yang dibahas di bagian 5. Siaran pers itu juga mencatat bahwa ia menerapkan konsep tersebut pada analisis persaingan dengan sedikit penjual. Harsanyi menunjukkan cara menganalisis permainan ketika pemain tidak tahu persis tujuan pemain lain. Salah satu contohnya sangat dekat dengan sub-bab 4.4, yaitu pengaturan monopoli ketika pengatur tidak tahu persis biaya perusahaan yang diaturnya.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kata keseimbangan sering dibaca sebagai keadaan yang ideal.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Keseimbangan Nash adalah hasil terbaik bagi semua pemain"',
            'Kata keseimbangan terdengar ideal',
            'Keseimbangan Nash hanya berarti tidak ada yang mau pindah sendirian. Kedua operator mendapat Rp9.600.000, lebih rendah daripada Rp10.800.000 di kartel',
          ],
          [
            '"Setiap permainan punya tepat satu jawaban"',
            'Contoh di buku biasanya punya satu jawaban',
            'Permainan janjian di stasiun punya dua keseimbangan, dan siaran pers Nobel 1994 menyebut keseimbangan yang lebih dari satu sebagai salah satu masalah konsep ini',
          ],
          [
            '"Ancaman yang keras pasti menakutkan pesaing"',
            'Ancaman terdengar seperti tanda kekuatan',
            'Ancaman hanya berpengaruh bila pengancam memang untung melaksanakannya. Perang harga Rp15.000 membuat Kopi Tunggal rugi Rp3.900.000 sehari, jadi Kopi Peron tidak perlu percaya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p(
        'Kesalahan menghitung respons terbaik biasanya terjadi saat permintaan pesaing lupa dikurangkan.',
      ),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mencari respons terbaik dengan permintaan seluruh pasar',
            'Permintaan pasar itulah yang tertulis di soal',
            'Respons terbaik memakai sisa permintaan. Bila Kopi Peron menjual 1.800 gelas, harga untuk gelas pertama Kopi Tunggal sudah Rp25.000, bukan Rp28.000',
          ],
          [
            'Memeriksa keseimbangan Nash dari satu pemain saja',
            'Satu pemain sudah tidak mau pindah',
            'Semua pemain harus sudah memilih respons terbaiknya. Pada 3.000 dan 1.200, Kopi Tunggal puas tetapi Kopi Peron mau pindah ke 2.100',
          ],
          [
            'Mengira keseimbangan Nash selalu berada di tengah diagram',
            'Titik temu kurva reaksi memang terlihat di tengah',
            'Keseimbangan Nash adalah setiap gabungan pilihan yang membuat semua pemain tidak mau pindah, termasuk sama-sama ke pintu utara atau sama-sama ke pintu selatan',
          ],
        ],
      ),

      references(
        {
          label: '10.2 Oligopoly',
          href: 'https://openstax.org/books/principles-economics-3e/pages/10-2-oligopoly',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang oligopoli',
        },
        {
          label: 'The Prize in Economics 1994, Press release',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/1994/press-release/',
          source: 'NobelPrize.org',
          note: 'Keseimbangan Nash, subgame perfection dari Selten, dan informasi tidak lengkap dari Harsanyi',
        },
        {
          label: 'The Prize in Economic Sciences 2005, Popular information',
          href: 'https://www.nobelprize.org/prizes/economic-sciences/2005/popular-information/',
          source: 'NobelPrize.org',
          note: 'Titik fokus dari percobaan Schelling di kelas',
        },
      ),
    ],
  ),

  written(
    'kartel-di-dunia-nyata',
    'Kartel di Dunia Nyata',
    14,
    'Dua pasal Undang-Undang Nomor 5 Tahun 1999 yang menjerat kartel, kenapa perjanjian tidak harus tertulis, putusan KPPU tentang kesepakatan pengafkiran indukan ayam pedaging pada 2015, denda dan efek jera sebelum dan sesudah Undang-Undang Cipta Kerja, cara membaca kartel dengan game theory, dan putusan KPPU tentang tiket pesawat kelas ekonomi.',
    [
      p(
        'Sub-bab 5.2 sampai 5.4 memakai kartel kopi di stasiun sebagai ilustrasi. Di dunia nyata, kartel jarang diumumkan. Para pelakunya tahu kesepakatan seperti itu dilarang, sehingga bukti yang tersisa sering kali hanya berupa catatan rapat, pola harga yang bergerak bersamaan, atau perilaku yang sulit dijelaskan tanpa adanya kesepakatan.',
      ),
      p(
        'Dimas membaca dua putusan Komisi Pengawas Persaingan Usaha yang pernah dibahas dosennya. Yang pertama tentang perusahaan pembibitan ayam yang bersepakat memusnahkan jutaan ekor indukan ayam. Yang kedua tentang maskapai penerbangan yang dinilai bersama-sama mengurangi tiket murah. Keduanya ternyata bisa dibaca dengan alat yang sama dengan sub-bab sebelumnya.',
      ),
      callout(
        'info',
        'Sumber sub-bab ini',
        'Isi pasal, fakta, dan angka di sub-bab ini dikutip dari salinan putusan resmi KPPU Perkara Nomor 02/KPPU-I/2016 dan Perkara Nomor 15/KPPU-I/2019, serta dari teks Undang-Undang Nomor 6 Tahun 2023 di JDIH BPK. Putusan KPPU dapat diajukan keberatan ke pengadilan, dan materi ini tidak memeriksa kelanjutan kedua perkara setelah putusan dibacakan.',
      ),

      terms(
        {
          term: 'perjanjian (agreement)',
          meaning:
            'Menurut Pasal 1 angka 7 Undang-Undang Nomor 5 Tahun 1999 sebagaimana dikutip dalam putusan KPPU, suatu perbuatan satu atau lebih pelaku usaha untuk mengikatkan diri terhadap satu atau lebih pelaku usaha lain dengan nama apa pun, baik tertulis maupun tidak tertulis. Contohnya kesepakatan pengafkiran indukan ayam yang ditandatangani dua belas perusahaan.',
        },
        {
          term: 'penetapan harga (price fixing)',
          meaning:
            'Perjanjian antarpesaing untuk menetapkan harga yang harus dibayar konsumen, yang dilarang Pasal 5. Contohnya kesepakatan meniadakan diskon dalam perkara tiket pesawat.',
        },
        {
          term: 'tindakan bersama (concerted action)',
          meaning:
            'Rangkaian perilaku beberapa pelaku usaha yang bergerak seragam, yang menurut Majelis Komisi bukan hasil keputusan masing-masing yang berdiri sendiri. Contohnya pengurangan subclass promo oleh beberapa maskapai pada waktu yang hampir bersamaan.',
        },
        {
          term: 'plus factors',
          meaning:
            'Bukti tambahan di luar keseragaman perilaku, yang membuat keseragaman itu lebih masuk akal dijelaskan dengan kesepakatan daripada dengan persaingan biasa. Contohnya pasar yang hanya berisi beberapa kelompok besar dan harga pesaing yang dipantau setiap saat.',
        },
        {
          term: 'indukan ayam (Parent Stock)',
          meaning:
            'Ayam induk yang telurnya ditetaskan menjadi anak ayam pedaging, disingkat PS. Anak ayam umur sehari yang dihasilkannya disebut Day Old Chick Final Stock atau DOC FS, yang dibesarkan peternak sampai menjadi ayam hidup siap potong. Contohnya enam juta ekor PS yang disepakati untuk dimusnahkan pada 2015.',
        },
        {
          term: 'afkir dini (early culling)',
          meaning:
            'Pemusnahan ternak yang sebenarnya masih produktif sebelum masa produktifnya habis. Contohnya pemusnahan indukan ayam pedaging dalam perkara KPPU tahun 2016.',
        },
        {
          term: 'subclass',
          meaning:
            'Tingkatan harga di dalam kelas penerbangan yang sama. Kursinya sama, tetapi setiap subclass punya harga berbeda, dan maskapai mengatur berapa kursi yang dibuka untuk setiap subclass. Contohnya subclass promo yang paling murah.',
        },
      ),

      h2('1. Dua pasal untuk kartel'),
      p(
        'Undang-Undang Nomor 5 Tahun 1999 punya beberapa pasal tentang perjanjian antarpesaing, dan dua di antaranya paling sering dipakai untuk kartel. Pasal 5 ayat 1, sebagaimana dikutip dalam putusan KPPU, melarang pelaku usaha membuat perjanjian dengan pelaku usaha pesaingnya untuk menetapkan harga atas suatu barang dan atau jasa yang harus dibayar oleh konsumen atau pelanggan pada pasar bersangkutan yang sama.',
      ),
      p(
        'Pasal 11 melarang pelaku usaha membuat perjanjian dengan pelaku usaha pesaingnya, yang bermaksud untuk mempengaruhi harga dengan mengatur produksi dan atau pemasaran suatu barang dan atau jasa, yang dapat mengakibatkan terjadinya praktek monopoli dan atau persaingan usaha tidak sehat.',
      ),
      p(
        'Dalam bahasa Bab 5, Pasal 5 menyasar harga secara langsung, sedangkan Pasal 11 menyasar jumlah yang dijual untuk menggerakkan harga. Kartel kopi di sub-bab 5.2, yang membagi 1.800 gelas untuk setiap operator, adalah contoh perilaku yang disasar Pasal 11.',
      ),
      p(
        'Undang-undang ini sudah diubah. Pasal 118 Undang-Undang Cipta Kerja, yang kini berlaku sebagai Undang-Undang Nomor 6 Tahun 2023, mengubah Pasal 44 sampai Pasal 48 dan menghapus Pasal 49. Pasal 5 dan Pasal 11 tidak termasuk yang diubah, sehingga kutipan di atas masih berlaku.',
      ),

      h2('2. Perjanjian tidak harus tertulis'),
      p(
        'Kata perjanjian dalam undang-undang ini lebih luas daripada kontrak bertanda tangan. Pasal 1 angka 7, sebagaimana dikutip dalam putusan KPPU, mengartikannya sebagai perbuatan pelaku usaha untuk mengikatkan diri terhadap pelaku usaha lain dengan nama apa pun, baik tertulis maupun tidak tertulis. Dalam putusan perkara bibit ayam, Majelis Komisi mencatat bahwa pembuat undang-undang memang ingin memperluas pengertian perjanjian dibanding pengertian dalam Kitab Undang-Undang Hukum Perdata.',
      ),
      p(
        'Pengertian yang luas ini sejalan dengan sub-bab 5.3. Kerja sama dalam permainan berulang bisa bertahan tanpa dokumen apa pun, cukup dengan saling memantau dan ancaman balasan. Kalau hukum hanya mempersoalkan kontrak tertulis, kartel yang paling rapi justru yang paling aman.',
      ),

      h2('3. Kesepakatan memusnahkan indukan ayam'),
      p(
        'Perkara Nomor 02/KPPU-I/2016 membahas pengaturan produksi bibit ayam pedaging di Indonesia. Rantai usahanya dimulai dari indukan ayam, atau Parent Stock, yang menghasilkan anak ayam umur sehari, atau DOC FS, yang lalu dibesarkan peternak menjadi ayam hidup. Menurut Majelis Komisi, pada 14 September 2015 dua belas perusahaan pembibitan bersepakat memusnahkan 6 juta ekor indukan dan memotong 40 persen telur tetas, dengan pengawasan silang di antara para pembibit yang dievaluasi berkala oleh asosiasi mereka.',
      ),
      p(
        'Alasan yang dikemukakan adalah kelebihan pasokan, yang membuat harga ayam hidup di tingkat peternak jatuh. Majelis Komisi menilai isu kelebihan pasokan itu tidak didasarkan pada data yang valid dan tidak dapat dipertanggungjawabkan. Keterangan pemerintah di persidangan menyebut bahwa pemerintah tidak punya data permintaan dan penawaran yang valid, dan hanya menerima data dari para pelaku usaha yang dikoordinasi asosiasinya.',
      ),
      p(
        'Kesepakatan itu benar-benar dilaksanakan. Majelis Komisi mencatat pemusnahan tahap I sebanyak 2 juta ekor indukan, dan menghitung dampaknya pada jumlah anak ayam dengan anggapan setiap indukan menghasilkan 32 ekor anak ayam dalam sisa masa produktifnya.',
      ),
      code(
        'text',
        `
        indukan yang dimusnahkan pada tahap I  = 2.000.000 ekor
        anak ayam yang tidak jadi dihasilkan   = 2.000.000 × 32 = 64.000.000 ekor
        `,
        { caption: 'Hitungan Majelis Komisi dalam putusan Perkara Nomor 02/KPPU-I/2016.' },
      ),
      p(
        'Persis seperti kartel di sub-bab 5.2, jumlah yang lebih sedikit membuat harga naik. Majelis Komisi menyimpulkan harga rata-rata anak ayam pada November dan Desember 2015 di sebelas terlapor naik dibanding rata-rata Februari sampai Oktober 2015, dan menyebut kenaikan itu berdampak pada kerugian peternak, baik yang terintegrasi maupun yang mandiri, yang nilainya mencapai lebih kurang Rp224.000.000.000 selama dua bulan itu. Putusan yang sama menggambarkan peternak mandiri sebagai penerima harga, sama seperti kios Pak Hendra di Bab 3, sehingga mereka tidak bisa menghindari harga anak ayam yang lebih mahal.',
      ),
      p(
        'Para terlapor juga berdalil bahwa kesepakatan itu adalah public cartel, yaitu kesepakatan yang diprakarsai pemerintah untuk kepentingan umum. Majelis Komisi menolaknya. Menurut putusan itu, inisiatif kesepakatan berasal dari pelaku usaha, Majelis tidak menemukan satu pun peraturan perundang-undangan yang menjadi dasar afkir dini, dan tidak ada surat keputusan resmi pejabat berwenang yang memerintahkannya. Kehadiran pejabat dalam proses itu dinilai hanya memfasilitasi kepentingan pelaku usaha.',
      ),
      p(
        'Majelis Komisi menyatakan kedua belas terlapor terbukti secara sah dan meyakinkan melanggar Pasal 11, membatalkan perjanjian pengafkiran tanggal 14 September 2015, dan menghukum sebelas terlapor membayar denda antara Rp1.211.331.000 dan Rp25.000.000.000. Dua denda terbesar, masing-masing Rp25.000.000.000, dijatuhkan kepada Terlapor I PT Charoen Pokphand Indonesia, Tbk. dan Terlapor II PT Japfa Comfeed Indonesia, Tbk. Putusan itu ditetapkan dalam musyawarah Majelis Komisi pada 20 September 2016 dan dibacakan pada 13 Oktober 2016.',
      ),

      h2('4. Denda dan efek jera'),
      p(
        'Kenapa denda dua perusahaan terbesar sama persis? Putusan itu menjelaskan bahwa Pasal 47 ayat 2 huruf g, pada saat perkara diputus, membatasi denda paling rendah Rp1.000.000.000 dan paling tinggi Rp25.000.000.000. Peraturan Komisi yang menjadi pedomannya membatasi denda paling banyak 10 persen dari total nilai penjualan terlapor pada tahun berjalan, dan karena 10 persen penjualan kedua perusahaan itu jauh melebihi Rp25.000.000.000, yang dikenakan adalah batas tertinggi undang-undang.',
      ),
      code(
        'text',
        `
        jumlah denda sebelas terlapor           = Rp119.670.012.000
        kerugian peternak menurut Majelis Komisi = lebih kurang Rp224.000.000.000 dalam dua bulan
        `,
        {
          caption: 'Denda dibanding perkiraan kerugian dalam putusan Perkara Nomor 02/KPPU-I/2016.',
        },
      ),
      p(
        'Dari sudut pandang sub-bab 5.3, denda adalah bagian dari payoff. Kalau denda yang diperkirakan lebih kecil daripada tambahan laba dari kartel, ancaman hukum kehilangan sebagian kekuatannya. Majelis Komisi sendiri menilai bahwa afkir dini itu tidak menimbulkan kerugian bagi para terlapor, kecuali satu perusahaan yang memang sudah mengurangi produksi atas pilihannya sendiri sebelum kesepakatan, karena kerugian akibat pemusnahan tertutup oleh kenaikan harga anak ayam, penjualan daging indukan yang diafkir, dan penghematan biaya pakan serta obat.',
      ),
      p(
        'Aturan dendanya sekarang sudah berbeda. Undang-Undang Nomor 6 Tahun 2023 mengubah Pasal 47 sehingga Komisi dapat mengenakan denda paling sedikit Rp1.000.000.000, sedangkan kriteria, jenis, dan besaran denda diatur lebih lanjut dengan Peraturan Pemerintah. Batas tertinggi Rp25.000.000.000 tidak lagi tertulis di undang-undang.',
      ),

      h2('5. Membaca kartel dengan game theory'),
      p(
        'Perkara bibit ayam memperlihatkan hampir semua unsur yang dibahas di Bab 5. Kesepakatannya membatasi jumlah untuk menaikkan harga, seperti kartel di sub-bab 5.2. Ada pengawasan silang di antara para pembibit, yaitu cara memastikan kecurangan cepat ketahuan seperti syarat pertama di sub-bab 5.3.',
      ),
      p(
        'Masalah pembagian juga muncul. Majelis Komisi mencatat bahwa setelah pertemuan lanjutan pada 21 September 2015, persentase pengafkiran setiap perusahaan belum disepakati, karena ada perbedaan metode penentuan antara PT Charoen Pokphand Indonesia dan PT Japfa Comfeed. Menurut keterangan salah satu terlapor yang dikutip putusan, pembagian berdasarkan pangsa pasar akan menguntungkan PT Charoen Pokphand, sedangkan pembagian berdasarkan angka impor Grand Parent Stock, yaitu generasi ayam di atas indukan, akan menguntungkan PT Japfa Comfeed. Siapa memangkas berapa adalah pertanyaan yang selalu membuat kartel sulit disepakati, dan di perkara ini persentasenya baru disepakati dengan difasilitasi pemerintah.',
      ),

      h2('Coba sendiri'),
      p(
        'Tabel dalam putusan Perkara Nomor 02/KPPU-I/2016 memuat tambahan penerimaan setiap terlapor dari selisih harga anak ayam pada November dan Desember 2015 dibanding rata-rata Februari sampai Oktober 2015. Untuk dua perusahaan terbesar, tambahan penerimaan itu Rp72.631.053.600 untuk Charoen dan Rp93.097.685.096 untuk Japfa, sedangkan denda masing-masing Rp25.000.000.000. Berapa persen denda dibanding tambahan penerimaan dua bulan itu?',
      ),
      code(
        'text',
        `
        Charoen = Rp25.000.000.000 ÷ Rp72.631.053.600 × 100 = 34,42 persen
        Japfa   = Rp25.000.000.000 ÷ Rp93.097.685.096 × 100 = 26,85 persen
        `,
        { caption: 'Jawaban Coba sendiri, dari angka dalam putusan.' },
      ),
      p(
        'Denda masing-masing perusahaan hanya sekitar seperempat sampai sepertiga tambahan penerimaan dua bulan yang dihitung Majelis Komisi. Perbandingan ini sederhana, karena penerimaan belum dikurangi biaya, dan Majelis Komisi hanya menghitung dua bulan. Tetapi ia menjelaskan kenapa efek jera bergantung pada besarnya denda dibanding keuntungan dari pelanggaran, dan kenapa batas tertinggi Rp25.000.000.000 kemudian dihapus dari undang-undang.',
      ),

      h2('Rangkuman'),
      ul(
        'Pasal 5 Undang-Undang Nomor 5 Tahun 1999 melarang perjanjian antarpesaing untuk menetapkan harga, dan Pasal 11 melarang perjanjian antarpesaing untuk mengatur produksi atau pemasaran dengan maksud mempengaruhi harga.',
        'Perjanjian dalam undang-undang ini mencakup perjanjian tidak tertulis, sejalan dengan kerja sama dalam permainan berulang.',
        'Dalam perkara bibit ayam, dua belas perusahaan terbukti melanggar Pasal 11 karena bersepakat memusnahkan indukan untuk mengurangi produksi anak ayam, dan dalil public cartel ditolak.',
        'Denda yang lebih kecil daripada keuntungan kartel melemahkan efek jera, dan Undang-Undang Nomor 6 Tahun 2023 menghapus batas tertinggi denda Rp25.000.000.000 dari undang-undang.',
        'Pengawasan silang dan perselisihan pembagian jatah dalam perkara itu adalah gambaran nyata godaan curang dan masalah pembagian kartel.',
      ),

      h2('Studi kasus di dunia nyata'),
      p(
        'Perkara Nomor 15/KPPU-I/2019 membahas jasa angkutan udara niaga berjadwal penumpang kelas ekonomi dalam negeri. Terlapornya tujuh maskapai, yaitu PT Garuda Indonesia (Persero), Tbk., PT Citilink Indonesia, PT Sriwijaya Air, PT NAM Air, PT Batik Air Indonesia, PT Lion Mentari, dan PT Wings Abadi. Dalam pertimbangan tentang struktur pasar, Majelis Komisi mencatat bahwa bergabungnya Sriwijaya Air dan NAM Air dalam kelompok usaha Garuda membuat pasar dikuasai dua kelompok usaha. Menurut tabel pangsa pasar dalam pertimbangan itu, kelompok Lion menguasai 49,22 persen penjualan sampai Mei 2019, dan kelompok Garuda 45,55 persen.',
      ),
      p(
        'Tidak ada perjanjian tertulis yang ditemukan. Majelis Komisi menilai telah terjadi tindakan bersama berupa pengurangan subclass promo untuk seluruh rute dalam negeri pada waktu yang hampir bersamaan oleh seluruh terlapor. Menurut Majelis, tindakan bersama yang didukung plus factors itu bukan tindakan yang berdiri sendiri, melainkan kesepakatan berupa meniadakan diskon atau membuat keseragaman diskon, dan meniadakan produk yang ditawarkan dengan harga murah, sehingga membatasi pasokan dan memelihara harga tinggi. Pengurangan subclass murah itu menyebabkan kenaikan harga, sehingga konsumen membayar lebih mahal.',
      ),
      p(
        'Majelis Komisi juga menyebut keadaan pasar yang memudahkan tindakan bersama. Jumlah pelaku usaha sedikit dan pasarnya terkonsentrasi, konsumen memandang produknya saling menggantikan, harga pesaing dipantau setiap saat dalam sehari, penyesuaian harga bisa dilakukan segera, informasi harga sangat mudah didapat, dan hambatan masuknya tinggi. Daftar ini hampir sama dengan syarat bertahannya kerja sama dalam permainan berulang di sub-bab 5.3, yaitu pemain sedikit, kecurangan cepat ketahuan, dan balasan bisa segera diberikan.',
      ),
      p(
        'Majelis Komisi menyatakan ketujuh terlapor terbukti secara sah dan meyakinkan melanggar Pasal 5, tetapi tidak terbukti melanggar Pasal 11. Tidak ada denda. Para terlapor diperintahkan memberitahukan secara tertulis kepada KPPU sebelum mengambil setiap kebijakan yang akan berpengaruh terhadap peta persaingan usaha, harga tiket yang dibayar konsumen, dan masyarakat, selama 2 tahun sejak putusan berkekuatan hukum tetap. Di antara hal yang meringankan, Majelis menyebut dampak pandemi COVID-19 yang sangat besar terhadap perekonomian dan kesulitan industri penerbangan. Putusan itu ditetapkan dalam musyawarah pada 22 Juni 2020 dan dibacakan pada 23 Juni 2020.',
      ),

      h2('Salah kaprah yang sering terdengar'),
      p('Kartel sering dibayangkan sebagai pertemuan rahasia dengan dokumen bertanda tangan.'),
      table(
        ['Yang sering terdengar', 'Kenapa terdengar masuk akal', 'Yang sebenarnya'],
        [
          [
            '"Tanpa dokumen perjanjian, kartel tidak bisa dibuktikan"',
            'Perjanjian biasanya dibayangkan sebagai kertas bertanda tangan',
            'Pasal 1 angka 7 mencakup perjanjian tidak tertulis, dan dalam perkara tiket pesawat Majelis Komisi menyimpulkan kesepakatan dari tindakan bersama yang didukung plus factors',
          ],
          [
            '"Kesepakatan yang dihadiri pejabat pemerintah pasti boleh"',
            'Kehadiran pejabat terasa seperti izin',
            'Dalam perkara bibit ayam, Majelis Komisi tidak menemukan peraturan yang menjadi dasar afkir dini dan menolak dalil public cartel',
          ],
          [
            '"Mengurangi produksi adalah urusan dalam perusahaan sendiri"',
            'Setiap perusahaan bebas mengatur produksinya',
            'Mengatur produksi sendiri memang boleh. Yang dilarang Pasal 11 adalah perjanjian dengan pesaing untuk mengatur produksi dengan maksud mempengaruhi harga',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      p('Kesalahan membaca perkara kartel biasanya terjadi saat bukti dan pasal dicampur.'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira harga yang sama di semua penjual pasti bukti kartel',
            'Harga yang seragam terlihat mencurigakan',
            'Di persaingan sempurna harga juga seragam. Dalam perkara tiket pesawat, Majelis Komisi mendasarkan kesimpulannya pada tindakan bersama yang didukung plus factors, bukan keseragaman saja',
          ],
          [
            'Menyamakan Pasal 5 dan Pasal 11',
            'Keduanya tentang perjanjian antarpesaing',
            'Pasal 5 tentang menetapkan harga, Pasal 11 tentang mengatur produksi atau pemasaran untuk mempengaruhi harga. Perkara tiket pesawat terbukti melanggar Pasal 5 tetapi tidak terbukti melanggar Pasal 11',
          ],
          [
            'Mengutip batas denda Rp25.000.000.000 sebagai aturan yang berlaku sekarang',
            'Angka itu tertulis di putusan tahun 2016',
            'Undang-Undang Nomor 6 Tahun 2023 mengubah Pasal 47 menjadi denda paling sedikit Rp1.000.000.000, dengan besaran denda diatur lebih lanjut dalam Peraturan Pemerintah',
          ],
        ],
      ),

      references(
        {
          label: '11.2 Regulating Anticompetitive Behavior',
          href: 'https://openstax.org/books/principles-economics-3e/pages/11-2-regulating-anticompetitive-behavior',
          source: 'OpenStax, Principles of Economics 3e',
          note: 'Bacaan lanjutan dari buku yang sama tentang pengawasan kartel',
        },
        {
          label:
            'UU No. 5 Tahun 1999 tentang Larangan Praktek Monopoli dan Persaingan Usaha Tidak Sehat',
          href: 'https://peraturan.bpk.go.id/Details/45280/uu-no-5-tahun-1999',
          source: 'JDIH BPK',
          note: 'Status undang-undang dan perubahannya',
        },
        {
          label:
            'UU No. 6 Tahun 2023 tentang Penetapan Peraturan Pemerintah Pengganti Undang-Undang Nomor 2 Tahun 2022 tentang Cipta Kerja menjadi Undang-Undang',
          href: 'https://peraturan.bpk.go.id/Details/246523/uu-no-6-tahun-2023',
          source: 'JDIH BPK',
          note: 'Pasal 118 yang mengubah Pasal 44 sampai Pasal 48 dan menghapus Pasal 49 Undang-Undang Nomor 5 Tahun 1999',
        },
        {
          label: 'Perkara Nomor 02/KPPU-I/2016',
          href: 'https://putusan.kppu.go.id/_lib/file/doc/Putusan_Perkara_No02_KPPU-I_2016_Upload28112016.pdf',
          source: 'Komisi Pengawas Persaingan Usaha',
          note: 'Salinan putusan tentang pengaturan produksi bibit ayam pedaging',
        },
        {
          label: 'Perkara Nomor 15/KPPU-I/2019',
          href: 'https://putusan.kppu.go.id/_lib/file/doc/Final%20Salinan%20Putusan%2015-KPPU-I-2019.pdf',
          source: 'Komisi Pengawas Persaingan Usaha',
          note: 'Salinan putusan tentang tiket pesawat kelas ekonomi dalam negeri',
        },
      ),
    ],
  ),
];
