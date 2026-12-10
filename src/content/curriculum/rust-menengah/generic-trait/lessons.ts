import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Menengah — Chapter 4, five lessons on generics, traits, and lifetimes.
 *
 * Generic functions, structs, and methods, traits with default implementations and the orphan
 * rule, trait bounds with impl Trait and where, the standard traits a struct usually derives or
 * implements (Debug, Clone, PartialEq, PartialOrd, Default, Display), and lifetime annotations on
 * functions and structs. The chapter follows chapter 10 of The Rust Programming Language and its
 * appendix C on derivable traits, and keeps two promises made earlier in the track: the lifetime
 * annotation on lebih_panjang from Rust Dasar 4.6, and the Display template from Rust Menengah 2.4.
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh. No crate is downloaded.
 */
export const lessons: LessonDraft[] = [
  written(
    'generic',
    'Generic',
    16,
    'Menghapus fungsi kembar yang hanya berbeda tipe dengan type parameter, membaca error E0369 yang muncul saat T dibandingkan, struct dan method yang generic, method khusus untuk satu tipe konkret, dan alasan generic tidak memperlambat program.',
    [
      p(
        'Bu Rina ingin dua angka di layar kasir, harga menu termahal dan suhu seduh tertinggi dari mesin espresso hari ini. Dimas menulis dua fungsi. Isinya sama baris demi baris, dan yang berbeda hanya tipenya, `u32` untuk harga dan `f64` untuk suhu. Besok ada permintaan ketiga, dan fungsi ketiga yang kembar lagi.',
      ),
      p(
        'Rust Book membuka bab 10 dengan masalah yang persis sama, lalu memperkenalkan generic, cara menulis satu fungsi yang bekerja untuk banyak tipe. Sub-bab ini memakai generic di fungsi, struct, dan method. Di tengah jalan compiler akan menolak sesuatu dengan alasan yang baru terjawab penuh di sub-bab 4.3, dan itu disengaja.',
      ),

      terms(
        {
          term: 'generic',
          meaning:
            'Kode yang ditulis sekali untuk banyak tipe. Rust Book menyebut generic sebagai pengganti abstrak untuk tipe konkret, mirip parameter fungsi yang menjadi pengganti nilai yang baru diketahui saat fungsi dipanggil.',
        },
        {
          term: 'type parameter',
          meaning:
            'Nama pengganti tipe, ditulis di antara kurung sudut sesudah nama fungsi atau struct, seperti `T` di `fn terbesar<T>`. Rust Book menyebut kebiasaannya, nama pendek, sering satu huruf, dengan huruf besar di awal, dan `T` dari kata type adalah pilihan bawaan kebanyakan programmer Rust.',
        },
        {
          term: 'tipe konkret',
          meaning:
            'Tipe yang sebenarnya, seperti `u32`, `f64`, atau `String`, lawan dari type parameter yang hanya pengganti.',
        },
        {
          term: 'monomorphization',
          meaning:
            'Proses saat compile ketika Rust mengganti kode generic dengan salinan untuk setiap tipe konkret yang benar-benar dipakai. Karena itu, kata Rust Book, kode generic tidak berjalan lebih lambat daripada kode yang ditulis dengan tipe konkret.',
        },
      ),

      h2('1. Dua fungsi kembar'),
      code(
        'text',
        `
        $ cargo new terbesar
            Creating binary (application) \`terbesar\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd terbesar
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn terbesar_harga(daftar: &[u32]) -> &u32 {
            let mut besar = &daftar[0];
            for harga in daftar {
                if harga > besar {
                    besar = harga;
                }
            }
            besar
        }

        fn terbesar_suhu(daftar: &[f64]) -> &f64 {
            let mut besar = &daftar[0];
            for suhu in daftar {
                if suhu > besar {
                    besar = suhu;
                }
            }
            besar
        }

        fn main() {
            let harga = vec![18_000, 22_000, 15_000, 25_000];
            let suhu = vec![90.5, 93.0, 91.2];
            println!("Harga tertinggi {}", terbesar_harga(&harga));
            println!("Suhu seduh tertinggi {}", terbesar_suhu(&suhu));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling terbesar v0.1.0 (/home/dimas/belajar-rust/terbesar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.64s
             Running \`target/debug/terbesar\`
        Harga tertinggi 25000
        Suhu seduh tertinggi 93
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kedua fungsi menerima slice, yang sudah kamu kenal dari sub-bab 4.5 Rust Dasar, dan mengembalikan reference ke elemen terbesar. Cara kerjanya sama. Ambil elemen pertama sebagai calon, lalu ganti calonnya setiap kali ada elemen yang lebih besar. Suhu 93.0 tercetak 93, karena `println!` tidak menulis angka nol di belakang koma.',
      ),
      p(
        'Satu-satunya perbedaan kedua fungsi ada di tipe, `u32` di satu tempat dan `f64` di tempat lain. Bila ada bug di cara membandingkan, bug itu harus diperbaiki dua kali. Inilah pengulangan yang ingin dihapus generic.',
      ),

      h2('2. Satu fungsi untuk banyak tipe'),
      p(
        'Ganti tipe konkret dengan type parameter. Nama `T` diumumkan lebih dulu di antara kurung sudut sesudah nama fungsi, lalu dipakai di tempat `u32` tadi. Signature ini dibaca, fungsi `terbesar` generic atas tipe `T`, menerima slice berisi `T`, dan mengembalikan reference ke sebuah `T`.',
      ),
      code(
        'rust',
        `
        fn terbesar<T>(daftar: &[T]) -> &T {
            let mut besar = &daftar[0];
            for item in daftar {
                if item > besar {
                    besar = item;
                }
            }
            besar
        }

        fn main() {
            let harga = vec![18_000, 22_000, 15_000, 25_000];
            let suhu = vec![90.5, 93.0, 91.2];
            println!("Harga tertinggi {}", terbesar(&harga));
            println!("Suhu seduh tertinggi {}", terbesar(&suhu));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling terbesar v0.1.0 (/home/dimas/belajar-rust/terbesar)
        error[E0369]: binary operation \`>\` cannot be applied to type \`&T\`
         --> src/main.rs:4:17
          |
        4 |         if item > besar {
          |            ---- ^ ----- &T
          |            |
          |            &T
          |
        help: consider restricting type parameter \`T\` with trait \`PartialOrd\`
          |
        1 | fn terbesar<T: std::cmp::PartialOrd>(daftar: &[T]) -> &T {
          |              ++++++++++++++++++++++

        For more information about this error, try \`rustc --explain E0369\`.
        error: could not compile \`terbesar\` (bin "terbesar") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler menolak dengan `E0369`. Tanda lebih besar tidak bisa dipakai pada `&T`. Alasannya masuk akal begitu dipikirkan dari sisi compiler. `T` boleh menjadi tipe apa saja, termasuk tipe yang sama sekali tidak bisa dibandingkan, misalnya struct `Pesanan` buatanmu. Compiler memeriksa fungsi generic sekali untuk semua tipe yang mungkin, jadi ia tidak boleh menganggap `T` bisa dibandingkan.',
      ),
      p(
        'Baris `help` menyarankan membatasi `T` ke tipe yang punya kemampuan `PartialOrd`, kemampuan membandingkan dengan tanda lebih kecil dan lebih besar. Kemampuan seperti ini disebut trait, dan pembatasannya disebut trait bound. Keduanya dibahas di sub-bab 4.2 dan 4.3. Untuk sekarang, ikuti sarannya dengan nama pendek `PartialOrd`, yang sudah tersedia tanpa `use`.',
      ),
      code(
        'rust',
        `
        fn terbesar<T: PartialOrd>(daftar: &[T]) -> &T {
            let mut besar = &daftar[0];
            for item in daftar {
                if item > besar {
                    besar = item;
                }
            }
            besar
        }

        fn main() {
            let harga = vec![18_000, 22_000, 15_000, 25_000];
            let suhu = vec![90.5, 93.0, 91.2];
            println!("Harga tertinggi {}", terbesar(&harga));
            println!("Suhu seduh tertinggi {}", terbesar(&suhu));

            let menu = vec!["latte", "americano", "kopi susu"];
            println!("Menu terakhir menurut abjad {}", terbesar(&menu));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling terbesar v0.1.0 (/home/dimas/belajar-rust/terbesar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/terbesar\`
        Harga tertinggi 25000
        Suhu seduh tertinggi 93
        Menu terakhir menurut abjad latte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Satu fungsi kini melayani tiga tipe, angka bulat, angka pecahan, dan teks. Untuk teks, membandingkan berarti mengurutkan menurut abjad, bukan menurut panjang. Latte menang karena huruf l datang sesudah a dan k, walaupun kopi susu lebih panjang.',
      ),

      h2('3. Struct yang generic'),
      p(
        'Type parameter juga bisa dipakai di struct. Bu Rina ingin menyimpan rentang, harga menu yang wajar dan suhu seduh yang aman. Bentuknya sama, batas bawah dan batas atas, hanya tipenya yang berbeda.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        struct Rentang<T> {
            bawah: T,
            atas: T,
        }

        fn main() {
            let harga = Rentang {
                bawah: 15_000,
                atas: 25_000,
            };
            let suhu = Rentang {
                bawah: 90.5,
                atas: 93.0,
            };
            println!("{harga:?}");
            println!("{suhu:?}");
            println!("Harga dari {} sampai {}", harga.bawah, harga.atas);
            println!("Suhu dari {} sampai {}", suhu.bawah, suhu.atas);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling terbesar v0.1.0 (/home/dimas/belajar-rust/terbesar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/terbesar\`
        Rentang { bawah: 15000, atas: 25000 }
        Rentang { bawah: 90.5, atas: 93.0 }
        Harga dari 15000 sampai 25000
        Suhu dari 90.5 sampai 93
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`Rentang<T>` berarti struct ini generic atas `T`, dan kedua field bertipe `T` yang sama. Dari isinya, compiler menyimpulkan bahwa `harga` adalah rentang angka bulat dan `suhu` adalah rentang `f64`. Dua baris terakhir membaca field-nya langsung, karena field yang hanya pernah dicetak lewat `{:?}` memicu warning tidak pernah dibaca, seperti di sub-bab 5.1 Rust Dasar.',
      ),
      p(
        'Karena kedua field memakai `T` yang sama, keduanya harus bertipe sama. Sekarang lihat apa yang terjadi saat Dimas menulis batas atas suhu tanpa angka di belakang koma.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        struct Rentang<T> {
            bawah: T,
            atas: T,
        }

        fn main() {
            let harga = Rentang {
                bawah: 15_000,
                atas: 25_000,
            };
            let suhu = Rentang {
                bawah: 90.5,
                atas: 93,
            };
            println!("{harga:?}");
            println!("{suhu:?}");
            println!("Harga dari {} sampai {}", harga.bawah, harga.atas);
            println!("Suhu dari {} sampai {}", suhu.bawah, suhu.atas);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling terbesar v0.1.0 (/home/dimas/belajar-rust/terbesar)
        error[E0308]: mismatched types
          --> src/main.rs:14:15
           |
        14 |         atas: 93,
           |               ^^ expected floating-point number, found integer

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`terbesar\` (bin "terbesar") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Field `bawah` sudah menetapkan `T` sebagai angka pecahan, jadi `93` yang tanpa koma ditolak dengan `E0308`. Rust tidak mengubah angka bulat menjadi pecahan diam-diam, karena itulah sub-bab 2.2 Rust Dasar memakai `as` untuk konversi semacam itu. Perbaikannya menulis `93.0`. Bila kedua field memang perlu tipe berbeda, struct-nya butuh dua type parameter, seperti di bagian Coba sendiri.',
      ),

      h2('4. Method pada struct generic'),
      p(
        'Method untuk struct generic ditulis di blok `impl` yang juga mengumumkan type parameter-nya. Rust Book menulisnya `impl<T>`, karena `T` sesudah `impl` memberi tahu compiler bahwa `T` di `Rentang<T>` adalah type parameter, bukan nama tipe konkret.',
      ),
      code(
        'rust',
        `
        struct Rentang<T> {
            bawah: T,
            atas: T,
        }

        impl<T: PartialOrd> Rentang<T> {
            fn memuat(&self, nilai: &T) -> bool {
                nilai >= &self.bawah && nilai <= &self.atas
            }
        }

        impl Rentang<f64> {
            fn lebar(&self) -> f64 {
                self.atas - self.bawah
            }
        }

        fn main() {
            let harga = Rentang {
                bawah: 15_000,
                atas: 25_000,
            };
            let suhu = Rentang {
                bawah: 90.5,
                atas: 93.0,
            };
            println!("Harga 22000 masuk rentang {}", harga.memuat(&22_000));
            println!("Suhu 95 masuk rentang {}", suhu.memuat(&95.0));
            println!("Lebar rentang suhu {}", suhu.lebar());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling terbesar v0.1.0 (/home/dimas/belajar-rust/terbesar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/terbesar\`
        Harga 22000 masuk rentang true
        Suhu 95 masuk rentang false
        Lebar rentang suhu 2.5
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ada dua blok `impl` dengan arti berbeda. Blok pertama berlaku untuk setiap `Rentang<T>` yang `T`-nya bisa dibandingkan, jadi `memuat` tersedia untuk harga maupun suhu. Blok kedua tidak mengumumkan type parameter sama sekali. Ia hanya berlaku untuk `Rentang<f64>`, tipe konkret, sehingga `lebar` hanya dimiliki rentang suhu. Rust Book memakai pola yang sama untuk method yang hanya masuk akal bagi satu tipe.',
      ),
      p('Coba panggil `lebar` pada rentang harga dengan menambah satu baris di akhir `main`.'),
      code(
        'rust',
        `
        struct Rentang<T> {
            bawah: T,
            atas: T,
        }

        impl<T: PartialOrd> Rentang<T> {
            fn memuat(&self, nilai: &T) -> bool {
                nilai >= &self.bawah && nilai <= &self.atas
            }
        }

        impl Rentang<f64> {
            fn lebar(&self) -> f64 {
                self.atas - self.bawah
            }
        }

        fn main() {
            let harga = Rentang {
                bawah: 15_000,
                atas: 25_000,
            };
            let suhu = Rentang {
                bawah: 90.5,
                atas: 93.0,
            };
            println!("Harga 22000 masuk rentang {}", harga.memuat(&22_000));
            println!("Suhu 95 masuk rentang {}", suhu.memuat(&95.0));
            println!("Lebar rentang suhu {}", suhu.lebar());
            println!("Lebar rentang harga {}", harga.lebar());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling terbesar v0.1.0 (/home/dimas/belajar-rust/terbesar)
        error[E0599]: no method named \`lebar\` found for struct \`Rentang<{integer}>\` in the current scope
          --> src/main.rs:30:46
           |
         1 | struct Rentang<T> {
           | ----------------- method \`lebar\` not found for this struct
        ...
        30 |     println!("Lebar rentang harga {}", harga.lebar());
           |                                              ^^^^^ method not found in \`Rentang<{integer}>\`
           |
           = note: the method was found for \`Rentang<f64>\`

        For more information about this error, try \`rustc --explain E0599\`.
        error: could not compile \`terbesar\` (bin "terbesar") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan `E0599` menyebut method tidak ditemukan untuk `Rentang<{integer}>`, dan baris `note` di bawahnya memberi petunjuk yang tepat, method itu ditemukan untuk `Rentang<f64>`. Bagi compiler, `Rentang` angka bulat dan `Rentang` pecahan adalah dua tipe yang berbeda.',
      ),

      h2('5. Apakah generic memperlambat program?'),
      p(
        'Tidak. Rust Book menjelaskan bahwa saat compile, Rust melakukan monomorphization. Compiler melihat setiap tempat fungsi generic dipanggil, lalu membuat satu salinan untuk setiap tipe konkret yang dipakai. Program di bagian 2 seolah berisi tiga fungsi, satu untuk angka bulat, satu untuk `f64`, dan satu untuk teks, persis seperti bila kamu menulisnya sendiri.',
      ),
      p(
        'Jadi biaya generic dibayar saat compile, bukan saat program berjalan. Kamu mendapat satu sumber kode yang dirawat, dan program yang secepat versi kembarnya. Hal yang sama berlaku untuk `Option<T>` dan `Vec<T>` yang sudah kamu pakai sejak Rust Dasar. Keduanya generic, dan sekarang kamu bisa membaca kurung sudut di nama tipenya.',
      ),

      h2('Coba sendiri'),
      p(
        'Buat struct `Label` dengan dua type parameter, `T` untuk kode dan `U` untuk nilai, supaya kode boleh berupa teks atau angka dan nilainya boleh berupa harga atau suhu.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        struct Label<T, U> {
            kode: T,
            nilai: U,
        }

        fn main() {
            let harga = Label {
                kode: "LT",
                nilai: 22_000,
            };
            let suhu = Label {
                kode: 7,
                nilai: 93.5,
            };
            println!("{harga:?}");
            println!("{suhu:?}");
            println!("{} {}", harga.kode, suhu.nilai);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling terbesar v0.1.0 (/home/dimas/belajar-rust/terbesar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/terbesar\`
        Label { kode: "LT", nilai: 22000 }
        Label { kode: 7, nilai: 93.5 }
        LT 93.5
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`Label<T, U>` boleh berisi dua tipe yang berbeda, karena `T` dan `U` diisi sendiri-sendiri. `harga` menjadi label teks dan angka bulat, `suhu` menjadi label angka bulat dan pecahan. Rust Book mengingatkan bahwa type parameter boleh sebanyak apa pun, tetapi bila kodemu butuh banyak sekali, itu tanda kodenya perlu dipecah menjadi bagian yang lebih kecil.',
      ),

      h2('Rangkuman'),
      ul(
        'Generic menulis kode sekali untuk banyak tipe. Type parameter diumumkan di antara kurung sudut, seperti `fn terbesar<T>` atau `struct Rentang<T>`.',
        'Compiler memeriksa fungsi generic untuk semua tipe yang mungkin, jadi operasi seperti membandingkan harus dijanjikan lewat trait bound seperti `T: PartialOrd`.',
        'Field yang memakai type parameter yang sama harus bertipe sama. Untuk tipe berbeda, pakai dua type parameter seperti `Label<T, U>`.',
        '`impl<T>` menulis method untuk semua `T`, sedangkan `impl Rentang<f64>` menulis method yang hanya dimiliki satu tipe konkret.',
        'Monomorphization membuat salinan untuk setiap tipe yang dipakai saat compile, jadi generic tidak memperlambat program.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Fungsi `terbesar` dipakai di layar rekap pesanan. Suatu pagi, layar itu dibuka sebelum pesanan pertama masuk, dan daftar pesanan masih kosong.',
      ),
      code(
        'rust',
        `
        fn terbesar<T: PartialOrd>(daftar: &[T]) -> &T {
            let mut besar = &daftar[0];
            for item in daftar {
                if item > besar {
                    besar = item;
                }
            }
            besar
        }

        fn main() {
            let pesanan_hari_ini: Vec<u32> = Vec::new();
            println!("Pesanan terbesar {}", terbesar(&pesanan_hari_ini));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling terbesar v0.1.0 (/home/dimas/belajar-rust/terbesar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/terbesar\`

        thread 'main' (220) panicked at src/main.rs:2:22:
        index out of bounds: the len is 0 but the index is 0
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Program ter-compile tanpa keluhan, lalu panic di baris 2, `&daftar[0]`. Daftar kosong tidak punya elemen pertama. Rust Book menulis `largest` dengan bentuk yang sama, dan contoh itu memang selalu diberi daftar berisi. Di kasir sungguhan, daftar kosong adalah keadaan biasa setiap pagi, bukan kejadian langka.',
      ),
      p(
        'Signature `-> &T` berjanji selalu ada jawaban, padahal untuk daftar kosong tidak ada. Ubah janjinya menjadi `Option<&T>`, lalu ambil elemen pertama dengan `first`, yang mengembalikan `None` untuk daftar kosong, dan tanda tanya dari sub-bab 2.3 meneruskan `None` itu ke pemanggil.',
      ),
      code(
        'rust',
        `
        fn terbesar<T: PartialOrd>(daftar: &[T]) -> Option<&T> {
            let mut besar = daftar.first()?;
            for item in daftar {
                if item > besar {
                    besar = item;
                }
            }
            Some(besar)
        }

        fn main() {
            let kemarin = vec![3, 1, 4];
            let hari_ini: Vec<u32> = Vec::new();
            match terbesar(&kemarin) {
                Some(gelas) => println!("Kemarin pesanan terbesar {gelas} gelas"),
                None => println!("Kemarin belum ada pesanan"),
            }
            match terbesar(&hari_ini) {
                Some(gelas) => println!("Hari ini pesanan terbesar {gelas} gelas"),
                None => println!("Hari ini belum ada pesanan"),
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling terbesar v0.1.0 (/home/dimas/belajar-rust/terbesar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/terbesar\`
        Kemarin pesanan terbesar 4 gelas
        Hari ini belum ada pesanan
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini pemanggil dipaksa memutuskan apa yang dicetak saat daftar kosong, dan compiler tidak akan membiarkannya lupa, karena `Option` harus dibuka dulu. Fungsi generic tetap generic, `Option<&T>` hanyalah tipe generic lain yang membungkus jawabannya.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`binary operation` `>` `cannot be applied to type` `&T`',
            'Fungsi generic memakai operasi yang tidak dijanjikan semua tipe',
            'Tambahkan trait bound yang disarankan `help`, di sini `T: PartialOrd`',
          ],
          [
            '`mismatched types`, `expected floating-point number, found integer`',
            'Dua field dengan `T` yang sama diisi tipe berbeda',
            'Samakan tipenya, atau pakai dua type parameter',
          ],
          [
            '`no method named` `lebar` `found for struct` `Rentang<{integer}>`',
            'Method ditulis di `impl` untuk tipe konkret lain',
            'Pakai tipe yang sesuai, atau pindahkan method ke `impl<T>` dengan trait bound yang cukup',
          ],
          [
            '`index out of bounds: the len is 0 but the index is 0`',
            'Fungsi mengambil elemen pertama dari daftar kosong',
            'Kembalikan `Option<&T>` dan ambil elemen pertama dengan `first`',
          ],
        ],
      ),
      p(
        'Untuk error di fungsi generic, baca baris `help` lebih dulu. Compiler biasanya sudah menghitung trait bound yang kurang dan menuliskan signature lengkapnya.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira `T` bisa melakukan apa saja',
            'Namanya generic, jadi terdengar serba bisa',
            '`T` justru tidak bisa apa-apa sampai kemampuannya dijanjikan lewat trait bound',
          ],
          [
            'Mengira `Rentang<u32>` dan `Rentang<f64>` tipe yang sama',
            'Nama struct-nya sama',
            'Keduanya tipe berbeda, dan method di `impl Rentang<f64>` hanya milik yang kedua',
          ],
          [
            'Membuat fungsi generic padahal hanya dipanggil dengan satu tipe',
            'Siapa tahu nanti dibutuhkan',
            'Signature menjadi lebih sulit dibaca tanpa manfaat. Ubah menjadi generic saat tipe kedua benar-benar datang',
          ],
          [
            'Takut generic membuat program lambat',
            'Kode yang lebih umum terdengar lebih berat',
            'Monomorphization membuat salinan per tipe saat compile, secepat kode yang ditulis tangan',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga mengikuti cara Rust Book sendiri. Bab 10 dimulai dari fungsi kembar yang sudah ada, lalu baru menariknya menjadi generic. Mulailah dari tipe konkret, dan biarkan pengulangan yang nyata menjadi alasan memakai generic.',
      ),
      callout(
        'info',
        'Janji yang belum dibahas',
        '`T: PartialOrd` dipakai di sub-bab ini seperti mantra dari baris `help`. Sub-bab 4.2 menjelaskan apa itu trait, dan sub-bab 4.3 menjelaskan arti titik dua di antara `T` dan nama trait.',
      ),

      references(
        {
          label: 'Generic Types, Traits, and Lifetimes',
          href: 'https://doc.rust-lang.org/stable/book/ch10-00-generics.html',
          source: 'The Rust Programming Language',
          note: 'Fungsi kembar yang ditarik menjadi satu',
        },
        {
          label: 'Generic Data Types',
          href: 'https://doc.rust-lang.org/stable/book/ch10-01-syntax.html',
          source: 'The Rust Programming Language',
          note: 'Generic di fungsi, struct, enum, dan method, serta monomorphization',
        },
      ),
    ],
  ),
  written(
    'trait',
    'Trait',
    18,
    'Mendefinisikan kemampuan bersama dengan trait, mengimplementasikannya untuk beberapa struct, default implementation yang bisa ditimpa, trait yang harus dibawa ke scope sebelum method-nya bisa dipanggil, dan orphan rule yang menentukan trait mana boleh diimplementasikan untuk tipe mana.',
    [
      p(
        'Struk Kopi Pagi kini memuat dua jenis barang. Minuman punya nama dan harga, sedangkan kue dijual per potong. Setiap barang perlu satu baris ringkas di struk, tetapi isi barisnya berbeda untuk minuman dan kue. Yang sama hanya janjinya, setiap barang bisa diringkas.',
      ),
      p(
        'Rust Book menyebut janji semacam ini trait, cara mendefinisikan perilaku bersama yang bisa dimiliki banyak tipe. Book juga mencatat bahwa trait mirip fitur yang di bahasa lain sering disebut interface, dengan beberapa perbedaan. Sub-bab ini membuat trait pertama, lalu memindahkannya ke library seperti di Bab 3.',
      ),

      terms(
        {
          term: 'trait',
          meaning:
            'Kumpulan signature method yang menyatakan sebuah kemampuan, misalnya bisa diringkas atau bisa dibandingkan. Trait hanya menyatakan apa yang bisa dilakukan, dan setiap tipe menulis sendiri caranya.',
        },
        {
          term: 'implementasi trait',
          meaning:
            'Blok `impl NamaTrait for NamaTipe` yang berisi method trait untuk satu tipe. Sesudahnya, method itu bisa dipanggil pada nilai bertipe tersebut seperti method biasa.',
        },
        {
          term: 'default implementation',
          meaning:
            'Isi method yang ditulis langsung di definisi trait. Tipe yang mengimplementasikan trait mendapatkannya tanpa menulis apa pun, dan boleh menimpanya dengan versi sendiri.',
        },
        {
          term: 'orphan rule',
          meaning:
            'Aturan bahwa sebuah trait hanya boleh diimplementasikan untuk sebuah tipe bila trait-nya, tipenya, atau keduanya didefinisikan di crate-mu sendiri. Rust Book menyebutnya bagian dari sifat bernama coherence.',
        },
      ),

      h2('1. Trait pertama'),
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

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            println!("{}", latte.ringkas());
            println!("{}", brownies.ringkas());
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
        Latte 22000
        Brownies 2 potong 24000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Definisi trait diawali kata kunci `trait` dan berisi signature method tanpa isi, diakhiri titik koma. Signature `fn ringkas(&self) -> String` adalah janjinya, setiap tipe yang mengimplementasikan `Ringkas` punya method `ringkas` yang meminjam dirinya dan menghasilkan `String`.',
      ),
      p(
        'Implementasinya mirip blok `impl` dari sub-bab 5.2 Rust Dasar, dengan tambahan nama trait dan kata `for`. Setiap tipe menulis isinya sendiri. Minuman mencetak nama dan harga, kue mencetak jumlah potong dan totalnya, 2 potong kali 12.000. Pemanggilnya tidak peduli bedanya, ia hanya memanggil `ringkas`.',
      ),
      p('Janji harus ditepati utuh. Coba kosongkan implementasi untuk `Kue`.'),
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

        impl Ringkas for Kue {}

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            println!("{}", latte.ringkas());
            println!("{}", brownies.ringkas());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0046]: not all trait items implemented, missing: \`ringkas\`
          --> src/main.rs:22:1
           |
         2 |     fn ringkas(&self) -> String;
           |     ---------------------------- \`ringkas\` from trait
        ...
        22 | impl Ringkas for Kue {}
           | ^^^^^^^^^^^^^^^^^^^^ missing \`ringkas\` in implementation

        For more information about this error, try \`rustc --explain E0046\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0046` menyebut method yang belum ditulis, `ringkas`, dan menunjuk dua tempat, signature di trait dan blok `impl` yang kurang. Compiler tidak membiarkan sebuah tipe mengaku punya kemampuan tanpa benar-benar memilikinya.',
      ),

      h2('2. Default implementation'),
      p(
        'Struk menulis setiap barang dengan tanda bintang di depan. Bentuk itu sama untuk semua barang, jadi cukup ditulis sekali di trait sebagai default implementation. Kue memang perlu catatan dibungkus, jadi ia menimpa versi bawaan.',
      ),
      code(
        'rust',
        `
        trait Ringkas {
            fn ringkas(&self) -> String;

            fn baris_struk(&self) -> String {
                format!("* {}", self.ringkas())
            }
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

            fn baris_struk(&self) -> String {
                format!("* {} (dibungkus)", self.ringkas())
            }
        }

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            println!("{}", latte.baris_struk());
            println!("{}", brownies.baris_struk());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/kasir\`
        * Latte 22000
        * Brownies 2 potong 24000 (dibungkus)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`Minuman` tidak menulis `baris_struk`, tetapi tetap memilikinya dari trait. `Kue` menulis versinya sendiri dengan signature yang sama, dan versi itu yang dipakai. Rust Book menyebut cara menimpa default implementation sama persis dengan cara menulis method yang tidak punya default.',
      ),
      p(
        'Perhatikan bahwa `baris_struk` memanggil `ringkas`, yang tidak punya isi di trait. Rust Book menjelaskan bahwa default implementation boleh memanggil method lain di trait yang sama, walaupun method itu tidak punya default. Dengan cara ini trait bisa menyediakan banyak kemampuan, dan setiap tipe hanya perlu menulis sedikit.',
      ),

      h2('3. Trait dari module lain'),
      p(
        'Kasir sungguhan menaruh trait dan tipe-tipenya di library, seperti pola Bab 3. Trait `Ringkas` masuk ke module `struk`, dan kedua tipe masuk ke module `menu`. Field dibuat `pub` supaya contoh tetap pendek. Sub-bab 3.3 menjelaskan kapan field sebaiknya privat.',
      ),
      code(
        'rust',
        `
        pub mod struk {
            pub trait Ringkas {
                fn ringkas(&self) -> String;

                fn baris_struk(&self) -> String {
                    format!("* {}", self.ringkas())
                }
            }
        }

        pub mod menu {
            use crate::struk::Ringkas;

            pub struct Minuman {
                pub nama: String,
                pub harga: u32,
            }

            pub struct Kue {
                pub nama: String,
                pub potong: u32,
                pub harga: u32,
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
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        use kasir::menu::{Kue, Minuman};

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            println!("{}", latte.baris_struk());
            println!("{}", brownies.baris_struk());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0599]: no method named \`baris_struk\` found for struct \`Minuman\` in the current scope
          --> src/main.rs:13:26
           |
        13 |     println!("{}", latte.baris_struk());
           |                          ^^^^^^^^^^^ method not found in \`Minuman\`
           |
          ::: src/lib.rs:5:12
           |
         5 |         fn baris_struk(&self) -> String {
           |            ----------- the method is available for \`Minuman\` here
           |
           = help: items from traits can only be used if the trait is in scope
        help: trait \`Ringkas\` which provides \`baris_struk\` is implemented but not in scope; perhaps you want to import it
           |
         1 + use kasir::struk::Ringkas;
           |

        error[E0599]: no method named \`baris_struk\` found for struct \`Kue\` in the current scope
          --> src/main.rs:14:29
           |
        14 |     println!("{}", brownies.baris_struk());
           |                             ^^^^^^^^^^^ method not found in \`Kue\`
           |
          ::: src/lib.rs:5:12
           |
         5 |         fn baris_struk(&self) -> String {
           |            ----------- the method is available for \`Kue\` here
           |
           = help: items from traits can only be used if the trait is in scope
        help: trait \`Ringkas\` which provides \`baris_struk\` is implemented but not in scope; perhaps you want to import it
           |
         1 + use kasir::struk::Ringkas;
           |

        For more information about this error, try \`rustc --explain E0599\`.
        error: could not compile \`kasir\` (bin "kasir") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua error `E0599` yang sama, satu untuk setiap tipe. Method `baris_struk` tidak ditemukan, padahal baris di bawahnya menunjuk tempat method itu tersedia untuk `Minuman`. Baris `help` menjelaskan aturannya, item dari trait hanya bisa dipakai bila trait-nya ada di scope. `main.rs` membawa `Minuman` dan `Kue` lewat `use`, tetapi tidak membawa `Ringkas`.',
      ),
      p(
        'Aturan ini menjaga program dari kejutan. Bila dua trait berbeda sama-sama punya method bernama `ringkas`, compiler perlu tahu yang mana yang kamu maksud, dan `use` adalah jawabannya. Ikuti saran `help` dengan satu baris `use`.',
      ),
      code(
        'rust',
        `
        use kasir::menu::{Kue, Minuman};
        use kasir::struk::Ringkas;

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            println!("{}", latte.baris_struk());
            println!("{}", brownies.baris_struk());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/kasir\`
        * Latte 22000
        * Brownies 2 potong 24000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di dalam library, module `menu` juga menulis `use crate::struk::Ringkas` di bagian atasnya, karena aturan yang sama berlaku di sana. Tanpanya, nama `Ringkas` di `impl Ringkas for Minuman` tidak dikenal.',
      ),

      h2('4. Orphan rule'),
      p(
        'Uang tip dicatat sebagai `u32` biasa, dan Bu Rina ingin tip juga muncul di struk. `u32` adalah tipe dari standard library, bukan buatanmu, tetapi `Ringkas` buatanmu. Tambahkan implementasinya di module `struk`.',
      ),
      code(
        'rust',
        `
        pub mod struk {
            pub trait Ringkas {
                fn ringkas(&self) -> String;

                fn baris_struk(&self) -> String {
                    format!("* {}", self.ringkas())
                }
            }

            impl Ringkas for u32 {
                fn ringkas(&self) -> String {
                    format!("Tip {self}")
                }
            }
        }

        pub mod menu {
            use crate::struk::Ringkas;

            pub struct Minuman {
                pub nama: String,
                pub harga: u32,
            }

            pub struct Kue {
                pub nama: String,
                pub potong: u32,
                pub harga: u32,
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
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        use kasir::menu::Minuman;
        use kasir::struk::Ringkas;

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let tip: u32 = 5_000;
            println!("{}", latte.baris_struk());
            println!("{}", tip.baris_struk());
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
        * Latte 22000
        * Tip 5000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Angka `u32` biasa kini punya method `baris_struk`, karena trait-nya milik crate `kasir`. Sekarang coba arah sebaliknya. Dimas ingin daftar harga bisa dicetak langsung dengan `println!`, jadi ia mengimplementasikan trait `Display` dari standard library untuk `Vec<u32>`, juga dari standard library.',
      ),
      code(
        'rust',
        `
        use std::fmt;

        impl fmt::Display for Vec<u32> {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                write!(f, "{} harga", self.len())
            }
        }

        fn main() {
            let harga = vec![18_000, 22_000];
            println!("{harga}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate
         --> src/main.rs:3:1
          |
        3 | impl fmt::Display for Vec<u32> {
          | ^^^^^^^^^^^^^^^^^^^^^^--------
          |                       |
          |                       \`Vec\` is not defined in the current crate
          |
          = note: impl doesn't have any local type before any uncovered type parameters
          = note: for more information see https://doc.rust-lang.org/reference/items/implementations.html#orphan-rules
          = note: define and implement a trait or new type instead

        For more information about this error, try \`rustc --explain E0117\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0117` menolak, karena trait `Display` dan tipe `Vec` sama-sama didefinisikan di luar crate ini. Inilah orphan rule. Rust Book menjelaskan alasannya. Tanpa aturan ini, dua crate bisa mengimplementasikan trait yang sama untuk tipe yang sama, dan Rust tidak akan tahu implementasi mana yang dipakai. Aturan ini menjamin kode orang lain tidak bisa merusak kodemu, dan sebaliknya.',
      ),
      p(
        'Baris `note` terakhir menyebut dua jalan keluar, mendefinisikan trait sendiri seperti `Ringkas` untuk `u32` tadi, atau membuat tipe baru. Tipe baru berarti tuple struct yang membungkus `Vec<u32>`, misalnya `struct DaftarHarga(Vec<u32>)`, yang menjadi milik crate-mu sehingga boleh diberi `Display`. Sub-bab 4.4 memakai pola ini untuk `Rupiah`.',
      ),

      h2('Coba sendiri'),
      p(
        'Orphan rule cukup dipenuhi salah satu sisi. Di `main.rs`, buat tipe baru `Paket` dan implementasikan `Ringkas` dari library untuknya. Trait-nya milik crate `kasir`, tetapi tipenya milik binary crate, jadi boleh.',
      ),
      code(
        'rust',
        `
        use kasir::struk::Ringkas;

        struct Paket {
            nama: String,
            harga: u32,
        }

        impl Ringkas for Paket {
            fn ringkas(&self) -> String {
                format!("Paket {} {}", self.nama, self.harga)
            }
        }

        fn main() {
            let pagi = Paket {
                nama: String::from("sarapan"),
                harga: 35_000,
            };
            println!("{}", pagi.baris_struk());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/kasir\`
        * Paket sarapan 35000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`Paket` mendapat `baris_struk` dari default implementation di library, walaupun ia didefinisikan di crate lain. Rust Book menyebut hal ini, crate lain yang bergantung pada library-mu bisa membawa trait-nya ke scope dan mengimplementasikannya untuk tipe mereka sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        '`trait` berisi signature method yang menjadi janji, dan `impl NamaTrait for NamaTipe` menepatinya untuk satu tipe.',
        'Implementasi yang tidak lengkap ditolak dengan `E0046`, yang menyebut method yang belum ditulis.',
        'Default implementation ditulis di trait. Setiap tipe mendapatkannya, boleh menimpanya, dan default implementation boleh memanggil method yang tidak punya default.',
        'Method dari trait hanya bisa dipanggil bila trait-nya ada di scope. Tanpa `use`, compiler menolak dengan `E0599`.',
        'Orphan rule mengizinkan `impl` bila trait atau tipenya milik crate-mu. Trait luar untuk tipe luar ditolak dengan `E0117`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Bu Rina ingin baris catatan di bawah barang yang memerlukannya, misalnya kue yang dibungkus kertas. Dimas menambahkan method baru ke trait di library, tanpa isi, seperti `ringkas`.',
      ),
      code(
        'rust',
        `
        pub mod struk {
            pub trait Ringkas {
                fn ringkas(&self) -> String;
                fn catatan(&self) -> String;

                fn baris_struk(&self) -> String {
                    format!("* {}", self.ringkas())
                }
            }

            impl Ringkas for u32 {
                fn ringkas(&self) -> String {
                    format!("Tip {self}")
                }
            }
        }

        pub mod menu {
            use crate::struk::Ringkas;

            pub struct Minuman {
                pub nama: String,
                pub harga: u32,
            }

            pub struct Kue {
                pub nama: String,
                pub potong: u32,
                pub harga: u32,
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
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0046]: not all trait items implemented, missing: \`catatan\`
          --> src/lib.rs:11:5
           |
         4 |         fn catatan(&self) -> String;
           |         ---------------------------- \`catatan\` from trait
        ...
        11 |     impl Ringkas for u32 {
           |     ^^^^^^^^^^^^^^^^^^^^ missing \`catatan\` in implementation

        error[E0046]: not all trait items implemented, missing: \`catatan\`
          --> src/lib.rs:32:5
           |
         4 |         fn catatan(&self) -> String;
           |         ---------------------------- \`catatan\` from trait
        ...
        32 |     impl Ringkas for Minuman {
           |     ^^^^^^^^^^^^^^^^^^^^^^^^ missing \`catatan\` in implementation

        error[E0046]: not all trait items implemented, missing: \`catatan\`
          --> src/lib.rs:38:5
           |
         4 |         fn catatan(&self) -> String;
           |         ---------------------------- \`catatan\` from trait
        ...
        38 |     impl Ringkas for Kue {
           |     ^^^^^^^^^^^^^^^^^^^^ missing \`catatan\` in implementation

        For more information about this error, try \`rustc --explain E0046\`.
        error: could not compile \`kasir\` (lib) due to 3 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tiga `E0046` sekaligus, untuk `u32`, `Minuman`, dan `Kue`. Yang membuat Dimas kaget adalah `u32`, implementasi untuk tip yang sudah ia lupakan. Setiap method tanpa isi di trait adalah kewajiban bagi setiap implementasinya, termasuk `Paket` milik crate lain yang tidak terlihat dari sini. Di library yang dipakai banyak orang, menambah method seperti ini merusak kode mereka semua.',
      ),
      p(
        'Kebanyakan barang tidak butuh catatan, jadi jawaban yang paling umum bisa menjadi default implementation, teks kosong. Hanya `Kue` yang menimpanya.',
      ),
      code(
        'rust',
        `
        pub mod struk {
            pub trait Ringkas {
                fn ringkas(&self) -> String;

                fn catatan(&self) -> String {
                    String::new()
                }

                fn baris_struk(&self) -> String {
                    format!("* {}", self.ringkas())
                }
            }

            impl Ringkas for u32 {
                fn ringkas(&self) -> String {
                    format!("Tip {self}")
                }
            }
        }

        pub mod menu {
            use crate::struk::Ringkas;

            pub struct Minuman {
                pub nama: String,
                pub harga: u32,
            }

            pub struct Kue {
                pub nama: String,
                pub potong: u32,
                pub harga: u32,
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

                fn catatan(&self) -> String {
                    String::from("dibungkus kertas")
                }
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        use kasir::menu::{Kue, Minuman};
        use kasir::struk::Ringkas;

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            println!("{}", latte.baris_struk());
            println!("  catatan latte kosong {}", latte.catatan().is_empty());
            println!("{}", brownies.baris_struk());
            println!("  {}", brownies.catatan());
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
        * Latte 22000
          catatan latte kosong true
        * Brownies 2 potong 24000
          dibungkus kertas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Implementasi lama, termasuk tip dan `Paket` di crate lain, tidak perlu disentuh. Default implementation adalah cara menambah kemampuan baru ke trait yang sudah dipakai tanpa merusak siapa pun. Sisi lainnya juga perlu diingat. Default yang keliru diam-diam diwarisi semua tipe, jadi pilih default yang memang benar untuk sebagian besar tipe, bukan sekadar yang membuat compiler diam.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`not all trait items implemented, missing:` `ringkas`',
            'Blok `impl` belum menulis method trait yang tidak punya default',
            'Tulis method-nya, atau beri default implementation di trait bila jawabannya sama untuk banyak tipe',
          ],
          [
            '`no method named` `baris_struk` `found for struct` `Minuman`',
            'Trait yang menyediakan method itu belum ada di scope',
            '`use kasir::struk::Ringkas;`, sesuai baris `help`',
          ],
          [
            '`only traits defined in the current crate can be implemented for types defined outside of the crate`',
            'Trait luar diimplementasikan untuk tipe luar',
            'Pakai trait buatan sendiri, atau bungkus tipenya dalam tuple struct milikmu',
          ],
        ],
      ),
      p(
        'Error kedua paling membingungkan, karena method-nya jelas ada. Saat compiler bilang method tidak ditemukan padahal kamu yakin sudah menulisnya, cari kata trait di baris `help`, dan periksa daftar `use` di atas file.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Lupa `use` untuk trait, hanya membawa struct-nya',
            'Method terasa milik struct',
            'Method trait hanya terlihat bila trait-nya di scope',
          ],
          [
            'Mencoba memanggil default implementation dari versi yang menimpanya',
            'Di bahasa lain ada kata seperti super',
            'Rust Book menyebut hal itu tidak bisa. Pindahkan bagian bersama ke method lain yang bisa dipanggil keduanya',
          ],
          [
            'Menambah method tanpa isi ke trait yang sudah dipakai',
            'Hanya satu baris',
            'Setiap implementasi, termasuk di crate lain, langsung rusak',
          ],
          [
            'Mengimplementasikan `Display` untuk `Vec` atau `Option`',
            'Ingin mencetaknya dengan `{}`',
            'Orphan rule menolak. Bungkus dalam tuple struct milikmu',
          ],
        ],
      ),
      p(
        'Kesalahan kedua sering datang dari pengalaman bahasa lain. Trait bukan pewarisan kelas, dan tidak ada induk yang dipanggil. Bila `Kue` ingin memakai bentuk bintang dari trait, tulis ulang bentuknya, seperti di bagian 2, atau pisahkan bentuk itu ke method lain di trait.',
      ),
      callout(
        'info',
        'Fungsi yang menerima trait',
        'Sejauh ini method trait dipanggil langsung pada nilai. Sub-bab 4.3 menulis fungsi yang menerima tipe apa saja yang mengimplementasikan `Ringkas`, dan di sana arti `T: PartialOrd` dari sub-bab 4.1 terjawab.',
      ),

      references(
        {
          label: 'Defining Shared Behavior with Traits',
          href: 'https://doc.rust-lang.org/stable/book/ch10-02-traits.html',
          source: 'The Rust Programming Language',
          note: 'Trait, implementasi, default implementation, dan orphan rule',
        },
        {
          label: 'Implementations',
          href: 'https://doc.rust-lang.org/stable/reference/items/implementations.html',
          source: 'The Rust Reference',
          note: 'Aturan orphan rule yang ditunjuk pesan E0117',
        },
      ),
    ],
  ),
  written(
    'trait-bound',
    'Trait Bound',
    19,
    'Fungsi yang menerima tipe apa saja yang mengimplementasikan sebuah trait dengan impl Trait dan dengan trait bound, beda keduanya saat ada dua parameter, beberapa trait bound sekaligus dan klausa where, mengembalikan impl Trait yang hanya boleh satu tipe, serta arti PartialOrd dari sub-bab 4.1.',
    [
      p(
        'Trait `Ringkas` dari sub-bab 4.2 sudah dimiliki minuman dan kue. Sekarang Dimas ingin satu fungsi `cetak` yang mencetak baris struk untuk barang apa saja. Masalahnya ada di tipe parameternya. Bila ditulis `&Minuman`, kue tidak bisa masuk. Bila ditulis generic `T` saja, compiler tidak tahu bahwa `T` punya method `ringkas`.',
      ),
      p(
        'Jawabannya adalah trait bound, syarat yang ditempelkan pada type parameter. Rust Book menyebutnya cara menyatakan bahwa sebuah tipe generic boleh berupa tipe apa saja, asalkan punya perilaku tertentu. Sub-bab ini juga menuntaskan janji sub-bab 4.1 tentang `T: PartialOrd`.',
      ),

      terms(
        {
          term: 'trait bound',
          meaning:
            'Syarat pada type parameter bahwa tipenya harus mengimplementasikan trait tertentu, ditulis dengan titik dua sesudah nama type parameter, seperti `T: Ringkas`. Di dalam fungsi, semua method trait itu boleh dipanggil pada `T`.',
        },
        {
          term: '`impl Trait`',
          meaning:
            'Bentuk singkat trait bound di posisi parameter atau tipe hasil, seperti `item: &impl Ringkas`. Rust Book menyebutnya syntax sugar, cara tulis yang lebih manis, untuk bentuk trait bound yang lebih panjang.',
        },
        {
          term: 'klausa `where`',
          meaning:
            'Tempat menulis trait bound sesudah signature fungsi, di baris tersendiri, supaya signature yang punya banyak syarat tetap mudah dibaca.',
        },
        {
          term: 'blanket implementation',
          meaning:
            'Implementasi trait untuk setiap tipe yang memenuhi sebuah trait bound, bukan untuk satu tipe tertentu. Rust Book mencontohkan bahwa standard library memberi `to_string` kepada setiap tipe yang mengimplementasikan `Display`. Contohnya muncul di sub-bab 4.4.',
        },
      ),

      h2('1. Parameter impl Trait'),
      code(
        'text',
        `
        $ cargo new cetak
            Creating binary (application) \`cetak\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd cetak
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

        fn cetak(item: &impl Ringkas) {
            println!("* {}", item.ringkas());
        }

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            cetak(&latte);
            cetak(&brownies);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cetak v0.1.0 (/home/dimas/belajar-rust/cetak)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/cetak\`
        * Latte 22000
        * Brownies 2 potong 24000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Parameter `item: &impl Ringkas` dibaca, reference ke tipe apa saja yang mengimplementasikan `Ringkas`. Di dalam fungsi, hanya method dari `Ringkas` yang boleh dipanggil pada `item`, dan itu sudah cukup untuk mencetak baris struk. Fungsi yang sama menerima minuman dan kue.',
      ),
      p(
        'Tipe yang tidak menepati janji `Ringkas` ditolak di tempat pemanggilan. Coba kirim angka biasa.',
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

        fn cetak(item: &impl Ringkas) {
            println!("* {}", item.ringkas());
        }

        fn main() {
            let harga: u32 = 22_000;
            cetak(&harga);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cetak v0.1.0 (/home/dimas/belajar-rust/cetak)
        error[E0277]: the trait bound \`u32: Ringkas\` is not satisfied
          --> src/main.rs:35:11
           |
        35 |     cetak(&harga);
           |     ----- ^^^^^^ the trait \`Ringkas\` is not implemented for \`u32\`
           |     |
           |     required by a bound introduced by this call
           |
        help: the following other types implement trait \`Ringkas\`
          --> src/main.rs:16:1
           |
        16 | impl Ringkas for Minuman {
           | ^^^^^^^^^^^^^^^^^^^^^^^^ \`Minuman\`
        ...
        22 | impl Ringkas for Kue {
           | ^^^^^^^^^^^^^^^^^^^^ \`Kue\`
        note: required by a bound in \`cetak\`
          --> src/main.rs:29:22
           |
        29 | fn cetak(item: &impl Ringkas) {
           |                      ^^^^^^^ required by this bound in \`cetak\`

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`cetak\` (bin "cetak") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0277` menyebut trait bound `u32: Ringkas` tidak terpenuhi. Pesannya rapi menjelaskan seluruh keadaan. Baris `help` mendaftar tipe yang mengimplementasikan `Ringkas`, `Minuman` dan `Kue`, dan baris `note` menunjuk syarat di signature `cetak` yang menuntutnya. Di project ini `u32` belum diberi `impl Ringkas`, tidak seperti tip di library sub-bab 4.2.',
      ),

      h2('2. Bentuk panjang trait bound'),
      p(
        '`impl Ringkas` adalah bentuk singkat. Bentuk panjangnya mengumumkan type parameter lebih dulu, lalu memberi syarat dengan titik dua, persis seperti `T: PartialOrd` di sub-bab 4.1. Rust Book menyebut keduanya setara untuk satu parameter. Bedanya terlihat saat ada dua parameter. Fungsi berikut mencetak dua barang sekaligus dengan bentuk panjang.',
      ),
      code(
        'rust',
        `
        fn cetak_dua<T: Ringkas>(a: &T, b: &T) {
            println!("* {}", a.ringkas());
            println!("* {}", b.ringkas());
        }
        `,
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

        fn cetak_dua<T: Ringkas>(a: &T, b: &T) {
            println!("* {}", a.ringkas());
            println!("* {}", b.ringkas());
        }

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            cetak_dua(&latte, &brownies);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cetak v0.1.0 (/home/dimas/belajar-rust/cetak)
        error[E0308]: mismatched types
          --> src/main.rs:44:23
           |
        44 |     cetak_dua(&latte, &brownies);
           |     ---------         ^^^^^^^^^ expected \`&Minuman\`, found \`&Kue\`
           |     |
           |     arguments to this function are incorrect
           |
           = note: expected reference \`&Minuman\`
                      found reference \`&Kue\`
        note: function defined here
          --> src/main.rs:29:4
           |
        29 | fn cetak_dua<T: Ringkas>(a: &T, b: &T) {
           |    ^^^^^^^^^                    -----

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`cetak\` (bin "cetak") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Satu `T` berarti satu tipe. Saat `a` diisi `&latte`, `T` ditetapkan menjadi `Minuman`, sehingga `b` juga harus `&Minuman`. `E0308` menyebutnya, harapannya `&Minuman`, yang datang `&Kue`. Rust Book memakai sifat ini dengan sengaja. Bentuk panjang dipilih saat kedua parameter memang harus bertipe sama, dan `impl Trait` dipakai saat boleh berbeda.',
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

        fn cetak_dua(a: &impl Ringkas, b: &impl Ringkas) {
            println!("* {}", a.ringkas());
            println!("* {}", b.ringkas());
        }

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            cetak_dua(&latte, &brownies);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cetak v0.1.0 (/home/dimas/belajar-rust/cetak)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/cetak\`
        * Latte 22000
        * Brownies 2 potong 24000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dengan `impl Ringkas` di kedua parameter, masing-masing mendapat tipe sendiri, sehingga minuman dan kue boleh dicetak berdampingan.',
      ),

      h2('3. Beberapa trait bound dan where'),
      p(
        'Fungsi `catat` untuk log kasir perlu dua kemampuan, `ringkas` dari `Ringkas` dan cetak debug dari `Debug`. Trait bound bisa digabung dengan tanda tambah. Bila syaratnya mulai panjang, Rust Book menyarankan memindahkannya ke klausa `where` sesudah signature.',
      ),
      code(
        'rust',
        `
        fn catat<T>(item: &T)
        where
            T: Ringkas + std::fmt::Debug,
        {
            println!("{}", item.ringkas());
            println!("{item:?}");
        }
        `,
      ),
      code(
        'rust',
        `
        trait Ringkas {
            fn ringkas(&self) -> String;
        }

        #[derive(Debug)]
        struct Minuman {
            nama: String,
            harga: u32,
        }

        #[derive(Debug)]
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

        fn catat<T>(item: &T)
        where
            T: Ringkas + std::fmt::Debug,
        {
            println!("{}", item.ringkas());
            println!("{item:?}");
        }

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            catat(&latte);
            catat(&brownies);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cetak v0.1.0 (/home/dimas/belajar-rust/cetak)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/cetak\`
        Latte 22000
        Minuman { nama: "Latte", harga: 22000 }
        Brownies 2 potong 24000
        Kue { nama: "Brownies", potong: 2, harga: 12000 }
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Syarat `T: Ringkas + std::fmt::Debug` berarti `T` harus mengimplementasikan keduanya. Kedua struct mendapat `Debug` dari `#[derive(Debug)]`, yang dibahas lebih dalam di sub-bab 4.4. Klausa `where` tidak mengubah arti apa pun, hanya letaknya, sehingga nama fungsi dan parameternya tetap terbaca di baris pertama.',
      ),

      h2('4. Mengembalikan impl Trait'),
      p(
        '`impl Trait` juga bisa dipakai di tipe hasil, artinya fungsi ini mengembalikan suatu tipe yang mengimplementasikan trait itu, tanpa menyebut tipenya. Dimas mencobanya untuk menu hari ini, wedang jahe saat hujan dan brownies saat cerah.',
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

        fn menu_hari_ini(hujan: bool) -> impl Ringkas {
            if hujan {
                Minuman {
                    nama: String::from("Wedang jahe"),
                    harga: 16_000,
                }
            } else {
                Kue {
                    nama: String::from("Brownies"),
                    potong: 1,
                    harga: 12_000,
                }
            }
        }

        fn main() {
            println!("{}", menu_hari_ini(true).ringkas());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cetak v0.1.0 (/home/dimas/belajar-rust/cetak)
        error[E0308]: \`if\` and \`else\` have incompatible types
          --> src/main.rs:36:9
           |
        30 | /       if hujan {
        31 | | /         Minuman {
        32 | | |             nama: String::from("Wedang jahe"),
        33 | | |             harga: 16_000,
        34 | | |         }
           | | |_________- expected because of this
        35 | |       } else {
        36 | | /         Kue {
        37 | | |             nama: String::from("Brownies"),
        38 | | |             potong: 1,
        39 | | |             harga: 12_000,
        40 | | |         }
           | | |_________^ expected \`Minuman\`, found \`Kue\`
        41 | |       }
           | |_______- \`if\` and \`else\` have incompatible types
           |
        help: you could change the return type to be a boxed trait object
           |
        29 - fn menu_hari_ini(hujan: bool) -> impl Ringkas {
        29 + fn menu_hari_ini(hujan: bool) -> Box<dyn Ringkas> {
           |
        help: if you change the return type to expect trait objects, box the returned expressions
           |
        31 ~         Box::new(Minuman {
        32 |             nama: String::from("Wedang jahe"),
        33 |             harga: 16_000,
        34 ~         })
        35 |     } else {
        36 ~         Box::new(Kue {
        37 |             nama: String::from("Brownies"),
        38 |             potong: 1,
        39 |             harga: 12_000,
        40 ~         })
           |

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`cetak\` (bin "cetak") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Rust Book menjelaskan batasnya, `impl Trait` di tipe hasil hanya boleh dipakai bila fungsi mengembalikan satu tipe. Pemanggil memang tidak melihat namanya, tetapi compiler harus memilih satu tipe konkret saat compile. Di sini cabang `if` menghasilkan `Minuman` dan cabang `else` menghasilkan `Kue`, jadi `E0308` menolak.',
      ),
      p(
        'Dua saran `help` mengarah ke `Box<dyn Ringkas>`, yang disebut trait object. Itu cara menyimpan tipe yang berbeda-beda di balik satu trait, dan dibahas di Rust Mahir. Untuk sekarang, jalan keluarnya adalah membuat kedua cabang mengembalikan tipe yang sama.',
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

        impl Ringkas for Minuman {
            fn ringkas(&self) -> String {
                format!("{} {}", self.nama, self.harga)
            }
        }

        fn menu_hari_ini(hujan: bool) -> impl Ringkas {
            if hujan {
                Minuman {
                    nama: String::from("Wedang jahe"),
                    harga: 16_000,
                }
            } else {
                Minuman {
                    nama: String::from("Es kopi susu"),
                    harga: 20_000,
                }
            }
        }

        fn main() {
            println!("{}", menu_hari_ini(true).ringkas());
            println!("{}", menu_hari_ini(false).ringkas());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cetak v0.1.0 (/home/dimas/belajar-rust/cetak)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/cetak\`
        Wedang jahe 16000
        Es kopi susu 20000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kedua cabang kini `Minuman`, dan program berjalan. Rust Book mencatat bahwa `impl Trait` di tipe hasil paling berguna untuk closure dan iterator, yang tipenya hanya diketahui compiler atau sangat panjang ditulis. Keduanya muncul di Bab 6.',
      ),

      h2('Coba sendiri'),
      p(
        'Kembali ke sub-bab 4.1. Tulis fungsi generic `tampil` yang mencetak nilai apa saja dengan kurung kurawal biasa, tanpa trait bound.',
      ),
      code(
        'rust',
        `
        fn tampil<T>(nilai: T) {
            println!("Nilai {nilai}");
        }

        fn main() {
            tampil(22_000);
            tampil("Latte");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cetak v0.1.0 (/home/dimas/belajar-rust/cetak)
        error[E0277]: \`T\` doesn't implement \`std::fmt::Display\`
         --> src/main.rs:2:21
          |
        2 |     println!("Nilai {nilai}");
          |                     ^^^^^^^ \`T\` cannot be formatted with the default formatter
          |
          = note: in format strings you may be able to use \`{:?}\` (or \`{:#?}\` for pretty-print) instead
        help: consider restricting type parameter \`T\` with trait \`Display\`
          |
        1 | fn tampil<T: std::fmt::Display>(nilai: T) {
          |            +++++++++++++++++++

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`cetak\` (bin "cetak") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kurung kurawal di `println!` membutuhkan trait `Display`, dan `T` tanpa syarat tidak menjanjikannya. Pola pesannya sama dengan `E0369` di sub-bab 4.1, lengkap dengan saran `help` untuk membatasi `T`. Tambahkan trait bound-nya, kali ini dengan `use` supaya cukup ditulis `Display`.',
      ),
      code(
        'rust',
        `
        use std::fmt::Display;

        fn tampil<T: Display>(nilai: T) {
            println!("Nilai {nilai}");
        }

        fn main() {
            tampil(22_000);
            tampil("Latte");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cetak v0.1.0 (/home/dimas/belajar-rust/cetak)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/cetak\`
        Nilai 22000
        Nilai Latte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini `T: PartialOrd` di sub-bab 4.1 bisa dibaca utuh. `PartialOrd` adalah trait dari standard library untuk tipe yang bisa dibandingkan dengan tanda lebih kecil dan lebih besar, dan `T: PartialOrd` adalah trait bound yang mensyaratkannya. Angka, `f64`, dan teks mengimplementasikannya, sehingga ketiganya bisa masuk ke `terbesar`.',
      ),

      h2('Rangkuman'),
      ul(
        'Trait bound `T: Ringkas` mensyaratkan bahwa `T` mengimplementasikan `Ringkas`, sehingga method-nya boleh dipanggil di dalam fungsi generic.',
        '`item: &impl Ringkas` adalah bentuk singkatnya. Dengan dua parameter, `impl Ringkas` membolehkan tipe berbeda, sedangkan satu `T` mewajibkan tipe yang sama.',
        'Beberapa syarat digabung dengan tanda tambah, dan klausa `where` memindahkannya ke bawah signature supaya mudah dibaca.',
        '`-> impl Ringkas` menyembunyikan nama tipe hasil, tetapi fungsi tetap harus mengembalikan satu tipe konkret.',
        'Pesan `E0277` dan `E0369` pada fungsi generic hampir selalu berarti trait bound kurang, dan baris `help` biasanya menuliskan yang dibutuhkan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Pesanan pelanggan berisi minuman dan kue sekaligus. Dimas menulis fungsi `cetak_semua` untuk satu `Vec` berisi semua pesanan.',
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

        fn cetak_semua<T: Ringkas>(daftar: &[T]) {
            for item in daftar {
                println!("* {}", item.ringkas());
            }
        }

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            let pesanan = vec![latte, brownies];
            cetak_semua(&pesanan);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cetak v0.1.0 (/home/dimas/belajar-rust/cetak)
        error[E0308]: mismatched types
          --> src/main.rs:45:31
           |
        45 |     let pesanan = vec![latte, brownies];
           |                               ^^^^^^^^ expected \`Minuman\`, found \`Kue\`

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`cetak\` (bin "cetak") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error-nya tidak datang dari `cetak_semua`, melainkan dari `vec!`. Vector hanya menyimpan satu tipe. Elemen pertama menetapkannya menjadi `Vec<Minuman>`, dan `brownies` ditolak. Trait bound di `cetak_semua` juga tidak menolong, karena satu `T` berarti satu tipe untuk seluruh slice. Memiliki trait yang sama tidak membuat dua tipe menjadi satu.',
      ),
      p(
        'Jalan keluarnya sudah kamu pakai di sub-bab 1.2 untuk baris struk, yaitu enum. Bungkus kedua tipe dalam satu enum, lalu beri enum itu `impl Ringkas` yang meneruskan ke tipe di dalamnya.',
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

        enum Pesanan {
            Minum(Minuman),
            Makan(Kue),
        }

        impl Ringkas for Pesanan {
            fn ringkas(&self) -> String {
                match self {
                    Pesanan::Minum(minuman) => minuman.ringkas(),
                    Pesanan::Makan(kue) => kue.ringkas(),
                }
            }
        }

        fn cetak_semua<T: Ringkas>(daftar: &[T]) {
            for item in daftar {
                println!("* {}", item.ringkas());
            }
        }

        fn main() {
            let latte = Minuman {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let brownies = Kue {
                nama: String::from("Brownies"),
                potong: 2,
                harga: 12_000,
            };
            let pesanan = vec![Pesanan::Minum(latte), Pesanan::Makan(brownies)];
            cetak_semua(&pesanan);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling cetak v0.1.0 (/home/dimas/belajar-rust/cetak)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/cetak\`
        * Latte 22000
        * Brownies 2 potong 24000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Sekarang `Vec` berisi satu tipe, `Pesanan`, dan `cetak_semua` tidak berubah sedikit pun. Biayanya, setiap jenis barang baru harus ditambahkan sebagai varian dan sebagai cabang `match`, dan compiler akan mengingatkan bila ada cabang yang lupa. Rust Book menyebut batas cara ini. Bila daftar lengkap tipenya tidak diketahui saat menulis program, misalnya jenis barang ditambahkan crate lain, enum tidak bisa dipakai, dan jawabannya trait object dari saran `help` di bagian 4, yang menunggu di Rust Mahir.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`the trait bound` `u32: Ringkas` `is not satisfied`',
            'Nilai yang dikirim tidak mengimplementasikan trait yang disyaratkan',
            'Kirim tipe yang sesuai, atau tulis `impl Ringkas for u32` bila memang masuk akal',
          ],
          [
            '`mismatched types`, `expected` `&Minuman`, `found` `&Kue`',
            'Dua parameter berbagi satu `T`, sehingga harus bertipe sama',
            'Pakai `impl Ringkas` di setiap parameter, atau dua type parameter',
          ],
          [
            '`if` `and` `else` `have incompatible types`',
            'Fungsi dengan `-> impl Trait` mengembalikan dua tipe berbeda',
            'Kembalikan satu tipe, atau enum yang membungkus keduanya',
          ],
          [
            "`T` `doesn't implement` `std::fmt::Display`",
            'Nilai generic dicetak dengan kurung kurawal tanpa syarat `Display`',
            'Tambahkan `T: Display`, atau cetak dengan `{:?}` dan syarat `Debug`',
          ],
        ],
      ),
      p(
        'Saat menambah trait bound, tambahkan yang benar-benar dipakai di dalam fungsi, tidak lebih. Setiap syarat tambahan mempersempit tipe yang boleh masuk.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai satu `T` untuk dua parameter yang boleh berbeda',
            'Bentuk panjang terlihat lebih lengkap',
            'Satu `T` memaksa kedua parameter bertipe sama',
          ],
          [
            'Mengira `-> impl Trait` boleh mengembalikan tipe apa saja',
            'Namanya tidak menyebut tipe',
            'Tetap satu tipe konkret, hanya namanya yang disembunyikan dari pemanggil',
          ],
          [
            'Menyimpan minuman dan kue dalam satu `Vec` karena keduanya `Ringkas`',
            'Trait yang sama terasa seperti tipe yang sama',
            '`Vec` butuh satu tipe. Pakai enum, atau trait object di Rust Mahir',
          ],
          [
            'Menambah semua trait yang terpikir sebagai syarat',
            'Supaya aman',
            'Tipe yang sebenarnya cocok ikut ditolak karena tidak punya kemampuan yang tidak pernah dipakai',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga paling sering terjadi, karena dari luar minuman dan kue memang terlihat sama. Ingat bahwa trait menyatakan apa yang bisa dilakukan sebuah tipe, bukan menggabungkan tipe-tipe itu menjadi satu.',
      ),
      callout(
        'info',
        'Trait dari standard library',
        '`PartialOrd`, `Display`, dan `Debug` adalah trait yang sudah disediakan Rust. Sub-bab 4.4 membahas trait-trait standar yang paling sering kamu temui, mana yang cukup di-derive dan mana yang harus ditulis sendiri.',
      ),

      references(
        {
          label: 'Defining Shared Behavior with Traits',
          href: 'https://doc.rust-lang.org/stable/book/ch10-02-traits.html',
          source: 'The Rust Programming Language',
          note: 'impl Trait, trait bound, where, dan mengembalikan impl Trait',
        },
        {
          label: 'Generic Data Types',
          href: 'https://doc.rust-lang.org/stable/book/ch10-01-syntax.html',
          source: 'The Rust Programming Language',
          note: 'Fungsi largest yang diselesaikan dengan PartialOrd',
        },
        {
          label: 'Storing Lists of Values with Vectors',
          href: 'https://doc.rust-lang.org/stable/book/ch08-01-vectors.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Using an Enum to Store Multiple Types dan batasnya',
        },
      ),
    ],
  ),
  written(
    'trait-standar',
    'Trait Standar',
    16,
    'Trait dari standard library yang paling sering dimiliki struct, Debug, Clone, PartialEq, PartialOrd, dan Default lewat derive beserta syarat dan urutan perbandingannya, kenapa f64 tidak bisa diurutkan dengan sort, lalu Display yang harus ditulis sendiri dan memberi to_string tanpa biaya.',
    [
      p(
        'Sejak Rust Dasar kamu sudah menulis `#[derive(Debug)]` di atas struct tanpa banyak bertanya. Sub-bab 2.4 juga menulis `impl fmt::Display` dan memintamu menganggapnya templat dulu. Dengan bekal trait dari sub-bab 4.2 dan 4.3, keduanya kini bisa dibaca utuh.',
      ),
      p(
        'Standard library menyediakan banyak trait, dan sebagian bisa diimplementasikan otomatis oleh compiler lewat `derive`. Rust Book mendaftarnya di Appendix C, Derivable Traits. Sub-bab ini membahas lima yang paling sering dipakai di kasir, lalu `Display`, satu trait yang sengaja tidak bisa di-derive.',
      ),

      terms(
        {
          term: '`derive`',
          meaning:
            'Atribut `#[derive(...)]` yang meminta compiler menulis implementasi trait secara otomatis untuk sebuah struct atau enum. Hanya trait tertentu yang bisa di-derive, dan implementasinya mengikuti bentuk bawaan yang dijelaskan Appendix C Rust Book.',
        },
        {
          term: '`PartialEq`',
          meaning:
            'Trait untuk membandingkan sama atau tidak dengan dua tanda sama dengan. Bila di-derive pada struct, dua nilai dianggap sama bila semua field-nya sama.',
        },
        {
          term: '`PartialOrd` dan `Ord`',
          meaning:
            'Trait untuk membandingkan lebih kecil dan lebih besar. `PartialOrd` boleh punya pasangan nilai yang tidak bisa dibandingkan, seperti NaN pada `f64`. `Ord` menjamin setiap pasangan selalu punya urutan, dan dibutuhkan method seperti `sort`.',
        },
        {
          term: '`Default`',
          meaning:
            'Trait untuk membuat nilai bawaan sebuah tipe lewat `Default::default()`. Untuk angka nilainya 0, untuk `bool` nilainya `false`, dan untuk `String` teks kosong.',
        },
        {
          term: '`Display`',
          meaning:
            'Trait untuk mencetak dengan kurung kurawal biasa, ditujukan untuk dibaca pengguna. Dokumentasi standard library menyebut bahwa karena itu `Display` tidak bisa di-derive, dan bahwa mengimplementasikannya otomatis memberi method `to_string`.',
        },
      ),

      h2('1. derive dan apa yang dibuatnya'),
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
      p('Dua menu dengan nama dan harga yang sama. Apakah keduanya sama?'),
      code(
        'rust',
        `
        struct Menu {
            nama: String,
            harga: u32,
        }

        fn main() {
            let a = Menu {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let b = Menu {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            println!("{}", a == b);
            println!("{} {}", a.nama, b.harga);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        error[E0369]: binary operation \`==\` cannot be applied to type \`Menu\`
          --> src/main.rs:15:22
           |
        15 |     println!("{}", a == b);
           |                    - ^^ - Menu
           |                    |
           |                    Menu
           |
        note: an implementation of \`PartialEq\` might be missing for \`Menu\`
          --> src/main.rs:1:1
           |
         1 | struct Menu {
           | ^^^^^^^^^^^ must implement \`PartialEq\`
        help: consider annotating \`Menu\` with \`#[derive(PartialEq)]\`
           |
         1 + #[derive(PartialEq)]
         2 | struct Menu {
           |

        For more information about this error, try \`rustc --explain E0369\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kode error-nya `E0369`, sama dengan tanda lebih besar pada `&T` di sub-bab 4.1. Penyebabnya juga sama. Struct buatanmu tidak otomatis bisa dibandingkan, karena Rust tidak menebak apa arti sama bagi tipe yang baru kamu buat. Baris `note` menyebut trait yang kurang, `PartialEq`, dan `help` menyarankan `derive`.',
      ),
      code(
        'rust',
        `
        #[derive(Debug, Clone, PartialEq)]
        struct Menu {
            nama: String,
            harga: u32,
        }

        fn main() {
            let a = Menu {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            let mut b = a.clone();
            println!("{}", a == b);
            b.harga = 24_000;
            println!("{}", a == b);
            println!("{a:?}");
            println!("{b:?}");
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
        true
        false
        Menu { nama: "Latte", harga: 22000 }
        Menu { nama: "Latte", harga: 24000 }
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Satu baris `derive` memberi tiga kemampuan. `Debug` untuk `{:?}`, `Clone` untuk `clone` seperti di sub-bab 4.2 Rust Dasar, dan `PartialEq` untuk dua tanda sama dengan. `PartialEq` hasil derive membandingkan setiap field. Sesudah di-clone keduanya sama, dan sesudah harga `b` diubah, keduanya berbeda walaupun namanya tetap sama.',
      ),

      h2('2. Syarat derive'),
      p(
        'Implementasi hasil derive bekerja dengan memanggil trait yang sama pada setiap field. Akibatnya, setiap field harus punya trait itu juga. Lihat apa yang terjadi saat struct `Baris` ingin di-clone, padahal field-nya bertipe `Menu` yang tidak punya `Clone`.',
      ),
      code(
        'rust',
        `
        struct Menu {
            nama: String,
            harga: u32,
        }

        #[derive(Clone)]
        struct Baris {
            menu: Menu,
            jumlah: u32,
        }

        fn main() {
            let baris = Baris {
                menu: Menu {
                    nama: String::from("Latte"),
                    harga: 22_000,
                },
                jumlah: 2,
            };
            let salinan = baris.clone();
            let menu = &salinan.menu;
            println!("{} {} {}", menu.nama, menu.harga, salinan.jumlah);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        error[E0277]: the trait bound \`Menu: Clone\` is not satisfied
         --> src/main.rs:8:5
          |
        6 | #[derive(Clone)]
          |          ----- in this derive macro expansion
        7 | struct Baris {
        8 |     menu: Menu,
          |     ^^^^^^^^^^ the trait \`Clone\` is not implemented for \`Menu\`
          |
        help: consider annotating \`Menu\` with \`#[derive(Clone)]\`
          |
        1 + #[derive(Clone)]
        2 | struct Menu {
          |

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kesalahannya ditunjuk di field `menu`, bukan di baris `derive`, karena di sanalah syarat itu tidak terpenuhi. Pesannya bentuk `E0277` yang kamu kenal dari sub-bab 4.3, trait bound `Menu: Clone` tidak terpenuhi, dan `help` menyarankan memberi `Menu` derive yang sama. Aturan ini berlaku untuk semua trait yang di-derive, dan pesannya selalu berbentuk seperti ini.',
      ),

      h2('3. Urutan dari PartialOrd'),
      p(
        '`PartialOrd` juga bisa di-derive, dan di sinilah ada kejutan. Americano dihargai 30.000 dan latte 22.000. Apakah americano lebih murah?',
      ),
      code(
        'rust',
        `
        #[derive(PartialEq, PartialOrd)]
        struct Menu {
            nama: String,
            harga: u32,
        }

        fn main() {
            let americano = Menu {
                nama: String::from("Americano"),
                harga: 30_000,
            };
            let latte = Menu {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            println!("Americano lebih murah {}", americano < latte);
            println!("{} {}", americano.harga, latte.nama);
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
        Americano lebih murah true
        30000 Latte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Jawabannya true, padahal americano lebih mahal. Appendix C Rust Book menjelaskan aturannya. `PartialOrd` hasil derive pada struct membandingkan field satu per satu, mulai dari field yang ditulis pertama di definisi struct. Field pertama `Menu` adalah `nama`, dan Americano datang sebelum Latte menurut abjad. Harga baru dilihat bila namanya sama.',
      ),
      p(
        'Pada enum, aturannya berdasarkan urutan varian. Varian yang ditulis lebih dulu dianggap lebih kecil. Ini justru berguna untuk ukuran gelas.',
      ),
      code(
        'rust',
        `
        #[derive(Debug, PartialEq, PartialOrd)]
        enum Ukuran {
            Kecil,
            Sedang,
            Besar,
        }

        fn main() {
            println!("{}", Ukuran::Kecil < Ukuran::Besar);
            println!("{}", Ukuran::Besar > Ukuran::Sedang);
            println!("{:?}", Ukuran::Sedang);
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
        true
        true
        Sedang
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Untuk mengurutkan isi `Vec` dengan `sort`, `PartialOrd` belum cukup. Coba urutkan suhu seduh.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut suhu = vec![93.0, 90.5, 91.2];
            suhu.sort();
            println!("{suhu:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        error[E0277]: the trait bound \`{float}: Ord\` is not satisfied
         --> src/main.rs:3:10
          |
        3 |     suhu.sort();
          |          ^^^^ the trait \`Ord\` is not implemented for \`{float}\`
          |
          = help: the following other types implement trait \`Ord\`:
                    i128
                    i16
                    i32
                    i64
                    i8
                    isize
                    u128
                    u16
                  and 4 others
        note: required by a bound in \`slice::<impl [T]>::sort\`
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/alloc/src/slice.rs:131:4

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`sort` mensyaratkan `Ord`, dan `f64` hanya punya `PartialOrd`. Appendix C menyebut alasannya, nilai NaN, singkatan dari not a number. Membandingkan angka apa pun dengan NaN tidak menghasilkan urutan, sehingga `f64` tidak bisa menjamin setiap pasangan punya urutan seperti yang dijanjikan `Ord`. Baris `help` mendaftar tipe yang punya `Ord`, semuanya integer. Cara mengurutkan `f64` membutuhkan closure, yang dibahas di Bab 6.',
      ),

      h2('4. Nilai bawaan dengan Default'),
      p(
        'Pengaturan kasir punya banyak field, dan sebagian besar cukup diisi nilai bawaan. `Default` hasil derive memanggil `Default::default()` untuk setiap field.',
      ),
      code(
        'rust',
        `
        #[derive(Debug, Default)]
        struct Pengaturan {
            nama: String,
            pajak_persen: u32,
            cetak_logo: bool,
        }

        fn main() {
            let kosong = Pengaturan::default();
            println!("{kosong:?}");
            let toko = Pengaturan {
                nama: String::from("Kopi Pagi"),
                ..Default::default()
            };
            println!("{toko:?}");
            println!("{} {} {}", toko.nama, toko.pajak_persen, toko.cetak_logo);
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
        Pengaturan { nama: "", pajak_persen: 0, cetak_logo: false }
        Pengaturan { nama: "Kopi Pagi", pajak_persen: 0, cetak_logo: false }
        Kopi Pagi 0 false
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Nilai bawaan `String` adalah teks kosong, `u32` adalah 0, dan `bool` adalah `false`. Appendix C menyebut pasangan yang paling sering dipakai, `Default::default()` bersama struct update syntax dari sub-bab 5.1 Rust Dasar. Tulis field yang ingin diisi, lalu `..Default::default()` mengisi sisanya.',
      ),

      h2('5. Display ditulis sendiri'),
      p(
        'Struk butuh harga yang ditulis untuk manusia, misalnya Rp1.562.000. `Rupiah(u32)` dari sub-bab 5.1 Rust Dasar belum bisa dicetak dengan kurung kurawal.',
      ),
      code(
        'rust',
        `
        struct Rupiah(u32);

        fn main() {
            let total = Rupiah(62_000);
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
        error[E0277]: \`Rupiah\` doesn't implement \`std::fmt::Display\`
         --> src/main.rs:5:21
          |
        5 |     println!("Total {total}");
          |                     ^^^^^^^ \`Rupiah\` cannot be formatted with the default formatter
          |
        help: the trait \`std::fmt::Display\` is not implemented for \`Rupiah\`
         --> src/main.rs:1:1
          |
        1 | struct Rupiah(u32);
          | ^^^^^^^^^^^^^
          = note: in format strings you may be able to use \`{:?}\` (or \`{:#?}\` for pretty-print) instead

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Berbeda dari `PartialEq`, `help` di sini tidak menyarankan `derive`. Appendix C menjelaskan bahwa `Display` tidak bisa di-derive, karena compiler tidak tahu bagian mana dari tipemu yang pantas dilihat pengguna dan dalam bentuk apa. Jadi `Display` ditulis sendiri, dengan fungsi `rupiah` dari sub-bab 3.1 sebagai isinya.',
      ),
      code(
        'rust',
        `
        impl fmt::Display for Rupiah {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                write!(f, "{}", rupiah(self.0))
            }
        }
        `,
      ),
      code(
        'rust',
        `
        use std::fmt;

        struct Rupiah(u32);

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

        impl fmt::Display for Rupiah {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                write!(f, "{}", rupiah(self.0))
            }
        }

        fn main() {
            let total = Rupiah(1_562_000);
            println!("Total {total}");
            let teks = total.to_string();
            println!("{} karakter", teks.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/menu\`
        Total Rp1.562.000
        11 karakter
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Templat dari sub-bab 2.4 kini bisa dibaca baris demi baris. `impl fmt::Display for Rupiah` mengimplementasikan trait `Display` untuk `Rupiah`, dan orphan rule mengizinkannya karena `Rupiah` milikmu. `fmt` adalah satu-satunya method yang wajib ditulis. Ia meminjam `self`, menerima `f`, tujuan tulisan yang bisa diubah, lalu mengembalikan `fmt::Result`, yang memberi tahu apakah penulisannya berhasil. `write!` menulis ke `f` dan sudah mengembalikan `fmt::Result`, jadi ia cukup menjadi baris terakhir.',
      ),
      p(
        'Baris `to_string` tidak pernah kamu tulis, tetapi berhasil. Rust Book menjelaskan bahwa standard library punya blanket implementation, `impl<T: Display> ToString for T`, yang memberi `to_string` kepada setiap tipe yang punya `Display`. Itulah sebabnya angka sejak Rust Dasar bisa diubah menjadi `String` dengan `to_string`, dan `Rupiah` kini juga bisa. Dokumentasi `Display` sendiri menyarankan mengimplementasikan `Display`, bukan `ToString`.',
      ),

      h2('Coba sendiri'),
      p(
        'Kembali ke kejutan di bagian 3. Tukar urutan field `Menu` sehingga `harga` ditulis lebih dulu, tanpa mengubah `main`, lalu jalankan lagi.',
      ),
      code(
        'rust',
        `
        #[derive(PartialEq, PartialOrd)]
        struct Menu {
            harga: u32,
            nama: String,
        }

        fn main() {
            let americano = Menu {
                nama: String::from("Americano"),
                harga: 30_000,
            };
            let latte = Menu {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            println!("Americano lebih murah {}", americano < latte);
            println!("{} {}", americano.harga, latte.nama);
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
        Americano lebih murah false
        30000 Latte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Jawabannya kini false, karena harga dibandingkan lebih dulu. Mengubah urutan field mengubah arti `<` tanpa satu pun peringatan. Bila urutan harga yang kamu butuhkan, menulis perbandingan secara terang-terangan, misalnya `americano.harga < latte.harga`, lebih aman daripada bergantung pada urutan field.',
      ),

      h2('Rangkuman'),
      ul(
        '`#[derive(Debug, Clone, PartialEq)]` meminta compiler menulis implementasi trait itu, dan setiap field harus punya trait yang sama.',
        '`PartialOrd` hasil derive membandingkan field sesuai urutan di definisi struct, dan varian enum sesuai urutan ditulis.',
        '`sort` membutuhkan `Ord`. `f64` hanya `PartialOrd` karena NaN, sehingga `Vec<f64>` tidak bisa diurutkan dengan `sort`.',
        '`Default` hasil derive mengisi setiap field dengan nilai bawaannya, dan sering dipakai bersama `..Default::default()`.',
        '`Display` tidak bisa di-derive. Tulis `fmt` sendiri, dan `to_string` datang gratis lewat blanket implementation.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas memakai `Rupiah` di tabel struk dengan lebar kolom dari sub-bab 2.5 Rust Dasar, `{:>12}` untuk rata kanan selebar 12.',
      ),
      code(
        'rust',
        `
        use std::fmt;

        struct Rupiah(u32);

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

        impl fmt::Display for Rupiah {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                write!(f, "{}", rupiah(self.0))
            }
        }

        fn main() {
            println!("{:<10}|{:>12}|", "Latte", Rupiah(22_000));
            println!("{:<10}|{:>12}|", "Brownies", Rupiah(24_000));
            println!("{:<10}|{:>12}|", "Total", Rupiah(1_562_000));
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
        Latte     |Rp22.000|
        Brownies  |Rp24.000|
        Total     |Rp1.562.000|
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kolom kiri rata, tetapi kolom harga tidak. Lebar 12 diabaikan begitu saja, tanpa error dan tanpa warning. Penyebabnya ada di `fmt`. Lebar, rata kanan, dan pengaturan lain dari kurung kurawal disimpan di dalam `f`, dan `write!` dengan `{}` miliknya sendiri tidak memakai pengaturan itu. Implementasi `Display` yang kamu tulis sendiri yang memutuskan apakah pengaturan itu dihormati.',
      ),
      p(
        'Dokumentasi `Formatter` menyediakan method untuk ini, `pad`. Ia menerima potongan teks, lalu menulisnya sesudah menerapkan lebar, rata kiri atau kanan, dan pengisinya. Ganti `write!` dengan `f.pad`.',
      ),
      code(
        'rust',
        `
        impl fmt::Display for Rupiah {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                f.pad(&rupiah(self.0))
            }
        }
        `,
      ),
      code(
        'rust',
        `
        use std::fmt;

        struct Rupiah(u32);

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

        impl fmt::Display for Rupiah {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                f.pad(&rupiah(self.0))
            }
        }

        fn main() {
            println!("{:<10}|{:>12}|", "Latte", Rupiah(22_000));
            println!("{:<10}|{:>12}|", "Brownies", Rupiah(24_000));
            println!("{:<10}|{:>12}|", "Total", Rupiah(1_562_000));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/menu\`
        Latte     |    Rp22.000|
        Brownies  |    Rp24.000|
        Total     | Rp1.562.000|
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kolom harga kini rata kanan. Pelajarannya berlaku untuk setiap `Display` buatanmu. Bila tipenya akan dicetak di tabel, uji sekali dengan lebar kolom. Kesalahan seperti ini tidak pernah ditangkap compiler, karena program tetap benar menurut aturannya, hanya tampilannya yang salah.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`binary operation` `==` `cannot be applied to type` `Menu`',
            'Struct belum punya `PartialEq`',
            '`#[derive(PartialEq)]`, sesuai `help`',
          ],
          [
            '`the trait bound` `Menu: Clone` `is not satisfied`, menunjuk sebuah field',
            'Struct di-derive, tetapi tipe field-nya belum punya trait itu',
            'Beri tipe field-nya derive yang sama',
          ],
          [
            '`the trait bound` `{float}: Ord` `is not satisfied`',
            '`sort` dipanggil pada `Vec<f64>`',
            'Urutkan dengan cara lain, dibahas bersama closure di Bab 6',
          ],
          [
            "`Rupiah` `doesn't implement` `std::fmt::Display`",
            'Tipe buatan sendiri dicetak dengan kurung kurawal',
            'Tulis `impl fmt::Display`, atau cetak dengan `{:?}` dan derive `Debug`',
          ],
        ],
      ),
      p(
        'Untuk tiga yang pertama, `help` biasanya sudah menulis atribut `derive` yang tepat. Untuk `Display`, compiler sengaja tidak bisa membantu, karena bentuk tampilan adalah keputusanmu.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `<` hasil derive untuk membandingkan harga menu',
            'Struct-nya punya field harga',
            'Field pertama yang menentukan. Bandingkan field-nya langsung',
          ],
          [
            'Menambahkan semua trait ke `derive` untuk berjaga-jaga',
            'Gratis dan satu baris',
            'Setiap field ikut diwajibkan, dan `Copy` misalnya tidak bisa untuk struct berisi `String`',
          ],
          [
            'Memakai `write!` di `Display` lalu mencetaknya dengan lebar kolom',
            'Teksnya keluar benar',
            'Lebar diabaikan diam-diam. Pakai `f.pad`',
          ],
          [
            'Menulis `impl ToString` sendiri',
            'Yang dibutuhkan `to_string`',
            'Tulis `Display`, dan `to_string` datang sendiri',
          ],
        ],
      ),
      p(
        'Kesalahan pertama berbahaya karena hasilnya kadang benar. Bila menu yang diuji kebetulan urut nama dan harganya sama arah, perbandingannya tampak benar, dan bug baru muncul saat menu baru ditambahkan.',
      ),
      callout(
        'info',
        'Trait yang belum dibahas',
        'Appendix C juga membahas `Eq`, `Ord`, `Copy`, dan `Hash`. `Copy` sudah kamu temui di sub-bab 4.2 Rust Dasar. `Eq` dan `Hash` dibutuhkan kunci `HashMap` buatan sendiri, dan bentuk derive-nya sama dengan yang ada di sub-bab ini.',
      ),

      references(
        {
          label: 'C - Derivable Traits',
          href: 'https://doc.rust-lang.org/stable/book/appendix-03-derivable-traits.html',
          source: 'The Rust Programming Language',
          note: 'Trait yang bisa di-derive, urutan PartialOrd, NaN, dan Default',
        },
        {
          label: 'Trait Display',
          href: 'https://doc.rust-lang.org/stable/std/fmt/trait.Display.html',
          source: 'Rust Standard Library',
          note: 'Display untuk pengguna, tidak bisa di-derive, dan memberi to_string',
        },
        {
          label: 'Struct Formatter',
          href: 'https://doc.rust-lang.org/stable/std/fmt/struct.Formatter.html',
          source: 'Rust Standard Library',
          note: 'Method pad yang menerapkan lebar dan rata kolom',
        },
      ),
    ],
  ),
  written(
    'lifetime',
    'Lifetime Annotation',
    20,
    'Kenapa lifetime ada, menulis lifetime annotation pada fungsi yang mengembalikan pinjaman dari dua masukan, apa yang dijanjikan annotation dan diperiksa di tempat pemanggilan, tiga aturan lifetime elision, struct yang menyimpan reference, dan lifetime static.',
    [
      p(
        'Sub-bab 4.6 Rust Dasar berhenti di fungsi `lebih_panjang`. Compiler menolaknya dengan `E0106` dan menyarankan tanda petik satu dengan huruf a, yang saat itu dihindari dengan mengembalikan `String`. Sub-bab 5.1 Rust Dasar juga memilih field `String` alih-alih `&str`, dengan janji yang sama, sampai lifetime dipelajari. Sub-bab ini menepati kedua janji itu.',
      ),
      p(
        'Rust Book menyebut lifetime sebagai jenis generic yang lain. Generic untuk tipe menjamin sebuah tipe punya perilaku yang dibutuhkan, sedangkan lifetime menjamin sebuah reference tetap sah selama dibutuhkan. Sebagian besar waktu lifetime disimpulkan sendiri oleh compiler. Sub-bab ini membahas saat-saat ia perlu ditulis.',
      ),

      terms(
        {
          term: 'lifetime',
          meaning:
            'Rentang sebuah reference sah, yang diperkenalkan di sub-bab 4.3 Rust Dasar. Rust Book menyebut tujuan utamanya mencegah dangling reference, reference yang menunjuk data yang sudah dilepas.',
        },
        {
          term: 'lifetime annotation',
          meaning:
            "Nama untuk lifetime, diawali tanda petik satu dan biasanya satu huruf kecil, seperti `'a`. Rust Book menegaskan bahwa annotation tidak mengubah berapa lama reference hidup. Ia hanya menyatakan hubungan lifetime beberapa reference satu sama lain.",
        },
        {
          term: 'borrow checker',
          meaning:
            'Bagian compiler yang membandingkan scope untuk memastikan setiap pinjaman sah, seperti yang disebut Rust Book di awal bagian lifetime. Semua error pinjaman sejak Rust Dasar datang darinya.',
        },
        {
          term: 'lifetime elision',
          meaning:
            'Pola yang diprogram ke compiler sehingga lifetime tidak perlu ditulis dalam kasus yang umum. Rust Book menekankan bahwa ini bukan aturan untuk programmer, melainkan kasus yang dikenali compiler. Bila sesudah aturan itu masih ada yang belum jelas, compiler tidak menebak, tetapi meminta annotation.',
        },
        {
          term: "`'static`",
          meaning:
            'Lifetime khusus yang berarti reference itu boleh hidup selama program berjalan. Semua string literal punya lifetime ini, karena teksnya disimpan langsung di dalam program.',
        },
      ),

      h2('1. Kenapa lifetime ada'),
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
      p(
        'Rust Book membuka bagian ini dengan reference yang hidup lebih lama dari datanya. Versi kasirnya seperti ini.',
      ),
      code(
        'rust',
        `
        fn main() {
            let r;
            {
                let harga = 22_000;
                r = &harga;
            }
            println!("{r}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
        error[E0597]: \`harga\` does not live long enough
         --> src/main.rs:5:13
          |
        4 |         let harga = 22_000;
          |             ----- binding \`harga\` declared here
        5 |         r = &harga;
          |             ^^^^^^ borrowed value does not live long enough
        6 |     }
          |     - \`harga\` dropped here while still borrowed
        7 |     println!("{r}");
          |                - borrow later used here

        For more information about this error, try \`rustc --explain E0597\`.
        error: could not compile \`potong\` (bin "potong") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`r` meminjam `harga`, tetapi `harga` dilepas di kurung kurawal penutup baris 6, sementara `r` masih dipakai di baris 7. Pesan `E0597` menandai ketiga tempat itu, tempat dipinjam, tempat dilepas, dan tempat pinjaman masih dipakai. Borrow checker membandingkan dua rentang. Rentang hidup `harga` lebih pendek dari rentang pemakaian `r`, jadi pinjamannya tidak sah.',
      ),
      p(
        'Di dalam satu fungsi, compiler melihat semua scope dan bisa memeriksanya sendiri. Kesulitan muncul saat pinjaman melewati batas fungsi, karena compiler memeriksa setiap fungsi hanya dari signature fungsi lain.',
      ),

      h2('2. Annotation pada fungsi'),
      p('Ini `lebih_panjang` dari sub-bab 4.6 Rust Dasar, apa adanya.'),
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
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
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
        error: could not compile \`potong\` (bin "potong") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `help` pertama menyebut intinya, signature tidak menyatakan apakah hasilnya dipinjam dari `a` atau dari `b`. Fungsi ini bisa mengembalikan yang mana saja, tergantung panjang teksnya, jadi pemanggil tidak tahu teks mana yang harus tetap hidup selama hasilnya dipakai. Ikuti saran kedua.',
      ),
      code(
        'rust',
        `
        fn lebih_panjang<'a>(a: &'a str, b: &'a str) -> &'a str {
            if a.len() >= b.len() { a } else { b }
        }
        `,
      ),
      code(
        'rust',
        `
        fn main() {
            let a = String::from("Latte");
            let b = String::from("Kopi susu");
            println!("{}", lebih_panjang(&a, &b));
        }

        fn lebih_panjang<'a>(a: &'a str, b: &'a str) -> &'a str {
            if a.len() >= b.len() { a } else { b }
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
        Kopi susu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        "Cara membacanya mirip generic di sub-bab 4.1. `<'a>` sesudah nama fungsi mengumumkan lifetime parameter bernama `'a`. `a: &'a str` dan `b: &'a str` menyatakan kedua masukan hidup minimal selama `'a`, dan `-> &'a str` menyatakan hasilnya juga sah selama `'a`.",
      ),
      p(
        "Rust Book menjelaskan arti konkretnya. Saat fungsi dipanggil, `'a` menjadi bagian yang sama-sama dimiliki kedua masukan, yaitu lifetime yang lebih pendek dari keduanya. Hasilnya dijamin sah selama masukan yang paling cepat dilepas masih hidup. Annotation tidak memperpanjang hidup siapa pun. Ia hanya memberi tahu compiler hubungan yang harus diperiksa.",
      ),

      h2('3. Janji yang diperiksa di dua sisi'),
      p(
        'Hubungan itu diperiksa di tempat pemanggilan. Bu Rina ingin lebar kolom struk mengikuti teks terpanjang antara nama menu dan catatannya. Dalam program pertama, hasilnya dipakai selagi kedua teks masih hidup.',
      ),
      code(
        'rust',
        `
        fn main() {
            let menu = String::from("Es kopi susu gula aren");
            {
                let catatan = String::from("tanpa es");
                let lebar = lebih_panjang(&menu, &catatan);
                println!("Kolom selebar {}", lebar.len());
            }
        }

        fn lebih_panjang<'a>(a: &'a str, b: &'a str) -> &'a str {
            if a.len() >= b.len() { a } else { b }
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
        Kolom selebar 22
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p('Sekarang hasilnya disimpan dan dipakai sesudah `catatan` dilepas.'),
      code(
        'rust',
        `
        fn main() {
            let menu = String::from("Es kopi susu gula aren");
            let lebar;
            {
                let catatan = String::from("tanpa es");
                lebar = lebih_panjang(&menu, &catatan);
            }
            println!("Kolom selebar {}", lebar.len());
        }

        fn lebih_panjang<'a>(a: &'a str, b: &'a str) -> &'a str {
            if a.len() >= b.len() { a } else { b }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
        error[E0597]: \`catatan\` does not live long enough
         --> src/main.rs:6:38
          |
        5 |         let catatan = String::from("tanpa es");
          |             ------- binding \`catatan\` declared here
        6 |         lebar = lebih_panjang(&menu, &catatan);
          |                                      ^^^^^^^^ borrowed value does not live long enough
        7 |     }
          |     - \`catatan\` dropped here while still borrowed
        8 |     println!("Kolom selebar {}", lebar.len());
          |                                  ----- borrow later used here

        For more information about this error, try \`rustc --explain E0597\`.
        error: could not compile \`potong\` (bin "potong") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kita tahu yang terpanjang adalah `menu`, yang masih hidup, sehingga program ini seharusnya aman. Tetapi compiler tidak membaca isi teks. Signature berkata hasilnya hanya sah selama masukan yang lebih pendek umurnya, yaitu `catatan`, dan `catatan` dilepas di baris 7. Rust Book memakai contoh yang sama untuk menunjukkan bahwa compiler memeriksa janji di signature, bukan dugaan kita tentang nilai yang akan terpilih.',
      ),
      p('Sisi lainnya diperiksa di dalam fungsi. Dimas mencoba memberi annotation hanya pada `a`.'),
      code(
        'rust',
        `
        fn main() {
            let a = String::from("Latte");
            let b = String::from("Kopi susu");
            println!("{}", lebih_panjang(&a, &b));
        }

        fn lebih_panjang<'a>(a: &'a str, b: &str) -> &'a str {
            if a.len() >= b.len() { a } else { b }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
        error[E0621]: explicit lifetime required in the type of \`b\`
         --> src/main.rs:8:40
          |
        8 |     if a.len() >= b.len() { a } else { b }
          |                                        ^ lifetime \`'a\` required
          |
        help: add explicit lifetime \`'a\` to the type of \`b\`
          |
        7 | fn lebih_panjang<'a>(a: &'a str, b: &'a str) -> &'a str {
          |                                      ++

        For more information about this error, try \`rustc --explain E0621\`.
        error: could not compile \`potong\` (bin "potong") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        "`E0621` menunjuk cabang yang mengembalikan `b`. Signature menjanjikan hasil yang sah selama `'a`, padahal `b` tidak dijanjikan hidup selama itu. Annotation harus jujur pada apa yang benar-benar dikembalikan. Bila fungsi memang hanya mengembalikan `a`, annotation pada `b` tidak dibutuhkan.",
      ),
      code(
        'rust',
        `
        fn pertama<'a>(a: &'a str, b: &str) -> &'a str {
            println!("Dibandingkan dengan {b}");
            a
        }
        `,
      ),
      code(
        'rust',
        `
        fn main() {
            let a = String::from("Latte");
            let b = String::from("Kopi susu");
            println!("{}", pertama(&a, &b));
        }

        fn pertama<'a>(a: &'a str, b: &str) -> &'a str {
            println!("Dibandingkan dengan {b}");
            a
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
        Dibandingkan dengan Kopi susu
        Latte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),

      h2('4. Tiga aturan lifetime elision'),
      p(
        'Kenapa `kata_pertama` di sub-bab 4.5 Rust Dasar, `fn kata_pertama(teks: &str) -> &str`, tidak butuh annotation? Rust Book menjelaskan bahwa dulu setiap reference harus diberi lifetime, lalu tim Rust melihat pola yang sama ditulis berulang kali dan memasukkannya ke compiler. Lifetime pada parameter disebut input lifetime, dan pada tipe hasil disebut output lifetime. Compiler menerapkan tiga aturan.',
      ),
      table(
        ['Aturan', 'Isinya', 'Contoh'],
        [
          [
            'Pertama, untuk input',
            'Setiap parameter yang berupa reference mendapat lifetime sendiri',
            "`lebih_panjang` mendapat dua, `'a` untuk `a` dan `'b` untuk `b`",
          ],
          [
            'Kedua, untuk output',
            'Bila hanya ada satu input lifetime, semua output memakai lifetime itu',
            '`kata_pertama` punya satu input, jadi hasilnya meminjam dari `teks`',
          ],
          [
            'Ketiga, untuk method',
            'Bila salah satu input adalah `&self` atau `&mut self`, semua output memakai lifetime `self`',
            'Method yang mengembalikan isi struct-nya sendiri',
          ],
        ],
      ),
      p(
        '`lebih_panjang` gagal karena aturan pertama memberinya dua input lifetime, aturan kedua tidak berlaku karena inputnya lebih dari satu, dan aturan ketiga tidak berlaku karena ia bukan method. Tipe hasilnya masih belum jelas, dan compiler berhenti dengan error alih-alih menebak. Itulah `E0106` di bagian 2.',
      ),

      h2('5. Struct yang menyimpan reference'),
      p(
        'Kasir menerima pesanan berbentuk teks, seperti LT tanpa gula, yaitu kode menu lalu catatan. Struct `Baris` cukup meminjam potongan dari teks itu tanpa menyalinnya. Tanpa annotation, compiler menolak.',
      ),
      code(
        'rust',
        `
        struct Baris {
            kode: &str,
            catatan: &str,
        }

        fn main() {
            let baris = Baris {
                kode: "LT",
                catatan: "tanpa gula",
            };
            println!("{} [{}]", baris.kode, baris.catatan);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
        error[E0106]: missing lifetime specifier
         --> src/main.rs:2:11
          |
        2 |     kode: &str,
          |           ^ expected named lifetime parameter
          |
        help: consider introducing a named lifetime parameter
          |
        1 ~ struct Baris<'a> {
        2 ~     kode: &'a str,
          |

        error[E0106]: missing lifetime specifier
         --> src/main.rs:3:14
          |
        3 |     catatan: &str,
          |              ^ expected named lifetime parameter
          |
        help: consider introducing a named lifetime parameter
          |
        1 ~ struct Baris<'a> {
        2 |     kode: &str,
        3 ~     catatan: &'a str,
          |

        For more information about this error, try \`rustc --explain E0106\`.
        error: could not compile \`potong\` (bin "potong") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        "Satu `E0106` untuk setiap field. Setiap saran `help` hanya mengubah field-nya sendiri, jadi terapkan keduanya. Struct dengan field reference mengumumkan lifetime parameter seperti generic, `Baris<'a>`, dan setiap field memakainya.",
      ),
      code(
        'rust',
        `
        struct Baris<'a> {
            kode: &'a str,
            catatan: &'a str,
        }

        impl<'a> Baris<'a> {
            fn kode(&self) -> &str {
                self.kode
            }
        }

        fn urai<'a>(teks: &'a str) -> Baris<'a> {
            match teks.split_once(' ') {
                Some((kode, catatan)) => Baris { kode, catatan },
                None => Baris {
                    kode: teks,
                    catatan: "",
                },
            }
        }

        fn main() {
            let pesanan = String::from("LT tanpa gula");
            let baris = urai(&pesanan);
            println!("{} [{}]", baris.kode(), baris.catatan);
            let polos = urai("KS");
            println!("{} [{}]", polos.kode(), polos.catatan);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/potong\`
        LT [tanpa gula]
        KS []
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        "Method `split_once` memotong teks di spasi pertama dan mengembalikan `Option` berisi pasangan dua potongan, atau `None` bila tidak ada spasi. Kedua potongan meminjam dari `teks`, dan signature `urai` menyatakan hubungan itu, `Baris<'a>` hanya sah selama `teks` yang dipinjamnya hidup. Rust Book menyebut arti annotation di struct, instance `Baris` tidak boleh hidup lebih lama dari reference di field-nya.",
      ),
      p(
        "Perhatikan method `kode`. Signature-nya `fn kode(&self) -> &str` tanpa annotation, dan aturan ketiga memberinya lifetime `self`. Blok `impl<'a> Baris<'a>` tetap harus mengumumkan `'a`, karena lifetime parameter adalah bagian dari tipe struct, sama seperti `impl<T>` di sub-bab 4.1.",
      ),
      p(
        'Bagaimana bila signature `urai` ditulis tanpa annotation sama sekali? Aturan kedua cukup untuk compiler, tetapi Rust 1.100 memberi warning.',
      ),
      code(
        'rust',
        `
        struct Baris<'a> {
            kode: &'a str,
            catatan: &'a str,
        }

        fn urai(teks: &str) -> Baris {
            match teks.split_once(' ') {
                Some((kode, catatan)) => Baris { kode, catatan },
                None => Baris {
                    kode: teks,
                    catatan: "",
                },
            }
        }

        fn main() {
            let baris = urai("LT tanpa gula");
            println!("{} [{}]", baris.kode, baris.catatan);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
        warning: hiding a lifetime that's elided elsewhere is confusing
         --> src/main.rs:6:15
          |
        6 | fn urai(teks: &str) -> Baris {
          |               ^^^^     ^^^^^ the same lifetime is hidden here
          |               |
          |               the lifetime is elided here
          |
          = help: the same lifetime is referred to in inconsistent ways, making the signature confusing
          = note: \`#[warn(mismatched_lifetime_syntaxes)]\` on by default
        help: use \`'_\` for type paths
          |
        6 | fn urai(teks: &str) -> Baris<'_> {
          |                             ++++

        warning: \`potong\` (bin "potong") generated 1 warning (run \`cargo fix --bin "potong" -p potong\` to apply 1 suggestion)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/potong\`
        LT [tanpa gula]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        "Program tetap berjalan, tetapi warning `mismatched_lifetime_syntaxes` menyebut signature itu membingungkan. Lifetime di `&str` tertulis lewat tanda dan, sedangkan lifetime yang sama di `Baris` tidak terlihat sama sekali, sehingga pembaca tidak tahu bahwa `Baris` meminjam sesuatu. Saran `help` menulis `Baris<'_>`. Tanda petik dengan garis bawah berarti biarkan compiler menyimpulkannya, tetapi tunjukkan bahwa ada pinjaman di sini. Bentuk `<'a>` lengkap seperti di program sebelumnya juga bebas warning.",
      ),

      h2('Coba sendiri'),
      p(
        'Fungsi tanpa parameter tidak bisa meminjam dari masukan, sehingga tidak ada aturan elision yang berlaku. Bila hasilnya string literal, tuliskan lifetime-nya sendiri.',
      ),
      code(
        'rust',
        `
        fn nama_toko() -> &'static str {
            "Kopi Pagi"
        }

        fn main() {
            let nama = nama_toko();
            println!("Selamat datang di {nama}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/potong\`
        Selamat datang di Kopi Pagi
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        "Teks Kopi Pagi disimpan di dalam program dan selalu ada, jadi `'static` di sini benar. Rust Book memberi peringatan untuk kebalikannya. Saran `'static` di pesan error, seperti pada `buat_catatan` di sub-bab 4.6 Rust Dasar, hampir selalu berarti kamu sedang membuat dangling reference atau lifetime yang tidak cocok. Perbaiki masalah itu, jangan menempelkan `'static`.",
      ),

      h2('Rangkuman'),
      ul(
        'Lifetime mencegah dangling reference. Borrow checker membandingkan rentang hidup data dengan rentang pemakaian pinjamannya.',
        "Annotation seperti `'a` tidak mengubah umur apa pun. Ia menyatakan hubungan, misalnya hasil `lebih_panjang` sah selama masukan yang lebih pendek umurnya.",
        'Janji di signature diperiksa di tempat pemanggilan dan di dalam fungsi. Compiler memakai signature, bukan dugaan tentang nilai mana yang terpilih.',
        'Tiga aturan elision membuat annotation jarang ditulis. Bila sesudah ketiganya tipe hasil masih belum jelas, compiler meminta annotation.',
        "Struct dengan field reference butuh lifetime parameter seperti `Baris<'a>`, dan instance-nya tidak boleh hidup lebih lama dari data yang dipinjamnya.",
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kasir membaca pesanan satu baris demi satu baris dari keyboard. Supaya tidak membuat `String` baru di setiap baris, Dimas memakai satu `String` sebagai tempat baca yang dikosongkan dengan `clear` lalu diisi ulang, dan menyimpan hasil `urai` ke `Vec`. Di sini ketikan keyboard digantikan array dan `push_str`, supaya fokus pada masalahnya.',
      ),
      code(
        'rust',
        `
        struct Baris<'a> {
            kode: &'a str,
            catatan: &'a str,
        }

        fn urai<'a>(teks: &'a str) -> Baris<'a> {
            match teks.split_once(' ') {
                Some((kode, catatan)) => Baris { kode, catatan },
                None => Baris {
                    kode: teks,
                    catatan: "",
                },
            }
        }

        fn main() {
            let masukan = ["LT tanpa gula", "KS es sedikit"];
            let mut baris = String::new();
            let mut daftar = Vec::new();
            for teks in masukan {
                baris.clear();
                baris.push_str(teks);
                daftar.push(urai(&baris));
            }
            for b in &daftar {
                println!("{} [{}]", b.kode, b.catatan);
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
        error[E0502]: cannot borrow \`baris\` as mutable because it is also borrowed as immutable
          --> src/main.rs:21:9
           |
        21 |         baris.clear();
           |         ^^^^^^^^^^^^^ mutable borrow occurs here
        22 |         baris.push_str(teks);
        23 |         daftar.push(urai(&baris));
           |         ------           ------ immutable borrow occurs here
           |         |
           |         immutable borrow later used here

        error[E0502]: cannot borrow \`baris\` as mutable because it is also borrowed as immutable
          --> src/main.rs:22:9
           |
        22 |         baris.push_str(teks);
           |         ^^^^^^^^^^^^^^^^^^^^ mutable borrow occurs here
        23 |         daftar.push(urai(&baris));
           |         ------           ------ immutable borrow occurs here
           |         |
           |         immutable borrow later used here

        For more information about this error, try \`rustc --explain E0502\`.
        error: could not compile \`potong\` (bin "potong") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya `E0502` dari sub-bab 4.4 Rust Dasar, pinjaman mutable dan immutable bersamaan, mirip `pesanan.clear()` di sub-bab 4.5 Rust Dasar. Sumbernya lifetime `urai`. `Baris` meminjam dari `baris`, dan `daftar` menyimpan `Baris` itu sampai akhir program. Selama `daftar` masih menyimpannya, `baris` sedang dipinjam, sehingga `clear` dan `push_str` di putaran berikutnya tidak boleh mengubahnya. Tanpa pemeriksaan ini, isi `daftar` akan diam-diam berubah setiap kali tempat bacanya diisi ulang.',
      ),
      p(
        'Struct yang meminjam cocok untuk data yang hidup sebentar, misalnya diurai lalu langsung dicetak. Data yang disimpan lebih lama dari sumbernya harus memiliki datanya sendiri. Kembalikan field ke `String`, seperti saran Rust Book untuk struct di bab 5.',
      ),
      code(
        'rust',
        `
        struct Baris {
            kode: String,
            catatan: String,
        }

        fn urai(teks: &str) -> Baris {
            match teks.split_once(' ') {
                Some((kode, catatan)) => Baris {
                    kode: kode.to_string(),
                    catatan: catatan.to_string(),
                },
                None => Baris {
                    kode: teks.to_string(),
                    catatan: String::new(),
                },
            }
        }

        fn main() {
            let masukan = ["LT tanpa gula", "KS es sedikit"];
            let mut baris = String::new();
            let mut daftar = Vec::new();
            for teks in masukan {
                baris.clear();
                baris.push_str(teks);
                daftar.push(urai(&baris));
            }
            for b in &daftar {
                println!("{} [{}]", b.kode, b.catatan);
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling potong v0.1.0 (/home/dimas/belajar-rust/potong)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/potong\`
        LT [tanpa gula]
        KS [es sedikit]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Biayanya satu salinan untuk setiap potongan, dan sebagai gantinya `Baris` tidak lagi terikat pada tempat baca. Memilih antara meminjam dan memiliki adalah keputusan desain, dan lifetime annotation adalah cara compiler memaksamu memutuskannya dengan sadar.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`missing lifetime specifier`',
            'Tipe hasil meminjam dari lebih dari satu masukan, atau field struct berupa reference',
            "Tulis annotation yang menyatakan hubungannya, seperti `<'a>`",
          ],
          [
            '`does not live long enough`',
            'Data dilepas saat pinjamannya masih dipakai',
            'Pakai hasilnya selagi datanya hidup, atau perpanjang scope datanya',
          ],
          [
            '`explicit lifetime required in the type of` `b`',
            'Fungsi mengembalikan masukan yang tidak dijanjikan di signature',
            "Beri masukan itu annotation yang sama, `b: &'a str`",
          ],
          [
            '`cannot borrow` `baris` `as mutable because it is also borrowed as immutable`, sesudah menyimpan struct',
            'Struct yang disimpan masih meminjam data yang ingin diubah',
            'Simpan data yang dimiliki, seperti `String`',
          ],
          [
            "`hiding a lifetime that's elided elsewhere is confusing`",
            'Tipe hasil menyembunyikan lifetime yang meminjam dari masukan',
            "Tulis `Baris<'_>` atau annotation lengkap",
          ],
        ],
      ),
      p(
        "Saran `help` untuk lifetime biasanya benar secara sintaks, tetapi belum tentu benar maksudnya. Sebelum menerapkannya, jawab satu pertanyaan, hasil ini sebenarnya meminjam dari mana? Saran `'static` hampir selalu jawaban yang salah.",
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            "Mengira `'a` membuat data hidup lebih lama",
            'Annotation terlihat seperti perintah',
            'Annotation hanya menyatakan hubungan. Umur data tetap ditentukan scope-nya',
          ],
          [
            "Menambahkan `'static` sampai error hilang",
            'Saran itu datang dari compiler',
            'Rust Book menyebutnya biasanya tanda dangling reference. Perbaiki asal pinjamannya',
          ],
          [
            'Memberi annotation pada setiap reference',
            'Lebih lengkap terasa lebih aman',
            'Signature jadi sulit dibaca. Tulis hanya bila elision tidak cukup',
          ],
          [
            'Memakai field reference di struct yang disimpan lama',
            'Hemat salinan',
            'Struct terikat pada sumbernya, dan sumber itu tidak bisa diubah selama struct hidup',
          ],
        ],
      ),
      p(
        'Kesalahan keempat adalah inti studi kasus. Struct dengan `String` tidak pernah salah, hanya sedikit lebih boros. Mulailah dari data yang dimiliki, dan beralih ke reference saat ada alasan yang jelas, seperti mengurai teks besar yang langsung dibuang sesudah dipakai.',
      ),
      callout(
        'info',
        'Generic, trait, dan lifetime bersamaan',
        "Ketiganya bisa muncul di satu signature. Rust Book menutup bab 10 dengan contoh fungsi yang punya lifetime parameter, type parameter, dan trait bound sekaligus. Urutannya sama seperti yang kamu pelajari di bab ini, lifetime ditulis lebih dulu di dalam kurung sudut, misalnya `<'a, T>`.",
      ),

      references(
        {
          label: 'Validating References with Lifetimes',
          href: 'https://doc.rust-lang.org/stable/book/ch10-03-lifetime-syntax.html',
          source: 'The Rust Programming Language',
          note: 'Borrow checker, annotation, elision, struct dengan reference, dan static',
        },
        {
          label: 'Lifetime elision',
          href: 'https://doc.rust-lang.org/stable/reference/lifetime-elision.html',
          source: 'The Rust Reference',
          note: 'Aturan elision secara lengkap',
        },
      ),
    ],
  ),
];
