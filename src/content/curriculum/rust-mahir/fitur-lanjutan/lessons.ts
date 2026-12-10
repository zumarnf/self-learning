import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Mahir — Chapter 5, five lessons on the advanced features of Rust.
 *
 * Unsafe Rust with raw pointers, unsafe functions, a safe abstraction, extern functions and mutable
 * statics; advanced traits (associated types, operator overloading, fully qualified syntax,
 * supertraits, the newtype pattern); advanced types (type aliases, the never type, dynamically
 * sized types); function pointers and returned closures; and declarative macros. The chapter
 * follows chapter 20 of The Rust Programming Language, retold around the Kopi Pagi cashier. No
 * crate from crates.io is used, and procedural macros are described but not built, as the plan
 * fixed when the category started (planning.md, Rust Mahir table).
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh, which has no network. The
 * extern example links against the C library inside that image. Miri, which the Book recommends
 * for checking unsafe code, needs a nightly toolchain and was not run; the lesson says so.
 */
export const lessons: LessonDraft[] = [
  written(
    'unsafe-rust',
    'Unsafe Rust',
    18,
    'Bahasa kedua di dalam Rust yang tidak memeriksa keamanan memori, lima kemampuan khusus di blok unsafe, raw pointer yang dibuat dengan raw borrow lalu dibaca di dalam unsafe, E0133 saat lupa blok unsafe, abstraksi aman di atas kode unsafe yang meniru split_at_mut, memanggil fungsi C lewat extern, variabel static dan static mut, serta lint yang menolak reference ke static mut di edition 2024.',
    [
      p(
        'Semua kode di jalur ini sejauh ini dijaga compiler. Reference selalu valid, dua mutable reference ke data yang sama ditolak, dan data race antar thread tidak bisa ter-compile. Rust Book menyebut ada bahasa kedua yang tersembunyi di dalam Rust, yang tidak menegakkan jaminan keamanan memori itu. Namanya unsafe Rust.',
      ),
      p(
        'Kenapa bahasa seaman Rust menyediakan pintu seperti ini? Rust Book memberi dua alasan. Pertama, pemeriksaan compiler sengaja berhati-hati, lebih baik menolak program yang sebenarnya benar daripada menerima program yang salah, dan kadang programmer tahu sesuatu yang tidak bisa dibuktikan compiler. Kedua, perangkat keras komputer pada dasarnya tidak aman, dan Rust ingin bisa dipakai untuk pemrograman tingkat rendah seperti berbicara langsung dengan sistem operasi. Sub-bab ini tidak mengajakmu sering memakai unsafe. Tujuannya supaya kamu mengerti apa yang terjadi saat bertemu kode unsafe, dan bagaimana kode itu dijaga supaya tetap aman dipakai orang lain.',
      ),

      terms(
        {
          term: 'unsafe Rust',
          meaning:
            'Bagian bahasa Rust yang memberi lima kemampuan tambahan, yang keamanan memorinya tidak diperiksa compiler. Ditulis di dalam blok `unsafe { ... }`. Rust Book menegaskan bahwa unsafe tidak mematikan borrow checker atau pemeriksaan lain, ia hanya membuka lima kemampuan itu.',
        },
        {
          term: 'raw pointer',
          meaning:
            'Pointer mentah bertipe `*const T` untuk membaca dan `*mut T` untuk mengubah. Berbeda dari reference, raw pointer boleh melanggar aturan peminjaman, tidak dijamin menunjuk ke memori yang valid, boleh null, dan tidak membersihkan apa pun. Membuatnya aman, membacanya butuh `unsafe`.',
        },
        {
          term: 'undefined behavior',
          meaning:
            'Keadaan ketika program melanggar aturan bahasa sehingga hasilnya tidak bisa ditebak sama sekali, bisa tampak benar, bisa menghasilkan angka acak, bisa juga berhenti mendadak. Di Rust yang aman hal ini tidak bisa terjadi. Di dalam blok `unsafe`, mencegahnya menjadi tanggung jawab programmer.',
        },
        {
          term: 'abstraksi aman',
          meaning:
            'Fungsi biasa yang di dalamnya memakai kode unsafe dengan benar, sehingga pemanggilnya tidak perlu menulis `unsafe`. Rust Book menyebut sebagian standard library dibangun dengan cara ini.',
        },
        {
          term: 'FFI',
          meaning:
            'Foreign Function Interface, cara sebuah bahasa memanggil fungsi yang ditulis di bahasa lain. Di Rust diwujudkan dengan kata kunci `extern`.',
        },
        {
          term: '`static`',
          meaning:
            'Variabel global yang hidup sepanjang program dan punya satu alamat tetap di memori. Namanya ditulis huruf besar semua, seperti konstanta. `static mut` adalah versi yang bisa diubah, dan mengakses atau mengubahnya butuh `unsafe`.',
        },
      ),

      h2('1. Lima kemampuan dan raw pointer'),
      p(
        'Rust Book mendaftar lima hal yang hanya boleh dilakukan di dalam blok `unsafe`. Membaca isi raw pointer, memanggil fungsi atau method yang ditandai unsafe, membaca atau mengubah `static mut`, mengimplementasikan trait yang ditandai unsafe, dan mengakses field union. Selain lima itu, semua aturan Rust tetap berlaku di dalam blok `unsafe`, termasuk pemeriksaan reference.',
      ),
      p(
        'Mulai dari raw pointer. Rust punya operator raw borrow, `&raw const` untuk pointer baca dan `&raw mut` untuk pointer ubah. Program berikut membuat keduanya ke variabel stok yang sama, sesuatu yang mustahil dengan reference biasa, karena aturan Rust Dasar sub-bab 4.4 melarang reference baca dan reference ubah ada bersamaan.',
      ),
      code(
        'text',
        `
        $ cargo new kasir-unsafe
            Creating binary (application) \`kasir-unsafe\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd kasir-unsafe
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let mut stok = 12;
            let baca = &raw const stok;
            let ubah = &raw mut stok;

            unsafe {
                *ubah -= 1;
                println!("Stok lewat pointer baca: {}", *baca);
            }
            println!("Stok sekarang: {stok}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-unsafe v0.1.0 (/home/dimas/belajar-rust/kasir-unsafe)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.53s
             Running \`target/debug/kasir-unsafe\`
        Stok lewat pointer baca: 11
        Stok sekarang: 11
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Membuat `baca` dan `ubah` tidak butuh `unsafe`. Rust Book menjelaskan bahwa membuat pointer tidak berbahaya, yang berbahaya adalah mengakses nilai yang ditunjuknya, karena bisa saja nilainya sudah tidak valid. Karena itu `*ubah -= 1` dan `*baca` ditulis di dalam blok `unsafe`. Di sini aman, karena kedua pointer dibuat dari variabel lokal yang masih hidup, tetapi Rust Book mengingatkan bahwa mengubah lewat satu pointer sambil membaca lewat pointer lain bisa menimbulkan data race. Tanda bintang di tipe `*const i32` bukan operator dereference, ia bagian dari nama tipe.',
      ),
      p('Tanpa blok `unsafe`, membaca raw pointer ditolak.'),
      code(
        'rust',
        `
        fn main() {
            let stok = 12;
            let baca = &raw const stok;
            println!("Stok: {}", *baca);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-unsafe v0.1.0 (/home/dimas/belajar-rust/kasir-unsafe)
        error[E0133]: dereference of raw pointer is unsafe and requires unsafe block
         --> src/main.rs:4:26
          |
        4 |     println!("Stok: {}", *baca);
          |                          ^^^^^ dereference of raw pointer
          |
          = note: raw pointers may be null, dangling or unaligned; they can violate aliasing rules and cause data races: all of these are undefined behavior

        For more information about this error, try \`rustc --explain E0133\`.
        error: could not compile \`kasir-unsafe\` (bin "kasir-unsafe") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0133` menyebut dereference raw pointer tidak aman dan butuh blok unsafe. Catatan `note` merangkum alasannya dalam satu kalimat, raw pointer bisa null, menggantung, atau tidak sejajar, bisa melanggar aturan peminjaman dan menimbulkan data race, dan semua itu undefined behavior.',
      ),

      h2('2. Abstraksi aman di atas kode unsafe'),
      p(
        'Kapan unsafe benar-benar dibutuhkan? Rust Book memberi contoh nyata, fungsi `split_at_mut` dari standard library. Kopi Pagi mencatat penjualan per jam dalam satu vector, dan ingin membaginya menjadi dua bagian yang sama-sama bisa diubah, jam pagi dan jam sore. Percobaan pertama memakai Rust biasa.',
      ),
      code(
        'rust',
        `
        fn bagi_dua(penjualan: &mut [u32], tengah: usize) -> (&mut [u32], &mut [u32]) {
            let panjang = penjualan.len();
            assert!(tengah <= panjang);
            (&mut penjualan[..tengah], &mut penjualan[tengah..])
        }

        fn main() {
            let mut penjualan = vec![12, 15, 9, 20, 18, 11];
            let (pagi, sore) = bagi_dua(&mut penjualan, 3);
            pagi[0] += 1;
            sore[0] += 1;
            println!("{penjualan:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-unsafe v0.1.0 (/home/dimas/belajar-rust/kasir-unsafe)
        error[E0499]: cannot borrow \`*penjualan\` as mutable more than once at a time
         --> src/main.rs:4:37
          |
        1 | fn bagi_dua(penjualan: &mut [u32], tengah: usize) -> (&mut [u32], &mut [u32]) {
          |                        - let's call the lifetime of this reference \`'1\`
        ...
        4 |     (&mut penjualan[..tengah], &mut penjualan[tengah..])
          |     --------------------------------^^^^^^^^^-----------
          |     |     |                         |
          |     |     |                         second mutable borrow occurs here
          |     |     first mutable borrow occurs here
          |     returning this value requires that \`*penjualan\` is borrowed for \`'1\`
          |
          = help: use \`.split_at_mut(position)\` to obtain two mutable non-overlapping sub-slices

        For more information about this error, try \`rustc --explain E0499\`.
        error: could not compile \`kasir-unsafe\` (bin "kasir-unsafe") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0499` yang sudah dikenal dari Rust Dasar sub-bab 4.4, dua mutable borrow sekaligus. Rust Book menjelaskan bahwa borrow checker hanya tahu fungsi ini meminjam dari slice yang sama dua kali, dan tidak cukup pintar untuk melihat bahwa kedua bagian tidak saling tumpang tindih. Kita tahu ini aman, compiler tidak. Saran `help` bahkan menunjuk ke `split_at_mut`. Rust Book menulis ulang fungsi itu dengan unsafe, dan versi Kopi Pagi-nya seperti ini.',
      ),
      code(
        'rust',
        `
        use std::slice;

        fn bagi_dua(penjualan: &mut [u32], tengah: usize) -> (&mut [u32], &mut [u32]) {
            let panjang = penjualan.len();
            let ptr = penjualan.as_mut_ptr();
            assert!(tengah <= panjang);

            // SAFETY: tengah is at most panjang, so both halves stay inside the slice
            // and never overlap.
            unsafe {
                (
                    slice::from_raw_parts_mut(ptr, tengah),
                    slice::from_raw_parts_mut(ptr.add(tengah), panjang - tengah),
                )
            }
        }

        fn main() {
            let mut penjualan = vec![12, 15, 9, 20, 18, 11];
            let (pagi, sore) = bagi_dua(&mut penjualan, 3);
            pagi[0] += 1;
            sore[0] += 1;
            println!("Pagi {pagi:?}, sore {sore:?}");

            let (kiri, kanan) = penjualan.split_at_mut(2);
            println!("Versi standard library: {kiri:?} dan {kanan:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-unsafe v0.1.0 (/home/dimas/belajar-rust/kasir-unsafe)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.13s
             Running \`target/debug/kasir-unsafe\`
        Pagi [13, 15, 9], sore [21, 18, 11]
        Versi standard library: [13, 15] dan [9, 21, 18, 11]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Langkahnya mengikuti Rust Book. `as_mut_ptr` mengambil raw pointer ke awal slice. `slice::from_raw_parts_mut` membuat slice dari pointer dan panjang, satu dari awal sepanjang `tengah`, satu lagi dari `ptr.add(tengah)` sepanjang sisanya. Kedua fungsi itu unsafe karena harus percaya bahwa pointer dan panjangnya valid. Yang menjamin validitasnya adalah `assert!` di atas, yang menghentikan program bila `tengah` melewati panjang slice.',
      ),
      code(
        'rust',
        `
            // SAFETY: tengah is at most panjang, so both halves stay inside the slice
            // and never overlap.
            unsafe {
                (
                    slice::from_raw_parts_mut(ptr, tengah),
                    slice::from_raw_parts_mut(ptr.add(tengah), panjang - tengah),
                )
            }
        `,
      ),
      p(
        'Komentar berawalan `SAFETY` adalah kebiasaan yang dianjurkan Rust Book, setiap operasi unsafe diberi penjelasan kenapa aturan keamanannya terpenuhi. Perhatikan juga bahwa `bagi_dua` sendiri tidak ditandai unsafe, dan `main` memanggilnya tanpa blok `unsafe`. Itulah abstraksi aman. Kode unsafe terkurung di satu tempat kecil yang sudah diperiksa, dan pemakainya cukup memanggil fungsi biasa. Baris terakhir memakai `split_at_mut` asli dari standard library, yang dibangun dengan cara yang sama.',
      ),

      h2('3. Memanggil fungsi C'),
      p(
        'Kadang program Rust perlu memanggil kode dari bahasa lain. Rust Book memakai fungsi `abs` dari standard library bahasa C, yang menghasilkan nilai mutlak sebuah angka. Fungsi dari bahasa lain dideklarasikan di blok `unsafe extern "C"`, dan setiap fungsi di dalamnya dianggap unsafe untuk dipanggil, karena Rust tidak bisa memeriksa apakah bahasa lain menaati aturannya.',
      ),
      code(
        'rust',
        `
        unsafe extern "C" {
            fn abs(input: i32) -> i32;
        }

        fn main() {
            let selisih = unsafe { abs(-2_500) };
            println!("Selisih kas menurut C: {selisih}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-unsafe v0.1.0 (/home/dimas/belajar-rust/kasir-unsafe)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/kasir-unsafe\`
        Selisih kas menurut C: 2500
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Selisih kas minus 2.500 menjadi 2.500. Bagian `"C"` menyebut ABI yang dipakai, aturan tingkat rendah tentang cara memanggil fungsi, dan Rust Book menyebut ABI C adalah yang paling umum. Fungsi `abs` tidak menyentuh memori sama sekali dan aman dipanggil dengan angka apa pun. Untuk fungsi seperti itu, Rust Book menunjukkan kata kunci `safe`, sehingga pemanggilannya tidak lagi butuh blok `unsafe`.',
      ),
      code(
        'rust',
        `
        unsafe extern "C" {
            safe fn abs(input: i32) -> i32;
        }

        fn main() {
            println!("Selisih kas menurut C: {}", abs(-2_500));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-unsafe v0.1.0 (/home/dimas/belajar-rust/kasir-unsafe)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/kasir-unsafe\`
        Selisih kas menurut C: 2500
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Rust Book memberi peringatan penting. Menandai fungsi dengan `safe` tidak membuatnya aman. Itu janji programmer kepada Rust, dan menepatinya tetap tanggung jawab programmer.',
      ),

      h2('4. Variabel static'),
      p(
        'Rust mendukung variabel global, yang disebut static. Mirip konstanta dari Rust Dasar sub-bab 2.5, tetapi Rust Book menyebut dua perbedaan. Nilai static punya satu alamat tetap di memori, sedangkan konstanta boleh disalin di setiap tempat ia dipakai. Dan static boleh dibuat bisa diubah dengan `static mut`, yang mengakses atau mengubahnya butuh `unsafe`. Kopi Pagi memakai `static mut` untuk nomor struk yang terus bertambah.',
      ),
      code(
        'rust',
        `
        static NAMA_KAFE: &str = "Kopi Pagi";
        static mut NOMOR_STRUK: u32 = 0;

        /// SAFETY: must only be called from one thread at a time.
        unsafe fn struk_baru() -> u32 {
            unsafe {
                NOMOR_STRUK += 1;
                NOMOR_STRUK
            }
        }

        fn main() {
            println!("{NAMA_KAFE}");
            // SAFETY: main is the only thread in this program.
            unsafe {
                println!("Struk {}", struk_baru());
                println!("Struk {}", struk_baru());
                println!("Nomor terakhir {}", *(&raw const NOMOR_STRUK));
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-unsafe v0.1.0 (/home/dimas/belajar-rust/kasir-unsafe)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/kasir-unsafe\`
        Kopi Pagi
        Struk 1
        Struk 2
        Nomor terakhir 2
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Membaca `NAMA_KAFE` aman, karena tidak bisa diubah. `struk_baru` ditandai `unsafe fn`, dengan komentar dokumentasi `SAFETY` yang menyebut syarat pemanggilnya, hanya boleh dipanggil dari satu thread pada satu waktu. Rust Book menjelaskan alasannya, dua thread yang mengubah variabel global yang sama bisa menimbulkan data race. Di dalam `unsafe fn` pun, operasi unsafe tetap ditulis di blok `unsafe` sendiri supaya bagian berbahayanya tetap kecil. Baris terakhir membaca lewat `&raw const`, dan alasannya terlihat di studi kasus.',
      ),
      p(
        'Untuk program sungguhan dengan banyak thread, Rust Book menyarankan alat dari Bab 2 seperti `Mutex` dan `Arc`, sehingga compiler ikut memeriksa akses dari thread yang berbeda. `static mut` jarang menjadi pilihan terbaik.',
      ),
      table(
        ['Kemampuan unsafe', 'Contoh di sub-bab ini', 'Kenapa compiler tidak bisa memeriksanya'],
        [
          [
            'Membaca raw pointer',
            '`*baca`',
            'Pointer bisa saja tidak menunjuk ke nilai yang valid',
          ],
          [
            'Memanggil fungsi unsafe',
            '`slice::from_raw_parts_mut`, `abs`',
            'Fungsi punya syarat yang harus dijamin pemanggil',
          ],
          [
            'Mengubah `static mut`',
            '`NOMOR_STRUK += 1`',
            'Thread lain bisa mengaksesnya bersamaan',
          ],
          [
            'Mengimplementasikan trait unsafe',
            '`unsafe impl Send for ...`',
            'Janji trait tidak bisa dibuktikan compiler',
          ],
          [
            'Mengakses field union',
            'Tidak dibahas',
            'Rust tidak tahu field mana yang sedang berisi',
          ],
        ],
      ),
      p(
        'Baris keempat menyambung ke sub-bab 2.5. Rust Book menjelaskan bahwa tipe berisi raw pointer tidak otomatis `Send` atau `Sync`, dan menandainya dengan tangan butuh `unsafe impl`, karena hanya programmer yang bisa memastikan tipe itu aman dikirim antar thread. Union terutama dipakai untuk berbicara dengan kode C dan dibahas di Rust Reference.',
      ),

      h2('Coba sendiri'),
      p(
        'Fungsi yang ditandai `unsafe fn` tetap terlihat seperti fungsi biasa. Apa yang terjadi bila fungsi seperti itu dipanggil tanpa blok `unsafe`, walaupun isinya kosong dan jelas tidak berbahaya? Tebak dulu.',
      ),
      code(
        'rust',
        `
        unsafe fn kosongkan_laci() {}

        fn main() {
            kosongkan_laci();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-unsafe v0.1.0 (/home/dimas/belajar-rust/kasir-unsafe)
        error[E0133]: call to unsafe function \`kosongkan_laci\` is unsafe and requires unsafe block
         --> src/main.rs:4:5
          |
        4 |     kosongkan_laci();
          |     ^^^^^^^^^^^^^^^^ call to unsafe function
          |
          = note: consult the function's documentation for information on how to avoid undefined behavior

        For more information about this error, try \`rustc --explain E0133\`.
        error: could not compile \`kasir-unsafe\` (bin "kasir-unsafe") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ditolak dengan `E0133` yang sama, kali ini "call to unsafe function". Compiler tidak melihat isi fungsinya, ia melihat tanda `unsafe` di depannya. Rust Book menjelaskan maknanya, tanda itu berarti fungsi punya syarat yang harus dipenuhi pemanggil. Dengan menulis blok `unsafe`, pemanggil menyatakan sudah membaca dokumentasi fungsi itu dan bertanggung jawab memenuhi syaratnya. Catatan `note` di pesan error menyuruh hal yang sama, baca dokumentasi fungsinya.',
      ),

      h2('Rangkuman'),
      ul(
        'Blok `unsafe` membuka lima kemampuan yang tidak diperiksa compiler, dan semua aturan lain tetap berlaku di dalamnya.',
        'Raw pointer dibuat dengan `&raw const` dan `&raw mut` di kode biasa, tetapi dibaca hanya di dalam `unsafe`, kalau tidak ditolak `E0133`.',
        'Abstraksi aman mengurung kode unsafe di fungsi biasa, dijaga dengan pemeriksaan seperti `assert!` dan dijelaskan dengan komentar `SAFETY`.',
        'Fungsi dari bahasa C dideklarasikan di `unsafe extern "C"`, dan `safe` hanyalah janji programmer.',
        '`static mut` butuh `unsafe` dan dibaca lewat `&raw const`. Untuk banyak thread, `Mutex` dan `Arc` lebih tepat.',
        'Jaga blok `unsafe` sekecil mungkin, karena di sanalah bug memori harus dicari.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menyederhanakan program nomor struk. Ia menghapus fungsi `struk_baru` dan langsung mencetak `NOMOR_STRUK` dengan placeholder bernama, seperti variabel biasa. Semuanya sudah di dalam blok `unsafe`, jadi ia yakin compiler akan menerimanya.',
      ),
      code(
        'rust',
        `
        static mut NOMOR_STRUK: u32 = 0;

        fn main() {
            unsafe {
                NOMOR_STRUK += 1;
                println!("Nomor terakhir {NOMOR_STRUK}");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-unsafe v0.1.0 (/home/dimas/belajar-rust/kasir-unsafe)
        error: creating a shared reference to mutable static
         --> src/main.rs:6:35
          |
        6 |         println!("Nomor terakhir {NOMOR_STRUK}");
          |                                   ^^^^^^^^^^^ shared reference to mutable static
          |
          = note: shared references to mutable statics are dangerous; it's undefined behavior if the static is mutated or if a mutable reference is created for it while the shared reference lives
          = help: use a type that relies on "interior mutability" instead; to read more on this, visit <https://doc.rust-lang.org/reference/interior-mutability.html>
          = note: for more information, see <https://doc.rust-lang.org/edition-guide/rust-2024/static-mut-references.html>
          = note: \`#[deny(static_mut_refs)]\` (part of \`#[deny(rust_2024_compatibility)]\`) on by default

        error: could not compile \`kasir-unsafe\` (bin "kasir-unsafe") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ditolak, walaupun sudah di dalam `unsafe`. Pesannya "creating a shared reference to mutable static", membuat reference baca ke static yang bisa diubah. Dimas tidak menulis tanda `&` sama sekali, tetapi `println!` diam-diam membuat reference ke setiap nilai yang dicetaknya. Rust Book menyebut kasus ini secara khusus, reference yang dibuat tanpa terlihat pun ikut ditolak.',
      ),
      p(
        'Baris terakhir pesan menyebut penyebabnya, lint `static_mut_refs` yang bernilai deny secara bawaan, bagian dari kelompok lint untuk edition 2024. Lint yang bernilai deny bekerja seperti error. Catatan `note` menjelaskan bahayanya, selama reference itu hidup, mengubah static itu adalah undefined behavior. Rust Book memberi dua jalan, membaca lewat raw pointer, atau mematikan lint dengan `#[allow(static_mut_refs)]`. Jalan pertama membuat syarat keamanannya terlihat jelas di kode.',
      ),
      code(
        'rust',
        `
        static mut NOMOR_STRUK: u32 = 0;

        fn main() {
            // SAFETY: main is the only thread in this program.
            unsafe {
                NOMOR_STRUK += 1;
                println!("Nomor terakhir {}", *(&raw const NOMOR_STRUK));
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kasir-unsafe v0.1.0 (/home/dimas/belajar-rust/kasir-unsafe)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/kasir-unsafe\`
        Nomor terakhir 1
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`*(&raw const NOMOR_STRUK)` membuat pointer baca lalu langsung membaca isinya, tanpa reference di tengahnya. Saran `help` di pesan error menunjuk arah yang lebih baik lagi, tipe dengan interior mutability. Untuk variabel global yang bisa diakses banyak thread, itu berarti tipe yang aman dibagi antar thread seperti `Mutex` dari Bab 2, yang membuat `unsafe` tidak diperlukan sama sekali.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`E0133` dereference of raw pointer is unsafe and requires unsafe block',
            'Isi raw pointer dibaca di luar blok `unsafe`',
            'Pastikan pointer valid, lalu baca di dalam blok `unsafe`',
          ],
          [
            '`E0133` call to unsafe function is unsafe and requires unsafe block',
            'Fungsi bertanda `unsafe fn` dipanggil dari kode biasa',
            'Baca syaratnya, penuhi, lalu panggil di dalam blok `unsafe`',
          ],
          [
            '`E0499` cannot borrow as mutable more than once at a time',
            'Dua bagian slice dipinjam mutable dari slice yang sama',
            'Pakai `split_at_mut` dari standard library',
          ],
          [
            'creating a shared reference to mutable static',
            'Reference ke `static mut` dibuat, termasuk diam-diam oleh `println!`',
            'Baca lewat `&raw const`, atau ganti dengan `Mutex`',
          ],
        ],
      ),
      p(
        'Baris ketiga penting. Saat compiler menolak sesuatu yang kamu yakin aman, langkah pertama bukan menulis `unsafe`, melainkan mencari abstraksi aman yang sudah ada. Standard library sudah menyediakan banyak, dan sudah diperiksa banyak orang.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Mengira `unsafe` mematikan borrow checker',
            'Namanya terdengar seperti mematikan semua pemeriksaan',
            'Hanya lima kemampuan yang dibuka, aturan lain tetap diperiksa',
          ],
          [
            'Menaruh seluruh isi fungsi di satu blok `unsafe` besar',
            'Supaya tidak perlu menulis berkali-kali',
            'Tempat mencari bug memori jadi luas, Rust Book menyarankan blok sekecil mungkin',
          ],
          [
            'Memakai `unsafe` untuk mengatasi error borrow checker',
            'Error-nya hilang',
            'Bila analisismu salah, hasilnya undefined behavior yang tidak terlihat sampai program berjalan',
          ],
          [
            'Mengira program unsafe yang berjalan benar pasti aman',
            'Keluarannya sesuai harapan',
            'Undefined behavior bisa tampak benar hari ini dan salah di mesin lain',
          ],
        ],
      ),
      p(
        'Kesalahan keempat adalah alasan Rust Book memperkenalkan Miri, alat resmi yang menjalankan program sambil mendeteksi undefined behavior. Miri butuh toolchain nightly, yang tidak dipasang di lingkungan jalur ini, sehingga Miri tidak dijalankan di sub-bab ini. Rust Book juga mengingatkan bahwa Miri hanya menangkap masalah di kode yang benar-benar dijalankan, jadi tetap perlu test yang baik.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Sub-bab 5.2 kembali ke Rust yang aman, dengan fitur trait yang lebih jauh, associated type, operator seperti tanda tambah untuk tipe sendiri, memilih method yang namanya sama, supertrait, dan newtype untuk melewati orphan rule.',
      ),

      references(
        {
          label: 'Unsafe Rust',
          href: 'https://doc.rust-lang.org/stable/book/ch20-01-unsafe-rust.html',
          source: 'The Rust Programming Language',
          note: 'Lima kemampuan unsafe, raw pointer, split_at_mut, extern, static mut, dan Miri',
        },
        {
          label: 'Function from_raw_parts_mut',
          href: 'https://doc.rust-lang.org/stable/std/slice/fn.from_raw_parts_mut.html',
          source: 'Rust standard library',
          note: 'Syarat keamanan yang harus dipenuhi pemanggil',
        },
      ),
    ],
  ),
  written(
    'trait-lanjutan',
    'Trait Lanjutan',
    18,
    'Associated type yang dipakai trait Iterator dan iterator nomor antrean buatan sendiri, operator tambah untuk tipe Rupiah lewat trait Add beserta parameter generic bawaan, fully qualified syntax untuk memilih method dan fungsi yang namanya sama serta E0790, supertrait yang mewajibkan Display, dan newtype untuk melewati orphan rule yang menolak E0117.',
    [
      p(
        'Di Rust Menengah Bab 4, trait dipakai untuk kemampuan bersama, misalnya `Ringkas` untuk minuman dan kue. Sejak itu, kamu terus memakai trait milik standard library tanpa melihat isinya. `for` bekerja karena trait `Iterator`, tanda tambah pada angka bekerja karena trait `Add`, dan `{}` di `println!` bekerja karena `Display`. Sub-bab ini membuka beberapa fitur trait yang membuat semua itu mungkin, supaya tipe buatan Kopi Pagi bisa ikut memakainya.',
      ),
      p(
        'Rust Book menyebut sebagian besar fitur di bab lanjutan jarang dibutuhkan. Associated type berada di tengah, lebih jarang dari fitur di bab-bab sebelumnya, tetapi lebih sering dari fitur lain di bab ini. Jadi mulailah dari sana.',
      ),

      terms(
        {
          term: 'associated type',
          meaning:
            'Tipe pengganti yang dideklarasikan di dalam trait dengan `type Nama;`, lalu ditentukan oleh setiap implementasi. Contohnya `type Item` di trait `Iterator`, yang menyatakan tipe nilai yang dihasilkan iterator.',
        },
        {
          term: 'operator overloading',
          meaning:
            'Memberi arti operator seperti tanda tambah untuk tipe buatan sendiri, dengan mengimplementasikan trait dari module `std::ops`. Rust Book menegaskan bahwa Rust tidak mengizinkan membuat operator baru, hanya operator yang trait-nya ada di `std::ops`.',
        },
        {
          term: 'parameter generic bawaan',
          meaning:
            'Tipe yang dipakai bila implementasi tidak menyebut tipe lain, ditulis seperti `Add<Rhs = Self>`. Rust Book menyebutnya default type parameter. Dengan itu, `impl Add for Rupiah` berarti menjumlahkan Rupiah dengan Rupiah.',
        },
        {
          term: 'fully qualified syntax',
          meaning:
            'Cara memanggil yang menyebut tipe dan trait sekaligus, `<Tipe as Trait>::fungsi(...)`. Dipakai saat beberapa trait punya fungsi bernama sama dan Rust tidak bisa menebak mana yang dimaksud.',
        },
        {
          term: 'supertrait',
          meaning:
            'Trait yang wajib dimiliki sebuah tipe sebelum tipe itu boleh mengimplementasikan trait lain. Ditulis `trait CetakBingkai: Display`, artinya hanya tipe yang punya `Display` yang boleh punya `CetakBingkai`.',
        },
        {
          term: 'newtype',
          meaning:
            'Tuple struct dengan satu field berisi tipe lain, sehingga tipe lain itu tampil sebagai tipe baru, seperti `struct DaftarPesanan(Vec<String>)`. Istilah dari bahasa Haskell. Rust Book menyebut tidak ada biaya saat berjalan, karena lapisan itu dihapus saat compile.',
        },
      ),

      h2('1. Associated type'),
      p(
        'Definisi trait `Iterator` di standard library, seperti dikutip Rust Book, berisi satu associated type dan satu method wajib, `type Item;` dan `fn next(&mut self) -> Option<Self::Item>;`. `Item` adalah tempat kosong. Setiap tipe yang mengimplementasikan `Iterator` mengisinya dengan tipe nilai yang ia hasilkan. Rust Menengah sub-bab 6.5 sudah memakai bentuk `impl Iterator<Item = String>`, dan sekarang saatnya membuat iterator sendiri. Kopi Pagi butuh pembuat nomor antrean, A-001, A-002, dan seterusnya.',
      ),
      code(
        'text',
        `
        $ cargo new trait-lanjut
            Creating binary (application) \`trait-lanjut\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd trait-lanjut
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        struct NomorAntrean {
            sekarang: u32,
            terakhir: u32,
        }

        impl Iterator for NomorAntrean {
            type Item = String;

            fn next(&mut self) -> Option<Self::Item> {
                if self.sekarang < self.terakhir {
                    self.sekarang += 1;
                    Some(format!("A-{:03}", self.sekarang))
                } else {
                    None
                }
            }
        }

        fn main() {
            let antrean = NomorAntrean {
                sekarang: 0,
                terakhir: 3,
            };
            for nomor in antrean {
                println!("Silakan, {nomor}");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling trait-lanjut v0.1.0 (/home/dimas/belajar-rust/trait-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.15s
             Running \`target/debug/trait-lanjut\`
        Silakan, A-001
        Silakan, A-002
        Silakan, A-003
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`type Item = String;` mengisi tempat kosong itu, dan `next` mengembalikan `Option<Self::Item>`, yang di sini berarti `Option<String>`. Selama nomor belum mencapai batas, `next` mengembalikan `Some` berisi nomor berikutnya. Begitu habis, `None`, dan perulangan `for` berhenti. Hanya dengan satu method itu, `NomorAntrean` bisa dipakai di `for`, dan juga dengan semua method iterator dari Rust Menengah Bab 6 seperti `map` dan `collect`.',
      ),
      p(
        'Kenapa bukan generic, `trait Iterator<T>`? Rust Book menjelaskan bedanya. Dengan generic, satu tipe bisa mengimplementasikan trait berkali-kali, `Iterator<String>` dan `Iterator<u32>` sekaligus, dan setiap kali memanggil `next` kita harus menyebut versi yang mana. Dengan associated type, trait hanya bisa diimplementasikan sekali untuk satu tipe, jadi `Item` dipilih sekali dan tidak perlu disebut lagi di setiap pemanggilan.',
      ),

      h2('2. Tanda tambah untuk Rupiah'),
      p(
        'Kasir Kopi Pagi mulai memakai tipe `Rupiah` supaya harga tidak tertukar dengan angka lain. Coba jumlahkan dua harga dengan tanda tambah, seperti angka biasa.',
      ),
      code(
        'rust',
        `
        struct Rupiah(u32);

        fn main() {
            let latte = Rupiah(22_000);
            let brownies = Rupiah(12_000);
            let subtotal = latte + brownies;
            println!("Subtotal {}", subtotal.0);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling trait-lanjut v0.1.0 (/home/dimas/belajar-rust/trait-lanjut)
        error[E0369]: cannot add \`Rupiah\` to \`Rupiah\`
         --> src/main.rs:6:26
          |
        6 |     let subtotal = latte + brownies;
          |                    ----- ^ -------- Rupiah
          |                    |
          |                    Rupiah
          |
        note: an implementation of \`Add\` might be missing for \`Rupiah\`
         --> src/main.rs:1:1
          |
        1 | struct Rupiah(u32);
          | ^^^^^^^^^^^^^ must implement \`Add\`
        note: the trait \`Add\` must be implemented
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/ops/arith.rs:76:0

        For more information about this error, try \`rustc --explain E0369\`.
        error: could not compile \`trait-lanjut\` (bin "trait-lanjut") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0369`, tidak bisa menambahkan `Rupiah` ke `Rupiah`. Label di bawah kedua sisi menyebut tipe masing-masing, dan catatan `note` menebak penyebabnya dengan tepat, implementasi `Add` mungkin belum ada untuk `Rupiah`. Menulis `Rupiah(latte.0 + brownies.0)` setiap kali memang bisa, tetapi merepotkan. Rust Book menunjukkan bahwa tanda tambah bisa diberi arti untuk tipe sendiri dengan mengimplementasikan trait `Add` dari `std::ops`.',
      ),
      code(
        'rust',
        `
        use std::ops::Add;

        #[derive(Debug, Clone, Copy, PartialEq)]
        struct Rupiah(u32);

        impl Add for Rupiah {
            type Output = Rupiah;

            fn add(self, lain: Rupiah) -> Rupiah {
                Rupiah(self.0 + lain.0)
            }
        }

        struct Persen(u32);

        impl Add<Persen> for Rupiah {
            type Output = Rupiah;

            fn add(self, pajak: Persen) -> Rupiah {
                Rupiah(self.0 + self.0 * pajak.0 / 100)
            }
        }

        fn main() {
            let latte = Rupiah(22_000);
            let brownies = Rupiah(12_000);
            let subtotal = latte + brownies;
            println!("Subtotal {subtotal:?}");

            let total = subtotal + Persen(10);
            println!("Dengan pajak {total:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling trait-lanjut v0.1.0 (/home/dimas/belajar-rust/trait-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/trait-lanjut\`
        Subtotal Rupiah(34000)
        Dengan pajak Rupiah(37400)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`impl Add for Rupiah` membuat `latte + brownies` sah. Di dalamnya, `type Output = Rupiah;` adalah associated type lagi, menyatakan tipe hasil penjumlahan. Rust memanggil method `add` setiap kali melihat tanda tambah di antara dua `Rupiah`. `#[derive(Clone, Copy)]` membuat Rupiah disalin, bukan dipindah, saat dijumlahkan, sama seperti angka biasa.',
      ),
      p(
        'Implementasi kedua lebih menarik. Definisi trait `Add` di standard library, menurut Rust Book, adalah `trait Add<Rhs = Self>`. `Rhs` singkatan dari right hand side, tipe di sisi kanan tanda tambah, dan bawaannya `Self`. Karena itu `impl Add for Rupiah` berarti Rupiah ditambah Rupiah. `impl Add<Persen> for Rupiah` mengganti bawaan itu, sehingga `subtotal + Persen(10)` menambahkan pajak 10 persen, 34.000 menjadi 37.400.',
      ),
      p(
        'Rust Book menyebut dua kegunaan parameter generic bawaan. Pertama, menambah parameter ke trait yang sudah ada tanpa merusak kode lama. Kedua, memberi pilihan untuk kasus khusus yang jarang dibutuhkan kebanyakan pengguna. `Add` termasuk yang kedua, biasanya kita menjumlahkan dua nilai bertipe sama, tetapi trait itu tetap memberi ruang untuk kasus seperti pajak.',
      ),

      h2('3. Method dengan nama yang sama'),
      p(
        'Tidak ada aturan yang melarang dua trait punya method bernama sama, atau tipe punya method sendiri dengan nama yang sama pula. Di Kopi Pagi, satu pesanan bisa dicetak sebagai struk untuk pelanggan dan sebagai label untuk gelas. Keduanya bernama `cetak`, dan `Pesanan` sendiri juga punya `cetak` untuk layar.',
      ),
      code(
        'rust',
        `
        trait Struk {
            fn cetak(&self);
            fn nama_format() -> String;
        }

        trait Label {
            fn cetak(&self);
            fn nama_format() -> String;
        }

        struct Pesanan;

        impl Struk for Pesanan {
            fn cetak(&self) {
                println!("Mencetak struk untuk pelanggan");
            }

            fn nama_format() -> String {
                String::from("struk 58 mm")
            }
        }

        impl Label for Pesanan {
            fn cetak(&self) {
                println!("Mencetak label untuk gelas");
            }

            fn nama_format() -> String {
                String::from("stiker gelas")
            }
        }

        impl Pesanan {
            fn cetak(&self) {
                println!("Menampilkan pesanan di layar");
            }
        }

        fn main() {
            let pesanan = Pesanan;
            pesanan.cetak();
            Struk::cetak(&pesanan);
            Label::cetak(&pesanan);

            println!("{}", <Pesanan as Struk>::nama_format());
            println!("{}", <Pesanan as Label>::nama_format());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling trait-lanjut v0.1.0 (/home/dimas/belajar-rust/trait-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/trait-lanjut\`
        Menampilkan pesanan di layar
        Mencetak struk untuk pelanggan
        Mencetak label untuk gelas
        struk 58 mm
        stiker gelas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`pesanan.cetak()` memanggil method milik `Pesanan` sendiri. Rust Book menyebut compiler memilih method yang langsung diimplementasikan pada tipe itu bila tidak ada keterangan lain. `Struk::cetak(&pesanan)` dan `Label::cetak(&pesanan)` menyebut trait-nya, dan karena method itu menerima `&self`, Rust tahu tipe mana yang dimaksud dari argumennya.',
      ),
      p(
        'Fungsi tanpa `self` lain cerita. `nama_format` tidak menerima `self`, jadi tidak ada argumen yang memberi petunjuk tipe. Untuk itu dipakai fully qualified syntax, `<Pesanan as Struk>::nama_format()`, yang dibaca "fungsi `nama_format` dari trait `Struk` seperti yang diimplementasikan untuk `Pesanan`". Bagaimana kalau kita mencoba cara pendek seperti tadi?',
      ),
      code(
        'rust',
        `
        trait Struk {
            fn cetak(&self);
            fn nama_format() -> String;
        }

        trait Label {
            fn cetak(&self);
            fn nama_format() -> String;
        }

        struct Pesanan;

        impl Struk for Pesanan {
            fn cetak(&self) {
                println!("Mencetak struk untuk pelanggan");
            }

            fn nama_format() -> String {
                String::from("struk 58 mm")
            }
        }

        impl Label for Pesanan {
            fn cetak(&self) {
                println!("Mencetak label untuk gelas");
            }

            fn nama_format() -> String {
                String::from("stiker gelas")
            }
        }

        impl Pesanan {
            fn cetak(&self) {
                println!("Menampilkan pesanan di layar");
            }
        }

        fn main() {
            let pesanan = Pesanan;
            pesanan.cetak();
            Struk::cetak(&pesanan);
            Label::cetak(&pesanan);

            println!("{}", Struk::nama_format());
            println!("{}", <Pesanan as Label>::nama_format());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling trait-lanjut v0.1.0 (/home/dimas/belajar-rust/trait-lanjut)
        error[E0790]: cannot call associated function on trait without specifying the corresponding \`impl\` type
          --> src/main.rs:45:20
           |
         3 |     fn nama_format() -> String;
           |     --------------------------- \`Struk::nama_format\` defined here
        ...
        45 |     println!("{}", Struk::nama_format());
           |                    ^^^^^^^^^^^^^^^^^^^^ cannot call associated function of trait
           |
        help: use the fully-qualified path to the only available implementation
           |
        45 |     println!("{}", <Pesanan as Struk>::nama_format());
           |                    +++++++++++      +

        For more information about this error, try \`rustc --explain E0790\`.
        error: could not compile \`trait-lanjut\` (bin "trait-lanjut") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0790`, tidak bisa memanggil fungsi milik trait tanpa menyebut tipe implementasinya. Rust Book menjelaskan alasannya, tipe lain bisa saja mengimplementasikan `Struk` juga, jadi `Struk::nama_format()` tidak menyebut versi mana yang dimaksud. Saran `help` langsung memberikan bentuk lengkapnya. Rust Book menambahkan bahwa bentuk lengkap ini boleh dipakai di mana saja, tetapi bagian yang bisa ditebak Rust boleh dihilangkan, jadi bentuk panjang hanya perlu saat ada nama yang bentrok.',
      ),

      h2('4. Supertrait'),
      p(
        'Kadang sebuah trait butuh kemampuan trait lain. Kopi Pagi ingin mencetak nama menu di dalam bingkai bintang untuk papan promo. Untuk menggambar bingkai, panjang teksnya harus diketahui, dan teks itu didapat dari `Display`. Rust Book menyebut trait yang dibutuhkan itu supertrait.',
      ),
      code(
        'rust',
        `
        use std::fmt;

        trait CetakBingkai: fmt::Display {
            fn cetak_bingkai(&self) {
                let isi = self.to_string();
                let panjang = isi.len();
                println!("{}", "*".repeat(panjang + 4));
                println!("* {isi} *");
                println!("{}", "*".repeat(panjang + 4));
            }
        }

        struct Menu {
            nama: String,
            harga: u32,
        }

        impl fmt::Display for Menu {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                write!(f, "{} {}", self.nama, self.harga)
            }
        }

        impl CetakBingkai for Menu {}

        fn main() {
            let latte = Menu {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            latte.cetak_bingkai();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling trait-lanjut v0.1.0 (/home/dimas/belajar-rust/trait-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/trait-lanjut\`
        ***************
        * Latte 22000 *
        ***************
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`trait CetakBingkai: fmt::Display` berarti setiap tipe yang mengimplementasikan `CetakBingkai` wajib juga mengimplementasikan `Display`. Karena dijamin begitu, default method `cetak_bingkai` boleh memanggil `self.to_string()`, method yang otomatis dimiliki setiap tipe ber-`Display`. `impl CetakBingkai for Menu {}` kosong, karena satu-satunya method sudah punya isi bawaan. `Display` untuk `Menu` ditulis dengan `write!`, seperti di Rust Menengah sub-bab 4.4.',
      ),
      table(
        ['Fitur', 'Bentuknya', 'Dipakai saat'],
        [
          [
            'Associated type',
            '`type Item = String;`',
            'Trait butuh satu tipe yang dipilih setiap implementasi, sekali saja',
          ],
          [
            'Parameter generic bawaan',
            '`Add<Rhs = Self>`',
            'Sebagian besar implementasi memakai tipe yang sama, sebagian kecil tidak',
          ],
          [
            'Fully qualified syntax',
            '`<Pesanan as Struk>::nama_format()`',
            'Nama fungsi bentrok dan Rust tidak bisa menebak',
          ],
          ['Supertrait', '`trait CetakBingkai: Display`', 'Trait butuh kemampuan trait lain'],
          [
            'Newtype',
            '`struct DaftarPesanan(Vec<String>)`',
            'Ingin mengimplementasikan trait luar untuk tipe luar',
          ],
        ],
      ),
      p(
        'Baris terakhir dibahas di studi kasus, karena ia menjawab satu error yang hampir pasti ditemui setiap orang yang menulis `Display` untuk koleksi.',
      ),

      h2('Coba sendiri'),
      p(
        'Hapus implementasi `Display` untuk `Menu` dari program bagian 4, tetapi biarkan `impl CetakBingkai for Menu {}`. Di mana compiler akan protes, di `impl` itu atau di baris yang memanggil `cetak_bingkai`? Tebak dulu.',
      ),
      code(
        'rust',
        `
        use std::fmt;

        trait CetakBingkai: fmt::Display {
            fn cetak_bingkai(&self) {
                let isi = self.to_string();
                let panjang = isi.len();
                println!("{}", "*".repeat(panjang + 4));
                println!("* {isi} *");
                println!("{}", "*".repeat(panjang + 4));
            }
        }

        struct Menu {
            nama: String,
            harga: u32,
        }

        impl CetakBingkai for Menu {}

        fn main() {
            let latte = Menu {
                nama: String::from("Latte"),
                harga: 22_000,
            };
            latte.cetak_bingkai();
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling trait-lanjut v0.1.0 (/home/dimas/belajar-rust/trait-lanjut)
        error[E0277]: \`Menu\` doesn't implement \`std::fmt::Display\`
          --> src/main.rs:18:23
           |
        18 | impl CetakBingkai for Menu {}
           |                       ^^^^ unsatisfied trait bound
           |
        help: the trait \`std::fmt::Display\` is not implemented for \`Menu\`
          --> src/main.rs:13:1
           |
        13 | struct Menu {
           | ^^^^^^^^^^^
        note: required by a bound in \`CetakBingkai\`
          --> src/main.rs:3:21
           |
         3 | trait CetakBingkai: fmt::Display {
           |                     ^^^^^^^^^^^^ required by this bound in \`CetakBingkai\`

        error[E0277]: \`Menu\` doesn't implement \`std::fmt::Display\`
          --> src/main.rs:25:11
           |
        25 |     latte.cetak_bingkai();
           |           ^^^^^^^^^^^^^ unsatisfied trait bound
           |
        help: the trait \`std::fmt::Display\` is not implemented for \`Menu\`
          --> src/main.rs:13:1
           |
        13 | struct Menu {
           | ^^^^^^^^^^^
        note: required by a bound in \`CetakBingkai::cetak_bingkai\`
          --> src/main.rs:3:21
           |
         3 | trait CetakBingkai: fmt::Display {
           |                     ^^^^^^^^^^^^ required by this bound in \`CetakBingkai::cetak_bingkai\`
         4 |     fn cetak_bingkai(&self) {
           |

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`trait-lanjut\` (bin "trait-lanjut") due to 2 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Di keduanya. Error pertama menunjuk `impl CetakBingkai for Menu`, karena syarat supertrait tidak terpenuhi, dan catatan `note` menunjuk tempat syarat itu ditulis, `fmt::Display` sesudah titik dua di definisi trait. Error kedua menunjuk pemanggilan `cetak_bingkai`. Perbaikannya satu, implementasikan `Display` untuk `Menu`, dan kedua error hilang bersamaan.',
      ),

      h2('Rangkuman'),
      ul(
        'Associated type adalah tempat kosong di trait yang diisi setiap implementasi, seperti `type Item` di `Iterator`.',
        'Mengimplementasikan `Iterator` cukup dengan `next`, dan semua method iterator lain ikut tersedia.',
        'Trait dari `std::ops` seperti `Add` memberi arti operator untuk tipe sendiri, dan `Add<Rhs = Self>` memakai parameter generic bawaan.',
        'Fully qualified syntax `<Tipe as Trait>::fungsi()` memilih fungsi yang namanya bentrok, terutama fungsi tanpa `self`, kalau tidak ditolak `E0790`.',
        'Supertrait mewajibkan trait lain lebih dulu, dan method trait boleh memakai kemampuan supertrait-nya.',
        'Newtype menaruh tipe luar di dalam tipe lokal supaya trait luar bisa diimplementasikan.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina ingin daftar pesanan tercetak rapi dengan `{}`, bukan dengan `{:?}` yang menampilkan tanda kutip. Ia menulis `Display` langsung untuk `Vec<String>`.',
      ),
      code(
        'rust',
        `
        use std::fmt;

        impl fmt::Display for Vec<String> {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                write!(f, "[{}]", self.join(", "))
            }
        }

        fn main() {
            let pesanan = vec![String::from("Latte"), String::from("Brownies")];
            println!("Pesanan: {pesanan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling trait-lanjut v0.1.0 (/home/dimas/belajar-rust/trait-lanjut)
        error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate
         --> src/main.rs:3:1
          |
        3 | impl fmt::Display for Vec<String> {
          | ^^^^^^^^^^^^^^^^^^^^^^-----------
          |                       |
          |                       \`Vec\` is not defined in the current crate
          |
          = note: impl doesn't have any local type before any uncovered type parameters
          = note: for more information see https://doc.rust-lang.org/reference/items/implementations.html#orphan-rules
          = note: define and implement a trait or new type instead

        For more information about this error, try \`rustc --explain E0117\`.
        error: could not compile \`trait-lanjut\` (bin "trait-lanjut") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0117`, hanya trait yang didefinisikan di crate ini yang boleh diimplementasikan untuk tipe dari luar crate. Inilah orphan rule dari Rust Menengah sub-bab 4.2. `Display` milik standard library, `Vec` juga milik standard library, dan Rina tidak memiliki keduanya. Kalau aturan ini tidak ada, dua crate berbeda bisa sama-sama menulis `Display` untuk `Vec<String>`, dan Rust tidak tahu mana yang harus dipakai. Catatan terakhir di pesan error sudah menyebut jalan keluarnya, buat trait sendiri atau tipe baru.',
      ),
      p(
        'Rust Book memilih tipe baru, yaitu newtype. Masukkan `Vec<String>` ke tuple struct milik sendiri, lalu implementasikan `Display` untuk tuple struct itu.',
      ),
      code(
        'rust',
        `
        use std::fmt;

        struct DaftarPesanan(Vec<String>);

        impl fmt::Display for DaftarPesanan {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                write!(f, "[{}]", self.0.join(", "))
            }
        }

        fn main() {
            let pesanan = DaftarPesanan(vec![String::from("Latte"), String::from("Brownies")]);
            println!("Pesanan: {pesanan}");
            println!("Jumlah item: {}", pesanan.0.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling trait-lanjut v0.1.0 (/home/dimas/belajar-rust/trait-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.12s
             Running \`target/debug/trait-lanjut\`
        Pesanan: [Latte, Brownies]
        Jumlah item: 2
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`DaftarPesanan` adalah tipe lokal, jadi `Display` boleh diimplementasikan untuknya. Isinya diakses dengan `self.0`, field pertama tuple struct dari Rust Dasar sub-bab 5.1. Rust Book menyebut kelemahannya, tipe baru tidak otomatis punya method tipe di dalamnya, sehingga `len` harus dipanggil lewat `pesanan.0.len()`. Kalau ingin semua method `Vec` tersedia langsung, Rust Book menyarankan mengimplementasikan `Deref` dari sub-bab 1.2. Kalau justru ingin membatasi apa yang bisa dilakukan, tulis hanya method yang diperlukan.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`E0790` cannot call associated function on trait without specifying the corresponding `impl` type',
            'Fungsi tanpa `self` dipanggil lewat nama trait saja',
            'Pakai `<Tipe as Trait>::fungsi()`',
          ],
          [
            "`E0277` doesn't implement `std::fmt::Display` di `impl` trait",
            'Syarat supertrait belum dipenuhi',
            'Implementasikan supertrait-nya lebih dulu',
          ],
          [
            '`E0117` only traits defined in the current crate can be implemented for types defined outside of the crate',
            'Trait luar diimplementasikan untuk tipe luar, melanggar orphan rule',
            'Taruh tipe luar di dalam newtype',
          ],
          [
            '`E0369` cannot add `Rupiah` to `Rupiah`',
            'Tanda tambah dipakai pada tipe yang belum mengimplementasikan `Add`',
            'Implementasikan `Add` dengan `type Output`',
          ],
        ],
      ),
      p(
        'Baris keempat adalah error pertama yang akan kamu temui setiap kali membuat tipe angka sendiri seperti `Rupiah`. Tipe baru tidak mewarisi operator dari tipe di dalamnya, setiap operator harus diberikan lewat trait-nya masing-masing, `Sub` untuk tanda kurang, `Mul` untuk tanda kali, dan seterusnya.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Membuat trait generic padahal hanya butuh satu tipe per implementasi',
            'Generic sudah dikenal sejak Rust Menengah',
            'Pemanggil harus menyebut tipe berulang kali, associated type lebih ringkas',
          ],
          [
            'Memberi arti operator yang mengejutkan',
            'Bisa dilakukan',
            'Pembaca mengira tanda tambah berarti menjumlahkan, jadi beri arti yang sesuai',
          ],
          [
            'Mengira `Struk::nama_format()` cukup karena hanya ada satu implementasi',
            'Saat ini memang hanya satu',
            'Rust tetap menolak dengan `E0790`, karena implementasi lain bisa ditambahkan kapan saja',
          ],
          [
            'Menyerah saat bertemu `E0117`',
            'Terdengar seperti larangan mutlak',
            'Newtype selalu bisa dipakai dan tanpa biaya saat berjalan',
          ],
        ],
      ),
      p(
        'Kesalahan kedua soal gaya, bukan compiler. Rust Book menekankan bahwa hanya operator di `std::ops` yang bisa diberi arti baru. Kalau kamu memberi `Rupiah` tanda tambah, pastikan hasilnya memang terasa seperti menjumlahkan uang.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Newtype juga berguna di luar urusan trait. Sub-bab 5.3 memakainya untuk mencegah gram tertukar dengan mililiter, lalu membahas type alias, tipe never, dan tipe yang ukurannya tidak diketahui saat compile, termasuk alasan trait object harus di balik pointer yang dijanjikan sub-bab 4.1.',
      ),

      references(
        {
          label: 'Advanced Traits',
          href: 'https://doc.rust-lang.org/stable/book/ch20-02-advanced-traits.html',
          source: 'The Rust Programming Language',
          note: 'Associated type, Add dan parameter generic bawaan, fully qualified syntax, supertrait, dan newtype',
        },
        {
          label: 'Trait Add',
          href: 'https://doc.rust-lang.org/stable/std/ops/trait.Add.html',
          source: 'Rust standard library',
          note: 'Definisi Add dengan Rhs bawaan Self dan associated type Output',
        },
      ),
    ],
  ),
  written(
    'tipe-lanjutan',
    'Tipe Lanjutan',
    16,
    'Type alias untuk tipe panjang dan untuk Result dengan error tetap, tipe never yang dimiliki continue, panic, dan loop tanpa akhir, fungsi yang tidak pernah kembali, dynamically sized type seperti str yang harus selalu di balik pointer beserta alasan trait object butuh Box, trait Sized dan batas Sized dengan tanda tanya, serta newtype yang mencegah gram tertukar dengan mililiter, hal yang tidak bisa dilakukan type alias.',
    [
      p(
        'Sejak Rust Dasar, kamu sudah menulis banyak tipe, `u32`, `String`, `&str`, `Option<T>`, sampai `Box<dyn Ringkas>` di sub-bab 4.1. Rust Book menyebut beberapa sudut sistem tipe Rust sudah disinggung tetapi belum dibahas. Sub-bab ini membahas empat di antaranya, dan setiap sudut menjawab satu pertanyaan yang mungkin pernah terlintas.',
      ),
      p(
        'Bagaimana memberi nama pendek untuk tipe yang panjang? Kenapa arm `match` yang berisi `continue` tidak membuat tipe hasilnya kacau? Kenapa `str` hampir selalu muncul sebagai `&str`? Dan kenapa sub-bab 4.1 berkata trait object harus di balik pointer? Jawaban keempatnya ada di sini, dan studi kasusnya menunjukkan kapan sebuah nama tipe saja tidak cukup untuk mencegah bug.',
      ),

      terms(
        {
          term: 'type alias',
          meaning:
            'Nama lain untuk tipe yang sudah ada, ditulis dengan kata kunci `type`, misalnya `type Gram = u32;`. Rust Book menegaskan bahwa alias bukan tipe baru. `Gram` dan `u32` adalah tipe yang sama persis bagi compiler.',
        },
        {
          term: 'tipe never',
          meaning:
            'Tipe khusus bernama `!` yang tidak punya nilai sama sekali. Rust Book menyebutnya never karena ia menempati posisi tipe hasil untuk fungsi yang tidak pernah kembali. Ekspresi bertipe `!` bisa dianggap bertipe apa pun.',
        },
        {
          term: 'diverging function',
          meaning:
            'Fungsi yang tipe hasilnya `!`, artinya tidak pernah kembali ke pemanggilnya, misalnya karena selalu panic. Rust Dasar sub-bab 5.5 sudah memakai kata diverge untuk blok `else` milik `let else`.',
        },
        {
          term: 'dynamically sized type',
          meaning:
            'Tipe yang ukurannya baru diketahui saat program berjalan, disingkat DST. Contohnya `str` dan `dyn Trait`. Aturan emasnya menurut Rust Book, nilai DST harus selalu diletakkan di balik pointer.',
        },
        {
          term: '`Sized`',
          meaning:
            'Trait yang otomatis dimiliki setiap tipe yang ukurannya diketahui saat compile. Setiap parameter generic diam-diam diberi batas `Sized`, dan `?Sized` melonggarkan batas itu.',
        },
      ),

      h2('1. Type alias'),
      p(
        "Rust Book menyebut kegunaan utama type alias adalah mengurangi pengulangan. Kopi Pagi menyimpan daftar tugas pembukaan kafe sebagai closure di dalam Box, dengan tipe `Box<dyn Fn() -> String + Send + 'static>`. Tipe sepanjang itu melelahkan ditulis berulang kali dan mudah salah ketik. Begitu juga fungsi pencarian yang selalu mengembalikan `Result` dengan error berupa `String`.",
      ),
      code(
        'text',
        `
        $ cargo new tipe-lanjut
            Creating binary (application) \`tipe-lanjut\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd tipe-lanjut
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        use std::collections::HashMap;

        type Tugas = Box<dyn Fn() -> String + Send + 'static>;
        type Hasil<T> = Result<T, String>;

        fn tugas_pembuka() -> Tugas {
            Box::new(|| String::from("Nyalakan mesin espresso"))
        }

        fn cari_harga(menu: &HashMap<&str, u32>, nama: &str) -> Hasil<u32> {
            match menu.get(nama) {
                Some(harga) => Ok(*harga),
                None => Err(format!("{nama} tidak ada di menu")),
            }
        }

        fn main() {
            let daftar: Vec<Tugas> = vec![tugas_pembuka(), Box::new(|| String::from("Isi biji kopi"))];
            for tugas in &daftar {
                println!("Tugas: {}", tugas());
            }

            let menu = HashMap::from([("Latte", 22_000), ("Americano", 18_000)]);
            println!("{:?}", cari_harga(&menu, "Latte"));
            println!("{:?}", cari_harga(&menu, "Matcha"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling tipe-lanjut v0.1.0 (/home/dimas/belajar-rust/tipe-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.27s
             Running \`target/debug/tipe-lanjut\`
        Tugas: Nyalakan mesin espresso
        Tugas: Isi biji kopi
        Ok(22000)
        Err("Matcha tidak ada di menu")
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        "`type Tugas = ...;` memberi nama `Tugas` untuk tipe panjang itu, dan sejak itu `Tugas` bisa dipakai di tipe hasil fungsi maupun di `Vec<Tugas>`. Rust Book menyarankan memilih nama yang menyampaikan maksud, dan nama yang baik membuat kode lebih mudah dibaca. Bagian `+ Send + 'static` menyatakan closure itu boleh dikirim ke thread lain dan tidak meminjam apa pun yang berumur pendek, dua hal dari Bab 2 dan Rust Menengah sub-bab 4.5.",
      ),
      p(
        '`type Hasil<T> = Result<T, String>;` adalah alias dengan parameter generic. Rust Book menunjukkan bahwa standard library melakukan hal yang sama, module `std::io` punya alias `Result<T>` yang berarti `Result<T, std::io::Error>`, sehingga semua fungsi input dan output tidak perlu menulis jenis error-nya berulang kali. Karena alias hanyalah nama lain, `Hasil<u32>` tetap `Result` biasa, dan semua method `Result` serta operator tanda tanya bisa dipakai.',
      ),

      h2('2. Tipe never'),
      p(
        'Di Rust Dasar sub-bab 3.5, praktik kasir menyebut bentuk yang dipakai Rust Book saat teks gagal diubah menjadi angka dengan `parse`, yaitu `Err(_) => continue`. Rust Book kini mengajukan pertanyaan yang dulu dilewati. Arm `Ok` menghasilkan angka, lalu arm `Err` menghasilkan apa? Arm `match` harus menghasilkan tipe yang sama, jadi bagaimana `continue` bisa diterima?',
      ),
      code(
        'rust',
        `
        fn tutup_kasir(alasan: &str) -> ! {
            panic!("Kasir ditutup: {alasan}");
        }

        fn main() {
            let masukan = ["22000", "dua puluh", "18000"];
            let mut total = 0;

            for teks in masukan {
                let harga: u32 = match teks.parse() {
                    Ok(angka) => angka,
                    Err(_) => {
                        println!("{teks} bukan angka, dilewati");
                        continue;
                    }
                };
                total += harga;
            }
            println!("Total {total}");

            if total > 30_000 {
                tutup_kasir("laci sudah penuh");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling tipe-lanjut v0.1.0 (/home/dimas/belajar-rust/tipe-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/tipe-lanjut\`
        dua puluh bukan angka, dilewati
        Total 40000

        thread 'main' (636) panicked at src/main.rs:2:5:
        Kasir ditutup: laci sudah penuh
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Jawabannya tipe never, ditulis `!`. Rust Book menjelaskan bahwa `continue` bertipe `!`. Saat menghitung tipe `harga`, Rust melihat arm pertama bertipe `u32` dan arm kedua bertipe `!`. Karena `!` tidak pernah punya nilai, Rust menyimpulkan tipe `harga` adalah `u32`. Secara resmi, ekspresi bertipe `!` bisa diubah menjadi tipe apa pun. Masuk akal, karena arm itu tidak pernah benar-benar memberikan nilai ke `harga`, ia melompat ke putaran berikutnya.',
      ),
      p(
        'Fungsi `tutup_kasir` ditulis dengan tipe hasil `!`, dibaca "tutup_kasir mengembalikan never". Isinya `panic!`, yang menurut Rust Book juga bertipe `!`, karena tidak menghasilkan nilai dan menghentikan program. Total 40.000 melewati batas, jadi kasir ditutup dengan panic. Rust Book juga menyebut `loop` tanpa `break` bertipe `!`, karena perulangannya tidak pernah selesai. Begitu ada `break`, tipenya bukan `!` lagi.',
      ),

      h2('3. str dan tipe yang ukurannya tidak diketahui'),
      p(
        'Rust perlu tahu berapa byte memori untuk setiap nilai saat compile. Rust Book lalu menunjuk satu tipe yang sudah dipakai sepanjang jalur ini tetapi jarang disebut sendirian, yaitu `str`, bukan `&str`. Panjang teks bisa berapa saja, jadi ukuran `str` baru diketahui saat program berjalan. Apa yang terjadi bila kita membuat variabel bertipe `str` langsung?',
      ),
      code(
        'rust',
        `
        fn main() {
            let sapaan: str = "Selamat pagi";
            println!("{sapaan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling tipe-lanjut v0.1.0 (/home/dimas/belajar-rust/tipe-lanjut)
        error[E0308]: mismatched types
         --> src/main.rs:2:23
          |
        2 |     let sapaan: str = "Selamat pagi";
          |                 ---   ^^^^^^^^^^^^^^ expected \`str\`, found \`&str\`
          |                 |
          |                 expected due to this

        error[E0277]: the size for values of type \`str\` cannot be known at compilation time
         --> src/main.rs:2:9
          |
        2 |     let sapaan: str = "Selamat pagi";
          |         ^^^^^^ doesn't have a size known at compile-time
          |
          = help: the trait \`Sized\` is not implemented for \`str\`
          = note: all local variables must have a statically known size
        help: consider borrowing here
          |
        2 |     let sapaan: &str = "Selamat pagi";
          |                 +

        error[E0277]: the size for values of type \`str\` cannot be known at compilation time
         --> src/main.rs:3:15
          |
        3 |     println!("{sapaan}");
          |               ^^^^^^^^ doesn't have a size known at compile-time
          |
          = help: the trait \`Sized\` is not implemented for \`str\`

        Some errors have detailed explanations: E0277, E0308.
        For more information about an error, try \`rustc --explain E0277\`.
        error: could not compile \`tipe-lanjut\` (bin "tipe-lanjut") due to 3 previous errors
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tiga error. Yang pertama, `E0308`, menyebut literal teks bertipe `&str`, bukan `str`. Yang kedua dan ketiga, `E0277`, menyebut ukuran `str` tidak bisa diketahui saat compile, dan catatannya merumuskan aturannya, semua variabel lokal harus punya ukuran yang diketahui. Saran `help` menambahkan satu tanda `&`, persis jalan keluar yang dijelaskan Rust Book.',
      ),
      p(
        'Kenapa `&str` berhasil? Rust Book menjelaskan bahwa `&str` berisi dua nilai, alamat awal teks dan panjangnya, seperti slice di Rust Dasar sub-bab 4.5. Berapa pun panjang teksnya, `&str` selalu berukuran dua kali `usize`. Inilah cara Rust memakai DST, nilainya selalu di balik pointer yang membawa keterangan tambahan tentang ukurannya.',
      ),
      p(
        'Di sini janji sub-bab 4.1 ditepati. Rust Book menyebut setiap trait juga DST bila dipakai sebagai `dyn Trait`, karena tipe di baliknya bisa berukuran berapa saja. Karena itu trait object harus di balik pointer, `&dyn Trait`, `Box<dyn Trait>`, atau `Rc<dyn Trait>`. Program berikut membuktikan ukurannya dan memperlihatkan cara menulis fungsi generic yang menerima DST.',
      ),
      code(
        'rust',
        `
        use std::fmt::Display;

        fn cetak_label<T: Display + ?Sized>(isi: &T) {
            println!("[{isi}]");
        }

        fn main() {
            let nama: &str = "Latte";
            cetak_label(nama);
            cetak_label(&22_000);
            println!("Ukuran &str: {} byte", size_of::<&str>());
            println!("Ukuran &u32: {} byte", size_of::<&u32>());
            println!(
                "Ukuran Box<dyn Display>: {} byte",
                size_of::<Box<dyn Display>>()
            );
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling tipe-lanjut v0.1.0 (/home/dimas/belajar-rust/tipe-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/tipe-lanjut\`
        [Latte]
        [22000]
        Ukuran &str: 16 byte
        Ukuran &u32: 8 byte
        Ukuran Box<dyn Display>: 16 byte
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`size_of` dari standard library menghitung ukuran sebuah tipe dalam byte. Di mesin 64-bit yang menjalankan contoh ini, `&u32` hanya alamat, 8 byte. `&str` adalah alamat dan panjang, 16 byte. `Box<dyn Display>` juga 16 byte, alamat nilai dan alamat tabel method dari sub-bab 4.1. Pointer ke DST memang dua kali lebih besar, karena membawa keterangan tambahan.',
      ),
      p(
        'Fungsi `cetak_label` punya batas `T: Display + ?Sized`. Rust Book menjelaskan bahwa setiap parameter generic diam-diam diberi batas `Sized`, sehingga fungsi generic biasanya hanya menerima tipe yang ukurannya diketahui. `?Sized` dibaca "T boleh Sized boleh tidak", dan sintaks tanda tanya ini hanya ada untuk `Sized`. Karena `T` mungkin DST, parameternya ditulis `&T`, di balik reference. Dengan begitu `cetak_label(nama)` menerima `str` sebagai `T`, dan `cetak_label(&22_000)` menerima angka.',
      ),

      h2('Coba sendiri'),
      p(
        'Hapus `+ ?Sized` dari batas `cetak_label`. Parameternya tetap `&T`, jadi nilainya tetap di balik reference. Apakah compiler masih menerima `cetak_label(nama)`? Tebak dulu.',
      ),
      code(
        'rust',
        `
        use std::fmt::Display;

        fn cetak_label<T: Display>(isi: &T) {
            println!("[{isi}]");
        }

        fn main() {
            let nama: &str = "Latte";
            cetak_label(nama);
            cetak_label(&22_000);
            println!("Ukuran &str: {} byte", size_of::<&str>());
            println!("Ukuran &u32: {} byte", size_of::<&u32>());
            println!(
                "Ukuran Box<dyn Display>: {} byte",
                size_of::<Box<dyn Display>>()
            );
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling tipe-lanjut v0.1.0 (/home/dimas/belajar-rust/tipe-lanjut)
        error[E0277]: the size for values of type \`str\` cannot be known at compilation time
         --> src/main.rs:9:17
          |
        9 |     cetak_label(nama);
          |     ----------- ^^^^ doesn't have a size known at compile-time
          |     |
          |     required by a bound introduced by this call
          |
          = help: the trait \`Sized\` is not implemented for \`str\`
        note: required by an implicit \`Sized\` bound in \`cetak_label\`
         --> src/main.rs:3:16
          |
        3 | fn cetak_label<T: Display>(isi: &T) {
          |                ^ required by the implicit \`Sized\` requirement on this type parameter in \`cetak_label\`
        help: consider relaxing the implicit \`Sized\` restriction
          |
        3 | fn cetak_label<T: Display + ?Sized>(isi: &T) {
          |                           ++++++++

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`tipe-lanjut\` (bin "tipe-lanjut") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ditolak dengan `E0277`. Walaupun parameternya reference, `T` sendiri adalah `str`, dan batas `Sized` yang tidak terlihat menolak `str`. Catatan `note` menyebutnya terang-terangan, "required by an implicit `Sized` bound", batas `Sized` yang tersirat. Saran `help` mengembalikan `?Sized`. Baris `cetak_label(&22_000)` tidak dipermasalahkan, karena `T` di sana adalah angka yang ukurannya diketahui.',
      ),

      h2('Rangkuman'),
      ul(
        'Type alias dengan `type` memberi nama pendek untuk tipe panjang, termasuk alias generic seperti `Hasil<T>`, tetapi bukan tipe baru.',
        'Tipe never `!` tidak punya nilai. `continue`, `panic!`, dan `loop` tanpa `break` bertipe `!`, dan ekspresi bertipe `!` cocok dengan tipe apa pun.',
        'Fungsi bertipe hasil `!` tidak pernah kembali ke pemanggilnya.',
        '`str` dan `dyn Trait` adalah dynamically sized type, sehingga selalu dipakai di balik pointer seperti `&str` dan `Box<dyn Trait>`.',
        'Parameter generic diam-diam dibatasi `Sized`. `?Sized` melonggarkannya, dengan nilai di balik reference.',
        'Newtype membuat tipe baru yang tidak bisa tertukar, berbeda dari alias.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menulis takaran seduh kopi. Supaya jelas, ia memakai type alias `Gram` untuk bubuk kopi dan `Mililiter` untuk air. Lalu, saat memanggil fungsinya, ia tidak sengaja menukar urutan argumen.',
      ),
      code(
        'rust',
        `
        type Gram = u32;
        type Mililiter = u32;

        fn takar_kopi(bubuk: Gram, air: Mililiter) {
            println!("Seduh {bubuk} gram kopi dengan {air} ml air");
        }

        fn main() {
            let bubuk: Gram = 15;
            let air: Mililiter = 250;
            takar_kopi(air, bubuk);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling tipe-lanjut v0.1.0 (/home/dimas/belajar-rust/tipe-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/tipe-lanjut\`
        Seduh 250 gram kopi dengan 15 ml air
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tanpa error, tanpa warning, dan barista diminta menyeduh 250 gram kopi dengan 15 ml air. Nama `Gram` dan `Mililiter` terasa seperti tipe, padahal keduanya hanyalah nama lain untuk `u32`. Rust Book memperingatkan hal ini, alias tidak memberi manfaat pemeriksaan tipe seperti newtype, jadi bila nilainya tertukar, compiler tidak akan memberi error.',
      ),
      p(
        'Jalan keluarnya adalah newtype dari sub-bab 5.2. Rust Book menyebut newtype berguna untuk memastikan nilai tidak pernah tertukar dan untuk menandai satuan sebuah nilai. Ubah kedua alias menjadi tuple struct, dan biarkan pemanggilan yang tertukar itu apa adanya.',
      ),
      code(
        'rust',
        `
        struct Gram(u32);
        struct Mililiter(u32);

        fn takar_kopi(bubuk: Gram, air: Mililiter) {
            println!("Seduh {} gram kopi dengan {} ml air", bubuk.0, air.0);
        }

        fn main() {
            let bubuk = Gram(15);
            let air = Mililiter(250);
            takar_kopi(air, bubuk);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling tipe-lanjut v0.1.0 (/home/dimas/belajar-rust/tipe-lanjut)
        error[E0308]: arguments to this function are incorrect
          --> src/main.rs:11:5
           |
        11 |     takar_kopi(air, bubuk);
           |     ^^^^^^^^^^ ---  ----- expected \`Mililiter\`, found \`Gram\`
           |                |
           |                expected \`Gram\`, found \`Mililiter\`
           |
        note: function defined here
          --> src/main.rs:4:4
           |
         4 | fn takar_kopi(bubuk: Gram, air: Mililiter) {
           |    ^^^^^^^^^^
        help: swap these arguments
           |
        11 -     takar_kopi(air, bubuk);
        11 +     takar_kopi(bubuk, air);
           |

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`tipe-lanjut\` (bin "tipe-lanjut") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Sekarang compiler menangkapnya. `E0308` menunjuk kedua argumen sekaligus, `Gram` diharapkan tetapi `Mililiter` yang diberikan, dan sebaliknya. Saran `help` bahkan menyebut apa yang terjadi, "swap these arguments", tukar kedua argumen ini. Ikuti sarannya.',
      ),
      code(
        'rust',
        `
        struct Gram(u32);
        struct Mililiter(u32);

        fn takar_kopi(bubuk: Gram, air: Mililiter) {
            println!("Seduh {} gram kopi dengan {} ml air", bubuk.0, air.0);
        }

        fn main() {
            let bubuk = Gram(15);
            let air = Mililiter(250);
            takar_kopi(bubuk, air);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling tipe-lanjut v0.1.0 (/home/dimas/belajar-rust/tipe-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/tipe-lanjut\`
        Seduh 15 gram kopi dengan 250 ml air
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Takarannya kini benar. Harga newtype kecil, isinya diakses dengan `.0` dan nilainya dibuat dengan `Gram(15)`. Rust Book menyebut lapisan itu dihapus saat compile, sehingga tidak ada biaya saat program berjalan. Aturan praktisnya, pakai alias untuk menyingkat, pakai newtype untuk melindungi.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`E0277` the size for values of type `str` cannot be known at compilation time',
            'Variabel atau parameter bertipe DST secara langsung',
            'Letakkan di balik pointer, `&str` atau `Box<str>`',
          ],
          [
            '`E0277` required by an implicit `Sized` bound',
            'Fungsi generic menerima DST tanpa `?Sized`',
            'Tambahkan `?Sized` dan terima nilainya sebagai `&T`',
          ],
          [
            '`E0308` arguments to this function are incorrect',
            'Argumen newtype tertukar urutannya',
            'Ikuti saran swap these arguments',
          ],
          [
            'Tidak ada pesan, tetapi nilainya tertukar',
            'Type alias tidak membuat tipe baru',
            'Ganti alias dengan newtype',
          ],
        ],
      ),
      p(
        'Baris terakhir adalah yang paling mahal, karena tidak ada pesan apa pun. Setiap kali dua nilai berbeda makna punya tipe dasar yang sama, seperti gram dan mililiter, harga dan jumlah, atau nomor meja dan nomor struk, pertimbangkan newtype.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai type alias untuk mencegah nilai tertukar',
            'Namanya berbeda',
            'Alias adalah tipe yang sama, compiler tidak membedakannya',
          ],
          [
            'Mengira `continue` di arm `match` menghasilkan nilai kosong',
            'Arm harus menghasilkan sesuatu',
            '`continue` bertipe `!` dan tidak pernah memberi nilai',
          ],
          [
            'Menulis parameter bertipe `str`',
            'Tipe teksnya memang `str`',
            'Ukurannya tidak diketahui, parameter harus `&str`',
          ],
          [
            'Menambah `?Sized` tetapi parameternya tetap `T`',
            'Batasnya sudah dilonggarkan',
            'Nilai DST tetap harus di balik pointer, jadi parameternya `&T`',
          ],
        ],
      ),
      p(
        'Kesalahan keempat menunjukkan bahwa `?Sized` dan pointer selalu datang berpasangan. Melonggarkan batas tanpa memindahkan nilai ke balik reference hanya memindahkan error ke tempat lain.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Alias `Tugas` di bagian 1 menyimpan closure di dalam Box. Sub-bab 5.4 membahas fungsi dan closure lebih jauh, pointer fungsi `fn`, memakai nama fungsi sebagai argumen, dan cara mengembalikan closure dari fungsi.',
      ),

      references(
        {
          label: 'Advanced Types',
          href: 'https://doc.rust-lang.org/stable/book/ch20-03-advanced-types.html',
          source: 'The Rust Programming Language',
          note: 'Newtype, type alias, tipe never, dynamically sized type, dan Sized',
        },
        {
          label: 'Trait Sized',
          href: 'https://doc.rust-lang.org/stable/std/marker/trait.Sized.html',
          source: 'Rust standard library',
          note: 'Batas Sized yang tersirat dan ?Sized',
        },
      ),
    ],
  ),
  written(
    'fungsi-dan-closure-lanjutan',
    'Fungsi dan Closure Lanjutan',
    14,
    'Pointer fungsi bertipe fn untuk mengirim fungsi bernama sebagai argumen, bedanya dengan trait Fn milik closure, nama fungsi dan nama varian enum yang dipakai langsung di map, mengembalikan closure dengan impl Fn, E0308 saat dua fungsi mengembalikan impl Fn yang berbeda di satu Vec, Box berisi dyn Fn sebagai jalan keluarnya, serta closure yang menangkap nilai dan karena itu tidak bisa menjadi fn.',
    [
      p(
        'Di Rust Menengah Bab 6, closure dikirim ke method seperti `map` dan `unwrap_or_else`. Tetapi kasir Kopi Pagi sudah punya fungsi bernama untuk aturan harga, `tambah_pajak` dan `potong_member`. Haruskah fungsi itu dijadikan closure dulu supaya bisa dikirim? Tidak. Rust Book menunjukkan bahwa fungsi biasa pun bisa dikirim ke fungsi lain, dan sebaliknya, closure bisa dikembalikan dari fungsi.',
      ),
      p(
        'Sub-bab ini pendek di teori, tetapi menyatukan banyak hal dari bab-bab sebelumnya, trait `Fn` dari Rust Menengah sub-bab 6.1, `impl Trait` dari Rust Menengah sub-bab 4.3, dan trait object dari sub-bab 4.1. Bila ketiganya masih terasa samar, sub-bab ini kesempatan yang baik untuk melihat semuanya bekerja bersama.',
      ),

      terms(
        {
          term: 'pointer fungsi',
          meaning:
            'Nilai yang menunjuk ke sebuah fungsi, bertipe `fn` dengan huruf f kecil, misalnya `fn(u32) -> u32` untuk fungsi yang menerima dan mengembalikan `u32`. Rust Book menegaskan jangan tertukar dengan `Fn` berhuruf besar, yang adalah trait milik closure.',
        },
        {
          term: '`fn` dan `Fn`',
          meaning:
            '`fn` adalah tipe, jadi bisa ditulis langsung sebagai tipe parameter. `Fn` adalah trait, jadi dipakai sebagai batas generic atau `impl Fn`. Rust Book menyebut pointer fungsi mengimplementasikan ketiga trait closure, `Fn`, `FnMut`, dan `FnOnce`.',
        },
        {
          term: 'opaque type',
          meaning:
            'Tipe yang dibuat compiler di balik `impl Trait`, yang isinya tidak bisa kita lihat atau tulis sendiri. Rust Book menjelaskan bahwa setiap `impl Trait` di tipe hasil menghasilkan opaque type yang unik, walaupun trait-nya sama.',
        },
        {
          term: 'initializer varian',
          meaning:
            'Nama varian enum yang berisi data, seperti `Meja::Nomor`, yang juga berfungsi sebagai fungsi pembuat nilai. Rust Book menyebut nama itu bisa dipakai sebagai pointer fungsi.',
        },
      ),

      h2('1. Mengirim fungsi sebagai argumen'),
      p(
        'Fungsi `hitung_dua_kali` menerapkan sebuah aturan harga pada dua gelas lalu menjumlahkannya. Aturannya diterima sebagai parameter bertipe `fn(u32) -> u32`, sehingga fungsi bernama mana pun dengan bentuk itu bisa dikirim. Contoh ini mengikuti `do_twice` di Rust Book.',
      ),
      code(
        'text',
        `
        $ cargo new fungsi-lanjut
            Creating binary (application) \`fungsi-lanjut\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd fungsi-lanjut
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn tambah_pajak(harga: u32) -> u32 {
            harga + harga / 10
        }

        fn potong_member(harga: u32) -> u32 {
            harga - harga / 20
        }

        fn hitung_dua_kali(aturan: fn(u32) -> u32, harga: u32) -> u32 {
            aturan(harga) + aturan(harga)
        }

        fn main() {
            println!(
                "Dua latte dengan pajak: {}",
                hitung_dua_kali(tambah_pajak, 22_000)
            );
            println!(
                "Dua latte untuk member: {}",
                hitung_dua_kali(potong_member, 22_000)
            );

            let member = true;
            let aturan_hari_ini: fn(u32) -> u32 = if member { potong_member } else { tambah_pajak };
            println!("Aturan hari ini: {}", aturan_hari_ini(18_000));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi-lanjut v0.1.0 (/home/dimas/belajar-rust/fungsi-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/fungsi-lanjut\`
        Dua latte dengan pajak: 48400
        Dua latte untuk member: 41800
        Aturan hari ini: 17100
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`hitung_dua_kali(tambah_pajak, 22_000)` mengirim nama fungsi tanpa tanda kurung, karena yang dikirim adalah fungsinya, bukan hasil memanggilnya. Di dalam, `aturan(harga)` memanggil fungsi itu. Dua latte dengan pajak 10 persen menjadi 48.400, dan dengan potongan member 5 persen menjadi 41.800.',
      ),
      p(
        'Pointer fungsi juga bisa disimpan di variabel, seperti `aturan_hari_ini` yang memilih salah satu fungsi lewat `if`. Ini mungkin karena `potong_member` dan `tambah_pajak` punya tipe yang sama, `fn(u32) -> u32`. Rust Book menekankan bahwa `fn` adalah tipe, bukan trait, jadi ditulis langsung tanpa parameter generic.',
      ),

      h2('2. Nama fungsi dan nama varian di map'),
      p(
        'Rust Book menunjukkan bahwa di tempat yang menerima closure, nama fungsi sering bisa dipakai langsung. Program berikut mengubah daftar harga menjadi teks dengan dua cara, dan membuat nomor meja dengan nama varian enum.',
      ),
      code(
        'rust',
        `
        enum Meja {
            Nomor(u32),
        }

        fn main() {
            let harga = vec![22_000, 18_000, 12_000];

            let teks_closure: Vec<String> = harga.iter().map(|h| h.to_string()).collect();
            let teks_fungsi: Vec<String> = harga.iter().map(ToString::to_string).collect();
            println!("{teks_closure:?}");
            println!("{teks_fungsi:?}");

            let semua_meja: Vec<Meja> = (1u32..4).map(Meja::Nomor).collect();
            for Meja::Nomor(nomor) in &semua_meja {
                println!("Meja {nomor} siap");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi-lanjut v0.1.0 (/home/dimas/belajar-rust/fungsi-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.13s
             Running \`target/debug/fungsi-lanjut\`
        ["22000", "18000", "12000"]
        ["22000", "18000", "12000"]
        Meja 1 siap
        Meja 2 siap
        Meja 3 siap
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dua baris pertama keluarannya sama persis. Yang pertama memakai closure `|h| h.to_string()`. Yang kedua mengirim fungsi `to_string` milik trait `ToString`, yang menurut Rust Book diimplementasikan standard library untuk setiap tipe yang punya `Display`. Nama trait ditulis di depannya, `ToString::to_string`, karena ada banyak fungsi bernama `to_string`, mirip fully qualified syntax di sub-bab 5.2.',
      ),
      p(
        '`(1u32..4).map(Meja::Nomor)` memakai nama varian sebagai fungsi. `Meja::Nomor` menerima `u32` dan menghasilkan `Meja`, persis bentuk yang diharapkan `map`. Perulangan sesudahnya membongkar setiap meja dengan pattern `Meja::Nomor(nomor)` di `for`. Pattern itu irrefutable, karena enum ini hanya punya satu varian, jadi aturan sub-bab 4.4 terpenuhi. Rust Book menyebut kedua gaya, closure atau nama fungsi, menghasilkan kode yang sama, jadi pilihlah yang paling jelas bagimu.',
      ),

      h2('3. Mengembalikan closure'),
      p(
        'Kopi Pagi punya banyak jenis diskon, 5 persen untuk member, 20 persen saat ulang tahun. Daripada menulis satu fungsi untuk setiap persen, buat fungsi yang menghasilkan fungsi diskon. Rust Book menjelaskan bahwa closure tidak punya tipe yang bisa ditulis, jadi tipe hasilnya ditulis dengan `impl Fn`.',
      ),
      code(
        'rust',
        `
        fn buat_diskon(persen: u32) -> impl Fn(u32) -> u32 {
            move |harga| harga - harga * persen / 100
        }

        fn main() {
            let diskon_member = buat_diskon(5);
            let diskon_ulang_tahun = buat_diskon(20);
            println!("Member: {}", diskon_member(22_000));
            println!("Ulang tahun: {}", diskon_ulang_tahun(22_000));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi-lanjut v0.1.0 (/home/dimas/belajar-rust/fungsi-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/fungsi-lanjut\`
        Member: 20900
        Ulang tahun: 17600
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`buat_diskon(5)` mengembalikan closure yang mengingat `persen` bernilai 5, dan `buat_diskon(20)` closure lain yang mengingat 20. Kata `move` memindahkan `persen` ke dalam closure, seperti di Bab 2, karena `persen` milik fungsi `buat_diskon` dan akan hilang saat fungsi itu selesai. Hasilnya 20.900 untuk member dan 17.600 untuk ulang tahun.',
      ),
      p(
        'Sekarang kasir ingin menyimpan beberapa aturan dalam satu `Vec`, diskon persen dan potongan rupiah, lalu menerapkannya bergantian. Kedua fungsi pembuatnya sama-sama mengembalikan `impl Fn(u32) -> u32`.',
      ),
      code(
        'rust',
        `
        fn buat_diskon(persen: u32) -> impl Fn(u32) -> u32 {
            move |harga| harga - harga * persen / 100
        }

        fn buat_potongan(rupiah: u32) -> impl Fn(u32) -> u32 {
            move |harga| harga.saturating_sub(rupiah)
        }

        fn main() {
            let aturan = vec![buat_diskon(10), buat_potongan(5_000)];
            for hitung in &aturan {
                println!("{}", hitung(22_000));
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi-lanjut v0.1.0 (/home/dimas/belajar-rust/fungsi-lanjut)
        error[E0308]: mismatched types
          --> src/main.rs:10:40
           |
         1 | fn buat_diskon(persen: u32) -> impl Fn(u32) -> u32 {
           |                                ------------------- the expected opaque type
        ...
         5 | fn buat_potongan(rupiah: u32) -> impl Fn(u32) -> u32 {
           |                                  ------------------- the found opaque type
        ...
        10 |     let aturan = vec![buat_diskon(10), buat_potongan(5_000)];
           |                                        ^^^^^^^^^^^^^^^^^^^^ expected opaque type, found a different opaque type
           |
           = note: expected opaque type \`impl Fn(u32) -> u32\`
                      found opaque type \`impl Fn(u32) -> u32\`
           = note: distinct uses of \`impl Trait\` result in different opaque types

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`fungsi-lanjut\` (bin "fungsi-lanjut") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0308` dengan pesan yang tampak aneh. Yang diharapkan `impl Fn(u32) -> u32`, yang ditemukan juga `impl Fn(u32) -> u32`. Catatan terakhir menjelaskannya, setiap pemakaian `impl Trait` menghasilkan opaque type yang berbeda. Rust Book menjelaskan bahwa setiap closure punya tipe uniknya sendiri, dan `impl Trait` hanya menyembunyikan nama tipe itu, tidak menyatukannya. `Vec` hanya bisa berisi satu tipe, jadi closure kedua ditolak.',
      ),
      p(
        'Jalan keluarnya sudah kamu kenal dari sub-bab 4.1, trait object. `Box<dyn Fn(u32) -> u32>` adalah satu tipe yang isinya boleh closure apa saja dengan bentuk itu.',
      ),
      code(
        'rust',
        `
        fn buat_diskon(persen: u32) -> Box<dyn Fn(u32) -> u32> {
            Box::new(move |harga| harga - harga * persen / 100)
        }

        fn buat_potongan(rupiah: u32) -> Box<dyn Fn(u32) -> u32> {
            Box::new(move |harga| harga.saturating_sub(rupiah))
        }

        fn main() {
            let aturan = vec![buat_diskon(10), buat_potongan(5_000)];
            for hitung in &aturan {
                println!("{}", hitung(22_000));
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi-lanjut v0.1.0 (/home/dimas/belajar-rust/fungsi-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/fungsi-lanjut\`
        19800
        17000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Diskon 10 persen membuat latte 19.800, dan potongan 5.000 membuatnya 17.000. `saturating_sub` mengurangi tanpa turun di bawah nol, sehingga potongan yang lebih besar dari harga menghasilkan 0, bukan panic karena overflow seperti di Rust Dasar Bab 2. Pilihannya sama seperti di sub-bab 4.1. `impl Fn` bila fungsi selalu mengembalikan satu jenis closure, `Box<dyn Fn>` bila closure yang berbeda harus disimpan atau dikembalikan bersama.',
      ),
      table(
        ['Bentuk', 'Menerima', 'Kapan dipakai'],
        [
          [
            '`fn(u32) -> u32`',
            'Fungsi bernama, dan closure yang tidak menangkap apa pun',
            'Bicara dengan kode C, atau memang hanya butuh fungsi bernama',
          ],
          [
            '`impl Fn(u32) -> u32` di parameter',
            'Fungsi bernama dan closure apa pun',
            'Pilihan bawaan untuk parameter, kata Rust Book',
          ],
          [
            '`impl Fn(u32) -> u32` di tipe hasil',
            'Satu jenis closure',
            'Fungsi selalu mengembalikan closure yang sama bentuknya',
          ],
          [
            '`Box<dyn Fn(u32) -> u32>`',
            'Closure apa pun, bercampur',
            'Disimpan bersama di `Vec`, atau dikembalikan dari cabang berbeda',
          ],
        ],
      ),
      p(
        'Rust Book menyarankan menulis fungsi dengan parameter generic bertrait closure, karena dengan begitu fungsi itu menerima fungsi bernama maupun closure. Pengecualiannya, saat berbicara dengan kode C yang hanya mengenal fungsi, karena C tidak punya closure.',
      ),

      h2('Coba sendiri'),
      p(
        'Tabel di atas menyebut `fn` menerima closure yang tidak menangkap apa pun. Coba simpan closure tanpa tangkapan di variabel bertipe `fn(u32) -> u32`. Apakah compiler menerimanya, padahal tadi disebut setiap closure punya tipe unik? Tebak dulu.',
      ),
      code(
        'rust',
        `
        fn main() {
            let tambah_ongkir: fn(u32) -> u32 = |harga| harga + 8_000;
            println!("Dengan ongkir: {}", tambah_ongkir(22_000));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi-lanjut v0.1.0 (/home/dimas/belajar-rust/fungsi-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/fungsi-lanjut\`
        Dengan ongkir: 30000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Diterima, dan ongkir 8.000 ditambahkan. Closure ini hanya memakai parameternya sendiri dan angka tetap, tidak meminjam atau memindahkan variabel dari luar. Closure seperti itu tidak butuh tempat untuk menyimpan tangkapan, sehingga bisa diubah menjadi pointer fungsi biasa. Begitu closure menangkap sesuatu, ceritanya berubah, seperti yang ditemui Rina di studi kasus.',
      ),

      h2('Rangkuman'),
      ul(
        'Fungsi bernama bisa dikirim sebagai argumen dengan tipe pointer fungsi `fn(u32) -> u32`, tanpa tanda kurung di nama fungsinya.',
        '`fn` adalah tipe, `Fn` adalah trait. Pointer fungsi mengimplementasikan `Fn`, `FnMut`, dan `FnOnce`.',
        'Di tempat yang menerima closure, nama fungsi seperti `ToString::to_string` dan nama varian seperti `Meja::Nomor` bisa dipakai langsung.',
        'Closure dikembalikan dengan `impl Fn`, tetapi dua `impl Fn` dari fungsi berbeda adalah tipe berbeda dan tidak bisa disatukan di `Vec`.',
        '`Box<dyn Fn>` menyatukan closure yang berbeda di balik satu tipe.',
        'Closure yang menangkap nilai tidak bisa menjadi `fn`. Pakai `impl Fn` di parameter supaya fungsi dan closure sama-sama diterima.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Rina memakai `hitung_dua_kali` dari bagian 1 dengan aturan baru. Persen diskon disimpan di variabel `persen`, karena nilainya diatur pemilik kafe, lalu ia mengirim closure yang memakai variabel itu.',
      ),
      code(
        'rust',
        `
        fn hitung_dua_kali(aturan: fn(u32) -> u32, harga: u32) -> u32 {
            aturan(harga) + aturan(harga)
        }

        fn main() {
            let persen = 5;
            let total = hitung_dua_kali(|harga| harga - harga * persen / 100, 22_000);
            println!("{total}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi-lanjut v0.1.0 (/home/dimas/belajar-rust/fungsi-lanjut)
        error[E0308]: mismatched types
         --> src/main.rs:7:33
          |
        7 |     let total = hitung_dua_kali(|harga| harga - harga * persen / 100, 22_000);
          |                 --------------- ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ expected fn pointer, found closure
          |                 |
          |                 arguments to this function are incorrect
          |
          = note: expected fn pointer \`fn(u32) -> u32\`
                        found closure \`{closure@src/main.rs:7:33: 7:40}\`
        note: closures can only be coerced to \`fn\` types if they do not capture any variables
         --> src/main.rs:7:57
          |
        7 |     let total = hitung_dua_kali(|harga| harga - harga * persen / 100, 22_000);
          |                                                         ^^^^^^ \`persen\` captured here
        note: function defined here
         --> src/main.rs:1:4
          |
        1 | fn hitung_dua_kali(aturan: fn(u32) -> u32, harga: u32) -> u32 {
          |    ^^^^^^^^^^^^^^^ ----------------------

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`fungsi-lanjut\` (bin "fungsi-lanjut") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`E0308`, yang diharapkan pointer fungsi, yang ditemukan closure. Catatan `note` menjelaskan aturannya dalam satu kalimat, closure hanya bisa diubah menjadi tipe `fn` bila tidak menangkap variabel apa pun, dan label di bawahnya menunjuk tepat ke `persen` yang tertangkap. Rust Book menyebut hal yang sama, pointer fungsi tidak boleh dipakai bila closure menangkap nilai dari sekitarnya.',
      ),
      p(
        'Kenapa begitu? Pointer fungsi hanyalah alamat kode. Closure yang menangkap `persen` membawa data tambahan, nilai `persen` itu sendiri, dan alamat kode saja tidak punya tempat untuk data itu. Perbaikannya mengikuti saran Rust Book, ubah parameter `hitung_dua_kali` dari `fn` menjadi `impl Fn`.',
      ),
      code(
        'rust',
        `
        fn hitung_dua_kali(aturan: impl Fn(u32) -> u32, harga: u32) -> u32 {
            aturan(harga) + aturan(harga)
        }

        fn tambah_pajak(harga: u32) -> u32 {
            harga + harga / 10
        }

        fn main() {
            let persen = 5;
            println!(
                "{}",
                hitung_dua_kali(|harga| harga - harga * persen / 100, 22_000)
            );
            println!("{}", hitung_dua_kali(tambah_pajak, 22_000));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling fungsi-lanjut v0.1.0 (/home/dimas/belajar-rust/fungsi-lanjut)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/fungsi-lanjut\`
        41800
        48400
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kini `hitung_dua_kali` menerima keduanya, closure yang menangkap `persen` menghasilkan 41.800, dan fungsi bernama `tambah_pajak` menghasilkan 48.400. Fungsi bernama tetap diterima karena pointer fungsi mengimplementasikan `Fn`. Satu perubahan di tanda tangan fungsi membuatnya lebih berguna untuk semua pemanggil.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`E0308` expected fn pointer, found closure',
            'Closure yang menangkap variabel dikirim ke parameter bertipe `fn`',
            'Ubah parameternya menjadi `impl Fn`',
          ],
          [
            '`E0308` expected opaque type, found a different opaque type',
            'Dua fungsi yang mengembalikan `impl Fn` disatukan di satu `Vec`',
            'Kembalikan `Box<dyn Fn>` dari keduanya',
          ],
          [
            '`E0308` expected `fn(u32) -> u32` because of return type',
            'Fungsi mengembalikan closure yang menangkap nilai dengan tipe hasil `fn`',
            'Ganti tipe hasilnya dengan `impl Fn`, seperti saran `help`',
          ],
        ],
      ),
      p(
        'Ketiganya `E0308`, dan ketiganya diselesaikan dengan membaca kata sesudah expected dan found. Pointer fungsi, closure, dan opaque type adalah tiga hal berbeda di mata compiler, walaupun semuanya bisa dipanggil dengan tanda kurung.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `tambah_pajak()` saat mengirim fungsi',
            'Biasanya fungsi dipanggil dengan kurung',
            'Itu memanggil fungsinya dan mengirim hasilnya, bukan fungsinya',
          ],
          [
            'Memakai `fn` untuk semua parameter fungsi',
            'Terlihat paling sederhana',
            'Closure yang menangkap nilai ditolak, `impl Fn` lebih luwes',
          ],
          [
            'Mengira dua `impl Fn` yang sama bentuknya adalah satu tipe',
            'Tulisannya sama persis',
            'Setiap `impl Trait` adalah opaque type yang berbeda',
          ],
          [
            'Lupa `move` saat mengembalikan closure',
            'Closure biasanya meminjam',
            'Variabel lokal fungsi hilang saat fungsi selesai, jadi closure harus memilikinya',
          ],
        ],
      ),
      p(
        'Kesalahan keempat ditolak compiler dengan `E0373`, closure mungkin hidup lebih lama daripada fungsi yang memiliki `persen`, disertai saran menambahkan `move`, sama seperti closure yang dikirim ke thread di sub-bab 2.2. Alasannya pun sama, closure hidup lebih lama daripada tempat variabel itu dibuat.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Sub-bab 5.5 menutup bab ini dengan macro deklaratif, cara menulis kode yang menulis kode, seperti `println!` dan `vec!` yang sudah kamu pakai sejak awal jalur ini.',
      ),

      references(
        {
          label: 'Advanced Functions and Closures',
          href: 'https://doc.rust-lang.org/stable/book/ch20-04-advanced-functions-and-closures.html',
          source: 'The Rust Programming Language',
          note: 'Pointer fungsi, nama fungsi dan varian sebagai argumen, impl Fn, opaque type, dan Box dyn Fn',
        },
        {
          label: 'Primitive Type fn',
          href: 'https://doc.rust-lang.org/stable/std/primitive.fn.html',
          source: 'Rust standard library',
          note: 'Pointer fungsi dan closure tanpa tangkapan yang bisa diubah menjadi fn',
        },
      ),
    ],
  ),
  written(
    'macro-deklaratif',
    'Macro Deklaratif',
    15,
    'Kode yang menulis kode, beda macro dengan fungsi menurut Rust Book, macro_rules dengan beberapa arm dan fragmen expr, pengulangan untuk jumlah argumen yang bebas seperti vec, warning yang muncul dari dalam hasil ekspansi macro, macro yang harus didefinisikan sebelum dipakai, gambaran tiga jenis procedural macro termasuk atribut tokio main dari Bab 3, serta pemisah yang salah dan koma di akhir daftar yang ditolak macro.',
    [
      p(
        'Sejak program pertama di Rust Dasar, kamu sudah memakai `println!`. Tanda seru di belakang namanya menandakan ia bukan fungsi, melainkan macro. Begitu juga `vec!`, `format!`, `assert_eq!`, dan `panic!`. Pernahkah terpikir kenapa `println!` bisa dipanggil dengan satu argumen atau lima argumen, padahal fungsi di Rust harus menyebut jumlah parameternya dengan pasti?',
      ),
      p(
        'Jawabannya, macro bukan dipanggil saat program berjalan. Macro diganti dengan kode lain saat compile, sebelum compiler memeriksa arti kode itu. Rust Book menyebutnya metaprogramming, menulis kode yang menulis kode. Sub-bab ini membuat macro sendiri untuk Kopi Pagi, lalu memperlihatkan gambaran jenis macro lain yang sudah kamu pakai tanpa menyadarinya.',
      ),

      terms(
        {
          term: 'macro',
          meaning:
            'Kode yang menghasilkan kode lain saat compile. Rust Book menyebut macro sebagai keluarga fitur, terdiri dari macro deklaratif dengan `macro_rules!` dan tiga jenis procedural macro.',
        },
        {
          term: 'macro deklaratif',
          meaning:
            'Macro yang ditulis dengan `macro_rules!`, juga disebut macro by example. Rust Book menjelaskan bahwa cara kerjanya mirip `match`, kode yang diberikan ke macro dicocokkan dengan pola, dan pola yang cocok diganti dengan kode pasangannya.',
        },
        {
          term: 'ekspansi',
          meaning:
            'Proses mengganti pemanggilan macro dengan kode hasilnya. Terjadi saat compile, jadi pada saat program berjalan tidak ada lagi macro, yang ada hanya kode hasil ekspansinya.',
        },
        {
          term: 'fragmen `expr`',
          meaning:
            'Penanda jenis kode yang ditangkap sebuah variabel macro. `$nama:expr` berarti tangkap satu ekspresi Rust dan beri nama `$nama`. Tanda dolar menandai variabel milik macro, berbeda dari variabel Rust biasa.',
        },
        {
          term: 'procedural macro',
          meaning:
            'Macro yang bekerja seperti fungsi, menerima potongan kode sebagai masukan dan menghasilkan kode baru. Ada tiga jenis, `#[derive]` buatan sendiri, macro berbentuk atribut, dan macro berbentuk pemanggilan fungsi. Rust Book menyebut definisinya harus berada di crate khusus tersendiri.',
        },
      ),

      h2('1. Macro dan fungsi'),
      p(
        'Rust Book menyebut tiga perbedaan. Pertama, fungsi harus menyebut jumlah dan tipe parameternya, sedangkan macro boleh menerima jumlah argumen yang bebas, seperti `println!("halo")` dan `println!("halo {}", nama)`. Kedua, macro diekspansi sebelum compiler memahami arti kode, sehingga macro bisa melakukan hal yang tidak bisa dilakukan fungsi, misalnya mengimplementasikan trait untuk sebuah tipe. Ketiga, macro harus didefinisikan atau dibawa ke scope sebelum dipakai di sebuah file, sedangkan fungsi boleh didefinisikan di mana saja.',
      ),
      p(
        'Harganya juga disebut Rust Book. Definisi macro lebih rumit daripada definisi fungsi, karena kamu menulis kode Rust yang menulis kode Rust, sehingga lebih sulit dibaca, dipahami, dan dirawat. Jadi aturan praktisnya, pakai fungsi selama fungsi cukup, dan pakai macro bila memang butuh salah satu kemampuan di atas.',
      ),

      h2('2. macro_rules pertama'),
      p(
        'Kasir Kopi Pagi menyapa pelanggan. Bila nama pelanggan diketahui, sapaannya menyebut nama, bila tidak, sapaannya umum. Dengan fungsi, ini butuh dua fungsi atau `Option`. Dengan macro, cukup satu nama dengan dua arm.',
      ),
      code(
        'text',
        `
        $ cargo new makro
            Creating binary (application) \`makro\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd makro
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        macro_rules! sapa {
            () => {
                println!("Selamat datang di Kopi Pagi");
            };
            ($nama:expr) => {
                println!("Selamat datang, {}", $nama);
            };
        }

        fn main() {
            sapa!();
            sapa!("Rina");
            sapa!(String::from("Di") + "mas");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling makro v0.1.0 (/home/dimas/belajar-rust/makro)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.17s
             Running \`target/debug/makro\`
        Selamat datang di Kopi Pagi
        Selamat datang, Rina
        Selamat datang, Dimas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`macro_rules! sapa` mendefinisikan macro bernama `sapa`, tanpa tanda seru di definisinya. Isinya dua arm, masing-masing pola di kiri tanda panah gemuk dan kode pengganti di kanan, persis seperti `match`. Arm pertama, `()`, cocok bila tidak ada argumen sama sekali. Arm kedua, `($nama:expr)`, cocok dengan satu ekspresi apa pun dan menamainya `$nama`.',
      ),
      p(
        'Perhatikan pemanggilan ketiga. `String::from("Di") + "mas"` adalah satu ekspresi, jadi seluruhnya ditangkap sebagai `$nama` dan ditempel di tempat `$nama` di kode pengganti. Hasil ekspansinya kira-kira `println!("Selamat datang, {}", String::from("Di") + "mas");`, lalu ekspresi itu dihitung saat program berjalan menjadi Dimas. Rust Book mengingatkan bahwa pola di macro berbeda dari pattern di sub-bab 4.5, karena yang dicocokkan adalah struktur kode Rust, bukan nilai. Daftar lengkap jenis fragmen selain `expr`, seperti `ident` untuk nama dan `ty` untuk tipe, ada di Rust Reference.',
      ),

      h2('3. Pengulangan'),
      p(
        'Kemampuan paling berguna dari macro deklaratif adalah menerima argumen sebanyak apa pun. Rust Book menunjukkan versi sederhana `vec!` untuk menjelaskannya. Versi Kopi Pagi membuat daftar menu dari pasangan nama dan harga, ditulis dengan tanda panah gemuk supaya mudah dibaca.',
      ),
      code(
        'rust',
        `
        macro_rules! menu {
            ( $( $nama:expr => $harga:expr ),* ) => {{
                let mut daftar = Vec::new();
                $(
                    daftar.push(($nama, $harga));
                )*
                daftar
            }};
        }

        fn main() {
            let pagi = menu!("Latte" => 22_000, "Americano" => 18_000);
            let kosong: Vec<(&str, u32)> = menu!();
            println!("{pagi:?}");
            println!("Menu kosong berisi {} item", kosong.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling makro v0.1.0 (/home/dimas/belajar-rust/makro)
        warning: variable does not need to be mutable
          --> src/main.rs:3:13
           |
         1 | macro_rules! menu {
         2 |     ( $( $nama:expr => $harga:expr ),* ) => {{
         3 |         let mut daftar = Vec::new();
           |             ----^^^^^^
           |             |
           |             help: remove this \`mut\`
        ...
        13 |     let kosong: Vec<(&str, u32)> = menu!();
           |                                    ------- in this macro invocation
           |
           = note: \`#[warn(unused_mut)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`makro\` (bin "makro") generated 1 warning (run \`cargo fix --bin "makro" -p makro\` to apply 1 suggestion)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/makro\`
        [("Latte", 22000), ("Americano", 18000)]
        Menu kosong berisi 0 item
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p('Lihat polanya baris demi baris, mengikuti penjelasan Rust Book untuk `vec!`.'),
      code(
        'rust',
        `
            ( $( $nama:expr => $harga:expr ),* ) => {{
        `,
      ),
      p(
        'Kurung terluar mengelilingi seluruh pola. `$( ... )` adalah kelompok yang bisa berulang, dan isinya `$nama:expr => $harga:expr`, satu ekspresi, tanda panah gemuk, lalu satu ekspresi lagi. Koma sesudah kelompok adalah pemisah yang wajib ada di antara setiap pengulangan, dan tanda bintang berarti kelompok itu boleh muncul nol kali atau lebih. Kurung kurawal ganda di kanan membuat hasil ekspansinya menjadi satu blok, sehingga macro ini bisa dipakai sebagai nilai di `let`.',
      ),
      code(
        'rust',
        `
                $(
                    daftar.push(($nama, $harga));
                )*
        `,
      ),
      p(
        'Di kode pengganti, `$( ... )*` mengulang isinya sebanyak kelompok di pola cocok. Untuk dua menu, baris `daftar.push` muncul dua kali, sekali dengan `"Latte"` dan 22.000, sekali dengan `"Americano"` dan 18.000. Hal yang tidak bisa dilakukan fungsi, karena fungsi tidak tahu jumlah dan tipe nilainya di depan.',
      ),
      p(
        'Lalu warning itu. Warning menyebut variabel tidak perlu `mut`, menunjuk ke baris di dalam definisi macro, dan menambahkan keterangan "in this macro invocation" di pemanggilan `menu!()` yang kosong. Pemanggilan kosong cocok dengan nol pengulangan, sehingga hasil ekspansinya `let mut daftar = Vec::new();` tanpa satu pun `push`, dan untuk kode itu `mut` memang tidak perlu. Warning ini bukti nyata bahwa compiler memeriksa hasil ekspansi, bukan definisi macro-nya. Compiler juga memberi tahu dua tempat sekaligus, letak kode di macro dan letak pemanggilan yang menghasilkannya.',
      ),
      p(
        'Kode yang memakai macro dari library lain perlu satu hal lagi. Rust Book menjelaskan bahwa macro yang ingin dipakai crate lain harus diberi atribut `#[macro_export]` di depan definisinya, kalau tidak macro itu tidak bisa dibawa ke scope dari luar crate.',
      ),

      h2('4. Urutan definisi'),
      p(
        'Perbedaan ketiga dari Rust Book layak dibuktikan, karena di sini macro berperilaku berbeda dari semua yang sudah kamu kenal. Fungsi boleh didefinisikan di bawah `main`. Bagaimana dengan macro?',
      ),
      code(
        'rust',
        `
        fn main() {
            sapa!("Rina");
        }

        macro_rules! sapa {
            ($nama:expr) => {
                println!("Selamat datang, {}", $nama);
            };
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling makro v0.1.0 (/home/dimas/belajar-rust/makro)
        error: cannot find macro \`sapa\` in this scope
         --> src/main.rs:2:5
          |
        2 |     sapa!("Rina");
          |     ^^^^ consider moving the definition of \`sapa\` before this call
          |
        note: a macro with the same name exists, but it appears later
         --> src/main.rs:5:14
          |
        5 | macro_rules! sapa {
          |              ^^^^

        warning: unused macro definition: \`sapa\`
         --> src/main.rs:5:14
          |
        5 | macro_rules! sapa {
          |              ^^^^
          |
          = note: \`#[warn(unused_macros)]\` (part of \`#[warn(unused)]\`) on by default

        warning: \`makro\` (bin "makro") generated 1 warning
        error: could not compile \`makro\` (bin "makro") due to 1 previous error; 1 warning emitted
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ditolak, macro `sapa` tidak ditemukan di scope ini. Labelnya menyarankan memindahkan definisi `sapa` ke atas pemanggilan, dan catatan `note` menyebut macro dengan nama yang sama memang ada, tetapi muncul belakangan. Warning sesudahnya bahkan menyebut definisi itu tidak pernah dipakai. Macro deklaratif dibaca dari atas ke bawah, jadi definisinya harus ditulis lebih dulu. Pindahkan blok `macro_rules!` ke atas `main`, dan program berjalan.',
      ),

      h2('5. Gambaran procedural macro'),
      p(
        'Rust Book menyebut jenis kedua, procedural macro, yang bekerja lebih seperti fungsi. Ia menerima potongan kode, mengolahnya, lalu menghasilkan kode baru, bukan mencocokkan pola. Kamu sudah memakai dua dari tiga jenisnya di jalur ini.',
      ),
      table(
        ['Jenis', 'Contoh yang sudah kamu pakai', 'Yang dilakukannya'],
        [
          [
            '`#[derive]` buatan sendiri',
            '`#[derive(Debug, Clone)]` sejak Rust Dasar',
            'Menambahkan implementasi trait untuk struct atau enum',
          ],
          [
            'Berbentuk atribut',
            '`#[tokio::main]` di Bab 3',
            'Mengubah item yang ditandainya, di sini `main` async menjadi `main` biasa yang menjalankan runtime',
          ],
          [
            'Berbentuk pemanggilan fungsi',
            'Contoh Rust Book, `sql!(SELECT * FROM posts)`',
            'Terlihat seperti macro deklaratif, tetapi mengolah masukannya dengan kode Rust biasa',
          ],
        ],
      ),
      p(
        'Membuat procedural macro sendiri butuh crate tersendiri dengan jenis crate khusus, dan Rust Book memakai crate tambahan dari crates.io untuk membaca dan menghasilkan kode. Jalur ini sengaja berhenti di gambaran ini, sesuai rencana kategori, karena untuk sebagian besar program, macro deklaratif dan derive yang sudah tersedia sudah cukup. Rust Book membahas contoh lengkapnya, sebuah derive buatan sendiri, bila kamu ingin melangkah lebih jauh.',
      ),

      h2('Coba sendiri'),
      p(
        'Pola `menu!` memakai koma sebagai pemisah antar pasangan. Apa yang terjadi bila kasir menulis titik koma di antaranya, seperti memisahkan statement? Tebak dulu, apakah macro mengabaikannya, atau menolak?',
      ),
      code(
        'rust',
        `
        macro_rules! menu {
            ( $( $nama:expr => $harga:expr ),* ) => {{
                let mut daftar = Vec::new();
                $(
                    daftar.push(($nama, $harga));
                )*
                daftar
            }};
        }

        fn main() {
            let pagi = menu!("Latte" => 22_000; "Americano" => 18_000);
            println!("{pagi:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling makro v0.1.0 (/home/dimas/belajar-rust/makro)
        error: no rules expected \`;\`
          --> src/main.rs:12:39
           |
         1 | macro_rules! menu {
           | ----------------- when calling this macro
        ...
        12 |     let pagi = menu!("Latte" => 22_000; "Americano" => 18_000);
           |                                       ^ no rules expected this token in macro call
           |
           = note: while trying to match \`,\`

        error: could not compile \`makro\` (bin "makro") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ditolak, "no rules expected `;`", tidak ada aturan yang mengharapkan titik koma. Catatan `note` menyebut apa yang sedang dicari macro saat itu, sebuah koma. Pemisah di pola macro bersifat harfiah, persis karakter yang ditulis di definisinya. Rust Book menyebutnya demikian untuk koma di `vec!`, karakter pemisah itu wajib muncul di antara setiap pengulangan.',
      ),

      h2('Rangkuman'),
      ul(
        'Macro menulis kode saat compile. Ia bisa menerima jumlah argumen yang bebas, tetapi definisinya lebih sulit dibaca daripada fungsi.',
        '`macro_rules!` berisi arm seperti `match`, pola di kiri dan kode pengganti di kanan, dan variabel macro ditandai dolar, seperti `$nama:expr`.',
        '`$( ... ),*` di pola menangkap pengulangan dengan pemisah koma, dan `$( ... )*` di kode pengganti mengulang hasilnya.',
        'Compiler memeriksa hasil ekspansi, sehingga warning bisa muncul dari dalam macro dengan keterangan in this macro invocation.',
        'Macro deklaratif harus didefinisikan sebelum dipakai, dan butuh `#[macro_export]` untuk dipakai crate lain.',
        'Procedural macro ada tiga jenis, derive, atribut seperti `#[tokio::main]`, dan berbentuk fungsi, dan dibuat di crate tersendiri.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Daftar menu Kopi Pagi bertambah panjang, jadi Rina menulisnya satu pasangan per baris. Kebiasaannya dari `vec!` dan struct, ia menambahkan koma di akhir baris terakhir supaya mudah menambah menu baru kelak.',
      ),
      code(
        'rust',
        `
        macro_rules! menu {
            ( $( $nama:expr => $harga:expr ),* ) => {{
                let mut daftar = Vec::new();
                $(
                    daftar.push(($nama, $harga));
                )*
                daftar
            }};
        }

        fn main() {
            let pagi = menu!(
                "Latte" => 22_000,
                "Americano" => 18_000,
            );
            println!("{pagi:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling makro v0.1.0 (/home/dimas/belajar-rust/makro)
        error: unexpected end of macro invocation
          --> src/main.rs:14:31
           |
         1 | macro_rules! menu {
           | ----------------- when calling this macro
        ...
        14 |         "Americano" => 18_000,
           |                               ^ missing tokens in macro arguments
           |
        note: while trying to match meta-variable \`$nama:expr\`
          --> src/main.rs:2:10
           |
         2 |     ( $( $nama:expr => $harga:expr ),* ) => {{
           |          ^^^^^^^^^^

        error: could not compile \`makro\` (bin "makro") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '"unexpected end of macro invocation", pemanggilan macro berakhir sebelum waktunya. Polanya `$( ... ),*` berarti koma hanya boleh berada di antara dua pasangan. Saat melihat koma terakhir, macro mengira akan ada pasangan berikutnya, dan catatan `note` menyebut ia sedang mencoba mencocokkan `$nama:expr`, tetapi masukannya sudah habis. Bagi Rina, koma itu hiasan. Bagi pola macro, koma itu janji akan ada satu pasangan lagi.',
      ),
      p(
        'Kebiasaan Rina wajar, karena `vec!` dari standard library menerima koma di akhir. Supaya `menu!` juga menerimanya, tambahkan `$(,)?` di akhir pola. Tanda tanya berarti kelompok itu boleh muncul nol atau satu kali, jadi koma terakhir menjadi pilihan, bukan kewajiban.',
      ),
      code(
        'rust',
        `
        macro_rules! menu {
            ( $( $nama:expr => $harga:expr ),* $(,)? ) => {{
                let mut daftar = Vec::new();
                $(
                    daftar.push(($nama, $harga));
                )*
                daftar
            }};
        }

        fn main() {
            let pagi = menu!(
                "Latte" => 22_000,
                "Americano" => 18_000,
            );
            println!("{pagi:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling makro v0.1.0 (/home/dimas/belajar-rust/makro)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/makro\`
        [("Latte", 22000), ("Americano", 18000)]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Daftar menu kini diterima, dengan atau tanpa koma di akhir. Pelajarannya lebih luas daripada koma. Setiap kebiasaan menulis yang diterima Rust biasa belum tentu diterima macro buatanmu, karena macro hanya menerima apa yang kamu tulis di polanya. Saat membuat macro untuk dipakai orang lain, pikirkan cara orang akan menuliskannya.',
      ),

      h2('Saat error-nya muncul'),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            'cannot find macro `sapa` in this scope',
            'Macro dipakai sebelum didefinisikan, atau berasal dari crate lain tanpa `#[macro_export]`',
            'Pindahkan definisi ke atas pemakaian, atau ekspor dari crate asalnya',
          ],
          [
            'no rules expected `;`',
            'Pemisah di pemanggilan berbeda dari pemisah di pola',
            'Pakai pemisah yang ditulis di pola, atau tambahkan arm untuk pemisah lain',
          ],
          [
            'unexpected end of macro invocation',
            'Koma di akhir daftar, padahal pola hanya menerima koma di antara pengulangan',
            'Tambahkan `$(,)?` di akhir pola',
          ],
          [
            'warning variable does not need to be mutable, in this macro invocation',
            'Hasil ekspansi untuk pemanggilan tertentu tidak butuh `mut`',
            'Biarkan bila disengaja, atau tambahkan arm khusus untuk pemanggilan kosong',
          ],
        ],
      ),
      p(
        'Error macro jarang punya kode seperti `E0308`, dan pesannya bicara tentang aturan dan token, bukan tentang tipe. Kuncinya ada di catatan `note`, yang hampir selalu menyebut apa yang sedang dicari macro saat gagal.',
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis macro untuk hal yang bisa dilakukan fungsi',
            'Macro terasa lebih hebat',
            'Kode lebih sulit dibaca dan error-nya lebih membingungkan',
          ],
          [
            'Menaruh definisi macro di bawah `main`',
            'Fungsi boleh di mana saja',
            'Macro deklaratif harus didefinisikan lebih dulu',
          ],
          [
            'Mengira macro dijalankan saat program berjalan',
            'Dipanggil seperti fungsi',
            'Macro sudah diganti kode biasa saat compile',
          ],
          [
            'Lupa kurung kurawal ganda saat macro harus menghasilkan nilai',
            'Satu pasang terasa cukup',
            'Kurung kurawal luar adalah bagian sintaks arm, yang dalam membuat blok bernilai',
          ],
        ],
      ),
      p(
        'Kesalahan pertama paling penting. Rust Book menempatkan macro di bab fitur lanjutan karena alasan yang sama dengan unsafe di sub-bab 5.1, keduanya alat yang tepat untuk masalah tertentu, dan beban untuk masalah lain.',
      ),
      callout(
        'info',
        'Berikutnya',
        'Bab 5 selesai. Bab 6, bab terakhir jalur Rust, membahas Cargo di luar satu package, profile build dan dokumentasi, workspace, lalu praktik akhir yang menggabungkan semuanya.',
      ),

      references(
        {
          label: 'Macros',
          href: 'https://doc.rust-lang.org/stable/book/ch20-05-macros.html',
          source: 'The Rust Programming Language',
          note: 'Beda macro dan fungsi, macro_rules, pengulangan, macro_export, dan tiga jenis procedural macro',
        },
        {
          label: 'Macros by example',
          href: 'https://doc.rust-lang.org/stable/reference/macros-by-example.html',
          source: 'The Rust Reference',
          note: 'Daftar jenis fragmen seperti expr, ident, dan ty, serta aturan pengulangan',
        },
      ),
    ],
  ),
];
