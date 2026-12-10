import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Dasar — Chapter 4, six lessons.
 *
 * Ownership and move, Clone and Copy, references and borrowing, mutable references and the
 * borrowing rules, slices and &str, and choosing between String and &str in function signatures.
 * The chapter closes the threads earlier chapters left open on purpose: E0515 from returning
 * `teks.trim()` in lesson 3.5, `for gelas in &mut stok` in lesson 3.4, and the ampersand in `&str`
 * since lesson 2.3 (plans/jalur-rust/planning.md, section 7).
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh, and every file block passes
 * `rustfmt --check` unless it is deliberately broken for an error section. Each lesson starts in
 * an empty /home/dimas/belajar-rust folder and creates its own project with cargo new.
 */
export const lessons: LessonDraft[] = [
  written(
    'ownership-dan-move',
    'Ownership dan Move',
    18,
    'Kenapa teks yang bisa tumbuh disimpan di heap, tiga aturan ownership, kapan sebuah nilai dilepas, apa yang terjadi saat String dipindahkan ke variabel atau fungsi lain, dan kenapa Rust melarang memakai nilai yang sudah dipindahkan.',
    [
      p(
        'Di meja kasir Kopi Pagi, setiap pesanan ditulis di selembar nota. Begitu nota diserahkan ke dapur, kasir tidak lagi memegangnya. Bila kasir ingin membacanya lagi, ia harus meminta nota itu kembali, atau meminta dapur membacakannya. Aturan ini terdengar remeh, tetapi justru mencegah kekacauan. Tidak pernah ada dua orang yang sama-sama mengira dirinya pemegang nota, lalu sama-sama membuangnya di akhir hari.',
      ),
      p(
        'Rust mengelola memori dengan aturan yang mirip, dan namanya ownership. Rust Book menyebut ownership sebagai fitur paling khas Rust, yang membuat Rust bisa menjamin keamanan memori tanpa garbage collector. Sub-bab 1.1 sudah menyinggungnya sekilas. Di bab ini kamu akan melihatnya bekerja, dimulai dari tipe teks yang belum benar-benar kamu kenal, `String`.',
      ),

      terms(
        {
          term: 'ownership',
          meaning:
            'Sekumpulan aturan tentang siapa pemilik setiap nilai dan kapan nilai itu dilepas dari memori. Rust Book menegaskan bahwa compiler memeriksa aturan ini saat compile, dan program yang melanggarnya tidak di-compile. Pemeriksaan ini tidak memperlambat program sedikit pun saat berjalan.',
        },
        {
          term: 'stack',
          meaning:
            'Bagian memori yang menyimpan nilai secara bertumpuk, seperti tumpukan piring. Yang terakhir ditaruh adalah yang pertama diambil. Rust Book menjelaskan bahwa semua data di stack harus punya ukuran tetap yang sudah diketahui saat compile, misalnya `u32` yang selalu empat byte.',
        },
        {
          term: 'heap',
          meaning:
            'Bagian memori untuk data yang ukurannya belum diketahui saat compile atau bisa berubah. Program meminta sejumlah ruang, lalu pengatur memori mencarikan tempat kosong yang cukup besar dan memberikan alamatnya. Rust Book mengibaratkannya dengan pelayan restoran yang mencarikan meja kosong untuk rombonganmu.',
        },
        {
          term: 'pointer',
          meaning:
            'Nilai yang berisi alamat sebuah lokasi di memori, dibaca "poin-ter". Pointer ukurannya tetap, sehingga bisa disimpan di stack, sementara data yang ditunjuknya berada di heap. Untuk sampai ke data itu, program mengikuti alamat di pointer.',
        },
        {
          term: '`String`',
          meaning:
            'Tipe teks dari standard library yang isinya disimpan di heap, sehingga bisa bertambah panjang saat program berjalan. Dibuat dengan `String::from("Latte")` atau `String::new()`. Berbeda dengan string literal `&str` yang ditulis langsung di kode dan tidak bisa diubah.',
        },
        {
          term: 'scope dan drop',
          meaning:
            'Scope adalah wilayah tempat sebuah variabel berlaku, biasanya sampai kurung kurawal penutup blok. Rust Book menjelaskan bahwa saat pemilik sebuah nilai keluar dari scope, Rust otomatis memanggil fungsi khusus bernama `drop` yang mengembalikan memorinya. Kamu tidak perlu menulis apa pun untuk itu.',
        },
        {
          term: 'move',
          meaning:
            'Perpindahan kepemilikan sebuah nilai dari satu variabel ke variabel lain, atau ke parameter fungsi. Sesudah move, variabel lama tidak berlaku lagi. Rust Book menyebutnya move, bukan salinan, karena data di heap tidak ikut disalin dan pemilik lamanya dinyatakan tidak sah.',
        },
        {
          term: 'double free',
          meaning:
            'Kesalahan saat memori yang sama dilepas dua kali. Rust Book menyebutnya salah satu bug keamanan memori, karena bisa merusak data dan membuka celah keamanan. Aturan move ada untuk mencegahnya.',
        },
      ),

      h2('1. Teks yang bisa tumbuh'),
      p(
        'Sejak Bab 2, setiap teks yang kamu tulis langsung di kode, seperti `"Latte"`, bertipe `&str`. Rust Book menjelaskan bahwa teks seperti ini disimpan langsung di dalam file executable, sehingga cepat, tetapi tidak bisa diubah. Buat project baru bernama `pemilik` dan coba tambahkan catatan ke sebuah literal.',
      ),
      code(
        'text',
        `
        $ cargo new pemilik
            Creating binary (application) \`pemilik\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd pemilik
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let teks = "Latte";
            teks.push_str(", tanpa gula");
            println!("{teks}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pemilik v0.1.0 (/home/dimas/belajar-rust/pemilik)
        error[E0599]: no method named \`push_str\` found for reference \`&str\` in the current scope
         --> src/main.rs:3:10
          |
        3 |     teks.push_str(", tanpa gula");
          |          ^^^^^^^^ method not found in \`&str\`

        For more information about this error, try \`rustc --explain E0599\`.
        error: could not compile \`pemilik\` (bin "pemilik") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`&str` tidak punya method `push_str`, karena isinya memang tidak bisa ditambah. Untuk teks yang perlu tumbuh, seperti catatan pesanan yang dilengkapi sedikit demi sedikit atau ketikan kasir yang panjangnya tidak bisa ditebak, Rust menyediakan `String`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut catatan = String::from("Latte");
            println!("{catatan}: panjang {}", catatan.len());
            catatan.push_str(", tanpa gula");
            println!("{catatan}: panjang {}", catatan.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pemilik v0.1.0 (/home/dimas/belajar-rust/pemilik)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/pemilik\`
        Latte: panjang 5
        Latte, tanpa gula: panjang 17
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`String::from("Latte")` membuat `String` baru berisi salinan teks Latte. Dua titik dua di tengahnya menandakan bahwa `from` adalah fungsi milik tipe `String`, sama seperti `String::new()` di sub-bab 2.6. Variabelnya `mut`, sehingga `push_str` boleh menambahkan teks ke ujungnya, dan panjangnya bertambah dari 5 menjadi 17 byte.',
      ),

      h2('2. Stack dan heap'),
      p(
        'Kenapa `String` bisa tumbuh sedangkan `&str` tidak? Jawabannya ada di tempat penyimpanannya. Rust Book menjelaskan dua bagian memori yang dipakai program saat berjalan, yaitu stack dan heap.',
      ),
      p(
        'Stack menyimpan nilai bertumpuk seperti piring. Yang terakhir ditaruh, yang pertama diambil. Menyimpan dan mengambil di stack sangat cepat, tetapi setiap nilai harus punya ukuran tetap yang diketahui saat compile. Semua tipe di Bab 2, seperti `u32`, `f64`, `bool`, `char`, tuple, dan array, memenuhi syarat ini, dan semuanya disimpan di stack.',
      ),
      p(
        'Teks yang bisa tumbuh tidak punya ukuran tetap, jadi isinya disimpan di heap. Program meminta ruang di heap, pengatur memori mencarikan tempat kosong yang cukup besar, lalu memberikan alamatnya. Rust Book menjelaskan bahwa sebuah `String` terdiri dari tiga bagian yang disimpan di stack, yaitu pointer ke isi teks di heap, panjang teks yang sedang dipakai, dan kapasitas ruang yang sudah dipesan. Isi teksnya sendiri berada di heap.',
      ),
      table(
        ['Sifat', 'Stack', 'Heap'],
        [
          ['Ukuran data', 'Tetap, diketahui saat compile', 'Boleh tidak diketahui atau berubah'],
          [
            'Kecepatan',
            'Sangat cepat',
            'Lebih lambat, karena harus mencari ruang dan mengikuti pointer',
          ],
          [
            'Contoh di Kopi Pagi',
            '`u32` harga, `bool` member, `[u32; 7]` penjualan',
            'Isi `String` catatan pesanan, ketikan kasir',
          ],
          ['Siapa yang membereskan', 'Otomatis saat fungsi selesai', 'Itulah tugas ownership'],
        ],
      ),
      p(
        'Rust Book menyebut tujuan utama ownership adalah mengurus data di heap, yaitu mencatat siapa memakai data apa, menghindari salinan yang tidak perlu, dan membereskan data yang sudah tidak dipakai supaya memori tidak habis. Setelah memahami ownership, kamu jarang perlu memikirkan stack dan heap lagi.',
      ),

      h2('3. Tiga aturan ownership'),
      p(
        'Rust Book merangkum ownership dalam tiga aturan. Hafalkan ketiganya, karena seluruh bab ini dibangun di atasnya.',
      ),
      ul(
        'Setiap nilai di Rust punya satu pemilik.',
        'Pada satu waktu, hanya boleh ada satu pemilik.',
        'Saat pemilik keluar dari scope, nilainya dilepas.',
      ),
      p(
        'Aturan ketiga menjawab pertanyaan kapan memori `String` dikembalikan. Pada kurung kurawal penutup scope pemiliknya, Rust memanggil `drop` secara otomatis. Bahasa dengan garbage collector menunggu sampai garbage collector menemukan memori yang tidak terpakai, dan bahasa seperti C mewajibkan programmer melepasnya sendiri. Rust melepasnya tepat saat pemiliknya selesai. Program berikut memperlihatkan batas scope itu.',
      ),
      code(
        'rust',
        `
        fn main() {
            {
                let nama = String::from("Bu Rina");
                println!("Di dalam blok: {nama}");
            }
            println!("Di luar blok: {nama}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pemilik v0.1.0 (/home/dimas/belajar-rust/pemilik)
        error[E0425]: cannot find value \`nama\` in this scope
         --> src/main.rs:6:30
          |
        6 |     println!("Di luar blok: {nama}");
          |                              ^^^^
          |
        help: the binding \`nama\` is available in a different scope in the same function
         --> src/main.rs:3:13
          |
        3 |         let nama = String::from("Bu Rina");
          |             ^^^^

        For more information about this error, try \`rustc --explain E0425\`.
        error: could not compile \`pemilik\` (bin "pemilik") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Variabel `nama` adalah pemilik `String` berisi Bu Rina. Begitu blok ditutup di baris 5, `nama` keluar dari scope, dan `String` miliknya dilepas dari heap. Di baris 6 nama itu sudah tidak ada, dan `help` menjelaskan bahwa `nama` hanya tersedia di scope lain di fungsi yang sama. Ini mirip variabel blok di sub-bab 2.1. Bedanya, sekarang kamu tahu bahwa yang hilang bukan hanya namanya, tetapi juga memori di heap yang dipegangnya.',
      ),

      h2('4. Move, saat kepemilikan berpindah'),
      p(
        'Aturan kedua, hanya satu pemilik, berlaku saat sebuah `String` diberikan ke variabel lain. Dimas menyimpan pesanan, lalu memasukkannya ke antrean.',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = String::from("2 Latte untuk Dimas");
            let antrean = pesanan;
            println!("Antrean: {antrean}");
            println!("Pesanan: {pesanan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pemilik v0.1.0 (/home/dimas/belajar-rust/pemilik)
        error[E0382]: borrow of moved value: \`pesanan\`
         --> src/main.rs:5:25
          |
        2 |     let pesanan = String::from("2 Latte untuk Dimas");
          |         ------- move occurs because \`pesanan\` has type \`String\`, which does not implement the \`Copy\` trait
        3 |     let antrean = pesanan;
          |                   ------- value moved here
        4 |     println!("Antrean: {antrean}");
        5 |     println!("Pesanan: {pesanan}");
          |                         ^^^^^^^ value borrowed here after move
          |
        help: consider cloning the value if the performance cost is acceptable
          |
        3 |     let antrean = pesanan.clone();
          |                          ++++++++

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`pemilik\` (bin "pemilik") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baca ketiga labelnya dari atas. Baris 2, move terjadi karena `pesanan` bertipe `String`, yang tidak mengimplementasikan `Copy`. Baris 3, nilainya dipindahkan di sini. Baris 5, nilainya dipinjam di sini sesudah dipindahkan. Kata borrowed, dipinjam, muncul karena `println!` hanya membaca nilai tanpa mengambil kepemilikannya, dan sub-bab 4.3 membahas peminjaman ini. Yang penting sekarang, sesudah `let antrean = pesanan;`, `pesanan` tidak boleh dipakai lagi.',
      ),
      p(
        'Rust Book menjelaskan kenapa. Saat `pesanan` diberikan ke `antrean`, yang disalin hanya tiga bagian di stack, pointer, panjang, dan kapasitas. Isi teks di heap tidak disalin. Kini dua variabel menunjuk ke isi heap yang sama. Bila keduanya dianggap pemilik, keduanya akan mencoba melepas memori yang sama saat keluar dari scope, dan itulah double free. Rust mencegahnya dengan menyatakan `pesanan` tidak sah sesudah perpindahan, sehingga hanya `antrean` yang melepas memori itu. Perpindahan ini disebut move.',
      ),
      p(
        'Kembali ke nota pesanan. Menyerahkan nota ke dapur adalah move. Kasir tidak lagi memegangnya, dan compiler melarang kasir membaca nota yang sudah diserahkan. Perumpamaan ini punya batas. Nota sungguhan berpindah tempat, sedangkan isi `String` di heap tidak bergerak sama sekali, yang berpindah hanya hak milik dan alamatnya. Itulah sebabnya move sangat murah, berapa pun panjang teksnya. Rust Book menambahkan satu janji desain. Rust tidak pernah membuat salinan penuh data heap secara otomatis, jadi salinan otomatis apa pun dijamin murah.',
      ),
      p(
        'Lalu kenapa angka tidak pernah bermasalah seperti ini di Bab 2? `let salinan = jumlah;` dengan `jumlah` bertipe integer menghasilkan dua variabel yang sama-sama sah. Pesan di atas sudah memberi petunjuknya, `Copy`, dan sub-bab 4.2 membahasnya. Saran `help` untuk memakai `clone` juga dibahas di sana.',
      ),

      h2('5. Ownership dan fungsi'),
      p(
        'Rust Book menjelaskan bahwa mengirim nilai ke fungsi bekerja seperti memberikannya ke variabel. `String` yang dikirim sebagai argumen ikut berpindah ke parameter fungsi.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Latte, tanpa gula");
            kirim_ke_dapur(catatan);
            println!("Catatan kasir: {catatan}");
        }

        fn kirim_ke_dapur(catatan: String) {
            println!("Dapur menerima: {catatan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pemilik v0.1.0 (/home/dimas/belajar-rust/pemilik)
        error[E0382]: borrow of moved value: \`catatan\`
         --> src/main.rs:4:31
          |
        2 |     let catatan = String::from("Latte, tanpa gula");
          |         ------- move occurs because \`catatan\` has type \`String\`, which does not implement the \`Copy\` trait
        3 |     kirim_ke_dapur(catatan);
          |                    ------- value moved here
        4 |     println!("Catatan kasir: {catatan}");
          |                               ^^^^^^^ value borrowed here after move
          |
        note: consider changing this parameter type in function \`kirim_ke_dapur\` to borrow instead if owning the value isn't necessary
         --> src/main.rs:7:28
          |
        7 | fn kirim_ke_dapur(catatan: String) {
          |    --------------          ^^^^^^ this parameter takes ownership of the value
          |    |
          |    in this function
        help: consider cloning the value if the performance cost is acceptable
          |
        3 |     kirim_ke_dapur(catatan.clone());
          |                           ++++++++

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`pemilik\` (bin "pemilik") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error yang sama, tetapi kali ini ada `note` baru yang sangat berguna. Parameter `catatan: String` di `kirim_ke_dapur` mengambil kepemilikan nilainya, dan compiler menyarankan mengubahnya menjadi pinjaman bila fungsi tidak benar-benar perlu memiliki catatan itu. Saat `kirim_ke_dapur` selesai, parameternya keluar dari scope dan `String`-nya dilepas, sehingga di baris 4 catatan itu memang sudah tidak ada.',
      ),
      p(
        'Dengan yang kamu tahu sekarang, satu-satunya cara memakai catatan itu lagi adalah meminta fungsi mengembalikannya. Rust Book menjelaskan bahwa nilai kembalian juga memindahkan kepemilikan, kali ini dari fungsi ke pemanggilnya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Latte, tanpa gula");
            let catatan = kirim_ke_dapur(catatan);
            println!("Catatan kasir: {catatan}");
        }

        fn kirim_ke_dapur(catatan: String) -> String {
            println!("Dapur menerima: {catatan}");
            catatan
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pemilik v0.1.0 (/home/dimas/belajar-rust/pemilik)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pemilik\`
        Dapur menerima: Latte, tanpa gula
        Catatan kasir: Latte, tanpa gula
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Catatan berpindah ke `kirim_ke_dapur`, lalu berpindah kembali sebagai nilai kembalian, dan diterima `main` lewat shadowing. Programnya berjalan, tetapi Rust Book sendiri menyebut cara ini terlalu bertele-tele untuk sesuatu yang begitu umum. Bayangkan fungsi yang juga perlu mengembalikan hasil hitungan, ia harus mengembalikan tuple berisi hasil dan catatan sekaligus. Jalan keluar yang sebenarnya adalah meminjamkan catatan itu tanpa memberikan kepemilikannya, yaitu reference di sub-bab 4.3, persis seperti saran `note` di atas.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak apakah program ini ter-compile, dan bila ya, apa yang dicetaknya. Perhatikan baris ketiga baik-baik.',
      ),
      code(
        'rust',
        `
        fn main() {
            let a = String::from("Latte");
            let b = a;
            let a = String::from("Teh tarik");
            println!("a: {a}, b: {b}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pemilik v0.1.0 (/home/dimas/belajar-rust/pemilik)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pemilik\`
        a: Teh tarik, b: Latte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Program ini ter-compile. `String` berisi Latte berpindah ke `b`, sehingga `a` yang pertama tidak sah lagi. Tetapi baris ketiga bukan memakai `a` yang lama, melainkan membuat variabel `a` baru lewat shadowing dari sub-bab 2.1, dengan `String` baru berisi Teh tarik. Move membuat sebuah variabel tidak sah, tetapi tidak melarang namanya dipakai lagi untuk variabel baru.',
      ),

      h2('Rangkuman'),
      ul(
        '`&str` ditulis langsung di kode dan tidak bisa diubah. `String` menyimpan isinya di heap, sehingga bisa tumbuh dengan `push_str`.',
        'Stack menyimpan nilai berukuran tetap dan sangat cepat. Heap menyimpan data yang ukurannya bisa berubah, dan sebuah `String` adalah pointer, panjang, dan kapasitas di stack yang menunjuk isi teks di heap.',
        'Tiga aturan ownership, setiap nilai punya pemilik, hanya satu pemilik pada satu waktu, dan nilai dilepas saat pemiliknya keluar dari scope.',
        'Memberikan `String` ke variabel lain atau ke parameter fungsi memindahkan kepemilikan. Variabel lama tidak sah lagi, dan memakainya menghasilkan `E0382`.',
        'Nilai kembalian juga memindahkan kepemilikan. Mengembalikan setiap nilai yang dipinjamkan ke fungsi itu bertele-tele, dan reference di sub-bab 4.3 adalah jalan keluarnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kopi Pagi punya dua printer pesanan, satu di dapur dan satu di bar. Dimas menulis fungsi `cetak` lalu memanggilnya di dalam perulangan, sekali untuk setiap printer.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Latte, tanpa gula");
            for printer in ["dapur", "bar"] {
                cetak(printer, catatan);
            }
        }

        fn cetak(printer: &str, catatan: String) {
            println!("Printer {printer}: {catatan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pemilik v0.1.0 (/home/dimas/belajar-rust/pemilik)
        error[E0382]: use of moved value: \`catatan\`
         --> src/main.rs:4:24
          |
        2 |     let catatan = String::from("Latte, tanpa gula");
          |         ------- move occurs because \`catatan\` has type \`String\`, which does not implement the \`Copy\` trait
        3 |     for printer in ["dapur", "bar"] {
          |     ------------------------------- inside of this loop
        4 |         cetak(printer, catatan);
          |                        ^^^^^^^ value moved here, in previous iteration of loop
          |
        note: consider changing this parameter type in function \`cetak\` to borrow instead if owning the value isn't necessary
         --> src/main.rs:8:34
          |
        8 | fn cetak(printer: &str, catatan: String) {
          |    ----- in this function        ^^^^^^ this parameter takes ownership of the value
        help: consider cloning the value if the performance cost is acceptable
          |
        4 |         cetak(printer, catatan.clone());
          |                               ++++++++

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`pemilik\` (bin "pemilik") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di dalam kode hanya ada satu pemanggilan `cetak`, tetapi perulangan menjalankannya dua kali. Label tanda topi menjelaskan hal yang tidak terlihat dari kodenya, nilainya dipindahkan di sini pada iterasi sebelumnya. Pada iterasi pertama, catatan berpindah ke printer dapur dan dilepas saat `cetak` selesai. Pada iterasi kedua tidak ada lagi yang bisa dikirim ke bar. Compiler menangkap ini saat compile, padahal kesalahannya baru akan terjadi pada putaran kedua.',
      ),
      p(
        'Dengan alat sub-bab ini, perbaikannya adalah meminta `cetak` mengembalikan catatan dan menyimpannya lagi di variabel `mut` sebelum putaran berikutnya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut catatan = String::from("Latte, tanpa gula");
            for printer in ["dapur", "bar"] {
                catatan = cetak(printer, catatan);
            }
            println!("Arsip kasir: {catatan}");
        }

        fn cetak(printer: &str, catatan: String) -> String {
            println!("Printer {printer}: {catatan}");
            catatan
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pemilik v0.1.0 (/home/dimas/belajar-rust/pemilik)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pemilik\`
        Printer dapur: Latte, tanpa gula
        Printer bar: Latte, tanpa gula
        Arsip kasir: Latte, tanpa gula
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kedua printer mencetak, dan catatan masih ada untuk arsip kasir. Program ini benar, tetapi bentuknya canggung. Sebuah fungsi yang hanya membaca catatan dipaksa menerima lalu mengembalikannya, dan pemanggilnya harus menangkapnya lagi. Perhatikan juga bahwa parameter `printer` bertipe `&str` tidak pernah bermasalah, padahal ia juga teks. Tanda dan di depan `str` itulah yang membuatnya berbeda, dan sub-bab 4.3 mengungkap artinya sekaligus memperbaiki program ini menjadi lebih sederhana.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Hampir semua pesan di sub-bab ini adalah `E0382`, dengan tiga label yang selalu bisa dibaca dengan urutan yang sama. Tanda minus pertama menyebut kenapa move terjadi, karena tipenya tidak `Copy`. Tanda minus kedua menunjuk tempat nilai dipindahkan. Tanda topi menunjuk tempat nilai dipakai sesudahnya. Begitu ketiganya ditemukan, perbaikannya biasanya salah satu dari tiga, yaitu pinjamkan alih-alih pindahkan, kembalikan nilainya, atau buat salinan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`borrow of moved value` sesudah `let b = a;`',
            '`String` sudah berpindah ke variabel lain',
            'Pakai variabel tujuan, atau pinjamkan dengan reference di sub-bab 4.3',
          ],
          [
            '`borrow of moved value` sesudah memanggil fungsi',
            'Parameter fungsi bertipe `String` mengambil kepemilikan',
            'Ikuti `note`, ubah parameter menjadi pinjaman, atau kembalikan nilainya',
          ],
          [
            '`use of moved value` dengan `in previous iteration of loop`',
            'Nilai dipindahkan di dalam perulangan, sehingga putaran berikutnya tidak punya apa-apa',
            'Pinjamkan, atau kembalikan nilai di setiap putaran',
          ],
          [
            '`no method named` `push_str` `found for reference` `&str`',
            'Mencoba mengubah string literal',
            'Buat `String`, misalnya `String::from("Latte")`',
          ],
          [
            '`cannot find value` `nama` `in this scope`',
            'Pemilik sudah keluar dari scope dan nilainya dilepas',
            'Buat variabel di scope yang mencakup semua pemakaiannya',
          ],
        ],
      ),
      p(
        'Saran `help` untuk `clone` muncul di hampir setiap `E0382`, dengan syarat bila biaya kinerjanya bisa diterima. Saran itu selalu membuat program ter-compile, dan justru karena itu perlu dipertimbangkan, bukan langsung diikuti. Sub-bab 4.2 menjelaskan apa yang sebenarnya dikerjakan `clone` dan kapan ia pilihan yang tepat.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira `let b = a;` untuk `String` membuat dua salinan',
            'Untuk angka, itulah yang terjadi',
            'Kepemilikan berpindah, dan `a` tidak boleh dipakai lagi',
          ],
          [
            'Memberi semua parameter teks tipe `String`',
            'Teks yang dipakai memang `String`',
            'Setiap pemanggilan memindahkan teksnya, dan pemanggil kehilangan nilainya',
          ],
          [
            'Menambahkan `.clone()` setiap kali muncul `E0382`',
            'Error-nya langsung hilang',
            'Setiap `clone` menyalin isi heap. Sering kali yang dibutuhkan hanya pinjaman',
          ],
          [
            'Mengira `drop` harus dipanggil sendiri seperti di C',
            'Memori di heap harus dikembalikan',
            'Rust memanggil `drop` otomatis saat pemilik keluar dari scope',
          ],
        ],
      ),
      p(
        'Kesalahan pertama adalah akar dari hampir semua kebingungan di awal belajar ownership. Kebiasaan dari bahasa lain mengatakan bahwa memberi nilai ke variabel lain berarti membuat salinan. Di Rust, untuk tipe yang menyimpan data di heap, artinya menyerahkan. Begitu pergeseran cara pandang ini terjadi, pesan `E0382` berubah dari teka-teki menjadi penjelasan yang wajar.',
      ),
      callout(
        'tip',
        'Tanyakan siapa pemiliknya',
        'Setiap kali menulis `let b = a;` atau mengirim variabel ke fungsi, tanyakan apakah tipenya menyimpan data di heap. Bila ya, nilai itu berpindah, dan variabel asalnya selesai sampai di situ.',
      ),

      references(
        {
          label: 'What Is Ownership?',
          href: 'https://doc.rust-lang.org/stable/book/ch04-01-what-is-ownership.html',
          source: 'The Rust Programming Language',
          note: 'Stack dan heap, tiga aturan ownership, move, dan ownership dalam fungsi',
        },
        {
          label: 'Struct String',
          href: 'https://doc.rust-lang.org/std/string/struct.String.html',
          source: 'The Rust Standard Library',
          note: 'Pointer, panjang, kapasitas, dan push_str',
        },
        {
          label: 'E0382',
          href: 'https://doc.rust-lang.org/error_codes/E0382.html',
          source: 'Rust Compiler Error Index',
        },
      ),
    ],
  ),
  written(
    'clone-dan-copy',
    'Clone dan Copy',
    15,
    'Membuat salinan penuh sebuah String dengan clone, kenapa angka, bool, char, dan tuple berisi angka disalin otomatis lewat Copy, kapan tuple dan array ikut berpindah, dan cara memilih antara clone dan cara lain.',
    [
      p(
        'Di sub-bab 4.1, setiap kali sebuah `String` dipakai sesudah berpindah, compiler menawarkan saran yang sama, `consider cloning the value`. Dimas mulai bertanya-tanya. Bila menambahkan `.clone()` selalu menghilangkan error, kenapa tidak dipakai saja di mana-mana? Dan kenapa harga, jumlah gelas, atau tuple menu di sub-bab 3.5 tidak pernah butuh `.clone()`, padahal semuanya juga diberikan ke variabel dan fungsi lain?',
      ),
      p(
        'Dua pertanyaan itu punya jawaban yang saling berkaitan. Rust membedakan nilai yang murah disalin, yang disalin otomatis, dari nilai yang mahal disalin, yang hanya disalin bila kamu memintanya dengan jelas. Sub-bab ini mengikuti bagian Clone dan Copy di Rust Book bab 4.',
      ),

      terms(
        {
          term: '`clone`',
          meaning:
            'Method yang membuat salinan penuh sebuah nilai, termasuk data di heap. `catatan.clone()` menghasilkan `String` baru dengan isi teks yang sama tetapi disimpan di tempat lain di heap, sehingga keduanya bisa dipakai dan diubah sendiri-sendiri.',
        },
        {
          term: 'deep copy',
          meaning:
            'Salinan yang ikut menyalin data yang ditunjuk pointer, bukan hanya pointer-nya. `clone` pada `String` adalah deep copy. Rust Book menegaskan bahwa Rust tidak pernah membuat deep copy secara otomatis, jadi setiap deep copy terlihat jelas di kode sebagai `.clone()`.',
        },
        {
          term: '`Copy`',
          meaning:
            'Tanda khusus pada tipe yang seluruh datanya ada di stack dan murah disalin, misalnya `u32`. Nilai bertipe `Copy` tidak berpindah saat diberikan ke variabel atau fungsi lain, melainkan disalin, sehingga variabel asalnya tetap sah. Rust Book menyebutnya sebuah trait, konsep yang dibahas di Rust Menengah.',
        },
        {
          term: 'trait',
          meaning:
            'Kemampuan yang dimiliki sebuah tipe, misalnya kemampuan disalin otomatis (`Copy`) atau dicetak dengan kurung kurawal (`Display`). Pesan compiler sering menyebut trait, seperti does not implement the `Copy` trait. Untuk sekarang, baca kalimat itu sebagai "tipe ini tidak punya kemampuan disalin otomatis".',
        },
        {
          term: 'tipe yang `Copy`',
          meaning:
            'Rust Book mendaftarnya, yaitu semua integer, `bool`, semua float, `char`, dan tuple yang semua isinya `Copy`. Array yang elemennya `Copy` juga `Copy`. `&str` termasuk, karena yang disalin hanya pinjamannya, bukan teksnya. `String` tidak termasuk.',
        },
      ),

      h2('1. clone, salinan penuh'),
      p(
        'Buat project baru bernama `salin`. Dimas ingin catatan untuk dapur berisi keterangan tambahan, sementara catatan kasir tetap seperti semula.',
      ),
      code(
        'text',
        `
        $ cargo new salin
            Creating binary (application) \`salin\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd salin
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Latte");
            let mut untuk_dapur = catatan.clone();
            untuk_dapur.push_str(", tanpa gula");
            println!("Kasir: {catatan}");
            println!("Dapur: {untuk_dapur}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling salin v0.1.0 (/home/dimas/belajar-rust/salin)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/salin\`
        Kasir: Latte
        Dapur: Latte, tanpa gula
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`catatan.clone()` meminta ruang baru di heap, menyalin isi teks Latte ke sana, lalu menyerahkan `String` baru itu kepada `untuk_dapur`. Kini ada dua `String` dengan dua pemilik, masing-masing dengan isi di tempat berbeda. Mengubah `untuk_dapur` sama sekali tidak menyentuh `catatan`. Kedua variabel sah sampai akhir `main`, dan masing-masing melepas memorinya sendiri.',
      ),
      p(
        'Rust Book menyebut setiap pemanggilan `clone` sebagai tanda visual bahwa ada pekerjaan yang mungkin mahal. Untuk teks lima huruf, biayanya tidak terasa. Untuk teks atau kumpulan data yang besar, setiap `clone` berarti menyalin semuanya. Karena Rust tidak pernah membuat salinan seperti ini diam-diam, kamu selalu bisa menemukan setiap salinan mahal di programmu hanya dengan mencari kata `clone`.',
      ),

      h2('2. Copy, kenapa angka tidak pernah berpindah'),
      p(
        'Sejak Bab 2, kamu memberikan angka ke variabel lain dan ke fungsi tanpa masalah apa pun. Program berikut memberikan lima jenis nilai ke variabel baru, lalu memakai yang lama dan yang baru sekaligus.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga: u32 = 22_000;
            let member = true;
            let ukuran = 'L';
            let menu = ("Latte", 22_000);
            let stok = [10, 8, 12];
            let harga_salinan = harga;
            let member_salinan = member;
            let ukuran_salinan = ukuran;
            let menu_salinan = menu;
            let stok_salinan = stok;
            println!("Asli: {harga} {member} {ukuran} {menu:?} {stok:?}");
            println!(
                "Salinan: {harga_salinan} {member_salinan} {ukuran_salinan} {menu_salinan:?} {stok_salinan:?}"
            );
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling salin v0.1.0 (/home/dimas/belajar-rust/salin)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/salin\`
        Asli: 22000 true L ("Latte", 22000) [10, 8, 12]
        Salinan: 22000 true L ("Latte", 22000) [10, 8, 12]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tidak ada satu pun error. Semua tipe ini punya trait `Copy`. Rust Book menjelaskan alasannya. Nilai seperti `u32` ukurannya diketahui saat compile dan seluruhnya berada di stack, sehingga menyalinnya sama murahnya dengan menyalin pointer. Untuk tipe seperti ini tidak ada beda antara shallow copy, yang hanya menyalin pointer, dan deep copy, dan tidak ada alasan untuk membuat variabel asalnya tidak sah.',
      ),
      p(
        'Tuple `("Latte", 22_000)` juga `Copy`, karena kedua isinya `Copy`. Angka jelas `Copy`. Teks `"Latte"` bertipe `&str`, dan `&str` juga `Copy`, karena yang disalin hanya pinjaman ke teks yang tersimpan di dalam executable, bukan teksnya. Array `[10, 8, 12]` berisi integer, jadi juga `Copy`. Inilah sebabnya `let (nama, harga) = MENU[i];` di program kasir sub-bab 3.5 bekerja tanpa keluhan. Setiap tuple menu disalin, dan `MENU` tetap utuh.',
      ),
      p(
        'Aturan yang sama berlaku untuk fungsi. Fungsi `subtotal(harga: u32, jumlah: u32)` di Bab 3 menerima salinan, sehingga `harga` dan `jumlah` di pemanggil tetap bisa dipakai sesudahnya. `String` yang dikirim ke fungsi berpindah, sedangkan `u32` disalin. Satu-satunya pembedanya adalah apakah tipenya `Copy`.',
      ),
      table(
        ['Tipe', '`Copy`?', 'Akibatnya saat `let b = a;`'],
        [
          ['`u32`, `i32`, `f64`, `bool`, `char`', 'Ya', 'Disalin, `a` tetap sah'],
          ['`&str`, misalnya `"Latte"`', 'Ya', 'Pinjamannya disalin, teksnya tidak'],
          ['`(&str, u32)`, `[u32; 3]`', 'Ya, karena semua isinya `Copy`', 'Disalin, `a` tetap sah'],
          ['`String`', 'Tidak', 'Berpindah, `a` tidak sah lagi'],
          [
            '`(String, u32)`, `[String; 2]`',
            'Tidak, karena ada isinya yang bukan `Copy`',
            'Berpindah seluruhnya',
          ],
        ],
      ),

      h2('3. Tuple dan array yang berisi String'),
      p(
        'Rust Book menjelaskan bahwa tuple hanya `Copy` bila semua isinya `Copy`. Begitu satu bagian adalah `String`, seluruh tuple ikut berpindah.',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = (String::from("Latte"), 2);
            let salinan = pesanan;
            println!("{pesanan:?} {salinan:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling salin v0.1.0 (/home/dimas/belajar-rust/salin)
        error[E0382]: borrow of moved value: \`pesanan\`
         --> src/main.rs:4:16
          |
        2 |     let pesanan = (String::from("Latte"), 2);
          |         ------- move occurs because \`pesanan\` has type \`(String, i32)\`, which does not implement the \`Copy\` trait
        3 |     let salinan = pesanan;
          |                   ------- value moved here
        4 |     println!("{pesanan:?} {salinan:?}");
          |                ^^^^^^^ value borrowed here after move
          |
        help: consider cloning the value if the performance cost is acceptable
          |
        3 |     let salinan = pesanan.clone();
          |                          ++++++++

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`salin\` (bin "salin") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Label pertama menyebut tipenya `(String, i32)`, dan karena ada `String` di dalamnya, tuple itu tidak `Copy`. Angka 2 di tuple ini sebenarnya `Copy`, tetapi yang dinilai adalah tuple sebagai satu kesatuan. Satu bagian yang bukan `Copy` cukup untuk membuat seluruhnya berpindah.',
      ),
      p(
        'Masalahnya menjadi lebih menarik saat tuple seperti itu disimpan di array. Bayangkan menu dari sub-bab 3.5 ditulis dengan `String`, bukan `&str`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let menu = [
                (String::from("Latte"), 22_000),
                (String::from("Teh tarik"), 15_000),
            ];
            let (nama, harga) = menu[0];
            println!("{nama} {harga}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling salin v0.1.0 (/home/dimas/belajar-rust/salin)
        error[E0508]: cannot move out of type \`[(String, i32); 2]\`, a non-copy array
         --> src/main.rs:6:25
          |
        6 |     let (nama, harga) = menu[0];
          |          ----           ^^^^^^^ cannot move out of here
          |          |
          |          data moved here because \`nama\` has type \`String\`, which does not implement the \`Copy\` trait
          |
        help: consider borrowing the pattern binding
          |
        6 |     let (ref nama, harga) = menu[0];
          |          +++

        For more information about this error, try \`rustc --explain E0508\`.
        error: could not compile \`salin\` (bin "salin") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Mengambil `String` dari dalam array berarti memindahkannya keluar, dan itu akan meninggalkan lubang di array. Elemen pertama tidak lagi punya nama, padahal array harus selalu utuh. Rust menolaknya dengan `E0508`, tidak bisa memindahkan keluar dari array yang bukan `Copy`. Saran `help` memakai kata kunci `ref`, yang tidak dibahas di jalur ini karena reference di sub-bab 4.3 adalah cara yang lebih umum. Untuk sekarang ada dua jalan. Ambil salinan dengan `menu[0].clone()`, atau, seperti sub-bab 3.5, simpan nama menu sebagai `&str` yang memang `Copy`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let menu = [
                (String::from("Latte"), 22_000),
                (String::from("Teh tarik"), 15_000),
            ];
            let (nama, harga) = menu[0].clone();
            println!("{nama} {harga}");
            println!("Menu masih utuh: {menu:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling salin v0.1.0 (/home/dimas/belajar-rust/salin)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/salin\`
        Latte 22000
        Menu masih utuh: [("Latte", 22000), ("Teh tarik", 15000)]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`clone` di sini menyalin seluruh tuple pertama, termasuk `String` di dalamnya, lalu salinan itulah yang dibongkar. Array asli tidak tersentuh dan masih bisa dicetak utuh. Cara ini benar, tetapi setiap pengambilan menu menyalin teks nama menu, padahal yang dibutuhkan hanya membacanya. Itulah alasan sub-bab 3.5 memilih `&str` untuk nama menu yang tidak pernah berubah.',
      ),

      h2('4. Kapan clone, kapan tidak'),
      p(
        'Kini kamu punya gambaran lengkapnya. Tipe `Copy` disalin otomatis karena murah. Tipe lain berpindah, dan bila kamu butuh salinannya, kamu harus memintanya dengan `clone`. Rust Book menyebut ini sebagai keputusan desain yang disengaja, supaya setiap salinan mahal terlihat di kode.',
      ),
      table(
        ['Situasi', 'Pilihan yang tepat', 'Alasannya'],
        [
          [
            'Butuh dua versi yang akan diubah sendiri-sendiri',
            '`clone`',
            'Seperti catatan dapur di bagian 1. Memang perlu dua salinan',
          ],
          [
            'Hanya perlu membaca nilai di tempat lain',
            'Pinjamkan, sub-bab 4.3',
            'Tidak ada yang perlu disalin',
          ],
          [
            'Fungsi perlu memakai nilai lalu mengembalikannya',
            'Pinjamkan, sub-bab 4.3 dan 4.4',
            'Lebih sederhana daripada mengirim dan mengembalikan kepemilikan',
          ],
          [
            'Teks tetap yang ditulis di kode, seperti nama menu',
            '`&str`',
            '`Copy`, tanpa memesan ruang di heap',
          ],
          ['Angka, `bool`, `char`', 'Tidak perlu apa-apa', 'Sudah `Copy`'],
        ],
      ),
      p(
        'Saran `consider cloning` di pesan `E0382` selalu menyertakan syarat, if the performance cost is acceptable, bila biaya kinerjanya bisa diterima. Syarat itu bukan basa-basi. Menambahkan `clone` hanya untuk membungkam compiler sering berarti menyalin data yang sebenarnya cukup dibaca. Untuk program kasir dengan teks pendek, biaya itu kecil. Kebiasaannya yang perlu dihindari, karena kebiasaan yang sama di program yang mengolah ribuan transaksi menjadi lambat tanpa alasan yang jelas.',
      ),

      h2('Coba sendiri'),
      p(
        'Tebak apakah program ini ter-compile. Dimas memindahkan catatan ke antrean, lalu baru teringat perlu salinan untuk arsip.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Latte");
            let antrean = catatan;
            let arsip = catatan.clone();
            println!("{antrean} {arsip}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling salin v0.1.0 (/home/dimas/belajar-rust/salin)
        error[E0382]: borrow of moved value: \`catatan\`
         --> src/main.rs:4:17
          |
        2 |     let catatan = String::from("Latte");
          |         ------- move occurs because \`catatan\` has type \`String\`, which does not implement the \`Copy\` trait
        3 |     let antrean = catatan;
          |                   ------- value moved here
        4 |     let arsip = catatan.clone();
          |                 ^^^^^^^ value borrowed here after move
          |
        help: consider cloning the value if the performance cost is acceptable
          |
        3 |     let antrean = catatan.clone();
          |                          ++++++++

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`salin\` (bin "salin") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tidak ter-compile. `clone` juga harus membaca isi `catatan`, dan isinya sudah berpindah ke `antrean` di baris 3. Urutan menentukan segalanya. Salinan harus dibuat sebelum perpindahan, dan saran `help` menunjuk persis ke sana, baris 3. Alternatif lain yang sama benarnya adalah membuat salinan dari pemilik barunya, `let arsip = antrean.clone();`.',
      ),

      h2('Rangkuman'),
      ul(
        '`clone` membuat salinan penuh, termasuk data di heap, sehingga dua nilai bisa dipakai dan diubah sendiri-sendiri. Setiap `clone` terlihat di kode dan mungkin mahal.',
        'Tipe `Copy` disalin otomatis saat diberikan ke variabel atau fungsi, sehingga variabel asalnya tetap sah. Integer, float, `bool`, `char`, dan `&str` termasuk `Copy`.',
        'Tuple dan array hanya `Copy` bila semua isinya `Copy`. Satu `String` di dalamnya membuat seluruhnya berpindah.',
        'Mengambil `String` dari dalam array ditolak dengan `E0508`. Ambil salinannya dengan `clone`, atau simpan teks tetap sebagai `&str`.',
        'Pakai `clone` saat memang butuh dua versi yang berbeda. Bila hanya perlu membaca, pinjamkan dengan reference.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas membuat salinan catatan untuk dapur sebelum pelanggan selesai bicara. Sesaat kemudian pelanggan menambahkan permintaan, dan Dimas menambahkannya ke catatan kasir.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut catatan = String::from("Latte");
            let untuk_dapur = catatan.clone();
            catatan.push_str(", tanpa gula");
            println!("Dapur: {untuk_dapur}");
            println!("Kasir: {catatan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling salin v0.1.0 (/home/dimas/belajar-rust/salin)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/salin\`
        Dapur: Latte
        Kasir: Latte, tanpa gula
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dapur membuat Latte dengan gula, dan pelanggan mengembalikannya. Program ini tidak salah menurut compiler, dan juga tidak menghasilkan warning. Masalahnya ada di pemahaman tentang `clone`. Salinan adalah potret pada saat salinan dibuat. Perubahan pada aslinya sesudah itu tidak ikut terbawa, karena keduanya memang dua `String` yang terpisah di heap.',
      ),
      p(
        'Ada dua perbaikan. Yang langsung adalah membuat salinan sesudah catatan lengkap. Yang lebih baik adalah tidak membuat salinan sama sekali. Dapur hanya perlu membaca catatan, jadi yang dibutuhkan adalah pinjaman ke satu-satunya catatan, sehingga apa pun yang dibaca dapur selalu versi terbaru. Itulah reference di sub-bab 4.3. Pelajaran umumnya, setiap `clone` menciptakan dua versi data yang sama-sama dianggap benar, dan dua versi seperti itu cepat atau lambat akan berbeda isinya.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Semua pesan di sub-bab ini sudah kamu lihat di atas. Yang perlu diingat adalah cara membaca kata `Copy` di dalamnya. Setiap kali pesan berbunyi does not implement the `Copy` trait, compiler sedang menjelaskan kenapa nilai itu berpindah alih-alih disalin, dan tipe yang disebut sesudah has type adalah tempat mencari bagian yang bukan `Copy`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`move occurs because` `pesanan` `has type` `(String, i32)`',
            'Tuple berisi `String`, sehingga tidak `Copy`',
            'Pakai salah satu saja sesudah perpindahan, atau `clone` bila memang perlu dua',
          ],
          [
            '`cannot move out of type` `[(String, i32); 2]`, `a non-copy array`',
            'Mengambil `String` keluar dari array',
            '`menu[0].clone()`, atau simpan teks sebagai `&str`',
          ],
          [
            '`borrow of moved value` di baris `.clone()`',
            '`clone` dipanggil sesudah nilainya berpindah',
            'Panggil `clone` sebelum perpindahan, atau dari pemilik barunya',
          ],
          [
            '`help: consider borrowing the pattern binding` dengan `ref`',
            'Saran untuk tidak memindahkan isi array',
            'Lewati saran ini untuk sekarang. Pakai `clone` atau reference',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menambahkan `.clone()` setiap kali compiler menolak',
            'Error-nya selalu hilang',
            'Data disalin padahal sering hanya perlu dibaca, dan muncul dua versi yang bisa berbeda',
          ],
          [
            'Mengira perubahan pada aslinya ikut ke salinan',
            'Keduanya berasal dari nilai yang sama',
            'Salinan adalah potret. Sesudah `clone`, keduanya terpisah sepenuhnya',
          ],
          [
            'Mengira tuple berisi angka dan `String` disalin sebagian',
            'Bagian angkanya `Copy`',
            'Tuple dinilai sebagai satu kesatuan. Satu bagian bukan `Copy`, seluruhnya berpindah',
          ],
          [
            'Memakai `String` untuk teks yang tidak pernah berubah',
            '`String` terasa lebih "lengkap"',
            'Teks tetap lebih ringan sebagai `&str`, dan `Copy`',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling umum sekaligus paling sulit dihilangkan, karena hasilnya langsung terasa benar. Biasakan berhenti sebentar sebelum mengetik `.clone()` dan tanyakan apakah bagian program yang menerima nilai itu akan mengubahnya. Bila tidak, yang ia butuhkan hampir pasti pinjaman, bukan salinan.',
      ),
      callout(
        'info',
        'Kenapa Rust tidak menyalin otomatis seperti bahasa lain',
        'Di banyak bahasa, memberikan teks ke variabel lain bisa diam-diam menyalin seluruh isinya, atau diam-diam berbagi isi yang sama. Keduanya menyembunyikan biaya atau perilaku dari pembaca kode. Rust Book menjelaskan bahwa Rust tidak pernah membuat deep copy otomatis, sehingga salinan otomatis apa pun dijamin murah, dan salinan mahal selalu tertulis sebagai `clone`.',
      ),

      references(
        {
          label: 'What Is Ownership?',
          href: 'https://doc.rust-lang.org/stable/book/ch04-01-what-is-ownership.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Variables and Data Interacting with Clone dan bagian Stack-Only Data',
        },
        {
          label: 'Trait Copy',
          href: 'https://doc.rust-lang.org/std/marker/trait.Copy.html',
          source: 'The Rust Standard Library',
          note: 'Beda Copy dan Clone, dan tipe yang mengimplementasikan Copy',
        },
        {
          label: 'Trait Clone',
          href: 'https://doc.rust-lang.org/std/clone/trait.Clone.html',
          source: 'The Rust Standard Library',
        },
        {
          label: 'E0508',
          href: 'https://doc.rust-lang.org/error_codes/E0508.html',
          source: 'Rust Compiler Error Index',
        },
      ),
    ],
  ),
  written(
    'reference-dan-borrowing',
    'Reference dan Borrowing',
    15,
    'Meminjamkan nilai ke fungsi dengan tanda dan tanpa memindahkan kepemilikannya, banyak pinjaman baca sekaligus, kenapa pinjaman biasa tidak boleh mengubah, dan bagaimana compiler menjamin sebuah reference tidak pernah menunjuk ke nilai yang sudah dilepas.',
    [
      p(
        'Studi kasus sub-bab 4.1 berakhir dengan program yang benar tetapi canggung. Fungsi `cetak` menerima catatan, mencetaknya, lalu mengembalikannya lagi, hanya supaya `main` bisa memakai catatan itu di putaran berikutnya. Kembali ke nota di meja kasir, ini seperti menyerahkan nota asli ke dapur, menunggu dapur selesai membaca, lalu memintanya kembali, setiap kali ada pesanan.',
      ),
      p(
        'Di dunia nyata, kasir cukup memperlihatkan notanya. Dapur membaca, dan nota tetap di tangan kasir. Rust punya cara yang sama, yaitu reference. Rust Book menyebut tindakan membuat reference sebagai borrowing, meminjam. Seperti di kehidupan sehari-hari, bila seseorang memiliki sesuatu, kamu bisa meminjamnya, dan sesudah selesai kamu harus mengembalikannya. Kamu tidak pernah memilikinya.',
      ),

      terms(
        {
          term: 'reference',
          meaning:
            'Nilai yang menunjuk ke nilai lain tanpa memilikinya, ditulis dengan tanda dan di depan nama variabel, misalnya `&catatan`. Rust Book menjelaskan bahwa reference mirip pointer, berisi alamat yang bisa diikuti untuk sampai ke datanya. Bedanya, reference dijamin selalu menunjuk ke nilai yang sah selama reference itu dipakai.',
        },
        {
          term: 'borrowing',
          meaning:
            'Tindakan membuat reference. Nilai yang dipinjam tetap dimiliki pemiliknya, dan saat reference berhenti dipakai, nilai itu tidak ikut dilepas. Itu sebabnya fungsi yang menerima pinjaman tidak perlu mengembalikan apa pun untuk menyerahkan kembali kepemilikannya.',
        },
        {
          term: '`&String`',
          meaning:
            'Tipe "reference ke `String`". Parameter `catatan: &String` menerima pinjaman sebuah `String`, bukan `String` itu sendiri. Di pemanggil, argumennya ditulis `&catatan`. Tanda dan muncul di dua tempat, di tipe parameter dan di argumen.',
        },
        {
          term: 'immutable reference',
          meaning:
            'Reference biasa yang hanya boleh membaca. Rust Book menyebut reference, seperti variabel, tidak bisa diubah secara bawaan. Boleh ada banyak immutable reference ke nilai yang sama sekaligus, karena tidak ada yang bisa mengganggu yang lain hanya dengan membaca.',
        },
        {
          term: 'dangling reference',
          meaning:
            'Reference yang menunjuk ke memori yang sudah dilepas, dibaca "deng-gling". Di bahasa yang memakai pointer, ini kesalahan umum yang bisa membaca data milik orang lain. Rust Book menegaskan bahwa compiler Rust menjamin dangling reference tidak pernah terjadi.',
        },
        {
          term: 'lifetime',
          meaning:
            'Rentang waktu sebuah reference sah, dari dibuat sampai terakhir dipakai. Compiler memeriksa bahwa nilai yang dipinjam hidup minimal selama pinjamannya. Lifetime biasanya tidak perlu ditulis, dan cara menuliskannya sendiri dibahas di Rust Menengah. Kata ini sering muncul di pesan error tentang reference.',
        },
      ),

      h2('1. Meminjam dengan tanda dan'),
      p(
        'Buat project baru bernama `pinjam`. Program pertamanya mengikuti contoh Rust Book, sebuah fungsi yang menghitung panjang catatan tanpa mengambil kepemilikannya.',
      ),
      code(
        'text',
        `
        $ cargo new pinjam
            Creating binary (application) \`pinjam\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd pinjam
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Latte, tanpa gula");
            let panjang = panjang_catatan(&catatan);
            println!("Catatan \\"{catatan}\\" panjangnya {panjang} byte");
        }

        fn panjang_catatan(catatan: &String) -> usize {
            catatan.len()
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pinjam v0.1.0 (/home/dimas/belajar-rust/pinjam)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/pinjam\`
        Catatan "Latte, tanpa gula" panjangnya 17 byte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Perhatikan dua tanda dan di program ini. Di pemanggilan, `&catatan` membuat reference yang menunjuk ke `catatan` tanpa memilikinya. Di signature, `catatan: &String` menyatakan bahwa parameter ini adalah reference ke `String`. Di dalam fungsi, reference dipakai seperti nilai biasa, `catatan.len()`. Tanda kutip ganda di dalam format string ditulis dengan garis miring terbalik di depannya, `\\"`, supaya tidak dianggap akhir teks.',
      ),
      p(
        'Yang terpenting, `catatan` masih dipakai di `println!` sesudah pemanggilan fungsi, dan compiler tidak mengeluh. Rust Book menjelaskan alasannya. Karena reference tidak memiliki nilainya, nilai itu tidak dilepas saat reference berhenti dipakai. Saat `panjang_catatan` selesai, parameter `catatan` keluar dari scope, tetapi `String`-nya tetap hidup, karena pemiliknya masih `catatan` di `main`.',
      ),

      h2('2. Memperbaiki program dua printer'),
      p(
        'Kini program dua printer dari studi kasus sub-bab 4.1 bisa ditulis dengan cara yang wajar. `cetak` cukup meminjam catatan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Latte, tanpa gula");
            for printer in ["dapur", "bar"] {
                cetak(printer, &catatan);
            }
            println!("Arsip kasir: {catatan}");
        }

        fn cetak(printer: &str, catatan: &String) {
            println!("Printer {printer}: {catatan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pinjam v0.1.0 (/home/dimas/belajar-rust/pinjam)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pinjam\`
        Printer dapur: Latte, tanpa gula
        Printer bar: Latte, tanpa gula
        Arsip kasir: Latte, tanpa gula
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Keluarannya sama persis dengan versi sub-bab 4.1, tetapi `catatan` tidak perlu `mut`, `cetak` tidak perlu mengembalikan apa pun, dan tidak ada nilai yang ditangkap ulang. Setiap putaran perulangan membuat pinjaman baru, `&catatan`, dan pinjaman itu berakhir saat `cetak` selesai. Pemiliknya tidak pernah berganti.',
      ),
      p(
        'Kini kamu juga bisa membaca parameter `printer: &str` dengan benar. Tanda dan di depan `str` berarti `printer` juga reference, pinjaman ke teks yang tersimpan di executable. Itu sebabnya `&str` tidak pernah berpindah dan selalu `Copy`, seperti dijelaskan di sub-bab 4.2. Hubungan antara `&str` dan `&String` dibahas tuntas di sub-bab 4.5 dan 4.6.',
      ),

      h2('3. Banyak pinjaman baca sekaligus'),
      p('Sebuah nilai boleh dipinjam untuk dibaca oleh beberapa reference pada saat yang sama.'),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Latte");
            let untuk_dapur = &catatan;
            let untuk_bar = &catatan;
            println!("Dapur: {untuk_dapur}, bar: {untuk_bar}, kasir: {catatan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pinjam v0.1.0 (/home/dimas/belajar-rust/pinjam)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pinjam\`
        Dapur: Latte, bar: Latte, kasir: Latte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tiga nama, satu `String`. `untuk_dapur` dan `untuk_bar` adalah dua reference ke `catatan` yang sama, dan pemiliknya sendiri juga masih bisa membacanya. Rust Book menjelaskan bahwa banyak immutable reference diizinkan karena tidak ada satu pun pembaca yang bisa memengaruhi pembaca lain. Bandingkan dengan studi kasus `clone` di sub-bab 4.2. Di sana dapur memegang salinan yang ketinggalan zaman. Dengan reference, dapur membaca catatan yang sama dengan kasir, jadi tidak ada versi yang bisa berbeda.',
      ),

      h2('4. Pinjaman biasa tidak boleh mengubah'),
      p(
        'Bagaimana bila fungsi yang meminjam mencoba menambahkan keterangan ke catatan? Rust Book memberi contoh yang persis seperti ini, dengan peringatan bahwa hasilnya tidak akan berjalan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Latte");
            tambah_keterangan(&catatan);
            println!("{catatan}");
        }

        fn tambah_keterangan(catatan: &String) {
            catatan.push_str(", tanpa gula");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pinjam v0.1.0 (/home/dimas/belajar-rust/pinjam)
        error[E0596]: cannot borrow \`*catatan\` as mutable, as it is behind a \`&\` reference
         --> src/main.rs:8:5
          |
        8 |     catatan.push_str(", tanpa gula");
          |     ^^^^^^^ \`catatan\` is a \`&\` reference, so it cannot be borrowed as mutable
          |
        help: consider changing this to be a mutable reference
          |
        7 | fn tambah_keterangan(catatan: &mut String) {
          |                                +++

        For more information about this error, try \`rustc --explain E0596\`.
        error: could not compile \`pinjam\` (bin "pinjam") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`push_str` perlu mengubah `String`, tetapi yang dimiliki fungsi ini hanya pinjaman baca, a `&` reference. Tulisan `*catatan` di judul berarti "nilai yang ditunjuk `catatan`", yaitu `String` di balik reference itu. Rust Book menjelaskan bahwa seperti variabel, reference juga immutable secara bawaan. Saran `help` mengarah ke `&mut`, reference yang boleh mengubah, dan aturannya cukup penting untuk dibahas di sub-bab tersendiri, 4.4.',
      ),

      h2('5. Reference harus selalu sah'),
      p(
        'Aturan terakhir dari Rust Book menutup celah yang paling berbahaya. Sebuah reference tidak boleh hidup lebih lama daripada nilai yang dipinjamnya. Dimas mencoba membuat fungsi yang menyiapkan catatan lalu menyerahkan pinjamannya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = buat_catatan();
            println!("{catatan}");
        }

        fn buat_catatan() -> &String {
            let catatan = String::from("Latte, tanpa gula");
            &catatan
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pinjam v0.1.0 (/home/dimas/belajar-rust/pinjam)
        error[E0106]: missing lifetime specifier
         --> src/main.rs:6:22
          |
        6 | fn buat_catatan() -> &String {
          |                      ^ expected named lifetime parameter
          |
          = help: this function's return type contains a borrowed value, but there is no value for it to be borrowed from
        help: consider using the \`'static\` lifetime, but this is uncommon unless you're returning a borrowed value from a \`const\` or a \`static\`
          |
        6 | fn buat_catatan() -> &'static String {
          |                       +++++++
        help: instead, you are more likely to want to return an owned value
          |
        6 - fn buat_catatan() -> &String {
        6 + fn buat_catatan() -> String {
          |

        For more information about this error, try \`rustc --explain E0106\`.
        error: could not compile \`pinjam\` (bin "pinjam") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judulnya menyebut lifetime, konsep Rust Menengah, tetapi Rust Book menyarankan mengabaikan bagian itu dan membaca baris `help` pertama, yang berisi intinya. Tipe hasil fungsi ini berisi nilai pinjaman, tetapi tidak ada nilai yang bisa dipinjam. `catatan` dibuat di dalam `buat_catatan` dan dilepas saat fungsi selesai. Reference yang dikembalikan akan menunjuk ke memori yang sudah dilepas, sebuah dangling reference, dan Rust menolaknya.',
      ),
      p(
        "Dua saran `help` sesudahnya punya bobot yang sangat berbeda. Saran `'static` disertai catatan bahwa itu jarang tepat. Saran kedua, kemungkinan besar kamu ingin mengembalikan nilai yang dimiliki, adalah jawabannya. Kembalikan `String`, dan kepemilikannya berpindah ke pemanggil seperti di sub-bab 4.1.",
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = buat_catatan();
            println!("{catatan}");
        }

        fn buat_catatan() -> String {
            String::from("Latte, tanpa gula")
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pinjam v0.1.0 (/home/dimas/belajar-rust/pinjam)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pinjam\`
        Latte, tanpa gula
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error `E0515` di sub-bab 3.5, cannot return value referencing local variable, adalah saudara dekat dari error ini, dan sub-bab 4.6 kembali ke sana. Rust Book merangkum seluruh aturan reference dalam dua kalimat. Pada satu waktu, boleh ada satu mutable reference atau berapa pun immutable reference, dan reference harus selalu sah. Kalimat pertama adalah bahan sub-bab 4.4.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis fungsi `ringkasan` yang meminjam sebuah catatan dan mengembalikan `String` baru berisi catatan itu beserta panjangnya. Di `main`, cetak hasil `ringkasan` lalu cetak catatan aslinya. Tebak apakah program ini ter-compile sebelum menjalankan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Kopi susu, es sedikit");
            let teks = ringkasan(&catatan);
            println!("{teks}");
            println!("Asli: {catatan}");
        }

        fn ringkasan(catatan: &String) -> String {
            format!("{catatan} ({} byte)", catatan.len())
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pinjam v0.1.0 (/home/dimas/belajar-rust/pinjam)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pinjam\`
        Kopi susu, es sedikit (21 byte)
        Asli: Kopi susu, es sedikit
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Program ter-compile. `ringkasan` hanya meminjam catatan, jadi `catatan` tetap bisa dicetak sesudahnya. `String` yang dikembalikan adalah nilai baru hasil `format!`, dibuat di dalam fungsi lalu kepemilikannya berpindah ke `teks`. Inilah pola yang paling sering kamu tulis, pinjam masukannya, dan kembalikan hasil baru yang dimiliki pemanggil.',
      ),

      h2('Rangkuman'),
      ul(
        'Tanda dan membuat reference, pinjaman ke sebuah nilai tanpa memilikinya. Tulis `&catatan` di argumen dan `&String` di tipe parameter.',
        'Nilai yang dipinjam tidak dilepas saat pinjamannya selesai, sehingga pemilik tetap bisa memakainya dan fungsi tidak perlu mengembalikan apa pun.',
        'Banyak immutable reference boleh ada sekaligus. Semuanya membaca nilai yang sama, tidak ada salinan yang bisa ketinggalan zaman.',
        'Immutable reference tidak boleh dipakai untuk mengubah nilai, dan mencobanya menghasilkan `E0596`. Untuk mengubah, dibutuhkan `&mut` di sub-bab 4.4.',
        'Reference tidak boleh hidup lebih lama daripada nilai yang dipinjamnya. Fungsi yang membuat nilai baru harus mengembalikan nilainya, bukan pinjamannya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas ingin program kasir selalu ingat pesanan terakhir, supaya bisa dicetak ulang bila printer macet. Ia membuat variabel `terakhir` di luar perulangan, lalu di setiap putaran menyimpan pinjaman ke catatan yang baru dibuat.',
      ),
      code(
        'rust',
        `
        fn main() {
            let kosong = String::new();
            let mut terakhir = &kosong;
            for nama in ["Dimas", "Bu Rina"] {
                let catatan = format!("Latte untuk {nama}");
                terakhir = &catatan;
            }
            println!("Pesanan terakhir: {terakhir}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pinjam v0.1.0 (/home/dimas/belajar-rust/pinjam)
        error[E0597]: \`catatan\` does not live long enough
         --> src/main.rs:6:20
          |
        5 |         let catatan = format!("Latte untuk {nama}");
          |             ------- binding \`catatan\` declared here
        6 |         terakhir = &catatan;
          |                    ^^^^^^^^ borrowed value does not live long enough
        7 |     }
          |     - \`catatan\` dropped here while still borrowed
        8 |     println!("Pesanan terakhir: {terakhir}");
          |                                  -------- borrow later used here

        For more information about this error, try \`rustc --explain E0597\`.
        error: could not compile \`pinjam\` (bin "pinjam") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan ini menceritakan seluruh kejadiannya dalam empat label, dari atas ke bawah. `catatan` dibuat di baris 5. Ia dipinjam di baris 6. Di baris 7, kurung kurawal penutup perulangan, `catatan` dilepas padahal masih dipinjam. Di baris 8, pinjamannya dipakai. Setiap putaran perulangan membuat `catatan` baru dan melepasnya di akhir putaran, jadi `terakhir` akan menunjuk ke catatan yang sudah tidak ada. Di bahasa seperti C, program ini berjalan dan mencetak entah apa yang kebetulan ada di memori itu. Rust menolaknya saat compile.',
      ),
      p(
        'Masalahnya bukan pada pinjaman, melainkan pada siapa pemiliknya. `terakhir` perlu memiliki catatan itu sendiri, bukan meminjamnya dari variabel yang umurnya hanya satu putaran. Jadi kepemilikannya dipindahkan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut terakhir = String::new();
            for nama in ["Dimas", "Bu Rina"] {
                let catatan = format!("Latte untuk {nama}");
                println!("Dicatat: {catatan}");
                terakhir = catatan;
            }
            println!("Pesanan terakhir: {terakhir}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pinjam v0.1.0 (/home/dimas/belajar-rust/pinjam)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pinjam\`
        Dicatat: Latte untuk Dimas
        Dicatat: Latte untuk Bu Rina
        Pesanan terakhir: Latte untuk Bu Rina
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`terakhir = catatan;` adalah move dari sub-bab 4.1. Kepemilikan catatan berpindah ke `terakhir`, yang hidup sampai akhir `main`, sehingga isinya tetap ada sesudah perulangan. Isi lama `terakhir` dilepas otomatis saat diganti, seperti dijelaskan Rust Book di bagian Scope and Assignment. Pelajaran dari kasus ini, reference cocok untuk memakai nilai sementara, sedangkan untuk menyimpan nilai lebih lama dari pemiliknya, yang dibutuhkan adalah kepemilikan.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error yang paling sering setelah mengubah parameter menjadi reference adalah lupa menambahkan tanda dan di pemanggilan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Latte");
            let panjang = panjang_catatan(catatan);
            println!("{panjang}");
        }

        fn panjang_catatan(catatan: &String) -> usize {
            catatan.len()
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pinjam v0.1.0 (/home/dimas/belajar-rust/pinjam)
        error[E0308]: mismatched types
         --> src/main.rs:3:35
          |
        3 |     let panjang = panjang_catatan(catatan);
          |                   --------------- ^^^^^^^ expected \`&String\`, found \`String\`
          |                   |
          |                   arguments to this function are incorrect
          |
        note: function defined here
         --> src/main.rs:7:4
          |
        7 | fn panjang_catatan(catatan: &String) -> usize {
          |    ^^^^^^^^^^^^^^^ ----------------
        help: consider borrowing here
          |
        3 |     let panjang = panjang_catatan(&catatan);
          |                                   +

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`pinjam\` (bin "pinjam") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Fungsi meminta `&String`, tetapi menerima `String`. Rust tidak pernah diam-diam membuat pinjaman untukmu, karena memindahkan dan meminjamkan punya akibat yang sangat berbeda bagi pemanggil. Saran `help`, consider borrowing here, menambahkan satu tanda dan, dan kali ini sarannya tepat.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`expected` `&String`, `found` `String`',
            'Tanda dan terlupa di pemanggilan',
            'Tulis `&catatan`',
          ],
          [
            '`cannot borrow` `*catatan` `as mutable, as it is behind a` `&` `reference`',
            'Fungsi yang hanya meminjam untuk membaca mencoba mengubah',
            'Ubah menjadi `&mut String`, sub-bab 4.4',
          ],
          [
            '`missing lifetime specifier` di tipe hasil',
            'Fungsi mengembalikan pinjaman ke nilai yang dibuatnya sendiri',
            'Kembalikan nilai yang dimiliki, misalnya `String`',
          ],
          [
            '`does not live long enough` dengan `dropped here while still borrowed`',
            'Pinjaman dipakai sesudah pemiliknya dilepas',
            'Pindahkan kepemilikan ke variabel yang hidup cukup lama',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis tanda dan di tipe parameter tetapi lupa di pemanggilan',
            'Signature-nya sudah meminta pinjaman',
            'Rust tidak membuat pinjaman diam-diam. Argumen juga harus ditulis dengan tanda dan',
          ],
          [
            'Mengembalikan `&String` dari fungsi yang membuat `String` baru',
            'Reference terasa lebih hemat daripada mengembalikan nilai',
            'Nilainya dilepas saat fungsi selesai, jadi tidak ada yang bisa dipinjam',
          ],
          [
            'Menyimpan pinjaman ke variabel yang hidup lebih lama daripada pemiliknya',
            'Pinjamannya dibuat dengan benar',
            'Pemilik dilepas lebih dulu, dan compiler menolak dengan `E0597`',
          ],
          [
            'Mengira reference adalah salinan',
            'Isinya bisa dibaca seperti nilai biasa',
            'Reference menunjuk ke nilai yang sama, tidak ada data yang disalin',
          ],
        ],
      ),
      p(
        'Kesalahan kedua dan ketiga adalah dua wajah dari satu aturan, reference tidak boleh hidup lebih lama daripada nilai yang dipinjamnya. Setiap kali compiler menolak pinjaman, tanyakan siapa pemilik nilai itu dan kapan pemiliknya keluar dari scope. Jawabannya hampir selalu menunjuk ke perbaikan yang benar.',
      ),
      callout(
        'tip',
        'Pinjam untuk memakai, miliki untuk menyimpan',
        'Bila sebuah fungsi atau variabel hanya perlu memakai nilai sebentar, pinjamkan. Bila ia perlu menyimpan nilai itu lebih lama daripada pemilik sekarang, pindahkan kepemilikannya. Kebanyakan error borrowing selesai begitu pertanyaan ini terjawab.',
      ),

      references(
        {
          label: 'References and Borrowing',
          href: 'https://doc.rust-lang.org/stable/book/ch04-02-references-and-borrowing.html',
          source: 'The Rust Programming Language',
          note: 'Reference sebagai parameter, borrowing, reference yang immutable, dan dangling reference',
        },
        {
          label: 'E0597',
          href: 'https://doc.rust-lang.org/error_codes/E0597.html',
          source: 'Rust Compiler Error Index',
        },
        {
          label: 'E0106',
          href: 'https://doc.rust-lang.org/error_codes/E0106.html',
          source: 'Rust Compiler Error Index',
        },
        {
          label: 'Primitive Type reference',
          href: 'https://doc.rust-lang.org/std/primitive.reference.html',
          source: 'The Rust Standard Library',
        },
      ),
    ],
  ),
  written(
    'mutable-reference',
    'Mutable Reference dan Aturan Pinjam',
    18,
    'Meminjamkan nilai dengan izin mengubah lewat &mut, mengubah angka yang dipinjam dengan tanda bintang, aturan satu peminjam pengubah atau banyak peminjam pembaca, kapan sebuah pinjaman berakhir, dan kenapa aturan ini mencegah data race.',
    [
      p(
        'Di sub-bab 4.3, fungsi `tambah_keterangan` ditolak karena mencoba mengubah catatan yang hanya dipinjam untuk dibaca. Padahal menambahkan keterangan seperti tanpa gula atau es sedikit adalah pekerjaan sehari-hari kasir. Fungsi itu memang perlu mengubah catatan, tanpa harus memilikinya.',
      ),
      p(
        'Rust mengizinkannya lewat mutable reference, pinjaman dengan izin mengubah. Izin itu datang dengan satu syarat ketat yang membuat Rust berbeda dari hampir semua bahasa lain. Rust Book mengakui bahwa syarat ini sering membuat frustrasi Rustacean baru, sekaligus menjelaskan bug berat apa yang dicegahnya. Sub-bab ini membahas keduanya.',
      ),

      terms(
        {
          term: 'mutable reference (`&mut`)',
          meaning:
            'Pinjaman yang boleh mengubah nilai yang dipinjam, ditulis `&mut catatan` di argumen dan `&mut String` di tipe parameter. Variabel pemiliknya juga harus dibuat dengan `mut`, karena kamu tidak bisa meminjamkan izin mengubah yang tidak kamu punya.',
        },
        {
          term: 'dereference (`*`)',
          meaning:
            'Mengikuti reference ke nilai yang ditunjuknya, ditulis tanda bintang di depan nama reference, misalnya `*stok -= 3;`. Rust Book menyebutnya kebalikan dari tanda dan. Untuk memanggil method seperti `push_str`, Rust mengikuti reference secara otomatis, tetapi untuk operasi seperti `-=` pada angka, tanda bintang wajib ditulis.',
        },
        {
          term: 'aturan pinjam',
          meaning:
            'Rust Book merangkumnya dalam satu kalimat. Pada satu waktu, kamu boleh punya satu mutable reference, atau berapa pun immutable reference, tetapi tidak keduanya. Compiler memeriksa aturan ini di setiap tempat nilai dipinjam.',
        },
        {
          term: 'borrow checker',
          meaning:
            'Bagian compiler Rust yang memeriksa aturan pinjam dan memastikan setiap reference sah. Pesan seperti cannot borrow as mutable more than once at a time datang darinya. Istilah ini sering dipakai komunitas Rust, misalnya "ditolak borrow checker".',
        },
        {
          term: 'data race',
          meaning:
            'Bug yang terjadi saat dua atau lebih pointer mengakses data yang sama pada waktu yang sama, minimal satu di antaranya menulis, dan tidak ada mekanisme yang mengatur giliran. Rust Book menyebut data race menyebabkan perilaku yang tidak terdefinisi dan sulit dilacak, dan Rust mencegahnya dengan menolak compile kode yang memungkinkannya.',
        },
        {
          term: 'akhir pinjaman',
          meaning:
            'Rust Book menjelaskan bahwa scope sebuah reference dimulai saat dibuat dan berakhir di tempat terakhir reference itu dipakai, bukan di kurung kurawal penutup. Karena itu, pinjaman baca yang sudah selesai dipakai tidak menghalangi pinjaman ubah sesudahnya.',
        },
      ),

      h2('1. Meminjamkan izin mengubah'),
      p(
        'Buat project baru bernama `ubah`, lalu perbaiki fungsi `tambah_keterangan` dengan mengikuti saran compiler di sub-bab 4.3.',
      ),
      code(
        'text',
        `
        $ cargo new ubah
            Creating binary (application) \`ubah\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd ubah
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let mut catatan = String::from("Latte");
            tambah_keterangan(&mut catatan, "tanpa gula");
            tambah_keterangan(&mut catatan, "es sedikit");
            println!("{catatan}");
        }

        fn tambah_keterangan(catatan: &mut String, keterangan: &str) {
            catatan.push_str(", ");
            catatan.push_str(keterangan);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/ubah\`
        Latte, tanpa gula, es sedikit
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Rust Book menyebut tiga perubahan yang dibutuhkan, dan ketiganya terlihat di sini. Variabel `catatan` dibuat dengan `mut`. Di pemanggilan, pinjamannya ditulis `&mut catatan`. Di signature, tipe parameternya `&mut String`. Hasilnya, siapa pun yang membaca signature `tambah_keterangan` langsung tahu bahwa fungsi ini akan mengubah nilai yang dipinjamnya. Di bahasa lain, hal penting seperti ini sering tersembunyi di dalam badan fungsi.',
      ),
      p(
        'Seperti pinjaman biasa, pinjaman `&mut` berakhir saat fungsi selesai. Kepemilikan tidak pernah berpindah, jadi `catatan` bisa dipinjamkan lagi untuk keterangan kedua, lalu dicetak oleh pemiliknya sendiri. Parameter `keterangan: &str` adalah pinjaman baca biasa ke teks literal, dan `push_str` menerima `&str` seperti itu.',
      ),

      h2('2. Mengubah angka lewat pinjaman'),
      p(
        'Untuk `String`, method seperti `push_str` mengikuti reference secara otomatis. Untuk angka, perubahannya ditulis dengan operator seperti `-=`, dan di sana kamu harus menyatakan sendiri bahwa yang diubah adalah nilai di balik reference, bukan reference-nya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok_latte: u32 = 10;
            kurangi_stok(&mut stok_latte, 3);
            kurangi_stok(&mut stok_latte, 2);
            println!("Sisa stok Latte: {stok_latte}");
        }

        fn kurangi_stok(stok: &mut u32, jumlah: u32) {
            *stok -= jumlah;
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/ubah\`
        Sisa stok Latte: 5
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tanda bintang di `*stok -= jumlah;` disebut dereference. Ia mengikuti pinjaman `stok` ke `u32` di `main` dan mengurangi nilai itu. Rust Book menyebut dereference sebagai kebalikan dari tanda dan. Tanda dan membuat pinjaman ke sebuah nilai, tanda bintang mengikuti pinjaman kembali ke nilainya. Dua pemanggilan mengurangi 3 lalu 2, dan stok yang semula 10 menjadi 5.',
      ),
      p(
        'Kini kamu bisa menyelesaikan janji dari studi kasus sub-bab 3.4. Di sana, `for gelas in stok` hanya memberikan salinan setiap elemen, sehingga mengurangi `gelas` tidak mengubah array. Dengan `&mut stok`, perulangan memberikan pinjaman ubah ke setiap elemen.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok = [10, 8, 12];
            for gelas in &mut stok {
                *gelas -= 1;
            }
            println!("{stok:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/ubah\`
        [9, 7, 11]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Setiap putaran, `gelas` bertipe `&mut i32`, pinjaman ubah ke satu elemen array. `*gelas -= 1;` mengurangi elemen itu sendiri, bukan salinannya. Hasilnya sama dengan versi index di sub-bab 3.4, tanpa perlu menulis range index. Lupa menulis tanda bintang di sini adalah error yang sangat umum, dan bagian error di bawah memperlihatkan pesannya.',
      ),

      h2('3. Hanya satu peminjam pengubah'),
      p(
        'Rust Book menyebut mutable reference punya satu batasan besar. Bila sebuah nilai sedang dipinjam dengan `&mut`, tidak boleh ada pinjaman lain apa pun ke nilai itu. Dimas mencoba memberi kasir dan dapur masing-masing pinjaman ubah ke catatan yang sama.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut catatan = String::from("Latte");
            let kasir = &mut catatan;
            let dapur = &mut catatan;
            kasir.push_str(", tanpa gula");
            dapur.push_str(", es sedikit");
            println!("{catatan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
        error[E0499]: cannot borrow \`catatan\` as mutable more than once at a time
         --> src/main.rs:4:17
          |
        3 |     let kasir = &mut catatan;
          |                 ------------ first mutable borrow occurs here
        4 |     let dapur = &mut catatan;
          |                 ^^^^^^^^^^^^ second mutable borrow occurs here
        5 |     kasir.push_str(", tanpa gula");
          |     ----- first borrow later used here

        For more information about this error, try \`rustc --explain E0499\`.
        error: could not compile \`ubah\` (bin "ubah") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tiga label menceritakan urutannya. Pinjaman ubah pertama dibuat di baris 3, pinjaman ubah kedua di baris 4, dan pinjaman pertama masih dipakai di baris 5. Selama `kasir` masih akan dipakai, tidak boleh ada peminjam pengubah lain.',
      ),
      p(
        'Rust Book menjelaskan alasannya, yaitu data race. Data race terjadi saat dua pointer atau lebih mengakses data yang sama pada waktu yang sama, minimal satu di antaranya menulis, dan tidak ada yang mengatur giliran. Hasilnya tidak terdefinisi, bisa benar hari ini dan salah besok, dan sangat sulit dilacak. Rust mencegahnya dengan cara paling sederhana, menolak compile kode yang memungkinkannya. Kembali ke meja kasir, bayangkan kasir dan koki menulis di nota yang sama pada saat bersamaan. Batas perumpamaan ini, di program satu jalur seperti ini kedua perubahan sebenarnya bergiliran, tetapi Rust menerapkan aturan yang sama di mana pun, sehingga program yang nanti berjalan di beberapa thread sekaligus, bahan Rust Mahir, tetap aman tanpa aturan tambahan.',
      ),
      p(
        'Rust Book juga menunjukkan jalan keluarnya. Pinjaman ubah boleh ada berkali-kali, asal tidak bersamaan. Kurung kurawal membuat scope baru, dan pinjaman di dalamnya berakhir saat scope itu ditutup.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut catatan = String::from("Latte");
            {
                let kasir = &mut catatan;
                kasir.push_str(", tanpa gula");
            }
            let dapur = &mut catatan;
            dapur.push_str(", es sedikit");
            println!("{catatan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/ubah\`
        Latte, tanpa gula, es sedikit
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),

      h2('4. Tidak boleh membaca saat ada yang mengubah'),
      p(
        'Aturan yang sama berlaku untuk campuran pinjaman baca dan pinjaman ubah. Rust Book menjelaskan bahwa pembaca tidak menduga nilai yang sedang dibacanya tiba-tiba berubah di tengah jalan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut catatan = String::from("Latte");
            let dibaca_dapur = &catatan;
            let diubah_kasir = &mut catatan;
            diubah_kasir.push_str(", tanpa gula");
            println!("Dapur membaca: {dibaca_dapur}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
        error[E0502]: cannot borrow \`catatan\` as mutable because it is also borrowed as immutable
         --> src/main.rs:4:24
          |
        3 |     let dibaca_dapur = &catatan;
          |                        -------- immutable borrow occurs here
        4 |     let diubah_kasir = &mut catatan;
          |                        ^^^^^^^^^^^^ mutable borrow occurs here
        5 |     diubah_kasir.push_str(", tanpa gula");
        6 |     println!("Dapur membaca: {dibaca_dapur}");
          |                               ------------ immutable borrow later used here

        For more information about this error, try \`rustc --explain E0502\`.
        error: could not compile \`ubah\` (bin "ubah") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pinjaman baca dibuat di baris 3 dan masih dipakai di baris 6, sementara di antaranya, di baris 4, kasir meminta pinjaman ubah. Kunci pesan ini ada di label terakhir, later used here. Masalahnya bukan pinjaman baca itu ada, melainkan bahwa ia masih akan dipakai sesudah pinjaman ubah dibuat. Pindahkan pemakaian terakhirnya ke atas, dan program diterima.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut catatan = String::from("Latte");
            let dibaca_dapur = &catatan;
            println!("Dapur membaca: {dibaca_dapur}");
            let diubah_kasir = &mut catatan;
            diubah_kasir.push_str(", tanpa gula");
            println!("Kasir mengubah: {diubah_kasir}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/ubah\`
        Dapur membaca: Latte
        Kasir mengubah: Latte, tanpa gula
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tidak ada kurung kurawal tambahan, tetapi program ini diterima. Rust Book menjelaskan bahwa scope sebuah reference berakhir di tempat terakhir ia dipakai. Pinjaman `dibaca_dapur` terakhir dipakai di baris 4, sebelum `diubah_kasir` dibuat di baris 5, jadi keduanya tidak pernah bertumpang tindih. Compiler cukup pintar untuk melihat bahwa sebuah pinjaman sudah tidak dipakai sebelum akhir blok.',
      ),
      table(
        ['Situasi pada satu waktu', 'Diizinkan?', 'Contoh pesan bila dilanggar'],
        [
          ['Banyak pinjaman baca `&`', 'Ya', 'Tidak ada'],
          ['Satu pinjaman ubah `&mut`', 'Ya', 'Tidak ada'],
          [
            'Dua pinjaman ubah yang masih dipakai',
            'Tidak',
            '`E0499`, `cannot borrow ... as mutable more than once at a time`',
          ],
          [
            'Pinjaman baca dan pinjaman ubah yang masih dipakai',
            'Tidak',
            '`E0502`, `cannot borrow ... as mutable because it is also borrowed as immutable`',
          ],
          [
            'Pinjaman yang sudah tidak dipakai lagi',
            'Tidak dihitung',
            'Pinjaman berakhir di pemakaian terakhirnya',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Tulis fungsi `tambah_stok` yang menerima pinjaman ubah ke array stok tiga menu, nomor menu mulai dari 1, dan jumlah tambahan. Panggil fungsi itu dua kali, lalu cetak stoknya. Pikirkan dulu di mana tanda bintang dibutuhkan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok = [10, 8, 12];
            tambah_stok(&mut stok, 1, 5);
            tambah_stok(&mut stok, 3, 2);
            println!("{stok:?}");
        }

        fn tambah_stok(stok: &mut [u32; 3], nomor: usize, jumlah: u32) {
            stok[nomor - 1] += jumlah;
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/ubah\`
        [15, 8, 14]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ternyata tanda bintang tidak dibutuhkan sama sekali. Mengambil elemen dengan kurung siku, `stok[nomor - 1]`, mengikuti reference secara otomatis, sama seperti memanggil method. Tanda bintang hanya wajib saat reference itu sendiri yang menjadi sasaran operasi, seperti `*gelas -= 1` dan `*stok -= jumlah` di bagian 2. Array dikirim sebagai pinjaman ubah, jadi perubahan di dalam fungsi terlihat di `main`, Latte bertambah 5 dan menu ketiga bertambah 2.',
      ),

      h2('Rangkuman'),
      ul(
        '`&mut` meminjamkan nilai dengan izin mengubah. Pemiliknya harus `mut`, argumennya ditulis `&mut catatan`, dan tipe parameternya `&mut String`.',
        'Method dan kurung siku mengikuti reference secara otomatis. Operator seperti `-=` pada angka yang dipinjam membutuhkan tanda bintang, `*stok -= jumlah`.',
        'Pada satu waktu, boleh ada satu pinjaman ubah atau banyak pinjaman baca, tidak keduanya. Melanggarnya menghasilkan `E0499` atau `E0502`.',
        'Sebuah pinjaman berakhir di tempat terakhir ia dipakai, sehingga pinjaman baca yang sudah selesai tidak menghalangi pinjaman ubah sesudahnya.',
        'Aturan ini mencegah data race saat compile, sehingga tidak ada dua bagian program yang mengubah data yang sama tanpa giliran.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Untuk laporan perubahan stok, Dimas ingin mencetak stok Latte sebelum dan sesudah dikurangi. Ia menyimpan pinjaman ke elemen Latte sebagai catatan nilai lama, lalu mengurangi stoknya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok = [10, 8, 12];
            let stok_latte = &stok[0];
            stok[0] -= 2;
            println!("Latte sebelum {stok_latte}, sesudah {}", stok[0]);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
        error[E0506]: cannot assign to \`stok[_]\` because it is borrowed
         --> src/main.rs:4:5
          |
        3 |     let stok_latte = &stok[0];
          |                      -------- \`stok[_]\` is borrowed here
        4 |     stok[0] -= 2;
          |     ^^^^^^^^^^^^ \`stok[_]\` is assigned to here but it was already borrowed
        5 |     println!("Latte sebelum {stok_latte}, sesudah {}", stok[0]);
          |                              ---------- borrow later used here

        For more information about this error, try \`rustc --explain E0506\`.
        error: could not compile \`ubah\` (bin "ubah") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error-nya `E0506`, tidak bisa mengubah elemen yang sedang dipinjam. Sekilas compiler terlihat terlalu ketat, tetapi perhatikan apa yang sebenarnya diminta program ini. `stok_latte` adalah pinjaman ke elemen Latte, bukan potret nilainya. Bila Rust mengizinkan pengurangan itu, `stok_latte` akan menunjuk ke nilai baru, 8, dan laporan mencetak sebelum 8, sesudah 8. Kesalahan logika ini sulit ditemukan di bahasa lain. Rust menolaknya karena aturan pinjam, dan sebagai hasil sampingan, bug laporan itu pun tertangkap.',
      ),
      p(
        'Yang dibutuhkan Dimas memang potret nilai lama, dan untuk `u32` potret itu murah, karena `u32` adalah `Copy`. Cukup buang tanda dan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok = [10, 8, 12];
            let stok_latte = stok[0];
            stok[0] -= 2;
            println!("Latte sebelum {stok_latte}, sesudah {}", stok[0]);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/ubah\`
        Latte sebelum 10, sesudah 8
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini `stok_latte` adalah salinan bernilai 10, terpisah dari array, dan pengurangan tidak menyentuhnya. Pelajaran ini mengikat sub-bab 4.2, 4.3, dan 4.4 menjadi satu. Bila kamu butuh nilai yang mengikuti perubahan, pinjam. Bila kamu butuh potret yang tidak ikut berubah, salin, dengan `Copy` untuk angka dan `clone` untuk `String`. Compiler tidak bisa menebak mana yang kamu maksud, tetapi aturan pinjam memastikan kamu harus memilih dengan sadar.',
      ),

      h2('Saat error-nya muncul'),
      p('Error pertama terjadi saat meminjamkan izin mengubah dari variabel yang tidak `mut`.'),
      code(
        'rust',
        `
        fn main() {
            let catatan = String::from("Latte");
            tambah_keterangan(&mut catatan, "tanpa gula");
            println!("{catatan}");
        }

        fn tambah_keterangan(catatan: &mut String, keterangan: &str) {
            catatan.push_str(", ");
            catatan.push_str(keterangan);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
        error[E0596]: cannot borrow \`catatan\` as mutable, as it is not declared as mutable
         --> src/main.rs:3:23
          |
        3 |     tambah_keterangan(&mut catatan, "tanpa gula");
          |                       ^^^^^^^^^^^^ cannot borrow as mutable
          |
        help: consider changing this to be mutable
          |
        2 |     let mut catatan = String::from("Latte");
          |         +++

        For more information about this error, try \`rustc --explain E0596\`.
        error: could not compile \`ubah\` (bin "ubah") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan ini sudah kamu temui di sub-bab 2.6 dengan `read_line(&mut nama)`, dan kini kamu tahu artinya sepenuhnya. Pemilik yang tidak `mut` tidak punya izin mengubah, jadi tidak bisa meminjamkan izin itu. Saran `help` menambahkan `mut` di baris pembuatannya.',
      ),
      p('Error kedua terjadi saat tanda bintang terlupa di perulangan `&mut`.'),
      code(
        'rust',
        `
        fn main() {
            let mut stok = [10, 8, 12];
            for gelas in &mut stok {
                gelas -= 1;
            }
            println!("{stok:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
        error[E0368]: binary assignment operation \`-=\` cannot be applied to type \`&mut {integer}\`
         --> src/main.rs:4:9
          |
        4 |         gelas -= 1;
          |         -----^^^^^
          |         |
          |         cannot use \`-=\` on type \`&mut {integer}\`
          |
        help: \`-=\` can be used on \`{integer}\` if you dereference the left-hand side
          |
        4 |         *gelas -= 1;
          |         +

        For more information about this error, try \`rustc --explain E0368\`.
        error: could not compile \`ubah\` (bin "ubah") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`gelas` adalah pinjaman, dan pinjaman tidak bisa dikurangi 1. Yang bisa dikurangi adalah angka di baliknya. Saran `help` menjelaskannya dengan tepat, `-=` bisa dipakai pada integer bila sisi kirinya di-dereference, dan menunjukkan satu tanda bintang yang perlu ditambahkan.',
      ),
      p('Error ketiga muncul dari satu pemanggilan fungsi yang meminjam nilai yang sama dua kali.'),
      code(
        'rust',
        `
        fn main() {
            let mut catatan = String::from("Latte");
            gandakan(&mut catatan, &catatan);
            println!("{catatan}");
        }

        fn gandakan(tujuan: &mut String, sumber: &String) {
            tujuan.push_str(" dan ");
            tujuan.push_str(sumber);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ubah v0.1.0 (/home/dimas/belajar-rust/ubah)
        error[E0502]: cannot borrow \`catatan\` as immutable because it is also borrowed as mutable
         --> src/main.rs:3:28
          |
        3 |     gandakan(&mut catatan, &catatan);
          |     -------- ------------  ^^^^^^^^ immutable borrow occurs here
          |     |        |
          |     |        mutable borrow occurs here
          |     mutable borrow later used by call

        For more information about this error, try \`rustc --explain E0502\`.
        error: could not compile \`ubah\` (bin "ubah") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kedua pinjaman hidup selama pemanggilan `gandakan`, satu untuk mengubah dan satu untuk membaca nilai yang sama. Di dalam fungsi, `push_str` akan menambah isi `tujuan` sambil membaca `sumber`, yang ternyata teks yang sama, dan teks itu bisa saja dipindahkan ke tempat lain di heap karena bertambah panjang. Perbaikannya adalah membuat salinan lebih dulu, `let salinan = catatan.clone();`, lalu memanggil `gandakan(&mut catatan, &salinan);`, yang mencetak Latte dan Latte. Di sini `clone` memang tepat, karena kamu benar-benar butuh dua versi, isi lama untuk dibaca dan isi baru yang sedang diubah.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`cannot borrow` `catatan` `as mutable, as it is not declared as mutable`',
            'Pemilik dibuat tanpa `mut`',
            '`let mut catatan`',
          ],
          [
            '`binary assignment operation` `-=` `cannot be applied to type` `&mut {integer}`',
            'Tanda bintang terlupa saat mengubah angka lewat pinjaman',
            '`*gelas -= 1`',
          ],
          [
            '`cannot borrow` `catatan` `as mutable more than once at a time`',
            'Dua pinjaman ubah masih dipakai bersamaan',
            'Selesaikan pemakaian pinjaman pertama dulu, atau pisahkan dengan scope',
          ],
          [
            '`cannot borrow` `catatan` `as mutable because it is also borrowed as immutable`',
            'Pinjaman baca masih dipakai sesudah pinjaman ubah dibuat',
            'Pindahkan pemakaian terakhir pinjaman baca ke atas',
          ],
          [
            '`cannot assign to` `stok[_]` `because it is borrowed`',
            'Nilai diubah saat masih ada pinjaman yang akan dipakai',
            'Bila butuh nilai lama, salin, jangan pinjam',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan pinjaman sebagai catatan nilai lama',
            'Pinjaman terasa seperti salinan murah',
            'Pinjaman mengikuti nilai aslinya, dan compiler menolak perubahan selama pinjaman masih dipakai',
          ],
          [
            'Memberi semua parameter `&mut` supaya fleksibel',
            'Fungsi bisa melakukan lebih banyak',
            'Pemanggil tidak bisa meminjamkan nilai yang sama ke tempat lain selama itu, dan maksud fungsi jadi kabur',
          ],
          [
            'Lupa tanda bintang saat mengubah angka lewat pinjaman',
            'Untuk `String`, `push_str` tidak butuh tanda bintang',
            'Method mengikuti pinjaman otomatis, operator seperti `-=` tidak',
          ],
          [
            'Mengira pinjaman berlaku sampai akhir blok',
            'Variabel biasa hidup sampai akhir blok',
            'Pinjaman berakhir di pemakaian terakhirnya. Menggeser urutan baris sering sudah cukup',
          ],
        ],
      ),
      p(
        'Kesalahan kedua patut dihindari sejak awal. `&mut` di signature adalah pengumuman bahwa fungsi akan mengubah nilainya. Bila fungsi hanya membaca, pakai pinjaman biasa, karena pinjaman biasa bisa hidup berdampingan dengan pembaca lain, sedangkan `&mut` menuntut akses tunggal.',
      ),
      callout(
        'info',
        'Aturan ini akan terasa ringan di Rust Mahir',
        'Aturan satu pengubah atau banyak pembaca terasa membatasi di program kecil. Manfaat terbesarnya baru terasa saat program menjalankan beberapa thread sekaligus. Di Rust Mahir kamu akan melihat bahwa kode concurrent yang lolos compile sudah bebas data race, jaminan yang hampir tidak dimiliki bahasa lain.',
      ),

      references(
        {
          label: 'References and Borrowing',
          href: 'https://doc.rust-lang.org/stable/book/ch04-02-references-and-borrowing.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Mutable References, data race, dan The Rules of References',
        },
        {
          label: 'E0499',
          href: 'https://doc.rust-lang.org/error_codes/E0499.html',
          source: 'Rust Compiler Error Index',
        },
        {
          label: 'E0502',
          href: 'https://doc.rust-lang.org/error_codes/E0502.html',
          source: 'Rust Compiler Error Index',
        },
        {
          label: 'E0506',
          href: 'https://doc.rust-lang.org/error_codes/E0506.html',
          source: 'Rust Compiler Error Index',
        },
      ),
    ],
  ),
  written(
    'slice-dan-str',
    'Slice dan &str',
    17,
    'Meminjam sebagian teks atau sebagian array dengan slice, arti sebenarnya dari &str, fungsi yang mengembalikan potongan dari masukannya, slice array yang bekerja untuk panjang berapa pun, dan batas potongan yang harus jatuh di antara karakter.',
    [
      p(
        'Setiap pesanan di Kopi Pagi kini diawali kode menu, misalnya `LT02 Latte panas`. Dimas ingin mengambil kodenya saja, empat huruf pertama sebelum spasi, untuk dicatat di laporan. Ia bisa membuat `String` baru berisi salinan kode itu, tetapi rasanya berlebihan. Kodenya sudah ada di dalam teks pesanan, yang dibutuhkan hanya cara menunjuk bagian itu.',
      ),
      p(
        'Rust Book menyebut cara itu slice, pinjaman ke sebagian isi sebuah kumpulan. Slice adalah jenis reference, jadi tidak memiliki datanya. Sub-bab ini juga menjawab pertanyaan yang terbawa sejak sub-bab 2.3, sebenarnya apa itu `&str`. Jawabannya ternyata slice.',
      ),

      terms(
        {
          term: 'slice',
          meaning:
            'Pinjaman ke sebagian isi yang berurutan dari teks atau array, tanpa menyalinnya. Rust Book menjelaskan bahwa di dalamnya, slice menyimpan pointer ke elemen pertama dan panjang potongannya. Dibuat dengan range di dalam kurung siku, misalnya `&pesanan[0..4]`.',
        },
        {
          term: 'string slice (`&str`)',
          meaning:
            'Slice dari teks. `&pesanan[0..4]` bertipe `&str`, pinjaman ke empat byte pertama `pesanan`. Teks literal seperti `"Latte"` juga `&str`, slice yang menunjuk ke teks di dalam executable. Itulah sebabnya literal tidak bisa diubah, karena `&str` adalah pinjaman baca.',
        },
        {
          term: 'range di slice',
          meaning:
            'Bentuk `[awal..akhir]`, dengan `awal` posisi pertama yang diambil dan `akhir` satu sesudah posisi terakhir, sama seperti range di `for`. Angka awal boleh dihilangkan bila mulai dari 0, `[..4]`. Angka akhir boleh dihilangkan bila sampai ujung, `[11..]`. Keduanya boleh dihilangkan, `[..]`, untuk seluruhnya.',
        },
        {
          term: 'array slice (`&[u32]`)',
          meaning:
            'Slice dari array, bertipe `&[u32]` untuk array berisi `u32`. Berbeda dengan tipe array `[u32; 7]`, tipe slice tidak menyebut panjang, sehingga satu fungsi bisa menerima slice sepanjang berapa pun.',
        },
        {
          term: '`as_bytes` dan byte literal',
          meaning:
            "`teks.as_bytes()` mengembalikan isi teks sebagai slice byte, `&[u8]`. `b' '` adalah byte literal, nilai byte untuk karakter spasi. Keduanya dipakai bersama untuk mencari posisi spasi dalam teks, seperti contoh di Rust Book.",
        },
        {
          term: 'char boundary',
          meaning:
            'Batas antara dua karakter di dalam teks UTF-8. Sub-bab 2.3 menunjukkan bahwa satu karakter bisa memakai lebih dari satu byte. Rust Book mengingatkan bahwa posisi awal dan akhir slice teks harus jatuh di batas karakter, bukan di tengah karakter yang memakai beberapa byte.',
        },
      ),

      h2('1. Mengambil sebagian teks'),
      p('Buat project baru bernama `potong`, lalu ambil tiga bagian dari teks pesanan.'),
      code(
        'text',
        `
        $ cargo new potong
            Creating binary (application) \`potong\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd potong
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = String::from("LT02 Latte panas");
            let kode = &pesanan[0..4];
            let menu = &pesanan[5..10];
            let suhu = &pesanan[11..];
            println!("Kode: {kode}");
            println!("Menu: {menu}");
            println!("Suhu: {suhu}");
            println!("Sama dengan [0..4]: {}", &pesanan[..4]);
            println!("Seluruhnya: {}", &pesanan[..]);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/potong\`
        Kode: LT02
        Menu: Latte
        Suhu: panas
        Sama dengan [0..4]: LT02
        Seluruhnya: LT02 Latte panas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hitung posisi setiap karakter dari 0. L di posisi 0, T di 1, 0 di 2, 2 di 3, lalu spasi di posisi 4. `&pesanan[0..4]` mengambil posisi 0 sampai 3, berhenti sebelum 4, sehingga hasilnya `LT02` tanpa spasi. Latte dimulai di posisi 5 dan berakhir di 9, jadi `[5..10]`. Panas dimulai di posisi 11, dan karena sampai ujung teks, angka akhirnya boleh dihilangkan. Dua baris terakhir memperlihatkan dua bentuk singkat dari Rust Book, `[..4]` yang sama dengan `[0..4]`, dan `[..]` untuk seluruh teks.',
      ),
      p(
        'Tidak ada teks yang disalin di program ini. `kode`, `menu`, dan `suhu` adalah tiga pinjaman ke bagian-bagian `pesanan`. Rust Book menggambarkan isi sebuah slice sebagai pointer ke byte pertama potongan dan panjangnya. `menu`, misalnya, menunjuk ke posisi 5 dengan panjang 5. Karena slice adalah pinjaman, semua aturan sub-bab 4.3 dan 4.4 berlaku untuknya.',
      ),

      h2('2. Arti sebenarnya dari &str'),
      p(
        'Sejak sub-bab 2.3, tipe teks literal ditulis `&str`. Kini kamu bisa membacanya, tanda dan berarti pinjaman, dan `str` berarti teks. `&str` adalah string slice. Slice dari `String` dan teks literal punya tipe yang sama.',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = String::from("LT02 Latte panas");
            let kode: &str = &pesanan[0..4];
            let literal: &str = "LT02";
            println!("{}", kode == literal);
            println!("{} {}", kode.len(), literal.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/potong\`
        true
        4 4
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kedua variabel bertipe `&str`, dan perbandingannya `true`, karena isinya sama. Bedanya hanya di mana teks itu tinggal. `kode` menunjuk ke bagian `String` di heap, sedangkan `literal` menunjuk ke teks yang tersimpan di dalam executable. Rust Book menjelaskan bahwa inilah sebabnya teks literal tidak bisa diubah. `&str` adalah immutable reference, pinjaman baca, sehingga tidak punya `push_str` seperti yang kamu lihat di sub-bab 4.1.',
      ),
      table(
        ['Sifat', '`String`', '`&str`'],
        [
          ['Kepemilikan', 'Memiliki isinya', 'Meminjam isi milik pihak lain'],
          ['Bisa diubah', 'Ya, bila `mut`', 'Tidak'],
          ['Isi tinggal di', 'Heap', 'Di mana pun pemiliknya, heap atau executable'],
          ['Contoh', '`String::from("Latte")`, hasil `read_line`', '`"Latte"`, `&pesanan[0..4]`'],
          ['`Copy`', 'Tidak', 'Ya, yang disalin hanya pinjamannya'],
        ],
      ),

      h2('3. Fungsi yang mengembalikan potongan'),
      p(
        'Posisi spasi tidak selalu di posisi 4. Kode menu bisa lebih pendek atau lebih panjang. Rust Book menyusun fungsi yang mencari kata pertama dalam teks, dan versi di bawah memakai perulangan index dari sub-bab 3.4. Seperti di Rust Book, fungsi ini menganggap teksnya hanya berisi huruf ASCII.',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = String::from("LT02 Latte panas");
            println!("Kode: {}", kata_pertama(&pesanan));
            println!("Kata pertama: {}", kata_pertama("Croissant"));
        }

        fn kata_pertama(teks: &str) -> &str {
            let bytes = teks.as_bytes();
            for i in 0..bytes.len() {
                if bytes[i] == b' ' {
                    return &teks[0..i];
                }
            }
            teks
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/potong\`
        Kode: LT02
        Kata pertama: Croissant
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        "`teks.as_bytes()` mengembalikan isi teks sebagai slice byte. Perulangan memeriksa setiap byte, dan begitu menemukan byte spasi, `b' '`, fungsi langsung mengembalikan potongan dari awal sampai sebelum spasi itu. Bila tidak ada spasi sama sekali, seluruh teks adalah satu kata, sehingga expression terakhir, `teks`, mengembalikan teks itu utuh.",
      ),
      p(
        'Perhatikan signature-nya, `fn kata_pertama(teks: &str) -> &str`. Fungsi ini mengembalikan pinjaman, padahal di sub-bab 4.3 mengembalikan pinjaman dari fungsi ditolak. Bedanya, di sini yang dipinjam bukan nilai yang dibuat di dalam fungsi, melainkan bagian dari masukannya. Potongan yang dikembalikan menunjuk ke teks milik pemanggil, yang tetap hidup sesudah fungsi selesai. Compiler mengetahuinya dengan sendirinya, sehingga lifetime tidak perlu ditulis. Perhatikan juga bahwa fungsi yang sama menerima `&pesanan`, pinjaman ke `String`, dan `"Croissant"`, sebuah literal. Sub-bab 4.6 menjelaskan kenapa itu bisa.',
      ),

      h2('4. Slice dari array'),
      p(
        'Rust Book menyebut slice juga berlaku untuk array. Fungsi yang menerima slice array bisa menjumlahkan penjualan seminggu, hari kerja saja, atau akhir pekan saja, dengan kode yang sama.',
      ),
      code(
        'rust',
        `
        fn main() {
            let penjualan: [u32; 7] = [42, 38, 51, 47, 60, 85, 92];
            println!("Seminggu: {}", total(&penjualan));
            println!("Hari kerja: {}", total(&penjualan[..5]));
            println!("Akhir pekan: {}", total(&penjualan[5..]));
        }

        fn total(penjualan: &[u32]) -> u32 {
            let mut jumlah = 0;
            for gelas in penjualan {
                jumlah += gelas;
            }
            jumlah
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/potong\`
        Seminggu: 415
        Hari kerja: 238
        Akhir pekan: 177
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tipe parameter `&[u32]` tidak menyebut panjang, berbeda dengan `[u32; 7]` di sub-bab 2.4. Karena itu `total` menerima seluruh array, lima hari pertama, dan dua hari terakhir. Saat dipanggil dengan `&penjualan`, pinjaman ke seluruh array otomatis diterima sebagai slice. Di dalam fungsi, `for gelas in penjualan` memberikan pinjaman ke setiap elemen, dan `jumlah += gelas` menambahkan angka di baliknya. Jumlah hari kerja dan akhir pekan, 238 dan 177, sama dengan seminggu, 415.',
      ),
      p(
        'Bandingkan dengan program kasir sub-bab 3.5, yang tipe parameternya `[u32; JUMLAH_MENU]` dan harus diubah setiap kali menu bertambah. Dengan slice, fungsi tidak perlu tahu panjangnya. Kebanyakan fungsi Rust yang mengolah kumpulan nilai menerima slice dengan alasan ini.',
      ),

      h2('5. Batas potongan harus di antara karakter'),
      p(
        'Posisi di slice teks dihitung dalam byte, bukan dalam karakter. Untuk huruf ASCII keduanya sama, tetapi sub-bab 2.3 menunjukkan bahwa huruf seperti é memakai dua byte. Dimas mengambil empat byte pertama dari sebuah ulasan pelanggan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let ulasan = String::from("Café enak");
            let awal = &ulasan[0..4];
            println!("{awal}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/potong\`

        thread 'main' (159) panicked at src/main.rs:3:23:
        end byte index 4 is not a char boundary; it is inside 'é' (bytes 3..5 of string)
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Program ter-compile, lalu panic saat berjalan. C, a, dan f memakai byte 0, 1, dan 2. Huruf é memakai byte 3 dan 4, persis seperti disebut pesannya, bytes 3..5. Potongan `[0..4]` berhenti di tengah huruf é, dan Rust menolak membuat slice teks yang setengah karakter, karena hasilnya bukan teks UTF-8 yang sah. Rust Book memberi peringatan yang sama. Untuk teks yang mungkin berisi huruf beraksen atau simbol, jangan menghitung posisi slice sendiri. Cari posisinya dari teks itu, seperti `kata_pertama` mencari spasi, dan Rust Menengah membahas cara mengolah teks per karakter.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis fungsi `kata_terakhir` yang mengembalikan kata sesudah spasi terakhir. Telusuri byte dari belakang dengan `(0..bytes.len()).rev()` dari sub-bab 3.4. Tebak hasilnya untuk dua teks di `main`.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!("{}", kata_terakhir("LT02 Latte panas"));
            println!("{}", kata_terakhir("Croissant"));
        }

        fn kata_terakhir(teks: &str) -> &str {
            let bytes = teks.as_bytes();
            for i in (0..bytes.len()).rev() {
                if bytes[i] == b' ' {
                    return &teks[i + 1..];
                }
            }
            teks
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/potong\`
        panas
        Croissant
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Spasi terakhir di teks pertama ada di posisi 10, jadi potongannya dimulai satu sesudahnya, `[i + 1..]`, sampai ujung teks. Tanpa `+ 1`, hasilnya diawali spasi. Teks kedua tidak punya spasi, sehingga perulangan selesai tanpa `return`, dan seluruh teks dikembalikan. Kedua fungsi, `kata_pertama` dan `kata_terakhir`, tidak pernah menyalin teks, keduanya hanya menunjuk bagian dari masukan.',
      ),

      h2('Rangkuman'),
      ul(
        'Slice adalah pinjaman ke sebagian isi yang berurutan, dibuat dengan range di kurung siku, seperti `&pesanan[0..4]`, `[..4]`, `[11..]`, dan `[..]`.',
        '`&str` adalah string slice. Teks literal dan potongan `String` sama-sama `&str`, dan karena keduanya pinjaman baca, keduanya tidak bisa diubah.',
        'Fungsi boleh mengembalikan slice dari masukannya, karena yang dipinjam adalah teks milik pemanggil yang tetap hidup.',
        'Slice array bertipe `&[u32]` tidak menyebut panjang, sehingga satu fungsi bisa menerima seluruh array maupun sebagian.',
        'Posisi slice teks dihitung dalam byte dan harus jatuh di batas karakter. Potongan di tengah huruf seperti é menyebabkan panic.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebelum mengenal slice, Dimas menulis fungsi yang mengembalikan posisi akhir kode menu, lalu memakai posisi itu belakangan. Di antara keduanya, program mengosongkan teks pesanan dan mengisinya dengan pesanan berikutnya. Rust Book memberi contoh dengan pola yang sama.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut pesanan = String::from("LT02 Latte panas");
            let batas = akhir_kode(&pesanan);
            pesanan.clear();
            pesanan.push_str("CR Croissant");
            println!("Kode: {}", &pesanan[0..batas]);
        }

        fn akhir_kode(teks: &str) -> usize {
            let bytes = teks.as_bytes();
            for i in 0..bytes.len() {
                if bytes[i] == b' ' {
                    return i;
                }
            }
            teks.len()
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/potong\`
        Kode: CR C
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Laporan mencatat kode `CR C`, yang bukan kode menu apa pun. `batas` bernilai 4, dihitung dari pesanan Latte. Sesudah `clear` dan `push_str`, teksnya sudah berganti, tetapi angka 4 tidak tahu apa-apa tentang perubahan itu. Rust Book menjelaskan masalahnya. Angka posisi adalah nilai terpisah yang hanya bermakna untuk teks dalam keadaan tertentu, dan tidak ada yang menjamin keduanya tetap cocok. Program tidak error, tidak memberi warning, dan bila pesanan baru lebih pendek dari 4 byte, ia malah panic.',
      ),
      p(
        'Dengan slice, kode menu bukan angka terpisah, melainkan pinjaman ke teks pesanan. Dimas mengganti fungsinya dengan `kata_pertama`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut pesanan = String::from("LT02 Latte panas");
            let kode = kata_pertama(&pesanan);
            pesanan.clear();
            pesanan.push_str("CR Croissant");
            println!("Kode: {kode}");
        }

        fn kata_pertama(teks: &str) -> &str {
            let bytes = teks.as_bytes();
            for i in 0..bytes.len() {
                if bytes[i] == b' ' {
                    return &teks[0..i];
                }
            }
            teks
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
        error[E0502]: cannot borrow \`pesanan\` as mutable because it is also borrowed as immutable
         --> src/main.rs:4:5
          |
        3 |     let kode = kata_pertama(&pesanan);
          |                             -------- immutable borrow occurs here
        4 |     pesanan.clear();
          |     ^^^^^^^^^^^^^^^ mutable borrow occurs here
        5 |     pesanan.push_str("CR Croissant");
        6 |     println!("Kode: {kode}");
          |                      ---- immutable borrow later used here

        error[E0502]: cannot borrow \`pesanan\` as mutable because it is also borrowed as immutable
         --> src/main.rs:5:5
          |
        3 |     let kode = kata_pertama(&pesanan);
          |                             -------- immutable borrow occurs here
        4 |     pesanan.clear();
        5 |     pesanan.push_str("CR Croissant");
          |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ mutable borrow occurs here
        6 |     println!("Kode: {kode}");
          |                      ---- immutable borrow later used here

        For more information about this error, try \`rustc --explain E0502\`.
        error: could not compile \`potong\` (bin "potong") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kesalahan logika yang sama kini ditolak saat compile. `kode` adalah pinjaman baca ke `pesanan`, dan `clear` serta `push_str` butuh pinjaman ubah, sementara `kode` masih akan dipakai di baris 6. Aturan sub-bab 4.4 menolaknya, dua kali, satu untuk setiap baris yang mengubah. Rust Book menyebut ini menghapus satu golongan error sepenuhnya saat compile. Perbaikannya mengikuti maksud sebenarnya, cetak kode pesanan pertama sebelum teksnya diganti, lalu cari kode baru dari pesanan baru.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut pesanan = String::from("LT02 Latte panas");
            let kode = kata_pertama(&pesanan);
            println!("Kode: {kode}");
            pesanan.clear();
            pesanan.push_str("CR Croissant");
            let kode = kata_pertama(&pesanan);
            println!("Kode: {kode}");
        }

        fn kata_pertama(teks: &str) -> &str {
            let bytes = teks.as_bytes();
            for i in 0..bytes.len() {
                if bytes[i] == b' ' {
                    return &teks[0..i];
                }
            }
            teks
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/potong\`
        Kode: LT02
        Kode: CR
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini setiap pesanan mendapat kode yang benar, LT02 lalu CR. Pinjaman pertama berakhir di pemakaian terakhirnya, baris 4, sebelum teks diubah. Pelajaran dari kasus ini, nilai yang diturunkan dari data lain sebaiknya tetap terikat pada data itu. Angka posisi tidak terikat, sehingga bisa diam-diam menjadi basi. Slice terikat, sehingga compiler bisa menjaga keduanya tetap cocok.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Selain char boundary di bagian 5, slice teks juga panic bila posisinya melewati panjang teks.',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = String::from("LT02 Latte panas");
            let akhir = &pesanan[11..20];
            println!("{akhir}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/potong\`

        thread 'main' (203) panicked at src/main.rs:3:25:
        end byte index 20 is out of bounds for string of length 16
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Teksnya hanya 16 byte, jadi posisi akhir 20 berada di luar teks. Berbeda dengan index array konstan di sub-bab 2.4, compiler tidak menangkap kesalahan ini saat compile, dan program berhenti saat berjalan. Pakai bentuk `[11..]` bila yang dimaksud adalah sampai ujung, dan biarkan Rust menghitung panjangnya.',
      ),
      p('Error kedua muncul saat array dikirim ke fungsi yang meminta slice, tanpa tanda dan.'),
      code(
        'rust',
        `
        fn main() {
            let penjualan: [u32; 7] = [42, 38, 51, 47, 60, 85, 92];
            println!("Seminggu: {}", total(penjualan));
        }

        fn total(penjualan: &[u32]) -> u32 {
            let mut jumlah = 0;
            for gelas in penjualan {
                jumlah += gelas;
            }
            jumlah
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
        error[E0308]: mismatched types
         --> src/main.rs:3:36
          |
        3 |     println!("Seminggu: {}", total(penjualan));
          |                              ----- ^^^^^^^^^ expected \`&[u32]\`, found \`[u32; 7]\`
          |                              |
          |                              arguments to this function are incorrect
          |
        note: function defined here
         --> src/main.rs:6:4
          |
        6 | fn total(penjualan: &[u32]) -> u32 {
          |    ^^^^^ -----------------
        help: consider borrowing here
          |
        3 |     println!("Seminggu: {}", total(&penjualan));
          |                                    +

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`potong\` (bin "potong") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Fungsi meminta slice, pinjaman, dan menerima array utuh. Polanya sama dengan `&String` di sub-bab 4.3, dan sarannya pun sama, tambahkan tanda dan. Begitu dipinjam, `&penjualan` bertipe `&[u32; 7]` dan otomatis diterima sebagai `&[u32]`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`byte index 4 is not a char boundary`',
            'Posisi slice jatuh di tengah karakter multibyte seperti é',
            'Cari posisi dari isi teks, jangan dihitung sendiri',
          ],
          [
            '`end byte index 20 is out of bounds for string of length 16`',
            'Posisi akhir melewati panjang teks',
            'Pakai `[awal..]` untuk sampai ujung',
          ],
          [
            '`expected` `&[u32]`, `found` `[u32; 7]`',
            'Array dikirim tanpa tanda dan ke fungsi yang meminta slice',
            '`total(&penjualan)`',
          ],
          [
            '`cannot borrow` `pesanan` `as mutable because it is also borrowed as immutable`',
            'Teks diubah selama slice dari teks itu masih akan dipakai',
            'Selesaikan pemakaian slice dulu, lalu buat slice baru sesudah perubahan',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan posisi angka untuk dipakai belakangan',
            'Angka murah dan tidak meminjam apa pun',
            'Angka tidak tahu bila teksnya berubah, dan bisa menghasilkan potongan salah atau panic',
          ],
          [
            'Menghitung posisi slice dari jumlah huruf',
            'Untuk huruf ASCII, posisi byte dan huruf sama',
            'Huruf beraksen dan simbol memakai beberapa byte, dan slice di tengahnya panic',
          ],
          [
            'Mengira slice adalah salinan',
            'Isinya bisa dicetak seperti teks biasa',
            'Slice meminjam, sehingga teks aslinya tidak boleh diubah selama slice masih dipakai',
          ],
          [
            'Menulis tipe parameter `&[u32; 7]` untuk fungsi yang mengolah array',
            'Array yang dipakai memang tujuh elemen',
            'Fungsi hanya menerima tepat tujuh elemen. `&[u32]` menerima panjang berapa pun',
          ],
        ],
      ),
      p(
        'Kesalahan pertama adalah inti studi kasus di atas, dan berlaku jauh melampaui teks. Setiap kali kamu menyimpan angka posisi yang dihitung dari sebuah kumpulan, tanyakan apa yang terjadi bila kumpulan itu berubah sebelum angkanya dipakai. Bila jawabannya buruk, simpan slice, dan biarkan compiler yang mengawasi.',
      ),
      callout(
        'tip',
        'Slice adalah jendela, bukan foto',
        'Bayangkan slice sebagai jendela yang menghadap sebagian teks atau array. Yang terlihat lewat jendela selalu isi aslinya, dan selama jendela masih dipakai, isinya tidak boleh dipindah atau diubah. Bila butuh foto yang tidak ikut berubah, buat salinan dengan `to_string` atau `clone`.',
      ),

      references(
        {
          label: 'The Slice Type',
          href: 'https://doc.rust-lang.org/stable/book/ch04-03-slices.html',
          source: 'The Rust Programming Language',
          note: 'String slice, string literal sebagai slice, slice array, dan contoh first_word',
        },
        {
          label: 'Primitive Type slice',
          href: 'https://doc.rust-lang.org/std/primitive.slice.html',
          source: 'The Rust Standard Library',
        },
        {
          label: 'Primitive Type str',
          href: 'https://doc.rust-lang.org/std/primitive.str.html',
          source: 'The Rust Standard Library',
          note: 'Method as_bytes dan aturan batas karakter UTF-8',
        },
      ),
    ],
  ),
  written(
    'string-dan-str-dalam-fungsi',
    'String dan &str dalam Fungsi',
    17,
    'Memilih tipe parameter teks yang paling luwes, mengubah antara String dan &str, memutuskan kapan fungsi mengembalikan String baru dan kapan potongan dari masukannya, kapan fungsi perlu memiliki teks, dan apa yang terjadi saat pinjaman datang dari dua masukan.',
    [
      p(
        'Di sub-bab 3.5, Dimas mencoba membuat `baca_baris` mengembalikan teks yang sudah di-`trim`, dan compiler menolak dengan `E0515`. Waktu itu jawabannya hanya "kembalikan `String`, nanti Bab 4 menjelaskan". Kini semua bahannya sudah ada, yaitu ownership, reference, dan slice. Yang tersisa adalah menyusunnya menjadi kebiasaan sehari-hari, karena hampir setiap fungsi yang kamu tulis menerima atau mengembalikan teks.',
      ),
      p(
        'Pertanyaannya selalu sama. Parameter teks sebaiknya `String`, `&String`, `&str`, atau `&mut String`? Nilai kembaliannya `String` atau `&str`? Sub-bab ini memberi pedoman yang dipakai developer Rust, mengikuti bagian String Slices as Parameters di Rust Book.',
      ),

      terms(
        {
          term: 'deref coercion',
          meaning:
            'Pengubahan otomatis yang dilakukan compiler saat sebuah reference dikirim ke fungsi yang meminta tipe reference lain yang cocok. `&String` yang dikirim ke parameter `&str` otomatis diubah menjadi slice seluruh teksnya. Rust Book menyebut fitur ini dan membahas cara kerjanya di bab yang jauh lebih lanjut.',
        },
        {
          term: '`to_string` dan `String::from`',
          meaning:
            'Dua cara membuat `String` baru dari `&str`, misalnya `"Latte".to_string()` atau `String::from("Latte")`. Keduanya memesan ruang di heap dan menyalin teksnya, jadi hasilnya dimiliki sepenuhnya oleh variabel penerimanya.',
        },
        {
          term: '`as_str`',
          meaning:
            'Method `String` yang mengembalikan `&str` ke seluruh isinya, sama dengan `&teks[..]`. Kebanyakan waktu tidak perlu ditulis, karena `&teks` sudah cukup berkat deref coercion.',
        },
        {
          term: 'owned dan borrowed',
          meaning:
            'Dua istilah yang sering muncul di pesan compiler. Owned berarti dimiliki, seperti `String`. Borrowed berarti dipinjam, seperti `&str` dan `&String`. Saran compiler seperti return an owned value berarti kembalikan nilai yang dimiliki, misalnya `String`, bukan pinjaman.',
        },
        {
          term: 'lifetime annotation',
          meaning:
            "Penanda seperti `'a` yang ditulis di signature untuk menyatakan hubungan umur antara pinjaman masukan dan pinjaman keluaran. Compiler biasanya menyimpulkan sendiri, dan baru meminta penanda ini bila ada lebih dari satu pinjaman masukan yang mungkin dikembalikan. Cara menulisnya dibahas di Rust Menengah.",
        },
      ),

      h2('1. Parameter &str menerima semua jenis teks'),
      p(
        'Buat project baru bernama `teks`. Fungsi `sapa` menerima `&str`, lalu dipanggil dengan tiga jenis teks yang berbeda.',
      ),
      code(
        'text',
        `
        $ cargo new teks
            Creating binary (application) \`teks\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd teks
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let nama = String::from("Bu Rina");
            sapa(&nama);
            sapa("Dimas");
            sapa(&nama[..2]);
        }

        fn sapa(nama: &str) {
            println!("Selamat pagi, {nama}!");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling teks v0.1.0 (/home/dimas/belajar-rust/teks)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/teks\`
        Selamat pagi, Bu Rina!
        Selamat pagi, Dimas!
        Selamat pagi, Bu!
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Satu fungsi menerima pinjaman ke `String`, teks literal, dan potongan `String`. Teks literal dan potongan sudah `&str`, jadi jelas cocok. Pinjaman `&nama` bertipe `&String`, dan compiler mengubahnya otomatis menjadi `&str` yang menunjuk seluruh isinya. Rust Book menyebut pengubahan ini deref coercion, dan menjelaskan bahwa inilah alasan developer Rust yang berpengalaman menulis parameter teks sebagai `&str`, bukan `&String`.',
      ),
      p(
        'Pengubahan ini hanya berjalan satu arah. `&String` bisa diubah menjadi `&str`, tetapi teks literal tidak bisa menjadi `&String`, karena tidak ada `String` di balik teks literal. Ganti tipe parameter `sapa` menjadi `&String`, dan pemanggilan dengan `"Dimas"` ditolak. Pesannya ada di bagian error di bawah.',
      ),

      h2('2. Mengubah antara String dan &str'),
      p(
        'Kadang kamu butuh `String` dari `&str`, misalnya untuk menyimpan teks yang akan diubah, dan kadang sebaliknya. Masing-masing arah punya cara yang jelas.',
      ),
      code(
        'rust',
        `
        fn main() {
            let dari_literal = String::from("Latte");
            let juga_dari_literal = "Kopi susu".to_string();
            let pinjaman: &str = &dari_literal;
            let juga_pinjaman = juga_dari_literal.as_str();
            println!("{dari_literal} {juga_dari_literal} {pinjaman} {juga_pinjaman}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling teks v0.1.0 (/home/dimas/belajar-rust/teks)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/teks\`
        Latte Kopi susu Latte Kopi susu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dari `&str` ke `String`, ada `String::from` yang sudah kamu kenal dan `to_string` yang hasilnya sama. Keduanya menyalin teks ke heap, sehingga ada biayanya, sama seperti `clone`. Dari `String` ke `&str`, cukup pinjam dengan tanda dan, karena deref coercion mengurus sisanya bila tipe tujuannya jelas, seperti annotation `&str` di baris ketiga. `as_str` melakukan hal yang sama dengan lebih eksplisit. Arah ini gratis, karena tidak ada yang disalin.',
      ),
      table(
        ['Dari', 'Ke', 'Cara', 'Biaya'],
        [
          ['`&str`', '`String`', '`String::from(t)`, `t.to_string()`', 'Menyalin teks ke heap'],
          ['`String`', '`&str`', '`&t`, `t.as_str()`, `&t[..]`', 'Gratis, hanya pinjaman'],
          ['`String`', 'Potongan `&str`', '`&t[0..4]`', 'Gratis, hanya pinjaman'],
          ['`&String`', '`&str`', 'Otomatis saat dikirim ke parameter `&str`', 'Gratis'],
        ],
      ),

      h2('3. Mengembalikan teks, String atau &str'),
      p(
        'Aturan untuk nilai kembalian bergantung pada asal teksnya. Bila fungsi membuat teks baru, kembalikan `String`. Bila fungsi mengembalikan bagian dari masukannya, kembalikan `&str`. Program berikut memakai keduanya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let ketikan = String::from("  Bu Rina\\n");
            let nama = bersihkan(&ketikan);
            let judul = judul_struk(nama);
            println!("[{nama}]");
            println!("{judul}");
        }

        fn bersihkan(teks: &str) -> &str {
            teks.trim()
        }

        fn judul_struk(nama: &str) -> String {
            format!("PESANAN {}", nama.to_uppercase())
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling teks v0.1.0 (/home/dimas/belajar-rust/teks)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/teks\`
        [Bu Rina]
        PESANAN BU RINA
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`ketikan` meniru hasil `read_line`, lengkap dengan spasi di depan dan baris baru di belakang. `bersihkan` mengembalikan `teks.trim()`, potongan dari masukannya tanpa spasi dan baris baru, sehingga tipe hasilnya `&str`. Tidak ada yang disalin. Kurung siku di keluaran memperlihatkan bahwa spasi dan baris barunya memang sudah hilang.',
      ),
      p(
        '`judul_struk` membuat teks yang belum pernah ada, huruf besar dari nama dengan awalan PESANAN. `to_uppercase` sendiri sudah menghasilkan `String` baru, karena huruf besar adalah teks yang berbeda dari aslinya, dan `format!` menyusunnya menjadi `String` lain. Teks baru tidak punya pemilik selain fungsi yang membuatnya, jadi kepemilikannya harus diserahkan ke pemanggil sebagai `String`.',
      ),
      p(
        'Kini error `E0515` di sub-bab 3.5 terjelaskan sepenuhnya. Di sana, `baca_baris` membuat `String` di dalam dirinya lalu mencoba mengembalikan `teks.trim()`, potongan dari `String` milik fungsi itu sendiri. Sesudah fungsi selesai, `String` itu dilepas, dan potongannya akan menunjuk ke memori yang sudah tidak ada. `bersihkan` di atas tidak bermasalah, karena teks yang dipotong adalah milik pemanggil, `ketikan`, yang tetap hidup. Bentuk kodenya hampir sama, tetapi pemilik teksnya berbeda, dan itulah satu-satunya yang menentukan.',
      ),

      h2('4. Kapan fungsi perlu memiliki teks'),
      p(
        'Kebanyakan fungsi cukup meminjam. Ada dua cara lain untuk fungsi yang perlu mengubah teks, dan keduanya punya tempat masing-masing.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut catatan = String::from("Latte");
            tambah_keterangan(&mut catatan, "tanpa gula");
            let catatan_baru = dengan_keterangan(catatan, "es sedikit");
            println!("{catatan_baru}");
        }

        fn tambah_keterangan(catatan: &mut String, keterangan: &str) {
            catatan.push_str(", ");
            catatan.push_str(keterangan);
        }

        fn dengan_keterangan(mut catatan: String, keterangan: &str) -> String {
            catatan.push_str(", ");
            catatan.push_str(keterangan);
            catatan
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling teks v0.1.0 (/home/dimas/belajar-rust/teks)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/teks\`
        Latte, tanpa gula, es sedikit
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`tambah_keterangan` adalah fungsi sub-bab 4.4. Ia meminjam dengan izin mengubah, dan pemanggil tetap memiliki catatannya. `dengan_keterangan` menerima `String` utuh, mengubahnya, lalu mengembalikannya. Perhatikan `mut` di depan nama parameter. Parameter adalah variabel milik fungsi, dan seperti variabel lain, ia harus `mut` supaya boleh diubah. Sesudah pemanggilan itu, `catatan` di `main` sudah berpindah, dan yang dipakai adalah `catatan_baru`.',
      ),
      p(
        'Kapan memilih yang kedua? Saat pemanggil memang tidak membutuhkan versi lamanya lagi, misalnya teks yang sedang dibentuk langkah demi langkah dan baru dipakai di akhir. Menerima `String` juga tepat bila fungsi akan menyimpan teks itu, seperti memasukkannya ke dalam struct di Bab 5. Untuk sekadar membaca, tidak ada alasan memiliki.',
      ),
      table(
        ['Fungsi perlu', 'Tipe parameter', 'Contoh'],
        [
          ['Hanya membaca teks', '`&str`', '`sapa(nama: &str)`, pilihan pertama'],
          [
            'Mengubah teks milik pemanggil',
            '`&mut String`',
            '`tambah_keterangan(catatan: &mut String, ...)`',
          ],
          [
            'Mengambil alih teks untuk diubah atau disimpan',
            '`String`',
            '`dengan_keterangan(mut catatan: String, ...)`',
          ],
          [
            'Membaca teks, tapi hanya `String` yang boleh',
            '`&String`',
            'Hampir tidak pernah ada alasannya',
          ],
        ],
      ),
      table(
        ['Fungsi menghasilkan', 'Tipe hasil', 'Contoh'],
        [
          [
            'Teks baru, misalnya dari `format!`',
            '`String`',
            '`judul_struk`, `rupiah` di sub-bab 3.5',
          ],
          [
            'Potongan dari satu masukan teks',
            '`&str`',
            '`bersihkan`, `kata_pertama` di sub-bab 4.5',
          ],
          ['Potongan dari teks yang dibuat di dalam fungsi', 'Tidak bisa', 'Kembalikan `String`'],
        ],
      ),

      h2('5. Pinjaman dari dua masukan'),
      p(
        'Satu situasi lagi membutuhkan perhatian. Fungsi yang menerima dua teks dan mengembalikan salah satunya, misalnya nama menu yang lebih panjang.',
      ),
      code(
        'rust',
        `
        fn main() {
            let a = String::from("Latte");
            let b = String::from("Kopi susu");
            println!("{}", lebih_panjang(&a, &b));
        }

        fn lebih_panjang(a: &str, b: &str) -> &str {
            if a.len() >= b.len() { a } else { b }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling teks v0.1.0 (/home/dimas/belajar-rust/teks)
        error[E0106]: missing lifetime specifier
         --> src/main.rs:7:39
          |
        7 | fn lebih_panjang(a: &str, b: &str) -> &str {
          |                     ----     ----     ^ expected named lifetime parameter
          |
          = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from \`a\` or \`b\`
        help: consider introducing a named lifetime parameter
          |
        7 | fn lebih_panjang<'a>(a: &'a str, b: &'a str) -> &'a str {
          |                 ++++     ++          ++          ++

        For more information about this error, try \`rustc --explain E0106\`.
        error: could not compile \`teks\` (bin "teks") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kode error-nya sama dengan dangling reference di sub-bab 4.3, tetapi penjelasan di baris `help` pertama berbeda. Pinjaman yang dikembalikan berasal dari salah satu masukan, tetapi signature tidak menyebut dari yang mana. Dengan satu masukan, compiler bisa menyimpulkannya sendiri, seperti di `bersihkan` dan `kata_pertama`. Dengan dua masukan, ia tidak bisa menebak, dan pemanggil perlu tahu teks mana yang harus tetap hidup.',
      ),
      p(
        "Saran `help` kedua menulis lifetime annotation, `'a`, yang menyatakan bahwa hasilnya hidup selama kedua masukan sama-sama hidup. Itu jawaban yang benar, dan Rust Menengah membahasnya bersama generic. Sementara itu, ada jalan keluar dengan alat yang sudah kamu punya, yaitu mengembalikan `String`. Ubah tipe hasilnya menjadi `String` dan kedua cabangnya menjadi `a.to_string()` dan `b.to_string()`, dan program mencetak Kopi susu. Biayanya satu salinan teks, dan untuk nama menu yang pendek, biaya itu tidak terasa.",
      ),

      h2('Coba sendiri'),
      p(
        'Tulis fungsi `baris_pesanan` yang menerima nama menu dan jumlah gelas, lalu mengembalikan teks seperti 2 x Latte. Panggil dengan potongan dari teks pesanan dan dengan teks literal, lalu cetak pesanan aslinya. Tentukan sendiri tipe parameter dan tipe hasilnya sebelum melihat jawabannya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = String::from("LT02 Latte panas");
            let menu = &pesanan[5..10];
            println!("{}", baris_pesanan(menu, 2));
            println!("{}", baris_pesanan("Croissant", 1));
            println!("Pesanan asli: {pesanan}");
        }

        fn baris_pesanan(menu: &str, jumlah: u32) -> String {
            format!("{jumlah} x {menu}")
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling teks v0.1.0 (/home/dimas/belajar-rust/teks)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/teks\`
        2 x Latte
        1 x Croissant
        Pesanan asli: LT02 Latte panas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Parameter `menu` cukup `&str`, karena fungsi hanya membacanya, dan pilihan itu membuat potongan maupun literal sama-sama diterima. Hasilnya `String`, karena teks 2 x Latte belum pernah ada dan dibuat oleh `format!`. `jumlah` adalah `u32` biasa, karena angka `Copy` dan tidak perlu dipinjam. Pesanan asli tetap utuh, karena tidak ada yang mengambil alih atau mengubahnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Untuk parameter teks yang hanya dibaca, pakai `&str`. Parameter itu menerima teks literal, potongan, dan pinjaman `String` berkat deref coercion.',
        'Dari `&str` ke `String` dengan `String::from` atau `to_string`, yang menyalin teks. Dari `String` ke `&str` cukup dipinjam, `&teks` atau `as_str`, tanpa biaya.',
        'Kembalikan `String` untuk teks baru buatan fungsi, dan `&str` untuk potongan dari satu masukan. Potongan dari teks yang dibuat di dalam fungsi tidak bisa dikembalikan, dan itulah `E0515` di sub-bab 3.5.',
        'Pakai `&mut String` untuk mengubah teks milik pemanggil, dan `String` bila fungsi mengambil alih teks untuk diubah atau disimpan.',
        'Mengembalikan pinjaman dari salah satu dari dua masukan membutuhkan lifetime annotation, bahan Rust Menengah. Sementara itu, kembalikan `String`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis fungsi salam untuk bagian atas struk. Karena nama pelanggan disimpan sebagai `String`, ia memberi parameternya tipe `String` juga.',
      ),
      code(
        'rust',
        `
        fn main() {
            let nama = String::from("Bu Rina");
            println!("{}", salam(nama));
            println!("Struk atas nama {nama}");
        }

        fn salam(nama: String) -> String {
            format!("Selamat pagi, {nama}!")
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling teks v0.1.0 (/home/dimas/belajar-rust/teks)
        error[E0382]: borrow of moved value: \`nama\`
         --> src/main.rs:4:32
          |
        2 |     let nama = String::from("Bu Rina");
          |         ---- move occurs because \`nama\` has type \`String\`, which does not implement the \`Copy\` trait
        3 |     println!("{}", salam(nama));
          |                          ---- value moved here
        4 |     println!("Struk atas nama {nama}");
          |                                ^^^^ value borrowed here after move
          |
        note: consider changing this parameter type in function \`salam\` to borrow instead if owning the value isn't necessary
         --> src/main.rs:7:16
          |
        7 | fn salam(nama: String) -> String {
          |    -----       ^^^^^^ this parameter takes ownership of the value
          |    |
          |    in this function
        help: consider cloning the value if the performance cost is acceptable
          |
        3 |     println!("{}", salam(nama.clone()));
          |                              ++++++++

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`teks\` (bin "teks") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan ini sudah kamu kenal sejak sub-bab 4.1. Yang menarik adalah dua jalan keluar yang ditawarkannya. `help` menyarankan `clone`, yang membuat program ter-compile dengan biaya satu salinan nama setiap kali salam dicetak. `note` menyarankan mengubah parameter menjadi pinjaman bila kepemilikan tidak diperlukan. `salam` hanya membaca nama untuk disusun ke dalam `format!`, jadi kepemilikan memang tidak diperlukan. Dimas mengikuti `note`, bukan `help`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let nama = String::from("Bu Rina");
            println!("{}", salam(&nama));
            println!("Struk atas nama {nama}");
            println!("{}", salam("Dimas"));
        }

        fn salam(nama: &str) -> String {
            format!("Selamat pagi, {nama}!")
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling teks v0.1.0 (/home/dimas/belajar-rust/teks)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/teks\`
        Selamat pagi, Bu Rina!
        Struk atas nama Bu Rina
        Selamat pagi, Dimas!
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Perubahan satu kata di signature, dari `String` menjadi `&str`, membawa dua manfaat. `nama` tetap bisa dipakai sesudahnya tanpa salinan, dan `salam` kini juga menerima teks literal seperti `"Dimas"`, yang sebelumnya harus diubah dulu menjadi `String`. Pelajarannya, tipe parameter adalah janji fungsi kepada pemanggilnya. Fungsi yang meminta `String` padahal hanya membaca memaksa setiap pemanggil menyerahkan atau menyalin teksnya. Mulailah dari `&str`, dan naikkan ke `&mut String` atau `String` hanya bila fungsi benar-benar membutuhkannya.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama muncul bila parameter ditulis `&String` lalu dipanggil dengan teks literal.',
      ),
      code(
        'rust',
        `
        fn main() {
            let nama = String::from("Bu Rina");
            sapa(&nama);
            sapa("Dimas");
        }

        fn sapa(nama: &String) {
            println!("Selamat pagi, {nama}!");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling teks v0.1.0 (/home/dimas/belajar-rust/teks)
        error[E0308]: mismatched types
         --> src/main.rs:4:10
          |
        4 |     sapa("Dimas");
          |     ---- ^^^^^^^ expected \`&String\`, found \`&str\`
          |     |
          |     arguments to this function are incorrect
          |
          = note: expected reference \`&String\`
                     found reference \`&'static str\`
        note: function defined here
         --> src/main.rs:7:4
          |
        7 | fn sapa(nama: &String) {
          |    ^^^^ -------------

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`teks\` (bin "teks") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pemanggilan dengan `&nama` di baris 3 diterima, yang ditolak hanya `"Dimas"` di baris 4. Baris `note` menyebut tipe literal itu `&\'static str`. `\'static` adalah lifetime teks yang tersimpan di executable, yang hidup selama program berjalan. Tidak ada saran `help` kali ini, karena compiler tidak tahu apakah kamu ingin mengubah argumen atau parameternya. Perbaikan yang tepat adalah mengubah parameter menjadi `&str`, seperti di bagian 1.',
      ),
      p('Error kedua muncul saat teks literal dimasukkan ke variabel bertipe `String`.'),
      code(
        'rust',
        `
        fn main() {
            let menu: String = "Latte";
            println!("{menu}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling teks v0.1.0 (/home/dimas/belajar-rust/teks)
        error[E0308]: mismatched types
         --> src/main.rs:2:24
          |
        2 |     let menu: String = "Latte";
          |               ------   ^^^^^^^ expected \`String\`, found \`&str\`
          |               |
          |               expected due to this
          |
        help: try using a conversion method
          |
        2 |     let menu: String = "Latte".to_string();
          |                               ++++++++++++

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`teks\` (bin "teks") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Teks literal adalah pinjaman, sedangkan `String` adalah teks yang dimiliki, jadi Rust tidak mengubahnya diam-diam, karena perubahan ke arah ini memesan ruang di heap. Saran `help` menambahkan `to_string`. Sebelum mengikutinya, tanyakan apakah variabel ini memang perlu `String`. Bila teksnya tidak akan diubah, `let menu = "Latte";` sudah cukup.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`expected` `&String`, `found` `&str`',
            'Parameter `&String` dipanggil dengan teks literal atau potongan',
            'Ubah parameter menjadi `&str`',
          ],
          [
            '`expected` `String`, `found` `&str`',
            'Teks pinjaman dimasukkan ke tempat yang meminta teks dimiliki',
            'Pertimbangkan `&str`, atau ubah dengan `to_string`',
          ],
          [
            '`cannot return value referencing local variable`',
            'Mengembalikan potongan dari `String` yang dibuat di dalam fungsi',
            'Kembalikan `String`, atau terima teksnya sebagai parameter `&str`',
          ],
          [
            '`does not say whether it is borrowed from` `a` `or` `b`',
            'Pinjaman yang dikembalikan bisa berasal dari dua masukan',
            'Kembalikan `String` untuk sekarang, lifetime di Rust Menengah',
          ],
          [
            '`borrow of moved value` sesudah memanggil fungsi berparameter `String`',
            'Fungsi mengambil alih teks yang hanya perlu dibaca',
            'Ikuti `note`, ubah parameter menjadi `&str`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `String` untuk semua parameter teks',
            'Teks yang dipakai di program memang `String`',
            'Setiap pemanggil harus menyerahkan atau menyalin teksnya, dan teks literal tidak bisa dikirim langsung',
          ],
          [
            'Memakai `&String` untuk parameter teks',
            'Terlihat seperti pinjaman yang tepat untuk `String`',
            'Teks literal dan potongan ditolak. `&str` menerima semuanya',
          ],
          [
            'Mengembalikan `&str` dari teks yang baru dibuat',
            'Pinjaman terasa lebih hemat',
            'Teks baru dilepas saat fungsi selesai. Kembalikan `String`',
          ],
          [
            'Mengikuti saran `clone` alih-alih `note` tentang pinjaman',
            'Saran `help` biasanya yang paling atas diikuti',
            'Program jalan, tetapi teks disalin di setiap pemanggilan tanpa perlu',
          ],
        ],
      ),
      p(
        'Keempat kesalahan ini berujung pada satu kebiasaan. Saat menulis signature, tanyakan apa yang dilakukan fungsi dengan teks itu, membaca, mengubah, atau mengambil alih, lalu pilih tipe yang paling ringan yang cukup untuk pekerjaan itu. Dalam kebanyakan kasus jawabannya `&str` masuk dan `String` keluar.',
      ),
      callout(
        'info',
        'Bab 4 selesai, dan ownership akan terus menemanimu',
        'Rust Book menutup bab ownership dengan mengingatkan bahwa konsep ini memengaruhi hampir semua bagian Rust yang lain. Di Bab 5, struct akan memiliki teksnya sendiri dengan `String`, dan method akan meminjam struct dengan `&self` dan `&mut self`, tanda dan yang sama dengan yang kamu pelajari di sini.',
      ),

      references(
        {
          label: 'The Slice Type',
          href: 'https://doc.rust-lang.org/stable/book/ch04-03-slices.html',
          source: 'The Rust Programming Language',
          note: 'Bagian String Slices as Parameters dan deref coercion',
        },
        {
          label: 'References and Borrowing',
          href: 'https://doc.rust-lang.org/stable/book/ch04-02-references-and-borrowing.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Dangling References, kembalikan nilai yang dimiliki',
        },
        {
          label: 'Struct String',
          href: 'https://doc.rust-lang.org/std/string/struct.String.html',
          source: 'The Rust Standard Library',
          note: 'Konversi from, to_string, as_str, dan deref ke str',
        },
        {
          label: 'E0515',
          href: 'https://doc.rust-lang.org/error_codes/E0515.html',
          source: 'Rust Compiler Error Index',
        },
      ),
    ],
  ),
];
