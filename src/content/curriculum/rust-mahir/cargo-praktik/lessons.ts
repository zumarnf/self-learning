import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Mahir — Chapter 6, the last chapter of the Rust track: Cargo beyond one package, and the
 * final project.
 *
 * Release profiles and documentation comments with doc tests, Cargo workspaces, then the Book's
 * final project in three parts, a single-threaded web server, a thread pool, and graceful
 * shutdown, retold as the Kopi Pagi web shop. The chapter follows chapters 14 and 21 of The Rust
 * Programming Language. No crate from crates.io is used. Publishing to crates.io and cargo install
 * are described but not run, because they need an account, a token, or network.
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh, which has no network. The
 * runner cannot keep a server running while another command talks to it, and has no browser, so
 * the server in src/main.rs is the Book's real server, and each lesson proves its behaviour with a
 * Cargo example in examples/ that starts the same server code on a thread and sends it real HTTP
 * requests over the loopback interface. The lessons say so.
 */
export const lessons: LessonDraft[] = [
  written(
    'profile-dan-dokumentasi',
    'Profile dan Dokumentasi',
    15,
    'Profile dev dan release yang mengatur optimisasi, mengubah opt-level di Cargo.toml dan melihat akibatnya di baris Finished, documentation comment tiga garis miring dan dua garis miring dengan tanda seru, bagian Examples, Panics, Errors, dan Safety, cargo doc yang menghasilkan HTML, doc test yang dijalankan cargo test, gambaran menerbitkan crate ke crates.io, serta contoh dokumentasi yang tertinggal dari kodenya dan ditangkap doc test.',
    [
      p(
        'Library kasir Kopi Pagi kini dipakai tiga cabang. Programmer di cabang lain tidak bisa bertanya langsung kepada Dimas setiap kali ingin tahu apa yang dilakukan sebuah fungsi. Mereka butuh dokumentasi. Di saat yang sama, program kasir yang dijalankan di toko harus secepat mungkin, sedangkan Dimas ingin compile yang cepat selama ia masih menulis kode.',
      ),
      p(
        'Dua kebutuhan itu dijawab Cargo dengan dua fitur yang dibahas Rust Book di bab 14. Profile mengatur cara compile untuk tujuan berbeda, dan documentation comment menghasilkan dokumentasi HTML yang contohnya ikut diuji. Bab terakhir jalur ini dimulai dari sini, lalu ditutup dengan praktik akhir membangun server web.',
      ),

      terms(
        {
          term: 'profile',
          meaning:
            'Kumpulan pengaturan compile yang sudah disiapkan Cargo. Profile `dev` dipakai `cargo build`, profile `release` dipakai `cargo build --release`. Rust Book menyebut setiap profile diatur terpisah dan bisa diubah di bagian `[profile.*]` file `Cargo.toml`.',
        },
        {
          term: '`opt-level`',
          meaning:
            'Pengaturan seberapa banyak optimisasi yang dilakukan compiler, dari 0 sampai 3. Semakin tinggi, program semakin cepat tetapi compile semakin lama. Bawaannya 0 untuk `dev` dan 3 untuk `release`.',
        },
        {
          term: 'documentation comment',
          meaning:
            'Komentar dengan tiga garis miring, `///`, yang ditulis tepat sebelum item yang dijelaskannya. Isinya memakai Markdown dan diubah menjadi HTML oleh `cargo doc`. Komentar dengan `//!` menjelaskan item tempat komentar itu berada, biasanya seluruh crate.',
        },
        {
          term: 'doc test',
          meaning:
            'Contoh kode di dalam documentation comment yang ikut dijalankan sebagai test oleh `cargo test`. Rust Book menyebut tidak ada yang lebih baik daripada dokumentasi bercontoh, dan tidak ada yang lebih buruk daripada contoh yang tidak lagi berjalan.',
        },
        {
          term: 'crates.io',
          meaning:
            'Registry crate resmi Rust, tempat rand dan tokio diunduh di bab-bab sebelumnya. Siapa pun yang punya akun bisa menerbitkan crate ke sana dengan `cargo publish`.',
        },
      ),

      h2('1. Profile dev dan release'),
      p(
        'Di Rust Dasar Bab 1, baris terakhir `cargo build` selalu menyebut profile, `dev` profile disertai keterangan unoptimized dan debuginfo. Rust Book menjelaskan alasannya. Saat masih mengembangkan program, kamu sering compile, jadi lebih baik compile cepat walaupun programnya lebih lambat. Saat merilis, program di-compile sekali tetapi dijalankan berkali-kali, jadi lebih baik menunggu compile lebih lama demi program yang cepat.',
      ),
      code(
        'text',
        `
        $ cargo new kasir --lib
            Creating library \`kasir\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kasir
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        //! # Kasir
        //!
        //! \`kasir\` collects the small calculations a Kopi Pagi cashier needs.

        /// Returns the change for a payment, or \`None\` when the payment is short.
        ///
        /// # Examples
        ///
        /// \`\`\`
        /// let kembalian = kasir::kembalian(50_000, 34_000);
        ///
        /// assert_eq!(kembalian, Some(16_000));
        /// assert_eq!(kasir::kembalian(20_000, 34_000), None);
        /// \`\`\`
        pub fn kembalian(bayar: u32, total: u32) -> Option<u32> {
            bayar.checked_sub(total)
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.34s
        $ cargo build --release
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`release\` profile [optimized] target(s) in 0.04s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua baris Finished menyebut dua profile. Build biasa memakai `dev` dengan keterangan unoptimized, tanpa optimisasi. Build dengan `--release` memakai `release` dengan keterangan optimized. Hasil keduanya juga terpisah, di `target/debug` dan `target/release`, jadi berganti profile tidak menghapus hasil profile lain.',
      ),
      p(
        'Rust Book menunjukkan cara mengubah pengaturan sebuah profile. Misalnya Dimas ingin sedikit optimisasi juga selama mengembangkan, karena perhitungan laporan bulanannya terasa lambat di build `dev`. Ia menambahkan dua baris di `Cargo.toml`.',
      ),
      code(
        'toml',
        `
        [package]
        name = "kasir"
        version = "0.1.0"
        edition = "2024"

        [dependencies]

        [profile.dev]
        opt-level = 1
        `,
        { filename: 'Cargo.toml' },
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [optimized + debuginfo] target(s) in 0.08s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Cargo meng-compile ulang, karena pengaturannya berubah, dan keterangan di baris Finished kini optimized, bukan unoptimized lagi. Rust Book menjelaskan bahwa Cargo memakai semua bawaan profile `dev` ditambah perubahan kita, sehingga hasilnya lebih teroptimisasi daripada bawaan `dev` tetapi tidak sebanyak `release`. Pengaturan lain yang bisa diubah, seperti pemeriksaan overflow, didaftar di dokumentasi Cargo.',
      ),

      h2('2. Documentation comment'),
      p(
        'Kembali ke `src/lib.rs` yang ditulis di bagian 1. Ada dua jenis komentar di sana yang belum pernah dibahas.',
      ),
      code(
        'rust',
        `
        //! # Kasir
        //!
        //! \`kasir\` collects the small calculations a Kopi Pagi cashier needs.
        `,
      ),
      p(
        'Baris berawalan `//!` menjelaskan item tempat komentar itu berada, di sini file `src/lib.rs` itu sendiri, yaitu seluruh crate `kasir`. Rust Book menyebut komentar seperti ini biasa dipakai di awal crate atau module untuk menjelaskan tujuan keseluruhannya. Tanda pagar di baris pertama adalah judul Markdown.',
      ),
      code(
        'rust',
        `
        /// Returns the change for a payment, or \`None\` when the payment is short.
        ///
        /// # Examples
        ///
        /// \`\`\`
        /// let kembalian = kasir::kembalian(50_000, 34_000);
        ///
        /// assert_eq!(kembalian, Some(16_000));
        /// assert_eq!(kasir::kembalian(20_000, 34_000), None);
        /// \`\`\`
        pub fn kembalian(bayar: u32, total: u32) -> Option<u32> {
            bayar.checked_sub(total)
        }
        `,
      ),
      p(
        'Baris berawalan `///` menjelaskan item yang tepat di bawahnya, fungsi `kembalian`. Baris pertama adalah ringkasan, lalu judul `# Examples` membuka bagian contoh, dan di antara tiga backtick ada kode yang memakai fungsi itu. Perhatikan bahwa contoh memanggil `kasir::kembalian` lengkap dengan nama crate, karena contoh itu ditulis dari sudut pandang pemakai library. Seperti semua komentar kode di jalur ini, isinya ditulis dalam bahasa Inggris.',
      ),
      p(
        'Rust Book menyebut beberapa bagian yang sering dipakai penulis crate selain Examples. `Panics` menjelaskan kapan fungsi bisa panic, `Errors` menjelaskan jenis error yang dikembalikan fungsi bertipe `Result`, dan `Safety` menjelaskan syarat yang harus dipenuhi pemanggil fungsi `unsafe`, seperti komentar SAFETY di sub-bab 5.1. Tidak semua fungsi butuh semuanya, tetapi daftar ini pengingat yang baik. `kembalian` tidak bisa panic, karena `checked_sub` menghasilkan `None` alih-alih overflow.',
      ),
      p('`cargo doc` menjalankan rustdoc dan menulis dokumentasi HTML ke folder `target/doc`.'),
      code(
        'text',
        `
        $ cargo doc
         Documenting kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`dev\` profile [optimized + debuginfo] target(s) in 0.31s
           Generated /home/dimas/belajar-rust/kasir/target/doc/kasir/index.html
        $ ls target/doc/kasir
        all.html  fn.kembalian.html  index.html  sidebar-items.js
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris Generated menunjuk halaman utama dokumentasi, dan `ls` memperlihatkan satu halaman untuk fungsi `kembalian`. Rust Book menyarankan `cargo doc --open`, yang sekaligus membukanya di browser. Lingkungan jalur ini tidak punya browser, jadi perintah itu tidak dijalankan di sini. Di komputermu, halaman itu menampilkan judul Kasir, ringkasan crate dari `//!`, dan fungsi `kembalian` dengan contohnya yang sudah diberi warna.',
      ),

      h2('3. Doc test'),
      p(
        'Bonus terbesar dari contoh di dokumentasi, kata Rust Book, adalah contoh itu ikut diuji. `cargo test` menjalankan setiap blok kode di documentation comment.',
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [optimized + debuginfo] target(s) in 0.21s
             Running unittests src/lib.rs (target/debug/build/kasir/e114859223635920/out/kasir-e114859223635920)

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 1 test
        test src/lib.rs - kembalian (line 9) ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        all doctests ran in 0.18s; merged doctests compilation took 0.18s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Bagian Doc-tests yang di Rust Menengah Bab 5 selalu berisi nol test kini berisi satu, `src/lib.rs - kembalian (line 9)`, yaitu blok contoh yang mulai di baris 9. Kedua `assert_eq!` di dalamnya lulus. Baris terakhir menyebut waktu menjalankan dan meng-compile semua doc test, yang di edition 2024 digabung menjadi satu program supaya lebih cepat. Keterangan profile `test` juga optimized, karena profile `test` mewarisi pengaturan `dev`, termasuk `opt-level = 1` tadi.',
      ),

      h2('4. Menerbitkan ke crates.io'),
      p(
        'Rust Book menutup bagian ini dengan cara menerbitkan crate. Langkahnya, buat akun di crates.io, ambil API token, simpan dengan `cargo login`, lengkapi `Cargo.toml` dengan `description` dan `license`, lalu jalankan `cargo publish`. Rust Book menekankan bahwa penerbitan bersifat permanen. Versi yang sudah terbit tidak bisa ditimpa, dan kodenya tidak bisa dihapus kecuali dalam keadaan tertentu. Yang bisa dilakukan adalah menandainya dengan `cargo yank`, supaya project baru tidak memakainya.',
      ),
      p(
        'Langkah ini tidak dijalankan di jalur ini, karena butuh akun, token, dan jaringan, dan crate latihan tidak semestinya mengisi registry yang dipakai semua orang. Satu hal yang perlu dipegang. API token adalah rahasia, setara password akunmu. Jangan menuliskannya di kode, jangan ikut di-commit ke git, dan bila sempat bocor, cabut token itu di crates.io lalu buat yang baru.',
      ),
      table(
        ['Perintah', 'Yang dilakukannya', 'Dijalankan di sub-bab ini'],
        [
          ['`cargo build --release`', 'Compile dengan profile release', 'Ya'],
          ['`cargo doc`', 'Membuat dokumentasi HTML di `target/doc`', 'Ya'],
          ['`cargo test`', 'Menjalankan test, termasuk doc test', 'Ya'],
          [
            '`cargo doc --open`',
            'Membuat dokumentasi lalu membukanya di browser',
            'Tidak, tanpa browser',
          ],
          ['`cargo publish`', 'Menerbitkan crate ke crates.io', 'Tidak, butuh akun dan jaringan'],
        ],
      ),
      p(
        'Tabel ini juga pengingat kejujuran yang dipegang jalur ini sejak awal. Setiap keluaran yang tampil sudah dijalankan sungguhan, dan perintah yang tidak dijalankan disebut terang-terangan.',
      ),

      h2('Coba sendiri'),
      p(
        'Pisahkan contoh `kembalian` menjadi dua blok kode, satu untuk pembayaran cukup dan satu untuk pembayaran kurang, dengan kalimat penjelas di antaranya. Berapa doc test yang akan dijalankan, satu atau dua? Tebak dulu. `cargo test --doc` hanya menjalankan doc test.',
      ),
      code(
        'rust',
        `
        //! # Kasir
        //!
        //! \`kasir\` collects the small calculations a Kopi Pagi cashier needs.

        /// Returns the change for a payment, or \`None\` when the payment is short.
        ///
        /// # Examples
        ///
        /// \`\`\`
        /// let kembalian = kasir::kembalian(50_000, 34_000);
        ///
        /// assert_eq!(kembalian, Some(16_000));
        /// \`\`\`
        ///
        /// A payment that is short gives no change at all:
        ///
        /// \`\`\`
        /// assert_eq!(kasir::kembalian(20_000, 34_000), None);
        /// \`\`\`
        pub fn kembalian(bayar: u32, total: u32) -> Option<u32> {
            bayar.checked_sub(total)
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test --doc
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [optimized + debuginfo] target(s) in 0.04s
           Doc-tests kasir

        running 2 tests
        test src/lib.rs - kembalian (line 17) ... ok
        test src/lib.rs - kembalian (line 9) ... ok

        test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        all doctests ran in 0.14s; merged doctests compilation took 0.14s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua. Setiap blok kode adalah satu doc test, dan namanya menyebut baris awal bloknya, 9 dan 17. Memisahkan contoh membuat kegagalan lebih mudah dilacak, karena nama test yang gagal langsung menunjuk blok yang bermasalah. Kalimat di antara kedua blok ikut tampil di HTML sebagai penjelasan.',
      ),

      h2('Rangkuman'),
      ul(
        'Profile `dev` untuk compile cepat selama mengembangkan, `release` untuk program cepat saat dirilis, dan keduanya bisa diubah di `[profile.*]`.',
        '`opt-level` mengatur optimisasi dari 0 sampai 3, dan perubahannya terlihat di keterangan baris Finished.',
        '`///` menjelaskan item di bawahnya, `//!` menjelaskan item tempat komentar itu berada, keduanya memakai Markdown.',
        'Bagian Examples, Panics, Errors, dan Safety adalah daftar periksa isi dokumentasi.',
        '`cargo doc` membuat HTML di `target/doc`, dan `cargo test` menjalankan setiap blok contoh sebagai doc test.',
        'Menerbitkan dengan `cargo publish` bersifat permanen, dan API token-nya adalah rahasia.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kopi Pagi mulai memungut biaya kemasan 2.000 untuk setiap pesanan bawa pulang. Dimas mengubah `kembalian` supaya biaya itu ikut dihitung, lalu menjalankan program kasirnya dan semuanya tampak benar. Ia lupa bahwa contoh di dokumentasi masih memakai angka lama.',
      ),
      code(
        'rust',
        `
        //! # Kasir
        //!
        //! \`kasir\` collects the small calculations a Kopi Pagi cashier needs.

        /// Returns the change for a payment, or \`None\` when the payment is short.
        ///
        /// # Examples
        ///
        /// \`\`\`
        /// let kembalian = kasir::kembalian(50_000, 34_000);
        ///
        /// assert_eq!(kembalian, Some(16_000));
        /// assert_eq!(kasir::kembalian(20_000, 34_000), None);
        /// \`\`\`
        pub fn kembalian(bayar: u32, total: u32) -> Option<u32> {
            bayar.checked_sub(total + 2_000)
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test --doc
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [optimized + debuginfo] target(s) in 0.03s
           Doc-tests kasir

        running 1 test
        test src/lib.rs - kembalian (line 9) ... FAILED

        failures:

        ---- src/lib.rs - kembalian (line 9) stdout ----
        Test executable failed (exit status: 101).

        stderr:

        thread 'main' (225) panicked at /tmp/rustdoctestFI5azw/doctest_bundle_2024.rs:8:1:
        assertion \`left == right\` failed
          left: Some(14000)
         right: Some(16000)
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace



        failures:
            src/lib.rs - kembalian (line 9)

        test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        all doctests ran in 0.14s; merged doctests compilation took 0.13s
        error: doctest failed, to rerun pass \`--doc\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Doc test gagal. Bagian stderr memperlihatkan `assert_eq!` yang gagal, nilai kiri `Some(14000)` dari fungsi yang sudah berubah, dan nilai kanan `Some(16000)` dari contoh lama. Inilah yang disebut Rust Book sebagai contoh yang tidak lagi cocok dengan kodenya. Tanpa doc test, programmer di cabang lain akan membaca dokumentasi yang salah dan menghitung kembalian yang salah.',
      ),
      p(
        'Lokasi panic di pesan itu menunjuk ke file sementara milik rustdoc, bukan ke `src/lib.rs`, karena doc test di-compile sebagai program terpisah. Yang menunjuk ke kode kita adalah nama test-nya, `src/lib.rs - kembalian (line 9)`. Perbaikannya, perbarui ringkasan dan contoh supaya sesuai perilaku baru.',
      ),
      code(
        'rust',
        `
        //! # Kasir
        //!
        //! \`kasir\` collects the small calculations a Kopi Pagi cashier needs.

        /// Returns the change for a payment after the 2,000 packaging fee, or \`None\` when the payment is short.
        ///
        /// # Examples
        ///
        /// \`\`\`
        /// let kembalian = kasir::kembalian(50_000, 34_000);
        ///
        /// assert_eq!(kembalian, Some(14_000));
        /// assert_eq!(kasir::kembalian(20_000, 34_000), None);
        /// \`\`\`
        pub fn kembalian(bayar: u32, total: u32) -> Option<u32> {
            bayar.checked_sub(total + 2_000)
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test --doc
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [optimized + debuginfo] target(s) in 0.03s
           Doc-tests kasir

        running 1 test
        test src/lib.rs - kembalian (line 9) ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        all doctests ran in 0.14s; merged doctests compilation took 0.13s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Doc test lulus lagi, dan dokumentasi kini menyebut biaya kemasan. Pelajarannya, perubahan perilaku fungsi publik selalu disertai perubahan dokumentasinya, dan doc test adalah penjaga yang memastikan keduanya tidak berpisah.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`test src/lib.rs - kembalian (line 9) ... FAILED`',
            'Contoh di dokumentasi tidak lagi sesuai perilaku fungsi',
            'Perbarui contoh dan ringkasannya, atau perbaiki fungsinya bila fungsinya yang salah',
          ],
          [
            '`doctest failed, to rerun pass --doc`',
            'Setidaknya satu doc test gagal',
            'Jalankan ulang hanya doc test dengan `cargo test --doc`',
          ],
          [
            'Panic menunjuk `/tmp/rustdoctest...`',
            'Doc test di-compile di folder sementara',
            'Cari blok contoh lewat nama test, bukan lewat lokasi panic',
          ],
          [
            'Keterangan Finished masih unoptimized',
            '`[profile.dev]` ditulis di file atau bagian yang salah',
            'Tulis di `Cargo.toml` package itu, sebagai bagian tersendiri',
          ],
        ],
      ),
      p(
        'Baris ketiga paling sering membingungkan pertama kali. Begitu terbiasa membaca nama doc test, lokasi panic di folder sementara itu bisa diabaikan.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengukur kecepatan program dari build `dev`',
            'Itu yang dijalankan `cargo run`',
            'Build `dev` tanpa optimisasi, ukur dengan `--release`',
          ],
          [
            'Memakai `//` untuk menjelaskan fungsi publik',
            'Sama-sama komentar',
            'Hanya `///` dan `//!` yang masuk dokumentasi HTML',
          ],
          [
            'Menulis contoh tanpa nama crate, `kembalian(...)`',
            'Di dalam crate memang begitu',
            'Doc test adalah program terpisah, jadi butuh `kasir::kembalian`',
          ],
          [
            'Mengira `cargo publish` bisa dibatalkan',
            'Seperti commit yang bisa di-revert',
            'Versi yang terbit permanen, hanya bisa di-yank',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga ditolak saat doc test di-compile, dengan `E0425`, fungsi `kembalian` tidak ditemukan di scope ini. Ingat sudut pandangnya, contoh di dokumentasi ditulis untuk orang yang memakai library-mu dari luar.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Library kasir makin besar, dan Dimas ingin memecahnya menjadi beberapa crate yang dikembangkan bersama. Sub-bab 6.2 membahas workspace, beberapa package dengan satu `Cargo.lock` dan satu folder `target`.',
      ),

      references(
        {
          label: 'Customizing Builds with Release Profiles',
          href: 'https://doc.rust-lang.org/stable/book/ch14-01-release-profiles.html',
          source: 'The Rust Programming Language',
          note: 'Profile dev dan release, opt-level, dan mengubahnya di Cargo.toml',
        },
        {
          label: 'Publishing a Crate to Crates.io',
          href: 'https://doc.rust-lang.org/stable/book/ch14-02-publishing-to-crates-io.html',
          source: 'The Rust Programming Language',
          note: 'Documentation comment, bagian yang umum, doc test, cargo doc, dan cargo publish',
        },
      ),
    ],
  ),
  written(
    'workspace',
    'Workspace',
    11,
    'Beberapa package yang dikembangkan bersama dalam satu workspace Cargo, Cargo.toml tanpa bagian package, cargo new yang otomatis menambah anggota workspace, satu Cargo.lock dan satu folder target untuk semua anggota, path dependency antar package, cargo run dan cargo test dengan pilihan p, serta E0432 saat package memakai package lain tanpa menyatakan dependency-nya.',
    [
      p(
        'Di Rust Menengah Bab 3, package `kopi-pagi` berisi satu library crate dan satu binary crate. Kini kode Kopi Pagi bertambah, perhitungan pajak dipakai kasir, laporan omzet, dan kelak aplikasi pesan antar. Memasukkan semuanya ke satu library membuatnya makin gemuk, tetapi memisahkannya menjadi project yang benar-benar terpisah membuat setiap project meng-compile ulang bagian yang sama dan bisa memakai versi dependency yang berbeda-beda.',
      ),
      p(
        'Rust Book menyebut Cargo punya fitur untuk situasi ini, workspace, sekumpulan package yang dikembangkan bersama. Sub-bab ini membangun workspace kecil berisi kasir dan perhitungan pajak, dengan kode sesederhana mungkin supaya perhatian tertuju pada strukturnya, seperti saran Rust Book.',
      ),

      terms(
        {
          term: 'workspace',
          meaning:
            'Sekumpulan package yang berbagi satu `Cargo.lock` dan satu folder hasil compile. Rust Book menyebut ini membuat semua anggota memakai versi dependency yang sama dan tidak saling meng-compile ulang.',
        },
        {
          term: 'anggota workspace',
          meaning:
            'Package yang terdaftar di kunci `members` pada `Cargo.toml` puncak workspace. Setiap anggota tetap punya `Cargo.toml`-nya sendiri.',
        },
        {
          term: 'path dependency',
          meaning:
            'Dependency yang menunjuk ke package di folder lokal, ditulis `hitung = { path = "../hitung" }`, bukan ke crates.io. Rust Book menegaskan Cargo tidak menganggap anggota workspace otomatis saling bergantung, jadi hubungan ini harus ditulis.',
        },
        {
          term: '`-p`',
          meaning:
            'Pilihan untuk menyebut package mana yang dikerjakan perintah Cargo di dalam workspace, misalnya `cargo run -p kasir`. Huruf p dari package.',
        },
      ),

      h2('1. Membuat workspace'),
      p(
        'Workspace dimulai dari sebuah folder dengan `Cargo.toml` yang tidak punya bagian `[package]`. Isinya bagian `[workspace]`, dan Rust Book menambahkan `resolver = "3"` supaya Cargo memakai algoritma pemilihan versi dependency yang terbaru.',
      ),
      code(
        'text',
        `
        $ mkdir kopi-pagi
        $ cd kopi-pagi
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'toml',
        `
        [workspace]
        resolver = "3"
        `,
        { filename: 'Cargo.toml' },
      ),
      p('Lalu buat dua package di dalamnya, `kasir` sebagai program dan `hitung` sebagai library.'),
      code(
        'text',
        `
        $ cargo new kasir
            Creating binary (application) \`kasir\` package
              Adding \`kasir\` as member of workspace at \`/home/dimas/belajar-rust/kopi-pagi\`
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cargo new hitung --lib
            Creating library \`hitung\` package
              Adding \`hitung\` as member of workspace at \`/home/dimas/belajar-rust/kopi-pagi\`
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cat Cargo.toml
        [workspace]
        resolver = "3"
        members = ["hitung","kasir"]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Setiap `cargo new` mencetak satu baris tambahan, Adding sebagai anggota workspace. Rust Book menjelaskan bahwa `cargo new` di dalam workspace otomatis menambahkan package baru ke kunci `members`, dan `cat` membuktikannya, kini ada `members` berisi kedua package.',
      ),

      h2('2. Package yang memakai package lain'),
      p(
        'Library `hitung` berisi satu fungsi pajak 10 persen beserta unit test-nya, seperti di Rust Menengah Bab 5.',
      ),
      code(
        'rust',
        `
        pub fn tambah_pajak(harga: u32) -> u32 {
            harga + harga / 10
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn pajak_sepuluh_persen() {
                assert_eq!(tambah_pajak(22_000), 24_200);
            }
        }
        `,
        { filename: 'hitung/src/lib.rs' },
      ),
      p(
        'Program `kasir` ingin memakainya. Rust Book menekankan bahwa Cargo tidak menganggap anggota workspace saling bergantung, jadi `kasir` harus menyatakannya sendiri di `Cargo.toml` miliknya, dengan path dependency yang menunjuk ke folder `hitung`.',
      ),
      code(
        'toml',
        `
        [package]
        name = "kasir"
        version = "0.1.0"
        edition = "2024"

        [dependencies]
        hitung = { path = "../hitung" }
        `,
        { filename: 'kasir/Cargo.toml' },
      ),
      code(
        'rust',
        `
        use hitung::tambah_pajak;

        fn main() {
            let latte = 22_000;
            println!("Latte dengan pajak: {}", tambah_pajak(latte));
        }
        `,
        { filename: 'kasir/src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling hitung v0.1.0 (/home/dimas/belajar-rust/kopi-pagi/hitung)
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kopi-pagi/kasir)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.13s
        $ ls
        Cargo.lock  Cargo.toml  hitung  kasir  target
        $ ls kasir
        Cargo.toml  src
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1. Urutan baris Compiling dari Cargo bisa berbeda setiap kali dijalankan.',
        },
      ),
      p(
        'Satu `cargo build` di puncak workspace meng-compile kedua package. Urutan baris Compiling bisa berbeda karena Cargo meng-compile beberapa package sekaligus, seperti disebut kapsinya. `ls` menunjukkan hal yang dijelaskan Rust Book. Hanya ada satu `Cargo.lock` dan satu folder `target`, di puncak workspace, dan folder `kasir` tidak punya `target` sendiri. Alasannya, anggota workspace memang dimaksudkan saling bergantung. Bila setiap package punya `target` sendiri, setiap package harus meng-compile ulang package lain ke foldernya masing-masing.',
      ),

      h2('3. Menjalankan dan menguji satu package'),
      p(
        'Workspace ini punya satu program, tetapi workspace yang lebih besar bisa punya beberapa. Rust Book memakai pilihan `-p` untuk menyebut package yang dimaksud.',
      ),
      code(
        'text',
        `
        $ cargo run -p kasir
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.01s
             Running \`target/debug/kasir\`
        Latte dengan pajak: 24200
        $ cargo test -p hitung
           Compiling hitung v0.1.0 (/home/dimas/belajar-rust/kopi-pagi/hitung)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running unittests src/lib.rs (target/debug/build/hitung/aa2a45e00c327c9d/out/hitung-aa2a45e00c327c9d)

        running 1 test
        test tests::pajak_sepuluh_persen ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests hitung

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`cargo run -p kasir` menjalankan `kasir/src/main.rs`, yang memakai `tambah_pajak` dari `hitung`, sehingga latte 22.000 menjadi 24.200. Tidak ada baris Compiling, karena semuanya sudah di-compile oleh `cargo build` tadi. `cargo test -p hitung` hanya menjalankan test milik `hitung`, satu unit test dan bagian Doc-tests yang kosong.',
      ),
      p(
        'Rust Book juga membahas dependency dari crates.io di workspace. Bila `hitung` dan `kasir` sama-sama memakai rand, keduanya harus menuliskannya di `Cargo.toml` masing-masing, tetapi Cargo memilih satu versi untuk keduanya dan mencatatnya di satu `Cargo.lock` itu. Dengan begitu semua anggota selalu cocok satu sama lain. Package yang tidak menuliskan rand tidak bisa memakainya, walaupun package lain di workspace yang sama memakainya, dan error-nya mirip dengan studi kasus di bawah.',
      ),
      table(
        ['Perintah di puncak workspace', 'Yang dikerjakan'],
        [
          ['`cargo build`', 'Compile semua anggota'],
          ['`cargo run -p kasir`', 'Jalankan program milik package kasir'],
          ['`cargo test -p hitung`', 'Jalankan test milik package hitung saja'],
          ['`cargo test`', 'Jalankan test semua anggota'],
        ],
      ),
      p('Baris terakhir dibuktikan di bagian Coba sendiri.'),

      h2('Coba sendiri'),
      p(
        'Jalankan `cargo test` tanpa `-p` di puncak workspace. Apakah ia menjalankan test `hitung` saja, karena hanya `hitung` yang punya test, atau memeriksa semua package? Tebak dulu.',
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kopi-pagi/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running unittests src/lib.rs (target/debug/build/hitung/aa2a45e00c327c9d/out/hitung-aa2a45e00c327c9d)

        running 1 test
        test tests::pajak_sepuluh_persen ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

             Running unittests src/main.rs (target/debug/build/kasir/984988b4d4ab660f/out/kasir-984988b4d4ab660f)

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests hitung

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Semua package diperiksa. Ada bagian untuk unit test `hitung`, bagian untuk `kasir/src/main.rs` yang berisi nol test, dan Doc-tests milik `hitung`. Package `kasir` di-compile ulang dalam mode test, karena profile `test` berbeda dari profile `dev`. Rust Book menyebut bentuk ini cara cepat memastikan perubahan di satu package tidak merusak package lain di workspace yang sama.',
      ),

      h2('Rangkuman'),
      ul(
        'Workspace adalah sekumpulan package dengan satu `Cargo.lock` dan satu folder `target`.',
        '`Cargo.toml` puncak workspace berisi bagian `[workspace]`, tanpa `[package]`, dan `cargo new` di dalamnya otomatis menambah `members`.',
        'Anggota workspace tidak otomatis saling bergantung, hubungan ditulis sebagai path dependency, `hitung = { path = "../hitung" }`.',
        '`-p` memilih package untuk `cargo run` dan `cargo test`, dan `cargo test` tanpa `-p` menguji semua anggota.',
        'Dependency dari crates.io ditulis di setiap package yang memakainya, tetapi versinya disatukan di satu `Cargo.lock`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina menambah package ketiga, `laporan`, untuk menghitung omzet harian dengan pajak. Ia sudah melihat `kasir` memakai `hitung`, jadi ia langsung menulis `use hitung::tambah_pajak;`.',
      ),
      code(
        'text',
        `
        $ cargo new laporan
            Creating binary (application) \`laporan\` package
              Adding \`laporan\` as member of workspace at \`/home/dimas/belajar-rust/kopi-pagi\`
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        use hitung::tambah_pajak;

        fn main() {
            let penjualan = [22_000, 18_000, 12_000];
            let total: u32 = penjualan.iter().map(|&harga| tambah_pajak(harga)).sum();
            println!("Omzet hari ini dengan pajak: {total}");
        }
        `,
        { filename: 'laporan/src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run -p laporan
           Compiling laporan v0.1.0 (/home/dimas/belajar-rust/kopi-pagi/laporan)
        error[E0432]: unresolved import \`hitung\`
         --> laporan/src/main.rs:1:5
          |
        1 | use hitung::tambah_pajak;
          |     ^^^^^^ use of unresolved module or unlinked crate \`hitung\`
          |
          = help: if you wanted to use a crate named \`hitung\`, use \`cargo add hitung\` to add it to your \`Cargo.toml\`

        For more information about this error, try \`rustc --explain E0432\`.
        error: could not compile \`laporan\` (bin "laporan") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0432`, import `hitung` tidak dikenal, dengan label "use of unresolved module or unlinked crate", module yang tidak dikenal atau crate yang tidak tertaut. Package `hitung` ada di workspace yang sama, bahkan sudah di-compile, tetapi `laporan` tidak pernah menyatakan bergantung padanya. Ingat kalimat Rust Book, Cargo tidak menganggap anggota workspace saling bergantung.',
      ),
      p(
        'Saran `help` menyarankan `cargo add hitung`, yang akan mencari crate bernama hitung di crates.io. Itu bukan yang dimaksud, karena `hitung` milik kita sendiri dan ada di folder sebelah. Perbaikan yang benar adalah path dependency seperti milik `kasir`.',
      ),
      code(
        'toml',
        `
        [package]
        name = "laporan"
        version = "0.1.0"
        edition = "2024"

        [dependencies]
        hitung = { path = "../hitung" }
        `,
        { filename: 'laporan/Cargo.toml' },
      ),
      code(
        'text',
        `
        $ cargo run -p laporan
           Compiling laporan v0.1.0 (/home/dimas/belajar-rust/kopi-pagi/laporan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/laporan\`
        Omzet hari ini dengan pajak: 57200
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Omzet tiga menu, 22.000, 18.000, dan 12.000, dengan pajak masing-masing menjadi 57.200. `hitung` tidak di-compile ulang, hanya `laporan`, karena folder `target` dipakai bersama. Satu kebiasaan baik dari kasus ini, setiap kali menulis `use` untuk crate baru, periksa dulu `Cargo.toml` package yang sedang ditulis, bukan package tetangganya.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`E0432` unresolved import, use of unresolved module or unlinked crate',
            'Package memakai anggota workspace lain tanpa path dependency',
            'Tambahkan `nama = { path = "../nama" }` di `Cargo.toml` package itu',
          ],
          [
            'Saran `help` cargo add untuk crate milik sendiri',
            'Compiler tidak tahu crate itu ada di folder sebelah',
            'Abaikan saran itu, pakai path dependency',
          ],
          [
            '`package ID specification hitungan did not match any packages`',
            'Nama di `-p` salah ketik, misalnya hitungan, atau package belum terdaftar di `members`',
            'Ikuti saran `help` yang menyebut nama yang mirip, dan periksa daftar `members`',
          ],
        ],
      ),
      p(
        'Baris kedua layak diingat. Saran compiler biasanya tepat, tetapi compiler tidak melihat struktur workspace-mu. Bila saran itu akan mengunduh sesuatu dari internet untuk kode yang ada di depan matamu, berhenti dan pikirkan lagi.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira semua anggota workspace saling bisa memakai',
            'Satu folder, satu `Cargo.lock`',
            'Setiap hubungan harus ditulis sebagai dependency',
          ],
          [
            'Menulis bagian `[package]` di `Cargo.toml` puncak workspace',
            'Setiap `Cargo.toml` biasanya punya',
            'Puncak workspace ini hanya berisi `[workspace]`',
          ],
          [
            'Menjalankan `cargo run` tanpa `-p` di workspace berisi banyak program',
            'Di project biasa selalu berhasil',
            'Cargo menolak dengan could not determine which binary to run, sebut programnya dengan `-p` atau `--bin`',
          ],
          [
            'Mencari hasil compile di `kasir/target`',
            'Project biasa menaruhnya di sana',
            'Semua hasil ada di `target` puncak workspace',
          ],
        ],
      ),
      p(
        'Kesalahan pertama adalah inti studi kasus tadi. Workspace menyatukan cara compile dan versi dependency, bukan izin saling memakai. Izin itu tetap ditulis satu per satu.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Semua alat sudah lengkap. Sub-bab 6.3 memulai praktik akhir mengikuti proyek akhir Rust Book, server web untuk Kopi Pagi, mulai dari versi yang melayani satu pelanggan pada satu waktu.',
      ),

      references({
        label: 'Cargo Workspaces',
        href: 'https://doc.rust-lang.org/stable/book/ch14-03-cargo-workspaces.html',
        source: 'The Rust Programming Language',
        note: 'Membuat workspace, members, path dependency, cargo run dan cargo test dengan p, dan dependency dari crates.io',
      }),
    ],
  ),
  written(
    'praktik-server-satu-thread',
    'Praktik Server Web Satu Thread',
    15,
    'Bagian pertama proyek akhir Rust Book untuk toko web Kopi Pagi, TCP dan HTTP secukupnya, TcpListener yang menerima koneksi, membaca baris pertama permintaan dengan BufReader, menyusun balasan HTTP dengan status, Content-Length, dan isi file HTML, halaman 404 untuk alamat lain, contoh Cargo di folder examples yang mengirim permintaan sungguhan ke server, serta satu permintaan berisi byte rusak yang mematikan seluruh server sampai diperbaiki dengan let else.',
    [
      p(
        'Kopi Pagi ingin punya halaman web sederhana, sehingga pelanggan bisa melihat menu dari ponselnya. Rust Book menutup bukunya dengan proyek yang pas untuk itu, membangun server web dari nol hanya dengan standard library, tanpa framework. Rust Book sendiri mengakui bahwa di dunia nyata kamu akan memakai crate yang lebih lengkap, tetapi tujuannya adalah memahami cara kerjanya dan memakai hampir semua yang sudah dipelajari, dari struct dan error sampai thread dan closure.',
      ),
      p(
        'Proyek ini dibagi tiga sub-bab, mengikuti tiga bagian Rust Book. Sub-bab ini membangun server yang melayani satu pelanggan pada satu waktu. Sub-bab 6.4 membuatnya melayani banyak pelanggan sekaligus dengan thread pool, dan sub-bab 6.5 membuatnya berhenti dengan rapi. Setiap bagian dimulai dari folder baru, jadi file yang sama ditulis ulang di awal setiap sub-bab.',
      ),

      terms(
        {
          term: 'TCP',
          meaning:
            'Protokol tingkat rendah yang mengatur bagaimana data berpindah dari satu komputer ke komputer lain, tanpa peduli isinya. Rust Book menjelaskan bahwa HTTP berjalan di atas TCP.',
        },
        {
          term: 'HTTP',
          meaning:
            'Protokol permintaan dan balasan yang dipakai web. Klien, misalnya browser, mengirim permintaan berupa teks, dan server membalas dengan teks yang diawali baris status seperti `HTTP/1.1 200 OK`.',
        },
        {
          term: '`TcpListener`',
          meaning:
            'Tipe dari standard library yang mendengarkan koneksi TCP di sebuah alamat dan port, misalnya `127.0.0.1:7878`. Method `incoming` menghasilkan iterator berisi setiap koneksi yang masuk.',
        },
        {
          term: 'request line',
          meaning:
            'Baris pertama permintaan HTTP, berisi method, alamat, dan versi HTTP, seperti `GET / HTTP/1.1`. Sesudahnya ada baris-baris header, lalu satu baris kosong.',
        },
        {
          term: 'contoh Cargo',
          meaning:
            'Program di folder `examples/` yang memakai library package itu, dijalankan dengan `cargo run --example nama`. Biasanya dipakai untuk memperlihatkan cara memakai library.',
        },
      ),

      h2('1. Server yang dibuat dan cara membuktikannya'),
      p(
        'Rust Book menjalankan servernya dengan `cargo run`, lalu membuka alamat `127.0.0.1:7878` di browser. Lingkungan yang menjalankan setiap contoh di jalur ini tidak punya browser dan tidak bisa membiarkan server tetap menyala sambil menjalankan perintah lain. Karena itu susunannya sedikit berbeda dari Rust Book, tanpa mengubah servernya.',
      ),
      ul(
        '`src/main.rs` adalah server sungguhan seperti di Rust Book, mendengarkan port 7878 sampai dihentikan. Kamu bisa menjalankannya di komputermu dan membukanya di browser.',
        'Kode yang melayani pelanggan dipindah ke `src/lib.rs`, supaya bisa dipakai juga oleh program lain di package yang sama.',
        '`examples/pelanggan.rs` menyalakan server yang sama di sebuah thread, lalu bertindak sebagai pelanggan yang mengirim permintaan HTTP sungguhan lewat TCP. Keluarannya yang tampil di sub-bab ini.',
      ),
      code(
        'text',
        `
        $ cargo new kedai-web
            Creating binary (application) \`kedai-web\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kedai-web
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Server membalas dengan isi dua file HTML, satu untuk halaman utama dan satu untuk alamat yang tidak dikenal. Keduanya diletakkan di puncak package, sejajar dengan `Cargo.toml`, karena server membacanya dari folder tempat program dijalankan.',
      ),
      code(
        'html',
        `
        <!DOCTYPE html>
        <html lang="id">
          <head>
            <meta charset="utf-8">
            <title>Kopi Pagi</title>
          </head>
          <body>
            <h1>Selamat datang di Kopi Pagi</h1>
            <p>Latte 22000, Americano 18000</p>
          </body>
        </html>
        `,
        { filename: 'hello.html' },
      ),
      code(
        'html',
        `
        <!DOCTYPE html>
        <html lang="id">
          <head>
            <meta charset="utf-8">
            <title>Kopi Pagi</title>
          </head>
          <body>
            <h1>Maaf</h1>
            <p>Halaman itu tidak ada di Kopi Pagi.</p>
          </body>
        </html>
        `,
        { filename: '404.html' },
      ),

      h2('2. Mendengarkan dan membalas'),
      p(
        'Library-nya berisi dua fungsi. `jalankan` menerima koneksi satu per satu, dan `layani` membaca permintaan lalu menulis balasan. Isinya mengikuti versi akhir bagian pertama Rust Book, dengan satu tambahan, server mencetak setiap request line yang diterimanya supaya terlihat di keluaran.',
      ),
      code(
        'rust',
        `
        use std::{
            fs,
            io::{BufReader, prelude::*},
            net::{TcpListener, TcpStream},
        };

        pub fn jalankan(listener: TcpListener) {
            for stream in listener.incoming() {
                let stream = stream.unwrap();
                layani(stream);
            }
        }

        fn layani(mut stream: TcpStream) {
            let buf_reader = BufReader::new(&stream);
            let request_line = buf_reader.lines().next().unwrap().unwrap();
            println!("Permintaan: {request_line}");

            let (status_line, filename) = if request_line == "GET / HTTP/1.1" {
                ("HTTP/1.1 200 OK", "hello.html")
            } else {
                ("HTTP/1.1 404 NOT FOUND", "404.html")
            };

            let contents = fs::read_to_string(filename).unwrap();
            let length = contents.len();

            let response = format!("{status_line}\\r\\nContent-Length: {length}\\r\\n\\r\\n{contents}");

            stream.write_all(response.as_bytes()).unwrap();
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        use std::net::TcpListener;

        fn main() {
            let listener = TcpListener::bind("127.0.0.1:7878").unwrap();
            kedai_web::jalankan(listener);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      p(
        '`main` mengikat `TcpListener` ke alamat `127.0.0.1:7878`. Rust Book menjelaskan bahwa 127.0.0.1 berarti komputer ini sendiri, dan 7878 adalah port. Port itu dipilih karena biasanya tidak dipakai untuk HTTP, sehingga tidak bentrok dengan server web lain di komputermu, dan karena 7878 adalah kata rust bila diketik di tombol telepon. `bind` mengembalikan `Result` karena bisa gagal, misalnya port sudah dipakai, dan untuk sekarang `unwrap` cukup. Sesudah itu `main` menyerahkan listener ke `jalankan`.',
      ),
      code(
        'rust',
        `
        pub fn jalankan(listener: TcpListener) {
            for stream in listener.incoming() {
                let stream = stream.unwrap();
                layani(stream);
            }
        }
        `,
      ),
      p(
        '`incoming` menghasilkan iterator koneksi. Rust Book menjelaskan bahwa yang dihasilkan sebenarnya percobaan koneksi, karena koneksi bisa gagal, jadi setiap nilainya `Result`. Perulangan ini tidak pernah selesai, ia menunggu koneksi berikutnya selamanya, sehingga server menyala sampai dihentikan dengan ctrl dan C.',
      ),
      code(
        'rust',
        `
        fn layani(mut stream: TcpStream) {
            let buf_reader = BufReader::new(&stream);
            let request_line = buf_reader.lines().next().unwrap().unwrap();
            println!("Permintaan: {request_line}");
        `,
      ),
      p(
        '`BufReader` dari standard library membuat stream bisa dibaca per baris. Server hanya butuh baris pertama, request line, jadi cukup `lines().next()`. Rust Book memakai dua `unwrap` di sini, satu untuk `Option` dari `next` dan satu untuk `Result` dari pembacaan baris. Dua `unwrap` itu akan menjadi bahan studi kasus.',
      ),
      code(
        'rust',
        `
            let (status_line, filename) = if request_line == "GET / HTTP/1.1" {
                ("HTTP/1.1 200 OK", "hello.html")
            } else {
                ("HTTP/1.1 404 NOT FOUND", "404.html")
            };

            let contents = fs::read_to_string(filename).unwrap();
            let length = contents.len();

            let response = format!("{status_line}\\r\\nContent-Length: {length}\\r\\n\\r\\n{contents}");

            stream.write_all(response.as_bytes()).unwrap();
        `,
      ),
      p(
        'Balasan HTTP adalah teks dengan bentuk tetap. Baris status seperti `HTTP/1.1 200 OK`, lalu header, di sini `Content-Length` yang menyebut panjang isi dalam byte, lalu satu baris kosong, lalu isinya. Rust Book menekankan bahwa setiap baris HTTP diakhiri `\\r\\n`, carriage return dan line feed, bukan sekadar baris baru. Permintaan `GET /` dibalas halaman utama, selain itu halaman 404. `write_all` mengirim seluruh balasan, sebagai byte, lewat stream yang sama.',
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.24s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Server sudah ter-compile. Di komputermu, `cargo run` akan menyalakannya, dan membuka `http://127.0.0.1:7878` di browser akan menampilkan halaman Selamat datang di Kopi Pagi. Lingkungan jalur ini tidak menjalankan langkah browser itu. Yang dijalankan di sini adalah bagian 3.',
      ),

      h2('3. Pelanggan yang mengirim permintaan'),
      p(
        'Contoh Cargo diletakkan di folder `examples/`. Ia memakai library `kedai_web` seperti program lain, dan dijalankan dengan `cargo run --example pelanggan`.',
      ),
      code(
        'rust',
        `
        use std::{
            io::prelude::*,
            net::{SocketAddr, TcpListener, TcpStream},
            thread,
        };

        fn kirim(alamat: SocketAddr, baris_permintaan: &str) -> String {
            let mut stream = TcpStream::connect(alamat).unwrap();
            write!(stream, "{baris_permintaan}\\r\\nHost: kopi-pagi\\r\\n\\r\\n").unwrap();
            let mut balasan = String::new();
            stream.read_to_string(&mut balasan).unwrap();
            balasan
        }

        fn main() {
            let listener = TcpListener::bind("127.0.0.1:0").unwrap();
            let alamat = listener.local_addr().unwrap();
            thread::spawn(move || kedai_web::jalankan(listener));

            for baris in ["GET / HTTP/1.1", "GET /menu HTTP/1.1"] {
                println!("--- Pelanggan mengirim {baris}");
                print!("{}", kirim(alamat, baris));
            }
        }
        `,
        { filename: 'examples/pelanggan.rs' },
      ),
      p(
        'Alamat `127.0.0.1:0` meminta sistem operasi memilihkan port yang sedang kosong, dan `local_addr` memberi tahu port mana yang dipilih. Server dijalankan dengan `jalankan` yang sama di sebuah thread dari Bab 2. Fungsi `kirim` membuka koneksi TCP ke server, menulis permintaan HTTP yang diakhiri baris kosong, lalu membaca seluruh balasan dengan `read_to_string` sampai server menutup koneksi.',
      ),
      code(
        'text',
        `
        $ cargo run --example pelanggan
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running \`target/debug/examples/pelanggan\`
        --- Pelanggan mengirim GET / HTTP/1.1
        Permintaan: GET / HTTP/1.1
        HTTP/1.1 200 OK
        Content-Length: 216

        <!DOCTYPE html>
        <html lang="id">
          <head>
            <meta charset="utf-8">
            <title>Kopi Pagi</title>
          </head>
          <body>
            <h1>Selamat datang di Kopi Pagi</h1>
            <p>Latte 22000, Americano 18000</p>
          </body>
        </html>
        --- Pelanggan mengirim GET /menu HTTP/1.1
        Permintaan: GET /menu HTTP/1.1
        HTTP/1.1 404 NOT FOUND
        Content-Length: 200

        <!DOCTYPE html>
        <html lang="id">
          <head>
            <meta charset="utf-8">
            <title>Kopi Pagi</title>
          </head>
          <body>
            <h1>Maaf</h1>
            <p>Halaman itu tidak ada di Kopi Pagi.</p>
          </body>
        </html>
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Keluaran ini memperlihatkan kedua sisi. Baris Permintaan dicetak oleh server di thread-nya, dan sisanya adalah balasan yang diterima pelanggan, persis seperti yang diterima browser. Permintaan `/` dibalas `200 OK` dengan `Content-Length` 216 dan isi `hello.html`. Permintaan `/menu` dibalas `404 NOT FOUND` dengan isi `404.html`. Browser menampilkan bagian sesudah baris kosong sebagai halaman web, dan memakai baris status serta header untuk memahaminya.',
      ),
      p(
        'Urutan keluarannya tetap di setiap jalan, karena pelanggan menunggu balasan lengkap sebelum mengirim permintaan berikutnya, dan server mencetak request line sebelum menulis balasan. Server ini hanya punya satu thread untuk melayani, jadi ia memang melayani satu pelanggan pada satu waktu. Akibatnya dibahas di sub-bab 6.4.',
      ),

      h2('Coba sendiri'),
      p(
        'Server membandingkan request line dengan teks `"GET / HTTP/1.1"` secara utuh. Bagaimana kalau pelanggan mengirim `POST /`, atau `GET /` dengan HTTP versi 1.0? Halaman utama atau 404? Tebak dulu.',
      ),
      code(
        'rust',
        `
        use std::{
            io::prelude::*,
            net::{SocketAddr, TcpListener, TcpStream},
            thread,
        };

        fn kirim(alamat: SocketAddr, baris_permintaan: &str) -> String {
            let mut stream = TcpStream::connect(alamat).unwrap();
            write!(stream, "{baris_permintaan}\\r\\nHost: kopi-pagi\\r\\n\\r\\n").unwrap();
            let mut balasan = String::new();
            stream.read_to_string(&mut balasan).unwrap();
            balasan
        }

        fn main() {
            let listener = TcpListener::bind("127.0.0.1:0").unwrap();
            let alamat = listener.local_addr().unwrap();
            thread::spawn(move || kedai_web::jalankan(listener));

            for baris in ["POST / HTTP/1.1", "GET / HTTP/1.0"] {
                let balasan = kirim(alamat, baris);
                println!("Balasan untuk {baris}: {}", balasan.lines().next().unwrap());
            }
        }
        `,
        { filename: 'examples/coba.rs' },
      ),
      code(
        'text',
        `
        $ cargo run --example coba
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.18s
             Running \`target/debug/examples/coba\`
        Permintaan: POST / HTTP/1.1
        Balasan untuk POST / HTTP/1.1: HTTP/1.1 404 NOT FOUND
        Permintaan: GET / HTTP/1.0
        Balasan untuk GET / HTTP/1.0: HTTP/1.1 404 NOT FOUND
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Keduanya 404. Perbandingan `==` pada string mencocokkan setiap karakter, jadi beda method atau beda versi sudah cukup untuk dianggap alamat lain. Server sungguhan memecah request line menjadi method, alamat, dan versi, lalu memeriksa masing-masing. Untuk Kopi Pagi yang hanya menampilkan menu, pencocokan utuh ini cukup.',
      ),

      h2('Rangkuman'),
      ul(
        'HTTP berjalan di atas TCP. Permintaan dan balasan adalah teks dengan bentuk tetap, setiap barisnya diakhiri `\\r\\n`.',
        '`TcpListener::bind` mendengarkan sebuah alamat, dan `incoming` menghasilkan setiap koneksi yang masuk sebagai `Result`.',
        '`BufReader` dan `lines().next()` membaca request line, dan balasan disusun dari baris status, `Content-Length`, baris kosong, dan isi.',
        'Alamat `127.0.0.1:0` meminta port kosong, berguna untuk server yang dinyalakan di dalam program lain.',
        'Contoh Cargo di `examples/` dijalankan dengan `cargo run --example nama`.',
        'Server ini melayani satu koneksi pada satu waktu.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Beberapa hari sesudah halaman menu online, server Kopi Pagi tiba-tiba tidak bisa diakses. Dimas menduga ada program yang mengirim sesuatu yang aneh. Ia menulis contoh yang meniru kejadian itu, satu pelanggan iseng mengirim byte yang bukan teks, lalu pelanggan biasa mencoba membuka halaman utama.',
      ),
      code(
        'rust',
        `
        use std::{
            io::prelude::*,
            net::{SocketAddr, TcpListener, TcpStream},
            thread,
            time::Duration,
        };

        fn kirim(alamat: SocketAddr, permintaan: &[u8]) -> std::io::Result<String> {
            let mut stream = TcpStream::connect(alamat)?;
            stream.write_all(permintaan)?;
            let mut balasan = String::new();
            stream.read_to_string(&mut balasan)?;
            Ok(balasan)
        }

        fn main() {
            let listener = TcpListener::bind("127.0.0.1:0").unwrap();
            let alamat = listener.local_addr().unwrap();
            thread::spawn(move || kedai_web::jalankan(listener));

            println!("Pelanggan iseng mengirim byte yang bukan teks");
            let _ = kirim(alamat, b"\\xff\\xfe\\r\\n\\r\\n");
            thread::sleep(Duration::from_millis(200));

            match kirim(alamat, b"GET / HTTP/1.1\\r\\nHost: kopi-pagi\\r\\n\\r\\n") {
                Ok(balasan) => println!(
                    "Pelanggan berikutnya dilayani: {}",
                    balasan.lines().next().unwrap()
                ),
                Err(e) => println!("Pelanggan berikutnya gagal: {e}"),
            }
        }
        `,
        { filename: 'examples/rusak.rs' },
      ),
      code(
        'text',
        `
        $ cargo run --example rusak
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running \`target/debug/examples/rusak\`
        Pelanggan iseng mengirim byte yang bukan teks

        thread '<unnamed>' (801) panicked at src/lib.rs:16:59:
        called \`Result::unwrap()\` on an \`Err\` value: Error { kind: InvalidData, message: "stream did not contain valid UTF-8" }
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        Pelanggan berikutnya gagal: Connection refused (os error 111)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Thread server panic di `src/lib.rs` baris 16, di `unwrap` kedua, dengan error `InvalidData`, stream tidak berisi UTF-8 yang sah. Byte `\\xff` dan `\\xfe` tidak pernah muncul di teks UTF-8, jadi `lines` gagal membacanya sebagai `String`. Akibatnya jauh lebih buruk daripada satu pelanggan gagal dilayani. Panic menghentikan thread server, listener ikut dilepas, dan pelanggan berikutnya ditolak dengan Connection refused. Satu permintaan rusak mematikan toko untuk semua orang.',
      ),
      p(
        '`unwrap` di Rust Book dipakai supaya contoh tetap pendek, dan Rust Book sendiri menyebut program untuk produksi perlu menangani error ini dengan lebih baik. Permintaan yang tidak bisa dibaca bukan kejadian mustahil, ia datang dari luar, dari siapa saja. Perbaikannya memakai `let else` dari sub-bab 4.4. Bila baris pertama tidak ada atau tidak bisa dibaca, abaikan permintaan itu dan kembali.',
      ),
      code(
        'rust',
        `
        use std::{
            fs,
            io::{BufReader, prelude::*},
            net::{TcpListener, TcpStream},
        };

        pub fn jalankan(listener: TcpListener) {
            for stream in listener.incoming() {
                let stream = stream.unwrap();
                layani(stream);
            }
        }

        fn layani(mut stream: TcpStream) {
            let buf_reader = BufReader::new(&stream);
            let Some(Ok(request_line)) = buf_reader.lines().next() else {
                println!("Permintaan rusak diabaikan");
                return;
            };
            println!("Permintaan: {request_line}");

            let (status_line, filename) = if request_line == "GET / HTTP/1.1" {
                ("HTTP/1.1 200 OK", "hello.html")
            } else {
                ("HTTP/1.1 404 NOT FOUND", "404.html")
            };

            let contents = fs::read_to_string(filename).unwrap();
            let length = contents.len();

            let response = format!("{status_line}\\r\\nContent-Length: {length}\\r\\n\\r\\n{contents}");

            stream.write_all(response.as_bytes()).unwrap();
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo run --example rusak
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.16s
             Running \`target/debug/examples/rusak\`
        Pelanggan iseng mengirim byte yang bukan teks
        Permintaan rusak diabaikan
        Permintaan: GET / HTTP/1.1
        Pelanggan berikutnya dilayani: HTTP/1.1 200 OK
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Permintaan rusak kini diabaikan dengan satu baris pesan, server tetap hidup, dan pelanggan berikutnya dilayani dengan `200 OK`. Pattern `Some(Ok(request_line))` menangani dua kemungkinan gagal sekaligus, `None` bila koneksi ditutup tanpa mengirim apa pun, dan `Err` bila isinya bukan teks. Pelajaran yang lebih luas, setiap data yang datang dari jaringan harus diperlakukan sebagai input yang bisa salah, bukan input yang dijamin benar.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`stream did not contain valid UTF-8` di `src/lib.rs`',
            'Permintaan berisi byte yang bukan teks, lalu di-`unwrap`',
            'Tangani `None` dan `Err` dengan `let else`, lalu abaikan permintaan itu',
          ],
          [
            'Connection refused (os error 111)',
            'Tidak ada yang mendengarkan alamat itu, server mati atau belum menyala',
            'Cari penyebab server berhenti, sering kali panic sebelumnya',
          ],
          [
            '`Address already in use` di `src/main.rs`',
            'Port 7878 sudah dipakai, misalnya server lama masih menyala',
            'Hentikan server lama, atau pakai port lain',
          ],
          [
            'panicked, No such file or directory',
            'Program dijalankan dari folder yang tidak berisi `hello.html`',
            'Jalankan dari puncak package, tempat file HTML berada',
          ],
        ],
      ),
      p(
        'Baris kedua sering disalahpahami sebagai masalah jaringan. Di server satu thread seperti ini, penyebabnya hampir selalu panic yang terjadi lebih dulu, jadi baca keluaran di atasnya.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis balasan dengan `\\n` saja',
            'Baris baru biasa di mana-mana',
            'HTTP mewajibkan `\\r\\n` di setiap baris',
          ],
          [
            'Lupa baris kosong sebelum isi balasan',
            'Header dan isi terasa bisa langsung bersambung',
            'Klien tidak tahu di mana header berakhir',
          ],
          [
            'Membiarkan `unwrap` pada data dari jaringan',
            'Contoh di buku memakainya',
            'Satu permintaan rusak mematikan server',
          ],
          [
            'Menghitung `Content-Length` dalam jumlah karakter',
            'Panjang teks biasanya dihitung per huruf',
            'Satuannya byte, dan `len` pada `String` memang menghitung byte',
          ],
        ],
      ),
      p(
        'Kesalahan keempat aman di sini karena kode memakai `contents.len()`, yang menghitung byte, seperti di Rust Menengah sub-bab 1.3 tentang UTF-8. Bila halaman berisi huruf beraksen, jumlah byte dan jumlah karakter berbeda, dan `Content-Length` harus jumlah byte.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Server ini melayani satu pelanggan pada satu waktu. Sub-bab 6.4 memperlihatkan akibatnya saat satu permintaan lambat, lalu membangun thread pool supaya pelanggan lain tidak ikut menunggu.',
      ),

      references(
        {
          label: 'Building a Single-Threaded Web Server',
          href: 'https://doc.rust-lang.org/stable/book/ch21-01-single-threaded.html',
          source: 'The Rust Programming Language',
          note: 'TCP dan HTTP, TcpListener, membaca request line, menyusun balasan, dan halaman 404',
        },
        {
          label: 'Final Project: Building a Multithreaded Web Server',
          href: 'https://doc.rust-lang.org/stable/book/ch21-00-final-project-a-web-server.html',
          source: 'The Rust Programming Language',
          note: 'Rencana proyek akhir dan alasan membangunnya tanpa framework',
        },
        {
          label: 'Struct TcpListener',
          href: 'https://doc.rust-lang.org/stable/std/net/struct.TcpListener.html',
          source: 'Rust standard library',
          note: 'bind, incoming, dan local_addr',
        },
      ),
    ],
  ),
  written(
    'praktik-thread-pool',
    'Praktik Thread Pool',
    18,
    'Bagian kedua proyek akhir Rust Book, permintaan lambat di alamat sleep yang membuat pelanggan lain ikut menunggu, kenapa tidak membuat satu thread untuk setiap permintaan, thread pool dengan jumlah worker tetap, channel dan Arc berisi Mutex untuk membagikan pekerjaan, type alias Job berisi Box dyn FnOnce, assert yang menolak pool tanpa worker, serta while let yang menahan lock selama pekerjaan berjalan sehingga antrean kembali berurutan.',
    [
      p(
        'Server dari sub-bab 6.3 melayani pelanggan satu per satu. Selama setiap permintaan selesai dalam sekejap, tidak ada yang sadar. Tetapi bayangkan satu permintaan butuh waktu lama, misalnya halaman laporan yang menghitung omzet setahun. Selama permintaan itu diproses, pelanggan lain yang hanya ingin melihat menu ikut menunggu, persis seperti antrean kasir yang macet karena satu pelanggan membayar dengan uang receh.',
      ),
      p(
        'Rust Book meniru permintaan lambat dengan alamat `/sleep` yang sengaja tidur sebelum membalas. Rust Book memakai lima detik, sub-bab ini memakai satu detik supaya contoh selesai cepat, dan perbedaannya tetap jelas terlihat. Sub-bab ini membuktikan masalahnya, lalu membangun thread pool persis seperti Rust Book.',
      ),

      terms(
        {
          term: 'thread pool',
          meaning:
            'Sekelompok thread yang sudah dibuat dan siap menerima pekerjaan. Rust Book menjelaskan bahwa saat pekerjaan baru datang, satu thread di pool mengerjakannya, sementara thread lain tetap siap untuk pekerjaan berikutnya.',
        },
        {
          term: 'worker',
          meaning:
            'Satu thread di dalam pool beserta nomornya. Setiap worker terus menunggu pekerjaan dari antrean, mengerjakannya, lalu menunggu lagi.',
        },
        {
          term: 'job',
          meaning:
            "Satu pekerjaan yang dikirim ke pool, berupa closure. Di sini tipenya type alias `Job`, yaitu `Box<dyn FnOnce() + Send + 'static>`, gabungan trait object dari sub-bab 4.1 dan type alias dari sub-bab 5.3.",
        },
        {
          term: 'DoS',
          meaning:
            'Denial of service, serangan yang membuat layanan tidak bisa dipakai dengan menghabiskan sumber dayanya, misalnya mengirim jutaan permintaan sekaligus.',
        },
        {
          term: '`MutexGuard`',
          meaning:
            'Nilai yang dikembalikan `lock` milik `Mutex` dari sub-bab 2.4. Selama nilai ini hidup, lock tetap dipegang. Rust Book menegaskan bahwa `Mutex` tidak punya method unlock, lock dilepas saat guard-nya di-drop.',
        },
      ),

      h2('1. Satu permintaan lambat'),
      p(
        'Mulai dari folder baru, dengan file HTML dan `src/main.rs` yang sama seperti sub-bab 6.3. Library-nya memakai versi yang sudah diperbaiki dengan `let else`, ditambah alamat `/sleep`.',
      ),
      code(
        'text',
        `
        $ cargo new kedai-web
            Creating binary (application) \`kedai-web\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kedai-web
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'html',
        `
        <!DOCTYPE html>
        <html lang="id">
          <head>
            <meta charset="utf-8">
            <title>Kopi Pagi</title>
          </head>
          <body>
            <h1>Selamat datang di Kopi Pagi</h1>
            <p>Latte 22000, Americano 18000</p>
          </body>
        </html>
        `,
        { filename: 'hello.html' },
      ),
      code(
        'html',
        `
        <!DOCTYPE html>
        <html lang="id">
          <head>
            <meta charset="utf-8">
            <title>Kopi Pagi</title>
          </head>
          <body>
            <h1>Maaf</h1>
            <p>Halaman itu tidak ada di Kopi Pagi.</p>
          </body>
        </html>
        `,
        { filename: '404.html' },
      ),
      code(
        'rust',
        `
        use std::net::TcpListener;

        fn main() {
            let listener = TcpListener::bind("127.0.0.1:7878").unwrap();
            kedai_web::jalankan(listener);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'rust',
        `
        use std::{
            fs,
            io::{BufReader, prelude::*},
            net::{TcpListener, TcpStream},
            thread,
            time::Duration,
        };

        pub fn jalankan(listener: TcpListener) {
            for stream in listener.incoming() {
                let stream = stream.unwrap();
                layani(stream);
            }
        }

        fn layani(mut stream: TcpStream) {
            let buf_reader = BufReader::new(&stream);
            let Some(Ok(request_line)) = buf_reader.lines().next() else {
                println!("Permintaan rusak diabaikan");
                return;
            };
            println!("Permintaan: {request_line}");

            let (status_line, filename) = match &request_line[..] {
                "GET / HTTP/1.1" => ("HTTP/1.1 200 OK", "hello.html"),
                "GET /sleep HTTP/1.1" => {
                    thread::sleep(Duration::from_secs(1));
                    ("HTTP/1.1 200 OK", "hello.html")
                }
                _ => ("HTTP/1.1 404 NOT FOUND", "404.html"),
            };

            let contents = fs::read_to_string(filename).unwrap();
            let length = contents.len();

            let response = format!("{status_line}\\r\\nContent-Length: {length}\\r\\n\\r\\n{contents}");

            stream.write_all(response.as_bytes()).unwrap();
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      p(
        'Bagian baru ada di `match`, yang menggantikan `if` dari sub-bab 6.3 karena kini ada tiga kemungkinan. `&request_line[..]` mengubah `String` menjadi `&str` supaya bisa dicocokkan dengan literal teks.',
      ),
      code(
        'rust',
        `
            let (status_line, filename) = match &request_line[..] {
                "GET / HTTP/1.1" => ("HTTP/1.1 200 OK", "hello.html"),
                "GET /sleep HTTP/1.1" => {
                    thread::sleep(Duration::from_secs(1));
                    ("HTTP/1.1 200 OK", "hello.html")
                }
                _ => ("HTTP/1.1 404 NOT FOUND", "404.html"),
            };
        `,
      ),
      p(
        'Contoh `antre.rs` meniru dua pelanggan. Rina membuka `/sleep` di thread-nya sendiri, dan 100 milidetik kemudian Dimas membuka halaman utama. Program mengukur berapa lama Dimas menunggu. Bila kurang dari setengah detik, Dimas dianggap langsung dilayani.',
      ),
      code(
        'rust',
        `
        use std::{
            io::prelude::*,
            net::{SocketAddr, TcpListener, TcpStream},
            thread,
            time::{Duration, Instant},
        };

        fn kirim(alamat: SocketAddr, baris_permintaan: &str) -> String {
            let mut stream = TcpStream::connect(alamat).unwrap();
            write!(stream, "{baris_permintaan}\\r\\nHost: kopi-pagi\\r\\n\\r\\n").unwrap();
            let mut balasan = String::new();
            stream.read_to_string(&mut balasan).unwrap();
            balasan.lines().next().unwrap().to_string()
        }

        fn main() {
            let listener = TcpListener::bind("127.0.0.1:0").unwrap();
            let alamat = listener.local_addr().unwrap();
            thread::spawn(move || kedai_web::jalankan(listener));

            let rina = thread::spawn(move || kirim(alamat, "GET /sleep HTTP/1.1"));
            thread::sleep(Duration::from_millis(100));

            let mulai = Instant::now();
            let status = kirim(alamat, "GET / HTTP/1.1");
            let keterangan = if mulai.elapsed() < Duration::from_millis(500) {
                "langsung dilayani"
            } else {
                "harus menunggu Rina selesai"
            };

            println!("Dimas: {status}, {keterangan}");
            println!("Rina: {}", rina.join().unwrap());
        }
        `,
        { filename: 'examples/antre.rs' },
      ),
      code(
        'text',
        `
        $ cargo run --example antre
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.35s
             Running \`target/debug/examples/antre\`
        Permintaan: GET /sleep HTTP/1.1
        Permintaan: GET / HTTP/1.1
        Dimas: HTTP/1.1 200 OK, harus menunggu Rina selesai
        Rina: HTTP/1.1 200 OK
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Server mencetak kedua permintaan, tetapi Dimas harus menunggu Rina selesai, padahal halaman utama bisa dibalas seketika. Server satu thread baru membaca koneksi Dimas sesudah selesai melayani Rina. Inilah masalah yang dijelaskan Rust Book. Keluaran contoh ini sengaja disusun supaya urutannya tetap. Dimas dan Rina menerima balasan hampir bersamaan, jadi bila keduanya mencetak sendiri, urutan cetaknya bisa berubah antar jalan, seperti thread di sub-bab 2.1. Karena itu yang dicetak adalah keterangan menunggu atau tidak, dan semua baris dicetak oleh `main`.',
      ),

      h2('2. Kenapa bukan satu thread per permintaan'),
      p(
        'Jalan keluar paling sederhana adalah membuat thread baru untuk setiap koneksi dengan `thread::spawn`. Rust Book mencobanya lebih dulu, lalu menjelaskan bahayanya. Bila server membuat satu thread untuk setiap permintaan, seseorang yang mengirim sepuluh juta permintaan bisa menghabiskan semua sumber daya server dan menghentikannya. Itu serangan DoS.',
      ),
      p(
        'Thread pool membatasi jumlah thread. Rust Book menggambarkan susunannya. Pool berisi sejumlah worker tetap. Setiap permintaan menjadi job yang dimasukkan ke antrean. Setiap worker mengambil job dari antrean, mengerjakannya, lalu mengambil job berikutnya. Dengan empat worker, empat permintaan lambat bisa diproses bersamaan, dan permintaan berikutnya menunggu di antrean, bukan menghabiskan server.',
      ),
      p(
        'Library dipecah menjadi dua file. Pool ditulis di module `pool`, dan `lib.rs` membawanya keluar dengan `pub use` dari Rust Menengah Bab 3, sehingga pemakai cukup menulis `kedai_web::ThreadPool`. `jalankan` kini membuat pool berisi empat worker dan menyerahkan setiap koneksi sebagai job.',
      ),
      code(
        'rust',
        `
        mod pool;

        pub use pool::ThreadPool;

        use std::{
            fs,
            io::{BufReader, prelude::*},
            net::{TcpListener, TcpStream},
            thread,
            time::Duration,
        };

        pub fn jalankan(listener: TcpListener) {
            let pool = ThreadPool::new(4);

            for stream in listener.incoming() {
                let stream = stream.unwrap();
                pool.execute(|| layani(stream));
            }
        }

        fn layani(mut stream: TcpStream) {
            let buf_reader = BufReader::new(&stream);
            let Some(Ok(request_line)) = buf_reader.lines().next() else {
                println!("Permintaan rusak diabaikan");
                return;
            };
            println!("Permintaan: {request_line}");

            let (status_line, filename) = match &request_line[..] {
                "GET / HTTP/1.1" => ("HTTP/1.1 200 OK", "hello.html"),
                "GET /sleep HTTP/1.1" => {
                    thread::sleep(Duration::from_secs(1));
                    ("HTTP/1.1 200 OK", "hello.html")
                }
                _ => ("HTTP/1.1 404 NOT FOUND", "404.html"),
            };

            let contents = fs::read_to_string(filename).unwrap();
            let length = contents.len();

            let response = format!("{status_line}\\r\\nContent-Length: {length}\\r\\n\\r\\n{contents}");

            stream.write_all(response.as_bytes()).unwrap();
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        use std::{
            sync::{Arc, Mutex, mpsc},
            thread,
        };

        pub struct ThreadPool {
            workers: Vec<Worker>,
            sender: mpsc::Sender<Job>,
        }

        type Job = Box<dyn FnOnce() + Send + 'static>;

        impl ThreadPool {
            /// Creates a new ThreadPool.
            ///
            /// The size is the number of threads in the pool.
            ///
            /// # Panics
            ///
            /// The \`new\` function will panic if the size is zero.
            pub fn new(size: usize) -> ThreadPool {
                assert!(size > 0);

                let (sender, receiver) = mpsc::channel();
                let receiver = Arc::new(Mutex::new(receiver));

                let mut workers = Vec::with_capacity(size);
                for id in 0..size {
                    workers.push(Worker::new(id, Arc::clone(&receiver)));
                }

                ThreadPool { workers, sender }
            }

            pub fn execute<F>(&self, f: F)
            where
                F: FnOnce() + Send + 'static,
            {
                let job = Box::new(f);
                self.sender.send(job).unwrap();
            }
        }

        struct Worker {
            id: usize,
            thread: thread::JoinHandle<()>,
        }

        impl Worker {
            fn new(id: usize, receiver: Arc<Mutex<mpsc::Receiver<Job>>>) -> Worker {
                let thread = thread::spawn(move || {
                    loop {
                        let job = receiver.lock().unwrap().recv().unwrap();
                        job();
                    }
                });

                Worker { id, thread }
            }
        }
        `,
        { filename: 'src/pool.rs' },
      ),

      h2('3. Membedah thread pool'),
      p(
        'Antrean pekerjaan adalah channel dari sub-bab 2.3. `ThreadPool` memegang pengirimnya, dan semua worker berbagi satu penerima.',
      ),
      code(
        'rust',
        `
            pub fn new(size: usize) -> ThreadPool {
                assert!(size > 0);

                let (sender, receiver) = mpsc::channel();
                let receiver = Arc::new(Mutex::new(receiver));

                let mut workers = Vec::with_capacity(size);
                for id in 0..size {
                    workers.push(Worker::new(id, Arc::clone(&receiver)));
                }

                ThreadPool { workers, sender }
            }
        `,
      ),
      p(
        '`assert!(size > 0)` menolak pool tanpa worker, dan dokumentasi bagian Panics di atasnya, seperti di sub-bab 6.1, memberitahukan hal itu kepada pemakai. Penerima channel hanya boleh dimiliki satu pihak, padahal ada empat worker. Rust Book memakai `Arc<Mutex<...>>` dari sub-bab 2.4, `Arc` supaya banyak worker bisa memilikinya bersama, dan `Mutex` supaya hanya satu worker yang mengambil job pada satu waktu. `Vec::with_capacity` menyiapkan tempat untuk `size` worker sekaligus.',
      ),
      code(
        'rust',
        `
            pub fn execute<F>(&self, f: F)
            where
                F: FnOnce() + Send + 'static,
            {
                let job = Box::new(f);
                self.sender.send(job).unwrap();
            }
        `,
      ),
      p(
        "`execute` menerima closure dengan batas yang sama seperti `thread::spawn`, `FnOnce` karena closure dijalankan sekali, `Send` karena dikirim ke thread lain, dan `'static` karena kita tidak tahu kapan worker akan menjalankannya. Closure itu dimasukkan ke Box menjadi `Job` lalu dikirim ke antrean.",
      ),
      code(
        'rust',
        `
        impl Worker {
            fn new(id: usize, receiver: Arc<Mutex<mpsc::Receiver<Job>>>) -> Worker {
                let thread = thread::spawn(move || {
                    loop {
                        let job = receiver.lock().unwrap().recv().unwrap();
                        job();
                    }
                });

                Worker { id, thread }
            }
        }
        `,
      ),
      p(
        'Setiap worker menjalankan perulangan tanpa akhir. `receiver.lock()` mengambil lock, `unwrap` menangani kemungkinan mutex rusak karena thread lain panic, dan `recv()` menunggu sampai ada job. Karena semuanya ditulis dalam satu pernyataan `let`, lock dilepas begitu pernyataan itu selesai, sebelum `job()` dijalankan. Detail kecil ini adalah inti studi kasus nanti. Rust Book juga mencetak nomor worker setiap kali mengambil job. Baris itu sengaja tidak ditulis di sini, karena worker mana yang mendapat job berubah setiap kali dijalankan.',
      ),
      code(
        'text',
        `
        $ cargo run --example antre
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
        warning: field \`workers\` is never read
         --> src/pool.rs:7:5
          |
        6 | pub struct ThreadPool {
          |            ---------- field in this struct
        7 |     workers: Vec<Worker>,
          |     ^^^^^^^
          |
          = note: \`#[warn(dead_code)]\` (part of \`#[warn(unused)]\`) on by default

        warning: fields \`id\` and \`thread\` are never read
          --> src/pool.rs:45:5
           |
        44 | struct Worker {
           |        ------ fields in this struct
        45 |     id: usize,
           |     ^^
        46 |     thread: thread::JoinHandle<()>,
           |     ^^^^^^

        warning: \`kedai-web\` (lib) generated 2 warnings
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.37s
             Running \`target/debug/examples/antre\`
        Permintaan: GET /sleep HTTP/1.1
        Permintaan: GET / HTTP/1.1
        Dimas: HTTP/1.1 200 OK, langsung dilayani
        Rina: HTTP/1.1 200 OK
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dimas kini langsung dilayani, karena permintaannya diambil worker lain selagi satu worker menunggu satu detik untuk Rina. Rina tetap dilayani dengan `200 OK` sesudah satu detik. Dua warning muncul dari library, field `workers`, `id`, dan `thread` tidak pernah dibaca. Itu benar, untuk sekarang pool hanya memakai `sender`. Rust Book mendapatkan warning yang sama, dan ketiga field itu dipakai di sub-bab 6.5 untuk menghentikan worker dengan rapi.',
      ),

      h2('Coba sendiri'),
      p(
        '`ThreadPool::new` diberi `assert!(size > 0)`. Rust Book juga menyebut pilihan lain, fungsi `build` yang mengembalikan `Result`. Apa yang terjadi bila pemakai library meminta pool tanpa worker? Tebak dulu, ditolak saat compile atau saat program berjalan?',
      ),
      code(
        'rust',
        `
        use kedai_web::ThreadPool;

        fn main() {
            let _pool = ThreadPool::new(0);
            println!("Pool tanpa worker berhasil dibuat");
        }
        `,
        { filename: 'examples/nol.rs' },
      ),
      code(
        'text',
        `
        $ cargo run --example nol
        warning: field \`workers\` is never read
         --> src/pool.rs:7:5
          |
        6 | pub struct ThreadPool {
          |            ---------- field in this struct
        7 |     workers: Vec<Worker>,
          |     ^^^^^^^
          |
          = note: \`#[warn(dead_code)]\` (part of \`#[warn(unused)]\`) on by default

        warning: fields \`id\` and \`thread\` are never read
          --> src/pool.rs:45:5
           |
        44 | struct Worker {
           |        ------ fields in this struct
        45 |     id: usize,
           |     ^^
        46 |     thread: thread::JoinHandle<()>,
           |     ^^^^^^

        warning: \`kedai-web\` (lib) generated 2 warnings
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/examples/nol\`

        thread 'main' (1274) panicked at src/pool.rs:22:9:
        assertion failed: size > 0
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Saat berjalan. Program ter-compile, lalu panic di `src/pool.rs` dengan pesan assertion failed, `size > 0`. Compiler tidak tahu nilai `size`, karena ia hanya angka biasa. Pool tanpa worker tidak akan pernah mengerjakan apa pun, jadi menghentikan program sejak awal lebih baik daripada server yang diam-diam tidak pernah membalas. Dua warning dari library tetap ikut tampil, karena Cargo mengulang warning library setiap kali library itu dipakai.',
      ),

      h2('Rangkuman'),
      ul(
        'Server satu thread membuat semua pelanggan menunggu permintaan yang lambat.',
        'Satu thread per permintaan membuka celah DoS, thread pool membatasi jumlah thread.',
        'Pool memegang pengirim channel, dan worker berbagi penerima di dalam `Arc<Mutex<...>>`.',
        "Job adalah closure dalam `Box<dyn FnOnce() + Send + 'static>`, diberi nama dengan type alias.",
        '`assert!` di `new` menolak pool tanpa worker saat program berjalan, dan bagian Panics di dokumentasi memberitahukannya.',
        'Lock dilepas saat `MutexGuard` di-drop, jadi cara menulis pengambilan job menentukan berapa lama lock dipegang.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas membaca kode worker dan merasa perulangan `loop` dengan `let` di dalamnya kurang rapi. Ia baru belajar `while let` di sub-bab 4.3, yang juga berhenti dengan sendirinya saat channel tertutup. Ia menulis ulang worker-nya.',
      ),
      code(
        'rust',
        `
        use std::{
            sync::{Arc, Mutex, mpsc},
            thread,
        };

        pub struct ThreadPool {
            workers: Vec<Worker>,
            sender: mpsc::Sender<Job>,
        }

        type Job = Box<dyn FnOnce() + Send + 'static>;

        impl ThreadPool {
            /// Creates a new ThreadPool.
            ///
            /// The size is the number of threads in the pool.
            ///
            /// # Panics
            ///
            /// The \`new\` function will panic if the size is zero.
            pub fn new(size: usize) -> ThreadPool {
                assert!(size > 0);

                let (sender, receiver) = mpsc::channel();
                let receiver = Arc::new(Mutex::new(receiver));

                let mut workers = Vec::with_capacity(size);
                for id in 0..size {
                    workers.push(Worker::new(id, Arc::clone(&receiver)));
                }

                ThreadPool { workers, sender }
            }

            pub fn execute<F>(&self, f: F)
            where
                F: FnOnce() + Send + 'static,
            {
                let job = Box::new(f);
                self.sender.send(job).unwrap();
            }
        }

        struct Worker {
            id: usize,
            thread: thread::JoinHandle<()>,
        }

        impl Worker {
            fn new(id: usize, receiver: Arc<Mutex<mpsc::Receiver<Job>>>) -> Worker {
                let thread = thread::spawn(move || {
                    while let Ok(job) = receiver.lock().unwrap().recv() {
                        job();
                    }
                });

                Worker { id, thread }
            }
        }
        `,
        { filename: 'src/pool.rs' },
      ),
      code(
        'text',
        `
        $ cargo run --example antre
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
        warning: field \`workers\` is never read
         --> src/pool.rs:7:5
          |
        6 | pub struct ThreadPool {
          |            ---------- field in this struct
        7 |     workers: Vec<Worker>,
          |     ^^^^^^^
          |
          = note: \`#[warn(dead_code)]\` (part of \`#[warn(unused)]\`) on by default

        warning: fields \`id\` and \`thread\` are never read
          --> src/pool.rs:45:5
           |
        44 | struct Worker {
           |        ------ fields in this struct
        45 |     id: usize,
           |     ^^
        46 |     thread: thread::JoinHandle<()>,
           |     ^^^^^^

        warning: \`kedai-web\` (lib) generated 2 warnings
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.15s
             Running \`target/debug/examples/antre\`
        Permintaan: GET /sleep HTTP/1.1
        Permintaan: GET / HTTP/1.1
        Dimas: HTTP/1.1 200 OK, harus menunggu Rina selesai
        Rina: HTTP/1.1 200 OK
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ter-compile tanpa error, tetapi Dimas kembali harus menunggu Rina, padahal ada empat worker. Rust Book membahas persis kode ini dan menjelaskan penyebabnya yang halus. Di pernyataan `let`, semua nilai sementara di sisi kanan tanda sama dengan langsung di-drop begitu pernyataan selesai. Di `while let`, juga `if let` dan `match`, nilai sementara baru di-drop di akhir blok yang menyertainya.',
      ),
      p(
        'Nilai sementara di sini adalah `MutexGuard` dari `receiver.lock().unwrap()`. Dengan `while let`, guard itu tetap hidup selama `job()` berjalan, jadi worker yang melayani Rina memegang lock selama satu detik penuh. Worker lain tidak bisa mengambil lock, sehingga tidak bisa mengambil job Dimas dari antrean. Thread pool tetap ada, tetapi ia bekerja seperti satu thread. Kembalikan worker ke versi bagian 2.',
      ),
      code(
        'rust',
        `
        use std::{
            sync::{Arc, Mutex, mpsc},
            thread,
        };

        pub struct ThreadPool {
            workers: Vec<Worker>,
            sender: mpsc::Sender<Job>,
        }

        type Job = Box<dyn FnOnce() + Send + 'static>;

        impl ThreadPool {
            /// Creates a new ThreadPool.
            ///
            /// The size is the number of threads in the pool.
            ///
            /// # Panics
            ///
            /// The \`new\` function will panic if the size is zero.
            pub fn new(size: usize) -> ThreadPool {
                assert!(size > 0);

                let (sender, receiver) = mpsc::channel();
                let receiver = Arc::new(Mutex::new(receiver));

                let mut workers = Vec::with_capacity(size);
                for id in 0..size {
                    workers.push(Worker::new(id, Arc::clone(&receiver)));
                }

                ThreadPool { workers, sender }
            }

            pub fn execute<F>(&self, f: F)
            where
                F: FnOnce() + Send + 'static,
            {
                let job = Box::new(f);
                self.sender.send(job).unwrap();
            }
        }

        struct Worker {
            id: usize,
            thread: thread::JoinHandle<()>,
        }

        impl Worker {
            fn new(id: usize, receiver: Arc<Mutex<mpsc::Receiver<Job>>>) -> Worker {
                let thread = thread::spawn(move || {
                    loop {
                        let job = receiver.lock().unwrap().recv().unwrap();
                        job();
                    }
                });

                Worker { id, thread }
            }
        }
        `,
        { filename: 'src/pool.rs' },
      ),
      code(
        'text',
        `
        $ cargo run --example antre
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
        warning: field \`workers\` is never read
         --> src/pool.rs:7:5
          |
        6 | pub struct ThreadPool {
          |            ---------- field in this struct
        7 |     workers: Vec<Worker>,
          |     ^^^^^^^
          |
          = note: \`#[warn(dead_code)]\` (part of \`#[warn(unused)]\`) on by default

        warning: fields \`id\` and \`thread\` are never read
          --> src/pool.rs:45:5
           |
        44 | struct Worker {
           |        ------ fields in this struct
        45 |     id: usize,
           |     ^^
        46 |     thread: thread::JoinHandle<()>,
           |     ^^^^^^

        warning: \`kedai-web\` (lib) generated 2 warnings
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.15s
             Running \`target/debug/examples/antre\`
        Permintaan: GET /sleep HTTP/1.1
        Permintaan: GET / HTTP/1.1
        Dimas: HTTP/1.1 200 OK, langsung dilayani
        Rina: HTTP/1.1 200 OK
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dimas langsung dilayani lagi. Kesalahan seperti ini tidak bisa ditangkap compiler, karena kedua versi sama-sama benar menurut aturan Rust, dan tidak bisa ditangkap test biasa yang hanya memeriksa balasan. Yang menangkapnya adalah pengukuran waktu seperti `antre.rs`. Untuk kode yang memegang lock, pikirkan selalu kapan guard-nya di-drop.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala atau pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Pool berisi banyak worker tetapi permintaan tetap berurutan',
            'Lock dipegang selama job berjalan, misalnya karena `while let`',
            'Ambil job dengan `let`, sehingga guard di-drop sebelum `job()`',
          ],
          [
            '`assertion failed: size > 0`',
            'Pool diminta tanpa worker',
            'Minta setidaknya satu worker, atau pakai fungsi yang mengembalikan `Result`',
          ],
          [
            'warning field is never read pada `workers`, `id`, dan `thread`',
            'Field disiapkan tetapi belum dipakai',
            'Akan dipakai untuk shutdown di sub-bab 6.5',
          ],
          [
            'Urutan baris dua pelanggan berubah antar jalan',
            'Dua thread mencetak hampir bersamaan',
            'Kumpulkan hasilnya lalu cetak dari satu thread',
          ],
        ],
      ),
      p(
        'Baris pertama dan keempat sama-sama tidak menghasilkan pesan error. Untuk program bersamaan, gejala dan pengukuran waktu sering menjadi satu-satunya petunjuk.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membuat satu thread untuk setiap permintaan',
            'Paling sederhana dan langsung bersamaan',
            'Jumlah thread tidak terbatas, celah untuk DoS',
          ],
          [
            'Mengganti `loop` berisi `let` dengan `while let`',
            'Lebih ringkas dan berhenti sendiri',
            'Lock dipegang selama job berjalan',
          ],
          [
            'Memberi setiap worker penerima channel sendiri',
            'Supaya tidak perlu `Mutex`',
            'Channel `mpsc` hanya punya satu penerima, jadi penerima harus dibagi dengan `Arc<Mutex<...>>`',
          ],
          [
            'Mencetak nomor worker lalu mengandalkan urutannya',
            'Rust Book mencetaknya',
            'Worker yang mendapat job berubah setiap kali dijalankan',
          ],
        ],
      ),
      p(
        'Kesalahan kedua menarik karena `while let` adalah bentuk yang baik di tempat lain, seperti channel async di sub-bab 3.4. Masalahnya bukan `while let`, melainkan nilai sementara yang memegang sumber daya bersama.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Server ini kini cepat, tetapi belum bisa berhenti dengan rapi, worker dihentikan paksa saat program selesai. Sub-bab 6.5 menutup praktik akhir dan jalur Rust dengan Drop yang menunggu setiap worker menyelesaikan pekerjaannya.',
      ),

      references(
        {
          label: 'From Single-Threaded to Multithreaded Server',
          href: 'https://doc.rust-lang.org/stable/book/ch21-02-multithreaded.html',
          source: 'The Rust Programming Language',
          note: 'Alamat sleep, alasan thread pool, ThreadPool dan Worker, Job, serta while let yang menahan lock',
        },
        {
          label: 'Struct MutexGuard',
          href: 'https://doc.rust-lang.org/stable/std/sync/struct.MutexGuard.html',
          source: 'Rust standard library',
          note: 'Lock dilepas saat guard di-drop',
        },
      ),
    ],
  ),
  written(
    'praktik-shutdown-rapi',
    'Praktik Shutdown yang Rapi',
    14,
    'Bagian terakhir proyek akhir Rust Book dan penutup jalur Rust, trait Drop pada ThreadPool yang menunggu setiap worker selesai, sender di dalam Option yang dilepas dengan take supaya channel tertutup, worker yang keluar dari perulangan saat recv menghasilkan Err, Vec drain untuk mengambil worker keluar dari vector, server yang berhenti sesudah dua permintaan, doc test yang membuktikan pool tidak macet, serta E0507 saat join dipanggil lewat mutable reference.',
    [
      p(
        'Server Kopi Pagi kini cepat. Tetapi coba pikirkan apa yang terjadi saat Dimas mematikannya untuk memperbarui menu. Rust Book menjelaskan bahwa menghentikan server dengan ctrl dan C membuat semua thread lain ikut berhenti seketika, walaupun sedang di tengah melayani permintaan. Pelanggan yang sedang menunggu balasan mendapat koneksi yang terputus begitu saja.',
      ),
      p(
        'Server yang baik berhenti dengan rapi. Ia berhenti menerima pelanggan baru, menyelesaikan pelanggan yang sedang dilayani, lalu menutup semua worker. Rust Book membangunnya dengan trait `Drop` dari sub-bab 1.2. Ketiga warning field yang belum dipakai di sub-bab 6.4 akhirnya terjawab di sini.',
      ),

      terms(
        {
          term: 'graceful shutdown',
          meaning:
            'Cara menghentikan program dengan rapi, menyelesaikan pekerjaan yang sedang berjalan dan membersihkan sumber dayanya, bukan berhenti seketika.',
        },
        {
          term: '`join`',
          meaning:
            'Method `JoinHandle` dari sub-bab 2.1 yang menunggu sebuah thread selesai. `join` mengambil kepemilikan handle-nya, sehingga handle itu harus dipindah keluar dari tempatnya lebih dulu.',
        },
        {
          term: '`Vec::drain`',
          meaning:
            'Method yang mengeluarkan elemen dari vector sesuai range yang diberikan, dan menghasilkan iterator berisi elemen itu dengan kepemilikannya. Rust Book menyebut range `..` mengeluarkan semua elemen.',
        },
        {
          term: 'menutup channel',
          meaning:
            'Membuat channel tidak bisa dipakai mengirim lagi, dengan melepas semua pengirimnya. Sesudah itu, `recv` di penerima mengembalikan `Err`, seperti di sub-bab 2.3.',
        },
      ),

      h2('1. Menyusun ulang kedai web'),
      p(
        'Mulai dari folder baru, dengan file HTML yang sama seperti dua sub-bab sebelumnya. Ada tiga perubahan. `jalankan` kini menerima batas jumlah permintaan, pool mendapat implementasi `Drop`, dan worker tahu kapan harus berhenti.',
      ),
      code(
        'text',
        `
        $ cargo new kedai-web
            Creating binary (application) \`kedai-web\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kedai-web
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'html',
        `
        <!DOCTYPE html>
        <html lang="id">
          <head>
            <meta charset="utf-8">
            <title>Kopi Pagi</title>
          </head>
          <body>
            <h1>Selamat datang di Kopi Pagi</h1>
            <p>Latte 22000, Americano 18000</p>
          </body>
        </html>
        `,
        { filename: 'hello.html' },
      ),
      code(
        'html',
        `
        <!DOCTYPE html>
        <html lang="id">
          <head>
            <meta charset="utf-8">
            <title>Kopi Pagi</title>
          </head>
          <body>
            <h1>Maaf</h1>
            <p>Halaman itu tidak ada di Kopi Pagi.</p>
          </body>
        </html>
        `,
        { filename: '404.html' },
      ),
      code(
        'rust',
        `
        mod pool;

        pub use pool::ThreadPool;

        use std::{
            fs,
            io::{BufReader, prelude::*},
            net::{TcpListener, TcpStream},
            thread,
            time::Duration,
        };

        pub fn jalankan(listener: TcpListener, batas: usize) {
            let pool = ThreadPool::new(4);

            for stream in listener.incoming().take(batas) {
                let stream = stream.unwrap();
                pool.execute(|| layani(stream));
            }

            println!("Kedai tutup.");
        }

        fn layani(mut stream: TcpStream) {
            let buf_reader = BufReader::new(&stream);
            let Some(Ok(request_line)) = buf_reader.lines().next() else {
                println!("Permintaan rusak diabaikan");
                return;
            };
            println!("Permintaan: {request_line}");

            let (status_line, filename) = match &request_line[..] {
                "GET / HTTP/1.1" => ("HTTP/1.1 200 OK", "hello.html"),
                "GET /sleep HTTP/1.1" => {
                    thread::sleep(Duration::from_secs(1));
                    ("HTTP/1.1 200 OK", "hello.html")
                }
                _ => ("HTTP/1.1 404 NOT FOUND", "404.html"),
            };

            let contents = fs::read_to_string(filename).unwrap();
            let length = contents.len();

            let response = format!("{status_line}\\r\\nContent-Length: {length}\\r\\n\\r\\n{contents}");

            stream.write_all(response.as_bytes()).unwrap();
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        use std::net::TcpListener;

        fn main() {
            let listener = TcpListener::bind("127.0.0.1:7878").unwrap();
            kedai_web::jalankan(listener, 2);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      p(
        'Untuk membuktikan bahwa shutdown bekerja, Rust Book membuat server berhenti sesudah dua permintaan, dengan `take(2)` pada iterator `incoming`. Rust Book menegaskan bahwa server sungguhan tentu tidak berhenti sesudah dua permintaan, ini hanya untuk memperlihatkan shutdown. Di sini batasnya menjadi parameter `batas`, dan `main` memberinya angka 2. Sesudah perulangan selesai, `jalankan` mencetak Kedai tutup., lalu `pool` keluar dari scope di akhir fungsi, dan saat itulah `Drop` miliknya berjalan.',
      ),
      code(
        'rust',
        `
        pub fn jalankan(listener: TcpListener, batas: usize) {
            let pool = ThreadPool::new(4);

            for stream in listener.incoming().take(batas) {
                let stream = stream.unwrap();
                pool.execute(|| layani(stream));
            }

            println!("Kedai tutup.");
        }
        `,
      ),

      h2('2. Drop yang menunggu setiap worker'),
      p(
        'Ini versi akhir pool. Bandingkan dengan sub-bab 6.4, field `sender` kini berada di dalam `Option`, ada `impl Drop`, dan perulangan worker punya jalan keluar.',
      ),
      code(
        'rust',
        `
        use std::{
            sync::{Arc, Mutex, mpsc},
            thread,
        };

        pub struct ThreadPool {
            workers: Vec<Worker>,
            sender: Option<mpsc::Sender<Job>>,
        }

        type Job = Box<dyn FnOnce() + Send + 'static>;

        impl ThreadPool {
            /// Creates a new ThreadPool.
            ///
            /// The size is the number of threads in the pool.
            ///
            /// # Panics
            ///
            /// The \`new\` function will panic if the size is zero.
            ///
            /// # Examples
            ///
            /// \`\`\`
            /// let pool = kedai_web::ThreadPool::new(2);
            /// pool.execute(|| println!("Menyeduh kopi"));
            /// \`\`\`
            pub fn new(size: usize) -> ThreadPool {
                assert!(size > 0);

                let (sender, receiver) = mpsc::channel();
                let receiver = Arc::new(Mutex::new(receiver));

                let mut workers = Vec::with_capacity(size);
                for id in 0..size {
                    workers.push(Worker::new(id, Arc::clone(&receiver)));
                }

                ThreadPool {
                    workers,
                    sender: Some(sender),
                }
            }

            pub fn execute<F>(&self, f: F)
            where
                F: FnOnce() + Send + 'static,
            {
                let job = Box::new(f);
                self.sender.as_ref().unwrap().send(job).unwrap();
            }
        }

        impl Drop for ThreadPool {
            fn drop(&mut self) {
                drop(self.sender.take());

                for worker in self.workers.drain(..) {
                    println!("Menutup worker {}", worker.id);

                    worker.thread.join().unwrap();
                }
            }
        }

        struct Worker {
            id: usize,
            thread: thread::JoinHandle<()>,
        }

        impl Worker {
            fn new(id: usize, receiver: Arc<Mutex<mpsc::Receiver<Job>>>) -> Worker {
                let thread = thread::spawn(move || {
                    loop {
                        let message = receiver.lock().unwrap().recv();

                        match message {
                            Ok(job) => job(),
                            Err(_) => {
                                println!("Worker {id} terputus, berhenti.");
                                break;
                            }
                        }
                    }
                });

                Worker { id, thread }
            }
        }
        `,
        { filename: 'src/pool.rs' },
      ),
      p('Mulai dari `Drop`, yang dijalankan otomatis saat pool di-drop.'),
      code(
        'rust',
        `
        impl Drop for ThreadPool {
            fn drop(&mut self) {
                drop(self.sender.take());

                for worker in self.workers.drain(..) {
                    println!("Menutup worker {}", worker.id);

                    worker.thread.join().unwrap();
                }
            }
        }
        `,
      ),
      p(
        'Urutannya penting. Pertama, `drop(self.sender.take())` melepas pengirim channel. `sender` disimpan dalam `Option` justru supaya bisa dikeluarkan dengan `take`, cara yang sama dengan status pesanan di sub-bab 4.2. Begitu satu-satunya pengirim dilepas, channel tertutup. Kedua, untuk setiap worker, cetak pesan lalu `join`, yaitu tunggu thread-nya selesai. `self.workers.drain(..)` mengeluarkan semua worker dari vector beserta kepemilikannya, dan kepemilikan itu yang dibutuhkan `join`.',
      ),
      p('Bagaimana worker tahu harus berhenti? Lihat perulangannya.'),
      code(
        'rust',
        `
                    loop {
                        let message = receiver.lock().unwrap().recv();

                        match message {
                            Ok(job) => job(),
                            Err(_) => {
                                println!("Worker {id} terputus, berhenti.");
                                break;
                            }
                        }
                    }
        `,
      ),
      p(
        'Hasil `recv` kini diperiksa dengan `match`. Selama ada job, `Ok(job)` menjalankannya. Begitu channel tertutup karena pengirim dilepas, `recv` mengembalikan `Err`, worker mencetak pesan lalu keluar dari perulangan dengan `break`, dan thread-nya selesai. Tanpa langkah melepas pengirim, Rust Book menjelaskan, worker akan menunggu job selamanya, dan `join` pertama di `Drop` akan menunggu selamanya pula.',
      ),

      h2('3. Membuktikan shutdown yang rapi'),
      p(
        'Contoh `tutup.rs` menyalakan server dengan batas dua permintaan di sebuah thread, mengirim dua permintaan, lalu menunggu thread server selesai dengan `join`. Bila shutdown macet, contoh ini juga akan macet.',
      ),
      code(
        'rust',
        `
        use std::{
            io::prelude::*,
            net::{SocketAddr, TcpListener, TcpStream},
            thread,
        };

        fn kirim(alamat: SocketAddr, baris_permintaan: &str) -> String {
            let mut stream = TcpStream::connect(alamat).unwrap();
            write!(stream, "{baris_permintaan}\\r\\nHost: kopi-pagi\\r\\n\\r\\n").unwrap();
            let mut balasan = String::new();
            stream.read_to_string(&mut balasan).unwrap();
            balasan.lines().next().unwrap().to_string()
        }

        fn main() {
            let listener = TcpListener::bind("127.0.0.1:0").unwrap();
            let alamat = listener.local_addr().unwrap();
            let server = thread::spawn(move || kedai_web::jalankan(listener, 2));

            for baris in ["GET / HTTP/1.1", "GET /menu HTTP/1.1"] {
                println!("Pelanggan: {baris} dibalas {}", kirim(alamat, baris));
            }

            server.join().unwrap();
            println!("Server sudah berhenti dengan rapi");
        }
        `,
        { filename: 'examples/tutup.rs' },
      ),
      code(
        'text',
        `
        $ cargo run --example tutup
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.51s
             Running \`target/debug/examples/tutup\`
        Permintaan: GET / HTTP/1.1
        Pelanggan: GET / HTTP/1.1 dibalas HTTP/1.1 200 OK
        Kedai tutup.
        Menutup worker 0
        Worker 2 terputus, berhenti.
        Permintaan: GET /menu HTTP/1.1
        Worker 3 terputus, berhenti.
        Worker 0 terputus, berhenti.
        Menutup worker 1
        Worker 1 terputus, berhenti.
        Pelanggan: GET /menu HTTP/1.1 dibalas HTTP/1.1 404 NOT FOUND
        Menutup worker 2
        Menutup worker 3
        Server sudah berhenti dengan rapi
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1. Urutan baris dari thread bisa berbeda setiap kali dijalankan.',
        },
      ),
      p(
        'Program selesai dengan baris Server sudah berhenti dengan rapi, jadi `join` pada thread server berhasil, dan tidak ada warning lagi karena semua field kini dipakai. Urutan barisnya bisa berbeda di setiap jalan, seperti disebut kapsinya, tetapi setiap baris selalu muncul. Rust Book menyebut hal yang sama untuk keluarannya sendiri.',
      ),
      p(
        'Keluaran ini memperlihatkan satu hal menarik yang juga dibahas Rust Book. Pada jalan yang ditampilkan, Kedai tutup. tercetak sebelum permintaan kedua selesai diproses. Itu bisa terjadi karena `take(2)` mengakhiri perulangan begitu koneksi kedua diterima, bukan begitu koneksi itu selesai dilayani. Pool lalu di-drop dan mulai menutup worker, tetapi `join` menunggu worker yang sedang melayani `/menu` sampai selesai. Karena itu pelanggan kedua tetap menerima balasan 404 secara utuh. Itulah arti berhenti dengan rapi.',
      ),
      p(
        'Satu catatan tentang Rust Book. Teks halamannya merekomendasikan `drain` dan menjelaskan bahwa menaruh thread di dalam `Option` hanya demi `join` adalah jalan memutar. Kode lengkap di akhir halaman yang sama masih memakai versi `Option` dengan `take`. Keduanya benar dan sama-sama ter-compile. Sub-bab ini mengikuti rekomendasi teksnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Dokumentasi `ThreadPool::new` kini punya bagian Examples, seperti di sub-bab 6.1. Contohnya membuat pool berisi dua worker, mengirim satu job, lalu selesai. Bagian akhir doc test itu adalah saat pool di-drop. Apakah doc test ini akan selesai, atau macet menunggu worker? Tebak dulu.',
      ),
      code(
        'text',
        `
        $ cargo test --doc
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.00s
           Doc-tests kedai_web

        running 1 test
        test src/pool.rs - pool::ThreadPool::new (line 24) ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        all doctests ran in 0.14s; merged doctests compilation took 0.14s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Selesai dan lulus. Saat contoh berakhir, `Drop` melepas pengirim, kedua worker menerima `Err` dan berhenti, lalu `join` selesai. Keluaran job dan pesan worker tidak terlihat, karena doc test menangkap keluaran program contohnya. Doc test ini sekaligus test untuk shutdown. Bila suatu hari seseorang menghapus baris yang melepas pengirim, doc test ini akan macet, dan masalahnya ketahuan sebelum sampai ke server toko.',
      ),

      h2('Rangkuman'),
      ul(
        'Graceful shutdown berhenti menerima permintaan baru, menyelesaikan yang sedang berjalan, lalu menutup worker.',
        '`impl Drop for ThreadPool` dijalankan otomatis saat pool keluar dari scope.',
        'Pengirim disimpan dalam `Option` dan dilepas dengan `take`, sehingga channel tertutup dan `recv` di setiap worker mengembalikan `Err`.',
        'Worker keluar dari perulangan saat menerima `Err`, lalu `join` menunggu thread-nya selesai.',
        '`self.workers.drain(..)` mengeluarkan worker beserta kepemilikannya, yang dibutuhkan `join`.',
        '`take(2)` di Rust Book hanya untuk memperlihatkan shutdown, bukan untuk server sungguhan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sebelum menemukan `drain`, Dimas menulis `Drop` dengan cara yang paling langsung, mengulang worker lewat mutable reference lalu memanggil `join` pada thread masing-masing. Ini juga percobaan pertama Rust Book.',
      ),
      code(
        'rust',
        `
        use std::{
            sync::{Arc, Mutex, mpsc},
            thread,
        };

        pub struct ThreadPool {
            workers: Vec<Worker>,
            sender: Option<mpsc::Sender<Job>>,
        }

        type Job = Box<dyn FnOnce() + Send + 'static>;

        impl ThreadPool {
            /// Creates a new ThreadPool.
            ///
            /// The size is the number of threads in the pool.
            ///
            /// # Panics
            ///
            /// The \`new\` function will panic if the size is zero.
            ///
            /// # Examples
            ///
            /// \`\`\`
            /// let pool = kedai_web::ThreadPool::new(2);
            /// pool.execute(|| println!("Menyeduh kopi"));
            /// \`\`\`
            pub fn new(size: usize) -> ThreadPool {
                assert!(size > 0);

                let (sender, receiver) = mpsc::channel();
                let receiver = Arc::new(Mutex::new(receiver));

                let mut workers = Vec::with_capacity(size);
                for id in 0..size {
                    workers.push(Worker::new(id, Arc::clone(&receiver)));
                }

                ThreadPool {
                    workers,
                    sender: Some(sender),
                }
            }

            pub fn execute<F>(&self, f: F)
            where
                F: FnOnce() + Send + 'static,
            {
                let job = Box::new(f);
                self.sender.as_ref().unwrap().send(job).unwrap();
            }
        }

        impl Drop for ThreadPool {
            fn drop(&mut self) {
                drop(self.sender.take());

                for worker in &mut self.workers {
                    println!("Menutup worker {}", worker.id);

                    worker.thread.join().unwrap();
                }
            }
        }

        struct Worker {
            id: usize,
            thread: thread::JoinHandle<()>,
        }

        impl Worker {
            fn new(id: usize, receiver: Arc<Mutex<mpsc::Receiver<Job>>>) -> Worker {
                let thread = thread::spawn(move || {
                    loop {
                        let message = receiver.lock().unwrap().recv();

                        match message {
                            Ok(job) => job(),
                            Err(_) => {
                                println!("Worker {id} terputus, berhenti.");
                                break;
                            }
                        }
                    }
                });

                Worker { id, thread }
            }
        }
        `,
        { filename: 'src/pool.rs' },
      ),
      code(
        'text',
        `
        $ cargo build
           Compiling kedai-web v0.1.0 (/home/dimas/belajar-rust/kedai-web)
        error[E0507]: cannot move out of \`worker.thread\` which is behind a mutable reference
          --> src/pool.rs:61:13
           |
        61 |             worker.thread.join().unwrap();
           |             ^^^^^^^^^^^^^ ------ \`worker.thread\` moved due to this method call
           |             |
           |             move occurs because \`worker.thread\` has type \`JoinHandle<()>\`, which does not implement the \`Copy\` trait
           |
        note: \`std::thread::JoinHandle::<T>::join\` takes ownership of the receiver \`self\`, which moves \`worker.thread\`
          --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/std/src/thread/join_handle.rs:149:16

        For more information about this error, try \`rustc --explain E0507\`.
        error: could not compile \`kedai-web\` (lib) due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0507`, tidak bisa memindahkan `worker.thread` keluar karena berada di balik mutable reference. Catatan `note` menyebut penyebabnya, `join` mengambil kepemilikan `self`, sehingga memanggilnya memindahkan `worker.thread`. Padahal perulangan `for worker in &mut self.workers` hanya meminjam setiap worker. Ini error yang sama dengan studi kasus sub-bab 4.2, saat Option dihapus dari status pesanan, dan Rust Book menghubungkan keduanya juga.',
      ),
      p(
        'Rust Book membahas dua jalan keluar. Yang pertama, simpan thread dalam `Option` lalu keluarkan dengan `take`, seperti status pesanan. Rust Book menyebut cara itu bisa, tetapi Option itu hanya dibutuhkan saat drop, dan setiap tempat lain yang memakai `worker.thread` ikut harus menangani `Option`. Yang kedua, dan yang dipakai di bagian 2, `self.workers.drain(..)`, yang mengeluarkan worker dari vector beserta kepemilikannya, sehingga `join` boleh mengambil thread-nya. Rust Book juga mengingatkan satu batas. `unwrap` di dalam `drop` bisa panic saat program sedang panic, dan panic ganda langsung menghentikan program, jadi untuk kode produksi error itu sebaiknya ditangani.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala atau pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`E0507` cannot move out of `worker.thread` which is behind a mutable reference',
            '`join` dipanggil pada thread milik worker yang hanya dipinjam',
            'Keluarkan worker dengan `drain(..)`, atau simpan thread dalam `Option`',
          ],
          [
            'Program macet saat berhenti',
            'Pengirim channel tidak dilepas, worker menunggu job selamanya',
            'Lepas pengirim dengan `drop(self.sender.take())` sebelum `join`',
          ],
          [
            'Worker berhenti tetapi pelanggan mendapat koneksi terputus',
            'Program dihentikan paksa tanpa `Drop` yang menunggu worker',
            'Implementasikan `Drop` yang memanggil `join`',
          ],
          [
            'Kedai tutup tercetak sebelum permintaan terakhir selesai',
            'Itu wajar, `take` mengakhiri perulangan saat koneksi diterima',
            'Tidak perlu diperbaiki, `join` tetap menunggu permintaan itu',
          ],
        ],
      ),
      p(
        'Baris kedua tidak ditampilkan sebagai transkrip, karena program yang macet tidak pernah selesai. Cara aman memeriksanya adalah doc test di bagian Coba sendiri. Bila langkah melepas pengirim terhapus, doc test itu tidak akan pernah selesai.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memanggil `join` sebelum melepas pengirim',
            'Urutannya terasa tidak penting',
            'Worker masih menunggu job, jadi `join` pertama menunggu selamanya',
          ],
          [
            'Mengulang worker dengan `&mut self.workers` lalu `join`',
            'Cara biasa mengulang vector',
            '`join` butuh kepemilikan, ditolak `E0507`',
          ],
          [
            'Membiarkan worker dalam `loop` tanpa jalan keluar',
            'Server memang menyala selamanya',
            'Tanpa memeriksa `Err` dari `recv`, worker tidak pernah bisa dihentikan dengan rapi',
          ],
          [
            'Mengira urutan pesan shutdown selalu sama',
            'Kode `Drop` berurutan',
            'Pesan worker dicetak dari thread masing-masing, urutannya berubah',
          ],
        ],
      ),
      p(
        'Kesalahan pertama adalah yang paling mudah terjadi dan paling sulit dilacak, karena program tidak menampilkan error, ia hanya diam. Itulah sebabnya Rust Book menjelaskan urutan langkah di `Drop` dengan sangat teliti.',
      ),
      callout(
        'tip',
        'Selamat, jalur Rust selesai',
        'Kamu sudah menyelesaikan seluruh materi jalur Rust, dari program Hello, world sampai server web bersamaan yang berhenti dengan rapi. Rust Book menutup bukunya dengan beberapa ide untuk melanjutkan proyek ini, menambah dokumentasi dan test untuk ThreadPool, mengganti setiap unwrap dengan penanganan error yang lebih baik, memakai ThreadPool untuk pekerjaan selain server web, dan membandingkannya dengan crate thread pool dari crates.io.',
      ),

      references(
        {
          label: 'Graceful Shutdown and Cleanup',
          href: 'https://doc.rust-lang.org/stable/book/ch21-03-graceful-shutdown-and-cleanup.html',
          source: 'The Rust Programming Language',
          note: 'Drop pada ThreadPool, E0507, Vec drain, melepas sender, keluar dari loop saat Err, dan take(2)',
        },
        {
          label: 'Struct Vec',
          href: 'https://doc.rust-lang.org/stable/std/vec/struct.Vec.html',
          source: 'Rust standard library',
          note: 'Method drain dengan range',
        },
      ),
    ],
  ),
];
