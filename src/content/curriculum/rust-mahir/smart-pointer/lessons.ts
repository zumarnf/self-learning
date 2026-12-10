import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Mahir — Chapter 1, five lessons on smart pointers.
 *
 * Box and recursive types, the Deref and Drop traits, Rc for shared ownership, RefCell and the
 * interior mutability pattern, and reference cycles broken with Weak. The chapter follows chapter
 * 15 of The Rust Programming Language, with the kasir world of the track.
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh. The stack overflow in the case
 * study of lesson 1.1 names its thread with an id that changes on every run, and the runner masks it
 * the same way it masks the id in a panic line, proven by a case in alat/uji-runner.py.
 */
export const lessons: LessonDraft[] = [
  written(
    'box',
    'Box dan Tipe Rekursif',
    11,
    'Apa itu smart pointer, Box untuk menaruh nilai di heap, kenapa tipe rekursif seperti antrean berantai ditolak dengan E0072 sampai salah satu bagiannya dibungkus Box, ukuran tetap sebuah Box, dan kapan Vec lebih tepat daripada struktur berantai.',
    [
      p(
        'Di Rust Dasar kamu belajar bahwa setiap nilai tinggal di stack atau di heap, dan bahwa reference hanya meminjam. Selama Rust Menengah kamu sudah memakai `String` dan `Vec`, yang memiliki datanya di heap dan melepasnya sendiri saat keluar dari scope. Bab ini membahas tipe yang tugas utamanya justru memiliki dan menunjuk data seperti itu, smart pointer.',
      ),
      p(
        'Rust Book menjelaskan bahwa smart pointer adalah struktur data yang bertindak seperti pointer tetapi punya kemampuan tambahan, dan berbeda dari reference yang hanya meminjam, smart pointer biasanya memiliki data yang ditunjuknya. Bab ini membahas lima kemampuan itu satu per satu. Sub-bab pertama dimulai dari yang paling sederhana, `Box`, dan satu masalah yang hanya bisa diselesaikan olehnya, antrean pelanggan yang ditulis sebagai rantai.',
      ),

      terms(
        {
          term: 'pointer',
          meaning:
            'Nilai yang berisi alamat memori, yang menunjuk ke data lain. Reference dengan tanda dan dari Rust Dasar adalah pointer yang paling sering dipakai di Rust, dan ia hanya meminjam data yang ditunjuknya.',
        },
        {
          term: 'smart pointer',
          meaning:
            'Struktur data yang bertindak seperti pointer tetapi membawa kemampuan tambahan, misalnya memiliki datanya dan membersihkannya sendiri. Rust Book menjelaskan bahwa smart pointer berasal dari C++, biasanya dibuat sebagai struct, dan mengimplementasikan trait `Deref` dan `Drop`.',
        },
        {
          term: '`Box<T>`',
          meaning:
            'Smart pointer paling sederhana. `Box::new(nilai)` memindahkan nilai ke heap, dan yang tinggal di stack hanya pointer ke sana. Saat `Box` keluar dari scope, nilai di heap ikut dilepas. Rust Book menyebut box tidak punya biaya tambahan selain menyimpan datanya di heap, dan juga tidak punya banyak kemampuan lain.',
        },
        {
          term: 'tipe rekursif',
          meaning:
            'Tipe yang salah satu bagiannya bertipe dirinya sendiri, seperti antrean yang berisi satu orang dan antrean sisanya. Tanpa bantuan, compiler tidak bisa menghitung ukurannya, karena setiap antrean berisi antrean lain tanpa ujung.',
        },
        {
          term: 'indirection',
          meaning:
            'Menyimpan pointer ke sebuah nilai alih-alih nilai itu sendiri. Saran compiler untuk tipe rekursif memakai kata ini. Ukuran pointer selalu sama, berapa pun besar data yang ditunjuknya, sehingga tipe rekursif menjadi berukuran pasti.',
        },
      ),

      h2('1. Box pertama'),
      code(
        'text',
        `
        $ cargo new antrean
            Creating binary (application) \`antrean\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd antrean
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let total = Box::new(62_000);
            println!("Total {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/antrean\`
        Total 62000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`Box::new(62_000)` menaruh angka itu di heap, dan variabel `total` di stack hanya menyimpan pointer ke sana. Saat dicetak, `Box` bertindak seperti nilainya sendiri, jadi yang tercetak 62000, bukan alamat memori. Di akhir `main`, `total` keluar dari scope dan Rust melepas pointer di stack sekaligus angka di heap.',
      ),
      p(
        'Menaruh satu angka di heap jarang berguna, dan Rust Book sendiri menyebut contoh ini hanya untuk memperlihatkan sintaksnya. Book menyebut tiga keadaan saat `Box` paling sering dipakai. Pertama, tipe yang ukurannya tidak bisa diketahui saat compile, tetapi dipakai di tempat yang butuh ukuran pasti. Kedua, data besar yang ingin dipindahkan kepemilikannya tanpa disalin. Ketiga, nilai yang hanya perlu diketahui mengimplementasikan trait tertentu, trait object di Bab 4. Sub-bab ini membahas keadaan pertama.',
      ),

      h2('2. Antrean berantai'),
      p(
        'Bayangkan antrean pelanggan di kasir ditulis sebagai rantai. Antrean bisa kosong, atau berisi satu orang di depan dan antrean sisanya di belakangnya. Rust Book menyebut bentuk ini cons list, struktur yang umum di bahasa pemrograman fungsional. Ditulis dengan enum, hasilnya seperti ini.',
      ),
      code(
        'rust',
        `
        enum Antrean {
            Orang(String, Antrean),
            Habis,
        }

        fn main() {}
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
        error[E0072]: recursive type \`Antrean\` has infinite size
         --> src/main.rs:1:1
          |
        1 | enum Antrean {
          | ^^^^^^^^^^^^
        2 |     Orang(String, Antrean),
          |                   ------- recursive without indirection
          |
        help: insert some indirection (e.g., a \`Box\`, \`Rc\`, or \`&\`) to break the cycle
          |
        2 |     Orang(String, Box<Antrean>),
          |                   ++++       +

        For more information about this error, try \`rustc --explain E0072\`.
        error: could not compile \`antrean\` (bin "antrean") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0072`, tipe rekursif `Antrean` punya ukuran tak terhingga. Untuk enum, compiler menghitung ukuran varian terbesar. Varian `Orang` berisi `String` dan sebuah `Antrean`, yang berisi `String` dan sebuah `Antrean`, dan seterusnya tanpa ujung. Pesannya menandai bagian yang bermasalah, recursive without indirection, rekursif tanpa perantara.',
      ),
      p(
        'Baris `help` menyarankan jalan keluarnya, sisipkan perantara seperti `Box`, `Rc`, atau reference untuk memutus rantainya. `Box<Antrean>` berukuran sama berapa pun panjang antrean yang ditunjuknya, karena yang disimpan hanya pointer.',
      ),
      code(
        'rust',
        `
        #[derive(Debug)]
        enum Antrean {
            Orang(String, Box<Antrean>),
            Habis,
        }

        use Antrean::{Habis, Orang};

        fn terdepan(antrean: &Antrean) -> Option<&str> {
            match antrean {
                Orang(nama, _) => Some(nama),
                Habis => None,
            }
        }

        fn panjang(antrean: &Antrean) -> u32 {
            match antrean {
                Orang(_, sisa) => 1 + panjang(sisa),
                Habis => 0,
            }
        }

        fn main() {
            let antrean = Orang(
                String::from("Bu Rina"),
                Box::new(Orang(String::from("Dimas"), Box::new(Habis))),
            );
            println!("{antrean:?}");
            println!("Terdepan {:?}", terdepan(&antrean));
            println!("Panjang antrean {}", panjang(&antrean));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/antrean\`
        Orang("Bu Rina", Orang("Dimas", Habis))
        Terdepan Some("Bu Rina")
        Panjang antrean 2
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini compiler menerima. `use Antrean::{Habis, Orang};` membawa kedua varian ke scope supaya tidak perlu ditulis `Antrean::Orang` setiap kali. Fungsi `panjang` mengikuti bentuk tipenya, satu orang ditambah panjang sisanya, dan nol untuk antrean habis. Memanggil `panjang(sisa)` dengan `sisa` bertipe `&Box<Antrean>` berhasil karena deref coercion dari sub-bab 4.6 Rust Dasar, yang dijelaskan tuntas di sub-bab 1.2.',
      ),

      h2('3. Kenapa ukurannya kini pasti'),
      p(
        'Compiler sekarang bisa menghitung ukuran `Antrean`. Varian `Orang` berisi satu `String` dan satu `Box`, dan keduanya berukuran tetap. Pembuktiannya ada di Coba sendiri di bawah. Pola pikirnya yang penting. `Box` mengubah sesuatu yang ukurannya bergantung pada isi menjadi sesuatu yang ukurannya selalu sama, dan isinya pindah ke heap yang boleh tumbuh.',
      ),
      table(
        ['Tanpa Box', 'Dengan Box'],
        [
          [
            '`Orang(String, Antrean)` berisi antrean lain secara langsung',
            '`Orang(String, Box<Antrean>)` berisi pointer ke antrean lain',
          ],
          [
            'Ukuran bergantung pada panjang antrean, tak terhingga',
            'Ukuran tetap, satu `String` dan satu pointer',
          ],
          ['Ditolak `E0072`', 'Diterima, antrean sisanya tinggal di heap'],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Fungsi `size_of` dari `std::mem` menyebut ukuran sebuah tipe dalam byte. Bandingkan ukuran `String`, `Box`, dan `Antrean`.',
      ),
      code(
        'rust',
        `
        use std::mem::size_of;

        #[allow(dead_code)]
        enum Antrean {
            Orang(String, Box<Antrean>),
            Habis,
        }

        fn main() {
            println!("String {} byte", size_of::<String>());
            println!("Box {} byte", size_of::<Box<Antrean>>());
            println!("Antrean {} byte", size_of::<Antrean>());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/antrean\`
        String 24 byte
        Box 8 byte
        Antrean 32 byte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di komputer 64 bit ini, `String` 24 byte dan `Box` 8 byte, ukuran satu pointer. `Antrean` 32 byte, cukup untuk varian terbesarnya, `String` ditambah `Box`. Antrean dengan dua orang atau dua ribu orang tetap 32 byte di stack, dan sisanya di heap. Atribut `#[allow(dead_code)]` mematikan warning karena enum ini tidak pernah dibuat nilainya, hanya diukur.',
      ),

      h2('Rangkuman'),
      ul(
        'Smart pointer bertindak seperti pointer dan biasanya memiliki datanya. `Box` adalah yang paling sederhana.',
        '`Box::new(nilai)` menaruh nilai di heap, dan `Box` keluar dari scope melepas pointer sekaligus nilainya.',
        'Tipe rekursif tanpa perantara ditolak `E0072`, karena ukurannya tak terhingga.',
        '`Box<Antrean>` berukuran tetap seukuran pointer, sehingga tipe rekursif menjadi berukuran pasti.',
        'Rust Book menyebut cons list jarang dipakai di Rust. Untuk daftar biasa, `Vec` hampir selalu pilihan yang lebih baik.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas suka bentuk antrean berantai dan memakainya untuk mencatat nomor antrean seharian. Untuk menguji, ia mengisi satu juta nomor. Fungsi `panjang` ditulis ulang dengan `loop`, karena versi rekursif akan memanggil dirinya sejuta kali.',
      ),
      code(
        'rust',
        `
        enum Antrean {
            Orang(u32, Box<Antrean>),
            Habis,
        }

        use Antrean::{Habis, Orang};

        fn panjang(antrean: &Antrean) -> u32 {
            let mut jumlah = 0;
            let mut posisi = antrean;
            loop {
                match posisi {
                    Orang(_, sisa) => {
                        jumlah += 1;
                        posisi = sisa;
                    }
                    Habis => return jumlah,
                }
            }
        }

        fn main() {
            let mut antrean = Habis;
            for nomor in 0..1_000_000 {
                antrean = Orang(nomor, Box::new(antrean));
            }
            if let Orang(terakhir, _) = &antrean {
                println!("Nomor antrean terakhir {terakhir}");
            }
            println!("Panjang antrean {}", panjang(&antrean));
            println!("Selesai mengisi antrean");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/antrean\`
        Nomor antrean terakhir 999999
        Panjang antrean 1000000
        Selesai mengisi antrean

        thread 'main' (143) has overflowed its stack
        fatal runtime error: stack overflow, aborting
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ketiga baris tercetak, termasuk Selesai mengisi antrean, lalu program mati dengan stack overflow dan pesan fatal runtime error. Programnya berhasil sampai akhir `main`. Masalahnya datang saat `antrean` dilepas. Melepas `Orang` berarti melepas `Box` di dalamnya, yang berarti melepas `Orang` berikutnya, dan seterusnya. Setiap langkah adalah pemanggilan fungsi bersarang, dan sejuta pemanggilan bersarang melebihi ukuran stack.',
      ),
      p(
        'Struktur berantai ini indah untuk belajar, dan Rust Book memakainya justru karena sederhana. Tetapi Book juga mengingatkan bahwa cons list jarang dipakai di Rust, dan untuk daftar biasa `Vec<T>` lebih tepat. `Vec` menyimpan semua nomor bersebelahan dalam satu potong heap, dan melepasnya tidak butuh pemanggilan bersarang.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut antrean: Vec<u32> = Vec::new();
            for nomor in 0..1_000_000 {
                antrean.push(nomor);
            }
            println!("Nomor antrean terakhir {}", antrean[antrean.len() - 1]);
            println!("Panjang antrean {}", antrean.len());
            println!("Selesai mengisi antrean");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/antrean\`
        Nomor antrean terakhir 999999
        Panjang antrean 1000000
        Selesai mengisi antrean
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hasil yang sama, tanpa stack overflow. Pelajarannya, `Box` adalah alat untuk tipe yang memang rekursif, seperti pohon kategori menu atau ekspresi matematika yang bersarang. Untuk daftar yang hanya bertambah panjang, pakai koleksi dari Rust Menengah Bab 1.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`recursive type` `Antrean` `has infinite size`',
            'Tipe berisi dirinya sendiri secara langsung',
            'Bungkus bagian rekursifnya dengan `Box`, sesuai `help`',
          ],
          [
            '`thread` `main` `has overflowed its stack`',
            'Rantai `Box` yang sangat panjang dilepas dengan pemanggilan bersarang',
            'Pakai `Vec` untuk daftar panjang, atau hindari rantai sedalam itu',
          ],
          [
            '`field` `0` `is never read`',
            'Field varian enum hanya pernah dicetak lewat `{:?}`',
            'Baca field-nya di kode, seperti fungsi `terdepan`',
          ],
        ],
      ),
      p(
        'Stack overflow bukan panic. Ia tidak punya pesan yang bisa ditangkap dan tidak menjalankan pembersihan apa pun, program langsung berhenti. Karena itu ia harus dicegah dengan pilihan struktur data, bukan ditangani sesudah terjadi.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membungkus setiap nilai besar dengan `Box`',
            'Heap terdengar lebih lega',
            'Tambahan alokasi tanpa manfaat. `Box` dipakai saat ukuran atau kepemilikan memang memintanya',
          ],
          [
            'Menulis daftar sebagai rantai `Box`',
            'Contoh Book memakainya',
            'Book sendiri menyebut `Vec` lebih tepat untuk daftar biasa',
          ],
          [
            'Mengira `Box` menyalin nilainya',
            'Ada kata new',
            '`Box::new` memindahkan nilai ke heap, dan aturan move dari Rust Dasar tetap berlaku',
          ],
          [
            'Menulis fungsi rekursif untuk struktur yang sangat panjang',
            'Bentuknya mengikuti tipe',
            'Setiap tingkat memakai stack. Struktur panjang butuh perulangan',
          ],
        ],
      ),
      p(
        'Kesalahan kedua paling mudah terjadi sesudah membaca contoh. Contoh dipilih karena sederhana untuk menjelaskan satu konsep, bukan karena itu cara terbaik menyimpan data di program sungguhan.',
      ),
      callout(
        'info',
        'Berikutnya',
        '`Box` bisa dicetak dan dibandingkan seperti nilainya sendiri, dan nilainya dilepas otomatis. Dua kemampuan itu datang dari trait `Deref` dan `Drop`, yang dibahas di sub-bab 1.2.',
      ),

      references(
        {
          label: 'Smart Pointers',
          href: 'https://doc.rust-lang.org/stable/book/ch15-00-smart-pointers.html',
          source: 'The Rust Programming Language',
          note: 'Arti smart pointer dan bedanya dengan reference',
        },
        {
          label: 'Using Box<T> to Point to Data on the Heap',
          href: 'https://doc.rust-lang.org/stable/book/ch15-01-box.html',
          source: 'The Rust Programming Language',
          note: 'Tiga keadaan untuk Box, cons list, dan E0072',
        },
        {
          label: 'Struct Box',
          href: 'https://doc.rust-lang.org/stable/std/boxed/struct.Box.html',
          source: 'Rust Standard Library',
          note: 'Dokumentasi lengkap Box',
        },
      ),
    ],
  ),
  written(
    'deref-dan-drop',
    'Deref dan Drop',
    12,
    'Tanda bintang pada reference dan pada Box, membuat smart pointer sendiri yang ditolak E0614 sampai mengimplementasikan Deref, deref coercion yang membuat reference ke Kantong berisi String diterima sebagai str, trait Drop yang menjalankan kode saat nilai dilepas, urutan pelepasan, E0040 untuk pemanggilan drop langsung, dan fungsi drop.',
    [
      p(
        'Di sub-bab 1.1, `Box` bisa dicetak seperti angka biasa, dan nilainya hilang dari heap tanpa satu baris kode pun untuk melepasnya. Dua kemampuan itu tidak ajaib. Keduanya datang dari dua trait standard library, `Deref` dan `Drop`, yang menurut Rust Book membedakan smart pointer dari struct biasa.',
      ),
      p(
        'Sub-bab ini membuat smart pointer kecil buatan sendiri, `Kantong`, supaya kedua trait itu terlihat bekerja. Lalu `Drop` dipakai untuk sesuatu yang lebih berguna, struk kasir yang mencatat dirinya ditutup saat tidak dipakai lagi.',
      ),

      terms(
        {
          term: 'dereference',
          meaning:
            'Mengikuti pointer ke nilai yang ditunjuknya dengan tanda bintang, dikenal dari sub-bab 4.4 Rust Dasar. Pada `let pinjam = &harga;`, `*pinjam` adalah nilai `harga` itu sendiri.',
        },
        {
          term: '`Deref`',
          meaning:
            'Trait yang menentukan apa yang terjadi saat tanda bintang dipakai pada sebuah tipe. Ia mewajibkan method `deref` yang mengembalikan reference ke isi tipe itu. Dengan `Deref`, smart pointer bisa dipakai seperti reference biasa.',
        },
        {
          term: 'deref coercion',
          meaning:
            'Konversi otomatis yang sudah kamu temui di sub-bab 4.6 Rust Dasar. Rust Book menjelaskan bahwa ia mengubah reference ke tipe yang mengimplementasikan `Deref` menjadi reference ke tipe lain, misalnya `&String` menjadi `&str`, khusus pada argumen fungsi dan method.',
        },
        {
          term: '`Drop`',
          meaning:
            'Trait dengan method `drop` yang dijalankan otomatis tepat sebelum sebuah nilai dilepas, saat ia keluar dari scope. Dipakai untuk membersihkan sesuatu, seperti menutup file atau koneksi. Rust tidak mengizinkan method ini dipanggil langsung.',
        },
        {
          term: '`std::mem::drop`',
          meaning:
            'Fungsi di prelude yang melepas sebuah nilai sebelum scope-nya berakhir. Ia mengambil alih nilainya, sehingga nilai itu tidak bisa dipakai lagi sesudahnya.',
        },
      ),

      h2('1. Tanda bintang pada reference dan Box'),
      code(
        'text',
        `
        $ cargo new struk
            Creating binary (application) \`struk\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd struk
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let harga = 22_000;
            let pinjam = &harga;
            let kotak = Box::new(harga);
            println!("{}", harga == *pinjam);
            println!("{}", harga == *kotak);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/struk\`
        true
        true
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`pinjam` adalah reference, dan `*pinjam` mengikutinya ke angka 22.000. `kotak` adalah `Box`, dan `*kotak` juga memberi angkanya. Bentuk kodenya sama, walaupun `kotak` memiliki salinan nilainya di heap sedangkan `pinjam` hanya meminjam. Rust Book menjelaskan bahwa inilah yang dimungkinkan `Deref`, kode yang ditulis untuk reference juga bekerja untuk smart pointer.',
      ),

      h2('2. Smart pointer buatan sendiri'),
      p(
        'Buat tuple struct generic `Kantong<T>` berisi satu nilai, mirip `Box` tetapi tanpa heap, lalu coba tanda bintang padanya.',
      ),
      code(
        'rust',
        `
        struct Kantong<T>(T);

        impl<T> Kantong<T> {
            fn baru(isi: T) -> Kantong<T> {
                Kantong(isi)
            }
        }

        fn main() {
            let harga = 22_000;
            let kantong = Kantong::baru(harga);
            println!("{}", harga == *kantong);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
        error[E0614]: type \`Kantong<{integer}>\` cannot be dereferenced
          --> src/main.rs:12:29
           |
        12 |     println!("{}", harga == *kantong);
           |                             ^^^^^^^^ can't be dereferenced

        For more information about this error, try \`rustc --explain E0614\`.
        error: could not compile \`struk\` (bin "struk") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0614`, tipe `Kantong<{integer}>` tidak bisa di-dereference. Compiler tidak tahu apa arti mengikuti sebuah `Kantong`, karena belum ada yang memberitahunya. Itulah tugas `Deref`.',
      ),
      code(
        'rust',
        `
        impl<T> Deref for Kantong<T> {
            type Target = T;

            fn deref(&self) -> &Self::Target {
                &self.0
            }
        }
        `,
      ),
      code(
        'rust',
        `
        use std::ops::Deref;

        struct Kantong<T>(T);

        impl<T> Kantong<T> {
            fn baru(isi: T) -> Kantong<T> {
                Kantong(isi)
            }
        }

        impl<T> Deref for Kantong<T> {
            type Target = T;

            fn deref(&self) -> &Self::Target {
                &self.0
            }
        }

        fn sapa(nama: &str) {
            println!("Selamat pagi, {nama}");
        }

        fn main() {
            let harga = 22_000;
            let kantong = Kantong::baru(harga);
            println!("{}", harga == *kantong);

            let nama = Kantong::baru(String::from("Bu Rina"));
            sapa(&nama);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/struk\`
        true
        Selamat pagi, Bu Rina
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Blok `impl Deref` punya dua bagian. `type Target = T;` menyebut tipe yang dituju saat `Kantong` diikuti, cara menulis yang dibahas di Bab 5. Method `deref` mengembalikan reference ke isinya, `&self.0`. Saat kamu menulis `*kantong`, Rust Book menjelaskan bahwa Rust sebenarnya menjalankan `*(kantong.deref())`, memanggil `deref` untuk mendapat reference biasa, lalu mengikuti reference itu.',
      ),
      p(
        'Baris terakhir memperlihatkan deref coercion. Fungsi `sapa` menerima `&str`, tetapi dipanggil dengan `&nama` bertipe `&Kantong<String>`. Rust memanggil `deref` sekali untuk mendapat `&String`, lalu sekali lagi lewat `Deref` milik `String` untuk mendapat `&str`. Semua itu terjadi saat compile, jadi tidak ada biaya saat program berjalan.',
      ),

      h2('3. Drop, kode saat nilai dilepas'),
      p(
        'Struk kasir perlu ditutup dengan rapi. Di program sungguhan itu berarti menyimpannya ke file atau mencetaknya. Di sini cukup sebuah pesan. Implementasikan `Drop` untuk `Struk`.',
      ),
      code(
        'rust',
        `
        struct Struk {
            nomor: u32,
        }

        impl Drop for Struk {
            fn drop(&mut self) {
                println!("Struk {} ditutup", self.nomor);
            }
        }

        fn main() {
            let pertama = Struk { nomor: 1 };
            let kedua = Struk { nomor: 2 };
            println!("Dua struk dibuka, {} dan {}", pertama.nomor, kedua.nomor);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/struk\`
        Dua struk dibuka, 1 dan 2
        Struk 2 ditutup
        Struk 1 ditutup
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tidak ada baris yang memanggil `drop`, tetapi kedua pesan tercetak di akhir `main`. Urutannya terbalik, struk 2 ditutup lebih dulu. Rust Book menjelaskan aturannya, variabel dilepas dengan urutan terbalik dari saat dibuat. Yang dibuat terakhir dilepas pertama, seperti tumpukan piring.',
      ),
      p(
        'Kadang sebuah nilai perlu dilepas sebelum scope-nya selesai, misalnya struk yang harus ditutup sebelum laporan harian dicetak. Cara yang terasa wajar adalah memanggil method `drop` langsung.',
      ),
      code(
        'rust',
        `
        struct Struk {
            nomor: u32,
        }

        impl Drop for Struk {
            fn drop(&mut self) {
                println!("Struk {} ditutup", self.nomor);
            }
        }

        fn main() {
            let struk = Struk { nomor: 1 };
            println!("Struk {} dibuka", struk.nomor);
            struk.drop();
            println!("Sebelum main selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
        error[E0040]: explicit use of destructor method
          --> src/main.rs:14:11
           |
        14 |     struk.drop();
           |           ^^^^ explicit destructor calls not allowed
           |
        help: consider using \`drop\` function
           |
        14 -     struk.drop();
        14 +     drop(struk);
           |

        For more information about this error, try \`rustc --explain E0040\`.
        error: could not compile \`struk\` (bin "struk") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0040`, pemakaian method destructor secara langsung tidak diizinkan. Rust Book menjelaskan alasannya. Rust tetap akan memanggil `drop` otomatis di akhir scope, sehingga nilai yang sama akan dibersihkan dua kali, kesalahan yang disebut double free. Saran `help` menyebut jalan yang benar, fungsi `drop`.',
      ),
      code(
        'rust',
        `
        struct Struk {
            nomor: u32,
        }

        impl Drop for Struk {
            fn drop(&mut self) {
                println!("Struk {} ditutup", self.nomor);
            }
        }

        fn main() {
            let struk = Struk { nomor: 1 };
            println!("Struk {} dibuka", struk.nomor);
            drop(struk);
            println!("Sebelum main selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/struk\`
        Struk 1 dibuka
        Struk 1 ditutup
        Sebelum main selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini struk ditutup tepat di baris `drop(struk)`, sebelum Sebelum main selesai. Fungsi `drop` dari `std::mem` sudah ada di prelude, dan ia mengambil alih `struk`, jadi tidak ada lagi yang bisa dilepas di akhir scope. Memakai `struk` sesudah baris itu akan ditolak sebagai nilai yang sudah dipindahkan.',
      ),

      h2('Coba sendiri'),
      p(
        'Variabel dilepas dari yang terakhir dibuat. Bagaimana dengan field di dalam satu struct? Taruh dua struk di sebuah nampan, lalu tebak urutan pesannya sebelum menjalankan.',
      ),
      code(
        'rust',
        `
        struct Struk {
            nomor: u32,
        }

        impl Drop for Struk {
            fn drop(&mut self) {
                println!("Struk {} ditutup", self.nomor);
            }
        }

        struct Nampan {
            atas: Struk,
            bawah: Struk,
        }

        fn main() {
            let nampan = Nampan {
                atas: Struk { nomor: 1 },
                bawah: Struk { nomor: 2 },
            };
            println!(
                "Nampan berisi struk {} dan {}",
                nampan.atas.nomor, nampan.bawah.nomor
            );
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/struk\`
        Nampan berisi struk 1 dan 2
        Struk 1 ditutup
        Struk 2 ditutup
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Struk 1 ditutup lebih dulu. Field di dalam struct dilepas sesuai urutan ditulis di definisinya, kebalikan dari aturan variabel. Kebanyakan program tidak perlu memikirkan hal ini, tetapi bila `Drop` milik satu field bergantung pada field lain, urutan penulisan field menjadi penting.',
      ),

      h2('Rangkuman'),
      ul(
        'Tanda bintang mengikuti pointer ke nilainya. Untuk tipe buatan sendiri, ia baru bekerja sesudah `impl Deref`, kalau tidak ditolak `E0614`.',
        '`Deref` mewajibkan `type Target` dan method `deref` yang mengembalikan reference ke isinya. `*kantong` dijalankan sebagai `*(kantong.deref())`.',
        'Deref coercion mengubah `&Kantong<String>` menjadi `&str` pada argumen fungsi, berantai lewat beberapa `Deref`, tanpa biaya saat berjalan.',
        '`Drop` menjalankan kode tepat sebelum nilai dilepas. Variabel dilepas dari yang terakhir dibuat, field dilepas sesuai urutan di definisi.',
        'Method `drop` tidak boleh dipanggil langsung, `E0040`. Pakai fungsi `drop(nilai)` untuk melepas lebih awal.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas tidak butuh nama variabel untuk struk pertama, karena struk itu hanya perlu ada sampai akhir `main`. Ia menulis `let _ =`, kebiasaan dari bahasa lain untuk nilai yang tidak dipakai, dan memberi struk kedua nama yang diawali garis bawah supaya tidak ada warning.',
      ),
      code(
        'rust',
        `
        struct Struk {
            nomor: u32,
        }

        impl Drop for Struk {
            fn drop(&mut self) {
                println!("Struk {} ditutup", self.nomor);
            }
        }

        fn main() {
            let _ = Struk { nomor: 1 };
            let _kedua = Struk { nomor: 2 };
            println!("Mencetak pesanan");
            println!("Sebelum main selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/struk\`
        Struk 1 ditutup
        Mencetak pesanan
        Sebelum main selesai
        Struk 2 ditutup
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Struk 1 ditutup seketika, bahkan sebelum Mencetak pesanan, sedangkan struk 2 bertahan sampai akhir `main`. Bedanya hanya satu huruf. `let _ =` tidak membuat variabel sama sekali. Garis bawah sendirian adalah pola yang berarti abaikan, sehingga nilainya tidak punya pemilik dan langsung dilepas di akhir pernyataan itu. `let _kedua =` membuat variabel sungguhan yang namanya kebetulan diawali garis bawah, hanya untuk membungkam warning, dan ia hidup sampai akhir scope seperti variabel lain.',
      ),
      p(
        'Untuk tipe yang `Drop`-nya melakukan sesuatu penting, seperti menutup struk atau melepas kunci, bedanya menentukan benar atau salahnya program. Bila sebuah nilai harus tetap hidup, beri ia nama, walaupun nama itu diawali garis bawah.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`type` `Kantong<{integer}>` `cannot be dereferenced`',
            'Tipe buatan sendiri belum mengimplementasikan `Deref`',
            'Tulis `impl Deref` dengan `type Target` dan method `deref`',
          ],
          [
            '`explicit use of destructor method`',
            'Method `drop` dipanggil langsung',
            'Pakai fungsi `drop(nilai)`, sesuai `help`',
          ],
          [
            'Pesan `Drop` muncul lebih awal dari dugaan',
            'Nilai diikat ke `let _ =`, yang tidak membuat variabel',
            'Beri nama, misalnya `let _struk =`',
          ],
        ],
      ),
      p(
        'Masalah ketiga tidak menghasilkan error atau warning apa pun. Satu-satunya cara melihatnya adalah memperhatikan kapan `Drop` dijalankan, karena itu pesan di dalam `drop` berguna saat belajar dan saat mencari bug seperti ini.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `let _ =` untuk nilai yang harus tetap hidup',
            'Di bahasa lain artinya hanya tidak dipakai',
            'Nilainya dilepas seketika, dan `Drop`-nya langsung berjalan',
          ],
          [
            'Memanggil `struk.drop()` untuk menutup lebih awal',
            'Method-nya ada di trait',
            'Ditolak `E0040`. Pakai `drop(struk)`',
          ],
          [
            'Mengira variabel dilepas sesuai urutan dibuat',
            'Urutan baca dari atas ke bawah',
            'Variabel dilepas terbalik, yang terakhir dibuat lebih dulu',
          ],
          [
            'Mengimplementasikan `Deref` untuk tipe apa saja supaya method isinya bisa dipanggil',
            'Terasa praktis',
            '`Deref` dimaksudkan untuk smart pointer. Pada tipe biasa ia membuat asal method membingungkan',
          ],
        ],
      ),
      p(
        'Kesalahan pertama yang paling licin, karena kodenya tetap ter-compile tanpa peringatan. Ingat bahwa `_` sendirian adalah pola, bukan nama.',
      ),
      callout(
        'info',
        'Berikutnya',
        '`Box` dan `Kantong` punya tepat satu pemilik. Sub-bab 1.3 membahas `Rc`, smart pointer yang membiarkan satu nilai dimiliki banyak bagian program sekaligus, dan baru dilepas saat pemilik terakhirnya selesai.',
      ),

      references(
        {
          label: 'Treating Smart Pointers Like Regular References',
          href: 'https://doc.rust-lang.org/stable/book/ch15-02-deref.html',
          source: 'The Rust Programming Language',
          note: 'Deref, MyBox, dan deref coercion',
        },
        {
          label: 'Running Code on Cleanup with the Drop Trait',
          href: 'https://doc.rust-lang.org/stable/book/ch15-03-drop.html',
          source: 'The Rust Programming Language',
          note: 'Drop, urutan pelepasan, E0040, dan fungsi drop',
        },
        {
          label: 'Trait Drop',
          href: 'https://doc.rust-lang.org/stable/std/ops/trait.Drop.html',
          source: 'Rust Standard Library',
          note: 'Urutan pelepasan field dan detail lain dari Drop',
        },
      ),
    ],
  ),
  written(
    'rc',
    'Rc, Banyak Pemilik',
    10,
    'Satu menu yang dipakai dua pesanan dan ditolak E0382 dengan Box, Rc untuk kepemilikan bersama dengan hitungan pemilik lewat clone milik Rc dan strong_count, kenapa isi Rc tidak bisa diubah dan ditolak E0594, kebiasaan menulis clone dengan nama Rc di depannya, serta kapan nilai di dalam Rc benar-benar dilepas.',
    [
      p(
        'Menu latte di kasir dipesan dua meja sekaligus. Kedua pesanan menunjuk menu yang sama, dengan nama dan harga yang sama. Menyalin menunya ke setiap pesanan boros, dan lebih buruk lagi, bila salinannya berbeda, mana yang benar? Yang dibutuhkan adalah dua pesanan yang sama-sama memiliki satu menu.',
      ),
      p(
        'Aturan ownership dari Rust Dasar berkata setiap nilai punya tepat satu pemilik. Rust Book menyebut ada keadaan saat satu nilai memang punya banyak pemilik, dan memberi perumpamaan televisi di ruang keluarga. Orang yang datang pertama menyalakannya, yang lain ikut menonton, dan televisi baru dimatikan saat orang terakhir pergi. `Rc` bekerja persis seperti itu.',
      ),

      terms(
        {
          term: '`Rc<T>`',
          meaning:
            'Singkatan dari reference counting, smart pointer yang membiarkan satu nilai di heap dimiliki banyak bagian program. Ia mencatat berapa pemilik yang masih ada, dan baru melepas nilainya saat hitungan itu menjadi nol. Rust Book menegaskan `Rc` hanya untuk program satu thread.',
        },
        {
          term: '`Rc::clone`',
          meaning:
            'Membuat pemilik baru untuk nilai yang sama dan menambah hitungannya satu. Ia tidak menyalin isinya, sehingga cepat walaupun isinya besar.',
        },
        {
          term: '`Rc::strong_count`',
          meaning:
            'Fungsi yang menyebut berapa pemilik sebuah `Rc` saat ini. Disebut strong karena ada jenis hitungan lain, weak, yang dibahas di sub-bab 1.5.',
        },
        {
          term: 'kepemilikan bersama (shared ownership)',
          meaning:
            'Keadaan saat satu nilai dimiliki beberapa bagian program sekaligus, dan tidak ada yang tahu saat compile bagian mana yang selesai paling akhir. Rust Book menyebut `Rc` dipakai tepat untuk keadaan itu.',
        },
      ),

      h2('1. Box hanya punya satu pemilik'),
      code(
        'text',
        `
        $ cargo new berbagi
            Creating binary (application) \`berbagi\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd berbagi
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p('Coba buat dua pesanan yang sama-sama memakai satu `Box<Menu>`.'),
      code(
        'rust',
        `
        struct Menu {
            nama: String,
            harga: u32,
        }

        struct Pesanan {
            menu: Box<Menu>,
            gelas: u32,
        }

        fn main() {
            let latte = Box::new(Menu {
                nama: String::from("Latte"),
                harga: 22_000,
            });
            let meja_satu = Pesanan {
                menu: latte,
                gelas: 2,
            };
            let meja_dua = Pesanan {
                menu: latte,
                gelas: 1,
            };
            println!(
                "{} {}",
                meja_satu.menu.nama,
                meja_satu.gelas * meja_satu.menu.harga
            );
            println!("{} {}", meja_dua.menu.nama, meja_dua.gelas);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling berbagi v0.1.0 (/home/dimas/belajar-rust/berbagi)
        error[E0382]: use of moved value: \`latte\`
          --> src/main.rs:21:15
           |
        12 |     let latte = Box::new(Menu {
           |         ----- move occurs because \`latte\` has type \`Box<Menu>\`, which does not implement the \`Copy\` trait
        ...
        17 |         menu: latte,
           |               ----- value moved here
        ...
        21 |         menu: latte,
           |               ^^^^^ value used here after move
           |
        note: if \`Menu\` implemented \`Clone\`, you could clone the value
          --> src/main.rs:1:1
           |
         1 | struct Menu {
           | ^^^^^^^^^^^ consider implementing \`Clone\` for this type
        ...
        17 |         menu: latte,
           |               ----- you could clone this value

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`berbagi\` (bin "berbagi") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0382` dari Rust Dasar. Pesanan meja satu mengambil alih `latte`, dan meja dua mencoba memakainya lagi. Baris `note` menyarankan `Clone`, yang akan memberi setiap meja salinannya sendiri. Itu bukan yang diinginkan. Pesanan bisa dibuat dan diselesaikan dalam urutan apa pun, jadi tidak ada satu pesanan yang pantas menjadi satu-satunya pemilik menu.',
      ),

      h2('2. Rc dan hitungan pemilik'),
      p(
        'Ganti `Box` dengan `Rc`. `Rc` tidak ada di prelude, jadi bawa dengan `use std::rc::Rc;`. Setiap pesanan mendapat pemiliknya sendiri lewat `Rc::clone`, dan `Rc::strong_count` memperlihatkan hitungannya.',
      ),
      code(
        'rust',
        `
        use std::rc::Rc;

        struct Menu {
            nama: String,
            harga: u32,
        }

        struct Pesanan {
            menu: Rc<Menu>,
            gelas: u32,
        }

        fn main() {
            let latte = Rc::new(Menu {
                nama: String::from("Latte"),
                harga: 22_000,
            });
            println!("Pemilik latte {}", Rc::strong_count(&latte));
            let meja_satu = Pesanan {
                menu: Rc::clone(&latte),
                gelas: 2,
            };
            println!("Pemilik latte {}", Rc::strong_count(&latte));
            {
                let meja_dua = Pesanan {
                    menu: Rc::clone(&latte),
                    gelas: 1,
                };
                println!("Pemilik latte {}", Rc::strong_count(&latte));
                println!("Meja dua {} gelas {}", meja_dua.gelas, meja_dua.menu.nama);
            }
            println!("Pemilik latte {}", Rc::strong_count(&latte));
            println!("Meja satu {}", meja_satu.gelas * meja_satu.menu.harga);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling berbagi v0.1.0 (/home/dimas/belajar-rust/berbagi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/berbagi\`
        Pemilik latte 1
        Pemilik latte 2
        Pemilik latte 3
        Meja dua 1 gelas Latte
        Pemilik latte 2
        Meja satu 44000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hitungannya bercerita. Satu sesudah menu dibuat, dua sesudah meja satu mendapat pemiliknya, tiga di dalam kurung kurawal sesudah meja dua. Saat meja dua keluar dari scope di kurung tutup, hitungannya kembali dua. Rust Book menjelaskan bahwa `Drop` milik `Rc` mengurangi hitungan satu setiap kali sebuah pemilik dilepas, dan nilainya baru dilepas saat hitungan menjadi nol.',
      ),
      p(
        'Kedua pesanan membaca nama dan harga lewat `meja_satu.menu.harga` seperti biasa, karena `Rc` mengimplementasikan `Deref` dari sub-bab 1.2. Bagi kode yang memakainya, `Rc<Menu>` terasa seperti `Menu`.',
      ),

      h2('3. Isi Rc hanya bisa dibaca'),
      p('Harga latte naik. Dimas mencoba mengubahnya lewat salah satu pemilik.'),
      code(
        'rust',
        `
        use std::rc::Rc;

        struct Menu {
            nama: String,
            harga: u32,
        }

        fn main() {
            let latte = Rc::new(Menu {
                nama: String::from("Latte"),
                harga: 22_000,
            });
            let untuk_meja = Rc::clone(&latte);
            untuk_meja.harga = 24_000;
            println!("{} {}", latte.nama, latte.harga);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling berbagi v0.1.0 (/home/dimas/belajar-rust/berbagi)
        error[E0594]: cannot assign to data in an \`Rc\`
          --> src/main.rs:14:5
           |
        14 |     untuk_meja.harga = 24_000;
           |     ^^^^^^^^^^^^^^^^^^^^^^^^^ cannot assign
           |
           = help: trait \`DerefMut\` is required to modify through a dereference, but it is not implemented for \`Rc<Menu>\`

        For more information about this error, try \`rustc --explain E0594\`.
        error: could not compile \`berbagi\` (bin "berbagi") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0594`, tidak bisa mengubah data di dalam `Rc`. Baris `help` menyebut alasannya secara teknis, mengubah lewat dereference butuh `DerefMut`, dan `Rc` tidak mengimplementasikannya. Rust Book menjelaskan alasan desainnya. `Rc` hanya membagikan reference immutable, karena bila banyak pemilik boleh mengubah sekaligus, aturan pinjam dari sub-bab 4.4 Rust Dasar dilanggar dan data bisa saling menimpa. Sub-bab 1.4 memperlihatkan cara mengubah isi yang dimiliki bersama dengan aman.',
      ),

      h2('Coba sendiri'),
      p(
        'Rust Book menyarankan menulis `Rc::clone(&menu)`, padahal `menu.clone()` juga bisa. Buktikan bahwa keduanya sama-sama hanya menambah hitungan, tanpa menyalin teks.',
      ),
      code(
        'rust',
        `
        use std::rc::Rc;

        fn main() {
            let menu = Rc::new(String::from("Latte"));
            let lewat_rc_clone = Rc::clone(&menu);
            let lewat_method = menu.clone();
            println!("Pemilik {}", Rc::strong_count(&menu));
            println!(
                "Teks yang sama di memori {}",
                Rc::ptr_eq(&lewat_rc_clone, &lewat_method)
            );
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling berbagi v0.1.0 (/home/dimas/belajar-rust/berbagi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/berbagi\`
        Pemilik 3
        Teks yang sama di memori true
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tiga pemilik, dan `Rc::ptr_eq` membuktikan kedua pemilik baru menunjuk teks yang sama di memori. Lalu kenapa Book menyarankan `Rc::clone`? Karena `clone` pada kebanyakan tipe membuat salinan lengkap yang bisa lambat, sedangkan `Rc::clone` hanya menambah hitungan. Menulisnya dengan bentuk berbeda membuat pembaca bisa membedakan keduanya sekilas saat mencari bagian kode yang lambat.',
      ),

      h2('Rangkuman'),
      ul(
        '`Box` hanya punya satu pemilik. Memakai satu `Box` di dua tempat ditolak `E0382`.',
        '`Rc` membiarkan banyak pemilik. `Rc::clone` menambah hitungan, dan setiap pemilik yang dilepas menguranginya.',
        'Nilai di dalam `Rc` baru dilepas saat `Rc::strong_count` menjadi nol, yaitu saat pemilik terakhir selesai.',
        'Isi `Rc` hanya bisa dibaca. Mengubahnya ditolak `E0594`, karena `Rc` tidak mengimplementasikan `DerefMut`.',
        'Tulis `Rc::clone(&x)` alih-alih `x.clone()` supaya mudah dibedakan dari salinan lengkap. `Rc` hanya untuk satu thread.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas ingin memastikan menu benar-benar dilepas dari memori saat tidak dipakai lagi. Ia memberi `Menu` implementasi `Drop` yang mencetak pesan, lalu melepas setiap pemilik satu per satu dengan `drop` dari sub-bab 1.2.',
      ),
      code(
        'rust',
        `
        use std::rc::Rc;

        struct Menu {
            nama: String,
        }

        impl Drop for Menu {
            fn drop(&mut self) {
                println!("Menu {} dilepas dari memori", self.nama);
            }
        }

        fn main() {
            let latte = Rc::new(Menu {
                nama: String::from("Latte"),
            });
            let meja_satu = Rc::clone(&latte);
            let meja_dua = Rc::clone(&latte);
            println!("Pemilik {}", Rc::strong_count(&latte));
            drop(latte);
            println!(
                "Sesudah drop latte, pemilik {}",
                Rc::strong_count(&meja_satu)
            );
            drop(meja_satu);
            println!(
                "Sesudah drop meja satu, pemilik {}",
                Rc::strong_count(&meja_dua)
            );
            drop(meja_dua);
            println!("Selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling berbagi v0.1.0 (/home/dimas/belajar-rust/berbagi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/berbagi\`
        Pemilik 3
        Sesudah drop latte, pemilik 2
        Sesudah drop meja satu, pemilik 1
        Menu Latte dilepas dari memori
        Selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Melepas `latte`, variabel yang membuat menu itu, tidak melepas menunya. Hitungan hanya turun menjadi dua, karena kedua meja masih memilikinya. Pesan dilepas dari memori baru muncul saat pemilik ketiga, `meja_dua`, dilepas. Tidak ada pemilik yang istimewa, termasuk yang pertama membuatnya.',
      ),
      p(
        'Inilah yang membuat `Rc` aman sekaligus perlu diwaspadai. Aman, karena menu tidak pernah hilang selagi masih ada yang memakainya. Perlu diwaspadai, karena satu pemilik yang lupa dilepas, misalnya tersimpan di sebuah `Vec` yang hidup sepanjang program, membuat nilainya tidak pernah dilepas. Sub-bab 1.5 memperlihatkan bentuk paling berbahaya dari masalah ini.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`use of moved value` pada `Box` yang dipakai dua kali',
            '`Box` hanya punya satu pemilik',
            'Pakai `Rc` bila nilainya memang dimiliki bersama',
          ],
          [
            '`cannot assign to data in an` `Rc`',
            'Isi `Rc` diubah lewat salah satu pemilik',
            'Pakai `Rc<RefCell<T>>`, dibahas di sub-bab 1.4',
          ],
          [
            '`cannot find type` `Rc` `in this scope`',
            '`Rc` tidak ada di prelude',
            '`use std::rc::Rc;`',
          ],
        ],
      ),
      p(
        'Baris `note` pada `E0382` sering menyarankan `Clone`. Untuk data yang memang harus menjadi satu, seperti menu yang dirujuk banyak pesanan, saran itu menghasilkan banyak salinan yang bisa berbeda satu sama lain. Pikirkan dulu siapa yang seharusnya memiliki data itu.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `Rc` untuk setiap nilai yang dipakai di dua tempat',
            'Lebih fleksibel',
            'Reference biasa cukup bila jelas siapa pemilik yang hidup paling lama',
          ],
          [
            'Mengira `Rc::clone` menyalin isinya',
            'Namanya clone',
            'Ia hanya menambah hitungan, isinya tetap satu',
          ],
          [
            'Mengira melepas variabel pertama melepas nilainya',
            'Ia yang membuat nilainya',
            'Nilainya baru dilepas saat pemilik terakhir selesai',
          ],
          [
            'Memakai `Rc` di program dengan beberapa thread',
            'Bekerja di program satu thread',
            'Rust Book menyebut `Rc` hanya untuk satu thread, dan Bab 2 membahas penggantinya, `Arc`',
          ],
        ],
      ),
      p(
        'Kesalahan pertama mengingatkan bahwa `Rc` punya biaya, yaitu hitungan yang diperbarui dan nilai yang hidup sampai pemilik terakhir. Bila satu bagian program jelas hidup paling lama, biarkan ia menjadi pemilik dan bagian lain meminjam dengan reference.',
      ),
      callout(
        'info',
        'Berikutnya',
        '`Rc` membagikan nilai untuk dibaca. Untuk stok biji kopi yang dipakai banyak pesanan dan harus berkurang setiap kali, dibutuhkan cara mengubah isi yang dimiliki bersama. Sub-bab 1.4 membahas `RefCell`.',
      ),

      references(
        {
          label: 'Rc<T>, the Reference Counted Smart Pointer',
          href: 'https://doc.rust-lang.org/stable/book/ch15-04-rc.html',
          source: 'The Rust Programming Language',
          note: 'Kepemilikan bersama, clone milik Rc, strong_count, dan batas satu thread',
        },
        {
          label: 'Struct Rc',
          href: 'https://doc.rust-lang.org/stable/std/rc/struct.Rc.html',
          source: 'Rust Standard Library',
          note: 'Dokumentasi lengkap Rc, termasuk ptr_eq',
        },
      ),
    ],
  ),
  written(
    'refcell',
    'RefCell dan Interior Mutability',
    13,
    'Interior mutability, yaitu mengubah isi lewat reference immutable dengan aturan pinjam yang diperiksa saat program berjalan, mock object di test yang ditolak E0596 sampai memakai RefCell dengan borrow dan borrow_mut, stok bersama dengan Rc yang membungkus RefCell, dan panic RefCell already borrowed saat dua pinjaman bertabrakan.',
    [
      p(
        'Kopi Pagi ingin pengingat stok. Setiap kali stok biji kopi dicek, bila tinggal sedikit, pengingat mengirim pesan, entah lewat layar kasir atau aplikasi chat. Dimas menulis pengingatnya sebagai library dengan trait `Pengirim`, supaya cara mengirimnya bisa diganti. Lalu ia ingin mengujinya dengan test dari Bab 5 Rust Menengah, tanpa benar-benar mengirim pesan.',
      ),
      p(
        'Di situlah ia menabrak aturan yang sudah lama dikenalnya. Method `kirim` di trait menerima `&self`, pinjaman immutable, tetapi pengirim palsu di test perlu mencatat setiap pesan yang dikirim kepadanya. Mengubah sesuatu lewat pinjaman immutable dilarang compiler. Rust Book menyebut jalan keluarnya interior mutability, dan `RefCell` adalah alatnya.',
      ),

      terms(
        {
          term: 'interior mutability',
          meaning:
            'Pola yang membiarkan isi sebuah nilai diubah walaupun yang dipegang hanya reference immutable. Rust Book menjelaskan bahwa di baliknya ada kode `unsafe` yang dibungkus API yang aman, sehingga dari luar nilainya tetap terlihat immutable.',
        },
        {
          term: '`RefCell<T>`',
          meaning:
            'Smart pointer yang memeriksa aturan pinjam saat program berjalan, bukan saat compile. Aturannya sama, banyak pinjaman baca atau satu pinjaman ubah, tetapi pelanggaran berakhir sebagai panic, bukan error compile. Seperti `Rc`, ia hanya untuk satu thread.',
        },
        {
          term: '`borrow` dan `borrow_mut`',
          meaning:
            'Dua method `RefCell` untuk meminjam isinya. `borrow` memberi pinjaman baca, `borrow_mut` memberi pinjaman ubah. `RefCell` mencatat berapa pinjaman yang sedang aktif, dan pinjaman selesai saat nilai yang dikembalikannya keluar dari scope.',
        },
        {
          term: 'mock object',
          meaning:
            'Pengganti palsu yang dipakai di test untuk mencatat apa yang terjadi, lalu diperiksa assertion. Rust Book menyebut Rust tidak punya fitur mock object bawaan, tetapi struct biasa bisa melakukan tugas yang sama.',
        },
        {
          term: '`Rc<RefCell<T>>`',
          meaning:
            'Gabungan yang sering dipakai. `Rc` membiarkan banyak pemilik, `RefCell` membiarkan isinya diubah. Hasilnya nilai yang dimiliki bersama dan bisa diubah oleh setiap pemiliknya.',
        },
      ),

      h2('1. Aturan pinjam, kapan diperiksa'),
      p(
        'Aturan pinjam dari sub-bab 4.4 Rust Dasar tidak berubah. Yang berubah hanya kapan ia diperiksa.',
      ),
      table(
        ['Hal', 'Reference dan Box', 'RefCell'],
        [
          ['Aturan', 'Banyak pinjaman baca atau satu pinjaman ubah', 'Sama'],
          ['Diperiksa saat', 'Compile', 'Program berjalan'],
          ['Bila dilanggar', 'Error compile', 'Panic'],
          ['Biaya', 'Tidak ada saat berjalan', 'Sedikit, untuk mencatat pinjaman'],
        ],
      ),
      p(
        'Rust Book menjelaskan kenapa `RefCell` tetap dibutuhkan. Pemeriksaan saat compile sengaja berhati-hati. Ada program yang sebenarnya mematuhi aturan pinjam tetapi tidak bisa dibuktikan compiler, dan untuk program seperti itu, `RefCell` memindahkan pemeriksaannya ke saat berjalan.',
      ),

      h2('2. Pengirim palsu yang tidak bisa mencatat'),
      code(
        'text',
        `
        $ cargo new stok
            Creating binary (application) \`stok\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd stok
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Library di `src/lib.rs` berisi trait `Pengirim` dan `PengingatStok`, yang meminjam sebuah pengirim dengan lifetime dari sub-bab 4.5 Rust Menengah. Method `cek` mengirim pesan bila stok habis atau di bawah batas. Test memakai `PengirimPalsu` yang mencatat setiap pesan ke `Vec`.',
      ),
      code(
        'rust',
        `
        pub trait Pengirim {
            fn kirim(&self, pesan: &str);
        }

        pub struct PengingatStok<'a, T: Pengirim> {
            pengirim: &'a T,
            batas: u32,
        }

        impl<'a, T: Pengirim> PengingatStok<'a, T> {
            pub fn baru(pengirim: &'a T, batas: u32) -> PengingatStok<'a, T> {
                PengingatStok { pengirim, batas }
            }

            pub fn cek(&self, sisa: u32) {
                if sisa == 0 {
                    self.pengirim.kirim("Stok habis");
                } else if sisa < self.batas {
                    self.pengirim.kirim("Stok tinggal sedikit");
                }
            }
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            struct PengirimPalsu {
                terkirim: Vec<String>,
            }

            impl PengirimPalsu {
                fn baru() -> PengirimPalsu {
                    PengirimPalsu { terkirim: vec![] }
                }
            }

            impl Pengirim for PengirimPalsu {
                fn kirim(&self, pesan: &str) {
                    self.terkirim.push(String::from(pesan));
                }
            }

            #[test]
            fn stok_tinggal_sedikit() {
                let pengirim = PengirimPalsu::baru();
                let pengingat = PengingatStok::baru(&pengirim, 5);
                pengingat.cek(3);
                assert_eq!(pengirim.terkirim.len(), 1);
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
        error[E0596]: cannot borrow \`self.terkirim\` as mutable, as it is behind a \`&\` reference
          --> src/lib.rs:40:13
           |
        40 |             self.terkirim.push(String::from(pesan));
           |             ^^^^^^^^^^^^^ \`self\` is a \`&\` reference, so it cannot be borrowed as mutable
           |
        help: consider changing this to be a mutable reference in the \`impl\` method and the \`trait\` definition
           |
         2 ~     fn kirim(&mut self, pesan: &str);
         3 | }
        ...
        38 |     impl Pengirim for PengirimPalsu {
        39 ~         fn kirim(&mut self, pesan: &str) {
           |

        For more information about this error, try \`rustc --explain E0596\`.
        error: could not compile \`stok\` (lib test) due to 1 previous error
        warning: build failed, waiting for other jobs to finish...
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0596`, tidak bisa meminjam `self.terkirim` sebagai mutable karena `self` hanya `&`. Baris `help` menyarankan mengubah trait dan implementasinya menjadi `&mut self`. Rust Book menolak saran itu untuk keadaan ini. Signature trait adalah janji kepada semua pengirim sungguhan, dan mengubahnya hanya demi test berarti merusak desain library supaya test bisa ditulis.',
      ),

      h2('3. RefCell di dalam pengirim palsu'),
      p(
        'Bungkus `Vec` dengan `RefCell`. Trait tetap memakai `&self`, dan di dalam `kirim`, `borrow_mut` meminjam isinya untuk diubah. Assertion membaca isinya dengan `borrow`.',
      ),
      code(
        'rust',
        `
        pub trait Pengirim {
            fn kirim(&self, pesan: &str);
        }

        pub struct PengingatStok<'a, T: Pengirim> {
            pengirim: &'a T,
            batas: u32,
        }

        impl<'a, T: Pengirim> PengingatStok<'a, T> {
            pub fn baru(pengirim: &'a T, batas: u32) -> PengingatStok<'a, T> {
                PengingatStok { pengirim, batas }
            }

            pub fn cek(&self, sisa: u32) {
                if sisa == 0 {
                    self.pengirim.kirim("Stok habis");
                } else if sisa < self.batas {
                    self.pengirim.kirim("Stok tinggal sedikit");
                }
            }
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            use std::cell::RefCell;

            struct PengirimPalsu {
                terkirim: RefCell<Vec<String>>,
            }

            impl PengirimPalsu {
                fn baru() -> PengirimPalsu {
                    PengirimPalsu {
                        terkirim: RefCell::new(vec![]),
                    }
                }
            }

            impl Pengirim for PengirimPalsu {
                fn kirim(&self, pesan: &str) {
                    self.terkirim.borrow_mut().push(String::from(pesan));
                }
            }

            #[test]
            fn stok_tinggal_sedikit() {
                let pengirim = PengirimPalsu::baru();
                let pengingat = PengingatStok::baru(&pengirim, 5);
                pengingat.cek(3);
                assert_eq!(pengirim.terkirim.borrow().len(), 1);
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running unittests src/lib.rs (target/debug/build/stok/846f592c59941c90/out/stok-846f592c59941c90)

        running 1 test
        test tests::stok_tinggal_sedikit ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

             Running unittests src/main.rs (target/debug/build/stok/327f3572cd51805c/out/stok-327f3572cd51805c)

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests stok

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hijau, tanpa mengubah satu baris pun di luar module `tests`. `RefCell::new(vec![])` membungkus vector kosong. `self.terkirim.borrow_mut()` mengembalikan nilai yang bertindak seperti `&mut Vec<String>`, sehingga `push` bisa dipanggil. Pinjaman itu selesai di akhir baris, saat nilai pinjamannya dilepas. Rust Book menyebut `RefCell` mencatat berapa pinjaman aktif dan menambah serta mengurangi catatannya setiap kali pinjaman dibuat dan selesai.',
      ),

      h2('4. Stok bersama dengan Rc dan RefCell'),
      p(
        'Sub-bab 1.3 berakhir dengan pertanyaan, bagaimana mengubah nilai yang dimiliki bersama? Stok biji kopi dipakai pesanan latte dan americano, dan keduanya harus mengurangi stok yang sama. Gabungkan `Rc` dan `RefCell`.',
      ),
      code(
        'rust',
        `
        use std::cell::RefCell;
        use std::rc::Rc;

        struct Pesanan {
            menu: String,
            stok: Rc<RefCell<u32>>,
        }

        impl Pesanan {
            fn ambil(&self, gelas: u32) {
                *self.stok.borrow_mut() -= gelas;
                println!(
                    "{} {} gelas, sisa biji {}",
                    self.menu,
                    gelas,
                    self.stok.borrow()
                );
            }
        }

        fn main() {
            let biji_kopi = Rc::new(RefCell::new(10));
            let latte = Pesanan {
                menu: String::from("Latte"),
                stok: Rc::clone(&biji_kopi),
            };
            let americano = Pesanan {
                menu: String::from("Americano"),
                stok: Rc::clone(&biji_kopi),
            };
            latte.ambil(2);
            americano.ambil(3);
            println!("Stok bersama {}", biji_kopi.borrow());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/stok\`
        Latte 2 gelas, sisa biji 8
        Americano 3 gelas, sisa biji 5
        Stok bersama 5
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kedua pesanan memiliki `Rc` ke `RefCell` yang sama. `*self.stok.borrow_mut() -= gelas` meminjam isinya untuk diubah, lalu tanda bintang mengikuti pinjaman itu ke angkanya, dan pengurangan berlaku untuk semua pemilik. Stok bersama di akhir 5, sepuluh dikurangi dua lalu tiga. Method `ambil` hanya menerima `&self`, tetapi tetap mengubah stok, itulah interior mutability.',
      ),

      h2('Coba sendiri'),
      p(
        'Compiler tidak lagi menjaga aturan pinjam untuk isi `RefCell`, jadi siapa yang menjaganya? Ubah `kirim` sehingga meminjam mutable dua kali bersamaan, lalu jalankan test-nya.',
      ),
      code(
        'rust',
        `
        pub trait Pengirim {
            fn kirim(&self, pesan: &str);
        }

        pub struct PengingatStok<'a, T: Pengirim> {
            pengirim: &'a T,
            batas: u32,
        }

        impl<'a, T: Pengirim> PengingatStok<'a, T> {
            pub fn baru(pengirim: &'a T, batas: u32) -> PengingatStok<'a, T> {
                PengingatStok { pengirim, batas }
            }

            pub fn cek(&self, sisa: u32) {
                if sisa == 0 {
                    self.pengirim.kirim("Stok habis");
                } else if sisa < self.batas {
                    self.pengirim.kirim("Stok tinggal sedikit");
                }
            }
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            use std::cell::RefCell;

            struct PengirimPalsu {
                terkirim: RefCell<Vec<String>>,
            }

            impl PengirimPalsu {
                fn baru() -> PengirimPalsu {
                    PengirimPalsu {
                        terkirim: RefCell::new(vec![]),
                    }
                }
            }

            impl Pengirim for PengirimPalsu {
                fn kirim(&self, pesan: &str) {
                    let mut pertama = self.terkirim.borrow_mut();
                    let mut kedua = self.terkirim.borrow_mut();
                    pertama.push(String::from(pesan));
                    kedua.push(String::from(pesan));
                }
            }

            #[test]
            fn stok_tinggal_sedikit() {
                let pengirim = PengirimPalsu::baru();
                let pengingat = PengingatStok::baru(&pengirim, 5);
                pengingat.cek(3);
                assert_eq!(pengirim.terkirim.borrow().len(), 1);
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running unittests src/lib.rs (target/debug/build/stok/846f592c59941c90/out/stok-846f592c59941c90)

        running 1 test
        test tests::stok_tinggal_sedikit ... FAILED

        failures:

        ---- tests::stok_tinggal_sedikit stdout ----

        thread 'tests::stok_tinggal_sedikit' (867) panicked at src/lib.rs:45:43:
        RefCell already borrowed
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace


        failures:
            tests::stok_tinggal_sedikit

        test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compile berhasil, karena `RefCell` sengaja tidak diperiksa compiler, tetapi test panic dengan RefCell already borrowed di baris `borrow_mut` kedua. Pinjaman ubah pertama masih hidup di variabel `pertama` saat yang kedua diminta, dan `RefCell` menolaknya saat berjalan. Aturannya tetap dijaga, hanya saja pelanggarannya baru ketahuan saat kode itu dijalankan, sehingga test menjadi lebih penting.',
      ),

      h2('Rangkuman'),
      ul(
        'Interior mutability membiarkan isi diubah lewat reference immutable, dengan aturan pinjam yang diperiksa saat berjalan.',
        '`RefCell::new` membungkus nilai. `borrow` meminjam untuk dibaca, `borrow_mut` untuk diubah, dan pinjaman selesai saat nilainya keluar dari scope.',
        'Pelanggaran aturan pinjam pada `RefCell` tidak ditolak compiler, tetapi menjadi panic RefCell already borrowed.',
        '`Rc<RefCell<T>>` memberi nilai yang dimiliki bersama dan bisa diubah setiap pemiliknya.',
        '`RefCell`, seperti `Rc`, hanya untuk satu thread. Mock object di test adalah pemakaian yang paling umum.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Catatan pesanan disimpan di `RefCell<Vec<String>>`. Dimas menulis perulangan yang membaca setiap catatan, dan bila ada pesanan tanpa gula, menambahkan catatan untuk barista lewat fungsi pembantu.',
      ),
      code(
        'rust',
        `
        use std::cell::RefCell;

        fn tambah_catatan(catatan: &RefCell<Vec<String>>, isi: &str) {
            catatan.borrow_mut().push(String::from(isi));
        }

        fn main() {
            let catatan = RefCell::new(vec![String::from("Latte tanpa gula")]);
            for baris in catatan.borrow().iter() {
                if baris.contains("tanpa gula") {
                    tambah_catatan(&catatan, "Ingatkan barista soal gula");
                }
            }
            println!("{:?}", catatan.borrow());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running \`target/debug/stok\`

        thread 'main' (868) panicked at src/main.rs:4:13:
        RefCell already borrowed
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Panic di dalam `tambah_catatan`, baris `borrow_mut`. Pinjaman baca dari `catatan.borrow()` di kepala `for` hidup sepanjang perulangan, dan `tambah_catatan` meminta pinjaman ubah di tengahnya. Dengan `Vec` biasa, compiler akan menolak kode ini dengan `E0502` dari Rust Dasar. Dengan `RefCell`, kode yang sama lolos compile dan baru gagal saat ada pesanan tanpa gula, kemungkinan besar di depan pelanggan.',
      ),
      p(
        'Perbaikannya memisahkan kedua pinjaman. Baca dulu sampai selesai dan simpan kesimpulannya, lalu ubah sesudah pinjaman baca berakhir. Method iterator `any` menjawab pertanyaan itu dalam satu langkah, ia mengembalikan `true` bila ada satu saja elemen yang membuat closure-nya `true`.',
      ),
      code(
        'rust',
        `
        use std::cell::RefCell;

        fn tambah_catatan(catatan: &RefCell<Vec<String>>, isi: &str) {
            catatan.borrow_mut().push(String::from(isi));
        }

        fn main() {
            let catatan = RefCell::new(vec![String::from("Latte tanpa gula")]);
            let perlu_diingatkan = catatan
                .borrow()
                .iter()
                .any(|baris| baris.contains("tanpa gula"));
            if perlu_diingatkan {
                tambah_catatan(&catatan, "Ingatkan barista soal gula");
            }
            println!("{:?}", catatan.borrow());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling stok v0.1.0 (/home/dimas/belajar-rust/stok)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/stok\`
        ["Latte tanpa gula", "Ingatkan barista soal gula"]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pinjaman baca selesai di akhir pernyataan `let perlu_diingatkan`, jadi `borrow_mut` sesudahnya aman. Aturan praktisnya, buat setiap pinjaman `RefCell` sesingkat mungkin, dan jangan memanggil fungsi yang mungkin meminjam lagi selagi sebuah pinjaman masih hidup.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`cannot borrow` `self.terkirim` `as mutable, as it is behind a` `&` `reference`',
            'Isi diubah lewat `&self`',
            'Bungkus field-nya dengan `RefCell`, atau pakai `&mut self` bila signature memang boleh berubah',
          ],
          [
            '`RefCell already borrowed`',
            'Pinjaman ubah diminta selagi pinjaman lain masih hidup',
            'Persingkat pinjaman, selesaikan baca sebelum mengubah',
          ],
        ],
      ),
      p(
        'Panic kedua selalu menyebut baris pinjaman yang ditolak, bukan baris pinjaman yang masih hidup. Untuk menemukan penyebabnya, cari `borrow` atau `borrow_mut` lain pada `RefCell` yang sama yang hasilnya masih tersimpan di variabel atau masih dipakai perulangan.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `RefCell` untuk setiap error pinjam dari compiler',
            'Error-nya hilang',
            'Error compile berubah menjadi panic yang muncul belakangan',
          ],
          [
            'Menyimpan hasil `borrow_mut` di variabel lalu memanggil fungsi lain',
            'Variabelnya terasa praktis',
            'Pinjaman hidup sampai akhir scope dan bisa bertabrakan dengan pinjaman di fungsi itu',
          ],
          [
            'Mengubah signature trait menjadi `&mut self` hanya demi test',
            'Saran `help` dari compiler',
            'Semua implementasi sungguhan ikut berubah. Mock dengan `RefCell` lebih tepat',
          ],
          [
            'Memakai `RefCell` di program dengan beberapa thread',
            'Bekerja di satu thread',
            'Ditolak compiler. Bab 2 membahas `Mutex` sebagai penggantinya',
          ],
        ],
      ),
      p(
        'Kesalahan pertama yang paling mahal. `RefCell` bukan jalan pintas untuk melewati borrow checker, melainkan alat untuk keadaan yang memang tidak bisa dibuktikan compiler. Bila kodenya bisa disusun ulang supaya compiler menerima, susun ulang saja.',
      ),
      callout(
        'info',
        'Berikutnya',
        '`Rc<RefCell<T>>` membiarkan nilai saling menunjuk. Bila dua nilai saling memiliki, hitungan pemiliknya tidak pernah menjadi nol. Sub-bab 1.5 membahas masalah itu dan `Weak` sebagai penyelesaiannya.',
      ),

      references(
        {
          label: 'RefCell<T> and the Interior Mutability Pattern',
          href: 'https://doc.rust-lang.org/stable/book/ch15-05-interior-mutability.html',
          source: 'The Rust Programming Language',
          note: 'Interior mutability, mock object, borrow dan borrow_mut, serta Rc dengan RefCell',
        },
        {
          label: 'Struct RefCell',
          href: 'https://doc.rust-lang.org/stable/std/cell/struct.RefCell.html',
          source: 'Rust Standard Library',
          note: 'Dokumentasi lengkap RefCell',
        },
      ),
    ],
  ),
  written(
    'reference-cycle-dan-weak',
    'Reference Cycle dan Weak',
    10,
    'Dua meja yang saling memiliki lewat Rc dan RefCell sehingga hitungan pemiliknya tidak pernah nol dan Drop tidak pernah berjalan, memory leak yang menurut Rust Book tetap memory safe, Weak dari downgrade yang tidak ikut memiliki, upgrade yang mengembalikan Option, serta pohon kategori menu dengan anak yang dimiliki dan induk yang hanya dirujuk.',
    [
      p(
        'Kopi Pagi punya fitur gabung meja. Rombongan besar duduk di meja 3 dan 4, dan setiap meja perlu tahu meja mana pasangannya, supaya pesanan dari keduanya masuk satu struk. Dengan alat dari sub-bab 1.3 dan 1.4, Dimas membuat setiap meja memegang `Rc` ke pasangannya di dalam `RefCell`, supaya pasangan bisa diisi sesudah kedua meja dibuat.',
      ),
      p(
        'Programnya berjalan tanpa error dan tanpa panic. Tetapi kedua meja tidak pernah dilepas dari memori. Rust Book menyebut keadaan ini reference cycle, dan menjelaskan bahwa jaminan keamanan memori Rust membuatnya sulit terjadi, tetapi tidak mustahil. Sub-bab ini memperlihatkan cara melihatnya dan cara mencegahnya dengan `Weak`.',
      ),

      terms(
        {
          term: 'reference cycle',
          meaning:
            'Keadaan saat dua nilai atau lebih saling memiliki lewat `Rc`, membentuk lingkaran. Setiap nilai menahan hitungan pemilik nilai lain, sehingga tidak ada yang hitungannya pernah menjadi nol.',
        },
        {
          term: 'memory leak',
          meaning:
            'Memori yang tidak pernah dilepas sampai program selesai. Rust Book menegaskan bahwa mencegah memory leak sepenuhnya bukan salah satu jaminan Rust, sehingga memory leak di Rust tergolong memory safe. Ia tidak merusak data, tetapi memori terus terpakai.',
        },
        {
          term: '`Weak<T>`',
          meaning:
            'Rujukan ke nilai di dalam `Rc` yang tidak ikut memiliki. Dibuat dengan `Rc::downgrade`, ia menambah hitungan weak, bukan strong, dan nilainya tetap dilepas saat hitungan strong menjadi nol walaupun masih ada `Weak` yang menunjuknya.',
        },
        {
          term: '`upgrade`',
          meaning:
            'Method `Weak` untuk memakai nilainya. Hasilnya `Option<Rc<T>>`, berisi `Some` bila nilainya masih ada dan `None` bila sudah dilepas. Rust Book menjelaskan bahwa karena hasilnya `Option`, Rust memaksa kedua kemungkinan ditangani.',
        },
        {
          term: 'strong count dan weak count',
          meaning:
            '`Rc::strong_count` menghitung pemilik, yang menentukan kapan nilai dilepas. `Rc::weak_count` menghitung rujukan `Weak`, yang tidak menahan nilai tetap hidup.',
        },
      ),

      h2('1. Dua meja yang saling memiliki'),
      code(
        'text',
        `
        $ cargo new meja
            Creating binary (application) \`meja\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd meja
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Setiap `Meja` punya field `gabung` bertipe `RefCell<Option<Rc<Meja>>>`, kosong saat dibuat dan diisi sesudahnya. `Drop` mencetak pesan supaya terlihat kapan meja dilepas.',
      ),
      code(
        'rust',
        `
        use std::cell::RefCell;
        use std::rc::Rc;

        struct Meja {
            nomor: u32,
            gabung: RefCell<Option<Rc<Meja>>>,
        }

        impl Drop for Meja {
            fn drop(&mut self) {
                println!("Meja {} dilepas", self.nomor);
            }
        }

        fn main() {
            let tiga = Rc::new(Meja {
                nomor: 3,
                gabung: RefCell::new(None),
            });
            let empat = Rc::new(Meja {
                nomor: 4,
                gabung: RefCell::new(None),
            });
            *tiga.gabung.borrow_mut() = Some(Rc::clone(&empat));
            *empat.gabung.borrow_mut() = Some(Rc::clone(&tiga));
            println!("Pemilik meja 3 {}", Rc::strong_count(&tiga));
            println!("Pemilik meja 4 {}", Rc::strong_count(&empat));
            println!("Main selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling meja v0.1.0 (/home/dimas/belajar-rust/meja)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/meja\`
        Pemilik meja 3 2
        Pemilik meja 4 2
        Main selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Main selesai tercetak, tetapi tidak ada satu pun pesan dilepas. Lihat hitungannya. Meja 3 dimiliki dua, variabel `tiga` dan field `gabung` milik meja 4. Di akhir `main`, variabel `tiga` dilepas dan hitungan meja 3 turun menjadi satu. Satu pemilik yang tersisa adalah meja 4, yang juga masih punya satu pemilik, yaitu meja 3. Keduanya saling menunggu yang lain dilepas lebih dulu, dan itu tidak pernah terjadi.',
      ),
      p(
        'Di program kecil ini memorinya kembali saat program selesai. Di kasir yang berjalan seharian, setiap gabung meja meninggalkan dua meja yang tidak pernah dilepas, dan memori yang terpakai terus naik. Rust Book menyebut compiler tidak bisa menangkap kesalahan ini. Mencegahnya adalah tanggung jawab penulis program, dengan memastikan setiap hubungan jelas mana yang memiliki dan mana yang hanya merujuk.',
      ),

      h2('2. Weak, merujuk tanpa memiliki'),
      p(
        '`Rc::downgrade` membuat `Weak` dari sebuah `Rc`. `Weak` tidak menahan nilainya, jadi sebelum dipakai ia harus dicek dengan `upgrade`.',
      ),
      code(
        'rust',
        `
        use std::rc::{Rc, Weak};

        fn main() {
            let latte = Rc::new(String::from("Latte"));
            let lirik: Weak<String> = Rc::downgrade(&latte);
            println!(
                "strong {} weak {}",
                Rc::strong_count(&latte),
                Rc::weak_count(&latte)
            );
            println!("{:?}", lirik.upgrade());
            drop(latte);
            println!("{:?}", lirik.upgrade());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling meja v0.1.0 (/home/dimas/belajar-rust/meja)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/meja\`
        strong 1 weak 1
        Some("Latte")
        None
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Sesudah `downgrade`, hitungan strong tetap satu dan weak menjadi satu. Selagi `latte` hidup, `upgrade` memberi `Some` berisi `Rc` baru ke teks itu. Sesudah `latte` dilepas, hitungan strong menjadi nol dan teksnya dilepas, walaupun `lirik` masih ada. `upgrade` kini memberi `None`. `Weak` tidak pernah menunjuk memori yang sudah dilepas, ia hanya jujur bahwa nilainya sudah tidak ada.',
      ),

      h2('3. Pohon kategori menu'),
      p(
        'Hubungan induk dan anak adalah tempat `Weak` paling sering dipakai. Kategori Kopi punya anak Espresso. Induk memiliki anak-anaknya, karena anak tidak ada artinya tanpa induk. Anak hanya perlu tahu induknya, tanpa memilikinya. Rust Book membangun pohon yang sama dengan node angka.',
      ),
      code(
        'rust',
        `
        use std::cell::RefCell;
        use std::rc::{Rc, Weak};

        struct Kategori {
            nama: String,
            induk: RefCell<Weak<Kategori>>,
            anak: RefCell<Vec<Rc<Kategori>>>,
        }

        fn main() {
            let espresso = Rc::new(Kategori {
                nama: String::from("Espresso"),
                induk: RefCell::new(Weak::new()),
                anak: RefCell::new(vec![]),
            });
            println!(
                "Induk espresso {:?}",
                espresso.induk.borrow().upgrade().map(|k| k.nama.clone())
            );

            let kopi = Rc::new(Kategori {
                nama: String::from("Kopi"),
                induk: RefCell::new(Weak::new()),
                anak: RefCell::new(vec![Rc::clone(&espresso)]),
            });
            *espresso.induk.borrow_mut() = Rc::downgrade(&kopi);

            println!(
                "Induk espresso {:?}",
                espresso.induk.borrow().upgrade().map(|k| k.nama.clone())
            );
            println!("Anak kopi {}", kopi.anak.borrow().len());
            println!(
                "kopi strong {} weak {}",
                Rc::strong_count(&kopi),
                Rc::weak_count(&kopi)
            );
            println!(
                "espresso strong {} weak {}",
                Rc::strong_count(&espresso),
                Rc::weak_count(&espresso)
            );
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling meja v0.1.0 (/home/dimas/belajar-rust/meja)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/meja\`
        Induk espresso None
        Induk espresso Some("Kopi")
        Anak kopi 1
        kopi strong 1 weak 1
        espresso strong 2 weak 0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Field `anak` bertipe `RefCell<Vec<Rc<Kategori>>>`, kepemilikan sungguhan. Field `induk` bertipe `RefCell<Weak<Kategori>>`, rujukan saja. Sebelum Kopi dibuat, induk Espresso adalah `Weak::new()`, yang `upgrade`-nya selalu `None`. Sesudah diisi dengan `Rc::downgrade(&kopi)`, induknya Kopi.',
      ),
      p(
        'Hitungannya membuktikan tidak ada lingkaran. Kopi punya satu strong, variabelnya sendiri, dan satu weak, dari Espresso. Espresso punya dua strong, variabelnya dan vector `anak` milik Kopi. Saat `main` selesai, Kopi dilepas lebih dulu karena hanya punya satu pemilik, dan saat Kopi dilepas, vector anaknya ikut melepas satu pemilik Espresso.',
      ),

      h2('Coba sendiri'),
      p(
        'Apa yang terjadi pada anak bila induknya dilepas lebih dulu? Taruh Kopi di dalam scope sendiri, lalu periksa induk Espresso sesudah scope itu selesai.',
      ),
      code(
        'rust',
        `
        use std::cell::RefCell;
        use std::rc::{Rc, Weak};

        struct Kategori {
            nama: String,
            induk: RefCell<Weak<Kategori>>,
            anak: RefCell<Vec<Rc<Kategori>>>,
        }

        fn main() {
            let espresso = Rc::new(Kategori {
                nama: String::from("Espresso"),
                induk: RefCell::new(Weak::new()),
                anak: RefCell::new(vec![]),
            });
            {
                let kopi = Rc::new(Kategori {
                    nama: String::from("Kopi"),
                    induk: RefCell::new(Weak::new()),
                    anak: RefCell::new(vec![Rc::clone(&espresso)]),
                });
                *espresso.induk.borrow_mut() = Rc::downgrade(&kopi);
                let induk = espresso.induk.borrow().upgrade();
                println!("Di dalam scope, induk {:?}", induk.map(|k| k.nama.clone()));
                println!("Anak kopi {}", kopi.anak.borrow().len());
            }
            let induk = espresso.induk.borrow().upgrade();
            println!("Sesudah scope, induk {:?}", induk.map(|k| k.nama.clone()));
            println!(
                "{} tetap ada, strong {}",
                espresso.nama,
                Rc::strong_count(&espresso)
            );
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling meja v0.1.0 (/home/dimas/belajar-rust/meja)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/meja\`
        Di dalam scope, induk Some("Kopi")
        Anak kopi 1
        Sesudah scope, induk None
        Espresso tetap ada, strong 1
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di dalam scope, induknya Kopi. Sesudah scope selesai, Kopi dilepas karena satu-satunya pemiliknya, variabel `kopi`, keluar dari scope, dan `upgrade` memberi `None`. Espresso sendiri tetap ada dengan satu pemilik, variabel `espresso`. Rujukan ke induk tidak menahan induk tetap hidup, persis seperti yang diinginkan.',
      ),

      h2('Rangkuman'),
      ul(
        'Dua nilai yang saling memiliki lewat `Rc` membentuk reference cycle. Hitungan strong-nya tidak pernah nol, dan `Drop` tidak pernah berjalan.',
        'Memory leak tidak dicegah compiler, dan menurut Rust Book tetap tergolong memory safe. Pencegahannya tanggung jawab penulis program.',
        '`Rc::downgrade` membuat `Weak` yang menambah weak count tanpa menambah strong count, sehingga tidak menahan nilainya.',
        '`upgrade` mengembalikan `Option<Rc<T>>`, `None` bila nilainya sudah dilepas.',
        'Untuk induk dan anak, induk memiliki anak dengan `Rc`, dan anak merujuk induk dengan `Weak`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Fitur gabung meja dari bagian 1 dipakai seharian di kasir. Pasangan meja tidak perlu dimiliki, karena setiap meja sudah dimiliki daftar meja kasir. Pasangan cukup dirujuk. Ganti `Rc` di field `gabung` dengan `Weak`.',
      ),
      code(
        'rust',
        `
        use std::cell::RefCell;
        use std::rc::{Rc, Weak};

        struct Meja {
            nomor: u32,
            gabung: RefCell<Weak<Meja>>,
        }

        impl Drop for Meja {
            fn drop(&mut self) {
                println!("Meja {} dilepas", self.nomor);
            }
        }

        fn main() {
            let tiga = Rc::new(Meja {
                nomor: 3,
                gabung: RefCell::new(Weak::new()),
            });
            let empat = Rc::new(Meja {
                nomor: 4,
                gabung: RefCell::new(Weak::new()),
            });
            *tiga.gabung.borrow_mut() = Rc::downgrade(&empat);
            *empat.gabung.borrow_mut() = Rc::downgrade(&tiga);
            println!("Pemilik meja 3 {}", Rc::strong_count(&tiga));
            println!("Pemilik meja 4 {}", Rc::strong_count(&empat));
            println!("Main selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling meja v0.1.0 (/home/dimas/belajar-rust/meja)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/meja\`
        Pemilik meja 3 1
        Pemilik meja 4 1
        Main selesai
        Meja 4 dilepas
        Meja 3 dilepas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hitungan strong setiap meja kini satu, hanya variabelnya sendiri, dan kedua pesan dilepas muncul sesudah Main selesai. Meja 4 dilepas lebih dulu karena dibuat terakhir, aturan dari sub-bab 1.2. Saat meja perlu tahu pasangannya, `gabung.borrow().upgrade()` memberi `Some` selagi pasangannya masih ada, dan `None` bila pasangannya sudah dilepas, misalnya rombongan sudah pulang.',
      ),
      p(
        'Pertanyaan yang menentukan sederhana. Untuk setiap `Rc` di dalam struct, tanyakan apakah nilai ini harus tetap hidup selama struct ini hidup. Bila ya, pakai `Rc`. Bila struct ini hanya perlu menemukannya selagi ia ada, pakai `Weak`.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Pesan `Drop` tidak pernah muncul, memori terus naik',
            'Dua nilai saling memiliki lewat `Rc`',
            'Ubah salah satu arah hubungan menjadi `Weak`',
          ],
          [
            '`upgrade` memberi `None`',
            'Nilai yang dirujuk sudah dilepas',
            'Tangani `None` sebagai keadaan biasa, misalnya pasangan meja sudah pulang',
          ],
          [
            'Hitungan strong lebih besar dari dugaan',
            'Ada pemilik tersembunyi, misalnya di field struct lain',
            'Cetak `Rc::strong_count` di setiap langkah untuk menemukannya',
          ],
        ],
      ),
      p(
        'Tidak ada pesan compiler di tabel ini, karena reference cycle bukan kesalahan menurut compiler. Alat terbaik untuk menemukannya adalah yang dipakai sub-bab ini, `Drop` yang mencetak pesan saat belajar dan `Rc::strong_count` untuk melihat siapa saja pemiliknya.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `Rc` di kedua arah hubungan',
            'Kedua sisi perlu saling tahu',
            'Terbentuk lingkaran, dan keduanya tidak pernah dilepas',
          ],
          [
            'Memakai `Weak` untuk anak di pohon',
            'Supaya aman dari lingkaran',
            'Anak langsung dilepas karena tidak ada pemiliknya. Induk memiliki anak, anak merujuk induk',
          ],
          [
            'Memanggil `unwrap` pada hasil `upgrade`',
            'Nilainya biasanya masih ada',
            'Panic saat nilainya sudah dilepas. Tangani `None`',
          ],
          [
            'Mengira Rust mencegah semua memory leak',
            'Rust terkenal aman soal memori',
            'Rust Book menyebut memory leak tetap mungkin dan tergolong memory safe',
          ],
        ],
      ),
      p(
        'Kesalahan kedua dan pertama adalah dua sisi dari keputusan yang sama, siapa memiliki siapa. Tulis hubungan itu dalam kalimat sebelum menulis tipenya. Kategori memiliki anaknya, anak hanya tahu induknya. Kalimat seperti itu langsung menunjuk mana yang `Rc` dan mana yang `Weak`.',
      ),
      callout(
        'info',
        'Bab berikutnya',
        '`Rc` dan `RefCell` hanya untuk satu thread. Bab 2 membahas concurrency, menjalankan beberapa thread sekaligus, beserta pasangan thread-safe dari keduanya, `Arc` dan `Mutex`.',
      ),

      references(
        {
          label: 'Reference Cycles Can Leak Memory',
          href: 'https://doc.rust-lang.org/stable/book/ch15-06-reference-cycles.html',
          source: 'The Rust Programming Language',
          note: 'Reference cycle, memory leak, Weak, upgrade, dan pohon dengan induk',
        },
        {
          label: 'Struct Weak',
          href: 'https://doc.rust-lang.org/stable/std/rc/struct.Weak.html',
          source: 'Rust Standard Library',
          note: 'Dokumentasi lengkap Weak',
        },
      ),
    ],
  ),
];
