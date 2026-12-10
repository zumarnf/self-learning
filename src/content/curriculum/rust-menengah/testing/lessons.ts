import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Menengah — Chapter 5, four lessons on testing with cargo test.
 *
 * Writing and reading tests with the assert macros, testing Result values and panics, unit tests
 * beside the code and integration tests in the tests folder with the options that choose which
 * tests run, then a small test-first cycle for a change calculator. The chapter follows chapter 11
 * of The Rust Programming Language and the test-driven section of chapter 12.
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh. cargo test runs tests on
 * several threads, so consecutive `test ... ok` lines come out in a different order on different
 * runs. The runner compares such lines as a set, and each transcript shows the order of one real
 * run. Cargo's `waiting for other jobs` line, which depends on build timing, is ignored the same
 * way. No crate is downloaded.
 */
export const lessons: LessonDraft[] = [
  written(
    'cargo-test-dan-assert',
    'cargo test dan Assert',
    21,
    'Apa itu test dan kenapa ditulis, membaca test bawaan dari cargo new --lib dan setiap baris keluaran cargo test, menulis test untuk fungsi rupiah, membaca laporan test yang gagal, memakai assert, assert_eq, dan assert_ne beserta pesan sendiri, lalu jebakan membandingkan f64 di dalam test.',
    [
      p(
        'Minggu lalu Dimas merapikan fungsi `rupiah`. Ia menjalankan kasir, mencoba harga 22.000, melihat Rp22.000 di layar, lalu menganggapnya beres. Dua hari kemudian Bu Rina menunjukkan struk dengan total Rp1.5.000, padahal seharusnya Rp1.005.000. Angka nol di tengah hilang, dan tidak ada yang mencoba harga sebesar itu sejak perubahan dibuat.',
      ),
      p(
        'Mencoba program dengan tangan setiap kali ada perubahan itu lambat, mudah terlupa, dan hanya memeriksa angka yang kebetulan terpikir saat itu. Test adalah jawabannya, yaitu potongan kode kecil yang memeriksa kode lain secara otomatis. Sekali ditulis, test dijalankan ulang dengan satu perintah setiap kali kode berubah. Rust Book mengutip Edsger Dijkstra bahwa testing bisa sangat efektif menunjukkan adanya bug, walaupun tidak bisa membuktikan bug tidak ada. Sub-bab ini mengajarkan cara menulis test dan, yang sama penting, cara membaca laporannya.',
      ),

      terms(
        {
          term: 'test',
          meaning:
            'Fungsi Rust yang memeriksa apakah kode lain bekerja seperti yang diharapkan. Rust Book menyebut isi test biasanya melakukan tiga hal, menyiapkan data yang dibutuhkan, menjalankan kode yang diuji, lalu memastikan hasilnya sesuai harapan.',
        },
        {
          term: '`#[test]`',
          meaning:
            'Atribut yang ditulis tepat di atas sebuah fungsi untuk menandainya sebagai test. Atribut adalah keterangan tambahan untuk compiler, sama jenisnya dengan `#[derive(Debug)]`. Tanpa atribut ini, fungsi itu hanya fungsi biasa dan tidak pernah dijalankan oleh `cargo test`.',
        },
        {
          term: '`cargo test`',
          meaning:
            'Perintah Cargo yang meng-compile project dalam mode test, lalu menjalankan semua fungsi bertanda `#[test]` dan melaporkan mana yang lolos dan mana yang gagal.',
        },
        {
          term: 'assertion',
          meaning:
            'Pernyataan di dalam test tentang apa yang seharusnya benar, misalnya hasil `rupiah(22_000)` sama dengan Rp22.000. Bila pernyataan itu salah, assertion membuat test panic, dan test yang panic dianggap gagal.',
        },
        {
          term: '`assert_eq!` dan `assert_ne!`',
          meaning:
            'Macro assertion yang membandingkan dua nilai. `assert_eq!` memastikan keduanya sama, `assert_ne!` memastikan keduanya berbeda. Saat gagal, keduanya mencetak kedua nilai, disebut left untuk yang ditulis pertama dan right untuk yang kedua.',
        },
        {
          term: '`#[cfg(test)]`',
          meaning:
            'Atribut yang membuat sebuah module hanya di-compile saat test dijalankan. Rust Book menjelaskan bahwa module test tidak ikut di-compile saat `cargo build`, sehingga program yang dibangun tidak membawa kode test.',
        },
      ),

      h2('1. Test bawaan dari cargo new'),
      p(
        'Di sub-bab 3.1 kamu membuat library dengan `cargo new --lib`, dan isi bawaannya sempat disebut berisi sebuah test. Saatnya membukanya.',
      ),
      code(
        'text',
        `
        $ cargo new --lib kasir
            Creating library \`kasir\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kasir
        $ cat src/lib.rs
        pub fn add(left: u64, right: u64) -> u64 {
            left + right
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn it_works() {
                let result = add(2, 2);
                assert_eq!(result, 4);
            }
        }
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.16s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 1 test
        test tests::it_works ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'File `src/lib.rs` berisi dua bagian. Bagian atas adalah fungsi biasa, `add`, yang menjumlahkan dua angka. Bagian bawah adalah module `tests` yang berisi satu test. Bacalah baris demi baris.',
      ),
      table(
        ['Baris', 'Artinya'],
        [
          ['`#[cfg(test)]`', 'Module di bawahnya hanya di-compile saat `cargo test`'],
          ['`mod tests {`', 'Module biasa bernama `tests`, seperti module di Bab 3'],
          [
            '`use super::*;`',
            'Membawa semua isi module induk, yaitu `add`, ke dalam module ini. `super` berarti satu tingkat di atas, seperti di sub-bab 3.2, dan bintang berarti semuanya',
          ],
          ['`#[test]`', 'Fungsi di bawahnya adalah test'],
          ['`let result = add(2, 2);`', 'Menjalankan kode yang diuji dan menyimpan hasilnya'],
          ['`assert_eq!(result, 4);`', 'Memastikan hasilnya 4. Bila tidak, test gagal'],
        ],
      ),
      p(
        'Keluaran `cargo test` juga punya beberapa bagian. Baris Compiling dan Finished sama seperti `cargo build`, hanya profilnya `test`. Baris Running unittests menyebut file yang diuji, `src/lib.rs`, dan program test yang dibuat Cargo untuk menjalankannya. Sesudah itu datang laporannya.',
      ),
      table(
        ['Bagian keluaran', 'Artinya'],
        [
          ['`running 1 test`', 'Ada satu test yang akan dijalankan'],
          [
            '`test tests::it_works ... ok`',
            'Test `it_works` di module `tests` lolos. Nama lengkapnya memakai path module, seperti path di Bab 3',
          ],
          [
            '`test result: ok. 1 passed; 0 failed; ...`',
            'Ringkasan. Semua lolos, tidak ada yang gagal. Kolom ignored dan filtered out dibahas di sub-bab 5.3, dan measured hanya dipakai untuk mengukur kecepatan',
          ],
          [
            '`Doc-tests kasir`',
            'Bagian untuk contoh kode di dalam dokumentasi. Library ini belum punya, jadi `running 0 tests`',
          ],
        ],
      ),
      p(
        'Satu hal lagi yang perlu dicatat dari Rust Book, `#[cfg(test)]` membuat module `tests` tidak ikut saat `cargo build`. Kode test boleh sebanyak apa pun tanpa membuat program kasir lebih besar.',
      ),

      h2('2. Test pertama untuk rupiah'),
      p(
        'Ganti isi `src/lib.rs` dengan fungsi `rupiah` dari sub-bab 3.1 dan tiga test. Setiap test memeriksa satu jenis angka, ratusan, ribuan, dan jutaan. Nama test sebaiknya menjelaskan apa yang diperiksa, karena nama itulah yang muncul di laporan.',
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

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn ratusan() {
                assert_eq!(rupiah(500), "Rp500");
            }

            #[test]
            fn ribuan() {
                assert_eq!(rupiah(22_000), "Rp22.000");
            }

            #[test]
            fn jutaan() {
                assert_eq!(rupiah(1_562_000), "Rp1.562.000");
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 3 tests
        test tests::jutaan ... ok
        test tests::ratusan ... ok
        test tests::ribuan ... ok

        test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ketiganya lolos. Perhatikan urutan baris `test`, yang belum tentu sama dengan urutan di file dan bisa berbeda bila kamu menjalankannya lagi. Rust Book menjelaskan bahwa secara bawaan test dijalankan bersamaan di beberapa thread, dan setiap baris dicetak saat test-nya selesai. Karena itu, setiap test harus berdiri sendiri dan tidak boleh bergantung pada test lain yang dijalankan lebih dulu.',
      ),
      p(
        'Dua kesalahan kecil sering terjadi saat menulis module test. Yang pertama adalah lupa `use super::*;`.',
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

        #[cfg(test)]
        mod tests {
            #[test]
            fn ribuan() {
                assert_eq!(rupiah(22_000), "Rp22.000");
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0425]: cannot find function \`rupiah\` in this scope
          --> src/lib.rs:18:20
           |
        18 |         assert_eq!(rupiah(22_000), "Rp22.000");
           |                    ^^^^^^ not found in this scope
           |
        help: consider importing this function
           |
        16 +     use crate::rupiah;
           |

        For more information about this error, try \`rustc --explain E0425\`.
        error: could not compile \`kasir\` (lib test) due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0425`, fungsi `rupiah` tidak ditemukan. Module `tests` adalah module tersendiri, dan isi module induknya tidak otomatis terlihat, aturan yang sama dengan sub-bab 3.2. Saran `help` menulis `use crate::rupiah;`, dan `use super::*;` melakukan hal yang sama untuk semua isi module induk sekaligus. Kesalahan kedua lebih licin, yaitu lupa `#[test]`.',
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

        #[cfg(test)]
        mod tests {
            use super::*;

            fn ribuan() {
                assert_eq!(rupiah(22_000), "Rp22.000");
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        warning: function \`ribuan\` is never used
          --> src/lib.rs:18:8
           |
        18 |     fn ribuan() {
           |        ^^^^^^
           |
           = note: \`#[warn(dead_code)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`kasir\` (lib test) generated 1 warning
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tidak ada error, dan ringkasannya berkata ok. Tetapi baris `running 0 tests` menunjukkan tidak ada satu test pun yang dijalankan. Tanpa `#[test]`, `ribuan` hanya fungsi biasa yang tidak pernah dipanggil, dan satu-satunya petunjuk adalah warning `function` `ribuan` `is never used`. Biasakan membaca angka di `running`, bukan hanya kata ok.',
      ),

      h2('3. Saat test gagal'),
      p(
        'Sekarang ulangi bug Dimas. Di dalam `while`, format `{:03}` diganti `{}` biasa, sehingga kelompok ribuan di tengah tidak lagi diberi nol di depan. Ketiga test dibiarkan apa adanya.',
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
                kelompok = format!("{}.{kelompok}", sisa % 1000);
                sisa /= 1000;
            }
            format!("Rp{sisa}.{kelompok}")
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn ratusan() {
                assert_eq!(rupiah(500), "Rp500");
            }

            #[test]
            fn ribuan() {
                assert_eq!(rupiah(22_000), "Rp22.000");
            }

            #[test]
            fn jutaan() {
                assert_eq!(rupiah(1_562_000), "Rp1.562.000");
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 3 tests
        test tests::jutaan ... ok
        test tests::ratusan ... ok
        test tests::ribuan ... ok

        test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Semua lolos, padahal bug-nya ada. Tidak ada test yang memakai kelompok di tengah yang kurang dari 100. Pada 1.562.000 kelompok tengahnya 562, yang memang tiga angka dengan atau tanpa `{:03}`. Test hanya memeriksa apa yang kamu minta untuk diperiksa. Tambahkan angka dari struk yang dilaporkan Bu Rina.',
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
                kelompok = format!("{}.{kelompok}", sisa % 1000);
                sisa /= 1000;
            }
            format!("Rp{sisa}.{kelompok}")
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn ratusan() {
                assert_eq!(rupiah(500), "Rp500");
            }

            #[test]
            fn ribuan() {
                assert_eq!(rupiah(22_000), "Rp22.000");
            }

            #[test]
            fn jutaan() {
                assert_eq!(rupiah(1_562_000), "Rp1.562.000");
            }

            #[test]
            fn nol_di_tengah() {
                assert_eq!(rupiah(1_005_000), "Rp1.005.000");
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 4 tests
        test tests::jutaan ... ok
        test tests::nol_di_tengah ... FAILED
        test tests::ratusan ... ok
        test tests::ribuan ... ok

        failures:

        ---- tests::nol_di_tengah stdout ----

        thread 'tests::nol_di_tengah' (401) panicked at src/lib.rs:35:9:
        assertion \`left == right\` failed
          left: "Rp1.5.000"
         right: "Rp1.005.000"
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace


        failures:
            tests::nol_di_tengah

        test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Laporan test yang gagal terlihat panjang, tetapi susunannya selalu sama. Bacalah dari atas.',
      ),
      table(
        ['Bagian', 'Yang diceritakannya'],
        [
          ['`test tests::nol_di_tengah ... FAILED`', 'Test mana yang gagal'],
          [
            '`---- tests::nol_di_tengah stdout ----`',
            'Awal cerita kegagalan satu test, berisi semua yang dicetaknya',
          ],
          [
            '`panicked at src/lib.rs:35:9:`',
            'Baris assertion yang gagal. Assertion yang gagal membuat test panic, dan nama thread-nya adalah nama test',
          ],
          ['`assertion` `left == right` `failed`', 'Jenis assertion, di sini `assert_eq!`'],
          [
            '`left:` dan `right:`',
            'Nilai yang dibandingkan. left adalah argumen pertama `assert_eq!`, hasil fungsi, dan right adalah argumen kedua, nilai yang diharapkan',
          ],
          ['`failures:` di bawah', 'Daftar semua test yang gagal, berguna saat test-nya puluhan'],
          [
            '`error: test failed, to rerun pass` `--lib`',
            'Cargo menyebut cara menjalankan ulang bagian yang gagal',
          ],
        ],
      ),
      p(
        'Baris left dan right langsung menunjuk bug-nya. Yang didapat Rp1.5.000, yang diharapkan Rp1.005.000, persis struk yang dibawa Bu Rina. Kembalikan `{:03}` di dalam `while`, dan keempat test lolos. Test `nol_di_tengah` tetap disimpan, supaya bug yang sama tidak bisa kembali tanpa ketahuan.',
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

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn ratusan() {
                assert_eq!(rupiah(500), "Rp500");
            }

            #[test]
            fn ribuan() {
                assert_eq!(rupiah(22_000), "Rp22.000");
            }

            #[test]
            fn jutaan() {
                assert_eq!(rupiah(1_562_000), "Rp1.562.000");
            }

            #[test]
            fn nol_di_tengah() {
                assert_eq!(rupiah(1_005_000), "Rp1.005.000");
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 4 tests
        test tests::jutaan ... ok
        test tests::nol_di_tengah ... ok
        test tests::ratusan ... ok
        test tests::ribuan ... ok

        test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Rust Book mencatat bahwa di beberapa bahasa lain, urutan argumen assertion punya arti tetap, yang diharapkan dulu lalu yang didapat. Di Rust namanya left dan right, dan urutannya bebas. Yang penting konsisten. Di jalur ini, hasil fungsi selalu ditulis pertama.',
      ),

      h2('4. assert, assert_eq, dan assert_ne'),
      p('Tiga macro assertion yang paling sering dipakai punya tugas yang berbeda.'),
      table(
        ['Macro', 'Lolos bila', 'Contoh'],
        [
          ['`assert!(kondisi)`', 'Kondisinya `true`', '`assert!(hasil.starts_with("Rp"))`'],
          ['`assert_eq!(a, b)`', '`a` sama dengan `b`', '`assert_eq!(rupiah(500), "Rp500")`'],
          [
            '`assert_ne!(a, b)`',
            '`a` berbeda dari `b`',
            '`assert_ne!(rupiah(1_000), rupiah(10_000))`',
          ],
        ],
      ),
      p(
        'Rust Book menjelaskan bahwa `assert_eq!` dan `assert_ne!` mencetak kedua nilainya dengan format debug saat gagal, sehingga nilai yang dibandingkan harus punya trait `PartialEq` dan `Debug` dari sub-bab 4.4. Angka dan `String` sudah punya. Struct buatanmu perlu `#[derive(PartialEq, Debug)]` sebelum bisa dibandingkan di test.',
      ),
      p(
        '`assert!` hanya tahu benar atau salah, jadi saat gagal ia tidak bisa menyebut nilai apa yang didapat. Untuk itu, setiap macro assertion menerima pesan sendiri sesudah argumen wajibnya, dengan bentuk yang sama seperti `format!`. Test berikut sengaja salah supaya pesannya terlihat.',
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

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn diawali_rp_dan_spasi() {
                let hasil = rupiah(7_500);
                assert!(
                    hasil.starts_with("Rp "),
                    "harusnya diawali Rp dan spasi, didapat {hasil}"
                );
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 1 test
        test tests::diawali_rp_dan_spasi ... FAILED

        failures:

        ---- tests::diawali_rp_dan_spasi stdout ----

        thread 'tests::diawali_rp_dan_spasi' (556) panicked at src/lib.rs:21:9:
        harusnya diawali Rp dan spasi, didapat Rp7.500
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace


        failures:
            tests::diawali_rp_dan_spasi

        test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Fungsi `starts_with` memeriksa apakah teks diawali teks lain. Hasil `rupiah` tidak memakai spasi sesudah Rp, jadi test ini gagal, dan alih-alih pesan umum, laporan menampilkan kalimat yang kamu tulis lengkap dengan nilai `hasil`. Pesan seperti ini menghemat waktu saat test gagal berbulan-bulan kemudian dan kamu sudah lupa apa maksudnya.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis tiga test lagi, satu dengan masing-masing macro. Angka 0 harus menjadi Rp0, seribu dan sepuluh ribu harus berbeda, dan hasil untuk 999 harus diawali Rp.',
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

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn nol() {
                assert_eq!(rupiah(0), "Rp0");
            }

            #[test]
            fn seribu_dan_sepuluh_ribu_berbeda() {
                assert_ne!(rupiah(1_000), rupiah(10_000));
            }

            #[test]
            fn selalu_diawali_rp() {
                assert!(rupiah(999).starts_with("Rp"));
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 3 tests
        test tests::nol ... ok
        test tests::selalu_diawali_rp ... ok
        test tests::seribu_dan_sepuluh_ribu_berbeda ... ok

        test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ketiganya lolos. Test `nol` memeriksa angka terkecil yang mungkin, kasus yang sering terlupa saat mencoba dengan tangan. Batas seperti 0, 999, dan 1.000, serta angka dengan nol di tengah seperti 1.005.000, adalah tempat bug paling suka bersembunyi, karena di sanalah kode berpindah dari satu cabang ke cabang lain.',
      ),

      h2('Rangkuman'),
      ul(
        'Test adalah fungsi bertanda `#[test]` di dalam module `#[cfg(test)]`, yang membawa isi module induk dengan `use super::*;`.',
        '`cargo test` menjalankan semua test, bersamaan di beberapa thread, lalu melaporkan setiap test dan ringkasannya. Urutan baris bisa berubah tiap kali dijalankan.',
        'Laporan test yang gagal menyebut nama test, baris assertion, serta nilai left dan right. Baca bagian itu sebelum membuka kodenya.',
        '`assert!` memeriksa kondisi, `assert_eq!` dan `assert_ne!` membandingkan dua nilai yang harus punya `PartialEq` dan `Debug`. Semuanya menerima pesan sendiri.',
        'Selalu periksa angka di `running`. Fungsi tanpa `#[test]` tidak dijalankan, dan ringkasannya tetap berkata ok.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kopi Pagi menambahkan pajak 10 persen ke setiap struk. Dimas menulis fungsi dengan `f64`, karena 10 persen terasa seperti angka pecahan, lalu menulis tiga test dari harga menu yang paling laris.',
      ),
      code(
        'rust',
        `
        pub fn dengan_pajak(subtotal: f64) -> f64 {
            subtotal * 1.1
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn pajak_kopi_susu() {
                assert_eq!(dengan_pajak(18_000.0), 19_800.0);
            }

            #[test]
            fn pajak_latte() {
                assert_eq!(dengan_pajak(22_000.0), 24_200.0);
            }

            #[test]
            fn pajak_paket() {
                assert_eq!(dengan_pajak(35_000.0), 38_500.0);
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 3 tests
        test tests::pajak_kopi_susu ... ok
        test tests::pajak_paket ... ok
        test tests::pajak_latte ... FAILED

        failures:

        ---- tests::pajak_latte stdout ----

        thread 'tests::pajak_latte' (693) panicked at src/lib.rs:16:9:
        assertion \`left == right\` failed
          left: 24200.000000000004
         right: 24200.0
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace


        failures:
            tests::pajak_latte

        test result: FAILED. 2 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua test lolos dan satu gagal, dengan left berisi 24200.000000000004. Hitungan 22.000 kali 1,1 seharusnya tepat 24.200, tetapi `f64` menyimpan 1,1 sebagai angka biner yang sangat dekat dengan 1,1, tidak persis sama, seperti yang dibahas di sub-bab 2.2 Rust Dasar. Sisa kecil itu ikut terbawa, dan `assert_eq!` membandingkan dengan sangat ketat.',
      ),
      p(
        'Bagian paling berbahaya adalah dua test yang lolos. Seandainya Dimas hanya menguji 18.000 dan 35.000, semua test hijau, dan masalahnya baru muncul di struk sungguhan, misalnya saat total dibandingkan dengan uang yang dibayar. Untuk uang, cara yang lazim adalah menyimpan rupiah sebagai bilangan bulat dan menghitung persen dengan integer.',
      ),
      code(
        'rust',
        `
        pub fn dengan_pajak(subtotal: u32) -> u32 {
            subtotal + subtotal * 10 / 100
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn pajak_kopi_susu() {
                assert_eq!(dengan_pajak(18_000), 19_800);
            }

            #[test]
            fn pajak_latte() {
                assert_eq!(dengan_pajak(22_000), 24_200);
            }

            #[test]
            fn pajak_paket() {
                assert_eq!(dengan_pajak(35_000), 38_500);
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 3 tests
        test tests::pajak_kopi_susu ... ok
        test tests::pajak_latte ... ok
        test tests::pajak_paket ... ok

        test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dengan `u32`, 22.000 ditambah 22.000 kali 10 dibagi 100 tepat 24.200. Perkalian dikerjakan sebelum pembagian, karena pembagian integer membuang pecahan, seperti di sub-bab 2.2 Rust Dasar. Test-nya tidak hanya memperbaiki satu angka, tetapi juga memaksa keputusan desain yang benar untuk seluruh kasir.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`assertion` `left == right` `failed`',
            'Hasil fungsi berbeda dari nilai yang diharapkan',
            'Bandingkan baris left dan right, lalu cari di kode bagian mana yang menghasilkan left',
          ],
          [
            '`cannot find function` `rupiah` `in this scope` di module test',
            'Module `tests` belum membawa isi module induk',
            '`use super::*;` di awal module `tests`',
          ],
          [
            '`running 0 tests` dengan warning `function` `ribuan` `is never used`',
            'Fungsi test lupa diberi `#[test]`',
            'Tulis `#[test]` tepat di atas fungsinya',
          ],
          [
            'left `24200.000000000004`, right `24200.0`',
            '`f64` tidak bisa menyimpan banyak pecahan desimal dengan tepat',
            'Simpan uang sebagai integer, atau bandingkan selisihnya dengan batas kecil bila memang butuh pecahan',
          ],
        ],
      ),
      p(
        'Laporan test sengaja dibuat panjang supaya kamu tidak perlu menebak. Sebelum mengubah apa pun, temukan tiga hal di dalamnya, nama test, nomor baris, dan pasangan left dan right.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya membaca kata ok di ringkasan',
            'Tidak ada yang merah',
            'Bisa saja `running 0 tests`, artinya tidak ada yang diperiksa',
          ],
          [
            'Menguji satu angka saja',
            'Angka itu sudah benar',
            'Bug sering hanya muncul di batas seperti 0, 999, atau angka dengan nol di tengah',
          ],
          [
            'Memakai `assert!(a == b)` alih-alih `assert_eq!(a, b)`',
            'Hasilnya sama saja saat lolos',
            'Saat gagal, `assert!` tidak mencetak kedua nilai, jadi kamu tidak tahu apa yang didapat',
          ],
          [
            'Membuat test yang bergantung pada urutan',
            'Di file test-nya berurutan',
            'Test berjalan bersamaan dalam urutan yang tidak tetap',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga sering datang dari kebiasaan menulis `if`. Pakai `assert_eq!` setiap kali kamu membandingkan dua nilai, dan simpan `assert!` untuk kondisi yang memang berupa benar atau salah, seperti `is_empty` atau `starts_with`.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Semua test di sub-bab ini memeriksa nilai yang dikembalikan. Sub-bab 5.2 menguji dua hal yang sering dilupakan, `Result` yang berisi `Err` dan kode yang memang seharusnya panic.',
      ),

      references(
        {
          label: 'Writing Automated Tests',
          href: 'https://doc.rust-lang.org/stable/book/ch11-00-testing.html',
          source: 'The Rust Programming Language',
          note: 'Kenapa test ditulis, dan kutipan Dijkstra',
        },
        {
          label: 'How to Write Tests',
          href: 'https://doc.rust-lang.org/stable/book/ch11-01-writing-tests.html',
          source: 'The Rust Programming Language',
          note: 'Atribut test, membaca keluaran, assert, assert_eq, assert_ne, dan pesan sendiri',
        },
        {
          label: 'cargo test',
          href: 'https://doc.rust-lang.org/stable/cargo/commands/cargo-test.html',
          source: 'The Cargo Book',
          note: 'Referensi lengkap perintah cargo test',
        },
      ),
    ],
  ),
  written(
    'menguji-error-dan-panic',
    'Menguji Error dan Panic',
    17,
    'Menguji fungsi yang mengembalikan Result, baik saat Ok maupun saat Err, test yang mengembalikan Result supaya operator tanda tanya bisa dipakai, atribut should_panic untuk kode yang memang seharusnya panic, dan parameter expected yang memastikan panic-nya terjadi karena alasan yang benar.',
    [
      p(
        'Test di sub-bab 5.1 hanya memeriksa jalan yang mulus, angka masuk dan teks rupiah keluar. Di kasir sungguhan, sebagian besar bug justru tinggal di jalan yang lain. Ketikan huruf alih-alih angka, jumlah nol, atau pesanan 25 gelas yang melewati batas. Bab 2 mengajarkan dua cara menghadapi keadaan seperti itu, mengembalikan `Result` dan panic. Keduanya perlu diuji.',
      ),
      p(
        'Kodenya mudah dilupakan karena jarang dijalankan saat mencoba program dengan tangan. Siapa yang sengaja mengetik dua sebagai huruf setiap kali mengubah kasir? Test tidak pernah bosan melakukannya. Sub-bab ini menguji kedua cara itu dan membahas jebakan yang membuat test panic lolos untuk alasan yang salah.',
      ),

      terms(
        {
          term: 'jalur gagal (unhappy path)',
          meaning:
            'Semua keadaan saat masukan atau keadaan tidak sesuai harapan, misalnya teks yang bukan angka atau jumlah nol. Lawannya jalur mulus, saat semuanya benar. Test yang baik memeriksa keduanya.',
        },
        {
          term: '`is_err` dan `is_ok`',
          meaning:
            'Method milik `Result` yang menghasilkan `true` bila isinya `Err` atau `Ok`. Cocok dipakai di dalam `assert!` saat yang penting hanya jenisnya, bukan isi pesannya.',
        },
        {
          term: 'test yang mengembalikan `Result`',
          meaning:
            'Test dengan tipe hasil `Result<(), E>`. Ia lolos bila mengembalikan `Ok(())` dan gagal bila mengembalikan `Err`. Rust Book menyebut manfaatnya, operator tanda tanya bisa dipakai di dalam test.',
        },
        {
          term: '`#[should_panic]`',
          meaning:
            'Atribut yang dipasang bersama `#[test]` untuk membalik aturan. Test ini lolos bila kode di dalamnya panic, dan gagal bila tidak.',
        },
        {
          term: '`expected`',
          meaning:
            'Parameter tambahan untuk `#[should_panic]`, ditulis `#[should_panic(expected = "teks")]`. Test baru lolos bila pesan panic-nya memuat teks tersebut.',
        },
      ),

      h2('1. Menguji Result'),
      code(
        'text',
        `
        $ cargo new --lib kasir
            Creating library \`kasir\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kasir
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Fungsi `urai_jumlah` mengubah ketikan kasir menjadi jumlah gelas, dengan pola yang sama seperti fungsi `urai` di Bab 2. Hasilnya `Result`, `Ok` berisi angka atau `Err` berisi pesan. Karena `Result` bisa dibandingkan dengan `assert_eq!` seperti nilai lain, test-nya cukup menyebut `Result` yang diharapkan.',
      ),
      code(
        'rust',
        `
        pub fn urai_jumlah(teks: &str) -> Result<u32, String> {
            let jumlah: u32 = match teks.trim().parse() {
                Ok(angka) => angka,
                Err(_) => return Err(format!("{teks} bukan angka")),
            };
            if jumlah == 0 {
                return Err(String::from("jumlah minimal 1"));
            }
            Ok(jumlah)
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn angka_biasa() {
                assert_eq!(urai_jumlah("2"), Ok(2));
            }

            #[test]
            fn bukan_angka() {
                assert!(urai_jumlah("dua").is_err());
            }

            #[test]
            fn nol_ditolak() {
                assert_eq!(urai_jumlah("0"), Err(String::from("jumlah minimal 1")));
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.20s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 3 tests
        test tests::angka_biasa ... ok
        test tests::bukan_angka ... ok
        test tests::nol_ditolak ... ok

        test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tiga test ini memeriksa tiga jalan yang berbeda. `angka_biasa` memeriksa jalur mulus dengan membandingkan langsung ke `Ok(2)`. `nol_ditolak` membandingkan ke `Err` lengkap dengan pesannya, jadi bila pesan itu suatu hari diubah, test ini ikut gagal dan memaksamu memutuskan apakah perubahan itu disengaja. `bukan_angka` hanya peduli bahwa hasilnya `Err`, jadi ia memakai `is_err` di dalam `assert!`.',
      ),
      p(
        'Memilih di antara keduanya adalah soal apa yang memang dijanjikan fungsi. Bila pesan error dibaca kasir di layar, pesan itu bagian dari janji dan layak diuji utuh. Bila yang penting hanya bahwa ketikan ditolak, `is_err` cukup dan test tidak rusak saat kalimatnya dirapikan.',
      ),

      h2('2. Test yang mengembalikan Result'),
      p(
        'Kadang sebuah test perlu memanggil beberapa fungsi yang masing-masing mengembalikan `Result`, dan membuka setiap `Result` dengan `match` membuat test panjang. Rust Book menunjukkan jalan pintasnya. Bila test mengembalikan `Result<(), String>`, operator tanda tanya dari sub-bab 2.3 bisa dipakai di dalamnya.',
      ),
      code(
        'rust',
        `
        pub fn urai_jumlah(teks: &str) -> Result<u32, String> {
            let jumlah: u32 = match teks.trim().parse() {
                Ok(angka) => angka,
                Err(_) => return Err(format!("{teks} bukan angka")),
            };
            if jumlah == 0 {
                return Err(String::from("jumlah minimal 1"));
            }
            Ok(jumlah)
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn angka_biasa() {
                assert_eq!(urai_jumlah("2"), Ok(2));
            }

            #[test]
            fn bukan_angka() {
                assert!(urai_jumlah("dua").is_err());
            }

            #[test]
            fn nol_ditolak() {
                assert_eq!(urai_jumlah("0"), Err(String::from("jumlah minimal 1")));
            }

            #[test]
            fn spasi_dibuang() -> Result<(), String> {
                let jumlah = urai_jumlah(" 3 ")?;
                assert_eq!(jumlah, 3);
                Ok(())
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 4 tests
        test tests::angka_biasa ... ok
        test tests::bukan_angka ... ok
        test tests::nol_ditolak ... ok
        test tests::spasi_dibuang ... ok

        test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`spasi_dibuang` membuka hasil `urai_jumlah` dengan tanda tanya, memeriksa angkanya, lalu mengembalikan `Ok(())` sebagai tanda lolos. Sekarang lihat apa yang terjadi bila tanda tanya bertemu `Err`. Test berikut sengaja salah, ia mengira tiga yang ditulis dengan huruf akan diterima.',
      ),
      code(
        'rust',
        `
        pub fn urai_jumlah(teks: &str) -> Result<u32, String> {
            let jumlah: u32 = match teks.trim().parse() {
                Ok(angka) => angka,
                Err(_) => return Err(format!("{teks} bukan angka")),
            };
            if jumlah == 0 {
                return Err(String::from("jumlah minimal 1"));
            }
            Ok(jumlah)
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn angka_biasa() {
                assert_eq!(urai_jumlah("2"), Ok(2));
            }

            #[test]
            fn bukan_angka() {
                assert!(urai_jumlah("dua").is_err());
            }

            #[test]
            fn nol_ditolak() {
                assert_eq!(urai_jumlah("0"), Err(String::from("jumlah minimal 1")));
            }

            #[test]
            fn spasi_dibuang() -> Result<(), String> {
                let jumlah = urai_jumlah(" 3 ")?;
                assert_eq!(jumlah, 3);
                Ok(())
            }

            #[test]
            fn huruf_ditolak_tanpa_sengaja() -> Result<(), String> {
                let jumlah = urai_jumlah("tiga")?;
                assert_eq!(jumlah, 3);
                Ok(())
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 5 tests
        test tests::angka_biasa ... ok
        test tests::bukan_angka ... ok
        test tests::huruf_ditolak_tanpa_sengaja ... FAILED
        test tests::nol_ditolak ... ok
        test tests::spasi_dibuang ... ok

        failures:

        ---- tests::huruf_ditolak_tanpa_sengaja stdout ----
        Error: "tiga bukan angka"


        failures:
            tests::huruf_ditolak_tanpa_sengaja

        test result: FAILED. 4 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kali ini tidak ada baris panicked dan tidak ada left dan right. Tanda tanya mengembalikan `Err` dari test, dan laporan hanya mencetak `Error:` diikuti isinya, "tiga bukan angka". Pesan itu datang dari `urai_jumlah` sendiri, jadi pesan error yang jelas di kode juga membuat laporan test yang jelas.',
      ),
      p(
        'Rust Book memberi dua batasan untuk gaya ini. Pertama, untuk memastikan sebuah operasi menghasilkan `Err`, jangan pakai tanda tanya, karena tanda tanya justru membuat test gagal saat bertemu `Err`. Pakai `assert!(hasil.is_err())` seperti di bagian 1. Kedua, test yang mengembalikan `Result` tidak boleh diberi `#[should_panic]`, atribut yang dibahas berikutnya.',
      ),

      h2('3. Kode yang seharusnya panic'),
      p(
        'Sub-bab 2.5 menyebut panduan Rust Book bahwa panic tepat saat kontrak fungsi dilanggar. `Pesanan::baru` di bawah ini mengikuti panduan itu, karena jumlah gelas di luar 1 sampai 20 berarti ada bug di kode yang memanggilnya, bukan ketikan biasa. Bagaimana menguji bahwa panic itu benar-benar terjadi? Assertion tidak bisa, karena panic menghentikan test sebelum assertion apa pun dijalankan. Untuk itulah ada `#[should_panic]`.',
      ),
      code(
        'rust',
        `
        pub struct Pesanan {
            gelas: u32,
        }

        impl Pesanan {
            pub fn baru(gelas: u32) -> Pesanan {
                if gelas < 1 {
                    panic!("Jumlah gelas minimal 1, didapat {gelas}.");
                } else if gelas > 20 {
                    panic!("Jumlah gelas maksimal 20, didapat {gelas}.");
                }
                Pesanan { gelas }
            }

            pub fn gelas(&self) -> u32 {
                self.gelas
            }
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn dua_gelas() {
                assert_eq!(Pesanan::baru(2).gelas(), 2);
            }

            #[test]
            #[should_panic]
            fn nol_gelas() {
                Pesanan::baru(0);
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 2 tests
        test tests::dua_gelas ... ok
        test tests::nol_gelas - should panic ... ok

        test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Laporan menandai test itu dengan `should panic`, dan ok berarti panic memang terjadi. Pesan panic-nya tidak tercetak, karena keluaran test yang lolos disimpan dan tidak ditampilkan, sesuatu yang dibahas di sub-bab 5.3. Supaya yakin `#[should_panic]` bisa merah, tambahkan test yang keliru, lima gelas yang sebenarnya sah.',
      ),
      code(
        'rust',
        `
        pub struct Pesanan {
            gelas: u32,
        }

        impl Pesanan {
            pub fn baru(gelas: u32) -> Pesanan {
                if gelas < 1 {
                    panic!("Jumlah gelas minimal 1, didapat {gelas}.");
                } else if gelas > 20 {
                    panic!("Jumlah gelas maksimal 20, didapat {gelas}.");
                }
                Pesanan { gelas }
            }

            pub fn gelas(&self) -> u32 {
                self.gelas
            }
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn dua_gelas() {
                assert_eq!(Pesanan::baru(2).gelas(), 2);
            }

            #[test]
            #[should_panic]
            fn nol_gelas() {
                Pesanan::baru(0);
            }

            #[test]
            #[should_panic]
            fn lima_gelas() {
                Pesanan::baru(5);
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 3 tests
        test tests::dua_gelas ... ok
        test tests::lima_gelas - should panic ... FAILED
        test tests::nol_gelas - should panic ... ok

        failures:

        ---- tests::lima_gelas stdout ----
        note: test did not panic as expected at src/lib.rs:37:8

        failures:
            tests::lima_gelas

        test result: FAILED. 2 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya, test did not panic as expected, test tidak panic seperti yang diharapkan, lengkap dengan baris fungsi test-nya. Memastikan sebuah test bisa gagal adalah kebiasaan yang baik. Test yang tidak pernah bisa merah tidak memeriksa apa pun.',
      ),

      h2('Coba sendiri'),
      p(
        'Hapus test `lima_gelas`, lalu tambahkan dua test di batas atas. 21 gelas, satu lewat dari batas, harus panic dengan pesan maksimal 20. 20 gelas, batas atas yang masih sah, diperiksa dengan `assert_eq!` biasa. Tebak dulu hasilnya sebelum menjalankan.',
      ),
      code(
        'rust',
        `
        pub struct Pesanan {
            gelas: u32,
        }

        impl Pesanan {
            pub fn baru(gelas: u32) -> Pesanan {
                if gelas < 1 {
                    panic!("Jumlah gelas minimal 1, didapat {gelas}.");
                } else if gelas > 20 {
                    panic!("Jumlah gelas maksimal 20, didapat {gelas}.");
                }
                Pesanan { gelas }
            }

            pub fn gelas(&self) -> u32 {
                self.gelas
            }
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn dua_gelas() {
                assert_eq!(Pesanan::baru(2).gelas(), 2);
            }

            #[test]
            #[should_panic]
            fn nol_gelas() {
                Pesanan::baru(0);
            }

            #[test]
            #[should_panic(expected = "maksimal 20")]
            fn dua_puluh_satu_gelas() {
                Pesanan::baru(21);
            }

            #[test]
            fn dua_puluh_gelas() {
                assert_eq!(Pesanan::baru(20).gelas(), 20);
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 4 tests
        test tests::dua_gelas ... ok
        test tests::dua_puluh_gelas ... ok
        test tests::dua_puluh_satu_gelas - should panic ... ok
        test tests::nol_gelas - should panic ... ok

        test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Keempatnya lolos. 21 gelas lolos sebagai `should panic` dan 20 gelas lolos sebagai test biasa. Pasangan seperti ini, satu tepat di batas dan satu tepat di luar batas, adalah cara paling murah untuk menangkap kesalahan seperti `>` yang seharusnya `>=`. Atribut `expected` di sini sudah mendahului studi kasus di bawah.',
      ),

      h2('Rangkuman'),
      ul(
        '`Result` dibandingkan dengan `assert_eq!` seperti nilai lain. Bandingkan ke `Err` lengkap bila pesannya bagian dari janji fungsi, atau pakai `assert!(hasil.is_err())` bila yang penting hanya jenisnya.',
        'Test dengan tipe hasil `Result<(), String>` boleh memakai tanda tanya. Saat bertemu `Err`, laporan mencetak `Error:` diikuti isinya.',
        'Jangan pakai tanda tanya untuk memeriksa bahwa hasilnya `Err`. Tanda tanya justru membuat test gagal.',
        '`#[should_panic]` membuat test lolos hanya bila kodenya panic. Test yang tidak panic gagal dengan pesan test did not panic as expected.',
        '`#[should_panic]` tanpa `expected` lolos untuk panic apa pun. Tambahkan `expected` supaya alasannya juga diperiksa.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Beberapa minggu kemudian, Dimas menulis ulang `Pesanan::baru` dan tanpa sadar menukar dua pesan panic. Test untuk 25 gelas ditulis dengan `#[should_panic]` biasa.',
      ),
      code(
        'rust',
        `
        pub struct Pesanan {
            gelas: u32,
        }

        impl Pesanan {
            pub fn baru(gelas: u32) -> Pesanan {
                if gelas < 1 {
                    panic!("Jumlah gelas maksimal 20, didapat {gelas}.");
                } else if gelas > 20 {
                    panic!("Jumlah gelas minimal 1, didapat {gelas}.");
                }
                Pesanan { gelas }
            }

            pub fn gelas(&self) -> u32 {
                self.gelas
            }
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            #[should_panic]
            fn terlalu_banyak() {
                Pesanan::baru(25);
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 1 test
        test tests::terlalu_banyak - should panic ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Test lolos, karena kodenya memang panic. Tetapi panic-nya membawa pesan yang salah, jumlah gelas minimal 1, untuk pesanan 25 gelas. Kasir yang membaca pesan itu akan bingung, dan test tidak menyadarinya. Rust Book menyebut masalah ini dengan jelas, test `should_panic` tetap lolos walaupun kodenya panic karena alasan yang berbeda dari yang diharapkan.',
      ),
      p(
        'Parameter `expected` menutup celah itu. Test baru lolos bila pesan panic memuat teks yang ditulis. Pilih potongan yang khas untuk alasan itu, di sini maksimal 20.',
      ),
      code(
        'rust',
        `
        pub struct Pesanan {
            gelas: u32,
        }

        impl Pesanan {
            pub fn baru(gelas: u32) -> Pesanan {
                if gelas < 1 {
                    panic!("Jumlah gelas maksimal 20, didapat {gelas}.");
                } else if gelas > 20 {
                    panic!("Jumlah gelas minimal 1, didapat {gelas}.");
                }
                Pesanan { gelas }
            }

            pub fn gelas(&self) -> u32 {
                self.gelas
            }
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            #[should_panic(expected = "maksimal 20")]
            fn terlalu_banyak() {
                Pesanan::baru(25);
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 1 test
        test tests::terlalu_banyak - should panic ... FAILED

        failures:

        ---- tests::terlalu_banyak stdout ----

        thread 'tests::terlalu_banyak' (1391) panicked at src/lib.rs:10:13:
        Jumlah gelas minimal 1, didapat 25.
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        note: panic did not contain expected string
              panic message: "Jumlah gelas minimal 1, didapat 25."
         expected substring: "maksimal 20"

        failures:
            tests::terlalu_banyak

        test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini test gagal, dan laporannya menunjukkan kedua sisi, pesan panic yang sebenarnya di baris panic message dan teks yang dicari di baris expected substring. Kembalikan kedua pesan ke tempatnya.',
      ),
      code(
        'rust',
        `
        pub struct Pesanan {
            gelas: u32,
        }

        impl Pesanan {
            pub fn baru(gelas: u32) -> Pesanan {
                if gelas < 1 {
                    panic!("Jumlah gelas minimal 1, didapat {gelas}.");
                } else if gelas > 20 {
                    panic!("Jumlah gelas maksimal 20, didapat {gelas}.");
                }
                Pesanan { gelas }
            }

            pub fn gelas(&self) -> u32 {
                self.gelas
            }
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            #[should_panic(expected = "maksimal 20")]
            fn terlalu_banyak() {
                Pesanan::baru(25);
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 1 test
        test tests::terlalu_banyak - should panic ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hijau lagi, dan kali ini hijau yang bisa dipercaya. Kebiasaan ini sederhana, setiap `#[should_panic]` sebaiknya punya `expected`. Teksnya cukup potongan yang khas, tidak perlu seluruh kalimat, supaya test tidak rusak saat angka di dalam pesan berubah.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Error:` diikuti isi `Err`',
            'Tanda tanya di test yang mengembalikan `Result` bertemu `Err`',
            'Periksa masukan test, atau pakai `is_err` bila `Err` memang yang diharapkan',
          ],
          [
            '`note: test did not panic as expected`',
            'Test bertanda `#[should_panic]`, tetapi kodenya tidak panic',
            'Periksa apakah masukan test benar-benar melanggar aturan, atau aturan di kodenya hilang',
          ],
          [
            '`note: panic did not contain expected string`',
            'Kode panic, tetapi pesannya tidak memuat teks di `expected`',
            'Bandingkan baris panic message dan expected substring, lalu perbaiki pesannya atau kodenya',
          ],
        ],
      ),
      p(
        'Kegagalan ketiga sering terasa menjengkelkan karena kodenya memang panic. Justru itu gunanya. Ia menangkap kode yang menolak masukan dengan alasan yang salah, bug yang hampir tidak pernah tertangkap saat mencoba dengan tangan.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Hanya menguji jalur mulus',
            'Fungsinya bekerja saat dicoba',
            'Kode penolakan tidak pernah diperiksa, padahal di sanalah bug sering tinggal',
          ],
          [
            'Memakai tanda tanya untuk memeriksa `Err`',
            'Tanda tanya sudah biasa dipakai',
            'Test gagal tepat saat `Err` yang diharapkan muncul',
          ],
          [
            '`#[should_panic]` tanpa `expected`',
            'Test-nya lolos',
            'Panic karena alasan apa pun ikut meloloskan test',
          ],
          [
            'Tidak pernah melihat test sendiri merah',
            'Hijau terasa cukup',
            'Test yang tidak bisa gagal tidak memeriksa apa pun',
          ],
        ],
      ),
      p(
        'Kesalahan keempat bisa dicegah dengan satu kebiasaan. Saat menulis test baru, rusak sebentar kode yang diuji, misalnya ubah satu angka, lalu pastikan test-nya merah. Sub-bab 5.4 menjadikan kebiasaan ini bagian dari cara kerja, dengan menulis test sebelum kodenya.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Semua test sejauh ini tinggal di file yang sama dengan kodenya. Sub-bab 5.3 membahas test dari luar library di folder `tests`, dan cara memilih test mana yang dijalankan.',
      ),

      references(
        {
          label: 'How to Write Tests',
          href: 'https://doc.rust-lang.org/stable/book/ch11-01-writing-tests.html',
          source: 'The Rust Programming Language',
          note: 'should_panic, expected, dan test yang mengembalikan Result',
        },
        {
          label: 'Macro assert_eq',
          href: 'https://doc.rust-lang.org/stable/std/macro.assert_eq.html',
          source: 'Rust Standard Library',
          note: 'Macro assert_eq, syarat PartialEq dan Debug, dan pesan sendiri',
        },
      ),
    ],
  ),
  written(
    'unit-dan-integration-test',
    'Unit Test dan Integration Test',
    16,
    'Dua jenis test menurut Rust Book, unit test di samping kodenya yang boleh menguji fungsi privat dan integration test di folder tests yang memakai library seperti crate lain, lalu memilih test yang dijalankan dengan nama, --test, dan ignore, melihat println dari test yang lolos, serta file pembantu di folder tests.',
    [
      p(
        'Library kasir kini punya fungsi `rupiah` yang publik dan fungsi pembantu `tiga_digit` yang privat. Test di sub-bab 5.1 dan 5.2 tinggal di dalam file yang sama dengan kodenya. Test seperti itu tahu semua detail di dalam library, termasuk yang privat. Tetapi program kasir dan crate lain hanya bisa memakai bagian yang publik. Siapa yang memeriksa bahwa bagian publik itu bekerja bila dipakai dari luar?',
      ),
      p(
        'Rust Book membagi test menjadi dua jenis untuk menjawab pertanyaan itu, unit test dan integration test. Sub-bab ini membahas keduanya, lalu cara memilih test mana yang dijalankan, sesuatu yang mulai terasa perlu saat jumlah test sudah puluhan.',
      ),

      terms(
        {
          term: 'unit test',
          meaning:
            'Test kecil dan terfokus yang menguji satu module secara terpisah. Rust Book menyebut unit test ditulis di file yang sama dengan kodenya, di module `tests` bertanda `#[cfg(test)]`, dan boleh menguji bagian yang privat.',
        },
        {
          term: 'integration test',
          meaning:
            'Test yang berada sepenuhnya di luar library dan memakainya seperti kode lain memakainya, sehingga hanya bisa memanggil bagian yang publik. Tujuannya memeriksa bahwa bagian-bagian library bekerja benar saat dipakai bersama.',
        },
        {
          term: 'folder `tests`',
          meaning:
            'Folder di samping `src`, di akar project, tempat integration test. Cargo memperlakukan setiap file di dalamnya sebagai crate tersendiri dan meng-compile-nya saat `cargo test`.',
        },
        {
          term: 'filter nama test',
          meaning:
            'Teks yang ditulis sesudah `cargo test`, seperti `cargo test ribuan`. Hanya test yang namanya memuat teks itu yang dijalankan, dan sisanya dihitung sebagai filtered out.',
        },
        {
          term: '`#[ignore]`',
          meaning:
            'Atribut untuk test yang tidak dijalankan secara bawaan, misalnya karena lambat. Test seperti ini tetap tercatat di laporan sebagai ignored, dan bisa dijalankan khusus dengan opsi `--ignored`.',
        },
      ),

      h2('1. Unit test dan fungsi privat'),
      code(
        'text',
        `
        $ cargo new --lib kasir
            Creating library \`kasir\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kasir
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Versi `rupiah` di bawah ini memindahkan pekerjaan menambah nol di depan ke fungsi `tiga_digit`. Fungsi itu tanpa `pub`, jadi privat, urusan dalam library saja. Unit test-nya tetap bisa memanggilnya.',
      ),
      code(
        'rust',
        `
        pub fn rupiah(angka: u32) -> String {
            if angka < 1000 {
                return format!("Rp{angka}");
            }
            let mut kelompok = tiga_digit(angka % 1000);
            let mut sisa = angka / 1000;
            while sisa >= 1000 {
                kelompok = format!("{}.{kelompok}", tiga_digit(sisa % 1000));
                sisa /= 1000;
            }
            format!("Rp{sisa}.{kelompok}")
        }

        fn tiga_digit(angka: u32) -> String {
            format!("{angka:03}")
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn tiga_digit_menambah_nol() {
                assert_eq!(tiga_digit(5), "005");
            }

            #[test]
            fn ribuan() {
                assert_eq!(rupiah(22_000), "Rp22.000");
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 2 tests
        test tests::ribuan ... ok
        test tests::tiga_digit_menambah_nol ... ok

        test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Test `tiga_digit_menambah_nol` memanggil fungsi privat tanpa masalah. Alasannya adalah aturan privasi dari sub-bab 3.2. Module `tests` adalah anak dari module akar, dan module anak boleh memakai item privat milik leluhurnya. `use super::*;` membawa `tiga_digit` masuk, sama seperti `rupiah`.',
      ),
      p(
        'Rust Book mencatat bahwa ada perdebatan apakah fungsi privat sebaiknya diuji langsung, dan beberapa bahasa membuatnya sulit atau tidak mungkin. Rust membiarkanmu memilih. Menguji `tiga_digit` langsung berguna karena saat ia salah, test-nya menunjuk tepat ke sana, bukan hanya ke `rupiah` yang memakainya.',
      ),

      h2('2. Integration test di folder tests'),
      p(
        'Integration test ditulis di folder `tests`, di samping `src`. Buat file `tests/struk.rs` yang memeriksa total struk lewat bagian publik library.',
      ),
      code(
        'rust',
        `
        use kasir::rupiah;

        #[test]
        fn total_struk() {
            let total = 22_000 + 24_000;
            assert_eq!(rupiah(total), "Rp46.000");
        }

        #[test]
        fn total_jutaan() {
            assert_eq!(rupiah(1_562_000), "Rp1.562.000");
        }
        `,
        { filename: 'tests/struk.rs' },
      ),
      p(
        'Ada tiga perbedaan dari unit test. Tidak ada `#[cfg(test)]` dan tidak ada module `tests`, karena Cargo hanya meng-compile folder `tests` saat `cargo test`. Baris pertama menulis `use kasir::rupiah;`, karena Rust Book menjelaskan bahwa setiap file di folder `tests` adalah crate tersendiri, sehingga library harus dipanggil lewat namanya, seperti program di sub-bab 3.1. Dan test di sini hanya bisa memakai yang publik.',
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 2 tests
        test tests::ribuan ... ok
        test tests::tiga_digit_menambah_nol ... ok

        test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

             Running tests/struk.rs (target/debug/build/kasir/55ee65e94a54de0f/out/struk-55ee65e94a54de0f)

        running 2 tests
        test total_jutaan ... ok
        test total_struk ... ok

        test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Keluarannya kini punya tiga bagian Running, satu untuk setiap program test. Pertama unit test dari `src/lib.rs`, lalu integration test dari `tests/struk.rs`, lalu Doc-tests. Nama test di bagian kedua tidak diawali `tests::`, karena fungsinya ditulis langsung di akar crate `struk`, bukan di dalam module. Bila satu bagian gagal, Cargo tidak menjalankan bagian sesudahnya, jadi perbaiki unit test lebih dulu.',
      ),
      p(
        'Rust Book menambahkan satu catatan untuk binary crate. Integration test hanya bisa memakai library crate, karena hanya library yang membuka fungsi untuk crate lain. Project yang hanya punya `src/main.rs` tidak bisa diuji dari folder `tests`. Inilah alasan lain untuk pola Bab 3, logika di `src/lib.rs` dan `main.rs` yang tipis, karena logika di library bisa diuji dari luar.',
      ),

      h2('3. Memilih test yang dijalankan'),
      p(
        'Saat sedang memperbaiki satu fungsi, menjalankan semua test setiap kali membuang waktu. Tulis sebagian nama test sesudah `cargo test`, dan hanya test yang namanya memuat teks itu yang dijalankan.',
      ),
      code(
        'text',
        `
        $ cargo test ribuan
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 1 test
        test tests::ribuan ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 1 filtered out; finished in 0.00s

             Running tests/struk.rs (target/debug/build/kasir/55ee65e94a54de0f/out/struk-55ee65e94a54de0f)

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 2 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hanya `tests::ribuan` yang dijalankan, dan ringkasannya mencatat 1 filtered out, satu test dilewati karena namanya tidak cocok. Di bagian integration test, kedua test dilewati. Filternya mencari potongan teks di nama lengkap, jadi satu kata bisa memilih beberapa test sekaligus, misalnya `cargo test total` memilih `total_struk` dan `total_jutaan`.',
      ),
      p(
        'Untuk menjalankan satu file integration test saja, pakai `--test` diikuti nama file-nya tanpa `.rs`.',
      ),
      code(
        'text',
        `
        $ cargo test --test struk
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running tests/struk.rs (target/debug/build/kasir/55ee65e94a54de0f/out/struk-55ee65e94a54de0f)

        running 2 tests
        test total_jutaan ... ok
        test total_struk ... ok

        test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),

      h2('4. Test yang dilewati dan println di dalam test'),
      p(
        'Bayangkan test `ribuan` lambat, misalnya karena mencoba jutaan angka. Beri `#[ignore]` supaya tidak ikut di setiap `cargo test`. Test itu juga diberi `println!` untuk melihat apa yang terjadi pada keluarannya.',
      ),
      code(
        'rust',
        `
        pub fn rupiah(angka: u32) -> String {
            if angka < 1000 {
                return format!("Rp{angka}");
            }
            let mut kelompok = tiga_digit(angka % 1000);
            let mut sisa = angka / 1000;
            while sisa >= 1000 {
                kelompok = format!("{}.{kelompok}", tiga_digit(sisa % 1000));
                sisa /= 1000;
            }
            format!("Rp{sisa}.{kelompok}")
        }

        fn tiga_digit(angka: u32) -> String {
            format!("{angka:03}")
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn tiga_digit_menambah_nol() {
                assert_eq!(tiga_digit(5), "005");
            }

            #[test]
            #[ignore]
            fn ribuan() {
                println!("menguji 22000");
                assert_eq!(rupiah(22_000), "Rp22.000");
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'text',
        `
        $ cargo test --lib
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 2 tests
        test tests::ribuan ... ignored
        test tests::tiga_digit_menambah_nol ... ok

        test result: ok. 1 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 0.00s
        $ cargo test --lib -- --ignored
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 1 test
        test tests::ribuan ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 1 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Opsi `--lib` membatasi `cargo test` ke unit test di library, supaya keluarannya pendek. Pada perintah pertama, `ribuan` dilaporkan ignored dan tidak dijalankan. Pada perintah kedua, `--ignored` justru hanya menjalankan test yang di-ignore. Perhatikan dua tanda minus di tengah. Rust Book menjelaskan bahwa opsi sebelum tanda itu untuk `cargo test`, dan opsi sesudahnya untuk program test yang dibuat Cargo.',
      ),
      p(
        'Satu hal lagi terlihat di perintah kedua. Test `ribuan` lolos, tetapi menguji 22000 dari `println!` tidak muncul. Rust Book menjelaskan bahwa keluaran test yang lolos disimpan dan tidak ditampilkan, supaya laporan mudah dibaca. Keluaran test yang gagal ditampilkan di bagian stdout-nya, seperti di sub-bab 5.1. Untuk melihatnya juga dari test yang lolos, pakai `--show-output`.',
      ),
      code(
        'text',
        `
        $ cargo test --lib -- --include-ignored --show-output
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.00s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 2 tests
        test tests::ribuan ... ok
        test tests::tiga_digit_menambah_nol ... ok

        successes:

        ---- tests::ribuan stdout ----
        menguji 22000


        successes:
            tests::ribuan
            tests::tiga_digit_menambah_nol

        test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`--include-ignored` menjalankan semua test, termasuk yang di-ignore, dan `--show-output` menambahkan bagian successes yang memuat keluaran setiap test yang lolos. Kini menguji 22000 terlihat di bawah `---- tests::ribuan stdout ----`.',
      ),
      table(
        ['Perintah', 'Yang dijalankan'],
        [
          ['`cargo test`', 'Semua test kecuali yang `#[ignore]`'],
          ['`cargo test ribuan`', 'Test yang namanya memuat ribuan'],
          ['`cargo test --lib`', 'Unit test di library saja'],
          ['`cargo test --test struk`', 'Integration test di `tests/struk.rs` saja'],
          ['`cargo test -- --ignored`', 'Hanya test yang `#[ignore]`'],
          ['`cargo test -- --include-ignored`', 'Semua test, termasuk yang `#[ignore]`'],
          ['`cargo test -- --show-output`', 'Seperti biasa, ditambah keluaran test yang lolos'],
          ['`cargo test -- --test-threads=1`', 'Satu test pada satu waktu, tidak bersamaan'],
        ],
      ),
      p(
        'Baris terakhir disebut Rust Book untuk test yang tidak boleh berjalan bersamaan, misalnya dua test yang menulis ke file yang sama. Lebih baik lagi, tulis test yang tidak saling berbagi apa pun, sehingga opsi itu tidak pernah dibutuhkan.',
      ),

      h2('Coba sendiri'),
      p(
        'Integration test hanya melihat bagian publik. Buktikan dengan memanggil `tiga_digit` dari `tests/struk.rs`.',
      ),
      code(
        'rust',
        `
        #[test]
        fn tiga_digit_dari_luar() {
            assert_eq!(kasir::tiga_digit(5), "005");
        }
        `,
        { filename: 'tests/struk.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        error[E0603]: function \`tiga_digit\` is private
          --> tests/struk.rs:3:23
           |
         3 |     assert_eq!(kasir::tiga_digit(5), "005");
           |                       ^^^^^^^^^^ private function
           |
        note: the function \`tiga_digit\` is defined here
          --> src/lib.rs:14:1
           |
        14 | fn tiga_digit(angka: u32) -> String {
           | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

        For more information about this error, try \`rustc --explain E0603\`.
        error: could not compile \`kasir\` (test "struk") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya `E0603` dari sub-bab 3.2, fungsi `tiga_digit` privat, dan baris `note` menunjuk definisinya di `src/lib.rs`. Unit test di bagian 1 boleh memanggilnya, integration test tidak. Jangan menambahkan `pub` hanya supaya bisa diuji dari luar. Uji dari luar lewat `rupiah`, dan biarkan unit test yang memeriksa `tiga_digit`.',
      ),

      h2('Rangkuman'),
      ul(
        'Unit test tinggal di module `#[cfg(test)]` di file yang sama dengan kodenya dan boleh menguji fungsi privat, karena module anak melihat item leluhurnya.',
        'Integration test tinggal di folder `tests`. Setiap file adalah crate tersendiri yang memanggil library lewat namanya dan hanya melihat yang publik.',
        'Integration test hanya bisa menguji library crate. Logika di `src/lib.rs` dan `main.rs` yang tipis membuat program bisa diuji dari luar.',
        '`cargo test nama` memfilter test berdasarkan potongan nama, `--lib` dan `--test` memilih program test, dan `#[ignore]` melewatkan test sampai diminta dengan `--ignored`.',
        'Keluaran test yang lolos disembunyikan. `-- --show-output` menampilkannya, dan opsi sesudah dua tanda minus ditujukan ke program test, bukan ke Cargo.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Integration test kasir bertambah, dan beberapa file membutuhkan data struk contoh yang sama. Dimas memindahkan data itu ke file pembantu `tests/bantu.rs` dan memakainya dari `tests/struk.rs` lewat `mod bantu;`, seperti module di file pada sub-bab 3.4. Library dikembalikan ke versi tanpa `#[ignore]`.',
      ),
      code(
        'rust',
        `
        pub fn rupiah(angka: u32) -> String {
            if angka < 1000 {
                return format!("Rp{angka}");
            }
            let mut kelompok = tiga_digit(angka % 1000);
            let mut sisa = angka / 1000;
            while sisa >= 1000 {
                kelompok = format!("{}.{kelompok}", tiga_digit(sisa % 1000));
                sisa /= 1000;
            }
            format!("Rp{sisa}.{kelompok}")
        }

        fn tiga_digit(angka: u32) -> String {
            format!("{angka:03}")
        }

        #[cfg(test)]
        mod tests {
            use super::*;

            #[test]
            fn tiga_digit_menambah_nol() {
                assert_eq!(tiga_digit(5), "005");
            }

            #[test]
            fn ribuan() {
                assert_eq!(rupiah(22_000), "Rp22.000");
            }
        }
        `,
        { filename: 'src/lib.rs' },
      ),
      code(
        'rust',
        `
        pub fn struk_contoh() -> u32 {
            22_000 + 24_000
        }
        `,
        { filename: 'tests/bantu.rs' },
      ),
      code(
        'rust',
        `
        mod bantu;

        #[test]
        fn total_struk() {
            assert_eq!(kasir::rupiah(bantu::struk_contoh()), "Rp46.000");
        }
        `,
        { filename: 'tests/struk.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 2 tests
        test tests::ribuan ... ok
        test tests::tiga_digit_menambah_nol ... ok

        test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

             Running tests/bantu.rs (target/debug/build/kasir/c2b7348ff35c721d/out/bantu-c2b7348ff35c721d)

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

             Running tests/struk.rs (target/debug/build/kasir/55ee65e94a54de0f/out/struk-55ee65e94a54de0f)

        running 1 test
        test total_struk ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Semua lolos, tetapi muncul bagian Running yang aneh, `tests/bantu.rs` dengan `running 0 tests`. Karena setiap file di folder `tests` adalah crate tersendiri, Cargo juga meng-compile `bantu.rs` sebagai program test, walaupun isinya bukan test. Rust Book menyebut masalah yang sama dengan file `common.rs`. Tidak ada yang rusak, tetapi laporan berisi bagian kosong yang membingungkan, dan setiap file pembantu baru menambah satu lagi.',
      ),
      p(
        'Rust Book menyebut jalan keluarnya, pindahkan file pembantu ke folder sendiri dengan nama `mod.rs`. Ini cara penamaan module yang lebih lama dan masih dipahami Rust. Cargo tidak menganggap file di dalam subfolder `tests` sebagai crate test.',
      ),
      code(
        'text',
        `
        $ mkdir tests/bantu
        $ mv tests/bantu.rs tests/bantu/mod.rs
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 2 tests
        test tests::ribuan ... ok
        test tests::tiga_digit_menambah_nol ... ok

        test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

             Running tests/struk.rs (target/debug/build/kasir/55ee65e94a54de0f/out/struk-55ee65e94a54de0f)

        running 1 test
        test total_struk ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Bagian `tests/bantu.rs` hilang dari laporan, dan `mod bantu;` di `struk.rs` tetap menemukan file-nya di `tests/bantu/mod.rs`. Di project sungguhan, folder seperti ini biasanya bernama `common` dan berisi data contoh atau fungsi penyiapan yang dipakai banyak file integration test.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`function` `tiga_digit` `is private` dari `tests/struk.rs`',
            'Integration test memanggil fungsi privat',
            'Uji lewat fungsi publik, dan uji fungsi privat dengan unit test',
          ],
          [
            '`Running tests/bantu.rs` dengan `running 0 tests`',
            'File pembantu di folder `tests` dianggap crate test',
            'Pindahkan ke `tests/bantu/mod.rs`',
          ],
          [
            '`0 passed` dengan beberapa filtered out',
            'Filter nama tidak cocok dengan test mana pun',
            'Periksa ejaan, filternya mencari potongan teks di nama lengkap test',
          ],
          [
            '`println!` di test tidak muncul',
            'Keluaran test yang lolos disembunyikan',
            '`cargo test -- --show-output`',
          ],
        ],
      ),
      p(
        'Untuk dua yang terakhir, laporannya tidak salah, ia hanya melakukan persis yang diminta. Saat hasil `cargo test` terasa aneh, baca lagi perintah yang kamu ketik, terutama teks sesudah `cargo test` dan opsi sesudah dua tanda minus.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membuat fungsi `pub` supaya bisa diuji dari folder `tests`',
            'Test-nya jadi ter-compile',
            'Detail dalam menjadi janji publik yang sulit diubah. Pakai unit test',
          ],
          [
            'Menaruh semua logika di `main.rs`',
            'Programnya hanya satu',
            'Folder `tests` tidak bisa memakainya. Pindahkan ke `lib.rs`',
          ],
          [
            'Menulis opsi program test tanpa dua tanda minus, seperti `cargo test --show-output`',
            'Opsinya ditujukan ke test',
            'Cargo menolak opsi yang tidak ia kenal. Opsi untuk program test ditulis sesudah dua tanda minus',
          ],
          [
            'Melupakan test yang di-ignore selamanya',
            'Laporannya tetap ok',
            'Test itu tidak pernah dijalankan. Jalankan `--ignored` secara berkala',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling sering terjadi, karena error privasi hilang seketika dengan satu kata. Ingat pelajaran sub-bab 3.2, semakin sedikit yang publik, semakin bebas kamu mengubah isi library tanpa merusak program yang memakainya.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Selama ini test ditulis sesudah kodenya. Sub-bab 5.4 membalik urutannya, test ditulis lebih dulu, lalu kode secukupnya untuk membuatnya lolos.',
      ),

      references(
        {
          label: 'Test Organization',
          href: 'https://doc.rust-lang.org/stable/book/ch11-03-test-organization.html',
          source: 'The Rust Programming Language',
          note: 'Unit test, fungsi privat, folder tests, file pembantu, dan binary crate',
        },
        {
          label: 'Controlling How Tests Are Run',
          href: 'https://doc.rust-lang.org/stable/book/ch11-02-running-tests.html',
          source: 'The Rust Programming Language',
          note: 'Test bersamaan, keluaran yang disembunyikan, filter nama, dan ignore',
        },
        {
          label: 'Tests',
          href: 'https://doc.rust-lang.org/stable/cargo/guide/tests.html',
          source: 'The Cargo Book',
          note: 'Tempat Cargo mencari unit test dan integration test',
        },
      ),
    ],
  ),
  written(
    'test-first',
    'Test-First Kecil',
    19,
    'Menulis test sebelum kodenya dengan siklus merah, hijau, refactor dari Rust Book, lewat fungsi kembalian yang memecah uang kembalian menjadi lembaran, mulai dari test pertama yang gagal, kode secukupnya, test jalur gagal, sampai refactor dengan let else yang dijaga test, lalu laporan bug yang direproduksi dengan test sebelum diperbaiki.',
    [
      p(
        'Bu Rina ingin layar kasir menyebut lembaran kembalian, bukan hanya angkanya. Pelanggan membayar 20.000 untuk kopi susu 18.000, dan layar menulis satu lembar 2.000. Kedengarannya sederhana, sampai kamu memikirkan semua kemungkinannya. Bagaimana bila uangnya kurang? Bagaimana bila kembaliannya 50 rupiah, yang tidak ada pecahannya? Bagaimana bila pelanggan membayar pas?',
      ),
      p(
        'Di sub-bab sebelumnya test ditulis sesudah kodenya. Kali ini urutannya dibalik. Rust Book menulis bagian pencarian di proyek `minigrep` dengan cara ini, yang disebut test-driven development, dan menjelaskan langkahnya. Tulis test yang gagal dan pastikan ia gagal karena alasan yang kamu duga. Tulis atau ubah kode secukupnya agar test itu lolos. Rapikan kodenya sambil memastikan test tetap lolos. Ulangi dari langkah pertama. Sub-bab ini mempraktikkan siklus itu langkah demi langkah.',
      ),

      terms(
        {
          term: 'test-first',
          meaning:
            'Kebiasaan menulis test sebelum kode yang diujinya. Test menjadi daftar perilaku yang diinginkan, ditulis satu per satu, dan kode tumbuh hanya sebanyak yang diminta test.',
        },
        {
          term: 'test-driven development (TDD)',
          meaning:
            'Nama cara kerja test-first yang dipakai Rust Book di bab 12. Rust Book menyebutnya hanya salah satu dari banyak cara menulis program, yang bisa membantu menentukan bentuk kode dan menjaga cakupan test tetap tinggi sepanjang pengerjaan.',
        },
        {
          term: 'merah, hijau, refactor',
          meaning:
            'Sebutan populer untuk tiga langkah siklus itu. Merah berarti test baru gagal, hijau berarti test lolos dengan kode secukupnya, dan refactor berarti merapikan kode tanpa mengubah perilakunya, dengan test sebagai penjaga.',
        },
        {
          term: 'refactor',
          meaning:
            'Mengubah susunan kode supaya lebih mudah dibaca atau diubah, tanpa mengubah apa yang dilakukannya. Test yang tetap hijau sesudahnya adalah bukti bahwa perilakunya memang tidak berubah.',
        },
        {
          term: 'regression test',
          meaning:
            'Test yang ditulis untuk bug yang pernah terjadi, lalu disimpan selamanya, supaya bug yang sama tidak bisa kembali diam-diam saat kode diubah di kemudian hari.',
        },
      ),

      h2('1. Menyiapkan project'),
      code(
        'text',
        `
        $ cargo new --lib kasir
            Creating library \`kasir\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kasir
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Supaya setiap langkah hanya mengubah satu file, test dipisah ke `src/tests.rs`, memakai cara memecah module ke file dari sub-bab 3.4. `src/lib.rs` cukup menulis `mod tests;` di bawah `#[cfg(test)]`, dan isi `src/tests.rs` sama persis dengan isi module `tests` yang biasa, hanya tanpa baris `mod tests {` dan kurung kurawal penutupnya.',
      ),

      h2('2. Merah pertama'),
      p(
        'Langkah pertama adalah test, untuk kasus paling sederhana yang terpikir. Fungsinya dibuat sekadar ada, supaya test bisa di-compile. Isinya sengaja kosong, mengembalikan `Ok` berisi vector tanpa lembaran.',
      ),
      code(
        'rust',
        `
        pub fn kembalian(total: u32, bayar: u32) -> Result<Vec<u32>, String> {
            Ok(Vec::new())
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
        fn satu_lembar() {
            assert_eq!(kembalian(18_000, 20_000), Ok(vec![2_000]));
        }
        `,
        { filename: 'src/tests.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
        warning: unused variable: \`total\`
         --> src/lib.rs:1:18
          |
        1 | pub fn kembalian(total: u32, bayar: u32) -> Result<Vec<u32>, String> {
          |                  ^^^^^ help: if this is intentional, prefix it with an underscore: \`_total\`
          |
          = note: \`#[warn(unused_variables)]\` (part of \`#[warn(unused)]\`) on by default

        warning: unused variable: \`bayar\`
         --> src/lib.rs:1:30
          |
        1 | pub fn kembalian(total: u32, bayar: u32) -> Result<Vec<u32>, String> {
          |                              ^^^^^ help: if this is intentional, prefix it with an underscore: \`_bayar\`

        warning: \`kasir\` (lib) generated 2 warnings (run \`cargo fix --lib -p kasir\` to apply 2 suggestions)
        warning: \`kasir\` (lib test) generated 2 warnings (2 duplicates)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 1 test
        test tests::satu_lembar ... FAILED

        failures:

        ---- tests::satu_lembar stdout ----

        thread 'tests::satu_lembar' (1973) panicked at src/tests.rs:5:5:
        assertion \`left == right\` failed
          left: Ok([])
         right: Ok([2000])
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace


        failures:
            tests::satu_lembar

        test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua warning datang lebih dulu, parameter `total` dan `bayar` tidak dipakai. Wajar, fungsinya memang belum melakukan apa pun. Lalu test gagal, dan ini kegagalan yang kita inginkan. Left berisi `Ok([])`, right berisi `Ok([2000])`. Rust Book menekankan bagian ini, pastikan test gagal karena alasan yang kamu duga. Test ini gagal karena fungsinya belum menghitung, bukan karena salah ketik atau test yang keliru. Merah yang dipahami adalah titik awal yang baik.',
      ),

      h2('3. Hijau dengan kode secukupnya'),
      p(
        'Dimas menulis ide pertamanya. Hitung sisa uang, lalu periksa setiap pecahan dari yang terbesar. Bila sisa masih cukup, ambil lembaran itu. Daftar pecahan disimpan sebagai konstanta, seperti harga menu di sub-bab 2.5 Rust Dasar.',
      ),
      code(
        'rust',
        `
        const PECAHAN: [u32; 10] = [
            100_000, 50_000, 20_000, 10_000, 5_000, 2_000, 1_000, 500, 200, 100,
        ];

        pub fn kembalian(total: u32, bayar: u32) -> Result<Vec<u32>, String> {
            let mut sisa = bayar - total;
            let mut lembaran = Vec::new();
            for lembar in PECAHAN {
                if sisa >= lembar {
                    lembaran.push(lembar);
                    sisa -= lembar;
                }
            }
            Ok(lembaran)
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
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 1 test
        test tests::satu_lembar ... ok

        test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hijau, dan kedua warning hilang karena parameternya kini dipakai. Tambahkan test kedua untuk kembalian yang butuh beberapa pecahan, 100.000 untuk total 62.000.',
      ),
      code(
        'rust',
        `
        use super::*;

        #[test]
        fn satu_lembar() {
            assert_eq!(kembalian(18_000, 20_000), Ok(vec![2_000]));
        }

        #[test]
        fn beberapa_pecahan() {
            assert_eq!(
                kembalian(62_000, 100_000),
                Ok(vec![20_000, 10_000, 5_000, 2_000, 1_000])
            );
        }
        `,
        { filename: 'src/tests.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 2 tests
        test tests::beberapa_pecahan ... ok
        test tests::satu_lembar ... ok

        test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Test kedua langsung lolos tanpa mengubah kode. Ini terjadi dalam test-first dan bukan kesalahan. Test itu tetap berguna sebagai catatan perilaku yang diinginkan. Tetapi perhatikan juga, test yang lolos sejak awal belum pernah terbukti bisa merah, dan sub-bab 5.2 sudah mengingatkan bahayanya. Ingat ini, karena studi kasus nanti kembali ke sini.',
      ),

      h2('4. Merah dari jalur gagal'),
      p(
        'Uang yang kurang adalah jalur gagal yang paling jelas. Kasir harus memberi tahu kekurangannya, misalnya uang kurang 2000. Tulis test-nya lebih dulu.',
      ),
      code(
        'rust',
        `
        use super::*;

        #[test]
        fn satu_lembar() {
            assert_eq!(kembalian(18_000, 20_000), Ok(vec![2_000]));
        }

        #[test]
        fn beberapa_pecahan() {
            assert_eq!(
                kembalian(62_000, 100_000),
                Ok(vec![20_000, 10_000, 5_000, 2_000, 1_000])
            );
        }

        #[test]
        fn uang_kurang() {
            assert_eq!(
                kembalian(22_000, 20_000),
                Err(String::from("uang kurang 2000"))
            );
        }
        `,
        { filename: 'src/tests.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 3 tests
        test tests::beberapa_pecahan ... ok
        test tests::satu_lembar ... ok
        test tests::uang_kurang ... FAILED

        failures:

        ---- tests::uang_kurang stdout ----

        thread 'tests::uang_kurang' (2180) panicked at src/lib.rs:6:20:
        attempt to subtract with overflow
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace


        failures:
            tests::uang_kurang

        test result: FAILED. 2 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Merah, tetapi bukan karena assertion. Test panic di dalam `kembalian`, baris `bayar - total`, dengan pesan attempt to subtract with overflow. 20.000 dikurangi 22.000 hasilnya negatif, dan `u32` tidak bisa menyimpan angka negatif, overflow yang dibahas di sub-bab 2.2 Rust Dasar. Test ini menemukan sesuatu yang lebih buruk dari pesan yang kurang. Tanpanya, kasir akan panic di depan pelanggan. Tambahkan pemeriksaan sebelum pengurangan.',
      ),
      code(
        'rust',
        `
        const PECAHAN: [u32; 10] = [
            100_000, 50_000, 20_000, 10_000, 5_000, 2_000, 1_000, 500, 200, 100,
        ];

        pub fn kembalian(total: u32, bayar: u32) -> Result<Vec<u32>, String> {
            if bayar < total {
                return Err(format!("uang kurang {}", total - bayar));
            }
            let mut sisa = bayar - total;
            let mut lembaran = Vec::new();
            for lembar in PECAHAN {
                if sisa >= lembar {
                    lembaran.push(lembar);
                    sisa -= lembar;
                }
            }
            Ok(lembaran)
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
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 3 tests
        test tests::beberapa_pecahan ... ok
        test tests::satu_lembar ... ok
        test tests::uang_kurang ... ok

        test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hijau. Berikutnya kembalian yang tidak bisa dipecah. Untuk total 18.250 dan bayar 20.000, kembaliannya 1.750. Sesudah 1.000, 500, dan 200, masih tersisa 50, dan tidak ada pecahan 50. Kasir harus menolak, bukan diam-diam membulatkan.',
      ),
      code(
        'rust',
        `
        use super::*;

        #[test]
        fn satu_lembar() {
            assert_eq!(kembalian(18_000, 20_000), Ok(vec![2_000]));
        }

        #[test]
        fn beberapa_pecahan() {
            assert_eq!(
                kembalian(62_000, 100_000),
                Ok(vec![20_000, 10_000, 5_000, 2_000, 1_000])
            );
        }

        #[test]
        fn uang_kurang() {
            assert_eq!(
                kembalian(22_000, 20_000),
                Err(String::from("uang kurang 2000"))
            );
        }

        #[test]
        fn sisa_tidak_bisa_dipecah() {
            assert_eq!(
                kembalian(18_250, 20_000),
                Err(String::from("kembalian 50 tidak bisa dipecah"))
            );
        }
        `,
        { filename: 'src/tests.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 4 tests
        test tests::beberapa_pecahan ... ok
        test tests::satu_lembar ... ok
        test tests::uang_kurang ... ok
        test tests::sisa_tidak_bisa_dipecah ... FAILED

        failures:

        ---- tests::sisa_tidak_bisa_dipecah stdout ----

        thread 'tests::sisa_tidak_bisa_dipecah' (2340) panicked at src/tests.rs:26:5:
        assertion \`left == right\` failed
          left: Ok([1000, 500, 200])
         right: Err("kembalian 50 tidak bisa dipecah")
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace


        failures:
            tests::sisa_tidak_bisa_dipecah

        test result: FAILED. 3 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kali ini merah dari assertion. Left berisi `Ok([1000, 500, 200])`, artinya fungsinya mengembalikan lembaran yang kurang 50 rupiah dan menganggapnya beres. Inilah bug yang paling berbahaya, karena tidak ada panic dan tidak ada error, hanya angka yang salah. Perbaikannya, periksa sisa sesudah semua pecahan dicoba.',
      ),
      code(
        'rust',
        `
        const PECAHAN: [u32; 10] = [
            100_000, 50_000, 20_000, 10_000, 5_000, 2_000, 1_000, 500, 200, 100,
        ];

        pub fn kembalian(total: u32, bayar: u32) -> Result<Vec<u32>, String> {
            if bayar < total {
                return Err(format!("uang kurang {}", total - bayar));
            }
            let mut sisa = bayar - total;
            let mut lembaran = Vec::new();
            for lembar in PECAHAN {
                if sisa >= lembar {
                    lembaran.push(lembar);
                    sisa -= lembar;
                }
            }
            if sisa > 0 {
                return Err(format!("kembalian {sisa} tidak bisa dipecah"));
            }
            Ok(lembaran)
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
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 4 tests
        test tests::beberapa_pecahan ... ok
        test tests::satu_lembar ... ok
        test tests::sisa_tidak_bisa_dipecah ... ok
        test tests::uang_kurang ... ok

        test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),

      h2('5. Refactor dengan test sebagai penjaga'),
      p(
        'Semua hijau, saatnya merapikan. Pemeriksaan `bayar < total` lalu pengurangan `bayar - total` menuliskan hal yang sama dua kali. Dokumentasi `u32` punya method `checked_sub`, yang mengurangi dan mengembalikan `None` bila hasilnya akan overflow. Bersama `let else` dari sub-bab 5.5 Rust Dasar, pemeriksaan dan pengurangan menjadi satu langkah.',
      ),
      code(
        'rust',
        `
        const PECAHAN: [u32; 10] = [
            100_000, 50_000, 20_000, 10_000, 5_000, 2_000, 1_000, 500, 200, 100,
        ];

        pub fn kembalian(total: u32, bayar: u32) -> Result<Vec<u32>, String> {
            let Some(mut sisa) = bayar.checked_sub(total) else {
                return Err(format!("uang kurang {}", total - bayar));
            };
            let mut lembaran = Vec::new();
            for lembar in PECAHAN {
                if sisa >= lembar {
                    lembaran.push(lembar);
                    sisa -= lembar;
                }
            }
            if sisa > 0 {
                return Err(format!("kembalian {sisa} tidak bisa dipecah"));
            }
            Ok(lembaran)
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
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 4 tests
        test tests::beberapa_pecahan ... ok
        test tests::satu_lembar ... ok
        test tests::sisa_tidak_bisa_dipecah ... ok
        test tests::uang_kurang ... ok

        test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Keempat test lolos, jadi perilakunya tidak berubah. Inilah yang membuat refactor terasa aman. Tanpa test, setiap perapian adalah taruhan. Dengan test, kamu tahu dalam hitungan detik apakah ada yang rusak. `else` di sini hanya dijalankan bila bayar lebih kecil dari total, sehingga `total - bayar` di dalamnya tidak pernah overflow.',
      ),

      h2('Coba sendiri'),
      p(
        'Satu kemungkinan dari pembuka belum diuji, pelanggan membayar pas. Tulis test-nya. Apa yang seharusnya dikembalikan?',
      ),
      code(
        'rust',
        `
        use super::*;

        #[test]
        fn satu_lembar() {
            assert_eq!(kembalian(18_000, 20_000), Ok(vec![2_000]));
        }

        #[test]
        fn beberapa_pecahan() {
            assert_eq!(
                kembalian(62_000, 100_000),
                Ok(vec![20_000, 10_000, 5_000, 2_000, 1_000])
            );
        }

        #[test]
        fn uang_kurang() {
            assert_eq!(
                kembalian(22_000, 20_000),
                Err(String::from("uang kurang 2000"))
            );
        }

        #[test]
        fn sisa_tidak_bisa_dipecah() {
            assert_eq!(
                kembalian(18_250, 20_000),
                Err(String::from("kembalian 50 tidak bisa dipecah"))
            );
        }

        #[test]
        fn bayar_pas() {
            assert_eq!(kembalian(20_000, 20_000), Ok(vec![]));
        }
        `,
        { filename: 'src/tests.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 5 tests
        test tests::bayar_pas ... ok
        test tests::beberapa_pecahan ... ok
        test tests::satu_lembar ... ok
        test tests::sisa_tidak_bisa_dipecah ... ok
        test tests::uang_kurang ... ok

        test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Lolos dengan `Ok(vec![])`, tanpa lembaran. Keputusan seperti ini, kosong alih-alih error, adalah keputusan desain. Test-nya mencatat keputusan itu, sehingga orang berikutnya yang mengubah kode tidak bisa mengubahnya tanpa sadar.',
      ),

      h2('Rangkuman'),
      ul(
        'Siklus Rust Book, tulis test yang gagal, buat lolos dengan kode secukupnya, rapikan sambil menjaga test tetap hijau, lalu ulangi.',
        'Pastikan setiap test baru gagal karena alasan yang kamu duga sebelum menulis kodenya. Merah yang dipahami adalah titik awal yang baik.',
        'Test jalur gagal sering menemukan masalah yang lebih besar dari yang dicari, seperti overflow yang membuat kasir panic.',
        'Test yang langsung lolos tetap berguna, tetapi belum terbukti bisa merah. Pilih masukan yang benar-benar menguji bagian kode yang berbeda.',
        'Refactor aman bila test tetap hijau sesudahnya, karena test membuktikan perilakunya tidak berubah.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Seminggu sesudah fitur ini dipakai, Bu Rina melapor. Pelanggan membayar 20.000 untuk total 16.000, dan kasir menolak dengan pesan kembalian tidak bisa dipecah, padahal jelas dua lembar 2.000 cukup. Godaannya adalah langsung membuka `kembalian` dan menebak. Dalam test-first, laporan bug juga dimulai dari test. Tulis test yang mereproduksi laporan itu.',
      ),
      code(
        'rust',
        `
        use super::*;

        #[test]
        fn satu_lembar() {
            assert_eq!(kembalian(18_000, 20_000), Ok(vec![2_000]));
        }

        #[test]
        fn beberapa_pecahan() {
            assert_eq!(
                kembalian(62_000, 100_000),
                Ok(vec![20_000, 10_000, 5_000, 2_000, 1_000])
            );
        }

        #[test]
        fn uang_kurang() {
            assert_eq!(
                kembalian(22_000, 20_000),
                Err(String::from("uang kurang 2000"))
            );
        }

        #[test]
        fn sisa_tidak_bisa_dipecah() {
            assert_eq!(
                kembalian(18_250, 20_000),
                Err(String::from("kembalian 50 tidak bisa dipecah"))
            );
        }

        #[test]
        fn bayar_pas() {
            assert_eq!(kembalian(20_000, 20_000), Ok(vec![]));
        }

        #[test]
        fn pecahan_yang_sama_dua_kali() {
            assert_eq!(kembalian(16_000, 20_000), Ok(vec![2_000, 2_000]));
        }
        `,
        { filename: 'src/tests.rs' },
      ),
      code(
        'text',
        `
        $ cargo test
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 6 tests
        test tests::bayar_pas ... ok
        test tests::beberapa_pecahan ... ok
        test tests::pecahan_yang_sama_dua_kali ... FAILED
        test tests::satu_lembar ... ok
        test tests::sisa_tidak_bisa_dipecah ... ok
        test tests::uang_kurang ... ok

        failures:

        ---- tests::pecahan_yang_sama_dua_kali stdout ----

        thread 'tests::pecahan_yang_sama_dua_kali' (2667) panicked at src/tests.rs:39:5:
        assertion \`left == right\` failed
          left: Err("kembalian 200 tidak bisa dipecah")
         right: Ok([2000, 2000])
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace


        failures:
            tests::pecahan_yang_sama_dua_kali

        test result: FAILED. 5 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

        error: test failed, to rerun pass \`--lib\`
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Merah, dan bug-nya kini bisa diulang kapan saja dengan satu perintah. Left berisi `Err("kembalian 200 tidak bisa dipecah")`. Telusuri dengan tangan. Kembaliannya 4.000. `if` mengambil satu lembar 2.000, sisa 2.000. Pecahan 2.000 sudah lewat, jadi berikutnya satu lembar 1.000, satu 500, satu 200, dan satu 100, menyisakan 200 yang tidak bisa diambil lagi karena pecahan 200 juga sudah lewat. Ide pertama Dimas di bagian 3 hanya mengambil setiap pecahan paling banyak satu kali.',
      ),
      p(
        'Kenapa tidak ketahuan sejak awal? Kembalian 2.000 dan 38.000 di test pertama dan kedua kebetulan butuh setiap pecahan paling banyak satu lembar. Test-nya lolos, tetapi tidak pernah menguji pecahan yang dipakai dua kali. Perbaikannya satu kata, `if` menjadi `while`, sehingga pecahan yang sama diambil selama sisanya masih cukup.',
      ),
      code(
        'rust',
        `
        const PECAHAN: [u32; 10] = [
            100_000, 50_000, 20_000, 10_000, 5_000, 2_000, 1_000, 500, 200, 100,
        ];

        pub fn kembalian(total: u32, bayar: u32) -> Result<Vec<u32>, String> {
            let Some(mut sisa) = bayar.checked_sub(total) else {
                return Err(format!("uang kurang {}", total - bayar));
            };
            let mut lembaran = Vec::new();
            for lembar in PECAHAN {
                while sisa >= lembar {
                    lembaran.push(lembar);
                    sisa -= lembar;
                }
            }
            if sisa > 0 {
                return Err(format!("kembalian {sisa} tidak bisa dipecah"));
            }
            Ok(lembaran)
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
           Compiling kasir v0.1.0 (/home/dimas/belajar-rust/kasir)
            Finished \`test\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running unittests src/lib.rs (target/debug/build/kasir/9b6fba998ceb7f5e/out/kasir-9b6fba998ceb7f5e)

        running 6 tests
        test tests::bayar_pas ... ok
        test tests::beberapa_pecahan ... ok
        test tests::satu_lembar ... ok
        test tests::pecahan_yang_sama_dua_kali ... ok
        test tests::sisa_tidak_bisa_dipecah ... ok
        test tests::uang_kurang ... ok

        test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

           Doc-tests kasir

        running 0 tests

        test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Semua hijau, termasuk lima test lama yang membuktikan perbaikannya tidak merusak apa pun. Test `pecahan_yang_sama_dua_kali` tetap disimpan sebagai regression test. Urutan ini, reproduksi dengan test yang merah, perbaiki, lalu simpan test-nya, adalah cara kerja yang sama dipakai banyak tim untuk setiap laporan bug.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`unused variable` untuk parameter fungsi yang baru dibuat',
            'Fungsi masih kosong di langkah merah pertama',
            'Abaikan dulu. Warning hilang begitu fungsinya diisi',
          ],
          [
            '`attempt to subtract with overflow` di dalam test',
            'Pengurangan `u32` menghasilkan angka negatif',
            'Periksa dulu, atau pakai `checked_sub` dengan `let else`',
          ],
          [
            'left `Ok([1000, 500, 200])`, right `Err(...)`',
            'Fungsi mengembalikan hasil yang tidak lengkap tanpa error',
            'Periksa sisa sesudah semua pecahan dicoba',
          ],
          [
            'left `Err("kembalian 200 tidak bisa dipecah")` untuk kembalian 4.000',
            'Setiap pecahan hanya diambil satu kali',
            '`while` alih-alih `if`',
          ],
        ],
      ),
      p(
        'Perhatikan bahwa tiga dari empat baris ini bukan error compiler. Semuanya ditemukan oleh test, dan semuanya akan sampai ke pelanggan tanpa test. Itulah alasan sebenarnya test ditulis.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis seluruh fungsi dulu, baru semua test sekaligus',
            'Lebih cepat selesai',
            'Test cenderung hanya membuktikan kode yang sudah ada, bukan perilaku yang diinginkan',
          ],
          [
            'Tidak menjalankan test baru sebelum menulis kodenya',
            'Sudah pasti merah',
            'Test bisa saja lolos karena salah tulis, dan tidak pernah memeriksa apa pun',
          ],
          [
            'Merapikan kode sambil menambah fitur',
            'Sekalian',
            'Saat test merah, tidak jelas mana yang merusak. Refactor hanya saat semua hijau',
          ],
          [
            'Memperbaiki bug tanpa test yang mereproduksinya',
            'Bug-nya sudah jelas',
            'Tidak ada bukti bug itu benar-benar hilang, dan ia bisa kembali tanpa ketahuan',
          ],
        ],
      ),
      p(
        'Test-first bukan aturan yang wajib untuk setiap baris kode, dan Rust Book sendiri menyebutnya salah satu dari banyak cara. Tetapi dua kebiasaannya layak dipakai di mana saja, selalu lihat test baru merah sebelum hijau, dan setiap bug yang dilaporkan dimulai dari test yang mereproduksinya.',
      ),
      callout(
        'info',
        'Bab berikutnya',
        'Bab 6 memperkenalkan closure dan iterator, lalu memakai semua yang sudah kamu pelajari, termasuk test di bab ini, untuk membangun program command line kecil seperti `minigrep` di Rust Book.',
      ),

      references(
        {
          label: 'Adding Functionality with Test Driven Development',
          href: 'https://doc.rust-lang.org/stable/book/ch12-04-testing-the-librarys-functionality.html',
          source: 'The Rust Programming Language',
          note: 'Empat langkah TDD yang dipakai di sub-bab ini',
        },
        {
          label: 'u32',
          href: 'https://doc.rust-lang.org/stable/std/primitive.u32.html',
          source: 'Rust Standard Library',
          note: 'Method checked_sub yang mengembalikan None saat overflow',
        },
      ),
    ],
  ),
];
