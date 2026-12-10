import { callout, code, h2, h3, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Dasar — Chapter 1, five lessons.
 *
 * What Rust is and why its compiler refuses so much, installing it with rustup, the first program
 * compiled with rustc, Cargo and the first project, and reading a compiler message from top to
 * bottom. The reader may never have programmed, so every example is a small Kopi Pagi calculation
 * that can be checked by hand (plans/jalur-rust/planning.md, K3).
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh, in /home/dimas/belajar-rust,
 * which is why that path appears in Cargo's output. A `rust` block without a filename is a fragment
 * of a file shown in the same lesson, and the runner fails when it cannot find it there. Windows
 * and macOS installers cannot run on the machine the material was written on, so their steps come
 * only from the official documentation, and the lessons say so.
 */
export const lessons: LessonDraft[] = [
  written(
    'apa-itu-rust',
    'Apa Itu Rust dan Kenapa Compiler-nya Ketat',
    19,
    'Apa yang dimaksud dengan program dan compiler, apa itu Rust menurut dokumentasi resminya, kenapa compiler Rust menolak kode sebelum dijalankan, cara membaca nomor versi dan edition, dan alasan materi ini memakai Rust 1.100.1.',
    [
      p(
        'Sabtu lalu, tepat di jam paling ramai, program kasir lama di Kopi Pagi berhenti di tengah transaksi. Layar menampilkan pesan error, antrean memanjang sampai ke pintu, dan Dimas terpaksa menghitung pesanan dengan kalkulator. Belakangan ketahuan penyebabnya. Di satu baris, program itu mengira akan menerima angka, padahal yang datang teks kosong. Kesalahan itu sudah ada di dalam program sejak awal, tetapi baru ketahuan saat pelanggan sungguhan sedang menunggu.',
      ),
      p(
        'Bu Rina, pemilik kedai, bertanya hal yang masuk akal. Apakah ada cara supaya kesalahan seperti itu ketahuan sebelum program dipakai, bukan saat kasir sedang ramai? Jawaban yang diajarkan jalur ini adalah Rust, bahasa pemrograman yang memeriksa programmu dengan sangat teliti sebelum program itu boleh berjalan. Sub-bab pertama ini belum memintamu memasang apa pun. Tujuannya membuatmu paham apa itu Rust, apa yang terjadi saat program Rust dibuat dan dijalankan, dan kenapa pemeriksaannya terasa ketat.',
      ),

      terms(
        {
          term: 'program',
          meaning:
            'Daftar instruksi yang dikerjakan komputer persis seperti ditulis. Contohnya file `struk.rs` di sub-bab ini, berisi lima baris yang menghitung total tiga gelas kopi susu. Komputer tidak pernah menebak maksud program. Bila instruksinya keliru, komputer tetap mengerjakan yang keliru itu.',
        },
        {
          term: 'Rust',
          meaning:
            'Nama bahasa pemrograman yang diajarkan jalur ini, dibaca "rast" seperti kata Inggris untuk karat. Kata yang sama dipakai untuk seluruh perangkat yang membuat program Rust, sehingga "memasang Rust" berarti memasang compiler dan alat pendampingnya. Orang yang menulis Rust menyebut diri mereka Rustacean, dan Rust Book mengakui itu sekadar julukan bercanda.',
        },
        {
          term: 'source code (kode sumber)',
          meaning:
            'Teks program yang ditulis manusia, misalnya isi file `struk.rs`. File source code Rust selalu berakhiran `.rs`, singkatan dari Rust, dan isinya bisa dibuka dengan editor teks apa pun. Komputer tidak bisa menjalankan teks ini secara langsung, sehingga perlu diubah lebih dulu oleh compiler.',
        },
        {
          term: 'compiler',
          meaning:
            'Program yang membaca seluruh source code, memeriksanya, lalu mengubahnya menjadi file program yang bisa dijalankan komputer. Dibaca "kom-pai-ler". Compiler Rust bernama `rustc`, singkatan dari Rust compiler. Kalau source code melanggar aturan bahasa, compiler menolak membuat file programnya dan menjelaskan alasannya.',
        },
        {
          term: 'compile (kompilasi)',
          meaning:
            'Kegiatan mengubah source code menjadi file program lewat compiler. Kalimat "compile dulu, baru jalankan" berarti dua langkah terpisah. Langkah pertama `rustc struk.rs`, langkah kedua menjalankan file `struk` yang dihasilkan. Sebutan compile time berarti saat langkah pertama berlangsung, dan runtime berarti saat program sudah berjalan.',
        },
        {
          term: 'executable (file program)',
          meaning:
            'File hasil compile yang bisa dijalankan langsung, disebut juga binary. Di Linux dan macOS namanya sama dengan nama source code tanpa akhiran, misalnya `struk`. Di Windows namanya berakhiran `.exe`, misalnya `struk.exe`. File ini bisa diberikan ke komputer lain yang sistem operasinya sama, dan berjalan di sana walaupun Rust tidak terpasang.',
        },
        {
          term: 'memory (memori)',
          meaning:
            'Tempat program menyimpan data selama berjalan, misalnya harga, jumlah gelas, dan nama pelanggan. Setiap bahasa pemrograman harus mengatur kapan sebuah tempat di memori dipakai dan kapan dilepas. Cara Rust mengaturnya, yang disebut ownership, adalah bahan Bab 4 dan alasan utama compiler Rust begitu teliti.',
        },
        {
          term: 'terminal',
          meaning:
            'Jendela tempat kamu mengetik perintah teks lalu menekan Enter. Di Windows namanya Terminal atau PowerShell, di macOS dan Linux biasanya Terminal. Semua program di jalur ini di-compile dan dijalankan dari terminal, dan sub-bab 1.2 menunjukkan cara membukanya.',
        },
        {
          term: '`$` (prompt)',
          meaning:
            'Tanda di awal baris yang menunjukkan terminal siap menerima perintah. Baris `$ rustc struk.rs` berarti kamu mengetik `rustc struk.rs` lalu menekan Enter. Tanda dolar itu sendiri tidak ikut diketik. Rust Book memakai aturan yang sama, dan di PowerShell tandanya biasanya berupa alamat folder yang diakhiri tanda lebih besar.',
        },
      ),

      h2('1. Program pertama yang menghitung pesanan'),
      p(
        'Begini rupa program Rust kecil yang menghitung harga tiga gelas kopi susu. Cukup baca dulu, karena memasang Rust baru dibahas di sub-bab berikutnya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga_kopi_susu = 18000;
            let jumlah = 3;
            let total = harga_kopi_susu * jumlah;
            println!("Total: {total}");
        }
        `,
        { filename: 'struk.rs' },
      ),
      code(
        'text',
        `
        $ rustc struk.rs
        $ ./struk
        Total: 54000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baca programnya seperti membaca catatan. Baris `fn main() {` membuka bagian bernama `main`, tempat program mulai bekerja, dan kurung kurawal penutup di baris terakhir menutupnya. Baris `let harga_kopi_susu = 18000;` menyimpan angka 18000 dengan nama `harga_kopi_susu`. Baris berikutnya menyimpan angka 3 dengan nama `jumlah`. Baris ketiga mengalikan keduanya, karena tanda bintang di Rust berarti kali, lalu menyimpan hasilnya dengan nama `total`. Baris `println!` menampilkan tulisan `Total:` diikuti isi `total` ke layar. Setiap bagian ini dibongkar satu per satu di sub-bab 1.3 dan Bab 2.',
      ),
      p(
        'Kotak kedua adalah tampilan terminal, dan perhatikan bahwa isinya dua perintah, bukan satu. Perintah pertama, `rustc struk.rs`, meminta compiler mengubah source code menjadi file program. Perintah itu tidak menampilkan apa pun bila berhasil. Perintah kedua, `./struk`, menjalankan file program yang baru dibuat, dan baru di situlah tulisan `Total: 54000` muncul. Dua langkah ini adalah ciri bahasa yang di-compile, dan bagian 3 menjelaskan kenapa itu penting.',
      ),
      callout(
        'info',
        'Cara membaca contoh di jalur ini',
        'Setiap kode dan setiap keluaran di jalur ini di-compile dan dijalankan sungguhan dengan Rust 1.100.1 di Linux, di folder `/home/dimas/belajar-rust`. Keluarannya disalin apa adanya dari terminal, bukan diketik ulang dari ingatan. Di Windows, program dijalankan dengan `.\\struk` alih-alih `./struk`. Alamat folder di pesan Cargo akan berbeda di komputermu, karena folder kerjamu sendiri berbeda.',
      ),

      h2('2. Apa itu Rust'),
      p(
        'Rust Book, buku panduan resmi yang ditulis tim Rust, membuka dengan satu kalimat tujuan. Rust membantu kamu menulis software yang lebih cepat dan lebih bisa diandalkan. Dua sifat itu biasanya saling bertentangan. Bahasa yang nyaman dipakai, seperti Python dan JavaScript, mengurus memori untukmu tetapi berjalan lebih lambat. Bahasa yang memberi kendali penuh atas memori, seperti C dan C++, berjalan sangat cepat tetapi membiarkanmu membuat kesalahan yang sulit ditemukan. Rust Book menyebut Rust berusaha memberi kendali atas detail seperti pemakaian memori tanpa kerepotan yang biasanya menyertainya.',
      ),
      p(
        'Menurut halaman yang sama, Rust dipakai di banyak bidang. Contohnya alat command line, layanan web, perangkat embedded, pengolahan audio dan video, mesin pencari, sampai sebagian besar browser Firefox. Rust juga ditujukan untuk pelajar. Tim Rust secara terbuka menyatakan ingin membuat konsep sistem lebih mudah dipahami orang yang baru belajar memprogram, dan jalur ini mengikuti semangat itu.',
      ),
      p(
        'Bayangkan compiler Rust sebagai petugas pemeriksa di pintu dapur kedai. Sebelum resep baru boleh dimasak, ia membaca seluruh resep dan menolaknya bila ada takaran yang tidak masuk akal, bahan yang belum disiapkan, atau dua koki yang memakai panci yang sama di waktu yang sama. Resep yang lolos pemeriksaan masih bisa menghasilkan masakan yang kurang enak, karena petugas itu tidak mencicipi rasanya. Yang ia jamin hanya satu, yaitu dapur tidak akan kacau karena kesalahan jenis tertentu. Batas perumpamaan ini penting. Compiler tidak memahami maksudmu, sehingga program yang lolos compile tetap bisa salah menghitung bila rumusnya keliru.',
      ),

      h2('3. Compile dulu, baru jalankan'),
      p(
        'Rust Book menyebut Rust bahasa yang di-compile lebih dulu, ahead-of-time compiled dalam istilah aslinya. Artinya seluruh program diubah menjadi file executable sebelum dijalankan, dan file itu bisa kamu berikan ke orang lain yang tidak memasang Rust sama sekali. Ini berbeda dari Python atau JavaScript. Bila kamu memberikan file `.py` ke seseorang, ia harus memasang Python dulu untuk menjalankannya. Perintah `ls` memperlihatkan dua file yang ada sesudah compile.',
      ),
      code(
        'text',
        `
        $ ls
        struk  struk.rs
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'File `struk.rs` adalah source code yang kamu tulis. File `struk` tanpa akhiran adalah executable buatan compiler. Kamu bisa menghapus `struk.rs`, dan `./struk` tetap mencetak `Total: 54000`, karena yang dijalankan adalah file hasil compile. Sebaliknya, bila kamu mengubah `struk.rs` tanpa compile ulang, `./struk` tetap menjalankan versi lama. Kesalahan kedua ini sering dialami pemula, dan sub-bab 1.4 menunjukkan cara Cargo menghindarkannya.',
      ),
      p(
        'Keuntungan terbesar dari langkah compile adalah pemeriksaannya. Karena compiler membaca seluruh program sebelum satu baris pun dijalankan, banyak kesalahan tertangkap di tahap ini. Program di bawah sengaja salah. Total pesanan seharusnya angka, tetapi yang ditulis adalah teks di dalam tanda kutip.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total: u32 = "54000";
            println!("Total: {total}");
        }
        `,
        { filename: 'salah.rs' },
      ),
      code(
        'text',
        `
        $ rustc salah.rs
        error[E0308]: mismatched types
         --> salah.rs:2:22
          |
        2 |     let total: u32 = "54000";
          |                ---   ^^^^^^^ expected \`u32\`, found \`&str\`
          |                |
          |                expected due to this

        error: aborting due to 1 previous error

        For more information about this error, try \`rustc --explain E0308\`.
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tulisan `u32` sesudah nama `total` adalah cara menyatakan bahwa `total` harus berisi bilangan bulat positif, dan Bab 2 membahasnya. Compiler membandingkan janji itu dengan isinya, menemukan teks, lalu menolak. Perhatikan hal yang tidak terjadi. Tidak ada file `salah` yang dibuat, dan tidak ada satu baris pun yang dijalankan. Kesalahan seperti yang membuat kasir lama berhenti di hari Sabtu tertangkap di meja Dimas, bukan di depan pelanggan. Cara membaca pesan sepanjang ini dibahas tuntas di sub-bab 1.5.',
      ),

      h2('4. Versi, channel, dan edition'),
      p(
        'Rust memiliki dua jenis penomoran yang perlu kamu bedakan sejak awal. Yang pertama adalah versi compiler, misalnya 1.100.1. Perintah `rustc --version` menampilkannya bersama sebuah kode dan tanggal.',
      ),
      code(
        'text',
        `
        $ rustc --version
        rustc 1.100.1 (20ddd0171 2026-11-25)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Angka pertama, 1, adalah versi mayor. Angka kedua, 100, adalah versi minor yang naik setiap kali rilis baru keluar. Angka ketiga, 1, adalah perbaikan kecil atas rilis 1.100. Kode `20ddd0171` menunjuk perubahan persis di source code Rust yang dipakai untuk membuat compiler ini, dan tanggal di sebelahnya adalah tanggal perubahan itu. Hati-hati membandingkan versi. Versi 1.100 lebih baru daripada 1.99, karena setiap bagian dibandingkan sebagai bilangan utuh, bukan sebagai pecahan.',
      ),
      p(
        'Lampiran Rust Book tentang channel menjelaskan bahwa Rust merilis versi baru setiap enam minggu. Ada tiga jalur rilis yang disebut channel. Channel stable berisi versi yang sudah diuji dan dipakai hampir semua developer. Channel beta berisi calon versi stable berikutnya. Channel nightly dibuat setiap malam dan berisi fitur yang masih percobaan. Seluruh jalur ini memakai stable.',
      ),
      p(
        'Jenis penomoran kedua adalah edition, yaitu 2015, 2018, 2021, dan 2024. Lampiran Rust Book tentang edition menyebut edition baru keluar sekitar tiga tahun sekali dan mengumpulkan perubahan yang sudah masuk menjadi satu paket yang jelas. Edition bukan versi compiler. Compiler 1.100.1 bisa meng-compile kode edition 2015 sampai 2024, dan project baru memakai edition 2024 seperti yang akan kamu lihat di `Cargo.toml` pada sub-bab 1.4. Bayangkan edition seperti edisi buku resep. Edisi baru boleh mengganti satu dua istilah, tetapi dapur yang sama tetap bisa memasak dari edisi lama.',
      ),
      table(
        ['Penomoran', 'Contoh', 'Seberapa sering berubah', 'Di mana kamu melihatnya'],
        [
          ['Versi compiler', '1.100.1', 'Rilis baru setiap enam minggu', '`rustc --version`'],
          [
            'Channel',
            'stable, beta, nightly',
            'Dipilih sekali saat memasang',
            '`rustup show`, sub-bab 1.2',
          ],
          ['Edition', '2024', 'Sekitar tiga tahun sekali', 'Baris `edition` di `Cargo.toml`'],
        ],
      ),
      p(
        'Jalur ini memakai Rust 1.100.1, versi stable terbaru saat materi ditulis, dengan edition 2024. Rust Book sendiri mengasumsikan Rust 1.98.0 atau lebih baru. Halaman pemasangannya juga menjanjikan bahwa contoh yang berhasil di-compile akan tetap berhasil di versi stable yang lebih baru, walaupun kalimat pesan error dan peringatannya bisa sedikit berbeda karena tim Rust terus memperbaikinya. Jadi bila kamu memasang versi yang lebih baru dari 1.100.1, semua kode di sini tetap berjalan, tetapi tata letak pesan error-nya mungkin tidak persis sama.',
      ),

      h2('5. Kenapa compiler Rust begitu teliti'),
      p(
        'Setiap program memakai memori selama berjalan, dan setiap bahasa harus memutuskan siapa yang membereskannya. Rust Book menjelaskan dua cara yang umum dipakai. Sebagian bahasa memiliki garbage collector, bagian yang berjalan diam-diam bersama programmu untuk mencari memori yang tidak dipakai lagi lalu melepasnya. Python dan JavaScript bekerja seperti ini. Bahasa lain, seperti C, menyerahkannya kepada programmer, yang harus meminta dan melepas memori sendiri. Cara pertama membuat program sedikit lebih lambat. Cara kedua membuka peluang kesalahan, misalnya memakai memori yang sudah dilepas.',
      ),
      p(
        'Rust memakai cara ketiga yang disebut ownership, yaitu sekumpulan aturan tentang siapa pemilik setiap data dan kapan data itu dilepas. Compiler memeriksa aturan itu saat compile. Bila ada aturan yang dilanggar, program tidak di-compile. Rust Book menegaskan bahwa pemeriksaan ini tidak memperlambat program sedikit pun saat berjalan, karena semuanya selesai sebelum program dijalankan. Inilah alasan sebenarnya compiler Rust terasa ketat. Ia mengerjakan pemeriksaan yang di bahasa lain dikerjakan garbage collector saat program berjalan, atau tidak dikerjakan sama sekali.',
      ),
      p(
        'Di awal belajar, ketelitian ini akan terasa seperti hambatan. Program yang di bahasa lain langsung jalan bisa ditolak Rust dengan pesan panjang. Rust Book jujur soal ini dan menyebut ownership butuh waktu untuk dibiasakan. Kabar baiknya, pesan compiler Rust sering kali datang lengkap dengan saran perbaikan yang bisa langsung disalin, seperti yang akan kamu lihat di bagian error di bawah. Bab 4 membahas ownership secara tuntas. Untuk sekarang cukup ingat satu hal. Penolakan compiler bukan tanda kamu gagal, melainkan kesalahan yang tertangkap lebih awal.',
      ),
      callout(
        'tip',
        'Pesan compiler adalah bahan belajar',
        'Di jalur ini, pesan error compiler tidak disembunyikan. Hampir setiap sub-bab punya bagian Saat error-nya muncul yang menampilkan pesan aslinya lalu membedahnya baris demi baris. Membiasakan diri membaca pesan itu dari awal akan menghemat waktumu jauh lebih banyak daripada menghafal aturan.',
      ),

      h2('Coba sendiri'),
      p(
        'Ubah program `struk.rs` supaya menghitung lima gelas Latte seharga 22.000. Tebak dulu tulisan yang muncul sebelum membaca jawabannya. Kamu baru bisa menjalankannya setelah sub-bab 1.2, jadi untuk sekarang cukup tebak di kepala.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga_latte = 22000;
            let jumlah = 5;
            let total = harga_latte * jumlah;
            println!("Total: {total}");
        }
        `,
        { filename: 'struk.rs' },
      ),
      code(
        'text',
        `
        $ rustc struk.rs
        $ ./struk
        Total: 110000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Lima kali 22.000 sama dengan 110.000. Nama `harga_kopi_susu` diganti `harga_latte` di dua tempat sekaligus, di baris `let` dan di baris perkalian. Perhatikan juga bahwa perintah `rustc struk.rs` dijalankan ulang sebelum `./struk`. Tanpa compile ulang, `./struk` masih mencetak `Total: 54000` dari versi sebelumnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Program adalah daftar instruksi yang dikerjakan komputer persis seperti ditulis, dan file source code Rust berakhiran `.rs`.',
        'Rust di-compile lebih dulu. `rustc` membaca dan memeriksa seluruh source code lalu membuat file executable, dan baru file itu yang dijalankan.',
        'File executable bisa dijalankan di komputer lain yang sistem operasinya sama tanpa memasang Rust, tetapi harus dibuat ulang setiap kali source code berubah.',
        'Versi compiler seperti 1.100.1 naik setiap enam minggu, channel stable dipakai sehari-hari, dan edition seperti 2024 berganti sekitar tiga tahun sekali.',
        'Compiler Rust teliti karena memeriksa aturan ownership tentang memori saat compile, sehingga tidak butuh garbage collector dan tidak memperlambat program saat berjalan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis program untuk pesanan member yang minggu lalu salah dihitung, yaitu dua Latte dan satu Croissant dengan potongan member 5 persen. Ia sengaja memberi nama yang jelas di setiap langkah, supaya Bu Rina bisa ikut membacanya.',
      ),
      code(
        'rust',
        `
        // Pesanan member: 2 Latte dan 1 Croissant
        fn main() {
            let latte = 22000;
            let croissant = 20000;
            let total = 2 * latte + croissant;
            let diskon = total * 5 / 100;
            println!("Total sebelum diskon: {total}");
            println!("Diskon member 5 persen: {diskon}");
            println!("Yang dibayar: {}", total - diskon);
        }
        `,
        { filename: 'pesanan.rs' },
      ),
      code(
        'text',
        `
        $ rustc pesanan.rs
        $ ./pesanan
        Total sebelum diskon: 64000
        Diskon member 5 persen: 3200
        Yang dibayar: 60800
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris pertama yang diawali dua garis miring adalah komentar, catatan untuk manusia yang diabaikan compiler. Baris `let diskon = total * 5 / 100;` menghitung lima persen dari total. Karena semua angkanya bilangan bulat, pembagian di Rust membuang pecahan, sehingga hasilnya tetap rupiah bulat. Bab 2 membahas aturan ini bersama jebakannya. Baris terakhir memakai sepasang kurung kurawal kosong di dalam teks, lalu menaruh hitungan `total - diskon` sesudah koma, karena kurung kurawal di dalam teks `println!` hanya boleh berisi nama, bukan hitungan.',
      ),
      p(
        'Keuntungannya bukan hanya kecepatan, melainkan kepastian. Program ini akan menghitung dengan langkah yang sama setiap kali dijalankan, dan compiler sudah memastikan setiap nama yang dipakai benar-benar ada sebelum program boleh jalan. Batasnya juga jelas. Program hanya tahu yang tertulis di dalamnya. Ia belum bisa menerima pesanan lain tanpa diubah dan di-compile ulang, dan belum tahu bahwa potongan member bertingkat menurut total belanja. Bab demi bab di kategori ini menambahkan kemampuan itu satu per satu.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Banyak contoh Rust di internet menuliskan nama macro dengan huruf yang sedikit berbeda, atau kamu sendiri tidak sengaja menekan Shift. Rust membedakan huruf besar dan kecil di mana pun.',
      ),
      code(
        'rust',
        `
        fn main() {
            Println!("Total: 54000");
        }
        `,
        { filename: 'besar.rs' },
      ),
      code(
        'text',
        `
        $ rustc besar.rs
        error: cannot find macro \`Println\` in this scope
         --> besar.rs:2:5
          |
        2 |     Println!("Total: 54000");
          |     ^^^^^^^
          |
        note: similarly named macro \`println\` defined here
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/std/src/macros.rs:143:0
        help: a macro with a similar name exists
          |
        2 -     Println!("Total: 54000");
        2 +     println!("Total: 54000");
          |

        error: aborting due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kalimat pertama berarti compiler tidak menemukan macro bernama `Println`. Macro adalah jenis perintah khusus yang ditandai tanda seru, dan sub-bab 1.3 menjelaskannya. Baris `note` menunjuk tempat macro bernama mirip, `println`, didefinisikan di dalam source code Rust sendiri. Alamat panjang berawalan `/rustc/` itu bukan folder di komputermu, jadi tidak perlu dicari. Bagian `help` paling berguna. Baris bertanda minus adalah tulisanmu, dan baris bertanda tambah adalah perbaikan yang disarankan. Cukup ganti P besar menjadi p kecil.',
      ),
      p(
        'Error kedua yang sering muncul justru datang dari kebiasaan bahasa lain. Di Python, `print` ditulis tanpa tanda seru. Bila kebiasaan itu terbawa ke Rust, hasilnya seperti ini.',
      ),
      code(
        'rust',
        `
        fn main() {
            println("Total: 54000");
        }
        `,
        { filename: 'tanpaseru.rs' },
      ),
      code(
        'text',
        `
        $ rustc tanpaseru.rs
        error[E0423]: cannot find function \`println\` in this scope
         --> tanpaseru.rs:2:5
          |
        2 |     println("Total: 54000");
          |     ^^^^^^^ not found in this scope
          |
          = note: a macro named \`println\` exists in another namespace
        help: use \`!\` to invoke the macro
          |
        2 |     println!("Total: 54000");
          |            +

        error: aborting due to 1 previous error

        For more information about this error, try \`rustc --explain E0423\`.
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tanpa tanda seru, compiler mencari fungsi biasa bernama `println` dan tidak menemukannya. Baris catatan yang diawali tanda sama dengan menjelaskan bahwa yang ada adalah macro dengan nama itu. Bagian `help` lalu menunjukkan tanda tambah tepat di bawah tempat tanda seru harus disisipkan. Kode `E0423` di baris pertama adalah nomor jenis error ini, dan sub-bab 1.5 menunjukkan cara membaca penjelasan lengkapnya.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`error[E0308]: mismatched types`',
            'Isi sebuah nama tidak cocok dengan tipe yang dijanjikan, misalnya teks untuk `u32`',
            'Tulis angka tanpa tanda kutip, `let total: u32 = 54000;`',
          ],
          [
            '`cannot find macro` `Println` `in this scope`',
            'Huruf besar dan kecil berbeda dari nama aslinya',
            'Tulis persis `println!` dengan huruf kecil',
          ],
          [
            '`cannot find function` `println` `in this scope`',
            'Tanda seru macro terlupa',
            'Tambahkan tanda seru, `println!(...)`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengubah `struk.rs` lalu langsung menjalankan `./struk`',
            'Di Python, menjalankan file selalu memakai isi terbarunya',
            '`./struk` adalah hasil compile lama. Perubahan baru terlihat setelah `rustc struk.rs` dijalankan ulang',
          ],
          [
            'Menganggap penolakan compiler berarti Rust terlalu sulit',
            'Bahasa lain menjalankan kode yang sama tanpa protes',
            'Kesalahannya tetap ada di bahasa lain, hanya baru ketahuan saat program berjalan',
          ],
          [
            'Mengira edition 2024 sama dengan versi compiler',
            'Keduanya sama-sama angka di dekat kata Rust',
            'Edition adalah gaya bahasa yang dipilih project, dan satu compiler mendukung semua edition',
          ],
          [
            'Mengira program yang lolos compile pasti benar',
            'Compiler begitu teliti sampai terasa tidak ada yang lolos',
            'Compiler tidak tahu maksudmu. Rumus diskon yang keliru tetap di-compile dan tetap salah hitung',
          ],
        ],
      ),
      p(
        'Baris pertama paling merugikan, karena tidak muncul pesan apa pun yang memperingatkanmu. Program lama tetap berjalan normal, sehingga kamu bisa menghabiskan waktu lama mencari kenapa perubahanmu tidak berpengaruh. Biasakan sejak sekarang bahwa setiap perubahan source code harus diikuti compile ulang. Mulai sub-bab 1.4, perintah `cargo run` mengerjakan keduanya sekaligus, dan itulah salah satu alasan hampir semua developer Rust memakai Cargo.',
      ),
      callout(
        'tip',
        'Periksa versi sebelum mengikuti tutorial',
        'Sebelum mengikuti materi atau tutorial Rust apa pun, jalankan `rustc --version`. Tutorial lama yang ditulis untuk edition 2018 atau 2021 kebanyakan masih berjalan, tetapi pesan error-nya bisa berbeda jauh dari yang kamu lihat. Sub-bab berikutnya memastikan jawabannya 1.100.1 atau lebih baru.',
      ),

      references(
        {
          label: 'Introduction',
          href: 'https://doc.rust-lang.org/stable/book/ch00-00-introduction.html',
          source: 'The Rust Programming Language',
          note: 'Untuk siapa Rust dibuat dan tujuan bahasanya',
        },
        {
          label: 'Hello, World!',
          href: 'https://doc.rust-lang.org/stable/book/ch01-02-hello-world.html',
          source: 'The Rust Programming Language',
          note: 'Compile dan jalankan sebagai dua langkah, ahead-of-time compiled',
        },
        {
          label: 'What Is Ownership?',
          href: 'https://doc.rust-lang.org/stable/book/ch04-01-what-is-ownership.html',
          source: 'The Rust Programming Language',
          note: 'Tiga cara mengatur memori, dan pemeriksaan ownership saat compile',
        },
        {
          label: 'Appendix E: Editions',
          href: 'https://doc.rust-lang.org/stable/book/appendix-05-editions.html',
          source: 'The Rust Programming Language',
        },
        {
          label: 'Appendix G: How Rust is Made and “Nightly Rust”',
          href: 'https://doc.rust-lang.org/stable/book/appendix-07-nightly-rust.html',
          source: 'The Rust Programming Language',
          note: 'Rilis enam minggu dan channel stable, beta, nightly',
        },
      ),
    ],
  ),
  written(
    'memasang-rust',
    'Memasang Rust dengan rustup',
    16,
    'Memeriksa apakah Rust sudah terpasang, memasangnya lewat rustup di Linux, macOS, dan Windows, menyiapkan linker, memastikan terminal memanggil rustc yang benar, lalu memakai rustup untuk memperbarui dan melihat toolchain.',
    [
      p(
        'Dimas punya dua komputer. Laptop di rumah memakai Windows, sedangkan komputer kasir di kedai memakai Linux. Ia ingin keduanya bisa meng-compile program yang sama, dengan versi Rust yang sama, supaya tidak ada lagi kalimat "di komputerku jalan kok". Ia juga tidak mau repot memasang ulang setiap enam minggu saat versi baru keluar.',
      ),
      p(
        'Untuk keperluan persis seperti itu, tim Rust menyediakan rustup. Rust Book memakai rustup sebagai cara utama memasang Rust di semua sistem operasi, dan sisa jalur ini menganggap kamu memasangnya dengan cara yang sama. Sub-bab ini memandumu dari terminal kosong sampai perintah `rustc --version` menjawab dengan benar.',
      ),

      terms(
        {
          term: 'rustup',
          meaning:
            'Program kecil yang memasang, memperbarui, dan mengatur versi Rust di komputermu, dibaca "rast-ap". Rust Book menyebutnya alat command line untuk mengatur versi Rust beserta alat pendampingnya. Setelah terpasang, `rustup update` memperbarui Rust ke versi stable terbaru, dan `rustup self uninstall` menghapus semuanya.',
        },
        {
          term: 'toolchain',
          meaning:
            'Satu paket lengkap alat untuk membuat program Rust, yaitu compiler `rustc`, Cargo, dan standard library Rust, dalam satu versi dan untuk satu jenis komputer. Nama toolchain yang dipasang rustup secara bawaan di Linux adalah `stable-x86_64-unknown-linux-gnu`. Bagian depannya channel, dan sisanya jenis komputer yang dibahas di bawah.',
        },
        {
          term: 'host tuple',
          meaning:
            'Rangkaian kata yang menyebut jenis komputer tempat Rust berjalan, misalnya `x86_64-unknown-linux-gnu`. Bagian `x86_64` adalah jenis prosesor, `linux` sistem operasinya, dan `gnu` jenis library sistem yang dipakai. Di laptop Windows biasanya `x86_64-pc-windows-msvc`. Kamu tidak perlu menghafalnya, cukup kenali saat muncul di `rustup show`.',
        },
        {
          term: 'linker',
          meaning:
            'Program yang menggabungkan hasil kerja compiler menjadi satu file executable, dibaca "lin-ker". Rust Book menjelaskan bahwa Rust membutuhkan linker, dan biasanya linker sudah terpasang. Di Linux linker datang bersama C compiler, di macOS bersama Xcode Command Line Tools, dan di Windows bersama Visual Studio.',
        },
        {
          term: 'C compiler',
          meaning:
            'Compiler untuk bahasa pemrograman C, misalnya GCC di Linux atau Clang di macOS. Kamu tidak akan menulis C di jalur ini. C compiler dibutuhkan karena ia membawa linker, dan menurut Rust Book sebagian package Rust juga memakai kode C. Di Ubuntu, paket `build-essential` memasangnya sekaligus.',
        },
        {
          term: 'PATH',
          meaning:
            'Daftar folder yang diperiksa terminal setiap kali kamu mengetik nama perintah. Saat kamu mengetik `rustc`, terminal mencari file bernama `rustc` di folder-folder itu satu per satu. Installer rustup menambahkan folder `~/.cargo/bin` ke daftar ini, dan itulah sebabnya terminal yang dibuka sebelum pemasangan belum mengenal `rustc`.',
        },
        {
          term: '`~` (tilde)',
          meaning:
            'Singkatan untuk folder rumah pengguna di Linux dan macOS. Untuk pengguna bernama dimas, `~/.cargo/bin` berarti `/home/dimas/.cargo/bin`. Di Windows padanannya `%USERPROFILE%`, misalnya `C:\\Users\\dimas`. Titik di depan nama folder `.cargo` membuat folder itu tersembunyi di banyak penampil file.',
        },
        {
          term: 'component',
          meaning:
            'Bagian dari toolchain yang bisa dipasang terpisah. Halaman profiles di dokumentasi rustup menyebut pemasangan bawaan membawa `rustc`, `rust-std`, dan `cargo`, ditambah `rustfmt` untuk merapikan kode, `clippy` untuk memberi saran perbaikan, dan `rust-docs` berisi dokumentasi offline. Contoh menambah satu component adalah `rustup component add rustfmt`.',
        },
      ),

      h2('1. Buka terminal dan periksa yang sudah ada'),
      p(
        'Langkah pertama selalu memeriksa, bukan langsung memasang. Mungkin Rust sudah ada di komputermu dari pemasangan lama, dan versinya bisa jauh tertinggal. Buka terminal. Di Windows, cari Terminal atau PowerShell di menu Start. Di macOS, buka aplikasi Terminal dari folder Utilities. Di Ubuntu, tombol Ctrl, Alt, dan T yang ditekan bersamaan membuka Terminal. Lalu ketik perintah ini.',
      ),
      code(
        'text',
        `
        $ rustc --version
        bash: rustc: command not found
        `,
        { caption: 'Dijalankan sungguhan di Ubuntu 24.04 sebelum Rust dipasang.' },
      ),
      p(
        'Jawaban seperti di atas berarti terminal tidak menemukan program bernama `rustc` di folder mana pun dalam PATH. Kata `bash` di depan adalah nama program terminal yang menjawab. Terminal di macOS dan PowerShell di Windows menulis kalimat yang berbeda, tetapi intinya sama. Bila yang muncul justru nomor versi, catat angkanya. Versi lebih lama dari 1.98.0 perlu diperbarui, dan bagian 5 menunjukkan caranya bila Rust itu dipasang lewat rustup.',
      ),

      h2('2. Linux dan macOS'),
      p(
        'Halaman pemasangan resmi di rust-lang.org memberikan satu perintah untuk Linux, macOS, dan WSL di Windows. Ketik persis seperti ini, karena satu huruf yang salah bisa membuat perintah gagal atau mengunduh dari tempat lain.',
      ),
      code('bash', `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`),
      p(
        'Perintah ini terdiri dari dua bagian yang dihubungkan garis tegak. Bagian kiri, `curl`, mengunduh skrip pemasang dari alamat `https://sh.rustup.rs`. Pilihan `--proto` dan `--tlsv1.2` memaksa unduhan hanya lewat koneksi aman, dan `-sSf` membuat curl diam saat berhasil tetapi tetap melapor bila gagal. Garis tegak meneruskan isi unduhan ke bagian kanan, `sh`, yang menjalankannya. Rust Book menyebut kamu mungkin diminta password di tengah jalan. Setelah itu installer menampilkan layar seperti di bawah.',
      ),
      code(
        'text',
        `
        Welcome to Rust!

        This will download and install the official compiler for the Rust
        programming language, and its package manager, Cargo.

        Rustup metadata and toolchains will be installed into the Rustup
        home directory, located at:

          /home/dimas/.rustup

        This can be modified with the RUSTUP_HOME environment variable.

        The Cargo home directory is located at:

          /home/dimas/.cargo

        This can be modified with the CARGO_HOME environment variable.

        The cargo, rustc, rustup and other commands will be added to
        Cargo's bin directory, located at:

          /home/dimas/.cargo/bin

        This path will then be added to your PATH environment variable by
        modifying the profile files located at:

          /home/dimas/.profile
          /home/dimas/.bashrc

        You can uninstall at any time with rustup self uninstall and
        these changes will be reverted.

        Current installation options:


            default host tuple: x86_64-unknown-linux-gnu
             default toolchain: stable (default)
                       profile: default
          modify PATH variable: yes

        1) Proceed with standard installation (default - just press enter)
        2) Customize installation
        3) Cancel installation
        >
        `,
        {
          caption:
            'Layar installer rustup, direkam sungguhan di Ubuntu 24.04 untuk pengguna dimas pada 2 Desember 2026.',
        },
      ),
      p(
        'Layar ini bukan sekadar sambutan. Baca isinya, karena di sinilah semua yang akan diubah installer disebutkan. Toolchain akan disimpan di `/home/dimas/.rustup`. Perintah `cargo`, `rustc`, dan `rustup` akan diletakkan di `/home/dimas/.cargo/bin`. Folder itu akan ditambahkan ke PATH dengan mengubah file `.profile` dan `.bashrc`, dua file pengaturan terminal di folder rumah. Bagian Current installation options menunjukkan pilihan bawaannya, yaitu channel stable dan profile default yang membawa rustfmt, clippy, dan dokumentasi offline.',
      ),
      p(
        'Untuk belajar, pilihan pertama sudah tepat. Tekan Enter tanpa mengetik apa pun, atau ketik 1 lalu Enter. Installer lalu mengunduh toolchain, dan lamanya tergantung koneksi internetmu. Menurut Rust Book, pemasangan yang berhasil ditutup dengan kalimat `Rust is installed now. Great!`. Pilihan 3 membatalkan pemasangan tanpa mengubah apa pun, dan itulah yang dipilih saat layar di atas direkam.',
      ),
      h3('Menyiapkan linker'),
      p(
        'Rust Book mengingatkan bahwa Rust membutuhkan linker, dan kemungkinan besar linker sudah ada di komputermu. Bila belum, pasang C compiler, karena linker ikut di dalamnya. Di macOS, jalankan perintah berikut lalu ikuti jendela yang muncul.',
      ),
      code('bash', `xcode-select --install`),
      p(
        'Di Linux, pasang GCC atau Clang sesuai panduan distribusimu. Rust Book mencontohkan paket `build-essential` untuk Ubuntu, yang dipasang dengan `sudo apt install build-essential`. Bagian Saat error-nya muncul di bawah memperlihatkan pesan yang tampil bila linker tidak ada, supaya kamu langsung mengenalinya.',
      ),

      h2('3. Windows'),
      p(
        'Di Windows, Rust Book mengarahkan ke halaman `rust-lang.org/tools/install`. Halaman itu menyediakan file `rustup-init.exe` dalam tiga pilihan, yaitu 32-bit, x64, dan ARM64. Hampir semua laptop Windows saat ini memakai x64. Unduh file itu, jalankan, lalu ikuti petunjuk di layar. Isinya mirip dengan layar installer Linux di atas, hanya alamat foldernya berbentuk `C:\\Users\\dimas\\.cargo\\bin`.',
      ),
      p(
        'Ada satu perbedaan penting. Di Windows, linker dan library yang dibutuhkan Rust datang dari Visual Studio buatan Microsoft. Dokumentasi rustup menjelaskan bahwa bila Visual Studio belum terpasang, `rustup-init.exe` akan menawarkan memasangnya secara otomatis. Yang dipasang adalah Visual Studio Community, yang gratis untuk perorangan, pendidikan, dan proyek open source, tetapi tidak untuk semua jenis pemakaian perusahaan. Bila kamu memasang di komputer kantor, tanyakan dulu edisi yang boleh dipakai.',
      ),
      callout(
        'info',
        'Langkah Windows dan macOS diambil dari dokumentasi',
        'Materi ini ditulis di Linux, sehingga installer Windows dan macOS tidak dijalankan di sini. Langkahnya diambil dari Rust Book, halaman pemasangan rust-lang.org, dan dokumentasi rustup. Begitu Rust terpasang, perintah `rustc`, `cargo`, dan `rustup` bekerja sama di ketiga sistem operasi. Mulai sub-bab 1.4, Rust Book sendiri berhenti membedakan langkah per sistem operasi karena perintah Cargo selalu sama.',
      ),

      h2('4. Pastikan terminal memanggil Rust yang benar'),
      p(
        'Setelah pemasangan selesai, tutup terminal lalu buka yang baru. Terminal lama masih memakai PATH sebelum diubah installer, sehingga belum mengenal `rustc`. Di terminal baru, periksa ketiga alat sekaligus.',
      ),
      code(
        'text',
        `
        $ rustc --version
        rustc 1.100.1 (20ddd0171 2026-11-25)
        $ cargo --version
        cargo 1.100.1 (3acc79c0c 2026-11-05)
        $ rustup --version
        rustup 1.29.3 (edbc831ce 2026-11-02)
        info: This is the version for the rustup toolchain manager, not the rustc compiler.
        info: the currently active \`rustc\` version is \`rustc 1.100.1 (20ddd0171 2026-11-25)\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Rust Book menyebut format jawaban `rustc --version` sebagai nomor versi, kode perubahan, lalu tanggalnya. Perhatikan bahwa Cargo memakai nomor versi yang sama dengan compiler, 1.100.1, karena keduanya dirilis bersama. Rustup punya nomor sendiri, 1.29.3, dan ia sengaja mengingatkan hal itu di baris `info` pertama supaya kamu tidak tertukar. Baris `info` kedua menyebut versi compiler yang sedang aktif.',
      ),
      p(
        'Perintah `which` memperlihatkan file mana yang dipanggil terminal untuk setiap nama perintah. Di Windows padanannya `where`.',
      ),
      code(
        'text',
        `
        $ which rustc cargo rustup
        /home/dimas/.cargo/bin/rustc
        /home/dimas/.cargo/bin/cargo
        /home/dimas/.cargo/bin/rustup
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ketiganya berada di `~/.cargo/bin`, persis folder yang disebut layar installer. Ini penting bila komputermu pernah memasang Rust lewat cara lain, misalnya paket bawaan distribusi Linux. Bila `which rustc` menunjuk ke `/usr/bin/rustc`, terminal memanggil Rust lama dari paket sistem, bukan dari rustup. Dokumentasi rustup menyebut folder `~/.cargo/bin` harus ada di PATH, dan bila Rust tetap tidak dikenali, Rust Book menyarankan memeriksa isi PATH dengan `echo $PATH`.',
      ),

      h2('5. rustup dalam pemakaian sehari-hari'),
      p(
        'Setelah pemasangan, kamu akan jarang memikirkan rustup, kecuali untuk empat keperluan. Yang pertama, melihat toolchain apa yang terpasang dan mana yang aktif.',
      ),
      code(
        'text',
        `
        $ rustup show
        Default host: x86_64-unknown-linux-gnu
        rustup home:  /home/dimas/.rustup

        installed toolchains
        --------------------
        stable-x86_64-unknown-linux-gnu (active, default)

        active toolchain
        ----------------
        name: stable-x86_64-unknown-linux-gnu
        active because: it's the default toolchain
        installed targets:
          x86_64-unknown-linux-gnu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `Default host` adalah host tuple komputer ini. Bagian installed toolchains hanya berisi satu toolchain, stable untuk Linux 64-bit, dan tulisan dalam kurung berarti toolchain itu sedang aktif sekaligus menjadi bawaan. Baris `active because` menjelaskan alasannya, yaitu karena ia toolchain bawaan. Di project lanjutan, sebuah folder bisa memilih toolchain lain, dan baris ini akan menyebut alasan yang berbeda.',
      ),
      p(
        'Keperluan kedua adalah memperbarui. Perintah `rustup update` memeriksa versi stable terbaru di internet, lalu mengunduhnya bila ada. Karena Rust merilis versi baru setiap enam minggu, perintah ini akan kamu jalankan beberapa kali setahun. Ingat bahwa jalur ini direkam dengan 1.100.1. Sesudah memperbarui, kodenya tetap berjalan, tetapi pesan error bisa sedikit berbeda.',
      ),
      p(
        'Keperluan ketiga adalah membaca dokumentasi tanpa internet. Rust Book menyebut `rustup doc` membuka salinan dokumentasi lokal di browser, termasuk Rust Book sendiri dan dokumentasi standard library. Keperluan keempat adalah menghapus semuanya dengan `rustup self uninstall`, yang menurut layar installer juga mengembalikan perubahan PATH.',
      ),
      table(
        ['Perintah', 'Gunanya', 'Butuh internet'],
        [
          ['`rustc --version`', 'Melihat versi compiler yang aktif', 'Tidak'],
          ['`rustup show`', 'Melihat toolchain yang terpasang dan yang aktif', 'Tidak'],
          ['`rustup update`', 'Memperbarui ke versi stable terbaru', 'Ya'],
          ['`rustup doc`', 'Membuka dokumentasi offline di browser', 'Tidak'],
          ['`rustup self uninstall`', 'Menghapus Rust dan rustup sepenuhnya', 'Tidak'],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Jalankan `rustc --version` dengan tambahan `--verbose`, yang meminta keterangan lebih lengkap. Sebelum melihat jawabannya, tebak baris mana yang berisi host tuple komputermu.',
      ),
      code(
        'text',
        `
        $ rustc --version --verbose
        rustc 1.100.1 (20ddd0171 2026-11-25)
        binary: rustc
        commit-hash: 20ddd01716a87c0fcf06ae4752d85a4abc15bcdf
        commit-date: 2026-11-25
        host: x86_64-unknown-linux-gnu
        release: 1.100.1
        LLVM version: 23.1.5
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Host tuple ada di baris `host`, sama dengan `Default host` di `rustup show`. Baris `commit-hash` adalah versi panjang dari kode `20ddd0171` yang kamu lihat di bagian 4. Baris terakhir menyebut LLVM, yaitu proyek lain yang dipakai `rustc` di tahap akhir compile untuk menghasilkan kode mesin. Di laptop Windows atau Mac, baris `host` akan berbeda, dan itu wajar.',
      ),

      h2('Rangkuman'),
      ul(
        'rustup adalah cara resmi memasang dan mengatur Rust. Di Linux dan macOS lewat perintah `curl` dari rust-lang.org, di Windows lewat `rustup-init.exe`.',
        'Installer meletakkan `rustc`, `cargo`, dan `rustup` di `~/.cargo/bin` lalu menambahkannya ke PATH, sehingga terminal harus dibuka ulang sesudahnya.',
        'Rust membutuhkan linker. Di Linux pasang C compiler seperti paket `build-essential`, di macOS jalankan `xcode-select --install`, dan di Windows pakai Visual Studio yang ditawarkan installer.',
        'Pastikan dengan `rustc --version` dan `which rustc` bahwa yang terpanggil adalah Rust dari rustup.',
        '`rustup show` menampilkan toolchain aktif, `rustup update` memperbarui ke stable terbaru, dan `rustup doc` membuka dokumentasi offline.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin memastikan komputer kasir di kedai siap dipakai Dimas, tanpa harus memahami Rust. Dimas menulis catatan tiga perintah yang cukup dijalankan siapa pun, lalu membandingkan hasilnya dengan laptopnya sendiri.',
      ),
      code(
        'text',
        `
        $ rustc --version
        rustc 1.100.1 (20ddd0171 2026-11-25)
        $ which rustc cargo
        /home/dimas/.cargo/bin/rustc
        /home/dimas/.cargo/bin/cargo
        $ rustup toolchain list
        stable-x86_64-unknown-linux-gnu (active, default)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Perintah pertama memastikan versinya sama dengan laptop Dimas. Perintah kedua memastikan `rustc` dan `cargo` berasal dari rustup, bukan sisa pemasangan lama. Perintah ketiga, `rustup toolchain list`, adalah versi ringkas dari `rustup show` yang hanya menyebut toolchain terpasang. Di laptop Windows Dimas, baris terakhir berbunyi `stable-x86_64-pc-windows-msvc`. Bagian channel-nya sama, stable, sedangkan host tuple-nya berbeda karena memang sistem operasinya berbeda. Yang harus sama di kedua komputer adalah nomor versi dari perintah pertama.',
      ),
      p(
        'Catatan seperti ini berguna saat ada yang berkata kodenya jalan di satu komputer tetapi tidak di komputer lain. Langkah pertama memeriksa masalah seperti itu adalah membandingkan versi, bukan membaca kode. Bila versinya berbeda, `rustup update` di kedua komputer menyamakannya ke stable terbaru.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error yang paling sering setelah pemasangan di Linux adalah linker yang tidak ada. Pemasangan rustup sendiri berhasil, `rustc --version` menjawab dengan benar, tetapi compile program pertama gagal.',
      ),
      code(
        'text',
        `
        $ rustc struk.rs
        error: linker \`cc\` not found
          |
          = note: No such file or directory (os error 2)

        error: aborting due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1 di komputer tanpa C compiler.' },
      ),
      p(
        'Kata `cc` adalah nama perintah bawaan untuk C compiler di Linux, dan `rustc` memanggilnya sebagai linker. Baris `note` berisi pesan dari sistem operasi, No such file or directory, artinya file `cc` tidak ditemukan di PATH. Source code-mu tidak salah sama sekali, karena error ini muncul sesudah pemeriksaan kode selesai, tepat saat hasilnya akan digabungkan menjadi executable. Perbaikannya memasang C compiler, misalnya `sudo apt install build-essential` di Ubuntu, lalu menjalankan `rustc` lagi.',
      ),
      p(
        'Error kedua adalah `command not found` di terminal yang dibuka sebelum pemasangan, seperti contoh di bagian 1. Pesannya sama persis dengan saat Rust belum terpasang, sehingga banyak pemula mengira pemasangannya gagal lalu mengulanginya. Padahal Rust sudah ada di `~/.cargo/bin`, hanya PATH di terminal lama belum diperbarui. Tutup terminal itu dan buka yang baru.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`error: linker` `cc` `not found`',
            'C compiler, yang membawa linker, belum terpasang',
            'Pasang `build-essential` di Ubuntu, atau `xcode-select --install` di macOS',
          ],
          [
            '`bash: rustc: command not found` setelah pemasangan',
            'Terminal dibuka sebelum installer mengubah PATH',
            'Tutup terminal lalu buka yang baru',
          ],
          [
            '`rustc --version` menjawab versi lama',
            'Terminal memanggil Rust dari paket sistem, bukan dari rustup',
            'Periksa `which rustc`, lalu hapus paket lama atau pastikan `~/.cargo/bin` di depan PATH',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memasang Rust dari paket bawaan distribusi Linux',
            'Cara itu biasa dipakai untuk program lain',
            'Versinya sering tertinggal jauh dan tidak bisa diperbarui dengan `rustup update`',
          ],
          [
            'Mengulang pemasangan karena `rustc` belum dikenali',
            'Pesannya sama dengan sebelum memasang',
            'Pemasangan sudah berhasil, hanya terminalnya perlu dibuka ulang',
          ],
          [
            'Menyalin perintah `curl` dari situs selain rust-lang.org',
            'Perintahnya tampak sama',
            'Skrip pemasang dijalankan dengan hakmu, sehingga alamat unduhan yang salah bisa menjalankan apa saja',
          ],
          [
            'Mengira Cargo perlu dipasang terpisah',
            'Di bahasa lain, alat pengelola package dipasang sendiri',
            'rustup memasang `rustc` dan `cargo` sekaligus, dengan nomor versi yang sama',
          ],
        ],
      ),
      p(
        'Baris ketiga paling berbahaya, walaupun paling jarang dibicarakan. Perintah `curl` yang diteruskan ke `sh` menjalankan apa pun yang diunduh, dengan hak yang sama seperti kamu. Itu sebabnya perintah resmi memaksa koneksi aman dengan `--proto` dan `--tlsv1.2`, dan itu sebabnya alamatnya harus persis `https://sh.rustup.rs`. Salin perintah hanya dari halaman rust-lang.org atau Rust Book, jangan dari komentar forum atau video.',
      ),
      callout(
        'warning',
        'Installer rustup tidak perlu sudo',
        'Layar installer di bagian 2 menunjukkan bahwa semua file disimpan di folder rumahmu sendiri, `~/.rustup` dan `~/.cargo`, sehingga perintah `curl` di atas dijalankan sebagai pengguna biasa tanpa `sudo`. Hak administrator hanya dibutuhkan untuk memasang C compiler lewat package manager sistem, seperti `sudo apt install build-essential`.',
      ),

      references(
        {
          label: 'Installation',
          href: 'https://doc.rust-lang.org/stable/book/ch01-01-installation.html',
          source: 'The Rust Programming Language',
          note: 'Pemasangan lewat rustup, linker, pemeriksaan versi, rustup update dan rustup doc',
        },
        {
          label: 'Install Rust',
          href: 'https://rust-lang.org/tools/install/',
          source: 'rust-lang.org',
          note: 'Perintah curl resmi dan unduhan rustup-init.exe untuk Windows',
        },
        {
          label: 'Installation',
          href: 'https://rust-lang.github.io/rustup/installation/index.html',
          source: 'The rustup book',
          note: 'Folder `~/.cargo/bin`, PATH, dan `rustup self uninstall`',
        },
        {
          label: 'MSVC prerequisites',
          href: 'https://rust-lang.github.io/rustup/installation/windows-msvc.html',
          source: 'The rustup book',
          note: 'Visual Studio sebagai linker di Windows dan lisensinya',
        },
        {
          label: 'Profiles',
          href: 'https://rust-lang.github.io/rustup/concepts/profiles.html',
          source: 'The rustup book',
          note: 'Component yang dibawa profile minimal dan default',
        },
      ),
    ],
  ),
  written(
    'program-pertama',
    'Program Pertama dengan rustc',
    14,
    'Menyiapkan folder kerja, menulis main.rs, meng-compile dengan rustc lalu menjalankan hasilnya, membedah fn main, kurung kurawal, macro println! dan titik koma, mencetak struk dengan print! dan println!, lalu merapikan kode dengan rustfmt.',
    [
      p(
        'Setiap pagi sebelum kedai buka, Dimas menulis papan menu dengan kapur. Bu Rina ingin papan itu juga muncul di layar komputer kasir, berisi nama kedai, garis pemisah, dan harga tiga menu andalan. Pekerjaannya kecil, tetapi cocok sebagai program pertama. Hasilnya bisa dicek dengan mata, dan setiap barisnya mengenalkan satu bagian Rust.',
      ),
      p(
        'Sub-bab ini mengikuti bab Hello, World! di Rust Book, tetapi dengan isi Kopi Pagi. Kamu akan menulis satu file, meng-compile-nya langsung dengan `rustc`, lalu membedah setiap tanda di dalamnya. Mulai sub-bab 1.4 kamu akan memakai Cargo, tetapi memahami `rustc` lebih dulu membuat pekerjaan Cargo tidak terasa seperti sulap.',
      ),

      terms(
        {
          term: 'fungsi (function)',
          meaning:
            'Sekumpulan baris kode yang diberi nama dan dikerjakan bersama saat nama itu dipanggil. Di Rust, fungsi dibuat dengan kata kunci `fn`, singkatan dari function. Program di sub-bab ini hanya punya satu fungsi, `main`, dan Bab 3 mengajarkan cara membuat fungsi sendiri seperti `hitung_total`.',
        },
        {
          term: '`main`',
          meaning:
            'Nama fungsi istimewa yang selalu dijalankan pertama kali di setiap program Rust yang bisa dieksekusi. Rust Book menyebutnya kode pertama yang berjalan. Namanya harus persis `main` dengan huruf kecil. Bila tidak ada, compiler menolak dengan error `E0601`, seperti yang terlihat di bagian error sub-bab ini.',
        },
        {
          term: 'kurung kurawal',
          meaning:
            'Tanda pembuka dan penutup berbentuk kurung keriting yang membungkus isi fungsi. Rust Book menyebut Rust mewajibkan tanda ini di sekeliling isi setiap fungsi. Kebiasaan yang dianjurkan adalah menaruh kurung pembuka di baris yang sama dengan `fn main()`, dipisah satu spasi.',
        },
        {
          term: 'macro',
          meaning:
            'Kode yang menghasilkan kode lain sebelum di-compile, dibaca "mak-ro". Ciri yang paling mudah dikenali adalah tanda seru di ujung namanya, misalnya `println!`. Rust Book menjelaskan bahwa tanda seru berarti kamu memanggil macro, bukan fungsi biasa, dan macro tidak selalu mengikuti aturan yang sama dengan fungsi. Cara membuat macro sendiri baru dibahas jauh di Rust Mahir.',
        },
        {
          term: '`println!`',
          meaning:
            'Macro yang mencetak teks ke terminal lalu pindah ke baris baru. Namanya gabungan print dan line, dibaca "print-lain". Kurung kurawal kosong di dalam teksnya diganti nilai sesudah koma, dan kurung kurawal berisi nama diganti isi nama itu, misalnya `println!("Total: {total}")`.',
        },
        {
          term: '`print!`',
          meaning:
            'Saudara `println!` yang mencetak teks tanpa pindah baris. Dua `print!` berturut-turut menghasilkan tulisan yang menyambung di satu baris. Dipakai saat sebuah baris dirakit sedikit demi sedikit, lalu ditutup dengan `println!()` kosong.',
        },
        {
          term: 'string literal',
          meaning:
            'Teks yang ditulis langsung di dalam kode di antara dua tanda kutip ganda, misalnya `"Kopi Pagi"`. Rust Book menyebut teks seperti ini string. Tanda kutip tunggal di Rust punya arti lain, yaitu satu huruf saja, sehingga teks harus selalu memakai kutip ganda.',
        },
        {
          term: 'titik koma',
          meaning:
            'Tanda di akhir hampir setiap baris kode Rust. Rust Book menjelaskan bahwa titik koma menandai satu ekspresi selesai dan yang berikutnya siap dimulai. Lupa menulisnya adalah salah satu error paling sering, dan sub-bab 1.5 menunjukkan pesannya.',
        },
        {
          term: 'rustfmt',
          meaning:
            'Alat resmi yang merapikan tata letak kode Rust secara otomatis, dibaca "rast-format". Rust Book menyebut alat ini ikut terpasang bersama Rust. Perintah `rustfmt main.rs` mengubah isi file itu langsung, mengatur spasi, baris baru, dan indentasi empat spasi.',
        },
      ),

      h2('1. Menyiapkan folder kerja'),
      p(
        'Rust tidak peduli di mana kodemu disimpan. Rust Book menyarankan satu folder khusus untuk semua latihan, dan jalur ini memakai folder `belajar-rust` di folder rumah. Buat folder itu sekali saja dengan `mkdir ~/belajar-rust`, lalu masuk ke dalamnya dengan `cd ~/belajar-rust`. Di dalamnya, setiap latihan mendapat folder sendiri.',
      ),
      code(
        'text',
        `
        $ pwd
        /home/dimas/belajar-rust
        $ mkdir struk_kopi
        $ cd struk_kopi
        $ pwd
        /home/dimas/belajar-rust/struk_kopi
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Perintah `pwd`, singkatan dari print working directory, menunjukkan folder tempat terminal sedang berada. Perintah `mkdir` membuat folder baru, dan `cd` masuk ke dalamnya. Nama `struk_kopi` memakai garis bawah, bukan spasi, karena Rust Book menganjurkan garis bawah untuk memisahkan kata di nama file dan folder Rust. Di Windows, perintah `mkdir` dan `cd` bekerja sama di PowerShell, sedangkan `pwd` bisa diganti dengan melihat alamat folder di awal prompt.',
      ),

      h2('2. File pertama'),
      p(
        'Buat file baru bernama `main.rs` di folder `struk_kopi` dengan editor teks apa pun. Akhiran `.rs` wajib, karena dengan akhiran itulah file dikenali sebagai source code Rust. Isinya program Hello, World! dari Rust Book, persis seperti di bawah.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!("Hello, world!");
        }
        `,
        { filename: 'main.rs' },
      ),
      code(
        'text',
        `
        $ rustc main.rs
        $ ls
        main  main.rs
        $ ./main
        Hello, world!
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tiga perintah, tiga langkah. `rustc main.rs` meng-compile, dan diamnya perintah itu berarti berhasil. `ls` memperlihatkan file baru bernama `main`, executable hasil compile. `./main` menjalankannya. Tanda titik dan garis miring di depan nama memberi tahu terminal bahwa file itu ada di folder yang sedang dibuka. Tanpa awalan itu, terminal hanya mencari di folder-folder PATH dan tidak akan menemukannya.',
      ),
      p(
        'Di Windows ada sedikit perbedaan yang dijelaskan Rust Book. Executable-nya bernama `main.exe`, dan di sebelahnya muncul file `main.pdb` berisi informasi untuk debugging. Program dijalankan dengan `.\\main`, memakai garis miring terbalik.',
      ),

      h2('3. Membedah setiap tanda'),
      p(
        'Program tiga baris tadi memuat hampir semua bentuk yang akan kamu temui di setiap program Rust. Baca baris pertama, `fn main() {`. Kata `fn` mengumumkan bahwa sebuah fungsi akan dibuat. Nama fungsinya `main`. Sepasang kurung kosong sesudahnya berarti fungsi ini tidak menerima masukan apa pun. Kurung kurawal pembuka menandai awal isi fungsi, dan kurung kurawal penutup di baris ketiga menandai akhirnya. Semua yang ada di antara keduanya adalah isi fungsi `main`.',
      ),
      p(
        'Baris kedua, `println!("Hello, world!");`, dimulai dengan empat spasi. Spasi itu disebut indentasi. Compiler Rust sebenarnya tidak mewajibkannya, tidak seperti Python, tetapi gaya baku Rust memakai empat spasi supaya isi sebuah blok terlihat jelas berada di dalamnya. Bagian 5 menunjukkan cara membiarkan alat yang mengurusnya.',
      ),
      p(
        'Rust Book menyebut tiga hal penting di baris kedua. Pertama, `println!` adalah macro, ditandai tanda seru. Kedua, `"Hello, world!"` adalah string, yaitu teks yang diberikan ke `println!` untuk dicetak. Ketiga, baris itu diakhiri titik koma, tanda bahwa satu langkah selesai. Bayangkan titik koma seperti titik di akhir kalimat. Tanpa titik, pembaca tidak tahu di mana satu kalimat berakhir dan kalimat berikutnya dimulai. Perumpamaan ini berhenti di situ, karena di Bab 3 kamu akan bertemu baris Rust yang sengaja ditulis tanpa titik koma dan artinya berubah.',
      ),

      h2('4. Mencetak papan menu'),
      p(
        'Sekarang ganti isi `main.rs` dengan papan menu Kopi Pagi. Program ini memakai beberapa `println!`, satu baris kosong, dan nilai yang disisipkan ke dalam teks.',
      ),
      code(
        'rust',
        `
        fn main() {
            let kopi_susu = 18000;
            println!("KOPI PAGI");
            println!("Menu hari ini");
            println!();
            println!("Kopi susu   {kopi_susu}");
            println!("Latte       {}", 22000);
            print!("Croissant   ");
            println!("{}", 20000);
        }
        `,
        { filename: 'main.rs' },
      ),
      code(
        'text',
        `
        $ rustc main.rs
        $ ./main
        KOPI PAGI
        Menu hari ini

        Kopi susu   18000
        Latte       22000
        Croissant   20000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris-baris dikerjakan dari atas ke bawah, persis urutan munculnya di layar. Baris `let kopi_susu = 18000;` menyimpan angka dengan nama `kopi_susu`, dan Bab 2 membahas `let` tuntas. `println!()` tanpa isi mencetak baris kosong. Di baris Kopi susu, kurung kurawal berisi nama, `{kopi_susu}`, diganti isi nama itu. Di baris Latte, kurung kurawal kosong diganti nilai pertama sesudah koma, yaitu 22000. Kedua bentuk itu sah, dan yang berisi nama biasanya lebih mudah dibaca.',
      ),
      p(
        'Baris Croissant dirakit dalam dua langkah. `print!` mencetak nama menu tanpa pindah baris, lalu `println!` menyambung harganya di baris yang sama dan baru pindah baris. Spasi di dalam teks ikut tercetak, sehingga harga ketiga menu sejajar. Di Bab 2 kamu akan belajar cara meratakan kolom dengan lebar tetap tanpa menghitung spasi sendiri.',
      ),

      h2('5. Merapikan kode dengan rustfmt'),
      p(
        'Compiler menerima kode yang tata letaknya berantakan, selama tata bahasanya benar. File di bawah ini menjejalkan dua perintah dalam satu baris dan indentasinya tidak beraturan.',
      ),
      code(
        'rust',
        `
        fn main(){
        let harga=18000;let jumlah=3;
                println!("Total: {}",harga*jumlah);}
        `,
        { filename: 'berantakan.rs' },
      ),
      code(
        'text',
        `
        $ rustfmt berantakan.rs
        $ cat berantakan.rs
        fn main() {
            let harga = 18000;
            let jumlah = 3;
            println!("Total: {}", harga * jumlah);
        }
        $ rustc berantakan.rs
        $ ./berantakan
        Total: 54000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Perintah `rustfmt` tidak mencetak apa pun. Ia langsung menulis ulang isi file, dan `cat` memperlihatkan hasilnya. Setiap perintah mendapat baris sendiri, ada spasi di sekitar tanda sama dengan dan tanda bintang, dan isi fungsi menjorok empat spasi. Hasil hitungnya tetap 54000, karena rustfmt hanya mengubah tampilan, tidak pernah mengubah arti kode. Rust Book menganjurkan rustfmt bila kamu ingin gaya yang seragam di semua project Rust, dan banyak editor bisa diatur untuk menjalankannya setiap kali file disimpan.',
      ),
      callout(
        'warning',
        'rustfmt mengubah file secara langsung',
        'Karena isi file ditulis ulang tanpa konfirmasi, simpan dulu perubahanmu di editor sebelum menjalankan `rustfmt`. Bila editor masih membuka versi lama yang belum disimpan, menyimpannya nanti akan menimpa hasil rustfmt.',
      ),

      h2('Coba sendiri'),
      p(
        'Tambahkan menu Teh tarik seharga 15.000 di bawah Croissant, dengan cara yang sama seperti baris Kopi susu, yaitu lewat nama. Lalu tambahkan baris kosong dan tulisan `Selamat menikmati` di paling bawah. Tebak dulu tampilannya sebelum menjalankan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let kopi_susu = 18000;
            let teh_tarik = 15000;
            println!("KOPI PAGI");
            println!("Menu hari ini");
            println!();
            println!("Kopi susu   {kopi_susu}");
            println!("Latte       {}", 22000);
            print!("Croissant   ");
            println!("{}", 20000);
            println!("Teh tarik   {teh_tarik}");
            println!();
            println!("Selamat menikmati");
        }
        `,
        { filename: 'main.rs' },
      ),
      code(
        'text',
        `
        $ rustc main.rs
        $ ./main
        KOPI PAGI
        Menu hari ini

        Kopi susu   18000
        Latte       22000
        Croissant   20000
        Teh tarik   15000

        Selamat menikmati
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Nama `teh_tarik` dibuat di bagian atas bersama `kopi_susu`, supaya semua harga terkumpul di satu tempat. Itu bukan aturan Rust, hanya kebiasaan yang memudahkan saat harga berubah. Jumlah spasi sesudah Teh tarik dibuat sama dengan baris lain supaya harganya sejajar.',
      ),

      h2('Rangkuman'),
      ul(
        'File source code Rust berakhiran `.rs`. `rustc main.rs` meng-compile, lalu `./main` menjalankan hasilnya, atau `.\\main` di Windows.',
        'Setiap program dimulai dari fungsi `main`. `fn` membuat fungsi, kurung kosong berarti tanpa masukan, dan kurung kurawal membungkus isinya.',
        'Tanda seru menandakan macro. `println!` mencetak lalu pindah baris, `print!` mencetak tanpa pindah baris, dan kurung kurawal di dalam teks diganti nilai.',
        'Teks ditulis di antara kutip ganda, dan hampir setiap baris diakhiri titik koma.',
        '`rustfmt` merapikan tata letak kode secara otomatis tanpa mengubah artinya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kedai mendapat printer struk baru, dan Bu Rina ingin melihat contoh struk sebelum printer dipasang. Dimas menulis program yang mencetak struk satu pesanan ke layar, dengan baris menu yang dirakit sedikit demi sedikit seperti printer mencetak kolom demi kolom.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga_latte = 22000;
            let jumlah_latte = 2;
            let croissant = 20000;
            let total = harga_latte * jumlah_latte + croissant;

            println!("KOPI PAGI");
            println!("Jl. Pajajaran, Bogor");
            println!("------------------------");
            print!("Latte x{jumlah_latte}");
            println!("       {}", harga_latte * jumlah_latte);
            println!("Croissant x1    {croissant}");
            println!("------------------------");
            println!("TOTAL           {total}");
            println!();
            println!("Terima kasih");
        }
        `,
        { filename: 'struk.rs' },
      ),
      code(
        'text',
        `
        $ rustc struk.rs
        $ ./struk
        KOPI PAGI
        Jl. Pajajaran, Bogor
        ------------------------
        Latte x2       44000
        Croissant x1    20000
        ------------------------
        TOTAL           64000

        Terima kasih
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Programnya bekerja, tetapi perhatikan kolom harga. Angka 44000 bergeser satu kolom ke kiri dibanding 20000 dan 64000, karena teks `Latte x2` dan spasi sesudahnya tidak sama panjang dengan `Croissant x1` dan spasinya. Menghitung spasi dengan tangan selalu rapuh. Begitu jumlah Latte menjadi 10, kolomnya bergeser lagi. Bab 2 menunjukkan cara meminta `println!` meratakan angka ke lebar tetap, dan struk ini akan diperbaiki di sana.',
      ),
      p(
        'Hal lain yang patut dicatat adalah baris kosong di tengah kode, sesudah baris `let total`. Baris kosong tidak berpengaruh pada program, tetapi memisahkan bagian menghitung dari bagian mencetak, sehingga orang lain lebih cepat paham alurnya. rustfmt membiarkan baris kosong seperti ini tetap ada.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama terjadi saat `rustc` dijalankan dari folder yang salah. Dimas menulis `struk.rs` di folder `struk_kopi`, lalu tanpa sadar keluar ke folder `belajar-rust` dengan `cd ..`, yaitu perintah untuk naik satu folder.',
      ),
      code(
        'text',
        `
        $ cd ..
        $ rustc struk.rs
        error: couldn't find file \`struk.rs\`

        error: aborting due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya pendek dan jujur. `rustc` hanya mencari di folder tempat terminal berada, dan di sana tidak ada `struk.rs`. Periksa dengan `pwd` dan `ls`, lalu pindah dengan `cd struk_kopi` sebelum mengulang. Pesan ini sering membuat pemula mengira file-nya hilang, padahal file-nya aman di folder lain.',
      ),
      p(
        'Error kedua datang dari kebiasaan menulis nama dengan huruf besar. Dimas memberi nama file `Main.rs` dan nama fungsinya `Main`.',
      ),
      code(
        'rust',
        `
        fn Main() {
            println!("Kopi Pagi");
        }
        `,
        { filename: 'Main.rs' },
      ),
      code(
        'text',
        `
        $ rustc Main.rs
        error[E0601]: \`main\` function not found in crate \`Main\`
         --> Main.rs:3:2
          |
        3 | }
          |  ^ consider adding a \`main\` function to \`Main.rs\`

        error: aborting due to 1 previous error

        For more information about this error, try \`rustc --explain E0601\`.
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler membaca seluruh file dan tidak menemukan fungsi bernama `main` dengan huruf kecil. Fungsi `Main` dianggap fungsi biasa yang kebetulan bernama mirip. Karena itu ia menunjuk ke akhir file, baris 3 kolom 2, tepat sesudah kurung kurawal terakhir, tempat yang menurutnya cocok untuk menambahkan `main`. Kata crate di pesan itu berarti satu satuan program yang di-compile sekaligus, dan namanya diambil dari nama file. Sub-bab 1.4 membahas crate lebih jauh. Nama file `Main.rs` sendiri tidak salah, tetapi Rust Book menganjurkan huruf kecil dan garis bawah, sehingga `main.rs` lebih tepat.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`error: couldn't find file` `struk.rs`",
            'Terminal berada di folder lain',
            'Periksa `pwd` dan `ls`, lalu `cd` ke folder yang benar',
          ],
          [
            '`error[E0601]:` `main` `function not found`',
            'Tidak ada fungsi bernama persis `main`, misalnya tertulis `Main`',
            'Tulis `fn main()` dengan huruf kecil',
          ],
          [
            '`unterminated character literal`',
            'Teks ditulis dengan kutip tunggal',
            'Pakai kutip ganda, `"Kopi Pagi"`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengetik `main` tanpa `./` untuk menjalankan program',
            'Perintah lain seperti `rustc` dipanggil tanpa awalan',
            'Terminal hanya mencari di PATH. Program di folder sekarang harus dipanggil dengan `./main`',
          ],
          [
            'Menulis teks dengan kutip tunggal',
            'Di Python dan JavaScript kutip tunggal dan ganda sama saja',
            'Di Rust kutip tunggal hanya untuk satu huruf, sehingga teks ditolak',
          ],
          [
            'Menghapus indentasi karena compiler tidak protes',
            'Program tetap berjalan',
            'Kode jadi sulit dibaca orang lain. Biarkan `rustfmt` mengaturnya',
          ],
          [
            'Mengira `print!` dan `println!` sama',
            'Keduanya mencetak teks yang sama',
            '`print!` tidak pindah baris, sehingga cetakan berikutnya menyambung di baris yang sama',
          ],
        ],
      ),
      p(
        'Baris kedua paling sering menjebak orang yang sudah mengenal bahasa lain. Di banyak bahasa, kutip tunggal dan ganda bisa dipakai bergantian. Rust membedakannya dengan tegas. Kutip ganda untuk teks berapa pun panjangnya, kutip tunggal untuk tepat satu karakter, dan Bab 2 membahas tipe karakter itu. Untungnya compiler mengenali kesalahan ini dan menyarankan kutip ganda di pesannya, seperti yang akan kamu lihat di sub-bab 1.5.',
      ),
      callout(
        'tip',
        'Satu folder untuk satu latihan',
        'Membuat folder baru untuk setiap latihan, seperti `struk_kopi`, mencegah executable dan file dari latihan berbeda saling bercampur. Kebiasaan ini juga menyiapkanmu untuk Cargo di sub-bab berikutnya, yang memang membuat satu folder untuk setiap project.',
      ),

      references(
        {
          label: 'Hello, World!',
          href: 'https://doc.rust-lang.org/stable/book/ch01-02-hello-world.html',
          source: 'The Rust Programming Language',
          note: 'Folder project, anatomi fn main, macro println!, titik koma, dan compile dengan rustc',
        },
        {
          label: 'std::println',
          href: 'https://doc.rust-lang.org/std/macro.println.html',
          source: 'Rust Standard Library',
        },
        {
          label: 'std::print',
          href: 'https://doc.rust-lang.org/std/macro.print.html',
          source: 'Rust Standard Library',
        },
        {
          label: 'Appendix D: Useful Development Tools',
          href: 'https://doc.rust-lang.org/stable/book/appendix-04-useful-development-tools.html',
          source: 'The Rust Programming Language',
          note: 'rustfmt untuk merapikan kode',
        },
        {
          label: 'E0601',
          href: 'https://doc.rust-lang.org/error_codes/E0601.html',
          source: 'Rust Compiler Error Index',
        },
      ),
    ],
  ),
  written(
    'cargo',
    'Cargo dan Project Pertama',
    16,
    'Membuat project dengan cargo new, membaca Cargo.toml dan susunan foldernya, membangun dengan cargo build, menjalankan dengan cargo run, memeriksa cepat dengan cargo check, membuat versi rilis dengan cargo build --release, dan mengubah folder rustc lama menjadi project Cargo.',
    [
      p(
        'Seminggu memakai `rustc`, Dimas mulai kerepotan. Folder latihannya penuh file executable, ia dua kali lupa meng-compile ulang sehingga perubahannya seolah tidak berpengaruh, dan ia mendengar program kasir sungguhan nanti butuh kode buatan orang lain, misalnya untuk membaca printer struk. Mengurus semua itu dengan `rustc` saja akan makin rumit setiap minggu.',
      ),
      p(
        'Rust Book menjawab kerepotan ini dengan Cargo, dan menyebut sebagian besar developer Rust memakainya untuk mengurus project mereka. Cargo ikut terpasang bersama rustup, jadi kamu sudah memilikinya sejak sub-bab 1.2. Mulai sub-bab ini, semua program di jalur ini dibuat sebagai project Cargo.',
      ),

      terms(
        {
          term: 'Cargo',
          meaning:
            'Build system sekaligus package manager resmi Rust, dibaca "kar-go". Build system berarti ia mengurus proses compile, sehingga kamu tidak lagi memanggil `rustc` sendiri. Package manager berarti ia mengunduh dan membangun kode buatan orang lain yang dibutuhkan programmu. Perintahnya selalu diawali `cargo`, misalnya `cargo new` dan `cargo run`.',
        },
        {
          term: 'package',
          meaning:
            'Satu project Cargo, yaitu sebuah folder berisi `Cargo.toml` dan source code-nya. Perintah `cargo new kasir` membuat package bernama kasir. Pesan Cargo menyebutnya `binary (application) package`, artinya package yang menghasilkan program untuk dijalankan, bukan kode untuk dipakai program lain.',
        },
        {
          term: 'crate',
          meaning:
            'Satuan kode yang di-compile Rust sekaligus, dibaca "kreit" seperti kata Inggris untuk peti. Rust Book menyebut paket kode di dunia Rust sebagai crate. Program kasir adalah satu crate, dan kode buatan orang lain yang nanti kamu pakai juga berupa crate. Hubungan package dan crate dibahas rinci di Rust Menengah.',
        },
        {
          term: 'dependency',
          meaning:
            'Crate lain yang dibutuhkan programmu, dibaca "di-pen-den-si". Rust Book menyebut library yang dibutuhkan kodemu sebagai dependency. Daftarnya ditulis di bagian `[dependencies]` pada `Cargo.toml`, yang di project pertama ini masih kosong.',
        },
        {
          term: '`Cargo.toml`',
          meaning:
            "File pengaturan setiap project Cargo, berisi nama package, versinya, edition, dan daftar dependency. Formatnya TOML, singkatan dari Tom's Obvious, Minimal Language, yang menurut Rust Book adalah format pengaturan Cargo. File ini ditulis dan diubah oleh kamu.",
        },
        {
          term: '`Cargo.lock`',
          meaning:
            'File yang mencatat versi persis setiap dependency yang dipakai, dibuat otomatis saat `cargo build` pertama. Rust Book menegaskan kamu tidak perlu mengubahnya dengan tangan karena Cargo yang mengurusnya. Bedanya dengan `Cargo.toml`, file ini ditulis Cargo, bukan kamu.',
        },
        {
          term: 'folder `target`',
          meaning:
            'Tempat Cargo menyimpan semua hasil compile, terpisah dari source code. Executable versi debug ada di `target/debug`, dan versi rilis di `target/release`. Folder ini boleh dihapus kapan saja, karena Cargo akan membuatnya lagi saat build berikutnya.',
        },
        {
          term: 'profile (dev dan release)',
          meaning:
            'Kumpulan pengaturan compile. Profile `dev` dipakai `cargo build` dan `cargo run`, cepat di-compile tetapi programnya belum dioptimalkan. Profile `release` dipakai `cargo build --release`, lebih lama di-compile tetapi programnya berjalan lebih cepat. Namanya tampil di baris `Finished` setiap build.',
        },
      ),

      h2('1. Membuat project dengan cargo new'),
      p(
        'Kembali ke folder `belajar-rust`, lalu minta Cargo membuat project bernama kasir. Rust Book menjelaskan perintah ini membuat folder baru dengan nama yang sama, sekaligus file-file di dalamnya.',
      ),
      code(
        'text',
        `
        $ cargo new kasir
            Creating binary (application) \`kasir\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kasir
        $ ls -a
        .  ..  .git  .gitignore  Cargo.toml  src
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `Creating` melaporkan package yang dibuat. Baris `note` menunjuk halaman dokumentasi berisi semua pengaturan yang bisa ditulis di `Cargo.toml`, dan baris itu muncul di setiap `cargo new`, jadi bukan tanda ada masalah. Perintah `ls -a` menampilkan juga file tersembunyi yang namanya diawali titik. Ada folder `src` untuk source code, file `Cargo.toml`, dan dua hal untuk Git. Rust Book menjelaskan bahwa `cargo new` sekaligus menyiapkan repository Git baru, yaitu folder `.git`, beserta file `.gitignore`. Git adalah alat pencatat riwayat perubahan kode, dan kamu tidak perlu memakainya untuk mengikuti jalur ini.',
      ),
      code(
        'text',
        `
        $ cat .gitignore
        /target
        $ cat src/main.rs
        fn main() {
            println!("Hello, world!");
        }
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'File `.gitignore` hanya berisi satu baris, `/target`, artinya folder hasil compile tidak ikut dicatat Git. Itu masuk akal, karena isinya selalu bisa dibuat ulang dari source code. File `src/main.rs` sudah berisi program Hello, World! yang sama dengan yang kamu tulis sendiri di sub-bab 1.3. Rust Book menyebut Cargo mengharapkan semua source code berada di dalam folder `src`, sedangkan folder teratas project untuk hal lain seperti README dan file pengaturan.',
      ),

      h2('2. Membaca Cargo.toml'),
      code(
        'text',
        `
        $ cat Cargo.toml
        [package]
        name = "kasir"
        version = "0.1.0"
        edition = "2024"

        [dependencies]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris yang diapit kurung siku, seperti `[package]`, adalah judul bagian. Semua baris di bawahnya sampai judul berikutnya termasuk bagian itu. Bagian `[package]` berisi tiga hal yang dibutuhkan Cargo untuk meng-compile programmu. `name` adalah nama package, diambil dari nama folder. `version` adalah versi programmu sendiri, dimulai dari 0.1.0, dan tidak ada hubungannya dengan versi Rust. `edition` adalah edition Rust yang dipakai, dan inilah tempat angka 2024 dari sub-bab 1.1 muncul.',
      ),
      p(
        'Bagian `[dependencies]` masih kosong karena program kasir belum memakai crate orang lain. Rust Book mengingatkan bahwa bila baris `edition` tidak ada sama sekali, Rust memakai edition 2015 demi kecocokan dengan kode lama. Karena itu jangan menghapus baris tersebut, walaupun terlihat seperti hiasan.',
      ),

      h2('3. Membangun dengan cargo build'),
      p(
        'Dari dalam folder `kasir`, minta Cargo membangun project-nya. Kamu tidak perlu menyebut nama file, karena Cargo tahu di mana source code berada.',
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.12s
        $ ls
        Cargo.lock  Cargo.toml  src  target
        $ ./target/debug/kasir
        Hello, world!
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `Compiling` menyebut nama package, versinya, dan alamat foldernya. Baris `Finished` menyebut profile yang dipakai, yaitu `dev`, dengan dua keterangan dalam kurung siku. `unoptimized` berarti kode belum dioptimalkan supaya compile cepat, dan `debuginfo` berarti informasi untuk debugging ikut disimpan. Angka di ujung baris adalah lama compile. Angka itu berbeda setiap kali dijalankan dan di setiap komputer, jadi jangan heran bila milikmu lain.',
      ),
      p(
        'Executable tidak lagi muncul di samping source code, melainkan di `target/debug/kasir`. Di Windows alamatnya `.\\target\\debug\\kasir.exe`. Sebuah file baru juga muncul, `Cargo.lock`. Rust Book menjelaskan file ini mencatat versi persis setiap dependency. Project ini belum punya dependency, sehingga isinya masih sangat sedikit.',
      ),
      code(
        'text',
        `
        $ cat Cargo.lock
        # This file is automatically @generated by Cargo.
        # It is not intended for manual editing.
        version = 4

        [[package]]
        name = "kasir"
        version = "0.1.0"
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua baris pertama adalah komentar dari Cargo sendiri, yang menyatakan file ini dibuat otomatis dan tidak untuk diubah dengan tangan. Baris `version = 4` adalah versi format file ini, bukan versi programmu. Saat Rust Menengah menambahkan crate pertama, file ini akan bertambah panjang dan berisi versi persis crate tersebut.',
      ),

      h2('4. cargo run, membangun sekaligus menjalankan'),
      p(
        'Mengetik `cargo build` lalu alamat panjang `./target/debug/kasir` setiap kali terasa melelahkan. Rust Book menyebut sebagian besar developer memakai `cargo run`, yang membangun lalu langsung menjalankan.',
      ),
      code(
        'text',
        `
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/kasir\`
        Hello, world!
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kali ini tidak ada baris `Compiling`. Cargo melihat source code tidak berubah sejak build terakhir, jadi ia langsung menjalankan executable yang sudah ada. Baris `Running` menyebut file yang dijalankan, dan baris terakhir adalah keluaran programmu sendiri. Sekarang ubah isi `src/main.rs` menjadi hitungan pesanan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga_kopi_susu = 18000;
            let jumlah = 3;
            let total = harga_kopi_susu * jumlah;
            println!("Total: {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/kasir\`
        Total: 54000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `Compiling` kembali muncul karena Cargo mendeteksi `src/main.rs` berubah. Inilah jawaban untuk masalah Dimas di sub-bab 1.1. Dengan `cargo run`, kamu tidak mungkin lagi lupa meng-compile ulang, karena pemeriksaan perubahan dikerjakan Cargo setiap kali.',
      ),

      h2('5. cargo check, memeriksa tanpa membuat executable'),
      p(
        'Saat sedang menulis kode, sering kali kamu hanya ingin tahu apakah kodemu diterima compiler, belum perlu menjalankannya. Untuk itu ada `cargo check`.',
      ),
      code(
        'text',
        `
        $ cargo check
            Checking kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.02s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kata `Checking` menggantikan `Compiling`, tanda bahwa Cargo menjalankan seluruh pemeriksaan compiler tetapi melewati langkah membuat executable. Rust Book menyebut `cargo check` sering jauh lebih cepat daripada `cargo build` karena alasan itu. Di program sekecil ini selisihnya tidak terasa. Di program kasir yang sudah ribuan baris, selisihnya bisa terasa setiap kali kamu menyimpan file. Banyak developer menjalankan `cargo check` berkali-kali selama menulis, lalu `cargo run` saat ingin melihat hasilnya.',
      ),

      h2('6. Versi rilis dengan cargo build --release'),
      p(
        'Executable di `target/debug` belum dioptimalkan. Saat program siap dipakai di kasir sungguhan, Rust Book menganjurkan `cargo build --release`, yang meng-compile dengan optimasi.',
      ),
      code(
        'text',
        `
        $ cargo build --release
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`release\` profile [optimized] target(s) in 0.06s
        $ ls target
        CACHEDIR.TAG  debug  release
        $ ./target/release/kasir
        Total: 54000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `Finished` kini menyebut profile `release` dengan keterangan `optimized`. Folder `target` berisi dua subfolder, `debug` dan `release`, masing-masing dengan executable sendiri. File `CACHEDIR.TAG` hanya penanda bagi program backup bahwa folder ini berisi hasil yang bisa dibuat ulang. Hasil program tetap `Total: 54000`, karena optimasi hanya membuat program berjalan lebih cepat, tidak mengubah hasilnya. Rust Book mengingatkan dua hal. Optimasi membuat compile lebih lama, dan bila kamu mengukur kecepatan program, ukurlah executable di `target/release`, bukan di `target/debug`.',
      ),
      table(
        ['Perintah', 'Yang dikerjakan', 'Hasilnya di mana', 'Kapan dipakai'],
        [
          [
            '`cargo new nama`',
            'Membuat folder project baru',
            'Folder `nama`',
            'Sekali di awal project',
          ],
          [
            '`cargo check`',
            'Memeriksa kode tanpa membuat executable',
            'Tidak ada executable',
            'Berkali-kali selama menulis',
          ],
          [
            '`cargo build`',
            'Meng-compile dengan profile dev',
            '`target/debug`',
            'Saat butuh executable untuk diuji',
          ],
          [
            '`cargo run`',
            'Build bila perlu, lalu menjalankan',
            '`target/debug`',
            'Paling sering, saat mencoba program',
          ],
          [
            '`cargo build --release`',
            'Meng-compile dengan optimasi',
            '`target/release`',
            'Saat program siap dipakai',
          ],
        ],
      ),
      callout(
        'info',
        'Perintah Cargo sama di semua sistem operasi',
        'Rust Book mencatat satu keuntungan lagi dari Cargo. Perintahnya sama persis di Linux, macOS, dan Windows, sehingga mulai sub-bab ini jalur ini juga tidak lagi memberi langkah terpisah per sistem operasi. Perbedaan yang tersisa hanya saat menjalankan executable langsung tanpa `cargo run`, yaitu garis miring terbalik dan akhiran `.exe` di Windows.',
      ),

      h2('Coba sendiri'),
      p(
        'Buat project kedua bernama `papan_menu` di folder `belajar-rust`, lalu isi `src/main.rs` dengan program papan menu dari sub-bab 1.3. Jalankan dengan `cargo run`. Tebak dulu baris apa saja yang dicetak Cargo sebelum keluaran programmu.',
      ),
      code(
        'text',
        `
        $ cd ..
        $ cargo new papan_menu
            Creating binary (application) \`papan_menu\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd papan_menu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let kopi_susu = 18000;
            println!("KOPI PAGI");
            println!("Menu hari ini");
            println!();
            println!("Kopi susu   {kopi_susu}");
            println!("Latte       {}", 22000);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling papan_menu v0.1.0 (/home/dimas/belajar-rust/papan_menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/papan_menu\`
        KOPI PAGI
        Menu hari ini

        Kopi susu   18000
        Latte       22000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Cargo mencetak tiga baris miliknya sendiri, yaitu `Compiling`, `Finished`, dan `Running`, baru kemudian keluaran programmu. Baris-baris milik Cargo menjorok ke kanan supaya mudah dibedakan dari keluaran program. Perintah `cd ..` di awal naik satu folder dari `kasir` ke `belajar-rust`, supaya project baru tidak dibuat di dalam project lama.',
      ),

      h2('Rangkuman'),
      ul(
        'Cargo adalah build system dan package manager Rust yang ikut terpasang bersama rustup, dan dipakai hampir semua project Rust.',
        '`cargo new nama` membuat folder berisi `Cargo.toml`, `src/main.rs`, `.gitignore`, dan repository Git.',
        '`Cargo.toml` berisi nama, versi program, edition, dan dependency, sedangkan `Cargo.lock` dibuat dan diurus Cargo sendiri.',
        '`cargo check` memeriksa, `cargo build` meng-compile ke `target/debug`, dan `cargo run` membangun bila ada perubahan lalu menjalankan.',
        '`cargo build --release` membuat executable teroptimasi di `target/release` untuk dipakai sungguhan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas punya folder lama bernama `struk_lama` dari masa sebelum memakai Cargo, berisi `main.rs` yang dulu di-compile dengan `rustc`. Ia ingin folder itu menjadi project Cargo tanpa menulis ulang kodenya. Rust Book memberi resepnya, yaitu memindahkan kode ke folder `src` lalu menjalankan `cargo init`, yang membuat `Cargo.toml` di folder yang sudah ada. Untuk mencobanya sendiri, buat dulu folder `struk_lama` berisi satu file `main.rs` seperti di bawah.',
      ),
      code(
        'text',
        `
        $ cd ..
        $ mkdir struk_lama
        $ cd struk_lama
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            println!("Struk lama Kopi Pagi");
        }
        `,
        { filename: 'main.rs' },
      ),
      code(
        'text',
        `
        $ ls
        main.rs
        $ mkdir src
        $ mv main.rs src/
        $ cargo init
            Creating binary (application) package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ ls
        Cargo.toml  src
        $ cargo run
           Compiling struk_lama v0.1.0 (/home/dimas/belajar-rust/struk_lama)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/struk_lama\`
        Struk lama Kopi Pagi
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Perintah `mv main.rs src/` memindahkan file ke folder `src` yang baru dibuat. `cargo init` bekerja seperti `cargo new`, hanya saja di folder yang sudah ada, dan nama package diambil dari nama folder. Karena kodenya sudah berada di tempat yang diharapkan Cargo, `cargo run` langsung berjalan.',
      ),
      p(
        'Bagaimana bila langkah memindahkan ke `src` dilewati? Cargo tetap mau, tetapi ia harus menuliskan letak file yang tidak biasa itu di `Cargo.toml`.',
      ),
      code(
        'text',
        `
        $ cd ..
        $ mkdir struk
        $ cd struk
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            println!("Kopi Pagi");
        }
        `,
        { filename: 'main.rs' },
      ),
      code(
        'text',
        `
        $ ls
        main.rs
        $ cargo init
            Creating binary (application) package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cat Cargo.toml
        [package]
        name = "struk"
        version = "0.1.0"
        edition = "2024"

        [dependencies]

        [[bin]]
        name = "struk"
        path = "main.rs"
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Cargo menambahkan bagian `[[bin]]` yang menyebut executable bernama struk dibuat dari `main.rs` di folder teratas. Project ini tetap bisa di-compile, tetapi menyimpang dari susunan yang diharapkan developer Rust lain. Siapa pun yang membuka project ini akan mencari kode di `src` lalu kebingungan. Karena itu cara pertama, memindahkan ke `src` lebih dulu, lebih tepat.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error Cargo yang paling sering dialami pemula justru bukan soal kode, melainkan soal folder. Dimas naik ke folder `belajar-rust` dengan `cd ..`, lalu langsung mengetik `cargo run` di sana.',
      ),
      code(
        'text',
        `
        $ cd ..
        $ cargo run
        error: could not find \`Cargo.toml\` in \`/home/dimas/belajar-rust\` or any parent directory
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Cargo mencari `Cargo.toml` di folder sekarang, lalu naik ke folder induknya satu per satu sampai ke paling atas. Karena tidak ketemu, ia berhenti. Perbaikannya masuk dulu ke folder project dengan `cd kasir`. Pesan ini juga berarti kamu bisa menjalankan `cargo run` dari subfolder mana pun di dalam project, misalnya dari `src`, karena Cargo akan naik sampai menemukan `Cargo.toml`.',
      ),
      p('Error kedua muncul saat membuat project dengan nama yang sudah dipakai.'),
      code(
        'text',
        `
        $ cargo new kasir
            Creating binary (application) \`kasir\` package
        error: destination \`/home/dimas/belajar-rust/kasir\` already exists

        Use \`cargo init\` to initialize the directory
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Folder `kasir` sudah ada, dan Cargo menolak menimpanya supaya kodemu tidak hilang. Saran di baris terakhir hanya tepat bila folder itu memang belum berisi project Cargo, seperti `struk_lama` di studi kasus. Untuk project baru, pilih nama lain.',
      ),
      code(
        'text',
        `
        $ cargo new 1kasir
            Creating binary (application) \`1kasir\` package
        error: invalid character \`1\` in package name: \`1kasir\`, the name cannot start with a digit
        note: the directory name is used as the package name
        help: to override the package name, pass \`--name <pkgname>\`
        help: to name the binary "1kasir", use a valid package name, and set the binary name to be different from the package. This can be done by setting the binary filename to \`src/bin/1kasir.rs\` or change the name in Cargo.toml with:

            [[bin]]
            name = "1kasir"
            path = "src/main.rs"
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Nama package tidak boleh diawali angka. Pesan ini panjang karena Cargo menawarkan beberapa jalan keluar untuk orang yang benar-benar butuh nama berawalan angka. Untuk pemula, jalan paling sederhana adalah nama lain, misalnya `kasir1` atau `kasir_satu`. Nama dengan tanda hubung seperti `kasir-kopi` diterima.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`could not find` `Cargo.toml`',
            'Terminal tidak berada di dalam folder project',
            '`cd` ke folder project, lalu ulangi',
          ],
          [
            '`destination` diikuti alamat folder lalu `already exists`',
            'Folder dengan nama itu sudah ada',
            'Pilih nama lain, atau `cargo init` bila folder belum berisi project',
          ],
          [
            '`the name cannot start with a digit`',
            'Nama package diawali angka',
            'Pakai nama yang diawali huruf, misalnya `kasir1`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memanggil `rustc src/main.rs` di dalam project Cargo',
            'Cara itu berhasil di sub-bab 1.3',
            'Executable dibuat di folder teratas, di luar `target`, dan pengaturan di `Cargo.toml` diabaikan',
          ],
          [
            'Mengubah file di dalam folder `target`',
            'Di sana ada file program',
            'Isinya ditimpa Cargo di build berikutnya. Yang diubah selalu `src`',
          ],
          [
            'Menilai kecepatan program dari `cargo run`',
            'Itu cara menjalankan yang biasa',
            'Profile dev tidak dioptimalkan. Ukur kecepatan dengan executable dari `--release`',
          ],
          [
            'Menghapus baris `edition` di `Cargo.toml`',
            'Programnya tetap ter-compile',
            'Rust kembali ke edition 2015 dan sebagian kode modern bisa ditolak',
          ],
        ],
      ),
      p(
        'Baris pertama paling membingungkan karena tidak menimbulkan error. Programnya ter-compile dan berjalan, tetapi semua yang ditulis di `Cargo.toml` diabaikan, termasuk edition dan nanti dependency. Begitu project memakai crate dari luar, `rustc` saja tidak akan bisa menemukannya. Di dalam folder yang berisi `Cargo.toml`, biasakan hanya memakai perintah `cargo`.',
      ),
      callout(
        'tip',
        'Kebiasaan sehari-hari dengan Cargo',
        'Saat menulis kode, simpan file lalu jalankan `cargo check`. Saat ingin melihat hasilnya, jalankan `cargo run`. Saat program akan dipakai sungguhan, jalankan `cargo build --release`. Tiga perintah ini mencakup hampir seluruh pekerjaan di Rust Dasar.',
      ),

      references(
        {
          label: 'Hello, Cargo!',
          href: 'https://doc.rust-lang.org/stable/book/ch01-03-hello-cargo.html',
          source: 'The Rust Programming Language',
          note: 'cargo new, Cargo.toml, build, run, check, release, dan cargo init',
        },
        {
          label: 'Creating a New Package',
          href: 'https://doc.rust-lang.org/cargo/guide/creating-a-new-project.html',
          source: 'The Cargo Book',
        },
        {
          label: 'Cargo.toml vs Cargo.lock',
          href: 'https://doc.rust-lang.org/cargo/guide/cargo-toml-vs-cargo-lock.html',
          source: 'The Cargo Book',
        },
        {
          label: 'The Manifest Format',
          href: 'https://doc.rust-lang.org/cargo/reference/manifest.html',
          source: 'The Cargo Book',
          note: 'Halaman yang ditunjuk baris note setiap cargo new',
        },
        {
          label: 'Profiles',
          href: 'https://doc.rust-lang.org/cargo/reference/profiles.html',
          source: 'The Cargo Book',
          note: 'Perbedaan profile dev dan release',
        },
      ),
    ],
  ),
  written(
    'membaca-error-compiler',
    'Membaca Pesan Error Compiler',
    20,
    'Bagian-bagian sebuah pesan compiler dari baris judul sampai saran perbaikan, beda error dan warning, membereskan beberapa error sekaligus dari yang teratas, error yang menunjuk baris lain, dan membaca penjelasan lengkap dengan rustc --explain.',
    [
      p(
        'Dimas baru menambahkan tiga baris ke program kasir, lalu menjalankan `cargo run`. Layar langsung penuh tulisan, ada garis tegak, tanda topi berjejer, angka di pinggir kiri, kata error dan help, dan semuanya terasa seperti bahasa mesin. Refleks pertamanya menghapus tiga baris tadi dan menyerah.',
      ),
      p(
        'Padahal pesan itu ditulis untuk manusia. Compiler Rust menghabiskan banyak usaha untuk menunjukkan di mana masalahnya, kenapa itu masalah, dan sering kali bagaimana memperbaikinya. Yang dibutuhkan hanya tahu urutan membacanya. Sub-bab ini membedah bentuk pesan compiler bagian demi bagian, supaya mulai Bab 2 setiap pesan error menjadi petunjuk, bukan tembok.',
      ),

      terms(
        {
          term: 'diagnostic',
          meaning:
            'Sebutan umum untuk setiap pesan yang dikeluarkan compiler tentang kodemu, baik error maupun warning, dibaca "dai-ag-nos-tik". Satu diagnostic dimulai dari baris yang diawali `error` atau `warning` dan berakhir sebelum baris judul berikutnya. Satu kali `cargo build` bisa menghasilkan beberapa diagnostic sekaligus.',
        },
        {
          term: 'error',
          meaning:
            'Diagnostic yang menghentikan compile. Selama masih ada satu error, tidak ada executable yang dibuat dan `cargo run` tidak menjalankan apa pun. Contohnya `error[E0308]: mismatched types` saat teks dimasukkan ke tempat yang dijanjikan untuk angka.',
        },
        {
          term: 'warning',
          meaning:
            'Diagnostic yang memperingatkan sesuatu yang mencurigakan tetapi tidak salah menurut aturan bahasa. Executable tetap dibuat dan program tetap berjalan. Contohnya `warning: unused variable`, yang muncul saat sebuah nama dibuat dengan `let` tetapi tidak pernah dipakai.',
        },
        {
          term: 'error code',
          meaning:
            'Kode berbentuk huruf E diikuti empat angka di dalam kurung siku, misalnya `E0308`. Setiap kode punya penjelasan panjang yang bisa dibaca dengan `rustc --explain E0308` atau di halaman Rust Compiler Error Index. Tidak semua error punya kode, misalnya error titik koma yang hilang.',
        },
        {
          term: 'lokasi (span)',
          meaning:
            'Baris yang diawali tanda panah `-->` lalu nama file, nomor baris, dan nomor kolom, misalnya `src/main.rs:3:22`. Artinya file `src/main.rs`, baris ke-3, karakter ke-22 dari kiri. Bagian kode yang ditunjuk disebut span dalam dokumentasi compiler.',
        },
        {
          term: 'label',
          meaning:
            'Keterangan pendek di bawah potongan kode yang ditampilkan. Deretan tanda topi menandai bagian utama yang bermasalah, dan deretan tanda minus menandai bagian lain yang ikut menjelaskan. Contohnya tanda topi di bawah `"54000"` berlabel expected `u32`, dan tanda minus di bawah `u32` berlabel expected due to this.',
        },
        {
          term: 'note dan help',
          meaning:
            'Baris tambahan sesudah potongan kode. `note` memberi keterangan latar, misalnya aturan mana yang menghasilkan warning. `help` memberi saran perbaikan, sering dalam bentuk kode dengan tanda tambah di depan baris atau di bawah huruf yang perlu disisipkan.',
        },
        {
          term: 'pager',
          meaning:
            'Program penampil teks panjang satu layar demi satu layar, dibaca "pei-jer". Di Linux dan macOS yang paling umum adalah `less`. Saat `rustc --explain` membuka penjelasannya di pager, gulir dengan tombol panah atau spasi, lalu tekan q untuk kembali ke terminal.',
        },
      ),

      h2('1. Bagian-bagian satu pesan error'),
      p(
        'Siapkan project baru untuk latihan sub-bab ini dengan `cargo new kasir` di folder `belajar-rust`, lalu masuk ke dalamnya. Isi `src/main.rs` dengan program yang sengaja salah, yaitu total pesanan yang ditulis sebagai teks.',
      ),
      code(
        'text',
        `
        $ cargo new kasir
            Creating binary (application) \`kasir\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kasir
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let jumlah = 3;
            let total: u32 = "54000";
            println!("{jumlah} gelas, total {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0308]: mismatched types
         --> src/main.rs:3:22
          |
        3 |     let total: u32 = "54000";
          |                ---   ^^^^^^^ expected \`u32\`, found \`&str\`
          |                |
          |                expected due to this

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baca dari atas, satu bagian demi satu bagian. Baris `Compiling` milik Cargo, tanda compile dimulai. Baris berikutnya adalah judul diagnostic. Kata `error` menyatakan jenisnya, `E0308` kode jenis error ini, dan sesudah titik dua ada ringkasannya, mismatched types, artinya tipe tidak cocok. Kalimat judul ini yang paling penting. Bila hanya sempat membaca satu baris, baca baris ini.',
      ),
      p(
        'Baris `--> src/main.rs:3:22` memberi alamat persisnya, yaitu file `src/main.rs`, baris 3, kolom 22. Kolom 22 adalah posisi tanda kutip pembuka di depan 54000, karena baris itu diawali empat spasi indentasi. Banyak editor bisa melompat langsung ke alamat seperti ini.',
      ),
      p(
        'Di bawahnya ada potongan kode dengan garis tegak di kiri dan nomor baris di sebelahnya. Deretan tanda topi menunjuk `"54000"`, bagian utama yang bermasalah, dengan label expected `u32`, found `&str`. Artinya compiler mengharapkan `u32` tetapi menemukan `&str`, yaitu cara Rust menyebut teks yang ditulis langsung di kode. Deretan tanda minus menunjuk `u32` dengan label expected due to this, artinya harapan itu muncul karena bagian ini. Dua label itu bersama-sama bercerita lengkap. Kamu menjanjikan angka di sini, tetapi mengisinya dengan teks di sana.',
      ),
      p(
        'Dua baris terakhir adalah penutup. Baris `For more information` menyarankan penjelasan lengkap, dibahas di bagian 5. Baris terakhir milik Cargo, menyatakan package kasir gagal di-compile karena satu error. Bila memakai `rustc` langsung seperti di sub-bab 1.1, baris penutupnya berbunyi aborting due to 1 previous error, dengan arti yang sama.',
      ),
      table(
        ['Bagian', 'Contoh di atas', 'Yang diceritakannya'],
        [
          ['Judul', '`error[E0308]: mismatched types`', 'Jenis, kode, dan ringkasan masalah'],
          ['Lokasi', '`--> src/main.rs:3:22`', 'File, baris, dan kolom'],
          [
            'Label utama, tanda topi',
            'expected `u32`, found `&str`',
            'Apa yang salah di bagian yang ditunjuk',
          ],
          [
            'Label pendukung, tanda minus',
            'expected due to this',
            'Bagian lain yang menyebabkan harapan itu',
          ],
          [
            'Penutup',
            '`could not compile ... due to 1 previous error`',
            'Jumlah error dan kepastian bahwa tidak ada executable',
          ],
        ],
      ),
      p(
        'Perbaikannya hanya membuang tanda kutip, sehingga 54000 menjadi angka. Program lalu ter-compile dan berjalan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let jumlah = 3;
            let total: u32 = 54000;
            println!("{jumlah} gelas, total {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/kasir\`
        3 gelas, total 54000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),

      h2('2. Error menghentikan, warning hanya mengingatkan'),
      p(
        'Tidak semua pesan compiler berarti programmu ditolak. Program di bawah menyiapkan nama `diskon` tetapi lupa memakainya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 54000;
            let diskon = 2700;
            println!("Total: {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        warning: unused variable: \`diskon\`
         --> src/main.rs:3:9
          |
        3 |     let diskon = 2700;
          |         ^^^^^^ help: if this is intentional, prefix it with an underscore: \`_diskon\`
          |
          = note: \`#[warn(unused_variables)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`kasir\` (bin "kasir") generated 1 warning (run \`cargo fix --bin "kasir" -p kasir\` to apply 1 suggestion)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/kasir\`
        Total: 54000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judulnya diawali `warning`, bukan `error`, dan perhatikan akhirnya. Ada baris `Finished` dan `Running`, lalu program mencetak `Total: 54000`. Warning tidak menghentikan apa pun. Bentuknya tetap sama dengan error, yaitu judul, lokasi, potongan kode, dan label. Label di sini sekaligus `help`, menyarankan nama diberi awalan garis bawah, `_diskon`, bila memang sengaja tidak dipakai.',
      ),
      p(
        'Baris `note` menjelaskan dari mana warning ini berasal. Tulisan `#[warn(unused_variables)]` adalah nama aturan pemeriksaan yang disebut lint, dan kata on by default berarti aturan itu menyala tanpa perlu diminta. Baris ringkasan dari Cargo menyebut jumlah warning dan perintah `cargo fix` yang bisa menerapkan saran itu otomatis.',
      ),
      p(
        'Warning layak ditanggapi, walaupun programnya berjalan. Warning tentang nama yang tidak dipakai sering berarti kamu lupa satu langkah. Di contoh ini, potongan member sudah dihitung tetapi tidak pernah dikurangkan dari total, sehingga pelanggan membayar penuh. Perbaikan yang benar bukan menambah garis bawah, melainkan memakai `diskon` dalam hitungan.',
      ),

      h2('3. Banyak error sekaligus, mulai dari yang paling atas'),
      p(
        'Compiler berusaha melaporkan sebanyak mungkin masalah dalam sekali jalan, supaya kamu tidak perlu compile ulang untuk setiap kesalahan. Program di bawah punya dua kesalahan, teks untuk `u32` di baris 2 dan salah ketik nama di baris 3.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total: u32 = "54000";
            println!("Total: {totl}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0425]: cannot find value \`totl\` in this scope
         --> src/main.rs:3:23
          |
        3 |     println!("Total: {totl}");
          |                       ^^^^ not found in this scope
          |
        help: a local variable with a similar name exists
          |
        3 |     println!("Total: {total}");
          |                          +

        error[E0308]: mismatched types
         --> src/main.rs:2:22
          |
        2 |     let total: u32 = "54000";
          |                ---   ^^^^^^^ expected \`u32\`, found \`&str\`
          |                |
          |                expected due to this

        Some errors have detailed explanations: E0308, E0425.
        For more information about an error, try \`rustc --explain E0308\`.
        error: could not compile \`kasir\` (bin "kasir") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua diagnostic dipisah baris kosong, dan baris penutup kini menyebut 2 previous errors. Perhatikan urutannya. Error di baris 3 dilaporkan lebih dulu daripada error di baris 2. Compiler memeriksa kode dalam beberapa tahap, dan nama yang tidak dikenal ketahuan di tahap yang lebih awal daripada tipe yang tidak cocok. Jadi urutan pesan bukan urutan baris.',
      ),
      p(
        'Error pertama, `E0425`, berarti nama `totl` tidak ditemukan. Bagian `help` menyarankan `total`, dengan tanda tambah di bawah huruf a yang terlupa. Bayangkan daftar error seperti antrean pesanan yang salah catat. Selesaikan dari yang paling depan, lalu periksa ulang antreannya, karena satu perbaikan kadang membereskan beberapa pesan sekaligus, dan kadang memunculkan pesan baru yang sebelumnya tertutup. Perumpamaan ini punya batas. Di antrean sungguhan setiap pesanan berdiri sendiri, sedangkan error compiler sering saling berkaitan. Karena itu perbaiki satu, jalankan `cargo check` lagi, baru lanjut.',
      ),

      h2('4. Saat yang ditunjuk bukan baris yang salah'),
      p(
        'Kadang lokasi di pesan error tidak menunjuk tempat yang perlu diperbaiki. Dua kasus paling sering adalah titik koma yang hilang dan kurung kurawal yang tidak ditutup.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 54000
            println!("Total: {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error: expected \`;\`, found \`println\`
         --> src/main.rs:2:22
          |
        2 |     let total = 54000
          |                      ^ help: add \`;\` here
        3 |     println!("Total: {total}");
          |     ------- unexpected token

        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judulnya berbunyi compiler mengharapkan titik koma tetapi menemukan `println`. Compiler baru sadar ada yang kurang saat sampai di baris 3, karena di sanalah kata yang tidak terduga muncul, dan label tanda minus menandainya sebagai unexpected token. Untungnya ia cukup pintar untuk menunjuk tempat yang benar. Tanda topi berada tepat sesudah 54000 di baris 2, dengan saran add titik koma here. Error ini tidak punya kode E, dan itu biasa untuk kesalahan tata tulis seperti ini.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 54000;
            println!("Total: {total}");
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error: this file contains an unclosed delimiter
         --> src/main.rs:3:33
          |
        1 | fn main() {
          |           - unclosed delimiter
        2 |     let total = 54000;
        3 |     println!("Total: {total}");
          |                                ^

        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kali ini lokasi utamanya, baris 3 kolom 33, menunjuk tepat sesudah karakter terakhir file, karena di sanalah compiler akhirnya menyerah mencari kurung penutup. Petunjuk yang berguna justru label tanda minus di baris 1, unclosed delimiter, yang menunjuk kurung kurawal pembuka yang belum punya pasangan. Baris 2 ikut ditampilkan supaya kamu melihat seluruh isi blok yang belum ditutup. Di program panjang dengan banyak kurung kurawal bersarang, label pendukung seperti ini yang menyelamatkanmu. Kurung yang tidak berpasangan juga mudah dicegah dengan menjalankan `rustfmt`, karena indentasi yang dirapikan langsung memperlihatkan blok mana yang belum ditutup.',
      ),

      h2('5. Penjelasan lengkap dengan rustc --explain'),
      p(
        'Setiap error yang punya kode ditutup dengan saran menjalankan `rustc --explain` diikuti kodenya. Perintah ini menampilkan penjelasan panjang tentang jenis error itu, beserta contoh kode yang salah dan cara memperbaikinya.',
      ),
      code('bash', `rustc --explain E0308`),
      p(
        'Penjelasan untuk `E0308` dibuka dengan kalimat Expected type did not match the received type, lalu beberapa contoh kode yang memicu error yang sama, misalnya teks yang diberikan ke fungsi yang mengharapkan angka. Bila komputermu punya pager `less`, yang terpasang di sebagian besar Linux dan macOS, penjelasannya dibuka di pager itu. Gulir dengan tombol panah atau spasi, lalu tekan q untuk kembali. Penjelasan yang sama juga tersedia di halaman Rust Compiler Error Index di browser, satu halaman untuk setiap kode, misalnya `doc.rust-lang.org/error_codes/E0308.html`.',
      ),
      p(
        'Kapan perlu membaca penjelasan lengkap? Saat judul dan label belum cukup membuatmu paham kenapa kodemu salah. Untuk salah ketik nama seperti `E0425`, label dan `help` biasanya sudah cukup. Untuk error yang lebih dalam, terutama di Bab 4 tentang ownership, penjelasan lengkap sering memuat contoh yang persis mirip kasusmu.',
      ),
      callout(
        'tip',
        'Urutan membaca yang bisa dipakai untuk semua pesan',
        'Pertama baca judul. Kedua lihat lokasi, lalu buka file di baris itu. Ketiga baca label tanda topi, lalu label tanda minus. Keempat baca `help` bila ada. Baru bila masih bingung, jalankan `rustc --explain`. Lima langkah ini cukup untuk hampir semua error di Rust Dasar.',
      ),

      h2('Coba sendiri'),
      p(
        'Program di bawah mengandung satu warning dan satu error. Tebak dulu mana yang warning dan mana yang error, dan kira-kira apa saran `help` untuk error-nya, sebelum melihat keluarannya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let latte = 22000;
            let croissant = 20000;
            println!("Latte: {latte}");
            println!("Total: {}", latte + croisant);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0425]: cannot find value \`croisant\` in this scope
         --> src/main.rs:5:35
          |
        5 |     println!("Total: {}", latte + croisant);
          |                                   ^^^^^^^^ not found in this scope
          |
        help: a local variable with a similar name exists
          |
        5 |     println!("Total: {}", latte + croissant);
          |                                        +

        For more information about this error, try \`rustc --explain E0425\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hanya error yang muncul. Salah ketik `croisant` dengan satu huruf s membuat compiler tidak mengenal namanya, dan `help` menyarankan `croissant` dengan tanda tambah di bawah huruf s yang terlupa. Warning untuk `croissant` yang tidak dipakai tidak tampil. Compiler tidak selalu menjalankan semua pemeriksaannya setelah menemukan error, sehingga sebagian warning baru terlihat sesudah error-nya diperbaiki. Di contoh ini, begitu salah ketiknya diperbaiki, `croissant` jadi dipakai dan warning itu memang tidak pernah muncul. Kalau kamu menebak akan ada satu warning dan satu error, tebakanmu wajar, dan inilah alasan pesan compiler perlu dibaca ulang setiap selesai memperbaiki.',
      ),

      h2('Rangkuman'),
      ul(
        'Setiap diagnostic punya bentuk yang sama, yaitu judul dengan jenis dan kode, lokasi file baris dan kolom, potongan kode berlabel, lalu `note` dan `help`.',
        'Tanda topi menunjuk bagian utama yang bermasalah, dan tanda minus menunjuk bagian lain yang ikut menjelaskan.',
        'Error menghentikan compile. Warning tidak, tetapi sering menandakan langkah yang terlupa.',
        'Urutan pesan bukan urutan baris. Perbaiki yang paling atas, jalankan ulang, lalu lanjut.',
        'Lokasi bisa menunjuk sesudah tempat kesalahan, seperti titik koma yang hilang dan kurung kurawal yang tidak ditutup. Label pendukung sering menunjuk tempat yang benar.',
        '`rustc --explain` diikuti kode error membuka penjelasan lengkap dengan contoh, dan tersedia juga di Rust Compiler Error Index.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menambahkan hitungan potongan member ke program kasir, tiga baris sekaligus, lalu mendapat satu error dan satu warning. Ia menerapkan urutan membaca dari bagian 5 dan memperbaikinya satu per satu. Ini versi pertama yang ia tulis.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total: u32 = 64000;
            let persen_diskon = 5
            let diskon = total * persen_diskon / 100;
            let bayar = total - diskon;
            println!("Total: {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo check
            Checking kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error: expected \`;\`, found keyword \`let\`
         --> src/main.rs:3:26
          |
        3 |     let persen_diskon = 5
          |                          ^ help: add \`;\` here
        4 |     let diskon = total * persen_diskon / 100;
          |     --- unexpected token

        warning: unused variable: \`bayar\`
         --> src/main.rs:5:9
          |
        5 |     let bayar = total - diskon;
          |         ^^^^^ help: if this is intentional, prefix it with an underscore: \`_bayar\`
          |
          = note: \`#[warn(unused_variables)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`kasir\` (bin "kasir") generated 1 warning
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error; 1 warning emitted
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error dan warning tampil bersamaan. Compiler berhasil melanjutkan pemeriksaan melewati titik koma yang hilang, sehingga ia sempat melihat bahwa `bayar` tidak pernah dipakai. Baris penutup Cargo merangkum keduanya, satu error dan satu warning. Dimas mengikuti urutan membaca dan membereskan error lebih dulu, karena error yang menghentikan compile. Ia menambahkan titik koma, lalu menjalankan `cargo check` lagi.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total: u32 = 64000;
            let persen_diskon = 5;
            let diskon = total * persen_diskon / 100;
            let bayar = total - diskon;
            println!("Total: {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo check
            Checking kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        warning: unused variable: \`bayar\`
         --> src/main.rs:5:9
          |
        5 |     let bayar = total - diskon;
          |         ^^^^^ help: if this is intentional, prefix it with an underscore: \`_bayar\`
          |
          = note: \`#[warn(unused_variables)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`kasir\` (bin "kasir") generated 1 warning (run \`cargo fix --bin "kasir" -p kasir\` to apply 1 suggestion)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.02s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error-nya hilang, compile berhasil sampai baris `Finished`, dan tinggal warning yang sama seperti tadi. Nama `bayar` dihitung tetapi tidak pernah dicetak, sehingga struk hanya menampilkan total sebelum potongan. Ini persis jenis kesalahan yang membuat pelanggan member kehilangan haknya. Dimas tidak menambah garis bawah, melainkan mencetak yang memang harus dibayar.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total: u32 = 64000;
            let persen_diskon = 5;
            let diskon = total * persen_diskon / 100;
            let bayar = total - diskon;
            println!("Total: {total}");
            println!("Diskon member: {diskon}");
            println!("Bayar: {bayar}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/kasir\`
        Total: 64000
        Diskon member: 3200
        Bayar: 60800
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tiga putaran, tiga pelajaran. Error didahulukan karena menghentikan compile, sedangkan warning boleh menunggu tetapi tidak boleh dilupakan. Warning tentang nama yang tidak dipakai sering menunjuk logika yang belum selesai. Dan setiap perbaikan diikuti `cargo check` atau `cargo run`, bukan menebak bahwa semuanya sudah beres.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error yang paling membingungkan pemula di tahap ini justru muncul karena kebiasaan menyalin. Contoh dari internet atau aplikasi chat kadang memakai tanda kutip melengkung, bukan tanda kutip lurus.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!(“Kopi Pagi”);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error: unknown start of token: \\u{201c}
         --> src/main.rs:2:14
          |
        2 |     println!(“Kopi Pagi”);
          |              ^
          |
        help: Unicode characters '“' (Left Double Quotation Mark) and '”' (Right Double Quotation Mark) look like '"' (Quotation Mark), but are not
          |
        2 -     println!(“Kopi Pagi”);
        2 +     println!("Kopi Pagi");
          |

        error: unknown start of token: \\u{201d}
         --> src/main.rs:2:24
          |
        2 |     println!(“Kopi Pagi”);
          |                        ^
          |
        help: Unicode character '”' (Right Double Quotation Mark) looks like '"' (Quotation Mark), but it is not
          |
        2 -     println!(“Kopi Pagi”);
        2 +     println!(“Kopi Pagi");
          |

        error: expected \`,\`, found \`Pagi\`
         --> src/main.rs:2:20
          |
        2 |     println!(“Kopi Pagi”);
          |                    ^^^^ expected \`,\`

        error: could not compile \`kasir\` (bin "kasir") due to 3 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Satu baris menghasilkan tiga error. Judul pertama menyebut awal token yang tidak dikenal, dengan kode karakter `\\u{201c}`. Token adalah satuan terkecil yang dikenali compiler, seperti nama, angka, atau tanda baca, dan kode karakter itu adalah nomor Unicode untuk tanda kutip melengkung pembuka. Bagian `help` menjelaskan dengan gamblang bahwa kedua tanda itu tampak seperti tanda kutip biasa tetapi bukan, lalu menunjukkan baris yang sudah diperbaiki. Error kedua berisi hal yang sama untuk tanda kutip penutup, `\\u{201d}`. Error ketiga hanya akibat dari dua yang pertama. Tanpa tanda kutip yang sah, compiler membaca Kopi dan Pagi sebagai dua hal terpisah dan mengharapkan koma di antaranya. Inilah contoh nyata saran di bagian 3. Perbaiki yang paling atas, yaitu ketik ulang kedua tanda kutip di editor kode, dan ketiga error hilang bersamaan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`expected` titik koma, `found` diikuti kata berikutnya',
            'Titik koma terlupa di akhir baris sebelumnya',
            'Tambahkan titik koma di tempat tanda topi',
          ],
          [
            '`this file contains an unclosed delimiter`',
            'Kurung kurawal pembuka tanpa pasangan',
            'Cari label unclosed delimiter, lalu tutup bloknya',
          ],
          [
            '`unknown start of token`',
            'Tanda kutip melengkung hasil menyalin',
            'Ketik ulang tanda kutipnya di editor kode',
          ],
          [
            '`warning: unused variable`',
            'Nama dihitung tetapi tidak dipakai',
            'Pakai nama itu, atau beri awalan garis bawah bila memang sengaja',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membaca pesan dari bawah karena baris terakhir paling dekat dengan prompt',
            'Di Python, traceback memang dibaca dari baris terakhir',
            'Di Rust, baris terakhir hanya ringkasan jumlah error. Informasi penting ada di judul paling atas',
          ],
          [
            'Memperbaiki semua error sekaligus lalu compile',
            'Terasa lebih cepat',
            'Satu perbaikan sering mengubah pesan lain, sehingga sebagian usaha terbuang',
          ],
          [
            'Mengabaikan warning karena program tetap jalan',
            'Warning bukan error',
            'Warning nama tidak dipakai sering menandakan hitungan yang belum selesai',
          ],
          [
            'Menambah garis bawah di depan nama supaya warning hilang',
            'Itu saran dari compiler sendiri',
            'Saran itu hanya tepat bila nama memang sengaja tidak dipakai. Bila tidak, bug-nya tersembunyi',
          ],
        ],
      ),
      p(
        'Baris pertama paling penting bagi siapa pun yang pernah belajar Python. Traceback Python memang dibaca dari bawah, karena baris terakhirnya berisi jenis error. Rust melakukan kebalikannya. Judul error ada di atas, dan baris paling bawah dari Cargo hanya menghitung. Bila keluarannya panjang sampai menggulir keluar layar, gulir ke atas sampai menemukan baris pertama yang diawali `error`, lalu mulai membaca dari sana.',
      ),
      callout(
        'info',
        'Pesan bisa sedikit berbeda di versi Rust lain',
        'Semua pesan di sub-bab ini direkam dengan Rust 1.100.1. Halaman pemasangan Rust Book menyebut tim Rust terus memperbaiki pesan error dan warning, sehingga kalimat dan tata letaknya bisa sedikit berbeda di versimu. Bentuk dasarnya tetap sama, yaitu judul, lokasi, label, note, dan help, dan urutan membacanya tidak berubah.',
      ),

      references(
        {
          label: 'Rust Compiler Error Index',
          href: 'https://doc.rust-lang.org/error_codes/',
          source: 'Rust Compiler Error Index',
          note: 'Penjelasan lengkap setiap kode error, sama dengan rustc --explain',
        },
        {
          label: 'E0308',
          href: 'https://doc.rust-lang.org/error_codes/E0308.html',
          source: 'Rust Compiler Error Index',
        },
        {
          label: 'E0425',
          href: 'https://doc.rust-lang.org/error_codes/E0425.html',
          source: 'Rust Compiler Error Index',
        },
        {
          label: 'Lints',
          href: 'https://doc.rust-lang.org/rustc/lints/index.html',
          source: 'The rustc book',
          note: 'Apa itu lint dan beda tingkat warn dan deny',
        },
        {
          label: 'cargo fix',
          href: 'https://doc.rust-lang.org/cargo/commands/cargo-fix.html',
          source: 'The Cargo Book',
        },
      ),
    ],
  ),
];
