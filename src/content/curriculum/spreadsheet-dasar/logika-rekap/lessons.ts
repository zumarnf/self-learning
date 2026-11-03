import { callout, code, h2, p, references, steps, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Spreadsheet Dasar — Chapter 3, six lessons.
 *
 * Choosing results with IF and the logical functions, handling errors on purpose, and summarising
 * with COUNTIF, SUMIF, their multi-criteria forms, and SUMPRODUCT. Every lesson uses the same
 * fifteen Kopi Pagi transactions, defined once below so the table is identical wherever it shows.
 *
 * Every result was computed in LibreOffice Calc 25.8.7 and 24.2.7 with the id-ID locale and the
 * Excel A1 reference syntax (plans/kategori-spreadsheet/kasus/d3*.json).
 */

const tabelPenjualan = table(
  [
    'Baris',
    'A Tanggal',
    'B Cabang',
    'C Menu',
    'D Kategori',
    'E Harga',
    'F Jumlah',
    'G Total',
    'H Anggota',
  ],
  [
    ['2', '01/08/2026', 'Bandung', 'Kopi susu', 'Kopi', '18000', '3', '54000', 'Ya'],
    ['3', '01/08/2026', 'Bandung', 'Americano', 'Kopi', '15000', '2', '30000', 'Tidak'],
    ['4', '01/08/2026', 'Bogor', 'Teh tarik', 'Non-kopi', '15000', '4', '60000', 'Ya'],
    ['5', '02/08/2026', 'Bogor', 'Kopi susu', 'Kopi', '18000', '1', '18000', 'Tidak'],
    ['6', '02/08/2026', 'Depok', 'Croissant', 'Makanan', '22000', '2', '44000', 'Ya'],
    ['7', '02/08/2026', 'Bandung', 'Kopi susu', 'Kopi', '18000', '5', '90000', 'Ya'],
    ['8', '03/08/2026', 'Depok', 'Kopi susu', 'Kopi', '18000', '2', '36000', 'Tidak'],
    ['9', '03/08/2026', 'Bogor', 'Americano', 'Kopi', '15000', '3', '45000', 'Ya'],
    ['10', '03/08/2026', 'Bandung', 'Croissant', 'Makanan', '22000', '1', '22000', 'Tidak'],
    ['11', '04/08/2026', 'Depok', 'Teh tarik', 'Non-kopi', '15000', '2', '30000', 'Ya'],
    ['12', '04/08/2026', 'Bandung', 'Teh tarik', 'Non-kopi', '15000', '3', '45000', 'Tidak'],
    ['13', '05/08/2026', 'Bogor', 'Kopi susu', 'Kopi', '18000', '4', '72000', 'Ya'],
    ['14', '05/08/2026', 'Depok', 'Americano', 'Kopi', '15000', '1', '15000', 'Ya'],
    ['15', '06/08/2026', 'Bandung', 'Kopi gula aren', 'Kopi', '20000', '2', '40000', 'Tidak'],
    ['16', '06/08/2026', 'Bogor', 'Croissant', 'Makanan', '22000', '3', '66000', 'Tidak'],
  ],
  'Sheet Penjualan Bab 3. Kolom G berisi `=E2*F2` dan seterusnya. Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
);

export const lessons: LessonDraft[] = [
  written(
    'fungsi-if',
    'IF, Memilih Hasil Berdasarkan Syarat',
    11,
    'Cara kerja fungsi IF, perbandingan teks dan sel kosong, IF bertingkat untuk kategori seperti Emas, Perak, dan Perunggu, dan urutan syarat yang membuat hasilnya salah tanpa pesan.',
    [
      p(
        'Bu Rina ingin setiap transaksi di tabel penjualan diberi label. Transaksi bernilai 50.000 ke atas disebut Besar, sisanya Kecil, supaya ia tahu seberapa sering pelanggan memesan banyak. Dengan lima belas transaksi, ia bisa memberi label dengan mata. Dengan tiga ribu transaksi sebulan, ia butuh spreadsheet yang memutuskan sendiri.',
      ),
      p(
        'Fungsi `IF` adalah cara spreadsheet mengambil keputusan. Ia memeriksa sebuah syarat, lalu memilih satu dari dua hasil, tergantung syaratnya benar atau salah. Hampir semua rumus yang terasa pintar di spreadsheet dibangun di atas fungsi ini, dari label sederhana sampai perhitungan bonus bertingkat. Sub-bab ini memakai tabel penjualan Kopi Pagi yang juga dipakai di seluruh Bab 3.',
      ),
      tabelPenjualan,

      terms(
        {
          term: 'IF',
          meaning:
            'Fungsi yang memilih hasil berdasarkan syarat, dengan sintaks `IF(syarat;hasil_jika_benar;hasil_jika_salah)`. Dokumentasi Microsoft menyebut argumen ketiga boleh tidak diisi. Rumus `=IF(G2>=50000;"Besar";"Kecil")` menghasilkan Besar untuk transaksi 54000.',
        },
        {
          term: 'logical test (syarat)',
          meaning:
            'Argumen pertama `IF`, yaitu perbandingan atau rumus apa pun yang menghasilkan nilai logika benar atau salah. Contohnya `G2>=50000`, `H2="Ya"`, atau `B2<>"Bogor"`. Kamu sudah mengenal operator perbandingan ini di sub-bab 2.1.',
        },
        {
          term: 'nested IF (IF bertingkat)',
          meaning:
            'Fungsi `IF` yang diletakkan di dalam `IF` lain untuk memilih lebih dari dua hasil. `=IF(G2>=60000;"Emas";IF(G2>=40000;"Perak";"Perunggu"))` memilih satu dari tiga label. Bantuan Google menyebut fungsi di dalam fungsi lain dikerjakan dari yang paling dalam.',
        },
        {
          term: 'string kosong (teks kosong)',
          meaning:
            'Dua tanda kutip tanpa isi, ditulis `""`, artinya teks kosong. Dipakai sebagai hasil `IF` supaya sel tampak kosong, misalnya `=IF(F2=0;"";G2/F2)`. Sel itu tampak kosong tetapi sebenarnya berisi rumus, dan sub-bab 3.3 memperlihatkan bahwa `ISBLANK` menganggapnya tidak kosong.',
        },
        {
          term: 'EXACT',
          meaning:
            'Fungsi yang membandingkan dua teks dan membedakan huruf besar kecil. Dokumentasi Microsoft menyebut `EXACT` peka huruf besar kecil tetapi mengabaikan perbedaan format. `=EXACT(H2;"Ya")` bernilai benar hanya bila isinya persis Ya.',
        },
      ),

      h2('1. Satu syarat, dua hasil'),
      p('Rumus label Besar dan Kecil ditulis di kolom baru, lalu diseret ke bawah.'),
      code('text', `=IF(G2>=50000;"Besar";"Kecil")`, { caption: 'Diketik di baris 2' }),
      p(
        'Bacalah rumus ini sebagai kalimat. Kalau G2 lebih besar atau sama dengan 50000, tulis Besar, kalau tidak, tulis Kecil. Untuk baris 2 dengan total 54000, hasilnya Besar. Untuk baris 3 dengan total 30000, hasilnya Kecil. Teks di dalam `IF` harus diapit tanda kutip ganda, sedangkan angka dan alamat sel tidak.',
      ),
      p(
        'Hasil `IF` tidak harus teks. Bisa angka, alamat sel, atau rumus lain. Bu Rina memakai `IF` untuk menghitung harga setelah diskon anggota 10 persen.',
      ),
      table(
        ['Rumus', 'Baris 2, anggota Ya, total 54000', 'Baris 3, anggota Tidak, total 30000'],
        [
          ['`=IF(G2>=50000;"Besar";"Kecil")`', 'Besar', 'Kecil'],
          ['`=IF(H2="Ya";G2*90%;G2)`', '48600', '30000'],
          ['`=IF(G3>=50000;"Besar")` tanpa argumen ketiga', 'tidak diuji', 'SALAH'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. Nilai logika tampil SALAH karena locale id-ID',
      ),
      p(
        'Baris terakhir memperlihatkan apa yang terjadi bila argumen ketiga dibiarkan kosong. Saat syarat salah, `IF` menghasilkan nilai logika salah. Kalau kamu ingin sel tampak kosong, tulis argumen ketiga sebagai `""`.',
      ),
      p(
        'Fungsi `IF` bisa diibaratkan persimpangan jalan dengan papan petunjuk. Pengendara membaca papan, lalu belok kiri atau kanan, tetapi tidak pernah keduanya. Analogi ini berhenti di satu hal. Di jalan, kamu bisa berhenti di persimpangan dan berpikir, sedangkan `IF` selalu memilih salah satu jalan, bahkan bila syaratnya keliru ditulis. Kalau syaratnya salah, ia tetap memilih dengan yakin.',
      ),

      h2('2. Membandingkan teks dan sel kosong'),
      p(
        'Membandingkan teks terlihat mudah, tetapi ada dua jebakan yang dibuktikan di LibreOffice. Yang pertama huruf besar kecil, yang kedua sel kosong.',
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=IF(H2="ya";"cocok";"tidak cocok")`',
            'tidak cocok',
            'H2 berisi Ya dengan huruf besar. Dokumen LibreOffice baru membedakan huruf besar kecil',
          ],
          [
            '`=IF(EXACT(H2;"Ya");"cocok";"tidak")`',
            'cocok',
            '`EXACT` selalu membedakan huruf besar kecil, di aplikasi mana pun',
          ],
          [
            '`=IF(M4="";"belum diisi";M4*2)`',
            'belum diisi',
            'M4 kosong, dan sel kosong sama dengan string kosong',
          ],
          [
            '`=IF(M4=0;"nol atau kosong";"ada")`',
            'nol atau kosong',
            'Sel kosong juga dianggap sama dengan nol',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris pertama berasal dari opsi Case sensitive LibreOffice yang dibahas di sub-bab 1.7. Bantuan LibreOffice menyarankan mematikan opsi itu untuk file yang harus cocok dengan Microsoft Excel, dan dokumentasi Excel menyediakan `EXACT` khusus untuk perbandingan yang membedakan huruf besar kecil. Cara paling aman di ketiga aplikasi adalah menulis teks pembanding persis sama dengan isi sel, termasuk huruf besarnya.',
      ),
      p(
        'Baris ketiga dan keempat memperlihatkan bahwa sel kosong sama dengan `""` dan juga sama dengan 0. Ini berguna untuk menunda perhitungan sampai data diisi. Tetapi kalau sebuah sel bisa benar-benar bernilai nol, pemeriksaan `=0` tidak bisa membedakan nol dari kosong. Pakai `=""` atau `ISBLANK` dari sub-bab 3.3 untuk kasus itu.',
      ),

      h2('3. IF untuk mencegah error'),
      p(
        'Salah satu pemakaian `IF` yang paling sering adalah mencegah pembagian dengan nol. Rumus berikut menghitung harga per gelas dari total dan jumlah, dan sel N5 sengaja dibiarkan kosong.',
      ),
      table(
        ['Rumus', 'Hasil'],
        [
          ['`=IF(F2=0;"";G2/F2)`', '18000, karena F2 berisi 3'],
          ['`=IF(N5=0;"-";G2/N5)`', '-, karena N5 kosong'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Halaman Microsoft untuk error `#DIV/0!` menyebut cara paling sederhana menghindarinya adalah memakai `IF` untuk memeriksa pembaginya lebih dulu. Cara ini lebih baik daripada menyembunyikan error, karena kamu memeriksa penyebab yang spesifik, yaitu pembagi nol, dan membiarkan error lain tetap terlihat.',
      ),

      h2('4. IF bertingkat'),
      p(
        'Bu Rina ingin membagi transaksi menjadi tiga kelas. Emas untuk 60.000 ke atas, Perak untuk 40.000 sampai di bawah 60.000, dan Perunggu untuk sisanya. Dua kemungkinan cukup dengan satu `IF`. Tiga kemungkinan butuh `IF` di dalam `IF`.',
      ),
      code('text', `=IF(G2>=60000;"Emas";IF(G2>=40000;"Perak";"Perunggu"))`),
      table(
        ['Baris', 'Total', 'Hasil'],
        [
          ['7', '90000', 'Emas'],
          ['2', '54000', 'Perak'],
          ['5', '18000', 'Perunggu'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Rumus ini dikerjakan seperti menjawab pertanyaan berurutan. Pertanyaan pertama, apakah total 60.000 ke atas. Kalau ya, selesai dengan Emas. Kalau tidak, barulah pertanyaan kedua diajukan, apakah 40.000 ke atas. Kalau ya, Perak. Kalau tidak, Perunggu. Pertanyaan kedua tidak pernah diajukan untuk transaksi yang sudah Emas.',
      ),
      p(
        'Karena itu urutan pertanyaan sangat penting. Rumus berikut memakai angka yang sama, tetapi menanyakan 40.000 lebih dulu.',
      ),
      code('text', `=IF(G7>=40000;"Perak";IF(G7>=60000;"Emas";"Perunggu"))`),
      p(
        'Untuk baris 7 dengan total 90.000, hasilnya Perak, bukan Emas. Pertanyaan pertama sudah dijawab ya, sehingga pertanyaan kedua tidak pernah sampai. Tidak ada error, hanya hasil yang salah. Aturan praktisnya, saat syaratnya berupa batas angka, mulailah dari batas tertinggi dan turun, atau dari batas terendah dan naik, tetapi jangan dicampur. Sub-bab 3.2 memperkenalkan `IFS`, yang menulis hal yang sama dengan lebih sedikit kurung.',
      ),

      h2('5. Langkah demi langkah menyusun IF bertingkat'),
      p(
        'IF bertingkat paling sering salah bukan karena sintaksnya, tetapi karena urutan syaratnya. Berikut cara menyusunnya untuk label besar, sedang, dan kecil, dengan batas 50000 dan 30000.',
      ),
      steps(
        {
          title: 'Tulis batasnya di kertas',
          body: 'Besar untuk 50000 ke atas, sedang untuk 30000 sampai di bawah 50000, kecil untuk sisanya.',
        },
        {
          title: 'Mulai dari batas terbesar',
          body: 'Syarat pertama `G2>=50000`. Bila benar, hasilnya besar, dan syarat lain tidak perlu diperiksa.',
        },
        {
          title: 'Isi bagian salah dengan IF berikutnya',
          body: 'Bila syarat pertama salah, nilainya pasti di bawah 50000. Cukup periksa `G2>=30000` untuk sedang.',
        },
        {
          title: 'Isi bagian terakhir dengan sisanya',
          body: 'Hasil `IF` paling dalam adalah kecil. Rumus lengkapnya `=IF(G2>=50000;"besar";IF(G2>=30000;"sedang";"kecil"))`.',
        },
        {
          title: 'Uji satu nilai di setiap kelompok',
          body: 'Dalam percobaan, rumus ini menghasilkan kecil untuk total 18000 di baris 5 dan sedang untuk total 45000 di baris 9.',
        },
      ),
      p(
        'Langkah kedua adalah kuncinya. Bila urutannya dibalik dan syarat pertama `G2>=30000`, total 90000 juga memenuhi syarat itu dan langsung berlabel sedang, karena `IF` berhenti di syarat benar pertama. Mulai dari batas terbesar bila memakai lebih besar atau sama dengan, atau dari batas terkecil bila memakai lebih kecil dari.',
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus', 'Hasil yang benar'],
        [
          ['`=IF(H2="Ya";G2*90%;G2)`', '48600, anggota mendapat potongan 10 persen dari 54000'],
          ['`=IF(H3="Ya";G3*90%;G3)`', '30000, bukan anggota sehingga totalnya tetap'],
          ['`=IF(F2=0;0;G2/F2)`', '18000, harga per gelas'],
          ['`=IF(I2="";"kosong";"isi")`', 'kosong, karena kolom I belum berisi apa pun'],
          [
            '`=IF(B2="bandung";"ya";"tidak")`',
            'tidak di LibreOffice dengan opsi Case sensitive bawaan, karena B2 berisi Bandung',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7 pada tabel Penjualan di atas',
      ),
      p(
        'Baris terakhir mengulang temuan bagian 2 dari sisi lain. Rumus yang sama di Excel akan membandingkan teks tanpa membedakan huruf besar kecil, menurut dokumentasi Microsoft yang menyediakan `EXACT` khusus untuk perbandingan yang peka huruf. Kalau file dipakai di dua aplikasi, tulis teks pembanding persis seperti isi datanya.',
      ),

      h2('Rangkuman'),
      ul(
        '`IF(syarat;hasil_jika_benar;hasil_jika_salah)` memilih satu dari dua hasil. Argumen ketiga boleh dikosongkan, dan hasilnya nilai logika salah.',
        'Teks di dalam rumus diapit tanda kutip ganda. Angka dan alamat sel tidak.',
        'Dokumen LibreOffice baru membedakan huruf besar kecil saat membandingkan teks dengan `=`. `EXACT` selalu membedakannya.',
        'Sel kosong sama dengan `""` dan sama dengan 0 dalam perbandingan.',
        '`IF` bisa mencegah `#DIV/0!` dengan memeriksa pembaginya lebih dulu.',
        'IF bertingkat memeriksa syarat berurutan dan berhenti di syarat benar pertama. Urutan syarat menentukan hasil.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina membuat program poin anggota. Transaksi anggota bernilai 60.000 ke atas mendapat 3 poin, 40.000 ke atas mendapat 2 poin, sisanya 1 poin, dan transaksi bukan anggota tidak mendapat poin. Dimas menulis rumus pertamanya.',
      ),
      code('text', `=IF(H2="Ya";IF(G2>=60000;3;IF(G2>=40000;2;1));0)`),
      p(
        'Rumus ini punya tiga tingkat dan mulai sulit dibaca. Bu Rina memeriksanya dengan tiga baris yang jawabannya ia tahu. Baris 7, anggota dengan 90.000, harus 3 poin. Baris 2, anggota dengan 54.000, harus 2 poin. Baris 3, bukan anggota, harus 0 poin. Ketiganya benar.',
      ),
      p(
        'Lalu ia menemukan masalah yang tidak terlihat di tabel. Di file cabang Bogor, kolom Anggota diisi dengan huruf kecil, ya dan tidak. Di LibreOffice dengan opsi Case sensitive yang aktif secara bawaan, syarat `H2="Ya"` tidak cocok dengan ya, sehingga semua anggota Bogor mendapat 0 poin. Ada dua perbaikan, dan Bu Rina memakai keduanya. Ia menyeragamkan isi kolom Anggota menjadi Ya dan Tidak, dan nanti di Spreadsheet Mahir ia memasang data validation supaya kolom itu hanya bisa diisi dua pilihan itu.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =IF(G3>=50000;"Besar")   ->  SALAH
        `,
        { caption: 'Argumen ketiga dikosongkan, di LibreOffice Calc locale id-ID' },
      ),
      p(
        'Bukan error, tetapi sering mengejutkan. Tulisan SALAH atau FALSE muncul karena argumen ketiga tidak diisi. Tambahkan argumen ketiga, misalnya `""` untuk sel yang tampak kosong.',
      ),
      code(
        'text',
        `
        =IF(G2>=50000;Besar;Kecil)   ->  #NAME?
        `,
        { caption: 'Teks tanpa tanda kutip' },
      ),
      p(
        'Tanpa tanda kutip, Besar dan Kecil dibaca sebagai nama range, dan karena tidak ada nama seperti itu, hasilnya `#NAME?`. Tabel kode error LibreOffice menyebut `#NAME?` muncul saat sebuah pengenal tidak bisa dievaluasi. Apit teks dengan tanda kutip ganda.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          ['SALAH atau FALSE di sel', 'Argumen ketiga `IF` tidak diisi', 'Isi argumen ketiga'],
          ['`#NAME?`', 'Teks hasil tidak diapit tanda kutip', 'Tulis `"Besar"`, bukan `Besar`'],
          [
            'Hasil salah tanpa error di IF bertingkat',
            'Urutan syarat tidak berurutan dari batas tertinggi atau terendah',
            'Urutkan syarat dari satu ujung',
          ],
          [
            'Syarat teks tidak pernah cocok di LibreOffice',
            'Huruf besar kecil berbeda dan opsi Case sensitive aktif',
            'Samakan ejaan, atau matikan opsi Case sensitive untuk file bersama Excel',
          ],
          [
            '`#DIV/0!` meski sudah memakai IF',
            'Pembagi diperiksa di sel yang berbeda dengan yang dipakai membagi',
            'Pastikan sel yang diperiksa sama dengan pembaginya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis teks hasil tanpa tanda kutip',
            'Di kalimat biasa teks tidak diberi kutip',
            'Teks tanpa kutip dibaca sebagai nama dan menghasilkan `#NAME?`',
          ],
          [
            'Menulis syarat IF bertingkat dengan urutan acak',
            'Semua syarat sudah ada',
            'Syarat benar pertama menang, sehingga 90.000 bisa diberi label Perak',
          ],
          [
            'Membandingkan teks dengan ejaan berbeda huruf besarnya',
            'Di Excel hasilnya cocok',
            'Dokumen LibreOffice baru membedakan huruf besar kecil',
          ],
          [
            'Memeriksa kosong dengan `=0`',
            'Sel kosong memang dianggap nol',
            'Nol yang sungguhan juga lolos, sehingga nol dan kosong tidak bisa dibedakan',
          ],
          [
            'Menumpuk lima atau enam IF dalam satu rumus',
            'Satu rumus terasa lebih ringkas',
            'Rumus sulit diperiksa. Pakai `IFS`, atau tabel batas dan lookup di Spreadsheet Mahir',
          ],
        ],
      ),
      p(
        'Baris kedua paling licin karena hasilnya selalu tampak masuk akal. Setiap kali menulis IF bertingkat, uji dengan satu nilai di setiap tingkat dan satu nilai tepat di setiap batas, misalnya 60000, 59999, 40000, dan 39999. Nilai di batas adalah tempat kesalahan urutan dan kesalahan tanda `>` atau `>=` paling sering bersembunyi.',
      ),
      callout(
        'tip',
        'Uji di batasnya',
        'Untuk setiap syarat berbatas angka, uji tepat di batas dan satu angka di bawahnya. Kalau aturan berbunyi 60.000 ke atas, nilai 60000 harus masuk dan 59999 tidak.',
      ),

      references(
        {
          label: 'IF function',
          href: 'https://support.microsoft.com/en-us/excel/functions/if-function',
          source: 'Microsoft Support',
        },
        {
          label: 'IF',
          href: 'https://support.google.com/docs/answer/3093364',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Logical Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060105.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'EXACT function',
          href: 'https://support.microsoft.com/en-us/excel/functions/exact-function',
          source: 'Microsoft Support',
        },
        {
          label: 'Calculate',
          href: 'https://help.libreoffice.org/latest/en-US/text/shared/optionen/01060500.html',
          source: 'LibreOffice Help',
          note: 'Opsi Case sensitive',
        },
        {
          label: 'How to correct a #DIV/0! error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-div-0-error',
          source: 'Microsoft Support',
          note: 'Memeriksa pembagi dengan IF',
        },
      ),
    ],
  ),
  written(
    'and-or-ifs-switch',
    'AND, OR, NOT, IFS, dan SWITCH',
    11,
    'Menggabungkan beberapa syarat dengan AND, OR, NOT, dan XOR, lalu memilih banyak kemungkinan dengan IFS dan SWITCH yang lebih mudah dibaca daripada IF bertingkat.',
    [
      p(
        'Kopi Pagi membuat promo baru. Pelanggan mendapat voucher bila ia anggota dan total belanjanya 50.000 ke atas. Cabang Bogor dan Depok juga mendapat jam diskon khusus. Dimas mencoba menuliskan aturan voucher dengan `IF` bertingkat, dan rumusnya menjadi dua `IF` yang saling menempel. Bu Rina bertanya apakah ada cara menulis "dan" langsung di dalam syarat.',
      ),
      p(
        'Ada. `AND` dan `OR` menggabungkan beberapa syarat menjadi satu nilai logika, sehingga satu `IF` cukup. Untuk memilih banyak kemungkinan, `IFS` dan `SWITCH` menggantikan tumpukan `IF` dengan bentuk yang lebih rata dan mudah dibaca. Sub-bab ini memakai tabel penjualan yang sama dengan sub-bab 3.1.',
      ),

      terms(
        {
          term: 'AND',
          meaning:
            'Bernilai benar hanya bila semua syaratnya benar. `=AND(H2="Ya";G2>=50000)` benar bila pelanggan anggota dan totalnya 50.000 ke atas. Dokumentasi Microsoft menyebut `AND` menghasilkan `#VALUE!` bila range yang diberikan tidak berisi nilai logika. Kata and dalam bahasa Inggris berarti dan. Bayangkan pintu dengan dua kunci, yang hanya terbuka bila kedua kunci diputar. Di tabel Penjualan, `=AND(B2="Bandung";G2>=50000)` menghasilkan BENAR karena baris 2 memenuhi keduanya.',
        },
        {
          term: 'OR',
          meaning:
            'Bernilai benar bila setidaknya satu syaratnya benar. `=OR(B2="Bogor";B2="Depok")` benar untuk transaksi di Bogor atau Depok. Kata or berarti atau. Berbeda dengan pengertian sehari-hari, `OR` tetap benar bila semua syaratnya benar sekaligus. Untuk baris 2 yang berisi Bandung, rumus contoh ini menghasilkan SALAH, karena tidak ada satu pun syarat yang benar.',
        },
        {
          term: 'NOT',
          meaning:
            'Membalik nilai logika, benar menjadi salah dan salah menjadi benar. `=NOT(B2="Bandung")` benar untuk semua cabang selain Bandung. Bentuk yang sama bisa ditulis lebih pendek dengan `B2<>"Bandung"`.',
        },
        {
          term: 'XOR',
          meaning:
            'Singkatan exclusive or. Bernilai benar bila jumlah syarat yang benar ganjil, sehingga untuk dua syarat artinya tepat satu yang benar. `=XOR(TRUE();TRUE())` menghasilkan salah. Daftar fungsi Microsoft menandainya ada sejak Excel 2013, dan bantuan LibreOffice menyebutnya ada sejak LibreOffice 4.0.',
        },
        {
          term: 'IFS',
          meaning:
            'Memeriksa beberapa syarat berurutan dan mengembalikan hasil dari syarat benar pertama, dengan sintaks `IFS(syarat1;hasil1;syarat2;hasil2;...)`. Dokumentasi Microsoft menyebut sampai 127 syarat, dan bila tidak ada syarat yang benar, hasilnya `#N/A`. Ada sejak Excel 2019 dan LibreOffice 5.2. Huruf S di akhir menandakan bentuk jamak, beberapa IF sekaligus. Karena tanpa syarat yang benar hasilnya `#N/A`, banyak orang menutup daftar syarat dengan `TRUE()` sebagai syarat yang selalu benar, seperti contoh di bagian 2.',
        },
        {
          term: 'SWITCH',
          meaning:
            'Membandingkan satu nilai dengan daftar nilai, lalu mengembalikan hasil pasangan yang cocok. `=SWITCH(B2;"Bandung";"BDG";"Bogor";"BGR";"DPK")` mengubah nama cabang menjadi kode. Argumen terakhir tanpa pasangan adalah nilai default. Ada sejak Excel 2019 dan LibreOffice 5.2. Kata switch berarti sakelar, yang memilih satu jalur dari beberapa jalur. Dokumentasi Microsoft menyebut bila tidak ada yang cocok dan nilai default tidak diisi, `SWITCH` menghasilkan `#N/A`.',
        },
      ),

      h2('1. AND, OR, dan NOT'),
      table(
        ['Rumus', 'Baris yang diuji', 'Hasil', 'Alasannya'],
        [
          ['`=AND(H2="Ya";G2>=50000)`', 'Baris 2, Ya, 54000', 'BENAR', 'Kedua syarat benar'],
          [
            '`=OR(B2="Bogor";B2="Depok")`',
            'Baris 2, Bandung',
            'SALAH',
            'Tidak ada syarat yang benar',
          ],
          [
            '`=OR(B4="Bogor";B4="Depok")`',
            'Baris 4, Bogor',
            'BENAR',
            'Satu syarat benar sudah cukup',
          ],
          ['`=NOT(H2="Ya")`', 'Baris 2, Ya', 'SALAH', 'Syaratnya benar, lalu dibalik'],
          ['`=XOR(TRUE();FALSE())`', 'Tidak memakai tabel', 'BENAR', 'Tepat satu yang benar'],
          [
            '`=XOR(TRUE();TRUE())`',
            'Tidak memakai tabel',
            'SALAH',
            'Dua yang benar, jumlahnya genap',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Cara mengingat yang paling mudah, `AND` itu ketat dan `OR` itu longgar. `AND` seperti syarat masuk acara yang meminta tiket dan kartu identitas, kurang satu saja kamu tidak boleh masuk. `OR` seperti pembayaran yang menerima tunai atau kartu, salah satu cukup. Analogi ini berhenti di bahasa sehari-hari. Kata atau dalam percakapan sering berarti hanya salah satu, misalnya teh atau kopi, padahal `OR` di spreadsheet tetap benar bila keduanya benar. Untuk arti hanya salah satu, pakai `XOR`.',
      ),
      p(
        'Fungsi-fungsi ini paling berguna di dalam `IF`. Aturan voucher Kopi Pagi menjadi satu rumus.',
      ),
      code('text', `=IF(AND(H7="Ya";G7>=50000);"Dapat voucher";"Tidak")`),
      p(
        'Untuk baris 7, anggota dengan total 90.000, hasilnya Dapat voucher. Rumus ini jauh lebih mudah dibaca daripada dua `IF` yang ditumpuk, dan kalimatnya sama persis dengan aturan promo yang ditulis Bu Rina.',
      ),

      h2('2. IFS untuk banyak kemungkinan'),
      p(
        'Kelas Emas, Perak, dan Perunggu dari sub-bab 3.1 bisa ditulis ulang dengan `IFS`. Setiap pasangan syarat dan hasil ditulis berurutan, tanpa kurung bertumpuk.',
      ),
      code('text', `=IFS(G7>=60000;"Emas";G7>=40000;"Perak";TRUE();"Perunggu")`),
      table(
        ['Rumus', 'Total', 'Hasil'],
        [
          ['`=IFS(G7>=60000;"Emas";G7>=40000;"Perak";TRUE();"Perunggu")`', '90000', 'Emas'],
          ['`=IFS(G5>=60000;"Emas";G5>=40000;"Perak";TRUE();"Perunggu")`', '18000', 'Perunggu'],
          ['`=IFS(G5>=60000;"Emas";G5>=40000;"Perak")` tanpa pasangan terakhir', '18000', '`#N/A`'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Perhatikan pasangan terakhir, `TRUE();"Perunggu"`. `IFS` tidak punya argumen untuk "selain itu". Kalau tidak ada syarat yang benar, dokumentasi Microsoft dan bantuan Google sama-sama menyebut hasilnya `#N/A`, seperti baris ketiga tabel. Menaruh `TRUE()` sebagai syarat terakhir membuat pasangan itu selalu benar, sehingga ia menjadi hasil cadangan untuk semua yang tidak tertangkap syarat sebelumnya.',
      ),
      p(
        'Aturan urutan dari IF bertingkat tetap berlaku. `IFS` juga berhenti di syarat benar pertama. Dokumentasi Microsoft untuk `IFS` sendiri mengingatkan agar tidak menumpuk terlalu banyak syarat, karena semuanya harus ditulis dengan urutan yang benar dan sulit diuji serta diperbarui.',
      ),

      h2('3. SWITCH untuk mencocokkan nilai'),
      p(
        'Bila semua syarat berbentuk "sama dengan nilai tertentu", `SWITCH` lebih ringkas daripada `IFS`. Bu Rina ingin kode cabang untuk nomor nota.',
      ),
      code('text', `=SWITCH(B2;"Bandung";"BDG";"Bogor";"BGR";"DPK")`),
      table(
        ['Rumus', 'Cabang', 'Hasil'],
        [
          ['`=SWITCH(B2;"Bandung";"BDG";"Bogor";"BGR";"DPK")`', 'Bandung', 'BDG'],
          ['`=SWITCH(B6;"Bandung";"BDG";"Bogor";"BGR";"DPK")`', 'Depok', 'DPK, nilai default'],
          ['`=SWITCH(B6;"Bandung";"BDG";"Bogor";"BGR")` tanpa default', 'Depok', '`#N/A`'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Argumen pertama adalah nilai yang dicocokkan, lalu pasangan nilai dan hasil. Argumen terakhir yang tidak punya pasangan adalah default, dipakai bila tidak ada yang cocok. Dokumentasi Microsoft menyebut default harus menjadi argumen terakhir, dan tanpa default, `SWITCH` menghasilkan `#N/A` bila tidak ada yang cocok.',
      ),
      table(
        ['Situasi', 'Pilihan yang paling mudah dibaca'],
        [
          ['Dua kemungkinan', '`IF`'],
          ['Beberapa syarat yang harus benar bersamaan', '`IF` dengan `AND`'],
          ['Beberapa syarat yang cukup salah satu', '`IF` dengan `OR`'],
          ['Banyak kemungkinan berdasarkan batas angka', '`IFS` dengan `TRUE()` di akhir'],
          ['Banyak kemungkinan berdasarkan nilai yang persis', '`SWITCH` dengan default'],
          [
            'Daftar yang panjang dan sering berubah',
            'Tabel bantu dan lookup, dibahas di Spreadsheet Mahir',
          ],
        ],
      ),

      h2('4. Ketersediaan di versi lama'),
      p(
        'Daftar fungsi resmi Microsoft menandai `IFS` dan `SWITCH` sebagai fungsi yang ada sejak Excel 2019, dan `XOR` sejak Excel 2013. Bantuan LibreOffice menyebut `IFS` dan `SWITCH` ada sejak LibreOffice 5.2. Google Sheets mencantumkan keduanya di daftar fungsinya. Kalau file-mu akan dibuka di Excel 2016 atau lebih lama, tulis ulang dengan IF bertingkat, karena fungsi yang tidak dikenal akan berakhir seperti `XLOOKUP` di LibreOffice 24.2 pada sub-bab 1.6.',
      ),

      h2('5. Menggabungkan AND dan OR dengan IF'),
      p(
        '`AND`, `OR`, dan `NOT` jarang dipakai sendirian. Hasilnya berupa BENAR atau SALAH, dan biasanya dimasukkan sebagai syarat `IF` untuk menghasilkan label atau angka. Tabel berikut memperlihatkan pola yang paling sering dipakai.',
      ),
      table(
        ['Kebutuhan', 'Rumus', 'Hasil'],
        [
          [
            'Hadiah untuk anggota dengan belanja 50000 ke atas',
            '`=IF(AND(H2="Ya";G2>=50000);"hadiah";"")`',
            'hadiah',
          ],
          [
            'Label untuk kategori yang bukan kopi',
            '`=IF(OR(D4="Non-kopi";D4="Makanan");"bukan kopi";"kopi")`',
            'bukan kopi',
          ],
          [
            'Kode kategori dengan nilai default',
            '`=SWITCH(D6;"Kopi";"K";"Non-kopi";"N";"Lain")`',
            'Lain, karena D6 berisi Makanan',
          ],
          [
            'Tepat satu dari dua syarat',
            '`=XOR(H2="Ya";G2>=50000)`',
            'SALAH, karena keduanya benar',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris ketiga memperlihatkan peran argumen terakhir `SWITCH`. Makanan tidak ada di daftar pasangan, sehingga hasilnya nilai default Lain. Tanpa nilai default, dokumentasi Microsoft menyebut `SWITCH` menghasilkan `#N/A`. Baris keempat memperlihatkan kenapa `XOR` jarang dibutuhkan. Untuk dua syarat, ia hanya benar bila tepat satu yang benar, dan pertanyaan bisnis seperti itu memang jarang muncul.',
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus', 'Hasil yang benar'],
        [
          ['`=AND(B2="Bandung";G2>=50000)`', 'BENAR'],
          ['`=OR(B4="Bogor";B4="Depok")`', 'BENAR, B4 berisi Bogor'],
          ['`=NOT(H3="Ya")`', 'BENAR, baris 3 bukan anggota'],
          ['`=XOR(H3="Ya";G3>=50000)`', 'SALAH, karena keduanya salah'],
          ['`=IFS(G4>=50000;"besar";G4>=30000;"sedang";TRUE();"kecil")`', 'besar, total 60000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris keempat adalah separuh lain dari aturan `XOR`. Kalau kedua syarat salah, `XOR` juga salah, sama seperti saat keduanya benar. Hanya kombinasi satu benar dan satu salah yang memberi BENAR. Baris terakhir memakai `TRUE()` sebagai syarat penutup `IFS`, seperti dibahas di bagian 2, supaya selalu ada hasil walau tidak ada syarat lain yang benar.',
      ),

      h2('Rangkuman'),
      ul(
        '`AND` benar bila semua syarat benar, `OR` benar bila setidaknya satu benar, `NOT` membalik, dan `XOR` benar bila jumlah yang benar ganjil.',
        'Gabungan syarat paling sering dipakai di dalam `IF`, sehingga satu rumus mengikuti kalimat aturannya.',
        '`IFS` memeriksa syarat berurutan dan berhenti di yang benar pertama. Tanpa syarat cadangan, hasilnya `#N/A`.',
        '`TRUE()` sebagai syarat terakhir `IFS` berfungsi sebagai hasil untuk semua sisanya.',
        '`SWITCH` mencocokkan satu nilai dengan daftar, dan argumen terakhir tanpa pasangan adalah default.',
        '`IFS` dan `SWITCH` ada sejak Excel 2019 dan LibreOffice 5.2.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Promo bulan September berbunyi begini. Anggota dengan total 50.000 ke atas mendapat voucher. Transaksi di Bogor atau Depok yang bukan makanan mendapat diskon jam sepi. Bu Rina menuliskan dua rumus dan mengujinya dengan baris yang ia tahu jawabannya.',
      ),
      code(
        'text',
        `
        =IF(AND(H2="Ya";G2>=50000);"Voucher";"")
        =IF(AND(OR(B2="Bogor";B2="Depok");D2<>"Makanan");"Diskon jam sepi";"")
        `,
      ),
      p(
        'Rumus kedua menggabungkan `OR` di dalam `AND`. Bacalah dari dalam. `OR(B2="Bogor";B2="Depok")` menjawab apakah cabangnya Bogor atau Depok. `D2<>"Makanan"` menjawab apakah kategorinya bukan makanan. `AND` meminta keduanya benar. Untuk baris 4, Bogor dengan teh tarik, hasilnya Diskon jam sepi. Untuk baris 6, Depok dengan croissant, hasilnya kosong karena kategorinya makanan.',
      ),
      p(
        'Bu Rina menuliskan aturan promo sebagai kalimat di sheet Pengaturan, tepat di atas rumusnya. Saat promo diganti bulan depan, siapa pun bisa mencocokkan kalimat dengan rumus dan menemukan bagian yang perlu diubah. Rumus logika yang panjang hampir selalu lebih mudah dipelihara bila kalimat aslinya ikut disimpan.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =IFS(G5>=60000;"Emas";G5>=40000;"Perak")      ->  #N/A
        =SWITCH(B6;"Bandung";"BDG";"Bogor";"BGR")     ->  #N/A
        =AND(M20;N20)                                 ->  #VALUE!
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7. M20 dan N20 kosong' },
      ),
      p(
        '`#N/A` pada `IFS` dan `SWITCH` berarti tidak ada syarat atau nilai yang cocok, dan tidak ada cadangan. Tambahkan `TRUE()` dengan hasilnya di akhir `IFS`, atau nilai default di akhir `SWITCH`. `#VALUE!` pada `AND` muncul karena sel yang diberikan tidak berisi nilai logika sama sekali, sesuai dokumentasi Microsoft. Biasanya ini tanda alamat selnya salah.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          ['`#N/A` dari `IFS`', 'Tidak ada syarat yang benar', 'Tambahkan `TRUE();hasil` di akhir'],
          [
            '`#N/A` dari `SWITCH`',
            'Tidak ada nilai yang cocok dan tidak ada default',
            'Tambahkan default sebagai argumen terakhir',
          ],
          [
            '`#VALUE!` dari `AND` atau `OR`',
            'Yang diberikan bukan nilai logika',
            'Periksa alamat sel dan syaratnya',
          ],
          [
            '`#NAME?` pada `IFS` atau `SWITCH`',
            'Aplikasi versi lama tidak mengenal fungsinya',
            'Pakai Excel 2019 atau LibreOffice 5.2 ke atas, atau tulis ulang dengan IF',
          ],
          [
            'Hasil salah tanpa error',
            'Urutan syarat di `IFS` keliru, atau `OR` dipakai padahal maksudnya `AND`',
            'Bacakan rumus sebagai kalimat dan cocokkan dengan aturannya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `=IF(B2="Bogor" OR "Depok";...)`',
            'Begitulah kalimatnya diucapkan',
            'Spreadsheet butuh fungsi `OR` dengan dua perbandingan lengkap, `OR(B2="Bogor";B2="Depok")`',
          ],
          [
            'Memakai `OR` untuk arti hanya salah satu',
            'Kata atau sehari-hari sering berarti begitu',
            '`OR` tetap benar bila keduanya benar. Pakai `XOR` bila maksudnya tepat satu',
          ],
          [
            'Lupa syarat cadangan di `IFS`',
            'Semua kemungkinan yang terpikir sudah ditulis',
            'Nilai di luar perkiraan menghasilkan `#N/A`',
          ],
          [
            'Memakai `SWITCH` untuk batas angka',
            '`SWITCH` terlihat ringkas',
            '`SWITCH` hanya mencocokkan nilai yang persis sama. Batas angka butuh `IFS`',
          ],
          [
            'Memakai `IFS` di file yang dibuka Excel 2016',
            'Di komputer sendiri berjalan',
            'Fungsi itu baru ada sejak Excel 2019',
          ],
        ],
      ),
      p(
        'Baris pertama hampir pasti dialami setiap pemula, karena rumus ditulis seperti kalimat. Setiap perbandingan harus lengkap, kiri dan kanannya, walau sisi kirinya berulang. `OR(B2="Bogor";B2="Depok")` terasa berulang, tetapi itulah satu-satunya bentuk yang dipahami spreadsheet.',
      ),
      callout(
        'tip',
        'Bacakan rumusnya keras-keras',
        'Setelah menulis rumus logika, bacakan sebagai kalimat. Kalau kalimatnya tidak sama dengan aturan yang ingin kamu tulis, rumusnya pasti salah, walau tidak ada error.',
      ),

      references(
        {
          label: 'AND function',
          href: 'https://support.microsoft.com/en-us/excel/functions/and-function',
          source: 'Microsoft Support',
        },
        {
          label: 'OR function',
          href: 'https://support.microsoft.com/en-us/excel/functions/or-function',
          source: 'Microsoft Support',
        },
        {
          label: 'IFS function',
          href: 'https://support.microsoft.com/en-us/excel/functions/ifs-function',
          source: 'Microsoft Support',
          note: 'Sampai 127 syarat, dan `#N/A` bila tidak ada yang benar',
        },
        {
          label: 'SWITCH function',
          href: 'https://support.microsoft.com/en-us/excel/functions/switch-function',
          source: 'Microsoft Support',
        },
        {
          label: 'IFS',
          href: 'https://support.google.com/docs/answer/7014145',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'SWITCH',
          href: 'https://support.google.com/docs/answer/7013690',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'IFS function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_ifs.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'SWITCH function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_switch.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'menangani-error',
    'IFERROR, IFNA, dan Fungsi IS',
    10,
    'Menangani error dengan sengaja memakai IFERROR dan IFNA, memeriksa isi sel dengan fungsi IS, dan memutuskan kapan error boleh disembunyikan.',
    [
      p(
        'Laporan rata-rata harga per gelas di sheet Ringkas Kopi Pagi menampilkan `#DIV/0!` untuk cabang yang belum mengirim data. Dimas menemukan fungsi `IFERROR` dan membungkus semua rumus di sheet itu, sehingga semua error berubah menjadi 0. Laporannya tampak bersih. Minggu berikutnya total penjualan cabang Bogor tertulis 0, padahal cabang itu buka dan ramai.',
      ),
      p(
        'Penyebabnya ternyata nama fungsi yang salah ketik di rumus Bogor, yang seharusnya memunculkan `#NAME?`. `IFERROR` menelan error itu bersama `#DIV/0!` yang memang wajar. Fungsi penangan error sangat berguna, tetapi hanya bila dipakai dengan sengaja untuk error yang kamu tahu penyebabnya. Sub-bab ini membahas `IFERROR`, `IFNA` yang lebih selektif, dan fungsi IS untuk memeriksa isi sel sebelum menghitung.',
      ),

      terms(
        {
          term: 'IFERROR',
          meaning:
            'Mengembalikan hasil rumus bila tidak error, atau nilai pengganti bila error, dengan sintaks `IFERROR(nilai;nilai_jika_error)`. Dokumentasi Microsoft menyebut jenis error yang ditangkap adalah `#N/A`, `#VALUE!`, `#REF!`, `#DIV/0!`, `#NUM!`, `#NAME?`, dan `#NULL!`. Bantuan LibreOffice menyebutnya ada sejak LibreOffice 4.0. Namanya dibaca if error, artinya jika error. Karena menangkap semua jenis, `IFERROR` juga menyembunyikan salah ketik nama fungsi yang seharusnya terlihat sebagai `#NAME?`. Pakai hanya bila kamu sudah yakin semua error di rumus itu wajar.',
        },
        {
          term: 'IFNA',
          meaning:
            'Seperti `IFERROR`, tetapi hanya menangkap `#N/A`. Paling cocok untuk lookup, di mana `#N/A` berarti data tidak ditemukan, sedangkan error lain tetap terlihat. Daftar fungsi Microsoft menandainya ada sejak Excel 2013.',
        },
        {
          term: 'ISERROR, ISERR, ISNA',
          meaning:
            'Tiga pemeriksa error yang menghasilkan nilai logika. `ISERROR` benar untuk error apa pun, `ISERR` benar untuk error apa pun kecuali `#N/A`, dan `ISNA` benar hanya untuk `#N/A`. Bantuan Google menjelaskan `ISERR` sebagai pemeriksa error selain `#N/A`.',
        },
        {
          term: 'ISBLANK',
          meaning:
            'Benar bila sel benar-benar kosong. Sel yang berisi rumus `=""` tampak kosong, tetapi `ISBLANK` menganggapnya tidak kosong karena ada rumus di dalamnya. Kata blank berarti kosong. Dalam percobaan, `=ISBLANK(I2)` menghasilkan BENAR karena kolom I tabel Penjualan belum berisi apa pun. Untuk memeriksa sel yang tampak kosong, termasuk hasil rumus `""`, bandingkan dengan teks kosong seperti `I2=""`.',
        },
        {
          term: 'ISNUMBER dan ISTEXT',
          meaning:
            'Pemeriksa jenis isi dari sub-bab 1.2, berguna di dalam `IF` untuk memastikan sebuah sel memang berisi angka sebelum dihitung. `=ISNUMBER("18000")` menghasilkan salah karena 18000 di dalam tanda kutip adalah teks.',
        },
      ),

      h2('1. IFERROR menangkap semua jenis error'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=IFERROR(G2/N1;0)`', '0', 'N1 kosong, pembagian dengan nol diganti 0'],
          ['`=IFERROR(G2/N1;"-")`', '-', 'Pengganti bisa teks'],
          ['`=IFERROR("Kopi"*2;"salah")`', 'salah', '`#VALUE!` juga ditangkap'],
          ['`=IFERROR(SUMM(G2:G16);0)`', '0', '`#NAME?` dari salah ketik ikut tertelan'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris terakhir adalah masalah Dimas. `SUMM` tidak ada, dan tanpa `IFERROR` sel ini akan menampilkan `#NAME?` yang langsung memberi tahu ada salah ketik. Dengan `IFERROR`, sel menampilkan 0, angka yang tampak sah. Halaman Microsoft untuk error `#NAME?` menegaskan agar error ini diperbaiki dan tidak disembunyikan dengan fungsi penangan error seperti `IFERROR`.',
      ),
      p(
        '`IFERROR` bisa diibaratkan peredam suara di alarm kebakaran. Ia memang menghentikan bunyi yang mengganggu saat kamu sedang memasak dan asapnya wajar. Tetapi kalau dipasang permanen, ia juga membungkam alarm saat kebakaran sungguhan. Analogi ini berhenti di sini. Alarm kebakaran hanya punya satu jenis bunyi, sedangkan spreadsheet punya tujuh jenis error yang masing-masing membawa pesan berbeda, dan `IFERROR` membungkam ketujuhnya sekaligus.',
      ),

      h2('2. IFNA untuk lookup'),
      p(
        'Untuk lookup, error yang wajar hanya satu, yaitu `#N/A`, artinya nilai yang dicari tidak ditemukan. `IFNA` menangkap error itu saja dan membiarkan error lain tetap terlihat.',
      ),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          [
            '`=IFNA(VLOOKUP("Latte";C2:E16;3;0);"Tidak ada")`',
            'Tidak ada',
            'Latte tidak ada di tabel',
          ],
          [
            '`=IFNA(VLOOKUP("Kopi susu";C2:E16;3;0);"Tidak ada")`',
            '18000',
            'Kopi susu ditemukan, harganya 18000',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. VLOOKUP dibahas lengkap di Spreadsheet Mahir',
      ),
      p(
        'Kalau di rumus yang sama ada salah ketik nama range, hasilnya tetap `#NAME?`, karena `IFNA` tidak menangkapnya. Itulah keuntungannya. Kamu menangani keadaan yang wajar, yaitu menu yang belum ada di daftar, tanpa menutupi kesalahan penulisan rumus.',
      ),

      h2('3. Fungsi IS untuk memeriksa lebih dulu'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=ISERROR(G2/N1)`', 'BENAR', 'Pembagian dengan sel kosong adalah error'],
          ['`=ISERR(NA())`', 'SALAH', '`ISERR` sengaja mengabaikan `#N/A`'],
          ['`=ISNA(NA())`', 'BENAR', '`NA()` menghasilkan `#N/A` dengan sengaja'],
          ['`=ISBLANK(N1)`', 'BENAR', 'N1 benar-benar kosong'],
          [
            '`=ISBLANK(N6)` dengan N6 berisi `=""`',
            'SALAH',
            'Sel berisi rumus tidak dianggap kosong',
          ],
          ['`=ISNUMBER("18000")`', 'SALAH', 'Angka di dalam tanda kutip adalah teks'],
          ['`=ISNUMBER(E2)`', 'BENAR', 'E2 berisi angka 18000'],
          [
            '`=IF(ISNUMBER(M7);M7*2;"bukan angka")` dengan M7 berisi teks 18000',
            'bukan angka',
            'Rumus menolak menghitung teks',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Fungsi IS memungkinkan kamu memeriksa penyebab yang spesifik. `=IF(ISNUMBER(M7);M7*2;"bukan angka")` lebih jujur daripada `=IFERROR(M7*2;0)`, karena ia menyebut masalahnya, yaitu isi sel bukan angka, alih-alih mengganti semua masalah dengan nol.',
      ),
      p(
        'Baris `ISBLANK` dengan `=""` patut diingat. Rumus `IF` yang mengembalikan `""` di sub-bab 3.1 membuat sel tampak kosong, tetapi bagi `ISBLANK` sel itu berisi. Kalau kamu perlu memeriksa apakah sebuah sel tampak kosong, termasuk yang berisi `""`, pakai perbandingan `=A1=""` dari sub-bab 3.1.',
      ),

      h2('4. Kapan error boleh disembunyikan'),
      table(
        ['Situasi', 'Sembunyikan?', 'Cara yang disarankan'],
        [
          [
            'Pembagian dengan nol karena data belum ada',
            'Boleh, karena penyebabnya diketahui dan wajar',
            '`IF` yang memeriksa pembaginya, atau `IFERROR` pada rumus itu saja',
          ],
          ['Lookup yang tidak menemukan nilai', 'Boleh, untuk `#N/A` saja', '`IFNA`'],
          [
            'Nama fungsi atau nama range salah ketik',
            'Jangan',
            'Perbaiki rumusnya. Microsoft menegaskan `#NAME?` jangan disembunyikan',
          ],
          [
            'Referensi hilang karena sel atau sheet terhapus',
            'Jangan',
            'Perbaiki referensinya, seperti di sub-bab 2.7',
          ],
          [
            'Teks di kolom angka',
            'Jangan disembunyikan diam-diam',
            'Perbaiki datanya, atau tampilkan pesan seperti bukan angka',
          ],
        ],
      ),
      p(
        'Aturannya bisa diringkas dalam satu kalimat. Sembunyikan error hanya bila kamu bisa menyebutkan penyebabnya dan penyebab itu adalah keadaan yang wajar. Kalau kamu tidak tahu kenapa sebuah error muncul, jangan disembunyikan, karena error itulah satu-satunya petunjukmu.',
      ),

      h2('5. Langkah demi langkah memilih penangan error'),
      steps(
        {
          title: 'Kenali error yang wajar',
          body: 'Tanyakan error apa yang memang boleh terjadi. Untuk lookup, `#N/A` wajar karena data bisa tidak ditemukan. Untuk pembagian rata-rata, `#DIV/0!` wajar bila belum ada data.',
        },
        {
          title: 'Pilih penangan yang paling sempit',
          body: 'Untuk `#N/A` saja, pakai `IFNA`. Untuk pembagian dengan nol, periksa pembaginya dengan `IF` seperti sub-bab 3.1. `IFERROR` hanya bila memang semua jenis error boleh diganti.',
        },
        {
          title: 'Pilih pengganti yang jelas',
          body: 'Pengganti seperti tidak ada atau tanda strip lebih jujur daripada 0, karena 0 bisa ikut dijumlah tanpa ketahuan.',
        },
        {
          title: 'Uji dengan error yang tidak wajar',
          body: 'Sengaja buat kesalahan lain, misalnya nomor kolom yang salah, dan pastikan error itu tetap terlihat.',
        },
      ),
      p(
        'Langkah keempat membedakan penanganan error yang baik dari yang menyembunyikan masalah. Di Spreadsheet Mahir sub-bab 1.6, `IFERROR` mengubah nomor kolom yang salah menjadi pesan Kode tidak ada, padahal kodenya ada. `IFNA` membiarkan error itu tampil sebagai `Err:502`, sehingga salah ketiknya langsung terlihat.',
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus', 'Hasil yang benar'],
        [
          ['`=IFERROR(G2/0;"-")`', 'Tanda strip, pembagian dengan nol diganti'],
          [
            '`=IFNA(MATCH("Latte";C2:C16;0);"tidak ada")`',
            'tidak ada, Latte tidak dijual di tabel ini',
          ],
          ['`=ISERROR(NA())`', 'BENAR, `#N/A` termasuk error'],
          ['`=ISERR(NA())`', 'SALAH, `ISERR` mengecualikan `#N/A`'],
          ['`=ISERR(1/0)`', 'BENAR, `#DIV/0!` bukan `#N/A`'],
          ['`=ISTEXT(E2)`', 'SALAH, harga berupa angka'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Fungsi `NA()` di baris ketiga dan keempat menghasilkan `#N/A` dengan sengaja. Fungsi ini berguna untuk menguji rumus penangan error, karena kamu bisa membuat error tertentu tanpa harus menyiapkan data yang salah. Bandingkan baris keempat dan kelima untuk mengingat perbedaan `ISERR` dan `ISERROR`, yaitu hanya pada `#N/A`.',
      ),

      h2('Rangkuman'),
      ul(
        '`IFERROR` menangkap ketujuh jenis error dan menggantinya dengan nilai pilihanmu.',
        '`IFNA` hanya menangkap `#N/A`, sehingga cocok untuk lookup tanpa menutupi error lain.',
        '`ISERROR` memeriksa semua error, `ISERR` semua kecuali `#N/A`, dan `ISNA` hanya `#N/A`.',
        '`ISBLANK` menganggap sel berisi rumus `=""` tidak kosong.',
        'Fungsi IS di dalam `IF` memeriksa penyebab yang spesifik, lebih jujur daripada mengganti semua error.',
        'Jangan sembunyikan `#NAME?` dan `#REF!`. Keduanya tanda rumus yang harus diperbaiki.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina memperbaiki sheet Ringkas yang dibungkus `IFERROR` oleh Dimas. Ia menghapus semua `IFERROR`, lalu melihat error apa saja yang muncul. Ada dua jenis. `#DIV/0!` di rata-rata cabang Depok, karena Depok belum mengirim data minggu itu, dan `#NAME?` di total Bogor, karena salah ketik `SUMM`.',
      ),
      p(
        'Untuk `#NAME?`, ia memperbaiki rumusnya menjadi `SUM`, dan total Bogor kembali benar. Untuk `#DIV/0!`, ia memakai `IF` yang menyebut penyebabnya secara terang.',
      ),
      code('text', `=IF(F4=0;"Belum ada data";E4/F4)`),
      p(
        'Laporan sekarang menulis Belum ada data untuk Depok, kalimat yang jujur dan bisa ditindaklanjuti, bukan angka 0 yang bisa dikira penjualan nol. Bu Rina menambahkan satu aturan di catatan file Kopi Pagi. Penangan error hanya dipakai untuk penyebab yang sudah diketahui, dan setiap pemakaiannya diberi pesan yang menyebut penyebab itu.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =IFERROR(SUMM(G2:G16);0)   ->  0
        `,
        { caption: 'Error yang hilang, di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        'Masalah di sub-bab ini sering justru tidak terlihat sebagai error, karena error-nya sudah ditelan. Kalau sebuah angka tampak terlalu kecil atau nol tanpa alasan, periksa apakah rumusnya dibungkus `IFERROR`. Hapus sementara pembungkusnya untuk melihat error aslinya.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '0 atau tanda strip yang tidak masuk akal',
            '`IFERROR` menelan error sungguhan',
            'Lepas pembungkusnya, baca error aslinya, perbaiki sumbernya',
          ],
          [
            '`#NAME?` tetap muncul walau sudah pakai `IFNA`',
            '`IFNA` hanya menangkap `#N/A`',
            'Itu memang tujuannya. Perbaiki salah ketiknya',
          ],
          [
            '`ISBLANK` menjawab salah untuk sel yang tampak kosong',
            'Sel berisi rumus yang menghasilkan `""`',
            'Periksa dengan `=A1=""`',
          ],
          [
            '`ISNUMBER` menjawab salah untuk angka',
            'Angkanya tersimpan sebagai teks',
            'Perbaiki datanya, seperti di sub-bab 1.2',
          ],
          [
            '`#NAME?` pada `IFNA`',
            'Aplikasi terlalu lama, `IFNA` ada sejak Excel 2013',
            'Pakai `IFERROR` atau perbarui aplikasinya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membungkus semua rumus dengan `IFERROR` sejak awal',
            'Laporan tidak pernah terlihat berantakan',
            'Error sungguhan ikut tertelan dan muncul sebagai angka yang tampak sah',
          ],
          [
            'Mengganti error dengan 0',
            'Nol terasa netral',
            'Nol ikut dijumlah dan dirata-rata, sehingga laporan menyatakan penjualan nol',
          ],
          [
            'Memakai `IFERROR` untuk lookup',
            'Hasilnya sama untuk data yang tidak ditemukan',
            '`IFNA` lebih aman karena error lain tetap terlihat',
          ],
          [
            'Memeriksa kosong dengan `ISBLANK` pada sel hasil rumus',
            'Selnya tampak kosong',
            'Sel berisi rumus tidak pernah dianggap kosong oleh `ISBLANK`',
          ],
          [
            'Menyembunyikan error yang penyebabnya belum diketahui',
            'Error mengganggu tampilan',
            'Error itu satu-satunya petunjuk ke kesalahan yang sebenarnya',
          ],
        ],
      ),
      p(
        'Baris kedua sering luput dibahas. Error yang diganti nol bukan hanya menyembunyikan masalah, tetapi juga mengubah angka lain. Rata-rata yang dihitung dari sel bernilai nol akan turun, padahal yang terjadi adalah data belum ada. Kalau error harus diganti, pakai teks seperti Belum ada data atau string kosong, yang dilewati `SUM` dan `AVERAGE`.',
      ),
      callout(
        'warning',
        'Penangan error bukan penghapus error',
        'Sebelum menulis `IFERROR`, tanyakan error apa yang kamu harapkan dan kenapa. Kalau jawabannya tidak bisa disebutkan, jangan ditulis.',
      ),

      references(
        {
          label: 'IFERROR function',
          href: 'https://support.microsoft.com/en-us/excel/functions/iferror-function',
          source: 'Microsoft Support',
          note: 'Daftar jenis error yang ditangkap',
        },
        {
          label: 'IFNA function',
          href: 'https://support.microsoft.com/en-us/excel/functions/ifna-function',
          source: 'Microsoft Support',
        },
        {
          label: 'IS functions',
          href: 'https://support.microsoft.com/en-us/excel/functions/is-functions',
          source: 'Microsoft Support',
        },
        {
          label: 'IFERROR',
          href: 'https://support.google.com/docs/answer/3093304',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'ISERR',
          href: 'https://support.google.com/docs/answer/3093348',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Information Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060104.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'How to correct a #NAME? error',
          href: 'https://support.microsoft.com/en-us/excel/how-to-correct-a-name-error',
          source: 'Microsoft Support',
        },
      ),
    ],
  ),
  written(
    'countif-countifs',
    'COUNTIF dan COUNTIFS',
    11,
    'Menghitung baris yang memenuhi satu atau beberapa syarat, cara menulis kriteria dengan operator, alamat sel, wildcard, dan tanggal, serta jebakan huruf besar kecil dan spasi.',
    [
      p(
        'Bu Rina ingin tahu berapa transaksi yang terjadi di cabang Bogor bulan ini, berapa yang bernilai 50.000 ke atas, dan berapa transaksi anggota di Bandung. Dengan `COUNT` dari Bab 2, ia hanya bisa menghitung semua sel berisi angka. Ia butuh cara menghitung yang memilih, yaitu hanya baris yang memenuhi syarat tertentu.',
      ),
      p(
        '`COUNTIF` menghitung sel yang memenuhi satu syarat, dan `COUNTIFS` menghitung baris yang memenuhi beberapa syarat sekaligus. Keduanya termasuk fungsi yang paling sering dipakai untuk laporan, dan cara menulis syaratnya, yang disebut kriteria, juga dipakai oleh `SUMIF`, `AVERAGEIF`, dan kawan-kawannya di sub-bab berikutnya. Contoh di sini memakai tabel penjualan Bab 3.',
      ),
      tabelPenjualan,

      terms(
        {
          term: 'COUNTIF',
          meaning:
            'Menghitung sel di sebuah range yang memenuhi satu kriteria, dengan sintaks `COUNTIF(range;kriteria)`. `=COUNTIF(B2:B16;"Bogor")` menghitung transaksi di cabang Bogor.',
        },
        {
          term: 'COUNTIFS',
          meaning:
            'Menghitung baris yang memenuhi semua kriteria, dengan sintaks `COUNTIFS(range1;kriteria1;range2;kriteria2;...)`. Setiap kriteria punya range-nya sendiri. Dokumentasi Microsoft menyebut setiap range tambahan harus punya jumlah baris dan kolom yang sama dengan range pertama.',
        },
        {
          term: 'criteria (kriteria)',
          meaning:
            'Syarat yang ditulis sebagai teks, misalnya `"Bogor"`, `">=50000"`, atau `"<>Bogor"`. Operator perbandingan ikut ditulis di dalam tanda kutip. Untuk memakai nilai dari sel, operator disambung dengan alamat sel memakai `&`, seperti `">="&M4`.',
        },
        {
          term: 'wildcard',
          meaning:
            'Karakter pengganti di kriteria teks. Tanda `*` mewakili berapa pun karakter, tanda `?` mewakili tepat satu karakter, dan `~` membuat `*` atau `?` dibaca apa adanya. `"Kopi*"` cocok dengan Kopi susu dan Kopi gula aren. Ketiga aplikasi mendokumentasikan wildcard yang sama.',
        },
        {
          term: 'regular expression (regex)',
          meaning:
            'Bahasa pola teks yang lebih lengkap daripada wildcard. Bantuan LibreOffice menyebut Calc mendukung wildcard atau regular expression di rumus tergantung pengaturan, dan bawaannya wildcard. Di pengaturan bawaan, `"Kopi.*"` tidak cocok dengan apa pun.',
        },
      ),

      h2('1. Satu syarat'),
      table(
        ['Pertanyaan', 'Rumus', 'Hasil'],
        [
          ['Transaksi di Bogor', '`=COUNTIF(B2:B16;"Bogor")`', '5'],
          ['Transaksi selain Bogor', '`=COUNTIF(B2:B16;"<>Bogor")`', '10'],
          ['Transaksi bernilai 50.000 ke atas', '`=COUNTIF(G2:G16;">=50000")`', '5'],
          ['Sama, dengan ambang dari sel M4 berisi 50000', '`=COUNTIF(G2:G16;">="&M4)`', '5'],
          ['Sel yang tidak kosong di kolom cabang', '`=COUNTIF(B2:B16;"<>")`', '15'],
          ['Sel kosong di kolom N', '`=COUNTIF(N2:N16;"")`', '15'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Perhatikan cara menulis kriteria angka. Operator dan angkanya ditulis bersama di dalam tanda kutip, `">=50000"`, karena kriteria adalah teks yang dibaca fungsi. Kalau angka ambang ada di sel, operatornya tetap di dalam kutip lalu disambung dengan `&`, menjadi `">="&M4`. Cara kedua jauh lebih baik untuk laporan, karena ambangnya bisa diubah tanpa mengedit rumus.',
      ),
      p(
        'Dua baris terakhir adalah kriteria khusus. `"<>"` berarti tidak sama dengan kosong, yaitu sel yang berisi apa pun. `""` berarti kosong. Keduanya berguna untuk memeriksa kelengkapan data, misalnya berapa transaksi yang kolom Anggota-nya belum diisi.',
      ),

      h2('2. Wildcard'),
      table(
        ['Kriteria', 'Cocok dengan', 'Hasil di kolom Menu'],
        [
          [
            '`"Kopi*"`',
            'Teks yang diawali Kopi',
            '6, yaitu lima Kopi susu dan satu Kopi gula aren',
          ],
          [
            '`"*kopi*"`',
            'Teks yang memuat kopi di mana pun',
            '6, Americano tidak memuat kata kopi',
          ],
          ['`"Kopi ????"`', 'Kopi, spasi, lalu tepat empat karakter', '5, hanya Kopi susu'],
          ['`"Kopi.*"`', 'Pola regex, tidak aktif secara bawaan', '0'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7 dengan pengaturan wildcard bawaan',
      ),
      p(
        'Dokumentasi `COUNTIF` Microsoft dan Google, serta bantuan wildcard LibreOffice, menjelaskan aturan yang sama. Tanda `?` mewakili tepat satu karakter dan `*` mewakili berapa pun karakter, termasuk nol karakter. Untuk mencari tanda tanya atau bintang yang sungguhan, tulis `~` di depannya, misalnya `"~?"`.',
      ),
      p(
        'Wildcard seperti kartu joker dalam permainan kartu, yang bisa menggantikan kartu apa pun. Bintang adalah joker yang bisa menggantikan berapa pun kartu sekaligus, tanda tanya adalah joker yang menggantikan tepat satu. Analogi ini berhenti di satu hal. Joker dalam permainan biasanya dibatasi aturan main, sedangkan bintang di kriteria tidak punya batas, sehingga `"*a*"` cocok dengan hampir semua teks yang mengandung huruf a. Kriteria yang terlalu longgar menghitung lebih banyak dari yang kamu maksud.',
      ),
      p(
        'Baris terakhir tabel khusus untuk LibreOffice. Bantuan wildcard-nya menyebut Calc mendukung wildcard atau regular expression tergantung pengaturan di **Tools**, lalu **Options**, lalu **LibreOffice Calc**, lalu **Calculate**, dan bawaannya wildcard. Bantuan itu juga menyarankan memakai wildcard bila file perlu dipakai bersama Excel, karena Excel mendukung wildcard.',
      ),

      h2('3. Huruf besar kecil dan spasi'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=COUNTIF(B2:B16;"bogor")`', '5', 'Kriteria tidak membedakan huruf besar kecil'],
          ['`=COUNTIF(C2:C16;"kopi susu")`', '5', 'Sama, untuk teks dua kata'],
          ['`=COUNTIF(B2:B16;"Bogor ")`', '0', 'Spasi di belakang kriteria membuatnya tidak cocok'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dokumentasi Microsoft menyebut `COUNTIF` mengabaikan huruf besar kecil, bantuan Google menyebut `COUNTIF` tidak peka huruf besar kecil, dan bantuan wildcard LibreOffice menyebut perbandingan wildcard tidak peka huruf besar kecil. Percobaan di LibreOffice menunjukkan kriteria tanpa wildcard pun tidak membedakannya. Ini berbeda dengan perbandingan `=` di dalam `IF` pada sub-bab 3.1, yang di dokumen LibreOffice baru justru membedakannya.',
      ),
      p(
        'Spasi tidak diampuni. Dokumentasi Microsoft untuk `COUNTIF` memperingatkan bahwa spasi di depan atau di belakang, tanda kutip lurus dan miring yang tidak seragam, atau karakter tak tercetak bisa membuat hasil `COUNTIF` tidak terduga. Ini alasan lain untuk aturan tabel rapi di sub-bab 1.7.',
      ),

      h2('4. Beberapa syarat dengan COUNTIFS'),
      table(
        ['Pertanyaan', 'Rumus', 'Hasil'],
        [
          ['Transaksi anggota di Bandung', '`=COUNTIFS(B2:B16;"Bandung";H2:H16;"Ya")`', '2'],
          ['Transaksi sejak 3 Agustus', '`=COUNTIFS(A2:A16;">="&DATE(2026;8;3))`', '9'],
          [
            'Transaksi 2 sampai 4 Agustus',
            '`=COUNTIFS(A2:A16;">="&DATE(2026;8;2);A2:A16;"<="&DATE(2026;8;4))`',
            '8',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        '`COUNTIFS` menghitung baris yang memenuhi semua kriteria sekaligus, seperti `AND`. Setiap pasangan range dan kriteria berdiri sendiri, sehingga satu kolom boleh dipakai dua kali, seperti kolom tanggal di baris ketiga yang dipakai untuk batas awal dan batas akhir.',
      ),
      p(
        'Kriteria tanggal ditulis dengan `DATE` yang disambung ke operator. Ini menggabungkan dua pelajaran sebelumnya. Dari sub-bab 1.2, tanggal adalah angka, sehingga bisa dibandingkan dengan `>=`. Dari sub-bab 1.3, `DATE` tidak bergantung pada urutan tanggal pengaturan regional, sehingga `">="&DATE(2026;8;3)` aman di komputer mana pun, sedangkan `">=03/08/2026"` bisa dibaca 8 Maret di komputer berpengaturan Amerika.',
      ),
      p(
        'Untuk syarat "atau", misalnya transaksi di Bogor atau Depok, `COUNTIFS` tidak bisa melakukannya dalam satu fungsi karena semua kriterianya bersifat "dan". Jumlahkan dua `COUNTIF`, misalnya `=COUNTIF(B2:B16;"Bogor")+COUNTIF(B2:B16;"Depok")`, atau pakai `SUMPRODUCT` di sub-bab 3.6.',
      ),

      h2('5. Langkah demi langkah menulis kriteria'),
      table(
        ['Jenis kriteria', 'Cara menulis', 'Contoh dan hasilnya'],
        [
          ['Teks persis', 'Di antara tanda kutip', '`=COUNTIF(B2:B16;"Bandung")` menghasilkan 6'],
          ['Teks diawali', 'Teks diikuti bintang', '`=COUNTIF(C2:C16;"Kopi*")` menghasilkan 6'],
          ['Teks diakhiri', 'Bintang diikuti teks', '`=COUNTIF(C2:C16;"*aren")` menghasilkan 1'],
          [
            'Angka dengan operator',
            'Operator dan angka di dalam tanda kutip',
            '`=COUNTIF(G2:G16;">=50000")` menghasilkan 5',
          ],
          [
            'Dua syarat sekaligus',
            'Pasangan range dan kriteria berikutnya',
            '`=COUNTIFS(B2:B16;"Bogor";H2:H16;"Ya")` menghasilkan 3',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris pertama dan kedua sama-sama menghasilkan 6, tetapi menghitung hal yang berbeda. Enam transaksi Bandung pada baris pertama, dan enam menu yang diawali Kopi pada baris kedua, yaitu lima Kopi susu dan satu Kopi gula aren. Angka yang kebetulan sama inilah alasan setiap hasil perlu dicocokkan dengan menghitung beberapa baris sendiri, bukan hanya dilihat masuk akal atau tidak.',
      ),

      h2('Coba sendiri'),
      table(
        ['Soal', 'Rumus', 'Hasil'],
        [
          ['Berapa transaksi anggota', '`=COUNTIF(H2:H16;"Ya")`', '8'],
          ['Berapa transaksi Kopi susu saja', '`=COUNTIF(C2:C16;"Kopi susu")`', '5'],
          [
            'Berapa transaksi kategori Kopi yang totalnya 40000 ke atas',
            '`=COUNTIFS(D2:D16;"Kopi";G2:G16;">=40000")`',
            '5',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Soal ketiga bisa diperiksa dengan tangan. Transaksi kategori Kopi yang totalnya 40000 ke atas adalah baris 2 dengan 54000, baris 7 dengan 90000, baris 9 dengan 45000, baris 13 dengan 72000, dan baris 15 dengan 40000. Baris 15 ikut terhitung karena syaratnya lebih besar atau sama dengan. Bila kriterianya ditulis `">40000"`, baris itu tidak terhitung dan hasilnya 4.',
      ),

      h2('Rangkuman'),
      ul(
        '`COUNTIF(range;kriteria)` menghitung sel yang memenuhi satu kriteria. `COUNTIFS` menghitung baris yang memenuhi semua kriteria.',
        'Kriteria angka ditulis dengan operator di dalam kutip, `">=50000"`. Untuk ambang dari sel, sambung dengan `&`, `">="&M4`.',
        '`"<>"` berarti sel berisi, `""` berarti sel kosong.',
        'Wildcard `*` mewakili berapa pun karakter, `?` tepat satu karakter, dan `~` membatalkan arti khususnya.',
        'Kriteria tidak membedakan huruf besar kecil, tetapi spasi tambahan membuatnya tidak cocok.',
        'Kriteria tanggal paling aman ditulis dengan `DATE`. Syarat "atau" butuh penjumlahan beberapa `COUNTIF` atau `SUMPRODUCT`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menyusun tabel jumlah transaksi per cabang di sheet Laporan. Daftar cabang ditulis di kolom A, dan rumus di kolom F memakai referensi campuran dari sub-bab 2.3 supaya satu rumus bisa diseret ke bawah.',
      ),
      code(
        'text',
        `
        =COUNTIF(Penjualan!$B$2:$B$16;$A2)
        =COUNTIFS(Penjualan!$B$2:$B$16;$A2;Penjualan!$H$2:$H$16;"Ya")
        `,
        {
          caption:
            'Kolom F untuk semua transaksi dan kolom G untuk transaksi anggota, diketik di baris 2 lalu diseret',
        },
      ),
      table(
        ['Cabang', 'Transaksi', 'Transaksi anggota'],
        [
          ['Bandung', '6', '2'],
          ['Bogor', '5', '3'],
          ['Depok', '4', '3'],
          ['Total', '15', '8'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. Total transaksi 15 sama dengan banyaknya baris data',
      ),
      p(
        'Kriteria `$A2` mengambil nama cabang dari kolom A, sehingga rumus yang sama menghitung Bandung, Bogor, dan Depok. Baris Total menjadi pemeriksa yang berharga. Jumlah transaksi per cabang 15, sama dengan banyaknya baris data. Kalau suatu hari jumlahnya lebih kecil, ada transaksi dengan nama cabang yang salah ketik atau berspasi, yang tidak tertangkap kriteria mana pun. Pemeriksa sederhana seperti ini menangkap masalah data sebelum laporan dikirim.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =COUNTIF(G2:G16;>=50000)   ->  Err:510
        `,
        { caption: 'Kriteria tanpa tanda kutip, di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        'Tanpa tanda kutip, `>=50000` dibaca sebagai bagian rumus, dan operator `>=` tidak punya nilai di sisi kirinya. Tabel kode error LibreOffice menyebut `Err:510` sebagai variabel yang hilang, misalnya dua operator yang berdampingan. Apit kriterianya dengan tanda kutip, `">=50000"`.',
      ),
      code(
        'text',
        `
        =COUNTIF(B2:B16;"Bogor ")   ->  0
        `,
        { caption: 'Bukan error, tetapi hasil nol karena spasi di belakang kriteria' },
      ),
      p(
        'Hasil nol yang tidak masuk akal hampir selalu berarti kriteria dan isi sel berbeda sedikit, biasanya spasi, ejaan, atau angka yang tersimpan sebagai teks. Periksa panjang teksnya dengan `LEN`, seperti di sub-bab 1.7.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Err:510` di LibreOffice',
            'Kriteria berisi operator ditulis tanpa tanda kutip',
            'Tulis `">=50000"`',
          ],
          [
            'Hasil 0 padahal datanya ada',
            'Spasi atau ejaan berbeda antara kriteria dan isi sel',
            'Samakan ejaan, periksa dengan `LEN`',
          ],
          [
            'Total per cabang lebih kecil dari banyaknya baris',
            'Ada nama cabang yang tidak cocok dengan kriteria mana pun',
            'Cari baris yang salah ketik',
          ],
          [
            'Kriteria tanggal salah bulan',
            'Tanggal ditulis sebagai teks berurutan hari dan bulan',
            'Pakai `DATE`',
          ],
          [
            '`Err:502` pada `COUNTIFS` di LibreOffice',
            'Ukuran range kriteria tidak sama, padahal Microsoft menyebut setiap range harus punya jumlah baris dan kolom yang sama',
            'Samakan baris awal dan akhir semua range',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis operator di luar tanda kutip, `>="50000"`',
            'Angkanya yang terasa perlu dikutip',
            'Yang harus dikutip adalah operator dan angkanya bersama, `">=50000"`',
          ],
          [
            'Menulis `">=M4"` untuk ambang dari sel',
            'M4 terlihat seperti alamat sel',
            'Di dalam kutip, M4 hanya teks. Tulis `">="&M4`',
          ],
          [
            'Memakai `COUNTIFS` untuk syarat "atau"',
            'Ada beberapa kriteria',
            'Semua kriteria `COUNTIFS` bersifat "dan". Jumlahkan beberapa `COUNTIF`',
          ],
          [
            'Memakai `"*kopi*"` padahal maksudnya menu kopi',
            'Kopi ada di nama menunya',
            'Menu tanpa kata kopi seperti Americano tidak ikut. Pakai kolom Kategori',
          ],
          [
            'Menulis tanggal kriteria sebagai teks',
            'Lebih cepat diketik',
            'Urutan hari dan bulan bisa terbaca berbeda di komputer lain',
          ],
        ],
      ),
      p(
        'Baris keempat sering membuat laporan kopi kurang. Wildcard mencocokkan teks, bukan arti. Americano adalah minuman kopi, tetapi namanya tidak memuat kata kopi. Untuk mengelompokkan menurut arti, buat kolom kategori seperti di tabel ini, lalu hitung dengan `=COUNTIF(D2:D16;"Kopi")`.',
      ),
      callout(
        'tip',
        'Taruh kriteria di sel',
        'Tulis nama cabang, ambang angka, dan tanggal batas di sel tersendiri, lalu rujuk dari rumus. Laporan menjadi mudah diubah, dan kamu bisa melihat langsung kriteria apa yang sedang dipakai.',
      ),

      references(
        {
          label: 'Use the COUNTIF function in Microsoft Excel',
          href: 'https://support.microsoft.com/en-us/excel/get-started/use-the-countif-function-in-microsoft-excel',
          source: 'Microsoft Support',
          note: 'Wildcard, tidak peka huruf besar kecil, dan peringatan spasi',
        },
        {
          label: 'COUNTIFS function',
          href: 'https://support.microsoft.com/en-us/excel/functions/countifs-function',
          source: 'Microsoft Support',
        },
        {
          label: 'COUNTIF',
          href: 'https://support.google.com/docs/answer/3093480',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'COUNTIFS',
          href: 'https://support.google.com/docs/answer/3256550',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Using Wildcards in Formulas',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/guide/wildcards.html',
          source: 'LibreOffice Help',
          note: 'Wildcard atau regular expression, dan pengaturannya',
        },
        {
          label: 'COUNTIFS function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_countifs.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'sumif-sumifs',
    'SUMIF, SUMIFS, AVERAGEIFS, MAXIFS, dan MINIFS',
    10,
    'Menjumlah, merata-rata, dan mencari nilai terbesar atau terkecil dari baris yang memenuhi syarat, urutan argumen yang berbeda antara SUMIF dan SUMIFS, dan laporan dua arah dengan satu rumus.',
    [
      p(
        'Setelah tahu berapa transaksi per cabang, Bu Rina ingin tahu berapa rupiahnya. Berapa omzet Bogor, berapa omzet kopi di Bandung, dan berapa transaksi terbesar di Depok. `COUNTIF` hanya menghitung baris, sedangkan pertanyaan ini butuh menjumlah atau merata-rata isi kolom lain di baris yang memenuhi syarat.',
      ),
      p(
        'Keluarga fungsi ini bekerja dengan kriteria yang sama persis dengan `COUNTIF`, sehingga semua yang kamu pelajari di sub-bab 3.4 langsung terpakai. Ada satu hal baru yang menjadi sumber kesalahan paling umum, yaitu urutan argumen `SUMIF` dan `SUMIFS` yang berbeda. Contohnya memakai tabel penjualan Bab 3.',
      ),

      terms(
        {
          term: 'SUMIF',
          meaning:
            'Menjumlah sel yang memenuhi satu kriteria, dengan sintaks `SUMIF(range;kriteria;range_jumlah)`. `=SUMIF(B2:B16;"Bogor";G2:G16)` menjumlah kolom Total untuk baris yang cabangnya Bogor. Dokumentasi Microsoft menyebut bila range jumlah tidak diisi, yang dijumlah adalah range kriteria itu sendiri.',
        },
        {
          term: 'SUMIFS',
          meaning:
            'Menjumlah dengan beberapa kriteria, dengan sintaks `SUMIFS(range_jumlah;range1;kriteria1;range2;kriteria2;...)`. Perhatikan range jumlah ada di depan. Dokumentasi Microsoft menyebut perbedaan urutan ini sebagai sumber masalah yang umum. Cara mudah mengingatnya, `SUMIFS` dibaca seperti kalimat, jumlahkan Total bila Cabang Bogor dan Kategori Kopi, sehingga yang dijumlah disebut lebih dulu. Rumus itu di tabel Penjualan menghasilkan 135000.',
        },
        {
          term: 'AVERAGEIF dan AVERAGEIFS',
          meaning:
            'Rata-rata dari baris yang memenuhi satu atau beberapa kriteria. Urutannya mengikuti pola `SUMIF` dan `SUMIFS`. Dokumentasi Microsoft menyebut bila tidak ada sel yang memenuhi kriteria, `AVERAGEIF` menghasilkan `#DIV/0!`.',
        },
        {
          term: 'MAXIFS dan MINIFS',
          meaning:
            'Nilai terbesar dan terkecil dari baris yang memenuhi kriteria, dengan pola argumen seperti `SUMIFS`. Daftar fungsi Microsoft menandainya ada sejak Excel 2019, dan bantuan LibreOffice menyebutnya ada sejak LibreOffice 5.2. Di tabel Penjualan, transaksi terbesar Depok adalah 44000 dan transaksi terkecil anggota adalah 15000. Untuk versi yang lebih lama dari itu, `SUMPRODUCT` di sub-bab 3.6 atau array formula bisa menggantikannya.',
        },
        {
          term: 'range jumlah (sum_range)',
          meaning:
            'Kolom yang dijumlah, berbeda dari kolom yang diperiksa kriterianya. Pada omzet Bogor, kolom yang diperiksa adalah Cabang dan kolom yang dijumlah adalah Total. Dokumentasi Microsoft untuk `MAXIFS` menyebut ukuran dan bentuk range nilai dan range kriteria harus sama, atau hasilnya `#VALUE!`.',
        },
      ),

      h2('1. SUMIF dengan satu syarat'),
      table(
        ['Pertanyaan', 'Rumus', 'Hasil'],
        [
          ['Omzet Bogor', '`=SUMIF(B2:B16;"Bogor";G2:G16)`', '261000'],
          ['Omzet Bandung', '`=SUMIF(B2:B16;"Bandung";G2:G16)`', '281000'],
          ['Omzet Depok', '`=SUMIF(B2:B16;"Depok";G2:G16)`', '125000'],
          ['Gelas kopi susu terjual', '`=SUMIF(C2:C16;"Kopi susu";F2:F16)`', '15'],
          ['Jumlah transaksi bernilai 50.000 ke atas', '`=SUMIF(G2:G16;">=50000")`', '342000'],
          ['Pemeriksa, total semua', '`=SUM(G2:G16)`', '667000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Omzet tiga cabang, 281000, 261000, dan 125000, berjumlah 667000, sama dengan total semua transaksi. Pemeriksaan seperti ini layak dibiasakan. Kalau jumlah per kelompok tidak sama dengan total, ada baris yang tidak masuk kelompok mana pun.',
      ),
      p(
        'Satu perilaku `SUMIF` patut diketahui karena tidak memunculkan error. Dokumentasi Microsoft menyebut range jumlah seharusnya berukuran sama dengan range kriteria, dan bila tidak, rumus menjumlah range yang dimulai dari sel pertama range jumlah tetapi berukuran sama dengan range kriteria. Dalam percobaan, `=SUMIF(B2:B16;"Bogor";G2:G15)` di LibreOffice tetap menghasilkan 261000 walau range jumlahnya satu baris lebih pendek. Hasilnya benar di sini, tetapi kebiasaan menulis dua range yang berbeda ukuran akan menyesatkan saat range jumlahnya dimulai dari baris yang salah.',
      ),
      p(
        'Baris kelima memakai bentuk tanpa range jumlah. Kriterianya diperiksa di kolom Total, dan yang dijumlah juga kolom Total, sehingga hasilnya jumlah transaksi yang nilainya 50.000 ke atas. Dokumentasi Microsoft menjelaskan perilaku ini untuk `SUMIF`.',
      ),

      h2('2. SUMIFS dan urutan argumennya'),
      table(
        ['Pertanyaan', 'Rumus', 'Hasil'],
        [
          ['Omzet anggota di Bogor', '`=SUMIFS(G2:G16;B2:B16;"Bogor";H2:H16;"Ya")`', '177000'],
          [
            'Omzet 1 sampai 3 Agustus',
            '`=SUMIFS(G2:G16;A2:A16;">="&DATE(2026;8;1);A2:A16;"<="&DATE(2026;8;3))`',
            '399000',
          ],
          [
            'Urutan argumen gaya SUMIF dipakai di SUMIFS',
            '`=SUMIFS(B2:B16;"Bogor";G2:G16)`',
            '`Err:504`',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Bandingkan dua bentuk yang menjawab pertanyaan serupa. `SUMIF` menulis range kriteria, kriteria, lalu range jumlah. `SUMIFS` menulis range jumlah lebih dulu, lalu pasangan range dan kriteria. Dokumentasi Microsoft menyebut perbedaan urutan ini secara khusus sebagai sumber masalah yang umum. Kenapa dibuat begitu? Karena `SUMIFS` bisa punya banyak pasangan kriteria, range jumlah ditaruh di depan supaya posisinya selalu sama, berapa pun banyaknya kriteria.',
      ),
      p(
        'Baris ketiga memperlihatkan akibat memakai urutan yang tertukar. LibreOffice menampilkan `Err:504`, yang menurut tabel kode error-nya berarti kesalahan di daftar parameter. Cara mudah mengingat, sebutkan dulu apa yang dijumlah, lalu syaratnya. Kalimat "jumlahkan total, untuk cabang Bogor, dan anggota Ya" langsung menjadi `SUMIFS(G2:G16;B2:B16;"Bogor";H2:H16;"Ya")`.',
      ),
      p(
        'Banyak orang memilih selalu memakai `SUMIFS` bahkan untuk satu syarat, supaya hanya perlu mengingat satu urutan. `=SUMIFS(G2:G16;B2:B16;"Bogor")` menghasilkan angka yang sama dengan `SUMIF` versi satu syarat.',
      ),

      h2('3. Rata-rata, terbesar, dan terkecil bersyarat'),
      table(
        ['Pertanyaan', 'Rumus', 'Hasil'],
        [
          ['Rata-rata nilai transaksi kopi', '`=AVERAGEIF(D2:D16;"Kopi";G2:G16)`', '44444,44'],
          [
            'Rata-rata transaksi kopi di Bandung',
            '`=AVERAGEIFS(G2:G16;D2:D16;"Kopi";B2:B16;"Bandung")`',
            '53500',
          ],
          ['Transaksi terbesar di Depok', '`=MAXIFS(G2:G16;B2:B16;"Depok")`', '44000'],
          ['Transaksi terkecil di Depok', '`=MINIFS(G2:G16;B2:B16;"Depok")`', '15000'],
          ['Rata-rata cabang yang tidak ada', '`=AVERAGEIF(B2:B16;"Cirebon";G2:G16)`', '`#DIV/0!`'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. Hasil pertama ditampilkan dua desimal',
      ),
      p(
        'Baris terakhir sesuai dokumentasi Microsoft. Tidak ada baris dengan cabang Cirebon, sehingga rata-ratanya adalah nol dibagi nol. Untuk laporan, bungkus dengan `IF` yang memeriksa jumlah barisnya, seperti di sub-bab 3.3, misalnya `=IF(COUNTIF(B2:B16;"Cirebon")=0;"Belum ada data";AVERAGEIF(B2:B16;"Cirebon";G2:G16))`.',
      ),

      h2('4. Laporan dua arah dengan satu rumus'),
      p(
        'Bu Rina ingin tabel omzet cabang kali kategori. Cabang di kolom A, kategori di baris 1. Dengan referensi campuran dari sub-bab 2.3, satu rumus cukup untuk seluruh tabel.',
      ),
      code(
        'text',
        `=SUMIFS(Penjualan!$G$2:$G$16;Penjualan!$B$2:$B$16;$A2;Penjualan!$D$2:$D$16;B$1)`,
        { caption: 'Diketik di B2 sheet Laporan, lalu diseret ke kanan dan ke bawah' },
      ),
      table(
        ['Cabang', 'Kopi', 'Non-kopi', 'Makanan', 'Total'],
        [
          ['Bandung', '214.000', '45.000', '22.000', '281.000'],
          ['Bogor', '135.000', '60.000', '66.000', '261.000'],
          ['Depok', '51.000', '30.000', '44.000', '125.000'],
          ['Total', '400.000', '135.000', '132.000', '667.000'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7. Kolom dan baris Total memakai `SUM`',
      ),
      p(
        'Range data dikunci penuh dengan `$G$2:$G$16` dan seterusnya, karena semua sel harus membaca data yang sama. Nama cabang `$A2` dikunci kolomnya, sehingga setiap baris membaca cabangnya sendiri. Nama kategori `B$1` dikunci barisnya, sehingga setiap kolom membaca kategorinya sendiri. Baris dan kolom Total sama-sama 667.000, cocok dengan total semua transaksi, dan itu tanda tabelnya benar.',
      ),

      h2('5. Langkah demi langkah memeriksa SUMIFS'),
      steps(
        {
          title: 'Tulis range jumlah lebih dulu',
          body: 'Untuk omzet Bogor kategori Kopi, range jumlahnya `G2:G16`, kolom Total.',
        },
        {
          title: 'Tambahkan pasangan syarat satu per satu',
          body: 'Pasangan pertama `B2:B16;"Bogor"`, pasangan kedua `D2:D16;"Kopi"`.',
        },
        {
          title: 'Hitung hasilnya',
          body: '`=SUMIFS(G2:G16;B2:B16;"Bogor";D2:D16;"Kopi")` menghasilkan 135000.',
        },
        {
          title: 'Cocokkan dengan tangan',
          body: 'Baris Bogor dan Kopi adalah baris 5 dengan 18000, baris 9 dengan 45000, dan baris 13 dengan 72000. Jumlahnya 135000, sama dengan rumus.',
        },
        {
          title: 'Cocokkan dengan total',
          body: 'Jumlah omzet semua kombinasi cabang dan kategori harus sama dengan `=SUM(G2:G16)`, yaitu 667000.',
        },
      ),
      p(
        'Langkah kelima menangkap jenis kesalahan yang tidak bisa ditangkap langkah keempat, yaitu baris yang tidak masuk kombinasi mana pun. Bila tabel laporan dua arah di bagian 4 tidak berjumlah 667000, ada nama cabang atau kategori yang ditulis berbeda di salah satu baris, misalnya dengan spasi tambahan.',
      ),

      h2('Coba sendiri'),
      table(
        ['Soal', 'Rumus', 'Hasil'],
        [
          ['Omzet Bandung', '`=SUMIF(B2:B16;"Bandung";G2:G16)`', '281000'],
          ['Rata-rata transaksi Makanan', '`=AVERAGEIFS(G2:G16;D2:D16;"Makanan")`', '44000'],
          ['Transaksi terbesar Depok', '`=MAXIFS(G2:G16;B2:B16;"Depok")`', '44000'],
          ['Transaksi terkecil anggota', '`=MINIFS(G2:G16;H2:H16;"Ya")`', '15000'],
          ['Omzet sejak 5 Agustus', '`=SUMIFS(G2:G16;A2:A16;">="&DATE(2026;8;5))`', '193000'],
          ['Gelas Kopi susu terjual', '`=SUMIFS(F2:F16;C2:C16;"Kopi susu")`', '15'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Soal terakhir menjumlah kolom Jumlah, bukan kolom Total, sehingga hasilnya banyaknya gelas, bukan rupiah. Range jumlah menentukan satuan hasil. Jangan lupa menuliskannya di judul laporan, misalnya gelas atau rupiah, supaya pembaca tidak salah membaca angka 15 sebagai omzet.',
      ),

      h2('Rangkuman'),
      ul(
        '`SUMIF(range;kriteria;range_jumlah)` menjumlah dengan satu syarat. Tanpa range jumlah, yang dijumlah adalah range kriteria.',
        '`SUMIFS(range_jumlah;range1;kriteria1;...)` menaruh range jumlah di depan. Urutan yang tertukar menghasilkan `Err:504` di LibreOffice.',
        '`AVERAGEIF` dan `AVERAGEIFS` merata-rata bersyarat, dan menghasilkan `#DIV/0!` bila tidak ada baris yang cocok.',
        '`MAXIFS` dan `MINIFS` ada sejak Excel 2019 dan LibreOffice 5.2.',
        'Laporan dua arah bisa dibuat dengan satu `SUMIFS` dan referensi campuran.',
        'Jumlah per kelompok harus sama dengan total semua. Kalau tidak, ada baris yang tidak masuk kelompok mana pun.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina memakai laporan dua arah itu untuk rapat bulanan dengan kepala cabang. Dari tabelnya terlihat Bandung kuat di kopi, 214.000 dari 281.000, sedangkan Bogor punya omzet makanan tertinggi, 66.000. Depok paling kecil di semua kategori.',
      ),
      p(
        'Kepala cabang Depok bertanya apakah itu karena Depok sepi atau karena nilai transaksinya kecil. Bu Rina menjawab dengan dua angka tambahan dari tabel transaksi per cabang di sub-bab 3.4 dan rumus `MAXIFS`. Depok punya 4 transaksi dengan transaksi terbesar 44.000, sedangkan Bandung punya 6 transaksi dengan transaksi terbesar 90.000. Jadi Depok kalah di jumlah transaksi dan di besarnya transaksi.',
      ),
      p(
        'Rapat itu menghasilkan satu keputusan, yaitu promo paket kopi dan croissant di Depok untuk menaikkan nilai per transaksi. Bulan depan, laporan yang sama bisa langsung memperlihatkan apakah promo itu bekerja, karena rumusnya tidak perlu diubah, cukup data transaksinya yang bertambah.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =SUMIFS(B2:B16;"Bogor";G2:G16)        ->  Err:504
        =AVERAGEIF(B2:B16;"Cirebon";G2:G16)   ->  #DIV/0!
        `,
        { caption: 'Hasil di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        '`Err:504` berarti daftar argumennya tidak sesuai, di sini karena urutan gaya `SUMIF` dipakai di `SUMIFS`. Tulis ulang dengan range jumlah di depan. `#DIV/0!` dari `AVERAGEIF` berarti tidak ada baris yang cocok, sehingga tidak ada yang bisa dirata-rata. Periksa ejaan kriterianya, dan kalau memang belum ada datanya, tampilkan pesan dengan `IF`.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Err:504` di LibreOffice',
            'Urutan argumen `SUMIFS` tertukar dengan gaya `SUMIF`',
            'Range jumlah di depan',
          ],
          [
            '`#DIV/0!` dari `AVERAGEIF`',
            'Tidak ada baris yang memenuhi kriteria',
            'Periksa ejaan, atau tangani dengan `IF`',
          ],
          [
            '`Err:502` dari `SUMIFS`, `AVERAGEIFS`, atau `MAXIFS` di LibreOffice',
            'Ukuran range jumlah dan range kriteria berbeda. Dokumentasi `MAXIFS` Microsoft menyebut `#VALUE!` untuk kasus yang sama',
            'Samakan baris awal dan akhirnya',
          ],
          [
            'Jumlah per kelompok tidak sama dengan total',
            'Ada baris dengan kriteria yang salah ketik',
            'Cari dengan `COUNTIF` per kelompok',
          ],
          [
            '`#NAME?` pada `MAXIFS`',
            'Excel 2016 atau lebih lama',
            'Pakai versi yang mendukung atau `SUMPRODUCT` di sub-bab 3.6',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `SUMIFS` dengan urutan `SUMIF`',
            'Kedua fungsi namanya mirip',
            'Range jumlah di `SUMIFS` ada di depan. Microsoft sendiri menyebutnya sumber masalah yang umum',
          ],
          [
            'Range jumlah dan range kriteria beda panjang',
            'Kolomnya sudah benar',
            '`SUMIF` diam-diam memakai range jumlah seukuran range kriteria, sedangkan `SUMIFS` menghasilkan `Err:502` di LibreOffice',
          ],
          [
            'Menyalin rumus laporan tanpa tanda dolar di range data',
            'Rumus pertama hasilnya benar',
            'Range data ikut bergeser dan sel lain menjumlah baris yang salah',
          ],
          [
            'Merata-rata dengan `AVERAGEIF` tanpa memeriksa jumlah barisnya',
            'Biasanya ada datanya',
            'Kelompok tanpa data menghasilkan `#DIV/0!`',
          ],
          [
            'Tidak membandingkan jumlah kelompok dengan total',
            'Setiap angka sudah dihitung rumus',
            'Baris dengan cabang salah ketik hilang diam-diam dari semua kelompok',
          ],
        ],
      ),
      p(
        'Baris terakhir adalah kebiasaan yang paling melindungi laporan. Rumus `SUMIFS` tidak pernah salah menghitung, tetapi ia hanya menghitung baris yang cocok dengan kriterianya. Baris dengan nama cabang Bogor berspasi atau bogr tidak masuk ke mana pun. Satu sel pemeriksa yang membandingkan jumlah kelompok dengan total semua menangkapnya dalam sekejap.',
      ),
      callout(
        'tip',
        'Sebut dulu apa yang dijumlah',
        'Untuk menulis `SUMIFS`, ucapkan dulu "jumlahkan kolom ini", lalu "untuk baris yang kolom itu sama dengan ini". Urutan kalimat itu sama dengan urutan argumennya.',
      ),

      references(
        {
          label: 'SUMIF function',
          href: 'https://support.microsoft.com/en-us/excel/functions/sumif-function',
          source: 'Microsoft Support',
        },
        {
          label: 'SUMIFS function',
          href: 'https://support.microsoft.com/en-us/excel/functions/sumifs-function',
          source: 'Microsoft Support',
          note: 'Perbedaan urutan argumen dengan SUMIF',
        },
        {
          label: 'AVERAGEIF function',
          href: 'https://support.microsoft.com/en-us/excel/functions/averageif-function',
          source: 'Microsoft Support',
        },
        {
          label: 'MAXIFS function',
          href: 'https://support.microsoft.com/en-us/excel/functions/maxifs-function',
          source: 'Microsoft Support',
        },
        {
          label: 'SUMIFS',
          href: 'https://support.google.com/docs/answer/3238496',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'SUMIFS function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_sumifs.html',
          source: 'LibreOffice Help',
        },
        {
          label: 'MAXIFS function',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/func_maxifs.html',
          source: 'LibreOffice Help',
        },
      ),
    ],
  ),
  written(
    'sumproduct',
    'SUMPRODUCT untuk Syarat yang Lebih Rumit',
    10,
    'Mengalikan lalu menjumlah beberapa kolom sekaligus, memakai perbandingan sebagai angka 1 dan 0, syarat "atau" yang tidak bisa dilakukan SUMIFS, dan rata-rata tertimbang.',
    [
      p(
        'Bu Rina ingin tahu omzet gabungan cabang Bogor dan Depok untuk dibandingkan dengan Bandung. Ia mencoba `SUMIFS` dengan dua kriteria cabang, lalu sadar `SUMIFS` meminta semua kriteria benar sekaligus, padahal satu transaksi tidak mungkin terjadi di Bogor dan Depok bersamaan. Hasilnya nol.',
      ),
      p(
        '`SUMPRODUCT` menyelesaikan masalah seperti ini. Fungsi ini mengalikan beberapa kolom baris demi baris, lalu menjumlahkan hasilnya. Ditambah satu fakta sederhana, bahwa perbandingan bisa diperlakukan sebagai angka 1 untuk benar dan 0 untuk salah, `SUMPRODUCT` bisa menghitung hampir semua syarat yang tidak sanggup ditulis dengan `SUMIFS`. Contohnya memakai tabel penjualan Bab 3.',
      ),

      terms(
        {
          term: 'SUMPRODUCT',
          meaning:
            'Mengalikan elemen yang sebaris dari beberapa range, lalu menjumlahkan semua hasil kalinya. `=SUMPRODUCT(E2:E16;F2:F16)` menghitung harga kali jumlah di setiap baris lalu menjumlahkannya, sama dengan total semua transaksi. Namanya berarti jumlah dari hasil kali. Dibaca sam-pro-dak. Dalam percobaan, rumus contoh ini menghasilkan 667000, persis sama dengan `=SUM(G2:G16)`, karena kolom Total memang berisi harga kali jumlah. Kesamaan itu cara cepat memeriksa bahwa kolom Total tidak ada yang salah hitung.',
        },
        {
          term: 'array',
          meaning:
            'Kumpulan nilai yang diolah sekaligus, misalnya hasil `B2:B16="Bogor"`, yaitu lima belas nilai benar atau salah, satu untuk setiap baris. Glosarium Excel menyebut array dipakai untuk rumus yang menghasilkan banyak hasil atau mengolah sekelompok argumen.',
        },
        {
          term: 'nilai logika sebagai angka',
          meaning:
            'Saat dikalikan atau dijumlah, benar dihitung sebagai 1 dan salah sebagai 0. Kamu sudah melihatnya di sub-bab 1.2, di mana BENAR dikali 2 menghasilkan 2. Di `SUMPRODUCT`, mengalikan kolom Total dengan `(B2:B16="Bogor")` membuat baris Bogor bernilai totalnya dan baris lain bernilai nol.',
        },
        {
          term: 'tanda minus ganda',
          meaning:
            'Dua tanda negatif berturut-turut, ditulis `--`, yang mengubah nilai logika menjadi angka tanpa mengubah nilainya. `--(H2:H16="Ya")` menjadi deret 1 dan 0. Ini hanya kebiasaan penulisan, bukan operator khusus, karena minus dari minus satu adalah satu.',
        },
        {
          term: 'weighted average (rata-rata tertimbang)',
          meaning:
            'Rata-rata yang memberi bobot berbeda pada setiap nilai. Rata-rata harga per gelas yang ditimbang dengan jumlah gelas terjual adalah `=SUMPRODUCT(E2:E16;F2:F16)/SUM(F2:F16)`, berbeda dari rata-rata harga biasa yang menganggap setiap transaksi sama beratnya. Di tabel Penjualan, rumus ini dibulatkan menjadi 17553, yaitu omzet 667000 dibagi 38 gelas. Bobotnya adalah jumlah gelas, sehingga transaksi lima gelas Kopi susu berpengaruh lima kali lebih besar daripada transaksi satu gelas.',
        },
      ),

      h2('1. Mengalikan lalu menjumlah'),
      code('text', `=SUMPRODUCT(E2:E16;F2:F16)`),
      p(
        'Rumus ini menghitung `E2*F2`, `E3*F3`, sampai `E16*F16`, lalu menjumlahkan kelima belas hasilnya. Hasilnya 667000, sama dengan `=SUM(G2:G16)`, karena kolom G memang berisi harga kali jumlah. Bedanya, `SUMPRODUCT` tidak butuh kolom bantu. Ini berguna saat kamu ingin total tanpa menambah kolom ke tabel orang lain.',
      ),
      p(
        'Dokumentasi Microsoft menetapkan dua aturan untuk `SUMPRODUCT`. Semua range harus berukuran sama, dan isi yang bukan angka diperlakukan sebagai nol. Kedua aturan itu terlihat di percobaan bagian 4.',
      ),

      h2('2. Perbandingan sebagai syarat'),
      table(
        ['Pertanyaan', 'Rumus', 'Hasil'],
        [
          ['Omzet Bogor', '`=SUMPRODUCT((B2:B16="Bogor")*G2:G16)`', '261000'],
          [
            'Omzet Bogor atau Depok',
            '`=SUMPRODUCT(((B2:B16="Bogor")+(B2:B16="Depok"))*G2:G16)`',
            '386000',
          ],
          [
            'Omzet kopi dari bukan anggota',
            '`=SUMPRODUCT((D2:D16="Kopi")*(H2:H16="Tidak")*G2:G16)`',
            '124000',
          ],
          ['Sama, dengan SUMIFS', '`=SUMIFS(G2:G16;D2:D16;"Kopi";H2:H16;"Tidak")`', '124000'],
          ['Banyaknya transaksi anggota', '`=SUMPRODUCT(--(H2:H16="Ya"))`', '8'],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Kunci memahami tabel ini ada di baris pertama. `B2:B16="Bogor"` menghasilkan lima belas nilai benar atau salah. Saat dikalikan dengan kolom Total, benar menjadi 1 dan salah menjadi 0, sehingga baris Bogor menyumbang totalnya dan baris lain menyumbang nol. Jumlahnya adalah omzet Bogor, 261000, sama dengan hasil `SUMIF` di sub-bab 3.5.',
      ),
      p(
        'Baris kedua adalah jawaban untuk masalah Bu Rina. Dua perbandingan dijumlahkan dengan `+`, sehingga baris Bogor bernilai 1, baris Depok bernilai 1, dan baris Bandung bernilai 0. Tanda tambah di antara perbandingan berarti "atau", sedangkan tanda kali berarti "dan", seperti di baris ketiga. Omzet Bogor dan Depok 261000 ditambah 125000, yaitu 386000.',
      ),
      p(
        'Bayangkan setiap perbandingan sebagai saringan yang membiarkan baris tertentu lewat. Mengalikan dua saringan berarti baris harus lolos kedua saringan, mirip menumpuk dua saringan teh. Menjumlahkan dua saringan berarti baris cukup lolos salah satunya, mirip menuang teh ke dua saringan berdampingan. Analogi ini berhenti di satu hal. Kalau sebuah baris lolos dua saringan yang dijumlahkan, misalnya karena kedua syarat "atau" sama-sama benar, nilainya menjadi 2 dan totalnya terhitung dua kali. Di contoh cabang ini tidak mungkin terjadi, karena satu transaksi hanya punya satu cabang. Untuk syarat lain hal itu bisa terjadi. Omzet transaksi kopi atau transaksi anggota dengan `=SUMPRODUCT(((D2:D16="Kopi")+(H2:H16="Ya"))*G2:G16)` menghasilkan 810000, terlalu besar karena transaksi kopi dari anggota terhitung dua kali. Dengan `=SUMPRODUCT((((D2:D16="Kopi")+(H2:H16="Ya"))>0)*G2:G16)`, setiap baris paling banyak bernilai 1 dan hasilnya 534000.',
      ),

      h2('3. Rata-rata tertimbang'),
      table(
        ['Rumus', 'Hasil', 'Artinya'],
        [
          [
            '`=AVERAGE(E2:E16)`',
            '17733,33',
            'Rata-rata harga per transaksi, setiap transaksi sama beratnya',
          ],
          [
            '`=SUMPRODUCT(E2:E16;F2:F16)/SUM(F2:F16)`',
            '17552,63',
            'Rata-rata harga per gelas terjual, ditimbang dengan jumlah gelas',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7, ditampilkan dua desimal',
      ),
      p(
        'Kedua angka menjawab pertanyaan yang berbeda. Rata-rata biasa menganggap transaksi satu gelas croissant sama berat dengan transaksi lima gelas kopi susu. Rata-rata tertimbang menghitung omzet dibagi total gelas, yaitu 667000 dibagi 38 gelas, sehingga mencerminkan harga yang sebenarnya dibayar pelanggan per gelas. Untuk keputusan harga, rata-rata tertimbang hampir selalu yang dibutuhkan.',
      ),

      h2('4. Aturan ukuran dan isi range'),
      table(
        ['Rumus', 'Hasil', 'Penjelasan'],
        [
          ['`=SUMPRODUCT(E2:E16;F2:F15)`', '`#VALUE!`', 'Dua range beda ukuran, 15 dan 14 baris'],
          [
            '`=SUMPRODUCT(E2:E16;F2:F16;H2:H16)`',
            '0',
            'Kolom H berisi teks Ya dan Tidak, dianggap nol',
          ],
          [
            '`=SUMPRODUCT((B2:B16="bogor")*G2:G16)`',
            '0',
            'Perbandingan `=` di dokumen LibreOffice baru membedakan huruf besar kecil',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris pertama dan kedua sesuai dokumentasi Microsoft. Range yang ukurannya berbeda menghasilkan `#VALUE!`, dan isi bukan angka diperlakukan sebagai nol, sehingga mengalikan dengan kolom teks membuat semuanya nol.',
      ),
      p(
        'Baris ketiga perlu perhatian khusus. Perbandingan di dalam `SUMPRODUCT` adalah operator `=` biasa, bukan kriteria `SUMIF`. Di sub-bab 3.4, `COUNTIF` dengan "bogor" tetap menghitung Bogor. Di sini, perbandingan `="bogor"` menghasilkan nol semua di LibreOffice dengan opsi Case sensitive bawaan. Tulis teks pembanding persis sama dengan isi sel.',
      ),

      h2('5. Langkah demi langkah membaca SUMPRODUCT bersyarat'),
      p(
        'Rumus `=SUMPRODUCT((B2:B16="Bandung")*(H2:H16="Ya")*G2:G16)` menghitung omzet anggota di Bandung. Cara termudah memahaminya adalah membayangkan tiga kolom bantu yang dikalikan baris per baris.',
      ),
      table(
        ['Baris', 'Bandung', 'Anggota', 'Total', 'Hasil kali'],
        [
          ['2', '1', '1', '54000', '54000'],
          ['3', '1', '0', '30000', '0'],
          ['4', '0', '1', '60000', '0'],
          ['7', '1', '1', '90000', '90000'],
          ['Baris lain', '0 atau 1', '0 atau 1', 'berapa pun', '0'],
        ],
        'Sebagian baris tabel Penjualan. Jumlah kolom terakhir adalah hasil SUMPRODUCT',
      ),
      p(
        'Hanya baris yang bernilai 1 di kedua syarat yang menyumbang totalnya, yaitu baris 2 dan baris 7. Jumlahnya 144000, sama dengan hasil rumus di LibreOffice Calc 25.8.7 dan 24.2.7. Baris 4 adalah anggota tetapi bukan Bandung, dan baris 3 adalah Bandung tetapi bukan anggota, sehingga keduanya menjadi 0. Mengalikan syarat sama dengan meminta semua syarat benar.',
      ),
      p(
        'Menjumlahkan syarat bekerja sebaliknya. `=SUMPRODUCT((B2:B16="Bogor")+(B2:B16="Depok");G2:G16)` menghasilkan 386000, omzet Bogor ditambah Depok. Penjumlahan bernilai 1 bila salah satu syarat benar. Cara ini aman di sini karena satu baris tidak mungkin berisi Bogor dan Depok sekaligus. Bila dua syarat bisa sama-sama benar di satu baris, hasil penjumlahannya 2, dan baris itu terhitung dua kali.',
      ),

      h2('Coba sendiri'),
      table(
        ['Rumus', 'Hasil yang benar'],
        [
          ['`=SUMPRODUCT(E2:E16;F2:F16)`', '667000, sama dengan `=SUM(G2:G16)`'],
          ['`=SUMPRODUCT(--(G2:G16>=50000))`', '5, banyaknya transaksi 50000 ke atas'],
          ['`=SUMPRODUCT((D2:D16="Kopi")*F2:F16)`', '23 gelas kategori Kopi'],
          [
            '`=ROUND(SUMPRODUCT(E2:E16;F2:F16)/SUM(F2:F16);0)`',
            '17553, rata-rata harga per gelas dari 38 gelas',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Baris kedua menghasilkan angka yang sama dengan `=COUNTIF(G2:G16;">=50000")`, yaitu 5. Untuk satu syarat, `COUNTIF` lebih mudah dibaca. `SUMPRODUCT` baru unggul saat syaratnya tidak bisa ditulis sebagai kriteria biasa, misalnya perbandingan antara dua kolom di baris yang sama.',
      ),

      h2('Rangkuman'),
      ul(
        '`SUMPRODUCT` mengalikan elemen yang sebaris dari beberapa range, lalu menjumlahkan hasilnya.',
        'Perbandingan seperti `(B2:B16="Bogor")` menjadi deret 1 dan 0 saat dikalikan.',
        'Mengalikan perbandingan berarti "dan", menjumlahkannya berarti "atau".',
        '`--` mengubah nilai logika menjadi angka untuk menghitung baris.',
        'Rata-rata tertimbang ditulis `SUMPRODUCT(nilai;bobot)/SUM(bobot)`.',
        'Semua range harus berukuran sama, isi bukan angka dianggap nol, dan perbandingan `=` di LibreOffice membedakan huruf besar kecil.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina menyiapkan rapat tentang rencana membuka cabang keempat. Ia ingin membandingkan Bandung, cabang tertua, dengan gabungan Bogor dan Depok, dua cabang yang lebih baru.',
      ),
      table(
        ['Ukuran', 'Rumus', 'Hasil'],
        [
          ['Omzet Bandung', '`=SUMIF(B2:B16;"Bandung";G2:G16)`', '281000'],
          [
            'Omzet Bogor dan Depok',
            '`=SUMPRODUCT(((B2:B16="Bogor")+(B2:B16="Depok"))*G2:G16)`',
            '386000',
          ],
          [
            'Transaksi Bogor dan Depok, dengan dua COUNTIF',
            '`=COUNTIF(B2:B16;"Bogor")+COUNTIF(B2:B16;"Depok")`',
            '9',
          ],
        ],
        'Dihitung di LibreOffice Calc 25.8.7 dan 24.2.7',
      ),
      p(
        'Dua cabang baru bersama-sama menghasilkan 386.000 dari 9 transaksi, sedangkan Bandung sendiri 281.000 dari 6 transaksi. Rata-rata per transaksi Bandung sekitar 46.833, gabungan dua cabang baru sekitar 42.889. Bu Rina menulis kedua rata-rata itu dengan rumus, bukan dengan kalkulator, supaya angkanya ikut berubah saat data bulan depan masuk.',
      ),
      p(
        'Ia sengaja memeriksa hasil `SUMPRODUCT` dengan cara lain, yaitu menjumlah dua `SUMIF`. Hasilnya sama, 261.000 ditambah 125.000. Untuk rumus yang tidak bisa dibaca sekilas seperti `SUMPRODUCT` dengan syarat atau, pembanding seperti ini adalah cara termurah memastikan rumusnya benar.',
      ),

      h2('Saat error-nya muncul'),
      code(
        'text',
        `
        =SUMPRODUCT(E2:E16;F2:F15)   ->  #VALUE!
        `,
        { caption: 'Range berbeda ukuran, di LibreOffice Calc 25.8.7 dan 24.2.7' },
      ),
      p(
        'Dokumentasi Microsoft menyebut range di `SUMPRODUCT` harus punya dimensi yang sama, dan memberi contoh `=SUMPRODUCT(C2:C10,D2:D5)` yang menghasilkan error karena ukurannya berbeda. Periksa baris akhir setiap range. Kesalahan ini sering terjadi saat satu range diketik ulang dan yang lain disalin.',
      ),
      code(
        'text',
        `
        =SUMPRODUCT(E2:E16;F2:F16;H2:H16)   ->  0
        `,
        { caption: 'Range teks ikut dikalikan' },
      ),
      p(
        'Hasil nol tanpa error berarti ada range yang isinya bukan angka. Untuk memakai kolom teks sebagai syarat, ubah dulu menjadi perbandingan, misalnya `(H2:H16="Ya")`.',
      ),
      table(
        ['Yang tampil', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          ['`#VALUE!`', 'Range berbeda ukuran', 'Samakan baris awal dan akhir'],
          [
            '0 tanpa error',
            'Range teks dikalikan langsung, atau ejaan pembanding tidak cocok',
            'Ubah teks menjadi perbandingan, samakan ejaannya',
          ],
          [
            'Hasil terlalu besar pada syarat atau',
            'Baris memenuhi dua syarat sekaligus sehingga terhitung dua kali',
            'Bungkus penjumlahan syarat dengan `(...>0)`',
          ],
          [
            'Hasil tidak sama dengan `SUMIFS` untuk syarat yang sama',
            'Huruf besar kecil, karena `=` membedakannya di LibreOffice sedangkan kriteria tidak',
            'Samakan ejaan persis',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `SUMIFS` dengan dua kriteria cabang untuk syarat atau',
            '`SUMIFS` menerima banyak kriteria',
            'Semua kriteria `SUMIFS` bersifat dan. Hasilnya nol',
          ],
          [
            'Menulis kriteria gaya `SUMIF` di dalam `SUMPRODUCT`, seperti `">=50000"`',
            'Begitulah kriteria biasa ditulis',
            '`SUMPRODUCT` butuh perbandingan lengkap, `(G2:G16>=50000)`',
          ],
          [
            'Mengira rata-rata biasa sama dengan rata-rata tertimbang',
            'Keduanya disebut rata-rata',
            'Rata-rata harga per transaksi berbeda dari rata-rata harga per gelas',
          ],
          [
            'Memakai `SUMPRODUCT` untuk semua hal',
            'Satu fungsi bisa semuanya',
            'Untuk syarat dan yang sederhana, `SUMIFS` lebih mudah dibaca dan diperiksa',
          ],
          [
            'Lupa tanda kurung di sekitar perbandingan',
            'Rumusnya pendek',
            'Tanpa kurung, perkalian dikerjakan sebelum perbandingan, dan LibreOffice menghasilkan `#VALUE!`',
          ],
        ],
      ),
      p(
        'Baris terakhir berasal dari urutan operasi di sub-bab 2.1, di mana kali dikerjakan sebelum perbandingan. `B2:B16="Bogor"*G2:G16` dibaca sebagai `B2:B16` dibandingkan dengan hasil `"Bogor"*G2:G16`, yang tidak bermakna, dan LibreOffice menghasilkan `#VALUE!`. Selalu apit setiap perbandingan dengan tanda kurung, `(B2:B16="Bogor")*G2:G16`.',
      ),
      callout(
        'tip',
        'Periksa dengan cara kedua',
        'Rumus `SUMPRODUCT` dengan beberapa syarat sulit dibaca sekilas. Setiap kali menulisnya, hitung jawaban yang sama dengan cara lain, misalnya beberapa `SUMIF` yang dijumlahkan. Kalau keduanya sama, kamu bisa memakai yang mana pun dengan yakin.',
      ),

      references(
        {
          label: 'SUMPRODUCT function',
          href: 'https://support.microsoft.com/en-us/excel/functions/sumproduct-function',
          source: 'Microsoft Support',
          note: 'Range harus sama ukuran dan isi bukan angka dianggap nol',
        },
        {
          label: 'SUMPRODUCT',
          href: 'https://support.google.com/docs/answer/3094294',
          source: 'Google Docs Editors Help',
        },
        {
          label: 'Mathematical Functions',
          href: 'https://help.libreoffice.org/latest/en-US/text/scalc/01/04060106.html',
          source: 'LibreOffice Help',
          note: 'SUMPRODUCT, SUMIF, dan SUMIFS di LibreOffice',
        },
        {
          label: 'Excel Glossary',
          href: 'https://support.microsoft.com/en-us/excel/excel-glossary',
          source: 'Microsoft Support',
          note: 'Definisi array',
        },
        {
          label: 'Calculation operators and precedence in Excel',
          href: 'https://support.microsoft.com/en-us/excel/calculation-operators-and-precedence-in-excel',
          source: 'Microsoft Support',
        },
      ),
    ],
  ),
];
