import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Menengah — Chapter 2, five lessons on error handling.
 *
 * panic! and backtraces, Result and the standard library's io::Error, the question mark
 * operator, an error type of one's own with Display and From, and a practice lesson that rebuilds
 * the lesson 1.5 summary so that the menu comes from a file and every rejected line says why. The
 * chapter follows chapter 9 of The Rust Programming Language.
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh. Data files such as menu.txt
 * are file blocks of their own, written by the runner where the lesson shows them, and a missing
 * file is produced with `mv` inside a transcript, so every "file not found" message is real.
 */
export const lessons: LessonDraft[] = [
  written(
    'panic',
    'panic! dan Backtrace',
    13,
    'Dua jenis error di Rust, error yang bisa dipulihkan dan yang tidak, menghentikan program dengan panic!, membaca pesan panic dari kode sendiri dan dari standard library, menelusuri asal panic dengan RUST_BACKTRACE, serta apa yang terjadi pada program saat panic.',
    [
      p(
        'Sepanjang Rust Dasar, kamu sudah bertemu panic berkali-kali. Overflow di sub-bab 2.2, `parse` yang di-`unwrap` di sub-bab 2.6, index di luar batas di sub-bab 1.1, dan kunci map yang tidak ada di sub-bab 1.5. Setiap kali, program berhenti mendadak dan semua yang sedang dikerjakan hilang. Bab ini membahas error secara tuntas, dimulai dari mekanisme yang paling keras itu.',
      ),
      p(
        'Rust Book membagi error menjadi dua kelompok. Error yang bisa dipulihkan, misalnya file yang tidak ditemukan, cukup dilaporkan lalu dicoba lagi. Error yang tidak bisa dipulihkan adalah tanda bug, misalnya mengambil elemen di luar batas array. Banyak bahasa menangani keduanya dengan satu mekanisme bernama exception. Rust tidak punya exception, dan memakai dua alat berbeda, `Result` untuk kelompok pertama dan `panic!` untuk kelompok kedua.',
      ),

      terms(
        {
          term: 'panic',
          meaning:
            'Keadaan saat program Rust berhenti karena menemukan sesuatu yang tidak bisa ditangani. Program mencetak pesan beserta lokasinya, membersihkan memori, lalu keluar. Rust Book menyebut dua cara panic terjadi, yaitu melakukan sesuatu yang membuat kode panic, seperti index di luar batas, atau memanggil macro `panic!` secara langsung.',
        },
        {
          term: '`panic!`',
          meaning:
            'Macro untuk menghentikan program dengan sengaja, diikuti pesan yang menjelaskan alasannya. Pesannya ditulis seperti `println!`, termasuk tanda kurung kurawal untuk menyisipkan nilai.',
        },
        {
          term: 'exception',
          meaning:
            'Mekanisme di banyak bahasa lain untuk melempar error dari satu tempat dan menangkapnya di tempat lain. Rust Book menegaskan bahwa Rust tidak punya exception, sehingga setiap error yang bisa terjadi terlihat di tipe fungsinya atau berupa panic.',
        },
        {
          term: 'backtrace',
          meaning:
            'Daftar fungsi yang sedang berjalan saat panic terjadi, dari yang paling dalam sampai `main`, dibaca "bek-tres". Backtrace menjawab pertanyaan yang tidak dijawab lokasi panic, yaitu siapa yang memanggil fungsi tempat panic terjadi.',
        },
        {
          term: 'environment variable',
          meaning:
            'Pengaturan yang diberikan kepada program dari luar, lewat terminal, bukan lewat kode. `RUST_BACKTRACE=1` adalah environment variable yang meminta program Rust mencetak backtrace saat panic.',
        },
        {
          term: 'unwinding',
          meaning:
            'Yang dilakukan Rust secara bawaan saat panic. Rust Book menjelaskan bahwa Rust berjalan mundur menelusuri setiap fungsi yang sedang berjalan dan membersihkan data miliknya, sehingga memori dikembalikan dengan rapi sebelum program keluar.',
        },
      ),

      h2('1. Panic dengan sengaja'),
      p(
        'Buat project baru. Kasus pertama sederhana. Bila stok susu habis, program pembuat latte tidak boleh melanjutkan, karena hasilnya pasti salah.',
      ),
      code(
        'text',
        `
        $ cargo new darurat
            Creating binary (application) \`darurat\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd darurat
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let stok_susu = 0;
            println!("Membuat latte");
            if stok_susu == 0 {
                panic!("Stok susu habis, latte tidak bisa dibuat");
            }
            println!("Latte siap");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling darurat v0.1.0 (/home/dimas/belajar-rust/darurat)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.49s
             Running \`target/debug/darurat\`
        Membuat latte

        thread 'main' (18) panicked at src/main.rs:5:9:
        Stok susu habis, latte tidak bisa dibuat
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris pertama tercetak, lalu program berhenti di `panic!`, dan baris Latte siap tidak pernah tercetak. Pesan panic terdiri atas tiga baris yang selalu sama bentuknya. Baris pertama menyebut thread `main`, nomor pengenal dari sistem operasi yang berubah setiap kali dijalankan, lalu lokasi `src/main.rs:5:9`, yaitu baris 5 kolom 9, tepat di `panic!`. Baris kedua adalah pesan yang kamu tulis sendiri. Baris ketiga menawarkan backtrace, yang dibahas di bagian 3.',
      ),
      p(
        'Pesan di dalam `panic!` adalah satu-satunya petunjuk bagi orang yang membaca layar saat program berhenti, jadi tulislah seperti pesan untuk rekan kerja. Stok susu habis, latte tidak bisa dibuat jauh lebih berguna daripada error atau gagal.',
      ),

      h2('2. Panic dari kode yang bukan milikmu'),
      p(
        'Panic yang lebih sering terjadi bukan yang kamu tulis sendiri, melainkan yang dipicu standard library. Program berikut punya tiga fungsi yang saling memanggil. `harga_nomor` memanggil `ambil`, dan `ambil` membaca vector dengan kurung siku.',
      ),
      code(
        'rust',
        `
        fn ambil(antrean: &[u32], i: usize) -> u32 {
            antrean[i]
        }

        fn harga_nomor(antrean: &[u32], nomor: usize) -> u32 {
            ambil(antrean, nomor)
        }

        fn main() {
            let antrean = vec![22_000, 18_000];
            println!("{}", harga_nomor(&antrean, 1));
            println!("{}", harga_nomor(&antrean, 2));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling darurat v0.1.0 (/home/dimas/belajar-rust/darurat)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running \`target/debug/darurat\`
        18000

        thread 'main' (55) panicked at src/main.rs:2:5:
        index out of bounds: the len is 2 but the index is 2
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kali ini tidak ada `panic!` di kode, tetapi pesannya sama bentuknya. Kurung siku pada slice memanggil `panic!` di dalam standard library saat index-nya di luar batas, dan pesannya ditulis oleh standard library. Lokasinya menunjuk baris 2, `antrean[i]` di dalam `ambil`, bukan ke tempat nomor 2 dikirim. Di program sekecil ini mudah menebak pemanggilnya. Di program kasir dengan puluhan fungsi yang memanggil `ambil`, lokasi itu saja tidak cukup.',
      ),

      h2('3. Menelusuri asal panic dengan backtrace'),
      p(
        'Baris note di akhir pesan panic menyebut caranya, jalankan dengan environment variable `RUST_BACKTRACE=1`. Perintah `env` menjalankan program dengan environment variable yang ditulis sebelum nama program.',
      ),
      code(
        'text',
        `
        $ env RUST_BACKTRACE=1 cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.01s
             Running \`target/debug/darurat\`
        18000

        thread 'main' (87) panicked at src/main.rs:2:5:
        index out of bounds: the len is 2 but the index is 2
        stack backtrace:
           0: __rustc::rust_begin_unwind
                     at /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/std/src/panicking.rs:676:5
           1: core::panicking::panic_fmt
                     at /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/panicking.rs:80:14
           2: core::panicking::panic_bounds_check
                     at /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/panicking.rs:271:5
           3: darurat::ambil
                     at ./src/main.rs:2:5
           4: darurat::harga_nomor
                     at ./src/main.rs:6:5
           5: darurat::main
                     at ./src/main.rs:12:20
           6: <fn() as core::ops::function::FnOnce<()>>::call_once
                     at /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/ops/function.rs:250:5
        note: Some details are omitted, run with \`RUST_BACKTRACE=full\` for a verbose backtrace.
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Backtrace dibaca dari atas ke bawah, dari fungsi yang paling dalam ke fungsi yang paling luar. Nomor 0 sampai 2 adalah fungsi milik standard library yang menangani panic, ditandai lokasi di dalam folder `/rustc/` milik toolchain. Rust Book menyarankan membaca dari atas sampai menemukan file yang kamu tulis sendiri. Itu nomor 3, `darurat::ambil` di `src/main.rs` baris 2, tempat panic terjadi.',
      ),
      p(
        'Yang tidak bisa diberikan pesan biasa ada di baris-baris berikutnya. Nomor 4, `darurat::harga_nomor` di baris 6, yang memanggil `ambil`. Nomor 5, `darurat::main` di baris 12, yang memanggil `harga_nomor` dengan nomor 2. Kini jelas bahwa masalahnya berawal di `main`, yang meminta nomor antrean ke-2 dari antrean berisi dua pesanan, kesalahan nomor dan index yang sama dengan studi kasus sub-bab 1.1. Kata `darurat` di depan setiap nama fungsi adalah nama crate, nama package yang dibuat `cargo new`.',
      ),
      p(
        'Dua catatan dari Rust Book. Pertama, backtrace selengkap ini membutuhkan debug symbols, informasi tambahan yang disertakan Cargo saat membangun tanpa `--release`, seperti `cargo run` biasa. Kedua, baris terakhir menyebut `RUST_BACKTRACE=full` untuk versi yang lebih panjang, berisi alamat memori setiap fungsi. Untuk mencari asal bug, versi pendek hampir selalu cukup.',
      ),

      h2('4. Yang terjadi saat panic'),
      p(
        'Panic bukan sekadar berhenti. Secara bawaan, Rust melakukan unwinding, berjalan mundur dari fungsi terdalam dan membersihkan data milik setiap fungsi yang dilewati, termasuk vector dan `String` di heap. Itulah sebabnya backtrace bisa mencetak daftar fungsi, karena Rust memang menelusuri daftar itu.',
      ),
      p(
        'Rust Book menyebut pilihan kedua, abort, yaitu langsung berhenti tanpa membersihkan, dan membiarkan sistem operasi mengambil kembali seluruh memori program. Pilihan ini membuat program hasil build lebih kecil, dan dipasang dengan menambahkan `panic = "abort"` di bagian profile pada `Cargo.toml`, misalnya `[profile.release]`. Bagi pembaca layar, pesannya tetap sama. Untuk program kasir, bawaan unwinding sudah tepat, dan sub-bab ini tidak mengubahnya.',
      ),
      table(
        ['Penyebab panic', 'Contoh', 'Pesan baris kedua'],
        [
          ['`panic!` di kode sendiri', 'Bagian 1', 'Pesan yang kamu tulis'],
          [
            'Index di luar batas',
            'Bagian 2',
            '`index out of bounds: the len is 2 but the index is 2`',
          ],
          [
            '`unwrap` pada `None`',
            'Sub-bab 5.4 Rust Dasar',
            '`called` `Option::unwrap()` `on a` `None` `value`',
          ],
          ['`expect` pada `Err`', 'Sub-bab 2.6 Rust Dasar', 'Pesan `expect` diikuti isi error-nya'],
          [
            'Overflow di build debug',
            'Sub-bab 2.2 Rust Dasar',
            '`attempt to add with overflow` dan sejenisnya',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Pesan `panic!` bisa menyisipkan nilai seperti `println!`. Tulis fungsi yang panic dengan menyebut kode yang tidak dikenal, lalu panggil dengan kode yang ada dan yang tidak.',
      ),
      code(
        'rust',
        `
        fn harga(kode: &str) -> u32 {
            match kode {
                "LT" => 22_000,
                "KS" => 18_000,
                _ => panic!("Kode {kode} tidak ada di daftar harga"),
            }
        }

        fn main() {
            println!("LT {}", harga("LT"));
            println!("TH {}", harga("TH"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling darurat v0.1.0 (/home/dimas/belajar-rust/darurat)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/darurat\`
        LT 22000

        thread 'main' (94) panicked at src/main.rs:5:14:
        Kode TH tidak ada di daftar harga
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Arm terakhir `match` berisi `panic!`, dan compiler menerimanya walaupun arm lain menghasilkan `u32`. `panic!` tidak pernah menghasilkan nilai, karena program tidak pernah melewatinya, sehingga ia cocok di posisi bertipe apa pun. Pesannya menyebut kode TH, sehingga yang membaca layar tahu persis apa yang salah. Tetapi tanyakan dulu, apakah kode yang tidak dikenal benar-benar bug? Bila kode itu diketik kasir, jawabannya tidak, dan sub-bab berikutnya menunjukkan alat yang lebih tepat.',
      ),

      h2('Rangkuman'),
      ul(
        'Rust tidak punya exception. Error yang bisa dipulihkan memakai `Result`, dan error yang menandakan bug memakai panic.',
        'Panic terjadi karena `panic!` yang ditulis sendiri atau karena kode lain yang memanggilnya, seperti index di luar batas, `unwrap`, dan `expect`.',
        'Pesan panic menyebut thread, lokasi baris dan kolom, lalu pesannya. Lokasi itu adalah tempat panic, belum tentu asal kesalahannya.',
        '`env RUST_BACKTRACE=1 cargo run` mencetak backtrace. Baca dari atas sampai menemukan file yang kamu tulis sendiri, lalu lanjutkan ke bawah untuk melihat pemanggilnya.',
        'Secara bawaan, panic melakukan unwinding dan membersihkan data setiap fungsi. `panic = "abort"` di profile `Cargo.toml` memilih berhenti langsung.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Di akhir hari, Dimas memasukkan catatan setoran tiga shift ke program yang menjumlahkan semuanya. Shift sore mencatat setoran dengan huruf, karena kasirnya terburu-buru.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = ["450000", "380000", "tiga ratus ribu"];
            let mut total: u32 = 0;
            for teks in catatan {
                let setoran: u32 = teks.parse().expect("Setoran harus angka");
                total += setoran;
                println!("Setoran {setoran}, total sementara {total}");
            }
            println!("Total setoran hari ini {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling darurat v0.1.0 (/home/dimas/belajar-rust/darurat)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/darurat\`
        Setoran 450000, total sementara 450000
        Setoran 380000, total sementara 830000

        thread 'main' (122) panicked at src/main.rs:5:41:
        Setoran harus angka: ParseIntError { kind: InvalidDigit }
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua setoran pertama dijumlahkan, lalu program berhenti di setoran ketiga, dan baris total tidak pernah tercetak. Hasil kerja program sejauh itu, total 830.000, hilang bersama panic. Pesannya jelas, tetapi tidak menyebut setoran mana yang bermasalah, dan yang lebih penting, panic adalah alat yang salah di sini. Catatan setoran ditulis manusia, dan tulisan manusia yang salah adalah kejadian biasa, bukan bug di program.',
      ),
      p(
        'Rust Book merumuskannya sebagai pertanyaan. Apakah kegagalan ini sesuatu yang memang bisa diharapkan terjadi? Bila ya, kembalikan `Result` dan biarkan pemanggil memutuskan. Program ini seharusnya melaporkan setoran yang tidak bisa dibaca dan tetap menjumlahkan sisanya. Sub-bab 2.2 menulis ulang program ini dengan `match` atas `Result`, dan sub-bab 2.3 menambahkan nomor baris ke pesannya.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama bukan error compiler. `panic!` tanpa pesan tetap berjalan, tetapi pesannya tidak menolong siapa pun.',
      ),
      code(
        'rust',
        `
        fn main() {
            let stok_susu = 0;
            if stok_susu == 0 {
                panic!();
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling darurat v0.1.0 (/home/dimas/belajar-rust/darurat)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.05s
             Running \`target/debug/darurat\`

        thread 'main' (158) panicked at src/main.rs:4:9:
        explicit panic
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan explicit panic hanya mengatakan bahwa ada `panic!` yang dipanggil. Orang yang membaca layar harus membuka source code di baris 4 untuk tahu alasannya. Selalu tulis pesannya.',
      ),
      p(
        'Error kedua muncul saat jumlah tanda kurung kurawal tidak sama dengan jumlah nilai yang diberikan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let kode = "XX";
            panic!("Kode {} tidak dikenal, stok {}", kode);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling darurat v0.1.0 (/home/dimas/belajar-rust/darurat)
        error: 2 positional arguments in format string, but there is 1 argument
         --> src/main.rs:3:18
          |
        3 |     panic!("Kode {} tidak dikenal, stok {}", kode);
          |                  ^^                     ^^   ----

        error: could not compile \`darurat\` (bin "darurat") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan `panic!` diperiksa saat compile seperti `println!` di sub-bab 2.5 Rust Dasar. Dua tempat kosong tetapi hanya satu nilai, dan compiler menandai ketiganya. Kesalahan ini ditangkap sebelum program berjalan, sehingga pesan panic yang rusak tidak pernah sampai ke layar kasir.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          ['`explicit panic`', '`panic!()` tanpa pesan', 'Tulis alasan berhenti di dalam `panic!`'],
          [
            '`2 positional arguments in format string, but there is 1 argument`',
            'Jumlah kurung kurawal dan nilai tidak sama',
            'Samakan jumlahnya, atau tulis nama variabel di dalam kurung kurawal',
          ],
          [
            '`run with` `RUST_BACKTRACE=1` `environment variable to display a backtrace`',
            'Bukan error, melainkan saran',
            '`env RUST_BACKTRACE=1 cargo run`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `panic!` atau `expect` untuk ketikan pengguna yang salah',
            'Programnya berhenti dengan pesan yang jelas',
            'Semua pekerjaan yang belum disimpan hilang karena kesalahan yang biasa terjadi',
          ],
          [
            'Hanya membaca lokasi di baris pertama pesan panic',
            'Lokasinya menunjuk baris yang panic',
            'Asal kesalahannya sering ada di pemanggil, yang hanya terlihat di backtrace',
          ],
          [
            'Membaca backtrace dari bawah',
            'Fungsi `main` ada di bawah',
            'Bagian atas berisi standard library. Cari dari atas sampai file sendiri, lalu turun',
          ],
          [
            'Menganggap pesan panic hanya untuk developer',
            'Pengguna tidak membaca pesan teknis',
            'Pesan itu sering satu-satunya petunjuk yang dilaporkan pengguna',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling penting untuk ditinggalkan. Panic adalah alat untuk bug, keadaan yang seharusnya tidak pernah terjadi bila program benar. Ketikan salah, file yang hilang, dan data yang rusak bukan bug, dan sub-bab berikutnya membahas alat untuk menanganinya.',
      ),
      callout(
        'info',
        'Kenapa nomor thread berubah',
        "Angka di dalam kurung sesudah `thread 'main'` diberikan sistem operasi dan berbeda setiap kali program dijalankan, seperti dijelaskan di sub-bab 2.2 Rust Dasar. Bandingkan pesan panic dengan mengabaikan angka itu.",
      ),

      references(
        {
          label: 'Unrecoverable Errors with panic!',
          href: 'https://doc.rust-lang.org/stable/book/ch09-01-unrecoverable-errors-with-panic.html',
          source: 'The Rust Programming Language',
          note: 'panic!, unwinding dan abort, membaca backtrace dengan RUST_BACKTRACE',
        },
        {
          label: 'Error Handling',
          href: 'https://doc.rust-lang.org/stable/book/ch09-00-error-handling.html',
          source: 'The Rust Programming Language',
          note: 'Dua kelompok error dan alasan Rust tidak punya exception',
        },
        {
          label: 'Macro panic',
          href: 'https://doc.rust-lang.org/std/macro.panic.html',
          source: 'The Rust Standard Library',
        },
      ),
    ],
  ),
  written(
    'result',
    'Result, Error yang Bisa Ditangani',
    14,
    'Enum Result dengan varian Ok dan Err, membaca file dengan read_to_string, membedakan jenis error lewat ErrorKind, menulis fungsi sendiri yang mengembalikan Result, memilih expect dengan pesan yang menjelaskan alasan, dan warning untuk Result yang diabaikan.',
    [
      p(
        'Studi kasus sub-bab 2.1 berakhir dengan pertanyaan Rust Book, apakah kegagalan ini memang bisa diharapkan terjadi? Untuk catatan setoran yang ditulis manusia, untuk file menu yang mungkin belum dibuat, dan untuk kode yang diketik kasir, jawabannya ya. Kegagalan seperti itu bukan bug, melainkan bagian dari pekerjaan program, dan program seharusnya punya rencana untuknya.',
      ),
      p(
        'Kamu sudah bertemu alatnya di sub-bab 2.6 Rust Dasar, saat `parse` mengembalikan `Result` dan kamu menanganinya dengan `match`. Sub-bab ini membahas `Result` secara tuntas, mulai dari membaca file menu Kopi Pagi, operasi yang menurut Rust Book bisa gagal dengan banyak cara.',
      ),

      terms(
        {
          term: '`Result<T, E>`',
          meaning:
            'Enum dari standard library untuk pekerjaan yang bisa berhasil atau gagal. Rust Book menuliskan definisinya, `enum Result<T, E> { Ok(T), Err(E) }`. T adalah tipe hasil bila berhasil, E adalah tipe error bila gagal. `Result<String, io::Error>` berarti berhasil membawa `String`, gagal membawa `io::Error`.',
        },
        {
          term: '`Ok` dan `Err`',
          meaning:
            'Dua varian `Result`. `Ok(isi)` membawa hasil yang berhasil, `Err(e)` membawa keterangan kegagalannya. Keduanya ada di prelude, sehingga bisa dipakai tanpa `Result::` di depannya, sama seperti `Some` dan `None`.',
        },
        {
          term: '`fs::read_to_string`',
          meaning:
            'Fungsi di module `std::fs` yang membaca seluruh isi file menjadi satu `String`. Hasilnya `Result<String, io::Error>`, karena file bisa tidak ada, tidak boleh dibaca, atau berisi byte yang bukan UTF-8.',
        },
        {
          term: '`io::Error` dan `ErrorKind`',
          meaning:
            'Tipe error untuk pekerjaan masukan dan keluaran seperti file. Method `kind` mengembalikan `ErrorKind`, enum yang menggolongkan penyebabnya, misalnya `NotFound` untuk file yang tidak ada dan `PermissionDenied` untuk file yang tidak boleh dibaca.',
        },
        {
          term: 'folder kerja (working directory)',
          meaning:
            'Folder tempat program dijalankan, yang menjadi titik awal setiap nama file yang tidak diawali garis miring. `cargo run` menjalankan program dengan folder kerja di folder tempat perintah itu diketik, biasanya folder project.',
        },
      ),

      h2('1. Membaca file menu'),
      p(
        'Buat project baru, lalu buat file `menu.txt` di folder project, sejajar dengan `Cargo.toml`. Setiap baris berisi kode, nama, dan harga, dipisah koma.',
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
        'text',
        `
        KS,Kopi susu,18000
        LT,Latte,22000
        AM,Americano,15000
        `,
        { filename: 'menu.txt' },
      ),
      code(
        'rust',
        `
        use std::fs;

        fn main() {
            let hasil = fs::read_to_string("menu.txt");
            match hasil {
                Ok(isi) => {
                    println!("Menu terbaca, {} byte", isi.len());
                    print!("{isi}");
                }
                Err(e) => println!("Menu tidak bisa dibaca, {e}"),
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
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/menu\`
        Menu terbaca, 53 byte
        KS,Kopi susu,18000
        LT,Latte,22000
        AM,Americano,15000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`use std::fs;` membawa module `fs` ke program, sehingga fungsinya dipanggil dengan `fs::read_to_string`. Hasilnya disimpan di `hasil`, dan tipenya `Result<String, io::Error>`, bukan `String`. Seperti `Option` di sub-bab 5.4 Rust Dasar, compiler tidak mengizinkan isi file dipakai sebelum kemungkinan gagalnya ditangani, dan `match` menangani keduanya. Isi file sudah diakhiri baris baru, jadi dicetak dengan `print!`, bukan `println!`.',
      ),
      p('Sekarang buat file itu hilang dengan mengganti namanya, lalu jalankan lagi.'),
      code(
        'text',
        `
        $ mv menu.txt menu-lama.txt
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/menu\`
        Menu tidak bisa dibaca, No such file or directory (os error 2)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Program tidak di-compile ulang, karena kodenya tidak berubah, dan kali ini berjalan ke arm `Err`. Program tidak panic. Ia mencetak pesan lalu selesai dengan normal. Bagian `{e}` mencetak error dalam bentuk yang ditujukan bagi manusia, No such file or directory, diikuti kode error dari sistem operasi, os error 2.',
      ),

      h2('2. Membedakan jenis error'),
      p(
        'File yang tidak ada dan file yang tidak boleh dibaca membutuhkan saran yang berbeda bagi Bu Rina. Rust Book menunjukkan caranya, periksa `kind` dari error-nya.',
      ),
      code(
        'rust',
        `
        use std::fs;
        use std::io::ErrorKind;

        fn main() {
            match fs::read_to_string("menu.txt") {
                Ok(isi) => print!("{isi}"),
                Err(e) => match e.kind() {
                    ErrorKind::NotFound => println!("menu.txt belum ada, buat dulu di folder ini"),
                    _ => println!("menu.txt tidak bisa dibaca, {e}"),
                },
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
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/menu\`
        menu.txt belum ada, buat dulu di folder ini
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`match` di dalam `match` ini membaca seperti kalimat. Bila berhasil, cetak isinya. Bila gagal karena file tidak ditemukan, sarankan membuatnya. Bila gagal karena hal lain, laporkan error-nya apa adanya. Arm `_` wajib ada, karena `ErrorKind` punya banyak varian lain, seperti `PermissionDenied`, dan `match` harus lengkap. Dokumentasi `ErrorKind` mendaftar semua variannya.',
      ),
      p('Kembalikan file menu sebelum lanjut.'),
      code(
        'text',
        `
        $ mv menu-lama.txt menu.txt
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/menu\`
        KS,Kopi susu,18000
        LT,Latte,22000
        AM,Americano,15000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),

      h2('3. Fungsi yang mengembalikan Result'),
      p(
        'Membaca file baru setengah pekerjaan. Setiap baris masih harus diurai menjadi kode, nama, dan harga, dan penguraian itu juga bisa gagal. Fungsi yang bisa gagal sebaiknya mengembalikan `Result`, sama seperti `read_to_string` dan `parse`. Untuk tipe error-nya, `String` berisi penjelasan sudah cukup untuk sekarang.',
      ),
      code(
        'rust',
        `
        struct Menu {
            kode: String,
            nama: String,
            harga: u32,
        }

        fn urai_menu(baris: &str) -> Result<Menu, String> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split(',') {
                bagian.push(potongan.trim());
            }
            if bagian.len() != 3 {
                return Err(format!("butuh 3 bagian, ada {}", bagian.len()));
            }
            let harga: u32 = match bagian[2].parse() {
                Ok(angka) => angka,
                Err(e) => return Err(format!("harga {} bukan angka, {e}", bagian[2])),
            };
            Ok(Menu {
                kode: bagian[0].to_string(),
                nama: bagian[1].to_string(),
                harga,
            })
        }

        fn main() {
            for baris in ["LT,Latte,22000", "KS,Kopi susu", "AM,Americano,15rb"] {
                match urai_menu(baris) {
                    Ok(menu) => println!("{} {} {}", menu.kode, menu.nama, menu.harga),
                    Err(pesan) => println!("Baris {baris:?} ditolak, {pesan}"),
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
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.13s
             Running \`target/debug/menu\`
        LT Latte 22000
        Baris "KS,Kopi susu" ditolak, butuh 3 bagian, ada 2
        Baris "AM,Americano,15rb" ditolak, harga 15rb bukan angka, invalid digit found in string
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tipe hasil `Result<Menu, String>` adalah janji kepada pemanggil. Fungsi ini memberi `Menu` bila berhasil, atau `String` berisi penjelasan bila gagal, dan tidak pernah panic. Setiap jalan keluar fungsi mematuhi janji itu. Hasil yang berhasil dibungkus `Ok`, dan setiap kegagalan keluar lebih awal dengan `return Err(...)`, seperti `return None` di sub-bab 1.1.',
      ),
      p(
        'Perhatikan `match` atas `parse`. Error dari `parse` bertipe `ParseIntError`, bukan `String`, sehingga tidak bisa dikembalikan langsung. Arm `Err(e)` mengubahnya menjadi `String` dengan `format!`, sekaligus menambahkan teks yang gagal diurai, 15rb, yang tidak disebut pesan aslinya. Pemanggil di `main` tidak perlu tahu bagaimana penguraian dilakukan. Ia hanya memeriksa `Ok` atau `Err`, dan baris yang rusak dilaporkan tanpa menghentikan baris lain.',
      ),

      h2('4. unwrap dan expect pada Result'),
      p(
        '`Result` punya `unwrap` dan `expect` seperti `Option`. Keduanya mengeluarkan isi `Ok`, dan panic bila isinya `Err`. Rust Book menyarankan `expect` dengan pesan yang menjelaskan kenapa operasi itu seharusnya berhasil, bukan sekadar apa yang gagal.',
      ),
      code(
        'rust',
        `
        use std::fs;

        fn main() {
            let menu = fs::read_to_string("menu.txt").expect("menu.txt disertakan bersama program");
            println!("Menu {} baris", menu.lines().count());
            let lama =
                fs::read_to_string("harga-lama.txt").expect("harga-lama.txt disertakan bersama program");
            println!("{lama}");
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
        Menu 3 baris

        thread 'main' (368) panicked at src/main.rs:7:46:
        harga-lama.txt disertakan bersama program: Os { code: 2, kind: NotFound, message: "No such file or directory" }
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'File menu terbaca dan `lines().count()` menghitung tiga baris. File `harga-lama.txt` tidak ada, dan `expect` membuat panic. Pesannya terdiri atas dua bagian yang dipisah titik dua, pesan `expect` milikmu, lalu error aslinya dalam bentuk Debug, `Os { code: 2, kind: NotFound, ... }`. Pesan yang menyatakan anggapan, harga-lama.txt disertakan bersama program, langsung memberi tahu pembaca anggapan mana yang ternyata salah.',
      ),
      table(
        ['Cara', 'Bila `Ok`', 'Bila `Err`', 'Cocok untuk'],
        [
          ['`match`', 'Arm `Ok` berjalan', 'Arm `Err` berjalan', 'Kegagalan yang perlu ditangani'],
          [
            '`expect("alasan")`',
            'Isinya dikeluarkan',
            'Panic dengan alasan dan error asli',
            'Anggapan yang bila salah berarti bug',
          ],
          [
            '`unwrap()`',
            'Isinya dikeluarkan',
            'Panic dengan error asli saja',
            'Contoh singkat dan percobaan',
          ],
        ],
      ),

      h2('Coba sendiri'),
      p(
        'Tulis ulang program setoran dari studi kasus sub-bab 2.1. Setoran yang tidak bisa dibaca dilewati dan dihitung, bukan menghentikan program.',
      ),
      code(
        'rust',
        `
        fn main() {
            let catatan = ["450000", "380000", "tiga ratus ribu", "295000"];
            let mut total: u32 = 0;
            let mut dilewati = 0;
            for teks in catatan {
                match teks.parse::<u32>() {
                    Ok(setoran) => total += setoran,
                    Err(e) => {
                        dilewati += 1;
                        println!("Setoran {teks:?} dilewati, {e}");
                    }
                }
            }
            println!("Total {total}, {dilewati} catatan dilewati");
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
        Setoran "tiga ratus ribu" dilewati, invalid digit found in string
        Total 1125000, 1 catatan dilewati
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Setoran keempat kini ikut terjumlah, walaupun setoran ketiga gagal dibaca. Totalnya 1.125.000 dari tiga setoran yang terbaca, dan laporan jujur menyebut satu catatan dilewati beserta alasannya. Bu Rina tahu persis catatan mana yang harus diperiksa ulang.',
      ),

      h2('Rangkuman'),
      ul(
        '`Result<T, E>` adalah enum dengan varian `Ok(T)` untuk hasil dan `Err(E)` untuk keterangan kegagalan.',
        'Operasi yang bisa gagal karena hal di luar program, seperti membaca file, mengembalikan `Result`, dan compiler memaksa kedua kemungkinannya ditangani.',
        '`kind()` pada `io::Error` memberi `ErrorKind`, sehingga file yang tidak ada bisa ditangani berbeda dari error lain.',
        'Fungsi sendiri yang bisa gagal mengembalikan `Result`, membungkus hasil dengan `Ok`, dan keluar lebih awal dengan `return Err(...)`.',
        '`expect` dengan pesan berisi anggapan lebih baik daripada `unwrap`, dan keduanya hanya untuk kegagalan yang berarti bug.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Program menu berjalan sempurna saat Dimas menjalankannya dengan `cargo run`. Bu Rina menjalankan program hasil build langsung dari folder lain, dan menu tidak terbaca, padahal file-nya ada. Program berikut mencetak folder kerja untuk memperlihatkan sebabnya.',
      ),
      code(
        'rust',
        `
        use std::env;
        use std::fs;

        fn main() {
            let folder = env::current_dir().expect("folder kerja bisa dibaca");
            println!("Folder kerja {}", folder.display());
            match fs::read_to_string("menu.txt") {
                Ok(isi) => println!("Menu terbaca, {} baris", isi.lines().count()),
                Err(e) => println!("menu.txt tidak terbaca, {e}"),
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
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/menu\`
        Folder kerja /home/dimas/belajar-rust/menu
        Menu terbaca, 3 baris
        $ cd ..
        $ ./menu/target/debug/menu
        Folder kerja /home/dimas/belajar-rust
        menu.txt tidak terbaca, No such file or directory (os error 2)
        $ cd menu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Programnya sama persis, file `menu.txt` juga masih di tempat yang sama. Yang berbeda hanya folder kerja. Nama `menu.txt` tanpa garis miring di depannya dicari mulai dari folder kerja, bukan dari folder tempat program berada. Dari folder project, file itu ditemukan. Dari folder `belajar-rust`, program mencari `belajar-rust/menu.txt`, yang memang tidak ada. Perintah terakhir kembali ke folder project untuk contoh berikutnya.',
      ),
      p(
        'Untungnya, program ini memakai `match`, sehingga kegagalan dilaporkan, bukan panic. Perbaikan yang sebenarnya ada dua. Untuk jangka pendek, pesan error sebaiknya menyebut folder kerja, seperti program ini, supaya penyebabnya langsung terlihat. Untuk jangka panjang, lokasi file menu diberikan saat menjalankan program sebagai argumen command line, cara yang dipakai proyek CLI di Bab 6.',
      ),

      h2('Saat error-nya muncul'),
      p('Error pertama muncul saat fungsi bertipe `Result` mengembalikan nilai tanpa `Ok`.'),
      code(
        'rust',
        `
        fn harga(kode: &str) -> Result<u32, String> {
            if kode == "LT" {
                22_000
            } else {
                Err(format!("kode {kode} tidak ada"))
            }
        }

        fn main() {
            println!("{:?}", harga("LT"));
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
         --> src/main.rs:3:9
          |
        1 | fn harga(kode: &str) -> Result<u32, String> {
          |                         ------------------- expected \`Result<u32, String>\` because of return type
        2 |     if kode == "LT" {
        3 |         22_000
          |         ^^^^^^ expected \`Result<u32, String>\`, found integer
          |
          = note: expected enum \`Result<u32, String>\`
                     found type \`{integer}\`
        help: try wrapping the expression in \`Ok\`
          |
        3 |         Ok(22_000)
          |         +++      +

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya sama dengan lupa `Some` di sub-bab 5.4 Rust Dasar, kali ini untuk `Result`. Angka tidak otomatis menjadi `Result`, dan saran `help` membungkusnya dengan `Ok`.',
      ),
      p('Yang kedua bukan error, melainkan warning, dan justru karena itu mudah terlewat.'),
      code(
        'rust',
        `
        use std::fs;

        fn main() {
            fs::write("catatan.txt", "Stok susu tinggal 2 liter\\n");
            println!("Catatan disimpan");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        warning: unused \`Result\` that must be used
         --> src/main.rs:4:5
          |
        4 |     fs::write("catatan.txt", "Stok susu tinggal 2 liter\\n");
          |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
          |
          = note: this \`Result\` may be an \`Err\` variant, which should be handled
          = note: \`#[warn(unused_must_use)]\` (part of \`#[warn(unused)]\`) on by default
        help: use \`let _ = ...\` to ignore the resulting value
          |
        4 |     let _ = fs::write("catatan.txt", "Stok susu tinggal 2 liter\\n");
          |     +++++++

        warning: \`menu\` (bin "menu") generated 1 warning
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/menu\`
        Catatan disimpan
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`fs::write` menulis file dan mengembalikan `Result`, karena menulis juga bisa gagal, misalnya disk penuh. Program ini mengabaikan hasilnya, lalu mencetak Catatan disimpan tanpa tahu apakah itu benar. `Result` ditandai must use oleh standard library, sehingga compiler memperingatkan setiap kali ia dibuang begitu saja. Saran `help`, `let _ = ...`, membuang hasilnya dengan sengaja, dan itu jarang tepat. Untuk catatan stok, tangani dengan `match` atau `expect`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`expected` `Result<u32, String>`, `found integer`',
            'Nilai kembalian tidak dibungkus `Ok`',
            '`Ok(22_000)`',
          ],
          [
            '`unused` `Result` `that must be used`',
            'Hasil operasi yang bisa gagal diabaikan',
            'Tangani dengan `match`, `expect`, atau tanda tanya di sub-bab 2.3',
          ],
          [
            '`No such file or directory (os error 2)`',
            'File tidak ada di folder kerja',
            'Periksa folder kerja dan nama file',
          ],
          [
            '`invalid digit found in string`',
            '`parse` menerima teks yang bukan angka',
            'Tangani `Err` dari `parse`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `unwrap` pada `read_to_string`',
            'File-nya ada di komputer sendiri',
            'Di komputer lain atau folder kerja lain, program panic',
          ],
          [
            'Mengabaikan warning `unused Result`',
            'Hanya warning, program tetap berjalan',
            'Kegagalan menulis file tidak pernah diketahui',
          ],
          [
            'Mengembalikan teks kosong atau 0 saat gagal',
            'Pemanggil tidak perlu `match`',
            'Kegagalan menyamar menjadi data sah, persis masalah yang diselesaikan `Option` dan `Result`',
          ],
          [
            'Menulis pesan `expect` berisi apa yang gagal',
            'Error-nya jadi jelas',
            'Error asli sudah menyebut apa yang gagal. Pesan yang berguna menyebut anggapan yang dilanggar',
          ],
        ],
      ),
      p(
        'Kesalahan pertama hampir tidak terlihat selama program hanya dijalankan di komputer penulisnya. Setiap kali kode menyentuh dunia luar, seperti file, jaringan, atau ketikan pengguna, anggaplah kegagalannya pasti terjadi suatu hari.',
      ),
      callout(
        'tip',
        'Match bertingkat terasa panjang',
        'Fungsi `urai_menu` di bagian 3 menulis `match` hanya untuk meneruskan error ke pemanggil. Pola ini sangat sering muncul, sehingga Rust punya singkatannya, tanda tanya, yang dibahas di sub-bab berikutnya.',
      ),

      references(
        {
          label: 'Recoverable Errors with Result',
          href: 'https://doc.rust-lang.org/stable/book/ch09-02-recoverable-errors-with-result.html',
          source: 'The Rust Programming Language',
          note: 'Definisi Result, match atas error, ErrorKind, unwrap dan expect',
        },
        {
          label: 'Enum Result',
          href: 'https://doc.rust-lang.org/std/result/enum.Result.html',
          source: 'The Rust Standard Library',
        },
        {
          label: 'Function read_to_string',
          href: 'https://doc.rust-lang.org/std/fs/fn.read_to_string.html',
          source: 'The Rust Standard Library',
        },
        {
          label: 'Enum ErrorKind',
          href: 'https://doc.rust-lang.org/std/io/enum.ErrorKind.html',
          source: 'The Rust Standard Library',
          note: 'Daftar varian seperti NotFound dan PermissionDenied',
        },
      ),
    ],
  ),
  written(
    'tanda-tanya',
    'Operator Tanda Tanya',
    17,
    'Meneruskan error ke pemanggil dengan match lalu dengan operator tanda tanya, konversi error otomatis lewat From, Box dyn Error untuk fungsi yang menghadapi beberapa jenis error, main yang mengembalikan Result, tanda tanya pada Option beserta ok_or, dan menambahkan konteks ke pesan error.',
    [
      p(
        'Fungsi `urai_menu` di sub-bab 2.2 menulis `match` hanya untuk melakukan satu hal, yaitu bila gagal, kembalikan error-nya ke pemanggil, dan bila berhasil, lanjutkan. Rust Book menyebut pola ini propagating, meneruskan error, dan menyebutnya begitu sering dipakai sehingga Rust menyediakan operator khusus untuknya, tanda tanya.',
      ),
      p(
        'Sub-bab ini memperlihatkan pola panjangnya lebih dulu, lalu menggantinya dengan tanda tanya, supaya jelas apa yang sebenarnya dilakukan satu karakter itu. Contohnya adalah file catatan setoran kas dari studi kasus sub-bab 2.1, yang kini dibaca dari file.',
      ),

      terms(
        {
          term: 'propagating error',
          meaning:
            'Meneruskan error ke fungsi pemanggil alih-alih menanganinya di tempat. Rust Book menjelaskan alasannya, pemanggil sering lebih tahu apa yang seharusnya dilakukan dengan error itu dibandingkan fungsi yang menemukannya.',
        },
        {
          term: 'operator tanda tanya',
          meaning:
            'Tanda tanya yang ditulis sesudah ekspresi bertipe `Result` atau `Option`. Bila isinya `Ok` atau `Some`, nilainya dikeluarkan dan program lanjut. Bila isinya `Err` atau `None`, fungsi langsung keluar dan mengembalikannya ke pemanggil.',
        },
        {
          term: '`From`',
          meaning:
            'Trait dari standard library untuk mengubah satu tipe menjadi tipe lain. Rust Book menjelaskan bahwa tanda tanya memanggil `From` pada error sebelum mengembalikannya, sehingga error bisa diubah otomatis menjadi tipe error milik fungsi. Trait dibahas di Bab 4.',
        },
        {
          term: '`Box<dyn Error>`',
          meaning:
            'Tipe error yang bisa menampung error jenis apa pun. Rust Book menyarankan membacanya sebagai "error jenis apa saja" untuk sekarang, dan menjelaskan bentuknya di bab trait object, materi Rust Mahir. Membutuhkan `use std::error::Error;`.',
        },
        {
          term: '`ok_or`',
          meaning:
            'Method `Option` yang mengubahnya menjadi `Result`. `Some(x)` menjadi `Ok(x)`, dan `None` menjadi `Err` berisi nilai yang kamu berikan. Dipakai saat `Option` perlu diteruskan dari fungsi yang mengembalikan `Result`.',
        },
      ),

      h2('1. Dari match ke tanda tanya'),
      p('Buat project baru dan file catatan setoran tiga shift.'),
      code(
        'text',
        `
        $ cargo new setoran
            Creating binary (application) \`setoran\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd setoran
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'text',
        `
        450000
        380000
        295000
        `,
        { filename: 'setoran.txt' },
      ),
      p(
        'Fungsi pertama menghitung berapa catatan di sebuah file, dan meneruskan error-nya bila file tidak bisa dibaca. Tulis dulu dengan `match`.',
      ),
      code(
        'rust',
        `
        use std::fs;
        use std::io;

        fn jumlah_catatan(nama: &str) -> Result<usize, io::Error> {
            let isi = match fs::read_to_string(nama) {
                Ok(teks) => teks,
                Err(e) => return Err(e),
            };
            Ok(isi.lines().count())
        }

        fn main() {
            println!("{:?}", jumlah_catatan("setoran.txt"));
            println!("{:?}", jumlah_catatan("tidak-ada.txt"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling setoran v0.1.0 (/home/dimas/belajar-rust/setoran)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/setoran\`
        Ok(3)
        Err(Os { code: 2, kind: NotFound, message: "No such file or directory" })
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`match` itu punya dua arm. Bila berhasil, isinya dikeluarkan ke `isi`. Bila gagal, fungsi keluar saat itu juga dan mengembalikan error yang sama, tanpa diubah. Kini ganti `match` itu dengan tanda tanya.',
      ),
      code(
        'rust',
        `
        use std::fs;
        use std::io;

        fn jumlah_catatan(nama: &str) -> Result<usize, io::Error> {
            let isi = fs::read_to_string(nama)?;
            Ok(isi.lines().count())
        }

        fn main() {
            println!("{:?}", jumlah_catatan("setoran.txt"));
            println!("{:?}", jumlah_catatan("tidak-ada.txt"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling setoran v0.1.0 (/home/dimas/belajar-rust/setoran)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/setoran\`
        Ok(3)
        Err(Os { code: 2, kind: NotFound, message: "No such file or directory" })
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hasilnya identik. Empat baris `match` menjadi satu tanda tanya di ujung `fs::read_to_string(nama)`. Tanda tanya itu berarti, bila hasilnya `Ok`, keluarkan isinya dan lanjutkan, dan bila `Err`, kembalikan dari fungsi ini sekarang juga. Rust Book juga menunjukkan bahwa tanda tanya bisa disambung, sehingga isi fungsi ini bisa ditulis dalam satu baris, `Ok(fs::read_to_string(nama)?.lines().count())`.',
      ),
      p(
        'Ada satu perbedaan kecil yang membuat tanda tanya lebih dari sekadar singkatan `match`. Sebelum mengembalikan error, tanda tanya memanggil `From` untuk mengubah error itu menjadi tipe error milik fungsi. Di contoh ini tipenya sama, `io::Error`, jadi tidak ada yang diubah. Bagian berikutnya memperlihatkan kapan perubahan itu penting.',
      ),

      h2('2. Dua jenis error dalam satu fungsi'),
      p(
        'Fungsi berikutnya menjumlahkan setoran. Ia membaca file, yang bisa gagal dengan `io::Error`, lalu mengurai setiap baris dengan `parse`, yang bisa gagal dengan `ParseIntError`. Tambahkan file setoran kemarin yang salah satu barisnya ditulis dengan huruf.',
      ),
      code(
        'text',
        `
        450000
        380000
        tiga ratus ribu
        `,
        { filename: 'setoran-kemarin.txt' },
      ),
      code(
        'rust',
        `
        use std::fs;
        use std::io;

        fn total_setoran(nama: &str) -> Result<u32, io::Error> {
            let isi = fs::read_to_string(nama)?;
            let mut total = 0;
            for baris in isi.lines() {
                let setoran: u32 = baris.trim().parse()?;
                total += setoran;
            }
            Ok(total)
        }

        fn main() {
            println!("{:?}", total_setoran("setoran.txt"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling setoran v0.1.0 (/home/dimas/belajar-rust/setoran)
        error[E0277]: \`?\` couldn't convert the error to \`std::io::Error\`
         --> src/main.rs:8:48
          |
        4 | fn total_setoran(nama: &str) -> Result<u32, io::Error> {
          |                                 ---------------------- expected \`std::io::Error\` because of this
        ...
        8 |         let setoran: u32 = baris.trim().parse()?;
          |                                         -------^ the trait \`From<ParseIntError>\` is not implemented for \`std::io::Error\`
          |                                         |
          |                                         this can't be annotated with \`?\` because it has type \`Result<_, ParseIntError>\`
          |
          = note: the question mark operation (\`?\`) implicitly performs a conversion on the error value using the \`From\` trait
          = help: \`std::io::Error\` implements trait \`From<T>\`:
                    From<ErrorKind>
                    From<IntoInnerError<W>>
                    From<NulError>
                    From<TryReserveError>
                    From<std::fs::TryLockError>

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`setoran\` (bin "setoran") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tanda tanya pertama diterima, tanda tanya kedua ditolak. Judul pesannya menyebut masalahnya, tanda tanya tidak bisa mengubah error menjadi `std::io::Error`. Label di bawahnya lebih tepat lagi, trait `From<ParseIntError>` tidak diimplementasikan untuk `io::Error`. Artinya, tidak ada cara resmi untuk mengubah error `parse` menjadi error file. Baris `note` menjelaskan mekanismenya, tanda tanya memang melakukan konversi lewat `From`, dan daftar di bawahnya adalah tipe-tipe yang bisa diubah menjadi `io::Error`, tanpa `ParseIntError` di dalamnya.',
      ),
      p(
        'Jalan keluarnya adalah tipe error yang bisa menampung keduanya. `Box<dyn Error>` adalah tipe seperti itu. Setiap error dari standard library bisa diubah menjadi `Box<dyn Error>` lewat `From`, sehingga tanda tanya bekerja untuk keduanya.',
      ),
      code(
        'rust',
        `
        use std::error::Error;
        use std::fs;

        fn total_setoran(nama: &str) -> Result<u32, Box<dyn Error>> {
            let isi = fs::read_to_string(nama)?;
            let mut total = 0;
            for baris in isi.lines() {
                let setoran: u32 = baris.trim().parse()?;
                total += setoran;
            }
            Ok(total)
        }

        fn main() {
            for nama in ["setoran.txt", "setoran-kemarin.txt", "tidak-ada.txt"] {
                match total_setoran(nama) {
                    Ok(total) => println!("{nama}: total {total}"),
                    Err(e) => println!("{nama}: gagal, {e}"),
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
           Compiling setoran v0.1.0 (/home/dimas/belajar-rust/setoran)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/setoran\`
        setoran.txt: total 1125000
        setoran-kemarin.txt: gagal, invalid digit found in string
        tidak-ada.txt: gagal, No such file or directory (os error 2)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tiga file, tiga hasil. File yang lengkap menghasilkan total 1.125.000. File kemarin gagal di baris ketiga, dan pesannya datang dari `parse`. File yang tidak ada gagal di tanda tanya pertama, dan pesannya datang dari sistem operasi. Pemanggil di `main` tidak perlu tahu error mana yang terjadi untuk mencetaknya, karena setiap error bisa dicetak dengan tanda kurung kurawal. Kekurangannya, pemanggil juga tidak bisa lagi membedakan jenisnya dengan mudah. Sub-bab 2.4 membahas pilihan lain untuk keadaan itu.',
      ),

      h2('3. Tanda tanya di main'),
      p(
        'Sejauh ini `main` menangani `Result` dengan `match`. Bisakah `main` memakai tanda tanya juga? Coba langsung.',
      ),
      code(
        'rust',
        `
        use std::fs;

        fn main() {
            let isi = fs::read_to_string("setoran.txt")?;
            println!("{isi}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling setoran v0.1.0 (/home/dimas/belajar-rust/setoran)
        error[E0277]: the \`?\` operator can only be used in a function that returns \`Result\` or \`Option\` (or another type that implements \`FromResidual\`)
         --> src/main.rs:4:48
          |
        3 | fn main() {
          | --------- this function should return \`Result\` or \`Option\` to accept \`?\`
        4 |     let isi = fs::read_to_string("setoran.txt")?;
          |                                                ^ cannot use the \`?\` operator in a function that returns \`()\`
          |
        help: consider adding return type
          |
        3 ~ fn main() -> Result<(), Box<dyn std::error::Error>> {
        4 |     let isi = fs::read_to_string("setoran.txt")?;
        5 |     println!("{isi}");
        6 +     Ok(())
          |

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`setoran\` (bin "setoran") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tanda tanya mengembalikan error dari fungsi tempat ia ditulis, dan `main` biasa mengembalikan `()`, unit dari sub-bab 2.4 Rust Dasar, yang tidak bisa berisi error. Saran `help` menunjukkan jalan keluarnya. `main` boleh mengembalikan `Result<(), Box<dyn Error>>`, dengan `Ok(())` di akhir untuk menyatakan semuanya berjalan baik.',
      ),
      code(
        'rust',
        `
        use std::error::Error;
        use std::fs;

        fn total_setoran(nama: &str) -> Result<u32, Box<dyn Error>> {
            let isi = fs::read_to_string(nama)?;
            let mut total = 0;
            for baris in isi.lines() {
                let setoran: u32 = baris.trim().parse()?;
                total += setoran;
            }
            Ok(total)
        }

        fn main() -> Result<(), Box<dyn Error>> {
            let hari_ini = total_setoran("setoran.txt")?;
            println!("Hari ini {hari_ini}");
            let kemarin = total_setoran("setoran-kemarin.txt")?;
            println!("Kemarin {kemarin}");
            Ok(())
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling setoran v0.1.0 (/home/dimas/belajar-rust/setoran)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/setoran\`
        Hari ini 1125000
        Error: ParseIntError { kind: InvalidDigit }
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Setoran hari ini tercetak, lalu tanda tanya kedua menerima `Err` dan `main` keluar. Rust mencetak `Error:` diikuti error-nya dalam bentuk Debug, `ParseIntError { kind: InvalidDigit }`, dan Rust Book menjelaskan bahwa program yang `main`-nya mengembalikan `Err` keluar dengan kode bukan nol, tanda kegagalan bagi program lain yang menjalankannya. Bentuk ini praktis untuk program kecil, tetapi pesannya ditujukan bagi developer, bukan bagi kasir. Sub-bab 2.4 memperbaikinya.',
      ),

      h2('4. Tanda tanya pada Option'),
      p(
        'Tanda tanya juga bekerja pada `Option`, di dalam fungsi yang mengembalikan `Option`. Bila isinya `None`, fungsi langsung mengembalikan `None`.',
      ),
      code(
        'rust',
        `
        fn cari_harga(kode: &str) -> Option<u32> {
            match kode {
                "LT" => Some(22_000),
                "KS" => Some(18_000),
                _ => None,
            }
        }

        fn total(kode: &str, jumlah: u32) -> Option<u32> {
            let harga = cari_harga(kode)?;
            harga.checked_mul(jumlah)
        }

        fn total_atau_alasan(kode: &str, jumlah: u32) -> Result<u32, String> {
            let harga = cari_harga(kode).ok_or(format!("kode {kode} tidak ada di menu"))?;
            harga
                .checked_mul(jumlah)
                .ok_or(format!("{jumlah} gelas terlalu banyak"))
        }

        fn main() {
            println!("{:?}", total("LT", 2));
            println!("{:?}", total("XX", 2));
            println!("{:?}", total("LT", 999_999));
            println!("{:?}", total_atau_alasan("XX", 2));
            println!("{:?}", total_atau_alasan("LT", 999_999));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling setoran v0.1.0 (/home/dimas/belajar-rust/setoran)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/setoran\`
        Some(44000)
        None
        None
        Err("kode XX tidak ada di menu")
        Err("999999 gelas terlalu banyak")
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Fungsi `total` mengembalikan `None` untuk dua alasan berbeda, kode yang tidak ada dan perkalian yang overflow lewat `checked_mul`, sepupu `checked_sub` dari sub-bab 5.4 Rust Dasar. Pemanggil tidak bisa membedakan keduanya. Fungsi `total_atau_alasan` mengubah setiap `None` menjadi `Err` berisi alasan dengan `ok_or`, lalu tanda tanya meneruskannya. Rust Book menegaskan bahwa tanda tanya tidak mencampur keduanya sendiri. Di fungsi yang mengembalikan `Result`, `Option` harus diubah dulu, dan bagian Saat error-nya muncul memperlihatkan pesannya bila lupa.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis ulang `urai_menu` dari sub-bab 2.2 dengan tanda tanya. Error dari `parse` diteruskan dengan tanda tanya, dan error buatanmu sendiri diubah menjadi `Box<dyn Error>` dengan `into`.',
      ),
      code(
        'rust',
        `
        use std::error::Error;

        fn urai_menu(baris: &str) -> Result<(String, u32), Box<dyn Error>> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split(',') {
                bagian.push(potongan.trim());
            }
            if bagian.len() != 3 {
                return Err(format!("butuh 3 bagian, ada {}", bagian.len()).into());
            }
            let harga: u32 = bagian[2].parse()?;
            Ok((bagian[1].to_string(), harga))
        }

        fn main() {
            for baris in ["LT,Latte,22000", "KS,Kopi susu", "AM,Americano,15rb"] {
                match urai_menu(baris) {
                    Ok((nama, harga)) => println!("{nama} {harga}"),
                    Err(e) => println!("{baris:?} ditolak, {e}"),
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
           Compiling setoran v0.1.0 (/home/dimas/belajar-rust/setoran)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/setoran\`
        Latte 22000
        "KS,Kopi susu" ditolak, butuh 3 bagian, ada 2
        "AM,Americano,15rb" ditolak, invalid digit found in string
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`String` bisa diubah menjadi `Box<dyn Error>` lewat `From`, dan `into` adalah cara memanggil konversi itu secara langsung. Fungsi ini lebih pendek dari versi 2.2, tetapi pesan untuk 15rb kini hanya invalid digit found in string, tanpa menyebut teks yang gagal. Tanda tanya meneruskan error apa adanya, dan itu kadang tidak cukup, seperti diperlihatkan studi kasus berikut.',
      ),

      h2('Rangkuman'),
      ul(
        'Tanda tanya sesudah `Result` mengeluarkan isi `Ok`, atau mengembalikan `Err` dari fungsi saat itu juga. Ia menggantikan `match` yang hanya meneruskan error.',
        "Sebelum mengembalikan error, tanda tanya mengubahnya dengan `From`. Bila konversinya tidak ada, compiler menolak dengan pesan couldn't convert the error.",
        '`Box<dyn Error>` menampung error jenis apa pun, sehingga cocok untuk fungsi yang menghadapi beberapa jenis error. `into` mengubah `String` menjadi `Box<dyn Error>`.',
        '`main` boleh mengembalikan `Result<(), Box<dyn Error>>`. Error yang sampai ke `main` dicetak dalam bentuk Debug dan program keluar dengan kode bukan nol.',
        'Tanda tanya pada `Option` hanya di fungsi yang mengembalikan `Option`. Untuk fungsi yang mengembalikan `Result`, ubah dulu dengan `ok_or`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Sub-bab 2.1 menjanjikan pesan yang menyebut setoran mana yang bermasalah. Di akhir bulan, Dimas menjumlahkan tiga puluh file setoran sekaligus, dan satu di antaranya gagal dengan pesan invalid digit found in string. Pesan itu tidak menyebut file mana, apalagi baris mana. Dimas harus membuka tiga puluh file satu per satu.',
      ),
      p(
        'Tanda tanya meneruskan error tanpa menambahkan apa pun. Saat konteks penting, tangkap error-nya dengan `match`, lalu kembalikan error baru yang menyebut tempatnya.',
      ),
      code(
        'rust',
        `
        use std::error::Error;
        use std::fs;

        fn total_setoran(nama: &str) -> Result<u32, Box<dyn Error>> {
            let isi = fs::read_to_string(nama)?;
            let mut total = 0;
            let mut nomor = 0;
            for baris in isi.lines() {
                nomor += 1;
                let setoran: u32 = match baris.trim().parse() {
                    Ok(angka) => angka,
                    Err(e) => return Err(format!("{nama} baris {nomor}, {baris:?}, {e}").into()),
                };
                total += setoran;
            }
            Ok(total)
        }

        fn main() {
            for nama in ["setoran.txt", "setoran-kemarin.txt"] {
                match total_setoran(nama) {
                    Ok(total) => println!("{nama}: total {total}"),
                    Err(e) => println!("Gagal, {e}"),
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
           Compiling setoran v0.1.0 (/home/dimas/belajar-rust/setoran)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/setoran\`
        setoran.txt: total 1125000
        Gagal, setoran-kemarin.txt baris 3, "tiga ratus ribu", invalid digit found in string
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya kini menyebut file, nomor baris, isi baris, dan alasan aslinya. Dimas bisa langsung membuka file kemarin di baris 3. Tanda tanya tetap dipakai untuk `read_to_string`, karena pesan error file dari sistem operasi sudah cukup jelas bila nama file-nya diketahui pemanggil. Pilih tanda tanya bila error aslinya sudah cukup menjelaskan, dan `match` dengan pesan baru bila pembaca butuh tahu di mana error itu terjadi.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama muncul saat tanda tanya dipakai pada `Option` di dalam fungsi yang mengembalikan `Result`.',
      ),
      code(
        'rust',
        `
        fn cari_harga(kode: &str) -> Option<u32> {
            match kode {
                "LT" => Some(22_000),
                _ => None,
            }
        }

        fn harga_atau_alasan(kode: &str) -> Result<u32, String> {
            let harga = cari_harga(kode)?;
            Ok(harga)
        }

        fn main() {
            println!("{:?}", harga_atau_alasan("XX"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling setoran v0.1.0 (/home/dimas/belajar-rust/setoran)
        error[E0277]: the \`?\` operator can only be used on \`Result\`s, not \`Option\`s, in a function that returns \`Result\`
         --> src/main.rs:9:33
          |
        8 | fn harga_atau_alasan(kode: &str) -> Result<u32, String> {
          | ------------------------------------------------------- this function returns a \`Result\`
        9 |     let harga = cari_harga(kode)?;
          |                                 ^ use \`.ok_or(...)?\` to provide an error compatible with \`Result<u32, String>\`

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`setoran\` (bin "setoran") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya menyebut aturannya langsung, tanda tanya hanya bisa dipakai pada `Result` di fungsi yang mengembalikan `Result`. Label di bawahnya menyarankan `.ok_or(...)?`, persis cara di bagian 4. `None` tidak membawa alasan apa pun, jadi `ok_or` memintamu menyebut alasannya.',
      ),
      p('Error kedua muncul saat `main` mengembalikan `Result` tetapi lupa `Ok(())` di akhir.'),
      code(
        'rust',
        `
        use std::error::Error;

        fn main() -> Result<(), Box<dyn Error>> {
            let jumlah: u32 = "12".parse()?;
            println!("{jumlah}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling setoran v0.1.0 (/home/dimas/belajar-rust/setoran)
        error[E0308]: mismatched types
         --> src/main.rs:3:14
          |
        3 | fn main() -> Result<(), Box<dyn Error>> {
          |    ----      ^^^^^^^^^^^^^^^^^^^^^^^^^^ expected \`Result<(), Box<dyn Error>>\`, found \`()\`
          |    |
          |    implicitly returns \`()\` as its body has no tail or \`return\` expression
          |
          = note:   expected enum \`Result<(), Box<(dyn std::error::Error + 'static)>>\`
                  found unit type \`()\`

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`setoran\` (bin "setoran") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Badan `main` diakhiri statement dengan titik koma, sehingga nilainya `()`, kesalahan yang sama dengan fungsi `subtotal` di sub-bab 3.2 Rust Dasar. Label di bawah nama `main` menyebutnya, fungsi ini mengembalikan `()` karena badannya tidak punya expression di akhir. Tambahkan `Ok(())` sebagai baris terakhir.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`the` `?` `operator can only be used in a function that returns` `Result` `or` `Option`',
            'Tanda tanya di `main` biasa',
            '`fn main() -> Result<(), Box<dyn Error>>` dan `Ok(())` di akhir',
          ],
          [
            "`?` `couldn't convert the error to` `std::io::Error`",
            'Fungsi bertipe error `io::Error` meneruskan error jenis lain',
            '`Box<dyn Error>`, atau tipe error sendiri di sub-bab 2.4',
          ],
          [
            '`the` `?` `operator can only be used on` `Result`s, `not` `Option`s',
            'Tanda tanya pada `Option` di fungsi yang mengembalikan `Result`',
            '`.ok_or(alasan)?`',
          ],
          [
            '`expected` `Result<(), Box<dyn Error>>`, `found` `()`',
            '`Ok(())` lupa ditulis di akhir',
            'Tambahkan `Ok(())`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menaruh tanda tanya di setiap pemanggilan',
            'Kodenya pendek dan rapi',
            'Error diteruskan tanpa konteks, dan pembaca tidak tahu di mana ia terjadi',
          ],
          [
            'Menganggap tanda tanya sama dengan `unwrap`',
            'Keduanya mengeluarkan isi `Ok`',
            '`unwrap` panic, tanda tanya mengembalikan error ke pemanggil',
          ],
          [
            'Membiarkan setiap error sampai ke `main` dengan tanda tanya',
            'Program berhenti dengan pesan',
            'Pesan Debug di `main` ditujukan bagi developer, bukan bagi pengguna',
          ],
          [
            'Mengubah `Option` menjadi `Result` dengan `unwrap` lalu `Ok`',
            'Tipenya jadi cocok',
            '`None` menjadi panic. `ok_or` menjadikannya error yang bisa diteruskan',
          ],
        ],
      ),
      p(
        'Kesalahan kedua sering terbalik di kepala pemula. Tanda tanya tidak pernah menghentikan program. Ia memindahkan keputusan ke pemanggil, dan pemanggil yang memutuskan apakah error itu ditangani, diteruskan lagi, atau dijadikan alasan berhenti.',
      ),
      callout(
        'info',
        'Box dyn Error untuk sekarang',
        'Rust Book memakai `Box<dyn Error>` di bab ini dan menunda penjelasannya sampai bab trait object. Untuk Rust Menengah, cukup pahami artinya, error jenis apa saja. Tanda `dyn` dan `Box` dibahas tuntas di Rust Mahir.',
      ),

      references(
        {
          label: 'Recoverable Errors with Result',
          href: 'https://doc.rust-lang.org/stable/book/ch09-02-recoverable-errors-with-result.html',
          source: 'The Rust Programming Language',
          note: 'Bagian Propagating Errors, operator tanda tanya, From, dan main yang mengembalikan Result',
        },
        {
          label: 'Trait Error',
          href: 'https://doc.rust-lang.org/std/error/trait.Error.html',
          source: 'The Rust Standard Library',
        },
        {
          label: 'Enum Option',
          href: 'https://doc.rust-lang.org/std/option/enum.Option.html',
          source: 'The Rust Standard Library',
          note: 'Method ok_or',
        },
      ),
    ],
  ),
  written(
    'error-sendiri',
    'Membuat Tipe Error Sendiri',
    20,
    'Kenapa String dan Box dyn Error tidak selalu cukup, enum sebagai tipe error yang bisa dibedakan jenisnya, trait Display untuk pesan bagi manusia, From supaya tanda tanya mengubah error otomatis, trait Error supaya bisa dipakai bersama Box dyn Error, dan menghentikan program dengan pesan yang ramah lewat eprintln dan fungsi exit.',
    [
      p(
        'Sub-bab 2.3 meninggalkan dua masalah. Error bertipe `String` hanya bisa dibedakan jenisnya dengan membandingkan teks, cara yang rapuh karena satu kata yang diubah membuat perbandingannya gagal diam-diam. `Box<dyn Error>` menampung error apa saja, tetapi pemanggil juga tidak bisa dengan mudah bertanya error jenis apa yang terjadi.',
      ),
      p(
        'Bu Rina ingin tahu berapa kali kasir mengetik kode menu yang tidak ada, karena itu tanda daftar menu di meja kasir perlu diperbarui. Program kasir harus bisa membedakan kode yang tidak ada dari jumlah yang salah ketik. Sub-bab ini membuat tipe error sendiri untuk ketikan pesanan, dengan alat yang sudah kamu kenal, yaitu enum.',
      ),

      terms(
        {
          term: 'tipe error sendiri',
          meaning:
            'Tipe buatanmu yang dipakai sebagai E di `Result<T, E>`. Biasanya enum, dengan satu varian untuk setiap jenis kegagalan, sehingga pemanggil bisa memeriksa jenisnya dengan `match` dan compiler memastikan tidak ada jenis yang terlupa.',
        },
        {
          term: 'trait',
          meaning:
            'Kumpulan kemampuan yang bisa dimiliki sebuah tipe, misalnya kemampuan dicetak untuk manusia. Rust Book membahas trait di bab 10, dan Bab 4 kategori ini membahasnya tuntas. Di sub-bab ini, trait cukup dipahami sebagai janji, dan blok `impl Trait for Tipe` adalah tempat menepati janji itu.',
        },
        {
          term: '`Display`',
          meaning:
            'Trait dari `std::fmt` yang dipakai tanda kurung kurawal kosong di `println!`. Tipe yang mengimplementasikan `Display` bisa dicetak dengan `{}` dalam bentuk yang ditujukan bagi manusia. `Debug`, yang dipakai `{:?}`, ditujukan bagi developer.',
        },
        {
          term: '`write!`',
          meaning:
            'Macro yang bekerja seperti `format!`, tetapi menulis hasilnya ke tujuan yang diberikan sebagai argumen pertama, misalnya `f` di dalam method `fmt`. Hasilnya `fmt::Result`, yang menyatakan apakah penulisan berhasil.',
        },
        {
          term: '`impl From<A> for B`',
          meaning:
            'Cara menyatakan bahwa nilai bertipe A bisa diubah menjadi B. Tanda tanya memakai konversi ini, sehingga error A di fungsi yang mengembalikan error B diubah otomatis.',
        },
        {
          term: '`eprintln!` dan `process::exit`',
          meaning:
            '`eprintln!` seperti `println!`, tetapi menulis ke standard error, saluran khusus untuk pesan error yang terpisah dari keluaran biasa. `std::process::exit(1)` menghentikan program saat itu juga dengan exit code 1, tanda gagal bagi program lain yang menjalankannya.',
        },
      ),

      h2('1. Enum sebagai tipe error'),
      p('Buat project baru.'),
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
      p(
        'Setiap cara ketikan pesanan bisa salah menjadi satu varian. Varian yang membutuhkan keterangan membawa data, misalnya kode yang tidak ditemukan, atau error asli dari `parse`. Untuk sementara, daftar kode menu ditulis langsung di program, karena fokus sub-bab ini adalah error-nya.',
      ),
      code(
        'rust',
        `
        use std::num::ParseIntError;

        #[derive(Debug)]
        enum ErrorPesanan {
            FormatSalah(String),
            KodeTidakAda(String),
            JumlahBukanAngka(ParseIntError),
            JumlahNol,
        }

        fn urai(baris: &str) -> Result<(String, u32), ErrorPesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return Err(ErrorPesanan::FormatSalah(baris.to_string()));
            }
            let kode = bagian[0].to_uppercase();
            if !["KS", "LT", "AM"].contains(&kode.as_str()) {
                return Err(ErrorPesanan::KodeTidakAda(kode));
            }
            let jumlah: u32 = match bagian[1].parse() {
                Ok(angka) => angka,
                Err(e) => return Err(ErrorPesanan::JumlahBukanAngka(e)),
            };
            if jumlah == 0 {
                return Err(ErrorPesanan::JumlahNol);
            }
            Ok((kode, jumlah))
        }

        fn pesan(error: &ErrorPesanan) -> String {
            match error {
                ErrorPesanan::FormatSalah(baris) => format!("{baris:?} bukan kode dan jumlah"),
                ErrorPesanan::KodeTidakAda(kode) => format!("kode {kode} tidak ada di menu"),
                ErrorPesanan::JumlahBukanAngka(e) => format!("jumlah bukan angka, {e}"),
                ErrorPesanan::JumlahNol => String::from("jumlah tidak boleh 0"),
            }
        }

        fn main() {
            let mut kode_salah = 0;
            for baris in ["LT 2", "XX 1", "KS dua", "AM 0", "LT", "TH 3"] {
                match urai(baris) {
                    Ok((kode, jumlah)) => println!("Diterima {kode} {jumlah}"),
                    Err(error) => {
                        if let ErrorPesanan::KodeTidakAda(_) = error {
                            kode_salah += 1;
                        }
                        println!("Ditolak, {}", pesan(&error));
                    }
                }
            }
            println!("{kode_salah} ketikan memakai kode yang tidak ada");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.14s
             Running \`target/debug/pesanan\`
        Diterima LT 2
        Ditolak, kode XX tidak ada di menu
        Ditolak, jumlah bukan angka, invalid digit found in string
        Ditolak, jumlah tidak boleh 0
        Ditolak, "LT" bukan kode dan jumlah
        Ditolak, kode TH tidak ada di menu
        2 ketikan memakai kode yang tidak ada
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`urai` kini mengembalikan `Result<(String, u32), ErrorPesanan>`. Setiap jalan keluar yang gagal memilih varian yang tepat. Varian `JumlahBukanAngka` menyimpan `ParseIntError` utuh, bukan teks pesannya, sehingga informasi aslinya tidak hilang. Fungsi `pesan` menerjemahkan setiap varian menjadi kalimat, dan karena ia memakai `match`, compiler akan menolak bila suatu hari ada varian baru yang belum punya kalimat.',
      ),
      p(
        'Yang paling penting ada di `main`. `if let ErrorPesanan::KodeTidakAda(_) = error` memeriksa jenis error tanpa membandingkan teks apa pun, dan penghitungnya mendapat angka 2, dari XX dan TH. Mengubah kalimat di fungsi `pesan` tidak akan mengubah hitungan ini, karena hitungan bergantung pada jenis, bukan pada kata-kata.',
      ),

      h2('2. Display, pesan untuk manusia'),
      p(
        'Fungsi `pesan` bekerja, tetapi harus diingat dan dipanggil setiap kali error dicetak. Rust punya tempat resmi untuk kalimat seperti itu, trait `Display`. Tipe yang mengimplementasikannya bisa dicetak langsung dengan `{error}`, seperti `String` dan angka. Ganti fungsi `pesan` dengan blok `impl` berikut, dan ubah `main` supaya mencetak `{error}`.',
      ),
      code(
        'rust',
        `
        impl fmt::Display for ErrorPesanan {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                match self {
                    ErrorPesanan::FormatSalah(baris) => write!(f, "{baris:?} bukan kode dan jumlah"),
                    ErrorPesanan::KodeTidakAda(kode) => write!(f, "kode {kode} tidak ada di menu"),
                    ErrorPesanan::JumlahBukanAngka(e) => write!(f, "jumlah bukan angka, {e}"),
                    ErrorPesanan::JumlahNol => write!(f, "jumlah tidak boleh 0"),
                }
            }
        }
        `,
      ),
      p(
        'Bentuknya mengikuti dokumentasi `Display`, dan untuk sekarang anggaplah sebagai templat yang diisi. Baris pertama menyatakan bahwa `ErrorPesanan` menepati janji `fmt::Display`. Method `fmt` menerima `f`, tujuan penulisan, dan `write!` menulis kalimat ke sana, dengan bentuk yang sama seperti `format!`. Isi `match` sama dengan fungsi `pesan`, hanya `format!` yang diganti `write!`. Program lengkapnya seperti ini.',
      ),
      code(
        'rust',
        `
        use std::fmt;
        use std::num::ParseIntError;

        #[derive(Debug)]
        enum ErrorPesanan {
            FormatSalah(String),
            KodeTidakAda(String),
            JumlahBukanAngka(ParseIntError),
            JumlahNol,
        }

        fn urai(baris: &str) -> Result<(String, u32), ErrorPesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return Err(ErrorPesanan::FormatSalah(baris.to_string()));
            }
            let kode = bagian[0].to_uppercase();
            if !["KS", "LT", "AM"].contains(&kode.as_str()) {
                return Err(ErrorPesanan::KodeTidakAda(kode));
            }
            let jumlah: u32 = match bagian[1].parse() {
                Ok(angka) => angka,
                Err(e) => return Err(ErrorPesanan::JumlahBukanAngka(e)),
            };
            if jumlah == 0 {
                return Err(ErrorPesanan::JumlahNol);
            }
            Ok((kode, jumlah))
        }

        impl fmt::Display for ErrorPesanan {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                match self {
                    ErrorPesanan::FormatSalah(baris) => write!(f, "{baris:?} bukan kode dan jumlah"),
                    ErrorPesanan::KodeTidakAda(kode) => write!(f, "kode {kode} tidak ada di menu"),
                    ErrorPesanan::JumlahBukanAngka(e) => write!(f, "jumlah bukan angka, {e}"),
                    ErrorPesanan::JumlahNol => write!(f, "jumlah tidak boleh 0"),
                }
            }
        }

        fn main() {
            let mut kode_salah = 0;
            for baris in ["LT 2", "XX 1", "KS dua", "AM 0", "LT", "TH 3"] {
                match urai(baris) {
                    Ok((kode, jumlah)) => println!("Diterima {kode} {jumlah}"),
                    Err(error) => {
                        if let ErrorPesanan::KodeTidakAda(_) = error {
                            kode_salah += 1;
                        }
                        println!("Ditolak, {error}");
                    }
                }
            }
            println!("{kode_salah} ketikan memakai kode yang tidak ada");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/pesanan\`
        Diterima LT 2
        Ditolak, kode XX tidak ada di menu
        Ditolak, jumlah bukan angka, invalid digit found in string
        Ditolak, jumlah tidak boleh 0
        Ditolak, "LT" bukan kode dan jumlah
        Ditolak, kode TH tidak ada di menu
        2 ketikan memakai kode yang tidak ada
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Keluarannya sama persis dengan bagian 1. Bedanya ada di cara memakainya. `println!("Ditolak, {error}")` mencetak kalimat yang sama tanpa harus ingat nama fungsi apa pun, dan setiap kode yang mencetak `ErrorPesanan` dengan tanda kurung kurawal mendapat kalimat yang sama. Baris `use std::fmt;` di awal membawa module `fmt`, tempat `Display`, `Formatter`, dan `fmt::Result` berada.',
      ),

      h2('3. From, supaya tanda tanya bekerja'),
      p(
        '`urai` masih memakai `match` untuk mengubah `ParseIntError` menjadi `ErrorPesanan::JumlahBukanAngka`. Sub-bab 2.3 menunjukkan bahwa tanda tanya bisa menggantikan `match` seperti itu. Coba ganti dengan `let jumlah = bagian[1].parse::<u32>()?;`.',
      ),
      code(
        'rust',
        `
        use std::fmt;
        use std::num::ParseIntError;

        #[derive(Debug)]
        enum ErrorPesanan {
            FormatSalah(String),
            KodeTidakAda(String),
            JumlahBukanAngka(ParseIntError),
            JumlahNol,
        }

        fn urai(baris: &str) -> Result<(String, u32), ErrorPesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return Err(ErrorPesanan::FormatSalah(baris.to_string()));
            }
            let kode = bagian[0].to_uppercase();
            if !["KS", "LT", "AM"].contains(&kode.as_str()) {
                return Err(ErrorPesanan::KodeTidakAda(kode));
            }
            let jumlah = bagian[1].parse::<u32>()?;
            if jumlah == 0 {
                return Err(ErrorPesanan::JumlahNol);
            }
            Ok((kode, jumlah))
        }

        impl fmt::Display for ErrorPesanan {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                match self {
                    ErrorPesanan::FormatSalah(baris) => write!(f, "{baris:?} bukan kode dan jumlah"),
                    ErrorPesanan::KodeTidakAda(kode) => write!(f, "kode {kode} tidak ada di menu"),
                    ErrorPesanan::JumlahBukanAngka(e) => write!(f, "jumlah bukan angka, {e}"),
                    ErrorPesanan::JumlahNol => write!(f, "jumlah tidak boleh 0"),
                }
            }
        }

        fn main() {
            let mut kode_salah = 0;
            for baris in ["LT 2", "XX 1", "KS dua", "AM 0", "LT", "TH 3"] {
                match urai(baris) {
                    Ok((kode, jumlah)) => println!("Diterima {kode} {jumlah}"),
                    Err(error) => {
                        if let ErrorPesanan::KodeTidakAda(_) = error {
                            kode_salah += 1;
                        }
                        println!("Ditolak, {error}");
                    }
                }
            }
            println!("{kode_salah} ketikan memakai kode yang tidak ada");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
        error[E0277]: \`?\` couldn't convert the error to \`ErrorPesanan\`
          --> src/main.rs:24:42
           |
        12 | fn urai(baris: &str) -> Result<(String, u32), ErrorPesanan> {
           |                         ----------------------------------- expected \`ErrorPesanan\` because of this
        ...
        24 |     let jumlah = bagian[1].parse::<u32>()?;
           |                            --------------^ the trait \`From<ParseIntError>\` is not implemented for \`ErrorPesanan\`
           |                            |
           |                            this can't be annotated with \`?\` because it has type \`Result<_, ParseIntError>\`
           |
        note: \`ErrorPesanan\` needs to implement \`From<ParseIntError>\`
          --> src/main.rs:5:1
           |
         5 | enum ErrorPesanan {
           | ^^^^^^^^^^^^^^^^^
           = note: the question mark operation (\`?\`) implicitly performs a conversion on the error value using the \`From\` trait

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`pesanan\` (bin "pesanan") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ini pesan yang sama dengan `io::Error` di sub-bab 2.3, dengan satu tambahan yang berguna. Baris `note` menyebut apa yang dibutuhkan, `ErrorPesanan` perlu mengimplementasikan `From<ParseIntError>`, dan menunjuk definisinya. Karena `ErrorPesanan` buatanmu sendiri, kamu bisa menambahkannya.',
      ),
      code(
        'rust',
        `
        impl From<ParseIntError> for ErrorPesanan {
            fn from(e: ParseIntError) -> Self {
                ErrorPesanan::JumlahBukanAngka(e)
            }
        }

        impl Error for ErrorPesanan {}
        `,
      ),
      p(
        'Blok pertama menyatakan cara mengubah `ParseIntError` menjadi `ErrorPesanan`, yaitu membungkusnya dengan varian `JumlahBukanAngka`. Sekarang tanda tanya tahu caranya, dan `match` di `urai` cukup diganti satu baris. Blok kedua, `impl Error for ErrorPesanan {}`, menyatakan bahwa `ErrorPesanan` adalah error sungguhan. Isinya kosong, karena trait `Error` hanya mensyaratkan tipe itu sudah punya `Debug` dan `Display`, dan keduanya sudah ada. Dengan blok ini, `ErrorPesanan` bisa diubah menjadi `Box<dyn Error>`, sehingga `main` yang mengembalikan `Box<dyn Error>` bisa memakai tanda tanya atas `urai`.',
      ),
      code(
        'rust',
        `
        use std::error::Error;
        use std::fmt;
        use std::num::ParseIntError;

        #[derive(Debug)]
        enum ErrorPesanan {
            FormatSalah(String),
            KodeTidakAda(String),
            JumlahBukanAngka(ParseIntError),
            JumlahNol,
        }

        impl From<ParseIntError> for ErrorPesanan {
            fn from(e: ParseIntError) -> Self {
                ErrorPesanan::JumlahBukanAngka(e)
            }
        }

        impl Error for ErrorPesanan {}

        fn urai(baris: &str) -> Result<(String, u32), ErrorPesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return Err(ErrorPesanan::FormatSalah(baris.to_string()));
            }
            let kode = bagian[0].to_uppercase();
            if !["KS", "LT", "AM"].contains(&kode.as_str()) {
                return Err(ErrorPesanan::KodeTidakAda(kode));
            }
            let jumlah = bagian[1].parse::<u32>()?;
            if jumlah == 0 {
                return Err(ErrorPesanan::JumlahNol);
            }
            Ok((kode, jumlah))
        }

        impl fmt::Display for ErrorPesanan {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                match self {
                    ErrorPesanan::FormatSalah(baris) => write!(f, "{baris:?} bukan kode dan jumlah"),
                    ErrorPesanan::KodeTidakAda(kode) => write!(f, "kode {kode} tidak ada di menu"),
                    ErrorPesanan::JumlahBukanAngka(e) => write!(f, "jumlah bukan angka, {e}"),
                    ErrorPesanan::JumlahNol => write!(f, "jumlah tidak boleh 0"),
                }
            }
        }

        fn main() -> Result<(), Box<dyn Error>> {
            for baris in ["LT 2", "KS 1", "XX 1", "AM 1"] {
                let (kode, jumlah) = urai(baris)?;
                println!("Diterima {kode} {jumlah}");
            }
            Ok(())
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/pesanan\`
        Diterima LT 2
        Diterima KS 1
        Error: KodeTidakAda("XX")
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua ketikan pertama diterima, lalu XX gagal dan tanda tanya di `main` meneruskannya keluar. Seperti di sub-bab 2.3, Rust mencetak error yang sampai ke `main` dalam bentuk Debug, kali ini `KodeTidakAda("XX")`, nama varian beserta isinya. Untuk developer, itu jelas. Untuk kasir, itu kode program. Studi kasus sub-bab ini memperbaikinya.',
      ),

      h2('Coba sendiri'),
      p(
        'Stok bahan bisa habis di tengah hari. Tambahkan varian `StokHabis(String)` ke `ErrorPesanan`, tanpa mengubah apa pun lagi, lalu jalankan.',
      ),
      code(
        'rust',
        `
        use std::error::Error;
        use std::fmt;
        use std::num::ParseIntError;

        #[derive(Debug)]
        enum ErrorPesanan {
            FormatSalah(String),
            KodeTidakAda(String),
            JumlahBukanAngka(ParseIntError),
            JumlahNol,
            StokHabis(String),
        }

        impl From<ParseIntError> for ErrorPesanan {
            fn from(e: ParseIntError) -> Self {
                ErrorPesanan::JumlahBukanAngka(e)
            }
        }

        impl Error for ErrorPesanan {}

        fn urai(baris: &str) -> Result<(String, u32), ErrorPesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return Err(ErrorPesanan::FormatSalah(baris.to_string()));
            }
            let kode = bagian[0].to_uppercase();
            if !["KS", "LT", "AM"].contains(&kode.as_str()) {
                return Err(ErrorPesanan::KodeTidakAda(kode));
            }
            let jumlah = bagian[1].parse::<u32>()?;
            if jumlah == 0 {
                return Err(ErrorPesanan::JumlahNol);
            }
            Ok((kode, jumlah))
        }

        impl fmt::Display for ErrorPesanan {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                match self {
                    ErrorPesanan::FormatSalah(baris) => write!(f, "{baris:?} bukan kode dan jumlah"),
                    ErrorPesanan::KodeTidakAda(kode) => write!(f, "kode {kode} tidak ada di menu"),
                    ErrorPesanan::JumlahBukanAngka(e) => write!(f, "jumlah bukan angka, {e}"),
                    ErrorPesanan::JumlahNol => write!(f, "jumlah tidak boleh 0"),
                }
            }
        }

        fn main() -> Result<(), Box<dyn Error>> {
            for baris in ["LT 2", "KS 1", "XX 1", "AM 1"] {
                let (kode, jumlah) = urai(baris)?;
                println!("Diterima {kode} {jumlah}");
            }
            Ok(())
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
        error[E0004]: non-exhaustive patterns: \`&ErrorPesanan::StokHabis(_)\` not covered
          --> src/main.rs:43:15
           |
        43 |         match self {
           |               ^^^^ pattern \`&ErrorPesanan::StokHabis(_)\` not covered
           |
        note: \`ErrorPesanan\` defined here
          --> src/main.rs:6:6
           |
         6 | enum ErrorPesanan {
           |      ^^^^^^^^^^^^
        ...
        11 |     StokHabis(String),
           |     --------- not covered
           = note: the matched value is of type \`&ErrorPesanan\`
        help: ensure that all possible cases are being handled by adding a match arm with a wildcard pattern or an explicit pattern as shown
           |
        47 ~             ErrorPesanan::JumlahNol => write!(f, "jumlah tidak boleh 0"),
        48 ~             &ErrorPesanan::StokHabis(_) => todo!(),
           |

        For more information about this error, try \`rustc --explain E0004\`.
        error: could not compile \`pesanan\` (bin "pesanan") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler menolak, dan menunjuk tepat ke `match` di dalam `Display`, satu-satunya tempat yang harus memutuskan kalimat untuk varian baru. Inilah manfaat tipe error berbentuk enum. Varian baru tidak bisa lupa diberi pesan. Tambahkan arm `ErrorPesanan::StokHabis(menu) => write!(f, "stok {menu} habis")`, dan program kembali ter-compile. Saran `help` menulis `todo!()`, macro yang membuat panic bila arm itu dijalankan, dan itu hanya pantas sebagai penanda sementara.',
      ),

      h2('Rangkuman'),
      ul(
        'Tipe error sendiri biasanya enum, satu varian per jenis kegagalan, sehingga pemanggil memeriksa jenisnya dengan `match` atau `if let`, bukan dengan membandingkan teks.',
        'Varian boleh membawa data, termasuk error asli seperti `ParseIntError`, supaya informasinya tidak hilang.',
        '`impl fmt::Display` dengan `write!` memberi pesan bagi manusia, sehingga error bisa dicetak dengan `{error}`.',
        '`impl From<ParseIntError> for ErrorPesanan` membuat tanda tanya mengubah error itu otomatis.',
        '`impl Error for ErrorPesanan {}` membutuhkan `Debug` dan `Display`, dan membuat tipe itu bisa dipakai sebagai `Box<dyn Error>`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Program pencatat pesanan dipakai kasir. Saat ketikan salah sampai ke `main`, layar kasir menampilkan `Error: KodeTidakAda("XX")`, tulisan yang membuat kasir mengira programnya rusak. Rust Book, di bab proyek command line, menunjukkan pola yang lebih baik. `main` tidak meneruskan error ke luar, melainkan memindahkan pekerjaan ke fungsi lain, lalu menangani error dari fungsi itu sendiri dengan pesan yang ditulis untuk pengguna.',
      ),
      code(
        'rust',
        `
        fn catat(ketikan: &[&str]) -> Result<(), ErrorPesanan> {
            for baris in ketikan {
                let (kode, jumlah) = urai(baris)?;
                println!("Diterima {kode} {jumlah}");
            }
            Ok(())
        }

        fn main() {
            if let Err(error) = catat(&["LT 2", "KS 1", "XX 1", "AM 1"]) {
                eprintln!("Pencatatan berhenti, {error}");
                process::exit(1);
            }
        }
        `,
      ),
      p(
        'Pekerjaan pindah ke `catat`, yang mengembalikan `Result<(), ErrorPesanan>` dan memakai tanda tanya seperti `main` sebelumnya. `main` memeriksa hasilnya dengan `if let Err(error)`. Bila gagal, kalimat dari `Display` dicetak ke standard error dengan `eprintln!`, lalu `process::exit(1)` menghentikan program dengan exit code 1, supaya program lain yang menjalankannya tetap tahu ada kegagalan. Program lengkapnya menambahkan `use std::process;` di bagian atas.',
      ),
      code(
        'rust',
        `
        use std::error::Error;
        use std::fmt;
        use std::num::ParseIntError;
        use std::process;

        #[derive(Debug)]
        enum ErrorPesanan {
            FormatSalah(String),
            KodeTidakAda(String),
            JumlahBukanAngka(ParseIntError),
            JumlahNol,
        }

        impl From<ParseIntError> for ErrorPesanan {
            fn from(e: ParseIntError) -> Self {
                ErrorPesanan::JumlahBukanAngka(e)
            }
        }

        impl Error for ErrorPesanan {}

        fn urai(baris: &str) -> Result<(String, u32), ErrorPesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return Err(ErrorPesanan::FormatSalah(baris.to_string()));
            }
            let kode = bagian[0].to_uppercase();
            if !["KS", "LT", "AM"].contains(&kode.as_str()) {
                return Err(ErrorPesanan::KodeTidakAda(kode));
            }
            let jumlah = bagian[1].parse::<u32>()?;
            if jumlah == 0 {
                return Err(ErrorPesanan::JumlahNol);
            }
            Ok((kode, jumlah))
        }

        impl fmt::Display for ErrorPesanan {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                match self {
                    ErrorPesanan::FormatSalah(baris) => write!(f, "{baris:?} bukan kode dan jumlah"),
                    ErrorPesanan::KodeTidakAda(kode) => write!(f, "kode {kode} tidak ada di menu"),
                    ErrorPesanan::JumlahBukanAngka(e) => write!(f, "jumlah bukan angka, {e}"),
                    ErrorPesanan::JumlahNol => write!(f, "jumlah tidak boleh 0"),
                }
            }
        }

        fn catat(ketikan: &[&str]) -> Result<(), ErrorPesanan> {
            for baris in ketikan {
                let (kode, jumlah) = urai(baris)?;
                println!("Diterima {kode} {jumlah}");
            }
            Ok(())
        }

        fn main() {
            if let Err(error) = catat(&["LT 2", "KS 1", "XX 1", "AM 1"]) {
                eprintln!("Pencatatan berhenti, {error}");
                process::exit(1);
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/pesanan\`
        Diterima LT 2
        Diterima KS 1
        Pencatatan berhenti, kode XX tidak ada di menu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kasir kini membaca Pencatatan berhenti, kode XX tidak ada di menu, kalimat yang bisa langsung ditindaklanjuti. Di terminal, keluaran biasa dan standard error tampil bersama, sehingga keduanya terlihat berurutan. Bedanya baru terasa saat keluaran biasa dialihkan ke file, karena pesan error tetap muncul di layar. Bab 6 memakai pemisahan ini di proyek CLI.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama muncul saat tipe error dicetak dengan `{error}` sebelum `Display` diimplementasikan.',
      ),
      code(
        'rust',
        `
        enum ErrorPesanan {
            KodeTidakAda(String),
        }

        fn main() {
            let error = ErrorPesanan::KodeTidakAda(String::from("XX"));
            println!("Ditolak, {error}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
        error[E0277]: \`ErrorPesanan\` doesn't implement \`std::fmt::Display\`
         --> src/main.rs:7:24
          |
        7 |     println!("Ditolak, {error}");
          |                        ^^^^^^^ \`ErrorPesanan\` cannot be formatted with the default formatter
          |
        help: the trait \`std::fmt::Display\` is not implemented for \`ErrorPesanan\`
         --> src/main.rs:1:1
          |
        1 | enum ErrorPesanan {
          | ^^^^^^^^^^^^^^^^^
          = note: in format strings you may be able to use \`{:?}\` (or \`{:#?}\` for pretty-print) instead

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`pesanan\` (bin "pesanan") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Compiler tidak tahu kalimat apa yang harus dicetak untuk `ErrorPesanan`, dan menyebut trait yang belum ada, `std::fmt::Display`. Baris `note` menyarankan `{:?}`, yang hanya berjalan bila ada `#[derive(Debug)]`, dan hasilnya ditujukan bagi developer. Untuk pesan bagi pengguna, implementasikan `Display` seperti di bagian 2.',
      ),
      p('Error kedua muncul saat `impl Error` ditulis untuk tipe yang belum punya `Debug`.'),
      code(
        'rust',
        `
        use std::error::Error;
        use std::fmt;

        enum ErrorPesanan {
            KodeTidakAda(String),
        }

        impl fmt::Display for ErrorPesanan {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                match self {
                    ErrorPesanan::KodeTidakAda(kode) => write!(f, "kode {kode} tidak ada di menu"),
                }
            }
        }

        impl Error for ErrorPesanan {}

        fn main() {
            let error = ErrorPesanan::KodeTidakAda(String::from("XX"));
            println!("Ditolak, {error}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling pesanan v0.1.0 (/home/dimas/belajar-rust/pesanan)
        error[E0277]: \`ErrorPesanan\` doesn't implement \`Debug\`
          --> src/main.rs:16:16
           |
        16 | impl Error for ErrorPesanan {}
           |                ^^^^^^^^^^^^ the trait \`Debug\` is not implemented for \`ErrorPesanan\`
           |
        note: required by a bound in \`std::error::Error\`
          --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/error.rs:59:0
        help: consider annotating \`ErrorPesanan\` with \`#[derive(Debug)]\`
           |
         4 + #[derive(Debug)]
         5 | enum ErrorPesanan {
           |

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`pesanan\` (bin "pesanan") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Trait `Error` mensyaratkan `Debug`, dan baris `note` menyebut syarat itu berasal dari definisi `std::error::Error`. Saran `help` menambahkan `#[derive(Debug)]`, tepat di atas definisi enum. Itulah sebabnya setiap tipe error di sub-bab ini diawali baris tersebut.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            "`ErrorPesanan` `doesn't implement` `std::fmt::Display`",
            'Dicetak dengan `{}` tanpa `impl fmt::Display`',
            'Tulis `impl fmt::Display for ErrorPesanan`',
          ],
          [
            "`ErrorPesanan` `doesn't implement` `Debug`",
            '`impl Error` tanpa `Debug`',
            '`#[derive(Debug)]` di atas enum',
          ],
          [
            "`?` `couldn't convert the error to` `ErrorPesanan`",
            'Tanda tanya atas error jenis lain tanpa konversi',
            '`impl From<ParseIntError> for ErrorPesanan`',
          ],
          [
            '`non-exhaustive patterns:` `&ErrorPesanan::StokHabis(_)` `not covered`',
            'Varian baru belum punya arm di `Display`',
            'Tambahkan arm dengan kalimatnya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membedakan jenis error dengan memeriksa isi teks pesannya',
            'Pesannya memang berbeda',
            'Mengubah satu kata di pesan diam-diam merusak pemeriksaan',
          ],
          [
            'Menyimpan teks pesan `ParseIntError` di varian, bukan error-nya',
            'Yang dibutuhkan hanya kalimatnya',
            'Informasi aslinya hilang, misalnya apakah teksnya kosong atau terlalu besar',
          ],
          [
            'Membiarkan `main` mencetak error dalam bentuk Debug',
            'Program berhenti dengan pesan',
            'Pengguna membaca nama varian dan tanda kutip, bukan kalimat',
          ],
          [
            'Memakai arm `_` di `Display`',
            'Tidak perlu menulis setiap varian',
            'Varian baru mendapat kalimat umum tanpa peringatan dari compiler',
          ],
        ],
      ),
      p(
        'Kesalahan keempat menghapus manfaat terbesar enum. Tulislah satu arm untuk setiap varian, supaya compiler menunjuk `Display` setiap kali jenis error baru ditambahkan, seperti di bagian Coba sendiri.',
      ),
      callout(
        'info',
        'Crate untuk tipe error',
        'Menulis `Display`, `From`, dan `Error` untuk setiap tipe error terasa berulang. Di project besar, developer Rust sering memakai crate dari crates.io yang menuliskannya otomatis. Bab 3 membahas cara memakai crate, dan memahami versi tulisan tangan di sub-bab ini membuat kode yang dihasilkan crate seperti itu mudah dibaca.',
      ),

      references(
        {
          label: 'Recoverable Errors with Result',
          href: 'https://doc.rust-lang.org/stable/book/ch09-02-recoverable-errors-with-result.html',
          source: 'The Rust Programming Language',
          note: 'Tanda tanya memanggil From pada error, termasuk untuk tipe error sendiri',
        },
        {
          label: 'Trait Display',
          href: 'https://doc.rust-lang.org/std/fmt/trait.Display.html',
          source: 'The Rust Standard Library',
          note: 'Contoh impl Display dengan write!',
        },
        {
          label: 'Trait Error',
          href: 'https://doc.rust-lang.org/std/error/trait.Error.html',
          source: 'The Rust Standard Library',
          note: 'Error mensyaratkan Debug dan Display',
        },
        {
          label: 'Redirecting Errors to Standard Error',
          href: 'https://doc.rust-lang.org/stable/book/ch12-06-writing-to-stderr-instead-of-stdout.html',
          source: 'The Rust Programming Language',
          note: 'eprintln! dan alasan memisahkan pesan error dari keluaran biasa',
        },
      ),
    ],
  ),
  written(
    'praktik-error',
    'Praktik, Panic atau Result',
    20,
    'Panduan Rust Book untuk memilih panic atau Result, tipe yang memvalidasi dirinya sendiri, lalu program rekap sub-bab 1.5 ditulis ulang supaya menu dibaca dari file dengan pesan error yang menyebut baris, setiap ketikan yang ditolak membawa alasannya, dan program berhenti dengan kalimat yang ramah saat menu tidak bisa dipakai.',
    [
      p(
        'Empat sub-bab terakhir memberimu dua alat, panic dan `Result`, beserta cara meneruskan dan membentuk error. Pertanyaan yang tersisa adalah yang paling sering muncul saat menulis program sungguhan. Untuk kegagalan yang sedang kamu hadapi, alat mana yang tepat?',
      ),
      p(
        'Rust Book menjawabnya di satu bagian khusus, To panic! or Not to panic!. Sub-bab ini merangkum panduan itu, lalu menerapkannya pada program rekap penjualan dari sub-bab 1.5. Di akhir sub-bab 1.5, kasir hanya tahu ketikannya ditolak tanpa tahu kenapa, dan daftar menu masih tertulis di kode program. Keduanya diperbaiki di sini.',
      ),

      terms(
        {
          term: 'keadaan buruk (bad state)',
          meaning:
            'Istilah Rust Book untuk keadaan saat anggapan, jaminan, atau aturan yang seharusnya selalu benar ternyata dilanggar, misalnya nilai yang tidak sah atau saling bertentangan. Bila keadaan itu tidak diharapkan terjadi dan kode sesudahnya bergantung pada anggapan tersebut, Rust Book menyarankan panic.',
        },
        {
          term: 'kontrak fungsi',
          meaning:
            'Syarat yang harus dipenuhi pemanggil agar fungsi bekerja benar, misalnya index harus lebih kecil dari panjang slice. Rust Book menjelaskan bahwa melanggar kontrak adalah bug di pihak pemanggil, sehingga panic adalah tanggapan yang wajar.',
        },
        {
          term: 'tipe validasi',
          meaning:
            'Tipe buatan sendiri yang hanya bisa dibuat lewat fungsi pemeriksa, sehingga setiap nilai bertipe itu pasti sudah lolos pemeriksaan. Rust Book mencontohkannya dengan tipe `Guess` untuk tebakan 1 sampai 100.',
        },
        {
          term: 'pesan yang bisa ditindaklanjuti',
          meaning:
            'Pesan error yang menyebut apa yang salah, di mana, dan apa yang bisa dilakukan, misalnya menu.txt baris 2, harga 22rb bukan angka. Lawannya adalah pesan seperti error atau gagal, yang memaksa pembaca mencari sendiri.',
        },
      ),

      h2('1. Panic atau Result'),
      p(
        'Rust Book merumuskan panduannya dari satu pertanyaan, apakah pemanggil punya kesempatan untuk memulihkan keadaan? `Result` memberi pemanggil pilihan, termasuk pilihan untuk panic sendiri. Panic mengambil keputusan atas nama pemanggil bahwa keadaan ini tidak bisa dipulihkan. Karena itu, Rust Book menyebut `Result` sebagai pilihan bawaan yang baik untuk fungsi yang bisa gagal.',
      ),
      table(
        ['Keadaan', 'Pilihan', 'Contoh di Kopi Pagi'],
        [
          [
            'Kegagalan yang memang bisa diharapkan',
            '`Result`',
            'Ketikan kasir yang salah, file menu yang hilang atau rusak',
          ],
          [
            'Keadaan buruk yang tidak diharapkan, dan melanjutkan bisa berbahaya',
            'Panic',
            'Kode di rekap ternyata tidak ada di menu, padahal sudah diperiksa',
          ],
          [
            'Kontrak fungsi dilanggar pemanggil',
            'Panic',
            'Index di luar batas, seperti kurung siku pada vector',
          ],
          [
            'Kamu tahu lebih banyak daripada compiler',
            '`expect` dengan alasannya',
            '`"22000".parse::<u32>()` atas teks yang ditulis sendiri di kode',
          ],
          [
            'Contoh, prototipe, dan test',
            '`unwrap` atau `expect`',
            'Percobaan cepat yang nanti diganti penanganan sungguhan',
          ],
        ],
      ),
      p(
        'Baris keempat butuh penjelasan. `parse` mengembalikan `Result`, karena pada umumnya teks bisa saja bukan angka. Bila teksnya ditulis sendiri di kode dan pasti angka, kegagalan tidak mungkin terjadi, tetapi compiler tidak bisa melihatnya. Rust Book menyarankan `expect` dengan pesan yang menyebut alasan kenapa itu pasti berhasil, supaya bila suatu hari teksnya diubah orang lain, pesan panic langsung menjelaskan anggapan yang dilanggar.',
      ),

      h2('2. Menu dari file'),
      p(
        'Buat project baru dan file menu. Kode, nama, dan harga dipisah koma, seperti sub-bab 2.2.',
      ),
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
      code(
        'text',
        `
        KS,Kopi susu,18000
        LT,Latte,22000
        AM,Americano,15000
        CR,Croissant,20000
        `,
        { filename: 'menu.txt' },
      ),
      p(
        'File menu adalah data dari luar program, jadi menurut tabel di atas, kegagalannya ditangani dengan `Result`. Fungsi `baca_menu` mengembalikan `Result<HashMap<String, Menu>, Box<dyn Error>>`, dan setiap kegagalan membawa pesan yang menyebut nama file dan nomor barisnya, pelajaran dari studi kasus sub-bab 2.3.',
      ),
      code(
        'rust',
        `
        fn baca_menu(nama_file: &str) -> Result<HashMap<String, Menu>, Box<dyn Error>> {
            let isi = match fs::read_to_string(nama_file) {
                Ok(teks) => teks,
                Err(e) => return Err(format!("{nama_file} tidak bisa dibaca, {e}").into()),
            };
            let mut menu = HashMap::new();
            let mut nomor = 0;
            for baris in isi.lines() {
                nomor += 1;
                let mut bagian: Vec<&str> = Vec::new();
                for potongan in baris.split(',') {
                    bagian.push(potongan.trim());
                }
                if bagian.len() != 3 {
                    return Err(format!("{nama_file} baris {nomor} harus berisi kode, nama, harga").into());
                }
                let harga: u32 = match bagian[2].parse() {
                    Ok(angka) => angka,
                    Err(e) => {
                        let teks = bagian[2];
                        let alasan = format!("{nama_file} baris {nomor}, harga {teks} bukan angka, {e}");
                        return Err(alasan.into());
                    }
                };
                let kode = bagian[0].to_uppercase();
                if menu.contains_key(&kode) {
                    return Err(format!("{nama_file} baris {nomor}, kode {kode} sudah ada").into());
                }
                let nama = bagian[1].to_string();
                menu.insert(kode, Menu { nama, harga });
            }
            Ok(menu)
        }
        `,
      ),
      p(
        'Ada empat cara file menu bisa salah, dan setiap cara punya pesannya sendiri. File tidak bisa dibaca, baris tidak berisi tiga bagian, harga bukan angka, dan kode yang muncul dua kali. Semua pesan adalah `String` yang diubah menjadi `Box<dyn Error>` dengan `into`, karena pemanggil tidak perlu membedakan jenisnya. Apa pun kesalahannya, tanggapannya sama, yaitu berhenti dan memberi tahu Bu Rina baris mana yang harus diperbaiki. Kode disamakan menjadi huruf besar di sini, dengan alasan yang sama seperti di `urai`.',
      ),

      h2('3. Ketikan yang ditolak membawa alasan'),
      p(
        '`urai` dari sub-bab 1.5 kini mengembalikan `Result` dengan `ErrorPesanan` dari sub-bab 2.4, dan memakai tanda tanya untuk `parse` berkat `impl From`. Berbeda dengan file menu, ketikan pesanan perlu dibedakan jenis kesalahannya, karena Bu Rina ingin menghitung kode yang tidak dikenal.',
      ),
      code(
        'rust',
        `
        fn urai(baris: &str, menu: &HashMap<String, Menu>) -> Result<Pesanan, ErrorPesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return Err(ErrorPesanan::FormatSalah);
            }
            let kode = bagian[0].to_uppercase();
            if !menu.contains_key(&kode) {
                return Err(ErrorPesanan::KodeTidakAda(kode));
            }
            let jumlah = bagian[1].parse::<u32>()?;
            if jumlah == 0 {
                return Err(ErrorPesanan::JumlahNol);
            }
            Ok(Pesanan { kode, jumlah })
        }
        `,
      ),
      p(
        'Varian `FormatSalah` tidak membawa data, karena pesannya cukup memberi contoh cara mengetik yang benar. `jalankan` menyimpan setiap ketikan yang ditolak bersama error-nya dalam `Vec<(String, ErrorPesanan)>`. Error itu dicetak dua kali, langsung sesudah diketik supaya kasir bisa mengulang dengan benar, dan di laporan akhir. `cetak_ditolak` menghitung jenis `KodeTidakAda` dengan `if let`, persis seperti sub-bab 2.4.',
      ),
      code(
        'rust',
        `
        fn cetak_ditolak(ditolak: &[(String, ErrorPesanan)]) {
            if ditolak.is_empty() {
                return;
            }
            println!("Ditolak {} baris:", ditolak.len());
            let mut kode_salah = 0;
            for (baris, error) in ditolak {
                if let ErrorPesanan::KodeTidakAda(_) = error {
                    kode_salah += 1;
                }
                println!("  {baris}, {error}");
            }
            println!("Kode tidak dikenal {kode_salah} kali, periksa daftar menu di meja kasir");
        }
        `,
      ),

      h2('4. Program lengkap'),
      p(
        'Pekerjaan utama ada di `jalankan`, yang mengembalikan `Result<(), Box<dyn Error>>` dan memakai tanda tanya untuk `baca_menu`. `main` hanya menangani error yang lolos dari `jalankan`, dengan pola dari studi kasus sub-bab 2.4. Fungsi `baca_baris`, `rupiah`, dan `cetak_rekap` sama dengan sub-bab 1.5, hanya baris Terlaris yang dilepas supaya program tetap ringkas.',
      ),
      code(
        'rust',
        `
        use std::collections::{BTreeMap, HashMap};
        use std::error::Error;
        use std::fmt;
        use std::fs;
        use std::io;
        use std::num::ParseIntError;
        use std::process;

        struct Menu {
            nama: String,
            harga: u32,
        }

        struct Pesanan {
            kode: String,
            jumlah: u32,
        }

        #[derive(Debug)]
        enum ErrorPesanan {
            FormatSalah,
            KodeTidakAda(String),
            JumlahBukanAngka(ParseIntError),
            JumlahNol,
        }

        impl fmt::Display for ErrorPesanan {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                match self {
                    ErrorPesanan::FormatSalah => write!(f, "tulis kode dan jumlah, misalnya LT 2"),
                    ErrorPesanan::KodeTidakAda(kode) => write!(f, "kode {kode} tidak ada di menu"),
                    ErrorPesanan::JumlahBukanAngka(e) => write!(f, "jumlah bukan angka, {e}"),
                    ErrorPesanan::JumlahNol => write!(f, "jumlah tidak boleh 0"),
                }
            }
        }

        impl Error for ErrorPesanan {}

        impl From<ParseIntError> for ErrorPesanan {
            fn from(e: ParseIntError) -> Self {
                ErrorPesanan::JumlahBukanAngka(e)
            }
        }

        fn baca_menu(nama_file: &str) -> Result<HashMap<String, Menu>, Box<dyn Error>> {
            let isi = match fs::read_to_string(nama_file) {
                Ok(teks) => teks,
                Err(e) => return Err(format!("{nama_file} tidak bisa dibaca, {e}").into()),
            };
            let mut menu = HashMap::new();
            let mut nomor = 0;
            for baris in isi.lines() {
                nomor += 1;
                let mut bagian: Vec<&str> = Vec::new();
                for potongan in baris.split(',') {
                    bagian.push(potongan.trim());
                }
                if bagian.len() != 3 {
                    return Err(format!("{nama_file} baris {nomor} harus berisi kode, nama, harga").into());
                }
                let harga: u32 = match bagian[2].parse() {
                    Ok(angka) => angka,
                    Err(e) => {
                        let teks = bagian[2];
                        let alasan = format!("{nama_file} baris {nomor}, harga {teks} bukan angka, {e}");
                        return Err(alasan.into());
                    }
                };
                let kode = bagian[0].to_uppercase();
                if menu.contains_key(&kode) {
                    return Err(format!("{nama_file} baris {nomor}, kode {kode} sudah ada").into());
                }
                let nama = bagian[1].to_string();
                menu.insert(kode, Menu { nama, harga });
            }
            Ok(menu)
        }

        fn urai(baris: &str, menu: &HashMap<String, Menu>) -> Result<Pesanan, ErrorPesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return Err(ErrorPesanan::FormatSalah);
            }
            let kode = bagian[0].to_uppercase();
            if !menu.contains_key(&kode) {
                return Err(ErrorPesanan::KodeTidakAda(kode));
            }
            let jumlah = bagian[1].parse::<u32>()?;
            if jumlah == 0 {
                return Err(ErrorPesanan::JumlahNol);
            }
            Ok(Pesanan { kode, jumlah })
        }

        fn baca_baris(pertanyaan: &str) -> String {
            println!("{pertanyaan}");
            let mut teks = String::new();
            io::stdin()
                .read_line(&mut teks)
                .expect("Gagal membaca ketikan");
            teks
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

        fn cetak_rekap(pesanan: &[Pesanan], menu: &HashMap<String, Menu>) {
            let mut per_kode: BTreeMap<&str, u32> = BTreeMap::new();
            for p in pesanan {
                *per_kode.entry(p.kode.as_str()).or_insert(0) += p.jumlah;
            }
            println!("Rekap {} pesanan", pesanan.len());
            let mut total = 0;
            for (kode, jumlah) in &per_kode {
                let isi = &menu[*kode];
                let subtotal = isi.harga * jumlah;
                total += subtotal;
                println!("{kode} {:<10}{jumlah:>4}{:>12}", isi.nama, rupiah(subtotal));
            }
            println!("Total{:>24}", rupiah(total));
        }

        fn cetak_ditolak(ditolak: &[(String, ErrorPesanan)]) {
            if ditolak.is_empty() {
                return;
            }
            println!("Ditolak {} baris:", ditolak.len());
            let mut kode_salah = 0;
            for (baris, error) in ditolak {
                if let ErrorPesanan::KodeTidakAda(_) = error {
                    kode_salah += 1;
                }
                println!("  {baris}, {error}");
            }
            println!("Kode tidak dikenal {kode_salah} kali, periksa daftar menu di meja kasir");
        }

        fn jalankan() -> Result<(), Box<dyn Error>> {
            let menu = baca_menu("menu.txt")?;
            println!("Menu terbaca, {} item", menu.len());
            let mut pesanan: Vec<Pesanan> = Vec::new();
            let mut ditolak: Vec<(String, ErrorPesanan)> = Vec::new();
            loop {
                let teks = baca_baris("Pesanan, kode dan jumlah (kosong untuk selesai):");
                let baris = teks.trim();
                if baris.is_empty() {
                    break;
                }
                match urai(baris, &menu) {
                    Ok(isi) => pesanan.push(isi),
                    Err(error) => {
                        println!("  ditolak, {error}");
                        ditolak.push((baris.to_string(), error));
                    }
                }
            }
            cetak_rekap(&pesanan, &menu);
            cetak_ditolak(&ditolak);
            Ok(())
        }

        fn main() {
            if let Err(error) = jalankan() {
                eprintln!("Program berhenti, {error}");
                process::exit(1);
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      p(
        'Jalankan dengan ketikan yang sama seperti sub-bab 1.5, ditambah satu kode yang tidak ada, TH.',
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.30s
             Running \`target/debug/rekap\`
        Menu terbaca, 4 item
        Pesanan, kode dan jumlah (kosong untuk selesai):
        LT 2
        Pesanan, kode dan jumlah (kosong untuk selesai):
        KS 1
        Pesanan, kode dan jumlah (kosong untuk selesai):
        lt 1
        Pesanan, kode dan jumlah (kosong untuk selesai):
        XX 3
          ditolak, kode XX tidak ada di menu
        Pesanan, kode dan jumlah (kosong untuk selesai):
        AM dua
          ditolak, jumlah bukan angka, invalid digit found in string
        Pesanan, kode dan jumlah (kosong untuk selesai):
        CR 0
          ditolak, jumlah tidak boleh 0
        Pesanan, kode dan jumlah (kosong untuk selesai):
        KS 1
        Pesanan, kode dan jumlah (kosong untuk selesai):
        TH 1
          ditolak, kode TH tidak ada di menu
        Pesanan, kode dan jumlah (kosong untuk selesai):
        AM 1
        Pesanan, kode dan jumlah (kosong untuk selesai):

        Rekap 5 pesanan
        AM Americano    1    Rp15.000
        KS Kopi susu    2    Rp36.000
        LT Latte        3    Rp66.000
        Total               Rp117.000
        Ditolak 4 baris:
          XX 3, kode XX tidak ada di menu
          AM dua, jumlah bukan angka, invalid digit found in string
          CR 0, jumlah tidak boleh 0
          TH 1, kode TH tidak ada di menu
        Kode tidak dikenal 2 kali, periksa daftar menu di meja kasir
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Rekapnya sama dengan sub-bab 1.5, karena menu di file sama dengan menu yang dulu tertulis di kode. Bedanya ada di setiap penolakan. Kasir langsung membaca alasannya sesudah mengetik, dan laporan akhir menyebut alasan setiap baris serta menghitung dua kode yang tidak dikenal. Kini coba tiga cara file menu bisa bermasalah. Pertama, file-nya hilang.',
      ),
      code(
        'text',
        `
        $ mv menu.txt menu-lama.txt
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/rekap\`
        Program berhenti, menu.txt tidak bisa dibaca, No such file or directory (os error 2)
        $ mv menu-lama.txt menu.txt
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p('Kedua, harga Latte ditulis dengan singkatan.'),
      code(
        'text',
        `
        KS,Kopi susu,18000
        LT,Latte,22rb
        `,
        { filename: 'menu.txt' },
      ),
      code(
        'text',
        `
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/rekap\`
        Program berhenti, menu.txt baris 2, harga 22rb bukan angka, invalid digit found in string
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p('Ketiga, Kopi susu aren ditambahkan dengan kode yang sudah dipakai.'),
      code(
        'text',
        `
        KS,Kopi susu,18000
        LT,Latte,22000
        KS,Kopi susu aren,20000
        `,
        { filename: 'menu.txt' },
      ),
      code(
        'text',
        `
        $ cargo run
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running \`target/debug/rekap\`
        Program berhenti, menu.txt baris 3, kode KS sudah ada
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ketiganya berhenti sebelum kasir mengetik apa pun, karena rekap tanpa menu yang benar tidak ada gunanya. Setiap pesan diawali Program berhenti, lalu menyebut file, baris, dan masalahnya. Bu Rina tidak perlu membuka source code. Ia cukup membuka `menu.txt` di baris yang disebut. Tidak ada satu pun pesan Debug seperti `Os { code: 2, ... }` yang sampai ke layar.',
      ),

      h2('Coba sendiri'),
      p(
        'Rust Book menutup panduannya dengan tipe validasi. Alih-alih memeriksa jumlah gelas di setiap fungsi yang menerimanya, buat tipe `Jumlah` yang hanya bisa dibuat lewat `Jumlah::baru`, dan fungsi itu menolak 0 dan jumlah di atas 50.',
      ),
      code(
        'rust',
        `
        struct Jumlah {
            gelas: u32,
        }

        impl Jumlah {
            fn baru(gelas: u32) -> Result<Jumlah, String> {
                if gelas == 0 || gelas > 50 {
                    return Err(format!("jumlah {gelas} di luar 1 sampai 50"));
                }
                Ok(Jumlah { gelas })
            }

            fn gelas(&self) -> u32 {
                self.gelas
            }
        }

        fn subtotal(harga: u32, jumlah: &Jumlah) -> u32 {
            harga * jumlah.gelas()
        }

        fn main() {
            for gelas in [2, 0, 80] {
                match Jumlah::baru(gelas) {
                    Ok(jumlah) => println!("{gelas} gelas Latte, {}", subtotal(22_000, &jumlah)),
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
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/rekap\`
        2 gelas Latte, 44000
        Ditolak, jumlah 0 di luar 1 sampai 50
        Ditolak, jumlah 80 di luar 1 sampai 50
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Fungsi `subtotal` menerima `&Jumlah`, bukan `u32`, sehingga ia tidak perlu memeriksa apa pun. Setiap `Jumlah` yang ada pasti sudah lolos `baru`. Contoh `Guess` di Rust Book memakai panic di `new`, karena di sana nilai di luar 1 sampai 100 dianggap pelanggaran kontrak. Di sini jumlah datang dari ketikan kasir, jadi `baru` mengembalikan `Result`. Ada satu celah yang tersisa, kode lain masih bisa menulis `Jumlah { gelas: 80 }` langsung. Bab 3 menutup celah itu dengan aturan privasi module.',
      ),

      h2('Rangkuman'),
      ul(
        'Kembalikan `Result` untuk kegagalan yang bisa diharapkan, seperti data dari luar program, dan biarkan pemanggil memutuskan.',
        'Panic untuk keadaan buruk yang tidak diharapkan dan kontrak yang dilanggar, saat melanjutkan justru berbahaya.',
        '`expect` dengan alasannya untuk keadaan yang kamu tahu pasti berhasil tetapi tidak terlihat oleh compiler.',
        'Error yang cukup dilaporkan boleh berupa `Box<dyn Error>` berisi pesan. Error yang perlu dibedakan jenisnya sebaiknya berupa enum sendiri.',
        'Tipe validasi memindahkan pemeriksaan ke satu tempat, sehingga fungsi yang menerimanya tidak perlu memeriksa lagi.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Versi pertama pembaca menu milik Dimas tidak memeriksa kode ganda. Program pendek di bawah ini membaca `menu.txt` yang masih berisi KS dua kali, dengan cara yang sama tanpa pemeriksaan itu.',
      ),
      code(
        'rust',
        `
        use std::collections::HashMap;
        use std::fs;

        fn main() {
            let isi = fs::read_to_string("menu.txt").expect("menu.txt ada di folder project");
            let mut harga: HashMap<String, u32> = HashMap::new();
            for baris in isi.lines() {
                let mut bagian: Vec<&str> = Vec::new();
                for potongan in baris.split(',') {
                    bagian.push(potongan.trim());
                }
                let Ok(angka) = bagian[2].parse::<u32>() else {
                    continue;
                };
                harga.insert(bagian[0].to_string(), angka);
            }
            println!("Menu {} item", harga.len());
            println!("Harga KS {:?}", harga.get("KS"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.16s
             Running \`target/debug/rekap\`
        Menu 2 item
        Harga KS Some(20000)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tidak ada error, tidak ada panic, dan tidak ada warning. File berisi tiga baris tetapi menu hanya dua item, dan harga Kopi susu menjadi 20.000, harga Kopi susu aren. `insert` menimpa nilai lama, perilaku yang sudah kamu kenal dari sub-bab 1.4, dan baris yang belakangan menang. Sepanjang hari, setiap Kopi susu dihitung 2.000 lebih mahal, dan tidak ada yang tahu sampai pelanggan protes.',
      ),
      p(
        'Kegagalan yang tidak bersuara adalah jenis yang paling mahal, jadi `baca_menu` di bagian 2 memeriksa kode ganda dan menolaknya dengan pesan yang menyebut barisnya. Program pendek ini juga menunjukkan masalah kedua, `let else` dengan `continue` yang diam-diam melewati baris berharga rusak. Melewati data rusak tanpa laporan sama berbahayanya dengan menimpanya.',
      ),
      code(
        'rust',
        `
                let kode = bagian[0].to_uppercase();
                if menu.contains_key(&kode) {
                    return Err(format!("{nama_file} baris {nomor}, kode {kode} sudah ada").into());
                }
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama muncul saat teks yang ditulis langsung di kode dikembalikan sebagai error bertipe `String`.',
      ),
      code(
        'rust',
        `
        fn cek_kode(kode: &str) -> Result<(), String> {
            if kode.len() != 2 {
                return Err("kode harus dua huruf");
            }
            Ok(())
        }

        fn main() {
            println!("{:?} {:?}", cek_kode("LT"), cek_kode("LTE"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
        error[E0308]: mismatched types
         --> src/main.rs:3:20
          |
        3 |         return Err("kode harus dua huruf");
          |                --- ^^^^^^^^^^^^^^^^^^^^^^ expected \`String\`, found \`&str\`
          |                |
          |                arguments to this enum variant are incorrect
          |
        help: the type constructed contains \`&'static str\` due to the type of the argument passed
         --> src/main.rs:3:16
          |
        3 |         return Err("kode harus dua huruf");
          |                ^^^^----------------------^
          |                    |
          |                    this argument influences the type of \`Err\`
        note: tuple variant defined here
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/result.rs:567:4
        help: try using a conversion method
          |
        3 |         return Err("kode harus dua huruf".to_string());
          |                                          ++++++++++++

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`rekap\` (bin "rekap") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Teks di antara tanda kutip bertipe `&str`, bukan `String`, perbedaan dari sub-bab 4.5 Rust Dasar. Saran `help` terakhir mengubahnya dengan `to_string`, dan `String::from("...")` sama benarnya.',
      ),
      p('Error kedua muncul saat dua fungsi memakai tipe error yang berbeda.'),
      code(
        'rust',
        `
        #[derive(Debug)]
        enum ErrorPesanan {
            KodeTidakAda(String),
        }

        fn cek_kode(kode: &str) -> Result<(), String> {
            if kode.len() != 2 {
                return Err(String::from("kode harus dua huruf"));
            }
            Ok(())
        }

        fn urai(kode: &str) -> Result<String, ErrorPesanan> {
            cek_kode(kode)?;
            if kode != "LT" {
                return Err(ErrorPesanan::KodeTidakAda(kode.to_string()));
            }
            Ok(kode.to_string())
        }

        fn main() {
            println!("{:?}", urai("LTE"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
        error[E0277]: \`?\` couldn't convert the error to \`ErrorPesanan\`
          --> src/main.rs:14:19
           |
        13 | fn urai(kode: &str) -> Result<String, ErrorPesanan> {
           |                        ---------------------------- expected \`ErrorPesanan\` because of this
        14 |     cek_kode(kode)?;
           |     --------------^ the trait \`From<String>\` is not implemented for \`ErrorPesanan\`
           |     |
           |     this can't be annotated with \`?\` because it has type \`Result<_, String>\`
           |
        note: \`ErrorPesanan\` needs to implement \`From<String>\`
          --> src/main.rs:2:1
           |
         2 | enum ErrorPesanan {
           | ^^^^^^^^^^^^^^^^^
           = note: the question mark operation (\`?\`) implicitly performs a conversion on the error value using the \`From\` trait

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`rekap\` (bin "rekap") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan ini sudah kamu kenal dari sub-bab 2.4, kali ini untuk `String`. Ada dua jalan keluar. Bila kegagalan `cek_kode` memang jenis error pesanan, beri `ErrorPesanan` varian baru dan ubah `cek_kode` supaya mengembalikannya. Bila tidak, tangani hasil `cek_kode` dengan `match` di `urai`. Menambahkan `impl From<String>` juga membuat program ter-compile, tetapi semua teks error akan masuk ke satu varian dan jenisnya kembali tidak bisa dibedakan.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`expected` `String`, `found` `&str`',
            'Teks di kode dikembalikan sebagai error `String`',
            '`"...".to_string()` atau `String::from`',
          ],
          [
            "`?` `couldn't convert the error to` `ErrorPesanan`",
            'Fungsi dengan tipe error berbeda diteruskan dengan tanda tanya',
            'Samakan tipe error-nya, atau tangani dengan `match`',
          ],
          [
            '`Program berhenti, menu.txt baris 3, kode KS sudah ada`',
            'Bukan error compiler, melainkan pesan program untuk data rusak',
            'Perbaiki baris yang disebut di `menu.txt`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `expect` untuk membaca file data',
            'File itu selalu ada saat diuji',
            'Di komputer kasir, file yang hilang menjadi panic dengan pesan Debug',
          ],
          [
            'Melewati baris data yang rusak dengan `continue`',
            'Program tetap berjalan',
            'Data hilang tanpa laporan dan hasil akhirnya salah diam-diam',
          ],
          [
            'Mengembalikan `Result` untuk kontrak yang dilanggar pemanggil',
            '`Result` terasa lebih aman',
            'Pemanggil dipaksa menangani bug yang seharusnya diperbaiki di kodenya',
          ],
          [
            'Memeriksa nilai yang sama di setiap fungsi',
            'Setiap fungsi berjaga sendiri',
            'Satu fungsi pasti terlewat. Tipe validasi memeriksa sekali di satu tempat',
          ],
        ],
      ),
      p(
        'Kesalahan kedua sering lahir dari niat baik, karena program yang tidak berhenti terasa lebih ramah. Tetapi bagi Bu Rina, rekap yang salah tanpa peringatan jauh lebih merugikan daripada program yang berhenti dan menyebut baris yang rusak.',
      ),
      callout(
        'info',
        'Bab 2 selesai',
        'Program rekap kini membaca menu dari file, melaporkan setiap kegagalan dengan alasannya, dan hanya panic untuk keadaan yang memang bug. Bab 3 memecah program yang mulai panjang ini menjadi beberapa module dan file, lalu menambahkan crate pertama dari crates.io.',
      ),

      references(
        {
          label: 'To panic! or Not to panic!',
          href: 'https://doc.rust-lang.org/stable/book/ch09-03-to-panic-or-not-to-panic.html',
          source: 'The Rust Programming Language',
          note: 'Panduan memilih panic atau Result, keadaan buruk, kontrak, dan tipe Guess',
        },
        {
          label: 'Recoverable Errors with Result',
          href: 'https://doc.rust-lang.org/stable/book/ch09-02-recoverable-errors-with-result.html',
          source: 'The Rust Programming Language',
        },
        {
          label: 'Function exit',
          href: 'https://doc.rust-lang.org/std/process/fn.exit.html',
          source: 'The Rust Standard Library',
        },
      ),
    ],
  ),
];
