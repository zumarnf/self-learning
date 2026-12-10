import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Menengah — Chapter 6, five lessons on closures, iterators, and a command line project.
 *
 * Closures and how they capture their environment, iterators with their adapters and consuming
 * methods, then a small grep-like program that searches the kasir's notes file, built in two parts
 * and finally rewritten with iterators. The chapter follows chapters 12 and 13 of The Rust
 * Programming Language, and keeps the promise of Rust Menengah 4.4 to sort f64 with a closure.
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh. Two shell forms the Book uses,
 * `IGNORE_CASE=1 cargo run` and `cargo run > hasil.txt`, are handled by the runner the way a shell
 * handles them, proven by cases in alat/uji-runner.py. No crate is downloaded.
 */
export const lessons: LessonDraft[] = [
  written(
    'closure',
    'Closure',
    17,
    'Fungsi tanpa nama yang disimpan di variabel dan bisa memakai nilai di sekitarnya, bedanya dengan fn, tipe parameter yang ditetapkan pada pemanggilan pertama, tiga cara closure menangkap nilai beserta move, closure sebagai argumen untuk unwrap_or_else, sort_by_key, dan sort_by, serta trait FnOnce, FnMut, dan Fn.',
    [
      p(
        'Kopi Pagi sedang promo, semua menu diskon 15 persen. Dimas ingin satu fungsi kecil `potong` yang menerima harga dan mengembalikan harga sesudah diskon. Angka 15 sudah tersimpan di variabel `diskon_persen` di `main`, dan Dimas ingin fungsi itu memakainya langsung, tanpa harus mengirimnya sebagai parameter setiap kali. Fungsi biasa tidak bisa melakukannya. Closure bisa.',
      ),
      p(
        'Rust Book menyebut closure sebagai fungsi tanpa nama yang bisa disimpan di variabel atau dikirim sebagai argumen ke fungsi lain, dan berbeda dari fungsi, closure bisa memakai nilai dari scope tempat ia dibuat. Sub-bab 4.4 juga meninggalkan janji mengurutkan `f64`, yang ditepati di sini.',
      ),

      terms(
        {
          term: 'closure',
          meaning:
            'Fungsi tanpa nama yang ditulis dengan parameter di antara dua garis tegak lalu isinya, seperti `|harga| harga * 10 / 100`. Closure bisa disimpan di variabel, dipanggil seperti fungsi, dan dikirim ke fungsi lain.',
        },
        {
          term: 'menangkap nilai (capture)',
          meaning:
            'Kemampuan closure memakai variabel dari scope tempat ia dibuat, misalnya `diskon_persen` di `main`. Rust Book menyebut tiga caranya, meminjam immutable, meminjam mutable, dan mengambil ownership, sama seperti tiga cara fungsi menerima parameter.',
        },
        {
          term: '`move`',
          meaning:
            'Kata kunci di depan closure yang memaksanya mengambil ownership semua nilai yang dipakainya, walaupun isinya hanya membaca. Rust Book menyebut gunanya terutama saat closure dikirim ke thread baru, yang dibahas di Rust Mahir.',
        },
        {
          term: '`FnOnce`, `FnMut`, dan `Fn`',
          meaning:
            'Tiga trait yang otomatis dimiliki closure sesuai apa yang dilakukannya pada nilai tangkapannya. `FnOnce` untuk closure yang mungkin hanya bisa dipanggil sekali, `FnMut` untuk yang mengubah nilai tangkapannya, `Fn` untuk yang hanya membaca. Fungsi yang menerima closure menuliskan salah satunya sebagai trait bound.',
        },
      ),

      h2('1. Fungsi biasa tidak bisa menangkap nilai'),
      code(
        'text',
        `
        $ cargo new promo
            Creating binary (application) \`promo\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd promo
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p('Dimas mencoba fungsi biasa yang ditulis di dalam `main`, tepat di bawah variabelnya.'),
      code(
        'rust',
        `
        fn main() {
            let diskon_persen = 15;
            fn potong(harga: u32) -> u32 {
                harga - harga * diskon_persen / 100
            }
            println!("Latte setelah diskon {}", potong(22_000));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling promo v0.1.0 (/home/dimas/belajar-rust/promo)
        error[E0434]: can't capture dynamic environment in a fn item
         --> src/main.rs:4:25
          |
        4 |         harga - harga * diskon_persen / 100
          |                         ^^^^^^^^^^^^^
          |
          = help: use the \`|| { ... }\` closure form instead

        warning: unused variable: \`diskon_persen\`
         --> src/main.rs:2:9
          |
        2 |     let diskon_persen = 15;
          |         ^^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: \`_diskon_persen\`
          |
          = note: \`#[warn(unused_variables)]\` (part of \`#[warn(unused)]\`) on by default

        For more information about this error, try \`rustc --explain E0434\`.
        warning: \`promo\` (bin "promo") generated 1 warning
        error: could not compile \`promo\` (bin "promo") due to 1 previous error; 1 warning emitted
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0434`, fungsi `fn` tidak bisa menangkap lingkungan yang dinamis. Fungsi biasa hanya melihat parameternya dan item seperti konstanta, tidak pernah variabel lokal milik fungsi lain, walaupun ditulis di dalamnya. Warning di bawahnya, `diskon_persen` tidak dipakai, menegaskan hal yang sama. Baris `help` sudah menyebut jawabannya, bentuk closure dengan dua garis tegak.',
      ),
      code(
        'rust',
        `
        fn main() {
            let diskon_persen = 15;
            let potong = |harga: u32| harga - harga * diskon_persen / 100;
            println!("Latte setelah diskon {}", potong(22_000));
            println!("Brownies setelah diskon {}", potong(24_000));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling promo v0.1.0 (/home/dimas/belajar-rust/promo)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/promo\`
        Latte setelah diskon 18700
        Brownies setelah diskon 20400
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Bacalah closure itu seperti fungsi. `|harga: u32|` adalah daftar parameternya, di antara dua garis tegak menggantikan kurung biasa. Sesudahnya adalah isinya, satu ekspresi yang hasilnya dikembalikan. Closure ini disimpan di variabel `potong` dan dipanggil dengan kurung, `potong(22_000)`, persis seperti fungsi. Bedanya, ia memakai `diskon_persen` dari `main` tanpa parameter tambahan.',
      ),
      table(
        ['Bentuk', 'Contoh'],
        [
          ['Fungsi biasa', '`fn potong(harga: u32) -> u32 { harga * 85 / 100 }`'],
          ['Closure dengan tipe lengkap', '`|harga: u32| -> u32 { harga * 85 / 100 }`'],
          ['Closure tanpa tipe hasil', '`|harga: u32| harga * 85 / 100`'],
          ['Closure tanpa tipe sama sekali', '`|harga| harga * 85 / 100`'],
        ],
      ),
      p(
        'Rust Book menjelaskan kenapa closure boleh tanpa tipe. Tipe di signature fungsi adalah janji kepada siapa pun yang memanggilnya, sehingga harus tertulis. Closure biasanya pendek dan hanya dipakai di tempat ia dibuat, jadi compiler menyimpulkan tipenya sendiri, seperti tipe variabel.',
      ),

      h2('2. Tipe dikunci pada pemanggilan pertama'),
      p(
        'Menyimpulkan bukan berarti closure menerima tipe apa saja. Coba closure yang mengembalikan parameternya apa adanya, dipanggil dengan teks lalu dengan angka.',
      ),
      code(
        'rust',
        `
        fn main() {
            let ulang = |teks| teks;
            let menu = ulang(String::from("Latte"));
            let harga = ulang(22_000);
            println!("{menu} {harga}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling promo v0.1.0 (/home/dimas/belajar-rust/promo)
        error[E0308]: mismatched types
         --> src/main.rs:4:23
          |
        4 |     let harga = ulang(22_000);
          |                 ----- ^^^^^^ expected \`String\`, found integer
          |                 |
          |                 arguments to this function are incorrect
          |
        note: expected because the closure was earlier called with an argument of type \`String\`
         --> src/main.rs:3:22
          |
        3 |     let menu = ulang(String::from("Latte"));
          |                ----- ^^^^^^^^^^^^^^^^^^^^^ expected because this argument is of type \`String\`
          |                |
          |                in this closure call
        note: closure parameter defined here
         --> src/main.rs:2:18
          |
        2 |     let ulang = |teks| teks;
          |                  ^^^^
        help: try using a conversion method
          |
        4 |     let harga = ulang(22_000.to_string());
          |                             ++++++++++++

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`promo\` (bin "promo") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pemanggilan pertama dengan `String` menetapkan tipe parameter `teks` menjadi `String`. Baris `note` menunjuk tempat itu dengan jelas. Pemanggilan kedua dengan angka ditolak `E0308`. Rust Book memakai contoh yang sama untuk menunjukkan bahwa tipe closure dikunci sekali, lalu tetap. Saran `help` untuk mengubah angka menjadi teks secara sintaks benar, tetapi jelas bukan maksudnya. Bila butuh dua tipe, yang dibutuhkan adalah fungsi generic dari sub-bab 4.1.',
      ),

      h2('3. Tiga cara menangkap nilai'),
      p(
        'Rust Book menjelaskan bahwa closure memilih sendiri cara menangkap setiap nilai, berdasarkan apa yang dilakukan isinya. Program berikut memperlihatkan dua cara pertama.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut pesanan = vec![String::from("Latte")];
            println!("Sebelum closure dibuat {pesanan:?}");

            let lihat = || println!("Isi pesanan {pesanan:?}");
            lihat();
            println!("Sesudah dipanggil {pesanan:?}");

            let mut tambah = || pesanan.push(String::from("Brownies"));
            tambah();
            println!("Sesudah ditambah {pesanan:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling promo v0.1.0 (/home/dimas/belajar-rust/promo)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/promo\`
        Sebelum closure dibuat ["Latte"]
        Isi pesanan ["Latte"]
        Sesudah dipanggil ["Latte"]
        Sesudah ditambah ["Latte", "Brownies"]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Closure `lihat` hanya membaca `pesanan`, jadi ia meminjam immutable. Selama itu, `pesanan` tetap boleh dicetak dari luar, karena banyak pinjaman immutable boleh bersamaan, aturan dari sub-bab 4.3 Rust Dasar. Closure `tambah` memanggil `push`, jadi ia meminjam mutable, dan karena itu variabelnya harus ditulis `let mut tambah`. Selama pinjaman mutable itu masih dipakai, `pesanan` tidak boleh disentuh dari luar. Sesudah `tambah()` dipanggil terakhir kali, pinjamannya selesai, dan `println!` berikutnya diizinkan.',
      ),
      p(
        'Cara ketiga adalah mengambil ownership. Closure melakukannya sendiri bila isinya memindahkan nilai, dan kata kunci `move` memaksanya walaupun isinya hanya membaca.',
      ),
      code(
        'rust',
        `
        fn main() {
            let pesanan = vec![String::from("Latte"), String::from("Brownies")];
            let cetak = move || println!("Struk {pesanan:?}");
            cetak();
            println!("Jumlah baris {}", pesanan.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling promo v0.1.0 (/home/dimas/belajar-rust/promo)
        error[E0382]: borrow of moved value: \`pesanan\`
         --> src/main.rs:5:33
          |
        2 |     let pesanan = vec![String::from("Latte"), String::from("Brownies")];
          |         ------- move occurs because \`pesanan\` has type \`Vec<String>\`, which does not implement the \`Copy\` trait
        3 |     let cetak = move || println!("Struk {pesanan:?}");
          |                 -------                  ------- variable moved due to use in closure
          |                 |
          |                 value moved into closure here
        4 |     cetak();
        5 |     println!("Jumlah baris {}", pesanan.len());
          |                                 ^^^^^^^ value borrowed here after move
          |
        help: consider cloning the value before moving it into the closure
          |
        3 ~     let value = pesanan.clone();
        4 ~     let cetak = move || println!("Struk {value:?}");
          |

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`promo\` (bin "promo") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0382` yang sudah kamu kenal dari Bab 4 Rust Dasar. Pesannya menunjuk tiga tempat, closure tempat nilai dipindahkan, pemakaian `pesanan` di dalamnya, dan pemakaian di luar sesudahnya. Dengan `move`, `pesanan` kini milik closure `cetak`, dan `main` tidak lagi memilikinya. Kapan `move` dibutuhkan? Rust Book menyebut kasus utamanya, mengirim closure ke thread lain, yang dibahas di Rust Mahir. Untuk program satu thread, biarkan closure memilih sendiri.',
      ),

      h2('4. Closure sebagai argumen'),
      p(
        'Kekuatan closure yang sebenarnya muncul saat ia dikirim ke method standard library. Tiga method berikut sering dipakai di kasir. `unwrap_or_else` milik `Option` mengambil isi `Some`, atau menjalankan closure untuk mendapatkan nilai pengganti saat isinya `None`. `sort_by_key` mengurutkan slice dengan kunci yang dihitung closure untuk setiap elemen.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        struct Menu {
            nama: String,
            harga: u32,
        }

        fn menu_termurah(daftar: &[Menu]) -> String {
            let mut termurah = &daftar[0];
            for menu in daftar {
                if menu.harga < termurah.harga {
                    termurah = menu;
                }
            }
            termurah.nama.clone()
        }

        fn main() {
            let mut daftar = vec![
                Menu {
                    nama: String::from("Latte"),
                    harga: 22_000,
                },
                Menu {
                    nama: String::from("Americano"),
                    harga: 15_000,
                },
                Menu {
                    nama: String::from("Kopi susu"),
                    harga: 18_000,
                },
            ];

            let pilihan_dimas: Option<String> = Some(String::from("Latte"));
            let pilihan_tamu: Option<String> = None;
            println!(
                "Dimas minum {}",
                pilihan_dimas.unwrap_or_else(|| menu_termurah(&daftar))
            );
            println!(
                "Tamu minum {}",
                pilihan_tamu.unwrap_or_else(|| menu_termurah(&daftar))
            );

            daftar.sort_by_key(|menu| menu.harga);
            println!("{daftar:#?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling promo v0.1.0 (/home/dimas/belajar-rust/promo)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.15s
             Running \`target/debug/promo\`
        Dimas minum Latte
        Tamu minum Americano
        [
            Menu {
                nama: "Americano",
                harga: 15000,
            },
            Menu {
                nama: "Kopi susu",
                harga: 18000,
            },
            Menu {
                nama: "Latte",
                harga: 22000,
            },
        ]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dimas punya pilihan, jadi closure di `unwrap_or_else` tidak pernah dijalankan dan menu termurah tidak dihitung sama sekali. Tamu tanpa pilihan mendapat menu termurah, Americano. Inilah bedanya dengan `unwrap_or` yang menerima nilai jadi, karena nilai itu dihitung lebih dulu walaupun akhirnya tidak dipakai. Rust Book memakai pola yang sama untuk hadiah kaos dengan warna yang stoknya paling banyak.',
      ),
      p(
        '`sort_by_key(|menu| menu.harga)` menyuruh `sort_by_key` memakai harga sebagai kunci urutan. Ingat kejutan di sub-bab 4.4, `PartialOrd` hasil derive membandingkan nama lebih dulu. Dengan closure, kamu menyebut terang-terangan field mana yang menentukan urutan.',
      ),
      p(
        'Sekarang janji dari sub-bab 4.4. `sort` menolak `f64` karena NaN, tetapi `sort_by` menerima closure yang membandingkan dua elemen dan mengembalikan urutannya. Dokumentasi `f64` punya method `total_cmp` yang selalu menghasilkan urutan, termasuk untuk NaN.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut suhu = vec![93.0, 90.5, 91.2];
            suhu.sort_by(|a, b| a.total_cmp(b));
            println!("{suhu:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling promo v0.1.0 (/home/dimas/belajar-rust/promo)
        error[E0599]: no method named \`total_cmp\` found for reference \`&{float}\` in the current scope
         --> src/main.rs:3:27
          |
        3 |     suhu.sort_by(|a, b| a.total_cmp(b));
          |                           ^^^^^^^^^
          |
        help: there is a method \`partial_cmp\` with a similar name
          |
        3 -     suhu.sort_by(|a, b| a.total_cmp(b));
        3 +     suhu.sort_by(|a, b| a.partial_cmp(b));
          |

        For more information about this error, try \`rustc --explain E0599\`.
        error: could not compile \`promo\` (bin "promo") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0599`, method `total_cmp` tidak ditemukan untuk `&{float}`. Tulisan `{float}` berarti compiler baru tahu bahwa isinya angka pecahan, tetapi belum memutuskan `f32` atau `f64`, dan method tidak bisa dicari pada tipe yang belum pasti. Saran `help` menyarankan `partial_cmp`. Saran itu menyesatkan, karena `partial_cmp` mengembalikan `Option`, yang menghasilkan error lain lalu saran memakai `expect` yang akan panic saat bertemu NaN. Perbaikan yang benar adalah menyebut tipenya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut suhu: Vec<f64> = vec![93.0, 90.5, 91.2];
            suhu.sort_by(|a, b| a.total_cmp(b));
            println!("Dari rendah {suhu:?}");
            suhu.sort_by(|a, b| b.total_cmp(a));
            println!("Dari tinggi {suhu:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling promo v0.1.0 (/home/dimas/belajar-rust/promo)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.14s
             Running \`target/debug/promo\`
        Dari rendah [90.5, 91.2, 93.0]
        Dari tinggi [93.0, 91.2, 90.5]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Closure `|a, b| a.total_cmp(b)` menerima dua elemen dan menyebut mana yang lebih dulu. Menukar urutannya menjadi `b.total_cmp(a)` membalik hasilnya, dari tinggi ke rendah. Pola ini berlaku untuk pengurutan apa pun yang tidak bisa dilakukan `sort` biasa.',
      ),

      h2('5. FnOnce, FnMut, dan Fn'),
      p(
        'Kenapa `unwrap_or_else` dan `sort_by_key` menerima closure yang berbeda jenis? Rust Book menjelaskannya lewat tiga trait yang dimiliki closure secara otomatis.',
      ),
      table(
        ['Trait', 'Closure yang memilikinya', 'Bisa dipanggil', 'Contoh method'],
        [
          [
            '`FnOnce`',
            'Semua closure. Bila isinya memindahkan nilai tangkapan keluar, hanya ini yang dimilikinya',
            'Paling sedikit sekali',
            '`unwrap_or_else`, yang memanggil closure paling banyak sekali',
          ],
          [
            '`FnMut`',
            'Closure yang tidak memindahkan nilai tangkapan keluar, tetapi mungkin mengubahnya',
            'Berkali-kali',
            '`sort_by_key`, yang memanggil closure untuk setiap elemen',
          ],
          [
            '`Fn`',
            'Closure yang tidak memindahkan dan tidak mengubah nilai tangkapan, atau tidak menangkap apa pun',
            'Berkali-kali, juga bersamaan',
            'Method yang mungkin memanggil closure dari beberapa tempat sekaligus',
          ],
        ],
      ),
      p(
        'Ketiganya bertingkat. Setiap closure yang `Fn` juga `FnMut`, dan setiap `FnMut` juga `FnOnce`. Method yang meminta `FnOnce` menerima closure apa pun, sedangkan method yang meminta `FnMut` menolak closure yang hanya bisa dipanggil sekali. Studi kasus di bawah memperlihatkan penolakan itu.',
      ),

      h2('Coba sendiri'),
      p(
        'Closure yang mengubah nilai tangkapannya tetap boleh dikirim ke `sort_by_key`, karena method itu meminta `FnMut`. Hitung berapa kali kunci diambil saat mengurutkan dua menu.',
      ),
      code(
        'rust',
        `
        struct Menu {
            nama: String,
            harga: u32,
        }

        fn main() {
            let mut daftar = vec![
                Menu {
                    nama: String::from("Latte"),
                    harga: 22_000,
                },
                Menu {
                    nama: String::from("Americano"),
                    harga: 15_000,
                },
            ];
            let mut perbandingan = 0;
            daftar.sort_by_key(|menu| {
                perbandingan += 1;
                menu.harga
            });
            println!(
                "Termurah {}, kunci diambil {perbandingan} kali",
                daftar[0].nama
            );
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling promo v0.1.0 (/home/dimas/belajar-rust/promo)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running \`target/debug/promo\`
        Termurah Americano, kunci diambil 2 kali
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Closure ini meminjam `perbandingan` secara mutable dan menambahnya setiap kali dipanggil. Untuk dua menu, kunci diambil dua kali. Angka ini menunjukkan bahwa `sort_by_key` memang memanggil closure berulang kali, alasan ia meminta `FnMut`.',
      ),

      h2('Rangkuman'),
      ul(
        'Closure ditulis dengan parameter di antara dua garis tegak, disimpan di variabel atau dikirim sebagai argumen, dan dipanggil seperti fungsi. Berbeda dari `fn`, closure bisa memakai variabel dari scope tempat ia dibuat.',
        'Tipe parameter closure boleh tidak ditulis, tetapi dikunci pada pemanggilan pertama. Pemanggilan dengan tipe lain ditolak `E0308`.',
        'Closure menangkap nilai dengan meminjam immutable, meminjam mutable, atau mengambil ownership, sesuai isinya. `move` memaksa cara ketiga.',
        '`unwrap_or_else`, `sort_by_key`, dan `sort_by` menerima closure. `sort_by` dengan `total_cmp` mengurutkan `Vec<f64>`, asalkan tipenya disebut.',
        '`FnOnce`, `FnMut`, dan `Fn` dimiliki closure secara otomatis sesuai isinya, dan method menuliskan salah satunya sebagai syarat.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas ingin mencatat setiap kali `sort_by_key` mengambil kunci, kali ini dengan menyimpan keterangan teks ke sebuah `Vec`, bukan sekadar angka.',
      ),
      code(
        'rust',
        `
        struct Menu {
            nama: String,
            harga: u32,
        }

        fn main() {
            let mut daftar = vec![
                Menu {
                    nama: String::from("Latte"),
                    harga: 22_000,
                },
                Menu {
                    nama: String::from("Americano"),
                    harga: 15_000,
                },
            ];
            let mut catatan = vec![];
            let keterangan = String::from("dibandingkan");
            daftar.sort_by_key(|menu| {
                catatan.push(keterangan);
                menu.harga
            });
            println!("{} {}", daftar[0].nama, catatan.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling promo v0.1.0 (/home/dimas/belajar-rust/promo)
        error[E0507]: cannot move out of \`keterangan\`, a captured variable in an \`FnMut\` closure
          --> src/main.rs:20:22
           |
        18 |     let keterangan = String::from("dibandingkan");
           |         ----------   ---------------------------- move occurs because \`keterangan\` has type \`String\`, which does not implement the \`Copy\` trait
           |         |
           |         captured outer variable
        19 |     daftar.sort_by_key(|menu| {
           |                        ------ captured by this \`FnMut\` closure
        20 |         catatan.push(keterangan);
           |                      ^^^^^^^^^^ \`keterangan\` is moved here
           |
        help: \`Fn\` and \`FnMut\` closures require captured values to be able to be consumed multiple times, but \`FnOnce\` closures may consume them only once
          --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/alloc/src/slice.rs:249:11
        help: consider cloning the value if the performance cost is acceptable
           |
        20 |         catatan.push(keterangan.clone());
           |                                ++++++++

        For more information about this error, try \`rustc --explain E0507\`.
        error: could not compile \`promo\` (bin "promo") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0507`, tidak bisa memindahkan `keterangan` keluar dari closure `FnMut`. `push` mengambil ownership argumennya, jadi panggilan pertama memindahkan `keterangan` ke dalam `catatan`. Pada panggilan kedua, `keterangan` sudah tidak ada. Closure seperti ini hanya bisa dipanggil sekali, sehingga ia hanya `FnOnce`, padahal `sort_by_key` memanggilnya berulang kali. Baris `help` pertama menjelaskan aturan itu, dan Rust Book memakai contoh yang hampir sama.',
      ),
      p(
        'Saran kedua, `keterangan.clone()`, memang menghilangkan error dengan membuat salinan baru setiap kali. Tetapi pertanyaan yang lebih baik adalah apa yang sebenarnya dibutuhkan. Dimas hanya ingin tahu berapa kali kunci diambil, dan untuk itu sebuah angka cukup, seperti di bagian Coba sendiri. Closure itu hanya meminjam mutable sebuah angka, tidak memindahkan apa pun, sehingga tetap `FnMut`.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`can't capture dynamic environment in a fn item`",
            'Fungsi `fn` memakai variabel lokal dari luar',
            'Pakai closure, atau kirim nilainya sebagai parameter',
          ],
          [
            '`expected because the closure was earlier called with an argument of type` `String`',
            'Closure tanpa tipe dipanggil dengan dua tipe berbeda',
            'Pakai satu tipe, atau fungsi generic',
          ],
          [
            '`borrow of moved value` sesudah closure `move`',
            'Closure mengambil ownership, lalu nilainya dipakai lagi di luar',
            'Hapus `move` bila tidak perlu, atau pakai nilai itu sebelum closure dibuat',
          ],
          [
            '`no method named` `total_cmp` `found for reference` `&{float}`',
            'Tipe angka pecahan belum dipastikan',
            'Sebut tipenya, misalnya `Vec<f64>`',
          ],
          [
            '`cannot move out of` `keterangan`, `a captured variable in an` `FnMut` `closure`',
            'Closure yang dipanggil berulang memindahkan nilai tangkapannya',
            'Ubah isi closure supaya hanya meminjam, atau pikirkan ulang data yang benar-benar dibutuhkan',
          ],
        ],
      ),
      p(
        'Hampir semua error closure adalah error ownership dan borrowing dari Bab 4 Rust Dasar dalam bentuk baru. Saat bingung, tanyakan apa yang dilakukan isi closure pada setiap nilai dari luar, membaca, mengubah, atau memindahkan.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Lupa `mut` pada variabel closure yang mengubah tangkapannya',
            'Closure-nya sendiri tidak terlihat berubah',
            'Memanggilnya mengubah keadaan, jadi variabelnya harus `mut`',
          ],
          [
            'Menulis `move` di setiap closure',
            'Terasa lebih aman',
            'Nilainya tidak bisa dipakai lagi di luar tanpa alasan',
          ],
          [
            'Menerapkan saran `help` tanpa memeriksanya',
            'Datang dari compiler',
            'Saran `partial_cmp` dan `clone` di sub-bab ini tidak menjawab masalah sebenarnya',
          ],
          [
            'Memakai `unwrap_or` dengan nilai yang mahal dihitung',
            'Lebih pendek dari closure',
            'Nilainya dihitung walaupun tidak dipakai. `unwrap_or_else` hanya menghitung bila perlu',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga patut diingat sepanjang jalur ini. Baris `help` adalah petunjuk, bukan perintah. Uji dulu apakah saran itu benar-benar memperbaiki maksudmu, bukan hanya membuat compiler diam.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Closure paling sering dipakai bersama iterator, misalnya `filter` yang menerima closure untuk memilih elemen. Sub-bab 6.2 membahas iterator dan method-method pengolahnya.',
      ),

      references(
        {
          label: 'Closures',
          href: 'https://doc.rust-lang.org/stable/book/ch13-01-closures.html',
          source: 'The Rust Programming Language',
          note: 'Menangkap nilai, inferensi tipe, move, dan tiga trait Fn',
        },
        {
          label: 'f64',
          href: 'https://doc.rust-lang.org/stable/std/primitive.f64.html',
          source: 'Rust Standard Library',
          note: 'Method total_cmp untuk urutan yang selalu ada',
        },
      ),
    ],
  ),
  written(
    'iterator',
    'Iterator dan Adaptor',
    15,
    'Iterator sebagai urutan nilai yang diambil satu per satu dengan next, method yang menghabiskan iterator seperti sum, count, max, dan collect, adaptor seperti map dan filter yang malas sampai dihabiskan, closure yang menangkap nilai di dalam filter, serta beda iter, into_iter, dan iter_mut.',
    [
      p(
        'Sejak Bab 1, setiap rekap di kasir ditulis dengan pola yang sama. Siapkan variabel `total` bernilai 0, ulangi setiap elemen dengan `for`, periksa dengan `if`, lalu tambahkan. Polanya benar, tetapi setiap kali harus ditulis ulang, dan maksudnya tersembunyi di antara baris-baris pembantu. Kalimat yang sebenarnya ingin ditulis Dimas jauh lebih pendek, jumlahkan omzet untuk menu latte saja.',
      ),
      p(
        'Iterator memungkinkan kalimat itu ditulis hampir apa adanya. Rust Book menjelaskan bahwa iterator mengurus logika mengulang setiap elemen dan menentukan kapan urutannya selesai, sehingga kamu tidak perlu menulisnya sendiri. Sub-bab ini membahas cara kerjanya dari dalam, lalu method-method yang membuatnya berguna.',
      ),

      terms(
        {
          term: 'iterator',
          meaning:
            'Nilai yang menghasilkan elemen sebuah urutan satu per satu. Rust Book menjelaskan bahwa trait `Iterator` hanya mewajibkan satu method, `next`, yang mengembalikan elemen berikutnya dibungkus `Some`, lalu `None` saat urutannya habis.',
        },
        {
          term: 'lazy (malas)',
          meaning:
            'Sifat iterator di Rust yang disebut Rust Book, iterator tidak melakukan apa pun sampai ada method yang menghabiskannya. Membuat iterator atau memasang adaptor belum mengolah satu elemen pun.',
        },
        {
          term: 'consuming adapter',
          meaning:
            'Sebutan Rust Book untuk method yang memanggil `next` sampai iterator habis, seperti `sum`, `count`, `max`, dan `collect`. Iterator yang sudah dihabiskan tidak bisa dipakai lagi.',
        },
        {
          term: 'iterator adapter',
          meaning:
            'Method yang tidak menghabiskan iterator, melainkan menghasilkan iterator baru dengan sedikit perubahan, seperti `map` yang mengubah setiap elemen dan `filter` yang memilih sebagian elemen. Rantai adapter selalu diakhiri consuming adapter.',
        },
        {
          term: '`collect`',
          meaning:
            'Consuming adapter yang mengumpulkan semua elemen iterator ke dalam koleksi, misalnya `Vec`. Karena bisa menghasilkan banyak jenis koleksi, tipe tujuannya biasanya harus disebut.',
        },
      ),

      h2('1. Iterator dari dalam'),
      code(
        'text',
        `
        $ cargo new rekap
            Creating binary (application) \`rekap\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd rekap
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Method `iter` milik `Vec` membuat iterator atas elemen-elemennya. Supaya terlihat apa yang terjadi, panggil `next` sendiri, satu per satu.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga = vec![18_000, 22_000, 15_000];
            let mut iter = harga.iter();
            println!("{:?}", iter.next());
            println!("{:?}", iter.next());
            println!("{:?}", iter.next());
            println!("{:?}", iter.next());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running \`target/debug/rekap\`
        Some(18000)
        Some(22000)
        Some(15000)
        None
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Setiap `next` mengambil satu elemen berikutnya dalam `Some`, dan sesudah elemen terakhir hasilnya `None`. Variabel `iter` harus `mut`, karena Rust Book menjelaskan bahwa memanggil `next` mengubah keadaan di dalam iterator yang mencatat posisinya. Setiap `next` memakan satu elemen.',
      ),
      p(
        'Perulangan `for` yang kamu pakai sejak Rust Dasar bekerja dengan cara ini. Ia memanggil `next` berulang kali sampai bertemu `None`. Kamu jarang memanggil `next` sendiri, tetapi memahaminya membuat semua method di bawah ini masuk akal.',
      ),

      h2('2. Method yang menghabiskan iterator'),
      p(
        'Method seperti `sum` memanggil `next` sampai habis dan mengolah setiap elemennya. Coba jumlahkan harga menu.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga = vec![18_000, 22_000, 15_000];
            let total = harga.iter().sum();
            println!("Total {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
        error[E0283]: type annotations needed
         --> src/main.rs:3:9
          |
        3 |     let total = harga.iter().sum();
          |         ^^^^^                --- type must be known at this point
          |
          = note: the type must implement \`Sum<&i32>\`
          = help: the following types implement trait \`Sum<A>\`:
                    \`Duration\` implements \`Sum<&'a Duration>\`
                    \`Duration\` implements \`Sum\`
                    \`Option<T>\` implements \`Sum<Option<U>>\`
                    \`Result<T, E>\` implements \`Sum<Result<U, E>>\`
                    \`Saturating<u128>\` implements \`Sum<&'a Saturating<u128>>\`
                    \`Saturating<u128>\` implements \`Sum\`
                    \`Saturating<u16>\` implements \`Sum<&'a Saturating<u16>>\`
                    \`Saturating<u16>\` implements \`Sum\`
                  and 88 others
        note: required by a bound in \`std::iter::Iterator::sum\`
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/iter/traits/iterator.rs:3675:4
        help: consider giving \`total\` an explicit type
          |
        3 |     let total: /* Type */ = harga.iter().sum();
          |              ++++++++++++

        For more information about this error, try \`rustc --explain E0283\`.
        error: could not compile \`rekap\` (bin "rekap") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0283`, tipe perlu disebut. `sum` bisa menghasilkan banyak tipe, dan daftar panjang di baris `help` menunjukkan semuanya. Compiler tidak tahu mana yang kamu inginkan, jadi ia tidak menebak. Saran terakhir menyebut caranya, beri `total` tipe yang jelas.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga: Vec<u32> = vec![18_000, 22_000, 15_000];
            let total: u32 = harga.iter().sum();
            let jumlah = harga.iter().count();
            let termahal = harga.iter().max();
            println!("Total {total} dari {jumlah} menu, termahal {termahal:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/rekap\`
        Total 55000 dari 3 menu, termahal Some(22000)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`sum` menjumlahkan, `count` menghitung jumlah elemen, dan `max` mencari yang terbesar dalam `Option`, karena iterator kosong tidak punya yang terbesar. Ketiganya menggantikan pola variabel dan `for` yang dulu ditulis sendiri. Setiap pemanggilan membuat iterator baru dengan `harga.iter()`, karena iterator yang sudah dihabiskan tidak bisa dipakai lagi.',
      ),

      h2('3. map dan sifat malas'),
      p(
        'Iterator adapter mengubah iterator menjadi iterator lain. `map` menjalankan closure pada setiap elemen. Bu Rina ingin melihat harga bila semua menu naik 1.000.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga: Vec<u32> = vec![18_000, 22_000, 15_000];
            harga.iter().map(|h| h + 1_000);
            println!("{harga:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
        warning: unused \`Map\` that must be used
         --> src/main.rs:3:5
          |
        3 |     harga.iter().map(|h| h + 1_000);
          |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          |
          = note: iterators are lazy and do nothing unless consumed
          = note: \`#[warn(unused_must_use)]\` (part of \`#[warn(unused)]\`) on by default
        help: use \`let _ = ...\` to ignore the resulting value
          |
        3 |     let _ = harga.iter().map(|h| h + 1_000);
          |     +++++++

        warning: \`rekap\` (bin "rekap") generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/rekap\`
        [18000, 22000, 15000]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Programnya berjalan, tetapi baris `map` tidak melakukan apa pun, dan warning-nya menjelaskan alasannya dengan kalimat yang sama seperti Rust Book, iterators are lazy and do nothing unless consumed, iterator itu malas dan tidak melakukan apa pun sampai dihabiskan. `map` hanya menyiapkan iterator baru yang akan menambah 1.000 bila diminta, dan tidak ada yang memintanya. `harga` sendiri memang tidak pernah berubah, karena `iter` hanya meminjamnya. Akhiri rantainya dengan `collect`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga: Vec<u32> = vec![18_000, 22_000, 15_000];
            let harga_baru: Vec<u32> = harga.iter().map(|h| h + 1_000).collect();
            println!("Lama {harga:?}");
            println!("Baru {harga_baru:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/rekap\`
        Lama [18000, 22000, 15000]
        Baru [19000, 23000, 16000]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`collect` memanggil `next` sampai habis, dan setiap `next` memintanya ke `map`, yang menambah 1.000 lalu meneruskannya. Hasilnya dikumpulkan ke `Vec<u32>` sesuai tipe yang disebut di `harga_baru`. Vector lama tetap utuh.',
      ),

      h2('4. filter dengan closure yang menangkap nilai'),
      p(
        'Kini kalimat di pembuka bisa ditulis. `filter` menerima closure yang mengembalikan `bool` untuk setiap elemen. Elemen yang membuat closure mengembalikan `true` diteruskan, yang lain dibuang. Rust Book menyebut bahwa closure untuk adapter seperti ini biasanya menangkap nilai dari sekitarnya, di sini `cari`.',
      ),
      code(
        'rust',
        `
        struct Penjualan {
            menu: String,
            gelas: u32,
            harga: u32,
        }

        fn omzet_menu(daftar: &[Penjualan], cari: &str) -> u32 {
            daftar
                .iter()
                .filter(|jual| jual.menu == cari)
                .map(|jual| jual.gelas * jual.harga)
                .sum()
        }

        fn main() {
            let hari_ini = vec![
                Penjualan {
                    menu: String::from("Latte"),
                    gelas: 2,
                    harga: 22_000,
                },
                Penjualan {
                    menu: String::from("Kopi susu"),
                    gelas: 3,
                    harga: 18_000,
                },
                Penjualan {
                    menu: String::from("Latte"),
                    gelas: 1,
                    harga: 22_000,
                },
            ];
            println!("Omzet latte {}", omzet_menu(&hari_ini, "Latte"));
            println!("Omzet kopi susu {}", omzet_menu(&hari_ini, "Kopi susu"));
            println!("Omzet teh {}", omzet_menu(&hari_ini, "Teh"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/rekap\`
        Omzet latte 66000
        Omzet kopi susu 54000
        Omzet teh 0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Bacalah isi `omzet_menu` dari atas ke bawah, karena urutannya sama dengan kalimatnya. Ambil setiap penjualan, saring yang menunya sama dengan `cari`, ubah setiap penjualan menjadi omzetnya, jumlahkan. Latte terjual 2 dan 1 gelas, jadi 66.000. Untuk teh tidak ada penjualan yang lolos saring, dan `sum` dari iterator kosong adalah 0, tanpa panic dan tanpa pemeriksaan tambahan. Closure di `filter` menangkap `cari` dengan meminjamnya, seperti di sub-bab 6.1.',
      ),

      h2('5. iter, into_iter, dan iter_mut'),
      p(
        'Rust Book menyebut tiga cara membuat iterator dari koleksi, yang berbeda pada apa yang diberikan setiap elemennya.',
      ),
      table(
        ['Method', 'Setiap elemen berupa', 'Koleksinya sesudah itu', 'Setara dengan'],
        [
          ['`iter`', 'Reference immutable', 'Utuh', '`for x in &v`'],
          ['`iter_mut`', 'Reference mutable', 'Utuh, isinya mungkin berubah', '`for x in &mut v`'],
          [
            '`into_iter`',
            'Nilainya sendiri, dipindahkan',
            'Tidak bisa dipakai lagi',
            '`for x in v`',
          ],
        ],
      ),
      p('Lihat `into_iter` dan `iter_mut` bekerja.'),
      code(
        'rust',
        `
        fn main() {
            let menu = vec![String::from("Latte"), String::from("Americano")];
            for nama in menu.into_iter() {
                println!("Menu {nama}");
            }
            println!("{}", menu.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
        error[E0382]: borrow of moved value: \`menu\`
         --> src/main.rs:6:20
          |
        2 |     let menu = vec![String::from("Latte"), String::from("Americano")];
          |         ---- move occurs because \`menu\` has type \`Vec<String>\`, which does not implement the \`Copy\` trait
        3 |     for nama in menu.into_iter() {
          |                      ----------- \`menu\` moved due to this method call
        ...
        6 |     println!("{}", menu.len());
          |                    ^^^^ value borrowed here after move
          |
        note: \`std::iter::IntoIterator::into_iter\` takes ownership of the receiver \`self\`, which moves \`menu\`
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/iter/traits/collect.rs:312:17
        help: you can \`clone\` the value and consume it, but this might not be your desired behavior
          |
        3 |     for nama in menu.clone().into_iter() {
          |                     ++++++++

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`rekap\` (bin "rekap") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0382`. Baris `note` menyebut bahwa `into_iter` mengambil ownership `menu`, sehingga vector itu sudah tidak ada saat `len` dipanggil. Ini sama dengan `for x in v` di sub-bab 1.2. Pakai `into_iter` saat koleksinya memang tidak dibutuhkan lagi, dan `iter` saat masih dibutuhkan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut harga: Vec<u32> = vec![18_000, 22_000, 15_000];
            for h in harga.iter_mut() {
                *h += 1_000;
            }
            println!("{harga:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/rekap\`
        [19000, 23000, 16000]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`iter_mut` memberi reference mutable ke setiap elemen, dan tanda bintang di `*h` mengubah nilai yang ditunjuknya, seperti di sub-bab 1.2. Harga di dalam vector itu sendiri kini naik.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis fungsi `jumlah_gelas` yang menghitung total gelas untuk satu menu dari `hari_ini` di bagian 4, dengan `filter`, `map`, dan `sum`. Coba dulu sebelum melihat jawabannya.',
      ),
      code(
        'rust',
        `
        struct Penjualan {
            menu: String,
            gelas: u32,
            harga: u32,
        }

        fn omzet_menu(daftar: &[Penjualan], cari: &str) -> u32 {
            daftar
                .iter()
                .filter(|jual| jual.menu == cari)
                .map(|jual| jual.gelas * jual.harga)
                .sum()
        }

        fn jumlah_gelas(daftar: &[Penjualan], cari: &str) -> u32 {
            daftar
                .iter()
                .filter(|jual| jual.menu == cari)
                .map(|jual| jual.gelas)
                .sum()
        }

        fn main() {
            let hari_ini = vec![
                Penjualan {
                    menu: String::from("Latte"),
                    gelas: 2,
                    harga: 22_000,
                },
                Penjualan {
                    menu: String::from("Kopi susu"),
                    gelas: 3,
                    harga: 18_000,
                },
                Penjualan {
                    menu: String::from("Latte"),
                    gelas: 1,
                    harga: 22_000,
                },
            ];
            println!("Latte {} gelas", jumlah_gelas(&hari_ini, "Latte"));
            println!("Omzet latte {}", omzet_menu(&hari_ini, "Latte"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/rekap\`
        Latte 3 gelas
        Omzet latte 66000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Latte terjual 3 gelas. Bandingkan `jumlah_gelas` dengan `omzet_menu`. Yang berbeda hanya closure di `map`, `|jual| jual.gelas` alih-alih gelas kali harga, dan itulah keuntungan iterator. Bentuk rantainya sama untuk pertanyaan yang berbeda, dan hanya bagian yang benar-benar berbeda yang ditulis ulang.',
      ),

      h2('Rangkuman'),
      ul(
        'Iterator menghasilkan elemen satu per satu lewat `next`, yang mengembalikan `Some` lalu `None` saat habis. `for` memakai `next` di balik layar.',
        'Consuming adapter seperti `sum`, `count`, `max`, dan `collect` menghabiskan iterator. `sum` dan `collect` biasanya butuh tipe tujuan yang disebut.',
        'Iterator adapter seperti `map` dan `filter` menghasilkan iterator baru dan malas. Tanpa consuming adapter di akhir, tidak ada yang terjadi.',
        'Closure di `filter` dan `map` boleh menangkap nilai dari sekitarnya, sehingga rantai iterator bisa dibaca seperti kalimat.',
        '`iter` meminjam, `iter_mut` meminjam mutable, dan `into_iter` mengambil ownership sehingga koleksinya tidak bisa dipakai lagi.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas ingin mencetak setiap harga, dan karena baru belajar `map`, ia menulisnya dengan `map`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga: Vec<u32> = vec![18_000, 22_000, 15_000];
            harga.iter().map(|h| println!("Harga {h}"));
            println!("Selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
        warning: \`Iterator::map\` call that discard the iterator's values
         --> src/main.rs:3:18
          |
        3 |     harga.iter().map(|h| println!("Harga {h}"));
          |                  ^^^^-------------------------^
          |                  |   |
          |                  |   this function returns \`()\`, which is likely not what you wanted
          |                  |   called \`Iterator::map\` with callable that returns \`()\`
          |                  after this call to map, the resulting iterator is \`impl Iterator<Item = ()>\`, which means the only information carried by the iterator is the number of items
          |
          = note: \`Iterator::map\`, like many of the methods on \`Iterator\`, gets executed lazily, meaning that its effects won't be visible until it is iterated
          = note: \`#[warn(map_unit_fn)]\` (part of \`#[warn(unused)]\`) on by default
        help: you might have meant to use \`Iterator::for_each\`
          |
        3 -     harga.iter().map(|h| println!("Harga {h}"));
        3 +     harga.iter().for_each(|h| println!("Harga {h}"));
          |

        warning: unused \`Map\` that must be used
         --> src/main.rs:3:5
          |
        3 |     harga.iter().map(|h| println!("Harga {h}"));
          |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          |
          = note: iterators are lazy and do nothing unless consumed
          = note: \`#[warn(unused_must_use)]\` (part of \`#[warn(unused)]\`) on by default
        help: use \`let _ = ...\` to ignore the resulting value
          |
        3 |     let _ = harga.iter().map(|h| println!("Harga {h}"));
          |     +++++++

        warning: \`rekap\` (bin "rekap") generated 2 warnings
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/rekap\`
        Selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hanya Selesai yang tercetak, dan dua warning muncul. Yang kedua sudah kamu kenal, iterator malas yang tidak dihabiskan. Yang pertama lebih khusus, `map` dipanggil dengan closure yang mengembalikan `()`, artinya `map` dipakai hanya untuk efek samping. Kalimat note-nya menjelaskan bahwa efek dari `map` tidak terlihat sampai iterator diulang, dan saran `help` menyebut `for_each`.',
      ),
      p(
        '`map` untuk mengubah nilai menjadi nilai lain. Untuk melakukan sesuatu pada setiap elemen, seperti mencetak, perulangan `for` biasa paling jelas, dan itulah yang dipakai Dimas.',
      ),
      code(
        'rust',
        `
        fn main() {
            let harga: Vec<u32> = vec![18_000, 22_000, 15_000];
            for h in &harga {
                println!("Harga {h}");
            }
            println!("Selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/rekap\`
        Harga 18000
        Harga 22000
        Harga 15000
        Selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Aturan praktisnya sederhana. Bila hasil akhirnya sebuah nilai, seperti jumlah, vector baru, atau `bool`, rantai iterator biasanya lebih jelas. Bila hasil akhirnya tindakan, seperti mencetak atau menulis ke file, `for` biasanya lebih jelas. Jangan pernah membiarkan warning iterator malas, karena artinya ada kode yang tidak pernah berjalan.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`type annotations needed` pada `sum`',
            '`sum` bisa menghasilkan banyak tipe',
            'Sebut tipe variabelnya, seperti `let total: u32`',
          ],
          [
            '`unused` `Map` `that must be used`',
            'Iterator adapter tidak pernah dihabiskan',
            'Akhiri dengan `collect`, `sum`, atau consuming adapter lain',
          ],
          [
            "`Iterator::map` `call that discard the iterator's values`",
            '`map` dipakai untuk efek samping',
            'Pakai `for`, atau `for_each`',
          ],
          [
            '`borrow of moved value` sesudah `into_iter`',
            '`into_iter` memindahkan koleksi',
            'Pakai `iter` bila koleksinya masih dibutuhkan',
          ],
        ],
      ),
      p(
        'Dua dari empat baris ini warning, bukan error. Program tetap berjalan, tetapi sebagian kodenya tidak pernah dijalankan. Untuk iterator, perlakukan warning seperti error.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira `map` langsung mengubah setiap elemen',
            'Namanya terdengar seperti perintah',
            '`map` hanya menyiapkan iterator. Tanpa consuming adapter tidak ada yang terjadi',
          ],
          [
            'Memakai iterator yang sama dua kali',
            'Variabelnya masih ada',
            'Iterator yang sudah habis tidak bisa dipakai lagi. Buat yang baru dengan `iter`',
          ],
          [
            'Selalu memakai `into_iter`',
            'Elemennya langsung berupa nilai',
            'Koleksinya ikut berpindah dan tidak bisa dipakai lagi',
          ],
          [
            'Memaksa semua perulangan menjadi rantai iterator',
            'Terlihat lebih canggih',
            'Untuk tindakan seperti mencetak, `for` lebih mudah dibaca',
          ],
        ],
      ),
      p(
        'Kesalahan keempat sering terjadi sesudah baru belajar iterator. Rust Book sendiri menunjukkan bahwa keduanya sah. Pilih yang membuat maksud kodemu paling jelas bagi pembaca berikutnya.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Closure dan iterator sudah siap dipakai. Sub-bab 6.3 memulai proyek program command line kecil yang mencari kata di catatan kasir, lalu sub-bab 6.5 menulis ulang bagian-bagiannya dengan iterator.',
      ),

      references(
        {
          label: 'Processing a Series of Items with Iterators',
          href: 'https://doc.rust-lang.org/stable/book/ch13-02-iterators.html',
          source: 'The Rust Programming Language',
          note: 'Trait Iterator, next, consuming adapter, map, filter, dan sifat malas',
        },
        {
          label: 'Trait Iterator',
          href: 'https://doc.rust-lang.org/stable/std/iter/trait.Iterator.html',
          source: 'Rust Standard Library',
          note: 'Daftar lengkap method iterator',
        },
      ),
    ],
  ),
  written(
    'proyek-cli-argumen-dan-file',
    'Proyek CLI 1, Argumen dan File',
    12,
    'Memulai program command line cari ala minigrep di Rust Book, membaca argumen dengan args dari env dan dua tanda minus, membaca file dengan read_to_string dari fs, lalu merapikan program yang panic saat argumen kurang menjadi struct Config dengan build milik Config yang mengembalikan Result, fungsi run yang mengembalikan Result, dan exit dari process dengan exit code bukan nol.',
    [
      p(
        'Setiap hari Dimas menulis catatan kasir di sebuah file teks, satu pesanan khusus per baris. Saat Bu Rina bertanya berapa pesanan latte hari ini, Dimas membuka file itu dan membaca baris demi baris. Ia ingin sebuah program kecil yang bisa dipanggil dari terminal, diberi kata yang dicari dan nama file, lalu mencetak setiap baris yang memuat kata itu.',
      ),
      p(
        'Program seperti itu sudah ada di hampir setiap sistem, namanya `grep`. Rust Book membangun versi sederhananya, `minigrep`, di bab 12, untuk merangkum banyak hal yang sudah dipelajari, dari module, `Result`, test, sampai closure. Jalur ini membangun versi kasirnya, `cari`, dalam tiga sub-bab. Sub-bab ini membaca argumen dan file, lalu merapikan struktur program dan cara ia melaporkan error.',
      ),

      terms(
        {
          term: 'program command line (CLI)',
          meaning:
            'Program yang dijalankan dari terminal dan menerima perintah lewat teks, bukan lewat tombol di layar. CLI adalah singkatan dari command line interface.',
        },
        {
          term: 'argumen command line',
          meaning:
            'Teks yang ditulis sesudah nama program saat menjalankannya, dipisahkan spasi. Pada `cargo run -- latte catatan.txt`, argumennya adalah latte dan catatan.txt. Dua tanda minus memberi tahu Cargo bahwa semua sesudahnya untuk program kita. Tanpanya argumen biasa tetap diteruskan, tetapi argumen yang diawali tanda minus akan dibaca Cargo sebagai opsinya sendiri.',
        },
        {
          term: '`std::env::args`',
          meaning:
            'Fungsi standard library yang mengembalikan iterator atas argumen program. Elemen pertamanya selalu nama program itu sendiri. Rust Book mencatat bahwa fungsi ini panic bila ada argumen yang bukan Unicode yang sah, dan menyebut `args_os` untuk keadaan seperti itu.',
        },
        {
          term: 'exit code',
          meaning:
            'Angka yang dikembalikan program ke terminal saat selesai. 0 berarti berhasil. Rust Book menyebut angka bukan nol sebagai kesepakatan untuk memberi tahu bahwa program berakhir dengan error. `std::process::exit` menghentikan program dengan exit code tertentu.',
        },
        {
          term: 'pemisahan tanggung jawab',
          meaning:
            'Prinsip yang disebut Rust Book untuk program biner yang `main`-nya mulai besar. Membaca argumen, menjalankan logika, dan menangani error ditaruh di tempat masing-masing, sehingga `main` tinggal sedikit dan logikanya bisa diuji.',
        },
      ),

      h2('1. Membaca argumen'),
      code(
        'text',
        `
        $ cargo new cari
            Creating binary (application) \`cari\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd cari
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Langkah pertama hanya melihat apa yang diterima program. `env::args()` menghasilkan iterator, dan `collect` dari sub-bab 6.2 mengumpulkannya ke `Vec<String>`. Rust Book mencatat bahwa `collect` adalah salah satu fungsi yang tipenya hampir selalu harus disebut. Macro `dbg!` mencetak nilai beserta nama file dan baris tempatnya dipanggil.',
      ),
      code(
        'rust',
        `
        use std::env;

        fn main() {
            let args: Vec<String> = env::args().collect();
            dbg!(&args);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.13s
             Running \`target/debug/cari\`
        [src/main.rs:5:5] &args = [
            "target/debug/cari",
        ]
        $ cargo run -- latte catatan.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari latte catatan.txt\`
        [src/main.rs:5:5] &args = [
            "target/debug/cari",
            "latte",
            "catatan.txt",
        ]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tanpa argumen, vector tetap berisi satu elemen, `target/debug/cari`. Rust Book menjelaskan bahwa elemen pertama selalu nama program, mengikuti kebiasaan bahasa C, sehingga program bisa menyebut namanya sendiri di pesan. Dengan dua argumen sesudah dua tanda minus, keduanya muncul di index 1 dan 2. Baris Running juga memperlihatkan perintah lengkap yang dijalankan Cargo.',
      ),

      h2('2. Membaca file'),
      p('Buat file catatan di akar project, di samping `Cargo.toml`.'),
      code(
        'text',
        `
        Latte panas dua gelas untuk meja tiga
        Kopi susu dingin tanpa gula
        Es latte gula aren dibungkus
        Americano panas untuk Bu Rina
        Teh tarik dingin
        `,
        { filename: 'catatan.txt' },
      ),
      p(
        'Simpan argumen ke variabel bernama, lalu baca file-nya dengan `fs::read_to_string`, yang mengembalikan seluruh isinya sebagai `String` di dalam `Result`. Untuk langkah pertama, `expect` cukup.',
      ),
      code(
        'rust',
        `
        use std::env;
        use std::fs;

        fn main() {
            let args: Vec<String> = env::args().collect();
            let kata = &args[1];
            let nama_file = &args[2];

            println!("Mencari {kata}");
            println!("Di dalam file {nama_file}");

            let isi = fs::read_to_string(nama_file).expect("File harus bisa dibaca");
            println!("Isinya:");
            println!("{isi}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run -- latte catatan.txt
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/cari latte catatan.txt\`
        Mencari latte
        Di dalam file catatan.txt
        Isinya:
        Latte panas dua gelas untuk meja tiga
        Kopi susu dingin tanpa gula
        Es latte gula aren dibungkus
        Americano panas untuk Bu Rina
        Teh tarik dingin
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Program membaca kedua argumen dan menampilkan isi file. Pencariannya belum ada, tetapi bagian masuk sudah bekerja. Sekarang coba dua cara pemakaian yang salah, yang pasti dilakukan seseorang suatu hari.',
      ),
      code(
        'text',
        `
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari\`

        thread 'main' (851) panicked at src/main.rs:6:21:
        index out of bounds: the len is 1 but the index is 1
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        $ cargo run -- latte tidak-ada.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari latte tidak-ada.txt\`
        Mencari latte
        Di dalam file tidak-ada.txt

        thread 'main' (858) panicked at src/main.rs:12:45:
        File harus bisa dibaca: Os { code: 2, kind: NotFound, message: "No such file or directory" }
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Keduanya panic. Yang pertama dengan index out of bounds, karena `args[1]` tidak ada saat vector hanya berisi nama program. Yang kedua dengan pesan `expect` diikuti detail `Os` yang ditujukan untuk programmer. Bagi orang yang hanya ingin mencari latte, kedua pesan itu tidak menjelaskan apa yang salah dan apa yang harus dilakukan.',
      ),

      h2('3. Merapikan, Config dan run'),
      p(
        'Rust Book menyebut masalah program ini, `main` mengerjakan semuanya dan error dilaporkan sebagai panic. Perbaikannya dilakukan dalam tiga langkah, yang digabung di sini. Kedua argumen dikumpulkan ke struct `Config`, karena keduanya bersama-sama membentuk satu pengaturan. Pembuatnya, `Config::build`, mengembalikan `Result` alih-alih panic, karena argumen yang kurang adalah kesalahan pemakai, bukan bug. Logika program dipindah ke fungsi `run` yang juga mengembalikan `Result`, sehingga `main` tinggal menangani error.',
      ),
      code(
        'rust',
        `
        use std::env;
        use std::error::Error;
        use std::fs;
        use std::process;

        struct Config {
            kata: String,
            nama_file: String,
        }

        impl Config {
            fn build(args: &[String]) -> Result<Config, &'static str> {
                if args.len() < 3 {
                    return Err("argumen kurang, tulis kata lalu nama file");
                }
                let kata = args[1].clone();
                let nama_file = args[2].clone();
                Ok(Config { kata, nama_file })
            }
        }

        fn run(config: Config) -> Result<(), Box<dyn Error>> {
            let isi = fs::read_to_string(&config.nama_file)?;
            println!("Mencari {} di {}", config.kata, config.nama_file);
            println!("{isi}");
            Ok(())
        }

        fn main() {
            let args: Vec<String> = env::args().collect();

            let config = Config::build(&args).unwrap_or_else(|err| {
                println!("Masalah membaca argumen: {err}");
                process::exit(1);
            });

            if let Err(e) = run(config) {
                println!("Aplikasi error: {e}");
                process::exit(1);
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      p(
        'Beberapa bagiannya patut dibaca pelan-pelan. `Config::build` menyalin argumen dengan `clone`. Rust Book mengakui bahwa ini sedikit kurang efisien dibanding menyimpan reference, tetapi menghindari lifetime dan hanya terjadi sekali, jadi pertukaran yang layak. Sub-bab 6.5 menghapus salinan itu dengan iterator.',
      ),
      p(
        'Di `main`, `unwrap_or_else` dari sub-bab 6.1 mengambil `Config` dari `Ok`, atau menjalankan closure dengan isi `Err` sebagai `err`. Closure itu mencetak pesan lalu memanggil `process::exit(1)`, yang menghentikan program dengan exit code 1. `run` mengembalikan `Result<(), Box<dyn Error>>`, bentuk dari sub-bab 2.3 yang menerima jenis error apa pun, sehingga tanda tanya bisa dipakai pada `read_to_string`. Hasil `run` dibuka dengan `if let Err`, karena saat berhasil isinya hanya `()`, yang tidak perlu diambil.',
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/cari\`
        Masalah membaca argumen: argumen kurang, tulis kata lalu nama file
        $ cargo run -- latte catatan.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari latte catatan.txt\`
        Mencari latte di catatan.txt
        Latte panas dua gelas untuk meja tiga
        Kopi susu dingin tanpa gula
        Es latte gula aren dibungkus
        Americano panas untuk Bu Rina
        Teh tarik dingin
        $ cargo run -- latte tidak-ada.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.01s
             Running \`target/debug/cari latte tidak-ada.txt\`
        Aplikasi error: No such file or directory (os error 2)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini setiap kesalahan menghasilkan satu kalimat yang bisa dimengerti, tanpa nomor baris kode dan tanpa saran backtrace. Argumen yang kurang menyebut apa yang harus ditulis, dan file yang tidak ada menyebut alasannya dari sistem operasi. Keduanya keluar dengan exit code 1, sehingga program lain yang memanggil `cari` tahu bahwa ia gagal.',
      ),

      h2('Coba sendiri'),
      p('Jalankan `cari` dengan satu argumen saja. Tebak dulu pesan mana yang keluar.'),
      code(
        'text',
        `
        $ cargo run -- latte
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari latte\`
        Masalah membaca argumen: argumen kurang, tulis kata lalu nama file
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Vector berisi dua elemen, nama program dan latte, jadi `args.len() < 3` benar dan `Config::build` mengembalikan `Err`. Pesannya sama dengan tanpa argumen sama sekali. Pemeriksaan jumlah di satu tempat melindungi kedua keadaan, dan `args[2]` tidak pernah disentuh.',
      ),

      h2('Rangkuman'),
      ul(
        '`env::args().collect()` mengumpulkan argumen ke `Vec<String>`, dengan nama program di index 0. Argumen untuk program ditulis sesudah dua tanda minus di `cargo run`.',
        '`fs::read_to_string` membaca seluruh file ke `String` dan mengembalikan `Result`.',
        'Mengambil index dari vector argumen dan `expect` pada file membuat program panic dengan pesan untuk programmer, bukan untuk pemakai.',
        '`Config::build` mengembalikan `Result` untuk argumen yang salah, `run` mengembalikan `Result<(), Box<dyn Error>>`, dan `main` hanya menangani error-nya.',
        '`process::exit(1)` menghentikan program dengan exit code bukan nol, tanda bagi program lain bahwa terjadi error.',
      ),

      h2('Studi kasus di project nyata'),
      p('Bu Rina ingin mencari pesanan es latte, dua kata, dan mengetiknya seperti biasa.'),
      code(
        'text',
        `
        $ cargo run -- es latte catatan.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari es latte catatan.txt\`
        Aplikasi error: No such file or directory (os error 2)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya, file tidak ditemukan, padahal catatan.txt jelas ada. Penyebabnya ada di terminal, bukan di program. Terminal memisahkan argumen di setiap spasi, jadi program menerima tiga argumen, es, latte, dan catatan.txt. `Config::build` memakai yang pertama sebagai kata dan yang kedua sebagai nama file, dan file bernama latte memang tidak ada. Argumen ketiga diabaikan tanpa peringatan.',
      ),
      p(
        'Untuk terminal, teks yang mengandung spasi ditulis di antara tanda kutip, sehingga dianggap satu argumen.',
      ),
      code(
        'text',
        `
        $ cargo run -- "es latte" catatan.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari 'es latte' catatan.txt\`
        Mencari es latte di catatan.txt
        Latte panas dua gelas untuk meja tiga
        Kopi susu dingin tanpa gula
        Es latte gula aren dibungkus
        Americano panas untuk Bu Rina
        Teh tarik dingin
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini kata yang dicari utuh, es latte. Kasus ini juga menunjukkan dua hal yang bisa diperbaiki di program sungguhan. Pesan error akan lebih membantu bila menyebut nama file yang dicoba, dan argumen berlebih sebaiknya ditolak daripada diabaikan. Keduanya mudah ditambahkan di `Config::build` dan `run`, dan menjadi latihan yang baik.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`index out of bounds: the len is 1 but the index is 1`',
            'Program mengambil argumen yang tidak diberikan',
            'Periksa jumlah argumen lebih dulu, di `Config::build`',
          ],
          [
            '`File harus bisa dibaca: Os { code: 2, kind: NotFound, ... }`',
            '`expect` pada file yang tidak ada',
            'Kembalikan error dari `run` dengan tanda tanya, lalu tampilkan dengan kalimat',
          ],
          [
            '`Aplikasi error: No such file or directory (os error 2)`',
            'File tidak ada, atau argumen tergeser karena spasi',
            'Periksa nama file, dan beri tanda kutip pada kata yang mengandung spasi',
          ],
        ],
      ),
      p(
        'Baris ketiga adalah pesan dari program kita sendiri, bukan dari compiler, dan itulah tujuan sub-bab ini. Pesan untuk pemakai menyebut apa yang terjadi dengan bahasa mereka, sedangkan detail untuk programmer, seperti nomor baris, disimpan untuk panic yang memang menandai bug.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membuang dua tanda minus karena `cargo run latte catatan.txt` juga berjalan',
            'Argumen biasa memang tetap sampai ke program',
            'Begitu ada argumen yang diawali tanda minus, Cargo membacanya sebagai opsinya sendiri. Biasakan selalu menulisnya',
          ],
          [
            'Menganggap argumen pertama ada di index 0',
            'Index biasanya mulai dari 0',
            'Index 0 berisi nama program. Argumen pertama ada di index 1',
          ],
          [
            'Memakai `expect` dan `unwrap` untuk masukan dari pemakai',
            'Programnya berjalan saat dicoba',
            'Kesalahan pemakai berakhir sebagai panic dengan pesan untuk programmer',
          ],
          [
            'Menaruh semua kode di `main`',
            'Programnya masih kecil',
            '`main` sulit diuji. Pisahkan pengaturan, logika, dan penanganan error',
          ],
        ],
      ),
      p(
        'Kesalahan keempat yang diperbaiki di sub-bab berikutnya. `Config` dan `run` sudah terpisah dari `main`, tetapi masih tinggal di `main.rs`, sehingga belum bisa diuji dari luar. Sub-bab 6.4 memindahkannya ke library.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Program `cari` belum mencari apa pun, ia masih mencetak seluruh isi file. Sub-bab 6.4 menulis fungsi pencariannya dengan test lebih dulu, menambahkan pilihan mengabaikan huruf besar dan kecil, dan memisahkan pesan error dari hasil.',
      ),

      references(
        {
          label: 'Accepting Command Line Arguments',
          href: 'https://doc.rust-lang.org/stable/book/ch12-01-accepting-command-line-arguments.html',
          source: 'The Rust Programming Language',
          note: 'args dari env, collect, nama program di index 0, dan args_os',
        },
        {
          label: 'Reading a File',
          href: 'https://doc.rust-lang.org/stable/book/ch12-02-reading-a-file.html',
          source: 'The Rust Programming Language',
          note: 'read_to_string dari fs',
        },
        {
          label: 'Refactoring to Improve Modularity and Error Handling',
          href: 'https://doc.rust-lang.org/stable/book/ch12-03-improving-error-handling-and-modularity.html',
          source: 'The Rust Programming Language',
          note: 'Config, build yang mengembalikan Result, run, clone, dan exit dari process',
        },
      ),
    ],
  ),
  written(
    'proyek-cli-library-dan-test',
    'Proyek CLI 2, Library, Test, dan Environment Variable',
    15,
    'Memindahkan Config dan run ke library supaya bisa diuji, menulis fungsi pencarian dengan test lebih dulu beserta lifetime pada hasilnya, pilihan mengabaikan huruf besar dan kecil lewat environment variable IGNORE_CASE, lalu memisahkan pesan error ke standard error dengan eprintln supaya hasil bisa dialihkan ke file.',
    [
      p(
        'Program `cari` dari sub-bab 6.3 sudah membaca argumen dan file dengan rapi, tetapi belum mencari apa pun. Ia masih mencetak seluruh isi file. Sub-bab ini menulis bagian intinya, fungsi yang memilih baris yang memuat kata yang dicari, dan menulisnya dengan cara dari sub-bab 5.4, test lebih dulu.',
      ),
      p(
        'Supaya bisa diuji, logikanya dipindah ke library seperti pola Bab 3, dengan `main.rs` yang tipis. Lalu dua fitur yang dibutuhkan program command line sungguhan ditambahkan. Bu Rina tidak mau peduli apakah ia mengetik Latte atau latte, dan hasil pencarian harus bisa disimpan ke file tanpa ikut menyimpan pesan error.',
      ),

      terms(
        {
          term: 'environment variable',
          meaning:
            'Pasangan nama dan nilai yang disimpan terminal dan diwariskan ke setiap program yang dijalankannya. Menulis `IGNORE_CASE=1` di depan perintah memberi variabel itu hanya untuk perintah tersebut. Program membacanya dengan `std::env::var`, yang mengembalikan `Result`.',
        },
        {
          term: 'standard output (stdout)',
          meaning:
            'Aliran keluaran untuk hasil program, tempat `println!` menulis. Rust Book menjelaskan bahwa terminal menampilkannya di layar, tetapi pemakai bisa mengalihkannya ke file.',
        },
        {
          term: 'standard error (stderr)',
          meaning:
            'Aliran keluaran kedua, khusus untuk pesan error, tempat `eprintln!` menulis. Saat stdout dialihkan ke file, stderr tetap tampil di layar, sehingga pemakai tetap melihat error-nya.',
        },
        {
          term: 'pengalihan dengan `>`',
          meaning:
            'Fitur terminal yang mengirim stdout sebuah perintah ke file alih-alih ke layar, seperti `cargo run -- latte catatan.txt > hasil.txt`. Isi file lama ditimpa.',
        },
      ),

      h2('1. Library dan test pertama'),
      p(
        'Setiap sub-bab dimulai dari folder baru, jadi buat lagi project `cari` dan file catatannya, sama seperti sub-bab 6.3.',
      ),
      code(
        'text',
        `
        $ cargo new cari
            Creating binary (application) \`cari\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd cari
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'text',
        `
        Latte panas dua gelas untuk meja tiga
        Kopi susu dingin tanpa gula
        Es latte gula aren dibungkus
        Americano panas untuk Bu Rina
        Teh tarik dingin
        `,
        { filename: 'catatan.txt' },
      ),
      p(
        '`main.rs` kini hanya membaca argumen dan menangani error. `Config` dan `run` pindah ke `src/lib.rs` dengan `pub`, dan `main.rs` memanggilnya lewat nama crate, `cari::Config` dan `cari::run`, seperti sub-bab 3.1.',
      ),
      code(
        'rust',
        `
        use std::env;
        use std::process;

        use cari::Config;

        fn main() {
            let args: Vec<String> = env::args().collect();

            let config = Config::build(&args).unwrap_or_else(|err| {
                println!("Masalah membaca argumen: {err}");
                process::exit(1);
            });

            if let Err(e) = cari::run(config) {
                println!("Aplikasi error: {e}");
                process::exit(1);
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      p(
        'Di library, `run` memanggil fungsi `cari_baris` lalu mencetak setiap baris hasilnya. Fungsi itu dibuat sekadar ada, mengembalikan vector kosong, supaya test pertama bisa di-compile. Test-nya ditaruh di `src/tests.rs` seperti sub-bab 5.4.',
      ),
      code(
        'rust',
        `
        use std::error::Error;
        use std::fs;

        pub struct Config {
            pub kata: String,
            pub nama_file: String,
        }

        impl Config {
            pub fn build(args: &[String]) -> Result<Config, &'static str> {
                if args.len() < 3 {
                    return Err("argumen kurang, tulis kata lalu nama file");
                }
                let kata = args[1].clone();
                let nama_file = args[2].clone();
                Ok(Config { kata, nama_file })
            }
        }

        pub fn run(config: Config) -> Result<(), Box<dyn Error>> {
            let isi = fs::read_to_string(config.nama_file)?;
            for baris in cari_baris(&config.kata, &isi) {
                println!("{baris}");
            }
            Ok(())
        }

        pub fn cari_baris<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
            vec![]
        }

        #[cfg(test)]
        mod tests;
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        use super::*;

        #[test]
        fn satu_baris() {
            let kata = "susu";
            let isi = "Latte panas
        Kopi susu dingin
        Teh tarik";
            assert_eq!(cari_baris(kata, isi), vec!["Kopi susu dingin"]);
        }
        `,
        { filename: 'src/tests.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
        warning: unused variable: \`kata\`
          --> src/lib.rs:28:23
           |
        28 | pub fn cari_baris<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
           |                       ^^^^ help: if this is intentional, prefix it with an underscore: \`_kata\`
           |
           = note: \`#[warn(unused_variables)]\` (part of \`#[warn(unused)]\`) on by default

        warning: unused variable: \`isi\`
          --> src/lib.rs:28:35
           |
        28 | pub fn cari_baris<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
           |                                   ^^^ help: if this is intentional, prefix it with an underscore: \`_isi\`

        warning: \`cari\` (lib) generated 2 warnings (run \`cargo fix --lib -p cari\` to apply 2 suggestions)
        warning: \`cari\` (lib test) generated 2 warnings (2 duplicates)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.22s
             Running unittests src/lib.rs (target/debug/build/cari/16cf1ae186b6c84b/out/cari-16cf1ae186b6c84b)

        running 1 test
        test tests::satu_baris ... FAILED

        failures:

        ---- tests::satu_baris stdout ----

        thread 'tests::satu_baris' (1068) panicked at src/tests.rs:9:5:
        assertion \`left == right\` failed
          left: []
         right: ["Kopi susu dingin"]
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace


        failures:
            tests::satu_baris

        test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Merah, dengan alasan yang kita duga. Left berisi vector kosong, right berisi baris Kopi susu dingin. Dua warning tentang parameter yang belum dipakai juga sudah kamu kenal dari sub-bab 5.4. Isi test memakai teks yang ditulis di beberapa baris di dalam satu string, yang menjaga baris barunya apa adanya.',
      ),
      p(
        "Perhatikan signature `cari_baris`. Lifetime `'a` dari sub-bab 4.5 menghubungkan hasil dengan `isi`, bukan dengan `kata`. Rust Book menjelaskan maksudnya, vector yang dikembalikan berisi potongan dari `isi`, jadi hasilnya sah selama `isi` masih hidup. Itulah sebabnya hasil bertipe `Vec<&'a str>` tanpa menyalin satu baris pun.",
      ),

      h2('2. Mencari baris'),
      p(
        'Kode secukupnya untuk membuat test lolos. Method `lines` milik `str` menghasilkan iterator atas setiap baris, dan `contains` memeriksa apakah sebuah baris memuat teks lain. Baris yang cocok disimpan ke vector hasil.',
      ),
      code(
        'rust',
        `
        use std::error::Error;
        use std::fs;

        pub struct Config {
            pub kata: String,
            pub nama_file: String,
        }

        impl Config {
            pub fn build(args: &[String]) -> Result<Config, &'static str> {
                if args.len() < 3 {
                    return Err("argumen kurang, tulis kata lalu nama file");
                }
                let kata = args[1].clone();
                let nama_file = args[2].clone();
                Ok(Config { kata, nama_file })
            }
        }

        pub fn run(config: Config) -> Result<(), Box<dyn Error>> {
            let isi = fs::read_to_string(config.nama_file)?;
            for baris in cari_baris(&config.kata, &isi) {
                println!("{baris}");
            }
            Ok(())
        }

        pub fn cari_baris<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
            let mut hasil = Vec::new();
            for baris in isi.lines() {
                if baris.contains(kata) {
                    hasil.push(baris);
                }
            }
            hasil
        }

        #[cfg(test)]
        mod tests;
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.24s
             Running unittests src/lib.rs (target/debug/build/cari/16cf1ae186b6c84b/out/cari-16cf1ae186b6c84b)

        running 1 test
        test tests::satu_baris ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

             Running unittests src/main.rs (target/debug/build/cari/3dc7038bb4690d01/out/cari-3dc7038bb4690d01)

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests cari

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        $ cargo run -- susu catatan.txt
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/cari susu catatan.txt\`
        Kopi susu dingin tanpa gula
        $ cargo run -- latte catatan.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari latte catatan.txt\`
        Es latte gula aren dibungkus
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Test hijau. Keluaran `cargo test` kini punya bagian untuk `src/lib.rs` dan bagian kosong untuk `src/main.rs`, karena package ini berisi dua crate. Programnya benar-benar mencari. Kata susu menemukan satu baris. Kata latte juga hanya satu baris, Es latte gula aren dibungkus, karena `contains` membedakan huruf besar dan kecil, dan baris pertama ditulis Latte dengan L besar.',
      ),

      h2('3. Mengabaikan huruf besar dan kecil'),
      p(
        'Bu Rina ingin menemukan keduanya. Fitur ini dipilih lewat environment variable, cara yang dipakai Rust Book, supaya pemakai bisa menyalakannya sekali untuk banyak pencarian. Mulai dari test untuk dua perilaku, yang lama tetap membedakan huruf, yang baru mengabaikannya.',
      ),
      code(
        'rust',
        `
        use super::*;

        #[test]
        fn satu_baris() {
            let kata = "susu";
            let isi = "Latte panas
        Kopi susu dingin
        Teh tarik";
            assert_eq!(cari_baris(kata, isi), vec!["Kopi susu dingin"]);
        }

        #[test]
        fn peka_kapital() {
            let kata = "latte";
            let isi = "Latte panas
        Es latte dingin
        Teh tarik";
            assert_eq!(cari_baris(kata, isi), vec!["Es latte dingin"]);
        }

        #[test]
        fn abaikan_kapital() {
            let kata = "LaTTe";
            let isi = "Latte panas
        Es latte dingin
        Teh tarik";
            assert_eq!(
                cari_abaikan_kapital(kata, isi),
                vec!["Latte panas", "Es latte dingin"]
            );
        }
        `,
        { filename: 'src/tests.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
        error[E0425]: cannot find function \`cari_abaikan_kapital\` in this scope
          --> src/tests.rs:28:9
           |
        28 |         cari_abaikan_kapital(kata, isi),
           |         ^^^^^^^^^^^^^^^^^^^^ not found in this scope

        For more information about this error, try \`rustc --explain E0425\`.
        error: could not compile \`cari\` (lib test) due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Merah lagi, kali ini sebelum test berjalan, karena `cari_abaikan_kapital` belum ada. Error compiler juga sah sebagai langkah merah, asalkan alasannya memang yang kita duga. Tulis fungsinya, lalu sambungkan ke `Config` dan `run`.',
      ),
      code(
        'rust',
        `
        use std::env;
        use std::error::Error;
        use std::fs;

        pub struct Config {
            pub kata: String,
            pub nama_file: String,
            pub abaikan_kapital: bool,
        }

        impl Config {
            pub fn build(args: &[String]) -> Result<Config, &'static str> {
                if args.len() < 3 {
                    return Err("argumen kurang, tulis kata lalu nama file");
                }
                let kata = args[1].clone();
                let nama_file = args[2].clone();
                let abaikan_kapital = env::var("IGNORE_CASE").is_ok();
                Ok(Config {
                    kata,
                    nama_file,
                    abaikan_kapital,
                })
            }
        }

        pub fn run(config: Config) -> Result<(), Box<dyn Error>> {
            let isi = fs::read_to_string(config.nama_file)?;
            let hasil = if config.abaikan_kapital {
                cari_abaikan_kapital(&config.kata, &isi)
            } else {
                cari_baris(&config.kata, &isi)
            };
            for baris in hasil {
                println!("{baris}");
            }
            Ok(())
        }

        pub fn cari_baris<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
            let mut hasil = Vec::new();
            for baris in isi.lines() {
                if baris.contains(kata) {
                    hasil.push(baris);
                }
            }
            hasil
        }

        pub fn cari_abaikan_kapital<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
            let kata = kata.to_lowercase();
            let mut hasil = Vec::new();
            for baris in isi.lines() {
                if baris.to_lowercase().contains(&kata) {
                    hasil.push(baris);
                }
            }
            hasil
        }

        #[cfg(test)]
        mod tests;
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running unittests src/lib.rs (target/debug/build/cari/16cf1ae186b6c84b/out/cari-16cf1ae186b6c84b)

        running 3 tests
        test tests::abaikan_kapital ... ok
        test tests::peka_kapital ... ok
        test tests::satu_baris ... ok

        test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

             Running unittests src/main.rs (target/debug/build/cari/3dc7038bb4690d01/out/cari-3dc7038bb4690d01)

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests cari

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        $ cargo run -- latte catatan.txt
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/cari latte catatan.txt\`
        Es latte gula aren dibungkus
        $ IGNORE_CASE=1 cargo run -- latte catatan.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari latte catatan.txt\`
        Latte panas dua gelas untuk meja tiga
        Es latte gula aren dibungkus
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ketiga test hijau. Tanpa variabel, hasilnya tetap satu baris. Dengan `IGNORE_CASE=1` di depan perintah, kedua baris latte ditemukan. `cari_abaikan_kapital` mengubah kata yang dicari dan setiap baris menjadi huruf kecil dengan `to_lowercase` sebelum membandingkannya. Rust Book mencatat bahwa `to_lowercase` membuat `String` baru, karena teks aslinya mungkin tidak memuat huruf kecil yang dibutuhkan. Karena itulah `contains` menerima `&kata`, pinjaman dari `String` itu.',
      ),
      p(
        '`env::var("IGNORE_CASE")` mengembalikan `Ok` berisi nilainya bila variabel itu ada, atau `Err` bila tidak. Program ini hanya peduli ada atau tidak, jadi cukup `is_ok`. Artinya `IGNORE_CASE=0` pun akan menyalakan fitur ini, dan program sungguhan mungkin ingin memeriksa nilainya juga.',
      ),

      h2('Coba sendiri'),
      p(
        'Cari kata PANAS dengan huruf besar semua, sekali tanpa `IGNORE_CASE` dan sekali dengan. Tebak dulu berapa baris di setiap percobaan.',
      ),
      code(
        'text',
        `
        $ cargo run -- PANAS catatan.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari PANAS catatan.txt\`
        $ IGNORE_CASE=1 cargo run -- PANAS catatan.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari PANAS catatan.txt\`
        Latte panas dua gelas untuk meja tiga
        Americano panas untuk Bu Rina
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tanpa variabel tidak ada satu baris pun, karena tidak ada baris yang memuat PANAS dengan huruf besar. Program tidak mencetak apa pun, dan itu bukan error. Dengan variabel, dua baris yang memuat panas ditemukan. Perhatikan bahwa hasil tetap mencetak baris aslinya, bukan versi huruf kecilnya, karena `to_lowercase` hanya dipakai untuk membandingkan.',
      ),

      h2('Rangkuman'),
      ul(
        '`Config` dan `run` di library dengan `pub`, dan `main.rs` hanya membaca argumen serta menangani error. Logika di library bisa diuji.',
        "`cari_baris` memakai `lines` dan `contains`, dan lifetime `'a` menyatakan bahwa hasilnya berisi potongan dari `isi`.",
        'Test ditulis lebih dulu. Error compiler karena fungsi belum ada juga sah sebagai langkah merah.',
        '`env::var` membaca environment variable dan mengembalikan `Result`. `NAMA=nilai` di depan perintah memberinya hanya untuk perintah itu.',
        'Hasil ditulis ke stdout dengan `println!`, pesan error ke stderr dengan `eprintln!`, supaya hasil bisa dialihkan ke file dengan `>` tanpa ikut menyimpan error.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin menyimpan hasil pencarian ke file untuk dicetak. Dimas menunjukkan pengalihan dengan `>`, tetapi untuk percobaan pertama ia lupa menulis argumennya.',
      ),
      code(
        'text',
        `
        $ cargo run > hasil.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari\`
        $ cat hasil.txt
        Masalah membaca argumen: argumen kurang, tulis kata lalu nama file
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di layar hanya ada baris Cargo, dan pesan error-nya justru tersimpan di `hasil.txt`. Rust Book memakai percobaan yang sama. `println!` selalu menulis ke stdout, dan `>` mengirim stdout ke file, sehingga pemakai tidak melihat bahwa programnya gagal, dan file hasil berisi sesuatu yang bukan hasil. Baris Finished dan Running tetap di layar karena Cargo menulis pesannya sendiri ke stderr.',
      ),
      p(
        'Untungnya semua pesan error ada di satu tempat, `main`, berkat perapian di sub-bab 6.3. Ganti kedua `println!` di sana dengan `eprintln!`.',
      ),
      code(
        'rust',
        `
        use std::env;
        use std::process;

        use cari::Config;

        fn main() {
            let args: Vec<String> = env::args().collect();

            let config = Config::build(&args).unwrap_or_else(|err| {
                eprintln!("Masalah membaca argumen: {err}");
                process::exit(1);
            });

            if let Err(e) = cari::run(config) {
                eprintln!("Aplikasi error: {e}");
                process::exit(1);
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run > hasil.txt
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/cari\`
        Masalah membaca argumen: argumen kurang, tulis kata lalu nama file
        $ cargo run -- latte catatan.txt > hasil.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari latte catatan.txt\`
        $ cat hasil.txt
        Es latte gula aren dibungkus
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini pesan error muncul di layar walaupun stdout dialihkan. Pencarian yang berhasil tidak menampilkan apa pun selain baris Cargo, karena hasilnya masuk ke `hasil.txt`, dan `cat` membuktikannya. Inilah perilaku yang diharapkan dari program command line, hasil dan error tidak pernah tercampur.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'left `[]`, right `["Kopi susu dingin"]`',
            'Fungsi pencarian masih kosong',
            'Isi dengan `lines` dan `contains`',
          ],
          [
            '`cannot find function` `cari_abaikan_kapital` `in this scope` di test',
            'Test ditulis sebelum fungsinya, seperti yang disengaja',
            'Tulis fungsinya di `src/lib.rs`',
          ],
          [
            'Kata dengan huruf besar tidak menemukan apa pun',
            '`contains` membedakan huruf besar dan kecil',
            '`IGNORE_CASE=1` di depan perintah',
          ],
          [
            'Pesan error masuk ke file hasil, layar kosong',
            'Error dicetak dengan `println!`',
            'Pakai `eprintln!` untuk semua pesan error',
          ],
        ],
      ),
      p(
        'Dua gejala terakhir bukan pesan dari compiler, dan tidak ada test yang menangkapnya. Keduanya ditemukan dengan menjalankan program seperti pemakai menjalankannya. Untuk program command line, cobalah selalu sekali dengan keluaran yang dialihkan.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyalin setiap baris yang cocok ke `String` baru',
            'Terasa aman dari masalah lifetime',
            "Tidak perlu. `Vec<&'a str>` meminjam dari `isi` tanpa salinan",
          ],
          [
            'Mengubah huruf kecil hanya pada baris, bukan pada kata yang dicari',
            'Barisnya yang dibandingkan',
            'Kata dengan huruf besar tidak pernah cocok. Ubah keduanya',
          ],
          [
            'Mengira `IGNORE_CASE=0` mematikan fitur',
            'Nol terdengar seperti tidak',
            '`is_ok` hanya memeriksa ada atau tidak, jadi nilai apa pun menyalakannya',
          ],
          [
            'Mencetak semua pesan dengan `println!`',
            'Semuanya tampil di layar saat dicoba',
            'Begitu stdout dialihkan, pesan error ikut masuk ke file',
          ],
        ],
      ),
      p(
        'Kesalahan kedua mudah terlewat karena test pertama memakai kata huruf kecil. Test `abaikan_kapital` sengaja memakai LaTTe dengan huruf campuran supaya kesalahan itu tertangkap. Memilih masukan test yang menyulitkan adalah bagian dari menulis test yang baik.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Program `cari` sudah lengkap. Sub-bab 6.5 menulis ulang `Config::build` dan kedua fungsi pencarian dengan iterator dari sub-bab 6.2, menghapus salinan `clone`, dan memastikan perilakunya tetap sama dengan test yang sudah ada.',
      ),

      references(
        {
          label: 'Adding Functionality with Test Driven Development',
          href: 'https://doc.rust-lang.org/stable/book/ch12-04-testing-the-librarys-functionality.html',
          source: 'The Rust Programming Language',
          note: 'Fungsi search, lifetime pada hasilnya, lines, dan contains',
        },
        {
          label: 'Working with Environment Variables',
          href: 'https://doc.rust-lang.org/stable/book/ch12-05-working-with-environment-variables.html',
          source: 'The Rust Programming Language',
          note: 'IGNORE_CASE, var dari env, dan to_lowercase',
        },
        {
          label: 'Redirecting Errors to Standard Error',
          href: 'https://doc.rust-lang.org/stable/book/ch12-06-writing-to-stderr-instead-of-stdout.html',
          source: 'The Rust Programming Language',
          note: 'stdout, stderr, eprintln, dan pengalihan ke file',
        },
      ),
    ],
  ),
  written(
    'menulis-ulang-dengan-iterator',
    'Menulis Ulang dengan Iterator',
    17,
    'Menulis ulang program cari dengan iterator, build milik Config yang menerima args dari env langsung sehingga clone tidak dibutuhkan, fungsi pencarian dengan filter dan collect tanpa vector perantara, test lama sebagai penjaga perilaku, perbandingan kecepatan for dan iterator menurut Rust Book, serta test untuk build milik Config yang menangkap argumen pertama yang lupa dilewati.',
    [
      p(
        'Program `cari` dari sub-bab 6.4 sudah bekerja dan sudah dijaga tiga test. Tetapi dua bagiannya masih ditulis dengan cara sebelum kamu mengenal iterator. `Config::build` menerima slice argumen lalu menyalin setiap argumen dengan `clone`, dan kedua fungsi pencarian memakai vector `hasil` yang diisi dalam perulangan. Rust Book menutup proyek `minigrep` dengan menulis ulang kedua bagian itu dengan iterator.',
      ),
      p(
        'Ini adalah refactor dalam arti sub-bab 5.4, mengubah susunan kode tanpa mengubah perilakunya. Test dari sub-bab 6.4 akan menjadi bukti bahwa perilakunya memang tidak berubah. Sub-bab ini juga menjawab pertanyaan yang wajar muncul, apakah iterator membuat program lebih lambat dari perulangan biasa.',
      ),

      terms(
        {
          term: '`impl Iterator<Item = String>`',
          meaning:
            'Tipe parameter yang dibaca, tipe apa saja yang mengimplementasikan trait `Iterator` dengan elemen `String`. Ini `impl Trait` dari sub-bab 4.3, dan `Item = String` menyebut tipe elemen yang dihasilkan `next`. `env::args()` memenuhinya, begitu juga `into_iter` dari sebuah `Vec<String>`.',
        },
        {
          term: 'mutable state',
          meaning:
            'Data yang diubah selama program berjalan, seperti vector `hasil` yang diisi dalam perulangan. Rust Book menyebut gaya pemrograman fungsional berusaha mengurangi mutable state supaya kode lebih jelas.',
        },
        {
          term: 'zero-cost abstraction',
          meaning:
            'Istilah Rust Book untuk fitur tingkat tinggi yang tidak menambah biaya saat program berjalan, karena di-compile menjadi kode yang kurang lebih sama dengan yang akan kamu tulis sendiri di tingkat rendah. Rust Book menyebut iterator sebagai salah satunya.',
        },
      ),

      h2('1. Membangun Config tanpa clone'),
      code(
        'text',
        `
        $ cargo new cari
            Creating binary (application) \`cari\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd cari
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'text',
        `
        Latte panas dua gelas untuk meja tiga
        Kopi susu dingin tanpa gula
        Es latte gula aren dibungkus
        Americano panas untuk Bu Rina
        Teh tarik dingin
        `,
        { filename: 'catatan.txt' },
      ),
      p(
        'Kenapa versi lama perlu `clone`? Ia menerima `&[String]`, pinjaman ke vector milik `main`. `Config` harus memiliki teksnya sendiri, jadi setiap argumen disalin. `env::args()` sendiri sudah menghasilkan `String` yang dimiliki, dan bila `Config::build` menerima iteratornya langsung, ia bisa mengambil ownership setiap `String` tanpa menyalin. `main` tidak perlu `collect` lagi.',
      ),
      code(
        'rust',
        `
        use std::env;
        use std::process;

        use cari::Config;

        fn main() {
            let config = Config::build(env::args()).unwrap_or_else(|err| {
                eprintln!("Masalah membaca argumen: {err}");
                process::exit(1);
            });

            if let Err(e) = cari::run(config) {
                eprintln!("Aplikasi error: {e}");
                process::exit(1);
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'rust',
        `
        impl Config {
            pub fn build(mut args: impl Iterator<Item = String>) -> Result<Config, &'static str> {
                args.next();

                let kata = match args.next() {
                    Some(arg) => arg,
                    None => return Err("tidak ada kata yang dicari"),
                };
                let nama_file = match args.next() {
                    Some(arg) => arg,
                    None => return Err("tidak ada nama file"),
                };
                let abaikan_kapital = env::var("IGNORE_CASE").is_ok();
                Ok(Config {
                    kata,
                    nama_file,
                    abaikan_kapital,
                })
            }
        }

        `,
      ),
      p(
        'Bacalah dari atas. Parameter `mut args` harus `mut`, karena `next` mengubah posisi iterator, seperti di sub-bab 6.2. Panggilan `next` pertama dibuang, karena elemen pertama adalah nama program. Panggilan kedua dan ketiga mengambil kata dan nama file. Setiap `next` mengembalikan `Option`, sehingga argumen yang kurang ditangani dengan `match` biasa, dan setiap argumen kini punya pesan error sendiri, tidak seperti pemeriksaan `len` yang lama.',
      ),

      h2('2. Mencari tanpa vector perantara'),
      p(
        'Fungsi pencarian lama punya tiga langkah, buat vector kosong, ulangi setiap baris, simpan yang cocok. Dengan iterator, ketiganya menjadi satu kalimat, ambil setiap baris, saring yang memuat kata, kumpulkan. Ini file `src/lib.rs` lengkap dengan kedua perubahan.',
      ),
      code(
        'rust',
        `
        use std::env;
        use std::error::Error;
        use std::fs;

        pub struct Config {
            pub kata: String,
            pub nama_file: String,
            pub abaikan_kapital: bool,
        }

        impl Config {
            pub fn build(mut args: impl Iterator<Item = String>) -> Result<Config, &'static str> {
                args.next();

                let kata = match args.next() {
                    Some(arg) => arg,
                    None => return Err("tidak ada kata yang dicari"),
                };
                let nama_file = match args.next() {
                    Some(arg) => arg,
                    None => return Err("tidak ada nama file"),
                };
                let abaikan_kapital = env::var("IGNORE_CASE").is_ok();
                Ok(Config {
                    kata,
                    nama_file,
                    abaikan_kapital,
                })
            }
        }

        pub fn run(config: Config) -> Result<(), Box<dyn Error>> {
            let isi = fs::read_to_string(config.nama_file)?;
            let hasil = if config.abaikan_kapital {
                cari_abaikan_kapital(&config.kata, &isi)
            } else {
                cari_baris(&config.kata, &isi)
            };
            for baris in hasil {
                println!("{baris}");
            }
            Ok(())
        }

        pub fn cari_baris<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
            isi.lines().filter(|baris| baris.contains(kata)).collect()
        }

        pub fn cari_abaikan_kapital<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
            let kata = kata.to_lowercase();
            isi.lines()
                .filter(|baris| baris.to_lowercase().contains(&kata))
                .collect()
        }

        #[cfg(test)]
        mod tests;
        `,
        { filename: 'src/lib.rs' },
      ),
      p(
        'Rust Book menyebut dua keuntungannya. Kodenya lebih ringkas dan langsung menyebut tujuan, bukan langkah-langkahnya. Vector `hasil` yang diubah-ubah juga hilang, dan menurut Rust Book berkurangnya mutable state bisa membuka jalan untuk mencari secara paralel di masa depan, karena tidak ada lagi satu vector yang harus dijaga dari akses bersamaan.',
      ),
      p(
        'Tidak ada test baru. Test lama dari sub-bab 6.4 dipakai apa adanya, karena tugas mereka sekarang adalah membuktikan bahwa perilakunya tidak berubah.',
      ),
      code(
        'rust',
        `
        use super::*;

        #[test]
        fn satu_baris() {
            let kata = "susu";
            let isi = "Latte panas
        Kopi susu dingin
        Teh tarik";
            assert_eq!(cari_baris(kata, isi), vec!["Kopi susu dingin"]);
        }

        #[test]
        fn peka_kapital() {
            let kata = "latte";
            let isi = "Latte panas
        Es latte dingin
        Teh tarik";
            assert_eq!(cari_baris(kata, isi), vec!["Es latte dingin"]);
        }

        #[test]
        fn abaikan_kapital() {
            let kata = "LaTTe";
            let isi = "Latte panas
        Es latte dingin
        Teh tarik";
            assert_eq!(
                cari_abaikan_kapital(kata, isi),
                vec!["Latte panas", "Es latte dingin"]
            );
        }
        `,
        { filename: 'src/tests.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.32s
             Running unittests src/lib.rs (target/debug/build/cari/16cf1ae186b6c84b/out/cari-16cf1ae186b6c84b)

        running 3 tests
        test tests::abaikan_kapital ... ok
        test tests::peka_kapital ... ok
        test tests::satu_baris ... ok

        test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

             Running unittests src/main.rs (target/debug/build/cari/3dc7038bb4690d01/out/cari-3dc7038bb4690d01)

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests cari

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        $ cargo run -- latte catatan.txt
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/cari latte catatan.txt\`
        Es latte gula aren dibungkus
        $ IGNORE_CASE=1 cargo run -- latte catatan.txt
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari latte catatan.txt\`
        Latte panas dua gelas untuk meja tiga
        Es latte gula aren dibungkus
        $ cargo run -- latte
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/cari latte\`
        Masalah membaca argumen: tidak ada nama file
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ketiga test hijau, dan hasil program sama dengan sub-bab 6.4. Satu hal berubah dengan sengaja, pesan untuk argumen yang kurang kini menyebut yang mana yang hilang, tidak ada nama file.',
      ),

      h2('3. Apakah iterator lebih lambat?'),
      p(
        'Kode dengan `filter` dan closure terlihat lebih banyak lapisannya dibanding perulangan `for`, jadi wajar bila terdengar lebih lambat. Rust Book mengukurnya. Fungsi pencarian versi `for` dan versi iterator dijalankan untuk mencari kata the di seluruh teks novel The Adventures of Sherlock Holmes. Versi `for` membutuhkan sekitar 19,6 juta nanodetik per putaran, dan versi iterator sekitar 19,2 juta. Kesimpulan Rust Book, kecepatan keduanya mirip.',
      ),
      p(
        'Rust Book juga mengingatkan bahwa pengukuran itu bukan bukti bahwa keduanya setara dalam segala keadaan, melainkan gambaran umum. Penjelasannya adalah zero-cost abstraction. Iterator di-compile menjadi kode yang kurang lebih sama dengan perulangan yang ditulis tangan, mirip monomorphization pada generic di sub-bab 4.1. Jadi pilih bentuk yang paling jelas dibaca, tanpa khawatir soal kecepatan.',
      ),

      h2('Coba sendiri'),
      p(
        'Versi lama memeriksa argumen yang kurang di dalam `main` lewat program yang dijalankan. Kini `Config::build` menerima iterator apa saja, sehingga bisa diuji langsung dengan `Vec<String>` biasa. Tambahkan test bahwa dua argumen saja ditolak.',
      ),
      code(
        'rust',
        `
        use super::*;

        #[test]
        fn satu_baris() {
            let kata = "susu";
            let isi = "Latte panas
        Kopi susu dingin
        Teh tarik";
            assert_eq!(cari_baris(kata, isi), vec!["Kopi susu dingin"]);
        }

        #[test]
        fn peka_kapital() {
            let kata = "latte";
            let isi = "Latte panas
        Es latte dingin
        Teh tarik";
            assert_eq!(cari_baris(kata, isi), vec!["Es latte dingin"]);
        }

        #[test]
        fn abaikan_kapital() {
            let kata = "LaTTe";
            let isi = "Latte panas
        Es latte dingin
        Teh tarik";
            assert_eq!(
                cari_abaikan_kapital(kata, isi),
                vec!["Latte panas", "Es latte dingin"]
            );
        }

        #[test]
        fn argumen_kurang() {
            let args = vec![String::from("cari"), String::from("latte")];
            assert!(Config::build(args.into_iter()).is_err());
        }
        `,
        { filename: 'src/tests.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.13s
             Running unittests src/lib.rs (target/debug/build/cari/16cf1ae186b6c84b/out/cari-16cf1ae186b6c84b)

        running 4 tests
        test tests::argumen_kurang ... ok
        test tests::peka_kapital ... ok
        test tests::abaikan_kapital ... ok
        test tests::satu_baris ... ok

        test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

             Running unittests src/main.rs (target/debug/build/cari/3dc7038bb4690d01/out/cari-3dc7038bb4690d01)

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests cari

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`args.into_iter()` mengubah vector menjadi iterator `String`, persis jenis yang diminta `Config::build`. Inilah manfaat tambahan dari `impl Iterator`. Fungsi yang dulu hanya bisa diuji dengan menjalankan program kini bisa diuji seperti fungsi biasa.',
      ),

      h2('Rangkuman'),
      ul(
        '`Config::build` menerima `impl Iterator<Item = String>`, sehingga `main` mengirim `env::args()` langsung dan setiap argumen diambil tanpa `clone`.',
        'Panggilan `next` pertama membuang nama program, dan setiap argumen berikutnya ditangani dengan `match` pada `Option`.',
        '`lines`, `filter`, dan `collect` menggantikan vector perantara dan perulangan, dengan perilaku yang dibuktikan sama oleh test lama.',
        'Menurut pengukuran Rust Book, versi `for` dan iterator punya kecepatan yang mirip. Iterator adalah zero-cost abstraction.',
        'Parameter `impl Iterator` membuat fungsi yang membaca argumen bisa diuji dengan `Vec<String>` biasa.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Saat merapikan `Config::build`, Dimas menghapus baris `args.next();` yang terlihat tidak melakukan apa-apa, karena hasilnya tidak disimpan ke mana pun, lalu mencoba programnya.',
      ),
      code(
        'rust',
        `
        use std::env;
        use std::error::Error;
        use std::fs;

        pub struct Config {
            pub kata: String,
            pub nama_file: String,
            pub abaikan_kapital: bool,
        }

        impl Config {
            pub fn build(mut args: impl Iterator<Item = String>) -> Result<Config, &'static str> {
                let kata = match args.next() {
                    Some(arg) => arg,
                    None => return Err("tidak ada kata yang dicari"),
                };
                let nama_file = match args.next() {
                    Some(arg) => arg,
                    None => return Err("tidak ada nama file"),
                };
                let abaikan_kapital = env::var("IGNORE_CASE").is_ok();
                Ok(Config {
                    kata,
                    nama_file,
                    abaikan_kapital,
                })
            }
        }

        pub fn run(config: Config) -> Result<(), Box<dyn Error>> {
            let isi = fs::read_to_string(config.nama_file)?;
            let hasil = if config.abaikan_kapital {
                cari_abaikan_kapital(&config.kata, &isi)
            } else {
                cari_baris(&config.kata, &isi)
            };
            for baris in hasil {
                println!("{baris}");
            }
            Ok(())
        }

        pub fn cari_baris<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
            isi.lines().filter(|baris| baris.contains(kata)).collect()
        }

        pub fn cari_abaikan_kapital<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
            let kata = kata.to_lowercase();
            isi.lines()
                .filter(|baris| baris.to_lowercase().contains(&kata))
                .collect()
        }

        #[cfg(test)]
        mod tests;
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo run -- latte catatan.txt
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.15s
             Running \`target/debug/cari latte catatan.txt\`
        Aplikasi error: No such file or directory (os error 2)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'File tidak ditemukan, padahal catatan.txt ada dan argumennya benar. Pesannya menyesatkan, karena ia jujur menyebut ada file yang tidak ada, tanpa menyebut file mana yang dicoba. Jalankan test.',
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.13s
             Running unittests src/lib.rs (target/debug/build/cari/16cf1ae186b6c84b/out/cari-16cf1ae186b6c84b)

        running 4 tests
        test tests::abaikan_kapital ... ok
        test tests::peka_kapital ... ok
        test tests::argumen_kurang ... FAILED
        test tests::satu_baris ... ok

        failures:

        ---- tests::argumen_kurang stdout ----

        thread 'tests::argumen_kurang' (2116) panicked at src/tests.rs:36:5:
        assertion failed: Config::build(args.into_iter()).is_err()
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace


        failures:
            tests::argumen_kurang

        test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Test `argumen_kurang` dari bagian Coba sendiri ikut merah. Ia menangkap bahwa ada yang salah, tetapi pesannya hanya menyebut assertion yang gagal, `Config::build` tidak menolak dua argumen, tanpa menyebut kenapa. Seperti studi kasus sub-bab 5.4, tulis test yang menunjuk tepat ke perilaku yang diharapkan, kata dan nama file diambil dari posisi yang benar. Jalankan hanya test itu dengan filter nama dari sub-bab 5.3.',
      ),
      code(
        'rust',
        `
        use super::*;

        #[test]
        fn satu_baris() {
            let kata = "susu";
            let isi = "Latte panas
        Kopi susu dingin
        Teh tarik";
            assert_eq!(cari_baris(kata, isi), vec!["Kopi susu dingin"]);
        }

        #[test]
        fn peka_kapital() {
            let kata = "latte";
            let isi = "Latte panas
        Es latte dingin
        Teh tarik";
            assert_eq!(cari_baris(kata, isi), vec!["Es latte dingin"]);
        }

        #[test]
        fn abaikan_kapital() {
            let kata = "LaTTe";
            let isi = "Latte panas
        Es latte dingin
        Teh tarik";
            assert_eq!(
                cari_abaikan_kapital(kata, isi),
                vec!["Latte panas", "Es latte dingin"]
            );
        }

        #[test]
        fn argumen_kurang() {
            let args = vec![String::from("cari"), String::from("latte")];
            assert!(Config::build(args.into_iter()).is_err());
        }

        #[test]
        fn config_dari_argumen() {
            let args = vec![
                String::from("cari"),
                String::from("latte"),
                String::from("catatan.txt"),
            ];
            let config = Config::build(args.into_iter()).unwrap();
            assert_eq!(config.kata, "latte");
            assert_eq!(config.nama_file, "catatan.txt");
        }
        `,
        { filename: 'src/tests.rs' },
      ),
      code(
        'text',
        `
        $ cargo test config
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running unittests src/lib.rs (target/debug/build/cari/16cf1ae186b6c84b/out/cari-16cf1ae186b6c84b)

        running 1 test
        test tests::config_dari_argumen ... FAILED

        failures:

        ---- tests::config_dari_argumen stdout ----

        thread 'tests::config_dari_argumen' (2211) panicked at src/tests.rs:47:5:
        assertion \`left == right\` failed
          left: "cari"
         right: "latte"
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace


        failures:
            tests::config_dari_argumen

        test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 4 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini left `"cari"` langsung menunjuk masalahnya. Elemen pertama vector, yang mewakili nama program, terbaca sebagai kata yang dicari. Tanpa `next` yang membuangnya, semua argumen tergeser satu. Saat program dijalankan, kata menjadi `target/debug/cari` dan nama file menjadi latte, itulah file yang tidak ditemukan. Kembalikan `args.next();`, kali ini dengan keyakinan bahwa baris itu memang perlu, karena dua test akan merah bila ia hilang lagi.',
      ),
      code(
        'rust',
        `
        use std::env;
        use std::error::Error;
        use std::fs;

        pub struct Config {
            pub kata: String,
            pub nama_file: String,
            pub abaikan_kapital: bool,
        }

        impl Config {
            pub fn build(mut args: impl Iterator<Item = String>) -> Result<Config, &'static str> {
                args.next();

                let kata = match args.next() {
                    Some(arg) => arg,
                    None => return Err("tidak ada kata yang dicari"),
                };
                let nama_file = match args.next() {
                    Some(arg) => arg,
                    None => return Err("tidak ada nama file"),
                };
                let abaikan_kapital = env::var("IGNORE_CASE").is_ok();
                Ok(Config {
                    kata,
                    nama_file,
                    abaikan_kapital,
                })
            }
        }

        pub fn run(config: Config) -> Result<(), Box<dyn Error>> {
            let isi = fs::read_to_string(config.nama_file)?;
            let hasil = if config.abaikan_kapital {
                cari_abaikan_kapital(&config.kata, &isi)
            } else {
                cari_baris(&config.kata, &isi)
            };
            for baris in hasil {
                println!("{baris}");
            }
            Ok(())
        }

        pub fn cari_baris<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
            isi.lines().filter(|baris| baris.contains(kata)).collect()
        }

        pub fn cari_abaikan_kapital<'a>(kata: &str, isi: &'a str) -> Vec<&'a str> {
            let kata = kata.to_lowercase();
            isi.lines()
                .filter(|baris| baris.to_lowercase().contains(&kata))
                .collect()
        }

        #[cfg(test)]
        mod tests;
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.15s
             Running unittests src/lib.rs (target/debug/build/cari/16cf1ae186b6c84b/out/cari-16cf1ae186b6c84b)

        running 5 tests
        test tests::argumen_kurang ... ok
        test tests::abaikan_kapital ... ok
        test tests::peka_kapital ... ok
        test tests::config_dari_argumen ... ok
        test tests::satu_baris ... ok

        test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

             Running unittests src/main.rs (target/debug/build/cari/3dc7038bb4690d01/out/cari-3dc7038bb4690d01)

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests cari

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        $ cargo run -- latte catatan.txt
           Compiling cari v0.1.0 (/home/dimas/belajar-rust/cari)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/cari latte catatan.txt\`
        Es latte gula aren dibungkus
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kelima test hijau dan programnya kembali menemukan latte. Baris yang terlihat tidak melakukan apa-apa justru punya tugas penting, dan tanpa test, satu-satunya penjaganya adalah ingatan orang yang menulisnya. Bila baris seperti itu dipertahankan, komentar singkat yang menjelaskan alasannya juga membantu pembaca berikutnya.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Aplikasi error: No such file or directory (os error 2)` dengan argumen yang benar',
            'Nama program tidak dilewati, sehingga semua argumen tergeser satu',
            'Panggil `args.next()` sekali sebelum mengambil kata',
          ],
          [
            'left `"cari"`, right `"latte"` di test `Config::build`',
            'Bug yang sama, kini tertangkap test',
            'Sama, lalu simpan test itu',
          ],
          [
            '`Masalah membaca argumen: tidak ada nama file`',
            'Hanya satu argumen yang diberikan',
            'Tulis kata lalu nama file',
          ],
        ],
      ),
      p(
        'Error pertama paling mahal, karena pesannya benar tetapi menunjuk ke arah yang salah. Pesan error yang menyebut nilai yang dicoba, misalnya nama file, akan membuatnya langsung terlihat. Itu perbaikan kecil yang layak dipertimbangkan untuk `run`.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghapus `args.next();` karena hasilnya tidak dipakai',
            'Terlihat seperti baris mati',
            'Baris itu membuang nama program. Tanpanya semua argumen tergeser',
          ],
          [
            'Lupa `mut` pada parameter `args`',
            'Variabelnya tidak terlihat diubah',
            '`next` mengubah posisi iterator, jadi `args` harus `mut`',
          ],
          [
            'Refactor tanpa menjalankan test',
            'Perubahannya kecil',
            'Tidak ada bukti perilakunya tetap sama',
          ],
          [
            'Menganggap semua test hijau berarti tidak ada bug',
            'Tidak ada yang merah',
            'Test hanya menjaga yang diuji. Tanpa test `Config::build`, baris yang hilang hanya ketahuan saat program dicoba',
          ],
        ],
      ),
      p(
        'Kesalahan keempat menutup bab ini dengan pelajaran yang sama seperti sub-bab 5.1. Test adalah alat yang sangat kuat, tetapi ia hanya melihat apa yang diminta untuk dilihat. Saat menemukan bug yang lolos, tambahkan test untuknya, dan cakupan test tumbuh dari bug-bug nyata.',
      ),
      callout(
        'info',
        'Rust Menengah selesai',
        'Enam bab ini membawamu dari koleksi sampai program command line yang teruji, dengan error handling, module, generic, trait, lifetime, test, closure, dan iterator. Rust Mahir melanjutkan dengan smart pointer, concurrency, async, dan trait object yang beberapa kali muncul di saran compiler.',
      ),

      references(
        {
          label: 'Improving Our I/O Project',
          href: 'https://doc.rust-lang.org/stable/book/ch13-03-improving-our-io-project.html',
          source: 'The Rust Programming Language',
          note: 'build milik Config dengan iterator dan search dengan filter',
        },
        {
          label: 'Performance in Loops vs. Iterators',
          href: 'https://doc.rust-lang.org/stable/book/ch13-04-performance.html',
          source: 'The Rust Programming Language',
          note: 'Pengukuran for dan iterator, serta zero-cost abstraction',
        },
        {
          label: 'args',
          href: 'https://doc.rust-lang.org/stable/std/env/fn.args.html',
          source: 'Rust Standard Library',
          note: 'Iterator argumen program yang diawali nama program',
        },
      ),
    ],
  ),
];
