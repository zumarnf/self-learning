import { callout, code, h2, p, references, table, terms, ul } from '@/lib/content/builders';
import { type LessonDraft, written } from '@/lib/curriculum/authoring';

/**
 * Rust Menengah — Chapter 1, five lessons on the standard collections.
 *
 * Vec, String as a collection of UTF-8 bytes, HashMap with BTreeMap as its sorted sibling, and a
 * practice lesson that turns a day of typed orders into a sales summary. The chapter follows
 * chapter 8 of The Rust Programming Language, with the Kopi Pagi cashier from Rust Dasar as the
 * running example (plans/jalur-rust/planning.md, K3).
 *
 * Every Rust file and every transcript was compiled and run exactly as shown with Rust 1.100.1 in
 * the uji-rust:1.100 image through plans/jalur-rust/alat/periksa.sh. A HashMap is never printed
 * by iterating over it, because its order is arbitrary and changes between runs, which a
 * transcript compared line by line cannot show. Summaries that are printed whole use a BTreeMap
 * or look keys up in a fixed order instead.
 */
export const lessons: LessonDraft[] = [
  written(
    'vec',
    'Vec, Daftar yang Bisa Bertambah',
    17,
    'Kenapa array tidak cukup untuk antrean pesanan, membuat Vec dengan vec! atau dalam keadaan kosong, menambah dengan push, membaca dengan index dan get, mengambil dengan pop dan remove, serta aturan pinjam yang membuat reference ke elemen tidak bisa hidup bersama push.',
    [
      p(
        'Di sub-bab 3.5, kasir Kopi Pagi menyimpan jumlah gelas per menu dalam array berisi lima angka, satu untuk setiap menu. Itu berjalan karena jumlah menu diketahui saat program ditulis. Antrean pesanan berbeda. Pagi ini mungkin ada tiga pesanan, besok pagi tiga ratus, dan tidak ada yang tahu angkanya saat kamu menekan `cargo build`. Array yang panjangnya tetap tidak bisa menampung daftar seperti itu.',
      ),
      p(
        'Sub-bab 2.4 sudah menyebut jawabannya, yaitu vector, dan menjanjikan pembahasannya di Rust Menengah. Bab ini menepati janji itu. Rust Book menyebut vector, string, dan hash map sebagai tiga koleksi yang paling sering dipakai, dan ketiganya menyimpan datanya di heap, sehingga ukurannya boleh berubah selama program berjalan. Sub-bab ini dimulai dari yang paling sederhana, vector.',
      ),

      terms(
        {
          term: 'koleksi',
          meaning:
            'Struktur data dari standard library yang menampung banyak nilai sekaligus. Berbeda dengan array dan tuple, isi koleksi disimpan di heap, sehingga Rust Book menjelaskan bahwa jumlah datanya tidak perlu diketahui saat compile dan boleh bertambah atau berkurang saat program berjalan.',
        },
        {
          term: 'vector (`Vec<T>`)',
          meaning:
            'Koleksi yang menyimpan nilai-nilai bertipe sama, berurutan dan bersebelahan di memori, dibaca "vektor". `Vec<u32>` berarti vector berisi `u32`. Tulisan di antara kurung sudut adalah tipe isinya, bentuk yang sama dengan `Option<u32>` di sub-bab 5.4. Huruf T di dokumentasi adalah tempat untuk tipe apa saja dan dibahas di Bab 4 sebagai generic.',
        },
        {
          term: '`vec!`',
          meaning:
            'Macro yang membuat vector sekaligus mengisinya, misalnya `vec![22_000, 18_000]`. Tanda seru menandakan macro, sama seperti `println!`. Rust Book menyebutnya cara praktis karena compiler bisa menebak tipe isinya dari nilai awal.',
        },
        {
          term: '`push` dan `pop`',
          meaning:
            '`push` menambahkan satu elemen di ujung belakang vector. `pop` mengambil elemen terakhir dan mengembalikannya dalam `Option`, `Some` berisi elemen itu atau `None` bila vector sudah kosong. Keduanya mengubah vector, sehingga variabelnya harus `mut`.',
        },
        {
          term: 'index dan `get`',
          meaning:
            'Dua cara membaca elemen berdasarkan posisinya, yang dihitung dari 0. Kurung siku seperti `antrean[1]` langsung memberi elemennya dan membuat program panic bila posisinya di luar batas. `get(1)` mengembalikan `Option`, sehingga posisi yang tidak ada menjadi `None`, bukan panic.',
        },
        {
          term: 'panjang dan kapasitas',
          meaning:
            'Panjang, yang dibaca dengan `len`, adalah jumlah elemen yang sedang ada. Kapasitas adalah jumlah elemen yang muat di ruang heap yang sudah dipesan. Saat panjang akan melewati kapasitas, vector memesan ruang baru yang lebih besar lalu memindahkan seluruh isinya ke sana.',
        },
      ),

      h2('1. Vector pertama'),
      p('Buat project baru untuk bab ini.'),
      code(
        'text',
        `
        $ cargo new daftar
            Creating binary (application) \`daftar\` package
        note: see more \`Cargo.toml\` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
        $ cd daftar
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      code(
        'rust',
        `
        fn main() {
            let antrean: Vec<u32> = vec![22_000, 18_000, 15_000];
            println!("Antrean: {antrean:?}");
            println!("Jumlah pesanan: {}", antrean.len());
            println!("Pesanan pertama: {}", antrean[0]);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling daftar v0.1.0 (/home/dimas/belajar-rust/daftar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/daftar\`
        Antrean: [22000, 18000, 15000]
        Jumlah pesanan: 3
        Pesanan pertama: 22000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris pertama membuat vector berisi tiga harga pesanan yang sedang menunggu. Tipe `Vec<u32>` dibaca "vector berisi `u32`". Tanpa keterangan tipe itu, program tetap ter-compile, tetapi compiler akan memilih `i32` untuk angka bulat seperti di sub-bab 2.2, padahal harga di program kasir selalu `u32`. Menulis tipenya sekali di sini membuat setiap elemen ikut bertipe `u32`.',
      ),
      p(
        'Sisanya terasa akrab. `{:?}` mencetak seluruh isi vector di antara kurung siku, persis seperti array. `len` memberi jumlah elemen, dan `antrean[0]` mengambil elemen pertama, karena posisi dihitung dari 0. Sejauh ini vector terlihat seperti array dengan nama lain. Perbedaannya baru tampak saat isinya bertambah.',
      ),

      h2('2. Vector kosong yang bertambah'),
      p(
        'Kedai baru buka, belum ada pesanan. Antrean dimulai kosong, lalu bertambah setiap kali kasir mencatat pesanan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut antrean: Vec<u32> = Vec::new();
            println!("Buka kedai: {antrean:?}, kosong {}", antrean.is_empty());
            antrean.push(22_000);
            antrean.push(18_000);
            antrean.push(15_000);
            println!("Sesudah tiga pesanan: {antrean:?}");
            println!("Panjang {}, kosong {}", antrean.len(), antrean.is_empty());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling daftar v0.1.0 (/home/dimas/belajar-rust/daftar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/daftar\`
        Buka kedai: [], kosong true
        Sesudah tiga pesanan: [22000, 18000, 15000]
        Panjang 3, kosong false
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`Vec::new()` membuat vector kosong. Dua titik dua di tengahnya menandakan associated function milik tipe `Vec`, bentuk yang sama dengan `String::from` dan `Pesanan::baru` di sub-bab 5.2. Karena vector kosong tidak berisi apa pun, compiler tidak bisa menebak tipe isinya dari nilai awal, sehingga keterangan `Vec<u32>` di sini bukan sekadar pilihan. Bagian Saat error-nya muncul memperlihatkan apa yang terjadi bila keterangan itu dihapus dan tidak ada petunjuk lain.',
      ),
      p(
        'Setiap `push` menambahkan satu harga di ujung belakang. Karena `push` mengubah isi vector, variabelnya harus `mut`, aturan yang sama dengan `push_str` pada `String` di sub-bab 4.4. `is_empty` menjawab apakah vector kosong, dan hasilnya berubah dari `true` menjadi `false` sesudah pesanan pertama masuk. Panjang antrean kini tiga, padahal saat program ditulis tidak ada angka tiga di mana pun. Itulah yang tidak bisa dilakukan array.',
      ),
      p(
        'Di balik layar, vector menyimpan elemennya di heap, berurutan dan bersebelahan. Rust Book menjelaskan bahwa bila ruang yang sudah dipesan tidak cukup untuk elemen baru, vector memesan ruang baru yang lebih besar dan menyalin seluruh elemen lama ke sana. Kamu tidak perlu mengurus itu sendiri, tetapi kenyataan inilah yang menjelaskan aturan pinjam di bagian 5.',
      ),

      h2('3. Membaca dengan index dan get'),
      p(
        'Rust Book menunjukkan dua cara membaca satu elemen, dan keduanya berbeda tajam saat posisi yang diminta tidak ada.',
      ),
      code(
        'rust',
        `
        fn main() {
            let antrean: Vec<u32> = vec![22_000, 18_000, 15_000];
            let kedua = antrean[1];
            println!("Index 1: {kedua}");
            println!("get(1): {:?}", antrean.get(1));
            println!("get(10): {:?}", antrean.get(10));
            match antrean.get(10) {
                Some(harga) => println!("Pesanan nomor 11 seharga {harga}"),
                None => println!("Belum ada pesanan nomor 11"),
            }
            let kesebelas = antrean[10];
            println!("Index 10: {kesebelas}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling daftar v0.1.0 (/home/dimas/belajar-rust/daftar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/daftar\`
        Index 1: 18000
        get(1): Some(18000)
        get(10): None
        Belum ada pesanan nomor 11

        thread 'main' (97) panicked at src/main.rs:11:28:
        index out of bounds: the len is 3 but the index is 10
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`antrean[1]` memberi 18.000, elemen kedua. Karena `u32` bertipe `Copy`, angkanya disalin ke `kedua` dan vector tetap utuh. `get(1)` memberi elemen yang sama, tetapi dibungkus `Some`, dan isinya adalah reference ke elemen itu, bukan salinannya. Untuk posisi 10, `get` mengembalikan `None`, dan `match` memilih cabang yang mencetak "Belum ada pesanan nomor 11". Program masih berjalan normal sampai baris ini.',
      ),
      p(
        'Baris `antrean[10]` lain ceritanya. Program ter-compile, lalu panic saat berjalan, dengan pesan index out of bounds yang menyebut panjang vector 3 dan index yang diminta 10. Berbeda dengan array di sub-bab 2.4, compiler tidak menolak index 10 di sini, karena panjang vector baru diketahui saat program berjalan. Rust Book menyarankan kurung siku bila posisi yang tidak ada berarti bug yang memang pantas menghentikan program, dan `get` bila posisi yang tidak ada adalah kejadian biasa, misalnya nomor yang diketik pengguna.',
      ),
      table(
        ['Cara', 'Hasil bila posisinya ada', 'Hasil bila posisinya tidak ada'],
        [
          ['`antrean[i]`', 'Elemennya langsung', 'Panic, program berhenti'],
          [
            '`antrean.get(i)`',
            '`Some` berisi reference ke elemennya',
            '`None`, program berjalan terus',
          ],
          [
            '`antrean.first()` dan `antrean.last()`',
            '`Some` berisi elemen pertama atau terakhir',
            '`None` bila vector kosong',
          ],
        ],
      ),

      h2('4. Mengambil dengan pop dan remove'),
      p(
        'Pesanan yang sudah dibuat harus keluar dari antrean. Pesanan paling depan dilayani lebih dulu, dan pelanggan paling belakang kadang membatalkan pesanannya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut antrean: Vec<u32> = vec![22_000, 18_000, 15_000];
            let dilayani = antrean.remove(0);
            println!("Dilayani {dilayani}, sisa {antrean:?}");
            let batal = antrean.pop();
            println!("Batal {batal:?}, sisa {antrean:?}");
            antrean.insert(0, 25_000);
            println!("Sisipan di depan: {antrean:?}");
            println!("{:?}", antrean.pop());
            println!("{:?}", antrean.pop());
            println!("{:?}", antrean.pop());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling daftar v0.1.0 (/home/dimas/belajar-rust/daftar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/daftar\`
        Dilayani 22000, sisa [18000, 15000]
        Batal Some(15000), sisa [18000]
        Sisipan di depan: [25000, 18000]
        Some(18000)
        Some(25000)
        None
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`remove(0)` mengambil elemen di posisi 0 dan mengembalikannya langsung, tanpa `Option`, lalu menggeser semua elemen sesudahnya satu langkah ke depan. `pop` mengambil elemen terakhir dan mengembalikannya dalam `Option`. `insert(0, 25_000)` menyisipkan pesanan di posisi 0 dan menggeser sisanya ke belakang. Tiga `pop` terakhir mengosongkan vector, dan `pop` ketiga mengembalikan `None`, bukan panic, karena tidak ada lagi yang bisa diambil.',
      ),
      p(
        'Perhatikan perbedaan sikap kedua method itu terhadap vector kosong. `pop` menjawab dengan `None`, sedangkan `remove` dengan posisi di luar batas membuat program panic, dan bagian Saat error-nya muncul memperlihatkan pesannya. Dokumentasi `Vec` juga mengingatkan bahwa `remove` menggeser semua elemen sesudahnya, sehingga makin panjang vector, makin banyak pekerjaannya. Untuk antrean yang sering diambil dari depan, dokumentasi yang sama menyarankan `VecDeque`, koleksi lain di standard library yang tidak dibahas bab ini.',
      ),

      h2('5. Aturan pinjam tetap berlaku'),
      p(
        'Dimas ingin mengingat harga pesanan pertama, lalu mencatat pesanan baru, lalu mencetak harga yang diingatnya tadi. Ia menyimpan reference ke elemen pertama.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut antrean: Vec<u32> = vec![22_000, 18_000, 15_000];
            let pertama = &antrean[0];
            antrean.push(25_000);
            println!("Pesanan pertama: {pertama}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling daftar v0.1.0 (/home/dimas/belajar-rust/daftar)
        error[E0502]: cannot borrow \`antrean\` as mutable because it is also borrowed as immutable
         --> src/main.rs:4:5
          |
        3 |     let pertama = &antrean[0];
          |                    ------- immutable borrow occurs here
        4 |     antrean.push(25_000);
          |     ^^^^^^^^^^^^^^^^^^^^ mutable borrow occurs here
        5 |     println!("Pesanan pertama: {pertama}");
          |                                 ------- immutable borrow later used here

        For more information about this error, try \`rustc --explain E0502\`.
        error: could not compile \`daftar\` (bin "daftar") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Error `E0502` ini adalah aturan dari sub-bab 4.4. Selama ada pinjaman untuk dibaca yang masih akan dipakai, tidak boleh ada pinjaman untuk mengubah. Tanda dan pada `&antrean[0]` membuat pinjaman baca, `push` membutuhkan pinjaman ubah, dan `println!` di baris terakhir masih memakai pinjaman baca itu. Ketiga label di pesan menunjuk tepat ketiga tempat tersebut.',
      ),
      p(
        'Sepintas aturannya terasa berlebihan, karena `push` menambah di belakang sedangkan reference menunjuk elemen di depan. Rust Book menjelaskan kenapa compiler tetap benar. Bila ruang vector tidak cukup, `push` memesan ruang baru dan memindahkan seluruh elemen ke sana, termasuk elemen pertama. Reference `pertama` akan tetap menunjuk alamat lama yang sudah dikembalikan, dangling reference dari sub-bab 4.3. Compiler tidak tahu apakah kapasitasnya cukup, jadi ia menolak setiap kemungkinan itu.',
      ),
      p(
        'Perbaikannya bergantung pada apa yang sebenarnya dibutuhkan. Bila yang perlu diingat hanya harganya, salin angkanya dengan menghapus tanda dan, karena `u32` bertipe `Copy`. Bila yang dibutuhkan memang reference, ambil reference itu sesudah `push`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut antrean: Vec<u32> = vec![22_000, 18_000, 15_000];
            let pertama = antrean[0];
            antrean.push(25_000);
            println!("Pesanan pertama: {pertama}");
            println!("Antrean: {antrean:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling daftar v0.1.0 (/home/dimas/belajar-rust/daftar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/daftar\`
        Pesanan pertama: 22000
        Antrean: [22000, 18000, 15000, 25000]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),

      h2('Coba sendiri'),
      p(
        'Tulis program yang memulai antrean kosong, mencetak pesanan pertama dan terakhir dengan `first` dan `last`, menambahkan dua pesanan, lalu mencetak keduanya lagi. Tebak dulu apa yang dicetak baris pertama sebelum menjalankannya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut antrean: Vec<u32> = Vec::new();
            println!("{:?} {:?}", antrean.first(), antrean.last());
            antrean.push(22_000);
            antrean.push(15_000);
            println!("{:?} {:?}", antrean.first(), antrean.last());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling daftar v0.1.0 (/home/dimas/belajar-rust/daftar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/daftar\`
        None None
        Some(22000) Some(15000)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Vector kosong tidak punya elemen pertama maupun terakhir, sehingga keduanya `None`. Pola ini akan terus muncul di standard library. Pertanyaan yang jawabannya bisa tidak ada dijawab dengan `Option`, bukan dengan panic dan bukan dengan nilai palsu seperti 0.',
      ),

      h2('Rangkuman'),
      ul(
        'Vector, `Vec<T>`, menyimpan nilai bertipe sama di heap, sehingga jumlahnya boleh bertambah dan berkurang saat program berjalan.',
        '`vec![...]` membuat vector berisi nilai awal. `Vec::new()` membuat vector kosong, dan tipenya perlu disebut bila compiler tidak punya petunjuk lain.',
        '`push`, `pop`, `insert`, dan `remove` mengubah vector, jadi variabelnya harus `mut`. `pop` mengembalikan `Option`, sedangkan `remove` di luar batas membuat panic.',
        'Kurung siku membuat panic bila posisinya tidak ada. `get`, `first`, dan `last` mengembalikan `Option`.',
        'Reference ke elemen tidak boleh hidup melewati `push`, karena `push` bisa memindahkan seluruh isi vector ke ruang baru.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Layar antrean Kopi Pagi memanggil pelanggan dengan nomor 1, 2, dan 3. Dimas menulis fungsi yang mencari harga pesanan berdasarkan nomor itu. Parameternya `&[u32]`, slice dari sub-bab 4.5, supaya fungsi bisa menerima vector maupun array.',
      ),
      code(
        'rust',
        `
        fn harga_nomor(antrean: &[u32], nomor: usize) -> u32 {
            antrean[nomor]
        }

        fn main() {
            let antrean: Vec<u32> = vec![22_000, 18_000, 15_000];
            for nomor in 1..=3 {
                println!("Nomor {nomor}: {}", harga_nomor(&antrean, nomor));
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling daftar v0.1.0 (/home/dimas/belajar-rust/daftar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.08s
             Running \`target/debug/daftar\`
        Nomor 1: 18000
        Nomor 2: 15000

        thread 'main' (254) panicked at src/main.rs:2:5:
        index out of bounds: the len is 3 but the index is 3
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ada dua bug, dan yang pertama lebih berbahaya daripada yang kedua. Nomor 1 mendapat 18.000, padahal pesanan pertama seharga 22.000. Manusia menghitung dari 1, vector dari 0, dan fungsi ini lupa menerjemahkan keduanya, sehingga setiap pelanggan membayar harga pesanan orang di belakangnya tanpa ada pesan apa pun. Bug kedua justru yang menghentikan program. Nomor 3 meminta index 3, yang tidak ada di vector berisi tiga elemen.',
      ),
      p(
        'Perbaikannya menerjemahkan nomor menjadi index di satu tempat, dan menjawab dengan `Option` karena nomor yang dipanggil bisa saja tidak ada di antrean.',
      ),
      code(
        'rust',
        `
        fn harga_nomor(antrean: &[u32], nomor: usize) -> Option<u32> {
            if nomor == 0 {
                return None;
            }
            antrean.get(nomor - 1).copied()
        }

        fn main() {
            let antrean: Vec<u32> = vec![22_000, 18_000, 15_000];
            for nomor in 0..=4 {
                match harga_nomor(&antrean, nomor) {
                    Some(harga) => println!("Nomor {nomor}: {harga}"),
                    None => println!("Nomor {nomor}: tidak ada di antrean"),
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
           Compiling daftar v0.1.0 (/home/dimas/belajar-rust/daftar)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/daftar\`
        Nomor 0: tidak ada di antrean
        Nomor 1: 22000
        Nomor 2: 18000
        Nomor 3: 15000
        Nomor 4: tidak ada di antrean
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pemeriksaan `nomor == 0` dilakukan lebih dulu, karena `0 - 1` pada `usize` adalah overflow dari sub-bab 2.2. `get` mengembalikan `Option<&u32>`, reference ke elemen di dalam vector, dan `copied` mengubahnya menjadi `Option<u32>` berisi salinan angkanya, sehingga pemanggil tidak memegang pinjaman apa pun. Perhatikan juga `&antrean` yang dikirim ke parameter `&[u32]`. Vector dipinjam sebagai slice, mekanisme deref coercion yang sama dengan `&String` menjadi `&str` di sub-bab 4.6.',
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama muncul saat vector kosong dibuat tanpa keterangan tipe dan tanpa `push` yang bisa dijadikan petunjuk.',
      ),
      code(
        'rust',
        `
        fn main() {
            let antrean = Vec::new();
            println!("{}", antrean.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling daftar v0.1.0 (/home/dimas/belajar-rust/daftar)
        error[E0282]: type annotations needed for \`Vec<_>\`
         --> src/main.rs:2:9
          |
        2 |     let antrean = Vec::new();
          |         ^^^^^^^   ---------- type must be known at this point
          |
        help: consider giving \`antrean\` an explicit type, where the type for type parameter \`T\` is specified
          |
        2 |     let antrean: Vec<T> = Vec::new();
          |                ++++++++

        For more information about this error, try \`rustc --explain E0282\`.
        error: could not compile \`daftar\` (bin "daftar") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya sama dengan `None` tanpa tipe di sub-bab 5.4, hanya kali ini untuk `Vec<_>`. Garis bawah di dalam kurung sudut berarti tipe isi yang belum diketahui. Saran `help` menulis `Vec<T>`, dan T harus kamu ganti dengan tipe sebenarnya, misalnya `Vec<u32>`. Rust Book mencatat bahwa keterangan ini tidak diperlukan bila ada `push` sesudahnya, karena compiler menyimpulkan tipe isi dari nilai pertama yang dimasukkan.',
      ),
      p('Error kedua muncul saat `push` dipanggil pada vector yang tidak `mut`.'),
      code(
        'rust',
        `
        fn main() {
            let antrean = vec![22_000, 18_000];
            antrean.push(15_000);
            println!("{antrean:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling daftar v0.1.0 (/home/dimas/belajar-rust/daftar)
        error[E0596]: cannot borrow \`antrean\` as mutable, as it is not declared as mutable
         --> src/main.rs:3:5
          |
        3 |     antrean.push(15_000);
          |     ^^^^^^^ cannot borrow as mutable
          |
        help: consider changing this to be mutable
          |
        2 |     let mut antrean = vec![22_000, 18_000];
          |         +++

        For more information about this error, try \`rustc --explain E0596\`.
        error: could not compile \`daftar\` (bin "daftar") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kode `E0596` dan sarannya sama persis dengan `push_str` di sub-bab 4.4. Pesannya berbicara tentang meminjam, bukan tentang mengubah, karena `push` bekerja lewat `&mut self`, pinjaman ubah atas vector. Variabel yang tidak `mut` tidak bisa dipinjam untuk diubah.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`type annotations needed for` `Vec<_>`',
            'Vector kosong tanpa tipe dan tanpa `push` sesudahnya',
            '`let antrean: Vec<u32> = Vec::new();`',
          ],
          [
            '`cannot borrow` `antrean` `as mutable, as it is not declared as mutable`',
            '`push`, `pop`, `insert`, atau `remove` pada variabel tanpa `mut`',
            '`let mut antrean`',
          ],
          [
            '`cannot borrow` `antrean` `as mutable because it is also borrowed as immutable`',
            'Reference ke elemen masih dipakai sesudah `push`',
            'Salin nilainya, atau ambil reference sesudah `push`',
          ],
          [
            '`index out of bounds: the len is 3 but the index is 10`',
            'Kurung siku dengan posisi yang tidak ada',
            '`get`, lalu tangani `None`',
          ],
          [
            '`removal index (is 5) should be < len (is 3)`',
            '`remove` dengan posisi yang tidak ada',
            'Periksa `len` lebih dulu, atau pakai `pop` untuk elemen terakhir',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai array untuk daftar yang jumlahnya berubah',
            'Array sudah dikenal sejak Bab 2',
            'Panjang array tetap, sehingga pesanan ke sekian tidak punya tempat',
          ],
          [
            'Memakai kurung siku untuk posisi dari ketikan pengguna',
            'Lebih pendek daripada `get`',
            'Posisi yang tidak ada membuat panic dan seluruh antrean hilang',
          ],
          [
            'Menyamakan nomor antrean dengan index',
            'Keduanya sama-sama angka urutan',
            'Nomor dimulai dari 1, index dari 0, dan selisihnya diam-diam memberi elemen yang salah',
          ],
          [
            'Memegang reference ke elemen sambil menambah isi vector',
            'Elemen yang dipinjam tidak disentuh `push`',
            '`push` bisa memindahkan seluruh isi vector, sehingga compiler menolaknya',
          ],
        ],
      ),
      p(
        'Kesalahan ketiga paling sulit dilihat, karena programnya tidak berhenti. Simpan terjemahan dari nomor ke index di satu fungsi, seperti `harga_nomor` di studi kasus, dan jangan menulis `nomor - 1` di banyak tempat.',
      ),
      callout(
        'tip',
        'Vector atau array',
        'Rust Book menyarankan array bila jumlah elemennya pasti tetap, misalnya tujuh hari dalam seminggu atau lima menu di sub-bab 3.5, dan vector untuk selebihnya. Bila ragu, pilih vector.',
      ),

      references(
        {
          label: 'Storing Lists of Values with Vectors',
          href: 'https://doc.rust-lang.org/stable/book/ch08-01-vectors.html',
          source: 'The Rust Programming Language',
          note: 'Membuat, mengubah, dan membaca vector, serta alasan aturan pinjam pada push',
        },
        {
          label: 'Common Collections',
          href: 'https://doc.rust-lang.org/stable/book/ch08-00-common-collections.html',
          source: 'The Rust Programming Language',
          note: 'Vector, string, dan hash map disimpan di heap',
        },
        {
          label: 'Struct Vec',
          href: 'https://doc.rust-lang.org/std/vec/struct.Vec.html',
          source: 'The Rust Standard Library',
          note: 'Method push, pop, insert, remove, get, first, last, dan is_empty',
        },
      ),
    ],
  ),
  written(
    'mengulang-vec',
    'Mengulang dan Mengubah Isi Vec',
    20,
    'Tiga cara mengulang vector dengan for, yaitu meminjam untuk dibaca, meminjam untuk diubah, dan mengambil alih, vector berisi struct dan fungsi yang menerima slice, mengambil String keluar dari vector, enum untuk menyimpan beberapa jenis nilai, serta sort dan contains.',
    [
      p(
        'Antrean di sub-bab 1.1 baru bisa ditambah dan diambil satu per satu. Pekerjaan kasir yang sesungguhnya menyentuh seluruh isinya sekaligus. Menjelang tutup, Bu Rina ingin tahu total pesanan hari itu. Awal bulan, semua harga naik 2.000. Dan struk tidak hanya berisi pesanan, tetapi juga baris diskon dan catatan untuk barista.',
      ),
      p(
        'Sub-bab ini membahas cara mengulang vector dengan `for`. Hampir semua yang dibutuhkan sudah kamu pelajari di Rust Dasar, yaitu `for` di sub-bab 3.4, pinjaman di Bab 4, struct dan enum di Bab 5. Yang baru adalah cara ketiganya bertemu, dan satu aturan yang tidak berlaku pada array berisi angka, yaitu bahwa `for` bisa memindahkan vector.',
      ),

      terms(
        {
          term: 'iterasi',
          meaning:
            'Mengunjungi elemen sebuah koleksi satu per satu, biasanya dengan `for`. Satu putaran `for` disebut satu iterasi. Rust Book membahas mesin di baliknya, iterator, di bab tersendiri. Di sub-bab ini cukup tahu bahwa `for` bisa mengunjungi isi vector dengan tiga cara.',
        },
        {
          term: '`for x in &v`',
          meaning:
            'Mengulang sambil meminjam vector untuk dibaca. Setiap `x` adalah reference ke satu elemen, dan vector tetap utuh serta bisa dipakai sesudah perulangan.',
        },
        {
          term: '`for x in &mut v`',
          meaning:
            'Mengulang sambil meminjam vector untuk diubah. Setiap `x` adalah mutable reference, sehingga elemennya bisa diganti lewat tanda bintang, dereference dari sub-bab 4.4.',
        },
        {
          term: '`for x in v`',
          meaning:
            'Mengulang sambil mengambil alih vector. Setiap `x` adalah elemen itu sendiri, bukan pinjaman. Vector berpindah ke perulangan dan tidak bisa dipakai lagi sesudahnya, kecuali elemennya bertipe `Copy` dan yang diulang adalah array.',
        },
        {
          term: 'slice `&[T]`',
          meaning:
            'Pinjaman atas deretan elemen bersebelahan, bentuk yang sama dengan `&str` untuk teks di sub-bab 4.5. Fungsi yang hanya membaca daftar sebaiknya menerima `&[Pesanan]`, bukan `&Vec<Pesanan>`, karena slice bisa dibuat dari vector, array, atau sebagian keduanya.',
        },
        {
          term: '`clone`',
          meaning:
            'Method dari sub-bab 4.2 yang membuat salinan lengkap sebuah nilai, termasuk data di heap. Untuk vector berisi `String`, `clone` pada satu elemen menyalin teksnya, sehingga elemen asli tetap di vector.',
        },
      ),

      h2('1. Membaca setiap elemen'),
      p('Buat project baru, lalu jumlahkan seluruh antrean.'),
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
      code(
        'rust',
        `
        fn main() {
            let antrean: Vec<u32> = vec![22_000, 18_000, 15_000];
            let mut total = 0;
            for harga in &antrean {
                println!("Pesanan {harga}");
                total += *harga;
            }
            println!("Total {total}, antrean masih {} pesanan", antrean.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.10s
             Running \`target/debug/kas\`
        Pesanan 22000
        Pesanan 18000
        Pesanan 15000
        Total 55000, antrean masih 3 pesanan
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Tanda dan di depan `antrean` membuat `for` meminjam vector untuk dibaca. Setiap putaran, `harga` berisi reference ke satu elemen, tipenya `&u32`. `println!` bisa mencetaknya langsung, sedangkan penjumlahan memakai `*harga`, tanda bintang yang mengikuti reference ke angkanya. Sesudah perulangan, pinjaman berakhir, dan baris terakhir masih bisa membaca `antrean.len()`.',
      ),
      p(
        'Cara ini yang paling sering dipakai. Rust Book menyarankan mengulang seluruh elemen dengan cara ini, alih-alih memakai index untuk mengambilnya satu per satu seperti `for i in 0..antrean.len()` lalu `antrean[i]`. Dengan meminjam vector langsung, tidak ada index yang bisa salah hitung.',
      ),

      h2('2. Mengubah setiap elemen'),
      p('Awal bulan, semua harga menu naik 2.000.'),
      code(
        'rust',
        `
        fn main() {
            let mut harga_menu: Vec<u32> = vec![18_000, 22_000, 15_000];
            for harga in &mut harga_menu {
                *harga += 2_000;
            }
            println!("Harga baru: {harga_menu:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.06s
             Running \`target/debug/kas\`
        Harga baru: [20000, 24000, 17000]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`&mut harga_menu` meminjam vector untuk diubah, sehingga vector-nya harus `mut`. Setiap `harga` kini bertipe `&mut u32`, alamat elemen yang boleh diubah. Tanda bintang di `*harga += 2_000` berarti "ubah angka yang ditunjuk", bukan "ubah reference-nya". Rust Book memakai bentuk yang sama, dan bagian Saat error-nya muncul memperlihatkan pesan compiler bila tanda bintang itu lupa ditulis.',
      ),

      h2('3. Perulangan yang memindahkan vector'),
      p(
        'Cara ketiga menulis `for` tanpa tanda dan sama sekali. Dimas mencetak daftar nama menu, lalu ingin mencetak jumlahnya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let menu: Vec<String> = vec![String::from("Latte"), String::from("Kopi susu")];
            for nama in menu {
                println!("{nama}");
            }
            println!("{}", menu.len());
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
        error[E0382]: borrow of moved value: \`menu\`
         --> src/main.rs:6:20
          |
        2 |     let menu: Vec<String> = vec![String::from("Latte"), String::from("Kopi susu")];
          |         ---- move occurs because \`menu\` has type \`Vec<String>\`, which does not implement the \`Copy\` trait
        3 |     for nama in menu {
          |                 ---- \`menu\` moved due to this implicit call to \`.into_iter()\`
        ...
        6 |     println!("{}", menu.len());
          |                    ^^^^ value borrowed here after move
          |
        note: the \`for\` loop is desugared into a call to \`std::iter::IntoIterator::into_iter\`, which takes ownership of the receiver \`self\`, which moves \`menu\`
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/iter/traits/collect.rs:312:17
        help: consider iterating over a slice of the \`Vec<String>\`'s content to avoid moving into the \`for\` loop
          |
        3 |     for nama in &menu {
          |                 +

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`kas\` (bin "kas") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan `E0382` ini sudah kamu kenal dari sub-bab 4.1, tetapi tempat perpindahannya baru. Label di baris 3 menyebut `menu` berpindah karena pemanggilan tersembunyi `.into_iter()`, dan baris `note` menjelaskan bahwa `for` diterjemahkan compiler menjadi pemanggilan itu, yang mengambil alih kepemilikan. Tanpa tanda dan, `for` menerima vector-nya sendiri, membagikan setiap `String` ke `nama`, dan setiap `nama` dibuang di akhir putarannya. Sesudah perulangan, tidak ada lagi vector yang bisa dihitung panjangnya.',
      ),
      p(
        'Saran `help` sudah tepat, tambahkan tanda dan. Pilih cara mengulang berdasarkan apa yang akan terjadi pada vector sesudahnya.',
      ),
      table(
        ['Bentuk', 'Isi variabel setiap putaran', 'Vector sesudah perulangan'],
        [
          ['`for x in &v`', 'Reference untuk dibaca, `&T`', 'Utuh, bisa dipakai lagi'],
          ['`for x in &mut v`', 'Reference untuk diubah, `&mut T`', 'Utuh, isinya mungkin berubah'],
          ['`for x in v`', 'Elemennya sendiri, `T`', 'Sudah berpindah, tidak bisa dipakai'],
        ],
      ),
      p(
        'Cara ketiga bukan kesalahan. Ia tepat saat vector memang tidak dibutuhkan lagi dan setiap elemennya ingin dipindahkan ke tempat lain, misalnya setiap `String` dimasukkan ke struct baru. Ia hanya salah bila vector masih akan dipakai.',
      ),

      h2('4. Vector berisi struct'),
      p(
        'Pesanan di program kasir bukan sekadar harga. Struct `Pesanan` dari sub-bab 5.1 menyimpan nama menu, harga, dan jumlah gelas. Vector bisa menampung struct seperti menampung angka.',
      ),
      code(
        'rust',
        `
        struct Pesanan {
            menu: String,
            harga: u32,
            jumlah: u32,
        }

        impl Pesanan {
            fn baru(menu: &str, harga: u32, jumlah: u32) -> Self {
                Pesanan {
                    menu: menu.to_string(),
                    harga,
                    jumlah,
                }
            }
        }

        fn total(daftar: &[Pesanan]) -> u32 {
            let mut hasil = 0;
            for pesanan in daftar {
                hasil += pesanan.harga * pesanan.jumlah;
            }
            hasil
        }

        fn main() {
            let mut daftar: Vec<Pesanan> = Vec::new();
            daftar.push(Pesanan::baru("Latte", 22_000, 2));
            daftar.push(Pesanan::baru("Kopi susu", 18_000, 1));
            for pesanan in &daftar {
                println!("{} x {} @ {}", pesanan.jumlah, pesanan.menu, pesanan.harga);
            }
            println!("Total: {}", total(&daftar));
            println!("Pesanan terakhir: {}", daftar[daftar.len() - 1].menu);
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
        2 x Latte @ 22000
        1 x Kopi susu @ 18000
        Total: 62000
        Pesanan terakhir: Kopi susu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Fungsi `total` menerima `&[Pesanan]`, slice berisi pesanan, dan `main` mengirim `&daftar`, reference ke vector. Compiler mengubah reference ke vector menjadi slice secara otomatis, sama seperti `&String` menjadi `&str` di sub-bab 4.6. Alasan memilih slice sama dengan alasan memilih `&str` di sub-bab 4.6. Fungsi yang sama kini bisa menerima array pesanan atau sebagian vector seperti `&daftar[1..]`, bukan hanya vector utuh.',
      ),
      p(
        'Di dalam `total`, `for pesanan in daftar` tidak memakai tanda dan, karena `daftar` sudah reference. Mengulang reference ke slice memberi reference ke setiap elemen, dan titik di `pesanan.harga` mengikuti reference itu ke field-nya, seperti method di sub-bab 5.2. Baris terakhir `main` membaca field `menu` dari elemen terakhir lewat kurung siku. Itu boleh, karena yang diambil hanya dibaca untuk dicetak. Bagian berikutnya memperlihatkan apa yang terjadi bila elemen itu ingin dipindahkan ke variabel.',
      ),

      h2('5. Mengambil String keluar dari vector'),
      p('Dimas ingin menyimpan menu pertama ke variabel `favorit`.'),
      code(
        'rust',
        `
        fn main() {
            let menu: Vec<String> = vec![String::from("Latte"), String::from("Kopi susu")];
            let favorit = menu[0];
            println!("{favorit}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
        error[E0507]: cannot move out of index of \`Vec<String>\`
         --> src/main.rs:3:19
          |
        3 |     let favorit = menu[0];
          |                   ^^^^^^^ move occurs because value has type \`String\`, which does not implement the \`Copy\` trait
          |
        help: consider borrowing here
          |
        3 |     let favorit = &menu[0];
          |                   +
        help: consider cloning the value if the performance cost is acceptable
          |
        3 |     let favorit = menu[0].clone();
          |                          ++++++++

        For more information about this error, try \`rustc --explain E0507\`.
        error: could not compile \`kas\` (bin "kas") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`let favorit = menu[0];` mencoba memindahkan `String` pertama ke `favorit`. Untuk `u32` di sub-bab 1.1, ini berjalan karena angkanya disalin. Untuk `String`, memindahkan berarti vector kehilangan elemen pertamanya tetapi masih mengira punya dua elemen, dan saat vector dibuang, ia akan membebaskan teks yang kini dimiliki `favorit`. Compiler menolaknya dengan `E0507`, cannot move out of index, tidak bisa memindahkan keluar lewat index.',
      ),
      p(
        'Dua saran `help` di pesannya adalah dua dari tiga jalan keluar. Jalan ketiga adalah method yang memang mengeluarkan elemen dari vector.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut menu: Vec<String> = vec![String::from("Latte"), String::from("Kopi susu")];
            let dipinjam = &menu[0];
            println!("Dipinjam: {dipinjam}");
            let disalin = menu[0].clone();
            let diambil = menu.remove(0);
            println!("Disalin: {disalin}, diambil: {diambil}, sisa {menu:?}");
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
        Dipinjam: Latte
        Disalin: Latte, diambil: Latte, sisa ["Kopi susu"]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Meminjam dengan tanda dan tidak memindahkan apa pun dan cukup untuk membaca. `clone` membuat salinan teks, sehingga vector tetap berisi dua menu dan `disalin` punya teksnya sendiri. `remove` mengeluarkan elemen dari vector secara resmi, sehingga kepemilikannya berpindah tanpa masalah dan vector tinggal berisi satu menu. Pinjaman `dipinjam` sudah tidak dipakai saat `remove` dipanggil, jadi aturan pinjam dari sub-bab 1.1 tidak dilanggar.',
      ),

      h2('6. Satu vector, beberapa jenis baris'),
      p(
        'Vector hanya menyimpan satu tipe. Struk Kopi Pagi berisi tiga jenis baris, yaitu pesanan dengan nama dan harga, diskon berupa angka, dan catatan berupa teks. Rust Book menyarankan enum untuk keadaan seperti ini. Setiap varian enum boleh membawa data yang berbeda, tetapi semuanya tetap satu tipe.',
      ),
      code(
        'rust',
        `
        enum Baris {
            Pesanan { menu: String, harga: u32 },
            Diskon(u32),
            Catatan(String),
        }

        fn main() {
            let struk: Vec<Baris> = vec![
                Baris::Pesanan {
                    menu: String::from("Latte"),
                    harga: 22_000,
                },
                Baris::Pesanan {
                    menu: String::from("Kopi susu"),
                    harga: 18_000,
                },
                Baris::Catatan(String::from("Latte tanpa gula")),
                Baris::Diskon(4_000),
            ];
            let mut total = 0;
            for baris in &struk {
                match baris {
                    Baris::Pesanan { menu, harga } => {
                        println!("{menu:<12}{harga:>8}");
                        total += *harga;
                    }
                    Baris::Diskon(potongan) => {
                        println!("{:<12}{:>8}", "Diskon", potongan);
                        total -= *potongan;
                    }
                    Baris::Catatan(teks) => println!("  catatan: {teks}"),
                }
            }
            println!("{:<12}{:>8}", "Total", total);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.07s
             Running \`target/debug/kas\`
        Latte          22000
        Kopi susu      18000
          catatan: Latte tanpa gula
        Diskon          4000
        Total          36000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Vector bertipe `Vec<Baris>`, dan keempat elemennya sama-sama `Baris`, walaupun isinya berbeda bentuk. Saat perulangan meminjam `&struk`, setiap `baris` adalah reference, dan pola `Baris::Pesanan { menu, harga }` mengikat `menu` dan `harga` sebagai reference ke field di dalamnya. Itulah sebabnya penjumlahan menulis `*harga`. `match` wajib lengkap seperti di sub-bab 5.3, sehingga jenis baris keempat yang ditambahkan suatu hari nanti tidak bisa terlupa saat mencetak struk.',
      ),
      p(
        'Rust Book menjelaskan kenapa vector harus tahu tipe isinya saat compile, yaitu supaya compiler tahu berapa ruang heap yang dibutuhkan setiap elemen, dan supaya setiap operasi pada elemennya bisa diperiksa. Enum memenuhi keduanya, selama jenis barisnya diketahui saat program ditulis.',
      ),

      h2('7. Mengurutkan dan mencari'),
      p('Dua method lain yang sering dibutuhkan adalah memeriksa isi dan mengurutkan.'),
      code(
        'rust',
        `
        fn main() {
            let mut harga_menu: Vec<u32> = vec![22_000, 15_000, 18_000];
            println!("Ada menu 15.000? {}", harga_menu.contains(&15_000));
            println!("Ada menu 30.000? {}", harga_menu.contains(&30_000));
            harga_menu.sort();
            println!("Urut naik: {harga_menu:?}");
            harga_menu.reverse();
            println!("Urut turun: {harga_menu:?}");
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
        Ada menu 15.000? true
        Ada menu 30.000? false
        Urut naik: [15000, 18000, 22000]
        Urut turun: [22000, 18000, 15000]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`contains` menerima reference ke nilai yang dicari, itulah sebabnya ditulis `&15_000`. Method ini hanya membandingkan, jadi tidak perlu memiliki nilainya. `sort` mengurutkan dari kecil ke besar, dan `reverse` membalik urutannya. Keduanya mengubah vector di tempat, sehingga vector-nya harus `mut` dan tidak ada vector baru yang dikembalikan.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis fungsi `terbesar` yang mencari pesanan dengan subtotal terbesar. Daftar bisa kosong, jadi hasilnya `Option`. Isi `Option` adalah reference ke pesanan di dalam slice, sehingga pesanan tidak perlu disalin.',
      ),
      code(
        'rust',
        `
        struct Pesanan {
            menu: String,
            harga: u32,
            jumlah: u32,
        }

        fn terbesar(daftar: &[Pesanan]) -> Option<&Pesanan> {
            let mut hasil = None;
            let mut nilai = 0;
            for pesanan in daftar {
                let subtotal = pesanan.harga * pesanan.jumlah;
                if subtotal > nilai {
                    nilai = subtotal;
                    hasil = Some(pesanan);
                }
            }
            hasil
        }

        fn main() {
            let daftar = vec![
                Pesanan {
                    menu: String::from("Latte"),
                    harga: 22_000,
                    jumlah: 1,
                },
                Pesanan {
                    menu: String::from("Kopi susu"),
                    harga: 18_000,
                    jumlah: 3,
                },
            ];
            match terbesar(&daftar) {
                Some(pesanan) => println!("Terbesar: {}", pesanan.menu),
                None => println!("Belum ada pesanan"),
            }
            let kosong: Vec<Pesanan> = Vec::new();
            println!("Daftar kosong: {}", terbesar(&kosong).is_none());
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
        Terbesar: Kopi susu
        Daftar kosong: true
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kopi susu menang karena tiga gelas seharga 54.000 lebih besar daripada satu Latte seharga 22.000, walaupun harga per gelas Latte lebih mahal. Fungsi mengembalikan reference ke pesanan yang ada di dalam `daftar`, dan compiler menerima tipe `Option<&Pesanan>` tanpa keterangan lifetime, karena hanya ada satu masukan berupa pinjaman. Aturan itu disebut di sub-bab 4.6 dan dibahas tuntas di Bab 4.',
      ),

      h2('Rangkuman'),
      ul(
        '`for x in &v` meminjam untuk dibaca, `for x in &mut v` meminjam untuk diubah lewat `*x`, dan `for x in v` mengambil alih vector sehingga tidak bisa dipakai lagi.',
        'Vector bisa berisi struct. Fungsi yang hanya membaca daftar sebaiknya menerima slice `&[T]`, dan `&v` otomatis menjadi slice.',
        'Elemen yang bukan `Copy` tidak bisa dipindahkan keluar lewat kurung siku. Pinjam dengan tanda dan, salin dengan `clone`, atau keluarkan dengan `remove`.',
        'Untuk menyimpan beberapa jenis nilai dalam satu vector, bungkus dengan enum dan bongkar dengan `match`.',
        '`contains` menerima reference ke nilai yang dicari. `sort` dan `reverse` mengubah vector di tempat.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Kopi Pagi mengadakan promo, setiap Latte mendapat satu kue gratis. Dimas menambahkan kue itu ke daftar pesanan sambil memeriksa daftar yang sama.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut pesanan: Vec<String> = vec![
                String::from("Latte"),
                String::from("Kopi susu"),
                String::from("Latte"),
            ];
            for menu in &pesanan {
                if menu == "Latte" {
                    pesanan.push(String::from("Kue gratis"));
                }
            }
            println!("{pesanan:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
        error[E0502]: cannot borrow \`pesanan\` as mutable because it is also borrowed as immutable
          --> src/main.rs:9:13
           |
         7 |       for menu in &pesanan {
           |       -           --------
           |       |           |
           |       |           immutable borrow occurs here
           |  _____|           immutable borrow later used here
           | |
         8 | |         if menu == "Latte" {
         9 | |             pesanan.push(String::from("Kue gratis"));
           | |             ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ mutable borrow occurs here
        10 | |         }
        11 | |     }
           | |_____- this for loop borrows \`pesanan\` immutably, preventing mutation within its body
           |
           = help: consider using an index-based loop instead, or collecting modifications into a separate collection

        For more information about this error, try \`rustc --explain E0502\`.
        error: could not compile \`kas\` (bin "kas") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya sama dengan `E0502` di sub-bab 1.1, tetapi kali ini pinjaman bacanya adalah perulangan itu sendiri. Label terakhir menyebutnya langsung, `for` ini meminjam `pesanan` sehingga isinya tidak bisa diubah di dalam badannya. Di bahasa lain, menambah isi daftar yang sedang diulang bisa membuat perulangan tidak pernah berhenti, karena setiap kue gratis menambah satu putaran lagi, atau melompati elemen tanpa peringatan. Rust menolaknya sebelum program berjalan.',
      ),
      p(
        'Baris `help` menawarkan dua jalan, dan yang kedua paling jelas. Kumpulkan tambahan di vector terpisah, lalu gabungkan sesudah perulangan selesai.',
      ),
      code(
        'rust',
        `
        fn main() {
            let mut pesanan: Vec<String> = vec![
                String::from("Latte"),
                String::from("Kopi susu"),
                String::from("Latte"),
            ];
            let mut bonus: Vec<String> = Vec::new();
            for menu in &pesanan {
                if menu == "Latte" {
                    bonus.push(String::from("Kue gratis"));
                }
            }
            pesanan.extend(bonus);
            println!("{pesanan:?}");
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
        ["Latte", "Kopi susu", "Latte", "Kue gratis", "Kue gratis"]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Perulangan kini hanya membaca `pesanan` dan hanya mengubah `bonus`. Sesudah perulangan berakhir, pinjaman baca ikut berakhir, dan `extend` boleh mengubah `pesanan`. `extend` memindahkan setiap elemen `bonus` ke ujung `pesanan`, sehingga `bonus` sendiri tidak bisa dipakai lagi sesudahnya. Dua kue gratis untuk dua Latte, tepat seperti promonya.',
      ),

      h2('Saat error-nya muncul'),
      p('Error pertama muncul saat tanda bintang lupa ditulis di perulangan yang mengubah elemen.'),
      code(
        'rust',
        `
        fn main() {
            let mut harga_menu: Vec<u32> = vec![18_000, 22_000];
            for harga in &mut harga_menu {
                harga += 2_000;
            }
            println!("{harga_menu:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
        error[E0368]: binary assignment operation \`+=\` cannot be applied to type \`&mut u32\`
         --> src/main.rs:4:9
          |
        4 |         harga += 2_000;
          |         -----^^^^^^^^^
          |         |
          |         cannot use \`+=\` on type \`&mut u32\`
          |
        help: \`+=\` can be used on \`u32\` if you dereference the left-hand side
          |
        4 |         *harga += 2_000;
          |         +

        For more information about this error, try \`rustc --explain E0368\`.
        error: could not compile \`kas\` (bin "kas") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`harga` adalah `&mut u32`, alamat sebuah angka, bukan angkanya. Menambahkan 2.000 ke sebuah alamat tidak punya arti, jadi compiler menolak dengan `E0368`. Saran `help` menambahkan tanda bintang, persis bentuk yang benar di bagian 2.',
      ),
      p('Error kedua muncul saat yang dimasukkan ke vector adalah pinjaman, bukan nilainya.'),
      code(
        'rust',
        `
        fn main() {
            let mut menu: Vec<String> = vec![String::from("Latte")];
            let baru = String::from("Matcha");
            menu.push(&baru);
            println!("{menu:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling kas v0.1.0 (/home/dimas/belajar-rust/kas)
        error[E0308]: mismatched types
         --> src/main.rs:4:15
          |
        4 |     menu.push(&baru);
          |          ---- ^^^^^ expected \`String\`, found \`&String\`
          |          |
          |          arguments to this method are incorrect
          |
        note: method defined here
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/alloc/src/vec/mod.rs:962:11
        help: consider removing the borrow
          |
        4 -     menu.push(&baru);
        4 +     menu.push(baru);
          |

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`kas\` (bin "kas") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Vector bertipe `Vec<String>` memiliki setiap teksnya, jadi `push` meminta `String`, bukan `&String`. Baris `note` menunjuk definisi `push` di dalam source code standard library, yang tidak perlu kamu buka. Saran `help` menghapus tanda dan, dan itu memindahkan `baru` ke vector. Bila `baru` masih dibutuhkan sesudahnya, kirim `baru.clone()`.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`borrow of moved value` dengan label `implicit call to` `.into_iter()`',
            '`for x in v` tanpa tanda dan, lalu vector dipakai lagi',
            '`for x in &v`',
          ],
          [
            '`cannot move out of index of` `Vec<String>`',
            'Memindahkan elemen bukan `Copy` lewat kurung siku',
            '`&v[0]`, `v[0].clone()`, atau `v.remove(0)`',
          ],
          [
            '`binary assignment operation` `+=` `cannot be applied to type` `&mut u32`',
            'Tanda bintang lupa ditulis di perulangan `&mut`',
            '`*harga += 2_000`',
          ],
          [
            '`expected` `String`, `found` `&String`',
            '`push` diberi pinjaman',
            'Kirim nilainya, atau `clone` bila masih dibutuhkan',
          ],
          [
            '`this for loop borrows` `pesanan` `immutably`',
            'Vector diubah di dalam perulangan atas dirinya sendiri',
            'Kumpulkan perubahan di vector lain, lalu `extend`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menulis `for x in v` lalu memakai `v` lagi',
            'Pada array angka di Bab 3, bentuk ini tidak bermasalah',
            'Vector berpindah ke perulangan dan compiler menolak pemakaian berikutnya',
          ],
          [
            'Mengulang dengan `for i in 0..v.len()` dan `v[i]`',
            'Kebiasaan dari bahasa lain',
            'Lebih panjang dan membuka peluang index salah hitung',
          ],
          [
            'Menulis parameter `&Vec<Pesanan>`',
            'Argumennya memang vector',
            'Fungsi tidak bisa menerima array atau sebagian vector. `&[Pesanan]` menerima ketiganya',
          ],
          [
            'Membuat dua vector terpisah untuk dua jenis data yang saling berkaitan',
            'Setiap vector hanya boleh satu tipe',
            'Urutan di dua vector mudah tidak sinkron. Satu vector berisi enum atau struct menjaga keduanya bersama',
          ],
        ],
      ),
      p(
        'Kesalahan pertama berasal dari perbedaan yang halus. Array berisi `u32` bisa diulang tanpa tanda dan lalu dipakai lagi, karena setiap elemennya disalin. Vector berisi apa pun, termasuk angka, selalu berpindah. Biasakan menulis `&v` kecuali kamu memang ingin menghabiskan vector-nya.',
      ),
      callout(
        'info',
        'Iterator menyusul',
        'Ketiga bentuk `for` di sub-bab ini sebenarnya memanggil iterator, dan pesan `E0382` sudah menyebut namanya, `into_iter`. Bab 6 membahas iterator dan method seperti `map`, `filter`, dan `sum` yang bisa menggantikan banyak perulangan di sub-bab ini.',
      ),

      references(
        {
          label: 'Storing Lists of Values with Vectors',
          href: 'https://doc.rust-lang.org/stable/book/ch08-01-vectors.html',
          source: 'The Rust Programming Language',
          note: 'Bagian iterasi atas vector dan enum untuk menyimpan beberapa tipe',
        },
        {
          label: 'Struct Vec',
          href: 'https://doc.rust-lang.org/std/vec/struct.Vec.html',
          source: 'The Rust Standard Library',
          note: 'Method remove, extend, contains, dan sort',
        },
        {
          label: 'Primitive Type slice',
          href: 'https://doc.rust-lang.org/std/primitive.slice.html',
          source: 'The Rust Standard Library',
          note: 'Method sort, reverse, dan contains milik slice yang bisa dipakai vector',
        },
      ),
    ],
  ),
  written(
    'string-utf8',
    'String dan UTF-8',
    17,
    'String sebagai koleksi byte UTF-8, menyusun teks dengan push_str, push, tanda plus, dan format!, alasan Rust menolak index pada String, tiga cara melihat teks yaitu byte, char, dan grapheme cluster, serta method trim, to_uppercase, contains, replace, dan split_whitespace.',
    [
      p(
        'Kamu sudah memakai `String` sejak Bab 2, dan Bab 4 menjelaskan bagaimana ia dimiliki dan dipinjam. Rust Book menyimpan pembahasan `String` yang sesungguhnya untuk bab koleksi, karena di balik teks yang tampak sederhana, `String` adalah koleksi byte, mirip vector. Banyak kebingungan pemula tentang teks di Rust berasal dari dua hal ini sekaligus, yaitu bahwa `String` menyimpan byte, sedangkan manusia membaca huruf.',
      ),
      p(
        'Sub-bab ini mengikuti Rust Book. Kamu akan menyusun teks struk dari potongan-potongan, melihat kenapa `kode[0]` ditolak padahal `antrean[0]` diterima, dan mengenal method yang dipakai untuk mengurai ketikan kasir seperti "lt 2". Method terakhir itulah yang dipakai program rekap di sub-bab 1.5.',
      ),

      terms(
        {
          term: 'UTF-8',
          meaning:
            'Cara menyimpan teks sebagai deretan byte, yang dipakai `String` dan `&str` di Rust. Huruf Latin tanpa tanda memakai satu byte, huruf seperti é memakai dua, dan simbol seperti cangkir kopi memakai lebih banyak. Sub-bab 2.3 dan 4.5 sudah memperlihatkan akibatnya pada `len` dan pada slice.',
        },
        {
          term: '`push_str` dan `push`',
          meaning:
            '`push_str` menambahkan potongan teks bertipe `&str` ke ujung `String`. `push` menambahkan satu `char`, ditulis dengan tanda kutip tunggal. Keduanya mengubah `String`, jadi variabelnya harus `mut`, dan keduanya tidak mengambil alih argumennya.',
        },
        {
          term: '`format!`',
          meaning:
            'Macro yang bekerja seperti `println!`, tetapi mengembalikan hasilnya sebagai `String` alih-alih mencetaknya. Rust Book menyarankannya untuk menggabungkan banyak potongan, karena lebih mudah dibaca dan tidak mengambil alih satu pun argumennya.',
        },
        {
          term: 'Unicode scalar value',
          meaning:
            'Satu nilai Unicode, yang di Rust disimpan dalam satu `char`. Huruf é bisa ditulis sebagai satu nilai, atau sebagai huruf e biasa ditambah tanda aksen yang berdiri sebagai nilai tersendiri. Keduanya tampak sama di layar, tetapi jumlah `char`-nya berbeda.',
        },
        {
          term: 'grapheme cluster',
          meaning:
            'Apa yang dianggap manusia sebagai satu huruf, yang bisa terdiri atas beberapa `char`. Huruf e ditambah tanda aksen adalah dua `char` tetapi satu grapheme cluster. Rust Book mencatat bahwa standard library tidak menyediakan cara memecah teks menjadi grapheme cluster, dan pekerjaan itu diserahkan ke crate di crates.io.',
        },
        {
          term: '`split_whitespace`',
          meaning:
            'Method yang memecah teks di setiap rangkaian spasi, tab, atau baris baru, lalu memberikan potongannya satu per satu, misalnya untuk `for`. Spasi berlebih di awal, di akhir, atau di tengah tidak menghasilkan potongan kosong.',
        },
      ),

      h2('1. Menyusun String sedikit demi sedikit'),
      p('Buat project baru, lalu susun kepala struk.'),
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
            let mut kepala = String::new();
            kepala.push_str("Kopi Pagi");
            kepala.push('\\n');
            let kasir = String::from("Dimas");
            kepala.push_str("Kasir ");
            kepala.push_str(&kasir);
            println!("{kepala}");
            println!("Nama kasir masih bisa dipakai, {kasir}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/struk\`
        Kopi Pagi
        Kasir Dimas
        Nama kasir masih bisa dipakai, Dimas
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`String::new()` membuat teks kosong, seperti `Vec::new()` membuat vector kosong. `push_str` menambahkan potongan teks, dan `push` menambahkan satu karakter. Di sini karakternya adalah baris baru, ditulis dengan garis miring terbalik dan huruf n di antara tanda kutip tunggal, sehingga struk pindah ke baris kedua.',
      ),
      p(
        'Perhatikan `push_str(&kasir)`. Parameter `push_str` bertipe `&str`, pinjaman, sehingga `kasir` hanya dipinjam sebentar dan masih bisa dicetak di baris terakhir. Rust Book memakai contoh yang sama untuk menunjukkan bahwa `push_str` sengaja tidak mengambil alih argumennya. Tanda dan pada `&kasir` mengubah `&String` menjadi `&str` lewat deref coercion dari sub-bab 4.6.',
      ),

      h2('2. Menggabungkan dengan tanda plus dan format!'),
      p(
        'Rust juga mengizinkan tanda plus untuk menggabungkan dua teks. Hasilnya tidak selalu seperti dugaan.',
      ),
      code(
        'rust',
        `
        fn main() {
            let menu = String::from("Latte");
            let ukuran = String::from(" besar");
            let pesanan = menu + &ukuran;
            println!("{pesanan}");
            println!("Ukuran masih ada, {ukuran}");

            let kode = String::from("KP");
            let nomor = String::from("01");
            let meja = String::from("A3");
            let label = format!("{kode}-{nomor} meja {meja}");
            println!("{label}");
            println!("Semua masih ada, {kode} {nomor} {meja}");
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
        Latte besar
        Ukuran masih ada,  besar
        KP-01 meja A3
        Semua masih ada, KP 01 A3
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Rust Book menjelaskan bahwa tanda plus memanggil method `add` yang signature-nya kira-kira `fn add(self, s: &str) -> String`. Ada dua hal yang terbaca dari signature itu. Pertama, parameter pertamanya `self`, bukan `&self`, sehingga `menu` di sebelah kiri diambil alih dan tidak bisa dipakai lagi. Kedua, parameter keduanya `&str`, sehingga yang di sebelah kanan harus pinjaman, itulah sebabnya ditulis `&ukuran`, dan `ukuran` masih bisa dicetak.',
      ),
      p(
        'Kedengarannya boros, tetapi Rust Book menjelaskan bahwa ini justru hemat. `add` tidak menyalin kedua teks ke tempat baru, melainkan mengambil `menu`, menempelkan salinan isi `ukuran` di ujungnya, lalu mengembalikan `String` yang sama. Untuk banyak potongan, tanda plus cepat menjadi sulit dibaca, dan Rust Book menyarankan `format!`. Label `KP-01 meja A3` dibuat dalam satu baris, dan ketiga variabel masih utuh, karena `format!` hanya meminjam argumennya.',
      ),

      h2('3. Kenapa String tidak bisa diberi index'),
      p(
        'Kode menu Kopi Pagi seperti LT-01 diawali dua huruf jenis minuman. Dimas mengambil huruf pertamanya seperti mengambil elemen pertama vector.',
      ),
      code(
        'rust',
        `
        fn main() {
            let kode = String::from("LT-01");
            let huruf = kode[0];
            println!("{huruf}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
        error[E0277]: the type \`str\` cannot be indexed by \`{integer}\`
         --> src/main.rs:3:22
          |
        3 |     let huruf = kode[0];
          |                      ^ string indices are ranges of \`usize\`
          |
          = help: the trait \`SliceIndex<str>\` is not implemented for \`{integer}\`
          = note: you can use \`.chars().nth()\` or \`.bytes().nth()\`
                  for more information, see chapter 8 in The Book: <https://doc.rust-lang.org/book/ch08-02-strings.html#indexing-into-strings>
        help: \`usize\` implements trait \`SliceIndex<T>\`
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/slice/index.rs:179:0
          |
          = note: \`SliceIndex<[T]>\`
         --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/core/src/bstr/traits.rs:201:0
          |
          = note: \`SliceIndex<ByteStr>\`
          = note: required for \`String\` to implement \`Index<{integer}>\`

        For more information about this error, try \`rustc --explain E0277\`.
        error: could not compile \`struk\` (bin "struk") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya panjang, tetapi intinya ada di judul dan label pertama. Tipe `str` tidak bisa diberi index berupa angka, dan index teks harus berupa rentang `usize`, seperti slice `[0..2]` di sub-bab 4.5. Baris `note` bahkan menyebut jalan keluarnya, `.chars().nth()` atau `.bytes().nth()`, lalu merujuk ke bagian Rust Book tentang index pada string. Baris-baris sesudahnya membicarakan trait dan isi standard library, dan boleh diabaikan untuk sekarang.',
      ),
      p(
        'Rust Book menjelaskan alasan penolakan ini lewat pertanyaan sederhana. Bila `kode[0]` diizinkan, apa yang seharusnya dikembalikan, byte pertama atau huruf pertama? Untuk LT-01, keduanya kebetulan sama. Untuk teks yang diawali huruf seperti é, byte pertama hanyalah separuh huruf, angka 195 yang tidak berarti apa-apa bagi pembaca. Daripada diam-diam mengembalikan angka yang membingungkan, Rust menolak pertanyaan yang ambigu itu sejak compile, dan memintamu menyebut dengan jelas apa yang kamu inginkan.',
      ),
      p(
        'Rust Book juga menyebut alasan kedua. Orang mengharapkan index selalu cepat, tetapi untuk menemukan huruf ke sekian dalam teks UTF-8, Rust harus membaca dari awal, karena setiap huruf bisa memakai jumlah byte yang berbeda. Index yang terlihat murah padahal mahal adalah janji yang tidak bisa ditepati.',
      ),

      h2('4. Byte, char, dan grapheme cluster'),
      p(
        'Untuk menyebut dengan jelas, teks bisa dilihat sebagai deretan byte dengan `bytes`, atau sebagai deretan `char` dengan `chars`. Pelanggan bernama André memperlihatkan perbedaannya.',
      ),
      code(
        'rust',
        `
        fn main() {
            let nama = String::from("André");
            println!("{} byte, {} char", nama.len(), nama.chars().count());
            for huruf in nama.chars() {
                print!("[{huruf}]");
            }
            println!();
            for byte in nama.bytes() {
                print!("{byte} ");
            }
            println!();

            let disusun = String::from("Andre\\u{301}");
            println!("{} byte, {} char", disusun.len(), disusun.chars().count());
            println!("char terakhir {:?}", disusun.chars().last());
            println!("sama dengan nama? {}", disusun == nama);

            let kode = String::from("LT-01");
            println!("huruf pertama {:?}", kode.chars().next());
            println!("dua huruf pertama {}", &kode[0..2]);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/struk\`
        6 byte, 5 char
        [A][n][d][r][é]
        65 110 100 114 195 169
        7 byte, 6 char
        char terakhir Some('\\u{301}')
        sama dengan nama? false
        huruf pertama Some('L')
        dua huruf pertama LT
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Nama André memakai 6 byte untuk 5 `char`. `chars` memberikan lima huruf yang dikenali manusia, sedangkan `bytes` memberikan enam angka, dengan huruf é muncul sebagai dua byte, 195 dan 169. Inilah yang dimaksud Rust Book dengan teks sebagai koleksi byte. `len` menghitung byte, bukan huruf, seperti yang sudah kamu temui pada rating bintang di sub-bab 2.3.',
      ),
      p(
        'Bagian kedua program lebih mengejutkan. `"Andre\\u{301}"` adalah huruf e biasa diikuti tanda aksen yang berdiri sendiri, `\\u{301}`, sebuah Unicode scalar value yang tugasnya menempel pada huruf di depannya. Di layar, hasilnya terlihat persis seperti André. Tetapi teks itu memakai 7 byte dan 6 `char`, `char` terakhirnya adalah tanda aksen itu sendiri, dan perbandingan dengan `nama` menghasilkan `false`. Bagi manusia keduanya lima huruf, yang disebut grapheme cluster. Rust Book menjelaskan bahwa standard library sengaja tidak memecah teks menjadi grapheme cluster, dan menyerahkan pekerjaan itu ke crate.',
      ),
      p(
        'Bagian terakhir menjawab kebutuhan Dimas. `kode.chars().next()` memberi `char` pertama dalam `Option`, karena teks kosong tidak punya huruf pertama. Untuk mengambil dua huruf, slice `&kode[0..2]` aman di sini, karena kode menu hanya berisi huruf Latin dan angka yang masing-masing satu byte. Untuk teks dari pengguna, ingat panic char boundary di sub-bab 4.5.',
      ),
      table(
        [
          'Cara melihat teks',
          'Method',
          'André ditulis satu char',
          'André ditulis dengan tanda aksen terpisah',
        ],
        [
          ['Byte', '`bytes`, `len`', '6', '7'],
          ['Unicode scalar value', '`chars`', '5', '6'],
          ['Grapheme cluster', 'Tidak ada di standard library', '5', '5'],
        ],
      ),

      h2('5. Method untuk mengurai ketikan'),
      p(
        'Kasir mengetik pesanan dengan bebas, kadang dengan spasi berlebih, kadang dengan huruf kecil. Beberapa method `str` membersihkan dan memecah ketikan seperti itu. Karena `String` dipinjam sebagai `str`, semua method ini juga bisa dipanggil pada `String`.',
      ),
      code(
        'rust',
        `
        fn main() {
            let ketikan = String::from("  lt   2  \\n");
            let rapi = ketikan.trim();
            println!("[{rapi}]");
            println!("{}", rapi.to_uppercase());
            println!("{}", rapi.contains("lt"));
            println!("{}", rapi.starts_with("LT"));
            println!("{}", rapi.replace("lt", "LT"));
            for bagian in rapi.split_whitespace() {
                println!("bagian [{bagian}]");
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.13s
             Running \`target/debug/struk\`
        [lt   2]
        LT   2
        true
        false
        LT   2
        bagian [lt]
        bagian [2]
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`trim` membuang spasi dan baris baru di awal dan akhir, dan hasilnya adalah `&str`, slice dari `ketikan`, bukan teks baru. Spasi di tengah tidak disentuh. `to_uppercase` mengembalikan `String` baru berhuruf besar. `contains` dan `starts_with` menjawab dengan `bool`, dan keduanya membedakan huruf besar dan kecil, sehingga `starts_with("LT")` menghasilkan `false` untuk lt. `replace` mengembalikan `String` baru dengan setiap kemunculan diganti.',
      ),
      p(
        '`split_whitespace` memecah teks di setiap rangkaian spasi, sehingga tiga spasi di antara lt dan 2 tetap menghasilkan tepat dua bagian. Setiap `bagian` adalah `&str`, slice dari teks aslinya, sehingga tidak ada teks yang disalin. Method yang mengembalikan `&str` hanya meminjam teks aslinya, sedangkan method yang mengembalikan `String` membuat teks baru. Dokumentasi `str` menyebut tipe hasil setiap method, dan membacanya memberi tahu mana yang mana.',
      ),

      h2('Coba sendiri'),
      p(
        'Tulis fungsi `inisial` yang mengambil huruf pertama setiap kata dalam nama pelanggan, lalu menggabungkannya menjadi huruf besar. Pakai `split_whitespace`, `chars().next()`, dan `push`.',
      ),
      code(
        'rust',
        `
        fn inisial(nama: &str) -> String {
            let mut hasil = String::new();
            for kata in nama.split_whitespace() {
                if let Some(huruf) = kata.chars().next() {
                    hasil.push(huruf);
                }
            }
            hasil.to_uppercase()
        }

        fn main() {
            println!("{}", inisial("Rina Wulandari"));
            println!("{}", inisial("  dimas   pratama "));
            println!("{}", inisial("Élodie Ōta"));
            println!("[{}]", inisial("   "));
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
        RW
        DP
        ÉŌ
        []
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Spasi berlebih tidak menghasilkan kata kosong, huruf berlogat diambil utuh sebagai satu `char` karena tidak ada slice byte di fungsi ini, dan nama yang hanya berisi spasi menghasilkan teks kosong tanpa panic. Bandingkan dengan `&kata[0..1]`, yang akan panic pada huruf É karena huruf itu memakai dua byte.',
      ),

      h2('Rangkuman'),
      ul(
        '`String` adalah koleksi byte UTF-8 yang bisa bertambah. `push_str` menambah potongan teks, `push` menambah satu `char`, dan keduanya tidak mengambil alih argumennya.',
        'Tanda plus mengambil alih teks di kiri dan meminjam teks di kanan. `format!` meminjam semua argumennya dan lebih mudah dibaca untuk banyak potongan.',
        '`String` tidak bisa diberi index angka, karena tidak jelas apakah yang diminta byte atau huruf, dan karena mencari huruf ke sekian tidak bisa dilakukan secepat index.',
        'Teks bisa dilihat sebagai byte lewat `bytes`, sebagai `char` lewat `chars`, atau sebagai grapheme cluster yang butuh crate. Satu huruf di layar bisa terdiri atas beberapa `char`.',
        '`trim`, `split_whitespace`, `contains`, dan `starts_with` meminjam teks asli. `to_uppercase` dan `replace` membuat `String` baru.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        "Dimas menulis fungsi yang memecah ketikan kasir seperti LT 2 menjadi bagian-bagiannya, lalu membaca jumlah gelas dari bagian kedua. Ia memecah di setiap spasi dengan `split(' ')`.",
      ),
      code(
        'rust',
        `
        fn pecah(ketikan: &str) -> Vec<&str> {
            let mut bagian = Vec::new();
            for potongan in ketikan.split(' ') {
                bagian.push(potongan);
            }
            bagian
        }

        fn main() {
            for ketikan in ["LT 2", "LT  2"] {
                let bagian = pecah(ketikan);
                println!("{bagian:?}");
                match bagian[1].parse::<u32>() {
                    Ok(jumlah) => println!("Jumlah {jumlah}"),
                    Err(e) => println!("Ditolak, {e}"),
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
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/struk\`
        ["LT", "2"]
        Jumlah 2
        ["LT", "", "2"]
        Ditolak, cannot parse integer from empty string
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        "Tulisan `parse::<u32>()` menyebut tipe hasil `parse` langsung di pemanggilannya, bentuk dua titik dua dan kurung sudut yang sama dengan `size_of::<bool>()` di sub-bab 2.3. Untuk ketikan pertama, semuanya benar. Untuk ketikan kedua, kasir tidak sengaja menekan spasi dua kali, dan `split(' ')` menghasilkan tiga bagian, dengan teks kosong di tengah. Bagian kedua kini kosong, dan `parse` menolaknya dengan cannot parse integer from empty string. Pesanan yang benar ditolak hanya karena satu spasi tambahan yang tidak terlihat di layar.",
      ),
      p(
        "Perbaikannya mengganti `split(' ')` dengan `split_whitespace`, dan sekalian mengganti kurung siku dengan `get`, karena ketikan yang hanya berisi kode tanpa jumlah tidak punya bagian kedua dan akan membuat panic.",
      ),
      code(
        'rust',
        `
        fn pecah(ketikan: &str) -> Vec<&str> {
            let mut bagian = Vec::new();
            for potongan in ketikan.split_whitespace() {
                bagian.push(potongan);
            }
            bagian
        }

        fn main() {
            for ketikan in ["LT 2", "LT  2", " LT 2 ", "LT"] {
                let bagian = pecah(ketikan);
                match bagian.get(1) {
                    Some(teks) => println!("{bagian:?} jumlah {teks}"),
                    None => println!("{bagian:?} tanpa jumlah"),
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
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/struk\`
        ["LT", "2"] jumlah 2
        ["LT", "2"] jumlah 2
        ["LT", "2"] jumlah 2
        ["LT"] tanpa jumlah
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Spasi ganda, spasi di awal, dan spasi di akhir kini menghasilkan bagian yang sama. Ketikan tanpa jumlah dilaporkan, bukan membuat program berhenti. Fungsi `pecah` mengembalikan `Vec<&str>`, vector berisi pinjaman dari `ketikan`, sehingga tidak ada teks yang disalin. Konsekuensinya, vector itu tidak boleh hidup lebih lama dari teks yang dipinjamnya, dan program di sub-bab 1.5 akan bertemu aturan ini.',
      ),

      h2('Saat error-nya muncul'),
      p('Error pertama muncul saat tanda plus diberi dua `String`.'),
      code(
        'rust',
        `
        fn main() {
            let menu = String::from("Latte");
            let ukuran = String::from(" besar");
            let pesanan = menu + ukuran;
            println!("{pesanan}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
        error[E0308]: mismatched types
         --> src/main.rs:4:26
          |
        4 |     let pesanan = menu + ukuran;
          |                          ^^^^^^ expected \`&str\`, found \`String\`
          |
        help: consider borrowing here
          |
        4 |     let pesanan = menu + &ukuran;
          |                          +

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`struk\` (bin "struk") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ini signature `add` dari bagian 2 yang ditegakkan compiler. Sebelah kanan harus `&str`, dan saran `help` menambahkan tanda dan. Sebelah kiri boleh `String`, karena memang diambil alih.',
      ),
      p('Error kedua muncul saat teks di sebelah kiri tanda plus dipakai lagi.'),
      code(
        'rust',
        `
        fn main() {
            let menu = String::from("Latte");
            let ukuran = String::from(" besar");
            let pesanan = menu + &ukuran;
            println!("{pesanan} {menu}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling struk v0.1.0 (/home/dimas/belajar-rust/struk)
        error[E0382]: borrow of moved value: \`menu\`
         --> src/main.rs:5:26
          |
        2 |     let menu = String::from("Latte");
          |         ---- move occurs because \`menu\` has type \`String\`, which does not implement the \`Copy\` trait
        3 |     let ukuran = String::from(" besar");
        4 |     let pesanan = menu + &ukuran;
          |                   ---- value moved here
        5 |     println!("{pesanan} {menu}");
          |                          ^^^^ value borrowed here after move
          |
        help: consider cloning the value if the performance cost is acceptable
          |
        4 |     let pesanan = menu.clone() + &ukuran;
          |                       ++++++++

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`struk\` (bin "struk") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Label value moved here menunjuk `menu` di sebelah kiri tanda plus. Saran `help` menyalinnya dengan `clone`, tetapi untuk keperluan ini `format!("{menu}{ukuran}")` lebih tepat, karena tidak ada yang berpindah dan tidak ada salinan sia-sia.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`the type` `str` `cannot be indexed by` `{integer}`',
            'Mengambil huruf dengan `kode[0]`',
            '`kode.chars().next()`, atau slice rentang bila pasti satu byte',
          ],
          [
            '`expected` `&str`, `found` `String`',
            'Dua `String` digabung dengan tanda plus',
            '`menu + &ukuran`, atau `format!`',
          ],
          [
            '`borrow of moved value` dengan label pada tanda plus',
            'Teks di kiri tanda plus dipakai lagi',
            '`format!`',
          ],
          [
            '`cannot parse integer from empty string`',
            "Potongan kosong dari `split(' ')` dengan spasi ganda",
            '`split_whitespace`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menghitung panjang nama dengan `len`',
            'Di banyak bahasa, panjang teks adalah jumlah huruf',
            '`len` menghitung byte, dan nama berlogat terhitung lebih panjang',
          ],
          [
            'Memotong teks pengguna dengan `&teks[0..1]`',
            'Berhasil untuk semua contoh berbahasa Inggris',
            'Panic pada huruf yang memakai lebih dari satu byte',
          ],
          [
            "Memecah ketikan dengan `split(' ')`",
            'Kata dipisahkan spasi',
            'Spasi ganda menghasilkan potongan kosong',
          ],
          [
            'Menganggap dua teks yang tampak sama pasti bernilai sama',
            'Huruf di layar terlihat identik',
            'Huruf berlogat bisa disimpan sebagai satu `char` atau dua, dan `==` membandingkan `char`, bukan tampilan',
          ],
        ],
      ),
      p(
        'Kesalahan keempat jarang muncul di program kasir yang ketikannya berasal dari satu keyboard, tetapi sering muncul saat teks datang dari tempat berbeda, misalnya nama yang disalin dari aplikasi pesan. Bila perbandingan nama penting, cari crate di crates.io yang menangani Unicode dengan benar, seperti saran Rust Book untuk grapheme cluster, dan jangan menulis aturannya sendiri.',
      ),
      callout(
        'info',
        'Kenapa teks di Rust terasa rumit',
        'Rust Book mengakui bahwa teks di Rust terasa lebih rumit daripada di bahasa lain. Kerumitan itu tidak dibuat-buat. Teks memang rumit, dan Rust memilih memperlihatkannya sejak compile, sehingga bug karakter non ASCII tidak menunggu sampai pelanggan bernama André datang.',
      ),

      references(
        {
          label: 'Storing UTF-8 Encoded Text with Strings',
          href: 'https://doc.rust-lang.org/stable/book/ch08-02-strings.html',
          source: 'The Rust Programming Language',
          note: 'Tanda plus, format!, alasan String tidak bisa diberi index, byte, scalar value, dan grapheme cluster',
        },
        {
          label: 'Struct String',
          href: 'https://doc.rust-lang.org/std/string/struct.String.html',
          source: 'The Rust Standard Library',
          note: 'Method push_str, push, dan len',
        },
        {
          label: 'Primitive Type str',
          href: 'https://doc.rust-lang.org/std/primitive.str.html',
          source: 'The Rust Standard Library',
          note: 'Method trim, chars, bytes, split_whitespace, contains, starts_with, replace, dan to_uppercase',
        },
      ),
    ],
  ),
  written(
    'hashmap',
    'HashMap, Mencari dengan Kunci',
    16,
    'Menyimpan pasangan kunci dan nilai dengan HashMap, mengambil nilai dengan get yang mengembalikan Option, kepemilikan kunci dan nilai saat insert, memperbarui nilai dengan insert dan entry, urutan HashMap yang sembarang, BTreeMap untuk urutan yang pasti, dan kapan memilih Vec atau map.',
    [
      p(
        'Fungsi `cari_harga` di sub-bab 5.4 menulis setiap kode menu di dalam `match`. Itu berjalan selama menu tidak pernah berubah. Kenyataannya, Kopi Pagi menambah menu musiman setiap beberapa bulan, dan setiap kali itu terjadi, Dimas harus mengubah kode program lalu meng-compile ulang. Daftar menu seharusnya data, bukan kode.',
      ),
      p(
        'Daftar menu dicari berdasarkan kode, bukan berdasarkan posisi. Tidak ada yang bertanya "menu nomor 3 apa", yang ditanyakan selalu "LT harganya berapa". Rust Book memperkenalkan koleksi untuk pencarian seperti itu sebagai koleksi ketiga yang paling sering dipakai, hash map. Di Rust, namanya `HashMap`.',
      ),

      terms(
        {
          term: 'hash map (`HashMap<K, V>`)',
          meaning:
            'Koleksi yang menyimpan pasangan kunci dan nilai, lalu mencari nilai berdasarkan kuncinya, bukan berdasarkan posisi. `HashMap<String, u32>` berarti kuncinya `String` dan nilainya `u32`. Rust Book menyebut bahwa bahasa lain menamai struktur yang sama dengan dictionary, object, atau associative array.',
        },
        {
          term: 'kunci dan nilai (key dan value)',
          meaning:
            'Kunci adalah yang dipakai untuk mencari, misalnya kode menu LT. Nilai adalah yang ditemukan, misalnya harga 22.000. Satu kunci hanya punya satu nilai. Memasukkan nilai baru dengan kunci yang sama menggantikan nilai lama.',
        },
        {
          term: 'hashing function',
          meaning:
            'Fungsi yang mengubah kunci menjadi angka untuk menentukan di mana pasangan itu disimpan, sehingga pencarian tidak perlu memeriksa setiap pasangan satu per satu. Rust Book menjelaskan bahwa `HashMap` memakai fungsi bernama SipHash, yang tahan terhadap serangan denial of service lewat tabel hash, walaupun bukan yang tercepat.',
        },
        {
          term: '`use`',
          meaning:
            'Kata kunci yang membawa nama dari luar prelude ke dalam program, misalnya `use std::collections::HashMap;`. Berbeda dengan `Vec` dan `String`, `HashMap` tidak otomatis tersedia. Bab 3 membahas `use` secara tuntas bersama module.',
        },
        {
          term: 'entry API',
          meaning:
            'Method `entry(kunci)` yang mengembalikan pintu masuk ke tempat sebuah kunci, ada atau belum. Disambung dengan `or_insert(nilai)`, hasilnya mutable reference ke nilai kunci itu, yang diisi lebih dulu bila kuncinya belum ada.',
        },
        {
          term: '`BTreeMap<K, V>`',
          meaning:
            'Saudara `HashMap` di `std::collections` dengan cara pakai yang hampir sama, tetapi isinya selalu urut berdasarkan kunci. Cocok saat isi map perlu dicetak atau dilaporkan dengan urutan yang pasti.',
        },
      ),

      h2('1. HashMap pertama'),
      p('Buat project baru, lalu simpan tiga menu beserta harganya.'),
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
        use std::collections::HashMap;

        fn main() {
            let mut harga_menu: HashMap<String, u32> = HashMap::new();
            harga_menu.insert(String::from("LT"), 22_000);
            harga_menu.insert(String::from("KS"), 18_000);
            harga_menu.insert(String::from("AM"), 15_000);
            println!("Jumlah menu: {}", harga_menu.len());
            println!("LT: {:?}", harga_menu.get("LT"));
            println!("XX: {:?}", harga_menu.get("XX"));
            println!("Ada AM? {}", harga_menu.contains_key("AM"));

            let harga = harga_menu.get("KS").copied().unwrap_or(0);
            println!("KS: {harga}");
            match harga_menu.get("XX") {
                Some(harga) => println!("XX seharga {harga}"),
                None => println!("XX tidak ada di menu"),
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
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.18s
             Running \`target/debug/menu\`
        Jumlah menu: 3
        LT: Some(22000)
        XX: None
        Ada AM? true
        KS: 18000
        XX tidak ada di menu
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Baris pertama, `use std::collections::HashMap;`, membawa nama `HashMap` ke program. Rust Book menjelaskan bahwa dari tiga koleksi bab ini, `HashMap` paling jarang dipakai, sehingga tidak dimasukkan ke prelude dan tidak punya macro pembuat seperti `vec!`. `HashMap::new()` membuat map kosong, dan `insert` menambahkan pasangan kunci dan nilai, sehingga variabelnya harus `mut`.',
      ),
      p(
        '`get` mencari berdasarkan kunci dan mengembalikan `Option`, `Some` bila kuncinya ada dan `None` bila tidak, sama seperti `get` pada vector. Isi `Some` adalah reference ke nilai di dalam map, bukan salinannya. Rust Book memakai rangkaian `get(...).copied().unwrap_or(0)` untuk keadaan ini. `copied` mengubah `Option<&u32>` menjadi `Option<u32>`, dan `unwrap_or` dari sub-bab 5.4 memberi 0 bila kuncinya tidak ada. `contains_key` hanya menjawab ada atau tidak.',
      ),
      p(
        'Satu hal kecil yang mungkin kamu perhatikan. Kuncinya bertipe `String`, tetapi `get("LT")` menerima `&str` tanpa keluhan. Dokumentasi `HashMap` menjelaskan bahwa `get` menerima bentuk pinjaman apa pun dari tipe kuncinya, dan `&str` adalah bentuk pinjaman dari `String`. Kamu tidak perlu membuat `String` baru hanya untuk mencari.',
      ),

      h2('2. Urutan yang tidak bisa diandalkan'),
      p(
        'Wajar bila berikutnya kamu ingin mencetak seluruh menu dengan `for (kode, harga) in &harga_menu`. Bentuk itu sah, dan Rust Book memakainya. Tetapi Rust Book juga memperingatkan bahwa pasangan-pasangannya keluar dengan urutan sembarang, dan dokumentasi `HashMap` menyebut hal yang sama untuk setiap cara mengulangnya. Urutan itu bukan urutan memasukkan, bukan urutan abjad, dan bisa berbeda setiap kali program dijalankan, karena cara `HashMap` menyusun isinya diacak untuk setiap program.',
      ),
      p(
        'Itulah sebabnya bab ini tidak pernah mencetak `HashMap` dengan mengulang isinya. Transkrip di materi ini dicocokkan baris demi baris setiap kali dijalankan, dan urutan yang berubah-ubah akan membuatnya gagal. Daftar menu di struk punya masalah yang sama, karena pelanggan tidak mau membaca menu yang urutannya berubah setiap pagi. Bila urutan penting, pakai `BTreeMap`.',
      ),
      code(
        'rust',
        `
        use std::collections::BTreeMap;

        fn main() {
            let mut harga_menu: BTreeMap<String, u32> = BTreeMap::new();
            harga_menu.insert(String::from("LT"), 22_000);
            harga_menu.insert(String::from("KS"), 18_000);
            harga_menu.insert(String::from("AM"), 15_000);
            for (kode, harga) in &harga_menu {
                println!("{kode}: {harga}");
            }
            println!("{harga_menu:?}");
            println!("LT: {:?}", harga_menu.get("LT"));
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
        AM: 15000
        KS: 18000
        LT: 22000
        {"AM": 15000, "KS": 18000, "LT": 22000}
        LT: Some(22000)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Selain nama tipenya, kode ini identik dengan versi `HashMap`. `insert`, `get`, dan `len` bekerja dengan cara yang sama. Bedanya, `BTreeMap` menjaga isinya urut berdasarkan kunci, sehingga AM, KS, dan LT selalu keluar dengan urutan abjad, berapa kali pun program dijalankan. Mengulang `&harga_menu` meminjam map dan memberikan setiap pasangan sebagai tuple berisi dua reference, yang dibongkar langsung menjadi `kode` dan `harga`.',
      ),

      h2('3. Kunci dan nilai dimiliki map'),
      p(
        'Seperti vector, map memiliki isinya. Rust Book menjelaskan bahwa untuk tipe `Copy` seperti `u32`, nilainya disalin ke map. Untuk tipe yang memiliki data seperti `String`, nilainya berpindah, dan map menjadi pemiliknya.',
      ),
      code(
        'rust',
        `
        use std::collections::HashMap;

        fn main() {
            let mut stok: HashMap<String, u32> = HashMap::new();
            let kode = String::from("LT");
            let jumlah = 20;
            stok.insert(kode.clone(), jumlah);
            println!("kode {kode} dan jumlah {jumlah} masih bisa dipakai");
            println!("{:?}", stok.get(&kode));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.14s
             Running \`target/debug/menu\`
        kode LT dan jumlah 20 masih bisa dipakai
        Some(20)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        '`jumlah` bertipe `u32`, jadi angkanya disalin ke map dan variabelnya tetap bisa dipakai. `kode` bertipe `String`, jadi program ini mengirim `kode.clone()` supaya map mendapat salinannya sendiri. Tanpa `clone`, `kode` berpindah ke map, dan bagian Saat error-nya muncul memperlihatkan pesan compiler bila `kode` dipakai sesudahnya. Dalam program yang sungguhan, `clone` sering tidak perlu, karena teks kunci biasanya memang tidak dibutuhkan lagi setelah masuk ke map.',
      ),

      h2('4. Memperbarui nilai'),
      p(
        'Satu kunci hanya punya satu nilai, sehingga setiap pembaruan harus memutuskan apa yang terjadi pada nilai lama. Rust Book membahas tiga pilihan, dan program berikut memperlihatkan ketiganya.',
      ),
      code(
        'rust',
        `
        use std::collections::HashMap;

        fn main() {
            let mut stok: HashMap<&str, u32> = HashMap::new();
            stok.insert("LT", 20);
            stok.insert("LT", 15);
            println!("Sesudah insert dua kali: {:?}", stok.get("LT"));

            stok.entry("KS").or_insert(10);
            stok.entry("LT").or_insert(10);
            println!("KS {:?}, LT {:?}", stok.get("KS"), stok.get("LT"));

            let catatan = "LT KS LT AM LT KS";
            let mut terjual: HashMap<&str, u32> = HashMap::new();
            for kode in catatan.split_whitespace() {
                let jumlah = terjual.entry(kode).or_insert(0);
                *jumlah += 1;
            }
            for kode in ["AM", "KS", "LT", "CR"] {
                println!("{kode} terjual {}", terjual.get(kode).copied().unwrap_or(0));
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
        Sesudah insert dua kali: Some(15)
        KS Some(10), LT Some(15)
        AM terjual 1
        KS terjual 2
        LT terjual 3
        CR terjual 0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pilihan pertama adalah menimpa. `insert` dengan kunci yang sudah ada mengganti nilai lamanya, sehingga stok LT menjadi 15, bukan 20 dan bukan 35. Pilihan kedua adalah mengisi hanya bila kuncinya belum ada. `entry("KS").or_insert(10)` mengisi KS dengan 10 karena KS belum ada, sedangkan `entry("LT").or_insert(10)` tidak melakukan apa pun karena LT sudah ada, sehingga stok LT tetap 15.',
      ),
      p(
        'Pilihan ketiga adalah memperbarui berdasarkan nilai lama, dan ini yang paling sering dibutuhkan. Program menghitung berapa kali setiap kode muncul di catatan penjualan, contoh yang sama dengan penghitung kata di Rust Book. `or_insert(0)` mengembalikan `&mut u32`, mutable reference ke nilai kode itu, yang diisi 0 lebih dulu bila kodenya baru. `*jumlah += 1` menambah nilai yang ditunjuk, dengan tanda bintang seperti di sub-bab 1.2. Pinjamannya berakhir di akhir setiap putaran, sehingga putaran berikutnya boleh meminjam lagi.',
      ),
      p(
        'Hasilnya dicetak dengan mencari setiap kode dalam urutan yang ditulis sendiri, bukan dengan mengulang map, supaya urutannya pasti. Kode CR tidak pernah terjual, dan `copied().unwrap_or(0)` menjawab 0 untuknya. Perhatikan juga tipe `HashMap<&str, u32>`. Kuncinya pinjaman dari `catatan` dan dari teks yang ditulis langsung di program, sehingga map ini tidak boleh hidup lebih lama dari teks yang dipinjamnya.',
      ),

      h2('5. Memilih koleksi'),
      p(
        'Tiga koleksi di bab ini menjawab pertanyaan yang berbeda. Memilih dengan benar membuat kode lebih pendek dan lebih jujur tentang apa yang dilakukannya.',
      ),
      table(
        ['Koleksi', 'Dicari dengan', 'Urutan isi', 'Contoh di Kopi Pagi'],
        [
          ['`Vec<T>`', 'Posisi, dari 0', 'Urutan memasukkan', 'Antrean pesanan, baris struk'],
          [
            '`HashMap<K, V>`',
            'Kunci',
            'Sembarang, bisa berubah tiap dijalankan',
            'Harga menu berdasarkan kode, stok',
          ],
          ['`BTreeMap<K, V>`', 'Kunci', 'Urut berdasarkan kunci', 'Rekap penjualan yang dicetak'],
        ],
      ),
      p(
        'Dokumentasi modul `std::collections` berterus terang soal ini. Sebagian besar kebutuhan cukup dengan `Vec` dan `HashMap`, dan koleksi lain dipakai saat kebutuhannya jelas, misalnya `BTreeMap` saat map perlu urut berdasarkan kunci.',
      ),

      h2('Coba sendiri'),
      p(
        'Hitung berapa kali setiap kata muncul dalam ulasan pelanggan, lalu cetak hasilnya dengan urutan abjad. Ganti `HashMap` di bagian 4 dengan `BTreeMap`, dan samakan huruf besar dan kecil lebih dulu.',
      ),
      code(
        'rust',
        `
        use std::collections::BTreeMap;

        fn main() {
            let ulasan = String::from("Kopi enak tempat enak kopi murah");
            let kecil = ulasan.to_lowercase();
            let mut hitungan: BTreeMap<&str, u32> = BTreeMap::new();
            for kata in kecil.split_whitespace() {
                *hitungan.entry(kata).or_insert(0) += 1;
            }
            println!("{hitungan:?}");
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
        {"enak": 2, "kopi": 2, "murah": 1, "tempat": 1}
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kopi dan kopi terhitung sebagai satu kata, karena teks diubah menjadi huruf kecil lebih dulu. `*hitungan.entry(kata).or_insert(0) += 1` menulis dua baris di bagian 4 sebagai satu baris. Kuncinya meminjam dari `kecil`, bukan dari `ulasan`, karena `to_lowercase` membuat `String` baru, dan `kecil` hidup sampai akhir `main`.',
      ),

      h2('Rangkuman'),
      ul(
        '`HashMap<K, V>` menyimpan pasangan kunci dan nilai dan mencari berdasarkan kunci. Ia perlu `use std::collections::HashMap;` karena tidak ada di prelude.',
        '`get` mengembalikan `Option` berisi reference ke nilai. `copied().unwrap_or(0)` mengubahnya menjadi angka dengan nilai cadangan.',
        '`insert` menyalin nilai `Copy` dan memindahkan `String` ke dalam map. Kunci yang sama menimpa nilai lama.',
        '`entry(kunci).or_insert(awal)` mengisi kunci yang belum ada dan mengembalikan mutable reference untuk memperbarui nilainya.',
        'Urutan `HashMap` sembarang dan bisa berubah tiap dijalankan. Pakai `BTreeMap` atau urutan kunci yang ditulis sendiri bila hasilnya dicetak.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Dimas menyimpan stok di `HashMap`, lalu menulis fungsi untuk mencatat barang datang dari pemasok. Stok Latte tinggal 15 gelas, dan pagi ini datang bahan untuk 10 gelas lagi, ditambah menu baru Matcha untuk 5 gelas.',
      ),
      code(
        'rust',
        `
        use std::collections::HashMap;

        fn barang_datang(stok: &mut HashMap<String, u32>, kode: &str, jumlah: u32) {
            stok.insert(kode.to_string(), jumlah);
        }

        fn main() {
            let mut stok: HashMap<String, u32> = HashMap::new();
            stok.insert(String::from("LT"), 15);
            barang_datang(&mut stok, "LT", 10);
            barang_datang(&mut stok, "MC", 5);
            for kode in ["LT", "MC"] {
                println!("{kode}: {:?}", stok.get(kode));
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
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.15s
             Running \`target/debug/menu\`
        LT: Some(10)
        MC: Some(5)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Stok Latte tercatat 10, padahal seharusnya 25. Lima belas gelas hilang dari catatan tanpa error apa pun, dan sore nanti kasir akan menolak pesanan Latte yang bahannya sebenarnya masih ada. Untuk Matcha hasilnya benar, karena kodenya baru, dan itulah yang membuat bug ini lolos saat Dimas menguji dengan menu baru saja. `insert` menimpa nilai lama, dan barang datang bukan pekerjaan menimpa, melainkan menambah.',
      ),
      code(
        'rust',
        `
        use std::collections::HashMap;

        fn barang_datang(stok: &mut HashMap<String, u32>, kode: &str, jumlah: u32) {
            *stok.entry(kode.to_string()).or_insert(0) += jumlah;
        }

        fn main() {
            let mut stok: HashMap<String, u32> = HashMap::new();
            stok.insert(String::from("LT"), 15);
            barang_datang(&mut stok, "LT", 10);
            barang_datang(&mut stok, "MC", 5);
            for kode in ["LT", "MC"] {
                println!("{kode}: {:?}", stok.get(kode));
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
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.09s
             Running \`target/debug/menu\`
        LT: Some(25)
        MC: Some(5)
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Satu baris dengan `entry` menangani kedua kasus. Untuk LT yang sudah ada, `or_insert` tidak mengisi apa pun dan mengembalikan nilai 15 untuk ditambah 10. Untuk MC yang baru, `or_insert(0)` mengisi 0 lebih dulu, lalu ditambah 5. Saat menulis kode yang memperbarui map, tanyakan selalu apa yang seharusnya terjadi pada nilai lama, lalu pilih `insert` atau `entry` sesuai jawabannya.',
      ),

      h2('Saat error-nya muncul'),
      p('Error pertama muncul saat baris `use` lupa ditulis.'),
      code(
        'rust',
        `
        fn main() {
            let mut stok = HashMap::new();
            stok.insert("LT", 20);
            println!("{:?}", stok.get("LT"));
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        error[E0433]: cannot find type \`HashMap\` in this scope
         --> src/main.rs:2:20
          |
        2 |     let mut stok = HashMap::new();
          |                    ^^^^^^^ use of undeclared type \`HashMap\`
          |
        help: consider importing this struct
          |
        1 + use std::collections::HashMap;
          |

        For more information about this error, try \`rustc --explain E0433\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kode `E0433` berarti nama yang dipakai tidak dikenal di tempat itu. Saran `help` menulis baris `use` yang dibutuhkan, lengkap dengan tanda plus di depannya, yang artinya baris itu ditambahkan di baris 1. Saran ini hampir selalu tepat untuk nama dari standard library.',
      ),
      p('Error kedua muncul saat hasil `get` dipakai langsung sebagai angka.'),
      code(
        'rust',
        `
        use std::collections::HashMap;

        fn main() {
            let mut stok: HashMap<&str, u32> = HashMap::new();
            stok.insert("LT", 20);
            let sisa: u32 = stok.get("LT");
            println!("{sisa}");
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
         --> src/main.rs:6:21
          |
        6 |     let sisa: u32 = stok.get("LT");
          |               ---   ^^^^^^^^^^^^^^ expected \`u32\`, found \`Option<&u32>\`
          |               |
          |               expected due to this
          |
          = note: expected type \`u32\`
                     found enum \`Option<&u32>\`

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesannya menyebut tipe yang sebenarnya dikembalikan `get`, `Option<&u32>`. Ada dua lapis yang harus dibuka, `Option` karena kuncinya mungkin tidak ada, dan reference karena nilainya tetap tinggal di map. `copied().unwrap_or(0)` membuka keduanya, atau `match` bila kunci yang tidak ada perlu ditangani berbeda.',
      ),
      p('Error ketiga muncul saat kunci `String` dipakai sesudah dimasukkan ke map.'),
      code(
        'rust',
        `
        use std::collections::HashMap;

        fn main() {
            let mut stok: HashMap<String, u32> = HashMap::new();
            let kode = String::from("LT");
            stok.insert(kode, 20);
            println!("{kode}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling menu v0.1.0 (/home/dimas/belajar-rust/menu)
        error[E0382]: borrow of moved value: \`kode\`
         --> src/main.rs:7:16
          |
        5 |     let kode = String::from("LT");
          |         ---- move occurs because \`kode\` has type \`String\`, which does not implement the \`Copy\` trait
        6 |     stok.insert(kode, 20);
          |                 ---- value moved here
        7 |     println!("{kode}");
          |                ^^^^ value borrowed here after move
          |
        help: consider cloning the value if the performance cost is acceptable
          |
        6 |     stok.insert(kode.clone(), 20);
          |                     ++++++++

        For more information about this error, try \`rustc --explain E0382\`.
        error: could not compile \`menu\` (bin "menu") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ini `E0382` biasa dari sub-bab 4.1, dengan `insert` sebagai tempat perpindahannya. Saran `help` menyalin kuncinya dengan `clone`, persis versi yang berjalan di bagian 3.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`cannot find type` `HashMap` `in this scope`',
            'Baris `use` tidak ada',
            '`use std::collections::HashMap;`',
          ],
          [
            '`expected` `u32`, `found` `Option<&u32>`',
            'Hasil `get` dipakai sebagai angka',
            '`get(...).copied().unwrap_or(0)` atau `match`',
          ],
          [
            '`borrow of moved value` dengan label pada `insert`',
            'Kunci atau nilai `String` dipakai lagi sesudah masuk map',
            '`clone` sebelum `insert`, atau ambil kembali lewat `get`',
          ],
          [
            '`no entry found for key`',
            'Kurung siku pada map dengan kunci yang tidak ada',
            '`get`, lalu tangani `None`',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Memakai `insert` untuk menambah jumlah',
            'Namanya terdengar seperti menambahkan',
            'Nilai lama ditimpa. Untuk menambah, pakai `entry` lalu `or_insert`',
          ],
          [
            'Mencetak `HashMap` dengan mengulang isinya untuk laporan',
            'Urutannya terlihat rapi saat dicoba sekali',
            'Urutannya sembarang dan bisa berubah saat program dijalankan lagi',
          ],
          [
            'Memakai `Vec` berisi tuple lalu mencari kode dengan perulangan',
            '`Vec` sudah dikenal',
            'Setiap pencarian memeriksa elemen satu per satu, dan kode ganda tidak dicegah',
          ],
          [
            'Memakai `HashMap` untuk data yang dicari berdasarkan urutan',
            'Map terasa lebih canggih',
            'Map tidak menyimpan urutan memasukkan. Antrean tetap `Vec`',
          ],
        ],
      ),
      p(
        'Kesalahan kedua sulit tertangkap karena hasil pertama sering terlihat masuk akal. Di bab ini, setiap laporan yang dicetak memakai `BTreeMap` atau urutan kunci yang ditulis sendiri. Biasakan pola yang sama.',
      ),
      callout(
        'tip',
        'Kurung siku pada map',
        'Map juga bisa dibaca dengan kurung siku, misalnya `stok["LT"]`, dan program panic dengan pesan no entry found for key bila kuncinya tidak ada. Sama seperti vector, pakai kurung siku hanya bila kunci yang tidak ada berarti bug, misalnya kode yang sudah diperiksa sebelumnya. Sub-bab 1.5 memakainya dengan alasan itu.',
      ),

      references(
        {
          label: 'Storing Keys with Associated Values in Hash Maps',
          href: 'https://doc.rust-lang.org/stable/book/ch08-03-hash-maps.html',
          source: 'The Rust Programming Language',
          note: 'Membuat, membaca, dan memperbarui hash map, kepemilikan, urutan sembarang, dan SipHash',
        },
        {
          label: 'Struct HashMap',
          href: 'https://doc.rust-lang.org/std/collections/struct.HashMap.html',
          source: 'The Rust Standard Library',
          note: 'Method get, insert, entry, dan contains_key, serta urutan iterasi',
        },
        {
          label: 'Struct BTreeMap',
          href: 'https://doc.rust-lang.org/std/collections/struct.BTreeMap.html',
          source: 'The Rust Standard Library',
        },
        {
          label: 'Module collections',
          href: 'https://doc.rust-lang.org/std/collections/index.html',
          source: 'The Rust Standard Library',
          note: 'Saran memilih koleksi, Vec dan HashMap untuk sebagian besar kebutuhan',
        },
      ),
    ],
  ),
  written(
    'praktik-rekap',
    'Praktik, Rekap Penjualan Harian',
    19,
    'Menggabungkan tiga koleksi dalam satu program. Menu disimpan di HashMap, pesanan dan ketikan yang ditolak di Vec, dan rekap per menu di BTreeMap, lalu ketikan kasir diurai dengan split_whitespace, disamakan bentuknya, dan diperiksa sebelum masuk ke data.',
    [
      p(
        'Menjelang tutup, Bu Rina selalu bertanya hal yang sama kepada Dimas. Hari ini terjual berapa gelas tiap menu, uangnya berapa, menu apa yang paling laris, dan ada ketikan kasir yang salah atau tidak. Selama ini Dimas menjawabnya dengan menghitung ulang struk kertas satu per satu.',
      ),
      p(
        'Sub-bab ini menulis program yang menjawab keempat pertanyaan itu sekaligus. Kasir mengetik pesanan seperti LT 2 sepanjang hari, dan saat baris kosong diketik, program mencetak rekapnya. Tidak ada konsep baru di sini. Yang dilatih adalah memilih koleksi yang tepat untuk setiap bagian data, dan memeriksa ketikan sebelum ia masuk ke data tersebut.',
      ),

      terms(
        {
          term: 'rekap',
          meaning:
            'Ringkasan dari banyak catatan, misalnya jumlah gelas per menu dari puluhan pesanan. Membuat rekap berarti mengelompokkan catatan berdasarkan sesuatu yang sama, di program ini kode menu, lalu menjumlahkan setiap kelompok.',
        },
        {
          term: 'normalisasi',
          meaning:
            'Menyamakan bentuk data yang maksudnya sama, misalnya lt, Lt, dan LT menjadi LT. Normalisasi dilakukan sekali, di tempat data masuk, supaya sisa program tidak perlu memikirkan semua kemungkinan penulisan.',
        },
        {
          term: '`use` dengan kurung kurawal',
          meaning:
            'Cara menulis beberapa `use` dari tempat yang sama dalam satu baris, misalnya `use std::collections::{BTreeMap, HashMap};`. Hasilnya sama dengan dua baris `use` terpisah. Bab 3 membahasnya bersama module.',
        },
        {
          term: '`as_str`',
          meaning:
            'Method `String` yang meminjam isinya sebagai `&str`, sama dengan menulis `&teks` di tempat yang menerima `&str`. Dipakai saat compiler perlu diberi tahu dengan jelas bahwa yang diinginkan adalah `&str`, misalnya sebagai kunci map bertipe `&str`.',
        },
        {
          term: 'validasi',
          meaning:
            'Pemeriksaan apakah data memenuhi syarat sebelum dipakai, misalnya kode menu harus ada dan jumlah gelas harus angka lebih dari 0. Data yang lolos validasi boleh dipercaya oleh bagian program sesudahnya.',
        },
      ),

      h2('1. Koleksi untuk setiap bagian data'),
      p('Buat project baru bernama `rekap`.'),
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
      p(
        'Sebelum menulis kode, tentukan dulu di mana setiap bagian data disimpan. Pertanyaan yang diajukan pada data itulah yang menentukan koleksinya, seperti tabel di sub-bab 1.4.',
      ),
      table(
        ['Data', 'Pertanyaan yang diajukan', 'Koleksi'],
        [
          ['Menu', 'Kode ini menu apa dan harganya berapa', '`HashMap<String, Menu>`'],
          ['Pesanan yang diterima', 'Apa saja yang dipesan, sesuai urutan masuk', '`Vec<Pesanan>`'],
          ['Ketikan yang ditolak', 'Ketikan mana yang salah, sesuai urutan masuk', '`Vec<String>`'],
          ['Rekap per menu', 'Berapa gelas tiap kode, dicetak urut', '`BTreeMap<&str, u32>`'],
        ],
      ),
      code(
        'rust',
        `
        use std::collections::{BTreeMap, HashMap};
        use std::io;

        struct Menu {
            nama: String,
            harga: u32,
        }

        struct Pesanan {
            kode: String,
            jumlah: u32,
        }

        fn daftar_menu() -> HashMap<String, Menu> {
            let mut menu = HashMap::new();
            for (kode, nama, harga) in [
                ("KS", "Kopi susu", 18_000),
                ("LT", "Latte", 22_000),
                ("AM", "Americano", 15_000),
                ("CR", "Croissant", 20_000),
            ] {
                let isi = Menu {
                    nama: nama.to_string(),
                    harga,
                };
                menu.insert(kode.to_string(), isi);
            }
            menu
        }

        fn baca_baris(pertanyaan: &str) -> String {
            println!("{pertanyaan}");
            let mut teks = String::new();
            io::stdin()
                .read_line(&mut teks)
                .expect("Gagal membaca ketikan");
            teks
        }
        `,
      ),
      p(
        'Dua struct menyimpan bentuk datanya. `Menu` berisi nama dan harga, dan `Pesanan` berisi kode dan jumlah. Pesanan sengaja tidak menyimpan nama atau harga, karena keduanya sudah ada di menu dan bisa dicari dengan kode. Menyimpan data yang sama di dua tempat membuka peluang keduanya berbeda.',
      ),
      p(
        '`daftar_menu` mengisi `HashMap` dari array berisi tuple. `for (kode, nama, harga) in [...]` membongkar setiap tuple langsung menjadi tiga variabel, seperti pembongkaran tuple di sub-bab 2.4. Kodenya disimpan sebagai kunci, dan nama beserta harganya sebagai nilai bertipe `Menu`. Menambah menu baru kini cukup dengan satu baris di array ini, dan tidak ada `match` yang perlu diubah.',
      ),

      h2('2. Mengurai satu ketikan'),
      p(
        'Setiap ketikan kasir masuk lewat fungsi `urai`. Fungsi ini menjadi satu-satunya pintu masuk, sehingga semua pemeriksaan ada di sini.',
      ),
      code(
        'rust',
        `
        fn urai(baris: &str, menu: &HashMap<String, Menu>) -> Option<Pesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return None;
            }
            let kode = bagian[0].to_uppercase();
            if !menu.contains_key(&kode) {
                return None;
            }
            let Ok(jumlah) = bagian[1].parse::<u32>() else {
                return None;
            };
            if jumlah == 0 {
                return None;
            }
            Some(Pesanan { kode, jumlah })
        }
        `,
      ),
      p(
        'Langkahnya berurutan dari yang paling murah. Pertama, ketikan dipecah dengan `split_whitespace` dari sub-bab 1.3, sehingga spasi berlebih tidak menjadi masalah, dan harus menghasilkan tepat dua bagian. Kedua, kode disamakan menjadi huruf besar, lalu dicari di menu dengan `contains_key`. Ketiga, jumlah diubah menjadi angka dengan `parse::<u32>()`, dan `let else` dari sub-bab 5.5 keluar lebih awal bila gagal. Keempat, jumlah 0 ditolak, karena pesanan nol gelas pasti salah ketik.',
      ),
      p(
        'Perhatikan bahwa `kode` hasil `to_uppercase` dihitung sekali, lalu dipakai untuk dua hal, memeriksa menu dan mengisi `Pesanan`. Ini bukan sekadar hemat. Bagian Studi kasus memperlihatkan apa yang terjadi bila pemeriksaan dan penyimpanan memakai bentuk kode yang berbeda. Hasil fungsi ini `Option<Pesanan>`, sehingga pemanggil hanya tahu ketikan diterima atau ditolak, tanpa tahu alasannya. Bab 2 memperbaikinya dengan `Result`.',
      ),

      h2('3. Menyusun rekap'),
      code(
        'rust',
        `
        fn cetak_rekap(pesanan: &[Pesanan], menu: &HashMap<String, Menu>) {
            let mut per_kode: BTreeMap<&str, u32> = BTreeMap::new();
            for p in pesanan {
                *per_kode.entry(p.kode.as_str()).or_insert(0) += p.jumlah;
            }
            println!("Rekap {} pesanan", pesanan.len());
            let mut total = 0;
            let mut terlaris: Option<(&str, u32)> = None;
            for (kode, jumlah) in &per_kode {
                let isi = &menu[*kode];
                let subtotal = isi.harga * jumlah;
                total += subtotal;
                println!("{kode} {:<10}{jumlah:>4}{:>12}", isi.nama, rupiah(subtotal));
                let lebih_laris = match terlaris {
                    Some((_, terbanyak)) => *jumlah > terbanyak,
                    None => true,
                };
                if lebih_laris {
                    terlaris = Some((kode, *jumlah));
                }
            }
            println!("Total{:>24}", rupiah(total));
            if let Some((kode, jumlah)) = terlaris {
                println!("Terlaris {} ({jumlah} item)", menu[kode].nama);
            }
        }
        `,
      ),
      p(
        '`per_kode` menjumlahkan gelas per kode dengan pola `entry` dan `or_insert` dari sub-bab 1.4. Kuncinya `&str` yang dipinjam dari `p.kode` lewat `as_str`, sehingga tidak ada teks yang disalin. Pinjaman itu sah selama `pesanan` hidup, dan `pesanan` memang hidup sampai rekap selesai dicetak. `BTreeMap` dipilih supaya rekap selalu tercetak urut abjad kode, berapa kali pun program dijalankan.',
      ),
      p(
        'Di dalam perulangan, `menu[*kode]` memakai kurung siku pada map. Seperti dibahas di akhir sub-bab 1.4, kurung siku pantas dipakai bila kunci yang tidak ada berarti bug. Di sini, setiap kode di `per_kode` sudah lolos `contains_key` di `urai`, sehingga kode yang tidak ada di menu memang mustahil, kecuali ada bug. Tanda bintang di `*kode` diperlukan karena mengulang `&per_kode` memberikan reference ke kunci, dan kuncinya sendiri sudah reference, sehingga `kode` bertipe `&&str`.',
      ),
      p(
        'Menu terlaris disimpan sebagai `Option<(&str, u32)>`, kosong di awal karena belum ada pesanan. Setiap menu dibandingkan dengan yang terbaik sejauh ini, dan menggantikannya hanya bila jumlahnya lebih besar. Bila dua menu sama laris, yang lebih dulu dalam urutan abjad yang menang, karena perbandingannya memakai lebih besar, bukan lebih besar atau sama. Untuk daftar pesanan kosong, `terlaris` tetap `None` dan baris Terlaris tidak dicetak.',
      ),

      h2('4. Program lengkap'),
      p(
        'Fungsi `baca_baris` dan `rupiah` diambil dari kasir sub-bab 5.6. Ganti seluruh isi `src/main.rs` dengan program berikut.',
      ),
      code(
        'rust',
        `
        use std::collections::{BTreeMap, HashMap};
        use std::io;

        struct Menu {
            nama: String,
            harga: u32,
        }

        struct Pesanan {
            kode: String,
            jumlah: u32,
        }

        fn daftar_menu() -> HashMap<String, Menu> {
            let mut menu = HashMap::new();
            for (kode, nama, harga) in [
                ("KS", "Kopi susu", 18_000),
                ("LT", "Latte", 22_000),
                ("AM", "Americano", 15_000),
                ("CR", "Croissant", 20_000),
            ] {
                let isi = Menu {
                    nama: nama.to_string(),
                    harga,
                };
                menu.insert(kode.to_string(), isi);
            }
            menu
        }

        fn baca_baris(pertanyaan: &str) -> String {
            println!("{pertanyaan}");
            let mut teks = String::new();
            io::stdin()
                .read_line(&mut teks)
                .expect("Gagal membaca ketikan");
            teks
        }

        fn urai(baris: &str, menu: &HashMap<String, Menu>) -> Option<Pesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return None;
            }
            let kode = bagian[0].to_uppercase();
            if !menu.contains_key(&kode) {
                return None;
            }
            let Ok(jumlah) = bagian[1].parse::<u32>() else {
                return None;
            };
            if jumlah == 0 {
                return None;
            }
            Some(Pesanan { kode, jumlah })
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
            let mut terlaris: Option<(&str, u32)> = None;
            for (kode, jumlah) in &per_kode {
                let isi = &menu[*kode];
                let subtotal = isi.harga * jumlah;
                total += subtotal;
                println!("{kode} {:<10}{jumlah:>4}{:>12}", isi.nama, rupiah(subtotal));
                let lebih_laris = match terlaris {
                    Some((_, terbanyak)) => *jumlah > terbanyak,
                    None => true,
                };
                if lebih_laris {
                    terlaris = Some((kode, *jumlah));
                }
            }
            println!("Total{:>24}", rupiah(total));
            if let Some((kode, jumlah)) = terlaris {
                println!("Terlaris {} ({jumlah} item)", menu[kode].nama);
            }
        }

        fn main() {
            let menu = daftar_menu();
            let mut pesanan: Vec<Pesanan> = Vec::new();
            let mut ditolak: Vec<String> = Vec::new();
            loop {
                let teks = baca_baris("Pesanan, kode dan jumlah (kosong untuk selesai):");
                let baris = teks.trim();
                if baris.is_empty() {
                    break;
                }
                match urai(baris, &menu) {
                    Some(isi) => pesanan.push(isi),
                    None => ditolak.push(baris.to_string()),
                }
            }
            cetak_rekap(&pesanan, &menu);
            if !ditolak.is_empty() {
                println!("Ditolak {} baris:", ditolak.len());
                for baris in &ditolak {
                    println!("  {baris}");
                }
            }
        }
        `,
        { filename: 'src/main.rs' },
      ),
      p(
        'Jalankan, lalu ketik pesanan satu hari yang sengaja dicampur dengan beberapa kesalahan khas kasir, yaitu huruf kecil, kode yang tidak ada, jumlah berupa kata, dan jumlah nol. Akhiri dengan baris kosong.',
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.27s
             Running \`target/debug/rekap\`
        Pesanan, kode dan jumlah (kosong untuk selesai):
        LT 2
        Pesanan, kode dan jumlah (kosong untuk selesai):
        KS 1
        Pesanan, kode dan jumlah (kosong untuk selesai):
        lt 1
        Pesanan, kode dan jumlah (kosong untuk selesai):
        XX 3
        Pesanan, kode dan jumlah (kosong untuk selesai):
        AM dua
        Pesanan, kode dan jumlah (kosong untuk selesai):
        CR 0
        Pesanan, kode dan jumlah (kosong untuk selesai):
        KS 1
        Pesanan, kode dan jumlah (kosong untuk selesai):
        AM 1
        Pesanan, kode dan jumlah (kosong untuk selesai):

        Rekap 5 pesanan
        AM Americano    1    Rp15.000
        KS Kopi susu    2    Rp36.000
        LT Latte        3    Rp66.000
        Total               Rp117.000
        Terlaris Latte (3 item)
        Ditolak 3 baris:
          XX 3
          AM dua
          CR 0
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Dari delapan ketikan, lima diterima dan tiga ditolak. Ketikan lt 1 diterima sebagai LT, sehingga Latte tercatat 3 gelas, gabungan LT 2 dan lt 1. Dua pesanan KS digabung menjadi 2 gelas, dan rekap tercetak urut AM, KS, LT, bukan urutan pertama kali dipesan. XX ditolak karena tidak ada di menu, AM dua karena jumlahnya bukan angka, dan CR 0 karena jumlahnya nol. Ketiganya dicetak di akhir sesuai urutan masuk, karena `ditolak` adalah `Vec`.',
      ),
      p(
        'Di `main`, `ditolak` bertipe `Vec<String>` dan setiap baris dimasukkan dengan `baris.to_string()`. Ini disengaja. `baris` adalah pinjaman dari `teks`, dan `teks` dibuang di akhir setiap putaran. Bagian Saat error-nya muncul memperlihatkan pesan compiler bila `ditolak` dibuat berisi `&str`.',
      ),

      h2('Coba sendiri'),
      p(
        'Fungsi seperti `urai` paling mudah diperiksa dengan memanggilnya langsung pada daftar ketikan yang sulit, tanpa mengetiknya satu per satu. Ganti `main` dengan versi yang mencoba enam ketikan, termasuk angka negatif dan angka yang terlalu besar untuk `u32`. Program di bawah hanya memuat bagian yang dibutuhkan untuk percobaan ini.',
      ),
      code(
        'rust',
        `
        use std::collections::HashMap;

        struct Menu {
            nama: String,
            harga: u32,
        }

        struct Pesanan {
            kode: String,
            jumlah: u32,
        }

        fn daftar_menu() -> HashMap<String, Menu> {
            let mut menu = HashMap::new();
            for (kode, nama, harga) in [
                ("KS", "Kopi susu", 18_000),
                ("LT", "Latte", 22_000),
                ("AM", "Americano", 15_000),
                ("CR", "Croissant", 20_000),
            ] {
                let isi = Menu {
                    nama: nama.to_string(),
                    harga,
                };
                menu.insert(kode.to_string(), isi);
            }
            menu
        }

        fn urai(baris: &str, menu: &HashMap<String, Menu>) -> Option<Pesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return None;
            }
            let kode = bagian[0].to_uppercase();
            if !menu.contains_key(&kode) {
                return None;
            }
            let Ok(jumlah) = bagian[1].parse::<u32>() else {
                return None;
            };
            if jumlah == 0 {
                return None;
            }
            Some(Pesanan { kode, jumlah })
        }

        fn main() {
            let menu = daftar_menu();
            for baris in [
                "LT 2",
                "  cr   1 ",
                "LT",
                "LT 2 3",
                "LT -1",
                "LT 99999999999",
            ] {
                match urai(baris, &menu) {
                    Some(p) => println!(
                        "{baris:?} diterima, {} {} x{}",
                        p.kode, menu[&p.kode].nama, p.jumlah
                    ),
                    None => println!("{baris:?} ditolak"),
                }
            }
            println!("Harga Croissant {}", menu["CR"].harga);
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.11s
             Running \`target/debug/rekap\`
        "LT 2" diterima, LT Latte x2
        "  cr   1 " diterima, CR Croissant x1
        "LT" ditolak
        "LT 2 3" ditolak
        "LT -1" ditolak
        "LT 99999999999" ditolak
        Harga Croissant 20000
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Spasi berlebih dan huruf kecil diterima, karena `split_whitespace` dan `to_uppercase` membereskannya. Ketikan dengan satu atau tiga bagian ditolak oleh pemeriksaan jumlah bagian. Angka -1 ditolak karena `u32` tidak bisa negatif, dan 99999999999 ditolak karena melebihi batas `u32` sekitar 4,2 miliar dari sub-bab 2.2. Keduanya ditolak oleh `parse`, bukan oleh kode yang kamu tulis sendiri. Bab 5 mengubah percobaan seperti ini menjadi test yang dijalankan `cargo test`.',
      ),

      h2('Rangkuman'),
      ul(
        'Pilih koleksi dari pertanyaan yang diajukan pada data. Dicari dengan kode berarti `HashMap`, urutan masuk berarti `Vec`, dan dicetak urut berarti `BTreeMap`.',
        'Simpan setiap data di satu tempat. Pesanan menyimpan kode, dan nama serta harga dicari dari menu.',
        'Periksa dan normalisasi ketikan di satu pintu masuk, lalu pakai hasil normalisasi yang sama untuk memeriksa dan menyimpan.',
        'Kunci `&str` yang dipinjam dari data lain menghemat salinan, tetapi hanya sah selama data yang dipinjam masih hidup.',
        'Kurung siku pada map pantas dipakai untuk kunci yang sudah dijamin ada oleh validasi sebelumnya.',
      ),

      h2('Studi kasus di project nyata'),
      p(
        'Versi pertama `urai` milik Dimas sedikit berbeda. Ia memeriksa kode dalam huruf besar, tetapi menyimpan kode seperti yang diketik kasir. Program di bawah ini hanya memuat bagian yang relevan, dengan harga menu disederhanakan menjadi `HashMap<String, u32>`.',
      ),
      code(
        'rust',
        `
        use std::collections::{BTreeMap, HashMap};

        struct Pesanan {
            kode: String,
            jumlah: u32,
        }

        fn urai(baris: &str, harga: &HashMap<String, u32>) -> Option<Pesanan> {
            let mut bagian: Vec<&str> = Vec::new();
            for potongan in baris.split_whitespace() {
                bagian.push(potongan);
            }
            if bagian.len() != 2 {
                return None;
            }
            if !harga.contains_key(&bagian[0].to_uppercase()) {
                return None;
            }
            let Ok(jumlah) = bagian[1].parse::<u32>() else {
                return None;
            };
            let kode = bagian[0].to_string();
            Some(Pesanan { kode, jumlah })
        }

        fn main() {
            let mut harga: HashMap<String, u32> = HashMap::new();
            harga.insert(String::from("LT"), 22_000);
            let mut pesanan: Vec<Pesanan> = Vec::new();
            for baris in ["LT 2", "lt 1"] {
                if let Some(isi) = urai(baris, &harga) {
                    pesanan.push(isi);
                }
            }
            let mut per_kode: BTreeMap<&str, u32> = BTreeMap::new();
            for p in &pesanan {
                *per_kode.entry(p.kode.as_str()).or_insert(0) += p.jumlah;
            }
            println!("{per_kode:?}");
            for (kode, jumlah) in &per_kode {
                println!("{kode} {}", harga[*kode] * jumlah);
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
            Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.18s
             Running \`target/debug/rekap\`
        {"LT": 2, "lt": 1}
        LT 44000

        thread 'main' (1964) panicked at src/main.rs:41:36:
        no entry found for key
        note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Ketikan lt 1 lolos pemeriksaan, karena LT ada di menu. Tetapi yang disimpan adalah lt, sehingga rekap punya dua kunci, LT dan lt, untuk menu yang sama. Baris LT tercetak dengan benar, lalu `harga[*kode]` untuk kunci lt membuat panic dengan pesan no entry found for key. Kurung siku yang seharusnya aman, karena semua kode sudah diperiksa, ternyata tidak aman, sebab yang diperiksa dan yang disimpan adalah dua teks berbeda.',
      ),
      p(
        'Seandainya rekap memakai `get` dengan nilai cadangan 0 alih-alih kurung siku, program tidak akan panic, tetapi satu gelas Latte akan hilang diam-diam dari total, bug yang jauh lebih sulit ditemukan. Perbaikannya ada di `urai` versi bagian 2. Kode dinormalisasi sekali menjadi satu variabel, dan variabel yang sama dipakai untuk memeriksa dan untuk disimpan.',
      ),
      code(
        'rust',
        `
            let kode = bagian[0].to_uppercase();
            if !menu.contains_key(&kode) {
                return None;
            }
        `,
      ),

      h2('Saat error-nya muncul'),
      p(
        'Error pertama muncul saat `ditolak` dibuat berisi `&str`, supaya ketikan tidak perlu disalin. Program pendek ini memperlihatkan perulangan bacanya saja.',
      ),
      code(
        'rust',
        `
        use std::io;

        fn main() {
            let mut ditolak: Vec<&str> = Vec::new();
            loop {
                let mut teks = String::new();
                io::stdin()
                    .read_line(&mut teks)
                    .expect("Gagal membaca ketikan");
                let baris = teks.trim();
                if baris.is_empty() {
                    break;
                }
                ditolak.push(baris);
            }
            println!("{ditolak:?}");
        }
        `,
        { filename: 'src/main.rs' },
      ),
      code(
        'text',
        `
        $ cargo run
           Compiling rekap v0.1.0 (/home/dimas/belajar-rust/rekap)
        error[E0597]: \`teks\` does not live long enough
          --> src/main.rs:10:21
           |
         4 |     let mut ditolak: Vec<&str> = Vec::new();
           |         ----------- variable \`ditolak\` declared here
         5 |     loop {
         6 |         let mut teks = String::new();
           |             -------- binding \`teks\` declared here
        ...
        10 |         let baris = teks.trim();
           |                     ^^^^ borrowed value does not live long enough
        ...
        14 |         ditolak.push(baris);
           |         ------- borrow later used here
        15 |     }
           |     - \`teks\` dropped here while still borrowed
           |
           = note: \`ditolak\` is a collection that stores borrowed references, but \`teks\` does not live long enough to be stored in it
           = help: buffer reuse with borrowed references requires unsafe code or restructuring

        For more information about this error, try \`rustc --explain E0597\`.
        error: could not compile \`rekap\` (bin "rekap") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Pesan `E0597` ini adalah aturan lifetime dari sub-bab 4.3 dalam bentuk koleksi. `teks` dibuat baru di setiap putaran dan dibuang di akhir putaran, seperti ditunjuk label terakhir. `baris` meminjam `teks`, lalu pinjaman itu disimpan di `ditolak`, yang hidup lebih lama dari satu putaran. Baris `note` menyebut masalahnya dengan tepat, `ditolak` adalah koleksi yang menyimpan reference, tetapi `teks` tidak hidup cukup lama untuk disimpan di dalamnya. Perbaikannya adalah versi di program lengkap, simpan `String` milik sendiri dengan `to_string`.',
      ),
      p('Error kedua muncul saat kunci rekap diisi dengan `String`, bukan pinjamannya.'),
      code(
        'rust',
        `
        use std::collections::BTreeMap;

        struct Pesanan {
            kode: String,
            jumlah: u32,
        }

        fn main() {
            let pesanan = vec![Pesanan {
                kode: String::from("LT"),
                jumlah: 2,
            }];
            let mut per_kode: BTreeMap<&str, u32> = BTreeMap::new();
            for p in &pesanan {
                *per_kode.entry(p.kode).or_insert(0) += p.jumlah;
            }
            println!("{per_kode:?}");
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
          --> src/main.rs:15:25
           |
        15 |         *per_kode.entry(p.kode).or_insert(0) += p.jumlah;
           |                   ----- ^^^^^^ expected \`&str\`, found \`String\`
           |                   |
           |                   arguments to this method are incorrect
           |
        help: the return type of this call is \`String\` due to the type of the argument passed
          --> src/main.rs:15:10
           |
        15 |         *per_kode.entry(p.kode).or_insert(0) += p.jumlah;
           |          ^^^^^^^^^^^^^^^------^
           |                         |
           |                         this argument influences the return type of \`entry\`
        note: method defined here
          --> /rustc/20ddd01716a87c0fcf06ae4752d85a4abc15bcdf/library/alloc/src/collections/btree/map.rs:1502:11
        help: consider borrowing here
           |
        15 |         *per_kode.entry(&p.kode).or_insert(0) += p.jumlah;
           |                         +

        For more information about this error, try \`rustc --explain E0308\`.
        error: could not compile \`rekap\` (bin "rekap") due to 1 previous error
        `,
        { caption: 'Dijalankan sungguhan dengan Rust 1.100.1.' },
      ),
      p(
        'Kunci `per_kode` bertipe `&str`, sedangkan `p.kode` adalah `String`. Pesan `help` pertama menjelaskan bahwa tipe argumen menentukan tipe hasil `entry`, dan pesan `help` terakhir menambahkan tanda dan. `&p.kode` dan `p.kode.as_str()` sama-sama benar. Program lengkap memakai `as_str` karena maksudnya terbaca langsung.',
      ),
      table(
        ['Pesan', 'Penyebab sebenarnya', 'Perbaikannya'],
        [
          [
            '`teks` `does not live long enough` dengan note `collection that stores borrowed references`',
            'Koleksi yang hidup lama menyimpan pinjaman dari variabel yang dibuang tiap putaran',
            'Simpan `String` dengan `to_string`',
          ],
          [
            '`expected` `&str`, `found` `String` pada `entry`',
            'Kunci map bertipe `&str` diberi `String`',
            '`p.kode.as_str()` atau `&p.kode`',
          ],
          [
            '`no entry found for key`',
            'Kunci yang diperiksa berbeda dengan kunci yang disimpan',
            'Normalisasi sekali, pakai hasilnya untuk keduanya',
          ],
        ],
      ),

      h2('Kesalahan umum pemula'),
      table(
        ['Yang sering dilakukan', 'Kenapa terasa benar', 'Yang sebenarnya terjadi'],
        [
          [
            'Menyimpan nama dan harga di setiap pesanan',
            'Rekap jadi tidak perlu mencari ke menu',
            'Harga yang berubah di menu tidak ikut berubah di pesanan lama, dan dua salinan bisa berbeda',
          ],
          [
            'Memeriksa ketikan di banyak tempat',
            'Setiap bagian program berjaga sendiri',
            'Satu tempat pasti terlewat. Satu pintu masuk lebih mudah diperiksa',
          ],
          [
            'Menormalisasi untuk memeriksa, tetapi menyimpan teks asli',
            'Pemeriksaannya sudah benar',
            'Data yang disimpan tidak sama dengan data yang diperiksa',
          ],
          [
            'Mencetak rekap dari `HashMap`',
            'Isinya benar',
            'Urutannya berubah tiap dijalankan, dan laporan harian sulit dibandingkan',
          ],
        ],
      ),
      p(
        'Kesalahan pertama terlihat seperti penghematan, karena rekap tidak perlu mencari ke menu. Tetapi bayangkan harga Latte naik besok pagi. Pesanan yang menyimpan harga sendiri harus diperbarui satu per satu, dan pesanan yang terlewat akan dihitung dengan harga lama. Kode menu adalah penunjuk ke satu sumber data, dan itu cukup.',
      ),
      callout(
        'info',
        'Berikutnya, alasan penolakan',
        'Kasir hanya tahu ketikannya ditolak, tidak tahu kenapa. Bab 2 mengganti `Option` di `urai` dengan `Result`, sehingga setiap penolakan membawa alasannya, misalnya kode tidak ada di menu atau jumlah bukan angka, dan memperkenalkan tanda tanya yang membuat kode seperti `urai` jauh lebih pendek.',
      ),

      references(
        {
          label: 'Storing Keys with Associated Values in Hash Maps',
          href: 'https://doc.rust-lang.org/stable/book/ch08-03-hash-maps.html',
          source: 'The Rust Programming Language',
          note: 'Latihan di bagian Summary memakai vector dan hash map bersama',
        },
        {
          label: 'Struct HashMap',
          href: 'https://doc.rust-lang.org/std/collections/struct.HashMap.html',
          source: 'The Rust Standard Library',
          note: 'Index dengan kurung siku yang panic bila kunci tidak ada',
        },
        {
          label: 'Struct BTreeMap',
          href: 'https://doc.rust-lang.org/std/collections/struct.BTreeMap.html',
          source: 'The Rust Standard Library',
          note: 'Method entry dan iterasi urut berdasarkan kunci',
        },
        {
          label: 'Primitive Type str',
          href: 'https://doc.rust-lang.org/std/primitive.str.html',
          source: 'The Rust Standard Library',
          note: 'Method split_whitespace, to_uppercase, dan parse',
        },
      ),
    ],
  ),
];
