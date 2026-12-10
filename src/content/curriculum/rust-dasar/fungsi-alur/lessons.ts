import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Dasar — Chapter 3, five lessons.
 *
 * Functions with parameters and return values, statements and expressions, if as an expression,
 * the three loops, and a practice lesson that builds the cashier Chapter 2 promised: a rupiah
 * function with thousand separators, if replacing the `member as u32` trick, a loop that sums an
 * array, and a loop that asks again when the cashier types something that is not a number
 * (plans/jalur-rust/planning.md, section 7).
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh, and every file block passes
 * `rustfmt --check` unless it is deliberately broken for an error section. Each lesson starts in
 * an empty /home/dimas/belajar-rust folder and creates its own project with cargo new.
 */
export const lessons: LessonDraft[] = [
  written(
    'fungsi-dan-parameter',
    'Fungsi dan Parameter',
    17,
    'Memecah program menjadi fungsi dengan fn, memberi fungsi parameter bertipe, mengembalikan nilai dengan tanda panah dan tipe hasil, memanggil fungsi dari fungsi lain, serta kenapa urutan argumen bertipe sama perlu diwaspadai.',
    [
      p(
        'Program kasir Dimas di akhir Bab 2 sudah berjalan, tetapi isinya satu `fn main()` panjang dari atas sampai bawah. Rumus subtotal ditulis berulang untuk setiap menu, rumus diskon muncul di dua tempat, dan format satu baris struk disalin persis tiga kali. Saat Bu Rina meminta kolom harga dilebarkan sedikit, Dimas harus mengubah tiga baris yang sama dan berharap tidak ada yang terlewat.',
      ),
      p(
        'Masalah ini mirip harga Latte di sub-bab 2.5, hanya saja yang berulang kali ini bukan angka, melainkan langkah kerja. Konstanta memberi nama pada nilai tetap. Fungsi memberi nama pada sekumpulan langkah, sehingga langkah itu cukup ditulis sekali dan dipanggil di mana pun dibutuhkan. Sub-bab ini mengikuti bagian Functions di Rust Book bab 3.',
      ),

      terms(
        {
          term: 'fungsi',
          meaning:
            'Sekumpulan langkah yang diberi nama, sehingga bisa dijalankan berkali-kali hanya dengan menyebut namanya. `main` yang kamu tulis sejak Bab 1 adalah fungsi, dan `println!` bukan, karena tanda serunya menandakan macro. Rust Book menyebut fungsi ada di mana-mana dalam kode Rust.',
        },
        {
          term: '`fn`',
          meaning:
            'Kata kunci untuk mendefinisikan fungsi, singkatan dari function. Bentuknya `fn`, nama fungsi, sepasang kurung biasa, lalu badan fungsi di antara kurung kurawal. Nama fungsi ditulis snake_case, sama seperti nama variabel.',
        },
        {
          term: 'definisi dan pemanggilan',
          meaning:
            'Definisi adalah tempat fungsi ditulis, misalnya `fn cetak_garis() { ... }`. Pemanggilan adalah tempat fungsi dijalankan, ditulis dengan nama dan kurung, misalnya `cetak_garis();`. Satu definisi bisa dipanggil sebanyak yang kamu mau.',
        },
        {
          term: 'parameter',
          meaning:
            'Variabel khusus di dalam kurung definisi fungsi yang menerima nilai dari pemanggil, misalnya `harga: u32`. Setiap parameter wajib ditulis tipenya. Rust Book menjelaskan ini keputusan desain yang disengaja, supaya compiler hampir tidak pernah perlu bertanya tipe di bagian lain kode.',
        },
        {
          term: 'argumen',
          meaning:
            'Nilai sungguhan yang dikirim saat fungsi dipanggil, misalnya 22000 dan 2 di `subtotal(22000, 2)`. Rust Book mengakui bahwa dalam percakapan sehari-hari orang sering menyebut keduanya parameter. Yang penting, argumen dicocokkan dengan parameter menurut urutan, bukan menurut nama.',
        },
        {
          term: 'signature',
          meaning:
            'Baris pembuka definisi fungsi, yaitu nama, daftar parameter beserta tipenya, dan tipe hasilnya. Contohnya `fn subtotal(harga: u32, jumlah: u32) -> u32`. Signature adalah janji fungsi kepada pemanggilnya, dan compiler memeriksa setiap pemanggilan terhadap janji itu.',
        },
        {
          term: 'nilai kembalian (return value)',
          meaning:
            'Nilai yang diserahkan fungsi kembali kepada pemanggilnya. Tipenya ditulis sesudah tanda panah `->` di signature. Rust Book menjelaskan bahwa nilai kembalian adalah nilai expression terakhir di badan fungsi, yaitu baris terakhir yang ditulis tanpa titik koma.',
        },
        {
          term: '`return`',
          meaning:
            'Kata kunci untuk keluar dari fungsi lebih awal sambil membawa sebuah nilai, misalnya `return 0;`. Rust Book menyebut kebanyakan fungsi tidak memakainya dan cukup mengandalkan expression terakhir. `return` berguna saat fungsi perlu berhenti di tengah, dan sub-bab 3.3 memakainya bersama `if`.',
        },
      ),

      h2('1. Fungsi pertama'),
      p('Buat project baru bernama `fungsi`.'),
      code(
        'text',
        `
        $ cargo new fungsi
            Creating binary (application) \`fungsi\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd fungsi
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kepala struk Kopi Pagi diapit dua garis. Daripada menulis format garis dua kali, bungkus dengan fungsi.',
      ),
      code(
        'rust',
        `
        fn main() {
            cetak_garis();
            println!("KOPI PAGI");
            cetak_garis();
        }

        fn cetak_garis() {
            println!("{:-<20}", "");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi v0.1.0 (/home/dimas/belajar-rust/fungsi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/fungsi\`
        --------------------
        KOPI PAGI
        --------------------
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Fungsi `cetak_garis` didefinisikan di bawah `main` dengan bentuk yang sama seperti `main` sendiri, kata kunci `fn`, nama, kurung kosong, dan badan di antara kurung kurawal. Di dalam `main`, fungsi itu dipanggil dua kali dengan menulis namanya diikuti kurung dan titik koma. Setiap pemanggilan menjalankan seluruh badan fungsi, lalu program kembali ke baris sesudah pemanggilan itu.',
      ),
      p(
        'Perhatikan bahwa `cetak_garis` ditulis sesudah `main`, padahal dipanggil di dalamnya. Rust Book menjelaskan bahwa Rust tidak peduli di mana fungsi didefinisikan, selama berada di scope yang bisa dilihat pemanggilnya. Banyak programmer Rust menaruh `main` di atas supaya pembaca langsung melihat alur besar program, lalu fungsi pembantu di bawahnya.',
      ),

      h2('2. Parameter, nilai yang dikirim ke fungsi'),
      p(
        'Fungsi tanpa parameter selalu mengerjakan hal yang persis sama. Satu baris struk berbeda untuk setiap menu, jadi fungsinya perlu menerima nama menu, jumlah, dan subtotal.',
      ),
      code(
        'rust',
        `
        fn main() {
            cetak_baris("Latte", 2, 44000);
            cetak_baris("Kopi susu", 1, 18000);
        }

        fn cetak_baris(menu: &str, jumlah: u32, subtotal: u32) {
            println!("{menu:<12}{jumlah:>4}{subtotal:>10}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi v0.1.0 (/home/dimas/belajar-rust/fungsi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/fungsi\`
        Latte          2     44000
        Kopi susu      1     18000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di dalam kurung definisi ada tiga parameter, dipisah koma, masing-masing dengan nama dan tipe, persis seperti type annotation di `let`. `menu` bertipe `&str`, tipe teks yang kamu kenal sejak sub-bab 2.3, dan dua lainnya `u32`. Saat `cetak_baris("Latte", 2, 44000)` dipanggil, argumen pertama masuk ke parameter pertama, kedua ke kedua, ketiga ke ketiga. Di dalam fungsi, parameter dipakai seperti variabel biasa.',
      ),
      p(
        'Format di dalam `println!` menggabungkan dua hal dari sub-bab 2.5, placeholder bernama dan pengaturan lebar. `{menu:<12}` berarti cetak `menu` rata kiri dengan lebar 12. Kini lebar kolom hanya ditulis di satu tempat. Bila Bu Rina meminta kolom lebih lebar, cukup ubah fungsi ini, dan semua baris struk ikut berubah.',
      ),
      p(
        'Rust Book menjelaskan kenapa tipe parameter wajib ditulis, padahal untuk `let` compiler bisa menebak. Dengan tipe di signature, compiler tahu apa yang diharapkan fungsi tanpa harus melihat semua tempat fungsi itu dipanggil, dan pesan error-nya pun bisa lebih jelas. Tanpa tipe, compiler menolak signature itu, dan bagian error di bawah memperlihatkan pesannya.',
      ),

      h2('3. Nilai kembalian'),
      p(
        'Fungsi yang mencetak berguna, tetapi lebih sering kamu butuh fungsi yang menghitung lalu menyerahkan hasilnya. Tipe hasil ditulis sesudah tanda panah, yaitu tanda minus dan tanda lebih besar.',
      ),
      code(
        'rust',
        `
        const HARGA_LATTE: u32 = 22_000;
        const HARGA_CROISSANT: u32 = 20_000;

        fn main() {
            let total = total_pesanan(2, 1);
            println!("Total: {total}");
            println!("Diskon member: {}", diskon_member(total));
        }

        fn subtotal(harga: u32, jumlah: u32) -> u32 {
            harga * jumlah
        }

        fn total_pesanan(latte: u32, croissant: u32) -> u32 {
            subtotal(HARGA_LATTE, latte) + subtotal(HARGA_CROISSANT, croissant)
        }

        fn diskon_member(total: u32) -> u32 {
            total * 5 / 100
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi v0.1.0 (/home/dimas/belajar-rust/fungsi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/fungsi\`
        Total: 64000
        Diskon member: 3200
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Signature `fn subtotal(harga: u32, jumlah: u32) -> u32` dibaca "fungsi subtotal menerima harga dan jumlah bertipe `u32`, lalu mengembalikan `u32`". Badannya hanya satu baris, `harga * jumlah`, tanpa titik koma dan tanpa kata `return`. Rust Book menjelaskan aturannya. Nilai kembalian fungsi adalah nilai expression terakhir di badannya. Baris terakhir yang tidak diakhiri titik koma itulah yang diserahkan ke pemanggil. Kenapa titik koma begitu penting dibahas tuntas di sub-bab 3.2.',
      ),
      p(
        'Hasil sebuah fungsi bisa langsung dipakai di mana pun nilai bertipe sama bisa dipakai. `total_pesanan` menjumlahkan hasil dua pemanggilan `subtotal`. Di `main`, hasil `total_pesanan(2, 1)` disimpan ke variabel `total`, sedangkan hasil `diskon_member(total)` langsung dikirim sebagai argumen ke `println!` tanpa variabel perantara. Fungsi juga boleh memakai konstanta, karena konstanta di global scope terlihat dari semua fungsi.',
      ),
      table(
        ['Bagian', 'Contoh', 'Artinya'],
        [
          ['Nama', '`subtotal`', 'Dipakai untuk memanggil, snake_case'],
          [
            'Parameter',
            '`harga: u32, jumlah: u32`',
            'Nilai yang diterima, urutan dan tipenya wajib cocok',
          ],
          ['Tipe hasil', '`-> u32`', 'Jenis nilai yang dijanjikan kembali'],
          ['Badan', '`harga * jumlah`', 'Langkah kerja, expression terakhir menjadi hasil'],
          [
            'Pemanggilan',
            '`subtotal(HARGA_LATTE, latte)`',
            'Menjalankan fungsi dengan argumen sungguhan',
          ],
        ],
      ),

      h2('4. Variabel hidup di dalam fungsinya sendiri'),
      p(
        'Setiap fungsi punya scope sendiri. Variabel yang dibuat di satu fungsi tidak terlihat dari fungsi lain, sama seperti variabel di dalam blok pada sub-bab 2.1. Satu-satunya jalan mengirim nilai keluar dari fungsi adalah nilai kembalian. Dimas mencoba cara lain dan ditolak.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64000;
            hitung_diskon(total);
            println!("Diskon: {diskon}");
        }

        fn hitung_diskon(total: u32) {
            let diskon = total * 5 / 100;
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi v0.1.0 (/home/dimas/belajar-rust/fungsi)
        error[E0425]: cannot find value \`diskon\` in this scope
         --> src/main.rs:4:24
          |
        4 |     println!("Diskon: {diskon}");
          |                        ^^^^^^ not found in this scope

        warning: unused variable: \`diskon\`
         --> src/main.rs:8:9
          |
        8 |     let diskon = total * 5 / 100;
          |         ^^^^^^ help: if this is intentional, prefix it with an underscore: \`_diskon\`
          |
          = note: \`#[warn(unused_variables)]\` (part of \`#[warn(unused)]\`) on by default

        For more information about this error, try \`rustc --explain E0425\`.
        warning: \`fungsi\` (bin "fungsi") generated 1 warning
        error: could not compile \`fungsi\` (bin "fungsi") due to 1 previous error; 1 warning emitted
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua pesan ini menceritakan satu kisah dari dua sisi. Error di `main` berkata tidak ada `diskon` di scope ini. Warning di `hitung_diskon` berkata variabel `diskon` dibuat tetapi tidak pernah dipakai. Variabel itu memang ada, tetapi hidupnya berakhir di kurung kurawal penutup `hitung_diskon`, dan nilainya ikut hilang. Perbaikannya adalah memberi fungsi tipe hasil `-> u32` dan menjadikan hitungan diskon expression terakhirnya, seperti `diskon_member` di bagian 3, lalu di `main` menulis `let diskon = hitung_diskon(total);`.',
      ),
      p(
        'Parameter juga mengikuti aturan yang sama. Parameter `total` di `hitung_diskon` adalah variabel baru milik fungsi itu, yang kebetulan bernama sama dengan `total` di `main`. Saat fungsi dipanggil, nilai 64000 disalin ke dalamnya. Nama parameter boleh sama atau berbeda dengan nama variabel di pemanggil, karena yang dicocokkan adalah urutan.',
      ),

      h2('5. Kenapa memecah program menjadi fungsi'),
      p(
        'Fungsi bukan hanya penghemat ketikan. Nama fungsi yang baik menjelaskan maksud sebuah langkah, sehingga `main` terbaca seperti daftar pekerjaan, hitung total pesanan, hitung diskon member, cetak struk. Detail cara menghitungnya tersimpan di fungsi masing-masing, dan baru perlu dibaca bila memang dicari.',
      ),
      p(
        'Fungsi juga memberi satu tempat untuk setiap aturan. Bila rumus diskon member berubah dari 5 menjadi 7 persen, hanya `diskon_member` yang diubah, dan setiap bagian program yang memanggilnya otomatis memakai rumus baru. Patokan sederhananya, bila kamu menyalin beberapa baris untuk kedua kalinya, jadikan fungsi, sama seperti angka yang ditulis dua kali dijadikan konstanta.',
      ),

      h2('Coba sendiri'),
      p(
        'Di sub-bab 2.2 kamu menghitung kantong biji kopi dari 2.900 gram langsung di `main`. Pindahkan dua hitungan itu ke dua fungsi, `kantong_penuh` yang mengembalikan jumlah kantong 250 gram, dan `sisa_gram` yang mengembalikan gram sisanya. Tebak keluarannya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let kantong = kantong_penuh(2900);
            let sisa = sisa_gram(2900);
            println!("{kantong} kantong, sisa {sisa} gram");
        }

        fn kantong_penuh(gram: u32) -> u32 {
            gram / 250
        }

        fn sisa_gram(gram: u32) -> u32 {
            gram % 250
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi v0.1.0 (/home/dimas/belajar-rust/fungsi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/fungsi\`
        11 kantong, sisa 150 gram
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hasilnya sama dengan sub-bab 2.2, 11 kantong dan sisa 150 gram. Yang berubah adalah cara membacanya. `main` kini hanya berisi pertanyaan dan jawaban, sedangkan rumusnya tersimpan di fungsi yang namanya menjelaskan isinya. Coba tambahkan fungsi ketiga, `berat_kg`, yang mengembalikan `f64`, lalu cetak hasilnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Fungsi didefinisikan dengan `fn`, nama snake_case, kurung, dan badan di antara kurung kurawal, lalu dipanggil dengan nama dan kurung. Urutan definisi di file tidak penting.',
        'Parameter ditulis dengan nama dan tipe, misalnya `harga: u32`, dan tipenya wajib. Argumen dicocokkan dengan parameter menurut urutan.',
        'Tipe hasil ditulis sesudah `->`, dan nilai kembaliannya adalah expression terakhir di badan fungsi, ditulis tanpa titik koma. `return` dipakai untuk keluar lebih awal.',
        'Variabel dan parameter hanya hidup di dalam fungsinya. Nilai keluar dari fungsi hanya lewat nilai kembalian.',
        'Fungsi memberi nama pada langkah kerja dan menyediakan satu tempat untuk setiap aturan, sehingga perubahan cukup dilakukan sekali.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis fungsi untuk harga sesudah diskon. Fungsi itu menerima harga dan persen diskon, lalu mengembalikan harga yang harus dibayar. Di satu tempat ia memanggilnya dengan urutan yang benar, dan di tempat lain, yang ditulis beberapa hari kemudian, urutannya tertukar.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64000;
            println!("Bayar: {}", harga_setelah_diskon(total, 5));
            println!("Bayar: {}", harga_setelah_diskon(5, total));
        }

        fn harga_setelah_diskon(harga: u32, persen: u32) -> u32 {
            harga - harga * persen / 100
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi v0.1.0 (/home/dimas/belajar-rust/fungsi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/fungsi\`
        Bayar: 60800

        thread 'main' (123) panicked at src/main.rs:8:5:
        attempt to subtract with overflow
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pemanggilan pertama benar dan mencetak 60.800. Pemanggilan kedua ter-compile tanpa keluhan, karena kedua argumennya `u32` dan signature hanya memeriksa tipe, bukan maksud. Saat berjalan, harga bernilai 5 dan persen bernilai 64.000. Rumusnya menghitung 5 dikurangi 5 kali 64.000 dibagi 100, yaitu 5 dikurangi 3.200, dan `u32` tidak bisa negatif. Program berhenti dengan panic overflow dari sub-bab 2.2, dan lokasinya menunjuk ke dalam fungsi, baris 8, bukan ke pemanggilan yang salah di baris 4.',
      ),
      p(
        'Di kasus ini Dimas beruntung, karena hasilnya panic dan langsung ketahuan. Bila rumusnya berbeda sedikit, urutan yang tertukar bisa saja menghasilkan angka salah yang terlihat masuk akal, seperti tuple yang tertukar di sub-bab 2.4. Ada tiga kebiasaan yang membantu. Beri parameter nama yang jelas supaya saat menulis pemanggilan kamu terdorong mengecek signature. Taruh nilai utama di parameter pertama, karena itu yang paling sering diharapkan pembaca. Dan bila sebuah fungsi butuh banyak nilai bertipe sama, Bab 5 memperkenalkan struct yang memberi nama pada setiap nilai.',
      ),

      h2('Saat error-nya muncul'),
      p('Error pertama terjadi saat jumlah argumen tidak sama dengan jumlah parameter.'),
      code(
        'rust',
        `
        fn main() {
            println!("{}", subtotal(22000));
        }

        fn subtotal(harga: u32, jumlah: u32) -> u32 {
            harga * jumlah
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi v0.1.0 (/home/dimas/belajar-rust/fungsi)
        error[E0061]: this function takes 2 arguments but 1 argument was supplied
         --> src/main.rs:2:20
          |
        2 |     println!("{}", subtotal(22000));
          |                    ^^^^^^^^------- argument #2 of type \`u32\` is missing
          |
        note: function defined here
         --> src/main.rs:5:4
          |
        5 | fn subtotal(harga: u32, jumlah: u32) -> u32 {
          |    ^^^^^^^^             -----------
        help: provide the argument
          |
        2 |     println!("{}", subtotal(22000, /* u32 */));
          |                                  +++++++++++

        For more information about this error, try \`rustc --explain E0061\`.
        error: could not compile \`fungsi\` (bin "fungsi") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judulnya jelas, fungsi ini butuh dua argumen tetapi hanya diberi satu. Label di bawah pemanggilan menyebut argumen kedua bertipe `u32` yang hilang. Baris `note` membawamu ke definisi fungsi dan menandai parameter `jumlah` dengan tanda minus. Bagian `help` menunjukkan tempat argumen itu disisipkan, dengan tulisan u32 di antara tanda komentar sebagai pengisi yang harus kamu ganti dengan angka sungguhan.',
      ),
      p('Error kedua terjadi saat tipe parameter dilupakan, kebiasaan yang terbawa dari Python.'),
      code(
        'rust',
        `
        fn main() {
            println!("{}", subtotal(22000, 2));
        }

        fn subtotal(harga, jumlah) -> u32 {
            harga * jumlah
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi v0.1.0 (/home/dimas/belajar-rust/fungsi)
        error: expected one of \`:\`, \`@\`, or \`|\`, found \`,\`
         --> src/main.rs:5:18
          |
        5 | fn subtotal(harga, jumlah) -> u32 {
          |                  ^ expected one of \`:\`, \`@\`, or \`|\`
          |
        help: if this is a parameter name, give it a type
          |
        5 | fn subtotal(harga: TypeName, jumlah) -> u32 {
          |                  ++++++++++
        help: if this is a type, explicitly ignore the parameter name
          |
        5 | fn subtotal(_: harga, jumlah) -> u32 {
          |             ++

        error: expected one of \`:\`, \`@\`, or \`|\`, found \`)\`
         --> src/main.rs:5:26
          |
        5 | fn subtotal(harga, jumlah) -> u32 {
          |                          ^ expected one of \`:\`, \`@\`, or \`|\`
          |
        help: if this is a parameter name, give it a type
          |
        5 | fn subtotal(harga, jumlah: TypeName) -> u32 {
          |                          ++++++++++
        help: if this is a type, explicitly ignore the parameter name
          |
        5 | fn subtotal(harga, _: jumlah) -> u32 {
          |                    ++

        error: could not compile \`fungsi\` (bin "fungsi") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler mengharapkan titik dua sesudah nama parameter, tempat tipe ditulis, dan menemukan koma. Setiap parameter tanpa tipe menghasilkan satu error. Masing-masing punya dua saran `help`. Saran pertama, beri nama itu tipe, yang benar, dengan TypeName sebagai pengisi yang harus diganti `u32`. Saran kedua menebak bahwa `harga` mungkin nama tipe dan menyarankan garis bawah sebagai nama parameter, yang jelas bukan maksudmu. Lagi-lagi, pilih saran yang masuk akal.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`this function takes 2 arguments but 1 argument was supplied`',
            'Jumlah argumen tidak sama dengan jumlah parameter',
            'Lengkapi argumen sesuai signature yang ditunjuk `note`',
          ],
          [
            '`expected one of` `:`, `@`, `or` `|`',
            'Parameter ditulis tanpa tipe',
            'Tulis tipenya, `harga: u32`',
          ],
          [
            '`expected` `u32`, `found` `&str` dengan label `arguments to this function are incorrect`',
            'Argumen bertipe salah, misalnya `"22000"` dengan tanda kutip',
            'Kirim nilai bertipe sesuai parameter, `22000` tanpa kutip',
          ],
          [
            '`cannot find value` `diskon` `in this scope`',
            'Variabel dari fungsi lain dipakai langsung',
            'Kembalikan nilainya dengan tipe hasil, lalu simpan hasil pemanggilan',
          ],
          [
            '`cannot find function` `Subtotal`',
            'Huruf besar dan kecil nama fungsi berbeda',
            'Ikuti saran `help`, tulis persis `subtotal`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menukar urutan argumen bertipe sama',
            'Nama parameternya sudah jelas di definisi',
            'Compiler hanya memeriksa tipe. Nilai masuk ke parameter yang salah tanpa error',
          ],
          [
            'Mengharapkan variabel di dalam fungsi terlihat dari `main`',
            'Fungsinya sudah dipanggil, jadi variabelnya terasa sudah ada',
            'Variabel hilang di akhir fungsi. Nilai hanya keluar lewat nilai kembalian',
          ],
          [
            'Lupa menulis tipe hasil untuk fungsi yang menghitung',
            'Badannya sudah berisi hitungan',
            'Tanpa `->` fungsi dianggap tidak mengembalikan apa pun, dan sub-bab 3.2 memperlihatkan pesannya',
          ],
          [
            'Membuat satu fungsi raksasa berisi semua langkah',
            'Semua kode ada di satu tempat',
            'Sulit dibaca, sulit diuji, dan perubahan satu aturan memaksa membaca semuanya',
          ],
        ],
      ),
      p(
        'Kesalahan pertama tidak bisa dicegah compiler, jadi pencegahnya ada di kebiasaanmu. Saat menulis pemanggilan fungsi dengan dua argumen bertipe sama, berhenti sejenak dan cocokkan urutannya dengan signature. Editor yang menampilkan nama parameter di samping argumen sangat membantu untuk ini.',
      ),
      callout(
        'tip',
        'Nama fungsi yang baik adalah kata kerja',
        'Fungsi mengerjakan sesuatu, jadi namanya enak dibaca sebagai perintah atau pertanyaan, misalnya `cetak_garis`, `hitung_diskon`, atau `kantong_penuh`. Nama seperti `proses` atau `data` tidak menjelaskan apa pun dan memaksa pembaca membuka badannya.',
      ),

      references(
        {
          label: 'Functions',
          href: 'https://doc.rust-lang.org/stable/book/ch03-03-how-functions-work.html',
          source: 'The Rust Programming Language',
          note: 'Parameter bertipe, nilai kembalian lewat expression terakhir, dan return',
        },
        {
          label: 'Functions',
          href: 'https://doc.rust-lang.org/stable/reference/items/functions.html',
          source: 'The Rust Reference',
        },
        {
          label: 'E0061',
          href: 'https://doc.rust-lang.org/error_codes/E0061.html',
          source: 'Rust Compiler Error Index',
        },
      ),
    ],
  ),
  written(
    'statement-dan-expression',
    'Statement dan Expression',
    19,
    'Beda baris yang mengerjakan sesuatu dengan baris yang menghasilkan nilai, blok kurung kurawal yang ikut menghasilkan nilai, kenapa satu titik koma bisa menghapus nilai kembalian fungsi, return, dan cara menulis komentar.',
    [
      p(
        'Dimas merapikan fungsi `diskon_member` dari sub-bab 3.1. Karena hampir semua baris Rust diakhiri titik koma, ia menambahkan titik koma di akhir baris `total * 5 / 100` supaya terlihat seragam. Program yang tadinya berjalan langsung ditolak compiler dengan pesan yang menyebut tipe aneh bernama sepasang kurung kosong.',
      ),
      p(
        'Satu titik koma bisa sepenting itu karena Rust membedakan dua jenis baris, yang mengerjakan sesuatu dan yang menghasilkan nilai. Rust Book menyebut Rust bahasa berbasis expression, dan perbedaan ini jarang ditemui di bahasa lain. Sub-bab ini membahas perbedaan itu, karena hampir semua yang ada di sisa Bab 3, termasuk `if` dan perulangan, dibangun di atasnya.',
      ),

      terms(
        {
          term: 'statement',
          meaning:
            'Instruksi yang mengerjakan sesuatu tetapi tidak menghasilkan nilai. Rust Book memberi contoh `let y = 6;`. Definisi fungsi juga statement. Karena tidak menghasilkan nilai, statement tidak bisa ditaruh di sisi kanan `let` lain.',
        },
        {
          term: 'expression',
          meaning:
            'Bagian kode yang dihitung menjadi sebuah nilai. Angka `64000` adalah expression bernilai 64000, `total * 5 / 100` adalah expression bernilai hasil hitungannya, dan pemanggilan fungsi seperti `diskon_member(total)` juga expression. Rust Book menyebut sebagian besar kode Rust terdiri dari expression.',
        },
        {
          term: 'block expression',
          meaning:
            'Blok kurung kurawal yang menghasilkan nilai, yaitu nilai expression terakhir di dalamnya. Blok `{ let x = 3; x + 1 }` bernilai 4. Badan fungsi adalah blok seperti ini, dan itulah sebabnya expression terakhir di badan fungsi menjadi nilai kembaliannya.',
        },
        {
          term: 'expression terakhir',
          meaning:
            'Baris paling akhir di sebuah blok yang ditulis tanpa titik koma. Pesan compiler menyebutnya tail expression, ekor blok. Bila ekor ini tidak ada, misalnya karena baris terakhir diberi titik koma, blok itu menghasilkan unit.',
        },
        {
          term: 'unit `()`',
          meaning:
            'Nilai kosong, ditulis sepasang kurung kosong, yang sudah kamu temui di sub-bab 2.4. Statement, blok yang berakhir dengan titik koma, dan fungsi tanpa tipe hasil semuanya menghasilkan unit. Di pesan compiler, `found` `()` hampir selalu berarti ada nilai yang hilang karena titik koma atau tipe hasil yang terlupa.',
        },
        {
          term: 'komentar',
          meaning:
            'Catatan untuk manusia yang diabaikan compiler, diawali dua garis miring dan berlaku sampai akhir baris. Rust Book menyebut gaya ini yang lazim di Rust. Untuk komentar beberapa baris, setiap baris diawali dua garis miring sendiri.',
        },
      ),

      h2('1. Dua jenis baris'),
      p(
        'Ambil program sederhana dari sub-bab sebelumnya dan pilah setiap bagiannya. `let total = 64000;` adalah statement. Ia mengerjakan sesuatu, yaitu membuat variabel, tetapi baris itu sendiri tidak menghasilkan nilai. Di dalamnya ada expression, angka `64000`, yang bernilai 64000. Pada `let diskon = total * 5 / 100;`, seluruh baris adalah statement dan `total * 5 / 100` adalah expression di dalamnya.',
      ),
      p(
        'Rust Book merumuskannya dengan dua kalimat. Statement adalah instruksi yang melakukan suatu tindakan dan tidak mengembalikan nilai. Expression dihitung menjadi sebuah nilai. Yang termasuk expression jauh lebih banyak daripada yang mungkin kamu duga. Hitungan, pemanggilan fungsi, pemanggilan macro seperti `println!`, blok kurung kurawal, dan nanti `if` di sub-bab 3.3, semuanya expression. Buat project baru bernama `ekspresi` untuk membuktikannya.',
      ),
      code(
        'text',
        `
        $ cargo new ekspresi
            Creating binary (application) \`ekspresi\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd ekspresi
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok = 0;
            let hasil = stok = 120;
            println!("stok: {stok}");
            println!("hasil: {hasil:?}");
            let cetak = println!("Halo");
            println!("cetak: {cetak:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ekspresi v0.1.0 (/home/dimas/belajar-rust/ekspresi)
        warning: value assigned to \`stok\` is never read
         --> src/main.rs:2:20
          |
        2 |     let mut stok = 0;
          |                    ^ this value is reassigned later and never used
        3 |     let hasil = stok = 120;
          |                 ---------- \`stok\` is overwritten here before the previous value is read
          |
          = note: \`#[warn(unused_assignments)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`ekspresi\` (bin "ekspresi") generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/ekspresi\`
        stok: 120
        hasil: ()
        Halo
        cetak: ()
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Warning di atas sudah kamu kenal dari sub-bab 2.1, nilai 0 tidak pernah dibaca. Yang menarik adalah keluarannya. Baris `let hasil = stok = 120;` diterima compiler, dan `stok` memang menjadi 120. Tetapi `hasil` bukan 120, melainkan unit. Di beberapa bahasa, seperti C, memberi nilai menghasilkan nilai yang diberikan, sehingga kamu bisa menulis `x = y = 6` untuk mengisi dua variabel sekaligus. Rust Book menegaskan bahwa di Rust tidak begitu. Assignment adalah expression yang nilainya unit, bukan angka yang baru disimpan.',
      ),
      p(
        'Pemanggilan `println!` juga expression. Ia mencetak Halo, lalu menghasilkan unit, yang disimpan ke `cetak`. Semua ini memang tidak berguna untuk program kasir, tetapi memperlihatkan satu fakta penting. Di Rust, hampir semuanya punya nilai, dan bila tidak ada yang lebih berarti, nilainya unit.',
      ),

      h2('2. Statement tidak punya nilai'),
      p(
        'Berbeda dengan assignment, statement `let` sama sekali tidak menghasilkan nilai, sehingga tidak bisa ditaruh di sisi kanan `let` lain. Rust Book memberi contoh persis seperti ini.',
      ),
      code(
        'rust',
        `
        fn main() {
            let bayar = (let total = 64000);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ekspresi v0.1.0 (/home/dimas/belajar-rust/ekspresi)
        error: expected expression, found \`let\` statement
         --> src/main.rs:2:18
          |
        2 |     let bayar = (let total = 64000);
          |                  ^^^
          |
          = note: only supported directly in conditions of \`if\` and \`while\` expressions

        warning: unnecessary parentheses around assigned value
         --> src/main.rs:2:17
          |
        2 |     let bayar = (let total = 64000);
          |                 ^                 ^
          |
          = note: \`#[warn(unused_parens)]\` (part of \`#[warn(unused)]\`) on by default
        help: remove these parentheses
          |
        2 -     let bayar = (let total = 64000);
        2 +     let bayar = let total = 64000;
          |

        warning: \`ekspresi\` (bin "ekspresi") generated 1 warning
        error: could not compile \`ekspresi\` (bin "ekspresi") due to 1 previous error; 1 warning emitted
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Judulnya merangkum seluruh pelajaran bagian ini, compiler mengharapkan expression tetapi menemukan statement `let`. Baris `note` menyebut pengecualian di kondisi `if` dan `while`, bentuk lanjutan yang dibahas di Bab 5. Warning-nya justru menarik untuk dibaca kritis. Ia menyarankan membuang kurung, padahal tanpa kurung pun kode itu tetap salah. Warning dan error dihasilkan oleh pemeriksaan yang berbeda, dan saran warning tidak memperbaiki error-nya.',
      ),

      h2('3. Blok juga menghasilkan nilai'),
      p(
        'Sepasang kurung kurawal membuat blok baru, dan blok adalah expression. Nilainya adalah nilai expression terakhir di dalamnya. Ini berguna untuk hitungan yang butuh beberapa variabel sementara, yang tidak perlu hidup sesudahnya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let bayar = {
                let total = 64000;
                let diskon = total * 5 / 100;
                total - diskon
            };
            println!("Bayar: {bayar}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ekspresi v0.1.0 (/home/dimas/belajar-rust/ekspresi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/ekspresi\`
        Bayar: 60800
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Blok di sisi kanan `let bayar` berisi dua statement dan satu expression. Dua statement pertama membuat `total` dan `diskon`. Baris terakhir, `total - diskon`, ditulis tanpa titik koma, sehingga nilainya, 60.800, menjadi nilai seluruh blok dan disimpan ke `bayar`. Sesudah blok ditutup, `total` dan `diskon` hilang, seperti variabel blok di sub-bab 2.1, dan yang tersisa hanya `bayar`. Perhatikan titik koma sesudah kurung kurawal penutup. Itu titik koma milik statement `let bayar = ...;`, bukan milik blok.',
      ),

      h2('4. Satu titik koma yang menghapus nilai'),
      p(
        'Sekarang kembali ke masalah Dimas. Badan fungsi adalah blok, jadi nilai kembalian fungsi adalah nilai expression terakhirnya. Rust Book menjelaskan bahwa menambahkan titik koma di akhir expression mengubahnya menjadi statement, dan statement tidak menghasilkan nilai.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64000;
            println!("Diskon: {}", diskon_member(total));
        }

        fn diskon_member(total: u32) -> u32 {
            total * 5 / 100;
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ekspresi v0.1.0 (/home/dimas/belajar-rust/ekspresi)
        error[E0308]: mismatched types
         --> src/main.rs:6:33
          |
        6 | fn diskon_member(total: u32) -> u32 {
          |    -------------                ^^^ expected \`u32\`, found \`()\`
          |    |
          |    implicitly returns \`()\` as its body has no tail or \`return\` expression
        7 |     total * 5 / 100;
          |                    - help: remove this semicolon to return this value

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`ekspresi\` (bin "ekspresi") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baca dari label tanda topi. Signature menjanjikan `u32`, tetapi compiler menemukan unit. Label tanda minus di bawah nama fungsi menjelaskan sebabnya, badan fungsi tidak punya tail expression maupun `return`, sehingga diam-diam menghasilkan unit. Label terakhir menunjuk tepat ke titik koma dengan saran membuangnya. Pesan ini sama dengan contoh di Rust Book, dan sarannya kali ini tepat. Buang titik komanya, dan fungsi kembali berjalan.',
      ),
      p(
        'Ada cara kedua yang juga benar, yaitu menulis `return total * 5 / 100;`. Dengan `return`, titik koma boleh ada, karena `return` secara tegas menyerahkan nilai dan keluar dari fungsi. Rust Book menyebut kebanyakan fungsi Rust memakai expression terakhir, dan `return` dipakai untuk keluar lebih awal dari tengah fungsi. Ikuti kebiasaan itu supaya kodemu terbaca seperti kode Rust lain.',
      ),
      table(
        ['Ditulis di baris terakhir fungsi', 'Hasilnya'],
        [
          ['`total * 5 / 100`', 'Nilai kembalian, gaya yang lazim di Rust'],
          ['`return total * 5 / 100;`', 'Nilai kembalian juga, tetapi lebih bertele-tele'],
          ['`total * 5 / 100;`', 'Unit, ditolak bila signature menjanjikan tipe lain'],
        ],
      ),

      h2('5. Komentar'),
      p(
        'Komentar sudah muncul sekilas di sub-bab 1.1. Rust Book menjelaskan bentuknya. Dua garis miring memulai komentar yang berlaku sampai akhir baris, dan komentar boleh berdiri di barisnya sendiri atau menempel di akhir baris kode.',
      ),
      code(
        'rust',
        `
        // Struk pesanan member, dihitung tanpa variabel sementara di main
        fn main() {
            let total = 64000; // dua Latte dan satu Croissant
            // Diskon member 5 persen, kalikan dulu baru bagi
            let diskon = total * 5 / 100;
            println!("Bayar: {}", total - diskon);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ekspresi v0.1.0 (/home/dimas/belajar-rust/ekspresi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/ekspresi\`
        Bayar: 60800
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler mengabaikan ketiga komentar, sehingga keluarannya sama dengan program tanpa komentar. Komentar terbaik menjelaskan hal yang tidak terlihat dari kodenya sendiri. Komentar kedua menyebut isi pesanan yang menghasilkan angka 64000, dan komentar ketiga menjelaskan kenapa urutan hitungannya begitu, merujuk jebakan pembagian bulat di sub-bab 2.2. Komentar seperti "kalikan total dengan 5" tidak berguna, karena kodenya sudah mengatakan hal yang sama.',
      ),

      h2('Coba sendiri'),
      p(
        'Pelanggan membayar 100.000 untuk pesanan 64.000. Kasir hanya memberi kembalian dalam lembaran ribuan, jadi recehnya dibulatkan ke bawah. Hitung kembalian itu dengan sebuah blok yang menyimpan sisa sementara di dalamnya. Tebak hasilnya dan pastikan baris terakhir blok tidak bertitik koma.',
      ),
      code(
        'rust',
        `
        fn main() {
            let bayar = 100_000;
            let total = 64_000;
            let kembalian = {
                let sisa = bayar - total;
                sisa / 1000 * 1000
            };
            println!("Kembalian dibulatkan ke ribuan: {kembalian}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ekspresi v0.1.0 (/home/dimas/belajar-rust/ekspresi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/ekspresi\`
        Kembalian dibulatkan ke ribuan: 36000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kembaliannya 36.000 tepat, jadi pembulatan tidak mengubah apa pun. Ubah `total` menjadi 64_050 dan jalankan ulang. Sisa sebenarnya 35.950, dan `sisa / 1000 * 1000` membuang 950 rupiah dengan pembagian bulat dari sub-bab 2.2, sehingga kembaliannya 35.000. Di sini pembagian bulat dipakai dengan sengaja, kebalikan dari jebakan diskon nol.',
      ),

      h2('Rangkuman'),
      ul(
        'Statement mengerjakan sesuatu tanpa menghasilkan nilai, seperti `let total = 64000;`. Expression menghasilkan nilai, seperti `total * 5 / 100` atau `diskon_member(total)`.',
        'Statement tidak bisa ditaruh di sisi kanan `let` lain. Assignment adalah expression bernilai unit, jadi `let hasil = stok = 120;` mengisi `hasil` dengan unit.',
        'Blok kurung kurawal adalah expression, dan nilainya adalah expression terakhir di dalamnya, yang ditulis tanpa titik koma.',
        'Titik koma di akhir baris terakhir fungsi mengubah nilai kembalian menjadi unit, dan compiler menolaknya dengan `expected` `u32`, `found` `()`. `return` dipakai untuk keluar lebih awal.',
        'Komentar diawali dua garis miring dan diabaikan compiler. Pakai untuk menjelaskan alasan, bukan mengulang isi kode.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas memakai blok untuk menghitung jumlah bayar, persis seperti bagian 3. Kebiasaan menutup setiap baris dengan titik koma membuatnya menambah satu titik koma lagi di baris terakhir blok.',
      ),
      code(
        'rust',
        `
        fn main() {
            let bayar = {
                let total = 64000;
                let diskon = total * 5 / 100;
                total - diskon;
            };
            println!("Bayar: {bayar}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ekspresi v0.1.0 (/home/dimas/belajar-rust/ekspresi)
        error[E0277]: \`()\` doesn't implement \`std::fmt::Display\`
         --> src/main.rs:7:22
          |
        7 |     println!("Bayar: {bayar}");
          |                      ^^^^^^^ \`()\` cannot be formatted with the default formatter
          |
          = help: the trait \`std::fmt::Display\` is not implemented for \`()\`
          = note: in format strings you may be able to use \`{:?}\` (or \`{:#?}\` for pretty-print) instead

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`ekspresi\` (bin "ekspresi") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kali ini error-nya tidak menunjuk titik koma sama sekali. Compiler mengeluh di baris 7, `println!`, bahwa unit tidak bisa dicetak dengan kurung kurawal biasa. Karena blok berakhir dengan statement, nilai blok adalah unit, dan `bayar` bertipe unit. Compiler tidak tahu bahwa kamu ingin `bayar` berisi angka, karena tidak ada annotation tipe yang menyatakannya. Baris `note` lalu menyarankan `{:?}`. Dimas mengikutinya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let bayar = {
                let total = 64000;
                let diskon = total * 5 / 100;
                total - diskon;
            };
            println!("Bayar: {bayar:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ekspresi v0.1.0 (/home/dimas/belajar-rust/ekspresi)
        warning: unused arithmetic operation that must be used
         --> src/main.rs:5:9
          |
        5 |         total - diskon;
          |         ^^^^^^^^^^^^^^ the arithmetic operation produces a value
          |
          = note: \`#[warn(unused_must_use)]\` (part of \`#[warn(unused)]\`) on by default
        help: use \`let _ = ...\` to ignore the resulting value
          |
        5 |         let _ = total - diskon;
          |         +++++++

        warning: \`ekspresi\` (bin "ekspresi") generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/ekspresi\`
        Bayar: ()
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Program berjalan dan struk mencetak Bayar diikuti sepasang kurung kosong. Saran `note` membuat error hilang tanpa memperbaiki apa pun. Untungnya, sekarang muncul warning yang menunjuk akar masalahnya, hitungan `total - diskon` di baris 5 menghasilkan nilai yang dibuang. Saran `help`-nya pun, `let _ = ...`, hanya membungkam warning. Perbaikan yang benar ada di tempat lain, buang titik koma di baris 5, sehingga `total - diskon` kembali menjadi expression terakhir blok.',
      ),
      p(
        'Pelajaran pertama dari kasus ini, saat pesan compiler menyebut unit di tempat yang seharusnya berisi angka, jangan perbaiki di tempat pesan itu muncul. Telusuri dari mana nilai itu berasal, dan hampir selalu kamu menemukan titik koma yang tidak semestinya atau tipe hasil yang terlupa. Pelajaran kedua, beri tahu compiler apa yang kamu maksud. Dengan titik koma yang masih salah, Dimas menambahkan annotation tipe pada `bayar`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let bayar: u32 = {
                let total = 64000;
                let diskon = total * 5 / 100;
                total - diskon;
            };
            println!("Bayar: {bayar}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ekspresi v0.1.0 (/home/dimas/belajar-rust/ekspresi)
        error[E0308]: mismatched types
         --> src/main.rs:2:22
          |
        2 |       let bayar: u32 = {
          |  ______________________^
        3 | |         let total = 64000;
        4 | |         let diskon = total * 5 / 100;
        5 | |         total - diskon;
          | |                       - help: remove this semicolon to return this value
        6 | |     };
          | |_____^ expected \`u32\`, found \`()\`

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`ekspresi\` (bin "ekspresi") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini compiler tahu sejak awal bahwa blok itu harus menghasilkan `u32`, sehingga ia bisa menunjuk langsung ke penyebabnya. Garis yang dimulai di kurung kurawal pembuka di baris 2 dan berakhir di kurung kurawal penutup di baris 6 menandai seluruh blok sebagai bagian yang bermasalah, dengan label expected `u32`, found unit. Di tengahnya, `help` menunjuk titik koma di baris 5 dengan saran membuangnya, dan kali ini sarannya tepat. Annotation tipe bukan hanya dokumentasi, ia membuat pesan error jatuh di tempat yang benar.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Kebalikan dari titik koma yang berlebih adalah tipe hasil yang terlupa. Badan fungsi sudah berakhir dengan expression, tetapi signature tidak menjanjikan apa pun.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64000;
            let bayar = total - diskon_member(total);
            println!("Bayar: {bayar}");
        }

        fn diskon_member(total: u32) {
            total * 5 / 100
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ekspresi v0.1.0 (/home/dimas/belajar-rust/ekspresi)
        error[E0277]: cannot subtract \`()\` from \`u32\`
         --> src/main.rs:3:23
          |
        3 |     let bayar = total - diskon_member(total);
          |                       ^ no implementation for \`u32 - ()\`
          |
          = help: the trait \`Sub<()>\` is not implemented for \`u32\`
        help: the following other types implement trait \`Sub<Rhs>\`
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/ops/arith.rs:210:8
          |
          = note: \`u32\` implements \`Sub\`
         ::: /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/ops/arith.rs:225:0
          |
          = note: in this macro invocation
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/internal_macros.rs:22:8
          |
          = note: \`&u32\` implements \`Sub<u32>\`
         ::: /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/internal_macros.rs:33:8
          |
          = note: \`u32\` implements \`Sub<&u32>\`
         ::: /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/internal_macros.rs:44:8
          |
          = note: \`&u32\` implements \`Sub\`
          = note: this error originates in the macro \`sub_impl\` (in Nightly builds, run with -Z macro-backtrace for more info)

        error[E0308]: mismatched types
         --> src/main.rs:8:5
          |
        7 | fn diskon_member(total: u32) {
          |                             - help: try adding a return type: \`-> u32\`
        8 |     total * 5 / 100
          |     ^^^^^^^^^^^^^^^ expected \`()\`, found \`u32\`

        Some errors have detailed explanations: E0277, E0308.
        For more information about an error, try \`rustc --explain E0277\`.
        error: could not compile \`ekspresi\` (bin "ekspresi") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error pertama panjang dan membingungkan, tidak bisa mengurangkan unit dari `u32`, diikuti daftar tipe yang bisa dikurangkan. Error kedua pendek dan tepat sasaran. Fungsi tanpa tipe hasil dianggap mengembalikan unit, jadi baris terakhirnya yang berupa `u32` ditolak, dan `help` menyarankan menambahkan `-> u32`. Di sub-bab 1.5 kamu belajar memperbaiki dari pesan teratas. Kasus ini adalah pengecualian yang perlu diingat. Sebelum memperbaiki, baca judul semua error dulu. Bila satu error menyebut unit di sisi pemakai dan error lain menunjuk penyebab unit itu, perbaiki penyebabnya. Tambahkan `-> u32`, dan kedua error hilang bersamaan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`expected` `u32`, `found` `()` dengan `help: remove this semicolon`',
            'Baris terakhir fungsi diberi titik koma',
            'Buang titik koma itu',
          ],
          [
            '`expected` `()`, `found` `u32` dengan `help: try adding a return type`',
            'Fungsi menghitung nilai tetapi signature tidak punya `->`',
            'Tambahkan tipe hasil, `-> u32`',
          ],
          [
            '`cannot subtract` `()` `from` `u32`',
            'Nilai dari fungsi atau blok ternyata unit',
            'Telusuri asal nilai itu, biasanya tipe hasil atau titik koma',
          ],
          [
            "`()` `doesn't implement` `std::fmt::Display`",
            'Variabel berisi unit karena blok berakhir dengan titik koma',
            'Buang titik koma di baris terakhir blok, jangan ganti ke `{:?}`',
          ],
          [
            '`expected expression, found` `let` `statement`',
            '`let` ditaruh di tempat yang membutuhkan nilai',
            'Pisahkan menjadi dua baris `let`, atau pakai blok',
          ],
          [
            '`unused arithmetic operation that must be used`',
            'Hasil hitungan dibuang karena diikuti titik koma',
            'Simpan hasilnya, atau jadikan expression terakhir',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi titik koma di semua baris, termasuk baris terakhir fungsi',
            'Hampir semua baris Rust memang diakhiri titik koma',
            'Baris terakhir yang menjadi nilai kembalian harus tanpa titik koma',
          ],
          [
            'Memperbaiki error unit di tempat pesan itu muncul',
            'Compiler menunjuk baris itu',
            'Penyebabnya biasanya di tempat lain, di titik koma atau tipe hasil yang terlupa',
          ],
          [
            'Menulis `x = y = 6` untuk mengisi dua variabel',
            'Cara ini berjalan di C dan beberapa bahasa lain',
            'Di Rust, `y = 6` bernilai unit, sehingga `x` berisi unit, bukan 6',
          ],
          [
            'Selalu memakai `return` di akhir fungsi',
            'Terasa lebih tegas, seperti di bahasa lain',
            'Tetap benar, tetapi tidak lazim. Rust memakai `return` hanya untuk keluar lebih awal',
          ],
        ],
      ),
      p(
        'Kesalahan kedua paling banyak menghabiskan waktu. Sebuah unit bisa mengalir jauh, dari blok ke variabel, dari variabel ke fungsi lain, sebelum akhirnya ditolak di tempat yang tidak ada hubungannya dengan penyebabnya. Annotation tipe di `let` dan tipe hasil di setiap fungsi membuat compiler bisa berhenti lebih dekat ke sumber masalah.',
      ),
      callout(
        'tip',
        'Kurung kosong di pesan compiler adalah petunjuk',
        'Setiap kali pesan compiler menyebut `()` di tempat yang seharusnya berisi angka atau teks, berhenti dan cari titik koma terakhir di blok atau fungsi yang menghasilkan nilai itu. Hampir selalu di sanalah masalahnya.',
      ),

      references(
        {
          label: 'Functions',
          href: 'https://doc.rust-lang.org/stable/book/ch03-03-how-functions-work.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Statements and Expressions dan Functions with Return Values',
        },
        {
          label: 'Comments',
          href: 'https://doc.rust-lang.org/stable/book/ch03-04-comments.html',
          source: 'The Rust Programming Language',
        },
        {
          label: 'Statements and expressions',
          href: 'https://doc.rust-lang.org/stable/reference/statements-and-expressions.html',
          source: 'The Rust Reference',
        },
        {
          label: 'Block expressions',
          href: 'https://doc.rust-lang.org/stable/reference/expressions/block-expr.html',
          source: 'The Rust Reference',
        },
      ),
    ],
  ),
  written(
    'if-sebagai-expression',
    'if sebagai Expression',
    16,
    'Menjalankan kode hanya bila sebuah syarat terpenuhi dengan if dan else, syarat yang wajib bool, aturan bertingkat dengan else if, memakai if untuk menghasilkan nilai di let, dan keluar lebih awal dari fungsi dengan return.',
    [
      p(
        'Di studi kasus sub-bab 2.6, diskon member dihitung dengan trik `total * 5 / 100 * member as u32`. Trik itu bekerja karena `true` bernilai 1 dan `false` bernilai 0, tetapi pembaca harus berhenti dan berpikir untuk memahaminya. Bu Rina sekarang juga punya aturan baru yang tidak bisa ditulis dengan trik seperti itu. Belanja minimal 100.000 mendapat diskon 10 persen, minimal 50.000 mendapat 5 persen, dan di bawah itu tidak mendapat apa-apa.',
      ),
      p(
        'Program butuh cara untuk memilih, menjalankan langkah ini bila syaratnya terpenuhi dan langkah lain bila tidak. Di Rust, caranya adalah `if`. Rust Book membahasnya di bagian Control Flow, dan ada satu hal yang membuat `if` di Rust berbeda dari banyak bahasa lain. Karena Rust berbasis expression seperti yang kamu pelajari di sub-bab 3.2, `if` juga menghasilkan nilai.',
      ),

      terms(
        {
          term: '`if`',
          meaning:
            'Kata kunci untuk menjalankan sebuah blok hanya bila syaratnya bernilai `true`. Bentuknya `if`, syarat, lalu blok di antara kurung kurawal. Rust Book menyebutnya if expression, bukan if statement, karena `if` di Rust menghasilkan nilai.',
        },
        {
          term: 'syarat (condition)',
          meaning:
            'Expression di antara `if` dan kurung kurawal, misalnya `stok_cup < 20`. Syarat wajib bertipe `bool`. Rust Book menegaskan bahwa Rust tidak pernah mengubah angka atau teks menjadi `bool` secara otomatis, berbeda dengan JavaScript.',
        },
        {
          term: '`else`',
          meaning:
            'Blok pilihan yang dijalankan bila syarat `if` bernilai `false`. Tanpa `else`, program melewati blok `if` begitu saja dan lanjut ke baris berikutnya.',
        },
        {
          term: '`else if`',
          meaning:
            'Syarat tambahan yang diperiksa bila syarat sebelumnya `false`. Rust memeriksa setiap syarat dari atas ke bawah dan hanya menjalankan blok pertama yang syaratnya `true`. Sisanya tidak diperiksa sama sekali.',
        },
        {
          term: 'cabang (arm)',
          meaning:
            'Setiap blok milik sebuah `if`, `else if`, atau `else`. Rust Book menyebutnya arm, istilah yang juga dipakai untuk `match` di Bab 5. Bila `if` dipakai untuk menghasilkan nilai, semua cabang wajib menghasilkan nilai bertipe sama.',
        },
        {
          term: 'early return',
          meaning:
            'Keluar dari fungsi sebelum mencapai baris terakhirnya, dengan `return` di dalam sebuah `if`. Cocok untuk kasus khusus yang jawabannya langsung diketahui, misalnya ongkos kirim nol untuk belanja besar, supaya sisa fungsi tidak perlu memikirkan kasus itu lagi.',
        },
      ),

      h2('1. if dan else'),
      p(
        'Buat project baru bernama `cabang`. Program pertamanya memeriksa stok cup dan memberi peringatan bila tinggal sedikit.',
      ),
      code(
        'text',
        `
        $ cargo new cabang
            Creating binary (application) \`cabang\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd cabang
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let stok_cup = 18;
            if stok_cup < 20 {
                println!("Stok cup menipis, segera belanja");
            } else {
                println!("Stok cup aman");
            }
            println!("Pemeriksaan selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cabang v0.1.0 (/home/dimas/belajar-rust/cabang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/cabang\`
        Stok cup menipis, segera belanja
        Pemeriksaan selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baca `if stok_cup < 20 {` sebagai "bila stok cup kurang dari 20". Syaratnya `true`, karena 18 memang kurang dari 20, sehingga blok pertama dijalankan dan blok `else` dilewati. Sesudah seluruh `if` selesai, program lanjut ke baris berikutnya dan mencetak Pemeriksaan selesai. Bila `stok_cup` diubah menjadi 50, blok `else` yang dijalankan. Tidak ada kurung biasa di sekitar syarat, berbeda dengan C atau JavaScript, tetapi kurung kurawal di sekitar setiap blok wajib ditulis, walaupun bloknya hanya satu baris.',
      ),

      h2('2. Syarat harus bool'),
      p(
        'Di JavaScript, sebuah angka bisa langsung dijadikan syarat, dan nol dianggap salah. Rust Book menegaskan bahwa Rust tidak melakukan itu.',
      ),
      code(
        'rust',
        `
        fn main() {
            let stok_cup = 18;
            if stok_cup {
                println!("Masih ada stok");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cabang v0.1.0 (/home/dimas/belajar-rust/cabang)
        error[E0308]: mismatched types
         --> src/main.rs:3:8
          |
        3 |     if stok_cup {
          |        ^^^^^^^^ expected \`bool\`, found integer

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`cabang\` (bin "cabang") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler mengharapkan `bool` dan menemukan integer. Rust memaksamu menuliskan maksudnya. "Masih ada stok" berarti `stok_cup > 0`, dan itulah yang harus ditulis. Aturan ini juga melindungimu dari kebingungan seperti apakah teks kosong dianggap salah atau benar, karena pertanyaan itu tidak pernah muncul di Rust.',
      ),

      h2('3. Aturan bertingkat dengan else if'),
      p(
        'Aturan diskon baru Bu Rina punya tiga tingkat. `else if` menambahkan syarat yang diperiksa bila syarat sebelumnya gagal. Aturan ini ditulis sebagai fungsi, sehingga bisa dicoba dengan beberapa total.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!("Total 120000: diskon {} persen", persen_diskon(120_000));
            println!("Total 64000: diskon {} persen", persen_diskon(64_000));
            println!("Total 30000: diskon {} persen", persen_diskon(30_000));
        }

        fn persen_diskon(total: u32) -> u32 {
            if total >= 100_000 {
                10
            } else if total >= 50_000 {
                5
            } else {
                0
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cabang v0.1.0 (/home/dimas/belajar-rust/cabang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/cabang\`
        Total 120000: diskon 10 persen
        Total 64000: diskon 5 persen
        Total 30000: diskon 0 persen
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Untuk total 120.000, syarat pertama sudah `true`, jadi hasilnya 10. Rust Book menjelaskan bahwa Rust hanya menjalankan blok pertama yang syaratnya benar, lalu tidak memeriksa sisanya sama sekali. Itu sebabnya 120.000 tidak ikut mendapat 5, walaupun 120.000 juga lebih besar dari 50.000. Untuk 64.000, syarat pertama `false`, syarat kedua `true`, hasilnya 5. Untuk 30.000, kedua syarat `false`, dan blok `else` menghasilkan 0.',
      ),
      p(
        'Perhatikan juga isi setiap cabang, hanya angka tanpa titik koma. Seluruh `if` adalah expression terakhir di badan fungsi, dan nilainya adalah nilai cabang yang dijalankan. Itulah nilai kembalian `persen_diskon`. Rust Book mengingatkan bahwa `else if` yang terlalu banyak membuat kode sulit dibaca, dan memperkenalkan `match` untuk kasus seperti itu di Bab 5 jalur ini.',
      ),

      h2('4. if yang menghasilkan nilai'),
      p(
        'Karena `if` adalah expression, ia bisa diletakkan di sisi kanan `let`. Inilah pengganti trik `member as u32` dari sub-bab 2.6.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64000;
            let member = true;
            let diskon = if member { total * 5 / 100 } else { 0 };
            println!("Diskon: {diskon}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cabang v0.1.0 (/home/dimas/belajar-rust/cabang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/cabang\`
        Diskon: 3200
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris itu terbaca seperti kalimat, diskon adalah lima persen dari total bila member, selain itu nol. Bentuk ini sama dengan contoh Rust Book `let number = if condition { 5 } else { 6 };`. Satu syarat menyertainya. Kedua cabang harus menghasilkan tipe yang sama, karena `diskon` hanya boleh punya satu tipe, dan compiler harus mengetahuinya saat compile, sebelum tahu cabang mana yang akan dijalankan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64000;
            let member = false;
            let diskon = if member { total * 5 / 100 } else { "tidak ada" };
            println!("Diskon: {diskon}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cabang v0.1.0 (/home/dimas/belajar-rust/cabang)
        error[E0308]: \`if\` and \`else\` have incompatible types
         --> src/main.rs:4:55
          |
        4 |     let diskon = if member { total * 5 / 100 } else { "tidak ada" };
          |                              ---------------          ^^^^^^^^^^^ expected integer, found \`&str\`
          |                              |
          |                              expected because of this

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`cabang\` (bin "cabang") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Label tanda minus menunjuk cabang `if` yang menghasilkan integer sebagai alasan compiler mengharapkan integer, dan label tanda topi menunjuk teks di cabang `else`. Rust Book menjelaskan kenapa aturan ini perlu. Bila tipe sebuah variabel baru ditentukan saat program berjalan, compiler tidak bisa lagi menjamin bahwa setiap pemakaian variabel itu benar. Bila kamu ingin menampilkan tulisan tidak ada untuk bukan member, pilih tulisannya saat mencetak, dan biarkan `diskon` tetap angka.',
      ),
      p(
        'Hal yang sama berlaku bila `else` dihilangkan. `if` tanpa `else` menghasilkan unit saat syaratnya `false`, jadi tidak bisa dipakai untuk mengisi variabel angka. Bagian error di bawah memperlihatkan pesannya.',
      ),

      h2('5. Keluar lebih awal dengan return'),
      p(
        'Ongkos kirim pesan antar dihitung begini. Belanja minimal 100.000 gratis ongkir. Selain itu, 5.000 untuk jarak sampai 3 km, ditambah 2.000 untuk setiap kilometer sesudahnya. Kasus gratis berbeda dari yang lain, jadi paling mudah ditangani di awal fungsi.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!("2 km, belanja 85000: {}", ongkir(2, 85_000));
            println!("7 km, belanja 85000: {}", ongkir(7, 85_000));
            println!("7 km, belanja 120000: {}", ongkir(7, 120_000));
        }

        fn ongkir(jarak_km: u32, total: u32) -> u32 {
            if total >= 100_000 {
                return 0;
            }
            if jarak_km <= 3 {
                5_000
            } else {
                5_000 + (jarak_km - 3) * 2_000
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cabang v0.1.0 (/home/dimas/belajar-rust/cabang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/cabang\`
        2 km, belanja 85000: 5000
        7 km, belanja 85000: 13000
        7 km, belanja 120000: 0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`if` pertama tidak punya `else` dan tidak menghasilkan nilai. Bila belanja minimal 100.000, `return 0;` langsung keluar dari fungsi dengan nilai 0, dan baris-baris di bawahnya tidak dijalankan. Bila tidak, program melewati blok itu dan sampai ke `if` kedua, yang menjadi expression terakhir dan nilai kembalian fungsi. Untuk 7 km, hasilnya 5.000 ditambah 4 kilometer kali 2.000, yaitu 13.000.',
      ),
      p(
        'Ada manfaat tersembunyi di urutan ini. Hitungan `jarak_km - 3` hanya dijalankan di cabang `else`, yaitu bila jarak lebih dari 3. Karena itu pengurangan ini tidak pernah menghasilkan angka negatif, dan tidak ada risiko panic overflow seperti di sub-bab 2.2. Syarat di `if` sering sekaligus berfungsi sebagai penjaga untuk hitungan di dalam cabangnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Kode ukuran gelas dari sub-bab 2.3 kini menentukan harga. Ukuran L menambah 5.000, M menambah 3.000, dan S atau kode lain tidak menambah apa pun. Kasir kadang mengetik huruf kecil. Tulis fungsi `tambahan_ukuran` yang menerima `char` dan mengembalikan tambahan harganya. Tebak hasil keempat baris sebelum menjalankan.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!("S: tambah {}", tambahan_ukuran('S'));
            println!("m: tambah {}", tambahan_ukuran('m'));
            println!("L: tambah {}", tambahan_ukuran('L'));
            println!("X: tambah {}", tambahan_ukuran('X'));
        }

        fn tambahan_ukuran(kode: char) -> u32 {
            let kode = kode.to_ascii_uppercase();
            if kode == 'L' {
                5_000
            } else if kode == 'M' {
                3_000
            } else {
                0
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cabang v0.1.0 (/home/dimas/belajar-rust/cabang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/cabang\`
        S: tambah 0
        m: tambah 3000
        L: tambah 5000
        X: tambah 0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Huruf m kecil diubah dulu menjadi M lewat shadowing, sehingga cocok dengan cabang kedua. Kode X yang tidak dikenal jatuh ke `else` dan mendapat 0, sama seperti S. Itu keputusan yang masuk akal untuk sekarang, tetapi perhatikan bahwa salah ketik tidak ketahuan. Bila kamu ingin kode yang tidak dikenal ditolak, kamu butuh cara melaporkan kegagalan dari fungsi, dan itu bahan Rust Menengah.',
      ),

      h2('Rangkuman'),
      ul(
        '`if` menjalankan sebuah blok bila syaratnya `true`, dan `else` menjalankan blok lain bila `false`. Kurung kurawal wajib, kurung biasa di sekitar syarat tidak perlu.',
        'Syarat wajib bertipe `bool`. Rust tidak pernah menganggap angka atau teks sebagai benar atau salah.',
        '`else if` menambahkan syarat bertingkat. Hanya blok pertama yang syaratnya benar yang dijalankan, jadi urutan syarat menentukan hasil.',
        '`if` adalah expression, sehingga bisa mengisi `let`, seperti `let diskon = if member { total * 5 / 100 } else { 0 };`. Semua cabangnya wajib bertipe sama, dan `else` tidak boleh dihilangkan.',
        '`return` di dalam `if` keluar lebih awal dari fungsi, cocok untuk kasus khusus seperti ongkos kirim gratis.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Beberapa hari kemudian, Bu Rina mengeluh. Pelanggan yang belanja 120.000 protes karena hanya mendapat diskon 5 persen. Dimas membuka fungsinya dan menemukan bahwa saat menulis ulang, ia mengurutkan syarat dari angka kecil ke angka besar, karena terasa lebih rapi.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!("Total 120000: diskon {} persen", persen_diskon(120_000));
            println!("Total 64000: diskon {} persen", persen_diskon(64_000));
        }

        fn persen_diskon(total: u32) -> u32 {
            if total >= 50_000 {
                5
            } else if total >= 100_000 {
                10
            } else {
                0
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cabang v0.1.0 (/home/dimas/belajar-rust/cabang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/cabang\`
        Total 120000: diskon 5 persen
        Total 64000: diskon 5 persen
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Setiap total yang mencapai 100.000 pasti juga mencapai 50.000, jadi syarat pertama selalu menang lebih dulu. Cabang 10 persen tidak akan pernah dijalankan untuk angka apa pun, dan compiler tidak memberi warning karena ia tidak menganalisis hubungan antara dua syarat. Pengujian dengan total 64.000 tetap menghasilkan 5 persen yang benar, jadi bug ini hanya terlihat bila seseorang menguji total besar.',
      ),
      p(
        'Untuk syarat bertingkat dengan tanda lebih dari atau sama dengan, urutkan dari angka terbesar ke terkecil, seperti di bagian 3. Kebiasaan yang lebih penting adalah menguji setiap cabang, satu nilai untuk setiap tingkat ditambah nilai tepat di batasnya, misalnya 120.000, 100.000, 64.000, 50.000, dan 30.000. Bila satu cabang tidak pernah menghasilkan apa pun dalam pengujianmu, curigai urutannya.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Menghilangkan `else` dari `if` yang mengisi variabel menghasilkan error dengan kode tersendiri.',
      ),
      code(
        'rust',
        `
        fn main() {
            let total = 64000;
            let member = true;
            let diskon = if member { total * 5 / 100 };
            println!("Diskon: {diskon}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cabang v0.1.0 (/home/dimas/belajar-rust/cabang)
        error[E0317]: \`if\` may be missing an \`else\` clause
         --> src/main.rs:4:18
          |
        4 |     let diskon = if member { total * 5 / 100 };
          |                  ^^^^^^^^^^^^---------------^^
          |                  |           |
          |                  |           found here
          |                  expected integer, found \`()\`
          |
          = note: \`if\` expressions without \`else\` evaluate to \`()\`
          = help: consider adding an \`else\` block that evaluates to the expected type

        For more information about this error, try \`rustc --explain E0317\`.
        error: could not compile \`cabang\` (bin "cabang") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `note` menjelaskan semuanya, `if` tanpa `else` bernilai unit. Bila `member` bernilai `false`, tidak ada angka yang bisa dimasukkan ke `diskon`. Bagian `help` menyarankan menambahkan blok `else` yang menghasilkan tipe yang diharapkan, di sini `else { 0 }`.',
      ),
      p(
        'Kebiasaan dari bahasa lain menghasilkan dua pesan berikutnya. Yang pertama, menulis syarat di dalam kurung seperti di C dan JavaScript.',
      ),
      code(
        'rust',
        `
        fn main() {
            let stok_cup = 18;
            if (stok_cup < 20) {
                println!("Stok cup menipis");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cabang v0.1.0 (/home/dimas/belajar-rust/cabang)
        warning: unnecessary parentheses around \`if\` condition
         --> src/main.rs:3:8
          |
        3 |     if (stok_cup < 20) {
          |        ^             ^
          |
          = note: \`#[warn(unused_parens)]\` (part of \`#[warn(unused)]\`) on by default
        help: remove these parentheses
          |
        3 -     if (stok_cup < 20) {
        3 +     if stok_cup < 20 {
          |

        warning: \`cabang\` (bin "cabang") generated 1 warning (run \`cargo fix --bin "cabang" -p cabang\` to apply 1 suggestion)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/cabang\`
        Stok cup menipis
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ini hanya warning, programnya tetap berjalan. Kurung itu tidak salah, hanya tidak perlu, dan Rust ingin gaya penulisan yang seragam. Ikuti sarannya. Yang kedua datang dari Python, menulis `elif` sebagai pengganti `else if`. Rust tidak mengenal kata itu, dan pesannya tidak menyebut `elif` sama sekali, melainkan `expected one of 8 possible tokens` dengan tanda topi di kata sesudahnya. Bila kamu menemukan pesan seperti itu di baris `if`, periksa dulu apakah ada kata kunci dari bahasa lain.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`expected` `bool`, `found integer` di baris `if`',
            'Angka dipakai langsung sebagai syarat',
            'Tulis perbandingannya, misalnya `stok_cup > 0`',
          ],
          [
            '`if` `and` `else` `have incompatible types`',
            'Cabang menghasilkan tipe berbeda',
            'Samakan tipenya, dan pilih teks tampilan saat mencetak',
          ],
          [
            '`if` `may be missing an` `else` `clause`',
            '`if` tanpa `else` dipakai untuk mengisi variabel',
            'Tambahkan `else` yang menghasilkan tipe sama',
          ],
          [
            '`unnecessary parentheses around` `if` `condition`',
            'Syarat dibungkus kurung seperti di C atau JavaScript',
            'Buang kurungnya',
          ],
          [
            '`expected one of 8 possible tokens` sesudah `}`',
            'Menulis `elif` seperti di Python',
            'Tulis `else if`',
          ],
          [
            '`expected` `{`, `found` `println`',
            'Blok `if` ditulis tanpa kurung kurawal seperti di C',
            'Bungkus isi cabang dengan kurung kurawal',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengurutkan syarat `>=` dari angka kecil ke besar',
            'Urutan naik terasa lebih rapi',
            'Syarat pertama selalu menang, sehingga cabang angka besar tidak pernah tercapai',
          ],
          [
            'Hanya menguji satu nilai untuk aturan bertingkat',
            'Nilai yang diuji menghasilkan angka benar',
            'Cabang yang tidak pernah diuji bisa saja tidak pernah tercapai',
          ],
          [
            'Mengisi variabel dengan cabang yang tipenya berbeda',
            'Di bahasa lain variabel boleh berisi apa saja',
            'Satu variabel satu tipe, dan compiler harus tahu tipenya saat compile',
          ],
          [
            'Menulis `if member == true`',
            'Terasa lebih jelas',
            'Berjalan, tetapi `member` sudah `bool`. Cukup tulis `if member`',
          ],
        ],
      ),
      p(
        'Dua kesalahan pertama saling berkaitan, dan studi kasus di atas memperlihatkan akibatnya. Compiler bisa memastikan setiap cabang bertipe benar, tetapi tidak bisa memastikan setiap cabang masuk akal. Itu tugasmu, dan cara termurahnya adalah menguji nilai di setiap tingkat dan tepat di setiap batas.',
      ),
      callout(
        'tip',
        'Uji tepat di batas',
        'Untuk syarat `total >= 50_000`, uji dengan 49.999, 50.000, dan 50.001. Kesalahan menulis `>` padahal maksudnya `>=` hanya terlihat tepat di angka 50.000.',
      ),

      references(
        {
          label: 'Control Flow',
          href: 'https://doc.rust-lang.org/stable/book/ch03-05-control-flow.html',
          source: 'The Rust Programming Language',
          note: 'if expressions, else if, if di dalam let, dan syarat yang wajib bool',
        },
        {
          label: 'If expressions',
          href: 'https://doc.rust-lang.org/stable/reference/expressions/if-expr.html',
          source: 'The Rust Reference',
        },
        {
          label: 'E0317',
          href: 'https://doc.rust-lang.org/error_codes/E0317.html',
          source: 'Rust Compiler Error Index',
        },
        {
          label: 'Return expressions',
          href: 'https://doc.rust-lang.org/stable/reference/expressions/return-expr.html',
          source: 'The Rust Reference',
        },
      ),
    ],
  ),
  written(
    'perulangan',
    'Perulangan dengan loop, while, dan for',
    20,
    'Mengulang kode dengan for untuk setiap elemen array dan setiap angka dalam range, while selama syarat masih benar, serta loop yang dihentikan dengan break, termasuk break yang membawa nilai, continue, dan kenapa for paling aman untuk array.',
    [
      p(
        'Di Coba sendiri sub-bab 2.4, Dimas menjumlahkan penjualan seminggu dengan menulis tujuh penjumlahan satu per satu, `penjualan[0]` sampai `penjualan[6]`. Untuk tujuh hari masih bisa. Untuk laporan sebulan, ia harus menulis tiga puluh penjumlahan, dan untuk laporan setahun, tiga ratus enam puluh lima. Setiap kali array berubah panjang, rumusnya juga harus ditulis ulang.',
      ),
      p(
        'Yang dibutuhkan adalah cara mengatakan "kerjakan langkah ini untuk setiap hari", sekali saja, berapa pun jumlah harinya. Rust Book menyebut tiga jenis perulangan, yaitu `loop`, `while`, dan `for`. Sub-bab ini membahas ketiganya, dimulai dari yang paling sering dipakai developer Rust.',
      ),

      terms(
        {
          term: 'perulangan (loop)',
          meaning:
            'Bagian kode yang dijalankan berulang kali. Rust Book menjelaskan bahwa perulangan menjalankan badannya sampai akhir, lalu langsung kembali ke awal. Satu kali putaran disebut iterasi.',
        },
        {
          term: '`for`',
          meaning:
            'Perulangan untuk setiap elemen sebuah kumpulan, misalnya `for gelas in penjualan`. Setiap iterasi, variabel `gelas` berisi elemen berikutnya. Rust Book menyebut `for` perulangan yang paling sering dipakai di Rust karena aman dan ringkas.',
        },
        {
          term: 'range',
          meaning:
            'Deretan angka berurutan dari standard library. `1..4` berarti 1, 2, 3, tanpa 4. `1..=4` berarti 1 sampai 4, termasuk 4. Range sering dipakai bersama `for` untuk mengulang sejumlah kali tertentu.',
        },
        {
          term: '`while`',
          meaning:
            'Perulangan yang terus berjalan selama syaratnya `true`, dan berhenti begitu syaratnya `false`. Syarat diperiksa sebelum setiap iterasi. Cocok bila jumlah putaran belum diketahui di awal.',
        },
        {
          term: '`loop`',
          meaning:
            'Perulangan tanpa syarat yang berjalan terus sampai dihentikan dengan `break`. Rust Book menyebut pemakaian khasnya adalah mencoba ulang sesuatu yang mungkin gagal, misalnya meminta kasir mengetik ulang, yang dipakai di sub-bab 3.5.',
        },
        {
          term: '`break`',
          meaning:
            'Kata kunci untuk menghentikan perulangan saat itu juga. Di dalam `loop`, `break` boleh membawa nilai, misalnya `break hari;`, dan nilai itu menjadi hasil seluruh `loop`.',
        },
        {
          term: '`continue`',
          meaning:
            'Kata kunci untuk melewati sisa badan perulangan pada iterasi ini dan langsung lanjut ke iterasi berikutnya. Perulangannya sendiri tidak berhenti.',
        },
        {
          term: 'infinite loop',
          meaning:
            'Perulangan yang tidak pernah berhenti, misalnya `loop` tanpa `break`, atau `while` yang syaratnya tidak pernah menjadi `false`. Rust Book menjelaskan bahwa program seperti ini dihentikan dari terminal dengan menekan Ctrl dan C.',
        },
      ),

      h2('1. for untuk setiap elemen array'),
      p('Buat project baru bernama `ulang`, lalu jumlahkan penjualan seminggu.'),
      code(
        'text',
        `
        $ cargo new ulang
            Creating binary (application) \`ulang\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd ulang
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let penjualan: [u32; 7] = [42, 38, 51, 47, 60, 85, 92];
            let mut total = 0;
            for gelas in penjualan {
                total += gelas;
            }
            let rata_rata = total / penjualan.len() as u32;
            println!("Total seminggu: {total} gelas");
            println!("Rata-rata: {rata_rata} gelas per hari");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/ulang\`
        Total seminggu: 415 gelas
        Rata-rata: 59 gelas per hari
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baca `for gelas in penjualan` sebagai "untuk setiap gelas di penjualan". Pada iterasi pertama, `gelas` berisi 42, dan badan perulangan menambahkannya ke `total`. Pada iterasi kedua, `gelas` berisi 38, dan seterusnya sampai elemen ketujuh. Sesudah elemen terakhir, perulangan berhenti sendiri dan program lanjut ke baris sesudah kurung kurawal penutupnya. `total` dibuat dengan `mut` di luar perulangan, karena nilainya berubah di setiap iterasi dan harus tetap ada sesudahnya.',
      ),
      p(
        'Hasilnya sama dengan tujuh penjumlahan di sub-bab 2.4, 415 gelas, dengan rata-rata dipotong menjadi 59. Bedanya, program ini bekerja untuk array berapa pun panjangnya. Ganti array dengan tiga puluh angka penjualan sebulan dan tipe `[u32; 30]`, dan tidak ada baris lain yang perlu diubah, karena `penjualan.len()` ikut berubah. Rust Book menyebut inilah alasan `for` paling aman, kamu tidak perlu mengingat untuk mengubah kode lain saat jumlah elemen berubah.',
      ),

      h2('2. Range, mengulang sejumlah kali'),
      p(
        'Kadang yang diulang bukan elemen array, melainkan angka. Range membuat deretan angka untuk `for`.',
      ),
      code(
        'rust',
        `
        fn main() {
            for meja in 1..=4 {
                println!("Meja {meja} siap");
            }
            for meja in 1..4 {
                println!("Meja {meja} dibersihkan");
            }
            for detik in (1..4).rev() {
                println!("{detik}...");
            }
            println!("Kedai buka!");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/ulang\`
        Meja 1 siap
        Meja 2 siap
        Meja 3 siap
        Meja 4 siap
        Meja 1 dibersihkan
        Meja 2 dibersihkan
        Meja 3 dibersihkan
        3...
        2...
        1...
        Kedai buka!
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Perhatikan beda dua range pertama. `1..=4` menyertakan angka 4, sedangkan `1..4` berhenti sebelum 4, sehingga meja 4 tidak ikut dibersihkan. Rust Book menjelaskan bahwa range biasa dimulai dari angka pertama dan berakhir sebelum angka kedua. Bentuk tanpa tanda sama dengan ini justru cocok untuk index, karena array tujuh elemen punya index 0 sampai 6, yaitu `0..7`.',
      ),
      p(
        'Perulangan ketiga memakai method `rev`, yang membalik urutan range, sehingga hitungan mundur dari 3 ke 1. Kurung di sekitar `1..4` diperlukan supaya `rev` dipanggil untuk seluruh range. Rust Book memakai contoh hitung mundur yang sama dan menyebut kebanyakan developer Rust memilih `for` dengan range seperti ini dibandingkan `while`, bahkan untuk mengulang sejumlah kali tertentu.',
      ),

      h2('3. for dengan index'),
      p(
        'Untuk mencari hari terlaris, nilai penjualan saja tidak cukup. Program juga perlu tahu posisinya, supaya bisa mengambil nama hari dari array lain. Range `0..penjualan.len()` menghasilkan semua index yang sah.',
      ),
      code(
        'rust',
        `
        fn main() {
            let hari = [
                "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu",
            ];
            let penjualan: [u32; 7] = [42, 38, 51, 47, 60, 85, 92];
            let mut terlaris = 0;
            for i in 0..penjualan.len() {
                if penjualan[i] > penjualan[terlaris] {
                    terlaris = i;
                }
            }
            let nama = hari[terlaris];
            let gelas = penjualan[terlaris];
            println!("Hari terlaris: {nama}, {gelas} gelas");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/ulang\`
        Hari terlaris: Minggu, 92 gelas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Array `hari` ditulis bersusun karena begitulah `rustfmt` merapikan baris yang panjang. Variabel `terlaris` menyimpan index hari terbaik sejauh ini, dimulai dari 0, yaitu Senin. Setiap iterasi membandingkan penjualan hari ke-i dengan penjualan hari terbaik, dan bila lebih besar, index-nya disimpan. Perulangan dan `if` dari sub-bab 3.3 bekerja sama di sini. Karena `i` diambil dari `0..penjualan.len()`, index-nya tidak mungkin melewati batas.',
      ),
      p(
        'Pakai bentuk index seperti ini hanya bila kamu memang butuh posisinya. Bila yang dibutuhkan hanya nilainya, seperti di bagian 1, `for gelas in penjualan` lebih ringkas dan tidak memberi kesempatan untuk salah index.',
      ),

      h2('4. while, selama syarat masih benar'),
      p(
        'Stok biji kopi 2.900 gram, dan setiap hari terpakai sekitar 450 gram. Berapa hari stok ini cukup? Jumlah putarannya belum diketahui, yang diketahui hanya kapan berhenti. Itu tugas `while`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok_gram = 2_900;
            let pakai_per_hari = 450;
            let mut hari = 0;
            while stok_gram >= pakai_per_hari {
                stok_gram -= pakai_per_hari;
                hari += 1;
            }
            println!("Cukup untuk {hari} hari, sisa {stok_gram} gram");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/ulang\`
        Cukup untuk 6 hari, sisa 200 gram
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Sebelum setiap iterasi, `while` memeriksa apakah stok masih cukup untuk satu hari. Selama cukup, stok dikurangi dan hari ditambah. Sesudah enam hari, stok tinggal 200 gram, syaratnya menjadi `false`, dan perulangan berhenti. Syarat di sini juga berfungsi sebagai penjaga. Karena pengurangan hanya terjadi bila stok minimal 450, `stok_gram` tidak pernah turun di bawah nol, sehingga tidak ada risiko overflow.',
      ),
      p(
        '`while` juga bisa dipakai untuk menelusuri array dengan index, tetapi Rust Book memperingatkan bahwa cara itu rawan. Kamu harus mengurus index sendiri, dan satu kesalahan kecil di syarat membuat program panic.',
      ),
      code(
        'rust',
        `
        fn main() {
            let penjualan: [u32; 7] = [42, 38, 51, 47, 60, 85, 92];
            let mut total = 0;
            let mut i = 0;
            while i <= penjualan.len() {
                total += penjualan[i];
                i += 1;
            }
            println!("Total seminggu: {total} gelas");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/ulang\`

        thread 'main' (328) panicked at src/main.rs:6:18:
        index out of bounds: the len is 7 but the index is 7
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Syaratnya `i <= penjualan.len()`, padahal seharusnya `i < penjualan.len()`. Satu tanda sama dengan yang berlebih membuat perulangan berjalan sekali lagi dengan `i` bernilai 7, dan array tujuh elemen tidak punya index 7. Ini panic yang sama dengan sub-bab 2.6, kali ini karena syarat perulangan, bukan ketikan kasir. Compiler tidak menangkapnya saat compile. Rust Book menambahkan alasan lain untuk memilih `for`. Dengan `while` dan index, program memeriksa batas array di setiap iterasi, sedangkan `for` tidak perlu melakukannya.',
      ),

      h2('5. loop, break, dan continue'),
      p(
        '`loop` berjalan terus tanpa syarat apa pun, dan berhenti hanya saat menemui `break`. Bu Rina ingin tahu di hari keberapa minggu ini penjualan kumulatif mencapai 200 gelas. Rust Book menjelaskan bahwa `break` di dalam `loop` boleh membawa nilai, yang menjadi hasil seluruh `loop`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let penjualan: [u32; 7] = [42, 38, 51, 47, 60, 85, 92];
            let mut kumulatif = 0;
            let mut i = 0;
            let hari_ke = loop {
                kumulatif += penjualan[i];
                i += 1;
                if kumulatif >= 200 {
                    break i;
                }
            };
            println!("Target 200 gelas tercapai di hari ke-{hari_ke}, total {kumulatif}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/ulang\`
        Target 200 gelas tercapai di hari ke-5, total 238
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Seperti `if` di sub-bab 3.3, `loop` adalah expression, sehingga bisa diletakkan di sisi kanan `let`. Empat hari pertama berjumlah 178. Di iterasi kelima, kumulatif menjadi 238, syarat `if` terpenuhi, dan `break i;` menghentikan perulangan sambil menyerahkan nilai `i`, yaitu 5, sebagai hasil `loop`. Titik koma sesudah kurung kurawal penutup `loop` adalah milik statement `let`. Ada satu hal yang perlu dicatat. Bila target tidak pernah tercapai, `i` akan melewati index 6 dan program panic. Untuk minggu ini aman karena totalnya 415, tetapi program sungguhan perlu syarat berhenti kedua.',
      ),
      p(
        '`continue` melewati sisa badan perulangan pada iterasi ini dan langsung lanjut ke iterasi berikutnya. Minggu lalu kedai tutup hari Senin, sehingga penjualannya 0, dan hari itu tidak boleh ikut menurunkan rata-rata.',
      ),
      code(
        'rust',
        `
        fn main() {
            let penjualan: [u32; 7] = [0, 38, 51, 47, 60, 85, 92];
            let mut hari_buka = 0;
            let mut total = 0;
            for gelas in penjualan {
                if gelas == 0 {
                    continue;
                }
                hari_buka += 1;
                total += gelas;
            }
            let rata_rata = total / hari_buka;
            println!("Buka {hari_buka} hari, rata-rata {rata_rata} gelas");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/ulang\`
        Buka 6 hari, rata-rata 62 gelas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Saat `gelas` bernilai 0, `continue` melompati dua baris penambahan, sehingga Senin tidak dihitung sebagai hari buka. Enam hari sisanya berjumlah 373 gelas, dan rata-ratanya 62. Tanpa `continue`, rata-ratanya menjadi 53, angka yang membuat minggu itu tampak lebih sepi daripada kenyataannya.',
      ),
      p(
        'Bila perulangan ditulis di dalam perulangan lain, `break` dan `continue` hanya berlaku untuk perulangan terdalam. Rust Book menjelaskan cara menghentikan perulangan luar dengan label, yaitu nama diawali kutip tunggal yang ditulis sebelum perulangan, lalu disebut sesudah `break`. Kebutuhan seperti itu jarang muncul di program sederhana, jadi cukup ketahui bahwa caranya ada.',
      ),
      table(
        ['Perulangan', 'Berhenti saat', 'Cocok untuk'],
        [
          ['`for x in array`', 'Elemen habis', 'Mengolah setiap elemen, pilihan pertama'],
          ['`for i in 0..n`', 'Range habis', 'Mengulang sejumlah kali, atau butuh index'],
          ['`while syarat`', 'Syarat menjadi `false`', 'Jumlah putaran belum diketahui'],
          [
            '`loop`',
            'Menemui `break`',
            'Mencoba ulang sampai berhasil, atau menghasilkan nilai dengan `break`',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Rata-rata penjualan seminggu adalah 59 gelas. Hitung berapa hari penjualannya di atas rata-rata itu, dengan `for` dan `if`. Tebak jawabannya dari array sebelum menjalankan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let penjualan: [u32; 7] = [42, 38, 51, 47, 60, 85, 92];
            let rata_rata = 59;
            let mut di_atas = 0;
            for gelas in penjualan {
                if gelas > rata_rata {
                    di_atas += 1;
                }
            }
            println!("{di_atas} hari di atas rata-rata");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/ulang\`
        3 hari di atas rata-rata
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tiga hari, yaitu Jumat dengan 60, Sabtu dengan 85, dan Minggu dengan 92. Empat hari lainnya di bawah rata-rata, karena dua hari akhir pekan yang ramai menarik rata-rata ke atas. Sebagai latihan lanjutan, hitung rata-ratanya di dalam program dengan perulangan pertama, lalu pakai hasilnya di perulangan kedua, alih-alih menulis 59 sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        '`for x in array` menjalankan badannya sekali untuk setiap elemen, dan berhenti sendiri saat elemen habis. Ini perulangan yang paling sering dipakai karena tidak bisa salah index.',
        'Range `1..4` berisi 1 sampai 3, dan `1..=4` berisi 1 sampai 4. `rev` membalik urutannya, dan `0..array.len()` menghasilkan semua index yang sah.',
        '`while` berjalan selama syaratnya `true`, cocok bila jumlah putaran belum diketahui. Menelusuri array dengan `while` dan index rawan panic karena syarat yang meleset satu.',
        '`loop` berjalan sampai `break`. `break` di dalam `loop` boleh membawa nilai yang menjadi hasil seluruh perulangan.',
        '`continue` melewati sisa badan pada iterasi ini, dan perulangan lanjut ke iterasi berikutnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Setiap pagi, satu cup dari setiap jenis dipakai untuk mencicipi kopi. Dimas ingin mengurangi setiap elemen array stok cup dengan satu, dan menulisnya dengan `for` seperti di bagian 1.',
      ),
      code(
        'rust',
        `
        fn main() {
            let stok = [10, 8, 12];
            for gelas in stok {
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
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
        error[E0384]: cannot assign twice to immutable variable \`gelas\`
         --> src/main.rs:4:9
          |
        3 |     for gelas in stok {
          |         ----- first assignment to \`gelas\`
        4 |         gelas -= 1;
          |         ^^^^^^^^^^ cannot assign twice to immutable variable
          |
        help: consider making this binding mutable
          |
        3 |     for mut gelas in stok {
          |         +++

        warning: unused variable: \`gelas\`
         --> src/main.rs:3:9
          |
        3 |     for gelas in stok {
          |         ^^^^^ help: if this is intentional, prefix it with an underscore: \`_gelas\`
          |
          = note: \`#[warn(unused_variables)]\` (part of \`#[warn(unused)]\`) on by default

        For more information about this error, try \`rustc --explain E0384\`.
        warning: \`ulang\` (bin "ulang") generated 1 warning
        error: could not compile \`ulang\` (bin "ulang") due to 1 previous error; 1 warning emitted
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error-nya `E0384` dari sub-bab 2.1, dan `help` menyarankan `for mut gelas`. Saran itu terdengar masuk akal, jadi Dimas mengikutinya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let stok = [10, 8, 12];
            for mut gelas in stok {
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
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
        warning: unused variable: \`gelas\`
         --> src/main.rs:3:9
          |
        3 |     for mut gelas in stok {
          |         ^^^^^^^^^ help: if this is intentional, prefix it with an underscore: \`_gelas\`
          |
          = note: \`#[warn(unused_variables)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`ulang\` (bin "ulang") generated 1 warning (run \`cargo fix --bin "ulang" -p ulang\` to apply 1 suggestion)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/ulang\`
        [10, 8, 12]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Program ter-compile dan berjalan, tetapi stoknya tidak berubah sama sekali, tetap 10, 8, dan 12. Pada setiap iterasi, `gelas` berisi salinan elemen array, bukan elemen itu sendiri. Mengurangi salinan tidak menyentuh array. Warning yang tersisa sebenarnya sudah memberi petunjuk, variabel `gelas` disebut tidak terpakai, karena nilai hasil pengurangan tidak pernah dibaca siapa pun. Saran `help` di pesan pertama memperbaiki error-nya, bukan memperbaiki programnya.',
      ),
      p(
        'Untuk mengubah isi array, yang harus diubah adalah elemen array lewat index-nya, seperti di sub-bab 2.4. Array dibuat `mut`, lalu `for` menelusuri index-nya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok = [10, 8, 12];
            for i in 0..stok.len() {
                stok[i] -= 1;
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
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/ulang\`
        [9, 7, 11]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kali ini setiap elemen berkurang satu. Ada cara yang lebih ringkas, yaitu meminjam setiap elemen dengan `&mut` lewat `for gelas in &mut stok`, tetapi cara itu butuh pemahaman reference dari Bab 4. Pelajaran dari kasus ini sama dengan beberapa sub-bab sebelumnya. Saran `help` menghilangkan error, dan tugasmu memastikan bahwa program yang ter-compile benar-benar mengerjakan maksudmu. Cetak hasilnya dan cocokkan dengan dugaanmu, setiap kali.',
      ),

      h2('Saat error-nya muncul'),
      p(
        '`break` dengan nilai hanya diizinkan di dalam `loop`. Dimas mencoba memakainya di `while`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok_gram = 2_900;
            let mut hari = 0;
            let sisa = while stok_gram >= 450 {
                stok_gram -= 450;
                hari += 1;
                if hari == 3 {
                    break stok_gram;
                }
            };
            println!("{sisa}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
        error[E0571]: \`break\` with value from a \`while\` loop
         --> src/main.rs:8:13
          |
        4 |     let sisa = while stok_gram >= 450 {
          |                ---------------------- you can't \`break\` with a value in a \`while\` loop
        ...
        8 |             break stok_gram;
          |             ^^^^^^^^^^^^^^^ can only break with a value inside \`loop\` or breakable block
          |
        help: use \`break\` on its own without a value inside this \`while\` loop
          |
        8 -             break stok_gram;
        8 +             break;
          |

        error[E0277]: \`()\` doesn't implement \`std::fmt::Display\`
          --> src/main.rs:11:15
           |
        11 |     println!("{sisa}");
           |               ^^^^^^ \`()\` cannot be formatted with the default formatter
           |
           = help: the trait \`std::fmt::Display\` is not implemented for \`()\`
           = note: in format strings you may be able to use \`{:?}\` (or \`{:#?}\` for pretty-print) instead

        Some errors have detailed explanations: E0277, E0571.
        For more information about an error, try \`rustc --explain E0277\`.
        error: could not compile \`ulang\` (bin "ulang") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error pertama menjelaskan aturannya. `while` tidak bisa menghasilkan nilai lewat `break`, karena bila syaratnya menjadi `false` tanpa pernah menemui `break`, tidak ada nilai yang bisa diserahkan. Akibatnya `while` selalu bernilai unit, dan error kedua, unit yang tidak bisa dicetak, hanyalah buntutnya, persis pola yang kamu lihat di sub-bab 3.2. Bila butuh nilai, pakai `loop` dengan `break` bernilai, atau simpan nilainya di variabel `mut` dan baca sesudah `while` selesai.',
      ),
      p(
        'Error kedua yang sering muncul adalah memakai variabel perulangan sesudah perulangan berakhir.',
      ),
      code(
        'rust',
        `
        fn main() {
            for meja in 1..=3 {
                println!("Meja {meja}");
            }
            println!("Meja terakhir: {meja}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling ulang v0.1.0 (/home/dimas/belajar-rust/ulang)
        error[E0425]: cannot find value \`meja\` in this scope
         --> src/main.rs:5:31
          |
        5 |     println!("Meja terakhir: {meja}");
          |                               ^^^^ not found in this scope

        For more information about this error, try \`rustc --explain E0425\`.
        error: could not compile \`ulang\` (bin "ulang") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Variabel `meja` hanya hidup di dalam badan `for`, sama seperti variabel di dalam blok. Bila nilai terakhirnya dibutuhkan sesudah perulangan, buat variabel `mut` di luar perulangan dan perbarui di dalamnya, seperti `total` di bagian 1.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`index out of bounds: the len is 7 but the index is 7` saat berjalan',
            'Syarat `while` memakai `<=` padahal seharusnya `<`',
            'Pakai `for`, atau perbaiki syaratnya menjadi `i < penjualan.len()`',
          ],
          [
            '`cannot assign twice to immutable variable` `gelas` di `for`',
            'Mencoba mengubah elemen array lewat variabel perulangan',
            'Ubah lewat index, `stok[i] -= 1`, jangan ikuti saran `for mut`',
          ],
          [
            '`break` `with value from a` `while` `loop`',
            '`break` bernilai di dalam `while`',
            'Pakai `loop`, atau simpan nilai di variabel di luar perulangan',
          ],
          [
            '`cannot find value` `meja` `in this scope` sesudah `for`',
            'Variabel perulangan dipakai sesudah perulangan berakhir',
            'Simpan nilainya ke variabel `mut` yang dibuat sebelum perulangan',
          ],
          [
            'Program tidak berhenti dan terus mencetak',
            'Infinite loop, `break` tidak pernah tercapai atau syarat tidak pernah `false`',
            'Hentikan dengan Ctrl dan C, lalu periksa apa yang mengubah syaratnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `1..7` untuk tujuh hari',
            'Angka 7 tertulis, jadi terasa ikut',
            '`1..7` berhenti di 6. Pakai `1..=7` atau, untuk index, `0..7`',
          ],
          [
            'Mengubah variabel perulangan `for` untuk mengubah array',
            'Variabel itu berisi elemen array',
            'Variabel itu berisi salinan elemen. Array tidak berubah',
          ],
          [
            'Menelusuri array dengan `while` dan index',
            'Begitulah cara di banyak bahasa lain',
            'Rawan panic karena syarat yang meleset satu. `for` lebih aman',
          ],
          [
            'Lupa menambah penghitung di `while`',
            'Fokus ke pekerjaan di dalam perulangan',
            'Syarat tidak pernah berubah, dan perulangan berjalan selamanya',
          ],
          [
            'Membuat variabel penampung di dalam perulangan',
            'Variabel itu hanya dipakai di sana',
            'Variabel dibuat ulang setiap iterasi, sehingga total selalu mulai dari nol',
          ],
        ],
      ),
      p(
        'Kesalahan terakhir patut diingat. Penampung seperti `total` dan `hari_buka` harus dibuat sebelum perulangan, karena variabel yang dibuat di dalam badan perulangan lahir dan mati di setiap iterasi. Bila hasil penjumlahanmu selalu sama dengan elemen terakhir, periksa di mana penampungnya dibuat.',
      ),
      callout(
        'tip',
        'Mulai dari for',
        'Saat menulis perulangan, tanyakan dulu apakah kamu sedang mengolah setiap elemen sebuah kumpulan atau mengulang sejumlah kali yang sudah diketahui. Bila ya, pakai `for`. Pakai `while` atau `loop` hanya bila berhentinya bergantung pada sesuatu yang terjadi di dalam perulangan.',
      ),

      references(
        {
          label: 'Control Flow',
          href: 'https://doc.rust-lang.org/stable/book/ch03-05-control-flow.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Repetition with Loops, break bernilai, label, while, dan for dengan range',
        },
        {
          label: 'Loop expressions',
          href: 'https://doc.rust-lang.org/stable/reference/expressions/loop-expr.html',
          source: 'The Rust Reference',
        },
        {
          label: 'Range expressions',
          href: 'https://doc.rust-lang.org/stable/reference/expressions/range-expr.html',
          source: 'The Rust Reference',
        },
        {
          label: 'E0571',
          href: 'https://doc.rust-lang.org/error_codes/E0571.html',
          source: 'Rust Compiler Error Index',
        },
      ),
    ],
  ),
  written(
    'praktik-kasir',
    'Praktik: Kasir Interaktif',
    21,
    'Menyusun program kasir lengkap dari semua yang dipelajari di Bab 2 dan 3, yaitu fungsi rupiah bertitik ribuan, fungsi yang bertanya ulang saat ketikan bukan angka, perulangan pesanan sampai kasir selesai, dan struk dengan diskon member.',
    [
      p(
        'Kasir interaktif di akhir Bab 2 punya tiga kelemahan yang diakui terang-terangan. Satu ketikan seperti 2 gelas menghentikan program dan menghapus seluruh pesanan. Diskon member dihitung dengan trik `member as u32` yang sulit dibaca. Dan rupiah dicetak tanpa titik ribuan, karena trik bagi dan sisa bagi di sub-bab 2.5 hanya bekerja di bawah sejuta.',
      ),
      p(
        'Bab 3 sudah memberi semua alat untuk memperbaikinya, yaitu fungsi, `if` yang menghasilkan nilai, dan perulangan. Sub-bab ini tidak memperkenalkan konsep besar baru. Tujuannya menyusun alat-alat itu menjadi satu program yang bisa dipakai Dimas di meja kasir, langkah demi langkah, sambil membiasakan diri membaca program yang lebih panjang dari biasanya.',
      ),

      terms(
        {
          term: '`match` (sekilas)',
          meaning:
            'Expression yang memilih cabang berdasarkan bentuk sebuah nilai. Di sub-bab ini dipakai untuk `Result` dari `parse`, satu cabang untuk `Ok` dan satu untuk `Err`, persis seperti permainan tebak angka di Rust Book bab 2. Pembahasan lengkapnya di Bab 5.',
        },
        {
          term: '`Ok(angka)` dan `Err(_)`',
          meaning:
            'Pola untuk dua kemungkinan isi `Result`. `Ok(angka)` cocok bila `parse` berhasil, sekaligus menaruh angkanya di variabel `angka`. `Err(_)` cocok bila gagal, dan garis bawah berarti keterangan error-nya tidak dipakai.',
        },
        {
          term: 'fungsi pembantu',
          meaning:
            'Fungsi kecil yang mengerjakan satu bagian pekerjaan untuk fungsi lain, misalnya `rupiah` dan `baca_angka`. Dengan fungsi pembantu, `main` cukup berisi alur besar program, dan setiap detail tersimpan di tempat yang namanya menjelaskan isinya.',
        },
        {
          term: '`as usize` untuk index',
          meaning:
            'Index array di Rust selalu bertipe `usize`. Nomor menu yang diketik kasir dibaca sebagai `u32`, jadi harus diubah dengan `as usize` sebelum dipakai sebagai index. Untuk angka kecil seperti nomor menu, perubahan ini aman.',
        },
        {
          term: '`String` sebagai nilai kembalian',
          meaning:
            'Fungsi boleh mengembalikan `String` yang dibuatnya sendiri, misalnya hasil `format!` atau ketikan dari `read_line`. Mengembalikan `&str` yang menunjuk ke dalam `String` milik fungsi itu ditolak compiler, dan alasannya adalah inti Bab 4.',
        },
      ),

      h2('1. Rencana program'),
      p(
        'Sebelum menulis kode, tulis dulu apa yang harus dikerjakan program, dengan kalimat biasa. Program kasir Kopi Pagi bekerja seperti ini.',
      ),
      ul(
        'Tampilkan menu bernomor beserta harganya.',
        'Ulangi terus pertanyaan nomor menu. Bila 0, berhenti. Bila nomornya tidak ada, beri tahu kasir dan tanyakan lagi. Bila ada, tanyakan berapa gelas lalu catat.',
        'Tanyakan apakah pelanggan member.',
        'Cetak struk, hanya untuk menu yang dipesan, dengan total, diskon member 5 persen, dan jumlah bayar dalam format rupiah.',
        'Setiap pertanyaan angka diulang sampai kasir mengetik angka yang sah.',
      ),
      p(
        'Setiap baris di daftar itu akan menjadi satu fungsi atau satu bagian `main`. Kebiasaan ini sederhana tetapi sangat membantu. Saat programnya panjang, daftar seperti ini menjadi peta untuk menemukan bagian mana mengerjakan apa. Buat project baru bernama `kasir`.',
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

      h2('2. Fungsi rupiah bertitik ribuan'),
      p(
        'Mulai dari bagian yang paling mandiri dan paling mudah diuji, mengubah angka menjadi teks rupiah. Idenya meniru cara manusia menulis angka besar, dari kanan ke kiri, tiga digit sekali, dengan titik di antaranya.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!("{}", rupiah(999));
            println!("{}", rupiah(64_050));
            println!("{}", rupiah(1_250_000));
            println!("{}", rupiah(4_927_500));
        }

        fn rupiah(angka: u32) -> String {
            if angka < 1000 {
                return format!("Rp{angka}");
            }
            let mut kelompok = format!("{:03}", angka % 1000);
            let mut sisa = angka / 1000;
            while sisa >= 1000 {
                kelompok = format!("{:03}.{kelompok}", sisa % 1000);
                sisa /= 1000;
            }
            format!("Rp{sisa}.{kelompok}")
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/kasir\`
        Rp999
        Rp64.050
        Rp1.250.000
        Rp4.927.500
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ikuti fungsi ini dengan angka 1.250.000. Angka itu tidak kurang dari 1.000, jadi `return` di awal dilewati. `kelompok` diisi tiga digit terakhir, `1250000 % 1000`, yaitu 0, yang dicetak `000` berkat `{:03}` dari sub-bab 2.5. `sisa` menjadi 1.250. Karena 1.250 masih minimal 1.000, perulangan `while` berjalan sekali. Tiga digit berikutnya, 250, ditaruh di depan `kelompok` dengan titik, sehingga `kelompok` menjadi `250.000`, dan `sisa` menjadi 1. Kini `sisa` kurang dari 1.000, perulangan berhenti, dan baris terakhir menyusun `Rp1.250.000`.',
      ),
      p(
        'Fungsi ini memakai hampir semua isi Bab 3. `if` dengan `return` menangani angka kecil lebih awal, `while` mengulang selama masih ada kelompok tiga digit, dan expression terakhir tanpa titik koma menjadi nilai kembalian. Uji di bagian atas memilih angka yang mewakili setiap jalur, yaitu angka di bawah seribu, angka dengan nol di tengah kelompok, angka dengan dua titik, dan angka omzet dari sub-bab 2.2. Kebiasaan menguji setiap jalur ini sama dengan uji batas di sub-bab 3.3.',
      ),

      h2('3. Bertanya ulang sampai ketikannya angka'),
      p(
        'Bagian kedua menyelesaikan kelemahan terbesar, program yang berhenti karena satu ketikan salah. Rust Book bab 2 menunjukkan caranya di permainan tebak angka. Ganti `expect` dengan `match`, dan untuk ketikan yang gagal, tanyakan lagi alih-alih berhenti. Fungsinya dipisah dua, `baca_baris` untuk membaca satu baris ketikan, dan `baca_angka` yang memakainya.',
      ),
      code(
        'rust',
        `
        use std::io;

        fn main() {
            let gelas = baca_angka("Berapa gelas?");
            println!("Dicatat {gelas} gelas");
        }

        fn baca_baris(pertanyaan: &str) -> String {
            println!("{pertanyaan}");
            let mut teks = String::new();
            io::stdin()
                .read_line(&mut teks)
                .expect("Gagal membaca ketikan");
            teks
        }

        fn baca_angka(pertanyaan: &str) -> u32 {
            loop {
                let teks = baca_baris(pertanyaan);
                match teks.trim().parse() {
                    Ok(angka) => return angka,
                    Err(_) => println!("Ketik angka saja, misalnya 2"),
                }
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/kasir\`
        Berapa gelas?
        dua
        Ketik angka saja, misalnya 2
        Berapa gelas?
        2 gelas
        Ketik angka saja, misalnya 2
        Berapa gelas?
        2
        Dicatat 2 gelas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua ketikan yang di sub-bab 2.6 menghentikan program kini hanya menghasilkan teguran, lalu pertanyaan yang sama muncul lagi. `baca_baris` mengembalikan `String` berisi ketikan apa adanya, termasuk baris baru di ujungnya. `baca_angka` membungkusnya dengan `loop` yang tidak punya akhir, karena satu-satunya jalan keluar adalah ketikan yang sah.',
      ),
      p(
        'Bagian barunya adalah `match`. Ingat dari sub-bab 2.6 bahwa `parse` mengembalikan `Result`, yang isinya `Ok` bila berhasil atau `Err` bila gagal. `match` memeriksa isi itu dan menjalankan cabang yang cocok. Cabang `Ok(angka) => return angka,` cocok bila berhasil, menaruh angkanya di `angka`, lalu keluar dari fungsi lewat `return`, sekaligus keluar dari `loop`. Cabang `Err(_) =>` cocok bila gagal, mencetak teguran, dan karena tidak ada `return` atau `break`, `loop` kembali ke awal. Tipe yang diminta dari `parse` tidak perlu ditulis, karena compiler menyimpulkannya dari tipe hasil fungsi, `u32`.',
      ),
      p(
        'Rust Book memakai bentuk yang sedikit berbeda, `Err(_) => continue`, dengan nilai `Ok` disimpan di variabel. Keduanya sama benarnya. Yang penting adalah gagasannya. Kegagalan bukan lagi alasan berhenti, melainkan cabang biasa yang bisa diputuskan sendiri apa yang harus dikerjakan. `match` dibahas lengkap di Bab 5 bersama enum, tipe di balik `Result`.',
      ),

      h2('4. Program lengkap'),
      p(
        'Dengan `rupiah` dan `baca_angka` siap, sisanya tinggal menyusun alur dari rencana di bagian 1. Ganti seluruh isi `src/main.rs` dengan program berikut.',
      ),
      code(
        'rust',
        `
        use std::io;

        const JUMLAH_MENU: usize = 3;
        const MENU: [(&str, u32); JUMLAH_MENU] = [
            ("Latte", 22_000),
            ("Kopi susu", 18_000),
            ("Croissant", 20_000),
        ];
        const DISKON_MEMBER_PERSEN: u32 = 5;

        fn main() {
            let mut jumlah = [0; JUMLAH_MENU];
            tampilkan_menu();
            loop {
                let nomor = baca_angka("Nomor menu, 0 untuk selesai:");
                if nomor == 0 {
                    break;
                }
                if nomor as usize > JUMLAH_MENU {
                    println!("Menu nomor {nomor} tidak ada");
                    continue;
                }
                let banyak = baca_angka("Berapa gelas?");
                jumlah[nomor as usize - 1] += banyak;
            }
            let member = baca_baris("Member? Ketik y atau n").trim() == "y";
            cetak_struk(jumlah, member);
        }

        fn tampilkan_menu() {
            for i in 0..JUMLAH_MENU {
                let (nama, harga) = MENU[i];
                println!("{}. {nama:<12}{:>12}", i + 1, rupiah(harga));
            }
        }

        fn baca_baris(pertanyaan: &str) -> String {
            println!("{pertanyaan}");
            let mut teks = String::new();
            io::stdin()
                .read_line(&mut teks)
                .expect("Gagal membaca ketikan");
            teks
        }

        fn baca_angka(pertanyaan: &str) -> u32 {
            loop {
                let teks = baca_baris(pertanyaan);
                match teks.trim().parse() {
                    Ok(angka) => return angka,
                    Err(_) => println!("Ketik angka saja, misalnya 2"),
                }
            }
        }

        fn cetak_struk(jumlah: [u32; JUMLAH_MENU], member: bool) {
            println!("{:-^32}", " KOPI PAGI ");
            let mut total = 0;
            for i in 0..JUMLAH_MENU {
                if jumlah[i] == 0 {
                    continue;
                }
                let (nama, harga) = MENU[i];
                let subtotal = harga * jumlah[i];
                total += subtotal;
                println!("{nama:<12}{:>4}{:>16}", jumlah[i], rupiah(subtotal));
            }
            let diskon = if member {
                total * DISKON_MEMBER_PERSEN / 100
            } else {
                0
            };
            println!("{:-<32}", "");
            println!("{:<16}{:>16}", "Total", rupiah(total));
            println!("{:<16}{:>16}", "Diskon member", rupiah(diskon));
            println!("{:<16}{:>16}", "Bayar", rupiah(total - diskon));
        }

        fn rupiah(angka: u32) -> String {
            if angka < 1000 {
                return format!("Rp{angka}");
            }
            let mut kelompok = format!("{:03}", angka % 1000);
            let mut sisa = angka / 1000;
            while sisa >= 1000 {
                kelompok = format!("{:03}.{kelompok}", sisa % 1000);
                sisa /= 1000;
            }
            format!("Rp{sisa}.{kelompok}")
        }
        `,
        { filename: 'src/main.rs' },
      ),
      p(
        'Jalankan, lalu layani pesanan dua Latte dan satu Croissant untuk member. Di tengah jalan, kasir salah mengetik nomor menu 4 dan menulis jumlah dengan huruf.',
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/kasir\`
        1. Latte           Rp22.000
        2. Kopi susu       Rp18.000
        3. Croissant       Rp20.000
        Nomor menu, 0 untuk selesai:
        1
        Berapa gelas?
        2
        Nomor menu, 0 untuk selesai:
        4
        Menu nomor 4 tidak ada
        Nomor menu, 0 untuk selesai:
        3
        Berapa gelas?
        satu
        Ketik angka saja, misalnya 2
        Berapa gelas?
        1
        Nomor menu, 0 untuk selesai:
        0
        Member? Ketik y atau n
        y
        ---------- KOPI PAGI -----------
        Latte          2        Rp44.000
        Croissant      1        Rp20.000
        --------------------------------
        Total                   Rp64.000
        Diskon member            Rp3.200
        Bayar                   Rp60.800
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Angka di struk sama dengan pesanan member yang menemani jalur ini sejak sub-bab 1.1, total 64.000, diskon 3.200, bayar 60.800, kali ini dengan titik ribuan dan tanpa satu pun ketikan yang menghentikan program. Sekarang baca programnya dari atas.',
      ),
      p(
        'Menu disimpan sebagai konstanta berisi array tuple, dengan panjang yang juga konstanta, `JUMLAH_MENU`. Tipe `[(&str, u32); JUMLAH_MENU]` dibaca "array berisi tuple nama dan harga, sebanyak `JUMLAH_MENU`". Konstanta ini dipakai di setiap tempat yang bergantung pada banyaknya menu, yaitu tipe `MENU`, array `jumlah`, pemeriksaan nomor, batas kedua perulangan `for`, dan tipe parameter `cetak_struk`. Menambah menu cukup mengubah satu angka dan satu baris daftar.',
      ),
      p(
        'Di `main`, `jumlah` adalah array penghitung yang dimulai dari nol, satu untuk setiap menu. `loop` meminta nomor menu terus-menerus. Nomor 0 menghentikan perulangan dengan `break`. Nomor di atas `JUMLAH_MENU` ditolak dengan pesan, lalu `continue` kembali ke pertanyaan nomor tanpa menanyakan jumlah. Nomor yang sah dikurangi satu untuk menjadi index, karena kasir menghitung dari 1 sedangkan array dari 0, dan diubah ke `usize` karena index array selalu `usize`. Jumlah gelas ditambahkan dengan `+=`, sehingga memesan Latte dua kali di urutan berbeda tetap terhitung di baris yang sama.',
      ),
      p(
        '`cetak_struk` menelusuri semua menu dengan `for` dan melewati menu yang tidak dipesan dengan `continue`, seperti hari libur di sub-bab 3.4. Diskon dihitung dengan `if` yang menghasilkan nilai, pengganti trik `member as u32` dari sub-bab 2.6. `rustfmt` menulisnya bersusun karena barisnya panjang, tetapi isinya sama dengan bentuk satu baris di sub-bab 3.3.',
      ),
      table(
        ['Bagian program', 'Yang dipakai', 'Dipelajari di'],
        [
          ['`MENU` dan `JUMLAH_MENU`', 'Konstanta, array, tuple', 'Sub-bab 2.4 dan 2.5'],
          ['`baca_baris`', '`read_line`, `String` sebagai hasil fungsi', 'Sub-bab 2.6 dan 3.1'],
          ['`baca_angka`', '`loop`, `match`, `return`', 'Sub-bab 3.4, bagian 3 di atas'],
          ['Perulangan pesanan', '`loop`, `break`, `continue`, `as usize`', 'Sub-bab 2.2 dan 3.4'],
          [
            '`cetak_struk`',
            '`for`, `continue`, `if` yang menghasilkan nilai',
            'Sub-bab 3.3 dan 3.4',
          ],
          ['`rupiah`', '`if` dengan `return`, `while`, `format!`', 'Sub-bab 2.5, 3.3, dan 3.4'],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Jalankan program yang sama untuk pelanggan bukan member yang memesan tiga kopi susu, lalu satu Latte. Tebak dulu dua hal, urutan baris di struk dan bentuk baris diskon.',
      ),
      code(
        'text',
        `
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.01s
             Running \`target/debug/kasir\`
        1. Latte           Rp22.000
        2. Kopi susu       Rp18.000
        3. Croissant       Rp20.000
        Nomor menu, 0 untuk selesai:
        2
        Berapa gelas?
        3
        Nomor menu, 0 untuk selesai:
        1
        Berapa gelas?
        1
        Nomor menu, 0 untuk selesai:
        0
        Member? Ketik y atau n
        n
        ---------- KOPI PAGI -----------
        Latte          1        Rp22.000
        Kopi susu      3        Rp54.000
        --------------------------------
        Total                   Rp76.000
        Diskon member                Rp0
        Bayar                   Rp76.000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Latte tercetak di atas kopi susu, walaupun dipesan belakangan, karena struk mengikuti urutan menu, bukan urutan pesanan. Diskonnya `Rp0`, jalur angka di bawah seribu di fungsi `rupiah`. Croissant tidak muncul sama sekali karena jumlahnya nol. Sebagai latihan lanjutan, tambahkan menu keempat, Teh tarik seharga 15.000. Ubah `JUMLAH_MENU` menjadi 4 dan tambahkan satu baris ke `MENU`. Bila kamu hanya mengubah angkanya, compiler menolak dengan `E0308` dan label expected an array with a size of 4, found one with a size of 3, karena daftar berisi tiga tuple tidak cocok dengan tipe yang meminta empat.',
      ),

      h2('Rangkuman'),
      ul(
        'Tulis rencana program dengan kalimat biasa sebelum menulis kode. Setiap baris rencana menjadi satu fungsi atau satu bagian `main`.',
        'Fungsi `rupiah` menyusun titik ribuan dari kanan dengan `while`, `{:03}`, dan `format!`, dan diuji dengan angka yang mewakili setiap jalurnya.',
        '`baca_angka` memakai `loop` dan `match` atas hasil `parse`. Cabang `Ok` keluar dengan `return`, cabang `Err` memberi teguran lalu bertanya lagi.',
        'Nomor yang diketik kasir diubah menjadi index dengan dikurangi satu dan `as usize`, setelah diperiksa tidak melebihi jumlah menu.',
        'Konstanta untuk jumlah menu dipakai di semua tempat yang bergantung padanya, sehingga menambah menu cukup mengubah dua baris.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Di hari pertama dipakai, kasir baru salah memahami pertanyaan Berapa gelas dan mengetik 200000, mengira yang ditanya adalah harga. Program menerimanya, karena 200000 adalah angka yang sah.',
      ),
      code(
        'text',
        `
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/kasir\`
        1. Latte           Rp22.000
        2. Kopi susu       Rp18.000
        3. Croissant       Rp20.000
        Nomor menu, 0 untuk selesai:
        1
        Berapa gelas?
        200000
        Nomor menu, 0 untuk selesai:
        0
        Member? Ketik y atau n
        n
        ---------- KOPI PAGI -----------

        thread 'main' (165) panicked at src/main.rs:64:24:
        attempt to multiply with overflow
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Program menerima pesanan, menanyakan status member, mulai mencetak kepala struk, lalu berhenti dengan panic overflow dari sub-bab 2.2. Lokasinya baris 64, `harga * jumlah[i]` di `cetak_struk`. 22.000 kali 200.000 adalah 4,4 miliar, melewati batas `u32`. Seluruh pesanan hilang, dan kesalahannya baru ketahuan di langkah paling akhir, jauh dari tempat ketikan yang salah dimasukkan.',
      ),
      p(
        '`baca_angka` hanya menjamin ketikannya angka, bukan angka yang masuk akal. Untuk program kasir, menolak jumlah yang tidak wajar di tempat ketikan masuk jauh lebih baik daripada menunggu hitungan gagal. Dimas menambahkan konstanta batas dan satu pemeriksaan di perulangan pesanan.',
      ),
      code(
        'rust',
        `
        use std::io;

        const JUMLAH_MENU: usize = 3;
        const MENU: [(&str, u32); JUMLAH_MENU] = [
            ("Latte", 22_000),
            ("Kopi susu", 18_000),
            ("Croissant", 20_000),
        ];
        const DISKON_MEMBER_PERSEN: u32 = 5;
        const MAKS_GELAS: u32 = 50;

        fn main() {
            let mut jumlah = [0; JUMLAH_MENU];
            tampilkan_menu();
            loop {
                let nomor = baca_angka("Nomor menu, 0 untuk selesai:");
                if nomor == 0 {
                    break;
                }
                if nomor as usize > JUMLAH_MENU {
                    println!("Menu nomor {nomor} tidak ada");
                    continue;
                }
                let banyak = baca_angka("Berapa gelas?");
                if banyak > MAKS_GELAS {
                    println!("Maksimal {MAKS_GELAS} gelas per pesanan");
                    continue;
                }
                jumlah[nomor as usize - 1] += banyak;
            }
            let member = baca_baris("Member? Ketik y atau n").trim() == "y";
            cetak_struk(jumlah, member);
        }

        fn tampilkan_menu() {
            for i in 0..JUMLAH_MENU {
                let (nama, harga) = MENU[i];
                println!("{}. {nama:<12}{:>12}", i + 1, rupiah(harga));
            }
        }

        fn baca_baris(pertanyaan: &str) -> String {
            println!("{pertanyaan}");
            let mut teks = String::new();
            io::stdin()
                .read_line(&mut teks)
                .expect("Gagal membaca ketikan");
            teks
        }

        fn baca_angka(pertanyaan: &str) -> u32 {
            loop {
                let teks = baca_baris(pertanyaan);
                match teks.trim().parse() {
                    Ok(angka) => return angka,
                    Err(_) => println!("Ketik angka saja, misalnya 2"),
                }
            }
        }

        fn cetak_struk(jumlah: [u32; JUMLAH_MENU], member: bool) {
            println!("{:-^32}", " KOPI PAGI ");
            let mut total = 0;
            for i in 0..JUMLAH_MENU {
                if jumlah[i] == 0 {
                    continue;
                }
                let (nama, harga) = MENU[i];
                let subtotal = harga * jumlah[i];
                total += subtotal;
                println!("{nama:<12}{:>4}{:>16}", jumlah[i], rupiah(subtotal));
            }
            let diskon = if member {
                total * DISKON_MEMBER_PERSEN / 100
            } else {
                0
            };
            println!("{:-<32}", "");
            println!("{:<16}{:>16}", "Total", rupiah(total));
            println!("{:<16}{:>16}", "Diskon member", rupiah(diskon));
            println!("{:<16}{:>16}", "Bayar", rupiah(total - diskon));
        }

        fn rupiah(angka: u32) -> String {
            if angka < 1000 {
                return format!("Rp{angka}");
            }
            let mut kelompok = format!("{:03}", angka % 1000);
            let mut sisa = angka / 1000;
            while sisa >= 1000 {
                kelompok = format!("{:03}.{kelompok}", sisa % 1000);
                sisa /= 1000;
            }
            format!("Rp{sisa}.{kelompok}")
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/kasir\`
        1. Latte           Rp22.000
        2. Kopi susu       Rp18.000
        3. Croissant       Rp20.000
        Nomor menu, 0 untuk selesai:
        1
        Berapa gelas?
        200000
        Maksimal 50 gelas per pesanan
        Nomor menu, 0 untuk selesai:
        1
        Berapa gelas?
        2
        Nomor menu, 0 untuk selesai:
        0
        Member? Ketik y atau n
        n
        ---------- KOPI PAGI -----------
        Latte          2        Rp44.000
        --------------------------------
        Total                   Rp44.000
        Diskon member                Rp0
        Bayar                   Rp44.000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini ketikan 200000 langsung ditolak di tempat ia masuk, dan kasir bisa mengulang tanpa kehilangan pesanan lain. Batas 50 adalah keputusan bisnis Bu Rina, bukan aturan Rust, dan karena disimpan sebagai konstanta, mengubahnya cukup di satu tempat. Pelajaran umumnya, memeriksa bentuk ketikan saja belum cukup. Periksa juga apakah nilainya masuk akal, sedekat mungkin dengan tempat nilai itu masuk ke program.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama hampir pasti dialami saat menulis perulangan pesanan, yaitu memakai nomor dari `baca_angka` langsung sebagai index.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut jumlah = [0; 3];
            let nomor: u32 = 2;
            jumlah[nomor - 1] += 1;
            println!("{jumlah:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0277]: the type \`[{integer}]\` cannot be indexed by \`u32\`
         --> src/main.rs:4:12
          |
        4 |     jumlah[nomor - 1] += 1;
          |            ^^^^^^^^^ slice indices are of type \`usize\` or ranges of \`usize\`
          |
          = help: the trait \`SliceIndex<[{integer}]>\` is not implemented for \`u32\`
        help: \`usize\` implements trait \`SliceIndex<T>\`
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/slice/index.rs:179:0
          |
          = note: \`SliceIndex<[T]>\`
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/bstr/traits.rs:201:0
          |
          = note: \`SliceIndex<ByteStr>\`
          = note: required for \`[{integer}]\` to implement \`Index<u32>\`

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Cukup baca judul dan label tanda topi. Array tidak bisa diberi index bertipe `u32`, karena index harus `usize`. Baris-baris sesudahnya membicarakan trait, konsep Rust Menengah, dan boleh dilewati. Perbaikannya `jumlah[nomor as usize - 1]`. Membandingkan `nomor` dengan `JUMLAH_MENU` juga menghasilkan error serupa, `expected` `u32`, `found` `usize`, dan `help` di sana menyarankan `try_into().unwrap()`. Saran itu benar tetapi berlebihan untuk nomor menu yang kecil. `nomor as usize` lebih sederhana.',
      ),
      p(
        'Error kedua muncul bila `baca_baris` ditulis untuk mengembalikan teks yang sudah di-`trim`, supaya pemanggil tidak perlu melakukannya.',
      ),
      code(
        'rust',
        `
        use std::io;

        fn main() {
            let jawaban = baca_baris("Member? Ketik y atau n");
            println!("Jawaban: {jawaban}");
        }

        fn baca_baris(pertanyaan: &str) -> &str {
            println!("{pertanyaan}");
            let mut teks = String::new();
            io::stdin()
                .read_line(&mut teks)
                .expect("Gagal membaca ketikan");
            teks.trim()
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0515]: cannot return value referencing local variable \`teks\`
          --> src/main.rs:14:5
           |
        14 |     teks.trim()
           |     ----^^^^^^^
           |     |
           |     returns a value referencing data owned by the current function
           |     \`teks\` is borrowed here

        For more information about this error, try \`rustc --explain E0515\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ini error pertama di jalur ini yang berhubungan dengan ownership. `trim` tidak membuat teks baru. Hasilnya adalah `&str` yang menunjuk ke bagian dalam `teks`. Padahal `teks` adalah `String` milik `baca_baris`, dan ikut lenyap saat fungsi selesai, sama seperti variabel lokal di sub-bab 3.1. Bila Rust mengizinkannya, pemanggil akan memegang petunjuk ke data yang sudah tidak ada. Label tanda minus menjelaskannya dengan kata yang akan sering kamu temui, data owned by the current function, data milik fungsi ini. Untuk sekarang, kembalikan `String` utuh dan `trim` di sisi pemanggil, seperti program di bagian 4. Bab 4 menjelaskan aturan di balik error ini secara tuntas.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`cannot be indexed by` `u32`',
            'Nomor bertipe `u32` dipakai langsung sebagai index',
            '`jumlah[nomor as usize - 1]`',
          ],
          [
            '`expected` `u32`, `found` `usize` di perbandingan',
            '`nomor` dibandingkan dengan konstanta bertipe `usize`',
            '`nomor as usize > JUMLAH_MENU`',
          ],
          [
            '`cannot return value referencing local variable` `teks`',
            'Fungsi mengembalikan `&str` yang menunjuk ke `String` miliknya sendiri',
            'Kembalikan `String`, lalu `trim` di pemanggil',
          ],
          [
            '`non-exhaustive patterns:` `Err(_)` `not covered`',
            '`match` hanya punya cabang `Ok`',
            'Tambahkan cabang `Err(_) => ...` untuk menangani kegagalan',
          ],
          [
            '`attempt to multiply with overflow` saat mencetak struk',
            'Jumlah yang tidak masuk akal diterima tanpa batas',
            'Periksa batas wajar saat ketikan masuk, misalnya `MAKS_GELAS`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Langsung menulis program panjang dari baris pertama',
            'Alurnya sudah jelas di kepala',
            'Tanpa rencana, sulit memutuskan apa yang jadi fungsi, dan bug sulit ditemukan',
          ],
          [
            'Menguji fungsi `rupiah` hanya dengan angka bulat seperti 64000',
            'Angka itu memang yang paling sering muncul',
            'Angka seperti 64050 dan 999 menguji jalur lain, dan di sanalah bug biasanya bersembunyi',
          ],
          [
            'Menganggap ketikan yang lolos `parse` pasti benar',
            'Program sudah menolak huruf',
            'Angka yang sah bisa tetap tidak masuk akal, seperti 200000 gelas',
          ],
          [
            'Lupa mengurangi satu saat mengubah nomor menu menjadi index',
            'Kasir mengetik 1 untuk menu pertama',
            'Index pertama adalah 0, sehingga menu tercatat bergeser satu, dan menu terakhir menyebabkan panic',
          ],
        ],
      ),
      p(
        'Kesalahan keempat memperlihatkan kenapa terjemahan antara cara manusia menghitung dan cara array menghitung sebaiknya dilakukan di satu tempat saja. Di program ini, satu-satunya tempat adalah baris `jumlah[nomor as usize - 1] += banyak;`. Bila suatu saat ada bagian lain yang juga mengubah nomor menjadi index, jadikan fungsi.',
      ),
      callout(
        'info',
        'Program ini akan terus tumbuh',
        'Bab 4 mengajarkan aturan ownership di balik error `E0515`. Bab 5 mengganti tuple menu dengan struct yang bagian-bagiannya bernama dan menjelaskan `match` secara tuntas. Rust Menengah menambahkan daftar pesanan yang bisa bertambah tanpa batas jumlah menu. Simpan program ini, karena kamu akan memperbaikinya lagi.',
      ),

      references(
        {
          label: 'Programming a Guessing Game',
          href: 'https://doc.rust-lang.org/stable/book/ch02-00-guessing-game-tutorial.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Handling Invalid Input, match atas Result untuk bertanya ulang',
        },
        {
          label: 'Control Flow',
          href: 'https://doc.rust-lang.org/stable/book/ch03-05-control-flow.html',
          source: 'The Rust Programming Language',
        },
        {
          label: 'Macro format',
          href: 'https://doc.rust-lang.org/std/macro.format.html',
          source: 'The Rust Standard Library',
          note: 'Membuat String dari format string, dipakai fungsi rupiah',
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
