import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Menengah — Chapter 3, five lessons on packages, crates, and modules.
 *
 * Packages and crates with a library and several binaries, modules and paths, pub and use with
 * private struct fields, modules split into files, and the first crate from crates.io, rand 0.10.4
 * (the version chosen by the user through the Dependency Version Gate on 2026-12-04). The chapter
 * follows chapter 7 of The Rust Programming Language and the rand section of chapter 2.
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh, which has no network. The two
 * transcripts of the first download (cargo add and the first cargo build) carry their own caption:
 * Cargo prints downloaded and compiled dependencies in the order its parallel jobs finish, so they
 * were recorded once with network into plans/jalur-rust/bukti/unduh-rand-hasil.txt, and the runner
 * matches them against that file while still running the commands offline from the cached crates.
 * No program prints a value from an unseeded random generator, because such output changes on
 * every run and cannot be compared.
 */
export const lessons: LessonDraft[] = [
  written(
    'package-dan-crate',
    'Package dan Crate',
    11,
    'Perbedaan package dan crate, binary crate dan library crate, crate root di main.rs dan lib.rs, satu package berisi library dan beberapa program, memanggil library dari program lewat nama crate, dan memilih program yang dijalankan dengan cargo run --bin.',
    [
      p(
        'Kasir Kopi Pagi sekarang punya fungsi `rupiah` yang bagus, dan Bu Rina ingin program kedua untuk laporan omzet harian. Laporan itu juga butuh `rupiah`. Cara tercepat adalah menyalin fungsinya ke program baru, dan cara itu menyimpan masalah untuk nanti, karena perbaikan di satu salinan tidak pernah sampai ke salinan lain.',
      ),
      p(
        'Rust Book membahas jawabannya di bab tentang package, crate, dan module, yang disebutnya module system. Sub-bab ini dimulai dari dua lapis paling luar, package dan crate. Kamu akan membuat satu package yang berisi library bersama dan dua program yang memakainya.',
      ),

      terms(
        {
          term: 'crate',
          meaning:
            'Satuan kode terkecil yang di-compile Rust sekaligus. Sub-bab 1.4 Rust Dasar sudah memperkenalkannya. Rust Book membedakan dua jenisnya, binary crate yang menjadi program yang bisa dijalankan, dan library crate yang berisi kode untuk dipakai crate lain.',
        },
        {
          term: 'binary crate',
          meaning:
            'Crate yang di-compile menjadi program dan wajib punya fungsi `main`. Setiap project yang kamu buat sejauh ini adalah binary crate.',
        },
        {
          term: 'library crate',
          meaning:
            'Crate tanpa `main` yang tidak bisa dijalankan sendiri, dan isinya dipakai crate lain. Rust Book mencatat bahwa saat developer Rust menyebut crate, biasanya yang dimaksud library crate, dan kata crate sering dipakai bergantian dengan library.',
        },
        {
          term: 'crate root',
          meaning:
            'File tempat compiler mulai membaca sebuah crate. Cargo mengikuti kesepakatan, `src/main.rs` adalah crate root binary crate dan `src/lib.rs` adalah crate root library crate, masing-masing bernama sama dengan package.',
        },
        {
          term: 'package',
          meaning:
            'Satu atau beberapa crate yang dibangun bersama, dijelaskan oleh satu `Cargo.toml`. Rust Book menyebut aturannya, satu package boleh berisi binary crate sebanyak apa pun, tetapi paling banyak satu library crate, dan minimal harus berisi satu crate.',
        },
        {
          term: '`src/bin/`',
          meaning:
            'Folder untuk binary crate tambahan. Setiap file di dalamnya menjadi satu program terpisah yang dinamai sesuai nama file-nya, misalnya `src/bin/laporan.rs` menjadi program `laporan`.',
        },
      ),

      h2('1. Library crate pertama'),
      p('Selama ini `cargo new` membuat binary crate. Dengan `--lib`, ia membuat library crate.'),
      code(
        'text',
        `
        $ cargo new --lib harga
            Creating library \`harga\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd harga
        $ ls src
        lib.rs
        $ cargo build
           Compiling harga v0.1.0 (/home/dimas/belajar-rust/harga)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.34s
        $ cargo run
        error: a bin target must be available for \`cargo run\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Folder `src` kini berisi `lib.rs`, bukan `main.rs`. Isi bawaannya adalah fungsi contoh `add` beserta sebuah test, yang dibahas di Bab 5. `cargo build` berhasil, karena library bisa di-compile. `cargo run` ditolak dengan pesan a bin target must be available, karena library tidak punya `main` dan tidak bisa dijalankan. Library hanya berguna bila dipakai crate lain.',
      ),

      h2('2. Library dan program dalam satu package'),
      p(
        'Cara paling sederhana memakai library adalah menaruhnya di package yang sama dengan programnya. Buat package baru dengan nama yang mengandung tanda hubung, karena nama seperti itu sering dipakai dan punya satu aturan yang perlu diketahui.',
      ),
      code(
        'text',
        `
        $ cd ..
        $ cargo new kopi-pagi
            Creating binary (application) \`kopi-pagi\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kopi-pagi
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tambahkan file `src/lib.rs` berisi fungsi `rupiah` dari sub-bab 5.6 Rust Dasar, kali ini dengan kata `pub` di depannya.',
      ),
      code(
        'rust',
        `
        pub fn rupiah(angka: u32) -> String {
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
        { filename: 'src/lib.rs' },
      ),
      p('Lalu panggil dari `src/main.rs` dengan nama crate-nya di depan.'),
      code(
        'rust',
        `
        fn main() {
            let total = 22_000 * 2 + 18_000;
            println!("Total {}", kopi_pagi::rupiah(total));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kopi-pagi v0.1.0 (/home/dimas/belajar-rust/kopi-pagi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.35s
             Running \`target/debug/kopi-pagi\`
        Total Rp62.000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Package `kopi-pagi` kini berisi dua crate. `src/lib.rs` adalah library crate, dan `src/main.rs` adalah binary crate. Keduanya bernama sama dengan package, dengan satu perbedaan. Tanda hubung tidak sah di nama Rust, jadi Cargo mengubahnya menjadi garis bawah, dan di kode, library ini dipanggil `kopi_pagi`. Baris Compiling hanya menyebut package-nya sekali, karena Cargo membangun keduanya bersama.',
      ),
      p(
        'Bagi `main.rs`, library itu crate lain. Rust Book menjelaskan bahwa binary crate memakai library di package yang sama seperti memakai crate dari luar, lewat nama crate-nya. Itulah sebabnya `rupiah` diberi `pub`. Tanpa `pub`, fungsi itu hanya bisa dipakai di dalam library sendiri, aturan yang dibahas tuntas di sub-bab 3.2.',
      ),

      h2('3. Program kedua di folder bin'),
      p('Laporan omzet adalah program kedua di package yang sama. Taruh di folder `src/bin`.'),
      code(
        'rust',
        `
        fn main() {
            let omzet = 1_500_000;
            println!("Omzet hari ini {}", kopi_pagi::rupiah(omzet));
        }
        `,
        { filename: 'src/bin/laporan.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
        error: \`cargo run\` could not determine which binary to run. Use the \`--bin\` option to specify a binary, or the \`default-run\` manifest key.
        available binaries: kopi-pagi, laporan
        $ cargo run --bin laporan
           Compiling kopi-pagi v0.1.0 (/home/dimas/belajar-rust/kopi-pagi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/laporan\`
        Omzet hari ini Rp1.500.000
        $ cargo run --bin kopi-pagi
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/kopi-pagi\`
        Total Rp62.000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini ada dua program, dan `cargo run` tidak lagi tahu harus menjalankan yang mana. Pesannya menyebut keduanya, `kopi-pagi` dari `src/main.rs` dan `laporan` dari `src/bin/laporan.rs`, dan menyarankan `--bin` untuk memilih. Kedua program memakai `rupiah` yang sama dari library, sehingga omzet 1.500.000 dan total 62.000 tercetak dengan format yang sama.',
      ),
      p(
        'Pesan yang sama menyebut pilihan kedua, kunci `default-run` di `Cargo.toml`, yang menentukan program bawaan saat `--bin` tidak ditulis.',
      ),
      code(
        'toml',
        `
        [package]
        name = "kopi-pagi"
        version = "0.1.0"
        edition = "2024"
        default-run = "kopi-pagi"

        [dependencies]
        `,
        { filename: 'Cargo.toml' },
      ),
      code(
        'text',
        `
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/kopi-pagi\`
        Total Rp62.000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      table(
        ['File', 'Crate', 'Cara menjalankan'],
        [
          [
            '`src/lib.rs`',
            'Library crate `kopi_pagi`',
            'Tidak dijalankan, dipakai lewat `kopi_pagi::`',
          ],
          [
            '`src/main.rs`',
            'Binary crate `kopi-pagi`',
            '`cargo run --bin kopi-pagi`, atau `cargo run` dengan `default-run`',
          ],
          ['`src/bin/laporan.rs`', 'Binary crate `laporan`', '`cargo run --bin laporan`'],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Tambahkan fungsi `subtotal` ke library, lalu pakai di kedua program. Library mengumpulkan semua yang dipakai bersama, dan program hanya berisi apa yang khas untuknya.',
      ),
      code(
        'rust',
        `
        pub fn rupiah(angka: u32) -> String {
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

        pub fn subtotal(harga: u32, jumlah: u32) -> u32 {
            harga * jumlah
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        fn main() {
            let total = kopi_pagi::subtotal(22_000, 2) + kopi_pagi::subtotal(18_000, 1);
            println!("Total {}", kopi_pagi::rupiah(total));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'rust',
        `
        fn main() {
            let omzet = kopi_pagi::subtotal(22_000, 45) + kopi_pagi::subtotal(18_000, 28);
            println!("Omzet hari ini {}", kopi_pagi::rupiah(omzet));
        }
        `,
        { filename: 'src/bin/laporan.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kopi-pagi v0.1.0 (/home/dimas/belajar-rust/kopi-pagi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/kopi-pagi\`
        Total Rp62.000
        $ cargo run --bin laporan
           Compiling kopi-pagi v0.1.0 (/home/dimas/belajar-rust/kopi-pagi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/laporan\`
        Omzet hari ini Rp1.494.000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Library di-compile sekali, lalu kedua program dibangun di atasnya. Kalimat `kopi_pagi::` yang berulang memang terasa panjang. Sub-bab 3.3 memperkenalkan `use` untuk menyingkatnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Crate adalah satuan yang di-compile sekaligus. Binary crate menjadi program dan punya `main`, library crate berisi kode untuk dipakai crate lain.',
        'Package adalah satu `Cargo.toml` beserta crate-crate-nya, paling banyak satu library dan binary sebanyak apa pun.',
        '`src/main.rs` dan `src/lib.rs` adalah crate root, dan file di `src/bin/` menjadi program tambahan.',
        'Program memanggil library di package yang sama lewat nama crate, dengan tanda hubung diganti garis bawah, dan hanya item ber-`pub` yang bisa dipakai.',
        'Bila ada beberapa program, pilih dengan `cargo run --bin nama`, atau tetapkan bawaannya dengan `default-run`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebelum mengenal library, Dimas membuat program laporan dengan menyalin `rupiah` dari versi lamanya, saat fungsi itu belum memberi titik pemisah ribuan.',
      ),
      code(
        'rust',
        `
        fn rupiah(angka: u32) -> String {
            format!("Rp{angka}")
        }

        fn main() {
            let omzet = 1_500_000;
            println!("Omzet hari ini {}", rupiah(omzet));
        }
        `,
        { filename: 'src/bin/laporan.rs' },
      ),
      code(
        'text',
        `
        $ cargo run --bin laporan
           Compiling kopi-pagi v0.1.0 (/home/dimas/belajar-rust/kopi-pagi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/laporan\`
        Omzet hari ini Rp1500000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Struk kasir mencetak harga dengan titik pemisah ribuan, sedangkan laporan mencetak Rp1500000. Bu Rina harus menghitung angka nol untuk membaca omzetnya. Tidak ada error, karena kedua program benar menurut kodenya masing-masing. Masalahnya ada pada dua salinan yang berbeda, dan perbaikan yang dulu dibuat di kasir tidak pernah sampai ke laporan.',
      ),
      p(
        'Perbaikannya adalah menghapus salinan itu dan memanggil `kopi_pagi::rupiah`, seperti versi di bagian 3. Kini hanya ada satu `rupiah`, dan setiap perbaikan berikutnya otomatis berlaku untuk semua program di package.',
      ),
      code(
        'rust',
        `
        fn main() {
            let omzet = 1_500_000;
            println!("Omzet hari ini {}", kopi_pagi::rupiah(omzet));
        }
        `,
        { filename: 'src/bin/laporan.rs' },
      ),
      code(
        'text',
        `
        $ cargo run --bin laporan
           Compiling kopi-pagi v0.1.0 (/home/dimas/belajar-rust/kopi-pagi)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/laporan\`
        Omzet hari ini Rp1.500.000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),

      h2('Saat error-nya muncul'),
      p('Error yang paling sering muncul adalah menulis nama package apa adanya di kode.'),
      code(
        'rust',
        `
        fn main() {
            println!("{}", kopi-pagi::rupiah(5_000));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kopi-pagi v0.1.0 (/home/dimas/belajar-rust/kopi-pagi)
        error[E0425]: cannot find value \`kopi\` in this scope
         --> src/main.rs:2:20
          |
        2 |     println!("{}", kopi-pagi::rupiah(5_000));
          |                    ^^^^ not found in this scope

        error[E0433]: cannot find module or crate \`pagi\` in this scope
         --> src/main.rs:2:25
          |
        2 |     println!("{}", kopi-pagi::rupiah(5_000));
          |                         ^^^^ use of unresolved module or unlinked crate \`pagi\`
          |
          = help: if you wanted to use a crate named \`pagi\`, use \`cargo add pagi\` to add it to your \`Cargo.toml\`

        Some errors have detailed explanations: E0425, E0433.
        For more information about an error, try \`rustc --explain E0425\`.
        error: could not compile \`kopi-pagi\` (bin "kopi-pagi") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler membaca `kopi-pagi` sebagai `kopi` dikurangi `pagi`, sehingga ada dua error sekaligus. `E0425` karena tidak ada nilai bernama `kopi`, dan `E0433` karena tidak ada module atau crate bernama `pagi`. Baris `help` yang menyarankan `cargo add pagi` menyesatkan, karena masalahnya bukan crate yang belum dipasang. Ganti tanda hubung dengan garis bawah, `kopi_pagi::rupiah`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`a bin target must be available for` `cargo run`',
            'Package hanya berisi library',
            'Tambahkan `src/main.rs`, atau jalankan program dari package lain',
          ],
          [
            '`cargo run` `could not determine which binary to run`',
            'Package berisi lebih dari satu program',
            '`cargo run --bin nama`, atau `default-run` di `Cargo.toml`',
          ],
          [
            '`cannot find value` `kopi` dan `cannot find module or crate` `pagi`',
            'Nama package bertanda hubung ditulis apa adanya',
            'Ganti tanda hubung dengan garis bawah',
          ],
          [
            '`function` `rupiah` `is private`',
            'Fungsi library tanpa `pub`',
            'Tambahkan `pub`, dibahas di sub-bab 3.2',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyalin fungsi ke setiap program yang membutuhkannya',
            'Cepat dan setiap program berdiri sendiri',
            'Salinan berbeda seiring waktu, dan perbaikan tidak menyebar',
          ],
          [
            'Membuat package baru untuk setiap program kecil',
            'Setiap program terasa terpisah',
            'Kode bersama sulit dipakai ulang. Satu package dengan `src/bin` cukup untuk program yang saling terkait',
          ],
          [
            'Menaruh semua logika di `main.rs`',
            'Begitulah semua contoh sejauh ini',
            'Logika di binary crate tidak bisa dipakai program lain. Rust Book menyarankan logika di `lib.rs` dan `main.rs` yang tipis',
          ],
          [
            'Menulis nama package di kode persis seperti di `Cargo.toml`',
            'Namanya memang itu',
            'Tanda hubung menjadi garis bawah di nama crate',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga akan menjadi pola utama proyek CLI di Bab 6. Rust Book menyarankan `main.rs` hanya mengurus menjalankan program, sedangkan semua logika ada di `lib.rs`, supaya logika itu bisa diuji dan dipakai ulang.',
      ),
      callout(
        'info',
        'Crate dari luar package',
        'Library di sub-bab ini tinggal di package yang sama. Sub-bab 3.5 memakai library dari package orang lain, crate `rand` dari crates.io, dengan cara panggil yang sama, nama crate di depan.',
      ),

      references(
        {
          label: 'Packages and Crates',
          href: 'https://doc.rust-lang.org/stable/book/ch07-01-packages-and-crates.html',
          source: 'The Rust Programming Language',
          note: 'Binary crate, library crate, crate root, dan aturan isi package',
        },
        {
          label: 'Cargo Targets',
          href: 'https://doc.rust-lang.org/cargo/reference/cargo-targets.html',
          source: 'The Cargo Book',
          note: 'Folder bin dan kunci default-run',
        },
        {
          label: 'Packages, Crates, and Modules',
          href: 'https://doc.rust-lang.org/stable/book/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html',
          source: 'The Rust Programming Language',
        },
      ),
    ],
  ),
  written(
    'module-dan-path',
    'Module dan Path',
    13,
    'Mengelompokkan kode di dalam crate dengan mod, pohon module yang berakar di crate, path absolut yang diawali crate dan path relatif, naik satu tingkat dengan super, serta aturan privasi bawaan yang membuat setiap item tersembunyi dari module induknya.',
    [
      p(
        'Library `kopi_pagi` di sub-bab 3.1 baru berisi dua fungsi. Library kasir sungguhan akan berisi puluhan, untuk menu, struk, stok, dan laporan. Bila semuanya ditaruh berjajar di `lib.rs`, mencari fungsi yang tepat menjadi pekerjaan tersendiri, dan tidak ada yang mencegah kode laporan memanggil fungsi pembantu milik struk yang tidak pernah dimaksudkan untuk dipakai dari luar.',
      ),
      p(
        'Rust Book menyebut module sebagai alat untuk dua hal itu sekaligus, mengelompokkan kode supaya mudah dibaca dan dipakai ulang, serta mengatur privasi, yaitu menentukan mana yang boleh dipakai dari luar dan mana yang menjadi urusan dalam. Sub-bab ini membahas keduanya di dalam satu file. Sub-bab 3.4 memindahkan setiap module ke file sendiri.',
      ),

      terms(
        {
          term: 'module',
          meaning:
            'Kelompok bernama di dalam crate yang berisi fungsi, struct, enum, konstanta, atau module lain. Dibuat dengan kata kunci `mod`, nama, lalu isinya di antara kurung kurawal. Rust Book mengibaratkannya seperti folder di sistem file.',
        },
        {
          term: 'item',
          meaning:
            'Sebutan untuk apa saja yang bisa diletakkan di dalam module, misalnya fungsi, struct, enum, konstanta, dan module lain. Aturan privasi berlaku untuk setiap item.',
        },
        {
          term: 'pohon module (module tree)',
          meaning:
            'Susunan module di dalam crate, dengan crate root sebagai akarnya. Rust Book menjelaskan bahwa akar itu bernama `crate`, module implisit yang dibentuk isi `src/lib.rs` atau `src/main.rs`.',
        },
        {
          term: 'path',
          meaning:
            'Alamat sebuah item di pohon module, ditulis dengan dua titik dua di antara bagiannya, seperti `menu::harga`. Path absolut diawali `crate`, path relatif diawali dari module tempat kode itu ditulis.',
        },
        {
          term: '`super`',
          meaning:
            'Awal path yang berarti module induk, satu tingkat di atas module saat ini, seperti dua titik untuk folder induk di terminal.',
        },
        {
          term: 'privasi bawaan',
          meaning:
            'Aturan Rust Book bahwa setiap item privat secara bawaan, sehingga module induk tidak bisa memakai isi module anaknya. Sebaliknya, isi module anak boleh memakai item dari module leluhurnya. Kata kunci `pub` membuka item untuk luar.',
        },
      ),

      h2('1. Module pertama'),
      p('Buat package kasir yang berisi library dan program.'),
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
      p(
        'Isi `src/lib.rs` dengan dua module. Module `menu` tahu harga setiap kode, dan module `struk` menyusun baris struk. Fungsi `cetak` di luar keduanya adalah pintu masuk library.',
      ),
      code(
        'rust',
        `
        mod menu {
            pub fn harga(kode: &str) -> Option<u32> {
                match kode {
                    "KS" => Some(18_000),
                    "LT" => Some(22_000),
                    "AM" => Some(15_000),
                    _ => None,
                }
            }
        }

        mod struk {
            pub fn baris(kode: &str, jumlah: u32) -> String {
                match super::menu::harga(kode) {
                    Some(harga) => format!("{jumlah} x {kode} {}", harga * jumlah),
                    None => format!("{kode} tidak ada di menu"),
                }
            }
        }

        pub fn cetak(pesanan: &[(&str, u32)]) {
            let mut total = 0;
            for (kode, jumlah) in pesanan {
                println!("{}", struk::baris(kode, *jumlah));
                total += crate::menu::harga(kode).unwrap_or(0) * jumlah;
            }
            println!("Total {total}");
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        fn main() {
            kasir::cetak(&[("LT", 2), ("KS", 1), ("TH", 1)]);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.15s
             Running \`target/debug/kasir\`
        2 x LT 44000
        1 x KS 18000
        TH tidak ada di menu
        Total 62000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`mod menu { ... }` membuat module bernama `menu`, dan fungsi di dalamnya dipanggil dengan path `menu::harga`, seperti `String::from` atau `fs::read_to_string` yang sudah kamu pakai. Rust Book menggambarkan susunan module ini sebagai pohon. Akarnya bernama `crate`, module yang dibentuk isi `src/lib.rs` sendiri.',
      ),
      code(
        'text',
        `
        crate
         ├── menu
         │   └── harga
         ├── struk
         │   └── baris
         └── cetak
        `,
      ),
      p(
        'Pohon ini juga menjelaskan dua path berbeda di kode tadi. Di dalam `cetak`, `crate::menu::harga` adalah path absolut, dimulai dari akar. Di dalam `struk::baris`, `super::menu::harga` adalah path relatif. `super` naik satu tingkat dari `struk` ke `crate`, lalu turun ke `menu`. Path absolut seperti alamat lengkap, path relatif seperti petunjuk arah dari tempatmu berdiri.',
      ),

      h2('2. Privasi bawaan'),
      p('Kata `pub` di depan `fn harga` bukan hiasan. Hapus `pub` itu dan lihat apa yang terjadi.'),
      code(
        'rust',
        `
        mod menu {
            fn harga(kode: &str) -> Option<u32> {
                match kode {
                    "KS" => Some(18_000),
                    "LT" => Some(22_000),
                    "AM" => Some(15_000),
                    _ => None,
                }
            }
        }

        mod struk {
            pub fn baris(kode: &str, jumlah: u32) -> String {
                match super::menu::harga(kode) {
                    Some(harga) => format!("{jumlah} x {kode} {}", harga * jumlah),
                    None => format!("{kode} tidak ada di menu"),
                }
            }
        }

        pub fn cetak(pesanan: &[(&str, u32)]) {
            let mut total = 0;
            for (kode, jumlah) in pesanan {
                println!("{}", struk::baris(kode, *jumlah));
                total += crate::menu::harga(kode).unwrap_or(0) * jumlah;
            }
            println!("Total {total}");
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0603]: function \`harga\` is private
          --> src/lib.rs:14:28
           |
        14 |         match super::menu::harga(kode) {
           |                            ^^^^^ private function
           |
        note: the function \`harga\` is defined here
          --> src/lib.rs:2:5
           |
         2 |     fn harga(kode: &str) -> Option<u32> {
           |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

        error[E0603]: function \`harga\` is private
          --> src/lib.rs:25:31
           |
        25 |         total += crate::menu::harga(kode).unwrap_or(0) * jumlah;
           |                               ^^^^^ private function
           |
        note: the function \`harga\` is defined here
          --> src/lib.rs:2:5
           |
         2 |     fn harga(kode: &str) -> Option<u32> {
           |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

        For more information about this error, try \`rustc --explain E0603\`.
        error: could not compile \`kasir\` (lib) due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua pemanggilan ditolak dengan `E0603`, function `harga` is private, dan baris `note` menunjuk definisinya. Rust Book menyebut aturannya, semua item privat secara bawaan terhadap module induknya. `harga` ada di dalam `menu`, sehingga hanya kode di dalam `menu` yang boleh memanggilnya. `struk` dan `cetak` berada di luar `menu`, jadi keduanya ditolak.',
      ),
      p(
        'Arah sebaliknya diizinkan. Item di dalam module anak boleh memakai item privat milik leluhurnya. Rust Book memakai perumpamaan restoran. Apa yang terjadi di kantor belakang tertutup bagi pelanggan, tetapi manajer di kantor itu bisa melihat dan mengurus seluruh restoran. Module menyembunyikan detail ke arah luar, bukan ke arah dalam.',
      ),
      table(
        ['Kode yang memanggil', 'Item yang dipanggil', 'Boleh tanpa `pub`?'],
        [
          ['Di dalam `menu`', 'Item privat di `menu`', 'Ya'],
          ['Di dalam `menu`', 'Item privat di `crate`, induknya', 'Ya, anak melihat leluhur'],
          [
            'Di `crate` atau `struk`',
            'Item privat di `menu`',
            'Tidak, induk dan saudara tidak melihat isi anak',
          ],
          [
            'Crate lain, seperti `main.rs`',
            'Item di `kasir`',
            'Hanya yang `pub` di setiap tingkat path',
          ],
        ],
      ),
      p('Kembalikan `pub` pada `fn harga` sebelum lanjut.'),
      code(
        'rust',
        `
        mod menu {
            pub fn harga(kode: &str) -> Option<u32> {
                match kode {
                    "KS" => Some(18_000),
                    "LT" => Some(22_000),
                    "AM" => Some(15_000),
                    _ => None,
                }
            }
        }

        mod struk {
            pub fn baris(kode: &str, jumlah: u32) -> String {
                match super::menu::harga(kode) {
                    Some(harga) => format!("{jumlah} x {kode} {}", harga * jumlah),
                    None => format!("{kode} tidak ada di menu"),
                }
            }
        }

        pub fn cetak(pesanan: &[(&str, u32)]) {
            let mut total = 0;
            for (kode, jumlah) in pesanan {
                println!("{}", struk::baris(kode, *jumlah));
                total += crate::menu::harga(kode).unwrap_or(0) * jumlah;
            }
            println!("Total {total}");
        }
        `,
        { filename: 'src/lib.rs' },
      ),

      h2('3. Pub di setiap tingkat'),
      p(
        'Program di `main.rs` ingin mencari harga langsung, tanpa lewat `cetak`. Karena `harga` sudah `pub`, Dimas menulis path lengkapnya.',
      ),
      code(
        'rust',
        `
        fn main() {
            println!("{:?}", kasir::menu::harga("LT"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0603]: module \`menu\` is private
         --> src/main.rs:2:29
          |
        2 |     println!("{:?}", kasir::menu::harga("LT"));
          |                             ^^^^  ----- function \`harga\` is not publicly re-exported
          |                             |
          |                             private module
          |
        note: the module \`menu\` is defined here
         --> src/lib.rs:1:1
          |
        1 | mod menu {
          | ^^^^^^^^

        For more information about this error, try \`rustc --explain E0603\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kali ini yang ditolak adalah module-nya, module `menu` is private. `pub fn harga` membuka fungsi itu bagi siapa pun yang bisa melihat `menu`, tetapi `menu` sendiri masih privat, sehingga `main.rs` tidak bisa melihatnya. Rust Book menekankan hal ini, membuat module `pub` tidak membuat isinya `pub`, dan membuat isinya `pub` tidak membuat module-nya terlihat. Setiap tingkat path harus terbuka.',
      ),
      code(
        'rust',
        `
        pub mod menu {
            pub fn harga(kode: &str) -> Option<u32> {
                match kode {
                    "KS" => Some(18_000),
                    "LT" => Some(22_000),
                    "AM" => Some(15_000),
                    _ => None,
                }
            }
        }

        mod struk {
            pub fn baris(kode: &str, jumlah: u32) -> String {
                match super::menu::harga(kode) {
                    Some(harga) => format!("{jumlah} x {kode} {}", harga * jumlah),
                    None => format!("{kode} tidak ada di menu"),
                }
            }
        }

        pub fn cetak(pesanan: &[(&str, u32)]) {
            let mut total = 0;
            for (kode, jumlah) in pesanan {
                println!("{}", struk::baris(kode, *jumlah));
                total += crate::menu::harga(kode).unwrap_or(0) * jumlah;
            }
            println!("Total {total}");
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/kasir\`
        Some(22000)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dengan `pub mod menu`, path `kasir::menu::harga` terbuka di setiap tingkatnya, dan program mendapat `Some(22000)`. Module `struk` tetap privat. Program di luar library tidak bisa memanggil `struk::baris`, dan itu disengaja. Cara menyusun baris struk adalah urusan dalam library, yang boleh diubah kapan saja tanpa merusak program yang memakainya.',
      ),

      h2('Coba sendiri'),
      p(
        'Module boleh bersarang. Pisahkan menu minuman ke module `minuman` di dalam `menu`, lalu panggil dari luar dengan path tiga tingkat.',
      ),
      code(
        'rust',
        `
        pub mod menu {
            pub mod minuman {
                pub fn harga(kode: &str) -> Option<u32> {
                    match kode {
                        "KS" => Some(18_000),
                        "LT" => Some(22_000),
                        _ => None,
                    }
                }
            }

            pub fn ada(kode: &str) -> bool {
                minuman::harga(kode).is_some()
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        fn main() {
            println!("{:?}", kasir::menu::minuman::harga("KS"));
            println!("{}", kasir::menu::ada("CR"));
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
        Some(18000)
        false
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di dalam `menu`, fungsi `ada` memanggil `minuman::harga` dengan path relatif, karena `minuman` adalah anaknya. Dari `main.rs`, path lengkapnya `kasir::menu::minuman::harga`, dan ketiga tingkat itu ber-`pub`.',
      ),

      h2('Rangkuman'),
      ul(
        '`mod nama { ... }` membuat module, kelompok bernama di dalam crate. Module membentuk pohon dengan akar bernama `crate`.',
        'Path absolut diawali `crate`, path relatif diawali dari module saat ini, dan `super` naik satu tingkat ke module induk.',
        'Setiap item privat secara bawaan. Module induk tidak bisa memakai isi anaknya, sedangkan anak boleh memakai item leluhurnya.',
        '`pub` membuka satu item. Untuk dipakai dari crate lain, setiap tingkat path harus `pub`, module maupun isinya.',
        'Biarkan detail yang hanya dipakai di dalam library tetap privat, supaya bisa diubah tanpa merusak program yang memakainya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Library kasir bertambah dengan module `laporan`, dan Dimas memindahkan perhitungan total ke sana. Ia menyalin baris dari `cetak` apa adanya.',
      ),
      code(
        'rust',
        `
        mod menu {
            pub fn harga(kode: &str) -> Option<u32> {
                match kode {
                    "LT" => Some(22_000),
                    _ => None,
                }
            }
        }

        mod laporan {
            pub fn total(kode: &str, jumlah: u32) -> u32 {
                menu::harga(kode).unwrap_or(0) * jumlah
            }
        }

        pub fn cetak() {
            println!("Total {}", laporan::total("LT", 2));
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        fn main() {
            kasir::cetak();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0433]: cannot find module or crate \`menu\` in this scope
          --> src/lib.rs:12:9
           |
        12 |         menu::harga(kode).unwrap_or(0) * jumlah
           |         ^^^^ use of unresolved module or unlinked crate \`menu\`
           |
           = help: if you wanted to use a crate named \`menu\`, use \`cargo add menu\` to add it to your \`Cargo.toml\`
        help: consider importing this module
           |
        11 +     use crate::menu;
           |

        For more information about this error, try \`rustc --explain E0433\`.
        error: could not compile \`kasir\` (lib) due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di `crate`, path relatif `menu::harga` berarti anak bernama `menu`. Di dalam `laporan`, path yang sama berarti anak `laporan` bernama `menu`, yang tidak ada. Path relatif ikut berubah arti saat kode dipindah. Saran `help` menambahkan `use crate::menu;`, yang dibahas di sub-bab 3.3. Perbaikan paling sederhana adalah path absolut `crate::menu::harga`, yang menunjuk tempat yang sama dari mana pun ia ditulis.',
      ),
      p(
        'Rust Book menyebut preferensi yang sama. Secara umum, path absolut lebih disukai, karena definisi item dan kode yang memanggilnya cenderung dipindah secara terpisah. Path relatif tetap berguna untuk item yang selalu berpindah bersama, seperti `minuman` di dalam `menu` pada bagian Coba sendiri.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Dua error di bagian 2 dan 3 sama-sama `E0603`, tetapi kata kedua di pesannya menyebut apa yang privat. Bacalah kata itu lebih dulu.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`function` `harga` `is private`',
            'Fungsi tanpa `pub` dipanggil dari luar module-nya',
            '`pub fn harga`',
          ],
          [
            '`module` `menu` `is private`',
            'Isi module sudah `pub`, tetapi module-nya belum',
            '`pub mod menu`',
          ],
          [
            '`cannot find module or crate` `menu` `in this scope`',
            'Path relatif dipakai dari module yang berbeda',
            'Path absolut `crate::menu::harga`, atau `use crate::menu`',
          ],
        ],
      ),
      p(
        'Untuk `E0603`, baris `note` di bawahnya selalu menunjuk definisi item yang privat. Itu tempat menambahkan `pub`, bila memang item itu dimaksudkan untuk dipakai dari luar. Bila tidak, panggilannya yang perlu diubah, misalnya lewat fungsi `pub` lain di module yang sama.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menambahkan `pub` di semua item sampai error hilang',
            'Programnya ter-compile',
            'Semua detail dalam menjadi bagian yang dipakai dari luar dan tidak bisa diubah bebas',
          ],
          [
            'Menganggap `pub mod` membuka seluruh isinya',
            'Module-nya sudah publik',
            'Isi module tetap privat sampai masing-masing diberi `pub`',
          ],
          [
            'Memakai path relatif di semua tempat',
            'Lebih pendek',
            'Path itu patah saat kode dipindah ke module lain',
          ],
          [
            'Menganggap module anak tidak bisa memakai item privat induknya',
            'Privat terdengar berarti tertutup untuk semua',
            'Anak melihat leluhurnya. Yang tertutup hanya arah dari luar ke dalam',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling menggoda, karena setiap error privasi hilang seketika. Tanyakan setiap kali, apakah kode di luar memang perlu memanggil item ini? Bila tidak, biarkan privat, dan compiler akan menjaga batas itu untukmu.',
      ),
      callout(
        'info',
        'Path yang panjang',
        '`kasir::menu::minuman::harga` terasa panjang untuk ditulis berulang. Sub-bab 3.3 memperkenalkan `use`, yang membawa path ke dalam scope sekali, lalu namanya dipakai pendek.',
      ),

      references(
        {
          label: 'Control Scope and Privacy with Modules',
          href: 'https://doc.rust-lang.org/stable/book/ch07-02-defining-modules-to-control-scope-and-privacy.html',
          source: 'The Rust Programming Language',
          note: 'Module, pohon module, dan akar bernama crate',
        },
        {
          label: 'Paths for Referring to an Item in the Module Tree',
          href: 'https://doc.rust-lang.org/stable/book/ch07-03-paths-for-referring-to-an-item-in-the-module-tree.html',
          source: 'The Rust Programming Language',
          note: 'Path absolut dan relatif, privasi bawaan, pub, dan super',
        },
      ),
    ],
  ),
  written(
    'pub-dan-use',
    'pub, use, dan Field Privat',
    13,
    'Field struct yang tetap privat walaupun struct-nya pub, varian enum yang ikut publik, membawa path ke scope dengan use beserta kebiasaan menulisnya, memberi nama lain dengan as, membuka ulang item dengan pub use, dan bahaya use dengan tanda bintang.',
    [
      p(
        'Coba sendiri di sub-bab 2.5 berakhir dengan janji. Tipe `Jumlah` hanya bisa dibuat lewat `Jumlah::baru`, yang menolak 0 dan angka di atas 50, tetapi kode lain masih bisa melewati pemeriksaan itu dengan menulis `Jumlah { gelas: 80 }` langsung. Sub-bab ini menutup celah tersebut dengan aturan privasi module, lalu membahas `use`, cara memendekkan path panjang dari sub-bab 3.2.',
      ),

      terms(
        {
          term: 'field privat',
          meaning:
            'Field struct tanpa `pub`. Rust Book menjelaskan bahwa `pub struct` membuat struct-nya publik, tetapi setiap field tetap privat sampai diberi `pub` satu per satu. Kode di luar module tidak bisa membaca, mengubah, atau mengisi field privat.',
        },
        {
          term: 'invariant',
          meaning:
            'Syarat yang harus selalu benar untuk setiap nilai sebuah tipe, misalnya jumlah gelas selalu antara 1 dan 50. Field privat beserta fungsi pembuat yang memeriksa adalah cara Rust menjaga invariant.',
        },
        {
          term: '`use`',
          meaning:
            'Kata kunci yang membuat jalan pintas ke sebuah path di scope tempat ia ditulis. Rust Book mengibaratkannya seperti symbolic link di sistem file. Sesudah `use kasir::menu;`, fungsi bisa dipanggil sebagai `menu::harga`.',
        },
        {
          term: '`as`',
          meaning:
            'Kata kunci yang memberi nama lain saat membawa path, misalnya `use std::io::Result as IoResult;`, dipakai saat dua item bernama sama.',
        },
        {
          term: '`pub use` (re-export)',
          meaning:
            'Membawa sebuah item ke scope sekaligus membukanya bagi pemakai library, sehingga item itu bisa dipanggil dari path yang lebih pendek. Rust Book menyebutnya re-exporting.',
        },
        {
          term: 'glob import',
          meaning:
            '`use` dengan tanda bintang, misalnya `use kasir::*;`, yang membawa semua item publik sekaligus. Rust Book mengingatkan bahwa bentuk ini membuat sulit mengetahui nama mana yang ada di scope dan dari mana asalnya.',
        },
      ),

      h2('1. Field privat menjaga invariant'),
      p('Buat package baru, lalu pindahkan `Jumlah` ke module `pesanan` di library.'),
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
        pub mod menu {
            pub fn harga(kode: &str) -> Option<u32> {
                match kode {
                    "KS" => Some(18_000),
                    "LT" => Some(22_000),
                    _ => None,
                }
            }
        }

        pub mod pesanan {
            pub struct Jumlah {
                gelas: u32,
            }

            impl Jumlah {
                pub fn baru(gelas: u32) -> Result<Jumlah, String> {
                    if gelas == 0 || gelas > 50 {
                        return Err(format!("jumlah {gelas} di luar 1 sampai 50"));
                    }
                    Ok(Jumlah { gelas })
                }

                pub fn gelas(&self) -> u32 {
                    self.gelas
                }
            }

            pub enum Ukuran {
                Kecil,
                Besar,
            }

            impl Ukuran {
                pub fn tambahan(&self) -> u32 {
                    match self {
                        Ukuran::Kecil => 0,
                        Ukuran::Besar => 5_000,
                    }
                }
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      p('Kini coba buat `Jumlah` langsung dari `main.rs`, seperti celah di sub-bab 2.5.'),
      code(
        'rust',
        `
        fn main() {
            let jumlah = kasir::pesanan::Jumlah { gelas: 80 };
            println!("{}", jumlah.gelas());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0451]: field \`gelas\` of struct \`Jumlah\` is private
         --> src/main.rs:2:43
          |
        2 |     let jumlah = kasir::pesanan::Jumlah { gelas: 80 };
          |                                           ^^^^^ private field

        For more information about this error, try \`rustc --explain E0451\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Struct `Jumlah` publik, sehingga namanya bisa dipakai dari luar. Field `gelas` tidak diberi `pub`, sehingga tetap privat, dan compiler menolak dengan `E0451`, field `gelas` of struct `Jumlah` is private. Karena field itu tidak bisa diisi dari luar module `pesanan`, satu-satunya cara membuat `Jumlah` dari luar adalah `Jumlah::baru`, yang selalu memeriksa angkanya. Celah dari sub-bab 2.5 tertutup, dan setiap `Jumlah` di program mana pun pasti bernilai 1 sampai 50.',
      ),
      p(
        'Rust Book mencontohkan hal yang sama dengan sarapan restoran. Pelanggan boleh memilih jenis roti, field publik, tetapi buah musiman dipilih dapur, field privat, dan karena itu struct-nya butuh fungsi pembuat publik. Enum diperlakukan berbeda. `pub enum Ukuran` membuat semua variannya ikut publik, karena enum yang variannya tidak bisa dipakai tidak ada gunanya. Jadi `Ukuran::Besar` bisa ditulis langsung dari luar.',
      ),

      h2('2. use dan kebiasaan menulisnya'),
      p(
        'Kini tulis `main.rs` yang benar. Path seperti `kasir::pesanan::Jumlah` akan muncul berkali-kali, jadi bawa ke scope dengan `use` di awal file.',
      ),
      code(
        'rust',
        `
        use kasir::menu;
        use kasir::pesanan::{Jumlah, Ukuran};

        fn main() {
            let harga = menu::harga("LT").unwrap_or(0);
            for (gelas, ukuran) in [(2, Ukuran::Besar), (80, Ukuran::Kecil)] {
                match Jumlah::baru(gelas) {
                    Ok(jumlah) => {
                        let subtotal = (harga + ukuran.tambahan()) * jumlah.gelas();
                        println!("{} gelas Latte, {subtotal}", jumlah.gelas());
                    }
                    Err(alasan) => println!("Ditolak, {alasan}"),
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
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/kasir\`
        2 gelas Latte, 54000
        Ditolak, jumlah 80 di luar 1 sampai 50
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua baris `use` itu memperlihatkan kebiasaan yang disebut Rust Book sebagai idiomatis. Untuk fungsi, bawa module induknya, `use kasir::menu;`, lalu panggil `menu::harga`. Nama module di depan langsung memberi tahu pembaca bahwa `harga` bukan fungsi buatan file ini. Untuk struct dan enum, bawa path lengkapnya, `use kasir::pesanan::{Jumlah, Ukuran};`, lalu tulis `Jumlah` dan `Ukuran` saja. Kurung kurawal menggabungkan dua `use` dari path yang sama, bentuk yang sudah kamu temui di `use std::collections::{BTreeMap, HashMap};`.',
      ),
      p(
        'Satu hal yang sering terlupa, `use` hanya berlaku di scope tempat ia ditulis. Baris `use` di `main.rs` tidak berlaku di `lib.rs`, dan `use` di luar sebuah module tidak berlaku di dalam module itu. Masalah ini muncul di studi kasus sub-bab 3.2, saat `help` menyarankan `use crate::menu;` di dalam module `laporan`.',
      ),

      h2('3. pub use, membuka ulang dari tempat yang lebih dekat'),
      p(
        'Pemakai library harus tahu bahwa `Jumlah` tinggal di module `pesanan`. Itu detail susunan library yang tidak penting baginya. `pub use` di `lib.rs` membawa `Jumlah` ke akar crate sekaligus membukanya.',
      ),
      code(
        'rust',
        `
        pub use pesanan::{Jumlah, Ukuran};

        pub mod menu {
            pub fn harga(kode: &str) -> Option<u32> {
                match kode {
                    "KS" => Some(18_000),
                    "LT" => Some(22_000),
                    _ => None,
                }
            }
        }

        pub mod pesanan {
            pub struct Jumlah {
                gelas: u32,
            }

            impl Jumlah {
                pub fn baru(gelas: u32) -> Result<Jumlah, String> {
                    if gelas == 0 || gelas > 50 {
                        return Err(format!("jumlah {gelas} di luar 1 sampai 50"));
                    }
                    Ok(Jumlah { gelas })
                }

                pub fn gelas(&self) -> u32 {
                    self.gelas
                }
            }

            pub enum Ukuran {
                Kecil,
                Besar,
            }

            impl Ukuran {
                pub fn tambahan(&self) -> u32 {
                    match self {
                        Ukuran::Kecil => 0,
                        Ukuran::Besar => 5_000,
                    }
                }
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        use kasir::{Jumlah, Ukuran};

        fn main() {
            let jumlah = Jumlah::baru(3).expect("3 gelas ada di antara 1 dan 50");
            let tambahan = Ukuran::Besar.tambahan() * jumlah.gelas();
            println!("Tambahan {} gelas besar, {tambahan}", jumlah.gelas());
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
        Tambahan 3 gelas besar, 15000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini `Jumlah` bisa dipanggil sebagai `kasir::Jumlah`, dan path lama `kasir::pesanan::Jumlah` tetap berlaku. Rust Book menjelaskan manfaatnya. Susunan module di dalam library bisa disusun sesuai kebutuhan penulisnya, sementara pemakainya melihat susunan yang lebih sederhana. Bila suatu hari `pesanan` dipecah menjadi beberapa module, `kasir::Jumlah` tetap sama, dan program yang memakainya tidak perlu diubah.',
      ),
      p(
        'Perhatikan juga `expect("3 gelas ada di antara 1 dan 50")`. Angka 3 ditulis langsung di kode dan pasti lolos pemeriksaan, keadaan kamu tahu lebih banyak daripada compiler dari sub-bab 2.5, sehingga `expect` dengan alasannya tepat di sini.',
      ),

      h2('Coba sendiri'),
      p(
        'Kadang nama yang dibawa `use` bertabrakan dengan nama di file sendiri. Program berikut punya fungsi `harga` sendiri untuk harga promo, dan perlu memanggil `harga` milik library juga. Beri nama lain dengan `as`.',
      ),
      code(
        'rust',
        `
        use kasir::menu::harga as harga_menu;

        fn harga(kode: &str) -> u32 {
            let normal = harga_menu(kode).unwrap_or(0);
            normal - normal / 10
        }

        fn main() {
            println!("Latte normal {:?}", harga_menu("LT"));
            println!("Latte promo {}", harga("LT"));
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
        Latte normal Some(22000)
        Latte promo 19800
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tanpa `as`, compiler akan menolak dua `harga` di scope yang sama. Rust Book memberi contoh yang sering ditemui, `std::fmt::Result` dan `std::io::Result`, yang bisa dibedakan dengan membawa module induknya atau dengan `use std::io::Result as IoResult;`.',
      ),

      h2('Rangkuman'),
      ul(
        '`pub struct` membuat struct publik tetapi setiap field tetap privat sampai diberi `pub`. Field privat beserta fungsi pembuat yang memeriksa menjaga invariant.',
        '`pub enum` membuat semua variannya ikut publik.',
        '`use` membuat jalan pintas di scope tempat ia ditulis. Bawa module induk untuk fungsi, dan path lengkap untuk struct serta enum.',
        '`as` memberi nama lain saat dua item bernama sama.',
        '`pub use` membuka ulang item dari path yang lebih pendek, sehingga susunan dalam library bisa berubah tanpa merusak pemakainya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Library kasir punya `rupiah` versi terbaru. Di program laporan, Dimas menulis `use kasir::*;` supaya tidak perlu menulis nama satu per satu, dan lupa bahwa file itu masih menyimpan `rupiah` versi lamanya sendiri.',
      ),
      code(
        'rust',
        `
        pub fn rupiah(angka: u32) -> String {
            format!("Rp{}.{:03}", angka / 1000, angka % 1000)
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        use kasir::*;

        fn rupiah(angka: u32) -> String {
            format!("Rp{angka}")
        }

        fn main() {
            println!("{}", rupiah(18_000));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        warning: unused import: \`kasir::*\`
         --> src/main.rs:1:5
          |
        1 | use kasir::*;
          |     ^^^^^^^^
          |
          = note: \`#[warn(unused_imports)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`kasir\` (bin "kasir") generated 1 warning (run \`cargo fix --bin "kasir" -p kasir\` to apply 1 suggestion)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/kasir\`
        Rp18000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Programnya berjalan, dan mencetak Rp18000 tanpa titik, hasil versi lama. Nama yang ditulis langsung di file menang atas nama yang dibawa tanda bintang, tanpa error. Satu-satunya petunjuk adalah warning unused import, yang menyatakan tidak ada satu pun nama dari `kasir::*` yang terpakai. Rust Book mengingatkan hal ini, glob import membuat sulit mengetahui nama mana yang ada di scope dan dari mana asalnya. Perbaikannya, hapus salinan lama dan tulis `use kasir::rupiah;` dengan nama yang jelas. Bila salinan lama masih ada, compiler kini akan menolak dua `rupiah` di scope yang sama, bukan diam-diam memilih salah satu.',
      ),

      h2('Saat error-nya muncul'),
      p('Field privat juga tidak bisa dibaca dari luar, tidak hanya tidak bisa diisi.'),
      code(
        'rust',
        `
        pub mod pesanan {
            pub struct Jumlah {
                gelas: u32,
            }

            impl Jumlah {
                pub fn baru(gelas: u32) -> Jumlah {
                    Jumlah { gelas }
                }

                fn gelas(&self) -> u32 {
                    self.gelas
                }
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        use kasir::pesanan::Jumlah;

        fn main() {
            let jumlah = Jumlah::baru(2);
            println!("{}", jumlah.gelas);
            println!("{}", jumlah.gelas());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        warning: field \`gelas\` is never read
         --> src/lib.rs:3:9
          |
        2 |     pub struct Jumlah {
          |                ------ field in this struct
        3 |         gelas: u32,
          |         ^^^^^
          |
          = note: \`#[warn(dead_code)]\` (part of \`#[warn(unused)]\`) on by default

        warning: method \`gelas\` is never used
          --> src/lib.rs:11:12
           |
         6 |     impl Jumlah {
           |     ----------- method in this implementation
        ...
        11 |         fn gelas(&self) -> u32 {
           |            ^^^^^

        warning: \`kasir\` (lib) generated 2 warnings
        error[E0616]: field \`gelas\` of struct \`Jumlah\` is private
         --> src/main.rs:5:27
          |
        5 |     println!("{}", jumlah.gelas);
          |                           ^^^^^ private field

        error[E0624]: method \`gelas\` is private
          --> src/main.rs:6:27
           |
         6 |     println!("{}", jumlah.gelas());
           |                           ^^^^^ private method
           |
          ::: src/lib.rs:11:9
           |
        11 |         fn gelas(&self) -> u32 {
           |         ---------------------- private method defined here

        Some errors have detailed explanations: E0616, E0624.
        For more information about an error, try \`rustc --explain E0616\`.
        error: could not compile \`kasir\` (bin "kasir") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Library di-compile lebih dulu dan memberi dua warning, field dan method yang tidak pernah dipakai di dalam library itu sendiri. Lalu `main.rs` ditolak dengan dua error, dan keduanya tentang privasi. `E0616` karena `jumlah.gelas` tanpa kurung membaca field privat. `E0624` karena `jumlah.gelas()` memanggil method yang tidak diberi `pub`, dan label di bawahnya menunjuk definisinya di `lib.rs`. Method di blok `impl` juga privat secara bawaan, seperti fungsi di module. Perbaikannya adalah `pub fn gelas`, lalu pakai method itu, bukan field-nya. Field tetap privat, dan pembacaannya lewat method publik.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`field` `gelas` `of struct` `Jumlah` `is private` saat membuat struct',
            'Mengisi field privat dari luar module',
            'Pakai fungsi pembuat seperti `Jumlah::baru`',
          ],
          [
            '`field` `gelas` `of struct` `Jumlah` `is private` saat membaca',
            'Membaca field privat dari luar module',
            'Method publik seperti `gelas()`',
          ],
          ['`method` `gelas` `is private`', 'Method di `impl` tanpa `pub`', '`pub fn gelas`'],
          [
            '`unused import:` `kasir::*`',
            'Semua nama dari glob tertutup nama lokal',
            'Ganti glob dengan nama yang jelas',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memberi `pub` pada setiap field supaya struct bisa dibuat dari luar',
            'Error privasinya hilang',
            'Pemeriksaan di fungsi pembuat bisa dilewati, dan invariant tidak lagi terjamin',
          ],
          [
            'Menulis `use kasir::menu::harga;` lalu memanggil `harga`',
            'Lebih pendek',
            'Pembaca tidak tahu `harga` berasal dari luar file',
          ],
          [
            'Memakai `use kasir::*;` di setiap file',
            'Semua nama langsung tersedia',
            'Nama lokal diam-diam menutupi nama dari library',
          ],
          [
            'Menulis `use` di `lib.rs` dan berharap berlaku di module di bawahnya',
            '`use` terasa seperti pengaturan global',
            '`use` hanya berlaku di scope tempat ia ditulis',
          ],
        ],
      ),
      p(
        'Kesalahan pertama adalah kebalikan dari tujuan sub-bab ini. Field publik cocok untuk data yang bebas diisi apa pun, seperti nama menu. Field yang punya syarat, seperti jumlah gelas atau harga yang tidak boleh nol, sebaiknya privat dengan fungsi pembuat yang memeriksa.',
      ),
      callout(
        'tip',
        'Kapan glob pantas',
        'Rust Book menyebut dua tempat glob import lazim dipakai, yaitu module test di Bab 5 dan prelude yang disediakan sebuah crate. Sub-bab 3.5 memakai yang kedua, `use rand::prelude::*;`, karena prelude memang dirancang untuk dibawa sekaligus.',
      ),

      references(
        {
          label: 'Paths for Referring to an Item in the Module Tree',
          href: 'https://doc.rust-lang.org/stable/book/ch07-03-paths-for-referring-to-an-item-in-the-module-tree.html',
          source: 'The Rust Programming Language',
          note: 'Struct dengan field privat dan enum yang variannya ikut publik',
        },
        {
          label: 'Bringing Paths Into Scope with the use Keyword',
          href: 'https://doc.rust-lang.org/stable/book/ch07-04-bringing-paths-into-scope-with-the-use-keyword.html',
          source: 'The Rust Programming Language',
          note: 'Kebiasaan menulis use, as, pub use, dan glob import',
        },
      ),
    ],
  ),
  written(
    'module-di-file',
    'Memecah Module ke File',
    10,
    'Memindahkan isi module ke file sendiri dengan mod nama dan titik koma, aturan compiler mencari file bernama sama dengan module atau mod.rs, module bersarang di folder, use di dalam file module, dan kenapa sebuah file cukup dideklarasikan sekali di pohon module.',
    [
      p(
        'Library kasir di sub-bab 3.3 sudah memuat dua module di satu file `lib.rs`. Begitu module `stok`, `laporan`, dan `struk` ikut masuk, file itu akan berisi ratusan baris, dan setiap perubahan kecil memaksa kamu menggulir jauh untuk mencari tempatnya.',
      ),
      p(
        'Rust Book menutup bab module dengan cara memecah module ke file terpisah. Yang menarik, cara ini tidak mengubah pohon module sama sekali. Path, privasi, dan `use` bekerja persis seperti di sub-bab 3.2 dan 3.3. Yang berubah hanya tempat isi module ditulis.',
      ),

      terms(
        {
          term: '`mod nama;`',
          meaning:
            'Deklarasi module dengan titik koma, bukan kurung kurawal. Artinya, isi module ini ada di file lain, dan compiler diminta memuatnya dari sana. Rust Book menekankan bahwa ini bukan operasi include seperti di bahasa lain, melainkan deklarasi tempat module itu berada di pohon module.',
        },
        {
          term: 'file module',
          meaning:
            'File `.rs` yang berisi isi sebuah module tanpa `mod nama { }` di sekelilingnya. File `src/menu.rs` berisi isi module `menu`, yang dideklarasikan dengan `mod menu;` di crate root.',
        },
        {
          term: '`mod.rs`',
          meaning:
            'Gaya lama penamaan file module, `src/menu/mod.rs` alih-alih `src/menu.rs`. Rust Book menyebut compiler masih menerimanya, tetapi menyarankan gaya baru, dan melarang memakai keduanya untuk module yang sama.',
        },
        {
          term: 'scope per file',
          meaning:
            'Setiap file module punya scope sendiri. `use` di `lib.rs` tidak berlaku di `menu.rs`, sehingga setiap file menulis `use` yang dibutuhkannya sendiri, aturan dari sub-bab 3.3 yang kini paling terasa.',
        },
      ),

      h2('1. Dari kurung kurawal ke file'),
      p('Buat package baru.'),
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
      p(
        'Di sub-bab 3.2, module `menu` ditulis dengan isinya di antara kurung kurawal di `lib.rs`. Kini `lib.rs` hanya mendeklarasikan module-nya, dengan titik koma, dan isinya pindah ke file sendiri.',
      ),
      code(
        'rust',
        `
        pub mod menu;
        mod struk;

        pub fn cetak(pesanan: &[(&str, u32)]) {
            for (kode, jumlah) in pesanan {
                println!("{}", struk::baris(kode, *jumlah));
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        pub mod minuman;

        pub fn ada(kode: &str) -> bool {
            minuman::harga(kode).is_some()
        }
        `,
        { filename: 'src/menu.rs' },
      ),
      code(
        'rust',
        `
        pub fn harga(kode: &str) -> Option<u32> {
            match kode {
                "KS" => Some(18_000),
                "LT" => Some(22_000),
                "AM" => Some(15_000),
                _ => None,
            }
        }
        `,
        { filename: 'src/menu/minuman.rs' },
      ),
      code(
        'rust',
        `
        use crate::menu::minuman;

        pub fn baris(kode: &str, jumlah: u32) -> String {
            match minuman::harga(kode) {
                Some(harga) => format!("{jumlah} x {kode} {}", harga * jumlah),
                None => format!("{kode} tidak ada di menu"),
            }
        }
        `,
        { filename: 'src/struk.rs' },
      ),
      code(
        'rust',
        `
        fn main() {
            kasir::cetak(&[("LT", 2), ("TH", 1)]);
            println!("Ada CR? {}", kasir::menu::ada("CR"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ ls src src/menu
        src:
        lib.rs  main.rs  menu  menu.rs  struk.rs

        src/menu:
        minuman.rs
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.14s
             Running \`target/debug/kasir\`
        2 x LT 44000
        TH tidak ada di menu
        Ada CR? false
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Programnya berjalan persis seperti versi satu file. `pub mod menu;` di `lib.rs` meminta compiler memuat isi module `menu` dari `src/menu.rs`. Di dalam `menu.rs`, `pub mod minuman;` meminta isi module `minuman`, anak dari `menu`, dari `src/menu/minuman.rs`. Nama folder mengikuti nama module induknya. Pohon module-nya sama dengan yang akan terbentuk bila semuanya ditulis di `lib.rs` dengan kurung kurawal.',
      ),
      code(
        'text',
        `
        crate                src/lib.rs
         ├── menu            src/menu.rs
         │   ├── minuman     src/menu/minuman.rs
         │   │   └── harga
         │   └── ada
         ├── struk           src/struk.rs
         │   └── baris
         └── cetak
        `,
      ),
      p(
        'Perhatikan baris pertama `struk.rs`, `use crate::menu::minuman;`. File module tidak mewarisi `use` dari `lib.rs`, jadi setiap file menulis jalan pintasnya sendiri. Path `crate::menu::minuman` absolut, sehingga tetap benar seandainya `struk` suatu hari dipindah ke dalam module lain, pelajaran dari studi kasus sub-bab 3.2.',
      ),

      h2('2. Aturan mencari file'),
      p(
        'Rust Book menjelaskan aturan compiler mencari file untuk deklarasi `mod nama;`. Untuk module yang dideklarasikan di crate root, compiler mencari dua tempat.',
      ),
      table(
        ['Deklarasi', 'Ditulis di', 'Gaya yang disarankan', 'Gaya lama'],
        [
          ['`mod menu;`', '`src/lib.rs` atau `src/main.rs`', '`src/menu.rs`', '`src/menu/mod.rs`'],
          ['`mod minuman;`', '`src/menu.rs`', '`src/menu/minuman.rs`', '`src/menu/minuman/mod.rs`'],
        ],
      ),
      p(
        'Gaya lama dengan `mod.rs` masih diterima, dan kamu akan menemukannya di banyak project lama. Rust Book menyebut kelemahannya, sebuah project bisa berisi banyak file bernama `mod.rs`, yang membingungkan saat semuanya terbuka bersamaan di editor. Rust Book juga menyebut bahwa memakai kedua gaya untuk module yang sama membuat compiler menolak. Untuk project baru, pakai gaya `src/menu.rs`.',
      ),

      h2('Coba sendiri'),
      p(
        'Tambahkan module `makanan` di samping `minuman`, dengan Croissant seharga 20.000, lalu perbarui `ada` supaya memeriksa keduanya. Cukup tambah satu file dan ubah `menu.rs`.',
      ),
      code(
        'rust',
        `
        pub fn harga(kode: &str) -> Option<u32> {
            match kode {
                "CR" => Some(20_000),
                _ => None,
            }
        }
        `,
        { filename: 'src/menu/makanan.rs' },
      ),
      code(
        'rust',
        `
        pub mod makanan;
        pub mod minuman;

        pub fn ada(kode: &str) -> bool {
            minuman::harga(kode).is_some() || makanan::harga(kode).is_some()
        }
        `,
        { filename: 'src/menu.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/kasir\`
        2 x LT 44000
        TH tidak ada di menu
        Ada CR? true
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'CR kini dikenali. `struk.rs`, `lib.rs`, dan `main.rs` tidak disentuh sama sekali, karena perubahan ini tidak mengubah apa pun yang mereka pakai. Baris struk untuk TH masih memakai `minuman::harga`, jadi struk belum bisa mencetak Croissant. Itu latihan berikutnya yang bisa kamu kerjakan sendiri.',
      ),

      h2('Rangkuman'),
      ul(
        '`mod nama;` dengan titik koma memuat isi module dari file, sedangkan `mod nama { ... }` menulis isinya di tempat.',
        'Module di crate root dicari di `src/nama.rs`, dan module anak dari `menu` dicari di `src/menu/nama.rs`.',
        'Gaya lama `mod.rs` masih diterima, tetapi jangan dicampur dengan gaya baru untuk module yang sama.',
        'Memecah ke file tidak mengubah pohon module, path, maupun privasi.',
        'Setiap file punya scope sendiri, jadi `use` ditulis di setiap file yang membutuhkannya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Library kasir punya module `menu` di `src/menu.rs` berisi struct `Menu`. Dimas ingin memakai `Menu` di `main.rs` juga, dan karena di `lib.rs` ia menulis `pub mod menu;`, ia menulis baris yang sama di `main.rs`.',
      ),
      code(
        'rust',
        `
        pub struct Menu {
            pub nama: String,
            pub harga: u32,
        }
        `,
        { filename: 'src/menu.rs' },
      ),
      code(
        'rust',
        `
        pub mod menu;

        pub fn latte() -> menu::Menu {
            menu::Menu {
                nama: String::from("Latte"),
                harga: 22_000,
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        mod menu;

        fn cetak(isi: &menu::Menu) {
            println!("{} {}", isi.nama, isi.harga);
        }

        fn main() {
            let latte = kasir::latte();
            cetak(&latte);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0308]: mismatched types
         --> src/main.rs:9:11
          |
        9 |     cetak(&latte);
          |     ----- ^^^^^^ expected \`menu::Menu\`, found \`kasir::menu::Menu\`
          |     |
          |     arguments to this function are incorrect
          |
        note: there are multiple different versions of crate \`kasir\` in the dependency graph
         --> src/menu.rs:1:1
          |
        1 | pub struct Menu {
          | ^^^^^^^^^^^^^^^ this is the expected type
          |
         ::: src/menu.rs:1:1
          |
        1 | pub struct Menu {
          | --------------- this is the found type
          = help: you can use \`cargo tree\` to explore your dependency tree
        note: function defined here
         --> src/main.rs:3:4
          |
        3 | fn cetak(isi: &menu::Menu) {
          |    ^^^^^ ----------------

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`kasir\` (bin "kasir") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya membingungkan. `cetak` mengharapkan `menu::Menu` tetapi menerima `kasir::menu::Menu`, padahal keduanya berasal dari file yang sama, `src/menu.rs`, seperti ditunjuk kedua label. Baris `note` bahkan menyebut ada beberapa versi crate `kasir`, dan menyarankan `cargo tree`, yang tidak akan menemukan apa pun. Pesan ini menyesatkan.',
      ),
      p(
        'Penyebab sebenarnya ada di `mod menu;` di `main.rs`. Ingat, `mod` adalah deklarasi tempat module di pohon, bukan include. `main.rs` adalah crate root binary crate, jadi `mod menu;` di sana membuat module kedua, `menu` milik binary crate, yang kebetulan memuat file yang sama. Dua module berarti dua struct `Menu` yang berbeda bagi compiler. Rust Book menegaskan bahwa sebuah file cukup dimuat dengan `mod` sekali di pohon module. Hapus `mod menu;` dari `main.rs`, dan pakai struct milik library lewat path crate-nya.',
      ),
      code(
        'rust',
        `
        use kasir::menu::Menu;

        fn cetak(isi: &Menu) {
            println!("{} {}", isi.nama, isi.harga);
        }

        fn main() {
            let latte = kasir::latte();
            cetak(&latte);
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
        Latte 22000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error yang paling sering muncul saat memecah module adalah file yang tidak ditemukan, karena salah nama atau salah tempat.',
      ),
      code(
        'rust',
        `
        pub mod menu;
        mod stok;

        pub fn latte() -> menu::Menu {
            menu::Menu {
                nama: String::from("Latte"),
                harga: 22_000,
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
        error[E0583]: file not found for module \`stok\`
         --> src/lib.rs:2:1
          |
        2 | mod stok;
          | ^^^^^^^^^
          |
          = help: to create the module \`stok\`, create file "src/stok.rs" or "src/stok/mod.rs"
          = note: if there is a \`mod stok\` elsewhere in the crate already, import it with \`use crate::...\` instead

        For more information about this error, try \`rustc --explain E0583\`.
        error: could not compile \`kasir\` (lib) due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan `E0583` menyebut dua nama file yang dicari compiler, `src/stok.rs` atau `src/stok/mod.rs`, persis aturan di bagian 2. Bila file-nya sudah ada, periksa namanya huruf demi huruf, termasuk huruf besar kecil dan folder tempatnya. Untuk module anak, ingat bahwa file-nya ada di folder bernama module induk. Baris `note` menyebut kemungkinan lain yang berkaitan dengan studi kasus tadi, module itu mungkin sudah dideklarasikan di tempat lain dan cukup dibawa dengan `use crate::...`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`file not found for module` `stok`',
            'File module tidak ada, salah nama, atau salah folder',
            'Buat `src/stok.rs`, atau perbaiki nama dan tempatnya',
          ],
          [
            '`expected` `menu::Menu`, `found` `kasir::menu::Menu`',
            'File yang sama dideklarasikan `mod` dua kali di dua crate root',
            'Hapus `mod` di `main.rs`, pakai `kasir::menu::Menu`',
          ],
          [
            '`cannot find module or crate` `menu`',
            '`use` dari file lain tidak berlaku di file ini',
            'Tulis `use` di file yang memakainya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `mod menu;` di setiap file yang memakai `menu`',
            'Mirip include atau import di bahasa lain',
            'Setiap `mod` membuat module baru, dan tipenya tidak dianggap sama',
          ],
          [
            'Menaruh `minuman.rs` di `src/` padahal ia anak `menu`',
            'Semua file module ada di `src`',
            'Module anak dicari di folder bernama module induknya',
          ],
          [
            'Mencampur `menu.rs` dan `menu/mod.rs`',
            'Keduanya gaya yang sah',
            'Compiler menolak bila keduanya dipakai untuk module yang sama',
          ],
          [
            'Memecah setiap fungsi ke file sendiri',
            'File kecil terasa rapi',
            'Pembaca harus membuka banyak file untuk satu alur. Pecah berdasarkan tanggung jawab, bukan jumlah baris',
          ],
        ],
      ),
      p(
        'Kesalahan pertama berasal dari kebiasaan bahasa lain. Di Rust, pertanyaannya bukan file mana yang perlu dimuat di sini, melainkan di mana module ini tinggal di pohon. Jawabannya satu tempat saja, dan semua file lain memakainya lewat path dan `use`.',
      ),
      callout(
        'info',
        'Binary crate memakai library lewat nama crate',
        'Studi kasus ini mengulang pelajaran sub-bab 3.1 dari arah lain. Bagi `main.rs`, library di package yang sama adalah crate lain, dan isinya dipakai lewat `kasir::`, bukan dengan memuat file-nya lagi.',
      ),

      references(
        {
          label: 'Separating Modules into Different Files',
          href: 'https://doc.rust-lang.org/stable/book/ch07-05-separating-modules-into-different-files.html',
          source: 'The Rust Programming Language',
          note: 'Aturan file module, gaya mod.rs, dan file yang cukup dimuat sekali',
        },
        {
          label: 'Modules',
          href: 'https://doc.rust-lang.org/reference/items/modules.html',
          source: 'The Rust Reference',
          note: 'Bagian Module Source Filenames',
        },
      ),
    ],
  ),
  written(
    'crate-dari-cratesio',
    'Crate Pertama dari crates.io',
    15,
    'Menambahkan crate rand 0.10.4 dengan cargo add, arti versi di Cargo.toml, unduhan pertama dan dependency yang ikut terbawa, Cargo.lock dan cargo tree, memakai fungsi rng dan method random_range lewat prelude, serta undian yang bisa diulang dengan seed.',
    [
      p(
        'Kopi Pagi ingin mengadakan undian pelanggan setiap Jumat, dan dadu diskon di meja kasir. Keduanya butuh angka acak. Standard library Rust sengaja tidak menyediakan pembuat angka acak, dan Rust Book, di bab permainan tebak angka, memakai crate `rand` dari crates.io untuk keperluan itu.',
      ),
      p(
        'Ini crate pertama di jalur Rust yang tidak ditulis sendiri. Sub-bab 3.1 sudah memperlihatkan bahwa program memakai library lewat nama crate-nya. Yang baru adalah dari mana library itu datang, bagaimana Cargo mengunduhnya, dan bagaimana versinya dijaga supaya program yang sama tetap dibangun dengan kode yang sama.',
      ),

      terms(
        {
          term: 'crates.io',
          meaning:
            'Registry resmi komunitas Rust, tempat developer membagikan crate open source. Rust Book menyebutnya tempat orang memasang project Rust mereka untuk dipakai orang lain. Cargo mengunduh crate dari sana secara bawaan.',
        },
        {
          term: 'dependency',
          meaning:
            'Crate lain yang dibutuhkan package-mu, ditulis di bagian `[dependencies]` pada `Cargo.toml`. Dependency yang dibutuhkan dependency-mu ikut terunduh, dan disebut transitive dependency.',
        },
        {
          term: '`cargo add`',
          meaning:
            'Perintah Cargo yang menambahkan dependency ke `Cargo.toml`, misalnya `cargo add rand@0.10.4`. Hasilnya sama dengan menulis baris dependency sendiri, seperti yang dilakukan Rust Book.',
        },
        {
          term: 'semantic versioning (SemVer)',
          meaning:
            'Aturan penomoran versi yang diikuti crate Rust. Cargo Book menjelaskan bahwa untuk versi berawalan 0, angka kedua menandai perubahan yang tidak kompatibel, sehingga `rand = "0.10.4"` berarti versi mana pun dari 0.10.4 sampai sebelum 0.11.0.',
        },
        {
          term: '`Cargo.lock`',
          meaning:
            'File yang ditulis Cargo saat pertama membangun, berisi versi persis setiap crate yang dipakai. Rust Book menjelaskan bahwa build berikutnya memakai versi di file ini, sehingga hasilnya bisa diulang sampai kamu sengaja memperbaruinya.',
        },
        {
          term: 'prelude sebuah crate',
          meaning:
            'Module berisi item yang paling sering dipakai, dirancang untuk dibawa sekaligus dengan glob import, misalnya `use rand::prelude::*;`. Mirip prelude standard library di sub-bab 5.4 Rust Dasar, tetapi harus ditulis sendiri.',
        },
        {
          term: 'seed',
          meaning:
            'Angka awal untuk pembuat angka acak. Pembuat angka acak yang diberi seed yang sama selalu menghasilkan urutan yang sama, sehingga hasilnya bisa diulang dan diperiksa orang lain.',
        },
      ),

      h2('1. Menambahkan dependency'),
      p('Buat project baru, lalu tambahkan `rand` versi 0.10.4.'),
      code(
        'text',
        `
        $ cargo new undian
            Creating binary (application) \`undian\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd undian
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'text',
        `
        $ cargo add rand@0.10.4
            Updating crates.io index
              Adding rand v0.10.4 to dependencies
                     Features:
                     + alloc
                     + std
                     + std_rng
                     + sys_rng
                     + thread_rng
                     - chacha
                     - log
                     - serde
                     - simd_support
                     - unbiased
            Updating crates.io index
             Locking 8 packages to highest Rust 1.100.1 compatible versions
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1 saat pertama mengunduh dari crates.io.',
        },
      ),
      p(
        'Baris Updating crates.io index adalah Cargo mengambil daftar crate terbaru dari crates.io. Adding menyebut versi yang ditambahkan, dan daftar Features menyebut bagian opsional `rand`. Tanda plus berarti aktif, tanda minus berarti tidak, dan yang aktif secara bawaan sudah cukup untuk contoh Rust Book. Baris terakhir, Locking 8 packages, menyatakan bahwa Cargo sudah memilih versi untuk delapan package, `rand` sendiri beserta crate yang dibutuhkannya, dan mencatatnya di `Cargo.lock`. Bagian `Cargo.toml` yang berubah hanya satu baris.',
      ),
      code(
        'text',
        `
        $ cat Cargo.toml
        [package]
        name = "undian"
        version = "0.1.0"
        edition = "2024"

        [dependencies]
        rand = "0.10.4"
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris `rand = "0.10.4"` di bawah `[dependencies]` persis bentuk yang ditulis Rust Book dengan tangan, hanya angkanya yang berbeda. Rust Book memakai 0.10.1, dan sub-bab ini memakai 0.10.4, versi stabil terbaru saat materi ditulis. Cargo Book menjelaskan arti angka itu. Versi ini sama dengan `^0.10.4`, yang berarti boleh memakai 0.10.4 atau versi 0.10 yang lebih baru, tetapi tidak 0.11, karena untuk crate yang versinya masih berawalan 0, perubahan angka kedua boleh memecah kode yang memakainya.',
      ),

      h2('2. Build pertama'),
      p('Bangun project sebelum menulis kode apa pun yang memakai `rand`.'),
      code(
        'text',
        `
        $ cargo build
          Downloaded cfg-if v1.0.5
          Downloaded chacha20 v0.10.2
          Downloaded cpufeatures v0.3.1
          Downloaded rand_core v0.10.1
          Downloaded getrandom v0.4.3
          Downloaded rand v0.10.4
          Downloaded libc v0.2.191
          Downloaded 7 crates (1.0MiB) in 3.91s
           Compiling libc v0.2.191
           Compiling getrandom v0.4.3
           Compiling cfg-if v1.0.5
           Compiling rand_core v0.10.1
           Compiling cpufeatures v0.3.1
           Compiling chacha20 v0.10.2
           Compiling rand v0.10.4
           Compiling undian v0.1.0 (/home/dimas/belajar-rust/undian)
        warning: unused dependency \`rand\`
         --> Cargo.toml:7:1
          |
        7 | rand = "0.10.4"
          | ^^^^^^^^^^^^^^^
          |
          = note: \`cargo::unused_dependencies\` is set to \`warn\` by default
        help: consider removing the dependency on \`rand\`
        warning: \`undian\` (manifest) generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 5.47s
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1 saat pertama mengunduh dari crates.io.',
        },
      ),
      p(
        'Tujuh baris Downloaded adalah crate yang diunduh, total sekitar 1 MiB. Hanya satu yang kamu minta, `rand`. Sisanya transitive dependency, seperti `rand_core`, `getrandom` yang meminta angka acak dari sistem operasi, dan `libc` yang menjadi penghubung ke sistem operasi itu. Setiap crate di-compile sekali, lalu disimpan untuk build berikutnya. Urutan baris Downloaded dan Compiling bisa berbeda di komputermu, karena Cargo mengerjakannya bersamaan dan mencetak mana yang selesai lebih dulu.',
      ),
      p(
        'Di akhir ada warning unused dependency. Cargo 1.100 memperingatkan dependency yang ditulis di `Cargo.toml` tetapi tidak dipakai kode mana pun, dan menunjuk barisnya. Warning ini wajar sekarang, karena `src/main.rs` masih program Hello, world. Ia akan hilang begitu kode memakai `rand`. Build kedua juga tidak mengunduh apa pun lagi, karena semua crate sudah tersimpan di komputer.',
      ),
      code(
        'text',
        `
        $ ls
        Cargo.lock  Cargo.toml  src  target
        $ cargo tree
        undian v0.1.0 (/home/dimas/belajar-rust/undian)
        └── rand v0.10.4
            ├── chacha20 v0.10.2
            │   ├── cfg-if v1.0.5
            │   ├── cpufeatures v0.3.1
            │   └── rand_core v0.10.1
            ├── getrandom v0.4.3
            │   ├── cfg-if v1.0.5
            │   ├── libc v0.2.191
            │   └── rand_core v0.10.1
            └── rand_core v0.10.1
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Folder project kini berisi `Cargo.lock`, yang dibuat Cargo, bukan kamu. `cargo tree` menggambar dependency sebagai pohon, dengan `undian` di akar, `rand` sebagai satu-satunya dependency langsung, dan sisanya di cabang-cabang di bawahnya. Crate seperti `cfg-if` dan `rand_core` muncul lebih dari sekali karena dibutuhkan beberapa crate, tetapi hanya diunduh dan di-compile sekali.',
      ),

      h2('3. Memakai rand'),
      p(
        'Dadu diskon dilempar 600 kali untuk memeriksa bahwa semua angka 1 sampai 6 benar-benar muncul. Program ini sengaja tidak mencetak hasil lemparan satu per satu, karena hasilnya berbeda setiap kali dijalankan.',
      ),
      code(
        'rust',
        `
        use rand::prelude::*;

        fn main() {
            let mut rng = rand::rng();
            let mut muncul = [0u32; 6];
            for _ in 0..600 {
                let dadu: usize = rng.random_range(1..=6);
                muncul[dadu - 1] += 1;
            }
            let mut total = 0;
            let mut tidak_muncul = 0;
            for jumlah in muncul {
                total += jumlah;
                if jumlah == 0 {
                    tidak_muncul += 1;
                }
            }
            println!("Lemparan tercatat {total}");
            println!("Angka yang tidak pernah muncul {tidak_muncul}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling undian v0.1.0 (/home/dimas/belajar-rust/undian)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/undian\`
        Lemparan tercatat 600
        Angka yang tidak pernah muncul 0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris Compiling kini hanya menyebut `undian`, karena `rand` dan dependency-nya sudah di-compile di bagian 2, dan warning unused dependency hilang. Baris pertama, `use rand::prelude::*;`, membawa isi prelude `rand` ke scope, bentuk yang dipakai Rust Book. `rand::rng()` memberi pembuat angka acak milik thread yang sedang berjalan, diisi seed oleh sistem operasi. `random_range(1..=6)` meminta satu angka dari 1 sampai 6, range inklusif dari sub-bab 3.4 Rust Dasar.',
      ),
      p(
        'Nilai setiap lemparan berbeda di setiap run, tetapi dua kesimpulan di layar selalu sama. Ada 600 lemparan tercatat, dan tidak ada angka yang terlewat. Index `dadu - 1` tidak pernah keluar dari array berisi enam, yang sekaligus membuktikan bahwa `random_range(1..=6)` memang tidak pernah memberi 0 atau 7, karena keduanya akan membuat panic.',
      ),

      h2('4. Versi yang terkunci'),
      p(
        'Bayangkan besok `rand` merilis 0.10.5. Apa yang terjadi pada project ini? Rust Book menjawab, tidak ada. `Cargo.lock` sudah mencatat 0.10.4, dan setiap build memakai versi itu, sehingga program dibangun dengan kode yang sama hari ini, minggu depan, dan di komputer orang lain yang menerima `Cargo.lock` yang sama.',
      ),
      table(
        ['Yang ditulis', 'Arti menurut Cargo Book', 'Yang dipakai'],
        [
          [
            '`rand = "0.10.4"` di `Cargo.toml`',
            'Versi 0.10.4 sampai sebelum 0.11.0',
            'Batas yang diizinkan',
          ],
          [
            'Versi `rand` di `Cargo.lock`',
            'Versi persis hasil build pertama',
            'Yang benar-benar di-compile',
          ],
          [
            '`cargo update`',
            'Cari versi terbaru yang masih dalam batas',
            'Menulis ulang `Cargo.lock`',
          ],
          [
            'Mengubah angka di `Cargo.toml`, misalnya ke 0.11',
            'Batas baru yang mungkin tidak kompatibel',
            'Kode mungkin perlu diubah',
          ],
        ],
      ),
      p(
        'Cargo Book menyarankan `Cargo.lock` milik program, seperti `undian`, disimpan bersama source code di version control, supaya siapa pun yang membangunnya mendapat versi yang sama. Memperbarui dependency adalah keputusan yang disengaja dengan `cargo update`, lalu program diuji ulang, bukan sesuatu yang terjadi diam-diam.',
      ),

      h2('Coba sendiri'),
      p(
        'Pilih menu kejutan hari ini secara acak dengan method `choose`, yang juga dibawa oleh prelude. Karena hasilnya acak, program memeriksa sifat hasilnya, bukan mencetak nama menunya.',
      ),
      code(
        'rust',
        `
        use rand::prelude::*;

        fn main() {
            let menu = ["Kopi susu", "Latte", "Americano", "Croissant"];
            let mut rng = rand::rng();
            match menu.choose(&mut rng) {
                Some(pilihan) => println!("Menu kejutan ada di daftar? {}", menu.contains(pilihan)),
                None => println!("Daftar menu kosong"),
            }
            let kosong: [&str; 0] = [];
            println!("Dari daftar kosong {:?}", kosong.choose(&mut rng));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling undian v0.1.0 (/home/dimas/belajar-rust/undian)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/undian\`
        Menu kejutan ada di daftar? true
        Dari daftar kosong None
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`choose` mengembalikan `Option`, karena daftar kosong tidak punya apa pun untuk dipilih. Pola ini sudah kamu kenal dari `get`, `first`, dan `pop` di Bab 1. Crate yang ditulis orang lain mengikuti kebiasaan yang sama dengan standard library, sehingga kemampuan membaca tipe hasil langsung terpakai.',
      ),

      h2('Rangkuman'),
      ul(
        '`cargo add rand@0.10.4` menambahkan dependency ke `Cargo.toml`, dan `rand = "0.10.4"` berarti versi 0.10.4 sampai sebelum 0.11.0.',
        'Build pertama mengunduh crate beserta transitive dependency-nya. Urutan baris unduhan bisa berbeda di setiap komputer.',
        '`Cargo.lock` mengunci versi persis, sehingga build bisa diulang. Simpan bersama source code program, dan perbarui dengan sengaja lewat `cargo update`.',
        '`cargo tree` memperlihatkan pohon dependency, langsung maupun tidak langsung.',
        '`use rand::prelude::*;`, `rand::rng()`, dan `random_range` adalah cara Rust Book memakai `rand`. Seed yang sama memberi urutan angka yang sama.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Undian Jumat pertama memakai `rand::rng()`, dan pemenangnya Fajar. Pelanggan lain bertanya apakah undian itu jujur, dan Dimas tidak bisa membuktikan apa pun, karena menjalankan program lagi memberi pemenang lain. Undian yang tidak bisa diulang juga tidak bisa diperiksa.',
      ),
      p(
        'Perbaikannya adalah pembuat angka acak dengan seed yang diumumkan lebih dulu, misalnya tanggal undian. Siapa pun yang menjalankan program yang sama dengan seed yang sama akan mendapat pemenang yang sama.',
      ),
      code(
        'rust',
        `
        use rand::prelude::*;

        fn main() {
            let pelanggan = ["Andi", "Bu Rina", "Citra", "Dimas", "Eka", "Fajar"];
            let tanggal = 20261204;
            let mut rng = StdRng::seed_from_u64(tanggal);
            println!("Seed {tanggal}, pemenang {:?}", pelanggan.choose(&mut rng));
            let mut ulang = StdRng::seed_from_u64(tanggal);
            println!("Diundi ulang {:?}", pelanggan.choose(&mut ulang));
            let mut kode = StdRng::seed_from_u64(7);
            for _ in 0..3 {
                print!("{} ", kode.random_range(100..1000));
            }
            println!();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling undian v0.1.0 (/home/dimas/belajar-rust/undian)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/undian\`
        Seed 20261204, pemenang Some("Bu Rina")
        Diundi ulang Some("Bu Rina")
        474 127 228
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`StdRng::seed_from_u64` membuat pembuat angka acak dari seed, dan dua pembuat dengan seed yang sama memberi pemenang yang sama. Karena seed-nya tanggal yang diumumkan sebelum undian, pelanggan bisa menjalankan program itu sendiri dan memeriksa hasilnya. Seed 7 di bagian akhir memperlihatkan hal yang sama untuk angka, tiga angka yang selalu sama setiap kali dijalankan, dan itulah sebabnya transkrip ini bisa dicocokkan baris demi baris.',
      ),
      p(
        'Ada satu batas yang ditulis jelas di dokumentasi `StdRng`. Algoritmanya tidak dijamin sama di versi `rand` yang akan datang, sehingga seed yang sama bisa memberi hasil berbeda setelah `rand` diperbarui. Untuk undian ini, `Cargo.lock` yang mengunci `rand` 0.10.4 menjaga hasilnya tetap sama. Dokumentasi yang sama menyarankan pembuat angka acak yang dinamai menurut algoritmanya, seperti `ChaCha12Rng`, bila hasilnya harus sama di versi mana pun.',
      ),

      h2('Saat error-nya muncul'),
      p('Error pertama muncul saat baris `use` lupa ditulis.'),
      code(
        'rust',
        `
        fn main() {
            let angka = rand::rng().random_range(1..=100);
            println!("{angka}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling undian v0.1.0 (/home/dimas/belajar-rust/undian)
        error[E0599]: no method named \`random_range\` found for struct \`ThreadRng\` in the current scope
           --> src/main.rs:2:29
            |
          2 |     let angka = rand::rng().random_range(1..=100);
            |                             ^^^^^^^^^^^^
            |
           ::: /home/dimas/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/rand-0.10.4/src/rng.rs:163:8
            |
        163 |     fn random_range<T, R>(&mut self, range: R) -> T
            |        ------------ the method is available for \`ThreadRng\` here
            |
            = help: items from traits can only be used if the trait is in scope
        help: there is a method \`random\` with a similar name, but with different arguments
           --> /home/dimas/.cargo/registry/src/index.crates.io-1949cf8c6b5b557f/rand-0.10.4/src/rng.rs:93:5
            |
         93 | /     fn random<T>(&mut self) -> T
         94 | |     where
         95 | |         StandardUniform: Distribution<T>,
            | |_________________________________________^
        help: trait \`RngExt\` which provides \`random_range\` is implemented but not in scope; perhaps you want to import it
            |
          1 + use rand::RngExt;
            |

        For more information about this error, try \`rustc --explain E0599\`.
        error: could not compile \`undian\` (bin "undian") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`rand::rng()` ditemukan, karena path lengkapnya ditulis. Method `random_range` tidak ditemukan, karena method itu berasal dari trait, dan baris `help` menyebut aturannya, item dari trait hanya bisa dipakai bila trait-nya ada di scope. Label di atasnya bahkan menunjuk definisi method itu di dalam source code `rand` yang diunduh Cargo. Saran terakhir menulis `use rand::RngExt;`, nama trait-nya di `rand` 0.10. `use rand::prelude::*;` juga membawanya, dan itu bentuk yang dipakai Rust Book.',
      ),
      p(
        'Error kedua muncul saat menyalin kode dari tutorial lama yang ditulis untuk versi `rand` sebelumnya.',
      ),
      code(
        'rust',
        `
        use rand::Rng;

        fn main() {
            let dadu = rand::thread_rng().gen_range(1..=6);
            println!("{dadu}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling undian v0.1.0 (/home/dimas/belajar-rust/undian)
        error[E0425]: cannot find function \`thread_rng\` in crate \`rand\`
         --> src/main.rs:4:22
          |
        4 |     let dadu = rand::thread_rng().gen_range(1..=6);
          |                      ^^^^^^^^^^ not found in \`rand\`

        warning: unused import: \`rand::Rng\`
         --> src/main.rs:1:5
          |
        1 | use rand::Rng;
          |     ^^^^^^^^^
          |
          = note: \`#[warn(unused_imports)]\` (part of \`#[warn(unused)]\`) on by default

        For more information about this error, try \`rustc --explain E0425\`.
        warning: \`undian\` (bin "undian") generated 1 warning
        error: could not compile \`undian\` (bin "undian") due to 1 previous error; 1 warning emitted
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Fungsi `thread_rng` tidak ada lagi di `rand` 0.10, sehingga compiler menolak dengan `E0425`. Tutorial yang ditulis untuk `rand` 0.8 memakai `thread_rng` dan `gen_range`, dan Rust Book versi sekarang memakai `rng` dan `random_range`. Inilah alasan nyata di balik aturan SemVer di bagian 4. Dari 0.8 ke 0.10, angka kedua berubah, dan kode yang memakai `rand` memang perlu diubah. Saat menyalin contoh dari luar, periksa dulu versi crate yang dipakai contoh itu.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`no method named` `random_range` `found for struct` `ThreadRng`',
            'Trait yang punya method itu belum dibawa ke scope',
            '`use rand::prelude::*;` atau `use rand::RngExt;`',
          ],
          [
            '`cannot find function` `thread_rng` `in crate` `rand`',
            'Kode ditulis untuk versi `rand` yang lebih lama',
            '`rand::rng()` dan `random_range` sesuai versi yang dipakai',
          ],
          [
            '`unused dependency` `rand`',
            'Dependency ditulis tetapi belum dipakai kode',
            'Pakai, atau hapus dari `Cargo.toml`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyalin contoh dari tutorial tanpa memeriksa versi crate-nya',
            'Kodenya terlihat sederhana',
            'Nama fungsi dan method bisa sudah berganti di versi yang kamu pasang',
          ],
          [
            'Tidak menyimpan `Cargo.lock` program di version control',
            'File itu dibuat otomatis',
            'Orang lain bisa mendapat versi dependency berbeda dan hasil yang berbeda',
          ],
          [
            'Memakai `rand::rng()` untuk undian yang harus bisa diperiksa',
            'Hasilnya acak dan adil',
            'Hasilnya tidak bisa diulang, jadi tidak bisa dibuktikan',
          ],
          [
            'Menambah crate untuk setiap kebutuhan kecil',
            'Lebih cepat daripada menulis sendiri',
            'Setiap crate membawa transitive dependency yang ikut diunduh dan di-compile',
          ],
        ],
      ),
      p(
        'Kesalahan keempat terlihat jelas di bagian 2. Satu baris `rand` membawa tujuh crate. Sebelum menambah crate, periksa siapa pemeliharanya, seberapa banyak dipakai, dan apa saja yang ikut terbawa, misalnya lewat halaman crate-nya dan `cargo tree`. Untuk `rand`, crates.io mencatat lebih dari dua miliar unduhan, dan repository-nya dipelihara organisasi rust-random di GitHub.',
      ),
      callout(
        'info',
        'Bab 3 selesai',
        'Kamu kini bisa menyusun kode ke dalam package, crate, dan module, menjaga invariant dengan field privat, dan memakai crate dari crates.io. Bab 4 membahas generic dan trait, dua konsep yang sudah muncul diam-diam di bab ini, misalnya `Vec<T>` dan trait `RngExt` yang membawa `random_range`.',
      ),

      references(
        {
          label: 'Programming a Guessing Game',
          href: 'https://doc.rust-lang.org/stable/book/ch02-00-guessing-game-tutorial.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Using a Crate to Get More Functionality, Cargo.lock, dan cargo update',
        },
        {
          label: 'Specifying Dependencies',
          href: 'https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html',
          source: 'The Cargo Book',
          note: 'Arti versi seperti 0.10.4 untuk crate berawalan 0',
        },
        {
          label: 'cargo add',
          href: 'https://doc.rust-lang.org/cargo/commands/cargo-add.html',
          source: 'The Cargo Book',
        },
        {
          label: 'Cargo.toml vs Cargo.lock',
          href: 'https://doc.rust-lang.org/cargo/guide/cargo-toml-vs-cargo-lock.html',
          source: 'The Cargo Book',
        },
        {
          label: 'Crate rand',
          href: 'https://docs.rs/rand/0.10.4/rand/',
          source: 'docs.rs',
          note: 'Dokumentasi rand 0.10.4, termasuk catatan StdRng yang tidak portabel',
        },
      ),
    ],
  ),
];
