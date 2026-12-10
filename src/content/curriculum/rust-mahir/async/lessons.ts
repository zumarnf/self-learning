import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Mahir — Chapter 3, five lessons on async Rust with tokio 1.54.1.
 *
 * Futures and async functions, tasks and sleeping without blocking, many futures at once with join,
 * select, and timeout, async channels in place of streams, and choosing between async and threads
 * with a small practice program. The chapter follows chapter 17 of The Rust Programming Language,
 * with tokio 1.54.1 chosen by the user through the Dependency Version Gate on 2026-12-08 in place
 * of the Book's trpl crate (planning.md K16).
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh, which has no network. The two
 * transcripts of the first download carry their own caption: they were recorded once with network
 * into plans/jalur-rust/bukti/unduh-tokio-hasil.txt, and the runner matches them against that file
 * while still running the commands offline from the cached crates. Every program runs on tokio's
 * current_thread runtime, whose task order is fixed, and timings differ by tens of milliseconds, so
 * no transcript depends on luck.
 */
export const lessons: LessonDraft[] = [
  written(
    'future-dan-async',
    'Future dan async',
    12,
    'Kapan async lebih cocok daripada thread, menambahkan tokio 1.54.1 dari crates.io, fungsi async yang mengembalikan future, main yang tidak boleh async tanpa runtime dan ditolak E0752, atribut main milik tokio dengan runtime current_thread, future yang malas sampai di-await, serta pesan error saat fitur rt-multi-thread tidak dipasang.',
    [
      p(
        'Kasir Kopi Pagi kini menerima pesanan dari aplikasi. Setiap pesanan menunggu sesuatu, konfirmasi pembayaran, struk dari printer, atau minuman dari barista. Selama menunggu, kasir tidak sedang bekerja keras, ia hanya menunggu. Membuat satu thread untuk setiap pesanan yang sedang menunggu terasa boros, karena Rust Book mencatat setiap thread memakai cukup banyak memori.',
      ),
      p(
        'Async adalah cara menulis program yang menunggu banyak hal sekaligus tanpa satu thread untuk setiap penantian. Saat sebuah pekerjaan menunggu, program mengerjakan yang lain, lalu kembali saat penantiannya selesai. Rust Book membahasnya di bab 17. Sub-bab ini menyiapkan alatnya dan memperkenalkan dua kata kunci baru, `async` dan `await`.',
      ),

      terms(
        {
          term: 'future',
          meaning:
            'Nilai yang mewakili hasil yang mungkin belum siap, misalnya minuman yang sedang dibuat. Di Rust, future adalah tipe yang mengimplementasikan trait `Future` dari standard library. Rust Book menegaskan bahwa future di Rust malas, tidak melakukan apa pun sampai diminta dengan `await`.',
        },
        {
          term: '`async fn`',
          meaning:
            'Fungsi yang ditandai `async`. Memanggilnya tidak langsung menjalankan isinya, melainkan mengembalikan future yang akan menjalankan isi itu saat di-await.',
        },
        {
          term: '`await`',
          meaning:
            'Ditulis sesudah sebuah future, seperti `buat_kopi().await`, untuk menunggu hasilnya. Rust Book menjelaskan bahwa setiap `await` adalah titik tempat kendali diserahkan kembali ke runtime, sehingga runtime bisa mengerjakan hal lain selagi menunggu.',
        },
        {
          term: 'runtime',
          meaning:
            'Crate yang mengatur kapan setiap future dijalankan. Standard library mendefinisikan trait `Future` tetapi tidak menyediakan runtime, jadi crate seperti tokio dibutuhkan. Rust Book menyebut tokio runtime async yang paling banyak dipakai saat ini.',
        },
        {
          term: '`current_thread`',
          meaning:
            'Jenis runtime tokio yang menjalankan semua future di satu thread, thread `main`. Jalur ini memakainya karena fitur minimal yang dipasang tidak termasuk runtime banyak thread, dan karena urutan kerjanya bisa ditebak.',
        },
      ),

      h2('1. Menambahkan tokio'),
      p(
        'Seperti `rand` di sub-bab 3.5 Rust Menengah, tokio datang dari crates.io. Versinya dipilih lewat Dependency Version Gate, 1.54.1, dengan empat fitur saja, `rt` untuk runtime, `macros` untuk atribut `tokio::main`, `time` untuk menunggu, dan `sync` untuk channel di sub-bab 3.4.',
      ),
      code(
        'text',
        `
        $ cargo new kasir-async
            Creating binary (application) \`kasir-async\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kasir-async
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'text',
        `
        $ cargo add tokio@1.54.1 --features rt,macros,time,sync
            Updating crates.io index
              Adding tokio v1.54.1 to dependencies
                     Features:
                     + macros
                     + rt
                     + sync
                     + time
                     + tokio-macros
                     - bytes
                     - fs
                     - full
                     - io-std
                     - io-uring
                     - io-util
                     - libc
                     - mio
                     - net
                     - parking_lot
                     - process
                     - rt-multi-thread
                     - schedule-latency
                     - signal
                     - signal-hook-registry
                     - socket2
                     - taskdump
                     - test-util
                     - tracing
                     - windows-sys
            Updating crates.io index
             Locking 7 packages to highest Rust 1.100.1 compatible versions
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1 saat pertama mengunduh dari crates.io.',
        },
      ),
      code(
        'text',
        `
        $ cat Cargo.toml
        [package]
        name = "kasir-async"
        version = "0.1.0"
        edition = "2024"

        [dependencies]
        tokio = { version = "1.54.1", features = ["rt", "macros", "time", "sync"] }
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'text',
        `
        $ cargo build
          Downloaded tokio-macros v2.7.2
          Downloaded quote v1.0.47
          Downloaded pin-project-lite v0.2.19
          Downloaded unicode-ident v1.0.27
          Downloaded proc-macro2 v1.0.107
          Downloaded syn v3.0.10
          Downloaded tokio v1.54.1
          Downloaded 7 crates (1.4MiB) in 1.55s
           Compiling proc-macro2 v1.0.107
           Compiling unicode-ident v1.0.27
           Compiling quote v1.0.47
           Compiling pin-project-lite v0.2.19
           Compiling syn v3.0.10
           Compiling tokio-macros v2.7.2
           Compiling tokio v1.54.1
           Compiling kasir-async v0.1.0 (/home/dimas/belajar-rust/kasir-async)
        warning: unused dependency \`tokio\`
         --> Cargo.toml:7:1
          |
        7 | tokio = { version = "1.54.1", features = ["rt", "macros", "time", "sync"] }
          | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          |
          = note: \`cargo::unused_dependencies\` is set to \`warn\` by default
        help: consider removing the dependency on \`tokio\`
        warning: \`kasir-async\` (manifest) generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 6.27s
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1 saat pertama mengunduh dari crates.io.',
        },
      ),
      p(
        'Tujuh crate diunduh, tokio dan enam crate yang dibutuhkannya, dan `Cargo.lock` mengunci versinya seperti di Rust Menengah 3.5. Daftar fitur di keluaran `cargo add` memperlihatkan pilihannya. Tanda tambah menandai fitur yang dipasang, tanda minus yang tidak, termasuk `rt-multi-thread`. Warning unused dependency muncul karena `main.rs` belum memakai tokio.',
      ),
      code(
        'text',
        `
        $ cargo build
        warning: unused dependency \`tokio\`
         --> Cargo.toml:7:1
          |
        7 | tokio = { version = "1.54.1", features = ["rt", "macros", "time", "sync"] }
          | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          |
          = note: \`cargo::unused_dependencies\` is set to \`warn\` by default
        help: consider removing the dependency on \`tokio\`
        warning: \`kasir-async\` (manifest) generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.01s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),

      h2('2. main tidak boleh async'),
      p(
        'Fungsi async biasa ditulis seperti fungsi lain, dengan `async` di depannya. Coba panggil dari `main` yang juga diberi `async`, supaya `await` bisa dipakai di dalamnya.',
      ),
      code(
        'rust',
        `
        async fn buat_kopi() -> String {
            String::from("Latte")
        }

        async fn main() {
            let kopi = buat_kopi().await;
            println!("{kopi} siap");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-async v0.1.0 (/home/dimas/belajar-rust/kasir-async)
        error[E0752]: \`main\` function is not allowed to be \`async\`
         --> src/main.rs:5:1
          |
        5 | async fn main() {
          | ^^^^^^^^^^^^^^^ \`main\` function is not allowed to be \`async\`

        For more information about this error, try \`rustc --explain E0752\`.
        error: could not compile \`kasir-async\` (bin "kasir-async") due to 1 previous error
        warning: unused dependency \`tokio\`
         --> Cargo.toml:7:1
          |
        7 | tokio = { version = "1.54.1", features = ["rt", "macros", "time", "sync"] }
          | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          |
          = note: \`cargo::unused_dependencies\` is set to \`warn\` by default
        help: consider removing the dependency on \`tokio\`
        warning: \`kasir-async\` (manifest) generated 1 warning
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0752`, `main` tidak boleh `async`. Rust Book menjelaskan alasannya. Kode async butuh runtime yang menjalankannya, dan `main` adalah tempat runtime itu disiapkan, jadi `main` sendiri tidak bisa menunggu runtime yang belum ada. Warning unused dependency masih muncul, karena belum ada yang memakai tokio.',
      ),
      p(
        'Atribut `#[tokio::main]` menyelesaikannya. Ia mengubah `async fn main` menjadi `main` biasa yang membuat runtime tokio lalu menjalankan isi `main` di dalamnya. `flavor = "current_thread"` memilih runtime satu thread.',
      ),
      code(
        'rust',
        `
        async fn buat_kopi() -> String {
            String::from("Latte")
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let kopi = buat_kopi().await;
            println!("{kopi} siap");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-async v0.1.0 (/home/dimas/belajar-rust/kasir-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.16s
             Running \`target/debug/kasir-async\`
        Latte siap
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`buat_kopi().await` menunggu future dari `buat_kopi` sampai selesai dan memberikan hasilnya, `String` berisi Latte. Bentuknya hampir sama dengan memanggil fungsi biasa. Bedanya terlihat saat future itu tidak langsung di-await.',
      ),

      h2('3. Future yang malas'),
      p('Simpan future di variabel dulu, cetak sesuatu, baru await.'),
      code(
        'rust',
        `
        async fn buat_kopi() -> String {
            println!("Barista mulai membuat kopi");
            String::from("Latte")
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let pesanan = buat_kopi();
            println!("Pesanan dicatat, kopi belum dibuat");
            let kopi = pesanan.await;
            println!("{kopi} siap");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-async v0.1.0 (/home/dimas/belajar-rust/kasir-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.14s
             Running \`target/debug/kasir-async\`
        Pesanan dicatat, kopi belum dibuat
        Barista mulai membuat kopi
        Latte siap
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesanan dicatat tercetak lebih dulu, padahal `buat_kopi()` dipanggil sebelumnya. Memanggil fungsi async hanya membuat future, dan isi fungsinya, termasuk Barista mulai membuat kopi, baru berjalan saat future itu di-await. Rust Book menyebut sifat ini mirip iterator di Rust Menengah 6.2, yang juga tidak melakukan apa pun sampai dihabiskan.',
      ),
      p('Lalu apa yang terjadi bila future tidak pernah di-await sama sekali?'),
      code(
        'rust',
        `
        async fn buat_kopi() -> String {
            println!("Barista mulai membuat kopi");
            String::from("Latte")
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            buat_kopi();
            println!("Selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-async v0.1.0 (/home/dimas/belajar-rust/kasir-async)
        warning: unused implementer of \`Future\` that must be used
         --> src/main.rs:8:5
          |
        8 |     buat_kopi();
          |     ^^^^^^^^^^^
          |
          = note: futures do nothing unless you \`.await\` or poll them
          = note: \`#[warn(unused_must_use)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`kasir-async\` (bin "kasir-async") generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.15s
             Running \`target/debug/kasir-async\`
        Selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hanya Selesai yang tercetak, dan compiler memberi warning, futures do nothing unless you await or poll them, future tidak melakukan apa pun kecuali di-await. Ini persis warning iterator malas di Rust Menengah 6.2, dan sama berbahayanya bila diabaikan, karena kodenya tidak pernah berjalan.',
      ),

      h2('Coba sendiri'),
      p(
        'Fungsi `buat` menunggu sejumlah milidetik dengan `tokio::time::sleep` lalu mengembalikan teks. Latte butuh 100 milidetik, americano 50. Dengan dua `await` berurutan, mana yang tercetak lebih dulu? Tebak dulu sebelum menjalankan.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::time::sleep;

        async fn buat(menu: &str, milidetik: u64) -> String {
            sleep(Duration::from_millis(milidetik)).await;
            format!("{menu} siap")
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let pertama = buat("Latte", 100).await;
            println!("{pertama}");
            let kedua = buat("Americano", 50).await;
            println!("{kedua}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-async v0.1.0 (/home/dimas/belajar-rust/kasir-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running \`target/debug/kasir-async\`
        Latte siap
        Americano siap
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Latte lebih dulu, walaupun lebih lama. `await` pertama menunggu latte selesai sepenuhnya, baru baris berikutnya membuat dan menunggu americano. Async tidak otomatis membuat pekerjaan berjalan bersamaan. Sub-bab 3.2 dan 3.3 memperlihatkan cara menjalankan beberapa future sekaligus.',
      ),

      h2('Rangkuman'),
      ul(
        'Async cocok untuk program yang banyak menunggu, karena satu thread bisa mengerjakan hal lain selama menunggu.',
        'Standard library mendefinisikan trait `Future` tetapi tidak punya runtime. Jalur ini memakai tokio 1.54.1 dengan fitur `rt`, `macros`, `time`, dan `sync`.',
        '`async fn main` ditolak `E0752`. `#[tokio::main(flavor = "current_thread")]` membuat runtime lalu menjalankan `main` di dalamnya.',
        'Memanggil fungsi async hanya membuat future. Isinya baru berjalan saat di-await.',
        'Future yang tidak di-await tidak pernah berjalan, dan compiler memberi warning. Dua `await` berurutan berjalan satu per satu.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menyalin contoh dari dokumentasi tokio yang memakai `#[tokio::main]` tanpa pilihan apa pun, bentuk yang paling sering ditemui di internet.',
      ),
      code(
        'rust',
        `
        #[tokio::main]
        async fn main() {
            println!("Kasir buka");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-async v0.1.0 (/home/dimas/belajar-rust/kasir-async)
        error: The default runtime flavor is \`multi_thread\`, but the \`rt-multi-thread\` feature is disabled.
         --> src/main.rs:1:1
          |
        1 | #[tokio::main]
          | ^^^^^^^^^^^^^^
          |
          = note: this error originates in the attribute macro \`tokio::main\` (in Nightly builds, run with -Z macro-backtrace for more info)

        error: could not compile \`kasir-async\` (bin "kasir-async") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya jelas. Jenis runtime bawaan adalah `multi_thread`, tetapi fitur `rt-multi-thread` tidak dipasang. Dokumentasi `tokio::main` menjelaskan bahwa tanpa pilihan, atribut ini memakai runtime banyak thread, yang membutuhkan fitur tersebut. Contoh di internet biasanya memasang tokio dengan fitur `full`, yang memasang semuanya.',
      ),
      p(
        'Ada dua perbaikan. Tambahkan fitur `rt-multi-thread`, atau pilih runtime satu thread dengan `flavor = "current_thread"` seperti program di bagian 2. Jalur ini memilih yang kedua, karena fitur yang lebih sedikit berarti crate yang lebih sedikit, dan urutan kerja runtime satu thread bisa ditebak sehingga keluaran setiap contoh selalu sama.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`main` `function is not allowed to be` `async`',
            'Tidak ada runtime yang menjalankan `main`',
            'Tambahkan `#[tokio::main(flavor = "current_thread")]`',
          ],
          [
            '`The default runtime flavor is` `multi_thread`, `but the` `rt-multi-thread` `feature is disabled`',
            '`#[tokio::main]` tanpa pilihan butuh runtime banyak thread',
            'Pilih `flavor = "current_thread"`, atau pasang fitur `rt-multi-thread`',
          ],
          [
            '`unused implementer of` `Future` `that must be used`',
            'Future dibuat tetapi tidak di-await',
            'Tambahkan `.await`, atau jalankan sebagai task di sub-bab 3.2',
          ],
          [
            '`unused dependency` `tokio`',
            'tokio sudah di `Cargo.toml` tetapi belum dipakai kode',
            'Hilang dengan sendirinya begitu tokio dipakai',
          ],
        ],
      ),
      p(
        'Error kedua bukan dari compiler Rust, melainkan dari macro `tokio::main`, yang memeriksa fitur yang dipasang sebelum kodenya di-compile. Pesan seperti ini biasanya langsung menyebut perbaikannya.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira memanggil fungsi async langsung menjalankannya',
            'Fungsi biasa begitu',
            'Hanya future yang dibuat. Isinya berjalan saat di-await',
          ],
          [
            'Mengira async otomatis membuat pekerjaan bersamaan',
            'Async identik dengan bersamaan',
            'Dua `await` berurutan berjalan satu per satu',
          ],
          [
            'Menyalin `#[tokio::main]` dengan fitur minimal',
            'Contoh di internet memakainya',
            'Butuh `rt-multi-thread`. Pilih `current_thread` atau pasang fiturnya',
          ],
          [
            'Memasang tokio dengan fitur `full` untuk semua project',
            'Supaya tidak ada yang kurang',
            'Mengunduh dan meng-compile banyak hal yang tidak dipakai',
          ],
        ],
      ),
      p(
        'Kesalahan kedua akan dijawab sub-bab berikutnya. Kebersamaan dalam async harus diminta, dengan task atau dengan macro seperti `join`, sama seperti thread di Bab 2 harus dibuat dengan `thread::spawn`.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Sub-bab 3.2 membahas task, future yang dijalankan runtime di latar belakang seperti thread, dan kenapa `std::thread::sleep` di dalam kode async menghentikan semua pekerjaan lain.',
      ),

      references(
        {
          label: 'Fundamentals of Asynchronous Programming: Async, Await, Futures, and Streams',
          href: 'https://doc.rust-lang.org/stable/book/ch17-00-async-await.html',
          source: 'The Rust Programming Language',
          note: 'Kenapa async dan bedanya dengan thread',
        },
        {
          label: 'Futures and the Async Syntax',
          href: 'https://doc.rust-lang.org/stable/book/ch17-01-futures-and-syntax.html',
          source: 'The Rust Programming Language',
          note: 'Future yang malas, await, runtime, dan E0752',
        },
        {
          label: 'Attribute Macro main',
          href: 'https://docs.rs/tokio/1.54.1/tokio/attr.main.html',
          source: 'tokio 1.54.1',
          note: 'Atribut main milik tokio, flavor current_thread, dan fitur rt-multi-thread',
        },
      ),
    ],
  ),
  written(
    'task-dan-sleep',
    'Task dan sleep',
    9,
    'Menjalankan future di latar belakang dengan spawn milik tokio, JoinHandle yang di-await seperti join pada thread, task yang menghasilkan nilai, urutan kerja yang pasti di runtime current_thread, sleep milik tokio yang menyerahkan giliran, dan sleep milik std yang menghentikan semua task lain.',
    [
      p(
        'Di sub-bab 3.1, dua `await` berurutan membuat latte dan americano satu per satu. Dapur Kopi Pagi punya dua barista, Rina dan Dimas, yang seharusnya bekerja bersamaan. Di Bab 2, kebersamaan seperti itu dibuat dengan `thread::spawn`. Di dunia async, padanannya adalah task.',
      ),
      p(
        'Rust Book menyebut bahwa task mirip thread, tetapi dijalankan dan diatur oleh runtime, bukan oleh sistem operasi. Banyak task bisa berbagi satu thread, karena setiap kali sebuah task menunggu, runtime memberikan giliran ke task lain. Sub-bab ini membahas cara membuat task, cara menunggunya, dan satu kesalahan yang menggagalkan semuanya.',
      ),

      terms(
        {
          term: 'task',
          meaning:
            'Future yang diserahkan ke runtime untuk dijalankan sendiri di latar belakang. Runtime yang mengatur kapan setiap task mendapat giliran, dan giliran berpindah setiap kali sebuah task berhenti di `await`.',
        },
        {
          term: '`tokio::spawn`',
          meaning:
            'Fungsi yang menyerahkan future ke runtime sebagai task baru dan mengembalikan `JoinHandle`. Task mulai berjalan tanpa harus di-await lebih dulu, berbeda dari future biasa yang malas.',
        },
        {
          term: '`JoinHandle` tokio',
          meaning:
            'Pegangan untuk menunggu task. Rust Book menjelaskan bahwa pegangan itu sendiri adalah future, sehingga ditunggu dengan `await`, dan hasilnya `Result` seperti `join` pada thread.',
        },
        {
          term: '`tokio::time::sleep`',
          meaning:
            'Future yang selesai sesudah waktu tertentu. Selama menunggu, task yang memanggilnya menyerahkan giliran, sehingga task lain bisa berjalan di thread yang sama.',
        },
        {
          term: 'blocking',
          meaning:
            'Kode yang membuat thread berhenti tanpa menyerahkan giliran, seperti `std::thread::sleep` atau perhitungan panjang. Di runtime satu thread, kode blocking menghentikan semua task, bukan hanya task yang menjalankannya.',
        },
      ),

      h2('1. Dua barista sebagai task'),
      code(
        'text',
        `
        $ cargo new dapur-async
            Creating binary (application) \`dapur-async\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd dapur-async
        $ cargo add tokio@1.54.1 --features rt,macros,time,sync
              Adding tokio v1.54.1 to dependencies
                     Features:
                     + macros
                     + rt
                     + sync
                     + time
                     + tokio-macros
                     - bytes
                     - fs
                     - full
                     - io-std
                     - io-uring
                     - io-util
                     - libc
                     - mio
                     - net
                     - parking_lot
                     - process
                     - rt-multi-thread
                     - schedule-latency
                     - signal
                     - signal-hook-registry
                     - socket2
                     - taskdump
                     - test-util
                     - tracing
                     - windows-sys
             Locking 7 packages to highest Rust 1.100.1 compatible versions
        $ cargo build
           Compiling proc-macro2 v1.0.107
           Compiling quote v1.0.47
           Compiling unicode-ident v1.0.27
           Compiling pin-project-lite v0.2.19
           Compiling syn v3.0.10
           Compiling tokio-macros v2.7.2
           Compiling tokio v1.54.1
           Compiling dapur-async v0.1.0 (/home/dimas/belajar-rust/dapur-async)
        warning: unused dependency \`tokio\`
         --> Cargo.toml:7:1
          |
        7 | tokio = { version = "1.54.1", features = ["rt", "macros", "time", "sync"] }
          | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          |
          = note: \`cargo::unused_dependencies\` is set to \`warn\` by default
        help: consider removing the dependency on \`tokio\`
        warning: \`dapur-async\` (manifest) generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 4.30s
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1. Urutan baris Compiling dari Cargo bisa berbeda setiap kali dijalankan.',
        },
      ),
      p(
        'Kali ini tokio sudah ada di cache dari sub-bab 3.1, jadi tidak ada baris Downloaded. Ketujuh crate tetap di-compile sekali untuk project baru ini, dan Cargo meng-compile beberapa sekaligus, sehingga urutan baris Compiling bisa berbeda, seperti disebut kapsinya. Sesudah ini, `cargo run` hanya meng-compile kode kita sendiri. Fungsi `barista` membuat tiga gelas, masing-masing butuh 60 milidetik. Dimas mulai 30 milidetik sesudah Rina.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::time::sleep;

        async fn barista(nama: &str, mulai: u64) {
            sleep(Duration::from_millis(mulai)).await;
            for gelas in 1..=3 {
                println!("{nama} gelas {gelas}");
                sleep(Duration::from_millis(60)).await;
            }
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let rina = tokio::spawn(barista("Rina", 0));
            let dimas = tokio::spawn(barista("Dimas", 30));
            rina.await.unwrap();
            dimas.await.unwrap();
            println!("Semua gelas selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur-async v0.1.0 (/home/dimas/belajar-rust/dapur-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.26s
             Running \`target/debug/dapur-async\`
        Rina gelas 1
        Dimas gelas 1
        Rina gelas 2
        Dimas gelas 2
        Rina gelas 3
        Dimas gelas 3
        Semua gelas selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kedua barista bergantian, Rina di milidetik 0, 60, dan 120, Dimas di 30, 90, dan 150. Setiap `sleep(...).await` menyerahkan giliran ke runtime, dan runtime menjalankan task lain yang sudah siap. Semua ini terjadi di satu thread, thread `main`, karena runtime-nya `current_thread`.',
      ),
      p(
        'Berbeda dari thread di Bab 2, urutan baris di sini selalu sama. Runtime satu thread hanya menjalankan satu task pada satu waktu dan memindahkan giliran tepat di setiap `await`, sehingga dengan selisih waktu sebesar 30 milidetik, urutannya bisa ditebak. Rust Book menyebut bahwa dengan async, yang menentukan giliran adalah runtime, bukan sistem operasi.',
      ),

      h2('2. Menunggu task dan hasilnya'),
      p(
        '`tokio::spawn` mengembalikan `JoinHandle`, dan menunggu task berarti me-await pegangan itu. Task juga bisa menghasilkan nilai, seperti thread di sub-bab 2.1.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::time::sleep;

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let hitung = tokio::spawn(async {
                sleep(Duration::from_millis(20)).await;
                2 * 22_000
            });
            println!("Kasir menunggu hitungan");
            let total = hitung.await.unwrap();
            println!("Total {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur-async v0.1.0 (/home/dimas/belajar-rust/dapur-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.23s
             Running \`target/debug/dapur-async\`
        Kasir menunggu hitungan
        Total 44000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Blok `async { ... }` adalah future tanpa nama fungsi, mirip closure untuk kode async. Task mulai berjalan begitu diserahkan, tetapi baris Kasir menunggu hitungan tercetak lebih dulu, karena `main` belum menyerahkan giliran sampai `hitung.await`. Hasilnya `Result`, dengan `Err` bila task itu panic, dan `unwrap` mengeluarkan 44.000.',
      ),
      p(
        'Satu aturan dari Bab 2 juga berlaku di sini. Rust Book menyebut task yang dibuat ikut dihentikan saat `main` selesai, sama seperti thread. Me-await `JoinHandle` memastikan task itu selesai lebih dulu.',
      ),

      h2('Coba sendiri'),
      p(
        'Di bagian 1, `rina` di-await sebelum `dimas`. Apakah urutan keluarannya berubah bila `dimas` di-await lebih dulu? Tebak dulu.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::time::sleep;

        async fn barista(nama: &str, mulai: u64) {
            sleep(Duration::from_millis(mulai)).await;
            for gelas in 1..=3 {
                println!("{nama} gelas {gelas}");
                sleep(Duration::from_millis(60)).await;
            }
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let rina = tokio::spawn(barista("Rina", 0));
            let dimas = tokio::spawn(barista("Dimas", 30));
            dimas.await.unwrap();
            rina.await.unwrap();
            println!("Semua gelas selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur-async v0.1.0 (/home/dimas/belajar-rust/dapur-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.24s
             Running \`target/debug/dapur-async\`
        Rina gelas 1
        Dimas gelas 1
        Rina gelas 2
        Dimas gelas 2
        Rina gelas 3
        Dimas gelas 3
        Semua gelas selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tidak berubah. Kedua task sudah berjalan sejak `tokio::spawn`, bukan sejak di-await. Urutan `await` hanya menentukan task mana yang ditunggu lebih dulu oleh `main`, bukan urutan kerja barista. Inilah bedanya dengan future biasa di sub-bab 3.1, yang baru berjalan saat di-await.',
      ),

      h2('Rangkuman'),
      ul(
        'Task adalah future yang dijalankan runtime di latar belakang. `tokio::spawn` membuatnya dan mengembalikan `JoinHandle`.',
        'Task mulai berjalan saat dibuat. `JoinHandle` di-await untuk menunggu selesai dan mengambil hasilnya dalam `Result`.',
        'Blok `async { ... }` membuat future tanpa fungsi bernama, praktis untuk task kecil.',
        'Di runtime `current_thread`, giliran berpindah tepat di setiap `await`, sehingga urutannya bisa ditebak.',
        '`tokio::time::sleep` menyerahkan giliran. `std::thread::sleep` dan perhitungan panjang tidak, dan menghentikan semua task.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas sudah terbiasa dengan `std::thread::sleep` dari Bab 2, jadi ia memakainya di fungsi `barista` yang async. Program ter-compile tanpa warning.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;

        async fn barista(nama: &str, mulai: u64) {
            std::thread::sleep(Duration::from_millis(mulai));
            for gelas in 1..=3 {
                println!("{nama} gelas {gelas}");
                std::thread::sleep(Duration::from_millis(60));
            }
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let rina = tokio::spawn(barista("Rina", 0));
            let dimas = tokio::spawn(barista("Dimas", 30));
            rina.await.unwrap();
            dimas.await.unwrap();
            println!("Semua gelas selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur-async v0.1.0 (/home/dimas/belajar-rust/dapur-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.21s
             Running \`target/debug/dapur-async\`
        Rina gelas 1
        Rina gelas 2
        Rina gelas 3
        Dimas gelas 1
        Dimas gelas 2
        Dimas gelas 3
        Semua gelas selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Rina membuat ketiga gelasnya lebih dulu, baru Dimas mulai. Tidak ada lagi kebersamaan. `std::thread::sleep` menghentikan seluruh thread, dan di runtime satu thread itu berarti seluruh runtime. Task Rina tidak pernah menyerahkan giliran, karena tidak ada `await` yang sungguh menunggu, sehingga task Dimas tidak bisa berjalan sampai Rina selesai.',
      ),
      p(
        'Compiler tidak bisa menangkap kesalahan ini, karena `std::thread::sleep` adalah fungsi biasa yang sah dipanggil di mana saja. Aturannya, di dalam kode async, menunggu selalu ditulis dengan versi async, `tokio::time::sleep(...).await`. Hal yang sama berlaku untuk pekerjaan berat seperti perhitungan panjang, yang dibahas di sub-bab 3.5 bersama `spawn_blocking`.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Task berjalan satu per satu, tidak bergantian',
            'Ada kode blocking seperti `std::thread::sleep` di dalam task',
            'Pakai `tokio::time::sleep(...).await`',
          ],
          ['Keluaran task hilang', '`main` selesai sebelum task selesai', 'Await `JoinHandle`-nya'],
          [
            'Baris di `main` tercetak sebelum task mulai',
            '`main` belum menyerahkan giliran',
            'Itu wajar. Task berjalan saat `main` mencapai `await`',
          ],
        ],
      ),
      p(
        'Tidak satu pun gejala di tabel ini menghasilkan pesan. Saat program async terasa lambat atau tidak bersamaan, cari setiap pemanggilan yang menunggu tanpa `.await` di belakangnya.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `std::thread::sleep` di kode async',
            'Sudah biasa dari Bab 2',
            'Seluruh runtime berhenti, semua task ikut menunggu',
          ],
          [
            'Mengira task baru berjalan saat di-await',
            'Future biasa begitu',
            'Task mulai saat `tokio::spawn`, await hanya menunggu hasilnya',
          ],
          [
            'Tidak me-await `JoinHandle`',
            'Task-nya sudah jalan',
            'Task dihentikan saat `main` selesai',
          ],
          [
            'Mengira urutan task sama di semua runtime',
            'Di sini selalu sama',
            'Runtime banyak thread bisa menjalankan task bersamaan dengan urutan yang berubah, seperti thread',
          ],
        ],
      ),
      p(
        'Kesalahan keempat penting saat program pindah ke runtime banyak thread, yang biasa dipakai server. Program yang benar tidak boleh bergantung pada urutan task, sama seperti thread di sub-bab 2.5. Contoh di bab ini memakai runtime satu thread supaya mudah diamati, bukan supaya boleh bergantung pada urutannya.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Membuat task untuk setiap future tidak selalu perlu. Sub-bab 3.3 membahas cara menunggu beberapa future sekaligus dengan `join`, mengambil yang paling cepat dengan `select`, dan membatasi waktu dengan `timeout`.',
      ),

      references(
        {
          label: 'Applying Concurrency with Async',
          href: 'https://doc.rust-lang.org/stable/book/ch17-02-concurrency-with-async.html',
          source: 'The Rust Programming Language',
          note: 'Task, JoinHandle yang di-await, dan runtime yang menentukan giliran',
        },
        {
          label: 'Crate tokio',
          href: 'https://docs.rs/tokio/1.54.1/tokio/',
          source: 'tokio 1.54.1',
          note: 'Gambaran tokio, spawn, dan module time',
        },
      ),
    ],
  ),
  written(
    'banyak-future',
    'Banyak Future Sekaligus',
    9,
    'Menunggu beberapa future tanpa membuat task, beda dua await berurutan dan macro join milik tokio yang menjalankan keduanya bersamaan, macro select milik tokio yang mengambil future paling cepat dan membatalkan sisanya, serta timeout milik tokio untuk membatasi waktu tunggu.',
    [
      p(
        'Pesanan meja empat berisi latte dan americano, dan kasir baru boleh mengantar saat keduanya siap. Di sub-bab 3.1, dua `await` berurutan membuat keduanya satu per satu. Di sub-bab 3.2, task membuat keduanya bersamaan, tetapi butuh `tokio::spawn` dan `JoinHandle` untuk sesuatu yang sesederhana menunggu dua minuman.',
      ),
      p(
        'Rust Book membahas beberapa cara menggabungkan future tanpa membuat task, menunggu semuanya, atau berlomba mengambil yang paling cepat. Di tokio, ketiganya tersedia sebagai `join`, `select`, dan `timeout`. Sub-bab ini memakai ketiganya untuk dapur kasir.',
      ),

      terms(
        {
          term: '`tokio::join!`',
          meaning:
            'Macro yang menjalankan beberapa future bersamaan di task yang sama dan menunggu sampai semuanya selesai, lalu mengembalikan semua hasilnya sebagai tuple sesuai urutan ditulis.',
        },
        {
          term: '`tokio::select!`',
          meaning:
            'Macro yang menjalankan beberapa future bersamaan dan berhenti begitu salah satunya selesai, lalu menjalankan cabang milik future itu. Future yang kalah dibatalkan, dan Rust Book menyebut pola ini perlombaan.',
        },
        {
          term: '`tokio::time::timeout`',
          meaning:
            'Fungsi yang membungkus sebuah future dengan batas waktu. Hasilnya `Ok` berisi hasil future bila selesai tepat waktu, atau `Err` bila waktunya habis lebih dulu, dan future itu tidak ditunggu lagi.',
        },
        {
          term: 'pembatalan (cancellation)',
          meaning:
            'Future yang tidak di-await lagi berhenti di titik `await` terakhirnya dan dilepas, tanpa menjalankan sisa kodenya. Inilah yang terjadi pada future yang kalah di `select` dan yang kehabisan waktu di `timeout`.',
        },
      ),

      h2('1. Dua await berurutan'),
      code(
        'text',
        `
        $ cargo new banyak-future
            Creating binary (application) \`banyak-future\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd banyak-future
        $ cargo add tokio@1.54.1 --features rt,macros,time,sync
              Adding tokio v1.54.1 to dependencies
                     Features:
                     + macros
                     + rt
                     + sync
                     + time
                     + tokio-macros
                     - bytes
                     - fs
                     - full
                     - io-std
                     - io-uring
                     - io-util
                     - libc
                     - mio
                     - net
                     - parking_lot
                     - process
                     - rt-multi-thread
                     - schedule-latency
                     - signal
                     - signal-hook-registry
                     - socket2
                     - taskdump
                     - test-util
                     - tracing
                     - windows-sys
             Locking 7 packages to highest Rust 1.100.1 compatible versions
        $ cargo build
           Compiling proc-macro2 v1.0.107
           Compiling unicode-ident v1.0.27
           Compiling quote v1.0.47
           Compiling pin-project-lite v0.2.19
           Compiling syn v3.0.10
           Compiling tokio-macros v2.7.2
           Compiling tokio v1.54.1
           Compiling banyak-future v0.1.0 (/home/dimas/belajar-rust/banyak-future)
        warning: unused dependency \`tokio\`
         --> Cargo.toml:7:1
          |
        7 | tokio = { version = "1.54.1", features = ["rt", "macros", "time", "sync"] }
          | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          |
          = note: \`cargo::unused_dependencies\` is set to \`warn\` by default
        help: consider removing the dependency on \`tokio\`
        warning: \`banyak-future\` (manifest) generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 4.35s
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1. Urutan baris Compiling dari Cargo bisa berbeda setiap kali dijalankan.',
        },
      ),
      p(
        'Fungsi `buat` menunggu sejumlah milidetik, mencetak bahwa minumannya selesai, lalu mengembalikan teks. Kedua future dibuat lebih dulu, baru di-await satu per satu.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::time::sleep;

        async fn buat(menu: &str, milidetik: u64) -> String {
            sleep(Duration::from_millis(milidetik)).await;
            println!("{menu} selesai dibuat");
            format!("{menu} siap")
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let latte = buat("Latte", 100);
            let americano = buat("Americano", 50);
            let latte = latte.await;
            let americano = americano.await;
            println!("{latte}, {americano}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling banyak-future v0.1.0 (/home/dimas/belajar-rust/banyak-future)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.18s
             Running \`target/debug/banyak-future\`
        Latte selesai dibuat
        Americano selesai dibuat
        Latte siap, Americano siap
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Latte selesai lebih dulu walaupun americano lebih cepat. Kedua future memang sudah dibuat, tetapi future itu malas. Americano baru mulai saat `americano.await`, sesudah latte selesai 100 milidetik. Total waktunya kira-kira 150 milidetik, jumlah keduanya.',
      ),

      h2('2. join, menunggu semuanya'),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::time::sleep;

        async fn buat(menu: &str, milidetik: u64) -> String {
            sleep(Duration::from_millis(milidetik)).await;
            println!("{menu} selesai dibuat");
            format!("{menu} siap")
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let (latte, americano) = tokio::join!(buat("Latte", 100), buat("Americano", 50));
            println!("{latte}, {americano}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling banyak-future v0.1.0 (/home/dimas/belajar-rust/banyak-future)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.18s
             Running \`target/debug/banyak-future\`
        Americano selesai dibuat
        Latte selesai dibuat
        Latte siap, Americano siap
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini americano selesai lebih dulu. `tokio::join!` menjalankan kedua future bersamaan, berpindah dari satu ke yang lain setiap kali salah satunya berhenti di `await`, dan baru kembali saat keduanya selesai. Hasilnya tuple dengan urutan sesuai yang ditulis, latte lalu americano, bukan urutan selesai. Totalnya kira-kira 100 milidetik, waktu yang paling lama, bukan jumlahnya.',
      ),
      p(
        'Rust Book menyebut `join` adil, ia memeriksa setiap future bergantian dan tidak membiarkan satu berlari jauh di depan bila yang lain siap. Bedanya dengan task, semua ini terjadi di dalam satu task, tanpa `tokio::spawn`.',
      ),

      h2('3. select, mengambil yang paling cepat'),
      p(
        'Kadang yang dibutuhkan bukan semuanya, melainkan yang pertama. Dua barista membuat latte yang sama, dan pelanggan menerima yang lebih dulu jadi.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::time::sleep;

        async fn buat(menu: &str, milidetik: u64) -> String {
            sleep(Duration::from_millis(milidetik)).await;
            format!("{menu} siap")
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            tokio::select! {
                minuman = buat("Latte", 100) => println!("Barista Rina lebih dulu, {minuman}"),
                minuman = buat("Latte", 60) => println!("Barista Dimas lebih dulu, {minuman}"),
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling banyak-future v0.1.0 (/home/dimas/belajar-rust/banyak-future)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running \`target/debug/banyak-future\`
        Barista Dimas lebih dulu, Latte siap
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Setiap cabang `tokio::select!` ditulis `pola = future => kode`. Begitu latte Dimas selesai di 60 milidetik, cabangnya dijalankan dengan hasil itu di `minuman`, dan `select` selesai. Latte Rina tidak pernah selesai. Future-nya dibatalkan, berhenti di `sleep` terakhirnya dan dilepas. Rust Book menyebut pola ini perlombaan, dan mengingatkan bahwa future yang kalah tidak menjalankan sisa kodenya.',
      ),

      h2('Coba sendiri'),
      p(
        'Ubah waktu Rina menjadi 40 milidetik, lebih cepat dari Dimas, lalu tebak cabang mana yang dijalankan.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::time::sleep;

        async fn buat(menu: &str, milidetik: u64) -> String {
            sleep(Duration::from_millis(milidetik)).await;
            format!("{menu} siap")
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            tokio::select! {
                minuman = buat("Latte", 40) => println!("Barista Rina lebih dulu, {minuman}"),
                minuman = buat("Latte", 60) => println!("Barista Dimas lebih dulu, {minuman}"),
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling banyak-future v0.1.0 (/home/dimas/belajar-rust/banyak-future)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.16s
             Running \`target/debug/banyak-future\`
        Barista Rina lebih dulu, Latte siap
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini Rina yang lebih dulu, dan future Dimas yang dibatalkan. Urutan cabang di dalam `select` tidak menentukan siapa yang menang. Yang menentukan adalah future mana yang selesai lebih dulu.',
      ),

      h2('Rangkuman'),
      ul(
        'Future yang dibuat lalu di-await satu per satu berjalan berurutan, karena future baru mulai saat di-await.',
        '`tokio::join!` menjalankan beberapa future bersamaan di satu task dan mengembalikan semua hasil sesuai urutan ditulis.',
        '`tokio::select!` mengambil future yang pertama selesai dan membatalkan sisanya.',
        'Future yang dibatalkan berhenti di `await` terakhirnya dan tidak menjalankan sisa kodenya.',
        '`tokio::time::timeout` membatasi waktu tunggu dan memberi `Err` bila waktunya habis.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kopi tubruk butuh waktu jauh lebih lama dari menu lain, dan pelanggan aplikasi tidak mau menunggu tanpa kabar. Bu Rina menetapkan aturan, bila minuman belum siap dalam 200 milidetik di program ini, kasir menawarkan menu lain. `timeout` membungkus future pembuatan minuman dengan batas itu.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::time::{sleep, timeout};

        async fn buat(menu: &str, milidetik: u64) -> String {
            sleep(Duration::from_millis(milidetik)).await;
            format!("{menu} siap")
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let cepat = timeout(Duration::from_millis(200), buat("Americano", 50)).await;
            println!("{cepat:?}");
            let lambat = timeout(Duration::from_millis(200), buat("Kopi tubruk", 400)).await;
            println!("{lambat:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling banyak-future v0.1.0 (/home/dimas/belajar-rust/banyak-future)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.18s
             Running \`target/debug/banyak-future\`
        Ok("Americano siap")
        Err(Elapsed(()))
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Americano selesai dalam 50 milidetik, jadi hasilnya `Ok` berisi teksnya. Kopi tubruk butuh 400 milidetik, melebihi batas, jadi hasilnya `Err(Elapsed(()))` sesudah 200 milidetik, tanpa menunggu sisanya. Future kopi tubruk dibatalkan seperti yang kalah di `select`. Cara kerjanya bisa dibayangkan sebagai perlombaan antara future itu dan sebuah `sleep`, dan Rust Book membangun fungsi timeout sendiri persis dengan cara itu.',
      ),
      p(
        'Di program sungguhan, `Err` dari `timeout` ditangani dengan `match`, misalnya mengirim kabar ke pelanggan. Praktik di sub-bab 3.5 melakukan persis itu untuk beberapa pesanan sekaligus.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Future berjalan satu per satu padahal ingin bersamaan',
            'Di-await berurutan',
            'Pakai `tokio::join!`, atau `tokio::spawn` untuk task',
          ],
          [
            'Kode sesudah `await` di sebuah future tidak pernah berjalan',
            'Future itu kalah di `select` atau kehabisan waktu di `timeout`, lalu dibatalkan',
            'Jangan taruh pekerjaan yang wajib selesai di future yang bisa dibatalkan',
          ],
          [
            '`Err(Elapsed(()))`',
            'Batas waktu `timeout` habis sebelum future selesai',
            'Tangani `Err` dengan `match`, atau naikkan batasnya bila memang terlalu ketat',
          ],
        ],
      ),
      p(
        'Gejala kedua paling halus. Bila future yang bisa dibatalkan sedang setengah jalan mengubah sesuatu, misalnya sudah mengurangi stok tetapi belum mencatat pesanan, pembatalan meninggalkan keadaan yang tidak lengkap, mirip `Mutex` yang tercemar di sub-bab 2.4.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membuat beberapa future lalu me-await berurutan, mengira sudah bersamaan',
            'Semua future sudah dibuat di awal',
            'Future malas, jadi tetap berjalan satu per satu',
          ],
          [
            'Mengira hasil `join` berurutan menurut waktu selesai',
            'Yang selesai duluan terasa harus di depan',
            'Hasil berurutan sesuai yang ditulis',
          ],
          [
            'Mengira future yang kalah di `select` tetap berjalan sampai selesai',
            'Ia sudah mulai',
            'Ia dibatalkan dan sisa kodenya tidak dijalankan',
          ],
          [
            'Memakai `unwrap` pada hasil `timeout`',
            'Biasanya cukup cepat',
            'Panic tepat saat keadaan yang paling perlu ditangani terjadi',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga paling sering menimbulkan bug yang sulit dilacak. Pilih `select` dan `timeout` untuk pekerjaan yang aman dihentikan di tengah, seperti menunggu jawaban, dan jangan untuk pekerjaan yang harus utuh, seperti mencatat pembayaran.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Sub-bab 3.4 membahas channel async, cara task saling mengirim pesan seperti channel di sub-bab 2.3, termasuk kapasitas antrean yang membuat pengirim menunggu bila penerima kewalahan.',
      ),

      references(
        {
          label: 'Working With Any Number of Futures',
          href: 'https://doc.rust-lang.org/stable/book/ch17-03-more-futures.html',
          source: 'The Rust Programming Language',
          note: 'Join yang adil, perlombaan, yield, dan membangun timeout sendiri',
        },
        {
          label: 'Macro select',
          href: 'https://docs.rs/tokio/1.54.1/tokio/macro.select.html',
          source: 'tokio 1.54.1',
          note: 'Macro select dan pembatalan cabang yang kalah',
        },
      ),
    ],
  ),
  written(
    'channel-async',
    'Channel Async',
    11,
    'Mengirim pesan antar task dengan channel mpsc milik tokio, send dan recv yang di-await, perulangan while let yang berhenti saat channel ditutup, beberapa pengirim, kapasitas antrean yang membuat pengirim menunggu bila penerima kewalahan, dan program yang menunggu selamanya karena satu pengirim lupa dilepas, diselidiki dengan timeout.',
    [
      p(
        'Di sub-bab 2.3, kasir di satu thread mengirim pesanan ke barista di thread lain lewat channel. Dalam program async, kasir dan barista adalah task, dan channel dari `std::sync::mpsc` kurang cocok, karena `recv` miliknya memblokir thread, kesalahan yang sama dengan `std::thread::sleep` di sub-bab 3.2.',
      ),
      p(
        'tokio menyediakan channel versi async di `tokio::sync::mpsc`, dengan nama dan cara pakai yang hampir sama, hanya `send` dan `recv` yang di-await. Rust Book memakai channel async yang sama di bab 17, lalu membahas stream, urutan nilai yang datang satu per satu secara async. Trait `Stream` tidak ada di standard library maupun di fitur tokio yang dipasang, jadi jalur ini memakai penerima channel, yang menghasilkan pesan satu per satu dengan cara yang sama.',
      ),

      terms(
        {
          term: '`tokio::sync::mpsc`',
          meaning:
            'Channel async milik tokio dengan banyak pengirim dan satu penerima, seperti versi standard library. `mpsc::channel(10)` membuat channel dengan kapasitas 10 pesan.',
        },
        {
          term: '`while let`',
          meaning:
            'Perulangan yang terus berjalan selama sebuah pola cocok. Rust Book menyebutnya versi perulangan dari `if let` di sub-bab 5.5 Rust Dasar. `while let Some(pesan) = rx.recv().await` berhenti saat `recv` memberi `None`.',
        },
        {
          term: 'kapasitas (bounded channel)',
          meaning:
            'Batas jumlah pesan yang boleh menunggu di channel. Dokumentasi tokio menjelaskan bahwa bila batas itu tercapai, `send` menunggu sampai ada pesan yang diambil penerima.',
        },
        {
          term: 'backpressure',
          meaning:
            'Istilah dokumentasi tokio untuk tekanan balik dari penerima ke pengirim. Saat penerima kewalahan dan antrean penuh, pengirim terpaksa melambat, sehingga antrean tidak tumbuh tanpa batas dan menghabiskan memori.',
        },
        {
          term: 'stream',
          meaning:
            'Rust Book menyebut stream sebagai future yang berurutan, dan membandingkan penerima channel async dengan iterator. Keduanya urutan nilai, tetapi iterator synchronous sedangkan penerima channel asynchronous. Trait `Stream` ada di crate tambahan seperti tokio-stream, dan penerima channel bertindak seperti stream tanpa crate itu.',
        },
      ),

      h2('1. Channel async pertama'),
      code(
        'text',
        `
        $ cargo new antrean-async
            Creating binary (application) \`antrean-async\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd antrean-async
        $ cargo add tokio@1.54.1 --features rt,macros,time,sync
              Adding tokio v1.54.1 to dependencies
                     Features:
                     + macros
                     + rt
                     + sync
                     + time
                     + tokio-macros
                     - bytes
                     - fs
                     - full
                     - io-std
                     - io-uring
                     - io-util
                     - libc
                     - mio
                     - net
                     - parking_lot
                     - process
                     - rt-multi-thread
                     - schedule-latency
                     - signal
                     - signal-hook-registry
                     - socket2
                     - taskdump
                     - test-util
                     - tracing
                     - windows-sys
             Locking 7 packages to highest Rust 1.100.1 compatible versions
        $ cargo build
           Compiling proc-macro2 v1.0.107
           Compiling unicode-ident v1.0.27
           Compiling quote v1.0.47
           Compiling pin-project-lite v0.2.19
           Compiling syn v3.0.10
           Compiling tokio-macros v2.7.2
           Compiling tokio v1.54.1
           Compiling antrean-async v0.1.0 (/home/dimas/belajar-rust/antrean-async)
        warning: unused dependency \`tokio\`
         --> Cargo.toml:7:1
          |
        7 | tokio = { version = "1.54.1", features = ["rt", "macros", "time", "sync"] }
          | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          |
          = note: \`cargo::unused_dependencies\` is set to \`warn\` by default
        help: consider removing the dependency on \`tokio\`
        warning: \`antrean-async\` (manifest) generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 4.39s
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1. Urutan baris Compiling dari Cargo bisa berbeda setiap kali dijalankan.',
        },
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::sync::mpsc;
        use tokio::time::sleep;

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let (tx, mut rx) = mpsc::channel(10);

            tokio::spawn(async move {
                for menu in ["Latte", "Americano", "Kopi susu"] {
                    tx.send(String::from(menu)).await.unwrap();
                    sleep(Duration::from_millis(20)).await;
                }
            });

            while let Some(pesanan) = rx.recv().await {
                println!("Barista menerima {pesanan}");
            }
            println!("Antrean ditutup");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean-async v0.1.0 (/home/dimas/belajar-rust/antrean-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.32s
             Running \`target/debug/antrean-async\`
        Barista menerima Latte
        Barista menerima Americano
        Barista menerima Kopi susu
        Antrean ditutup
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Strukturnya sama dengan sub-bab 2.3, dengan tiga perbedaan. Channel dibuat dengan kapasitas, 10. Kasir adalah task dari `tokio::spawn` dengan blok `async move`, sehingga `tx` pindah ke dalamnya. `send` dan `recv` diakhiri `.await`, karena keduanya bisa menunggu, dan selama menunggu task lain tetap berjalan.',
      ),
      p(
        'Penerima dibaca dengan `while let`. Rust Book menjelaskan alasannya, perulangan `for` tidak bisa dipakai untuk nilai yang datang secara async. `rx.recv().await` memberi `Some(pesanan)` selama ada pesan, dan `None` saat channel ditutup. Begitu task kasir selesai, `tx` dilepas, `recv` memberi `None`, dan perulangan berhenti, persis seperti `for` di sub-bab 2.3.',
      ),

      h2('2. Beberapa pengirim'),
      p(
        'Dua kasir berbagi satu channel dengan `clone`, seperti sub-bab 2.3, dan `tx` asli dilepas segera sesudah salinannya dibagikan.',
      ),
      code(
        'rust',
        `
        use tokio::sync::mpsc;

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let (tx, mut rx) = mpsc::channel(10);

            for kasir in 1..=2 {
                let tx = tx.clone();
                tokio::spawn(async move {
                    tx.send(format!("pesanan dari kasir {kasir}"))
                        .await
                        .unwrap();
                });
            }
            drop(tx);

            while let Some(pesanan) = rx.recv().await {
                println!("Barista menerima {pesanan}");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean-async v0.1.0 (/home/dimas/belajar-rust/antrean-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.27s
             Running \`target/debug/antrean-async\`
        Barista menerima pesanan dari kasir 1
        Barista menerima pesanan dari kasir 2
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di runtime satu thread ini, task dijalankan sesuai urutan dibuat, jadi pesan kasir 1 tiba lebih dulu. Jangan bergantung pada urutan itu. Di runtime banyak thread, kedua kasir bisa benar-benar bersamaan, dan urutannya berubah seperti di Bab 2. Bila urutan penting, kumpulkan lalu urutkan, seperti praktik di sub-bab 3.5.',
      ),

      h2('3. Kapasitas dan backpressure'),
      p(
        'Kini kapasitasnya hanya 2. Kasir mencoba mengirim empat pesanan, sedangkan barista baru mulai mengambil sesudah kasir sempat bekerja. `yield_now` membuat `main` menyerahkan giliran sejenak supaya kasir mulai lebih dulu.',
      ),
      code(
        'rust',
        `
        use tokio::sync::mpsc;

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let (tx, mut rx) = mpsc::channel(2);

            let kasir = tokio::spawn(async move {
                for nomor in 1..=4 {
                    println!("Kasir mengirim pesanan {nomor}");
                    tx.send(nomor).await.unwrap();
                    println!("Pesanan {nomor} masuk antrean");
                }
            });

            tokio::task::yield_now().await;
            println!("Barista mulai mengambil");
            while let Some(nomor) = rx.recv().await {
                println!("Barista mengambil pesanan {nomor}");
            }
            kasir.await.unwrap();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean-async v0.1.0 (/home/dimas/belajar-rust/antrean-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.29s
             Running \`target/debug/antrean-async\`
        Kasir mengirim pesanan 1
        Pesanan 1 masuk antrean
        Kasir mengirim pesanan 2
        Pesanan 2 masuk antrean
        Kasir mengirim pesanan 3
        Barista mulai mengambil
        Barista mengambil pesanan 1
        Barista mengambil pesanan 2
        Pesanan 3 masuk antrean
        Kasir mengirim pesanan 4
        Pesanan 4 masuk antrean
        Barista mengambil pesanan 3
        Barista mengambil pesanan 4
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ikuti barisnya satu per satu. Pesanan 1 dan 2 langsung masuk, antrean kini penuh. Kasir mencoba mengirim pesanan 3, dan `send` menunggu karena tidak ada tempat. Selama kasir menunggu, giliran pindah ke barista, yang mulai mengambil pesanan 1 dan 2. Begitu ada tempat, pesanan 3 masuk, kasir mengirim pesanan 4, lalu barista menghabiskan sisanya. Dokumentasi tokio menyebut perilaku ini backpressure. Kasir dipaksa menunggu barista, sehingga antrean tidak pernah lebih dari dua.',
      ),

      h2('Coba sendiri'),
      p(
        'Naikkan kapasitas menjadi 4, cukup untuk semua pesanan, lalu tebak urutannya sebelum menjalankan.',
      ),
      code(
        'rust',
        `
        use tokio::sync::mpsc;

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let (tx, mut rx) = mpsc::channel(4);

            let kasir = tokio::spawn(async move {
                for nomor in 1..=4 {
                    println!("Kasir mengirim pesanan {nomor}");
                    tx.send(nomor).await.unwrap();
                    println!("Pesanan {nomor} masuk antrean");
                }
            });

            tokio::task::yield_now().await;
            println!("Barista mulai mengambil");
            while let Some(nomor) = rx.recv().await {
                println!("Barista mengambil pesanan {nomor}");
            }
            kasir.await.unwrap();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean-async v0.1.0 (/home/dimas/belajar-rust/antrean-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.18s
             Running \`target/debug/antrean-async\`
        Kasir mengirim pesanan 1
        Pesanan 1 masuk antrean
        Kasir mengirim pesanan 2
        Pesanan 2 masuk antrean
        Kasir mengirim pesanan 3
        Pesanan 3 masuk antrean
        Kasir mengirim pesanan 4
        Pesanan 4 masuk antrean
        Barista mulai mengambil
        Barista mengambil pesanan 1
        Barista mengambil pesanan 2
        Barista mengambil pesanan 3
        Barista mengambil pesanan 4
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kasir kini mengirim keempat pesanan tanpa pernah menunggu, karena antrean tidak pernah penuh, dan barista mengambil semuanya sesudahnya. Memilih kapasitas adalah keputusan desain. Terlalu kecil membuat pengirim sering menunggu, terlalu besar membiarkan antrean menumpuk saat penerima lambat. Ada juga `unbounded_channel`, yang menurut dokumentasi tokio kapasitasnya tak terbatas sehingga `send` selalu langsung selesai. Bila penerima lambat, antreannya terus menumpuk tanpa ada yang memperlambat pengirim.',
      ),

      h2('Rangkuman'),
      ul(
        '`tokio::sync::mpsc::channel(n)` membuat channel async berkapasitas `n`. `send` dan `recv` di-await, sehingga menunggu tanpa memblokir thread.',
        '`while let Some(pesan) = rx.recv().await` menerima sampai channel ditutup, karena perulangan `for` tidak bisa dipakai untuk nilai async.',
        'Pengirim digandakan dengan `clone`. Channel ditutup saat semua pengirim dilepas.',
        'Saat antrean penuh, `send` menunggu sampai ada tempat. Dokumentasi tokio menyebutnya backpressure.',
        'Penerima channel bertindak seperti stream, urutan nilai async. Trait `Stream` sendiri ada di crate tambahan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kesalahan dari sub-bab 2.3 kembali muncul dalam bentuk async. Dimas menggandakan pengirim untuk dua kasir tetapi lupa melepas `tx` asli, dan `while let` miliknya menunggu selamanya. Kali ini ia menyelidikinya dengan `timeout` dari sub-bab 3.3.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::sync::mpsc;
        use tokio::time::timeout;

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let (tx, mut rx) = mpsc::channel(10);

            for kasir in 1..=2 {
                let tx = tx.clone();
                tokio::spawn(async move {
                    tx.send(format!("pesanan dari kasir {kasir}"))
                        .await
                        .unwrap();
                });
            }

            for _ in 0..2 {
                println!("{:?}", rx.recv().await);
            }

            let tunggu = Duration::from_millis(200);
            println!("Sesudah dua pesanan {:?}", timeout(tunggu, rx.recv()).await);
            drop(tx);
            println!("Sesudah drop tx {:?}", timeout(tunggu, rx.recv()).await);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean-async v0.1.0 (/home/dimas/belajar-rust/antrean-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.31s
             Running \`target/debug/antrean-async\`
        Some("pesanan dari kasir 1")
        Some("pesanan dari kasir 2")
        Sesudah dua pesanan Err(Elapsed(()))
        Sesudah drop tx Ok(None)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua pesanan diterima sebagai `Some`. `recv` berikutnya tidak memberi `None`, tetapi kehabisan waktu, `Err(Elapsed(()))`, artinya channel masih terbuka. Sesudah `drop(tx)`, hasilnya `Ok(None)`, channel tertutup. Bentuk hasilnya berbeda dari sub-bab 2.3 karena `timeout` membungkus `Option` dari `recv` di dalam `Result`, tetapi pelajarannya sama. `tx` asli di `main` menahan channel tetap terbuka.',
      ),
      p(
        'Perbaikannya juga sama, `drop(tx)` segera sesudah perulangan yang membagikan salinan, seperti program di bagian 2. Kesalahan yang sama di dunia thread dan dunia async menunjukkan bahwa konsepnya, siapa memegang ujung pengirim, lebih penting daripada alatnya.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`while let` atas penerima tidak pernah berhenti',
            'Masih ada pengirim yang hidup, sering `tx` asli',
            '`drop(tx)` sesudah salinannya dibagikan',
          ],
          [
            'Pengirim berhenti lama di `send`',
            'Antrean penuh, penerima lambat',
            'Itu backpressure. Percepat penerima, atau pertimbangkan kapasitas yang lebih besar',
          ],
          [
            '`timeout` atas `recv` memberi `Err(Elapsed(()))`',
            'Channel terbuka tetapi tidak ada pesan dalam waktu itu',
            'Periksa siapa yang masih memegang pengirim',
          ],
          [
            'Seluruh program berhenti saat menerima',
            'Memakai `std::sync::mpsc` dengan `recv` biasa di kode async',
            'Pakai `tokio::sync::mpsc` dan `.await`',
          ],
        ],
      ),
      p(
        'Gejala terakhir sama dengan `std::thread::sleep` di sub-bab 3.2. Alat dari standard library yang memblokir tidak salah, tetapi di dalam task ia menghentikan runtime. Di kode async, pilih versi async dari tokio.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Lupa `.await` pada `send`',
            'Di sub-bab 2.3 tidak perlu',
            'Future `send` tidak pernah berjalan dan pesan tidak terkirim, compiler memberi warning',
          ],
          [
            'Memakai `for` atas penerima async',
            'Bekerja dengan channel std',
            'Ditolak, karena penerima async bukan iterator. Pakai `while let`',
          ],
          [
            'Memakai `unbounded_channel` di mana-mana',
            'Pengirim tidak pernah menunggu',
            'Antrean bisa tumbuh tanpa batas saat penerima lambat',
          ],
          [
            'Mengandalkan urutan pesan dari beberapa kasir',
            'Di runtime satu thread urutannya tetap',
            'Di runtime banyak thread urutannya berubah',
          ],
        ],
      ),
      p(
        'Kesalahan pertama mudah terlewat karena kodenya tetap ter-compile. Warning tentang future yang tidak dipakai dari sub-bab 3.1 adalah satu-satunya petunjuk, jadi jangan pernah mengabaikannya.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Sub-bab 3.5 menutup bab ini dengan pertanyaan kapan memakai async dan kapan thread, cara menjalankan pekerjaan berat dari kode async dengan `spawn_blocking`, dan praktik dapur async yang memakai semua alat bab ini.',
      ),

      references(
        {
          label: 'Applying Concurrency with Async',
          href: 'https://doc.rust-lang.org/stable/book/ch17-02-concurrency-with-async.html',
          source: 'The Rust Programming Language',
          note: 'Channel async, while let, dan channel yang ditutup',
        },
        {
          label: 'Streams: Futures in Sequence',
          href: 'https://doc.rust-lang.org/stable/book/ch17-04-streams.html',
          source: 'The Rust Programming Language',
          note: 'Stream sebagai urutan future dan perbandingannya dengan iterator',
        },
        {
          label: 'Module mpsc',
          href: 'https://docs.rs/tokio/1.54.1/tokio/sync/mpsc/index.html',
          source: 'tokio 1.54.1',
          note: 'Channel berkapasitas, backpressure, dan unbounded_channel',
        },
      ),
    ],
  ),
  written(
    'async-atau-thread',
    'Async atau Thread',
    11,
    'Panduan Rust Book memilih async untuk pekerjaan yang banyak menunggu dan thread untuk pekerjaan yang membutuhkan prosesor, praktik dapur async dengan empat pesanan yang dibatasi timeout, dikirim lewat channel, dan disusun menjadi struk yang urutannya tetap, lalu perhitungan berat yang membekukan runtime sampai dipindah ke spawn_blocking.',
    [
      p(
        'Dua bab terakhir memberimu dua cara menjalankan pekerjaan bersamaan, thread di Bab 2 dan async di bab ini. Keduanya bisa dipakai untuk dapur dengan banyak barista, jadi pertanyaan yang wajar muncul. Untuk program yang sedang kamu tulis, mana yang tepat?',
      ),
      p(
        'Rust Book menjawabnya dengan panduan sederhana di akhir bab 17, dan menegaskan bahwa keduanya tidak harus dipilih salah satu. Sub-bab ini merangkum panduan itu, lalu membangun dapur async yang memakai semua alat bab ini, dan menutup dengan kesalahan yang paling sering terjadi saat dunia async dan pekerjaan berat bertemu.',
      ),

      terms(
        {
          term: 'pekerjaan I/O-bound',
          meaning:
            'Pekerjaan yang sebagian besar waktunya dihabiskan untuk menunggu, misalnya menunggu jaringan, file, atau pesan dari banyak sumber. Rust Book menyebut async pilihan yang lebih baik untuk pekerjaan seperti ini.',
        },
        {
          term: 'pekerjaan CPU-bound',
          meaning:
            'Pekerjaan yang sebagian besar waktunya dihabiskan untuk menghitung, misalnya mengolah data dalam jumlah besar yang bagian-bagiannya bisa dikerjakan terpisah. Rust Book menyebut thread pilihan yang lebih baik untuk pekerjaan seperti ini.',
        },
        {
          term: '`spawn_blocking`',
          meaning:
            'Fungsi tokio yang menjalankan closure biasa di thread khusus untuk pekerjaan yang memblokir. Dokumentasinya menjelaskan bahwa perhitungan panjang di dalam future tanpa menyerahkan giliran bisa menghalangi runtime menjalankan future lain. Hasilnya `JoinHandle` yang di-await.',
        },
        {
          term: 'executor',
          meaning:
            'Bagian runtime yang menjalankan future dan memindahkan giliran di antara mereka. Kode yang tidak pernah menyerahkan giliran membuat executor tidak bisa menjalankan apa pun selain kode itu.',
        },
      ),

      h2('1. Kapan async, kapan thread'),
      table(
        ['Jenis pekerjaan', 'Contoh di kasir', 'Pilihan menurut Rust Book'],
        [
          [
            'Banyak menunggu dari banyak sumber',
            'Pesanan dari aplikasi, konfirmasi pembayaran, printer struk',
            'Async',
          ],
          [
            'Banyak menghitung, bisa dipecah',
            'Menghitung rekap penjualan setahun, mengolah foto menu',
            'Thread',
          ],
          ['Keduanya', 'Melayani pesanan sambil menghitung laporan', 'Pakai keduanya bersamaan'],
        ],
      ),
      p(
        'Rust Book juga menjelaskan alasan di balik panduan itu. Thread dikelola sistem operasi dan memakai cukup banyak memori untuk setiap thread, sedangkan task dikelola runtime dan jauh lebih ringan, sehingga ribuan task yang menunggu tidak masalah. Sebaliknya, task hanya menyerahkan giliran di `await`, jadi pekerjaan yang terus menghitung tanpa `await` tidak cocok dijalankan sebagai task. Book juga menyebut banyak runtime memakai beberapa thread di balik layar, memindahkan task di antara thread itu, sehingga async dan thread bukan dunia yang terpisah.',
      ),

      h2('2. Praktik, dapur async'),
      code(
        'text',
        `
        $ cargo new dapur-async
            Creating binary (application) \`dapur-async\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd dapur-async
        $ cargo add tokio@1.54.1 --features rt,macros,time,sync
              Adding tokio v1.54.1 to dependencies
                     Features:
                     + macros
                     + rt
                     + sync
                     + time
                     + tokio-macros
                     - bytes
                     - fs
                     - full
                     - io-std
                     - io-uring
                     - io-util
                     - libc
                     - mio
                     - net
                     - parking_lot
                     - process
                     - rt-multi-thread
                     - schedule-latency
                     - signal
                     - signal-hook-registry
                     - socket2
                     - taskdump
                     - test-util
                     - tracing
                     - windows-sys
             Locking 7 packages to highest Rust 1.100.1 compatible versions
        $ cargo build
           Compiling proc-macro2 v1.0.107
           Compiling quote v1.0.47
           Compiling unicode-ident v1.0.27
           Compiling pin-project-lite v0.2.19
           Compiling syn v3.0.10
           Compiling tokio-macros v2.7.2
           Compiling tokio v1.54.1
           Compiling dapur-async v0.1.0 (/home/dimas/belajar-rust/dapur-async)
        warning: unused dependency \`tokio\`
         --> Cargo.toml:7:1
          |
        7 | tokio = { version = "1.54.1", features = ["rt", "macros", "time", "sync"] }
          | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          |
          = note: \`cargo::unused_dependencies\` is set to \`warn\` by default
        help: consider removing the dependency on \`tokio\`
        warning: \`dapur-async\` (manifest) generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 4.38s
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1. Urutan baris Compiling dari Cargo bisa berbeda setiap kali dijalankan.',
        },
      ),
      p(
        'Empat pesanan masuk sekaligus dari aplikasi. Setiap pesanan menjadi task, dibatasi `timeout` 200 milidetik seperti aturan Bu Rina di sub-bab 3.3, lalu mengirim hasilnya lewat channel async dari sub-bab 3.4. Kasir mencatat urutan pesanan selesai, lalu menyusun struk berurutan nomor pesanan.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::sync::mpsc;
        use tokio::time::{sleep, timeout};

        async fn buat(menu: &str, milidetik: u64) -> String {
            sleep(Duration::from_millis(milidetik)).await;
            format!("{menu} siap")
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let batas = Duration::from_millis(200);
            let pesanan = [
                (1, "Latte", 80),
                (2, "Americano", 30),
                (3, "Kopi tubruk", 400),
                (4, "Kopi susu", 50),
            ];

            let (tx, mut rx) = mpsc::channel(10);
            for (nomor, menu, milidetik) in pesanan {
                let tx = tx.clone();
                tokio::spawn(async move {
                    let hasil = match timeout(batas, buat(menu, milidetik)).await {
                        Ok(teks) => teks,
                        Err(_) => format!("{menu} terlalu lama, tawarkan menu lain"),
                    };
                    tx.send((nomor, hasil)).await.unwrap();
                });
            }
            drop(tx);

            let mut semua = Vec::new();
            while let Some((nomor, hasil)) = rx.recv().await {
                println!("Selesai pesanan {nomor}");
                semua.push((nomor, hasil));
            }

            semua.sort();
            println!("Struk");
            for (nomor, hasil) in &semua {
                println!("  {nomor}. {hasil}");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur-async v0.1.0 (/home/dimas/belajar-rust/dapur-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.39s
             Running \`target/debug/dapur-async\`
        Selesai pesanan 2
        Selesai pesanan 4
        Selesai pesanan 1
        Selesai pesanan 3
        Struk
          1. Latte siap
          2. Americano siap
          3. Kopi tubruk terlalu lama, tawarkan menu lain
          4. Kopi susu siap
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesanan selesai menurut waktunya, americano di 30 milidetik, kopi susu di 50, latte di 80, dan kopi tubruk dihentikan `timeout` di 200. Keempatnya berjalan bersamaan, jadi total waktunya sekitar 200 milidetik, bukan jumlah semua waktu. Struk tetap urut nomor pesanan karena hasil dikumpulkan lalu diurutkan dengan `sort`, pola yang sama dengan praktik sub-bab 2.5.',
      ),
      p(
        'Setiap bagian program datang dari sub-bab sebelumnya. `tokio::spawn` dan `async move` dari 3.2, `timeout` beserta `match` atas hasilnya dari 3.3, channel, `drop(tx)`, dan `while let` dari 3.4. Variabel `batas` bertipe `Duration` yang `Copy`, sehingga setiap task mendapat salinannya lewat `move`, aturan dari sub-bab 2.2.',
      ),

      h2('Coba sendiri'),
      p(
        'Bu Rina melonggarkan aturan menjadi 500 milidetik. Ubah `batas`, lalu tebak apa yang berubah di struk dan apa yang tidak.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::sync::mpsc;
        use tokio::time::{sleep, timeout};

        async fn buat(menu: &str, milidetik: u64) -> String {
            sleep(Duration::from_millis(milidetik)).await;
            format!("{menu} siap")
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let batas = Duration::from_millis(500);
            let pesanan = [
                (1, "Latte", 80),
                (2, "Americano", 30),
                (3, "Kopi tubruk", 400),
                (4, "Kopi susu", 50),
            ];

            let (tx, mut rx) = mpsc::channel(10);
            for (nomor, menu, milidetik) in pesanan {
                let tx = tx.clone();
                tokio::spawn(async move {
                    let hasil = match timeout(batas, buat(menu, milidetik)).await {
                        Ok(teks) => teks,
                        Err(_) => format!("{menu} terlalu lama, tawarkan menu lain"),
                    };
                    tx.send((nomor, hasil)).await.unwrap();
                });
            }
            drop(tx);

            let mut semua = Vec::new();
            while let Some((nomor, hasil)) = rx.recv().await {
                println!("Selesai pesanan {nomor}");
                semua.push((nomor, hasil));
            }

            semua.sort();
            println!("Struk");
            for (nomor, hasil) in &semua {
                println!("  {nomor}. {hasil}");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur-async v0.1.0 (/home/dimas/belajar-rust/dapur-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.20s
             Running \`target/debug/dapur-async\`
        Selesai pesanan 2
        Selesai pesanan 4
        Selesai pesanan 1
        Selesai pesanan 3
        Struk
          1. Latte siap
          2. Americano siap
          3. Kopi tubruk siap
          4. Kopi susu siap
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Urutan selesai tidak berubah, tetapi kopi tubruk kini sempat jadi dalam 400 milidetik dan tercatat siap. Batas waktu adalah keputusan bisnis, bukan keputusan teknis, dan kode yang baik membuatnya mudah diubah di satu tempat, seperti variabel `batas` di sini.',
      ),

      h2('Rangkuman'),
      ul(
        'Async cocok untuk pekerjaan yang banyak menunggu dari banyak sumber, thread cocok untuk pekerjaan yang banyak menghitung.',
        'Task jauh lebih ringan dari thread, tetapi hanya menyerahkan giliran di `await`.',
        'Pola dapur async, task per pesanan, `timeout` per pekerjaan, hasil lewat channel, lalu disusun di satu tempat.',
        'Perhitungan panjang di dalam task membekukan runtime satu thread, sama seperti `std::thread::sleep`.',
        '`spawn_blocking` menjalankan pekerjaan berat di thread khusus, sehingga task lain tetap berjalan, dan hasilnya di-await.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Layar kasir menampilkan detak setiap 100 milidetik sebagai tanda program masih hidup. Bu Rina meminta rekap omzet setahun, dan Dimas menambahkan perhitungannya langsung di `main`, sebuah perulangan tiga ratus juta langkah.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::time::sleep;

        fn hitung_omzet_setahun() -> u64 {
            let mut total: u64 = 0;
            for hari in 0..300_000_000u64 {
                total += hari % 7;
            }
            total
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let jam = tokio::spawn(async {
                for detik in 1..=3 {
                    println!("Layar kasir hidup, detik {detik}");
                    sleep(Duration::from_millis(100)).await;
                }
            });
            sleep(Duration::from_millis(10)).await;
            println!("Mulai menghitung omzet setahun");
            let total = hitung_omzet_setahun();
            println!("Omzet setahun selesai dihitung, {total}");
            jam.await.unwrap();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur-async v0.1.0 (/home/dimas/belajar-rust/dapur-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.26s
             Running \`target/debug/dapur-async\`
        Layar kasir hidup, detik 1
        Mulai menghitung omzet setahun
        Omzet setahun selesai dihitung, 899999997
        Layar kasir hidup, detik 2
        Layar kasir hidup, detik 3
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Detak kedua dan ketiga baru muncul sesudah perhitungan selesai, padahal seharusnya muncul setiap 100 milidetik. Selama menghitung, `main` tidak pernah sampai ke `await`, sehingga executor tidak bisa memberi giliran ke task layar. Bagi pelanggan, layar kasir membeku. Dokumentasi `spawn_blocking` menyebut masalah ini dengan jelas, perhitungan panjang di dalam future tanpa menyerahkan giliran menghalangi executor menjalankan future lain.',
      ),
      p(
        'Perbaikannya memindahkan perhitungan ke thread khusus dengan `spawn_blocking`, lalu me-await hasilnya. Fungsi `hitung_omzet_setahun` tetap fungsi biasa, tidak perlu diubah menjadi async.',
      ),
      code(
        'rust',
        `
        use std::time::Duration;
        use tokio::time::sleep;

        fn hitung_omzet_setahun() -> u64 {
            let mut total: u64 = 0;
            for hari in 0..300_000_000u64 {
                total += hari % 7;
            }
            total
        }

        #[tokio::main(flavor = "current_thread")]
        async fn main() {
            let jam = tokio::spawn(async {
                for detik in 1..=3 {
                    println!("Layar kasir hidup, detik {detik}");
                    sleep(Duration::from_millis(100)).await;
                }
            });
            sleep(Duration::from_millis(10)).await;
            println!("Mulai menghitung omzet setahun");
            let total = tokio::task::spawn_blocking(hitung_omzet_setahun)
                .await
                .unwrap();
            println!("Omzet setahun selesai dihitung, {total}");
            jam.await.unwrap();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur-async v0.1.0 (/home/dimas/belajar-rust/dapur-async)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.27s
             Running \`target/debug/dapur-async\`
        Layar kasir hidup, detik 1
        Mulai menghitung omzet setahun
        Layar kasir hidup, detik 2
        Layar kasir hidup, detik 3
        Omzet setahun selesai dihitung, 899999997
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini detak berjalan terus selama perhitungan, dan hasil omzet muncul sesudahnya, angkanya sama, 899.999.997. Perhitungan berjalan di thread lain, dan `main` menunggunya dengan `await`, yang menyerahkan giliran ke task layar. Inilah contoh panduan Rust Book bahwa async dan thread bisa dipakai bersama, masing-masing untuk bagian yang paling cocok.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Task lain membeku selama sebuah perhitungan berjalan',
            'Perhitungan panjang di dalam task tanpa `await`',
            'Pindahkan ke `spawn_blocking` dan await hasilnya',
          ],
          [
            'Total waktu sama dengan jumlah semua pekerjaan',
            'Pekerjaan di-await satu per satu',
            'Jalankan sebagai task, atau dengan `join`',
          ],
          [
            'Struk urutannya berubah saat runtime diganti',
            'Hasil dicetak menurut urutan selesai',
            'Kumpulkan, urutkan, lalu cetak',
          ],
        ],
      ),
      p(
        'Gejala pertama sering baru terlihat di produksi, saat data yang dihitung sudah besar. Saat menulis kode async, tanyakan untuk setiap perulangan panjang, apakah ada `await` di dalamnya? Bila tidak dan perulangannya bisa lama, ia butuh `spawn_blocking`.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai async untuk semua hal karena terdengar modern',
            'Async lebih ringan dari thread',
            'Pekerjaan yang banyak menghitung tidak mendapat manfaat dan malah membekukan runtime',
          ],
          [
            'Mengubah fungsi perhitungan menjadi `async fn` supaya tidak membekukan',
            'Async terasa tidak memblokir',
            'Tanpa `await` di dalamnya, ia tetap menghitung tanpa menyerahkan giliran',
          ],
          [
            'Memakai `spawn_blocking` untuk pekerjaan yang terus berjalan selamanya',
            'Ia membuat thread',
            'Dokumentasinya menyebut untuk pekerjaan yang akhirnya selesai sendiri. Pakai `thread::spawn` untuk yang terus berjalan',
          ],
          [
            'Memilih antara async atau thread untuk seluruh program',
            'Terasa harus konsisten',
            'Rust Book menyebut keduanya bisa dipakai bersama',
          ],
        ],
      ),
      p(
        'Kesalahan kedua paling menyesatkan, karena kata async terdengar seperti tidak memblokir. Async hanya memberi kesempatan menyerahkan giliran di setiap `await`. Kode di antara dua `await` tetap berjalan tanpa jeda, dan bila bagian itu panjang, semua task lain menunggu.',
      ),
      callout(
        'info',
        'Bab berikutnya',
        'Saran compiler di sub-bab 4.3 Rust Menengah menyebut `Box<dyn Ringkas>`, dan Bab 2 menyinggung trait object beberapa kali. Bab 4 membahasnya, bersama pattern lanjutan, termasuk `while let` yang di bab ini baru dipakai sekilas.',
      ),

      references(
        {
          label: 'Futures, Tasks, and Threads',
          href: 'https://doc.rust-lang.org/stable/book/ch17-06-futures-tasks-threads.html',
          source: 'The Rust Programming Language',
          note: 'Panduan memilih async atau thread, dan memakai keduanya bersama',
        },
        {
          label: 'Function spawn_blocking',
          href: 'https://docs.rs/tokio/1.54.1/tokio/task/fn.spawn_blocking.html',
          source: 'tokio 1.54.1',
          note: 'Menjalankan pekerjaan yang memblokir di thread khusus',
        },
      ),
    ],
  ),
];
