import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Mahir — Chapter 4, five lessons on trait objects and patterns.
 *
 * Trait objects with dyn, the state pattern written twice (once with trait objects as the Book
 * first shows it, once with states encoded as types), every place a pattern can appear,
 * refutability, and the full pattern syntax. The chapter follows chapters 18 and 19 of The Rust
 * Programming Language, with the Book's blog post and GUI examples retold around the Kopi Pagi
 * cashier. No crate from crates.io is used.
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh, which has no network.
 */
export const lessons: LessonDraft[] = [
  written(
    'trait-object',
    'Trait Object dengan dyn',
    21,
    'Menyimpan nilai dari tipe yang berbeda di balik satu trait, Box berisi dyn Trait sebagai tipe hasil yang menepati janji Rust Menengah, satu Vec untuk minuman, kue, dan voucher, reference ke trait object, kata kunci dyn yang wajib di edition 2024, perbandingan dengan generic lewat static dispatch dan dynamic dispatch, serta trait yang tidak dyn compatible dan ditolak E0038.',
    [
      p(
        'Layar kasir Kopi Pagi menampilkan semua yang dibeli seorang pelanggan dalam satu daftar. Ada minuman, ada kue, dan bulan depan Rina ingin menambahkan voucher potongan harga. Ketiganya tipe yang berbeda, dengan field yang berbeda, tetapi semuanya bisa diringkas menjadi satu baris struk. Masalahnya, `Vec` hanya bisa menampung satu tipe.',
      ),
      p(
        'Di Rust Dasar sub-bab 5.3, jalan keluar untuk banyak jenis nilai adalah enum, misalnya enum `Item` dengan varian `Minuman` dan `Kue`. Rust Book menyebut cara itu sangat baik bila semua jenisnya sudah diketahui saat program di-compile. Tetapi bagaimana kalau kode layar ditulis sebagai library, dan cabang Kopi Pagi di kota lain ingin menambahkan jenis item mereka sendiri tanpa mengubah library itu? Enum tidak bisa ditambah varian dari luar. Sub-bab ini membahas alat untuk situasi itu, yaitu trait object.',
      ),

      terms(
        {
          term: 'trait object',
          meaning:
            'Nilai yang hanya diketahui sebagai "sesuatu yang mengimplementasikan trait ini", tanpa diketahui tipe aslinya. Rust Book menjelaskan bahwa trait object menunjuk ke dua hal sekaligus, ke nilai aslinya dan ke sebuah tabel untuk mencari method tipe itu saat program berjalan.',
        },
        {
          term: '`dyn`',
          meaning:
            'Kata kunci yang ditulis di depan nama trait untuk menandai trait object, misalnya `dyn Ringkas`. Singkatan dari dynamic, karena method yang dipanggil baru ditentukan saat program berjalan.',
        },
        {
          term: '`Box<dyn Ringkas>`',
          meaning:
            'Trait object di dalam Box dari sub-bab 1.1. Box memiliki nilainya di heap, dan `dyn Ringkas` menyatakan bahwa isinya bisa tipe apa saja yang mengimplementasikan `Ringkas`. Rust Book menyebut trait object selalu dibuat lewat pointer, seperti reference atau Box.',
        },
        {
          term: 'static dispatch',
          meaning:
            'Pemanggilan method yang sudah dipastikan compiler saat compile. Inilah yang terjadi pada generic, karena compiler membuat salinan fungsi untuk setiap tipe konkret yang dipakai, proses yang di Rust Menengah sub-bab 4.1 disebut monomorphization.',
        },
        {
          term: 'dynamic dispatch',
          meaning:
            'Pemanggilan method yang baru dipastikan saat program berjalan, dengan mencari method di tabel milik trait object. Rust Book menyebut ada biaya kecil saat runtime dan compiler tidak bisa menyisipkan isi method langsung di tempat pemanggilannya.',
        },
        {
          term: 'dyn compatible',
          meaning:
            'Sifat trait yang boleh dipakai sebagai trait object. Tidak semua trait memenuhinya, dan aturannya ada di Rust Reference. Trait yang tidak memenuhinya ditolak dengan `E0038`.',
        },
      ),

      h2('1. Menepati janji Rust Menengah'),
      p(
        'Di Rust Menengah sub-bab 4.3, fungsi `menu_hari_ini` ingin mengembalikan wedang jahe saat hujan dan brownies saat cerah. Tipe hasilnya `impl Ringkas`, dan compiler menolak dengan `E0308` karena `impl Trait` hanya boleh mewakili satu tipe konkret. Saran `help` waktu itu menunjuk ke `Box<dyn Ringkas>`, dan janjinya dibahas di Rust Mahir. Sekarang saatnya.',
      ),
      code(
        'text',
        `
        $ cargo new layar-kasir
            Creating binary (application) \`layar-kasir\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd layar-kasir
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        trait Ringkas {
            fn ringkas(&self) -> String;
        }

        struct Minuman {
            nama: String,
            harga: u32,
        }

        struct Kue {
            nama: String,
            potong: u32,
            harga: u32,
        }

        impl Ringkas for Minuman {
            fn ringkas(&self) -> String {
                format!("{} {}", self.nama, self.harga)
            }
        }

        impl Ringkas for Kue {
            fn ringkas(&self) -> String {
                let total = self.potong * self.harga;
                format!("{} {} potong {}", self.nama, self.potong, total)
            }
        }

        fn menu_hari_ini(hujan: bool) -> Box<dyn Ringkas> {
            if hujan {
                Box::new(Minuman {
                    nama: String::from("Wedang jahe"),
                    harga: 16_000,
                })
            } else {
                Box::new(Kue {
                    nama: String::from("Brownies"),
                    potong: 1,
                    harga: 12_000,
                })
            }
        }

        fn main() {
            println!("Hujan: {}", menu_hari_ini(true).ringkas());
            println!("Cerah: {}", menu_hari_ini(false).ringkas());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling layar-kasir v0.1.0 (/home/dimas/belajar-rust/layar-kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.61s
             Running \`target/debug/layar-kasir\`
        Hujan: Wedang jahe 16000
        Cerah: Brownies 1 potong 12000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hanya dua hal yang berubah dari versi yang ditolak. Tipe hasilnya kini `Box<dyn Ringkas>`, dan setiap cabang memasukkan nilainya ke `Box::new`. Kedua cabang sekarang menghasilkan tipe yang sama, yaitu Box berisi trait object, walaupun isi Box di cabang pertama `Minuman` dan di cabang kedua `Kue`.',
      ),
      p(
        'Saat `main` memanggil `.ringkas()`, Rust tidak tahu apakah isi Box itu minuman atau kue. Ia melihat tabel yang ikut tersimpan di trait object, menemukan method `ringkas` milik tipe aslinya, lalu memanggilnya. Karena itu baris pertama memakai format minuman dan baris kedua memakai format kue, yang menghitung total potongan.',
      ),
      p(
        'Kenapa harus lewat Box, bukan langsung `dyn Ringkas`? Minuman dan kue punya ukuran yang berbeda di memori, sedangkan Rust perlu tahu ukuran setiap nilai saat compile. Box selalu berukuran sama karena isinya hanya alamat ke heap. Rust Book membahas alasan ini lebih jauh di bagian tentang tipe yang ukurannya tidak diketahui saat compile, dan jalur ini membahasnya di Bab 5.',
      ),

      h2('2. Satu Vec untuk banyak tipe'),
      p(
        'Sekarang layar kasirnya. Supaya terlihat bahwa layar tidak perlu tahu semua jenis item, kode layar dipindah ke `src/lib.rs` seperti library di Rust Menengah Bab 3. Library ini berisi trait `Ringkas`, struct `Layar`, dan dua jenis item, `Minuman` dan `Kue`.',
      ),
      code(
        'rust',
        `
        pub trait Ringkas {
            fn ringkas(&self) -> String;
        }

        pub struct Layar {
            pub daftar: Vec<Box<dyn Ringkas>>,
        }

        impl Layar {
            pub fn tampilkan(&self) {
                for (nomor, item) in self.daftar.iter().enumerate() {
                    println!("{}. {}", nomor + 1, item.ringkas());
                }
            }
        }

        pub struct Minuman {
            pub nama: String,
            pub harga: u32,
        }

        impl Ringkas for Minuman {
            fn ringkas(&self) -> String {
                format!("{} {}", self.nama, self.harga)
            }
        }

        pub struct Kue {
            pub nama: String,
            pub potong: u32,
            pub harga: u32,
        }

        impl Ringkas for Kue {
            fn ringkas(&self) -> String {
                let total = self.potong * self.harga;
                format!("{} {} potong {}", self.nama, self.potong, total)
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      p(
        'Field `daftar` bertipe `Vec<Box<dyn Ringkas>>`, artinya vector berisi Box, dan setiap Box berisi apa saja yang mengimplementasikan `Ringkas`. Method `tampilkan` hanya memanggil `ringkas` pada setiap isi tanpa pernah bertanya tipe aslinya apa.',
      ),
      p(
        'Di `src/main.rs`, cabang Kopi Pagi menambahkan jenis item yang tidak dikenal library sama sekali, yaitu `Voucher`. Nama package `layar-kasir` dipakai sebagai `layar_kasir` di `use`, karena tanda minus diganti garis bawah, seperti di Rust Menengah Bab 3.',
      ),
      code(
        'rust',
        `
        use layar_kasir::{Kue, Layar, Minuman, Ringkas};

        struct Voucher {
            kode: String,
            potongan: u32,
        }

        impl Ringkas for Voucher {
            fn ringkas(&self) -> String {
                format!("Voucher {} minus {}", self.kode, self.potongan)
            }
        }

        fn main() {
            let layar = Layar {
                daftar: vec![
                    Box::new(Minuman {
                        nama: String::from("Latte"),
                        harga: 22_000,
                    }),
                    Box::new(Kue {
                        nama: String::from("Brownies"),
                        potong: 2,
                        harga: 12_000,
                    }),
                    Box::new(Voucher {
                        kode: String::from("PAGI10"),
                        potongan: 5_000,
                    }),
                ],
            };

            layar.tampilkan();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling layar-kasir v0.1.0 (/home/dimas/belajar-rust/layar-kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running \`target/debug/layar-kasir\`
        1. Latte 22000
        2. Brownies 2 potong 24000
        3. Voucher PAGI10 minus 5000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ketiga item tampil berurutan dalam satu daftar. Saat library ditulis, `Voucher` belum ada, tetapi `Layar` tetap bisa menampilkannya karena `Voucher` mengimplementasikan `Ringkas`. Inilah yang tidak bisa dilakukan enum, karena enum `Item` di dalam library tidak bisa diberi varian baru dari `main.rs`.',
      ),
      p(
        'Rust Book menyamakan cara berpikir ini dengan duck typing di bahasa dinamis, "kalau berjalan seperti bebek dan bersuara seperti bebek, berarti itu bebek". `Layar` hanya peduli pada method yang bisa dipanggil, bukan pada tipe aslinya. Bedanya, di Rust pengecekannya terjadi saat compile. Nilai yang tidak mengimplementasikan `Ringkas` tidak akan pernah bisa masuk ke `daftar`, dan bagian Coba sendiri di bawah membuktikannya.',
      ),
      p(
        'Satu hal lagi dari Rust Book. Struct dan enum di Rust tidak disebut object, karena data dan perilakunya dipisah, data di field dan perilaku di blok `impl`. Trait object juga tidak bisa diberi data tambahan. Kegunaannya khusus, yaitu menyatukan nilai-nilai yang punya perilaku sama.',
      ),

      h2('3. Reference ke trait object'),
      p(
        'Trait object tidak harus di dalam Box. Reference juga bisa, ditulis `&dyn Ringkas`. Bentuk ini cocok untuk parameter fungsi yang hanya ingin meminjam, karena tidak ada yang perlu dipindah ke heap.',
      ),
      code(
        'rust',
        `
        use layar_kasir::{Kue, Minuman, Ringkas};

        fn cetak_satu(item: &dyn Ringkas) {
            println!("Struk: {}", item.ringkas());
        }

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 1,
                harga: 12_000,
            };

            cetak_satu(&latte);
            cetak_satu(&brownies);
            println!("Latte masih milik main: {}", latte.ringkas());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling layar-kasir v0.1.0 (/home/dimas/belajar-rust/layar-kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/layar-kasir\`
        Struk: Latte 22000
        Struk: Brownies 1 potong 12000
        Latte masih milik main: Latte 22000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Fungsi `cetak_satu` menerima `&latte` dan `&brownies`, dua reference ke tipe yang berbeda, lewat satu parameter. Karena hanya dipinjam, `latte` masih milik `main` dan masih bisa dipakai di baris terakhir.',
      ),
      p(
        'Bagaimana kalau `dyn` lupa ditulis? Di edition 2024, yang dipakai jalur ini sejak Rust Dasar, compiler menolaknya.',
      ),
      code(
        'rust',
        `
        use layar_kasir::{Kue, Minuman, Ringkas};

        fn cetak_satu(item: &Ringkas) {
            println!("Struk: {}", item.ringkas());
        }

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 1,
                harga: 12_000,
            };

            cetak_satu(&latte);
            cetak_satu(&brownies);
            println!("Latte masih milik main: {}", latte.ringkas());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling layar-kasir v0.1.0 (/home/dimas/belajar-rust/layar-kasir)
        error[E0782]: expected a type, found a trait
         --> src/main.rs:3:22
          |
        3 | fn cetak_satu(item: &Ringkas) {
          |                      ^^^^^^^
          |
        help: use a new generic type parameter, constrained by \`Ringkas\`
          |
        3 - fn cetak_satu(item: &Ringkas) {
        3 + fn cetak_satu<T: Ringkas>(item: &T) {
          |
        help: you can also use an opaque type, but users won't be able to specify the type parameter when calling the \`fn\`, having to rely exclusively on type inference
          |
        3 | fn cetak_satu(item: &impl Ringkas) {
          |                      ++++
        help: alternatively, use a trait object to accept any type that implements \`Ringkas\`, accessing its methods at runtime using dynamic dispatch
          |
        3 | fn cetak_satu(item: &dyn Ringkas) {
          |                      +++

        For more information about this error, try \`rustc --explain E0782\`.
        error: could not compile \`layar-kasir\` (bin "layar-kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan `E0782` berbunyi "expected a type, found a trait", yang artinya di tempat itu compiler mengharapkan tipe, tetapi yang ditulis adalah nama trait. Trait sendiri bukan tipe. `dyn Ringkas` adalah tipe, yaitu tipe trait object untuk trait itu, dan saran `help` menambahkan tepat tiga huruf itu. Kembalikan `src/main.rs` ke versi sebelumnya sebelum lanjut.',
      ),

      h2('4. Generic atau trait object'),
      p(
        'Di Rust Menengah Bab 4, generic dengan trait bound juga membuat satu kode bisa dipakai banyak tipe. Lalu apa bedanya? Untuk melihatnya, buat versi layar dengan generic, `LayarSeragam`, di `src/main.rs`. Library dari bagian 2 tetap dipakai untuk trait dan jenis itemnya.',
      ),
      code(
        'rust',
        `
        use layar_kasir::{Minuman, Ringkas};

        struct LayarSeragam<T: Ringkas> {
            daftar: Vec<T>,
        }

        impl<T: Ringkas> LayarSeragam<T> {
            fn tampilkan(&self) {
                for (nomor, item) in self.daftar.iter().enumerate() {
                    println!("{}. {}", nomor + 1, item.ringkas());
                }
            }
        }

        fn main() {
            let minuman = LayarSeragam {
                daftar: vec![
                    Minuman {
                        nama: String::from("Latte"),
                        harga: 22_000,
                    },
                    Minuman {
                        nama: String::from("Americano"),
                        harga: 18_000,
                    },
                ],
            };
            minuman.tampilkan();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling layar-kasir v0.1.0 (/home/dimas/belajar-rust/layar-kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/layar-kasir\`
        1. Latte 22000
        2. Americano 18000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Layar berisi dua minuman berjalan baik. Sekarang coba campur minuman dan kue di layar yang sama.',
      ),
      code(
        'rust',
        `
        use layar_kasir::{Kue, Minuman, Ringkas};

        struct LayarSeragam<T: Ringkas> {
            daftar: Vec<T>,
        }

        impl<T: Ringkas> LayarSeragam<T> {
            fn tampilkan(&self) {
                for (nomor, item) in self.daftar.iter().enumerate() {
                    println!("{}. {}", nomor + 1, item.ringkas());
                }
            }
        }

        fn main() {
            let campur = LayarSeragam {
                daftar: vec![
                    Minuman {
                        nama: String::from("Latte"),
                        harga: 22_000,
                    },
                    Kue {
                        nama: String::from("Brownies"),
                        potong: 2,
                        harga: 12_000,
                    },
                ],
            };
            campur.tampilkan();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling layar-kasir v0.1.0 (/home/dimas/belajar-rust/layar-kasir)
        error[E0308]: mismatched types
          --> src/main.rs:22:13
           |
        22 | /             Kue {
        23 | |                 nama: String::from("Brownies"),
        24 | |                 potong: 2,
        25 | |                 harga: 12_000,
        26 | |             },
           | |_____________^ expected \`Minuman\`, found \`Kue\`

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`layar-kasir\` (bin "layar-kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler melihat isi pertama `Minuman`, sehingga `T` dipastikan `Minuman`, lalu isi kedua `Kue` ditolak dengan `E0308`. Rust Book menjelaskan bahwa parameter generic hanya bisa diganti satu tipe konkret pada satu waktu. Satu `LayarSeragam` boleh berisi semua minuman atau semua kue, tetapi tidak campuran. Trait object justru dibuat untuk campuran.',
      ),
      table(
        ['Hal', 'Generic dengan trait bound', 'Trait object'],
        [
          ['Isi satu koleksi', 'Satu tipe saja', 'Boleh bermacam tipe'],
          [
            'Kapan method dipastikan',
            'Saat compile (static dispatch)',
            'Saat berjalan (dynamic dispatch)',
          ],
          [
            'Biaya saat berjalan',
            'Tidak ada pencarian method',
            'Ada pencarian di tabel, kecil tetapi ada',
          ],
          [
            'Tipe baru dari luar library',
            'Bisa, asal semua isinya tipe yang sama',
            'Bisa, dicampur dengan tipe lain',
          ],
        ],
      ),
      p(
        'Saran Rust Book jelas. Bila koleksimu selalu berisi satu tipe, pilih generic, karena compiler membuat kode khusus untuk tipe itu dan bisa mengoptimalkannya. Bila koleksimu memang harus berisi bermacam tipe, pilih trait object, dan terima biaya kecil pencarian method sebagai harga fleksibilitasnya. Layar kasir yang berisi minuman, kue, dan voucher termasuk yang kedua.',
      ),

      h2('Coba sendiri'),
      p(
        'Kembalikan `src/main.rs` ke program bagian 2, lalu masukkan `String` ke `daftar` sebagai item pertama. `String` tidak mengimplementasikan `Ringkas`. Kapan kesalahannya ketahuan, saat compile atau saat layar ditampilkan? Tebak dulu.',
      ),
      code(
        'rust',
        `
        use layar_kasir::{Kue, Layar, Minuman, Ringkas};

        struct Voucher {
            kode: String,
            potongan: u32,
        }

        impl Ringkas for Voucher {
            fn ringkas(&self) -> String {
                format!("Voucher {} minus {}", self.kode, self.potongan)
            }
        }

        fn main() {
            let layar = Layar {
                daftar: vec![
                    Box::new(String::from("Teh tawar")),
                    Box::new(Minuman {
                        nama: String::from("Latte"),
                        harga: 22_000,
                    }),
                    Box::new(Kue {
                        nama: String::from("Brownies"),
                        potong: 2,
                        harga: 12_000,
                    }),
                    Box::new(Voucher {
                        kode: String::from("PAGI10"),
                        potongan: 5_000,
                    }),
                ],
            };

            layar.tampilkan();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling layar-kasir v0.1.0 (/home/dimas/belajar-rust/layar-kasir)
        error[E0277]: the trait bound \`String: Ringkas\` is not satisfied
          --> src/main.rs:17:13
           |
        17 |             Box::new(String::from("Teh tawar")),
           |             ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ the trait \`Ringkas\` is not implemented for \`String\`
           |
        help: the following other types implement trait \`Ringkas\`
          --> src/main.rs:8:1
           |
         8 | impl Ringkas for Voucher {
           | ^^^^^^^^^^^^^^^^^^^^^^^^ \`Voucher\`
           |
          ::: src/lib.rs:22:1
           |
        22 | impl Ringkas for Minuman {
           | ^^^^^^^^^^^^^^^^^^^^^^^^ \`Minuman\`
        ...
        34 | impl Ringkas for Kue {
           | ^^^^^^^^^^^^^^^^^^^^ \`Kue\`
           = note: required for the cast from \`Box<String>\` to \`Box<dyn Ringkas>\`

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`layar-kasir\` (bin "layar-kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Saat compile. `E0277` menyatakan bahwa `String` tidak mengimplementasikan `Ringkas`, lalu mendaftar ketiga tipe yang mengimplementasikannya, satu dari `main.rs` dan dua dari `lib.rs`. Baris `note` di bawahnya menyebut tempat kesalahan terjadi, yaitu saat `Box<String>` diubah menjadi `Box<dyn Ringkas>`. Inilah keuntungan yang disebut Rust Book dibanding duck typing di bahasa dinamis, tidak ada kejutan "method tidak ditemukan" saat program sudah berjalan.',
      ),
      p(
        'Jalan keluarnya ada dua, tergantung maksudmu. Kalau `String` itu salah masuk, hapus. Kalau memang ingin teks biasa tampil di layar, implementasikan `Ringkas` untuk `String` di `main.rs`, lalu `String` pun bisa masuk ke daftar.',
      ),

      h2('Rangkuman'),
      ul(
        'Trait object menyatukan nilai dari tipe yang berbeda di balik satu trait. Ia ditulis dengan pointer, `Box<dyn Trait>` untuk memiliki atau `&dyn Trait` untuk meminjam.',
        '`Box<dyn Ringkas>` menyelesaikan `E0308` dari Rust Menengah sub-bab 4.3, fungsi boleh mengembalikan tipe yang berbeda di setiap cabang.',
        '`Vec<Box<dyn Ringkas>>` bisa berisi tipe yang dibuat di luar library, sesuatu yang tidak bisa dilakukan enum.',
        'Di edition 2024, nama trait di posisi tipe wajib diawali `dyn`, kalau tidak ditolak `E0782`.',
        'Generic memakai static dispatch dan hanya satu tipe per koleksi. Trait object memakai dynamic dispatch dengan biaya kecil saat berjalan, tetapi boleh bercampur.',
        'Nilai yang tidak mengimplementasikan trait ditolak saat compile dengan `E0277`, bukan saat berjalan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas ingin pelanggan bisa memesan item yang sama dua kali dengan satu tombol. Ia menambahkan method `gandakan` ke trait `Ringkas`, yang mengembalikan salinan item itu. Supaya bisa disalin, `Minuman` dan `Kue` diberi `#[derive(Clone)]` dari Rust Menengah sub-bab 4.4. Untuk mencoba idenya, ia menulis satu program kecil di `src/main.rs`, dengan trait sendiri tanpa memakai library.',
      ),
      code(
        'rust',
        `
        trait Ringkas {
            fn ringkas(&self) -> String;
            fn gandakan(&self) -> Self;
        }

        #[derive(Clone)]
        struct Minuman {
            nama: String,
            harga: u32,
        }

        #[derive(Clone)]
        struct Kue {
            nama: String,
            harga: u32,
        }

        impl Ringkas for Minuman {
            fn ringkas(&self) -> String {
                format!("{} {}", self.nama, self.harga)
            }

            fn gandakan(&self) -> Self {
                self.clone()
            }
        }

        impl Ringkas for Kue {
            fn ringkas(&self) -> String {
                format!("{} {}", self.nama, self.harga)
            }

            fn gandakan(&self) -> Self {
                self.clone()
            }
        }

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                harga: 12_000,
            };

            let daftar: Vec<Box<dyn Ringkas>> = vec![
                Box::new(latte.gandakan()),
                Box::new(latte),
                Box::new(brownies),
            ];

            for item in &daftar {
                println!("{}", item.ringkas());
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling layar-kasir v0.1.0 (/home/dimas/belajar-rust/layar-kasir)
        error[E0038]: the trait \`Ringkas\` is not dyn compatible
          --> src/main.rs:48:29
           |
        48 |     let daftar: Vec<Box<dyn Ringkas>> = vec![
           |                             ^^^^^^^ \`Ringkas\` is not dyn compatible
           |
        note: for a trait to be dyn compatible it needs to allow building a vtable
              for more information, visit <https://doc.rust-lang.org/reference/items/traits.html#dyn-compatibility>
          --> src/main.rs:3:27
           |
         1 | trait Ringkas {
           |       ------- this trait is not dyn compatible...
         2 |     fn ringkas(&self) -> String;
         3 |     fn gandakan(&self) -> Self;
           |                           ^^^^ ...because method \`gandakan\` references the \`Self\` type in its return type
           = help: consider moving \`gandakan\` to another trait
           = help: the following types implement \`Ringkas\`:
                     Minuman
                     Kue
                   consider defining an enum where each variant holds one of these types,
                   implementing \`Ringkas\` for this new enum and using it instead

        For more information about this error, try \`rustc --explain E0038\`.
        error: could not compile \`layar-kasir\` (bin "layar-kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya, trait `Ringkas` "is not dyn compatible", tidak bisa dipakai sebagai trait object. Penyebabnya ditunjuk tepat, method `gandakan` memakai `Self` sebagai tipe hasil. Pikirkan dari sisi `dyn Ringkas`. Saat memanggil `gandakan` lewat trait object, compiler tidak tahu tipe asli di baliknya, jadi tidak tahu berapa ukuran nilai yang akan dikembalikan. Catatan `note` menjelaskan bahwa trait harus bisa dibuatkan tabel method, disebut vtable, dan memberikan alamat aturan lengkapnya di Rust Reference.',
      ),
      p(
        'Dimas sebenarnya hanya memakai `gandakan` pada `latte`, yang tipenya jelas `Minuman`, bukan lewat trait object. Rust Reference menyediakan jalan untuk kasus itu, tambahkan `where Self: Sized` pada method tersebut. Artinya, method ini hanya tersedia untuk tipe yang ukurannya diketahui saat compile, dan trait object bukan salah satunya. Rust Reference menyebut method seperti itu tidak bisa dipanggil lewat trait object, dan karena itu tidak lagi menghalangi trait menjadi dyn compatible.',
      ),
      code(
        'rust',
        `
        trait Ringkas {
            fn ringkas(&self) -> String;
            fn gandakan(&self) -> Self
            where
                Self: Sized;
        }

        #[derive(Clone)]
        struct Minuman {
            nama: String,
            harga: u32,
        }

        #[derive(Clone)]
        struct Kue {
            nama: String,
            harga: u32,
        }

        impl Ringkas for Minuman {
            fn ringkas(&self) -> String {
                format!("{} {}", self.nama, self.harga)
            }

            fn gandakan(&self) -> Self {
                self.clone()
            }
        }

        impl Ringkas for Kue {
            fn ringkas(&self) -> String {
                format!("{} {}", self.nama, self.harga)
            }

            fn gandakan(&self) -> Self {
                self.clone()
            }
        }

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                harga: 12_000,
            };

            let daftar: Vec<Box<dyn Ringkas>> = vec![
                Box::new(latte.gandakan()),
                Box::new(latte),
                Box::new(brownies),
            ];

            for item in &daftar {
                println!("{}", item.ringkas());
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling layar-kasir v0.1.0 (/home/dimas/belajar-rust/layar-kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/layar-kasir\`
        Latte 22000
        Latte 22000
        Brownies 12000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Latte muncul dua kali, sekali dari salinan hasil `gandakan` dan sekali dari aslinya. Urutan di dalam `vec!` penting di sini. Salinan dibuat lebih dulu, baru `latte` dipindah ke Box, karena sesudah dipindah ia tidak bisa dipakai lagi. Batasnya tetap ada, `item.gandakan()` di dalam perulangan `for` tidak bisa ditulis, karena `item` adalah trait object. Pesan error tadi juga memberi dua jalan keluar lain. Yang pertama, memindahkan `gandakan` ke trait lain. Yang kedua, membuat enum dengan satu varian untuk `Minuman` dan satu untuk `Kue`, kembali ke pilihan dari Rust Dasar yang dibahas di awal sub-bab. Saran itu masuk akal bila jenis item memang tertutup dan tidak perlu ditambah dari luar.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`E0308` expected `Minuman`, found `Kue`',
            'Koleksi generic atau `impl Trait` hanya boleh satu tipe konkret',
            'Pakai `Box<dyn Trait>` bila memang harus bercampur',
          ],
          [
            '`E0782` expected a type, found a trait',
            'Nama trait ditulis di posisi tipe tanpa `dyn`',
            'Tambahkan `dyn` di depan nama trait',
          ],
          [
            '`E0277` the trait bound is not satisfied',
            'Nilai yang dimasukkan tidak mengimplementasikan trait',
            'Implementasikan trait itu, atau jangan masukkan nilainya',
          ],
          [
            '`E0038` the trait is not dyn compatible',
            'Ada method yang tidak bisa dipanggil lewat trait object, misalnya mengembalikan `Self`',
            'Tambahkan `where Self: Sized` pada method itu, atau pindahkan ke trait lain',
          ],
        ],
      ),
      p(
        'Dua pesan terakhir sering membingungkan karena kodenya terlihat wajar. Ingat pertanyaan kuncinya, apakah method ini bisa dipanggil tanpa tahu tipe aslinya? Kalau tidak bisa, trait itu bermasalah sebagai trait object.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `Vec<dyn Ringkas>` tanpa Box',
            'Tipe isinya memang `dyn Ringkas`',
            'Ukuran isinya tidak diketahui saat compile, jadi trait object harus di balik pointer',
          ],
          [
            'Memakai trait object di mana-mana',
            'Lebih fleksibel',
            'Untuk koleksi satu tipe, generic lebih cepat dan sama mudahnya',
          ],
          [
            'Mengira trait object bisa diubah kembali ke tipe aslinya dengan mudah',
            'Bahasa lain punya cast ke subclass',
            'Kode yang memakai `dyn Ringkas` hanya bisa memanggil method milik `Ringkas`',
          ],
          [
            'Memaksa enum untuk item yang bisa ditambah pihak lain',
            'Enum sudah dikenal sejak Rust Dasar',
            'Varian enum tidak bisa ditambah dari luar library, trait object bisa',
          ],
        ],
      ),
      p(
        'Enum dan trait object bukan saingan. Enum cocok saat semua jenisnya kamu tentukan sendiri dan kamu ingin `match` memeriksa kelengkapannya. Trait object cocok saat jenisnya terbuka untuk ditambah orang lain.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Trait object juga dipakai untuk menyusun perilaku yang berubah sesuai keadaan. Sub-bab 4.2 membangun status pesanan Kopi Pagi dengan state pattern dari Rust Book, lalu menulisnya ulang dengan cara yang lebih khas Rust.',
      ),

      references(
        {
          label: 'Using Trait Objects to Abstract over Shared Behavior',
          href: 'https://doc.rust-lang.org/stable/book/ch18-02-trait-objects.html',
          source: 'The Rust Programming Language',
          note: 'Trait object, dyn, perbandingan dengan generic, duck typing, dan dynamic dispatch',
        },
        {
          label: 'Characteristics of Object-Oriented Languages',
          href: 'https://doc.rust-lang.org/stable/book/ch18-01-what-is-oo.html',
          source: 'The Rust Programming Language',
          note: 'Kenapa struct dan enum tidak disebut object, dan Rust tanpa inheritance',
        },
        {
          label: 'Traits',
          href: 'https://doc.rust-lang.org/stable/reference/items/traits.html',
          source: 'The Rust Reference',
          note: 'Aturan dyn compatibility dan method yang dibatasi untuk tipe Sized',
        },
      ),
    ],
  ),
  written(
    'state-pattern',
    'State Pattern',
    19,
    'Pesanan Kopi Pagi yang berubah dari draf ke menunggu bayar lalu lunas, state pattern dari Rust Book dengan trait object di dalam Option, method yang menerima self berupa Box berisi Self, take dan as_ref milik Option, default method yang mengembalikan struk kosong, lalu cara yang lebih khas Rust dengan setiap status sebagai tipe sendiri sehingga struk dari pesanan yang belum lunas ditolak saat compile.',
    [
      p(
        'Setiap pesanan di Kopi Pagi melewati beberapa tahap. Mula-mula pesanan masih draf, kasir boleh menambah item. Sesudah selesai, pesanan menunggu pembayaran. Begitu pembayaran dikonfirmasi, pesanan lunas, dan baru saat itulah struk boleh dicetak. Aturannya tegas, struk tidak boleh keluar sebelum lunas, dan menekan tombol konfirmasi saat pesanan masih draf tidak boleh membuatnya lunas.',
      ),
      p(
        'Aturan seperti ini bisa ditulis dengan banyak `if`, tetapi semakin banyak tahap, semakin banyak `if` yang tersebar di mana-mana. Rust Book membahas satu cara menyusunnya yang dikenal dari pemrograman berorientasi object, yaitu state pattern, dengan contoh tulisan blog dari draf sampai terbit. Sub-bab ini menceritakan ulang contoh itu untuk pesanan Kopi Pagi, lalu menulisnya sekali lagi dengan cara yang lebih memanfaatkan Rust.',
      ),

      terms(
        {
          term: 'state pattern',
          meaning:
            'Cara menyusun kode di mana sebuah nilai menyimpan status di dalamnya, dan perilaku nilai itu berubah sesuai statusnya. Rust Book menjelaskan bahwa setiap status bertanggung jawab atas perilakunya sendiri dan atas aturan kapan ia berubah menjadi status lain.',
        },
        {
          term: 'state object',
          meaning:
            'Nilai yang mewakili satu status, di sini `Draf`, `MenungguBayar`, dan `Lunas`. Di Rust, state object adalah struct yang mengimplementasikan satu trait yang sama, lalu disimpan sebagai trait object dari sub-bab 4.1.',
        },
        {
          term: '`self: Box<Self>`',
          meaning:
            'Bentuk parameter pertama method yang berarti method itu hanya bisa dipanggil pada Box berisi tipe tersebut, dan method itu mengambil kepemilikan Box-nya. Rust Book memakainya supaya status lama habis dipakai saat berubah menjadi status baru.',
        },
        {
          term: '`Option::take`',
          meaning:
            'Method yang mengambil isi `Some` keluar dari sebuah `Option` dan meninggalkan `None` di tempatnya. Dipakai saat isi field perlu dipindah keluar, karena Rust tidak mengizinkan field struct kosong begitu saja.',
        },
        {
          term: '`Option::as_ref`',
          meaning:
            'Method yang mengubah `&Option<T>` menjadi `Option<&T>`, yaitu Option berisi reference ke isinya. Dipakai saat hanya ingin meminjam isi Option, bukan memindahkannya.',
        },
      ),

      h2('1. Pesanan dengan state object'),
      p(
        'Seperti Rust Book, mulai dari cara pakainya. Program di bawah adalah perilaku yang ingin dicapai. Pesanan dibuat, diisi, lalu dicoba dikonfirmasi terlalu cepat, diminta bayar, dan akhirnya dikonfirmasi. Di setiap tahap, struknya dicetak di antara kurung siku supaya struk kosong pun terlihat.',
      ),
      code(
        'text',
        `
        $ cargo new pesanan
            Creating binary (application) \`pesanan\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd pesanan
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        use pesanan::Pesanan;

        fn main() {
            let mut pesanan = Pesanan::new();
            pesanan.tambah("Latte 22000, Brownies 12000");
            println!("Draf: [{}]", pesanan.struk());

            pesanan.konfirmasi();
            println!("Konfirmasi terlalu cepat: [{}]", pesanan.struk());

            pesanan.minta_bayar();
            println!("Menunggu bayar: [{}]", pesanan.struk());

            pesanan.konfirmasi();
            println!("Lunas: [{}]", pesanan.struk());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      p(
        'Perhatikan bahwa `main` hanya mengenal satu tipe, `Pesanan`. Ia tidak pernah menyebut nama status. Semua perpindahan status terjadi di dalam library, dan pengguna library tidak bisa salah, misalnya mencetak struk pesanan yang belum dibayar. Library-nya seperti ini.',
      ),
      code(
        'rust',
        `
        pub struct Pesanan {
            status: Option<Box<dyn Status>>,
            isi: String,
        }

        impl Pesanan {
            pub fn new() -> Pesanan {
                Pesanan {
                    status: Some(Box::new(Draf {})),
                    isi: String::new(),
                }
            }

            pub fn tambah(&mut self, teks: &str) {
                self.isi.push_str(teks);
            }

            pub fn struk(&self) -> &str {
                self.status.as_ref().unwrap().struk(self)
            }

            pub fn minta_bayar(&mut self) {
                if let Some(s) = self.status.take() {
                    self.status = Some(s.minta_bayar())
                }
            }

            pub fn konfirmasi(&mut self) {
                if let Some(s) = self.status.take() {
                    self.status = Some(s.konfirmasi())
                }
            }
        }

        trait Status {
            fn minta_bayar(self: Box<Self>) -> Box<dyn Status>;
            fn konfirmasi(self: Box<Self>) -> Box<dyn Status>;

            fn struk<'a>(&self, _pesanan: &'a Pesanan) -> &'a str {
                ""
            }
        }

        struct Draf {}

        impl Status for Draf {
            fn minta_bayar(self: Box<Self>) -> Box<dyn Status> {
                Box::new(MenungguBayar {})
            }

            fn konfirmasi(self: Box<Self>) -> Box<dyn Status> {
                self
            }
        }

        struct MenungguBayar {}

        impl Status for MenungguBayar {
            fn minta_bayar(self: Box<Self>) -> Box<dyn Status> {
                self
            }

            fn konfirmasi(self: Box<Self>) -> Box<dyn Status> {
                Box::new(Lunas {})
            }
        }

        struct Lunas {}

        impl Status for Lunas {
            fn minta_bayar(self: Box<Self>) -> Box<dyn Status> {
                self
            }

            fn konfirmasi(self: Box<Self>) -> Box<dyn Status> {
                self
            }

            fn struk<'a>(&self, pesanan: &'a Pesanan) -> &'a str {
                &pesanan.isi
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running \`target/debug/pesanan\`
        Draf: []
        Konfirmasi terlalu cepat: []
        Menunggu bayar: []
        Lunas: [Latte 22000, Brownies 12000]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Struk tetap kosong selama pesanan draf. Konfirmasi yang terlalu cepat tidak berpengaruh, struk masih kosong. Sesudah diminta bayar pun masih kosong, dan baru sesudah konfirmasi kedua isi pesanan muncul. Semua aturan di awal sub-bab terpenuhi, padahal `Pesanan` sendiri tidak berisi satu pun `if` tentang status.',
      ),

      h2('2. Membedah library-nya'),
      p(
        'Mulai dari struct dan pembuatnya. Field `status` bertipe `Option<Box<dyn Status>>`, trait object di dalam Box, di dalam Option. Alasan Option-nya dijelaskan sebentar lagi.',
      ),
      code(
        'rust',
        `
        pub struct Pesanan {
            status: Option<Box<dyn Status>>,
            isi: String,
        }

        impl Pesanan {
            pub fn new() -> Pesanan {
                Pesanan {
                    status: Some(Box::new(Draf {})),
                    isi: String::new(),
                }
            }
        `,
      ),
      p(
        '`Pesanan::new` selalu memulai dengan `Draf`. Karena field `status` tidak ber-`pub`, tidak ada cara membuat `Pesanan` dengan status lain dari luar library. Ini enkapsulasi yang dibahas Rust Book sebagai salah satu ciri pemrograman berorientasi object, dan di Rust diwujudkan dengan `pub` dari Rust Menengah Bab 3.',
      ),
      p('Berikutnya trait yang harus dimiliki setiap status.'),
      code(
        'rust',
        `
        trait Status {
            fn minta_bayar(self: Box<Self>) -> Box<dyn Status>;
            fn konfirmasi(self: Box<Self>) -> Box<dyn Status>;

            fn struk<'a>(&self, _pesanan: &'a Pesanan) -> &'a str {
                ""
            }
        }
        `,
      ),
      p(
        'Dua method pertama memakai `self: Box<Self>`, bukan `&self` atau `&mut self`. Artinya method itu hanya bisa dipanggil pada Box berisi status, dan ia mengambil kepemilikan Box itu. Status lama habis dipakai, lalu method mengembalikan status baru. Inilah inti perpindahan status, yang lama tidak bisa dipakai lagi sesudah berubah.',
      ),
      p(
        "Method ketiga, `struk`, punya isi bawaan yang mengembalikan teks kosong. Ini default method dari Rust Menengah sub-bab 4.2, jadi `Draf` dan `MenungguBayar` tidak perlu menulisnya. Nama parameternya diawali garis bawah, `_pesanan`, karena isi bawaan tidak memakainya, dan tanpa garis bawah compiler memberi warning unused variable. Arti garis bawah di depan nama dibahas di sub-bab 4.5. Lifetime `'a` dari Rust Menengah sub-bab 4.5 menyatakan bahwa teks yang dikembalikan dipinjam dari `pesanan`, bukan dari status.",
      ),
      p('Sekarang alasan Option. Lihat method `minta_bayar` milik `Pesanan`.'),
      code(
        'rust',
        `
            pub fn minta_bayar(&mut self) {
                if let Some(s) = self.status.take() {
                    self.status = Some(s.minta_bayar())
                }
            }
        `,
      ),
      p(
        '`self.status.take()` mengambil Box status keluar dari field dan meninggalkan `None` di sana. Status yang sudah di tangan itu dipanggil `minta_bayar`-nya, yang menghabiskannya dan mengembalikan status baru, lalu status baru dimasukkan kembali dengan `Some`. Rust Book menjelaskan bahwa langkah ini perlu karena Rust tidak mengizinkan field struct kosong. Option memberi tempat sementara berupa `None` selama status dipindah keluar. Apa yang terjadi tanpa Option dibuktikan di studi kasus.',
      ),
      p('Lalu method `struk` milik `Pesanan`.'),
      code(
        'rust',
        `
            pub fn struk(&self) -> &str {
                self.status.as_ref().unwrap().struk(self)
            }
        `,
      ),
      p(
        '`as_ref` mengubah `&Option<Box<dyn Status>>` menjadi `Option<&Box<dyn Status>>`, Option berisi reference. Tanpanya, `unwrap` akan mencoba memindahkan isi Option keluar dari `&self`, yang tidak boleh. `unwrap` di sini aman, karena setiap method `Pesanan` selalu mengembalikan `Some` ke field itu sebelum selesai. Rust Book menyebut ini contoh saat programmer tahu lebih banyak daripada compiler. Pemanggilan `.struk(self)` pada `&Box<dyn Status>` lalu sampai ke method milik status aslinya berkat deref coercion dari sub-bab 1.2.',
      ),
      p(
        'Terakhir, aturan setiap status. `Draf` berubah menjadi `MenungguBayar` saat diminta bayar, tetapi tetap `Draf` saat dikonfirmasi, dengan mengembalikan `self`. `MenungguBayar` berubah menjadi `Lunas` saat dikonfirmasi. `Lunas` tidak berubah lagi, dan hanya `Lunas` yang mengganti isi bawaan `struk`.',
      ),
      code(
        'rust',
        `
            fn struk<'a>(&self, pesanan: &'a Pesanan) -> &'a str {
                &pesanan.isi
            }
        `,
      ),
      p(
        'Keuntungan yang disebut Rust Book terlihat di sini. Untuk mengetahui semua perilaku pesanan yang sudah lunas, cukup baca satu tempat, `impl Status for Lunas`. Menambah status baru cukup menambah satu struct dan mengimplementasikan trait-nya, tanpa mengubah `main` atau method-method `Pesanan`.',
      ),

      h2('3. Kenapa tidak enum'),
      p(
        'Kamu mungkin bertanya, kenapa tidak enum `Status` dengan tiga varian, seperti di Rust Dasar? Rust Book menjawab bahwa itu juga solusi yang sah, dan mengajak mencoba keduanya. Kelemahan enum yang disebut Rust Book, setiap tempat yang memeriksa status perlu `match` atau yang serupa, dan itu bisa lebih berulang daripada solusi trait object.',
      ),
      p(
        'Rust Book juga jujur soal kelemahan state pattern. Status saling terikat, `MenungguBayar` tahu bahwa sesudahnya adalah `Lunas`. Kalau kelak ada status baru di antaranya, misalnya Diproses, kode `MenungguBayar` harus diubah. Ada juga pengulangan, `minta_bayar` dan `konfirmasi` milik `Pesanan` hampir sama persis. Mengatasinya dengan default method yang mengembalikan `self` tidak bisa, karena di dalam trait yang dipakai sebagai trait object, compiler tidak tahu tipe asli `self`, salah satu aturan dyn compatibility dari sub-bab 4.1.',
      ),

      h2('4. Status sebagai tipe'),
      p(
        'Versi pertama punya satu kelemahan lagi. Memanggil `struk` pada pesanan draf tidak salah, hanya menghasilkan teks kosong. Bagaimana kalau kesalahan seperti itu ditolak compiler? Rust Book menunjukkan caranya, setiap status dijadikan tipe sendiri. Ganti `src/lib.rs` dengan versi ini.',
      ),
      code(
        'rust',
        `
        pub struct Pesanan {
            isi: String,
        }

        pub struct DrafPesanan {
            isi: String,
        }

        pub struct PesananMenunggu {
            isi: String,
        }

        impl Pesanan {
            pub fn new() -> DrafPesanan {
                DrafPesanan { isi: String::new() }
            }

            pub fn struk(&self) -> &str {
                &self.isi
            }
        }

        impl DrafPesanan {
            pub fn tambah(&mut self, teks: &str) {
                self.isi.push_str(teks);
            }

            pub fn minta_bayar(self) -> PesananMenunggu {
                PesananMenunggu { isi: self.isi }
            }
        }

        impl PesananMenunggu {
            pub fn konfirmasi(self) -> Pesanan {
                Pesanan { isi: self.isi }
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      p(
        'Tidak ada lagi trait dan Option. `Pesanan::new` mengembalikan `DrafPesanan`, bukan `Pesanan`. Hanya `DrafPesanan` yang punya `tambah`, hanya `PesananMenunggu` yang punya `konfirmasi`, dan hanya `Pesanan`, yang artinya pesanan lunas, yang punya `struk`. Method `minta_bayar` dan `konfirmasi` menerima `self`, sehingga nilai lama habis dipakai dan berubah menjadi tipe baru.',
      ),
      p(
        'Karena setiap method mengembalikan nilai baru, `main` perlu menyimpannya dengan `let pesanan = ...`, shadowing dari Rust Dasar Bab 2.',
      ),
      code(
        'rust',
        `
        use pesanan::Pesanan;

        fn main() {
            let mut pesanan = Pesanan::new();
            pesanan.tambah("Latte 22000, Brownies 12000");

            let pesanan = pesanan.minta_bayar();
            let pesanan = pesanan.konfirmasi();
            println!("Lunas: [{}]", pesanan.struk());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/pesanan\`
        Lunas: [Latte 22000, Brownies 12000]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hasil akhirnya sama. Sekarang coba hal yang di versi pertama hanya menghasilkan struk kosong, mencetak struk draf lalu mengonfirmasi tanpa meminta bayar.',
      ),
      code(
        'rust',
        `
        use pesanan::Pesanan;

        fn main() {
            let mut pesanan = Pesanan::new();
            pesanan.tambah("Latte 22000, Brownies 12000");
            println!("Draf: [{}]", pesanan.struk());

            let pesanan = pesanan.konfirmasi();
            println!("Lunas: [{}]", pesanan.struk());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
        error[E0599]: no method named \`struk\` found for struct \`DrafPesanan\` in the current scope
         --> src/main.rs:6:36
          |
        6 |     println!("Draf: [{}]", pesanan.struk());
          |                                    ^^^^^ method not found in \`DrafPesanan\`

        error[E0599]: no method named \`konfirmasi\` found for struct \`DrafPesanan\` in the current scope
         --> src/main.rs:8:27
          |
        8 |     let pesanan = pesanan.konfirmasi();
          |                           ^^^^^^^^^^ method not found in \`DrafPesanan\`

        For more information about this error, try \`rustc --explain E0599\`.
        error: could not compile \`pesanan\` (bin "pesanan") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua kali `E0599`, method tidak ditemukan. `DrafPesanan` tidak punya `struk` dan tidak punya `konfirmasi`. Kesalahan alur kerja yang di versi pertama lolos diam-diam kini menjadi error compile, sehingga tidak pernah sampai ke kasir. Rust Book menyebut inilah keuntungannya, status yang tidak sah menjadi mustahil berkat sistem tipe.',
      ),
      p(
        'Harganya, perpindahan status tidak lagi tersembunyi sepenuhnya di dalam library, karena `main` ikut menyimpan nilai baru di setiap tahap. Menurut Rust Book, versi ini tidak lagi persis state pattern menurut buku pemrograman berorientasi object, dan itu tidak apa-apa. Pola dari bahasa lain tidak selalu cara terbaik di Rust, karena Rust punya ownership yang tidak dimiliki bahasa itu.',
      ),

      h2('Coba sendiri'),
      p(
        'Rust Book menyarankan latihan menambah method yang mengembalikan tulisan dari menunggu review ke draf. Untuk Kopi Pagi, artinya pembayaran kartu ditolak dan pesanan kembali menjadi draf supaya kasir bisa mengubahnya. Tambahkan method `tolak` ke `PesananMenunggu` di versi status sebagai tipe. Berapa tempat yang perlu diubah?',
      ),
      code(
        'rust',
        `
        pub struct Pesanan {
            isi: String,
        }

        pub struct DrafPesanan {
            isi: String,
        }

        pub struct PesananMenunggu {
            isi: String,
        }

        impl Pesanan {
            pub fn new() -> DrafPesanan {
                DrafPesanan { isi: String::new() }
            }

            pub fn struk(&self) -> &str {
                &self.isi
            }
        }

        impl DrafPesanan {
            pub fn tambah(&mut self, teks: &str) {
                self.isi.push_str(teks);
            }

            pub fn minta_bayar(self) -> PesananMenunggu {
                PesananMenunggu { isi: self.isi }
            }
        }

        impl PesananMenunggu {
            pub fn konfirmasi(self) -> Pesanan {
                Pesanan { isi: self.isi }
            }

            pub fn tolak(self) -> DrafPesanan {
                DrafPesanan { isi: self.isi }
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        use pesanan::Pesanan;

        fn main() {
            let mut pesanan = Pesanan::new();
            pesanan.tambah("Latte 22000");

            let pesanan = pesanan.minta_bayar();
            println!("Kartu ditolak, pesanan kembali menjadi draf");
            let mut pesanan = pesanan.tolak();
            pesanan.tambah(", bayar tunai");

            let pesanan = pesanan.minta_bayar();
            let pesanan = pesanan.konfirmasi();
            println!("Lunas: [{}]", pesanan.struk());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/pesanan\`
        Kartu ditolak, pesanan kembali menjadi draf
        Lunas: [Latte 22000, bayar tunai]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hanya satu tempat di library, method `tolak` di `impl PesananMenunggu`. Karena `tolak` mengembalikan `DrafPesanan`, kasir kembali bisa memanggil `tambah`, dan alurnya berlanjut seperti biasa. Struk akhirnya berisi catatan bayar tunai yang ditambahkan sesudah penolakan. Di versi trait object, perubahan yang sama butuh method baru di trait, di `Pesanan`, dan di ketiga status, termasuk status yang tidak berkepentingan.',
      ),

      h2('Rangkuman'),
      ul(
        'State pattern menyimpan status sebagai state object di dalam nilai, dan setiap status mengatur perilaku serta perpindahannya sendiri.',
        'Di Rust, status disimpan sebagai `Option<Box<dyn Status>>`. Method status memakai `self: Box<Self>` supaya status lama habis dipakai.',
        '`take` memindahkan isi Option keluar dan meninggalkan `None`. `as_ref` meminjam isi Option tanpa memindahkannya.',
        'Default method di trait mengurangi pengulangan, misalnya `struk` yang kosong untuk semua status kecuali `Lunas`.',
        'Menjadikan setiap status tipe sendiri membuat kesalahan alur kerja ditolak saat compile dengan `E0599`, dengan harga `main` ikut menyimpan nilai baru.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas membaca versi pertama dan merasa Option di field `status` merepotkan. Toh `status` selalu berisi, pikirnya. Ia kembali ke versi trait object, menghapus Option, lalu menulis perpindahan status dalam satu baris. `src/main.rs` dikembalikan ke program bagian 1.',
      ),
      code(
        'rust',
        `
        use pesanan::Pesanan;

        fn main() {
            let mut pesanan = Pesanan::new();
            pesanan.tambah("Latte 22000, Brownies 12000");
            println!("Draf: [{}]", pesanan.struk());

            pesanan.konfirmasi();
            println!("Konfirmasi terlalu cepat: [{}]", pesanan.struk());

            pesanan.minta_bayar();
            println!("Menunggu bayar: [{}]", pesanan.struk());

            pesanan.konfirmasi();
            println!("Lunas: [{}]", pesanan.struk());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'rust',
        `
        pub struct Pesanan {
            status: Box<dyn Status>,
            isi: String,
        }

        impl Pesanan {
            pub fn new() -> Pesanan {
                Pesanan {
                    status: Box::new(Draf {}),
                    isi: String::new(),
                }
            }

            pub fn tambah(&mut self, teks: &str) {
                self.isi.push_str(teks);
            }

            pub fn struk(&self) -> &str {
                self.status.struk(self)
            }

            pub fn minta_bayar(&mut self) {
                self.status = self.status.minta_bayar();
            }

            pub fn konfirmasi(&mut self) {
                self.status = self.status.konfirmasi();
            }
        }

        trait Status {
            fn minta_bayar(self: Box<Self>) -> Box<dyn Status>;
            fn konfirmasi(self: Box<Self>) -> Box<dyn Status>;

            fn struk<'a>(&self, _pesanan: &'a Pesanan) -> &'a str {
                ""
            }
        }

        struct Draf {}

        impl Status for Draf {
            fn minta_bayar(self: Box<Self>) -> Box<dyn Status> {
                Box::new(MenungguBayar {})
            }

            fn konfirmasi(self: Box<Self>) -> Box<dyn Status> {
                self
            }
        }

        struct MenungguBayar {}

        impl Status for MenungguBayar {
            fn minta_bayar(self: Box<Self>) -> Box<dyn Status> {
                self
            }

            fn konfirmasi(self: Box<Self>) -> Box<dyn Status> {
                Box::new(Lunas {})
            }
        }

        struct Lunas {}

        impl Status for Lunas {
            fn minta_bayar(self: Box<Self>) -> Box<dyn Status> {
                self
            }

            fn konfirmasi(self: Box<Self>) -> Box<dyn Status> {
                self
            }

            fn struk<'a>(&self, pesanan: &'a Pesanan) -> &'a str {
                &pesanan.isi
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
        error[E0507]: cannot move out of \`self.status\` which is behind a mutable reference
          --> src/lib.rs:23:23
           |
        23 |         self.status = self.status.minta_bayar();
           |                       ^^^^^^^^^^^ ------------- \`self.status\` moved due to this method call
           |                       |
           |                       move occurs because \`self.status\` has type \`Box<dyn Status>\`, which does not implement the \`Copy\` trait
           |
        note: \`Status::minta_bayar\` takes ownership of the receiver \`self\`, which moves \`self.status\`
          --> src/lib.rs:32:20
           |
        32 |     fn minta_bayar(self: Box<Self>) -> Box<dyn Status>;
           |                    ^^^^
        help: you could \`clone\` the value and consume it, if the following trait bounds could be satisfied: \`dyn Status: Sized\` and \`dyn Status: Clone\`
           |
        23 |         self.status = <Box<dyn Status> as Clone>::clone(&self.status).minta_bayar();
           |                       +++++++++++++++++++++++++++++++++++           +

        error[E0507]: cannot move out of \`self.status\` which is behind a mutable reference
          --> src/lib.rs:27:23
           |
        27 |         self.status = self.status.konfirmasi();
           |                       ^^^^^^^^^^^ ------------ \`self.status\` moved due to this method call
           |                       |
           |                       move occurs because \`self.status\` has type \`Box<dyn Status>\`, which does not implement the \`Copy\` trait
           |
        note: \`Status::konfirmasi\` takes ownership of the receiver \`self\`, which moves \`self.status\`
          --> src/lib.rs:33:19
           |
        33 |     fn konfirmasi(self: Box<Self>) -> Box<dyn Status>;
           |                   ^^^^
        help: you could \`clone\` the value and consume it, if the following trait bounds could be satisfied: \`dyn Status: Sized\` and \`dyn Status: Clone\`
           |
        27 |         self.status = <Box<dyn Status> as Clone>::clone(&self.status).konfirmasi();
           |                       +++++++++++++++++++++++++++++++++++           +

        For more information about this error, try \`rustc --explain E0507\`.
        error: could not compile \`pesanan\` (lib) due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua kali `E0507`, tidak bisa memindahkan `self.status` keluar karena ia berada di balik mutable reference. Baris `note` menjelaskan rantainya. `minta_bayar` milik status mengambil kepemilikan `self`, jadi memanggilnya memindahkan `self.status`. Padahal `Pesanan` hanya dipinjam lewat `&mut self`, dan peminjam tidak boleh memindahkan isi milik orang lain, sama seperti aturan Rust Dasar Bab 4. Kalau boleh, akan ada saat ketika field `status` kosong sama sekali.',
      ),
      p(
        'Saran `help` menawarkan clone, tetapi dengan syarat yang tidak bisa dipenuhi trait object, jadi itu bukan jalan keluarnya. Jalan keluar yang benar adalah alasan Option ada sejak awal. `take` memindahkan status keluar secara sah dengan meninggalkan `None`, lalu status baru dimasukkan kembali. Rust Book menyebut cara ini juga menjamin `Pesanan` tidak bisa memakai status lama sesudah berubah. Kembalikan Option, dan program bagian 1 berjalan lagi.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`E0507` cannot move out of `self.status` which is behind a mutable reference',
            'Method yang mengambil `self` dipanggil pada field milik struct yang hanya dipinjam',
            'Simpan field dalam `Option`, keluarkan dengan `take`, lalu masukkan kembali',
          ],
          [
            '`E0507` cannot move out of `self.status` which is behind a shared reference',
            '`unwrap` dipanggil langsung pada Option di method dengan `&self`, sehingga mencoba memindahkan isinya',
            'Pinjam isinya lebih dulu dengan `as_ref`, seperti saran `help` dari compiler',
          ],
          [
            '`E0599` no method named `struk` found for struct `DrafPesanan`',
            'Di versi status sebagai tipe, method itu memang tidak ada di status ini',
            'Ikuti alurnya, panggil `minta_bayar` lalu `konfirmasi`',
          ],
          [
            'warning unused variable di default method',
            'Isi bawaan tidak memakai parameternya',
            'Awali nama parameter dengan garis bawah',
          ],
        ],
      ),
      p(
        'Baris pertama paling sering ditemui di luar state pattern juga. Setiap kali ingin mengganti isi field dengan hasil method yang menghabiskan isi lamanya, pola `take` lalu masukkan kembali adalah jawabannya.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghapus Option karena status selalu berisi',
            'Sesudah method selesai memang selalu `Some`',
            'Selama perpindahan, status harus keluar dulu dari field, dan tanpa Option itu ditolak `E0507`',
          ],
          [
            'Menulis default method yang mengembalikan `self` untuk semua status',
            'Mengurangi pengulangan',
            'Di trait object, tipe asli `self` tidak diketahui, sehingga cara ini tidak bisa',
          ],
          [
            'Lupa menyimpan hasil `minta_bayar` di versi status sebagai tipe',
            'Di versi pertama method mengubah nilai di tempat',
            'Nilai lama sudah habis dipakai, hasilnya harus disimpan dengan `let`',
          ],
          [
            'Selalu memakai state pattern karena dikenal dari bahasa lain',
            'Pola itu terkenal',
            'Rust Book menunjukkan status sebagai tipe sering lebih aman di Rust',
          ],
        ],
      ),
      p(
        'Tidak ada satu jawaban yang selalu benar. Versi trait object cocok bila status harus bisa berubah sesuai data saat program berjalan, misalnya status dibaca dari basis data. Versi tipe cocok bila alurnya diketahui di dalam kode dan kamu ingin compiler menjaganya.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Banyak kode di bab ini memakai pattern tanpa menyebutnya, `if let Some(s)` di `minta_bayar` dan `(nomor, item)` di perulangan layar. Sub-bab 4.3 mengumpulkan semua tempat pattern bisa muncul di Rust.',
      ),

      references(
        {
          label: 'Implementing an Object-Oriented Design Pattern',
          href: 'https://doc.rust-lang.org/stable/book/ch18-03-oo-design-patterns.html',
          source: 'The Rust Programming Language',
          note: 'State pattern, self Box Self, take dan as_ref, kelemahannya, dan status sebagai tipe',
        },
        {
          label: 'Characteristics of Object-Oriented Languages',
          href: 'https://doc.rust-lang.org/stable/book/ch18-01-what-is-oo.html',
          source: 'The Rust Programming Language',
          note: 'Enkapsulasi dengan pub dan default method sebagai pengganti pewarisan kode',
        },
        {
          label: 'Enum Option',
          href: 'https://doc.rust-lang.org/stable/std/option/enum.Option.html',
          source: 'Rust standard library',
          note: 'Method take dan as_ref',
        },
      ),
    ],
  ),
  written(
    'pattern-di-semua-tempat',
    'Pattern di Semua Tempat',
    14,
    'Pattern yang selama ini dipakai tanpa disadari, arm match, let yang membongkar tuple dan E0308 saat jumlah elemennya tidak cocok, if let yang dirangkai dengan else if dan else if let, let chain di edition 2024, while let untuk mengambil pesanan dari tumpukan, for dengan enumerate, serta parameter fungsi dan closure yang membongkar tuple.',
    [
      p(
        'Sejak Rust Dasar, kamu sudah menulis puluhan pattern. `Some(harga)` di arm `match`, `if let Some(kode)`, bahkan `let total = 0` pun memakai pattern. Rust Book membuka bab tentang pattern dengan kalimat yang pas, kamu sudah sering memakainya tanpa menyadarinya. Sub-bab ini mengumpulkan semua tempat pattern bisa muncul, supaya kamu melihat bahwa semuanya adalah satu ide yang sama.',
      ),
      p(
        'Idenya sederhana. Pattern adalah bentuk yang dicocokkan dengan sebuah nilai. Kalau nilainya cocok dengan bentuk itu, bagian-bagian nilai diambil dan diberi nama. Bayangkan kasir menerima nampan berisi tiga gelas, lalu berkata "gelas kiri untuk meja 1, tengah untuk meja 2, kanan untuk meja 3". Kasir sedang mencocokkan bentuk nampan dengan bentuk di kepalanya, lalu memberi nama setiap bagiannya.',
      ),

      terms(
        {
          term: 'pattern',
          meaning:
            'Bentuk yang dicocokkan dengan nilai, misalnya `Some(harga)`, `(nama, harga)`, atau sekadar nama variabel. Bila cocok, bagian-bagian nilai diberi nama sesuai posisinya di pattern.',
        },
        {
          term: 'destructuring',
          meaning:
            'Membongkar nilai yang tersusun, seperti tuple atau struct, menjadi bagian-bagiannya dengan pattern. Rust Book memakai istilah ini untuk `let (x, y, z) = (1, 2, 3)`.',
        },
        {
          term: 'arm `match`',
          meaning:
            'Satu baris di dalam `match` yang terdiri dari pattern, tanda panah gemuk, dan ekspresi yang dijalankan bila pattern itu cocok. Dibahas di Rust Dasar sub-bab 5.3.',
        },
        {
          term: 'let chain',
          meaning:
            'Beberapa kondisi dalam satu `if` yang dirangkai dengan `&&`, dan salah satunya atau lebih berupa `let` dengan pattern. Rust Reference mencatat bahwa bentuk ini hanya didukung mulai edition 2024.',
        },
      ),

      h2('1. let juga memakai pattern'),
      p(
        'Tempat pertama sudah dikenal baik, arm `match`. Rust Book mengingatkan syaratnya, `match` harus lengkap, setiap kemungkinan nilai harus tertangani, dan pattern `_` di arm terakhir menangkap semua sisa. Tempat kedua lebih mengejutkan. Setiap `let` sebenarnya berbentuk `let POLA = EKSPRESI`, dan `let stok = 12` memakai pattern paling sederhana, yaitu satu nama yang cocok dengan nilai apa pun. Program berikut memakai pattern di empat tempat sekaligus.',
      ),
      code(
        'text',
        `
        $ cargo new menu
            Creating binary (application) \`menu\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd menu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn cetak_baris(&(nama, harga): &(&str, u32)) {
            println!("{nama:<10} {harga:>6}");
        }

        fn main() {
            let (nama, harga, stok) = ("Latte", 22_000, 12);
            println!("{nama} {harga} sisa {stok}");

            let menu = [
                ("Latte", 22_000),
                ("Americano", 18_000),
                ("Brownies", 12_000),
            ];
            for (nomor, (nama, harga)) in menu.iter().enumerate() {
                println!("{}. {nama} {harga}", nomor + 1);
            }

            cetak_baris(&menu[0]);

            let total: u32 = menu.iter().map(|&(_, harga)| harga).sum();
            println!("Total {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running \`target/debug/menu\`
        Latte 22000 sisa 12
        1. Latte 22000
        2. Americano 18000
        3. Brownies 12000
        Latte       22000
        Total 52000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p('Baris pertama di `main` membongkar tuple tiga elemen menjadi tiga variabel sekaligus.'),
      code(
        'rust',
        `
            let (nama, harga, stok) = ("Latte", 22_000, 12);
            println!("{nama} {harga} sisa {stok}");
        `,
      ),
      p(
        'Rust membandingkan nilai `("Latte", 22_000, 12)` dengan pattern `(nama, harga, stok)`. Jumlah elemennya sama, jadi cocok, dan setiap posisi diberi nama. Pattern tuple ini berisi tiga pattern nama di dalamnya. Bagaimana kalau jumlahnya tidak sama?',
      ),
      code(
        'rust',
        `
        fn main() {
            let (nama, harga) = ("Latte", 22_000, 12);
            println!("{nama} {harga}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        error[E0308]: mismatched types
         --> src/main.rs:2:9
          |
        2 |     let (nama, harga) = ("Latte", 22_000, 12);
          |         ^^^^^^^^^^^^^   --------------------- this expression has type \`(&str, {integer}, {integer})\`
          |         |
          |         expected a tuple with 3 elements, found one with 2 elements
          |
          = note: expected tuple \`(&str, {integer}, {integer})\`
                     found tuple \`(_, _)\`

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya `E0308`, tipe tidak cocok. Bagi Rust, tuple dua elemen dan tuple tiga elemen adalah tipe yang berbeda, jadi pattern dua elemen tidak mungkin cocok dengan nilai tiga elemen. Kalimat "expected a tuple with 3 elements, found one with 2 elements" menyebut keduanya. Rust Book memberi dua jalan keluar, tambah nama untuk elemen ketiga, atau abaikan elemen itu dengan `_` atau `..`, yang dibahas di sub-bab 4.5.',
      ),

      h2('2. for, parameter fungsi, dan closure'),
      p(
        'Di perulangan `for`, kata yang tepat sesudah `for` adalah pattern. Kembali ke program bagian 1.',
      ),
      code(
        'rust',
        `
            for (nomor, (nama, harga)) in menu.iter().enumerate() {
                println!("{}. {nama} {harga}", nomor + 1);
            }
        `,
      ),
      p(
        '`enumerate` menghasilkan tuple berisi nomor urut dan elemennya, dan elemennya sendiri tuple berisi nama dan harga. Jadi bentuk setiap nilainya `(0, ("Latte", 22000))`, dan pattern `(nomor, (nama, harga))` meniru bentuk itu persis, tuple di dalam tuple. Karena `menu.iter()` menghasilkan reference, `nama` dan `harga` juga reference, dan `println!` tetap mencetak isinya.',
      ),
      p(
        'Parameter fungsi juga pattern. Biasanya hanya satu nama, seperti `nama: &str`, tetapi bisa juga membongkar.',
      ),
      code(
        'rust',
        `
        fn cetak_baris(&(nama, harga): &(&str, u32)) {
            println!("{nama:<10} {harga:>6}");
        }
        `,
      ),
      p(
        'Fungsi ini menerima reference ke tuple, dan pattern `&(nama, harga)` cocok dengan bentuk itu, tanda `&` untuk reference-nya dan tuple untuk isinya. Saat dipanggil dengan `&menu[0]`, `nama` berisi `"Latte"` dan `harga` berisi 22.000. Ini mengikuti contoh `print_coordinates` di Rust Book.',
      ),
      p(
        'Rust Book menambahkan bahwa parameter closure bisa memakai pattern dengan cara yang sama, karena closure mirip fungsi.',
      ),
      code(
        'rust',
        `
            let total: u32 = menu.iter().map(|&(_, harga)| harga).sum();
            println!("Total {total}");
        `,
      ),
      p(
        'Closure `|&(_, harga)| harga` menerima reference ke setiap tuple, membuang namanya dengan `_`, dan mengembalikan harganya. `sum` menjumlahkan semuanya menjadi 52.000, sesuai baris terakhir keluaran.',
      ),

      h2('3. if let yang dirangkai'),
      p(
        '`if let` dari Rust Dasar sub-bab 5.5 bisa dirangkai dengan `else if` biasa dan `else if let`. Rust Book menekankan bahwa kondisi di setiap cabang tidak harus saling berhubungan. Contohnya, kasir memilih promo untuk pelanggan dengan tiga pertimbangan yang tidak berkaitan, kode voucher, hari Jumat, dan jumlah poin yang dikirim aplikasi sebagai teks.',
      ),
      code(
        'rust',
        `
        fn main() {
            let kode_voucher: Option<&str> = None;
            let hari_jumat = false;
            let poin: Result<u32, _> = "340".parse();

            if let Some(kode) = kode_voucher {
                println!("Pakai voucher {kode}");
            } else if hari_jumat {
                println!("Jumat diskon 10 persen");
            } else if let Ok(poin) = poin {
                if poin > 300 {
                    println!("Tukar {poin} poin dengan kopi gratis");
                } else {
                    println!("Poin {poin} belum cukup");
                }
            } else {
                println!("Harga normal");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/menu\`
        Tukar 340 poin dengan kopi gratis
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tidak ada voucher dan bukan hari Jumat, jadi dua cabang pertama terlewati. `"340".parse()` berhasil, `Ok(poin)` cocok, dan 340 lebih dari 300. Perhatikan `if let Ok(poin) = poin`. Variabel `poin` yang baru, berisi angka, menutupi `poin` lama yang berisi `Result`, sama seperti shadowing di Rust Dasar Bab 2. `poin` yang baru hanya berlaku di dalam kurung kurawal cabang itu.',
      ),
      p(
        'Itulah sebabnya Rust Book menulis bahwa kondisi `poin > 300` harus diletakkan di dalam blok, dan tidak bisa digabung menjadi satu baris dengan `&&`. Kalimat itu sudah tidak sepenuhnya berlaku di edition 2024. Rust Reference mencatat bahwa mulai edition 2024, kondisi `if` boleh berupa let chain, dan nama dari pattern sudah bisa dipakai oleh kondisi sesudahnya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let kode_voucher: Option<&str> = None;
            let hari_jumat = false;
            let poin: Result<u32, _> = "340".parse();

            if let Some(kode) = kode_voucher {
                println!("Pakai voucher {kode}");
            } else if hari_jumat {
                println!("Jumat diskon 10 persen");
            } else if let Ok(poin) = poin
                && poin > 300
            {
                println!("Tukar {poin} poin dengan kopi gratis");
            } else {
                println!("Harga normal");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/menu\`
        Tukar 340 poin dengan kopi gratis
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hasilnya sama, dengan satu tingkat kurung kurawal lebih sedikit. Rust Reference menjelaskan urutannya, kondisi diperiksa dari kiri ke kanan dan berhenti di kondisi pertama yang gagal. Kalau `parse` gagal, `poin > 300` tidak pernah diperiksa. Bedanya dengan program sebelumnya, poin yang kurang dari 300 kini jatuh ke cabang Harga normal, bukan ke pesan poin belum cukup. Pakai let chain bila memang itu perilaku yang kamu inginkan. Bentuk penulisan dengan `&&` di baris baru adalah hasil `rustfmt`.',
      ),

      h2('4. while let'),
      p(
        '`while let` mengulang selama pattern-nya cocok. Di sub-bab 3.4, `while let Some(pesanan) = rx.recv().await` menerima pesanan dari channel sampai channel tertutup. Bentuk yang sama juga bekerja untuk vector. `pop` mengambil elemen terakhir dan mengembalikan `Some`, atau `None` bila vector sudah kosong.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut tumpukan = vec!["Latte", "Americano", "Brownies"];

            while let Some(pesanan) = tumpukan.pop() {
                println!("Membuat {pesanan}");
            }
            println!("Tumpukan kosong, sisa {}", tumpukan.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/menu\`
        Membuat Brownies
        Membuat Americano
        Membuat Latte
        Tumpukan kosong, sisa 0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesanan diambil dari yang paling akhir masuk, seperti tumpukan piring, sehingga Brownies dibuat lebih dulu. Begitu `pop` mengembalikan `None`, pattern `Some(pesanan)` tidak cocok lagi dan perulangan berhenti dengan sendirinya, tanpa perlu menghitung panjang vector. Rust Book memakai bentuk yang sama untuk channel antar thread, dengan `while let Ok(value) = rx.recv()`, karena `recv` menghasilkan `Err` saat pengirimnya sudah tidak ada.',
      ),
      table(
        ['Tempat', 'Contoh di sub-bab ini', 'Boleh gagal cocok?'],
        [
          ['Arm `match`', '`Some(harga) => ...`', 'Boleh, asal semua kemungkinan tertangani'],
          ['`let`', '`let (nama, harga, stok) = ...`', 'Tidak boleh'],
          ['`if let` dan `else if let`', '`if let Ok(poin) = poin`', 'Boleh, itulah gunanya'],
          [
            '`while let`',
            '`while let Some(pesanan) = tumpukan.pop()`',
            'Boleh, perulangan berhenti saat gagal',
          ],
          ['`for`', '`for (nomor, (nama, harga)) in ...`', 'Tidak boleh'],
          ['Parameter fungsi dan closure', '`&(nama, harga): &(&str, u32)`', 'Tidak boleh'],
        ],
      ),
      p(
        'Kolom terakhir adalah bahan sub-bab 4.4. Ada tempat yang menerima pattern yang bisa gagal, dan ada yang tidak, dan pesan error yang muncul bila keduanya tertukar layak dipahami.',
      ),

      h2('Coba sendiri'),
      p(
        'Rust Book menyebut satu kelemahan rangkaian `if let`, compiler tidak memeriksa kelengkapannya seperti pada `match`. Ubah program promo, hapus cabang `else` terakhir dan isi poinnya dengan teks yang bukan angka. Apakah compiler memperingatkan bahwa ada kasus yang tidak tertangani? Tebak dulu.',
      ),
      code(
        'rust',
        `
        fn main() {
            let kode_voucher: Option<&str> = None;
            let hari_jumat = false;
            let poin: Result<u32, _> = "tiga ratus".parse();

            if let Some(kode) = kode_voucher {
                println!("Pakai voucher {kode}");
            } else if hari_jumat {
                println!("Jumat diskon 10 persen");
            } else if let Ok(poin) = poin {
                println!("Poin {poin}");
            }
            println!("Selesai memilih promo");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/menu\`
        Selesai memilih promo
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tidak ada warning sama sekali. Tidak satu pun cabang cocok, jadi tidak ada promo yang tercetak, dan program langsung sampai ke baris Selesai memilih promo. Pelanggan ini tidak mendapat pesan apa pun tentang harganya, bug logika yang lolos tanpa suara. `match` akan menolak program seperti ini dengan `E0004`, seperti di Rust Dasar sub-bab 5.3. Pakai `match` bila semua kemungkinan harus tertangani, dan rangkaian `if let` bila memang tidak semua kasus perlu tindakan.',
      ),

      h2('Rangkuman'),
      ul(
        'Pattern adalah bentuk yang dicocokkan dengan nilai, dan bagian yang cocok diberi nama.',
        'Pattern muncul di arm `match`, `let`, `if let`, `while let`, `for`, serta parameter fungsi dan closure.',
        '`let` membongkar tuple dengan pattern, dan jumlah elemen yang tidak cocok ditolak `E0308`.',
        '`if let` bisa dirangkai dengan `else if` dan `else if let`, tetapi kelengkapannya tidak diperiksa compiler.',
        'Di edition 2024, let chain menggabungkan `if let` dengan kondisi lain memakai `&&`.',
        '`while let` berhenti dengan sendirinya saat pattern tidak cocok lagi, misalnya saat `pop` mengembalikan `None`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina menulis ulang perulangan menu dari bagian 2. Ia ingat `enumerate` memberi nomor urut, jadi ia menulis tiga nama sekaligus, nomor, nama, dan harga.',
      ),
      code(
        'rust',
        `
        fn main() {
            let menu = [
                ("Latte", 22_000),
                ("Americano", 18_000),
                ("Brownies", 12_000),
            ];
            for (nomor, nama, harga) in menu.iter().enumerate() {
                println!("{}. {nama} {harga}", nomor + 1);
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        error[E0308]: mismatched types
         --> src/main.rs:7:9
          |
        7 |     for (nomor, nama, harga) in menu.iter().enumerate() {
          |         ^^^^^^^^^^^^^^^^^^^^    ----------------------- this is an iterator with items of type \`(usize, &(&str, {integer}))\`
          |         |
          |         expected a tuple with 2 elements, found one with 3 elements
          |
          = note: expected tuple \`(usize, &(&str, {integer}))\`
                     found tuple \`(_, _, _)\`

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Lagi-lagi `E0308`, kali ini di perulangan `for`. Label di bawah `menu.iter().enumerate()` memberi petunjuk terpenting, iterator itu menghasilkan nilai bertipe `(usize, &(&str, {integer}))`. Bentuknya tuple dua elemen, nomor dan reference ke tuple menu, bukan tuple tiga elemen. `enumerate` tidak membuka tuple di dalamnya, ia hanya memasangkan setiap elemen dengan nomor urutnya.',
      ),
      p(
        'Perbaikannya adalah meniru bentuk nilai itu persis, `for (nomor, (nama, harga)) in menu.iter().enumerate()`, seperti di bagian 2. Cara membacanya, cocokkan kurung di pattern dengan kurung di tipe yang disebut compiler. Bila tipe mengandung tuple di dalam tuple, pattern-nya juga harus begitu.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`E0308` expected a tuple with 3 elements, found one with 2 elements',
            'Pattern di `let` punya lebih sedikit nama daripada elemen tuple',
            'Tambah nama, atau abaikan elemen dengan `_` atau `..`',
          ],
          [
            '`E0308` expected a tuple with 2 elements, found one with 3 elements di `for`',
            'Pattern meratakan tuple bersarang, misalnya dari `enumerate`',
            'Tiru bentuknya, `(nomor, (nama, harga))`',
          ],
          [
            'Tidak ada pesan, tetapi tidak ada cabang yang jalan',
            'Rangkaian `if let` tanpa `else` tidak diperiksa kelengkapannya',
            'Tambah `else`, atau ganti dengan `match`',
          ],
          [
            'Kondisi memakai versi lama sebuah variabel',
            'Pattern di `if let` membuat variabel baru yang menutupi nama lama hanya di dalam bloknya',
            'Pakai nama baru di dalam blok, atau let chain di edition 2024',
          ],
        ],
      ),
      p(
        'Dua baris pertama adalah error yang sama dengan arah berlawanan. Kunci membacanya selalu kalimat "expected ..., found ...". Yang disebut expected adalah bentuk nilai, dan yang disebut found adalah bentuk pattern-mu.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira `let x = 5` bukan pattern',
            'Terlihat seperti penugasan biasa',
            'Nama adalah pattern paling sederhana, dan aturan pattern berlaku juga untuknya',
          ],
          [
            'Meratakan tuple bersarang di pattern',
            'Pikiran membaca nomor, nama, harga sebagai tiga hal',
            'Pattern harus meniru bentuk nilai, termasuk tuple di dalam tuple',
          ],
          [
            'Memakai rangkaian `if let` untuk semua kasus',
            'Lebih ringkas daripada `match`',
            'Kasus yang terlupa tidak diperingatkan compiler',
          ],
          [
            'Menggabungkan `if let` dan kondisi lain dengan `&&` di edition lama',
            'Rust Book menyebut tidak bisa, jadi dihindari',
            'Di edition 2024 let chain diterima, di edition lama memang ditolak',
          ],
        ],
      ),
      p(
        'Kesalahan keempat menunjukkan bahwa Rust Book pun bisa tertinggal dari bahasanya. Bila buku dan compiler berbeda pendapat, compiler dan Rust Reference yang menentukan, dan edition di `Cargo.toml` ikut menentukan aturan mana yang berlaku.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Tabel di bagian 4 membagi tempat pattern menjadi dua golongan, yang boleh gagal cocok dan yang tidak. Sub-bab 4.4 menamai keduanya, refutable dan irrefutable, dan membahas error saat keduanya tertukar.',
      ),

      references(
        {
          label: 'All the Places Patterns Can Be Used',
          href: 'https://doc.rust-lang.org/stable/book/ch19-01-all-the-places-for-patterns.html',
          source: 'The Rust Programming Language',
          note: 'match, let, if let, while let, for, dan parameter fungsi sebagai tempat pattern',
        },
        {
          label: 'If expressions',
          href: 'https://doc.rust-lang.org/stable/reference/expressions/if-expr.html',
          source: 'The Rust Reference',
          note: 'Chains of conditions dan perbedaan edition 2024',
        },
      ),
    ],
  ),
  written(
    'refutability',
    'Refutability',
    13,
    'Dua golongan pattern, refutable yang bisa gagal cocok dan irrefutable yang selalu cocok, E0005 saat pattern yang bisa gagal ditulis di let, let else di dalam fungsi yang mengembalikan Option, warning saat if let dan let else diberi pattern yang selalu cocok, aturan untuk arm match, serta E0005 di parameter fungsi dan di perulangan for.',
    [
      p(
        'Di akhir sub-bab 4.3, tempat pattern terbagi dua. Di `if let` dan `while let`, pattern boleh gagal cocok, karena memang itulah gunanya. Di `let`, `for`, dan parameter fungsi, pattern tidak boleh gagal. Rust Book memberi nama untuk kedua golongan ini, refutable dan irrefutable, dan mengakui bahwa sehari-hari kamu jarang perlu memikirkannya. Yang perlu adalah mengenali konsep ini saat namanya muncul di pesan error.',
      ),
      p(
        'Analogi kasir membantu di sini. "Ambil gelas di nampan ini" selalu berhasil, karena nampan apa pun bisa diambil isinya. "Ambil gelas latte di nampan ini" bisa gagal, karena mungkin nampannya berisi americano. Instruksi pertama boleh diberikan tanpa rencana cadangan. Instruksi kedua butuh jawaban untuk pertanyaan "kalau tidak ada, lalu bagaimana?".',
      ),

      terms(
        {
          term: 'irrefutable',
          meaning:
            'Sifat pattern yang cocok dengan nilai apa pun, sehingga tidak mungkin gagal. Contoh Rust Book adalah `x` di `let x = 5`. Pattern tuple berisi nama-nama, seperti `(nama, harga)`, juga irrefutable untuk tuple dua elemen.',
        },
        {
          term: 'refutable',
          meaning:
            'Sifat pattern yang bisa gagal cocok untuk sebagian nilai. Contoh Rust Book adalah `Some(x)`, yang gagal bila nilainya `None`. Kata ini berasal dari refute, membantah, jadi pattern ini bisa "dibantah" oleh nilai yang tidak cocok.',
        },
        {
          term: '`E0005`',
          meaning:
            'Kode error saat pattern refutable ditulis di tempat yang mewajibkan pattern irrefutable, seperti `let`, parameter fungsi, atau `for`. Pesannya selalu menyebut pattern yang tidak tercakup, misalnya `None`.',
        },
      ),

      h2('1. Pattern yang bisa gagal di let'),
      p(
        'Rust Book menyusun aturannya begini. Parameter fungsi, `let`, dan perulangan `for` hanya menerima pattern irrefutable, karena program tidak bisa berbuat apa-apa yang masuk akal bila nilainya tidak cocok. Contohnya, kasir ingin mengambil harga latte dari fungsi `cari_harga`, yang mengembalikan `Option` karena menu bisa saja tidak ada.',
      ),
      code(
        'text',
        `
        $ cargo new harga-menu
            Creating binary (application) \`harga-menu\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd harga-menu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn cari_harga(nama: &str) -> Option<u32> {
            match nama {
                "Latte" => Some(22_000),
                "Americano" => Some(18_000),
                _ => None,
            }
        }

        fn main() {
            let Some(harga) = cari_harga("Latte");
            println!("Harga {harga}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling harga-menu v0.1.0 (/home/dimas/belajar-rust/harga-menu)
        error[E0005]: refutable pattern in local binding
          --> src/main.rs:10:9
           |
        10 |     let Some(harga) = cari_harga("Latte");
           |         ^^^^^^^^^^^ pattern \`None\` not covered
           |
           = note: \`let\` bindings require an "irrefutable pattern", like a \`struct\` or an \`enum\` with only one variant
           = note: for more information, visit https://doc.rust-lang.org/book/ch19-02-refutability.html
           = note: the matched value is of type \`Option<u32>\`
        help: you might want to use \`let...else\` to handle the variant that isn't matched
           |
        10 |     let Some(harga) = cari_harga("Latte") else { todo!() };
           |                                           ++++++++++++++++

        For more information about this error, try \`rustc --explain E0005\`.
        error: could not compile \`harga-menu\` (bin "harga-menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya "refutable pattern in local binding", pattern refutable di pengikatan variabel lokal, dan labelnya menyebut alasannya, pattern `None` tidak tercakup. Kita tahu latte ada di menu, tetapi compiler hanya melihat tipe hasil `cari_harga`, yaitu `Option<u32>`, dan tipe itu bisa berisi `None`. Kalau nilainya `None`, `harga` akan diisi apa? Tidak ada jawaban yang masuk akal, jadi compiler menolak.',
      ),
      p(
        'Catatan `note` kedua menarik. Compiler memberi alamat halaman Rust Book tentang refutability, halaman yang juga menjadi rujukan sub-bab ini. Catatan ketiga menyebut tipe nilai yang dicocokkan. Saran `help` di bawahnya menawarkan `let...else` dengan isi `todo!()`, sekadar tempat yang harus kamu isi sendiri.',
      ),

      h2('2. let else di dalam fungsi'),
      p(
        'Di Rust Dasar sub-bab 5.5, `let else` dipakai di `main` untuk keluar lebih awal. Rust Book memakainya sebagai perbaikan utama untuk `E0005`, karena blok `else` menjawab pertanyaan "kalau tidak cocok, lalu bagaimana?". Bentuk ini paling berguna di dalam fungsi yang hasilnya sendiri juga `Option`. Fungsi `total` di bawah menjumlahkan harga semua pesanan, dan menyerah dengan `None` bila ada satu menu saja yang tidak dikenal.',
      ),
      code(
        'rust',
        `
        fn cari_harga(nama: &str) -> Option<u32> {
            match nama {
                "Latte" => Some(22_000),
                "Americano" => Some(18_000),
                _ => None,
            }
        }

        fn total(pesanan: &[&str]) -> Option<u32> {
            let mut jumlah = 0;
            for nama in pesanan {
                let Some(harga) = cari_harga(nama) else {
                    println!("{nama} tidak ada di menu");
                    return None;
                };
                jumlah += harga;
            }
            Some(jumlah)
        }

        fn main() {
            println!("{:?}", total(&["Latte", "Americano"]));
            println!("{:?}", total(&["Latte", "Matcha", "Americano"]));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling harga-menu v0.1.0 (/home/dimas/belajar-rust/harga-menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/harga-menu\`
        Some(40000)
        Matcha tidak ada di menu
        None
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesanan pertama berisi latte dan americano, totalnya 40.000. Pesanan kedua berisi matcha, yang tidak ada di menu. Saat sampai di matcha, pattern `Some(harga)` gagal cocok, blok `else` mencetak pesan lalu `return None` keluar dari seluruh fungsi. Americano sesudahnya tidak pernah diperiksa. Kode sesudah `let else` hanya memikirkan kasus berhasil, karena kasus gagal sudah disingkirkan di depan.',
      ),

      h2('3. Pattern yang selalu cocok di if let'),
      p(
        'Kebalikannya juga ada. `if let`, `while let`, dan `let else` menerima pattern refutable dan irrefutable, tetapi Rust Book menyebut compiler memperingatkan pattern irrefutable di sana. Alasannya, gunanya pernyataan bersyarat adalah berperilaku berbeda saat cocok dan saat gagal, dan pattern yang tidak bisa gagal membuat syaratnya tidak berarti.',
      ),
      code(
        'rust',
        `
        fn main() {
            if let harga = 22_000 {
                println!("Harga {harga}");
            }

            let stok = 12 else {
                return;
            };
            println!("Stok {stok}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling harga-menu v0.1.0 (/home/dimas/belajar-rust/harga-menu)
        warning: irrefutable \`if let\` pattern
         --> src/main.rs:2:8
          |
        2 |     if let harga = 22_000 {
          |        ^^^^^^^^^^^^^^^^^^
          |
          = note: this pattern will always match, so the \`if let\` is useless
          = help: consider replacing the \`if let\` with a \`let\`
          = note: \`#[warn(irrefutable_let_patterns)]\` on by default

        warning: unreachable \`else\` clause
         --> src/main.rs:6:19
          |
        6 |     let stok = 12 else {
          |     ------------- ^^^^
          |     |
          |     assigning to binding pattern will always succeed
          |
          = note: this pattern always matches, so the else clause is unreachable

        warning: \`harga-menu\` (bin "harga-menu") generated 2 warnings
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/harga-menu\`
        Harga 22000
        Stok 12
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua warning, dan program tetap berjalan. Yang pertama menyebut `if let` itu tidak berguna karena pattern-nya selalu cocok, dan menyarankan `let` biasa. Yang kedua menyebut blok `else` milik `let else` tidak akan pernah dicapai. Berbeda dari `E0005`, ini bukan error, karena programnya tetap masuk akal, hanya ditulis dengan cara yang membingungkan pembaca. Biasanya warning seperti ini tanda ada yang salah ketik, misalnya `Some(...)` yang terlupa.',
      ),

      h2('4. Aturan untuk arm match'),
      p(
        'Rust Book menyimpulkan aturan untuk `match` dari dua golongan tadi. Setiap arm memakai pattern refutable, kecuali arm terakhir, yang sebaiknya menangkap semua sisa dengan pattern irrefutable seperti `_` atau sebuah nama. `match` dengan satu arm irrefutable saja juga diizinkan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let tumpukan = vec!["Latte"];
            match tumpukan.len() {
                jumlah => println!("Ada {jumlah} pesanan"),
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling harga-menu v0.1.0 (/home/dimas/belajar-rust/harga-menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/harga-menu\`
        Ada 1 pesanan
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Arm satu-satunya, `jumlah`, cocok dengan angka berapa pun, jadi `match` ini lengkap dan tidak ada warning. Tetapi Rust Book berterus terang, bentuk ini tidak terlalu berguna dan bisa diganti `let jumlah = tumpukan.len();` yang lebih sederhana. Ia ditampilkan di sini hanya untuk melengkapi aturan.',
      ),
      table(
        ['Tempat', 'Menerima', 'Bila salah golongan'],
        [
          ['`let`, `for`, parameter fungsi dan closure', 'Hanya irrefutable', 'Error `E0005`'],
          [
            '`if let`, `while let`, `let else`',
            'Keduanya, tetapi irrefutable diberi warning',
            'Warning irrefutable pattern',
          ],
          [
            'Arm `match` selain terakhir',
            'Refutable',
            'Arm sesudahnya diberi warning unreachable pattern',
          ],
          [
            'Arm `match` terakhir',
            'Biasanya irrefutable, supaya lengkap',
            'Error `E0004` bila ada kasus tidak tercakup',
          ],
        ],
      ),
      p(
        'Baris ketiga tabel ini akan terlihat langsung di studi kasus sub-bab 4.5, saat sebuah arm yang irrefutable tanpa sengaja menangkap semua nilai.',
      ),

      h2('Coba sendiri'),
      p(
        'Parameter fungsi juga hanya menerima pattern irrefutable. Tulis fungsi `cetak` yang langsung membongkar `Option` di parameternya, dengan harapan fungsi itu hanya dipanggil dengan `Some`. Apakah compiler menerimanya, mengingat pemanggilnya memang selalu mengirim `Some`? Tebak dulu.',
      ),
      code(
        'rust',
        `
        fn cetak(Some(harga): Option<u32>) {
            println!("Harga {harga}");
        }

        fn main() {
            cetak(Some(12_000));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling harga-menu v0.1.0 (/home/dimas/belajar-rust/harga-menu)
        error[E0005]: refutable pattern in function argument
         --> src/main.rs:1:10
          |
        1 | fn cetak(Some(harga): Option<u32>) {
          |          ^^^^^^^^^^^ pattern \`None\` not covered
          |
          = note: the matched value is of type \`Option<u32>\`

        For more information about this error, try \`rustc --explain E0005\`.
        error: could not compile \`harga-menu\` (bin "harga-menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ditolak dengan `E0005`, kali ini "refutable pattern in function argument". Compiler tidak melihat pemanggilnya, ia melihat tipe parameter. `Option<u32>` bisa berisi `None`, dan fungsi tidak punya tempat untuk menangani `None`. Ada dua perbaikan. Kalau fungsi memang hanya butuh harga, ubah parameternya menjadi `harga: u32` dan biarkan pemanggil yang membongkar `Option`. Kalau fungsi memang harus menerima `Option`, tangani kedua kasusnya di dalam fungsi dengan `match` atau `let else`.',
      ),

      h2('Rangkuman'),
      ul(
        'Pattern irrefutable selalu cocok, seperti sebuah nama. Pattern refutable bisa gagal, seperti `Some(x)`.',
        '`let`, `for`, serta parameter fungsi dan closure hanya menerima pattern irrefutable, kalau tidak ditolak `E0005`.',
        '`let else` memberi pattern refutable tempat untuk kasus gagal, dan blok `else`-nya wajib keluar, misalnya dengan `return` atau `continue`.',
        '`if let`, `while let`, dan `let else` dengan pattern irrefutable hanya diberi warning, karena syaratnya tidak berarti.',
        'Arm `match` memakai pattern refutable, dan arm terakhir biasanya irrefutable supaya `match` lengkap.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina membuat laporan total harga dari daftar pesanan. Hasil `cari_harga` untuk setiap pesanan dikumpulkan dulu ke vector dengan `map` dan `collect` dari Rust Menengah Bab 6, lalu dijumlahkan. Ia ingin menu yang tidak dikenal dilewati saja, jadi ia menulis `Some(harga)` langsung di perulangan, berharap `None` terlewat dengan sendirinya.',
      ),
      code(
        'rust',
        `
        fn cari_harga(nama: &str) -> Option<u32> {
            match nama {
                "Latte" => Some(22_000),
                "Americano" => Some(18_000),
                _ => None,
            }
        }

        fn main() {
            let pesanan = ["Latte", "Matcha", "Americano"];
            let daftar_harga: Vec<Option<u32>> = pesanan.iter().map(|nama| cari_harga(nama)).collect();

            let mut total = 0;
            for Some(harga) in daftar_harga {
                total += harga;
            }
            println!("Total {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling harga-menu v0.1.0 (/home/dimas/belajar-rust/harga-menu)
        error[E0005]: refutable pattern in \`for\` loop binding
          --> src/main.rs:14:9
           |
        14 |     for Some(harga) in daftar_harga {
           |         ^^^^^^^^^^^ pattern \`None\` not covered
           |
           = note: the matched value is of type \`Option<u32>\`

        For more information about this error, try \`rustc --explain E0005\`.
        error: could not compile \`harga-menu\` (bin "harga-menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya "refutable pattern in `for` loop binding". Perulangan `for` tidak melewati nilai yang tidak cocok. Setiap nilai dari iterator harus cocok dengan pattern-nya, karena `for` tidak punya cabang untuk kasus gagal. Harapan Rina, `None` dilewati, adalah perilaku yang masuk akal tetapi bukan perilaku `for`.',
      ),
      p(
        'Perbaikannya, ambil setiap nilai dengan pattern irrefutable, sebuah nama, lalu bongkar di dalam perulangan dengan `let else`. Blok `else` memakai `continue`, yang keluar dari putaran ini dan lanjut ke nilai berikutnya.',
      ),
      code(
        'rust',
        `
        fn cari_harga(nama: &str) -> Option<u32> {
            match nama {
                "Latte" => Some(22_000),
                "Americano" => Some(18_000),
                _ => None,
            }
        }

        fn main() {
            let pesanan = ["Latte", "Matcha", "Americano"];
            let daftar_harga: Vec<Option<u32>> = pesanan.iter().map(|nama| cari_harga(nama)).collect();

            let mut total = 0;
            for item in daftar_harga {
                let Some(harga) = item else {
                    println!("Satu item dilewati, tidak ada di menu");
                    continue;
                };
                total += harga;
            }
            println!("Total {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling harga-menu v0.1.0 (/home/dimas/belajar-rust/harga-menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/harga-menu\`
        Satu item dilewati, tidak ada di menu
        Total 40000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Matcha dilewati dengan pesan, dan totalnya 40.000 dari latte dan americano. Pesan "dilewati" itu juga penting. Melewati data secara diam-diam membuat laporan terlihat benar padahal kurang, jadi kasus gagal sebaiknya meninggalkan jejak, seperti pelajaran laci kas di Rust Dasar sub-bab 5.5.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`E0005` refutable pattern in local binding',
            'Pattern seperti `Some(x)` ditulis di `let` biasa',
            'Pakai `let else`, `if let`, atau `match`',
          ],
          [
            '`E0005` refutable pattern in function argument',
            'Parameter fungsi membongkar nilai yang bisa berbeda varian',
            'Terima nilai yang sudah dibongkar, atau tangani semua varian di dalam fungsi',
          ],
          [
            '`E0005` refutable pattern in `for` loop binding',
            '`for` diharapkan melewati nilai yang tidak cocok',
            'Ambil nilainya dengan nama, lalu bongkar dengan `let else` dan `continue`',
          ],
          [
            'warning irrefutable `if let` pattern atau unreachable `else` clause',
            'Pattern di tempat bersyarat selalu cocok',
            'Ganti dengan `let` biasa, atau perbaiki pattern-nya bila ada yang terlupa',
          ],
        ],
      ),
      p(
        'Semua `E0005` dibaca dengan cara yang sama. Lihat label "pattern ... not covered", itulah kasus yang belum kamu jawab. Lalu pilih tempat yang punya ruang untuk jawabannya.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `let Some(x) = ...` karena yakin nilainya pasti ada',
            'Programmer tahu datanya',
            'Compiler hanya melihat tipe, dan tipe `Option` bisa berisi `None`',
          ],
          [
            'Mengira `for` melewati nilai yang tidak cocok',
            'Terdengar seperti penyaring',
            'Setiap nilai wajib cocok, kalau tidak ditolak `E0005`',
          ],
          [
            'Mengabaikan warning irrefutable pattern',
            'Programnya tetap jalan',
            'Sering tanda salah ketik, misalnya `Some(...)` yang terlupa',
          ],
          [
            'Memakai `unwrap` untuk menghilangkan `E0005`',
            'Error-nya hilang',
            'Kasus gagal berubah menjadi panic saat program berjalan',
          ],
        ],
      ),
      p(
        'Kesalahan keempat paling menggoda. `let harga = cari_harga("Latte").unwrap();` memang ter-compile, tetapi pertanyaan "kalau tidak ada, lalu bagaimana?" dijawab dengan menghentikan program. Rust Menengah Bab 2 membahas kapan jawaban itu pantas, dan biasanya jawabannya tidak.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Sub-bab 4.5 menutup bab ini dengan seluruh sintaks pattern, membongkar struct dan enum bersarang, mengabaikan bagian nilai, menambah syarat dengan match guard, dan mengikat nilai sambil mengujinya dengan tanda at.',
      ),

      references({
        label: 'Refutability: Whether a Pattern Might Fail to Match',
        href: 'https://doc.rust-lang.org/stable/book/ch19-02-refutability.html',
        source: 'The Rust Programming Language',
        note: 'Pattern refutable dan irrefutable, E0005, let else, dan warning untuk pattern yang selalu cocok',
      }),
    ],
  ),
  written(
    'sintaks-pattern-lanjutan',
    'Sintaks Pattern Lanjutan',
    20,
    'Seluruh sintaks pattern dari Rust Book, membongkar struct sambil menguji nilai field, enum bersarang, mengabaikan nilai dengan garis bawah, nama berawalan garis bawah, dan dua titik, error saat dua titik dipakai dua kali, perbedaan garis bawah dengan nama berawalan garis bawah yang tetap memindahkan nilai, match guard beserta urutannya dengan garis tegak, pengikatan dengan tanda at, dan variabel di pattern yang menutupi variabel di luar match.',
    [
      p(
        'Di Rust Dasar sub-bab 5.5, kamu sudah memakai beberapa sintaks pattern di `match`, garis tegak untuk "ini atau itu" dan range seperti `1..=3`. Sub-bab ini melengkapinya dengan semua sintaks lain dari Rust Book. Hasilnya, satu `match` bisa membedakan pesanan bawa pulang dari pesanan di meja, pembayaran kartu lunas dari kartu cicilan, dan pembelian eceran dari rombongan, tanpa satu pun `if` bertingkat.',
      ),
      p(
        'Jangan berusaha menghafal semuanya sekaligus. Bacalah setiap bagian sebagai jawaban untuk satu pertanyaan, bagaimana mengambil sebagian isi struct, bagaimana mengabaikan bagian yang tidak perlu, bagaimana menambah syarat yang tidak bisa ditulis sebagai bentuk, dan bagaimana menyimpan nilai yang sedang diuji.',
      ),

      terms(
        {
          term: 'match guard',
          meaning:
            'Syarat `if` tambahan yang ditulis sesudah pattern di arm `match`. Arm itu hanya dipilih bila pattern cocok dan syaratnya benar. Rust Book menyebut match guard berguna untuk ide yang tidak bisa diungkapkan oleh pattern saja.',
        },
        {
          term: 'pengikatan `@`',
          meaning:
            'Operator at, ditulis `nama @ pattern`, yang menguji nilai dengan pattern sekaligus menyimpan nilai itu di variabel. Contohnya `jumlah @ 1..=3` menguji apakah nilainya antara 1 dan 3, dan bila ya menyimpannya di `jumlah`.',
        },
        {
          term: '`..` di pattern',
          meaning:
            'Dua titik di dalam pattern berarti "abaikan semua sisanya", misalnya semua field struct yang tidak disebut, atau elemen-elemen tengah sebuah tuple. Berbeda dari `..=` di range.',
        },
        {
          term: 'shadowing di pattern',
          meaning:
            'Nama di dalam pattern selalu membuat variabel baru. Bila namanya sama dengan variabel di luar `match`, variabel luar tertutup selama arm itu, bukan dibandingkan. Rust Book menyebut ini komplikasi saat memakai nama di `match`, `if let`, atau `while let`.',
        },
      ),

      h2('1. Membongkar struct'),
      p(
        'Pattern bisa membongkar struct menjadi field-fieldnya, sama seperti tuple di sub-bab 4.3. Lebih dari itu, sebagian field bisa diuji dengan nilai tertentu sementara field lain diberi nama. Kopi Pagi mencatat pesanan dengan nomor meja dan jumlah gelas, dan meja 0 berarti bawa pulang.',
      ),
      code(
        'text',
        `
        $ cargo new pola
            Creating binary (application) \`pola\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd pola
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        struct Pesanan {
            meja: u32,
            gelas: u32,
        }

        fn jelaskan(pesanan: &Pesanan) {
            match pesanan {
                Pesanan { meja: 0, gelas } => println!("Bawa pulang, {gelas} gelas"),
                Pesanan { meja, gelas: 1 } => println!("Meja {meja}, satu gelas"),
                Pesanan { meja, gelas } => println!("Meja {meja}, {gelas} gelas"),
            }
        }

        fn main() {
            let Pesanan {
                meja: nomor,
                gelas: jumlah,
            } = Pesanan { meja: 4, gelas: 2 };
            println!("Dibongkar: meja {nomor}, {jumlah} gelas");

            jelaskan(&Pesanan { meja: 0, gelas: 3 });
            jelaskan(&Pesanan { meja: 5, gelas: 1 });
            jelaskan(&Pesanan { meja: 0, gelas: 1 });
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/pola\`
        Dibongkar: meja 4, 2 gelas
        Bawa pulang, 3 gelas
        Meja 5, satu gelas
        Bawa pulang, 1 gelas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di `main`, `let Pesanan { meja: nomor, gelas: jumlah } = ...` membongkar struct dan menamai field `meja` sebagai `nomor` dan field `gelas` sebagai `jumlah`. Rust Book menunjukkan bahwa nama variabel tidak harus sama dengan nama field. Tetapi menyamakannya lebih mudah diingat, jadi ada bentuk singkat, cukup tulis nama field-nya, seperti `Pesanan { meja, gelas }` di arm ketiga.',
      ),
      p(
        'Di fungsi `jelaskan`, arm pertama menguji `meja: 0` dan menamai `gelas`. Arm kedua menamai `meja` dan menguji `gelas: 1`. Arm ketiga menangkap sisanya. Perhatikan pesanan terakhir, meja 0 dengan satu gelas. Ia cocok dengan arm pertama dan juga arm kedua, tetapi yang tercetak Bawa pulang. Rust Book mengingatkan bahwa `match` berhenti di pattern pertama yang cocok, jadi urutan arm menentukan hasilnya.',
      ),

      h2('2. Enum bersarang'),
      p(
        'Rust Book menjelaskan bahwa pattern untuk membongkar enum mengikuti cara data di dalam varian itu didefinisikan. Varian seperti tuple dibongkar dengan kurung, varian seperti struct dibongkar dengan kurung kurawal. Pattern juga bisa masuk lebih dalam, ke enum di dalam enum. Pembayaran di Kopi Pagi bisa tunai, atau non tunai lewat QRIS atau kartu, dan kartu bisa lunas atau dicicil.',
      ),
      code(
        'rust',
        `
        enum Kanal {
            Qris(u32),
            Kartu { nominal: u32, cicilan: u32 },
        }

        enum Bayar {
            Tunai(u32),
            NonTunai(Kanal),
        }

        fn catat(bayar: Bayar) {
            match bayar {
                Bayar::Tunai(uang) => println!("Tunai {uang}"),
                Bayar::NonTunai(Kanal::Qris(nominal)) => println!("QRIS {nominal}"),
                Bayar::NonTunai(Kanal::Kartu {
                    nominal,
                    cicilan: 0,
                }) => {
                    println!("Kartu {nominal} lunas")
                }
                Bayar::NonTunai(Kanal::Kartu { nominal, cicilan }) => {
                    println!("Kartu {nominal} dicicil {cicilan} kali")
                }
            }
        }

        fn main() {
            catat(Bayar::Tunai(50_000));
            catat(Bayar::NonTunai(Kanal::Qris(34_000)));
            catat(Bayar::NonTunai(Kanal::Kartu {
                nominal: 120_000,
                cicilan: 0,
            }));
            catat(Bayar::NonTunai(Kanal::Kartu {
                nominal: 600_000,
                cicilan: 3,
            }));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pola\`
        Tunai 50000
        QRIS 34000
        Kartu 120000 lunas
        Kartu 600000 dicicil 3 kali
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`Bayar::NonTunai(Kanal::Qris(nominal))` mencocokkan dua tingkat sekaligus, varian luar `NonTunai` yang berisi varian dalam `Qris`, lalu menamai angkanya. Dua arm terakhir sama-sama kartu, yang satu menguji `cicilan: 0` dan yang lain menamai `cicilan`. Seperti di bagian 1, nilai yang diuji dan nilai yang dinamai bisa dicampur dalam satu pattern, di tingkat mana pun. `match` ini tetap diperiksa kelengkapannya, jadi bila kelak ada kanal baru, compiler akan menunjuk arm yang belum ada.',
      ),

      h2('3. Mengabaikan bagian nilai'),
      p(
        'Rust Book menyebut empat cara mengabaikan nilai di pattern, `_` untuk seluruh nilai, `_` di dalam pattern lain untuk sebagiannya, nama berawalan garis bawah, dan `..` untuk semua sisanya. Struk Kopi Pagi punya empat field, tetapi menghitung kembalian hanya butuh dua.',
      ),
      code(
        'rust',
        `
        struct Struk {
            nomor: u32,
            kasir: String,
            total: u32,
            tunai: u32,
        }

        fn main() {
            let struk = Struk {
                nomor: 17,
                kasir: String::from("Rina"),
                total: 34_000,
                tunai: 50_000,
            };
            println!("Struk {} oleh {}", struk.nomor, struk.kasir);

            let Struk { total, tunai, .. } = struk;
            println!("Kembalian {}", tunai - total);

            let jam_ramai = (7, 8, 9, 12, 17);
            let (pertama, .., terakhir) = jam_ramai;
            println!("Ramai mulai jam {pertama} sampai jam {terakhir}");

            let (_, kedua, _, keempat, _) = jam_ramai;
            println!("Jam kedua {kedua}, jam keempat {keempat}");

            let _catatan = "belum dipakai";
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/pola\`
        Struk 17 oleh Rina
        Kembalian 16000
        Ramai mulai jam 7 sampai jam 17
        Jam kedua 8, jam keempat 12
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`Struk { total, tunai, .. }` mengambil dua field dan mengabaikan sisanya, lebih ringkas daripada menulis `nomor: _, kasir: _`. Pada tuple, `(pertama, .., terakhir)` mengambil elemen pertama dan terakhir, dan `..` mengisi sebanyak yang diperlukan di tengah. `(_, kedua, _, keempat, _)` memakai `_` di beberapa posisi sekaligus. Terakhir, `_catatan` tidak dipakai di mana pun, tetapi tidak ada warning unused variable, karena namanya diawali garis bawah. Rust Book menyebut ini berguna saat membuat prototipe.',
      ),
      p(
        'Satu aturan untuk `..`, pemakaiannya harus jelas. Bagaimana kalau ingin mengambil elemen kedua dengan dua titik di kiri dan kanannya?',
      ),
      code(
        'rust',
        `
        fn main() {
            let jam_ramai = (7, 8, 9, 12, 17);
            let (.., kedua, ..) = jam_ramai;
            println!("{kedua}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
        error: \`..\` can only be used once per tuple pattern
         --> src/main.rs:3:21
          |
        3 |     let (.., kedua, ..) = jam_ramai;
          |          --         ^^ can only be used once per tuple pattern
          |          |
          |          previously used here

        error: could not compile \`pola\` (bin "pola") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ditolak, `..` hanya boleh sekali dalam satu pattern tuple. Rust Book menjelaskan alasannya, Rust tidak bisa menentukan berapa elemen yang diabaikan sebelum `kedua` dan berapa sesudahnya. Nama `kedua` tidak punya arti khusus bagi Rust. Untuk elemen kedua, tulis `(_, kedua, ..)`.',
      ),
      p(
        'Ada beda halus antara `_` dan nama berawalan garis bawah, dan beda ini bisa memunculkan error. Rust Book menegaskan bahwa `_catatan` tetap mengikat nilai, sedangkan `_` sama sekali tidak mengikat.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = Some(String::from("tanpa gula"));

            if let Some(_isi) = catatan {
                println!("Ada catatan");
            }

            println!("{catatan:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
        error[E0382]: borrow of partially moved value: \`catatan\`
         --> src/main.rs:8:16
          |
        4 |     if let Some(_isi) = catatan {
          |                 ---- value partially moved here
        ...
        8 |     println!("{catatan:?}");
          |                ^^^^^^^ value borrowed here after partial move
          |
          = note: partial move occurs because value has type \`String\`, which does not implement the \`Copy\` trait
        help: borrow this binding in the pattern to avoid moving the value
          |
        4 |     if let Some(ref _isi) = catatan {
          |                 +++

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`pola\` (bin "pola") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0382`, catatan dipinjam sesudah sebagian isinya dipindah. Pattern `Some(_isi)` memindahkan `String` di dalam `Option` ke variabel `_isi`, walaupun `_isi` tidak pernah dipakai. Garis bawah di depan nama hanya membungkam warning, bukan mencegah perpindahan. Saran `help` menyebut kata kunci `ref`, cara lama untuk meminjam di dalam pattern, tetapi ada cara yang lebih sederhana. Kalau isinya memang tidak perlu, pakai `_` saja.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = Some(String::from("tanpa gula"));

            if let Some(_) = catatan {
                println!("Ada catatan");
            }

            println!("{catatan:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pola\`
        Ada catatan
        Some("tanpa gula")
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Karena `_` tidak mengikat apa pun, tidak ada yang dipindah, dan `catatan` masih utuh di baris terakhir. Bila isinya perlu dibaca tanpa dipindah, cocokkan reference-nya, `if let Some(isi) = &catatan`, sehingga `isi` menjadi reference, seperti `nama` dan `harga` dari `menu.iter()` di sub-bab 4.3.',
      ),

      h2('4. Match guard'),
      p(
        'Ada syarat yang tidak bisa ditulis sebagai bentuk. Contoh Rust Book adalah "angka genap". Contoh lain yang sering muncul, membandingkan dengan variabel yang nilainya baru diketahui saat program berjalan, misalnya batas poin untuk menukar kopi gratis yang bisa diubah pemilik kafe. Untuk itu ada match guard, syarat `if` sesudah pattern. Program berikut membagi member berdasarkan poinnya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let poin_tukar = 300;

            for poin in [Some(450), Some(120), None] {
                match poin {
                    Some(jumlah) if jumlah >= poin_tukar => {
                        println!("{jumlah} poin, bisa tukar kopi gratis")
                    }
                    Some(jumlah) => println!("{jumlah} poin, kumpulkan lagi"),
                    None => println!("Belum jadi member"),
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
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/pola\`
        450 poin, bisa tukar kopi gratis
        120 poin, kumpulkan lagi
        Belum jadi member
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Untuk `Some(450)`, pattern `Some(jumlah)` cocok, lalu syarat `jumlah >= poin_tukar` diperiksa dan benar, sehingga arm pertama dipilih. Untuk `Some(120)`, pattern arm pertama cocok tetapi syaratnya salah, jadi Rust lanjut ke arm kedua, yang tanpa syarat dan menangkap semua `Some`. Syarat boleh memakai variabel yang dibuat pattern-nya, seperti `jumlah`, dan juga variabel di luar `match`, seperti `poin_tukar`. Arm pertama terlalu panjang untuk satu baris, jadi `rustfmt` memberinya kurung kurawal.',
      ),
      p(
        'Rust Book menyebut harga dari kebebasan ini, compiler tidak memeriksa kelengkapan dengan memperhitungkan isi match guard. Buktinya, hapus arm kedua.',
      ),
      code(
        'rust',
        `
        fn main() {
            let poin_tukar = 300;

            for poin in [Some(450), Some(120), None] {
                match poin {
                    Some(jumlah) if jumlah >= poin_tukar => {
                        println!("{jumlah} poin, bisa tukar kopi gratis")
                    }
                    None => println!("Belum jadi member"),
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
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
        error[E0004]: non-exhaustive patterns: \`Some(_)\` not covered
          --> src/main.rs:5:15
           |
         5 |         match poin {
           |               ^^^^ pattern \`Some(_)\` not covered
           |
        note: \`Option<i32>\` defined here
          --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/option.rs:598:0
          ::: /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/option.rs:606:4
           |
           = note: not covered
           = note: the matched value is of type \`Option<i32>\`
           = note: match arms with guards don't count towards exhaustivity
        help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown
           |
         9 ~             None => println!("Belum jadi member"),
        10 ~             Some(_) => todo!(),
           |

        For more information about this error, try \`rustc --explain E0004\`.
        error: could not compile \`pola\` (bin "pola") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0004`, pattern `Some(_)` tidak tercakup. Bagi kita jelas bahwa poin yang kurang dari batas tidak punya arm, tetapi compiler tidak menganalisis isi syarat sama sekali. Catatan `note` menyatakannya terang-terangan, arm yang punya match guard tidak dihitung untuk kelengkapan. Kembalikan arm kedua. Rust Book juga menulis bahwa match guard hanya ada di `match`, bukan di `if let` atau `while let`. Untuk `if let`, let chain dari sub-bab 4.3 memberi efek serupa di edition 2024.',
      ),

      h2('5. Mengikat sambil menguji dengan @'),
      p(
        'Range di pattern menguji nilai, tetapi tidak menyimpannya. Di Rust Dasar sub-bab 5.5, arm dengan range tahu bahwa nilainya ada di rentang itu, tetapi tidak tahu persis berapa. Operator `@` menyelesaikan itu, menguji dan menyimpan dalam satu pattern. Kopi Pagi memberi harga per gelas yang lebih murah untuk rombongan.',
      ),
      code(
        'rust',
        `
        fn harga_per_gelas(gelas: u32) -> u32 {
            match gelas {
                jumlah @ 1..=3 => {
                    println!("{jumlah} gelas, harga eceran");
                    22_000
                }
                jumlah @ 4..=9 => {
                    println!("{jumlah} gelas, harga rombongan");
                    20_000
                }
                jumlah => {
                    println!("{jumlah} gelas, harga grosir");
                    18_000
                }
            }
        }

        fn main() {
            for gelas in [2, 6, 12] {
                let harga = harga_per_gelas(gelas);
                println!("Total {}", gelas * harga);
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pola\`
        2 gelas, harga eceran
        Total 44000
        6 gelas, harga rombongan
        Total 120000
        12 gelas, harga grosir
        Total 216000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`jumlah @ 1..=3` dibaca "uji apakah nilainya antara 1 dan 3, dan bila ya simpan di `jumlah`". Tanpa `jumlah @`, arm itu tetap cocok, tetapi kode di dalamnya tidak bisa mencetak jumlah gelasnya. Arm terakhir hanya sebuah nama, cocok dengan nilai apa pun dan menyimpannya, tanpa menguji apa-apa. Harga per gelas lalu dikalikan jumlahnya, 2 gelas eceran 44.000, 6 gelas rombongan 120.000, dan 12 gelas grosir 216.000.',
      ),
      table(
        ['Sintaks', 'Contoh', 'Artinya'],
        [
          ['Literal', '`Pesanan { meja: 0, gelas }`', 'Cocok bila field `meja` bernilai 0'],
          ['Garis tegak', '`4 | 5 | 6`', 'Cocok dengan salah satunya'],
          ['Range', '`4..=9`', 'Cocok dengan nilai 4 sampai 9'],
          [
            'Bentuk singkat field',
            '`Pesanan { meja, gelas }`',
            'Variabel bernama sama dengan field-nya',
          ],
          ['Bersarang', '`Bayar::NonTunai(Kanal::Qris(nominal))`', 'Cocok dua tingkat sekaligus'],
          ['Garis bawah', '`(_, kedua, ..)`', 'Abaikan satu posisi tanpa mengikat'],
          ['Dua titik', '`Struk { total, tunai, .. }`', 'Abaikan semua sisanya'],
          ['Match guard', '`Some(jumlah) if jumlah >= poin_tukar`', 'Cocok dan syaratnya benar'],
          ['Pengikatan @', '`jumlah @ 1..=3`', 'Uji dengan range lalu simpan nilainya'],
        ],
      ),
      p(
        'Tabel ini bisa dipakai sebagai contekan. Setiap baris bisa digabung dengan baris lain di dalam satu pattern, seperti arm kartu di bagian 2 yang menggabungkan bentuk bersarang, literal, dan bentuk singkat field.',
      ),

      h2('Coba sendiri'),
      p(
        'Match guard bisa digabung dengan garis tegak. Pada program berikut, pembeli 4 gelas bukan member. Apakah yang tercetak Diskon member atau Harga normal? Pertanyaannya, apakah syarat `if member` berlaku untuk 4, 5, dan 6, atau hanya untuk 6? Tebak dulu.',
      ),
      code(
        'rust',
        `
        fn main() {
            let gelas = 4;
            let member = false;

            match gelas {
                4 | 5 | 6 if member => println!("Diskon member"),
                _ => println!("Harga normal"),
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/pola\`
        Harga normal
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Harga normal. Rust Book menjelaskan bahwa syarat `if` berlaku untuk seluruh pattern `4 | 5 | 6`, bukan hanya untuk 6 yang letaknya paling dekat. Pattern cocok karena 4 termasuk di dalamnya, tetapi `member` bernilai `false`, jadi arm pertama tidak dipilih. Seandainya syarat hanya berlaku untuk 6, arm pertama akan cocok untuk 4 tanpa syarat dan mencetak Diskon member. Cara membacanya, bayangkan kurung di sekeliling semua pilihan, `(4 | 5 | 6) if member`.',
      ),

      h2('Rangkuman'),
      ul(
        'Struct dan enum dibongkar mengikuti bentuk definisinya, dan nilai yang diuji bisa dicampur dengan nilai yang dinamai, di tingkat mana pun.',
        '`_` mengabaikan tanpa mengikat. Nama berawalan garis bawah mengikat tetapi tanpa warning, dan tetap bisa memindahkan nilai.',
        '`..` mengabaikan semua sisanya dan hanya boleh sekali dalam satu pattern tuple.',
        'Match guard menambah syarat `if` sesudah pattern, berlaku untuk seluruh pilihan garis tegak, dan tidak ikut diperhitungkan saat memeriksa kelengkapan.',
        '`nama @ pattern` menguji nilai sekaligus menyimpannya.',
        'Nama di pattern selalu membuat variabel baru. Untuk membandingkan dengan variabel di luar, pakai match guard.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kopi Pagi punya satu meja VIP, meja nomor 7, yang mendapat diskon. Dimas menulis `match` yang terlihat sangat wajar, bila meja pemesan sama dengan meja VIP, beri diskon. Pemesan kali ini duduk di meja 3.',
      ),
      code(
        'rust',
        `
        fn main() {
            let meja_vip = 7;
            let meja_pemesan = Some(3);

            match meja_pemesan {
                Some(meja_vip) => println!("Meja {meja_vip} dapat diskon VIP"),
                Some(nomor) => println!("Meja {nomor} harga normal"),
                None => println!("Pesanan dibawa pulang"),
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
        warning: unreachable pattern
         --> src/main.rs:7:9
          |
        6 |         Some(meja_vip) => println!("Meja {meja_vip} dapat diskon VIP"),
          |         -------------- matches all the relevant values
        7 |         Some(nomor) => println!("Meja {nomor} harga normal"),
          |         ^^^^^^^^^^^ no value can reach this
          |
          = note: \`#[warn(unreachable_patterns)]\` (part of \`#[warn(unused)]\`) on by default

        warning: unused variable: \`meja_vip\`
         --> src/main.rs:2:9
          |
        2 |     let meja_vip = 7;
          |         ^^^^^^^^ help: if this is intentional, prefix it with an underscore: \`_meja_vip\`
          |
          = note: \`#[warn(unused_variables)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`pola\` (bin "pola") generated 2 warnings (run \`cargo fix --bin "pola" -p pola\` to apply 1 suggestion)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/pola\`
        Meja 3 dapat diskon VIP
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Meja 3 mendapat diskon VIP, bug yang merugikan kafe. Penyebabnya adalah sifat pattern yang dijelaskan Rust Book. `Some(meja_vip)` tidak membandingkan dengan variabel `meja_vip` di luar `match`. Ia membuat variabel baru bernama sama, yang cocok dengan isi `Some` apa pun, lalu menutupi variabel luar di dalam arm itu. Jadi arm pertama cocok untuk semua meja, dan `meja_vip` di dalamnya berisi 3.',
      ),
      p(
        'Dua warning sebenarnya sudah menunjuk bug ini, dan keduanya layak dibaca, bukan diabaikan. Warning pertama menyebut arm `Some(nomor)` tidak bisa dicapai, karena arm sebelumnya sudah menangkap semua nilai yang relevan. Warning kedua menyebut variabel `meja_vip` bernilai 7 tidak pernah dipakai, padahal Dimas merasa memakainya. Perbaikannya disebut langsung oleh Rust Book, pakai nama baru di pattern dan bandingkan dengan match guard.',
      ),
      code(
        'rust',
        `
        fn main() {
            let meja_vip = 7;
            let meja_pemesan = Some(3);

            match meja_pemesan {
                Some(nomor) if nomor == meja_vip => println!("Meja {nomor} dapat diskon VIP"),
                Some(nomor) => println!("Meja {nomor} harga normal"),
                None => println!("Pesanan dibawa pulang"),
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pola v0.1.0 (/home/dimas/belajar-rust/pola)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pola\`
        Meja 3 harga normal
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Meja 3 kini membayar harga normal, dan kedua warning hilang. `Some(nomor)` membuat variabel baru `nomor` yang tidak menutupi apa pun, dan `if nomor == meja_vip` bukan pattern, jadi `meja_vip` di situ adalah variabel luar bernilai 7. Aturannya, di dalam pattern sebuah nama selalu berarti "beri nama nilai ini", tidak pernah "bandingkan dengan variabel ini".',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`..` can only be used once per tuple pattern',
            'Dua titik ditulis di kiri dan kanan nama, sehingga posisinya tidak jelas',
            'Pakai `_` untuk posisi yang pasti, misalnya `(_, kedua, ..)`',
          ],
          [
            '`E0382` borrow of partially moved value',
            'Nama berawalan garis bawah di pattern tetap memindahkan isinya',
            'Pakai `_`, atau cocokkan reference-nya',
          ],
          [
            'warning unreachable pattern dan unused variable sekaligus',
            'Nama di pattern menutupi variabel luar yang ingin dibandingkan',
            'Pakai nama baru dan match guard, `Some(nomor) if nomor == meja_vip`',
          ],
          [
            '`E0004` sesudah menambah match guard',
            'Kelengkapan tidak memperhitungkan isi match guard',
            'Tambah arm tanpa syarat untuk sisa nilainya',
          ],
        ],
      ),
      p(
        'Baris ketiga paling berbahaya karena programnya tetap berjalan. Bila `match` memberi warning unreachable pattern, periksa apakah ada nama di pattern yang kamu kira sedang dibandingkan.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis nama variabel di pattern untuk membandingkan',
            'Di `if`, nama memang dibandingkan',
            'Di pattern, nama membuat variabel baru yang cocok dengan apa saja',
          ],
          [
            'Mengira `_isi` sama dengan `_`',
            'Keduanya mengabaikan nilai',
            '`_isi` tetap mengikat dan memindahkan, `_` tidak',
          ],
          [
            'Mengira syarat `if` hanya berlaku untuk pilihan terakhir',
            'Letaknya paling dekat dengan pilihan itu',
            'Syarat berlaku untuk seluruh pattern garis tegak',
          ],
          [
            'Menyusun arm dari yang paling umum',
            'Urutan terasa tidak penting',
            '`match` berhenti di arm pertama yang cocok, jadi yang khusus harus di atas',
          ],
        ],
      ),
      p(
        'Hampir semua kesalahan di tabel ini muncul sebagai warning, bukan error. Di bab-bab sebelumnya warning sering terasa sepele, tetapi untuk pattern, warning unreachable pattern dan unused variable hampir selalu berarti logika yang salah.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Bab 4 selesai. Bab 5 membahas fitur lanjutan Rust, kode unsafe, trait dan tipe lanjutan termasuk alasan trait object harus di balik pointer, fungsi dan closure lanjutan, serta macro deklaratif.',
      ),

      references(
        {
          label: 'Pattern Syntax',
          href: 'https://doc.rust-lang.org/stable/book/ch19-03-pattern-syntax.html',
          source: 'The Rust Programming Language',
          note: 'Literal, shadowing di pattern, destructuring, mengabaikan nilai, match guard, dan pengikatan @',
        },
        {
          label: 'Patterns and Matching',
          href: 'https://doc.rust-lang.org/stable/book/ch19-00-patterns.html',
          source: 'The Rust Programming Language',
          note: 'Pengantar bab pattern dan bagian-bagian sebuah pattern',
        },
      ),
    ],
  ),
];
