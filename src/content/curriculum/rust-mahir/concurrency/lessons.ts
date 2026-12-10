import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Mahir — Chapter 2, five lessons on concurrency with threads.
 *
 * Spawning and joining threads, moving data into them, channels, shared state with Mutex and Arc,
 * and the Send and Sync traits, closed by a small practice program. The chapter follows chapter 16
 * of The Rust Programming Language, with thread::scope from the standard library documentation.
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh. Threads print in whatever
 * order the operating system runs them. Transcripts meant to show that carry their own caption, and
 * the runner compares their lines as a multiset, proven by cases in alat/uji-runner.py. Every other
 * example is written so its output is fixed: results are joined, collected, or sorted first.
 */
export const lessons: LessonDraft[] = [
  written(
    'thread-dan-join',
    'Thread dan join',
    9,
    'Menjalankan pekerjaan bersamaan dengan fungsi spawn, kenapa thread yang belum selesai ikut berhenti saat main selesai, menunggu thread dengan JoinHandle dan join, urutan baris yang berubah setiap kali dijalankan, letak join yang menentukan apakah pekerjaan benar-benar bersamaan, nilai yang dikembalikan thread, dan panic di dalam thread yang tidak menghentikan main.',
    [
      p(
        'Di jam ramai, Kopi Pagi punya dua orang yang bekerja bersamaan. Kasir mencatat pesanan berikutnya selagi barista membuat minuman pesanan sebelumnya. Tidak ada yang menunggu yang lain selesai. Semua program sejauh ini bekerja seperti kasir yang sendirian, satu langkah sesudah langkah lain.',
      ),
      p(
        'Thread adalah cara sebuah program menjalankan beberapa bagian kodenya bersamaan. Rust Book menyebut sisi Rust dalam hal ini fearless concurrency. Banyak kesalahan yang di bahasa lain baru muncul saat program berjalan, di Rust tertangkap saat compile, sehingga program bersamaan bisa diubah tanpa takut. Sub-bab ini dimulai dari dasarnya, membuat thread dan menunggunya selesai.',
      ),

      terms(
        {
          term: 'thread',
          meaning:
            'Jalur eksekusi di dalam sebuah program. Setiap program punya satu thread utama yang menjalankan `main`, dan bisa membuat thread lain yang berjalan bersamaan dengannya. Sistem operasi yang menentukan kapan setiap thread mendapat giliran.',
        },
        {
          term: 'concurrency',
          meaning:
            'Bagian-bagian program yang berjalan berdampingan dan bisa saling tumpang tindih waktunya. Rust Book menyebut bahwa bab ini memakai kata concurrent untuk banyak masalah yang sebenarnya juga mencakup parallel, yaitu benar-benar berjalan pada saat yang sama di inti prosesor yang berbeda.',
        },
        {
          term: '`thread::spawn`',
          meaning:
            'Fungsi standard library yang membuat thread baru dan menjalankan closure yang diberikan di thread itu. Hasilnya `JoinHandle`, pegangan untuk menunggu thread tersebut.',
        },
        {
          term: '`JoinHandle` dan `join`',
          meaning:
            'Pegangan yang dikembalikan `thread::spawn`. Method `join` membuat thread yang memanggilnya menunggu sampai thread itu selesai, dan mengembalikan `Result` berisi nilai hasil closure, atau `Err` bila thread itu panic.',
        },
        {
          term: '`thread::sleep`',
          meaning:
            'Fungsi yang membuat thread saat ini berhenti sejenak selama `Duration` tertentu, misalnya `Duration::from_millis(1)` untuk satu milidetik. Dipakai di contoh supaya thread lain mendapat giliran.',
        },
      ),

      h2('1. Thread pertama'),
      code(
        'text',
        `
        $ cargo new barista
            Creating binary (application) \`barista\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd barista
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Barista bekerja di thread baru, dan butuh waktu setengah detik untuk membuat latte. Kasir di thread utama hanya mencatat pesanan.',
      ),
      code(
        'rust',
        `
        use std::thread;
        use std::time::Duration;

        fn main() {
            thread::spawn(|| {
                thread::sleep(Duration::from_millis(500));
                println!("Barista menyerahkan latte");
            });
            println!("Kasir mencatat pesanan latte");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling barista v0.1.0 (/home/dimas/belajar-rust/barista)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.18s
             Running \`target/debug/barista\`
        Kasir mencatat pesanan latte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hanya kasir yang tercetak. Barista tidak pernah menyerahkan lattenya. Rust Book menjelaskan aturannya, saat thread utama selesai, semua thread yang dibuatnya ikut dihentikan, sudah selesai atau belum. `main` selesai segera sesudah mencetak catatan kasir, jauh sebelum setengah detik barista berlalu.',
      ),

      h2('2. Menunggu dengan join'),
      p(
        'Simpan `JoinHandle` dari `thread::spawn`, lalu panggil `join` sebelum `main` selesai. Kali ini kedua thread sama-sama punya tiga pekerjaan, dan masing-masing tidur satu milidetik sesudah setiap pekerjaan supaya yang lain mendapat giliran.',
      ),
      code(
        'rust',
        `
        use std::thread;
        use std::time::Duration;

        fn main() {
            let barista = thread::spawn(|| {
                for nomor in 1..=3 {
                    println!("Barista membuat gelas {nomor}");
                    thread::sleep(Duration::from_millis(1));
                }
            });

            for nomor in 1..=3 {
                println!("Kasir mencatat pesanan {nomor}");
                thread::sleep(Duration::from_millis(1));
            }

            barista.join().unwrap();
            println!("Semua selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling barista v0.1.0 (/home/dimas/belajar-rust/barista)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.21s
             Running \`target/debug/barista\`
        Kasir mencatat pesanan 1
        Barista membuat gelas 1
        Kasir mencatat pesanan 2
        Barista membuat gelas 2
        Kasir mencatat pesanan 3
        Barista membuat gelas 3
        Semua selesai
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1. Urutan baris dari thread bisa berbeda setiap kali dijalankan.',
        },
      ),
      p(
        'Baris kasir dan barista bergantian, tetapi urutan pastinya bisa berbeda di jalan berikutnya, dan kapsi transkrip ini menyebutnya. Rust Book menyebut keluaran contoh seperti ini mungkin sedikit berbeda setiap kali, karena sistem operasi yang memutuskan thread mana yang berjalan. Yang pasti hanya dua hal. Ketiga baris barista muncul semua, karena `join` menunggunya selesai. Semua selesai selalu di akhir, karena baris itu ditulis sesudah `join`.',
      ),
      p(
        'Rust Book menjelaskan bahwa `join` memblokir thread yang memanggilnya, artinya thread itu tidak bisa bekerja atau keluar sampai thread yang ditunggu selesai. Karena itu letak `join` menentukan banyak hal. Pindahkan ke sebelum perulangan kasir.',
      ),
      code(
        'rust',
        `
        use std::thread;
        use std::time::Duration;

        fn main() {
            let barista = thread::spawn(|| {
                for nomor in 1..=3 {
                    println!("Barista membuat gelas {nomor}");
                    thread::sleep(Duration::from_millis(1));
                }
            });

            barista.join().unwrap();

            for nomor in 1..=3 {
                println!("Kasir mencatat pesanan {nomor}");
                thread::sleep(Duration::from_millis(1));
            }
            println!("Semua selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling barista v0.1.0 (/home/dimas/belajar-rust/barista)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/barista\`
        Barista membuat gelas 1
        Barista membuat gelas 2
        Barista membuat gelas 3
        Kasir mencatat pesanan 1
        Kasir mencatat pesanan 2
        Kasir mencatat pesanan 3
        Semua selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini urutannya selalu sama. Thread utama menunggu barista menyelesaikan ketiga gelas lebih dulu, baru kasir mulai mencatat. Programnya tetap memakai dua thread, tetapi tidak ada yang bersamaan lagi, karena kasir menunggu sepanjang waktu barista bekerja.',
      ),

      h2('3. Thread yang menghasilkan nilai'),
      p(
        'Closure di `thread::spawn` boleh mengembalikan nilai, dan `join` menyerahkannya ke thread yang menunggu, di dalam `Ok`.',
      ),
      code(
        'rust',
        `
        use std::thread;

        fn main() {
            let barista = thread::spawn(|| {
                let gelas = 2;
                gelas * 22_000
            });
            let total = barista.join().unwrap();
            println!("Total dari barista {total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling barista v0.1.0 (/home/dimas/belajar-rust/barista)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/barista\`
        Total dari barista 44000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Nilai terakhir closure, 2 kali 22.000, menjadi isi `Ok` dari `join`, dan `unwrap` mengeluarkannya. Pola ini dipakai untuk membagi pekerjaan berat. Setiap thread menghitung sebagian, lalu thread utama mengumpulkan hasilnya lewat `join`, dengan urutan yang ditentukan thread utama, bukan oleh siapa yang selesai duluan.',
      ),

      h2('Coba sendiri'),
      p(
        'Ubah program di bagian 1 supaya barista sempat menyerahkan lattenya, tanpa menghapus `thread::sleep`. Satu baris sudah cukup.',
      ),
      code(
        'rust',
        `
        use std::thread;
        use std::time::Duration;

        fn main() {
            let barista = thread::spawn(|| {
                thread::sleep(Duration::from_millis(500));
                println!("Barista menyerahkan latte");
            });
            println!("Kasir mencatat pesanan latte");
            barista.join().unwrap();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling barista v0.1.0 (/home/dimas/belajar-rust/barista)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/barista\`
        Kasir mencatat pesanan latte
        Barista menyerahkan latte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Simpan `JoinHandle`-nya di `barista`, lalu panggil `barista.join().unwrap()` sesudah baris kasir. Kasir mencatat lebih dulu, lalu `main` menunggu setengah detik sampai barista menyerahkan latte. Bentuknya persis seperti bagian 2, dan Rust Book menyebut menyimpan `JoinHandle` sebagai cara menjamin thread berjalan sampai selesai.',
      ),

      h2('Rangkuman'),
      ul(
        '`thread::spawn` menjalankan closure di thread baru dan mengembalikan `JoinHandle`.',
        'Saat `main` selesai, semua thread lain ikut dihentikan walaupun belum selesai.',
        '`join` menunggu thread selesai dan memblokir thread yang memanggilnya. Letaknya menentukan apakah pekerjaan benar-benar bersamaan.',
        'Urutan baris dari beberapa thread bisa berbeda setiap kali dijalankan. Jangan bergantung padanya.',
        '`join` mengembalikan `Result`, berisi nilai hasil closure, atau `Err` bila thread itu panic.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Suatu pagi susu habis. Barista yang mencoba membuat latte tanpa susu panic, sesuai aturan sub-bab 2.5 Rust Menengah tentang keadaan yang tidak boleh terjadi. Apakah kasir ikut berhenti?',
      ),
      code(
        'rust',
        `
        use std::thread;

        fn main() {
            let barista = thread::spawn(|| {
                let stok_susu = 0;
                if stok_susu == 0 {
                    panic!("Susu habis, latte tidak bisa dibuat");
                }
                String::from("Latte")
            });

            match barista.join() {
                Ok(minuman) => println!("{minuman} siap"),
                Err(_) => println!("Barista berhenti, kasir memberi tahu pelanggan"),
            }
            println!("Kasir tetap melayani pesanan berikutnya");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling barista v0.1.0 (/home/dimas/belajar-rust/barista)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running \`target/debug/barista\`

        thread '<unnamed>' (401) panicked at src/main.rs:7:13:
        Susu habis, latte tidak bisa dibuat
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        Barista berhenti, kasir memberi tahu pelanggan
        Kasir tetap melayani pesanan berikutnya
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Panic terjadi di thread tanpa nama, yang di pesannya ditulis `<unnamed>`, bukan `main`. Thread itu berhenti, tetapi thread utama tetap berjalan. `join` mengembalikan `Err`, dan kasir menanganinya dengan `match`, memberi tahu pelanggan lalu melanjutkan pesanan berikutnya.',
      ),
      p(
        'Seandainya kasir menulis `barista.join().unwrap()` seperti di bagian sebelumnya, panic di thread barista akan berpindah ke thread utama dan menghentikan seluruh program. Di program yang thread-nya mengerjakan tugas yang boleh gagal sendiri-sendiri, tangani hasil `join` dengan `match`, bukan `unwrap`.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'Keluaran thread hilang atau terpotong',
            '`main` selesai sebelum thread itu selesai',
            'Simpan `JoinHandle` dan panggil `join` sebelum `main` selesai',
          ],
          [
            'Program dua thread berjalan berurutan, tidak bersamaan',
            '`join` dipanggil sebelum pekerjaan thread utama',
            'Pindahkan `join` ke sesudah pekerjaan yang ingin dijalankan bersamaan',
          ],
          [
            '`thread` `<unnamed>` `panicked at`',
            'Closure di thread baru panic',
            'Tangani `Err` dari `join` dengan `match`, atau cegah panic-nya',
          ],
        ],
      ),
      p(
        'Dua gejala pertama tidak menghasilkan pesan apa pun. Programnya benar menurut compiler, hanya perilakunya yang berbeda dari maksud penulisnya. Cetak sesuatu di awal dan akhir setiap thread saat belajar untuk melihat kapan masing-masing berjalan.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Tidak menyimpan `JoinHandle`',
            'Thread-nya sudah jalan',
            'Thread bisa dihentikan di tengah jalan saat `main` selesai',
          ],
          [
            'Mengira urutan keluaran selalu sama',
            'Tiga kali dicoba hasilnya sama',
            'Urutan ditentukan sistem operasi dan bisa berubah kapan saja',
          ],
          [
            'Memanggil `join` langsung sesudah `spawn`',
            'Terasa rapi',
            'Thread utama menunggu, jadi tidak ada yang bersamaan',
          ],
          [
            'Memakai `unwrap` pada setiap `join`',
            'Biasanya thread tidak panic',
            'Satu thread yang panic menghentikan seluruh program',
          ],
        ],
      ),
      p(
        'Kesalahan kedua paling berbahaya, karena program yang bergantung pada urutan bisa lolos semua percobaan lalu gagal di komputer lain atau saat sedang sibuk. Program yang hasilnya penting harus menyusun urutannya sendiri, cara yang dibahas di sub-bab berikutnya.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Semua thread di sub-bab ini hanya memakai nilai yang dibuatnya sendiri. Sub-bab 2.2 membahas cara memberikan data dari thread utama ke thread baru dengan `move`, dan kenapa compiler menolak meminjamkannya.',
      ),

      references(
        {
          label: 'Fearless Concurrency',
          href: 'https://doc.rust-lang.org/stable/book/ch16-00-concurrency.html',
          source: 'The Rust Programming Language',
          note: 'Arti concurrency dan fearless concurrency',
        },
        {
          label: 'Using Threads to Run Code Simultaneously',
          href: 'https://doc.rust-lang.org/stable/book/ch16-01-threads.html',
          source: 'The Rust Programming Language',
          note: 'fungsi spawn, JoinHandle, join, dan thread yang dihentikan saat main selesai',
        },
        {
          label: 'Struct JoinHandle',
          href: 'https://doc.rust-lang.org/stable/std/thread/struct.JoinHandle.html',
          source: 'Rust Standard Library',
          note: 'join dan hasilnya saat thread panic',
        },
      ),
    ],
  ),
  written(
    'move-ke-thread',
    'Closure move ke Thread',
    10,
    'Kenapa closure di fungsi spawn tidak boleh meminjam data milik main dan ditolak E0373, move yang memindahkan ownership data ke thread, E0382 saat data dipakai lagi sesudahnya, nilai Copy yang tetap bisa dipakai, dan fungsi scope untuk thread yang boleh meminjam karena dijamin selesai sebelum scope berakhir.',
    [
      p(
        'Kasir mencatat daftar pesanan di thread utama, lalu menyerahkannya ke barista di thread lain untuk dibuat. Di sub-bab 6.1 Rust Menengah, closure bebas memakai variabel dari sekitarnya dengan meminjamnya. Dengan thread, compiler tiba-tiba menolak hal yang sama.',
      ),
      p(
        'Penolakan itu bukan kerewelan compiler. Ia mencegah bug klasik program bersamaan, sebuah thread yang membaca data yang sudah dilepas thread lain. Sub-bab ini menjelaskan alasan penolakannya, cara yang disarankan compiler dengan `move`, dan cara dari standard library untuk tetap meminjam dengan aman.',
      ),

      terms(
        {
          term: 'closure `move`',
          meaning:
            'Closure dengan kata kunci `move` di depannya, yang mengambil ownership setiap nilai dari luar yang dipakainya, cara ketiga menangkap nilai dari sub-bab 6.1 Rust Menengah. Rust Book menyebut `move` paling sering dipakai saat closure dikirim ke thread baru.',
        },
        {
          term: "`'static` pada thread",
          meaning:
            'Syarat `thread::spawn` bahwa closure-nya tidak boleh meminjam data yang bisa dilepas lebih dulu. Thread baru bisa hidup lebih lama dari fungsi yang membuatnya, jadi closure hanya boleh memiliki datanya sendiri atau meminjam yang hidup sepanjang program.',
        },
        {
          term: '`thread::scope`',
          meaning:
            'Fungsi standard library yang membuat scope untuk thread. Dokumentasinya menjelaskan bahwa semua thread yang dibuat di dalamnya otomatis di-join sebelum fungsi itu selesai, sehingga thread di dalamnya boleh meminjam data milik fungsi pemanggil.',
        },
      ),

      h2('1. Thread tidak boleh meminjam'),
      code(
        'text',
        `
        $ cargo new antar
            Creating binary (application) \`antar\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd antar
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        use std::thread;

        fn main() {
            let pesanan = vec![String::from("Latte"), String::from("Americano")];
            let barista = thread::spawn(|| {
                println!("Barista membuat {pesanan:?}");
            });
            barista.join().unwrap();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antar v0.1.0 (/home/dimas/belajar-rust/antar)
        error[E0373]: closure may outlive the current function, but it borrows \`pesanan\`, which is owned by the current function
         --> src/main.rs:5:33
          |
        5 |     let barista = thread::spawn(|| {
          |                                 ^^ may outlive borrowed value \`pesanan\`
        6 |         println!("Barista membuat {pesanan:?}");
          |                                    ------- \`pesanan\` is borrowed here
          |
        note: function requires argument type to outlive \`'static\`
         --> src/main.rs:5:19
          |
        5 |       let barista = thread::spawn(|| {
          |  ___________________^
        6 | |         println!("Barista membuat {pesanan:?}");
        7 | |     });
          | |______^
        help: to force the closure to take ownership of \`pesanan\` (and any other referenced variables), use the \`move\` keyword
          |
        5 |     let barista = thread::spawn(move || {
          |                                 ++++

        For more information about this error, try \`rustc --explain E0373\`.
        error: could not compile \`antar\` (bin "antar") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0373`, closure mungkin hidup lebih lama dari fungsi saat ini, padahal ia meminjam `pesanan`. Rust Book menjelaskan masalahnya. Rust tidak tahu berapa lama thread baru akan berjalan, sehingga tidak bisa menjamin `pesanan` masih ada saat thread itu membacanya. Baris `note` menyebut syarat teknisnya, argumen `spawn` harus `static`, tidak meminjam apa pun yang bisa dilepas lebih dulu.',
      ),
      p(
        'Bagi kita, `join` di baris berikutnya jelas menunggu thread itu. Tetapi compiler hanya membaca signature `thread::spawn`, yang tidak tahu apakah `join` akan dipanggil. Rust Book memberi contoh, thread utama bisa saja melepas data itu dengan `drop` selagi thread baru masih berjalan.',
      ),

      h2('2. move memindahkan ownership'),
      p('Ikuti saran `help`, tulis `move` di depan closure.'),
      code(
        'rust',
        `
        use std::thread;

        fn main() {
            let pesanan = vec![String::from("Latte"), String::from("Americano")];
            let barista = thread::spawn(move || {
                println!("Barista membuat {pesanan:?}");
            });
            barista.join().unwrap();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antar v0.1.0 (/home/dimas/belajar-rust/antar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.16s
             Running \`target/debug/antar\`
        Barista membuat ["Latte", "Americano"]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dengan `move`, `pesanan` pindah ke closure, dan closure itu pindah ke thread baru. Kini thread baru adalah pemiliknya, sehingga tidak ada pertanyaan berapa lama data itu hidup. Data hidup selama pemiliknya, thread barista, membutuhkannya.',
      ),
      p(
        'Akibatnya juga jelas. `main` tidak lagi memilikinya. Coba hitung pesanan sesudah thread dibuat.',
      ),
      code(
        'rust',
        `
        use std::thread;

        fn main() {
            let pesanan = vec![String::from("Latte"), String::from("Americano")];
            let barista = thread::spawn(move || {
                println!("Barista membuat {pesanan:?}");
            });
            println!("Jumlah pesanan {}", pesanan.len());
            barista.join().unwrap();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antar v0.1.0 (/home/dimas/belajar-rust/antar)
        error[E0382]: borrow of moved value: \`pesanan\`
         --> src/main.rs:8:35
          |
        4 |     let pesanan = vec![String::from("Latte"), String::from("Americano")];
          |         ------- move occurs because \`pesanan\` has type \`Vec<String>\`, which does not implement the \`Copy\` trait
        5 |     let barista = thread::spawn(move || {
          |                                 ------- value moved into closure here
        6 |         println!("Barista membuat {pesanan:?}");
          |                                    ------- variable moved due to use in closure
        7 |     });
        8 |     println!("Jumlah pesanan {}", pesanan.len());
          |                                   ^^^^^^^ value borrowed here after move
          |
        help: consider cloning the value before moving it into the closure
          |
        5 ~     let value = pesanan.clone();
        6 ~     let barista = thread::spawn(move || {
        7 ~         println!("Barista membuat {value:?}");
          |

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`antar\` (bin "antar") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0382` dari Rust Dasar, dan pesannya menunjuk tempat pemindahannya, value moved into closure here. Inilah yang dicegah aturan ini. Seandainya `main` masih boleh memakai `pesanan`, dua thread akan menyentuh data yang sama tanpa koordinasi. Saran `help` menyebut `clone` sebelum memindahkan, yang memberi barista salinannya sendiri.',
      ),

      h2('3. Nilai Copy tetap bisa dipakai'),
      p(
        'Tidak semua data hilang dari `main` sesudah `move`. Nilai bertipe `Copy` dari sub-bab 4.2 Rust Dasar, seperti angka, disalin ke closure, bukan dipindahkan.',
      ),
      code(
        'rust',
        `
        use std::thread;

        fn main() {
            let meja = 3;
            let barista = thread::spawn(move || {
                println!("Antar ke meja {meja}");
            });
            barista.join().unwrap();
            println!("Meja {meja} masih bisa dibaca di main");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antar v0.1.0 (/home/dimas/belajar-rust/antar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/antar\`
        Antar ke meja 3
        Meja 3 masih bisa dibaca di main
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Nomor meja disalin ke thread barista, dan `main` tetap memiliki salinannya sendiri. Aturan `move` sama dengan aturan ownership biasa, hanya terjadi saat closure dibuat.',
      ),

      h2('Coba sendiri'),
      p(
        'Bagaimana bila `main` masih butuh daftar pesanan sesudah barista mendapat bagiannya? Ikuti saran `help` di bagian 2, buat salinan sebelum `thread::spawn` dan pindahkan salinan itu ke closure.',
      ),
      code(
        'rust',
        `
        use std::thread;

        fn main() {
            let pesanan = vec![String::from("Latte"), String::from("Americano")];
            let untuk_barista = pesanan.clone();
            let barista = thread::spawn(move || {
                println!("Barista membuat {untuk_barista:?}");
            });
            barista.join().unwrap();
            println!("Kasir masih menyimpan {} pesanan", pesanan.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antar v0.1.0 (/home/dimas/belajar-rust/antar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.13s
             Running \`target/debug/antar\`
        Barista membuat ["Latte", "Americano"]
        Kasir masih menyimpan 2 pesanan
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Programnya ter-compile, karena yang pindah ke thread hanya salinannya, `untuk_barista`. Biayanya satu salinan untuk setiap thread. Untuk daftar kecil itu wajar. Untuk data besar yang hanya dibaca banyak thread, sub-bab 2.4 memperkenalkan `Arc`, `Rc` versi aman untuk thread, yang membagikan satu data tanpa menyalinnya.',
      ),

      h2('Rangkuman'),
      ul(
        'Closure di `thread::spawn` tidak boleh meminjam data milik fungsi pemanggil, `E0373`, karena thread bisa hidup lebih lama dari fungsi itu.',
        '`move` memindahkan ownership data ke closure, lalu ke thread baru, sehingga thread itu pemilik datanya.',
        'Sesudah `move`, data bukan `Copy` tidak bisa dipakai lagi di `main`, `E0382`. Nilai `Copy` disalin dan tetap bisa dipakai.',
        'Untuk tetap memakai data di `main`, berikan salinan dengan `clone`, atau pakai `Arc` di sub-bab 2.4.',
        '`thread::scope` membuat thread yang boleh meminjam, karena semua thread di dalamnya dijamin selesai sebelum scope berakhir.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Barista dan kasir sama-sama perlu membaca daftar pesanan dan harga, dan `main` masih membutuhkan daftar itu sesudahnya. Menyalin untuk setiap thread terasa boros, karena keduanya hanya membaca dan keduanya pasti selesai sebelum `main` lanjut. Dokumentasi standard library menyediakan `thread::scope` untuk keadaan persis seperti ini.',
      ),
      code(
        'rust',
        `
        use std::thread;

        fn main() {
            let pesanan = vec![String::from("Latte"), String::from("Americano")];
            let harga = [22_000, 15_000];

            thread::scope(|s| {
                s.spawn(|| {
                    println!("Barista membuat {} minuman", pesanan.len());
                });
                s.spawn(|| {
                    let total: u32 = harga.iter().sum();
                    println!("Kasir menghitung total {total}");
                });
            });

            println!("Pesanan masih milik main {pesanan:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antar v0.1.0 (/home/dimas/belajar-rust/antar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.14s
             Running \`target/debug/antar\`
        Kasir menghitung total 37000
        Barista membuat 2 minuman
        Pesanan masih milik main ["Latte", "Americano"]
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1. Urutan baris dari thread bisa berbeda setiap kali dijalankan.',
        },
      ),
      p(
        'Kedua closure tanpa `move` meminjam `pesanan` dan `harga`, dan compiler menerimanya. Dokumentasi `thread::scope` menjelaskan alasannya. Semua thread yang dibuat dengan `s.spawn` di dalam scope otomatis di-join sebelum `thread::scope` selesai, sehingga compiler tahu pasti tidak ada thread yang hidup lebih lama dari data yang dipinjamnya. Urutan kedua baris pertama bisa berbeda tiap kali, tetapi baris terakhir selalu terakhir, dan `pesanan` masih milik `main`.',
      ),
      p(
        'Pilih alatnya dari pertanyaan sederhana. Bila thread harus terus berjalan sesudah fungsi pembuatnya selesai, pakai `thread::spawn` dengan `move`. Bila semua thread selesai sebelum fungsi itu lanjut, `thread::scope` membiarkan mereka meminjam tanpa salinan.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`closure may outlive the current function, but it borrows` `pesanan`',
            'Closure di `thread::spawn` meminjam data milik fungsi pemanggil',
            'Tulis `move`, atau pakai `thread::scope` bila thread selesai sebelum fungsi lanjut',
          ],
          [
            '`borrow of moved value` sesudah `thread::spawn(move ...)`',
            'Data sudah pindah ke thread lain',
            'Berikan salinan dengan `clone`, atau bagikan dengan `Arc`',
          ],
        ],
      ),
      p(
        'Error pertama hampir selalu dijawab dengan `move`, dan saran `help` memang menyebutnya. Tetapi tanyakan dulu apakah `main` masih membutuhkan datanya. Bila ya, `move` saja akan langsung memunculkan error kedua.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira `join` sesudahnya cukup untuk meyakinkan compiler',
            'Thread-nya jelas ditunggu',
            'Compiler hanya membaca signature `thread::spawn`, yang mensyaratkan data milik sendiri',
          ],
          [
            'Menulis `move` lalu tetap memakai datanya di `main`',
            'Datanya masih terlihat di kode',
            'Datanya sudah pindah, `E0382`',
          ],
          [
            'Menyalin data besar untuk setiap thread',
            'Cara paling cepat menghilangkan error',
            'Memori dan waktu terbuang. Pakai `thread::scope` atau `Arc`',
          ],
          [
            'Mengira angka juga hilang dari `main` sesudah `move`',
            'Semua yang dipakai closure dipindahkan',
            'Nilai `Copy` disalin, jadi tetap bisa dipakai',
          ],
        ],
      ),
      p(
        'Kesalahan pertama menjelaskan banyak error di bab ini. Compiler menilai program bersamaan dari tipe dan signature, bukan dari membaca seluruh alur program. Syarat yang terasa berlebihan itulah yang membuatnya bisa menjamin tidak ada thread yang membaca data yang sudah dilepas.',
      ),
      callout(
        'info',
        'Berikutnya',
        '`move` memberikan data sekali saat thread dibuat. Sub-bab 2.3 membahas channel, cara mengirim data terus-menerus antar thread selagi semuanya berjalan, seperti kasir yang meneruskan pesanan satu per satu ke barista.',
      ),

      references(
        {
          label: 'Using Threads to Run Code Simultaneously',
          href: 'https://doc.rust-lang.org/stable/book/ch16-01-threads.html',
          source: 'The Rust Programming Language',
          note: 'Closure move dengan thread dan E0373',
        },
        {
          label: 'Function scope',
          href: 'https://doc.rust-lang.org/stable/std/thread/fn.scope.html',
          source: 'Rust Standard Library',
          note: 'Thread yang boleh meminjam karena di-join otomatis di akhir scope',
        },
      ),
    ],
  ),
  written(
    'channel',
    'Channel',
    11,
    'Mengirim data antar thread dengan channel dari module mpsc, send dan recv, send yang memindahkan nilai dan ditolak E0382 bila nilainya dipakai lagi, menerima dengan perulangan for yang berhenti saat channel ditutup, beberapa pengirim dengan clone, dan program yang menunggu selamanya karena satu pengirim lupa dilepas.',
    [
      p(
        'Di sub-bab 2.2 kasir menyerahkan seluruh daftar pesanan sekali di awal. Di kasir sungguhan, pesanan datang satu per satu sepanjang hari, dan setiap pesanan harus sampai ke barista begitu dicatat. Barista tidak perlu menunggu daftar lengkap, ia mulai dari pesanan pertama yang datang.',
      ),
      p(
        'Rust Book mengutip semboyan dari dokumentasi bahasa Go untuk cara kerja ini, jangan berkomunikasi dengan berbagi memori, tetapi berbagilah memori dengan berkomunikasi. Thread tidak menyentuh data yang sama, melainkan saling mengirim pesan. Standard library Rust menyediakan channel untuk itu.',
      ),

      terms(
        {
          term: 'channel',
          meaning:
            'Saluran untuk mengirim nilai dari satu thread ke thread lain. Rust Book mengibaratkannya seperti aliran air, apa pun yang dihanyutkan di hulu akan sampai di hilir. Channel punya dua ujung, pengirim dan penerima.',
        },
        {
          term: '`mpsc`',
          meaning:
            'Singkatan dari multiple producer, single consumer, nama module `std::sync::mpsc`. Rust Book menjelaskan artinya, satu channel boleh punya banyak ujung pengirim tetapi hanya satu ujung penerima.',
        },
        {
          term: '`tx` dan `rx`',
          meaning:
            'Nama yang lazim untuk ujung pengirim (transmitter) dan ujung penerima (receiver), yang dikembalikan `mpsc::channel()` sebagai pasangan. `tx.send(nilai)` mengirim, `rx.recv()` menunggu sampai ada nilai lalu menerimanya.',
        },
        {
          term: 'channel tertutup',
          meaning:
            'Rust Book menyebut channel tertutup bila salah satu ujungnya dilepas. Saat semua pengirim dilepas, `recv` mengembalikan `Err`, dan perulangan `for` atas penerima berhenti.',
        },
      ),

      h2('1. Pesan pertama'),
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
        use std::sync::mpsc;
        use std::thread;

        fn main() {
            let (tx, rx) = mpsc::channel();

            thread::spawn(move || {
                let pesanan = String::from("Latte");
                tx.send(pesanan).unwrap();
            });

            let diterima = rx.recv().unwrap();
            println!("Barista menerima {diterima}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.29s
             Running \`target/debug/antrean\`
        Barista menerima Latte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`mpsc::channel()` mengembalikan tuple berisi pengirim dan penerima, yang langsung dibongkar ke `tx` dan `rx`. Pengirim dipindahkan ke thread kasir dengan `move` dari sub-bab 2.2, dan thread itu mengirim satu `String`. Thread utama memanggil `rx.recv()`, yang memblokir sampai pesan tiba, lalu mengembalikannya di dalam `Result`.',
      ),

      h2('2. Mengirim berarti menyerahkan'),
      p(
        'Kasir ingin mencatat apa yang baru dikirim, jadi ia mencetak pesanan sesudah mengirimnya.',
      ),
      code(
        'rust',
        `
        use std::sync::mpsc;
        use std::thread;

        fn main() {
            let (tx, rx) = mpsc::channel();

            thread::spawn(move || {
                let pesanan = String::from("Latte");
                tx.send(pesanan).unwrap();
                println!("Terkirim {pesanan}");
            });

            let diterima = rx.recv().unwrap();
            println!("Barista menerima {diterima}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
        error[E0382]: borrow of moved value: \`pesanan\`
          --> src/main.rs:10:29
           |
         8 |         let pesanan = String::from("Latte");
           |             ------- move occurs because \`pesanan\` has type \`String\`, which does not implement the \`Copy\` trait
         9 |         tx.send(pesanan).unwrap();
           |                 ------- value moved here
        10 |         println!("Terkirim {pesanan}");
           |                             ^^^^^^^ value borrowed here after move

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`antrean\` (bin "antrean") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0382`, nilai dipinjam sesudah dipindahkan. `send` mengambil ownership argumennya. Rust Book menjelaskan kenapa ini penting. Begitu nilai terkirim, thread penerima mungkin sudah mengubah atau melepasnya, dan memakainya lagi di thread pengirim bisa membaca data yang tidak lagi benar. Compiler mencegahnya sejak awal. Cetak sebelum mengirim, atau kirim salinannya.',
      ),

      h2('3. Banyak pesan dan perulangan for'),
      p(
        'Kasir mengirim tiga pesanan dengan jeda. Di sisi barista, penerima diperlakukan seperti iterator dari sub-bab 6.2 Rust Menengah.',
      ),
      code(
        'rust',
        `
        use std::sync::mpsc;
        use std::thread;
        use std::time::Duration;

        fn main() {
            let (tx, rx) = mpsc::channel();

            thread::spawn(move || {
                for menu in ["Latte", "Americano", "Kopi susu"] {
                    tx.send(String::from(menu)).unwrap();
                    thread::sleep(Duration::from_millis(10));
                }
            });

            for diterima in rx {
                println!("Barista menerima {diterima}");
            }
            println!("Kasir sudah tutup, antrean selesai");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.13s
             Running \`target/debug/antrean\`
        Barista menerima Latte
        Barista menerima Americano
        Barista menerima Kopi susu
        Kasir sudah tutup, antrean selesai
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ketiga pesanan tiba dalam urutan dikirim, karena hanya ada satu pengirim dan channel menjaga urutannya. Perulangan `for diterima in rx` menunggu setiap pesanan berikutnya. Bagaimana ia tahu kapan berhenti? Saat thread kasir selesai, `tx` di dalamnya dilepas, channel tertutup, dan Rust Book menjelaskan bahwa perulangan berakhir saat channel tertutup. Baris kasir sudah tutup baru tercetak sesudah itu.',
      ),

      h2('4. Beberapa pengirim'),
      p(
        'Kopi Pagi membuka kasir kedua. Kedua kasir mengirim ke barista yang sama. Pengirim bisa digandakan dengan `clone`, dan setiap salinan dipindahkan ke thread kasirnya sendiri.',
      ),
      code(
        'rust',
        `
        use std::sync::mpsc;
        use std::thread;
        use std::time::Duration;

        fn main() {
            let (tx, rx) = mpsc::channel();
            let tx_dua = tx.clone();

            thread::spawn(move || {
                for menu in ["Latte", "Americano"] {
                    tx.send(format!("{menu} dari kasir 1")).unwrap();
                    thread::sleep(Duration::from_millis(1));
                }
            });

            thread::spawn(move || {
                for menu in ["Kopi susu", "Teh"] {
                    tx_dua.send(format!("{menu} dari kasir 2")).unwrap();
                    thread::sleep(Duration::from_millis(1));
                }
            });

            for diterima in rx {
                println!("Barista menerima {diterima}");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running \`target/debug/antrean\`
        Barista menerima Latte dari kasir 1
        Barista menerima Kopi susu dari kasir 2
        Barista menerima Americano dari kasir 1
        Barista menerima Teh dari kasir 2
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1. Urutan baris dari thread bisa berbeda setiap kali dijalankan.',
        },
      ),
      p(
        'Urutan pesanan dari setiap kasir terjaga, latte sebelum americano, kopi susu sebelum teh. Tetapi urutan antara kedua kasir bergantung pada thread mana yang lebih dulu mendapat giliran, dan bisa berbeda di jalan berikutnya. Perulangan berhenti setelah kedua pengirim dilepas, `tx` di thread pertama dan `tx_dua` di thread kedua.',
      ),

      h2('Coba sendiri'),
      p(
        'Hasil dari banyak pengirim datang dengan urutan sembarang. Bila urutannya penting, kumpulkan dulu lalu urutkan. Ubah perulangan di bagian 4 supaya semua pesan dikumpulkan dengan `collect`, diurutkan, baru dicetak.',
      ),
      code(
        'rust',
        `
        use std::sync::mpsc;
        use std::thread;
        use std::time::Duration;

        fn main() {
            let (tx, rx) = mpsc::channel();
            let tx_dua = tx.clone();

            thread::spawn(move || {
                for menu in ["Latte", "Americano"] {
                    tx.send(format!("{menu} dari kasir 1")).unwrap();
                    thread::sleep(Duration::from_millis(1));
                }
            });

            thread::spawn(move || {
                for menu in ["Kopi susu", "Teh"] {
                    tx_dua.send(format!("{menu} dari kasir 2")).unwrap();
                    thread::sleep(Duration::from_millis(1));
                }
            });

            let mut diterima: Vec<String> = rx.into_iter().collect();
            diterima.sort();
            for pesanan in diterima {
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
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.18s
             Running \`target/debug/antrean\`
        Barista menerima Americano dari kasir 1
        Barista menerima Kopi susu dari kasir 2
        Barista menerima Latte dari kasir 1
        Barista menerima Teh dari kasir 2
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Hasilnya selalu sama, berapa kali pun dijalankan, karena urutan cetak kini ditentukan `sort` menurut abjad, bukan oleh thread mana yang lebih cepat. Transkrip ini tidak memakai kapsi urutan bebas, karena urutannya memang tetap. `collect` berhenti saat kedua pengirim dilepas, sama seperti perulangan `for`. Studi kasus di bawah memakai cara ini.',
      ),

      h2('Rangkuman'),
      ul(
        '`mpsc::channel()` membuat pasangan pengirim dan penerima. Satu channel boleh punya banyak pengirim tetapi hanya satu penerima.',
        '`send` memindahkan nilai ke penerima, jadi nilai itu tidak bisa dipakai lagi di pengirim, `E0382`.',
        '`recv` menunggu sampai ada pesan. Penerima juga bisa dipakai di perulangan `for`, yang berhenti saat channel tertutup.',
        'Pengirim digandakan dengan `clone`. Urutan dari satu pengirim terjaga, urutan antar pengirim tidak.',
        'Channel tertutup saat semua pengirim dilepas. Satu pengirim yang masih hidup membuat penerima terus menunggu.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas membuat satu pengirim di `main` lalu menggandakannya untuk dua kasir di dalam perulangan. Penerimanya dibaca dengan `for`, dan programnya menunggu selamanya tanpa error apa pun. Supaya tidak benar-benar menggantung, ia menyelidikinya dengan `recv_timeout`, yang menunggu paling lama selama waktu yang diberikan.',
      ),
      code(
        'rust',
        `
        use std::sync::mpsc;
        use std::thread;
        use std::time::Duration;

        fn main() {
            let (tx, rx) = mpsc::channel();

            for kasir in 1..=2 {
                let tx = tx.clone();
                thread::spawn(move || {
                    tx.send(format!("pesanan dari kasir {kasir}")).unwrap();
                });
            }

            let mut diterima = Vec::new();
            for _ in 0..2 {
                diterima.push(rx.recv().unwrap());
            }
            diterima.sort();
            println!("{diterima:?}");

            let tunggu = Duration::from_millis(200);
            println!("Sesudah dua pesanan {:?}", rx.recv_timeout(tunggu));
            drop(tx);
            println!("Sesudah drop tx {:?}", rx.recv_timeout(tunggu));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.18s
             Running \`target/debug/antrean\`
        ["pesanan dari kasir 1", "pesanan dari kasir 2"]
        Sesudah dua pesanan Err(Timeout)
        Sesudah drop tx Err(Disconnected)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua pesanan diterima, lalu `recv_timeout` berikutnya memberi `Err(Timeout)`, artinya channel masih terbuka dan tidak ada pesan baru. Siapa yang masih memegang pengirim? `tx` asli di `main`. Kedua kasir sudah selesai dan salinannya sudah dilepas, tetapi pengirim yang dipakai untuk membuat salinan itu masih hidup sampai akhir `main`. Sesudah `drop(tx)`, hasilnya `Err(Disconnected)`, channel tertutup. Perulangan `for` milik Dimas menunggu justru pesanan dari pengirim yang tidak pernah mengirim apa-apa itu.',
      ),
      p(
        'Perbaikannya, lepas pengirim asli segera sesudah semua salinannya dibagikan. Dengan begitu `for`, atau `into_iter().collect()`, berhenti tepat saat kasir terakhir selesai.',
      ),
      code(
        'rust',
        `
        use std::sync::mpsc;
        use std::thread;

        fn main() {
            let (tx, rx) = mpsc::channel();

            for kasir in 1..=2 {
                let tx = tx.clone();
                thread::spawn(move || {
                    tx.send(format!("pesanan dari kasir {kasir}")).unwrap();
                });
            }
            drop(tx);

            let mut diterima: Vec<String> = rx.into_iter().collect();
            diterima.sort();
            println!("{diterima:?}");
            println!("Semua kasir selesai, antrean ditutup");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling antrean v0.1.0 (/home/dimas/belajar-rust/antrean)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.14s
             Running \`target/debug/antrean\`
        ["pesanan dari kasir 1", "pesanan dari kasir 2"]
        Semua kasir selesai, antrean ditutup
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`drop(tx)` sesudah perulangan pembuat thread memastikan hanya salinan milik kasir yang tersisa. `collect` mengumpulkan semua pesan sampai channel tertutup, dan `sort` membuat urutan cetaknya tetap. Pola ini, gandakan untuk setiap pengirim lalu lepas yang asli, muncul lagi di praktik sub-bab 2.5.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan atau gejala', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`borrow of moved value` sesudah `send`',
            '`send` mengambil ownership nilainya',
            'Pakai nilainya sebelum dikirim, atau kirim salinan',
          ],
          [
            'Program menunggu selamanya di `for` atas penerima',
            'Masih ada pengirim yang hidup, sering `tx` asli di `main`',
            '`drop(tx)` sesudah semua salinan dibagikan',
          ],
          [
            '`recv_timeout` memberi `Err(Timeout)`',
            'Channel masih terbuka, tetapi tidak ada pesan dalam waktu itu',
            'Periksa siapa yang masih memegang pengirim',
          ],
          [
            '`recv` atau `recv_timeout` memberi `Err(Disconnected)`',
            'Semua pengirim sudah dilepas',
            'Itu tanda selesai yang normal, berhentilah menerima',
          ],
        ],
      ),
      p(
        'Gejala kedua paling menyulitkan, karena tidak ada pesan, tidak ada panic, programnya hanya diam. Bila program bersamaan berhenti tanpa sebab, cari dua hal, `join` yang menunggu thread yang tidak pernah selesai, dan penerima yang menunggu pengirim yang tidak pernah dilepas.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Lupa melepas `tx` asli sesudah menggandakannya',
            'Semua kasir sudah selesai',
            '`tx` asli masih hidup, sehingga penerima terus menunggu',
          ],
          [
            'Memakai nilai sesudah `send`',
            'Nilainya masih terlihat di kode',
            'Nilainya sudah pindah ke thread penerima',
          ],
          [
            'Mengandalkan urutan pesan dari beberapa pengirim',
            'Urutannya sama di beberapa percobaan',
            'Urutan antar pengirim ditentukan sistem operasi',
          ],
          [
            'Mencoba menggandakan penerima',
            'Pengirim bisa digandakan',
            'Channel `mpsc` hanya punya satu penerima, sesuai namanya',
          ],
        ],
      ),
      p(
        'Kesalahan pertama hampir selalu muncul bersama pola menggandakan pengirim di dalam perulangan. Biasakan menulis `drop(tx)` tepat sesudah perulangan itu, bahkan sebelum menulis kode penerimanya.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Channel memindahkan data dari satu thread ke thread lain. Kadang beberapa thread perlu mengubah data yang sama, misalnya hitungan gelas terjual. Sub-bab 2.4 membahas `Mutex` dan `Arc` untuk berbagi data dengan aman.',
      ),

      references(
        {
          label: 'Transfer Data Between Threads with Message Passing',
          href: 'https://doc.rust-lang.org/stable/book/ch16-02-message-passing.html',
          source: 'The Rust Programming Language',
          note: 'mpsc, send dan recv, ownership pada send, dan beberapa pengirim',
        },
        {
          label: 'Struct Receiver',
          href: 'https://doc.rust-lang.org/stable/std/sync/mpsc/struct.Receiver.html',
          source: 'Rust Standard Library',
          note: 'recv, recv_timeout, serta Timeout dan Disconnected',
        },
      ),
    ],
  ),
  written(
    'mutex-dan-arc',
    'Mutex dan Arc',
    11,
    'Berbagi data yang diubah banyak thread dengan Mutex, lock dan MutexGuard yang melepas kunci saat keluar dari scope, kenapa Rc ditolak E0277 karena tidak Send, Arc sebagai Rc yang aman untuk thread, hitungan yang selalu benar berapa pun thread-nya, serta Mutex yang tercemar sesudah thread pemegang kuncinya panic.',
    [
      p(
        'Setiap barista yang selesai membuat minuman menambah satu ke hitungan gelas terjual hari ini. Ada beberapa barista, masing-masing di thread sendiri, dan semuanya mengubah satu angka yang sama. Channel dari sub-bab 2.3 memindahkan data dari satu thread ke thread lain, tetapi di sini semua thread perlu menyentuh data yang sama.',
      ),
      p(
        'Rust Book menyebut cara ini shared-state concurrency, dan memperingatkan bahwa ia lebih sulit, karena banyak pemilik bisa mengakses data yang sama pada saat yang sama. Alat untuknya adalah `Mutex`, ditambah pasangannya untuk berbagi kepemilikan antar thread, `Arc`. Keduanya mirip `RefCell` dan `Rc` dari Bab 1, dengan satu perbedaan, aman dipakai di banyak thread.',
      ),

      terms(
        {
          term: '`Mutex<T>`',
          meaning:
            'Singkatan dari mutual exclusion. Rust Book menjelaskan bahwa mutex hanya membiarkan satu thread mengakses datanya pada satu waktu. Thread yang ingin mengakses harus mengambil kuncinya lebih dulu, dan thread lain menunggu sampai kunci itu dilepas.',
        },
        {
          term: '`lock` dan `MutexGuard`',
          meaning:
            'Method `lock` menunggu sampai kunci tersedia, lalu mengembalikan `MutexGuard` di dalam `Result`. `MutexGuard` bertindak seperti mutable reference ke datanya, dan saat ia keluar dari scope, kuncinya dilepas otomatis lewat `Drop` dari sub-bab 1.2.',
        },
        {
          term: '`Arc<T>`',
          meaning:
            'Atomically reference counted, `Rc` yang aman dipakai di banyak thread karena hitungannya diperbarui dengan operasi atomic. Rust Book menjelaskan kenapa tidak semua tipe memakai `Arc`, karena keamanan thread punya biaya kecepatan yang hanya layak dibayar bila memang dibutuhkan.',
        },
        {
          term: 'poisoned (tercemar)',
          meaning:
            'Keadaan `Mutex` sesudah sebuah thread panic selagi memegang kuncinya. Data di dalamnya mungkin setengah diubah, sehingga `lock` berikutnya mengembalikan `Err` berisi `PoisonError`, yang tetap bisa dibuka bila pemanggil siap memeriksa datanya.',
        },
      ),

      h2('1. Mutex di satu thread'),
      code(
        'text',
        `
        $ cargo new kas
            Creating binary (application) \`kas\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p('Sebelum memakai banyak thread, lihat cara kerja `Mutex` di satu thread saja.'),
      code(
        'rust',
        `
        use std::sync::Mutex;

        fn main() {
            let gelas_terjual = Mutex::new(5);
            {
                let mut jumlah = gelas_terjual.lock().unwrap();
                *jumlah += 1;
            }
            println!("{gelas_terjual:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running \`target/debug/kas\`
        Mutex { data: 6, poisoned: false, .. }
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`lock` mengambil kunci dan mengembalikan `Result`, yang di-`unwrap`. Hasilnya `MutexGuard`, dan tanda bintang mengikutinya ke angka di dalamnya, seperti `RefCell` di sub-bab 1.4. Kurung kurawal di sekelilingnya bukan hiasan. Saat `jumlah` keluar dari scope di kurung tutup, `MutexGuard` dilepas dan kuncinya ikut dilepas. Cetakan debug menunjukkan isinya kini 6 dan `poisoned: false`.',
      ),

      h2('2. Rc tidak boleh menyeberang thread'),
      p(
        'Tiga barista perlu memiliki `Mutex` yang sama. Dari Bab 1, alat untuk banyak pemilik adalah `Rc`. Coba bagikan dengan `Rc`.',
      ),
      code(
        'rust',
        `
        use std::rc::Rc;
        use std::sync::Mutex;
        use std::thread;

        fn main() {
            let gelas_terjual = Rc::new(Mutex::new(0));
            let mut barista = vec![];

            for _ in 0..3 {
                let gelas_terjual = Rc::clone(&gelas_terjual);
                let tangan = thread::spawn(move || {
                    let mut jumlah = gelas_terjual.lock().unwrap();
                    *jumlah += 1;
                });
                barista.push(tangan);
            }

            for tangan in barista {
                tangan.join().unwrap();
            }
            println!("Gelas terjual {}", *gelas_terjual.lock().unwrap());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
        error[E0277]: \`Rc<std::sync::Mutex<i32>>\` cannot be sent between threads safely
          --> src/main.rs:11:36
           |
        11 |           let tangan = thread::spawn(move || {
           |                        ------------- ^------
           |                        |             |
           |  ______________________|_____________within this \`{closure@src/main.rs:11:36: 11:43}\`
           | |                      |
           | |                      required by a bound introduced by this call
        12 | |             let mut jumlah = gelas_terjual.lock().unwrap();
        13 | |             *jumlah += 1;
        14 | |         });
           | |_________^ \`Rc<std::sync::Mutex<i32>>\` cannot be sent between threads safely
           |
           = help: within \`{closure@src/main.rs:11:36: 11:43}\`, the trait \`Send\` is not implemented for \`Rc<std::sync::Mutex<i32>>\`
        note: required because \`gelas_terjual\` is used within this closure
          --> src/main.rs:12:30
           |
        12 |             let mut jumlah = gelas_terjual.lock().unwrap();
           |                              ^^^^^^^^^^^^^
        note: required by a bound in \`spawn\`
          --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/std/src/thread/functions.rs:125:0

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`kas\` (bin "kas") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0277`, `Rc<Mutex<i32>>` tidak bisa dikirim antar thread dengan aman, dan baris `help` menyebut trait yang kurang, `Send`. Rust Book menjelaskan alasannya. `Rc` mengubah hitungan pemiliknya tanpa perlindungan apa pun, sehingga dua thread yang menggandakan atau melepasnya bersamaan bisa merusak hitungan itu. Hasilnya bisa memory leak atau nilai yang dilepas selagi masih dipakai. Trait `Send` dibahas di sub-bab 2.5.',
      ),

      h2('3. Arc, Rc untuk banyak thread'),
      p(
        'Ganti `Rc` dengan `Arc` dari `std::sync`. Cara pakainya sama persis, `Arc::new` dan `Arc::clone`. Sekalian tambah jumlah barista menjadi sepuluh.',
      ),
      code(
        'rust',
        `
        use std::sync::{Arc, Mutex};
        use std::thread;

        fn main() {
            let gelas_terjual = Arc::new(Mutex::new(0));
            let mut barista = vec![];

            for _ in 0..10 {
                let gelas_terjual = Arc::clone(&gelas_terjual);
                let tangan = thread::spawn(move || {
                    let mut jumlah = gelas_terjual.lock().unwrap();
                    *jumlah += 1;
                });
                barista.push(tangan);
            }

            for tangan in barista {
                tangan.join().unwrap();
            }
            println!("Gelas terjual {}", *gelas_terjual.lock().unwrap());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.16s
             Running \`target/debug/kas\`
        Gelas terjual 10
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Sepuluh thread, masing-masing menambah satu, dan hasilnya selalu 10. Urutan barista mana yang lebih dulu mengambil kunci bisa berbeda setiap kali, tetapi hasil akhirnya tidak, karena `Mutex` memastikan setiap penambahan terjadi satu per satu, tanpa ada dua thread yang membaca angka lama yang sama lalu menimpa hasil satu sama lain.',
      ),
      p(
        'Setiap `Arc::clone` menambah satu pemilik, dan pemilik itu dipindahkan ke thread-nya dengan `move`. Hitungan akhir dibaca sesudah semua `JoinHandle` di-join, sehingga semua penambahan pasti sudah terjadi. Rust Book mencatat kemiripannya dengan Bab 1. `Mutex` memberi interior mutability seperti `RefCell`, dan `Arc` memberi banyak pemilik seperti `Rc`.',
      ),

      h2('Coba sendiri'),
      p(
        'Berapa pemilik `Arc` sesudah semua barista selesai? Cetak `Arc::strong_count` sesudah perulangan `join`, dan tebak dulu angkanya.',
      ),
      code(
        'rust',
        `
        use std::sync::{Arc, Mutex};
        use std::thread;

        fn main() {
            let gelas_terjual = Arc::new(Mutex::new(0));
            let mut barista = vec![];
            for _ in 0..3 {
                let gelas_terjual = Arc::clone(&gelas_terjual);
                barista.push(thread::spawn(move || {
                    *gelas_terjual.lock().unwrap() += 1;
                }));
            }
            for tangan in barista {
                tangan.join().unwrap();
            }
            println!("Gelas terjual {}", *gelas_terjual.lock().unwrap());
            println!(
                "Pemilik sesudah semua selesai {}",
                Arc::strong_count(&gelas_terjual)
            );
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/kas\`
        Gelas terjual 3
        Pemilik sesudah semua selesai 1
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Satu pemilik, `gelas_terjual` di `main`. Setiap salinan yang dipindahkan ke thread dilepas saat thread itu selesai. Program ini juga memperlihatkan bentuk yang lebih ringkas, `*gelas_terjual.lock().unwrap() += 1`, yang mengambil kunci, menambah, dan melepas kunci dalam satu pernyataan karena `MutexGuard` sementara dilepas di akhir pernyataan itu.',
      ),

      h2('Rangkuman'),
      ul(
        '`Mutex` hanya membiarkan satu thread mengakses datanya pada satu waktu. `lock` menunggu kunci dan memberi `MutexGuard`.',
        '`MutexGuard` melepas kunci otomatis saat keluar dari scope. Pinjaman kunci yang singkat membuat thread lain tidak lama menunggu.',
        '`Rc` ditolak `E0277` di thread lain karena tidak `Send`. `Arc` adalah penggantinya dengan cara pakai yang sama.',
        '`Arc<Mutex<T>>` adalah pasangan thread-safe dari `Rc<RefCell<T>>`, banyak pemilik dan isi yang bisa diubah.',
        'Thread yang panic selagi memegang kunci membuat `Mutex` tercemar, dan `lock` berikutnya mengembalikan `Err`.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kas toko disimpan di `Arc<Mutex<u32>>`. Barista mengambil kembalian 20.000 dari kas, lalu terjatuh sebelum sempat mencatatnya, yaitu panic selagi masih memegang kunci. Kasir kemudian membaca isi kas.',
      ),
      code(
        'rust',
        `
        use std::sync::{Arc, Mutex};
        use std::thread;

        fn main() {
            let kas = Arc::new(Mutex::new(100_000));

            let kas_barista = Arc::clone(&kas);
            let barista = thread::spawn(move || {
                let mut isi = kas_barista.lock().unwrap();
                *isi -= 20_000;
                panic!("Barista terjatuh sebelum mencatat kembalian");
            });
            let _ = barista.join();

            let isi = kas.lock().unwrap();
            println!("Isi kas {}", *isi);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running \`target/debug/kas\`

        thread '<unnamed>' (1661) panicked at src/main.rs:11:9:
        Barista terjatuh sebelum mencatat kembalian
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace

        thread 'main' (1599) panicked at src/main.rs:15:26:
        called \`Result::unwrap()\` on an \`Err\` value: PoisonError { .. }
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua panic. Yang pertama dari barista. Yang kedua dari kasir di thread utama, `called Result::unwrap() on an Err value: PoisonError`. Saat barista panic, `MutexGuard`-nya dilepas dan kunci terbuka, tetapi `Mutex` menandai dirinya tercemar. Isi kas mungkin setengah diubah, dan `Mutex` tidak tahu apakah kembaliannya sudah dicatat. Karena itu `lock` berikutnya mengembalikan `Err`, dan `unwrap` mengubahnya menjadi panic.',
      ),
      p(
        'Untuk kas, berhenti total bukan pilihan terbaik. `PoisonError` punya method `into_inner` yang tetap memberikan isinya, sehingga kasir bisa memutuskan sendiri apa yang dilakukan.',
      ),
      code(
        'rust',
        `
        use std::sync::{Arc, Mutex};
        use std::thread;

        fn main() {
            let kas = Arc::new(Mutex::new(100_000));

            let kas_barista = Arc::clone(&kas);
            let barista = thread::spawn(move || {
                let mut isi = kas_barista.lock().unwrap();
                *isi -= 20_000;
                panic!("Barista terjatuh sebelum mencatat kembalian");
            });
            let _ = barista.join();

            match kas.lock() {
                Ok(isi) => println!("Isi kas {}", *isi),
                Err(racun) => {
                    let isi = racun.into_inner();
                    println!("Kas tercemar, angka terakhir {} perlu dihitung ulang", *isi);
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
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/kas\`

        thread '<unnamed>' (1724) panicked at src/main.rs:11:9:
        Barista terjatuh sebelum mencatat kembalian
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        Kas tercemar, angka terakhir 80000 perlu dihitung ulang
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kasir kini tahu bahwa kas tercemar dan angka terakhirnya 80.000, angka yang perlu dihitung ulang karena kembalian tidak sempat dicatat. Mencemari `Mutex` adalah cara Rust memberi tahu bahwa ada sesuatu yang terputus di tengah jalan. `unwrap` pada `lock` masuk akal untuk data yang tidak mungkin rusak setengah, sedangkan data penting seperti uang layak ditangani dengan `match`.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`Rc<std::sync::Mutex<i32>>` `cannot be sent between threads safely`',
            '`Rc` dipindahkan ke thread lain',
            'Ganti dengan `Arc`',
          ],
          [
            '`called Result::unwrap() on an Err value: PoisonError`',
            'Thread lain panic selagi memegang kunci',
            'Tangani `Err` dari `lock`, misalnya dengan `into_inner` lalu periksa datanya',
          ],
          [
            'Program diam atau panic saat mengambil kunci',
            'Thread yang sama meminta kunci lagi selagi `MutexGuard` sebelumnya masih hidup. Dokumentasi `lock` menyebut perilakunya tidak ditentukan, tetapi panggilan kedua tidak akan pernah kembali',
            'Persingkat hidup `MutexGuard` dengan kurung kurawal atau satu pernyataan',
          ],
        ],
      ),
      p(
        'Gejala ketiga adalah deadlock. Rust Book menyebut risikonya mirip reference cycle di Bab 1, karena tidak ditangkap compiler. Ia terjadi saat sebuah thread menunggu kunci yang tidak akan pernah dilepas, misalnya dua thread yang masing-masing memegang satu kunci dan menunggu kunci milik yang lain. Program tidak panic, ia hanya diam.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan `MutexGuard` di variabel sepanjang fungsi',
            'Tidak perlu memanggil `lock` berkali-kali',
            'Kunci dipegang selama itu, dan thread lain menunggu',
          ],
          [
            'Memakai `Rc` untuk berbagi `Mutex` antar thread',
            'Rc sudah biasa dipakai untuk banyak pemilik',
            'Ditolak `E0277`, `Rc` tidak `Send`',
          ],
          [
            'Memakai `Arc` di program satu thread',
            'Terasa lebih aman',
            'Membayar biaya operasi atomic tanpa manfaat',
          ],
          [
            'Selalu memakai `unwrap` pada `lock`',
            'Lock jarang gagal',
            'Mutex yang tercemar menyebarkan panic ke thread lain',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling sering menurunkan manfaat thread. Bila setiap thread memegang kunci hampir sepanjang waktu, thread-thread itu sebenarnya berjalan bergantian, bukan bersamaan. Ambil kunci, ubah data secepatnya, lepaskan.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Compiler tahu `Rc` tidak boleh menyeberang thread dan `Arc` boleh. Pengetahuan itu datang dari dua trait, `Send` dan `Sync`, yang dibahas di sub-bab 2.5 sebelum praktik bab ini.',
      ),

      references(
        {
          label: 'Shared-State Concurrency',
          href: 'https://doc.rust-lang.org/stable/book/ch16-03-shared-state.html',
          source: 'The Rust Programming Language',
          note: 'Mutex, MutexGuard, Rc yang ditolak, Arc, dan risiko deadlock',
        },
        {
          label: 'Struct Mutex',
          href: 'https://doc.rust-lang.org/stable/std/sync/struct.Mutex.html',
          source: 'Rust Standard Library',
          note: 'lock, poisoning, dan PoisonError',
        },
      ),
    ],
  ),
  written(
    'send-sync-dan-praktik',
    'Send, Sync, dan Praktik',
    11,
    'Dua marker trait yang membuat compiler tahu tipe mana yang boleh menyeberang thread, Send untuk memindahkan ownership dan Sync untuk dipinjam banyak thread, RefCell yang ditolak E0277 karena tidak Sync, lalu praktik dapur dengan tiga barista yang berbagi menu lewat Arc, mengirim hasil lewat channel, dan struk yang urutannya tetap walaupun log thread-nya tidak.',
    [
      p(
        'Sepanjang bab ini compiler menolak `Rc` di thread lain dan menerima `Arc`, menolak meminjamkan data ke `thread::spawn` tetapi menerima `move`. Penolakan itu tidak ditulis khusus untuk `Rc` atau untuk `thread::spawn`. Semuanya berasal dari dua trait kecil yang dimiliki atau tidak dimiliki setiap tipe, `Send` dan `Sync`.',
      ),
      p(
        'Rust Book menyebut hal yang menarik tentang bab ini. Hampir semua fitur concurrency yang dibahas, thread, channel, `Mutex`, dan `Arc`, adalah bagian dari standard library, bukan bahasa. Yang tertanam di bahasa hanyalah `Send` dan `Sync`. Sub-bab ini membahas keduanya, lalu memakai semua alat bab ini untuk dapur kasir dengan tiga barista.',
      ),

      terms(
        {
          term: 'marker trait',
          meaning:
            'Trait tanpa method yang hanya menandai sebuah sifat tipe. Compiler membaca tanda itu untuk menentukan apa yang boleh dilakukan dengan tipe tersebut.',
        },
        {
          term: '`Send`',
          meaning:
            'Rust Book menjelaskan bahwa `Send` menandai ownership nilai bertipe itu boleh dipindahkan antar thread. Hampir semua tipe `Send`, dengan pengecualian seperti `Rc`, yang hitungannya bisa rusak bila dua thread mengubahnya bersamaan.',
        },
        {
          term: '`Sync`',
          meaning:
            'Menandai bahwa tipe itu aman dirujuk dari banyak thread. Rust Book merumuskannya, `T` adalah `Sync` bila `&T` adalah `Send`. `RefCell` tidak `Sync`, karena pemeriksaan pinjamnya saat berjalan tidak aman bila dilakukan bersamaan.',
        },
        {
          term: 'otomatis diturunkan',
          meaning:
            'Tipe yang seluruh bagiannya `Send` otomatis `Send`, dan yang seluruh bagiannya `Sync` otomatis `Sync`. Rust Book menyebut mengimplementasikan keduanya secara manual termasuk kode `unsafe`, dan hampir tidak pernah dibutuhkan.',
        },
      ),

      h2('1. Send dan Sync dalam pesan error'),
      code(
        'text',
        `
        $ cargo new dapur
            Creating binary (application) \`dapur\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd dapur
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error `Rc` di sub-bab 2.4 menyebut `Send`. Sekarang coba `Arc<RefCell<T>>`, gabungan yang terasa seperti versi thread dari `Rc<RefCell<T>>` di Bab 1.',
      ),
      code(
        'rust',
        `
        use std::cell::RefCell;
        use std::sync::Arc;
        use std::thread;

        fn main() {
            let catatan = Arc::new(RefCell::new(0));
            let salinan = Arc::clone(&catatan);
            let barista = thread::spawn(move || {
                *salinan.borrow_mut() += 1;
            });
            barista.join().unwrap();
            println!("{}", catatan.borrow());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur v0.1.0 (/home/dimas/belajar-rust/dapur)
        error[E0277]: \`RefCell<i32>\` cannot be shared between threads safely
          --> src/main.rs:8:33
           |
         8 |       let barista = thread::spawn(move || {
           |  ___________________-------------_^
           | |                   |
           | |                   required by a bound introduced by this call
         9 | |         *salinan.borrow_mut() += 1;
        10 | |     });
           | |_____^ \`RefCell<i32>\` cannot be shared between threads safely
           |
           = help: the trait \`Sync\` is not implemented for \`RefCell<i32>\`
           = note: if you want to do aliasing and mutation between multiple threads, use \`std::sync::RwLock\` instead
           = note: required for \`Arc<RefCell<i32>>\` to implement \`Send\`
        note: required because \`salinan\` is used within this closure
          --> src/main.rs:9:10
           |
         9 |         *salinan.borrow_mut() += 1;
           |          ^^^^^^^
        note: required by a bound in \`spawn\`
          --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/std/src/thread/functions.rs:125:0

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`dapur\` (bin "dapur") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0277` lagi, kali ini `RefCell<i32>` tidak bisa dibagi antar thread dengan aman, karena tidak `Sync`. Baris `note` berikutnya menjelaskan rantainya, `Arc<RefCell<i32>>` baru `Send` bila isinya `Sync`. `Arc` sendiri aman dipindahkan, tetapi ia membiarkan banyak thread merujuk isi yang sama, jadi isinya harus aman dirujuk bersamaan. Baris `note` lain menyarankan `RwLock`, sejenis kunci di `std::sync` yang membiarkan banyak pembaca sekaligus.',
      ),
      table(
        ['Tipe', 'Send', 'Sync', 'Pasangannya untuk banyak thread'],
        [
          ['`Rc<T>`', 'Tidak', 'Tidak', '`Arc<T>`'],
          ['`RefCell<T>`', 'Ya, bila `T` Send', 'Tidak', '`Mutex<T>` atau `RwLock<T>`'],
          [
            '`Arc<T>`',
            'Ya, bila `T` Send dan Sync',
            'Ya, bila `T` Send dan Sync',
            'Sudah untuk banyak thread',
          ],
          ['`Mutex<T>`', 'Ya, bila `T` Send', 'Ya, bila `T` Send', 'Sudah untuk banyak thread'],
        ],
      ),

      h2('2. Praktik, dapur tiga barista'),
      p(
        'Pagi ini ada enam pesanan dan tiga barista. Programnya memakai semua alat bab ini. Menu disimpan sekali di `Arc`, karena semua barista hanya membacanya. Pesanan dibagi rata ke tiga barista dan dipindahkan dengan `move`. Setiap barista mengirim hasilnya lewat channel, dan kasir di thread utama menyusun struk.',
      ),
      code(
        'rust',
        `
        use std::collections::BTreeMap;
        use std::sync::{Arc, mpsc};
        use std::thread;

        struct Pesanan {
            nomor: u32,
            kode: &'static str,
            gelas: u32,
        }

        fn main() {
            let menu: BTreeMap<&str, u32> =
                BTreeMap::from([("AM", 15_000), ("KS", 18_000), ("LT", 22_000)]);
            let menu = Arc::new(menu);

            let antrean: Vec<Pesanan> = [
                (1, "LT", 2),
                (2, "AM", 1),
                (3, "KS", 3),
                (4, "LT", 1),
                (5, "AM", 2),
                (6, "KS", 1),
            ]
            .into_iter()
            .map(|(nomor, kode, gelas)| Pesanan { nomor, kode, gelas })
            .collect();

            let (tx, rx) = mpsc::channel();
            let mut bagian: Vec<Vec<Pesanan>> = vec![vec![], vec![], vec![]];
            for (i, pesanan) in antrean.into_iter().enumerate() {
                bagian[i % 3].push(pesanan);
            }

            for (nomor_barista, tugas) in bagian.into_iter().enumerate() {
                let tx = tx.clone();
                let menu = Arc::clone(&menu);
                thread::spawn(move || {
                    for pesanan in tugas {
                        let subtotal = menu[pesanan.kode] * pesanan.gelas;
                        tx.send((pesanan.nomor, nomor_barista + 1, subtotal))
                            .unwrap();
                    }
                });
            }
            drop(tx);

            let mut hasil: Vec<(u32, usize, u32)> = rx.into_iter().collect();
            hasil.sort();
            let mut omzet = 0;
            for (nomor, barista, subtotal) in &hasil {
                println!("Pesanan {nomor} oleh barista {barista}, {subtotal}");
                omzet += subtotal;
            }
            println!("Omzet {omzet}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur v0.1.0 (/home/dimas/belajar-rust/dapur)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.40s
             Running \`target/debug/dapur\`
        Pesanan 1 oleh barista 1, 44000
        Pesanan 2 oleh barista 2, 15000
        Pesanan 3 oleh barista 3, 54000
        Pesanan 4 oleh barista 1, 22000
        Pesanan 5 oleh barista 2, 30000
        Pesanan 6 oleh barista 3, 18000
        Omzet 183000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Beberapa bagiannya baru. Array tuple diubah menjadi `Vec<Pesanan>` dengan `map` dari Rust Menengah 6.2. `enumerate` memasangkan setiap elemen dengan nomor urutnya mulai dari 0, sehingga `i % 3` membagi pesanan bergiliran ke barista 0, 1, dan 2. `menu[pesanan.kode]` mengambil harga dari `BTreeMap` seperti index pada vector, dan seperti index vector, ia panic bila kodenya tidak ada.',
      ),
      p(
        'Yang paling penting ada di akhir. Barista menyelesaikan pesanannya dengan urutan yang tidak bisa ditebak, tetapi struknya selalu sama. Hasil dikumpulkan dengan `collect`, lalu `sort` pada tuple mengurutkan menurut elemen pertamanya, nomor pesanan. Omzet 183.000 dihitung sesudah semua hasil terkumpul. Pola ini, kerjakan bersamaan lalu kumpulkan dan susun di satu tempat, adalah cara membuat program bersamaan yang hasilnya bisa dipercaya.',
      ),

      h2('Coba sendiri'),
      p(
        'Perbaiki program bagian 1 dengan pasangan thread-safe dari `RefCell` menurut tabel di atas. Cara pakainya hanya berbeda di satu method.',
      ),
      code(
        'rust',
        `
        use std::sync::{Arc, Mutex};
        use std::thread;

        fn main() {
            let catatan = Arc::new(Mutex::new(0));
            let salinan = Arc::clone(&catatan);
            let barista = thread::spawn(move || {
                *salinan.lock().unwrap() += 1;
            });
            barista.join().unwrap();
            println!("{}", catatan.lock().unwrap());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur v0.1.0 (/home/dimas/belajar-rust/dapur)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.13s
             Running \`target/debug/dapur\`
        1
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`Mutex` adalah `Sync`, sehingga `Arc<Mutex<i32>>` boleh menyeberang thread. `borrow_mut` diganti `lock().unwrap()`, dan selebihnya sama. Perhatikan bahwa compiler tidak hanya menolak, ia juga menunjuk tipe mana yang kurang dan trait apa yang dibutuhkan.',
      ),

      h2('Rangkuman'),
      ul(
        '`Send` menandai tipe yang ownership-nya boleh dipindahkan antar thread, `Sync` menandai tipe yang boleh dirujuk dari banyak thread.',
        'Tipe otomatis `Send` atau `Sync` bila semua bagiannya begitu. Mengimplementasikannya sendiri termasuk `unsafe`.',
        '`Rc` tidak `Send`, `RefCell` tidak `Sync`. Pasangannya untuk banyak thread adalah `Arc` dan `Mutex`.',
        'Data yang hanya dibaca banyak thread cukup dibagikan dengan `Arc` tanpa `Mutex`.',
        'Kerjakan bersamaan, lalu kumpulkan hasilnya lewat channel dan susun di satu thread supaya keluaran akhirnya tetap.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas ingin melihat barista mana yang sedang bekerja, jadi ia menambahkan satu `println!` di dalam thread barista, tepat sebelum hasil dikirim.',
      ),
      code(
        'rust',
        `
        use std::collections::BTreeMap;
        use std::sync::{Arc, mpsc};
        use std::thread;

        struct Pesanan {
            nomor: u32,
            kode: &'static str,
            gelas: u32,
        }

        fn main() {
            let menu: BTreeMap<&str, u32> =
                BTreeMap::from([("AM", 15_000), ("KS", 18_000), ("LT", 22_000)]);
            let menu = Arc::new(menu);

            let antrean: Vec<Pesanan> = [
                (1, "LT", 2),
                (2, "AM", 1),
                (3, "KS", 3),
                (4, "LT", 1),
                (5, "AM", 2),
                (6, "KS", 1),
            ]
            .into_iter()
            .map(|(nomor, kode, gelas)| Pesanan { nomor, kode, gelas })
            .collect();

            let (tx, rx) = mpsc::channel();
            let mut bagian: Vec<Vec<Pesanan>> = vec![vec![], vec![], vec![]];
            for (i, pesanan) in antrean.into_iter().enumerate() {
                bagian[i % 3].push(pesanan);
            }

            for (nomor_barista, tugas) in bagian.into_iter().enumerate() {
                let tx = tx.clone();
                let menu = Arc::clone(&menu);
                thread::spawn(move || {
                    for pesanan in tugas {
                        let subtotal = menu[pesanan.kode] * pesanan.gelas;
                        println!(
                            "Barista {} selesai pesanan {}",
                            nomor_barista + 1,
                            pesanan.nomor
                        );
                        tx.send((pesanan.nomor, nomor_barista + 1, subtotal))
                            .unwrap();
                    }
                });
            }
            drop(tx);

            let mut hasil: Vec<(u32, usize, u32)> = rx.into_iter().collect();
            hasil.sort();
            let mut omzet = 0;
            for (nomor, barista, subtotal) in &hasil {
                println!("Pesanan {nomor} oleh barista {barista}, {subtotal}");
                omzet += subtotal;
            }
            println!("Omzet {omzet}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling dapur v0.1.0 (/home/dimas/belajar-rust/dapur)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.38s
             Running \`target/debug/dapur\`
        Barista 1 selesai pesanan 1
        Barista 2 selesai pesanan 2
        Barista 1 selesai pesanan 4
        Barista 2 selesai pesanan 5
        Barista 3 selesai pesanan 3
        Barista 3 selesai pesanan 6
        Pesanan 1 oleh barista 1, 44000
        Pesanan 2 oleh barista 2, 15000
        Pesanan 3 oleh barista 3, 54000
        Pesanan 4 oleh barista 1, 22000
        Pesanan 5 oleh barista 2, 30000
        Pesanan 6 oleh barista 3, 18000
        Omzet 183000
        `,
        {
          caption:
            'Dijalankan sungguhan dengan Rust 1.100.1. Urutan baris dari thread bisa berbeda setiap kali dijalankan.',
        },
      ),
      p(
        'Enam baris log muncul dengan urutan yang berbeda setiap kali dijalankan. Saat bab ini ditulis, enam kali percobaan menghasilkan enam urutan yang berbeda. Struk di bawahnya tetap sama, karena ia disusun di thread utama sesudah `sort`. Log seperti ini berguna untuk dilihat manusia saat mencari masalah, tetapi tidak boleh menjadi dasar apa pun yang harus pasti.',
      ),
      p(
        'Kesalahan sungguhan yang sering terjadi adalah menulis struk, laporan, atau file langsung dari dalam thread pekerja, lalu terkejut saat urutannya kacau di hari yang sibuk. Aturannya, thread pekerja mengirim hasil, satu tempat yang menyusun dan menulis. Di program ini tempat itu adalah thread utama, dengan channel sebagai jalannya.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`RefCell<i32>` `cannot be shared between threads safely`',
            'Isi `Arc` tidak `Sync`',
            'Ganti `RefCell` dengan `Mutex` atau `RwLock`',
          ],
          [
            '`required for` `Arc<RefCell<i32>>` `to implement` `Send`',
            '`Arc` hanya `Send` bila isinya `Send` dan `Sync`',
            'Perbaiki tipe isinya, bukan `Arc`-nya',
          ],
          [
            'Struk atau laporan urutannya berubah-ubah',
            'Ditulis langsung dari beberapa thread',
            'Kirim hasil lewat channel, kumpulkan, urutkan, lalu tulis dari satu thread',
          ],
        ],
      ),
      p(
        'Baris `note` pada error `Send` dan `Sync` membaca rantai tipenya dari luar ke dalam. Bacalah sampai baris terakhir untuk menemukan tipe paling dalam yang sebenarnya bermasalah.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengganti `Rc` dengan `Arc` tetapi tetap memakai `RefCell` di dalamnya',
            '`Arc` sudah thread-safe',
            '`Arc` butuh isi yang `Sync`. Ganti `RefCell` dengan `Mutex`',
          ],
          [
            'Membungkus data yang hanya dibaca dengan `Mutex`',
            'Supaya aman',
            'Thread saling menunggu tanpa perlu. `Arc` saja cukup untuk data yang tidak diubah',
          ],
          [
            'Mencetak hasil akhir dari dalam thread pekerja',
            'Paling sedikit kode',
            'Urutannya berubah setiap kali dijalankan',
          ],
          [
            'Mengimplementasikan `Send` sendiri supaya error hilang',
            'Trait biasanya ditulis dengan `impl`',
            'Butuh `unsafe` dan memindahkan tanggung jawab keamanan ke penulis program',
          ],
        ],
      ),
      p(
        'Kesalahan pertama dan kedua adalah dua sisi pertanyaan yang sama, apakah data ini diubah oleh banyak thread? Bila tidak, `Arc` saja. Bila ya, `Arc<Mutex<T>>`. Tabel di bagian 1 menjawab sisanya.',
      ),
      callout(
        'info',
        'Bab berikutnya',
        'Thread cocok untuk pekerjaan yang membutuhkan prosesor. Untuk program yang lebih sering menunggu, misalnya menunggu jaringan atau file, Rust punya async. Bab 3 membahasnya, dimulai dengan memilih crate runtime yang dibutuhkan lewat Dependency Version Gate.',
      ),

      references(
        {
          label: 'Extensible Concurrency with Send and Sync',
          href: 'https://doc.rust-lang.org/stable/book/ch16-04-extensible-concurrency-sync-and-send.html',
          source: 'The Rust Programming Language',
          note: 'Send, Sync, tipe yang otomatis diturunkan, dan implementasi manual yang unsafe',
        },
        {
          label: 'Trait Send',
          href: 'https://doc.rust-lang.org/stable/std/marker/trait.Send.html',
          source: 'Rust Standard Library',
          note: 'Trait Send dan daftar tipe yang tidak memilikinya',
        },
        {
          label: 'Trait Sync',
          href: 'https://doc.rust-lang.org/stable/std/marker/trait.Sync.html',
          source: 'Rust Standard Library',
          note: 'Trait Sync dan hubungannya dengan Send',
        },
      ),
    ],
  ),
];
